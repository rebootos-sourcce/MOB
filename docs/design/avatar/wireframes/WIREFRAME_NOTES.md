# Avatar wireframes: notes

19 December, fourth pass. Twelve frames in `avatar-wireframes.html`, one PNG each beside it, at 1600 by 1000. Drawn to every ruling in `../AVATAR_OPEN_QUESTIONS.md`, later entries over earlier. Shots of the real Summary, Avatar and Insight pages are in `ref/`. Greys and the one accent are placeholders, not art direction.

Frames:

1. `01-first-arrival.png`: the first visit pop-up over the blank page. SEAQ asks who you are becoming, then who you are releasing. Insets show the second question, and the strip after it closes.
2. `02-loaded-whole.png`: the page lands with Whole selected and Summary on Running.
3. `03-crown-open.png`: Crown open (tags then challenges). Summary narrows to how the Crown is forming.
4. `04-after-release.png`: after a release, the point and the ring step flash once.
5. `05-ideal-self-setup.png`: ideal self setup in the SEAQ strip, with Keep, Change, Drop.
6. `06-trait-to-ritual.png`: a trait becomes a ritual, one from own setup and one from the Compass.
7. `07-day-history.png`: a past day, the day control, the five history views, Archive, and the day's lens.
8. `08-whole-pages.png`: Whole's pages side by side, each tagged against the real Summary.
9. `09-blocking.png`: the sniffer's raised blocking patterns.
10. `10-complete-versions.png`: a Complete avatar and its past versions.
11. `11-red-ring.png`: the red ring on the SEAQ mark when something is waiting, its pulse, reduced motion, pressed, and on the Journal.
12. `12-questions.png`: Questions, first in the top row; SEAQ asks one at a time, four tap words.

## What is drawn, by ruling

- **The voice is SEAQ; CQ is only the score.** His words: "CQ is the score. That's the coherence quotient. CQ, the character SEAQ, means ocean of questions."
  - Every visible voice name on the sheet and in the PNGs reads SEAQ: the strip, the pop-up, the icon, the hover text, the margin tags.
  - CQ appears only as the coherence score value ("CQ 62").
  - This replaces the brief rename to CQ, and before it "Source AI". Code identifiers are untouched.
- **First visit:** a pop-up over the stage. It carries two lines of information from SEAQ, then one question at a time: "Who are you becoming?", then "Who are you releasing?". The answers fill the Become and not Become pair on a seat (`pairs[].be`, `pairs[].notbe`). It can be closed. After it closes, the same questions carry on in the strip.
- **The one signal, a red ring (frame 11).** His words: "maybe it's just a red ring around CQ", "It's just a visual", "And have it pulsate."
  - The SEAQ mark sits in the upper right of the right panel. When something is waiting, a red ring goes round it. The ring is thicker than the idle outline and pulses slowly, small and bright to large and soft, using scale and opacity only.
  - With reduced motion the ring stays red and still.
  - Hover and tap name what is waiting ("Questions waiting").
  - Pressing it opens what is waiting, and SEAQ speaks the prompt in the strip: "You have a few questions to answer to refine your coherence. Would you like to do that now?", with Now and Later.
  - The ring stays until the setup is finished. It works the same on every page SEAQ sets up; the Journal is drawn as the example.
  - There is no icon change, no open gap, and no prompt that arrives by itself.
- **Questions (frame 12):** the diagnostic moves to the Avatar as the first button in the top row, named Questions (never Diagnostic, per the wellness ruling). Its icon is an open ring that closes as answers come in. SEAQ asks one question at a time in the strip, as a physical scene then a short question. The person taps one of four words: Rarely, Sometimes, Often, Almost always. There is no slider. A dot shows for every answered question, never hidden and with no total, and tapping a dot reopens that question.
- **Left rail:** Questions, Harmonics and Boundary across the top. Below them Whole, then the seven seats from Crown to Root. Each row unfurls to its tags, then its challenges. Any number can be open at once, remembered on this device.
- **Seat ring:** three arcs, one per challenge, five steps each. A held ritual keeps its last state. No percent anywhere.
- **The rail drives Summary:**
  - Whole shows the whole being.
  - A seat shows the same reading narrowed to how that seat is forming (his words: "Narrow to the forming of that seat"), closed by what is building and what is clearing there.
- **Summary:** one panel, one word. Header with the SEAQ mark at its upper right, the day control, the SEAQ strip, one page, one row of dots.
- **Running (page 1, where the page lands):** this brings back what the 27 November ruling struck ("no What is running"). His 19 December words override it: "the first thing I see on that summary screen should be a breakdown of what's running me today."
  - It is the full composite of everything running through the person today, in four paragraphs. This is a trial, his words "Let's try 4 paragraphs":
    1. Celestial and psychospiritual.
    2. The stack, parent to child.
    3. Behavior: what it looks like in the person's day.
    4. Mechanics: how the pattern works.
  - It closes on SEAQ's own line saying what it discerns.
  - The placeholder lines are mechanical and precise, and they never instruct: a mirror shows, it does not tell.
  - Whole, Held and CQ sit on one line above it. Today is gone.
- **Whole's pages:** Running, Celestial, Psychospiritual, Stack, Body, Energy, Blueprint. Start shows only on a blank avatar.
  - Celestial is the celestial and how it works through the person, with the birth facts.
  - The five after it are each one composite in text, one level deeper, marked as SEAQ's own.
  - Loop and Path are cut, his words "I don't think we need them". No masks.
