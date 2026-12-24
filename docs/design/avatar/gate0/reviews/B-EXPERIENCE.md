> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# What a person sees and does: review of the Avatar, CQ and quest handshake

Game director's part. Read on origin/trunk `d17d22a10`, 24 December 2026. Nothing in the repo was changed.

**How far to trust this.** I read source, tests and documents. I ran no test, build or browser. "Built and tested" means the code is on trunk and a test file covers it. It does not mean I watched that test pass. The board's last night run read 2,574 passed and 76 failed.

**Paths.** `ui/` and `engine/` mean `atuned_src/ui/` and `atuned_src/engine/`. "HS 2.1" means section 2.1 of the handshake.

## The short answer

- The spine is already here: one avatar, one record, the quiz feeding it, challenges a person opts into, and a paged Summary beside the avatar.
- Three things are not here at all: starter kits, the quest screen, and art for each archetype.
- The archetype page was built, then hidden on his word because he could not tell what it was for. Switching the same page back on would bring that problem back.
- Little of this is ready before 4 January. The best candidate is the avatar setup in the talk, which is already written on a branch.

## 1. The matrix

| Id | What he ruled, in plain words | What exists today | State | What would change | Test that would prove it | Risk | Confidence |
|---|---|---|---|---|---|---|---|
| E01 | One main avatar for life, never reset (HS 2.1) | One `p.avatar` on the record; the page builds from it. `ui/avatarui.js` 276, 311, 324. `tests/avatarwhole.js`, `tests/record.js` | built and tested | Nothing. Forbid a second avatar record | Switch focus ten times, reload, and the main avatar is unchanged | low | high |
| E02 | All twelve archetypes open from the start (HS 2.1) | The page is built but off: `AV_ARCH_SHOWN=false`, `ui/avatarui.js` 1722. Hidden on his 18 November word | conflicting | A new, simpler way in. Not the old wheel | A new person can open any of the twelve, with none locked | medium | high |
| E03 | Each archetype is a working sub-avatar with its own cards (HS 2.1) | No sub-avatar exists. The Letting go deck has 10 cue rows tagged "archetype" out of 921, and none says which one | missing | A view per archetype that reads the one record, plus tagged cards | Opening Warrior shows Warrior cards only, and creates no second record | high | high |
| E04 | Each sub-avatar has its own development state (HS 2.1) | A 1 to 5 self rating on the record (`ui/avatarui.js` 1562) and a strength read (`engine/archexpr.js`). Neither is a history of growth | partial | A plain state from evidence, never another percent | Same record gives the same state twice; no new number appears | high | medium |
| E05 | The quiz shows tendencies (HS 2.2) | Twelve answers seed the ranked top four, once, never over a hand pick. `funnel/quiz.html` 2956, `engine/archseed.js`. `tests/engine.js`, `tests/recordlink.js` | built and tested | Nothing | Keep the present tests | low | high |
| E06 | CQ refines the tendencies by talking (HS 2.2) | CQ can say your first and second archetype (`ui/hub.js` 368). It asks nothing | missing | Questions from the existing bank, with a yes before anything saves | Three answers move a tendency; a no leaves the record the same | medium | high |
| E07 | The person chooses the focus and can correct it (HS 2.2) | Rating and picks exist, on the hidden page | disconnected | A focus choice on the new view | Choose, change, clear, reload | low | high |
| E08 | A ready starter kit for each archetype (HS 2.3) | No kit. The raw material is in section 2 | missing | Written, approved, versioned content | Every kit has all seven parts, each with a source and an approval | high | high |
| E09 | Kits, releases and rituals are personal (HS 2.3) | Avatar tags order the release queue. Archetype does not feed it | partial | Archetype as one more input to the same order | Two people, same focus, different records, different order, each with a reason | medium | medium |
| E10 | The main avatar's art shows real change (HS 2.5) | Points on the figure follow charge and clearing: `avFigPts`, `ui/avatarui.js` 984. Rings follow challenges, 2563. Torus and aura follow the reading. `tests/avatarwhole.js`, `tests/torusaura.js` | partial | Decide which confirmed changes alter the figure | A confirmed change alters it; finishing a task alone does not | medium | high |
| E11 | Each sub-avatar has art that changes too (HS 2.5) | Line icons and one hidden wheel. No figure per archetype | missing | Art direction first. Suggest one figure, twelve treatments | Side by side pictures at both widths | high | high |
| E12 | CQ shows evidence. The person confirms, edits, pauses or rejects (HS 2.9) | Archetype to pattern pairs show both sides in Insight (`ui/insightui.js` 553). Challenges can pause and resume. No confirm step for change | partial | One card: what I saw, where it came from, yes, not quite, no | Each answer writes its own state; a no is never asked again as if new | medium | high |
| E13 | Embodied means the person says it is true in life (HS 2.9) | The hidden page calls the top three by strength "embodied": `avArchEmbodied`, `ui/avatarui.js` 611 | conflicting | Retire that word there. Keep "leaning" for strength | A new person with only a quiz has nothing marked embodied | medium | high |
| E14 | The quest screen: title, days, level, archetypes, patterns, intention, progress, today's practices (HS 2.11) | Nearest is the challenge tile: name, law, level track. `ui/rit9.js` 231. No quest exists in source | missing | A new screen on the existing challenge engine | The "Stand in your truth" example draws with every field at both widths | high | high |
| E15 | Nothing starts by itself (A08) | Taking on, pausing and resuming a challenge happen only on a press: `engine/achieve.js` 303 to 385. `tests/achievements.js`, `tests/engine.js`. Quests are not built | partial | Quests use the same door | Offer, refuse, reload: nothing enrolled | low | high |
| E16 | Labels are visible, with a short explanation (HS 2.11) | Standing rule keeps explanations on hover and tap: `tests/nocaption.js` | conflicting | Names and values on the screen, the meaning one tap away | `nocaption` passes and every label answers a tap and a key | low | high |
| E17 | Remove the Summary page, keep what is useful in Avatar (HS 2.12, A16) | The avatar's right rail has a paged Summary (`ui/avatarui.js` 3003). The Summary tab is still live (`engine/core.js` 537) | partial | Move the rest, then retire the tab | A list of every Summary item, each found in Avatar | high | high |
| E18 | Old doors to Summary still work (A16) | The redirect table exists and is empty for Summary: `TABFOLD`, `engine/core.js` 642. At least nine callers still open it | missing | One redirect line and each caller checked | Saved tab, link, voice and search all land in Avatar | medium | high |
| E19 | Avatar and CQ tell the same truth (HS 2.12) | Both use the same reading. One daily rule still sits outside the record: `AV_KEY`, `ui/avatarui.js` 157 | partial | One reader, already designed as `mirrorRead` | Ask CQ and read the page: same names, same dates | medium | medium |
| E20 | Leave Energetics alone (HS 2.13, A22) | Off the bar, code kept, controls on the avatar. `engine/core.js` 620. `tests/torusaura.js` | built and tested | Nothing | Present tests, unchanged | low | high |
| E21 | Keep the funnel, first run and consent gates (HS 3) | Funnel, sign in and the landing on Story work: `tests/funnel.js`, `tests/landing.js`. The longer first run sheet is skipped: `ui/login.js` 441 to 473 | partial | Settle E23 | Walk from quiz to Story, new person, both widths | medium | high |
| E22 | SeaQ is introduced before the funnel ends (HS 3) | Not in the live funnel. A switched off `?quiz=3` version is under way | missing | One step that names her as the guide | The live path names SeaQ before the result | low | high |
| E23 | The Ask card stays. No person can skip the first run (HS 3) | The three step card has Skip and Escape: `ui/firstrun.js`. The Ask card sheet no longer opens | conflicting | Depends on question 3 | A new person sees no skip; the developer switch still works | medium | high |
| E24 | A quiz taken once is not asked again (HS 3, A02) | The quiz record comes in through the one checked door: `recordLinkBoot`, `ui/panels.js`. `tests/recordlink.js` | built and tested | Nothing | Present tests, plus: the talk skips answered items | low | high |
| E25 | First avatar visit asks who you are becoming and who you are releasing (HS 3, A01) | The record has the fields. The two editors have no caller: `avIdHTML` 3391, `avShedHTML` 3436 in `ui/avatarui.js`. Branch `setup-in-the-talk` (`e2b671380`) asks both | disconnected | Merge the branch after its tests pass | `tests/hubsetup.js` on the branch | low | high |
| E26 | One question at a time, by talk, no forced slider (HS 3) | Done for those two on the branch, with a test file. I did not run it. Law questions still use a slider | built not verified | Merge. Law questions later | Same test, typed and spoken | low | medium |
| E27 | A red pulsing ring while setup is unfinished (HS 3) | The ring exists, but reads memory that a reload clears: `avqWaiting` 3062, `avqRing` 3063 | partial | Read the record. Still ring under reduced motion | Finish, reload: gone. Half finish, reload: back | low | high |
| E28 | Resume after a reload. Skipped, unanswered and confirmed are three things (HS 3, A03) | Questions keep answers in memory only, lines 145 to 156. The branch resumes the two identity questions | partial | Three states on the record, added without breaking old records | Skip one, answer one, leave one, reload: three different states | medium | high |
| E29 | Archetypes are offered with evidence, never as a label (A04) | The top one is stated with no reason given | missing | "You said this, so this one may be close. Is it?" | No archetype sentence without a source the person can open | medium | high |
| E30 | A kit has a version, and a plan points to confirmed facts (HS 2.3, A05) | Challenge rules are pinned at the moment of choice, `engine/achieve.js`. No kit to version | missing | Copy that pinning for kits | Edit a kit: a running plan does not change | medium | high |
| E31 | CQ says why, and shows where to go (HS 2.11) | CQ opens pages by name. It gives no reason for a quest | partial | One reason, one door | Each offer names one fact and opens the right page | medium | medium |
| E32 | Works on desktop, phone, keyboard and reduced motion, with no doubled scores (A20) | True of parts of today's avatar page. New screens do not exist | partial | Same checks for each new screen | Both widths, keys only, reduced motion, one place per number | medium | medium |

