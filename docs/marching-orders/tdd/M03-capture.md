# M03 · Capture

Level of done: 2. Written 24 December 2026. Checked against `studio/src/media.js`, `studio/src/app.js`, `studio/src/store.js` and `docs/measured-browser-run.md`. Research note R3 did not exist, so every coach check that needs a face waits on it.

## 1. Purpose

Capture gets camera, screen and sound onto his disk, at the quality the device really gives, in a way a crash cannot lose. Before the take it checks light, framing and sound level and says only what is wrong. During the take it goes quiet. It answers Prototype exit test 5: a long take is written to disk as it records.

## 2. State today

| Thing | State | Where |
| --- | --- | --- |
| Camera with microphone, or screen with its sound and the microphone | Built. Camera measured, screen not checked by a person | `startCapture(mode, quality)` in `media.js` |
| Three quality settings, bitrate from what the device gives | Built. Asked for 30 frames, the fake camera gave 20 | `QUALITY`, `bitrateFor` |
| Format | Asks for MP4 first. The measured run got WebM | `pickMime()` |
| Writing as it records | Not built. One second chunks pile up in memory. The file reaches IndexedDB only in `stopRec` in `app.js`. A crash before Stop loses the take | `rec.start(1000)` |
| Screen sound and voice | Built, mixed into one track. They cannot be separated later | `startCapture` |
| Camera inset over a screen | Not built | |
| Pre-take coach | Not built. `piece.setup` is four tick boxes. `analyzeSound` and `autoBalance` run only after the take | |
| Markers, recovery, phone as a camera | Not built. A file made elsewhere comes in through the `bringfile` input | `app.js` |
| A new take | Deletes the old one. This breaks rule 2 | `again()`, `stopRec` |

Measured: a 10 minute take, 54.8 MB. Not measured: a longer take, memory during a take, a real camera.

## 3. Components

| Component | What it does | Runs | State |
| --- | --- | --- | --- |
| `DeviceProbe` | Reports asked against given, counts real frames for 2 seconds | Page | Partly built |
| `CaptureSession` | Owns the streams and one recorder per source | Page | Built for one recorder |
| `DiskWriter` | Appends each chunk to disk and updates the manifest | Worker | Not built |
| `Coach` | Measures the live preview and returns findings | Page | Not built |
| `Markers` | Stamps a moment on a key press or click | Page | Not built |
| `Recovery` | Finds takes that never closed, at page load | Page | Not built |
| `Finalize` | Rewrites the recorder's output so it has a true length | Worker | Not built |
| `PhoneSource` | A phone's camera as a source | Page on both devices | Not built |

## 4. Contracts

**Asset written:** one `recording` per take.

```
{ kind: 'recording', madeBy: { lane: 'capture', rev, by: 'owner' }, from: [], sig, where: 'takes/<piece>/<take>/',
  meta: { ms, mode: 'camera'|'screen'|'screen+camera', asked: {w,h,fps}, got: {w,h,fps, measuredFps}, vbps, abps,
          tracks: [{ role: 'camera'|'screen'|'voice'|'screenSound', file, mime, offsetMs }],
          markers: [{ t_ms, kind: 'mark'|'best'|'retake' }], interrupted: boolean, coach: [finding] } }
```

**Manifest**, in IndexedDB, rewritten on every chunk: `{ take, piece, state: 'recording'|'closed'|'interrupted', startedAt, lastChunkAt, bytes, tracks, markers }`.

**Finding:** `{ check, measured, limit, say, fix }`. An empty list means the coach says nothing.

| Tool | Input | Output | Effect |
| --- | --- | --- | --- |
| `capture.probe` | `{ mode, quality }` | `{ asked, got, room: { freeBytes, minutesAtThisRate } }` | read |
| `capture.coach` | `{ seconds: 3 }` | `[finding]` | read |
| `capture.start` | `{ piece, mode, quality, inset: boolean }` | `{ take }` | owner |
| `capture.mark` | `{ kind }` | `{ t_ms }` | owner |
| `capture.stop` | `{ keep: boolean }` | `{ asset }` | owner |
| `capture.recover` | `{ take }` | `{ asset }` | make |
| `capture.import` | `{ piece, file }` | `{ asset }` | make |
| `capture.discard` | `{ take }` | marks the take set aside, deletes nothing | owner |

Start and stop are `owner`: a camera turns on only by his click or spoken command. Stop starts one job, `capture.finalize`. Events: `take.started`, `take.stopped`, `take.interrupted`, `take.recovered`, `take.imported`.

Lane parts: `needs` says what is missing ("under 10 minutes of disk left at this quality"). `check` is the coach list plus track length mismatch. `explain` states asked against given.

## 5. How it connects

