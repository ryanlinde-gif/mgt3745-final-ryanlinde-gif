# Prompt: build a Must-be row

Used to produce `index.html`, `styles.css`, `app.js` and `assess.js`.
Cited in [docs/DDR-002.md](../../docs/DDR-002.md).

**Honesty note:** this file was written alongside the work, not before it. The
session that produced the build was a conversation, and this is the instruction
that conversation amounts to, reconstructed the same day. It is reusable for the
next row; it is not a transcript.

---

Build the Must-be rows in `context/FEATURES.md` for Recruiting Reality Check.

Read first, in this order: `context/PROJECT.md` for the problem,
`context/USERS.md` for who this is for, `context/FEATURES.md` for the rows,
`docs/ADR-001.md` for the architecture, `context/STANDARDS.md` for the code
rules, `context/STYLE.md` for the tokens.

Constraints that are not negotiable:

- **No runtime dependencies, no framework, no build step, no CDN script.**
  ADR-001 decided this and `evals/supply-chain.test.js` enforces it.
- **`textContent` and `createElement` only** for anything a user typed or any
  value from the data file. Never `innerHTML`.
- **Every colour a CSS custom property** declared once on `:root`, with the
  same hex strings as `context/STYLE.md`. No hex anywhere else.
- **The users are minors and their parents.** Prefer not collecting data over
  collecting it carefully. If a feature does not need to store something, it
  must not store it.

For the level assessment specifically, "honest" is the requirement and it means
three concrete things, not a tone:

1. Return a **range of divisions, never a single one**.
2. **Show every input's contribution** and the total, so a user can disagree
   with a part rather than with a verdict.
3. **Always state what the assessment cannot see** — film, position, speed, what
   her current coach would say — including when the result is good.

Write the assessment as a pure function in its own file so an eval can call it
without a browser. Then write evals for each row, and make a profile with
unanswered questions a refusal rather than a score.

Do not pick the band thresholds, the band labels, or the wording of the caveat.
Those are mine.
