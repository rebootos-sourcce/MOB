> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# Pass two: the technical director's view

Anders Kjeld, 24 December 2026. Read only. No product code changed, nothing pushed, no browser opened, no model called.

- App read at MOB `origin/trunk`, commit `28445abe9`. Server read at Reboot-OS `origin/main`, commit `9d2fe168`.
- File paths are inside `atuned_src/` unless they say otherwise.
- "Ran" means I ran the published engine file in Node on a made up record and read the answer.
- Times on this machine are rough. It was running at four times its normal load.

**Words used here.** The *record* is the one saved file each person has, kept in their browser. The *boundary* is the check every record goes through when it is opened (`validateProfile`, `engine/schema.js`). A *receipt* is a note written once when something is earned. A *reader build* is a published app that can open and keep new parts of the record but never writes them. A *writer build* is one that does write them. A *run* is one person's go at one quest. A *plan* is the saved list of steps a person agreed to (the code calls it a protocol).

## What I checked against the code

| # | Claim | What I found |
|---|---|---|
| 1 | A: 28 kept days is level 2, day 7 of 21. C: level 2 starts at day 42 | A is right about the track (`chalStep(28)` gives level 2, 7 of 21). C is wrong: day 42 is where level 2 is finished. But both miss this: the badge and the score count finished levels, so the same 28 days read level 1 there. Today's app already means two things by "level" |
| 2 | An older app drops a part it does not know, without a word | True. An unknown top part and an unknown avatar part both vanish, and the check still says fine |
| 3 | An unknown quest receipt locks the whole record out | True, refused by name |
| 4 | Two open tabs wipe a challenge day | True, and worse. Tab A saved a story, 21 challenge days, a ritual, three points and a release. Tab B saved a new name. The story, the days, the ritual and the points were gone. Only the release survived, because the release meter is the only part joined (`storeMergeMeters`, `engine/schema.js:673`). Both tabs said saved |
| 5 | Twelve blank archetype answers give Warrior then Sage | True. The quiz writes a blank as zero (`funnel/quiz.html:2970`) and a tie keeps list order |
| 6 | A: "a plan suggested by the system lands as version 2 proposed" | True only when the call names the system as author. Without that, the same change is accepted at once. Every quest change CQ suggests must carry its author, with a test, or the "ask first" rule fails silently |
| 7 | A quest stored as a challenge pays by itself | True. 21 days on a made up challenge name raised the score by one and paid a point |
| 8 | C: the guessed body place is "one line", small | Not one line. The fix on `day-reading-model` changes five places and needs a new file, `engine/mirror.js` |
| 9 | A: taking on a challenge happens at one press, `ui/cone.js` | There are three callers: the Compass, the Achievements page, and `ui/rit9.js:625`, where marking a day also takes the challenge on. Still a press, but one press does two things. Quests must not copy that |
| 10 | The two device join loses challenge days and an older "on" beats a newer "paused" | The first half is true: a copy with a challenge day came out with none, and nothing was named as lost. The second half I read in `achMerge` (`engine/achieve.js:486`): the incoming row always wins and the dates are not compared |
| 11 | CQ's suggested challenge is the same three for everyone | True, and `tests/hub.js:646` checks for the word "Suggested". The fix must change that test too |
| 12 | The setup branch is "in the queue" | It is on this machine only. `setup-in-the-talk` (10 commits) and `day-reading-model` (12 commits) are not on GitHub. The first also conflicts with today's `ui/hub.js` |

## 1. Where pass one contradicts itself or counts twice

**The counts.**

- "19 of 97 work" is really 16 separate things. C25 repeats A-E1, and C27 repeats A-S7. B-E05 (the quiz shows tendencies) is marked as working, and C proved it gives a wrong name.
- "10 conflicts" is 7: what a level is, all twelve open, what embodied means, how far a correction reaches, text on the screen, the Skip button, and a quest paying by itself.
- C marks "never says saved without a save" as working. A marks it part built. Both are right about different halves. The words are safe. The write is not: marking a day twice takes it away, and two tabs both say saved while one loses the work.

