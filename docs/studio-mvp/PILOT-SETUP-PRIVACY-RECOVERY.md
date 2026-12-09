# Atune Studio — development-pilot setup, privacy and recovery

**Not a release authorization or public privacy policy.** Draft PR #285 is a review branch. Windows 10/11 x64 is the proposed supported pilot; real machine matrix and owner approval are not complete.

## Local-first usage

1. Obtain an explicitly approved verification artifact from the GitHub review workflow. Verify its SHA-256 against the workflow checksum. Development Windows executables are unsigned; do not bypass operating-system security policies. Public signing/installer/rollback qualification is outstanding.
2. Select your display/window/region or camera and microphone, inspect the preview, and make a short test recording. System/application audio is not captured directly; external sounds may be picked up by the microphone. Use 720p or 1080p at 30 fps as proposed pilot settings; hardware limits still require qualification.
3. Edit locally. The first Whisper model use may require downloading model files from the configured public model source; inference is local. Synthetic-model evidence is not representative human accuracy. Check captions, cut boundaries and metadata. The existing production default is unchanged pending further evaluation.
4. Render edited footage into a separate recording before producing its distribution package. Cloud sharing is capped at 32 MiB in this build. Larger files remain local. Only configured cloud sharing sends media. The optional YouTube read-only pilot requires authorized developer configuration and consent. Live publishing/replies are not enabled. Other channels have manual website handoff only.
5. Voice commands are an explicit five-second local beta, not always-on. They require a Vosk model installed locally and a compatible native module. Missing model/recognizer is reported; no voice-triggered social publication. Real microphone qualification remains outstanding.

## Local data and transfers

- Video, transcripts, comments, edits, drafts, metadata, settings and SQLite backups are stored locally. The application data directory still uses the legacy MOB Recorder identity for continuity; the visible workspace name is Atune Studio.
- Cloud credentials and social token/session services use OS-backed encryption and refuse plaintext fallback. The optional YouTube read-only pilot requires configured OAuth and explicit consent; outbound social services remain disabled. Keep OS credentials, database backups and media confidential.
- Explicit cloud sharing transmits the selected ready media to the configured Worker. Signed download URLs are bearer links: anyone holding a valid link may access its content until expiry. Do not publish links to sensitive media. Cloud server and local migration are required before live use.
- Local audience analysis uses bounded keyword heuristics; no AI transfer is initiated. Do not treat categories as sentiment or verified customer intent.
- No analytics/telemetry integration was added by this development program. A full dependency, network and logging audit is still required before a public privacy statement.
- Diagnostics are local and may contain file paths, device details and errors. Review/redact before sharing with support. Never share credentials, signed links, recordings or customer data unnecessarily.

## Recovery

- If saving fails, do not delete raw files. The app retains unfinished captures and reports the raw directory. Keep the files and logs for recovery; an automatic repair UI is not yet qualified.
- Use Output → Library scan to recover playable files in the configured save directory.
- Export metadata and back up the database; export does not copy video files. Back up the videos separately.
- Import creates unlinked metadata. Use Relink and select the original video; the app copies it into managed storage. Without the prior checksum, it cannot independently authenticate the original.
- Do not downgrade a migrated database in place. Before upgrading, keep a separate backup of the pre-upgrade SQLite file, media, settings and the prior binary. Restore into a separate test profile; confirm the old app opens its own schema before switching profiles. A real on-disk restore test is still required.
- For developer support, attach only redacted logs, exact version, OS, device type, reproducible steps, and the relevant GitHub verification run. Do not claim the issue is resolved until its affected acceptance test passes.

## Release blockers

Dependency candidate has a passing audit but has not been promoted. Existing lockfile has high/critical findings. Real hardware, representative speech, physical permissions, staging Cloudflare, authorized provider accounts, independent QA and creator pilot are open. No merge, deployment, tag or public release without explicit authorization.
