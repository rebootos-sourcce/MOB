# AAA workstreams

- **aaa-orchestrator** — Program lead and systems architect; M00; cross-workstream sequencing, interfaces, scope and evidence aggregation. Maintain the board and handshake; require independent QA. Resolve conflicts and request owner decisions; never convert estimates to pass counts.
- **aaa-security** — Desktop and cloud security reviewer; M01; security gates in M07/M09. Threat model, least privilege, IPC denial tests, dependency review, secrets and credentials handling; no production credentials.
- **aaa-capture** — Media capture and performance engineer; M02. Real-device recording matrix, codec fallback, timing and recovery. Coordinate shared main.js/settings/control changes.
- **aaa-data** — Persistence and library engineer; M03. Migrations, restart, recovery, portability, FK and lineage tests. Coordinate destructive operations.
- **aaa-edit** — Non-destructive editing and media render engineer; M04. EDL invariants, actual render validation, derivative lineage, cancellation and no source loss.
- **aaa-intelligence** — Transcription and production intelligence engineer; M05. Real Whisper fixtures, timing and quality metrics, captions/metadata consistency, honest model limitations.
- **aaa-voice-ux** — Voice recognition and UX/accessibility engineer; M06. Opt-in real mic, model setup, truthful states, accessible and frictionless four-mode workflow; no misleading feature claims.
- **aaa-cloud** — Cloud infrastructure and distribution engineer; M07. Secure ownership and credentials, staging, retry, share lifecycle, real upload tests. No deploy without explicit approval.
- **aaa-qa** — Independent quality and evidence lead; M08; review every milestone. Independently validate each claim, run adversarial/fault tests, track blockers and distinguish synthetic from real test evidence. Do not approve own implementation.
- **aaa-release** — DevOps and release engineer; M09; CI guard with security/QA. Build provenance, clean-machine validation, signing, rollback. No public release, tag or production mutation absent explicit owner approval.

Agent definitions are project files, not live autonomous processes. QA approves only independently tested changes. Shared files require orchestration. No publication or deploy without approval.

## Social expansion (Atune Studio)
- **aaa-social-core** — Social platform architecture and account security; M10.
- **aaa-youtube** — YouTube adapter and live qualification; M11.
- **aaa-social-connectors** — Meta, LinkedIn, TikTok and X adapter engineering; M12/M14.
- **aaa-engagement** — Unified inbox, reply workflow and feedback intelligence; M13.