Feeds M04 (the voice track), M06 and M07 (analysis), M18 (source files and track offsets), M05 and M08 (markers). Fed by M02 and M17. A new take is a new asset. The old take is kept, and every asset whose `from` chain reaches it goes out of date. `studio/src/portable.js` must read take files from the private disk area, or library export will miss them.

## 6. Techniques

**Build now**

1. Append to disk from a worker. `DiskWriter` appends each chunk to a file in the Origin Private File System, a private disk area per site, so a two hour take never sits in memory (R2). Loss is bounded to the last chunk, one second.
2. Keep sources separate. Screen with its own sound is one recorder, camera with voice is another. `offsetMs` is each recorder's first chunk time on one clock. The inset is drawn at render (M18), so it can be moved or dropped after the take. This is the build session's design, with no research note. Rejected: compositing live on a canvas, which bakes the layout in.
3. Finalize on Stop. MediaRecorder MP4 is fragmented with a zero length field, and some players cannot scrub it (R2). Rewrite it with Mediabunny, an open library that reads and writes MP4 and WebM (R2). Keep the original until the rewrite passes.
4. Recovery. At load, any manifest still marked `recording` becomes `interrupted`. He is told once, with the length saved. Whether a cut-off file always rewrites cleanly is UNVERIFIED. Acceptance test 3 settles it.
5. Coach, sound only for now, from the arithmetic already in `analyzeSound`: speak for 3 seconds. Peak above -3 dB: too hot. Average below -35 dB: too quiet. Two seconds of silence above -45 dB: the room is noisy. Starting values, to be replaced by R3.
6. Coach, light, from the arithmetic in `autoBalance`: mean brightness under 0.32 or over 0.61 is where the automatic balance runs out of range. Whole frame only.
7. Disk room before the take, from `DB.room()` and the bitrate. Asked against given stays on screen.

**Build next**

8. Face-aware coach: exposure on his face, a bright window behind him, headroom, eye line. Waiting on R3. No detector is named here.
9. Phone, step one: open the page on the phone, record there, bring the file across with `capture.import`. iPhone Safari has MediaRecorder from 14 and writable files from 26 (R2).
10. Live captions with Moonshine, a streaming speech model (R2). Off by default: no listening during a take.

**Frontier**

11. Phone as a live second camera. No research note covers it. Not designed. Nor is a coach that compares his light to a lookbook reference, which waits on R3.

## 7. What the persona and the lookbook control here

`picture.framing` and `picture.relight` tell the coach what to hold him to, once R3 lands. `sound.clean: 'off'` turns noise suppression off at capture. The lookbook's `read.light` is read only at Frontier.

## 8. Build steps by stage

**Prototype**

1. `DiskWriter` and manifest. Done when a 30 minute take holds page memory flat within 50 MB.
2. Recovery. Done when killing the tab at minute 5 gives back at least 4 minutes 58 seconds.
3. Finalize. Done when the file reports its true length and scrubs in Chrome and Safari.
4. Takes kept, never overwritten. Done when a second take leaves the first in the library, marked out of date.
5. Asked against given on screen, with measured frames. Done when the fake camera shows 30 asked, 20 given.
6. Sound and whole-frame light coach. Done when a silent microphone produces exactly one finding.
7. Markers by key and click. Done when three marks land within 100 ms of the presses.

**Demo**

8. Two recorders, inset at render. Done when track lengths differ by under 100 ms over 10 minutes.
9. Face-aware coach from R3. Virgil speaks before the take, never during it.
10. Phone, step one.

**MVP**

11. Phone as a live camera, if a research note clears it.

## 9. Acceptance tests

1. Unit: manifest states, finding limits, marker times.
2. Smoke: `studio/scripts/smoke.cjs` records, reloads mid-take and recovers.
3. Kill test: end the browser mid-take ten times, on Chrome and Safari. Ten recoveries.
4. Only he can do: a real take of 5 minutes or more in his room, then one sentence on whether the coach told him anything true.

## 10. KPIs this module owns

Takes lost: zero, ever. First-run setup: under 3 minutes.

## 11. Risks, and decisions that are his

| Risk | What to do |
| --- | --- |
| The private disk area is wiped when site data is cleared (R2) | `DB.keep()`, say so if refused, backup in M02 |
| Two recorders drift | Measure at Stop, correct at render |
| Coach limits are guesses until R3 | Show the measured number beside every finding |
| Storage refused | The screen says the take is in memory only |

Decisions that are his:

- **How the coach speaks.** Example: Virgil says "the window behind you is brighter than your face" aloud, or one line appears under the preview.
- **How he drops a marker.** Example: the M key, a click, a foot pedal, or one spoken word, which would mean listening during a take.
- **Noise suppression at capture.** Example: on, as built, cleans the room and cannot be undone later. Off keeps the raw sound for M07.
- **A live phone link.** Example: his phone's picture crossing the network to his computer, possibly through the small server.
