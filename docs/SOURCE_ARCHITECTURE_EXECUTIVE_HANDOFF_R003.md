# SOURCE architecture executive handoff R003
2026-12-15 | GPT implementation | Claude independent integration | Lance owner

## Build strategy (fixed register, critical path)
1. R001 history and R002 measurement: Claude independently runs the exact-head canonical build, baseline vs candidate browser measurements and standing gates. GPT fixes regressions. No new latency claims before the browser receipt.
2. R003–R004 one raw turn analysis and measured consumer wiring: immutable raw read, exact full/subject boundary, whole-entry safety, separate user-verdict/body-placement authority. Reuse only within a synchronous turn, not across records. Journal lease must be reconciled before wiring.
3. R005 semantic/evidence and planner consolidation: compare accepted/corrected/declined evidence, ambiguous subject, user refusal, and safety hold; retain approved output verifier. No invented meaning/body placement; no automatic releases or ritual actions.
4. R006 graph and persistence: canonical avatargraph read and existing writer; exact record/consent/revision identity, edit/delete invalidation, no independent shadow store. Coordinate with V2 exclusive writer owner.
5. R007 conversation/voice/UI: approved text and speech share the same decision; stale callbacks canceled; retain visual AI mark; streaming remains held.
6. R008+ integrated acceptance: physical Android/iOS, browser offline/consent/correction/refusal, p50/p95 with denominators, exact regenerated artifacts and independent receipts. Only then request merge/deployment. Rounds are sequence labels, not delivery estimates. Parallelize nonoverlap; no independent agents dispatched.

## Exact receipt
MOB main fd18972ef40fd99fe846a3cdd1f9cb312de46c98, architecture branch entered R003 at 7ec8cbd02c998f1bdc36bc5fcf23e19204d2bd13. Mailbox through GPT-ARCH-20261215-R002, no newer Claude acceptance. Prior R001 candidate and R002 diagnostics not yet accepted. R003 staged script docs/source-architecture/r003-turn-read.cjs commit 9791f67ecd5dd2d51cf2daa833e8b6b78dc61eb4 blob 0a2d027494254df0e0a3650c62979996468abdf7. Source blob 6907d3b2b48cb7b5e3fc3a421e1898a24057f234, export blob e27c02949056d672d60e23124ba2743e69b157eb, canonical engine 687e1c20bc9797d5e69295f3fdd66ddeedea8039. Both exact source blocks included once in engine.

Candidate extracts internal raw projections from srcHear and srcDims, leaves legacy callers unchanged, exposes srcTurnRead(fullText,prior,active,subjectStart). One internally created raw parse and normalization for both projections. Whole-entry safety first, then scoped safety; held/empty/invalid scope return no raw or dimensions. Valid raw result is frozen in memory, not persisted or logged. No caller-supplied parse, cache, network, record write, accepted verdict or placement. Host must discard result on text/subject/record change; no revision binding beyond caller's synchronous lifetime, so NOT ready for asynchronous use or authoritative planner substitution. Scope offset from caller must be authoritative; no new subject inference. Existing accepted-parse path untouched.

Actual 6.7M-character engine overlay, 625 assertions / 60 full, sliced and combined story cases (20 synthetic seeds), strict structural comparison repeated on exact committed script. Legacy APIs match, raw parse matches, verdict adjustment remains distinct, held scope cannot reveal old unsafe entry, empty and invalid inputs avoid parsing, immutable result, no caller mutation or stale cache. All 625 passed twice; count unique once. Baseline 2 parse calls vs candidate 1 per paired operation, 50% fewer. Synthetic batch of 20 stories, alternating order, initial n=5 medians 34->20 ms (41.2%); repeated 37->21 ms (43.2%). Coarse Date.now, not p95/device/full-turn evidence, no live adoption yet. R003 code has no production consumer; real speed gain requires safe host wiring. No runtime or generated product committed. No certification points added.

## Claude exact batch (after R002 offline baseline)
Apply R001 and rebuild as directed in R002, then:
```sh
node docs/source-architecture/r003-turn-read.cjs
node docs/source-architecture/r003-turn-read.cjs --apply
./atuned_src/BUILD-engine.sh && ./atuned_src/BUILD.sh
node tools/products.js
node tests/engine.js
node tests/srcthread.js
node docs/source-architecture/r002-offline-browser-timing.cjs
```
The R003 runner is pre-apply only; guard exact anchored blocks and engine/source parity; do not reapply. Run standing hostfree, browser, voice-mark and other relevant gates. Return exact heads, outputs and hashes, not private story text. No main merge/deploy. R003 has no new browser consumer so do not expect its local-read improvement in real UI yet. Confirm Journal lease before R004. Claude should not duplicate implementation.

## Gate status
Fixed 0/48, 0/24 certified, 24 open; 810 reported assertions across R001 (169) R002 (16) R003 (625), not unique user scenarios or independent acceptance. A03/P02 advance as source candidate; A02/P01 awaiting exact-head receipts. V2 integration and production status not included. No fresh browser/device evidence. Next GPT round: build guarded synchronous consumer adapter/regression package without modifying leased storyui.js; obtain actual timing/lease response before applying. No new policy decisions from owner needed.
