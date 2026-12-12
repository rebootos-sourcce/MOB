# Browser acceptance evidence — real Chromium, frozen head

**Code head:** `a980b05fcf663b43cd2fb6762909ea1661150ed0` (branch `release/simple-generator-demo-mvp-20261208`).
`a980b05` is a docs-only commit over `0a43673`; `index.html`, `contract.js` and `offline-adapter.js` are byte-identical, so this evidence is current for the head.
**Date:** 2026-12-11. **Runner:** `browser-gates.mjs` (Chromium CDP), `CHROMIUM_BIN=/opt/pw-browsers/chromium`.
**Provider:** `mock-only` in both runs — **zero** provider POST requests. **semanticEvaluation:** not run (A4 human gate, out of scope here).

## Runs (both green)

| Mode | Command | Result |
|---|---|---|
| localhost (real HTTP origin) | `node browser-gates.mjs` | `status: pass`, **138** checks, `current-source-localhost` |
| packaged (downloaded-file reopen) | `node browser-gates.mjs --packaged` | `status: pass`, **159** checks, `packaged-offline-browser` |

Each flow is wired in the mode that can exercise it: localhost serves a real `http://127.0.0.1` origin (multi-tab storage events, disconnect), packaged drives the real Save-HTML → reopen → print path and the keyboard walk. Both modes end with `no uncaught page script exceptions` and `no provider POST requests`.

## Ledger items this evidence closes

### A2 · "Real keyboard/touch/focus flow verified"  — packaged run
- `first chapter can receive keyboard focus`
- `real Tab moves to chapter 02 R with visible focus` (actual `Input.dispatchKeyEvent` Tab, `:focus-visible` asserted)
- `real Enter activates chapter 02 R in same document` (hash navigation, not a new document)
- `generated result receives focus`
- Touch is emulated at mobile widths (`Emulation.setTouchEmulationEnabled` for w≤560).

### A2 · "Current-app AX/reduced motion checks verified"  — packaged run
- `theme announces pressed state` (`aria-pressed` flips on the theme toggle)
- `reduced motion is emulated` (`prefers-reduced-motion: reduce` via `Emulation.setEmulatedMedia`)
- `actual reduced-motion preference disables smooth document scrolling`
- `reduced-motion accessibility tree retains all four distinct chapter names` (every visible chapter link + action keeps an accessible name)

### A2 · "Eight current-head desktop/mobile screenshots inspected"  — manual inspection
Captured via `GATE_SCREENSHOTS` at head `a980b05`, both themes, 8 widths each (1440/768/680/560/430/390/375/320). **Eight inspected by Claude** (light+dark at 1440×900 desktop, 768×1024 tablet, 390×844 phone, 320×700 small phone). Findings: serif editorial layout; two-column CORE STORY / CORE LIMITING BELIEF collapses to one column on mobile; chapter tabs (01 L–04 R) with active state; three document actions (New pattern / Save HTML / Print) right-aligned on desktop, wrapped on mobile; RELEASE affirmation line and numbered LEFT CHANNEL statements render correctly. Legible on both grounds, **no horizontal overflow at 320px**, no broken/unstyled colors. Fixtures are labeled "synthetic" (not passed off as real owner data). No visual defect found. (Screenshots are not committed; this inspection record is the evidence.)

### A3 · "Actual localStorage and multi-tab conflict verified"  — localhost run
- `second actual Chromium tab loaded at the same origin`
- `second tab restores and updates the same saved practice`
- `actual cross-tab storage event warns the stale reader` (real `storage` event; first tab shows "changed in another tab")
- `actual Chromium same-origin storage survives reload and synthetic fixture is removed`

### A3 · "Reopened HTML/JSON, print and legacy imports verified"  — packaged run + native
- `actual Chromium Save HTML click writes a complete file`
- `downloaded file reopens in actual offline Chromium with four 50-line sections` (200 lines, valid JSON island, no executable script)
- `reopened standalone artifact prints to a non-blank multi-page PDF offline` (real `Page.printToPDF`, `%PDF`, >8 KB, `@media print` present)
- `reopened hostile export executes no injected script at real origin (export-injection)`
- Legacy/import paths: `legacy-render.test.mjs` (legacy-stem fallback, legacy lines left unstripped, current vs legacy invocations distinct) and `library-import-race.test.mjs` (newest-import-wins, invalid-JSON safe error, oversize refused).

### A5 · "Real-origin security and disconnect testing completed"  — localhost run
- `offline Generate reports missing backend without popup` (backend disconnected → inline "not connected" status, no popup, no fetch storm)
- `real-origin explicit opt-in saves one complete 200-line practice` (opt-in required before any save)

### A6 · "Evidence frozen to one verified commit"
- `A6_ACCEPTANCE_PACKET.md` freezes the automated evidence to a single verified commit.

## Explicitly NOT covered here (still open, mostly human)
- A2 independent UX **visual approval** (a person signs off the look).
- A3 **real-browser user workflow accepted** (human end-to-end acceptance).
- A4 all of it: 50 candidates captured + **human-scored**, failures repaired, independent semantic/safety sign-off.
- A5 owner runtime-mode choice; auth/consent/retention/billing approval; independent security/privacy review.
- A6 Claude independent review; "packet complete" (its semantic portion depends on A4); handoff approved with no P0.
- A7 owner review, alpha pilot, explicit acceptance + merge.
- These are headless Chromium renders, not physical-device or OS-print-dialog QA.

## Reproduce
```
cd tools/simple-release-generator
git rev-parse HEAD   # a980b05fcf663b43cd2fb6762909ea1661150ed0
CHROMIUM_BIN=/opt/pw-browsers/chromium node browser-gates.mjs            # 138, localhost
CHROMIUM_BIN=/opt/pw-browsers/chromium node browser-gates.mjs --packaged # 159, packaged
CHROMIUM_BIN=/opt/pw-browsers/chromium GATE_SCREENSHOTS=<dir> node browser-gates.mjs  # screenshots
```
