# M09 · Package

Status: level 2, 25 December 2026. Checked against `buildPackage` and `buildVariants` in `studio/src/media.js`, `generateVariants` in `studio/src/core/intel.js`, `DO.package`, `VIEW.package` and `ACT.pick` in `studio/src/app.js`, `checks` and `logChange` in `studio/src/core/graph.js`, `DECISIONS.md`, M01 and M02. Research: R1, R5, R6. R5 read search titles only, so its numbers are carried as UNVERIFIED.

## 1. Purpose
Package writes the words that travel with a piece: titles, description, tags, chapter titles, and the text for each platform. It writes them in his voice, which is learned from his own writing and his corrections and is kept apart from Virgil's voice. It answers the brief's guardrail that no title promises what the video does not deliver.

## 2. State today
- **Built, fixed rules.** `buildPackage(p, campName)` returns `{titleA, titleB, descr, tags}`. Title A is his idea line cut to 100 characters. Title B is the sentence he said that scores highest in `scoreSegmentEnergy`. The description is one template sentence. Tags come from `extractHashtags(text)`, with no library statistics, though `buildCorpusStats` exists.
- **Variants routine built and tested.** `generateVariants(pkg)` formats one title and description three ways: `buildYoutube` (title 100, description 5,000, 15 hashtags, a chapter block when there are 3 or more chapters), `buildTikTok` (caption 2,200, 5 hashtags), `buildLinkedIn` (headline 200, body 2,800). It shortens and does not rewrite. Those limits are in no research note: UNVERIFIED.
- **His words are kept.** `DO.package` fills a field only when it is empty or still equals what the lane wrote (`p.made`).
- **Changes are logged.** Each edit to a title or the description calls `G.logChange`. `ACT.pick` stores which title leads and logs nothing.
- **One check.** `checks(p)` tests that the leading title is 100 characters or fewer.
- **Chapters** are found in the Edit lane by `detectChapters`. Their titles are not written.
- **Not built:** a voice store, model writing, a title to video match check, test pairs, per-platform rewriting, assets with `from` and `sig`.

## 3. Components
| Component | Does | Runs | State |
| --- | --- | --- | --- |
| VoiceStore | His writing samples and his package examples | Page | Not built |
| Writer | Lane agent that drafts in his voice | Page loop, model on server | Not built |
| Backing | Ties each title to words in the kept cut | Page | Not built |
| Formatter | `generateVariants`, extended per platform | Page | Built for three |
| TestPack | Up to three title and thumbnail pairs | Page | Not built |
| VoiceLint | Fixed checks from his hard rules | Page | Not built |
| Teacher | Turns his edits into examples and proposed rules | Page | Log only |

## 4. Contracts
**Assets written**, all `madeBy.lane = 'package'`: `title` (one per candidate), `description`, `tags`, `chapter_titles`, `platform_text` (one per platform), `test_pack`.

```
title.meta    = { text, backing:[{t0_ms, t1_ms, words}], lead:boolean, score:{hook, flow, value, trend}|null, by:'virgil'|'owner' }
platform_text = { platform, fields:{...}, limits:{field:max}, limitsConfirmed:boolean, disclosure:{altered:boolean, ledger:[assetId]} }
test_pack     = { platform:'YouTube', pairs:[{title:assetId, thumb:assetId, differs:'title'|'thumb'|'both'}], state:'made'|'loaded_by_owner'|'read' }
voice_sample  = { id, kind:'title'|'description'|'post'|'long', text, source:'written'|'edited'|'said', platform, at }
```

**Tools.** A star means the tool thinks through the Gateway and is metered as spend (M01).

| Tool | Class | Input to output |
| --- | --- | --- |
| `package.run`* | make | `{piece, n:5}` to `{titles[], description, tags, chapterTitles, platformText[]}` |
| `package.check` | read | `{piece}` to `[finding]` |
| `package.setTitle` | change | `{piece, title, text}` |
| `package.setText` | change | `{piece, field, platform?, text}` |
| `package.pickLead` | change | `{piece, title}` |
| `package.testPack` | make | `{piece, pairs:2..3}` to `test_pack` |
| `package.addSample` | owner | `{text, kind}` to `voice_sample` |

`finding = { lane, id, level:'block'|'warn'|'note', text, asset, fix }`. M12 uses the same shape for every lane.

**Lane contract.** `needs`: a transcript and a cut list for a video piece, the idea line for a written piece. `check`: the list in section 6. `explain`: which line of his each title came from, and which rule shaped it.

## 5. How it connects
Reads M04 words, M05 cut list and chapter breaks, M08 hooks and quotes, M01 rules and examples. Feeds M10 (the text on a thumbnail must agree with the title), M12 (its `check` is part of the gate), M13 (what is posted), M15 (which title and pair a result ties back to). When the cut list changes, `backing` is checked again and every title whose words were cut goes out of date. When a title changes, `platform_text` and `test_pack` go out of date. Tags and the recording do not.

## 6. Techniques
**Two voices, kept apart.** The Writer's prompt has two separate blocks. The style block holds only his material: hard rules, the 8 closest style rules, 3 accepted and 3 rejected examples (M01 retrieval), and up to 6 `voice_sample` rows of the same kind. The seat brief that sets Virgil's voice never enters it. The Writer returns two fields per item: `text`, in his voice, and `why`, in Virgil's, which only `explain` shows. VoiceLint fails any `text` that contains a line from the seat brief or breaks a hard rule.

