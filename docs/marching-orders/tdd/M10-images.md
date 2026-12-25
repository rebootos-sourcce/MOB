# M10 · Images

Level of done: 2. Written 24 December 2026. Checked against `grabFrames` in `studio/src/media.js`, `LANE.images`, `ACT.thumb` and `stopRec` in `studio/src/app.js`, `tdd/M18`, and research notes R3 and R5. R5 read search titles only. Anything marked UNVERIFIED here was not confirmed on a page.

## 1. Purpose

Images makes the still pictures a piece and a channel need: thumbnails, the YouTube channel banner (the header across the top of the channel), and covers for shorts. Every one starts from a real frame of him, takes its style from his lookbook, and gets its words drawn by the page from a brand kit, so spelling and type are always right. An image model is optional, sits on the server behind one adapter, and never runs without his go-ahead.

## 2. State today

| Thing | State | Where |
| --- | --- | --- |
| Frames | Built. Four frames, evenly spaced, 480 pixels wide, JPEG at 0.72, kept inline | `grabFrames(blob, durMs, n)` |
| The lane and the pick | Built. Pulls the frames, stores one index | `LANE.images`, `ACT.thumb` in `app.js` |
| What a pick produces | No file. A 480 pixel frame is too small to post | |
| A new take | Clears `p.thumbs`, against rule 2 | `stopRec` |
| Text, brand kit, layouts, safe areas, banner, covers, cut-out, image model, record of what was AI made | Not built | |

## 3. Components

| Component | What it does | Runs | State |
| --- | --- | --- | --- |
| `FramePicker` | Scores frames and pulls the best at full size | Worker | Evenly spaced version built |
| `CutOut` | Lifts him off his background as a still | Worker | Not built |
| `BrandKit` | Colours, two typefaces, logo, margins, as data | Page | Not built |
| `Composer`, `SafeAreas`, `Exporter` | Draw plate, subject, text and logo to a canvas with the safe boxes overlaid. Write the file at the surface's size and limit | Page | Not built |
| `ImageAdapter` | One interface to any image model | Server | Not built |
| `Ledger` | What made each layer and what left the machine | Page, mirrored to server | Not built |

## 4. Contracts

**Assets written:** `thumb`, `cover` (per piece), `banner` (per channel, `piece: null`). `from` lists the recording, the look, the brand kit revision, the lookbook references and any plate. `meta: { surface, w, h, bytes, frameAt, layers, safe: [finding], ledger }`.

```
brandKit = { rev, colours: [{ name, hex }], type: { head, body }, logo: assetId, margin: 0..0.1 }
layout   = { id, surface, boxes: [{ role: 'subject'|'text'|'logo', x, y, w, h, align }] }
ledger   = { asset, layers: [{ role, source: 'camera'|'page'|'model', model, requestId }],
             sentOut: [{ what: 'frame'|'reference'|'words', to, at }], cost, disclose: boolean, why }

ImageAdapter.generate({ kind: 'plate'|'variant', prompt, refs: [{ role: 'face'|'style', bytes }], w, h, n })
  -> [{ bytes, model, cost, requestId }]
```

| Tool | Input | Output | Effect |
| --- | --- | --- | --- |
| `images.pickFrames` | `{ piece, n }` | `[{ at, score, why }]` | read |
| `images.compose` | `{ piece or null, surface, layout, frameAt, text }` | job, then asset. Banners and covers too | make |
| `images.plate` | `{ piece, words, n: 3 }` | job, then plates | make, `model: true`, so spend. Server |
| `images.variants` | `{ piece, frameAt, n: 3 }` | job, then assets | spend. Server. Needs `images.allowFrames` |
| `images.allowFrames` | `{ scope }`: once, this piece, or always | recorded | owner |
| `images.setText` | `{ asset, text }` | asset | change |
| `images.export` | `{ asset }` | file and its `ledger` | make |

Events: `image.made`, `image.sentOut`, `image.spent`, `image.exported`. `needs` says "no recording" or "the image model is not connected". `check` returns safe area and size findings.

## 5. How it connects

Fed by M03 (recording, `best` markers), M06 (face track and grade, so the thumbnail matches the video), M09 (the thumbnail line), M02 (lookbook, brand kit), M16 (keys, spending limit). Feeds M12, M13 (upload, disclosure flag) and M15. A new title line puts the text layer out of date. A new brand kit revision does so for every image.

The architecture's asset shape requires a `piece`. A banner belongs to a channel, so `piece` must be allowed to be empty.

## 6. Techniques

**Sizes and safe areas** (R5), stored as named boxes.

| Surface | Canvas | Keep clear | Mark |
| --- | --- | --- | --- |
| YouTube thumbnail | 1280 by 720, up to 3840 by 2160 and 50 MB | Bottom right, under the length badge | Larger size seen in a title. Rest UNVERIFIED |
| YouTube banner | 2560 by 1440, 6 MB | Everything vital inside the centre 1546 by 423, all a phone shows. Desktop shows up to 2560 by 423, television all of it | Canvas seen in a title. Strips UNVERIFIED |
| YouTube Shorts cover | 1080 by 1920 | Text inside the middle 4 by 5. The cover is a frame picked in the phone app, not an uploaded file | UNVERIFIED |
| TikTok and Reels cover | 1080 by 1920 | The grid shows the centre 3 by 4. On TikTok also the bottom fifth and right edge | UNVERIFIED |

