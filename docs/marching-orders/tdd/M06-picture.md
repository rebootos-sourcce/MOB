# M06 · Picture

Level of done: 2. Written 24 December 2026. Checked against `autoBalance`, `lookFilter`, `frameFor` and `renderVideo` in `studio/src/media.js`, `LANE.edit` and `renderOut` in `studio/src/app.js`, `tdd/M03`, `tdd/M18`, and research notes R2 and R3. R3 read search titles only, so its UNVERIFIED marks are carried here.

## 1. Purpose

Picture makes him look right without a dial. It measures the light on his face, not the wall behind him, sets balance and a look, protects skin, adds a soft virtual light, softens or replaces the background, follows his face for upright shorts, and cleans the image. One colour chain does all of it, and preview and render both run that chain, so what he approves is what ships. It owns the face exposure KPI.

## 2. State today

| Thing | State | Where |
| --- | --- | --- |
| Automatic balance | Built. Six frames at 96 by 54, whole frame. Cast capped at 15, because a red wall reads as a colour cast | `autoBalance(blob, durMs, n)` |
| The look | Three dials as a CSS filter string, shared by the player and `renderOut` | `lookFilter(dial)` |
| Upright framing | A fixed crop with one slide value `x`. It does not follow him | `frameFor(sw, sh, shape, x)` |
| Face, skin, depth, lookup tables, named looks, relight, background, clean-up | Not built | |

## 3. Components

| Component | What it does | Runs | State |
| --- | --- | --- | --- |
| `FaceTrack` | Face box, landmark points and skin mask at 5 samples a second | Worker | Not built |
| `FaceMeter` | Exposure, clipping, side-to-side ratio, background gap | Page and worker | Not built |
| `Balancer` | Turns a face reading into channel gains and an exposure move | Page | Whole-frame version built |
| `PictureChain` | One shader (a small program on the graphics chip) that applies a grade to a frame | Page for preview, worker for render | Not built |
| `LookStore` | Named looks: dial sets and lookup tables | Page | Not built |
| `LookMatch`, `LookWords` | Build a look from a lookbook still, or three from spoken words | Worker. Words need one server call | Not built |
| `DepthPass` | Distance per pixel, low resolution, smoothed over time | Worker, render time | Not built |
| `Reframer` | Turns the face track into eased crop keyframes | Page | Not built |

## 4. Contracts

**Assets written.** `pictureAnalysis` (from the recording): `{ samples: [{ t, box, skin: { y, r, g, b }, clipPct, ratioStops, bgStops }], found: 0..1 }`. `look`: `{ name, from: [refId], grade }`. `framing` per deliverable: the `follow` list `tdd/M18` reads.

```
grade = {
  balance: { gain: [r, g, b], stops, basis: 'face' | 'frame' },
  dial: { b, c, w },                       // kept, so today's pieces still open
  lut: assetId | null, lutMix: 0..1,       // a lookup table: a 3D grid that maps each input colour to an output colour
  skin: { protect: true, maxHueDeg: 4, maxSat: 0.10 },
  relight: { mode: 'none'|'key'|'key_and_rim', az, el, keyStops, rimStops },
  background: { mode: 'as_shot'|'soften'|'replace', blur, plate: assetId | null },
  clean: { denoise: 0..1, sharpen: 0..1, upscale: boolean }, grain, vignette
}
```

| Tool | Input | Output | Effect |
| --- | --- | --- | --- |
| `picture.analyze` | `{ recording }` | job, then `pictureAnalysis` | make |
| `picture.measureFace` | `{ frame }` | `{ faceLevel, clipPct, ratioStops, bgStops, found }` | read |
| `picture.balance` | `{ piece }` | `{ grade, measured }` | make |
| `picture.setLook` | `{ piece, look }` | `{ grade }` | make. `change` if `dialByHand` |
| `picture.matchLook` | `{ ref or lutFile, name }` | `look` | make |
| `picture.lookFromWords` | `{ words, frame: assetId }` | three `look` | make, `model: true`, so metered as spend |
| `picture.reframe` | `{ piece, deliverable }` | `{ follow: [{ t, x, y, scale }] }` | make |

`picture.measureFace` is what the M03 coach waits on. Events: `picture.analyzed`, `picture.balanced`, `look.made`, `look.set`, `framing.made`.

Picture is an engine. The Edit lane calls it, as `LANE.edit` calls `autoBalance` today. Findings: face level outside the band, clipping over 1 percent, face found in under 70 percent of samples.

## 5. How it connects

Fed by M03, M02 (lookbook, persona) and M01 (words for a look). Feeds M18 (`plan.look`, `plan.framing.follow`), M10 (the same grade on thumbnail frames) and M03 (the coach reading).

`tdd/M18` carries `look: { dial, lut }`. It must carry the whole `grade`, and its `Compositor` must call `PictureChain.apply(frame, grade, t)`. A changed grade puts every render of the piece out of date. A changed `follow` list puts only that short out of date. The analysis survives a kick-back to Edit.

## 6. Techniques

**Build now**

