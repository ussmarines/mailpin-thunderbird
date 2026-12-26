from __future__ import annotations

import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]
EXT = ROOT / "extension"
manifest = json.loads((EXT / "manifest.json").read_text(encoding="utf-8"))
version = manifest["version"]

assert manifest["manifest_version"] == 3
assert manifest["permissions"] == ["menus"]
assert manifest["browser_specific_settings"]["gecko"]["id"] == "ussmarines.mailpin@addons.thunderbird.net"
assert manifest["browser_specific_settings"]["gecko"]["strict_min_version"] == "153.0"
assert manifest["browser_specific_settings"]["gecko"]["strict_max_version"] == "162.*"
assert manifest["default_locale"] == "fr"
package = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
assert package["version"] == version
fr_locale = json.loads((EXT / "_locales/fr/messages.json").read_text(encoding="utf-8"))
en_locale = json.loads((EXT / "_locales/en/messages.json").read_text(encoding="utf-8"))
assert package["name"] == "mailpin-thunderbird"
expected_extension_name = "MailPin — Email Follow-up & Productivity"
assert fr_locale["extensionName"]["message"] == expected_extension_name
assert en_locale["extensionName"]["message"] == expected_extension_name
assert len(fr_locale["extensionName"]["message"]) <= 50
assert len(en_locale["extensionName"]["message"]) <= 50
assert fr_locale["brandSubtitle"]["message"] == "Suivi d’e-mails & productivité pour Thunderbird."
assert en_locale["brandSubtitle"]["message"] == "Email Follow-up & Productivity for Thunderbird"
assert en_locale["brandSlogan"]["message"] == "Stay on top. Follow through. Get results."
assert manifest["options_ui"]["page"] == "options/options.html"
assert manifest["content_security_policy"]["extension_pages"] == "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; object-src 'none'; connect-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"

required_commands = {
    "toggle-pin-selected", "toggle-conversation-selected", "complete-selected-pin",
    "open-pin-dashboard", "wait-selected-pin", "plan-selected-pin", "activate-selected-pin"
}
assert required_commands <= set(manifest["commands"])
assert "message_display_action" in manifest and "action" in manifest
assert "pinInbox" in manifest["experiment_apis"]

schema = json.loads((EXT / "api/pinInbox/schema.json").read_text(encoding="utf-8"))
names = {item["name"] for item in schema[0]["functions"]}
events = {item["name"] for item in schema[0].get("events", [])}
required_api = {
    "setup", "toggleSelected", "toggleConversationSelected", "toggleDisplayed",
    "getSelectionState", "performSelected", "getConfiguration", "setConfiguration",
    "exportConfiguration", "previewImport", "restoreConfiguration", "resetConfiguration", "cleanupBroken",
    "rescanPinned", "undoLast", "repairReferences", "resetInterface", "importNativeStars",
    "getDashboardData", "exportDiagnosticBundle", "performReferenceAction",
    "getCalendars", "createCaseCalendarItem",
    "runCompatibilityCheck", "checkStorageIntegrity", "runBackup",
    "getBackupStatus", "chooseBackupDirectory", "simulateRules", "clearRuleLog",
    "getHistory", "updateCase", "syncCalendarLinks"
}
assert required_api <= names, sorted(required_api - names)
assert "onDashboardRequested" in events

required_runtime = [
    "background.js", "api/pinInbox/implementation.js", "api/pinInbox/schema.json",
    "api/pinInbox/modules/identity.js", "api/pinInbox/modules/storage.js",
    "api/pinInbox/modules/workflow.js", "api/pinInbox/modules/rules.js",
    "api/pinInbox/modules/calendar.js", "options/options.html", "options/options.css",
    "options/options-bootstrap.js", "options/options.js", "dashboard/dashboard.html", "dashboard/dashboard.css",
    "dashboard/dashboard.js", "styles/tokens.css", "styles/workspace-base.css", "styles/pin.css",
    "icons/pin-regular.svg", "icons/pin-filled.svg",
    "icons/dashboard.svg", "icons/add.svg", "icons/mailpin-icon.svg",
    "icons/mailpin-icon-mono.svg", "icons/mailpin-icon.svg",
    "icons/mailpin-icon.svg", "icons/mailpin-icon.svg",
    "icons/mailpin-icon.svg", "icons/mailpin-icon.svg",
    "icons/mailpin-icon.svg", "icons/mailpin-icon.svg", "_locales/fr/messages.json",
    "_locales/en/messages.json"
]
for relative in required_runtime:
    assert (EXT / relative).is_file(), relative

for path in EXT.rglob("*.js"):
    text = path.read_text(encoding="utf-8")
    assert "eval(" not in text, path
    assert "new Function" not in text, path
    assert ".innerHTML" not in text, path
    assert ".outerHTML" not in text, path
    assert "insertAdjacentHTML" not in text, path
    assert not re.search(r"(?:fetch|XMLHttpRequest|WebSocket|EventSource)\s*\(", text), path
    assert not re.search(r"https?://", text), path

for path in EXT.rglob("*.json"):
    json.loads(path.read_text(encoding="utf-8"))

