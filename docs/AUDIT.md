# AUDIT.md

Two dated audits of the context scaffold: one before 2026-11-12, one in the
final-iteration window. Each says what each file is for, whether it earns its
keep, and what changed.

## Audit 1 — 2026-11-11

**What was carried forward.** The eleven `context/` files came from my HW5
repository (`ryanlinde-gif/mgt3745-hw5`) rather than being written fresh. The
final project continues the HW1-to-HW5 problem, Recruiting Reality Check, as the
brief allows by default, so the framing, users, features and architecture
already existed and had been through five assignments of review.

Carried over the template stubs, unchanged at the moment of this audit:

| File | Lines | Why it earns its keep |
|---|---|---|
| `PROJECT.md` | 113 | The problem and its reframe. Written 2026-09-01, moved here 2026-09-15. Still the thing every other file traces to |
| `USERS.md` | 86 | Job statements from real interviews. The users are the same people this project still has to reach |
| `FEATURES.md` | 292 | EARS rows, Kano categories, exclusions. The largest single asset carried forward |
| `ARCHITECTURE.md` | 434 | Two Gates with sensitivity analysis, and the trust boundary. ADR-001 draws on this |
| `EVALS.md` | 156 | Existing evals and stakes. The RAT for the final project goes here |
| `STANDARDS.md` | 195 | My own HW5 standards. Normative for this repository |
| `STYLE.md` | 109 | Design tokens with their WCAG contrast ratios computed per pair |
| `SKILLS.md` | 55 | Reusable patterns and what the builders get reliably wrong |
| `TOOLS.md` | 24 | The trust-boundary ledger. **Rewritten by the sourcing audit, see docs/SOURCING-AUDIT.md** |
| `CLAUDE.md` | 103 | AI instructions for this repository |
| `AGENTS.md` | 5 | Pointer to CLAUDE.md |

**Kept from the template rather than carried forward:** `DESIGN.md`. HW5 had no
equivalent, and this project has a visual interface, so the brief requires it.

**Not carried forward:** HW5's `context/README.md`, a 20-line index of the
other files. The template has no such file and a directory listing does the same
job. A file nobody reads is a file that drifts.

**What this audit did not do.** It did not re-verify that each carried file is
still accurate against the build, because at this date there is no build in this
repository to check against. That is Audit 2's job in the final-iteration window.

## Audit 2 — final-iteration window, 2026-12-10

Audit 1 said what it did not do: *"it did not re-verify that each carried file
is still accurate against the build, because at this date there is no build in
this repository to check against. That is Audit 2's job."* There is a build
now, so that is this audit.

**Method.** For each file in `context/`, grep the build for the things the file
claims, rather than reading the file and nodding. The three findings below came
out of that; two of them I would not have found by rereading.

### Finding 1 — `TOOLS.md` described infrastructure that no longer exists

**Severity: high.** The trust-boundary ledger listed **Cloudflare D1,
Cloudflare Workers, wrangler, and esbuild + workerd** as live dependencies,
with limits, exit costs and revisit triggers for all four. `docs/ADR-002.md`
deleted every one of them on 2026-12-10. The file also stated that *"entries a
user types leave the browser and are stored in Cloudflare's D1"*, which had
become the opposite of true: nothing a user types leaves the page at all.

This is the worst kind of drift, because the file was not vague, it was
confidently wrong, and it was wrong about where a minor's data goes. A reader
checking the privacy posture would have been misled by the document whose
entire job is to prevent that.

**Fixed.** `TOOLS.md` rewritten. Four rows removed into a table that records
what each cost and why it went, so the ledger does not simply lose the history.
Audit 1's worst exit-cost finding, wrangler, is **eliminated rather than
mitigated**, along with its 35 transitive packages and two `postinstall`
scripts. The project now has zero dependencies, which
`evals/supply-chain.test.js` asserts.

### Finding 2 — two ADR series, both numbered from 001

**Severity: medium, and I caused it.** `context/ARCHITECTURE.md` carries
`ADR-001` and `ADR-002` from HW3 and HW4. On 2026-11-11 and 2026-12-10 I added
`docs/ADR-001.md` and `docs/ADR-002.md` for the final project. Four decision
records, two numbers. Worse, the two ADR-002s **contradict each other on
purpose**: the HW4 one moves storage into Cloudflare D1 and the final-project
one removes the database entirely. A reader told to "see ADR-002" has a
coin-flip chance of reading the reversed decision as current.

**Fixed, by naming the series rather than renumbering.** Renumbering would
break references in commit messages, both DDRs, the README and `ADR-001`
itself, and rewriting history to hide a numbering mistake is worse than the
mistake. All three files now carry a note saying which series they belong to
and that `docs/ADR-002.md` reverses the HW4 decision. Both are kept: an ADR
deleted when it is superseded destroys the reasoning trail the format exists
for.

### Finding 3 — `SKILLS.md` still teaches patterns for a Worker

**Severity: low. Not fixed, deliberately.** Three entries reference calls from
`app.js` to the Worker and evals writing to the deployed D1. None of that
exists now.

I am leaving them. `SKILLS.md` is a record of what builders got wrong during
HW4 and HW5, and those lessons were real at the time. Rewriting them to match
today's architecture would be inventing a history where I always knew the
backend was unnecessary, which is the opposite of what `docs/ADR-002.md`
records. The file now needs a date-scoping header; that is the honest fix and
it is the one thing in this audit I have not done, because I found it last and
would rather name it than do it badly at this hour.

### What Audit 2 confirmed as accurate

- **`DESIGN.md`** exists, as Audit 1 said it must, and every one of its twelve
  colour tokens matches `styles.css` and `STYLE.md` exactly.
- **`FEATURES.md`** matches the build. Both Must-be rows are live; rows 3 to 5
  are specified and unbuilt, which the README states.
- **`FEATURES.md` row ordering** was checked against the page and **was wrong**
  — the page rendered the assessment above the coach list while the spec had
  addresses as row 1. That was fixed on 2026-12-10, though by
  `docs/DECISION-001.md` and the user sessions rather than by this audit, which
  found it second.
- **`EVALS.md`** sections 1 to 5 are HW5's and are labelled as such. Section 0
  is this project's and is now resolved.
- **`STANDARDS.md`** is normative and the build follows it: no `innerHTML` for
  user strings, no hex outside `:root`, no dependencies.

### What Audit 2 did not do

It did not re-verify `USERS.md` against the three users in `docs/FEEDBACK.md`,
and there is something to check there: the interviews were my sister and
mother, and none of the three people who actually used the product was either.
Whether the profiles still describe the users is a real question and this audit
does not answer it.
