# R1 · Intelligence layer and content mining

Research date: 24 December 2026. Lane: the brain behind Virgil, and how it mines and organises recordings.
Every claim was checked by search on this date unless marked UNVERIFIED. Cost sums are my own arithmetic from listed prices.

## 1. Agent-driven editing: what is real

The pattern that every serious system now shares: the model never touches pixels. It reads a text index of the footage (transcript plus shot captions with timestamps), writes a plan as structured data, calls named tools to carry it out, and a critic pass scores the result and sends it back for another round.

| System | What it is | Status | Runs where | Source |
|---|---|---|---|---|
| Descript Underlord | Chat co-editor that reads the script, watches the video and applies edits; edits can be saved as reusable skills; also reachable by MCP and API | Shipping. Free tier, then 16 to 35 USD per month tiers with AI credits | Vendor cloud | [S1] [S2] |
| Adobe Premiere AI Assistant | Assistant that sorts bins, renames clips, finds interview questions, adds markers, builds a starting assembly | Public beta since 18 June 2026 | Desktop app plus cloud | [S3] |
| Auto-Director | Four roles (planner, material indexer, editor, critic) with a revise loop capped at three rounds; its judge scored it 4.19 against 4.62 for human editors | Research only, no code or licence named | Paid model API (Gemini 3.1 Pro) | [S4] |
| VideoAgent (HKUDS) | Storyboard per shot, retrieval by embeddings, about thirty tool agents wired into a task graph | Open code, non-commercial research use only | Server | [S5] |
| Aurora | Planner model that turns a loose request into a full edit plan for a generative video model | Research only, tools not named (UNVERIFIED detail) | Server with GPU | [S6] |

Use here: MOB Recorder already has the hard part, an edit expressed as kept ranges. Make that the Edit Decision List (a plain list of in and out times plus operations) and expose each existing function as a tool: cut range, remove fillers, set caption style, pick clip, set title, pick thumbnail frame, queue render. Virgil then plans, calls tools, and a second cheap pass critiques before the review queue sees it. The Auto-Director ablation is the lesson to steal: pass scenes that clear the bar, freeze them, rework only the failures.

## 2. Models, prices, and what accepts video

Anthropic lineup, from the official model and pricing pages [S7] [S8]. Prices are USD per million tokens, input then output.

| Model | API ID | Price | Context | Batch price |
|---|---|---|---|---|
| Claude Fable 5.2 | claude-fable-5-2 | 8 / 40 | 1M | 4 / 20 |
| Claude Opus 5.6 | claude-opus-5-6 | 4 / 20 | 1M | 2 / 10 |
| Claude Sonnet 5.6 | claude-sonnet-5-6 | 2 / 10 | 1M | 1 / 5 |
| Claude Haiku 5.5 | claude-haiku-5-5 | 0.10 / 0.50 up to 100k prompt tokens, 0.50 / 2.50 above | 1M | half of standard |

- Input types: text and images. The docs list no video or audio input [S7] [S9]. Claude sees video only as sampled frames plus a transcript.
- Image cost: tokens equal width over 28 times height over 28, rounded up; up to 600 images per request on 1M models [S9]. A 640 by 360 frame is about 299 tokens, so 100 frames on Sonnet 5.6 costs about 6 cents.
- Prompt caching (reusing an unchanged prompt prefix at a discount): reads cost 0.05 times input on Opus 5.6 and Sonnet 5.6, writes 1.25 times for five minutes or 2 times for one hour, four breakpoints, 512 token minimum on current models [S8] [S10].
- Batch API: half price, asynchronous [S8]. Right for overnight library mining.
- Memory tool (memory_20250818): Claude asks to read and write files under a memories folder; your code does the storage [S11]. This fits a browser app, since the store can be IndexedDB.
- Claude Agent SDK: Python and TypeScript library that runs the Claude Code agent loop with tools, hooks, subagents, skills and MCP; it runs a binary, so it needs a server process, not a browser page. Managed Agents is the hosted version at 0.08 USD per session hour plus tokens [S8] [S12].
- MCP (Model Context Protocol, the open standard for plugging tools into models): the 28 July 2026 spec made the core stateless request and response, which suits a small serverless endpoint [S13].
- Calling the API straight from the page would expose the key. Plan a thin proxy. Whether direct browser calls are officially supported was not checked: UNVERIFIED.

Models that take long video directly:

