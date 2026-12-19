# Avatar page handshake

19 December 2026. From the production thread to whichever thread builds the Avatar page. One document: the deal, what the page is now, every owner ruling with its frame, the build order, the data, what is still open, the conflicts, the renames, what is out, and a checklist.

## The deal

Docs only so far. Nothing under `atuned_src/`, `source.html` or `engine.js` has changed for this page. The design thread holds the Insight rail files (`ui/insightui.js`, `ui/inforail.js`), `shell/body.html`, and the edits to `CLAUDE.md` and `DECISIONS.md`. Confirm at the start of the build whether that hold still stands; until it is lifted, a step that needs a held file waits for the design thread's go-ahead and every other step ships. The build follows the existing art and creative direction; wireframe greys and the one accent are placeholders.

Sources rank, highest first: the owner's words in `AVATAR_OPEN_QUESTIONS.md` (later entries over earlier), then `DECISIONS.md` and `CLAUDE.md`, then this file, then a crew note. Where this file says "team pick", it is a pick and not a ruling. Where it says "not decided", nothing in the sources decides it.

## Read in this order

| # | File | What it is |
|---|---|---|
| 1 | This file | The deal, the rulings, the build |
| 2 | `AVATAR_OPEN_QUESTIONS.md` | Every owner ruling in his words, crew notes, team picks |
| 3 | `wireframes/WIREFRAME_NOTES.md` and `wireframes/01` to `12` PNGs | What each frame draws and which ruling it draws |
| 4 | `AVATAR_SYSTEM_MAP.md` | The page today, read off the code |
| 5 | `../TDD_INVENTORY_AND_GAPS.md` | The live TDDs and their gaps, gap 4 (history keeps counts) and gap 5 (avatar data outside the record) above all |
| 6 | `../BODY_HANDSHAKE.md` | The Body package. Harmonics, the energetic layers and the masks move there |

## 1. What the Avatar page is now

The Avatar page (tab integer 5, `TAB.INTAKE`, host `#iq`, painted into `#avbody` by `renderAvatar()`) is about the health of the avatar and nothing energetic: the avatar is the person's own described ideal self, aimed at CQ 100, and the whole system feeds it. There is one avatar per person and it continues: there is no starting over, and the person's data stays with them. The centre column is the avatar alone, the figure with its seven points and no torus, auric field, energy body, Kundalini or masks. The left rail opens on a row of buttons across the top, built like the Body page's lens buttons: Questions (the old intake questions, now asked by SEAQ one at a time and answered by speaking, no slider) and Boundary, which stays here by ruling; Harmonics has gone to the Body page as a lens. Under that row sits Whole, then the seven seats from Crown to Root; each row unfurls to its tags (the person's traits in their own words) and then its challenges, any number open at once, and each seat tag has its ritual ring beside it: three arcs, one per challenge, five levels each, holding its last state when a ritual stops. The right rail is the Insight panel, and on this page the Insight panel is the Summary panel: the left rail drives it, so Whole (the row above Crown, selected on landing) shows the daily Summary and a seat shows the same reading narrowed to how that seat is forming. Whole's first page, Running, is a four paragraph composite of everything running the person today, parent to child, ending on behavior and mechanics and closed by SEAQ's own line, then Celestial, Psychospiritual, Stack, Body, Energy and Blueprint, each a composite in text, with a day control and a year of history on the device. The voice is SEAQ and CQ is only the score. SEAQ's mark sits in the upper right of the right rail, and a pulsing red ring around it is the one signal that a setup is unfinished. Colour appears only when something is off, one chakra colour per seat from the harmonic table, and red is Root, so a warning is red.

A word on the top row. The production thread's brief also lists a Body button. No owner quote in the sources asks for one: his words were "buttons just like our um, body", read as built like the Body page's lens buttons, and no frame draws a Body button. A Body button is not decided; see section 5.2.

## 2. Every ruling, numbered

All 19 December 2026 unless dated otherwise. "Lean" means he hedged ("I think", "maybe", "I believe") and it is held as a ruling until he says otherwise. Frames are the PNGs in `wireframes/`.

