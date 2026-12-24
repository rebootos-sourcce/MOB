# CQ reconciliation, Stage 1

24 December 2026. Yuki Brennan, systems.
**Baseline:** MOB `72756a5c2` (origin/trunk, unchanged when this was written). Docs branch `a219fe5c5`; its four hub specs are identical to trunk's. Server read at Reboot-OS origin/main (`atuned/server`, last change `d2e74d01`).

**How checked.** I read the code, searched who calls each function, and ran `hubIntent`, `parseStory` and one lookup in the headless engine. I opened no browser, no live site and no live model. "Tests" names a file that touches the system. It does not say the file passed.

**The short version.** Most parts exist. What is missing is the joins: CQ does not know what the hub just did, a release is not tied to the story it came from, and nothing comes back later to ask. Do not build new engines.

## 1. The matrix

All paths are under `atuned_src/`. "Result" is blank until the test run, still going, is finished.

| System | Spec that wins | Files and real call path | Status | Depends on; rule conflict | Tests | Result | Decision | Accept when |
|---|---|---|---|---|---|---|---|---|
| Hub and intent | DECISIONS "The hub", 22 Dec; then FINAL-CQ-HUB-SPEC | Speech: `srcMicDoor` (`ui/storyui.js:9948`). Typing: `srcChatSend` (`:6381`). Both call `hubTry`, then `hubIntent` | Partly. 31 of 34 lines I tried return nothing (most are asks a person would make) | All writers; spec cuts delete by voice (C2) | hub, hubintent | | Enhance | The 34 lines (`scratchpad/p72.js`) get a right answer or an honest no |
| Flows | TOPLEVEL-SYSTEMS, piece 1 (team) | `engine/cqflow.js` only reads numbers. The steps live in `ui/hub.js` `HUB.armed` | Wired for quick release only | Hub | hub | | Enhance, no new engine | A second job uses the same arm, yes and save steps |
| Page cards | Same | `engine/cqplug.js`; one card registered, the avatar (`ui/avatarui.js:4178`) | Partly, 1 card | Hub | hub | | Enhance one page at a time | Each new answer comes from the page's own reader |
| Threads (where we left off) | DECISIONS 19 and 22 Dec | `engine/threads.js`; recorded and pinned at `storyui.js:2447-2460`, offered at `:2432`, answered at `:4958` | Wired. A release never closes one | "Thread" also means other things (C6) | threads, threadpin | | Enhance | A released thread is not offered as open |
| Same person seen again | None; code header only | `engine/srcthread.js`, called at `storyui.js:3250` for a line about past entries | Wired in the scripted path. Not in the model's notes | History permission | srcthread | | Merge into the thread row later | One "thread" reader feeds CQ |
| Sniffer | ADDENDUM-curiosity (replaces the happy word veto) | `engine/sniff.js` `parseStory`; called by story, release, hub, quick release. Good news read by `engine/light.js` | Wired. "Butter" makes nothing. "Daughter passed her test, proud and tired" gives light and no weight | Lexicon | sniffrecall, engine | | Repair body words | "My upper left shoulder hurts" stops reading as four heart patterns |
| Voice intelligence | None wins; pilot code | `engine/voice_intelligence.js`. Only `srcConfirmedStoryAddresses` runs in the app (`storyui.js:3244`). `srcVoiceIntelligence`, voice sniffer, narrative and charge cycle are reached only through the bus | Built, unused apart from that one | Bus | source-voice-* | | Defer | No second reader of the same words |
| Evidence bus | R001 section 2 says it is not the integration | `engine/source_evidence_bus.js`. Nothing in the app calls it; export and tests only | Built, unused | R003 gate 2 asks to unify it (C5) | source-evidence-bus | | Defer | `evLedger` stays the one ledger |
| Evidence and correction | R001 4.1 for the states; code is `engine/evidence.js` | `evLedger` and `evVerdict` called from `storyui.js` (`:6230`, `:6594`); kept at Commit | Wired in Story. Not in the notes sent to the model | Server prompt calls every note "true and theirs" | evidence, srcchat | | Enhance | A rejected reading is never in the next notes |
| Notes to the model | DECISIONS 21 and 22 Dec | `srcPersonBriefNow` (`storyui.js:4894`) to `srcPersonBrief`, then the server | Wired, with four wrong facts, see T2 | Name goes (C4) | personbrief, listening | | Repair | Every fact in the notes is on this person's record |
| Conversation memory | DECISIONS 22 Dec, one thread | Last 8 messages on both sides (`talk.js:531`), plus up to 4 earlier pieces of the pinned story | Partly. Hub turns are never added | 1,200 character cap | threadpin | | Enhance | "What did you just do?" is answered right |
| Speech in | TECH, 22 Dec (team) | Browser recogniser; aborted while CQ speaks (`stHush`). Pause is now 650 ms, plus 700 for an open sentence | Partly. You still cannot talk over CQ. No `getUserMedia` in this file | One audio owner | talkheard, talkturn | | Repair | See T1 |
| CQ, DQ, SQ | DECISIONS "One CQ formula" | `engine/compute.js` `cqSum`, laws over 210; `CQ_MODEL=2` | Wired. Hub cannot say either number when asked; DQ is said only after a release | R001 formula (C3) | cqunified, engine | | Preserve | No change to the arithmetic |
| Quick release | DECISIONS 22 Dec | `hubQuick`, `qpgRun`, `hubBegin`, `hubRunEnd`, `hubRestDone`, `hubWhatChanged` | Wired end to end from talk | Allowance | hub, quick-release-* | | Enhance | The receipt carries the story it came from |
| Full release | Same | `ui/release.js`; `rcptWrite` with `entry` | Wired on its page. CQ cannot start one | Allowance | release*, relwire | | Defer to after Stage 3 | A yes starts it and one receipt lands |
| Receipts | `engine/capture.js` | Written by both releases after the save; `rcptOf` reads by profile | Wired. Quick release always writes `entry:null` (`ui/quickrelease.js:963`) | Browser store, not the record | hub, relwire | | Repair | See S2 |
| Return check | CQX item 3 | `traceReturnCheck` needs receipts. No caller passes any | Built, never fed | Receipts | cqx, trace | | Repair | See S4 |
| Ritual and practice | Practice and ritual trace TDD | `engine/practice.js`; writers `ritStartPlan`, `ritMarkOn` (`ui/ritual.js`). Hub reads today's step and can add an affirmation | Partly from talk | `ritLog` toggles, so asking twice erases | practice, hub | | Enhance | Asking twice never unmarks a day |
| Avatar | DECISIONS 22 Dec, "the avatar" | Hub reads next release, challenges, release at one point | Wired, read only | | hub, avatar* | | Preserve | |
| Points and achievements | Points TDD v3 | `engine/achieve.js`, `progress.js`; settled on save (`engine/schema.js:715` on); shown by `ui/achievements.js` | Wired on the page. CQ cannot say it | | achievements, engine | | Enhance, read only | CQ's answer matches the page |
| Archetypes and domains | DESIGN-archetype-questions; `archexpr.js`, `archdom.js` | Called by Analytics, Insight, Trace, Birth. The notes carry the chosen stack | Wired on pages. Default stack is sent as fact | | engine, insight2 | | Repair in T2 | "Not set yet" when nobody chose |
| Daily summary | Daily mirror TDD | `dlyLive` (`ui/daily.js:74`), read by the hub's "what changed" and the notes | Wired. "Give me my morning summary" is not understood | | daily, dailyui | | Enhance later | Says the page's own lines |
| Trace graph | Trace graph TDD | `traceFromRecord`, used by avatar, character, Insight, summary | Wired on pages, not in talk | | trace, tracesummary | | Preserve | |
| Body place | DECISIONS 22 Dec | `srcPlaceTell` through `stPlaceTellNow` (`storyui.js:1850`); a yes is kept at Commit as `entry.placed` | Wired. After the yes, no release is offered | Side and upper back are not in the table | releaseplace | | Enhance | See S1 and T7 |
| Celestial | R001: a lens, never a cause | `engine/astro.js`, `numerology.js`, shown on Summary | On pages only. CQ cannot answer it | Stage 5 | ownbirth, engine | | Defer | |
| Notifications | His earlier ruling, quoted in `ui/remind.js:3` | In-app card only. Server has push tables and code; the app never uses them | In-app wired | R001 wants push and SMS (C7) | remind | | Defer | |
| Delete a story | DECISIONS 22 Dec | `j3Delete`, `j3PutBack` (`ui/journal3.js`) | Wired by hand, with put back. No voice | Leaves the thread phrase behind | storydelete | | Enhance | See T8 |
| CQ exam | Team | `tools/cqexam.js`, six talks | Works by hand; in no workflow. It assumes the server keeps 6 messages; it keeps 8 | Real run spends your model key | itself | | Repair | `--gate` runs on every deploy |

