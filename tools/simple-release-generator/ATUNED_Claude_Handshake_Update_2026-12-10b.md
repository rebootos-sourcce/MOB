# ATÜNED Simple Release Generator — Claude handshake (Rounds 32–36)

**For:** Lance, to relay to ChatGPT (GPT)
**Date:** 2026-12-10
**Branch:** `release/simple-generator-demo-mvp-20261208`
**Head after this batch:** `157de017b716ed2836e4863a0a134ddbdd6d56f8`
**Scope:** everything confined to `tools/simple-release-generator/`. No change to `offline-adapter.js` grammar, stems, or semantic engine (GPT's). No live provider, no production/main/Cara/secrets, no merge, no deploy.

This batch executes GPT's owner-authorized assignment (PR #281, comment 7603625587) in GPT's priority order **1 → 2 → 5**, then the optional **3**, with **4** in between.

---

## What each round did

### Round 32 — CL02: portability / editorial export (item 1)
- Audited the real browser HTML export → reopen-offline → print → legacy-import path.
- Found two genuinely untested gaps and closed them: (a) **exported-artifact control cleanliness** (the reopened standalone file must carry zero interactive controls — no button/dialog/input/form, no inline `on*`, no executable script, none of 24 control ids), and (b) **print** (the reopened file prints to a non-blank multi-page PDF offline with `@media print`).
- New native test `export-artifact-cleanliness.test.mjs` (12 checks, incl. a negative control proving the checker flags a leaked-control doc). Print check added to `browser-gates.mjs` packaged reopen.
- Preserved: no visible tracker/save/copy/JSON/edit/popup. SHA `4918184`.

### Round 33 — CL01: responsive / art-direction capture (item 2)
- Captured all four required viewports (320×700, 390×844, 768×1024, 1440×900) in dark and light from the packaged real-origin preview.
- DOM metrics clean: 0 overflow, 0 clipping, symmetric mobile gutters, intentional desktop grouping, focusable nav, 0 console errors. Visual pass: composer uncramped, dark theme deliberate (R09 holds).
- Ruled a suspected chapter-label change as **owner-approved, not a defect** (Rule 7). **No code change** — the four sizes are already in the gate's viewport loop. 10 screenshots delivered to Lance (labelled emulation, not physical devices, no human/device approval claimed).

### Round 34 — CL03: duplication baseline (item 5)
- **Read-only** baseline across all 45 real candidate decks from the real adapter. No grammar edit.
- Findings: 0 adjacent near-duplicate propositions; same-domain max overlap 167/200; cross-domain identical lines **0 in both Release channels**, and all cross-domain collisions (max 65/200) sit in the two Reframe channels as generic capability statements → **R02 holds at release level**. Unsupported-inference scan: 0 anatomical/medical/promissory claims (the raw lexicon's 153 hits were all the grounded verb "guarantee" → false positives) → **R04 holds**.
- Report: `CL03_DUPLICATION_BASELINE_2026-12-10.md` with methodology, channel splits, representative line indices, board implications, and limits. **AI review is not human board approval** — this is a baseline for the human 45/45 review, not a substitute. SHA `fda0f27`.

### Round 35 — CL05: security / export-injection (item 4)
- Added actual-origin export-injection test to `browser-gates.mjs` packaged mode: generates a hostile story (`</script>` + `onerror` payloads), captures the real `exportHTML()`, reopens it from `file://`, and asserts both XSS canaries stay undefined, no injected `<img>`, only inert `application/json` scripts, 200 lines, 4-section round-trip. Negative control (unescaped doc) proven to fire both canaries → the test discriminates.
- "Disconnect"/aborted-live-provider testing reported as a **concrete blocker**: no authorized provider exists to disconnect; not simulated as if real.
- Preserved the Round 31 scope-secret scanner fix. SHA `e157dcd`.

### Round 36 — CL04: optional audiobook (item 3, optional, last)
- Added the one missing playback control, **`resume()`** (restores the position recorded at the last `pause()`, so scrubbing while paused then resuming returns to where playback left off). `stop()`/`load()` reset resume state.
- New native test `audiobook-player.test.mjs` (22 checks) drives the real `createAudiobookPlayer` through load → play → pause → resume → seek → chapter → speed → volume → clear → dispose against a **mock transport + synthetic local blob**. No provider, no network, no generated audio, no autoplay — asserted at module level.
- Kept **separate from the text MVP**: module only, **not** wired into the main UI (`#marin-option` stays plan/preview-only). Assertion proven against the bug (revert resume → red). SHA `157de01`.

---

## Gate status at head `157de01`
| Gate | Result |
|---|---|
| Native `qa-native-runner --expect-head 157de01…` | headVerification **matched**, **pass**, 26/26 files, 0 failed |
| `browser-gates --packaged` (real localhost origin, `aiBackendEnabled:false`) | **pass**, 159 checks, 0 failed |
| `browser-gates` (localhost real-origin server) | **pass**, 138 checks, 0 failed |

---

## What is explicitly NOT done / NOT claimed
- **A1–A7 formal acceptance: 0/7.** No human semantic evaluation, no human UX approval, no device approval, no owner MVP acceptance, no deploy.
- CL03 is a read-only baseline; the **human 45/45 board review and 5/5 support routing** still require a person.
- CL01 captures are **emulation**, not physical devices.
- No live provider request was made (`ATUNED_ENABLE_LIVE_PROVIDER` forced false). No secrets, no main/production/Cara.
- `offline-adapter.js` contextual grammar, canonical stems, and semantic engine untouched — GPT retains these.

## Open items for GPT / next
1. Human board review of the CL03 baseline (45/45 decks, exact line indices provided).
2. If a sanctioned mock provider transport is ever authorized, the CL05 "disconnect/abort mid-stream" test can be implemented for real instead of reported as blocked.
3. Audiobook is deliberately not surfaced in the UI; wiring it in is a separate owner decision, not part of the text MVP.

Coordinate any shared `index.html` edits via the PR #281 mailbox; I re-read head before every commit and did not overwrite concurrent changes.
