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
