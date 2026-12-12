# What's running

This replaces the claude.ai Artifact board ("Atuned, what's running") as the
live status tracker. Reason: that board needed a claude.ai permission popup
to write to, on a timer that expired after any long idle gap or container
restart, and kept surfacing an unanswered popup to Lance when he came back.
A file in this repo needs no popup, ever, under any permission mode this
session runs in. The old Artifact (https://claude.ai/artifact/Mp6ZS8AZjcqhp9r9c3NZJu)
stays up as historical record of everything before 12 Dec; nothing further
is written there.

Updated in place, in git, same discipline as DECISIONS.md and TASKS.md:
read before writing, state only what's confirmed against real code or a
real CI run, never a guess.

## Deploy / live

- **Live now:** commit `d409cdfb4`, confirmed by `curl -sL https://atuned.world/atuned.html | grep data-build` reading `v1 d409cdf 2026-12-12 02:10`.
- Last three PRs merged tonight: #309 (hyper-complex ordering), #310 (downward spiral inversion read), #311 (accounts record sync), plus two direct-to-main CI-registry fixes after #311 (`b881750`, `d409cdf`) for a gate-wiring miss and a hardcoded sandbox chromium path, both caught by real CI failures and independently verified before pushing.

## Active right now

**Accounts module** (was 4 of 6, now 5 of 6 pending this merge):
- `accounts-auth` (record sync): DONE, live, PR #311.
- `accounts-cycle-reminder`: built on Reboot-OS PR #139 (https://github.com/rebootos-sourcce/Reboot-OS/pull/139), not yet merged. CI check: two Cloudflare Pages failures on that commit (`attention-studio-isolated`, `reboot-os`) confirmed pre-existing — identical failures on Reboot-OS main itself, unrelated to this PR. One real difference found: "Workers Builds: atuned-os" is green on main but red on this PR's commit — currently investigating before merging, not yet explained as pre-existing or caused by this change.

## Next in queue, per Lance's stated order

1. Finish accounts-cycle-reminder (PR #139) — in progress.
2. Content depth pass (3 agents).
3. Compare harmonic-unification module against the "Jim" TDD review (cqai-tdd-v2-review) — are they the same scope, should they merge.
4. Full-repo sweep for other built-but-never-wired systems (the law-to-shadow crosswalk precedent).
5. Source AI listening — flagged critical, not yet scoped.

## Open items needing Lance's own call (not a team pick)

- Sound-bowl tone question, from his own 25 Sept ruling (`reviews/NEUROHARMONICS-SPEC.md` section 10), still unanswered.
- Whether to wire the existing law-to-shadow-address crosswalk (built three times since October, deliberately never connected to real scoring) into live scoring now, with the same simulation-validation rigor the current shadow math got.

## Migration note

Full historical detail (every module's task list, the 40+ modules tracked
tonight) stays in the old Artifact for now, read-only. This file carries
forward only what's active or newly true from 12 Dec onward. Porting the
rest over happens incrementally, as those modules come back into active work,
not as one large copy-paste.