| Model | Video handling | Price | Source |
|---|---|---|---|
| Google Gemini (all models; agentic video mode on 3.8 Flash, 3.6 Flash, 3.5 Flash Lite) | About 100 tokens per second at low resolution, 300 at high; up to 3 hours low or 1 hour high in a 1M window; 1 frame per second default; files to 20 GB on paid tier; MM:SS timestamps | 3.8 Flash input 0.75 per million through 31 Dec 2026, then 1.50; 3.5 Flash-Lite 0.30; Gemini 4 tiers 1.50 to 6.00 (Vertex list prices) | [S14] [S15] |
| TwelveLabs Pegasus 1.6 | Video to text analysis | 1.75 USD per hour of video | [S16] |

My arithmetic: one hour of video at low resolution is about 360k tokens, so about 27 cents on Gemini 3.8 Flash today and about 54 cents from January. The Google AI Studio pricing page was blocked to me, so Gemini figures come from the Vertex page and may differ slightly on the consumer API: treat as UNVERIFIED for AI Studio.

## 3. Learning one person's taste without training

| Technique | Plain meaning | Status | Source |
|---|---|---|---|
| Preference inference from edits (PRELUDE and CIPHER) | When the owner changes a draft a lot, ask the model to write down the rule that explains the change; store rule with context; later fetch the rules from the most similar past jobs | Research, NeurIPS 2024; cut later edits 31 to 73 percent in tests | [S17] |
| Memory files | Plain files the model reads at task start and updates at the end | Shipping, no beta header | [S11] |
| Saved skills | A good edit stored as a named recipe and replayed | Shipping in Descript since Nov 2026 | [S1] |
| Stored examples | A handful of accepted and rejected clips with reasons placed in the cached prompt | Standard practice | [S10] |
| Regression set | Past kick-backs kept as test cases; every new draft is checked against them before review | Practice, inferred from the critic loops in [S4] | [S4] |

Use here: every kick-back in the review queue is a training signal. Log the draft, the correction and the context. Infer a one-line rule. Keep rules in three piles: hard rules (always), style rules (retrieved by similarity), and one-offs (expire).

## 4. Mining long recordings

- Clip selection as a trained task: Repurpose-10K learns from 120,925 creator-approved clips using frame, sound and caption features; even the best model scores low on exact boundary overlap, which says boundaries need a human or a second pass [S18]. Research only, licence not stated.
- Virality score: OpusClip rates 0 to 99 on hook, flow, value and trend, with weights undisclosed [S19]. Shipping, paid plans. It is a rubric, not a prediction. The same four-part rubric can be scored by Haiku 5.5 for a fraction of a cent per candidate.
- Chaptering (splitting into titled sections): Chapter-Llama feeds a timestamped transcript plus captions of a few chosen frames to a language model and nearly doubled the earlier score [S20]. A 2026 study found pauses are the strongest sound cue for chapter breaks, and that asking a model for raw timestamps is weak while aligning its text back to word times is strong [S21].
- Multimodal embeddings (number lists that place text, picture and sound in one searchable space): Gemini Embedding 2 takes text, image, video, audio and PDF, 128 to 3,072 dimensions, about 0.20 USD per million tokens, video segments reported at up to 120 seconds (third-party figure, UNVERIFIED) [S22] [S23]. TwelveLabs Marengo 3.5 is 0.26 per million video tokens [S16].
- Quotes and hooks: no dedicated verified model. Use the transcript with word times, ask for candidates as exact word ranges, then snap to the nearest pause using the silence detector already built.

## 5. Organising a growing library

| Tool | What it does | Status | Runs where | Source |
|---|---|---|---|---|
| sqlite-vec | Vector search inside SQLite; stores float, 8-bit and 1-bit vectors | Open, MIT or Apache 2.0, still before version 1 (version number UNVERIFIED) | Browser by WebAssembly, or small server | [S24] |
| Transformers.js v4 | Runs models in the page on the graphics card; text embedding models about four times faster than before | Open, released 9 Feb 2026 | Browser | [S25] |
| Perceptual hashing | A short fingerprint per frame so near-identical takes match | Open libraries, mostly Python (videohash) | Server, or hand-rolled on canvas | [S26] |

Which image and audio embedding models run well in the browser under v4 was not confirmed this pass: UNVERIFIED.

## Ranking

BUILD NOW
1. Edit Decision List plus tool schema for every existing function.
2. Transcript-only mining with Haiku 5.5: chapters, quotes, hook candidates, four-part rubric score, snapped to pauses.
3. Text embeddings in the page (Transformers.js) plus sqlite-vec in WebAssembly for library search and topic clustering.
4. Correction log and rule files using the memory tool pattern.

