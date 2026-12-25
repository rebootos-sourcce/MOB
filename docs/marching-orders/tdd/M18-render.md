# M18 · Render

Level of done: 2. Written 24 December 2026. Checked against `renderVideo`, `keepRanges`, `frameFor`, `drawCaption`, `lookFilter` and `pickMime` in `studio/src/media.js`, `renderOut`, `sig` and `outState` in `studio/src/app.js`, `docs/measured-browser-run.md`, and research note R2.

## 1. Purpose

Render is the one place a finished file is made. It takes a render plan (which stretches to keep, the framing, the look, the sound plan, the captions, the motion layers) and writes a file, faster than the file plays, as MP4. The main video, every segment and every short come out of the same pipeline. It answers Prototype exit test 4.

## 2. State today

| Thing | State | Where |
| --- | --- | --- |
| A render that works | Built and run. Plays the kept stretches onto a canvas and records the canvas | `renderVideo(blob, o, onProgress)` |
| Speed | Playback speed. Measured 7.6 s for a 7.3 s file | `measured-browser-run.md` |
| Output format | The measured run produced WebM. MP4 never confirmed | `pickMime()` |
| Cuts | Seek, play, pause per range. Not frame exact | `keepRanges` |
| Framing | Full, or upright 9 by 16 with a slide | `frameFor` |
| Look | Three dials as a canvas filter | `lookFilter` |
| Sound | Compressor, gain, limiter as live audio nodes | `renderVideo` |
| Captions | One plain style | `drawCaption` |
| Plan | Assembled inline, not saved | `renderOut` |
| Out of date | A fingerprint of cut count, time saved, dials, captions, gain and clip window | `sig`, `outState` |
| Worker, job, resume, codec check, file checks | Not built. A reload loses the render | |

Fault: two different cut lists with the same count and total length share a `sig`.

## 3. Components

| Component | What it does | Runs | State |
| --- | --- | --- | --- |
| `Probe` | Asks the browser which coders it really has | Page | Not built |
| `Planner` | Builds the plan and its fingerprint | Page | Inline in `renderOut` |
| `FastPath` | Decode, draw, encode, write, off the clock | Worker | Not built |
| `SoundPass` | Cuts, fades, levels and mixes the sound | Page | Not built |
| `Compositor` | Draws one frame from the plan and a time: source, inset, look, motion, captions | Worker | Partly, in `renderVideo` |
| `CanvasPath` | Today's `renderVideo`, kept as the fallback | Page | Built |
| `Verify` | Opens the finished file and measures it | Worker | Not built |

## 4. Contracts

**Render plan.**

```
plan = {
  deliverable,                       // 'Main video' | 'Segment A' | 'Short 1'
  sources: [{ asset, role: 'camera'|'screen', offsetMs }],
  keep: [{ from, to }],              // ms on the source clock, sorted, never overlapping
  out: { w, h, fps, container: 'mp4', video, audio, vbps, abps },   // coders filled from Probe
  framing: { shape: 'full'|'vertical', x, follow: [{ t, x, y, scale }] | null,
             inset: { role, corner, size, round } | null },
  look: { dial: { b, c, w }, lut: assetId | null },
  sound: { gainDb, level: boolean, fadeMs: 15, music: { asset, underSpeechDb } | null, targetLufs, peakLimitDb },
  captions: { words: transcriptAssetId, style, burn: boolean } | null,
  motion: [{ kind, from, to, props }],
  personaRev
}
```

**Asset written:** `render`. `from` lists every asset the plan names. `sig` is a hash of the whole plan. `meta: { w, h, fps, ms, bytes, video, audio, tookMs, speed, path: 'fast'|'canvas', checks: [finding] }`.

| Tool | Input | Output | Effect |
| --- | --- | --- | --- |
| `render.probe` | none | `{ webcodecs, video: [..], audio: [..], worker2d, chosen }` | read |
| `render.plan` | `{ piece, deliverable }` | `plan` | read |
| `render.run` | `{ plan }` | job, then `{ asset }` | make |
| `render.stop` | `{ job }` | `{ state: 'stopped' }` | make |
| `render.verify` | `{ asset }` | `[finding]` | read |

Render is an engine with no lane, so its tools carry its own name. See section 11.

**Job:** progress is `{ framesDone, framesTotal, speed }`, counted, never guessed. Events: `render.started`, `render.done`, `render.failed`, `render.stopped`, `render.fellBack`.

## 5. How it connects

Reads the recording (M03), words (M04), cut list (M05), look and framing (M06), sound plan (M07), clip windows (M08), caption styles and motion layers (M11). Feeds M12, M13 and M10.

A change to a plan's inputs changes its `sig`, so that one render reads as old. It is kept. A changed clip window puts only that short out of date.

## 6. Techniques

**Build now**

