> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# 01. Executive reconciliation

24 December 2026. Three passes: three reviews against the code, three second opinions, and this one, which picks between them.

**Words.** The *record* is the one saved file each person has, in their browser. *CQ* is the coherence score, and *SeaQ* is who talks to you. An *archetype* is one of twelve characters. A *saboteur* is a habit that works against you. A *receipt* is a note written once when something is earned. The *practice store* is the part of the record that already holds an intention, a plan with versions, scheduled days and evidence (`atuned_src/engine/practice.js`).

## Gate 0 outcome

He gave the go-ahead on 24 December: build the logic and the system now, content later. His words are in `14-risks-and-owner-decisions.md`.

## The verdict

- The centre is sound: one person, one record, one avatar, and finishing something kept apart from living it.
- Most of the parts exist. What is missing is starter kits, a quest a person can see, a place to store a yes or no about an archetype, and archetype art.
- The weakest part is under it. Today a second open tab can wipe a story and both tabs say saved. This was reproduced.
- No new server and no second achievement engine is needed. One new engine file is.
- Nothing a person sees from the new design belongs in the alpha on 4 January. The logic is built before then, headless.

## How much exists

97 rows from pass one: 19 built and tested, 4 built and not verified, 38 partial, 5 disconnected, 21 missing, 10 conflicting. Pass two reads the 19 as 16 separate things, and the 10 as 7. Every row is in `02-requirement-matrix.md`.

## What his answers settled today

He answered all five questions on 24 December while this was being written. His exact words are in `14-risks-and-owner-decisions.md`.

- **What a level is:** both. The team reads that as two things with two names.
- **When a quest appears:** a side quest materialises when a person completes something, and asks if they wish to take it. The team reads that as one of two ways in, with CQ's offer as the other.
- **The twelve:** no progress meter on each. The questionnaire identifies a primary two, and the work is to sharpen those two.
- **His example quest:** the Rebel is about non-discipline. The team reads that as the Negotiator standing.
- **What holds an archetype back:** the whole stack beneath it, from fetter to super complex. The engine already works most of that link out.
- **Skip on the first run:** it stays.

## Where the handshake and the app disagreed, and where each stands

| # | Conflict | Outcome |
|---|---|---|
| 1 | Level chosen, or earned by kept days | Answered: both |
| 2 | Quest offered by CQ, or opened by an achievement | Answered: a completion opens a side quest. CQ's offer also stands, as the team's reading |
| 3 | All twelve open, against his 18 November word to hide the page | Answered: all twelve stay present, no meters, primary two sharpened. On a new, simpler page |
| 4 | "Embodied" by the person's word, against a hidden page that works it out | The handshake wins. The word leaves the hidden page before it is ever shown |
| 5 | A correction stays in its quest, against a no that counts everywhere | Both. Inside a quest it stays there. In open talk it counts everywhere, as now |
| 6 | Labels with a short explanation, against his 27 November ruling on captions | Both. The label shows, its meaning opens on a tap, hover or key |
| 7 | No Skip on the first run, against a Skip button on the welcome card | Answered: Skip stays. The handshake's line is overridden, 24 December |
| 8 | Extend the challenge engine, against what that engine can hold | Team change. Quests sit on the practice store. He has not ruled on it, and the logic build rests on it |

## Where the reviews disagreed, and the pick

| # | One side | The other | Pick and reason |
|---|---|---|---|
| 1 | Pass one and the technical seat: a new `quests` part on the record | Innovation: no new list needed to start | **Both halves.** His own example ran on the practice store with nothing added (reproduced), so the intention, plan and days live there. Four facts have no home there: chosen level, archetype, saboteur and a correction that stays inside. They go in one small new part at the top of the record, because an unknown list inside the practice store locks an older app out of the whole record |
| 2 | Pass one record seat: build the joined evidence reader before quests | CQ, technical and innovation seats: one hand written quest first | **One quest first.** It needs no pattern finding, and it shows what the reader is for |
| 3 | The plan: three starter kits, then quests | Innovation and QA: one thin quest, then kits | **One quest first.** Writing 24 pieces before anyone has walked one quest is the expensive way to learn |
| 4 | Pass one: refuse an unknown quest by name | Technical: keep it and show it as past | **Keep it.** Refusing would stop a person's whole record opening |
| 5 | Pass one: a state for each of the twelve, in plain words | Creative and behaviour: no state at all | **No state.** His answer rules out meters. The team adds one line on the archetype you open: what is covering it |
| 6 | Pass one: blank answers name Warrior | QA: blanks cannot leave today's quiz, ties can | **QA.** Both give Warrior in the engine (reproduced). The tie is the case a real person meets |
| 7 | Pass one: a quest paying the score is a conflict today | QA: nothing writes such a row now | **A trap, not a live fault.** It becomes a test before quests are built |
| 8 | CQ seat: level 2 starts at day 42 | Record seat and technical: day 42 finishes it | **Technical.** Read off the engine: 28 days is level 2, day 7 of 21 |
| 9 | Words for the 21 earned days: stage or steps | Creative: round | **Milestone**, set with the owner's level answer. Flagged for his correction |
| 10 | Say "you rated it 9 out of 10" | Narrative: hand back the sentence they agreed to | **The sentence.** The number line fails the project's own word check |
| 11 | Ask once if it showed up in life | Behaviour: at the end, and two weeks later | **Twice.** "Not yet" is an honest first answer |
| 12 | Lights with percents can stay | Art and behaviour: a column of percents is a school report | **Lights stay, the number opens on a tap** |
| 13 | Narrative: SeaQ offers an archetype in the talk | Behaviour: nothing offered in the first talk | **Second visit**, or at once if the person asks |
| 14 | QA: a week or more between the reader and writer builds | Technical: two weeks | **Two.** Old tabs stay open and nothing counts them |
| 15 | Guessed body place is a small, one line fix | Technical: five places and part of a new file | **Medium, about two hours** |
| 16 | Creative: his example should name People Pleaser | The handshake: the Negotiator | **The Negotiator.** The review's guess that he meant People Pleaser instead is withdrawn. The Rebel may carry both, which is likely and not confirmed |

## What changed while this was being written

- The four Quick Release tests that QA found crashing were mended on trunk by `47f4d1cdd`. All four were run again at `63fa29203`: 89, 220, 56 and 24 passed, 0 failed.
- One new finding. The two tabs fault also wipes the practice store, where quests would live. Reproduced with `evidence/practice-store-two-tabs.js`. No review had listed it, so the two tabs fix must cover it.
- QA wrote that the daytime publish names two test files. It also runs CQ's exam. It still does not run the Quick Release tests or the engine tests.

## Not verified

Live site, a phone, a real account, any browser test, the server's tests, and a whole night run on one commit.
