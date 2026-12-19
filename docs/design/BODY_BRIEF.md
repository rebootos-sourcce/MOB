# The Body, one stage: creative brief and technical spec

Consolidated 19 December 2026 by the Opus pass, from the crew round, the owner's rulings of the same day, the UX, technical and art reviews, and a check of every name below against the code. Docs only: nothing here is built. The code was read on branch `claude/body-brief` at `a086294`. `origin/main` was at `884d717` the same evening, and it differs from that base only in `DECISIONS.md`, so every file and function name below holds on main.

**Which source wins.** The owner's latest ruling wins. After that, the order in `docs/design/EXECUTIVE_HANDSHAKE.md`: the approved comp (`docs/design/mockups/body.html`, Body round 4, approved 18 December), measured in a browser, then `APPROVED_PAGES.md`, then the toolkit. **Art direction is never decided here** (his ruling, section 10). Colour, palette, outline weight, ring and fill treatment and icon drawing come from `docs/design/approved_board.html`, `docs/briefs/brief-foundations.md`, the design tokens and the Snow lighting. Every colour and stroke in `body-wireframes.html` is a placeholder.

Every count that came off a run names the command and the day. Every other number is a design budget and says so.

---

## 1. The idea

**One line.** The Body is the one stage. Every other way of seeing yourself is a lens that changes what the same body shows, one at a time, never a page you have to go to.

**His ask, 19 December.** Make sense of the Body and reduce pages, "so there is no mental overload jumping between screens." "I've got the Legos but haven't assembled them." Check what is already live, "some systems may already be built", and find where friction drops "without adding layers of complexity."

**His model, kept as the app's model and never as physiology.** The body is a battery with a clear circuit: earth positive below the feet, the feet negative, the crown positive. The nervous system is the copper wiring, two way between the wide field and local awareness. Clear wiring gives a luminous, symmetrical torus, a clear aura and energy body, and current flowing feet to head. Gummed wiring, like a crystallising lithium cell, gives torus distortion, an aura that collapses or over expresses, geometric collapse of the energy body, and inflammation from unprocessed impressions. Over time one side is trained to lead.

Most of that is already arithmetic. `engine/charfield.js` carries his 11 December physics as code: "the spine is an antenna, its base at the feet negative and the top of the head positive; energy climbs the spine, exits at the crown and comes back round the outside to the feet, and that return loop is the torus." This brief draws it. It does not invent it.

**One formula drives everything, his words.** "Coherence is the entire thing. Coherence is your field. Coherence of 100 is your field without distortion. The resistance is what creates the distortion. The nervous system is neuroharmonic, the plexus system is geometric." And: "the formula is directly tied into the nervous system, the plexus system, the energy output. It's one formula driving the entire thing." The chain: intention goes down, integrity goes down, CQ falls; that creates SQ, the stress, which lives at an address on a plexus; DQ is the total of the SQ.

So every field lens takes two inputs. **CQ is the whole field:** how even, luminous and far reaching it is; at 100 it is drawn with no distortion at all. **SQ is where the distortion sits:** the addresses where the field dents, thins or caves. The same formula shows at three scales: nerve (SQ at an address), plexus (the seven point means) and field (CQ, drawn as the torus, the aura and the energy body). Built as the engine already computes it: CQ is the 21 laws summed over 210 and SQ acts on it as a lever, not a divisor (`DECISIONS.md`, 19 December; `BOOK-ERRATA.md`). The book's printed divide by resistance form is not the product's arithmetic.

**The fields radiate, his words.** "When I think about the body as an object, I think about it as a volume that is emanating energy. The core of our being is a point, it radiates out... the math that I was using for the shape of the field is an inverse square law. So it should be circular, but it should be distorted wherever the plexus are collapsed or the nerves are collapsed... purely computational. Driven by the SQ... there's a clamp so that it reaches near the edges of the center column."

---

## 2. The page

### 2.1 Frame

The approved shared frame: the Field's menu and frame, 300 / 760 / 300 at 1440, scaled as one factor with the window (1 at 1440, held between .8 and 1.5), the Insight panel on the right. No top bar of its own across the page. Desktop first, his words: "Don't worry about the phone. We're doing desktop first." The 390 frame is parked, not dropped. Checked at 1440 by 900 and 2000 by 1014.

### 2.2 Left rail, top to bottom

His ruling: "in the left rail, where we have the buttons, instead of them being buttons, it's just one on top of the other. And then a divider, and then the next row." Dividers are "just a pin line", a hairline with the same gap above and below. And his correction on the stack: "I don't want it stacked like that. I want them left justified. Look on the site."

| Order | Block | What it is |
|---|---|---|
| 1 | **Lenses** | Four tiles across the top of the rail: Energy body, Auric field, Toroidal field, Balance. One lit, or none. |
| | hairline | |
| 2 | **The stack** | Five rows, one on top of the other, equal width, left aligned, each a ring mark with its label left justified beside it, in the same tiles and tokens as the live Body page's Overlays rail (`docs/design/body-live-2026-12-19.png`). Super complex on top, then Hyper complex, Complex, Plexus, Nerve at the base. |
| 3 | **Masks** | One row, apart from the stack by a gap, same row style. |
| | hairline | |
| 4 | **Tools** | Two tools for the lit lens, swapped in place when the lens changes (2.5). Absent when no lens is lit. |
| | hairline | |
| 5 | **Front and Back parts** | The approved comp's two part grids, each part with its charge pill at its lower right. |

