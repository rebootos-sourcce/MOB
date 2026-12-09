'use strict';
// MOB Recorder — Cloudflare Worker
//
// Endpoints (all require Authorization: Bearer <device-scoped JWT — see
// auth.js, ADR-003>, except /upload and /download which carry their own
// HMAC signature):
//   POST /presign   { key, mimeType, deviceId }
//     → { presignedUrl }   (time-limited HMAC-signed URL to this Worker)
//     deviceId must match the token's own sub claim — see checkDeviceAuth.
//
//   PUT  /upload/<r2Key>?sig=<hmac>&exp=<ts>
//     → { ok, r2Key, etag, bytes }
//     (no Bearer needed — URL carries its own HMAC signature)
//
//   POST /queue     { distributionId, recordingId, r2Key, packageId, platform, deviceId }
//     → { ok, distributionId }
//     deviceId must match the token's own sub claim.
//
//   GET  /status/:id
//     → { status, r2Key, bytesUploaded, … }
//     Only the device that created this job (the deviceId stored on its
//     own DO, from /queue's /init call) can read its status — a token for
//     a different device gets 403, not another device's job metadata.
//
//   POST /presign-download   { key }
//     → { downloadUrl, expiresAt }   (task #48: the shareable link)
//     Task #48/ADR: no public R2 bucket exposure and no separate CDN —
//     that's a Cloudflare dashboard decision this sandbox has no account
//     to make. This instead extends the Worker's EXISTING signed-URL
//     pattern (the same mechanism /presign already uses for uploads) to
//     downloads: a long-lived, HMAC-signed GET link through this Worker.
//
//   GET  /download/<r2Key>?sig=<hmac>&exp=<ts>
//     → streams the R2 object
//     (no Bearer needed — URL carries its own HMAC signature, same as
//     /upload; this is literally the link a device hands to someone else
//     to share, so it can't require that other person's own auth token)

import { credentialRegistry, verifyRegisteredDevice, ownedObjectKey, scopedObjectKey, validId, jobName } from './device-security.js';

import {validUpload,readExact,checksum} from './upload-integrity.js';
export { DistributionCoordinator } from './coordinator.js';

export default {
  async fetch(request, env, ctx) {
    const url    = new URL(request.url);
    const method = request.method;

    if (method === 'OPTIONS') return cors(new Response(null, { status: 204 }));

    try {
      // ── Upload / download (no Bearer — HMAC in query string) ─────────────
      if (method === 'PUT' && url.pathname.startsWith('/upload/')) {
        const r2Key = decodeURIComponent(url.pathname.slice('/upload/'.length));
        return await handleUpload(request, env, url, r2Key);
      }
      if (method === 'GET' && url.pathname.startsWith('/download/')) {
        const r2Key = decodeURIComponent(url.pathname.slice('/download/'.length));
        return await handleDownload(env, url, r2Key);
      }

      // ── All other endpoints require a device-scoped JWT ──────────────────
      const auth = await checkDeviceAuth(request, env);
      if (auth instanceof Response) return cors(auth);

      if (method === 'POST' && url.pathname === '/presign')          return cors(await handlePresign(request, env, url, auth));
      if (method === 'POST' && url.pathname === '/presign-download') return cors(await handlePresignDownload(request, env, url, auth));
      if (method === 'POST' && url.pathname === '/queue')            return cors(await handleQueue(request, env, auth));
      if (method === 'GET'  && url.pathname.startsWith('/status/')) {
        const id = url.pathname.slice('/status/'.length);
        return cors(await handleStatus(env, id, auth));
      }

      return cors(json({ error: 'not found' }, 404));
    } catch (err) {
      return cors(json({ error: 'internal request failure' }, 500));
    }
  },
};

// ── /presign ──────────────────────────────────────────────────────────────────
async function handlePresign(request, env, url, auth) {
  const { key: localKey, mimeType = 'video/mp4', deviceId, bytes, sha256 } = await request.json();
  let key;
  try { key = ownedObjectKey(auth.deviceId, localKey); } catch (_) { return json({ error: 'invalid object key' }, 400); }
  if (mimeType !== (key.endsWith('.webm') ? 'video/webm' : 'video/mp4')) return json({ error: 'invalid media type' }, 400);
  // ADR-003: deviceId used to be accepted from the body and forwarded with
  // no check at all (the top comment even documented it as a field without
  // this file ever reading it). Now it must match the verified token.
  if (deviceId && deviceId !== auth.deviceId) return json({ error: 'deviceId does not match token' }, 403);

  if(!validUpload(bytes,sha256))return json({error:'invalid upload size or checksum'},400);
  const ttl = Number(env.UPLOAD_TOKEN_TTL_SECONDS || 3600);
  const exp = Date.now() + ttl * 1000;
  const sig = await hmacSign(JSON.stringify(['upload-v2',key,mimeType,bytes,sha256,exp]), env.UPLOAD_SIGNING_SECRET);

  const uploadUrl = new URL(url.origin);
  uploadUrl.pathname = '/upload/' + encodeURIComponent(key);
  uploadUrl.searchParams.set('sig', sig);
  uploadUrl.searchParams.set('exp', String(exp));
  uploadUrl.searchParams.set('mime', mimeType);
  uploadUrl.searchParams.set('bytes',String(bytes));
  uploadUrl.searchParams.set('sha256',sha256);

  return json({ presignedUrl: uploadUrl.toString(), r2Key: key, expiresAt: new Date(exp).toISOString() });
}

