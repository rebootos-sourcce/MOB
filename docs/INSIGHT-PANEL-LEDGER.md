# Insight Panel ledger

One block per slice of the owner's 4 December Insight Panel brief, in the
brief's section 11 format. A slice appends its own block and leaves the
others alone.

## Where it stands, 5 December

All five build slices are merged to main: A, the five registers, the
inversion and the idle wave (ac7630e6); B, explore, back and mark for release
(4f811325); C, the selection harmonic (afa54466); E, the trim variants and the
field echo (78cd1859); D, the voice (910ab15b). Each slice's own "Next
executable action" line below is what was next on the day it was written and
is kept as written; none of them is open now. What is still open is the open
defects each block names, and the follow up at the foot of this file.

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
Decision and rationale:          see DECISIONS.md, "The Insight panel pages sideways ...", which records the three 4 December overrides once, plus the
                                 13 December additions: the registers pour down each screen as a cascade (R07's "five dedicated lateral pages" is
                                 overridden; the first screen shows three), and the Chain climbs the heaviest pattern on the line, not the first by
                                 name. Shipped in PR #330 (merge b4b314a4e); tests/insightrail.js CASCADE, LATERAL, NOSCROLL and CHAIN hold them and
                                 fail on the pre-13-December build by name.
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

## Slice D: voice (R14, R15)

