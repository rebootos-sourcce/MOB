# Independent pilot and release evidence — execution packet

This packet is not a release, approval, participant recruitment record, or claim that the MVP is finished. The 81-task milestone register remains authoritative. Automated tests are engineering evidence only.

## Before testing

Owner confirms supported Windows versions, reference CPU/GPU/RAM/disk, approved social channels/accounts, offline policy, support and signing scope. Pin the exact candidate Git commit and verified executable SHA-256. Resolve packaged launch, physical capture/ASR, social integration and staging failures. Never send customer media, tokens, signed URLs, or actual consent documents to a repository. Keep consent and detailed observations in a restricted evidence store; use references and pseudonymous P01–P05 in the report.

## Five-creator test protocol

Recruit five distinct representative consenting creators using approved physical Windows machines and clean test profiles. Observer gives the same task brief, no coaching unless the participant requests help. Record elapsed time, assistance, completion, defect severity and evidence reference for each:
1. Verify the approved artifact, launch, review permissions and actual microphone-only disclosure.
2. Select source/camera/microphone; record a short take, pause/resume and marker; inspect original.
3. Transcribe actual consented speech, review and trim; undo one edit; render derivative.
4. Generate/inspect captions, title, chapters, metadata and local export; verify output and original.
5. Reopen application, locate saved project and export. Use only authorized test accounts/staging for optional separately approved external flows.

Success means all required local steps complete unaided. Threshold four of five; all serious P0/P1 defects must be resolved and retested against exact candidate. Do not replace participants with bots, hosted runners or synthetic speech. Re-run affected gates after any fix; record exact build. Participant consent is not publication consent.

## Gate validation

Copy release-evidence-template.json into a restricted test location and populate only real verified evidence. Run node scripts/studio-release-gate.cjs path-to-report.json from repository root. A nonzero exit means gate not satisfied. A structural pass does not authenticate references or independently certify evidence, grant permission to publish, or trigger deployment. The independent reviewer must inspect actual reports and attest tasks; owner must explicitly approve exact candidate. Tag/publish only through separately authorized release process, never through this validator.

The current template is deliberately unfilled and must fail. T02, T48 and T52 require external input. Full release additionally depends on all partially implemented or unverified tasks, including native social writes and provider approvals, representative ASR, real devices, and live isolated staging.
