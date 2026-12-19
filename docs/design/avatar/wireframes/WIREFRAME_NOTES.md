# Avatar wireframes: notes

19 December, third pass. Ten frames at 1600 by 1000 in `avatar-wireframes.html`, one PNG per frame beside it. Redrawn to every ruling in `../AVATAR_OPEN_QUESTIONS.md`, later entries over earlier. Shots of the real Summary page, the real Avatar page and the real Insight reading pager are in `ref/`. Greys and the one accent are placeholders, not art direction. Body wireframe style kept.

Frames:

1. `01-blank.png`: blank new avatar, Source AI's first question.
2. `02-loaded-whole.png`: loaded, seats closed with rings, Throat held, Whole selected, Summary on Celestial.
3. `03-crown-open.png`: Crown open (tags then challenges), Summary showing Crown.
4. `04-after-release.png`: after a release, the Solar plexus point and ring step flash once.
5. `05-ideal-self-setup.png`: ideal self setup in the Source AI strip, Keep, Change, Drop.
6. `06-trait-to-ritual.png`: a trait turned into a ritual, one from own setup, one from the Compass, three challenges each.
7. `07-day-history.png`: a past day, the day control, and the five history views plus Archive (insets).
8. `08-whole-pages.png`: Whole's ten pages side by side, each tagged against the real Summary.
9. `09-loop-blocking.png`: the loop, and the sniffer's raised blocking patterns.
10. `10-complete-versions.png`: a Complete avatar and past versions.

## What is drawn, by ruling

- **Left rail top row:** Harmonics and Boundary, one button each, across the full width of the rail. One lit or none.
- **Seat list:** Whole, then Crown, Third eye, Throat, Heart, Solar plexus, Sacral, Root. Closed row: symbol in its ring, the name, the unfurl mark. Open row: tags (traits in their words, unmarked), then each ritual's three challenges, five level dots each. Any number open at once.
- **Seat ring:** three arcs, one per challenge, five steps each. A held ritual keeps its last state: dashed row edge, pause mark, grey steps. No percent anywhere.
- **The rail drives Summary:** Whole selected shows the normal Summary (frames 1, 2, 4, 5, 7, 9, 10). A seat selected shows that seat (frames 3, 6). The selected row is lit and named in a chip in the Summary header.
- **Summary:** one panel, one word. Header, then the day control, then the Source AI strip, then one page, then one row of dots.
- **Day control:** previous day, the day, next day, a calendar for the views. On a past day: the date, a lock (the reading is fixed), and Today to jump back.
- **History views (TDD section 15):** Today, 7 days, 30 days, 90 days, Since beginning, in the calendar.
- **Archive (lean, his words "Maybe we keep a year's worth and then archive the rest"):** a year of days live; older days archived, kept, opened from Archive under the five views. Since beginning reads the archive too.
- **Whole's pages:** Start (blank only), Today, Celestial, Psychospiritual, Stack, Body, Energy, Blueprint, Loop, Path. No Running page, no masks. Chain renamed Path.
- **Dots:** one row, pips only under Celestial (the one page that runs over), each dot named on hover and tap (frame 2). Arrow keys and the remembered page are tagged in the margin.
- **Source AI:** a strip at the top of Summary, never a page. One question per turn, five turn dots in the first pass, no number. Traits one at a time with Keep, Change, Drop. Folds to one line when it has nothing to ask.
- **The one mark:** Source AI's lines, every Reading paragraph included, carry the icon plus colour. Their words and plain facts are unmarked.
- **Copy:** "Read your sentences", "Release", no printed explaining captions, CQ shown as a value with no ceiling.
- **Centre:** the avatar alone.

## Team picks (ship flagged unless he answers)

