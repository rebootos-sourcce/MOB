# Body page handshake

19 December 2026. From the production thread to whichever thread builds the Body page. This is one document: the deal, the owner's five answers, and one section from every seat saying what it needs done, in its own words.

## The deal

Nothing in this package is merged to main. The design thread holds main until the owner says clear (his words today: "It's not clear yet... We're not ready."). Until then only prep work with no change under `atuned_src/` is allowed. The build follows the existing art and creative direction; wireframe colours are placeholders.

## Read in this order

| # | File | What it is |
|---|---|---|
| 1 | This file | The deal and the sections |
| 2 | `BODY_BRIEF.md` | The one consistent creative brief and spec |
| 3 | `BODY_GAPS_AND_WIRING.md` | Gaps against the TDDs, the wiring table, and the owner's five answers in his words |
| 4 | `body-wireframes.html` and `wireframes/*.png` | The wireframe sheet and a picture of each frame |
| 5 | `body-live-2026-12-19.png` | The real Body page today |
| 6 | The sections below, project manager first | Each seat's numbered work, needs, hand-offs, risks and sign-off |

## The owner's binding answers, 19 December

1. The lean comes from the left and right sides of the 108 somatic addresses (54 and 54), weighted by how impaired each is. One lean function feeds Balance, the Auric field and the Toroidal field.
2. Saboteurs get their own row in the left rail stack.
3. Words only, two words per reading: a nerve step (Open, Impaired, Moderate, Heavy, Blocked) plus a side. The DQ number stays on hover and tap.
4. Registers moves to tier four with the Energy body.
5. Masks without the dots, as a colour map only.

Also binding: four lens buttons across the top of the left rail, then the stack as left justified rows with pin line dividers, five masks (Child, Preteen, Teen, Adult, Ideological), the aura as thin bands hugging the body with the dominant colour outermost, the Toroidal field as a true torus from feet to crown, desktop first, no small caption text in the centre column.

## One question is live

How do the 54 left and 54 right get set? The project manager's pick ships: the person paints each side on the Balance lens, an unpainted address reads "both", stored in a new additive field `p.side`. Reason: the systems director measured the body map and found 100 of the 108 addresses on the midline, 6 on the left and 2 on the right, and no answer a person gives carries a side today.

## Sections

---

<!-- section: project-manager -->
# Handshake: project manager (Rosa Iwasaki)

19 December 2026. I own the Body's sequence, scope and queue. Sources rank: the five answers, then `DECISIONS.md`, then the brief, then a seat. Three seats build at once, at most.

## 1. The build sequence

| # | What | Owner | Inputs | Closed by | Unblocks |
|---|---|---|---|---|---|
| 0 | Prep during the hold, no code: baseline, `p.side` contract, strings, tokens, Chromium bench | devops-qa, systems, narrative, art, technical | Main's tip | Baseline FAIL list saved | Step 1 |
| 1 | The fold, with the nine test edits and `locks.js` into CI in one commit | fullstack-td | Hold cleared, baseline | `tests/landing.js` green; FAIL names equal the baseline | Everything |
| 2 | Body round 4, the rail with the Saboteur row, `bmRoom()` | fullstack-td, art, uiux, technical | Art tokens; ids from brief 7.3 | Gate 8 in `tests/design.js`; `tests/bodyperf.js`; `tools/shots.js` at 1440 and 2000 | 3, 4 |
| 3 | Engine: `p.side`, refusals by name, `lensLean(r)`, `lensState(r)` | systems (contract), fullstack-td (build) | Step 0 contract; the eight lateral ids | `tests/record.js`, `tests/lensstate.js`, `hostfree.py`, coverage list read | 4 to 8, the reading |
| 4 | Lens state, Toroidal field, `bmLensRead`, Registers to `ebody` | fullstack-td, technical, animation, narrative | Steps 2 and 3 | `tests/bodylens.js`, `tests/locks.js`, the reading regex on the roster | 5 to 8 |
| 5 | Auric field and the Aura line | fullstack-td, art, technical, narrative | Step 4 | Band checks in `bodylens.js`; `auricfield.js` part AS | 6 |
| 6 | Energy body collapse, Avatar in the same commit | fullstack-td, creative (grade) | Step 4 | Same persona, Avatar and Body shots match | 7 |
| 7 | Balance: `bmSideFromPaint()`, G3 | fullstack-td, systems, uiux | Step 3 field | Flip test; `p.side` round trip | 8 |
| 8 | Masks: `maskLead(r)`, pools, no dots | fullstack-td, art, animation | Step 4 | No-dots probe; `tools/monitor.js` lit pixels | 9 |
| 9 | G2, G4, G10, then before and after | game, fullstack-td | Steps 4 to 8 | Each its own gate | Live grade |

A step is done when `data-build` on atuned.world names its merge and `WHATS-RUNNING.md` carries one line.

## 2. Dependencies, checked

No cycle. Five seats wait on the lean (step 3), which waits on none of them. Art waits on the dent kernel, technical on art's band spec: a chain. The design thread wires the rail line after `bmLensRead` exists.

Five asks named no owner. Assigned:

| Ask | From | Owner now |
|---|---|---|
| "Engine seat" | eight seats | systems writes the contract, fullstack-td builds it |
| "Anatomy seat", lateral ids | systems, fullstack | systems, under the `atuned-anatomy` skill |
| "Innovation director" | creative | game director, items 4 to 6 |
| "Visual thread" comps | fullstack, animation | the design thread |
| reboot-os `prac.js` keys | systems | out of this repo, so the practitioner split is cut from this round |

