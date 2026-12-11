// ATÜNED Release Generator — the voice seam a release script is rendered in.
//
// MIRRORS atuned/server/src/voice.js, the ElevenLabs route already live in the Atüned server.
// That file is the proven design; this is the release generator's own copy of it, so the same
// safeguards (key never in the client, nothing that names the person sent to the provider,
// render-once cache, a daily budget) cover the audiobook without being reinvented.
//
// OWNER RULING 2026-12-11 (Lance, his own words condensed): "I want Marin to be a default …
// ultimately I want the user to be able to select different voices … If I have to do consent
// once, great. If I have to do consent multiple times, I don't want that … Marin to be on, and
// when I press a button, it's just going … frictionless." So: Marin is the default voice, the
// client picks a voice by KEY (never a provider voice id), and consent is a single remembered
// acknowledgement — this file carries the voice policy, not the UI; the one-time-consent and
// press-to-play behaviour live in the client and are recorded in AUDIOBOOK_VOICE_DECISION.
//
// BOUNDARY. This is a seam, not a live integration. The provider is reached ONLY through an
// injected fetcher (env.FETCH), so the offline gate and the tests never touch the network, and
// nothing here renders or plays until a keyed backend is deployed and wired. Marin's licence is
// expected to lapse within about a month (owner), which is exactly why the voice is a registry
// key with a default and not a value hard-coded into a call: swapping her out is one table edit.

const fetcher = (env) => env.FETCH || fetch;
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const nowMs = (env) => (typeof env.NOW === 'function' ? env.NOW() : Date.now());

// THE VOICE REGISTRY IS THIS SERVER'S WORDS, NOT THE PROVIDER'S. The client names a key here and
// never a provider voice id, the same reason Atüned's voice.js keeps voice ids off the client and
// stripe.js keeps price ids off it: a client that could pass its own voice id could ask for any
// voice in the library on this account's bill. "Let the user pick a voice" is, end to end, adding
// a row to this table and showing its label; the default is the only licensed voice today.
export const VOICE_REGISTRY = {
  marin: { id: 'BSon0EbNL3JIyrAcxA9Z', model: 'eleven_multilingual_v2', label: 'Marin', provider: 'elevenlabs' },
};
export const DEFAULT_VOICE = 'marin';

// THE STYLES ARE THIS SERVER'S WORDS TOO. The client says which kind of line it is asking for —
// a release/reframe statement from the list, or the frame around it (the prompt, the opening,
// the close) — and this turns that into provider settings. The list is held steadier than the
// frame on purpose: a release repeats one statement many times, and a line that comes back
// sounding different on its fourteenth pass reads as a different line.
export const VOICE_STYLE = {
  list:  { stability: 0.75, similarity_boost: 0.75, style: 0, use_speaker_boost: true, speed: 0.92 },
  frame: { stability: 0.60, similarity_boost: 0.75, style: 0, use_speaker_boost: true, speed: 0.86 },
};

// The longest line the audiobook speaks is a head statement plus the six-channel stem and the
// pattern, well under three hundred characters. A cap well above that refuses a pasted essay
// without ever refusing a real line, and bounds what one request can cost.
export const VOICE_MAX_CHARS = 600;
// Characters of NEW synthesis one account may spend in a UTC day. A cached line costs nothing and
// is not counted. Without this the route is the "key in the file" problem one step removed: a
// stranger could spend the key as freely as if it were in the client. From env so the owner can
// move it without a code deploy.
const DAILY_DEFAULT = 20000;
const dayOf = (ms) => Math.floor(ms / 86400000);

function fail(message, status) { return Object.assign(new Error(message), { status }); }

// Resolve a requested voice key to its registry entry. Unknown or missing → the default. The
// client's choice is a key into a table this server owns, never a value it can invent, so there is
// no input here that could point the bill at an off-list voice.
export function resolveVoice(key) {
  return VOICE_REGISTRY[key] || VOICE_REGISTRY[DEFAULT_VOICE];
}
// The voices the client is allowed to show, label-only. No provider ids leave this module.
export function voiceChoices() {
  return Object.entries(VOICE_REGISTRY).map(([key, v]) => ({ key, label: v.label, default: key === DEFAULT_VOICE }));
}

