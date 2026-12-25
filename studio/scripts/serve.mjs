// A tiny local server so the page can be opened at http://localhost:4173. Camera and microphone work on localhost.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, normalize, extname } from 'node:path';
import { step, handle } from '../server/pair.js';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json' };
// The same pairing rules the Worker runs, kept in memory.
const stores = new Map();
const call = async (name, msg) => { const r = step(stores.get(name), msg, Date.now()); if (r.state === null) stores.delete(name); else if (r.state) stores.set(name, r.state); return r.out; };
async function pair(req, res, op) {
  if (req.method !== 'POST') { res.writeHead(405); return res.end(); }
  let text = '';
  for await (const chunk of req) { text += chunk; if (text.length > 64000) { res.writeHead(413); return res.end(); } }
  let body = {}; try { body = JSON.parse(text || '{}'); } catch (e) { body = {}; }
  const r = await handle(op, body, req.socket.remoteAddress, call);
  res.writeHead(r.status, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(r.body));
}
export function serve(port = 4173, host = '127.0.0.1') {
  const srv = createServer(async (req, res) => {
    if (req.url.startsWith('/pair/')) return pair(req, res, req.url.slice(6).split('?')[0]);
    const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
    const file = join(root, p === '/' || p === '\\' ? 'index.html' : p);
    if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
    try { const body = await readFile(file); res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' }); res.end(body); }
    catch (e) { res.writeHead(404); res.end('not found'); }
  });
  return new Promise(r => srv.listen(port, host, () => r(srv)));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) serve().then(() => console.log('MOB Recorder at http://localhost:4173'));
