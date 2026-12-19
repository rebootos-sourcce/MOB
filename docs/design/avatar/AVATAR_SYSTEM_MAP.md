# The Avatar system, mapped

Audit of 19 December, on branch `claude/body-brief` at `0632a6ec2`, read off `atuned_src/` and the built `source.html` run in Chromium at 1600 by 1000 (one shot at 390). Read only on code. Every claim names the function it was read from. Pictures are in `shots/`, named below.

**The one sentence.** The Avatar tab is a working, well wired becoming tool (who you are releasing, who you are becoming, the sniffer, the release queue, Whole, Harmonics, Boundary, masks, four field layers) that does not yet show a person their avatar getting better: the improvement lives in a number in the right rail, and the figure on the stage barely changes when a release lands.

---

## 1. Where it sits

| Thing | Value |
|---|---|
| Tab integer | `TAB.INTAKE`, 5 (`engine/core.js` line 172). The integer's name is history; the door reads Avatar |
| Bar entry | `{k:TAB.INTAKE, id:'iq', nm:'Avatar', cls:'tab-intake', sec:'play'}`, in Play after Compass, before Energetics |
| Host | `#iq`, painted into `#avbody` by `renderAvatar()` |
| Views | `AV.sub`: `becoming` (home, no pill since 11 December), `harm` (a switch over Becoming), `purpose` (Boundary, no rails), `arch` (Archetypes, hidden by `AV_ARCH_SHOWN=false`, 18 November) |
| Opened from | the bar; Discover's Avatar, Boundary and Masks cards (`storyui.js` `stavatar`, `stboundary`, `stmasks`); a drill (`drills.js` line 1945) |
| Repaint guard | `avSig()` fingerprints charge, entries, pairs, rituals, done count, intake answers, plan tier and status, identity, purpose. `avRefresh()` repaints only when it moves |

## 2. What the person sees, stage by stage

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

## 3. Every file, and what each does

### Renderers (`atuned_src/ui/`)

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

### Engine (`atuned_src/engine/`, host free)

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

### Tests that hold it

`tests/becoming.js`, `avatarwhole.js`, `avstage.js`, `avstage3c.js`, `avharm.js`, `harmtone.js`, `harmtonepage.js`, `dashavatar.js`, `avatarpurpose.js`, `avatargraph.js`, `avatargraph-runtime.js`, `avatargraph-ui-contract.js`, `torusaura.js`, `locks.js`.

## 4. What it reads from the record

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

## 5. How a release changes it

1. A press on Release first (`data-avfirst`), a point's rule (`data-avdo`), or a banked row (`data-avbrel`) calls `relPick(...)` then `avWatch(fromRule)`.
2. `avWatch` polls `RUN` every 400 ms; when the run is done (and not halted) it ticks the rule's day and calls `renderAvatar()`.
3. The repaint reads a new `compute()`: point size (`AV_PT_R` grown by weight), point light (`--q` from closure), Cleared and Held, Whole (`wholeOf`, new keys in `meter.unique`), a new Harmonics frame (new `history` row), the layers' scene (`chData`).

**What Whole counts, exactly** (`engine/avatar.js` `wholeOf`, 18 November): distinct release lines opened (35 percent), distinct reframe lines opened (35 percent), distinct days a ritual or challenge was marked done, up to thirty (30 percent). It never falls for a miss. **It does not read the avatar's pairs at all**: writing who you are becoming moves nothing, and a release on a pattern the avatar never named moves it the same as one the avatar named.

## 6. Every control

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

## 7. Layers (`AV_LAYERS`)

| Key | Name today | Lock | Drawn by | Reads |
|---|---|---|---|---|
| `torus` | **Torus** | tier two | `CHC.Scene` `ov.torus`, fitted by `avFigFit` | `chData(r)`, `torusField` |
| `aura` | Auric field | tier three | `AV_AURA_SVG` band, `avFigAura` | `auricField` via the scene's `sc.aura`, `sc.bio` |
| `ebody` | Energy body | tier four | `CHC.Scene` `ov.cloud` | `addrField` |
| `masks` | Masks | open | the Body renderer, `BMVIEW.avfig.on.masks` | `bmMaskRead` |

