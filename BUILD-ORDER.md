# Build order to 4 January

Version 7, 25 December, 10:00 UTC. Written from `boards/status.json`, the files each builder had open, and all seven review seats, and the plan for CQ: **the felt experience and CQ, missed opportunities, sound, the whole with its cut list, motion, flows with a QA walk, and speed.** Every finding has an owner.

## How we build, from 08:10 UTC, 25 December

His words: "not with this weird process we've been doing."

**What was wrong.** Every builder rebuilt the whole product by hand before each push, in a queue about 40 deep, and ran wide tests in the day. Neither was needed. His rulings of 21 December (307 and 309) already put the full tests at midnight, and the publish run already does the rebuild.

**What replaces it:**

1. Write the change and its own test.
2. Run only that test, the one test for the page touched, and `tests/engine.js` if the engine changed. A P0, or anything that saves, imports, deletes or decides what CQ keeps, also runs that area's own test. Never skip a failing test. Never lower a floor.
3. Do not rebuild by hand and never commit a built file. The publish run builds and commits them.
4. Push in the window: the first 3 minutes of each quarter hour, UTC. Finished small changes go in one push.
5. If the publish goes red on your change, fix it or take it back at once.
6. The night run tests everything at 08:00 UTC. A red there is the next morning's first work.
7. One working copy for each builder.

**The goal:** every card a tester needs at 80 percent or above, then the walk at https://atuned.world/validate with nothing broken.

## The rhythm

- **One file, one owner.** Work that touches the same file goes to one builder, in one pass. Nobody else opens it until that pass has shipped.
- **Live is done.** The board moves in the same window. He validates in software.
- **A new idea goes to the backlog,** unless he calls it a P0.
- **The freeze, the team's pick:** no new page, card or look goes live after 31 December. 1 to 3 January is fixes, words and walking the path.

## Why files need owners

Three source files were open in three or more builders' copies at once on 25 December. Each of those is a merge somebody has to do by hand, and a rebuild after it.

| File | Copies open at once | Owner from now |
|---|---|---|
| `ui/avatarui.js` | 4: dark look, Insight, close lines, Avatar fixes | Avatar lane |
| `ui/quickrelease.js` | 3: the 18 faults, dark look, morning ritual | Release lane |
| `ui/imprints.js` | 3: the 18 faults, dark look, the phone and re-read pass | Release lane |
| `ui/release.js`, `ui/rit9.js` | 2: the 18 faults, morning ritual | Release lane |
| `deploy.yml`, `MANIFEST` | 7 or more: every builder adds its own test or file | Added at the push, by whoever is pushing |

## The lanes

| Lane | Owns | Cards it closes |
|---|---|---|
| CQ words | `engine/srclucid.js` | How CQ listens and talks |
| CQ guide | `engine/cqguide.js`, its fixtures | How CQ listens and talks |
| CQ conduct | `engine/qcheck.js`, `ui/srcnod.js`, `ui/talkover.js`, `ui/ears.js`, the timing in `ui/storyui.js` | How CQ listens and talks |
| CQ memory | `ui/srcface.js`, `engine/threads.js`, the rest of `ui/storyui.js` | CQ and story threads |
| Release (the must-fix builder) | `release.js`, `quickrelease.js`, `imprints.js`, `summary.js`, the front page `funnel/index.html` | 18 faults, MVP |
| Morning | `ritual.js`, `rit9.js`, its own `morning.js` | Morning audio ritual |
| First talk | `engine/hubintent.js`, the typed talk in `ui/storyui.js` | How CQ listens and talks |
| First visit | `onboard.js`, `firstturn.js`, `firstrun.js`, `hub.js`, `engine/practice.js`, the record link in `panels.js`, `funnel/quiz.html` | The first session, Asked for by 4 January |
| Face and stage | `avstagefx.js`, and `srcface.js` once P0d is live | Fixes from the close-out review |
| Avatar (the page builder) | `avatarui.js`, `insightui.js`, `questui.js`, `engine/data/quests.js`, `kbtable.js` | Avatar page fixes, The Insight panel, Quests |
| Sound (the sound director) | `sound.js`, `intro.js`, `keepalive.js` | Fixes from the close-out review |
| Look | `component.js`, `cone.js`, `head.html`, `body.html`, `ui.js`, the rest of `map.js` | Two looks, How the pages look |
| Speed | the publish run, `tools/pack.js`, `envfx.js`, the nerve paths in `map.js` | Fixes from the close-out review |
| Tests and server | the test list, the nightly run, the server | The nightly full test, Lock on code and server, The ring |

