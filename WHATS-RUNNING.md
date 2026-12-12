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

- **Live now:** deploy running for `b2dda7341` (the 25/99 address-prose fix, direct to main). Confirm with `curl -sL https://atuned.world/atuned.html | grep data-build` once the run completes; the two runs before it were superseded by this push and show "cancelled," which is normal concurrency behavior, not a failure.
- Last five PRs merged tonight: #309 (hyper-complex ordering), #310 (downward spiral inversion read), #311 (accounts record sync), #313 (engineering depth joins), #312 (112-address prose), plus two direct-to-main CI-registry fixes after #311 (`b881750`, `d409cdf`) for a gate-wiring miss and a hardcoded sandbox chromium path, both caught by real CI failures and independently verified before pushing.

## Active right now

**Accounts module: DONE, 6 of 6, 100%.**
- `accounts-auth` (record sync): DONE, live, PR #311 (squash `f24f1d3d`, now `d409cdfb4` after two CI-registry fixes).
- `accounts-cycle-reminder`: DONE, merged on Reboot-OS as `ea8dbf4a` (PR #139). Real server reads an end-to-end check: two flaky checks caught and ruled out before merging. "Workers Builds: atuned-os" failed on the PR's own commit, succeeded on local `wrangler deploy --dry-run` and succeeded again on the merge commit — confirmed flake, not caused by the change. "server" (the real npm test suite) failed once on the merge commit on a step named "check the Supabase credential against the project" — the exact same tree had passed that same check 3.5 hours earlier at the PR tip, so this was an external/transient failure, not a code regression; re-ran once per standing flake rule, passed clean. Remaining red: two Cloudflare Pages checks (`attention-studio-isolated`, `reboot-os`), confirmed identically red on Reboot-OS main itself, unrelated to anything built tonight.
- accounts-paywall, accounts-push, accounts-badges, accounts-practitioner: already done before tonight.

## Content depth pass: DONE, both PRs merged and independently re-verified

Was at 60% (3 of 5 tasks) before tonight's dispatch. Both open items closed:

- **112 node-address prose: 108 of 112, up from 106, fixed 12 Dec per Lance's own catch.** He was right: the first pass held out for a dedicated Rohen 7e atlas page for addresses 25 and 99, but the engine's own `figure.js` ANAT table already places both, with its own citable text that pass didn't check. 25 sits in the Basti group (chart points `m.basti`, `112.belly`), its uterovaginal part per `research.js` ONEBODY (a real structure, present in one anatomical sex). 99 has real brain-atlas centroids for the default mode network's core regions; its best single hub, the posterior cingulate, is already address 95 (`research.js` NOSTRUCT). Commit `b2dda7341`, pushed direct to main (content-only JSON, no engine change, re-ran `node tools/address-prose.js --check` clean and `tests/engine.js` 9443/0 after). **4 left open, for a different reason than 25/99 were: no anatomy exists at all, not just no page citation.** 108 (Ascension Column) is "not anatomy in any sense" per the BI3b audit, found only on meditation pages. 109/110/112 (Sol Star, Stellar Gateway, Gaia Gateway) are field anchors the book in this repo never describes under those names; it only describes Soul Star and Earth Star, and canon.json numbers the four anchors in a different order than this table. Those 4 need either a real source turning up or an owner ruling on the naming/order mismatch, not more digging in the existing material, which has now been checked.
- **Engineering join gaps: DONE, merged (#313, squash `a6075b0ea`).** Registry gate moved 217 of 404 to 255 of 408 (the total grew because an earlier PR added field-anchor saboteurs). I independently re-ran `node tools/records.js --gate` on the merged branch before merging: 255/408, 52/52, matches exactly. Fixed: inversions 4→11 of 11 (joined through the compass pole or blueprint mode each one mirrors), laws of action 0→6 (seated at law 21, "The Three Axes," manuscript line 2664), the three seatless compass poles plus Clarity 10→14 of 14 (joined by the teacher's Sat/Chit/Ananda position, manuscript lines 7380-7388, not the team's placeholder Crown pick), blueprint inversions 0→4 (seated at Solar/3rd Eye per the Adversary Archetype, line 3558), cascade states keyed to the Ananda axis (lines 2537, 5627, though none have an opposite yet, so they still fail D2). Blueprint lines: 24→41 of 70, using canon.json's own animal-emotion table and planet-to-sign-to-domain path, both already-locked sources, no new correspondences invented. Left genuinely open, no source anywhere: 29 lines (Chinese elements, Human Design centres, karmic debts, 4 animal emotions the engine's own rules refuse) plus the super-complex classification question, which stays the owner's call per `compass.js`'s own header. 3 pre-existing browser-gate failures (functional.js, insightrail.js, design.js) confirmed identical on main before this PR, not caused by it.
- **Harmonic unification vs "gem somatic": the "Jim" guess was wrong, re-opened.** Lance doesn't recognize "Jim Somatic" either and asked for the words around the original question, so here they are verbatim, from his own earlier message tonight: "...Then we can get the 3 on the content depth pass, because that should be pretty easy. **And then we move to what's the difference between harmonic unification and gem somatic? Are they the same and it should be pulled in the same?** And after doing a deep dive, what code do we have that you are keeping? Because it scares me that I see so many buckets that need to be done..." The surrounding context (worrying about duplicate/redundant systems, code already built that the team hasn't found) suggests "gem somatic" names a real second system or module, not the TDD-review nickname. No file, commit, or PR in either repo matches "gem somatic" or "GEM" under any spelling searched so far. Still open, needs Lance: what he actually meant, or any other wording he remembers from around that moment.
- **Super-complex classification (SM16, TASKS.md): a real record already exists, this is a confirm, not a build.** `atuned_src/engine/data/compass.js`'s own DESCENT table already models exactly the reframe TASKS.md records Lance proposing in an earlier round: "Psychopathy is the descent... Inferno itself, the nine layers is the descent of no empathy... from sociopath to psychopath" (Narcissism -> Machiavellianism -> Sociopathy -> Psychopathy, live on main). TASKS.md's own note on SM16 says this reading should be read back to him plainly rather than assumed, because it was never confirmed. Nothing further to search for here; it's logged correctly as his call, waiting on the same confirm it's been waiting on since that round.

## Next in queue, per Lance's stated order

1. ~~Finish accounts-cycle-reminder (PR #139)~~ DONE, merged.
2. ~~Content depth pass~~ DONE, see above, both PRs merged.
3. ~~Compare harmonic-unification vs the Jim document~~ DONE, see above, needs Lance's one-line confirm.
4. **Working on now:** waiting for the "gem somatic" words to come back from Lance (asked above), and confirming the latest deploy lands. Nothing else queued underneath this until those are answered or he says move on.
5. Full-repo sweep for other built-but-never-wired systems (the law-to-shadow crosswalk precedent).
6. Source AI listening — flagged critical, not yet scoped.

## Open items needing Lance's own call (not a team pick)

- Sound-bowl tone question, from his own 25 Sept ruling (`reviews/NEUROHARMONICS-SPEC.md` section 10), still unanswered.
- Whether to wire the existing law-to-shadow-address crosswalk (built three times since October, deliberately never connected to real scoring) into live scoring now, with the same simulation-validation rigor the current shadow math got.
- What "gem somatic" actually names, per the harmonic-unification item above — the quoted context is there, waiting on his memory of it.
- Confirm (or correct) the SM16 descent reading, per the harmonic-unification item above — the real record already exists, it just needs his yes or no.

## Migration note

Full historical detail (every module's task list, the 40+ modules tracked
tonight) stays in the old Artifact for now, read-only. This file carries
forward only what's active or newly true from 12 Dec onward. Porting the
rest over happens incrementally, as those modules come back into active work,
not as one large copy-paste.
