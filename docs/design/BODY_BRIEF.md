# The Body, one stage: creative brief and technical spec

Written 19 December 2026 by the AAA crew round, all eleven seats voiced in one thread and reviewed in the six pairings of `docs/CREW.md`, on `origin/main` at `a086294` (the code read is unchanged from `d3cdbf3`; `a086294` adds only the crew files). Docs only. This is the package the visual design thread builds from and the integration thread wires against. Where this brief and a later ruling from the owner disagree, the ruling wins. Where it and `docs/design/APPROVED_PAGES.md` or the approved comp disagree, the order in `docs/design/EXECUTIVE_HANDSHAKE.md` decides: his latest ruling, then the measured comp, then the page text, then the toolkit.

Every count below that came off a run says the command and the day. Every other number is a design budget, and says so.

---

## 1. The idea, and what is decided

**One line.** The Body is the one stage, and every other way of seeing yourself is a lens that changes what the same body shows, one at a time, instead of a page you have to go to.

**The owner's ask, 19 December, in his words where he gave them.** Make sense of the Body and reduce pages. The Body becomes one stage, always visible; everything else becomes a button that changes what the same body shows, "so there is no mental overload jumping between screens." He said: "I've got the Legos but haven't assembled them." This brief assembles them. His follow up the same day: the crew must check expectations against what is already live, "some systems may already be built", and find where friction drops "without adding layers of complexity."

**Decided, and binding on this brief:**

| # | Decision | Source |
|---|---|---|
| D1 | The Body is one stage, always visible on its tab. | Owner, 19 Dec |
| D2 | Lenses are single pane: one on at a time, never stacked. | Owner, 19 Dec |
| D3 | Energetics folds into the Body. It keeps TAB integer 16 and its renderers, loses its bar entry, and `TABREAL` maps it to the Body. TAB integers are never renumbered. | Owner, 19 Dec; CLAUDE.md "Never renumber the TAB integers" |
| D4 | Anything Energetics carried that has no lens becomes a button on the Body (or is cut, with a reason, where it already lives elsewhere; see 3.5). | Owner, 19 Dec |
| D5 | Lenses sit on the left rail, above the overlay buttons (the stack from nerve to super complex). | Owner, 19 Dec |
| D6 | Left and right show only as a personal side reading: which side carries load. Never a claim about men or women. No sex, capacity or battery size claims anywhere. The wording keeps this honest as the app's own model, not physiology. | Owner, 19 Dec, marked DECIDED |
| D7 | The frame is 300 / 760 / 300 at 1440, scaled as one factor with the window (1 at 1440, held between .8 and 1.5). Every control meets the 44 px tap floor. | Ruling 272; BUILD_STATUS rows 1 and 12; `tests/design.js` gate 8 |
| D8 | The stage's room is the CQ room renderer `EnvFX` (`atuned_src/ui/envfx.js`), never a picture and never a flat colour. CQ, the coherence quotient, is the product's one coherence score, 0 to 100, the 21 laws summed over 210. | Handshake item 8; mob-canon glossary |

**Open, with the team's pick shipping unless he corrects it (section 7):** what "Balance" can honestly read until side data is stored; where the Balance tile sits; whether overlays dim under a lens; whether the Avatar page keeps its own copies of the three field layers; whether Energetics' "Top" view comes back as a button.

**The model in one paragraph, his, kept as the app's model.** The body is a battery with a clear circuit: earth positive below the feet, the feet negative, the crown positive. The nervous system is the copper wiring, two way between the wide field and local awareness. Clear wiring gives a luminous, symmetrical torus, a clear aura and energy body, and current flowing feet to head. Gummed wiring, like a crystallising lithium cell losing charge and holding less, gives torus distortion, an aura that collapses or over expresses, geometric collapse of the energy body, broken relationships between the points and the nerves, and inflammation from the negative register of unprocessed impressions. Over time one side is trained to lead.

Most of that is already arithmetic in the engine. `engine/charfield.js` carries his 11 December physics word for word as code: "the spine is an antenna, its base at the feet negative and the top of the head positive; energy climbs the spine, exits at the crown and comes back round the outside to the feet, and that return loop is the torus." This brief draws it; it does not invent it.

---

## 2. What exists today

Read off `origin/main` at `d3cdbf3`, 19 December. File and function names are the contract; line numbers are left out because they move.

### 2.1 The Body tab (TAB.ENERGY, integer 3, host `#emap`, bar name "Body")

| Element | Where it lives | What it does |
|---|---|---|
| The figure, front and back, two panels | `ui/map.js`, `bmRender`, `bmUse`, `BM.pan[0]` and `BM.pan[1]` | Nerves, the seven points (seats), the addresses placed at their nerve. Each panel has its own camera. |
| One figure mode | `BMVIEW` in `ui/map.js` (`one:true` on `masksview` and `avfig`) | The same renderer drawing one front figure. Already serves the Character page and the Avatar lens. |
| Overlay keys, left rail `#bmov` | `BMOV`, `BMOVL`, `bmOvBuild`, `bmOvToggle`, `bmOvPaint` | Rows today: Addresses, Charge, Pain / Flow, Masks, Saboteurs / Complexes, Hyper complexes, Super complexes / Nerve paths (a row of one, added 18 December, starts off). Several can be on at once. Session only, never saved (`BM.ov.on`). |
| Ring and number on each key | `bmOvVals` | A real value per key (heaviest address, flow share, painted pain). |
| Tier locks on keys | `lockFor`, `lockApply` in `ui/lock.js` | Saboteurs, complexes, hyper complexes and masks are greyed and padlocked at full size, never hidden. |
| Pain mode | `BM.mode==='pain'`, `bmSetMode`, `BM.paint` | Paint where it hurts. Painted regions carry a side, `l` or `r` (`G.reg[].side`, `bmRegName` prints "left" or "right"). Held in memory per profile, never saved: saving it is schema v2, the owner's. |
| Parts of the body `#bmregs` | `bmRegBar` | Front and Back part buttons with the heaviest address percent. |
| Seven points column `#bmseatp` | `ui/map.js` | How full each point is. |
| Press answers | `pmAnswer` in `ui/mapshelf.js` | A press opens the drill that already exists for that kind, in the right rail. |
| Guide rows | `GUIDE.emap` in `ui/guide.js` | Overlays, Parts of the body, The body, Seven points. |
| Insight rail | `GD_RAIL`, `rdShell` | The right rail answers what is pressed. |

### 2.2 The Energetics tab (TAB.ENERGETICS, integer 16, host `#cnen`, bar name "Energetics")

Made 30 November from the Compass's two leftover views ("The Figure is cut, and the two views of the same canvas that stood behind it, Top and the Registers, are this door", `engine/core.js`). Drawn by `ui/cone.js` into `#cnen`, the same renderer as the Compass.

