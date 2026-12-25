#!/usr/bin/env node
/* ============================================================
   THE SECOND VISIT GATE. 24 December.

   Every open of the app downloaded it whole again, about two megabytes,
   because no page reached the browser with anything to revalidate by. Why,
   and what was measured, is at the top of functions/_middleware.js.

     node tests/revisit.js                         headless, no network
     node tests/revisit.js --live https://atuned.world
                                                   the published site, after a
                                                   publish: GETs only, and one
                                                   conditional GET a page

   Red on 525dca23e, both ways: no functions/_middleware.js, and the live app
   answered a first visit with neither an ETag nor a Last-Modified.
   ============================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('ok   ' + m); } else { fail++; console.log('FAIL ' + m); } };
const done = () => { console.log('\n===== ' + pass + ' passed, ' + fail + ' failed ====='); process.exit(fail ? 1 : 0); };
const maxAge = cc => { const m = /(?:^|[\s,])(?:s-)?max-?age=(\d+)/i.exec(cc || ''); return m ? +m[1] : null; };

/* ---- the published site ---------------------------------------------- */
const LIVE = ['/atuned', '/', '/atuned-quiz'];
async function live(base) {
  const get = (p, h) => fetch(base + p, { redirect: 'manual', headers: Object.assign({ 'accept-encoding': 'gzip, br' }, h) });
  /* what one page answers now, as a list of [passed, words] */
  async function page(p) {
    const r = await get(p), h = r.headers, body = await r.arrayBuffer(), out = [];
    const cc = h.get('cache-control') || '', et = h.get('etag'), lm = h.get('last-modified');
    out.push([r.status === 200 && body.byteLength > 1000, p + ' answers a first visit with the page, ' + r.status + ', ' + body.byteLength + ' bytes unpacked']);
    out.push([/^(br|gzip|zstd)$/.test(h.get('content-encoding') || ''), p + ' is sent compressed, ' + h.get('content-encoding')]);
    out.push([maxAge(cc) === 0 && /must-revalidate/.test(cc) && !/no-store|immutable/.test(cc), p + ' is kept and asked about on every open, never trusted for a time, ' + cc]);
    out.push([!!(et || lm), p + ' carries something to revalidate by, etag ' + et + ', last-modified ' + lm]);
    if (!et && !lm) { out.push([false, p + ' cannot answer a second visit with a 304'], [false, p + ' cannot tell an old build from this one']); return out; }
    const same = await get(p, Object.assign({}, et && { 'if-none-match': et }, lm && { 'if-modified-since': lm }));
    const n = (await same.arrayBuffer()).byteLength;
    out.push([same.status === 304 && n === 0, p + ' answers a second visit with ' + same.status + ' and ' + n + ' bytes']);
    const old = await get(p, et ? { 'if-none-match': '"00000000000000000000000000000000"' } : { 'if-modified-since': 'Sat, 01 Jan 2000 00:00:00 GMT' });
    const m = (await old.arrayBuffer()).byteLength;
    out.push([old.status === 200 && m > 1000, p + ' sends the whole page to a browser holding another build, ' + old.status]);
    return out;
  }
  /* a publish reaches every edge within seconds, not at once: up to six reads */
  for (const p of LIVE) {
    let got = [];
    for (let i = 0; i < 6; i++) {
      try { got = await page(p); } catch (e) { got = [[false, p + ' could not be read, ' + (e.cause && e.cause.code || e.message)]]; }
      if (got.every(x => x[0])) break;
      if (i < 5) await new Promise(r => setTimeout(r, 10000));
    }
    got.forEach(x => ok(x[0], x[1]));
  }
  /* the short address, followed the way a browser follows it */
  let q, qb = ''; for (let i = 0; i < 6; i++) { if (i) await new Promise(r => setTimeout(r, 10000)); q = await fetch(base + '/quiz?from=check'); qb = await q.text(); if (/\/atuned-quiz\?from=check$/.test(q.url)) break; }
  ok(q.status === 200 && /\/atuned-quiz\?from=check$/.test(q.url) && qb.length > 1000, '/quiz opens the quiz and keeps what followed the address, ' + q.status + ' ' + q.url);
  /* the four safety headers functions/_middleware.js sets, read off the published page */
  let h, held = false;
  for (let i = 0; i < 6 && !held; i++) {
    if (i) await new Promise(r => setTimeout(r, 10000));
    h = (await get('/atuned')).headers;
    held = /max-age=[1-9]/.test(h.get('strict-transport-security') || '') && /frame-ancestors 'self'/.test(h.get('content-security-policy') || '') && h.get('x-frame-options') === 'SAMEORIGIN' && !h.get('access-control-allow-origin');
  }
  ok(held, '/atuned is reached encrypted only, framed by nobody else and read by no other site, ' + JSON.stringify(['strict-transport-security', 'content-security-policy', 'x-frame-options', 'access-control-allow-origin'].map(k => h.get(k))));
  const s = await get('/status'); await s.arrayBuffer();
  ok(/no-store/.test(s.headers.get('cache-control') || '') && !s.headers.get('last-modified'), '/status is still never stored, ' + s.headers.get('cache-control'));
}

