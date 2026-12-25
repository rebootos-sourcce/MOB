# M05 · Edit

Level of done: 2. Written 24 December 2026. Checked against `buildEdit` and `keepRanges` in `studio/src/media.js`, `detectFillers`, `detectSilences` and `detectChapters` in `studio/src/core/intel.js`, `DO.edit` in `studio/src/app.js`, `recorder/src/main/edl.js`, M04, M18, and research notes R1 and R2.

## 1. Purpose

Edit decides what stays in the take. It writes one cut list (an edit decision list: every stretch marked to leave, with its kind and its reason) that every later module reads. It answers the brief's third test, that every cut comes with why, and its spoken example, "Tighter in the middle."

## 2. State today

| Thing | State | Where |
| --- | --- | --- |
| A cut list | Built. `{ fillers, silences, list: [{start_ms, end_ms}], savedMs }` as `p.cuts` | `buildEdit(words, durMs)` |
| Filler | Built. Nine sounds (um, uh, er, ah and kin), padded 150 ms before, 50 after | `detectFillers` |
| Pauses | Built. Gaps of 500 ms or more, fixed | `detectSilences` |
| Chapters | Built. Valleys in the pace score, 60 s apart, titled "Part 2" | `detectChapters` |
| A cut's kind, reason, on or off | Not built. He cannot put one cut back | |
| Retakes, pacing, punch-in, editing by text, persona, undo | Not built | |
| A taught rule changing the cut | Not built. `S.rules.edit` is stored. `buildEdit` never reads it | `app.js` |
| Desktop cut list logic (`composeCuts`, `remapTimestamp`) | Not carried over | `recorder/src/main/edl.js` |

Faults: a re-run replaces `p.cuts` whole, typed words with estimated times are cut as if measured, and cuts land on word times.

## 3. Components

| Component | What it does | Runs | State |
| --- | --- | --- | --- |
| `CutList` | Holds ops, derives kept ranges, maps source time to output time | Page | Partly, as `p.cuts` |
| `Filler`, `Pauses`, `Pacing` | Mark filler and gaps by persona | Page | Built with fixed values |
| `Retakes` | Finds repeated sentences and false starts | Worker | Not built |
| `CutPoint` | Moves each cut edge to the quietest point in the gap | Worker | Not built |
| `Chapters` | Breaks at pauses, titles them | Page | Valleys only |
| `TextEdit` | The transcript as the editing surface | Page | Not built |
| `Proposer`, `Critic` | Virgil's plan and his second look | Server | Not built |

## 4. Contracts

**Assets written:** `cutlist`, `from: [transcriptId]`, with a `sig` over the transcript's `timeSig`, the persona version, the kept rule ids and every op. And `chapters`, `from: [cutlistId, transcriptId]`.

```
cutlist = { transcript, personaRev, rules: [ruleId], ops: [op], punch: [{ at, scale }], needsVisual: [{ from, to }] }
op = {
  id, kind: 'filler'|'pause'|'breath'|'retake'|'false_start'|'tighten'|'hand',
  from, to,            // ms on the source clock, after CutPoint
  wordIds,             // M04 word ids this op removes. Empty for a pause
  on,                  // true means cut. false means marked and kept
  by: 'routine'|'virgil'|'owner',
  lock,                // true once he touched it. No re-run may flip it
  why, conf            // one sentence, and 0 to 1 or null
}
chapter = { srcMs, title, why, by }
edit.keep(cutlist, from?, to?) -> [{ from, to }]     // what M18's plan.keep is filled from
edit.outTime(cutlist, srcMs) -> ms | null            // null when that moment was cut
```

M18's planner turns `punch` into `framing.follow` keyframes. M11 reads `needsVisual`.

| Tool | Input | Output | Effect |
| --- | --- | --- | --- |
| `edit.read` | `{ piece }` | `cutlist`, `[chapter]` | read |
| `edit.run` | `{ piece }` | job, then `{ cutlist, chapters }` | make |
| `edit.propose`* | `{ piece, ask }` | `{ changes: [{ opId, on } or { add: op }], why }` | make |
| `edit.critique`* | `{ piece }` | `[finding]` | read |
| `edit.setCut` | `{ piece, changes }` | `{ asset }`, or a proposal when supervised | change |
| `edit.revert` | `{ piece, asset }` | `{ asset }` | change |
| `edit.explain` | `{ piece, opId? }` | text | read |
| `edit.render` | `{ piece }` | calls `render.plan` and `render.run` | make |

A star means a model call, metered as spend. Events: `edit.made`, `edit.changed`.

**Propose and correct.** `edit.propose` returns changes, each with a `why`. While supervised, `edit.setCut` shows them as struck lines and waits for his yes. His own strike or restore calls the same `edit.setCut` with `who: 'owner'`, applies at once and sets `lock`. "Tighter in the middle" is resolved to a range (the middle third of output time), proposed, and said back. Three restores of one kind of op in a piece make Virgil offer a rule through `learn.inferRule`. Only he sends a piece back. Virgil uses `review.suggestKickBack`.

**Lane contract.** `needs`: a transcript. If its words are estimated (`est`), `run` makes chapters only and says "These times are spread evenly, not measured, so I made no cuts." `check`: a cut edge inside a word, a kept scrap under 400 ms, an op on a suspect word, over 35 percent of the take removed. `explain`: counts by kind, time saved, and the one choice most worth his eye.

## 5. How it connects

Fed by M04 (words), M03 (markers), M07 (breath readings), M01 (rules, cases). Feeds M18, M08, M09, M11.

