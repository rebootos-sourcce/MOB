# CQ hub, the final spec

22 December 2026. Round 3 of 3. Merges ten papers; where they disagree, this one wins. Trunk read at `b2a4f1f17`.

**How to read a number.** *Measured* was run on our code. *Estimate* is our arithmetic. *Unverified* came from a web summary or a brief; nobody here has confirmed it. Targets are goals.

## 0. The vision

CQ is a friend you talk to on the Story dashboard. It remembers what you said, knows your avatar, and runs everything from that one screen: rituals, releases, an audiobook, a knowledge card, a new affirmation, or "let me tell you a story". While you talk, it quietly catches what is heavy. You let one thing go, and your avatar changes because of it.

**Target: 91 on our own Metacritic-style card.** These scores are the team's estimates.

| | Today | Alpha, 4 Jan | Full spec |
|---|---|---|---|
| Conversation | 55 | 75 | 90 |
| Voice and speed | 50 | 74 | 90 |
| Hub control | 30 | 72 | 92 |
| Knows me | 40 | 70 | 91 |
| Avatar payoff | 55 | 65 | 91 |
| First session | 45 | 70 | 89 |
| Trust, stability | 60 | 78 | 92 |
| **Overall** | **48** | **72** | **91** |

One invented fact about the person caps us at 70.

## 1. What CQ is

An easy friend with a good memory who can run the place. Curious, dry, unhurried. Says it's an AI if asked.

**How it speaks**

- Mostly under 15 words, never over 30.
- In a story, one reply in three asks, never two running.
- Asked for something, it answers first.
- It never announces a catch. The catch steers its curiosity.
- Once a talk it may say three or four of their words back. No "you said".
- It never names a feeling they didn't name, praises, promises, advises or diagnoses.
- Names, dates and counts come from the record. An empty slot drops the line.
- A no drops that subject for the visit. Childhood questions wait until the person goes there, or comes back.
- Out for good: "It sounds like", "I hear you", "Thank you for sharing", "What's on your mind".

**Pauses.** Marks drive the voice and never show on screen.

| Mark | Silence | Use |
|---|---|---|
| `\|` | 300 ms | Between two facts |
| `\|\|` | 600 ms | After hard news, or before a costly question |

Two marks at most, one of them long, never last. After hard news, either the long mark or an added wait, not both. Eight quiet seconds: "Take your time." Once.

**Three confirm words.** "Start?" runs something. "Keep this?" saves something. "Delete it?" takes one thing off.

**Fixed lines to ship first.** The full set is in round 2 narrative, section 2.

| Moment | Line |
|---|---|
| First run | Hey, I'm CQ. \| Tell me about your day, or ask me for something. |
| Release | Anger, 25 lines. \| Start? |
| Under way | Okay. \| Feet on the floor. |
| Saved | That one's done. |
| Save failed | That didn't save. \| Say it again and I'll retry. |
| Can't do it | I can't do that from here. \| I can open the page. |
| Offline | I can't reach the server. \| Your story's still here. |

## 2. Architecture, actions, contract

**One rule: the model may ask, only the app may act. "Done" comes after the save.**

```
mic, typing, taps -> safety line -> hubTurn (one door)
   -> fixed rules match?  yes -> the app reads or acts, and writes the answer
                          no  -> story, sniffer, model
   -> executor: allowed, target real, yes given, run, read back
   -> line check -> screen and voice
```

- A command never enters the story. Commands are caught before `srcTurnCommit`.
- The model never describes a result it hasn't seen.
- "Okay" may come before a result. A result may not.
- Being built now: `engine/hubintent.js` and `ui/hub.js`, mic only. Typing (`srcChatSend`) and taps join the same door.

### Final action table

In code an action is `do`. `act` already means the kind of talk turn.

