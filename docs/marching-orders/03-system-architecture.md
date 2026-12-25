# System architecture · the whole machine, from the intelligence layer down

Written 24 December 2026. Level of done: 2. This is the map every module document in `tdd/` is written against. If a module document and this file disagree, fix one of them before building.

Order follows the owner's ruling: intelligence and foundation first, then the verticals.

## 1. The layers

| Layer | What it is | Lives in | State today |
| --- | --- | --- | --- |
| 5. Virgil | The guide. Plans, runs lanes through tools, explains itself, learns his taste | Page for the panel and voice. Server for the model calls | Rule-based stand-in. M01 |
| 4. Lanes | The fifteen steps a piece moves through. Each is a thin wrapper that says what it needs, runs an engine, and checks its own output | Page | Built as plain functions. M02 |
| 3. Engines | The heavy machinery: capture, transcript, edit, picture, sound, motion, image, render | Page, with workers. Some calls go to the server | Capture, edit, sound level, picture balance and render built at first level |
| 2. Routines and schemas | Fixed, tested arithmetic and the shape of the data | Page | Six routines carried over and proven equal. Graph state as one document |
| 1. The graph | What is true about every campaign, piece, lane, asset, rule and change, and the rules for moving a piece forward and back | Page, mirrored to the server later | Built and tested. M02 |
| 0. Ground | Storage, the page shell, the small server, identity, keys, the scheduler | Page and server | Page storage built. No server. M16 |

One rule holds across all of it: **a layer may call down, never up.** An engine never reaches into Virgil. Virgil reaches engines only through lanes, and lanes only through tools.

## 2. The words, fixed

| Word | Means | Never means |
| --- | --- | --- |
| Campaign | An intention, who it is for, where it leads, and an arc of pieces | A single video |
| Piece | One thing in the arc. May be a video, a short, a written post or an image post | A file |
| Lane | One step a piece moves through | A screen. A lane can run with no screen open |
| Asset | Anything made for a piece: recording, transcript, cut list, render, thumbnail, title | The piece itself |
| Deliverable | One thing a piece sends out: the main video, a short, a segment, a post | An asset. A deliverable is made of assets |
| Engine | Machinery that makes or changes assets | A lane. Several lanes can use one engine |
| Tool | One action Virgil can take, with a name, typed inputs and a permission class | A button. Buttons and tools call the same function |
| Rule | One thing he has taught a lane, in his words | A setting |
| Persona | A named bundle of rules and settings across lanes that gives a piece its editing style | Virgil's personality |
| Lookbook | His references: images, clips, palettes, type, with his notes | A persona. A persona points at a lookbook |
| Release | His word that a lane may run without him looking first | Approval of a piece |
| Seat | The role Virgil fills in the product | A build-team role file |

## 3. The contracts

Five shapes carry everything. Every module document names which it reads and writes.

### 3.1 Lane contract

Every lane is an object with the same five parts, so Virgil can drive any of them the same way.

```
lane = {
  id,                         // 'edit'
  needs(piece)   -> [missing] // what must exist first, in plain words. Empty means ready
  run(piece, ctx) -> result   // makes or changes assets. ctx carries persona, rules, budget, and a progress callback
  check(piece)   -> [finding] // looks at its own output and reports what is off. finding = { level: 'block' | 'warn' | 'note', text, lane }
  explain(piece) -> text      // one or two sentences: what it did and why
}
```

- `needs` is how Virgil knows what to ask for without guessing. It replaces the setup checklists.
- `check` is how the pre-send gate is built: the gate is every lane's `check` run again at review.
- `explain` is how every choice gets a reason he can hear.

### 3.2 Asset contract

```
asset = {
  id, piece, kind,            // piece may be empty for things that belong to the channel, such as a banner. 'recording' | 'transcript' | 'cutlist' | 'captions' | 'render' | 'thumb' | 'banner' | 'title' | ...
  madeBy: { lane, rev, by },  // which lane, at which revision, by the guide or by him
  from: [assetId],            // what it was made from
  sig,                        // a fingerprint of its inputs. If the inputs change, it is out of date
  where,                      // storage key, or null for small things kept inline
  meta                        // size, length, width, height, loudness, and so on
}
```

