# SOURCE architecture executive handoff R013
2026-12-15 | Owner Lance Powell | GPT architecture | Claude native integration

## Resume and scope
Read R012, main WHATS-RUNNING and shared mailbox through mob-a0-PAR-20261215-013. Exact branch head c4aba6609daa366f71a2ad6e9a562f551bbfcb4c, full working tree from shallow single-branch checkout (history depth 1, 6,718 tracked checkout entries). Git access recovered in this environment. No active architecture Journal/Avatar leases or independent integration receipt. R011 corrected native gate remains sole integration request. Hold new runtime candidates; main/V2/CI/schema/deploy not modified. No additional integration application request.

Claude's -013 baseline-vs-review receipts assign Quick Release cross-tab and V2 onboarding Not now to the separate V2 owner under scoped schema/onboard leases; pre-existing locked-drill mobile feedback and design failures to Claude's main backlog. That ownership split is not permission for architecture to edit either source file.

## Native exact-head characterization (new in R013)
Node v24.24.0, Python 3.12.16, isolated filesystem, no external service or device tests. Original tree clean before and after; source and tests blob hashes checked from local files. Source engine 687e1c20bc9797d5e69295f3fdd66ddeedea8039, baseline schema 83e8b66733c38b83e736244f9545182859f8f07b, engine test dd8bc86373163fd16fbdb4ba6673d4d39a19d189.

| Command | Pass | Fail | Scope |
|---|---:|---:|---|
| node tests/engine.js | 9480 | 0 | unmodified full suite, 3m42.953s |
| node tests/srcthread.js | 40 | 0 | native Node, original artifact |
| node tests/avatargraph.js | 35 | 0 | native Node, graph module |
| node docs/source-architecture/r006/smoke.cjs | 21 | 0 | existing engine overlay, simulated hosts |
| node docs/source-architecture/r007/smoke.cjs | 26 | 0 | existing engine overlay, simulated hosts |
| node docs/source-architecture/r008/smoke.cjs | 18 | 0 | simulated host/source candidate |
| node docs/source-architecture/r009/preflight.cjs | 12 | 0 | preapply syntax and exact overlays |
| node docs/source-architecture/r009/route-smoke.cjs | 22 | 0 | extracted route, simulated hosts |
| node docs/source-architecture/r010/four-wide.cjs | 77 | 0 | 11 engine/49 semantic/11 dialogue/6 consumer |

All nine commands exited 0. 9,555 baseline assertions, 176 existing candidate assertions (not new cumulative candidate checks, duplicate execution counted once). Native Node execution != live browser integration. Full suite logs print known-bad BITE mutation failures as expected checks, actual summary zero failed. Browser R002 attempt exited 1 before receipt: system Chromium launcher missing binary; Playwright headless install failed at download. No browser p50/p95, live voice, preflight integration, physical-device or CI evidence.

### Native full-suite schema differential
Exact schema blob 51adec2a2e924be0422a5c9638f5f4731a8e15da from V2 pin 1189532a2870d3934f6f9e1c9e2308caf5edd109 fetched byte-for-byte, replaced the unique baseline schema occurrence in a *scratch copy* of engine.js, no changes to canonical checkout. Overlay Git blob b2040b4e32e1a411a499e965f327cb3f3758a2c0; SHA256 4a73d4fa04e2f377e2cb90daaba811010ed0d2c13d8756190a92e41fe578a777. Ran exact unchanged full tests/engine.js using ENGINE=/tmp/r013-v2-overlay.js. Baseline 9480 pass/0 fail; schema-only overlay 9475 pass/5 fail, exit 1. All five failures are grouped under Quick Release receipts on the record:
- first tab's save lands
- disk holds both tabs' spend (observed only 9:Rlimit:10 and 9:Rlimit:11)
- both receipts, five lines
- tab in hand reads same meter as disk
- single-writer record byte equality

This isolates the reproduced full-suite failure to the pinned schema change on the otherwise identical baseline, confirmed without V2 UI modifications. Not a full V2 checkout, no claim of exact prior retained test fixture identity, not a claim of actual browser atomicity. Native targeted reproduction executed the exact original eight-assertion T callback with fresh module loads and synthetic R012 fixtures for each:

| Fixture | Baseline | V2 schema overlay | V2 saveState |
|---|---:|---:|---|
| Clean | 8/8 | 8/8 | no refusal |
| Retained malformed story | 8/8 | 3/8 | StoryAnswerConflict |
| Retained malformed practice | 8/8 | 3/8 | PracticeConflict |

38 pass / 10 intentional repro failures / 48 total. Reproduce exactly by extracting the existing T('two tabs through the save'...) callback from tests/engine.js and executing with original K=i=>E.meterKey(9,'Rlimit',i) in isolated module. Before callback, bind memory store, write a blank profile carrying R012 malformed story/practice fixture, call pStore(), assert one refused row; clean skips preparation. Record saveState on each assertion. Full suite command uses ENGINE pointing at absolute scratch overlay path, from the original checkout root. Preserve opaque retained rows; do not skip validation or delete their bytes. Genuine changed or ambiguous opaque records must hold; separate exact common-writer transaction remains required.