## 3. Contradictions, ruled

| Conflict | Ruling | Basis |
|---|---|---|
| Full stack asserts 54 left and 54 right off `ANAT`. Systems measured 100 even, 6 left, 2 right | The assertion is dropped. Each address stores a left and a right value in `p.side`, so the model holds 54 and 54 by construction; the gate asserts that left plus right equals `n.sq` | Answer 1; measured |
| Side storage: `p.pain` grid (brief 7.5), a `side` on `p.addr` (full stack), `p.side` (systems) | `p.side`, systems' contract. `p.pain` is retired | Answer 1 replaced saving paint as the side |
| Rail choices 13, 15 with Front and Back, against 12 | 13 ships. The 12 predates the Saboteur row. Front and Back stays, and is the first cut if the count gate reads load | Answer 2 |
| Masks below Nerve, or above Super complex (G11) | Below Nerve, apart | Answer 2, his own order, beats 23 October |
| Auric tool Layers, or Bands | Bands | One word per concept |
| Band opacity unassigned | Ring 100 over a 17 percent fill, flat, a 1 px ground gap. Baked, so it costs nothing per frame | Art items 2 and 3 |
| Current on or off by default | Off: a still with direction marks. The tool sets it moving | Team pick, flagged; saves about 8 ms a frame |
| Four lenses read one lean, so four tiles say the same two words | Side from one lean; rung per lens. Toroidal: the weakest seat. Auric: the dominant seat's fall. Energy body: the heaviest seat fall. Balance: the heavier side's percent. Masks: the lead mask. All on the 0 to 10 scale | Team pick, flagged; narrative's half-match test measures it |
| Starting `sab`: 0 (full stack) or 1 (uiux) | `sab:1`, as live, now with its switch | Answer 2 |
| Mask colours: `CHC.maskCols` or each mask's first seat | First seat through the ground ladder; `maskCols` stays on the Avatar | Art owns colour |
| Lens switch 180 ms ease out, or 220 ease in | 220 ease in | Animation owns motion; 180 is no token |
| Lens scene fed by `chData`, or `r.seats` | `r.seats` (W3) | One math |
| Per side DQ on hover | Not shown. DQ total only | Systems: per side DQ is not defined |
| Registers: retire `reg`, or keep the key | Keep `reg` as identity, need four, lock maps to `ebody`; notice once | Answer 4; identity rule |

## 4. Owner questions

One is live; the pick ships now.

- How do the 54 left and 54 right get set? Pick: the person paints each side on the Balance lens, an unpainted address reads "both", stored in a new additive field `p.side`.

Team picks are flagged on the board, not asked.

## 5. Merge plan around the hold

- The design thread holds main. The hold stands until he says clear. His words today: "It's not clear yet... We're not ready."
- Until then, step 0 only. Nothing under `atuned_src/` lands.
- On clear: the design thread's last merge lands, then QA re-baselines on that tip. `claude/body-brief` rebases onto it.
- Then one branch and one pull request per step against main, merged when gates are green (`BUILD_STATUS.md`, 19 December).
- `shell/body.html` is released for steps 1 and 2. `ui/insightui.js` and `ui/inforail.js` stay theirs. We hand `bmLensRead` and `maskLead` as functions, and they wire the line.
- In a rebase, resolve `atuned_src/` only. Never hand-merge `source.html`, `engine.js` or `atuned-packed.html`. Rebuild, then let `tools/products.js` judge.

## Sign-off

I have read the brief and the five answers. I will deliver items 0 to 9 in this order.


---

<!-- section: creative-director -->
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


---

<!-- section: art-director -->
# Art director: Mika Ueda-Salas, with Sol Amadi, Bjorn Haraldsson, Petra Nikau

## 1. Who I am and what I own

I own the look of the Body: colour, light, stroke, ring and fill, marks. Every value comes from the approved comp (`docs/design/mockups/body.html`), the design system, `docs/briefs/brief-foundations.md` and the shell tokens. Code cited is `/home/user/MOB-brief/atuned_src`.

## 2. What needs to be done, in build order

