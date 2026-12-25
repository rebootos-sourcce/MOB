# R3 · Picture, lighting and colour

Researched 24 to 25 December 2026. Every claim carries a source number from the list at the end. UNVERIFIED means I could not open a primary page for it. Page fetching was cut off partway through, so some gaps below are gaps in checking, not proof that a thing does not exist.

## Platform floor

Everything in this lane rests on two browser features, and both are now broad.

| Feature | What it is | Support seen |
|---|---|---|
| WebGPU | lets a page run graphics and AI models on the graphics card | Chrome and Edge 113+ on Windows, macOS, ChromeOS; Android from Chrome 121; Firefox 141 on Windows and 145 on Apple-silicon Macs; Safari 26. Linux still pending [S1] |
| WebCodecs | lets a page decode and encode video frame by frame, so a render need not run at playback speed | Chrome 94+, Firefox 130+, Safari 26 full; about 96% of users [S2] |

One measured case: a background-removal model ran 16 to 20 times faster on WebGPU than on the best processor-only path, and half-precision weights (fp16) halved the download [S3].

## 1. AI relighting of a person

| Tool | What it does | Status and where it runs | Cost | Src |
|---|---|---|---|---|
| DaVinci Resolve Relight | builds a surface map of the shot, then adds directional, point or spot lights | shipping since 18.5 (2023), desktop, paid version. Resolve 21 shipped 3 June 2026; 21.1 (8 Sep 2026) lets Claude or Codex drive the app. Relight changes in 21 are UNVERIFIED | Studio 295 USD once | S4 S5 S6 |
| CapCut Relight | adds face, ambient and creative lights with intensity, colour, radius and direction, several lights at once | shipping, desktop and mobile, an online link exists; page undated | inside subscription, price UNVERIFIED | S7 |
| Nvidia Broadcast Virtual Key Light | relights the face live to lift shadows | shipping, out of beta since 2.1.0; current 2.3.0 adds a file mode and control by an AI agent. Windows, RTX 3060 desktop or better | free app, price not stated | S8 S9 |
| Beeble Studio (SwitchLight 3.0) | turns footage into surface layers so it can be relit like 3D, up to 4K | shipping, local, Windows, Nvidia card with 12 GB+ | 250 USD a month billed yearly; cloud price not shown | S10 |
| Pixel Cube | diffusion model that removes the old light, then applies a new environment | research, June 2026, about 1 second a frame, no code seen | none | S11 |
| BodyReLux | full-body video relight tuned to one performer | research, May 2026, 1.8 seconds a frame at 1080p on an A100 card, no code seen | none | S12 |
| Light-A-Video | makes the IC-Light image relighter stable over video with no training | research, 2025; code licence UNVERIFIED, IC-Light licence UNVERIFIED | server GPU | S13 |

None of the learned relighters runs in a browser. What does run in a browser is a shader relight: take depth and a person mask, derive surface direction from the depth slopes, and add a soft key or rim light in the compositing pass. It is less true than Beeble but it is free, live and under our control.

## 2. Segmentation, matting and depth in the browser

| Piece | What it is | Status | Src |
|---|---|---|---|
| MediaPipe Image Segmenter | Google's on-device person mask; web package `@mediapipe/tasks-vision`, with a video call that blocks the page, so it belongs in a worker | shipping, docs updated 2 Oct 2026, Apache 2.0 samples. Model list and speeds UNVERIFIED (page blocked) | S14 |
| MediaPipe Face Landmarker | 478 face points, 52 expression scores, optional head pose matrix, in real time | shipping, docs updated 18 Dec 2026 | S15 |
| Remotion video matting | browser package that splits a clip into subject and background and writes transparent WebM; models named modnet and ben2-base | shipping, v4.0.551, needs WebGPU and VP9 alpha encoding; model licences UNVERIFIED | S16 S17 |
| BiRefNet lite | high-detail cut-out model, MIT | about 0.7 seconds a frame at 1024 on a top card in Chrome, so export only, not live | S18 |
| Depth Anything V2 Small | depth from one image, Apache 2.0, one-line use in Transformers.js | open, browser | S19 |
| Video Depth Anything Small | depth that stays steady over time using a 32-frame window, 59 MB, Apache 2.0, runs on ONNX Runtime Web with WebGPU. The Base and Large sizes are non-commercial | open, browser | S20 |
| Depth Anything 3 Mono Large | newer depth model, Apache 2.0, 336 to 656 MB, about 32 frames a second at 518 pixels on a desktop card outside the browser | open, small server or desktop; browser use UNVERIFIED | S21 |

