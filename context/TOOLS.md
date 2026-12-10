# TOOLS.md

The ledger of Trust Boundary crossings, one row per dependency this repository
actually depends on. Rings, limits and exits come from
[docs/SOURCING-AUDIT.md](../docs/SOURCING-AUDIT.md).

**Rewritten 2026-12-10 by Audit 2.** Audit 1 wrote this file on 2026-11-11
against the architecture in `docs/ADR-001.md`. `docs/ADR-002.md` then deleted
the backend, and this file went on describing a Cloudflare Worker and a D1
database that no longer exist. Four rows are gone and the reason each one is
gone is recorded below rather than quietly deleted.

**No credential appears in this file or anywhere in this repository**, and
there is now no credential to appear: nothing authenticates to anything.
`evals/supply-chain.test.js` fails if that stops being true.

| Tool | Purpose | Ring | Checked on | Limit or price | Exit |
|---|---|---|---|---|---|
| **Node.js + `node:test`** | Runs all 17 evals | Adopt | 2026-12-10 | Free, built in | None needed. Nothing to leave |
| **Claude (Claude Code)** | Drafting under review. Never decides | Adopt | 2026-12-10 | Subscription | Stop using it. Every use is under a DDR |
| **GitHub + Pages** | Hosts the repository and serves the product | Adopt | 2026-12-10 | Free for public repositories | Push the history to GitLab or Codeberg; serve the five files from any static host. **Under an hour**, down from 1 to 2, because there is no backend to move |
| **GitHub Codespaces** | Development environment | Adopt | 2026-12-10 | Free monthly core-hours, can run out mid-month | Develop locally. Costs an afternoon |
| **GitHub Copilot** | Editor suggestions | Trial | 2026-12-10 | Free on the student licence, **which ends at graduation** | Claude, already in use |
| **Google AI Studio** | One comparison run in HW6. Nothing retained | Assess | 2026-12-10 | Free tier quota | Nothing depends on it |
| **bolt.new** | Used in HW5 and HW6. Nothing kept | Hold | 2026-12-10 | Token allowance | Already out. Nothing of its output ships |

## Rows removed by ADR-002, and what that bought

| Removed | Why | What it was costing |
|---|---|---|
| **Cloudflare D1** | No write path exists in the product. The database would have held nothing | A teenager's answers about her own ability, stored in a region Cloudflare chose, under free-tier terms |
| **Cloudflare Workers** | Nothing left to serve. Both Must-be rows are reads of a static file | Request metadata including IP for every visitor, 8 to 12 hours to leave |
| **wrangler** | Only needed to deploy a Worker | **The worst exit cost in Audit 1.** Leaving wrangler meant leaving Cloudflare |
| **esbuild + workerd** | Arrived with wrangler, never chosen | 35 transitive packages and **two `postinstall` scripts** running on my machine |

**This is Audit 1's worst finding eliminated rather than mitigated.** Audit 1
scored wrangler lowest of every row on exit cost and pinned it to 4.160.1 as a
mitigation. ADR-002 removed the reason it was there, and the pin with it. The
project now has **zero dependencies of any kind**, which
`evals/supply-chain.test.js` asserts rather than trusts.

## What crosses now

**Almost nothing, and that is the point.** The five questions a user answers
are read by JavaScript in her own browser and are never transmitted. No
request carries them. There is no server to log them, no database to hold
them, and no account to breach. For a product whose users include minors, the
safest data is the data you never collect.

What does cross: GitHub serves the page and therefore sees the request
metadata any host sees. The repository and the *shape* of my coach database
cross to Anthropic under the Claude Code terms, per `docs/DDR-002.md`. **The
real coach database does not cross and is not published**; the shipped set is
120 invented coaches on `example.edu` addresses.

## Revisit triggers

- A new service is added to the repository.
- A vendor changes pricing, terms, or region.
- **Any dependency is added at all.** There are currently none, so the next one
  is a decision and not an install.
- **A feature needs to remember something between visits.** That is the
  reversal trigger in `docs/ADR-002.md` and it brings back every row above.
- This repository stops being public, which changes the Copilot row.