| Element | Where it lives | What it does |
|---|---|---|
| Bar button | `shell/body.html`, `data-tabk="16"`, title "The compass from above and its registers, a playground still being built." | The door. |
| Views rail `#enviews` in `#enlrail` | `coneEnRail` | Two keys, one always on: **Top** and **Registers**. |
| Playground pill | `#enlrail .en-pill` | "A place for the energy views still being made." |
| Top | `CN_OV.top`, `CONE.top` | "Look straight down on the same eight axes." The Compass's axes from above, seven points bent around coherence. |
| Registers | `CN_OV.shells`, `coneRegisters` | Seven shells of light, one per point, Root outside and Crown at the centre; "An address holding charge falls in and goes dark." Tier locked, `lockApply(b,'reg')`. |
| Layers overlay `#cnbar` | `CN_OV.layers`, `coneOvBuild` | "Show the rings the axes are stacked on." Top only. |
| Drag to turn, scroll and pinch zoom, `#cnzoom`, keys F, plus, minus | `coneZoomAt`, the keydown handler gated on `S.tab===TAB.ENERGETICS` | Camera. |
| Coherence reading `.cone-read` | `coneRead`, pushed with `rdShell` | Same renderer and same rail as the Compass. |
| Coherence over time `#cngraph` | `coneGraph`, `seriesRead` | Same graph the Compass shows. |
| Right rail wanted | `WANT[TAB.ENERGETICS]={right:['you']}` in `ui/panels.js` | |
| Tab switch | `setTab` in `ui/panels.js`, the `TAB.COMPASS||TAB.ENERGETICS` branch | Closes one door's card before the other opens. |
| Guide rows | `GUIDE.cnen` in `ui/guide.js` | Views, The figure, Zoom, Coherence, Coherence over time. |
| Sound row | `ui/sound.js`, "Energetics view key", `[data-env][aria-pressed]` | The overlay earcon. |
| Left column key | `ui/ui.js`, `lcolen` | |

### 2.3 Already built elsewhere, and needed here

| System | Where | State |
|---|---|---|
| Torus physics | `torusField`, `torusRadiusAt`, `torusShapeAt` in `engine/charfield.js` | Live. His 11 December physics: series conductance up the seven points, speed, turbulence, reach. Gated by `tests/torusaura.js`. |
| Auric field | `auricField`, `auraAt` in `engine/charfield.js` | Live. Level, dominant point, share, a reach of a few inches, stronger toward the crown. |
| Seat means and address field | `seatField`, `addrField`, `charSeatState` | Live. Read `n.sq` as the last `compute()` left it. |
| The scene that draws torus, aura and energy body | `CHC.Scene` in `ui/chcloud.js` | Live on the Character page (held off the bar since 17 November) and on the Avatar page's figure lens. |
| Avatar layers on the Body figure | `AV_LAYERS`, `avFigScene`, `avFigFit`, `avFigAura` in `ui/avatarui.js` | Live. Torus, Auric field, Energy body, Masks, placed on the Body's own figure. Tier locked: torus tier two, auric field tier three, energy body tier four (`SIGHT` in `engine/plan.js`). Multi toggle, off by default. Stops its frame loop when off, hidden or still. |
| The room | `EnvFX` in `ui/envfx.js` | Ported 19 December, unchanged arithmetic. Used live by the Ritual page as a still (`rit9Room`, drawn once at t 0). Not yet on the Body. |
| Stillness | `REDUCED`, `rbStill()` in `ui/component.js` | Reduced motion, Quiet and the `rm` class all read as still. |
| Opening grow | `charGrow`, `CHAR_GROW_S` in `engine/charfield.js` | The Character field opens dim and grows to the real level. |
| Fold mechanism | `TABFOLD`, `TABREAL`, `tabOnBar` in `engine/core.js` | Live, with Accountability and Reflect folded through it. |

**Two stale references, named so nobody chases them.** The ask cites "seven energy layers at `atuned_src/engine/data/practice.js:121`" and DESIGN-ia.md section 4. Line 121 of `practice.js` is the teachers' practice block today, and DESIGN-ia.md's "seven layers" and the energy shelf (`ui/mapshelf.js`) describe the Body before 18 November. The layers became the overlay keys in `BMOV`, and the shelf was removed ("THE ENERGY SHELF LEFT THE RAIL, 18 November"). `BMOV` is the truth.

**One name collision.** "Lean" is already a product term: `LEANCUE`, `leanScan`, `leanRead` and `p.gates.lean` are the benign and malignant reading (`DESIGN-lean.md`). One word per concept, so the left and right reading cannot be called lean. The owner ruled on 19 December: **Balance**. SECOND COLLISION, named once and left to the owner: "Balance" is already a product term for the outward and inward mean (`balance()` in the engine, the Balance strip at `ui/ui.js:965`, the gloss entry `rail:balance` in `engine/data/gloss.js:370`). The team's pick: the lens is called Balance on screen as he ruled, its hover says it is the left and right of your body so the two meanings never read as one, the code ids stay clear of `balance()` (`bmLeftRight`, lens id `lr`), and the existing Balance strip keeps its name. If he would rather rename the strip, that is a separate small change.

### 2.4 Expectations against what is live

