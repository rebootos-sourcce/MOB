# R6 · Distribution, feedback and the competitive landscape

Researched 24 to 25 December 2026. Figures were read this session from the pages in Sources unless marked UNVERIFIED, which means no primary page was opened for it (page fetching was cut off partway). Treat those as leads to check.

## 1. What each platform lets a third-party app do for one creator's own account

All seven are shipping products. Every call runs from the small server, because it needs stored tokens.

| Platform | Upload video | Schedule | Read comments | Reply | Analytics | Gate | Limits | Price |
|---|---|---|---|---|---|---|---|---|
| YouTube | Yes | Yes, a publish time on a private video (UNVERIFIED) | Yes, 1 unit per call | Yes, 50 units per reply | Yes, Analytics API; retention curve UNVERIFIED | None at default quota | 10,000 units a day plus 100 uploads a day. Thumbnail 50 units, captions 400 | Free |
| TikTok | Yes | App holds the post (UNVERIFIED) | No comment scope exists | No | Per-video counts only, per a third-party guide | Audit. Unaudited apps post private only | About 15 posts a day per creator; 6 post starts a minute | Free |
| Instagram | Yes, Reels and Stories, professional account only | App holds the post | Yes | Yes | Yes. April 2026 added saves, shares, reposts | Own account as app admin works without review (third-party guide, UNVERIFIED on Meta's page) | Meta's page says 100 posts per 24 hours in one place, 50 in another | Free |
| LinkedIn | Yes, to a personal profile | UNVERIFIED | No. The member read permission is closed to new requests | Blind without read access | Behind the vetted Community Management product | Development tier, then a screencast review | Development tier: 500 requests per app, 100 per member | Free |
| X | Yes | UNVERIFIED | Yes, paid | Yes, paid | Counts on own posts (UNVERIFIED) | Paid developer account | 100 posts per 15 minutes (third-party) | $0.015 a post, $0.20 with a link, $0.005 per post read, $0.001 per owned read. No free tier (third-party) |
| Threads | Yes, up to 5 minutes and 1 GB | App holds the post | Yes | Yes | UNVERIFIED | Meta review for other people's accounts | 250 posts and 1,000 replies per 24 hours | Free |
| Bluesky | Yes, MP4 up to 300 MB (third-party) | App holds the post | Yes (UNVERIFIED) | Yes | Counts only (UNVERIFIED) | None | 5,000 write points an hour (third-party); daily video cap, number not found | Free |

Three facts change the plan:

- YouTube is easier than most guides say. Google's quota page (stamped 3 December 2026) prices an upload at 1 unit inside a 100 a day upload bucket. Google's audit page (stamped 23 November 2026) says uploads from unaudited projects are no longer locked to private. Third-party guides still repeat the old 1,600 unit figure.
- TikTok and LinkedIn are the two walls. TikTok has no comment access at all for organic posts and forces private posting until audit. LinkedIn will not grant comment reading to a new solo app.
- X is the only one that charges, and a post holding a link costs thirteen times a plain one.

## 2. Unified posting services

A unified posting service is one paid API that has already passed each platform's review and posts on your behalf.

| Service | Status | Price read this session | Covers | Note |
|---|---|---|---|---|
| Zernio | Shipping API | First 2 accounts free, accounts 3 to 10 at $6 each a month. Seven accounts is $30 | All seven platforms; comments and analytics included at no meter | X calls billed through at X's rates |
| Buffer | Shipping app with API on every plan | Free for 3 channels; Essentials $6 a channel a month. Seven is $42 | Six of the seven plus YouTube Shorts only; comment inbox included | Free plan allows 1,000 API requests per channel a month |
| Ayrshare | Shipping API | Premium $149 a month | 14 networks, comments, basic analytics | Priced for agencies |
| Postiz | Open source, AGPL-3.0, or hosted | Self-host free; hosted from $29 a month for 5 channels | Wide list | Self-hosting means you still pass every platform review yourself |

Whether any returns TikTok or LinkedIn comments is UNVERIFIED. Test on a free account first.

## 3. Discord as the single reply desk

A bot posts each new comment into one channel as a card with a Reply button; the button opens a text box (a modal), and the server sends the typed reply to the source platform.

- Buttons and modals arrive as interactions, which need no message content intent (the permission to read ordinary messages).
- Discord can deliver interactions to a plain web address, so a Cloudflare Worker can be the whole bot with no always-on connection. The three second deadline to acknowledge an interaction is from memory, UNVERIFIED.
- Limit: 50 requests a second per bot, far above one creator's needs.
- Intake: webhooks where offered (Instagram comments, Threads replies), a timed poll elsewhere. A YouTube poll every 5 minutes costs under 300 units a day.
- Virgil drafts, the creator approves in Discord. Keep that step: an auto-sent reply is a message in his name.

## 4. Holding keys safely on a small server

- OAuth with PKCE (a sign-in method where the app proves it started the login with a one-time secret, so a stolen code is useless). Bluesky's OAuth requires it; use it for all of them.
- The browser never sees a token. Refresh tokens are encrypted with AES-GCM before storage in D1 or a Durable Object; the encryption key lives only as a Worker secret.
- Workers: free tier 100,000 requests a day; paid is $5 a month with 10 million requests included.
- Cloudflare Spend Management (beta since 13 November 2026) sets a hard limit that pauses Workers and Durable Objects when hit. X's console has its own spend limit.
- Model calls: set the provider's monthly limit, and keep a second counter in a Durable Object that refuses calls past a daily dollar figure.

## 5. Competitive landscape

| Product | What it automates (verified this session) | Where it stops |
|---|---|---|
| Descript Underlord | Agent that reads script and video, writes scripts, bulk edits, clips, show notes, audio repair. $16 to $24 a month billed yearly | Its page names no publishing, no comments, no taste memory |
| Opus Clip and Agent Opus | Prompted clip finding, captions, reframing, video from a prompt, publish and schedule, API and an MCP server with 29 tools | Clip level only; no comments or learning loop on its page |
| Adobe Premiere and Firefly | Assistant sorts bins, renames, marks interviews, builds a starting cut (public beta, June 2026). Firefly assistant chains tools and is said to learn preferences over time. Generated video and sound in the timeline announced November 2026 | No posting to social stated; the preference learning is a claim with no detail |
| DaVinci Resolve 21.1 | Built-in MCP server (September 2026, Studio only) so an outside assistant can organise media, cut highlights and batch render | It is a socket, not a guide. Python scripting moved to the paid edition |
| Eddie AI, Cardboard, Mosaic | Agent editors; Eddie builds rough cuts from hours of footage (headlines only, UNVERIFIED) | Eddie stops at the rough cut |
| CapCut, Riverside, Captions, Gling, Submagic, Veed | UNVERIFIED, from memory: templates and captions (CapCut, Submagic, Captions), record then clip (Riverside), silence and bad-take removal (Gling), browser editor (Veed) | Each owns one stage |

The open ground: nothing verified carries one intention across a long piece, its clips, packaging, replies and the next piece, and nothing shows a taste model built from one person's kept and rejected edits. Adobe is the nearest claim. Absence from a marketing page is not proof.

## 6. Benchmarks a solo creator can use

| Measure | Number | Source and weight |
|---|---|---|
| YouTube click-through rate | YouTube's own worked example: 9% at 10,000 impressions falling to 3.5% at 100,000, described as healthy | YouTube Help. Strong |
| CTR range for half of channels | 2% to 10% | From memory; the page would not open. UNVERIFIED |
| Long-form retention | About 30% average viewed is a good target at 6 to 9 minutes; platform average in the low to mid 20s; hold 60% past 30 seconds | vidIQ, mostly its own channel. Weak |
| Shorts retention | 73.6% average viewed on vidIQ's own Shorts | One channel. Weak |
| Shorts view-through (viewed against swiped away) | No published norm found; YouTube gives none | Compare against your own Shorts of like length |
| Timing | 83% of interactions land in the first 10 days; the Shorts feed is 61% of views | Metricool, 799,718 videos, July 2026 |

YouTube says it rewards long-term viewer satisfaction, read from watch time, share watched, survey answers, likes, shares and not-interested taps; publish time does not change long-term results, and steady quality beats frequency. Instagram's and TikTok's stated signals are UNVERIFIED.

## Ranking

- BUILD NOW: export a ready-to-post package per platform for manual upload; score each piece against the creator's own past numbers.
- BUILD NEXT: the small server with PKCE logins; direct YouTube and Bluesky; one unified service for the rest; the Discord reply desk; spend fuses.
- FRONTIER: campaign memory and a personal taste model; own TikTok audit; an MCP bridge so Virgil can drive Resolve or Premiere for finishing.

## Five highest-value moves

1. Build YouTube direct first. It is free, unaudited at this scale, and covers all five jobs.
2. Rent one unified service (Zernio at about $30 a month, or Buffer) for the rest instead of five reviews.
3. Make Discord the reply desk, with Virgil drafting and the creator approving.
4. Store every result as a record tied to the campaign's intention. That record is the product nobody else has.
5. Put both spend fuses in before the first model call or X post.

## Three traps

1. Trusting guides over platform pages. The YouTube quota figure most guides print is out of date.
2. Promising one inbox for all seven. TikTok has no comment access and LinkedIn's is closed.
3. Steering by public averages. They are thin and self-reported; the creator's own baseline is the only honest yardstick.

## Sources

Opened this session (date on page where shown):

- https://developers.google.com/youtube/v3/determine_quota_cost (updated 2026-12-03)
- https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits (updated 2026-11-23)
- https://developers.tiktok.com/docs/en/content-sharing-guidelines (updated 2026-08-04)
- https://developers.tiktok.com/doc/tiktok-api-scopes/ (2026, no day)
- https://dev.to/uplonic/tiktok-content-posting-api-rules-and-pitfalls-in-2026-4c50 (2026-12-21)
- https://zernio.com/blog/tiktok-api.md (updated 2026-08-27, vendor)
- https://developers.facebook.com/docs/instagram-platform/content-publishing/ (no date)
- https://developers.facebook.com/blog/post/2026/04/22/instagram-api-updates-for-partnerships-metrics-collaboration-and-engagement/ (2026-04-22)
- https://zernio.com/blog/instagram-graph-api.md (updated 2026-12-01, vendor)
- https://learn.microsoft.com/en-us/linkedin/marketing/community-management/community-management-overview (no date)
- https://zernio.com/blog/linkedin-posting-api.md (updated 2026-12-01, vendor)
- https://docs.x.com/x-api/getting-started/pricing.md (no date)
- https://www.upload-post.com/x-api-pricing/ (checked 2026-09-28, vendor)
- https://developers.facebook.com/docs/threads/overview (no date)
- https://developers.facebook.com/blog/post/2026/04/14/whats-new-in-the-threads-api/ (2026-04-14)
- https://www.socialync.io/blog/bluesky-api-posting-guide-2026.md (2026-11-27, vendor)
- https://www.ayrshare.com/pricing.md (modified 2026-11-27)
- https://zernio.com/pricing.md (prices checked 2026-11-24)
- https://buffer.com/pricing.md (no date)
- https://www.socialync.io/compare/postiz.md (November 2026, a competitor's page)
- https://www.upload-post.com/ayrshare-pricing/ (2026-12-23, vendor)
- https://docs.discord.com/developers/topics/rate-limits.md (no date)
- https://docs.discord.com/developers/gateway/you-might-not-need-a-privileged-intent.md (no date)
- https://blog.cloudflare.com/spend-management/ (2026-11-13)
- https://developers.cloudflare.com/workers/platform/pricing/index.md (no date)
- https://www.descript.com/agent (no date)
- https://www.opus.pro/llms.txt (updated August 2026)
- https://news.adobe.com/news/2026/06/adobe-unveils-major-expansion (2026-06-18)
- https://digitalproduction.com/2026/11/10/adobe-max-2026-ai-video-audio-premiere-creative-agent.md (2026-11-10, preview only)
- https://www.cined.com/davinci-resolve-21-1-released-ai-assistant-integration-via-mcp-individual-hdr-trims-and-python-scripting-moves-to-studio/ (2026-09-09)
- https://a16z.com/its-time-for-agentic-video-editing/ (2026-01-21)
- https://support.google.com/youtube/answer/16533387 (no date)
- https://support.google.com/youtube/answer/16767369 (no date)
- https://vidiq.com/blog/post/increase-audience-retention-youtube/ (updated 2026-06-29)
- https://metricool.com/press-release-youtube-study-2026/ (2026-07-28)
- https://www.bytecap.io/research/youtube-shorts-retention-benchmarks (2026-07-17)

Could not open (claims that lean on them are marked UNVERIFIED):

- https://bsky.network/docs/advanced-guides/rate-limits/ (Bluesky rate limits; blocked)
- https://support.google.com/youtube/answer/7628154 (YouTube CTR FAQ; blocked)
- https://transparency.meta.com/features/explaining-ranking/ig-feed (returned no content)
- Search headlines only, not opened: Y Combinator launch page for Cardboard, Hacker News launch for Mosaic, nofilmschool and RedShark pieces on Eddie AI, and all pages for CapCut, Riverside, Captions, Gling, Submagic and Veed.
