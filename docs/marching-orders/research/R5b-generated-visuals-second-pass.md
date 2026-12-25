# R5 · Generated visuals, motion and packaging

Researched 24 to 25 December 2026. Lane: thumbnails, banners, b-roll, motion graphics, testing, AI labels.

**How to read this.** "Verified" means I opened the page and read the figure. UNVERIFIED means I only saw a search result title, or the page was blocked. Several official pages could not be opened this session (list at the end), so many prices below come from third-party price trackers dated October 2026, not from the vendor. Recheck every price on the vendor page before any code depends on it.

## 1. Image models for thumbnails

A thumbnail model needs two things: spelled-correct words inside the picture, and the creator's real face held steady from reference photos.

| Model | What it is | Status and where it runs | Price per image | Face and style references | Rank |
|---|---|---|---|---|---|
| Google Nano Banana 2.1 (Gemini API) | Google's fast image maker and editor | Shipping, paid API only | $0.034 at 1K, $0.050 at 2K, $0.113 at 4K (tracker, 28 Oct 2026) | Tracker recommends it for multi-round edits that hold a person or product | BUILD NEXT |
| Google Nano Banana Pro | Google's top image model | Shipping, paid API | $0.134 at 1K or 2K, $0.24 at 4K (tracker). One reseller charges $0.22 | Up to 14 reference images, up to 5 recognisable people per scene (reseller guide) | BUILD NEXT |
| OpenAI GPT Image 2 / 2.5 | OpenAI's image model, priced by token, not by picture | Shipping, paid API. GPT Image 3 is named in a sidebar only: UNVERIFIED | Token based; no flat figure | Tracker recommends it for words in the image. Reference limits UNVERIFIED | BUILD NEXT |
| Ideogram 3.0 / 4.6 | Image model built around type and layout | Shipping, paid API. 4.6 Dev has open weights (licence UNVERIFIED) | About $0.03 standard, $0.09 quality for 3.0 (March 2026 guide); 4.6 price UNVERIFIED | Up to 10 style images, hex palettes, up to 5 character images, custom model from 15 to 100 images (Ideogram's own blog, so treat as a vendor claim) | BUILD NEXT |
| FLUX.2 pro / max / flex, FLUX 3 | Black Forest Labs models | Shipping API; klein variants cost $0.001 to $0.008 | $0.015 / $0.03 / $0.05 for FLUX.2 tiers (tracker) | FLUX.2 Pro takes up to 8 references; LoRA training available. One March 2026 test found it misspells stylised type | BUILD NEXT |
| Recraft V4.1 | Design-first model with true vector (SVG) output | Shipping API | $0.035 raster, $0.08 vector (tracker) | Saves 1 to 10 images as a reusable style ID, plus saved palettes and uploaded fonts | BUILD NEXT |
| Seedream 5.0 | ByteDance image model | Shipping API through BytePlus | $0.018 Flash, $0.045 to $0.09 Pro (tracker) | Accepts input images | BUILD NEXT |
| Midjourney | Strong look, no official API price | No public API found | n/a | Style references and moodboards | Skip for automation |

Commercial terms: I could not open any vendor licence page. Treat output rights for every model above as UNVERIFIED and read the terms before shipping. Known hard edges from secondary sources: reference photos of real people are the most common cause of a rejected job, reference images must be public URLs on some resellers, and reseller output links expire after 90 days, so store every picture yourself.

**How to use it here.** Do not ask a model to paint the whole thumbnail. Take the real face from the best frame of the recording (Build 2 already picks thumbnail frames), let a model generate or extend the background and lighting, then set the title words in the browser with canvas and the brand font. Words drawn by code are never misspelled and cost nothing. Generated type is a FRONTIER option for stylised lettering only.

## 2. Sizes and safe areas

| Surface | Canvas | Safe area and limits | Confidence |
|---|---|---|---|
| YouTube thumbnail | 1280 x 720, 16:9 | Under 2 MB. Test and Compare downscales every variant to 854 x 480 if any one is below 1280 x 720. A March 2026 headline suggests the size cap was raised: UNVERIFIED | Verified (Buffer May 2026, YouTube help) |
| YouTube banner | 2560 x 1440 (minimum 2048 x 1152), under 6 MB | TV shows the full image. Desktop shows a 2560 x 423 band. Tablet shows 1855 x 423. Phones show the centre. Keep all words and logos inside the centred 1546 x 423 box | Verified (guide revised 4 Oct 2026) |
| YouTube Shorts | 1080 x 1920 video | Custom Shorts thumbnails reportedly arrived in 2026, uploadable from the phone, and are excluded from A/B tests: UNVERIFIED (headlines only). Shorts cannot enter Test and Compare (verified) | Mixed |
| TikTok | 1080 x 1920 video and cover | Cover safe zone figures UNVERIFIED. Keep words in the middle third | Partly verified |
| Instagram Reels | 1080 x 1920 video and cover | Keep the top and bottom 480 px of the cover free of words. The profile grid crops to 3:4, so design the cover's centre 1080 x 1440 to stand alone | Verified (Buffer) |
| Instagram feed | 1080 x 1350 (4:5) or 1080 x 1440 (3:4) | Square and wide posts get cropped in the tall grid | Verified |
| LinkedIn | Post 1080 x 1350 or 1080 x 1080; link image 1200 x 627; personal banner 1584 x 396 under 8 MB; company cover 1128 x 191 under 3 MB | Video ratios 16:9, 1:1, 9:16 (ad spec). Organic video limits UNVERIFIED | Verified |

**BUILD NOW:** a single JSON table of these surfaces (canvas, safe box, weight limit) plus a canvas overlay that draws the safe box over any design and refuses to export if words cross it. One master layout then re-flows to every surface.

## 3. One brand look across every image

Four layers, cheapest first:

1. **Brand kit as data (BUILD NOW).** A small file holding hex colours, font files, logo, type scale, corner radius and grain. Every code-drawn element reads it. No model involved.
2. **Lookbook as reference set (BUILD NEXT).** Ten or so approved images sent with each generation as style references. Recraft stores them as a style ID with no training. Ideogram takes up to 10 style images and hex palettes. Nano Banana Pro takes up to 14 mixed references.
3. **Face set (BUILD NEXT).** Five to eight clean stills of the creator at different angles and lighting, stored locally, sent as character references.
4. **Trained style adapter (FRONTIER).** A LoRA is a small add-on file that teaches a base model one look or one face. A March 2026 guide estimates $0.50 to $2 per training run on 15 to 30 images through a host such as fal. Ideogram trains custom models on 15 to 100 images. Cost and base-model licence for commercial use are UNVERIFIED.

Add a judge step: a vision model scores each output against the lookbook (palette distance, face match, readable at 160 px wide) and rejects misses before the creator sees them.

## 4. AI video for b-roll and inserts

| Model | Notes | Price per second | Rank |
|---|---|---|---|
| Google Veo 3.1 (Lite, Fast, full) | Sound included, native vertical. One May 2026 review calls it the most lifelike. Max length reported as 60 s: UNVERIFIED. Carries an invisible SynthID mark | Via Runway's API: $0.10 to $0.15 Fast, $0.20 to $0.40 full (verified on Runway's price page, 1 credit = $0.01) | BUILD NEXT |
| Google Gemini Omni Flash 1.2 | Newer Google video model, up to 40 s per tracker | $0.02 at 360p to $0.21 at 4K via Runway (verified) | BUILD NEXT |
| Runway Gen-4.5, Gen-4 Turbo, Aleph 2 | Runway's own models. Aleph 2 edits existing footage. Runway's API also resells Kling, Seedance, Wan, PixVerse, Hailuo and Veo under one key | $0.12, $0.05, $0.28 (verified) | BUILD NEXT, best single integration |
| Kling 3.0, 4.0, 4.5 | Kuaishou models, strong faces | $0.09 to $0.17 for 3.0; 4.5 is $0.066 at 480p and $0.246 at 1080p via Runway (verified) | BUILD NEXT |
| Seedance 2.5 / 2.6 | ByteDance, up to 30 s, synced sound | $0.20 to $1.17 depending on size (verified via Runway) | FRONTIER on cost |
| Luma Ray3.2 | Strong first-and-last-frame control | About $0.06 at 720p, 1080p costs four times more (tracker) | BUILD NEXT |
| Pika 2.5 | Effects-led | $0.04 at 720p (tracker) | BUILD NEXT |
| OpenAI Sora | App closed 26 April 2026, API retired 24 September 2026, no replacement named | n/a | Dead. Do not plan on it |

