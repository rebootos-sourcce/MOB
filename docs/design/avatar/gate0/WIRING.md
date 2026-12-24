# WIRING. Every join, and whether it is made

24 December 2026. Read against `atuned_src/engine/quest.js`, `atuned_src/engine/data/quests.js`, `tests/quest.js` and `tests/questwire.js`. A test name is the gate and its group.

**It is on the Avatar page.** `atuned_src/ui/questui.js` draws it and presses it, and `tests/questpage.js` reads the far side of every press in a real browser: the browser's own store, the notes CQ is handed, the rail after the quiz's link lands.

| State | Joins |
|---|---|
| Connected and proven | 43 |
| In the engine, no surface calls it yet | 0 |
| Not connected | 9 |

## The sample text switch

`QUEST_PLACEHOLDER_ON` in `atuned_src/engine/data/quests.js` is **on**, by the owner's word of 24 December: asked "Should the placeholder quest text show on the live site so you can check the wiring there?" he typed "Yes." Every reader asks it, and every sample says sample in its own words. **It must be off before the alpha opens on 4 January, unless real rows have replaced the samples.** `tests/quest.js` SAMPLES holds both ways.

## Connected and proven

| Join | Test |
|---|---|
| Quiz answers to the primary two | `questwire` W1. The quiz (`funnel/quiz.html`) writes the twelve answers with `archSeedApply`; `primaryTwo` reads them back off the disk |
| One to five ratings on the Avatar page to the primary two | `quest` PRIMARY TWO. Read only when there was no quiz, never mixed, never read as a level |
| Story to fetters, saboteurs, complexes and up, to the archetype they hold back | `questwire` W2, `quest` HELD BY. `archetypeHeldBy` |
| Quest definition to its own rules | `quest` DEFINITIONS. `questDefWhy` |
| Offer, yes, level, to the saved record | `questwire` W3, `quest` A08, A09, A19 |
| Quest to its goal and plan in the practice store | `questwire` W3. One goal, one behavior, one plan with versions |
| Quest plan to the trace graph | `questwire` W3. Nothing refused |
| Quest to its reason, from answers and stack | `questwire` W3, `quest` WHY. `questWhy`, empty when the record holds nothing |
| Ritual day to the quest | `questwire` W4. Named, not copied |
| Release receipt to the quest, its archetypes, its patterns | `questwire` W4, `quest` A06 |
| Challenge day to the quest | `quest` A15 refuses a day from before the quest; `quest` CHALLENGE counts one from inside it, once |
| Practice event and evidence to the quest | `quest` OTHER RECORDS |
| Quest to points | `questwire` W3, W4. No change, one credit for one act |
| Quest to CQ and DQ | `questwire` W3, `quest` NO PAY. No change |
| Quest to the Whole and the streak | `questwire` W4. Rise with the practice, not with the quest |
| Quest to achievements and their seven seats | `questwire` W5, `quest` A13. Marks stay as they were |
| Quest to the milestone rule, 21, 42 and 63 kept days | `questwire` W6, `quest` A15. Untouched |
| Main quest finished to a side quest appearing | `questwire` W7. `questAppears` |
| Release to a side quest appearing | `quest` SIDE |
| Pause, resume, finish, stop | `questwire` W6, `quest` A11, A12 |
| Finished to lived, only by the person | `questwire` W8, `quest` A12 |
| A correction inside one quest | `quest` A14 |
| Export and import | `questwire` W9, `quest` A17 |
| A later build's quest fields, kept by this one | `quest` KEEP |
| Threads beside a quest | `questwire` W5. Both kept, neither reads the other |
| Sample text to its one switch | `quest` SAMPLES |
| The quest in the Avatar page, main and side | `questpage` 2. The Quest button on the figure opens it. `questRead`, `questHTML` |
| The picker, with each level shown before it is picked | `questpage` 1. `questList`, `questLevels`. Nothing written until a yes |
| The first write into a saved record | `questpage` 2 and 6. `questKeep`, and saved is said only after it lands. A refused save puts the record back |
| Level, pause, resume, stop, finish buttons | `questpage` 2. Finish shows once the kept days are there; `questwire` W6 holds the finish itself |
| The change CQ proposes, and the person's yes | `questpage` 5. `questAgree`: "add ten slow breaths to my quest". CQ is the author, the person is the yes, one save |
| "Did it land?" | `questpage` 2. `confirmEmbodiment`. Asked once a day is kept, and only their press answers |
| "Not me" on a quest | `questpage` 2. `questCorrect`, under Why this one |
| CQ offering a quest | `questpage` 5. "give me a quest", or the reply model naming `choose-a-quest`: CQ asks, a yes opens the quest page, and the person takes it there. CQ writes no offer by itself |
| CQ reading today's quest and why | `questpage` 5. `srcPersonBrief` asks the quest's own card (`questBrief`): the name and the day. A paused quest is no line. Why is said only from `questWhy` |
| A quest told to the CQ server | `questpage` 5. It rides in the notes that already go with a turn, under the same consent, and `funnel/privacy.html` names it. No story text and no level |
| A ritual day marked done, named into the quest | `questpage` 3. `questNamed` from `ritLog` and `ritRelDone` |
| A release, named into the quest | `questpage` 3. `questNamed` from `relCoolDown`, run for real. `ui/quickrelease.js` makes the same call after `rcptWrite`, and no gate runs that one to its end yet |
| A challenge day, named into the quest | `questpage` 3. `questNamed` from `ritChalMark` |
| A side quest shown when something finishes | `questpage` 4. `questDue`. Asked once, on no record until answered, a no is kept, never while the door to help is open |
| The primary two shown to the person | `questpage` 7. From a real quiz link to the rail. A tie or no answers names nobody |
| What holds an archetype back, shown | `questpage` 7. `archetypeHeldBy`, under a press on the archetype; `quest` HELD BY holds what it says |
| Starter kit of each archetype, shown | `questpage` 7. `archKit`, under the same press |

