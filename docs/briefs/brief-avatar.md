# Avatar brief

19 December 2026. The Avatar notes in one place, for the marketing and design team. Three parts, plus the build handoff in row 4, in the order a reader needs them: how the system works today, what is still open, and which technical design documents cover it and where they stop.

Twelve wireframes sit with this brief: `docs/design/avatar/wireframes/` (pictures `01` to `12`, and `avatar-wireframes.html` to page through them). They are shown as thumbnails on the Development page of the production board, `docs/design/board/development.html`.

| Part | Source file | Use it for |
|---|---|---|
| 1. System map | `docs/design/avatar/AVATAR_SYSTEM_MAP.md` | What the Avatar tab does today, read off the code |
| 2. Open questions | `docs/design/avatar/AVATAR_OPEN_QUESTIONS.md` | Nine decisions the owner has not made. The team pick ships and is flagged if no answer comes |
| 3. TDD inventory and gaps | `docs/design/TDD_INVENTORY_AND_GAPS.md` | Every technical design document, which one is live, what the build does not do yet |
| 4. Build handoff | [`docs/design/avatar/AVATAR_HANDSHAKE.md`](../design/avatar/AVATAR_HANDSHAKE.md) | For the thread that builds the page: every 19 December ruling with its frame, the build order, data, open picks and a done checklist |

---

## Part 1. System map

## The Avatar system, mapped

Audit of 19 December, on branch `claude/body-brief` at `0632a6ec2`, read off `atuned_src/` and the built `source.html` run in Chromium at 1600 by 1000 (one shot at 390). Read only on code. Every claim names the function it was read from. Pictures are in `shots/`, named below.

**The one sentence.** The Avatar tab is a working, well wired becoming tool (who you are releasing, who you are becoming, the sniffer, the release queue, Whole, Harmonics, Boundary, masks, four field layers) that does not yet show a person their avatar getting better: the improvement lives in a number in the right rail, and the figure on the stage barely changes when a release lands.

---

### 1. Where it sits

| Thing | Value |
|---|---|
| Tab integer | `TAB.INTAKE`, 5 (`engine/core.js` line 172). The integer's name is history; the door reads Avatar |
| Bar entry | `{k:TAB.INTAKE, id:'iq', nm:'Avatar', cls:'tab-intake', sec:'play'}`, in Play after Compass, before Energetics |
| Host | `#iq`, painted into `#avbody` by `renderAvatar()` |
| Views | `AV.sub`: `becoming` (home, no pill since 11 December), `harm` (a switch over Becoming), `purpose` (Boundary, no rails), `arch` (Archetypes, hidden by `AV_ARCH_SHOWN=false`, 18 November) |
| Opened from | the bar; Discover's Avatar, Boundary and Masks cards (`storyui.js` `stavatar`, `stboundary`, `stmasks`); a drill (`drills.js` line 1945) |
| Repaint guard | `avSig()` fingerprints charge, entries, pairs, rituals, done count, intake answers, plan tier and status, identity, purpose. `avRefresh()` repaints only when it moves |

### 2. What the person sees, stage by stage

| Stage | On the stage (centre) | Left rail | Right rail | Shot |
|---|---|---|---|---|
| **Nothing entered** | The Body figure on its dark ground, points dashed; the Layers ring and the Field's six moves beside it; Child mask as an empty grid, charge dash | Point (seven point picker, Ground selected, Charge, Cleared, Held all dash), To release box, Your story / Intake questions, Connections, Mask | Insight lists Where to start, then Source AI's question with Answer and Pass. Summary says "Write a story at a point and your avatar adds up here." | `01-blank-becoming.png` |
| **A pair written, no release yet** | The point at that seat grows with its charge; nothing else on the stage moves | The release line lit with the words the sniffer scored; tags (for example Sad and Happy) with counts; Add a tag | Source AI asks the next point's question. **Whole still reads a dash**, because Whole counts acts, not words (section 5) | `14-own-pair-written.png` |
| **A worked example with a reading** | Points sized by charge, lit by closure; mask hero with its charge arc (Child 19 percent) | Point values, mask Charge, Stories, Saboteurs | Summary: Whole 9 percent, Held, Lead (Adult); every point's tags; Potential slider; Energy dials; Release and Become; Release first queue | `04-loaded-becoming.png`, `19-loaded-rail-*.png` |
| **A point picked** | That point lit on the figure; the mask hero turns to the mask worn there (Heart reads Believer) | Point drill for Love, the pair's two poles (Sad to Happy) | Source AI's question for that point | `12-loaded-seat-heart.png` |
| **A mask picked** | Hero redraws for that mask: one square per story, one block per saboteur, arc for charge | Mask section for it, hover tells where it is worn | unchanged | `11-loaded-mask-*.png` |
| **Layers on** | Toroidal field (stacked rings), Auric field (a band round the figure), Energy body (point cloud), Masks (patches on the figure) | unchanged | unchanged | `07-loaded-layer-*.png`, `08-loaded-all-layers.png` |
| **Harmonics on** | Stage stands; a card under it: composite in hertz, Play, seven point tones, the timeline strip | unchanged | unchanged | `09-loaded-harmonics.png`, `02-blank-harmonics.png` |
| **Boundary** | No rails. Purpose hexagram (Spirit and Body triangles), six sides (Alone, Partner, Friends, Coworkers, Community, Family), unified purpose line | none | none | `10-loaded-boundary.png`, `03-blank-boundary.png` |
| **After a release** | `avWatch` repaints once the run lands: point sizes, Whole, Harmonics frame. No moment marks the change | the point's Cleared and Held move | Whole moves | none (needs a timed run) |
| **Monthly review** | none | none | Become shows Still true, I changed it, Complete (`avIdHTML`, `avatarDue`) | none |
| **Phone, 390** | Avatar, Mask, Summary panes switch (`AV_PANES`); figure then Point lent under the stage | lent under the stage | Summary pane | `18-loaded-390.png` |

`13-archetypes-hidden-devonly.png` is the hidden Archetypes view, reached only by flipping the flag in dev, kept for the record.

### 3. Every file, and what each does

#### Renderers (`atuned_src/ui/`)

| File | Lines | Job | Key functions |
|---|---|---|---|
| `avatarui.js` | 4008 | The page. State, stage, rails, writer, layers, release watch | `renderAvatar`, `avState`, `avHero`, `avFigMount`, `avFigScene`, `avFigAura`, `avFigLaysHTML`, `avFigBind`, `avPickSeat`, `avPickHTML`, `avSides`, `avBox`, `avSeatAdd`, `avTagSet`, `avRuleSet`, `avRuleTick`, `avWatch`, `avSig`, `avRefresh`, `avFigWake`, `avRailPaint`, `avSumHTML`, `avSumPaint`, `avNrgPaint`, `avInspPaint`, `avPotHTML`, `avIdHTML`, `avShedHTML`, `avPurposeHTML`, `avAiHTML`, `avAiPaint`, `avAiStep`, `avDilHTML`, `avQueueAll`, `avRituals`, `avCycles`, `avRunning`, `avMaskLoad`, `avBecomingNow`, `avFieldLend`, `avDetPlace`, `avPanePaint` |
| `avmask.js` | 463 | The mask half of the stage and the Mask rail section | `avMaskStage`, `avmkHero` (eight bit mask through `bmMaskRead`), `avmkSigns`, `avmkLink`, `avmkLens`, `avMkInHTML`, `avMkInPaint` |
| `avharm.js` | 561 | Harmonics: frames, glyph, strip, Play, Source AI's milestone lines | `avhFrames`, `avhStage`, `avHarmHTML`, `avhGlyph`, `avhPlay`, `avhStop`, `avhBind`, `avhGuard`, `avhNext` |
| `avdials.js` | 314 | Energy dials: Vitality, Awareness, Will, Radiance | `avDialsHTML`, `AvDial`, `avDialsBind`, `avdBreath` |
| `chcloud.js` | 1204 | The scene the layers draw in (from the held Character page) | `CHC.Scene` with `ov={cloud, torus, heat}`, `auraOf`, `maskLoad`, `maskCols` |
| `character.js` | 668 | The held Character page; lends `chData(r)` and the mask signs `chMaskSvg` | `chData`, `chMaskSvg`, `chSentence` |
| `map.js` | (Body) | The figure itself: one renderer, two hosts | `bmRender`, `bmMaskRead`, `BMVIEW.avfig`, `BMOVTOK`, `bmOneTop` |
| `ritstage.js` | | The Ritual page reads the avatar | `ritAvHtml` (Kept rings, `avCycles`), Suggested list (`avRituals`), Running (`avRunning`) |
| `storyui.js` | | Discover's Avatar card and the doors in | `stmkAvatar`, `stavatar`, `stboundary`, `stmasks`; the Imprints avatar lane (`avatarRank`) |
| `insightui.js` | | On Becoming, Insight is Source AI's question | hands the panel to `avAiPaint` (line 545) |
| `cone.js` | | The Compass draws its own "avatar": a circle lit by CQ | `avAt` (line 2170), ruled 21 November |
| `loopread.js`, `summarypanel.js` | | Not Avatar code. Your patterns block on Summary, and the parent to address tree on Summary. Named because the audit was asked to read them | `loopHtml`, `summaryPanelHtml` |

#### Engine (`atuned_src/engine/`, host free)

| File | Job | Key functions |
|---|---|---|
| `avatar.js` | Pairs, identity, review, Whole, Potential, marks and ranking, purpose and boundary, timeline | `avatarBlank`, `avatarStatus`, `avatarEnsureIds`, `avatarReview`, `avatarComplete`, `avatarMoveSide`, `avatarGap`, `avatarDue`, `wholeOf`, `wholeDays`, `wholeSay`, `avatarBecoming`, `avatarPotential`, `avatarMarks`, `avatarRank`, `avatarWhy`, `purposeRead`, `boundaryCount`, `boundaryCross`, `avatarTimeline` |
| `charfield.js` | The physics under the layers | `addrField`, `seatField`, `charSeatState`, `torusField`, `torusRadiusAt`, `auricField`, `auraAt`, `chordOf`, `charOscillation`, `CHAR_SEAT_Y` |
| `harmonic.js` | The harmonic signature | `ahsOf`, `ahsSc`, `ahsNow`, `ahsMove`, `ahsSay`, `ahsVoices` |
| `schema.js` | The boundary for `p.avatar` and `p.purpose` | `validateProfile` avatar block (lines 1810 to 1866) |
| `plan.js` | Tier locks the layers read | `SIGHT.torus` (two), `SIGHT.aura` (three), `SIGHT.ebody` (four) |
| `practice.js` | Challenge done days, `p.practice.chal`, which Whole counts | `chalRows` |
| `progress.js` | Points. The avatar is never scored ("A reading is never a score") | `PG_RATES`: story day, first address, ritual day, challenge level |
| `rise.js` | The Kundalini rise. Engine only, no surface | `riseRead`, `riseFrom` |
| `ritex.js`, `affirmgen.js`, `daily.js` | Worked example avatars; Become lines into affirmations; the daily summary reads the avatar | `ritexAvatar`, affirmation from `pairs[].be` |

#### Tests that hold it

`tests/becoming.js`, `avatarwhole.js`, `avstage.js`, `avstage3c.js`, `avharm.js`, `harmtone.js`, `harmtonepage.js`, `dashavatar.js`, `avatarpurpose.js`, `avatargraph.js`, `avatargraph-runtime.js`, `avatargraph-ui-contract.js`, `torusaura.js`, `locks.js`.

### 4. What it reads from the record

