# M08 · Mining and clips

Level of done: 2. Written 24 December 2026. Checked against `suggestClips`, `topWindows` and `buildPackage` in `studio/src/media.js`, `scoreWindow` and `scoreSegmentEnergy` in `studio/src/core/intel.js`, `DO.clips` and the Library search in `studio/src/app.js`, M02, M04, M05, M18, and research notes R1 and R2.

## 1. Purpose

Mining reads a take and finds what is worth lifting out: the strongest stretches, the hooks (an opening line that makes someone stay) and the quotable lines. Clips turns the best of them into shorts and segments that serve the main piece and point back to it. The same index lets him search everything he has ever recorded by meaning. It answers the brief's "he said the best line at 4:12" and "Make the short about the grinder."

## 2. State today

| Thing | State | Where |
| --- | --- | --- |
| Suggested clips | Built. A fixed-length window slides over the take. Top 3 shorts and 2 segments that do not overlap | `suggestClips(words, durMs, kind)` |
| Window length | Short: 12 percent of the take, between 5 and 55 s. Segment: 22 percent, between 8 and 120 s | Same |
| The score | Built. 0.6 times words per second plus 0.4 times the share of different words. Pace, not meaning | `scoreWindow` |
| Clip shape | `{ name, type, from, to, score, on, x }` on `p.clips`. A re-run keeps his unticks | `DO.clips` |
| Library search | A substring match on `S.q` | Library view |
| Sentence edges, reasons, hooks, quotes, the campaign's intention, end cards, search by meaning, topics | Not built | |

Faults: a window can start mid-sentence. The score cannot tell a fast empty stretch from a strong one, and Virgil's line on the screen says so: clips are found "by pace". Nothing ties a short to the main piece.

## 3. Components

| Component | What it does | Runs | State |
| --- | --- | --- | --- |
| `Candidates` | Builds stretches that start and end on sentence edges and pauses | Page | Not built |
| `PaceScore` | Today's `scoreWindow`, unchanged | Page | Built |
| `Rubric` | Scores each candidate on four questions, with a sentence each | Server | Not built |
| `Snap` | Moves a model's word range to the nearest pause | Page | Not built |
| `ShortBuilder` | Turns a moment into a short: window, hook, end card | Page | Partly, in `suggestClips` |
| `Topics` | Groups chunks from every piece by subject | Worker | Not built |

Storage of vectors and the `library.search` tool belong to M02. This module decides what is searched for and what is done with a hit.

## 4. Contracts

**Assets written:** `moments`, `from: [transcriptId]`, and one `clip` per deliverable, `from: [momentsId, cutlistId]`.

```
moment = {
  id, kind: 'stretch'|'hook'|'quote',
  wordIds: [first, last], from, to,      // M04 word ids, and ms on the source clock after Snap
  text,
  scores: { hook, flow, value, fit, pace },   // each 0 to 3, except pace 0 to 1 from PaceScore
  why: { hook, flow, value, fit },            // one sentence each
  serves,                                // which part of the campaign's intention it carries, in a sentence
  by: 'routine'|'virgil'|'owner', marked // true when an M03 'best' marker sits inside it
}
clip = {
  id, name, type: 'short'|'segment', moment, from, to, x,
  hookAt,                                // ms where the hook line starts. Equals from when hook_first
  end: { kind: 'point_back'|'none', text, ms },
  pointsTo,                              // the main deliverable of the same piece
  on, by, why
}
topic = { id, name, chunks: [{ asset, t0_ms, t1_ms }], pieces: [pieceId], firstAt, lastAt }
```

`fit` is the fourth question: does this stretch serve the campaign's `intent`, `who` and `dest`. It replaces "trend" in the published rubric (R1). No single number is shown as a forecast. The list is ordered by the sum and the screen says "This is a rubric, not a prediction."

| Tool | Input | Output | Effect |
| --- | --- | --- | --- |
| `clips.read` | `{ piece }` | `[moment]`, `[clip]` | read |
| `clips.suggest` | `{ piece }` | job, then `{ moments, clips }` | make |
| `clips.score`* | `{ piece, momentIds? }` | `[moment]` with scores and reasons | make |
| `clips.set` | `{ piece, changes }` | `{ asset }`, or a proposal when supervised | change |
| `clips.fromSearch` | `{ piece, hit }` | `{ clip }` | make |
| `clips.explain` | `{ clip }` | text | read |
| `clips.render` | `{ piece, clip }` | calls `render.plan` and `render.run` | make |
| `library.topics` | `{ q? }` | `[topic]` | read |
| `library.mineBack`* | `{ pieces }` | job | spend |

A star means a model call, metered as spend. Events: `clips.made`, `clips.changed`.

**Lane contract.** `needs`: a transcript and a cut list. `check`: a clip that starts or ends inside a sentence, falls outside `short_length_s`, shares over 30 percent of its words with another, uses words the cut list removed, or has no `serves`. `explain`: how many, which part of the intention each carries, and which one it would drop first.

## 5. How it connects

Fed by M04 (words), M05 (cut list), M03 (`best` markers), M02 (vectors, terms), M01 (rules, examples). Feeds M18, M09 (quotes for titles), M10 (the moment for a cover), M11 (end card), M12 (topics), M15.

| When this changes | Out of date |
| --- | --- |
| A text fix in the transcript | `text` of moments that hold the word. Scores stay |
| Word times | All moments and clips |
| An op in the cut list | Only clips whose window holds it |
| The campaign's intention | `fit` and `serves`, marked. Moments kept |
| Persona | Clips. Moments kept |