BUILD NEXT
5. Thin proxy, then Virgil as a planner and critic loop on Sonnet 5.6 with cached taste prompt; Opus 5.6 for hard calls.
6. Frame sampling to Claude for thumbnail and shot judgement.
7. Gemini Flash as the eyes: one pass per recording that returns shot captions and visual events with timestamps.
8. Nightly Batch runs over the back catalogue.
9. MCP server so outside assistants can drive the studio.

FRONTIER
10. Multimodal embeddings for search by look and sound across the whole library.
11. A trained clip selector on the owner's own approve and reject history.
12. Generative edit planners in the Aurora mould.

## Five highest-value moves

1. Make the Edit Decision List the single contract. Every agent, tool and render reads and writes it.
2. Index every recording as text once (words with times, pauses, shot captions). All mining runs on that index.
3. Turn each kick-back into a stored rule and a regression case.
4. Split the brains by price: Haiku scores, Sonnet plans, Opus arbitrates, Gemini watches.
5. Keep the library local first: SQLite with vectors in the browser, sync later.

## Three traps

1. Trusting a virality number. Vendors do not disclose the weights and research shows weak boundary accuracy. Score against the owner's own history.
2. Sending raw video to a model on every question. Watch once, store the text index, reuse it with caching.
3. Building on the Agent SDK inside the page. It needs a server process. In the browser, write the tool loop by hand against the Messages API through a proxy.

## Sources

- [S1] Descript updates, post dated 3 Nov 2026: https://www.descript.com/blog/article/descript-updates-oct-2026
- [S2] Descript agent page, copyright 2026: https://www.descript.com/agent
- [S3] Adobe newsroom, 18 Jun 2026: https://news.adobe.com/news/2026/06/adobe-unveils-major-expansion
- [S4] Auto-Director, arXiv 2610.28346 (2026, exact date not on page): https://arxiv.org/pdf/2610.28346
- [S5] VideoAgent, arXiv 2606.23327v2, 3 Jul 2026: https://arxiv.org/pdf/2606.23327
- [S6] Aurora, arXiv 2605.18748, 18 May 2026: https://arxiv.org/abs/2605.18748
- [S7] Claude models overview, seen 24 Dec 2026: https://platform.claude.com/docs/en/models/overview
- [S8] Claude pricing, seen 24 Dec 2026: https://platform.claude.com/docs/en/about-claude/pricing
- [S9] Claude vision docs, seen 24 Dec 2026: https://platform.claude.com/docs/en/build-with-claude/vision
- [S10] Claude prompt caching docs, seen 24 Dec 2026: https://platform.claude.com/docs/en/build-with-claude/prompt-caching
- [S11] Claude memory tool docs, seen 24 Dec 2026: https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool
- [S12] Claude Agent SDK overview, seen 24 Dec 2026: https://code.claude.com/docs/en/agent-sdk/overview
- [S13] MCP specification post, 28 Jul 2026: https://blog.modelcontextprotocol.io/posts/2026-07-28/
- [S14] Gemini video understanding docs, copy retrieved 2 Nov 2026: https://ai.google.dev/gemini-api/docs/video-understanding.md.txt
- [S15] Vertex AI pricing, seen 24 Dec 2026 (page truncated): https://cloud.google.com/vertex-ai/generative-ai/pricing
- [S16] TwelveLabs pricing, copyright 2026: https://twelvelabs.io/pricing
- [S17] PRELUDE and CIPHER, arXiv 2404.15269v3, 23 Nov 2024: https://arxiv.org/abs/2404.15269
- [S18] Repurpose-10K, arXiv 2412.08879 (AAAI 2025): https://arxiv.org/html/2412.08879v1
- [S19] OpusClip virality score help page, undated: https://help.opus.pro/docs/article/virality-score
- [S20] Chapter-Llama, arXiv 2504.00072, 31 Mar 2025: https://arxiv.org/abs/2504.00072
- [S21] Beyond Transcripts (audio chaptering), arXiv 2602.08979 (2026): https://arxiv.org/html/2602.08979
- [S22] Gemini Embedding 2 model page, last updated 29 Oct 2026: https://ai.google.dev/gemini-api/docs/models/gemini-embedding-2
- [S23] Vercel AI Gateway listing for Gemini Embedding 2 (third party): https://vercel.com/ai-gateway/models/google/gemini-embedding-2
- [S24] sqlite-vec repository, copy retrieved 30 Oct 2026: https://github.com/asg017/sqlite-vec
- [S25] Transformers.js v4 post, 9 Feb 2026: https://huggingface.co/blog/transformersjs-v4
- [S26] videohash on PyPI (seen in search only, not opened): https://pypi.org/project/videohash/
- Blocked, not read: https://aistudio.google.com/docs/pricing
