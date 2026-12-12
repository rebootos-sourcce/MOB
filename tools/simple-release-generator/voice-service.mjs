// ATÜNED Release Generator — the voice seam a release script is rendered in.
//
// PROVIDER: OpenAI. Marin is an OpenAI text-to-speech voice (model gpt-4o-mini-tts, voice "marin",
// endpoint /v1/audio/speech), NOT ElevenLabs. The release generator already calls OpenAI for text
// (server.mjs → /v1/responses, authed by OPENAI_API_KEY), so this reuses the same provider and the
// same key; it does not add a second vendor. The SAFEGUARD design is borrowed from the Atüned
// server's voice route (atuned/server/src/voice.js): key server-side only, nothing that names the
// person in the request, render-once cache, a per-account daily budget. The voice differs; the
// discipline is the same.
//
// OWNER RULING 2026-12-11 (Lance, condensed): Marin is the default voice; voices become
// user-selectable later (Marin may be swapped within ~1 month); consent is a single remembered
// acknowledgement, never repeated; frictionless press-to-play. This file carries the voice policy,
// not the UI — the one-time consent and press-to-play live in the client (AUDIOBOOK_VOICE_DECISION).
//
// BOUNDARY. This is a seam, not a live integration. The provider is reached ONLY through an
// injected fetcher (env.FETCH), so the offline gate and tests never touch the network, and nothing
// here renders or plays until a keyed backend is deployed and wired. The specific model/voice must
// be validated against the OpenAI speech docs before the first authorized, billable call.

const fetcher = (env) => env.FETCH || fetch;
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const nowMs = (env) => (typeof env.NOW === 'function' ? env.NOW() : Date.now());

// THE VOICE REGISTRY IS THIS SERVER'S WORDS, NOT THE PROVIDER'S. The client names a key here and
// never a provider voice name, so "let the user pick a voice" is adding a row and showing its
// label, and a client can never ask for an off-list voice. Marin is the default and the only
// voice approved today; she is expected to be swapped within ~1 month, which is exactly why she is
// a registry row with a default and not a value hard-coded into the call.
export const VOICE_REGISTRY = {
  marin: { id: 'marin', model: 'gpt-4o-mini-tts', provider: 'openai', label: 'Marin' },
};
export const DEFAULT_VOICE = 'marin';

// THE DIRECTION IS THIS SERVER'S WORDS TOO. gpt-4o-mini-tts is steered by an `instructions` string,
// so the owner's voice direction lives here, per line kind: the list (release/reframe statements,
// spoken steadily so a line that repeats fourteen times does not drift) and the frame (the subject,
// the opening, the close — warmer and more spacious). No theatrical or exaggerated delivery; every
// word of the approved release and reframe is preserved verbatim by the caller, not reworded here.
export const VOICE_STYLE = {
  list:  { instructions: 'Calm, grounded and natural. Deliberate pronunciation, spacious pacing. Speak each statement steadily and with the same tone across repetitions; no theatrical or exaggerated delivery; gradual, never forced, emotional progression.' },
  frame: { instructions: 'Calm, grounded and warm without being sentimental. Slightly slower and more spacious than the release lines; gentle, welcoming and unhurried; no theatrical delivery.' },
};

// Playback goes to the browser as MP3; WAV is the production master. The provider also offers opus,
// aac, flac and pcm. Default mp3; an unknown format is refused rather than passed through.
export const AUDIO_FORMATS = ['mp3', 'wav', 'opus', 'aac', 'flac', 'pcm'];
export const DEFAULT_FORMAT = 'mp3';

// The longest line the audiobook speaks is a head statement plus the six-channel stem and the
// pattern, well under three hundred characters. A cap well above that refuses a pasted essay
// without refusing a real line, and bounds what one request can cost.
export const VOICE_MAX_CHARS = 600;
// Characters of NEW synthesis one account may spend in a UTC day. A cached line costs nothing and
// is not counted. Without it a stranger could spend the key as freely as if it were in the client.
const DAILY_DEFAULT = 20000;
const dayOf = (ms) => Math.floor(ms / 86400000);

function fail(message, status) { return Object.assign(new Error(message), { status }); }

// Resolve a requested voice key to its registry entry. Unknown or missing → the default. The
// client's choice is a key into a table this server owns, never a value it can invent.
export function resolveVoice(key) {
  return VOICE_REGISTRY[key] || VOICE_REGISTRY[DEFAULT_VOICE];
}
// The voices the client may show, label-only. No provider voice names leave this module.
export function voiceChoices() {
  return Object.entries(VOICE_REGISTRY).map(([key, v]) => ({ key, label: v.label, default: key === DEFAULT_VOICE }));
}