Spacing is even and the column is symmetrical about its axis ("Symmetry in space, everywhere", CLAUDE.md). Every control is at least 44 by 44 (`tests/design.js` gate 8). The rail never reflows: a locked control stays at full size, greyed, with the padlock.

Choices on the rail above the parts: 4 lenses, 5 stack rows, Masks, 2 tools, so 12 (a design budget, against the UX target of under 12 to 17 before). The part grids are a separate, already approved block.

### 2.3 Centre

Order of depth, back to front: the room, the lens field, the figure, the stack and Masks marks.

- **The room** is the CQ room renderer `EnvFX` (`ui/envfx.js`), coloured by CQ, never a picture and never a flat colour (handshake item 8, approved 18 December). This replaces the `#101010` stage ground that `brief-foundations.md` 1.3.8 records for the old Energetics and Body stages. A blank profile draws the room at 50, as `rit9Room` does. The live page today is dark; the wireframes are light, and that is placeholder.
- **The figure** is the approved comp's: outline 2 px heavier, the fill inside 12 percent darker, nerves and points unchanged. With no lens lit, two panels, Front and Back, with the divider and the seven points on it. With a lens lit, one panel: the front centred, the points at the far right. Pressing a Back part while one panel shows turns the figure to the back. Balance keeps two panels, because paint sits on either side.
- **Lower left and right**, the comp's eye button and its zoom pill (`1.0x`, the Body's own panel zoom).

### 2.4 Right rail

The Insight rail answers what is pressed, as today (`GD_RAIL`, `rdShell`, `pmAnswer`). A lit lens puts one reading line first (section 5). The Masks key list lives here when Masks is on, never in the centre column.

### 2.5 The two kinds of control, plus tools

- **A lens** answers one question about the whole person and changes what the stage draws around or on the figure. One lit, or none. Pressing the lit lens again, or Escape, returns to the plain body.
- **A stack row or Masks** marks things on the figure. These keep the overlays' behaviour: several can be on at once, session only, never saved (`BM.ov.on`).
- **A tool** belongs to the lit lens. Each lens carries exactly two ("Sure", 19 December). A tool is a toggle or a brush inside the lens. It never opens a panel, modal or slider.

The plain body, no lens lit, is nerves, points and addresses. Addresses are always drawn on the plain body.

---

## 3. The four lenses

| Lens | The one question | Engine reads | Clear | Distorted |
|---|---|---|---|---|
| **Energy body** | What shape is my energy holding? | `seatField()`, `addrField()`, CQ | Seven even shells, one per point, at the points' heights, round and whole | Where an address holds charge, its shell falls in and goes dark. Several at one point and the shape caves at that height |
| **Auric field** | How does my field show outward? | `auricField(r)`: `aura.level`, `aura.dominant`, `aura.share`, `aura.weights`; per point `open`; CQ | Thin colour bands hugging the body's outline, even all round, the dominant colour outermost | The bands thin on the side where SQ shows a collapse; or one point's colour over expresses and the rest thin |
| **Toroidal field** | Is current running feet to crown and back? | `torusField(means, igs)`: per point passage `g`, speed `V`, turbulence `turb`, reach; CQ | One smooth, symmetrical torus: up the core from the feet, out at the crown, round the outside, back to the feet | The loop pinches on the side of a collapsed plexus or nerve, slows everywhere (in series), flickers where passage steps, reaches less far |
| **Balance** | Which side of my body carries more? | Saved painted pain, by side (7.5) | The body shaded evenly left and right | The body shaded heavier on the side that holds more |

