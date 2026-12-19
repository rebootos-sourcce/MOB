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
