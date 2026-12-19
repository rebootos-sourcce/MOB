# Handshake: DevOps and QA, Sam Oyelaran

## 1. Who I am and what I own

I own proof for the Body page: the gates, their order, and the live check on atuned.world. Nothing is done until a gate fails without it and the live stamp names the merge.

## 2. What needs to be done, in build order

1. **Baseline first.** Run the CLAUDE.md gates and every file named below on main's tip, three times. Save every FAIL name. Acceptance: later reds are diffed by name.
2. **The fold moves its tests in the same commit.** After the fold, `setTab(TAB.ENERGETICS)` lands on the Body through `TABREAL`. `grep -l "cnen\|coneOpen\|Registers" tests/*.js`, 19 December: `collide`, `design`, `functional`, `gift`, `guide`, `locks`, `seed`, `sound`, `unpack`. Also opening that door: `flowtools`, `insightrail`, `source-insight-conversation`. Breaks: `locks.js` section 6 (`reg` on `#enviews`), `gift.js` (Registers open), `functional.js` (`lr.envs`), `design.js` (`TABN[16]`), `collide.js` (view from above), `guide.js` (`cnen`). The hits in `dashavatar`, `engine`, `exampleprofiles`, `layerrow`, `psychepanel` and `stfull` are Root Energetics on the Field and stay. Acceptance: each moved check fails before the fold, passes after.
3. **`tests/bodylens.js`, new, Chromium:**
   - Four tiles in one row in `#bmlens`, tops equal within 1 px.
   - `#bmstack` rows read `sup, hy, cx, sab, flow, npath` with equal left edges, and Masks sits below a larger gap.
   - One lens or none; re-press and Escape clear; `source.bmlens` survives reload.
   - A locked tile stays 44 by 44, stays unpressed on click, and leaves the canvas unchanged.
   - The control count is equal before and after a press, because two tools swap for two.
   - Under `rbStill()`, two screenshots 600 ms apart are identical.
   - **No dots:** a wrapped `bmMaskRead` counts zero calls from the Body render.
   - **No caption:** no text node in `.stage` but the zoom pill. `nocaption.js` is report only, so this is the hard check.
4. **Lean function, headless:**
   - Equal left and right charge gives `both`. Left only gives `left`, and the mirror gives `right`.
   - Raising one side moves the lean monotonically.
   - A blank profile is centred.
   - It is host free, defined once, and called by Balance, Auric field and Toroidal field.
5. **Two word reading:**
   - Every lens and roster person matches `^(Open|Impaired|Moderate|Heavy|Blocked) (left|right|both)$`.
   - The rung equals `nerve5Of` at 19.9, 20, 39.9, 40, 59.9, 60, 79.9 and 80.
   - No digit; DQ only on hover and tap.
   - `check.py --objections` passes, plus the banned list, which adds "inflammation", "measures" and "reads".
6. **Per side charge migration:**
   - The new field round trips.
   - An old profile loads centred, filled from `blankProfile`.
   - A wrong length, type or range is refused by name in `validateProfile` and never clamped.
   - A refused `pImport` leaves `CURP` unmoved.
7. **Aura band hugs the outline,** checked on lit pixels against the `BMG` mask:
   - None are inside the body, and all are within the inch budget at the figure's scale.
   - The outermost hue is the seat colour of `auricField(r).aura.dominant`, and it differs between Rosa and Gordon.
   - `auricField.js` part AS still finds one aura writer.
8. **Torus pinch:**
   - CQ 100 with no SQ is left to right symmetric within a 1 percent pixel difference.
   - A collapsed seat pinches at its height on the heavy side only.
   - No pixel lies past the clamp.
9. **Five masks:**
   - The Body's mask keys are exactly Child, Preteen, Teen, Adult and Ideological.
   - Each toggled alone changes pixels inside the outline.
10. **Tier four Registers (`locks.js`):**
    - `ebody` locks below tier four, `aura` below three and `torus` below two.
    - Balance and Masks are open.
    - `reg` is gone from the Body.
 11. **Back view flip:**
    - With charge on the person's left, Front paints heavier on screen right and Back on screen left.
    - The reading says "left" in both views.
12. **Wire it in.** Each new file joins a workflow job (`tools/orphans.js`) with a floor in `tests/floors.json` read off a green run.

## 3. What I need from each other seat

- **Engine seat, day 3:** the lean function's name and the record field.
- **UI seat, day 2:** the ids exactly as brief 7.3 names them, since every gate selects by id.
- **Narrative seat, day 3:** the final word set and banned list.
- **Art direction, day 4:** the band width in inches and the clamp.
- **Design thread:** a named hand off for the reading line; the Insight rail files are held.

## 4. What I hand to each other seat

- Everyone gets the baseline failure file and a one line repro per defect.
- Every PR gets four gate counts in order: BUILD, engine, functional, design. Each is read off the run.
- Every PR gets `tools/shots.js` at 1440 and 2000 wide.

## 5. Risks, and what I would measure

- **Probes that lie.** A bounding box passes on a clipped band. Paint checks are pixel counts, run first on a known answer.
- **Known reds on main, not ours:** srcchat, srcai-companion-stage0, design.js, the nightly voice, functional.js, source-insight-conversation. The rule: the set of FAIL names on the branch equals main's, and any new name is ours.
- **Timing.** `talkack` fails on slow CI. Lens gates wait on a frame callback, never a sleep.
- **Room cost.** The stub bench read 9 to 13 ms at step 6; I re-measure in Chromium against 8 ms.

## 6. Cut first, never cut

Cut first: the before and after gate, and Snow screenshots. Never cut: the moved fold tests, no dots, the Back view flip, refusal by name, and the live stamp.

**Live check after deploy:** on atuned.world, `document.documentElement.getAttribute('data-build')` must name the merge's short sha. Then press each lens: Back view flips, Masks show no dots, a tier two profile sees Energy body locked.

**Done means:** every gate green or red only by baseline names, each new gate failing on the reverted fix, floors raised, the live stamp naming the merge. Signed off then, not before.

## 7. Sign-off

I have read the brief and the five answers. I will deliver items 1 to 12.