- **Harmonics and Boundary carry a word beside the symbol,** since the row now runs full width.
- **Whole's ring is seven arcs, one per seat,** each lit as far as that seat's first ritual.
- **Whole opened lists every kept trait with its seat symbol** (frame 5). What Whole holds when open is still to confirm, since pressing it shows the plain Summary.
- **A seat's Summary has four pages:** Today (its ring large, its tags, Source AI's reading of the seat today), Rituals, Charge (the addresses at that seat, a value each, no total), Patterns.
- **The ritual source has no mark on the row.** Ruled "on hover and tap only", read strictly: hovering or tapping the ritual name says From the Compass or Your setup (frame 6). The last pass drew a small mark; it is gone.
- **An offered ritual's challenges show in the Source AI colour, dashed, until Keep** (frame 6). Nothing lands unless Keep.
- **Source AI's proposed seat shows on the figure** as a dashed ring in its colour until Keep (frame 5).
- **On a past day the rail and the figure stay on today;** the seat pressed reads that seat on the past day. Marked open in frame 7.
- **The history views sit behind a calendar button,** not as five tabs; five names do not fit across the panel.
- **Today sits ahead of Celestial** in the dot order, as the page names were listed; Celestial leads the layers.
- **Versions open from the read only band** on the stage (frame 10), not from Summary, since Summary is the daily reading.
- **Example tags, rituals and challenges are placeholders.** Each ritual writes its own three.

## Open

- What does a Harmonics button change on the avatar? Today it opens a sound card, which changes nothing on the figure.
- What does Whole hold when opened?
- Is a Complete avatar kept as a past version? Old pick.
- Does the figure follow a past day when going back?

## Conflicts with the real page

- **The live Avatar page still has the Point picker, the tiles, To release, Your story, Intake questions and the Mask section** in the left rail (`ref/avatar-loaded-insight.png`). The seat list replaces all of it; To release is covered by the sniffer list in the strip, Your story and Intake questions are not placed.
- **The live point picker uses the one word names.** The frames use Root to Crown.
- **Harmonics and Boundary are switches on the stage today,** and the Harmonics card has nowhere to go with the stage holding only the avatar.
- **The real Summary page puts Root energetics in its left rail.** Here it is the Celestial page; on the Avatar page the left rail is the seat list.
- **Psychospiritual is not on the real Summary page.** It lives in Root Energetics on the Field (30 November). Drawn new to Summary.
- **The Reading is one long block today.** Four pages need the parts separable in `sumStory`. The "What is actually running" paragraph becomes the Stack page, not a Running page.
- **The Summary tab still exists under Embody.** Folding it into the Avatar page needs the Analytics precedent: keep TAB.SUMMARY, fold the surface.
- **No stored daily record exists.** `snapshot()` keeps counts, not names (TDD gap 4); history and Archive start the day it ships.
- **Whole today counts every release, reframe and practice day** (`wholeOf`). The rings count challenge levels; the two are not wired together.
- **The Avatar Summary section showed Whole as a percent.** Drawn as a ring.
- **Energetics is still on the tab bar** because it is on the live page.

## Conflicts with the Body package

- **The figure is shared.** The glow, flash, selected point and blocked notch are new marks on the shared renderer.
- **The top row looks like Body's lens buttons.** If Harmonics does not change the figure, one look means two things across pages.
- **Point colours are not drawn.** One accent for every seat; the Body package colours each point.
- **The Body wireframes are 1440 wide;** these are 1600 by 1000, matched to the live shots.

## Conflicts with a ruling

- **"Never a count against a total":** the CQ 100 marker is gone from Today; CQ is a value. The goal of CQ 100 (19 December) is then not drawn anywhere.
- **"Celestial first" against the page order listed:** Today comes before Celestial. Flagged above.
- **Unpack every symbol:** meanings, ritual source, loop steps and dot names are hover and tap only; one hover drawn per frame.
- **Whole row ruling replaced the traits pick,** yet the row still unfurls. Frame 5's open Whole is a pick, not a ruling.

## Not drawn

- Phone width.
- Every hover.
- The 7, 30, 90 day and Since beginning views at full size (insets only on frame 7).
