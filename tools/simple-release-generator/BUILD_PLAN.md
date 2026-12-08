# Simple Release Generator: recursive build ledger

Scope: standalone tool in this directory. Branch: release/simple-generator-demo-mvp-20261208. Never deploy or merge the production application from this branch without owner approval. Do not edit Cara's workbook, the main application, another team's work, secrets, or unrelated files. The MOB repository is public: use synthetic test stories only. Keep live-provider tests opt-in, never expose credentials or real client data.

## Current evidence (2026-12-08)
- Demo 01 baseline: imported and 22 browser checks reported passing in local Chromium, before the Demo 02 changes.
- Demo 02: shared contract, near-duplicate review warnings, immutable paired replacement, 50 synthetic benchmark stories, local-only HTTP server and injectable provider service, receipt-bound story confirmation, and minimized provider payload.
- Current branch regression: 29 checks passed by evaluating the committed suite against its fetched code with a mocked provider. No real-provider semantic evaluation and no current-version browser run claimed.
- Reproduce with Node 22+: `node tools/simple-release-generator/test.mjs`.
- Local demo: `node tools/simple-release-generator/server.mjs`; no live provider without an authorized environment key. No secret in client code or GitHub.
- Current source baseline commit: f5a282a9d3479003665c6a25a39c60010fe0c100.

## Milestones and exit gates
| ID | Milestone | Status / exit gate |
|---|---|---|
| M01 | Product foundation and architecture | Partial: formalize versioned requirements and rulebook precedence; preserve existing release labels and HTML schema. |
| M02 | Art direction | Partial: preserve Demo 01 visual language, inspect current desktop/mobile screenshots, improve accessibility, no new visual direction without reason. |
| M03 | UI/UX | Partial: complete story/confirm/practice/export flow, add paired editing, progress and clear failure states, run actual browser regressions. |
| M04 | Story sniffer | Partial: evidence-grounded discovery and receipt gate implemented; evaluate 50 synthetic cases for actual interpretation quality. |
| M05 | Emotional escalation | Open: contextual five-phase progression, no forced emotion or invented biography, assess outputs with rubric. |
| M06 | Release engine | Partial: validate 100 release statements, review near-duplicates, add targeted repair rather than regenerating whole card. |
| M07 | Reframes | Partial: 100 corresponding reframes, immutable pair repair implemented in contract; verify semantic correspondence and agency. |
| M08 | Integrity and QA | Partial: 29 mocked regression checks pass; build blinded human-review rubric, distinguish structural from semantic checks, retain appropriate support handling. |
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
1. Add explicit emotional escalation and pair-level evaluation rubric with clear distinction between release and reframe. Add negative regression cases.
2. Wire pair editing and repair into the current UI. Add opt-in local progress/save/resume and deletion. Confirm exports preserve the original four sections.
3. Test browser UX at desktop and mobile sizes, keyboard and touch behavior, review art direction, reduce friction.
4. Add optional secure narration and mock interoperability, document production threat model and acceptance.