If a Shorts cover cannot be uploaded, `Composer` draws it as a frame held for half a second at the head of the short (an M18 motion layer), and the screen tells him which moment to pick in the app.

**Build now**

1. `FramePicker`. Candidates: M03 `best` markers, then one per kept range. Score from the M06 face track: face found, eyes open, sharp, not mid-word. Decode the winner at source size and run M06's `PictureChain` with the piece's grade. This document's design, on R3's face points.
2. Text by the page (R5). The model makes pictures. The canvas draws the words in the brand typeface. The line comes from M09, capped by `images.text_words_max`. A line wider than its box shrinks to 80 percent, then raises a finding. It is never cut silently.
3. `BrandKit` as a small data file (R5). Until he supplies one, the screen says "No brand kit. Text uses a plain system face."
4. `Exporter`: a file over its limit is re-coded in steps and the final size shown.
5. `Ledger` from day one (R5). Every layer records what made it. His frame plus page text reads `camera` and `page`, `disclose: false`.
6. `CutOut` as a still (R3): BiRefNet lite in the page. MIT licence UNVERIFIED. Rejected: RMBG-2.0, non-commercial (UNVERIFIED).

**Build next**

7. Plate mode, the default with a model. The model draws only the background plate, from words in `lookbook.read` and the piece. His real cut-out and the page's text go on top. No frame of his face leaves the machine, and the face stays his own pixels.
8. Variant mode (R5). The kept frame and a style reference go out, and three variants come back anchored on the real frame. His face leaves the machine, so it runs only after `images.allowFrames`.
9. One adapter (R5: models and prices kept changing through 2026). Candidates: Google Nano Banana 3 (a title gives 0.0336 to 0.34 US dollars an image), Nano Banana Pro, OpenAI gpt-image-2, FLUX.2, Ideogram, Recraft. Other prices and all terms UNVERIFIED. None is chosen here.
10. A Test and Compare pack: three variants he loads in YouTube Studio by hand. R5 found no interface for it, so automatic tests are not promised.

**Frontier**

11. A trained style adapter, a small add-on file taught on 15 to 30 of his images (R5). Paid, and his images leave the machine.
12. Content Credentials, a signed record inside the file of what made it. Signing needs a certificate on the server (R5).

## 7. What the persona and the lookbook control here

`images.thumb_layout`, `face`, `text_words_max`, `banner`. From the lookbook: references of kind `thumbnail`, `palette` and `type`, and `read.palette`, `type`, `layout`.

## 8. Build steps by stage

**Prototype**

1. Keep frames across takes. Done when a second take leaves the first take's frames in the library, marked out of date.
2. `FramePicker` at full size. Done when the exported thumbnail is 1280 by 720 or larger.
3. `BrandKit`, `Composer`, `SafeAreas`, `Exporter`. Done when a thumbnail with a four word line exports with no finding.
4. `Ledger`. Done when every export has one.

**Demo**

5. Confirm against the primary source before building: every size, strip, file limit and cover rule in the table above, the chosen model's price, terms and reference limits, and the BiRefNet lite licence.
6. `CutOut` and `ImageAdapter` in plate mode, behind the server's spending limit. Done when three plates come back, each with a cost in the ledger.
7. Banner and short covers. Done when a phone-width preview of the banner shows every vital element.

**MVP**

8. Variant mode if he allows it. Test packs. Upload through M13. Results through M15.

## 9. Acceptance tests

Unit: box arithmetic, text fit, ledger completeness, export under limit. Smoke: with no server, the screen reads "Image model not connected. This thumbnail is your frame and page text only." Spend: a call over the limit is refused by the server. Only he can do: pick, from three, the thumbnail he would click, and say why.

## 10. KPIs this module owns

Paid calls without his go: zero. Shares model spend per piece with M16. Thumbnail click-through is tracked, not chased.

## 11. Risks, and decisions that are his

| Risk | What to do |
| --- | --- |
| A model changes his face | Plate mode by default. In variant mode, show the real frame beside each variant |
| A realistic generated scene posted with no disclosure (R5) | The ledger sets `disclose: true` whenever a `model` layer is present. M13 carries the flag. The exact rule is UNVERIFIED |
| Other people's thumbnails sent to a model | Send words from `lookbook.read` by default, not the files |

What needs his go-ahead:

| Step | Costs money | Leaves the machine |
| --- | --- | --- |
| Frame, text, banner, cover, cut-out in the page | No | Nothing |
| Plate mode | Yes | Words |
| Variant mode | Yes | A frame of his face, and a style reference |
| A key, account or plan for a model | Yes | |

Decisions that are his:

- **Whether a frame of his face may go to an image model.** Example: once for one thumbnail, for one piece, or always.
- **Which model, and the limit.** Example: a few cents an image, with a ceiling per piece.
- **Whether lookbook files may be sent as references.** Example: his own past thumbnails yes, other channels' thumbnails never.
- **Disclosure by default.** Example: every image with a generated plate is flagged as AI made, or only ones that could pass for a real place.
