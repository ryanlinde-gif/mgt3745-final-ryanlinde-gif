// ---------------------------------------------------------------------------
// REVIEW, 2026-12-10. Ryan Linde.
//
// I went through every number and every sentence in this file and I am
// leaving all of them as they are. Here is why, for the two that matter.
//
// Club level is worth 5 and contact is worth 2 because contact is mostly
// marketing. I have seen kids sitting on a stack of camp invitations and ID
// camp emails with nothing real behind any of it. It costs a coach nothing to
// send those. The league you are playing in took years to get into and you
// cannot fake it. The thing you can fake is worth less.
//
// The 6 to 7 band is the one that tells a family to spend $400 on a camp, and
// I am comfortable with 6 sitting in it. A kid at 6 is a regional league
// starter who nobody has watched yet. She can already play at that level. The
// only thing missing is a coach seeing her, and a camp is the cheapest way to
// fix that. That is different from telling her she is going D1, which is why
// the band says camps worth attending and not an offer.
// ---------------------------------------------------------------------------
// rubric.js — THE RUBRIC. This file is mine. Ryan Linde, hand-written.
//
// Everything in here is a judgement about what a high school player's
// prospects actually are, and about what is fair to say to a fifteen-year-old.
// assess.js is the machinery that applies this file; it was delegated and
// reviewed. This file was not delegated, and docs/DDR-002.md says so, and says
// why.
//
// The reason the split exists: every eval in evals/ checks that the assessment
// BEHAVES as specified — a range, its working shown, its blind spots stated.
// Not one of them can check that an ECNL Regional League starter contacted by
// one coach really is a D2 player. If a number or a sentence in this file is
// wrong, the product is wrong in a way no test catches. That is exactly the
// kind of thing that should not be delegated.

// ---------------------------------------------------------------------------
// What each answer is worth.
//
// Club level is out of 5 and the other two are out of 2 each. That is the
// claim that where you already play matters more than whether anyone has
// emailed you. Contact is noisy: a coach can email a hundred players over one
// weekend, which is why the question on the page says a camp invitation sent
// to a mailing list does not count.
// ---------------------------------------------------------------------------
export const WEIGHTS = { clubLevel: 5, starter: 2, contact: 2 };
export const MAX_SCORE = WEIGHTS.clubLevel + WEIGHTS.starter + WEIGHTS.contact;

// ---------------------------------------------------------------------------
// The bands.
//
// No band is a single division, and no band says "D1" on its own. That is a
// rule, not an accident of where the numbers fell. A tool that tells a
// teenager she is going D1 has made a promise it cannot keep, and the one
// thing this product sells is that it does not do that.
//
// "D2, with D1 camps worth attending" at 6 to 7 is the band that costs money:
// it is the one that sends a family to a four-hundred-dollar camp. It sits
// there because a starter in a strong regional league with one real contact
// has a genuine reason to be seen by a D1 staff, and not a genuine reason to
// expect an offer from one.
// ---------------------------------------------------------------------------
export const BANDS = [
  { min: 0, max: 3, band: "NAIA and D3", divisions: ["NAIA", "D3"] },
  { min: 4, max: 5, band: "D3 and D2", divisions: ["D3", "D2"] },
  { min: 6, max: 7, band: "D2, with D1 camps worth attending", divisions: ["D2", "D1"] },
  { min: 8, max: 9, band: "D1 and D2", divisions: ["D1", "D2"] },
];

// ---------------------------------------------------------------------------
// What the assessment cannot see.
//
// Shown every time, including when the result is good. A caveat that appears
// only after bad news is a consolation prize rather than a disclosure.
// Film is first because film is the first thing a coach asks for.
// ---------------------------------------------------------------------------
export const CANNOT_SEE = [
  "game film, which is the first thing a coach asks for",
  "your position and how you are used in it",
  "your speed, your size, and how you defend",
  "what your current coach would say about you",
];

// The caveat under every result.
export const CAVEAT =
  "This is a starting range, not a verdict, and it is built from three " +
  "answers you gave about yourself. A coach who watches you play will know " +
  "more in ten minutes than this page can. Use it to decide where to write " +
    "first, not whether to keep playing. If this range feels wrong about you, " +
  "it probably is. It cannot see your film, your position, or your pace, and " +
  "those are three of the four things that actually decide this.";

// Shown when someone has not answered enough to be scored. A refusal, not a
// guess. An earlier version scored an unanswered question as zero and told
// people they were NAIA and D3 on no information at all.
export const REFUSAL = "Answer the first three questions and I can give you a range.";
