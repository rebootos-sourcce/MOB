# The Avatar and quest plan

24 December 2026. This says where your Avatar and quest handshake goes in the plan. Nothing in it has been built. Quest, archetype and level questions near the end are yours.

## The one page

**Words used here.** *CQ* is the coherence score, and also the guide you talk to, whose name on screen is SeaQ. An *archetype* is one of twelve characters, such as Warrior or Rebel. A *quest* is a set journey, such as 21 days. The *record* is the one saved file each person has. A *thread* is a story CQ remembers to come back to. A *gate* is a stage we do not pass until it is checked. The *alpha* is the first version real testers use. It opens on 4 January 2027.

**What the handshake asks, in six lines**

1. One avatar for each person, for life. All twelve archetypes open under it from the first day.
2. The quiz and CQ suggest which archetypes are close to you. You decide.
3. Each archetype has a starter kit, made personal from your own stories.
4. Quests grow out of the challenges we already have. You say yes, you choose the level, you can change it.
5. One record and one set of achievements. The art changes when you change. Finishing a quest is not the same as living it, and you say when it is true.
6. The Summary page goes away and everything useful on it moves into Avatar.

**How much of it exists today.** Three reviews checked the handshake against the code, line by line. That made 97 rows.

| State | What it means | Record and points (A) | What you see (B) | CQ (C) | All |
|---|---|---|---|---|---|
| Works | the code is live and a test covers it | 10 | 4 | 5 | **19** |
| Built, not proven | the code exists, nobody proved it | 1 | 1 | 2 | **4** |
| Part built | some of it is there | 13 | 12 | 13 | **38** |
| Built, not joined up | built, but nothing uses it | 1 | 2 | 2 | **5** |
| Missing | not there at all | 7 | 9 | 5 | **21** |
| Conflict | what runs today says something different | 2 | 4 | 4 | **10** |
| All | | 34 | 32 | 31 | **97** |

So 19 of 97 work today. The three reviews overlap, so 97 rows is not 97 separate jobs. Merged, they are 53 rules, listed further down.

**How far to trust this.** This is Gate 0 of your handshake, the check before any building, and it is done. It is a team review from reading the code and trying small pieces of the engine. No full test run was finished, no browser was opened and nobody tried it on the live site. "Works" means the code is there and a test covers it.

**Where it goes**

- **Before 4 January:** six faults (five small, one medium), one thing already built, and two pieces of paperwork that are done. None of them needs the new design approved.
- **After the alpha opens:** all of the new design, Gates 1 to 5. Your own handshake says no building until you approve, and it stays held until you do.
- **Why it waits:** the alpha list has 42 lines done, its 18 must fixes are all still open, and a new kind of saved data now would put testers' records at risk.

**Three things only you can settle, one at a time, in this order**

1. What is a level: something you choose, or something you earn?
2. When does a quest show up: when CQ sees a pattern, when you earn a mark, or both?
3. Do all twelve archetypes open again, after you hid that page on 18 November?

The options and what each one costs are below. Only the first is on your list today.

## Before 4 January

Sizes: small is one change and one test. Medium is several files. Large needs its own design.

| # | What | Why it is a fault today | Who | Size | Depends on |
|---|---|---|---|---|---|
| 1 | Blank or tied archetype answers name nobody | Twelve blank answers come out as Warrior, then Sage. CQ then says "Your first archetype is Warrior" as if you had told it | The team | Small | CQ's half waits for the talk fixes, they change the same file |
| 2 | No body place goes to the AI unless you named it or agreed | A place CQ guessed is still sent | The team | Small | The fix sits on the side copy for the daily words |
| 3 | A no to a release keeps nothing | Say no, and it still writes a thread | The team | Small | The talk fixes, same file |
| 4 | "Suggested" on a challenge gives a reason, or the word goes | It is the first three of one list, the same for everyone | The team | Small | Nothing |
| 5 | Two open tabs never lose challenge days, receipts or points | A reviewer took on a challenge and marked a day in one tab. A save in the other tab wiped it | The team | Medium | Goes in the must fix for two tabs losing a story. One fix, not two |
| 6 | Avatar and Ritual setup by talk goes live | Not a fault. It is built and in the queue | The team | Built | The talk fixes first, then its own tests |
| 7 | The red setup ring reads your saved record | It forgets when the page reloads | The team | Small | Number 6 |

If time runs short, 1, 2 and 5 are the ones to keep. The first two stop CQ saying or sending something untrue. The fifth stops a person losing work.

**Done with this plan**

- The ruling that a challenge has three levels of 21 kept days was never in the decisions file. It is there now, as a dated note that says it was missing.
- The design thread has been told about this handshake, and where it differs from the quests they are drawing.

**Waiting for your word, not started:** taking the Skip button off the welcome card. See question 4.

## After the alpha opens, by gate

Held. Nothing here starts until you approve the design. Each gate must pass before the next one begins.