// THE CACHE KEY carries everything that changes the sound and nothing that names the person:
// provider, voice, model, style, format and the exact text. The same line in the same voice is the
// same audio for everyone, so rendering it twice pays twice; and because the key carries no
// account, one person's cached line is never tied to them.
export async function cacheKey(voice, style, format, text) {
  const sig = [voice.provider, voice.id, voice.model, style, format, text].join('|');
  return 'https://voice-cache.atuned.invalid/v1/' + hex(await crypto.subtle.digest('SHA-256', enc.encode(sig)));
}

// CHARGED BEFORE THE CALL. The budget store is injected (env.BUDGET) so this runs anywhere — a D1
// UPSERT in a deployed Worker, an in-memory map in a test. add(accountId, day, n, cap) must be
// atomic and return true only when the new daily total stays within cap, so two requests arriving
// together cannot both overspend.
async function charge(env, accountId, n) {
  const cap = Math.max(VOICE_MAX_CHARS, parseInt(env.VOICE_DAILY_CHARS || '', 10) || DAILY_DEFAULT);
  if (!env.BUDGET) return true; // no budget store wired (e.g. a single-user local backend): uncapped by design
  return !!(await env.BUDGET.add(accountId, dayOf(nowMs(env)), n, cap));
}
// A call that never produced audio is handed back, so a person is not billed for the provider
// being down.
async function refund(env, accountId, n) {
  if (env.BUDGET && env.BUDGET.subtract) await env.BUDGET.subtract(accountId, dayOf(nowMs(env)), n);
}

// One line of audio. Returns {audio: ArrayBuffer, voice: <key>, format, cached: <bool>} or throws an
// Error carrying the HTTP status the route should answer with. Validation order matches the Atüned
// route: what was asked for is checked before whether the server can answer it, so a malformed
// request is told so even on a server with no key.
//
// account identifies the budget bucket only. It is NEVER sent to the provider.
export async function synthesize(env, account, body) {
  const style = String((body && body.style) || 'list');
  if (!VOICE_STYLE[style]) throw fail('that is not a voice style this server has', 400);
  const format = String((body && body.format) || DEFAULT_FORMAT);
  if (!AUDIO_FORMATS.includes(format)) throw fail('that is not an audio format this server offers', 400);
  const text = typeof (body && body.text) === 'string' ? body.text.trim() : '';
  if (!text) throw fail('there is no text to say', 400);
  if (text.length > VOICE_MAX_CHARS) throw fail('a line can be at most ' + VOICE_MAX_CHARS + ' characters', 413);

  const voiceKey = VOICE_REGISTRY[body && body.voice] ? body.voice : DEFAULT_VOICE;
  const voice = VOICE_REGISTRY[voiceKey];
  if (!env.OPENAI_API_KEY) throw fail('the voice is not connected on this server yet: OPENAI_API_KEY is not set', 503);

  const cache = env.VOICE_CACHE || null;
  const key = cache ? await cacheKey(voice, style, format, text) : null;
  if (cache) {
    const hit = await cache.match(key);
    if (hit) return { audio: await hit.arrayBuffer(), voice: voiceKey, format, cached: true };
  }
  const accountId = (account && account.id) || 'anonymous';
  if (!(await charge(env, accountId, text.length))) throw fail("the voice has reached today's limit for this account", 429);

  // NOTHING THAT NAMES THE PERSON GOES TO THE PROVIDER. The text, the voice, the model, the format
  // and the direction — and no account id, email or research id — so what OpenAI holds is a line of
  // a release and not who asked for it. This is the whole of the privacy promise the owner
  // approved: the words of a release do leave the device to be spoken, de-identified, through this
  // server, never directly from the browser and never with the person's identity attached.
  let res;
  try {
    res = await fetcher(env)('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + env.OPENAI_API_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({
        model: env.OPENAI_TTS_MODEL || voice.model,
        voice: voice.id,
        input: text,
        response_format: format,
        instructions: VOICE_STYLE[style].instructions,
      }),
    });
  } catch (e) { await refund(env, accountId, text.length); throw fail('the voice provider could not be reached', 502); }
  if (!res.ok) {
    await refund(env, accountId, text.length);
    const data = await res.json().catch(() => null);
    const said = data && data.error && (data.error.message || (typeof data.error === 'string' && data.error));
    throw fail(said || 'the voice provider refused that line', 502);
  }
  const audio = await res.arrayBuffer();
  const mime = { mp3: 'audio/mpeg', wav: 'audio/wav', opus: 'audio/opus', aac: 'audio/aac', flac: 'audio/flac', pcm: 'audio/pcm' }[format];
  if (cache) await cache.put(key, new Response(audio.slice(0), { headers: { 'content-type': mime, 'cache-control': 'public, max-age=31536000' } }));
  return { audio, voice: voiceKey, format, cached: false };
}
