# SOURCE AI — Architecture Consolidation Executive Handoff R000
Date: 2026-12-15 | Owner: Lance Powell | Lead implementation: GPT | Production integrator: Claude (mob-a0)
Status: authorized planning / isolated branch created; no runtime change or independent certification this round.

## Resume here
MOB branch `source/architecture-consolidation-20261215`, base `fd18972ef40fd99fe846a3cdd1f9cb312de46c98`. Reboot-OS server changes need a separately agreed isolated branch, never direct main. Read last 10–15 entries of Reboot-OS:main:atuned/docs/SOURCE_AI_PARALLEL_SIGNAL.md and MOB:main:WHATS-RUNNING.md before any work. Read this register, current branch and exact head, reconcile active source-MVP automation and V2 integration PR #352 before claiming files. Existing V2 review branch v2/integration-review-r028 has its own 41/60 (68.3%), 15/30 strict, 0/6 certified as of R061; do not overwrite it or double count. Product board dated Dec 14 reports SOURCE listening/talk 7/11 (63.6%) and product MVP 4/6 (66.7%); not this program's score. Claude's R010 reports independent targeted test passes and clean products at R060, but PR-synchronize CI gap remains. No fresh native/device certification observed.

## Mandate
GPT owns implementation, regression fixtures, source-to-product verification, small reviewable commits and handoffs. Claude is asked for minimal coordination, independent runner/build/CI checks, merge/deploy and production configuration verification, not duplicate code. No destructive rewrite, parallel competing writer, new unapproved product behavior, schema migration, cap/CI weakening, unsafe streaming, or automatic record actions. Do not merge overlapping work without explicit file-level lease and reconciliation. Preserve existing privacy/consent, user verdicts, safety, release semantics and canonical source. Previous hold on live streaming stays in force until owner explicitly clears it; design/fixtures may proceed isolated. Preserve owner decision on legacy ritual migration and crisis UI; surface as release gates, not silently override. No secrets or story content in telemetry.

## Questions to Claude — one compact reply
1. What exact MOB and Reboot-OS source-MVP branches/PRs and file leases are active, including existing automated lanes? Is the proposed isolated branch/base acceptable, or should I rebase onto a named integration head? List conflicts only.
2. Which runtime seam is canonical today for Journal/Insight/voice? Confirm actual active path and any pending changes to storyui.js, srcmodel.js, srctalk2.js, qcheck.js, sniff.js, schema.js, trace.js, voice_intelligence.js, source_evidence_bus.js, server talk.js/voice.js. Identify owner for each overlap, not a new audit.
3. Can you return a content-free live capability receipt (V1/V2/recovery/claims, identity versions, feature flags, voice stream/fallback availability, active model family if non-secret, build SHAs)? No keys or private data. Do not toggle config.
4. What exact commands, runner and PR mechanism should I target for canonical BUILD-engine.sh/BUILD.sh/funnel/BUILD-single.sh, products.js, hostfree, test floors/orphans, browser/device, server tests? Confirm CI trigger workaround if available; otherwise state blocked.
5. Are there accepted current timing receipts for typed and voice p50/p95 by stage, device, network, corpus size and route? Link raw non-sensitive evidence or say absent; do not perform a second audit.
6. Is the consent-aware evidence bus intended to become a production seam or should existing canonical graph/ledger APIs be reused? Flag any existing authoritative contract or newer implementation. Confirm boundaries for registry retrieval, exact user consent and one writer.
7. Identify the currently approved release-rule spec, crisis-help decision, streaming hold, and legacy ritual cutover constraints. Only ask owner for actual policy forks. No new design assignments.
8. Can you accept small isolated PRs with exact commit/test receipts, regenerate only where necessary, run gates, review and integrate once green? Return preferred integration branch and acceptance proof format. If a gate cannot run, tell me exactly which and why.

## Architecture target
Input adapter -> immutable TurnAnalysis (versioned input, consent scope, subject/correction state, parsed evidence, candidate beliefs, no invented somatic facts) -> canonical dialogue planner -> local or model route -> response verifier -> approved output -> text/voice projection. Graph retrieval is bounded and consented, grounded in the same evidence and exact durable verdict. Commit/release/practice are explicit separate commands through existing canonical writer. Renderers are consumers, not competing decision makers. Side effects use turn/record/version identity and cancellation. Historical index is incremental, revision keyed, invalidated on edit/delete/lexicon changes, no new source of truth. Profile writes use existing writer and safe transaction contract; migrate only after agreement. Reuse existing functions before extracting, prove behavior with characterization tests. Preserve offline/safety paths. Streaming: design a segment-level verifier and cancellation protocol, never reveal unchecked segments; deploy only after owner clears hold and adversarial tests pass.

