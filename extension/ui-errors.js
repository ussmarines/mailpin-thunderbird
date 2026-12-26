"use strict";

function safeErrorName(error) {
  return String(error?.name || "Error").replace(/[^a-z0-9_-]/gi, "").slice(0, 48) || "Error";
}
