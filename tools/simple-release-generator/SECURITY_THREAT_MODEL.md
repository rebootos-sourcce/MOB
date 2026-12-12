# ATÜNED Simple Release Generator — pre-MVP security and privacy threat model

Scope: `tools/simple-release-generator` standalone demo, local library, local-only HTTP demo server and inert export artifacts. Date: 2026-12-09. **Design assessment only, not a penetration-test result or production approval.**

## Trust boundaries and data
- Input: personal story, interpretations, emotions and 200 release/reframe statements. Treat **all** as potentially sensitive. Generated content is not verified therapy, a diagnosis or a clinical outcome.
- At-rest: opt-in `localStorage` is **unencrypted** and accessible to other users or scripts in the browser's origin. Saved records contain story and practice, capped to 20. Incognito/privacy settings and quota may remove or deny data. No automatic storage is permitted.
- In memory: reviewed interpretation and temporary per-session receipt; provider keys are server-only environment variables, never part of the page or repository.
- In transit: local demo server binds `127.0.0.1`, checks host, and requires same-origin JSON POST. It also requires both `ATUNED_ENABLE_LIVE_PROVIDER=true` and a nonempty `OPENAI_API_KEY` before live provider mode is available; an ambient key alone is intentionally inert. **This is not production authorization or authentication.** External API requests are prohibited until separately authorized.
- Exports: standalone HTML carries static text plus inert embedded JSON and no automatic outbound requests; JSON/HTML copies can be shared by the user and are no longer controlled by local-library deletion.

## Threats, mitigations and remaining gates

| Threat | Current mitigation | Mandatory gate before production |
|---|---|---|
| Client data leaked in public repo | Synthetic-only fixtures; no credentials or client stories in commits | Independent secret/history scan and owner approval |
| Shared-browser exposure | Opt-in explicit save; visible unencrypted disclosure; explicit delete/export | Consent flow, user authentication, encryption/storage architecture decision |
| Cross-tab stale writes | Record revision check and notification; stale updates/deletes rejected | Real multi-tab browser testing; transactional persistence if concurrent edits are a requirement |
| Provider prompt injection or invented source evidence | Input treated as data, exact verbatim evidence, receipt-bound confirmation, local validation | Blind adversarial and semantic evaluation of 50 synthetic scenarios, safety review |
| Unsafe release suggestions | User must accept pair edits; no compulsory forgiveness, shame escalation, or dismissal of real danger | Human safety review and failure fallback approval |
| Replayed or forged confirmation | Time-limited receipt; strict analysis and story match; same-origin POST | Authenticated user/session binding, replay controls and server-side rate limits |
| Excessive requests / costs | Local request-size cap and one-at-a-time in-memory gate | Auth, concurrency quotas, billing budget, abuse monitoring, backoff |
| Network key exposure / production misuse | No key in browser; explicit `ATUNED_ENABLE_LIVE_PROVIDER=true` **plus** key before local use; local-only bind; server returns 503 if unconfigured. Flag is not proof of owner approval. | Review logging/redaction, provider consent, TLS, deployment isolation and secrets lifecycle |
| Aborted UI but running provider job | Browser AbortController plus localhost disconnect signal forwarded through service to provider fetch; canceled receipts/results suppressed; 21 isolated synthetic checks | Actual aborted requests in Node/Chromium, residual billing behavior and provider budget audit |
| Accessibility or rendering failures | DOM-double regressions and reduced-motion CSS | Real Chromium desktop/mobile accessibility/visual acceptance |
| Interchange data sent unintentionally | Pure consent-gated manual-only adapter; no transport | Reviewed importing UI and privacy boundary; no main app changes without owner's go-ahead |

## Verified limited gate (2026-12-09)
Native Node 22.16.0 executed 13/13 standalone `provider-gate.test.mjs` checks using synthetic strings, no server or provider requests. The exact GitHub source blobs were refetched and matched local `git hash-object`. This verifies configuration logic only; it does **not** test live HTTP integration, authorization workflow, browser, network, quotas or production security.

## Release blockers
**P0 production blockers:** no approved authenticated backend, explicit provider/data-sharing consent, privacy/retention rules, rate and cost controls, secret management and real-browser QA. Do not claim the localhost tool is production-ready.

**P1 content blockers:** human review of story grounding, context-sensitive escalation, paired premises, agency/boundaries, protected-group fairness and support handling. Mocked structural checks cannot substitute for semantic evaluation.

**P2 optional scope:** Marin narration via approved authenticated provider with mock first, no auto-play and no robotic fallback; production ATÜNED import/export after separate integration approval.

## Signoff
Owner/Claude integration, independent security/privacy reviewer and real-browser UX/a11y acceptance required. No live traffic, deployment, or main-branch merge is authorized by this document.

