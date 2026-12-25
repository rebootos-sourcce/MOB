# R5 · Generated visuals, motion and packaging

Researched 24 December 2026 for MOB Recorder.

## Read this first: how far to trust each line

WebFetch was off limits, and WebSearch returned page titles and URLs only, with no page text. So every claim carries one of two marks:

- **[T]** = stated in a search result title or URL seen today. Thin, but real.
- **[M] UNVERIFIED** = from the researcher's own knowledge (good to about mid 2026), not confirmed today.

Open the vendor page before trusting any price, version or limit.

## 1. Image models for thumbnails (text that reads, a face that holds)

All are shipping products behind a paid API. None runs in the browser, and each key must sit on the small server.

| Model | What it is | Evidence today | Price per image | Terms |
|---|---|---|---|---|
| Google Nano Banana 3 | Google's newest image model on the Gemini API | [T] exists, paid tier only, 8K output, layered SVG and alpha masks (a transparency cut-out), batch mode at half price | [T] $0.0336 to $0.34, top figure for 8K | [M] UNVERIFIED: commercial use allowed, invisible SynthID watermark |
| Google Nano Banana Pro (Gemini 3 Pro Image) | The earlier Google model built for readable text and held identity | [T] exists; OpenRouter slug dated 2026-05-28 suggests general release then | [M] UNVERIFIED about $0.13 at 1K to 2K, about $0.24 at 4K | [M] UNVERIFIED up to 14 reference images, about 5 held faces |
| OpenAI gpt-image-2 | OpenAI's image model, strong at laid-out text | [T] in the API; a newer gpt-image-2.5-flare page exists on OpenAI's docs | UNVERIFIED, billed by token, so cost moves with size and quality | [M] UNVERIFIED: you own outputs |
| FLUX.2 pro / flex (Black Forest Labs) | Image model that takes several reference images at once | [T] exists on BFL, fal, Azure, Cloudflare, Vercel | [M] UNVERIFIED around $0.03 per megapixel | [M] UNVERIFIED: API output commercial; open "dev" weights non-commercial; small "klein" weights Apache 2.0 |
| Ideogram, Recraft | Typography-led model with a one-photo face lock (Ideogram Character); design model with saved brand styles (Recraft) | [T] API pricing pages exist | UNVERIFIED | UNVERIFIED |

Use here: Virgil sends the kept thumbnail frame (the real face) plus a style sheet image and asks for three variants. The real frame is the anchor, so the face stays the creator's own.

## 2. Sizes and safe areas

| Surface | Canvas | Safe area and notes | Mark |
|---|---|---|---|
| YouTube thumbnail | 1280 x 720, 16:9 | 4K (3840 x 2160) accepted, file limit now 50 MB (9to5Google, 2025-10-30). Keep text clear of the bottom right length badge | [T] for 4K and 50 MB; [M] for the rest |
| YouTube banner | 2560 x 1440 | TV shows the full canvas. Desktop shows a centre strip up to 2560 x 423. Mobile shows the centre 1546 x 423, so put everything vital there. File limit 6 MB | [T] for 2560 x 1440; [M] UNVERIFIED for the strips |
| YouTube Shorts | 1080 x 1920, up to 3 minutes | Cover is a frame picked in the phone app, not an uploaded file. Keep text in the middle 4:5 | [T] size and 3 minute limit; [M] UNVERIFIED cover rule |
| TikTok cover | 1080 x 1920 | Profile grid crops to about 3:4 from the centre. Leave the bottom fifth and right edge clear of text | [M] UNVERIFIED |
| Instagram Reels cover | 1080 x 1920 | Profile grid shows the centre 3:4 (1080 x 1440). Feed preview shows 4:5 | [M] UNVERIFIED |
| LinkedIn video thumbnail | 1920 x 1080, or match the video shape | Personal banner 1584 x 396. Company cover 1128 x 191 | [M] UNVERIFIED |

Use here: store these as named boxes and draw the safe box as an overlay while composing.

## 3. One brand look across every image

1. **Brand kit as data.** A small JSON file of colours, two typefaces, logo and margins. Plain code, in the browser, free.
2. **Composite the text, do not generate it.** The model makes the picture; the canvas draws the title in the brand typeface. Always spelled right. Free, in the browser.
3. **Lookbook.** Six to ten approved frames sent as style references with every request. No cost beyond the image call. [M]
4. **Style adapter (LoRA).** A LoRA is a small add-on file trained on 15 to 30 of your images that pulls a model toward your look. [T] fal hosts a FLUX.2 trainer and LoRA inference; Runware offers style LoRA training; one guide's title prices a training run at about $2. Paid API. Check the base weights' licence before commercial use.