| Gate | What is in it | Size | Needs first |
|---|---|---|---|
| 1. The shared record | New places on the record for quests and archetype answers. One reader that joins releases, practice and real life. Release receipts travel when you save your record out. Two devices never lose a day. One daily rule moves onto the record | Large | Two tabs fix. Questions 1 and 8 |
| 2. First entry and the kits | The page for all twelve. Your yes, no or changed for each one. CQ's questions that tell two close ones apart. Setup that knows skipped from not answered. Three starter kits, then nine. SeaQ met before the quiz ends | Large | Gate 1. Questions 3, 5, 6 and 7 |
| 3. Quests | One hand written quest from start to finish. The quest screen. Your chosen level, with a preview. Changes only on your yes. Corrections that stay inside a quest. CQ recommending, with a reason. Quests that CQ writes come last | Large | Gates 1 and 2. Questions 1, 2 and 8 |
| 4. Achievements, art and Summary | Marks for archetypes. "Did it show up in your life?" Art that changes. Summary moves into Avatar, last of all | Large | Gate 3 |
| 5. The full check | All 22 of the handshake's own tests. Privacy, speed, phone, keyboard, less motion. Then you walk it | Large | Gates 1 to 4 |

**Four dependencies that are easy to miss**

- **Gate 1 goes out in two steps.** Today's app throws away anything on the record it does not know, and some new kinds would stop a record opening at all. So first we publish an app that can read and keep the new parts and writes none. Only then the app that writes them. That makes going back safe.
- **A quest must not be stored as a challenge.** In a reviewer's test, 21 days on a made up quest raised the score by one with nobody asking for it.
- **Do not delete Summary's files with its page.** CQ's archetype answers are read from them.
- **The Everyman kit waits.** The book and the app do not agree whether Everyman and Orphan are the same figure.

No new server is needed for quests. A server piece is only needed for phone reminders.

## Where the handshake and today's app disagree

| # | The handshake says | What runs today, or what you said before | What happens |
|---|---|---|---|
| 1 | You choose the level and can change it any time | A level is earned: 21, 42 and 63 kept days (ruled 18 December) | Yours, question 1 |
| 2 | CQ may recommend a quest | Your typed words, same day: "Quests come up when certain achievements are met. I think the quests need to be thought through a little bit more." | Yours, question 2 |
| 3 | All twelve open from the beginning | 18 November: "let's hide the archetype tab under avatar" | Yours, question 3 |
| 4 | No Skip on the first run | The welcome card has a Skip button | Yours, question 4 |
| 5 | Questions by conversation | 21 December: "No spoken answers", for the quiz and the alpha | Yours, question 5 |
| 6 | You say when something is embodied | A hidden page calls your top three "embodied" by arithmetic | The handshake wins, Gate 4. The page is hidden, so nobody sees it now |
| 7 | A correction stays inside its quest | Every no counts everywhere | Both. Inside a quest it stays there. In open talk it counts everywhere, as now |
| 8 | Labels carry a short explanation | 27 November: explanations come off the screen | Both. The label shows and its meaning opens on a tap |
| 9 | Each archetype has its own progress | You said to take the percents off archetypes | Plain words, no percent |
| 10 | Quests about a pattern, such as The Negotiator | Challenges about inner critics were retired | A quest names the pattern as its subject. The old challenge does not come back |
| 11 | The Avatar handshake of 19 December draws five levels | Three levels is what runs | Three. The five ring drawings are out of date |
| 12 | Everything is open | A Compass challenge stays shut until your score reaches its number | Quests never use that lock. Compass keeps it |

## Your questions, in order

You are asked one at a time. The first is on your list. The rest wait here.

**1. On a quest, is "Level 2" how hard you choose to go, or how far you have got?**
Your example reads "Level 2, Day 7 of 21". Today a person on that line has already kept 28 days, and nobody picked level 2.

- **You choose it.** What you earn by days needs another word, such as "stage". Cost: large, inside Gate 3. Each quest needs three previews written. *The team's pick.*
- **You earn it, as today.** Cost: almost none. You give up picking and changing it.
- **Both, with two different names on the screen.** Cost: the most to build and the most to read.

**2. When does a quest show up?**

- **When you earn a mark.** Cost: the smallest. A new person sees no quests for a while.
- **When CQ sees a pattern.** Personal from the first day. Cost: large, it needs Gate 1 first.
- **Both. A few are open from the start, marks open more, and CQ may point at any open one.** Cost: one more rule on top of the one above. *The team's pick, because it keeps both things you said.*

**3. Do all twelve archetypes open again?**
You hid that page because "I don't know what it's for."

- **Yes, on a new and simpler page.** Cost: medium for the page. The kits are extra. *The team's pick.*
- **Yes, switch the old page back on.** Cost: small. The thing that confused you comes back.
- **Not yet.** Cost: none. The handshake's first rule waits, and so does Gate 2.

**4. Does "no skip" cover the small welcome card?** This is the only later question that touches the alpha.

- **Take Skip off now. The longer first run with the Ask card comes back after the alpha opens.** Cost: small now, medium later. *The team's pick.*
- **Do both before 4 January.** Cost: medium, and it changes a new person's first minute just before we open.
- **Leave Skip.** Cost: none, but it goes against what you said on 19 December.

**5. May people answer CQ's archetype questions out loud?**

- **Speak or tap.** Cost: medium. It leans on the voice, and people cannot cut in on a phone yet.
- **CQ asks, you tap.** Cost: small to medium. The questions exist. *The team's pick until the voice is proven on a phone.*
- **Keep it out of talk.** Cost: none, but the handshake is not met.

**6. Three complete starter kits first, or all twelve?**

- **Three first, all twelve open to read.** Cost: medium. Nine have no quest yet, and the page must say so. *The team's pick.*
- **All twelve before anything shows.** Cost: large, about four times the writing and the approving.

**7. What may CQ use to suggest an archetype?**

