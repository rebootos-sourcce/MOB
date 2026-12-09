# Portable verification and rollback

The Windows MVP artifact is currently unsigned and portable, not an installer. It is not a public release. The build job packages without publishing, hashes the executable, and transfers it to a separate clean hosted Windows runner. The launch job verifies the SHA-256, runs the downloaded portable executable with synthetic capture and transcript in the throwaway test profile, and requires original and edited output media. This is automated packaging evidence, not actual end-user Windows 10/11 installation or hardware acceptance.

## Remaining manual acceptance (T50)
- On each approved clean physical machine, verify downloaded hash and signing policy. Do not disable OS protection to run unsigned code.
- Record app startup, permissions, executable removal, profile retention and media location.
- Before upgrading, preserve the exact old binary, database, settings, and media backups. Upgrade against a copied profile and verify schema, playback, capture, edits and exports.
- Roll back by restoring the old binary and its matching pre-upgrade profile in an isolated test environment. Do not run an older app against a newer schema.
- Portable removal is deletion of the executable, not automatic deletion of the user's recordings/profile. Verify explicit data removal separately and only after backup/consent.
- Log hardware/OS version, exact commit and hash, steps, results and independent reviewer. Do not mark T50 accepted until reviewed.

Installer, signing, real device qualification and release authorization remain unresolved.
