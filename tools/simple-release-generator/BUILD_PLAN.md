# Simple Release Generator: recursive build ledger

Scope: standalone tool in this directory. Branch: release/simple-generator-demo-mvp-20261208. Never deploy or merge the production application from this branch without owner approval. Do not edit Cara's workbook, the main application, another team's work, secrets, or unrelated files. The MOB repository is public: use synthetic test stories only. Keep live-provider tests opt-in, never expose credentials or real client data.

## Current evidence (2026-12-08)
- Demo 01 baseline: imported and 22 browser checks reported passing in local Chromium, before the Demo 02 changes.
- Demo 02: shared contract, near-duplicate review warnings, immutable paired replacement, 50 synthetic benchmark stories, local-only HTTP server and injectable provider service, receipt-bound story confirmation, and minimized provider payload.
- Demo 03: contextual phase addresses, separate final root synthesis/repair, eight-dimension human review rubric, manual pair editing and one-step undo; preserve the four-section export path.
- Demo 04: opt-in browser library, explicit save/update/copy, deletion, validated JSON reopening, four user-entered practice counts, and channel resume. The library validates all 200 statements and excludes temporary review receipts. Editing resets session progress conservatively; it does not overwrite saved progress until the user saves again. Local records are unencrypted; no automatic writes. Limit 20 records, 4 million serialized characters, 500 KB JSON import. Imported legacy documents must match the current artifact contract; migration remains open.
- Current branch regression: 73 checks passed by evaluating the committed suite against fetched source with mocked provider, storage and DOM stubs. The 25 new checks cover storage, progress, validation, failure atomicity, deletion, resume navigation and explicit save. No real-provider semantic evaluation or current-version Chromium run claimed.
- Reproduce with Node 22+: `node tools/simple-release-generator/test.mjs`.
- Local demo: `node tools/simple-release-generator/server.mjs`; no live provider without an authorized environment key. No secret in client code or GitHub.
- Current tested source commits: contract 0ba0be2780db2a89fea0e9eda12392bd7b97e145; UI 2f70f8b5a242c8ffd9d5753ea52a5989148ba8bf; suite 052b7de16a1009c96c90f99882aac6a9f7862b81. Human evaluation rubric: QUALITY_RUBRIC.md.

## Milestones and exit gates
| ID | Milestone | Status / exit gate |
|---|---|---|
| M01 | Product foundation and architecture | Partial: versioned RELEASE_RULEBOOK_V1.md documenting safety/story/contract/narrative/style precedence and six phases, with drift tests; owner semantic approval remains open. |
| M02 | Art direction | Partial: role-based Round 07 creative review completed; existing palette preserved; motion, keyboard focus and mobile toolbar improvements implemented; current desktop/mobile screenshots and independent visual signoff remain. |
| M03 | UI/UX | Partial: story/confirm/practice/export, pair edit/undo, manual progress and local library; added responsive four-channel reading compass and separate manually marked practice counts; stage focus/theme ARIA implemented; real-browser keyboard/touch and failure-state verification remain. |
| M04 | Story sniffer | Partial: evidence-grounded discovery and receipt gate implemented; evaluate 50 synthetic cases for actual interpretation quality. |
| M05 | Emotional escalation | Partial: six explicit phase addresses including root synthesis and repair, contextual generation rules, and human-review rubric implemented; evaluate actual outputs. |
| M06 | Release engine | Partial: validate 100 release statements, review near-duplicates, manual targeted pair repair implemented; AI-assisted selective repair implemented with receipt gate and explicit manual acceptance; semantic and browser validation remain. |
| M07 | Reframes | Partial: 100 corresponding reframes, immutable pair repair implemented and wired into UI; verify semantic correspondence and agency. |
| M08 | Integrity and QA | Partial: 165 mocked regression checks pass in isolated JS compatibility execution; human-review rubric and blind review procedure documented, distinguish structural from semantic checks, retain appropriate support handling. |
| M09 | Narration | Partial: consent-gated mock-only Marin narration planner built with ten-line bounded requests; no voice generation, playback or robotic fallback. Live authenticated provider, human listening and owner cost authorization remain open; optional for text MVP. |
| M10 | Portability | Partial: standalone HTML/JSON 200-line contract roundtrip and markup escaping tested on current code, mock execution passed; real browser download/reopen, copy and print still unverified. |
| M11 | Demo integration | Partial: dependency-free Chromium CDP gate added and its 7/7 synthetic driver smoke checks passed; current branch browser UI tests, visual screenshots and acceptance remain unrun due to managed localhost/DNS restriction. |
| M12 | Pattern library | Partial: explicit local save/update/copy, progress, resume, validated current-schema JSON import and deletion implemented. No automatic persistence; storage is unencrypted. Browser validation, fuller legacy-format migration, true atomic multi-tab locking and production access controls remain; revision-based stale-tab prevention implemented. |
| M13 | Interoperability | Partial: versioned, consent-gated local-only ATÜNED exchange adapter and contract handoff built with synthetic tests; real consumer, owner-approved integration and security review remain. |
| M14 | Production security | Partial: documented threat model and consent/data boundaries; real auth, quota/cost controls, deployment design and independent review remain. Localhost is not a public deployment. |
| M15 | MVP acceptance | Open: current browser and mocked regressions green, real semantic evaluation with approval, human pilot and deployment review. No claim of production-ready or clinical efficacy without evidence. |

