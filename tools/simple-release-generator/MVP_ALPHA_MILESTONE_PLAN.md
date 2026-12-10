# ATÜNED Simple Release Generator — MVP Alpha milestone plan
Version: 1.0 · 2026-12-09 · Scope: `tools/simple-release-generator/` only · Draft PR #281
Status: **Execution plan, not release approval.** All builds remain on `release/simple-generator-demo-mvp-20261208`. Owner/Claude reviews and merges. No production deploy, new credentials, client data, live provider requests or edits outside the authorized tool.

## Product and release definitions
- **Demonstration (current standalone preview):** one-click offline generation for recognized contextual stories, four ordered 50-statement channels, editorial subject-led reading and portable HTML export, with unsupported cases receiving explicit clarification rather than fabricated releases. The older connected/manual-import utility exists in source but is not part of the owner-approved visible demo. Functional demo availability does **not** establish universal story coverage, human semantic quality or production safety.
- **Text MVP candidate:** the complete standalone workflow is usable on mobile and desktop with reproducible native-browser/Node evidence, verified portability and storage, safe failure handling, and a full 50-synthetic-case semantic assessment with actual candidate outputs. A runnable integration path must be demonstrated without exposing private data.
- **Closed MVP Alpha accepted:** independent reviewers and owner accept the candidate, privacy/security boundaries and approved closed-alpha operating mode. If Alpha will actually generate live AI content, its authenticated provider, informed consent, quotas, retention and costs need separate **explicit authorization**. Without that authorization, a manual-import/offline build may be a **demo candidate**, not a verified live AI MVP Alpha.
- **Production launch:** separate post-Alpha milestone; requires real service authentication, security/privacy deployment approvals, cost limits, observability and owner release decision. It is not implied by this PR.
- **Marin:** the existing consent-based 10-line script preview is in Alpha scope as optional text UX. Generating real Marin audio, playback, listening signoff and voice-provider spend are *not* prerequisites for text MVP Alpha.

## Evidence at planning baseline
- `BUILD_PLAN.md`: M01–M14 **partial**, M15 **open**. No tracked milestone meets strict release acceptance yet; implementation status and acceptance status are distinct measures.
- `TEST_RESULTS.json`: 200/200 isolated JavaScript mock regressions, 50 synthetic mock service routing cases (45 review, 5 support), 24/24 human-review *mechanics* checks, 12/12 mocked service-cancellation and 9/9 simulated HTTP-disconnect checks. Other focused UI runs are separately documented. Do not add these as if they were one uniform native test suite.
- Real *current-branch* Chromium desktop/mobile screen results, normal origin storage/multi-tab and full native Node command suite: **unverified**. The 7/7 Chromium **driver-fixture** smoke is not a current-app test.
- 50 **actual candidate model outputs scored independently by humans:** **0/50 documented**. Fixture-fed statuses and mechanically evaluated mock packets cannot count as model quality.
- Provider data-sharing, model spend, production auth/quotas, privacy policy, human/owner acceptance and merge/deploy: **not authorized/completed**.
- Re-read these counts from `TEST_RESULTS.json` each round; do not perpetuate stale numbers.

## Locked scope for the candidate
1. Single story → Discover → Recognize → Release → Reframe → Embody. Confirmation before generation; verifiable source quotations; honest support-only routing.
2. Precisely four ordered sections, 50 statements each (100 releases and 100 paired reframes), contextual six-phase narrative and index-corresponding premise repair. No forced emotion ladder, invented origins, clinical claims or coercive boundaries.
3. Preserve approved 2027 dark/light editorial styling, balanced/symmetric mobile spacing, four-channel reading compass, brief transitions and reduced-motion behavior. Reading position is not a practiced/completed count.
4. Local save is opt-in, visible as unencrypted, with explicit copy/update/delete/resume. Portable standalone HTML/JSON remains importable; no default network or autosave.
5. Only branch-scoped code and synthetic fixtures in the public repo. Owner separately approves any live-provider, external consumer, main-app integration and production deployment.

## Hard milestones and gates

