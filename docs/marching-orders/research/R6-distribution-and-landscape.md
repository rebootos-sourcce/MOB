# R6 · Distribution, feedback and the competitive landscape

Researched 24 December 2026 for MOB Recorder.

## Read this first: how far to trust this report

WebSearch here returned page titles and links only, no page text, and WebFetch was off limits. Two marks are used:

- **[T]** = a search result title or official URL seen on 24 Dec 2026 states or implies it.
- **[U]** = UNVERIFIED. From the researcher's own knowledge (good to about mid 2026), not confirmed today. Check every [U] price, quota and limit on the linked official page before it enters code or a budget.

## 1. What each platform lets a third-party app do for one creator's own account

OAuth is a login where the platform hands the app a revocable token instead of a password. Only YouTube holds a future publish time itself; elsewhere the small server posts at the chosen minute.

| Platform | Upload video | Schedule | Read comments | Reply | Analytics | Gate | Price |
|---|---|---|---|---|---|---|---|
| YouTube | Yes | Yes, native (upload private with a publish time) [U] | Yes | Yes | Yes, separate Analytics API [U] | Unaudited projects: uploads stay locked private until a compliance audit passes [U]; audit form and audit guide exist [T] | Free. 10,000 quota units a day by default [T]; upload long cost 1,600 units, some 2026 guides report a cut [U] |
| TikTok | Yes | No, server side | No public API for organic comments on a personal account [U] | No [U] | Basic counts per video [U] | Unaudited apps post private only, comments off [T]; audit needed for public posts; a per-day post cap near 15 is reported [T, third party] | Free |
| Instagram | Yes, Reels, from a public file URL [U] | No, server side | Yes | Yes | Yes, insights | Needs a Creator or Business account. App Review for public apps; an app in development mode can serve its own owner without review [U] | Free. Publish cap about 100 a day [U]; a limit endpoint exists [T] |
| LinkedIn | Yes to own profile with the self-serve posting scope [U] | No, server side | Restricted. Reading comments on a personal profile needs a closed permission [U] | Restricted [U] | Limited for members [U] | Community Management API needs app review [T] and is aimed at company Pages and registered businesses [U] | Free |
| X | Yes | No, server side | Yes, as paid reads | Yes, as paid posts | Yes, paid | Self-serve | Pay per call in 2026 [T]. About one cent a post and half a cent a read [U] |
| Threads | Yes | No, server side | Yes | Yes, replies API documented [T] | Yes, insights [U] | Own account works as an app tester without review [U] | Free. About 250 posts and 1,000 replies a day [U] |
| Bluesky | Yes, up to 10 minutes [T] | No, server side | Yes | Yes | Counts only, no insights API [U] | None. App password or OAuth [T] | Free. Daily video cap, queryable by an upload-limits endpoint [T] |

Use here: YouTube, Threads, Bluesky, Instagram and X can close the full loop (publish, hear, answer, measure). TikTok and personal LinkedIn can publish and count, but replies stay a human tap in the native app. Virgil should say so on the card.

The YouTube compliance audit and the TikTok Direct Post audit both expect a real product with a privacy policy and a recorded demo, and take weeks [U]. Start early or rent them (section 2).

## 2. Unified posting services

A unified posting service is one API that holds the audited app on each network and posts for you.

| Service | What it is | Status | Coverage | Rough cost |
|---|---|---|---|---|
| Ayrshare | Oldest full API: post, comments, analytics, messages [T] | Shipping | All seven plus more [U] | Paid plans from roughly 100 to 150 US dollars a month [U] |
| Zernio | Newer developer API, positioned as the cheaper Ayrshare [T] | Shipping | Wide, includes Bluesky and Threads [T] | Free tier, then low monthly [U] |
| Buffer | Scheduler with an API | Shipping; plans reported at 0 to 12 dollars a month [T, third party] | Wide; comment reply thinner [U] | Low |
| Postiz | Open source scheduler you can host yourself [T] | Open, AGPL-3.0 [U] | Wide, includes TikTok and Bluesky [T] | Free self-hosted, but you then need your own audits |

Use here: rent first. One low-cost service gives public TikTok and YouTube posting with no audit. Build native adapters behind the same internal interface as audits clear, YouTube first.

## 3. Discord as the single reply desk

1. A Cloudflare Cron Trigger (a timer that wakes a Worker) polls each platform for new comments every few minutes.
2. Each comment lands in one channel as a message with three buttons: Reply, Draft with Virgil, Skip. One forum thread per published piece.
3. Reply opens a modal (a pop-up text box). On submit the Worker posts through the platform API and marks the message answered.
4. A small table maps Discord message id to platform comment id.

Discord can send button presses to a plain HTTPS address, so a Worker can run the whole bot with no always-on connection [U]. Limits: answer each interaction within 3 seconds or defer; 15 minute follow-up window; 2,000 characters a message; about 50 requests a second overall with tighter per-channel buckets [U]; official doc exists [T]. For TikTok and personal LinkedIn the button is a deep link to the native app. Shipping API, free. BUILD NEXT.

