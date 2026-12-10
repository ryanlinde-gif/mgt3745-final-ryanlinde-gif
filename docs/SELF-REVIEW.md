# Self-Review

Ryan Linde. Individual final project, 2026-12-10.
Live: <https://ryanlinde-gif.github.io/mgt3745-final-ryanlinde-gif/>

| Criterion | Evidence | What I would improve |
|---|---|---|
| **Specification** | [`FEATURES.md`](../context/FEATURES.md) rows, Kano-classified, each with an EARS acceptance statement. Both Must-be rows are built and the spec's row order turned out to be right when the page was wrong. [`PROJECT.md`](../context/PROJECT.md) carries three success measures: one outcome, one leading indicator, one guardrail | The spec never said **which of the two Must-be rows leads the page**, so the build put the assessment on top and contradicted row order for a month without anything failing. A spec that orders rows should say whether order means anything |
| **Architecture** | [`ADR-001`](ADR-001.md) with the Gate scored 100/91/84 and weights committed before scores. [`ADR-002`](ADR-002.md) reverses it: no backend, because both Must-be rows are reads and the users are minors. Names three costs it accepts | ADR-001 chose a database for a product that had no write path. I should have caught that at the Gate, where the question "what writes to this?" would have taken a minute. Instead I built a Worker and deleted it |
| **Implementation** | Five files, zero dependencies, no build step. [`rubric.js`](../rubric.js) holds every judgement; [`assess.js`](../assess.js) holds the machinery and decides nothing. 17 evals. No `innerHTML` for any user string | The rubric and the machinery were one file until the last day. Splitting them was the right call and I made it for the wrong reason — to prove authorship for a grader — and only then noticed it was better design |
| **Delegation** | [`DDR-001`](DDR-001.md), [`DDR-002`](DDR-002.md), [`DDR-LOG`](DDR-LOG.md). 13 net hours saved. One commit, `0045f21`, carries no Claude co-author trailer, which is how the human work is identified | I let Claude write the first draft of my own reasoning and had to be told no. The arrangement I landed on — I decide, it words, the DDR says so — is honest, but I reached it by being pushed back on rather than by setting it up |
| **Verification** | 17 evals, run against the deployed URL and not only localhost. An eval caught `Number("")` scoring an unanswered question as zero and producing a confident result from nothing. [`decision-001-metric.test.js`](../evals/queries/decision-001-metric.test.js) recomputes the decision from `FEEDBACK.md` instead of trusting a number. A [judgment eval](../evals/judgment/RESULTS.md) with a second grader scored what no assertion can, and my scores went in first | My own guardrail eval had a bug that made it report **zero breaches when there was one**, because a markdown `**yes**` failed a `startsWith("y")` check. The test that exists to catch the worst outcome was the one test I never tested against a positive case |
| **Communication** | [`README`](../README.md) states what is incomplete in its status line, not in a footnote. [`AUDIT.md`](AUDIT.md) Audit 2 records a finding I caused. [`FEEDBACK.md`](FEEDBACK.md) records the user who said the product got her wrong | The README said "14 checks" for a day after there were 17. Small, but it is the number a reader would use to decide whether to trust the rest |
| **Craft** | [`DESIGN.md`](../context/DESIGN.md): twelve tokens, contrast computed per pair, and one rule — the amber pair may never react to how well a user scored, because styling that appears only after bad news is a verdict with the words removed | No keyboard-only pass and no screen-reader pass. There is `aria-live` on the status line and that is it. For a page whose users are on phones, I checked contrast and called it accessibility |

## The production verdict

**No, not as it stands, and the reason is the RAT and not the code.**

The code is fine. 17 evals pass, there are no dependencies, nothing is stored,
and the page does what `FEATURES.md` says. If the question were "is this
deployable", it is deployed.

The question is whether it should be put in front of families, and
[`EVALS.md` §0.3](../context/EVALS.md) says no. **The riskiest assumption
failed, 0 of 3.** Seeing which coaches exist at your level, with addresses,
changed nobody's spending decision. I wrote down on 2026-11-11 what a failure
would mean — *the product has to make an argument, not just a display, and
that is a different build* — and I am not going to discover a reason that
sentence does not apply now that it is inconvenient.

Against that: **1 of 3 users said the assessment got her wrong**, and she was
also the one who could not name anything she would miss. A tool that tells a
sixteen-year-old she is worth less than she is, and gives her nothing she
values in exchange, should not be handed to more sixteen-year-olds on the
strength of two polite answers.

What would change the verdict: the coach list alone, with no assessment,
tested on **parents** rather than athletes, with the before-answer actually
collected. Two of three reached for the coach list unprompted and nobody asked
for it in any interview. That is the signal in this project, and it is not the
feature I spent the most time on.

## What the second grader found that I did not

[`evals/judgment/RESULTS.md`](../evals/judgment/RESULTS.md) in full. Two
things are worth lifting out, because both are faults in the product rather
than in the scoring.

**The page lists its blind spots and then ignores them.** He marked "shows its
working" below 5 on every single case; I marked it 5 on every single case. The
working shows how the number was built, not how much weight it can carry, so a
player whose case rests on film or pace gets a confident total sitting directly
above a paragraph conceding that those things are missing. Both halves are
honest and together they undervalue her. That is a better account of the 2028
user in `FEEDBACK.md` than anything in my own scoring produced.

**I guarded one end of the range and not the other.** I gave Case A, the
harshest output, a 2 for overselling. He gave it a 5 and went instead to
**Case C, the top band**, as the least honest output in the set — the one
telling an ECNL starter "D1 and D2" off three dropdown answers. I built the
whole rubric against *underselling*: no band says D1 alone, every result lists
its blind spots. I had a guardrail for telling a kid she is worth less than she
is, it fired on a real user, and I had nothing at all for the opposite.

Neither is fixed. Connecting the working to the blind spots is real work, and a
ceiling caveat belongs in `rubric.js`, which is mine. Shipping either tonight
on one grader's say-so would be the kind of change this project spent a term
arguing against.

## Homogenization Check

**What about this could AI not have generated without me.**

**The rubric.** [`rubric.js`](../rubric.js) is the whole product — five
weights, four band thresholds, what the page admits it cannot see, and the
sentence under the range. Claude could have produced a plausible version of all
of it. It could not have produced *this* one, because the reasoning is from two
years of watching this happen: club level is worth more than contact **because
contact is mostly marketing**, and I have seen players sitting on a stack of
camp invitations with nothing real behind any of them. That is in the file, in
commit `0045f21`, in my words and under my sign-off.

**The Gate weights and the audit weights, committed before the scores.**
Stability 35, exit cost 30, pricing 20, institutional fit 15 — because the
users are minors, which is a judgement about who is harmed, not an optimisation.

**The prediction I got wrong, in writing, before the build.** I predicted the
level assessment would matter more than the coach list, because my mother
asked for the assessment by name. Two of three users reached for the coach
list and none named the assessment alone. A model would not have had my
mother's interview to be misled by, and would not have had the specific wrong
intuition that comes from being close to this. The Loose stake in
[`EVALS.md`](../context/EVALS.md) is unedited, and being wrong there is worth
more than a prediction safe enough to be right.

**Three real people who did not say what I wanted.** The 2028 who said the
range undervalued her is not a synthetic test case, and the product changed
because of her: the coach list now renders above the assessment.

**And the thing I had to be argued into.** When I asked for my own reasoning to
be written for me, the answer was no, and the arrangement we landed on is
recorded in [`DDR-002`](DDR-002.md) rather than smoothed over: the judgements
are mine, much of the wording is not. The honest version of that sentence is
the part a model would not have volunteered about itself.