## 4. AI video for b-roll and inserts

| Product | Evidence today | Length, price | Mark |
|---|---|---|---|
| Google Gemini Omni Flash | [T] launched at Google I/O, May 2026; versions 1.1 and 1.2 named in titles; no Veo 4 shipped at I/O | [T] a price cut of 30 percent to $0.07 per second is reported | Clip length UNVERIFIED |
| Google Veo 3.1 | [T] still listed beside Omni | [M] UNVERIFIED: 4 to 8 second clips with sound, roughly $0.15 to $0.40 per second | |
| OpenAI Sora | [T] Engadget, Neowin and The Batch report OpenAI shutting down the Sora app and APIs in 2026. A sora-2 docs page still exists | Treat as gone. Do not build on it | |
| Runway Gen-4.5, Kling 3.0 and 4.5 Preview, Luma Ray, Seedance 2.5 | [T] all named as available with API pricing pages | UNVERIFIED | |

All are paid APIs with jobs that take minutes, so they need the small server. Use here: start from a still (the kept frame or a generated plate) and ask for 4 to 6 seconds of movement. That holds the brand look better than text alone.

## 5. Motion graphics from code

| Tool | What it is | Where it runs | Cost and licence |
|---|---|---|---|
| Canvas plus WebCodecs | Draw each frame, pass it to the browser's built-in encoder, pack an MP4 with a muxer library such as Mediabunny | In the browser, frame exact | Free. [M] Mediabunny licence UNVERIFIED |
| Remotion | A React framework where a video is a function of the frame number | [T] a @remotion/web-renderer package exists (v4.0.486 seen), so in-browser render is real | [M] UNVERIFIED: free for individuals and very small teams, paid company licence above that |
| Lottie (dotLottie) | A JSON animation file exported from After Effects | [T] dotlottie-web now ships WebGL and WebGPU renderers; runs in the browser | [M] open source |
| Rive | A state-driven animation format with its own editor | In the browser through its runtime | [M] runtime open source, editor is paid |

Use here: Build 2 renders through a canvas at playback speed. Moving that loop to WebCodecs makes it frame exact and faster, and lets titles and lower thirds (the name strap across the bottom of frame) be drawn in the same pass from the brand kit. Lottie files can step onto the same canvas.

## 6. Testing titles and thumbnails

- **YouTube Test and Compare.** [T] Official help pages cover thumbnail tests and title plus thumbnail A/B tests; title testing rolled out globally. [M] UNVERIFIED: three variants, winner by share of watch time, run in Studio on desktop.
- **API access.** No result showed a Test and Compare endpoint in the YouTube Data API; [M] UNVERIFIED but likely there is none. [T] thumbnails.set exists for uploading one thumbnail.
- **Use here.** Virgil prepares three variants; the creator loads them in Studio by hand. A home-made daily rotation through the API is possible but noisier.

## 7. Labelling and Content Credentials

- **YouTube.** [T] Help pages cover disclosing altered or synthetic content, a "How this content was made" panel, and a "Captured with a camera" badge. [M] UNVERIFIED: disclosure is required when realistic content could pass for a real person, place or event; clearly unreal art and AI help with scripts are exempt; the Data API carries a synthetic-media flag.
- **TikTok.** [T] Newsroom posts dated 20 November and 4 December 2026 announce more tools for clarity and control over AI-generated content, and TikTok reads C2PA data to label automatically.
- **Meta.** [M] UNVERIFIED: an "AI info" label, required for realistic video and audio.
- **C2PA Content Credentials.** A signed record inside the file saying what made or edited it. [T] Specification 2.3 is published; an open JavaScript library (c2pa-js) exists; DigiCert (2026-08-13) notes signing needs more than a library. [M] Reading works in the browser; signing needs a certificate on the server.
- **Law.** [T] EU AI Act Article 50 and a June 2026 transparency code of practice exist; timing UNVERIFIED. Not legal advice.

## Ranking

- **BUILD NOW:** safe-area table with overlays; brand kit JSON with canvas-drawn text; WebCodecs render with coded titles, lower thirds and Lottie; a per-project ledger of every generated or altered asset.
- **BUILD NEXT:** thumbnail variants from one image API with lookbook references; thumbnails.set upload plus a Test and Compare pack; image-to-video b-roll; reading C2PA data on imports.
- **FRONTIER:** a trained brand LoRA; signing exports with Content Credentials; Gemini Omni class video for full inserts; automated rotation testing.

## Five highest-value moves

1. Composite all text from the brand kit.
2. Anchor every thumbnail on the real kept frame plus lookbook references, three variants per video.
3. Replace the playback-speed render with WebCodecs and draw titles in the same pass.
4. Keep the AI ledger from day one, so disclosure is a by-product.
5. Hide vendors behind one thin adapter, because models and prices kept changing through 2026.

