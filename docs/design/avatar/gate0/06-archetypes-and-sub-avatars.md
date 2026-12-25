> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# 06. Archetypes and sub-avatars

His exact words, with the questions, are in `14-risks-and-owner-decisions.md`.

## The twelve and the primary two

**The team's reading of his 24 December answer, for his correction**

- No progress meter on any archetype.
- The onboarding questionnaire identifies a person's primary two.
- All twelve stay present, because a person shows aspects of all of them. The work is to sharpen the two.
- A primary two is a leaning, offered with the person's own answers as the reason and open to their correction. Never a label.

**Open, not asked:** whether a person may change their primary two later, and whether CQ may suggest a change. The handshake already says a person can correct the assessment and choose their focus (section 3).

## The Rebel and the Warrior

He said "the rebel's about non-discipline. The warrior's about discipline."

- **The team's reading:** two states of one axis.
- **Open, not asked:** whether the other archetypes pair up the same way. Nothing here assumes it.
- **What it touches.** The app's Rebel lines are about refusing the frame it is handed, not about discipline. That waits for the Rebel kit.

## How the stack below an archetype holds it back

He said the saboteurs are "inhibiting those archetypes from fully expressing themselves", and then widened it to "the whole structure of fetters to super complex". A *fetter* is a charge at one nerve address. A *complex* is saboteurs running together, a *hyper complex* is complexes together, and a *super complex* is hyper complexes together.

**The team's reading, for his correction:** what holds an archetype back is not the saboteur alone but everything beneath it. This agrees with his stack ruling of 23 October, quoted in `14`.

**What the engine already has**

- It builds the stack bottom up, fetter to super complex, from the person's own record (`engine/compute.js`).
- The trace carries on from there, super complex to mask to archetype, for the first and second archetype, by body seat (`engine/trace.js`). It says of itself that this is "A registration, not a cause".
- An archetype's expression already starts at 100 percent and falls with the weight at its seat (`engine/archexpr.js`), on his 16 October words. Two archetypes on one seat read the same.
- **One saboteur for each archetype is already a live table,** `ARCH18`:

| Archetype | Saboteur today | Archetype | Saboteur today |
|---|---|---|---|
| Warrior | Micromanager | Magician | Victim |
| Everyman | Pleaser | Sage | Hyper-Rational |
| Creator | Stickler | Innocent | Restless |
| Explorer | Avoider | Rebel, listed as Outlaw | Judge |
| Ruler | Hyper-Achiever | Jester | Avoider |
| Caregiver | Pleaser | Lover | Hyper-Vigilant |

- That is ten saboteurs for twelve archetypes, out of the 32 in the engine's library. **The Negotiator is under no archetype today, and the Rebel's is the Judge.** His example needs the Rebel to carry the Negotiator as well.
- The canon record holds a second, older pairing with two saboteurs each (`engine/data/canonrec.js`), and it does not match this one.

**The open content item: how the stack below an archetype holds it back.** The team drafts it from what the engine already works out. Every row is marked draft for his correction. No second map is built beside the engine's. Nothing is built from it until he has corrected it. **The draft is not done in Gate 0.**

**It sits ahead of the kits.** A quest's pattern line and a kit's shadow lines both come from it. A pattern line may name a saboteur, a complex or something deeper, whichever the person's own record shows.

## The design the team would build on it

- **A sub-avatar is a view of the one avatar,** never a second record.
- **The page opens on the primary two.** One more door opens all twelve: icon and name, no bar, no lock, no dimming.
- **The one you open shows one line:** what is holding it back.
- **The person's answer is stored.** Yes, no or changed, with a date, for each archetype. It outranks every score. A no is not offered again until they reopen it.
- **Ratings of 1 to 5 stay ratings.** They are never read as levels.

## The tie fault matters more now

- Today twelve equal answers give Warrior, Sage, Rebel, Caregiver, which is only the order of the list (reproduced). That would hand someone a false primary two.
- The rule the team would hold: name a place only when it is clear. A tie for first names nobody. A clear first and a tied second names the first alone.
- One statement for each archetype is a self rating and nothing stronger. The 18 either or questions already in the app can split a close pair later.

## How one is offered

- Never "You are a Warrior." Never "Your first archetype is Warrior."
- "You agreed with this: when a rule was never mine, I push back on it openly. That is how the Rebel moves. Does that fit?"
- No body place is said about the person. The seat stays on the archetype's own page, behind a tap.

## Starter kits: what exists

| Part | Material found | Must be written |
|---|---|---|
| Purpose and gift | 12 of 12, in four sets that disagree: `ARCH`, `AV_DEF`, `deep_psyche.js`, `canonrec.js` | Pick one set |
| Shadow | 12 of 12, in the same sets | Pick one set, after the stack draft above |
| Limiting belief | 12 of 12, from notes on the book | Check against the manuscript |
| Embodied truth | 10 of 12, in unapproved drafts | Rebel and Everyman |
| Practice | 0 of 12 | 12 |
| Challenge | 0 of 12 | 12 |

None of it is approved copy. Kits carry a version, and a plan keeps the version it was accepted under. Kit words are run through the no doctor filter by hand, because that filter reads only the AI's replies.

**A cost of the primary two:** any of the twelve can be someone's primary. With three kits written, many people would have a primary with no kit. The page must say so plainly, or all twelve kits come first.

**Three cautions**

- Everyman waits. The book's Orphan and the app's Everyman are not settled as one figure (`CANON-MERGE-PLAN.md`, D6). Until then a person can still have Everyman as a primary, with no kit.
- The book prints other body seats. His ruling wins.
- The word "embodied" comes off the hidden page's top three, which are worked out by arithmetic (`avArchEmbodied`).

**Not done in Gate 0:** the stack draft, the filled sheet of all twelve, any finished kit, and a drawing of the page. The one worked example, the Rebel, is in `reviews/P2-CREATIVE.md`, section 4. It was written before his words above.