| # | Ruling | His words | Frame |
|---|---|---|---|
| 1 | The energetic layers leave the Avatar page; it is about the health of the avatar | "we're taking the Taurus and we're taking all the energetic stuff off the avatar page. The avatar page is solely focused on the health of the avatar." | All frames draw no layer; 02 |
| 2 | The avatar's goal is CQ 100 and every part of the system is wired to it: desires feed the ritual, the ritual makes the behaviors, the release takes the charge, the sniffer raises the patterns in the way | "The avatar needs to be at CQ 100. And the entire system needs to be wired into supporting that ... the sniffer is sniffing for the patterns that are keeping your avatar at being its best and elevates those in the imprints." | 06, 09 |
| 3 | The avatar is the person's described ideal self; its behaviors become the rituals | "it's a person's described ideal sense of self ... those need to get fed into the avatar. And the behaviors become the rituals of transformation." | 05, 06 |
| 4 | The seven points use the body names; each meaning is on hover and tap only | "Root is about safety, security, courage, bravery, sacral is about fulfilling desires. Motivation, drive, the solar plex is about personal power, heart is about compassion and love, throat is about willpower ... third eye is about perception, and crown is about your connection." | 02 (Root hover) |
| 5 | The masks leave the Avatar page | "We don't need the mask here anymore since we have it in the body." | All frames |
| 6 | Layout: centre column is the avatar alone; seats move to the left rail as tags summarizing ritual and release; buttons across the left rail top | "the center column now would just be the avatar by itself ... those will be tags, and those tags will be the summary of the person's ritual and release." | 02 |
| 7 | No percent on a seat; a visual shows its completion | "Or maybe the percent doesn't matter. Maybe there's a visual that shows where it is in its completion." | 03 |
| 8 | Each ritual writes its own three challenges; the seat ring has three arcs, five levels each | "So there's 3 challenges per per, ritual, I think." then "Yeah, I agree with that." | 03 |
| 9 | Rituals come from the Compass or the person's own setup (lean) | "the rituals come from the compass, I believe. So they can either come from the compass or the person's own setup." | 06 |
| 10 | A stopped ritual holds its last state | "Oh, hold this last date." (transcript for "state") | 03 (Throat, paused) |
| 11 | Summary lives in the Insight panel (lean) and keeps its own breakdown, paged like the Insight reading | "I think a summary should go in the insight panel." / "have its own breakdown ... almost like the way that we're doing it with the insight panel" | 02, 08 |
| 12 | The seats unfurl: tags, then challenges | "I should be able to unfurl them so they close up or close down. And then I should see the tags ... and then I should see the challenges" | 03 |
| 13 | On this page the Insight panel is the Summary panel | "So the insight panel is now the summary panel." | 02 |
| 14 | Any number of seats open at once, remembered on the device | "Any number at once." | 03 |
| 15 | A row above Crown for the whole body | "we need a button for the rail above the crown. That's for the whole body." | 02 |
| 16 | The left rail drives the right panel: Whole shows the normal Summary, a seat shows what is running there | "If I click on whole, it just shows me my normal summary. Panel. If I click on any of the others, it gives me the summary of what's running there." | 02, 03 |
| 17 | The Summary is a daily reading with history | "The summary panel is like my daily astrology ... it has history, so you can go back." | 07 |
| 18 | Keep a year live, archive the rest (lean) | "Maybe we keep a year's worth and then archive the rest." | 07 |
| 19 | The archive lives on the device | "Device." | 07 |
| 20 | The page lands on Whole, and Summary's first page is what is running today. Overrides the 27 November strike | "the first thing I see on that summary screen should be a breakdown of what's running me today." | 02 |
| 21 | Page two is Celestial | "Go to the next one, it gives me information on the celestial and how that works through me." | 08 |
| 22 | Then Psychospiritual, Stack, Body, Energy, Blueprint, each a composite in text | "psychospiritual ... stack ... body, energy, blueprint. These are all composite. So it'll be text. It'll basically be what CQ is discerning at that level." | 08 |
| 23 | Running is the full composite of everything | "What's running today should be full composite of everything running through me." | 02 |
| 24 | Running reads parent to child, then SEAQ's discernment; a new lens each day (lens content not defined) | "Parent to child, and then source is discerning what it's seeing. And every day the thing updates, it's providing you another lens." | 02 (lens chip), 07 |
| 25 | Running is four paragraphs (a trial) | "Let's try 4 paragraphs." | 02 |
| 26 | The reading is a mirror that ends at behavior and mechanics | "the intention is to get to the behavior and the mechanics ... we're holding up a mirror" | 02 |
| 27 | No Loop page, no Path page | "I don't think we need them." | 08 |
| 28 | A seat's page narrows to the forming of that seat | "Narrow to the forming of that seed." then "No, that's you got it right. Seat." | 03 |
| 29 | First visit: a pop-up where SEAQ sets up the avatar with two questions | "Who are you becoming and who are you releasing? Is what it's looking for." | 01 |
| 30 | The voice is SEAQ; CQ is the score only. SEAQ is the shown name in place of Source AI | "CQ is the score. That's the coherence quotient. CQ, the character SEAQ, means ocean of questions." | All frames |
| 31 | An unfinished setup shows on SEAQ's mark, on every page SEAQ sets up | "we should use that for any pages where we're going to use CQ for setup." | 11 |
| 32 | It stays until setup is finished | "It stays until setup is finished." | 11 |
| 33 | The intake questions move to the Avatar as the first left rail button; SEAQ asks them; no slider; SEAQ gets a visual in the upper right | "the diagnostic layer, let's move that to the avatar as well. As a button at the top left rail ... It won't be a visual slider" | 12 |
| 34 | SEAQ prompts on the Avatar page when something needs doing | "You have a few questions to answer to refine your coherence. Would you like to do that now?" | 11 |
| 35 | The one signal is a red ring around SEAQ's mark (lean) | "maybe it's just a red ring around CQ ... we don't need any other icons" | 11 |
| 36 | The red ring is only a visual, and it pulses | "It's just a visual. Yeah." / "And have it pulsate." | 11 |
| 37 | Colour is the chakra colours of the harmonic table, never decoration | "the chakra colors and what they're associated with in the entire system is in the harmonic table. They're all tied together." | 09 |
| 38 | A thing in line gets no colour; warning is Root, so warning is red | "if something is in line with that, then it probably doesn't get a color." / "warning is root, right? So warning is red." | 09, 11 |
| 39 | One colour per seat when both blocked and waiting | "One." | 09 |
| 40 | Harmonics moves to the Body page as another lens, its button at the top of the Body page's left rail. It is not an Avatar button | "It seems like that belongs on the body page as another lens. And a button in the upper left hand corner of the rail. I'm sorry, the left rail." | Not drawn; frames 01 to 07, 09, 10 and 12 still draw it on the Avatar (section 8) |
| 41 | Boundary does not move to the Body page; it stays in the Avatar's top row | Asked whether Boundary should also move to Body as a lens: "No," | 02 (as drawn) |
| 42 | Each seat's ritual ring sits beside its seat tag | Asked whether the rings go beside each seat tag: "Sure." | 02, 03 |
| 43 | SEAQ runs the funnel quiz and writes its summary (scope recorded; the build is separate) | "swap the questions that are there with CQ to pose questions ... Then CQ will generate the summary for them in the end" | Not drawn |
| 44 | The person answers SEAQ's questions by speaking; SEAQ listens | Asked whether a person taps a word or speaks and SEAQ works it out: "By speaking." Confirmed the same day: "by listening" | 12 draws tap words and needs a redraw (section 8) |
| 45 | No starting over. One avatar continues; nothing is reset or replaced; a finished setup is a state of that avatar, not a saved copy | Asked whether a Complete avatar is kept as a read only past version when a new one starts: "Not starting with there's no starting over. Your data stays with you." Then: "I said you. There's only one avatar." | 10 draws past versions and needs a redraw (section 8) |
| 46 | SEAQ is named before the end of the funnel, not on its first screen and not in its first few frames, by a step that introduces it as the one that guides the person through the questions. He spoke the name as CQ; the voice is spelled SEAQ (ruling 30). Supersedes his earlier "First one." (read then as the first screen) and the team pick | "It doesn't need to be the first screen. CQ needs to be named before the end of the funnel. It doesn't need to be in the first few frames. Something that introduces CQ as CQ is going to guide you through the questions." | Not drawn |
| 47 | The first run runs normally for every new person, its Ask card included; no person can skip it; skipping is a developer option only. Reverses the 18 November skip, named once | "Oh, so the skip run, you mean the skip button on the loading screen? That they don't see that. I'm going to have to take that skip button off. So let's keep the normal flow there. No user should be able to use that skip button. That's just a developer option only." | Not drawn |

