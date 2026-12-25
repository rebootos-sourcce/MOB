#!/usr/bin/env node
/* ============================================================
   THE FAULT NOTE GATE. 25 December. Headless, no network.

     node tests/faultnote.js

   Runs the guard's own script (atuned_src/shell/guard.html) in a small page
   made here, throws at it what a person's story could be inside of, and reads
   what it would have sent. It holds: the note is off; on, it is seven fixed
   fields and nothing else; no word of a story, a profile or an address gets
   into it by any road; only our own code on our own site; once a place, three
   at most. And that the Privacy page and the switch say the same thing.
   ============================================================ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('  FAIL ' + m); } };

const GUARD = read('atuned_src/shell/guard.html');
const SRC = GUARD.slice(GUARD.indexOf('<script>') + 8, GUARD.indexOf('</script>'));
const HERE = 'https://atuned.world/atuned';
const STORY = 'I sat in the car and Marguerite never called me back';
const CHROME = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';

/* one opening of the page. on turns the switch, and nothing else is changed */
function open(o) {
  o = Object.assign({ on: true, url: HERE + '?dev=1#r=' + encodeURIComponent(STORY), ua: CHROME, booted: true, tab: 3 }, o);
  const u = new URL(o.url), sent = [], hear = {}, attr = { 'data-build': 'v6157 4d4c275c 2026-12-25 08:47' };
  if (o.booted) attr['data-boot'] = 'ok';
  const el = () => ({ style: {}, appendChild() {}, setAttribute() {}, children: [] });
  const w = { location: { protocol: u.protocol, hostname: u.hostname, origin: u.origin, pathname: u.pathname, href: u.href },
    navigator: { userAgent: o.ua }, console: { warn() {} }, timers: [], setTimeout: f => { w.timers.push(f); return 0; },
    addEventListener: (t, f) => (hear[t] = hear[t] || []).push(f),
    fetch: (to, init) => { sent.push({ to, init, note: JSON.parse(init.body) }); return Promise.reject(new Error('offline')); },
    document: { readyState: 'complete', documentElement: Object.assign(el(), { getAttribute: k => attr[k] || null, setAttribute: (k, v) => { attr[k] = v; } }),
      createElement: el, getElementById: () => null, addEventListener() {}, body: el() },
    S: { tab: o.tab, story: STORY }, CURP: { nm: 'Marguerite', story: STORY } };
  w.window = w; w.top = w;
  let code = SRC;
  if (o.on) { if (code.split('var FAULT_SEND=false;').length !== 2) throw new Error('the switch is not where this gate looks for it'); code = code.replace('var FAULT_SEND=false;', 'var FAULT_SEND=true;'); }
  vm.runInNewContext(code, w);
  const fire = (t, e) => (hear[t] || []).forEach(f => f(e));
  return { sent, w, hear, attr,
    err: (error, line, col, file) => fire('error', { message: 'Uncaught ' + error, error, filename: file === undefined ? o.url.split('#')[0] : file, lineno: line, colno: col }),
    rej: reason => fire('unhandledrejection', { reason }) };
}
const mk = (name, message, stack) => ({ name, message, stack: name + ': ' + message + '\n' + (stack || '    at ' + HERE + ':10:2'), toString: () => name + ': ' + message });
const KEYS = 'browser,build,col,kind,line,page,stage';
const clean = p => !/Marguerite|car and|called|I sat|dev=1|#r=/i.test(JSON.stringify(p.sent.map(x => [x.to, x.init])));

/* ---- it is off ---- */
{ const p = open({ on: false }); p.err(mk('TypeError', STORY), 12, 3); p.rej(mk('Error', STORY)); p.w.__bootOk(['x']);
  ok(p.sent.length === 0, 'switched off, a fault sends nothing');
  ok((p.hear.error || []).length === 1 && (p.hear.unhandledrejection || []).length === 1, 'and nothing extra is listening'); }

/* ---- on, one fault ---- */
{ const p = open(); p.err(mk('TypeError', 'Cannot read properties of undefined (reading \'' + STORY + '\')'), 41022, 17);
  const s = p.sent[0] || { init: { headers: {} }, note: {} };
  ok(p.sent.length === 1 && Object.keys(s.note).sort().join() === KEYS, 'one fault is one note of seven fields, ' + Object.keys(s.note).sort());
  ok(JSON.stringify(s.note) === '{"build":"v6157 4d4c275c","kind":"TypeError","line":41022,"col":17,"stage":"use","page":3,"browser":"Chrome 140"}', 'and each one is what it should be, ' + JSON.stringify(s.note));
  ok(s.init.credentials === 'omit' && s.init.referrerPolicy === 'no-referrer' && Object.keys(s.init.headers).join() === 'content-type', 'no cookie, no sign in and no page address go with it');
  ok(clean(p), 'the word that broke the code is not in it'); }

