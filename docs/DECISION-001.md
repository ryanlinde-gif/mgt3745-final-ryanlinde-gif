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

---

## Resolution, 2026-12-10

Evidence: `docs/FEEDBACK.md`, three users. The count is recomputed by
`evals/queries/decision-001-metric.test.js` from that file, so this section
cannot drift from it. **Nothing above this line has been edited.**

### The metric: threshold not met

**1 of 3 named the assessment**, and named it alongside the coach list rather
than instead of it. The threshold was 2. **Two of three named the coach list
unprompted.**

**The default holds. The coach list leads and `FEATURES.md` is not reordered.**
That is the outcome the criteria committed to before deployment, and it is also
the outcome I predicted against in the Loose stake in `context/EVALS.md`, which
is now resolved as wrong.

### The guardrail: BREACHED

**One of three said the range undervalued her.** One breach was pre-committed
as enough, and it is not traded against the fact that others found the page
useful.

So the decision is not merely "the default holds because the vote was short".
**The assessment does not lead because it was wrong about someone**, and those
are different reasons that happen to point the same way. If all three had named
the assessment, this breach would still have demoted it.

### What changed in the product

`index.html` now renders the coach list **above** the assessment. The page had
been contradicting its own spec: `FEATURES.md` has verified addresses as row 1
and the assessment as row 2, and the page showed them in the other order.

The eval was rewritten to match. It no longer asserts that there were zero
breaches, which is now false and would have to be deleted or ignored. It
asserts that **the response to the breach was actually carried out** — that
`index.html` orders the sections correctly — and it fails if anyone puts the
assessment back on top while the breach stands in `FEEDBACK.md`. A guardrail
that only describes what should have happened is a sentence; one that fails the
build is a guardrail.

### What I did not do

**I did not change the rubric to score her higher.** She may well be right that
she is better than a 5 of 9, and the fix for that is not a thumb on the scale.
`rubric.js` weights club level at 5 of 9, so a player whose case rests on
position, pace, or what a coach saw at a showcase scores low by construction —
and those are three of the four items already listed under what the assessment
cannot see. Listing them did not stop her feeling judged by a number that could
not see them, which is a finding about the design and not a reason to inflate it.

**I did not record which part she disagreed with**, because I did not ask and
will not reconstruct it. That is a gap in the session, not a gap in her answer.

### What this costs

The honest reading is that the assessment is the weaker of the two features.
It was the one my mother asked for by name in `USERS.md`, it is the one with
the most evals behind it, and it is the one that got a person wrong. The coach
list — the thing nobody asked for and the thing my original framing was
about — is what two of three reached for.

A caveat under the range saying that a result which feels wrong probably is
wrong, because the page cannot see most of what matters, would be the smallest
honest response to the breach. That text lives in `rubric.js`, which is mine
and not delegated, so it is a decision I have to make rather than one that gets
written for me.
