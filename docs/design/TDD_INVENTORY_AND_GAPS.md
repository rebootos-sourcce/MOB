# TDD inventory and gaps

Every technical design document (TDD) on GitHub for Atüned, what each one asks
for, which one is live, and what the current build does not do yet.

Measured 19 December 2026. MOB `origin/main` at `7611e91db`. Reboot-OS `main`
read through the GitHub REST API the same day. Read only: no code changed.
Google Drive was out of scope. Counts below are read off this file's own
tables with the command under each table, not typed from another document.

## The short version, for Lance

- **49 TDDs found.** 25 on MOB main, 16 more that sit only on side branches
  of MOB (never merged), and 8 in Reboot-OS. Plus 4 audit and ledger files
  that check them, and one index.
- **15 are live**, meaning the newest version for their system, not
  overruled. The rest are older copies, design drafts that never merged, or
  overruled by a later ruling of yours (table A marks which).
- **Every live TDD has been checked against the code at least once.** Most
  of those checks are from 1 and 2 October, so this file re-checks the gaps
  they named against today's main.

The 8 gaps that hold the product back most, biggest first:

1. **The privacy rules are not written yet.** No lawful basis, keep-for-how-long
   rule, named company in charge of the data, or "ask for my data" process
   (Reboot-OS TDD-06, still open). The voice still sends spoken lines to OpenAI.
2. **Payments charge nobody yet.** The server still runs on a Stripe test key,
   and the server TDD describes a server about a fifth of today's size. No TDD
   covers payments, the voice or Source AI's server side.
3. **The practice engine is built but nothing on screen uses most of it.**
   The "why did I miss", "did the release work" and "90 day change" readers
   have no button anywhere.
4. **History saves counts, not names.** A day's record says "3 saboteurs",
   not which three, so change over 30, 60 and 90 days cannot be shown (V3
   intelligence, sections 35 to 42).
5. **Avatar data lives outside the saved record**, so an export loses it. The
   Avatar audit in `docs/design/avatar/` owns this one.
6. **Source AI's newest rulings are not built:** threads (the question bank),
   quietly re-reading old stories, and listening for any negative impression
   (your rulings of 18 and 19 December).
7. **The first-run journey is missing three steps:** the integrity check, the
   archetype questions, and the 25 pattern friend-referral grant.
8. **Points are partly built:** points and marks work; unlocking a new view by
   use (introductions) and "the turn" are not built.

---

## A. The inventory, by system

**Where:** `main` is MOB main. `branch` is MOB, side branch only (the branch
name is given). `R-OS` is Reboot-OS main.
**Dates:** first commit on main, or last commit on the branch. Every main file
was last touched 13 December by a repo-wide sweep, so that date is left out.
**Live** is the version to build from. **Old** is replaced by a newer
version. **Draft** never merged. **Overruled** means a later ruling of yours
says otherwise.

### Source AI and intelligence