**Count of the 32 rows:** built and tested 4, built not verified 1, partial 12, disconnected 2, missing 9, conflicting 4.

## 2. The twelve starter kits: what exists and what must be written

A kit has seven parts. **Nothing below is approved copy.** It is material a writer can start from.

| Archetype (his seat) | Purpose | Gift | Shadow | Limiting belief | Embodied truth | Practices | Challenges |
|---|---|---|---|---|---|---|---|
| Warrior (Root) | draft | draft | draft | book | book | write | write |
| Everyman (Root) | draft | draft | draft | book, as Orphan | **write** | write | write |
| Creator (Sacral) | draft | draft | draft | book | book | write | write |
| Explorer (Sacral) | draft | draft | draft | book | book | write | write |
| Ruler (Solar) | draft | draft | draft | book | book | write | write |
| Caregiver (Heart) | draft | draft | draft | book | book | write | write |
| Lover (Heart) | draft | draft | draft | book | book | write | write |
| Rebel (Throat) | draft, as Outlaw | draft | draft | book, as Outlaw | **write** | write | write |
| Jester (Throat) | draft | draft | draft | book | book | write | write |
| Magician (3rd Eye) | draft | draft | draft | book | book | write | write |
| Sage (Crown) | draft | draft | draft | book | book | write | write |
| Innocent (Crown) | draft | draft | draft | book | book | write | write |

