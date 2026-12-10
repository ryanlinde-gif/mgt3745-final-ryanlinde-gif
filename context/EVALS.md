# EVALS.md

The verification table from HW3, grown up. Five sections, in this order.
The first two are written and committed BEFORE any tool sees the spec.

## 0. Final project: RAT and Prediction Stake

**Committed 2026-11-11, before any build.** There is no product code in this
repository at the time of this commit, which `git log` shows. Sections 1 to 5
below are HW5's and are kept as the record of that phase; they are not this
project's RAT.

### 0.1 Riskiest assumption

**The assumption.** A parent deciding whether to pay for a camp or a showcase
will decide differently once they can see a record of which coaches have shown
interest and at what level.

**Why this one and not another.** `PROJECT.md` lands on a sharpened framing:
the block is not that families fail to understand value in the abstract, it is
that **they cannot get evidence of interest before they spend**. Every Must-be
row in `FEATURES.md` is built on that sentence. If seeing the evidence does not
move the spending decision, then this product is a tidier record of the same
ambiguity, and the thing standing between an interested athlete and a paying
client was never information.

It is riskier than it sounds because the interviews in `USERS.md` asked what
people *wanted*, not what would change what they *did*. My mother asked for an
honest level assessment. Wanting one and acting on one are different claims and
only the first has evidence behind it.

**Test.** Three real users by 2026-11-19, as the brief requires: athletes in the
recruiting process or the parent paying for it. Order matters, because asking
after showing the tool invites a polite answer.

1. Before showing anything, ask: *"There is a camp this spring, $400. How would
   you decide whether to pay for it?"* Record the answer verbatim.
2. Show them the record for their own situation.
3. Ask the same question again, then the disappointment question from
   `docs/FEEDBACK.md`.

**Pass.** At least **2 of 3** give a second answer that differs from their first
*and* name something they saw in the tool as the reason. A different answer with
a reason that does not refer to the tool is not a pass; neither is the same
answer stated more confidently.

**Fail.** 0 or 1 of 3. That means the evidence does not move the decision, and
the next thing to build is not more record-keeping. It would mean the product
has to make an argument, not just a display, and that is a different build.

**Limits, stated now rather than after.** My first users are likely to be my own
sister and mother, who are in `USERS.md` and consented to the interviews there.
They are real users with the real problem and they are also related to me, which
makes a polite answer more likely, not less. If the result is a pass, that limit
goes in the verdict next to it.

### 0.2 Prediction Stake (before the first build)

**Tight, a count.** **At most 1 of the 3 will change their answer.** I predict 2
or more will give substantially the same answer the second time and describe the
tool as confirming what they already suspected.

**Loose, a direction with a reason.** **The level assessment will matter more to
them than the coach-interest record**, even though the interest record is the
harder thing to build and the thing my framing is about. My mother asked for the
level assessment by name and nobody asked for a contact log. If that is right,
the Must-be ordering in `FEATURES.md` is wrong and row 2 should come before
row 1.

**Open, a question I cannot predict.** When a parent sees a record showing *few*
coaches interested, does that stop the spending or increase it? Both are
plausible and they point at opposite products. If it increases spending, this
tool has a consequence I have not designed for and should say so before it
reaches anyone outside my family.

**Resolution:** written beneath each prediction after the sessions, with the
date. The predictions are not edited.

### 0.3 Resolution, 2026-12-10

Evidence: `docs/FEEDBACK.md`. Three users, all athletes, recomputed by
`evals/queries/decision-001-metric.test.js` rather than counted by hand.
**Nothing in 0.1 or 0.2 above has been edited.**

#### The RAT: FAILED. 0 of 3.

Pass needed 2 of 3 to change how they would decide about a $400 camp and name
something in the tool as the reason. **None of them changed.**

0.1 pre-committed what a fail means, and I am not going to soften it now:
*"the evidence does not move the decision, and the next thing to build is not
more record-keeping. It would mean the product has to make an argument, not
just a display, and that is a different build."*

