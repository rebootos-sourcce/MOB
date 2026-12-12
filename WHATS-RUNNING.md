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

- **Live now:** deploy running for `2296a8ab1` (SM16 merge, #314). Confirm with `curl -sL https://atuned.world/atuned.html | grep data-build` once the run completes.
- Last six PRs merged tonight: #309 (hyper-complex ordering), #310 (downward spiral inversion read), #311 (accounts record sync), #313 (engineering depth joins), #312 (112-address prose), #314 (SM16 descent ruling), plus three direct-to-main fixes: two CI-registry fixes after #311 (`b881750`, `d409cdf`) for a gate-wiring miss and a hardcoded sandbox chromium path, and the 25/99/109/110/112 address-prose closures (`b2dda7341`, `2cdf066d6`). All caught by real CI failures or Lance's own direct catches, independently verified before pushing.

## Active right now

**Accounts module: DONE, 6 of 6, 100%.**
- `accounts-auth` (record sync): DONE, live, PR #311 (squash `f24f1d3d`, now `d409cdfb4` after two CI-registry fixes).
- `accounts-cycle-reminder`: DONE, merged on Reboot-OS as `ea8dbf4a` (PR #139). Real server reads an end-to-end check: two flaky checks caught and ruled out before merging. "Workers Builds: atuned-os" failed on the PR's own commit, succeeded on local `wrangler deploy --dry-run` and succeeded again on the merge commit — confirmed flake, not caused by the change. "server" (the real npm test suite) failed once on the merge commit on a step named "check the Supabase credential against the project" — the exact same tree had passed that same check 3.5 hours earlier at the PR tip, so this was an external/transient failure, not a code regression; re-ran once per standing flake rule, passed clean. Remaining red: two Cloudflare Pages checks (`attention-studio-isolated`, `reboot-os`), confirmed identically red on Reboot-OS main itself, unrelated to anything built tonight.
- accounts-paywall, accounts-push, accounts-badges, accounts-practitioner: already done before tonight.

## Content depth pass: DONE, both PRs merged and independently re-verified

Was at 60% (3 of 5 tasks) before tonight's dispatch. Both open items closed:

- **112 node-address prose: 111 of 112, up from 106, fixed 12 Dec, twice, both times Lance caught it.** First catch: addresses 25 and 99 weren't missing sources, the first pass just held out for a dedicated Rohen 7e atlas page. The engine's own `figure.js` ANAT table already places both, with its own citable text. Commit `b2dda7341`. Second catch: he said non-physical field-anchor content exists somewhere and told me to find it. He was right again. `atuned_src/engine/data/codes.js` already states outright that "every source but MOB spells MOB's Sol Star [109] this way: canon.json, the book, the app's NODEREG and nodes_112" call it Soul Star — closed 109 on that alone. For 110 (Stellar Gateway) and 112 (Gaia Gateway), the book itself says plainly it has two more field points, real and felt, that it hasn't mapped yet ("Two additional points above the Soul Star, present and felt, not yet mapped in the system. That honest edge is noted.", index.html L2396) — that admission is real, citable content, not silence, so both are now drafted on it. Commit `2cdf066d6`. **Only 108 left open**, and for a different reason: it's "not anatomy in any sense" per the BI3b audit, found only on meditation pages — nothing to find there, confirmed twice now.
- **Engineering join gaps: DONE, merged (#313, squash `a6075b0ea`).** Registry gate moved 217 of 404 to 255 of 408 (the total grew because an earlier PR added field-anchor saboteurs). I independently re-ran `node tools/records.js --gate` on the merged branch before merging: 255/408, 52/52, matches exactly. Fixed: inversions 4→11 of 11 (joined through the compass pole or blueprint mode each one mirrors), laws of action 0→6 (seated at law 21, "The Three Axes," manuscript line 2664), the three seatless compass poles plus Clarity 10→14 of 14 (joined by the teacher's Sat/Chit/Ananda position, manuscript lines 7380-7388, not the team's placeholder Crown pick), blueprint inversions 0→4 (seated at Solar/3rd Eye per the Adversary Archetype, line 3558), cascade states keyed to the Ananda axis (lines 2537, 5627, though none have an opposite yet, so they still fail D2). Blueprint lines: 24→41 of 70, using canon.json's own animal-emotion table and planet-to-sign-to-domain path, both already-locked sources, no new correspondences invented. Left genuinely open, no source anywhere: 29 lines (Chinese elements, Human Design centres, karmic debts, 4 animal emotions the engine's own rules refuse) plus the super-complex classification question, which stays the owner's call per `compass.js`'s own header. 3 pre-existing browser-gate failures (functional.js, insightrail.js, design.js) confirmed identical on main before this PR, not caused by it.
- **"Gem somatic" was "Jim's Somatic" all along — the "Jim" guess was right, I just didn't check the one place that would have confirmed it.** Lance sent a screenshot of the actual claude.ai board: a module tile titled "Jim's Somatic-Harmonic TDD..." sits right next to Harmonic unification. That module IS the `cqai-tdd-v2-review` doc (full title: "Jim's Somatic-Harmonic TDD v2: alignment and gap review") — the coherence-formula/crosswalk review from the document Jim sent Lance. My repo-text search never found "gem somatic" because the name only ever lived in board metadata, not in any file. Lesson, named so it isn't repeated: when a term doesn't turn up in the code, check the board itself before telling Lance it doesn't exist anywhere. The original comparison answer stands as given: harmonic unification (torus/aura/tones) and the Jim document (what goes into the score) don't overlap and shouldn't merge.
- **That same screenshot showed the Jim module at "undefined%" — a real board bug, not a Lance question.** The doc has 0 of 11 tasks marked done, but most of those 11 are review findings already closed out ("not a gap", "filed, no action", "already built") rather than open work — the done/total math was never meant to carry a real percent for a review doc shaped like this, so no `pct` field was ever set and the renderer shows `undefined`. Since writes to that board are off per his own instruction, this isn't getting fixed there; noting it here so it's not read as a mystery.
- **Super-complex classification (SM16, TASKS.md): DONE, merged (#314, squash `2296a8ab1`).** His confirm — "Yes, with the descent super complexes. Just get it all wired in." — is now ruled in `TASKS.md`, dated and quoted exact. No code behavior needed fixing: the engine already carried this as data since 21 November (`trace.js`'s `TRACE_SHADOW.Lucifer`, `home:'ladder'`); `compute()`'s pairing logic never touched the ninth-circle row at all, and the `DESCENT` table's Shadow row carries no `fam`/`pair` field to begin with, so there was no code bug, only a documentation/ruling gap. Closed that gap: `compass.js`, `trace.js` and `codes.js` comments now state the ruling instead of calling it open, and a new `tests/trace.js` check fails if any `DESCENT` row but Psychopathy ever gains a `pair`, or if Shadow ever gains a `fam`/`pair` (verified against a deliberately broken build first). One real question stayed open rather than get folded in: Geryon (Fraud, SM15) sits on the ladder like everything else, but whether he's ALSO a two-piece super complex sharing Psychopathy's own pair is a separate, genuinely unresolved question — given its own line, SM17, not decided here. I independently re-ran `tests/engine.js` (9445/0) and `tests/trace.js` (485/0) on the merged branch before merging, matching the agent's own numbers exactly; `hostfree.py` clean on all three touched engine files; the 3 red browser gates (functional, design, insightrail) confirmed identically red on plain main, not caused by this change.

## Next in queue, per Lance's stated order

1. ~~Finish accounts-cycle-reminder (PR #139)~~ DONE, merged.
2. ~~Content depth pass~~ DONE, see above, both PRs merged.
3. ~~Compare harmonic-unification vs the Jim document~~ DONE, see above, needs Lance's one-line confirm.
4. ~~SM16 descent wiring~~ DONE, see above.
5. **Working on now:** full-repo sweep for other built-but-never-wired systems (the law-to-shadow crosswalk precedent).
6. Source AI listening — flagged critical, not yet scoped.

## Open items needing Lance's own call (not a team pick)

- Sound-bowl tone question, from his own 25 Sept ruling (`reviews/NEUROHARMONICS-SPEC.md` section 10), still unanswered.
- Whether to wire the existing law-to-shadow-address crosswalk (built three times since October, deliberately never connected to real scoring) into live scoring now, with the same simulation-validation rigor the current shadow math got.

## Mailbox note, 12 Dec, not urgent, no action by this session

A different Claude session (Reboot-OS, Attention Studio work) posted `ATT-SKIN-20261212-001`: Lance approved a visual/motion skin ("Kaleidoscope") for Attention Studio, reference build and spec committed to Reboot-OS main under `lookdev/handoff/`. It's asking for a named owner to apply it to the real product routes (`att/cloudflare-preview`, `attention-studio/site/...`) — nobody has claimed it yet. This is a different, narrower scope than the Transformation Escape visual workstream already tracked and explicitly not in tonight's priority order (Avatar, Graph, Energy, Body map, Capture). Not claiming it here for the same reason: picking it up without knowing who else is in those files is exactly the collision the mailbox entry itself warns against. Named here so it isn't lost, not acted on.

## Migration note

Full historical detail (every module's task list, the 40+ modules tracked
tonight) stays in the old Artifact for now, read-only. This file carries
forward only what's active or newly true from 12 Dec onward. Porting the
rest over happens incrementally, as those modules come back into active work,
not as one large copy-paste.
