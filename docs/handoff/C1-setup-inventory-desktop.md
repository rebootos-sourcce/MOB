# C1 · Setup inventory (level 1, outline)

Read from the code at commit 34c9f01. Click counts are not measured yet, so this is not level 2.

| Vertical | What must be set up before it runs | Where it lives |
|---|---|---|
| Capture | Screen and camera permission from the operating system; a source (screen, window or region); camera and microphone device; save folder | `permissions:get`, `sources:list`, `region:pick`, `settings.js` |
| Transcribe and edit | Whisper base.en model present on disk. First run downloads it (the code comment says about 150MB). A finished recording | `transcription.js`, `checkModelCached()` |
| Social prep | A transcript from the step above | `production:assemble` |
| Distribution | Cloudflare worker address and token, entered in the app or as `CLOUDFLARE_WORKER_URL` and `CLOUDFLARE_API_TOKEN` | `cf:getConfig`, `cf:setConfig`, `sync:*` |
| Voice control | Vosk library and its model. Optional Picovoice key for the wake word | `voice.js` |

Run path without clicks, as it stands: 68 command channels exist between the screens and the engine. Recording, transcription, cut list, package assembly and upload each have a start command. Nothing chains them.

Open for level 2: count the clicks per vertical in the running app, and confirm each row by running it.
