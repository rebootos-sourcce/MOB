> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# Second pass: testing, and new ideas

24 December 2026. One reviewer (Sam Oyelaran) wearing two hats, not two people. Read only. No product code changed, nothing pushed, no live model called, no browser opened.

- Everything below was run on trunk `28445abe9`, in a throwaway copy. The committed `engine.js` there matches its source byte for byte.
- "Red" means the fault showed itself when run. "The record" is the one saved file each person has.

# Part one: the QA and integration lead

## 1. The baseline today

Read off real runs. The list ran one at a time; my small probes and the re-run of the Quick Release four ran beside it.

| Group | Passed / failed, by test |
|---|---|
| The three asked for | `engine` 9660 / 2, `cascade` 28 / 0, `insightread` 457 / 0 |
| The record, import and practice | `practice` 942 / 0, `evidence` 445 / 0, `money` 71 / 0, `journey` 386 / 0, `daily` 482 / 0, `pracshare` 22 / 0, `plan-selfgrant` 27 / 0, `quizcq` 19 / 0, `quizengine` 28 / 0, `quizsize` 8 / 0 |
| Releases and receipts | `capture` 77 / 0, `relhit` 468 / 0, `relflagship` 72 / 0, `releaseplace` 18 / 0, `release-ladder` 15 / 0, `loop` 53 / 0 |
| Threads and CQ | `threads` 184 / 0, `hubintent` 894 / 0, `srcmodel` 235 / 0, `srcthread` 40 / 0, `srctalk2` 354 / 0, `srcline` 351 / 0, `cqx` 51 / 0, `cqai007` 19 / 0, `cqai008` 10 / 0, `cqai010` 16 / 0, `journalclaims` 12 / 0 |
| Avatar, tracing and canon | `avatargraph` 43 / 0, `avatargraph-runtime` 13 / 0, `avatargraph-ui-contract` 7 / 0, `torusaura` 56 / 0, `trace` 500 / 0, `tracesummary` 258 / 0, `scancache` 57 / 0, `nozero` 327 / 0, `valuefelt` 7 / 0, `sharedsurfaces` 28 / 0, `canonregistry` 95 / 0, `shadowcanon` 75 / 0, `recdepth` 18 / 0 |
| Quick Release | `quick-release-plan`, `quick-release-lifecycle`, `quick-release-response`, `quick-release-native-safety`: **all four crash before they finish, so there is no count** |

- **43 tests ran to the end with a count: 16928 checks passed, 2 failed.** `engine` runs several of the others inside itself, so that total counts some checks twice. Both failures are in `engine`: the help text for "account id" and "cq talk" is more than one sentence, and for "harmonic speakers" is too long. Neither touches this work. Pass one saw the same two but could not finish the run. This one finished.
- Also green, with no pass and fail line of their own: `source-evidence-bus` (55 checks), `sonification-contract`, `source-peer-capability`, `source-voice-charge-cycle`. `lawrec` only runs inside `engine`.

**What the baseline tells us**

- **The four Quick Release tests are red on trunk, and nothing says so on the way out.** All four stop with "atuResize is not defined". Commit `2dd801a8f`, today, made resizing calmer and the release page now calls a helper these tests do not load. It is the tests' own setup, not a fault in the app: with that one helper stood in, plan reads 89 of 89, lifecycle 220 of 220 and response 56 of 56.
- **The fourth has a second problem behind it.** With the helper in, the native safety test still stops: one known bad line is refused, as it should be, but by rule S1 where the test expects rule S6. The line is still blocked. I did not chase why.
- **The daytime publish does not run any of this.** `trunk-ship.yml` names two test files, `trunksmoke` and `revisit`. It went green on `28445abe9` with these four red. That is the owner's fast daytime rule working as designed, but it means "published" is not "tested". The Avatar work must not lean on a green publish as proof.
- **Not run:** every browser test, the server's tests, and the tests that are not about this work.

## 2. The 22 acceptance tests

Yes means a test exists that would prove it. It does not mean I ran it: the ones marked (browser) were read, not run.

