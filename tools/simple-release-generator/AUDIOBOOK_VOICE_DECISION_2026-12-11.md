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

1. **Marin is the default voice.** Not opt-in-first — on by default for the audiobook.
2. **Voices become user-selectable later.** Marin's licence is expected to lapse in ~1 month, so
   the voice must be swappable without touching call sites.
3. **Consent at most once, then never again.** A single remembered acknowledgement is acceptable;
   repeated consent is not.
4. **Frictionless.** Press play → it reads. No extra steps in the common path.

## The voice is ElevenLabs — already proven in Atüned

"The mirrored voice from ChatGPT used in Atüned" is an **ElevenLabs** voice, id
`BSon0EbNL3JIyrAcxA9Z`, model `eleven_multilingual_v2`. It is live today in the Atüned server
(`atuned/server/src/voice.js`, route `POST /v1/voice/synthesize`). The release generator does not
reinvent that integration; it reuses the design.

## What was built to the ruling (this commit)

`voice-service.mjs` — the release generator's voice seam, mirroring Atüned's `voice.js`:

- **A voice registry keyed by name.** The client asks for a voice by KEY (`marin`), never a
  provider voice id. `DEFAULT_VOICE = 'marin'`. Requirement 1 and 2 are the same line of code: a
  default key, and "let the user pick a voice" is adding a row to the registry and showing its
  label. A client can never name an off-list voice, so it can never bill an arbitrary voice on the
  account (the reason Atüned keeps voice ids off the client).
- **Key never in the client.** ElevenLabs is called server-side; the API key is a backend secret,
  503-by-name when unset.
- **Nothing that names the person is sent.** The outgoing body is exactly `{text, model_id,
  voice_settings}` — no account id, email or research id. Proven by test: the account is passed in
  and asserted absent from what leaves.
- **Render-once cache + daily budget.** A line rendered once is served from cache (keyed by
  provider+voice+model+style+text, no account), never paid for twice; a day's new synthesis is
  bounded per account; a failed render is refunded.

`voice-service.test.mjs` — 24 offline checks against a mock provider, mock cache and in-memory
budget. No network, no key, no generated audio. Proven to bite: a scratch copy that leaks the
account into the body, or that trusts a client-supplied voice id, both turn the suite red.

## Consent and frictionless — where they live (client, not this seam)

Requirements 3 and 4 are UI behaviour and belong in `index.html`, not in this policy module. The
agreed shape, for the integration round (recommended to the shared-file owner, GPT):

- **One remembered acknowledgement.** The first time a person starts a Marin audiobook, a single
  line states that the words of their release are sent to the voice service to be spoken, with no
  name attached, and is remembered on the device. Never shown again. This is the one honest cost of
  the ruling: a release carries the subject drawn from the person's own story, so its lines are not
  Atüned's fixed canon — a de-identified fragment of the person's pattern does leave the device.
  The owner accepted this explicitly in exchange for frictionless playback.
- **Press play → it reads.** After the one-time acknowledgement, no further gate. The existing
  `<audio id="marin-player">` element and `audiobook-player.mjs` controller are wired to fetch each
  chapter's audio from the voice backend and play, Marin by default.

## The one step this session cannot take, and why

To hear Marin in the live app, a backend holding the ElevenLabs key must be deployed and the client
pointed at it. This session is barred from live provider/voice calls, cannot hold secrets, and the
current public app is a **static Cloudflare Pages** build with no server, so it cannot call
ElevenLabs at all. The seam is built and proven offline; deploying a keyed voice backend (or adding
a `/api/voice` route to a deployed `server.mjs` and setting `ELEVENLABS_API_KEY`) is the remaining
step, and it is an owner/infra action.

Until then, browser speech (`atuned/src/38_voice.js`'s existing on-device voice — free, instant,
offline, no consent because nothing leaves the device) is the zero-backend way for press-play to
work today; it is not Marin's voice, and it is the fallback, not the default the ruling names.

## Still unverified (no acceptance inflation)

Actual Marin synthesis, human listening acceptance, real device playback, and the live backend
deploy are **not** verified by this commit and do not count toward the text MVP ledger. This commit
adds the voice policy and its offline proof only. The audiobook remains optional and non-blocking
for the text MVP, per `NARRATION_GATE.md`.