**Where it comes from**

- **Purpose, gift, shadow, 12 of 12.** `engine/data/deep_psyche.js` has a description, a clear side and a distorted side for each. Its own status is unresolved or provisional. Everyman's is marked "not dictated". A second set of gifts and shadows is in `engine/data/canonrec.js` 285 to 296, marked reference and not copy. The two sets differ in wording, so one must be chosen.
- **Limiting beliefs, 12 of 12 as book lines.** The canon notes (`.claude/skills/mob-canon/SKILL.md`, section 5) list one each. Warrior: "I must dominate. Vulnerability is weakness." Sage: "If I understand it, I am safe from it." I read the notes, not the manuscript, so check them against it.
- **Embodied truths, 10 of 12 as short book lines.** They are quoted inside unapproved drafts in `engine/data/recdepth_scoped.js`. Warrior: "Courage without control." I found none for Rebel or Everyman there. Look in the manuscript before writing any.
- **Practices, 0 of 12.** The nearest thing is one small act for each inner critic (`engine/data/kb.js` 16). Borrowing those gives Caregiver and Everyman the same act (Pleaser), and Jester and Explorer the same act (Avoider).
- **Challenges, 0 of 12.** The app has three, tied to laws and not archetypes: Expert communication, Self-love, Compassion of others (`ui/rit9.js` 41).