1. **Ground-led palette for every lens canvas (finding 6, Snow).** Sol found it. `bc()` in `ui/component.js` picks `PAL_LIGHT` whenever `LIGHT()` is true, which is the lighting, not the ground. The Body centre is the `EnvFX` room in every lighting (ground `#170D0C` at CQ 0, `#21272A` at 50, `#2A343A` at 100, `ui/envfx.js`). `PAL_LIGHT` on that room measures 2.40 to 2.93, under 3 to 1. Move: the lens and Masks canvases choose by `stageLight()`, as `ui/wheel.js` domains already do, so they draw `PAL_FIELD` (`engine/data/canon.js`). Extend `body.snow.tab-field .stage` in `shell/head.html` to `.tab-energy` with `--stage-ground`. Lumen's `PAL_VIVID` measures 2.33 (Crown) on the room, so the room canvas takes `PAL_FIELD` there too; Lumen keeps vivid on its rails. Accept: in Snow, Lumen and Dark, a band ring sampled against the room beside it reads 3.0 or more.
2. **One tint ladder for all three fields and Masks (findings 2 and 3).** Mika's call, Sol measured. Every lens surface takes one seat colour and the tint shares already ruled in brief-foundations 1.3.9: fill 17 percent, mid step 40, emphasis 58 (the child pattern rule, "more intense, not a new colour"), ring 100. A ring below 100 fails: Root at 88 percent reads 2.67 at CQ 100. Ring stroke 1.6 px, non scaling, the existing ladder value. Flat: no blur, bloom or gradient (design system section 8). So the torus loops, the energy body shells and the aura bands are all rings over a 17 percent fill. Accept: no lens pixel outside the seven `PAL_FIELD` values at those four shares; no pixel equals `--alarm`.
3. **Aura bands separate by value, not by hue alone.** Sol found Solar against Heart at 1.00 to 1 and Throat against 3rd Eye at 1.36. A 1 px gap of room ground sits between bands, dominant outermost at the 58 share. Each band named on hover.
4. **Thin by angle, never a seam (finding 4).** Petra. Band width follows the dent kernel from `lensState` continuously round the bearing; a band never thins past its own ring, so the order stays readable all round. Accept: on a low CQ persona from `ui/personas.js`, no vertical edge in the band canvas.
5. **Figure outline (finding 5).** Sol measured `#4B5A69` (rule 223) at 2.14 on the room at CQ 50 and 1.80 at CQ 100; the comp's own pixels read about 1.7. Rule 223 is his latest word on that stroke, so it ships as approved: 2 px heavier than today's 1.1, fill 12 percent darker. No second outline. Under a lens, the innermost band starts one gap off the outline and its ring, at 3.1 or better, draws the silhouette. The shortfall goes on the board, flagged, for him to catch live.
6. **Masks colour (finding 1).** Mika. Each mask wears its first seat, `MASKS[].b[0]`, through the ground ladder: Child Root, Preteen Solar, Teen Throat, Adult Sacral, Ideological 3rd Eye. Five different seats, and each pools at its own seat height, so the figure's vertical axis is the chakra order. Strength is three flat contour tones at 17, 40 and 58, ring 100 at the strongest, `MASKS[].ic` there. Under Balance, rings only. `CHC.maskCols` stays for the Avatar.
7. **Balance colour.** Mika. Seat colour inside the body belongs to Masks, so Balance shades with `BMRAMP` (`ui/map.js`), the body's existing weight ramp, Sacral to Root, never the alarm.
8. **Rail tiles and marks (finding 7).** Petra. Faces from the comp: `--lb-face`, pinstripe `--lb-edge`, hover `--lb-edge-hi`, on `--lb-ink` with a white label, the mark keeping its colour as the comp draws it. Lens marks are the `AV_LAYERS` paths (`ui/avatarui.js`). Colours are the design system's flow cell mids, new as `--flow-heart` (Energy body), `--flow-crown` (Auric field), `--flow-throat` (Toroidal field), `--flow-solar` (Balance, Pain's family), `--flow-sacral` (Masks). Balance's mark is the `ebody` figure without its orbit, one side hatched in `RB_IC.shadow`'s idiom. The stack already builds up: `CHAINGLYPH` goes one ring, two, three, four, nested, and the comp steps them light to deep in one blue. Plexus keeps the Flow mark, Nerve the `npath` mark, so the Energy body and Nerve marks differ in shape. Accept: `tests/design.js` gate 8, every mark 3 to 1 on its face.

## 3. What I need from each seat

- **Technical director:** `lensState` dent kernel by bearing, blocks item 4, build step 3.
- **Build lead:** the `stageLight()` switch before any lens pixel ships, step 3.
- **UX director:** hover strings for each band and mask, step 4.
- **Narrative director:** the Balance mark's hover line, step 6.
- **QA:** the ring contrast probe, checked first against a known good ring, step 3.

## 4. What I hand to each seat

- **Build lead:** this section's tokens and shares as the contract.
- **Motion seat:** the end state each motion lands on.
- **QA:** the measured floors in section 5.

## 5. Risks and what I would measure

- Root ring over the room's red bloom at CQ 10: the bloom adds `#D14743` at .26 alpha. Floor 3.0, composited down to the first opaque layer.
- The room is drawn once per CQ change; band rings must be redrawn with it, or a high CQ room under a low CQ band lies.
- Shell inks: `.bm-rail.fb-lt` carries `#14161C` and `#4A4843`; the comp says `#1B1714` and `#57504A`. Rail takes the comp's.

## 6. Cut first, never cut

Cut first: the Balance hatched mark (ship the bare `ebody` figure), then the Masks middle tone. Never cut: ground-led palette, ring at 100, no alarm in any lens, the gap between bands.

## 7. Sign-off

I have read the brief and the five answers. I will deliver items 1 to 8.


---

<!-- section: uiux-architect -->
# Handshake: Dani Sorensen, UI UX architect

## 1. Who I am and what I own

I own the Body page's structure: what sits on the rail, the stage and the Insight rail, in what order, and how many choices a person holds at once. I also own every state, every hover meaning through `unp()`, `unpAttr()` and `unpackOf()` over `UNPACK_BASE` in `engine/data/gloss.js`, the 44 px floor, left and right in the person's frame, and the Front and Back control.

## 2. What needs to be done, in build order