Superseded the same day and not to be built: the Auric field growing with Whole; a static ring; an icon change or open gap ring; a prompt line that arrives by itself; "CQ" as the voice's name; the Loop and Path pages; the Running page listing only the loudest patterns; whole-person traits on the Whole row; Harmonics as an Avatar button; four tap words as the way to answer; past avatar versions and a fresh blank avatar.

## 3. Build order

Steps are small (S, a day or less), medium (M, a few days) or large (L, a week or more, or a schema change). Every step ends with the gates in section 3.4 and a line in `WHATS-RUNNING.md`. Held files are marked **held**.

### 3.1 Small

| # | Step | Files | Held | Tests that change |
|---|---|---|---|---|
| S1 | Take the layers ring, the four layer switches and the scene off the Avatar (`AV_LAYERS`, `avFigLaysHTML`, `avFigScene`, `avFigAura`, the `AVF_KEY` read). The Body page keeps the layers | `ui/avatarui.js` | none | `tests/avatarwhole.js` (`data-avlay`), `tests/torusaura.js`, `tests/auricfield.js`, `tests/dashavatar.js`, `tests/functional.js` where they reach the Avatar's layers |
| S2 | Take the masks off the Avatar: stop calling `avMaskStage` and the Mask rail section (`avMkInHTML`, `avMkInPaint`). Grep for other callers before deleting anything in `ui/avmask.js` | `ui/avatarui.js`, `ui/avmask.js` | none | `tests/avstage.js`, `tests/avharm.js`, `tests/dashavatar.js` (`data-avmask`) |
| S3 | Take Harmonics off the Avatar: remove the `[data-avsub="harm"]` switch and the card under the stage. `engine/harmonic.js`, `ui/avharm.js` and `ui/insharm.js` stay for the Body lens (M9) | `ui/avatarui.js` | none | `tests/avharm.js`, `tests/harmtonepage.js`, `tests/avstage.js`, `tests/dashavatar.js` where they press the Avatar's switch; they move to the Body lens in M9 |
| S4 | Seven point names: `AV_AREAS` `nm` becomes Root, Sacral, Solar plexus, Heart, Throat, Third eye, Crown; his seven meanings go into `engine/data/gloss.js` and are reached with `unp()` or `unpAttr()`; the `about` captions are not printed | `ui/avatarui.js`, `engine/data/gloss.js` | none | grep the avatar tests for Meaning, Clarity, Speech, Love, Drive, Pleasure, Ground; `tests/unpack.js`; `tests/nocaption.js` |
| S5 | Top row: Questions and Boundary as left rail buttons built like Body's lens buttons. Questions opens the existing questions (`#iqbody`, `ui/intakeui.js`) as they are today; Boundary opens the existing Boundary view | `ui/avatarui.js` | none | `tests/avatarpurpose.js`, `tests/avstage.js` (`data-avsub`) |
| S6 | Summary child host `#insum` beside `#insight` inside `#insdisp`, never inside `#insight`, plus a two-way switch (Whole shows Summary, a seat shows its reading). Created at run time from `avAiPaint` so no held file moves; if the design thread wants the host in `shell/body.html`, that is their file | `ui/avatarui.js` | none, or `shell/body.html` **held** | `tests/insightrail.js` where it expects the Avatar's question in `#insight` |
| S7 | The first run comes back for every new person (ruling 47). `loginEnter` in `ui/login.js` has, since 18 November, marked `CURP.ui.onboarded` and skipped the sheet; it opens the onboarding again (`obOpen`, `ui/onboard.js`, steps in `engine/data/onboarding.js`), Ask card and its starting points included. The loading screen's skip (`#devskip`, the capture listener in `ui/panels.js`) is shown to no person and stays only as a developer switch not visible to users (form not decided: a dev flag, a query switch or a browser store switch). The funnel checkpoints `selectedGroundId` and `tutorialCompleted`, sent from inside the sheet, come back on. A quiz record still arrives onboarded through `pImport` (23 October), unchanged unless he says otherwise | `ui/login.js`, `ui/onboard.js`, `ui/panels.js`, `engine/data/onboarding.js` read | none | `tests/landing.js`, `tests/functional.js`, and the tests that call `loginEnter`: `tests/onboarding2.js`, `tests/gift.js`, `tests/firstrelease.js`, `tests/journey2.js`, `tests/golden.js` (it checks the two checkpoint fields), `tests/srcintro.js`; add a check that no first run skip is visible to a person |