Clip length limits and output licences were not listed on the pages I could read: UNVERIFIED. All of these are paid APIs and need a small server to hold the key; none run in the browser.

**How to use it here.** Virgil reads the transcript, finds lines that name a thing the camera never shows, and proposes a 3 to 5 second silent insert. Use image-to-video from a lookbook-styled still so the look stays on brand. At $0.05 to $0.15 a second, a ten-insert video costs roughly $2 to $8. Cap spend per project and always show the creator the insert before it lands.

## 5. Motion graphics from code

| Tool | What it is | Browser render | Cost and licence | Rank |
|---|---|---|---|---|
| Plain canvas + WebCodecs | Draw each frame as a function of time, encode with the browser's own encoder | Yes, faster than real time | Free | BUILD NOW |
| Remotion | React components rendered to video. Now has a client-side renderer that draws layout to a canvas and encodes with WebCodecs | Yes, with limits: partial CSS support, one thread, slows in background tabs, some media tags unsupported. Stability label UNVERIFIED | Free for individuals and companies up to 3 people. Otherwise $25 per seat per month, or $0.01 per render with a $100 monthly floor (verified) | BUILD NEXT. Needs React, which Build 2 does not use |
| Lottie / dotLottie | JSON animations exported from After Effects | Yes, about a 50 KB player. State machines added late 2025; data binding still early | Open format | BUILD NOW for stock stings |
| Rive | Interactive vector animation with built-in state machines and production data binding | Yes, about a 200 KB WASM runtime on canvas or WebGL | Editor has a free tier; runtime licence detail UNVERIFIED | BUILD NEXT for lower thirds fed by live text |

