# Game director: Ngozi Achebe-Lindgren

## 1. Who I am and what I own here

I own how the Body serves the loop, discover, play, flow, embody, drawn as a circle, and how the avatar stays the centrepiece while the Body is the stage a person plays on. I own the reason a person comes back to this page, what a release visibly changes, and the complexity budget: four things followed at once, never more.

My line: no streak, no loss framing, no variable reward, no return nudge. A person must be able to stop here and be glad they came.

## 2. What needs to be done, in build order

1. **The loop in one sentence.** See where it sits, release it, see it move. Acceptance: each PR in build order 7.9 names which of the four steps it moves; a PR that moves none is cut.

2. **Arrival from Discover (step 3, beside lens state).** Opened from a story, the plain body lights the seat the person placed (`entry.placed`, `storyPlace` in `engine/sniff.js`) in its seat colour, once, then rests (gap G4). This is the bridge from discover to play. Acceptance: a case in `tests/bodylens.js` (new) that a story entry opens the Body with that seat lit and no lens forced on; under `rbStill()` it is drawn lit, no pulse.

3. **The four things followed at once (steps 3 to 7).** The figure, one lens field, one mark family, the reading line. Stack rows and Masks under a lit lens drop to 40 percent and rings only, so together they read as one family, not two. Acceptance: in `tests/bodylens.js`, with a lens lit and every row on, no more than one layer besides the figure and the lens is drawn at full alpha; the interactive count before and after a lens press is equal (two tools swap for two).

4. **The reading as a state you can change, not a score (steps 3, 4, 6).** Two words, nerve step plus side, from `NERVE5` and `nerve5Of` (`engine/data/canon.js`) and the lean function from owner answer 1 (new; its name is the engine seat's). "Open both" when even. No percent, no count against a total, DQ on hover and tap only. Acceptance: `bmLensRead(r, k)` returns only words from the five steps and the three sides; `tests/nocaption.js` and `check.py --objections` green on every line.

5. **The door out to flow.** The reading line carries one door: release the heaviest address on that lens, through `relPick`, as `bmRegionDrill` (`ui/map.js`) already does. No new release path. Acceptance: pressing it calls `relPick` with that address id; checked in `tests/bodylens.js`.

6. **Before and after in words, cheap, with Balance (step 6).** At the `relPick` door, hold `lensState(r)` in `BM.lensPrev` (new, memory only). Watch the run the way `avWatch` (`ui/avatarui.js`) already does: repaint once `RUN.phase==='done'` and not `RUN.halted`. Then the reading line says the before and the after, for example "Heavy left, now Moderate left". If it got heavier, it says so. Acceptance: a halted or early closed run shows no after; a finished run shows both; nothing is written to the record.

7. **Before and after on the stage (step 8).** The lens that moved most plays before to after once, about two seconds, then holds. Under `rbStill()`, the end state only. Acceptance: one play per return, never a loop; frame time logged by `tools/monitor.js` under the 8 ms budget the brief quotes.

8. **Embody: the avatar shows the same change.** The Avatar's layers (`AV_LAYERS`) share the renderer, so no second calculation. Acceptance: one test that `bmLensRead` and the Avatar's torus and aura read the same `chordOf(r)` inputs (W3), never `chData`'s `bandIg`.

## 3. What I need from each seat

- **Engine seat:** `lensState(r)` and the lean function, host free, before step 3. Blocks items 4 and 6.
- **Narrative director:** the two word set and the before and after sentence frame, voice gated, before step 4.
- **UX director:** sign off that the four followed things hold at 1440 and 2000, step 3.
- **Design thread:** a slot for `.bm-lensread` in the Insight rail, which they hold (`ui/insightui.js`, `ui/inforail.js`), before step 4.
- **Animation director:** the two second before and after storyboard and its reduced motion still, before step 8.
- **QA:** `tests/bodylens.js` with my cases, step 3.

## 4. What I hand to each seat

- Engine: the fields compared before and after (rung and side per lens, weakest point).
- Narrative: the moments needing words: arrival, reading, door, after, heavier after.
- QA: section 2's acceptance checks as test cases.

## 5. Risks, and what I would measure

- **Thirteen choices on the rail.** 4 lenses, 6 stack rows (Saboteur, owner answer 2), Masks, 2 tools: over the brief's 12. Read it off the live build.
- **Nothing moves after a release.** A rung on `nerve5Of` is 20 points wide, so many single releases will not cross one. Measure, on `ui/personas.js` profiles, the share that change a rung. If most do not, the after line names the address that lifted. Never fake movement.
- **Retention without hooks.** Benchmark from elsewhere, not a promise: free to play I shipped sat near 40 percent day one, 15 to 20 day seven, 5 to 8 day thirty. Dropping a loss framed streak cost about a tenth to a fifth of day thirty. I accept that cost.
- **Telemetry.** I found no Body event in the code and ask for none without the privacy seat. Instead, watch five first time people at 1440 and note where they stop.

## 6. What I cut first, and what I never cut

Cut first: item 7, the animated before and after; item 6's words carry the payoff. Then item 2's pulse, keeping the lit seat.

Never cut: the plain body as a resting place (press the lit lens again, or Escape), the honest after, including heavier, and the four followed things.

## 7. Sign-off

I have read the brief and the five answers. I will deliver items 1 to 8.