| # | Path | Where | Date | Size (bytes) | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 1 | `SOURCE-TDD.md` | main | 30 Sep | 42,998 | Master architecture for Source AI: evidence model, verification, emergent pattern engine, safety and no-invention rule, the four-engine model | **Live.** Sections 13 to 21 and 37 to 44 in force, plus section 52 (12 Dec), the requirement-to-test map | `AUDIT-source-tdd.md`; section 52 itself; `SOURCE-R04-TDD-LEDGER.md` |
| 2 | `SOURCE-TDD-handoff-master.md` | main | 1 Oct | 30,558 | Same text as #1 for its first 1,613 lines; ends with a section 49 on the super-complex phase (20 Oct) | **Old copy of #1.** Duplicate; #1 carries the newer section 52 | none of its own |
| 3 | `SOURCE-TDD-V3-intelligence.md` | main | 30 Sep | 32,862 | A per-person trace graph, sniffer algorithms, 30, 60 and 90 day change engine, analytics, and a contract for how an AI reasons | **Live** (V3 of the intelligence layer) | `AUDIT-source-tdd-v3.md`; `qa/SOURCE-TDD-V3-REQUIREMENT-TRIAGE-2026-11-29.md` (63 rows) |
| 4 | `SOURCE-TDD-impression-excavation.md` | main | 30 Sep | 17,361 | A conversation layer that walks from a lived story to the pattern under it | **Old.** Its job is now done by the built conversation planner (`engine/srctalk2.js`) and the 19 Dec threads ruling | `ATUNED-onboarding-REVIEW-2-systems.md` read its contract |
| 5 | `TDD-sniffer.md` | main | 20 Sep | 35,525 | The sniffer's engineering contract: each stage, what it may claim, data shapes, tests | **Live** for the sniffer | `REVIEW-sniffer-audit-2026-10-09.md`; `DESIGN-sniffer.md` |
| 6 | `docs/ATUNED_SOURCE_AI_CONVERSATION_QUALITY_TDD_ADDENDUM_2026-12-06.md` | branch `docs/source-conversation-quality-tdd-20261206` | 7 Dec | 34,007 | Section 49 of #1: conversation quality, the nine reply modes, a server reply route, reason codes (CQAI-001 to 010) | **Draft, never merged, but the code cites it.** Section 52 of #1 rules where it and the build differ | `SOURCE-TDD.md` section 52; `SOURCE-R04-TDD-LEDGER.md` |
| 7 | `docs/ATUNED_SOURCE_CONVERSATION_FIRST_SOUL_TDD_2026-10-29.md` | branch `design/source-conversation-first-soul-2026-10-29` | 29 Oct | 30,503 | Source as an ongoing conversation, not a journal with prompts | **Draft**, design only. Its direction shipped another way: the 4 Dec ruling "Story is conversation only" | none |
| 8 | `docs/ATUNED_SOURCE_INTELLIGENCE_SEAMS_ARCHITECTURE_TDD_2026-10-29.md` | same branch as #7 | 29 Oct | 23,081 | Source as the top-level brain that takes in observations from every system | **Draft**, design only | none |
| 9 | `docs/ATUNED_SOURCE_SIGNAL_REGISTER_INTENSITY_SNIFFER_TDD_ADDENDUM_2026-10-29.md` | same branch as #7 | 29 Oct | 27,488 | Hear adjectives, intensity words and repeats as evidence | **Draft**, design only | none |
| 10 | `docs/SOURCE_EMOTION_CHARGE_CYCLE_TDD_2026-11-01.md` | branches `source-voice-sniffer-readonly-20261031`, `source-ai4-a07-parallel-20261101` | 1 Nov | 12,044 | Detect the story of an emotion building up and coming down, from the TULA reference | **Draft doc, partly built:** `engine/voice_charge_cycle.js` is on main | none |
| 11 | `docs/ATUNED_VRITTI_NERVE_SIGNAL_FETTER_MARKER_TDD_v1.md` | main | 21 Oct | 11,846 | Vritti (the whole sensory and emotional signal) linked to a fetter and to its nerve address, with qualium (the direction of distortion) kept separate | **Live**, v1.3 | its own section 11; no separate audit |

### Release

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 12 | `SOURCE-TDD-release-intelligence.md` | main | 30 Sep | 19,078 | Release as a closed loop: prepare, observer state, pick patterns, carousel, verify | **Old** (v1) | none |
| 13 | `SOURCE-TDD-release-intelligence-v2.md` | main | 1 Oct | 31,140 | Same, expanded to eight algorithms, bank, recycle, discard and vault, causal confidence | **Live** (v2) | `MVP-GAP.md` says it was never audited against the code; still true, no audit file names it |

### Funnel and onboarding

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 14 | `ATUNED-funnel-to-software-journey-TDD-v1.md` | main | 1 Oct | 11,258 | Concern, personal gift, tutorial, first release, rerun, free practice, referral, paid | **Live for the journey order** | `MVP-GAP.md` |
| 15 | `ATUNED-onboarding-first-experience-TDD.md` | main | 1 Oct | 28,241 | Every first-run screen: feeling, story, mirror, accuracy check, mini release, integrity check, archetype questions, hand-off, paywall moment | **Live for the first-run screens** | `ATUNED-onboarding-REVIEW-1-product.md`, `-2-systems.md`, `-3-narrative.md` |
| 16 | `reviews/ATUNED-Funnel-Onboarding-Tutorial-Creative-TDD.md` | main | 2 Oct | 44,300 | Creative and copy brief for funnel, onboarding and tutorial | Creative brief, overlaps #15 and #17 | `REVIEW-onboarding/BRIEF.md` |
| 17 | `ATUNED-Funnel-Creative-Direction-TDD-v1.md` | main | 3 Oct | 35,718 | Funnel narrative beats, visual system, animation | Creative brief, overlaps #16 | none |
| 18 | `ATUNED-Funnel-Signal-Story-Pattern-Release-Reframe-TDD-v1.md` | main | 3 Oct | 37,087 | Funnel through signal test, story, pattern, release, reframe, into the Field | Creative brief, overlaps #15 and #17 | none |
| 19 | `reviews/ATUNED-Creative-Storyboard-TDD.md` | main | 2 Oct | 108,785 | Advertising, marketing and storyboard for the first room | Marketing brief | none |
| 20 | `v2-source-orchestration/ONBOARDING_ORCHESTRATION_TDD.md` | branches `v2/source-orchestration-20261214`, `v2/integration-review-r028`, `v2/r046-unleased-consumer-candidates` | 14 Dec | 26,269 | V2 onboarding as discover, play, flow, embody with adaptive orchestration | **Draft.** PR #351 closed without merging | none |
| 21 | `docs/data/compass/quiz/v1/CORE10_FUNNEL_COMPLETION_TDD_V1.md` | 9 branches, newest `work/compass-board-contract-2026-11-03` | 26 Oct | 10,017 | 30 funnel questions on 10 laws, each on a 0 to 10 scale, plus 10 mini stories | **Draft**, not on main (no `core10` anywhere in `atuned_src`) | none |

