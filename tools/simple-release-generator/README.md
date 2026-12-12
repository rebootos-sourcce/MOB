# ATÜNED Simple Release Generator — Demo 01

## Open the standalone demo
Open `index.html` in a browser to see the simplified single-Generate interface. The legacy example and copy/paste interpretation popup have been removed. Without a connected AI backend, Generate reports that generation is unavailable; it never fabricates release statements. Saved JSON practices may still be opened from the Library, and editing/export remain available for existing practices. Do not enter sensitive real-client material in an unapproved external service.

## Optional connected demo
Node.js 22 or newer. Start the local server with `node server.mjs` and open http://127.0.0.1:8788. A key alone never enables the live provider: it also requires `ATUNED_ENABLE_LIVE_PROVIDER=true`, set **only after separate owner authorization for provider use, cost and story sharing**. Keep the switch unset for ordinary local use. Never place keys in HTML or source. Default model `gpt-5.4-mini`, configurable through `OPENAI_MODEL`. The two stages use OpenAI Responses structured output and `store:false`. This is not a promise of zero provider retention. No provider call occurs until you submit an analysis or generation request. No production deployment, billing or live provider test has been performed. The server is bound to loopback; do not expose it publicly without authentication, quota controls, consent and privacy review. The provider request is not a crisis classifier or clinical assessment.

## Art direction
Obsidian #111216, graphite #1c1d23, ivory #f0eee9, lavender #b8acd3, muted green #83a99a. Minimal editorial typography, subtle vector harmonic, calm dark/light states, existing four-channel reading navigation. The original reference is preserved separately. No external assets.

Offline provider opt-in regression: `node tools/simple-release-generator/provider-gate.test.mjs` (no network calls). Current app browser gate: `node tools/simple-release-generator/browser-gates.mjs` in an environment with localhost Chromium access. Driver smoke is not app acceptance.

## Validation and compatibility
Four labeled sections, 50 lines each, exact normalized duplicate rejection, release/reframe prefix checks, verbatim evidence validation, explicit user confirmation, support branch, portable HTML with `tula-release-data` and JSON record. Semantic fidelity, safety and reframe correspondence still need human review and a dedicated evaluator. The test uses synthetic statements and an injected page in Chromium because navigation is restricted in the test environment.

## Next rounds
1. Author a 50-story benchmark with consented/de-identified or synthetic stories, expected dominant impressions and expert-approved sequences. Validate real provider outputs for emotional ladder, behavior and paired reframe quality. Add selective regeneration and semantic duplicate checks.
2. Add per-statement review/editing, practice progress/resume and an optional Marin narration layer after live voice verification. Evaluate mobile flows and accessibility.
3. Add versioned persistent pattern storage, authentication/consent, scoped integrations to Source AI and ATÜNED, deployment and observability. Preserve compatible export format. Cara's live workbook is outside this demo's scope.

Run browser tests: `python test_demo.py` (Python Playwright and Chromium required; adjust binary path if necessary). Results in TEST_RESULTS.json.

## Native Alpha QA
From a real checkout of the authorized branch with Node 22+, run:

```sh
node tools/simple-release-generator/qa-native-runner.mjs --json /tmp/atuned-alpha-qa.json --expect-head <CURRENT_PR_HEAD_SHA>
node tools/simple-release-generator/qa-native-runner.mjs --browser-offline --json /tmp/atuned-alpha-browser-offline.json --expect-head <CURRENT_PR_HEAD_SHA>
```

The first command runs the fixed manifest of **synthetic-only** native Node suites and emits individual process exit codes, runtimes, test output and source SHA-256 fingerprints. The second additionally exercises the **actual checked-out HTML** in Chromium via offline CDP and a mocked in-memory library. To exercise a real browser origin and real `localStorage`, use `--browser-real` in a local environment where loopback navigation is permitted. A browser flag never calls a live provider; test subprocesses receive `ATUNED_ENABLE_LIVE_PROVIDER=false` and no API key. Screenshots require `GATE_SCREENSHOTS=/private/local/dir` and are never auto-committed.

`qa-native-runner.test.mjs` runs a synthetic temporary-checkout self-test for pass/fail propagation and provider isolation. It is included in the native manifest. The runner must not be called a successful Alpha acceptance test until it runs against the complete real checkout and its recorded results pass. Human visual, semantic, privacy/security and owner approval are separate gates documented in `MVP_ALPHA_MILESTONE_PLAN.md`. Never upload real client data, API secrets or local screenshots to this public repository.

## Scoped public-repository audit
Run `node tools/simple-release-generator/scope-secret-audit.mjs` before a release candidate. It checks current standalone tool files for common credential patterns and reports only rule names, filenames and line numbers; it never displays a matched token. The native QA runner also includes this command and `scope-secret-audit.test.mjs`. The check cannot prove that Git history, private data or deployed infrastructure is safe. A separate independent privacy/security review remains required.

## Local provider request budget
The separately authorized loopback provider mode permits **up to 30 provider attempts in any rolling hour**, shared by that local server process. An attempt consumes budget before provider dispatch, including requests that fail or are canceled. Invalid or unconfirmed requests never reach the provider. HTTP 429 means the local safety budget or concurrency gate was reached; do not bypass it by repeatedly restarting the process. The limit resets when the server restarts and is not durable per-user authentication, a spending guarantee or a production-ready quota system. No live provider mode is enabled by the presence of a key alone.

