# R3 · Picture, lighting and colour

Researched 24 December 2026 for MOB Recorder.

Ranks: NOW (build now), NEXT (build next), FRONTIER (real but early). WebSearch returned page titles and URLs only, with no page text. A claim counts as verified only when a source title states it. Everything else is working knowledge to mid 2026 and is marked UNVERIFIED. No price could be verified, so none is given.

## 1. Relighting a person in video

Relighting means changing the light on a subject after the shot.

| Tool or model | What it is | Status | Runs where | Rank |
|---|---|---|---|---|
| DaVinci Resolve 21 and 21.1 | Desktop editor. Titles confirm 21 shipped June 2026 and 21.1 in September. Its Relight effect maps the face surface and adds virtual lights (UNVERIFIED). | Shipping | Desktop only | Reference |
| Adobe Premiere 26.x | Titles confirm Color Mode left beta in November 2026. A true relight tool is UNVERIFIED. | Shipping | Desktop only | Reference |
| CapCut Relight | A vendor page confirms an AI relight tool for video. | Shipping | CapCut app and web, cloud processed (UNVERIFIED) | Reference |
| Nvidia Broadcast | Live webcam app with Virtual Key Light and Eye Contact, RTX card required (UNVERIFIED). | Shipping | Windows with Nvidia card | Reference |
| Beeble SwitchLight 3.0 and Beeble Studio | Turns footage into surface maps (normals, albedo, depth) so it can be relit. Titles confirm local 4K relighting. | Shipping, paid | Desktop app and cloud | NEXT |
| Lux Post Facto, Lumen, UniRelight (Nvidia, on Hugging Face), Pixel Cube (June 2026), FlashRelight (November 2026) | Video diffusion models that redraw a portrait under new light. | Research. Licences UNVERIFIED | Large GPU server | FRONTIER |
| LiveLight (August 2026) | Paper title claims real-time streaming video relighting with interactive control. | Research | GPU server (UNVERIFIED) | FRONTIER |

Browser verdict: no diffusion relighter runs in a browser today (UNVERIFIED). What does run is a geometric relight: estimate depth, derive surface direction, then shade a virtual lamp in a shader (a small program on the graphics chip). It gives a soft key or rim worth about half a stop, not a relit face.

## 2. Segmentation, matting and depth in the browser

Segmentation labels each pixel as person or background. Matting does the same with soft edges for hair. Depth estimation guesses distance per pixel from a single camera.

| Technique | Status and licence | Runs where | Enables | Rank |
|---|---|---|---|---|
| MediaPipe Image Segmenter and Face Landmarker (Google) | Shipping, web guide confirmed. Apache 2.0, separate masks for hair, face skin, body skin, clothes and background, 478 face points including irises (all UNVERIFIED). | Browser, live, graphics chip | Skin mask for skin protection, background blur or swap, face regions for the lighting coach | NOW |
| ONNX Runtime Web with WebGPU | Shipping runtime that runs model files on the graphics chip in a page. Confirmed by an IMG.LY post and WebGPU model ports. | Browser | The carrier for everything below | NOW |
| BiRefNet lite, RMBG-2.0 | WebGPU ports confirmed on Hugging Face. BiRefNet is MIT, RMBG-2.0 is non-commercial without a paid licence (both UNVERIFIED). Still-image quality, slower than live. | Browser, offline pass | Clean thumbnail cut-outs | NOW |
| Robust Video Matting | Older open model with frame memory, GPL-3.0 (UNVERIFIED). | Browser via ONNX | Soft hair edges at render time | NEXT |
| Depth Anything V2 Small, Video Depth Anything Small, Depth Anything 3 | WebGPU and ONNX ports confirmed for the video small model and V3. Small models Apache 2.0, larger ones non-commercial (UNVERIFIED). | Browser at a few frames per second, faster on a server (UNVERIFIED) | Depth blur, virtual key and rim light, depth vignette, fog | NOW at render time, NEXT live |

Run depth at low resolution and smooth it over time, or the blur edge crawls.

## 3. Automatic colour

| Technique | Plain description | Status | Rank |
|---|---|---|---|
| Auto white balance and exposure | Measure the face skin mask and a neutral patch, then apply gain per channel in a shader. | Buildable today | NOW |
| Skin tone protection | Hold face hue near the skin line on a vectorscope (a round chart of hue and saturation) and limit shifts inside the skin mask. Browser scopes exist (OpenRV Web). | Buildable today | NOW |
| LUTs | A .cube file is a small 3D table mapping each input colour to an output colour. Load it as a 3D texture, one lookup per pixel. Sizes of 17 or 33 points per side are standard (UNVERIFIED). | Buildable today | NOW |
| Shot matching | Match the colour statistics of one clip to a hero clip, face region first. | Buildable, classic method | NOW |
| A look described in words into a grade | (a) A language model writes lift, gamma, gain and saturation numbers as data, and the page bakes them into a LUT. (b) Runway has a text to grade flow that exports LUTs, and Color Grade Prompter is sold for this (titles confirm). (c) Research on generating LUTs (arXiv 2508.00548). | (a) one cheap API call. (b) paid. (c) research | NEXT |
| HDR | Chrome shipped HDR canvas tone mapping for WebGPU in version 129 (title confirmed). HDR webcam capture and HDR export from a page are UNVERIFIED. | Early | FRONTIER |

