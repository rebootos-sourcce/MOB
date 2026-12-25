# R2 · Speech, transcript editing and the browser media stack

Researched 24 December 2026. Numbers in brackets point to the source list. UNVERIFIED means not confirmed on a page I read.

## 1. Speech to text with word timings

### In the browser

| Model | What it is | Status and licence | Size and speed | Word timings | Rank |
|---|---|---|---|---|---|
| Whisper tiny, base, small via transformers.js | OpenAI's speech model run on the graphics card through WebGPU (the browser's modern graphics and compute interface) | Open, MIT (model licence UNVERIFIED on the pages read). transformers.js v4 shipped 9 Feb 2026 with a rewritten WebGPU runtime [1] | About 120, 210 and 590 MB downloads; about 10 to 15, 5 to 8 and 2 to 4 times faster than playback on WebGPU, per a secondary source [2] | Yes with the `_timestamped` model files, but an open bug gives wrong word times at 30 second chunk edges; the reported workaround is 29 second chunks or blanking chunk edges [3] | BUILD NOW |
| Whisper large-v3-turbo | The large, most accurate Whisper cut down for speed | Open; browser weights published by onnx-community [4] | Per-variant size UNVERIFIED; expect a download near or above 1 GB | Same caveat as above | BUILD NEXT |
| Parakeet TDT 0.6b v3 via parakeet.js | NVIDIA's fast model for 25 European languages | Model CC-BY-4.0, library MIT [5][6] | 1.24 GB encoder at half precision plus a 69 MB decoder; the 8-bit version gives wrong output on WebGPU [6]. No published browser speed figure | Yes, per word, with a confidence score per word [5] | BUILD NEXT (desktop only, because of the download) |
| Moonshine v2 tiny, small, medium | A streaming model (one that transcribes while you talk) built for small devices | Open, MIT for English models; JavaScript and WebAssembly listed as a platform [7][8] | 34, 123 and 245 million parameters; average word error 12.0, 7.8 and 6.7 percent; 50 to 258 ms response on an Apple M3 [8] | Not documented. UNVERIFIED | BUILD NOW for live captions and Virgil's listening, not for the edit transcript |

Use here: Moonshine is the live ear during capture. A slower, better pass runs after the take ends, and Parakeet's word confidence flags mumbled words.

### Paid APIs (list prices on 17 Nov 2026, batch) [9]

| Service | Price per hour of audio |
|---|---|
| Speechmatics Melia 1 | $0.12 |
| AssemblyAI Universal-2 | $0.15 |
| Google Speech-to-Text V2 dynamic batch | $0.18 |
| ElevenLabs Scribe v3 | $0.20 |
| AssemblyAI STT-3.7 | $0.21 (speaker labels add $0.02) |
| Deepgram Nova-3 | $0.258 |
| OpenAI gpt-transcribe | $0.27 |
| OpenAI gpt-4o-transcribe | $0.36 |

The table comes from one vendor's own comparison, so check each pricing page. Whether each returns per word times is UNVERIFIED. An hour of audio costs about 20 cents. BUILD NEXT, because the key must sit behind the small server.

## 2. Speakers and exact word timing

- **pyannote community-1**: an open pipeline that labels who spoke when. CC-BY-4.0, with a sign-in gate on the download. It can emit turns with no overlap, which match transcript words more easily [10]. A third party has converted it to ONNX (a portable model format): 6 MB plus 27 MB, checked on CPU and on WebGPU through Vulkan, though not stated to run in a browser [11]. Status: BUILD NEXT on the small server; FRONTIER in the browser.
- **pyannoteAI precision-2**: the paid hosted version, said to be more accurate. Price UNVERIFIED [10].
- **Forced alignment** (fitting a known transcript to the audio to get the exact start and end of every word): the standard method runs a wav2vec2 model over the audio and finds the best path with the Viterbi algorithm. easytranscriber (KBLab, 26 Feb 2026) does this on a GPU and reports 35 to 102 percent faster than WhisperX [12]. Licence UNVERIFIED. Server only. BUILD NEXT. A pasted transcript has no times at all, so this is the only way to time it.

## 3. Editing video by editing text

What shipping products do:

- **Descript** marks filler words in the transcript and offers four actions per hit: delete, delete and leave a gap, hide the word but cut the audio, or fix the text only. A setting skips any filler that cannot be cut without clipping the next word, decided by a short audio check [13]. Its retake remover keeps the last attempt and drops earlier ones; the method is not published [14].
- **Gling** proposes cuts for bad takes, silences and fillers, then lets the creator restore any of them. Free for 1 hour a month, then $10 to $100 a month. [15].

