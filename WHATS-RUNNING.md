# What's running

**This is the only board as of 12 Dec, by Lance's own direct instruction.**
The claude.ai Artifact ("Atuned, what's running") kept surfacing a
permission popup on writes, settings.json is already at the ceiling
(`bypassPermissions` plus `Artifact`/`ArtifactData` explicitly allowed —
checked again 12 Dec, nothing higher exists in this repo to grant), and the
popup is a claude.ai-side gate this repo's config cannot reach. Lance's
words: "you're authorized to always turn off the what's running board."
Reading it is: no more writes to the Artifact from here. This file carries
every status update from now on. The old Artifact
(https://claude.ai/artifact/Mp6ZS8AZjcqhp9r9c3NZJu) stays up as historical
record of everything through 12 Dec; nothing further is written there.

Updated in place, in git, same discipline as DECISIONS.md and TASKS.md:
read before writing, state only what's confirmed against real code or a
real CI run, never a guess.

## Deploy / live

- **Live now:** commit `c2eaa7d44`, confirmed by `curl -sL https://atuned.world/atuned.html | grep data-build` reading `v1 c2eaa7d 2026-12-12 05:50`. Carries only this file's own board-migration fix, no product change.
- Last three PRs merged tonight: #309 (hyper-complex ordering), #310 (downward spiral inversion read), #311 (accounts record sync), plus two direct-to-main CI-registry fixes after #311 (`b881750`, `d409cdf`) for a gate-wiring miss and a hardcoded sandbox chromium path, both caught by real CI failures and independently verified before pushing.

## Active right now

**Accounts module: DONE, 6 of 6, 100%.**
- `accounts-auth` (record sync): DONE, live, PR #311 (squash `f24f1d3d`, now `d409cdfb4` after two CI-registry fixes).
- `accounts-cycle-reminder`: DONE, merged on Reboot-OS as `ea8dbf4a` (PR #139). Real server reads an end-to-end check: two flaky checks caught and ruled out before merging. "Workers Builds: atuned-os" failed on the PR's own commit, succeeded on local `wrangler deploy --dry-run` and succeeded again on the merge commit — confirmed flake, not caused by the change. "server" (the real npm test suite) failed once on the merge commit on a step named "check the Supabase credential against the project" — the exact same tree had passed that same check 3.5 hours earlier at the PR tip, so this was an external/transient failure, not a code regression; re-ran once per standing flake rule, passed clean. Remaining red: two Cloudflare Pages checks (`attention-studio-isolated`, `reboot-os`), confirmed identically red on Reboot-OS main itself, unrelated to anything built tonight.
- accounts-paywall, accounts-push, accounts-badges, accounts-practitioner: already done before tonight.

## Active right now (content depth pass, 3 agents dispatched 12 Dec)

- **112 node-address prose: DONE.** 106 of 112 addresses got real, sourced prose (anatomy cited to Rohen 7e / brain atlas / chart points, plus the book's own claim per address). 6 left open with a named reason each (no real anatomy or book source exists): addresses 25, 99, 108, 109, 110, 112. All gates green (engine 9443/0, insightread 447/0, srcline 191/0, voice check clean). PR open: https://github.com/rebootos-sourcce/MOB/pull/312
- **Engineering join gaps (circle-governors, inversions, blueprint lines, laws of action, compass poles, cascade states): IN PROGRESS.** Agent still running real browser gates before opening its PR.
- **Harmonic unification vs "Jim" document: ANSWERED, needs Lance's one-line confirm.** They are not the same and should not merge. No file/commit anywhere in either repo says "gem somatic" — best real guess is that's voice-to-text for "Jim" (the cqai-tdd-v2-review nickname). If that's right: harmonic unification (torus/aura/tones, engine/charfield.js + harmonic.js) only draws and plays scores `compute()` already produced, never feeds back into scoring, per Lance's own cq-unified.md section G ruling. The Jim document is the coherence-formula/crosswalk side, what goes INTO the score — no code overlap found. One real link: if the crosswalk ever gets wired into live scoring, every address score it touches shifts what the harmonic layer draws and plays. **Needs Lance:** confirm "gem somatic" = "Jim," otherwise this guess is wrong and the question needs re-asking.

## Next in queue, per Lance's stated order

1. ~~Finish accounts-cycle-reminder (PR #139)~~ DONE, merged.
2. ~~Content depth pass~~ IN PROGRESS, see above.
3. ~~Compare harmonic-unification vs the Jim document~~ DONE, see above, needs Lance's one-line confirm.
4. Full-repo sweep for other built-but-never-wired systems (the law-to-shadow crosswalk precedent).
5. Source AI listening — flagged critical, not yet scoped.

## Open items needing Lance's own call (not a team pick)

- Sound-bowl tone question, from his own 25 Sept ruling (`reviews/NEUROHARMONICS-SPEC.md` section 10), still unanswered.
- Whether to wire the existing law-to-shadow-address crosswalk (built three times since October, deliberately never connected to real scoring) into live scoring now, with the same simulation-validation rigor the current shadow math got.
- Confirm "gem somatic" = "Jim" (the TDD review nickname), per the harmonic-unification item above — if wrong, the real question is still open.

## Migration note

Full historical detail (every module's task list, the 40+ modules tracked
tonight) stays in the old Artifact for now, read-only. This file carries
forward only what's active or newly true from 12 Dec onward. Porting the
rest over happens incrementally, as those modules come back into active work,
not as one large copy-paste.
