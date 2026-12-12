# ATÜNED Simple Release Generator — optional Marin narration gate
Date: 2026-12-09 · Scope: standalone tool, draft PR #281.

## Current implementation
`narration.mjs` is a **pure mock-only planning API**. It prepares up to ten numbered statements from one of four validated 50-statement sections. For release lines it includes the existing shared release stem. For reframes it preserves the original corresponding sentence. The chosen voice label is **Marin**.

There is **no audio**, no synthesized voice, no client-side playback, no provider request, no network, no persistence, no billable generation, no robotic fallback and no live voice playback or service in this branch. The standalone UI now has a collapsed, optional consent-based **local script preview and copy** flow, which never produces audio or sends data. `consent:true` is required before even preparing a narration plan.

## Product acceptance for a later audio implementation
1. Owner separately authorizes a specific Marin voice model/service, costs, usage limits, and allowed handling of potentially sensitive story text.
2. Authentication, quotas, cancellation and retention/redaction live in an approved **server-side** provider proxy. Never put voice secrets or uploaded client stories in the public MOB repository or standalone HTML.
3. Mock provider first: identical input gives bounded per-channel audio items; reject cross-channel mixing, missing clips and out-of-order clips. No automatic playback or degraded robotic fallback. Missing provider capability disables narration with clear copy.
4. Voice director and sound reviewer listen to sample renderings: natural articulation, consistent timbre, breath spacing and no repeated synthetic effects. Obtain human signoff for sound, volume, accessibility and optional controls.
5. Test at desktop/mobile widths, background/foreground transitions, audio focus, keyboard/screen-reader controls and reduced-motion preferences. Provide a mute and stop control. Test slow/canceled requests and data disposal.
6. Provider and human listening acceptance are **unverified** until separately authorized. This optional gate must not block text-only MVP acceptance unless the owner changes scope.

## Current mocked evidence
Nine synthetic deterministic assertions cover consent, voice label, mock-only/no autoplay state, ten-line bounded generation, exact shared release stem, reframe preservation, invalid addresses, and no source transport/audio side effects. These are not listening tests.

## Optional preview interface — implementation round (2026-12-09)
- `index.html` offers a collapsed, keyboard-focusable Marin preview in the result stage only. Nothing interrupts Discover → Recognize → Release → Reframe → Embody, and the four sections and portable HTML/JSON remain unchanged.
- Checkbox consent unlocks preparation of one channel and 1–10 statements, with correct release stem, reframe text and narrative phase addresses. The view and copy control are disabled until a script is prepared. Selection changes revoke the old preview; reset, new story, library reload and pair editing clear consent and script. No automatic clipboard, audio, network or localStorage action.
- Script preview is **not voice playback**. It will remain optional and unavailable for actual Marin sound until separate owner/provider authorization and a human listening/UX acceptance run. Do not equate mock checks with listening quality.
- UI commits: `49c30cda19d90109832c678808f9433424f9d26a`, `d24a9d5dc023ee26745c352e4d7fc9b9f785a79c`. Focused test commits: `d5e9ad87bcf0d08cdaae7e103a64d4ec8768890a`, `4a30173476c2996ad50509af5891c7fcd23f082c`.
- 22/22 isolated JavaScript DOM-double checks executed against the fetched latest HTML and focused test script. No native Node full-suite, actual current-app Chromium, audio, mobile, accessibility tree or provider verification claimed.

## Owner expansion — subject-led audiobook
Parallel MVP workstream; text remains independently usable. Full local manifest implemented in 2523f569fdbec11c3dde89defdcac2670acad4c4; not yet tested or wired to UI.
- Product/UX: exact reviewed release subject above player, four chapters, six-phase navigation, pause/resume/seek, speed, voice and optional ambience volume; no autoplay or visible tracker in text view.
- Engineering: preserve artifact-specific stem and all 200 indexed lines, invalidate audio on revision, handle interruption and cancellation, no silent fallback; test consent, ordering, legacy stem and subject fidelity.
- Sound: Marin identity verification, pronunciation, natural pauses, phase-sensitive pacing without forced emotional escalation; optional natural spatial ambience, speech intelligibility and loudness review.
- Intelligence: consume existing reviewed artifact and phase addresses; no second interpretation or unsupported biography. Do not narrate raw story by default.
- Privacy: explicit consent before remote synthesis, approved server-side transport, quotas, retention and deletion; offline playback only for explicitly available audio. No provider calls authorized in current branch.
- QA: native manifest tests, packaged offline browser player tests with synthetic audio, physical iOS/Android interruption and accessibility, real Marin listening and owner approval separate. No independent human review claimed.

## Owner voice ruling + provider seam (2026-12-11)
Owner ruled Marin is the **default** audiobook voice, voices become user-selectable later (Marin's
licence lapses ~1 month out), consent is **at most once** then never again, and playback is
frictionless press-to-play. Recorded in full in `AUDIOBOOK_VOICE_DECISION_2026-12-11.md`.
Marin is an **OpenAI** text-to-speech voice (model `gpt-4o-mini-tts`, voice `marin`, endpoint
`/v1/audio/speech`, auth `OPENAI_API_KEY`) — the same provider and key the release generator already
uses for text (`server.mjs` → `/v1/responses`), not ElevenLabs. The seam borrows the Atüned voice
route's safeguard discipline, not its vendor.
- `voice-service.mjs` adds the provider seam: a name-keyed voice registry with `marin` default (the
  client names a key, never a provider voice name), key server-side only (503 by name when
  `OPENAI_API_KEY` unset), nothing that names the person in the outgoing body (`{model, voice, input,
  response_format, instructions}` only), render-once cache (keyed incl. style+format, no account)
  and a per-account daily budget with refund on failure.
- `voice-service.test.mjs`: 28 offline checks against a mock OpenAI endpoint/cache/budget — default
  voice + provider/model, off-list-voice fallback, de-identified body, verbatim input, direction
  string, validation order (400/413/503), cache reuse, budget 429, refund. No network, no key, no
  generated audio. Proven to bite (leak account id → red; trust client voice → red) in a scratch copy.
- **Still unverified, unchanged:** actual Marin synthesis, human listening acceptance, device
  playback, and the live keyed-backend deploy. The seam is offline-proven only; it does not count
  toward the text MVP ledger and does not block it. A static Cloudflare Pages build has no server
  and cannot call the provider; a `POST /api/voice` route on a deployed `server.mjs` with
  `OPENAI_API_KEY` (with audio/speech scope) set, or a small deployed voice backend, is the
  remaining owner/infra step, and the `gpt-4o-mini-tts`/`marin` config must be validated against the
  OpenAI speech docs before the first billable call.
