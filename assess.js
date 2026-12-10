// assess.js
// The machinery that applies the rubric. A pure function, so an eval can call
// it without a browser.
//
// Every number and every sentence a user reads comes from rubric.js, which is
// hand-written and not delegated. This file decides nothing; it adds three
// numbers, finds the band, and refuses when it has not been given enough to
// work with. The split is deliberate and docs/DDR-002.md explains it.
//
// F2 says the assessment must be HONEST. Three things make it honest rather
// than flattering, and all three are enforced here:
//   1. It returns a RANGE, never a single division.
//   2. It shows every input's contribution, so a user can disagree with a part
//      rather than with a verdict.
//   3. It says what it cannot see, which is most of what a coach would look at.

import { WEIGHTS, MAX_SCORE, BANDS, CANNOT_SEE, CAVEAT, REFUSAL } from "./rubric.js";

export function assess(profile) {
  // Number("") is 0, not NaN, so an unanswered question would have scored zero
  // and produced a confident bottom-of-range result from no information at
  // all. An eval caught that before any user saw it. Unanswered is refused,
  // not scored.
  const answered = (v) => v !== "" && v !== null && v !== undefined && Number.isFinite(Number(v));
  if (!answered(profile.clubLevel) || !answered(profile.starter) || !answered(profile.contact)) {
    return { ok: false, message: REFUSAL };
  }

  const clubLevel = Number(profile.clubLevel);
  const starter = Number(profile.starter);
  const contact = Number(profile.contact);

  const reasons = [
    { label: "Level you play now", points: clubLevel, of: WEIGHTS.clubLevel },
    { label: "Starting at that level", points: starter, of: WEIGHTS.starter },
    { label: "A coach has contacted you directly", points: contact, of: WEIGHTS.contact },
  ];

  const score = clubLevel + starter + contact;
  const match = BANDS.find((b) => score >= b.min && score <= b.max) ?? BANDS[0];

  return {
    ok: true,
    score,
    maxScore: MAX_SCORE,
    band: match.band,
    divisions: match.divisions,
    reasons,
    cannotSee: CANNOT_SEE,   // stated every time, not only when the score is low
    caveat: CAVEAT,
  };
}