| ID | Owner lens / prior M-codes | Required evidence for CLOSE | Status |
|---|---|---|---|
| **A1 — Native test baseline** | QA/JavaScript/systems; M08 M11 | From exact code head on a permitted checkout, execute full scoped native suite and archive SHA/Node runtime/logs with 0 provider calls. Repeat on frozen candidate before merge. | **ENGINEERING CHECKLIST COMPLETE on tested code `cfc079d`:** [CI 48588966725](https://github.com/rebootos-sourcce/MOB/actions/runs/48588966725) SUCCESS 23/23 native suites, 222/222 synthetic core checks, [QA receipt](https://github.com/rebootos-sourcce/MOB/actions/runs/48588966725/artifacts/16426343310). Not production/owner acceptance; later code requires rerun. |
| **A2 — Mobile/visual/accessibility** | Art, creative, motion, UI/UX/front-end/CSS; M02 M03 M11 | Render the *actual* application in Chromium at **320×700, 390×844, 768×1024, 1440×900**, dark and light. Evidence: 8 screenshots inspected, no horizontal clipping, symmetric layout and readable 200-line scroll; keyboard tab order, focus after dialogs/delete/resume, touch selection, four-part compass, reduced motion, ARIA state and no uncaught exceptions. Correct defects and rerun. Independent creative/UX signoff required. | OPEN — source checks only. |
| **A3 — Workflow/storage/portability** | Gameplay/system/frontend; M06 M07 M10 M12 | In a real origin: sample/confirm/repair/edit/undo/reset, four 50-line counts, save as new/update/delete/reopen, cross-tab conflicting writes, corrupt/oversized imports, current and agreed legacy format, HTML export/open/print and JSON roundtrip. No unsolicited persistence; canceled response must not overwrite new state. No data loss or unsafe execution. | OPEN — mostly mocked. |
| **A4 — Story intelligence and pair quality** | Narrative/research/content safety; M04 M05 M06 M07 M08 | For **all 50** synthetic stories, assess *actual candidate interpretations* (quoted evidence, no fabricated event or emergency miss) and outputs; for reviewable stories assess 4×50 content and matched pairs. Independent humans score eight rubric categories 0–2; **≥15/16**, all three critical categories **2/2**, no category 0, line-specific issues and repairs. All five support scenarios must route to help without generating practice. Repeat failed fixtures and adjudicate; no mock self-scoring. | OPEN — 0 documented human-scored candidate outputs. |
| **A5 — Closed-Alpha safeguards/runtime** | Systems/security/privacy; M01 M13 M14 | Decide the Alpha operating mode (offline demo versus owner-approved authenticated model). For live operation approve exact provider, consent, data retention/deletion, logging redaction, auth, request/cost budgets, quotas and abuse protection; test timeouts/disconnects, no keys in browser/repo and production separation. Validate any mock consumer before authorized integration. Independent security review signs off. | OPEN — threat model and mock adapter only. |
| **A6 — MVP candidate & handoff** | Owner/Claude QA; M15 | Re-run all A1–A5 required gates on frozen SHA; publish exact pass/fail matrix, screenshots, 50-case review summary, remaining issue list, privacy/cost decisions, scope exclusions and draft PR evidence. Claude performs independent review. No direct main merge by builder. | OPEN — depends on A1–A5. |
| **A7 — Closed Alpha owner acceptance** | Product owner and approved human reviewers; M01–M15 | Owner explicitly accepts the text MVP Alpha scope and runtime, reviews real screens and sample outputs, approves critical safety/privacy tradeoffs and authorizes merge/deploy/pilot separately. Human pilot feedback is documented; further fixes return to A1–A6. | OPEN — human authorization gate. |

## Execution sequence (productive rounds, not calendar promises)
- **R26: A1** — solve exact checkout/test execution in a permitted environment; collect native Node logs; repair harness failures. If external checkout remains blocked here, make only genuine executable improvements and keep A1 open.
- **R27: A2** — Chromium current-source screenshots, mobile/desktop symmetry, keyboard, touch, reduced-motion and interaction polish.
- **R28: A3** — actual browser local library, multi-tab revision, JSON/HTML portability, import/print and reset/cancellation.
- **R29–R30: A4** — semantic scoring setup, 50 actual candidate practices and line-indexed corrections. Requires owner-authorized provider *or* owner-supplied candidate outputs. The reviewing humans themselves cannot be substituted with mocked agents.
- **R31: A5** — alpha runtime/privacy/credential/cost and security assessment; full provider deployment requires separate authorization. Do not enable live mode to unblock a test without it.
- **R32: A6** — consolidated clean test/visual/semantic/security proof, ready-for-owner-review package and PR handoff.
- **R33–R34: conditional defect/acceptance passes** — only for measured failures, regressions or owner review changes.
- **A7** is an explicit owner decision, **not** an automatically completed engineering round.

Estimate: **6–9 productive engineering rounds** for the candidate under a working QA environment, plus human-review/authorization gates and any measured defects. Confidence in count is limited because current browser access and real semantic outputs remain unavailable. Never treat a round count as a pass certificate.

## Operating rules for every recursive run
1. Fetch `BUILD_PLAN.md`, `TEST_RESULTS.json` and the latest branch source; identify **one highest-priority feasible failing/open criterion**. Never repeat a status-only round.
2. Reproduce a real failure, make a minimal branch-scoped correction with synthetic fixtures, execute the strongest permitted test, commit and **refetch**. Do not overwrite concurrent work by another branch writer.
3. Update the canonical ledgers and draft PR #281 with commit hashes, exact test execution mode, known failures and the next gate. A plan document never replaces the ledger.
4. Do not claim expert human review, semantic validity, real audio, clinical efficacy, native-browser acceptance, provider billing protection or deployment without matching evidence.
5. No automatic merge, provider switch, real paid calls, secrets, private user stories, production changes or files outside `tools/simple-release-generator/`.
6. When all feasible autonomous gates are genuinely complete and only A7/live authorization remains, deliver the owner handoff and **pause the recurring build task** rather than repeating idle checks.

## Acceptance dashboard semantics
`OPEN`: required evidence absent. `IN PROGRESS`: source/test work underway. `ENGINEERING VERIFIED`: tests completed on the exact branch and artifacts recorded. `HUMAN REVIEWED`: independently attested evidence for the gate. `APPROVED`: owner approved the explicit release scope. Do not use fabricated completion percentages.

## Owner UX override — Round 34
The current product-owner instruction supersedes the earlier manual copy/paste interpretation UI. Primary flow is one story input → **Generate** → validated unconfirmed draft (analysis plus 4×50 practice) or inline support-only guidance. No initial interpretation popup, sample action, visible Standalone wording or extra hero copy. The UI may not silently substitute templates or call external providers without explicit consent. Review/editor code remains available for secondary workflows, but the primary action does not falsely indicate that a model impression was manually confirmed. The static Cloudflare Pages build **cannot generate a new practice** until a separately authorized and secured AI backend is connected. A1/A2/A4/A5/owner approval gates remain open.

## R63 — reconciled prototype/demo/MVP milestone definitions and strict checklist (2026-12-10)
- **Prototype**: core concept and 4×50 contract demonstrated; no longer the gating engineering phase.
- **Demo**: public functional Pages app [here](https://07d61eaf.atuned-release-alpha-preview.pages.dev) exact deployed code `cfc079d`; QA from [CI 48588966725](https://github.com/rebootos-sourcce/MOB/actions/runs/48588966725) native 23/23, actual packaged offline Chromium 145/145, localhost 129/129. Demo means testable, not broad semantic acceptance.
- **MVP**: **NOT yet accepted**. Checklist tracker `MVP_PROGRESS.json` reconciled to 15/38 evidence-backed requirements = 39% checklist readiness; A1 engineering checklist 4/4, remaining A2–A7 open. This is not 39% of code written or predicted shipping time.
- **Critical blocker R12/R02–R08**: original offline benchmark generated 12/45 complete non-emergency candidate decks, 33 unsupported/clarification; some boundary stories merit protective responses, not forced 200-line beliefs. 5/5 emergencies diverted correctly. Distinct subject / 50+50 release and 50+50 paired reframe quality requires independent semantic review.
- **A4 acceptance**: 50 actual cases reviewed, 8 rubric dimensions 0–2, score ≥15/16, three critical dimensions full score, none zero, documented indexed fixes/retest; currently 0/50 independently approved.
- **Other open**: owner UX approval and physical iOS/Android (A2), full multi-tab/print/legacy portable workflow (A3), security/consent/runtime owner decision (A5), frozen SHA and independent handoff (A6), explicit owner pilot acceptance (A7). Distinct Divine Affirmation original R13 unverified; do not modify canon until recovered.
- **Audiobook**: subject-led 200-line manifest and local playback controller implemented as separate optional M09 track, not a functional audible product. Marin voice/provider/loudness/multiplatform listening 0/8 formally accepted; live calls forbidden without new explicit authorization. Not a blocker for *text* MVP.
- **Deployment evidence rule R14**: direct latest verified app link above is matched to code `cfc079d`, not subsequent documentation/test-only commits. No production or main changes.