No single funnel TDD has been named the one to build from. #14 and #15 are the
two the code was audited against; #16 to #19 are creative briefs.

### Points and marks

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 22 | `ATUNED-points-achievements-unlocks-TDD-v2.md` | main | 1 Oct | 21,056 | Points, badges, milestones, unlocks (your own handoff; its header says version 1.0) | **Old.** Kept as your record of what you asked for | `POINTS-AUDIT.md` |
| 23 | `ATUNED-points-achievements-unlocks-TDD-v3.md` | main | 2 Oct | 82,491 | The build spec: credits, marks, streak, the turn, unlocks as introductions, `p.progress`, the engine API | **Live** (v3). Its rate table was replaced on 6 Dec by `engine/progress.js` (one point for each of four acts) | `POINTS-AUDIT.md` (of v2); section 29 of v3 walks v2 |

### Practice and ritual

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 24 | `ATUNED-practice-ritual-accountability-trace-graph-TDD.md` | main | 1 Oct | 44,017 | Goal, objective, protocol, ritual, practice event, evidence, outcome, adaptive accountability, trace graph | **Live** | `PRACTICE-AUDIT.md`; `qa/PRACTICE-INTELLIGENCE-2026-11-29.md` |

### Becoming and avatar

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 25 | `ATUNED-becoming-system-TDD.md` | main | 1 Oct | 43,911 | Avatar, purpose, boundary, non-negotiables, regulation, integrity, avatar page layers | **Live** | `BECOMING-AUDIT.md`; the Avatar audit now in `docs/design/avatar/` |
| 26 | `docs/ATUNED_AVATAR_GRAPH_TDD_ACCEPTANCE_V1_2026-11-01.md` | branch `work/avatar-graph-readonly-v08-20261101` | 2 Nov | 16,520 | Pick an avatar seat, get only your own evidence-backed links from the trace graph | **Draft.** PR #164 closed without merging | none |

### Daily summary

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 27 | `ATUNED-daily-summary-personal-mirror-TDD.md` | main | 1 Oct | 29,450 | A daily mirror: what is expressing, interfering, changing, needs attention, today's intention, history | **Live**, but its page layout is **overruled** by your 27 Nov ruling (below) | `SUMMARY-AUDIT.md` |

### Deep psychological record

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 28 | `docs/ATUNED_DEEP_PSYCHOLOGICAL_RECORD_FORMAT_TDD_v1.md` | main | 22 Oct | 45,947 | One shared record format for every deep record, three research passes each, links only after research | **Live**, read with #29 | `docs/ATUNED_DEEP_PSYCHOLOGICAL_KPI_CLOSURE_AUDIT_2026-10-24.md` |
| 29 | `docs/ATUNED_DEEP_PSYCHOLOGICAL_RECORD_FORMAT_TDD_ADDENDUM_2026-10-22.md` | main | 22 Oct | 3,261 | Corrects #28's record count (107 was stale; 125 then) | **Live**, the correction to #28 | same |

### CQ formula

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 30 | `docs/ATUNED_CQ_COHERENCE_FORMULA_INTEGRATION_TDD_v1.md` | main | 22 Oct | 6,276 | CQ = Integrity times Intention divided by Resistance, as CQ model 3 | **Overruled.** Its own 26 Nov header says so. `engine/compute.js` line 84 is `CQ_MODEL=2`; line 739 records model 3 reverted (it read 48.7 with every law at 10) | `compute.js` comment; `DECISIONS.md` "One CQ" |
| 31 | `reviews/TUNED-AWARENESS-ARCHITECTURE-TDD.md` | main | 2 Oct | 30,309 | Tuning as a layer over coherence, resistance and release | **Partly overruled:** its central CQ formula is the one you ruled out on 25 Sep | `reviews/TUNED-AWARENESS-AUDIT.md` |

