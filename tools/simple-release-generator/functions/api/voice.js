// Cloudflare Pages Function — the deployed voice backend for the online build.
//
// This is the piece that lets the hosted app actually speak a release in Marin's voice. It is the
// "Cloudflare Pages Function with secret-bound key" that CLOUDFLARE_PREVIEW_RUNBOOK §37 names as the
// requirement for connected audio. It deliberately does NOT import server.mjs (that binds a local
// Node HTTP server and has no public auth, which the runbook forbids publishing); it wraps
// voice-service.mjs, which was written for exactly this runtime — key server-side, injected fetch,
// Cache API, a de-identified request body.
//
// SAFEGUARDS (runbook §37: "reliable rate/cost limits, server-validated consent"):
//   - OPENAI_API_KEY lives only as a Pages secret, never in the client or any published file.
//   - Same-origin only: a cross-site page cannot spend the key.
//   - Server-validated consent: a request without an explicit consent flag is refused.
//   - Per-request character cap (voice-service VOICE_MAX_CHARS) bounds any single call.
//   - Optional KV-backed daily character budget when a VOICE_BUDGET namespace is bound; until then
//     the per-request cap + same-origin + a Cloudflare rate-limit rule are the ceiling. Account-level
//     budgeting (the Atüned backend's job) is the proper long-term cap and is noted in the runbook.
//
// It makes no provider call at import time and none in any test; the only real OpenAI call happens
// in production, when a deployed secret is present and a consented, same-origin request arrives.

import { synthesize, voiceChoices, DEFAULT_VOICE, VOICE_MAX_CHARS } from '../../voice-service.mjs';

const SECURITY = {
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
};
const MIME = { mp3: 'audio/mpeg', wav: 'audio/wav', opus: 'audio/opus', aac: 'audio/aac', flac: 'audio/flac', pcm: 'audio/pcm' };

function json(status, body) {
  return new Response(JSON.stringify(body), { status, headers: { ...SECURITY, 'content-type': 'application/json; charset=utf-8' } });
}

// Same-origin gate. A browser sends Sec-Fetch-Site on fetch(); 'same-origin' (and 'none' for a
// direct navigation) are ours, anything else is a cross-site caller. Where the header is absent we
// fall back to comparing the Origin host to our own host, and refuse a cross-host Origin.
function sameOrigin(request) {
  const site = request.headers.get('sec-fetch-site');
  if (site) return site === 'same-origin' || site === 'none';
  const origin = request.headers.get('origin');
  if (!origin) return true; // no Origin and no Sec-Fetch-Site: a same-origin GET/navigation
  try { return new URL(origin).host === new URL(request.url).host; } catch { return false; }
}

// Daily character budget over a bound KV namespace, matching voice-service's env.BUDGET contract:
// add(accountId, day, n, cap) returns true only when the new daily total stays within cap. KV is
// eventually consistent, so this is a soft cap (not perfectly atomic under a burst); the per-request
// cap and same-origin are the hard floor. Omitted entirely when no namespace is bound.
function kvBudget(ns) {
  if (!ns) return null;
  const keyOf = (accountId, day) => 'voice-day:' + accountId + ':' + day;
  return {
    async add(accountId, day, n, cap) {
      const k = keyOf(accountId, day);
      const used = parseInt((await ns.get(k)) || '0', 10) || 0;
      if (used + n > cap) return false;
      await ns.put(k, String(used + n), { expirationTtl: 172800 }); // two days, then it self-expires
      return true;
    },
    async subtract(accountId, day, n) {
      const k = keyOf(accountId, day);
      const used = parseInt((await ns.get(k)) || '0', 10) || 0;
      await ns.put(k, String(Math.max(0, used - n)), { expirationTtl: 172800 });
    },
  };
}

// UPSTREAM (SHARED-TOOL) MODE. This project need not hold the OpenAI key itself. When it has no
// local key but VOICE_UPSTREAM names the Atüned voice backend — the Worker that already holds the
// key and renders Marin through OpenAI (POST /v1/voice/synthesize) — this function speaks the line
// through that backend instead, reached server-to-server. The key therefore never touches this
// project or the browser, exactly as when the key is local; the only difference is which server
// holds it. Same provider (OpenAI), same voice (Marin): the backend route IS an OpenAI
// /v1/audio/speech call. VOICE_UPSTREAM is a public Worker URL, not a secret.
function upstreamUrl(env) {
  const u = ((env && env.VOICE_UPSTREAM) || '').trim();
  return u || null;
}
// The Atüned voice backend budgets anonymous use per device code (16–64 of [A-Za-z0-9_-]). A stable
// per-browser code (sent by the client) lets that budget accumulate sensibly; a request without one
// still gets a valid random code, so it is never rejected and is still bounded by the backend's IP
// and whole-server ceilings.
const DEVICE_RE = /^[A-Za-z0-9_-]{16,64}$/;
function randomDevice() {
  const b = new Uint8Array(24);
  (globalThis.crypto || crypto).getRandomValues(b);
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  return Array.from(b, (x) => A[x & 63]).join('');
}