| Expectation | Already built and live | Missing |
|---|---|---|
| One stage, always visible | `#emap` and the two panel figure; one figure mode in `BMVIEW`; the 300 / 760 / 300 shell (#367) | Body round 4 itself (BUILD_STATUS row 8, not started); `EnvFX` behind the figure; the comp's one panel mode as a lens state |
| One lens at a time | The pattern exists on Energetics' rail: "One of the two is always on (coneOpen), so the pair reads as a choice" | A lens state on the Body; the Avatar's layers are multi toggle, the wrong pattern to copy |
| The three field views | `torusField`, `auricField`, `CHC.Scene`, `avFigFit` placing the scene on the Body figure, tier locks | A binding from the Body page to that scene; the energy body's collapse rule (3.3) |
| Energetics folded | `TABFOLD`, `TABREAL`, two precedents | One line in `TABFOLD`, the bar entry out, guide, sound and test updates |
| A smooth switch | `charGrow`, `rbStill`, camera easing on the panels | The lens choreography (4.5) |
| See yourself | Insight rail drills, ring values, the Charge and Flow readings | One reading line per lens; a before and after |
| His battery circuit | `torusField` is it, feet negative, crown positive | The earth terminal drawn: the two field anchors below the feet, Earth Star (address 111) and Gaia Gateway (address 112) |
| Left and right | Painted pain regions carry a side | Any stored side data; a word for it (Balance) |

---


## 2.5 The formula the lenses draw (his words, 19 December, corrects the first draft)

The first draft read the lenses from address charge only and let CQ colour the room. He corrected it: "Coherence is the entire thing. Coherence is your field. Coherence of 100 is your field without distortion. The resistance is what creates the distortion. The nervous system is neuroharmonic, the plexus system is geometric." The chain: intention goes down, integrity goes down (CQ falls), that creates SQ, the stress, which lives at an address on a plexus; DQ is the total sum of the SQ.

Team's pick, open to his correction: every field lens takes TWO inputs. CQ is the whole field: how even, luminous and far reaching it is, and at 100 it is drawn with no distortion at all. SQ is where the distortion sits: the addresses on the plexus where the torus pinches, the aura thins and the shape caves in. DQ, the sum of the SQ, is shown as the one total beside the lens reading. Balance stays the painted left and right. The 11 December physics in `engine/charfield.js` stays; CQ is fed in as the overall scale (a new input to `lensState`), which is an engine change with its own gate, and the first thing to build after the fold. His follow-up: SQ is the resistance, and "it's one formula driving the entire thing": the nerves (neuroharmonic), the plexus seats (geometric) and the energy output (the field). So each lens is that one formula drawn at a different scale: nerve level (SQ at an address), plexus level (the seat means), field level (CQ and the torus, aura and energy body). Recorded in DECISIONS.md, 19 December.

## 3. The model

### 3.1 Two kinds of control, and only two

- **A lens** answers one question about the whole person and changes what the stage draws around the figure. One on, or none. Pressing the lit lens again returns to the plain body. The plain body is the stage with no lens: nerves, points, addresses.
- **An overlay** marks things on the figure (addresses, charge, saboteurs and so on). Overlays keep the comp's behaviour: several can be on. They are not lenses and the single pane rule does not apply to them.

A lens is never a new page, panel, modal, slider or sub-control. It changes the stage and one line in the Insight rail. That is the whole of what a lens may do (4.8, the budget).

### 3.2 The lens list

Four lenses. The first three are the comp's field views in the comp's order. Balance is the owner's 19 December addition.

| Lens | The one question | Reads | Clear, in plain terms | Distorted, in plain terms |
|---|---|---|---|---|
| **Energy body** | What shape is my energy holding? | `addrField()` charge per address, grouped by point; the Registers' rule | Seven even shells, one per point, stacked at the points' heights, round and whole | Where an address holds charge, its shell falls in there and goes dark. Several at one point and the shape caves at that height |
| **Auric field** | How does my field show outward? | `auricField(r)`: `aura.level`, `aura.dominant`, `aura.share`, per point `open` | An even band a few inches past the skin, all the way round, slightly stronger toward the crown | Collapse: the band sits tight to the skin, thin and dim. Over expression: one point owns the field and pushes it out there while the rest thins |
| **Toroidal field** | Is current running feet to crown and back? | `torusField(means,igs)`: per point passage `g`, speed `V`, turbulence `turb`, reach | Current climbs the spine from the feet, leaves at the crown and returns round the outside to the anchors below the feet. One smooth, symmetrical loop | The loop pinches or bulges at a blocked point, slows everywhere (a block anywhere slows the whole loop, in series), flickers where passage steps, and reaches less far |
| **Balance** | Which side of my body carries more? | Painted pain by side (`G.reg[].side`, `BM.paint`), this session | Both sides carry about the same | One side carries more of what was painted. The reading names that side, in the person's own frame: their left is on the right of the screen in the front view |

The circuit, the nerves and inflammation are already on the page and are not lenses: the circuit is the Toroidal field (his physics makes the torus the return loop of the spine's current), the nerves are the figure itself plus the Nerve paths overlay, and inflammation is the Charge overlay. Adding a lens for any of them would be a second word for one concept.

### 3.3 The one conflict inside the built systems

Two built renderers disagree about what charge does to the energy body. `ui/chcloud.js` makes the point cloud denser and brighter where addresses hold charge ("Where it is dense and bright is where the 112 addresses carry charge"). The Registers make a charged patch fall in and go dark. His model says gummed wiring means geometric collapse. So the Energy body lens follows the Registers: charge caves the shape and dims it. Brightness where charge sits stays the Charge overlay's job, which is the inflammation in his model. The change is a named diff in the commit, not a silent one (team pick, 4.9).

### 3.4 Balance

One reading, never a type. It says which side carries more, in words, and nothing about why, who, or what kind of body. v1 can honestly say "carries" only, because the only side data in the product is pain painted this session, and painted pain is never saved. "Leads" (the side a person has trained dominant over time) needs data the product does not hold: a stored side history or one stated answer. That is the owner's call (7, Q1). Until then the lens never says "leads".

Banned in every Balance string, label, tooltip and reading, and gated (5.7): masculine, feminine, male, female, man's side, woman's side, yin, yang, capacity, battery size, stronger, weaker.

### 3.5 Every Energetics element, mapped

| Energetics element | Goes to | Reason | Friction removed |
|---|---|---|---|
| Bar button (`data-tabk="16"`) | **Cut** | The fold (D3). | One door less in Play; Play reads Field, Body, Compass, Avatar |
| Host `#cnen`, `coneOpen`'s Energetics path, `CONE.en` | **Kept, unreachable** | His word: keeps its renderers. `TABFOLD` routes 16 to the Body, so nothing opens it | A stored tab 16 lands on a working page, not on Summary |
| Registers view | **Becomes the Energy body lens** | It already draws the energy body as seven shells with collapse where charge sits; the lens draws that rule around the figure instead of on a separate canvas | The energy body is seen on your body, not on a diagram you have to map back |
| Registers' tier lock `reg` | **Becomes the Energy body lens's lock `ebody` (tier four)** | `ebody` is the Avatar's existing lock for the same layer; one layer, one lock | One answer to "what does my plan show" |
| Top view | **Cut** | It draws the Compass's eight axes from above. That question lives on the Compass, and a button on the Body that shows axes instead of the body is a second page wearing a button | No view that changes subject under you |
| Layers overlay (rings under the axes) | **Cut** | Only ever drew on Top | |
| Playground pill | **Cut** | Lenses are product. A locked lens says what unlocks it (`lockSay`) | No "still being built" sign on a working surface |
| Drag to turn | **Cut** | The Body is front and back, flat. A turning camera is a second way to move one figure | One way to move the stage |
| Zoom keys and `#cnzoom`, F, plus, minus | **Becomes the Body's own zoom button** (the comp's lower right "1.0×" pill) | The Body already zooms its panels | One zoom, one place |
| Coherence reading `.cone-read` | **Cut here** | Same renderer on the Compass | No duplicate reading |
| Coherence over time `#cngraph` | **Cut here** | Same graph on the Compass | No duplicate graph |
| Right rail `WANT[TAB.ENERGETICS]` | **Folds into the Body's rail** | | |
| Guide rows `GUIDE.cnen` | **Cut; lens rows added to `GUIDE.emap`** | | Help describes the page that exists |
| Sound row "Energetics view key" | **Becomes "Body lens key"**, same earcon | | |
| Keydown handler on `TAB.ENERGETICS` | **Dead after the fold**; left in place with the renderer | | |

D4 says anything with no lens becomes a button. After this table only the zoom is that case, and it becomes the comp's existing button. Top and the two coherence pieces are cut because they have a home already, not because they are homeless. If he wants Top back as a button, it is one line (7, Q5).

---

## 4. The crew, in pairings

Ruled 19 December (`docs/CREW.md`): the crew reviews in six pairings, one short joint note each, and systems, technical and game join any pairing that touches state, performance or the loop. Each note ends with what it agrees, where it disagrees, and the team's pick. Every seat's single biggest friction and cheapest fix is gathered at 4.7.

### 4.1 Story and look: creative, art, innovation, narrative (game joins for the loop)

- **Creative.** One question, "what is running me, and where", was answered in three places that disagreed: the Body, Energetics and the Avatar's layers. The idea is right and the execution was scattered, so the fix is assembly. The test for every build: a stranger opens Body, presses Toroidal field, and inside four seconds says "it bends there, at my stomach", with no caption telling them to.
- **Art.** The stage is the `EnvFX` room coloured by CQ, red low, slate at 50, pale sky high. Order of depth: room, then field, then figure, then overlays. A lens is light, not paint: clear reads as even and luminous, distorted as uneven exposure, never as red alarms, because red already means low CQ in the room.
- **Innovation.** Every body visualiser shows a state. Nobody shows the change. Pairing 3 owns the version that does.
- **Narrative.** The lens names stay the comp's: Energy body, Auric field, Toroidal field. The fourth is Balance (owner's word, 19 December; "lean" already means benign and malignant, and "Balance" also names the outward and inward strip, see the collision note in section 2).
- **Game.** Lenses are the play step of discover, play, flow, embody, and need no points: the reading names the point carrying the most, which is the point the ritual's practice is chosen for (`ritFor`).

