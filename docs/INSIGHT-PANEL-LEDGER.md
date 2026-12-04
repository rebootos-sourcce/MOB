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

## Slice A: five lateral registers, the inversion, the idle wave, the hook

```text
Revision / date / commit:        4 December 2026, branch insight-v2-panel off main 1b4e768a
Owner requirement IDs:           R07, R08, R09 (stable controls), R10 (audited), R13, R26, R31, R34 (reduced motion, keyboard)
                                 tests the brief names: T01, T07, T08, T09 (in part), T21, T22 (in part), T30 (hook only), T34 (in part)
Actual files and symbols:        atuned_src/engine/insight.js  INS_HEAD, INS_REG, INS_REG_NAME, INS_MAX (five), insInversion,
                                   insInvPattern, insInvFet, insInvAddr, insInvGap, INS_INV_BAN, insParas (wraps insParas4)
                                 atuned_src/engine/export.js   INS_REG_NAME, INS_INV_BAN exported
                                 atuned_src/engine/data/gloss.js  'the inversion', 'insight wave'
                                 atuned_src/ui/insightui.js    INS_SUB, INS_SUBS, INS_FLAT, INS_FKEY, insNoneHtml (the wave),
                                   insSecHtml, insPagesHtml, insPaginate, insTrack, insPage, insGo, insLat, insRefit, insFollow,
                                   insPagerHtml, insPagerPaint (pips), the keydown and swipe handlers (now insLat)
                                 atuned_src/shell/head.html    #insight .ins-rd / .ins-pgs / .ins-pg lateral rules, .ins-sp pips,
                                   .ins-wave, #inspath container query for the pager
                                 atuned_src/ui/summarypanel.js the Summary's reading skips the inversion, as it skips the mechanic
                                 tests/insightread.js, tests/insightrail.js, tests/floors.json
Baseline behaviour, reproduced:  on main 1b4e768a, source.html as committed: tests/insightrail.js 44 passed, 0 failed; tests/insightread.js
                                 332 passed, 0 failed; tests/engine.js 8651 passed, 0 failed. The panel is one vertical scroll of four registers
                                 (#insrd overflow-y:auto, insPage scrolls to a register), idle text is "Nothing selected."
                                 (insNoneHtml), and the pager draws four rings.
Decision and rationale:          see DECISIONS.md, "The Insight panel pages sideways ...", which records the three overrides once.
Files changed / boundaries:      the engine half is pure (no host); the screen half is only insightui.js and its CSS. stksay.js, storyui.js
                                 and sound.js are not touched. The voice reads out.pages through insPagesOf, so it now has five pages to read
                                 and says "That is all it holds" after the fifth: no voice code changed, and the later voice slice should
                                 decide whether the inversion is spoken.
Tests run:                       exact commands under Results.
Results:                         see below.
Evidence:                        screenshots listed in the report, taken with tools of the scratchpad against the built source.html.
Open defects and severity:       see below.
Unapproved design decisions:     see below, "Team's picks".
Next executable action:          slice B (explore, back, mark for release, transfer).
Rollback or feature-flag path:   revert the commit. No flag: the engine's fifth register is additive and the screen half is one file.
```

### Team's picks, open to the owner's correction