// Speak the line through the upstream backend. The body sent upstream is de-identified exactly as a
// direct provider call would be: the text, the style, the voice, and a budget code — and nothing
// that names the person. The consent flag, any account, and the browser Origin are NOT forwarded.
async function proxyUpstream(env, body) {
  const url = upstreamUrl(env);
  const text = typeof body.text === 'string' ? body.text.trim() : '';
  if (!text) return json(400, { error: 'there is no text to say' });
  if (text.length > VOICE_MAX_CHARS) return json(413, { error: 'a line can be at most ' + VOICE_MAX_CHARS + ' characters' });
  const style = body.style === 'frame' ? 'frame' : 'list';
  const voice = typeof body.voice === 'string' && /^[a-z]{2,16}$/.test(body.voice) ? body.voice : DEFAULT_VOICE;
  const device = typeof body.device === 'string' && DEVICE_RE.test(body.device) ? body.device : randomDevice();
  const doFetch = env.FETCH || fetch;
  let res;
  try {
    res = await doFetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'audio/mpeg' },
      body: JSON.stringify({ text, style, voice, device }),
    });
  } catch { return json(502, { error: 'The voice service could not be reached.' }); }
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  if (res.ok && ct.indexOf('audio/') === 0) {
    return new Response(res.body, { status: 200, headers: { ...SECURITY, 'content-type': ct, 'x-voice': voice, 'x-voice-upstream': '1' } });
  }
  let message = 'The voice could not be produced.';
  try { const data = await res.json(); if (data && data.error) message = String(data.error); } catch {}
  return json(res.status >= 400 ? res.status : 502, { error: message });
}

// GET /api/voice — the client asks whether the voice is connected and which voices it may offer.
// It never reveals the key, only whether one is configured. Connected means a local key OR an
// upstream backend. The offline/static build has no backend, so this request simply never resolves
// there (CSP connect-src 'none'); the client treats that as off.
export async function onRequestGet({ request, env }) {
  if (!sameOrigin(request)) return json(403, { error: 'Same-origin only.' });
  return json(200, {
    configured: Boolean(env.OPENAI_API_KEY) || Boolean(upstreamUrl(env)),
    voices: voiceChoices(),
    defaultVoice: DEFAULT_VOICE,
    maxChars: VOICE_MAX_CHARS,
  });
}

// POST /api/voice — speak one line (or one short batch the client has joined). Body:
//   { text, style:'list'|'frame', voice:'marin', format:'mp3', consent:true }
// Returns the audio bytes, or a JSON error carrying the status voice-service chose.
export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return json(403, { error: 'Same-origin only.' });
  if ((request.headers.get('content-type') || '').indexOf('application/json') !== 0) return json(415, { error: 'JSON body required.' });

  let body;
  try { body = await request.json(); } catch { return json(400, { error: 'Invalid JSON.' }); }

  // Server-validated consent: the words of a release leave the device to be spoken, so the server
  // will not do it without the explicit flag, independent of anything the client remembers.
  if (!body || body.consent !== true) return json(403, { error: 'Explicit consent to send this line to the voice service is required.' });

  // Shared-tool mode: no local key here, but the Atüned Marin backend is configured. Speak the
  // line through it (server-to-server), so this project never needs the key at all.
  if (!env.OPENAI_API_KEY && upstreamUrl(env)) return proxyUpstream(env, body);

  const senv = {
    OPENAI_API_KEY: env.OPENAI_API_KEY,
    OPENAI_TTS_MODEL: env.OPENAI_TTS_MODEL,
    VOICE_DAILY_CHARS: env.VOICE_DAILY_CHARS,
    FETCH: fetch,                                   // real provider fetch, only in production
    VOICE_CACHE: (typeof caches !== 'undefined' && caches.default) || null,
    BUDGET: kvBudget(env.VOICE_BUDGET),             // null unless a KV namespace is bound
  };

  try {
    // No account identity is sent to the provider; 'anonymous' only names the shared budget bucket.
    const result = await synthesize(senv, { id: 'anonymous' }, body);
    const mime = MIME[result.format] || 'application/octet-stream';
    return new Response(result.audio, {
      status: 200,
      headers: { ...SECURITY, 'content-type': mime, 'x-voice': result.voice, 'x-voice-cached': result.cached ? '1' : '0' },
    });
  } catch (e) {
    return json(Number.isInteger(e && e.status) ? e.status : 500, { error: (e && e.message) || 'The voice could not be produced.' });
  }
}