| Id | Proved today? | By what | The test to write, in one line |
|---|---|---|---|
| A01 first entry, two questions, one avatar | partly | `funnel`, `firstrun`, `journey2` (browser). The two questions are only on the unmerged branch, in `hubsetup` | New person, quiz to avatar, both questions answered: one record, one avatar, both answers after a reload |
| A02 imported quiz, no repeat | partly | `recordlink` (browser), `engine` | Import a full quiz, open setup by talk: no quiz question is asked again and every answer is unchanged |
| A03 setup resumes, ring, less motion | partly | `journey` for the first run. `avr14` (browser) for the ring in one sitting | Answer one, skip one, leave one, reload: three different states and the ring back |
| A04 all twelve open, evidence, correction | no | | Blank record opens all twelve. Say no to one, reload: it is not offered |
| A05 kit version stays put | no | | Edit a kit in the table: a plan already accepted still shows the old words |
| A06 one release, two archetypes, one reward | partly | `capture`, `relhit`, `engine` prove one release is one event when repeated | Link one release to two archetypes and send it three times: one receipt, one point, both can show it |
| A07 unrelated activity is not embodied | partly | `engine` proves another body point does not count. An unrelated line at the same point does count today | Act on quality A, release something unrelated at the same point: A is not marked lived |
| A08 accept or decline, never enrolled for you | partly | `engine`, `achievements` (browser), for challenges | Show an offer, decline, reload: the record is the same bytes as before |
| A09 the person picks the level | no | | Pick 3, then 1: kept days the same, and CQ says nothing about it in the whole talk |
| A10 big change needs a yes | partly | `practice` holds plan versions and proposed changes | Propose, decline: old plan runs. Propose, accept: old version, days and receipts still there |
| A11 pause, resume, reload | partly | `engine`, `achievements`, for challenges | Pause a quest on day 7, reload, resume: day 7 |
| A12 finished is not embodied | no | | Finish a quest and say nothing: not lived. Say "not yet": still finished |
| A13 a returning pattern keeps the mark | partly | `engine`: a day taken back lowers the live level and the mark stays. That is not a pattern coming back | Earn a mark, add a story that raises the same pattern: mark stays, reading moves |
| A14 correction stays in the quest | no | | Correct a pattern in quest A: Imprints and quest B are the same bytes |
| A15 old challenge receipts | **yes** | `engine`, the ruling 248 groups | Keep it |
| A16 Summary gone, old doors work | no | Today's tests hold Summary open. 39 test and tool files name it or its parts | A list of every Summary item, each found in Avatar, and every old door landing there |
| A17 export, import, sync | partly | `engine`, `recordlink`, `sync` (browser). Challenge days and points are lost when one device pulls from another | Export, wipe, import: every mark still finds the receipt it points to. Pull both ways: nothing lost |
| A18 no crossing, consent off blocks | partly | `personbrief`, `srcmodelpage` (browser), `srcmodel`, and the server's own two account test | Two people with the same quest. Then consent off: no quest or archetype word in the request |
| A19 never says saved without a save | partly | `hub` (browser) | Make each new job's save fail: CQ says it did not save. Say done twice: one day |
| A20 phone, keyboard, less motion, speed | partly | `phone390`, `design`, `cloudperf` (browser), for today's pages | The same three walks on each new screen, timed against today's Avatar page |
| A21 old suites stay green | **yes** | The suites themselves. The four Quick Release ones are red today, and the board says the last night run had 76 failures | Keep, and hold a written list of what was red before we began |
| A22 Energetics untouched | **yes** | `torusaura`, green today, and the field tests | Keep |

**Yes 3, partly 13, no 6.**

**Nine the handshake missed**

- **N1** Two tabs open: a challenge, a day, a point, a story and a ritual day saved in one all survive a save in the other. A day taken off in one tab stays off.
- **N2** Blank answers name nobody. Tied answers name nobody. One clear answer still names that one.
- **N3** A build one version old opens a newer record, saves, and loses nothing it did not understand.
- **N4** A record with a new kind of achievement opens in the older build. It is never a locked door.
- **N5** 21 days of a quest move the score by zero unless a real challenge was also kept, and one day never pays twice.
- **N6** "I did it" said twice is one day. Today the second takes the day away.
- **N7** The same quest taken twice is two runs, each with its own day 1.
- **N8** Day 7 is day 7 across midnight, a clock change and a flight.
- **N9** Unlinking an archetype from a release leaves the release, its point and its receipt alone.

## 3. Pass one's three claims, run again

`cd` to a trunk checkout, then:

    node /tmp/claude-0/s/705362691672/scratchpad/avquest/p2-repro.js engine.js

I wrote this one fresh. It starts each tab the way the app does and carries a control for each claim, so it can be seen telling the truth. Every number below is off that run.