**Agree:** one stage, one renderer (`CHC.Scene`) bound to the Body's figure, the Avatar calling the same scene so the two never disagree about a pixel. **Disagree:** whether Balance is a lens (creative: he named it in his model) or a reading on Pain (narrative: paint is its only data). **Team's pick:** a lens, honest about its source, with an empty state that names what puts it in.

### 4.2 Screen and motion: art, UI UX, creative, animation (technical and systems join)

- **UI UX.** The ICP sample in `ui/personas.js` is mostly people for whom nine overlays already cost working memory, which runs at about four items. The lens system costs one decision: which way do I want to see myself. One tap from the Body reaches any lens. A lit lens is undone by pressing it again or by Escape, both named in its hover. Locked lenses stay at full size, greyed with the padlock, so the rail never reflows.
- **Art.** Lens tiles share the overlay tiles' grid, size and baseline exactly; the comp's row of three stays as drawn. Between the lens block and "Overlays": a hairline with the same gap above and below it, no new header. Marks are ring, not fill, one family: the `AV_LAYERS` paths for torus, auric field and energy body; Balance gets a new mark in that family, two half rings either side of an axis. On state is black with white text and mark, never blue.
- **Animation.** A lens is a surface transition, never a wipe of the stage (timings in 4.5).
- **Creative.** The parts grid stays below the first look.
- **Systems.** `S.lens` is view state in the browser store, never the record (5.3).
- **Technical.** Canvas for room and field, SVG stays for nerves, points and overlays.

**Agree:** under a lens the stage goes to the comp's own one panel layout, front centred and points at the far right; Balance keeps two panels, because paint can be on the front or the back. **Disagree:** overlays under a lens. UI UX: off. Art: dimmed to 40 percent. Game: full. **Team's pick:** 40 percent, switches keep their state, full again when the lens clears.

### 4.3 Invention and feel: innovation, experiential, creative as the cross (game and systems join)

- **Experiential.** What I would cut first: the second and third homes for the field (Energetics and its Playground sign), the coherence graph repeated off the Compass, the turning camera. Then the felt result.
  - First look: your body is already there, on a room whose colour is your coherence. Nothing asks you to go anywhere.
  - First lens: you press Toroidal field, current rises from your feet, and it bends at a point you already know. That is recognition, not information.
  - Fifth lens: the same point shows up in every lens. The torus pinches there, the field thins there, the shape caves there. Four views become one cause. That convergence is the experience, and it costs no new control.
  - Then the loop: release from that point (discover, flow), come back, watch it move (embody).
  - Tested at 1440 and 2000 wide. The seat's own 390 check is set aside by the handshake's desktop only rule (rule 157).
- **Innovation.** The version nobody has shipped: when you come back to the Body from a release you opened there, the stage opens on the lens that moved most, plays the shape from before to after once, about two seconds, then holds the after. No number, no badge, no streak.
- **Systems.** Nothing new is stored: hold the lens facts in memory when the release opens and compare on return. `snapshot()` rows (`engine/schema.js`) carry no per point means and do not need to.
- **Game.** I looked for an existing points or firsts system to reuse for a mark on first lens use and chose none: a reward for pressing a tile teaches pressing tiles. No variable reward, no streak, no loss frame.

**Agree:** the before and after, once per return, from memory. **Disagree:** when. Innovation wants it with the first lens. Experiential wants the four lenses smooth first, because a reveal on a rough stage reads as a glitch. **Team's pick:** later, step 7 of the build order.

### 4.4 Words and look: narrative, creative, art

Every word, in the house voice: sentence case, short, physical, no soft wellness language, no em dashes. Meanings live on hover and tap through `unp()` and `engine/data/gloss.js`, never as a caption on the page; two sentences at most in the ink bubble.

**Labels.** Energy body. Auric field. Toroidal field. Balance.

**Hovers.**

- Energy body: "The shape your seven points hold together. Where an address holds charge, the shape falls in."
- Auric field: "How your field shows past the skin, a few inches out. Open points widen it, closed points thin it."
- Toroidal field: "Current climbs your spine from the feet, leaves at the crown and comes back round the outside. A blocked point bends the loop."
- Balance: "Which side of your body carries more of the pain you painted. Your left is on the right of the screen."
- A lit lens adds: "Press again, or Escape, for the plain body."
- On each lens term in the gloss: "This is the app's model of your body, not a medical reading."

**Readings, one line in the Insight rail, words and never numbers** (rule 7: a number is shown only if he asked for it):

- Energy body: "Your energy body holds its shape." / "Your energy body falls in at the heart and the throat."
- Auric field: "Your field is even all round." / "Your field sits close to the skin." / "Your solar point pushes your field out and the rest thins."
- Toroidal field: "Current runs feet to crown and back, unbroken." / "Current stalls at the sacral point. The loop bends there."
- Balance: "Both sides carry about the same." / "Your right side carries more."
- Empty, no reading: "Nothing read yet. A story puts it in."
- Balance, nothing painted: "Paint where it hurts and the side that carries it shows."

These lines are computed facts set in fixed words, not Source AI composing, so they carry no Source AI mark. If a later pass routes them through `insightSay`, they take the mark and `srcLineOk`.

