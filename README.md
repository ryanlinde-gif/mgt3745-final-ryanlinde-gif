# Recruiting Reality Check

**One sentence:** A tool for high school soccer players and their parents that turns the vague question "am I being recruited?" into a record they can read, so interest becomes a conversation instead of going quiet.

**Deployed:** https://ryanlinde-gif.github.io/mgt3745-final-ryanlinde-gif/  
**Status:** both Must-be features are live and pass their evals. `npm test` runs 17 checks, all passing. **Incomplete:** the three real-user sessions are not yet recorded in `docs/FEEDBACK.md`, so `DECISION-001` is unresolved and the RAT has no verdict. Performance rows F3 to F5 are specified and not built, and `ADR-002` explains why the contact log cannot be built on this architecture.  
**Hours spent:** 8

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
