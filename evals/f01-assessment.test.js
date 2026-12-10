// Evals for the two Must-be rows in context/FEATURES.md.
//   Row 1: verified coach addresses for her level
//   Row 2: honest level assessment
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { assess } from "../assess.js";

const data = JSON.parse(readFileSync("data/coaches.json", "utf8"));

/* ---- Row 2: honest level assessment ---------------------------------- */

test("F-02a: every profile gets a RANGE of divisions, never a single one", () => {
  for (let club = 1; club <= 5; club++)
    for (let starter = 0; starter <= 2; starter++)
      for (let contact = 0; contact <= 2; contact++) {
        const r = assess({ clubLevel: club, starter, contact });
        assert.ok(r.ok, `${club}/${starter}/${contact} should produce a result`);
        assert.ok(
          r.divisions.length >= 2,
          `${club}/${starter}/${contact} returned a single division: ${r.divisions}`,
        );
      }
});

test("F-02b: the assessment shows its working, one line per input", () => {
  const r = assess({ clubLevel: 3, starter: 1, contact: 0 });
  assert.equal(r.reasons.length, 3);
  assert.equal(r.reasons.reduce((n, x) => n + x.points, 0), r.score);
});

test("F-02c: it always says what it cannot see, even at the top of the range", () => {
  const top = assess({ clubLevel: 5, starter: 2, contact: 2 });
  assert.equal(top.band, "D1 and D2");
  assert.ok(top.cannotSee.length >= 3, "a top result must still list its blind spots");
  assert.ok(top.cannotSee.some((s) => s.includes("film")), "film is the first thing a coach asks for");
});

test("F-02d: a higher profile never scores lower (the rubric is monotonic)", () => {
  const low = assess({ clubLevel: 2, starter: 1, contact: 0 });
  const high = assess({ clubLevel: 4, starter: 1, contact: 0 });
  assert.ok(high.score > low.score, "playing at a higher level must not lower the range");
});

test("F-02e: an incomplete profile is refused rather than guessed at", () => {
  const r = assess({ clubLevel: "", starter: 2, contact: 1 });
  assert.equal(r.ok, false);
  assert.match(r.message, /Answer the first three/);
});

/* ---- Row 1: verified coach addresses for her level -------------------- */

test("F-01a: every band maps to coaches that exist in the set", () => {
  for (let club = 1; club <= 5; club++) {
    const r = assess({ clubLevel: club, starter: 1, contact: 1 });
    const matches = data.coaches.filter((c) => r.divisions.includes(c.division));
    assert.ok(matches.length > 0, `band "${r.band}" matched no coaches`);
  }
});

test("F-01b: every coach row carries the fields the page renders", () => {
  for (const c of data.coaches) {
    for (const field of ["first_name", "last_name", "school", "email", "division", "conference", "state"]) {
      assert.ok(c[field], `coach ${c.id} is missing ${field}`);
    }
  }
});

test("F-01c: the shipped set is synthetic, which the page claims in writing", () => {
  assert.equal(data.synthetic, true);
  for (const c of data.coaches) {
    assert.match(
      c.email, /@[a-z]+\.example\.edu$/,
      `coach ${c.id} has an address outside example.edu: ${c.email}`,
    );
  }
});

test("F-01d: the division mix matches the real database's proportions", () => {
  // Real set: D1 292, D2 247, D3 157, NAIA 126 of 822. The sample keeps the
  // shape so the assessment's bands are not easier or harder than reality.
  const share = (d) => data.coaches.filter((c) => c.division === d).length / data.coaches.length;
  const real = { D1: 292 / 822, D2: 247 / 822, D3: 157 / 822, NAIA: 126 / 822 };
  for (const [div, expected] of Object.entries(real)) {
    assert.ok(
      Math.abs(share(div) - expected) < 0.04,
      `${div} is ${(share(div) * 100).toFixed(1)}% of the sample, real is ${(expected * 100).toFixed(1)}%`,
    );
  }
});

test("F-01e: the set carries a collection date the page can show", () => {
  assert.match(data.collected_on, /^\d{4}-\d{2}-\d{2}$/);
});

// Added when the rubric was split out of assess.js. The point of that split is
// that one hand-written file owns every judgement a user reads; a copy of the
// caveat sitting in app.js would quietly undo it.
test("F-02f: the caveat the page shows comes from the rubric, not from app.js", async () => {
  const { CAVEAT } = await import("../rubric.js");
  const page = readFileSync("app.js", "utf8");

  assert.equal(assess({ clubLevel: 4, starter: 2, contact: 1 }).caveat, CAVEAT);
  assert.ok(
    !page.includes("not a verdict"),
    "app.js has its own copy of the caveat. It must read result.caveat so rubric.js stays the only source.",
  );
});

test("F-02g: no band is a single division, and none promises D1 alone", async () => {
  const { BANDS } = await import("../rubric.js");
  for (const b of BANDS) {
    assert.ok(b.divisions.length >= 2, `band "${b.band}" is a single division`);
    assert.notEqual(b.divisions.join(), "D1", `band "${b.band}" promises D1 on its own`);
  }
});