## Recursive execution
At each run: inspect current branch and this ledger, pick the highest priority feasible unfinished item, read actual code, implement it with narrow scoped changes, run applicable deterministic regression tests and real browser tests when tools permit, commit tested code to this branch, refetch to verify, update ledger with commit hashes, actual tests, remaining issues and next item. Use milestones and explicit acceptance gates, not invented percentages. A test that cannot run is unverified, not passed. Keep the product experience simple. Work through art direction, UX, intelligence, validation, persistence, interoperability, and production readiness. Use mock provider responses and synthetic data until separate live authorization. No background promises; scheduled runs are the recurring mechanism. If all autonomous work is complete but a human or live credential gate remains, report the exact gate and pause rather than repeatedly changing code or claiming completion. When all applicable gates are genuinely met, stop the recurring task and hand over a draft PR for owner review.

## Round 05 evidence
- 82 mocked regression checks passed (JavaScript execution with DOM stubs, not Node CLI or Chromium). Receipt-bound selective repair returns only an addressed pair, sends neighboring context rather than the full practice to the provider, and requires manual acceptance. Existing exports unchanged. No live calls.
- Commits: {"service.mjs":"ed3ba48c3883719c20b658076e5862258cd84683","server.mjs":"a49e69e0c6cd7cf65743245e7d9689170c46bf06","index.html":"cfa5e11f5817c0e42eaa36f4e40469fb1493c60f","test.mjs":"b7a20369cbea155bcb94e9a4fc9b279c0167c695"}

## Next
1. Verify selective repair in a real browser (the 165 mock checks are not browser evidence), including stale response, cancellation and manual acceptance. Imported practices require fresh connected discovery for AI repair.
2. Test browser UX at desktop and mobile sizes, keyboard and touch behavior, review art direction, reduce friction; verify library save, resume, deletion and import using a real browser.
3. Add optional secure narration and mock interoperability, document production threat model and acceptance.

## Round 06 — cancellation reliability (2026-12-09)
- UI commit `92afc18558c2697ef1ddca48d2dff9ba686f88a6`, refetched exact content. Abort obsolete repair requests on close, Escape, selection reload and reset; only the current request owns the suggestion control and response.
- Inline script parsed; three targeted asynchronous DOM-double checks passed: close abort and re-enable, stale completion cannot overwrite or unlock a newer request, current response populates fields. The existing 82-check suite was not rerun; Chromium and semantic acceptance remain open. Client abort does not guarantee cancellation of server/provider work.
- Next: persist the asynchronous regression harness in test.mjs, rerun full suite and real browser cancellation/manual acceptance, then desktop/mobile accessibility and library QA. No milestone closed; no live calls.

