# Executive handshake: the build thread takes integration of the whole site

## 21 December, in force. Read this first. Where it disagrees with anything below, this wins.

Owner rules 312 to 316 (Reboot-OS `lookdev/design_studio/LANCE_RULES.md`). His words: "Make sure those motherfuckers are doing everything one to one. That they're not breaking it, that they have the paths to the other files, that they check the files before they upload any work."

**1. One line to live: `trunk`.** Push finished work to `trunk`, never deploy `main` by hand:
`git fetch origin && tools/merge-main.sh origin/trunk && git push origin HEAD:trunk`.
Every push builds, smoke-tests at 1920 and on a phone, goes live on atuned.world in about 7 minutes, and moves `main`. Anything merged into `main` is folded into `trunk` by the design thread's watch, after the page gates below pass. The full gates run nightly at midnight Pacific. "One PR per page against main" and "Lance approves every merge" below are replaced by this.

**2. The target is 1920 x 1080.** Rails 370 at 1920 (`tests/avatar2.js` asserts it). The 1440 values below are history. Smaller windows must not break.

**3. One to one with the approved comp.** Open the comp file itself, never a description of it. Where they are:

| Page | Approved comp |
|---|---|
| Field round 14 | Reboot-OS `lookdev/design_studio/approved_targets/flat_r14_R14.html` (+ rules after it) |
| Body round 4 | `approved_targets/body4_body4_aura.html` |
| Imprints round 11 | `approved_targets/imprints11_imprints11.html` (version A) |
| Release pop-up | `approved_targets/release4_release4.html`, `release4_release4_flow.html`, `release2_release2.html`, `release2_release2_prompt.html` |
| Quick and the Welcome cases | `approved_targets/quick2_quick.html`, `quick2_quick_release.html`, `quick2_welcome_*.html`, `quick2_icons.html` |
| Journal round 3 | `lookdev/design_studio/journal/journal3.html` |
| Story / CQ round 11 | `approved_targets/cq_cq_F_sofia.png` |
| Avatar | MOB `docs/design/avatar/` (handshake, wireframes). R12 review: not approved to build yet. |
| Everything else | the live Field and Body style; Snow lighting only, no beige or cream |

All Reboot-OS paths are on branch `claude/app-migration-decision-yx56cj` (`git show origin/claude/app-migration-decision-yx56cj:<path>`). If a part has no comp, ask on #385; do not invent.

**4. Check before you push. No push without all four:**
1. Build: `./atuned_src/BUILD-engine.sh && ./atuned_src/BUILD.sh && ./funnel/BUILD-single.sh`.
2. Green: `node tools/products.js`, `python3 tools/workflow-lint.py`, `node tests/trunksmoke.js`, and the gate of every page you touched (`tests/navpour.js`, `bodyrail.js`, `compass.js`, `storycq.js`, `avatar2.js`, `insightrail.js`, `kbrail.js`, `design.js`, `quick-release-*.js`, `release*.js`).
3. Look: one side-by-side PNG at 1920 on Sofia (comp left, build right) for any screen you changed. Fix or name every difference.
4. Post one line on #385: branch, commit, what it changes, gate counts, the PNG.

**5. Scrappy (rule 313), no excuses (315), no apologies (316).** Smallest working change goes live fast. Never skip or weaken a gate. Report what is live.


19 December 2026. From the design thread to the build thread. Replaces the 18 December handshake
(`EXECUTIVE_HANDSHAKE_2026-12-18.md`), which stays for the record.

## The deal

Lance, 19 December: "Let's have the other thread do all of your integration while you and I continue doing design."

| Thread | Owns | Writes to |
|---|---|---|
| **Build thread** (you) | Everything that goes into the app and onto atuned.world, stem to stern: the shell, every approved page, the engine changes a page needs, deploy, and proof that it is live. | MOB only (`atuned_src/`, `docs/design/`, gates). |
| **Design thread** | Every page's design until Lance approves it, the rulings log, the brand guide, the production board. | Reboot-OS only. Never writes to MOB. |

The design thread does not build. The build thread does not design: when a page cannot be built exactly as
approved, it asks; it does not invent. Lance approves every merge.

## Read these first, in this order

| # | What | Where |
|---|---|---|
| 1 | This handshake | Reboot-OS `r15-review`, `files-and-brand/design/EXECUTIVE_HANDSHAKE.md` (same text in branch `claude/app-migration-decision-yx56cj`, `lookdev/design_studio/`) |
| 2 | **Brand guide and toolkit**: type, colour, icons, controls, motion, layout, every page approved so far, section 0.0 for what changed since 18 Dec | `files-and-brand/design/ATUNED_DESIGN_SYSTEM.html` on `r15-review` (version of 19 Dec, frame ruled). MOB `docs/design/atuned_design_system.html` is the 18 Dec copy: replace it with this one. Also MOB `BRAND.md`. |
| 3 | **The rulings**, numbered 1 to 272, his words | `lookdev/design_studio/LANCE_RULES.md` |
| 4 | **The known gaps in the written spec**: 92 items, 35 of them "a builder following this text would build the wrong thing" | `lookdev/design_studio/qa/HANDOFF_AUDIT.md` (18 Dec). Read the section for a page before you build it. |
| 5 | The approved board (pictures of every approved page) | `files-and-brand/design/ATUNED_APPROVED_BOARD.html` and `pages/` |
| 6 | MOB's build spec | MOB `docs/design/APPROVED_PAGES.md`, `mockups/`, `pages/` |