### 3.2 Medium

| # | Step | Files | Held | Tests |
|---|---|---|---|---|
| M1 | The seat list: Whole then Crown to Root, unfurling to tags then challenges; open state in the browser store (a per viewer convenience, never the record). Replaces the Point picker, the tiles, To release, Your story, Intake questions and Masks | `ui/avatarui.js` | none | change `tests/avstage.js`, `tests/becoming.js`, `tests/dashavatar.js`, `tests/functional.js` (`.avin-pick`, `[data-avsat]`); add `tests/avseats.js` |
| M2 | The ritual ring beside each seat tag: three arcs, one per challenge, five levels each, holding its last state; no number. Read the ritual's challenges (`engine/practice.js` `chalRows`, `p.practice.chal`) and confirm the ritual shape before wiring (conflict 6.5) | `ui/avatarui.js`, `engine/practice.js` read only | none | in `tests/avseats.js`: a third of a ring per challenge done, a fifteenth per level, held state survives a stopped ritual, ring sits beside the tag |
| M3 | Summary pages in the Insight pager: Running, Celestial, Psychospiritual, Stack, Body, Energy, Blueprint, Start only on a blank avatar. Split `sumStoryParts` into the four Running paragraphs; Behavior and Mechanics have no paragraph today and are new composers; Psychospiritual's text is new (today it is Root Energetics on the Field). Every line goes through `srcLineOk` and carries the one mark | `ui/summary.js`, `ui/insightui.js` **held**, `ui/inforail.js` **held** | yes | `tests/psychepanel.js` D flips: Running is present on the Avatar's Summary (it holds the 27 November strike today); `tests/insightrail.js` PAGER asserts two to five dots and must allow seven on `#insum` (keep two to five for the reading pager); `tests/sumtalk.js`, `tests/srcline.js`, `tests/srclinepage.js` |
| M4 | A seat narrows the reading to the forming of that seat, same four paragraph shape | `ui/summary.js`, `ui/avatarui.js` | if it touches the pager, **held** | a case in the new Summary test |
| M5 | SEAQ asks the questions one at a time and listens; the person answers by speaking (ruling 44). The spoken answer is matched to a fixed word list on the device, never guessed by a model, and written through `iqAnswer(p,a,v)` and `iqApply` in `engine/intake.js` into the same `p.intake.answers` slot, on the same 0 to 10 scale, exactly as the slider does; the slider stays as the record's own editor; what SEAQ heard shows on screen before it is written; a non-match is asked again. **Build dependency:** a speech path that satisfies ruling 262 (section 4). Until one exists, the one at a time asking ships and the spoken half waits on the path. No tap fallback is built unless he asks | `ui/intakeui.js`, `ui/avatarui.js`, the speech path (not decided) | none | `tests/functional.js`, `tests/guide.js`, `tests/ownbirth.js` (they reach `#iqp`); add `tests/seaqask.js`: each heard word lands its agreed value in the same slot, a non-match is asked again, no spoken audio or text leaves on a path ruling 262 forbids |
| M6 | Fold tab 13 into the Avatar: `TABFOLD[TAB.QUESTIONS]=TAB.INTAKE`, so `TABREAL` sends it to the Avatar. Integer 13 keeps its number; the bar entry `{k:TAB.QUESTIONS, id:'iqp', nm:'Intake'}` leaves `TABDEF` only once the fold works | `engine/core.js`, `ui/panels.js` if a caller needs it | none | `tests/functional.js`, `tests/guide.js`, `tests/insightrail.js`, `tests/landing.js`; `tools/monitor.js` reads `TABDEF` at run time |
| M7 | SEAQ's mark in the upper right of the right rail with the red ring: thicker than the idle outline, a slow pulse on one layer, transform and opacity only, no work when off, still under reduced motion; hover and tap name what waits | `ui/inforail.js` **held**, shell CSS **held** | yes | add `tests/seaqring.js`: off when nothing waits, on and still under reduced motion, frame cost under the technical seat's 0.3 ms |
| M8 | First visit pop-up: SEAQ's two lines, then "Who are you becoming?" and "Who are you releasing?" one at a time; answers commit through `avSeatAdd` into `p.avatar.pairs[].be` and `.notbe`; Later dismisses; it never returns by itself (the ring is the way back) | `ui/avatarui.js` | none | add `tests/avfirst.js`; `tests/landing.js` if the first arrival moves |
| M9 | Harmonics as a Body lens: a button at the top of the Body page's left rail that opens the existing Harmonics screen (`engine/harmonic.js`, `ui/avharm.js`, `ui/insharm.js`); no new effect on any figure. It joins the Body build's lens row | Body page files per `BODY_HANDSHAKE.md`, `ui/avharm.js` | `shell/body.html` **held** if a host moves | move the Avatar checks in `tests/avharm.js` and `tests/harmtonepage.js` to the Body page; `tests/bodylens.js` when it exists |
| M10 | Colour only when off: a seat row, notch and figure notch take the seat's `PAL_FIELD` colour (`engine/data/canon.js`) only while something waits or is blocked; one colour per seat; progress fills stay the neutral accent | `ui/avatarui.js`, `ui/map.js` for the figure notch | none | `tests/design.js` floors; a no-colour-at-rest check in `tests/avseats.js` |
| M11 | After a release the changed points flash once and glow as they clear (team pick, section 5.2) | `ui/avatarui.js` (`avWatch`), `ui/map.js` | none | `tests/avstage.js`; reduced motion shows the end state only |

