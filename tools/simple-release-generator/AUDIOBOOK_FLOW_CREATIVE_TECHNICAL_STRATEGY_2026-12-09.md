# AUDIOBOOK FLOW — Creative and technical strategy (proposal, not implementation)
Date: 2026-12-09
Scope: PR #281 branch only. No live voice/provider authorization. This document proposes a future optional experience and does not change the 14-gap acceptance ledger.

## Product intent
A single story input via text or opt-in voice transcription; deterministic offline release engine retains exact subject and source canon; user chooses Read, Listen, or Both. Marin narration is an optional, explicitly consented audio layer. Do not synthesize until canonical release output is stable. Never claim therapeutic efficacy.

## Creative direction
Newspaper editorial reading layout, restrained plum/paper/lilac, no intrusive controls. Listening player offers play/pause, chapter previous/next, scrub, speed, voice volume, soundscape volume/mute, and resume position only with opt-in. Default voice-only; no mandatory music. No tracker, JSON, copy, edit, save-device UI, or popup reintroduced into existing generator.

## Dramaturgy
1. Story recognition: factual, user-grounded narration; no unsupported body/biography.
2. Exact subject and prompt.
3. Six-phase release arc: low activation, rising, peak, root approach, descending, integration. Map onto 50L+50R without adding lines or padding. The root line 50 in each channel is preserved.
4. Matched 50L+50R reframes with exact indexed repair; never invent a coherent opposite.
5. Closing silence/optional replay. Silence lengths are configurable; no forced emotional intensity.

## Audio direction
Marin: grounded, warm, non-performative. No exaggerated distress or coercive prosody. Narration script is immutable and hash-linked to the exact approved generated release; SSML is a separate rendering layer. Mix priorities: voice > quiet > ambience. Soundscape optional and independent; no repetitive chimes. Support silent mode and reduce-motion/low-stimulation preferences. Loudness, peak, masking and hearing-safety measured during QA, not assumed. No health-frequency claims.

## Architecture and privacy
Input -> opt-in speech-to-text OR typed text -> existing offline source rules / semantic extraction -> validated structured release -> stable chapter manifest (line ids, bilateral channels, phase, root, paired reframe) -> optional voice rendering -> synchronized text/audio player. Existing app graph/intelligence integrations must be verified, not assumed. MVP can operate without a graph: graph links are optional typed references and must not infer body symptoms or biographies. Voice model requires explicit consent, cost approval, licensed Marin voice and provider/privacy review. Offline-first requirement conflicts with remote TTS/STT: retain fully offline text, and make voice optional with either licensed local assets/on-device capability or separately approved online generation. No real provider calls without owner approval.

## Implementation sequence and gates
P0: finish 14-gap release semantics and 50 independently reviewed outputs; verify current branch, do not modify canon.
P1: build deterministic chapter-manifest compiler and offline read-along text player; tests for 200 indexed lines, root lines, phase progression, chapter navigation, accessibility, mobile layouts and no network.
P2: add prerecorded mock audio assets / local synthesized test voice only; scrub/pause/seek, resume, sync, interruptions and silent mode; packaged Chromium iOS/Android emulation; real devices pending.
P3: Marin voice license/consent/cost/privacy review, isolated optional adapter, cache invalidation on text edits, safe fallbacks; owner authorizes any provider use.
P4: natural sound library, Foley mix, measured listening review, optional ambience, downloadable/offline playback only with user consent and rights.
P5: evaluate graph integration across the app with source-of-truth data lineage, provenance, access control, retention/deletion and safety; no graph claims before code audit.

## Acceptance
Exact narrated words match rendered canonical text; 200 lines map correctly; no ungrounded content; seek and chapter skip reliable; accessible keyboard/screen reader; responsive 320px+; offline text works with all external network blocked; optional voice failure never blocks text; privacy consent and deletion verified; sound listening panel and owner signoff. No autonomous merge or deploy.

## Value hypothesis
Potential willingness to pay for trusted personalization, repeat use and quality narration. Test with a priced pilot (e.g. $5–10/month or annual equivalent) and track activation, completion, 7/30-day retention, conversion, churn and audio cost/minute. No assertion of proven demand or medical benefit.