## Round 06 — persistent regression evidence (2026-12-09)
- Committed `tools/simple-release-generator/test.mjs`: `21101cf26e87b7672ed63e4716ee13eba495c37a` (file refetched and content verified). Fixed the test harness to load the cancellation helper and inject a deterministic AbortController plus deferred, mocked responses.
- Executed the full 93-check suite in an isolated JavaScript compatibility harness against refetched `contract.js`, `service.mjs`, `index.html`, `benchmark.json`, and the updated `test.mjs`: **93/93 passed**. New checks: 11 covering abort/re-enable on close and Escape, reopen, request ownership, targeted selection, suggestion-only state, and explicit manual save. Not a native Node command or real-browser run; actual Node CLI, Chromium keyboard/touch, semantic quality, and live-provider tests remain **unverified**.
- Test-results ledger commit: `91ae4421c597bb28488041bd1876937adcc623c6`. No production deployment, external provider calls or secret changes.
- Next action: current-branch Chromium desktop/mobile and accessibility testing with mocked HTTP service, then contextual human rubric evaluation on the 50 synthetic stories. Use `node tools/simple-release-generator/test.mjs` in a checkout with Node 22+ to corroborate the suite.

## Round 06 — native-form safety and manual-input protection (2026-12-09)
- UI `5f3383bea73b0b1e7e1504299e30695e4373e08b`: fixed Undo last edit to `type=button` so the native form cannot submit an unintended pair after Undo; field input on Release or Reframe now cancels obsolete suggestions immediately and restores Suggest. No visual or export contract changes.
- Tests `cfdbc6caea0fedb119339702aa6cfc1dcdf9fd4d`: five additional deterministic regressions for non-submitting Undo, manual-field cancellation, and rejection of late responses preserving both fields.
- **98/98 passed** in isolated JavaScript compatibility harness with mocked data. Browser layout, keyboard/touch UX and native Node CLI remain unverified. TEST_RESULTS.json commit: `02699e2abf56e139baa567d0f0c5de90447206a0`.
- Next: run Node 22 CLI and real Chromium at desktop/mobile sizes using localhost and mocked provider; accessibility tree, dialog cancellation, library open/save/resume/delete/import, HTML and JSON exports; then semantic human review. No production merge or provider authorization.

## Round 07 — creative direction and accessible interaction polish (2026-12-09)
- Scope: 10 AAA-discipline-style **review lenses**, not actual hired/engaged humans, documented in `ROUND_07_CREATIVE_DIRECTION_REVIEW.md`. Art direction preserved; no new theme or visual identity. Source assessment explicitly does **not** replace visual screenshot review.
- `index.html` visual and interaction polish commit `0503a463f00f54043d224f6dc24b26bab5471cf5`: one-shot staggered harmonic stroke draw, reduced-motion fallback, explicit chapter focus ring, 44 px reading controls, balanced non-sticky mobile toolbar and accessible theme state.
- `index.html` stage focus commit `db1f46a5587d6ce2bc66273fb4aa0bb8acee3049`: new stage heading receives focus after scroll, honoring reduced-motion settings.
- `test.mjs` commits `e8a9b1c857194bfccb1da0569c497319f8558f90` and `2ae85efa2a2f3d280acfc89d9f4888aae1c596be`: nine design/theme checks and three focus/motion checks. **Full 110/110 isolated JS mocked checks passed.** The latest committed files were refetched. Native Node and current Chromium/Playwright render/ARIA/touch remained **unrun**.
- Creative review document commit `b3f9300e21064273854fd74db0b34d2b30398b05`; test-ledger commit `6bb08a3c7d6f81269acfea200c921505798784c2`. No live provider, production, main or Cara changes.
- Next: native Node 22+ CLI and real-browser screenshot inspection dark/light at 1440×900 and 390×844, overflow at 320×700, keyboard focus, reduced-motion, library workflow and 200-line export. Independent art/UX review and 50-case semantic review remain gated; do not invent approval.

## Round 08 — four-channel visual orientation (2026-12-09)
- Preserved existing dark/light editorial art direction, 200-line content and single-input story flow. Added four segmented chapter progress rails with explicitly manual /50 counts, active channel emphasis, separate mobile-only reading compass, and 1–50 current reading indicator. Scrolling does not increment practice counts or write to localStorage.
- Scroll tracking uses requestAnimationFrame throttling, binary search of only the active channel's 50 lines, and cached current-line mutation to minimize reflow and DOM changes. Mobile compass is noninteractive and print-hidden; chapter links remain keyboard-navigable and announce manually entered progress.
- UI commits: `808f5422f3a00358732add715b00621bfbbdd603`, `eca468075e7579f27b085496a1e024634ee18344`; test commit: `3b0af44aa629703cb5fdc8c9db704b3770443496` (all refetched and verified).
- **120/120 mocked JavaScript regression checks passed** in isolated compatibility execution; Node CLI, Chromium, touch/keyboard, visual mobile acceptance and semantic output review remain **unverified**. Test-results commit: `b1ba68de7de87abd0ae57a2980dc1103b6559fa3`.
- Next feasible gates: actual Node+Chromium run on a checkout or CI configured not to deploy, art/UX screenshot comparison at 320/390/768/1440 widths, library/export smoke, 50-case semantic and emotional escalation review, compatibility/production security. No client data, keys, live calls or main merge.

