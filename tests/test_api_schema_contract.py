from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCHEMA_PATH = ROOT / "extension/api/pinInbox/schema.json"
schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))[0]

types = {entry["id"]: entry for entry in schema.get("types", [])}
functions = {entry["name"]: entry for entry in schema.get("functions", [])}

# Match the Experiment schema against the entry points actually exposed by getAPI.
retired = {
    "getCases", "getTemplates", "getDiagnosticReport", "getPerformanceReport",
    "openReference", "createCalendarItem", "setWorkflowStatus",
    "importConfiguration", "deleteTemplate", "setNoReplyTracking", "applyTemplate", "snoozeReminder",
    "createCase", "createTemplate", "updateTemplate", "deleteCase",
}
implementation = SCHEMA_PATH.with_name("implementation.js").read_text(encoding="utf-8")
exports = re.findall(r"^\s+(\w+): ready\(", implementation, re.MULTILINE)
assert len(exports) == len(set(exports)) == len(schema["functions"])
assert set(exports) == set(functions), set(exports) ^ set(functions)
assert retired.isdisjoint(functions)
assert "NoReplyOptions" not in types
assert {"days", "at", "keepWaiting", "templateId"} <= types["ReferenceActionOptions"]["properties"].keys()

# Only packaged consumers count. Tests and Experiment internals cannot keep an API alive.
calls = set()
for page in ("background.js", "options/options.js", "dashboard/dashboard.js"):
    source = (ROOT / "extension" / page).read_text(encoding="utf-8")
    calls.update(re.findall(r"\bpinInbox\??\.(\w+)(?:\?\.)?\(", source))
    calls.update(re.findall(r'pinInboxMethod\("(\w+)"\)\(', source))
assert calls == functions.keys(), calls ^ functions.keys()
for obsolete in ("_createCase", "_deleteCase", "_createTemplate", "_updateTemplate",
                 "_deleteTemplate", "_deleteLinkedCaseCalendarItem"):
    assert not re.search(rf"\b{obsolete}\b", implementation), obsolete
assert {"getConfiguration", "getDashboardData", "exportDiagnosticBundle", "performReferenceAction"} <= functions.keys()
assert "WorkflowOptions" not in types
assert "TemplateDetails" not in types
assert {"getHistory", "updateSavedView", "updateCase"} <= functions.keys()

# A bare object parameter is interpreted as an object with no accepted keys by
# Thunderbird's schema validator. Every object crossing the Experiment API must
# therefore reference a declared shape or explicitly define its properties.
for function in functions.values():
    for parameter in function.get("parameters", []):
        if parameter.get("type") == "object":
            assert (
                "properties" in parameter
                or "additionalProperties" in parameter
                or "$ref" in parameter
            ), f"{function['name']}.{parameter['name']} is a bare object schema"
        if "$ref" in parameter:
            assert parameter["$ref"] in types, (
                function["name"], parameter["name"], parameter["$ref"]
            )


def declared_properties(function_name: str, parameter_name: str) -> set[str]:
    function = functions[function_name]
    parameter = next(
        item for item in function["parameters"] if item["name"] == parameter_name
    )
    shape = types[parameter["$ref"]] if "$ref" in parameter else parameter
    return set(shape.get("properties", {}))


expectations = {
    ("getDashboardData", "options"): {"filter", "search", "view", "historySearch"},
    ("setConfiguration", "configuration"): {
        "settings", "groups", "rules", "cases", "templates",
        "entityRevision", "removedCaseIds", "removedTemplateIds"
    },
    ("restoreConfiguration", "configuration"): {
        "format", "version", "exportedAt", "shortcut", "settings", "groups",
        "rules", "cases", "templates", "data"
    },
    ("simulateRules", "options"): {"trigger", "limit", "accountKey", "folderURI"},
    ("performReferenceAction", "options"): {
        "calendarId", "groupId", "caseId", "templateId", "note", "dueAt", "startAt", "endAt",
        "reminderAt", "priorityLevel", "workflowStatus", "completed",
        "repeatRule", "recurrenceRule", "recurrenceInterval", "followUpAt",
        "reminderLeadMinutes", "snoozeUntil", "clearFollowUp", "action"
    },
}

assert declared_properties("previewImport", "configuration") == declared_properties("restoreConfiguration", "configuration")

for key, expected in expectations.items():
    actual = declared_properties(*key)
    assert expected <= actual, f"{key}: missing {sorted(expected - actual)}"

print("Experiment API schema contract: OK")