**The substance.**

1. **"Extend the Challenge Engine" is the wrong base.** A says reuse it, then shows it cannot hold a run, a chosen level, a second go, or a declined offer, and pays by itself. A challenge is a name and a list of days. The part that fits is the practice store (`engine/practice.js`): it already has intentions, plans with versions, a yes or no on a change, scheduled days and evidence, each with an id. Build a quest from that, and keep the challenge engine for challenges.
2. **The order of work differs.** A puts the joined evidence read before quests. C puts one hand written quest first. C is right. A hand written quest needs no pattern finding. Only a quest CQ suggests, and archetype achievements, need the joined read.
3. **"Refuse an unknown quest by name" (A) would lock people out.** If we retire a quest, or go back one version, every record holding it would fail to open. The code already has the better rule: an old challenge name still loads. Unknown quests are kept and shown as past.
4. **"Small" is used for two sizes.** The body place fix is medium. The two tabs fix is not a list join, see section 4.
5. **Waiting on the talk fixes is half out of date.** `lucid-talk` is merged. `sniff-fix-gates` and `pluck-w1` still hold `ui/hub.js` and `ui/storyui.js`.

## 2. What must exist before what

```
Two tabs join, and the keep rule  (no ruling needed)
        |
        v
Reader build, live and settled
        |
        +---- his answers: what a level is, and does a quest pay
        v
Quest table (one quest) ----> Quest runs, written ----> Quest screen
                                   |
                                   v
              "Did it show up in your life?"  (his yes, dated)
                                   |
        Joined evidence read ------+----> Archetype achievements ----> art that changes
                |                                   |
                v                                   v
        CQ suggests a quest, with a reason    Summary moves into Avatar, last
                |
                v
        Quests CQ writes itself, last of all
```

Side lines that do not hold up the main one:

- **Archetypes:** blank answers fixed, then a stored yes, no or changed, then the page of twelve, then kits. A first quest needs one archetype code, and all twelve codes exist. It does not need twelve kits.
- **Two devices:** must be joined before the server switch goes on. It is off today.
- **Summary:** needs only its own list of what moves. CQ reads archetypes from `ui/sumtalk.js`, so the page goes and the files stay. 22 test files name it.

**The one true critical path:** two tabs join, reader build settles, his answer on levels, one approved quest text, writer build, quest screen, his confirmation question, achievements. The slowest step is not code. It is written and approved words, plus the days we wait for the reader build to reach every open tab.

## 3. The architecture, now and proposed

**Now**

```
Quiz --link--> boundary --> THE RECORD (one per person, in the browser)
Story, talk ------------->   axes, laws, story entries
Release ----------------->   meter   + receipts in a second browser key
Ritual page ------------->   rituals, challenge days
Compass, Achievements --->   achieve: enrolments, marks
Hidden page ------------->   avatar ratings 1 to 5
(little uses it) -------->   practice: intentions, plans, days, evidence
Every save -------------->   progress: points
                |
                v
   many separate readers --> Avatar, Summary, CQ, Achievements
```

**Proposed**

```
[NEW] quest table, starter kits        [REUSED] archetype codes AR01 to AR12
          |                                          |
          v                                          v
THE RECORD  [REUSED] all of the above, unchanged
            [NEW] quests    : runs, each a header and a list of dated steps
            [NEW] archrel   : his yes, no or changed for each archetype
            [REUSED] practice: intention, plan versions, a quest's days
                |
                v
[NEW] one joined read, stores nothing, names each act by the id it has
                |
      +---------+-----------+------------------+
      v                     v                  v
[REUSED] achieve      [REUSED] avatar     [REUSED] CQ cards
 [NEW] two kinds       figure and page     [NEW] quest card
```