1. **Rail order, `#bmlrail` in `ui/map.js`.** Lenses `#bmlens` (four across), hairline, `#bmstack` rows Super complex, Hyper-complex, Complex, Saboteur, Plexus, Nerve, gap, Masks, hairline, `#bmtools`, hairline, Front and Back, then the part grids (`bmRegBar`). Test: `tests/bodylens.js` reads the order by id, not position.
2. **Starting state, `BM.ov.on`.** Becomes `sab:1` (now a real row), `masks:0`, `heat:0`, `flow:1`. Test: on first open, every row's `aria-pressed` matches what the figure draws.
3. **States table, below, built as `bmLensRead(r,k)`.** It returns `clear`, `bent`, `unread`, `locked` or `empty`. Test: `bodylens.js` walks every row, blank and loaded profile.
4. **Two word reading.** A rung from `NERVE5` / `nerve5Of` (`engine/data/canon.js`), shortened to Open, Impaired, Moderate, Heavy or Blocked, plus Left, Right or "both". The side comes from the one lean function over the 54 left and 54 right addresses. The DQ number shows on hover and tap only. Test: no digit in `.bm-lensread`; voice gate.
5. **Left and right in the person's frame.** Front view: their left is on screen right. Back view: their left is on screen left. Test: `bodylens.js` paints a left only profile and checks that Front shades screen right, Back shades screen left, and the reading says "left" in both.
6. **Front and Back control.** A two part toggle, each part at least 44 by 44. It only shows when one panel is drawn (a lens lit, except Balance). With two panels it is absent, and its slot keeps its height. Test: gate 8 in `tests/design.js`.
7. **Hover and tap meanings.** New `UNPACK_BASE` keys: the four lenses, the eight tools, Saboteur and Masks as rows, `lr` as "Balance", the five rungs, and Left, Right and both. Rewords to `'torus'`, `'auric field'` and `'energy body'` as brief section 5 gives them. Every tile and row gets `unpAttr`. Test: `tests/unpack.js` and `tests/nocaption.js`, with no caption in the centre column.
8. **Locks.** Lens tiles use `torus`, `aura` and `ebody`. The rows `cx`, `hy` and `sup` keep today's `lockFor`. Locked items stay greyed at full size, with `lockSay` on hover. Test: `tests/locks.js`.
9. **Lens plus stack plus Masks together.** Stack marks draw at 40 percent under a lit lens. Masks draw over any lens, rings only under Balance. Test: `bodylens.js` checks that toggle states survive four lens presses.
10. **Count gate.** Count interactive elements in `#bmlrail` above the part grids, per state. Test: the counts are equal before and after a lens press (two tools swap for two).

### States, one table

| State | Rail | Stage | Insight line |
|---|---|---|---|
| Empty profile | Lenses usable, rows on | Plain body, room at CQ 50 | "Nothing read yet. A story puts it in." |
| First visit, Energy body open | Energy body lit, Plexus on | One panel, shells | Two words |
| First visit, Energy body locked | No lens lit, Plexus on | Two panels | Plexus answer |
| Lens lit | Two tools, Front and Back | One panel | Rung plus side |
| Balance lit | Paint, Erase, no Front and Back | Two panels, shaded | Rung plus side |
| Balance, nothing painted | Same | Even shade | "Paint where it hurts and the side that carries it shows." |
| Locked lens pressed | Unchanged | Unchanged | `lockSay` on hover only |
| Lens, stack and Masks on | Unchanged | Marks at 40 percent, Masks over the lens | Lens line first, Masks key below |
| Even sides | Unchanged | Unchanged | "Open both" style |
| Reduced motion (`rbStill()`) | Unchanged | End state drawn once | Unchanged |

## 3. What I need from each other seat

- **Engine seat:** the lean function, returning rung and side from per side address charge,. Before item 4, day 3.
- **Narrative director:** the final two word set and the hover lines that pass `check.py --objections`. By item 7, day 4.
- **Art direction owner:** distinct marks for the Saboteur row and the Front and Back toggle. Day 2, or a placeholder ring ships.
- **Design thread:** `.bm-lensread` and the Masks key wired into `ui/insightui.js`, which is on their hold list. Day 4.

## 4. What I hand to each other seat

- The states table, to QA as test rows and to the narrative director as the list of lines to write.
- The frame sign (item 5), to engine and render.
- The list of hover keys, to the narrative director.

## 5. Risks and what I would measure

- **The rail is over budget.** Four lenses, six rows, Masks and two tools make 13. Front and Back adds 2 more, so 15 with a lens lit. With no lens lit it is 11. Over my 12, though it chunks into five groups. Measured by item 10.
- **Part tiles under 44.** In `body-live-2026-12-19.png` the part tiles render at about 44 by 44 or slightly under,. Read gate 8 off the run.
- **Side flip errors.** One wrong sign makes every reading lie.
- **Masks position.** G11 would put Masks above Super complex. The binding brief keeps it apart, below Nerve. Flagged, not changed.

## 6. Cut first, never cut

- **Cut first:** the Front and Back control.
- **Never cut:** the states table, the person's frame flip, hover meanings on every mark, and the 44 px floor.

## 7. Sign-off

I have read the brief and the five answers. I will deliver items 1 to 10.


---

<!-- section: technical-director -->
# Handshake: technical director (Anders Kjeld)

## 1. Who I am and what I own

I own whether the Body stage holds its frame on real machines: layer cost, canvas order, memory, boot. I cost it in milliseconds and ship what fits.

