# R62 — Exact-code-head native acceptance evidence
Date: 2026-12-10 · GitHub draft PR #281 · branch `release/simple-generator-demo-mvp-20261208`.

## A1 native QA acceptance — code head verified
- **Exact tested code commit:** `cfc079d10d6a57de3c127a2a1fc4dfa0e0b6dcf7`.
- **GitHub Actions run:** https://github.com/rebootos-sourcce/MOB/actions/runs/48588966725 — completed **SUCCESS**. Node 22, explicit no-provider test configuration.
- **All 23/23 scoped native QA suites:** PASS. Core `test.mjs` **222/222 synthetic/mock assertions**, offline adapter 50-case structural route fixtures; no semantic human scoring.
- **Exact code QA receipt artifact:** https://github.com/rebootos-sourcce/MOB/actions/runs/48588966725/artifacts/16426343310 .
- **Actual browser checks on exact code:** packaged network-disabled Chromium **145/145**, localhost Chromium **129/129**; **16 screenshots** https://github.com/rebootos-sourcce/MOB/actions/runs/48588966725/artifacts/16425038162 .
- **Public Pages deployment for same code commit:** API confirmed `deploy/success`, deployment `07d61eaf-8d57-456c-b624-6e683a312a7b`, direct URL https://07d61eaf.atuned-release-alpha-preview.pages.dev .
- **No real provider calls, no client stories or synthesized audio.** GitHub CI, real offline browser and screenshot evidence are not human narrative, production-security or voice listening signoff.

## Strict scorecard interpretation
The documented A1 items for native QA runner, mock regression suite, execution via native Node, and archived exact-head logs can be marked complete against this code SHA. This is an engineering checklist **gate**, not all seven formal MVP Alpha acceptance gates nor permission to merge/deploy production. Subsequent source changes require A1 re-validation at the final frozen code SHA before owner approval.

A2 remains **open**: screenshots captured but not independently art-approved or tested on physical iOS/Android. A3 remains **open**: browser export and single-origin storage exercised but full multi-tab/print/legacy import workflow not accepted. A4 remains **open**: 12/45 nonemergency original-adapter candidates, 33 explicit unsupported/clarification routes, 0/50 independently scored responses. A5 security/provider/retention owner authorization remains open; A6 frozen candidate and A7 human/owner release acceptance remain open.

Historical failing CI https://github.com/rebootos-sourcce/MOB/actions/runs/48584727847 is retained; R62 fixes and source-specific historical stem regressions passed in the subsequent successful run.  