| When this changes | Out of date | Still good |
| --- | --- | --- |
| A text fix in the transcript (`textSig`) | Chapter titles | The cut list |
| Word times (`timeSig`) | The cut list and all below | Recording, analysis |
| Any op | Chapters, and each clip and render whose window holds that op | Captions asset, clips elsewhere in the take |
| Persona | The cut list | Locked ops carry over |

Nothing is deleted. Each `edit.setCut` writes a new asset version.

## 6. Techniques

**Build now**

1. One cut list as the single contract (R1), with every cut a struck-through line he can restore (R2). Carry `composeCuts` and `remapTimestamp` from `edl.js`.
2. Safe cut check, as Descript does (R2): if the gap after a filler holds no 10 ms window 12 dB under the speech level, the op is `on: false`, `why: 'cutting this would clip the next word'`. Starting value.
3. Cut at the quietest point between words, never at the word time (R2). M18 adds the 15 ms fade.
4. Filler by persona. `light`: the nine sounds, only with 150 ms of quiet on both sides. `most`: wherever the safe check passes. `all`: also "you know", "I mean", "sort of", `on: false` until the model path exists.
5. Pauses and pace. Gaps under `pause_keep_ms` stay. Longer gaps shrink to `unhurried` 700 ms, `even` 450, `tight` 250 at a sentence end, 60 percent of that inside one. Starting values, no research note.
6. Retakes, the design in R2. Compare each sentence with the next three. Three of the first four words shared means a retake. `'last'` cuts all but the last complete one. `'ask'` marks them `on: false`. A `retake` marker from M03 wins over the guess. A false start ends unfinished and restarts within 2 seconds (R2).
7. Chapters at pauses, the strongest sound cue for a break (R1). Snap each `detectChapters` valley to the nearest sentence end followed by 600 ms of quiet.
8. Punch-in. With `jump_cut: 'punch_in'`, alternate scale 1.00 and 1.08 at each cut over 300 ms. Skip, and say so, when the source is under 1.08 times the output height. `'hide'` adds the cut to `needsVisual`. Starting values.

**Build next**

9. Virgil proposes and a critic checks, at most three rounds, freezing what passed and reworking only what failed (R1, Auto-Director, research only). Model tiers as M01.
10. The model names words, never raw times. Its answer is fitted back to word ids (R1).
11. Retakes by meaning, with a text embedding model in the page (R1, R2). R1 names no model. `'best'` needs this.
12. Chapter titles from the model (R1, Chapter-Llama).
13. Rules inferred from his restores (R1, PRELUDE and CIPHER). Past kick-backs become test cases every draft is checked against (R1).

**Frontier**

14. One watching pass per take so the edit knows what is on screen (R1, Gemini Flash). About 27 cents an hour now and 54 from January by R1's arithmetic, UNVERIFIED for the consumer API. It sends footage out. Not ruled.
Rejected: a model that touches pixels or returns timestamps (R1). Planners that write a whole edit from a loose request are research only (R1, Aurora).

## 7. What the persona and the lookbook control here

`edit.pause_keep_ms`, `filler`, `breath`, `retakes`, `pace`, `jump_cut`, `max_shot_s`. `breath: 'trim'` needs M07's breath reading. Until then `explain` says it was ignored. A stretch longer than `max_shot_s` with no visual change goes in `needsVisual`. His change on the piece beats a kept rule, which beats the persona. The lookbook's `read.pace` is context for Virgil only.

## 8. Build steps by stage

**Prototype**

1. `CutList` with ops, kinds, reasons and versions. Switch `renderOut` to `edit.keep`. Done when the existing tests pass and every op has a `why`.
2. `TextEdit`: strike and restore. Done when a strike survives `edit.run`.
3. `CutPoint` and the safe check. Done when no cut edge sits inside a word on M04's fixture clip.
4. No fine cuts on estimated words.

**Demo**

5. Persona fields, pace targets, retakes by opening words, punch-in.
6. `edit.propose` and `edit.critique`, after the server exists and he has named the model and a limit. Until then the screen says "Virgil's edit follows fixed rules. No model is connected."
7. Rules read by `edit.run`. Done when "I like tighter cuts" changes the next cut and `explain` names the rule.

**MVP**

8. Before items 11 and 14 of section 6: confirm against the primary source before building (the embedding model, the video price).
9. Retakes by meaning, rule inference, the regression set. Edit runs unattended after his go.

## 9. Acceptance tests

1. Unit: `edit.keep` equals `keepRanges` on old data. Locked ops survive re-run. Each persona's filler and pace values.
2. Fixture: a scripted take with 5 planted retakes and 10 fillers. At least 4 and 9 found, no clean sentence cut.
3. Smoke: `smoke.cjs` strikes one word, renders, and the file is shorter by that word within 2 frames.
4. Only he can do: watch one piece cut by `Straight Cut` and say where a cut feels wrong.

## 10. KPIs this module owns

Accepted without change, for the edit lane. Repeat corrections for edit rules. It shares cut accuracy with M18 and feeds hands-on minutes per published minute.

## 11. Risks, and decisions that are his

| Risk | What to do |
| --- | --- |
| A retake guess cuts the better take | `'ask'` is the default until he rules. Every retake op shows both lines |
| Pace targets do not fit his speech | Measure his median gap on the first real take |
| The model path needs the server, a model and a limit, each on his go | Rule-based edit stays whole and labelled |

Decisions that are his:

- **Which retake wins.** Example: he says a line three times. Keep the last, let Virgil pick, or always ask.
- **Whether Virgil may reorder what he said.** Example: moving the 4:12 line to open the video. Today the cut list only removes.
- **How far a spoken note reaches.** Example: "tighter in the middle" changes this piece only, or becomes a rule at once.
- **Whether footage may leave the machine** so the edit can see the picture. Example: one watching pass per take, for cents, on a cloud model.