Stay in Rec.709, the normal web video colour standard.

## 4. Reframing and eye contact

- Vertical reframing: for a solo creator this is face tracking plus a smoothed crop, using MediaPipe. NOW. Ignore small moves and ease the crop like a tripod head.
- Active speaker detection (deciding which face is talking, from lips plus audio) matters only for guests. Open models TalkNet and LR-ASD exist, and Nvidia lists a hosted one. Licences UNVERIFIED. NEXT, small server.
- Eye contact correction (redrawing the eyes to look into the lens): Descript and VEED ship it (vendor pages confirmed). No open browser model was found. FRONTIER for this build. The better fix is physical: put the notes window directly under the lens and coach gaze from iris landmarks.

## 5. Clean-up

| Job | Finding | Rank |
|---|---|---|
| Super resolution (adding detail when upscaling) | A web.dev case study confirms a free upscaler serving 250 thousand monthly users in the browser with WebGPU and WebCodecs. WebSR is the open library. Small networks only. | NOW for 720p webcam to 1080p |
| Heavy restoration | SeedVR2 and FlashVSR are diffusion upscalers. Licences UNVERIFIED. | FRONTIER, server |
| Denoise | Blend each pixel across neighbouring frames where nothing moved. A shader does it. | NOW |
| Sharpening | Unsharp mask or contrast adaptive sharpening in a shader, after scaling, with less inside the skin mask. | NOW |
| Stabilisation | A mounted desk camera needs none. Gyroflow is the open desktop tool for handheld. | Skip |