**Build now**
- Keep `generateVariants` as the Formatter. With no model the lane runs as today and the screen says "Written by fixed rules. No AI model is connected."
- Pass `buildCorpusStats` over the library into `extractHashtags`, so tags are words that mark this piece against his others.
- Backing by alignment. A title's support is found by matching its words back to transcript word times, not by asking a model for timestamps, which R1 reports as weak (R1, section 4). A span counts only if it lies inside a kept range of the cut list.
- The correction log as examples (R1, section 3). A field unchanged at approval is an `accepted` example. A field he rewrote is a `rejected` example with his version stored as the accepted one.

**Build next**
- Writer on the `plan` tier with the cached taste prompt, scoring on the `score` tier with the four-part rubric of hook, flow, value and trend (R1, sections 2 and 4). The rubric orders candidates and is never shown as a forecast (R1, trap 1).
- Five title candidates per piece, each with `backing` and `why`.
- Rule inference when he changes 20 percent or more of a text (M01, from R1 PRELUDE and CIPHER).
- Test packs for YouTube Test and Compare. R5 reports, UNVERIFIED, three variants, a winner by share of watch time, and no API. So he loads the pack by hand. The screen says "Test and Compare is not connected. Load these in YouTube Studio."
- Disclosure flags read from the ledger of generated or altered assets (R5, section 7). When a platform requires a label is UNVERIFIED.

**Frontier**
- Home-made rotation of titles through the API (R5). Noisier, and it changes a live post without a look.
- A selector trained on his accept and reject history (R1). Early: too few examples.

Rejected: promising automated tests (R5, trap 2). Any vendor virality number as a judge (R1).

**What the model adds to the routine.**
| Field | Routine today | With the model |
| --- | --- | --- |
| Titles | Two: idea line, highest scoring sentence | Five, in his voice, each backed |
| Description | One template sentence | Written to `description_form`, his voice |
| Chapter titles | Window labels | Written from each chapter's words |
| Per platform | Same text, cut to length | Rewritten per platform, then the Formatter enforces limits |
| Tags | Word statistics | Unchanged. The model may only drop tags |

**Checks.**
| Check | Level |
| --- | --- |
| The leading title has no backing in the kept cut | block |
| A number or a name in a title is not in the transcript | block |
| A field is over a confirmed platform limit | block |
| Thumbnail text and title disagree on a claim | warn |
| A platform limit is unconfirmed | warn |
| A test pair differs in more than one thing | note |

## 7. What the persona and the lookbook control here
`package.title_voice` (rules placed in the style block, below his taught rules), `package.title_length`, `package.description_form`, `package.tags` (`few` keeps 5, `full` keeps the Formatter's caps). `images.text_words_max` is read for the pair check. The lookbook is not read.

## 8. Build steps by stage
**Prototype**
1. Move `DO.package` behind `package.run`, `setTitle`, `setText`, `pickLead` through the Dispatcher. Log `pickLead`. Done: 30 tests pass and a lead change appears in the events.
2. Backing by alignment and `package.check`. Done: a title whose sentence was cut returns a block.
3. Library statistics into tags. Done: a word common to every piece of his drops out.

**Demo** (step 5 needs his go-ahead: a paid model call)
4. VoiceStore and `package.addSample`. Done: samples list on the Library screen with their source.
5. Writer, VoiceLint, rubric ordering. Done: five backed titles, each with a reason, and no seat-brief line in any `text`.
6. Confirm against the primary source before building: YouTube title, description and tag limits, and the TikTok and LinkedIn limits carried in `intel.js`. Done: `limitsConfirmed` is true with the page and date recorded.
7. Confirm against the primary source before building: Test and Compare variant count, how the winner is chosen, and whether any API exists (R5). Done: `package.testPack` matches what the help page says.

**MVP**
8. Teacher: examples at approval, proposed rules through `learn.inferRule`. Done: a repeated correction produces one proposal.
9. Confirm against the primary source before building: each ruled platform's disclosure rule for altered or synthetic content (R5). Done: `disclosure` is set from the ledger and shown in the queue.

## 9. Acceptance tests
- Unit: backing rejects a span that falls in a removed range.
- Unit: a field he edited is never replaced by `package.run`.
- Smoke: with the model mocked, Stop to the queue yields a backed lead title.
- His: he reads five titles aloud and says which sound like him. Each verdict is stored as an example.

## 10. KPIs this module owns
Accepted without change, for Package. Repeat corrections, for Package. It supplies the title and pair ids for click-through rate and for what the tests picked, which M15 reads.

## 11. Risks, and decisions that are his
| Risk | Answer |
| --- | --- |
| His voice drifts toward the model's | Model drafts never enter VoiceStore |
| A true line makes a misleading title out of context | Backing shows him the span beside the title in the queue |

His decisions:
- **What counts as his writing.** Example: writing of his from elsewhere that he drops in, or only text written inside the product.
- **How far a title may sharpen a line.** Example: his exact sentence only, or a rewrite that keeps the claim.
- **Whether tests run by default.** Example: every main video gets a pack, or only when he asks.
