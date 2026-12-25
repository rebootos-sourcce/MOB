# MOB Recorder, browser build (Build 2)

One page. No install. Virgil guides a piece from intention to an approved review.

## Open it

```
cd studio
node scripts/serve.mjs
```

Then open http://localhost:4173 in Chrome, Edge or Safari. Camera, microphone and screen capture work on localhost and on any https address. They do not work when the file is opened straight from disk.

## What is real

- **Capture.** Camera with microphone, or screen with microphone, recorded in the browser and kept on this machine. Or bring in a recording you already have.
- **Transcript work.** Paste the words or a caption file. Filler words and long pauses are marked, captions are formed and shown on playback, chapters are found. These are the desktop recorder's own tested routines, carried over unchanged.
- **Clips and shorts.** Suggested by pace and word mix. Each one plays in place.
- **Package.** Two titles, a description, tags from your own words, and text shaped for YouTube, TikTok and LinkedIn.
- **Images.** Four real frames from the recording.
- **Schedule.** A date for every item a piece sends out.
- **Review queue.** Pieces arrive when they are ready. Approve one piece at a time, or send it back.
- **Sending a piece back.** To any earlier lane, with a note. Later work is kept and marked out of date until redone. Only you can do it.
- **Release.** Tell Virgil in your own words that a lane can run without you. It says back what it heard and waits for yes. Take it back the same way.
- **Library.** Campaigns, pieces, every asset, every rule, and every change you made to something Virgil wrote.
- **Voice.** Push to talk, one sentence at a time, and Virgil can speak its lines. Never listening during a take.

## What is not connected, and is not faked

- **The AI model.** Virgil follows fixed rules. Ideas, suggestions that serve your intention, replies in your voice and generated images all wait on it.
- **Posting.** Nothing is sent anywhere. Publish lets you download the package.
- **Comments and results.** None are read. None are invented.
- **Rendering the cut video and levelling the sound.** The edit produces a cut list only.
- **Transcribing on this machine.** Written, with the same model the desktop app uses. Not yet run.

## Check it

```
npm test                 # 25 tests: the graph rules, and the routines against the desktop originals
xvfb-run -a ../recorder/node_modules/.bin/electron --no-sandbox scripts/smoke.cjs 5
```

The second line runs the real page in Chromium with a fake camera. It walks one piece from intention to approval, sends it back once, reloads, and prints what it measured. It needs `npm ci` in `recorder/` first.

## Layout

| File | Job |
| --- | --- |
| `index.html` | The page and its wireframe styles. No art direction yet |
| `src/app.js` | Screens, Virgil's panel, commands |
| `src/core/graph.js` | The rules: lanes, the queue, sending back, release. See `docs/adr/010-the-graph.md` |
| `src/core/intel.js` | Generated from `recorder/src/main/intelligence`. Do not edit by hand |
| `src/media.js` | Capture, frames, transcript, cuts, clips, package |
| `src/store.js` | Storage in the browser |
