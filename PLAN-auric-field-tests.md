PLAN: auric field tests, harmonic-unification task wire-auric-field

Seat: Agent 2 of 3, independent verifier. Test files only. chcloud.js and
charfield.js belong to Agent 1 (branch harmonic-wire-auric-field-11dec).

1. [x] Read auricField() in atuned_src/engine/charfield.js: inputs, output shape.
2. [x] Read the aura in atuned_src/ui/chcloud.js (auraOf, sc.auraT, sc.aura) and
       its two readers, avFigAura (ui/avatarui.js) and chAura (ui/character.js).
3. [x] Confirm the "before": core.js says auricField has no caller; grep it.
4. [x] Check Agent 1's branch for commits (git fetch, git log).
5. [x] Part A, headless (tests/auricfield.js): auricField is the ground truth.
       Two roster people far apart (Rosa cleared, Gordon collapsed) plus two
       built states (all seats light, one seat heavy). Assert the output shape,
       0..1 ranges, biofield is the mean of open, the heavy seat reads more
       closed than the rest, and the two people read differently.
6. [x] Part B, static regression: auricField has a real caller in atuned_src/ui
       (comments and strings stripped), and nothing in ui writes the aura's
       target (auraT) from anything but a function that reads auricField.
7. [x] Part C, real Chromium, the Avatar's drawn aura: open the Avatar, switch
       the aura layer on, load each person, read the scene's aura colour and
       the .avf-aura element's painted --aura and opacity. Then the causal
       check: replace auricField's answer in the page and redraw; if the drawn
       aura does not move, it is not driven by auricField.
7b. [x] (Coordinator, from Agent 3's audit) The Character page's room light,
        chAura in ui/character.js, reads the same sc.aura. Assert it moves with
        auricField too, on the same two people, rather than assume it.
7c. [x] (Coordinator) The torus rings take each seat's openness from
        charSeatState fed seatField's means and igs (chData), not from
        auricField's r.seats. Measure whether the two agree seat by seat on the
        same people. Report it, do not gate on it: a separate, known gap.
8. [x] Prove the gate catches the bug: run it on the current main build (no
       wiring) and record which checks go red. Those reds are the before.
9. [x] Register the gate: tests/README.md and .github/workflows/deploy.yml.
10. [x] Run node tests/engine.js and the new gate, three runs for flake.
11. [x] Agent 1's wiring at 688232f3f, merged in a scratch branch, built, run: 53 passed, 0 failed, three runs.
12. [x] Commit on harmonic-wire-auric-field-tests-11dec and push. Do not merge.

Results, 11 December, main at ac49c066:
- tests/auricfield.js: 33 passed, 14 failed, identical on three runs. The 14 are
  the wiring (AS1, AS2; AV4 to AV6 and AC4 to AC6 at 1600 and 390).
- On a scratch build with auraOf reading auricField (never committed): 45
  passed, the 2 source checks red only because the simulation was not in the
  tree. AV and AC paint checks all green.
- AK, the method's known good case, green on both builds.
- AT, torus against auricField: no gap on Rosa or Gordon (largest 0.000).
- node tests/engine.js: 9372 passed, 0 failed.
- Separate finding: under reduced motion the Character room light can keep the
  previous person's colour (Gordon painted 234,195,114, Rosa's). Repro in the
  report.

Second pass, after the wiring landed (688232f3f):
- Two of my own heuristics failed a correct build. AS2 demanded the aura
  writer call auricField itself; the wiring calls it once in chData and feeds
  the result. Now: one aura writer, and the paint checks prove what drives it.
  AK forced coherence to nought, assuming coherence drives the aura; the
  wiring retires that. Now: forced unread, which paints nothing on both builds.
- Added AV8/AC8, nothing else decides: Gordon with Rosa's field paints as Rosa.
  First version compared raw opacity and read Vitality's breath as a rival;
  Vitality is divided out, by its ruled formula.
- Main: 36 passed, 17 failed. Merged: 53 passed, 0 failed, three runs.
  Engine 9372 passed, 0 failed on the merge.
- The reduced motion stale colour is gone on the merged build.