That is the finding. **The riskiest assumption behind this project did not
survive contact with three users.** Seeing which coaches exist at your level,
with their addresses, laid out honestly, did not move anybody's spending
decision. The framing in `PROJECT.md` says families "cannot get evidence of
interest before they spend"; these three got some of that evidence and spent
their way regardless. A fourth Must-be row of better record-keeping would not
fix it.

**What weakens the result, stated with it rather than instead of it.** All
three were athletes and none was the parent who pays, which the test as written
allows but the assumption is not about. And I never collected the before
answer, so this is self-report about a counterfactual. Both are in
`docs/FEEDBACK.md`. Neither rescues a 0 of 3: asking someone to imagine being
persuaded is the generous version of the question and it still returned no.

**What I would do next**, if this were a business decision rather than a
submission: stop building display and test whether an argument moves it — the
same coach list with a sentence saying why *this* coach, for *this* player,
this month. That is ADR territory and a different product, and I am not going
to pretend four days is enough to turn the finding into a build.

#### Tight stake: CORRECT.

Predicted at most 1 of 3 would change their answer. **0 changed.** I also
predicted they would describe the tool as confirming what they already
suspected, which is roughly what happened: two named parts of it as useful,
none described it as news.

#### Loose stake: WRONG.

I predicted **the level assessment would matter more than the coach record**,
because my mother asked for the assessment by name and nobody asked for a
contact log.

The opposite happened. **Two of three named the coach list unprompted. None
named the assessment on its own**, and the one who came closest named both
together. The third could not name anything she would miss and was also the
one the assessment got wrong.

I was wrong because I listened to what one user *asked for* in an interview
and predicted what three different users would *reach for* in front of the
thing. `USERS.md` already warned about that gap in its own research note, and I
made the mistake anyway, in writing, before the build. The prediction carried
a consequence — "if that is right, the Must-be ordering in `FEATURES.md` is
wrong and row 2 should come before row 1" — and because it was wrong, the
ordering stands. Addresses stay row 1.

#### Open question: answered, and not the way I framed it.

I asked whether seeing *few* interested coaches would stop the spending or
increase it. **Neither.** Spending did not move in either direction for any of
the three. The question assumed the record would be read as a verdict on the
player's prospects and acted on; what three people did with it was read it as
information and carry on.

The consequence I attached to one branch did not trigger. The thing I should
have been watching for instead did: **one user felt the assessment undervalued
her.** The harm I designed for was a page that drives spending. The harm that
showed up was a page that tells a sixteen-year-old she is worth less than she
is. `docs/DECISION-001.md` records what that cost.

---

## 1. RAT statement

**Written before bolt.new saw anything. 2026-09-29 17:36 EDT.**

The riskiest assumption in delegating the parent summary is that bolt.new can
read my own spec files well enough to build from them. If that is false, then
the last three weeks of writing FEATURES.md, STANDARDS.md, and STYLE.md bought
me nothing where delegation is concerned, and I should keep building by hand.

**What would show it is false:** bolt producing something that ignores the rows
I marked, invents its own coach data instead of calling my Worker, or replaces
my working contact log rather than adding a section to it. Any of those means it
treated my files as decoration rather than as instructions.

## 2. Prediction Stake (before build, 2026-09-29 17:36 EDT)

Written before bolt.new was given the spec. Prediction text is never edited;
resolutions are added underneath after the build.

- **Tight:** bolt will satisfy **3 of the 5** EARS rows (E19 to E23) on its first
  output. My reasoning: E19 and E20 ask it to display things, which is what these
  tools are good at. E21, E22, and E23 are restraint rules, and E22 and E23 in
  particular say *do not* rather than *do*. I expect the two visible rows plus one
  of the three edge cases.
  - **Resolved 2026-09-29: 5 of 5.** All five verified by running the integrated
    page, not by reading it. E21 was tested by emptying the database and
    restoring it afterwards. I was wrong, and wrong in a specific direction: I
    assumed restraint rules would be the ones a tool misses, and bolt handled
    both of them. For E23 it invented a `lastLoadFailed` flag to distinguish
    "no entries" from "could not check" — a distinction my spec required and did
    not explain how to build.

