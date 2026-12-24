> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# Gate 0 package, the handshake back

For Lance. 24 December 2026. **Start with `TEAM-THOUGHTS.md`. It is one page.** Everything else is for the engineers.

## Gate 0 outcome

He gave the go-ahead: "I don't know. Just get the logic and the system set up, and we'll figure out what the content is later on. I don't want to get hung up on missing content. You can generate temporary ipsum lorem content if you want for now."

**The team's reading:** build the logic now, in the engine, with headless tests. Content comes later and holds nothing up.

He added: "Yeah, I want to make sure that all the schema, foundation, logic systems, information architecture, that everything's wired and connected." The builder owes a wiring test and a table, `WIRING.md`, in this folder.

Asked if placeholder quest text should show on the live site so he can check the wiring, he typed: "Yes." It shows behind one switch, reads plainly as a sample, and is hidden or replaced before 4 January.

All five of the review's questions were answered the same day. See `14-risks-and-owner-decisions.md`.

| File | What it is |
|---|---|
| `TEAM-THOUGHTS.md` | The one page |
| `01-executive-reconciliation.md` | Verdict, conflicts, where the reviews disagreed |
| `02-requirement-matrix.md` | All 97 rows |
| `03-subsystem-inventory.md` | What exists |
| `04-architecture-current-and-proposed.md` | Both diagrams and the dependencies |
| `05-first-user-journey.md` | From quiz to first quest |
| `06-archetypes-and-sub-avatars.md` | The twelve, the primary two, the stack beneath them |
| `07-quests-on-the-practice-store.md` | Quests |
| `08-progression-and-achievements.md` | Marks, points and the four states |
| `09-summary-migration.md` | Folding Summary into Avatar |
| `10-schema-migration-and-contracts.md` | The record, release order, rollback, export, tabs and devices |
| `11-gameplay-and-visual-progression.md` | Screens and art |
| `12-acceptance-and-regression.md` | Tests and the baseline |
| `13-sequence-and-milestones.md` | Order and sizes |
| `14-risks-and-owner-decisions.md` | His words, the open items, risks |
| `reviews/` | Six of the seven review files, unchanged under one added line. They were written before his answers, so `14` wins. The seventh is `../AVATAR-QUEST-PLAN-20261224.md` |
| `evidence/` | Three scripts that show the main faults and the quest run |

## Sources

| What | Where | Commit |
|---|---|---|
| The handshake | `docs/design/avatar/CQ_AVATAR_QUEST_EXECUTIVE_HANDSHAKE_20261224.md`, branch `docs/avatar-cq-executive-handshake-20261224`, pull request 420 | `6b7e6b910` |
| CQ documents | `docs/cq-hub/`, branch `docs/cq-unified-intelligence-20261223`, pull request 417 | `a219fe5c5` |
| App, pass one | MOB `trunk` | `d17d22a10`, `d54e309a7` |
| App, pass two | MOB `trunk` | `28445abe9` |
| App, scripts and Quick Release tests run again | MOB `trunk` | `63fa29203` |
| Server | Reboot-OS `main` | `369a3a47`, `9d2fe168` |
| Challenge engine | Pull requests 368 and 372 | `94586691f`, `b201dc0fe` |

All nine commits the handshake names are on trunk. The documents it lists were found, in `docs/design/`, `docs/design/avatar/` and the repository root. Pull requests 417 and 420 stay open. Nothing here merges or closes them.

## Not done in Gate 0

- Browser tests, server tests, a phone, a real account, the live site.
- Drawings of the quest screen, the page of twelve and "then and now".
- Any kit, quest text, level preview, list of side quests, or the stack draft.
- The full list of Summary items and callers.
- A full list of files other builders hold. The known clashes are `ui/hub.js`, `ui/storyui.js` and now `engine/schema.js`.
- The request shape for a quest CQ writes.
- The three CQ documents on pull request 417 were not reconciled line by line. One reviewer says he did not read them, and the others do not report a full read.