### Baseline canonical rebuild (no candidate applied)
Ran in separate detached worktree on same pin:
- ./atuned_src/BUILD-engine.sh exit 0, hostfree self-test and host-free check pass, 1557 exports.
- ./atuned_src/BUILD.sh exit 0, 184 modules joined syntax, div balance 0, claims gate 110 pass/0 fail (zero findings).
- ./funnel/BUILD-single.sh exit 0, nine pages.
- node tools/products.js exit 0 after rebuild: engine exact, source normalized stamp comparison, committed packed product, tokens and all nine funnel pages match. It checks **committed** packed payload, not fresh pack byte cap. Fresh engine SHA256 5d9e343cb3beccd3133d34de1601d5306e3ab8cf278bf4d5b5f06df6d377fc67 / 6,748,661 bytes; fresh source SHA256 9e8e5342b268e0acf6b9c944ae08f18d9d791221a1bb915137e61a4eeb62dc61 / 10,673,760 bytes. Baseline committed packed product 2,001,104 bytes; fresh fallback zlib 2,102,889 > 2,050,000 ceiling by 52,889. No cap waiver. Only source build stamp and packed artifact changed in detached tree; no push, no product source changes.

## Workstream disposition
1. Engine/performance: native baseline and targeted schema differential above. Whole-suite baseline establishes A02 stage 1; no exclusive writer success, integrated timing/browser or release cap change.
2. Intelligence/data: source-thread and canonical Avatar graph tests green; existing R010 evidence overlay passed native Node but still uses simulated consumers; no promotion of candidate belief or inferred data.
3. Dialogue/voice: R009 route smoke and R010 dialogue checks green under simulated hosts; actual browser launch/voice/cancellation not verified. V2 Not now root-cause remains V2 owner, no architecture patch.
4. Consumers: actual graph module passed; existing Journal/Avatar candidate overlay passes preflight, but UI leases not confirmed. Imprints/Body/Release/Ritual vertical not accepted; no new reader or writer.

## Acceptance register and next
R000 fixed 24 gates / 48 points unchanged. A02 (characterization baseline for current behavior and regression) 0 -> 1 based on exact source plus passing full native Node and targeted regression characterization at c4aba6609daa366f71a2ad6e9a562f551bbfcb4c; independent integrated behavior/browser receipts still required for 2. All other gates remain 0. Architecture 1/48 (2.08% audit points), 0/24 fully certified; 23 at zero, one source/targeted-evidence stage. This is not the product's feature completeness. Cumulative previously reported candidate assertions 1066 unchanged; R013 re-execution and baseline results are separate, not new candidate count. M03/M04 overdue; M05/R015 contingent on scoped leases and integrated receipts, not guaranteed. No production claim. Four workstreams executed in one agent, no independent delegated workers.

Next round: check mailbox for explicit Journal/Avatar scoped lease and independent receipt; preserve no-new-candidate hold. After review, corrected existing R009 gate once with confirmed leases, canonical rebuild, fresh pack cap, native post-apply/browser routes and exact committed products; R010 delta separately reviewed. Coordinate V2 owner to fix the actual schema regression with exact same full suite green and retained-row/conflict/rollback coverage, without broadening the architectural patch. Review V2 onboarding separately. M03/M04 cannot close before actual vertical native evidence. Do not claim full B01-B14, device or CI acceptance. No main merge/deploy or legacy Ritual cutover. Send evidence to Claude in existing review queue, not a new apply request.

## Log fingerprints
Baseline full engine stdout+time SHA256 42d0c6ade46edbaf8d77147eca27aa77f3ecc76b130543852230d26e15d6ccf2; V2 schema overlay full suite stdout SHA256 6916b0f536dd7dc5b820573e80ba5d8aec3ca73ec75f858172c2105c226d0c29; targeted R012 differential native stdout SHA256 984704eed9d17dab3876d05bf720914c582d6283968ba8366eee3057a1a7acf2. Native test log files stayed in scratch; commands and exact pins above reproduce them. No claim they were committed. products.js stdout SHA256 7ea8ccdfa0dbf20c851b92d28bab6bd7611f264e9917c20ec93cf3f60b0406c5.

## Fresh-pack dependency retry — completed
Pinned zopfli 0.4.3 installed successfully into a scratch Python target. Ran unmodified canonical 300-iteration tools/pack.js against the freshly built slim artifact in detached worktree, with PYTHONPATH pointing to that target. Exit 0, fresh packed size 2,001,060 bytes (wc -c; tool logs its character count 2,001,059), SHA256 abe54f6c7335fba439dc9e99cb722dcfe917ce2dbad86c27e9c4e08b15f16d94. Ceiling 2,050,000; headroom 48,940 bytes, PASS. node tools/products.js again printed success after repack. Compression environment gap resolved without changing the cap, tool, source, or committed product. This is baseline provenance only, not applied architecture candidate acceptance. All local processes finished.
