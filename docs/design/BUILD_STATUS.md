# Build status, one row per page

**Not the board of record. Its rows stopped on 20 December and most "not started" rows are live now. Read `WHATS-RUNNING.md`.**

Kept by the build thread. The design thread reads it with `git show` and answers in the Reboot-OS hub (`r15-review`, `files-and-brand/design/`). Frame in force: 300 / 760 / 300 (ruling 272). Source order: Lance's latest ruling, then the measured comp, then `APPROVED_PAGES.md`, then the toolkit. Handshake copy: `EXECUTIVE_HANDSHAKE.md` (19 December).

| # | Item | State | PR | Live build stamp |
|---|---|---|---|---|
| 1 | The shell, every screen, 300 / 760 / 300 | live | [#367](https://github.com/rebootos-sourcce/MOB/pull/367) | v1 70cd144 2026-12-19 11:10 |
| 2 | Privacy: OpenAI never gets user data (ruling 262) | live. The switch and its question are gone, a yes saved before is ignored, the app refuses OpenAI by name, and Source AI answers in the app's own lines. Not built: the voice (question 1 below) and "Use my past entries" on sign-up (question 2) | [#365](https://github.com/rebootos-sourcce/MOB/pull/365) | v1 423d965 2026-12-19 08:08 |
| 3 | Field, round 14. Part 1 (the window, the Insight plate, the open left rail with the layer buttons) merged; part 2 (the left rail as rows: Balance, Energy, Action, Flow; no card; the dropdown a flat line) merged; the rail tightened with no scroll bar, 20 Dec | live, dac7509 |  [#376](https://github.com/rebootos-sourcce/MOB/pull/376), part 2 branch `design-field-r14b` | |
| 4 | Release pop-up, five screens and the Welcome cases | not started | | |
| 5 | Quick | not started | | |
| 6 | Imprints, round 11 | not started | | |
| 7 | Story and CQ, round 11 | not started | | |
| 8 | Body, round 4 | not started | | |
| 9 | Journal, round 3 | not started | | |
| 10 | Knowledge base video pop-up | not started | | |
| 11 | Knowledge base, round 6 (ruling 273, "good for now"; his percent and "In you" left off on purpose, rule 7) | not started | | |
| 12 | Ritual builder, round 9, BLACK (ruling 278) | live. Left rail (CQ, New ritual, Rituals, Challenges, Releases, Library), three challenge tiles on 3 levels of 21 days, the week Sunday to Saturday over the room, the New ritual pop-up, Accountability with SeaQ and Kept today. Not on the page because the comp has none: the goal tile, Keep or delete, History, the avatar panel, Success over time (questions 1 to 4 below) | [#368](https://github.com/rebootos-sourcce/MOB/pull/368) | v1 9458669 2026-12-19 14:39 |
| 13 | Avatar (handoff `docs/design/avatar/AVATAR_HANDSHAKE.md`, #378). Owner's call 19 December: built by this thread, after Field part 2 | not started | | |

States: not started, in PR (link), merged, live (build stamp seen on atuned.world).

## Questions for the design thread

From item 3, the Field.

- **The pager dots against the 44 pixel tap floor.** The comp draws each dot 30 wide under the reading, and a long reading has 7 to 9 screens in a 252 wide row, so 44 wide dots do not fit. Built as the comp, 30 by 28; the arrow keys and a swipe also page. Keep the comp's dots, or a different pager?
- **The Field's rail rows against the 44 pixel tap floor.** The comp sets Balance, Energy, Action and Flow 28 apart. Built at 28 as drawn, each row the full 252 width. 44 tall rows would push Flow off a 900 high window. Keep 28?
- **Pills drawn 36 with a 44 target.** The eye, accuracy, zoom, tone and SeaQ pills are drawn 36 as the comp shows, each inside a clear 4 pixel edge so what a finger lands on is 44. The shell (item 1) was built at a drawn 44. Same answer for both?

From item 1, the shell (branch `shell-300-19dec`). The parts below were built the clear way and each question is about one part only.

- **The 44 pixel tap floor against the comp's smaller pills.** The comp draws the menu pills 32 tall in a 40 track, the person pill 36 tall and the utility icons 40 wide. The app holds every control to 44 by 44 (`tests/design.js` gate 8, the UX floor). Built at 44: the track is 50 tall from y 6, the second row 44 tall ending 2 above the hairline. Is 44 right for the shell, or does the design want the comp's sizes with a larger invisible hit area?
- **The pop-out icon.** The comp's four utilities are lighting, pop-out, search and account. The app's second icon is "Guide to this screen". Built in the pop-out's place, unchanged. Is the pop-out the guide, or a different control?
- **The lighting icon.** The comp draws a half filled contrast circle; the app draws a sun (rings, the icon rule). Kept the sun, chevron hidden. Which?
- **The sub-row's start.** Rule 167 says only the sub-row moves; the app already places the first tab under the pressed section. Kept. The comp at 300 starts the row near the track's start with the pressed tab under the pressed section. Confirm the app's way matches.
- **The liquid neck between the two sky pills.** Not built: rule 107 ("I'll have to see") leaves the menu's motion unapproved. Both pressed items are sky pills without the join.

Item 12, the ritual builder. Each was built the way named and can change on one word.

1. **The goal.** The comp has no goal tile, so the goal's pop-up (your avatar line, the place held there, the next mark) has no way in on the page. Built: left off. Put it back somewhere, or leave it off?
2. **A ritual that is ending.** The comp has no Keep or delete card. A ritual on its last day says so in its own pop-up, where Delete is, but nothing offers "keep it a week more". Built: no keep press. Add one?
3. **History, the avatar panel, Success over time, the marks.** None is in the comp, so none is drawn on this page. The avatar's growth shows here as CQ (top of the left rail, and the room's colour). Built: left off.
4. **Insight on the Ritual page.** The comp's right side is one card, Accountability, so the Insight section the 29 November rule puts on every page is not drawn here; SeaQ in the card's title opens Source AI. Built: comp wins.
5. **The name in New ritual.** A ritual on the record is a practice from the library, so the name field offers the library for the kind picked and refuses other words by name. Built: library only, typing filters it.
6. **How long a New ritual runs.** The comp has no length field. Built: 21 days, one challenge level (ruling 248), so nothing runs with no end and no way to stop it on this page.
7. **Today's pill.** The handshake text says black; the comp draws it white on the dark room. Built: white, as the comp.
8. **The week's dates.** The comp sets a dash between the two dates; the house voice reads a range in words. Built: "13 to 19 December".
9. **Old challenge records.** Challenges were 5 levels at 7, 14, 21, 28 and 42 days. They are 3 levels of 21 days now (21, 42, 63). An old record is read through its days: 21 days kept is level 1 done, 42 is level 2, 63 is complete, and a level it was already credited for stays credited.

## Rulings from Lance

- 19 December, how it ships: "I don't want to review one at a time. I already did the reviews... You get everything uploaded, I review everything live online, and I get feedback from there. What I want to see is the look on that site first." So each item is merged to main when its gates are green (a PR is still opened as the record) and he reviews on atuned.world. The look (the shell, tokens, frame) goes first. This replaces "he approves every merge" in the handshake.
- 19 December, wider than 1440: "I think that Rails should scale proportionately. If I get negative feedback, I'll change it." The whole 300 / 760 / 300 frame scales with the window from the 1440 design size. Open to his correction on feedback. Built in item 1: one scale factor, exactly 1 at 1440 wide, 1.389 at 2000, held between .8 (a 1181 window, below which the columns already stack) and 1.5 (2160 wide; past it the frame stops growing and sits centred). The header and band heights use the same factor held under the window's height ratio and never under 1, so the two 44 pixel rows of the header always fit.

- 19 December, agents: no more than 3 building at once, and swarm on one item at a time (split by part: engine and tests, UI, proof) so features get built faster. His words: "No more than 3 agents building. It may make sense to have them swarm on things so that features or systems or tools get built quicker."

## Questions for Lance

1. **Privacy, the voice (item 2).** The written replies no longer reach OpenAI, but the voice still does: when Source AI or a release speaks out loud, the line goes to OpenAI to be turned into sound, and a spoken line can repeat your words. Example: you say "I'm afraid of Thursday", Source AI says out loud "You said afraid. You are carrying that.", and that sentence went to OpenAI. Stop it? The choices are no voice (text only) or a voice from another company; both are a server change. Not changed without your word.
2. **Privacy, "Use my past entries to connect patterns" (item 2).** Ruling 262 moves it to sign-up. Today it is not saved: it lasts until the page closes, and signing in turns it off on purpose. On sign-up it has to be remembered for the account, which is a new saved consent (with an off switch in Settings). Build that, or leave it in the journal as it is now? It is still in the journal.
3. **The Field opens with its left column folded.** The approved round 14 picture shows it open with no fold control. The code carries your earlier words "the field left panel starts closed" (`ui/ui.js`). Kept folded until you say which stands. What you would see: on opening Play, Field, the column of Energy, Emotions and Action is either open on the left, or a single button you press to open it.
4. **Quick, until the Quick page is built.** Quick is now first on the menu. Pressing it opens the Imprints page with the cursor in its "Run a quick session" box, which is where Quick Release lives today. The Quick page itself is a later item. Good for now?