A short's kept ranges are `edit.keep(cutlist, clip.from, clip.to)`, so a short never shows a struck retake.

## 6. Techniques

**Build now**

1. Candidates on sentence and pause edges, using `detectSilences` (R1). From each sentence start, grow to every sentence end inside `short_length_s`.
2. Pace as the free first pass. See "what the pace score is still good for" below.
3. `best` markers from M03 lead the list. His own mark beats any score.
4. Search by words through M02's `terms`. Search by meaning through text embeddings in the page and sqlite-vec (R1). sqlite-vec is before version 1, version number UNVERIFIED (R1). R1 names no embedding model.
5. Topics. Join two chunks when their vectors match at 0.75 or above, then name each group with `extractHashtags` and `buildCorpusStats`, which are built. The grouping rule is the build session's design. Starting value.

**Build next**

6. Transcript-only mining on the small model tier: chapters, quotes, hook candidates and the four-part rubric, a fraction of a cent per candidate (R1). The model answers in word ids. `Snap` moves each edge to the nearest pause (R1).
7. A second pass on edges. The best trained selector still scores low on exact boundaries (R1, Repurpose-10K), so every clip shows nudge controls and `check` runs after `Snap`.
8. His history in the prompt: accepted and rejected clips with reasons, cached (R1). Scores are judged against his own past, not a vendor's (R1, trap 1).
9. The back catalogue mined overnight at half price through the batch interface (R1).

**Frontier**

10. Sampled frames to the model for shot judgement. About 6 cents per 100 small frames on the mid tier, R1's arithmetic. Frames leaving the machine is not ruled.
11. Search by look and sound with multimodal embeddings. About $0.20 per million tokens, video segments up to 120 seconds UNVERIFIED (R1). Sends footage out.
12. A selector trained on his own approve and reject history (R1). Early: it needs far more of his decisions than exist.

Rejected: a virality number. Vendors do not publish the weights (R1). Asking a model for raw timestamps (R1).

**What the pace score is still good for.** It stays, unchanged and tested equal to the desktop routine.

| Use | How |
| --- | --- |
| The honest fallback | With no model connected, clips are ordered by pace and the screen says "By pace, not meaning. No model is connected." |
| A free filter before paid scoring | Drops only windows with no words. A slow line is never dropped for being slow |
| Telling Edit where it drags | Pace under his own median for 30 s or more goes to M05 as a `tighten` hint |
| A tie-break | Between moments with equal rubric sums |

It is not used to say what matters.

## 7. What the persona and the lookbook control here

`clips.short_length_s`, `hook_first`, `end_card`, `per_piece`, and `captions.burn` for shorts. With `hook_first`, a short's window opens on its hook sentence, and the hook must land in the first 3 seconds. With `end_card: 'point_back'`, M11 draws a closing card of 2 seconds that names the main piece. The link text is M09's. The lookbook is not read here.

## 8. Build steps by stage

**Prototype**

1. `Candidates` and `Snap`. Done when no suggested clip starts or ends inside a sentence on a fixture take.
2. The `moment` and `clip` shapes, with `PaceScore` filling `pace` and a plain `why`. Done when the existing tests pass and `p.clips` readers use `clips.read`.
3. `best` markers lead. Done when a marked stretch is always Short 1.

**Demo**

4. Vectors for every transcript, through M02. `clips.fromSearch`. Done when "the grinder" finds the stretch and makes a short from it.
5. Confirm against the primary source before building: the sqlite-vec version, the embedding model, and the small tier's price.
6. `clips.score` with the rubric and `fit`, after the server exists and he has named the model and a limit.
7. `end.point_back` drawn and `serves` shown in Review.

**MVP**

8. Topics, shown in the strategy session.
9. `library.mineBack`, each run inside the limit and on his go.
10. Examples from his approvals in the prompt. Clips runs unattended after his go.

## 9. Acceptance tests

1. Unit: candidates end on sentence edges. `Snap` never moves an edge more than 1.5 seconds. The overlap limit.
2. Fixture: a take with three planted strong lines. All three appear in the top five moments once `clips.score` is connected.
3. Smoke: `smoke.cjs` suggests clips, renders Short 1, and its length sits inside `short_length_s`.
4. Model refused or over the limit: the pace order is shown with the "No model is connected" line. Nothing is invented.
5. Only he can do: mark the best line in one real take by hand. Whether it was found is the measure.

## 10. KPIs this module owns

Accepted without change, for the clips lane. It feeds "shorts that sent a viewer to the main video", which M15 reads and which tests whether a short is in service of the piece.

## 11. Risks, and decisions that are his

| Risk | What to do |
| --- | --- |
| The rubric rewards a loud line over a true one | `fit` and `serves` are required. Persuasion serves truth: a hook's claim must be kept in the main cut |
| Edges land a beat off | Nudge controls, and his fixes become examples |
| Meaning search needs a model download | The screen says search by meaning is not loaded, and word search still works |

Decisions that are his:

- **What "serves the main piece" means.** Example: a short that gives away the whole point, or one that stops before it.
- **Whether a short may reorder.** Example: the 4:12 line played first, then the lead-up. M18's plan keeps ranges in order today.
- **Mining the back catalogue.** Example: forty old takes scored overnight at the batch price, once, with the cost shown before he says go.
- **Whether sampled frames may leave the machine**, so mining can judge the picture too.
