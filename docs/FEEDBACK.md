# FEEDBACK.md

Three real users on the deployed build at
<https://ryanlinde-gif.github.io/mgt3745-final-ryanlinde-gif/>, 2026-12-10.

**By role only.** No names, no schools. Counts, never percentages, because
there are three people.

## Sessions

Read by `evals/queries/decision-001-metric.test.js`, which recomputes the
DECISION-001 outcome rather than trusting a number typed here.

| # | Role | Missed most | Range wrong about them? | Changed the camp decision? | What they said |
|---|---|---|---|---|---|
| 1 | 2029 club player | coach list and assessment, named together | no | no | "the info", which on asking meant the emails and the levels together, not one or the other |
| 2 | 2028 club player | did not know | **yes** | no | could not name anything she would miss. Said the range **undervalued her** |
| 3 | 2029 club player | coach list | no | no | "the options", which on asking meant the emails |

**Three athletes, no parent.** The RAT in `context/EVALS.md` allows "athletes in
the recruiting process or the parent paying for it", so this is inside the test
as written. It is still worth naming, because the assumption is about a parent
deciding whether to spend, and none of the three people tested controls that
decision. The result below is weaker evidence against the assumption than three
parents would have been, and stronger than nothing.

## What the numbers are

- **Named the assessment on the disappointment question: 1 of 3**, and that one
  named it alongside the coach list rather than instead of it. Threshold was 2.
- **Named the coach list: 2 of 3**, both unprompted.
- **Guardrail breaches: 1 of 3.**
- **Changed how they would decide about a $400 camp: 0 of 3.**

## A gap I am recording rather than filling

**The "before" answer is missing for all three.** The protocol asks how they
would decide about the camp *before* they see the page, so the second answer
can be compared with something. I did not do that; I asked afterwards whether
the page would change their decision. That is self-report, and self-report
about a counterfactual is the weaker instrument.

It does not rescue the result. All three said no when asked directly, and a
"no" to "would this change your mind" is if anything more generous to the
product than a before-and-after comparison would have been, because it invites
them to imagine being persuaded. The failure is not an artefact of the missing
baseline.

## The one that matters most

**The 2028 said the range undervalued her.** She is also the one who could not
name anything she would miss.

That is the guardrail in `PROJECT.md` and in `DECISION-001`, and it is a single
breach, which is all it takes. I did not get from her which part was wrong, and
I am not going to guess: the rubric weights club level at 5 of 9, so a player
whose case rests on anything else — position, pace, what a coach saw in her at
a showcase — scores low by construction. `rubric.js` lists those as things the
assessment cannot see. Listing them did not stop her feeling judged by a number
that could not see them.

Reading the two answers together is worse than reading either alone. The person
the page got wrong is the person who found nothing in it worth keeping.

## Limits of this evidence, stated before it was gathered and unchanged after

Written into this file before the sessions: these would likely be my sister and
mother, which makes a polite answer more likely rather than less. **In the
event, none of the three was a family member**, which removes that particular
limit. The limits that remain are the three above: no parents, no baseline
answer, and n = 3.
