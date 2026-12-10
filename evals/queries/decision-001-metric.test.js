// The DECISION-001 outcome metric, as a rerunnable query rather than a number
// someone typed into a document.
//
// DECISION-001 asks: does the level assessment lead the product, or the coach
// list? The metric is how many of the three users in docs/FEEDBACK.md name the
// ASSESSMENT on the disappointment question. Threshold is 2 of 3. The guardrail
// is that no user says the range is wrong about them, and one breach is enough.
//
// This file reads FEEDBACK.md and recomputes the answer, so the decision cannot
// drift from the evidence. Re-run it after editing FEEDBACK.md:
//     npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const PATH = "docs/FEEDBACK.md";

/** Rows look like: | 1 | parent of a 2028 | assessment | no | ... */
function readSessions() {
  if (!existsSync(PATH)) return [];
  return readFileSync(PATH, "utf8")
    .split("\n")
    .filter((l) => /^\|\s*\d+\s*\|/.test(l))
    .map((l) => l.split("|").map((c) => c.trim()))
    .map((c) => ({ id: c[1], role: c[2], missedMost: (c[3] || "").toLowerCase(), rangeWrong: (c[4] || "").toLowerCase() }));
}

test("DECISION-001: the metric is computed from FEEDBACK.md, not asserted", () => {
  const sessions = readSessions();

  if (sessions.length === 0) {
    // Before the sessions this is the honest state, and saying so is the point.
    console.log("    DECISION-001: 0 sessions recorded. Metric cannot be computed yet.");
    return;
  }

  const namedAssessment = sessions.filter((s) => s.missedMost.includes("assessment")).length;
  const breaches = sessions.filter((s) => s.rangeWrong.startsWith("y"));

  console.log(`    n = ${sessions.length}`);
  console.log(`    named the assessment on the disappointment question: ${namedAssessment} of ${sessions.length}`);
  console.log(`    threshold for reordering FEATURES.md: 2`);
  console.log(`    verdict: ${namedAssessment >= 2 ? "REORDER, assessment leads" : "DEFAULT HOLDS, coach list leads"}`);
  console.log(`    guardrail breaches (range wrong about them): ${breaches.length}`);

  assert.ok(sessions.length >= 3, `the brief requires at least three users; FEEDBACK.md has ${sessions.length}`);
  assert.equal(
    breaches.length, 0,
    `GUARDRAIL BREACH: ${breaches.map((b) => `session ${b.id} (${b.role})`).join(", ")} said the range was wrong about them. ` +
    `Per DECISION-001 the assessment does not lead regardless of preference, and this test is meant to fail until that is recorded.`,
  );
});