The bigger win is the render path. WebCodecs (the browser's direct access to video encoders and decoders) lets the edit render faster than playback speed.

## 6. Physical lighting and the live coach

Setup for one person at a desk:

- Key (main light): soft source, 30 to 45 degrees off the lens axis, 15 to 30 degrees above eye line, as large and close as the frame allows.
- Fill (softens the shadow side): a white card or dimmed second lamp opposite the key.
- Back or rim light: behind and above, opposite side to the key, to cut the head out of the background.
- Background: one practical lamp, kept darker than the face.

Targets are standard craft ranges (UNVERIFIED by search). Readings come from the webcam after its own processing, so treat them as relative, and lock auto exposure and white balance where the browser allows (support varies, UNVERIFIED).

| Measure | How the page measures it | Target |
|---|---|---|
| Face exposure | Mean brightness of forehead and cheek patches from face landmarks, on a 0 to 100 scale (IRE) | Light skin 60 to 70, medium 50 to 60, deep 35 to 50. Skin highlights under 85 |
| Clipping | Share of face pixels above 95 or below 5 | Under 1 percent |
| Contrast ratio | Bright cheek over dark cheek in linear light, stated in stops | 2:1 (one stop) for friendly, 4:1 (two stops) for drama. Under 1.3:1 reads flat |
| Background separation | Face brightness over background brightness | Background 1 to 2 stops under the face |
| Rim light | Brightness of the hair and shoulder edge band from the segmentation mask | Equal to the key, up to one stop over |
| Colour temperature | Red to blue balance of the eye whites or a white card, and the camera's reported value if exposed | One source family: about 5600 K daylight or 3200 K warm |
| Mixed light | Colour difference between the two sides of the face, and face against wall | Under about 500 K apart, else call it out |
| Catchlights | Bright specular dot inside each iris landmark ring | One per eye, in the upper half, near 10 or 2 o'clock |
| Noise | Frame to frame flicker in a still background patch | High noise means add light, not gain |
| Mains flicker | Rolling bands or a pulse in average brightness | None. Fix with shutter or a better lamp |

## Five highest-value moves

1. Ship the live lighting coach: face landmarks plus the table above, Virgil giving one instruction at a time.
2. Build one WebGL or WebGPU colour pipeline: auto balance from the skin mask, a LUT stage, skin protection, sharpen. Same shader for preview and render.
3. Move rendering to WebCodecs so the pipeline runs faster than real time and every later effect has a home.
4. Add depth at render time (a small Depth Anything model through ONNX Runtime Web) for depth blur, virtual rim and depth vignette, defaulting low.
5. Turn words into a look: one language model call returns grade numbers as data, the page bakes a .cube LUT, and Virgil shows three variants on the creator's own face.

## Three traps

1. Fixing bad light in software. Diffusion relighting is server-bound, slow and can alter the face. Coach the lamp first.
2. Licence traps. Several of the best matting and depth weights are non-commercial or GPL. Confirm each licence on its model card before it ships.
3. Trusting webcam numbers as absolute. Auto exposure and white balance move under the meter. Lock them or coach on ratios.

## Sources

Dates are those visible in the search result. "No date" means the result showed none.

- Blackmagic Design announces DaVinci Resolve 21, TechPowerUp, 14 April 2026: https://www.techpowerup.com/348216/blackmagic-design-announces-davinci-resolve-21
- DaVinci Resolve 21 officially released, PetaPixel, 3 June 2026: https://petapixel.com/2026/06/03/davinci-resolve-21-officially-released-with-new-photo-editing-ai-tools-and-much-more/
- DaVinci Resolve 21 New Features Guide, Blackmagic, no date: https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf
- DaVinci Resolve 21.1, Newsshooter, 7 September 2026: https://www.newsshooter.com/2026/09/07/blackmagic-design-davinci-resolve-21-1/
- Premiere update brings Color Mode out of beta, PetaPixel, 10 November 2026: https://petapixel.com/2026/11/10/premiere-update-brings-color-mode-out-of-beta-plus-generative-video-ai-audio-tools/
- New AI-powered video editing tools in Premiere, Adobe blog, 20 January 2026: https://blog.adobe.com/en/publish/2026/01/20/new-ai-powered-video-editing-tools-premiere-major-motion-design-upgrades-after-effects
- CapCut relight videos with AI, no date: https://capcut.com/tools/relight-videos-with-ai
- Nvidia Broadcast app FAQ, no date: https://www.nvidia.com/en-us/geforce/broadcasting/broadcast-app/faq.md
- Beeble Studio and SwitchLight 3.0, CineD, no date: https://www.cined.com/beeble-studio-launches-with-local-4k-ai-relighting-and-switchlight-3-0-engine/
- Lux Post Facto, arXiv 2503.14485: https://arxiv.org/html/2503.14485v2
- Lumen, arXiv 2508.12945: https://arxiv.org/pdf/2508.12945
- Pixel Cube, arXiv 2606.02919: https://arxiv.org/html/2606.02919v3
- LiveLight, arXiv 2608.01771: https://arxiv.org/pdf/2608.01771
- FlashRelight, arXiv 2611.06355: https://arxiv.org/pdf/2611.06355
- Nvidia UniRelight model page, no date: https://huggingface.co/nvidia/UniRelight
- MediaPipe image segmentation guide for web, no date: https://developers.google.com/edge/mediapipe/solutions/vision/image_segmenter/web_js
- Browser background removal using ONNX Runtime WebGPU, IMG.LY, no date: https://img.ly/blog/browser-background-removal-using-onnx-runtime-webgpu/
- BiRefNet lite WebGPU ONNX, no date: https://huggingface.co/runes/birefnet-lite-webgpu
- RMBG-2.0 WebGPU, no date: https://huggingface.co/yamura4/RMBG-2.0-WebGPU
- Robust Video Matting, no date: https://github.com/PeterL1n/RobustVideoMatting
- Video Depth Anything small WebGPU, no date: https://huggingface.co/runes/video-depth-anything-small-webgpu
- Depth Anything 3, no date: https://github.com/ByteDance-Seed/depth-anything-3
- Depth Anything V3 ONNX, no date: https://huggingface.co/TillBeemelmanns/Depth-Anything-V3-ONNX
- Runway text to colour grade, No Film School, no date: https://nofilmschool.com/runway-text-to-color-grade
- LUT generation paper, arXiv 2508.00548: https://arxiv.org/abs/2508.00548v1
- Color Grade Prompter, Toolfarm, no date: https://www.toolfarm.com/buy/color_grade_prompter
- OpenRV Web vectorscope docs, no date: https://lifeart.github.io/openrv-web/docs/scopes/vectorscope.html
- HDR support with canvas tone mapping mode, Chrome WebGPU 129, no date: https://developer.chrome.com/blog/new-in-webgpu-129
- WebCodecs working draft, W3C, 27 August 2026: https://www.w3.org/TR/2026/WD-webcodecs-20260827/
- LR-ASD, no date: https://github.com/airmeet/LR-ASD
- TalkNet paper, arXiv 2107.06592: https://arxiv.org/pdf/2107.06592
- Nvidia active speaker detection, no date: https://build.nvidia.com/nvidia/active-speaker-detection/modelcard
- Descript eye contact, no date: https://www.descript.com/tools/ai-eye-contact
- VEED eye contact, no date: https://veed.io/tools/eye-tracking-software/eye-contact-ai
- Free AI Video Upscaler case study, web.dev, no date: https://web.dev/case-studies/ai-video-upscaler-case-study
- WebSR, no date: https://github.com/sb2702/websr
- FlashVSR, arXiv 2510.12747: https://arxiv.org/html/2510.12747v1
- SeedVR against FlashVSR, Upsampler, 2026: https://upsampler.com/blog/seedvr-vs-flashvsr-ai-video-super-resolution-2026
- Gyroflow core docs, no date: https://docs.gyroflow.xyz/app/technical-details/gyroflow-core
- Image capture implementation status, W3C, no date: https://github.com/w3c/mediacapture-image/blob/main/implementation-status.md
- False colour and skin exposure, PremiumBeat, no date: https://www.premiumbeat.com/blog/how-to-use-false-color-nail-skin-tone-exposure
- Desk key light angles, Ulanzi, no date: https://www.ulanzi.com/blogs/knowledges/glare-free-key-light-angles-30-30-15-rule
