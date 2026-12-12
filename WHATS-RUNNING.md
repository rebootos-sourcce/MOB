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

- **Live now:** deploy running for `3e39c510a` (#312 merge, on top of #313's merge `a6075b0ea`). Confirm with `curl -sL https://atuned.world/atuned.html | grep data-build` once the run completes.
- Last five PRs merged tonight: #309 (hyper-complex ordering), #310 (downward spiral inversion read), #311 (accounts record sync), #313 (engineering depth joins), #312 (112-address prose), plus two direct-to-main CI-registry fixes after #311 (`b881750`, `d409cdf`) for a gate-wiring miss and a hardcoded sandbox chromium path, both caught by real CI failures and independently verified before pushing.

## Active right now

**Accounts module: DONE, 6 of 6, 100%.**
- `accounts-auth` (record sync): DONE, live, PR #311 (squash `f24f1d3d`, now `d409cdfb4` after two CI-registry fixes).
- `accounts-cycle-reminder`: DONE, merged on Reboot-OS as `ea8dbf4a` (PR #139). Real server reads an end-to-end check: two flaky checks caught and ruled out before merging. "Workers Builds: atuned-os" failed on the PR's own commit, succeeded on local `wrangler deploy --dry-run` and succeeded again on the merge commit — confirmed flake, not caused by the change. "server" (the real npm test suite) failed once on the merge commit on a step named "check the Supabase credential against the project" — the exact same tree had passed that same check 3.5 hours earlier at the PR tip, so this was an external/transient failure, not a code regression; re-ran once per standing flake rule, passed clean. Remaining red: two Cloudflare Pages checks (`attention-studio-isolated`, `reboot-os`), confirmed identically red on Reboot-OS main itself, unrelated to anything built tonight.
- accounts-paywall, accounts-push, accounts-badges, accounts-practitioner: already done before tonight.

## Content depth pass: DONE, both PRs merged and independently re-verified

Was at 60% (3 of 5 tasks) before tonight's dispatch. Both open items closed:

- **112 node-address prose: DONE, merged (#312, squash `3e39c510a`).** 106 of 112 addresses got real, sourced prose (anatomy cited to Rohen 7e / brain atlas / chart points, plus the book's own claim per address). 6 left open with a named reason each, no real source exists for them: addresses 25 (no plexus page), 99 (a brain network, not one structure), 108/109/110/112 (field anchors, not anatomy). I independently re-ran `node tools/address-prose.js --check` on the merged branch before merging: matched the agent's own count exactly (106/6), zero em dashes, spot-checked three citations against the real manuscript and atlas pages, all real.
- **Engineering join gaps: DONE, merged (#313, squash `a6075b0ea`).** Registry gate moved 217 of 404 to 255 of 408 (the total grew because an earlier PR added field-anchor saboteurs). I independently re-ran `node tools/records.js --gate` on the merged branch before merging: 255/408, 52/52, matches exactly. Fixed: inversions 4→11 of 11 (joined through the compass pole or blueprint mode each one mirrors), laws of action 0→6 (seated at law 21, "The Three Axes," manuscript line 2664), the three seatless compass poles plus Clarity 10→14 of 14 (joined by the teacher's Sat/Chit/Ananda position, manuscript lines 7380-7388, not the team's placeholder Crown pick), blueprint inversions 0→4 (seated at Solar/3rd Eye per the Adversary Archetype, line 3558), cascade states keyed to the Ananda axis (lines 2537, 5627, though none have an opposite yet, so they still fail D2). Blueprint lines: 24→41 of 70, using canon.json's own animal-emotion table and planet-to-sign-to-domain path, both already-locked sources, no new correspondences invented. Left genuinely open, no source anywhere: 29 lines (Chinese elements, Human Design centres, karmic debts, 4 animal emotions the engine's own rules refuse) plus the super-complex classification question, which stays the owner's call per `compass.js`'s own header. 3 pre-existing browser-gate failures (functional.js, insightrail.js, design.js) confirmed identical on main before this PR, not caused by it.
- **Harmonic unification vs "Jim" document: ANSWERED, needs Lance's one-line confirm.** They are not the same and should not merge. No file/commit anywhere in either repo says "gem somatic" — best real guess is that's voice-to-text for "Jim" (the cqai-tdd-v2-review nickname). If that's right: harmonic unification (torus/aura/tones, engine/charfield.js + harmonic.js) only draws and plays scores `compute()` already produced, never feeds back into scoring, per Lance's own cq-unified.md section G ruling. The Jim document is the coherence-formula/crosswalk side, what goes INTO the score — no code overlap found. One real link: if the crosswalk ever gets wired into live scoring, every address score it touches shifts what the harmonic layer draws and plays. **Needs Lance:** confirm "gem somatic" = "Jim," otherwise this guess is wrong and the question needs re-asking.

## Next in queue, per Lance's stated order

1. ~~Finish accounts-cycle-reminder (PR #139)~~ DONE, merged.
2. ~~Content depth pass~~ DONE, see above, both PRs merged.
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
