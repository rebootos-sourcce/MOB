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