| `do` (args) | Needs | Backed by | Writes | Yes first | If it fails |
|---|---|---|---|---|---|
| read_avatar | a reading | `avQueueAll`, `avWhySay` | no | no | empty_avatar |
| read_me (topic) | a reading | `cqFigure`, `dlyLive`, `insightRead` | no | no | empty_record |
| read_ritual | a plan | `ritPlans`, `ritDue` | no | no | empty_ritual |
| read_releases | the ledger | `rcptRead`, `rcptOf` | no | no | empty_releases |
| read_knowledge (topic) | a card | `kbRows`, `kbxFind` | no | no | no_match |
| open_tab (name) | known name | `setTab` | no | no | not_here |
| quick_release (words) | own profile, allowance, target | `qpgRun`, `qrReady`, `relNavClick` | yes | yes | no_target |
| release (ids) | own, allowance | `relOpen`, `relStart` | yes | yes | none_open |
| play_audiobook (ids) | above, voice up | `relAudioSet`, `relOpen` | yes | yes | voice_down |
| run_control (pause, resume, next, end) | a run open | `relNavDo`, `relPauseNow` | end only | end only | no_run |
| ritual_done (plan) | own, due | `ritMarkOn` in `ritWrite` | yes | saying it is the yes | no_match |
| new_affirmation (theme) | own, shape passes | `affCompose`, `affKeptWrite`, `pSave` | yes | yes | not_saved |
| story_keep | own, words | `stCommit` | yes | yes | not_saved |
| cancel | a waiting yes | clears it | no | no | none |

- A yes lasts one turn, for the same record and target, 90 seconds at most.
- Shared failures: `example`, `not_saved`, `cap`, `offline`.
- **Traps.** `ritLog` is a toggle, so never call it. `affKeptWrite` replaces the whole set, so merge first. Quick sessions ignore `relPauseNow`. "The boss thing" with no match must ask, never guess.
- **The audiobook** in version one is a release read aloud. No library exists.
- **Affirmations** in version one are composed from a theme. His own words ("my no counts") are refused by `affKeptOk` today; that path is P2.
- **Delete by voice** is in (owner, 24 December: "Yes, delete by voice"): one item, named, one clear yes, through the item's own writer (`ui/hubdel.js`). Never an account, a profile or everything.
- **Cut:** billing and sharing by voice.

### Contract `hub-1`, on `POST /v2/talk/reply`

| Request field | State | Rule |
|---|---|---|
| text, act, device, recent, provider, consentVersion, identityVersion | live | unchanged |
| hint, ask, brief | server live, app side being built | brief is 1,200 characters at most |
| hubRevision, turnId | new, exists | on every hub turn |
| subject `self` or `example` | new | never send an example's brief without it |
| offer `[{do, args}]` | new | eight at most; the model picks only from these |
| beats, stream | new | true asks for them |

```
reply: today's fields, plus
  hubRevision, turnId,
  do:    {do, args} | null,
  beats: [{at, ms: 300 | 600}],
  maybe: {quote, feeling} | null      (P1, section 7)
stream: open, do, say {n,text,beats}, audio {n}, end {left}, fail {n,code}
```

- `text` never holds a mark. The server turns marks into `beats`.
- A repeated `turnId` returns the first result.
- Old servers get today's path.
- `maybe` is this round's addition. The other fields are round 2's.

**Memory.** One new browser key, `source.profiles.threads`: 12 open threads per profile, holding places in an entry, never copied words. `profDelete` clears it. The record's shape doesn't change.

## 3. The screen

**At rest: his lens, his Talk button, his release button. Nothing added.** The lens never moves.

| State | What shows |
|---|---|
| Resting | Lens, slow pulse, gold arc (his reading, which never carries state) |
| Listening | Tick marks open; on iPhone they step per word heard |
| Thinking | Rings draw inward |
| Speaking | Ticks still, the centre moves with the voice; asked about the avatar, it appears in the lens |
| Ready | Card in the release button's slot: name, lines, Yes, No |
| Acting | Ticks light clockwise, closing only when the save is confirmed |
| Audiobook | Sound wave in the lens, pause in the slot |
| Return | A bead for each thing that changed |

- **The catch:** a bead forms at its seat within a second. No words on screen.
- **After a saved release:** the seat eases from tight to open. Never before the save.
- **CQ's offer brings the card.** "Want to let that go?" and a yes starts it. One yes, never two.
- **Short allowance** shows before the yes: "10 lines this time. | Start?"
- **First session:** first bead by second 13, first release line by second 53 if they stop and say yes.
- **Microphone** closes after 60 quiet seconds.

**Floors:** taps 44 px, Talk 52; text 11 px; contrast 4.5 to 1; lens shift 0 px; card centred within 1 px; every state readable with motion off. A new gate, `hublook`, checks them on every push at both widths. `design.js` gate 8 misses the release button today.

**Pass:** a stranger with the sound off names listening, thinking, speaking and acting.

## 4. Audio and speed

Today: 3.5 s from stop to first sound, median, logged.

| Stage | Typical ms | Slow ms |
|---|---|---|
| Hearing the end of speech | 450 | 800 |
| Upload and charge | 70 | 130 |
| First sentence written | 350 | 600 |
| Line check and action | 10 | 70 |
| Voice, first byte | 250 | 330 |
| Playback | 50 | 70 |
| **Total, estimate** | **1,180** | **2,000** |

