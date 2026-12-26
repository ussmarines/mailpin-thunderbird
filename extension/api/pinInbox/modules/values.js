(function(scope) {
  "use strict";

  const UNSAFE_RECORD_KEYS = new Set(["__proto__", "prototype", "constructor"]);

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function normalizedText(value) {
    return String(value || "").trim().toLowerCase();
  }

  function clampNumber(value, min, max, fallback) {
    const number = Number(value);
    if (!Number.isFinite(number)) return fallback;
    return Math.min(max, Math.max(min, number));
  }

  function isSafeRecordKey(value, maxLength = 4096) {
    return typeof value === "string" && value.length > 0 && value.length <= maxLength &&
      !UNSAFE_RECORD_KEYS.has(value);
  }

  function normalizeRecord(value, {maxKeyLength = 4096} = {}) {
    const result = {};
    if (!value || typeof value !== "object" || Array.isArray(value)) return result;
    for (const [key, item] of Object.entries(value)) {
      if (isSafeRecordKey(key, maxKeyLength)) result[key] = item;
    }
    return result;
  }

  function boundedText(value, maxLength) {
    return String(value ?? "").slice(0, maxLength);
  }

  function positiveMinimum(values) {
    const candidates = values.map(Number).filter(value => Number.isFinite(value) && value > 0);
    return candidates.length ? Math.min(...candidates) : 0;
  }

  function isCompleted(ref) {
    return Boolean(ref?.completedAt || ref?.workflowStatus === "completed");
  }

  scope.PinValues = Object.freeze({clone, normalizedText, clampNumber, isSafeRecordKey, normalizeRecord, boundedText, positiveMinimum, isCompleted});
})(this);
