# Plan: the torus and auric field, on Lance's physics

Branch `torus-aura-physics-11dec`, from `ac49c066c` (origin/main, 11 December).
Spec: the systems director's `torus-aura-physics.md`, 11 December.

`harmonic-wire-auric-field-11dec` (`688232f3f`) is not on main at branch time.
`auricField`'s shape on main is the one that branch reads (`seats[k].open`,
`biofield`), so this branches from main and keeps both unchanged. The two
branches touch the same export list in `engine/charfield.js`; this one adds
its names in a separate `Object.assign` so the merge does not conflict there.

## Engine, `atuned_src/engine/charfield.js`

- [x] `CHAR_SEAT_Y`, `CHAR_POLE_FEET`, `CHAR_POLE_CROWN`, the `TORUS_*` constants
- [x] `torusIntensity`, `torusShapeAt`, `torusRadiusAt`, `torusField(means, igs, out)`
      (`igs[k]` null reads as 0, not 1)
- [x] `charOscAt(o, y, phase, az, turb)`: crest travels crown-ward (direction
      fix, a visible change), optional helix and turbulence jitter; the
      three-argument call is today's shape with the direction fixed
- [x] `auricField(r).aura`, additive: `level`, `dominant`, `share`, `weights`,
      `reach`, `top0`. `biofield` and `seats` unchanged
- [x] `AURA_*` constants and `auraAt(a, delta, y)`, compactly supported
- [x] `chordOf(r)` holding only `torus` and `aura`; amplitude and tone are
      the chord-of-function task's
- [x] exports, in their own block
- [x] `charSeatState` NOT touched (its `igs` null reads as 1, the comment says
      the opposite; reported as a separate finding)

## Renderer, `atuned_src/ui/chcloud.js` (and one line in `ui/avatarui.js`)

- [x] `SEATGY` retired for `CHAR_SEAT_Y`; `SEATY` and `SEATYS` each get a
      comment saying they are not the torus height
- [x] `seatState` also keeps `ss.tor = torusField(...)`
- [x] `buildH`: `H.m` from `torusRadiusAt` times `charOscAt(..., turb)`;
      `px/pz` from `tor.pull`; `H.v = tor.V`; `H.cl` interpolated from `tor.tl`
- [x] `drawSeatRings`: `st.stut` to `tor.tl`
- [x] `evalM`: meridian azimuth into `charOscAt` (the helix)
- [x] `avatarui.js` reads `CHAR_SEAT_Y` in place of `CHC.SEATGY`

## Gates, `tests/engine.js`

- [x] G is 1 when every seat is open and falls strictly as one seat closes
- [x] a second closed seat lowers G further (a running minimum would fail)
- [x] shape is 1 at every seat for an evenly loaded chain
- [x] turb 0 for a clear chain; alternating above even at the same mean
- [x] auraAt exactly 0 at and beyond AURA_R
- [x] aura.level between biofield and max(open), every roster person
- [x] charOscAt crest moves toward negative y as phase grows
- [x] charOscAt three arguments equals five with az 0 and turb 0
- [x] igs null reads as 0 in torusField

## Verify

- [x] BUILD-engine.sh, BUILD.sh
- [ ] node tests/engine.js, insightread, functional, collide, design, monitor
- [ ] coverage unexecuted list for charfield.js
- [x] roster2.js re-run against the new functions, numbers match the spec
- [ ] shots at 1600 and 390, looked at
- [ ] commit, push, do not merge

## Measured, 11 December

- `tools/equiv.py` against main's `source.html`: bodies changed `CHC`,
  `auricField`, `avFigFit`, `charOscAt`, and nothing else; `charSeatState`
  is byte for byte what it was.
- roster re-run through `chordOf` and `auricField`: every G, V, turb, reach,
  shape, biofield, level, dominant and share matches the spec's tables to two
  places, with two notes. Rosa reads `unread` (no charge entered) so
  `chordOf` is null for her, as the aura wire already treats unread. Tomas's
  dominant is Root, share 1, not "none": his root's open is 7.4e-6, above
  zero, and the spec's own code gives Root; its table said none.