- **A new lens each day** (his words "every day the thing updates, it's providing you another lens"): Running names its lens in a chip. A past day shows the lens it used, and the 7 days view marks a lens per day. The rotation is a team pick, and it is open.
- **Day control and history:**
  - Previous day, next day, and Today to come back.
  - A lock on a past day: each day's reading is fixed.
  - A calendar holding the five views: Today, 7 days, 30 days, 90 days, Since beginning.
- **Archive (a lean, his words "Maybe we keep a year's worth and then archive the rest"; ruled device only):** a year stays live and older days move to Archive. Since beginning reads the archive too.
- **Colour only when something is off.** His words: "if something is in line with that, then it probably doesn't get a color" and "warning is root, right? So warning is red."
  - At rest every seat row and notch is neutral.
  - A seat takes its chakra colour (PAL_FIELD in `engine/data/canon.js`) only while something there is waiting or blocked. Frame 9: Third eye indigo, Solar plexus yellow, Root red, each on the row edge, the notch, the figure notch and the raised pattern's ring.
  - The SEAQ ring is Root red because a warning is Root.
  - Progress fills (rings, level dots) stay the one neutral accent, not a chakra hue.
- **The one mark:** every line SEAQ composes carries the icon plus the colour. The person's own words and plain facts are unmarked.
- **Centre:** the avatar alone.

## Team picks (ship flagged unless he answers)

- The SEAQ mark sits at the upper right of the Summary header.
- Questions sits in the strip above Summary, not as a page or over the stage.
- Tap a word for now; speaking an answer comes later, once the privacy line is ruled (asked by four seats).
- The pop-up shows Becoming and Releasing as two steps, and five turn dots at most, with no number. Its Later button is the dismiss.
- Lens rotation: by seat, by pattern, by body place, by the day's celestial, one per day.
- A seat's pages: Running (narrowed), Rituals, Charge, Patterns.
- Whole opened lists every kept trait with its seat symbol (frame 5). What Whole holds when open is still open.
- The ritual source shows only on hover or tap of the ritual name; there is no mark on the row.
- An offered ritual's challenges show in SEAQ's colour, dashed, until Keep.
- On a past day the rail and the figure stay on today.
- Versions open from the read only band on the stage.
- Frame 9 shows Stack under the strip; any page can sit there.
- Example words, rituals, challenges and readings are placeholders.

## Open

- What does a Harmonics button change on the avatar?
- What does Whole hold when opened?
- What are the lenses, and which picks them, SEAQ or the rotation?
- Which pages SEAQ sets up besides the Avatar.
- Tap a word, or speak and SEAQ works it out?
- Is a Complete avatar kept as a past version?
- Does the figure follow a past day?

## Conflicts with the real page

- **The live Avatar left rail** still has the Point picker, the tiles, To release, Your story, Intake questions and Masks. The seat list replaces all of it; the first visit pop-up covers the setup questions.
- **The 27 November strike of "What is running"** is held by `tests/psychepanel.js` D. His 19 December ruling overrides it; the test changes with the build.
- **The build names the voice Source AI** (`srcLineOk`, `srcVetLine`, copy across the app). The visible name moves to SEAQ in the build, not only here.
- **Psychospiritual is not on the real Summary page.** It lives in Root Energetics on the Field.
- **The Reading is one block today.** The four paragraphs and the five deeper pages need it split in `sumStory`. Behavior and Mechanics have no paragraph today.
- **The Summary tab still exists under Embody.** Folding it needs the Analytics precedent.
- **No stored daily record exists** (TDD gap 4). History, Archive and the lenses start the day it ships.
- **`wholeOf` counts days; the rings count challenge levels.** The two are not wired together.
- **The live point picker uses the one word names.**
- **Harmonics and Boundary are switches on the stage today.**

## Conflicts with the Body package

- **The figure is shared.** Glow, flash, selected point and blocked notch are new marks on it.
- **The top row looks like Body's lens buttons.**
- **Point colours are not drawn.**
- **The Body wireframes are 1440 wide;** these are 1600.

## Conflicts with a ruling

- **Never a count against a total:** CQ is shown as a value, so the CQ 100 goal is drawn nowhere.
- **Unpack every symbol:** meanings, the ritual source, the dot names, the lens and "Questions waiting" are on hover and tap only.
- **Red is Root, not a free alert colour:** settled by his words above. The SEAQ ring reads as Root on purpose, and blocked notches take their own seat's colour, so a red notch only ever means Root.

## Not drawn

- Phone width.
- Every hover.
- The history views at full size (insets only).

## Needs a redraw (19 December, later rulings)

- **Harmonics moved to the Body page as a lens.** His words: "It seems like that belongs on the body page as another lens." Frames 01 to 07, 09, 10 and 12 draw Harmonics in the Avatar's top row; the row becomes Questions and Boundary. Boundary stays, his answer "No," to moving it.
- **Answers are spoken.** His words: "By speaking." Frame 12 draws four tap words; it should show SEAQ listening and the heard line on screen.
- **No starting over.** His words: "there's no starting over. Your data stays with you." Frame 10 draws past versions; a finished setup is a state of the one avatar.
- Not redrawn in this pass. `../AVATAR_HANDSHAKE.md` section 8 carries the same list.