### Compass and gameboard

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 32 | `docs/data/compass/gameboard/v1/HERO_JOURNEY_GAMEBOARD_TDD_V1.md` | 9 branches | 25 Oct | 12,921 | The Compass as a Hero's Journey game map, Source AI as Virgil | **Old** (v1 of #34) | none |
| 33 | `docs/data/compass/integration/v1/FOUNDATION_TDD_CLOSURE_PROTOCOL_2026-10-26.md` | 6 branches | 26 Oct | 3,994 | Closure rules: Inferno CQ 0 to 40, Purgatorio 40 to 60, Paradiso 60 to 100 | Draft closure checklist | none |
| 34 | `docs/data/compass/integration/v2/COMPASS_HERO_JOURNEY_INTEGRATION_TDD_V2.md` | branch `work/compass-board-contract-2026-11-03` | 3 Nov | 9,515 | One CQ position, three realms, 26 encounters | **Live version, never merged.** PR #156 closed without merging; no `hjLocate` on main | none |
| 35 | `docs/data/compass/shadow_archetypes/v1/SHADOW_ARCHETYPE_TDD_V1.md` | 9 branches | 25 Oct | 6,304 | One or two word shadow characteristics, source names hidden | Draft data contract | none |
| 36 | `docs/data/compass/teachers/v1/COMPASS_TEACHER_OPPOSITES_TDD_V1.md` | 9 branches | 25 Oct | 7,315 | Teachers on Paradiso and their opposites on Inferno | Draft. Teacher data on main lives in `engine/data/teachers_recipes.js` instead | none |
| 37 | `docs/data/paradiso/v0/PARADISO_RESEARCH_MAP_TDD_v0.md` | 10 branches | 25 Oct | 12,500 | Paradiso's ten spaces as records | Draft. Paradiso text is in `engine/data/compass.js` on main | none |
| 38 | `docs/data/purgatorio/v1/PURGATORIO_RESEARCH_AND_TDD.md` | 11 branches | 25 Oct | 5,459 | The seven terraces as swings between two poles, no new formula | Draft. Purgatorio text is in `engine/data/compass.js` on main | none |

### Whole-product and business

| # | Path | Where | Date | Size | What it asks for | Version and status | Checked by |
|---|---|---|---|---|---|---|---|
| 39 | `reviews/ATUNED-System-Congruency-MVP-TDD.md` | main | 2 Oct | 42,108 | One story must make it all the way from Story to Field | **Live** as the end-to-end test | `reviews/CONGRUENCY-AUDIT.md` |
| 40 | `reviews/ATUNED-Master-BMT-TDD.md` | main | 2 Oct | 30,509 | Business, marketing and technology master plan, claims hierarchy | Strategy, live for claims rules | `reviews/MASTER-BMT-AUDIT.md` |

### Server, privacy, content pipeline (Reboot-OS)

Reboot-OS's own index says "a TDD describes what exists." All seven were
written 24 and 25 September and not updated since (INDEX on 15 Oct).

| # | Path | Where | Date | Size | What it covers | Status | Checked by |
|---|---|---|---|---|---|---|---|
| 41 | `atuned/docs/tdd/TDD-01_data-and-schema-foundation.md` | R-OS | 25 Sep | 11,362 | Canon schema, user record schema, server tables | Stale | none since |
| 42 | `atuned/docs/tdd/TDD-02_client-architecture.md` | R-OS | 24 Sep | 5,483 | The old Reboot-OS one-file client in 30 parts | Describes the older Reboot-OS client, not MOB | none |
| 43 | `atuned/docs/tdd/TDD-03_server-and-sync.md` | R-OS | 25 Sep | 8,217 | The Cloudflare Worker, D1, auth, sync, store billing, push | **Live but stale** (gap below) | none since |
| 44 | `atuned/docs/tdd/TDD-04_reading-engine.md` | R-OS | 25 Sep | 11,379 | CQ, DQ, SQ formulas, the psyche stack | **Overruled** on CQ: it writes CQ = ceiling times root of intention over SQ; MOB's CQ is the 21 laws over 210 | none |
| 45 | `atuned/docs/tdd/TDD-05_platform-and-shell.md` | R-OS | 24 Sep | 4,843 | Desktop and web first; native apps deferred | Live as a ruling | none |
| 46 | `atuned/docs/tdd/TDD-06_privacy-consent-and-retention.md` | R-OS | 25 Sep | 6,131 | What privacy machinery exists; the four rulings still needed | **Live, and its four rulings are still open** | `atuned/docs/DEV_CHECKLIST.md` item 1.6 |
| 47 | `atuned/docs/tdd/TDD-07_content-pipeline.md` | R-OS | 24 Sep | 6,807 | Manuscript dictation intake, canon versioning | Live for the pipeline | none |
| 48 | `atuned/data/celestial/NUMEROLOGY_TDD_SEAM_V1_2026-10-28.md` | R-OS | 28 Oct | 7,893 | Numerology as an opt-in reflection module, never an input to CQ | Proposed, not wired in Reboot-OS. MOB has its own `engine/numerology.js` | none |
| 49 | `docs/mob-recorder-tdd.html` | branches `studio/mvp-program-20261209`, `claude/quirky-pasteur-cpog96` | 9 Nov | 82,986 | The MOB Recorder production suite | Draft, a separate studio tool, not the app | none |

Not counted as TDDs, but they check them: `AUDIT-source-tdd.md`,
`AUDIT-source-tdd-v3.md`, `SOURCE-R04-TDD-LEDGER.md`,
`qa/SOURCE-TDD-V3-REQUIREMENT-TRIAGE-2026-11-29.md`, and Reboot-OS
`atuned/docs/tdd/INDEX.md`.