- **Only what you answered and what you said yes to.** Cost: small. *The team's pick to start.*
- **Also things you did in your stories, quoted back and agreed.** Cost: large. The AI reads each story for this too, so it needs its own yes from each person.
- **Also a guess from where a story sits in the body.** Cost: small. The team advises against it. Five of the seven places hold two archetypes each, so it cannot tell them apart.

**8. Should keeping a quest raise your score or give points?**

- **No new pay. If a quest day is also a challenge day, the challenge pays as it does now.** Cost: none. *The team's pick.*
- **One point for a finished quest, and the score is left alone.** Cost: small.
- **It pays like a challenge.** Cost: small to build, but ten quests could lift the score by ten with nothing in the reading changing.

## Not doing this round

- Any part of Gates 1 to 5. Held until you approve.
- Energetics. The handshake says leave it alone.
- Twelve progress tracks. The review would cut them. Twelve doors, one or two in focus, growth shown on the one avatar. It is a pick, and you see it before Gate 2 is built.
- A second achievement system, a second list of events, or a quest server.

## The merged list

53 rules made from the 97 rows. The letters point to the full rows at the end: A is the record and points, B is what a person sees, C is CQ. Where the reviewers gave different states for one rule, all of them are shown. "Keep" means it works and must not break.

| What he asked for | Rows | State | What is there today | What changes | How we will know | When | Size |
|---|---|---|---|---|---|---|---|
| One avatar for life, never started over | B-E01 | works | One avatar on the record, and the page is built from it | Nothing | Change focus ten times, reload, the avatar is the same | Keep | none |
| All twelve archetypes are open from the start | B-E02, C-C10 | conflict | The page is built and hidden, on his 18 November word | A new, simpler page that says what it is for | A new person opens any of the twelve, none locked | Gate 2, question 3 | medium |
| The person picks a focus and can correct it | A-S2, B-E07, C-C09 | part built; built, not joined up; missing | Ratings of 1 to 5 on the hidden page. CQ does not understand "I am not a warrior" | A stored yes, no or changed for each archetype, dated | Say no to one, it is not offered again until reopened | Gate 2 | medium |
| Each archetype has its own cards and its own state | B-E03, B-E04 | missing; part built | A self rating and a strength reading. No cards of its own | A view of the one record, in plain words, never a percent | Warrior shows Warrior cards and makes no second record | Gate 2 | large |
| The quiz shows tendencies, offered with evidence | B-E05, B-E29, C-C08 | works; missing; part built | The quiz picks four. Blank or tied answers come out as Warrior, then Sage, and CQ says it as fact | Blank stays blank, a tie names nobody, CQ says what they rated and asks if it fits | Blank, tie and clear cases each get the right sentence | Now for the fault. Gate 2 for the rest | small now |
| CQ asks a few more questions to refine them | B-E06, C-C06 | missing | Nothing asks | A question that separates two close archetypes, one at a time | Three answers move a tendency, a no changes nothing | Gate 2, questions 5 and 7 | medium |
| A starter kit for each archetype | A-S1, B-E08, B-E30 | part built; missing | Twelve names with fixed codes. Raw material for five of the seven parts. No practices or challenges written | Written kits he approves, each with a version | Every kit has all seven parts, and a kit edit does not change a plan already running | Gate 2, question 6 | large |
| Releases, reframes and rituals fit the person | B-E09, C-C11, C-C12, C-C13 | part built | A release comes from their own words. Reframes refuse their own words. Ritual setup by talk is on a side copy | Archetype and chosen quality become one more reason in the same order | Two people, two records, two different picks, each with a true reason | Gate 2 | medium |
| A suggested challenge has a reason | C-C14 | part built | The first three of one list, the same for everyone, called "Suggested" | Give a reason or drop the word | No "Suggested" without a reason | Now | small |
| A wished for quality links to a place in the body | C-C15 | built, not joined up | The two answers sit by place. The part that would write a goal exists and nothing uses it | Use it, after the person agrees the link | Say a quality, agree, see one goal | Gate 2 | medium |
| One act is written down once | A-E1, C-C25 | works | Works. A repeat is refused | Nothing | Hand the same act in twice, one entry | Keep | none |
| One act links to the avatar and to archetypes, paid once | A-E2 | missing | A release names places and a story, never an archetype | Work the links out from one table, store only what the person agreed | One release, two archetypes, one entry | Gate 1 | large, with the next two |
| Releases, practice and real life count together | A-E3, A-E6 | part built | Kept in several lists that work, joined nowhere | One reader over the lists we have, no new list | Every act has one id and appears once | Gate 1 | large, one piece |
| Doing, changing, becoming and living it stay four things | A-E4 | part built | Two of the four have rules. "Becoming" has none | One reader that says which, and why | One example for each, and one with no evidence that reads unknown | Gate 1 | large, one piece |
| No evidence reads as unknown, never zero | A-E5 | works | Works in the engine. The quiz blank above is the one place it does not | Keep the rule in every new reader | A blank record shows a dash | Keep | none |
| Something unrelated never counts as living it | A-E7 | part built | One act and any release at the same body point are enough today | Tie the act, the release and the quality together | The reviewer's example no longer passes | Gate 4 | medium |
| The person says it is true in life, not the app | A-E8, B-E12, B-E13, C-C19 | part built; conflict | A hidden page calls the top three archetypes "embodied" by arithmetic. No place to store their answer | Finished and lived are two facts, and the person is asked once | Finish a quest, say nothing: not lived | Gate 4 | medium |
| Reuse the challenge engine as it runs | A-C1, A-C2 | works | Three levels of 21 kept days. Old progress still counts | Write the ruling down, done with this plan | Read off the rule table | Keep | none |
| Nothing starts by itself | A-C3, B-E15 | works; part built | Works for challenges | Quests use the same door | Offer, refuse, reload: nothing started | Keep, reuse in gate 3 | none |
| Pause, resume and reload keep everything | A-C4 | works | Works for challenges | Reuse for quests | Same days, same state after a reload | Keep, reuse in gate 3 | none |
| CQ may recommend a quest, the person decides | A-C7, C-C16 | missing | No quests. CQ does not understand "recommend a quest" | One hand written quest first, CQ made ones last | Say no: record unchanged. Say yes: one quest, one entry | Gate 3, question 2 | large |
| A quest has a full life, offered to finished | A-C5 | part built | Challenges have on, paused and done only | Each run gets its own id, past runs are kept | Run one quest twice, each has its own day 1 | Gate 3 | large, one piece |
| A quest's text is kept apart from a person's run | A-C6 | missing | Challenge text exists, none for archetypes | A quest table with versions | Change the text, a running quest still shows what was accepted | Gate 3 | large, one piece |
| A big change to a quest needs a yes and keeps progress | A-C8, C-C21 | built, not joined up; missing | Plan versions exist for practices. Nothing on screen uses them | Use those, do not build a second set | Refuse: same plan. Accept: old days still there | Gate 3 | large, one piece |
| The person picks the level, CQ never touches it | A-C9, A-C10, C-C17 | conflict; missing | A level is counted from kept days and moves up by itself. Nothing shows time or effort first | A chosen setting with three previews, if he picks that | Pick 3 on day 1 and 1 on day 5, days unchanged, CQ silent | Gate 3, question 1 | large, one piece |
| A correction stays inside its quest | A-C11, C-C20 | missing; conflict | Every no counts everywhere | Each no carries how far it reaches | A no in one quest leaves the others alone | Gate 3 | medium |
| The quest screen | B-E14, B-E16 | missing; conflict | Nearest thing is the challenge tile | One new screen. Names and values show, meanings open on a tap | "Stand in your truth" draws with every part, computer and phone | Gate 3 | large |
| One achievement engine, and marks stay earned | A-P1, A-P3 | works | Works | Add to it, replace nothing | Earn one, let the pattern return, the mark stays | Keep | none |
| Achievements for archetypes | A-P2 | missing | None | New kinds in the same engine | Earn one, it appears once with its evidence | Gate 4 | medium |
| Several at once, without overload | A-P4, C-C31 | missing; built, not proven | Threads already offer once a day at most. Nothing counts load | A count of minutes that advises and never blocks | A quest, a thread and a ritual give one nudge a day | Gate 3 | medium |
| Points and score are never paid twice | A-P5, A-P6 | works; conflict | Works for challenges. A quest stored as a challenge would raise the score by itself | Quests are kept out of the challenge list | One day that serves both pays what the challenge alone pays | Gate 3, question 8 | large, one piece |
| The art shows real change | B-E10, B-E11 | part built; missing | The main figure moves with the body reading. No art for each archetype | Art direction first. The review suggests one figure, twelve treatments | Side by side pictures, computer and phone | Gate 4 | large |
| Summary moves into Avatar, old doors still work | B-E17, B-E18 | part built; missing | A Summary sits beside the avatar. The old page is still live, and at least nine places open it | Move the rest, redirect the doors, then retire the page | Every item on Summary is found in Avatar | Gate 4, last | large |
| CQ walks you through your results | C-C03 | part built | It reads two lines of the day and what changed | A card that reads the result back a part at a time | Ask "take me through my results" | Gate 4 | large, with Summary |
| Avatar and CQ tell the same truth | A-S3, B-E19 | part built | Same reading. One daily rule still sits outside the record | Move the rule in, once | Save out, load back, the rule is there | Gate 1 | small to medium |
| Leave Energetics alone | B-E20 | works | Off the bar, kept in the code | Nothing | The tests that exist | Keep | none |
| Keep the first run, and no Skip | B-E21, B-E23 | part built; conflict | The welcome card has a Skip. The Ask card has not opened since 18 November | Take Skip off, on his word | A new person sees no Skip | Question 4 | small, then medium |
| SeaQ is met before the quiz ends, and guides it | B-E22, C-C01, C-C02 | missing; built, not joined up | The live quiz never names her. A version she guides is built and only opens from a special link | One introduction, then join the new quiz to the account | Walk the quiz, her name comes before sign up | Gate 2 | large |
| A quiz taken once is not asked again | B-E24 | works | Works | Nothing | The tests that exist | Keep | none |
| Who are you becoming, who are you releasing, by talk | B-E25, B-E26, C-C04, C-C07 | built, not joined up; built, not proven; works | Built with a yes before each save, on a side copy, in the queue | Publish it after the talk fixes | A new person answers both, one at a time | Now | built |
| The red ring means setup is unfinished | B-E27 | part built | It forgets on a reload | It reads the saved record | Finish, reload: gone. Half finish, reload: back | Now, after the setup | small |
| Skipped, not answered and confirmed are three things | B-E28, C-C05 | part built | Answers live in memory and a reload drops some | Three stored states | Skip one, answer one, leave one, reload: three states | Gate 2 | medium |
| CQ can say why, and show the evidence | B-E31, C-C18, C-C22 | part built | It quotes a line and opens pages. "Why did you say that" is not understood | Every suggestion carries its reason and its page | Ask why, then where, both answered from the record | Gate 3 | medium |
| Saving out and loading back keeps everything | A-S4 | part built | The record does. Release entries kept beside it do not travel | Carry them along | Save out, wipe, load: every entry is there | Gate 1 | medium |
| Two devices keep everything | A-S5 | part built | Switched off. A test lost challenge days and points | Join them by id before it is switched on | The same test loses nothing | Gate 1 | medium |
| Two open tabs keep everything | A-S6 | part built | A test wiped a challenge day | Join days, entries and points on every save | The same test, both ways round | Now | medium |
| One person never sees another's evidence | A-S7, C-C27 | works | Works | Add each new field to the test | Two people, one browser, no crossing | Keep | none |
| Nothing goes to the AI that was not allowed or said | A-S8, C-C26, C-C28 | built, not proven; part built | Consent is honoured. A body place the person never named is still sent, as a guess | Send only places they named or agreed to | A story with no place sends no place | Now | small |
| Never says saved without a save | A-S9, C-C23 | part built; works | Works for CQ's jobs. "Mark it done" said twice would undo it, but nothing speaks to it yet | A mark that can only add | Say it twice, one day | Gate 3 | small |
| Cutting in on the voice is safe | C-C24 | part built | Works in Chrome on a computer. Not on phones or Safari | Belongs to the talk fixes on the board already | Cut in during each question, nothing is lost | On its own card | medium |
| CQ never sends you to a doctor | C-C29 | works | Works | Hold new words to the same filter | Run each new line through it | Keep | none |
| Nothing is kept without a yes | C-C30 | part built | A no to a release still writes a thread | A no writes nothing | Say no, the record is unchanged | Now | small |
| Works on phone, computer, keyboard and with less motion | B-E32 | part built | True of parts of the avatar page | The same checks on every new screen | Computer and phone, keys only, less motion | Gate 5 | large |

