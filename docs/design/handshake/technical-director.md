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