/* ---- every road a story could take ---- */
{ const T = [
    ['a parser quoting the story', p => p.err(mk('SyntaxError', 'Unexpected token \'I\', "' + STORY + '" is not valid JSON'), 9, 9)],
    ['an error named with the story', p => p.err(mk(STORY, STORY), 9, 9)],
    ['a thrown story and no error at all', p => p.err(STORY, 9, 9)],
    ['a function whose name was typed', p => p.rej(mk('Error', 'x', '    at Object.' + STORY + ' (' + HERE + ':77:8)'))],
    ['a refused promise quoting the story', p => p.rej(mk('TypeError', STORY + ' ' + HERE + ':1:1', '    at f (' + HERE + '?dev=1:88:4)'))],
    ['a promise refused with the story itself', p => p.rej(STORY)],
    ['an error that throws when read', p => p.rej({ get stack() { throw new Error(STORY); }, get name() { throw new Error(STORY); } })],
    ['numbers that are not numbers', p => p.err(mk('Error', 'x'), STORY, STORY)],
    ['a build stamp that was changed', p => { p.attr['data-build'] = STORY; p.err(mk('Error', 'x'), 5, 5); }],
    ['a page number that is not one', p => { p.w.S.tab = STORY; p.err(mk('Error', 'x'), 5, 5); }],
    ['a browser that calls itself the story', null]];
  for (const [what, f] of T) {
    const p = open(f ? {} : { ua: STORY }); let threw = '';
    try { f ? f(p) : p.err(mk('Error', 'x'), 5, 5); } catch (e) { threw = String(e); }
    ok(!threw && clean(p) && p.sent.every(x => Object.keys(x.note).sort().join() === KEYS), what + ' puts no word in the note ' + threw + JSON.stringify(p.sent.map(x => x.note)));
  }
  const p = open(); p.rej(mk('TypeError', STORY + ' ' + HERE + ':1:1', '    at f (' + HERE + '?dev=1:88:4)'));
  ok(p.sent.length === 1 && p.sent[0].note.line === 88 && p.sent[0].note.col === 4, 'a refused promise is placed by its stack and never by its message, ' + JSON.stringify(p.sent.map(x => x.note)));
  const q = open(); q.rej({ name: 'TypeError', message: STORY, stack: 'f@' + HERE + ':90:6\ng@' + HERE + ':1:1' });
  ok(q.sent.length === 1 && q.sent[0].note.line === 90, 'Firefox and Safari write a stack another way and it is read too'); }

/* ---- only ours, only here, only a few ---- */
{ const p = open(); p.err(mk('Error', 'x'), 1, 1, 'chrome-extension://abc/inpage.js'); p.err(mk('Error', 'x'), 0, 0, ''); p.err(mk('Error', 'x'), 1, 1, 'https://atuned.world/other');
  p.rej(mk('Error', 'x', '    at chrome-extension://abc/inpage.js:1:1'));
  ok(p.sent.length === 0, 'an extension\'s fault, or one with no address, is not sent');
  for (const url of ['file:///home/me/atuned.html', 'http://localhost:8080/source.html', 'http://atuned.world/atuned', 'https://atuned-2lw.pages.dev/atuned', 'https://atuned.world.example.com/atuned']) {
    const q = open({ url }); q.err(mk('Error', 'x'), 4, 4); if (q.w.__fault) q.w.__fault('Part', 0, 0); ok(q.sent.length === 0, 'nothing is sent from ' + url); }
  const r = open(); for (let i = 0; i < 50; i++) r.err(mk('Error', 'x'), 4, 4); ok(r.sent.length === 1, 'the same fault fifty times is one note, ' + r.sent.length);
  for (let i = 5; i < 50; i++) r.err(mk('Error', 'x'), i, 4); ok(r.sent.length === 3, 'and three is the most one opening sends, ' + r.sent.length); }

/* ---- the start up ---- */
{ const p = open({ booted: false, tab: undefined }); delete p.w.S; p.err(mk('ReferenceError', 'x is not defined'), 700, 2);
  ok(p.sent.length === 1 && p.sent[0].note.stage === 'start' && p.sent[0].note.page === 0, 'a fault before the app has started says so, with no page');
  const q = open({ booted: false }); q.w.__bootOk(['the story rail: ' + STORY]);
  ok(q.sent.length === 1 && q.sent[0].note.kind === 'Part' && q.sent[0].note.stage === 'start' && clean(q), 'a part that did not start is counted and not described');
  const r = open({ booted: false }); r.w.timers.forEach(f => f());
  ok(r.sent.length === 1 && r.sent[0].note.kind === 'Stopped', 'and a start up that never finished is said once, ' + JSON.stringify(r.sent.map(x => x.note))); }

/* ---- browsers, by their own names ---- */
for (const [ua, want] of [[CHROME, 'Chrome 140'], [CHROME + ' Edg/141.0.0.0', 'Edge 141'],
  ['Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.0 Mobile/15E148 Safari/604.1', 'Safari 19'],
  ['Mozilla/5.0 (X11; Linux x86_64; rv:145.0) Gecko/20100101 Firefox/145.0', 'Firefox 145'], ['curl/8', 'Other 0']]) {
  const p = open({ ua }); p.err(mk('Error', 'x'), 4, 4); ok(p.sent[0] && p.sent[0].note.browser === want, want + ', ' + (p.sent[0] && p.sent[0].note.browser)); }

/* ---- the address, and the page that tells people ---- */
const api = /var AUTH_API='([^']+)'/.exec(read('atuned_src/ui/auth.js')), to = /var FAULT_TO='([^']+)'/.exec(SRC);
ok(api && to && to[1] === api[1] + '/v1/crash', 'the note goes to the app\'s own server and nowhere else');
const says = read('PRIVACY-POLICY.md'), off = /var FAULT_SEND=false;/.test(SRC), block = (/\*\*If the app breaks\.\*\*[^\n]*/.exec(says) || [''])[0];
ok(!!block && read('funnel/privacy.html').includes('If the app breaks.'), 'the Privacy page has the section, in the document and on the page');
ok(off === /switched off today and nothing is sent/.test(block), 'and it says off exactly while the switch is off');

console.log('\n===== ' + pass + ' passed, ' + fail + ' failed =====');
process.exit(fail ? 1 : 0);
