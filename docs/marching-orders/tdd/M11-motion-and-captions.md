# M11 · Motion and captions

Level of done: 2. Written 24 December 2026. Checked against `formCaptions` in `studio/src/core/intel.js`, `drawCaption`, `toVtt` and `renderVideo` in `studio/src/media.js`, `player` and `capsOn` in `studio/src/app.js`, `studio/index.html`, M04, M05, M18, and research notes R1, R2 and R5. R5 could read search result titles only, so most of its numbers are UNVERIFIED and are marked.

## 1. Purpose

This module owns everything drawn over the picture: captions, titles, lower thirds (the name strap across the bottom of frame), chapter cards, end cards, b-roll (footage laid over his talking to show what he is talking about) and transitions. All of it is drawn by code from the persona and the lookbook, so type and colour stay his across every piece. It also owns how much the product itself moves.

## 2. State today

| Thing | State | Where |
| --- | --- | --- |
| Caption lines | Built. Up to 10 words, 5 s or 80 characters, broken at sentence ends. `{ text, start_ms, end_ms }` | `formCaptions` |
| Word times inside a line | Not kept. No style can light one word | Same |
| Burn-in | Built, one style: white system type on a 72 percent black box, low in frame | `drawCaption`, called from `renderVideo` |
| Caption clock | Source time, read from the playing video | `renderVideo` |
| Caption file | Built, WebVTT only | `toVtt` |
| On or off | One switch for every deliverable | `p.capsOn` |
| Styles, emphasis, titles, lower thirds, b-roll, transitions, any lookbook | Not built | |
| Reduced motion in the product | One rule: the working spinner stops | `index.html` |

## 3. Components

| Component | What it does | Runs | State |
| --- | --- | --- | --- |
| `Pager` | Words into lines into pages | Page | Lines only |
| `Styles` | Named caption and title styles, resolved against the lookbook | Page | Not built |
| `drawCaptions` | Draws one frame's captions from a time | Worker, in M18's compositor | One style, on the page |
| `drawMotion` | Draws one frame's layers from a time | Worker | Not built |
| `Layers` | Places titles, straps, cards, b-roll and transitions in time | Page | Not built |
| `BrollFinder` | Finds his own footage for a stretch | Page | Not built |
| `BrollMaker` | Asks a paid service for a few seconds of movement | Server | Not built |
| `Ledger` | Records every generated or altered asset | Page | Not built |
| `MotionPref` | Reads the reduced motion setting | Page | One rule |

## 4. Contracts

**Assets written:** `captions`, `from: [transcriptId]`. `motion`, one per deliverable, `from: [cutlistId, captionsId]` plus any b-roll asset.

```
captions = { transcript, style: styleId, pages: [page], fixes: [{ wordId, op: 'break_before'|'join'|'strong'|'plain' }] }
page = { id, from, to, lines: [ { words: [ { id, text, from, to, strong } ] } ] }   // ms on the source clock. id is the M04 word id
style = {
  id, name, font: { family, weight, file: assetId|null }, sizePct, case: 'as_said'|'upper'|'lower',
  fill, stroke: { colour, widthPct }, box: { colour, alpha, padPct }|null,     // colours are lookbook palette slots, not fixed values
  position: 'low'|'mid', safe: boxName, lines: 1|2, wordsPerLine,
  anim: 'none'|'highlight'|'pop'|'wipe'|'one_word',
  emphasis: { mode: 'none'|'keyword'|'spoken_stress', colour, scale }
}
layer = { id, kind: 'title'|'lower_third'|'chapter_card'|'end_card'|'b_roll'|'transition'|'lottie',
          from, to,                        // ms on the output clock
          props, src: 'code'|'library'|'generated', asset, ledger, by, why }
ledgerLine = { asset, made: 'generated'|'altered', service, prompt, at, realistic: boolean }

drawCaptions(ctx, plan, tOutMs) -> void     // pure: the same inputs give the same pixels
drawMotion(ctx, plan, tOutMs)   -> void
```

