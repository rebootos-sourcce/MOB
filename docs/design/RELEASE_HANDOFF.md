# Release pop-up handoff (item 4)

Branch `claude/release-r-item4`, worktree `/home/user/MOB-release`, based on origin/main `d3cdbf3f4` (#373). Work is a WIP: source is written, built products are STALE (rebuild pending). Not merged. HOLD: do not merge or push to main until the owner says clear (three design PRs are landing: #371, Ritual round 9, Field round 14).

## Goal and comps
Replace the full-screen Release (with Set up screen) by a card pop-up over the page, five screens plus Welcome cases. Match, do not redesign.
- Welcome: docs/design/mockups/release_welcome_*.html (cases one, three, one chakra, two chakras), his four lines word for word in docs/design/APPROVED_PAGES.md.
- Release and Reframe: docs/design/mockups/release_flow.html, docs/design/pages/release_flow.png (rails of four lanes, address row, prompt chips, carousel with red recycle disc, dial row, End session).
- Rest: release_flow.png (ring with time alone, Done).
- Results: release_flow.png (hero, hope line, Released list, baseline CQ before and after, Back pill).
- Also docs/design/mockups/release.html, quick_release.html, docs/design/pages/release*.png, EXECUTIVE_HANDSHAKE.md (Release pop-up section).
- Card 55.9vw x 85.7vh, top 12.9vh, gradient #EEF1F2 to #DDE6EA, edge inset 1.5px #B0C8D6, grey scrim. Accent #2F6E92, alarm #D14743, recharge #00885C. One pill 200x48 in the same place on every screen. 44px tap floor.

## Done (source, uncommitted before this commit)
- Welcome, Release, Reframe, Rest, Results rewritten in atuned_src/ui/release.js (relRender, relShell, relTop, relRails, relAddrRow, relChipsHtml, relRunDial, relResults top block, relPopCss).
- Welcome cases: relChosenBands (chakra inferred: 1 to 2 seats, each at least 2 queued addresses and every held address with sq>0), relChosenHtml, relHelloName ("You"/blank gives "Hello.").
- relOpen(nodeIds,from): UI door; sets dose = max(1,min(100,round(100/plan blocks))) and goes straight to Welcome. relPick unchanged (lower door, phase idle). quickLimit, mini, rerun, empty plan, showOnly do not auto-begin.
- Tests updated to follow the page (nothing loosened).

## Not done
1. REBUILD. Source has edits newer than the built products (chip 17px, dot margin, count said+put, bank row hide, .rel-bk overlay). source.html and atuned-packed.html in this commit are from the earlier build.
2. tests/releaseflow.js (new gate, 1440x900 and 2000x1014) has NEVER been run. Fix what fails; do not loosen.
3. boot gate was mid-run, killed. Re-run.
4. releasechain: last run 66 passed, 6 failed (clicked removed #relrest Skip). Test patched since, not re-run.
5. release-screen red: exit 1. Remaining failures are "P0 run is at Pride, four blocks drawn", "generator run at Pride/Fear draws four blocks", "a refused save stays marked unsaved" with "Target crashed" then TypeError reading checkpoint. Same crash against /home/user/MOB/source.html (main), so I believe it is the sandbox. The swipe-left failure was a real test bug, fixed.
6. tests/floors.json: add "releaseflow": N (count from a green run summed over both widths) with an about note. release-screen floor is 237 and must not be lowered; reconcile with the new count read off a green run. tools/workflow-lint.py currently fails only R5 "releaseflow ... floors.json does not name".
7. Not yet run after rebuild: golden, relwire, relguards, relvoice, allowance, audiobook, honest, journey2, onboarding2, protocol, sound, voice, examples-showonly, gift, quick-release-*, guide, nocaption, landing, voicesend, monitor, voice check, design.js (4 known reds), functional.js (5 known reds). Passed on the earlier build: engine 9614, insightread 447, srcline 191, srclinepage 25, release-percent 7, firstrelease 98, collide 972, insightrail 82, funnel 326, nocaption 40, unpack 828, guide 308.
8. Screenshots at 1440 and 2000 into docs/design/shots/release/ (welcome_one, welcome_three, welcome_chakra, welcome_chakras, release, reframe, rest, results). For chakra cases use bands of 3 or 4 held addresses. Compare to the comps by eye.
9. BUILD_STATUS row 4: set state, PR link, live stamp (curl -sL https://atuned.world/atuned | grep -oE "[0-9a-f]{7} 2026-12-[0-9]+ [0-9:]+"), and add a "From item 4" questions section (list below). Do not touch WHATS-RUNNING.md or boards/status.json.
10. PR via gh api REST only; squash merge only after owner says clear.

## Files edited
- atuned_src/ui/release.js: the whole pop-up (main edit).
- atuned_src/ui/{ritual,avatarui,summarypanel,avharm,avmask,loopread,imprints,map,ritbank,drills,storyui,summary}.js: relPick( became relOpen( and typeof relPick became typeof relOpen at every UI call site. quickrelease.js and onboard.js stay on relPick.
- tests/release-screen.js: card geometry, lanes, aria-labels, forced settle, hero regex, swipe index, CQ before/after.
- tests/release-percent.js: relOpen, welcome phase, plate ring is .rel-addr .rel-seatd.
- tests/firstrelease.js, golden.js, honest.js, onboarding2.js, gift.js, releasechain.js, journey2.js, relwire.js, relvoice.js: removed #relrest Skip, replaced by (RUN.settleAt&&(RUN.settleAt-=REL_SETTLE_S*1000,relSecond()),null); golden reads .rel-basev b.
- tests/releaseflow.js: new gate.
- .github/workflows/deploy.yml: releaseflow gate after release-screen. tools/workflow-lint.py: 'releaseflow': ('node tests/releaseflow.js', 20). tests/floors.json: NOT yet edited (see Not done 6).
- source.html, atuned-packed.html: stale build products.

## Commands (repo root /home/user/MOB-release; one build at a time, BUILD.sh takes about 2.5 min, run in background and poll because the tool limit is 120s)
    ./atuned_src/BUILD.sh
    ./atuned_src/BUILD-engine.sh
    funnel/BUILD-single.sh
    node tools/pack.js
    node tools/products.js
Gates (export NODE_PATH=/usr/local/lib/node_modules_global): node tests/engine.js; insightread; functional.js; collide; design.js; insightrail; tools/monitor.js; funnel; boot; srcline; srclinepage; release-screen; releaseflow; release-percent; releasechain; firstrelease; golden; relwire; relguards; relvoice; guide; nocaption; unpack; landing; voicesend; python3 .claude/skills/atuned-voice/check.py --objections; python3 tools/workflow-lint.py.

## Conflict plan
Both builders regenerate source.html and atuned-packed.html. On rebase onto origin/main, resolve atuned_src and tests by hand, then REBUILD products with the commands above. Never revert built products to either side.

## Do not touch (design thread's files, until they say clear)
atuned_src/shell/head.html, shell/body.html; ui/rit9.js, insightui.js, inforail.js, insharm.js, wheel.js, personas.js, fieldbar.js, ui.js, guide.js; engine/ritex.js; tests/ritweek.js, flowtools.js, collide.js. My diff touches none. Laws of Action ring is gone (no verpArrows/gateHit); Insight dots sit under the reading; Field left rail always open. Also never touch WHATS-RUNNING.md, boards/status.json, Reboot-OS, srcVetLine/qcheck.js, voice server, secrets. The voice is never sent a name or the person's words (tests/voicesend.js).

## Decisions where comps were silent (list as questions on row 4)
1. Run = 100 patterns (dose round(100/blocks)); one address is exactly 100, three give 96. 6s per line (REL_SPACE_W 15). Real time about 12:20 for three addresses.
2. Lit word in "I am letting go of": pass p lights word (p-1)%6, head lights none.
3. Chakra case is inferred, nothing records the pick.
4. Set up screen gone; voice, narrator, pace, dose, tone keep saved values but have no control in the pop-up.
5. Rest has Done only (no Skip, no 2-minute floor); Quick Release host keeps Skip.
6. Bank row shows only when a line is picked; red recycle disc is the heavy mark.
7. Old Results sections stay below the comp core.
8. Source AI mark and italic stay on generated lines (15 Nov ruling).
9. Comp "15%" replaces the earlier no-percent ruling; "Your CQ/Up" replaced by baseline before and after.
10. No name: "Hello."
11. Bookmark disc drawn on every screen, disabled outside the run.
12. Onboarding mini run and Quick Release stay on relPick and old flows; Quick ready inherits the card skin.