**Three canon cautions**

- The twelve are Carol Pearson's, not Jung's. The app already credits this.
- The seats above are his. The book prints others, such as Warrior at Solar Plexus and Throat. His ruling wins.
- Everyman and Orphan are not plainly the same figure. That is open item D6 in `CANON-MERGE-PLAN.md`. Do not write the Everyman kit until it is settled.

**To write:** at least 24 new pieces (12 practices, 12 challenges), up to two truths, and an owner approval pass over 48 borrowed ones.

## 3. Conflicts, both sides quoted

1. **Show the twelve, or hide them.** Handshake: all twelve available from the beginning. 18 November: "let's hide the archetype tab under avatar. Archetype. I don't know what it's for. I don't know where it came from. I don't know what it does." *The newer word wins, but it needs a new screen that says what it is for.*
2. **What "level" means.** Handshake 2.10: levels are user directed, and CQ "must not change or flag level changes". Today: a level is earned by days, at 21, 42 and 63 (`CHAL_RULES`, `engine/practice.js` 624). *Same word, two meanings. Question 1.*
3. **The skip.** Handshake: "First-run tutorial and Ask card remain; no user skip (developer only)." 19 December agrees: "No user should be able to use that skip button." But the three step card built on 22 December has a Skip, and the Ask card has not opened since 18 November. *Question 3.*
4. **Explanations on the screen.** Handshake 2.11: "Labels visible with short plain-language explanation". 27 November: "Get rid of all the text that says an axis is a line from a feeling to its opposite... Strip it out. Everywhere on this page". *Both hold if the label shows and the explanation is one tap away.*
5. **When Summary goes.** Handshake 2.12: remove the page. Today's team view (`TEAM-OPINION.md`, build step 8): size "Large", timing "After, last". The board: "The team says yes, once the new words are in". *Same place, different time. Keep it last.*
6. **What "embodied" means.** Handshake 2.9: evidence, then the person confirms. The hidden page: the top three by strength. *The handshake wins.*
7. **Separate progress for twelve.** Handshake: each has its own development state. 16 October: an archetype's percent is where it acts, its seat. Five pairs share a seat, so twelve would show only seven different numbers. He also said "Let's take the percentages off archetypes." *Show a plain state, no percent.*
8. **More than one avatar.** 19 December: "There's only one avatar". Handshake: one main avatar and twelve sub-avatars. *These fit only if a sub-avatar is a view of the one record.*
9. **Everything open, or locked.** Handshake: all twelve open, the person directs. Today a Compass challenge can be refused as "locked" when coherence is under its number (`chalMarkRefusal`, `engine/achieve.js`). *Archetypes and their quests should never use that lock. Compass can keep it.*
10. **Offering quests, or leaving people be.** Handshake: CQ recommends quests. Today's SeaQ plan: "Most good talks should end with you known and nothing offered." *Offer only when asked, or once when a pattern has come back, then stop.*
11. **Progress in the art.** Handshake: art reflects change, "not arbitrary score overlays". Today's mock-up: seven lights with percents. *The lights read the body and can stay. Do not add archetype numbers on top.*
12. **Her name.** Ruled 19 December: the voice is SEAQ and CQ is the score. The handshake and today's notes use CQ for both. *On screen, SeaQ is who talks to you.*

## 4. Is the loop sound?

**The loop in one sentence:** pick who you are working on, do one small thing today, and say in your own words whether it showed up in your life.

**Yes, with conditions.**

- **Meaningful choice: yes.** The person picks the focus, the quest and how hard it is. It fails if CQ always has one right answer ready.
- **Sustainable load: only with a limit.** Twelve archetypes, 21 day quests, daily practices, rituals and releases together are too many. Start with one active quest, and let the person add a second.
- **No grind: at risk.** Twelve progress states invite collecting. A person would start filling in Jester because it is empty.
- **Finishing is not embodying: right, and the best idea here.** Ask two separate questions. "Did you do it?" today. "Did it show up in your life?" later, with "not yet" as a good answer.