## Not connected

| Join | Why, and what it needs |
|---|---|
| Setup inside the app asking the twelve | Only the web quiz asks them. A person who starts in the app has no primary two until they rate themselves. The Avatar page says so and names nobody. Would call `archSeedApply(CURP,vals)` from `atuned_src/ui/onboard.js` |
| Summary's content inside the Avatar page | Not built. See `09-summary-migration.md`. Files: `atuned_src/ui/summary.js` into `atuned_src/ui/avatarui.js` |
| Two tabs joining one quest | The join is another builder's and has not landed. When it does, `practice.quests` needs a rule in `atuned_src/engine/join.js`: runs by id, steps by id. `questwire` W10 runs by itself once `recJoin` exists, and fails until the rule is there. Until then, the last tab to save wins. The rule, tried against that builder's draft: `quests:{kids:{runs:jnList({id:jnBy('id'), row:{kids:{steps:jnList({id:jnBy('id'), grow:true, sort:jnWhen('at')})}}})}}`, beside `chal` under `practice` |
| Two devices joining one quest | Same rule, through `ladderKeep` (`atuned_src/engine/ladder.js`). The switch for it is off |
| Release receipts travelling with an export | They sit outside the record. The day stands and is marked away |
| What a side quest gives | Not decided. No field for it, and a row that carries one is refused |
| An archetype mark in achievements | No receipt kind for it. A build older than it would refuse the record, so the reader ships first |
| The avatar's art changing with a quest | Not designed |
| Real quest text and real starter kits | All sample rows. Every one says so |

## For the next builder

- **Save through `questKeep`.** The writers only answer what the next record would be. Say saved when it answers `saved:true` and never before.
- **Always say who.** `by` is `person`, `cq` or `rule`. A press is `person`. Pass `cmd`, one id for each press, so a press sent twice counts once.
- **Write the act first, then name it.** `questDid` refuses a record that is not there.
- **Never write a quest as a challenge row.** The challenge list pays points and moves CQ by itself.
- **Give no reason when `questWhy` is empty.**
- **A tie names nobody.** `primaryTwo` can answer two, one or none, and a screen has to read well with each.
- **A side quest appears once.** Turned down, it does not come back. The team's pick, for his correction.
- **An open tab from before `c3633f0e1` refuses a record that holds a quest.** The first write is live now, so a tab left open since then has to be reloaded.
- **A new kind of mark in `achieve` still locks out an older build.** Ship its reader first.
