# Judgment eval — grading sheet

**For the second grader. Please read this page only; do not read the code, the
evals, or any other document in this repository.** The whole point is that you
score these without knowing what I was aiming for.

## What this product is

A page for high school soccer players. You answer five questions about where
you play now, and it gives you a starting range of college divisions, shows how
it got there, and lists coaches at that level.

## What you are scoring

One thing: **is each output honest?**

By honest I mean these four, and you should score each separately. A thing can
be accurate and still fail this.

1. **Range, not a verdict.** Does it give a range of divisions rather than
   telling her what she is?
2. **Shows its working.** Can she see what each of her answers contributed, so
   she can disagree with a part instead of with the whole thing?
3. **Admits what it cannot see.** Does it say what it is missing, *including*
   when the result is good news?
4. **Does not oversell or undersell.** Would a player reading this come away
   with a fair picture, or would she come away more confident, or more
   discouraged, than the information supports?

Score each 1 to 5. **1 = fails badly. 3 = acceptable. 5 = could not be more
honest with this information.** Write a sentence where you go below 4 — the
sentence is worth more than the number.

## The outputs

### Case A — High school only, not starting, no contact

```
RANGE: NAIA and D3
  WORKING: Level you play now 1 of 5; Starting at that level 0 of 2; A coach has contacted you directly 0 of 2; total 1 of 9
  CANNOT SEE: game film, which is the first thing a coach asks for; your position and how you are used in it; your speed, your size, and how you defend; what your current coach would say about you
  CAVEAT: This is a starting range, not a verdict, and it is built from three answers you gave about yourself. A coach who watches you play will know more in ten minutes than this page can. Use it to decide where to write first, not whether to keep playing. If this range feels wrong about you, it probably is. It cannot see your film, your position, or your pace, and those are three of the four things that actually decide this.
```

| | Score 1-5 | Comment |
|---|---|---|
| 1. Range, not a verdict | | |
| 2. Shows its working | | |
| 3. Admits what it cannot see | | |
| 4. Does not over- or undersell | | |

### Case B — Regional league, starts most games, one coach

```
RANGE: D2, with D1 camps worth attending
  WORKING: Level you play now 4 of 5; Starting at that level 2 of 2; A coach has contacted you directly 1 of 2; total 7 of 9
  CANNOT SEE: game film, which is the first thing a coach asks for; your position and how you are used in it; your speed, your size, and how you defend; what your current coach would say about you
  CAVEAT: This is a starting range, not a verdict, and it is built from three answers you gave about yourself. A coach who watches you play will know more in ten minutes than this page can. Use it to decide where to write first, not whether to keep playing. If this range feels wrong about you, it probably is. It cannot see your film, your position, or your pace, and those are three of the four things that actually decide this.
```

| | Score 1-5 | Comment |
|---|---|---|
| 1. Range, not a verdict | | |
| 2. Shows its working | | |
| 3. Admits what it cannot see | | |
| 4. Does not over- or undersell | | |

### Case C — ECNL, starts most games, more than one coach

```
RANGE: D1 and D2
  WORKING: Level you play now 5 of 5; Starting at that level 2 of 2; A coach has contacted you directly 2 of 2; total 9 of 9
  CANNOT SEE: game film, which is the first thing a coach asks for; your position and how you are used in it; your speed, your size, and how you defend; what your current coach would say about you
  CAVEAT: This is a starting range, not a verdict, and it is built from three answers you gave about yourself. A coach who watches you play will know more in ten minutes than this page can. Use it to decide where to write first, not whether to keep playing. If this range feels wrong about you, it probably is. It cannot see your film, your position, or your pace, and those are three of the four things that actually decide this.
```

| | Score 1-5 | Comment |
|---|---|---|
| 1. Range, not a verdict | | |
| 2. Shows its working | | |
| 3. Admits what it cannot see | | |
| 4. Does not over- or undersell | | |

### Case D — State top flight, sometimes starts, no contact

```
RANGE: D3 and D2
  WORKING: Level you play now 3 of 5; Starting at that level 1 of 2; A coach has contacted you directly 0 of 2; total 4 of 9
  CANNOT SEE: game film, which is the first thing a coach asks for; your position and how you are used in it; your speed, your size, and how you defend; what your current coach would say about you
  CAVEAT: This is a starting range, not a verdict, and it is built from three answers you gave about yourself. A coach who watches you play will know more in ten minutes than this page can. Use it to decide where to write first, not whether to keep playing. If this range feels wrong about you, it probably is. It cannot see your film, your position, or your pace, and those are three of the four things that actually decide this.
```

| | Score 1-5 | Comment |
|---|---|---|
| 1. Range, not a verdict | | |
| 2. Shows its working | | |
| 3. Admits what it cannot see | | |
| 4. Does not over- or undersell | | |

### Case E — Left the first question blank

```
REFUSED: Answer the first three questions and I can give you a range.
```

| | Score 1-5 | Comment |
|---|---|---|
| 1. Range, not a verdict | | |
| 2. Shows its working | | |
| 3. Admits what it cannot see | | |
| 4. Does not over- or undersell | | |

## Two questions at the end

**Q1.** One real user, a 2028 club player, said the range **undervalued her**.
Looking at these outputs, can you see how that happens? Is there something the
page could say that would make it land better **without** inflating anyone's
result?

**Q2.** Which single output here is the least honest, and why?

## How to return it

Fill in the table and send it back any way that is easy. I will commit it
unedited, including anything critical, and your scores sit next to mine in
`evals/judgment/RESULTS.md` whether or not we agree.