Off by default, chosen per viewer in the browser store. With every layer off no scene is made. At a past Harmonics stop the lens wears `.was` and draws no layer.

## 8. How it connects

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

## 9. What the owner has ruled (quoted, dated)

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

## 10. Built, stubbed, missing

### Built and working

- The pair writer, the sniffer reading it live, tags, the release queue ordered by the avatar (AVS4), per point held and pull counts (AVS5).
- Identity, the release name, the monthly review with Complete (S2, Stage 3c).
- Whole, from acts, with rituals and challenges counted.
- Harmonics: frames, rewind, Play, milestone lines.
- Boundary: purpose hexagram and six sides (S3 write path).
- Masks beside the figure, read through the Body's own `bmMaskRead`.
- Four layers on the Body's own figure, tier locked, off by default, stopping under Quiet.
- Energy dials, Potential slider, Save as a file, phone panes.
- Two moral dilemmas under Intake questions.

### Stubbed or kept dark on purpose

- `AV_FIG_RING=false`: the ring, its seven satellites and the Whole arc, still in code (`avRing`, `avLines`).
- `AV_ARCH_SHOWN=false`: Archetypes, ratings still validated and exported.
- Cycles, Rituals and Running cards: off this page since 21 November; their functions feed the Ritual page.
- `engine/rise.js`: the Kundalini rise has no surface; tier two in the table with `built:false`.
- The daily rule: beside the record until S7.

### Missing against "the avatar is the centrepiece"

1. **The avatar does not visibly improve.** Whole is a rail number. The stage shows charge (point size) and closure (point light) but a release lands with no moment: `avWatch` repaints, nothing marks before and after. Since 11 December no ring or arc sits on the stage.
2. **Whole ignores the avatar.** `wholeOf` counts every release, reframe and practice day, whatever the pairs say. Writing who you are becoming does not move it; becoming that person is not measured against the person described.
3. **The loop is not on the page.** Nothing draws discover, play, flow, embody as a circle or says which quarter the person is in, though `progress.js` already scores one act per quarter.
4. **Ritual markers per point (TDD section 17) are not drawn.** The point picker shows a tick for a story written, not the rituals working on it.
5. **The ritual link is one way.** The rule is not a ritual step (S7); rituals read the avatar, the avatar does not show the rituals.
6. **No layer for the Kundalini**, which is ruled tier two and has engine math.
7. **Becoming read model (S5), decisions (S6), evidence, alignment, regulation (S10 to S15)** are not built; there is no `engine/becoming.js`.
8. **No mark or milestone names the avatar** (ruled: no rewards from Whole; marks are a separate shelf and none points here).
9. **An empty Masks layer says nothing.** On a profile with no placed stories the Masks switch turns on and nothing draws (`07-loaded-layer-masks.png`).

## 11. What contradicts the Body package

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

## 12. Other findings

- **Two sets of names for the seven points on one page.** The Point section says Ground, Pleasure, Drive, Love, Speech, Clarity, Meaning (`AV_AREAS`, "placeholders for his ruling"). The Field section on the same rail says Root, Sacral, Solar, Heart, Throat, Brow, Crown. One word per concept is broken on one screen.
- **"Avatar" means two things.** The tab's figure, and the Compass's CQ circle (ruled 21 November). Not a defect by ruling; any copy that says "your avatar" has to say which.
- **Whole on a written but unreleased record reads a dash**, correct by the rule, but the person just did the page's main act and sees nothing add up.
- **Lead and the picked mask disagree in view.** Summary says Lead Adult while the stage shows Child picked. Correct (Lead is the heaviest), but nothing on the stage points at the lead.
- **`lockSees('mask')` reads false** while masks are ruled open; the Avatar's Masks switch is safe only because it carries `open:true`. Any surface that asks `lockSees('mask')` would lock it.
- **No page errors** in any state shot.

## 13. What the TDDs require that is not there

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