Where a count of addresses is named on a lens screen, it says the structure first: 108 somatic addresses, each at a named plexus or nerve, plus 4 field anchors, two above the head and two below the feet. Never a bare total on a screen that has not said that.

**Agree:** the words above, and the banned list in 3.4. **Disagree:** art asked for the hover's second sentence on Balance to go ("it explains drawing"); narrative kept it, because a person reading their right side on the left of the screen will misread their own body. **Team's pick:** keep it, in the hover only.

### 4.5 Motion and invention: animation, innovation, technical answers cost

- **Animation.** Out: the old field fades in 180 ms, ease out. Camera: two panels glide to the one panel view in 360 ms, ease in out. In: the new field grows from the feet to the crown in 600 ms, because current rises that way in his model, on the existing `charGrow` curve at a 600 ms span. Clear breathes on the Vitality rate the torus already carries (`charOscillation`). Distorted arrives once per open, clear shape to real shape over 1.2 s, then holds and breathes; never a loop of collapse, nobody should watch themselves fail on repeat. Turbulence is flicker in the current's speed, not shake. Re-press: the field drains crown to feet in 240 ms.
- **Reduced motion floor.** `rbStill()` true means the end state, drawn once. No grow, no breathing, no glide, no fades. Never a faster animation.
- **Innovation.** I want the room alive, drifting with your chaos, since a still room under a living field is a stage set.
- **Technical, the cost, measured.** `EnvFX.draw` on the 760 by 764 centre, node 22 with a stub canvas, so arithmetic only and before the real paint: 9 to 13 ms a draw at step 6, 5 to 7.5 ms at step 8, across CQ 20, 50 and 85 (scratch bench, 19 December; repeat it in the first PR on a real browser). The budget is 8 ms of a 16.7 ms frame, everything included. So the room is a still, drawn once on open, on a CQ change and on resize, as the Ritual page already draws it. The lens field is `CHC.Scene`, made on first press, so a person who never presses a lens pays nothing; its governor and stop rules exist (`avFigFrame`).

**Agree:** every timing above, and the floor. **Disagree:** live room or still. **Team's pick:** still. A live drift only later, at step 8 and 10 frames a second at most, and only if a real browser measures it under 3 ms a frame averaged.

### 4.6 Sound: sound with creative, art, innovation, experiential, narrative

- **Sound.** Nothing new is heard in v1. Lens tiles join the existing overlay earcon in `ui/sound.js` by a selector row (`[data-bmlens][aria-pressed]`), as Energetics' view keys did. Opt in, remembered, off by default. A re-press to clear is silent. I refused a tone per lens: four new sounds for four tiles is a layer, the thing this round removes.
- **Innovation.** The engine already computes a chord from the points (`chordOf`, `engine/charfield.js`). The Toroidal field could voice it when sound is on, consonant when the loop is clear.
- **Experiential.** Only if it is felt without being learned. A chord that changes as the loop bends passes that test; a tone per tile does not.
- **Creative, art, narrative.** No objection to silence; the chord must never speak words or claim a state the reading line does not.

**Agree:** v1 is the shared earcon only. **Disagree:** the chord, now or later. **Team's pick:** later, after its own listening test.

### 4.7 Each seat's biggest friction, and the cheapest fix

| Seat | Biggest friction | Cheapest fix |
|---|---|---|
| Creative | One question, three doors | The fold plus one renderer |
| Art | Lenses, overlays and parts stacked in one 300 wide column | A hairline with equal gaps, no new header |
| Innovation | A lens shows where you are, not that you moved | The in memory before and after, once per return |
| Experiential | Four lenses read as four facts until they converge | The reading line names the same point in every lens it bends, so the convergence is said, not inferred |
| Animation | A lens that snaps reads as a new page | The feet to crown grow, 600 ms, on `charGrow` |
| Sound | An earcon on every press is noise | Lenses share the overlay earcon; clear is silent |
| Systems | The pull to persist lens state or side data in the record | Browser store only; side data waits on his schema ruling |
| Technical | `EnvFX` live at step 6 eats the whole frame | A still |
| UI UX | Re-press to clear is invisible | The hover says it, Escape does it |
| Game | Lenses become toys with no reason to return | The reading points at the point a release or ritual can work |
| Narrative | "Lean" already means benign and malignant | The word Balance, gated |

### 4.8 The complexity budget

Design budgets, not measured counts.

| Budget | Ceiling |
|---|---|
| Stages on the Body tab | 1 |
| Lenses lit | 1, or none |
| Things to track at once | 4: the figure, the lens, the overlays on, the reading line |
| Taps to any lens | 1 from the Body; at most 3 from anywhere in the app (Play, Body, lens) |
| Controls the lens system adds | the lens tiles, nothing else |
| Text a lens adds to the surface | 1 reading line in the Insight rail |

**The rule: no lens adds a layer.** A lens changes what the stage draws and the one reading line. It adds no page, panel, modal, sub-control, slider, legend or number. Gated: the count of interactive elements on the page is the same before and after any lens press (5.7).

### 4.9 Across the pairings: open disagreements and the team's pick

| Question | Seats | Team's pick |
|---|---|---|
| What charge does to the energy body | Technical: reuse `chcloud`'s brighter where charged, it is built. Creative and systems: his model says collapse, and the Registers already draw it | **Collapse.** Reuse the scene, invert the rule for this lens, named in the commit |
| Overlays under a lens | UI UX off, art 40 percent, game full | **40 percent** |
| Room live or still | Animation and innovation live, technical measured | **Still** |
| Balance a lens or a Pain reading | Creative lens, narrative and UI UX on Pain | **A lens** |
| Two panels or one under a lens | Art both, UI UX one | **One, from the comp; Balance keeps two** |
| Before and after now or later | Innovation now, experiential later | **Later** |
| The chord | Innovation now, sound later | **Later** |

---

## 5. Technical spec, the contract

### 5.1 Tabs

- `engine/core.js`: remove the `{k:TAB.ENERGETICS, id:'cnen', ...}` entry from `TABDEF`. Add `TABFOLD[TAB.ENERGETICS]=TAB.ENERGY;` with a dated note quoting his 19 December words. `TAB.ENERGETICS` stays 16.
- `shell/body.html`: remove the `data-tabk="16"` button and update the Play section title to "Play. Field, Body, Compass and Avatar." Keep `#cnen` and `#enlrail` in the markup, hidden, because `ui/cone.js` looks them up by id.
- `ui/panels.js`: `setTab` already routes through `TABREAL`; the Energetics branch and `WANT[TAB.ENERGETICS]` become unreachable and stay. When a stored or called 16 resolves, `S.lens` is left as the device had it.
- `ui/guide.js`: drop `GUIDE.cnen`; add lens rows to `GUIDE.emap`.
- `ui/sound.js`: replace the "Energetics view key" row with `{kind:'Body lens key', sel:'[data-bmlens][aria-pressed]', snd:'overlay', attr:'data-bmlens', ...}`.

