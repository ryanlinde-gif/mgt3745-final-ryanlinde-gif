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

const plain = (cell) => (cell || "").replace(/[*_`]/g, "").trim().toLowerCase();

/** Rows look like: | 1 | parent of a 2028 | assessment | no | ... */
function readSessions() {
  if (!existsSync(PATH)) return [];
  return readFileSync(PATH, "utf8")
    .split("\n")
    .filter((l) => /^\|\s*\d+\s*\|/.test(l))
    .map((l) => l.split("|").map((c) => c.trim()))
    .map((c) => ({
      id: c[1],
      role: c[2],
      // Strip markdown emphasis before matching. A "**yes**" in the guardrail
      // column once read as "no breaches" because the check was startsWith("y")
      // and the cell started with an asterisk. A guardrail test that quietly
      // misses a breach is worse than no guardrail test, so it is stripped here
      // rather than being a rule about how to write the table.
      missedMost: plain(c[3]),
      rangeWrong: plain(c[4]),
    }));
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

  // The guardrail fired: session 2 said the range undervalued her. DECISION-001
  // pre-committed the response, so this test no longer asks "were there zero
  // breaches". It asks whether the response was actually carried out, which is
  // the only thing that distinguishes a guardrail from a sentence in a document.
  if (breaches.length > 0) {
    const page = readFileSync("index.html", "utf8");
    const coachesAt = page.indexOf('id="coaches"');
    const assessmentAt = page.indexOf('id="assessment"');
    assert.ok(
      coachesAt < assessmentAt,
      `GUARDRAIL BREACH recorded (${breaches.map((b) => `session ${b.id}, ${b.role}`).join("; ")}), ` +
      `but index.html still renders the assessment above the coach list. ` +
      `DECISION-001 says the assessment does not lead once the range is wrong about someone.`,
    );
    console.log(`    guardrail response: assessment demoted below the coach list in index.html`);
  }

  // Not met either way: 1 of 3 named the assessment, and alongside the coach
  // list rather than instead of it. The default in DECISION-001 holds.
  assert.ok(
    namedAssessment < 2,
    `${namedAssessment} of ${sessions.length} named the assessment, which meets the threshold. ` +
    `FEATURES.md should be reordered and this assertion replaced.`,
  );
});
