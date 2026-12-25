# R4 · Sound and spatial audio

Research date: 24 to 25 December 2026. Lane: loudness, speech clean-up, automatic mixing, spatial audio, generated music and effects, voice.

How to read this: every item carries a status, where it runs, cost, and a source number from the list at the end. UNVERIFIED means the page could not be opened or the fact came from a secondary source or from memory. Page fetching was cut off partway through this pass, so the UNVERIFIED list is longer than it should be. Recheck those items before building on them.

## 1. Loudness

LUFS is a loudness unit that matches how loud a whole programme sounds to a person, not its peak level. True peak (dBTP) is the highest level the waveform reaches between samples after conversion to analogue.

| Platform | What it does | Deliver at | Peak ceiling | Evidence |
|---|---|---|---|---|
| YouTube | Turns loud uploads down to roughly -14 LUFS, never turns quiet ones up. Viewers also get Stable Volume (evens out loud and quiet parts) and Voice Boost (lifts speech). Creators can switch YouTube's audio enhancement off per channel | -14 LUFS | -1 dBTP | YouTube publishes no number. Figure is measured by third parties [1][2] |
| TikTok | No published target. Behaviour adapts to context | -14 LUFS | -1 dBTP | Secondary source only [1] |
| Instagram, Facebook | No published number. Meta stores the original and the player applies loudness and dynamic range from metadata inside the xHE-AAC audio codec, chosen by listening context | -14 LUFS | -1 dBTP | Meta engineering post, April 2023 [3] |
| LinkedIn | Nothing found | -14 LUFS as a safe default | -1 dBTP | UNVERIFIED |
| Apple Podcasts | Recommends about -16, within 1 dB either way, measured to BS.1770-5 | -16 LUFS | -1 dBTP | First party [4] |
| Spotify | -14 default, turns up and down, asks for -2 dBTP on masters louder than -14 | -14 LUFS | -1 to -2 dBTP | Secondary [1] |

Rule for MOB: one master at -14 LUFS and -1 dBTP for all video platforms, a second render at -16 for podcast feeds. Because YouTube does not lift quiet uploads, a quiet file stays quiet. Hitting the target is our job.

Measuring in the browser (BUILD NOW):

| Tool | What it is | Status | Source |
|---|---|---|---|
| loudness-worklet 2.1.0 | An AudioWorklet (audio code running off the main thread) that reports momentary, short-term and integrated loudness, loudness range and true peak, live or offline through OfflineAudioContext. Claims BS.1770-5 and passes on the EBU test signals; those claims are the author's own | Open, MIT, free. Updated October 2026 | [5] |
| bravoh-loudness 0.1.0 | Plain TypeScript meter for BS.1770-4 with the same measurements, fed raw samples | Open, MIT, free. No date shown | [6] |

Method: decode the mix, measure integrated loudness, apply one gain to land on target, run a true peak limiter, measure again, and store both readings in the render report.

## 2. Speech clean-up

| Option | What it is | Status and licence | Runs where | Cost | Source |
|---|---|---|---|---|---|
| Browser noiseSuppression | A capture setting that asks the browser to filter noise at the microphone | Shipping, behaviour varies by browser | Browser | Free | [7] |
| RNNoise 0.2 | Small neural noise filter, about 10 ms delay. Good on fans and hum, weak on other voices, clatter and echoey rooms | Open, BSD | Browser via WebAssembly, or server | Free | [7] |
| DeepFilterNet3 | Full-band (48 kHz) neural noise filter, the best open quality per the survey. Last upstream release August 2023, so we own maintenance | Open, MIT or Apache 2.0 | Browser: npm package deepfilternet3-noise-filter 1.3.0 runs it as WebAssembly in an AudioWorklet, needs Chrome 91, Firefox 89 or Safari 16.4 | Free | [7][8] |
| DPDFNet | December 2025 successor from Ceva with 8, 16 and 48 kHz models of 2.3 to 3.6 million parameters, in ONNX and TFLite form. Noise only, no echo removal stated | Open, Apache 2.0. Quality gains are the vendor's own figures | CPU server today. Browser use through ONNX Runtime Web is plausible but UNVERIFIED | Free | [9] |
| ElevenLabs Voice Isolator | Cloud service that strips everything except the voice | Shipping API | Paid API | $0.12 per minute | [10] |
| Krisp | Commercial noise filter with browser and server kits and a cloud API | Shipping | Browser kit by contract, or API | API $0.18 per audio hour | [7] |
| Auphonic | Cloud post-production: noise and room echo reduction with separate strength controls, de-esser (tames harsh S sounds), leveller, speaker levelling, ducking, loudness and true peak targets | Shipping, API on every tier | Paid API | Free 2 hours a month with their jingle added. Paid hour prices UNVERIFIED | [11][12] |
| Adobe Enhance Speech v2 | Cloud tool that rebuilds a studio-like voice | Shipping web app only. Sold inside the Firefly Pro plan since 30 August 2026. 4 hours a day, 1 GB files, bulk upload. No public API found | Manual upload | Price UNVERIFIED | [13][14] |