- The fifth register is named "The inversion", beside "The behaviour" and "The mechanic". The brief says Inversion/Reclamation.
- Its word ceiling is 90, the longest, because a saboteur card's own sentence and a hyper complex card's inverse definition are quoted whole.
- A register that does not fit continues on a next screen of the same register, split only at a clause (the engine's own unit), and at a word only if a single clause is taller than the whole screen. The pager shows a pip a screen under the register's ring.
- Under 316 pixels of rail the two arrows take a row of their own under the five rings (five 44 pixel targets and two arrows need 316, and the rail is 268 at 1600). The 44 pixel floor holds; the one-line pager of 30 November is kept wherever it fits (390).
- With the safety check on, the inversion names the opposite and says nothing about a release.
- The hook's first call after a load is the first idle or first selection; the Journal does not call it.

### What was audited under R10 and not moved

Percentages sit on the identity line of each kind and on the clause that names what the figure is of. Nothing was moved off a page. Candidates a later pass could move: How it works, "It runs on X held at a, Y held at b" (a list of three charges), and a child emotion's "Its heaviest addresses are" (a list of three weights).

### Open defects

- `tests/stksay.js` is red on main itself: 2 passed, 4 failed, K1 cannot find `#stksay`. Checked against the committed build before this change with `ATUNED_FILE`; the same four fail by the same names. Not touched, not caused here.
- A register that continues leaves the lower part of its first screen empty when the next clause is long (seen on 390 with "Tomas, Dysregulation"). Splitting at a sentence inside a clause would use the room; held back because the clause is the unit the voice and the tests count.
- 1280 by 720 continues the inversion on 22 of 302 pattern readings, 390 by 844 on 1 and 1600 by 1000 on none (read off the build with a probe over every pattern of every example profile).

## Slice B: explore a part, go back, mark for release (R17 to R20)

```text
Revision / date / commit:        4 December 2026, branch insight-v2-panel, on slice A rebased onto main afa54466
Owner requirement IDs:           R17, R18, R19, R20, and R05 in part (the registered children, one step down, each reachable)
                                 tests the brief names: T12, T13, T14, T15, T16 (in part: Imprints is the existing flow)
Actual files and symbols:        atuned_src/engine/insight.js  insKids, insMarkKey, insMarkSel, insMarkLive, insightReleaseSet
                                 atuned_src/engine/export.js   the five names exported
                                 atuned_src/engine/data/gloss.js  'parts', 'mark for release'
                                 atuned_src/ui/insightui.js    INS_MARK, insMarkedSels, insReleasePlan, insMarkToggle, INS_HIST,
                                   insFocusSel, insExplore, insBack, insBackHtml, insRelOpen (now plan aware)
                                 atuned_src/ui/inforail.js     irMarkHtml, irPartsHtml, irPartsHd, IR_PP, irFootHtml (plan, count, clear),
                                   the delegated presses (a rung now explores)
                                 atuned_src/shell/head.html    .ich-mk, .ich-parts, .ich-pp, .ins-bk, .ir-n, .ir-clr
                                 tests/insightread.js (IN11), tests/insightrail.js (PARTS, MARK, EXPLORE, BACK, RELEASE)
Baseline behaviour, reproduced:  on slice A (before this slice): a rung of the Chain refocuses the reading but nothing remembers where it
                                 came from; there is no list of a pattern's parts; Release hands Imprints the focused subject's addresses
                                 only. Against slice A's build the new gate checks fail by name (see Results).
Decision and rationale:          DECISIONS.md, "The Insight panel: explore a part, go back, mark for release".
Files changed / boundaries:      the marked set is a plain object in insightui.js, in memory, never in the record or the browser store. It is
                                 resolved by the engine's own resolver, insightRelease, once per marked thing, and unioned by address.
                                 storyui.js, stksay.js and sound.js are not touched. Marking never reaches insFollow, so insHarmFollow is
                                 not told; a rung or part press goes through railInsight, so it is.
Open defects and severity:       see below.
Unapproved design decisions:     see DECISIONS.md, the team's picks under this slice.
Next executable action:          the voice slice (R14, R15), and the art slice (R27, R29, R30).
Rollback or feature-flag path:   revert the slice B commit; slice A stands alone.
```

### Open defects

- At 1600 the rail is 268 wide, so a row of the Chain or the Parts has about 90 pixels for its name beside the kind word and the 44 pixel mark, and "Micromanager + Hyper-Achiever" wraps to two lines. The art slice's wider-than-rail panel (R29) is the fix; nothing is cut.
- The brief's "every descendant" is reached one step at a time by exploring. A compact hierarchy map showing the whole tree at once, its lateral list continuation and the capacity evidence for the largest real graph (T09) are not built.
- A marked set is lost on a reload, by design (page memory). The brief leaves basket persistence open.

## Results, slices A and B (read off the runs, 4 December)

Environment: this box, shared; browser gates through `tools/gate-lock.sh`, one call a gate, against snapshots of the built `source.html` (`ATUNED_FILE`, `INSIGHT_HTML`, `INSHARM_HTML`). Each count is the gate's own.

| Gate | Baseline on main 1b4e768a | Slice A (merged ac7630e6) | Slice B (on A) |
|---|---|---|---|
| `node tests/insightread.js` | 332 passed, 0 failed | 357 passed, 0 failed | 368 passed, 0 failed |
| `node tests/insightrail.js` | 44 passed, 0 failed | 57 passed, 0 failed | 74 passed, 0 failed |
| `node tests/engine.js` | 8651 passed, 0 failed | 8651 passed, 0 failed | 8652 passed, 0 failed, 0 expected red |
| `node tests/evidence.js` | | 385 passed, 0 failed | 385 passed, 0 failed |
| `node tests/srcline.js`, `srclinepage.js` | | 161, 25 passed | 161, 25 passed |
| `tests/insharm.js` (the sound seat's gate, which reads the hook) | | 33 passed, 0 failed | 33 passed, 0 failed |
| `tests/nocaption.js` | | 36 passed, 0 failed | 36 passed, 0 failed |
| `tests/collide.js` | | 972 passed, 0 failed | 972 passed, 0 failed |
| `tests/design.js` | | 215 passed, 0 failed | 215 passed, 0 failed |
| `tests/pct.js` | | 486 passed, 0 failed | 486 passed, 0 failed |
| `tests/boot.js` | | 29 passed, 0 failed | 29 passed, 0 failed (one run read 28 and 1 on the held arrival timing check, 29 and 0 on the rerun) |
| `tests/funnel.js` | | 298 passed, 0 failed | 298 passed, 0 failed |
| `tools/monitor.js` | | all surfaces render | all surfaces render |
| `tests/functional.js` | | 3358 passed, 0 failed (main afa54466 plus A); 3345 passed, 0 failed (bd0b0f64 plus A) | 3345 passed, 0 failed |
| `tests/protocol.js` alone, `--disable-gpu --disable-dev-shm-usage` | | 18 passed, 0 failed, three runs | same |
| `check.py --objections` | | exit 0 | exit 0 |

Notes the numbers do not say:
- `tests/functional.js` runs `tests/protocol.js` in its own page, and on this shared box that page crashes ("Target crashed", protocol.js:75) from about 19:00 UTC on, on every build tried, main's own 1b4e768a included, though it passed in the 17:00 to 18:30 runs. The 3345 lines are functional with that one gate wrapped so its crash is logged and the run goes on (13 checks fewer than 3358); the protocol gate was then run alone with the GPU flags above and passes 18 of 18. Neither file in the repository was changed.
- `tests/stksay.js` is red on main itself (2 passed, 4 failed) and was not touched.
- Known bad builds. Slice A: against main's build `insightrail.js` reads 20 passed and 9 failed before throwing on a symbol main lacks, and `insightread.js` fails five checks and throws. Slice B: against slice A's build the gate throws on `insKids`, and nineteen mutants of the screen half were each caught by name (`MUTANTS=1 node tests/insightrail.js`); two engines with the address dedupe and the parts list broken fail IN11 by name.