// ── /upload/:r2Key ────────────────────────────────────────────────────────────
async function handleUpload(request, env, url, r2Key) {
  if (!scopedObjectKey(r2Key)) return cors(json({ error: 'invalid object key' }, 400));
  const sig = url.searchParams.get('sig');
  const exp = url.searchParams.get('exp');
  if (!sig || !exp) return cors(json({ error: 'missing sig/exp' }, 400));

  if (Date.now() > Number(exp)) return cors(json({ error: 'upload token expired' }, 410));

  const mime = url.searchParams.get('mime');
  if (!Number.isSafeInteger(Number(exp)) || !mime || request.headers.get('Content-Type') !== mime) return cors(json({ error: 'invalid upload metadata' }, 400));
  const bytes=Number(url.searchParams.get('bytes')),sha256=url.searchParams.get('sha256');
  if(!validUpload(bytes,sha256))return cors(json({error:'invalid upload size or checksum'},400));
  const valid = await hmacVerify(JSON.stringify(['upload-v2',r2Key,mime,bytes,sha256,Number(exp)]),sig,env.UPLOAD_SIGNING_SECRET);
  if(!valid)return cors(json({error:'invalid upload token'},403));
  let data;
  try{data=await readExact(request,bytes);}catch(_){return cors(json({error:'invalid upload length'},400));}
  if(await checksum(data)!==sha256)return cors(json({error:'checksum mismatch'},422));
  // Conditional create: previously shared bytes are immutable. Exact retries
  // are idempotent; a different payload for an existing key is a conflict.
  const object=await env.MOB_BUCKET.put(r2Key,data,{
   onlyIf:{etagDoesNotMatch:'*'},httpMetadata:{contentType:mime},
   customMetadata:{sha256},sha256:Uint8Array.from(sha256.match(/../g),x=>parseInt(x,16)).buffer
  });
  if(object)return cors(json({ok:true,r2Key,etag:object.etag,bytes:object.size,sha256}));
  const prior=await env.MOB_BUCKET.head(r2Key);
  if(!prior||prior.size!==bytes||prior.customMetadata?.sha256!==sha256||prior.httpMetadata?.contentType!==mime)return cors(json({error:'existing object differs'},409));
  return cors(json({ok:true,r2Key,etag:prior.etag,bytes,sha256,reused:true}));
}

// ── /presign-download ─────────────────────────────────────────────────────────
// Task #48: the shareable link. Signs a long-lived GET token for the SAME
// object /upload wrote — the `download:` prefix keeps this signature
// namespace-separate from /presign's own `${key}:${exp}` upload-token
// message, so an upload token for a given key+exp can never double as a
// valid download token (or vice versa) even though both derive from the
// same UPLOAD_SIGNING_SECRET.
async function handlePresignDownload(request, env, url, auth) {
  const { key: localKey } = await request.json();
  let key;
  try { key = ownedObjectKey(auth.deviceId, localKey); } catch (_) { return json({ error: 'invalid object key' }, 400); }

  const ttl = Number(env.SHARE_LINK_TTL_SECONDS || 7 * 24 * 3600); // 7 days
  const exp = Date.now() + ttl * 1000;
  const sig = await hmacSign(`download:${key}:${exp}`, env.UPLOAD_SIGNING_SECRET);

  const downloadUrl = new URL(url.origin);
  downloadUrl.pathname = '/download/' + encodeURIComponent(key);
  downloadUrl.searchParams.set('sig', sig);
  downloadUrl.searchParams.set('exp', String(exp));

  return json({ downloadUrl: downloadUrl.toString(), r2Key: key, expiresAt: new Date(exp).toISOString() });
}