Offline synthetic checks: `node tools/simple-release-generator/request-budget.test.mjs`, also included in `qa-native-runner.mjs`.

## Connected-AI consent control (Round 31)
In separately authorized connected-provider mode the story form shows an **unchecked** sharing-consent control. The person must expressly opt in before Discover sends the story, before Generate sends the confirmed analysis, and before an AI-assisted pair suggestion sends practice context. Editing the story or selecting the synthetic sample revokes that permission. With the provider disabled, the consent control stays hidden and the manual JSON import flow is unaffected. The visible text describes all fields that may be transmitted; it does **not** authorize backend recording, clinical processing or deployment. No connected AI call is enabled by this UI change alone. Synthetic tests: `node tools/simple-release-generator/provider-consent-ui.test.mjs`.

## Milestone readiness and rounds remaining

Run `node tools/simple-release-generator/milestone-progress.mjs` for seven A1–A7 percentages, each computed from an explicit checklist in `MVP_PROGRESS.json`. The percentages are **checklist preparation readiness**, not completion/acceptance, and 0/7 gates are closed until all required independent evidence is verified. Mark `done:true` only for genuine source/evidence and do not convert mocked tests into current Chromium/native approval. Run `milestone-progress.test.mjs` with the native manifest. The round count in the scorecard is an **8–15 engineering-cycle conditional forecast**, not a guaranteed completion time; external human review, authorization and actual source execution can require additional rounds. Future rounds should record source commits and new proof when promoting readiness.

The QA runner now supports `--expect-head <40-char-SHA>`, and a mismatch fails the test run. Without this flag the runner will say `nativeAcceptanceEvidence:not-established` even if synthetic suites are green. Use the current reviewed PR head, not a stale SHA. Unverified GitHub Actions or branch checkout cannot close A1. Never enable real providers to prove a mock gate.

## Support-only retention and HTTP consent boundary (Round 32)
In connected mode, AI requests carry a strict `providerConsent:true` marker only after the explicit sharing checkbox is checked. Missing, false or string-valued consent is rejected by the localhost server with HTTP 403 before provider dispatch. This is not login/authentication or a durable consent audit; do not expose this local server to unauthenticated users. In support-only mode the service does not create or retain a practice receipt for the reported story. The offline/manual JSON import flow is unchanged.

Synthetic test commands: `node tools/simple-release-generator/support-retention.test.mjs`, `node tools/simple-release-generator/server-cancellation.test.mjs`, and `node tools/simple-release-generator/provider-consent-ui.test.mjs`.

## Cloudflare Pages test-only build

**Deployment guide:** [CLOUDFLARE_PREVIEW_RUNBOOK.md](./CLOUDFLARE_PREVIEW_RUNBOOK.md). The user connects the GitHub branch to a **separate test-only** Cloudflare Pages project; do not modify the current production ATÜNED/Attention Studio site. Cloudflare Pages cannot execute the loopback-only \`server.mjs\`: this is an **offline/manual-import UI preview**, not an AI-enabled Alpha.

Cloudflare build settings when the root directory is the MOB repository root:

- **Framework:** None.
- **Branch (dedicated test-only Pages project):** \`release/simple-generator-demo-mvp-20261208\`.
- **Build command:** \`node tools/simple-release-generator/build-cloudflare-preview.mjs\`
- **Build output directory:** \`tools/simple-release-generator/.cloudflare-preview\`
- **Environment:** no provider credentials or live-provider switch.

The builder emits only five static files, script-hash CSP headers, noindex directives and \`build-info.json\` with the deployed commit and HTML SHA-256. No server, tests, source docs or secret environment are uploaded. Each Git commit to the connected branch can update this isolated preview site after the initial Git integration. A direct upload alternative is documented in the runbook. Do **not** treat noindex as authentication.

Synthetic Node tests: \`node tools/simple-release-generator/cloudflare-preview.test.mjs\`. The build must be run on the real checkout before actual UI/screenshot acceptance can be marked done. No Cloudflare deployment has been asserted merely by adding this build script.


## Round 34 — one-click Generate UI
Product-owner requested: remove the visible Simple Release Generator kicker, descriptor line and harmonic, ONE STORY / ONE IMPRESSION label, Standalone status copy, Try a sample control, and interpretation import panel. Primary button is **Generate**. The form has mobile-first rules for 320–680 px widths, 16 px input text, safe-area inset and accessible controls. A limited feature detection class identifies iOS, iPadOS desktop-mode and Android for keyboard/safe-area refinements; layout remains capability-first.

When an authenticated provider backend is configured, a single Generate action submits `/api/generate-draft` and receives a safety-checked **unconfirmed draft** containing both analysis and 200-line practice, rather than falsely claiming the user confirmed an intermediate interpretation. Support-only responses are displayed inline and cannot generate practice. The original explicit review/repair API remains available for other authorized clients. **The static Cloudflare Pages preview has no API**, so Generate on that preview cannot produce live AI text until a protected backend is explicitly integrated and approved. No public live-provider activation, credential or billing authorization is implied by these UI changes. See `MVP_ALPHA_MILESTONE_PLAN.md`.