What mask plus depth buys: background blur with real falloff, background replacement, a virtual key and rim light, a vignette that darkens by distance instead of by frame corner, and skin-only or background-only colour moves.

## 3. Automatic colour

- **Camera control at capture.** Chrome alone exposes white balance mode, colour temperature and exposure mode on the camera track (Windows since 60, Mac since 111). Exposure compensation is missing on Mac. Firefox and Safari expose none [S22]. So lock white balance and exposure where the browser allows, and coach by voice where it does not.
- **Auto balance and shot match.** These are plain maths on frame statistics and need no model: neutralise the grey point, set face brightness to a target, then match each shot's colour distribution to a hero shot. Protect skin by reading skin pixels through the face mask and holding their hue while everything else moves. This is my recommendation from standard practice, not a sourced product claim.
- **Shipping references.** Premiere's Color Mode left beta on 10 Nov 2026, and its agent can shift colour and exposure across a whole sequence from a typed request; Adobe's connectors for outside agents are due early 2027 [S23 S24]. Imagen Video grades a locked Premiere or Resolve project in the cloud from a profile or your own .cube LUT at 1 EUR a minute or 30 USD a month for 50 minutes [S25]. fylm.ai proposes looks from a reference image and exports them, 15 USD a month on a 2023 article [S26]. A Runway text-to-LUT tool appeared in search titles only, UNVERIFIED [S27].
- **Words to grade.** Have Virgil's language model emit a small set of numbers (lift, gamma, gain, saturation, hue shifts, curve points) from a phrase such as a lookbook entry, bake those into a 33-point LUT, and apply it as a 3D texture in the shader. The look becomes a file that can be saved, named and reused per persona. No source shows this exact chain shipping in a browser; it is a build, not a purchase.
- **HDR.** Chrome 129 added a WebGPU canvas mode that shows values brighter than white [S28]. Resolve 21.1 added separate trims for Dolby Vision, HDR10+ and HDR Vivid [S5]. Browser HDR export end to end is UNVERIFIED. Stay in standard range for delivery.

## 4. Reframing and eye contact

A published pipeline for vertical crops: detect faces at low resolution on every third frame, keep one primary subject, pick the speaker by matching audio to faces, smooth the crop path with a moving average (weight 0.1 to 0.2), clamp at the frame edge [S29]. Nvidia's Active Speaker Detection package (March 2026) scores who is talking from lips plus audio, has a free endpoint and allows commercial use [S30]. Google's AutoFlip and the TalkNet family surfaced in search but were not opened, UNVERIFIED [S31]. For a solo creator the speaker is known, so Face Landmarker alone covers this.

Eye contact correction ships in Descript (plans at 16 and 24 USD a month shown, which plan carries the feature not stated, single face only, skips when the head turns far) and in Nvidia Broadcast [S32 S9]. No browser model was found, UNVERIFIED. Cheaper answer: use the gaze reading from Face Landmarker to coach before recording and to flag off-camera stretches for the cut.

## 5. Clean-up

| Tool | What it is | Status | Src |
|---|---|---|---|
| FlashVSR | one-step diffusion upscaler, about 17 frames a second at 768 by 1408 on an A100 card | open, Apache 2.0, FlashVSR+ dated Oct 2026; consumer cards untested | S33 |
| SeedVR2 | one-step video restoration | open, Apache 2.0; needs an 80 GB card for 720p | S34 |
| Topaz Video | desktop upscale and denoise with Starlight models | shipping; Personal about 299 USD a year from a secondary source with conflicting figures, treat as UNVERIFIED | S35 |
| Nvidia RTX Video Super Resolution | upscale to 4K inside Broadcast 2.3.0 | beta | S9 |

In the browser today: light temporal denoise and an unsharp mask as shader passes. Browser stabilisation was not found, UNVERIFIED; a desk tripod makes it moot.

## 6. Physical lighting and the live coach

