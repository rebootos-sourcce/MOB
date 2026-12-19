# Handshake: narrative director

June Okonkwo-Lund, story, narrative and copy. 19 December 2026.

## 1. Who I am and what I own

I own every word on the Body page: labels, hovers, readings, empty and locked states, and the notices that tell a person something moved. I write the actual string, and I say which live strings are now false.

## 2. What needs to be done, in build order

1. **Labels.** Read off the tables below. Gate: `tests/nocaption.js` green, nothing printed beside a label.

| Block | Strings, top to bottom |
|---|---|
| Lenses | Energy body · Auric field · Toroidal field · Balance |
| Stack | Super complex · Hyper-complex · Complex · Saboteur · Plexus · Nerve |
| Apart | Masks |
| Masks, five | Child · Preteen · Teen · Adult · Ideological |
| Tools | Energy body: Registers, Charge · Auric field: **Bands**, Spots · Toroidal field: Current, Poles · Balance: Paint, Erase |

The Auric tool was "Layers". The Avatar already has a live Layers ring (`data-avlays`, `ui/avatarui.js`, gloss `'layers'`). One word per concept, so the tool is Bands.

2. **Two word readings**, `bmLensRead(r, k)` in `ui/map.js`, first line of the Insight rail. Rung words are the short forms of `NERVE5` (`engine/data/canon.js`); the side is the side that carries more, from the lean function.

| Rung (`NERVE5[].k`) | Left | Right | Even |
|---|---|---|---|
| open | Open left | Open right | Open both |
| impaired | Impaired left | Impaired right | Impaired both |
| moderate | Moderate left | Moderate right | Moderate both |
| heavy | Heavy left | Heavy right | Heavy both |
| blocked | Blocked left | Blocked right | Blocked both |

Sides are the person's own, never the screen's. Masks reads the same way: mask name plus its rung, "Teen heavy". Gate: `tests/bodylens.js` asserts every line is two words from this table and flips with Front and Back.

3. **Hover and tap**, new `engine/data/gloss.js` entries, one sentence each, reached through `unp()`.

| Key | Sentence |
|---|---|
| `energy body` | The energy body is the shape your seven points hold, and it falls in where an address holds charge. |
| `auric field` | The auric field is your aura, expressed from your seven points by the formula, with the most open point as the outer band. |
| `toroidal field` | The toroidal field is current that climbs from your feet, leaves at your crown and comes back round the outside. |
| `lens:lr` | Each side of your body shades by the charge held at its 54 addresses. |
| `saboteur` | Kept as it is. |
| `masks` | Masks are five ways of showing up, each a colour pooled where its points sit on your body. |
| `child` `preteen` `teen` `adult` `ideological` | The Child mask, worn over your root and sacral points, as it carries charge now. (Each names its own seats from `MASKS[].b`.) |
| `register` | Registers are the seven shells of your energy body, one at the height of each point. |
| `tool:charge` | Charge glows at each address in its point's colour. |
| `tool:bands` | Bands shows every colour of your field. |
| `tool:spots` | Spots rings each address that dents your field. |
| `tool:current` | Current shows the flow moving through the loop. |
| `tool:poles` | Poles marks your crown and the two anchors below your feet. |
| `tool:paint` | Paint where it hurts, on the figure. |
| `tool:erase` | Erase clears the pain you painted. |
| `side:both` | Both sides carry about the same. |
| `lens:off` | Press again, or Escape, for the plain body. |
| `aura band` | Your {seat} point, as wide as that point is open. |

The rung words reuse `NERVE5[].def`, never a second copy. The reading's hover is a value: "DQ 38", then the existing `'dq'` sentence. If the engine returns each side's DQ by the same formula over its 54, it adds "Left 46, right 31". If not, the side numbers do not appear. Gate: the voice gate below, and `tests/engine.js`'s gloss check.

4. **Empty and locked states.**

| State | String | Bucket |
|---|---|---|
| Any lens, no story | Nothing here yet. Write a story to fill it. | Refusal |
| Masks, no charge at any seat | No mask carries charge yet. Write a story to fill it. | Refusal |
| No lens lit | Tools block absent. Silence. | none |
| Locked tile or row | `lockSay(k)`: the `SIGHT` line plus "Unlocked on {tier} and above." | Refusal |

5. **The Registers move notice**, once, through `status()`, to a person on tier three who had Registers.

> Registers moved. It is now a tool inside the Energy body, on Practitioner.

Gate: `tests/locks.js` sees `reg` retired into `ebody`; the notice fires once and never again.

