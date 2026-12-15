# SOURCE Architecture — Executive Handoff R006

## Scope and evidence

Owner direction: continue R005, four wide, framework first, full QA later. Branch `source/architecture-consolidation-20261215`. R005 starting head `ad86898c35f07d28ad6b47b9a4300fe95cc512a7` verified identical before changes. No main, deploy, generated product, V2 review branch, Journal runtime or Avatar runtime edits.

Four candidate packages were implemented sequentially in one session (not four independent agents):

| Lane | Candidate | Commit |
|---|---|---|
| Canonical framework | docs/source-architecture/r006/package.cjs | 5ffad5fae2c0b414decb5cb91fef21702a698618 |
| Actual Journal ledger seam | docs/source-architecture/r006/journal.cjs | c5f64d2171d6e84a18c646bb6895d7d56a06f25e |
| Local selected-question delivery | docs/source-architecture/r006/delivery.cjs | a52ccbb7e320aefa4a98333e15f9772b8b2b463a |
| Avatar graph reader | docs/source-architecture/r006/graph.cjs | 199288cd97ad9c1495284b2c3ed4a4b2fbf379f6 |
| Reproducible smoke | docs/source-architecture/r006/smoke.cjs | de509320f2e4c3f3ff0ec12e3b16dc9ca8017542 |

## Results

Executed actual canonical engine blob `687e1c20bc9797d5e69295f3fdd66ddeedea8039` with exact R003 + R005 + R006 source overlays and simulated hosts. 27/27 assertions passed, including six packaging/source anchor checks. Browser syntax compiled, not browser execution. The saved equivalent smoke separates the package assertions from its 21 explicit test checks; saved runner itself not executed natively. No CI, device or production acceptance.

- Canonical browser factory assembled from R005 factories without CommonJS runtime, inserted before engine/export.js in MANIFEST candidate and exposed through engine export; evidence and cancellation exercised.
- Actual srcLedgerNow replacement installed in memory against exact storyui blob `abdc9e25d5d2b02e936f8abedbc63786e89ce7e2`. One parse for eligible private current-entry ledger, repeat snapshot zero additional parses, equal canonical ledger, owner change invalidates, safety fallback unchanged. Existing srcHeardNow and unsupported/history paths deliberately unchanged. Full paint/turn parse count not established. Journal lease not granted; no source write.
- Canonical srcChoose selected "What did you do?" for a synthetic turn; srcVetLine approved it; identical Journal/voice text, voice gate and state/pause invalidation proved in simulated host. Existing srcAskBuild, srcReplyHtml, stSrcSpeak remain untouched; not proof of actual selected-row wiring or provider delivery.
- Real blankProfile + confirmed address 12 yielded canonical Avatar graph ready, one confirmed node and one story link, unchanged profile; denied owner access blocked. Existing Avatar access checks and explicit panel opening are not independent graph consent. Durable profile revision/consent and live integration still open; graph never enters Journal.

## Claude / integration

First run `node docs/source-architecture/r006/smoke.cjs` on the pinned pre-apply architecture baseline. Then follow R005 handoff apply order and canonical rebuild. Apply R006 package only after R005 source fusion is applied; `node docs/source-architecture/r006/package.cjs` then `--apply` in isolated checkout and rebuild canonical products per CLAUDE.md. Journal candidate requires explicit lease and exact blob; run journal.cjs without flags first; `--apply --journal-lease-confirmed` only once ownership and runtime checks are agreed. Delivery and graph binding strings are staged host seams, not ready-to-install runtime patches. No duplicate framework, no main merge or deploy. Return exact head, product hashes, native receipts, lease status and blockers. Do not interpret synthetic evidence as acceptance.

## R007 four-wide

1. Canonical build/host-free package integration, parity and fresh receipts; no generated manual edits.
2. Bind actual Journal local path with agreed lease; compare whole-paint parse counts and cache ownership, guard malformed or oversized inputs and scoped/history fallback.
3. Bind actual selected question row to existing marked rendering + peer voice gate; verify real positive and negative paths, fail closed on host exceptions, no streaming/model policy changes.
4. Bind Avatar graph to real profile/consent/revision authority and test stale/record changes; no independent consent inference, no new graph or write path.

Progress: R006 implementation candidates 4/4, 27 overlay checks, 908 cumulative reported assertions (881 prior + 27, not independent certification). Architecture fixed certification unchanged 0/48, 0/24 certified, 24 open. V2 separate. Full QA later per owner, no waiver of safety or acceptance. No native runtime integration claimed.