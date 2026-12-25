/* ============================================================
   A SECOND VISIT DOWNLOADS NOTHING WHEN THE BUILD HAS NOT CHANGED.

   24 December. Every open of atuned.world/atuned fetched about two megabytes
   again. Measured on the live site: Cloudflare Pages answers If-None-Match
   with a 304, so it can revalidate, but no page ever reached a browser with
   an ETag. The zone's address hiding (Email Address Obfuscation) reads every
   HTML page on the way out and drops the ETag, so a browser had nothing to
   send back.

   Two ways round it were published and measured on small pages.
   Cache-Control: no-transform keeps the ETag and turns compression off, which
   would send the app at seven megabytes instead of two. Last-Modified reaches
   the browser untouched with compression on, so it is the one used here.

   THE DATE IS THE FILE'S FINGERPRINT, NOT A CLOCK. Pages' own ETag is a hash of
   the bytes, and lmOf turns it into a date. Same bytes, same date, so a
   publish that did not change a page still answers 304. Different bytes,
   different date, so a new build arrives on the next open, and so does a
   rollback: the date is compared for equality and never for later or earlier.

   Cache-Control stays max-age=0, must-revalidate, so the browser asks every
   time. A page marked no-store (the status board), a route that is not a
   page (/feedback) and any answer with no ETag carry no date.

   WHAT EVERY ANSWER SAYS ABOUT SAFETY, 25 December, his ruling: "All of our
   servers should be secure." The site sent two of these headers and not the
   rest. A browser may only reach it encrypted, no other site may show it in a
   frame and take presses meant for it, and the star that let any site read
   the pages from a visitor's browser is gone. Thirty days and not a year,
   because a browser that has been told cannot be told otherwise sooner.

   THE HOSTS A PAGE MAY REACH ARE NAMED HERE, and a browser holds the page to
   them: this site, the server, and Cloudflare's own visit counter. A script
   written inside the page still runs, because every script here is, so this
   does not stop one that got in. It stops it from calling anywhere else.
   tests/hosts.js opens every page under this policy and fails on the first
   thing it refuses, so a new host is added here on purpose or not at all.

   THE SHORT ADDRESS OPENS THE QUIZ, 25 December. Pages answers an address it
   does not know with the front page, so /quiz looked like a page and was the
   wrong one. It now sends the visitor to the quiz with whatever followed the
   address kept. A 302, because a browser remembers a 301 for good.
   ============================================================ */
const API = 'https://atuned-api.lance-o-powell.workers.dev';   /* the same address as AUTH_API_LIVE in ui/auth.js, held equal by tests/hosts.js */
export const SAFE = { 'strict-transport-security': 'max-age=2592000',
  'content-security-policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "media-src 'self' data: blob:",
    "connect-src 'self' data: blob: " + API + " https://cloudflareinsights.com",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'"].join('; '), 'x-frame-options': 'SAMEORIGIN' };
const SHORT = { __proto__: null, '/quiz': '/atuned-quiz' };
const FROM = Date.UTC(1990, 0, 1) / 1000;   /* always past: a future date is ignored by the rules of HTTP */
const SPAN = 30 * 365 * 86400;              /* thirty years of seconds, so two builds all but never share one */

export function lmOf(etag) {
  const m = /^(?:W\/)?"([0-9a-f]{12,})"$/i.exec(etag || '');
  return m ? new Date((FROM + parseInt(m[1].slice(0, 12), 16) % SPAN) * 1000).toUTCString() : '';
}

export async function onRequest({ request, next }) {
  const at = new URL(request.url), to = SHORT[at.pathname.toLowerCase().replace(/\/$/, '')];
  const got = to ? new Response(null, { status: 302, headers: { location: to + at.search } }) : await next();
  const res = new Response(got.body, got);
  for (const k in SAFE) res.headers.set(k, SAFE[k]);
  res.headers.delete('access-control-allow-origin');
  return second(request, res);
}

async function second(request, res) {
  if ((request.method !== 'GET' && request.method !== 'HEAD') || res.status !== 200) return res;
  if (!/^text\/html/i.test(res.headers.get('content-type') || '')) return res;
  if (/no-store/i.test(res.headers.get('cache-control') || '')) return res;
  const lm = lmOf(res.headers.get('etag'));
  if (!lm) return res;
  res.headers.set('last-modified', lm);
  if (request.headers.get('if-none-match') || request.headers.get('if-modified-since') !== lm) return res;
  if (res.body) await res.body.cancel();
  const h = new Headers(res.headers);
  h.delete('content-length');
  h.delete('content-type');
  return new Response(null, { status: 304, headers: h });
}