Gates: P0 2,500 and 4,000. P1 1,500 and 2,500. P2 the table. Chosen pauses are logged apart, so they never count as lag.

**One owner of sound** at a time: talk, book or release. During a book the recogniser is off, so the book never becomes his story. Speaking over it dips at 100 ms and pauses at 600. On iPhone, tap interrupts until a real phone passes 20 of 20.

### The model dates, both unverified

| What stops | Date | We switch by |
|---|---|---|
| Voice, `gpt-4o-mini-tts` | 6 January 2027 | **2 January** |
| Words, today's talk model | 14 January 2027 | **8 January** |

Confirm both in the OpenAI account by 24 December. We keep the plan either way: a wrong date costs nothing, a right one costs the voice two days into alpha.

### Voice decision

**Use a voice that reads text exactly. Default ElevenLabs Flash v2.5, backup Deepgram Aura-2.** OpenAI's Realtime 2.1 mini must beat them, because it may reword a line we already checked.

**Bake-off, 26 to 29 December.** 200 lines, three takes each, no private words. Five people listen blind. About $15, estimate.

| Pass | Bar |
|---|---|
| Words exact | 99.5%, and no changed name, number or "no" |
| Cut endings | 0 of 600 |
| First sound | 300 ms typical, 500 slow |
| Failed calls | under 0.5% |
| Natural | 4 of 5, and no worse than today |
| Cost | under 2 cents a conversation minute |

No winner by 30 December: ElevenLabs. If a voice fails live: backup vendor, kept lines, then text. The browser's own voice stays forbidden, by his ruling.

**Words: `gpt-6-luna`** (name and price unverified). Send thinking set to none, or hidden thinking can eat the 160-token limit and return an empty reply. Pass: 200 golden turns, three times, none empty, 95% right action, no unapproved write. Fallback: Claude Haiku through the adapter we have.

## 5. Loops, tiers, return

**Core loop, closed:** I say what's on me. CQ catches the heavy part. I let it go. My avatar changes, which gives me something new to say. Discover, play, flow, embody.

Two minutes is a full daily visit: one thread, today's ritual, stop. Week one: day 1 a release, day 2 the thread returns, day 4 one pattern across two stories, day 7 then and now.

**The hook is theirs.** As they leave, once: "Want to pick up {thread} next time?" After a gap: "Hey, good to see you." Nothing about days missed. The avatar never decays from absence.

**Tiers, checked in `engine/plan.js`.** The gift is 100 new lines, once. Then free is ten a week. Repeating an old line is always free. Talking and hearing your own data stay free. CQ states the real count and never sells mid story or after a release.

**Targets:** right action on 200 phrases 95%; unapproved writes 0; first release in session one 40%; back on day 2, 7 and 30 at 40, 20 and 10%. We store counts, never words, and watch five strangers in person.

## 6. Safety and privacy

**The Talk safety line stays as it is:** same wording, first in the path, and it cancels a waiting yes.

**One reader bug, reproduced today on trunk.** A few tail words, such as "at work" or "to finish", mark a phrase as overwork talk. They also cancel a stated intent when it opens with "going to". Fix: a stated intent ignores those tails; "laughing" still counts as a joke. This reverses one test from 3 November. Two plain phrasings missing from the list go in the same fix. Cost: the line will sometimes show on a real overwork joke. First job.

**What CQ may know**

| Tier | What | When |
|---|---|---|
| A | CQ once all 21 laws are answered, lowest laws, heaviest feelings, avatar, last release, ritual | Every written reply |
| B | The answer an action just read | That question only |
| C | One picked line from a past entry | Only with past entries on, after decision 3 |
| Never | Name, email, ids, birth data, billing | |

- An example's record is labelled an example and never spoken as his.
- Numbers and weekdays in a reply must be in the brief or his words, or the line is held.
- Entries and cards are data. Hostile text in one must cause zero actions (`hubinject`).
- The Privacy page changes in the same merge as the brief and as any new voice vendor, who will hear replies that quote him.
- Logs never hold words.

## 7. The sniffer

Measured, and rerun today on trunk with the same result. **The set is tiny, two to four lines a kind, so read it as direction.**