6. **The aura line**, `engine/data/kb.js`, `GLOSS` entry "Aura".

| Old | New |
|---|---|
| A field around the body, said to come from the state of your nerves. This instrument does not measure it, and neither does any other. ... | A field around your body, expressed from your seven points by the formula. The most open point is the outer colour. It is this app's model of your body. |

The old line says the app does not measure it, which holds, but then calls the word only "a way to talk", which is false now that the page draws it from the formula.

7. **The Energy body line that breaks the collapse rule.** `gloss.js` `'energy body'` says "drawn as points of light, dense where your addresses carry charge". The rule is collapse: where charge sits, the shape falls in. Replaced by the sentence in item 3. The same false line sits in `SIGHT.ebody.what` (`engine/plan.js`), which the tiers page and the paywall print. New: "The energy body: the shape your seven points hold, falling in where you carry charge."

**Voice gate on my own text**, `check.py --line`, 19 December, every string above: no hard failures on any. Three soft flags came up and were rewritten before this file was saved. "not only the outer one" (antithesis) became "Bands shows every colour of your field." "Balance is how much" (abstract) became "Each side of your body shades". "not a medical finding" (antithesis) became "It is this app's model of your body." The gate does not check truth, bucket or rhythm. I did, out loud, as Angela, Derek and James.

## Strings now false, and must change

| Where | Says today | Why false |
|---|---|---|
| `gloss.js` `'torus'` | the field round your figure, bent at each of your seven points | feet to crown and back; name is Toroidal field |
| `gloss.js` `'auric field'` | the colour your figure gives off | not "expressed by the formula"; no outer band |
| `gloss.js` `'energy body'` | dense where your addresses carry charge | collapse rule |
| `gloss.js` `'register'` | your point cloud: where each pattern sits in the compass | Registers is now the Energy body's shells |
| `gloss.js` `'layers'` | the torus, the auric field and the energy body | "torus" is now Toroidal field |
| `plan.js` `SIGHT` `torus`, `aura`, `ebody` `what` | old pictures | same three reasons; printed on tiers and paywall |
| `plan.js` `SIGHT` `reg` | sold at tier three | moves to four |
| `ui/avatarui.js` `AV_LAYERS` torus `nm:'Torus'` | Torus | one name, Toroidal field |
| `ui/map.js` `BMOVL.masks.tip` | as dots on the figure | dots dropped |
| `ui/map.js` `BMOVL.flow.tip` and `BMFLOW` | mildly impaired | one rung table says impaired |
| `ui/map.js` `BMOVL.pain.tip` | is not saved | false if pain is saved; engineering rules which |
| `ui/map.js` `BMOVL.heat.tip` | three sentences | becomes `tool:charge`, one |
| Brief section 5 Balance hover | the pain you painted | Balance now comes from the 54 and 54 |
| Brief section 5 readings | full sentences | two words now |
| `kb.js` `GLOSS` "Node" | There are 112. | opens on a bare 112; say 108 somatic plus 4 field anchors first |

## 3. What I need from each seat

- **Engine seat**, by the day `bmLensRead` is wired: the lean function's return, rung key plus side plus an even flag, and the even threshold. And per lens, which input sets the rung. If all four lenses read one function, all four say the same two words, and four tiles saying one thing is a lie by repetition.
- **Engine seat**, same day: whether each side's DQ exists by the same formula.
- **Build seat**, before item 5: whether painted pain is saved, so the Paint tip tells the truth.
- **UX seat**, before item 2 ships: confirm the line sits first in the rail and nowhere in the centre.
- **Art direction owner**: nothing from me. Colour carries no word.

## 4. What I hand over

- Engine seat: the gloss rows and the `SIGHT` lines, ready to paste.
- Build seat: the reading table as a map from `NERVE5[].k` and side to string.
- QA seat: every string above as the voice gate's input, and the banned Balance list from brief section 5 plus "inflammation".

## 5. Risks and what I would measure

- Four lenses, one reading. Measure: on the personas in `ui/personas.js`, count how often all four lines match. Above half, the lenses need their own inputs.
- "Blocked both" lands hard on James, level 3, defended. It is true, so it stays; its hover gives the direction out.
- Hyper-complex is hyphenated on the rail and Super complex is not. Shipped as ruled, flagged here once.

## 6. Cut first, never cut

Cut first: the per side DQ numbers on hover, and the Registers notice wording polish. Never cut: the aura line, the Energy body line, the two word table, and a hover on every symbol.

## 7. Sign-off

I have read the brief and the five answers. I will deliver items 1 to 7.
