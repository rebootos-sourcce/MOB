# ATÜNED Simple Release Generator — optional Marin narration gate
Date: 2026-12-09 · Scope: standalone tool, draft PR #281.

## Current implementation
`narration.mjs` is a **pure mock-only planning API**. It prepares up to ten numbered statements from one of four validated 50-statement sections. For release lines it includes the existing shared release stem. For reframes it preserves the original corresponding sentence. The chosen voice label is **Marin**.

There is **no audio**, no synthesized voice, no client-side playback, no provider request, no network, no persistence, no billable generation, no robotic fallback and no UI voice control in this branch. `consent:true` is required before even preparing a narration plan.

## Product acceptance for a later audio implementation
1. Owner separately authorizes a specific Marin voice model/service, costs, usage limits, and allowed handling of potentially sensitive story text.
2. Authentication, quotas, cancellation and retention/redaction live in an approved **server-side** provider proxy. Never put voice secrets or uploaded client stories in the public MOB repository or standalone HTML.
3. Mock provider first: identical input gives bounded per-channel audio items; reject cross-channel mixing, missing clips and out-of-order clips. No automatic playback or degraded robotic fallback. Missing provider capability disables narration with clear copy.
4. Voice director and sound reviewer listen to sample renderings: natural articulation, consistent timbre, breath spacing and no repeated synthetic effects. Obtain human signoff for sound, volume, accessibility and optional controls.
5. Test at desktop/mobile widths, background/foreground transitions, audio focus, keyboard/screen-reader controls and reduced-motion preferences. Provide a mute and stop control. Test slow/canceled requests and data disposal.
6. Provider and human listening acceptance are **unverified** until separately authorized. This optional gate must not block text-only MVP acceptance unless the owner changes scope.

## Current mocked evidence
Nine synthetic deterministic assertions cover consent, voice label, mock-only/no autoplay state, ten-line bounded generation, exact shared release stem, reframe preservation, invalid addresses, and no source transport/audio side effects. These are not listening tests.