```text
Revision / date / commit:
  4 December 2026, branch insight-v2-voice, from main 4f811325 (rebased onto
  e54a9195 before merge). The merged commit is named in the handoff that
  closed the slice.

Owner requirement IDs:
  R14 an upper right SOURCE control starts contextual speech to speech on
      demand; no unsolicited speech.
  R15 clearly indicate active voice; use the selected architecture and its
      underlying records, not just the rendered text.

Actual files and symbols reviewed:
  ui/insightui.js (railInsight, insightAudioSlot, insFollow, the #insaudio
  slot comment naming an unmerged branch, 50c53a04, that does not exist in
  this repository's history or on any remote), ui/inforail.js (the .sum-hello
  click delegate, fieldSayIsRailButton's dispatch), ui/stksay.js in full (the
  well's dead STACK_TAB path, and "THE FIELD'S TALK", 1 December:
  fieldSayPress, fieldSayGo, fieldSayHeard, fieldSayHelloPaint, stkSaySpeak,
  stkSayCut, stkSayListen, stkSayCanHear), ui/sumtalk.js in full (the
  Summary's own sibling talk button, sum-talk, and its data-talk CSS states),
  ui/insharm.js in full (insHarmFollow, insHarmDuck, insHarmState,
  insHarmStop), shell/body.html (#sumhello's placement, #insaudio's comment),
  shell/head.html (#sumhello's CSS, .sum-talk's data-talk states and the
  sumTalkPulse keyframe), ui/ui.js (grepped for stksay/talk wiring; the real
  pattern lives in ui/stksay.js and ui/sumtalk.js, not ui.js).

Baseline behavior and reproduction:
  The upper right control the brief asks for already exists and already
  speaks: #sumhello, at the Insight panel's top right (shell/body.html,
  shell/head.html "position:absolute;top:4px;right:6px"), wired since 1
  December ("THE FIELD'S TALK" in ui/stksay.js) through
  ui/inforail.js's click delegate: on every tab but Story, a press calls
  fieldSayPress(), which speaks the panel's own current reading through
  stSrcSpeak (the existing TTS route, authVoice / v1/voice/synthesize)
  and then listens through stkSayListen, the same closed set recogniser
  stksay.js already runs elsewhere (stop, release, more, back, again). This
  was confirmed live, not assumed: against this repository's own build, a
  real press (Playwright's own pointer click, not a script dispatched one)
  on #sumhello with a committed own-profile story reached
  STK_SAY.phase 'speak' then 'listen', spoke through the routed voice
  endpoint, and the panel's own harmonic (insHarmFollow) picked up the
  selection's real tones. A separate, reserved slot, #insaudio, sits beside
  it, empty (shell/head.html, ".ins-audio:empty{display:none}"); its own
  comment in insightui.js names an "unmerged branch (50c53a04)" that would
  fill it with a second button reading one paragraph. That branch is not in
  this repository, not on origin, and not reachable by any ref: building a
  second talk button into that slot, beside a first one that already does
  the same job at the same corner of the same panel, would be two controls
  for one act, the defect the project's own "one word per concept" and
  "UNPACK EVERY SYMBOL" rulings name. Two real gaps were confirmed missing
  before this slice: insHarmDuck (added 4 December, slice C) had no caller
  anywhere in ui/stksay.js, so the selection hum never ducked for this
  button's speech; and #sumhello's own data-fsay attribute (set by
  fieldSayHelloPaint on every paint) had no CSS reading it, so the button
  gave no visible sign of speaking or listening, unlike its sibling on the
  Summary (.sum-talk[data-talk=...], which does).

Decision and rationale:
  The team's pick, named once: do not build a second talk button. #sumhello
  already is the Insight panel's upper right SOURCE control, already starts
  real speech to speech on demand with no unsolicited speech, already uses
  the existing TTS route and the existing closed set recogniser, and already
  reads the selected architecture's own reading (fieldSayPages, the same
  pages insPage walks) rather than a separate composed answer. Building a
  second, different button in the #insaudio slot the old comment reserved
  would duplicate that control for no real gain, and the branch that comment
  names does not exist to integrate. The honest, additive work left by R14
  and R15 is wiring the two pieces that did not exist when #sumhello was
  built: the selection harmonic's duck (slice C, 4 December, after this
  button) and a visible busy state (R15's own words, "clearly indicate
  active voice"), both reused from code already in the product rather than
  invented. No new LLM integration, no free form conversation: the closed
  set in stkSayHeard/fieldSayHeard is untouched, and the Source AI
  Companion model seam is left to the agent building it.

Files changed / integration boundaries:
  edit  atuned_src/ui/stksay.js: insHarmDuck(true) at the top of
        stkSaySpeak, the one function every line this button says passes
        through (the well's dead path and the Field's talk alike), and
        insHarmDuck(false) in stkSayCut, the one function every stop,
        press, error or pattern-left-the-reading passes through. insHarmDuck
        re-reads the latest focus on the way back up, so a selection that
        changed mid conversation is the one that returns, per insharm.js's
        own contract.
  edit  atuned_src/shell/head.html: #sumhello[data-fsay=speak/listen] CSS,
        copied from .sum-talk's own two states (the Summary's sibling
        button) rather than invented: speaking lights the outer ring,
        listening pulses it and lights the dot, the same sumTalkPulse
        keyframe, srcc in place of accent because this ring already wears
        Source AI's own colour at rest. Quiet and reduced motion both stop
        the new pulse, the same guard the existing breathing ring already
        has.
  No file in atuned_src/ui/insightui.js changed: the #insaudio slot stays
  empty, correctly, since nothing real fills it. No file in ui.js, sound.js
  or storyui.js changed; srcAskStepsAside, srcPeerStance and every
  sourceai-* branch were not touched.
  The visual mark for Source AI's own composed words (the 15 November
  ruling) needed no change: the reading this button speaks is the same
  ins-p.src-ai markup railInsight already draws with srcMark() beside it
  (ui/insightui.js, insParaHtml and insSecHtml), on screen whether or not
  the button is pressed, so the spoken content already carries the mark.
  Whether the button's own busy state additionally needed the mark is
  judgement: it does not, because the ring is a control indicating a voice
  state, a format itself (like a hover ring or a pressed state), not a
  further piece of composed text that could be mistaken for the person's
  own words, so the existing stand-alone icon-plus-colour convention is not
  what applies to it.

Tests run (exact commands, fixture, environment):
  this box, shared with another agent's own worktree running its own gates
  at the same time (tools/gate-status.sh showed a second session's
  tests/functional.js holding the other slot throughout this run).
    ./atuned_src/BUILD-engine.sh ; ./atuned_src/BUILD.sh
    node tests/engine.js ; node tests/insightread.js
    tools/gate-lock.sh (NODE_PATH=/opt/node22/lib/node_modules), one call a
      gate: tests/insharm.js, tests/insightrail.js, tests/nocaption.js,
      tests/collide.js, tests/design.js, tools/monitor.js, tests/funnel.js,
      tests/boot.js (five times against two builds, see below),
      tests/sound.js, tests/stksay.js, and a small local runner that calls
      protocolGate directly with --disable-gpu --disable-dev-shm-usage in
      place of a full tests/functional.js (its protocol section crashes,
      "Target crashed", on this shared box on every build tried, this one
      included, the same pre-existing flake tests/README.md and this
      ledger's own slice A/B block record; confirmed again here, not caused
      here).
    python3 .claude/skills/atuned-voice/check.py --objections

Results (pass/fail/blocked/not-run, denominator):
  node tests/engine.js                 8652 passed, 0 failed, 0 expected red
  node tests/insightread.js            368 passed, 0 failed
  tests/insharm.js                     33 passed, 0 failed
  tests/insightrail.js                 74 passed, 0 failed
  tests/nocaption.js                   38 passed, 0 failed
  tests/collide.js                     972 passed, 0 failed
  tests/design.js                      216 passed, 0 failed
  tools/monitor.js                     all surfaces render
  tests/funnel.js                      298 passed, 0 failed
  tests/boot.js, on this branch before rebasing onto e54a9195
                                        28 passed, 1 failed, five runs in a
                                        row, the same named check each time
                                        ("raw, the navigation at 1600, the
                                        tab for 17"); traced to a real,
                                        already fixed bug upstream, not this
                                        slice: e54a9195 changes exactly that
                                        check (tests/boot.js, Reflect/17
                                        folds onto Story/0, and the check
                                        compared the raw tab number instead
                                        of the folded one). Re-run after the
                                        rebase, below.
  tests/sound.js                       143 passed, 0 failed
  tests/stksay.js                      2 passed, 4 failed, K1 cannot find
                                        #stksay; red on main itself, dated
                                        and named in CLAUDE.md, not touched
                                        here (the well this gate measures
                                        was cut 30 November; the button this
                                        slice actually extends is #sumhello,
                                        tests/stksay.js does not reach it)
  tests/functional.js                  crashes in its protocol.js section,
                                        the documented pre-existing flake;
                                        substituted below
  protocol.js alone, --disable-gpu
   --disable-dev-shm-usage             18 passed, 0 failed, two runs
  check.py --objections                15 findings, 0 at a severity that
                                        stops a build, exit 0

  After rebasing onto origin/main e54a9195 (which includes the boot.js fix
  above) and rebuilding: tests/boot.js 29 passed, 0 failed. Every other gate
  above was re-read off the rebased build and the counts did not move.

Evidence (screenshots, recordings, logs without private data):
  A plain Playwright script (own profile, loadP(0), a committed real story,
  never a worked example, since a worked example refuses this button by
  ruling), the voice route answered with a short real WAV and a stand-in
  SpeechRecognition, at 1600x1000 and 390x844: idle (nothing selected, the
  wave), rest (a selection made, the ring idle), speaking (STK_SAY.phase
  'speak', data-fsay 'speak', the outer ring lit) and listening
  (STK_SAY.phase 'listen', data-fsay 'listen', the outer ring pulsing,
  insHarmState().ducked true). A tight crop of the ring alone at 3x device
  scale (ring-idle.png, ring-speak.png, ring-listen.png) shows the three CSS
  states distinctly. Screenshots are under
  /tmp/claude-0/s/067154978568/scratchpad/shotsD/ in the session that built
  this slice; they are not committed to the repository.

Open defects and severity:
  Low: the duck is wired through stkSaySpeak/stkSayCut, which also covers
  the well's own dead STACK_TAB path (#stkwell, cut 30 November,
  tests/stksay.js's own K1 failure). Harmless, since nothing renders that
  button any more, but a future revival of the well would duck for free
  and should be noted rather than rediscovered.
  Low: #insaudio stays an empty, reserved slot. If a future slice wants a
  second, differently scoped control there (reading one paragraph on
  demand rather than the whole panel, say), it should read this block
  first rather than the stale branch comment in insightui.js, which should
  itself be retired once that decision is made.

Unapproved design decisions / assumptions (the team's picks, owner's word needed):
  1. No second talk button. #sumhello is the one upper right voice control
     for the Insight panel; the #insaudio slot stays empty.
  2. The busy state's visual treatment is copied from the Summary's own
     sum-talk button rather than invented, for one consistent look across
     both places Source AI's voice runs in place.
  3. The button's own ring/dot busy indicator does not itself carry the 15
     November Source AI mark (icon plus colour); the reading it speaks,
     already marked on screen, does. A control state is read as a
     different thing from composed text.

Next executable action / dependency:
  Nothing is blocked. If the Source AI Companion model seam (stage 7)
  lands, it decides whether this same button's closed set grows into that
  seam or stays as is; this slice took no position on that.

Rollback or feature-flag path:
  Revert the slice D commit. Both changes are additive guards
  (typeof insHarmDuck==='function' before every call) and CSS keyed to an
  attribute already written by existing code, so reverting removes the
  duck and the busy state and leaves #sumhello exactly as main had it.
```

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

