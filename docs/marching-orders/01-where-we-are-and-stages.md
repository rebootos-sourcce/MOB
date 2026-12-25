# Where we are, and the stages to a final product

Written 24 December 2026, Pacific. Level of done: 2. Proposed by the build session, not yet approved by Lance.

## Where we are, in one line

**Assembly is finished. We are standing at the door of Prototype.** The spine of the product is built and passes its checks on a machine. No person has run a real take through it yet.

## What that means, plainly

| Question | Answer today | Proof |
| --- | --- | --- |
| Is there a product you can open? | Yes. Build 2, one page, in `studio/` | Head `10e1f87` on the recorder branch |
| Does the spine work end to end? | Yes, on a machine with a fake camera | `studio/scripts/smoke.cjs`, 30 tests, `docs/measured-browser-run.md` |
| Has it handled your face, your voice, your room? | No | Needs one real take from you |
| Does Virgil think? | No. It follows fixed rules | No AI model is connected |
| Does anything leave the machine? | No | No server exists |
| Is there a look? | No. It is a wireframe | No art direction has been done |

## The four stages

Each stage has one sentence that says what it proves, a list of what must be true to leave it, and what is deliberately left out.

### Stage 0 · Assembly. Done.

**Proves:** the parts exist and fit together.

- The flow from intention to an approved review runs in a browser.
- The graph rules hold: lanes, review queue, kick-back, release.
- The desktop recorder's tested routines crossed over unchanged.
- Capture, balancing, rendering, shorts and library export run.

### Stage 1 · Prototype. Next.

**Proves:** you can make one real piece with it, alone, and it is less work than your current way.

To leave this stage, all of these are true:

1. The page lives at a web address of its own, so camera, microphone and voice work on your machines.
2. You record one real take of at least 5 minutes and carry it to a rendered main video and two rendered shorts.
3. Transcription runs on your machine with real word timings. No pasting.
4. Rendering is faster than playback, and produces MP4.
5. A long take is written to disk as it records, so a crash does not lose it.
6. You post that piece by hand from the downloaded package.
7. You say, in your own words, whether it kept you in the idea or pulled you out. That sentence is logged.

Left out on purpose: the AI model, posting, comments, generated images, the final look.

### Stage 2 · Demo.

**Proves:** Virgil thinks, and the whole loop can be shown to someone in ten minutes.

To leave this stage:

1. The small server exists. It holds the keys, knows it is you, and enforces a spending limit.
2. Virgil runs on a real AI model: it reads the transcript, proposes the arc, picks clips for a reason it can state, writes titles in your voice, and explains every choice.
3. One editing style persona and one lookbook drive a piece from capture to render without you touching a dial.
4. One platform is live end to end, proposed as YouTube: upload, schedule, read comments, reply.
5. Thumbnails and one channel banner are generated from your lookbook.
6. The product has its own art direction: briefs approved, pictures approved, screens skinned.
7. A scripted ten minute run of the full loop works three times in a row with no manual rescue.

Left out on purpose: more than one platform, paid ads, the audience layer, other creators.

### Stage 3 · MVP.

**Proves:** you run your real weekly publishing on it, and it holds.

To leave this stage:

1. Four weeks in a row, your publishing runs through it: strategy session, capture, edit, review queue, schedule, post, reply, learn.
2. Every ruled platform posts through the scheduler.
3. Comments from every platform that allows it arrive in one place and you answer from there.
4. At least one lane has been released to run on its own, by your word, and has run a full week without a correction that mattered.
5. Results from real posts feed the next strategy session.
6. The pre-send checks can stop a piece.
7. The library can be backed up and restored, and has been, once, for real.

Left out on purpose: sign-up, pricing and onboarding for anyone but you.

### After MVP · Final product

Opening it to other creators, each with their own assistant in the seat. Not planned here. `DECISIONS.md` keeps that door open and nothing built before MVP may close it.

## The order of work

The module documents in `tdd/` each say what they owe to each stage. Read across them, the order is:

| Order | Work | Stage it unlocks | Modules |
| --- | --- | --- | --- |
| 1 | A web address. Disk-backed recording. On-machine transcription. Fast MP4 rendering | Prototype | M03, M04, M18, M16 |
| 2 | Your first real take, and what it teaches | Prototype | all |
| 3 | The small server, with keys, session and spending limit | Demo | M16 |
| 4 | Virgil on a real model, with tools and memory | Demo | M01, M02 |
| 5 | Personas and the lookbook driving picture, sound, captions and titles | Demo | M05 to M11 |
| 6 | Art direction, then the skin | Demo | creative brief |
| 7 | YouTube end to end | Demo | M13, M14 |
| 8 | Scheduler, more platforms, Discord replies, results | MVP | M12 to M15 |
| 9 | Release by lane, checks that can block, backup proven | MVP | M01, M12, M02 |

## What only Lance can unblock, by stage

| Stage | Decision or action |
| --- | --- |
| Prototype | A web address for the page. One real take |
| Demo | The AI model and a spending limit. Sign-in to YouTube. References for the lookbook. Approval of the art direction |
| MVP | The platform list and order. Whether release is one word or lane by lane. The strategy session's rhythm |