| Claim | Result | What it read |
|---|---|---|
| Two tabs wipe a challenge | **Red, and wider than pass one said** | Tab A saved 21 challenge days, the challenge itself, a story, a ritual day and three points. Tab B, opened earlier, only renamed the person. All of A's were gone, and both saves answered "saved". The control, the count of released lines, survived, because it is the one thing merged today |
| Blank or tied answers come out as Warrior, then Sage | **Red** | Twelve blanks and twelve fives both gave Warrior, Sage, Rebel, Caregiver. The control, a clear Rebel, gave Rebel |
| A quest saved as a challenge pays by itself | **Red, but only waiting to happen** | 21 days moved CQ from 50 to 51, added a point and moved the Whole from nothing to 21. The same days on a quest and a real challenge paid twice: CQ 52, two points |

Three corrections to pass one.

- **Blanks cannot leave today's quiz.** Next stays off until a question is answered, and the results page sends you back if one is missing. Ties can, and a tie at the top is what a person will really meet. The quiz already measures people who give one answer all the way down, which is how a full tie happens.
- **The engine already refuses to read twelve zeros as Warrior.** It is CQ's sentence that still names him. So the fix is in the pick and the sentence, not the scoring.
- **The quest claim is not a live fault.** Nothing writes such a row now. It is a trap for whoever builds quests.

Two more ran red in the same file: today's build drops a field it does not know and says the record is fine, and marking a day twice takes the day away.

## 4. The fence

**Green at every gate, no exceptions**

- The record: `engine`, `practice`, `capture`, `evidence`, `threads`, and in the browser `recordlink`, `storage`, `sync`, `record`, `reset`.
- Challenges and marks: `achievements`, `achclimb`, `compass`, `ritweek`, `remind`.
- Release: `relhit`, `relflagship`, `releaseplace`, `release-ladder`, `releasewrite`, and the four Quick Release tests once they are mended.
- CQ and privacy: `hub`, `hubintent`, `srcmodel`, `srcmodelpage`, `srcline`, `personbrief`, `privacyswitch`.
- Money and safety: `money`, `paywall`, `plan-selfgrant`, `safepage`.
- The page itself: `avatarwhole`, `becoming`, `avr14`, `avkeep`, `torusaura`, `nocaption`, `phone390`, `design`.
- When Summary moves, add `landing`, `daily`, `dailyui`, `sumtalk`, `loopui`.

**Rules for the fence**

- Write down what is red before Gate 1. A red nobody listed counts as ours.
- Each new test is shown failing on the old code first.
- Three runs for any browser failure before anyone calls it a flake.
- A green daytime publish is not a passed gate. A gate needs a full night run on the exact commit.

**The order that keeps an old profile safe**

1. **Two tabs fix.** Nothing new is stored until two tabs can agree.
2. **A build that keeps what it does not know.** Today's build throws unknown parts away. It should carry them through untouched and never act on them. This is better than pass one's "teach it the new fields first", because it protects every later release too, not only this one.
3. **A build that reads and checks the new parts, and writes none.**
4. **A build that writes them,** behind a switch, on our own accounts first.
5. **Quests on for everyone.** Copying between devices joins challenge days and points before a quest travels.
6. **Marks last,** because a new kind of mark is the thing that locks an old build out.

Going back is always one step, never two. Hold steps 2 and 4 at least a week apart, because old tabs stay open and nothing tells us how many.

## 5. What can be built today without his approval

Hours are working hours for one engineer, my estimate, not measured.

| What | Files | Hours |
|---|---|---|
| Mend the four Quick Release tests, and find out why S6 now reads S1 | the four `tests/quick-release-*.js` | 1 to 2 |
| N1 as a headless test, red first | new `tests/twotabs.js`, from `p2-repro.js` | 1 |
| Two tabs fix: join stories, rituals, challenge days, the challenges taken on, marks and points | `engine/schema.js` (`pPersist`, `storeMergeMeters`), `engine/ladder.js` | 5 to 8 |
| The same join used when a device pulls, so there is one join and not two | `engine/ladder.js` (`ladderKeep`), `tests/engine.js`, `tests/sync.js` | 2 to 3 |
| Ties and blanks name nobody | `engine/archseed.js`, `ui/sumtalk.js`, `ui/hub.js`, `tests/engine.js`, `tests/hub.js` | 2 to 3 |
| Challenges stop saying "Suggested" with no reason | `ui/avatarui.js`, its line in `tests/hub.js` | 1 |
| N3 and N4 as tests, listed as known red | `tests/engine.js` | 1 to 2 |
| The baseline above kept as a list the fence reads | `tests/floors.json` | 1 |

