# New things on the right: R, cards in the panel

UI UX seat, 25 December 2026. A working mock, made by editing a copy of the real built page from trunk `7fdd1762d`. Nothing in the repository was changed. The first three directions, A, B and C, are kept at the end. R replaces our earlier pick of A.

**Changed after this was written, the same day.** He asked for the hidden state to be truly invisible, so the short stroke at the edge is gone, and for the card to draw itself in place. The build follows the motion study M1, in `atuned_src/ui/revealmotion.js`. A second card arrives folded and never folds the one being read. Where this file or its pictures differ, the build and `DECISIONS.md` win.

## His answers, in his words

> "Sure. It'll pop up in the right hand panel, and uh, it needs to have like, what is this about? And what does this connect to? Like, what it needs more information."

> "And can these be cards instead of taking up this entire whole right panel?"

> "That way, the functionality remains consistent between some of our other areas."

## One question for him

**R1 or R2?** Look at `r1-vs-r2-release.png`.

- **R1** is short: the name, why now, three things it connects to.
- **R2** adds what it is about, and for a release the person's own sentence.
- **Our pick: R2.** He asked "what is this about?", and only R2 answers it. The cost is that Insight gets less room.

## What R does

- **Where:** at the foot of the right panel, under Insight, inside the same frame. One thin line divides them. Insight gets shorter and still scrolls.
- **How many:** up to three, newest first, even gaps. One is open at a time. Others wait and are not lost.
- **Folded card:** symbol, name, kind, time. **Open card:** the rest. A press on the top row opens or folds it.
- **Not now:** the card leaves and the next one opens. The thing itself stays in its own place, such as the ritual list or Imprints.
- **Pages with no right panel, such as Story:** the same cards in the same panel surface, only as tall as they need, in the empty space right of the circle. Nothing on the page moves.
- **Phone:** the cards sit in the page and scroll with it. Under the figure on Avatar, folded under the three symbols on Story.
- **When nothing is new:** a short darker stroke lies on the edge the cards come from. That is the bottom edge of the panel, or the right edge of the frame on Story.
- **Motion:** the foot opens in about a third of a second. With reduced motion it is simply there.
- **It should wait** while CQ is talking, a release is running, or a person is typing. The mock does not wait.

## What each card says

| | What it is | What it is about (R2) | Why now | Connects to |
|---|---|---|---|---|
| Ritual | The Somatic Truth Check, 2 min | "Hold the statement and read the body. Expansion means true. Contraction means distortion." | You released Excuse today. | Excuse, Justice, story of 8 December |
| Release | Excuse, 3 min | Let go of making excuses, one line at a time. Then take up Ownership. Plus her sentence. | You told this story on 8 December. | The story, the thread "the move", Throat |
| Avatar | Throat seal | A ring at the throat of your avatar. | You finished the challenges at the Throat. | Truth, Justice, your avatar |
| Side quest | Sample: do it again, 3 days | Sample intention: do the same thing on three days. | You finished releasing Excuse. | Excuse, Rebel, Negotiator |

**Real in the app today:** the ritual's name, time and wording. Sofia's story and her sentence. The pattern name Excuse and its other side, Ownership. The three laws at the Throat. Rebel and Negotiator as fields on that sample quest.

**Made up for the mock:** that Sofia released Excuse today. That she finished the Throat. The thread "the move". The release's "3 min" and its "about" line. Everything on the avatar card except the seal's name and the laws. The side quest's text is the app's own sample text.

## Which connections the app can supply

| Connection | Today |
|---|---|
| Release to the story it came from | Yes. For Sofia's 8 December story the app fell back to a default when it chose the pattern, not her words. A real card should be shown only when the words chose it |
| Release to a body place | Only when the person named it. Sofia wrote "my throat closed". With no named place, the mark is left out |
| Release to a story thread | Yes, if the person saved one. It lives in their browser for 30 days. Sofia has none |
| Ritual to a law | Partly. It takes two steps: ritual to teacher, then teacher to law. Many rituals have no teacher, and a teacher can hold several laws. We show one |
| Ritual to the release that opened it | **No.** Finished releases are recorded, but nothing picks a ritual from one. Matching by body place is possible and has to be built |
| Side quest to archetype and saboteur | Yes, from the quest itself. The person's own reason (`questWhy`) is empty for Sofia, so the card must not say it is about her |
| Side quest to the release before it | Yes. The app already offers this one after a release |
| Avatar option to anything | **No.** Finished centres and their seals exist. There is nothing to wear |

A connection the app cannot supply is left out, never guessed. Each mark opens the page it belongs to. In the mock it opens the page, not the exact item.

## Which card it reuses

