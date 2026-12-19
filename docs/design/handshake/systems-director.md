# Handshake: systems director (Yuki Brennan)

## 1. Who I am and what I own

I own the data under the Body page: what the record stores, what is derived, the boundary that refuses bad input, and what a record written six months ago does on this build. Here: the per side field, the lean, the Registers lock, and what leaves the device.

## 2. What needs to be done, in build order

**Measured first,** 19 December at `9d4a7dfa2`, by a probe over `ANAT` (`engine/data/figure.js`): the 108 somatic addresses are not 54 left and 54 right. Each `NODES` row is one address with one charge. Counting a row whose points straddle the midline as both sides, and a row whose points all sit over half a figure unit off it as one side: 100 even, 6 left, 2 right. No answer carries a side: `compute()` builds `n.sq` from `S.charge`, `S.addr`, `S.replace` and the laws. The one sided thing a person enters is painted pain (`BM.paint`, session only today). So the lean comes from existing charge, the eight lateral structures, and one new input.

1. **The field.** `p.side = {l:{}, r:{}}` in `blankProfile` (`engine/schema.js`). `l` and `r` are the person's own left and right, the frame `BMREG` already uses. Keys are `NODES[].i` as strings, 1 to 108. Values are numbers 0 to 10, two decimals: the paint laid on that side of that address. Sparse, a missing key is 0. It stores the input, never a per side SQ: SQ is recomputed every read, so a stored copy is a second truth. Not on `p.addr`, whose bare numbers `compute`, `engine/rise.js` and `engine/pct.js` read as `S.addr[n.i]||0`. *Test:* `tests/record.js` round trips it.
2. **The boundary.** `validateProfile`: missing or null fills from the blank. Refused by name, never clamped: `side is not an object`, `side may not carry X`, `side.l is not an object`, `side.l may not carry 109` (a field anchor has no side), `side.l.12 is not a number`, `side.l.12 is 11, outside 0 to 10` (the last two from `vRange`). `o.addr` today drops a wrong type in silence; that drift is fixed in the same commit and named. `pImport` keeps its order: nothing pushed, `CURP` unmoved, `importError()` names the field. `SCHEMA_V` stays 2; v1 and v2 records both load centred. *Test:* `tests/record.js`, `tests/recordlink.js`, each refusal by exact string.
3. **State.** `loadProfile` sets `S.side`; `saveProfile` writes it rounded, zeros dropped. `undoState` and its restore (`engine/undo.js`) carry it, an older entry leaving the layer alone, as `S.addr` does. Every swap of `S` for another record swaps `S.side`: `ui/practitioner.js`, `loadP` in `ui/personas.js`, `engine/exdepth.js`, and the cache key in `ui/stksay.js`. *Test:* a persona opened after painting leans as its own.
4. **The lean.** `lensLean(r)`, host free, in `engine/charfield.js`, the full stack seat's name. `compute()` copies `S.side` onto `r.side`. Shares come from `ADDR_SIDE`, derived once from `ANAT`: lateral 1 and 0, even half and half. Paint splits an even address; a lateral one never crosses. Left plus right always equals `n.sq`, so CQ, DQ and every existing reading stay put. Each side's percent is over its own capacity, so 56 against 52 never tilts an even body. Returns per address and per seat left and right, a signed lean from minus 1 to 1, the side (`l`, `r` or `both`, `LEAN_EVEN` 5 points), and the `NERVE5` key via `nerve5Of`. No words; unread is centred. *Test:* `tests/lensstate.js`: blank centred, unpainted old profile leans only by the eight, sum preserved, one sided paint moves it monotonically.
5. **The writer.** `bmSideFromPaint()` (new, `ui/map.js`) on stroke end and Erase samples `BM.paint` at each address's left and right place, writes `S.side`, saves through `status()`. The clear all (`BM.paint[0].fill(0)`) clears `S.side` too. On load `BM.paint` is stamped from it. Strokes off every address, a knee or an arm, are not kept: team's pick, flagged. `BMOVL.pain.tip` stops saying "is not saved".
6. **Registers.** `SIGHT` row `reg` (`engine/plan.js`) keeps its key, takes `need:'four'` and `built:false`, dated; `LOCK_OF_LAYER` `registers` and `reg` map to `ebody` (`ui/lock.js`). `p.plan` holds a tier, never a sight, so no record moves. The moved notice is remembered in the browser store (`source.regmoved`). *Test:* `tests/locks.js`, `tests/plan-selfgrant.js`.
7. **What leaves.** `pExport` is `saveProfile`, so it carries `p.side`; delete takes it. `OB_NEVER` (`engine/outbox.js`) adds `side`, `lean`, `pain`. Practitioner: the split rides only in the Body grant, `pracShareBody` adding `l`, `r` per address and the lean; Summary never. `pracShareCheck` takes the new keys one deploy before the writer, because a closed key set refuses a newer snapshot. *Test:* `tests/pracshare.js`.

## 3. What I need from each other seat

- **Anatomy seat, day 3:** the eight lateral ids and the half unit tolerance, checked against the cited pages.
- **Full stack seat, day 3:** build `lensLean` on this contract and drop the 54 and 54 assertion, which fails on the run.
- **UX director, before Balance (step 6):** whether the Balance brush snaps to address marks.
- **reboot-os server owner, before item 7 ships:** `prac.js` accepts `l`, `r` and `lean`.

## 4. What I hand to each other seat

- **Full stack and QA:** the field, the exact refusal strings, the `lensLean` return.
- **Narrative director:** rung key, side and even flag. Per side DQ is not defined by the formula; per side percent is, and it is never labelled DQ.
- **Technical director:** the lean moves only on stroke end or `compute()`, so the Balance bake keys on it.

## 5. Risks and what I would measure

- Nearly everyone who never paints reads "both": 100 of 108 split evenly. True, and caught live.
- Painted pain becomes stored health self report, shared only under the Body grant.
- No grid contract: keys are identity, so a figure change needs no migration.

## 6. Cut first, never cut

Cut first: the practitioner split, then stamping paint back on load. Never cut: refusal by name, the sum invariant, no `SCHEMA_V` bump, and `S.side` swapped in every scratch read.

## 7. Sign-off

I have read the brief and the five answers. I will deliver items 1 to 7.