| Field | Written by | Read by |
|---|---|---|
| `p.avatar.pairs[]` `{id, be, notbe, seat}` | `avSeatAdd` (the Story page's own commit: `undoPush`, `applyStory`, `verpApply`, `leanApply`, `saveYou`, a story entry, `pSave`, `pSnap`) | `avState`, Ritual page, Discover card, daily summary, affirmations |
| `p.avatar.name, title, description, version, status, reviewedAt, shedName, shedDescription` | `avIdBind`, `avShedForm`, `avatarReview`, `avatarComplete` | Become and Release headers, the monthly look |
| `p.avatar.arch` (1 to 5 ratings), `load0` (weight when written), `tags` | archetype rating (hidden), `avSeatAdd`, `avTagSet` | ranking (`avatarMarks`), Whole per point closure, tags |
| The daily rule | `avRuleSet`, still **beside** the record under `atuned-avatar-side` (S7 not built) | `avRuleTick`, `avDo` |
| `p.purpose` (six sides, values, spirit and body triangles) | `avPurBind` | Boundary view, `boundaryCross` |
| `p.meter.unique` | the release run | `wholeOf` released and reframed halves |
| `p.rituals`, `p.practice.chal` | the Ritual page, challenges | `wholeDays` (practised), `avCycles` |
| `p.history[].sc` | `snapshot()` at every commit and release | Harmonics frames (`avhFrames`) |
| `p.plan` | billing | layer locks (`lockSees`) |
| Browser store only | | `atuned-avatar-layers` (which layers are on), never the record |

### 5. How a release changes it

1. A press on Release first (`data-avfirst`), a point's rule (`data-avdo`), or a banked row (`data-avbrel`) calls `relPick(...)` then `avWatch(fromRule)`.
2. `avWatch` polls `RUN` every 400 ms; when the run is done (and not halted) it ticks the rule's day and calls `renderAvatar()`.
3. The repaint reads a new `compute()`: point size (`AV_PT_R` grown by weight), point light (`--q` from closure), Cleared and Held, Whole (`wholeOf`, new keys in `meter.unique`), a new Harmonics frame (new `history` row), the layers' scene (`chData`).

**What Whole counts, exactly** (`engine/avatar.js` `wholeOf`, 18 November): distinct release lines opened (35 percent), distinct reframe lines opened (35 percent), distinct days a ritual or challenge was marked done, up to thirty (30 percent). It never falls for a miss. **It does not read the avatar's pairs at all**: writing who you are becoming moves nothing, and a release on a pattern the avatar never named moves it the same as one the avatar named.

### 6. Every control

| Control | Selector | Does |
|---|---|---|
| Harmonics switch | `[data-avsub="harm"]` | Card under the stage; second press closes |
| Boundary switch | `[data-avsub="purpose"]` | Boundary view; second press returns |
| Point picker (7) | `.avin-pick`, `[data-avsat]`, `[data-avpt]` on the figure | Picks a point; menu turns to its story |
| Layers ring | `[data-avlays]` | Opens the card of four switches |
| Layer switches | `[data-avlay="torus|aura|ebody|masks"]` | Draws that layer; locked ones greyed at full size |
| The six moves | `#actbar`, lent from the Field into `#avsix` | The Field's own six |
| Mask signs (5) | `[data-avmask]` | Hero turns to that mask; hover previews |
| Story / Intake faces | `[data-avface]` | Your story or Intake questions (with two moral dilemmas, `AV_DILEMMA`) |
| Release and embody boxes | `[data-avf]` | Lit as typed; the sniffer reads on a pause |
| Add to your avatar | `[data-avadd]` | Commits the pair |
| Tags | `[data-avtag]`, `[data-avtagoff]`, `[data-avtagadd]`, `[data-avtagq]` | Find stories, take off, add from the lexicon |
| Source AI | `.avai` in Insight, Answer and Pass | The question for the point; the answer fills the box |
| Rule | `[data-avrule]`, `[data-avstop]`, `[data-avdo]` | A day, a week or two weeks of one practice |
| Release first | `[data-avfirst]` | Runs the avatar's own order |
| Ritual from Become | `[data-avbrit]` | Opens the ritual builder with that practice |
| Affirmation | `[data-avbline]`, `[data-avbthat]` | Opens the affirmation writer |
| Potential | `[data-avpot]` | Preview with a share of banked charge released; springs back |
| Identity, review | `.avi` buttons | Name, title, sentence; Still true, I changed it, Complete |
| Save as a file | `[data-avsave]` | `keepFile()` |
| Harmonics Play, strip | `avhBind` | Sounds the signature; rewinds to a past frame |
| Boundary sides | `avPurBind` | Six sides, three values each |

### 7. Layers (`AV_LAYERS`)

| Key | Name today | Lock | Drawn by | Reads |
|---|---|---|---|---|
| `torus` | **Torus** | tier two | `CHC.Scene` `ov.torus`, fitted by `avFigFit` | `chData(r)`, `torusField` |
| `aura` | Auric field | tier three | `AV_AURA_SVG` band, `avFigAura` | `auricField` via the scene's `sc.aura`, `sc.bio` |
| `ebody` | Energy body | tier four | `CHC.Scene` `ov.cloud` | `addrField` |
| `masks` | Masks | open | the Body renderer, `BMVIEW.avfig.on.masks` | `bmMaskRead` |

Off by default, chosen per viewer in the browser store. With every layer off no scene is made. At a past Harmonics stop the lens wears `.was` and draws no layer.

### 8. How it connects

| To | How, today |
|---|---|
| **Body** | One figure, one renderer: `bmRender` draws into `#avfig`. Masks layer is the Body's Masks overlay. Layer locks are the Body lens locks |
| **Story** | A pair commits as a story entry through the Story page's own steps. Discover's Avatar card reads `avBecomingNow`. Imprints leads with the avatar's lane (`avatarRank`) |
| **Ritual** | Ritual page reads `avCycles`, `avRituals`, `avRunning`. Ritual done days move Whole. Become opens the builder. The daily rule is still beside the record, not a ritual step |
| **Insight** | On Becoming, Insight is Source AI's question (`avAiPaint`); the Chain sits under it |
| **Compass** | No data link. The Compass has its own "avatar", a circle lit by CQ (ruled 21 November) |
| **The loop** | Writing a pair is discover, the stage is play, a rule or ritual is flow, a challenge level is embody. Nothing on the page draws the circle or says where in it the person stands |
| **Challenge levels** | A challenge done day counts as a practised day in Whole; each level adds one CQ point (3 December ruling, 5 December build) |
| **Points and marks** | The avatar is never scored (`progress.js`). Writing a pair is a story day, one point, through the story commit. No mark names the avatar |
| **Harmonics** | `ahsOf` over the seven clear shares; one way, never fed back into CQ (12 December) |
| **Energetics** | No link. Still on the bar; the Body package folds it into the Body |

### 9. What the owner has ruled (quoted, dated)

| Date | Ruling | Where |
|---|---|---|
| EI | "Let's do the seven seats, I like that, we can even call it that." The avatar is the seven seats, not the body. "this is about becoming, the stories we tell ourselves about what we're not and what we want to become" | DECISIONS line 1887 |
| 20 September | Discover, play, flow, embody is the spine; the avatar is the centrepiece; a circle, never a list | CLAUDE.md |
| 27 September, HG | "the centre panel is our hero element, and the avatar page is really about building the avatar ... the percent complete, that's good" | DECISIONS line 2151 |
| 27 September, JP | "go from root to crown ... set up rules for affirmations or releases ... three cycles, three revolutions per cycle" | DECISIONS line 2325 |
| 27 September, JQ | "on the left side, it's the patterns to release. And on the right side, it's the patterns to embody"; moral dilemmas in the law questions | DECISIONS line 2325 |
| 15 November | Whole is "a measure of what was done, never a reward. No points, no levels, nothing unlocked by it" | `engine/avatar.js`, DECISIONS line 5245 |
| 18 November | "Whole" is the Avatar's percent; "Seat" and "chakra" become point | DECISIONS lines 3844, 4343 |
| 18 November | "when a ritual is marked done, it should move the slider" | DECISIONS line 4378 |
| 18 November | Avatar layers follow the tiers: torus two, auric field three, energy body four (the team's reading of "The avatar tiers is for the avatars for tier") | DECISIONS line 4382 |
| 18 November | Purpose loses both rails; Archetypes hidden: "I don't know what it's for" | DECISIONS line 4065 |
| 17 November | Character page held: "we won't have time to get the other, like the torus field and the energy body and the auric field" | `engine/core.js` TABDEF comment |
| 21 November | Compass: "your avatar is simply a circle representing your field and the radiance of that glow determined by your CQ" | `ui/cone.js` line 2170 |
| 3 December | Five levels to every ritual challenge; Masks open to every tier; CQ from behaviour left open | DECISIONS line 5241 |
| 3 December | A challenge level is one coherence point, provisional | DECISIONS line 5228 |
| 6 December | "the avatar and the masks are on the same center screen. The avatar silhouette is to the left, the masks are to the right. Pertinent information goes in the left rail. Summary information goes in the right." | DECISIONS line 5438 |
| 11 December | Red pen: the ring and its Whole track off the stage, "you've got nothing beneath the body"; no Avatar pill; the six moves under the Layers ring; Harmonics "a button that can be toggled on and off" | `avatarui.js` comments at `AV_FIG_RING`, `avSubsPill`, `avFigLaysHTML`, `renderAvatar` |
| 12 December | The harmonic layer is a real derived reading, still one way | DECISIONS line 5458 |
| 19 December | The torus is "a torus field. Starting from the feet to the crown of the head, and it goes out from there"; Avatar keeps its layers on the same renderer | `docs/design/BODY_BRIEF.md` lines 95, 467, 476 |

### 10. Built, stubbed, missing

#### Built and working

- The pair writer, the sniffer reading it live, tags, the release queue ordered by the avatar (AVS4), per point held and pull counts (AVS5).
- Identity, the release name, the monthly review with Complete (S2, Stage 3c).
- Whole, from acts, with rituals and challenges counted.
- Harmonics: frames, rewind, Play, milestone lines.
- Boundary: purpose hexagram and six sides (S3 write path).
- Masks beside the figure, read through the Body's own `bmMaskRead`.
- Four layers on the Body's own figure, tier locked, off by default, stopping under Quiet.
- Energy dials, Potential slider, Save as a file, phone panes.
- Two moral dilemmas under Intake questions.

#### Stubbed or kept dark on purpose

- `AV_FIG_RING=false`: the ring, its seven satellites and the Whole arc, still in code (`avRing`, `avLines`).
- `AV_ARCH_SHOWN=false`: Archetypes, ratings still validated and exported.
- Cycles, Rituals and Running cards: off this page since 21 November; their functions feed the Ritual page.
- `engine/rise.js`: the Kundalini rise has no surface; tier two in the table with `built:false`.
- The daily rule: beside the record until S7.

#### Missing against "the avatar is the centrepiece"

1. **The avatar does not visibly improve.** Whole is a rail number. The stage shows charge (point size) and closure (point light) but a release lands with no moment: `avWatch` repaints, nothing marks before and after. Since 11 December no ring or arc sits on the stage.
2. **Whole ignores the avatar.** `wholeOf` counts every release, reframe and practice day, whatever the pairs say. Writing who you are becoming does not move it; becoming that person is not measured against the person described.
3. **The loop is not on the page.** Nothing draws discover, play, flow, embody as a circle or says which quarter the person is in, though `progress.js` already scores one act per quarter.
4. **Ritual markers per point (TDD section 17) are not drawn.** The point picker shows a tick for a story written, not the rituals working on it.
5. **The ritual link is one way.** The rule is not a ritual step (S7); rituals read the avatar, the avatar does not show the rituals.
6. **No layer for the Kundalini**, which is ruled tier two and has engine math.
7. **Becoming read model (S5), decisions (S6), evidence, alignment, regulation (S10 to S15)** are not built; there is no `engine/becoming.js`.
8. **No mark or milestone names the avatar** (ruled: no rewards from Whole; marks are a separate shelf and none points here).
9. **An empty Masks layer says nothing.** On a profile with no placed stories the Masks switch turns on and nothing draws (`07-loaded-layer-masks.png`).

### 11. What contradicts the Body package

| # | Avatar today | Body package | Fix |
|---|---|---|---|
| C1 | `AV_LAYERS` names `torus` "Torus"; gloss `'layers'` says "the torus, the auric field and the energy body" | Toroidal field, one word per concept (G6, `BODY_HANDSHAKE.md` item 3) | Rename the label and the gloss; key `torus` stays |
| C2 | The torus draws as stacked horizontal rings (`07-loaded-layer-torus.png`) | "A true torus, feet to crown and back" (owner, 19 December) and one renderer for both | The Avatar takes the new Toroidal renderer the same commit |
| C3 | Auric field is one band between two ellipses (`AV_AURA_SVG`) | Thin colour bands hugging the outline, dominant colour outermost | The Avatar takes the band renderer |
| C4 | Energy body is a plain point cloud | The collapse rule reaches the Avatar's Energy body in the same commit (handshake step 6) | Same commit as the Body |
| C5 | Lead mask is `avMaskLoad` over `CHC.maskLoad` of the nine child charges | One `maskLead(r)` reading `r.maskRing[].w` (handshake item 8) | `avMaskLoad` stops calling `CHC.maskLoad` |
| C6 | Mask colours are `CHC.maskCols` | Body: each mask wears its first seat; handshake keeps `maskCols` on the Avatar | Same mask, two colours on two pages: open question 4 |
| C7 | No lean function; layers read `chData`'s `bandIg` | `lensLean(r)` feeds Balance, Auric and Toroidal; lens renderers read `r.seats` and `chordOf(r)`, never `chData`'s `bandIg` (handshake item 10) | The Avatar's scene feed moves with the Body's |
| C8 | Gloss `'auric field'` says "each seat's colour" | "Seat" became point (18 November) | Reword |
| C9 | Gloss `'layers'` lists three; the card carries four (Masks since 11 December) | Brief rewrites the layer glosses | Reword to four |
| C10 | The Mask hero keeps one square per story | Body drops story dots, keeps them on the Avatar (gap list item 3) | Consistent by ruling; named so nobody "fixes" it |
| C11 | Energetics is still on the bar, right of Avatar | Body folds Energetics into the Body | Lands with the Body fold; the Avatar loses its right neighbour |

### 12. Other findings

- **Two sets of names for the seven points on one page.** The Point section says Ground, Pleasure, Drive, Love, Speech, Clarity, Meaning (`AV_AREAS`, "placeholders for his ruling"). The Field section on the same rail says Root, Sacral, Solar, Heart, Throat, Brow, Crown. One word per concept is broken on one screen.
- **"Avatar" means two things.** The tab's figure, and the Compass's CQ circle (ruled 21 November). Not a defect by ruling; any copy that says "your avatar" has to say which.
- **Whole on a written but unreleased record reads a dash**, correct by the rule, but the person just did the page's main act and sees nothing add up.
- **Lead and the picked mask disagree in view.** Summary says Lead Adult while the stage shows Child picked. Correct (Lead is the heaviest), but nothing on the stage points at the lead.
- **`lockSees('mask')` reads false** while masks are ruled open; the Avatar's Masks switch is safe only because it carries `open:true`. Any surface that asks `lockSees('mask')` would lock it.
- **No page errors** in any state shot.

### 13. What the TDDs require that is not there

From `ATUNED-becoming-system-TDD.md`, with the slice from `BECOMING-AUDIT.md` section 11.

| TDD section | Requires | State |
|---|---|---|
| 6.2 Avatar schema | ids, version, status, name, title, description | Built (S1, S2) |
| 6.3 Avatar as sniffer input | weighting of avatar words in the read | Partly: `avatarMarks`, `avatarRank` order the release and Imprints; no becoming read model (S5) |
| 7 to 9 Purpose and Boundary | triangles, six facets, write path | Built on the existing shape (S3); non negotiable objects (S4) not built |
| 10 Non-negotiables | state model, tested and established from evidence | Not built (S4, S10) |
| 16 Ritual builder link | avatar rules become ritual steps | Not built (S7) |
| 17 Avatar ritual visualization | per point markers, coloured by intervention type, clickable to Ritual, Protocol, Practice | Not built |
| 18 Regulation | state from signals | Not built (S15) |
| 19 Integrity | intended against observed | Not built (S11) |
| 24 Trace graph | avatar, purpose, boundary nodes and edges | Not built (S12); `avatargraph.js` exists for the avatar's own graph view |
| 29 Avatar page UX | five layers: Identity, Purpose, Boundary, Alignment, Practice | Identity, Purpose, Boundary built; Alignment and Practice not |
| Kundalini (audit Q6) | a drawn, derived bar | Engine only (S9 half done) |

---

## Part 2. Open questions

## Avatar: open questions

19 December. Nine questions, none already answered by a ruling. If no answer comes, the team pick ships and is flagged on the board. The pictures named are in `shots/`.

Not asked, because a ruling already answers them: the ring back on the stage (off, 11 December), points or levels from Whole (no, 15 November), Archetypes (hidden, 18 November), Masks behind a tier (open, 3 December), the torus shape (a true torus, feet to crown, 19 December), the Compass's avatar as a circle (21 November).

---

**1. How should a person see their avatar get better on the stage, now that Whole is only a number in the side rail?**
Team pick: each point on the figure glows brighter as it clears, the Auric field grows with Whole, and after a release the points that changed flash once from before to after.
Picture: `04-loaded-becoming.png` (today the figure barely changes).

**2. Should Whole grow only from work on the patterns your avatar story names, or from all your work?**
Team pick: all your work, as it is built now, because the avatar already puts its own patterns first in the release queue.

**3. Which names should the seven points use on the Avatar page: Ground, Pleasure, Drive, Love, Speech, Clarity, Meaning, or Root, Sacral, Solar, Heart, Throat, Brow, Crown?**
Team pick: the one word names lead with the body place under each (as Point already shows "Ground, the root"), and the Field section on the same page switches to them.
Picture: `19-loaded-rail-avfield.png` beside `04-loaded-becoming.png`, both sets on one screen.

**4. Should each mask wear the same colour on the Body page and the Avatar page?**
Team pick: yes, each mask wears the colour of its first point on both pages (Child red, Preteen yellow, Teen blue, Adult orange, Ideological indigo).

**5. Should the Kundalini, already set at tier two, be a fifth layer on the Avatar?**
Team pick: yes, a fifth switch under Layers, tier two, drawn as current rising round the seven points with the charge on each side.

**6. Should each point show a small mark for every ritual working on it, that opens that ritual when pressed?**
Team pick: yes, one small ring per ritual beside the point in the Point picker, coloured by kind (release, reframe, practice).

**7. Should the Avatar page show the loop, discover, play, flow, embody, as a small circle with today's steps lit?**
Team pick: yes, a closed ring of four in the Summary section: lit for a story written, a look at the stage, a ritual done, a challenge level done.

**8. Now that the Toroidal field, Auric field and Energy body draw on the Avatar, should the held Character page come back or stay folded into the Avatar?**
Team pick: stay folded; the Avatar is the one place the whole person is drawn.

**9. When a person marks their avatar Complete, should the page start a fresh avatar and keep the finished one as a past version they can open?**
Team pick: yes, the finished one is kept read only under its name and date, and the page opens on a blank new one.

---

### Owner rulings, 19 December (recorded in his words)

"Yeah, we're taking the Taurus and we're taking all the energetic stuff off the avatar page. The avatar page is solely focused on the health of the avatar."

What this settles:
- The torus (Toroidal field), the Auric field, the Energy body and the Kundalini leave the Avatar page. They live on the Body page only. The Avatar draws no energetic layers.
- The Avatar page is about the health of the avatar: Whole, the seven points, the story, the loop, rituals on the points.
- Question 5 (Kundalini as a fifth layer): answered, no. Question 8 (Character page): moot, nothing energetic is left to fold. The "Torus" naming clash and the stacked-ring torus gap are closed by removal.
- Question 1 stands, but its pick changes: the Auric field no longer grows with Whole. Points glow as they clear, and changed points flash once after a release.
- Questions still open: 1 (revised), 2, 3, 4, 6, 7, 9.

#### Owner ruling, 19 December, on question 2 (his words)

"I don't understand the question. The avatar needs to be at CQ 100. And the entire system needs to be wired into supporting that. The ritual gets you into the behaviors, the release takes the charge away, um, your desires for your avatar get fed to your ritual, and the sniffer is sniffing for the patterns that are keeping your avatar at being its best and elevates those in the imprints."

Read as the avatar's job and the wiring that serves it:
- The avatar's goal is CQ 100. Every part of the system exists to move the person toward it.
- Avatar desires (the story of who they are becoming) feed the ritual.
- The ritual puts the person into the behaviors.
- The release takes the charge off the patterns in the way.
- The sniffer looks for the patterns that keep the avatar from its best and raises them in the imprints.
- Question 2 is answered by this: not "which work counts" but "the system finds what blocks the avatar and puts it first". Whole stays the distance toward CQ 100. Still to build: the avatar story feeding the ritual, and the sniffer ranking imprints by what blocks the avatar. The audit found the first half partly built (the release queue already puts avatar patterns first).

#### Owner ruling, 19 December, what the avatar is (his words)

"And not just that, it's a person's described ideal sense of self. So if I said I want to be a person who's healthy, eats healthy, is fit, reads 3 books, reads a book a month, saves his money, that kind of stuff, um, those need to get fed into the avatar. And the behaviors become the rituals of transformation."

Read as:
- The avatar is the person's own described ideal sense of self, in their words (healthy, eats well, fit, reads a book a month, saves money).
- Those described traits are the input to the avatar.
- The behaviors those traits imply become the rituals of transformation.
- Joined with the CQ 100 ruling above: described ideal in, behaviors out as rituals, release clears what blocks them, the sniffer raises the blocking patterns, all aimed at CQ 100.
- Open design questions this raises, to ask one at a time: how a person states the ideal (free speech, then the system proposes traits), and who turns a trait into a ritual behavior (team pick: the system proposes, the person confirms).

#### Owner ruling, 19 December, question 3, the seven points (his words)

"Root is about safety, security, courage, bravery, sacral is about fulfilling desires. Motivation, drive, the solar plex is about personal power, heart is about compassion and love, throat is about willpower, and um, yeah, throat, uh, third eye is about perception, and crown is about your connection."

Read as: he answered with the body names and their meanings, not the one-word set.
- Root: safety, security, courage, bravery.
- Sacral: fulfilling desires, motivation, drive.
- Solar plexus: personal power.
- Heart: compassion and love.
- Throat: willpower.
- Third eye: perception.
- Crown: connection.
- Team pick shipped, flagged: the Avatar page names the seven points Root, Sacral, Solar plexus, Heart, Throat, Third eye, Crown, and each one's meaning above is reachable on hover and tap (gloss.js), never printed as a caption. The one-word set (Ground, Pleasure, Drive, Love, Speech, Clarity, Meaning) is retired from the page. Note the old set put "Drive" on the solar point, where he puts drive under sacral and power under solar: gloss text follows his words.
- Still open: 1 (revised), 4, 6, 7, 9, and how a person states their ideal.

#### Owner ruling, 19 December, question 4, masks (his words)

"We don't need the mask here anymore since we have it in the body."

Read as: the masks leave the Avatar page. They live on the Body page only.
- Question 4 (mask colour match across pages) is closed by removal. The "lead mask read two ways" gap is closed on the Avatar side; the Body page owns maskLead.
- The Avatar page now carries no energetic layers and no masks. It is Whole, the seven points, the story, the loop, rituals on the points.
- Still open: 1 (revised), 6, 7, 9, and how a person states their ideal.

#### Owner direction, 19 December, the Avatar page layout (his words, for the crew to kick around)

"So the first center column, we're going to move the boundary. The harmonics, I don't know what I was going to do with that. Let's put that in the left rail top menu. So those will be buttons just like our um, body. Um, and then we've got the one, two, three, four, five, the seven seats. Those are the becoming and the releasing. And I think that that needs to live on the left hand rail. And I need um, my crew to kick this around a little bit because what I'm thinking is on the left hand side with those seven seats, that those are the tags used to those will be tags, and those tags will be the summary of the person's ritual and release. In other words, we can have it change as successful once something's been completed, we can give them a percent to show how often a person's doing it, and where they are in their journey. But the center column now would just be the avatar by itself. And then obviously anything I click on the right hand side, I could talk to source. Sources, I think, important here, not source, CQ. Is important here, having it ask me questions and having it be the vehicle to set up my avatar."

Read as: harmonics become top-menu buttons in the left rail (like Body's lens buttons); the seven seats move to the left rail as tags that summarize each seat's ritual and release (change on completion, a percent of how often, where the person is in their journey); the centre column is the avatar alone; the right rail is Source AI (his words: "Source, not CQ"), asking questions and being the vehicle that sets up the avatar.

#### Owner direction, 19 December, the right rail (his words)

"And then on the right hand side, what I'm thinking about doing is turning that right hand side into it's still the insight panel, but it would be the summary page."

Read as: the Avatar's right rail stays the Insight panel (Source AI asking questions and setting up the avatar) and also carries the Summary page content. This resolves the earlier conflict that Summary sits in the left rail on the live page while the 6 December ruling puts it on the right: it goes right, merged with Insight.

#### Owner direction, 19 December, Summary (his words)

"I just don't know if that's right. What I'm thinking is that it'll consolidate summary into the avatar page."

Read as: he is unsure about the right rail becoming the Summary page. The direction he leans to is that Summary is consolidated into the Avatar page (Summary no longer a separate surface). Exact placement not yet ruled; the crew's notes are being weighed against it.

#### Crew notes so far (advice only, not rulings)
- UX (Dani): avatar alone in the centre works; Source AI in the right rail as the setup vehicle works. Harmonics as lens buttons breaks one-word-per-concept unless it does what lens buttons do on Body. Left rail goes past 30 choices if seat tags sit beside the Point picker and tiles: tags should replace them. Question: what should a Harmonics button change on the avatar?
- Game (Ngozi): tag shows a state ring, share of planned days over the last 14, and one journey word on a closed loop ring. No streak, no decay arrow, window pauses on rest. Question: when a ritual stops for a week, hold the last state or fade back toward named?
- Narrative (June): one question per turn, five at most in the first pass; traits offered one at a time quoting the person's own words, each with Keep, Change or Drop; nothing lands unless Keep. Flags that a percent on a tag runs against the ruled voice ("never a count against a total"); proposes a state word. He asked for a percent, so the pick is both: percent on the tag, journey word beside it. Samples: "Describe the person you are building. Body, food, money, books, people. Your words." / "You said a book a month. Ritual: twenty pages before sleep. Keep it?"
- Technical (Anders): still reporting.

#### Owner direction, 19 December, the tag's progress (his words)

"Or maybe the percent doesn't matter. Maybe there's a visual that shows where it is in its completion."

Read as: no percent number on the seat tags. A visual shows where the seat is in its completion. This also settles the narrative seat's flag (a percent runs against the ruled voice): no number is shown. Team pick, flagged: the tag's progress is a drawn form (a ring that fills around the seat symbol, closed loop of four for discover, play, flow, embody), never a count. Still open: what "done" means for a seat, and whether a stopped ritual holds or fades.

#### Owner direction, 19 December, what "done" is for a seat (his words, hedged)

"So there's 3 challenges per per, ritual, I think."

Read as: each ritual carries three challenges, and a seat's ring fills as its ritual's challenges are done. He said "I think", so it is held as a lean, not a hard ruling.
- Fits the standing 3 December ruling in DECISIONS.md (line 5245): "5 levels to every challenge", each level +1 coherence point. Read together: a ritual has three challenges, each with five levels.
- Team pick, flagged: the seat ring is in three arcs, one per challenge, each arc filling through its five levels; the ring is full when all three are done. Replaces the earlier pick (one cycle plus a release).
- To confirm with him: are the three challenges the same three for every ritual (for example do, hold, teach), or does each ritual write its own three?

#### Owner answer, 19 December, seat ring and challenges (his words)

"Yeah, I agree with that."

Read as agreement with the team pick just put to him: each ritual writes its own three challenges; each seat's ring has three arcs, one per challenge; each arc fills through five levels; the ring is full when all three are done. Now a ruling, not a lean. The ring is calculable: each challenge done fills a third, each level a fifteenth.

#### Owner direction, 19 December, where rituals come from (his words)

"Right, the rituals come from the compass, I believe. So they can either come from the compass or the person's own setup."

Read as: a ritual on a seat has two sources, the Compass, or the person's own setup through Source AI (their described ideal self turned into behaviours). Said with "I believe", so held as a lean. Both sources produce rituals with their own three challenges, five levels each.
- To check in the code before wiring: how the Compass produces rituals today (Compass is tab integer 8; data in engine/data/compass.js) and whether a Compass ritual already carries challenges and a seat.
- Team pick, flagged: a seat tag shows rituals from both sources in one ring set, with a small source mark (Compass or yours) reachable on hover and tap, not a caption.

#### Owner answer, 19 December, a stopped ritual (his words)

"Oh, hold this last date." (read as: hold the last state, the voice transcript wrote "date")

Ruled: when a ritual stops, the seat's ring holds its last state. It does not fade. The 14-day window pauses when the person sets a rest.
- Still open on the Avatar page: where the ritual rings go (three placements on the wireframes), and whether a Complete avatar keeps the finished one as a past version.

#### Owner ruling, 19 December, where Summary goes (his words)

"I think a summary should go in the insight panel."

Ruled (with "I think"): Summary lives in the right rail Insight panel on the Avatar page. This answers the placement left open above and the earlier conflict (Summary in the left rail on the live page versus the 6 December ruling that puts it on the right).

#### Owner direction, 19 December, Summary's own breakdown (his words)

"And have its own breakdown. If you look at the summary page right now, you'll see what's currently there. And I think we just want to, almost like the way that we're doing it with the insight panel, have a way to display all that information."

Read as: inside the Insight panel, Summary has its own breakdown that shows everything today's Summary page shows, paged the way the Insight reading is (one page at a time, page dots), so nothing is lost when Summary folds into the Avatar page. Frame 9 of the wireframes draws it from the real Summary page.

#### Owner direction, 19 December, the seats unfurl (his words)

"The crown, third eye, throat, heart, etc. Those should be. Um, I should be able to unfurl them so they close up or close down. And then I should see the tags that are associated with it if I open it up, and then I should see the challenges that I have associated with that as well."

Read as: each of the seven seats in the left rail opens and closes. Closed: the seat and its ring only. Open: first the tags on that seat (the traits in the person's own words), then the challenges on that seat (three per ritual, five levels each).
- Team pick, flagged: any number of seats can be open at once; the open or closed state is remembered for the person on this device; opening is by press or keyboard, and the seat's meaning stays on hover and tap.

Heard on the call just before, unverified speaker (not typed): "Left rail. The top navigation goes all the way across." Held as a lean: the top navigation row (harmonics, Boundary) runs the full width of the left rail. Confirm before drawing.

#### Owner direction, 19 December, Insight is now Summary (his words)

"So the insight panel is now the summary panel. So have the crew review the current summary panel, and see how that needs to influence the insight panel."

Read as: on the Avatar page the Insight panel and the Summary panel are one panel. The crew reviews today's Summary panel and says how it should shape the Insight panel. Advice only; the Insight panel files belong to the design thread (hold stands).

#### Owner answer, 19 December, seats open (his words)

"Any number at once."

Ruled: any number of seats can be open at the same time. Open or closed is remembered on the device.

#### Owner direction, 19 December, a row for the whole body (his words)

"And I think we need a button for the rail above the crown. That's for the whole body."

Read as: one more row at the top of the seat list in the left rail, above Crown, that stands for the whole body. It unfurls like the seven seats.
- Team pick, flagged: the row is called Whole (matches the avatar's Whole already in the rail), its ring rolls up the seven seats' rings, and open it shows the tags and challenges that belong to the whole person rather than one seat (for example "healthy", "saves money"), then every seat's challenges in one list.
- To confirm: what lives on this row that no single seat holds.

#### Owner answer, 19 December, what the Whole row does (his words)

"That's whole. So the whole, if I click on that, will show me the whole body. If I click on crown, it will show me the elements associated with that. If I click on heart, it'll show me the elements associated with that. If I click on whole, it just shows me my normal summary. Panel. If I click on any of the others, it gives me the summary of what's running there."

Ruled: the left rail drives the right panel.
- Whole (the row above Crown): the right panel shows the normal Summary, the whole body.
- Any seat (Crown, Third eye, Throat, Heart, Solar plexus, Sacral, Root): the right panel shows the elements associated with that seat, a summary of what is running there.
- So the seat list is also the selector for the Insight and Summary panel. This replaces the earlier pick that put whole-person traits on the Whole row: Whole shows the plain Summary and the traits stay on their seats.
- Still open: the Source AI reading of a pressed thing (copy seat: page over Summary, or a page inside it).

#### Crew review, 19 December, Insight is Summary (advice, not rulings)
- UX (Dani): ui/summarypanel.js is the Story tab's tree (a place to act), not the Summary page (ui/summary.js); keep the tree out of the merge. Merge by state: nothing picked shows Summary, a picked thing shows its reading with a way back. Keep Today (fold Load in), Running and Leaning as one page, Loop; rename frame 9 "Chain" to "Path" (Insight already uses Chain for the pattern cascade); Blueprint and Roots as one last page, definitions behind hover. Cut the 8 dots to 5, one row, arrow keys, remembered page. Source AI is a strip at the top, never a page.
- Technical (Anders): both read computeSeen(), one data source. All hosts are written by innerHTML, so Summary needs its own child host (#insum) beside #insight, never inside it. insightrail.js fails on extra dots. Small: #insum host plus a two-way switch, no held files. Medium: Summary sections as pager pages (needs insightui.js, inforail.js, held by the design thread). Large: retire the Summary tab and re-gate funnel, landing, monitor, only after he has seen it live.
- Copy (June): see the copy report above (names Start, Today, Blueprint, Running, Load, Leaning, Roots, Loop, Chain; cut printed captions and counts against a total; mark the Reading as Source AI's own line).
- Open: when a point on the avatar is tapped, does Summary step aside with a back control, or stay with the reading under it? And does the left rail seat list now do that job (his Whole and seat ruling)?

#### Owner direction, 19 December, what Whole is (his words)

"So whole should give me insight on my being, and the work that I do. It acts like the celestial acts like astrology. It tells me what's going on in my life today. And how those energies influence me. And then the next one down is how that influences things like my archetypes, and like I guess I said, you understand, it's the summary panel."

Heard on the call just before (unverified, not typed): "Whole would be a summary of your entire being, right? So we're capturing the celestial, the psychospiritual, the psychological, and the body."

Read as: the Whole row shows the Summary panel as an insight into the whole being and the work the person does, in layers from the top down:
- Celestial first, the way astrology reads: what is going on in your life today and how those energies influence you (the Roots data: Sun, life path, gate).
- Next down: how that influences the layers below it, such as the archetypes. Then the psychospiritual, psychological and body layers (call lean, to confirm).
- Plus the work done (rituals, releases, challenges).
- Team pick, flagged: Whole's pages run in his order, Celestial, Archetypes, Psychological, Body, then Work. This reorders the crew's proposed order (Today, Running, Loop, Path, Blueprint) so Roots data leads, not ends. The copy seat's rule stands: these are Source AI's readings, so marked; the printed definitions go behind hover.
- Open: the exact layer names and their order below Celestial.

#### Owner direction, 19 December, what the Summary panel is for (his words)

"The summary panel is like my daily astrology. Right? So the value of that summary panel is really that it's something that is it's daily information that changes, that provides insight of you, and it has history, so you can go back. But the point of it is to like constantly show you how you operate, show you."

Read as: the Summary panel is a daily reading. It changes every day, gives insight into the person, keeps a history the person can go back through, and its point is to keep showing how the person operates.
- Team pick, flagged: a day control in the panel (previous day, next day, back to today), each day showing that day's reading as it was; the reading keeps the shared Source AI mark.
- Build note: history needs a stored daily record. The TDD review found snapshot() keeps counts, not names (docs/design/TDD_INVENTORY_AND_GAPS.md, gap 4), and the Daily Summary TDD (ATUNED-daily-summary-personal-mirror-TDD.md) is the live spec for it. Past days cannot be rebuilt until that record exists, so history starts from the day it ships.
- Open: how far back history goes (team pick: every day from the first entry, kept on this device).

#### Owner answer, 19 December, "go search ... it's already there" (his words)

"Nope, go search the Mechanics of Being or the Attuned app. It's already there."

Searched. Already ruled or specified, so these two questions are closed and my invented picks are withdrawn:
- Layer order under Whole. DECISIONS.md, 30 November: Root Energetics holds "Celestial (the birth data) and then Psychospiritual ... a working grouping", "for now". DECISIONS.md, 27 November: the Summary is "who I am today and what Source AI is seeing": the Reading, and the left rail is the whole root energetics (birth, Sun, Moon, Rising, Chinese year, numbers, Design profile and gates, roots, domain and two archetypes); "no What is running and no masks". The Reading speaks the stack, the body, the energy, the blueprint (ui/sumtalk.js). DECISIONS.md 23 October, the stack: nerve to super complex, masks, archetype to domain, character on top. So Whole's order is Celestial, then Psychospiritual, then the Reading's four (stack, body, energy, blueprint). My earlier pick (Celestial, Archetypes, Psychological, Body, Work) is withdrawn.
- History depth. ATUNED-daily-summary-personal-mirror-TDD.md section 15: each summary is immutable, one snapshot a day, views Today, 7 days, 30 days, 90 days, Since beginning; compares snapshots, never rewrites them. So the day control follows those five views. My pick (every day from the first entry) matches "Since beginning".
- Conflict to flag: the 27 November ruling struck "What is running" from the Summary; the crew's page "Running" must be dropped or renamed, and the wireframe frame 9 must follow it.

#### Owner direction, 19 December, history depth (his words)

"Maybe we keep a year's worth and then archive the rest."

Read as (lean, "maybe"): the Summary keeps a year of daily readings live and archives older ones. Refines the Daily Summary TDD section 15 "Since beginning" view: Since beginning reads the archive as well, but the day control and the 7, 30 and 90 day views run on the live year.
- Team pick, flagged: archived days are kept, never deleted, and open from a single Archive entry in the day control. Storage: on this device, with the record export (pExport) carrying the archive so nothing is lost.
- Open: where the archive lives once accounts are on (device only, or the person's record on the server).

#### Owner answer, 19 December, where the archive lives (his word)

"Device."

Ruled: the Summary archive lives on the device only. The live year and the archive both stay in the person's own browser, per the standing rule that storage is the person's own browser except the quiz record. Save failures must still be reported through status(). Consequence to name once: a cleared browser loses the history, so the record export (pExport) is the person's backup, and the Summary can offer export but does not send history to the server.

#### Owner direction, 19 December, the first screen (his words)

"So when I land on the avatar page, the first thing I see on that summary screen should be a breakdown of what's running me today."

Ruled: the Avatar page opens with the Whole row selected, and the first page of the Summary is a breakdown of what is running the person today.
- Names once what it overrides: the 27 November ruling struck "What is running" from the Summary, and tests/psychepanel.js D holds that strike. This is new information and it wins; the test changes with the build, not before. It also reverses the crew's advice (frame 9, copy seat) to drop the Running page.
- Reading it two ways, both fit his "daily astrology" words (a daily reading of what is going on today and how those energies influence you): the day's celestial energies, and the pattern running the person (the blueprint, for example "Architect through Warrior"). Team pick, flagged: page 1 is "Running": today's energies first, then the pattern they act through, the kind of line the Reading already writes. Celestial detail (birth data) follows as page 2.
- Wireframe frames 2 and 8 need the page order changed to match.

#### Owner direction, 19 December, page two (his words)

"Go to the next one, it gives me information on the celestial and how that works through me."

Ruled: the Summary's page 1 is Running (what is running the person today, a breakdown). Page 2 is Celestial: the celestial information and how it works through the person. This replaces my page-1 pick that folded today's energies into Running: Running is the breakdown of what is running them; Celestial is its own page after it, with birth data and how it acts through them.

#### Owner direction, 19 December, the pages after Celestial (his words)

"As a composite, psychospiritual, it how it works through me as a composite, stack how it works through me as a composite, body, energy, blueprint. These are all composite. So it'll be text. It'll basically be what CQ is discerning at that level."

Ruled: after Running and Celestial, the Summary pages are Psychospiritual, Stack, Body, Energy, Blueprint. Each is a composite in text: how that level works through the person, as one reading, "what CQ is discerning at that level". So these pages are written text, not tiles or bars.
- Read as: the text is Source AI's own composed reading, so it carries the shared mark and passes srcLineOk / srcVetLine before it is shown. It reads off the same engine reading (computeSeen) the Reading uses; the four current Reading paragraphs (stack, body, energy, blueprint) are the existing text for four of the five. Psychospiritual's text is new (today it is the Awareness section on the Field).
- Order: Running, Celestial, Psychospiritual, Stack, Body, Energy, Blueprint, then Loop and Path.

#### Owner answer, 19 December, what Running lists (his words)

"What's running today should be full composite of everything running through me."

Ruled: page 1, Running, is the full composite of everything running through the person today, across every level (celestial, psychospiritual, stack, body, energy, blueprint), as one reading. It supersedes the pick that listed only the loudest patterns. The five pages after Celestial then go one level deeper on each part of it.
- Written text, Source AI's own composed line (shared mark, srcVetLine). One short composite, not a list of tiles.

#### Owner direction, 19 December, how Running reads and a new lens each day (his words)

"Parent to child, and then source is discerning what it's seeing. And every day the thing updates, it's providing you another lens."

Read as:
- Running reads in an order, parent to child (the stack from the top parent down to the child, the same parent to address tree the Summary already carries), and then Source AI says what it is discerning in what it sees. So the composite is a descent with Source AI's own reading closing it.
- Every day the panel updates and gives the person another lens: the same person read a different way each day. Lean, not yet defined.
- Team pick, flagged: the lens is a fixed rotation of ways to read the same composite (for example by seat, by pattern, by body place, by the day's celestial), one per day, and the day control shows which lens each past day used. Open: what the lenses are and whether Source AI or the rotation picks.

#### Owner answer, 19 December, how long Running is (his words)

"Let's try 4 paragraphs."

Ruled (a trial, "let's try"): Running is four paragraphs. Team pick, flagged: the four follow his parent to child order and close on Source AI: (1) the celestial and the psychospiritual, the top of what runs the person today; (2) the stack, parent to child; (3) the body and the energy, where it lands; (4) the blueprint, then Source AI's own line on what it is discerning. Each paragraph is Source AI's composed text, marked, and passes srcVetLine.

#### Owner direction, 19 December, the point of the reading (his words)

"And the intention is to get to the behavior and the mechanics, right? So it's not just how it runs through you, but it's to, in the end, we're holding up a mirror and we're giving people information on how to see themselves."

Ruled as the intent of the Summary: a mirror. The reading does not stop at how things run through the person; it ends at the behavior and the mechanics, so the person can see themselves. This matches the Daily Summary TDD's own name (Personal Mirror).
- Team pick, flagged, refining the four paragraphs: (1) celestial and psychospiritual, what runs today; (2) the stack, parent to child; (3) the behavior, what it looks like in the person's day, in body and energy; (4) the mechanics, how the pattern works, closed by Source AI's own line on what it is discerning. Behavior and mechanics are the end of the reading, not an extra page.
- Wording rule (copy seat): mechanical and precise, physical metaphors, never a diagnosis; the mirror shows, it does not tell the person what to do.

#### Owner answer, 19 December, Loop and Path pages (his words)

"I don't think we need them."

Ruled: no Loop page and no Path page on Whole. The Summary's pages are Running, Celestial, Psychospiritual, Stack, Body, Energy, Blueprint (seven), plus Start on a blank avatar. The standing rule that the four (discover, play, flow, embody) close as a circle wherever they appear together stands; this only means they are not a Summary page. The chain (ideal, ritual, release, sniffer) is carried by the Source AI strip and the seat tags.

#### Owner answer, 19 December, what a seat's page shows (his words)

"Narrow to the forming of that seed."

Read as (lean, heard word may be "seat"): pressing a seat narrows the reading to how that seat is forming, what is building and what is clearing there, in the same four-paragraph reading as Running narrowed to that seat. "Seed" is also a word the app uses (a stated four-letter type writes a seed, `seedShare`), so it is held until he confirms which he meant.

#### Owner answer, 19 December, confirmed (his words)

"No, that's you got it right. Seat."

Confirmed, now a ruling: he meant the seat. Pressing a seat narrows the reading to how that seat is forming, in the same four-paragraph shape as Running, narrowed to that seat.

#### Owner direction, 19 December, the first visit (his words)

"And when I first come to this page, what I really want for the tutorial is to provide information, but it's also a pop up. This is where CQ is and has me help. The CQ helps me set up the avatar by asking questions that will help it populate the field. Who are you becoming and who are you releasing? Is what it's looking for."

Read as: on a person's first arrival on the Avatar page, the tutorial is a pop-up that gives information and is also where CQ (the Source AI voice) helps set up the avatar by asking questions that populate the field. The two things it looks for: who are you becoming, and who are you releasing.
- Maps to existing pieces: "who you are becoming" is the Become box and its "To embody" field (p.avatar.pairs[].be); "who you are releasing" is the not-be side (pairs[].notbe). So the two questions fill the pair, per seat, and feed the avatar.
- Team pick, flagged: a pop-up on first arrival only, dismissible; it carries the short information and asks the two questions, one at a time; the answers fill the seats; after it closes the same questions continue in the Source AI strip in the right panel, and a button reopens the pop-up. Replaces the earlier plan that opened on the strip alone.
- Word: he says "CQ" for the voice; the build calls it Source AI (the one marked voice). Held as the same voice until he says otherwise.

#### Owner ruling, 19 December, the name of the voice (his words)

"So CQ and Source AI, I gotta stop calling it Source AI because it's not. That anymore."

Ruled: the voice is called CQ. "Source AI" is retired as the name a person reads. This is new information, so the seats make the change; the prior name is named once here (CLAUDE.md, DECISIONS.md and the build call it Source AI).
- Scope, by the precedent of Knowledge becoming Wisdom school (18 November): only the name a person reads moves. Code identifiers (srcVetLine, srcLineOk, srcnod.js, the src prefix) are identity and keep their spelling. The shared mark and its hover text say CQ. The wireframes now say CQ.
- To add to DECISIONS.md and CLAUDE.md when the work next merges (not edited here: the main checkout is held).
- One collision to name once, not litigate: CQ is also the coherence score ("CQ 100", the CQ number in the rail). "One word per concept" would make the score and the voice share a word. Team pick, flagged: the score keeps its number beside the figure ("CQ 62") and the voice appears only as a marked line or a named speaker "CQ" in the pop-up and the strip, so a person never meets both in the same line.

#### Owner ruling, 19 December, an unfinished setup shows on the CQ icon (his words)

"If they haven't finished their avatar and they close that page, their CQ icon in the right rail should flash, so they can click that button and continue. The setup. And in fact, we should use that for any pages where we're going to use CQ for setup. Maybe there's just like an icon change. With a visual. Indicating to the user they haven't completed that page. I like that."

Ruled: when a person leaves a page whose CQ setup is unfinished, the CQ icon in the right rail shows it, so one press continues the setup. Applies to every page where CQ is used for setup, not only the Avatar. He likes it, and left the form open: a flash, or an icon change with a visual.
- Answers the earlier question (does the pop-up come back after a dismiss): no automatic return. The CQ icon is how a person gets back; it replaces "returns once on the next visit".
- Team pick, flagged: the icon pulses a few times, then holds a static changed state (a ring with an open gap, the mark's colour) until the setup is finished; with reduced motion on there is no pulse, only the static state (the motion floor in atuned-animation). The hover and tap text names it ("Setup not finished"), never a printed caption.
- Build note: needs a per-page setup-done flag in the record and one shared icon state in the right rail; the rail files belong to the design thread (hold stands).

#### Owner ruling, 19 December, the name is SEAQ, and SEAQ runs the quiz (his words)

"The spelling difference is CQ is the score. That's the coherence quotient. CQ, the character SEAQ, means ocean of questions. And so we want to design CQ to when you enter into the when you go through the funnel and you get into the quiz. What I want to do is swap the questions that are there with CQ to pose questions. So the person's already being introduced to CQ. Then CQ will generate the summary for them in the end, um, and obviously all that data gets passed to the app."

Ruled, and it corrects the entry above: the voice is the character SEAQ (spelled S, E, A, Q; "ocean of questions", "sea" plus "Q"). CQ stays the coherence quotient, the score only. This resolves the collision: the score is CQ, the voice is SEAQ, so one word per concept holds. Where he says "CQ" in the quote above and means the voice, read SEAQ (spoken, the two sound alike; the spelling is his).
- The wireframes and notes say SEAQ for the voice, CQ for the score only.
- Name once what it overrides: the 15 November rule names Source AI's lines; the name a person reads becomes SEAQ, same precedent as Wisdom school (only the visible name moves; srcVetLine, srcLineOk, srcnod.js keep their spelling).
- NEW scope, the funnel and quiz: replace the quiz's questions with questions SEAQ poses, so the person meets SEAQ before the app; SEAQ generates the summary at the end; all that data is passed to the app (the record link, #r= via linkWrap, pImport is the existing route).
- Constraints to name once (not blockers): ruling 262, OpenAI never receives user data, so the quiz's SEAQ lines run from fixed text and the on-device engine, with no model call carrying the person's answers. The funnel is its own build (funnel/BUILD-single.sh, funnel/dist/atuned-quiz.html); the quiz is Core 10 (docs/data/compass/quiz). Team pick, flagged: the same Core 10 questions, posed one at a time in SEAQ's voice, the summary composed from the same engine output the quiz summary uses today, marked as SEAQ's own lines.
- Open: whether SEAQ appears as a name and mark in the funnel's first screen, or is introduced by its first question.

#### Owner answer, 19 December, how long the setup icon stays (his words)

"It stays until setup is finished."

Ruled: the unfinished-setup state on the voice's icon (now SEAQ) stays until that page's setup is finished. It does not clear on a timer.

#### Owner direction, 19 December, the diagnostic moves to the Avatar (his words)

"By the way, the diagnostic layer, let's move that to the avatar as well. As a button at the top left rail. The diagnostic is part of the questions, uh, uh, but what I want CQ to do is be the one that's now asking the questions. So the CQ will ask the questions for the diagnostic. It won't be a visual slider, so we can take that mental load off people. Um, that means CQ we may want to put as a visual in the upper right hand rail. So that it has a place to live and can be kind of a part of the user screen companion."
"Ask my team about that."

Read as: the diagnostic layer (the questions today under the Avatar, DECISIONS.md around line 2595, and a Discover door, integer 13, around line 2603) becomes a button in the top of the Avatar's left rail; the voice (SEAQ; he said CQ, spelled SEAQ above) asks the diagnostic questions one at a time instead of the person moving sliders; the voice gets a visual in the upper right of the right rail, a permanent place to live as a companion on the screen. He ordered the team to review it before it is drawn.
- Name once, existing ruling that bears on it: DECISIONS.md line 2868, "Diagnostic leaves everything a person reads" (the FDA wellness line). The button cannot be labelled with that word.

#### Crew review, 19 December, the diagnostic moves to the Avatar (advice, not rulings)
- UX (Dani): Harmonics and Boundary are lenses (turn on, the figure changes); the questions are a job to finish, so the button is first in the row, same ring outline but a different shape (an open gap ring that closes as answers come in), named Questions. One question at a time; a row of dots, one per answered question, never hidden; tapping a dot reopens that question with the old answer. The SEAQ visual is one mark, still at rest, showing only the unfinished-setup gap. Four things on screen at once: question, answer control, dots, SEAQ. Pop-up overlap: lead straight into the questions or stop after becoming and releasing?
- Copy (June): button name Questions (not Diagnostic, DECISIONS.md line 2868; not Intake, not Laws); hover "SEAQ asks. You answer, one at a time." SEAQ introduces itself once: "I am SEAQ. I ask questions. You answer them, one at a time." Each question is a physical scene then a short question, answered by tapping one word: Rarely, Sometimes, Often, Almost always. Samples: "The true thing will cost you. Do you say it?" / "Nobody would know. Do you put it down, or carry it?" / "It runs late. Do you wait, or leak?" Mark hover: "SEAQ wrote this." Engine seat must check four words carry the slider's detail.
- Technical (Anders): small, a left-rail button opening the existing questions (#iqbody, ui/intakeui.js), a day; medium, SEAQ asks one at a time and writes the same fields through validateProfile, sliders stay as the record's own editor; large, SEAQ's companion visual plus a setup-done flag per page (a schema field). Integer 13 (QUESTIONS) keeps its number: fold it with TABFOLD so TABREAL sends it to the Avatar. Static SVG ring is free; if it moves, transform and opacity only, under 0.3 ms, no rAF when idle; reduced motion static. The hold blocks the rail files and the CLAUDE.md and DECISIONS.md renames.
- AI (Tomas): still reviewing.
- Both UX and Copy and Technical asked one thing: tap a word, or speak and SEAQ works it out.
- AI (Tomas): SEAQ turns an answer into the same whole number 0 to 10 in the same slot (iqAnswer, engine/intake.js; iqScore averages the three sides, a lean needs a gap of 3 or more); it never turns it into charge. Fixed question, fixed words (never, rarely, sometimes, often, always = 0, 2.5, 5, 7.5, 10) matched by a word list, not a model; a non-match is asked again, never guessed; what SEAQ heard is shown on screen before it is written ("Often, 7.5. Right?"). The sniffer reads stories, not how often, so it never moves a law score. "Often" against a 7 on a slider is equivalent, not proven. Closing summary built from iqScore only, every line through srcVetLine. Ruling 262: the voice server sends every spoken line to OpenAI (engine/srcmodel.js line 141), so SEAQ can speak only fixed question text, and the "what I heard" line stays on screen; spoken answers via Chrome speech recognition go to Google, not OpenAI, but leave the device.
- Question for him, from four seats: tap one of the words, or speak and SEAQ works it out. Team pick: tap a word, SEAQ reads the fixed question aloud, own words and speech as a later option once the privacy line is ruled.

#### Owner direction, 19 December, SEAQ prompts on the Avatar page (his words)

"And I also want CQ to prompt the user on the avatar page. When certain things need to be done, like, are you ready to answer? You have a few questions to answer to refine your coherence. Would you like to do that now?"

Read as: the voice (SEAQ; he said CQ) speaks up on the Avatar page when something needs doing, offering to do it now. His example: "You have a few questions to answer to refine your coherence. Would you like to do that now?"
- Team pick, flagged: one prompt line at a time in the right panel's SEAQ strip, marked as SEAQ's own line, with two answers, Now and Later. Now opens the Questions flow. Later closes the line and leaves the unfinished-setup state on SEAQ's icon (the icon stays until setup is finished, ruled above). At most one prompt per visit, never over the top of a reading, and never while the person is mid-answer.
- What triggers a prompt (team pick): unanswered questions, a seat with no ritual yet, a challenge level waiting, and the daily reading ready. The first is his example; the rest are the team's, open to his correction.
- Wording: SEAQ's line is its own composition, so it passes srcLineOk and srcVetLine; the word "coherence" here is the score's word and stays.

#### Owner ruling, 19 December, one signal: a red ring (his words)

"Maybe, you know what? Actually, maybe it's just a red ring around CQ. Indicating that there's something that the user has to press the ring. That way, we don't need any other icons or whatever else."

Ruled (with "maybe", so a lean he is trying): the one signal that something needs the person is a red ring around the voice's mark (SEAQ; he said CQ) in the upper right of the right rail. Pressing the ring opens what is waiting. It replaces the other signals in the entries above: no pulse, no icon change, no open-gap ring, no separate prompt line that arrives by itself.
- Team pick, flagged: the ring is static (no animation, so the reduced-motion floor is met without a second state); hover and tap name what is waiting ("Questions waiting"), never a printed caption; pressing it opens the first waiting thing, and the SEAQ strip then speaks its prompt ("You have a few questions ... Would you like to do that now?" with Now and Later). Later keeps the ring red until the setup is finished (the earlier ruling stands). The ring stays on every page where SEAQ does setup.
- Constraints to name once: red is the one alert colour on a muted, Snow-grounded surface, so it must be the only red the person meets there (check against the art direction in docs/briefs/brief-foundations.md); and colour alone is not the signal, so the ring is also thicker than the idle outline.

#### Owner ruling, 19 December, the red ring is confirmed and it pulses (his words)

"It's just a visual. Yeah." and "And have it pulsate."

Ruled: the red ring around the voice's mark is the one signal, it is only a visual, and it pulses. This reverses my earlier pick of a static ring (named once: new information, so the seats change it).
- Team pick, flagged: a slow pulse on one small layer (transform and opacity only, no blur or shadow, no work when the ring is off), under the technical seat's 0.3 ms frame cost. With reduced motion on, the ring stays red and still (the motion floor in atuned-animation holds). Keeps pulsing until the setup it points at is finished.

#### Owner answer, 19 December, red on the notches (his words, as typed)

"That's okay. Any thread is a language in the system."

Read as (lean; "thread" is probably a mishearing of "red"): both reds are fine. Red is one language across the system, meaning "this needs you", so the blocked-pattern notches in frame 9 stay red beside the pulsing ring; no second color needed. If he meant something else by "thread" (the app's threads work, or a different word), this is held until he says.

#### Owner direction, 19 December, colour is a language (his words)

"Not any red, the chakra colors and what they're associated with in the entire system is in the harmonic table. They're all tied together."

Corrects the entry above: the language is the chakra colours. Every chakra colour means what the harmonic table ties it to, across the whole system (PAL_FIELD in engine/data/canon.js: Root #DF4743, Sacral #DC9044, Solar #DEBE59, Heart #52D7A4, and the rest). So a colour is never decoration; it names a seat.
- Collision, named once: Root's colour IS red (#DF4743). A pulsing red ring around SEAQ's mark would read as "Root", and the red blocked-pattern notches in frame 9 would read as Root too, wherever they sit. His own word for the ring was red; the harmonic table says red is Root.
- Team pick, flagged: the waiting-setup ring uses the colour of SEAQ's own mark (the one shared Source AI mark's colour), thicker and pulsing, so it is never a chakra hue; the frame 9 notches take the colour of the seat they block (a Root-blocked notch is red because it is Root). Held until he decides; the wireframes stay red until then.

#### Owner direction, 19 December, a colour only appears when something is off (his words)

"So if something is in line with that, then it probably doesn't get a color."
"Yeah, like warning is root, right? So warning is red."

Resolves the collision above: red is not a free alert colour, it is Root, and Root is the seat of safety and security, so a warning is Root's own meaning. The red ring and the red blocked-pattern notches are correct as drawn.
- Rule: a thing that is in line gets no colour. Colour is a signal that a seat has something off or waiting.
- Team pick, flagged: at rest every seat tag and notch is neutral. A seat takes its chakra colour only while it has something waiting or blocked. The SEAQ ring stays red (warning = Root) and pulses until setup is done. A blocked pattern shows its notch in the colour of the seat it blocks (a Root block reads red; a Heart block reads Heart green).
- Frames 9 and 11 are updated to match.

#### Owner answer, 19 December (his word)

Asked: a seat that is both blocked and has something waiting, one colour or two? His answer: "One."
- One colour per seat: the seat's own chakra colour. The SEAQ ring stays red on its own, separate from any seat. Wireframes already draw it this way.

---

## Part 3. TDD inventory and gaps

## TDD inventory and gaps

Every technical design document (TDD) on GitHub for Atüned, what each one asks
for, which one is live, and what the current build does not do yet.

Measured 19 December 2026. MOB `origin/main` at `7611e91db`. Reboot-OS `main`
read through the GitHub REST API the same day. Read only: no code changed.
Google Drive was out of scope. Counts below are read off this file's own
tables with the command under each table, not typed from another document.

### The short version, for Lance

- **49 TDDs found.** 25 on MOB main, 16 more that sit only on side branches
  of MOB (never merged), and 8 in Reboot-OS. Plus 4 audit and ledger files
  that check them, and one index.
- **15 are live**, meaning the newest version for their system, not
  overruled. The rest are older copies, design drafts that never merged, or
  overruled by a later ruling of yours (table A marks which).
- **Every live TDD has been checked against the code at least once.** Most
  of those checks are from 1 and 2 October, so this file re-checks the gaps
  they named against today's main.

The 8 gaps that hold the product back most, biggest first:

1. **The privacy rules are not written yet.** No lawful basis, keep-for-how-long
   rule, named company in charge of the data, or "ask for my data" process
   (Reboot-OS TDD-06, still open). The voice still sends spoken lines to OpenAI.
2. **Payments charge nobody yet.** The server still runs on a Stripe test key,
   and the server TDD describes a server about a fifth of today's size. No TDD
   covers payments, the voice or Source AI's server side.
3. **The practice engine is built but nothing on screen uses most of it.**
   The "why did I miss", "did the release work" and "90 day change" readers
   have no button anywhere.
4. **History saves counts, not names.** A day's record says "3 saboteurs",
   not which three, so change over 30, 60 and 90 days cannot be shown (V3
   intelligence, sections 35 to 42).
5. **Avatar data lives outside the saved record**, so an export loses it. The
   Avatar audit in `docs/design/avatar/` owns this one.
6. **Source AI's newest rulings are not built:** threads (the question bank),
   quietly re-reading old stories, and listening for any negative impression
   (your rulings of 18 and 19 December).
7. **The first-run journey is missing three steps:** the integrity check, the
   archetype questions, and the 25 pattern friend-referral grant.
8. **Points are partly built:** points and marks work; unlocking a new view by
   use (introductions) and "the turn" are not built.

---

### A. The inventory, by system

**Where:** `main` is MOB main. `branch` is MOB, side branch only (the branch
name is given). `R-OS` is Reboot-OS main.
**Dates:** first commit on main, or last commit on the branch. Every main file
was last touched 13 December by a repo-wide sweep, so that date is left out.
**Live** is the version to build from. **Old** is replaced by a newer
version. **Draft** never merged. **Overruled** means a later ruling of yours
says otherwise.

#### Source AI and intelligence

| # | Path | Where | Date | Size (bytes) | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 1 | `SOURCE-TDD.md` | main | 30 Sep | 42,998 | Master architecture for Source AI: evidence model, verification, emergent pattern engine, safety and no-invention rule, the four-engine model | **Live.** Sections 13 to 21 and 37 to 44 in force, plus section 52 (12 Dec), the requirement-to-test map | `AUDIT-source-tdd.md`; section 52 itself; `SOURCE-R04-TDD-LEDGER.md` |
| 2 | `SOURCE-TDD-handoff-master.md` | main | 1 Oct | 30,558 | Same text as #1 for its first 1,613 lines; ends with a section 49 on the super-complex phase (20 Oct) | **Old copy of #1.** Duplicate; #1 carries the newer section 52 | none of its own |
| 3 | `SOURCE-TDD-V3-intelligence.md` | main | 30 Sep | 32,862 | A per-person trace graph, sniffer algorithms, 30, 60 and 90 day change engine, analytics, and a contract for how an AI reasons | **Live** (V3 of the intelligence layer) | `AUDIT-source-tdd-v3.md`; `qa/SOURCE-TDD-V3-REQUIREMENT-TRIAGE-2026-11-29.md` (63 rows) |
| 4 | `SOURCE-TDD-impression-excavation.md` | main | 30 Sep | 17,361 | A conversation layer that walks from a lived story to the pattern under it | **Old.** Its job is now done by the built conversation planner (`engine/srctalk2.js`) and the 19 Dec threads ruling | `ATUNED-onboarding-REVIEW-2-systems.md` read its contract |
| 5 | `TDD-sniffer.md` | main | 20 Sep | 35,525 | The sniffer's engineering contract: each stage, what it may claim, data shapes, tests | **Live** for the sniffer | `REVIEW-sniffer-audit-2026-10-09.md`; `DESIGN-sniffer.md` |
| 6 | `docs/ATUNED_SOURCE_AI_CONVERSATION_QUALITY_TDD_ADDENDUM_2026-12-06.md` | branch `docs/source-conversation-quality-tdd-20261206` | 7 Dec | 34,007 | Section 49 of #1: conversation quality, the nine reply modes, a server reply route, reason codes (CQAI-001 to 010) | **Draft, never merged, but the code cites it.** Section 52 of #1 rules where it and the build differ | `SOURCE-TDD.md` section 52; `SOURCE-R04-TDD-LEDGER.md` |
| 7 | `docs/ATUNED_SOURCE_CONVERSATION_FIRST_SOUL_TDD_2026-10-29.md` | branch `design/source-conversation-first-soul-2026-10-29` | 29 Oct | 30,503 | Source as an ongoing conversation, not a journal with prompts | **Draft**, design only. Its direction shipped another way: the 4 Dec ruling "Story is conversation only" | none |
| 8 | `docs/ATUNED_SOURCE_INTELLIGENCE_SEAMS_ARCHITECTURE_TDD_2026-10-29.md` | same branch as #7 | 29 Oct | 23,081 | Source as the top-level brain that takes in observations from every system | **Draft**, design only | none |
| 9 | `docs/ATUNED_SOURCE_SIGNAL_REGISTER_INTENSITY_SNIFFER_TDD_ADDENDUM_2026-10-29.md` | same branch as #7 | 29 Oct | 27,488 | Hear adjectives, intensity words and repeats as evidence | **Draft**, design only | none |
| 10 | `docs/SOURCE_EMOTION_CHARGE_CYCLE_TDD_2026-11-01.md` | branches `source-voice-sniffer-readonly-20261031`, `source-ai4-a07-parallel-20261101` | 1 Nov | 12,044 | Detect the story of an emotion building up and coming down, from the TULA reference | **Draft doc, partly built:** `engine/voice_charge_cycle.js` is on main | none |
| 11 | `docs/ATUNED_VRITTI_NERVE_SIGNAL_FETTER_MARKER_TDD_v1.md` | main | 21 Oct | 11,846 | Vritti (the whole sensory and emotional signal) linked to a fetter and to its nerve address, with qualium (the direction of distortion) kept separate | **Live**, v1.3 | its own section 11; no separate audit |

#### Release

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 12 | `SOURCE-TDD-release-intelligence.md` | main | 30 Sep | 19,078 | Release as a closed loop: prepare, observer state, pick patterns, carousel, verify | **Old** (v1) | none |
| 13 | `SOURCE-TDD-release-intelligence-v2.md` | main | 1 Oct | 31,140 | Same, expanded to eight algorithms, bank, recycle, discard and vault, causal confidence | **Live** (v2) | `MVP-GAP.md` says it was never audited against the code; still true, no audit file names it |

#### Funnel and onboarding

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 14 | `ATUNED-funnel-to-software-journey-TDD-v1.md` | main | 1 Oct | 11,258 | Concern, personal gift, tutorial, first release, rerun, free practice, referral, paid | **Live for the journey order** | `MVP-GAP.md` |
| 15 | `ATUNED-onboarding-first-experience-TDD.md` | main | 1 Oct | 28,241 | Every first-run screen: feeling, story, mirror, accuracy check, mini release, integrity check, archetype questions, hand-off, paywall moment | **Live for the first-run screens** | `ATUNED-onboarding-REVIEW-1-product.md`, `-2-systems.md`, `-3-narrative.md` |
| 16 | `reviews/ATUNED-Funnel-Onboarding-Tutorial-Creative-TDD.md` | main | 2 Oct | 44,300 | Creative and copy brief for funnel, onboarding and tutorial | Creative brief, overlaps #15 and #17 | `REVIEW-onboarding/BRIEF.md` |
| 17 | `ATUNED-Funnel-Creative-Direction-TDD-v1.md` | main | 3 Oct | 35,718 | Funnel narrative beats, visual system, animation | Creative brief, overlaps #16 | none |
| 18 | `ATUNED-Funnel-Signal-Story-Pattern-Release-Reframe-TDD-v1.md` | main | 3 Oct | 37,087 | Funnel through signal test, story, pattern, release, reframe, into the Field | Creative brief, overlaps #15 and #17 | none |
| 19 | `reviews/ATUNED-Creative-Storyboard-TDD.md` | main | 2 Oct | 108,785 | Advertising, marketing and storyboard for the first room | Marketing brief | none |
| 20 | `v2-source-orchestration/ONBOARDING_ORCHESTRATION_TDD.md` | branches `v2/source-orchestration-20261214`, `v2/integration-review-r028`, `v2/r046-unleased-consumer-candidates` | 14 Dec | 26,269 | V2 onboarding as discover, play, flow, embody with adaptive orchestration | **Draft.** PR #351 closed without merging | none |
| 21 | `docs/data/compass/quiz/v1/CORE10_FUNNEL_COMPLETION_TDD_V1.md` | 9 branches, newest `work/compass-board-contract-2026-11-03` | 26 Oct | 10,017 | 30 funnel questions on 10 laws, each on a 0 to 10 scale, plus 10 mini stories | **Draft**, not on main (no `core10` anywhere in `atuned_src`) | none |

No single funnel TDD has been named the one to build from. #14 and #15 are the
two the code was audited against; #16 to #19 are creative briefs.

#### Points and marks

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 22 | `ATUNED-points-achievements-unlocks-TDD-v2.md` | main | 1 Oct | 21,056 | Points, badges, milestones, unlocks (your own handoff; its header says version 1.0) | **Old.** Kept as your record of what you asked for | `POINTS-AUDIT.md` |
| 23 | `ATUNED-points-achievements-unlocks-TDD-v3.md` | main | 2 Oct | 82,491 | The build spec: credits, marks, streak, the turn, unlocks as introductions, `p.progress`, the engine API | **Live** (v3). Its rate table was replaced on 6 Dec by `engine/progress.js` (one point for each of four acts) | `POINTS-AUDIT.md` (of v2); section 29 of v3 walks v2 |

#### Practice and ritual

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 24 | `ATUNED-practice-ritual-accountability-trace-graph-TDD.md` | main | 1 Oct | 44,017 | Goal, objective, protocol, ritual, practice event, evidence, outcome, adaptive accountability, trace graph | **Live** | `PRACTICE-AUDIT.md`; `qa/PRACTICE-INTELLIGENCE-2026-11-29.md` |

#### Becoming and avatar

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 25 | `ATUNED-becoming-system-TDD.md` | main | 1 Oct | 43,911 | Avatar, purpose, boundary, non-negotiables, regulation, integrity, avatar page layers | **Live** | `BECOMING-AUDIT.md`; the Avatar audit now in `docs/design/avatar/` |
| 26 | `docs/ATUNED_AVATAR_GRAPH_TDD_ACCEPTANCE_V1_2026-11-01.md` | branch `work/avatar-graph-readonly-v08-20261101` | 2 Nov | 16,520 | Pick an avatar seat, get only your own evidence-backed links from the trace graph | **Draft.** PR #164 closed without merging | none |

#### Daily summary

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 27 | `ATUNED-daily-summary-personal-mirror-TDD.md` | main | 1 Oct | 29,450 | A daily mirror: what is expressing, interfering, changing, needs attention, today's intention, history | **Live**, but its page layout is **overruled** by your 27 Nov ruling (below) | `SUMMARY-AUDIT.md` |

#### Deep psychological record

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 28 | `docs/ATUNED_DEEP_PSYCHOLOGICAL_RECORD_FORMAT_TDD_v1.md` | main | 22 Oct | 45,947 | One shared record format for every deep record, three research passes each, links only after research | **Live**, read with #29 | `docs/ATUNED_DEEP_PSYCHOLOGICAL_KPI_CLOSURE_AUDIT_2026-10-24.md` |
| 29 | `docs/ATUNED_DEEP_PSYCHOLOGICAL_RECORD_FORMAT_TDD_ADDENDUM_2026-10-22.md` | main | 22 Oct | 3,261 | Corrects #28's record count (107 was stale; 125 then) | **Live**, the correction to #28 | same |

#### CQ formula

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 30 | `docs/ATUNED_CQ_COHERENCE_FORMULA_INTEGRATION_TDD_v1.md` | main | 22 Oct | 6,276 | CQ = Integrity times Intention divided by Resistance, as CQ model 3 | **Overruled.** Its own 26 Nov header says so. `engine/compute.js` line 84 is `CQ_MODEL=2`; line 739 records model 3 reverted (it read 48.7 with every law at 10) | `compute.js` comment; `DECISIONS.md` "One CQ" |
| 31 | `reviews/TUNED-AWARENESS-ARCHITECTURE-TDD.md` | main | 2 Oct | 30,309 | Tuning as a layer over coherence, resistance and release | **Partly overruled:** its central CQ formula is the one you ruled out on 25 Sep | `reviews/TUNED-AWARENESS-AUDIT.md` |

#### Compass and gameboard

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 32 | `docs/data/compass/gameboard/v1/HERO_JOURNEY_GAMEBOARD_TDD_V1.md` | 9 branches | 25 Oct | 12,921 | The Compass as a Hero's Journey game map, Source AI as Virgil | **Old** (v1 of #34) | none |
| 33 | `docs/data/compass/integration/v1/FOUNDATION_TDD_CLOSURE_PROTOCOL_2026-10-26.md` | 6 branches | 26 Oct | 3,994 | Closure rules: Inferno CQ 0 to 40, Purgatorio 40 to 60, Paradiso 60 to 100 | Draft closure checklist | none |
| 34 | `docs/data/compass/integration/v2/COMPASS_HERO_JOURNEY_INTEGRATION_TDD_V2.md` | branch `work/compass-board-contract-2026-11-03` | 3 Nov | 9,515 | One CQ position, three realms, 26 encounters | **Live version, never merged.** PR #156 closed without merging; no `hjLocate` on main | none |
| 35 | `docs/data/compass/shadow_archetypes/v1/SHADOW_ARCHETYPE_TDD_V1.md` | 9 branches | 25 Oct | 6,304 | One or two word shadow characteristics, source names hidden | Draft data contract | none |
| 36 | `docs/data/compass/teachers/v1/COMPASS_TEACHER_OPPOSITES_TDD_V1.md` | 9 branches | 25 Oct | 7,315 | Teachers on Paradiso and their opposites on Inferno | Draft. Teacher data on main lives in `engine/data/teachers_recipes.js` instead | none |
| 37 | `docs/data/paradiso/v0/PARADISO_RESEARCH_MAP_TDD_v0.md` | 10 branches | 25 Oct | 12,500 | Paradiso's ten spaces as records | Draft. Paradiso text is in `engine/data/compass.js` on main | none |
| 38 | `docs/data/purgatorio/v1/PURGATORIO_RESEARCH_AND_TDD.md` | 11 branches | 25 Oct | 5,459 | The seven terraces as swings between two poles, no new formula | Draft. Purgatorio text is in `engine/data/compass.js` on main | none |

#### Whole-product and business

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 39 | `reviews/ATUNED-System-Congruency-MVP-TDD.md` | main | 2 Oct | 42,108 | One story must make it all the way from Story to Field | **Live** as the end-to-end test | `reviews/CONGRUENCY-AUDIT.md` |
| 40 | `reviews/ATUNED-Master-BMT-TDD.md` | main | 2 Oct | 30,509 | Business, marketing and technology master plan, claims hierarchy | Strategy, live for claims rules | `reviews/MASTER-BMT-AUDIT.md` |

#### Server, privacy, content pipeline (Reboot-OS)

Reboot-OS's own index says "a TDD describes what exists." All seven were
written 24 and 25 September and not updated since (INDEX on 15 Oct).

| # | Path | Where | Date | Size | What it covers | Status | Checked by |
|---|---|---|---|---|---|---|---|
| 41 | `atuned/docs/tdd/TDD-01_data-and-schema-foundation.md` | R-OS | 25 Sep | 11,362 | Canon schema, user record schema, server tables | Stale | none since |
| 42 | `atuned/docs/tdd/TDD-02_client-architecture.md` | R-OS | 24 Sep | 5,483 | The old Reboot-OS one-file client in 30 parts | Describes the older Reboot-OS client, not MOB | none |
| 43 | `atuned/docs/tdd/TDD-03_server-and-sync.md` | R-OS | 25 Sep | 8,217 | The Cloudflare Worker, D1, auth, sync, store billing, push | **Live but stale** (gap below) | none since |
| 44 | `atuned/docs/tdd/TDD-04_reading-engine.md` | R-OS | 25 Sep | 11,379 | CQ, DQ, SQ formulas, the psyche stack | **Overruled** on CQ: it writes CQ = ceiling times root of intention over SQ; MOB's CQ is the 21 laws over 210 | none |
| 45 | `atuned/docs/tdd/TDD-05_platform-and-shell.md` | R-OS | 24 Sep | 4,843 | Desktop and web first; native apps deferred | Live as a ruling | none |
| 46 | `atuned/docs/tdd/TDD-06_privacy-consent-and-retention.md` | R-OS | 25 Sep | 6,131 | What privacy machinery exists; the four rulings still needed | **Live, and its four rulings are still open** | `atuned/docs/DEV_CHECKLIST.md` item 1.6 |
| 47 | `atuned/docs/tdd/TDD-07_content-pipeline.md` | R-OS | 24 Sep | 6,807 | Manuscript dictation intake, canon versioning | Live for the pipeline | none |
| 48 | `atuned/data/celestial/NUMEROLOGY_TDD_SEAM_V1_2026-10-28.md` | R-OS | 28 Oct | 7,893 | Numerology as an opt-in reflection module, never an input to CQ | Proposed, not wired in Reboot-OS. MOB has its own `engine/numerology.js` | none |
| 49 | `docs/mob-recorder-tdd.html` | branches `studio/mvp-program-20261209`, `claude/quirky-pasteur-cpog96` | 9 Nov | 82,986 | The MOB Recorder production suite | Draft, a separate studio tool, not the app | none |

Not counted as TDDs, but they check them: `AUDIT-source-tdd.md`,
`AUDIT-source-tdd-v3.md`, `SOURCE-R04-TDD-LEDGER.md`,
`qa/SOURCE-TDD-V3-REQUIREMENT-TRIAGE-2026-11-29.md`, and Reboot-OS
`atuned/docs/tdd/INDEX.md`.

Count the rows: `grep -cE '^\| [0-9]+ \| ' docs/design/TDD_INVENTORY_AND_GAPS.md`
gives the inventory rows plus the gap rows below, so count section A alone with
`awk '/^## A\./,/^## B\./' docs/design/TDD_INVENTORY_AND_GAPS.md | grep -cE '^\| [0-9]+ \| '`.

**The 15 live versions:** #1, #3, #5, #11, #13, #14, #15, #23, #24, #25, #27,
#28 with #29 (one pair), #39, #43, #46. Overruled: #30, #44, and the CQ part
of #31. Old copies: #2, #4, #12, #22, #32.

#### How the branches were searched

All 581 remote branches of MOB were listed with `git ls-tree -r` and every
path with "tdd" in it (any case) was kept. 29 such paths are on main; the 16
above are the ones on no main path. A TDD path that exists on main and also,
with different text, on a branch is not listed twice: only the main copy was
read. That is a known limit of this pass.

---

### B. The gap, per live TDD

Status words: **BUILT** (code does it on main today), **PARTIAL** (some of it
runs, or the engine has it and nothing on screen uses it), **MISSING**
(nothing does it), **CONTRADICTED** (a later ruling says otherwise; the ruling
is quoted). "Checked" names what was looked at today. Earlier audits are the
starting point and are cited, not redone.

#### The earlier audits, tallied off their own tables

Read with `grep -oE '\| (EXISTS|PARTIAL|MISSING|CONFLICT|UNVERIFIED) \|'` on
each file (the onboarding review uses only two of the words). These are their
counts on the day they were written, mostly 1 and 2 October, not today's.

| Audit | Of TDD | Exists | Partial | Missing | Conflict | Unverified |
|---|---|---|---|---|---|---|
| `BECOMING-AUDIT.md` | #25 | 2 | 29 | 36 | 21 | 3 |
| `POINTS-AUDIT.md` | #22 | 8 | 27 | 15 | 17 | 5 |
| `PRACTICE-AUDIT.md` | #24 | 7 | 34 | 24 | 8 | 2 |
| `SUMMARY-AUDIT.md` | #27 | 4 | 57 | 26 | 8 | 2 |
| `reviews/CONGRUENCY-AUDIT.md` | #39 | 8 | 15 | 10 | 14 | 0 |
| `reviews/MASTER-BMT-AUDIT.md` | #40 | 6 | 9 | 6 | 5 | 0 |
| `reviews/TUNED-AWARENESS-AUDIT.md` | #31 | 30 | 17 | 10 | 11 | 0 |
| `ATUNED-onboarding-REVIEW-2-systems.md` | #15 | 0 | 9 | 19 | 0 | 0 |
| `AUDIT-source-tdd.md` (headline table) | #1 | 3 | 5 | 2 | 0 | 0 |

The V3 triage (`qa/SOURCE-TDD-V3-REQUIREMENT-TRIAGE-2026-11-29.md`, 29 Nov)
grades 63 rows: 53 partial, 10 not verified, **none certified complete**.
Counted with `grep -E '^\| [0-9]+ ' ... | awk -F'|' '{print $4}' | sort | uniq -c`.

`docs/design/BUILD_STATUS.md` (19 Dec) tracks pages, not TDDs: 3 of its 12
pages are live (shell, privacy, ritual builder), 9 not started.

#### #1 Source AI master (`SOURCE-TDD.md`)

| Requirement | Status | Checked today |
|---|---|---|
| Source AI boundary, one planner, safety and claim rules (sections 37 to 39, 52) | BUILT | `engine/srctalk2.js`, `TALK_RULES` in `engine/qcheck.js`; section 52.5 names a test for each row |
| Evidence ledger and verification engine (20, 21) | PARTIAL | `engine/evidence.js` now exists (`evLedger`, `evVerdict`); first audit had it missing. No hypothesis life cycle |
| Behavioural ontology, 22 primitives (8) | MISSING | per `AUDIT-source-tdd.md`; not re-checked today |
| Emergent pattern engine and discovery corpus (22 to 36) | MISSING | `AUDIT-source-tdd.md` section 4: an address's charge is its axis times a constant, and only 37 of the 108 somatic plus 4 field anchor addresses are reachable from text, so it cannot be built honestly from today's data |
| A population corpus off the device (23, 34) | CONTRADICTED | CLAUDE.md: one network seam, the record fetch at sign in; `DECISIONS.md` allows only word combinations to refine the lexicon |
| Model replies through OpenAI with the claims contract (52.6, CQAI-006) | CONTRADICTED | Ruling 262, 19 Dec, "OpenAI never gets user data" (`docs/design/EXECUTIVE_HANDSHAKE.md` row 2). The text path is gone (`BUILD_STATUS.md` item 2); `TALK_V2_ENABLED` is unset |
| History that can be re-read under a later lexicon (44) | PARTIAL | entries carry a `lex` tag; the quiet re-read you ruled 18 Dec is not built (below) |

#### #3 Intelligence V3 (`SOURCE-TDD-V3-intelligence.md`)

| Requirement | Status | Checked today |
|---|---|---|
| The 10 rows the triage could not verify: pattern merge, pattern split, ritual consolidation, causal confidence, global analytics, analytics feedback, the full 90 day simulation, MVP priorities, implementation validation, completion standard | MISSING | triage rows 20, 21, 26, 31, 45, 46, 56, 58, 59, 61; grep finds no `causalConf` or merge/split life cycle in `engine/` |
| 30, 60, 90 day change (35 to 42) | PARTIAL | read-only windows exist (`practiceLongitudinalRead`). Blocked by D5: `snapshot()` in `engine/schema.js` line 462 still writes counts (`sab`, `cx`, `hy`) and no axis values, so no saboteur can be followed by name |
| Limiters, which need negation (10) | PARTIAL | `AUDIT-source-tdd-v3.md` said the core parse read no negation. Today `engine/sniff.js` line 486 strikes a negated charge word and line 400 names a shared clause floor |
| Confidence bands up to VERIFIED shown to a person (8) | CONTRADICTED | `AUDIT-source-tdd-v3.md` section 1: a cut line on output was measured and rejected (`sniff.js`); an uncalibrated 0.9 called VERIFIED is a label that lies |
| Question chosen by uncertainty (18) | CONTRADICTED | your "the person leads" ruling; 19 Dec threads ruling: a thread is pulled only when the sniffer heard something |
| Global analytics (43 to 46) | CONTRADICTED | outbox refuses `imprints`, `axes`, `history`, `meter` by name; privacy rulings allow lexicon refinement only |

#### Source AI rulings newer than any TDD

| Ruling | Status | Checked today |
|---|---|---|
| Threads: a question bank pulled when the sniffer catches something, 19 Dec | MISSING | `DECISIONS.md` names `engine/data/qbank.js`; it does not exist on main |
| Listen for any negative impression and tease it out, 19 Dec | MISSING | `DECISIONS.md` says "Not built. Specified, queued." |
| The sniffer re-reads old stories quietly as it improves, 18 Dec | MISSING | `DECISIONS.md`: "Not built"; needs a sweep over entries whose `lex` is behind |
| Source AI and SeekQ become SeaQ on screen, 18 Dec | PARTIAL | the Ritual page already says SeaQ (`BUILD_STATUS.md` item 12); not checked app-wide |
| CQX at full discernment reads behaviour, 18 Dec | MISSING | "Not built. Open questions attached." |

#### #5 Sniffer (`TDD-sniffer.md`)

Not re-audited today. `REVIEW-sniffer-audit-2026-10-09.md` is the last full
check. Gaps above under #3 (negation, re-read) are the ones that touch it.

#### #11 Vritti

| Requirement | Status | Checked today |
|---|---|---|
| Story produces an impression in the trace graph | BUILT | `engine/trace.js` line 400 allows `impression` fed by `produces` from `story` |
| Impression supports a fetter, fetter linked to its nerve address (7A) | MISSING on main | `pattern:fetter` appears nowhere in `engine/trace.js` on main; the TDD says it was built on `atuned/mvp-alpha-recursive-execution` |
| Qualium kept separate and never guessed | PARTIAL | `ui/loopread.js` line 129 says "not yet captured"; no owner record or taxonomy yet, as the TDD asks |
| Tone owned by the nerve address, with units | MISSING | TDD section 11: units and method undefined |

#### #13 Release intelligence v2

Never audited against the code (`MVP-GAP.md`, 1 Oct, and no audit file
names it today). Spot checks only:

| Requirement | Status | Checked today |
|---|---|---|
| Carousel, bank, recycle, discard, vault (6, 11) | PARTIAL | the words are in `atuned_src` (carousel 15 hits, recycle 16, vault 107); not traced to the TDD's state machine |
| ReleaseSession, Queue, Event objects (2) | MISSING by name | no `ReleaseSession` anywhere; the release runs on `RUN` in `ui/release.js` |
| Immediate verification asks the person (algorithm F) | PARTIAL | the heavy mark exists; `practiceReleaseVerify` is built in `engine/practice.js` and has no caller outside that file |
| Causal confidence (10) | MISSING | no hit for causal confidence in `atuned_src` |
| Release five-screen pop-up | MISSING | `BUILD_STATUS.md` item 4, not started |

#### #14 and #15 Funnel and first run

| Requirement | Status | Checked today |
|---|---|---|
| Mirror, accuracy check, adjust, mini release, gift, hand-off | BUILT | `ui/onboard.js`: `obMirrorCard`, `obYes`, `obNo`, `obAdjust`, `obMini`, `obGiftSay`, `obHandOff` |
| Starter gift logged | BUILT | `engine/journey.js` line 292 logs `starter_gift_issued` |
| Integrity self check inside the first run (25 to 27) | MISSING in the first run | `ui/onboard.js` has no integrity step (grep); laws are asked on the Intake page instead |
| Archetype questions inside the first run (28 to 30) | MISSING in the first run | `ui/onboard.js` mentions archetypes only in comments |
| Referral, the 25 pattern grant (36) | MISSING | no referral grant in `atuned_src`; `MVP-GAP.md` "documented, not built" |
| A real payment end to end | MISSING | Reboot-OS `wrangler.toml`: "STRIPE_SECRET_KEY is still a test-mode key ... charges nobody real money yet" |

#### #23 Points v3

| Requirement | Status | Checked today |
|---|---|---|
| Credits stored, never go down, refused totals (7, 8, 14) | BUILT | `engine/progress.js`: `progressBlank`, `progressSettle`, `progressApply`, `progressWhy`, `PG_CAP` |
| The rate table 5, 2, 5 (7.2) | CONTRADICTED | replaced 6 Dec by one point for each of four acts (`progress.js` header). "Points will one day buy something", ruled 6 Dec, is future only |
| Marks that never go dark (9) | BUILT, elsewhere | `engine/achieve.js` keeps them on `p.achieve.marks`, not `p.progress.marks` as v3 says |
| Unlocks as introductions, the `seen` list (12) | MISSING | `progressBlank` holds `credits` only; no introduction table found |
| The turn (11) | MISSING | no `turnRead` or equivalent; `streakRead` and `ledgerRead` exist in `engine/ladder.js` |
| `progressRead`, `markTest`, `progressExample` (15) | MISSING by name | none of the three names appear in `atuned_src` |
| Challenge levels | CONTRADICTED by later rulings | v3 has none; 3 Dec ruled 5 levels at one CQ point each; now 3 levels of 21 days (`BUILD_STATUS.md` item 12, ruling 248) |

#### #24 Practice, ritual, accountability

| Requirement | Status | Checked today |
|---|---|---|
| Goal, objective, protocol, practice event, evidence, outcome objects | BUILT in the engine | `engine/practice.js`, `PRACTICE_SCHEMA_V=2` |
| Ritual plans on the record | BUILT | `practice.js` line 39: "THE PLANS ARE ON THE RECORD NOW, practice schema 2, 21 November" |
| Adaptive accountability: ask why a day was missed (24, 25) | PARTIAL | `practiceInvestigate` built; no caller outside `practice.js` |
| Release verification and long-term read | PARTIAL | `practiceReleaseVerify`, `practiceLongitudinalRead`: no caller outside `practice.js` |
| Moving the old day log into the new objects | MISSING | `practiceFromLegacy` is not run, by design, until one writer replaces the other (`practice.js` lines 30 to 37) |
| Writing the graph from the record | PARTIAL | `traceApply` is called only inside `engine/trace.js` and `engine/traceedit.js` |
| Goal decomposition (19) | MISSING | `PRACTICE-AUDIT.md` D1; one hit for decompose in `atuned_src` |
| Context transfer (36) | MISSING | `CONTEXT_TRANSFERRED` appears nowhere in `atuned_src/ui` |
| Server sync of practice (29, 41) | CONTRADICTED | CLAUDE.md, one seam at sign in |
| Ritual page goal tile, history, avatar panel | MISSING on the page | `BUILD_STATUS.md` item 12 questions 1 to 3, left off because the approved picture has none |

#### #25 Becoming and avatar

The Avatar audit in `docs/design/avatar/` covers this TDD in full. Only the
two spot checks made today are listed, so the two files do not compete.

| Requirement | Status | Checked today |
|---|---|---|
| Purpose can be written by a person | PARTIAL | `BECOMING-AUDIT.md` R11 found no writer. Today `ui/avatarui.js` line 3285 writes `CURP.purpose` |
| Avatar data inside the saved record (32) | CONTRADICTED by code | `ui/avatarui.js` line 157 still keeps `atuned-avatar-side` outside the record |
| Non-negotiables (10) | MISSING | no `nonNeg` or non-negotiable in `atuned_src` code (two hits are pattern text in `patterns96.js`) |

#### #27 Daily summary

| Requirement | Status | Checked today |
|---|---|---|
| Engine: day record, changes, focus, contradictions, grounding | BUILT | `engine/daily.js` (`dlyChanges`, `dlyFocus`, `dlyContra`, `dlyGround`) |
| On screen | PARTIAL | `ui/daily.js` calls `dlyCompose`; `dlyRead` has no caller in `ui/` |
| The eight-part page (5) | CONTRADICTED | "The Summary is who I am today and what Source AI is seeing", ruled 27 Nov, with Source AI's button on the page; "no What is running and no masks" (`DECISIONS.md`, 4 Dec entry) |

#### #28 and #29 Deep psychological record

| Requirement | Status | Checked today |
|---|---|---|
| Every record exists, three research passes each | BUILT, in its own scope | KPI audit 24 Oct: 147 of 147 records, 441 of 441 passes |
| Links between records approved | MISSING | same audit: 0 of 36 mapping rows approved, 103 of 125 with no links |
| Records reachable in the app | PARTIAL | `engine/depthreg.js` (6 Dec): the app carries keys and states only; draft text is left out to keep the packed file under 2,000,000 bytes |

#### #30 CQ formula

| Requirement | Status | Checked today |
|---|---|---|
| CQ = Integrity times Intention over Resistance, model 3 | CONTRADICTED | `compute.js` line 84 `CQ_MODEL=2`; line 739 "Reverted". "One CQ" in `DECISIONS.md`. 19 Dec: "the lenses are the coherence formula, drawn", which draws the formula on the Body page and keeps CQ the 21 laws over 210 |

Recommendation: mark #30 and #44 superseded at the top of each file so no seat
builds from them.

#### #34 Compass

| Requirement | Status | Checked today |
|---|---|---|
| Inferno, Purgatorio, Paradiso text | BUILT as data | `engine/data/compass.js` |
| Hero's Journey board, one CQ position over 26 encounters | MISSING on main | no `hjLocate`; PR #156 closed unmerged |
| Shadow characteristics atlas, teacher opposites | MISSING on main | branch only |

#### #39 System congruency

| Requirement | Status | Checked today |
|---|---|---|
| One story reaches the Field with the person's yes and no | not re-checked | `reviews/CONGRUENCY-AUDIT.md` (2 Oct) found three breaks; the record-refused-on-reload break needs a fresh run, not a grep |

#### #43 Server (Reboot-OS TDD-03)

| Requirement | Status | Checked today |
|---|---|---|
| The TDD matches the server | CONTRADICTED by the code | TDD says 6 migrations, 21 tests, `index.js` 342 lines, store billing. Today: 17 migrations (to `0017_usage_day.sql`), 50 entries in `server/test`, `index.js` 76,996 bytes, plus `stripe.js`, `talk.js`, `voice.js`, `prac.js`, `funnel.js`, `usage.js`, `supabase.js`, none in the TDD |
| D1 database created | BUILT | `wrangler.toml` now has a real `database_id` (TDD said a placeholder) |
| Security review as a system | MISSING | `DEV_CHECKLIST.md` 4.6 OPEN |
| Rollback and restore drill | MISSING | `DEV_CHECKLIST.md` 5.1 OPEN |
| Live payments | MISSING | Stripe test key (above) |

#### #46 Privacy (Reboot-OS TDD-06)

| Requirement | Status | Checked today |
|---|---|---|
| Delete account, export my data, audit without content | BUILT | TDD-06; `server/test/delete-export.test.mjs` exists |
| The four rulings: lawful basis, retention, controller, access and complaint route | MISSING | `DEV_CHECKLIST.md` 1.6 still the top open item; `DECISIONS.md` has no ruling on any of the four (grep for lawful basis, retention period, controller, Article 9) |
| "Source AI is not connected and sends nothing" | CONTRADICTED | `talk.js` and `voice.js` exist; ruling 262 stopped the text, but the voice still sends spoken lines to OpenAI (`BUILD_STATUS.md` question 1) |
| Practitioner sight with consent, list and revoke | PARTIAL | migration `0014_practitioner.sql` and `ui/practitioner.js` exist; not checked against the consent rule today |
| HIPAA position written down | MISSING | `DEV_CHECKLIST.md` 1.7 OPEN |

#### Tally of section B

Read off this file, rows of the gap tables above (not the audit table):

    awk '/^## B\./,0' docs/design/TDD_INVENTORY_AND_GAPS.md | grep -E '^\| ' | \
      grep -oE '\| (BUILT|PARTIAL|MISSING|CONTRADICTED)[^|]*\|' | \
      grep -oE 'BUILT|PARTIAL|MISSING|CONTRADICTED' | sort | uniq -c

On 19 December that read: BUILT 13, PARTIAL 15, MISSING 32, CONTRADICTED 13,
over 73 graded rows, plus 1 row not re-checked (#39). Re-run it rather than
trust this line.

---

### C. What could not be read, said plainly

- Google Drive: out of scope by instruction.
- A main TDD whose path also exists on a branch with different text was read
  once, from main.
- `docs/mob-recorder-tdd.html` was read by its title and head only; it is a
  studio tool, not the app.
- No browser gate was run. Statements about what a screen shows come from the
  code and `BUILD_STATUS.md`, not from pixels.
- The Avatar system's full gap is not here: see `docs/design/avatar/`.