**"No new engine": mostly confirmed, partly refuted.** No second store, score, points table or achievement engine is needed. But the rules for a run's life, a chosen level, corrections inside one quest, and the joined read are new code. Call it one new engine file, about the size of `engine/achieve.js`. Calling it "just an extension" would hide the work.

**"No assumed backend": confirmed.** A quest is data and rules. Quests CQ writes can use the talk route the server has. One server limit matters later: a synced record is one row, held to 200,000 characters (`MAX_RECORD_BODY`, `atuned/server/src/index.js:286`). A person with many long stories can pass that without any quests. Fix it before sync goes on.

## 4. The record change

**Two new parts, both at the top of the record.** One keep rule then covers both. Putting them inside the avatar or the practice store would drop them or lock the record.

```
quests:  { v:1, runs:[ {
   id        made once, random, never reused
   q, qv     quest id and version, such as QU001, 1
   by        hand or cq (a cq quest carries its own words here)
   arch      archetype codes, such as AR03
   pat       pattern ids, such as the Negotiator's own code
   goal, plan   ids in the practice store
   steps     [ {id, at, act, value} ]
} ] }
archrel: { v:1, steps:[ {id, at, ar, act, value} ] }
```

`act` is one of: offered, declined, accepted, paused, resumed, cancelled, finished, level set, plan changed, corrected, lived yes, lived not yet.

**Why a list of dated steps and not a "state" box.** The state is worked out from the last step. Two tabs or two devices are then joined by keeping every step once, by id. Nothing overwrites anything, a repeated command has the same id, and history is kept for free. "Newest wins" is not needed, and it trusts two clocks that may disagree.

**What it must never hold:** a score, a day count, story text, a name, an account id. Day 7 of 21 is counted from the practice days since the run was accepted.

**A size cap:** 64 KB for each part. My estimate is under 1 KB for a run, so a year of twelve is about 15 KB.

**The version number: do not move it.** This is the trap pass one missed. Every save stamps the whole record with the app's own version (`p.v=SCHEMA_V`, end of `saveProfile`). If the writer build called itself version 3, everyone who saved once would hold a version 3 record, and going back would shut all of them out, not only people with a quest. I ran it: a version 3 record is refused by today's app. Its bytes stay on the disk, but the person sees nothing. So the record stays at 2, and `quests` and `archrel` carry their own `v`. The version is also his contract with SOURCE.

**Old records.** Nothing to migrate. No `quests` part means no quests. Ratings of 1 to 5 stay ratings. Challenge days, receipts and the score do not move.

**The order of releases**

| Release | What it does | Safe to go back to | Wait before the next |
|---|---|---|---|
| R0, the keep rule | On the person's own saved record, `quests` and `archrel` are kept exactly as found, up to the cap. An unknown receipt kind is set aside and written back, not refused. Two tabs join. Writes nothing new | Any build | Live before testers arrive on 4 January |
| R1, the reader | Knows the shapes, checks them, joins them, exports them, imports them. A broken run is set aside by name, and the rest of the record opens | R0 | Two weeks. No tab opened before R0 should be left |
| R2, the writer | Writes runs and archetype answers, behind a switch in the code | R1 | One full quest by real people |
| R3, receipts | Writes the quest and archetype achievement kinds | R2 | Then Summary |

I proved the keep rule on a scratch copy. One added line, and a saved `quests` part came through the open unchanged. Without it, it was gone. A pasted import should not use the keep rule, because nothing checked those bytes. An R0 app must say so if it leaves them out.

**The tab nobody closes.** The app does not notice another tab saving, and does not notice a newer build. An old tab from before R0 will wipe new parts whatever we do. The guards: R0 goes out early, and it listens for the other tab's save. If a newer build wrote, it stops saving and asks for a reload.

**Rollback test.** `tools/rollback-reader.js` already does this for the daily summaries. Add one fixture with both new parts and a quest receipt, and run it on the build before the writer, every publish.