impl = (EXT / "api/pinInbox/implementation.js").read_text(encoding="utf-8")
for needle in [
    'DB_FILENAME = "pin-mails-v2.sqlite"', "DB_SCHEMA_VERSION = 5", "class PinStructuredStore",
    "PRAGMA journal_mode=WAL", "PRAGMA quick_check", "PRAGMA optimize", "PRAGMA wal_checkpoint",
    "_writeIncremental", "mapDiff", "listDiff", "databaseRevision", "concurrentWrite",
    "_checkCompatibility", "_registerFolderListener", "msgsMoveCopyCompleted", "msgKeyChanged",
    "_toggleConversationSelectedByTab", "_getDashboardData", "_createCalendarItem",
    "_syncReferenceToCalendar", "_applyCustomRules", "_simulateRules", "_scheduleCounterRegressionCheck",
    "this._thunderbird?.messages?.displayMessageInFolderTab", "pin-mails-independent-button", "about3Pane.messagePane.displayMessage",
    "onDashboardRequested", "event.stopImmediatePropagation()", 'event.key === "ContextMenu"',
    'document.createXULElement("menupopup")', 'contextMenu.openPopupAtScreen',
    "clearDropTargets", "startupcache-invalidate"
]:
    assert needle in impl, needle

assert "threadTree.scrollToIndex" not in impl
assert "threadTree.selectedIndex =" not in impl
assert "host.appendChild(badge)" not in impl
assert "contentTab" not in impl
assert "settings.showFolderBadge = false" in impl
assert 'this._extensionVersion = String(context.extension.manifest?.version || "0.0.0")' in impl
assert 'extension: {version: this._extensionVersion || "0.0.0"' in impl
assert 'let popupSet = document.querySelector("popupset") || document.getElementById("mainPopupSet")' in impl
assert 'contextMenu?.remove()' in impl
assert "Services.scriptloader.loadSubScriptWithOptions(" in impl
assert "target: PIN_MODULES" in impl
assert "allowUnsafeURL: true" in impl
assert 'Services.scriptloader.loadSubScript(context.extension.rootURI.resolve(' not in impl

css = (EXT / "styles/pin.css").read_text(encoding="utf-8")
for needle in [
    "#pin-mails-qfb-toggle", ".pin-mails-independent-button",
    "position: fixed", ".pin-mails-action-dashboard", "#pin-mails-panel [data-drop-target]",
    "@media (prefers-reduced-motion: reduce)", "@media (forced-colors: active)",
    ".pin-mails-folder-badge { display: none !important; }"
]:
    assert needle in css, needle
assert ".pin-mails-context-menu" not in css

background = (EXT / "background.js").read_text(encoding="utf-8")
assert "messenger.pinInbox?.onDashboardRequested.addListener(openDashboard)" in background
assert 'messenger.tabs.create({' in background

for icon in EXT.glob("icons/*.svg"):
    text = icon.read_text(encoding="utf-8")
    expected_viewbox = 'viewBox="0 0 128 128"' if icon.name.startswith("mailpin-icon") else 'viewBox="0 0 24 24"'
    assert expected_viewbox in text, icon
    assert "<script" not in text.lower()
    assert "foreignObject" not in text

tokens = (EXT / "styles/tokens.css").read_text(encoding="utf-8")
for token in [
    "--mp-brand-background: #4e7569", "--mp-secondary-background: #46575d",
    "--mp-color-neutral-background-canvas: #f4f1e9", "--mp-color-neutral-background-canvas: #121512",
    "--mp-color-neutral-foreground-1: #ffffff", ":root[data-mp-theme=\"dark\"]",
    "@media (prefers-color-scheme: dark)", "--mp-brand: var(--mp-brand-background)",
    "--mp-font-family", "--mp-radius-md: var(--mp-radius-xlarge)",
    "--mp-radius-lg: var(--mp-radius-xxlarge)", "--mp-duration-normal: 220ms",
    "--mp-radius-organic-lg: 20px", "--mp-ease-organic"
]:
    assert token in tokens, token
for html_name in ["options/options.html", "dashboard/dashboard.html"]:
    html = (EXT / html_name).read_text(encoding="utf-8")
    assert "../styles/theme.js" in html, html_name
    assert "../ui-errors.js" in html, html_name
    assert (EXT / "ui-errors.js").is_file()
    page_css = (EXT / html_name).with_suffix(".css").name
    assert html.index("../styles/tokens.css") < html.index("../styles/workspace-base.css") < html.index(page_css)
    assert html.index(page_css) < html.index("../styles/workspace.css")
    assert "../icons/mailpin-icon.svg" in html, html_name

theme_bridge = (EXT / "styles/theme.js").read_text(encoding="utf-8")
for token in ("getCurrent", "prefers-color-scheme: dark", "dataset.mpTheme", "onUpdated"):
    assert token in theme_bridge, token
assert '@import url("./tokens.css")' in css
for size in (16, 24, 32, 48, 64, 96, 128):
    assert manifest["icons"][str(size)] == "icons/mailpin-icon.svg"

for path in ROOT.rglob("*"):
    if path.is_file() and ".git" not in path.parts:
        assert path.stat().st_size < 3_500_000, path

print(f"Static checks {version}: OK")
