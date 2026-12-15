# SOURCE architecture executive handoff R005
2026-12-15 | Owner Lance Powell | GPT implementation | Claude integration
Standing direction: four wide, framework first, full QA later, executive handshake every round.

## Resume
Branch source/architecture-consolidation-20261215 entered at 1ba203fcf215d3c3596150d76935077a0ec6e5e8; main fd18972ef40fd99fe846a3cdd1f9cb312de46c98. Read R000–R004 and shared mailbox. Latest architecture before round GPT-ARCH-20261215-R004, V2 R065 separate. No new Claude acceptance or Journal lease clearance observed. Do not modify competing V2 files or main, do not deploy or waive runtime verifier/consent/safety. No production/generated-product changes this round.

## Four-wide implementation
All staged under docs/source-architecture/r005/.
1. Engine fusion (3cbe224d9dd2eb7b3bfadc94ba7da640df4dc3a9): engine-fusion.cjs refactors actual evLedger to share internally produced raw parse, heard and dimensions. srcTurnAnalysis combines raw read and existing ledger without trusting externally supplied parse. Existing ledger retains verdict semantics, empty and safety behavior. One parse for nonempty eligible raw/ledger path vs original ledger's three; source overlay verified 39 assertions, including legacy parity, counted candidate calls, no parse for empty/held, scope parity and verdict scope hold. Requires R003 first. Corrected replacement-string expansion of existing dollar-apostrophe in source using callback replacements; no failed artifact committed.
2. Evidence session (a7edcbae5b5df823d794a591772cfdfbfd104d98): opaque current turn token, bounded JSON snapshot (200k characters, 40k story, 200 history rows, 100 verdicts), exact original text offsets, canonical ledger local IDs, history counts distinguished, independent claim/observational ownership, null uncalibrated confidence. Fail closed on cyclic/malformed/over-limit snapshot. Analysis computed once per session, reused by plan/approval. Snapshot equality remains conservative and order-sensitive; host must establish real live authority. Caps are candidate engineering defaults, not approved product limits; existing product unchanged.
3. Decision/composer (46293042763784b43566622893d24570eeec3bc1): actual canonical srcTurn/srcNext/srcAct, no/unsure/fix hold, vent/pause/pass controls, selected question dimension and existing SRC_DIMQ template required for question approval, srcVetLine gates line; one opaque approval for Journal/voice. Exact latest-turn authority and controls must come from host; no new question wording invented. Current smoke exercises approved non-question and question refusal, not successful question delivery or complete role/act behavior.
4. Graph bridge (4974e90cec05b954181484383c34684dd58c81ce): read-only actual avatarGraphProject port, record/revision/consent checks and explicit graph grant. No graph-to-Journal feed, writes, release/ritual launch, or new graph. Smoke proves denial/mismatched record; positive graph projection and authoritative profile revision still open. Caller authorization alone is not proof; bind to real profile/store/consent state before runtime.
Composition index 4d7faf98b0ea0af1b366fa6493d49b41377bb583; smoke runner 82814f16616f72abc47f967ecfd35f6616c3dbb1. 16/16 smoke on actual fetched engine 687e1c20bc9797d5e69295f3fdd66ddeedea8039 overlay with R003 and R005 plus actual UI SRC_DIMQ extraction, not browser. Checks session parse count, spans, claim confidence, plan, vetted identical projections, refusal/stale/graph denied/cross-record/safety/cyclic/full offsets/cancel. 39+16=55 new reported assertions, not full QA. Four workstreams in one session, not four independent agents.

## Apply order and receipts
First follow R002 baseline and R001 canonical build, then R003 candidate apply/rebuild. Then in clean isolated checkout:
```sh
node docs/source-architecture/r005/engine-fusion.cjs
node docs/source-architecture/r005/engine-fusion.cjs --apply
./atuned_src/BUILD-engine.sh && ./atuned_src/BUILD.sh
node tools/products.js
node docs/source-architecture/r005/smoke.cjs
```
R005 fusion runner is pre-apply only and checks exact source anchors/canonical inclusion. No manual product edits. R005 modules are CommonJS staging and not yet in MANIFEST; no live consumer or device timing improvement claimed. Full QA later before acceptance per owner, not skipped for release.

## R006 four-wide execution
1. Package engine fusion and browser-compatible framework in canonical source order, retain CommonJS test seam, mechanically applicable staged adapter if lease unresolved. Avoid accumulating duplicate framework generations; R005 supersedes R004 candidate composition.
2. Bind actual Journal state at one narrow synchronous consumer boundary (srcPaint/srcDyn or other agreed real route), authoritative text/subject/record/consent/verdict/live latest row. Do not alter leased storyui.js without Claude agreement. If no lease, build exact-source mechanically applicable adapter with old path preserved.
3. Bind actual approved response delivery and invalidation, existing voice gate/mark/stop rules; no streaming or model consent change. Prove actual selected question through canonical verifier or hold and fix context.
4. Connect real canonical graph positive read using validated active profile revision and actual consent, not caller claims; graph stays out of Journal scope. Consolidate shared receipt and plan full QA batch.
Priority: show a real existing consumer route working before further broadening. No new user policy decision needed.

## Progress
R005 work packages 4/4 implemented as candidates, 55 new smoke assertions, 881 cumulative reported assertions across R001–R005. Fixed certification 0/48, 0/24 certified, 24 open. No score inflation from framework code or mocked/overlay checks. A03/P02/I01/I02/I03/C02/U01 advance partially. V2 and production separate. Claude: acknowledge lease and exact-head R001–R005 batch; no duplicate build or production merge.