**How to use it here.** Build 2 renders by playing ranges through a canvas at playback speed. Moving to WebCodecs gives frame-exact output faster than real time, and titles, lower thirds and captions become pure functions of time driven by the brand kit. Start with three templates: opening title, name lower third, chapter card.

## 6. Testing titles and thumbnails

YouTube's built-in test (verified on the help page) takes up to three titles, thumbnails or pairs. It picks by watch time, not clicks. It runs a few days to two weeks, desktop Studio only, needs advanced features enabled, and excludes Shorts, premieres, scheduled lives, kids, mature and private videos. Editing the title or thumbnail mid-test stops it. Results: winner, performed the same, or inconclusive (first upload stays).

No API for it appears in the help page or any source I found. Treat API access as not available: UNVERIFIED but likely. Third-party tools instead swap the thumbnail every 24 to 48 hours through the normal API and compare click rate by window, which is weaker because days differ.

**BUILD NOW:** MOB produces exactly three meaningfully different variants (angle, subject, word strategy, palette) at 1280 x 720 or larger, hands them over as a pack, and logs the result when the creator reports it. **BUILD NEXT:** a pre-flight panel where a vision model ranks variants at phone size before upload. **FRONTIER:** timed rotation through the Data API for surfaces YouTube's test excludes.

## 7. AI labels and Content Credentials

- **YouTube.** Disclose realistic altered or synthetic content in Studio: a real person saying or doing what they did not, changed footage of real events or places, lifelike scenes that never happened. Exempt: clearly unreal or animated material, colour and beauty filters, AI help with scripts, titles, thumbnails and captions, and a clone of your own voice. Repeat non-disclosure risks removal or loss of monetisation. (Secondary source rechecked 7 Dec 2026; official page blocked.)
- **TikTok.** Label realistic AI-made or heavily edited scenes and people. Auto-labels cannot be removed. It reads C2PA data from other tools. Minors' likenesses and fake endorsements are banned even with a label. TikTok posted further AI-label updates on 20 Nov and 4 Dec 2026: content UNVERIFIED.
- **Meta.** Disclose photoreal video or lifelike audio that was made or altered digitally, including a cloned voice over real footage. Meta adds its "AI info" label from C2PA and other signals.
- **EU AI Act Article 50.** Deepfake disclosure applies from 2 August 2026; older systems had until 2 December 2026 to machine-mark output.
- **C2PA Content Credentials.** Signed provenance data inside the file; spec is at 2.3. The open JavaScript SDK (MIT) has a browser library, but signing in the browser and video format support are UNVERIFIED; signing needs a certificate, so plan it server-side. Re-encoding and screenshots strip the data, and missing data does not remove the duty to label.

