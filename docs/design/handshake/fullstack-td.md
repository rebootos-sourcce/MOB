# Handshake, full stack technical director (Priya Raghunathan)

## 1. Who I am and what I own

I turn the brief into code in `atuned_src/`, as small commits, each green alone. I own the build order, the file edits, the test edits and the rebuild of the committed products.

## 2. What needs to be done, in build order

Every commit runs the CLAUDE.md gates; counts read off the run.

1. **The fold.** `engine/core.js`: drop the `TAB.ENERGETICS` row from `TABDEF`, add `TABFOLD[TAB.ENERGETICS]=TAB.ENERGY` with a dated note quoting him. Integer 16 stays. `shell/body.html`: drop the `data-tabk="16"` button, keep `#cnen` and `#enlrail` hidden (`ui/cone.js` finds them by id). `ui/guide.js`: drop `GUIDE.cnen`. `ui/sound.js`: the "Energetics view key" row becomes `data-bmlens`. Test: `tests/landing.js` opens the Body from a stored tab 16; `tools/monitor.js` drops Energetics on its own because it reads `TABDEF`.
2. **The test edits ride in that same commit.** `grep -l "cnen\|coneOpen\|Registers" tests/*.js` named nine on 19 December:
   - `collide.js`: the Energetics key strip block (`setTab(TAB.ENERGETICS)`, `#cnen .cone-key`) becomes the Body lens row, reading line and Masks key. The Compass climb block stays.
   - `design.js`: drop `'cnen'` from the surface ids.
   - `functional.js`: the `setTab(TAB.ENERGETICS)` path asserts it lands on the Body; the "right of the Avatar" bar check inverts. The TAB name string keeps `ENERGETICS:16`.
   - `gift.js`: Registers under the gift becomes the Energy body tile.
   - `guide.js`: drop the `cnen` opener, add lens, stack and tool rows.
   - `locks.js`: the `reg` block becomes `torus`, `aura`, `ebody` on the tiles; Balance and Masks open.
   - `seed.js`, `unpack.js`, `sound.js`: comments only for Registers. `unpack.js`'s `coneOpen` is the Compass and stays.
   A wider "Energetics" grep hits nineteen; the other ten are comments or the TAB string.
3. **The lens state.** In `ui/map.js`, new: `S.lens`, store key `source.bmlens` in try and catch, `bmLensSet(k)`, `bmLensPaint()`, `#bmlens` with four `[data-bmlens]` tiles. Escape and a re-press clear it. A locked lens read from the store falls back to `''`. Test: new `tests/bodylens.js`.
4. **The stack rows and their locks.** `BMOV` is rewritten as rows: Super complex, Hyper-complex, Complex, Saboteur, Plexus, Nerve, then Masks apart. The `addr`, `heat` and `pain` keys leave the rail. The initial `ov.on` at `ui/map.js` line 1655 becomes `sab:0, heat:0, masks:0, flow:1` (G7). `cx`, `hy` and `sup` keep `lockFor` through `bmOvPaint`. Test: `tests/locks.js`, and `tests/design.js` gate 8 at 44 px. `tests/sound.js` checks `[data-bmov=addr]` and moves to a row that still exists.
5. **The Registers lock move.** `engine/plan.js` `SIGHT` row `reg` is retired into `ebody`, along with `LOCK_OF_LAYER` `registers` and `reg` in `ui/lock.js`, plus the tiers page and paywall copy. Test: `tests/locks.js`, with `need('ebody')` as tier four.
6. **The lean function.** New, host free, in `engine/charfield.js`: `lensLean(r)` returns the summed SQ per side and a signed lean. Balance, Auric field and Toroidal field all read it. `NODES` carries no side today (`i,k,b,n,a,d,c,slot,ang,cf`, measured). So the first commit derives a side per address from the `ANAT` placement and asserts the split reads 54 left and 54 right off the run. If it does not, the team pick is an additive `side` field on `p.addr` entries. Centred by default, no `SCHEMA_V` bump, refused by name at `validateProfile`. Test: an engine test where a blank profile reads even, one side charged leans to that side, and CQ 100 gives no dent. Then coverage.
7. **The two-word reading.** New `bmLensRead(r,k)`: a rung from `nerve5Of` (`engine/data/canon.js`) shortened to Open, Impaired, Moderate, Heavy or Blocked, plus Left, Right or "both". Words only. DQ is shown on hover and tap only. `BMFLOW` takes the `NERVE5` words, so `functional.js` lines 807 and 808 change from "mildly impaired". Test: `check.py --objections` and `tests/nocaption.js`.
8. **`maskLead(r)`**, new in the engine, reads `r.maskRing[].w`. The Body's Masks reading, `bmOvVals` and the Avatar's `avMaskLoad` all read it, so there is one lead. The named diff: `avMaskLoad` stops calling `CHC.maskLoad`.
9. **The five-mask map and no dots.** `MASKS_READ` pools in seat colours, using `CHC.maskCols`. The `bmMaskRead` dots stop drawing on the Body and stay in the drill. This is named in the commit as a trial. Test: `tools/monitor.js` lit pixels.
10. **Lens renderers** (Toroidal, Auric, Energy body, Balance), each its own commit after the visual thread's comp, fed from `r.seats` and `chordOf(r)` (W3), never `chData`'s `bandIg`.

## 3. What I need from each seat

- **Visual thread**: the rail comp at 1440 and 2000, edited from the real file. Blocks step 4, day two.
- **Narrative director**: the gloss lines and the `kb.js` Aura wording. Blocks step 7.
- **Design thread**: the hold on `shell/body.html` and `ui/insightui.js` released for the fold, or a merge window. Blocks step 1, day one.
- **Anatomy seat**: confirmation that the side derived from `ANAT` is the person's own side. Blocks step 6.

## 4. What I hand over

- QA gets `tests/bodylens.js` and the edits to all nine test files.
- The design thread gets `bmLensRead` and `maskLead` as functions with their returns, for the Insight rail.
- The owner gets a live atuned.world build, stamp stated.

## 5. Risks and what I measure

- **The products.** The rebuild order is `./atuned_src/BUILD-engine.sh`, then `./atuned_src/BUILD.sh`, which also writes `atuned-packed.html` through `tools/pack.js`, then `./funnel/BUILD-single.sh`, then `node tools/products.js`. The CI order in `.github/workflows/deploy.yml`.
- **The conflict with the design thread.** Never revert or hand-merge `source.html`, `engine.js`, `atuned-packed.html`, `funnel/dist/*` or `funnel/tokens.css` in a rebase. Resolve `atuned_src/` only, take either side of the products, rebuild, then let `tools/products.js` judge.
- **The side split.** If the derived split is not 54 and 54, the lean is wrong in every lens. Measured in step 6.
- **The room.** `EnvFX.draw` benched at 9 to 13 ms at step 6, against an 8 ms frame. It stays a still, and I re-measure in Chromium.

## 6. Cut first, never cut

Cut first: the lens renderers past Toroidal, and the before and after.
Never cut: the test edits riding with the fold, the host free engine, refusal by name at `validateProfile`, and the product rebuild.

## 7. Sign-off

I have read the brief and the five answers. I will deliver items 1 to 10.
