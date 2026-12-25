# Build order to 4 January

Version 4, 25 December, 08:15 UTC. Written from `boards/status.json`, the files each builder had open, and the five review seats that have reported: **the felt experience and CQ, missed opportunities, sound, the whole with its cut list, and motion.** Still to come: performance and hardening, flows and QA, and the four seats meeting on getting CQ to an A.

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
| CQ conduct | `engine/qcheck.js`, `ui/srcnod.js`, `ui/talkover.js`, the timing in `ui/storyui.js` | Close-out review |
| CQ memory | `ui/srcface.js`, `engine/threads.js`, the rest of `ui/storyui.js` | CQ and story threads |
| Release (the must-fix builder) | `release.js`, `quickrelease.js`, `imprints.js`, `summary.js`, the front page `funnel/index.html` | 18 faults, MVP |
| Morning | `ritual.js`, `rit9.js`, its own `morning.js` | Morning audio ritual |
| First visit | `onboard.js`, `firstturn.js`, `firstrun.js`, `hub.js`, `engine/practice.js`, the record link in `panels.js`, `funnel/quiz.html` | The first session, Asked for by 4 January |
| Face and stage | `avstagefx.js`, and `srcface.js` once P0d is live | Close-out review |
| Avatar (the page builder) | `avatarui.js`, `insightui.js`, `questui.js`, `engine/data/quests.js`, `kbtable.js` | Avatar page fixes, The Insight panel, Quests |
| Sound (the sound director) | `sound.js`, `intro.js`, `keepalive.js` | Close-out review |
| Look | `component.js`, `cone.js`, `head.html`, `body.html`, `ui.js`, `map.js` | Two looks, How the pages look |
| Tests and server | the test list, the nightly run, the server | The nightly full test, Lock on code and server, The ring |

**Where two lanes still meet.** The owner of the file makes the change, and the other lane hands over the line it wants.

- `ui/storyui.js`: two lanes work in it. CQ conduct ships its timing change first, then CQ memory takes the file.
- `ui/keepalive.js`: the morning copy changed it too. Sound owns it.
- `ui/release.js`: the rest ending belongs to sound's list, and the must-fix builder makes it.
- `ui/component.js` and `head.html`: the listening ring. Look owns them, and takes the change from CQ conduct before the dark look goes in.
- `ui/ui.js` and `ui/map.js`: hovering a line plays notes. Look makes the change, from sound's list.
- `ui/questui.js`: a finished quest is silent. Avatar makes the change, from sound's list.

## The order

**Room kept at the top of the CQ part:** the plan for getting CQ to an A goes above rows 7 and 8 when its four seats report.

P0 first. Then the card nearest 80 first, because one line can carry it over. Size: small is under an hour, medium is half a day, large is a day or more.

| # | What | Who | Size | Depends on | Moves grade |
|---|---|---|---|---|---|
| P0a | The front page button works on a phone. Out first, alone | Release | Small | None | MVP 88 to 92 |
| P0g | The red repeat button moves off the line being said, on a phone. With it, the rest breathes | Release | Small | None | MVP, 1 line |
| P0b | CQ is kind when you name a loss | CQ words | Small | None | CQ talks, 1 of 3 |
| P0c | Being laughed at is never read as good news | CQ guide | Small | None | CQ talks, 2 of 3 |
| P0d | The lens shows only words the person used | CQ memory | Small | None | CQ talks, 3 of 3 |
| P0e | Real quests: one main at three sizes, two side. If the words are not ready by 2 January, the button is hidden | Avatar | Medium | The words | Quests 84 to 92 |
| P0f | The iPhone microphone after the first press. P0 only if a real iPhone confirms it | Sound | Small | One try on an iPhone | None, it guards the MVP |
| 1 | Close the server list, publish the key check, settle the alpha terms | Tests and server | Large | His two settings and one answer | Lock 0 to 100 |
| 2 | Quiz answers join a new account | First visit | Medium | None. Top line of this lane | Asked for by 4 January 77 to 88 |
| 3 | The 15 faults in one batch, two more on Results, a softer end to the rest, and the two health lines on the front page | Release | Medium | P0a | 18 faults 16 to 100 |
| 4 | The dark look. One push, live today or it goes to the beta | Look | Large | It touches six files from other lanes | Two looks 75 to 100 |
| 5 | A no to a release keeps nothing, and the setup ring reads the saved record | Avatar | Small | None | Avatar page fixes 71 to 100 |
| 6 | The avatar shows what each step changed, the end of the first release, then the faults from the walk | First visit | Large | 3, for the empty Imprints | First session 73 to 100 |
| 7 | The pause rule: longer after "and then" and after something heavy, none after a question. The ring stays on "your turn" until the wait is over. A cough no longer stops CQ for good | CQ conduct | Medium | None | Close-out review |
| 7a | The face says which state it is in: light comes in while you talk, is held while you pause, turns while CQ thinks, goes out while CQ speaks. No outline, no blink. Measured with row 7, so a pause never looks like a stall | Face and stage | Medium | P0d, 7 | Close-out review |
| 7b | The avatar holds its old picture, then eases to the new one after a release, once | Face and stage | Medium | None. It closes part of row 6 | First session |
| 7c | One mark in blue on the Avatar page, three pulses and still, not two red ones for ever. Motion stops with Quiet and with the reduce motion setting | Avatar | Small | None | Close-out review |
| 8 | With P0b and P0c: self hate heard, "That says a lot about you" held, "I'm sorry he hit you" let through, a person who died asked about as a person | CQ words, CQ guide, CQ conduct | Small each | None | CQ talks |
| 9 | The sound pass: the intro film turned down, one end sound to a release, three layers given their pitch, Listen dips once | Sound | Medium | None | Close-out review, and 4 nightly reds |
| 10 | The Insight sentences in plain words, then the whole panel on a phone | Avatar | Large | 5 | Insight 66 to 100 |
| 11 | The card that appears, at 0.9 seconds | First visit | Medium | None | 25 to 100 |
| 11a | The results arrive in three beats, and a number that did not move does not animate | First visit | Small | 11 | Close-out review |
| 12 | The morning run as built, started by a button | Morning | Medium | 3 | Morning 25 to 100, and the First morning award |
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
| Performance and hardening | Looking |
| Flows, gaps and a QA walk | Looking |
| The whole, polish and what to cut | Folded in: P0a, P0e, 2, 3, 13, 15, 17, and the cut list below |
| Motion | Folded in: P0g, 7, 7a to 7c, 11a |
| CQ checks itself against the 21 laws | Being built |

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
- One shared set of eight times and five curves for all motion, page change motion, and new particles on the Field.

**Three changes to the reviewer's list.** The cards that appear from nothing stay: he asked for them and picked the 0.9 seconds today. The morning run stays as far as it is built. The dark look gets one push.

**Next to go if the date tightens:** row 18, then the open parts of row 14, then row 11.

**Beta backlog from the review:** did it come back (marked for the first week of the alpha, it needs seven days of use), three to eighteen, your weeks, hearing a sigh by loudness, a volume for CQ alone, music under the morning run.

## Needs a ruling

Nothing blocks the build. His P0 list is on the board.