/* ---- the repository --------------------------------------------------- */
const TAG_A = '"07fddfdf1933f9635bcc4962ba6a1854"', TAG_B = '"17fddfdf1933f9635bcc4962ba6a1854"';
async function local() {
  const file = path.join(ROOT, 'functions', '_middleware.js');
  ok(fs.existsSync(file), 'functions/_middleware.js is in the repository, which is where the publish reads it');
  if (!fs.existsSync(file)) return;
  const F = await import('data:text/javascript;charset=utf-8,' + encodeURIComponent(fs.readFileSync(file, 'utf8')));
  const HTML = 'text/html; charset=utf-8', CC = 'public, max-age=0, must-revalidate';
  /* one request, with Pages answering the way it does */
  async function hit(o) {
    const h = Object.assign({ 'content-type': HTML, 'cache-control': CC, etag: TAG_A }, o.res);
    Object.keys(h).forEach(k => h[k] === null && delete h[k]);
    let cancelled = false;
    const body = o.status === 304 ? null : new ReadableStream({ start(c) { c.enqueue(new TextEncoder().encode('the app')); c.close(); }, cancel() { cancelled = true; } });
    const r = await F.onRequest({ request: new Request('https://atuned.world' + (o.at || '/atuned'), { method: o.method || 'GET', headers: o.req || {} }),
      next: async () => new Response(body, { status: o.status || 200, headers: h }) });
    return { status: r.status, text: await r.text(), h: r.headers, cancelled };
  }
  const first = await hit({}), lm = first.h.get('last-modified');
  ok(first.status === 200 && first.text === 'the app', 'a first visit gets the page');
  ok(!!lm && new Date(lm).toUTCString() === lm, 'and a date the browser will send back, ' + lm);
  ok(Date.parse(lm) < Date.now(), 'the date is in the past, so no browser throws it away');
  ok(first.h.get('cache-control') === CC, 'and is told to ask every time, ' + first.h.get('cache-control'));
  const again = await hit({ req: { 'if-modified-since': lm } });
  ok(again.status === 304 && again.text === '', 'a second visit gets a 304 and no bytes, ' + again.status);
  ok(again.h.get('last-modified') === lm && again.h.get('cache-control') === CC, 'the 304 carries the same date and the same rule');
  const next = await hit({ res: { etag: TAG_B }, req: { 'if-modified-since': lm } });
  ok(next.status === 200 && next.text === 'the app' && next.h.get('last-modified') !== lm, 'a new build arrives on the next open, with its own date');
  const back = await hit({ req: { 'if-modified-since': next.h.get('last-modified') } });
  ok(back.status === 200, 'and so does a rollback, whichever date is the later one');
  ok((await hit({ res: { etag: 'W/' + TAG_A } })).h.get('last-modified') === lm, 'a weak ETag of the same bytes gives the same date');
  ok((await hit({ req: { 'if-none-match': '"x"', 'if-modified-since': lm } })).status === 200, 'If-None-Match decides when a browser sends both');
  const head = await hit({ method: 'HEAD' });
  ok(head.h.get('last-modified') === lm, 'a HEAD says the same');
  const board = await hit({ res: { 'cache-control': 'no-store, must-revalidate' }, req: { 'if-modified-since': lm } });
  ok(board.status === 200 && !board.h.get('last-modified'), 'the status board, no-store, passes untouched');
  const post = await hit({ method: 'POST', res: { 'content-type': 'application/json' } });
  ok(post.status === 200 && !post.h.get('last-modified'), 'the feedback route passes untouched');
  const bare = await hit({ res: { etag: null }, req: { 'if-modified-since': lm } });
  ok(bare.status === 200 && !bare.h.get('last-modified'), 'a page with no ETag passes untouched and never claims a 304');
  ok((await hit({ status: 404 })).status === 404, 'a missing page stays missing');
  for (const [from, want] of [['/quiz', '/atuned-quiz'], ['/quiz/', '/atuned-quiz'], ['/Quiz?a=1&b=2', '/atuned-quiz?a=1&b=2']]) {
    const r = await hit({ at: from });
    ok(r.status === 302 && r.h.get('location') === want && Object.keys(F.SAFE).every(k => r.h.get(k) === F.SAFE[k]), from + ' goes to ' + want + ', ' + r.status + ' ' + r.h.get('location'));
  }
  for (const p of ['/atuned-quiz', '/', '/quizzes', '/toString']) { const r = await hit({ at: p }); ok(r.status === 200 && r.text === 'the app', p + ' is answered as itself, ' + r.status); }
  /* what every answer says about safety, 25 December: a page, its 304, the board, a refusal and the feedback route alike */
  const safe = h => { const bad = Object.keys(F.SAFE || {}).filter(k => h.get(k) !== F.SAFE[k]); return !!F.SAFE && !bad.length && !h.get('access-control-allow-origin'); };
  const star = { 'access-control-allow-origin': '*' };
  for (const [what, o] of [['a page', { res: star }], ['a 304', { res: star, req: { 'if-modified-since': lm } }], ['the status board', { res: Object.assign({ 'cache-control': 'no-store' }, star) }], ['a missing page', { status: 404, res: star }], ['the feedback route', { method: 'POST', res: Object.assign({ 'content-type': 'application/json' }, star) }]])
    ok(safe((await hit(o)).h), what + ' is reached encrypted only, framed by nobody else and read by no other site');
  const many = new Set(); for (let i = 0; i < 2000; i++) many.add(F.lmOf('"' + require('crypto').createHash('md5').update('b' + i).digest('hex') + '"'));
  ok(many.size >= 1999, 'two thousand builds, two thousand dates but for one at most, ' + many.size);

  /* the headers file, as Pages reads it: a path, then its indented headers */
  const rules = {}; let at = '';
  fs.readFileSync(path.join(ROOT, 'site', '_headers'), 'utf8').split('\n').forEach(l => {
    if (!l.trim() || l[0] === '#') return;
    if (/^\S/.test(l)) rules[at = l.trim()] = []; else rules[at].push(l.trim()); });
  ok(['/status', '/status.html'].every(p => (rules[p] || []).some(l => /^Cache-Control: .*no-store/.test(l))), 'site/_headers keeps the status board out of every cache');
  const cached = Object.keys(rules).filter(p => rules[p].some(l => /^cache-control:/i.test(l) && (maxAge(l) || /immutable|no-transform/i.test(l))));
  ok(!cached.length, 'and gives no page a max-age, which would strand a tester on an old build, or no-transform, which would send the app uncompressed; found ' + JSON.stringify(cached));
  for (const w of ['trunk-ship.yml', 'deploy.yml']) {
    const y = fs.readFileSync(path.join(ROOT, '.github', 'workflows', w), 'utf8');
    ok(y.includes('cp site/_headers deploy/_headers'), w + ' publishes site/_headers');
  }
}

const i = process.argv.indexOf('--live');
(i > 0 ? live((process.argv[i + 1] || 'https://atuned.world').replace(/\/$/, '')) : local())
  .then(done, e => { ok(false, 'the gate itself threw, ' + (e && e.stack || e)); done(); });