## Build sequence and eight work lanes
R001: baseline and ownership; pin current sources, map calls, collect existing benchmark receipts; write characterization fixtures for one finalized turn, declined question, subject correction and stale response. No production modifications before lease reconciliation. Independent no-conflict work may begin on test fixtures in this branch.
R002+: 1 runtime planner/turn contract; 2 timing and parse reuse; 3 semantic Sniffer/evidence; 4 graph/registry and storage; 5 conversation V2 and correction; 6 voice/validated transport design; 7 UI separation; 8 acceptance/safety/Release/Ritual handoff. Use small batches, avoid file overlap and integrate incrementally. No claim of eight independent agents unless actually dispatched.
Order: baseline -> measured safe wins -> one decision/one parse -> intelligence wiring -> production vertical -> native/performance -> deployment. Target: visible acknowledgment <100 ms; local planning <100 ms p95; local substantive reply <300 ms p95; approved model text <2s p50; first audio <3s p50; response <5s p95; interrupt <150ms p95; 16.7ms 60Hz frame budget. Proposed, not measurements; record cold/warm, typed/voice, route, network, profile size, physical device, sample count, no-result rates.

## Fixed certification register — 24 gates
Each gate is 0=open/unverified, 1=source+passing targeted checks on exact commit, 2=independent native/integration evidence (or equivalent relevant integration for server-only) with exact artifact parity. Score = sum/48; full gates = count(2)/24. Planned work, documentation alone, code presence, unexecuted fixtures, mock-only acceptance, or deployment claim without receipts earns no points. Start 0/48 because this is a new audit-defined program, not zero existing functionality; backfill only with verified qualifying receipts. Keep baseline denominator fixed unless owner approves change with old/new mapping.
| ID | Gate | State |
|---|---|---|
| A01 | Pin both repos, runtime route inventory, lease map | 0 |
| A02 | Characterization baseline for current behavior and regression | 0 |
| A03 | One versioned turn analysis and one authoritative planner | 0 |
| A04 | Stale/cancel/consent scope invariants at every side effect | 0 |
| P01 | End-to-end timing baseline, p50/p95, failure denominators | 0 |
| P02 | Parse reuse and bounded historical index with invalidation | 0 |
| P03 | Nonblocking visual updates and bounded synchronous writes | 0 |
| P04 | Measured latency and physical-device responsiveness targets | 0 |
| I01 | Semantic event, meaning, emotion, candidate belief, behavior | 0 |
| I02 | Evidence provenance and exact user correction/refusal | 0 |
| I03 | Canonical graph/registry retrieval and approved relationship joins | 0 |
| I04 | Trusted intelligence consumer contract, no unauthorized actions | 0 |
| D01 | Schema/version compatibility and stable evidence identities | 0 |
| D02 | Common writer, concurrency and rollback proof | 0 |
| D03 | Longitudinal observations distinguished from calculated change | 0 |
| C01 | V2 live capability/consent and recovery routing | 0 |
| C02 | Listening, subject continuity, ambiguity and correction holdout | 0 |
| C03 | Grounding, claim validation and style/safety rule reconciliation | 0 |
| V01 | Voice playback, interruption and recognition acceptance | 0 |
| V02 | Approved-response transport design/acceptance; owner hold honored | 0 |
| U01 | Journal/Imprints/Avatar/Body render same approved evidence | 0 |
| U02 | Story-to-Release/Ritual vertical, explicit confirmed actions | 0 |
| Q01 | Crisis assistance, privacy, release rules and adversarial QA | 0 |
| Q02 | Exact canonical artifacts, independent CI, deployed native proof | 0 |

## Every round, no stale reporting
Fresh main/branch heads, mailbox tail, exact source/test/artifact SHA, test command/pass/fail/skipped and environment; identify source-only vs native vs production. Gate IDs before/after, score delta and rationale, exact blockers and responsible party, changes to risk/next package, new executive handoff and mailbox entry. A zero delta is valid only with evidence and named blocker; never inflate score. Do not reuse dated status as today's fact. Record no code when no code changed. If GitHub app trigger fails, report missing run, ask integrator for exact-head local receipt, no claim of CI pass. If canonical artifacts stale, no integration-ready claim. Keep this register separate from existing V2 and production board; ask Claude to update public board only when accepted production changes justify it. No parallel edits to shared mailbox without blob SHA compare; append only, preserve all entries.

## Round R000 receipt
- Branch created at exact MOB main fd18972ef40fd99fe846a3cdd1f9cb312de46c98.
- Read current mailbox through GPT R061 and Claude R010; read WHATS-RUNNING and status board. 
- No source code or tests executed; no milestone credit. Architecture program 0/48, strict 0/24; 24 open. Existing product 7/11 and V2 41/60 are separate dated register readings.
- Active leases, production config, physical device, current CI and exact existing automation scope not confirmed. Automation lookup attempted and unavailable in this session.
- Next: post questions, await only overlap/config decisions; prepare isolated baseline fixtures and call inventory, use agreed scope, implement safe bounded improvements. Do not stall non-overlapping planning/fixtures on unrelated owner calls.