## Round 09 — local library concurrency guard (2026-12-09)
- Stored practice records now carry `revision`; existing version-1 library records without revision read as revision 1, and are only migrated on explicit save. Version increments on each explicit update; if a tab tries updating/deleting an older revision, it fails without writing.
- Browser UI carries `savedRevision` across save/open, receives read-only `storage` conflict notices, and keeps Save as new copy available. No background writes, global mutations, new permissions, keys or client data. The browser's embedded contract was synced to the server/shared `contract.js`.
- Commits: contract `5065cf19cdd1371229b5c234d9f2556c122f1e03`; UI `e43287a27a51b229cfe150caf8bb12d58a4769b6`; embedded contract `04f75d152942a580e611d7f7be52c0b0c6bd7d9b`; tests `4aac31e53d3f483b4ea4cb5ae213cc2d8164c64b`.
- **129/129 mocked JS checks passed** in isolated execution from fetched sources (9 new), including old revisions, stale update/delete and read-only conflict signal. Native Node CLI, real multi-tab browser and actual transactional race handling remain **unverified**. TEST_RESULTS commit: `5ea7da64a9e9934b017829bc98858cfcad03dcfe`.
- Next: run current branch native Node/Chromium QA, desktop/mobile visual signoff, 50-case semantic review and JSON/HTML portability. The library remains unencrypted; owner consent/access-control review required before production use.

## Round 10 — standalone portability integrity (2026-12-09)
- Exercised the actual `exportHTML()` implementation with synthetic `tula.release-pattern` documents. Validated four sections and 200 ordered list items, inert embedded JSON roundtrip through `C.portableArtifact`, exact labels, escaping script-like markup and lack of external resources. No changes to approved export format.
- Test commit `5a4f31e02405a26cd57781ac380110cd6e00ef67`: seven new checks; **136/136 isolated JS checks pass** on refetched source. Not native Node CLI or real browser. TEST_RESULTS commit `a117361870294fcec1ccc6f601cb982b324850cb`.
- Still open: actual browser download/reopen and print tests at desktop/mobile, cross-tab conflict browser validation, user-facing accessibility/visual signoff, 50 synthetic-story quality review, mock interoperability, narration and production security gates.

## Round 11 — local interchange and pre-MVP threat model (2026-12-09)
- Added `interchange.mjs` (commit `6c7d6f1b5975fbc5c1677bfbeaa2c82ca4f0b300`): pure local-only optional `atuned.release-pattern.exchange` v1 payload and validator, requiring explicit consent to prepare a transfer, validating current 200-line `tula.release-pattern` and self-marked progress, rejecting unknown versions and malformed/oversize JSON. No network/storage integration. No main app edits.
- Adapter tests: `97c2b9f1983afab6325067ca63302d770d6f28d1`, corrected native Node source read `9fbee1907fabce805fdc0a0bd540c959072e5cb1`; 10 new checks, **146/146 isolated JS checks pass**. Not a native Node CLI or current Chromium run.
- Owner/integration notes in `INTEROPERABILITY_HANDOFF.md` (`56a553e43ebf53b0c78441f7214df96107fe4ce6`) and pre-MVP `SECURITY_THREAT_MODEL.md` (`cb4123f493ffca5db9efd0e72f5fb5d6e8a24d80`); no production safety approval claimed.
- TEST_RESULTS commit: `1958789eb3ec16003429a4c527b92fe8b7ae6513`. Next: actual browser/Node and screenshot acceptance, mock external consumer, 50-case semantic/human evaluation, and human provider/security authorization. Marin narration remains optional and not built. Continue code work only when feasible gates are real; never mark MVP approved on mocked tests.

