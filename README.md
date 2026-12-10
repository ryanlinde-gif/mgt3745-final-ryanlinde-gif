# Recruiting Reality Check

**One sentence:** A tool for high school soccer players and their parents that turns the vague question "am I being recruited?" into a record they can read, so interest becomes a conversation instead of going quiet.

**Deployed:** https://ryanlinde-gif.github.io/mgt3745-final-ryanlinde-gif/  
**Status:** both Must-be features are live. `npm test` runs 17 checks, all passing.

**The RAT failed.** Three real users, 0 of 3 changed how they would decide about a $400 camp, against a pass mark of 2 of 3. **One of the three said the level assessment got her wrong**, which breached the guardrail in `PROJECT.md`, so the page now renders the coach list above the assessment. The production verdict in [`docs/SELF-REVIEW.md`](docs/SELF-REVIEW.md) is **no, not as it stands** — the code is sound and the assumption underneath it is not. [`context/EVALS.md` §0.3](context/EVALS.md) resolves the RAT and all three Prediction Stakes; the Tight one was right and the Loose one was wrong.

**Incomplete:** Performance rows F3 to F5 are specified and not built, and `ADR-002` explains why the contact log cannot be built on this architecture at all. The three users were athletes, not the parents who pay, and the before-answer was never collected; both limits are named in [`docs/FEEDBACK.md`](docs/FEEDBACK.md). `SKILLS.md` still teaches Worker patterns and needs a date-scoping header, which Audit 2 names and does not fix.  
**Second grader:** a [judgment eval](evals/judgment/RESULTS.md) scored five outputs on four criteria, my scores committed first. Total agreement that the page gives a range and admits its blind spots. He found two faults I did not: the working shows how the number was built but not how much weight it can carry, and the least honest output is the **top** band, not the harshest one. I had guarded only against underselling.  
**Hours spent:** 12

## See It Work

![The honest starting range and the coaches at that level](docs/img/see-it-work.png)

A 2028 playing ECNL Regional League, starting most games, contacted once by a
coach. The range is **D2 with D1 camps worth attending**, and the page shows
every input's contribution, the total, and what it cannot see. Then the
79 coaches at those levels, with addresses.

Try it yourself: pick **High school only / Not yet / No** and the range drops to
NAIA and D3. The page will not tell you that you are going D1.

## Who It Is For

A high school soccer player who has had some contact with college coaches and
cannot tell whether any of it means anything, and the parent deciding whether to
pay for camps and showcases on the strength of it. Today they judge interest by
replies, which rewards the loudest programme rather than the most interested one,
and they lose track of who they contacted. The full job statements, taken from
recorded interviews, are in [context/USERS.md](context/USERS.md).

## Run It

```bash
npm install
npm test                 # code evals in evals/
npx wrangler dev         # only if the project has a worker/ backend
```

## The Record

| Artifact | Link |
|---|---|
| Problem and success measures | [context/PROJECT.md](context/PROJECT.md) |
| Users and jobs | [context/USERS.md](context/USERS.md) |
| Features (EARS rows) | [context/FEATURES.md](context/FEATURES.md) |
| Architecture and ADRs | [context/ARCHITECTURE.md](context/ARCHITECTURE.md), [docs/ADR-001.md](docs/ADR-001.md) |
| Evals, RAT, Stakes, production verdict | [context/EVALS.md](context/EVALS.md) |
| Delegation log | [docs/DDR-LOG.md](docs/DDR-LOG.md) |
| Decision memo | [docs/DECISION-001.md](docs/DECISION-001.md) |
| Real-user feedback | [docs/FEEDBACK.md](docs/FEEDBACK.md) |
| Scaffold audits | [docs/AUDIT.md](docs/AUDIT.md) |
| **Sourcing audit** (dependencies, rings, exit plans) | [docs/SOURCING-AUDIT.md](docs/SOURCING-AUDIT.md) |
| Dependency ledger with rings and limits | [context/TOOLS.md](context/TOOLS.md) |
| Deployment notes | [docs/DEPLOY.md](docs/DEPLOY.md) |
| Self-review with Homogenization Check | [docs/SELF-REVIEW.md](docs/SELF-REVIEW.md) |

## AI Use

Claude Opus 5 drafted the sourcing audit and the supply-chain evals; the
weights, the Prediction Stake, every score and every ring are mine, and
[docs/DDR-001.md](docs/DDR-001.md) records that split along with the one place
the tool's first attempt was wrong. GitHub Copilot and, in earlier assignments,
bolt.new and Google AI Studio were used and are carried in
[context/TOOLS.md](context/TOOLS.md) with a ring each. Every delegation has a
row in [docs/DDR-LOG.md](docs/DDR-LOG.md).
