# Audiobook voice — owner decision and the seam built to it (2026-12-11)

This records a ruling the owner made directly, and the engineering built to it the same day. It
governs the audiobook voice above the strategy in `AUDIOBOOK_FLOW_CREATIVE_TECHNICAL_STRATEGY_2026-12-09.md`
and the acceptance gate in `NARRATION_GATE.md` where they differ.

## The ruling (Lance, 2026-12-11, his own words, condensed)

> "I want Marin to be a default. We'll switch her out later on… Marin's is going to be going away
> in about a month… ultimately I want the user to be able to select different voices… If I have to
> do consent once, great. If I have to do consent multiple times, I don't want that… what I prefer
> is just Marin to be on, and when I press a button, it's just going. I want easy, smooth,
> frictionless."

Read as four binding requirements:

1. **Marin is the default voice.** On by default for the audiobook, not opt-in-first.
2. **Voices become user-selectable later.** Marin may be swapped within ~1 month, so the voice must
   be changeable without touching call sites.
3. **Consent at most once, then never again.** A single remembered acknowledgement is acceptable;
   repeated consent is not.
4. **Frictionless.** Press play → it reads. No extra steps in the common path.

## The voice is OpenAI's Marin (not ElevenLabs)

Marin is an **OpenAI** text-to-speech voice, confirmed by the owner 2026-12-11:

- Provider: **OpenAI**
- Model: **`gpt-4o-mini-tts`**
- Voice: **`marin`**
- Endpoint: **`https://api.openai.com/v1/audio/speech`**
- Auth: **`OPENAI_API_KEY`** (the same key the release generator already uses for text generation in
  `server.mjs` → `/v1/responses`; no second vendor is introduced)
- Playback format MP3; WAV as the production master. Direction: calm, grounded, natural, warm
  without sentimentality, deliberate pronunciation, spacious pacing, gradual (never forced)
  progression, no theatrical delivery — carried as the gpt-4o-mini-tts `instructions` string.

The ElevenLabs route in the Atüned server (`atuned/server/src/voice.js`) is a *different* voice
system; this seam borrows its **safeguard discipline** (key server-side only, nothing that names
the person sent, render-once cache, per-account daily budget), not its vendor.

## What was built to the ruling (this commit)

`voice-service.mjs` — the release generator's voice seam:

- **A voice registry keyed by name.** The client asks for a voice by KEY (`marin`), never a
  provider voice name. `DEFAULT_VOICE = 'marin'`. Requirements 1 and 2 are the same line of code: a
  default key, and "let the user pick a voice" is adding a row to the registry and showing its
  label. A client can never name an off-list voice, so it can never bill one.
- **Key never in the client.** OpenAI is called server-side; `OPENAI_API_KEY` is a backend secret,
  503-by-name when unset.
- **Nothing that names the person is sent.** The outgoing body is exactly `{model, voice, input,
  response_format, instructions}` — no account id, email or research id. Proven by test: the account
  is passed in and asserted absent from what leaves.
- **Render-once cache + daily budget.** A line rendered once is served from cache (keyed by
  provider+voice+model+style+format+text, no account), never paid for twice; a day's new synthesis
  is bounded per account; a failed render is refunded.

`voice-service.test.mjs` — 28 offline checks against a mock OpenAI endpoint, mock cache and
in-memory budget. No network, no key, no generated audio. Proven to bite: a scratch copy that leaks
the account into the body, or that trusts a client-supplied voice, both turn the suite red.

## Consent and frictionless — where they live (client, not this seam)

Requirements 3 and 4 are UI behaviour and belong in `index.html`, not in this policy module. The
agreed shape, recommended to the shared-file owner (GPT) for the integration round:

- **One remembered acknowledgement.** The first time a person starts a Marin audiobook, a single
  line states that the words of their release are sent, de-identified, to the voice service to be
  spoken, and that the narration is AI-generated; it is remembered on the device and never shown
  again. This is the one honest cost of the ruling: a release carries the subject drawn from the
  person's own story, so a de-identified fragment of their pattern does leave the device. The owner
  accepted this explicitly in exchange for frictionless playback.
- **Press play → it reads.** After the one-time acknowledgement, no further gate. The existing
  `<audio id="marin-player">` element and `audiobook-player.mjs` controller are wired to fetch each
  chapter's audio from the voice backend and play, Marin by default.

## The one step this session cannot take, and why

To hear Marin in the live app, a backend holding `OPENAI_API_KEY` must be deployed and the client
pointed at it. This session is barred from live provider/voice calls, cannot hold secrets, and the
current public app is a **static Cloudflare Pages** build with no server, so it cannot call OpenAI
at all. The seam is built and proven offline; the remaining step is owner/infra:

- add a `POST /api/voice` route to a deployed `server.mjs` that calls `synthesize()` behind the
  existing same-origin guard, with `OPENAI_API_KEY` set (the key needs OpenAI **audio/speech**
  access; the same project/key used for text works if it has that scope), or deploy a small voice
  backend; and
- validate the `gpt-4o-mini-tts` / `marin` configuration against the OpenAI speech docs before the
  first authorized, billable call.

**No robotic / browser-speech fallback.** Owner ruled 2026-12-11: "No robotic voices. This is an
entertainment product. High quality." The on-device browser voice is therefore NOT used as a
stand-in or fallback — press-play stays tied to real Marin. Until the keyed backend is deployed, the
Marin audiobook is simply unavailable (the text read-along and copy-script path stay fully
functional); the play control is not wired to any lesser voice. This supersedes the browser-speech
fallback suggested in the R55/R56 integration handoff.

## Still unverified (no acceptance inflation)

Actual Marin synthesis, human listening acceptance, real device playback, and the live backend
deploy are **not** verified by this commit and do not count toward the text MVP ledger. This commit
adds the voice policy and its offline proof only. The audiobook remains optional and non-blocking
for the text MVP, per `NARRATION_GATE.md`.
