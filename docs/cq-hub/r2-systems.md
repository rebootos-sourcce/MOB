# CQ hub, systems spec, round 2

Read at app `9512ae98d`, server `e95b3a35`.

## 1. Conflicts, settled

1. **"act" already means the kind of talk turn.** An action is `do`, everywhere. `do` arrives before words. The model never says "done".
2. **Line check on the server.** It can't see his record. The phone checks again and holds sound until it passes.
3. **Saved journal text.** His 21 December ruling allows recent entries. The brief being built, and its privacy page, say never. Alpha: seat only, past entries on. Quotes need a new page first.
4. **Example profiles.** The server tells the model the notes are "true and theirs". Wrong for an example. Send `subject`; older servers get no brief. Reads only.
5. **"My no counts" can't be saved.** Tested: `affKeptOk` refuses it. Lines must open "I am", "I speak" and so on. V1: CQ composes, reads back, keeps. Own words later, as a second protocol.
6. **Audiobook has no library.** It is a release read aloud.
7. **Free tier isn't 10 against 25.** Ten counts new patterns a week; 25 counts lines spoken. Ten patterns fill a 25 line session.
8. **One door, nobody moved.** `hubTry` is mic only, and "ritual" changes page. Put it in `srcChatSend` too; read the ritual, don't jump.

**Caps:** 300 turns is ten a day. Pick: 1,200 per device, 3,600 per network, 60,000 total. His bill, so flagged.

## 2. Final actions

Every function was found in trunk. Reads return `done` or `failed`. Writes return `started`, then `saved` or `failed`.

|do (args)|Needs|Backed by|Writes|Yes|Fail key|
|-|-|-|-|-|-|
|read_avatar|reading|`avQueueAll`, `avWhySay`|no|no|empty_avatar|
|read_me (topic)|reading|`cqFigure`, `dlyLive`, `insightRead`|no|no|empty_record|
|read_ritual|plan|`ritPlans`, `ritDue`|no|no|empty_ritual|
|read_releases|ledger readable|`rcptRead`, `rcptOf`|no|no|empty_releases|
|read_knowledge (topic)|match|`kbRows`, `kbxFind`|no|no|no_match|
|open_tab (name)|known name|`setTab`|no|no|not_here|
|quick_release (words)|own, allowance, target|`qpgRun`, `qrReady`, `relNavClick`|yes|yes|no_target|
|release (ids)|own, allowance|`relOpen`, `relStart`|yes|yes|none_open|
|play_audiobook (ids)|above, voice up|`relAudioSet`, `relOpen`|yes|yes|voice_down|
|run_control (pause, resume, next, end)|run open|`relNavDo`, `relPauseNow`|end|end|no_run|
|ritual_done (plan)|own, due|`ritWrite`, `ritMarkOn`|yes|said it|no_match|
|new_affirmation (theme)|own, shape passes|`affCompose`, `affKept`, `affKeptWrite`, `pSave`|yes|yes|not_saved|
|story_keep|own, words|`stCommit`|yes|yes|not_saved|
|cancel|yes waiting|clears it|no|no|none|

- "Breathing's done" is its own yes. Two matches: ask which.
- `saved` for a release means its receipt landed, not that it began.
- Quick sessions ignore `relPauseNow`; use the session's own pause.
- Shared failures: `example`, `not_saved`, `cap`, `offline`. One table, one line each.
- Knowledge lines use the existing `define` kind. "Vagus nerve" fails only as `friend`.

## 3. Final talk contract, `hub-1`

`POST /v2/talk/reply` stays.

|Request|State|Rule|
|-|-|-|
|text, act, device, recent, provider, consentVersion, identityVersion|live|unchanged|
|hint, ask, brief|server live; app brief in progress|1,200 characters|
|hubRevision `"hub-1"`|new|gates all below|
|turnId|exists|now on every hub turn|
|subject `self`, `example`|new|no field, no example brief|
|offer `[{do, args}]`|new|eight at most; model picks only from it|
|beats, stream|new|true asks for them|

**JSON reply:** today's fields, plus:

```
hubRevision, turnId,
do: {do, args} | null,
beats: [{at, ms: 300|600}]
```

- `text` never holds `|`. Old clients can't show it.
- **Stream events:** `open`, `do`, `say {n,text,beats}`, `audio {n}`, `end {left}`, `fail {n,code}`. Each carries turnId.
- **Capabilities:** add `hub: {revision, beats, stream, subject}`. Absent: send none, use today's path.
- Old server ignores `stream` and returns JSON.
- `context`: an unused second name for the brief. Never send.

## 4. Data

|Key|Holds|
|-|-|
|`source.profiles.threads` (new)|`{v:1, rows}`: id, pid, entry date, start, end, length, state, last asked. 12 per profile|
|`source.captions` (new)|on or off|
|`source.profiles.receipts`|unchanged|
|`source.ack3.*`, `source.fixv2.*`|sound clips, in progress|

- Waiting yes: memory only.
- **No schema bump:** nothing joins the record.
- Entry changed: drop the thread.
- `profDelete` must clear threads.

## 5. Risks

|Risk|Owner|Close by|Mitigation|
|-|-|-|-|
|Voice model stops 6 January|Tech|2 January|Seam, 200 line test, switch|
|Alpha opens on a dying voice, 4 January|Production|2 January|New voice live, or text ready|
|Word model stops 14 January|AI|8 January|Golden set, then switch|
|Talk cap silences testers|Systems|3 January|Raise; say `cap` aloud|
|Audiobook eats daily voice (20,000 characters)|Tech|3 January|Separate counter|
|Brief ships before privacy page|Systems|with merge|Same merge|
|Example spoken as him|Systems|before brief|`subject`|
|Story read as command|Gameplay|3 January|Golden stories, zero actions|
|OpenAI hears spoken lines|Owner|beta|Deferred by his ruling|

14 January comes from the brief; I didn't verify it.

## 6. Changed in mine

- Threads: one ledger, not a key per profile.
- `ritual_done`: no second yes.
- Affirmation takes a theme, not words.
- `commit_story` is `story_keep`; `story_start` cut, talking is the start.
- Knowledge needs no new check kind.