## Three traps

1. Building on Sora, or on any single video vendor. One was shut down this year.
2. Promising automated A/B tests. The real test lives in YouTube Studio with no confirmed API.
3. Trusting the UNVERIFIED numbers here, or shipping a realistic generated face or scene without the platform disclosure set.

## Sources (all seen 24 December 2026; titles only)

- Nano Banana 3 pricing: https://www.layer3labs.io/guides/nano-banana-3-pricing ; https://www.beri.net/article/google-nano-banana-3-ga-gemini-api-paid-tier-only-per-image-pricing-1k-8k-batch-50-percent-layered-svg-alpha-masks-nano-banana-2-1-no-shutdown-pilot-checklist
- Gemini 3 Pro Image: https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/3-pro-image ; https://openrouter.ai/models/google/gemini-3-pro-image-20260528 ; https://blog.google/technology/developers/gemini-3-pro-image-developers/
- OpenAI images: https://community.openai.com/t/introducing-gpt-image-2-available-today-in-the-api-and-codex/1379479 ; https://developers.openai.com/api/docs/models/gpt-image-2.5-flare
- FLUX.2: https://bfl.ai/models/flux-2 ; https://bfl.ai/pricing ; https://docs.bfl.ai/flux_2/flux2_lora_inference ; https://fal.ai/models/fal-ai/flux-2-trainer
- Ideogram and Recraft: https://ideogram.ai/features/api-pricing ; https://www.recraft.ai/pricing?tab=api
- Style LoRA: https://runware.ai/blog/introducing-style-lora-training ; https://tech-insider.org/train-custom-ai-image-lora-2026/
- YouTube thumbnails 4K and 50 MB: https://9to5google.com/2025/10/30/youtube-video-thumbnail-file-size-limits/ ; https://blog.youtube/news-and-events/new-features-to-help-creators/
- Banner: https://havecamerawilltravel.com/workflow/youtube-banner-size/
- Shorts: https://thumbcraft.io/youtube-shorts-thumbnail-size ; https://outfeed.ai/blog/youtube-shorts-dimensions/
- Cross-platform sizes (unread, for checking): https://buffer.com/library/ideal-cover-photo-size/ ; https://sproutsocial.com/insights/page-post-ads-specs (updated 2 November 2026)
- Gemini Omni and Veo: https://9to5google.com/2026/05/11/gemini-omni-video-model/ ; https://thenextweb.com/news/google-gemini-omni-flash-video-model-io-2026 ; https://fourweekmba.com/ai-google-cuts-gemini-omni-video-price-30-to-0-07-a-second/ ; https://apidog.com/blog/gemini-omni-1-2-flash-or-veo/
- Sora shutdown: https://engadget.com/ai/openai-is-shutting-down-its-sora-video-generation-app-211023358.html ; https://www.neowin.net/amp/openai-to-shut-down-sora-app-and-apis-as-it-shifts-focus-to-coding-ai/ ; https://www.deeplearning.ai/the-batch/openai-announced-it-would-shut-down-sora-its-once-state-of-the-art-video-model
- Runway, Kling, Luma: https://docs.dev.runwayml.com/guides/pricing/ ; https://json2video.com/video-models/kling-3.0/ ; https://json2video.com/video-models/kling-4.5/ ; https://lumalabs.ai/pricing
- Remotion: https://www.remotion.dev/docs/license/pricing ; https://socket.dev/npm/package/@remotion/web-renderer/diff/4.0.486
- Lottie and Rive: https://github.com/LottieFiles/dotlottie-web ; https://rive.app/blog/rive-as-a-lottie-alternative
- Test and Compare: https://support.google.com/youtube/answer/13861714 ; https://support.google.com/youtube/answer/16391400 ; https://developers.google.com/youtube/v3/docs/thumbnails/set
- YouTube disclosure: https://support.google.com/youtube/answer/14328491 ; https://support.google.com/youtube/answer/15447836 ; https://support.google.com/youtube/answer/15446725
- TikTok: https://newsroom.tiktok.com/more-tools-to-provide-clarity-and-control-around-ai-generated-content?lang=en-GB (20 November 2026)
- C2PA and EU: https://spec.c2pa.org/specifications/specifications/2.3/specs/_attachments/C2PA_Specification.pdf ; https://opensource.contentauthenticity.org/docs/sdk-repos/c2pa-js/ ; https://www.digicert.com/blog/why-c2pa-signing-requires-more-than-an-sdk (13 August 2026) ; https://iptc.org/news/eu-ai-transparency-code-of-practice-june-2026/
