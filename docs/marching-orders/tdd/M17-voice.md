# M17 · Voice

Status: level 2, 24 December 2026. Checked against `studio/src/app.js`, `docs/measured-browser-run.md`, `TASKS.md`, `DECISIONS.md` and `03-system-architecture.md`. Research: R2, R1.

## 1. Purpose
Voice is how he drives the product: he talks, Virgil acts and answers. It serves the creative brief's first test, "He talks, and the work is done." A word said to the camera must never change anything.

## 2. State today
- **Push to talk, built.** `listen()` in `app.js` uses the browser's own speech recognition, one sentence, `en-US`, then stops. Where that recognizer processes the sound is not covered by a research note: UNVERIFIED.
- **Safe during a take, built.** `listen()` returns early when `T.cap` is set, and the Talk button is disabled.
- **Commands, built.** `command(t)` matches fixed patterns such as next, open a lane, approve, send back and release.
- **Say-back, built for release only.** `T.pending` and `confirmLine()` say what was heard and wait for yes.
- **Gaps in the code.** A spoken "send it back to edit" calls `kick()` at once with no say-back. A spoken "approve" approves at once. The typed box accepts "stop" during a take and calls `stopRec(true)`.
- **Spoken lines, built.** `say(text)` uses the browser's speech synthesis when `S.speak` is on, with the default voice.
- **Not measured:** the microphone, push to talk and spoken lines have never run on a real device.
- **Not built:** hold-to-talk, always-ready mode, a local ear, free speech to the model, barge-in, a latency log.

## 3. Components
| Component | Does | Runs | State |
| --- | --- | --- | --- |
| VoiceGate | One state machine: `off`, `ready`, `hearing`, `thinking`, `speaking`, `locked` | Page | Not built |
| Ear | `start()`, `stop()`, `onText(text, confidence, final)`. One adapter per speech engine | Page, worker | Browser adapter built |
| Grammar | `parse(text) -> {kind:'command', tool, input} | {kind:'free', text}` | Page | Patterns built inside `command()` |
| Confirmer | Say-back and yes or no for owner and release actions | Page | Release only |
| Mouth | `say(text, {urgent})`, queue, cancel | Page | Minimal |
| VoiceLog | One event per utterance, with timings | Page | Not built |

## 4. Contracts
Reads names of lanes, pieces, platforms and personas from M02. Writes events only. No assets, no jobs.

**Event.** `{ what:'voice.heard', via:'voice', before:null, after:{ text, confidence, kind, tool, ms_to_text, ms_to_action } }`.

**Tools.**
| Tool | Class | Input | Output |
| --- | --- | --- | --- |
| `voice.listen` | owner | `{mode:'push'|'ready'}` | `{state}` |
| `voice.stop` | read | none | `{state}` |
| `voice.say` | read | `{text, urgent}` | `{spoken:boolean}` |
| `voice.status` | read | none | `{state, ear, connected}` |

`voice.listen` is `owner` because only he opens a microphone.

**Order of operations for one utterance.**
1. VoiceGate checks `capture.status`. If a take is running, state is `locked` and nothing below runs.
2. Ear returns final text and a confidence from 0 to 1.
3. `Grammar.parse(text)`. Fixed patterns first, with slots filled from M02 names.
4. A command whose tool is `read`, `make` or `change` goes to M01's `callTool` with `via:'voice'`.
5. A command whose tool is `owner`, or `review.approve`, or any release, goes to Confirmer.
6. No pattern match: the text goes to M01's planner as free speech. With no model connected, Virgil says "No AI model is connected. I can take these commands" and lists five.
7. The result line goes to `Mouth.say` if voice is on.

**Commands versus free speech.** The grammar is a closed list and makes no model call, so it works at Prototype and costs nothing. Free speech is everything else: "tighter in the middle", "make the short about the grinder". The model may answer free speech by proposing an `owner` action. It never calls one. The proposal goes to Confirmer, and his yes is the call.

**Confirmer.**
- Says back: "I heard: send piece 2 back to Edit. Note: the middle drags. Clips, Package and Schedule go out of date. Yes or no."
- Waits 8 seconds. Only yes, yeah, yep, confirm or correct count as yes. Anything else, or silence, is no, and Virgil says "Left as it was."
- Below 0.80 confidence, or with a slot it cannot fill, it asks instead of saying back: "Back to which lane?"
- `library.delete` and any key change can be opened by voice and are finished by a click.

## 5. How it connects
M03 tells VoiceGate when a take starts and ends. M01 receives every command and all free speech, and returns the line to speak. Nothing goes out of date when voice changes.