// THE CACHE KEY carries everything that changes the sound and nothing that names the person:
// provider, voice id, model, style and the exact text. The same line in the same voice is the
// same audio for everyone who ever hears it, so rendering it twice is paying twice; and because
// the key carries no account, one person's cached line is never tied to them.
export async function cacheKey(voice, style, text) {
  const sig = [voice.provider, voice.id, voice.model, style, text].join('|');
  return 'https://voice-cache.atuned.invalid/v1/' + hex(await crypto.subtle.digest('SHA-256', enc.encode(sig)));
}

// CHARGED BEFORE THE CALL. The budget store is injected (env.BUDGET) so this runs anywhere — a D1
// UPSERT in the deployed Worker, an in-memory map in a test. add(accountId, day, n, cap) must be
// atomic and return true only when the new daily total stays within cap, exactly like Atüned's
// single-statement UPSERT … RETURNING, so two requests that arrive together cannot both overspend.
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

// One line of audio. Returns {audio: ArrayBuffer, voice: <key>, cached: <bool>} or throws an Error
// carrying the HTTP status the route should answer with. The order is the order the Atüned route
// checks in: what was asked for is validated before whether the server can answer it, so a
// malformed request is told it is malformed even on a server with no key.
//
// account identifies the budget bucket only. It is NEVER sent to the provider.
export async function synthesize(env, account, body) {
  const style = String((body && body.style) || 'list');
  if (!VOICE_STYLE[style]) throw fail('that is not a voice style this server has', 400);
  const text = typeof (body && body.text) === 'string' ? body.text.trim() : '';
  if (!text) throw fail('there is no text to say', 400);
  if (text.length > VOICE_MAX_CHARS) throw fail('a line can be at most ' + VOICE_MAX_CHARS + ' characters', 413);

  const voiceKey = VOICE_REGISTRY[body && body.voice] ? body.voice : DEFAULT_VOICE;
  const voice = VOICE_REGISTRY[voiceKey];
  if (!env.ELEVENLABS_API_KEY) throw fail('the voice is not connected on this server yet: ELEVENLABS_API_KEY is not set', 503);

  const cache = env.VOICE_CACHE || null;
  const key = cache ? await cacheKey(voice, style, text) : null;
  if (cache) {
    const hit = await cache.match(key);
    if (hit) return { audio: await hit.arrayBuffer(), voice: voiceKey, cached: true };
  }
  const accountId = (account && account.id) || 'anonymous';
  if (!(await charge(env, accountId, text.length))) throw fail("the voice has reached today's limit for this account", 429);

  // NOTHING THAT NAMES THE PERSON GOES TO THE PROVIDER. The text and the voice settings, and no
  // account id, email or research id, so what the provider holds is a line of a release and not
  // who asked for it. This is the whole of the privacy promise the owner approved: the words of a
  // release do leave the device to be spoken, de-identified, through this server, never directly.
  let res;
  try {
    res = await fetcher(env)('https://api.elevenlabs.io/v1/text-to-speech/' + encodeURIComponent(voice.id)
      + '?output_format=mp3_44100_128', {
      method: 'POST',
      headers: { 'xi-api-key': env.ELEVENLABS_API_KEY, 'content-type': 'application/json', accept: 'audio/mpeg' },
      body: JSON.stringify({ text, model_id: env.ELEVENLABS_MODEL || voice.model, voice_settings: VOICE_STYLE[style] }),
    });
  } catch (e) { await refund(env, accountId, text.length); throw fail('the voice provider could not be reached', 502); }
  if (!res.ok) {
    await refund(env, accountId, text.length);
    const data = await res.json().catch(() => null);
    const said = data && data.detail && (data.detail.message || (typeof data.detail === 'string' && data.detail));
    throw fail(said || 'the voice provider refused that line', 502);
  }
  const audio = await res.arrayBuffer();
  if (cache) await cache.put(key, new Response(audio.slice(0), { headers: { 'content-type': 'audio/mpeg', 'cache-control': 'public, max-age=31536000' } }));
  return { audio, voice: voiceKey, cached: false };
}