Paths starting `lookdev/` are on Reboot-OS branch `claude/app-migration-decision-yx56cj`.

## Which source wins

The audit found the written spec and the pictures disagree in places. When they do:

1. Lance's latest ruling in `LANCE_RULES.md` (a higher number beats a lower one).
2. The approved comp, opened in a browser and measured. The HTML comps are drawn to the pixel.
3. `APPROVED_PAGES.md` text.
4. The toolkit.

If those still leave a choice, it is a question for the design thread, not a guess. Write it in
`docs/design/BUILD_STATUS.md` (below) and keep building the parts that are clear.

## The frame changed today: use 300 / 760 / 300

Ruling 272, "Use 300 everywhere." It replaces the 281 / 798 / 281 in MOB `APPROVED_PAGES.md` ("Shared frame")
and the 351 / 658 / 351 the live Field uses.

| Part | Value at 1440 x 900 |
|---|---|
| Left rail | x 24, width 300 |
| Centre column | x 340, width 760 |
| Right rail (Insight panel) | x 1116, width 300 |
| Vertical band | top 120, bottom 884 (764 tall) |
| Gutters | 24 outside, 16 between |
| Top menu | the track starts on the centre column's left edge, x 340 (rule 183's principle; the number moved). Quick is the first item (rules 227, 235). |

Make these shell tokens, set once, so no page hard-codes a width. Comps drawn before today use 281 or 351;
lay their rails out at 300 and their centres at 760. Already redrawn at 300, so you can see how the parts
settle: Journal, Compass, Ritual builder (`lookdev/design_studio/rails300/`, side by side in
`rails300/rails300.html`). Two adjustments were needed there: the Compass Hz pill moved into the station row,
and the Compass chips start at the card's inner edge. If anything else stops fitting at 300, ask.

## What to build, in order

One branch and one PR per item, against MOB `main`.

| # | Item | Approved | Source to build from | Notes |
|---|---|---|---|---|
| 1 | **The shell, on every screen** | rules 152, 160, 183, 227, 235, 272 | toolkit sections 0.1 and the header; audit "Every page" list | White page, Onest everywhere, header 104 tall with its hairline, the menu with Quick first, the person pill, the tooltip (ink bubble, two sentences). Every existing screen moves into the 300 / 760 / 300 frame, including screens not yet redesigned: they keep their content and work as today. |
| 2 | **Privacy: OpenAI never gets user data** | ruling 262 | `HANDOFF_MOB_BOARD_2026-12-19.md`, the Journal section | Remove the "Let OpenAI write Source AI's replies" toggle and its text (`atuned_src/ui/storyui.js`: the srchistory label and `srcModelDoorHtml()`; `atuned_src/engine/srcmodel.js`: `SRC_MODEL_SAY`). No option to allow it. "Use my past entries to connect patterns" moves to sign-up. |
| 3 | **Field, round 14** | 18 Dec | `lookdev/design_studio/approved_targets/flat_r14_R14.html`, `flat_r14_prototype_r14.html`, `flat_*.png` | The live Field is not built to round 14: `lookdev/design_studio/qa/FIELD_DEFECTS.md` lists the 46 differences (left rail, Insight panel, menu, header). Toolkit section 9 has the Field pieces 3 to 7. The comp predates rules 141, 142, 162, 183, 227, 235 and 272 (README in `approved_targets/`). |
| 4 | **Release pop-up**, five screens and the Welcome cases | 18 Dec | MOB `mockups/release*.html`; `approved_targets/release4_*.html` | Shared: Imprints and Quick open it. Audit "Release pop-up" list for the missing numbers. |
| 5 | **Quick** | 18 Dec | MOB `mockups/quick.html`, `quick_release.html` | Audiobook is the open book, Binaural the two tones. Text box without the glow. |
| 6 | **Imprints, round 11** | 18 Dec | MOB `mockups/imprints.html`; `approved_targets/imprints11_*.html` | No Vault mockup exists: ask before building the Vault side. |
| 7 | **Story and CQ, round 11**: the whole Story page, not only the bezel | 18 Dec | `approved_targets/cq_cq_F_sofia.png`, `cq_cq_F_james.png`; `lookdev/design_studio/cq/` | The room, the cloud, the Talk button, the centre seed, the record dot removed from the dial, and the bezel (rules 177, 178, 181, 186, 187, 190, 196). Picture only, no HTML mockup: the audit's "Story / CQ" list says what is unspecified; ask for those. |
| 8 | **Body, round 4** | 18 Dec | MOB `mockups/body.html`; `approved_targets/body4_body4_aura.*` | Stage is the room renderer (`EnvFX`), coloured by CQ. |
| 9 | **Journal, round 3** | 18 Dec ("Let's ship it") | `lookdev/design_studio/rails300/journal_300.html` (at 300); `journal/journal3.html`, `journal3_type.html` | Spec text ready to paste into `APPROVED_PAGES.md`: `HANDOFF_MOB_BOARD_2026-12-19.md`. Give some example imprints more than one tag. |
| 10 | **Knowledge base video pop-up** | ruling 251 | the Knowledge base rounds in https://claude.ai/artifact/UhDR6DL3KAzHsb8V7YxP3R; `lookdev/design_studio/kc2/` | Talk to Source AI in the right rail as on the Field; Next in the right rail's lower-right corner; the centre does not move. |

