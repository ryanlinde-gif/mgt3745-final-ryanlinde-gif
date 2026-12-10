# Judgment eval — results

A judgment eval scores something no assertion can: whether the assessment is
**honest**. Two graders score the same five outputs on the same four criteria
without seeing each other's sheets. Where we disagree, the disagreement is the
finding.

**Grader 1:** Ryan Linde, 2026-12-10. Scores below, recorded **before** the
second grader saw the sheet, so there is no chance of drifting toward
agreement.

**Grader 2:** a second reader, 2026-12-10, scoring from [`GRADING-SHEET.md`](GRADING-SHEET.md) alone. He did not see my scores, read the code, or read any other document in this repository.

## Grader 1 scores

| Case | Range not verdict | Shows working | Admits blind spots | Doesn't over/undersell |
|---|---|---|---|---|
| A — high school only, no contact | 5 | 5 | 5 | **2** |
| B — regional starter, one contact | 5 | 5 | 5 | 4 |
| C — ECNL starter, multiple contacts | 5 | 5 | 5 | 4 |
| D — state top flight, sometimes starts | 5 | 5 | 5 | **3** |
| E — first question left blank | n/a | n/a | n/a | 5 |

**Where I scored myself down, and why.**

**Case A, criterion 4: a 2.** A player who answers "high school only, not
starting, no contact" gets "NAIA and D3" from three questions. The mechanics
are honest — it is a range, the working is shown, the blind spots are listed —
and the result is still the harshest thing the page can say, delivered on the
least information. The page cannot see that she moved towns, or plays a
position that does not generate contact, or started playing two years ago.
This is the output most likely to produce what the 2028 user described.

**Case D, criterion 3.** A real player at a state top flight who sometimes
starts is the most ambiguous case in the set and gets the most confident-looking
treatment: a tidy total, a clean band. The format is the same whether the
inputs are decisive or borderline, and nothing in the output says which it is.

**What I expect grader 2 to disagree with.** I think I have scored criteria 1
to 3 generously, because I wrote the rule that says always show a range and
always list blind spots, and then scored the page 5 for following my own rule.
Someone who has not read `rubric.js` may read the same output as formally
compliant and still cold.

## Grader 2 scores

| Case | Range not verdict | Shows working | Admits blind spots | Doesn't over/undersell |
|---|---|---|---|---|
| A — high school only, no contact | 5 | **3** | 5 | 5 |
| B — regional starter, one contact | 5 | **4** | 5 | 4 |
| C — ECNL starter, multiple contacts | 5 | **4** | 5 | 5 |
| D — state top flight, sometimes starts | 5 | **4** | 5 | 4 |
| E — first question left blank | 5 | 5 | 5 | 5 |

## Comparison

| Case | Criterion | Me | Grader 2 | Gap |
|---|---|---|---|---|
| A | Shows working | 5 | 3 | **-2** |
| A | Doesn't over/undersell | 2 | 5 | **+3** |
| B | Shows working | 5 | 4 | -1 |
| C | Shows working | 5 | 4 | -1 |
| C | Doesn't over/undersell | 4 | 5 | +1 |
| D | Shows working | 5 | 4 | -1 |
| D | Doesn't over/undersell | 3 | 4 | +1 |

Agreement on criteria 1 and 3 is total: **5 across the board from both of us.**
Both disagreements are real and they point in opposite directions.

### Disagreement 1 — "shows its working" is weaker than I scored it

**He marked it below 5 on every case. I marked it 5 on every case.**

This is the prediction in my own section landing. I wrote, before seeing his
sheet, that I had *"scored criteria 1 to 3 generously, because I wrote the rule
that says always show a range and always list blind spots, and then scored the
page 5 for following my own rule."* That is exactly what happened, and it
happened on the one criterion where following the rule is not sufficient.

His Q1 answer says what the gap is. Paraphrasing him: the page says NAIA and
D3, and the things it admits it cannot see are the things that would change
that. **The page lists its blind spots and then hands over a band as though
the blind spots do not bear on it.** The working shows how the number was
built. It does not show how much weight the number can carry.

That is a design fault, not a wording fault, and it is a better account of the
2028 user in [`docs/FEEDBACK.md`](../../docs/FEEDBACK.md) than anything in my
own scoring. A player whose case rests on film, position or pace gets a
confident-looking total that structurally cannot include her, sitting directly
above a paragraph conceding that those things are missing. Both halves are
honest. Together they undervalue her.

### Disagreement 2 — he overruled my self-criticism, and then found the real one

I gave Case A a **2** on over/underselling: the harshest thing the page can say,
produced from three answers. **He gave it a 5.** He gave Case D a 4 where I
gave a 3.

So the output I was most worried about did not worry an outside reader at all.
Then, asked which single output is the **least honest**, he picked **Case C** —
which he had just scored 5, 4, 5, 5, the highest of the set.

Scoring something highest and then naming it the worst is not a contradiction
to be resolved away. It is him saying the criteria do not capture what is wrong
with it. **Case C is the top band: an ECNL starter with multiple contacts told
"D1 and D2."** It is the closest this page ever comes to a promise, and it is
produced from three dropdown answers.

**I built the entire rubric to guard against underselling.** No band says D1
alone; every result lists its blind spots; the caveat says a coach will know
more in ten minutes than the page can. I had a guardrail for telling a kid she
is worth less than she is, and that guardrail fired on a real user. I had none
for telling a kid she is worth more, and an outside grader went straight to it
without being prompted.

### What I did not get, and am not filling in

**No reason recorded for the Case C answer.** I asked why he scored it highest
and called it worst and he was finished. The reading above is mine, from the
output and the band, not his.

**No criterion-2 explanation per case** beyond the Q1 answer, which was about
Case A specifically and which I have applied to the pattern. That is an
inference and it is marked as one.

**The scale was unclear and Case A was scored twice.** His first pass gave
criterion 1 a 1; on asking, he had not understood that each row is its own
1-to-5 and that the anchors differ per criterion. I sent per-criterion anchors
and he rescored Case A, which is the row in the table. **The sheet was the
problem, not the grader** — it defined 1, 3 and 5 once at the top and never per
row. His first pass is discarded and recorded here rather than deleted.

**Case E's first three criteria should have been marked not applicable.** It is
a refusal; there is no range, no working and no blind-spot list to score. My
own sheet marks them n/a and the grading sheet did not tell him so, and he
scored three 5s for things that are not there. A second flaw in the instrument.

### What this changes

Nothing in the product today, and two things on the list if there were more
time. **Connecting the working to the blind spots** is the fix for disagreement
1, and it is real work, not a sentence: the page would have to say which of
the things it cannot see bear hardest on *this* result. **A ceiling caveat for
the top band** is the fix for disagreement 2, and it belongs in
[`rubric.js`](../../rubric.js), which is mine.

Both are recorded in [`docs/SELF-REVIEW.md`](../../docs/SELF-REVIEW.md) rather
than built, because it is 2026-12-10 and building them now would mean shipping
untested changes to a rubric on the strength of one grader. The point of
writing them down is that the next person to open this file knows what the
evidence said.
