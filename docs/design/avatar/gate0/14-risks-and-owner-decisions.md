> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# 14. Risks and owner decisions

All five questions from this review were answered on 24 December, and he gave the go-ahead to build. His words are quoted exactly. Each reading is the team's, not his words, and is his to correct.

## The go-ahead, Gate 0's outcome

- **He typed:** "I don't know. Just get the logic and the system set up, and we'll figure out what the content is later on. I don't want to get hung up on missing content. You can generate temporary ipsum lorem content if you want for now."
- **The team's reading:** the logic is built first, in the engine, with headless tests. Placeholder content is marked as placeholder in the data, so no tester on 4 January meets filler text. The open content items below no longer hold up the build.
- **He then typed:** "Yeah, I want to make sure that all the schema, foundation, logic systems, information architecture, that everything's wired and connected."
- **The team's reading:** done means every join is proven by reading its far side. The builder owes a wiring test, `tests/questwire.js`, and a table, `WIRING.md` in this folder. The table marks each join as connected and proven, connected in the engine with no surface yet, or not connected. Neither existed when this was written.
- **Asked:** "Should the placeholder quest text show on the live site so you can check the wiring there?" **He typed:** "Yes."
- **The team's reading:** placeholder content may show on the live site behind one switch, which is on now. Each sample reads plainly as a sample. It is hidden or replaced before the alpha opens on 4 January.

## 1. What a level is

- **Asked:** "What is a quest level: one you choose, or one you earn by days kept?"
- **He typed:** "It's a good question. I think both."
- **The team's reading:** two things with two names. A **level** is the size of a quest, how much time, how hard and which practices. The person picks it and can change it at any time, and CQ never changes or flags it. A **milestone** is what 21, 42 and 63 kept days earn. It stays earned under its own name, and its receipts are untouched.
- **What follows:** "21-day quest, Level 2, Day 7" becomes possible, and nothing already earned is reinterpreted.

## 2. When a quest appears

- **Asked:** "When does a quest appear: when CQ offers it, when an achievement opens it, or both?"
- **He typed:** "Right? There'll be like special quests. In fact, the cool thing is like if you um, if you complete I don't know if you complete something on your compass, maybe on your path, something materializes. And it's like you have a special quest. Do you wish to take it?"
- **He added:** "I was thinking like it's like a side. It's a side quest. You know, it's like a little bump to your you know, you don't have to do it."
- **The team's reading:** both ways stand. CQ may offer a quest when it hears a pattern keep returning. A special quest is a side quest: small, a little bump, and optional. It appears when a person completes something and asks "Do you wish to take it?" Declining costs nothing and never counts against them. It sits beside a main quest and does not replace it. Nothing enrols by itself.

## 3. The twelve

- **Asked:** "Twelve archetypes open with no progress meter on each: yes or no?"
- **He typed:** "no progress meter on each. When the person does their their onboarding, their questionnaire, we will identify their primary two. And then but they won't be the only ones, right? Because we exhibit kind of like aspects of all of them. But what we want to do is sharpen the primary two."
- **The team's reading:** no meter on any archetype. The questionnaire identifies a primary two. All twelve stay present, and the work is to sharpen the two. The two are a leaning, shown with the person's own answers and open to correction.

## 4. The pattern in his example quest

- **Asked:** "For that quest, did you mean The Negotiator, or People Pleaser?" He had been told the Negotiator is about putting things off and bargaining with yourself.
- **He typed:** "Well, the rebel's about non-discipline. The warrior's about discipline. Right? So you were describing something that was like describing those two states. So the rebel would not be disciplined."
- **The team's reading:** the Negotiator stands as the Rebel's pattern. Rebel and Warrior are two states of one axis, non-discipline and discipline. The intention line "Express yourself without compromising your truth" no longer fits and is to be rewritten toward discipline. One marked draft is in `07`.
- **He then typed only:** "Both." This is ambiguous. It came after the Negotiator answer and the Skip question, and he did not say directly which it answered. **Likely, not confirmed:** the Rebel carries both the Negotiator and People Pleaser.

## What holds an archetype back

