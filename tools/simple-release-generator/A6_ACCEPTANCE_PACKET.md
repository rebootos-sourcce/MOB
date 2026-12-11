# A6 — MVP acceptance evidence packet (draft)

**Product:** ATÜNED Simple Release Generator
**Frozen commit:** `0a436737bb02dc06472244587e297bf941c301f4`
**Branch:** `release/simple-generator-demo-mvp-20261208`
**Captured:** 2026-12-11 (R52)
**Author:** Claude (Opus 4.8), autonomous engineering loop

This packet collates the **automated** engineering evidence against one frozen,
head-verified commit. It is the A6 ledger item "QA/screenshots/semantic/security
acceptance packet" in draft form. It is **not** a merge, a release sign-off, or a
substitute for the human and real-origin gates the readiness ledger still requires
(see §5). Every count below is reproduced from the runs in §6 at the commit above;
no number is hand-entered.

---

## 1. Readiness ledger (committed `MVP_PROGRESS.json`)

Method: evidence-backed done items ÷ total, whole percent. This is **not** overall
product completion, independent semantic quality, physical-device acceptance, or
owner approval.

| Gate | Done | Notes |
|---|---|---|
| A1 Native QA harness | 4/4 | complete |
| A2 Responsive / accessibility | 2/6 | AX + reduced-motion locked by test; screenshots, real device, UX sign-off outstanding |
| A3 Core flow / portability | 4/7 | reopen + legacy + print locked; multi-tab device + human acceptance outstanding |
| A4 Semantic quality | 2/6 | harness + rubric built; 50 human-scored candidates outstanding |
| A5 Security / privacy | 3/7 | guards + mode fail-safe locked; real-origin test + independent review outstanding |
| A6 Evidence / handoff | 1/5 | **this packet** advances "evidence frozen to one commit" + the QA packet |
| A7 Owner acceptance | 0/3 | owner review + pilot + merge decision outstanding |
| **Overall** | **16/38 = 42%** | |

---

## 2. Native QA harness — PASS

`qa-native-runner.mjs --expect-head 0a436737…`

- **Head verification:** `matched` (suite ran against the frozen commit)
- **Suites:** 36 files — **36 passed, 0 failed**
- **Reported assertions:** **750** across the suites (a few suites report pass/fail
  without a per-assertion count, shown as 0 below)

| Suite | Checks | Suite | Checks |
|---|---|---|---|
| test.mjs (core) | 252 | library-delete-focus.test.mjs | 12 |
| benchmark-sweep.mjs | 50 | support-ui.test.mjs | 11 |
| offline-adapter.test.mjs | pass | library-import-race.test.mjs | 13 |
| semantic-gate.test.mjs | 24 | export-artifact-cleanliness.test.mjs | 12 |
| duplication-metric.test.mjs | pass | accessibility-contract.test.mjs (R45) | 13 |
| six-phase-regression.test.mjs | pass | offline-redos-guard.test.mjs (R46) | 10 |
| crisis-routing.test.mjs | pass | stem-consistency.test.mjs (R47) | 9 |
| service-cancellation.test.mjs | 12 | legacy-render.test.mjs (R48) | 10 |
| support-retention.test.mjs | 10 | reduced-motion-contract.test.mjs (R49) | 10 |
| server-cancellation.test.mjs | 18 | print-contract.test.mjs (R50) | 16 |
| http-request-guard.test.mjs | 16 | provider-mode-failsafe.test.mjs (R51) | 17 |
| provider-gate.test.mjs | 13 | provider-consent-ui.test.mjs | 17 |
| receipt-replay.test.mjs | 14 | generate-ux.test.mjs | 25 |
| cloudflare-preview.test.mjs | 12 | one-click-service.test.mjs | 15 |
| library-stale-resume.test.mjs | 11 | request-budget.test.mjs | 18 |
| milestone-progress.test.mjs | 37 | marin-option.test.mjs | 24 |
| audiobook-player.test.mjs | 22 | qa-native-runner.test.mjs | 16 |
| scope-secret-audit.mjs | pass | scope-secret-audit.test.mjs | 10 |