1. Balance on the face (R3). `FaceTrack` uses MediaPipe Face Landmarker and Image Segmenter, which give face points and a skin mask (R3: licence and mask list UNVERIFIED). Exposure, from forehead and cheek patches: move the median face level to the band centre, at most 1 stop either way. White balance: gains from the eye whites or a neutral patch, never from skin. Face band from R3, on a 0 to 100 scale, craft ranges UNVERIFIED: 35 to 70 across skin tones, highlights under 85. It narrows to 5 either side of the level on the first frame he approves. Face found in under 70 percent of samples: fall back to today's whole-frame pass, and the screen says "Balanced on the whole frame. I could not find your face."
2. One chain (R3). Order, in linear light, Rec.709 throughout: denoise, balance, exposure, relight, lookup table, skin protection, background, crop and scale, sharpen, grain and vignette. Captions and motion follow in M18. Chosen: WebGL, because R2 shows WebGPU missing on some browsers. Whether it runs in a worker is UNVERIFIED, so `render.probe` tests it. Rejected: the CSS filter string.
3. Skin protection (R3). Inside the skin mask, the look may move hue by at most 4 degrees and saturation by 10 percent. Starting values.
4. Named looks and lookup tables (R3). A `.cube` file loads as a 3D texture. Sizes of 17 or 33 points a side (UNVERIFIED).
5. A look from a still (R3, shot matching). Match the colour statistics of his frame to the lookbook reference, face region first, bake a 33 point table, and show it on his own face before it is kept. Nothing leaves the machine.
6. Face-following reframe (R3). Ignore moves under 4 percent of frame width, ease like a tripod head, cap speed at 15 percent of width a second. Face lost over 1 second holds the last crop and raises a finding.
7. Clean-up (R3): denoise across frames where nothing moved, sharpen after scaling, less inside the skin mask.

**Build next**

8. Depth at render time (R3): a small Depth Anything model through ONNX Runtime Web. Speed of a few frames a second and Apache 2.0 licence both UNVERIFIED. It drives a virtual key and rim and background soften. R3 puts the gain at about half a stop. Default low. Run depth at 256 pixels on the short side and smooth it over time, or the edge crawls.
9. Background replace from the segmentation mask. Hair edges stay hard. Robust Video Matting softens them, but its GPL-3.0 licence (UNVERIFIED) holds it out.
10. A look from words (R3). One model call returns lift, gamma, gain and saturation as data. The page bakes three tables and shows them on his face. Only text goes out.
11. Upscale 720p to 1080p with WebSR, an open library (R3).

**Frontier**

12. True relighting, which redraws his face under new light. The models R3 lists (Lux Post Facto, Lumen, UniRelight, Pixel Cube, FlashRelight, LiveLight) are research on large graphics servers, licences UNVERIFIED. Beeble SwitchLight ships, paid. All would take his footage off his machine and can alter a face. Not designed. Item 8 is a soft lamp, and the screen says so: "This adds a soft light. It does not relight your face." The real fix is the M03 coach moving the lamp.
13. HDR, and eye contact correction (R3).

## 7. What the persona and the lookbook control here

`picture.balance`, `look`, `relight`, `background`, `grain`, `vignette`, `framing`, `skin`. From the lookbook: `read.palette`, `contrast`, `saturation`, `warmth`, `grain`, `light`, and `looks[]`.

## 8. Build steps by stage

**Prototype**

1. Confirm against the primary source before building: MediaPipe's licence and mask classes.
2. `FaceTrack`, `FaceMeter`, face balance. Done when a take against a bright window is balanced on his face.
3. `PictureChain` in the player and both render paths. Done when a preview frame and the rendered frame differ by under 2 levels in 255.
4. `Reframer`. Done when he leans a third of the frame and stays inside the upright crop.

**Demo**

5. Confirm against the primary source before building: table sizes, the depth model's licence and speed, the face band.
6. `LookStore` and `LookMatch`. Done when "use Field Notes" changes the grade by voice.
7. `DepthPass`, key and rim, soften. Done when the blur edge holds still on a 10 second clip.
8. `LookWords`, once the server exists and he has given the go-ahead for the model.

**MVP**

9. Background replace and upscale.

## 9. Acceptance tests

Unit: gains from a known patch, skin limits, table sampling, crop easing. Smoke: `smoke.cjs` compares one frame through both paths. Every piece: face level in band, clipping under 1 percent. Only he can do: see his face in three looks beside the ungraded frame and say which is him.

## 10. KPIs this module owns

Face exposure: inside the band above, measured inside the face area on the rendered file.

## 11. Risks, and decisions that are his

| Risk | What to do |
| --- | --- |
| Webcam auto exposure moves under the meter (R3) | Work in ratios. Lock exposure where the browser allows (support UNVERIFIED) |
| A licence turns out non-commercial (R3) | Confirm on the model card first. Each model sits behind one component and can be swapped |

Decisions that are his:

- **Where his face should sit.** Example: he approves one frame and that level becomes his band, or he asks for it a little darker for a moodier persona.
- **Skin protection off.** Example: a stylised look for the Trailer persona that shifts his skin on purpose.
- **Background default.** Example: his real room softened, or replaced on every short.
- **A paid relight service.** Example: a clip sent to a cloud tool comes back properly relit, and his footage has left his machine.
