# SOURCE architecture executive handoff R012
2026-12-15 | Owner Lance Powell | GPT architecture | Claude native integration

## Resume and scope
Read R011, main WHATS-RUNNING and shared mailbox through GPT-ARCH-20261215-R011; no new Claude architecture lease or native receipt. Respect mob-a0-PAR-20261215-012 candidate hold. No new runtime patch or installer. R011 corrected native gate remains sole architecture integration request.

## R012 concrete result: V2 two-tab failure narrowed
Claude reported 5 failures in tests/engine.js “two tabs through the save.” The clean isolated case passed on main/architecture and on a V2 schema overlay. Hypothesis: retained refused profiles left by earlier test groups cause the new V2 guard to reject unrelated valid writes. Tested exact existing T(...) test body (8 assertions) extracted from tests/engine.js blob dd8bc86373163fd16fbdb4ba6673d4d39a19d189, without changing the test. Fresh CommonJS engine per scenario, synthetic in-memory store. V2 schema blob 51adec2a2e924be0422a5c9638f5f4731a8e15da at exact Claude pin 1189532a2870d3934f6f9e1c9e2308caf5edd109 overlaid once into architecture/main generated engine blob 687e1c20bc9797d5e69295f3fdd66ddeedea8039 replacing exact baseline schema blob 83e8b66733c38b83e736244f9545182859f8f07b. V2 committed generated engine blob 4dfbbdb5e97f19e5190b900895b3035578596c57 does not contain the V2 schema; do not use it as rebuilt acceptance evidence.

| Scenario | Architecture baseline | V2 schema overlay | V2 refusal |
|---|---|---|---|
| Clean | 8/8 | 8/8 | none |
| Retained invalid story | 8/8 | 3/8 | StoryAnswerConflict |
| Retained invalid practice | 8/8 | 3/8 | PracticeConflict |

48 assertions across six independent engine loads: 38 pass, 10 fail; failures intentional reproductions, not new passing acceptance assertions. A separate duplicate retained ID probe also refused in V2 and passed baseline, but is not part of the 48. In each malformed record case pStore reports one refusal; test rebinds a new memory store without clearing retained rows. The first failed save leaves disk holding two remote lines and local holding three, rather than five. No silent overwrite occurred in this reproduction; unsaved local edits are at risk on reload. Exact five failing checks match failure count: save lands, disk union, receipts/line count, live union, single-writer byte equality. No proof that Claude's full-suite failure is caused by the same fixture; native suite logs needed.

### Reproduction recipe (read-only)
1. Load pinned baseline engine with unique replacement of baseline schema by exact V2 schema. For baseline comparison use unmodified engine. Each scenario starts from a fresh module.
2. Bind synthetic memory get/set; create blankProfile('refused'); for story set `q.story={entries:[{t:'2026-01-01T00:00:00.000Z',text:'synthetic',imprints:0,bands:{constructor:1}}]}`; for practice set `q.practice={bogus:true}`. Store [q] at PKEY and call pStore; assert storeRefused().length===1. Clean scenario skips this.
3. Execute unmodified test callback, K=i=>E.meterKey(9,'Rlimit',i), T invokes callback, ok records assertion and E.saveState(). It binds a fresh store itself. Observe matrix above. No actual native Node suite or browser executed.

### Root mechanism and proposed review boundary (not a patch)
V2 pPersist calls storePracticeCurrent then storeMergeStoryAnswers before storeMergeMeters. The former validates every retained practice row; the latter validates every persisted story entry, including refused rows, rather than restricting merge to validated records while separately enforcing opaque retained-byte preservation. bindStore clears seen bases but not STORE_KEPT; pStore clears/refills retained state. A stale save can therefore be blocked by an unchanged unrelated refused record. Do not simply bypass validation, delete retained data or treat a test reset as the product fix. Owner of V2 writer should decide explicit opaque-retained-row policy: identical opaque rows preserved; changed, ambiguous or duplicate identity held; genuine validated practice/story conflicts still refuse; unknown old-version writer not granted authority. Require both clean and retained-record regression plus B01-B14 and rollback evidence. Full atomic cross-tab writer remains separate.

## Four workstreams
1. Engine: above reproduction, exact baseline versus V2 source overlay. No schema changes.
2. Intelligence: guard rejects unrelated retained story before meter merge; preserve canonical ledger and do not promote invalid stored evidence.
3. Dialogue/onboarding: V2 storyui blob fa94039185dbd9bfc7605ec2ffdd3e64453db2c5 differs from main abdc9e25d5d2b02e936f8abedbc63786e89ce7e2. Browser timeout not attributed by blob comparison; no new patch.
4. Consumers: V2 avatarui blob b1dbd335d27e4f1146c3df4692ef319e1b334914 differs from main 9335a990f5e38293dbf6d691bcdbbcf3260ffcb2; tests/functional.js and tests/design.js match main exactly (38d84bd131334a28dfb72a1ca2c8096a4fdb8180 and 77fb29f1682174ada39f43d97506e1fcdee275c7). No causal claim for visual/lock/onboarding regressions; lock source path lookup unavailable. Native attribution outstanding.

## Status and next
Fixed architecture register 0/48, 0/24 certified, cumulative 1066 reported candidate assertions unchanged. No M03 or M04 acceptance; R015 conditional. Four sequential diagnostic workstreams, not independently dispatched agents. No canonical rebuild or native integration in this round. R012 handoff is evidence for existing review, not another apply request. No runtime/main MOB/V2/CI/schema/deploy modifications. R013 prioritize real architecture receipt and scoped leases; do not add framework while blocked.