Pages stay on the source clock. At render, each page is mapped through `edit.outTime`. Words that were cut drop out, and a page that spans a cut splits there. So a changed cut never puts the captions asset out of date.

| Tool | Input | Output | Effect |
| --- | --- | --- | --- |
| `captions.read` | `{ piece }` | `captions` | read |
| `captions.build` | `{ piece, style? }` | `{ asset }` | make |
| `captions.setStyle` | `{ piece, deliverable?, style }` | `{ asset }` | change |
| `captions.fix` | `{ piece, fixes }` | `{ asset }` | change |
| `captions.file` | `{ piece }` | a WebVTT asset | make |
| `motion.styles` | none | `[style]` | read |
| `motion.propose` | `{ piece, deliverable }` | `[layer]` with reasons | make |
| `motion.set` | `{ piece, deliverable, changes }` | `{ asset }` | change |
| `motion.findBroll` | `{ piece, from, to, q? }` | candidates from his library | read |
| `motion.generateBroll` | `{ piece, from, to, still, ask, seconds }` | job, then `{ asset, ledgerLine }` | spend |
| `motion.check` | `{ piece, deliverable }` | `[finding]` | read |

No lane owns this engine, so its tools carry its own names, as M18's do. Events: `captions.made`, `motion.changed`, `motion.generated`.

## 5. How it connects

Fed by M04 (words), M05 (`outTime`, `needsVisual`, chapters), M08 (end card), M09 (the title text), M07 (loudness per word), M02 (library search). Feeds M18, which calls the two draw functions, M13 (the caption file and the ledger) and M12 (`motion.check` in the gate).

| When this changes | Out of date |
| --- | --- |
| A text fix in the transcript | Captions. His `fixes` carry over by word id |
| The cut list | Layers placed inside the changed stretch, and the renders. Not captions |
| Persona or lookbook | Captions style, layers, renders |
| A title he edits | The title layer and its render |

## 6. Techniques

**Build now**

1. Page, line, word, as Remotion's caption tools model it (R2). A page closes at a sentence end, after a silence of 400 ms, or after 2.5 s for word-led styles. Today's 10 word, 5 s, 80 character limits stay for the plain style and the file. Starting values.
2. Every style is a pure function of time (R2): `highlight` colours the word whose span holds now. `pop` scales the active word from 80 to 100 percent over about 100 ms. `wipe` fills each word left to right. `one_word` is pages of one word.
3. Drawn on the frame during export, so it is frame exact (R2).
4. Text is always composited by code from the brand kit, never generated, so it is always spelled right (R5).
5. Titles, lower thirds and cards drawn in the same pass as the picture (R5).
6. Named safe boxes per surface, drawn as an overlay while composing (R5). The boxes themselves, such as keeping shorts text inside the middle 4:5, are UNVERIFIED (R5).
7. The ledger from day one, so disclosure is a by-product (R5).
8. B-roll from his library first. `BrollFinder` searches his own footage and stills by his notes and their transcripts through `library.search`. Only assets marked as his are offered. Lookbook references are other people's work and are never laid into a video.

**Build next**

9. Keyword emphasis picked by the model, and `spoken_stress` from M07's loudness per word. Until then keyword uses the built `extractHashtags` terms and stress falls back to none, with the reason shown.
10. Lottie, an animation file exported from After Effects, stepped onto the same canvas (R5). Its open licence is UNVERIFIED (R5).
11. Generated b-roll second: start from a still and ask for 4 to 6 seconds of movement (R5). One thin adapter hides the vendor (R5). One reported price is $0.07 per second, clip length UNVERIFIED (R5). Never built on a single vendor: one was shut down this year (R5).
12. B-roll search by look, with picture embeddings. Which models run in the browser is UNVERIFIED (R1).

**Frontier**

13. Signing exports with Content Credentials, a signed record of what made the file. Needs a certificate on the server (R5, UNVERIFIED).
14. Full generated inserts (R5). Early.