### 5.2 Hosts and ids

| Id or selector | What | Inside |
|---|---|---|
| `#bmlens` | The lens group, `role="group"`, `aria-label="Lenses"` | `#bmlrail`, before `#bmov` |
| `[data-bmlens="ebody|aura|torus|sides"]` | One tile each, `fbOrb` with `label:true`, `aria-pressed` | `#bmlens` |
| `#bmroom` | The `EnvFX` canvas, behind the figure | The Body well |
| `#bmlenscv` | The lens field canvas, `CHC.Scene` | The Body well, between `#bmroom` and the figure |
| `.bm-lensread` | The reading line | The Insight rail, first in the drill |

### 5.3 State

- `S.lens`: `''` or one lens key. View state, not validated, not saved to the profile. Read from the browser store key `bmlens` on boot and written on change, every read and write in try and catch. A locked lens read from the store falls back to `''`.
- `BM.lensPrev`: the in memory before for 4.3. Cleared on profile change. Never saved.

### 5.4 Functions to add (UI, `ui/map.js` unless said)

| Function | Contract |
|---|---|
| `bmLensSet(k)` | Pressing the lit key sets `''`; otherwise sets `k` if `lockFor(k)` allows. Writes `S.lens` and the store, calls `bmLensPaint()`, `bmOvPaint(BM.r)`, and the panel layout switch. No event bus: the product has none, and the sound table hooks by selector |
| `bmLensPaint()` | Tiles' `aria-pressed` and `.on`; locks; hovers from the gloss |
| `bmLensScene()` | Makes `CHC.Scene` on first use, fed with `chData(r)`; sets `sc.ov` for the lens; reuses `avFigFit`'s placement on the front panel |
| `bmLensRead(r,k)` | Returns `{state:'clear'|'bent'|'unread'|'locked'|'empty', line}`. Lines from 4.4 |
| `bmLeftRight()` | From `BMG.reg` and `BM.paint`: the heaviest painted value by side. Returns `null` when nothing is painted |
| `bmRoom()` | Draws `EnvFX` once into `#bmroom` with `cq: r.unread?50:r.CQ`, `step:6`, `t:0`; redraws on CQ change and on resize, as `rit9Room` does |
| `lensState(r)` (engine, `engine/charfield.js`, host free) | Pure: returns the per lens facts the words are built from (per point passage and the weakest point for the torus; level, dominant and share for the aura; the points whose addresses hold charge for the energy body). No words in the engine |

### 5.5 What each lens reads

| Lens | Engine | UI |
|---|---|---|
| Energy body | `addrField()`, `seatField()` | `CHC.Scene` with the collapse rule |
| Auric field | `auricField(r)`, `auraAt` | `avFigAura`'s band, on the Body |
| Toroidal field | `torusField(means, igs)`, `torusRadiusAt` | `CHC.Scene` torus, plus the earth terminal at addresses 111 and 112 |
| Balance | none | `bmLeftRight()` |

### 5.6 Data that does not exist yet

- Any stored side data. Waits on his schema ruling (Q1).
- A "leads" answer. Same.
- The energy body's collapse geometry drawn around the figure. The visual thread draws it; the rule is the Registers' (`coneRegisters`).
- The earth terminal as a drawn part of the circuit. The anchors exist as addresses 111 and 112; nothing draws them as the loop's earth today.
- Per point means in history. Not needed: 4.3 uses memory.

### 5.7 Tests and gates

| Gate | Change |
|---|---|
| `tests/bodylens.js` (new) | One lens at a time; re-press and Escape clear; the store remembers per device; a locked lens is greyed at full size and its press does nothing; `rbStill` draws the end state with no transition; the interactive element count is the same before and after a lens press; every lens string passes the banned word list in 3.4; a stored tab 16 lands on the Body |
| `tests/landing.js` | A stored `source.tab` of 16 opens the Body |
| `tests/guide.js` | `cnen` rows gone; lens rows resolve to real elements |
| `tests/locks.js` | Lens tiles take `torus`, `aura`, `ebody`; Balance is open |
| `tools/monitor.js` | Already reads `TABDEF`, so Energetics drops out of the walk on its own. Add a walk of each lens on the Body; the field canvas is counted in lit pixels against its own floor, as the Field is |
| `tests/nocaption.js` | Lens tiles and readings: hover only, no caption line |
| `tests/design.js` | Gate 8, every lens tile at least 44 by 44 |
| `tests/collide.js` | The reading line and the tiles |
| `tests/functional.js` | Its `cnen` references move to the Body |
| `python3 .claude/skills/atuned-voice/check.py --objections` | Every new string |
| `tests/torusaura.js` | Unchanged; the engine does not move |
| `tools/shots.js` at 1440 by 900 and 2000 by 1014 | Before and after pictures in every PR, each lens on |

Read every count off the run. None is typed here.

### 5.8 Build order

1. **The fold.** `TABFOLD`, `TABDEF`, the bar button, guide, sound, landing. Small, and it makes the page count drop on day one.
2. **Body round 4.** The comp, the 300 / 760 / 300 frame, the `EnvFX` still, the overlays in the Field's order with Masks last (the comp's order), the charge pill, the figure's outline and fill (BUILD_STATUS row 8).
3. **The lens state and the Toroidal field.** Tiles, `S.lens`, one panel mode, the scene bound to the Body.
4. **Auric field.**
5. **Energy body**, with the collapse rule as a named diff.
6. **Balance.**
7. **Before and after** (later).

No more than three agents building at once, swarming one item at a time (his 19 December ruling).

---

## 6. Handoff checklist

### The visual thread delivers

- [ ] The lens tile, four states each: off, on (black, white text and mark), locked (greyed, padlock, full size), hover. At 1440 and 2000 wide.
- [ ] The Balance mark, ring not fill, in the `AV_LAYERS` family.
- [ ] The rail: lens row of three as in the comp, the Balance tile (see Q2), a hairline, then Overlays, then Front and Back parts. Even spacing, symmetrical about the column's axis.
- [ ] Each lens, clear and distorted, on two profiles from `ui/personas.js` (one high CQ, one low), in the one panel front view on the `EnvFX` room.
- [ ] The earth terminal: how the two anchors below the feet read as the loop's ground.
- [ ] The energy body's collapse: how a shell falls in and darkens.
- [ ] Overlays at 40 percent under a lens.
- [ ] Motion as a timed storyboard of 4.5, and the reduced motion end state.
- [ ] Every comp built by editing a copy of the real file, never reconstructed from a screenshot (CLAUDE.md, the Dashboard ruling of 14 November).

### Integration wires