- **Loose:** bolt will add an edit or delete control to the parent summary,
  breaking E22. A list of records looks like something that wants buttons, and
  nothing about building a summary screen makes a tool think "and no controls."
  - **Resolved 2026-09-29: false.** No edit or delete control was added. The
    summary contains only `<p>`, `<ul>`, and `<li>`. Google AI Studio, given the
    identical prompt, also built it read-only, so two independent tools read
    "SHALL NOT offer any control" the same way. The rule was clear rather than
    luckily interpreted.

- **Open:** My spec never says how the parent reaches this page or how the system
  knows who they are. There is no login, and ADR-002 records that the endpoint is
  completely unauthenticated. **What does bolt do with a hole in the spec — invent
  a login, ignore the question, or ask?** Resolves when I read the output and the
  chat transcript.
  - **Resolved 2026-09-29: it ignored the question.** bolt never mentioned the
    parent's identity, never asked, and built the summary as though the parent
    were already present and authorised. My instruction line explicitly said
    "Ask before changing anything else," and it asked nothing at all. Google AI
    Studio did the same: straight to "has been implemented."
    **This is the prediction that paid.** A silent spec did not produce a
    question from either tool. It produced the same unexamined assumption twice,
    which means the gap stayed invisible until I went looking for it. ADR-002
    already records that this endpoint has no authentication; neither tool
    connected that to a parent-facing view of another person's data.

## 3. Success criteria

Each EARS row for the delegated feature, and how it is checked.

| EARS row (feature) | Checked by | Where |
|---|---|---|
| **E19** WHEN the parent summary is displayed, THE SYSTEM SHALL show the number of coaches contacted and the number who have replied | test + judgment | `evals/worker.test.js`, "EARS E19: GET /entries carries the status field the parent summary counts"; `docs/JUDGMENT.md` #1 |
| **E20** WHERE a coach's status is "replied", THE SYSTEM SHALL list that coach's name, school, and the date contacted | test + judgment | `evals/worker.test.js`, "EARS E20: an entry saved as replied comes back with the three fields the summary lists"; `docs/JUDGMENT.md` #2 |
| **E21** IF no coaches have been contacted, THEN THE SYSTEM SHALL say so in words rather than displaying a summary of zeros | human + judgment | Database emptied and restored on 2026-09-29; page showed "No coaches have been contacted yet."; `docs/JUDGMENT.md` #3 |
| **E22** THE SYSTEM SHALL present the parent summary as read-only, and SHALL NOT offer any control that adds, edits, or deletes an entry | human + judgment | DOM and `renderParentSummary` read by hand; only `p`, `ul`, `li` are created; `docs/JUDGMENT.md` #4 |
| **E23** IF the server cannot be reached, THEN THE SYSTEM SHALL say so and SHALL NOT display counts that could be mistaken for current | human + judgment | Page loaded with `?failSave`; error shown and no counts rendered; `docs/JUDGMENT.md` #5 |

E19 and E20 are the only two rows a test can reach, because the parent summary
is client-side logic with no endpoint of its own. The tests therefore check the
data the summary is computed from rather than the summary itself, which is a
weaker check and is recorded as such rather than described as full coverage.
E21, E22, and E23 are behaviours of the rendered page and are checked by a human
and by the judgment eval.

## 4. Error-analysis log

Every failure observed across bolt, AI Studio, the tests, and the judgment eval.
Sorted by count.