Standard desk setup [S36]: soft key light 45 degrees to one side, just above eye line, 0.6 to 1.2 m away. Fill on the other side at 40 to 60% of the key, or a white card. Back light behind at 135 to 160 degrees, shoulder height, 20 to 40% of the key. Key between 4300 K and 5600 K, matched to the room. The simpler setup is a key plus a low light on the back wall.

What Virgil can measure from the feed before record:

| Reading | How | Target |
|---|---|---|
| Face exposure | mean brightness of skin pixels inside the face mesh | lighter skin near 70 on a 0 to 100 scale; nothing on the face above 93 [S37]. Deeper skin sits lower; set the target per person, UNVERIFIED by source |
| Clipping | share of pixels at 100 or at 0 | near zero on the face |
| Contrast ratio | lit cheek against shadow cheek | about 2 to 1 for a clean look, higher for drama |
| Colour temperature | colour cast on forehead and on the wall | one consistent cast |
| Mixed light | cast on left face against right face, or face against background | flag a window fighting a lamp |
| Catchlights | bright dot in each iris region | present, upper half of the eye |
| Separation | brightness of the person's edge against the background | edge brighter than what is behind it |
| Flicker | brightness wobble over one second | none |

Camera numbers are relative, since webcams apply their own auto exposure. Lock what Chrome lets us lock first [S22].

## Ranking

**BUILD NOW:** live lighting coach; Chrome camera locks; person mask and face mesh in a worker; depth blur and depth vignette; shader key and rim light; statistics-based balance and shot match with skin protection; LUT engine with words-to-grade; solo reframe; WebCodecs render.

**BUILD NEXT:** steady video depth and high-detail matting at export; cloud or small-server upscale with FlashVSR; Nvidia speaker detection for two-person shots; a Resolve or Broadcast hand-off driven by their agent hooks.

**FRONTIER:** true diffusion relight (Pixel Cube, BodyReLux, Beeble class), seconds per frame on server cards; browser eye contact synthesis; HDR delivery from a browser.

## Five highest-value moves

1. Ship the live lighting coach. Fixing light before record beats every repair after it.
2. Build one GPU picture pipeline (mask, depth, grade, LUT, relight, vignette) and feed it from WebCodecs, replacing the playback-speed canvas render.
3. Make looks into data: phrase to parameters to LUT, stored per editing persona in the lookbook.
4. Shot match with skin protection as the default auto balance, anchored on face skin, not the whole frame.
5. Solo reframe from the face mesh with a smoothed crop path, exported in the same pass as captions.

## Three traps

1. Chasing diffusion relight in the browser. It does not run there, and one-performer research models do not generalise.
2. Per-frame masks and depth without time smoothing. Edges crawl and blur flickers. Use the video depth model or smooth across frames.
3. Model licences. Small sizes are Apache; larger Video Depth Anything sizes are non-commercial, and several matting and relight licences are UNVERIFIED. Check before shipping.

## Sources

Dates are the dates shown on the page; "seen" means the page had none.