Not opened this pass, all UNVERIFIED: Resemble Enhance, ClearerVoice-Studio, ai-coustics, Cleanvoice.

Trap inside this section: generative enhancers rebuild speech rather than filter it. They can change a word or flatten a voice. Always keep the raw track, offer a strength control, and let the review queue A/B the result.

De-essing needs no model. Detect energy between about 5 and 9 kHz and compress only that band. That is a BiquadFilter plus a gain curve in Web Audio. BUILD NOW.

## 3. Automatic mixing

All three are plain signal processing and run in the browser today. BUILD NOW.

- Ducking (lowering music while someone speaks). Drive it from the transcript's word timings, not from a live level detector. Drop music 9 to 12 dB about 200 ms before the first word, release over 400 to 600 ms after the last. Knowing the words in advance is what makes it sound hand-mixed.
- Speaker levelling. Measure short-term loudness per speaker turn, apply a slow gain toward the target, cap the boost so noise is not dragged up, then one gentle compressor. Auphonic's leveller is the reference to compare against [12].
- Room tone fill (the quiet hiss of the room laid under edits). Find the longest silences with the existing silence detector, build a looped bed from them, lay it under every cut, and crossfade each cut 10 to 30 ms at a zero crossing. This removes clicks and the dead-air drop between kept ranges.

## 4. Spatial audio

| Platform | What ordinary uploads really get | Source |
|---|---|---|
| YouTube 360 and VR | First-order ambisonics (four channels describing a full sphere of sound), optionally plus a head-locked stereo pair, 48 kHz, with spatial metadata. The help page covers 360 and VR only | [15] |
| YouTube, normal videos | Eclipsa Audio, the Google and Samsung brand for IAMF (an open, royalty-free immersive format). Upload opened in 2025 and a January 2026 conference session lists upload and streaming as launched. Playback confirmed on Samsung 2025 TVs and soundbars. Free tools: iamf-tools with ffmpeg, a Pro Tools plugin. Chrome and Android playback was promised for 2025; current state UNVERIFIED | [16][17][18] |
| YouTube, Dolby Atmos | Not accepted; multichannel is folded down to stereo (mid-2025 report) | [19] |
| Apple | Apple Spatial Audio Format with the APAC codec, announced June 2025, aimed at Vision Pro and Apple's own apps. No path into social uploads found | [20] |
| TikTok, Instagram, LinkedIn | No spatial upload path found. Treat as stereo, often heard in mono on a phone speaker | UNVERIFIED |

In the browser: the Web Audio PannerNode has an HRTF mode (a filter pair that mimics how the head and ears shape sound from a direction), which gives headphone 3D with no library. From memory, MDN page blocked: UNVERIFIED. Omnitone decodes first-order ambisonics to binaural under Apache 2.0, but the visible last commit is December 2016 [21]. JSAmbisonics and Resonance Audio exist; upkeep UNVERIFIED.

Honest guidance. For one person talking to camera or narrating a screen, spatial audio is a gimmick. The voice belongs dead centre, most plays are on phone speakers, and binaural processing colours the voice and can cancel in mono. Where it earns its place: music beds and ambience given gentle width, sound effects placed to match on-screen motion, a two-person conversation with each voice a few degrees off centre, and 360 video. Policy for MOB: voice stays mono and centred, width goes on music and effects only, and every mix passes a mono fold-down check before publish.

## 5. Generated music and sound effects

| Product | What it is | Commercial terms | Cost | Source |
|---|---|---|---|---|
| Stable Audio 3 (Small, Small SFX, Medium) | Open-weight instrumental music and effects models, up to 6 min 20 s, no vocals. Trained on licensed and Creative Commons audio per Stability | Free to self-host and use commercially under $1M yearly revenue; no media-type limits stated. Enterprise licence above that adds indemnity | Free self-hosted; hosted app $12 to $199 a month | [22] |
| Eleven Music | Cloud music model with vocals, licensed through opt-in deals | Online commercial use on paid tiers. Film, TV, radio and large games need the top enterprise tier. Free tier needs attribution. Platform AI disclosure rules must be followed. Terms dated 9 October 2026 | $0.15 per minute | [10][23] |
| ElevenLabs Sound Effects | Text to sound effect | Shipping API | $0.12 per minute | [10] |
| Suno | Cloud song generator | Since 3 September 2026 a paid user must spend a download on a song before releasing it; 20 a month on Pro, 60 on Premier. Free tier has no commercial rights. Warner and BMG licensed. UMG and Sony still suing. A Munich court ruled against Suno on 31 July 2026, not final. All current models due to be retired for new licensed ones | From $8 a month | [22][24] |
| Udio | Cloud song generator | Downloads off since October 2025, per a competitor's page | n/a | [22] UNVERIFIED |

