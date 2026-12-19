# Handshake: creative director

Ines Halldors, 19 December 2026.

## 1. Who I am and what I own

I decide whether the Body page is good enough and say why in one sentence somebody can build. I own the whole reading as one idea: the avatar is the centre, the lenses are a game where you see yourself, and the page is one turn of the circle, discover, play, flow, embody.

## 2. What needs to be done, from my seat, in build order

I grade at each step of the brief's 7.9 order: intent, then truth, then craft.

1. **The fold (step 1), intent.** The Play row reads Field, Body, Compass, Avatar. `TABFOLD[TAB.ENERGETICS]=TAB.ENERGY` in `engine/core.js`. Test: `tests/landing.js` opens a stored tab 16 on the Body; `tools/monitor.js` no longer walks Energetics.
2. **Body round 4 (step 2), the four second test.** On first open the figure on the `EnvFX` room is the loudest thing on screen. Test: `tools/shots.js` at 1440 by 900 and 2000 by 1014 beside `mockups/body.html`; `tests/nocaption.js` green, so the centre column carries no caption.
3. **The avatar is the centrepiece (steps 3 and 5).** One figure, one renderer, one drawing. The Body lens scene reuses `avFigFit` and `CHC.Scene`. `AV_LAYERS` in `ui/avatarui.js` says Toroidal field, not Torus (G6). The collapse rule reaches the Avatar's Energy body in the same commit. Test: the same persona's Avatar and Body shots, same layer on, show the same shape.
4. **The lenses as a game (steps 3 to 6).** A press changes the figure and the reading line together, grown feet to crown on `charGrow`, and a second press returns the plain body. Test: `tests/bodylens.js`; on my three sample profiles each lens draws a visibly different body, read off the shots.
5. **Truth of the two words (steps 3 and 6).** Each reading is a `NERVE5` rung plus a side, from one lean function. Test: an engine test that feeds the rung on the 0 to 10 scale; across the full `PEOPLE` roster the readings do not collapse to one word.
6. **The circle closes (step 7).** No reading is a dead end. A bent reading leaves the press into the address and seat answers that already route onward from `pmAnswer`. Test: `tests/loop.js` and `tests/loopui.js` stay green, and I walk Body to release and back by hand on the live site.
7. **The live grade.** On atuned.world, the `data-build` stamp shows the merge commit. I grade against section 7 and post one line per finding on `WHATS-RUNNING.md`.

## 3. What I need from each other seat

- **Art director:** lens tile, stack row and tool in off, on, locked and hover, from the approved board's tokens. Also one family for the three fields (brief 10, item 3). Blocks step 2.
- **Narrative director:** the final two word set, the hovers, and the reworded `gloss.js` and `kb.js` aura lines. The aura is expressed by the formula, never measured or read. Blocks step 3.
- **Innovation director:** a one page rule for what a lens press gives back, and how the four lenses meet on one cause, inside the motion budget in brief 6. Blocks step 3.
- **Technical director:** `lensState(r)` and the lean function, with input scales written down, plus the additive per side charge in the record. Blocks step 3.
- **UX director:** the count of rail choices on the build, and the protocol for the four second test. Blocks step 2.

## 4. What I hand to each seat

- Art and innovation: a ruling on any tie between beauty and cost, within a day.
- Narrative: pass or fail on every reading against the drawing on the same profile.
- Technical: the three sample profiles and the frames I want shot.
- Everyone: one finding per defect, with cause, move, cost, grade.

**The pairing the owner named.** Creative, art, innovation and narrative review as one group. A lens ships only when drawing, mechanic and words say the same thing about the same person. Art owns the look, innovation the press, narrative the words. I break ties.

## 5. Risks, measured

My sample, run 19 December on `engine.js` at `8ccdf3a`, across the `PEOPLE` roster in `engine/data/people.js`: Sofia (CQ 73, dominant Throat), Lance 50 (CQ 50, Solar) and Tomas (CQ 4, Root).

- **The rung scale.** `nerve5Of` reads 0 to 10 through `nervePct`; `r.DQ` runs 0 to 100. Fed DQ straight, 12 of 16 people read Blocked, Sofia at DQ 3 among them. One wrong unit turns the game into one word.
- **No side yet.** `NODES` entries carry `i,k,b,n,a,d,c,slot,ang,cf` and no side, across 108 somatic addresses and 4 field anchors. Until per side charge lands, everyone reads "both": a mirror that shows everyone the same.
- **The room.** `EnvFX.draw` benched 9 to 13 ms against an 8 ms frame. It stays a still.
- **Choices.** The brief budgeted 12 with five stack rows; the Saboteur row makes 13. Re-measure on the build.
- **Live today.** Flat black stage, Energetics on the bar.

## 6. Cut first, never cut

Cut first: before and after, the Poles tool, the Snow frame. Never cut: one figure shared with the Avatar, two words that are true for this person, no caption in the centre, and the reduced motion end state.

## 7. What I grade the live build against

1. A stranger can name what the page is for within four seconds.
2. The figure is the loudest thing on the page.
3. Each lens says something different and true about this person.
4. The four lenses meet on one cause, in words and drawing.
5. Nothing is decoration dressed as data.
6. The page leads back into the circle, with no dead end.
7. Craft last: even spacing, symmetry, 44 px controls, motion on the brief's curves.

Today, from the live screenshot: C. Two lenses passing 3 and 4 on three profiles: B. All seven, live: A.

I have read the brief and the five answers. I will deliver items 1 to 7.