### 3.3 Large

| # | Step | Files | Held | Tests |
|---|---|---|---|---|
| L1 | The daily record, storing names, not counts (TDD gap 4). History, the day control, the five views, the lens and the archive all start the day it ships; past days cannot be rebuilt | `engine/schema.js`, `engine/daily.js`, `ui/summary.js` | none | `tests/record.js`, `tests/engine.js`, new `tests/dailyrecord.js` |
| L2 | The day control: previous, next, Today, and the five views (Today, 7 days, 30 days, 90 days, Since beginning, Daily Summary TDD section 15) over the live year, Archive behind one entry | `ui/summary.js`, pager files **held** | yes | `tests/dailyui.js` |
| L3 | The device archive past a year, carried by `pExport`; a save failure reports through `status()` | `engine/schema.js`, `ui/panels.js` | none | `tests/record.js` round trip and a refused save |
| L4 | Per page setup-done flag and per seat completed state on the record. Finishing a setup sets a state on the one avatar; it never copies, resets or replaces it (ruling 45) | `engine/schema.js`, `ui/avatarui.js` | none | `tests/record.js`; add to `tests/avseats.js`: no control on the page starts over or makes a new avatar, and finishing setup leaves pairs, tags and history intact |
| L5 | The avatar's desires feed the ritual (trait to ritual with Keep, Change, Drop; frames 05 and 06) and the sniffer ranks imprints by what blocks the avatar (frame 09). `avatarRank` already puts avatar patterns first in the release queue; the rest is new | `engine/avatar.js`, `ui/avatarui.js`, `ui/ritstage.js`, `ui/storyui.js` | none | `tests/becoming.js`, `tests/avatargraph.js`, `tests/engine.js` |
| L6 | SEAQ as the shown name everywhere a person reads it. Identifiers (`srcVetLine`, `srcLineOk`, `srcnod.js`, the `src` prefix) keep their spelling | every file with the shown string; `CLAUDE.md`, `DECISIONS.md` **held** | yes | every test that matches "Source AI" (`git grep -l "Source AI" tests` lists them); `python3 .claude/skills/atuned-voice/check.py --objections` |
| L7 | Retire the Summary tab (integer 1) on the Analytics precedent: `TABFOLD` sends it to the Avatar. Only after he has seen the Avatar Summary live | `engine/core.js`, `ui/panels.js`, `ui/summary.js` | none | `tests/landing.js` (the 9 October first arrival lands on Summary), `tests/funnel.js`, `tools/monitor.js`, `tests/functional.js`, `tests/design.js`, every test naming `TAB.SUMMARY` or `#sumbody` |

### 3.4 Gates, every step

