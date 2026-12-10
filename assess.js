// assess.js
// The level assessment, as a pure function so an eval can call it without a
// browser. Exported for evals/ and loaded as a plain script by app.js.
//
// F2 says the assessment must be HONEST. Three things make it honest rather
// than flattering, and all three are deliberate:
//   1. It returns a RANGE, never a single division.
//   2. It shows every input's contribution, so a user can disagree with a part
//      rather than with a verdict.
//   3. It says what it cannot see, which is most of what a coach would look at.

export const BANDS = [
  { min: 0, max: 3,  band: "NAIA and D3",      divisions: ["NAIA", "D3"] },
  { min: 4, max: 5,  band: "D3 and D2",        divisions: ["D3", "D2"] },
  { min: 6, max: 7,  band: "D2, with D1 camps worth attending", divisions: ["D2", "D1"] },
  { min: 8, max: 9,  band: "D1 and D2",        divisions: ["D1", "D2"] },
];

export function assess(profile) {
  // Number("") is 0, not NaN, so an unanswered question would have scored zero
  // and produced a confident "NAIA and D3" from no information at all. An eval
  // caught that before any user saw it. Unanswered is refused, not scored.
  const answered = (v) => v !== "" && v !== null && v !== undefined && Number.isFinite(Number(v));
  if (!answered(profile.clubLevel) || !answered(profile.starter) || !answered(profile.contact)) {
    return { ok: false, message: "Answer the first three questions and I can give you a range." };
  }

  const clubLevel = Number(profile.clubLevel);
  const starter = Number(profile.starter);
  const contact = Number(profile.contact);

  const reasons = [
    { label: "Level you play now", points: clubLevel, of: 5 },
    { label: "Starting at that level", points: starter, of: 2 },
    { label: "A coach has contacted you directly", points: contact, of: 2 },
  ];
  const score = clubLevel + starter + contact;
  const match = BANDS.find((b) => score >= b.min && score <= b.max) ?? BANDS[0];

  return {
    ok: true,
    score,
    maxScore: 9,
    band: match.band,
    divisions: match.divisions,
    reasons,
    // Stated every time, not only when the score is low.
    cannotSee: [
      "game film, which is the first thing a coach asks for",
      "your position and how you are used in it",
      "your speed, your size, and how you defend",
      "what your current coach would say about you",
    ],
  };
}