**The "Schedule ritual" card in the right panel of Imprints** (`.r11-sch`, drawn in `atuned_src/ui/storyui.js`, styled in `atuned_src/shell/head.html`). It was the only card already in the right panel that opens and folds. Same edge, corner, fill, padding, 15 px title, arrow and turn.

| Difference | Why |
|---|---|
| Top row is 60 high, not 50, with a second line at 13 px | It has to say the kind and the time while folded |
| The symbol sits on a 30 px coloured tile | Taken from the release rows just under that card, so the kinds tell apart |
| Opening one folds the others | Three open cards would push Insight out |
| 12 px between things inside, not 10 | Full sentences need it |
| Three connection marks, 60 high | New. White, thin edge and 8 px corner, like that card's day buttons. All presses are at least 44 |

## Hours to build R

Our estimates, for R2. R1 saves about 3.

| Part | Hours | Files |
|---|---|---|
| One reader that says what is open now | 4 | new `atuned_src/engine/opened.js`, `atuned_src/MANIFEST` |
| Finding each card's connections, and matching a ritual to a release | 7 | same new file |
| The card, made shared with Imprints | 6 | new `atuned_src/ui/reveal.js`, `atuned_src/ui/storyui.js`, `atuned_src/shell/head.html` |
| Its place under Insight | 5 | `atuned_src/ui/inforail.js`, `atuned_src/shell/head.html` |
| Story and phone | 5 | `atuned_src/ui/reveal.js` |
| First-session card, side quests and CQ handing over to it | 7 | `atuned_src/ui/firstturn.js`, `questui.js`, `hub.js`, `hubsetup.js` |
| Tests | 6 | new `tests/reveal.js`, `tests/firstsession.js` |
| **Total** | **40** | |

**Building R touches two files the design thread holds: `atuned_src/ui/inforail.js` and `atuned_src/shell/head.html`.** It has to wait for that thread or be handed to it. Avatar options to wear are not in the hours.

## Opening the mock

Open `mock-r.html`, as a plain file or over localhost. A dark row of buttons at the top is the mock's own tool. Tap Nothing, Ritual, Release, Avatar, Side quest or Three. Tap R1 or R2, the Avatar or Story page, and Right side, Desktop or Phone. No keys are needed. On a phone, "Right side" shows the desktop's right panel at a size he can read.

Checked by tapping at phone size and clicking at desktop size, both as a plain file and over localhost, in Chromium only. It has not been opened on a real phone. A file sent to an iPhone may open in a preview that does not run it, so a web address is the safer way to send it.

## What to measure after

- Of the cards that open, how many are taken, left, or never answered.
- How often a connection mark is pressed, and which one.
- Whether people still read Insight on days with a card.

No one has been tested on this yet.

## Files

- `mock-r.html`
- `r1-vs-r2-ritual.png`, `r1-vs-r2-release.png`, `r-stack.png`, `r-phone.png`
- Every single screen is in `shots/`, named `r1-` or `r2-`. The number is the moment: 1 nothing, 2 ritual, 3 release, 4 avatar, 5 side quest, 6 three at once.

---

# Kept for the record: the first three directions

This part is older. Where it disagrees with the part above, the part above wins.

### What he asked for, in his words

> "I don't know if I like that ritual like that. I kind of want like a secret panel to show up on the right-hand side that's been there all along, but becomes visible as new rituals, releases, or whatever become, or avatar options become available. So there's like a secret UI in that menu, and it becomes revealed. When new rituals reveal themselves."

**The job, as a person would say it:** "I did something. Show me what it opened, and let me take it or leave it."

### The three

**A. The seam**
- Nothing new: a faint grey line in the right margin, on every page.
- Something opens: the line takes its colour and runs the height of the frame. Then the frame makes room for a full height panel, the same size as the right side every other page has.
- One thing at a time. Taken or "Not now", it leaves and the next one comes. CQ offers nothing in words.

**B. The foot of the right side**
- Nothing new: nothing at all. The page is exactly today's.
- Something opens: the Insight panel gets shorter and a second panel rises under it, same width, same gap.
- Up to three things, newest first. Taken or "Not now", it leaves. Story has no right side, so there CQ says "Something opened" and takes you to the Avatar page.

**C. The account menu**
- Nothing new: one dim dot under the account symbol.
- Something opens: the dot takes its colour and a ring draws around the symbol. It waits for a press, and the menu opens with the new thing on top.
- Up to four things, newest first. Taken ones stay with a tick. "Not now" leaves. CQ says nothing.

| | A | B | C |
|---|---|---|---|
| Opens by itself | Yes on a computer, no on a phone | Yes | Never |
| Motion | Line 0.4 s, then panel 0.4 s | Rises, 0.4 s | Ring draws, 0.7 s |
| With reduced motion | Line changes colour, panel is there | Panel is there | Ring is there |
| Choices it adds | 2 | 2 | 2, above the menu's own 14 rows |
| On a phone | The line becomes a tab on the right edge. A press opens the panel | A panel in the page, under the figure. Nothing floats | Same dot and ring. A press opens the menu |