The circuit, the nerves and inflammation are not lenses: the circuit is the Toroidal field (his physics makes the torus the spine's return loop), the nerves are the figure plus the Nerve row, inflammation is the Energy body's Charge tool. A lens for any of them would be a second word for one concept.

### 3.1 How each is drawn

All four are computed, never hand drawn per state. Clear is luminous and symmetrical, distorted is uneven exposure. A lens is light, not paint: never red alarms, because red already means low CQ in the room.

**Shared radiating rule (Toroidal field and Energy body).** Drawn from the core outward. Strength falls as 1 over r squared, so rings sit at r = R1 times the square root of k. A clear field is a circle. Each collapsed plexus or nerve, by its SQ, dents the radius at that bearing. The drawing is clamped near the edge of the centre column.

**Auric field, his words in three steps.** "The auric field will radiate the dominant aura of the person. Whatever happens to be open the most. But all the colors come through. So there'll be a dominant one." Then "It's almost like a rainbow outside of the body." Then "no more than a couple inches away from the body. So it'll silhouette the body... with the dominant color being the one that is on top." Spec: one band per point colour (the seven seat colours, weighted by `aura.weights`), stacked outward from the body's own outline, a couple of inches out at most. The dominant point (`aura.dominant`, the point open most) is the outermost and widest band. Where SQ shows a collapse, the bands thin on that side, thinned by angle with no hard seam. Which colour is dominant always comes from the person's reading.

**Toroidal field, his words.** "It's not just a toroidal field. It's a torus field. Starting from the feet to the crown of the head, and it goes out from there." Spec: a true torus. Flow enters at the feet, rises through the core to the crown, leaves, loops out and returns to the feet, grounded at the two field anchors below the feet (Earth Star and Gaia Gateway, addresses 111 and 112). Nested loops spaced by the inverse square rule and clamped near the column edge. Where SQ shows a collapse, the loop on that side pinches.

**Energy body.** The Registers rule from `coneRegisters` (`ui/cone.js`), drawn around the figure: seven shells at the points' heights; a shell falls in and darkens where its addresses hold charge. This is a change to a built renderer: `CHC.Scene` (`ui/chcloud.js`) today draws the point cloud denser and brighter where charge sits. For this lens the rule is collapse, because his model says gummed wiring is geometric collapse. Brightness where charge sits stays with the Charge tool. Named in the commit as a diff, never silent.

**Balance, his words.** "No side bars." The body itself is shaded left and right, heavier where more is held, even when balanced. Read in the person's own frame: in the Front view their left is on the right of the screen; in the Back view their left is on the left.

### 3.2 Tools, two per lens

The pairs are the team's pick, flagged as placeholders for him to rename on the live site. Each tool is a toggle unless it says brush. Tool state is session only.

| Lens | Tool 1 | Tool 2 |
|---|---|---|
| Energy body | **Registers**: the seven shells drawn as rings at the points' heights. On by default | **Charge**: the existing Charge glow (`heat` key), each address's charge in its point's colour, inside the shape |
| Auric field | **Layers**: every colour band. Off shows the dominant band only. On by default | **Spots**: a ring at each address whose SQ dents the band |
| Toroidal field | **Current**: the current moving through the loop. Under `rbStill()` it is drawn as still direction marks | **Poles**: the crown and the two anchors below the feet marked as the circuit's ends |
| Balance | **Paint**, brush: the existing pain brush (`bmSetMode('pain')`) | **Erase**, brush: the same brush clearing |

Changed from the first placeholder set: Energy body's Flow became Charge, because Flow is now the Plexus row and one concept gets one control.

### 3.3 Locks

Lens tiles take the locks the Avatar's layers already use (`SIGHT` in `engine/plan.js`, `lockFor` in `ui/lock.js`): Toroidal field `torus` (tier two), Auric field `aura` (tier three), Energy body `ebody` (tier four). Balance is open. Energetics' Registers lock `reg` is retired into `ebody`: one layer, one lock. A locked lens is greyed at full size, says what unlocks it through `lockSay` on hover, and its press does nothing. Masks stays open to every tier.

---

## 4. The stack and Masks

### 4.1 The stack rows

Each row is an existing overlay key, redrawn as a row. Several can be on at once.

| Row | Key in `BMOVL` (`ui/map.js`) | Scale of the formula |
|---|---|---|
| Super complex | `sup` | ladder |
| Hyper complex | `hy` | ladder |
| Complex | `cx` | ladder |
| Plexus | `flow`: how open each of the seven points is | plexus, geometric |
| Nerve | `npath`: the nerve paths | nerve, neuroharmonic |

Where every key of today's Overlays rail goes (`BMOV` rows: `addr`, `heat`, `pain`; `flow`, `masks`, `sab`; `cx`, `hy`, `sup`; `npath`):

| Today | Goes to |
|---|---|
| Addresses `addr` | Always drawn on the plain body. Its key goes |
| Charge `heat` | Energy body's Charge tool |
| Pain (a mode, `BM.mode==='pain'`, not an `ov` key) | Balance's Paint and Erase tools |
| Flow `flow` | The Plexus row |
| Masks `masks` | The Masks row |
| Saboteurs `sab` | Not in his five. Team pick: no row; a saboteur still shows when a complex is pressed and in the Insight rail. See Needs the owner, Q1 |
| Complexes, Hyper complexes, Super complexes | Their rows |
| Nerve paths `npath` | The Nerve row |

First open, his UX director's pick: Energy body lit with Plexus on. If Energy body is locked on the person's plan, the stage opens on the plain body with Plexus on.

### 4.2 Masks: five

His answer, by voice, confirmed: the masks on the Body are five, **Child, Preteen, Teen, Adult, Ideological**. No others are drawn.

These are exactly the engine's `MASKS_READ` (`engine/data/canon.js`), the five that `compute()` builds `r.maskRing` from (`engine/compute.js`). `MASKS` holds six; the one dropped is **Professional**, already hidden and computing nothing since round NE ("let's get rid of the uh, professional. Just hide it for now. Don't calculate it."). So nothing in the engine moves.

| Mask | `MASKS` entry | Seats (`b`, also `r.maskRing[].bands`) | Strength |
|---|---|---|---|
| Child | `Child` | Root, Sacral | `r.maskRing[].w`, the mean SQ over the mask's seats |
| Preteen | `Preteen` | Solar, Throat | same |
| Teen | `Teen` | Throat | same |
| Adult | `Adult` | Sacral, Solar | same |
| Ideological | `Ideological` | 3rd Eye | same |

Heart and Crown sit under none of the five. That is the engine's state today, not a new gap.

**Drawn, his words.** Colourised inside the body, "almost like a map where their strengths are coming from." Each mask is one colour that pools where its seats sit on the body, brighter and wider where `w` is higher, with contour rings round the strongest. Strength always comes from the person's own reading. This replaces the dot per story drawing on the Body (`bmMaskRead`, the KW ruling); `bmMaskRead` stays in code for the mask drill. Named in the commit.

**Colour.** The existing direction decides it: `brief-foundations.md` 1.3.7, "Family colours are borrowed, never invented", so each mask wears a seat colour. The code already pairs a mask with its seats' colours (`CHC.maskCols` in `ui/chcloud.js`). Read literally, the first seat of each gives five different colours: Child Root, Preteen Solar, Teen Throat, Adult Sacral, Ideological 3rd Eye. Which seat a two seat mask wears is the art direction owner's to confirm (section 10).

**Under a lens.** Masks draws over any lens. Under Balance, which also shades inside the body, Masks draws its contour rings only, no fill.

---

## 5. Words

House voice: sentence case, short, physical, no soft wellness language, no em dashes. Meanings live on hover, tap and keyboard focus through `unp()` and `engine/data/gloss.js`, never as a caption on the page. Two sentences at most in the ink bubble.

**Labels.** Energy body. Auric field. Toroidal field. Balance. Super complex. Hyper complex. Complex. Plexus. Nerve. Masks. Registers, Charge, Layers, Spots, Current, Poles, Paint, Erase.

**Hovers.**

- Energy body: "The shape your seven points hold together. Where an address holds charge, the shape falls in."
- Auric field: "Your aura, expressed from your seven points by the formula. The point open most is the outer band."
- Toroidal field: "Current climbs your spine from the feet, leaves at the crown and comes back round the outside. A blocked point bends the loop."
- Balance: "Which side of your body carries more of the pain you painted. Your left is on the right of the screen."
- A lit lens adds: "Press again, or Escape, for the plain body."
- Each lens term in the gloss carries: "This is the app's model of your body, not a medical reading."
- Each mask names itself and its seats on hover; each aura band names its point on hover.

**The aura, his ruling, restated and confirmed "Yes".** The app never says it measures the aura and never says it reads it. It says the aura is expressed from the person's point reading by the formula. Lines to change:

| Where | Today | Change |
|---|---|---|
| `engine/data/kb.js`, `GLOSS` entry "Aura" (the Wisdom school glossary) | "This instrument does not measure it, and neither does any other..." | Reword to: expressed from your seven points by the formula, the point open most on top. Keep it non clinical |
| `engine/data/gloss.js`, `'auric field'` | "the colour your figure gives off: each seat's colour, as strong as that seat is open" | Align with the hover above |
| `engine/data/gloss.js`, `'energy body'` | "drawn as points of light, dense where your addresses carry charge" | Must say the shape falls in where charge sits (3.1) |
| `engine/data/gloss.js`, `'torus'` | "the field round your figure, bent at each of your seven points" | Feet to crown and back, grounded below the feet |

**Readings, one line first in the Insight rail, words and never numbers.**

- Energy body: "Your energy body holds its shape." / "Your energy body falls in at the heart and the throat."
- Auric field: "Your field is even all round." / "Your field sits close to the skin." / "Your solar point is on top and the rest thins."
- Toroidal field: "Current runs feet to crown and back, unbroken." / "Current stalls at the sacral point. The loop pinches there."
- Balance: "Both sides carry about the same." / "Your right side carries more."
- Masks: "Your Ideological mask carries the most."
- Empty, no reading: "Nothing read yet. A story puts it in."
- Balance, nothing painted: "Paint where it hurts and the side that carries it shows."

Where a lens bends at the same point another lens bends at, the line names that point, so the four views converge on one cause in words. These lines are computed facts in fixed words, not Source AI composing, so they carry no Source AI mark. If a later pass routes them through `insightSay`, they take the mark and `srcLineOk`.

Any count of addresses on this page says the structure first: 108 somatic, each at a named plexus or nerve, plus 4 field anchors, two above the head and two below the feet.

**Banned in every Balance string, and gated:** masculine, feminine, male, female, man's side, woman's side, yin, yang, capacity, battery size, stronger, weaker. Balance says "carries", never "leads": a trained lead over time needs a side history the product does not keep. Never a claim about men or women, sex, capacity or battery size anywhere (his ruling, marked DECIDED).

**Name collision.** "Balance" also names the outward and inward mean (`balance()` in `engine/compute.js`, the Balance strip in `ui/ui.js`, gloss `rail:balance`). The lens keeps his word on screen, its hover says left and right of your body, and its code id is `lr`, clear of `balance()`. "Lean" stays the benign and malignant reading (`LEANCUE`, `leanScan`, `leanRead`).

---

## 6. Motion and sound

- **Out:** the old field fades in 180 ms, ease out. **Camera:** two panels glide to one in 360 ms, ease in out. **In:** the new field grows feet to crown in 600 ms on the `charGrow` curve, because current rises that way in his model.
- **Clear** breathes on the vitality rate the torus already carries (`charOscillation`). **Distorted** arrives once per open, clear to real shape over 1.2 s, then holds and breathes. Never a loop of collapse.
- **Turbulence** is flicker in the current's speed, never shake. **Re-press:** the field drains crown to feet in 240 ms.
- **Reduced motion floor.** `rbStill()` true (reduced motion, Quiet, the `rm` class) means the end state, drawn once: no grow, breath, glide or fade. Never a faster animation.
- **The room is a still**, drawn once on open, on a CQ change and on resize, as `rit9Room` does. Bench, 19 December, node 22, stub canvas, arithmetic only: `EnvFX.draw` on 760 by 764 took 9 to 13 ms at step 6, 5 to 7.5 ms at step 8, across CQ 20, 50 and 85, against a frame budget of 8 ms. Re-measure in a real browser in the first PR. A live drift only later, at step 8, 10 frames a second at most, and only under 3 ms a frame averaged.
- **The lens field** is `CHC.Scene`, made on first press, so a person who never presses a lens pays nothing. It stops its loop when off, hidden or still (`avFigFrame` rules). Aura bands are drawn to an offscreen canvas on `compute()` only (estimate about 0.2 ms for the outline).
- **Sound.** Nothing new is heard. Lens tiles join the existing overlay earcon by a selector row. A re-press to clear is silent. The point chord (`chordOf`) voicing the torus is later, after its own listening test.
- **Before and after**, later: on return from a release opened on the Body, the stage opens on the lens that moved most and plays before to after once, about two seconds, from facts held in memory (`BM.lensPrev`). Nothing stored.

---

## 7. Technical spec, the contract

File and function names are the contract. Line numbers are left out because they move. Every name below was checked against `atuned_src/` on 19 December; the two marked **new** do not exist yet.

### 7.1 What exists and is reused

| System | Where |
|---|---|
| Body figure, two panels, cameras | `bmRender`, `bmUse`, `BM.pan[0]`, `BM.pan[1]` in `ui/map.js` |
| One figure mode | `BMVIEW` in `ui/map.js` (`one:true` on `masksview` and `avfig`) |
| Overlay keys | `BMOV` (rows), `BMOVL` (keys `addr`, `masks`, `heat`, `pain`, `flow`, `sab`, `cx`, `hy`, `sup`, `npath`), `bmOvBuild`, `bmOvToggle`, `bmOvPaint`, `bmOvVals`, `bmOvOn`; state `BM.ov.on`, session only |
| Pain paint | `BM.mode`, `bmSetMode`, `BM.paint` (two `Float32Array` of `BMCOLS` by `BMROWS`, 20 by 36, front and back); regions `BMG.reg` with `side` `l` or `r`, `bmRegVal`, `bmRegName` |
| Parts and points | `bmRegBar` (`#bmregs`), `#bmseatp` |
| Masks on the figure | `bmMaskGeo`, `bmMaskRead`, `bmMaskLit`, `bmMaskHits` in `ui/map.js` |
| Mask data | `MASKS`, `MASKS_READ` in `engine/data/canon.js`; `r.maskRing[]` `{nm, bands, w, ang}` from `engine/compute.js`; `CHC.maskCols`, `CHC.maskDef` |
| Torus and aura physics | `torusField(means, igs, out)`, `torusRadiusAt`, `torusShapeAt`, `auricField(r)`, `auraAt`, `seatField`, `addrField`, `charSeatState`, `charGrow`, `CHAR_GROW_S` in `engine/charfield.js`; gated by `tests/torusaura.js` |
| The scene | `CHC.Scene(host, {fit, small})` in `ui/chcloud.js`; layers set by `sc.ov={cloud, torus, heat}` (`cloud` is the energy body) |
| The Avatar's binding to the Body figure | `AV_LAYERS` (keys `torus`, `aura`, `ebody`, `masks`), `avFigScene`, `avFigFit(w,h)`, `avFigAura`, `avFigFrame` in `ui/avatarui.js`; `chData(r)` in `ui/character.js` |
| The room | `EnvFX.size(cv, o)` then `EnvFX.draw(cv, o, t)` in `ui/envfx.js`; `o` carries `w, h, cx, cy, cq, dq, chaos, on, dpr, step`, as `rit9Room` in `ui/rit9.js` builds it |
| Stillness | `REDUCED`, `rbStill()` in `ui/component.js` |
| Locks | `lockFor`, `lockApply`, `lockSay`, `LOCK_OF_LAYER` in `ui/lock.js`; `SIGHT` in `engine/plan.js` |
| Folding a tab | `TABFOLD`, `TABREAL`, `tabOnBar` in `engine/core.js` |
| Record boundary | `validateProfile(o, ctx)`, `blankProfile`, `SCHEMA_V` (already 2) in `engine/schema.js` |

### 7.2 Energetics folds into the Body

His ruling: Energetics folds in, keeps TAB integer 16 and its renderers, loses its bar entry, and `TABREAL` maps it to the Body. TAB integers are never renumbered (CLAUDE.md).

- `engine/core.js`: remove `{k:TAB.ENERGETICS, id:'cnen', ...}` from `TABDEF`; add `TABFOLD[TAB.ENERGETICS]=TAB.ENERGY;` with a dated note quoting him. `TAB.ENERGETICS` stays 16, `TAB.ENERGY` stays 3.
- `shell/body.html`: remove the `data-tabk="16"` button; Play reads Field, Body, Compass, Avatar. Keep `#cnen` and `#enlrail` in the markup, hidden, because `ui/cone.js` looks them up by id.
- `ui/panels.js`: `setTab` already routes through `TABREAL`; the Energetics branch and `WANT[TAB.ENERGETICS]` become unreachable and stay. A stored `source.tab` of 16 lands on the Body.
- `ui/guide.js`: drop `GUIDE.cnen`; add lens, stack and tool rows to `GUIDE.emap`.
- `ui/sound.js`: replace the "Energetics view key" row with `{kind:'Body lens key', sel:'[data-bmlens][aria-pressed]', snd:'overlay', attr:'data-bmlens', ...}`.
- Tests that look for `#cnen`, `coneOpen` or Registers move in the same commit. On 19 December `grep -l "cnen\|coneOpen\|Registers" tests/*.js` named `collide`, `design`, `functional`, `gift`, `guide`, `locks`, `seed`, `sound` and `unpack`. Read the list off the grep on the day.

| Energetics element | Goes to |
|---|---|
| Bar button | Cut |
| Host `#cnen`, `coneOpen`'s Energetics path | Kept, unreachable |
| Registers view (`CN_OV.shells`, `coneRegisters`) | The Energy body lens's rule (3.1) |
| Registers lock `reg` | Retired into `ebody` |
| Top view (`CN_OV.top`) and its Layers overlay (`coneOvBuild`) | Cut. It draws the Compass's axes from above; the Compass is its home |
| Playground pill | Cut |
| Drag to turn | Cut. The Body is front and back |
| Zoom (`coneZoomAt`, `#cnzoom`) | The Body's own zoom pill |
| Coherence reading (`coneRead`) and graph (`coneGraph`) | Cut here; both live on the Compass |
| Guide `GUIDE.cnen`, sound row, `lcolen` | As above |

### 7.3 Hosts and ids

| Id or selector | What | Inside |
|---|---|---|
| `#bmlens` | Lens group, `role="group"`, `aria-label="Lenses"` | `#bmlrail`, first |
| `[data-bmlens="ebody\|aura\|torus\|lr"]` | One tile each, `fbOrb` with `label:true`, `aria-pressed` | `#bmlens` |
| `#bmstack` | The five stack rows and Masks, each `[data-bmov=key][aria-pressed]` | `#bmlrail`, after the first hairline |
| `#bmtools` | The lit lens's two tools, `[data-bmtool][aria-pressed]` | `#bmlrail`, after the second hairline |
| `#bmroom` | The `EnvFX` canvas | The Body well, back |
| `#bmlenscv` | The lens field canvas, `CHC.Scene` | Between `#bmroom` and the figure |
| `.bm-lensread` | The reading line | Insight rail, first |

### 7.4 State

- `S.lens`: `''` or one of `ebody`, `aura`, `torus`, `lr`. View state, never the record. Browser store key `source.bmlens`, read on boot, written on change, every read and write in try and catch. A locked lens read from the store falls back to `''`.
- `BM.tool`: the lit lens's tool toggles, session only.
- `BM.lensPrev`: the in memory before for the before and after. Cleared on profile change. Never saved.

### 7.5 Saved side data (his answer: save it)

His words: "Save which side is heavier: yes." So painted pain is saved with the profile and Balance reads it on a real profile across visits.

- New additive field `p.pain = {front:[...], back:[...]}`, each 720 numbers from 0 to 1 (the `BMCOLS` by `BMROWS` grid, 20 by 36), two decimals.
- `blankProfile` carries it as zeros. An older profile without it is filled from the blank. No `SCHEMA_V` bump: that is the established path for additive fields in `engine/schema.js`, and `SCHEMA_V` is already 2.
- `validateProfile` refuses by name a wrong length, a non number, or a value outside 0 to 1, and never clamps. An unknown key inside `pain` is refused by name.
- `BM.paint` loads from it on profile load and writes back through the save path, reporting failure through `status()`.
- It is health self report: it rides in export and delete like the rest of the record.
- The grid size is now a stored contract. If `BMCOLS` or `BMROWS` ever change, the change carries a migration.
- Side of a cell, in the person's frame: front view screen left is their right; back view screen left is their left.

### 7.6 Functions to add

| Function | Where | Contract |
|---|---|---|
| `bmLensSet(k)` | `ui/map.js` | The lit key sets `''`; otherwise sets `k` if no lock holds it. Writes `S.lens` and the store, calls `bmLensPaint()`, `bmOvPaint(BM.r)` and the panel layout switch. No event bus; sound hooks by selector |
| `bmLensPaint()` | `ui/map.js` | Tiles' `aria-pressed` and `.on`, locks, hovers, and the two tools for the lit lens |
| `bmLensScene()` | `ui/map.js` | Makes `CHC.Scene` on first use, fed with `chData(r)`; sets `sc.ov`; reuses `avFigFit`'s placement on the front panel |
| `bmLensRead(r, k)` | `ui/map.js` | Returns `{state:'clear'\|'bent'\|'unread'\|'locked'\|'empty', line}` with the lines in section 5 |
| `bmLeftRight()` **new** | `ui/map.js` | From `BM.paint`: the painted total by side in the person's frame; `null` when nothing is painted |
| `bmRoom()` | `ui/map.js` | `EnvFX.size` then `EnvFX.draw` once into `#bmroom` with `cq: r.unread?50:r.CQ`, `step:6`, `t:0`; redraws on CQ change and resize |
| `lensState(r)` **new** | `engine/charfield.js`, host free | Pure numbers: per point passage and the weakest point for the torus; level, dominant and share for the aura; the points whose addresses hold charge for the energy body; and the SQ dent kernel by bearing, with CQ as the overall scale. No words in the engine. Its own test. A dated note against the `auraAt` no tail comment |

### 7.7 Build requirements from the reviews

UX director (ranked) and technical director (ranked), each folded into the spec above and listed here so the PR checklist can tick them:

1. Every lens draws distortion in the person's frame and flips in the Back view; text and drawing agree. (UX 1)
2. An empty profile frame for every lens and Masks, with the empty lines in section 5. (UX 2)
3. Left rail at 12 choices above the parts: two tools per lens, no tool panel. (UX 3)
4. Every Overlays key has a home (4.1). (UX 4)
5. Lens with stack and Masks together is defined: stack marks at 40 percent under a lit lens, full again when it clears, switches keep their state; Masks over any lens, rings only under Balance. (UX 5)
6. Masks key list in the right rail; the Masks label and every meaning on hover; no caption in the centre. (UX 6)
7. Colour never carries meaning alone: each aura band and each mask is named on hover, aura bands also read by order (dominant outermost), each mask pool carries its own mask mark (`MASKS[].ic`) at its strongest point. (UX 7)
8. Tool pills and Front and Back at least 44 px. (UX 8)
9. The Energy body lens mark and the Nerve row mark must differ in shape; the drawing itself goes to the art direction owner. (UX 9)
10. Folding Energetics moves its test references in the same commit. (TD 1)
11. Masks are the five `MASKS_READ` (4.2). (TD 2)
12. Balance has saved data (7.5) and an empty state. (TD 3)
13. Aura wording per his ruling (section 5). Dominant from `auricField(r).aura.dominant` and `.weights`; no new storage. (TD 4)
14. Aura bands to an offscreen canvas on `compute()` only. (TD 5)
15. `lensState(r)` and the dent kernel in the engine as numbers only, with a test. (TD 6)

### 7.8 Tests and gates

| Gate | Change |
|---|---|
| `tests/bodylens.js` (new) | One lens at a time; re-press and Escape clear; the store remembers per device; a locked lens is greyed at full size and its press does nothing; first open falls back when Energy body is locked; `rbStill` draws the end state with no transition; the interactive element count is the same before and after a lens press (two tools swap for two); left and right agree with the frame in Front and Back; every lens string passes the banned list; a stored tab 16 lands on the Body |
| `tests/engine.js` or a new engine test | `lensState(r)`: CQ 100 gives no dent; a collapsed point dents at its bearing; host free |
| Schema gate | `p.pain` round trips; an old profile loads; wrong length, wrong type and out of range are refused by name, never clamped |
| `tests/landing.js` | A stored `source.tab` of 16 opens the Body |
| `tests/guide.js` | `cnen` rows gone; lens, stack and tool rows resolve to real elements |
| `tests/locks.js` | Lens tiles take `torus`, `aura`, `ebody`; Balance and Masks open |
| `tools/monitor.js` | Energetics drops out of the walk on its own (it reads `TABDEF`); add a walk of each lens; the lens canvas counted in lit pixels against its own floor, as the Field is |
| `tests/nocaption.js` | Tiles, rows, tools, readings: hover only |
| `tests/design.js` | Gate 8 on every new control |
| `tests/collide.js` | The reading line, the tiles, the Masks key list |
| `python3 .claude/skills/atuned-voice/check.py --objections` | Every new string |
| `tests/torusaura.js` | Unchanged; the physics does not move |
| `tools/shots.js` at 1440 by 900 and 2000 by 1014 | Before and after in every PR, each lens on, beside the comp |

Read every count off the run. None is typed here.

### 7.9 Build order

No more than three agents building at once, swarming one item at a time (his 19 December ruling).

1. **The fold** (7.2). Small; the page count drops on day one.
2. **Body round 4**, the approved comp: frame, `EnvFX` still, figure outline and fill, charge pills (BUILD_STATUS row 8), with the rail laid out as 2.2.
3. **Lens state and the Toroidal field**: tiles, `S.lens`, one panel mode, the scene bound to the Body, `lensState`.
4. **Auric field**, with the aura wording change.
5. **Energy body**, with the collapse rule as a named diff and its gloss change.
6. **Balance**, with `p.pain` (7.5).
7. **Masks** colour map.
8. **Before and after** (later).

### 7.10 Data that does not exist yet

- A side history over time ("leads"). Not planned; Balance says "carries".
- The energy body's collapse geometry drawn around the figure. The visual thread draws it; the rule is `coneRegisters`.
- The earth terminal drawn as part of the circuit. The anchors exist as addresses 111 and 112; nothing draws them as the loop's earth today.

---

## 8. Handoff checklist

**The visual thread delivers,** every comp built by editing a copy of the real file, never reconstructed from a screenshot (CLAUDE.md, 14 November):

- [ ] The rail in 2.2, from the live Overlays rail's own tokens and tiles, at 1440 and 2000.
- [ ] Lens tile, stack row and tool in four states: off, on (black with white text and mark, never blue), locked (greyed, padlock, full size), hover.
- [ ] Each lens, clear and distorted, on two profiles from `ui/personas.js` (one high CQ, one low), on the `EnvFX` room, in Front and in Back.
- [ ] Masks colour map on two profiles, and under Balance.
- [ ] The earth terminal, the energy body's collapse, the aura bands' thinning by angle.
- [ ] The empty profile frame.
- [ ] Motion as a timed storyboard of section 6, and the reduced motion end state.
- [ ] Snow lighting as well as the default.

**Integration wires:**

- [ ] The fold, all of it, tests included.
- [ ] `S.lens`, the store, `bmLensSet`, `bmLensPaint`, `bmLensScene`, `bmLensRead`, `bmLeftRight`, `bmRoom`, `lensState`.
- [ ] `p.pain` through `blankProfile` and `validateProfile`.
- [ ] The collapse rule and the Masks drawing as named diffs.
- [ ] Gloss and `kb.js` wording changes; hovers through `unp()`.
- [ ] Every gate in 7.8 green, screenshots looked at, live on atuned.world.

---

## 9. What this replaced, said once

| Earlier in the day | Replaced by |
|---|---|
| The left and right lens called Sides, key `sides` | **Balance**, key `lr` (his word) |
| A top bar across the whole page in the wireframes | The approved shared frame and the Field's menu |
| Seven masks, from the book | **Five**: Child, Preteen, Teen, Adult, Ideological |
| Five icon buttons for the stack, nerve to super complex | **Stacked rows**, one on top of the other, left justified, like the live Overlays rail |
| A per lens tool panel, about 17 choices on the rail | **Two tools per lens**, no panel, 12 choices |
| A big, clamped halo for the Auric field | **Thin colour bands** hugging the outline, a couple of inches out, dominant on top. The radiating clamped form stays for the Toroidal field |
| Torus drawn as spokes from a point | **A true torus**, feet to crown and back |
| Balance as side bars | **The body shaded** left and right |
| The lens row of three plus a fourth tile under it | **Four tiles across** the top of the rail |
| The lenses read from address charge only, CQ only colouring the room | **CQ the whole field, SQ the distortion**, one formula at three scales |
| Balance on session only paint | **Saved paint** (7.5) |
| "The app reads the aura" | The aura is **expressed from the person's point reading by the formula** |
| A lens may add no sub-control | A lens carries **exactly two tools**, swapped in place |

`body-wireframes.html` (version 15) still shows some of the left column: a top bar, the icon row marked team pick in section 2, and a light ground. Those boards are superseded by this table; the wireframes' colours and strokes are placeholders throughout.

---

## 10. Art direction advice, not decisions

His words, 19 December: "I don't want it making art direction decisions. I want it following the art direction, creative direction brief that we have." The build takes colour, palette, outline weight, ring and fill treatment and icon drawing only from the existing direction. The art director's review is passed to the art direction owner as advice:

1. Masks colours run root to crown like the points; give each mask one seat colour and show strength as brightness. (The existing rule 1.3.7 already points the same way; which seat a two seat mask wears is theirs to confirm.)
2. Aura and Masks read as two rainbows off the muted palette; draw both from the seat tokens at lower saturation.
3. The three fields do not read as one family (thin lines, solid bands, soft blobs); consider rings with low opacity fill for all.
4. The thin to full seam is a hard vertical cut through the head; thin by angle. (The build thins by angle as a behaviour; the look is theirs.)
5. Body outline contrast is low (1.25 to 1 on yellow, 2.06 to 1 on white); one outline at 3 to 1 or better, and a second wider outline under Masks.
6. Light mode loses bands (yellow and green at 1.5 to 1); no Snow frame was drawn; add one.
7. The stack marks do not build up from each other; build each from the plexus shape.

---

## 11. Needs the owner

A team pick ships for each until he says otherwise (no blockers ruling, 21 November). Each is one plain question.

1. **Saboteurs.** Your stack has five rows and Saboteurs is not one of them, though it has its own switch today. Add a Saboteur row between Plexus and Complex, or leave it out? (Shipping: left out; a saboteur still shows when you press a complex, and in the Insight rail.)
2. **The DQ number.** Do you want the DQ total printed as a number beside the lens reading, or words only? (Shipping: words only, because the approved rules show a number only where you asked for it.)
3. **Mask dots.** The new colour map replaces the dots where each lit dot was one story. Keep the dots inside the colour, or drop them from the Body? (Shipping: dropped from the Body, kept in the mask drill.)

---

## 12. Decisions log

| Date | Decision | Source |
|---|---|---|
| 18 Dec | Body round 4 comp approved: field views at the top, overlays in the Field's order, on is black, charge pill, heavier outline, one panel centres the front | `APPROVED_PAGES.md`, approved board |
| 18 Dec | Stage is the `EnvFX` room coloured by CQ | Handshake item 8 |
| 19 Dec | The Body is one stage; lenses are single pane, one at a time | Owner |
| 19 Dec | Energetics folds into the Body, keeps integer 16 and its renderers | Owner; CLAUDE.md |
| 19 Dec | Left and right is a personal side reading only, never a claim about men, women, sex, capacity or battery size | Owner, marked DECIDED |
| 19 Dec | The left and right lens is called Balance | Owner |
| 19 Dec | Frame 300 / 760 / 300; 44 px floor | Ruling 272; `tests/design.js` gate 8 |
| 19 Dec | One formula: CQ the field, SQ the distortion, DQ the total; nerve, plexus, field | Owner; `DECISIONS.md` |
| 19 Dec | Fields radiate by inverse square, dented by SQ, clamped near the column edge | Owner |
| 19 Dec | Balance and Masks drawn on the body; no side bars | Owner |
| 19 Dec | Auric field: all colours, dominant on top, a couple of inches out, silhouettes the body | Owner, three statements |
| 19 Dec | Toroidal field is a true torus, feet to crown | Owner |
| 19 Dec | Desktop first; phone parked | Owner |
| 19 Dec | Five masks: Child, Preteen, Teen, Adult, Ideological; mapped to `MASKS_READ`, Professional stays hidden | Owner by voice, "That's all"; mapping checked in code by this pass |
| 19 Dec | Save which side is heavier | Owner |
| 19 Dec | The aura is expressed from the point reading by the formula; never measured, never read | Owner by voice, "Yes" |
| 19 Dec | Build follows the existing art direction; art review is advice | Owner |
| 19 Dec | Two tools per lens, no tool panel; tool names are placeholders | Owner, "Sure" |
| 19 Dec | Stack rows one on top of the other, hairline dividers ("just a pin line") | Owner |
| 19 Dec | Stack rows left justified, in the live Overlays rail's style | Owner, confirmed "Yep" |
| 19 Dec | Team picks shipping: collapse rule for the Energy body; stack marks at 40 percent under a lens; room a still; Top cut; Avatar keeps its layers on the same renderer; one panel under a lens, Balance keeps two; before and after later; chord later; Energy body tools Registers and Charge; Masks dots dropped from the Body; first open on Energy body with Plexus on | Crew, UX director, this pass |
