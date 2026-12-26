from __future__ import annotations

import hashlib
import importlib.util
import json
from pathlib import Path
import posixpath
import re
import subprocess
import sys
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("build_script", ROOT / "scripts/build.py")
module = importlib.util.module_from_spec(spec)
assert spec.loader
spec.loader.exec_module(module)

with tempfile.TemporaryDirectory() as directory:
    first = Path(directory) / "first.xpi"
    second = Path(directory) / "second.xpi"
    module.create_xpi(first)
    module.create_xpi(second)
    assert hashlib.sha256(first.read_bytes()).digest() == hashlib.sha256(second.read_bytes()).digest()
    with zipfile.ZipFile(first) as archive:
        assert all(info.create_system == 3 for info in archive.infolist())
        names = set(archive.namelist())
        retired_icons = {"icons/pin.svg", "icons/conversation.svg"}
        assert not names & retired_icons
        for name in names:
            if name.endswith((".css", ".html", ".js", ".json")):
                contents = archive.read(name)
                for icon in retired_icons:
                    assert icon.encode() not in contents, (name, icon)
        assert not any(name.endswith("AGENTS.md") for name in names)
        assert sum(name == "manifest.json" for name in names) == 1
        assert sum(name == "options/options.html" for name in names) == 1
        for required in (
            "options/options.html",
            "options/options.css",
            "options/options-bootstrap.js",
            "options/options.js",
            "api/pinInbox/modules/values.js",
            "api/pinInbox/modules/settings.js",
            "api/pinInbox/modules/analytics.js",
            "api/pinInbox/modules/checklists.js",
            "api/pinInbox/modules/saved-views.js",
            "api/pinInbox/modules/tag-sync.js",
        ):
            assert required in names, required

        manifest = json.loads(archive.read("manifest.json"))
        assert manifest["options_ui"]["page"] == "options/options.html"
        html = archive.read("options/options.html").decode("utf-8")
        bootstrap = archive.read("options/options-bootstrap.js").decode("utf-8")
        assert '<script src="options-bootstrap.js" defer></script>' in html
        assert '<script src="options.js"' not in html
        relative_references = re.findall(r'(?:src|href)="([^"]+)"', html)
        relative_references += re.findall(r'(?:import|loadClassicScript)\("([^"]+)"\)', bootstrap)
        for reference in relative_references:
            if reference.startswith(("#", "data:", "//")) or re.match(r"^[a-z][a-z0-9+.-]*:", reference, re.I):
                continue
            target = posixpath.normpath(posixpath.join("options", reference))
            assert target in names, f"Missing packaged Options dependency: {reference}"
    source_first = Path(directory) / "source-first.zip"
    source_second = Path(directory) / "source-second.zip"
    module.create_source_zip(source_first)
    module.create_source_zip(source_second)
    assert hashlib.sha256(source_first.read_bytes()).digest() == hashlib.sha256(source_second.read_bytes()).digest()
    version = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))["version"]
    with zipfile.ZipFile(source_first) as archive:
        assert all(info.create_system == 3 for info in archive.infolist())
        names = set(archive.namelist())
        assert "AGENTS.md" in names
        assert "extension/manifest.json" in names
        assert "release/BUILD_INSTRUCTIONS.md" in names
        assert f"SECURITY_AUDIT_{version}.md" in names
        assert f"VALIDATION_REPORT_{version}.md" in names
        assert "dist/.gitkeep" in names
        assert not any(name.startswith(".git/") for name in names)
        assert not any(name.startswith("dist/") and name != "dist/.gitkeep" for name in names)
        assert not any("__pycache__" in name or name.endswith(".pyc") for name in names)
        assert not any(name.lower().endswith((".xpi", ".sqlite", ".sqlite-wal", ".sqlite-shm")) for name in names)
        assert not any(Path(name).match("CI_LOG_*.txt") or Path(name).match("ROUNDTRIP_CI_LOG_*.txt") for name in names)
        assert module.SOURCE_FILE_MANIFEST in names

    # A source archive has no .git directory. Its embedded file list must keep
    # the same packaging boundary when a reviewer rebuilds the XPI.
    extracted = Path(directory) / "source-tree"
    with zipfile.ZipFile(source_first) as archive:
        archive.extractall(extracted)
    extracted_spec = importlib.util.spec_from_file_location("archived_build_script", extracted / "scripts/build.py")
    archived_module = importlib.util.module_from_spec(extracted_spec)
    assert extracted_spec.loader
    extracted_spec.loader.exec_module(archived_module)
    rebuilt_from_source = extracted / "dist" / "rebuilt.xpi"
    archived_module.create_xpi(rebuilt_from_source)
    assert hashlib.sha256(first.read_bytes()).digest() == hashlib.sha256(rebuilt_from_source.read_bytes()).digest()

    # The reviewer command must work from the extracted archive itself, where
    # no .git metadata exists. This is the regression gate for the ATN blocker.
    guard = subprocess.run(
        [sys.executable, ".github/scripts/security_guard.py"],
        cwd=extracted,
        capture_output=True,
        text=True,
        check=False,
    )
    assert guard.returncode == 0, guard.stdout + guard.stderr
    assert "Security guard passed" in guard.stdout

    history = subprocess.run(
        [sys.executable, ".github/scripts/security_guard.py", "--history"],
        cwd=extracted,
        capture_output=True,
        text=True,
        check=False,
    )
    assert history.returncode == 2, history.stdout + history.stderr
    assert "history scan requires a Git checkout" in history.stderr

    # Ignored local material must not be selected merely because it is located
    # below the repository root while the distribution is built.
    ignored_extension_file = ROOT / "extension" / ".env"
    ignored_source_file = ROOT / "profiles" / "personal-export.json"
    ignored_source_file.parent.mkdir(exist_ok=True)
    ignored_extension_file.write_text("MAILPERCH_TEST_SECRET=not-a-real-secret\n", encoding="utf-8")
    ignored_source_file.write_text('{"account":"person@example.invalid"}\n', encoding="utf-8")
    try:
        isolated_xpi = Path(directory) / "tracked-only.xpi"
        isolated_source = Path(directory) / "tracked-only-source.zip"
        module.create_xpi(isolated_xpi)
        module.create_source_zip(isolated_source)
        with zipfile.ZipFile(isolated_xpi) as archive:
            assert ".env" not in archive.namelist()
        with zipfile.ZipFile(isolated_source) as archive:
            assert "profiles/personal-export.json" not in archive.namelist()
    finally:
        ignored_extension_file.unlink(missing_ok=True)
        ignored_source_file.unlink(missing_ok=True)
        ignored_source_file.parent.rmdir()

build_source = (ROOT / "scripts/build.py").read_text(encoding="utf-8")
assert "source.is_symlink()" in build_source
assert "resolved.is_relative_to(root.resolve())" in build_source
assert '"git", "ls-files", "-z"' in build_source
assert "SOURCE_FILE_MANIFEST" in build_source
assert "REVIEWED_ADDITIONAL_FILES" not in build_source

print("Reproducible XPI/source builds: OK")