- S1 web.dev, WebGPU in major browsers, 25 Nov 2025: https://web.dev/blog/webgpu-supported-major-browsers
- S2 caniuse, WebCodecs, seen 24 Dec 2026: https://caniuse.com/webcodecs
- S3 IMG.LY, background removal with ONNX Runtime WebGPU, updated Sep 2026: https://img.ly/blog/browser-background-removal-using-onnx-runtime-webgpu/
- S4 PetaPixel, Resolve 21 released, 3 Jun 2026: https://petapixel.com/2026/06/03/davinci-resolve-21-officially-released-with-new-photo-editing-ai-tools-and-much-more/
- S5 Blackmagic Design, Resolve 21.1, 8 Sep 2026: https://www.blackmagicdesign.com/media/partial/release/20260908-03
- S6 No Film School, Resolve Relight tool, 9 May 2023: https://nofilmschool.com/blackmagic-davinci-resolve-relight-fx-tool
- S7 CapCut, Relight, undated: https://capcut.com/tools/relight-videos-with-ai
- S8 Nvidia Broadcast FAQ, seen 24 Dec 2026: https://www.nvidia.com/en-us/geforce/broadcasting/broadcast-app/faq.md
- S9 Nvidia Broadcast release highlights, page dated 8 Oct 2026: https://www.nvidia.com/en-in/geforce/broadcasting/broadcast-app/release-notes
- S10 Beeble Studio pricing, undated: https://beeble.ai/pricing-studio
- S11 Pixel Cube, arXiv 2606.02919, 4 Jun 2026: https://arxiv.org/html/2606.02919v2
- S12 BodyReLux, arXiv 2605.21766, 20 May 2026: https://arxiv.org/html/2605.21766
- S13 Light-A-Video, arXiv 2502.08590, 12 Mar 2025: https://arxiv.org/html/2502.08590v2
- S14 Google, Image Segmenter for web, 2 Oct 2026: https://developers.google.com/edge/mediapipe/solutions/vision/image_segmenter/web_js
- S15 Google, Face Landmarker, 18 Dec 2026: https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker
- S16 Remotion, video matting, undated: https://www.remotion.dev/docs/video-matting/
- S17 Remotion, video matting in Node, undated: https://www.remotion.dev/docs/video-matting/node
- S18 Hugging Face, BiRefNet lite WebGPU, undated: https://huggingface.co/runes/birefnet-lite-webgpu
- S19 Hugging Face, Depth Anything V2 Small ONNX, undated: https://huggingface.co/onnx-community/depth-anything-v2-small
- S20 Hugging Face, Video Depth Anything Small ONNX, undated: https://huggingface.co/TheoreticallyTim/theoreticallypose-vda
- S21 Hugging Face, Depth Anything 3 Mono ONNX, undated: https://huggingface.co/Jens-Duttke/Depth-Anything-3-MONO-ONNX
- S22 W3C, image capture implementation status, seen Nov 2026: https://github.com/w3c/mediacapture-image/blob/main/implementation-status.md
- S23 PetaPixel, Premiere Color Mode, 10 Nov 2026: https://petapixel.com/2026/11/10/premiere-update-brings-color-mode-out-of-beta-plus-generative-video-ai-audio-tools/
- S24 RedShark, Adobe MAX 2026, 10 Nov 2026: https://www.redsharknews.com/adobe-max-2026-premiere-color-mode-mcp
- S25 Digital Production, Imagen Video review, 10 Jun 2026: https://digitalproduction.com/2026/06/10/__trashed-3/
- S26 CineD, fylm.ai 1.7, 27 Oct 2023: https://www.cined.com/fylmai-1-7-update-neuraltoneai-introduced/
- S27 No Film School, Runway text to colour grade, NOT OPENED: https://nofilmschool.com/runway-text-to-color-grade
- S28 Chrome, WebGPU in 129, 17 Sep 2024: https://developer.chrome.com/blog/new-in-webgpu-129
- S29 DEV, face tracking for vertical video, 2 Apr 2026: https://dev.to/kyle_clipspeedai/face-tracking-for-vertical-video-why-its-harder-than-it-looks-and-how-it-works-3e97
- S30 Nvidia, Active Speaker Detection model card, 12 Mar 2026: https://build.nvidia.com/nvidia/active-speaker-detection/modelcard
- S31 Google Research, AutoFlip, NOT OPENED: https://research.google/blog/autoflip-an-open-source-framework-for-intelligent-video-reframing/
- S32 Descript, Eye Contact, 2026: https://www.descript.com/tools/ai-eye-contact
- S33 FlashVSR, GitHub, Oct 2026: https://github.com/OpenImagingLab/FlashVSR
- S34 SeedVR, GitHub, Jan 2026: https://github.com/ByteDance-Seed/SeedVR
- S35 Magic Hour, Topaz Video pricing, 3 Jun 2026 (secondary): https://magichour.ai/blog/topaz-video-ai-pricing
- S36 Neewer, talking head lighting setups, 4 May 2026: https://neewer.com/blogs/blog/best-talking-head-lighting-setups
- S37 StudioBinder, false colour exposure, modified 19 Jun 2025: https://www.studiobinder.com/blog/how-to-use-false-color-exposure/

Blocked, could not open: https://developers.google.com/edge/mediapipe/solutions/vision/image_segmenter (model list), https://www.redsharknews.com/davinci-resolve-21-2-whats-new, https://www.techpowerup.com/348216/blackmagic-design-announces-davinci-resolve-21 (site refuses automated readers).