Build 2 keeps assets as fields on the piece plus `outs`. Moving to this shape is the first job in M02. `from` and `sig` are what let kick-back mark exactly what is out of date instead of everything downstream.

### 3.3 Tool contract

```
tool = {
  name,                       // 'edit.run', 'clips.suggest', 'review.kickBack'. Engines that are not lanes own tools too: 'render.*', 'transcript.*', 'library.*', 'captions.*', 'motion.*'
  input,                      // a typed shape
  effect,                     // 'read' | 'make' | 'change' | 'send' | 'spend' | 'owner'
  model,                      // true if it calls the AI model. Such a call is metered as spend whatever its effect is
  run(input, ctx) -> result
}
```

The permission class decides who may call it:

| Effect | Example | Virgil supervised | Virgil released for that lane |
| --- | --- | --- | --- |
| read | List pieces, read a transcript | Yes | Yes |
| make | Run the edit, suggest clips, render | Yes, after go | Yes |
| change | Rewrite a title he has edited | Shows him first | Yes, logged |
| send | Post, reply, upload | Never. Queues it for him | Only what the plan holds |
| spend | Any paid call | Inside the limit, logged | Inside the limit, logged |
| owner | Kick back, release, delete, change a key | Never | Never |

`owner` tools can only be called from his own click, his own typed command or his own spoken command. A spoken or typed one is said back to him and waits for yes. The server enforces `send` and `spend`. The page alone is not trusted with either.

### 3.4 Job contract

Long work runs as a job so the page stays alive and a reload can pick it back up.

```
job = { id, tool, input, piece, state: 'waiting'|'running'|'done'|'failed'|'stopped', progress, startedAt, result, error }
```

Rendering, transcription, image generation and uploads are jobs. Jobs run in workers in the page, or on the server. A job that was running when the page closed is marked stopped, never left looking alive.

### 3.5 Event log

Every state change appends one line: a running number (`seq`), who, how it arrived (`via`: click, voice, typed or tool), what, which piece, which lane, before, after, when. The piece history, the change log and the KPI numbers are all views of this one log. Nothing else is trusted as a record of what happened.

## 4. How a piece flows

```
 Vision ─ Arc                      campaign level
   │
 Route ─ Idea ─ Setup ─ Capture    he is present
   │
 Edit ─ Clips ─ Package ─ Images ─ Schedule      Virgil may run these alone after go
   │
 Review queue                      he approves one piece at a time, or kicks it back
   │
 Publish ─ Reply ─ Learn           needs the server
   └──────────────► feeds the next strategy session and the lane rules
```

Under the lanes, the engines chain like this for a video piece:

```
Capture ──► recording ──► Transcript ──► words
                │                          │
                ├──► Picture analysis      ├──► Edit: cut list, chapters
                ├──► Sound analysis        ├──► Captions
                │                          └──► Mining: clips, hooks, quotes
                ▼
             Render  ◄── cut list + look + sound plan + captions + motion + framing
                │
                ├──► main video
                ├──► segments
                └──► vertical shorts
Package ──► titles, description, tags, per-platform text
Images  ──► thumbnails, banner, short covers
```

Kick-back works on this picture: sending a piece back to Edit reopens the cut list. Every asset whose `from` chain touches the cut list goes out of date. The recording, the transcript and the picture analysis do not.

## 5. Where each thing runs

| Runs in the page | Runs on the small server | Why the split |
| --- | --- | --- |
| Capture, storage of footage, transcription, analysis, cut list, captions, render, the review queue | Model calls, posting, reading comments and results, the scheduler, key storage, and the Discord reply desk if he rules it in. It is a thought of his, not a ruling | His footage stays on his machine. Only text, small pictures and finished files he approved go out. Keys never touch a page |

What leaves the machine, and when:

| Leaves | When | Ruling that covers it |
| --- | --- | --- |
| Transcript text | When Virgil thinks | Ruled: cloud allowed for transcripts |
| A few small frames | When Virgil needs to see the picture, or to make a thumbnail | Not ruled. Ask before building |
| Lookbook references | When images are generated | Not ruled. Ask before building |
| The sound of a take | Only if a paid service does the transcription, the alignment or the speaker split | Not ruled. His cloud ruling covers transcript text. On-machine transcription is the default so this never has to leave |
| A finished, approved file | Not ruled. Either at its posting time, which needs the page open then, or at his approval, staged on the server so the scheduler can send it with the page closed | Each post needs his go until released. Staging a file ahead of time is his decision. See `tdd/M12` and `tdd/M13` |
| Raw footage | Never, unless he rules otherwise | |

## 6. Virgil, in one diagram

```
        his voice or his click
                 │
            ┌────▼─────┐   reads   ┌──────────────────────────────┐
            │  Virgil  │◄──────────│ Memory: intention, arc, rules,│
            │ planner  │           │ persona, lookbook, change log │
            └────┬─────┘           └──────────────────────────────┘
                 │ calls tools, by permission class
     ┌───────────┼─────────────┬──────────────┐
     ▼           ▼             ▼              ▼
  lane tools  graph tools   library tools  server tools
  (make)      (read, owner)  (read)        (send, spend)
```

- One planner holds the thread across lanes. Lane agents are the same model with a narrower brief, that lane's rules, and that lane's tools.
- Virgil never edits state directly. It calls tools. The same tools sit behind the buttons, so anything he can do by hand Virgil can do by tool, and the reverse.
- Learning is not training. It is: his rules, his past corrections and his accepted examples, retrieved for the lane at hand and placed in front of the model. See M01.

## 7. Module list

Eighteen modules. Each has a design document in `tdd/`.

| Id | Module | Layer | One line |
| --- | --- | --- | --- |
| M01 | Virgil | 5 | Planner, lane agents, tools, memory, release |
| M02 | Graph and library | 1 | State, assets, event log, search, backup |
| M03 | Capture | 3 | Camera, screen, sound in. Coaching before the take. Safe on disk |
| M04 | Transcript | 3 | Words with timings, speakers, alignment |
| M05 | Edit | 3 | The cut: filler, pauses, retakes, pacing by persona, chapters |
| M06 | Picture | 3 | Balance, face-aware exposure, relighting, looks, reframing, clean-up |
| M07 | Sound | 3 | Clean, level, mix, music, spatial |
| M08 | Mining and clips | 3 | Find the strongest stretches, hooks and quotes. Search the library |
| M09 | Package | 4 | Titles, descriptions, tags, chapters, per-platform text |
| M10 | Images | 3 | Thumbnails, banners, covers, from the lookbook |
| M11 | Motion and captions | 3 | Caption styles, titles, lower thirds, b-roll inserts |
| M12 | Schedule and review | 4 | Strategy session, the queue, checks, the calendar |
| M13 | Publish | 4 | Post to each platform at its time |
| M14 | Reply | 4 | Comments in one place, drafts in his voice, Discord |
| M15 | Learn | 4 | Results in, lessons out, test readouts |
| M16 | Ground | 0 | The server, sign-in, keys, spending limit, hosting, security |
| M17 | Voice | 5 | Talking to Virgil and hearing it back |
| M18 | Render | 3 | One pipeline that turns a plan into a finished file, fast |

## 8. Rules every module follows

1. **Nothing is faked.** If a thing is not connected, the screen says so. Sample data is labelled where it appears.
2. **Nothing is deleted by a machine.** Out of date work is kept and marked.
3. **Every choice has a reason he can hear.** No lane returns a result without `explain`.
4. **Every number shown was measured.** No estimate dressed as a reading.
5. **His words are his.** Text he wrote is never overwritten. Changes to anything he touched go through `change`.
6. **Each lane works alone.** A lane opened by itself finds what it needs in the library or says what is missing.
7. **Voice first, hands as the fallback.** Every tool has a spoken form. Hand controls stay.
8. **The page is not trusted with keys, money or sending.** Those live on the server.
9. **Reduced motion is respected** everywhere something moves.
10. **Plain words on every screen.** A term of art gets its meaning in the same sentence.