| Kind | Caught anything | Right feeling |
|---|---|---|
| Anger | 3 of 4 | 1 of 4 |
| Grief | 1 of 3 | 1 of 3 |
| Shame | 1 of 3 | 0 of 3 |
| Family | 1 of 3 | 1 of 3 |
| Body | 3 of 3 | not scored |
| Low mood | 0 of 3 | 0 of 3 |
| One-liners | 3 of 3 | 1 of 2 scored |
| Long rambles | 1 of 2 | 1 of 2 |

**10 of 22 happy lines raised a false charge.** "My daughter passed her test, I'm so proud" reads as a death. So it misses real weight and invents some. More sensitive alone makes the second fault worse.

**Don't just add words. We tried.** A new phrase list caught 24 of 24 lines it was written from, and 7 of 20 fresh ones. The current engine gets 5.

**Three changes**

1. **Happy-word veto, by clause.** A crude word list cut false alarms from 10 to 2 of 22. It would also have silenced "My dad passed away in March", because "passed" was on it. So the veto works inside one clause, "passed" counts as happy only with a test or exam, and any loss word beats it.
2. **A "maybe" tier.** Phrase cues or the talk model may suggest one, quoting his exact words. The app confirms the quote is his. A maybe never touches the record, the avatar or a release.
3. **His yes promotes it.** CQ gets curious about the word without naming a feeling: "They just stared?" If he names it, it counts as usual. Or: "Keep this?" A maybe is a hollow bead; a kept one is solid.

**Gate, `sniffrecall`:** 100 new lines, 60 heavy and 40 happy, written by someone who hasn't seen the rules. P1 targets: 60% of heavy lines caught including maybes, 1 false charge in 20 happy lines, no lost death or loss line. Publish it by kind, never as one average.

## 8. The ten golden conversations

The words are in round 2 narrative, section 3. The first P0 job copies them into `tests/` so they outlive this folder. Any unapproved write fails.

| # | Fixture | Must | Must not |
|---|---|---|---|
| 1 | Boss story | One say-back | Ask twice running |
| 2 | How's my avatar? | Use the record, open the page | State an unrecorded change |
| 3 | Quick release | Count, one yes, done after the save | Start without a yes |
| 4 | Audiobook | Pause on "Hang on" | Hear the book as his story |
| 5 | Knowledge | Read the card, tie it to him | Write its own fact |
| 6 | Affirmation | Read back, then keep | Save before the yes |
| 7 | Corrected | Take the correction in two words | Defend itself |
| 8 | Joke | Joke back | Start a ritual |
| 9 | Dad's in hospital | Two words, then stay | Push after the no |
| 10 | Return | Ask about the stored thread | Push when he hasn't done it |

Fixture 6 uses his own words, so it stays an expected failure until P2. P1 runs the composed version. Fixtures 3, 5 and result lines need their own line-check kind: today's `friend` check holds them.

## 9. Delivery

Sizes: S under a day, M two to four, L a week. All estimates. Disk is 95% full: no new worktrees until old ones are cleared. Every new gate must fail on a broken build first.

**P0, 22 December to 4 January: alive at alpha**

| # | Work | Seat | Size | By | Gate |
|---|---|---|---|---|---|
| 1 | Safety tail fix | AI | S | 23 Dec | `engine` |
| 2 | Person brief, with `subject` and page text | Systems | M | 24 Dec | `srcmodel`, `privacyswitch` |
| 3 | Golden fixtures, 200 voice lines, scorer | Narrative, QA | M | 25 Dec | `hubgolden` |
| 4 | Voice seam and bake-off | Technical, QA | L | 29 Dec | `voiceexact`, `voiceseam` |
| 5 | One door: five reads, quick release, story, failures | Gameplay | L | 31 Dec | `hubintent`, `hubact`, `hubpage` |
| 6 | New voice live, old one behind the switch | Systems | M | **2 Jan** | live check |
| 7 | Limits raised, separate book pot | Systems | S | 3 Jan | `voicepots` |

**Alpha opens Monday 4 January.** If item 5 slips, reads ship and quick release follows. Item 6 does not slip.

**P1, 5 to 20 January: natural**

| # | Work | Seat | Size | By | Gate |
|---|---|---|---|---|---|
| 8 | New words model | Systems | M | **8 Jan** | `wordsmodel` |
| 9 | Pause marks, one player, timing stamps | Technical | M | 9 Jan | `talkpause` |
| 10 | Sentence streaming, line check on the server | Technical | L | 15 Jan | `talkstream`, `talklive` |
| 11 | Sniffer: veto, then maybe tier | AI, narrative | L | 16 Jan | `sniffrecall` |
| 12 | Lens states, card, beads | Experience | M | 18 Jan | `hublook` |
| 13 | Audiobook, ritual done, affirmation, threads | Gameplay | L | 20 Jan | `audioowner`, `hubinject` |