A buildable version (my design, not a sourced claim):

1. Split the transcript into sentences using pauses and punctuation.
2. Compare each sentence with the next few by shared opening words and by meaning (a small text embedding model in the browser). High overlap means a retake. Keep the last complete one, as Descript does.
3. Flag a take as bad when it ends mid sentence, has low word confidence, or restarts within two seconds.
4. Cut at the quietest point between words, never at the word time itself, and put a 10 to 20 ms audio fade on both sides.
5. Show every cut as a struck-through line the creator can restore.

All five are BUILD NOW with word overlap. A language model judging takes is BUILD NEXT.

## 4. The browser media stack

- **WebCodecs**: direct access to the browser's own video and audio coders, frame by frame, using the device's hardware.
- **Mediabunny**: an open library (MPL-2.0, version 1.66 in December 2026) that reads, writes and converts MP4, MOV, WebM, MKV, MP3, WAV and HLS on top of WebCodecs, streams files of any size, and accepts custom coders to fill gaps. Remotion is retiring its own package in favour of it [16][17][18]. BUILD NOW. This replaces the canvas playback render.
- **ffmpeg compiled to WebAssembly**: the full ffmpeg tool running as portable code. It loses hardware and processor-specific speedups [18], users report a 2 GB file ceiling and crashes on iPhone at 400 to 800 MB [19]. Last resort only.
- **Origin Private File System**: a private disk area per site. A worker can append bytes to a file as they arrive, so a two hour take never sits in memory [20]. It counts against the storage quota and is wiped when the user clears site data [20]. BUILD NOW.
- **MediaRecorder**: the simple recorder in use today. Chrome (since version 126) and Safari can write MP4, but the file is fragmented with a zero duration field, so some players cannot seek it; it needs a rewrite pass [21].

| Feature | Chrome / Edge | Safari Mac | iPhone Safari | Firefox |
|---|---|---|---|---|
| WebCodecs video | 94+ | Full from 26, partial from 16.4 | Same as Mac | 130+ desktop; Android not shipped |
| WebCodecs audio encode | Yes | 26+ | 26+ | Yes, but no AAC on any platform |
| H.264 encode | Yes | Yes | Yes | Yes, with open bugs |
| AV1 encode | Strong on desktop | Limited | Limited | UNVERIFIED |
| WebGPU | 113+; Android 12+; Linux in progress | 26 | 26 | Windows 141+, Apple silicon Mac 145+ |
| File system writable stream | 86+ | 26+ | 26+ | 111+ |
| MediaRecorder | Yes | 14.1+ | 14+ | Yes |

Sources for the table: [22][23][24][25][26][27].

## 5. Rendering faster than playback

The method: decode each kept range with WebCodecs, draw the frame to an offscreen canvas in a worker, stamp it with an exact time, encode it, and let Mediabunny write the file. Nothing waits for a clock. Pause decoding when the encoder's queue backs up [28].

One open editor measured an 8 minute 1440 by 1080 project exporting in 132 seconds, about 3.6 times playback speed, after copying untouched AAC audio straight across and passing untouched frames past the canvas [29]. Unlimited read-ahead ran out of memory on long files [29].

Can every browser make an MP4? H.264 video, yes. AAC audio, no: Firefox cannot encode it anywhere, and neither can any browser on desktop Linux [23]. Fall back to Opus audio inside MP4, or plug a WebAssembly AAC coder into Mediabunny (such a package is UNVERIFIED). AV1 on every browser: no. Offer it on desktop Chrome and Edge only.

## 6. Animated captions

The data model used by Remotion's caption tools: a list of words with start and end times, grouped into pages, where a page closes after a set duration or after a silence gap [30]. Every style is then a pure function of the current time:

- **Word highlight**: colour the word whose time span contains now.
- **Pop**: scale the active word from 80 to 100 percent over about 100 ms with a spring curve.
- **Karaoke wipe**: fill each word left to right in proportion to progress through it.
- **One word at a time**: pages of one word, centred, for short vertical clips.

Draw them on the video frame's canvas during export, so they are frame exact. BUILD NOW.

## Five highest-value moves

1. Replace the canvas playback render with WebCodecs plus Mediabunny for exact cuts at several times playback speed.
2. Stream every recording to the private file system from a worker, and rewrite MediaRecorder output into a proper seekable MP4.
3. Ship two transcript paths: Whisper base or small on WebGPU, and one paid API at about 20 cents an hour.
4. Build retake and bad take detection as reversible struck-through text, cutting at quiet points with short fades.
5. Build the caption engine on the page and word model, drawn during export.

