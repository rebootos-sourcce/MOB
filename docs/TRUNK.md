# Trunk: push, smoke, live

The owner, 21 December: "If I had 10 engineers all lined up... they would submit their builds to Perforce, Perforce would grab that build and generate an output... You're doing it in this like constant build a block, test a block. It's too slow." Rule 307: no QA rounds during the day. Rule 309: the functional JS and full QA run at midnight. The day is for shipping to atuned.world.

## Before and after

Measured 21 December from the last 20 runs of `deploy.yml` and the last 24 merged pull requests (`gh api`, REST).

| What | Before (per-change PR gate) | After (trunk) |
|---|---|---|
| Push to live, median of the successful pushes to main | 20 minutes (range 17 to 27) | target under 10: fast job under 5, ship about 3 to 5 |
| A pull request's gates, median wall time | 14 minutes | none; no per-change gate |
| Fast gate job (`gates-fast`), median | 7.1 minutes | the fast job, target under 5 (see below) |
| Longest browser leg, median | 10.1 minutes, of 29 to 33 legs, one runner each | one browser check, 6 seconds |
| Longest wait for a runner in a run | median 6.2 minutes, worst 20.4 | one job at a time per push |
| Deploy job | 5.8 to 9.1 minutes, and it rebuilds and re-runs the engine gate the gates already ran | deploys the build the fast job made, no rebuild |
| Runs wasted | 3 of 20 cancelled by a newer push, 4 of 20 red (three on one branch, `design-integration-1`), 1 re-run | ten pushes make one build |
| Pull request open to merge | median 1.0 hour, mean 2.4, worst 11.5 | no pull request |
| Merge traffic | 25 merge commits and 2 regeneration commits among 93 commits to main in two days | builders pull with the regen driver; generated files are committed by the workflow |

The smoke itself, run locally against the current build: 45 checks in 5.7 seconds. The fast job's figure on a runner is printed on every run page ("fast job: Ns (target under 300s)") with a warning over 300; the first trunk runs fill it in here. If anything in the fast job pushes it past five minutes, it moves to the night run.

## How to push

1. Commit your source change, then `git fetch origin trunk && git merge origin/trunk`. Do not run `tools/merge-main.sh` for this: it rebuilds every product by hand, and the publish run does that already (corrected 25 December, after builders queued about 40 deep behind it). Run `git config merge.regen.driver 'cp %B %A'` once in your clone, so the generated files (`engine.js`, `source.html`, `atuned-packed.html`, `funnel/tokens.css`, `funnel/dist/*`) are taken from trunk and never conflict. A real source conflict stops the merge; fix it and commit.
2. Run the test for what you changed. Do not rebuild or commit the generated files.
3. `git push origin HEAD:trunk`. A plain push, never forced. No pull request. Push only in the first 3 minutes of each quarter hour, UTC, because each push cancels the publish in hand.

## What the fast job checks (`.github/workflows/trunk-ship.yml`)

On every push to `trunk`. A newer push cancels the fast job it replaces, so a batch of pushes is one build of the newest head.

- Builds all products from source (typescript 5.9.3), with the Chromium install running beside the build.
- `node tools/products.js`. Drift between the committed products and the build is not a failure: the ship job commits the regenerated files to trunk as `[regen]`. It is a failure only when the rebuilt files still fail `products.js`.
- `python3 tools/workflow-lint.py`.
- `node tests/trunksmoke.js`: loads the shipped file (`atuned-slim.html`) headless at 1920x1080 and 390x844 with `?dev=1`; asserts it boots, no uncaught error or console error, the main menu is drawn (desktop) and Quick, Discover, Play, Flow and Embody each open with no console error. Floor in `tests/floors.json`.
- The exam, in its own job beside this one since 25 December: `node tools/cqexam.js --gate`, CQ's exam with the stand in model, no key used. A publish that loses an answer CQ gives today is stopped, because ship needs both jobs green. Each job prints the app's fingerprint (`tools/appprint.js`) and ship refuses if they differ, so what was examined is what is published. Floor in `tests/floors.json`.

Nothing else. The functional gates, design, journeys and the engine suite run at night.

## Ship

If the fast job and the exam job are green, the ship job (same Cloudflare project, same secrets as `deploy.yml`, one publish at a time in the `pages-prod` group, never cancelled once started):

1. Publishes only if its commit is still trunk's tip; otherwise the newer run ships.
2. Commits any regenerated files to trunk (`[regen]`), then deploys exactly the build the fast job made.
3. Reads production back from Cloudflare.
4. Posts a check run named `gates-pass` on the shipped commit and fast-forwards `main` to it, so main equals live.

## Where to see what is live

- The `atuned.world/status` page names the commit it was drawn from.
- `main` is the live commit. `git ls-remote origin main`.
- The latest `trunk-ship` run's summary prints the Cloudflare deployment and the commit.

## Roll back

Run `deploy.yml` by hand on main with `rollback_ref` set to the full sha of a commit that was live (the previous sha is in the earlier `trunk-ship` run's summary or `git log origin/main`); the next push to trunk ships over it, so revert the bad commit on trunk to make it stay.

## The night run

`nightly-gates.yml` runs every gate once on trunk's head at midnight Pacific (cron `0 8 * * *` UTC, winter; Actions has no time zone, so move it to `0 7` when the clocks change in March). Sunday is the flake hunt. Its run page has the table by morning: one line GREEN or RED with the red gates named, then a row per gate. Run it by hand from the Actions tab on any branch. A red night is the morning's first work. It does not hold back the day's ships.

## If main refuses

The site goes live first, then main moves. If main does not move, the ship job goes red after the site is live and says which reason applies:

- main has commits trunk lacks (someone merged a pull request to main): `tools/merge-main.sh origin/main` on trunk, then push trunk. The next run moves main.
- GitHub refuses the move (a REST ref update with force=false, not git push, because the checkout is shallow) because of main's branch protection. In plain words, the owner can pick one: let the `github-actions` app push to main in the protection settings (a bypass for that app only), or stop requiring pull requests on main. The `gates-pass` check is already reported on the shipped commit, so the "required status check" part is met.

Not settable from here: I could not read main's protection (403), so which of these applies is not known until the first run.
