> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# Part A: the record, the evidence trail, challenges, points and achievements

Yuki Brennan, 24 December 2026. Read only. No code was changed.

- App code read at MOB `origin/trunk`, commit `d17d22a10`. Server read at Reboot-OS `origin/main`, commit `369a3a47`.
- File and line numbers are inside `atuned_src/` unless they say otherwise.
- "Record" means the one saved file per person, held in their browser. "CQ" is the coherence score. "Receipt" means a small note written once when something is earned or finished, never removed.
- "Probe" means I ran the real engine in Node with a made up record and read the answer. The probe scripts sit beside this file (`probe.js`, `tabs2.js`, `p3.js`, `p4.js`).

## 0. What I could and could not check

- All nine commits the handshake names are on trunk (checked with git, one by one). Challenge pull requests 368 (merged as `94586691f`) and 372 (merged as `b201dc0fe`) are both on trunk. The two handshake pull requests, 417 and 420, are open and unmerged.
- Every document in the handshake's list was found on MOB trunk at its named path. None of them exists by name in Reboot-OS. The three CQ documents are only on their own branch.
- No quest build and no quest specification exists in either repository. The handshake searched MOB's commits and pull requests, found nothing, and asked us to search Reboot-OS before calling it absent. Reboot-OS has an owner ruling on quests from today. See conflict 1.
- "Built and tested" below means the code is there and a named test in the publishing run covers it. I did not run any browser test. I started the headless engine test on a full copy of trunk; it hit my seven minute limit on the busy machine before the end. It showed two failures before it stopped, both about the length of help text ("account id", "cq talk", "harmonic speakers"), not about this work. So I am not reporting a clean baseline.
- Not checked: the live site, a phone, or a real account.

## 1. The matrix