Count the rows: `grep -cE '^\| [0-9]+ \| ' docs/design/TDD_INVENTORY_AND_GAPS.md`
gives the inventory rows plus the gap rows below, so count section A alone with
`awk '/^## A\./,/^## B\./' docs/design/TDD_INVENTORY_AND_GAPS.md | grep -cE '^\| [0-9]+ \| '`.

**The 15 live versions:** #1, #3, #5, #11, #13, #14, #15, #23, #24, #25, #27,
#28 with #29 (one pair), #39, #43, #46. Overruled: #30, #44, and the CQ part
of #31. Old copies: #2, #4, #12, #22, #32.

### How the branches were searched

All 581 remote branches of MOB were listed with `git ls-tree -r` and every
path with "tdd" in it (any case) was kept. 29 such paths are on main; the 16
above are the ones on no main path. A TDD path that exists on main and also,
with different text, on a branch is not listed twice: only the main copy was
read. That is a known limit of this pass.

---

## B. The gap, per live TDD

Status words: **BUILT** (code does it on main today), **PARTIAL** (some of it
runs, or the engine has it and nothing on screen uses it), **MISSING**
(nothing does it), **CONTRADICTED** (a later ruling says otherwise; the ruling
is quoted). "Checked" names what was looked at today. Earlier audits are the
starting point and are cited, not redone.

### The earlier audits, tallied off their own tables

Read with `grep -oE '\| (EXISTS|PARTIAL|MISSING|CONFLICT|UNVERIFIED) \|'` on
each file (the onboarding review uses only two of the words). These are their
counts on the day they were written, mostly 1 and 2 October, not today's.

| Audit | Of TDD | Exists | Partial | Missing | Conflict | Unverified |
|---|---|---|---|---|---|---|
| `BECOMING-AUDIT.md` | #25 | 2 | 29 | 36 | 21 | 3 |
| `POINTS-AUDIT.md` | #22 | 8 | 27 | 15 | 17 | 5 |
| `PRACTICE-AUDIT.md` | #24 | 7 | 34 | 24 | 8 | 2 |
| `SUMMARY-AUDIT.md` | #27 | 4 | 57 | 26 | 8 | 2 |
| `reviews/CONGRUENCY-AUDIT.md` | #39 | 8 | 15 | 10 | 14 | 0 |
| `reviews/MASTER-BMT-AUDIT.md` | #40 | 6 | 9 | 6 | 5 | 0 |
| `reviews/TUNED-AWARENESS-AUDIT.md` | #31 | 30 | 17 | 10 | 11 | 0 |
| `ATUNED-onboarding-REVIEW-2-systems.md` | #15 | 0 | 9 | 19 | 0 | 0 |
| `AUDIT-source-tdd.md` (headline table) | #1 | 3 | 5 | 2 | 0 | 0 |

The V3 triage (`qa/SOURCE-TDD-V3-REQUIREMENT-TRIAGE-2026-11-29.md`, 29 Nov)
grades 63 rows: 53 partial, 10 not verified, **none certified complete**.
Counted with `grep -E '^\| [0-9]+ ' ... | awk -F'|' '{print $4}' | sort | uniq -c`.

`docs/design/BUILD_STATUS.md` (19 Dec) tracks pages, not TDDs: 3 of its 12
pages are live (shell, privacy, ritual builder), 9 not started.

### #1 Source AI master (`SOURCE-TDD.md`)

| Requirement | Status | Checked today |
|---|---|---|
| Source AI boundary, one planner, safety and claim rules (sections 37 to 39, 52) | BUILT | `engine/srctalk2.js`, `TALK_RULES` in `engine/qcheck.js`; section 52.5 names a test for each row |
| Evidence ledger and verification engine (20, 21) | PARTIAL | `engine/evidence.js` now exists (`evLedger`, `evVerdict`); first audit had it missing. No hypothesis life cycle |
| Behavioural ontology, 22 primitives (8) | MISSING | per `AUDIT-source-tdd.md`; not re-checked today |
| Emergent pattern engine and discovery corpus (22 to 36) | MISSING | `AUDIT-source-tdd.md` section 4: an address's charge is its axis times a constant, and only 37 of the 108 somatic plus 4 field anchor addresses are reachable from text, so it cannot be built honestly from today's data |
| A population corpus off the device (23, 34) | CONTRADICTED | CLAUDE.md: one network seam, the record fetch at sign in; `DECISIONS.md` allows only word combinations to refine the lexicon |
| Model replies through OpenAI with the claims contract (52.6, CQAI-006) | CONTRADICTED | Ruling 262, 19 Dec, "OpenAI never gets user data" (`docs/design/EXECUTIVE_HANDSHAKE.md` row 2). The text path is gone (`BUILD_STATUS.md` item 2); `TALK_V2_ENABLED` is unset |
| History that can be re-read under a later lexicon (44) | PARTIAL | entries carry a `lex` tag; the quiet re-read you ruled 18 Dec is not built (below) |