Measured 19 December on `8ccdf3ab4`: headless Chromium with software drawing (no graphics card, close to an old laptop), 1600 by 1000, centre column 844 by 849, persona `loadP(3)` (CQ 62). DPR is screen pixel density. Every renderer caps it at 2 (`CHC.Scene`, `bmSize`, `rit9Room`), so DPR 3 costs what DPR 2 costs.

| Element | DPR 1 | DPR 2 and 3 | When |
|---|---|---|---|
| Room `EnvFX.draw`, step 6 / step 8 | 15.4 / 10.9 ms | 29.1 / 25.8 ms | once on open |
| Figure `bmDraw` (live today) | 5.4 to 7.1 ms | | every frame |
| Torus `CHC.Scene`, full / lowest step | 7.6 to 8.0 / 3.6 ms | 20.3 / 7.0 ms | every frame |
| Energy body cloud, full | 8.6 to 9.4 ms | 23.0 to 24.5 ms | every frame |
| Scene made on first press | 6 to 25 ms | | once |

Budget: 8 ms a frame. A field lens at DPR 2 plus `bmDraw` is 26 to 31 ms: no. At DPR 1 it is about 13.5 ms on software drawing, and less on a graphics card (my estimate): yes, with the changes below. The scene's governor (`Scene.prototype.govern`) only thins the drawing once frames pass 24 ms, so it does not help at 13.5. The structure has to.

## 2. What needs to be done, in build order

1. **Room at DPR 1, step 8.** `bmRoom()` builds the settings the way `rit9Room` does, with `dpr:1, step:8`. It is a soft grid scaled up, so density buys nothing. Redraw on a CQ change, and on resize after a 150 ms pause. *Test:* `tests/bodyperf.js` (new): `#bmroom`'s pixel size equals its CSS size, and it draws once per open and once per CQ change.
2. **Layer order, back to front:** `#bmroom`, `#bmlenscv`, `BM.cv` (figure, nerves, points, Balance, Masks, stack marks at 40 percent), then the DOM pills. Each canvas sits in its own layer. *Test:* `tests/bodylens.js` checks the order.
3. **One loop.** `bmFrame` already runs every frame, so the lens does not start a second one. New function `bmLensTick(dt, raw)` copies the rules of `avFigFrame`: stop when hidden, draw once under `rbStill()`, and give `sc.govern(raw)` the whole frame time. `bmFrame` calls it. *Test:* the same loop rate with a lens lit and with none.
4. **Scene at DPR 1.** Set `sc.dpr=1` after `new CHC.Scene(host, {fit:avFigFit, small:true})`. `ui/chcloud.js` does not change. *Test:* `#bmlenscv`'s pixel size equals its CSS size.
5. **Current off is a still.** Draw the torus once and stop. The breath is a CSS `transform` and `opacity`, as `avFigAura` does it, so the compositor does it at no frame cost. *Test:* `sc.fn` (the frame count) does not move for 1 s.
6. **Aura bands built on `compute()` only.** No scene. Find the distance from the outline on a half size mask, colour the bands by `lensState` widths and the SQ dent by angle, then copy once. Estimate 2 to 4 ms per rebuild, 0 per frame. *Test:* rebuilds equal `compute()` calls.
7. **Balance and Masks baked** into half size canvases: Balance when a stroke ends or the lean changes, Masks on `compute()`. One `drawImage` each into `BM.cv`, about 0.3 ms (estimate). *Test:* `bmDraw` time logged with Masks on and off.
8. **No new objects inside the loop.** *Test:* the heap grows under 200 KB over 300 frames.

## 3. What I need from each other seat

- **Engine seat:** `lensState(r)` and the 54 left and 54 right lean function, numbers only. Before build step 4.
- **UX director:** is Current on or off by default? On costs about 8 ms every frame, off costs nothing. Before step 3.
- **Art direction owner:** band opacity, and fill or line. Soft fills can be baked. A live blur cannot run. Before step 4.
- **Design thread:** `#bmroom` and `#bmlenscv` in `shell/body.html`. Before step 2.

## 4. What I hand to each other seat

- **QA:** `tests/bodylens.js`, `tests/bodyperf.js`, `tests/lensstate.js` and the timing script.
- **Engine seat, UX director:** memory ceiling, cost per tool.

## 5. Risks and what I would measure

- **Memory.** A full canvas is 2.87 MB at DPR 1 and 11.5 MB at DPR 2. New: room 2.9, lens 2.9 plus 1.1 of glow buffers, three half size bakes 2.2. About 9 MB at every DPR. A lens at DPR 2 would add about 16 MB.
- **Boot.** Nothing for anyone who never presses a lens. One 11 ms room draw on open. The build files read 10,866,237 bytes raw and 2,018,162 packed. `envfx.js` and `chcloud.js` are already inside. Estimate 15 to 25 KB new.
- **Gates to edit.** `tests/locks.js`, `sound.js` and `seed.js` are in no `deploy.yml` job today. `locks.js` joins the `gates-browser` matrix, the `BROWSER` dict in `tools/workflow-lint.py` and `tests/floors.json` in one change. Also `landing`, `guide`, `nocaption`, `design`, `functional`, `unpack`, `gift` (nightly), `collide`, `auricfield`, and `tools/monitor.js` with lit pixel floors for the two new canvases. Read the `cnen` list off the grep on the day.
- **New gates.** `bodylens` and `bodyperf` are rows in the `gates-browser` matrix plus `BROWSER` entries. `lensstate` is a `gates-fast` step that writes its log to `$RUNNER_TEMP/gates`, and is added to the `tools/floors.js` list. Each new gate gets a floor and a dated `about` line read off its first green run, after first failing against the old build. `python3 tools/workflow-lint.py --self-test` must pass.
- **Machines vary.** Milliseconds are logged, never floors.

