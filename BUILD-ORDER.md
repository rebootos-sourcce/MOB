# Build order to 4 January

Skeleton, 25 December. It is written from `boards/status.json`, the open lines, and the files each builder had open at 07:41 UTC. The eight review seats have not reported yet. Their findings are folded in here as each one lands.

**The goal:** every card a tester needs at 80 percent or above, then the walk at https://atuned.world/validate with nothing broken.

## The rhythm, fixed

1. **One file, one owner.** Work that touches the same file goes to one builder, in one pass. Nobody else opens that file until the pass has shipped.
2. **Push only in the window:** the first 3 minutes of each quarter hour, UTC. Merge and rebuild before it opens.
3. **Two test lanes.** Fast checks run on every publish. Browser tests run one at a time in the shared queue, and only the ones for the files that changed.
4. **Live is done.** The board moves in the same window. He validates in software.
5. **A new idea goes to the backlog,** unless he calls it a P0.

## Why it was slow

Four files were open in three or more builders' copies at once on 25 December. Each of those is a merge somebody has to do by hand, and a rebuild after it.

| File | Copies open at once | Owner from now |
|---|---|---|
| `ui/avatarui.js` | 5: dark look, Insight, close lines, Avatar fixes, and a test repair | Avatar lane |
| `ui/quickrelease.js` | 3: the 18 faults, dark look, morning ritual | Release lane |
| `ui/imprints.js` | 3: the 18 faults, dark look, the phone and re-read pass | Release lane |
| `ui/release.js`, `ui/rit9.js` | 2: the 18 faults, morning ritual | Release lane |
| `deploy.yml`, `MANIFEST` | 7 or more: every builder adds its own test or file | Added at the push, by whoever is pushing |

## The lanes

| Lane | Owns | Cards it closes |
|---|---|---|
| Avatar | `avatarui.js`, `insightui.js`, `questui.js` | Avatar page fixes, The Insight panel, Quests |
| Release | `quickrelease.js`, `release.js`, `imprints.js`, `rit9.js`, `ritual.js`, `summary.js` | 18 faults, Morning audio ritual |
| CQ | `storyui.js`, `hub.js`, `hubsetup.js`, `threads.js`, `qcheck.js` | How CQ listens and talks, CQ and story threads |
| First visit | `onboard.js`, `firstturn.js`, `firstrun.js`, the quiz pages | The first session, MVP |
| Look and sound | `component.js`, `cone.js`, `body.html`, `sound.js`, `map.js` | Two looks, How the pages look |
| Tests and server | the test list, the nightly run, the server | The nightly full test, Lock on code and server, The ring |

## The order

P0 first. Then the card nearest 80 first, because one line can carry it over. Size: small is under an hour, medium is half a day, large is a day or more.

| # | What | Who | Size | Depends on | Moves grade |
|---|---|---|---|---|---|
| 1 | Close the server list, publish the key check, settle the alpha terms | Tests and server | Large | His two settings and one answer | Lock 0 to 100 |
| 2 | Hide or replace the sample quest text | Avatar | Small | None | Quests 84 to 92. Must be done before the alpha opens |
| 3 | Ship the 15 faults already in one batch | Release | Medium | None. It goes before 4 and 9, same files | 18 faults 16 to 100 |
| 4 | Walk the whole path again on the live site, computer and phone | First visit | Medium | 3 and 8 | MVP 92 to 100 |
| 5 | Measure the ring in Safari and Firefox | Tests and server | Small | A Mac for Safari | The ring 75 to 100 |
| 6 | A no to a release keeps nothing, and the setup ring reads the saved record | Avatar | Small | None | Avatar page fixes 71 to 100 |
| 7 | The CQ mark | Look and sound | Medium | One icon sheet from the design thread | Pages look 75 to 87 |
| 8 | The last three parts of the first session, then the two faults from the walk | First visit | Large | 3, for the empty Imprints | First session 70 to 91 |
| 9 | Old stories read again, every page checked on a phone, quiz answers join the account | First visit, with Release for `imprints.js` | Large | 3 | Asked for by 4 January 58 to 83 |
| 10 | The longer memory, then your story handed back and quiet | CQ | Large | CQ's self check, which changes the same check | Threads 80 to 90 |
| 11 | The Insight rewrite, whole on a phone, the seven lights | Avatar | Large | 6 | Insight 50 to 87 |
| 12 | Sort the nightly reds: retire what he retired, fix the rest | Tests and server | Large | 3 and 8, or it is done twice | Nightly 25 to 87 |
| 13 | The dark look | Look and sound | Large | It touches six files from other lanes, so it lands after 3 and 6 | Two looks 75 to 100 |
| 14 | The card that appears, at 0.9 seconds | CQ | Medium | None | Reveal 25 to 100 |
| 15 | The morning audio run | Release | Large | 3 | Morning 16 to 83, and First morning |

## The close-out review, in hand

Eight seats: performance and hardening; flows, gaps and a QA walk; the whole and what to cut; missed opportunities; the felt experience and CQ; motion; sound; and one builder making CQ check itself against the 21 laws and wait through a pause. P0 findings go to the top of the table. The rest go to the lane that owns the file, or below the cut line.

## The cut line, proposed

These move to the beta if row 12 is not started by 30 December. No new building after 2 January: 2 and 3 January are for the walk and what it finds.

- Named tabs with the liquid look.
- Ritual by voice.
- Insight drawn parent to child.
- One picture of the person that all of CQ reads.
- Five step setup for a new person. The three step card is live.
- The dark look, if row 13 is not in by 31 December. The pale look ships.
- The six reading icons, if no sheet arrives.
- The last 7 quest connections.

## Needs a ruling

Nothing blocks the build. His P0 list is on the board.