- [ ] The fold (5.1), all of it.
- [ ] `S.lens`, the store, `bmLensSet`, `bmLensPaint`, `bmLensRead`, `bmLeftRight`, `bmRoom`, `lensState`.
- [ ] `CHC.Scene` bound to the Body's figure, created on first press, stopping when off or still.
- [ ] The collapse rule as a named diff.
- [ ] Gloss entries and hovers through `unp()`.
- [ ] Every gate in 5.7, green, and screenshots looked at.
- [ ] BUILD_STATUS row 8 kept current.

---

## 7. Questions for the owner

Each one ships the team's pick unless he says otherwise (no blockers ruling, 21 November).

**Q1. What Balance can honestly say.** Today the only left and right data is pain you paint, and it is forgotten when the page closes. So Balance can say "your right side carries more" for this visit, never "your right side leads over time".

- a. Ship "carries", from paint, this visit only. Costs nothing new. **Team's pick.**
- b. Remember painted pain with the profile so Balance can show a side over weeks. A new saved field (schema v2, yours), plus delete and export like the rest of your record.
- c. Add one question at Intake: "Which side do you lead with?" One new saved answer. Lets Balance say "leads".

**Q2. Where the Balance tile sits.** The comp has a row of three lenses. A fourth breaks the row.

- a. A row of one, centred under the three, the same way Nerve paths sits under the overlays today. **Team's pick.**
- b. Two rows of two. Changes the approved row.
- c. No tile: Balance shows when Pain is on. Fewer tiles; harder to find.

**Q3. Overlays while a lens is on.** Example: Charge and Saboteurs are on, you press Toroidal field.

- a. They stay, at 40 percent, so the field leads. **Team's pick.**
- b. They switch off until the lens clears. Quieter, but your switches seem to change on their own.
- c. They stay at full strength. Busiest.

**Q4. The Avatar page's own field layers.** The Avatar page has Torus, Auric field and Energy body switches on its figure too.

- a. Keep them, drawn by the same renderer, so they can never disagree. **Team's pick.**
- b. Remove them; the Body is the one place to see the field. One fewer copy; the Avatar loses something it shows today.

**Q5. Energetics' "Top" view.** It shows the Compass's eight axes seen from above, not your body.

- a. Cut it; the Compass is its home. **Team's pick.**
- b. Bring it back as a button on the Body. One line, but a button that shows axes instead of your body.

---

## 8. Where this brief most needs strong judgment

These are the calls a stronger model, or the owner, should recheck first. Everything else in the brief is read off the code and the rulings and is low risk.

1. **Cut against button against lens (3.5).** Top is cut, not made a button, on the reading that it answers a Compass question. D4 says anything with no lens becomes a button, so this is the call most likely to be read as going against his words. The coherence reading and graph are cut on the same reasoning (they live on the Compass already).
2. **The Registers become the Energy body lens, and the collapse rule wins over `chcloud`'s brightness (3.3, 4.9).** This changes what a built renderer does with charge for one lens. It is a meaning call about his model, not an engineering one.
3. **Circuit, nerves and inflammation are not lenses (3.2).** The brief folds his battery circuit into the Toroidal field on his own 11 December physics. If he sees the circuit as its own way of looking, that is a fifth lens and the rail changes.
4. **Balance (3.4, Q1, Q2).** What it can honestly say with session only paint, and where the fourth tile goes against an approved row of three.
5. **Overlays at 40 percent under a lens (4.2, Q3).** Three seats, three answers.
6. **One panel under a lens (4.2).** Read from the comp's own one panel spec line; check it against the comp opened in a browser.
7. **The still room (4.5).** The bench is node arithmetic with a stub canvas, not a browser paint. Re-measure before treating the live drift as closed.

## 2.6 The fields radiate (owner ruling, 19 December)

His words: "When I think about the body as an object, I think about it as a volume that is emanating energy. The core of our being is a point, it radiates out. The nervous system is like an antenna, it radiates out... the math that I was using for the shape of the field is an inverse square law. So it should be circular, but it should be distorted wherever the plexus are collapsed or the nerves are collapsed... purely computational. Driven by the SQ... there's a clamp so that it reaches near the edges of the center column."

Spec: Auric field and Toroidal field are drawn from the core outward. Strength falls as 1/r squared, so the rings sit at r = R1 x sqrt(k). Clear field is a circle. Each collapsed plexus or nerve (its SQ) dents the radius at that bearing. Nothing is hand-drawn per state. The drawing is clamped near the edge of the centre column. Lens row: four buttons across the top of the left rail.

## 2.7 Balance and Masks are drawn on the body (owner ruling, 19 December)

Balance: no side bars. The body itself is shaded left and right, heavier where more is held, even when balanced. Masks: colourised inside the body, "almost like a map where their strengths are coming from". Each of the seven masks is one colour that pools where its strength sits on the body, brighter and wider where stronger, with contour rings round the strongest. Strength per mask comes from the person's own reading, never a fixed picture.

## 2.8 The Auric field shows the dominant aura (owner ruling, 19 December)

His words: "the auric field will radiate the dominant aura of the person. Whatever happens to be open the most. But all the colors come through. So there'll be a dominant one." Spec: every aura colour is drawn as its own ring set, so all of them come through. The colour that is open most carries the glow, the heaviest rings and the widest fill. Which colour is dominant comes from the person's own reading, never a fixed default. The shape is still the inverse square field in 2.6, dented by SQ.

Addendum to 2.8, his words: "It's almost like a rainbow outside of the body." So the auric field is drawn as filled colour bands stacked outward from the body, one band per aura colour, the dominant band the widest and brightest, every band following the same dented inverse square outline.

Second addendum to 2.8, his words: "no more than a couple inches away from the body. So it'll silhouette the body... with the dominant color being the one that is on top." So the aura is a thin set of colour bands that hug the body's own outline, a couple of inches out at most, not a big halo. The dominant colour is the outermost and widest band. Where SQ shows a collapse, the bands thin on that side. This supersedes the wide clamped halo for the Auric field only; the Toroidal field keeps the radiating inverse square form in 2.6.

## 2.9 The Toroidal field is a torus (owner ruling, 19 December)

His words: "It's not just a toroidal field. It's a torus field. Starting from the feet to the crown of the head, and it goes out from there." Spec: a true torus. Flow enters at the feet, rises through the core of the body to the crown, leaves, loops out and returns to the feet. Nested loops are spaced by the inverse square law (radius grows with the square root of the level) and clamped near the centre column's edge. Where SQ shows a collapsed plexus or nerve, the loop on that side pinches. The first cut radiated spokes from a point, which he rejected.

## Package for the Opus pass (19 December)

