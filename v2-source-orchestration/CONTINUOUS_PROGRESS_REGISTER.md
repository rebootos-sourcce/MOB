# ATÜNED V2 — continuous progress register
R031 | 2026-12-14 | companion to MILESTONE_LEDGER.md

Owner asked for one consistent progress percentage between threads. Preserve the 30 original checkpoint IDs and strict completion ledger; do not equate fixture count with milestone acceptance. To show actual source progress before a checkpoint is closed, use this fixed two-point evidence rubric:
- 0: no qualifying applied source evidence and checkpoint not complete.
- 1: substantive implementation toward that specific open checkpoint is applied to the isolated integration source, with targeted executable evidence; incomplete scope or acceptance remains.
- 2: original checkpoint is complete according to its own criteria, including its named verification if applicable.
Engineering progress = earned points / 60. This is a transparent rubric-based progress index, not measured effort, total application completeness, or release certification. The prior strict 15/30 score remains separate. No new points for repeated tests, review recipes, docs, or unrelated bug fixes. Never silently change the rubric or denominator. Revoke a point if evidence is invalidated.

| Checkpoint group | Earned / max | Evidence |
|---|---:|---|
| M01 | 7/10 | 01–03 complete, 04 partial: R028/R024 concrete story reconciliation applied in schema.js; 05 open |
| M02 | 7/10 | 01–03 complete, 04 partial: R027/R028 Avatar canonical evidence reader applied; 05 open |
| M03 | 6/10 | 01–03 complete; 04–05 open, Journal source lease preserved |
| M04 | 6/10 | 01–03 complete; 04–05 open, journey rollback is not ritual acceptance |
| M05 | 4/10 | 01 complete; 02 partial: real Account/onboard opt-in and exact story/yes checks; 03–04 open; 05 partial: real preview route, failed-save guards and V1 seam checks, still missing runtime resume/back/exit acceptance |
| M06 | 4/10 | 01–02 complete; 03–05 open |
| Total | 34/60 | 56.7% engineering progress; 15/30 strictly closed; 0/6 certified |

Four partial checkpoints: M01.04, M02.04, M05.02, M05.05. Eleven other checkpoints remain uncredited. M05.03 route links alone do not qualify as integrated progression. Prior 50% strict completion and 56.7% index are different measures; no claim of 6.7 points earned during R031. Backcast: R027 31/60 (51.7%, Avatar applied); R028–R031 34/60 (56.7%, joined source). Backcast uses recorded applied-source evidence only. R031 strengthens existing partial work; no new points.

Stage: integrated-source prototype assembled, functional demo unverified, MVP and submission not certified. Existing V1 live product is outside this V2 progress denominator.

R031 source: d0c49a61804868362127ddc8adf59710c798b498. Exact readback 5e7c914942eacd12f327527a2946e4f143353cb3. V2 obCommit stages journey log alongside exact answer, refuses failed log/stale context and rolls both back on failed/throwing save. Baseline reproduced phantom confirmation/rejection log after failed save. 9/9 new real-engine/simulated-host tests, commit cd71cd50582cd0abde8e36a2bd04867357994678. Runner 6c62b92207494316317ac2c46dc7e7813c1d89e6: sh v2-source-orchestration/r031-applied-source-runner.sh cd71cd50582cd0abde8e36a2bd04867357994678. No full checkout in GPT session (DNS failure confirmed), no canonical browser/device/CI acceptance. Preserve independent review and Journal lease.

Future thread reporting: round, index numerator/60, strict checkpoint count/30, maturity stage, actual changed source and verified tests, blockers. Claude remains production manager. Do not merge or deploy without authorization.
