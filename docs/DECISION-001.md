# DECISION-001: Does the level assessment lead the product, or the coach list?

**Committed before deployment and before any user has seen the product.** There
is no deployed URL at the time of this commit and `docs/FEEDBACK.md` is empty,
which `git log` shows.

## The choice

`FEATURES.md` lists two Must-be rows and puts them in this order:

1. **Verified coach addresses for her level** — the list
2. **Honest level assessment** — the judgement

Row 1 leads today because it is the thing that capped my sister at six emails.
But my mother asked for row 2 by name, and the Loose prediction in
`context/EVALS.md` says the assessment will matter more than the list. Both
cannot lead. The question is which one the product opens with and which one the
next two weeks of work go into.

## Committed before the evidence (2026-12-10)

**Default action:** change nothing. The coach list stays row 1 and leads the
page. This is the cheap, reversible option: it is what is already specified and
what the build already does, so choosing it costs nothing and reordering later
costs one commit.

**Owner and deadline:** Ryan Linde, resolved by 2026-12-14.

**Evidence that would change it:**

- **Outcome metric.** Of the three users in `docs/FEEDBACK.md`, how many name
  the **level assessment** rather than the coach list when asked the
  disappointment question: *"if this went away tomorrow, what would you miss
  most?"* Counted as a number out of three, never a percentage, as the brief
  requires under ten users. The question is asked before either feature is
  described as more important than the other.
- **Threshold.** **2 of 3.** At 2 or 3 I reorder `FEATURES.md` so the level
  assessment is row 1, and say so in a dated commit. At 0 or 1 the default
  stands and the Loose prediction in `EVALS.md` resolves against me.
- **Guardrail.** **No user may say the assessment told them something they
  believe is false.** The assessment places an athlete at a division level. If
  any of the three says that placement is wrong about them, the assessment does
  not lead regardless of how much they liked it, because a confident wrong
  answer to a teenager about their own prospects is worse than no answer. One
  breach is enough; this is not a count.

**Why a guardrail and not just a threshold.** The outcome metric measures what
people want. The guardrail measures what the product should be allowed to do.
My mother asking for an honest level assessment is a reason to build one, not a
reason to trust the one I built.

## Resolved beneath (date)

*Not yet. Resolved after the three sessions, with the numbers and n.*

Result:
Decision:
Reversal trigger:
