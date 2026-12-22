# CQ hub, experience, round 2

**At rest: his lens, his Talk button, his release button. Nothing added.**

## 1. Conflicts, resolved

1. **His buttons.** Both stay: Talk (his 21 December ruling) and release under the lens (13 December). My *Can do*, Imprints and keyboard symbols are cut, because he cleared this page on 4 December. One change: "Release out loud" stages here, not on Imprints. He asked for that today.
2. **Rim.** The lens already carries a gold arc, his reading. It never moves. Tick marks carry state: open for listening, still for speaking, lighting clockwise for acting.
3. **Microphone level on iPhone.** Not safely readable yet. Ticks open and step per word heard. Never fake loudness.
4. **"I see myself".** Narrative wins: CQ never announces a catch. The bead shows it; CQ asks about their word. The picture plays while the reply is prepared.
5. **Audiobook.** Recogniser off, so the book never becomes a story. Repeating a line would pause it, so talk-over works only while the book speaks: dip at 100 ms, pause at 600. Tap always pauses.
6. **Example profile.** Reads work. No bead, no card. Before anything runs: "That's an example. Nothing was saved."
7. **Free limit.** Shown before yes, never mid run: "10 of 25 lines ready." Then offer a rerun, which is always free by his ruling. No prices.
8. **Two yeses.** Game offers, then narrative confirms. Merge: the offer brings the card. One yes.

**Needs his OK:** one free 25-line welcome release for each new person. He ruled ten free lines a week, saved toward 25, so a new free person cannot finish section 3 today. Game's weekly free session goes further against that ruling; I would not take it.
**Team pick, flagged:** the avatar appears inside the lens for up to six seconds.

## 2. Screens

`~` Talk resting, `#` Talk on (black, red icon), `^` release button, `o` bead, `G` his gold arc.

**1600**
```
FIRST RUN              LISTENING              SPEAKING
|                 ~ |  |                 # |  |                 # |
|      .-----.      |  |    \ .-----. /    |  |      .-----.      |
|     /   *   \     |  |   - /   *   \ -   |  |     / avatar\     |
|     \ pulse /     |  |   - \       / -   |  |     \  (o)  /     |
|      '-----'      |  |    / '-----' \    |  |      '-----'      |
|         ^         |  |         ^         |  |         ^         |

ACTING, READY          AUDIOBOOK              RETURN
|                 # |  |                 ~ |  |                 ~ |
|      .-----.G     |  |      .=====.G     |  |      .-----.G     |
|     /   o   \     |  |     / ~wave~\     |  |     / o   o \     |
|     \       /     |  |     \       /     |  |     \       /     |
|      '-----'      |  |      '-----'      |  |      '-----'      |
|  Boss cut me off  |  |         ||        |  |         ^         |
|   25 lines        |  |                   |  |                   |
|   [Yes]   [No]    |  |                   |  |                   |
```
**390**
```
FIRST RUN     LISTENING     SPEAKING
|        ~|   |        #|   |        #|
| .-----. |   |\.-----./|   | .-----. |
|(   *   )|   |(   *   )|   |( av(o) )|
| '-----' |   |/'-----'\|   | '-----' |
|    ^    |   |    ^    |   |    ^    |

ACTING        AUDIOBOOK     RETURN
|        #|   |        ~|   |        ~|
| .-----.G|   | .=====.G|   | .-----.G|
|(   o   )|   |( ~wave~)|   |( o   o )|
| '-----' |   | '-----' |   | '-----' |
|Boss cut |   |   ||    |   |    ^    |
|me off   |   |         |   |         |
|25 lines |   |         |   |         |
|[Yes][No]|   |         |   |         |
```
- Card and pause take the release button's slot. The lens never moves.
- **Bead:** forms at its seat. At 1600 the Imprints tab glows once.
- **Talk-over:** tapping Talk or the lens pauses the book, then listens. "Continue" resumes at the sentence start.
- **Return:** beads mark what changed since last time.

## 3. First 60 seconds

The clock stops during the browser's permission question.

| Second | Happens |
|---|---|
| 0 | Lens assembles. Silent pulse |
| 3 | Tap lens or Talk. Permission |
| 4 | Two notes. Talk turns black. Ticks open |
| 4.5 | "Hey, I'm CQ. \| Tell me about your day, or ask me for something." |
| 10 | "My boss cut me off again." |
| 13 | First bead, within a second of the catch |
| 14 | Turn ends. Rings draw in. Avatar rises behind the bead |
| 15.2 | "Again. \|\| What were you about to say?" |
| 18 to 32 | They answer. Ticks follow |
| 33.2 | "In front of everyone?" |
| 36 to 44 | They answer, then stop |
| 45.2 | Card rises. "Want to let that go?" |
| 48 | "Yeah." One tick |
| 49 | "Okay. \| Feet on the floor. Here we go." |
| 53 | First line |
| 60 | Release running |

- Story still going, or not enough lines: no offer.
- Silence: at 8 seconds, "Take your time." once. Microphone closes at 60.
- After a no, drop it for the visit.
- The avatar eases only after the save.

## 4. Art director's checklist

| Check | Floor | Held by |
|---|---|---|
| Tap size | 44 px; Talk 52 | `design.js` gate 8; `storycq` B19 |
| Text size | 11 px | `design.js` gate 4 |
| Contrast | text 4.5 to 1, symbols 3 to 1 | `hublook` |
| Lens centred, card mirrored | within 1 px | `hublook` |
| Lens shift between states; control gap | 0 px; 24 px | `hublook` |
| Controls at rest | 2 plus lens | `hublook` |
| Lens cost at rest | 110 ms a second, light run | `srcorbcost` |
| Frame while talking | 8 ms | Add to `srcorbcost` |
| No caption lines | 0 | `nocaption.js`, strict |
| Reduced motion | each state readable still | Screenshots |

**Two holes, checked today**
- `design.js` gate 8 measures an example profile at 1600, where the release button is not drawn. So it misses that button.
- `nocaption.js` reads tabs at rest and only reports, so it misses the card.

**Fix:** one new gate, `hublook`, runs both scans over six states, two widths, own and example profile, on every push. `design.js` stays nightly.

**By eye:** stranger, sound off, names listening, thinking, speaking and acting.

## 5. Changed from round 1

- Both his buttons kept.
- Cut: *Can do*, Imprints button, keyboard symbol, captions, 900 ms silence, words-back line.
- State moved from rim to ticks.
- CQ's words print only when the voice is down.
- "What can you do?" is answered aloud, three things at most.