**Earlier findings that no longer hold:** old entries raised unasked, no-question flag after every question, lost words on restart, "how many lines", "congratulations", challenges, root release. All changed in code since 22 December.
**Still true:** hub answers few plain requests, tied laws and default stack sent as fact, talk is only a draft until Commit, "heaviest" is worked out two ways (`hubHeaviest` by address, the notes by feeling), mic shut while CQ speaks.

## 2. Conflicts

Picked by the team. Say so if any is wrong.

| # | One side | Other side | Pick |
|---|---|---|---|
| C1 Stop after the matrix | Handshake: "Stop for owner review of the matrix before implementation" | R003: "Proceed automatically through gates 1-3". Owner, 24 Dec, relayed: "Nah, let's keep it agile and loose." | **Stop.** The owner sent the full brief again after that, so the map waits for his review before any building |
| C2 Delete by voice | FINAL spec: "**Cut:** billing, deletion and sharing by voice" | Owner, relayed: "Yes, delete by voice" | One story, one yes, with put back. Never the account. Not in DECISIONS.md at the baseline; add it |
| C3 The formula | R001: "(Intention x Integrity) / Resistance" | DECISIONS: "SQ is a lever on CQ, never a divisor" | Arithmetic does not move. The formula stays as teaching words |
| C4 Name to the model | FINAL spec, "Never: Name, email, ids" | Owner, 22 Dec: "The first name goes to CQ." | First name only. Rest stays out |
| C5 Evidence bus | R003 gate 2: unify "evidence bus" | R001: these "must not be described as the completed CQ integration" | Use `evLedger`. Leave the bus alone |
| C6 One word, four meanings | `threads.js`: a place you left off | `srcthread.js`: same person again; `evThread`; the question bank | On screen "thread" means only the first |
| C7 Phone messages | `ui/remind.js`: "never a phone push: that was his ruling" | R001: push and SMS | In-app only. Stage 5 at the earliest |
| C8 Recording a thread | R001 and R003: confirm first | `thrRecord` writes a short phrase with no yes | Keep. It is a bookmark in this browser. Stories, releases and rituals need a yes |