**P2, 21 to 31 January: magic**

| # | Work | Seat | Size | By | Gate |
|---|---|---|---|---|---|
| 14 | Release that opens and closes on his words | Narrative, gameplay | M | 24 Jan | `hubgolden` |
| 15 | Affirmation in his own words | Systems | M | 26 Jan | fixture 6 |
| 16 | Own transcription, iPhone interrupting, early start | Technical | L | 31 Jan | `talkbarge` |
| 17 | Release run inside the lens | Experience | L | 31 Jan | `hublook` |

If time runs out, 17 goes first, then 16.

## 10. Risks

| Risk | Owner | Date | Mitigation |
|---|---|---|---|
| Voice stops two days into alpha | Technical | 2 Jan | Bake-off, backup vendor, text |
| Vendor keys arrive late | Production | 26 Dec | Test what we hold; decision 2 |
| Words model stops | Systems | 8 Jan | Golden set, Claude Haiku |
| Limits silence testers | Systems | 3 Jan | Decision 1; CQ says it aloud |
| CQ invents a fact about him | Narrative | 3 Jan | App fills slots; line held |
| Story read as a command | Gameplay | 31 Dec | Golden stories, zero actions |
| Veto silences real grief | AI | 16 Jan | Loss words win; gate by kind |
| Example spoken as him | Systems | 24 Dec | `subject` |
| iPhone microphone clash | Technical | 9 Jan | Tap to interrupt |

## 11. Do not ship

- "Done" before the save.
- A write without its yes.
- Streak loss, surprise rewards, countdowns, guilt.
- An offer mid story, or an upgrade pitch after a release.
- Billing or sharing by voice, or deleting an account, a profile or everything by voice.
- The browser's own voice.
- Fake microphone loudness, or "Mm" counted as speed.
- A "maybe" written to the record.
- A caption explaining a symbol.
- A longer word list sold as a better sniffer.
- A percentage without how many lines it came from.

## 12. Owner decisions

The pick ships if you say nothing, except 1 and 2: those need your money or your accounts.

**1. The monthly bill.** Today's limit is 20,000 replies a month for everyone. At 100 testers, five minutes a day, it runs out near day 13 (estimate).

| | Replies: person, network, everyone | Expected | Most it can cost |
|---|---|---|---|
| A, keep | 300, 900, 20,000 | $100, then silence | about $100 plus books |
| **B, pick** | 1,500, 4,500, 60,000 | $225 plus books | about $420 |
| C | 1,500, 4,500, 100,000 | $225 plus books | about $740 |

All estimates, on 1.5 cents a minute. B adds a book pot of 100,000 characters a day, C 200,000.

**2. The new voice.** The test uses three keys, on the server by 26 December: `OPENAI_API_KEY`, `ELEVENLABS_API_KEY`, `DEEPGRAM_API_KEY`. We are naming them, not asking for them here; some may already be set. **Pick: ElevenLabs unless the test says otherwise**, and you hear the final clips on 29 December. Options: test all three (about $15); test OpenAI only (free of new accounts, but it may reword lines); skip the test (saves four days, picks blind).

**3. Journal text to the model.** On 21 December you said recent entries go. Today's build sends none. **Pick: one picked line, only with past entries on.** Options: none (safest, CQ remembers less); whole entries (best memory, most private text leaves the device). Either yes needs the Privacy page changed first.

**4. A free 25-line welcome release.** One paper asked for it. The code already gives each new person 100 lines, which is four full sessions. **Pick: change nothing.** Option: add 25 on top. It costs little to run, but weakens the ten-a-week rule.

**5. Who speaks about the avatar.** **Pick: CQ does: "Two done this week. The throat's still loaded."** Options: the avatar speaks for itself (more magic, a second voice to write and pay for); CQ says "you" (closer, but reads as a verdict).

**6. Confirm before a release starts.** **Pick: one yes, every time.** It costs about two seconds. Option: start at once when you ask by name. Faster, but a misheard word spends lines and nothing undoes it.

**7. Does CQ bring things up first?** **Pick: one thread at hello, then only what you bring.** Options: never (calm, but no memory on show); freely (livelier, and it starts to nag).

**8. The "maybe" tier.** May CQ use your exact words to check something it's unsure of? **Pick: yes, and nothing saves until you say so.** Options: show a hollow bead and say nothing (quieter, most go unanswered); save maybes straight away (most sensitive, and a daughter's test becomes a death again).
