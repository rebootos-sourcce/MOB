# CQ hub, technical spec, round 2

Prices and vendor speeds: web summaries. Confirm first.

## 1. Conflicts settled

|Conflict|Ruling|
|-|-|
|Live rim vs iPhone recogniser|Desktop: loudness. iPhone: steps on heard words. Tap interrupts until a real phone passes 20 of 20 turns with both microphones open|
|Audiobook shares the voice ceiling|Two daily pots, 20,000 characters each. Books take at most a third of the global 300,000. Check the whole book fits before "Ready?"|
|Exact words|99.5% overall, **zero** changed names, numbers or negatives. Fail means read-aloud voice|
|Systems' `{say,do,arg}` vs streaming|Typed events: `act`, `say`, `audio`, `end`, `fail`. Action first, validated whole; sentences follow|
|One model call, but reads need answers|Rules or the app read the record and write the answer. The model never describes a result it hasn't seen|
|Pause marks|Splitter turns marks into silence, then strips them before check, screen, voice and count. Bad marks are dropped|
|Model switch|`TALK_PROVIDERS` picks the company only. Add per-model settings: thinking, cap, streaming. Same shape for voice|
|Disk, CI|3.6 GB free, 95% full. No new worktrees. Bake-off runs once in GitHub Actions, audio kept 7 days. Live test nightly only|

Also: raise `TALK_DEVICE_TURNS` 300 to 1,500 and `TALK_GLOBAL_TURNS` 20,000 to 100,000.

## 2. Voice: the decision

**Plan on a true read-aloud voice. Realtime mini must beat it, not the reverse.** OpenAI's `tts-1`, `tts-1-hd` and `gpt-4o-mini-tts` all reportedly stop 6 January, so `tts-1-hd` is out.

**Default: ElevenLabs Flash v2.5**, used here before. **Backup: Deepgram Aura-2.** Azure only if both fail.

|Voice|First sound, reported|Per 1M characters|Per conversation minute*|
|-|-|-|-|
|gpt-4o-mini-tts|Measure|Token priced|~0.6c|
|Realtime 2.1 mini|Measure|$20 per 1M sound tokens|~1c plus input|
|ElevenLabs Flash|188 to 350 ms|$40|~1.4c|
|Deepgram Aura-2|Under 200 ms|$27 to $30|~1.1c|
|Azure neural|~200 ms (HD)|$16 to $22|~0.6 to 0.8c|

*Estimate: 900 characters a spoken minute, CQ speaking 40%.

**Protocol**

1. **200 lines:** 80 golden replies, 40 recorded CQ lines with names replaced, 30 release lines, 20 knowledge, 30 traps (names, numbers, "no", fragments). No private words go to vendors.
2. Three takes each, 600 per voice. Warm and cold.
3. **Score:** lower case, strip punctuation and marks, expand numbers and contractions. Two transcribers. Either disagrees: a person listens. Only confirmed errors count. Realtime's own transcript is not proof.
4. **Listen:** five people, 20 lines, names hidden, score 1 to 5.

|Pass|Threshold|
|-|-|
|Exact words|99.5%, zero meaning changes|
|Cut endings|0 of 600|
|First sound|p50 300 ms, p90 500 ms|
|Failures|Under 0.5%|
|Natural|4.0, and no worse than today|
|Cost|Under 2c a minute|

- **Runs it:** QA. Technical reads speed, narrative judges sound. Total about $15.
- **Reuse:** `voice-realtime-contract.mjs`.
- **Keys, not requested yet:** `OPENAI_API_KEY`, `ELEVENLABS_API_KEY`, `DEEPGRAM_API_KEY`; `AZURE_SPEECH_KEY` and `AZURE_SPEECH_REGION` if needed.
- A new vendor hears replies quoting him. Update the privacy text.

**Emergency:** backup vendor, then kept lines, then text. Browser `speechSynthesis` can be built behind `VOICE_EMERGENCY_BROWSER`, **off**: the standing ruling forbids it. Only he turns it on.

## 3. Words: `gpt-6-luna`

About $0.10 in, $0.50 out per million tokens. Current words model stops 14 January.

**Trap:** our request sends no thinking setting. Luna defaults to medium, and hidden thinking spends the 160 tokens. Replies could come back empty. Send `reasoning_effort: none`.

|Test, 200 golden turns x 3|Pass|
|-|-|
|Empty, or cut at 160|0 of 600|
|Hidden thinking tokens (`tok_reason`)|0|
|40 words or fewer|99%, never over 50|
|Passes line check|95%|
|Right action|95%; unapproved writes 0|
|First sentence|p50 350, p90 600 ms|

Medium thinking must turn it red. If "none" reads flat, try low, 400 cap. If Luna fails: Claude Haiku through the existing Anthropic adapter.

## 4. Latency and watching

|Stage|p50|p90|Stamp|
|-|-|-|-|
|End of speech|450|800|`end_decided`|
|Upload, charge|70|130|`charged`|
|First sentence|350|600|`sentence1`|
|Check, action|10|70|`checked`|
|Voice, warm socket|250|330|`voice_byte1`|
|Playback|50|70|`audible`|
|**Total ms**|**1,180**|**2,000**|stop to audible|

Gates tighten: P0 2,500 and 4,000; P1 1,500 and 2,500; P2 the table.

|Watch|Alarm|
|-|-|
|Empty, held, failed replies|1%, 5%, 1%|
|Voice fallback|2%|
|Characters, both pots|80%|
|Chosen pause|Logged apart|
|Action failed, by name|Any "done" without a save|

Logs hold codes, times and counts. Never words.

## 5. Delivery

|When|Work|Owner|
|-|-|-|
|**P0** 22 to 24 Dec|Voice seam, corpus, scorer|Technical, narrative, QA|
|26 to 29 Dec|Bake-off, keys in place|QA|
|30 Dec|Pick voice. Missed: ElevenLabs|Technical|
|2 Jan|New voice live, old one behind the switch|Systems|
|3 to 5 Jan|Practise backup switch|QA|
|8 Jan|Luna live|Systems|
|9 Jan|Player, marks, stamps, two pots, iPhone test|Technical, QA|
|**P1** 10 to 20 Jan|Stream, Worker check, executor, one sound owner, desktop interrupting|Systems, gameplay, experience|
|**P2** 21 to 31 Jan|Own transcription, iPhone interrupting, early start|Technical|

**Slip:** P2 moves. 2 and 8 January don't.

**Gates:** `voiceexact`, `voiceseam`, `wordsmodel`, `voicepots` (P0); `talkstream`, `talkpause`, `talkbarge`, `audioowner`, `hubact`, `hubinject` (P1); `talklive` nightly. Each fails on a broken build first.

## 6. Changed from round 1

- `tts-1-hd` out. Read-aloud leads, not Realtime.
- Read-aloud cost corrected: about 1 to 1.5c, not 2 to 3c.
- Stricter scoring; thinking trap found.
- Gates staged, ceilings split, dates added.