// ── /download/:r2Key ──────────────────────────────────────────────────────────
async function handleDownload(env, url, r2Key) {
  if (!scopedObjectKey(r2Key)) return cors(json({ error: 'invalid object key' }, 400));
  const sig = url.searchParams.get('sig');
  const exp = url.searchParams.get('exp');
  if (!sig || !exp) return cors(json({ error: 'missing sig/exp' }, 400));

  if (Date.now() > Number(exp)) return cors(json({ error: 'download link expired' }, 410));

  const valid = await hmacVerify(`download:${r2Key}:${exp}`, sig, env.UPLOAD_SIGNING_SECRET);
  if (!valid) return cors(json({ error: 'invalid download link' }, 403));

  const object = await env.MOB_BUCKET.get(r2Key);
  if (!object) return cors(json({ error: 'not found' }, 404));

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set('etag', object.httpEtag);
  return cors(new Response(object.body, { headers }));
}

// ── /queue ────────────────────────────────────────────────────────────────────
async function handleQueue(request, env, auth) {
  const job = await request.json();
  const { distributionId, recordingId, r2Key: localKey, packageId, platform = 'cloud', deviceId } = job;
  let r2Key;
  try { r2Key = ownedObjectKey(auth.deviceId, localKey); } catch (_) { return json({ error: 'invalid object key' }, 400); }
  if (!validId(distributionId) || !validId(recordingId) || (packageId != null && !validId(packageId)) || platform !== 'cloud') return json({ error: 'invalid job' }, 400);

  if (!distributionId || !recordingId || !r2Key) {
    return json({ error: 'distributionId, recordingId, r2Key required' }, 400);
  }
  if (deviceId && deviceId !== auth.deviceId) return json({ error: 'deviceId does not match token' }, 403);

  const id   = env.COORDINATOR.idFromName(jobName(auth.deviceId, distributionId));
  const stub = env.COORDINATOR.get(id);

  const initialized = await stub.fetch(new Request('https://do/init', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ distributionId, recordingId, r2Key, packageId, platform, deviceId: auth.deviceId }),
  }));
  if (!initialized.ok) return json({ error: 'job initialization refused' }, initialized.status);

  return json({ ok: true, distributionId });
}

// ── /status/:id ───────────────────────────────────────────────────────────────
async function handleStatus(env, distributionId, auth) {
  if (!validId(distributionId)) return json({ error: 'invalid job identity' }, 400);
  const id   = env.COORDINATOR.idFromName(jobName(auth.deviceId, distributionId));
  const stub = env.COORDINATOR.get(id);
  const res  = await stub.fetch(new Request('https://do/state'));
  const body = await res.json();
  // ADR-003: this used to return any distributionId's full metadata
  // (recordingId, r2Key, platform, …) to anyone holding the one shared
  // Bearer secret, regardless of which device created it. deviceId is
  // absent (unknown status, per coordinator.js's #handleState default)
  // only for a distributionId nothing has ever /queue'd — that's a 404,
  // not an authorization decision this device gets to make.
  if (body.deviceId == null) return json({ error: 'not found' }, 404);
  if (body.deviceId !== auth.deviceId) return json({ error: 'not found' }, 404);
  return json(body, res.status);
}

// ── auth ──────────────────────────────────────────────────────────────────────
// Task #61 / ADR-003: was a static CLOUDFLARE_API_TOKEN Bearer compare with
// no structure and no per-device scoping at all. Returns { deviceId } on
// success, or a Response to return directly on failure (so fetch()'s
// caller can tell the two apart with `instanceof Response`, since a valid
// auth result and an error response are both plain objects otherwise).
async function checkDeviceAuth(request, env) {
  const authHeader = request.headers.get('Authorization') || '';
  const match = authHeader.match(/^Bearer (.+)$/);
  if (!match) return json({ error: 'unauthorized' }, 401);
  let registry;
  try { registry = credentialRegistry(env.DEVICE_SIGNING_KEYS_JSON); }
  catch (_) { return json({ error: 'device authentication not configured' }, 503); }
  try { return await verifyRegisteredDevice(match[1], registry); }
  catch (_) { return json({ error: 'unauthorized' }, 401); }
}

// ── HMAC helpers (Web Crypto) ─────────────────────────────────────────────────
async function hmacSign(message, secret) {
  if (!secret) throw new Error('UPLOAD_SIGNING_SECRET not set');
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw', enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false, ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  // URL-safe base64
  return btoa(String.fromCharCode(...new Uint8Array(sig)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

async function hmacVerify(message, token, secret) {
  const expected = await hmacSign(message, secret);
  return timingSafeEqual(expected, token);
}

// Constant-time string comparison (avoids timing attacks on HMAC tokens)
function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// ── utilities ─────────────────────────────────────────────────────────────────
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function cors(response) {
  const h = new Headers(response.headers);
  h.set('Access-Control-Allow-Origin',  '*');
  h.set('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
  h.set('Access-Control-Allow-Headers', 'Authorization, Content-Type');
  return new Response(response.body, { status: response.status, headers: h });
}