Rejected: Remotion as a dependency. M18 already owns a compositor, and its company licence terms are UNVERIFIED (R5). Generated text in a picture (R5).

**The lookbook's hold.** A style stores palette slots and a type role, never a fixed colour or face. `Styles.resolve(style, lookbook)` fills them from `read.palette` and `read.type`. `motion.check` fails a layer that uses a colour outside the palette, a face not in the lookbook, or text contrast under 4.5 to 1 (a starting value, no research note). A font is used only when he has supplied the file.

**Reduced motion in the product.** When the system setting asks for less motion, or he turns on the product's own switch: no preview plays by itself, a style is shown as one still frame with a Play button, and nothing slides or pulses. This never changes his exported video. That is a creative choice held by the persona. `motion.check` separately flags any layer that flashes more than 3 times a second (a starting value, no research note).

## 7. What the persona and the lookbook control here

`captions.on`, `burn`, `style`, `words_per_line`, `case`, `emphasis`, `position`. `motion.titles`, `lower_thirds`, `b_roll`, `transitions`. Also `edit.max_shot_s` and `edit.jump_cut: 'hide'` through `needsVisual`, and `clips.end_card`. From the lookbook: `read.palette`, `read.type`, `read.layout`, `read.pace`.

`burn: 'shorts'` burns captions into shorts and sends the main video with a caption file. `transitions`: `cut` draws nothing, `dip` is 200 ms through a palette colour, `styled` waits for a reference in the lookbook.

## 8. Build steps by stage

**Prototype**

1. `Pager` with word times kept. Done when `captions.read` returns pages and `toVtt` output is unchanged.
2. `drawCaptions(ctx, plan, tOutMs)` for the plain style, with the cut mapping. Done when a short's captions match today's `drawCaption` and 5 sampled lines sit within a quarter second.
3. `MotionPref`. Done when the page passes with the system setting on and nothing moves unasked.

**Demo**

4. Confirm against the primary source before building: every safe box, the Lottie licence, and each platform's disclosure rule.
5. `Styles` and the four animations, resolved from one persona and one lookbook.
6. Titles, lower thirds, chapter cards and end cards from code.
7. `BrollFinder` and `Ledger`. Done when a `needsVisual` stretch gets his own footage or stays bare, with the reason.

**MVP**

8. Confirm against the primary source before building: the b-roll service, its price per second and its clip length.
9. `motion.generateBroll`, after the server exists and on his go for each call. Until then the button reads "Not connected."
10. The ledger feeds M13's disclosure flag.

## 9. Acceptance tests

1. Unit: paging limits, cut mapping, fixed pixels from each animation at three fixed times, and `Styles.resolve` refusing an off-palette colour.
2. Smoke: `smoke.cjs` renders a short with `highlight` and checks the lit word against the word times.
3. Reduced motion on: no animation runs in the page without a press.
4. Only he can do: read the captions on his phone, sound off, and say whether he would post it.

## 10. KPIs this module owns

Caption timing, within a quarter second, shared with M04 and M18. Accepted without change for captions and motion.

## 11. Risks, and decisions that are his

| Risk | What to do |
| --- | --- |
| M18's plan names the transcript for captions, not the `captions` asset | Add `captions.asset` to the plan so his line fixes reach the render |
| A canvas in a worker may lack his font | Load the file with the worker's font loader. `render.probe` reports it |
| A generated shot passes for real | `realistic: true` in the ledger sets the platform's label. Nothing generated shows him |

Decisions that are his:

- **Which typefaces, and their files.** Example: his existing display face, if he holds a licence that covers video.
- **Captions burned into the main video.** Example: burned on every platform, or a file the viewer can turn off.
- **Generated b-roll at all.** Example: four seconds of a grinder wheel made from a still, labelled as AI where the platform asks.
- **A kept frame leaving the machine** to seed that b-roll.
- **How still the product is by default.** Example: motion only when he presses Play, even with the system setting off.
