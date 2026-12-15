# SOURCE architecture executive handoff R001
2026-12-15 | Lead GPT | independent verification Claude | Owner Lance
Read R000 alongside this delta. Latest coordination: mob-a0-PAR-20261215-011 and GPT-PAR-20261215-063 (V2 separate program). Claude reports shipped deterministic rule-vetted text, no live LLM calls. Source contains optional srcmodel/srctalk2/auth adapters; active production routing not independently verified. Withdraw model-latency attribution for the shipped path until a live receipt proves it. TTS separate. No live network assumptions.

## Actual work
Isolated MOB source/architecture-consolidation-20261215, base fd18972ef40fd99fe846a3cdd1f9cb312de46c98. Read CLAUDE.md, MANIFEST, sourceai.js, storyui.js, srcthread.js, srcmodel.js and tests. Authoritative source atuned_src, generated products never manually edit, engine host-free. Existing storyui.js stRead calls srcHear which reparses; srcDims also parses; finalized turn parses then refresh/save/face; no timing attribution yet. srcthread.js parses every eligible history row and scans historical prefixes/quiet periods repeatedly. Canonical reader avatargraph.js. Three independent UI reader debt documented, not in current lease; do not overlap V2 #352/#351. No owner authorization for merge or legacy Ritual migration.

Stage one candidate in docs/source-architecture/r001-thread-window.cjs, final candidate commit a215a27f96e4ab6085b58f4f815dee3d2d5b3b81. It first finds possible named subjects using the same kin/negation rules and skips full parse when no relevant current subject occurs; actual parse remains authoritative for feeling ownership. It then computes per-subject quiet periods with a sliding window and timestamp grouping, preserving inclusive windows, same-day rules, independent quiet periods, safety, grief and negation. No persistence, graph change, network or new cache. The script verifies exact original source block and canonical engine correspondence, tests baseline and candidate via real engine overlay, then optionally writes only the candidate source on --apply. Do not manually modify generated files.

## Evidence
Base source blob 2d1afabcc848adf9f2ce122b8e30e4a17581b57b, built engine blob 687e1c20bc9797d5e69295f3fdd66ddeedea8039. Entire actual 6.7M character engine evaluated in isolated V8 with candidate source replacing exact source text. Original tests/srcthread.js 40/40 baseline, 40/40 combined candidate, 120 seeded differential cases and 8 explicit date-boundary cases pass. Additional 240-row equivalence check pass. Synthetic, not physical device, not canonical regenerated artifacts. First window-only candidate produced no reliable improvement (baseline 114/92/95ms vs candidate 101/96/119ms, n=3). Combined candidate mixed history 120 rows baseline 92/98/94ms vs candidate 69/70/68ms (median 94 -> 69ms, 26.6% reduction, n=3). Mostly unrelated history 240 rows baseline 239/241/250/249/263ms vs candidate 32/31/30/30/31ms (median 249 -> 31ms, 87.6% reduction, n=5). Coarse wall clock, synthetic corpus, order not randomized, no p95 claim, no user story text. Candidate is not applied to runtime: required local build/browser gates cannot execute in current session (git DNS fails). No native test, production deployment, or independent verification of this lane yet.

## Minimal Claude action (batch with normal runner work)
On isolated architecture branch at a215a27f96e4ab6085b58f4f815dee3d2d5b3b81 or descendant containing only R001 documentation, verify clean checkout, run:
```sh
node docs/source-architecture/r001-thread-window.cjs --apply
./atuned_src/BUILD-engine.sh && ./atuned_src/BUILD.sh
node tools/products.js
node tests/srcthread.js
node tests/engine.js
```
Run standing CLAUDE.md gates (including browser and voice marks) before committing runtime/product changes. No funnel source touched; run funnel/BUILD-single.sh if necessary. Script is deliberately pre-apply, fails if original blocks drift; do not reapply. If clean, commit source + generated artifacts in isolated branch ONLY. Return exact head and raw result counts, measured times and product parity; if failure, stop and report. GPT owns follow-up fixes, Claude need not edit logic. No main merge or deployment. PR CI trigger gap remains; direct exact-head runs acceptable verification evidence but not CI pass.

## Fixed register
0/48, 0/24 certified, unchanged. A02 characterization and P02 parse/history optimization advanced as staged candidate, not full gate closure; P02 broader parse reuse/index still open. All 24 gates remain open. 1 tested candidate package, 169 candidate assertions (40 existing +128 differential +1 mostly unrelated equivalence), no runtime commits or native certification. Do not count existing tests twice. V2 separate 41/60 and strict 15/30, production board 7/11 dated Dec14, no progress inferred.

## Next work
R002: build a content-free stage timing harness for deterministic route, existing srcTimingWork fields and actual renderer/persistence path, with no private text in diagnostics; characterize parse reuse for srcHear/srcDims, distinguish verdict-adjusted parse, current text and scope before any change. Avoid storyui.js edits until V2 lease reconciled. Implement non-overlapping host-free improvements on this isolated branch, use exact source and regression tests, deliver mechanically applicable code; Claude verifies batches. Preserve streaming hold and no merge. Do not chase the legacy Ritual tab. Continue milestone accounting every round; only record real evidence.
