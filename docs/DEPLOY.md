# DEPLOY.md

How to deploy this from a clean checkout. Secrets by name only; there are none.

## What it takes

Node 18 or newer, for the evals. Nothing else. There is no build step, no
package to install, and no account to create. `ADR-002` explains why.

## From a clean checkout

```bash
git clone https://github.com/ryanlinde-gif/mgt3745-final-ryanlinde-gif.git
cd mgt3745-final-ryanlinde-gif
npm test          # 14 checks, no install needed: node:test is built in
```

`npm test` passing is the gate. It checks both Must-be rows and the four
supply-chain rules from `docs/SOURCING-AUDIT.md`.

## Serving it

The deployed site is **GitHub Pages from `main`, folder `/ (root)`**, at
<https://ryanlinde-gif.github.io/mgt3745-final-ryanlinde-gif/>.

Pushing to `main` redeploys. There is no pipeline to watch: Pages rebuilds in
about two minutes, and the only way to break the deploy is to break
`index.html`.

To run it locally you need a server rather than opening the file, because the
page fetches `data/coaches.json` and a `file://` origin cannot:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Secrets

**None.** By name, the list is empty, and that is a property of `ADR-002`
rather than an accident:

- No API key, because the page calls no model and no third-party service.
- No database credential, because there is no database.
- No deploy token, because Pages deploys from the branch.

`evals/supply-chain.test.js` fails if a credential-shaped value ever appears in
anything that ships, so this section cannot quietly stop being true.

## If you are redeploying somewhere else

The whole product is five files: `index.html`, `styles.css`, `app.js`,
`assess.js`, `data/coaches.json`. Any static host serves it. Nothing in the
page assumes GitHub Pages, and the one relative fetch resolves against whatever
origin serves it.

## Rolling back

`git revert` the commit and push. Pages redeploys from `main` in about two
minutes. There is no database to migrate back and no state to reconcile,
because the product stores nothing.
