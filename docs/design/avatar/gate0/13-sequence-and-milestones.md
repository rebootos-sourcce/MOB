> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# 13. Sequence and milestones

**Gate 0 outcome.** On 24 December he said: "Just get the logic and the system set up, and we'll figure out what the content is later on." The full words are in `14-risks-and-owner-decisions.md`. The logic starts now. Content no longer holds it up.

## The system build, now

Built in the engine with headless tests. The only thing a person can see is sample quest text, behind one switch, so he can check the wiring on the live site.

| # | Step | Depends on | Done when |
|---|---|---|---|
| 1 | A build that keeps saved parts it does not know. Published alone and first | Nothing | N3 and N4 are green and it is live by a green publish |
| 2 | Quest definitions and enrolment, kept with the practices | 1 | The life of a run in `07` passes headless |
| 3 | The primary two reader | The tie fix below | A tie never yields a false primary |
| 4 | Placeholder definitions, marked as placeholder in the data, behind one switch that is on now | 2 | Each reads plainly as a sample, and the switch hides them all |
| 5 | The headless acceptance tests | 2, 3 and 4 | Each shown failing first, then green |
| 6 | Every connection proven: `tests/questwire.js` and the table `WIRING.md` | 2 to 5 | Each join is marked connected and proven, connected with no surface yet, or not connected |
| 7 | Sample text hidden or replaced | 4 | **Before 4 January** |

- **No code yet writes a quest into a person's saved record.** That waits for step 1 to settle and for the two tabs fix, which must cover the practice store.
- Hours for steps 2 to 7 were not estimated by the reviews.

## The faults, also before 4 January

Hours are the reviewers' estimates. The technical seat counted agents' hours, mostly test time. QA counted one engineer's working hours. Where both gave a figure the range covers both.

| # | What | Who | Size | Hours | Depends on | Done when |
|---|---|---|---|---|---|---|
| 1 | Step 1 above, the keep rule | System builder | Small | 1 to 2 | Nothing | As above |
| 2 | Two tabs never lose work: stories, rituals, challenge days, points, marks, intentions and plans | Two tab builder | Medium | 6 to 9, with its test | Agrees the save path with line 1 | N1 is green both ways round |
| 3 | Ties and blanks name nobody | Second builder | Small | 1 to 3 | Nothing | N2 is green |
| 4 | "Suggested" becomes "You could start with" | Second builder | Small | Up to 1 | Nothing | `tests/hub.js` holds the new words |
| 5 | A guessed body place is not sent to the AI | Second builder | Medium | 2 | `day-reading-model`, that part only | No place said, none in the request |
| 6 | A no to a release writes no thread | Talk fixes builder | Small | 1 | `sniff-fix-gates` merged | Say no, threads unchanged |
| 7 | Push `setup-in-the-talk` and `day-reading-model`, which exist on one machine. No merge | Their owners | Small | Under 1 | Nothing | GitHub shows both |

- **Already done:** the four Quick Release tests, `47f4d1cdd`.
- **Total:** about 12 to 19 hours. Intentions and plans were added to line 2 after its hours were given, so it may run over.
- **Lines 1 and 2 touch the same save path** (`engine/schema.js`) and two builders hold them. Line 1 lands first, then line 2 takes it in.
- **If time is short:** 1, 2 and 3. If only one, 2, because it is the only one where a person loses work and is told it was saved.
- **If the story half of line 2 is not green,** the rest ships alone and the story half waits for a rested pass.
- **After line 2, if there is room:** the same join for two devices, 1 to 3 hours. The switch is off, so no tester can meet the fault.
- **Not on the list:** removing Skip. His ruling is that it stays.

## After 4 January: what a person sees

| Stage | Handshake gate | What | Size | Needs first | A person can see |
|---|---|---|---|---|---|
| 1 | Gate 1 | The app that reads the new parts, device join, receipts in the export, the daily rule on the record | Large | Two tabs, keep rule | Nothing new |
| 1b | Part of Gate 4 | "Then and now" on the avatar | Not sized by the reviews | A drawing he likes | Their own change |
| 2 | Part of Gate 3 | One hand written main quest, its screen, chosen level, stop and swap, "Has it shown up in your life?" | Large | Stage 1 settled for two weeks, one approved text | One quest |
| 3a | Part of Gate 2 | How the stack below an archetype holds it back, drafted from the engine and corrected by him | Not sized, paper | Can start any time. Ahead of the kits | Nothing |
| 3b | Gate 2 | The primary two, all twelve present, a stored yes or no, setup that knows skipped from not answered, three kits, then nine | Large | Stages 2 and 3a | Their two, and the twelve |
| 4 | Rest of Gate 3 | Side quests that open on a completion. The joined read. CQ offers a quest with its reason. Quests CQ writes, last | Large | Stage 2, what the bump is, a list of side quests | Offers that ask |
| 5 | Gate 4 | Archetype achievements, three poses, Summary moves last | Large | Stage 4 | Marks and art |
| 6 | Gate 5 | All 22 tests and the added ones, privacy, speed, phone, then he walks it | Large | All | |

**The critical path for the system:** keep rule, two tabs, quest logic, the reader, then the writer. **For what a person reads:** the stack draft, then kits and quest text. The two paths no longer wait for each other until stage 2.

**This order departs from the handshake,** which puts twelve kits before quests. It is the team's pick. The team calls it a season of work and not a week. No dates are given, because none was estimated.

## Not doing

- Any sample text left showing once the alpha opens.
- Progress meters on archetypes, painted archetype art, a quest server, a second achievement system, a second map of the stack.
- Anything on Energetics.
- Bringing back the old archetype wheel.