## 6. Techniques
**Build now**
- Push to talk through the browser's own recognizer, as built. Add hold-to-talk on the space bar.
- Say-back before acting, already ruled for release, extended to kick-back and approve.
- Moonshine v2 tiny or small as a local streaming ear, a model that transcribes while he talks (R2, section 1). Average word error 12.0 and 7.8 percent, 50 to 258 ms response on an Apple M3, MIT for English (R2). Word timings UNVERIFIED (R2), not needed here.

**Build next**
- Always-ready mode on Moonshine only, so no sound leaves the machine while the microphone waits (R2).
- Whisper base through transformers.js as the fallback ear where the browser has no recognizer. It runs after the sentence ends, not while he talks (R2).
- A paid speech service behind the server for hard rooms. R2 lists batch prices near 20 cents an hour. Live pricing and live support are UNVERIFIED (R2). Needs his go-ahead: a key and a paid call.

**Frontier**
- One sentence planned by the model into several tool calls (R1). Real once M01's Demo steps land.
- Knowing it is his voice and not a guest's or a video's. R2 covers who-spoke-when labels, not proof of a speaker. Early. Say-back is the guard.

Rejected: Parakeet for commands, a 1.24 GB download (R2). Always listening by substring match, which let the desktop recorder stop a take on a spoken "stop" (`TASKS.md`).

**Always-ready, made safe.**
- Off by default. He turns it on, and a mark shows the microphone is open.
- A sentence counts only if it starts with the address word, "Virgil".
- When a take starts, VoiceGate goes to `locked`: the command ear is stopped, not muted. `Grammar.parse` throws if called while locked. Stop is a button or a key, by hand.
- The ear closes while Virgil speaks and while any player is making sound, so the product cannot command itself.
- Virgil never speaks during a take.

**Text to speech.** Built: the browser's default voice. Neither research note surveys text to speech, so no better voice is named here. That needs a research pass first. Requirements a replacement must meet: starts within 300 ms, stops within 100 ms when he begins to talk, speaks two sentences at most and shows the rest, and is not a copy of his voice.

## 7. What the persona and the lookbook control here
No fields are read. Grammar resolves a spoken persona name to its id, and "like the third one" to a lookbook reference id.

## 8. Build steps by stage
**Prototype**
1. Lift the patterns out of `command()` into `Grammar.parse`. Done: every current phrase returns the same tool.
2. Route kick-back and approve through Confirmer. Done: "send it back to edit" changes nothing until yes.
3. Refuse typed "stop" as a command while recording. Done: the take keeps running.
4. Hold-to-talk and VoiceLog. Done: each utterance writes one event with both timings.
5. Where the browser has no recognizer, the Talk button reads "Voice is not available in this browser".

**Demo**
6. Moonshine adapter in a worker. Done: push to talk works with the network off.
7. Free speech handed to the planner. Done: "tighter in the middle" reruns Edit and explains.
8. Barge-in. Done: speech stops within 100 ms of the key going down.

**MVP**
9. Always-ready mode with the lock. Done: the test in section 9 passes on his machine.

## 9. Acceptance tests
- Unit: `parse` returns a command for each listed phrase and `free` for the rest.
- Unit: `parse` throws while locked. No event other than `voice.locked` is written during a take.
- Unit: silence after a say-back leaves state unchanged.
- Smoke: one piece walked by typed grammar phrases.

**With a real microphone, by him.**
1. Ten commands at desk distance, then at two metres. Count the misses.
2. The same with music playing in the room.
3. During a take he says "stop", "approve" and "send it back" to camera. Nothing happens.
4. Virgil's spoken line does not trigger a command.
5. Time from end of speech to action, read from VoiceLog.

## 10. KPIs this module owns
Spoken share. It feeds Touches per piece and Stalls. It also logs time from speech to action, a measure, with no target set.

## 11. Risks, and decisions that are his
| Risk | Answer |
| --- | --- |
| A misheard owner action | Say-back, 0.80 floor, silence is no |
| The browser recognizer sends sound out | UNVERIFIED. The screen says which ear is in use and whether it is local |
| Another voice in the room | Push to talk stays the default |

His decisions:
- **Voice on by default.** Example: Virgil speaks every line, or only when asked.
- **The address word.** Example: "Virgil", which is a working name.
- **Always-ready at all.** Example: on at the desk, never on a laptop in a shared room.
- **Finishing a delete by voice.** Example: click only, as proposed, or a spoken yes.
- **A paid speech service.** Example: only when the local ear misses three times running.
