// Packs the public page files into one Cloudflare Worker, with the phone pairing endpoints beside them.
// Build:  node scripts/build-worker.mjs <outdir>
// Deploy: cd <outdir> && npx wrangler deploy        (the written wrangler.toml holds the name and the binding)
// Local:  cd <outdir> && npx wrangler dev
import { readFileSync, writeFileSync, readdirSync, mkdirSync, copyFileSync } from 'node:fs';
import { join, extname, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = process.argv[2];
if (!out) throw new Error('usage: node scripts/build-worker.mjs <outdir>');

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);

// Only these ship: the page, its stylesheet and its modules. Tests, scripts and notes stay private.
const files = [join(root, 'index.html'), join(root, 'styles.css'), ...walk(join(root, 'src'))];
const assets = {};
for (const f of files) assets['/' + relative(root, f).replaceAll('\\', '/')] = [TYPES[extname(f)], readFileSync(f, 'utf8')];

mkdirSync(out, { recursive: true });
copyFileSync(join(root, 'server/pair.js'), join(out, 'pair.js'));
writeFileSync(join(out, 'wrangler.toml'), `name = "mob-studio"
main = "worker.js"
compatibility_date = "2024-11-01"

[[durable_objects.bindings]]
name = "PAIR"
class_name = "Pair"

# SQLite-backed Durable Objects are the kind the free plan allows.
[[migrations]]
tag = "v1"
new_sqlite_classes = ["Pair"]
`);
writeFileSync(join(out, 'worker.js'), `import { step, handle } from './pair.js';
const ASSETS = ${JSON.stringify(assets)};
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });

// One of these per pairing code, and one per address for the limits. It forgets everything when its time is up.
export class Pair {
  constructor(ctx) { this.ctx = ctx; }
  async fetch(request) {
    const msg = await request.json();
    const out = await this.ctx.blockConcurrencyWhile(async () => {
      const r = step(await this.ctx.storage.get('s'), msg, Date.now());
      if (r.state === null) await this.ctx.storage.deleteAll();
      else if (r.state) { await this.ctx.storage.put('s', r.state); await this.ctx.storage.setAlarm(r.state.until + 1000); }
      return r.out;
    });
    return Response.json(out);
  }
  async alarm() { await this.ctx.storage.deleteAll(); }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url), path = url.pathname;
    if (path.startsWith('/pair/')) {
      // only this site's own pages may pair
      const origin = request.headers.get('origin');
      if (request.method !== 'POST') return json(405, {});
      if (origin && origin !== url.origin) return json(403, {});
      const text = await request.text();
      if (text.length > 64000) return json(413, {});
      let body = {}; try { body = JSON.parse(text || '{}'); } catch (e) { body = {}; }
      const call = async (name, msg) => (await env.PAIR.get(env.PAIR.idFromName(name)).fetch('https://pair/', { method: 'POST', body: JSON.stringify(msg) })).json();
      const r = await handle(path.slice(6), body, request.headers.get('cf-connecting-ip') || 'local', call);
      return json(r.status, r.body);
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405 });
    const hit = ASSETS[path === '/' ? '/index.html' : path];
    if (!hit) return new Response('Not found', { status: 404 });
    return new Response(request.method === 'HEAD' ? null : hit[1], { headers: {
      'content-type': hit[0], 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer'
    } });
  }
};
`);
console.log(Object.keys(assets).join('\n'));