**My hard line.** This product reads somebody's nervous system. A person must be able to stop and be glad they used it. So:

- "Day 7 of 21" counts days done. A missed day takes nothing away.
- No streak threat, no timer, no surprise reward, no guilt in a reminder.
- Stopping takes one press, keeps everything, and asks for no reason.
- The art never fades or looks sick because someone was away.

**What that costs.** Dropping loss streaks and random rewards could mean a fifth to a third fewer people still opening it on day thirty than a free to play game built the usual way. That is my own rough estimate from games elsewhere. It is not measured here and it is not a promise. I would pay it.

**The one thing I would cut: twelve progress tracks.** Keep twelve doors. Put one or two in focus. Show growth on the one main avatar. The rest wait quietly, with no empty meters. This removes most of E04 and E11, and it settles conflicts 7 and 8.

## 5. What fits before 4 January

Eleven days are left. The board has 42 of 148 alpha items done, and none of its 18 must fix items. Those come first. Nothing here is built until he approves.

**Could land safely**

| Piece | Rows | Size | Condition |
|---|---|---|---|
| Who you are becoming and releasing, asked in the talk | E25, E26, part of E28 | small, already written | Its tests pass after merging, then he tries it |
| The setup ring reads the record | E27 | small | After the merge above |
| Take Skip off the three step card | part of E23 | small | He answers question 3 |
| Take the word "embodied" off strength | E13 | very small | Page is hidden, so no rush |
| Approve this matrix and pick a source for the kits | E08 | reading only | His time |

**Must wait**

| Piece | Rows | Size | Why |
|---|---|---|---|
| New archetype screen | E02, E03, E07 | medium | Needs design first |
| Three full kits | E08, E30 | medium | Writing plus his approval |
| The other nine kits | E08 | large | Learn from the first three |
| CQ refining archetypes by talk | E06, E29 | medium | Needs the evidence step |
| Quest screen | E14, E31 | large | Needs question 1 and the quest engine |
| "Did it show up in your life?" | E12, E13 | medium | Needs quests first |
| Changing art for archetypes | E11 | large | No art exists |
| SeaQ in the funnel | E22 | medium | Belongs with the new quiz |
| Retiring Summary | E17, E18 | large | About 25 test files name it. Do it last |
| Bringing back the Ask card sheet | E23 | medium | Off since 18 November, needs a fresh walk through |

**Order after launch:** kits for three, the archetype screen, CQ refining, one quest end to end, the "show up in your life" question, then Summary, then art.

## 6. Three questions only he can answer

1. **On a quest, is "level" how hard you choose to make it, or how far you have got?**
   - **How hard, and the earned part gets a new name such as "stage".** Fits the handshake. Costs a small rename on today's challenges. *My pick.*
   - **How far you have got, as today.** No rename, but the handshake's "you choose the level" goes away.
   - **Both use "level".** Free now, and confusing for good.
2. **Shall we write three complete kits first, with one or two archetypes in focus at a time?**
   - **Three first, all twelve open to read.** Sooner, and we learn from it. Nine have no quest yet, and the screen must say so. *My pick.*
   - **All twelve before anything shows.** Matches the handshake fully. About four times the writing and approving.
3. **Does "no skip" cover the small three step card, and should the longer first run with the Ask card come back?**
   - **Remove Skip from the card, bring the Ask card back after launch.** Small now, medium later. *My pick.*
   - **Both before 4 January.** Medium, and it changes the first minute just before opening.
   - **Leave the card's Skip.** Costs nothing, and goes against the 19 December ruling.

## Documents

- All eight TDDs the handshake names were found at the repo root. None specifies quests or sub-avatars.
- Three CQ hub files are not on trunk. They sit on branch `docs/cq-unified-intelligence-20261223`, and I did not read them: `CQ_EXECUTIVE_HANDSHAKE_20261224.md`, `CQ_UNIFIED_INTELLIGENCE_ARCHITECTURE_R001.md`, `CQ_R003_STAGED_DEVELOPMENT_CONTINUATION.md`.