### #3 Intelligence V3 (`SOURCE-TDD-V3-intelligence.md`)

| Requirement | Status | Checked today |
|---|---|---|
| The 10 rows the triage could not verify: pattern merge, pattern split, ritual consolidation, causal confidence, global analytics, analytics feedback, the full 90 day simulation, MVP priorities, implementation validation, completion standard | MISSING | triage rows 20, 21, 26, 31, 45, 46, 56, 58, 59, 61; grep finds no `causalConf` or merge/split life cycle in `engine/` |
| 30, 60, 90 day change (35 to 42) | PARTIAL | read-only windows exist (`practiceLongitudinalRead`). Blocked by D5: `snapshot()` in `engine/schema.js` line 462 still writes counts (`sab`, `cx`, `hy`) and no axis values, so no saboteur can be followed by name |
| Limiters, which need negation (10) | PARTIAL | `AUDIT-source-tdd-v3.md` said the core parse read no negation. Today `engine/sniff.js` line 486 strikes a negated charge word and line 400 names a shared clause floor |
| Confidence bands up to VERIFIED shown to a person (8) | CONTRADICTED | `AUDIT-source-tdd-v3.md` section 1: a cut line on output was measured and rejected (`sniff.js`); an uncalibrated 0.9 called VERIFIED is a label that lies |
| Question chosen by uncertainty (18) | CONTRADICTED | your "the person leads" ruling; 19 Dec threads ruling: a thread is pulled only when the sniffer heard something |
| Global analytics (43 to 46) | CONTRADICTED | outbox refuses `imprints`, `axes`, `history`, `meter` by name; privacy rulings allow lexicon refinement only |

### Source AI rulings newer than any TDD

| Ruling | Status | Checked today |
|---|---|---|
| Threads: a question bank pulled when the sniffer catches something, 19 Dec | MISSING | `DECISIONS.md` names `engine/data/qbank.js`; it does not exist on main |
| Listen for any negative impression and tease it out, 19 Dec | MISSING | `DECISIONS.md` says "Not built. Specified, queued." |
| The sniffer re-reads old stories quietly as it improves, 18 Dec | MISSING | `DECISIONS.md`: "Not built"; needs a sweep over entries whose `lex` is behind |
| Source AI and SeekQ become SeaQ on screen, 18 Dec | PARTIAL | the Ritual page already says SeaQ (`BUILD_STATUS.md` item 12); not checked app-wide |
| CQX at full discernment reads behaviour, 18 Dec | MISSING | "Not built. Open questions attached." |

### #5 Sniffer (`TDD-sniffer.md`)

Not re-audited today. `REVIEW-sniffer-audit-2026-10-09.md` is the last full
check. Gaps above under #3 (negation, re-read) are the ones that touch it.

### #11 Vritti

| Requirement | Status | Checked today |
|---|---|---|
| Story produces an impression in the trace graph | BUILT | `engine/trace.js` line 400 allows `impression` fed by `produces` from `story` |
| Impression supports a fetter, fetter linked to its nerve address (7A) | MISSING on main | `pattern:fetter` appears nowhere in `engine/trace.js` on main; the TDD says it was built on `atuned/mvp-alpha-recursive-execution` |
| Qualium kept separate and never guessed | PARTIAL | `ui/loopread.js` line 129 says "not yet captured"; no owner record or taxonomy yet, as the TDD asks |
| Tone owned by the nerve address, with units | MISSING | TDD section 11: units and method undefined |

### #13 Release intelligence v2

Never audited against the code (`MVP-GAP.md`, 1 Oct, and no audit file
names it today). Spot checks only:

| Requirement | Status | Checked today |
|---|---|---|
| Carousel, bank, recycle, discard, vault (6, 11) | PARTIAL | the words are in `atuned_src` (carousel 15 hits, recycle 16, vault 107); not traced to the TDD's state machine |
| ReleaseSession, Queue, Event objects (2) | MISSING by name | no `ReleaseSession` anywhere; the release runs on `RUN` in `ui/release.js` |
| Immediate verification asks the person (algorithm F) | PARTIAL | the heavy mark exists; `practiceReleaseVerify` is built in `engine/practice.js` and has no caller outside that file |
| Causal confidence (10) | MISSING | no hit for causal confidence in `atuned_src` |
| Release five-screen pop-up | MISSING | `BUILD_STATUS.md` item 4, not started |

### #14 and #15 Funnel and first run

