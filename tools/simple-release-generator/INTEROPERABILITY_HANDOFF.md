# ATÜNED Release Generator — local interchange handoff (v1)

Status: **Draft, adapter built with mocked tests. No production integration is authorized or implemented.** Date: 2026-12-09.

## Contract
- Source file: `interchange.mjs`; exports `createInterchange(C, artifact, progress, {consent:true})` and `readInterchange(C, payload)`.
- Envelope: `schema: "atuned.release-pattern.exchange"`, `version:1`, `transfer:"manual-only"`, `artifact` (canonical `tula.release-pattern` v1.0), `progress:{manuallyMarked:[0..50,0..50,0..50,0..50]}`.
- The standalone export is composed with `C.portableArtifact`, stripping transient discovery receipts, and `C.validateProgress`. The consumer validates again. Unrecognized envelope versions, malformed data, invalid practice or progress are rejected.
- **Explicit consent** is required to prepare any interchange envelope. Consent reflects intent to export or hand the practice to another system; it is not permission for telemetry, storage or sending to an AI provider.
- This adapter is pure JavaScript. It performs no I/O, HTTP, storage access or app mutation. The future main ATÜNED app is not modified here.

## Integration boundaries
- Integration team/owner owns any import UI, transport, authentication, purpose disclosure, revocation and secure storage. This PR only offers a mockable data contract.
- Sensitive fields include the original story and 200 statements; external sharing needs explicit informed consent and a privacy policy. Never include client records in public GitHub tests.
- Manual progress counts are self-reports, not a diagnostic score or guarantee of change. The actively read channel and line are **not** transferred as completion.
- The standalone HTML and native `tula.release-pattern` JSON exports remain unchanged. The interchange envelope is a separate optional integration interface, not a replacement.

## Test evidence and acceptance
- Suite includes consent refusal, envelope version, 200-statement roundtrip, progress fidelity, excluded review receipts, malformed/oversized JSON, invalid counts, and no transport/storage call sites. These were exercised with synthetic fixtures in isolated JavaScript execution.
- Pending: real Node CLI, main-app consumer mock integration, independent security review, browser QA and owner approval. There is no production deployment or live-provider access.

## Next
Create a separate **mock consumer test** in this directory and use synthetic data only; obtain explicit integration ownership and review before any modification outside `tools/simple-release-generator`.