**Two tabs: harder than a list join.** Challenge days, enrolments, receipts, points and rituals can be joined by id against what this tab last saw, the way the meter is. The comparison matters: without it, a day a person took off comes back. A story is different. Its weight is already in the body numbers, and this tab holds its own copy of those in memory. The next save writes that old copy back over them (`saveProfile`). So for a story: keep the text always. If this tab changed no body numbers, take the other tab's and reload the memory copy. If both changed them, do not save, and say why.

**Two devices.** Same join, called from `ladderKeep` (`engine/ladder.js:675`). One function for tabs and devices, not two.

**Export.** Both parts travel with the record. Release receipts sit in a second key today, so an exported achievement can point at a receipt that is not there. Carry them from R1.

## 5. Size and speed

**The app is not two megabytes.** That is the download.

| Measured today | Bytes |
|---|---|
| What the live page downloads | 2,364,568 |
| What it opens to in the browser | 7,797,667 |
| The packed file sent to the owner | 2,747,858 |
| The owner's own limit for that packed file | 2,000,000 |

The packed file is already 747,858 bytes over his limit. I found no check that stops a publish for it. Every new kilobyte is on top of that.

**What the design adds (estimates, from counts of words, not measured)**

| Piece | In the page | In the download |
|---|---|---|
| Twelve kits, seven parts each | about 25 KB | about 9 KB |
| Twelve quests, three previews each, daily lines | about 55 KB | about 19 KB |
| New engine and screen code | about 120 KB | about 35 KB |
| Twelve drawn line treatments of one figure | about 36 KB | about 12 KB |
| Twelve painted pictures instead, 120 KB each | about 1.9 MB | about 1.4 MB |

So words and drawn art cost about 75 KB of download, 3 percent. Painted art would add more than half again. **My limit: 100 KB more download for the whole design, and no painted archetype art inside the file.**

**Speed.** I aim for 8 ms of a 16.7 ms frame, which leaves the page room to breathe.

- **Reading all achievements:** 0.14 ms of processor time on a blank record. With one year of rituals and three finished challenges it was 11 ms on this busy machine. It is only called on the Achievements page. The new joined read will be the same kind of cost. It runs once after a save and the answer is kept. It never runs while drawing.
- **The figure:** one live figure, never twelve. The cheaper version gives most of the effect: one figure, with a colour, a mark and a line pattern for each archetype, changed with a fade. A fade costs almost nothing. Twelve moving figures would break first on an older phone.
- **The page of twelve:** still drawings, under 1,000 drawn parts in all.
- **The floor:** with less motion switched on, or no graphics chip, it is a still figure with its mark. That is still good.

## 6. The ten risks

| # | Risk | Likely? | Damage | Guard |
|---|---|---|---|---|
| 1 | Two open tabs wipe a story, days or points | High, it happens today | Work lost, and the app said saved | The join in R0, tested both ways round |
| 2 | A writer goes out before the reader settles, or we roll back | Medium | Quests vanish, or records will not open | R0 to R3 in order, and the rollback test on every publish |
| 3 | A quest pays the score by itself | High if stored as a challenge | The number stops meaning anything | Quests never enter the challenge list. A test fails if a run moves the score |
| 4 | New work crowds out the 18 must fixes before 4 January | High | The alpha opens broken | Nothing from Gates 1 to 5 until then |
| 5 | "Level" means two things on two screens | High, it does today | People and testers misread progress | His answer first, then two different words |
| 6 | CQ names an archetype nobody gave it | High today | The app tells a person who they are, and is wrong | Fault 1 now. Later, no name without a line they can open |
| 7 | Finished branches exist on one machine only | Medium | Two days of work gone | Push both today |
| 8 | A suggested change is saved as accepted | Medium | A quest changes without a yes | The author is required, and a test checks it |
| 9 | Twelve kits stall on writing and approval | High | The page opens half empty | One quest, then three kits, then nine |
| 10 | The synced record passes the server's 200,000 limit | Medium, once sync is on | Copying stops for the people who write most | Measure the largest real record, then split stories into their own rows |