## Slice E: the panel trim, three live variants, and the field echo. R27, R28, R29, R30, R35.

```text
Revision / date / commit:
  4 December 2026, branch insight-v2-look, from origin/main 4f811325, built
  in an isolated worktree so this slice never shares a working tree with the
  voice slice landing the same day on insight-v2-voice. The merged commit is
  named in the handoff that closes this slice.

Owner requirement IDs:
  R27 visualise the connected architecture in the panel, wherever practical.
  R29 a distinctive panel area, a little wider than the rail where layout
      permits, not circular.
  R30 prototype living trim and silhouette variants, choose after review.
  R28 prototype a faint, synchronised echo in the main field, experiment
      only, panel stays primary, no selection mutation or added friction.
  R35 the echo independently switchable, off by default.

Actual files and symbols reviewed:
  atuned_src/ui/insightui.js (the whole file: insFollow, stkLineage, the
  selection model), atuned_src/shell/head.html (THE INSIGHT FRAME, THE
  DISPLAY, lines c. 3452 to 3520), atuned_src/shell/body.html (the right
  rail's actual nesting: #rcol > #rpanel > .lsec[data-sec="you"], which
  carries #insdisp AND #inspath, the Chain, in the same box, and the fused
  .lsec[data-sec="sel"] under it), atuned_src/ui/ui.js (the existing
  ?rail=2 door, the pattern this slice copies), atuned_src/ui/map.js (the
  Body page's own address figure, bmDrawAddr, bmConnNow, bmHeldObj: read in
  full, then NOT used, see Decision), atuned_src/ui/wheel.js (draw, bead,
  drawSig, DRAW_SIG: the Field tab's own default view and the actual hook
  point), atuned_src/ui/rings.js (ringsDraw, fviewOn: the Field's alternate
  sub-view, read, not wired, see Open defects), docs/INSIGHT-PANEL-LEDGER.md
  itself (slice B's own open defect, the 268px rail).

Baseline behaviour and reproduction:
  The panel's outer frame on main is already a rounded rectangle
  (.ins-disp, border-radius 14px), not circular; what is round is its icons
  and controls (ring, not fill, the house rule), which this slice does not
  touch. Measured on the built main source.html at 1600: the merged "you"
  plus "sel" box is 298px wide, its reading content 272px (268 after the
  thin scrollbar, matching slice B's own figure), and on the persona Lance
  15, Grandiosity selected, two of its Parts rows ("Micromanager +
  Hyper-Achiever", "Diffuse Striker + Dramatizer") wrap to two lines at that
  width, exactly the slice B defect. The Field tab had no echo of the
  Insight selection at all: selecting a hyper complex in Insight left the
  Field's own beads undecorated, confirmed by diffing two screenshots of
  the same selection with and without a flag, 0 changed pixels before this
  slice's code existed.

Decision and rationale:
  Part 1. Rather than widen the whole right rail column (.mid's third
  track, 336px, hardcoded again on Analytics and Ritual), which would
  reopen every rail surface's own layout at once, the merged Insight and
  Selection box is widened in place, by negative margin and a matching
  width, reclaiming room nobody else stands on: up to 9px of the 10px gap
  this column already keeps from the stage on its left, and part of
  #rpanel's own 18px padding on its right. Below 1181px the columns already
  stack full width (RESPONSIVE, shell/head.html), so there is no narrow
  rail to be wider than; the bleed is gated to that breakpoint and the trim
  styling alone still applies on a phone. Three variants, one body class
  each behind ?insTrim=1|2|3, the same door ?rail=2 already opens and
  nowhere else:
    itrim1  "beveled shoulders"            8px wider in all, opened top corners
    itrim2  "the extended reading surface" 14px wider in all, same radius throughout
    itrim3  "the sculpted frame with living trim" 18px wider in all, asymmetric
            corners, and a 2px hairline down the left edge in Source AI's own
            colour that breathes slowly (opacity .3 to .8, 5s), still under
            reduced motion and the app's own Quiet
  Part 2. The brief says "the Field tab's visualisation." ui/map.js's own
  address figure is the Body page, a different tab (TAB.BODY), confirmed by
  reading TAB.FIELD's own renderers in ui/panels.js, ui/ui.js and
  ui/rings.js: the Field tab is drawn by ui/wheel.js's draw() (the default
  sub-view, fviewOn() false) or ui/rings.js's ringsDraw() (the alternate).
  A first pass wired the echo into map.js, verified working by every
  measure except the one that matters, that it was the wrong tab; reverted
  once the mistake was found, named here rather than left silent. The real
  hook: insFieldEchoFollow(sel,r) in ui/insightui.js, called from insFollow
  exactly when insHarmFollow already is (same timing rule: never on a page,
  a mark or a render that leaves the focus where it was), sets FIELD_ECHO
  to stkLineage(sel,r), the same lineage map the Chain already draws from,
  so the echo can never show a relationship the Chain itself would not
  also show. ui/wheel.js's bead() draws one faint ring (never a fill) round
  any bead whose own o.kind+':'+o.nm is in that lineage, in the bead's own
  colour, when fechoOn() (document.body.classList.contains('fecho')) is
  true. DRAW_SIG, wheel.js's own redraw cache key, is cleared on every
  follow call so a change is never left undrawn, though in practice a real
  selection change already moves S.pin, which is itself part of drawSig's
  signature. Off by default; reached only behind ?fecho=1. The alternate
  Field sub-view, ringsDraw in ui/rings.js, is not wired: a named limit for
  a later pass, not a silent gap.

Files changed / integration boundaries:
  edit  atuned_src/ui/ui.js: two query string doors, ?insTrim=1|2|3 and
        ?fecho=1, beside the existing ?rail=2 one.
  edit  atuned_src/shell/head.html: the three @media (min-width:1181px)
        trim rules and the itrim3 hairline, kept with .ins-disp.
  edit  atuned_src/ui/insightui.js: FIELD_ECHO, insFieldEchoFollow, fechoOn,
        and the one new line in insFollow that calls it.
  edit  atuned_src/ui/wheel.js: one ring drawn inside bead(), gated on
        fechoOn() and FIELD_ECHO.
  ui/map.js is unchanged in the merged result: the Body-page attempt was
  built, measured and reverted inside this same branch before merge.

Tests run (exact commands, fixture, environment):
  ./atuned_src/BUILD-engine.sh ; ./atuned_src/BUILD.sh
  node tests/engine.js ; node tests/insightread.js
  NODE_PATH=/opt/node22/lib/node_modules tools/gate-lock.sh node tests/insightrail.js
  (...) node tests/nocaption.js, tests/collide.js, tests/design.js,
  tools/monitor.js, tests/funnel.js, tests/boot.js, tests/insharm.js,
  tests/functional.js
  python3 .claude/skills/atuned-voice/check.py --objections
  Direct verification beyond the gates: a headless Playwright script reading
  FIELD_ECHO, fechoOn() and the merged box's own getBoundingClientRect() at
  each trim level and both widths; a pixel diff (PIL) of the Field tab with
  the same selection and ?fecho=1 on versus off, at 1600, both animated and
  under reducedMotion:'reduce' (a true still comparison, no animation-phase
  confound).

Results (pass/fail/blocked/not-run, denominator):
  every count read off this slice's own run is in the handoff; each matches
  its slice B figure except where this slice's own files changed, and
  tests/boot.js's one named exception below.

Evidence (screenshots, recordings, logs without private data):
  /tmp/claude-0/s/067154978568/scratchpad/shotsE/ : trim0 (baseline) through
  trim3 at 1600x1000 and 390x844 (eight files), trim3-box-crop.png (the
  living trim hairline, visible), wheel-echo-off.png and wheel-echo-on.png
  (full Field tab, same selection), wheel-echo-off-zoom.png and
  wheel-echo-on-zoom.png (a 360x200 region at 3x, the ring plainly visible
  on two beads in the "on" pair and absent in "off"). Measured: box width
  298 (base), 306, 312, 316px across the three variants at 1600; unchanged
  at 346px at 390 for all four (the bleed is gated off below 1181, by
  design). A pixel diff of the reduced-motion field pair showed a real,
  non-zero difference confined to the figure once the correct canvas (id
  "cv") was captured; the first attempt, against the wrong id, read a false
  zero and was corrected before being reported.

Open defects and severity:
  Low: the 1600 Chain wrap defect (slice B) is measurably improved (272 to
  290px of reading width, the itrim3 figure) and not fully fixed: the two
  longest double-pattern names in the Lance 15 fixture still wrap at all
  three variants. A further pass would need to also trim the row's own
  fixed elements (the glyph, the 44px mark) or accept the wrap as the
  product's own floor.
  Low: the Field's alternate sub-view (ringsDraw, ui/rings.js) does not
  draw the echo; a person who switches to it sees none.
  Low: the echo is static in the alternate Field view by construction
  (never built there) and intentionally non-animated in the default view's
  own draw() cache (a redraw, not a loop); it is faint but does not breathe
  the way the harmonic hook's sound does. A later pass could drive it off
  the same insHarmFollow timing if a continuous look is wanted.

Unapproved design decisions / assumptions (the team's picks, owner's word needed):
  see the team's picks below.

Next executable action / dependency:
  owner review of the three trim variants and the echo on/off pair; if
  approved, retire the other two trims and the ?insTrim door, and either
  promote ?fecho=1 to a real setting or retire the experiment per R35's own
  instruction, never ship an experimental flag on by default.

Rollback or feature-flag path:
  Nothing calls either new door unless the query string does; removing
  ?insTrim and ?fecho from a URL is a complete rollback with no code
  change. Reverting the four edited files removes both doors outright.
```