## 4. Holding keys safely for one user

- **OAuth with PKCE** (a one-time secret tying the start of a login to its finish, so a stolen code is useless). The Worker finishes the login; tokens never reach page JavaScript.
- **Encrypted token storage.** Refresh tokens sit in D1 or KV sealed with AES-GCM (Web Crypto), the sealing key held as a Worker secret.
- **Secrets.** Client secrets and model keys live as Worker secrets or in Cloudflare Secrets Store, which links to AI Gateway [T].
- **Spending caps.** Route model calls through AI Gateway, which has spend limits [T]; set the hard monthly cap in each vendor's console; add a per-day counter in the Worker.
- **One door.** Cloudflare Access in front so only the owner gets in [U]. Narrowest scopes, plus a kill switch that revokes all tokens.

Cost: Workers paid plan about 5 dollars a month [U].

## 5. Competitive landscape, late 2026

| Product | What it automates | Where it stops |
|---|---|---|
| Descript (Underlord) | Sold as an all-in-one video agent [T]: text-based edit, cleanup, clips, captions by chat | One project at a time. No campaign memory across pieces [U] |
| CapCut | Templates, captions, auto-cut agent features [T] | Template taste, not yours. Tied to TikTok's world [U] |
| Opus Clip (Agent Opus) | Clips from long video with a score; Agent Opus pitched as end-to-end video agent, July 2026 [T]; scheduler [U] | Scores for general virality, not your intention [U] |
| Riverside | Remote recording, new editor [T], auto clips and show notes [U] | Strong on capture, thin on publishing loop and replies [U] |
| Captions (Mirage) | Talking-head polish, AI avatars [U] | Single clip tool |
| Adobe Premiere and Firefly | Creative Agent across Firefly and Creative Cloud, April and June 2026 [T]; Firefly editor builds a first draft from footage, Feb 2026 [T] | Stops at export. No publishing, replies or learning from results [U] |
| DaVinci Resolve 21 and 21.1 | AI tools and a photo page, final June 2026; 21.1 adds AI assistant integration, Sept 2026 [T] | Craft tool for editors. No distribution |
| Gling, Submagic, Veed | Silence and bad-take cuts; captions and b-roll for shorts; browser editing [U] | Single-task tools, no taste memory |
| Agent editors: invideo Agent Two, Runway Agent, NemoVideo, Goldcast | Chat-driven editing and generation [T] | Mostly generate or repurpose. Not one creator's real footage across a campaign [U] |
| YouTube's own AI editing tools | Reported November 2026 [T] | Inside one platform |

The gap: every tool above works on one file or one session. None was found that holds a campaign's intention across the long piece, clips, titles, replies and results, then tunes itself to one person's accept and kick-back history. That is Virgil's ground. [U], since absence cannot be proven from titles.

## 6. Benchmarks a solo creator can use

| Measure | Reference | Source and mark |
|---|---|---|
| YouTube impressions click-through rate | Half of all channels and videos sit between 2% and 10% | YouTube Help CTR FAQ; page seen [T], figure [U] |
| Long-form retention | No official number. Common third-party band: 40% to 60% average percentage viewed | [U], third party |
| Shorts view-through | Viewed versus swiped away; third-party target 70% and up | [U] |
| Shorts view count | Since 31 March 2025 a view counts on play or replay; engaged views keeps the older measure | Change confirmed [T] |
| What platforms say they reward | YouTube: viewer satisfaction, not raw watch time. Instagram: watch time, sends per reach, likes per reach. TikTok: completion and rewatch. LinkedIn: dwell time | [U], from public statements |

Use: judge each piece against the creator's own trailing median first, these bands second.

## Ranking

**BUILD NOW:** Bluesky and Threads posting with reply reading (open, free, no audit); one rented posting service for public TikTok and YouTube; a benchmarks panel on the creator's own medians.

**BUILD NEXT (small server):** Worker with PKCE, sealed tokens, Access and spend caps; native YouTube adapter with the audit filed at once; Instagram adapter in development mode; Discord reply desk.

**FRONTIER:** Virgil drafting replies in the creator's voice with one-tap approval; a taste model trained on accept and kick-back history; retention curves and comments feeding the next piece's plan. TikTok or LinkedIn replies by unofficial routes: do not, ban risk.

## Five highest-value moves

1. Rent posting now, build native behind one interface later.
2. File the YouTube and TikTok audits this month.
3. Stand up the Worker with sealed tokens and a hard spend cap before any model call ships.
4. Make Discord the one reply desk, with Virgil drafts and human send.
5. Store every result against the campaign's intention. That record is the moat no competitor holds.

## Three traps

1. Assuming an unaudited app can post publicly. YouTube and TikTok both force private.
2. Promising replies everywhere. TikTok and personal LinkedIn do not allow it.
3. Trusting any number marked [U] in this file without opening the official page.

