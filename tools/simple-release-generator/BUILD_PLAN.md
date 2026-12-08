# Simple Release Generator: recursive build ledger

Scope: standalone tool in this directory. Branch: release/simple-generator-demo-mvp-20261208. Never deploy or merge the production application from this branch without owner approval. Do not edit Cara's workbook, the main application, another team's work, secrets, or unrelated files. The MOB repository is public: use synthetic test stories only. Keep live-provider tests opt-in, never expose credentials or real client data.

## Current evidence (2026-12-08)
- Demo 01 baseline: imported and 22 browser checks reported passing in local Chromium, before the Demo 02 changes.
- Demo 02: shared contract, near-duplicate review warnings, immutable paired replacement, 50 synthetic benchmark stories, local-only HTTP server and injectable provider service, receipt-bound story confirmation, and minimized provider payload.
- Demo 03: contextual phase addresses, separate final root synthesis/repair, eight-dimension human review rubric, manual pair editing and one-step undo; preserve the four-section export path.
- Current branch regression: 48 checks passed by evaluating the committed suite against fetched source with mocked provider and injected DOM stubs. The 19 new checks cover phase addresses, quality gates, editing, undo and invalid/stale selection refusal. No real-provider semantic evaluation or current-version Chromium run claimed.
- Reproduce with Node 22+: `node tools/simple-release-generator/test.mjs`.
- Local demo: `node tools/simple-release-generator/server.mjs`; no live provider without an authorized environment key. No secret in client code or GitHub.
- Current tested source commits: contract 230c873b886919b9faf8e39192b5c294124b00bb; UI 1efe1bc73f599807efccf30154ff93ba5ce2491e; suite 47b022f7d03d90923974229867d3a632807ba57a. Human evaluation rubric: QUALITY_RUBRIC.md.

## Milestones and exit gates
| ID | Milestone | Status / exit gate |
|---|---|---|
| M01 | Product foundation and architecture | Partial: formalize versioned requirements and rulebook precedence; preserve existing release labels and HTML schema. |
| M02 | Art direction | Partial: preserve Demo 01 visual language, inspect current desktop/mobile screenshots, improve accessibility, no new visual direction without reason. |
| M03 | UI/UX | Partial: complete story/confirm/practice/export flow, paired editing and undo implemented; add progress and clear failure states, run actual browser regressions. |
| M04 | Story sniffer | Partial: evidence-grounded discovery and receipt gate implemented; evaluate 50 synthetic cases for actual interpretation quality. |
| M05 | Emotional escalation | Partial: six explicit phase addresses including root synthesis and repair, contextual generation rules, and human-review rubric implemented; evaluate actual outputs. |
| M06 | Release engine | Partial: validate 100 release statements, review near-duplicates, manual targeted pair repair implemented; AI-assisted selective repair remains. |
| M07 | Reframes | Partial: 100 corresponding reframes, immutable pair repair implemented and wired into UI; verify semantic correspondence and agency. |
| M08 | Integrity and QA | Partial: 48 mocked regression checks pass; human-review rubric and blind review procedure documented, distinguish structural from semantic checks, retain appropriate support handling. |
| M09 | Narration | Open: optional Marin only through authenticated server, no robotic fallback; mock first; live generation requires separate authorized key and test. |
| M10 | Portability | Partial: preserve HTML/JSON/copy/print, 200 ordered statements and tula.release-pattern schema; re-test latest version. |
| M11 | Demo integration | Open: run current browser regressions, review screenshots, document reproducible demo startup and handoff. |
| M12 | Pattern library | Open: opt-in local-only persistence, versioning, resume, import, delete; never store sensitive narratives without user choice. |
| M13 | Interoperability | Open: versioned data contract and mock ATÜNED adapter; do not modify production integration without explicit approval. |
| M14 | Production security | Open: authentication design, consent and data boundaries, quota controls and threat model; localhost is not a public deployment. |
| M15 | MVP acceptance | Open: current browser and mocked regressions green, real semantic evaluation with approval, human pilot and deployment review. No claim of production-ready or clinical efficacy without evidence. |

## Recursive execution
At each run: inspect current branch and this ledger, pick the highest priority feasible unfinished item, read actual code, implement it with narrow scoped changes, run applicable deterministic regression tests and real browser tests when tools permit, commit tested code to this branch, refetch to verify, update ledger with commit hashes, actual tests, remaining issues and next item. Use milestones and explicit acceptance gates, not invented percentages. A test that cannot run is unverified, not passed. Keep the product experience simple. Work through art direction, UX, intelligence, validation, persistence, interoperability, and production readiness. Use mock provider responses and synthetic data until separate live authorization. No background promises; scheduled runs are the recurring mechanism. If all autonomous work is complete but a human or live credential gate remains, report the exact gate and pause rather than repeatedly changing code or claiming completion. When all applicable gates are genuinely met, stop the recurring task and hand over a draft PR for owner review.

## Next
1. Implement opt-in local progress/save/resume and deletion, with atomic validation, clear data disclosure, and regression cases. Preserve export schema.
2. Add targeted AI-assisted pair repair with explicit user review, receipt binding and mock tests. Retain manual editing and undo. Confirm exports preserve the original four sections.
3. Test browser UX at desktop and mobile sizes, keyboard and touch behavior, review art direction, reduce friction.
4. Add optional secure narration and mock interoperability, document production threat model and acceptance.
