# R4 · Sound and spatial audio

Researched 24 December 2026 for MOB Recorder.

## How to read this report (evidence limit)

WebFetch was barred, and WebSearch returned page titles and links only, with no page text. So the only confirmed facts are that a product or release exists and a few dates carried in titles. Every number, price, licence name and platform behaviour a title did not state comes from my own knowledge (cutoff mid 2026) and is marked UNVERIFIED. Check each against its linked page before use.

## 1. Loudness targets

LUFS is the unit of perceived loudness defined by ITU-R BS.1770 (a filter that mimics the ear, then an average with quiet passages gated out). True peak (dBTP) is the highest level the waveform reaches between samples after oversampling.

| Platform | Normalises to | True peak to deliver | Status of the number |
|---|---|---|---|
| YouTube (long and Shorts) | about -14 LUFS, turns loud files down, does not turn quiet ones up | -1 dBTP | UNVERIFIED, community measurement, not an official spec |
| TikTok | no published figure, -14 commonly cited | -1 dBTP | UNVERIFIED |
| Instagram Reels | no published figure, -14 commonly cited | -1 dBTP | UNVERIFIED |
| LinkedIn | no published figure, no evidence it normalises | -1 dBTP | UNVERIFIED |
| Apple Podcasts | -16 LUFS guidance, about 1 LU either way | -1 dBTP | UNVERIFIED |
| Spotify podcasts | -14 LUFS | -1 to -2 dBTP | UNVERIFIED |

Use here: render one master at -14 LUFS integrated, -1 dBTP for video platforms, and a second at -16 for podcast feeds.

Measuring in the browser. BUILD NOW. BS.1770 is two biquad filters (K-weighting), 400 ms blocks, and two gates, about 150 lines of JavaScript. Run it in an OfflineAudioContext or AudioWorklet. Packages confirmed by title: `loudness-worklet`, `@domchristie/needles`, `lufs.js` (licences UNVERIFIED). True peak needs 4x oversampling before taking the maximum. A look-ahead limiter must follow the gain stage. The built-in DynamicsCompressorNode is not a true-peak limiter.

## 2. Speech clean-up

| Tool | What it is | Status and licence | Runs where | Cost |
|---|---|---|---|---|
| RNNoise 0.2 | small recurrent network that removes steady and moving noise at 48 kHz | open, BSD (UNVERIFIED), 0.2 release confirmed by title | browser via WASM (`@jitsi/rnnoise-wasm` 0.2.0 confirmed) | free |
| DeepFilterNet3 | stronger full-band noise remover, light enough for real time on a CPU | open, MIT or Apache-2.0 (UNVERIFIED) | browser via WASM or ONNX (npm `deepfilternet3-noise-filter` 1.3.0 and ONNX exports confirmed by title) | free |
| Resemble Enhance | denoiser plus a generative stage that rebuilds a damaged voice | open, MIT (UNVERIFIED) | small server with GPU | free plus compute |
| ClearerVoice-Studio | Alibaba toolkit for enhancement, separation and bandwidth extension | open, Apache-2.0 (UNVERIFIED) | small server | free plus compute |
| Adobe Enhance Speech v2 | generative re-synthesis that removes noise and room echo | shipping, v2 confirmed by title, plan changes confirmed by an Adobe FAQ title | Adobe web app and Premiere only, no public API (UNVERIFIED) | free tier with limits, Premium about 10 USD a month (UNVERIFIED) |
| Auphonic | hosted leveller, denoiser, loudness and cut tool with an API | shipping | paid API | free hours each month, then credits (UNVERIFIED) |

De-reverb (removing room echo) is the hard one. Noise removers leave the room in. Only generative models take it out, and they can change words or timbre, so keep a blend control. De-essing (taming harsh "s" sounds) needs no model: a band-limited compressor around 5 to 9 kHz in an AudioWorklet. BUILD NOW.

Use here: DeepFilterNet3 in a worker at render time is BUILD NOW. Server-side Resemble Enhance or an Auphonic call is BUILD NEXT. Adobe has no API to automate, so it is a manual escape hatch.

## 3. Automatic mixing