---

## 3. Real-browser Chromium gates — PASS

Both gates run headless Chromium against the real build. `provider: mock-only`;
no provider POST requests observed; `semanticEvaluation: not run` (semantic quality
is a separate human gate, §5).

| Gate | Mode | Status | Checks |
|---|---|---|---|
| Localhost (served) | `current-source-localhost` | pass | **138** |
| Packaged (offline file) | `packaged-offline-browser` | pass | **159** |

Coverage highlights (from the real gate output): standalone mode hides provider
consent; offline Generate produces a complete 200-line practice with the stated
subject preserved across all four roots; four distinct accessible chapters;
keyboard Tab/Enter navigation with visible focus; reduced-motion emulation disables
smooth scrolling; no horizontal overflow and ≥44px tap targets across 1440→320px in
dark and light; real-origin localStorage save/restore, cross-tab stale-reader
warning, and save-as-copy; crisis inputs (immediate threat, severe chest pain,
overdose) refused offline; hostile-story export executes no injected script and
reopens to a non-blank multi-page print PDF; **no uncaught exceptions; no provider
POSTs.**

---

## 4. Committed regression locks (Rule 7 — verified invariants)

Each is a committed, proven-to-bite test added after an audit found **no defect**,
locking the verified behaviour against silent regression.

| Round | Lock | What a regression would break |
|---|---|---|
| R45 | `accessibility-contract` | crisis `#support-guidance` live region, single h1, control labels |
| R46 | `offline-redos-guard` | input length bound; adversarial ReDoS battery under kill-timeout |
| R47 | `stem-consistency` | canonical/legacy stem single-source-of-truth across contract + index |
| R48 | `legacy-render` | legacy-import / reopen render branch (header + line stripping) |
| R49 | `reduced-motion-contract` | every scrollIntoView gated; entrance animations suppressed under reduced motion |
| R50 | `print-contract` | print forces a light ground, hides chrome, keeps content, avoids mid-statement page breaks |
| R51 | `provider-mode-failsafe` | the privacy gate: offline build forced off + silent; file: never probes; live only when `configured===true` |

---

## 5. NOT covered by this packet — outstanding gates

Automated evidence cannot close these. They are the real remainder to MVP:

- **A2** — eight current-head screenshots inspected by a person; real touch/focus on a
  physical device; independent UX visual approval.
- **A3** — real-browser user workflow accepted by a person (the automated multi-tab /
  reopen / print paths are covered; human acceptance is not).
- **A4** — 50 actual candidate model responses captured, independently scored by people
  against the 8-dimension rubric, failures repaired and re-evaluated; independent
  semantic/safety sign-off. (`semanticEvaluation: not run` in every gate above.)
- **A5** — owner chooses/approves the alpha runtime mode; auth/consent/retention/billing
  boundaries approved; **real-origin** security + disconnect testing against a live
  server; independent security/privacy review signed.
- **A6** — Claude independent review; candidate handoff approved with no unresolved P0.
- **A7** — owner reviews actual screens and outputs; human alpha pilot; explicit owner
  acceptance and merge/deploy decision.
- **C05** — Divine Affirmation source authentication: **blocked on Lance** supplying the
  original; no canonical stem change has been or will be made until then.

No provider was contacted and no live runtime was exercised in producing this packet.

---

## 6. Reproduction

```
cd tools/simple-release-generator
node qa-native-runner.mjs --expect-head 0a436737bb02dc06472244587e297bf941c301f4
CHROMIUM_BIN=/opt/pw-browsers/chromium node browser-gates.mjs            # localhost, exit 0
CHROMIUM_BIN=/opt/pw-browsers/chromium node browser-gates.mjs --packaged # offline,   exit 0
```

(The harmless `redirector.gvt1.com:443` 403 during a browser run is Chromium's
component-update attempt, blocked by the sandbox network policy; it does not affect
the gate result.)
