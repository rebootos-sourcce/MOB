# MOB Recorder, browser build (Build 2)

One page. No install. Virgil guides a piece from intention to an approved review.

## Open it

```
cd studio
node scripts/serve.mjs
```

Then open http://localhost:4173 in Chrome, Edge or Safari. Camera, microphone and screen capture work on localhost and on any https address. They do not work when the file is opened straight from disk.

## What is real

- **Capture.** Screen and camera, screen only, camera only or audio only, drawn on one canvas so what you see is what is recorded. The desktop recorder's seven camera shapes, ring, mirror, flip, quarter turns, drag and resize. 720p, 1080p or native, 30 or 60 frames, High, Balanced or Small, and only the file formats this browser can write. Pause, mute, countdown, chapter and retake marks, region crop, Ctrl or Cmd with Shift and R, P, M or H. Screen modes need a computer: phones cannot share a screen to a web page.
- **Phone as camera over Wi-Fi.** "Use phone" gives a short code. The phone opens the same site, you compare four digits and press Allow, and its picture goes straight to the computer. No relay, so a network that blocks device to device will not connect.
- **Automatic balancing.** The sound is measured and levelled toward a steady speaking level, with a limiter so nothing clips. The picture's brightness, contrast and warmth are set from frames across the take. The dials stay as the hand override.
- **Rendering.** One press makes the finished file: cuts applied, sound levelled, look baked in, captions drawn on. Shorts render upright, 9 by 16, with a frame you can slide left or right.
- **Library file.** The whole library, recordings and renders included, saves as one file and comes back from one file.
- **Transcript work.** Paste the words or a caption file. Filler words and long pauses are marked, captions are formed and shown on playback, chapters are found. These are the desktop recorder's own tested routines, carried over unchanged.
- **Clips and shorts.** Suggested by pace and word mix. Each one plays in place.
- **Package.** Two titles, a description, tags from your own words, and text shaped for YouTube, TikTok and LinkedIn.
- **Images.** Four real frames from the recording.
- **Schedule.** A date for every item a piece sends out.
- **Review queue.** Pieces arrive when they are ready. Approve one piece at a time, or send it back.
- **Sending a piece back.** To any earlier lane, with a note. Later work is kept and marked out of date until redone. Only you can do it.
- **Release.** Tell Virgil in your own words that a lane can run without you. It says back what it heard and waits for yes. Take it back the same way.
- **Library.** Campaigns, pieces, every asset, every rule, and every change you made to something Virgil wrote.
- **Voice.** One tap for hands-free: Virgil asks for the next empty field, writes your answer and reads it back. The browser's own speech, which in some browsers sends audio to their maker. Never listening during a take or while it speaks.

## What is not connected, and is not faked

- **The AI model.** Virgil follows fixed rules. Ideas, suggestions that serve your intention, replies in your voice and generated images all wait on it.
- **Posting.** Nothing is sent anywhere. Publish lets you download the package.
- **Comments and results.** None are read. None are invented.
- **Fast rendering.** Rendering runs at the speed of playback. A 10 minute cut takes about 10 minutes.
- **Named looks chosen by voice.** The automatic balance and three dials only.
- **Transcribing on this machine.** Written, with the same model the desktop app uses. Not yet run.

## Check it

```
npm test                 # the graph rules, desktop routines and shapes, capture maths, pairing rules, voice rules
xvfb-run -a ../recorder/node_modules/.bin/electron --no-sandbox scripts/smoke.cjs 5
```

The second line runs the real page in Chromium with a fake camera. It walks one piece from intention to approval, sends it back once, reloads, and prints what it measured. It needs `npm ci` in `recorder/` first.

## Layout

| File | Job |
| --- | --- |
| `index.html`, `styles.css` | The page and its look (`docs/mob-design-direction.md`) |
| `src/app.js` | Screens, Virgil's panel, commands |
| `src/core/graph.js` | The rules: lanes, the queue, sending back, release. See `docs/adr/010-the-graph.md` |
| `src/core/intel.js` | Generated from `recorder/src/main/intelligence`. Do not edit by hand |
| `src/media.js` | Frames, transcript, cuts, clips, package, rendering |
| `src/studio.js`, `src/capture-ui.js` | Devices, the live canvas, the take, and their controls |
| `src/core/capture.js`, `phases.js`, `voice.js` | Capture maths, the four phases, voice parsing |
| `src/core/shapes.js` | Generated from `recorder/src/shared`. Do not edit by hand |
| `src/handsfree.js` | Listening and speaking |
| `src/link.js`, `src/phone.js`, `server/pair.js` | Phone over Wi-Fi: both ends and the pairing rules |
| `scripts/build-worker.mjs` | Packs the site and pairing endpoints into one Cloudflare Worker |
| `src/store.js` | Storage in the browser |
| `src/portable.js` | The whole library as one file, out and back |