**The team's pick, open to his correction:** itrim2, "the extended reading
surface." It is the plainest of the three and the most legible: itrim1's
opened corners read as a rounding inconsistency beside the Chain's own
unchanged radius below it, and itrim3's hairline, while faint, is one more
moving thing on a rail the Dashboard ruling already asks to read as calm.
itrim2 is simply a little more room, which is what R29 actually asks for,
with nothing added to look at.

**Why the field echo stayed at the Field tab's default view only.** The
brief names "the Field tab's visualisation." ui/map.js's own address figure
belongs to the Body page, a separate tab with its own integer; building the
echo there first was a real mistake, caught before merge by checking which
renderer TAB.FIELD actually calls (ui/panels.js, ui/ui.js), not by assuming
from the name "the Field." The correction is in Decision and rationale,
above, rather than only in a commit message, so a later reader does not
repeat the same wrong turn.

## Follow up, 5 December: the talk ring on Ritual and Energetics

The owner, on the live app: "It looks like the ritual and the energy system in
the insight panel have one main element left per." Measured before anything
changed: with a selection, the panel on Ritual and on Energetics is the same
markup as on Imprints, the Field, Body and Compass (identity, five registers,
Parts, Chain, Release, pager, talk ring), and a Chain rung press fills it on
all six. What differed is what a person can do there with nothing picked.
Neither page has a surface that picks a pattern (a tap on the Energetics figure
opens a Compass pole's drill, which the reading cannot read; Ritual's presses
run rituals), so the panel stood as the idle wave and the Chain, and the talk
ring refused with "Pick an address or a pattern first." Its fallback, the
pattern the Chain starts from, was gated to the Field (`fieldSayAbout`,
ui/stksay.js, the gate kept when 6f4859ab took the ring to every page).