## 7. What can be built today

Strict rule: a fault fix, or a reader that shows nothing new. Hours are for the team's agents and are mostly test time, because the machine is busy. They are estimates. None of these needs a file the design thread holds.

| # | Piece | Files | Test | Hours |
|---|---|---|---|---|
| 0 | Push the two branches that exist only here. No merge | none | GitHub shows both | under 1 |
| 1 | Blank or exactly tied archetype answers name nobody. Records already saved with twelve equal answers go quiet too | `engine/archseed.js`, `ui/sumtalk.js`, `funnel/quiz.html` | `tests/engine.js`, `tests/recordlink.js`: blank, tied, clear | 1 to 2 |
| 2 | Two tabs, first half: challenge days, enrolments, receipts, points and rituals are joined | `engine/schema.js`, `engine/achieve.js` | `tests/engine.js`, beside "TWO TABS": both ways round, and a day taken off stays off | 2 to 3 |
| 3 | Two tabs, second half: a story is kept, or the save is held and says why. The page also listens for the other tab's save | `engine/schema.js`, `ui/panels.js` | `tests/engine.js`, plus a two tab case in `tests/storage.js` | 3 to 4 |
| 4 | The keep rule (R0). Nothing on screen changes | `engine/schema.js`, `engine/achieve.js`, `tools/rollback-reader.js` | A record with both parts and an unknown receipt opens, saves and comes back the same | 1 to 2 |
| 5 | Two devices use the same join. The switch stays off | `engine/ladder.js`, `engine/achieve.js` | `tests/engine.js`, section 27e: nothing lost, later pause wins | 1 to 2, after 2 |
| 6 | The guessed body place is not sent. Only that part of `day-reading-model`, not its new daily words | `ui/storyui.js`, part of `engine/mirror.js`, `MANIFEST` | Its own test: no place said, none in the request | 2 |
| 7 | CQ says "You could start with" and not "Suggested" | `ui/avatarui.js`, `tests/hub.js` | `tests/hub.js` | under 1 |
| 8 | A no to a release writes no thread | `ui/hub.js` | `tests/hub.js`: say no, threads unchanged | 1, only after `sniff-fix-gates` merges |

- **One person does 2, 3, 4 and 5, in that order.** They share the save path. That path is also the riskiest one to touch eleven days before the alpha. If piece 3 is not green tonight, it waits for a rested pass and piece 2 ships alone.
- **Pieces 6 and 8** share files with branches in flight. Ask those owners first.
- **If time allows only three:** 0, 1 and 2.
- **Piece 4 is a judgement.** The handshake says no building before approval. I count it as a fault fix, because the app silently drops saved data and it adds no feature. If the lead disagrees, it waits, and the writer build moves later by the same number of days.

**Out today, and why**

- Setup by talk: its own queue. It conflicts with `ui/hub.js` and changes what a person sees.
- The setup ring: needs the setup first.
- The 7 out of 10 rule before CQ names an archetype: a design pick, not a fault.
- Taking Skip off the welcome card: waits for his word.
- A mark that can only add: nothing calls it yet, so it would be unused code.
- Every quest, archetype, kit, achievement, art and Summary piece: held for approval.

## 8. My opinion

1. The design is sound at its centre: one record, one avatar, and finishing kept apart from living it.
2. The weakest part is the ground under it, because today a second open tab can wipe a story and say it saved.
3. I would refuse to build quests as an extension of the challenge list, twelve progress tracks, twelve moving or painted figures, or any quest CQ writes before one written by hand has worked.
4. I would build one quest, for one archetype, on the practice store, with a level he has defined, and put it in front of real people before writing the other eleven.
5. Nothing in it needs a server or a second engine, but it is a season of work and not a week, and none of the new design belongs in the alpha.
