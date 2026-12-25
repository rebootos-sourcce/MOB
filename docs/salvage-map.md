# Salvage map · desktop recorder to browser

Block R2 of the reconciled handshake. Level of done: 2, a draft checked against the code at `34c9f01`. Not yet reviewed by the seats.

Every module in `recorder/src` gets one verdict.

- **Carry over:** the logic crosses to the browser as it is. Nothing is rewritten.
- **Replace:** the job still exists, and the browser does it a different way.
- **Drop:** the job belongs to the desktop shell and has no place in a page.

Line counts are read off `wc -l` on 24 December 2026.

## Carried over already, in Build 2

| Module | Lines | How it crossed | Proof |
| --- | --- | --- | --- |
| `main/intelligence/captions.js` | 77 | Wrapped unchanged by `studio/scripts/build-intel.mjs` | `studio/test/intel.test.js` gives the same answers as the desktop file |
| `main/intelligence/energy.js` | 154 | Same | Same |
| `main/intelligence/filler.js` | 53 | Same | Same |
| `main/intelligence/hashtags.js` | 130 | Same | Same |
| `main/intelligence/silence.js` | 64 | Same | Same |
| `main/intelligence/variants.js` | 77 | Same | Same |
| `shared/shapes.js` | 132 | Wrapped unchanged by `studio/scripts/build-shapes.mjs` | `studio/test/capture.test.js` traces every shape against the desktop file |
| `shared/material.js` | 39 | Same | Same |

The source of truth stays in `recorder/src/main/intelligence`. The browser copy is generated. Run `npm run build:intel` in `studio/` after any change there, and `npm run build:shapes` after a change in `recorder/src/shared`.

## Carry over next

| Module | Lines | What it needs first |
| --- | --- | --- |
| `main/r2/key.js` | 19 | Nothing. No outside imports |
| `main/edl.js` | 202 | Its only import is the database. The cut list logic crosses once the browser has a store with the same shape |
| `main/production.js` | 227 | Imports the database and identity. Title choice and chapter logic cross. Note: regenerating a package clears the edited title. Build 2 keeps his edits instead and logs every change |
| `main/cloudflare/deviceAuth.js` | 36 | Uses node crypto. The browser has Web Crypto. Do not carry it over until the shared secret is replaced (see Replace) |
| `main/db/schema.sql` | | Eleven tables. sql.js already runs in a browser. The graph needs new tables first (see ADR 010) |

## Replace

| Module | Lines | Desktop way | Browser way | State |
| --- | --- | --- | --- | --- |
| `renderer/recorder/recorder.js` | 750 | MediaRecorder on a canvas, driven by the main process | `studio/src/studio.js` and `studio/src/core/capture.js`: the same canvas compositor in the page, with shapes, modes, presets, pause, mute, countdown, markers, region crop | Built. Camera and screen takes recorded and decoded in Chromium with fake devices and a stand-in screen. Not yet run on a real camera or phone |
| `main/transcription.js` | 399 | Whisper base.en in the main process | The same model in the page, through the same library | Written, not run. Needs hosting and the model download |
| `main/voice.js` | 320 | Vosk, always listening, matched by substring | Hands-free through the browser's own speech recognition (`studio/src/handsfree.js`): asks for empty fields, never open while it speaks or during a take | Built, tested with a stand-in recognizer. Needs a real microphone to check |
| `main/ffmpeg.js` | 559 | Native ffmpeg: render cuts, level sound, convert | `renderVideo` in `studio/src/media.js` plays the kept stretches into a new recording, with levelling, look and captions applied | Built and run. It works at the speed of playback. A faster path (ffmpeg compiled for the browser, or the small server) is still open |
| `main/db/sqlite.js` | 282 | sql.js saved to a file by hand | Build 2 keeps state and recordings in IndexedDB | Built for Build 2. Moving the relational schema across is ADR 011 |
| `main/db/portability.js` | 92 | Export and import of the library | `studio/src/portable.js`: one file holding the state and every recording and render | Built, with a round-trip test |
| `main/db/reconcile.js`, `main/db/migrate.js` | 127 | Scan for missing files, version steps | `migrate()` in `studio/src/core/graph.js` carries a saved state forward | Built for Build 2 state |
| `main/cloudflare/sync.js` | 260 | Upload with a shared token kept in settings | Upload from the page through a server that holds the keys and knows who he is | Not built. Needs the small server (R6) |
| `main/settings.js`, `main/identity.js`, `main/recording-files.js` | 319 | Files on disk, device id | Browser storage. Identity becomes a person, not a device | Partly. Build 2 has no sign-in |
| `main/ipc/*` | 605 | 68 command channels between windows | Plain function calls inside one page. `window.__mob` exposes them for a run without clicks | Built |
| `main/region.js` | 39 | A rectangle clamped to a display | A rectangle dragged on the live preview, kept as fractions of the shared picture (`studio/src/core/capture.js`) | Built |
| `renderer/control/*` | 3,411 | Four tabs that unlock in order | Fifteen lanes, any of them opened alone, with the guide on every screen | Built |
| `workers/src/*` | 461 | Storage, upload, share links, one shared secret, any origin allowed | A session for him, keys held on the server, a spending limit, one allowed origin | Not built. Do not put a model key or a social key behind the present worker |

## Drop

| Module | Lines | Why |
| --- | --- | --- |
| `main/main.js` | 1,439 | The Electron shell |
| `main/windows.js` | 166 | Window management |
| `renderer/bubble/*` | 221 | An always-on-top camera bubble kept out of the capture. In the page the camera is drawn into the recording and dragged on the preview. Desktop Chrome and Edge also float a window over other apps, which cannot be kept out of a whole screen capture, so it then shows controls only |
| `renderer/region-picker/*` | 113 | Picking a region across the desktop. The crop is dragged on the preview after sharing |
| `main/smoke.js`, `main/shot.js` | 292 | Replaced by `studio/scripts/smoke.cjs` |
| `main/logger.js` | 53 | Writes to disk |

## What does not cross at all

Read from the code by the technical director's seat. Each is a real loss against the desktop app until something replaces it.

- A floating camera bubble that stays out of a whole screen recording.
- Global keyboard shortcuts while another app is in front.
- Hardware video encoders.
- Vosk running natively.

## Open question for the build, not for Lance

Where the cut video gets rendered: in the page, or on the small server. In the page keeps his footage on his machine and is slow on long videos. On the server is fast and means his footage leaves the machine. His cloud ruling covers transcripts only, so rendering on a server would need his say. Until then the plan is in the page.
