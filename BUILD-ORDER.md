# Build order to 4 January

Version 2, 25 December, 08:00 UTC. It is written from `boards/status.json`, the open lines, the files each builder had open, and the review seats that have reported: **the felt experience and CQ, missed opportunities, and sound.** Still to come: performance and hardening, flows and QA, the whole and the cut list, motion.

**The goal:** every card a tester needs at 80 percent or above, then the walk at https://atuned.world/validate with nothing broken.

## The rhythm, fixed

1. **One file, one owner.** Work that touches the same file goes to one builder, in one pass. Nobody else opens that file until the pass has shipped.
2. **Push only in the window:** the first 3 minutes of each quarter hour, UTC. Merge and rebuild before it opens.
3. **Two test lanes.** Fast checks run on every publish. Browser tests run one at a time in the shared queue, and only the ones for the files that changed.
4. **Live is done.** The board moves in the same window. He validates in software.
5. **A new idea goes to the backlog,** unless he calls it a P0.

## Why it was slow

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
| Release (the must-fix builder) | `release.js`, `quickrelease.js`, `imprints.js`, `summary.js` | 18 faults |
| Morning | `ritual.js`, `rit9.js`, its own `morning.js` | Morning audio ritual |
| First visit | `onboard.js`, `firstturn.js`, `firstrun.js`, `hub.js`, `engine/practice.js`, the quiz pages | The first session, MVP |
| Avatar | `avatarui.js`, `insightui.js`, `questui.js` | Avatar page fixes, The Insight panel, Quests |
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

P0 first. Then the card nearest 80 first, because one line can carry it over. Size: small is under an hour, medium is half a day, large is a day or more.

| # | What | Who | Size | Depends on | Moves grade |
|---|---|---|---|---|---|
| P0a | CQ is kind when you name a loss. "I don't know that one" is cut from every statement | CQ words | Small | None | CQ talks, 1 of 3 |
| P0b | Being laughed at is never read as good news | CQ guide | Small | None | CQ talks, 2 of 3 |
| P0c | The lens shows only words the person used | CQ memory | Small | None | CQ talks, 3 of 3 |
| P0d | The iPhone microphone after the first press. P0 only if a real iPhone confirms it | Sound | Small | One try on an iPhone | None, it guards the MVP |
| 1 | Close the server list, publish the key check, settle the alpha terms | Tests and server | Large | His two settings and one answer | Lock 0 to 100 |
| 1a | The pause rule: longer after "and then" and after something heavy, none after a question. The ring stays on "your turn" until the wait is over. A cough no longer stops CQ for good | CQ conduct | Medium | None | Close-out review |
| 1b | In the same pass as P0a and P0b: self hate heard, "That says a lot about you" held, "I'm sorry he hit you" let through, a person who died asked about as a person, and no "Wow, okay" on anything that hurts | CQ words, CQ guide, CQ conduct | Small each | None | CQ talks |
| 1c | The sound pass: the intro film turned down, one end sound to a release, three layers given their pitch, Listen dips once | Sound | Medium | None | Close-out review, and 4 nightly reds |
| 2 | Hide or replace the sample quest text | Avatar | Small | None | Quests 84 to 92. Must be done before the alpha opens |
| 3 | Ship the 15 faults already in one batch, with two more faults on Results and a softer end to the rest | Release | Medium | None. It goes before 4 and 9, same files | 18 faults 16 to 100 |
| 4 | Walk the whole path again on the live site, computer and phone | First visit | Medium | 3 and 8 | MVP 92 to 100 |
| 5 | Measure the ring in Safari and Firefox | Tests and server | Small | A Mac for Safari | The ring 75 to 100 |
| 6 | A no to a release keeps nothing, and the setup ring reads the saved record | Avatar | Small | None | Avatar page fixes 71 to 100 |
| 7 | The CQ mark | Look | Medium | One icon sheet from the design thread | Pages look 75 to 87 |
| 8 | The last three parts of the first session, the end of the first release, then the two faults from the walk | First visit | Large | 3, for the empty Imprints | First session 68 to 92 |
| 9 | Old stories read again, every page checked on a phone, quiz answers join the account | First visit, with Release for `imprints.js` | Large | 3 | Asked for by 4 January 58 to 83 |
| 10 | The longer memory, then your story handed back and quiet | CQ memory | Large | 1a, which goes through `storyui.js` first | Threads 80 to 90 |
| 11 | The Insight rewrite, whole on a phone, the seven lights | Avatar | Large | 6 | Insight 50 to 87 |
| 12 | Sort the nightly reds: retire what he retired, fix the rest | Tests and server | Large | 3 and 8, or it is done twice | Nightly 25 to 87 |
| 13 | The dark look | Look | Large | It touches six files from other lanes, so it lands after 3 and 6 | Two looks 75 to 100 |
| 14 | The card that appears, at 0.9 seconds | First visit | Medium | None | Reveal 25 to 100 |
| 15 | The morning audio run | Morning | Large | 3 | Morning 16 to 83, and First morning |
| 16 | **One group, one builder:** the story goes quiet (your own sentences come back after a release), the line that stopped being heavy, something good you said (its guard first) | Release | Medium, small, small | 3 live, and every P0 live. Not before | None. First on the cut line |

## The close-out review

| Seat | State |
|---|---|
| The felt experience and CQ | Folded in: P0a to P0c, 1a, 1b, 8 |
| Missed opportunities | Folded in: 3 and 16, and three ideas to the beta |
| Sound | Folded in: P0d, 1a, 1c, 3 |
| Performance and hardening | Looking |
| Flows, gaps and a QA walk | Looking |
| The whole, polish and what to cut | Looking |
| Motion | Looking |
| CQ checks itself against the 21 laws | Being built |

**Must not be broken by any of this:** the hello, said once. "Okay" and silence after "shut up". Everything said in one breath arriving as one turn. The exact words of a heavy line, kept with their dates. One sound for each press, and all of them through one volume.

## The cut line, proposed

These move to the beta if row 12 is not started by 30 December. No new building after 2 January: 2 and 3 January are for the walk and what it finds.

- **First to go:** row 16, all three ideas.
- Humour from CQ, unless one real run with it on reads well. The warm lines stay either way.
- Named tabs with the liquid look.
- Ritual by voice.
- Insight drawn parent to child.
- One picture of the person that all of CQ reads.
- Five step setup for a new person. The three step card is live.
- The dark look, if row 13 is not in by 31 December. The pale look ships.
- The six reading icons, if no sheet arrives.
- The last 7 quest connections.

**Beta backlog from the review:** did it come back (marked for the first week of the alpha, it needs seven days of use), three to eighteen, your weeks, hearing a sigh by loudness, a volume for CQ alone, music under the morning run.

## Needs a ruling

Nothing blocks the build. His P0 list is on the board.