## 6. Cut first, never cut

Cut first: the moving Current, then the Energy body's breath. Never cut: one loop, scene on first press, stop when hidden or still, DPR 1.

## 7. Sign-off

I have read the brief and the five answers. I will deliver items 1 to 8.


---

<!-- section: fullstack-td -->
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


---

<!-- section: systems-director -->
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


---

<!-- section: narrative-director -->
# Handshake: narrative director

June Okonkwo-Lund, story, narrative and copy. 19 December 2026.

## 1. Who I am and what I own

I own every word on the Body page: labels, hovers, readings, empty and locked states, and the notices that tell a person something moved. I write the actual string, and I say which live strings are now false.

## 2. What needs to be done, in build order

1. **Labels.** Read off the tables below. Gate: `tests/nocaption.js` green, nothing printed beside a label.

| Block | Strings, top to bottom |
|---|---|
| Lenses | Energy body · Auric field · Toroidal field · Balance |
| Stack | Super complex · Hyper-complex · Complex · Saboteur · Plexus · Nerve |
| Apart | Masks |
| Masks, five | Child · Preteen · Teen · Adult · Ideological |
| Tools | Energy body: Registers, Charge · Auric field: **Bands**, Spots · Toroidal field: Current, Poles · Balance: Paint, Erase |

The Auric tool was "Layers". The Avatar already has a live Layers ring (`data-avlays`, `ui/avatarui.js`, gloss `'layers'`). One word per concept, so the tool is Bands.

2. **Two word readings**, `bmLensRead(r, k)` in `ui/map.js`, first line of the Insight rail. Rung words are the short forms of `NERVE5` (`engine/data/canon.js`); the side is the side that carries more, from the lean function.

| Rung (`NERVE5[].k`) | Left | Right | Even |
|---|---|---|---|
| open | Open left | Open right | Open both |
| impaired | Impaired left | Impaired right | Impaired both |
| moderate | Moderate left | Moderate right | Moderate both |
| heavy | Heavy left | Heavy right | Heavy both |
| blocked | Blocked left | Blocked right | Blocked both |

Sides are the person's own, never the screen's. Masks reads the same way: mask name plus its rung, "Teen heavy". Gate: `tests/bodylens.js` asserts every line is two words from this table and flips with Front and Back.

3. **Hover and tap**, new `engine/data/gloss.js` entries, one sentence each, reached through `unp()`.

| Key | Sentence |
|---|---|
| `energy body` | The energy body is the shape your seven points hold, and it falls in where an address holds charge. |
| `auric field` | The auric field is your aura, expressed from your seven points by the formula, with the most open point as the outer band. |
| `toroidal field` | The toroidal field is current that climbs from your feet, leaves at your crown and comes back round the outside. |
| `lens:lr` | Each side of your body shades by the charge held at its 54 addresses. |
| `saboteur` | Kept as it is. |
| `masks` | Masks are five ways of showing up, each a colour pooled where its points sit on your body. |
| `child` `preteen` `teen` `adult` `ideological` | The Child mask, worn over your root and sacral points, as it carries charge now. (Each names its own seats from `MASKS[].b`.) |
| `register` | Registers are the seven shells of your energy body, one at the height of each point. |
| `tool:charge` | Charge glows at each address in its point's colour. |
| `tool:bands` | Bands shows every colour of your field. |
| `tool:spots` | Spots rings each address that dents your field. |
| `tool:current` | Current shows the flow moving through the loop. |
| `tool:poles` | Poles marks your crown and the two anchors below your feet. |
| `tool:paint` | Paint where it hurts, on the figure. |
| `tool:erase` | Erase clears the pain you painted. |
| `side:both` | Both sides carry about the same. |
| `lens:off` | Press again, or Escape, for the plain body. |
| `aura band` | Your {seat} point, as wide as that point is open. |

The rung words reuse `NERVE5[].def`, never a second copy. The reading's hover is a value: "DQ 38", then the existing `'dq'` sentence. If the engine returns each side's DQ by the same formula over its 54, it adds "Left 46, right 31". If not, the side numbers do not appear. Gate: the voice gate below, and `tests/engine.js`'s gloss check.

4. **Empty and locked states.**

| State | String | Bucket |
|---|---|---|
| Any lens, no story | Nothing here yet. Write a story to fill it. | Refusal |
| Masks, no charge at any seat | No mask carries charge yet. Write a story to fill it. | Refusal |
| No lens lit | Tools block absent. Silence. | none |
| Locked tile or row | `lockSay(k)`: the `SIGHT` line plus "Unlocked on {tier} and above." | Refusal |

5. **The Registers move notice**, once, through `status()`, to a person on tier three who had Registers.

> Registers moved. It is now a tool inside the Energy body, on Practitioner.

Gate: `tests/locks.js` sees `reg` retired into `ebody`; the notice fires once and never again.

6. **The aura line**, `engine/data/kb.js`, `GLOSS` entry "Aura".