**BUILD NOW:** a per-asset provenance ledger (camera, screen, generated, edited, with model name) that sets the right disclosure toggle text for each platform at publish. A generated b-roll insert that looks real triggers disclosure; a generated thumbnail does not on YouTube.

## Five highest-value moves

1. Compose thumbnails in code: real face, generated background, brand-font words on canvas. Three variants every time, sized for Test and Compare.
2. Ship the brand kit and surface table as data, with a safe-area overlay that blocks bad exports.
3. Replace real-time canvas playback with WebCodecs frame rendering, then add three code-drawn motion templates.
4. Integrate one video gateway (Runway's API covers its own models plus Veo, Kling and Seedance) for transcript-driven b-roll with a spend cap.
5. Keep a provenance ledger per asset and drive platform disclosure from it.

## Three traps

1. Trusting generated words or a generated face without a check. Draw words in code and score every face against the reference set.
2. Building on one vendor. Sora went from flagship to retired inside 2026. Keep models behind one thin adapter.
3. Assuming C2PA or auto-detection handles labelling. Metadata gets stripped and the duty stays with the creator.

## Sources

Opened and read:
- hiapi.ai/en/blog/ai-image-generation-api-pricing (28 Oct 2026)
- hiapi.ai/en/blog/ai-video-generation-api-pricing (28 Oct 2026, rechecked 14 Dec 2026)
- docs.dev.runwayml.com/guides/pricing (seen 24 Dec 2026; mentions prices effective 1 Dec 2026)
- support.google.com/youtube/answer/16391400 (A/B test titles and thumbnails, seen 21 Dec 2026)
- havecamerawilltravel.com/workflow/youtube-banner-size (revised 4 Oct 2026)
- buffer.com/library/ideal-cover-photo-size (12 May 2026)
- metricool.com/social-media-image-sizes (11 Mar 2026)
- remotion.dev/docs/license/pricing and remotion.dev/docs/client-side-rendering/limitations (undated, seen 24 Dec 2026)
- apiframe.ai/guides/character-consistency-ai-image-api (2026, date unclear)
- apiscout.dev/guides/flux-vs-ideogram-vs-recraft-image-gen-api-2026 (15 Mar 2026)
- ideogram.ai/blog/best-ai-image-generators-brand-consistency (updated 23 Dec 2026, vendor-written)
- rangy.ai/blog/ai-video-generators-compared-2026 (15 May 2026)
- the-decoder.com, Sora two-stage shutdown (28 Mar 2026)
- 1of10.com/blog/how-to-ab-test-youtube-thumbnails (modified 6 Oct 2026)
- clipspeed.ai/blog/ai-generated-video-disclosure-rules.html (updated 7 Dec 2026)
- pkgpulse.com Lottie vs Rive guide (9 Mar 2026); rivemasterclass.com/blog/rive-vs-lottie (modified 7 Nov 2026)
- opensource.contentauthenticity.org/docs/sdk-repos/c2pa-js (2026)

Blocked this session (not read, facts depending on them are UNVERIFIED):
- support.google.com/youtube/answer/72431 (thumbnail specs)
- support.google.com/youtube/answer/14328491 (altered content disclosure)
- ai.google.dev/gemini-api/docs/pricing and /image-generation; aistudio.google.com/docs/pricing
- developers.openai.com/api/docs/guides/image-generation
- remotion.dev/docs/client-side-rendering (overview)
- sproutsocial.com/insights/social-media-image-sizes-guide

Seen as search headlines only: newsroom.tiktok.com AI-label posts (20 Nov and 4 Dec 2026); ppc.land and socialmediatoday.com on custom Shorts thumbnails; ubergizmo.com (Mar 2026) on a larger thumbnail limit; spec.c2pa.org specification 2.3.