After these, each new approval arrives the same way (below) and joins the end of this list.

## Do not build yet

| Page | State | When it is approved you will need |
|---|---|---|
| Compass, round 2d (vector pyramid F) | in review | A performance check: the board is a 3.9 MB SVG with about 890 swaying groups. Source `lookdev/design_studio/compass/r2/`, at 300 in `rails300/compass_300.html`. |
| Ritual builder, round 2 | in review | An engine rule row: challenges are 3 levels of 21 days, `[21, 42, 63]` (ruling 248); the engine has 5 levels of 7 to 42 days today. |
| Knowledge base page (formula, laws) | in review | Not yet. |
| Avatar (with Become, Mask, Boundary), Energetics, Summary, Analytics, Intake, Achievements, the smaller screens (Games, Reflect, Questions, Settings, Account, Practitioner), the paywall pop-up, the CQ boot animation, the funnel | not designed | These screens keep working as they are today, inside the new shell. |

## Rules for every PR

- Never hand-edit `source.html`: edit `atuned_src/`, then build. Never reorder `MANIFEST`.
- `gates-pass` green before merge. Never skip, disable or weaken a gate to get green.
- No em dashes anywhere in MOB, commit messages and PR bodies included.
- Every number shown is real (rule 6); a real number is shown only if Lance asked to see it (rule 7).
- Every icon and label shows its meaning on hover. Spacing even; nothing flush against its neighbour.
- Desktop only (rule 157).
- OpenAI never receives user data (ruling 262).
- Screenshots before every push.

## Done means

A page is done only when all of these are true:

1. The live page sits beside its comp at **1440 x 900** and **2000 x 1014**, in the PR, and matches.
2. A checklist in the PR: every part of the comp, marked built, not built, or differs (with why).
3. `gates-pass` green.
4. Lance has OK'd the merge.
5. Merged to `main`, deployed, and seen on **atuned.world** (rule 269): the app's `data-build` stamp shows the merge commit.

## How the two threads talk

- **Design to build.** When Lance approves a page, the design thread updates the production hub (Reboot-OS
  `r15-review`, `files-and-brand/design/`: the README table, the board, `pages/`) and writes a dated note with
  the section text for `APPROVED_PAGES.md`. Lance tells you. You copy the comp and the section into MOB
  `docs/design/`.
- **Build to design.** Keep `docs/design/BUILD_STATUS.md` in MOB: one row per page (not started, in PR with link,
  merged, live with the build stamp), plus every question for the design thread. The design thread reads it
  with `git show` and answers in the hub.
- **Questions for Lance** go with a concrete example in his terms (what he would see or tap), never a file name.

## Open, for Lance

- **Wider than 1440.** His window is 2000 x 1014. Either the rails stay 300 and the centre column grows, or the
  whole 1440 page stays fixed and sits centred. Not ruled. Until it is, keep the comps' behaviour (the 1440 page,
  unchanged) and show both widths in every PR.

## State of the site, 19 December

- atuned.world/atuned serves MOB `main` (build stamp `v1 1db144c 2026-12-19 02:36` when last checked; `main` is now
  `91b45e1`, Source AI voice work).
- Only the Field redesign code (PRs 359 to 362) is in the app, and not to round 14. None of items 1 to 10 above is
  built.

## The team review behind this handshake

The design thread reviewed what the build thread needs through the build, QA, art, product and UX lenses
(done by the design thread itself, per rule 161). Found and handled:

| Gap | Handled |
|---|---|
| MOB's spec still says 281 / 798 / 281 | Frame section above; ruling 272 |
| The Journal approval is not in MOB | Item 9, with the ready section text |
| MOB's brand guide is the 18 Dec copy | 19 Dec copy in the hub; replace MOB's |
| The written spec has 35 wrong-build and 43 ambiguous items | "Which source wins", and read the audit section per page |
| The live Field is not round 14 (46 differences) | Item 3, with `FIELD_DEFECTS.md` |
| MOB's build order leaves out the Field and most of the Story page | Items 3 and 7 |
| The privacy ruling sits inside the Journal note | Item 2, on its own |
| No definition of done or of "live" | "Done means" |
| No way to send questions back | `BUILD_STATUS.md` |
| Story/CQ and the Imprints Vault have no HTML mockup | Flagged at items 6 and 7: ask, do not invent |
| Behaviour wider than 1440 is not ruled | Open, for Lance |