## Three traps

1. Trusting Whisper word times as they come. The chunk edge bug is open [3]. Refine cut points against the audio, or align on the server.
2. Promising MP4 with AAC everywhere. Firefox and Linux break it [23]. Test for each codec at start-up and choose the format from what the device reports.
3. Making a 1 GB model the default. Start small and offer the large model as an opt-in on desktop.

## Sources

1. Hugging Face, Transformers.js v4, 9 Feb 2026. https://huggingface.co/blog/transformersjs-v4
2. OfflineTTS, browser speech recognition comparison, 28 Apr 2026, updated 1 Aug 2026 (secondary). https://offlinetts.com/blog/browser-speech-recognition-whisper-comparison/
3. transformers.js issue 1358, word timestamps, latest dated entry 5 Aug 2025, unresolved. https://github.com/huggingface/transformers.js/issues/1358
4. onnx-community whisper-large-v3-turbo_timestamped, undated. https://huggingface.co/onnx-community/whisper-large-v3-turbo_timestamped/tree/main
5. parakeet.js API docs, undated. https://ysdede.github.io/parakeet.js/api/
6. Parakeet TDT 0.6b v3 WebGPU weights, undated. https://huggingface.co/striimit/parakeet-tdt-0.6b-v3-webgpu
7. Moonshine repository, undated. https://github.com/usefulsensors/moonshine
8. Moonshine v2 paper, 12 Feb 2026. https://arxiv.org/html/2602.12241
9. AssemblyAI, speech to text API pricing, 18 Nov 2026 (vendor-written comparison). https://assemblyai.com/blog/speech-to-text-api-pricing
10. pyannote speaker-diarization-community-1, benchmarks dated Sep 2025. https://huggingface.co/pyannote/speaker-diarization-community-1
11. Scriba ONNX conversion of community-1, undated. https://huggingface.co/daniel-g-c/scriba-models
12. KBLab, easytranscriber, 26 Feb 2026. https://kb-labb.github.io/posts/2026-02-26-easytranscriber
13. Descript help, filler words, undated. https://help.descript.com/script-editing/filler-words
14. Descript, remove retakes, undated. https://descript.com/ai/remove-retakes
15. Gling, product and pricing page, undated. https://gling.ai/save-time
16. Mediabunny introduction, undated. https://mediabunny.dev/guide/introduction
17. Mediabunny 1.66.4 README, seen Dec 2026. https://cdn.jsdelivr.net/npm/mediabunny@1.66.4/README.md
18. Remotion, WebCodecs misconceptions, undated. https://www.remotion.dev/docs/webcodecs/misconceptions
19. ffmpeg.wasm issue 623, undated (user reports, not maintainer statements). https://github.com/ffmpegwasm/ffmpeg.wasm/issues/623
20. MDN, Origin private file system, 14 Jul 2025. https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system
21. Addpipe, duration in MP4 files from Chrome and Safari, 15 May 2026. https://blog.addpipe.com/duration-in-mp4-files-produced-by-chrome-safari/
22. caniuse, WebCodecs, seen 24 Dec 2026. https://caniuse.com/webcodecs
23. MDN, WebCodecs codec selection, 12 Aug 2026. https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API/Codec_selection
24. Mozilla bug 1746557, WebCodecs, updated 18 Dec 2026. https://bugzilla.mozilla.org/show_bug.cgi?id=1746557
25. web.dev, WebGPU in major browsers, 25 Nov 2025. https://web.dev/blog/webgpu-supported-major-browsers
26. caniuse, createWritable, seen Dec 2026. https://caniuse.com/mdn-api_filesystemfilehandle_createwritable
27. caniuse, MediaRecorder mimeType, seen Dec 2026. https://caniuse.com/mdn-api_mediarecorder_mimetype
28. Chrome for Developers, video processing with WebCodecs, 22 Jan 2025. https://developer.chrome.com/docs/web-platform/best-practices/webcodecs
29. HackerNoon, optimising export pipelines in browser editors, 14 Oct 2026. https://hackernoon.com/how-to-optimize-video-export-pipelines-in-browser-based-editors
30. Remotion, createTikTokStyleCaptions, undated. https://remotion.dev/docs/captions/create-tiktok-style-captions

Not read: https://caniuse.com/webgpu (the fetch was blocked by a permission request that timed out; WebGPU rows rest on source 25, which is 13 months old).
