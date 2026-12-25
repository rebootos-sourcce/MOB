> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# 12. Acceptance and regression

## The baseline, as QA read it

Read on trunk `28445abe9`. The full table by test is in `reviews/P2-QA-INNOVATION.md`.

| Read | Count |
|---|---|
| `engine` | 9660 passed, 2 failed |
| `cascade` | 28 passed, 0 failed |
| `insightread` | 457 passed, 0 failed |
| Tests that ran to the end with a count | 43 |
| Checks across those 43 | 16928 passed, 2 failed. `engine` runs some of the others inside itself, so some are counted twice |
| Quick Release `plan`, `lifecycle`, `response`, `native-safety` | All four crashed, no count |

The two failures are help text: "account id" and "cq talk" are more than one sentence, and "harmonic speakers" is too long.

**Changed since.** `2dd801a8f` broke the four Quick Release tests' own setup. `47f4d1cdd` mended it. Run again at `63fa29203`: `plan` 89, `lifecycle` 220, `response` 56, `native-safety` 24, all with 0 failed. The rule S6 surprise was the test's own bad line, which the same commit rewrote. The rest of the baseline was not run again at the newer commit.

**Not run:** every browser test and the server's tests. The board's last night run read 2,574 passed and 76 failed.

**The daytime publish is not proof.** It runs `trunksmoke`, `revisit` and CQ's exam. It does not run the engine tests or the Quick Release tests.

## The 22 tests in the handshake

"Yes" means a test exists that would prove it. (browser) means it was read and not run.

| Id | Proved today | By what | Still to write |
|---|---|---|---|
| A01 first entry, one avatar | Partly | `funnel`, `firstrun`, `journey2` (browser) | New person, both questions, reload: one record, one avatar, both answers |
| A02 imported quiz | Partly | `recordlink` (browser), `engine` | Import, open setup: no quiz question asked again |
| A03 setup resumes | Partly | `journey`, `avr14` (browser) | Answer one, skip one, leave one, reload: three states, ring back |
| A04 all twelve present | No | | Blank record opens all twelve, no meter on any. A no is not offered again |
| A05 kit version | No | | Edit a kit: an accepted plan shows the old words |
| A06 one release, two archetypes | Partly | `capture`, `relhit`, `engine` | Send three times: one receipt, one point, both show it |
| A07 unrelated act | Partly | `engine` | Unrelated release at the same point: not lived |
| A08 no enrolment by itself | Partly | `engine`, `achievements` (browser) | Offer, decline, reload: nothing enrolled, only the no is kept |
| A09 person picks the level | No | | Pick 3, then 1: days the same, CQ silent, milestones unmoved |
| A10 big change needs a yes | Partly | `practice` | Decline: old plan runs. Accept: old version and days remain |
| A11 pause, resume | Partly | `engine`, `achievements` | Pause on day 7, reload, resume: day 7 |
| A12 finished is not lived | No | | Finish, say nothing: not lived. Say not yet: still finished |
| A13 mark stays | Partly | `engine` | Earn, let the pattern return: mark stays, reading moves |
| A14 correction stays in the quest | No | | Correct in quest A: Imprints and quest B are the same bytes |
| A15 old challenge receipts | **Yes** | `engine` | Keep it |
| A16 Summary gone | No | Today's tests hold it open | Every item found in Avatar, every old door lands there |
| A17 export and sync | Partly | `engine`, `recordlink`, `sync` (browser) | Every mark finds its receipt. Pull both ways: nothing lost |
| A18 no crossing, consent | Partly | `personbrief`, `srcmodelpage` (browser), `srcmodel`, server test | Same quest, two people. Consent off: no quest word sent |
| A19 never says saved falsely | Partly | `hub` (browser) | Fail each new save. Say done twice: one day |
| A20 phone, keyboard, motion, speed | Partly | `phone390`, `design`, `cloudperf` (browser) | The same walks on each new screen |
| A21 old suites green | **Yes** | The suites | Keep a written list of what was red before we began |
| A22 Energetics untouched | **Yes** | `torusaura` | Keep |

**Yes 3, partly 13, no 6.** One line differs from QA's: their A08 asked for the same bytes after a no. A kept no is a write, so it asks that nothing is enrolled.

## Nine the handshake missed

- **N1** Two tabs: a challenge, a day, a point, a story and a ritual day all survive the other tab's save. A day taken off stays off. This pass adds an intention and a plan.
- **N2** Blank or tied answers name nobody. One clear answer still names that one.
- **N3** An app one version old opens a newer record, saves, and loses nothing.
- **N4** A new kind of achievement never locks an older app out.
- **N5** 21 quest days move the score by zero, and one day never pays twice.
- **N6** "I did it" said twice is one day.
- **N7** The same quest twice is two runs, each with its own day 1.
- **N8** Day 7 is day 7 across midnight, a clock change and a flight.
- **N9** Unlinking an archetype leaves the release, its point and its receipt alone.

**From his answers of 24 December, to write with the feature**

- A tie at second place never yields a primary two.
- Completing something opens its side quest once. It asks, nothing starts until a yes, and a no changes no score, point, day or main quest.
- With the switch off, no placeholder content is shown, spoken or offered anywhere. With it on, each one reads as a sample.
- Every join is proven by reading its far side (`tests/questwire.js`, owed by the builder).
- A person who pressed Skip on the first run can still finish setup later.

## The fence, green at every gate

- **Record:** `engine`, `practice`, `capture`, `evidence`, `threads`, `recordlink`, `storage`, `sync`, `record`, `reset`.
- **Challenges:** `achievements`, `achclimb`, `compass`, `ritweek`, `remind`.
- **Release:** `relhit`, `relflagship`, `releaseplace`, `release-ladder`, `releasewrite`, the four Quick Release tests.
- **CQ and privacy:** `hub`, `hubintent`, `srcmodel`, `srcmodelpage`, `srcline`, `personbrief`, `privacyswitch`.
- **Money and safety:** `money`, `paywall`, `plan-selfgrant`, `safepage`.
- **Page:** `avatarwhole`, `becoming`, `avr14`, `avkeep`, `torusaura`, `nocaption`, `phone390`, `design`.
- **With the Summary move:** `landing`, `daily`, `dailyui`, `sumtalk`, `loopui`.

Rules: list what is red before Gate 1. Show each new test failing on the old code first. Run a browser failure three times before calling it chance. A gate needs a whole night run on its exact commit.

**QA verdict:** the baseline was not signed off. The four Quick Release tests are since mended. The two `engine` checks were not run again here. QA asked that the two tabs fix and the keep rule be green before the design is built. Nothing may write a quest to a saved record until both are.

## Commands

From the repository root:

    node tests/engine.js
    for t in plan lifecycle response native-safety; do node tests/quick-release-$t.js; done
    node docs/design/avatar/gate0/evidence/two-tabs-ties-pay.js engine.js
    node docs/design/avatar/gate0/evidence/quest-on-practice-store.js engine.js
    node docs/design/avatar/gate0/evidence/practice-store-two-tabs.js engine.js

The first and third evidence scripts exit 1 while the faults are there. That is the expected answer on `63fa29203`.