Fix: the fallback is every rail's. A plan that cannot see saboteurs is refused
up front instead of after the press had selected one. Held by
tests/source-insight-conversation.js, which failed on both pages before the
fix and passes after.

Not changed, and named: on Ritual the Insight section still stands under the
accountability tracker, the 29 November team pick, because his round SW words
put the tracker above the fold and tests/ritweek.js RW14 holds it there.

## Slice F: the Chain's own percent, and the voice leads with the why (requirements 3 and 4 of the 5 December unify round)

```text
Revision / date / commit:
  5 December 2026, branch insight-v2-unify, from origin/main 9f330789. The
  merged commit is named in the handoff that closes this slice.

Owner requirement IDs:
  Requirement 3: each Chain row carries real information, not name and kind
  word alone. His words, confirming the Chain's structure stands:
  "Chain. Yeah, I think you got it."
  Requirement 4: a press of the talk button gives the why first, not a
  definition read three "more"s deep. His words: "gives me the why of how
  it runs through me."

Actual files and symbols reviewed:
  atuned_src/ui/inforail.js (irRung, irChainHtml, irPartsHtml, IR_KIND,
  IR_WORD, IR_TYPE), atuned_src/shell/head.html (.ich-k and the Chain row's
  own CSS), atuned_src/engine/insight.js (insP1Pattern, insP1Addr, INS_HEAD,
  INS_REG, insightRead, insightText, insPagesOf), atuned_src/engine/pct.js
  (fmtPct, PCT_KIND.chain, PCT_KIND.weight), atuned_src/ui/stksay.js in full
  (fieldSayPress, fieldSayGo, fieldSayAbout, fieldSayOffer, fieldSayBind,
  fieldSayHeard), tests/insightrail.js, tests/nocaption.js,
  tests/source-peer-capability.js (its own captured slice of stksay.js,
  fieldSayVersion to fieldSayAbout, confirmed untouched by this change).

Baseline behavior and reproduction:
  On origin/main 9f330789, a Chain row (irRung) drew a glyph, the pattern or
  point's own name, and its kind word in grey on the right: pure navigation,
  no data. Confirmed by reading the function before editing it.
  A press of the talk button (#sumhello, fieldSayPress) called
  fieldSayGo(ab.on?INS_PAGE:0), which read page 0, "What it is," a
  definition, and left "The mechanic," the page that actually narrates
  cause and effect, three "more"s away. Confirmed by reading fieldSayGo and
  INS_HEAD/INS_REG before editing them.

Decision and rationale:
  Requirement 3. The simplest real fact already resolved for every row is
  its own charge, read with the exact field and the exact format the main
  reading already prints beside the same two shapes: a pattern (saboteur,
  complex, hyper complex, super complex) is 'o' here, fmtPct('chain', o.w),
  the same call insP1Pattern makes (engine/insight.js:355); an address is
  'n' (BY[+id]), fmtPct('weight', n.sq), the same call insP1Addr makes
  (engine/insight.js:591). A mask, an archetype, a domain or the character
  rung carry no weight of their own in this graph (irPick's own comment
  says why), so they print no percent rather than a guessed one. The glyph
  and the kind word are untouched; one new span, .ich-pc, sits between the
  name and the kind word.
  Requirement 4. fieldSayGo gained a second, optional argument, lead, true
  only on the one call fieldSayPress itself makes. On that call, starting
  from page 0, it finds "The mechanic" by its own register key ('mechanic'
  in INS_REG), never by position, so the safe-mode reorder cannot make it
  read the wrong page. It reads "What it is" straight into "The mechanic,"
  both already composed verbatim by insightRead and read through
  insightText exactly as a plain press already reads one page: no sentence
  was written for this. The remaining pages (how, behaviour, inversion) go
  into STK_SAY.fqueue in their own order; fieldSayHeard's "more" drains that
  queue first, so every register the lead combo skipped stays reachable,
  falling back to the plain n+1 walk once the queue is empty or on the
  ordinary, non-lead path. "again," "back," "release" and "stop" are
  untouched.

Files changed / integration boundaries:
  edit  atuned_src/ui/inforail.js: irRung computes pctTxt and prints it in
        a new span, .ich-pc, between the name and the kind word.
  edit  atuned_src/shell/head.html: one new CSS rule, .ich-pc.
  edit  atuned_src/ui/stksay.js: fieldSayGo takes a second argument, lead;
        fieldSayBind resets STK_SAY.fqueue; fieldSayPress passes lead=true;
        fieldSayHeard's "more" drains STK_SAY.fqueue first.
  atuned_src/ui/storyui.js (srcAskStepsAside, srcPeerStance, every
  sourceai-* branch) was not touched, per instruction. Requirements 1 and 2
  (the visual seam and the idle wave) were dropped from this slice: a
  separate, parallel session landed origin/main 9f330789 ("the idle wave
  becomes a harmonic button beside Source AI, and the selected reading
  moves to the top of the panel"), which covers the same owner complaint,
  so building a second, competing implementation here was stopped before
  any file for those two requirements was edited.

Tests run (exact commands, fixture, environment):
  ./atuned_src/BUILD-engine.sh ; ./atuned_src/BUILD.sh
  node tests/engine.js ; node tests/insightread.js
  tools/gate-lock.sh (NODE_PATH=/opt/node22/lib/node_modules), one call a
    gate: tests/insightrail.js, tests/nocaption.js, tests/collide.js,
    tests/design.js, tools/monitor.js, tests/funnel.js, tests/boot.js,
    tests/insharm.js, tests/sound.js
  python3 .claude/skills/atuned-voice/check.py --objections
  node tests/stksay.js (pre-existing red on main, run anyway to confirm no
    new failure)
  node tests/source-peer-capability.js (not in the required list; run
    anyway since it captures a slice of stksay.js, to confirm that slice's
    own checks still pass unchanged)

Results (pass/fail/blocked/not-run, denominator):
  ./atuned_src/BUILD-engine.sh         engine ok, 1323 exports, host free
  ./atuned_src/BUILD.sh                built, div balance 0, no em dashes
  node tests/engine.js                 8652 passed, 0 failed, 0 expected red
  node tests/insightread.js            368 passed, 0 failed
  tests/insightrail.js                 74 passed, 0 failed
  tests/nocaption.js                   38 passed, 0 failed (the new .ich-pc
                                        span is not among the flagged lines:
                                        it is a short value carrying a digit)
  tests/collide.js                     972 passed, 0 failed
  tests/design.js                      216 passed, 0 failed
  tools/monitor.js                     all surfaces render
  tests/funnel.js                      298 passed, 0 failed
  tests/boot.js                        29 passed, 0 failed
  tests/insharm.js                     33 passed, 0 failed
  tests/sound.js                       143 passed, 0 failed
  check.py --objections                15 findings, 0 at a severity that
                                        stops a build, exit 0
  tests/stksay.js                      2 passed, 4 failed; the same four
                                        named failures as main itself (K1 the
                                        button's name, K1 the mark, K1 the
                                        tooltip, and the gate's own throw on
                                        locator('#stksay') timing out): this
                                        gate measures the well, which this
                                        slice does not touch, not #sumhello
  tests/source-peer-capability.js      Contextual Insight scope checks
                                        29/29 (not in the required list; run
                                        because it captures fieldSayVersion
                                        to fieldSayAbout out of ui/stksay.js
                                        verbatim, confirming that slice of
                                        the file is unmoved)
  tests/functional.js                  crashes in its protocol.js section
                                        on this shared box ("Target
                                        crashed"), the documented
                                        pre-existing flake; substituted below
  tests/protocol.js alone,
   --disable-gpu --disable-dev-shm-usage   18 passed, 0 failed

Evidence (screenshots, recordings, logs without private data):
  /tmp/claude-0/s/067154978568/scratchpad/shotsF/ : chain-row-1600.png and
  chain-row-390.png, a close crop of a Chain row showing its new percent
  ("Worrywart + Pleaser  58%  complex"); panel-loaded-1600.png and
  panel-loaded-390.png, the full rail with a real reading and the Chain
  below it (two addresses and one saboteur row, each its own percent:
  Hyper-Vigilant 74% saboteur, Fear 65% address, seen on panel-idle-1600.png
  before a selection is made); talk-pressed-1600.png and -390.png, the
  panel just after the talk button's first press, settled on The mechanic
  (insPage's own display rule). The spoken text itself was read off
  STK_SAY.line rather than captured as real audio, which CLAUDE.md allows
  for this proof: the first press composed "What it is. Its line: 'the
  structure gives way downward and stays down'. The mechanic. Nothing above
  it is joined to it yet. Each step is a registration the reading made, not
  a cause. Say more for the next part, release to open it or stop." (What
  it is plus The mechanic, verbatim, nothing invented), STK_SAY.fpg left at
  3 (the mechanic's own page index) with STK_SAY.fqueue [1,2,4] (how,
  behaviour, inversion). Three successive "more" presses then read, in
  order: "How it works..." (fpg 1), "The behaviour..." (fpg 2), "The
  inversion..." (fpg 4, fqueue empty), proving every register the lead
  combo skipped stays reachable. Logged with
  /tmp/claude-0/s/067154978568/scratchpad/debug-voice.js and the final run
  of /tmp/claude-0/s/067154978568/scratchpad/shots.js, both run against an
  own profile with a real committed story (a worked example refuses the
  voice by ruling, fieldSayAbout).

Open defects and severity:
  None found this slice. Requirements 1 and 2 of the owner's original brief
  are not built here; they are being built by the parallel session that
  landed 9f330789, confirmed real by reading DECISIONS.md and origin/main's
  own log before this slice started.

Unapproved design decisions / assumptions (the team's picks, owner's word
needed):
  1. The percent's own colour is the row's own --c (the glyph's colour),
     not the kind word's grey: a real value reads differently from a label,
     the same distinction the main reading already draws with its own
     percent figures.
  2. "more," after the lead press, walks the remaining registers in their
     natural order (how, behaviour, inversion) rather than resuming a plain
     n+1 walk from the mechanic page, so none of them become unreachable.

Next executable action / dependency:
  None. Both requirements are additive and gate-clean; nothing here blocks
  or is blocked by the other session's work on requirements 1 and 2.

Rollback or feature-flag path:
  Revert this slice's commit. Requirement 3's own change is one new local
  variable and one new conditional span in irRung, plus one CSS rule;
  requirement 4's is contained to fieldSayGo, fieldSayBind, fieldSayPress
  and fieldSayHeard in ui/stksay.js. Neither touches the engine, the
  schema, or any file the owner named as another agent's work.
```

