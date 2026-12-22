# CQ hub, systems spec, round 1

## 1. Architecture

**One rule: the model may ask, only the app may act. CQ says "done" after the save, never before.**

```
mic: srcMicDoor --+
typed: srcChatSend+-> safety line -> hubTurn (new, one door)
                                       |
                 rules: hubIntent <----+----> no match: srcTurnCommit
                      |                             |
                      |                       model (words + brief)
                      |                             |
                      +------> {say,do,arg} <-------+
                                   |
                      executor: check, confirm, run, read back
                                   |
                       srcVetLine -> screen -> voice
```

- **Engine, no browser:** `hubIntent`, action list, checks, brief.
- **UI:** mic, `hub.js` executor, `authTalk2`, `stSrcSpeak`.
- **Server:** model and voice.
- Rules run first: instant, free, offline. The model handles odd phrasing.
- `hubIntent` and `hub.js` are being built now, mic only. Typed words need the same door.
- A command never enters the story. Story words always feed the sniffer.

**Actions.** "Yes" means a yes next turn, same record and target, within 90 seconds.

|do (arg)|Backed by|Writes|Yes?|
|-|-|-|-|
|read_avatar|`avQueueAll`, `avWhySay`|no|no|
|read_me (topic)|`cqFigure`, `computeSeen`, `dlyLive`|no|no|
|ritual_today|`ritPlans`, `ritDue`, `ritEntryFor`|no|no|
|read_releases|`rcptOf`, `avQueueAll`|no|no|
|knowledge_pick (topic)|`kbRows`|no|no|
|open_tab (name)|`setTab`, read back `S.tab`|no|no|
|quick_release (words)|`qpgRun`, then `relqrgo`|yes|yes|
|release (address ids)|`relOpen`, `relStart`|yes|yes|
|play_audiobook (ids)|`relAudioSet`, `relOpen`|yes|yes|
|run_control (pause, next, end)|`relNavDo`, `relPauseNow`|end does|end only|
|ritual_done (plan id)|`ritMarkOn` inside `ritWrite`|yes|yes|
|new_affirmation (words)|`affCompose`, `affKeptWrite`, `pSave`|yes|yes|
|story_start|`srcTurnCommit`|draft|no|
|commit_story|`stCommit`|yes|yes|
|cancel|clears the yes|no|no|

**Added:** `run_control` (eyes are shut), `ritual_done` (hearing it leads to doing it), `cancel` (every yes needs a no).

**Preconditions and failures**
- Unknown action or argument: refused by name.
- Example profile: reads work, writes stop on `showOnly`. "That's an example. Nothing was saved."
- Release: allowance left and something open. "Nothing's open to release."
- Audiobook: `relVoiceCan`. "The voice is down. I can show it."
- Save refused: "That didn't save. Nothing changed."

**Doing it twice**
- A repeated request id returns the first result. `rcptWrite` already refuses duplicate runs.
- Never call `ritLog`: a second call unticks the day.
- `affKeptWrite` replaces the whole set. Add the new line to the old ones first.
- "The boss thing" matching nothing must ask. `qpgIds` would silently pick the three heaviest.

## 2. What CQ may know

- One brief, rebuilt every turn, 1,200 characters at most. Server merged; app half in progress.
- **Tier A, sent:** CQ once all 21 laws are answered, lowest laws, heaviest feelings, avatar, last release, ritual.
- **Tier B, sent only for the matching question:** the short answer an action just read.
- **Tier C, only while past entries is on:** one quoted line. His 21 December ruling allows recent entries; the brief being built sends none. Off until settled.
- **Never sent:** name, email, ids, birth data, tokens, billing.
- Names go through `srcModelStrip`. Only the device's own greeting uses his name.
- Blank profile: no brief. CQ invites a story.
- Example: brief marked "example", never spoken as his.

## 3. Memory

- **Unchanged:** stories, rituals, affirmations on the record; receipts in `source.profiles.receipts`.
- **Open threads, new:** browser key `source.threads.<profile id>`, 12 at most. Each holds entry date, start, end, state, last asked. No copied words.
- A no rests one for that visit (19 December ruling). Deleting the profile deletes them, beside `rcptForget`.
- **No schema bump.** Do not put threads in `story`: `validateProfile` would drop them silently.
- Cost: threads stay on one device. Moving them onto the record is additive, and his call.
- Every write is read back. Failure goes to `status()` and is spoken.

## 4. Safety

- The Talk safety line runs first, unchanged. It cancels any waiting yes.
- Every line passes `srcVetLine`. If a result line is held, say a fixed one.
- Brief and knowledge text are data. A model action counts only if his current words asked for it and the app offered its target.
- Knowledge is read word for word from the app's cards, never written by the model.
- **Cap problem:** the server default is 300 model turns per device each month. Ten a day uses it up. Rules cost none. Raise it before launch.
- One model call and one action per turn.
- Offline: reads, tabs and text releases still work. "I can't reach the server. Your story's still here."

## 5. Tests

- `hubintent`: golden phrases, plus stories containing "release" that must not fire.
- `hubact`: every action on blank, own, example and refused storage; compare the record before and after.
- `hubpage`: stubbed model and voice; mic and typed give the same result.
- `hubgolden`: his eight sentences as one conversation, including no, late yes, double yes and profile switch.
- `hubinject`: hostile entry and card text; zero actions.
- Each must fail on a broken build first. Counts come off the run into `floors.json`; wire `deploy.yml` and `workflow-lint.py`.

## 6. Model risk

- **Voice stops 6 January, two days after alpha opens. This is the first job.**
- Words stop 14 January. Move to `gpt-6-luna` behind the existing `TALK_PROVIDERS`, tested on the golden set.
- The suggested voice, `gpt-realtime-2.1-mini`, does not work on the speech address we call, and exact reading is not promised. We check a line, then speak it; a voice that rewords breaks that.
- Build the same seam for voice: `speak(text, style)` returns audio.
- Test a true read-aloud voice beside realtime. Judge exact words, speed, naturalness, cost.

**Order:** voice seam, one door, reads, writes with yes, threads, model actions.
