# R6 · Distribution, feedback and the competitive landscape

Researched 24 to 25 December 2026. Every figure below was read this session from the page named in Sources, unless marked UNVERIFIED. UNVERIFIED means I could not open a primary page for it (page fetching was cut off partway through), so treat it as a lead to check, not a fact.

## 1. What each platform lets a third-party app do for one creator's own account

All seven are shipping products. All calls must run from the small server, never from the browser page, because they need stored tokens.

| Platform | Upload video | Schedule | Read comments | Reply | Analytics | Gate | Limits | Price |
|---|---|---|---|---|---|---|---|---|
| YouTube | Yes | Yes, by setting a publish time on a private video (UNVERIFIED this session) | Yes, 1 unit per call | Yes, 50 units per reply | Yes, separate Analytics API; retention curve UNVERIFIED | None at default quota. Audit only to ask for more | 10,000 units a day plus its own bucket of 100 uploads a day. Thumbnail 50 units, caption track 400 | Free |
| TikTok | Yes | No native field found; the app holds the post and fires it (UNVERIFIED) | No comment scope exists in the scope list | No | Per-video counts only (views, likes, comments, shares) per a third-party guide; no retention | Audit required. Unaudited apps post private only, to 5 accounts a day | About 15 posts a day per creator; 6 post starts a minute | Free |
| Instagram | Yes, Reels and Stories, professional account only | No native field; the app holds the post | Yes | Yes | Yes. April 2026 added saves, shares and reposts counts | App review for other people's accounts. Own account as app admin works in development mode (third-party guide, UNVERIFIED on Meta's page) | Meta's own page gives 100 posts per 24 hours in one section and 50 in another | Free |
| LinkedIn | Yes, to a personal profile | No native field found (UNVERIFIED) | Not for a solo developer. The member read permission is closed to new requests | Write permission covers commenting, but without read access it is blind | Member post and video analytics sit behind the vetted Community Management product | Two tiers. Development tier first, then a screencast review for Standard | Development tier: 500 requests per app, 100 per member | Free |
| X | Yes | No native field found (UNVERIFIED) | Yes, paid per item | Yes, paid | Counts on own posts as cheap owned reads (detail UNVERIFIED) | None beyond a paid developer account | Third-party figure: 100 posts per 15 minutes per user | Pay per use: $0.015 per post, $0.20 if the post holds a link, $0.005 per post read, $0.001 per owned read, $0.010 for a reply to someone who mentioned you. No free tier per a third-party page |
| Threads | Yes, up to 5 minutes and 1 GB | No native field; the app holds the post | Yes | Yes | Insights permission and metric list UNVERIFIED | Meta app review for other people's accounts | 250 posts and 1,000 replies per 24 hours | Free |
| Bluesky | Yes, MP4 up to 300 MB per a third-party guide | No native field; the app holds the post | Yes, through notifications (UNVERIFIED) | Yes | Counts only, no analytics product (UNVERIFIED) | None. Open network | 5,000 write points an hour per a third-party guide; a daily video cap exists, number not found | Free |

Three facts change the plan:

- YouTube is easier than most guides say. Google's quota page (stamped 3 December 2026) prices an upload at 1 unit inside a 100 a day upload bucket. Google's audit page (stamped 23 November 2026) says uploads from unaudited projects are no longer locked to private. Third-party guides still repeat the old 1,600 unit figure.
- TikTok and LinkedIn are the two walls. TikTok has no comment access at all for organic posts and forces private posting until audit. LinkedIn will not grant comment reading to a new solo app.
- X is the only one that charges. Posting a link costs thirteen times a plain post, so put links in a reply or the profile.

## 2. Unified posting services

A unified posting service is one paid API that has already passed each platform's review and posts on your behalf.

| Service | Status | Price read this session | Covers | Note |
|---|---|---|---|---|
| Zernio | Shipping API | First 2 accounts free, accounts 3 to 10 at $6 each a month. Seven accounts is $30 | All seven platforms; comments and analytics included at no meter | X calls billed through at X's rates |
| Buffer | Shipping app with API on every plan | Free for 3 channels; Essentials $6 a channel a month. Seven is $42 | Six of the seven plus YouTube Shorts only; comment inbox included | Free plan allows 1,000 API requests per channel a month |
| Ayrshare | Shipping API | Premium $149 a month | 14 networks, comments, basic analytics | Priced for agencies |
| Upload-Post | Shipping API | Free for 10 uploads a month; $24 a month unlimited | Claims 22 platforms | Figures from its own page |
| Postiz | Open source, AGPL-3.0, or hosted | Self-host free; hosted from $29 a month for 5 channels | Wide list | Self-hosting means you still pass every platform review yourself |

Whether any of them returns TikTok or LinkedIn comments is UNVERIFIED. Test that with a free account before committing.

## 3. Discord as the single reply desk

What it is: a bot that posts each new comment from every platform into one Discord channel as a card with a Reply button; the button opens a text box (a modal), and the server sends the typed reply back to the source platform.

How it fits Discord's current rules:

- Buttons, modals and slash commands arrive as interactions, which do not need the message content intent (the permission to read ordinary messages). A bot under 10,000 users can switch privileged intents on itself anyway.
- Discord can deliver interactions to a plain web address, so a Cloudflare Worker can be the whole bot with no always-on connection. The three second deadline to acknowledge an interaction is from memory, UNVERIFIED.
- Limits: 50 requests a second per bot; interaction replies sit outside that cap. One creator will never reach it.
- Intake: webhooks where offered (Instagram comments, Threads replies and mentions), a timed poll elsewhere. YouTube comment polling costs 1 unit a call, so a poll every 5 minutes is under 300 units a day.
- Virgil drafts the reply, the creator approves or edits in Discord. Keep the approval step: an auto-sent reply is a message sent in his name.

## 4. Holding keys safely on a small server

- OAuth with PKCE (a sign-in method where the app proves it started the login with a one-time secret, so a stolen code is useless). Bluesky's OAuth requires it; use it for all of them.
- The browser never sees a token. Refresh tokens are encrypted with AES-GCM before storage in D1 or a Durable Object; the encryption key lives only as a Worker secret.
- Workers: free tier 100,000 requests a day; paid is $5 a month with 10 million requests included.
- Cloudflare Spend Management (beta since 13 November 2026) sets a hard limit that pauses Workers and Durable Objects when hit. X's console has its own spend limit.
- Model calls: set the provider's monthly limit, and keep a second counter in a Durable Object that refuses calls past a daily dollar figure. Two fuses, because the provider's one updates late.
- Google test-mode logins expiring after 7 days is from memory, UNVERIFIED. Check before the demo.

## 5. Competitive landscape

| Product | What it automates (verified this session) | Where it stops |
|---|---|---|
| Descript Underlord | Agent that reads script and video, writes scripts, bulk edits, clips, show notes, audio repair. $16 to $24 a month billed yearly | Its page names no publishing, no comments, no taste memory |
| Opus Clip and Agent Opus | Prompted clip finding, captions, reframing, video from a prompt, publish and schedule, API and an MCP server with 29 tools | Clip level only; no comments or learning loop on its page |
| Adobe Premiere and Firefly | Assistant sorts bins, renames, marks interviews, builds a starting cut (public beta, June 2026). Firefly assistant chains tools and is said to learn preferences over time. Generated video and sound in the timeline announced November 2026 | No posting to social stated; the preference learning is a claim with no detail |
| DaVinci Resolve 21.1 | Built-in MCP server (September 2026, Studio only) so an outside assistant can organise media, cut highlights and batch render | It is a socket, not a guide. Python scripting moved to the paid edition |
| Eddie AI | Rough cuts from hours of footage; a marketplace of editing agents (headline only) | Stops at the rough cut |
| Cardboard, Mosaic | Agent editors from Y Combinator (headline only, UNVERIFIED) | Unknown |
| CapCut, Riverside, Captions (now Mirage), Gling, Submagic, Veed | UNVERIFIED this session. From memory: templates and captions (CapCut, Submagic, Captions), record then clip (Riverside), silence and bad-take removal (Gling), browser editor (Veed) | Each owns one stage |

The open ground: nothing I could verify carries one intention across a long piece, its clips, its packaging, its replies and the next piece, and nothing shows a taste model built from one person's kept and rejected edits. Adobe is the nearest claim. Absence from a marketing page is not proof, so call this unoccupied as far as verified.

## 6. Benchmarks a solo creator can use

| Measure | Number | Source and weight |
|---|---|---|
| YouTube click-through rate | YouTube's own worked example: 9% at 10,000 impressions falling to 3.5% at 100,000, described as healthy | YouTube Help. Strong |
| CTR range for half of channels | 2% to 10% | From memory; the page would not open. UNVERIFIED |
| Long-form retention | About 30% average viewed is a good target at 6 to 9 minutes; platform average in the low to mid 20s; hold 60% past 30 seconds | vidIQ, mostly its own channel. Weak |
| Shorts retention | 73.6% average viewed on vidIQ's own Shorts | One channel. Weak |
| Shorts view-through (viewed against swiped away) | No published norm found; YouTube gives none | Compare against your own Shorts of like length |
| Timing | 83% of interactions land in the first 10 days; the Shorts feed is 61% of views | Metricool, 799,718 videos, July 2026 |

What YouTube says it rewards: long-term viewer satisfaction, read from watch time, share of video watched, survey answers, likes, shares and not-interested taps. It says publish time does not change long-term results and steady quality beats frequency. Instagram's and TikTok's stated signals are UNVERIFIED this session.

## Ranking

- BUILD NOW: export a ready-to-post package per platform (file, title, caption, tags, thumbnail) for manual upload; score every piece against the creator's own past numbers, not a public norm.
- BUILD NEXT: the small server with PKCE logins; direct YouTube and Bluesky; one unified service for the rest; the Discord reply desk; spend fuses.
- FRONTIER: campaign memory and a personal taste model; own TikTok audit; an MCP bridge so Virgil can drive Resolve or Premiere for finishing.

## Five highest-value moves

1. Build YouTube direct first. It is free, unaudited at this scale, and has upload, schedule, comments, replies and analytics.
2. Rent one unified service (Zernio at about $30 a month, or Buffer) for TikTok, Instagram, LinkedIn, Threads and X instead of five reviews.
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
