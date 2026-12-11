Plan, board ref inversion-behaviors-missing, module nerve-coherence, 11 December

- [x] Load mob-canon section 8, then read the May 2026 manuscript's own passages (five steps, Decoherent Blueprint, Eight Mirror Pairs) directly
- [x] Fresh grep of atuned_src: what already exists (MIRROR, BLUEPRINT, CIRCLES, CASCADE, DESCENT, mirrorAt, compassAt, darkRead, circleAt, insParasPath's lowest axis). Missing: the five step spiral itself
- [x] Pick the figure set on real grounds, flagged as the team's pick
- [x] Data: engine/data/spiral.js, SPIRAL rows keyed by identity, each step's book line and its rung, plus SPIRAL_PICK
- [x] Reader: engine/spiral.js, spiralAt(r), read only, never an input to CQ, DQ, SQ, PULL or expression
- [x] MANIFEST and export.js
- [x] tests/engine.js, sentence style
- [x] BUILD-engine.sh, BUILD.sh, node tests/engine.js green, count read off the run
- [x] Verify: BUILD-engine.sh (host free, 60/60), BUILD.sh (0 findings), node tests/engine.js (main baseline 9394 passed/0 failed; branch 9425/0 before the fix below was applied the count briefly read 1 failed)
- [x] Found and fixed a real bug in the drafted SPIRAL test: its "clear field" fixture used reset(0,0,6), which sets S.law directly but never touches the saved profile lawRec() reads for measured, so the field was genuinely unread (by the same rule Summary and Insight already silence on) and spiralAt returned null, not a stage-0 reading. Fixed by loading a real profile through the boundary (blankProfile + p.laws filled + loadProfile) the way this file's own ownnamed3 group already does, so the fixture is actually read with nothing held.
- [x] node tests/insightread.js (447/0) and node tests/srcline.js (191/0) also green on the branch, unaffected
- [x] Commit, push, do not merge