From `CLAUDE.md`, run from the repo root with `NODE_PATH` pointing at a playwright install:

    ./atuned_src/BUILD.sh
    ./atuned_src/BUILD-engine.sh
    node tests/engine.js
    node tests/insightread.js
    node tests/functional.js
    node tests/collide.js
    node tests/design.js
    node tests/insightrail.js
    node tools/monitor.js
    node tests/funnel.js
    node tests/boot.js
    python3 .claude/skills/atuned-voice/check.py --objections
    node tests/srcline.js
    node tests/srclinepage.js

Plus, for this page: `node tests/psychepanel.js`, `node tests/nocaption.js`, `node tests/unpack.js`, `node tests/landing.js`, `node tests/record.js`, the avatar tests named in `AVATAR_SYSTEM_MAP.md` section 3, `python3 tools/equiv.py old.html source.html` when code moves between modules, coverage when engine logic changes, and `node tools/shots.js OUT 1600 1000 && node tools/shots.js OUT 390 844` then `python3 tools/terms.py`, then look at the images. The nightly and day split in `.github/workflows/deploy.yml` stands: never make a slow gate a day merge blocker. Read every count off the run, never off this file.

## 4. Data and schema

All four are additive fields. A missing field is an older profile and is filled from the blank; a field of the wrong type or out of range is refused by name and never clamped; `pImport` stays atomic. Whether additive fields need a `SCHEMA_V` bump is not decided; the Body package adds `p.side` without one, and schema v2 is the owner's cross compatibility contract with SOURCE, so name it to him if a bump looks needed. Field names are not decided; the shapes are the team's pick.

| Field | What it holds | `validateProfile` notes |
|---|---|---|
| The daily record | One entry a day, immutable once written (Daily Summary TDD section 15), holding names, not counts: which saboteurs, complexes, hyper complexes and addresses, the day's lens, and the reading. Whether it stores the composed text or the inputs is not decided: text shows the day exactly as it was and is larger; inputs are smaller and can drift when the composers change. `snapshot()` in `engine/schema.js` stays as it is; it writes counts (`sab`, `cx`, `hy`) and every history row depends on it | Each entry's date is a real date string, one per day; names must be strings found in the engine's tables, refused by name otherwise; an entry is never rewritten on import |
| Per page setup-done flag | Which pages have finished their SEAQ setup. Drives the red ring, which stays until setup is finished | A map of page key to boolean; an unknown page key is refused by name |
| Per seat completed state | Each seat's challenge levels per ritual and the held state when a ritual stops | Whole numbers 0 to 5 per challenge, three challenges per ritual; out of range is refused, never clamped |
| Device archive | Daily entries older than a year, on this device only, in the person's own browser store with the record. `pExport` carries it, so a cleared browser loses history unless exported | Same rules as the daily record; never sent to the server |

Also:
- The open or closed state of each seat row is a browser store convenience, not the record (`CLAUDE.md`, browser storage).
- `atuned-avatar-side` (the daily rule, `ui/avatarui.js` line 157) still sits outside the record (TDD gap 5). Add no new avatar state there.
- Questions keep writing `p.intake.answers` through `iqAnswer`; SEAQ changes how an answer is asked, never the field or its 0 to 10 scale.
- Ruling 262: OpenAI never receives user data. SEAQ may speak only fixed question text through the voice (`engine/srcmodel.js` carries the name strip). The line saying what SEAQ heard stays on screen and is not spoken.
- Spoken answers (ruling 44) depend on a speech path that satisfies ruling 262, named once as a constraint, not pushback. Today the live voice sends spoken lines to OpenAI (TDD gap 1; the privacy rules are not written), and the browser's own speech recognition in Chrome sends audio to Google. The path is therefore an on-device recognizer or a server path that does not go to OpenAI; which one is not decided. Whatever the path, the answer lands in the same `validateProfile` checked field, `p.intake.answers`, so the record does not change.
- No starting over (ruling 45): no "start over" or "new avatar" control anywhere, and no step wipes history. A setup, a review or a finished state is written onto the one avatar; daily records keep their names and are never cleared by setup. The engine today has `avatarComplete` (`engine/avatar.js`), which sets `status` to `archived` on the same avatar and resets nothing; it stays a state, and nothing is built on it that would start a second avatar.

## 5. Open questions (picks, not rulings)

### 5.1 Still open, asked of him

None. The last one, the first run conflict, was ruled on 19 December (ruling 47).

### 5.2 Smaller picks, shipping flagged

