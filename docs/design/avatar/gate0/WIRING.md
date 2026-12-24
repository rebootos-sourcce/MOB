# WIRING. Every join, and whether it is made

24 December 2026. Read against `atuned_src/engine/quest.js`, `atuned_src/engine/data/quests.js`, `tests/quest.js` and `tests/questwire.js`. A test name is the gate and its group.

**No screen calls any of this yet, and no person's record changes.** The engine is ready and nothing presses it.

| State | Joins |
|---|---|
| Connected and proven | 26 |
| In the engine, no surface calls it yet | 16 |
| Not connected | 10 |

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

## In the engine, no surface calls it yet

| Join | Call, and the file that would call it |
|---|---|
| The quest screen in the Avatar page | `questToday(CURP)`, `questToday(CURP,{kind:'side'})`, `questEvidence(CURP,run)`. File: `atuned_src/ui/avatarui.js`, `renderAvatar` |
| The quest picker, with each level shown before it is picked | `questList('main')`, then `questAccept(CURP,run,{by:'person',level:n})`. File: `atuned_src/ui/avatarui.js` |
| The first write into a saved record | `questKeep(CURP,questOffer(...))`, and say saved only when it answers `saved:true`. File: `atuned_src/ui/avatarui.js` |
| Level, pause, resume, stop, finish buttons | `questSetLevel`, `questPause`, `questResume`, `questCancel`, `questComplete`, each through `questKeep`. File: `atuned_src/ui/avatarui.js` |
| The change CQ proposes, answered yes or no | `questAdapt(CURP,run,change,{by:'cq'})`, then `questAnswer(CURP,run,yes,{by:'person'})`. Files: `atuned_src/ui/hub.js` to propose, `atuned_src/ui/avatarui.js` to answer |
| The question "has it shown up in your life?" | `confirmEmbodiment(CURP,run,yes,{by:'person'})`. File: `atuned_src/ui/avatarui.js` |
| "That is not me" on a quest | `questCorrect(CURP,run,code,{by:'person'})`. File: `atuned_src/ui/avatarui.js` |
| CQ offering a quest | `questWhy(CURP,id,reading)` first, silent when empty, then `questOffer(CURP,id,{by:'cq'})`. File: `atuned_src/ui/hub.js` |
| CQ reading today's quest and why | `questToday(CURP)` and `questWhy(CURP,run,reading)`. File: `atuned_src/ui/storyui.js`, `srcPersonBriefNow`, with a new field in `srcPersonBrief` (`atuned_src/engine/srcmodel.js`) |
| A ritual day marked done, named into the quest | `questDid(CURP,run,{kind:'ritual',id:entry.t},{by:'rule'})`. File: `atuned_src/ui/ritual.js`, after `ritMarkOn` saves |
| A release, named into the quest | `questDid(CURP,run,{kind:'release',id:RUN.id},{by:'rule'})`. Files: `atuned_src/ui/release.js`, `relCoolDown`, and `atuned_src/ui/quickrelease.js`, after `rcptWrite` |
| A challenge day, named into the quest | `questDid(CURP,run,{kind:'challenge',id:id+'@'+day},{by:'rule'})`. File: `atuned_src/ui/ritcal.js`, `ritChalMark` |
| A side quest shown when something finishes | `questAppears(CURP,{on,id})`, then `questOffer`. Files: `atuned_src/ui/avatarui.js`, `atuned_src/ui/release.js` |
| The primary two shown to the person | `primaryTwo(CURP).two`. File: `atuned_src/ui/avatarui.js` |
| What holds an archetype back, shown | `archetypeHeldBy(CURP,name,readSeenOf(CURP))`. File: `atuned_src/ui/avatarui.js` |
| Starter kit of each archetype, shown | `archKit(name)`. File: `atuned_src/ui/avatarui.js` |

## Not connected

| Join | Why, and what it needs |
|---|---|
| Setup inside the app asking the twelve | Only the web quiz asks them. A person who starts in the app has no primary two until they rate themselves. Would call `archSeedApply(CURP,vals)` from `atuned_src/ui/onboard.js` |
| Summary's content inside the Avatar page | Not built. See `09-summary-migration.md`. Files: `atuned_src/ui/summary.js` into `atuned_src/ui/avatarui.js` |
| Two tabs joining one quest | The join is another builder's and has not landed. When it does, `practice.quests` needs a rule in `atuned_src/engine/join.js`: runs by id, steps by id. `questwire` W10 runs by itself once `recJoin` exists, and fails until the rule is there. Until then, the last tab to save wins. The rule, tried against that builder's draft: `quests:{kids:{runs:jnList({id:jnBy('id'), row:{kids:{steps:jnList({id:jnBy('id'), grow:true, sort:jnWhen('at')})}}})}}`, beside `chal` under `practice` |
| Two devices joining one quest | Same rule, through `ladderKeep` (`atuned_src/engine/ladder.js`). The switch for it is off |
| Release receipts travelling with an export | They sit outside the record. The day stands and is marked away |
| A quest told to the CQ server | Needs its consent line first. No quest word leaves the device |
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
- **An open tab from before `c3633f0e1` refuses a record that holds a quest.** Leave time between this and the first write.
- **A new kind of mark in `achieve` still locks out an older build.** Ship its reader first.
