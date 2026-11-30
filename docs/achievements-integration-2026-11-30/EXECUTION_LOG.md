# Achievements integration, 2026-11-30

Base main: c3baa41eb4f17935d55c74b441477c72952c8997
Original seam: 4cb03d43e3360bc99aa321084d67f86e5b67fd76 (PR #168, preserved). Comparison: original branch 14 ahead, 832 behind main. This is a fresh integration candidate, NOT merge-ready or deployed.

## Changes
- Port progress engine and checkout fixture from original seam. Current NODES is 1..112, old zero-based check admitted 0 and excluded 112; now uses registry membership and canonical decimal IDs.
- Correct first-story evidence lookup; preserve unknown dates for state-only crossings; add current state evidence references rather than fabricate timestamps. Validate addition list types and bound evidence IDs. Increase receipt capacity pending final ontology denominator and long-duration migration tests.
- Add blank profile/validator and atomic active-record settlement around existing pPersist, including pSave, pSnap, pSaveSnap and import. Existing storage readback/rollback retained. This is source-level integration only, not a browser proof. Manifest loads progress after export.js because export.js replaces module.exports; ladder is earlier. No generated engine or HTML files edited.
- Isolated actual main ladder + candidate with registry IDs extracted from current NODES: address 1/112 credited, 0/01 refused, story evidence present, total 10; candidate/schema/test syntax checked. Full checkout gate and browser gates not run. Direct git clone unavailable (DNS); generated artifacts require rebuild from checkout.

## Next gates
Run tests/progress-seam.js, BUILD-engine.sh, BUILD.sh, hostfree, duplicate function, engine and full browser gates. Validate all direct writers, migration and failed-write rollback. No merge before these pass. Catalogue work and UI not yet included. See original seam contract for detailed acceptance criteria. Keep FEEDBACK-log/shared log current at integration.

## 2026-11-30 — continuation
- 266cb65: full reconstructed engine fixture: 1,223 exports, 52 seam assertions, 43 entity/durable storage assertions, 51,000 synthetic invariant checks (1,000 users / 183 days), all passed. Actual browser and committed products not yet verified.
- Added inline acknowledgement introductions (Saboteur, Complex, Hyper-Complex, Super-Complex, graph), current record and sight recheck, care and worked example suppression, atomic receipt save with retry. Uses existing lockSees, not a parallel entitlement decision. Sound baseline uses all persisted marks to avoid playing a newly visible old receipt when sight changes. No new reward rates.
- Remaining: named X structure writers, alias deduplication, browser gate, full rebuild/generated products, mainline merge. These are not silently declared complete.

## Acceptance boundary, continuation pass
- fcc4cc1: durable introductions and shared log; f8c2f99: canonical named-structure coverage bridge, future confirmation exclusion, identity matching, and stale release-feedback gate; 917ed4e: new host regression fixture.
- Reconstructed current candidate engine: 1,225 exports. All 52 seam, 43 entity/durability, 33 host assertions passed (128 direct assertions), and 51,000 six-month synthetic invariants passed again, zero failures. Host uses actual engine/storage with controlled reading, visibility and HTML inputs; this is not a DOM/browser execution. Source syntax checked for changed modules.
- All five introduction types persisted once; save failure rolls back disk and memory; wrong/detached profile, worked sample, care mode and locked tier refused; graph needs distinct times. Named structure composition coverage: 32/53, 21 explicitly missing. Existing source D4 leaves personal named-structure presentation to AI director; do not award a candidate solely from composition. Runtime entity keys remain operational in candidate.
- Integration checklist: obtain full checkout of candidate; rebuild engine and generated browser/funnel products using existing build scripts; run node tests/progress-seam.js, progress-entity.js, progress-host.js and progress-simulation.js, then all existing fast/browser gates; test real onboarding story confirmation, release Hit (control and voice), profile switch, migration, lock/care, undo/correction, reload and storage failure; check visual surfaces on mobile/desktop; reconcile concurrent main; update shared feedback log and request merge only after acceptance. No workflow modified and no production deployment performed. Direct checkout still blocked by DNS in this environment. Owner decisions to review: Fetter activation = explicit confirmed somatic address; Super-Complex Hit feedback uses existing sight tier; named-X presentation and aliases stay flagged. Do not confuse receipt points with CQ or claims of resolution.