Every button is at least 44 by 44. No explaining lines anywhere.

### Our pick: A

- It is the only one that is on the right on every page, and there all along. That is the closest to his words.
- One symbol, one name, two buttons. Nothing to sort through.
- On Story it covers nothing. The frame makes room and the circle centres itself again.

**What A costs a person**
- On pages that already have Insight on the right, the panel takes Insight's place until it is answered. Someone reading Insight would lose their place. So it should open only right after a person finishes something, and otherwise only light the line.
- With one thing at a time, a person cannot see that others are waiting.

**Who might stop, by our guess. No one has been tested**
- Angela may read the bare line as a glitch until the first time it opens.
- Derek will want the list. B serves him better.
- James may never look in an account menu for a ritual. That is the case against C.

### It must not be a pop-up

The ruling in `DECISIONS.md` is dated **22 December**, not 21, and is about the bottom of the screen:

> "The very bottom of the screen, you have these pop-up messages like keep log, still listening, heard you, shit like that. I don't want any pop ups there. So find a solution, get rid of it."

- A keeps to it: nothing at the bottom, nothing drawn over Story.
- B on a phone sits low on the Avatar page, but it is part of the page and scrolls with it.
- All three should wait while CQ is talking, a release is running, or a person is typing. The first-session card already has that check (`fsBusy`). The mocks do not wait.

### What it replaces, and what it does not

| Replaces | Leaves alone |
|---|---|
| The first-session card, "Tell your first story", and the cards after it | What was earned and what comes next (`firstNext`). Only the drawing changes |
| CQ bringing up a ritual by name when nobody asked | CQ answering when a person asks for a ritual. It should still answer |
| The side quest question on the quest page, as the place it first appears | The Quest button and the quest page |

### What to build, in hours

Our estimates.

| A | Hours | Files |
|---|---|---|
| One reader that says what is open now | 4 | new `atuned_src/engine/opened.js`, `atuned_src/MANIFEST` |
| The line and the panel, both sizes | 9 | new `atuned_src/ui/reveal.js` |
| Moving the first-session card into it | 3 | `atuned_src/ui/firstturn.js` |
| Side quests into it | 2 | `atuned_src/ui/questui.js` |
| CQ's words | 2 | `atuned_src/ui/hub.js`, `atuned_src/ui/hubsetup.js` |
| Tests | 5 | new `tests/reveal.js`, changes to `tests/firstsession.js` |
| **Total** | **25** | |

- **A needs none of the files the design thread holds.** Its styles travel in its own file, as the first-session card's do.
- **B, about 24 hours.** It needs two held files: `atuned_src/shell/head.html`, which fixes Insight's height, and `atuned_src/ui/inforail.js`.
- **C, about 18 hours.** It works in `atuned_src/ui/account.js`. No held file. With three things on top, the menu has to scroll at 1000 high.

**Two things that do not exist yet, in any direction**
- **Avatar options.** "Throat ring" is a stand-in. The app records a finished centre, but there is nothing to wear. Not in the hours.
- **A ritual that is locked, then opens.** I found no lock on the ritual library. The team's pick: "new" means the ritual that fits what you just released.

The side quest in the mocks carries no name, because the real ones are still sample text.

### Questions for him

1. **Where should it live: A, B or C?** `compare-2-ritual.png`. Top row is the Avatar page, bottom row is Story. *Our pick: A.*
2. **When nothing is new, how secret: a faint line (A), nothing at all (B), or a dim dot (C)?** `compare-1-hidden.png`. Bottom row is the same corner, enlarged. *Our pick: A.*
3. **One thing at a time (A), a short list (B), or a list that keeps what you took (C)?** `compare-4-avatar.png`, top row. *Our pick: A.*
4. **On a phone: a tab on the edge (A), a panel in the page (B), or a ring on the account symbol (C)?** `compare-5-phone.png`. *Our pick: A.*

If he says B or C to the first, the other three follow that letter unless he mixes them. Nothing waits: A goes ahead on our picks.

### What to measure after

- Of the things that open, how many are taken, left, or never answered.
- Seconds from opening to the first press.
- How often a person closes it and then goes to the same ritual another way. That means it opened at the wrong moment.

### Files

- Mocks: `mock-a.html`, `mock-b.html`, `mock-c.html`. Serve the folder over localhost. Keys 1 to 5 change the moment: nothing, ritual, release, avatar option, side quest. Add `?dev=1&page=story` for the Story page.
- Pictures: `compare-1-hidden.png` to `compare-5-phone.png`. `compare-3-release.png` is the release moment. Single screens are in `shots/`.
- The buttons only move the mock along. They start no ritual or release.
