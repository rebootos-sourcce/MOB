> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# 03. Subsystem inventory

Paths are under `atuned_src/` unless they say otherwise. "Reproduced" means a script showed it. "Read" means read from code only.

| Subsystem | Where | What it does today | Checked how | Verdict |
|---|---|---|---|---|
| The record and its check | `engine/schema.js` (`validateProfile`, `saveProfile`, `pPersist`) | One file per person. Drops top level and avatar fields it does not know, without a word | Reproduced | Reuse, add the keep rule |
| Two tab join | `engine/schema.js` (`storeMergeMeters`) | Joins the release meter only | Reproduced | Extend to everything a person can lose |
| Device join | `engine/ladder.js` (`ladderKeep`), `engine/achieve.js` (`achMerge`) | Switched off on the server. Loses challenge days and points | Loss reproduced, pause order read | Same join as the tabs |
| Release and receipts | `engine/capture.js`, `engine/schema.js` (`qrSettle`) | One release is one entry, kept beside the record | QA's tests ran green | Reuse. Carry receipts with an export |
| Practice store | `engine/practice.js` (`practiceDo`) | Intentions, plans with versions, scheduled days, evidence. No page uses the intentions or plans | A whole quest run on it, reproduced | Reuse as the base for quests |
| Challenges | `engine/practice.js` (`CHAL_RULES`), `engine/achieve.js` | 21, 42 and 63 kept days. On, paused, done | QA's engine tests ran, green here | Keep as they are. Not the base for quests |
| Achievements | `engine/achieve.js` (`achievementsRead`) | One engine, dated marks that stay | Read | Reuse, add two kinds last |
| Points | `engine/progress.js` (`PG_RATES`) | One point for each of four acts | Read | Leave alone |
| Whole | `engine/avatar.js` (`wholeOf`) | Counts releases, reframes and practice days | Read | Leave alone |
| Embodied reading | `engine/ladder.js` (`embodyRead`) | An act plus any fresh release at the same body point | Reproduced in pass one | Tighten for quests |
| Archetype codes | `engine/data/canon.js`, `engine/data/codes.js` | Twelve names, AR01 to AR12 | Read | Reuse |
| Archetype pick from the quiz | `engine/archseed.js`, `funnel/quiz.html` | Picks four in order. A tie keeps list order | Reproduced | Fix, then use its first two as the primary two |
| Saboteur for each archetype | `engine/data/canon.js` (`ARCH18`), `engine/data/canonrec.js` | One saboteur each in the first, two each in the second, and they do not match | Read | Use in the stack draft, `06` |
| The stack, fetter to character | `engine/compute.js`, `engine/trace.js` | Works it out from the bottom, for the first and second archetype | Read | Reuse. No second map |
| Archetype page | `ui/avatarui.js` (`AV_ARCH_SHOWN`) | Built and hidden | Read | Replace with a simpler page |
| Avatar figure | `ui/avatarui.js` (`avFigPts`), `ui/avstagefx.js` | Seven points shrink as weight leaves | Read, one sum run | Reuse for "then and now" |
| CQ's jobs | `ui/hub.js`, `engine/hubintent.js`, `engine/srcmodel.js` | Speaks after a save returns. Does not understand "recommend a quest" | Read, a few asks run | Add cards |
| Threads | `engine/threads.js` | One offer a day, a no is kept | QA's tests ran green | Reuse the daily limit for quests |
| Setup by talk | Branch `setup-in-the-talk`, `e2b671380` | Asks who you are becoming and releasing | Read. On one machine only | Push, then merge |
| Summary | `ui/sumtalk.js`, `engine/core.js` (`TABFOLD`) | Page is live. CQ reads archetypes from its files | Read | Move the page, keep the files |
| Server | `atuned/server/` in Reboot-OS | Accounts, talk, record copy switched off | Read | Nothing new for quests. One row is capped at 200,000 characters |

**Quest build or quest specification:** none found in either repository. The quest text found in Reboot-OS is the owner's message 023 in `atuned/docs/SOURCE_AI_PARALLEL_SIGNAL.md`. The design thread is drawing a quests proposal from it.