Safer path: a small licensed stock library as the default, Stable Audio 3 self-hosted for beds and effects, Eleven Music when vocals are wanted. YouTube requires disclosure for realistic AI music that is the main focus of a video [25].

## 6. Voice

- Fixing a flubbed word. Clone the owner's own voice, generate the corrected word or phrase, match loudness and room tone, crossfade it in. ElevenLabs instant cloning needs under two minutes of audio; professional cloning wants about 30 minutes and a Creator plan or higher; both run a voice check to confirm the speaker is present [26]. Speech generation runs about $0.08 per thousand characters [10].
- Dubbing. YouTube's automatic dubbing is on by default for eligible channels, free, with a publish-manually switch for review; expressive speech in marked languages; lip sync experimental for select channels; videos are marked auto-dubbed [27]. ElevenLabs dubbing: $0.33 per minute with watermark, $0.50 without, $2.20 for the newer version [10].
- Disclosure by platform. YouTube: cloning your own voice for voice-overs or dubs and audio repair need no disclosure; making a real person appear to say something they did not does; repeat non-disclosure risks removal or loss of monetisation [25]. TikTok: realistic AI audio, real-person voice clones and changed speech need the label; generic text-to-speech does not [28]. Instagram: unlabelled realistic AI content loses recommendation reach as of December 2026; the report does not address audio [29].
- Law. EU AI Act transparency duties applied from 2 August 2026: makers of generators must mark output in a machine-readable way, and people who publish realistic deepfakes must say so; fines reach 15 million euros or 3 percent of turnover [30]. US: the NO FAKES Act cleared the Senate Judiciary Committee on 22 June 2026 and is not law; it would set damages of $5,000 to $25,000 per unauthorised replica. Tennessee's ELVIS Act and laws in other states already apply [31]. Not legal advice.

Rule for MOB: clone the owner's voice only. For any guest, block cloning until a signed consent record is stored with the project. Log every synthetic word in the edit decision list so disclosure at publish is automatic.

## Ranking

BUILD NOW
1. BS.1770 meter and two-pass normalise to -14 and -16 with a true peak limiter.
2. Transcript-driven ducking, speaker levelling, room tone fill with crossfades.
3. DeepFilterNet3 in WebAssembly as a post-capture clean-up pass, RNNoise as the low-power fallback.
4. De-esser and mono fold-down check.
5. Disclosure ledger for synthetic audio.

BUILD NEXT
1. Small server running DPDFNet or DeepFilterNet for long files.
2. Auphonic or ElevenLabs Voice Isolator as the "rescue a bad room" button.
3. Own-voice word repair through a cloning API.
4. Stable Audio 3 self-hosted for beds and effects.
5. Dub review flow on top of YouTube automatic dubbing.

FRONTIER
1. Eclipsa Audio (IAMF) export for YouTube.
2. Binaural placement of effects tied to on-screen motion.
3. Lip-synced dubs.
4. Fully generated scores with vocals.
5. Apple's spatial format.

## Five highest-value moves

1. Make loudness provable: measure, correct, measure again, print the numbers on every render.
2. Use word timings to drive ducking and room tone. This is the cheapest path to a hand-mixed sound.
3. Ship in-browser DeepFilterNet3 with a strength dial and a raw-versus-clean A/B.
4. Own-voice word repair with a consent gate and an automatic disclosure log.
5. A licensed-first music policy: stock library, then Stable Audio 3, then Eleven Music.

## Three traps

1. Spatialising the voice. It sounds wrong in mono and adds nothing to a talking head.
2. Building on Suno or Udio output. Terms changed twice in a year and litigation is live.
3. Trusting generative speech enhancement blind. It can alter words. Keep the original and keep a human check.

## Sources

Date in brackets is the date shown on the page, or "no date" with the date seen.

