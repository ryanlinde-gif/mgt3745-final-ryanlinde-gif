# DDR-LOG.md

One row per delegation. Each DDR file is finished with its Outcome section.

| # | What was delegated | Tool and model | Date | Net hours | Crossing | Verification performed | Record |
|---|---|---|---|---|---|---|---|
| 001 | The sourcing audit: inventory, package and limits lookups, prose, and `evals/supply-chain.test.js`. **The weights, the Prediction Stake, every score and every ring are mine.** | Claude Opus 5 | 2026-11-11 | **-3.0** | Repository and public npm/Cloudflare pages to Anthropic. No credential, no user data | Every number re-derived: `npm ls --all` for the count, `npm view` for versions and maintainers, Cloudflare's own pages quoted with the date read, `wrangler d1 export` run for real. The eval failed on its first version and that is recorded rather than hidden | [DDR-001.md](DDR-001.md) |
| 002 | The Must-be build: page, styles, browser logic, the assessment function, the feature evals, ADR-002, DEPLOY.md, DESIGN.md, and the synthetic coach set. **The rubric is mine and lives in `rubric.js`: the five questions, their weights, the four band labels and thresholds, the blind-spot list and the caveat. Reviewed and endorsed line by line in Codespaces, commit `0045f21`, the one commit here with no Claude co-author trailer.** | Claude Opus 5 | 2026-12-10 | **-10.0** | Repository and the *shape* of the coach database to Anthropic. **The database itself did not cross**, and no coach's name or address did | `npm test` 15 of 15 after every change, then checked against the deployed URL rather than localhost. An eval caught a real bug before any user saw it: an unanswered question scored as zero and produced a confident bottom-of-range result from no information | [DDR-002.md](DDR-002.md) |
| 003 | The resolution documents: FEEDBACK, the RAT and stake resolutions, DECISION-001, Audit 2, the TOOLS.md rewrite, SELF-REVIEW, the page reorder and the eval rewrite. **The three user sessions, the decision to report 0 of 3 as a failure, and the caveat in `rubric.js` (commit `57cf32b`) are mine.** | Claude Opus 5 | 2026-12-10 | **-6.0** | Repository and the user sessions **in summary, by role only**. No name, school or contact detail crossed, and none exists here to cross | `npm test` 17 of 17. The DECISION-001 verdict is recomputed from FEEDBACK.md on every run rather than typed. Audit 2 greps the build for what each context file claims; two of its three findings would not have surfaced by rereading | [DDR-003.md](DDR-003.md) |

**Net hours delegated: 19.0.**

**What is not in this table.** No delegation produced the band thresholds, the
Gate scores, the audit weights, the Prediction Stake, or the DECISION-001
criteria. Those are the decisions, and `docs/SELF-REVIEW.md` is where I have to
show that.