## Sources (all seen as search results on 24 Dec 2026; page text not opened)

- YouTube quota and compliance audits: https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits
- YouTube quota costs: https://developers.google.com/youtube/v3/determine_quota_cost
- YouTube API audit form: https://support.google.com/youtube/contact/yt_api_form
- YouTube CTR FAQ: https://support.google.com/youtube/answer/7628154
- Shorts view change (26 Mar 2025): https://techcrunch.com/2025/03/26/youtube-is-changing-how-youtube-shorts-views-are-counted
- TikTok Direct Post reference: https://developers.tiktok.com/docs/en/content-posting-api-reference-direct-post
- TikTok content sharing guidelines: https://developers.tiktok.com/docs/en/content-sharing-guidelines
- TikTok private posts explained (third party): https://dev.to/publora/why-your-tiktok-api-posts-come-out-private-with-comments-off-4k27
- TikTok 15 posts a day (third party): https://futuretweets.com/tiktok-content-posting-api-setup-2026/
- Instagram content publishing: https://developers.facebook.com/documentation/instagram-platform/content-publishing
- Instagram publishing limit: https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/content_publishing_limit
- Instagram API updates (22 Apr 2026): https://developers.facebook.com/blog/post/2026/04/22/instagram-api-updates-for-partnerships-metrics-collaboration-and-engagement/
- LinkedIn Community Management app review: https://learn.microsoft.com/en-us/linkedin/marketing/community-management-app-review
- LinkedIn Videos API: https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/videos-api
- X API pricing: https://docs.x.com/x-api/getting-started/pricing
- Threads replies: https://developers.facebook.com/documentation/threads/retrieve-and-manage-replies
- Threads API news (14 Apr 2026): https://developers.facebook.com/blog/post/2026/04/14/whats-new-in-the-threads-api/
- Bluesky upload limits: https://docs.bsky.app/docs/api/app-bsky-video-get-upload-limits
- Bluesky rate limits: https://docs.bsky.app/docs/advanced-guides/rate-limits
- Bluesky 10-minute video: https://engadget.com/2244638/bluesky-now-supports-10-minute-videos-larger-file-sizes/
- Ayrshare pricing: https://ayrshare.com/pricing
- Ayrshare vs Zernio: https://www.ayrshare.com/compare/ayrshare-vs-zernio/
- Buffer on multi-platform APIs: https://buffer.com/resources/social-media-api-multi-platform-posting/
- Buffer pricing (third party): https://zernio.com/blog/buffer-pricing.md
- Three-way price check (30 Oct 2026): https://www.upload-post.com/ayrshare-vs-zernio-vs-blotato/
- Postiz comparison: https://postiz.com/compare/ayrshare/zernio
- Discord rate limits: https://docs.discord.com/developers/topics/rate-limits
- Cloudflare AI Gateway spend limits: https://blog.cloudflare.com/ai-gateway-spend-limits/
- Cloudflare Secrets Store: https://developers.cloudflare.com/secrets-store
- Secrets Store with AI Gateway (25 Aug 2025): https://developers.cloudflare.com/changelog/2025-08-25-secrets-store-ai-gateway
- Descript Underlord: https://www.descript.com/underlord
- Agent Opus (Jul 2026): https://mer.vin/2026/07/agent-opus-explained-opusclip-end-to-end-ai-video-agent/
- Adobe Creative Agent (Apr 2026): https://news.adobe.com/news/2026/04/adobe-new-creative-agent
- Adobe agent expansion (Jun 2026): https://news.adobe.com/news/2026/06/adobe-unveils-major-expansion
- Firefly first draft (25 Feb 2026): https://techcrunch.com/2026/02/25/adobe-fireflys-video-editor-can-now-automatically-create-a-first-draft-from-footage
- DaVinci Resolve 21 (14 Apr 2026): https://www.blackmagicdesign.com/media/partial/release/20260414-01
- DaVinci Resolve 21.1 (8 Sep 2026): https://www.blackmagicdesign.com/media/partial/release/20260908-03
- Resolve 21 final (3 Jun 2026): https://petapixel.com/2026/06/03/davinci-resolve-21-officially-released-with-new-photo-editing-ai-tools-and-much-more/
- Riverside new editor: https://riverside.com/university-videos/new-editor
- CapCut auto-cut agents: https://www.capcut.com/resource/top-5-autocut-agents-with-automatic-captions
- invideo Agent Two: https://invideo.io/news/introducing-agent-intelligence-invideo-agent-two/
- Runway Agent: https://www.producthunt.com/posts/runway-agent
- a16z on agentic video editing: https://a16z.com/its-time-for-agentic-video-editing/
- YouTube AI editing tools (24 Nov 2026): https://nokiamob.net/2026/11/24/what-youtubes-new-ai-editing-tools-mean-for-creators/