**His to settle, one:** merging to the live site.
- His pasted brief: "Do not merge or deploy production changes without authorization."
- His ruling of 4 December: "No approval needed to merge or deploy gate-clean work, ever."
- Options: (a) each task goes live when its tests pass; (b) tasks wait on a branch until he says go.
- **Our pick: (a)**, because he reviews on atuned.world and wants it loose. It needs his word, since the brief is newer. Neither building nor publishing starts until he answers. Delete by voice (T8) was approved on its own and is being built, unpublished.

## 3. The tasks, in order

Each ships alone. S is small, M is medium. No saved-record change and no version bump in any of them.

### Stage 2: talking to CQ

| # | Task | Where | Pass test | Size |
|---|---|---|---|---|
| **T1** | **Let him talk over CQ.** Own the mic with echo removal, keep it open, and stop CQ after 250 ms of his voice | `storyui.js` `stHush`, mic start | "Stop, you're repeating me" said over a line: CQ quiet within 300 ms and the words are sent. 10 minutes on laptop speakers: CQ never interrupts itself | M |
| **T2** | **Make the notes true.** Four fixes, below | `srcPersonBriefNow`, `sumTalkStack` | Two profiles: neither sees the other's release. Tied laws: no "lowest". Default stack: nothing said. Three-pattern release is named | S |
| **T3** | **Answer "what's my CQ", DQ, lowest laws, archetype, points** with no model | `hubintent.js`, `hub.js`, page readers | Ten asks, each equal to the page or "not set yet". 200 story lines trigger none | S |
| **T4** | **Keep the talk.** "I'm done", "save this", "remember that" in ordinary talk asks "Keep this?" | `hubIntent`, `hubStoryEnd`, `stCommit` | Yes: exactly one entry. No: none. Said twice: still one. Mid-release: not taken | S |
| **T5** | **CQ knows what it just did.** Last hub result goes in the notes as one line | `hub.js`, `srcPersonBrief` | After a release: "what did you just do?" is right. After a failed save it never says done | S |
| **T6** | **Turned down means gone.** Leave rejected and corrected readings out of the notes; server line changes from "true and theirs" to say which are guesses | `srcPersonBriefNow`, `talk.js:446` | Say no to a reading: absent next turn, after reload, after a profile switch | S |
| **T7** | **Body words.** Upper back, shoulders, jaw, stomach. "Hurts" alone is not grief | `sniff.js`, one table | 30 pain lines: right place or it asks. None guessed. No doctor line | M |
| **T8** | **Delete a story by voice.** Name it, one yes, put back works. Its thread phrase goes too | `hub.js`, `j3Delete`, `threads.js` | Wrong or unclear story: it asks. No yes: nothing. After: charge off, thread never offered | S |
| **T9** | **Open every page** | `HUB_SURFACE`, `HUB_TAB` | Every page in `TABDEF` and `TABEXTRA` opens by name; the test reads the list, not a number | S |
| **T10** | **Ritual by voice:** add a step, mark today done | `ritStartPlan`, `ritMarkOn`, never `ritLog` | Asked twice: still marked. Failed save says so | M |
| **T11** | **Exam on every deploy.** Correct 6 to 8, add `--gate`, log pause to first sound | `tools/cqexam.js`, `deploy.yml` | Seen failing on an older build, passing on the new one | S |

