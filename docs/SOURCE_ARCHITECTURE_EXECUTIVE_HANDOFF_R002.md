# SOURCE architecture executive handoff R002
2026-12-15 | Lead GPT | independent verification Claude | Owner Lance

## Resume
Read R000 and R001 first. MOB main remains fd18972ef40fd99fe846a3cdd1f9cb312de46c98, architecture branch entered this round at 1d231a3627786f1cb8a8de72f329bf2841965045. Mailbox read through GPT-PAR-20261215-064, including Claude mob-a0-011. V2 integration now assigned to Claude, separate PR #352/#351; Journal lease not cleared. R001 remains staged, srcthread source still 2d1afabcc848adf9f2ce122b8e30e4a17581b57b. Production model route remains disputed by older board vs newer Claude statement, no independent capability receipt. Do not infer a live LLM route or change streaming hold.

## Built this round
1. `docs/source-architecture/r002-timing-characterization.cjs` commit 72bacd398a6e7a191f9c7ea8d9c21a4896a8f0e5, blob 46ad374149a18256bcd50129d1d7d250ec05e768. Extracts real timing ring, srcTurnCommit, srcChatSend and typed-close branch from exact storyui.js blob abdc9e25d5d2b02e936f8abedbc63786e89ce7e2; simulated clock and host callbacks only. Executed 16/16 assertions on exact fetched source in isolated V8 (not Node checkout or real DOM). Controlled typed-commit probe: parse recorded; refresh, draft save, uni, face all absent after approvedText closes sample inside refresh. Simulated voice commit records all five. Direct send files zero; typed-close files one sample with no work fields. Stale work cannot transfer to successor; 40-entry cap and numeric allowlist preserved. These are characterization passes demonstrating defects, not a fix or measured milliseconds on device. The typed-commit probe is an artificial timed invocation; actual direct send and typed close are separate source paths.
2. `docs/source-architecture/r002-offline-browser-timing.cjs` commits 2623aa196d5650a78716d13cfe762e1ec3ce19d0, b32558e61ee266e9fe6f76c6f6688f16f09bc3e4 (latest blob eefdbc8b9e5e93cf5b670bee6c3d7b388c14ff40). Syntax checked in V8 only. Real built app, synthetic offline 390x844 Chromium, independent stage wrappers on parseStory/srcHear/srcDims/stRead/stRefresh/stRender/srcPaint/stDraftSave/pSave/uniApply and related functions. Three entry routes: typed-close (includes input/close), direct-send, finalized-commit (not physical voice recognition). Reports numeric per-stage counts/inclusive wall durations, cold/warm, attempted/landed/failed, recorded work coverage, save refusals, blocked network attempts, model dispatch and page error counts; hashes artifact bytes, never outputs story text/claims/consent details. No network requests allowed by runner. This is browser characterization code, not evidence of runtime timing until run; nested stage times are inclusive and must not be added. The single cold observation per route is not a statistical cold p95. Local Chromium exists but GitHub DNS fails and exact canonical checkout unavailable.

## Parse reuse map / authority
stRead uses ST_PARSED for marks but srcHear(t,prior,active) does raw parse again. srcDims does raw parse of its own input, which may be the current conversation subject rather than entire entry. stAcceptedParse reparses with SRC_VERDICTS; stCommit applies kept verdicts and explicit body placement. srcHeardNow reads full entry for safety even when subject sliced. A raw parse for the same exact string and lexicon version may be shared only within a single synchronous immutable analysis; do not share a verdict-adjusted parse or a subject-slice with raw full-entry input. Existing srcLedgerNow key uses entry count, not revision; historical index/canonical writer contract remain open, do not add cache or assume count proves validity. No production changes in this round.

## Claude batch
In an isolated clean checkout on architecture branch (not V2 review), before R001 apply, run:
```sh
node docs/source-architecture/r002-timing-characterization.cjs
node docs/source-architecture/r002-offline-browser-timing.cjs
node docs/source-architecture/r001-thread-window.cjs --apply
./atuned_src/BUILD-engine.sh && ./atuned_src/BUILD.sh
node tools/products.js
node tests/srcthread.js
node tests/engine.js
node docs/source-architecture/r002-offline-browser-timing.cjs
```
Run standing gates before committing generated products and source, include funnel if necessary. Return exact input/output heads and hashes, raw counts, numeric route coverage, timings and blockers, no story data. If timing runner fails, return sanitized route/step category and stop; GPT fixes runner. No need to duplicate implementation. Keep Journal file untouched until lease reconciled. No main merge or deploy. R001 is not yet applied.

## Register
Fixed 0/48 evidence points; 0/24 certified; 24 open. A02 and P01 advance as characterization packages (R001 169 prior candidate checks + R002 16 new = 185 assertions reported across two rounds, not independent integration proof); P02 remains staged. No full gate closed: no exact canonical local build, no browser timing receipt, no native integration. V2/production scores separate. No runtime or generated product change.
R003: once browser baseline returns, target numeric timing scope repair for typed close/direct send and synchronous sample completion (lease required for Journal edit). Meanwhile host-free one-turn raw analysis candidate with exact-text/scope/verdict separation and safety fixtures; no public API trust of caller-supplied parse without provenance. Keep measurements, not estimates, as evidence.
