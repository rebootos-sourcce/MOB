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