1. Fora Soft, LUFS targets per platform 2026 (5 June 2026, updated November 2026). https://www.forasoft.com/learn/audio-for-video/articles-audio/lufs-targets-per-platform-2026
2. YouTube Help, Video and audio quality enhancements (no date, seen 24 Dec 2026). https://support.google.com/youtube/answer/16619284
3. Meta Engineering, xHE-AAC at Meta (11 April 2023). https://engineering.fb.com/2023/04/11/video-engineering/high-quality-audio-xhe-aac-codec-meta/
4. Apple Podcasts for Creators, Audio requirements (no date, seen 24 Dec 2026). https://podcasters.apple.com/support/audio-requirements
5. loudness-worklet on npm, via Socket (package updated 1 Oct 2026). https://socket.dev/npm/package/loudness-worklet
6. bravoh-loudness README (no date, seen 24 Dec 2026). https://cdn.jsdelivr.net/npm/bravoh-loudness@0.1.0/README.md
7. Fora Soft, Real-time noise suppression (4 June 2026, updated November 2026). https://www.forasoft.com/learn/ai-for-video-engineering/articles-ai/real-time-noise-suppression-krisp-rnnoise-deepfilternet
8. deepfilternet3-noise-filter 1.3.0 README (no date, seen 24 Dec 2026). https://cdn.jsdelivr.net/npm/deepfilternet3-noise-filter@1.3.0/README.md
9. Ceva-IP DPDFNet model card (paper 18 Dec 2025). https://huggingface.co/Ceva-IP/DPDFNet
10. ElevenLabs API pricing (no date, seen 24 Dec 2026). https://elevenlabs.io/pricing/api
11. Auphonic pricing (no date, seen 24 Dec 2026). https://auphonic.com/pricing
12. Auphonic features (no date, seen 24 Dec 2026). https://auphonic.com/features
13. Adobe Podcast plans (no date, seen 24 Dec 2026). https://podcast.adobe.com/en/plans
14. Adobe, Podcast Premium plan change FAQ (change dated 30 Aug 2026). https://helpx.adobe.com/il_en/podcast/adobe-podcast-premium-plan-change-faq.html
15. YouTube Help, Spatial audio in 360 and VR videos (no date, seen 24 Dec 2026). https://support.google.com/youtube/answer/6395969
16. Google Open Source Blog, Introducing Eclipsa Audio (15 Jan 2025). https://opensource.googleblog.com/2025/01/introducing-eclipsa-audio-immersive-audio-for-everyone.html
17. Google Open Source Blog, DAW plugin for Eclipsa Audio (12 June 2025). https://opensource.googleblog.com/2025/06/introducing-open-source-daw-plugin-for-eclipsa-audio.html
18. Silicon Valley Video Summit, AES Eclipsa Audio session (27 Jan 2026). https://2026.siliconvalley.video/sessions/aes-eclipsa-audio-format-for-streaming-and-sound-design/
19. Maestro Billy, Deploying Dolby Atmos when YouTube won't play ball (4 Aug 2025). https://maestrobilly.substack.com/p/deploying-dolby-atmos-when-youtube
20. TechRadar, Apple's new spatial audio format (20 June 2025). https://www.techradar.com/audio/apple-quietly-just-unveiled-a-new-spatial-audio-format-that-expands-on-dolby-atmos-and-that-rivals-google-and-samsungs-eclipsa-audio
21. GoogleChrome/omnitone (last visible commit 6 Dec 2016). https://github.com/GoogleChrome/omnitone
22. Stability AI, Stable Audio vs competitors (updated 9 Sept 2026; vendor comparing itself to rivals). https://stability.ai/explainers/stable-audio-vs-competitors-licensing-export-rights-and-self-hosting-compared
23. ElevenLabs, Eleven Music model specific terms (9 Oct 2026). https://elevenlabs.io/eleven-music-model-specific-terms
24. Music Business Worldwide, Suno's BMG deal, download caps, watermarks (17 Aug 2026). https://musicbusinessworldwide.com/5-things-to-know-about-sunos-bmg-licensing-deal-download-caps-watermarks-and-more
25. YouTube Help, Disclosing use of altered or synthetic content (no date, seen 24 Dec 2026). https://support.google.com/youtube/answer/14328491
26. ElevenLabs docs, Voice cloning (no date, seen 24 Dec 2026). https://elevenlabs.io/docs/eleven-api/concepts/voice-cloning
27. YouTube Help, Use automatic dubbing (no date, seen 24 Dec 2026). https://support.google.com/youtube/answer/15569972
28. Hootsuite, AI disclosure policy for TikTok (3 Nov 2026; secondary). https://blog.hootsuite.com/ai-disclosure-policy-for-tiktok/
29. TechCrunch, Instagram cracks down on undisclosed realistic AI content (2 Dec 2026). https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/
30. The Next Web, EU AI Act labels compulsory (31 July 2026). https://thenextweb.com/news/eu-ai-act-labels-compulsory-synthetic-content
31. Byte Back Law, NO FAKES Act advances (20 Aug 2026). https://www.bytebacklaw.com/2026/08/a-federal-shift-in-ai-and-the-right-of-publicity-no-fakes-act-advances-in-congress/

Could not open: MDN PannerNode panningModel page (permission prompt unanswered); bolnews.com Eclipsa article dated 13 Oct 2026 (site error).