## Round 12 — motion and fixed-compass reliability (2026-12-09)
- CSS `ea680b32b5d4349cc3b59b354b23a051674f011d`: result-stage entrance uses a 200ms opacity-only transition (no retained transform containing block around the fixed mobile compass); ordinary panels use 180ms transform-to-none and reduced motion disables both. Keeps current design tokens and no new dependencies.
- Tests `942012fe1067024664f4146f9a59b94c78530d60`: four deterministic CSS contract checks; **150/150 mocked assertions pass** in isolated JS compatibility execution, not actual Chromium animations. TEST_RESULTS `d16c79da03752b35091311557d65d475f0a7d800`.
- Next: actual mobile browser visual/scroll validation, desktop screenshot and keyboard accessibility, content semantic QA, optional provider-safe narration mock and owner acceptance. No client data or live calls.

## Round 13 — consent-gated Marin narration planning (2026-12-09)
- Added `narration.mjs` code commit `4b8e13459a145aba5cb4637e6d50056405c54a75`: pure voice plan, one channel, max ten statements, explicit consent, correct release stem or reframe wording, `Marin` voice label, mock only and no audio transport, playback or fallback.
- Tests `443f2d457d3bd0a9aef502a2908bb28d10d7fa87`: nine new deterministic safeguards, **159/159 mocked checks pass** in isolated JS compatibility execution. No synthesized audio, no provider calls and no listening validation.
- Gates in `NARRATION_GATE.md`, commit `27623fbe07c9821f3d2b58e9971e9c54d8d416e3`. Real server provider, credentials, quotas, human listening/voice direction, device playback and budget require separate owner authorization. Optional narration does not block text MVP.
- TEST_RESULTS commit `a099c8be29a04973e7123480d040a19726c451c4`. Next: native browser/Node and real mobile art/UX acceptance, 50-story semantic QA, consumer mock integration and owner signoff. Do not overstate completion.

## Round 14 — rulebook foundation and precedence (2026-12-09)
- `RELEASE_RULEBOOK_V1.md` commit `31a19567a63a03d00745f086a7f1fa4f7ac664b4` formally ranks safety, informed user control, verbatim story evidence, canonical schema, contextual narrative, and motion style. Specifies four sections of 50, paired index-grounded reframes and six context-adaptive phases; no compulsory anger/shame ladder, clinical promises or gender stereotypes.
- `test.mjs` commit `30dc385dc9c05ee77784658df98b83cf9f92eb13`: six extra contract/rulebook drift checks. **165/165 mocked JS assertions pass** on refetched branch source. Human semantic and style approval still open. TEST_RESULTS commit `c909065672c951a8cf8c4b660d050147deb49746`.
- Next: real Node+Chromium source checkout / browser harness, mobile visual and accessibility testing, 50 synthetic-case semantic review by humans, and independent owner/security clearance before MVP. Remain draft, no main merge or deploy.

## Round 15 — dependency-free Chromium browser gate (2026-12-09)
- Added `browser-gates.mjs` commit `419f15b7d1ac50217e12ecc3764f67ea5a2c4a9e` (blob `7db8b39f9d0a866323bdbd4480827612a0d5f6d8`); local container copy's Git blob hash matched exactly. Node 22 built-in WebSocket and Chromium DevTools Protocol, no Playwright/npm, uses a local *mock-only* server reporting `configured:false`, rejects provider requests, generates synthetic fixture data and optional local screenshots. Current-source test path covers Discover sample/confirmation/import, four 50-line sections, manual progress/no autosave, portable HTML, library save/open/close, theme/ARIA, reduced-motion and 1440/768/390/320 responsive layout.
- Direct test on actual committed browser driver with `--smoke-driver` ran **7/7 in Chromium 144.0.7559.96** (CDP startup, four viewports, clean runtime, zero POSTs). This smoke mode uses a **synthetic minimal HTML fixture**, not actual `index.html`; it does not satisfy M02/M03/M11 browser signoff.
- Full app run remains **unverified** because this environment's Chromium blocks `127.0.0.1` and GitHub DNS checkout fails; a real checkout on permitted local/CI environment is required. Exact command: `node tools/simple-release-generator/browser-gates.mjs`; to capture synthetic-only screenshots set `GATE_SCREENSHOTS=/safe/local/path`. Test ledger commit `14de8e6dccdd51086d635b4323382a6a4454a9dd`.
- Next: run current-source browser gate where permitted and fix observed failures; independently review dark/light screenshots, keyboard/touch, library and export; then 50-story semantic quality and owner signoff. No production deployment, external API or secrets.
