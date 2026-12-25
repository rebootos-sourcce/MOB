'use strict';
// Picks the Node client module and port for a Worker/R2 URL. sync.js used
// to call https.request() unconditionally, so the documented local setup
// (`wrangler dev` at http://localhost:8787, workers/DEPLOY.md) could never
// work: an http:// URL was sent a TLS handshake. Plain http is allowed for
// loopback only — a shared secret-signed token must not cross a real
// network unencrypted.

const http  = require('http');
const https = require('https');

const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]']);

/**
 * @param {string|URL} url
 * @returns {{ client: typeof http | typeof https, port: number, parsed: URL }}
 */
function transportFor(url) {
  const parsed = url instanceof URL ? url : new URL(url);
  if (parsed.protocol === 'https:') {
    return { client: https, port: Number(parsed.port) || 443, parsed };
  }
  if (parsed.protocol === 'http:') {
    if (!LOOPBACK.has(parsed.hostname)) {
      throw new Error(`Refusing plain http:// for ${parsed.hostname} — use https:// (http is allowed for localhost only)`);
    }
    return { client: http, port: Number(parsed.port) || 80, parsed };
  }
  throw new Error(`Unsupported Worker URL protocol: ${parsed.protocol}`);
}

module.exports = { transportFor };