| Id | What he ruled, in plain words (tests it covers) | What exists today | State | What would change | Test that proves it | Risk | Confidence |
|---|---|---|---|---|---|---|---|
| E1 | One release is one event, however often it is retried (A06, first half) | `engine/capture.js:210` `rcptWrite` refuses a run id it already holds. `qrSettle`, `engine/schema.js:2499`, does the same for what a quick release spends | built and tested | Nothing | Hand the same run in twice; one receipt | Low | High |
| E2 | That one event links to the main avatar and to one or more archetypes, with no second award (2.4, A06) | A release receipt names places in the body and a story, never an archetype (`RCPT_KEYS`, `engine/capture.js`) | missing | Work the links out when reading, from one versioned table. Store only links the person confirmed | One release, two archetypes: one receipt, one point at most, both archetypes can show it | Medium | High |
| E3 | Progress joins releases, practice and real life behavior (2.4) | Whole reads releases, reframes and practice days (`engine/avatar.js:298`). Behavior is a separate read, `embodyRead`, `engine/ladder.js:315`. Nothing joins them per quality or per archetype | partial | One read over the existing stores. No new score | A record with only one of the three never reads as all three | Medium | High |
| E4 | Four different ideas stay apart: did it, it changed, becoming it, living it (section 4) | Practice outcomes must name evidence of effect (`prClaimErr`, `engine/practice.js:870`). Embodied needs an act and fresh release. "Becoming" has no evidence rule | partial | A read that answers the four states, each with its reasons | One fixture for each state, plus one with no evidence that reads unknown | Medium | Medium |
| E5 | No evidence reads as unknown, never zero (section 4) | `wholeOf` answers null and "unread"; pairs with no starting weight are left out (`engine/avatar.js:298`, `369`) | built and tested | Keep the same rule in every new read | Blank record shows a dash everywhere | Low | High |
| E6 | One evidence event shape, linked to patterns, qualities, archetypes and quests (section 4) | `p.practice.evidence` has id, source, time, confirmation, pattern and session. It has no archetype, quality or quest link (`engine/practice.js:355`). Finished work is also in release receipts, the hit log, ritual days, challenge days and points | partial | Keep the existing writers. Add one read that names each event by the id it already has. Do not add another list | Every event has one id and appears once in the joined read | Medium | High |
| E7 | An act that has nothing to do with a quality must not mark it as lived (A07) | "I did it" plus any fresh release at the same body point marks the point embodied. Probe: an act at the throat, then one line at an unrelated throat address, read as embodied | partial | For qualities and quests, tie the act, the release and the quality by id, not only by body point | The probe above must not mark a quality embodied | Medium | High |
| E8 | A finished quest is not the same as embodied; the person confirms (2.8, 2.9, A12) | Challenge completion and embodiment are separate already. But the embodied mark arrives by itself after a tap and a release; there is no final question | partial | Keep "finished" and "embodied" as two facts. Ask once, and keep the answer with its evidence | Finish a quest, say nothing: not embodied. Say no: still finished | Medium | High |
| C1 | Reuse the Challenge Engine and check which rule is live (2.7, section 5) | `CHAL_RULE=2`, `engine/practice.js:624`: 21, 42 and 63 kept days, not in a row | built and tested | Nothing | Read off the table | Low | High |
| C2 | Old challenge receipts survive (A15) | Old levels 4 and 5 still load, are read through their days, and keep the CQ they paid (`chalLevelKept`, `chalPaid`). Probe agrees | built and tested | Nothing. One known edge: a level 1 receipt from the old rule blocks writing a new one with the same key (`engine/achieve.js:225`) | The old fixtures, plus that edge | Low | High |
| C3 | The person accepts; nothing starts by itself (2.7, A08's engine half) | `achEnrol`, `engine/achieve.js:354`, is only called by a press (`chalEnrolSave`, `ui/cone.js:2544`) | built and tested | Same rule for quests | Showing an offer leaves the record unchanged | Low | High |
| C4 | Pause, resume, reload keep everything (A11) | On, paused and done are on the record; a paused challenge refuses a new day (`chalMarkRefusal`, `engine/achieve.js:386`) | built and tested | Reuse for quests | Pause, reload, resume: same days, same state | Low | High |
| C5 | The full life of a quest: offered, accepted, active, paused, completed, declined, cancelled (section 4) | Only on, paused, done. No declined or cancelled. Taking a finished one on again overwrites the old row, and its days carry on from the same list, so a second 21 day run cannot start at day 1 | partial | Give each run its own id. Keep past runs | Run the same quest twice: two rows, each with its own day 1 | Medium | High |
| C6 | Fixed quest descriptions are separate from a person's own run (section 4) | Challenges come from live tables (`engine/data/crosswalk.js`): 14 stations, 33 saboteurs, 9 fetters. None is an archetype. Probe: 0 of 12 archetypes can be taken on | missing | A versioned quest table, and a personal row that points at it | Change the table: a run under way still shows the version accepted | Medium | High |
| C7 | Hand written and CQ made quests share the same mechanics (2.7) | No quest maker. CQ can only read out challenges (`HUB_CHALS`, `engine/hubintent.js:174`) | missing | Both kinds go through one checked shape and one accept step | A made up quest and a written one pass the same boundary | High | High |
| C8 | A quest can adapt, only with a yes, and keeps its progress (2.8, A10) | The practice store does this: a plan suggested by the system lands as version 2 "proposed" while version 1 stays "accepted" (`protocol_revise`; probe agrees). No page uses it for a quest or a challenge | disconnected | Use it as the quest's plan store. Do not build a second one | Propose, decline: old plan runs. Propose, accept: old version and receipts still there | Medium | High |
| C9 | The person picks the level and can change it any time; CQ never changes or flags it (2.10, A09) | A level is not picked. It is counted from kept days, in order, and moves up by itself (`chalLevel`) | conflicting | A separate, picked setting with its own name. See conflict 2 | Pick 3 on day 1; pick 1 on day 5; days kept unchanged; CQ says nothing | High | High |
| C10 | See time, intensity and practices before picking a level (2.10, A09) | No such data for any challenge | missing | Three previews per quest in the quest table | Every level of every quest has all three, or the table is refused | Medium | High |
| C11 | A correction stays inside this quest unless the person says otherwise (2.11, A14) | Corrections exist for stories and apply to the whole body point (`EV_CORRECTION_SCOPE='seat'`, `engine/evidence.js:488`). Nothing is scoped to a quest | missing | A correction list on the quest run. Wider use needs a second yes | Correct a pattern in a quest: Imprints, the avatar and other quests do not move | Medium | High |
| P1 | One achievement engine (2.6) | `achievementsRead`, `engine/achieve.js:422`, one read for every challenge, mark and seal | built and tested | Nothing to replace. New kinds are added to its table | Every target appears once | Low | High |
| P2 | Achievements for one archetype and across several (2.6) | None. Probe: a quest receipt or an archetype challenge is refused by name | missing | New receipt kinds in the same engine | Earn one; it appears once, dated, with its evidence | Medium | High |
| P3 | An earned mark stays when the pattern returns; the live reading may change (2.6, A13) | Receipts only grow; levels and marks hold (`engine/achieve.js:178` and `449`) | built and tested | Same for new kinds | Earn, let the pattern return: mark stays, reading moves | Low | High |
| P4 | Several archetypes at once, with a sensible workload suggestion (2.6) | Several challenges can run. No load rule, no archetype on any of them | missing | A read that counts minutes already on the week. It advises, never blocks | Three quests running: CQ names the load, nothing is refused | Low | Medium |
| P5 | Points are kept apart from CQ, never paid twice (2.4, section 5) | One point each for a story day, a first release at a place, a ritual day and a challenge level (`engine/progress.js:49`). Receipts are keyed by the act | built and tested | Nothing until he rules that quests pay | Settle twice, pay once | Low | High |
| P6 | Quests bring no double award and no CQ change (section 4) | The challenge list pays by itself. Probe: 21 days on a made up quest id added 1 to CQ, 1 point, and moved Whole to 21 percent, with no code asking for it | conflicting | Quests must not be written into the challenge list as their own rows. A quest linked to a challenge reads that challenge's days | One day serving a quest and a challenge pays exactly what the challenge alone pays | High | High |
| S1 | Fixed archetype definitions with stable ids and versions (section 4) | Twelve names and stable codes AR01 to AR12 (`engine/data/canon.js:513`, `engine/data/codes.js:318`). No version and no starter kit | partial | Add starter kit data keyed by the code. Do not rename or reorder | Every kit names a real code; order change is caught | Low | High |
| S2 | A person's own relationship to each archetype (section 4) | Ratings 1 to 5 in `p.avatar.arch`, checked on load (`engine/schema.js:1916`). No evidence, focus, or yes and no. Its page is switched off (`AV_ARCH_SHOWN=false`, `ui/avatarui.js:1722`) | partial | Add beside the ratings. Leave the ratings meaning what they mean | Old ratings read back the same after the change | Medium | High |
| S3 | Avatar data is on the record, not left in the browser (section 5, A17) | Ratings, starting weights and tags moved onto the record (`avMove`, `ui/avatarui.js`; tested). The point's daily rule, with its done days, is still only under `atuned-avatar-side` | partial | Move the rule to a ritual on the record, once, the way the others moved | Set a rule, export, import: rule and days are there | Medium | High |
| S4 | Export and import keep identity, evidence and quests (A17) | The record round trips. Left out: the release receipts (`source.profiles.receipts`) and open threads (`source.profiles.threads`), both on purpose, and the daily rule | partial | Carry release receipts with the export, joined by run id. Threads stay out, by his rule | Export, wipe, import: every receipt id a mark cites still resolves | Medium | High |
| S5 | Copying between devices keeps everything (A17) | Built, and switched off on the server (`wrangler.toml:19`). When on, a pull does not carry challenge days or points: probe lost both and named nothing lost, and the older "on" beat the newer "paused" | partial | Join challenge days and points by id; newest state wins for a run | The probe: nothing lost, or the pull is held and says why | High | High |
| S6 | Nothing is lost or repeated across retries and open tabs (section 4) | With two tabs open, only the spending meter is joined (`storeMergeMeters`, `engine/schema.js:673`). Probe: a challenge taken on and marked in one tab was wiped by a save in the other | partial | Join receipts, points, challenge days and quests the same way | The probe, both ways round | High | High |
| S7 | One person cannot see another's evidence (A18) | Server rows are read by account and there is a two account test (`atuned/server/test/api.test.mjs:181`). Practice, receipts and threads are held per profile | built and tested | Nothing. Keep quests inside the record so this stays true | Two accounts, same quest id, separate rows | Low | High |
| S8 | With consent off, nothing personal goes to the voice model (A18) | The gate is `srcModelConsent`, `engine/srcmodel.js:334`. I read it and did not run it. The research share takes only imprint, release and reading rows (server `index.js:35`) | built not verified | Quests and archetype readings go through the same gate, as short facts, not free text | Consent off: no quest or archetype words in the request | High | Medium |
| S9 | CQ never says saved without a real save; repeats are safe (A19) | CQ's own jobs check the save first (`ui/hub.js:234`, `510`; `tests/hub.js`). But marking a challenge day is an on and off switch. Probe: marking twice takes the day away | partial | A "make it done" writer for voice, separate from the page's switch | Say it twice: one day. Refuse the save: CQ says it did not save | Medium | High |

## 2. Conflicts, both sides quoted

**1. When does a quest appear? Two owner directions, both dated today.**
- Handshake, 2.7: "CQ may recommend a personalized journey (e.g. 21-day Inner Victim / Negotiator); user chooses whether to accept."
- Owner, typed today, in Reboot-OS `atuned/docs/SOURCE_AI_PARALLEL_SIGNAL.md`, message 023: "I would make the quest server part of the ritual server. Quests come up when certain achievements are met. I think the quests need to be thought through a little bit more."
- The design thread is drawing a quests proposal from the second one now, with quests as a second row on the Ritual page. The handshake was written without that message. Without one agreed answer, two teams would build two things.

**2. What is a level?**
- Live rule, ruling 248, 18 December, quoted in `engine/practice.js:607`: "3 levels per station (not 5), each level 21 days. Small incremental changes."
- Handshake, 2.10: "Quest levels are entirely user-directed: CQ must not change or flag level changes. Person can change level at any time on quest screen; preview time, intensity and practices before selection."
- Does "Level 2 ... Day 7 of 21" fit? As a picture, yes, exactly: at 28 kept days the live engine answers level 2, 7 of 21. As a meaning, no. Today that person has already done 28 days and nobody picked level 2. In the handshake they picked level 2 and are on their seventh day. The words match and the ideas do not, so this would ship looking right and be wrong.
- Related: the live practice store may propose "reduce_difficulty" after missed days (`PR_MISS_PROPOSE`, `engine/practice.js:143`), and the older avatar handshake's own default prompts for "a level waiting". Both would break "CQ must not change or flag level changes" if wired to a quest.

**3. A quest stored as a challenge pays by itself.**
- Handshake, section 4: "Extend existing challenge writer and receipt rules, do not create duplicate challenge rows or points" and "no formula changes or duplicate awards".
- Code, `engine/practice.js:709`: `chalPoints` adds up every row in the challenge list, whatever its name, and CQ reads that sum.
- So the simplest way to extend the writer breaks the second rule.

**4. Five levels or three.** `DECISIONS.md`, 3 December: "So there'll be 5 levels to every challenge." Avatar handshake, ruling 8, 19 December: "five levels each". Ruling 248 says three, and three is what runs. `DECISIONS.md` has no entry for ruling 248 at all; it lives in code comments and `docs/design/BUILD_STATUS.md`. Three is the live rule. The five arc drawings are out of date.

**5. All twelve open from the start, or opened by coherence.** Handshake, 2.1: "All twelve archetypes available from the beginning." The engine to be reused shuts a Compass challenge until CQ reaches its number; the lowest is 42 and the highest 99. Archetype quests must not inherit that gate.

**6. Pattern quests bring back a kind of challenge that was retired.** The handshake's example is The Negotiator, a saboteur. The page's rule (`DESIGN-flow-tools.md`, FT31): "The three challenges are the Compass's three laws in their own flat colours, not saboteurs (`ritChallengeSab` is kept, retired)." A record holding a Negotiator challenge now sees it as "Past challenge" with a Stop that removes its days and the CQ they gave (`ui/rit9.js:216`). That is the opposite of "preserved progress". My pick: a quest names the pattern as its subject and does not revive that challenge row.

**7. Avatar data outside the record.** `docs/design/TDD_INVENTORY_AND_GAPS.md` and the handshake call this open. The code moved most of it on 3 October. Answer to the question asked: `atuned-avatar-side` is not a screen preference. It is an old copy of data already moved, plus one piece of durable personal data still living only there: the daily rule and its done days.

**8. Points.** The points document v3 pays 5, 2, 5. The live table pays 1 for each of four acts and says it replaces v3. The live table stands.

**9. "Record lives in the browser", against two ledgers beside it.** Release receipts were kept out of the record on purpose, because one tab can overwrite another (`engine/capture.js`, header). So "one evidence trail" cannot be finished until S6 is fixed.

## 3. Proposed record change, outline only

Nothing here is approved.

**What is stored and what is worked out**

| Thing | Where | Stored or worked out |
|---|---|---|
| Quest descriptions, three previews each, starter kits | A table in the app, versioned | Not on the record |
| A person's quest run | New field `quests`: a version and a list of runs | Stored |
| The accepted plan and its earlier versions | `practice.protocols`, which exists | Stored there, pointed at by id and version |
| The person's intention | `practice.goals`, which exists | Stored there |
| Days kept, day 7 of 21, progress | Ritual days and challenge days since the run began | Worked out, never stored twice |
| Links from a release to archetypes | A versioned table | Worked out |
| Links the person confirmed or refused | New field on the avatar, beside the ratings, keyed AR01 to AR12 | Stored |
| Quest and archetype achievements | New receipt kinds in the existing achievements list | Stored once |

One run holds: its own id, the quest id and version, who wrote it (hand or CQ), the picked setting, archetype codes, pattern ids, goal id, plan id and version, state, dates of each change, corrections for this run only, and the person's answer about embodiment. No story text, no name, no account id.

**What the boundary refuses, by name:** an unknown quest or version, a setting that quest does not have, an archetype that is not one of the twelve codes, a state it does not know, two runs with one id, a run pointing at a goal or plan that is not there, any score or total, and any account, email, key or payment field.

**How an old profile migrates.** It does not have to change. No `quests` field means no quests. It is not added until the first accept. The 1 to 5 ratings stay as they are and are never read as levels. Challenge days, receipts and CQ do not move. The version number stays at 2; if a bump is ever wanted, that is the owner's call.

**How it rolls back. This is the trap.** I tested what today's build does with fields it does not know:
- An unknown top level field, or an unknown field on the avatar, is dropped without a word. The next save writes the record without it. Every quest would be gone.
- An unknown field on a challenge that was taken on, an unknown quest receipt, or an unknown list inside practice refuses the whole record. The bytes are kept, but the person would open the app and not find their record.

So it goes in two steps. First publish a build that can read, check, keep and join the new fields, and writes none of them. Let it settle. Only then publish the build that writes. Rolling back the second step lands on the first, and nothing is lost. The new achievement kinds must follow the same two steps, because they are the ones that lock a record out. An old tab left open has the same problem, and the same two steps plus S6 cover it.

**Is a server needed? No.** The browser record is enough. A quest is data and rules. His phrase "part of the ritual server" can be met as part of the Ritual system, since rituals have no server either. The existing account copy would carry quests inside the record once it is switched on and S5 is fixed. The CQ made quests need only the talk route that already exists. A server piece is needed only for reminders by push, or for changing quest text without publishing the app.

## 4. Sizes, and what fits before 4 January

| Piece | Size | Before 4 January? |
|---|---|---|
| Write ruling 248 into `DECISIONS.md`; mark five levels and five arcs as replaced | Small | Yes. Words only |
| Tell the design thread about this handshake so quests have one design | Small | Yes. Do this first |
| S6, two open tabs: join challenge days, receipts and points | Medium | Yes, as part of the fix already on the 18 alpha must fixes ("two tabs open losing a saved story"). One person, one change to the save path |
| S9, a "make it done" writer | Small | Wait. Nothing speaks to it yet |
| S3, move the daily rule | Small to medium | Wait |
| Step one, read and keep the new fields | Small to medium | Wait. It needs his answers first |
| S5, joining between devices | Medium | Wait. The server switch is off, so no tester can hit it. It must be done before the switch goes on |
| S4, receipts in the export | Medium | Wait |
| E2, E6, E7, one joined evidence read with archetype links | Large | Wait |
| Quest runs, picked setting, adaptation, corrections | Large | Wait |
| Archetype achievements | Medium | Wait, after the joined read |
| Twelve starter kits and quest text | Large, mostly writing and his approval | Wait |

Order after the alpha opens: two tabs, then step one, then the joined evidence read, then quest runs, then achievements, then CQ made quests last.

The reason to hold: 42 of 148 alpha items are done, the night test run is red, and 18 must fixes stand at zero (`WHATS-RUNNING.md`, 24 December). A new kind of saved data in that window puts testers' records at risk for a page they would not miss.

## 5. Questions only the owner can answer

Ask them one at a time, in this order. That is his standing instruction.

**1. On a quest, is "Level 2" something you earn by days, or how hard you choose to go?**
- a. You choose how hard, any time. Costs: the 21 day steps on challenges need another word, such as "round", because one word cannot mean two things. Three previews written per quest. This is what the handshake says, and it is my pick.
- b. You earn it: 21 kept days a level, as challenges work now. Costs almost nothing to build. You lose picking and changing it.
- c. Both, with two names on the screen. Costs the most to read and to build.

**2. When does a quest show up: when you earn something, or when CQ thinks it fits?** You said both today.
- a. When you earn a mark. Simple and predictable. A new person sees none for a while.
- b. When CQ sees a pattern. Personal from day one. Needs the joined evidence read first, so it comes later.
- c. A few are open from the start, marks open more, and CQ may point at any open one. My pick. It costs one extra rule and keeps both of your sentences true.

**3. Should keeping a quest move CQ or give points?**
- a. No new pay. If a quest day is also a challenge day, the challenge pays as it does now. Safest, and it fits "no duplicate points". My pick.
- b. Each finished quest gives one point and leaves CQ alone. Small cost, one new line in the points table.
- c. It pays like a challenge, one CQ and one point for each 21 days. Costs trust in the number: ten quests could lift CQ by ten without a law changing.

## 6. Count of states

34 requirements: built and tested 10, built not verified 1, partial 13, disconnected 1, missing 7, conflicting 2.