- **He typed:** "Like if I had to guess, all of the saboteurs will fit somewhere within these archetypes. Right? They're inhibiting those archetypes from fully expressing themselves."
- **He then typed:** "Fetters create the saboteurs. Saboteurs create the structures up, right? So in a way, the saboteurs are part of the whole mess. So I'm acknowledging that's really the whole structure of fetters to super complex."
- **The team's reading:** he marked the first as a guess himself. What holds an archetype back is the whole stack beneath it, from fetter up through saboteur, complex and hyper complex to super complex.
- **It agrees with his ruling of 23 October,** in `DECISIONS.md`: "Our stack goes psychophysical, that's nerve, to super complex, deep psychological, it's our archetypes to domains, and then we have our energetic... From fetter to super complex. After the super complex are the masks. The mask layer is the hybrid. Then one up from that is the archetype to the spiritual. And then at the very top is the character. So the whole thing goes from nerve to character."
- **A fact found in the code.** One saboteur for each archetype is already a live table, and the engine already works the stack out from the bottom. The Rebel's saboteur there is the Judge, and the Negotiator is under nobody. See `06`.

## 5. Skip on the first run

- **Asked:** "Remove the Skip button from the first-run tutorial: yes or no?"
- **He typed:** "Yes." and a moment later: "Oh, no, no, you can keep it on."
- **The ruling: the Skip button on the first-run tutorial stays.** Overridden, 24 December: the handshake's "no user skip (developer only)". Nothing is built for this.

## Open, named and not asked

- What a side quest's bump is. He did not say, and no points rule changes until he does.
- Which completions open which side quest.
- Whether a person may change their primary two, and whether CQ may suggest it.
- Whether other archetypes pair up the way the Rebel and the Warrior do.
- How the stack below each archetype holds it back. The team drafts, he corrects.
- The twelve kits and every quest's text.

## Team changes that depart from his handshake

He gave the go-ahead for the logic. None of his answers names these four, so each is flagged and his to turn down.

- Quests kept with the practices, not on the challenge list. **The logic now being built rests on this one.**
- One hand written quest before the kits, and before CQ writes any.
- "Then and now" before new archetype art.
- One main quest at a time.

## Parked by the team, each with a pick

Speak or tap for archetype questions. Three kits or twelve first. What CQ may use as evidence. Whether a finished main quest gives a point. Whether to ask releasing before becoming. The first four have options and costs in `../AVATAR-QUEST-PLAN-20261224.md`. The last is in `reviews/P2-CREATIVE.md`.

## Risks

| # | Risk | Likely | Damage | Guard |
|---|---|---|---|---|
| 1 | Two open tabs wipe a story, days, points or a plan | High, happens today | Work lost while the app says saved | The join, tested both ways |
| 2 | A writer goes out before the reader settles | Medium | Quests vanish or records will not open | R0 to R3 in order, a rollback test every publish |
| 3 | A quest pays the score by itself | High if stored as a challenge | The number stops meaning anything | Practice store, and test N5 |
| 4 | New work crowds out the 18 must fixes | High | The alpha opens broken | Only headless logic before then, and the must fixes keep their builders |
| 5 | "Level" means two things on two screens | High, happens today | Progress misread | Level and milestone, on every screen |
| 6 | CQ names an archetype nobody gave it | High on a tie | A false primary two | The tie fix, then no name without their own line |
| 7 | Finished work sits on one machine | Medium | Two side copies lost | Push both today |
| 8 | A suggested change is saved as accepted | Medium | A quest changes without a yes | Author required, with a test |
| 9 | Kits stall on writing and approval | High | The page opens half empty | One quest, three kits, then nine |
| 10 | The copied record passes the server's 200,000 limit | Medium once copying is on | Copying stops for people who write most | Measure, then split stories into their own rows |
| 11 | A challenge is unsafe in someone's home | Not rated | Harm | "Swap this one", no question asked |
| 12 | Hearing your worst sentence again hurts | Not rated | Harm | Offered, never sprung. Safety rules win |
| 13 | Sample text is still showing when testers arrive | Not rated | Trust | One switch, off or replaced before 4 January, held by a test |
| 14 | A part is built and joined to nothing | Not rated | It looks done and does nothing | The wiring test and `WIRING.md` |

The first ten and their ratings are the technical seat's. The next two came from the behaviour and innovation views. The last two were added with his go-ahead.