1. The fast path (R2). For each kept range: decode with WebCodecs, the browser's own frame-by-frame coders. Draw on an offscreen canvas in a worker. Stamp the frame with its exact output time. Encode. Mediabunny, an open library, writes the file. Nothing waits for a clock, and cuts are frame exact.
2. Hold back when the encoder is behind (R2). Pause decoding while the encoder's queue is over 8 frames, and decode at most 2 seconds ahead. Starting values. Unlimited read-ahead ran out of memory in one measured editor (R2).
3. Probe before promising (R2, trap 2). At start-up ask for H.264 video and AAC sound. Where AAC is missing, as on Firefox and on desktop Linux, write Opus sound inside MP4 and say so on the screen (R2). AV1 is offered only on desktop Chrome and Edge (R2).
4. Sound pass. Cut the sound at the same ranges, fade 15 ms each side of every cut (R2 gives 10 to 20), and apply the compressor, gain and limiter settings `renderVideo` uses. Doing this off the clock needs the browser's offline audio renderer. No research note covers it. UNVERIFIED until run.
5. Captions as a pure function of time, drawn during export so they are frame exact (R2). M11 owns the styles. Render calls `drawCaptions(ctx, plan, t)`.
6. The canvas path stays. Used when `Probe` finds no WebCodecs or the fast path fails twice. The screen says: "Rendering the slow way, at playback speed. The file may be WebM."
7. Write the output to the site's private disk area as it is made (R2).

**Build next**

8. Pass-through. Frames and sound the plan does not change are copied without re-coding. One open editor measured about 3.6 times playback this way (R2).
9. Resume. Render in pieces of up to 30 seconds, each saved with the plan's `sig`. A stopped job starts at the first missing piece, then joins them. Joining separately coded pieces is UNVERIFIED. Until proven, a stopped render starts over and the screen says so.
10. A WebAssembly AAC coder plugged into Mediabunny, for Firefox and Linux. Such a package is UNVERIFIED (R2).

**Frontier**

11. The compositor on the graphics card through WebGPU, for lookup table looks, relighting and motion layers. R2 lists where WebGPU has shipped. No note has measured it for this.

Rejected: ffmpeg compiled to WebAssembly. It loses hardware speed, and users report a 2 GB ceiling and iPhone crashes (R2). Rendering on the server: raw footage never leaves the machine unless he rules it.

## 7. What the persona and the lookbook control here

Render applies. It does not choose. The plan carries what other modules resolved from `picture.look`, `picture.framing`, `edit.jump_cut`, `sound.target`, `sound.music`, `captions.*` and `motion.*`. `personaRev` is recorded so an old piece rendered again does not change silently.

## 8. Build steps by stage

**Prototype**

1. `Probe`. Done when Chrome, Safari and Firefox each report a true list.
2. `Planner` and the plan hash. Done when two different cut lists never share a `sig`.
3. `FastPath` with cuts, framing and the three dials. Done when a 10 minute take renders in under 10 minutes to an MP4 he can post by hand.
4. `SoundPass`. Done when no cut clicks and picture and sound end within one frame.
5. Captions in the compositor. Done when the short matches today's `drawCaption` output.
6. `Verify`, the job, progress and stop. Done when a reload shows the job as stopped.
7. Fallback. Done when turning WebCodecs off still produces a file and the screen says which path ran.

**Demo**

8. Inset, follow-face keyframes, lookup table looks, music under speech, caption styles and motion layers.
9. Pass-through and resume by pieces.

**MVP**

10. Four times playback on his machine. Every deliverable of a piece rendered unattended after his go.

## 9. Acceptance tests

`Verify` runs these on every file. A failure is a finding and Review shows it.

| Check | Pass |
| --- | --- |
| Opens, and its first, middle and last frames decode | Yes |
| Length field | Not zero, within 1 frame of the plan |
| Each cut | Within 2 frames of where it was marked |
| Frame count | Planned count, give or take 1 |
| Width, height, frame rate, coders | Equal to `plan.out` |
| Sound against picture length | Within 1 frame |
| Loudness and peak | Inside the limits in `tdd/M07` |
| Captions, 5 sampled lines | Within a quarter second |
| Speed | Over 1 at Prototype |

Unit: `keepRanges`, `frameFor`, plan hash, output times. Smoke: `smoke.cjs` renders through the fast path and prints this table. Only he can do: watch one main video and one short on his phone and say whether any cut or caption looks wrong.

## 10. KPIs this module owns

Render speed: faster than playback at Prototype, 4 times at MVP. Cut accuracy: within 2 frames per cut. It shares loudness and true peak with M07.

## 11. Risks, and decisions that are his

| Risk | What to do |
| --- | --- |
| Hardware coders differ by machine | Probe every start-up. Never store the answer |
| A canvas filter may not exist in a worker | `Probe.worker2d` tests it. If missing, apply the dials as arithmetic on the pixels |
| The architecture names tools by lane, and no lane owns rendering | This document uses `render.*`. The architecture file should say an engine may name tools |

Decisions that are his:

- **MP4 with Opus sound where AAC is missing.** Example: on Firefox the file plays on the web and in most players, and may be refused by an older editor.
- **Rendering on the server.** Example: a 40 minute cut done in a few minutes while his laptop sleeps, and his raw footage has left his machine.
- **What Review shows when a check fails.** Example: a short that is 3 frames long is held out of the queue, or shown with the finding beside it.