One place the reviews disagree: B counted "the quiz shows tendencies" as working because it has a test. C ran it with blank and tied answers and got a wrong name. C is right about the fault, so it is number 1 above.

## All 97 rows, for the engineers

The reviewers' own notes, with file names and line numbers, unchanged. App code read at `d17d22a10` (A and B) and `d54e309a7` (C) on trunk, the shared copy that publishes. Server code read at Reboot-OS `369a3a47`. The handshake is commit `6b7e6b910`, pull request 420.

| Row | State | What the reviewer found, with file and line | The test that would prove it |
|---|---|---|---|
| A-E1 | works | `engine/capture.js:210` `rcptWrite` refuses a run id it already holds. `qrSettle`, `engine/schema.js:2499`, does the same for what a quick release spends | Hand the same run in twice; one receipt |
| A-E2 | missing | A release receipt names places in the body and a story, never an archetype (`RCPT_KEYS`, `engine/capture.js`) | One release, two archetypes: one receipt, one point at most, both archetypes can show it |
| A-E3 | part built | Whole reads releases, reframes and practice days (`engine/avatar.js:298`). Behavior is a separate read, `embodyRead`, `engine/ladder.js:315`. Nothing joins them per quality or per archetype | A record with only one of the three never reads as all three |
| A-E4 | part built | Practice outcomes must name evidence of effect (`prClaimErr`, `engine/practice.js:870`). Embodied needs an act and fresh release. "Becoming" has no evidence rule | One fixture for each state, plus one with no evidence that reads unknown |
| A-E5 | works | `wholeOf` answers null and "unread"; pairs with no starting weight are left out (`engine/avatar.js:298`, `369`) | Blank record shows a dash everywhere |
| A-E6 | part built | `p.practice.evidence` has id, source, time, confirmation, pattern and session. It has no archetype, quality or quest link (`engine/practice.js:355`). Finished work is also in release receipts, the hit log, ritual days, challenge days and points | Every event has one id and appears once in the joined read |
| A-E7 | part built | "I did it" plus any fresh release at the same body point marks the point embodied. Probe: an act at the throat, then one line at an unrelated throat address, read as embodied | The probe above must not mark a quality embodied |
| A-E8 | part built | Challenge completion and embodiment are separate already. But the embodied mark arrives by itself after a tap and a release; there is no final question | Finish a quest, say nothing: not embodied. Say no: still finished |
| A-C1 | works | `CHAL_RULE=2`, `engine/practice.js:624`: 21, 42 and 63 kept days, not in a row | Read off the table |
| A-C2 | works | Old levels 4 and 5 still load, are read through their days, and keep the CQ they paid (`chalLevelKept`, `chalPaid`). Probe agrees | The old fixtures, plus that edge |
| A-C3 | works | `achEnrol`, `engine/achieve.js:354`, is only called by a press (`chalEnrolSave`, `ui/cone.js:2544`) | Showing an offer leaves the record unchanged |
| A-C4 | works | On, paused and done are on the record; a paused challenge refuses a new day (`chalMarkRefusal`, `engine/achieve.js:386`) | Pause, reload, resume: same days, same state |
| A-C5 | part built | Only on, paused, done. No declined or cancelled. Taking a finished one on again overwrites the old row, and its days carry on from the same list, so a second 21 day run cannot start at day 1 | Run the same quest twice: two rows, each with its own day 1 |
| A-C6 | missing | Challenges come from live tables (`engine/data/crosswalk.js`): 14 stations, 33 saboteurs, 9 fetters. None is an archetype. Probe: 0 of 12 archetypes can be taken on | Change the table: a run under way still shows the version accepted |
| A-C7 | missing | No quest maker. CQ can only read out challenges (`HUB_CHALS`, `engine/hubintent.js:174`) | A made up quest and a written one pass the same boundary |
| A-C8 | built, not joined up | The practice store does this: a plan suggested by the system lands as version 2 "proposed" while version 1 stays "accepted" (`protocol_revise`; probe agrees). No page uses it for a quest or a challenge | Propose, decline: old plan runs. Propose, accept: old version and receipts still there |
| A-C9 | conflict | A level is not picked. It is counted from kept days, in order, and moves up by itself (`chalLevel`) | Pick 3 on day 1; pick 1 on day 5; days kept unchanged; CQ says nothing |
| A-C10 | missing | No such data for any challenge | Every level of every quest has all three, or the table is refused |
| A-C11 | missing | Corrections exist for stories and apply to the whole body point (`EV_CORRECTION_SCOPE='seat'`, `engine/evidence.js:488`). Nothing is scoped to a quest | Correct a pattern in a quest: Imprints, the avatar and other quests do not move |
| A-P1 | works | `achievementsRead`, `engine/achieve.js:422`, one read for every challenge, mark and seal | Every target appears once |
| A-P2 | missing | None. Probe: a quest receipt or an archetype challenge is refused by name | Earn one; it appears once, dated, with its evidence |
| A-P3 | works | Receipts only grow; levels and marks hold (`engine/achieve.js:178` and `449`) | Earn, let the pattern return: mark stays, reading moves |
| A-P4 | missing | Several challenges can run. No load rule, no archetype on any of them | Three quests running: CQ names the load, nothing is refused |
| A-P5 | works | One point each for a story day, a first release at a place, a ritual day and a challenge level (`engine/progress.js:49`). Receipts are keyed by the act | Settle twice, pay once |
| A-P6 | conflict | The challenge list pays by itself. Probe: 21 days on a made up quest id added 1 to CQ, 1 point, and moved Whole to 21 percent, with no code asking for it | One day serving a quest and a challenge pays exactly what the challenge alone pays |
| A-S1 | part built | Twelve names and stable codes AR01 to AR12 (`engine/data/canon.js:513`, `engine/data/codes.js:318`). No version and no starter kit | Every kit names a real code; order change is caught |
| A-S2 | part built | Ratings 1 to 5 in `p.avatar.arch`, checked on load (`engine/schema.js:1916`). No evidence, focus, or yes and no. Its page is switched off (`AV_ARCH_SHOWN=false`, `ui/avatarui.js:1722`) | Old ratings read back the same after the change |
| A-S3 | part built | Ratings, starting weights and tags moved onto the record (`avMove`, `ui/avatarui.js`; tested). The point's daily rule, with its done days, is still only under `atuned-avatar-side` | Set a rule, export, import: rule and days are there |
| A-S4 | part built | The record round trips. Left out: the release receipts (`source.profiles.receipts`) and open threads (`source.profiles.threads`), both on purpose, and the daily rule | Export, wipe, import: every receipt id a mark cites still resolves |
| A-S5 | part built | Built, and switched off on the server (`wrangler.toml:19`). When on, a pull does not carry challenge days or points: probe lost both and named nothing lost, and the older "on" beat the newer "paused" | The probe: nothing lost, or the pull is held and says why |
| A-S6 | part built | With two tabs open, only the spending meter is joined (`storeMergeMeters`, `engine/schema.js:673`). Probe: a challenge taken on and marked in one tab was wiped by a save in the other | The probe, both ways round |
| A-S7 | works | Server rows are read by account and there is a two account test (`atuned/server/test/api.test.mjs:181`). Practice, receipts and threads are held per profile | Two accounts, same quest id, separate rows |
| A-S8 | built, not proven | The gate is `srcModelConsent`, `engine/srcmodel.js:334`. I read it and did not run it. The research share takes only imprint, release and reading rows (server `index.js:35`) | Consent off: no quest or archetype words in the request |
| A-S9 | part built | CQ's own jobs check the save first (`ui/hub.js:234`, `510`; `tests/hub.js`). But marking a challenge day is an on and off switch. Probe: marking twice takes the day away | Say it twice: one day. Refuse the save: CQ says it did not save |
| B-E01 | works | One `p.avatar` on the record; the page builds from it. `ui/avatarui.js` 276, 311, 324. `tests/avatarwhole.js`, `tests/record.js` | Switch focus ten times, reload, and the main avatar is unchanged |
| B-E02 | conflict | The page is built but off: `AV_ARCH_SHOWN=false`, `ui/avatarui.js` 1722. Hidden on his 18 November word | A new person can open any of the twelve, with none locked |
| B-E03 | missing | No sub-avatar exists. The Letting go deck has 10 cue rows tagged "archetype" out of 921, and none says which one | Opening Warrior shows Warrior cards only, and creates no second record |
| B-E04 | part built | A 1 to 5 self rating on the record (`ui/avatarui.js` 1562) and a strength read (`engine/archexpr.js`). Neither is a history of growth | Same record gives the same state twice; no new number appears |
| B-E05 | works | Twelve answers seed the ranked top four, once, never over a hand pick. `funnel/quiz.html` 2956, `engine/archseed.js`. `tests/engine.js`, `tests/recordlink.js` | Keep the present tests |
| B-E06 | missing | CQ can say your first and second archetype (`ui/hub.js` 368). It asks nothing | Three answers move a tendency; a no leaves the record the same |
| B-E07 | built, not joined up | Rating and picks exist, on the hidden page | Choose, change, clear, reload |
| B-E08 | missing | No kit. The raw material is in section 2 | Every kit has all seven parts, each with a source and an approval |
| B-E09 | part built | Avatar tags order the release queue. Archetype does not feed it | Two people, same focus, different records, different order, each with a reason |
| B-E10 | part built | Points on the figure follow charge and clearing: `avFigPts`, `ui/avatarui.js` 984. Rings follow challenges, 2563. Torus and aura follow the reading. `tests/avatarwhole.js`, `tests/torusaura.js` | A confirmed change alters it; finishing a task alone does not |
| B-E11 | missing | Line icons and one hidden wheel. No figure per archetype | Side by side pictures at both widths |
| B-E12 | part built | Archetype to pattern pairs show both sides in Insight (`ui/insightui.js` 553). Challenges can pause and resume. No confirm step for change | Each answer writes its own state; a no is never asked again as if new |
| B-E13 | conflict | The hidden page calls the top three by strength "embodied": `avArchEmbodied`, `ui/avatarui.js` 611 | A new person with only a quiz has nothing marked embodied |
| B-E14 | missing | Nearest is the challenge tile: name, law, level track. `ui/rit9.js` 231. No quest exists in source | The "Stand in your truth" example draws with every field at both widths |
| B-E15 | part built | Taking on, pausing and resuming a challenge happen only on a press: `engine/achieve.js` 303 to 385. `tests/achievements.js`, `tests/engine.js`. Quests are not built | Offer, refuse, reload: nothing enrolled |
| B-E16 | conflict | Standing rule keeps explanations on hover and tap: `tests/nocaption.js` | `nocaption` passes and every label answers a tap and a key |
| B-E17 | part built | The avatar's right rail has a paged Summary (`ui/avatarui.js` 3003). The Summary tab is still live (`engine/core.js` 537) | A list of every Summary item, each found in Avatar |
| B-E18 | missing | The redirect table exists and is empty for Summary: `TABFOLD`, `engine/core.js` 642. At least nine callers still open it | Saved tab, link, voice and search all land in Avatar |
| B-E19 | part built | Both use the same reading. One daily rule still sits outside the record: `AV_KEY`, `ui/avatarui.js` 157 | Ask CQ and read the page: same names, same dates |
| B-E20 | works | Off the bar, code kept, controls on the avatar. `engine/core.js` 620. `tests/torusaura.js` | Present tests, unchanged |
| B-E21 | part built | Funnel, sign in and the landing on Story work: `tests/funnel.js`, `tests/landing.js`. The longer first run sheet is skipped: `ui/login.js` 441 to 473 | Walk from quiz to Story, new person, both widths |
| B-E22 | missing | Not in the live funnel. A switched off `?quiz=3` version is under way | The live path names SeaQ before the result |
| B-E23 | conflict | The three step card has Skip and Escape: `ui/firstrun.js`. The Ask card sheet no longer opens | A new person sees no skip; the developer switch still works |
| B-E24 | works | The quiz record comes in through the one checked door: `recordLinkBoot`, `ui/panels.js`. `tests/recordlink.js` | Present tests, plus: the talk skips answered items |
| B-E25 | built, not joined up | The record has the fields. The two editors have no caller: `avIdHTML` 3391, `avShedHTML` 3436 in `ui/avatarui.js`. Branch `setup-in-the-talk` (`e2b671380`) asks both | `tests/hubsetup.js` on the branch |
| B-E26 | built, not proven | Done for those two on the branch, with a test file. I did not run it. Law questions still use a slider | Same test, typed and spoken |
| B-E27 | part built | The ring exists, but reads memory that a reload clears: `avqWaiting` 3062, `avqRing` 3063 | Finish, reload: gone. Half finish, reload: back |
| B-E28 | part built | Questions keep answers in memory only, lines 145 to 156. The branch resumes the two identity questions | Skip one, answer one, leave one, reload: three different states |
| B-E29 | missing | The top one is stated with no reason given | No archetype sentence without a source the person can open |
| B-E30 | missing | Challenge rules are pinned at the moment of choice, `engine/achieve.js`. No kit to version | Edit a kit: a running plan does not change |
| B-E31 | part built | CQ opens pages by name. It gives no reason for a quest | Each offer names one fact and opens the right page |
| B-E32 | part built | True of parts of today's avatar page. New screens do not exist | Both widths, keys only, reduced motion, one place per number |
| C-C01 | built, not joined up | The live quiz is 59 fixed statements with no CQ in it. "SeaQ narrative read: planned, not implemented" `funnel/quiz.html:2919`. A CQ asked quiz of 42 items sits dark behind `?quiz=3` (`engine/data/quizcq.js`, `funnel/quiz.html:3154`) | Finish the quiz as a new person; every answer is on the one record in the app |
| C-C02 | missing | Not named to the visitor anywhere on the live quiz | Walk the funnel; the name appears before sign up |
| C-C03 | part built | CQ reads the first two lines of the day (`ui/hub.js:363`) and what changed (371). It does not walk the quiz result | Ask "take me through my results" after an imported quiz |
| C-C04 | built, not proven | Built on `setup-in-the-talk` `e2b671380` (`engine/hubsetup.js`, `ui/hubsetup.js`), a yes before each save. Not on trunk | Its own `tests/hubsetup.js`, then a new person on the site |
| C-C05 | part built | The red ring shows a waiting question (`ui/avatarui.js:3061-3077`). On the branch an answer not yet agreed to is lost on reload, and skipped is not told apart from unanswered | Reload mid setup; the same question returns, a skipped one does not |
| C-C06 | missing | No such question exists. "Finish the quiz" and "I want to work on my inner rebel" are not understood (ran) | Two close archetypes; CQ asks the question that separates them, and stops |
| C-C07 | works | Line check rule 1 (`engine/qcheck.js`); one staged question at a time (`HUB.armed`) | Existing exam and line gates |
| C-C08 | part built | CQ says "Your first archetype is X, and your second is Y" (`ui/sumtalk.js:86`, `ui/hub.js:368`). No evidence, no margin, stated as fact. See section 3 for a wrong answer it gives now | Tie, blank and clear cases each get the right sentence |
| C-C09 | missing | "I am not a warrior" and "change my archetype" are not understood (ran). Nothing stores a yes or no about an archetype | Say no to one; it is never proposed again until they reopen it |
| C-C10 | conflict | The page was hidden on his 18 November ruling (`AV_ARCH_SHOWN=false`, `ui/avatarui.js:1722`) | All twelve open on a blank record, by tap and by asking CQ |
| C-C11 | part built | CQ offers a release from their own words or their heaviest place and says which (`ui/hub.js:173-194`, 320) | Two people, two records, two different releases, each with a true reason |
| C-C12 | part built | One affirmation for one quality, kept on a yes (`ui/hub.js:479-511`). It refuses the person's own words | Say your own line, agree, find it in the record |
| C-C13 | part built | Trunk opens the ritual page. The setup branch asks practice, days and time, then "Add it?" | One yes makes one ritual; asked twice still one |
| C-C14 | part built | "Suggested:" plus the first three of a fixed list, the same for everyone (`ui/avatarui.js:4188`, called with an empty reading) | Two different records get different picks and different reasons |
| C-C15 | built, not joined up | The two avatar answers sit by seat and reach CQ's notes. A goal writer exists (`engine/practice.js:1065`) and nothing calls it | Say a quality, agree the link, see one goal |
| C-C16 | missing | No quest object, no recommend card. "Recommend a quest" and "give me a challenge" are not understood (ran). The rule "a reading never enrols anyone" already holds (`engine/achieve.js:309-311`) | Recommend, say no: record unchanged. Say yes: one enrolment, one receipt |
| C-C17 | conflict | CQ cannot touch a level today, which is right. But a level is counted from done days, 21, 42, 63 (`engine/practice.js:624`), not chosen | Ask CQ to change it: it opens the screen, writes nothing, comments on nothing |
| C-C18 | part built | It finds repeats and quotes one line of theirs, letter for letter (`engine/catch.js`, `engine/threads.js`). The reader misses about two thirds of what it should hear (`SNIFF.md`) | Every claim opens to the entries it stands on; no entries, no claim |
| C-C19 | conflict | Behind the hidden page, code calls the top three archetypes "embodied" by arithmetic (`ui/avatarui.js:611-616`). No place to store a person's own confirmation | Finish a quest: still not embodied until they say so |
| C-C20 | conflict | Every "no" today is global (`engine/srcmodel.js:543`, `ui/storyui.js:4989`) | A no in quest A leaves quest B and the main reading alone |
| C-C21 | missing | No plan version, so nothing to approve | Decline: plan and days identical. Accept: old days and receipts still there |
| C-C22 | part built | It can open any page (`ui/hub.js:377-386`) and gives a reason for a release and an avatar place. Challenge suggestions carry none. "Why did you suggest that", "how do you know that" and "show me where" are not understood (ran) | For every suggestion, ask why, then where; both answered from the record |
| C-C23 | works | Cards speak after the save returns (`ui/hub.js:228-244`, 505). A model reply that claims a job is replaced by "I have not changed anything." (`ui/storyui.js:5293`) | Make the save fail on each new action; CQ says it did not save |
| C-C24 | part built | You can talk over CQ on desktop Chrome with permission (`ui/talkover.js`). Phones and Safari cannot. Not tried by hand on a phone or Mac | Cut in during each question; the question is still there and nothing was saved |
| C-C25 | works | A second yes is ignored for 3 seconds (`ui/hub.js:637`). A second enrolment is refused by name, "it is on already" (ran) | Say yes twice, slowly and quickly; one row |
| C-C26 | part built | Past entries can be switched off in Settings and that no is honoured (`ui/storyui.js:3249-3256`). With no answer given, the default is yes for now. Declining the model stops it. There is no way to say it in talk, and a place the person never named is still sent as a guess (`ui/storyui.js:4992`) | Consent off, inspect the request: nothing earlier is in it |
| C-C27 | works | Notes, threads and staged jobs are held by person; a two person test exists (`tests/personbrief.js`) | Two people, one browser, no crossing |
| C-C28 | part built | CQ asks "Does that fit?" (`engine/sourceai.js:568`), but only after telling them the place, and C26's guess still leaves | A story with no place: no place in the request or the reply as fact |
| C-C29 | works | Filter on every brief (`engine/srcmodel.js:598-606`), rule in the server prompt | Run every new line through the filter |
| C-C30 | part built | Stories, catches and affirmations ask first. A "no" to a release still writes a thread quietly (`ui/hub.js:571-579`) | Name something, say no; the record is unchanged |
| C-C31 | built, not proven | One offer a day, seven days rest, dropped for good on a no (`engine/threads.js`). Tone has only met a stand in model | A person with a quest, a thread and a ritual gets one nudge |