- Ducking (lowering music whenever speech is present). BUILD NOW. Drive it from the transcript word timings Build 2 already has, not from an audio detector: drop music 12 to 15 dB about 150 ms before speech, release over 400 to 800 ms.
- Levelling between speakers. BUILD NOW for one voice: measure short-term loudness per phrase and ride gain toward the target, limited to about 6 dB of movement so breaths are not pumped up. Several voices on one track need diarisation (labelling who spoke when), BUILD NEXT on a server.
- Room tone fill (a bed of the room's own quiet noise under every cut). BUILD NOW. Take the longest clean silence the silence detector already found, loop it with crossfaded ends, lay it under the whole timeline at its natural level, and put a 5 to 20 ms equal-power crossfade on every edit. This stops clicks and the air dropping out between cuts.

## 4. Spatial audio

What platforms take from an ordinary upload:

| Platform | Accepts | Plays back spatially | Confidence |
|---|---|---|---|
| YouTube 360 and VR | first-order ambisonics (a four-channel full-sphere recording) with optional head-locked stereo | yes, head-tracked, on 360 and VR videos only | help page confirmed by title, details UNVERIFIED |
| YouTube ordinary video | 5.1, and Eclipsa Audio (Google and Samsung's brand for IAMF, the open royalty-free immersive format) | Eclipsa on supporting TVs, soundbars and some Android and Chrome builds, stereo elsewhere | Eclipsa launch Jan 2025 and open DAW plugin June 2025 confirmed by title, device list and upload path UNVERIFIED |
| Apple | iPhone spatial capture and the ASAF and APAC formats from WWDC 2025 | inside Apple's own apps and Vision Pro | sessions confirmed by title, nothing shows it survives a social upload, UNVERIFIED |
| Instagram, TikTok, LinkedIn | stereo | no, transcoded to stereo AAC | UNVERIFIED |

In the browser. BUILD NOW: PannerNode with `panningModel = "HRTF"` (a head-related transfer function is a filter pair that imitates how each ear hears a direction) gives binaural placement and works in OfflineAudioContext. The built-in HRTF is fixed. A chosen one needs ConvolverNode. Ambisonic decoding to binaural exists in Omnitone, Resonance Audio and JSAmbisonics, all old and lightly maintained (UNVERIFIED). MediaRecorder cannot write IAMF or ambisonic metadata, so a true spatial deliverable needs a server mux (ffmpeg IAMF support UNVERIFIED).

Honest guidance. A talking head is one voice in front of the viewer. Binaural filtering colours that voice and partly cancels on a phone speaker, where most views happen. Screen recordings gain nothing. It helps in three cases: a sound-designed intro for headphone listeners, ambience widened behind a centred dry voice, and real 360 or VR video. Rule: voice stays mono-centred and dry, only music and effects go wide, and every mix must pass a mono fold-down check. An Eclipsa or ambisonic master for YouTube is FRONTIER.

## 5. Generated music and sound effects

| Product | Status | Commercial terms | Where |
|---|---|---|---|
| Suno | shipping, settled and licensed with Warner, later deal with BMG, ownership terms changed afterwards with download caps and watermarks reported (all confirmed by title) | paid plans grant commercial use, exact post-deal wording UNVERIFIED | paid web, API UNVERIFIED |
| Udio | shipping, Warner licence confirmed by title | moved toward a closed platform with restricted downloads (UNVERIFIED) | paid web |
| ElevenLabs Music (v2) and Sound Effects | shipping, model-specific terms pages confirmed by title | pitched as cleared for commercial use on paid plans, with carve-outs in the terms (UNVERIFIED) | paid API |
| Stable Audio (3) and Stable Audio Open | shipping, new models with six-minute tracks confirmed by title | Open model under Stability's community licence, free below a revenue cap (UNVERIFIED), trained on licensed and Creative Commons audio (UNVERIFIED) | Open runs on a small GPU server |

Standing risks: purely generated music may not be protectable by copyright in the US, and Content ID can still flag it. Safer: YouTube Audio Library or a subscription library (Epidemic Sound, Artlist). Generated sound effects carry much less risk than songs. BUILD NEXT: ElevenLabs Sound Effects for stings. Music stays a licensed library by default.

## 6. Voice

- Word fix (re-synthesising one flubbed word in the creator's own voice). Shipping in Descript (Overdub on all plans confirmed by title) and through ElevenLabs cloning. Open options: Chatterbox from Resemble (MIT, UNVERIFIED). F5-TTS and XTTS weights are non-commercial (UNVERIFIED), so avoid them. BUILD NEXT.
- Dubbing. YouTube's own auto-dubbing, ElevenLabs Dubbing and HeyGen (with lip sync) all ship. Per-minute pricing UNVERIFIED. FRONTIER: every language needs a native check.
- Consent and disclosure. Clone only the owner's voice, from a recorded consent statement, stored with the project. The EU AI Act transparency duties, including labelling of deepfakes, took effect 2 August 2026 (confirmed by three law-firm titles). YouTube requires disclosure of realistic altered or synthetic content and, per one title, now labels AI video automatically. Whether a small fix in your own voice needs the flag is UNVERIFIED, so default to on. TikTok and Meta labelling, Tennessee's ELVIS Act and the federal NO FAKES bill: status UNVERIFIED.

## Ranking

| Tier | Items |
|---|---|
| BUILD NOW | BS.1770 meter with true peak and look-ahead limiter; DeepFilterNet3 or RNNoise in WASM; de-esser worklet; transcript-driven ducking; room tone bed with crossfades; single-speaker levelling; HRTF widening of music and effects only |
| BUILD NEXT | server enhancement with de-reverb (Resemble Enhance or Auphonic); diarised multi-speaker levelling; generated sound effects; word-fix voice patch with consent record and disclosure flag |
| FRONTIER | Eclipsa or IAMF masters for YouTube; multi-language dubbing with lip sync; generated music beds; Apple spatial capture passthrough |

## Five highest-value moves

1. Replace "automatic loudness" with a real BS.1770 meter, true-peak limiter and per-platform presets, and show the measured number.
2. Room tone bed plus crossfades on every cut.
3. DeepFilterNet3 denoise in a worker, with a strength slider and an A/B button.
4. Ducking driven by transcript timings.
5. Voice patch for flubbed words, own voice only, with consent on file and disclosure defaulted on.

## Three traps

1. Spatial effects on the voice. They colour speech and collapse on phone speakers.
2. Generated music treated as cleared. Terms shifted after the label deals and can shift again.
3. Full-strength generative enhancement or cloning with no review. These models can change what was said. Keep the original.

## Sources (all found 24 Dec 2026 by search, titles only, page dates not shown unless stated)

Loudness
- https://www.forasoft.com/learn/audio-for-video/articles-audio/lufs-targets-per-platform-2026
- https://www.izotope.com/en/learn/mastering-for-streaming-platforms
- https://podnews.net/article/lufs-lkfs-for-podcasters
- https://auphonic.com/blog/2019/06/12/the-new-loudness-target-war/ (12 Jun 2019)
- https://socket.dev/npm/package/loudness-worklet
- https://github.com/domchristie/needles
- https://www.github.com/dodds-cc/lufs.js

Speech clean-up
- https://gitlab.xiph.org/xiph/rnnoise/-/tags
- https://npmjs.com/package/%40jitsi%2Frnnoise-wasm
- https://w3.org/2020/06/machine-learning-workshop/talks/rnnoise_neural_speech_enhancement_and_the_browser.html (2020)
- https://arxiv.org/pdf/2305.08227 (DeepFilterNet paper, May 2023)
- https://cdn.jsdelivr.net/npm/deepfilternet3-noise-filter@1.3.0/README.md
- https://huggingface.co/aufklarer/DeepFilterNet3-ONNX/blob/main/README.md
- https://www.resemble.ai/resources/introducing-resemble-enhance
- https://podcast.adobe.com/en/plans
- https://helpx.adobe.com/il_en/podcast/adobe-podcast-premium-plan-change-faq.html
- https://community.adobe.com/questions-514/enhance-speech-v2-is-here-1498584

Spatial
- https://support.google.com/youtube/answer/6395969
- https://opensource.googleblog.com/2025/01/introducing-eclipsa-audio-immersive-audio-for-everyone.html (Jan 2025)
- https://opensource.googleblog.com/2025/06/introducing-open-source-daw-plugin-for-eclipsa-audio.html (Jun 2025)
- https://eclipsaaudio.com/
- https://developer.apple.com/videos/play/wwdc2025/251/ (WWDC 2025)
- https://developer.apple.com/documentation/avfoundation/capturing-spatial-audio-in-your-ios-app.md
- https://github.com/GoogleChrome/omnitone
- https://github.com/polarch/JSAmbisonics
- https://developers.googleblog.com/en/bringing-real-time-spatial-audio-to-the-web-with-songbird/

Music and effects
- https://www.musicbusinessworldwide.com/warner-music-group-settles-with-suno/
- https://musicbusinessworldwide.com/5-things-to-know-about-sunos-bmg-licensing-deal-download-caps-watermarks-and-more
- https://www.musicinafrica.net/magazine/suno-adjusts-ai-music-ownership-terms-after-warner-music-partnership
- https://decrypt.co/349360/warner-music-moves-from-litigation-to-licensing-with-udio
- https://decrypt.co/369237/elevenlabs-stability-ai-new-music-models
- https://elevenlabs.io/eleven-music-model-specific-terms
- https://elevenlabs.io/sound-effects-terms
- https://stability.ai/explainers/stable-audio-vs-competitors-licensing-export-rights-and-self-hosting-compared

Voice and rules
- https://www.descript.com/blog/article/overdub-on-all-plans
- https://www.descript.com/tools/video-dubbing-tool
- https://www.resemble.ai/learn/models/chatterbox-turbo
- https://localaimaster.com/blog/xtts-coqui-commercial-license
- https://support.google.com/youtube/answer/14328491
- https://thenextweb.com/news/youtube-will-now-automatically-label-ai-generated-videos-whether-creators-disclose-them-or-not
- https://www.cooley.com/news/insight/2026/2026-08-03-eu-ai-act-transparency-obligations-take-effect-2-august-2026 (3 Aug 2026)
- https://www.traverssmith.com/knowledge/knowledge-container/is-it-a-bot-eu-ai-act-transparency-rules-take-effect-2-august-2026/
- https://artificialintelligenceact.eu/transparency-rules-article-50/