**T2, the four wrong facts:**
1. "Last release" reads every profile's receipts, not this person's. `storyui.js:4911` uses `rcptRead().rows` with no profile check. **Another profile's release can be told to CQ as his.**
2. A receipt holds a list of places. The same line looks the whole list up as one, so any release of two or more loses its name (confirmed in the engine).
3. All laws equal still gives three "lowest".
4. The default root, domain and archetypes go out as his. The record already marks them `from:'default'`.

**Date to watch:** the current talk model is due to stop on 14 January 2027, per the server's own note. Which model is live is set in Cloudflare; I could not see it. Run T11 before switching.

### Stage 3: one path, end to end

| Step | Works today? | What is left |
|---|---|---|
| He tells a story | **Yes** | T4, so ordinary talk can be kept |
| CQ picks up a thread | **Yes**, pinned and offered | Nothing |
| CQ names it, "Does that fit?", his yes | **Yes**, after two answered questions | **S1.** After the yes: "Release it?" Then the quick release flow with that pattern already chosen. Pass: yes, 25, yes starts it; any no starts nothing |
| Release | **Yes, since 22 December**: how many, one yes, run | Nothing |
| Receipt | **Yes**, but not tied to the story | **S2.** Keep the story first, then put its time in the receipt's existing `entry` field. Pass: receipt opens the right story; retry writes one |
| Rest, "What changed?" | **Yes, since 22 December**; DQ before and after comes from the receipt | Nothing |
| Thread closes | **No** | **S3.** A finished release rests its thread. Stopped early leaves it open. Pass: "what were we on?" is right in both |
| Follow up another day | **No.** The check exists and is never handed receipts | **S4.** Pass receipts in; next visit CQ asks once, "Last time you released resentment. How is it now?" Pass: once only, silent after a no, never on the same day |
| Progress | **Partly.** Points settle on save; CQ says DQ only | **S5.** On "how am I doing?", CQ says DQ and points from the page readers. Pass: same numbers as the pages |
| Whole path | **Not run as one** | **S6.** One browser test, told by voice, with a no, a stop, a repeat, a failed save and no network at each step |

Build S1, S2, S3, S4, S5, S6. S1 can start straight after T4. Stages 4 to 7 wait.

## 4. Not verified

- Anything on atuned.world, a phone, or the live voice and model.
- How long a turn takes now. The 3.1 second middle figure is from his 22 December recording, before the fixes.
- Whether the two-profile release leak has happened to a real person. It is read from the code, not reproduced in a browser.
- How often a good reply is still held and replaced by the stock line. T11's real run would show it, and it spends his model key.
- The full text of each older TDD. I read their headers and the rulings that beat them, and took status only from code.