Wait for the branches already moving in the same files: a no to a release keeps nothing (`ui/hub.js`), no guessed body place to the AI (`ui/storyui.js`), the ring reading the record (`ui/avatarui.js`).

If only one thing is done, it is the two tabs fix. It is the only one here where a person loses work and is told it was saved.

**QA verdict.** The baseline is **not signed off**: the four Quick Release tests and two help text checks in `engine` are red. The design is **not signed off** for building until steps 1 and 2 of the release order are green.

# Part two: the innovation director

## 6. Reuse before adding

**What already does part of a quest's job**

| Already here | The part of a quest it does | What it lacks |
|---|---|---|
| The practice store (`engine/practice.js`) | Nearly all of it: a goal in your words, a plan offered, accepted, refused and versioned, days kept, pause, resume, and evidence tied to the goal | **No page uses its goals or plans.** It was built and left |
| A ritual from the pop-up | Runs 21 days already (`RIT9_REP`) | A reason why |
| Challenges | Kept days, three levels, pause | Its days pay into the score |
| Threads | A later day asks "Last time you released X. How is it now?" (`thrBack`) | It does not know about a goal |
| Release receipts | Your words, dated, tied to the story they came from | Nothing brings them back |
| The Letting go deck and its game | Cards to work with | Not sorted by archetype |
| Achievements | One engine, dated marks | No quest or archetype kind |

**I tried it.** `node /tmp/claude-0/s/705362691672/scratchpad/avquest/p2-quest.js engine.js` runs his own example, "Stand in your truth", through today's engine with nothing added. CQ offered it, the person accepted, seven days were kept, CQ proposed a change and the person refused it and the old plan stood, it was paused and resumed, a real life act was tied to it, and it was finished. The record passed its own check. CQ stayed at 50 and points stayed at zero.

That changes the plan in three ways.

- **No new `quests` list is needed to start.** Pass one proposed one. A quest is a goal, a plan and a ritual that already sit on the record, so today's build can open it and going back is safe.
- **The payment trap goes away.** Nothing is written as a challenge.
- **Four things are still missing:** the level the person picked, which archetypes it is about, which saboteur (the store only knows body places and the nine heavy feelings), and a correction that stays inside it. Those four are the whole record change. They still need the careful order above.

One honest gap: days kept this way do not count toward the Whole or the streak. If a quest day should, it has to go through the ordinary ritual day, which gives one point a day. That belongs with his question 8.

**The smallest design that gives him what he described**

1. One screen. Title, day, what you said, today's one thing. The rest is a tap away.
2. It opens with a sentence of yours, not a card of ours.
3. One release, one reframe, one act in real life. The three words from his example.
4. How hard you go is which of three acts you pick today. Change it any day.
5. On a later day CQ brings your first sentence back and asks how it is now. You say yes, not yet, or no.
6. A yes changes the avatar. Finishing alone does not.
7. One quest at a time, written by hand, for one archetype. Then watch.

Archetypes stay as twelve doors onto the one record. No twelve meters. An archetype page is a filter: your words, your releases and your quest that touch it.

**A change to the order.** Pass one builds the record, then twelve kits, then quests. I would build one thin quest from end to end first, after he approves and after the two tabs fix, and let what it teaches shape the kits. Writing 24 new pieces before one person has walked one quest is the expensive way to find out. The QA hat agrees, as long as it stays behind a switch.

**What nobody has shipped that this could be.** I have not searched the market, so take this as a belief and not a finding. A quest that starts from the exact sentence you said on your worst day, and ends when you hear it again and it is no longer true. The proof is not a score or a streak, it is your own voice before and after, and only you can say it changed.

**The safe version I would kill.** Twelve archetypes with twelve progress bars, a 21 day streak and a badge at the end. Every habit app has it, it rewards showing up over changing, and it makes a person fill in Jester because Jester is empty.

**The risk in my own idea.** Hearing your worst sentence again can hurt. It is offered and never sprung, it can be read and not spoken, it is never about a loss unless you raise it, and the safety rules win. If people skip it more than they take it, I am wrong and it goes.

## 7. My opinion, in five sentences

1. The heart of this is right: one person, one avatar, and finishing something is not the same as living it.
2. It asks for too much at once, and most of the machinery is already in the house with the lights off.
3. Fix the two tabs before anything else, because a promise that your becoming is remembered is broken by a save that eats it.
4. Then build one quest that starts and ends with the person's own words, and do not write twelve of anything until someone has finished it.
5. I would fight for the sentence coming back, and I would cut every progress bar to pay for it.
