#!/usr/bin/env node
/* ============================================================
   A SPOKEN TURN SENDS NO PREFLIGHT. node tests/talkpreflight.js

   Voice timing, fast and interruptible, 18 December. Every spoken turn makes
   two POSTs to the Worker: the model reply (authTalk2, or authTalk on a v1
   server) and the voice (authVoice). Each went out as application/json,
   which a browser may not send cross origin without first asking OPTIONS,
   and with no max age on the answer it asked again every turn. That is one
   extra round trip before each call, measured at 0.20 to 0.26 s from the
   build sandbox against the live Worker.

   A text/plain body is a CORS simple request: no OPTIONS at all. The Worker
   reads the body with req.json(), which does not look at the type, and it
   refuses a file copy (origin "null") on all four talk and voice routes
   before reading anything (reboot-os test/latency.test.mjs holds both).

   This gate stands a real server on a second origin and a real Chromium on
   the first, so CORS is the browser's own and not a reading of the code:

     1. the signed out model call, both versions, and the signed out voice
        call reach the server with no OPTIONS before them, as text/plain,
        carrying exactly the JSON they always did;
     2. a signed in voice call still carries its session, so it still asks
        OPTIONS first: the change takes no header off a call that needs one;
     3. the replies still read: a line comes back, the audio comes back.

   Checked against a known bad case first: on the build before this change
   section 1 fails and section 2 passes.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const FILE = process.env.ATUNED_FILE ? path.resolve(process.env.ATUNED_FILE) : path.join(ROOT, 'source.html');
const CHROME = process.env.CHROME || chromium.executablePath();

let PASS = 0, FAIL = 0;
const ok = (c, m) => { if (c) { PASS++; console.log('  ok    ' + m); } else { FAIL++; console.log('  FAIL  ' + m); } };

function listen(handler) {
  const srv = http.createServer(handler);
  return new Promise(res => srv.listen(0, '127.0.0.1', () => res({ srv, port: srv.address().port })));
}

(async () => {
  const html = fs.readFileSync(FILE);
  const page0 = await listen((q, r) => {
    if (q.url.split('?')[0] === '/source.html') { r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(html); }
    else { r.writeHead(404); r.end(); }
  });
  const seen = [];
  let pageOrigin = '';
  const api = await listen((q, r) => {
    let body = '';
    q.on('data', d => body += d);
    q.on('end', () => {
      seen.push({ method: q.method, path: q.url, type: q.headers['content-type'] || '', auth: q.headers['authorization'] || '', body });
      const cors = { 'access-control-allow-origin': pageOrigin, 'access-control-allow-headers': 'authorization, content-type',
        'access-control-allow-methods': 'GET, POST, OPTIONS' };
      if (q.method === 'OPTIONS') { r.writeHead(204, cors); r.end(); return; }
      let j = {}; try { j = JSON.parse(body); } catch (e) { j = null; }
      if (q.url === '/v1/voice/synthesize') { r.writeHead(j ? 200 : 400, { ...cors, 'content-type': 'audio/mpeg' }); r.end(Buffer.alloc(64, 1)); return; }
      if (q.url === '/v1/talk/reply') { r.writeHead(j ? 200 : 400, { ...cors, 'content-type': 'application/json' }); r.end(JSON.stringify({ line: 'Your jaw held it.', left: 9 })); return; }
      if (q.url === '/v2/talk/reply') { r.writeHead(j ? 200 : 400, { ...cors, 'content-type': 'application/json' });
        r.end(JSON.stringify({ version: 2, identityVersion: j && j.identityVersion, text: 'Your jaw held it.', act: j && j.act, left: 9 })); return; }
      r.writeHead(404, cors); r.end();
    });
  });
  const browser = await chromium.launch({ executablePath: CHROME });
  try {
    const page = await (await browser.newContext({ serviceWorkers: 'block' })).newPage();
    const url = 'http://localhost:' + page0.port + '/source.html';
    pageOrigin = 'http://localhost:' + page0.port;
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 20000 }).catch(() => {});
    const API = 'http://127.0.0.1:' + api.port;
    const of = p => seen.filter(s => s.path === p);

    console.log('\n=== 1. signed out: no OPTIONS before the model or the voice ===');
    const out = await page.evaluate(async API => {
      AUTH_API = API; AUTH_S = null; AUTH_READ = true;
      const t2 = await authTalk2('My jaw was tight.', 'say', [], undefined, 'OpenAI');
      const t1 = await authTalk('My jaw was tight.', 'say', undefined, 'OpenAI');
      const v = await authVoice('Your jaw held it.', 'peer');
      return { t2: t2.ok && t2.line, t1: t1.ok && t1.line, v: v.ok && v.blob && v.blob.size };
    }, API);
    for (const p of ['/v2/talk/reply', '/v1/talk/reply', '/v1/voice/synthesize']) {
      const all = of(p), post = all.filter(s => s.method === 'POST');
      ok(all.length && !all.some(s => s.method === 'OPTIONS'), p + ' went out with no OPTIONS before it (' + all.map(s => s.method).join(', ') + ')');
      ok(post.length === 1 && /^text\/plain/i.test(post[0].type), p + ' was sent as text/plain (' + (post[0] && post[0].type) + ')');
      let j = null; try { j = JSON.parse(post[0] && post[0].body); } catch (e) {}
      ok(j && typeof j.text === 'string' && j.text.length > 0 && typeof j.device === 'string', p + ' carried the same JSON body, text and device code');
      ok(post.length === 1 && !post[0].auth, p + ' carried no session');
    }
    ok(out.t2 === 'Your jaw held it.', 'the v2 reply still reads: ' + out.t2);
    ok(out.t1 === 'Your jaw held it.', 'the v1 reply still reads: ' + out.t1);
    ok(out.v === 64, 'the voice audio still reads, ' + out.v + ' bytes');

    console.log('\n=== 2. signed in: the voice keeps its session, so it keeps its preflight ===');
    seen.length = 0;
    const v2 = await page.evaluate(async () => {
      AUTH_S = { token: 'session_test_only', email: 'a@b.test', accountId: null }; AUTH_READ = true;
      const v = await authVoice('Your jaw held it.', 'peer');
      AUTH_S = null;
      return v.ok && v.blob && v.blob.size;
    });
    const sv = of('/v1/voice/synthesize'), sp = sv.filter(s => s.method === 'POST');
    ok(sp.length === 1 && sp[0].auth === 'Bearer session_test_only', 'the signed in voice call carried its session');
    ok(sv.some(s => s.method === 'OPTIONS'), 'and asked OPTIONS first, as a call with a session must');
    ok(sp.length === 1 && !/"device"/.test(sp[0].body), 'and sent no device code beside the session');
    ok(v2 === 64, 'and its audio still reads');
  } finally { await browser.close(); page0.srv.close(); api.srv.close(); }
  console.log('\n' + PASS + ' passed, ' + FAIL + ' failed');
  process.exitCode = FAIL ? 1 : 0;
})().catch(e => { console.error(e); process.exitCode = 1; });