Contents, all on branch `claude/body-brief`:
- This brief, with every 19 December ruling in his words: lens row (four buttons across the top of the left rail, then the stack icons, then tools), formula (2.5), radiating fields (2.6), Balance and Masks on the body (2.7), Auric field as thin dominant-outermost rainbow bands (2.8), true torus feet to crown (2.9).
- `docs/design/body-wireframes.html`, the wireframe sheet at version 15 (also at https://claude.ai/artifact/PFXVVBFNUaUW7Yinp7zM7r).
- The UX director's flow review: verdict good with changes (shape carries lens versus stack, even 44px spacing and a phone plan, one flip button instead of Front and Back, open on Energy body with Plexus on).
- The team review of UX, art and technical directors, appended below when it lands.

Scope note, his words, 19 December: "Don't worry about the phone. We're doing desktop first." The Body page is designed and reviewed at desktop width. The 390 phone frame is parked, not dropped.

## Team review, 19 December (UX and technical; art review pending)

UX director, ranked: (1) Auric and Toroidal draw the collapse on screen left but the text says "your left", which in front view is the person's right; Balance is right. Draw from the person's frame, flip in Back view. (2) No empty-profile state frame, Balance and Masks have nothing to show without a reading. (3) About 17 choices on the left rail, target under 12; per-lens tools break the brief's own no-sub-control rule; cap tools at 2, cut the panel. (4) Charge, Pain, Chakras and Nerve paths overlays have no row. (5) Lens plus stack plus Masks together is undefined. (6) Masks legend in the centre column and the Masks label in the rail are captions; legend to the right rail, label to hover. (7) Colour alone carries meaning for seven aura bands and seven mask hues; add a second cue and name on hover. (8) Tool pills and Front/Back are 34px, floor is 44. (9) Energy body lens icon looks like the Nerve icon. Phone frame parked per desktop first.

Technical director, ranked: (1) Folding Energetics breaks seven calls in `tests/functional.js`, `locks.js`, `collide.js`, `guide.js` and `design.js` that look for `#cnen`, `coneOpen`, Registers; move them in the fold commit, half a day. (2) The seven masks do not exist: `MASKS` has 6, `r.maskRing` reads 5 (Professional hidden). Strength already exists as `r.maskRing[].w` (mean SQ) and `.bands`. Needs his ruling on which masks. (3) Balance has no data: side lives only in `BM.paint`, never saved; show an empty state; saving side is schema v2, his call. (4) Gloss says "This instrument does not measure" the aura; dominant aura is `auricField(r).aura.dominant` and `.weights`, no new storage; the words need his ruling. (5) Cost is low, about 0.2ms for the outline (estimate); render bands to an offscreen canvas on `compute()` only. (6) Add `lensState(r)` and the dent kernel to `engine/charfield.js` as numbers only with its own test; add a dated note against the `auraAt` no-tail comment.

## Masks: five, not seven (owner answer, 19 December, by voice, confirmed "That's all")

The masks on the Body page are five: Child, Preteen, Teen, Adult, Ideological. The book's seven (Young adult, Professional, Religious, Archetypal) are not drawn. The wireframe and the colour strength map use these five. Engine note from the technical review: `MASKS` has 6 and `r.maskRing` reads 5, so the build maps these five names onto the existing data and says which of the six is dropped; needs a check against `engine/` before the build.

## Owner answers, 19 December (to the technical review)

- Save which side is heavier: yes. The Balance lens reads a saved left and right reading so it has data on a real profile. The field is additive and old profiles load without it; per `CLAUDE.md` schema v2 is the cross compatibility contract with SOURCE, so the schema step is built as an additive field behind `validateProfile`, with the empty state shown until a person has set a side.
- The app may say it reads the aura. The gloss line "This instrument does not measure" the aura is reworded to say the app reads it from the person's own reading. Voice rules apply: plain, no wellness language, no em dashes.

## Art director review, 19 December

(1) Masks colours run root to crown like the chakras; give Masks one seat colour and show strength as brightness. (2) Aura and Masks are two rainbows off the muted palette (hsl at 70% saturation); draw both from the seat tokens, saturation under about 50%. (3) The three fields do not read as one family (torus thin lines, aura solid bands, masks soft blobs); draw all as rings with low opacity fill. (4) The thin-to-full seam is a hard vertical cut through the head; thin the bands by angle. (5) Body outline is lost: contrast 1.25 to 1 on yellow, 2.06 to 1 on white; one outline at 3 to 1 or better, and Masks uses a second wider outline. (6) Light mode loses bands (yellow and green 1.5 to 1); no Snow frame is drawn; add one. (7) Stack icons do not build up (Complex shares no part with Plexus, Super complex puts a ring inside the button ring, Saboteur is in the set but not the row); build each from the plexus shape.

## Binding rule for the build, owner, 19 December

His words: "I don't want it making art direction decisions. I want it following the art direction, creative direction brief that we have." So every item in the art director review above is advice for the art direction owner, not a decision. The build takes colour, palette, outline weight, ring and fill treatment and icon drawing only from the existing art and creative direction (`docs/design/approved_board.html`, `docs/briefs/brief-foundations.md`, the design tokens and Snow theme). Where the wireframes use a colour or a stroke, that is placeholder, not direction. Nothing in this package overrides the approved board.

Correction to the aura wording ruling (owner, 19 December, by voice, "Yes" to the restated version): the app never says it measures the aura and does not say it "reads" it either. It says the aura is expressed from the person's chakra reading by the formula. The gloss line is reworded to that.

## Tools capped at two per lens (owner answer "Sure", 19 December)

Two tools per lens and no tool panel, which takes the left rail from about 17 choices to about 12. The pairs drawn are the team's pick and flagged as placeholders: Energy body Registers and Flow; Auric field Layers and Spots; Toroidal field Current and Poles; Balance Paint and Erase. The cut tools (Charge, Pain, Inner, Middle, Outer, Loop, Right, Left) are not lost: the build decides which move into the right rail summary or the overlay row.

## Stack as a stack (owner request, 19 December)

His words: "Instead of icons, let me see a view of them with them stacked." Drawn as option D in the wireframes: five stacked slabs in the left rail, Super complex on top down to Nerve at the base, each wider than the one above, the lit slab is where the person is, Masks apart below. Not yet ruled over the five icons; it is shown beside them for his pick.

Owner ruling, 19 December, stack in the left rail: "in the left rail, where we have the buttons, instead of them being buttons, it's just one on top of the other. And then a divider, and then the next row." Dividers are "just a pin line", a hairline. The stacked slabs replace the five icon buttons as the rail's layout in every frame of the wireframes. Order down the rail: four lens buttons, hairline, the stack (Super complex on top, Nerve at the base), Masks apart, hairline, two tools, Front and Back.

Owner correction, 19 December, on the stack: "I don't want it stacked like that. I want them left justified. Look on the site." The stack rows are equal width, left aligned, with the label left justified beside a ring mark, in the same style as the Overlays rail the Body page already has. A screenshot of the live Body page (`docs/design/body-live-2026-12-19.png`) is in the package: the rail is a titled Overlays panel with left aligned tiles, then the Front and Back region buttons. Build from that rail's own tokens and tiles, not from the wireframe styling. The centre canvas on the live page is dark; the wireframes are light and that is placeholder.
