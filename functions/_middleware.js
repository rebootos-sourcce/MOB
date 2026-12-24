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
   page (/feedback) and any answer with no ETag pass through untouched.
   ============================================================ */
const FROM = Date.UTC(1990, 0, 1) / 1000;   /* always past: a future date is ignored by the rules of HTTP */
const SPAN = 30 * 365 * 86400;              /* thirty years of seconds, so two builds all but never share one */

export function lmOf(etag) {
  const m = /^(?:W\/)?"([0-9a-f]{12,})"$/i.exec(etag || '');
  return m ? new Date((FROM + parseInt(m[1].slice(0, 12), 16) % SPAN) * 1000).toUTCString() : '';
}

export async function onRequest({ request, next }) {
  const res = await next();
  if ((request.method !== 'GET' && request.method !== 'HEAD') || res.status !== 200) return res;
  if (!/^text\/html/i.test(res.headers.get('content-type') || '')) return res;
  if (/no-store/i.test(res.headers.get('cache-control') || '')) return res;
  const lm = lmOf(res.headers.get('etag'));
  if (!lm) return res;
  const out = new Response(res.body, res);
  out.headers.set('last-modified', lm);
  if (request.headers.get('if-none-match') || request.headers.get('if-modified-since') !== lm) return out;
  if (res.body) await res.body.cancel();
  const h = new Headers(out.headers);
  h.delete('content-length');
  h.delete('content-type');
  return new Response(null, { status: 304, headers: h });
}
