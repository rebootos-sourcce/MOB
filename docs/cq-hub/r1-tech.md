# CQ hub, technical spec, round 1

**One rule: the machine is fast, the pauses are chosen.**

First sound means the first real word. "Mm" never counts.

## 1. Latency budget

Today: 3.5 s median. Targets are estimates until measured live.

|Stage|p50 ms|p90 ms|How|
|-|-|-|-|
|End of speech|450|800|Adaptive: 450 after a finished sentence, 800 or more after "and", "my", "um". Fixed 650 to 700 today|
|Upload, charge|70|130|Charge and model start together (built)|
|Model, first sentence|350|600|Small model, stream, short first sentence|
|Action|0|50|Local, beside the speech|
|Line check|10|20|One sentence at a time|
|Voice, first byte|250|330|Voice socket opens while the model thinks|
|Playback|50|70|Audio channel already open|
|**Total**|**1,180**|**2,000**|Gate the measured total|

- Rule commands skip the model: about 0.8 s. Kept lines: 0.5 s.
- After hard news, add up to 600 ms on purpose, logged apart.
- If the voice misses: a kept short clip at 700 ms, never cut off.

## 2. Audio stack

**Provider seam.** Settings pick company and model.
- `reply(turn)` returns sentences. Extend `TALK_PROVIDERS`.
- `speak(text, style)` returns 24 kHz raw sound. New, same shape.

**Voice choice.** `gpt-4o-mini-tts` stops 6 January. Realtime 2.1 mini uses a different connection and may reword. Test 200 lines: at least 99.5% word-exact, or use a true read-aloud voice.

**Player.** One Web Audio player for replies, kept lines and audiobook.
- Raw sound, scheduled in pieces. MP3 streaming differs on iPhone.
- `|` is 300 ms, `||` is 600 ms, matching narrative. Split only at marks, so sentences keep their tune.
- Trim built-in clip silence first, or pauses double.

**"Mm".** After a finished turn, one turn in four at most.

**Interrupting.** Own microphone stream with echo cancelling, small voice detector.
- Dip at 100 ms, stop at 250 ms if it is still speech.
- Stop ends player, model and unspoken sentences. History keeps what was heard.
- Browser recognition can lose his first word. Fix: own transcription, P2. Tap always stops.

**iPhone.**
- Opening our microphone beside Apple's recogniser can break one of them.
- Until then: tap to interrupt; the lens follows recogniser events, not loudness.
- Audio opens inside the first tap. Recover after calls and lock.

**Offline.** Rules, reads, tabs, text and kept lines work. Never the browser's own voice.

**Kept lines.** Fixed words only, keyed by provider, voice, style and version. Stored in IndexedDB.

## 3. Streaming

`phone > Worker > model > sentence splitter > check > voice > phone`, on one server-sent stream.

- Events: `act`, `say`, `audio`, `end`, `fail`. Each carries turn and sentence number.
- Splitter: cut at `.`, `?`, `!`, not "Dr." or "3.5". Force a cut at 120 characters.
- **The check moves to the Worker**, built from the same `qcheck.js`. A gate compares hashes.
- A held sentence is dropped; the next continues. All held: one fixed line.

**Refunds**
- Words: refund if no sentence was delivered.
- Voice: charge per sentence. Refund only before its first byte.

**Failures**
- Model silent 2.5 s: fallback once, then a fixed line.
- Voice fails before sound: fallback voice. Midway: finish as text.
- Connection drops: keep heard text, never rerun the action.
- Late event from an old turn: discard by number.

## 4. Action executor

- `act` arrives first, then words. Unknown ones are refused by name.
- Checks: allowed, right shape, asked this turn, target exists, yes given, id unused.
- **Quick actions** (reads, tabs, saves): start speech, then act in a separate task. Over 50 ms means split it.
- **Long actions** (release, audiobook, downloads): accepted, running, done, failed, cancelled.
- Only the app says "done", after the save.

**One audio owner:** talk, audiobook or release run.
- Audiobook playing: recogniser off, only the detector listens. Otherwise the book becomes his story.
- He speaks: dip, pause, then talk listens. "Continue" resumes at the sentence start.
- No detector: tap pauses.
- Music at two thirds under CQ, one third under the book.

## 5. Floors

- 8 ms a frame while talking. No task over 50 ms. Nothing allocated per frame.
- Lens moves with `transform` and `opacity` only.
- Sound: 10 s ahead, 12 MB at most. Heap flat after 30 minutes.
- Battery: under 8% in 30 minutes on a four-year-old phone (unmeasured). Microphone closes at 60 quiet seconds; sound channel sleeps.

**`?timing=1`.** Add: end decided, first sentence, checked, voice asked, first byte, scheduled, stopped, chosen pause. Show p50, p90, provider. Errors log stage, code, time, never words.

**Cost per conversation minute** (CQ speaking 40%, three turns, estimates)

- Today's voice: about 1 cent.
- Small model plus Realtime mini reader: 1 to 1.5 cents. **Pick, if it reads exactly.**
- Read-aloud specialist: about 2 to 3 cents. Check its price.
- Full Realtime conversation: 2 to 5 cents, rising with length. No check before sound. No.

**Ceiling:** 20,000 voice characters daily is about 22 minutes of CQ speaking. Audiobooks share it: split them.

## 6. Delivery

**P0, this week**
- L: both seams, voice test, new voice live before 6 January. Blocks everything.
- S: new word model before 14 January.
- M: player, pause marks, stamps. Needs voice seam.
- S: microphone test on a real iPhone.

**P1**
- L: one stream, Worker check, refunds. Needs seams.
- M: executor, audio owner. Needs player.
- M: desktop interrupting. Needs player.

**P2**
- L: own transcription, iPhone interrupting, early model start. Needs phone test.

**Gates to add**
- `voiceexact`: words asked equal words spoken.
- `voiceseam`: provider swaps by setting.
- `talkstream`: drops, late events, refunds, held sentences.
- `talkpause`: silence within 30 ms of the mark.
- `talkbarge`: stops by 300 ms; coughs do not.
- `audioowner`: book words never enter a story.
- `talklive`: 30 real turns nightly, p50 and p90.

Each must fail on a broken build first.