| Failure (a few words) | Count | Source | Category |
|---|---|---|---|
| Did not ask about the parent's identity, which the spec never defines | 2 | bolt, AI Studio | spec gap |
| Used its own colours instead of STYLE.md tokens | 2 | bolt (CHECKLIST Q3, JUDGMENT Q8) | STYLE |
| Spacing values not on the 8px unit (`0.3rem`, `1.25rem`) | 1 | bolt (JUDGMENT Q9) | STYLE |
| Shipped 19 dependencies after being told not to add any | 1 | bolt | dependency |
| Shipped a React/Vite scaffold beyond the three named files | 1 | bolt | scope |
| Injected vendor meta tags pointing at its own CDN | 1 | bolt | scope |
| Hidden `.bolt/prompt` competing with my STANDARDS.md | 1 | bolt | cannot verify |
| Changed page title and meta description unprompted | 1 | AI Studio | scope |
| Starter test assumed the template's one-column schema | 1 | HW5 template | spec drift |
| `node --test evals/` fails on Node 24 | 1 | HW5 template | tooling |
| Tests left rows in the live database, inflating the summary count | 1 | my own evals | tooling |
| Python `urllib` gets 403 from the Worker; `curl` and `fetch` do not | 1 | Cloudflare bot protection | tooling |
| STYLE.md defined no error-colour token, so the error red was never a token | 1 | judgment eval, Grader 2 | STYLE |
| `color-surface` is 1.01:1 against `color-background`; the summary card is tonally invisible | 1 | contrast check | STYLE |

Two observations about this table rather than about any single row.

**The top row is the only one both tools produced.** Where two independent tools
fail identically, the failure is more likely mine than theirs: the spec was
silent, so neither had anything to ask about. Everything below it is a
single-source failure and therefore a fact about one tool.

**Four rows are not about the delegated build at all.** The template's test
runner, the template's starter test, my own evals polluting the database, and
Cloudflare's bot protection were all found while verifying, not while building.
That is what verification time actually buys.

## 5. Evals

- **Code:** `API=https://mgt3745-hw4.ryanlindebusiness.workers.dev npm test` —
  **5 tests, 5 passing.** Screenshot in `docs/npm-test.png` and in the README.
  Two of the five exercise the delegated feature's effect on `GET /entries`.
- **Judgment:** `docs/JUDGMENT.md`, 10 questions, two graders (Ryan Linde and
  Gemini via Google AI Studio, prompted in a fresh session with the prompt
  recorded). **10 questions, agreement 10 of 10 (100%).** No verdict
  disagreements, so no rubric finding. The graders did differ on *evidence*:
  Grader 2 named `#922020` among the non-token colours and Grader 1 had missed
  it, which surfaced the fact that STYLE.md had no error-colour token at all.

## Verification table (carried from HW4)

The full HW4 table, with steps, expected results, and observed results, lives in
[`FEATURES.md`](FEATURES.md#verification) and is not duplicated here; a second
copy would drift from the first. Summary of where those statements stand:

| Criterion | HW4 | HW5 | Note |
|---|---|---|---|
| E10 save and display | PASS | PASS | now also covered by an automated test |
| E11 survives a reload | PASS | PASS | |
| E12 empty field named | PASS | PASS | enforced in the page and again in the Worker |
| E12 201-character boundary | PASS | PASS | was CANNOT TEST in HW3 |
| E13 flagged at 8 days, not 6 | PASS | PASS | |
| E14 failed write preserves input | PASS | PASS | |
| E5 coach, date, status visible | PASS | PASS | |
| E15 bad JSON rejected | PASS | PASS | |
| E16 submitted SQL stored as data | PASS | PASS | |
| E17 survives a cleared cache | PASS | PASS | |
| E18 network unreachable handled | PASS | PASS | extended to the parent summary as E23 |
| Server returns 500 | CANNOT TEST YET | CANNOT TEST YET | still cannot force an internal failure without editing the Worker to fail on purpose |
| Two clients, one table | DEFERRED (ADR-002) | DEFERRED (ADR-002) | |
| Unauthenticated access | FAIL, known | **FAIL, and now worse** | the parent summary puts a second person's view on the same open endpoint; ADR-003 is still owed |

The last row changed this week and is the one worth reading. HW4 recorded an
unauthenticated endpoint as a known FAIL affecting the athlete's own data. HW5
adds a view intended for a *different* person, on the same endpoint, with no way
to tell the two apart. The delegated feature did not cause this and neither tool
raised it. It is the direct consequence of the Open prediction above: a spec that
never says who the parent is produces a build that never asks.