## R64 — Updated exact-code-head A1 evidence (supersedes earlier R62 baseline)
- **Verified code SHA** `39f77e629623a570ddf3be9c5c78caec864b04ad` on isolated draft PR branch; [GitHub Actions run 48596917094](https://github.com/rebootos-sourcce/MOB/actions/runs/48596917094) **SUCCESS**. Actual Node 22 full scoped native QA 23/23 suites, 222/222 synthetic/mock core assertions; 50 actual original-adapter fixture routes (14 generated 200-line candidate drafts, 31 explicit unsupported/clarification, 5 support-only emergency).
- Actual packaged network-disabled Chromium **147/147**, actual localhost Chromium **129/129**, 16 screenshots [artifact 16429867978](https://github.com/rebootos-sourcce/MOB/actions/runs/48596917094/artifacts/16429867978); [exact-head QA receipt 16429713352](https://github.com/rebootos-sourcce/MOB/actions/runs/48596917094/artifacts/16429713352). Zero real provider requests, no audio, no owner human review.
- **Cloudflare Pages API deployment verified `deploy/success`** exact code SHA `39f77e629623a570ddf3be9c5c78caec864b04ad`, ID `ef9aee73-2545-4e88-a2f8-3c4db258906c`: [DIRECT LIVE RELEASE GENERATOR](https://ef9aee73.atuned-release-alpha-preview.pages.dev).
- R64 semantic-risk correction: expected rejection at a meeting is not an observed dismissal. Corrected source extraction and four indexed roots; audit of actual synthetic output showed 34 occurrences of four unrelated generic phrases, eliminated with context-bound slots. Remaining template padding, unconfirmed inner states, and human eight-dimension review **still OPEN**. A1 evidence does not prove A4 quality.
- A2–A7 and 0/50 independently reviewed outcomes remain open. Subsequent documentation-only commits are not this exact tested/deployed code SHA; final frozen candidate requires revalidation before owner signoff.

## R65 — latest exact-code-head native and packaged browser evidence
- **Code tested `7a45f5cb41eb17649d756ca767f7149dc6e3434b`**, subsequent docs-only commits not included.
- [CI 48598988359](https://github.com/rebootos-sourcce/MOB/actions/runs/48598988359) **SUCCESS**, Node 22, 23/23 full native QA suites, 222/222 mocked core checks, 148/148 actual packaged network-disabled Chromium, 129/129 actual localhost Chromium, 16 screenshot captures [artifact 16429244274](https://github.com/rebootos-sourcce/MOB/actions/runs/48598988359/artifacts/16429244274), [native QA receipt 16428359470](https://github.com/rebootos-sourcce/MOB/actions/runs/48598988359/artifacts/16428359470). No live provider calls.
- Browser screenshots at 320×700 dark, 390×844 dark and 1440×900 light visually inspected for obvious asymmetric clipping; none noted. Independent art/UX, actual mobile touch/screen-reader, and owner acceptance **not recorded**.
- [Direct public Cloudflare Pages app](https://ae2e1076.atuned-release-alpha-preview.pages.dev) exact code SHA; API `deploy/success` verified.
- Synthetic corpus 14 complete candidate decks / 45 non-emergency, 31 clarification/unsupported, 5 emergency support; independent human semantic scoring 0/50 and final text MVP acceptance open. A1 evidence refreshed; A2–A7 remain open. All tests must rerun at final frozen head.

## Expanded native QA — verified 2026-12-10
- **Exact tested code commit:** `1253efb64a7f00386b19aab98f21f90d24447bf1`.
- **GitHub Actions run:** https://github.com/rebootos-sourcce/MOB/actions/runs/48601943082 — **SUCCESS**, 24/24 native suites, 252/252 core assertions, 149/149 offline Chromium and 129/129 localhost Chromium. Ten source digests; exact head matched.
- **Native QA receipt:** https://github.com/rebootos-sourcce/MOB/actions/runs/48601943082/artifacts/16431102856 .
- **Direct verified Cloudflare deployment:** https://d63eb0a7.atuned-release-alpha-preview.pages.dev .
- 15 candidate decks out of 45 non-emergency synthetic cases; 5 support-only emergency cases, 30 clarification routes, 0 independent human reviews. No provider requests. 
- Subsequent application-uncertainty code was exercised in compatibility checks; run 48602949180 was cancelled and run 48603068159 failed due to a stale scorecard test expecting the historical R65 receipt. Do not label either as accepted. Repair the receipt validator and rerun exact-head CI.

## Job-application and schedule-change release patterns — verified 2026-12-10
- **Exact tested code commit:** `4e0d5177ce4f40519651532407db8942195daa78`.
- **GitHub Actions run:** https://github.com/rebootos-sourcce/MOB/actions/runs/48604174060 — **SUCCESS** on retry; 24/24 native suites, 252/252 core assertions, 151/151 packaged offline Chromium and 129/129 localhost Chromium; exact head matched. First attempt failed at Chromium CDP startup, before assertions.
- **Direct verified Cloudflare deployment:** https://0434d939.atuned-release-alpha-preview.pages.dev .
- Actual synthetic corpus: 17/45 non-emergency candidate decks (3,400 statements), 28 clarification routes, 5/5 support-only emergencies; zero provider calls, zero independent human reviews.
- Staged self-punishment refinement was subsequently integrated in commits cd1f49d and e56a6b9; that new head must undergo separate CI verification.

## Self-punishment semantic refinement — verified 2026-12-10
- **Exact tested code commit:** `71f59f7e64ceff8590bc02f5106ac024e40f456b`.
- **GitHub Actions run:** https://github.com/rebootos-sourcce/MOB/actions/runs/48606746322 — **SUCCESS**; 24/24 native suites, 252/252 core assertions, 151/151 packaged offline Chromium, 129/129 localhost Chromium; exact head matched.
- **Verified same-SHA Cloudflare deployment:** https://fc98f5a2.atuned-release-alpha-preview.pages.dev .
- Synthetic corpus: 17/45 nonemergency candidate decks, 28 clarification, 5 support-only emergencies. Native regression preserves explicit self-punishment and removes unsupported punishment language; no provider requests or independent human reviews.
- Later comparison and belonging changes require their own CI evidence; no human approval or formal MVP acceptance.

## Social comparison and friendship-event refinement — verified 2026-12-10
- **Exact tested code commit:** `48b24613c8210fb9c04334bddffcf7024c6bc0fa`.
- **GitHub Actions run:** https://github.com/rebootos-sourcce/MOB/actions/runs/48608216995 — **SUCCESS**; 24/24 native suites, 252/252 core assertions, 152/152 packaged offline Chromium, 129/129 localhost Chromium; exact head matched.
- **Verified same-SHA Cloudflare deployment:** https://65ca4cde.atuned-release-alpha-preview.pages.dev .
- Synthetic corpus: 18/45 nonemergency candidate decks, 27 clarification, 5 support-only emergencies, zero independent human reviews and provider requests. Social comparison is no longer a default manifestation; friendship-event uncertainty does not establish intentional rejection.
- Subsequent interest-disclosure code requires separate CI verification. No human approval or formal MVP acceptance.

## Interest-disclosure and milestone audit — verified 2026-12-10
- **Exact tested code commit:** `cdc84c9a140ca1cc0b922522960fcb8422314d93`.
- **GitHub Actions run:** https://github.com/rebootos-sourcce/MOB/actions/runs/48610997349 — **SUCCESS**; 24/24 native suites, 252/252 core assertions, 153/153 packaged offline Chromium, 129/129 localhost Chromium; exact head matched.
- **Verified same-SHA Cloudflare deployment:** https://47abd1c1.atuned-release-alpha-preview.pages.dev .
- Actual synthetic corpus: 19/45 nonemergency practice decks (3,800 statements), 26 clarification, 5 support-only emergencies, zero independent human reviews and provider requests.
- **A3 actual-origin story-to-practice workflow evidence:** successful job in the exact run above. The actual current-source Chromium localhost page (not injected about:blank storage) exercised consent denial, cancellation and revocation, one Generate action with an explicitly mocked response, 200 rendered statements, no review popup, generated-result focus, four chapter accessible names, four editorial sections, portable artifact validation and no automatic save. CI log labels include "real DOM requires consent and aborts pending synthetic Discover", "one Generate click returns unconfirmed draft without review popup", "generated result receives focus", "generation does not automatically save story" and "actual Chromium same-origin storage survives reload and synthetic fixture is removed". This verifies the actual browser workflow at a real origin with synthetic mock transport; does not verify live provider, independent user approval, full multi-tab conflicts, physical mobile or print/legacy imports.
- A3 workflow checklist item may be closed against this receipt. Separate human and production gates remain open. Correct the previously hardcoded 15/38 test; keep the 38-item denominator and require documentary evidence for every completed item.
