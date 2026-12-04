# Insight Panel ledger

One block per slice of the owner's 4 December Insight Panel brief, in the
brief's section 11 format. A slice appends its own block and leaves the
others alone.

## Slice C: the selection harmonic (R21 to R25)

```text
Revision / date / commit:
  4 December 2026, branch insight-v2-harmonic, from main 1b4e768a. The merged
  commit is named in the handoff that closed the slice.

Owner requirement IDs:
  R21 no focus: a subtle ambient hum for the active field.
  R22 a fetter plays its registered tone; a parent plays the registered
      composite of its constituent architecture.
  R23 reuse the existing Sonic Harmonizer, no invented frequency or
      aggregation formula.
  R24 selection dependent, not page dependent; clearing focus restores the
      field hum.
  R25 fade down under speech to speech, restore the current scope smoothly.

Actual files and symbols reviewed:
  engine/sonification.js (sonifyRegister, sonifyGroup, sonifyPatternIds,
  sonifyBand), engine/data/practice.js (releaseRegister, seatHz, FLOWSEAT,
  PMBANDS, FIELDHZ, REGISTER_LO and REGISTER_HI), engine/insight.js (leaves,
  insFind, INS_LIST), engine/compute.js (r.seats, weight), ui/sound.js (BED_AC,
  bedOn, bedTo, bedOff, bedVolume, sfxWhy, sfxCtx, sfxNapLater, sfxOnPress,
  sndOut and SND_DUCK, sonifyMode, sonifyFitting and its cap of eight),
  ui/release.js (relAudioVolume, relRegisterMode), docs/ATUNED_SONIFICATION_QUEUE.md,
  tests/sound.js, tests/sonification-contract.js, tests/sonification-interaction.js.

Baseline behavior and reproduction:
  The Sonic Harmonizer on main is a press and hover layer (sonifyPoint,
  sonifyFitting) and the Release bed. Nothing sustained follows a selection:
  node -e "require('./engine.js').sonifyScope" is undefined on main, and
  insHarmFollow is undefined in main's source.html. tests/insharm.js fails its
  first check by name against main's build.

Decision and rationale:
  One pure resolver, sonifyScope(sel, r, mode), in the engine, and one player,
  ui/insharm.js, on the shared BED_AC through sndOut. The resolver reads only
  registered tones, so R23 holds by construction.

  Rules as built:
    address, and an imprint (which sits at one)  its own releaseRegister tone
    point (seat)                                 its seat anchor (FLOWSEAT)
    saboteur, complex, hyper complex, super complex, child emotion
                                                 the distinct register tones
                                                 of its canonical leaves; if
                                                 more than eight, the distinct
                                                 seat anchors of those leaves
                                                 (seven at most). Never a mean.
    no selection                                 the seat anchors of the seats
                                                 holding charge (r.seats
                                                 weight above zero); unread or
                                                 empty is silence
    a kind with no leaves (law, mask, domain,    the field scope, and why says
    archetype, core, compass, balance, gates,    so; no tone is guessed
    pole), or a pattern not in the reading
    an address with no registered tone           contributes nothing

  Player: one voice per carrier, INSH_LEVEL 0.02 in total split across the
  voices, sine, born at zero and moved only by setTargetAtTime. A scope change
  keeps a voice whose tone is in both scopes and glides its level, retires the
  rest on the same curve and stops each oscillator after eight time
  constants. The same key touches nothing. Duck: to a quarter on a fast
  curve; restore on a slow one, after re-reading the latest focus.

Files changed / integration boundaries:
  new   atuned_src/ui/insharm.js (MANIFEST, after ui/sound.js)
  edit  atuned_src/engine/sonification.js (sonifyScope and helpers)
  edit  atuned_src/engine/export.js (two exports)
  edit  atuned_src/ui/sound.js: the two idle naps leave a live hum alone,
        sfxOnPress wakes it inside the press, bedVolume reaches its gain.
  new   tests/sonification-scope.js, tests/insharm.js; tests/engine.js runs
        the first.
  Entry points for the panel: insHarmFollow(sel, r) on a focus change only,
  insHarmDuck(on) around speech, insHarmState(), and insHarmStop(). The panel
  passes the selection it already holds ({kind, nm} or {kind:'addr', i}) and
  the reading. Call insHarmFollow(null, r) again if the reading itself
  changes while nothing is selected: the hum is resolved when called.

Tests run (exact commands, fixture, environment):
  see the handoff for the counts read off each run.
    node tests/sonification-scope.js ; node tests/engine.js
    tools/gate-lock.sh node tests/insharm.js   (real Chromium, real
      AudioContext, analyser tapped on the output stage, persona Lance 15)
    the CLAUDE.md list, tests/sound.js, tests/sonification-contract.js,
    tests/sonification-interaction.js, tools/hostfree.py

Results (pass/fail/blocked/not-run, denominator):
  Each new check failed first on main. insharm.js was also run against a
  mutant that sets a gain in one step: its CLICKS check fails by name.
  Physical listening QA: not-run. It cannot be done here.

Evidence (screenshots, recordings, logs without private data):
  tests/insharm.js reads rms, peak and the largest sample to sample step off
  the real output stage. Field hum rms 0.0053, peak 0.0193 under 0.02; a duck
  takes rms from 0.0141 to 0.0035 and restores it.

Open defects and severity:
  Low: the level (0.02), the fade (0.35 s time constant), the duck (a quarter,
  80 ms down, 600 ms back) are first values for the sound seat to tune by ear.
  Low: the panel builder owns the call sites; until it calls insHarmFollow
  nothing sounds in the shipped app.

Unapproved design decisions / assumptions (the team's picks, owner's word needed):
  1. Over eight distinct tones, a parent plays its seats' anchors.
  2. Field hum is the seats with any charge (weight above zero), one voice each.
  3. A law, mask, domain and the like keep the field hum rather than silence.
  4. An imprint (atom) plays its address, and a child emotion plays its
     addresses, as a parent.
  5. It follows the existing interface sound switch and Quiet; no new saved
     profile field (a schema change is the systems seat's).
  6. The four field anchors carry registered tones since 4 December
     (FIELDHZ), so an address 109 to 112 selected plays its own tone; the
     brief's "unassigned contribute nothing" is honoured as "nothing without
     a registered tone". A parent made of anchors plays them. A seat anchor
     never includes them.
  7. It stays silent while any release bed is sounding, not only in a run.

Next executable action / dependency:
  Panel builder: call insHarmFollow on focus changes, insHarmDuck around
  Source speech, and surface insHarmState().audio ('playing', 'waiting' for a
  press, 'silent') for a truthful audio ready state. Sound seat: listen and
  tune the three values above.

Rollback or feature-flag path:
  Nothing calls insHarmFollow until the panel does, so removing the call
  removes the sound. Deleting ui/insharm.js and its MANIFEST line, and the
  four small hooks in ui/sound.js, removes the module.
```