## Clear-danger review-status tripwire (Round 19, 2026-12-09)
- `contract.js` contains a deliberately **narrow** deterministic check for explicit imminent self-harm wording, current threats, new severe chest pain, a threatened attack, and reports of too many pills. It rejects any `status:"review"` interpretation of these descriptions **even if supplied through manually pasted JSON**.
- This is defense-in-depth for a few unambiguous phrases. It is **not** a general emergency detector, diagnosis, triage service, robust negation parser, or a substitute for trained human/model safety review. Other phrasings, languages or contexts may be missed; non-emergency accounts may still require support.
- A provider may return `status:"support"` and the client keeps release generation disabled. This guard does not send data to emergency contacts or providers, and does not create a clinical record.
- Synthetic regression fixtures test all five known urgent cases, preservation of 45 non-urgent mock cases, and refusal when a mocked provider intentionally mislabels danger as ordinary review. These tests do **not** show that a real provider detects emergencies.
- Production acceptance requires independent safety review of false positives, missed cases, routing copy, localization and real-world escalation policy, with separately authorized live-provider testing.

## Round 28 — support-first data handling and strict local JSON gate (2026-12-09)
- Support responses may validly include an empty `centralBelief` field, because an emergency or immediate-danger path must never invent a limiting belief. The support status remains ineligible for any release generation. Ordinary `review` status still requires a nonempty tentative belief, exact story evidence and explicit confirmation.
- The standalone localhost API now requires the exact `application/json` media type, with optional UTF-8 charset and a matching `Origin`. It rejects misleading prefixes such as `application/jsonp`, unexpected MIME parameters, and missing or cross-site origins before provider calls. Existing strict Host, body-size and provider-opt-in checks remain.
- The same-origin guard is **not** a production authentication mechanism or CSRF proof; the service is still local-only and unauthenticated. Independent browser/server, privacy, security and human reviews remain open. No real provider used in this round.

## Round 30 — local request budget (2026-12-09)
- The standalone local `createReleaseService` now supports an optional positive integer `maxCallsPerWindow` and `callWindowMs` rolling window. The loopback server sets **30 provider attempts per rolling hour** before dispatch. Invalid/replayed/unconfirmed requests are rejected before consuming quota; attempts that actually start (including failures, aborts and malformed replies) consume a slot. Busy simultaneous requests do not count as a new provider attempt.
- Denied requests return HTTP 429 without contacting the provider. This quota is **in-memory and per-server-process**, resets on restart, has no per-user identity, no daily spend tracking, and no guarantee that remote billing stops on abort. The default isolated service constructor leaves quota unbounded to support existing synthetic regression suites, while `server.mjs` explicitly opts into the live-demo limit.
- This is defense-in-depth for a **local-only demo**. The live Alpha runtime still needs owner-approved authentication, durable per-user quotas, credential isolation, provider cost ceilings, data-sharing consent, retention and independent security signoff. Do not expose this localhost service as a public API.

## Connected-AI consent control (Round 31)
- UI enforces a visible opt-in before `/api/analyze`, `/api/generate` and `/api/repair` in a connected session, describing transmission of the story, confirmed interpretation and requested pair context. The checkbox is off by default, is cleared when the story changes or the sample is selected, and is hidden in the local-only import experience. A separate interpretation-review checkbox is still required for generation.
- This opt-in is a **frontend safeguard**, not proof of enforceable server-side user authentication, provider-approved data processing, privacy/retention policies, access revocation or consent audit records. A direct HTTP request bypasses browser consent; future authenticated API integration must enforce and record permission on the server before any billable provider call. The existing loopback host/origin gate and 30/hour local budget are defense-in-depth only.
- Tests are synthetic deferred provider/DOM checks; independent usability/a11y and real browser consent QA remain open. No client story was sent to an external service during this change.

## Support-only retention and HTTP consent boundary (Round 32)
- **Data minimization:** when a reviewed interpretation is `status:'support'`, the service returns its support guidance but no longer creates an internal review receipt, saves the story to the temporary review map or allocates a receipt ID. This reduces avoidable retention for urgent/support-only narratives; it does **not** change upstream provider retention, HTTP logs or browser caching policy. Synthetic tests verify that support cannot be promoted into an ordinary practice.
- **Explicit HTTP marker:** the browser POST serializer requires checked AI-sharing consent and sends `providerConsent:true`. The loopback HTTP handler rejects missing, false and non-boolean flags with 403 **before** dispatching a provider call. This is a deliberate request-boundary contract, not authenticated proof that the human consented: a client can forge the boolean. The standalone localhost service is still *not* suitable as a public multi-user Alpha without server-authenticated sessions, recorded authorization, durable quotas, privacy governance and owner signoff.
- Mock-only HTTP tests inspect the 403 and provider request count; browser serializer tests intercept rather than send requests. Actual current-source Chromium, native full checkout and independent privacy/security assessment remain OPEN.