| Requirement | Status | Checked today |
|---|---|---|
| Mirror, accuracy check, adjust, mini release, gift, hand-off | BUILT | `ui/onboard.js`: `obMirrorCard`, `obYes`, `obNo`, `obAdjust`, `obMini`, `obGiftSay`, `obHandOff` |
| Starter gift logged | BUILT | `engine/journey.js` line 292 logs `starter_gift_issued` |
| Integrity self check inside the first run (25 to 27) | MISSING in the first run | `ui/onboard.js` has no integrity step (grep); laws are asked on the Intake page instead |
| Archetype questions inside the first run (28 to 30) | MISSING in the first run | `ui/onboard.js` mentions archetypes only in comments |
| Referral, the 25 pattern grant (36) | MISSING | no referral grant in `atuned_src`; `MVP-GAP.md` "documented, not built" |
| A real payment end to end | MISSING | Reboot-OS `wrangler.toml`: "STRIPE_SECRET_KEY is still a test-mode key ... charges nobody real money yet" |

### #23 Points v3

| Requirement | Status | Checked today |
|---|---|---|
| Credits stored, never go down, refused totals (7, 8, 14) | BUILT | `engine/progress.js`: `progressBlank`, `progressSettle`, `progressApply`, `progressWhy`, `PG_CAP` |
| The rate table 5, 2, 5 (7.2) | CONTRADICTED | replaced 6 Dec by one point for each of four acts (`progress.js` header). "Points will one day buy something", ruled 6 Dec, is future only |
| Marks that never go dark (9) | BUILT, elsewhere | `engine/achieve.js` keeps them on `p.achieve.marks`, not `p.progress.marks` as v3 says |
| Unlocks as introductions, the `seen` list (12) | MISSING | `progressBlank` holds `credits` only; no introduction table found |
| The turn (11) | MISSING | no `turnRead` or equivalent; `streakRead` and `ledgerRead` exist in `engine/ladder.js` |
| `progressRead`, `markTest`, `progressExample` (15) | MISSING by name | none of the three names appear in `atuned_src` |
| Challenge levels | CONTRADICTED by later rulings | v3 has none; 3 Dec ruled 5 levels at one CQ point each; now 3 levels of 21 days (`BUILD_STATUS.md` item 12, ruling 248) |

### #24 Practice, ritual, accountability

| Requirement | Status | Checked today |
|---|---|---|
| Goal, objective, protocol, practice event, evidence, outcome objects | BUILT in the engine | `engine/practice.js`, `PRACTICE_SCHEMA_V=2` |
| Ritual plans on the record | BUILT | `practice.js` line 39: "THE PLANS ARE ON THE RECORD NOW, practice schema 2, 21 November" |
| Adaptive accountability: ask why a day was missed (24, 25) | PARTIAL | `practiceInvestigate` built; no caller outside `practice.js` |
| Release verification and long-term read | PARTIAL | `practiceReleaseVerify`, `practiceLongitudinalRead`: no caller outside `practice.js` |
| Moving the old day log into the new objects | MISSING | `practiceFromLegacy` is not run, by design, until one writer replaces the other (`practice.js` lines 30 to 37) |
| Writing the graph from the record | PARTIAL | `traceApply` is called only inside `engine/trace.js` and `engine/traceedit.js` |
| Goal decomposition (19) | MISSING | `PRACTICE-AUDIT.md` D1; one hit for decompose in `atuned_src` |
| Context transfer (36) | MISSING | `CONTEXT_TRANSFERRED` appears nowhere in `atuned_src/ui` |
| Server sync of practice (29, 41) | CONTRADICTED | CLAUDE.md, one seam at sign in |
| Ritual page goal tile, history, avatar panel | MISSING on the page | `BUILD_STATUS.md` item 12 questions 1 to 3, left off because the approved picture has none |

### #25 Becoming and avatar

The Avatar audit in `docs/design/avatar/` covers this TDD in full. Only the
two spot checks made today are listed, so the two files do not compete.

| Requirement | Status | Checked today |
|---|---|---|
| Purpose can be written by a person | PARTIAL | `BECOMING-AUDIT.md` R11 found no writer. Today `ui/avatarui.js` line 3285 writes `CURP.purpose` |
| Avatar data inside the saved record (32) | CONTRADICTED by code | `ui/avatarui.js` line 157 still keeps `atuned-avatar-side` outside the record |
| Non-negotiables (10) | MISSING | no `nonNeg` or non-negotiable in `atuned_src` code (two hits are pattern text in `patterns96.js`) |

### #27 Daily summary

| Requirement | Status | Checked today |
|---|---|---|
| Engine: day record, changes, focus, contradictions, grounding | BUILT | `engine/daily.js` (`dlyChanges`, `dlyFocus`, `dlyContra`, `dlyGround`) |
| On screen | PARTIAL | `ui/daily.js` calls `dlyCompose`; `dlyRead` has no caller in `ui/` |
| The eight-part page (5) | CONTRADICTED | "The Summary is who I am today and what Source AI is seeing", ruled 27 Nov, with Source AI's button on the page; "no What is running and no masks" (`DECISIONS.md`, 4 Dec entry) |