| Old | New |
|---|---|
| A field around the body, said to come from the state of your nerves. This instrument does not measure it, and neither does any other. ... | A field around your body, expressed from your seven points by the formula. The most open point is the outer colour. It is this app's model of your body. |

The old line says the app does not measure it, which holds, but then calls the word only "a way to talk", which is false now that the page draws it from the formula.

7. **The Energy body line that breaks the collapse rule.** `gloss.js` `'energy body'` says "drawn as points of light, dense where your addresses carry charge". The rule is collapse: where charge sits, the shape falls in. Replaced by the sentence in item 3. The same false line sits in `SIGHT.ebody.what` (`engine/plan.js`), which the tiers page and the paywall print. New: "The energy body: the shape your seven points hold, falling in where you carry charge."

**Voice gate on my own text**, `check.py --line`, 19 December, every string above: no hard failures on any. Three soft flags came up and were rewritten before this file was saved. "not only the outer one" (antithesis) became "Bands shows every colour of your field." "Balance is how much" (abstract) became "Each side of your body shades". "not a medical finding" (antithesis) became "It is this app's model of your body." The gate does not check truth, bucket or rhythm. I did, out loud, as Angela, Derek and James.

## Strings now false, and must change

| Where | Says today | Why false |
|---|---|---|
| `gloss.js` `'torus'` | the field round your figure, bent at each of your seven points | feet to crown and back; name is Toroidal field |
| `gloss.js` `'auric field'` | the colour your figure gives off | not "expressed by the formula"; no outer band |
| `gloss.js` `'energy body'` | dense where your addresses carry charge | collapse rule |
| `gloss.js` `'register'` | your point cloud: where each pattern sits in the compass | Registers is now the Energy body's shells |
| `gloss.js` `'layers'` | the torus, the auric field and the energy body | "torus" is now Toroidal field |
| `plan.js` `SIGHT` `torus`, `aura`, `ebody` `what` | old pictures | same three reasons; printed on tiers and paywall |
| `plan.js` `SIGHT` `reg` | sold at tier three | moves to four |
| `ui/avatarui.js` `AV_LAYERS` torus `nm:'Torus'` | Torus | one name, Toroidal field |
| `ui/map.js` `BMOVL.masks.tip` | as dots on the figure | dots dropped |
| `ui/map.js` `BMOVL.flow.tip` and `BMFLOW` | mildly impaired | one rung table says impaired |
| `ui/map.js` `BMOVL.pain.tip` | is not saved | false if pain is saved; engineering rules which |
| `ui/map.js` `BMOVL.heat.tip` | three sentences | becomes `tool:charge`, one |
| Brief section 5 Balance hover | the pain you painted | Balance now comes from the 54 and 54 |
| Brief section 5 readings | full sentences | two words now |
| `kb.js` `GLOSS` "Node" | There are 112. | opens on a bare 112; say 108 somatic plus 4 field anchors first |

## 3. What I need from each seat

- **Engine seat**, by the day `bmLensRead` is wired: the lean function's return, rung key plus side plus an even flag, and the even threshold. And per lens, which input sets the rung. If all four lenses read one function, all four say the same two words, and four tiles saying one thing is a lie by repetition.
- **Engine seat**, same day: whether each side's DQ exists by the same formula.
- **Build seat**, before item 5: whether painted pain is saved, so the Paint tip tells the truth.
- **UX seat**, before item 2 ships: confirm the line sits first in the rail and nowhere in the centre.
- **Art direction owner**: nothing from me. Colour carries no word.

## 4. What I hand over

- Engine seat: the gloss rows and the `SIGHT` lines, ready to paste.
- Build seat: the reading table as a map from `NERVE5[].k` and side to string.
- QA seat: every string above as the voice gate's input, and the banned Balance list from brief section 5 plus "inflammation".

## 5. Risks and what I would measure

- Four lenses, one reading. Measure: on the personas in `ui/personas.js`, count how often all four lines match. Above half, the lenses need their own inputs.
- "Blocked both" lands hard on James, level 3, defended. It is true, so it stays; its hover gives the direction out.
- Hyper-complex is hyphenated on the rail and Super complex is not. Shipped as ruled, flagged here once.

## 6. Cut first, never cut

Cut first: the per side DQ numbers on hover, and the Registers notice wording polish. Never cut: the aura line, the Energy body line, the two word table, and a hover on every symbol.

## 7. Sign-off

I have read the brief and the five answers. I will deliver items 1 to 7.


---

<!-- section: animation-vfx-director -->
# Handshake: animation and VFX director (Kai Moana)

## 1. Who I am and what I own

I own everything on the Body that moves: the lens switch, the torus current, the aura breath, the pinch and lean easing, the Masks pools, and rail feedback. Every motion carries data, uses the tokens in `shell/head.html` (`--t-micro` 120ms, `--t-element` 220, `--t-surface` 320, `--ease-out`, `--ease-in`, `--ease-land`), and draws its end state under `rbStill()` (`ui/component.js`).

## 2. What needs to be done, in build order