**Where two lanes still meet.** The owner of the file makes the change, and the other lane hands over the line it wants.

- `ui/storyui.js`: three lanes work in it, and it is the one file most likely to hold everybody up. First talk ships its P0 first, then CQ conduct its timing, then CQ memory.
- `ui/keepalive.js`: the morning copy changed it too. Sound owns it.
- `ui/release.js`: the rest ending belongs to sound's list, and the must-fix builder makes it.
- `ui/component.js` and `head.html`: the listening ring. Look owns them, and takes the change from CQ conduct before the dark look goes in.
- `ui/ui.js` and `ui/map.js`: hovering a line plays notes. Look makes the change, from sound's list.
- `ui/questui.js`: a finished quest is silent. Avatar makes the change, from sound's list.

## The order

**Tonight, on his word:** "get that MVP as close to 100% as possible." The two phone P0s go first, then the two walks of the live path. Everything that does not move MVP waits behind them.

P0 first. Then the card nearest 80 first, because one line can carry it over. Size: small is under an hour, medium is half a day, large is a day or more.

| # | What | Who | Size | Depends on | Moves grade |
|---|---|---|---|---|---|
| 0 | **Live.** Publishing gets minutes faster: the slow squeeze of a download the site does not serve goes to the night run. First, because it speeds up every other row | Speed | Small | None | Fixes from the review |
| P0a | **Live.** The front page button works on a phone. Out first, alone | Release | Small | None | MVP 88 to 92 |
| P0g | **Live.** The red repeat button moves off the line being said, on a phone. With it, the rest breathes | Release | Small | None | MVP, 1 line |
| P0b | **Live.** CQ is kind when you name a loss | CQ words | Small | None | CQ talks, 1 of 3 |
| P0c | **Live.** Being laughed at is never read as good news | CQ guide | Small | None | CQ talks, 2 of 3 |
| P0d | **Live.** The lens shows only words the person used | CQ memory | Small | None | CQ talks, 3 of 3 |
| P0e | **Live.** Real quests: one main at three sizes, two side. If the words are not ready by 2 January, the button is hidden | Avatar | Medium | The words | Quests 84 to 92 |
| P0f | The iPhone microphone after the first press. P0 only if a real iPhone confirms it | Sound | Small | One try on an iPhone | None, it guards the MVP |
| P0h | **Live.** A typed command, or a plea to stop, never joins the story. "What is my score" is understood when typed | First talk | Small | None | CQ talks, 1 line |
| P0i | **Live.** Intake opens on what is left to do, not on the word Corrupt. The band name moves behind a hover and a tap | Avatar | Small | None | First session, 1 line |
| 1 | Close the server list, publish the key check, settle the alpha terms | Tests and server | Large | His two settings and one answer | Lock 0 to 100 |
| 2 | **Live.** Quiz answers join a new account | First visit | Medium | None. Top line of this lane | Asked for by 4 January 77 to 88 |
| 3 | **Live.** The 15 faults in one batch, two more on Results, a softer end to the rest, and the two health lines on the front page | Release | Medium | P0a | 18 faults 16 to 100 |
| 4 | **Live.** The dark look. One push, live today or it goes to the beta | Look | Large | It touches six files from other lanes | Two looks 75 to 100 |
| 5 | **Live.** A no to a release keeps nothing, and the setup ring reads the saved record | Avatar | Small | None | Avatar page fixes 71 to 100 |
| 6 | **Live, but the last faults from the walk.** The avatar shows what each step changed, the end of the first release, then the faults from the walk | First visit | Large | 3, for the empty Imprints | First session 73 to 100 |
| | **CQ to an A: six moves, in this order.** If they land together nobody can tell which one helped | | | | |
| CQ 1 | The guide for a hard moment reaches the model. The app half is live, the server half waits | Tests and server | Small | **The owner's yes** | CQ as a guide |
| CQ 2 | **Live.** A bad sentence is cut and the rest of the reply is kept. By 26 December | CQ guide | Medium | None | CQ talks |
| CQ 3 | **Live.** Fallback lines that do not sound like a form. By 26 December | CQ words | Small | P0b | CQ talks |
| CQ 4 | A character in place of a rulebook. Built 27 and 28 December, kept off until it wins | CQ conduct | Medium | CQ 1 | CQ talks |
| CQ 5 | **Live.** It remembers the person's own words when it hurts. Built 27 and 28 December | CQ memory | Medium | P0d | CQ talks |
| CQ 6 | One real run, judged by people who do not know which version is which. By 29 December, decided on the 30th. No clear win, and today's words stay | CQ conduct | Medium, then the reading | CQ 1 to 5, and **the owner's yes to spend** | CQ talks |
| 7 | The pause rule: longer after "and then" and after something heavy, none after a question. The ring stays on "your turn" until the wait is over. A cough no longer stops CQ for good | CQ conduct | Medium | None | Fixes from the review |
| 7a | **Live.** The face says which state it is in: light comes in while you talk, is held while you pause, turns while CQ thinks, goes out while CQ speaks. No outline, no blink. Measured with row 7, so a pause never looks like a stall | Face and stage | Medium | P0d, 7 | Fixes from the review |
| 7b | **Live.** The avatar holds its old picture, then eases to the new one after a release, once | Face and stage | Medium | None. It closes part of row 6 | First session |
| 7c | **Live.** One mark in blue on the Avatar page, three pulses and still, not two red ones for ever. Motion stops with Quiet and with the reduce motion setting | Avatar | Small | None | Fixes from the review |
| 7d | CQ asks with the first words heard, and starts again only if the better words differ. The pause before it speaks stays | CQ conduct | Medium | 7 | CQ talks |
| 8 | With P0b and P0c: self hate heard, "That says a lot about you" held, "I'm sorry he hit you" let through, a person who died asked about as a person | CQ words, CQ guide, CQ conduct | Small each | None | CQ talks |
| 9 | **Live.** The sound pass: the intro film turned down, one end sound to a release, three layers given their pitch, Listen dips once | Sound | Medium | None | Fixes from the review, and 4 nightly reds |
| 9a | The Body page opens in about a quarter of the time, and pages open faster on a return visit | Speed | Small | None | Fixes from the review |
| 9b | **The address is live, the music is not.** atuned.world/quiz opens the quiz. The film music becomes its own file on the site | Speed | Small, medium | 0 | Fixes from the review |
| 10 | The Insight sentences in plain words, then the whole panel on a phone | Avatar | Large | 5 | Insight 66 to 100 |
| 11 | **Live.** The card that appears, at 0.9 seconds | First visit | Medium | None | 25 to 100 |
| 11a | The results arrive in three beats, and a number that did not move does not animate | First visit | Small | 11 | Fixes from the review |
| 12 | **Live.** The morning run as built, started by a button | Morning | Medium | 3 | Morning 25 to 100, and the First morning award |
| 12a | **Live.** The first talk: no second hello in the middle, five round sizes in minutes instead of a tick and a cross, a story still on the screen after a reload | First talk | Medium | P0h | First session |
| 12b | The front page: a quiet quiz button on every scene. The prices page: a button on each plan. The mechanism page in the same type as the rest. The rest screen: no word about the allowance, and room on a phone | Release | Medium | 3 | 18 faults, MVP |
| 12c | After the avatar, one last card: what changed, and the time for tomorrow | Avatar | Small | 6 | First session |
| 12d | Empty pages say what fills them, with one button. A dash for CQ leads to the questions | Avatar, with Look for `map.js` | Medium | 4 | None. Every tester meets it |
| 13 | Every page checked on a phone. The Knowledge base opens cut off there today | First visit, with Avatar for `kbtable.js` | Medium | 2 to 6 | Asked for by 4 January 88 to 100 |
| 14 | The longer memory, then your story handed back and quiet | CQ memory | Large | 7, which goes through `storyui.js` first | Threads 80 to 90 |
| 15 | Hide the empty film player. The name of the page is right when Quick is open. One line under CQ's ring until the first story | Avatar, First visit | Small each | None | None. A tester meets all three |
| 16 | Every red test fixed, retired or named. The quiz to first release test green | Tests and server | Large | 3 and 6, or it is done twice | Nightly 40 to 100 |
| 17 | Walk the live path twice, once on a phone and once on a computer | First visit | Medium | Everything above | MVP 92 to 100 |
| 18 | **One group, one builder:** the story goes quiet, the line that stopped being heavy, something good you said (its guard first) | Release | Medium | 3 and every P0 live. Not before, and not after 31 December | None. First to go |

