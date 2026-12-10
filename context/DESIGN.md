---
tokens:
  color:
    text:              { $type: color, $value: "#172b40" }
    text-muted:        { $type: color, $value: "#45586b" }
    background:        { $type: color, $value: "#f7f9fb" }
    surface:           { $type: color, $value: "#fafafa" }
    primary:           { $type: color, $value: "#123552" }
    on-primary:        { $type: color, $value: "#ffffff" }
    border:            { $type: color, $value: "#526578" }
    divider:           { $type: color, $value: "#b8c5d0" }
    focus:             { $type: color, $value: "#b16d00" }
    danger:            { $type: color, $value: "#922020" }
    attention:         { $type: color, $value: "#7a3d00" }
    attention-surface: { $type: color, $value: "#ffe8c2" }
  font:
    body:     { $type: fontFamily, $value: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"] }
    size-min: { $type: dimension, $value: "14px" }
  space:
    unit:   { $type: dimension, $value: "8px" }
  radius:
    card:   { $type: dimension, $value: "4px" }
---

# Design rationale

Values carried from `context/STYLE.md`, where the contrast ratios were computed
per pair. Every token above appears in `styles.css` as a CSS custom property
with the same hex string, and nothing outside that `:root` block hard-codes a
colour. `evals/supply-chain.test.js` is not what enforces that; a reader
comparing the two files is.

## Who this is for, and what that changes

A high school athlete, often on a phone, and a parent who is deciding whether
to spend four hundred dollars. Neither is browsing. Both want one answer.

**The range is the largest object on the page**, at 2rem, because it is the
answer they came for. Everything else is smaller than it. That is the Instagram
restraint rule from `STYLE.md` applied literally: the chrome gets out of the way
and the thing you came for is the biggest thing on screen.

**Contrast.** Body text is `text` on `background`, 13.67:1, well past the 4.5:1
the WCAG AA threshold asks for. The computations are in `STYLE.md`.

## Where `attention` may appear, and where it may not

`attention` and `attention-surface` are the amber pair, and they do exactly two
jobs on this page:

1. Saying the assessment is a **starting range, not a verdict**.
2. Saying the coach set is **synthetic and dated**.

**They may not be used to react to a user's result.** A student who lands in
NAIA and D3 sees the same amber block, in the same place, with the same wording,
as a student who lands in D1 and D2. Styling that appears only when you have
done badly is a verdict with the words removed, and this product's whole claim
is that it does not deliver verdicts. That rule came out of a review on the team
project in Phase 3, where a build said "whether to apply is your call" in text
while rendering the below-average case in a warning box.

`danger` is declared and currently unused. It is reserved for a failure the
user must act on, such as the coach set failing to load, and not for a low
score.

## What is deliberately absent

No logo, no illustration, no progress bar, no score ring, no colour coding of
divisions. Every one of those was available and every one would imply a ranking
of outcomes. D3 is not a worse answer than D1; it is a different one, and the
page should not shade it.