| # | Question | Team pick | Cost |
|---|---|---|---|
| 1 | How the avatar shows it is getting better on the stage | Points glow as they clear; changed points flash once after a release (frame 04) | M; new marks on the figure the Body page shares |
| 2 | Ritual marks per point (old question 6) | Answered in practice by the seat rows and their rings; not confirmed | none |
| 3 | The loop as a ring of four on the page (old question 7) | No page ("I don't think we need them"); the four close as a circle wherever they appear together | none |
| 4 | How a person states their ideal, and who turns a trait into a ritual | Free speech, then SEAQ offers traits one at a time quoting the person, Keep, Change or Drop; SEAQ proposes a ritual, the person confirms (frames 05, 06) | M |
| 5 | What the Whole row holds when opened | Every kept trait with its seat symbol (frame 05) | S |
| 6 | What the daily lenses are, and who picks | A fixed rotation: by seat, by pattern, by body place, by the day's celestial | M |
| 7 | Which pages SEAQ sets up besides the Avatar | Avatar first; the Journal drawn as the example (frame 11) | S per page |
| 8 | Which spoken words SEAQ listens for, and their values | The AI seat's five (never, rarely, sometimes, often, always = 0, 2.5, 5, 7.5, 10), matched by a word list, not a model; the engine seat checks they carry the slider's detail | S |
| 8b | A tap fallback beside speaking | Not built; only an option the next thread may raise with him | S |
| 9 | Does the pop-up lead straight into the questions | No, it stops after becoming and releasing; the questions wait behind the ring | S |
| 10 | Does the figure follow a past day | No; rail and figure stay on today | none |
| 11 | What triggers a SEAQ prompt besides unanswered questions | A seat with no ritual, a level waiting, the daily reading ready | S |
| 12 | Does a Compass ritual already carry challenges and a seat | Check `engine/data/compass.js` before wiring; one ring set, source on hover | M |
| 13 | Does the top row run the full width of the rail (heard, speaker unverified: "The top navigation goes all the way across.") | Yes | S |
| 14 | SeaQ or SEAQ in writing | SEAQ, as spelled on 19 December; `DECISIONS.md` (18 December) writes SeaQ and the Ritual page shows SeaQ | S |
| 15 | A Body button in the Avatar's top row | Not decided. Named in the production brief, in no owner quote and no frame | S |
| 16 | The daily record: composed text or inputs | Not decided (section 4) | L either way |
| 17 | Does the sheet's own "Not now" and story Skip on single cards also go, or only the loading screen skip | Remove every skip a person can see on the first run; keep replay from Account | S |

Closed on 19 December and not to be reopened: what a Harmonics button changes on the avatar (it is not an Avatar button, ruling 40); whether Boundary moves to Body (no, ruling 41); where the ritual rings go (beside each seat tag, ruling 42); where the funnel names SEAQ (before the end, as the guide through the questions, not on the first screen, ruling 46); whether a person can skip the first run (no, developer only, ruling 47); tap or speak (speak, ruling 44); whether a Complete avatar is kept as a past version (moot, there is no starting over, ruling 45; an earlier "Do it." on the call was not an answer to it and was wrongly reported to him as a yes). A note kept for the record: `DECISIONS.md` line 2314 holds a Boundary overlay on the Compass (`ui/cone.js`) to the backlog by his own words; ruling 41 does not touch it.

## 6. Conflicts with earlier rulings, named once

1. **18 November, the first run skip, against the Ask card and the SEAQ setup pop-up. Resolved by ruling 47.** Since 18 November `loginEnter` (`ui/login.js`) marked every new profile onboarded and skipped the sheet, so the Ask card and its starting points never showed and the two funnel checkpoints stayed unsent. Ruling 47 reverses that: the first run runs normally for every new person and the skip is a developer option only (S7). What still binds and is unchanged: a record from the quiz link arrives onboarded (23 October entry) and a first arrival lands on Summary once (`tabLandFirst`, 9 October). The Avatar's own first visit pop-up (ruling 29) is a separate moment on the Avatar page, after the first run; `tests/landing.js` holds the routes.
2. **27 November, the Summary ruling, against Whole.** "No What is running and no masks" (`DECISIONS.md`, the 27 November entry). Ruling 20 brings Running back as page one. Held today by `tests/psychepanel.js` D; it flips in M3, not before.
3. **27 November, no captions, against the setup prompts.** `tests/nocaption.js` allows a question, a name, a value, a reading about the person, an empty state, a `status()` report and a data disclosure. SEAQ's two lines of information in the pop-up and its prompt ("You have a few questions ...") are new kinds of line on a surface. Build them as SEAQ's own marked lines that pass `srcLineOk`, as questions where they can be; the test's list widens only by a named, reviewed change.
4. **6 and 11 December, masks and Harmonics on the Avatar.** The 6 December layout (silhouette left, masks right) and the 11 December Harmonics toggle on the stage are replaced: masks go to Body (ruling 5), Harmonics goes to Body as a lens (ruling 40).
5. **3 December, five levels, against ruling 248.** `DECISIONS.md` 3 December: five levels to every challenge, one coherence point each. `TDD_INVENTORY_AND_GAPS.md` records "now 3 levels of 21 days" (`BUILD_STATUS.md` item 12, ruling 248). His 19 December agreement is three challenges per ritual, five levels each. Read the ritual data before wiring M2 and name the one the code follows.
6. **15 November and 18 December, the voice's name.** The 15 November mark rule names Source AI; 18 December ruled SeaQ; 19 December spells SEAQ and splits it from CQ the score. Only the shown name moves.
7. **Never a count against a total.** No percent on a seat, no total beside the question dots, CQ shown as a value; the CQ 100 goal is drawn nowhere.

## 7. Renames waiting on the hold

These need the design thread's go-ahead, because `CLAUDE.md` and `DECISIONS.md` are held:

- `DECISIONS.md`: a 19 December entry for SEAQ (the character, "ocean of questions") and CQ (the score only), updating the 18 December "Source AI and SeekQ both become SeaQ" entry, spelling settled (5.2 item 14).
- `DECISIONS.md`: the 19 December Avatar rulings in section 2, Harmonics to the Body lens and Boundary staying included, and the 27 November Summary entry marked overridden in part by ruling 20.
- `CLAUDE.md`: the 15 November paragraph "Source AI's own self-initiated content is marked" says SEAQ for the shown name; identifiers keep their spelling.
- `CLAUDE.md`: the Avatar notes say the page carries no energetic layers, no masks and no Harmonics, and that tab 13 folds into it once M6 lands.
- `engine/data/gloss.js` (not held): `'layers'` and `'auric field'` stop being reached from the Avatar; the seven point meanings in his words are added.

## 8. Wireframes that need a redraw

Ruling 40 moves Harmonics off the Avatar. Measured by comparing the top row's pixels against frame 02: frames 01 to 07, 09, 10 and 12 draw Harmonics in the Avatar's top row (01 and 10 dimmed under a pop-up or band); 08 and 11 have other layouts there and were not checked by eye. The production brief listed 02 to 04 and 12. They need a redraw with Questions and Boundary only, and are not redrawn in this pass. Until then, read Harmonics in those frames as gone.

Two more frames need a redraw for the same day's rulings:
- Frame 12 draws four tap words (Rarely, Sometimes, Often, Almost always). Answers are spoken (ruling 44), so it shows SEAQ listening and the heard line on screen.
- Frame 10 draws a Complete avatar with its past versions and a read only band. There is no starting over (ruling 45), so it shows a finished setup as a state of the one avatar, not a saved copy.

## 9. Out of scope

- The torus, Auric field, Energy body, Kundalini and masks: the Body page (`BODY_HANDSHAKE.md`).
- The Harmonics screen's own content and sound: unchanged; only its door moves (M9).
- The held Character page and the hidden Archetypes view.
- The Compass's own avatar, a circle lit by CQ (21 November).
- SEAQ in the funnel quiz (rulings 43 and 46): its own build in `funnel/`, Core 10 not yet on main. When it is built, a step before the funnel ends introduces SEAQ as the one that guides the person through the questions (not the first screen, not the first few frames), in the funnel's source copy and then its built `funnel/dist/` files (never hand edited), under the voice rules: no em dashes, the old word for the questions never shown, meanings on hover and tap, no captions.
- Any model call carrying a person's answers, and any speech path that reaches OpenAI (ruling 262).
- A tap fallback for the questions, unless he asks for one.
- Past avatar versions, a fresh blank avatar, or any start over (ruling 45).
- History on the server; the archive is device only.
- Points, marks or levels from Whole (15 November: no rewards).
- Phone width: not drawn. Keep 390 working; no new phone design in this pass.
- The Boundary view's own design: it stays as it is, only its button moves into the top row.

## 10. Done checklist

- [ ] Hold status confirmed with the design thread before any held file is touched
- [ ] S1 to S7 merged, each with its gates green and a `WHATS-RUNNING.md` line
- [ ] No layer, mask or Harmonics control on the Avatar page; the Body page still draws them
- [ ] The seven points read Root, Sacral, Solar plexus, Heart, Throat, Third eye, Crown; meanings on hover and tap only
- [ ] Left rail: Questions and Boundary across the top, then Whole and the seven seats, unfurling, any number open, remembered on the device
- [ ] Ritual rings beside each seat tag: three arcs, five levels, last state held, no number
- [ ] Whole selected on landing; Summary opens on Running, four paragraphs, SEAQ's line last
- [ ] Seven Summary pages in order; no Loop or Path page; a seat narrows the reading
- [ ] `tests/psychepanel.js` D and `tests/insightrail.js` PAGER changed in the same commit as the build they describe
- [ ] Questions asked by SEAQ and answered by speaking over a path that satisfies ruling 262, written through `iqAnswer`, tab 13 folded, integer unchanged
- [ ] No start over or new avatar control anywhere; finishing setup leaves the one avatar and its history intact
- [ ] SEAQ's mark with the pulsing red ring, still under reduced motion, until setup is finished
- [ ] The first run opens for every new person; no skip a person can see; the developer switch hidden; `selectedGroundId` and `tutorialCompleted` sent again
- [ ] First visit pop-up fills `pairs[].be` and `.notbe`; never returns by itself
- [ ] Colour only when something is off, one chakra colour per seat, red for Root
- [ ] Harmonics opens from the Body page's left rail as a lens
- [ ] The daily record stores names; history starts the day it ships; archive on the device, carried by `pExport`, failures through `status()`
- [ ] Every new field validated at `validateProfile`, refused by name, never clamped
- [ ] Every SEAQ line passes `srcLineOk` and carries the one mark; nothing spoken but fixed question text
- [ ] SEAQ is the shown name; identifiers unchanged; `CLAUDE.md` and `DECISIONS.md` updated once the hold allows
- [ ] Wireframes in section 8 redrawn (Harmonics gone, frame 12 spoken, frame 10 one avatar)
- [ ] Shots at 1600 and 390 looked at; no em dash, no bare count of all addresses, the old word for the questions never shown
- [ ] Live on atuned.world, the build's `data-build` naming the merge
