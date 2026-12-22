# CQ, as built: technical design

22 December 2026. Read off MOB trunk `0c1ac6dd9` and Reboot-OS main `e099d9c5`. `/atuned` on atuned.world carried the `0c1ac6dd` stamp when this was written.

CQ is the talk AI. The screen says SeaQ and older code says Source AI. All three are one thing.

**This file says what the code does.** What we want next is in `FINAL-CQ-HUB-SPEC.md` and the two addenda beside it. Where they differ from this file, this file describes today.

| Mark | Meaning |
|---|---|
| BUILT | In the code at the commits above, and read there |
| PARTIAL | Some of it works; the missing part is named |
| NOT BUILT | Specified or wanted, and not in the code |

Limits quoted here are settings read from the code on this date. Read them off the file before relying on them. Test counts appear only in section 8, dated.

## Read this first

Four things this pass found that are not on any list yet.

1. **The owner exemption does not reach written replies.** The server lifts the limits for a signed in owner (PR #167). The app never sends the sign in with a talk request, on purpose, so the server cannot tell it is him. The voice does send it. Section 7.
2. **Several talk gates are red on trunk.** `srctalk2`, `talkack`, `srcthread`, `srcchat`, `voice` and `srcmodelpage` did not pass in our run. Only `srctalk2` is traced: the test is stale and the product is right. The others could be stale tests or real faults, and nobody has checked. Section 8.
3. **`personbrief` is not registered** in `deploy.yml` or `floors.json`, so nothing runs it automatically.
4. **The main gate workflow is not running on trunk pushes.** The latest `deploy.yml` runs GitHub lists are pull requests from 21 December. Until that changes, a local run is the only evidence.

## 1. Purpose, and what the owner ruled

CQ is a friend on the Story page who listens, knows the person's record, and can run a fixed set of things in the app when asked.

| Ruling | His words | Where recorded |
|---|---|---|
| A natural friend | "Like you're having a conversation with a friend who just happens to be a CQ of 100." | `DECISIONS.md`, 19 Dec |
| Normal talk | "the talk AI is a normal conversation" (the team's record of it) | `DECISIONS.md`, 21 Dec |
| Pulls threads | "Find something interesting that sounds like the sniffer is detecting something. We pull on it and see where it goes." | `DECISIONS.md`, 19 Dec |
| Does not hammer | "We don't hammer a person with threads. It's a very natural conversation." | `DECISIONS.md`, 19 Dec |
| Curious, many angles, both charges | "CQ is curious, pulls threads, asks from multiple angles... also looking for jouissance, building a full picture of BOTH charges." | `engine/sourceai.js`, 22 Dec |
| Knows the person | "Why can it not communicate to me about me? Not hooked to my avatar system?" | `DECISIONS.md`, 22 Dec |
| Journal text may go to the model | "Any context." | `DECISIONS.md`, 22 Dec |
| Runs the product | "from my story dashboard I should be able to control everything in the entire system." | `DECISIONS.md`, 22 Dec |
| Starts on yes | "when you're ready, let's start on your yes." | `DECISIONS.md`, 22 Dec |
| Avatar in the third person | "the avatar", never "your avatar" (the team's record of it) | `DECISIONS.md`, 22 Dec |
| No extra spend, no testers yet | Passed on by the coordinating session. No word for word quote is in `DECISIONS.md`. | Not recorded |

**Jouissance**, in this code, means a good thing overdone.

## 2. Architecture and data flow

```
mic -> browser speech recognition -> end of turn -> srcMicDoor --+
typing -> srcChatSend ------------------------------------------+
                                                                |
   safety read, first, on every route                           |
   hubTry: on the fixed list?  yes -> the app acts and says a fixed line. No model.
                               no  -> story text, sniffer, topic, brief
                                        |
                       authTalk2 -> POST /v2/talk/reply -> OpenAI
                                        |
   shape check -> stock opener cut -> unbacked "you felt" cut -> line check -> number check
                                        |
                       words on screen, then POST /v2/voice/stream -> sound
```

The live route is **v2**. `/v1/talk/reply` remains as the fallback for a server without v2.

| Part | What it does | State |
|---|---|---|
| Microphone | The browser's own speech recognition (`ST_REC`, `ui/storyui.js`). Chrome's sends audio to Google. | BUILT |
| End of turn | Unchanged words are taken after `ST_EARLY_MS`. A sentence left open ("and", "my") waits `ST_EARLY_OPEN_MS` more. | BUILT `56bd90724` |
| Late words | One or two words after the take join the same turn, so there is one request and not two. | BUILT `56bd90724`, `782833b9c` |
| Own voice filter | The mic is held while CQ speaks and for a short tail. `srcEcho` drops its own line if it comes back. | BUILT |
| Request | Turn text, act, last few turns, topic hint, `ask:false` when the last reply asked, brief, a random device code. | BUILT `da9693f07`, `b301dbf06`, `6aae34df0` |
| Long stories | 1,500 characters a turn. Longer than the server takes is cut at a word. Past 1,500 the device answers. | BUILT `782833b9c`, PR #166 |
| Name removal | `srcModelStrip` replaces name, email, long numbers and ids with brackets before anything leaves. | BUILT |
| Speech | OpenAI voice, played from its first bytes. Safari and every iPhone browser wait for the whole clip. | PARTIAL |
| Timing | `ui/talktiming.js` stamps each turn, from end of speech to first sound. Shown with `?timing=1`. | BUILT `ab87a16f5` |

### Checks on a model reply, in order

1. **`srcModelTake`**: one paragraph, right length, no brackets back.
2. **`srcStockCut`**: a first sentence that opens "That sounds", "I hear you" and similar is cut whole. If nothing is left, CQ says "Go on." BUILT `b301dbf06`, `782833b9c`.
3. **`srcFriendCut`**: cuts a "You felt X" that neither his words nor the brief support. The rest stays. BUILT `430a45e35`.
4. **`srcLineOk`**: the page's door onto `srcVetLine`. A reply is read as kind `friend`, which holds only: a feeling or body of its own, advice, a promise, pressing after a no, and an unsaid pattern or diagnosis. BUILT `430a45e35`.
5. **`srcBriefGround`**: a number or day in the reply must be in the brief or his words. It runs when a brief was sent. BUILT `6aae34df0`.

Other lines, such as readings, cards and definitions, use the same check with stricter kinds.

### When there is no good reply

| Case | What he hears |
|---|---|
| Model failed, late or off | The device's own line for that turn |
| Reply held by a check | "What's been going on with the {heaviest feeling}?", or "Tell me about {topic}.", or "Tell me more." No second model call. |
| Monthly replies used up | A notice, then device lines |
| Voice fails | Words stay on screen. The browser's own voice is never used. |

**The nod.** A short saved clip ("Okay.", "Got it.") plays from the browser only after a long turn (over 25 words or 8 seconds), at most once in 20 seconds, never after a question. `ui/srcnod.js`. BUILT `da9693f07`, `b301dbf06`.

## 3. The server prompt

Lives in Reboot-OS `atuned/server/src/talk.js`. The live server names its model as `gpt-4o-mini`, read from `/v2/talk/capabilities`.

| PR | What it changed | State |
|---|---|---|
| #162 `679a8d31` | A friend on the phone, not sympathy then a question | BUILT |
| #163 `98cedc6f` | `ask:false` means no question this turn; stock openers banned | BUILT |
| #164 `65459a16` | One slow, late night friend voice for all four talk styles | BUILT |
| #165 `e95b3a35` | Accepts the brief, marked as data and never as instructions | BUILT |
| #166 `fc97003b` | Long stories, one length rule, cut off replies kept, higher monthly limits | BUILT |
| #167 `943709d2` | Owner limits lifted, use still counted | PARTIAL, section 7 |
| #168 `e099d9c5` | The curiosity block | BUILT |

**What the prompt holds**

- **`TALK_FRIEND`**: the persona. React to the exact detail, ask about half the time, one remembered thing per reply, never diagnose or advise.
- **`ask:false`**: swaps the asking line for "Do not ask a question this turn" and drops both curiosity lines.
- **Topic hint**: sent as "Not told yet: {topic}", to be asked in the model's own words. Ignored when `ask:false`.
- **Brief**: fenced with a random marker made for that request.
- **Length**: usually under 30 words, up to 60 only when asked to explain.
- **Hard stops**: 160 tokens a reply, last six turns sent on, eight second wait on the server. The app waits 9.5.
- **Cut off replies**: kept up to the last whole sentence.

The server also accepts a fuller data block (`context`). The app's request does not send one; it sends the brief.

## 4. The person brief

Built on the device every turn by `srcPersonBriefNow` and `srcPersonBrief`. At most 1,200 characters. BUILT `6aae34df0`, `d794fddbe`.

**In it, in the order kept:**

1. CQ and its band, only once all 21 laws are answered
2. Three lowest laws
3. Three heaviest feelings and where they sit
4. Who the avatar is becoming
5. The mask, only if he picked one
6. What the avatar releases first
7. Last release
8. Streak, and whether today is done
9. Today's ritual
10. Root, domain and archetypes
11. One change this week
12. Where the last entry landed
13. Short excerpts of the last three entries, newest first, about 200 characters each

| Rule | State |
|---|---|
| Excerpts shrink first when space is short, then the oldest drops | BUILT |
| Items 12 and 13 go only while "Use my past entries" is on. No answer counts as on; his own no is kept. | BUILT |
| The name is never sent | BUILT |
| An entry the safety read holds is never sent | BUILT |
| What the last reply used is left out next time, unless he raises it | BUILT |
| A blank profile, and an older server, get no brief | BUILT |
| A worked example is never sent to the model | BUILT, in `srcModelEligible` |
| The brief says whose record it is (`subject`) | NOT BUILT |

The Privacy page and Account copy say excerpts are sent.

## 5. The hub

`engine/hubintent.js` matches the words. `ui/hub.js` acts. **No model decides or runs an action.**

First set: `22743b2f3`, then `314c6c20b`, on trunk by `19cbb8859`. Second set: `8427f4a29`, on trunk by `21673247e`.

| He asks | What happens | Yes needed |
|---|---|---|
| Quick release, with or without a story | Finds the story, opens the ready screen, names it | "Start?" |
| Run an audiobook | Same, read aloud | "Start?" |
| New affirmation | Composes one line from a quality such as courage | "Keep this?" |
| Let me tell you a story | Only listens until he says he is done | "Keep this?" at the end |
| What are my releases | Says the last one or two | No |
| Something from the wisdom school | Reads one real card | No |
| How is my avatar | Says what it releases first | No |
| What is heaviest | Names it | No |
| What changed | Says one thing | No |
| Show me a page | Opens it | No |
| My ritual | Names today's practice | No |

**Rules, all BUILT**

- A yes counts only in the very next turn, within 90 seconds, for the same thing named.
- "The boss thing" with no match asks "Which story?" and never guesses.
- Turns over 16 words are never commands.
- Spoken and typed requests use the same matcher. With a release open, the release's own mic hears the yes (`hubRelHeard`).
- An example profile can show a screen. It never writes.
- A new affirmation is added to the kept set, never swapped for it. Seven lines is the most.
- In story mode, "release my anger" stays story. The mode ends after ten quiet minutes.
- If an action fails, CQ says nothing changed.

**The audiobook** is a release read aloud. There is no library. His own words stay on screen and are not spoken.

| Not in the hub | State |
|---|---|
| Mark a ritual done, pause or next inside a release by asking CQ | NOT BUILT |
| An affirmation in his own words | NOT BUILT, refused politely |
| Threads kept between visits | NOT BUILT |
| The model proposing an action (`hub-1`) | NOT BUILT |
| New lens states and the ready card | NOT BUILT |

## 6. The sniffer

It reads the story on the device. No model is used.

**Polarity.** BUILT `a9b6d1200`, tuned in `35d271e2b`.

- Every catch is **weight** or **light**.
- Light comes from its own word list, `LEXLIGHT` (`engine/lexicon.js`), read by `engine/light.js`.
- Light is a separate list from imprints. It never raises or lowers a charge, is never offered for release, and is never saved.
- A word like "crying" turns to light only beside a good word, with no loss word and no turn such as "but" or "then" in between.
- "My daughter passed her test" is light. "My mum passed before my exam" stays a loss.

**The `over` flag.** Marks a good thing overdone ("couldn't stop", "drunk on"). BUILT.

**The angle.** `srcAngle` picks which side to ask from. It covers nine open parts of a story: trigger, behaviour, contact, body, belief, goal, prediction, feeling, meaning. BUILT `a9b6d1200`.

| Angle | Topic sent |
|---|---|
| moment | how it started; what they did next |
| person | who was there |
| joy | the best part; when they last felt fully alive |
| body | where they felt it |
| repeat | where else it happens |
| first | the first time |
| family | who else in the family does it |
| words | another word for theirs |
| opposite | when it was the other way |
| contrast | just before; what came after |

- Never the same angle twice running.
- Light goes to joy first. `over` goes to contrast.
- After a loss: no joy, no opposite.
- If he passed or is upset: no topic.

**Split sentence fix.** BUILT `782833b9c`. Words that arrive just after a turn is taken are now read as part of the whole sentence by the safety read.

**Reversal, dated 22 December 2026.** The 3 November test let a stated intent opening "going to" or "gonna" be read as an overwork figure of speech when followed by words such as "at work". That is reversed: those openings no longer take the exception. The four old rows in `tests/engine.js` moved to the opposite list, with the reason beside them. The cost is that the line may sometimes show on a real joke.

## 7. Limits and cost

**Settings in the code. All can be changed in Cloudflare, and we cannot see dashboard overrides from here.**

| Limit | One person or device | One network | Everyone |
|---|---|---|---|
| Voice characters a day | 20,000 | 60,000 | 300,000 (180,000 of it for people not signed in) |
| Written replies a month | 1,200 | 3,600 | 60,000 |

The limits ignore the plan someone pays for. Release narration shares the voice limit.

**Money. Every figure is an ESTIMATE** from `ADDENDUM-talktime.md`, assuming 750 characters a minute, 1.5 cents a voice minute (unverified) and $0.0005 a written reply.

| | Arithmetic | Most a month |
|---|---|---|
| Voice | 300,000 / 750 x $0.015 x 31 days | about $186 |
| Written replies | 60,000 x $0.0005 | about $30 |

These are ceilings, not forecasts. There is no real bill behind them yet. If the voice is billed by time and speaks slower than assumed, the voice line goes up.

**Stored zero fix.** BUILT `bbb487165`, on trunk by `ee770b66e`. A browser that once hit the monthly limit remembered "none left" until the next month, even after the limit was raised, so he heard stock lines. It now asks again after ten minutes, and ignores zeros stored by older builds.

**Owner exemption, PARTIAL.** `OWNER_ACCOUNT_IDS` must hold his account id in Cloudflare; whether it does is not confirmed.

| Route | With the id set and signed in |
|---|---|
| Voice | Limits lifted. The app sends his sign in. |
| Written replies | **Not lifted.** `authTalk` and `authTalk2` send no sign in, so no account is joined to the words. |

## 8. Tests and gates

Run on 22 December on `0c1ac6dd9`, in a sandbox, with stand-in servers and microphone. The counts are that day's readings. **For any later build, read them off the run.**

| Gate | Holds | Reading |
|---|---|---|
| `engine` | The whole engine, with the safety read | 9646 passed, 0 failed |
| `hubintent` | Each request, many phrasings | 342 passed, 0 failed |
| `hub` | The hub in a real browser | 86 passed, 0 failed |
| `personbrief` | Brief size, name, no repeats, on the wire | 26 passed, 0 failed. Not registered. |
| `sniffrecall` | Both polarities, loss lines, angles | 97 passed, 0 failed |
| `srcline` | The line check | 351 passed, 0 failed |
| `srclinepage` | Every marked line asks the check | 26 passed, 0 failed |
| `srcmodel` | Name removal, limits, stored zero | 235 passed, 0 failed |
| `srctalk2` | Routing and recent turns | **246 passed, 4 failed** |
| `privacyswitch` | Pages match the switch | 29 passed, 0 failed |
| `evidence` | What he said, and answers | 445 passed, 0 failed |
| `talkturn` | Late words, split sentences | 28 passed, 0 failed |
| `talkbase` | The talk scorer | 29 passed, 0 failed |
| `cqai007` | Conversation contract | 19 passed, 0 failed |
| `cqai008` | Identity | 10 passed, 0 failed |
| `cqai010` | Shared route | 16 passed, 0 failed |
| `nocaption` | No explaining lines on screen | 42 passed, 0 failed |
| `srcmodelpage` | Consent and a model turn in a browser | **Did not finish.** 290 checks passed, then a turn stopped responding. |
| `talkloop` | The talk loop | 134 passed, 0 failed |
| `talklong` | Long stories | 9 passed, 0 failed |
| `storyloop` | A story told in Talk | 40 passed, 0 failed |
| `talktiming` | Turn stamps | 18 passed, 0 failed |
| `talkheard`, `talksilence` | Heard sign, quiet rooms | 29 and 61 passed, 0 failed |
| `voicesend`, `voicesayback` | What is sent to the voice, and failures | 17 and 35 passed, 0 failed |
| `talktest`, `sniffpage` | The test panel, the sniffer page | 31 and 74 passed, 0 failed |
| `talkack` | The nod | **48 passed, 17 failed** |
| `srcthread` | People named across entries | **Stopped at a failed check**, "on a tie the one named first is named" |
| `srcchat` | The typed talk | **13 failures seen, and it hit our time limit** |
| `voice` | The voice in a browser | **27 passed, 1 failed** |
| `srcconvo` | Conversation walk | Unmeasured, hit our time limit |
| Reboot-OS talk, voice, owner and speed tests | The server half | 171 passed, 0 failed |
| `cqai007live`, `cohortlive` | Talk to the real model | Unmeasured |

**The four `srctalk2` failures** all come from fixtures of 601 characters, written when that was one over the limit. They need 1,501.

**The other red gates are not diagnosed.** Most `talkack` failures say no nod sounded. That fits the 22 December change to nod only after a long turn, but we have not confirmed it. Browser gates ran two at a time on a busy machine, so rerun each alone before calling it a fault.

**The blind test, plainly.** The sniffer does worse on lines it has not been tuned on. All sets are small, so read them as direction.

| Set | Happy heard as light | Mixed, both kept | Loss still weighs |
|---|---|---|---|
| Written with the gate | 22 of 22 | 18 of 20 | 10 of 10 |
| Blind set, before tuning | 8 of 15 | 6 of 10 | 7 of 10 |
| Same blind set, after tuning | 14 of 15 | 10 of 10 | 9 of 10 |
| **Fresh lines, never tuned to** | **5 of 7** | **5 of 7** | **3 of 6** |

The third row is no longer blind. **The fresh row is the honest one**, and it is printed without a floor. It misses "They laid me off this morning, twenty years gone in ten minutes."

No gate here proves how CQ sounds, how fast it is on a real phone, or whether it feels like a friend.

## 9. Known gaps and risks

| Item | State | What it means |
|---|---|---|
| Owner limits on written replies | PARTIAL | He can still run out while testing. Lifting it means sending his sign in with the talk. |
| Red talk gates, `personbrief` unregistered | Open | Trace each one and fix the test or the product; register the gate. |
| Light on screen | PARTIAL | The Imprints page counts it. Insight does not show it. |
| Audiobook reading his own words | NOT BUILT | They stay on screen, to keep his private text from the voice company. |
| Wisdom school pick | PARTIAL | Half the time it tries a card opening with his heaviest feeling; otherwise random. It does not remember what it read, so it can repeat. |
| Voice model shutdown, 6 January 2027 | **Unverified** | `gpt-4o-mini-tts` is still what the server asks for. The date came from a web summary. |
| Word model shutdown, 14 January 2027 | **Unverified** | `gpt-4o-mini` is still live. Same kind of source. |
| Replacement voice | NOT BUILT | Plan: compare voices, ElevenLabs as the default pick. No second voice is wired in. |
| Pause marks | NOT BUILT | Pacing comes only from the voice instruction. |
| Speaking the first sentence early | NOT BUILT | The voice streams. The written reply does not: all of it lands before speech starts. |
| Interrupting by voice | NOT BUILT | Tap only. The mic is held while CQ speaks. |
| Unsure catches ("maybe") | NOT BUILT | A miss is silent. |
| A held reply | BUILT, weak | The fallback question can sound stock. |
| Privacy ruling 262 | Paused | Talk text, brief and spoken lines reach OpenAI. The replacement is due before beta. |

Both shutdown dates need checking in the OpenAI account. If the first is right, the voice stops two days after the 4 January alpha.

## 10. Open owner decisions

| Decision | If he says nothing |
|---|---|
| **1. The most voice may cost in a month.** | Today's ceiling stays, about $186 (estimate). He said he will set numbers after the alpha. |
| **2. His own limit on written replies.** Sending his sign in would tie his words to his account on the server. | Nothing changes, and he keeps the normal limit. |
| **3. The new voice.** Needs his ear, and possibly a new vendor account. | The current voice stays until its date is confirmed. |
| **4. Minutes by plan.** | Everyone gets the same. |
| **5. Does CQ bring things up first?** | It greets, then follows him. Nothing is carried over from the last visit except through the brief. |
| **6. May CQ check something it is unsure of?** | It does not. |

Already settled and not reopened here: the start on yes, "Any context", and the avatar in the third person.