### #28 and #29 Deep psychological record

| Requirement | Status | Checked today |
|---|---|---|
| Every record exists, three research passes each | BUILT, in its own scope | KPI audit 24 Oct: 147 of 147 records, 441 of 441 passes |
| Links between records approved | MISSING | same audit: 0 of 36 mapping rows approved, 103 of 125 with no links |
| Records reachable in the app | PARTIAL | `engine/depthreg.js` (6 Dec): the app carries keys and states only; draft text is left out to keep the packed file under 2,000,000 bytes |

### #30 CQ formula

| Requirement | Status | Checked today |
|---|---|---|
| CQ = Integrity times Intention over Resistance, model 3 | CONTRADICTED | `compute.js` line 84 `CQ_MODEL=2`; line 739 "Reverted". "One CQ" in `DECISIONS.md`. 19 Dec: "the lenses are the coherence formula, drawn", which draws the formula on the Body page and keeps CQ the 21 laws over 210 |

Recommendation: mark #30 and #44 superseded at the top of each file so no seat
builds from them.

### #34 Compass

| Requirement | Status | Checked today |
|---|---|---|
| Inferno, Purgatorio, Paradiso text | BUILT as data | `engine/data/compass.js` |
| Hero's Journey board, one CQ position over 26 encounters | MISSING on main | no `hjLocate`; PR #156 closed unmerged |
| Shadow characteristics atlas, teacher opposites | MISSING on main | branch only |

### #39 System congruency

| Requirement | Status | Checked today |
|---|---|---|
| One story reaches the Field with the person's yes and no | not re-checked | `reviews/CONGRUENCY-AUDIT.md` (2 Oct) found three breaks; the record-refused-on-reload break needs a fresh run, not a grep |

### #43 Server (Reboot-OS TDD-03)

| Requirement | Status | Checked today |
|---|---|---|
| The TDD matches the server | CONTRADICTED by the code | TDD says 6 migrations, 21 tests, `index.js` 342 lines, store billing. Today: 17 migrations (to `0017_usage_day.sql`), 50 entries in `server/test`, `index.js` 76,996 bytes, plus `stripe.js`, `talk.js`, `voice.js`, `prac.js`, `funnel.js`, `usage.js`, `supabase.js`, none in the TDD |
| D1 database created | BUILT | `wrangler.toml` now has a real `database_id` (TDD said a placeholder) |
| Security review as a system | MISSING | `DEV_CHECKLIST.md` 4.6 OPEN |
| Rollback and restore drill | MISSING | `DEV_CHECKLIST.md` 5.1 OPEN |
| Live payments | MISSING | Stripe test key (above) |

### #46 Privacy (Reboot-OS TDD-06)

| Requirement | Status | Checked today |
|---|---|---|
| Delete account, export my data, audit without content | BUILT | TDD-06; `server/test/delete-export.test.mjs` exists |
| The four rulings: lawful basis, retention, controller, access and complaint route | MISSING | `DEV_CHECKLIST.md` 1.6 still the top open item; `DECISIONS.md` has no ruling on any of the four (grep for lawful basis, retention period, controller, Article 9) |
| "Source AI is not connected and sends nothing" | CONTRADICTED | `talk.js` and `voice.js` exist; ruling 262 stopped the text, but the voice still sends spoken lines to OpenAI (`BUILD_STATUS.md` question 1) |
| Practitioner sight with consent, list and revoke | PARTIAL | migration `0014_practitioner.sql` and `ui/practitioner.js` exist; not checked against the consent rule today |
| HIPAA position written down | MISSING | `DEV_CHECKLIST.md` 1.7 OPEN |

### Tally of section B

Read off this file, rows of the gap tables above (not the audit table):

    awk '/^## B\./,0' docs/design/TDD_INVENTORY_AND_GAPS.md | grep -E '^\| ' | \
      grep -oE '\| (BUILT|PARTIAL|MISSING|CONTRADICTED)[^|]*\|' | \
      grep -oE 'BUILT|PARTIAL|MISSING|CONTRADICTED' | sort | uniq -c

On 19 December that read: BUILT 13, PARTIAL 15, MISSING 32, CONTRADICTED 13,
over 73 graded rows, plus 1 row not re-checked (#39). Re-run it rather than
trust this line.

---

## C. What could not be read, said plainly

- Google Drive: out of scope by instruction.
- A main TDD whose path also exists on a branch with different text was read
  once, from main.
- `docs/mob-recorder-tdd.html` was read by its title and head only; it is a
  studio tool, not the app.
- No browser gate was run. Statements about what a screen shows come from the
  code and `BUILD_STATUS.md`, not from pixels.
- The Avatar system's full gap is not here: see `docs/design/avatar/`.