## The close-out review

| Seat | State |
|---|---|
| The felt experience and CQ | Folded in: P0b to P0d, 6, 7, 8 |
| Missed opportunities | Folded in: 3 and 18, and three ideas to the beta |
| Sound | Folded in: P0f, 3, 7, 9 |
| Speed | Folded in: 0, 7d, 9a, 9b |
| Flows, gaps and a QA walk | Folded in: P0h, P0i, 12a to 12d, and the validation list put right |
| Getting CQ to an A | Folded in: CQ 1 to CQ 6 |
| The whole, polish and what to cut | Folded in: P0a, P0e, 2, 3, 13, 15, 17, and the cut list below |
| Motion | Folded in: P0g, 7, 7a to 7c, 11a |
| CQ checks itself against the 21 laws | Being built, on every line and every publish |

**Must not be broken by any of this:** the hello, said once. "Okay" and silence after "shut up". Everything said in one breath arriving as one turn. The exact words of a heavy line, kept with their dates. One sound for each press, and all of them through one volume.

## The cut list, moved to the beta on 25 December, the team's pick

Nothing was deleted. Each is on the board's backlog.

- From the first session: CQ carrying a person through it, and the quiz to first side quest joined up.
- From Asked for by 4 January: Insight drawn parent to child, the five step setup, old stories read again.
- From the Insight panel: the merged page, the seven lights, the named tabs.
- From How the pages look: the six reading icons, the CQ mark.
- From the nightly test: the seven unused tests, the Journal marks test.
- From the morning run: anything not already built, such as asking CQ to start it.
- The film tile until there is a film, the loop drawn as a ring, one name for the guide on every page.
- CQ's good news line (`CQG_LIGHT`) stays off. It would still allow a joke on some sad lines. The fix is `cqgGlad` in `engine/cqguide.js`, and turning it on also needs a real model run.
- One shared set of eight times and five curves for all motion, page change motion, and new particles on the Field.
- Fewer choices on each page. Slower pages with 60 stories, and work done on pages where nothing moves, wait too. Two parts come before the freeze: the left groups folded on an empty page, and whole button names at 1280 wide.

**Three changes to the reviewer's list.** The cards that appear from nothing stay: he asked for them and picked the 0.9 seconds today. The morning run stays as far as it is built. The dark look gets one push.

**Next to go if the date tightens:** row 18, then the open parts of row 14, then row 11.

**Beta backlog from the review:** did it come back (marked for the first week of the alpha, it needs seven days of use), three to eighteen, your weeks, hearing a sigh by loudness, a volume for CQ alone, music under the morning run.

## Needs a ruling

- May the CQ guide be merged on the server? Yes, or CQ 1 stays half done.
- May the team spend one real run of CQ, at most 180 short calls? Yes, or CQ 4 and CQ 6 stop and today's words stay.
- If the new character clearly wins, may it go live without asking again?

Nothing else waits on these.
