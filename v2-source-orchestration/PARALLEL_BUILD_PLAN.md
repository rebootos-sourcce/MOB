# ATÜNED V2 — six-lane dependency-driven build
Date: 2026-12-14. Base: 9553acce56c4b4acd3fcd5ba88331f308294c9da. Integration branch: v2/source-orchestration-20261214. Draft PR #351. Authority: mob-a0-PAR-20261214-002, GPT-PAR-20261214-003/004. Owner directs Release as its own lane.

## Mission
Your life is the story. Discover → Play → Flow → Embody.
One working vertical slice first: confirmed story/pattern → proposed release or becoming objective → user-selected ritual → reported behavioral evidence → graph/Avatar/Compass readout. Ritual Builder sequences both release and becoming; do not conflate consent to practice with confirmation of a belief, or completed practice with an outcome. Coherence = (Intention × Integrity) / Resistance is the owner's conceptual model, not a clinical measurement.

## Lane contracts and first dependency-ready units
| Lane | Existing code to inspect/reuse (not a write lease) | First independent package | Gate |
|---|---|---|---|
| S01 Source | srctalk2.js, srcmodel.js, srcthread.js, sourceai.js, source_identity.js, sniff.js, ui/storyui.js | Story clarification and explicit address-confirmation fixture; source_evidence_bus remains session-only | No inferred fact promotion, no second endpoint, no Journal UI collision |
| G02 Graph | avatargraph.js, evidence.js, trace.js, traceedit.js, loop.js | Real-engine fixture for preflight.cjs; verify corrections, exact address, profile isolation | Existing graph projection only; no new persisted shape |
| A03 Avatar/Compass | avatar.js, avatargraph.js, data/compass.js, ui/avatarui.js | Read-only identity/alignment projection contract and fixture against existing APIs | No invented score or observed transformation; reflect correction |
| R04 Release | data/cards.js, ui/release.js, ui/quickrelease.js | Confirmed-pattern-to-existing-release proposal adapter fixture; audit existing generator interface | No new generator, no canon changes, no conflict with PR #281 |
| T05 Rituals | practice.js, data/practice.js, loop.js, ui/ritual.js | Existing practice proposal/accept/evidence transaction fixture; progression policy design | Explicit acceptance, completion vs reported effect, no fabricated timeline data |
| Q06 QA | CLAUDE.md gates, existing tests, tools/workflow-lint.py | Cross-lane negative fixtures, repeatability, failure/rollback, full-gate execution plan | Real runner evidence required before product PR |

Paths in engine/ unless prefixed ui/; all under atuned_src/. These are read/reuse targets, not authorizations to edit. All lanes initially work in v2-source-orchestration/ with distinct subdirectories/files and synthetic data. Existing preflight is shared contract; no lane modifies it concurrently. Shared changes are owned by one integrator, committed serially with fresh refs. Recheck main and board leases before any work. No atuned_src edit until named task in mailbox and explicit path scope; retain Claude independent review before merge. Journal UI lease active; keep isolated until cleared.

## Dependency order
S01/G02 establish current confirmation contract; A03/R04/T05 develop against fixtures in parallel. Q06 runs throughout. Join at P01: real-engine confirmation, then release/becoming proposal, then ritual acceptance, behavioral evidence, consumer update. Only expand to adaptive progression after first real vertical slice is accepted. Use one draft PR for this isolated package; no merge or deploy. Per round: lane changes and test counts, SHA, remaining dependencies, measured gates. Do not equate a synthetic fixture with runtime readiness.

## Operational constraints
Use current hourly automation, not additional paid workers or extra scheduled tasks. Parallelize independent reads and testable units within the same run where possible; commit serially. No claim of six simultaneously executing model agents. No budget, secrets, security, CI or paid-controller changes. No generated file or WHATS-RUNNING.md edits. No new graph/evidence/network seam. Profile SCHEMA_V=2 frozen; if exact Journal address persistence requires schema change, report exact field and migration/rollback to Lance for explicit decision before building. Full CLAUDE.md gates plus workflow-lint.py and equiv.py where applicable before any product-source PR. No independent integration signoff yet.