1. **One timing table, `BMLENS_MS` (new, `ui/map.js`).** Every canvas duration below. Test: `tests/bodylens.js` asserts each value equals a token or carries its reason; `tests/design.js` gate 12 stays green.
2. **Rail feedback, CSS.** Tiles, rows, tools: background and colour 120ms `--ease-out`. Press: `scale(.97)` for 120ms, released on `--ease-land` over 220ms, so it compresses before it lights. A locked tile does not compress: its padlock shifts 2px and back once, 120ms. Compositor only. Test: gate 12; `tests/locks.js` asserts a locked press changes no `aria-pressed`.
3. **Lens switch, `bmLensSet(k)`, three overlapped beats.** Out: old field opacity 1 to 0, 220ms `--ease-in` (the brief's 180ms ease out corrected: leaving is ease in, and 180 is no token). Camera, only when the panel count changes: two panels to one, 320ms on `cubic-bezier(.65,0,.35,1)`, from 120ms. Today `bmFrame` eases the camera by `1-Math.exp(-dt*9)`, about 690ms to settle, so this path gets a timed tween. In: from 280ms the field grows feet to crown in 600ms on `charSmooth`, each point lighting as the front passes, about 100ms apart. About 880ms in all, over my 600 ceiling on purpose: current rises that way in his model. The way out: a press mid switch retargets from the drawn value, never queues. Test: three presses inside 300ms leave one lit lens.
4. **Re-press or Escape.** Field drains crown to feet, 220ms `--ease-in`. Test: plain body within 300ms.
5. **First distortion.** Once per page open the first lens bends from clear to its real shape over 1.2s, then holds. Later switches grow straight into the real shape: a collapse replayed forty times is fatigue. Test: second press draws no clear frame.
6. **Pinch and lean when a reading changes.** Targets from `lensState(r)` and the lean function (both new, engine), eased by `CHC.Scene`'s `ease()` (`ui/chcloud.js`): `1-Math.exp(-dt*3.2)`, a 312ms time constant, 95 percent in about 940ms, light a beat behind shape. No anticipation and no overshoot on data: a backswing shows the wrong side, an overshoot a heavier rung than the reading. Test: sampled every 16ms, the lean never crosses zero wrongly and never passes its target.
7. **Torus current.** `drawRays` already scales by `sc.V`. A marker climbs feet to crown in 2.4s at full speed, slower as 1/V, floor 9.6s, and returns round the outside to the two field anchors below the feet. Turbulence is speed flicker from `charOscAt`, never lateral shake. Still: direction marks. Test: reduced motion, two shots 500ms apart identical.
8. **Aura breath.** Band widths breathe by `charOscillation(vitality)`: amplitude .004 to .086, 0.06 to 0.32 Hz, a 3.1s to 16.7s cycle that carries vitality. Each band lags the one inside by 0.08 cycle, so the breath travels out from the skin. Three offscreen images (in, mid, out) made on `compute()` only, crossfaded by phase. Test: rebuilds counted, one per `compute()`.
9. **Masks pools.** On: each pool grows from its point to its strength, 260ms `--ease-out`, strongest first, 80ms stagger. Off: together, 220ms `--ease-in`. At rest, still: a breathing state map claims change that is not there. Test: no Masks pixel changes across 2s.
10. **Tools and reading.** Tools swap in place, old out 120ms, new in 220ms, 60ms apart, no reflow. The two word reading crossfades with a 4px rise, 220ms, on the in beat. Test: interactive element count equal before and after.
11. **Reduced motion floor.** Every item draws its end state once. `bmFrame` keeps requesting frames under `bmCalm()` and only skips drawing; it stops like `avFigFrame` and restarts on change. Test: frame callbacks over 2s with `rbStill()` true, zero after first paint.

## 3. What I need

- **Technical director:** a real browser bench of `EnvFX.draw` and `CHC.Scene` in the Body well. Blocks item 3, build step 3.
- **Engine seat:** `lensState(r)` and the lean function from the 54 left and 54 right addresses, as targets. Blocks item 6, build step 3.
- **Art direction owner:** band and pool colours. Blocks items 8 and 9, build steps 4 and 7.
- **Narrative director:** the two word set, for the reading's widest line. Blocks item 10, build step 3.
- **UX director:** retarget, not queue, confirmed as the interrupt rule. Blocks item 3.

## 4. What I hand to each seat

- **Technical director, the frame budget:** 8ms main thread per frame. Lens scene at most 4ms at governor level 0 (`Scene.govern` steps down above 24ms held 30 frames). Aura at most 0.3ms. Masks at most 0.5ms, pre-drawn. Room 0ms per frame, a still. Rail compositor only.
- **QA:** the tests in section 2 and `BMLENS_MS`.
- **Visual thread:** a timed storyboard of items 3 to 9 at 1440 and 2000, with each end state.
- **Sound:** beats at 0, 120 and 280ms.

## 5. Risks and what I would measure

- The room: 9 to 13ms at step 6 in the brief's 19 December stub bench, over budget. It stays a still until a browser says otherwise.
- `CHAR_GROW_S` is 2.1s (`engine/charfield.js`); the lens uses 600ms on the same curve. Two constants, named.
- Idle frame callbacks per second in `bmFrame` under reduced motion, before and after item 11.
- Fatigue at forty: the 880ms switch pressed forty times. If it grates, the camera glide shortens first.

## 6. Cut first, never cut

Cut first: aura breath images (bands hold still), Masks stagger, padlock shift, before and after. Never cut: the reduced motion end state, retarget on interrupt, current rising feet to crown, no overshoot on data.

## 7. Sign-off

I have read the brief and the five answers. I will deliver items 1 to 11.


---

<!-- section: game-director -->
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


---

<!-- section: devops-qa -->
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

