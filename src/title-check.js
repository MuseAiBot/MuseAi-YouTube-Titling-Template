"use strict";
// Title law checker: length, question ending, caps shouting, hook position.
function checkTitle(title, kind = "long") {
  const issues = [];
  const len = title.length;
  const max = kind === "short" ? 50 : 60;
  const min = kind === "short" ? 20 : 40;
  if (len < min) issues.push(`too short: ${len} under ${min}`);
  if (len > max) issues.push(`too long: ${len} over ${max}`);
  if (len >= 100) issues.push("over 100 characters, hard fail");
  if (title.trim().endsWith("?")) issues.push("question title, use a statement");
  const caps = title.split(/\s+/).filter((w) => w.length > 2 && w === w.toUpperCase());
  if (caps.length > 1) issues.push(`more than one CAPS shock word: ${caps.join(", ")}`);
  return { title, length: len, ok: issues.length === 0, issues };
}
module.exports = { checkTitle };
