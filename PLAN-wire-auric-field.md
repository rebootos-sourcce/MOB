# Plan: wire the drawn aura to auricField()

Task ref `wire-auric-field`, boards/main/modules/harmonic-unification.
Branch `harmonic-wire-auric-field-11dec`, from `c7b031e09`.

## What the code says, read 11 December

- `auricField(r)`, `atuned_src/engine/charfield.js` line 175. Takes a
  `compute()` result. Returns `{seats:[{seat,open,closed,leak}] x7, leaks,
  biofield}`. `open` is `charSeatState`'s `lit*(1-.85*sh)`, so CQ is already
  inside it through `charLit`. `biofield` is the plain mean of the seven
  `open`, 0 to 1. No caller anywhere (`core.js` line 569 says so).
- The drawn aura is `sc.aura`, an RGB triple on the `CHC.Scene`
  (`atuned_src/ui/chcloud.js`). It is set by `auraOf()` (line 815), called
  from `drawBody()` on air rebuild frames, from a brightness weighted mean of
  every splatted point's colour, pulled toward EMBER by `sc.c` (coherence).
- Two readers of `sc.aura`: `avFigAura()` in `ui/avatarui.js` (the Avatar's
  aura layer) and `chAura()` in `ui/character.js` (the Character page's room,
  held off the bar). Both set opacity from `sc.c`, coherence, not the field.
- Both pages feed the scene through `chData(r)` in `ui/character.js`.
- No test touches `sc.aura`, `.avf-aura`, `.chp-aura` or `auricField`.

## The mapping, and why it is the simplest reading of the ruling

Ruling, 22 October: "how it shows outward is the auric field, driven by how
open or closed each chakra is".

- Colour: the seven seat colours (`SEATC`, the torus's own) weighted by each
  seat's `open`. The seats that are open are the colours it gives off.
- Strength: `biofield`, the one number the function already names as the
  field's total. Replaces coherence as the opacity driver.
- Kept from the old code, as presentation only: the spread restore
  (`AURA_SAT`), the brightness normalise, the 1.4 s ease, the breath on the
  torus phase, the opening growth (`sc.og`).
- Dropped: the saboteur grey and the mask's pose no longer move the aura.
  Neither is "how open or closed each chakra is".

## Steps

- [x] 1. Read auricField, auraOf, both readers, chData. Confirm line numbers.
- [x] 2. Write this plan.
- [ ] 3. `chData(r)`: add `auric`, `auricField(r)` for a read profile, null
       for unread.
- [ ] 4. `Scene.feed`: take `d.auric`, set `auraT` and a `bioT` target from
       it through a rewritten `auraOf(sc,af)`. Seed `aura`/`bio` on first set.
- [ ] 5. `drawBody`: remove the `ar/ag/ab/aw` sums and the `auraOf` call. The
       air splat itself stays.
- [ ] 6. `ease` and `snap`: ease and snap `bio` with the colour.
- [ ] 7. `avFigAura` and `chAura`: strength from `sc.bio*sc.og`, not `sc.c`.
       Update both comments that cite the old blend.
- [ ] 8. `core.js` line 569: the "read by nothing" clause is now false. Say
       who reads it.
- [ ] 9. Build: `BUILD-engine.sh`, `BUILD.sh`.
- [ ] 10. Gates: engine, insightread, functional, collide, design,
       insightrail, monitor, funnel, boot, avatar tests. Record counts.
- [ ] 11. Coverage: auricField executed under tests/engine.js?
- [ ] 12. Check whether Agent 2's test landed. Flag the gap if not.
- [ ] 13. Commit, push, do not merge.
