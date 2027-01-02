#!/usr/bin/env node
/* ============================================================
   TWO WAYS TO UNDERSTAND, ONE WAY TO ACT, 24 December (CQ design D2).
   node tests/hubwants.js

   A request the fixed list misses goes to the reply model, and the reply may
   name one thing this app can do (wants). Real Chromium, the network shut, and
   a stand in model that names whatever it is told to name.

   SENT       names only, clean, never a delete, and only to a server that says
              it reads them
   A READ     the card answers and the model's own sentence is dropped
   A JOB      one short question. A yes stages it, a no ends it for this talk
   NEVER ACTS every name in turn, several times over, and the record, the
              receipts and the browser's store are byte for byte what they were
   IGNORED    an unknown or a malformed name, an older server, a story being
              told, the safety door, a release on the screen
   A NO       a guess the model worded is kept as turned down

   Red first on 5fedbfb7e, 21 checks: no request carries a name and no reply is read for one.

        NODE_PATH=<playwright> node tests/hubwants.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' }, identityVersion: 'source-identity-1',
  conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'stand-in', brief: true, briefRevision: 'person-brief-2', wantsRevision: 'talk-wants-1' };
/* CHANGED 28 December: a reply that asks nothing, or one bare question after something heavy, is now stood in for (the
   owner: never left hanging, srcStandIn). The stand in model says two sentences and asks, so it is used as it is */
const MODEL = 'Sure, I have that right here. What would you like first?';

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const sent = []; let reply = MODEL, wants, caps = CAPS;
  await cx.route(/\.workers\.dev\/v[12]\/voice\//, r => r.request().method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: CORS }) : r.fulfill({ status: 404, headers: CORS, body: '{}' }));
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, r => {
    const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (!/reply$/.test(rq.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(caps) });
    const b = JSON.parse(rq.postData()); sent.push(b);
    return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(Object.assign({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1',
      act: b.act, requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 500, text: reply, line: reply, claims: [] }, wants === undefined ? {} : { wants })) }).catch(() => {}); });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await p.waitForTimeout(500);
  const fresh = () => p.evaluate(() => {
    if (RUN.open) relClose(); HUB.armed = null; HUB.story = null; HUB.done = null;
    if (!window.ONE) { loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'hubwants'; o.name = 'Zofia'; delete o.ex; delete o.example; delete o.showonly; o.story = { text: '', entries: [] }; PROFILES.push(o); window.ONE = o; }
    CURP = window.ONE; CURP.story = { text: '', entries: [] }; loadProfile(CURP); S.who = 0; ST_TEXT = ''; srcFresh(); setTab(TAB.STORY); render(); /* past the first press's explanation, which tests/releasetalk.js holds */ hrFirst(); });
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true, localHistory: true, shareHistory: true }, at: new Date().toISOString() }; });
  await fresh(); await p.waitForTimeout(300);
  /* one typed turn the list does not know; {body, shown, heard} */
  const ODD = ['could we get this stuff moving somehow', 'you know the thing from before', 'the one we talked about I guess', 'just do that for me then', 'that number thing'];
  let k0 = 0;
  const turn = async (t, w, r) => { const k = sent.length; wants = w; reply = r || MODEL; t = t || ODD[k0++ % ODD.length] + ' ' + k0;
    await p.evaluate(t => { SRC_CDRAFT = t; srcChatSend(); }, t);
    for (let i = 0; i < 250 && sent.length === k; i++) await p.waitForTimeout(40);
    await p.waitForFunction(() => !SRC_MODEL.pending, null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(60);
    return { went: sent.length > k, body: sent.length > k ? sent[sent.length - 1] : {}, shown: await p.evaluate(() => { const r = SRC_CHAT[SRC_CHAT.length - 1]; return r && r.w === 'src' ? r.q : ''; }),
      armed: await p.evaluate(() => HUB.armed && HUB.armed.kind), tab: await p.evaluate(() => S.tab) }; };
  const hub = t => p.evaluate(t => { const s = stSrcSpeak, out = []; stSrcSpeak = l => { out.push(String(l)); return false; }; const hit = hubTry(t); stSrcSpeak = s; return { hit, line: out.join(' '), armed: HUB.armed && HUB.armed.kind }; }, t);
  /* everything a job could write: the whole profile, the whole browser store and
     the receipts. What every ordinary turn writes is taken out, seen first on a
     turn with no wants: when it was last saved, the talk's own draft, and the
     ledger of where a talk left off */
  const record = () => p.evaluate(() => {
    const plain = c => { c = JSON.parse(JSON.stringify(c)); delete c.updated; if (c.story) { delete c.story.reply; delete c.story.text; delete c.story.draft; } return c; };
    const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); }
    delete o['source.profiles.saved']; delete o['source.profiles.stamp']; delete o['source.profiles.threads']; delete o['source.tab'];
    Object.keys(o).forEach(k => { if (/srcModelMonth/.test(k + o[k].slice(0, 200))) delete o[k]; });
    if (o['source.profiles']) o['source.profiles'] = JSON.parse(o['source.profiles']).map(plain);
    return JSON.stringify([plain(CURP), o, rcptRead(), RUN.open && !(RUN.qrReady && !RUN.qrReady.going)]); });

  /* where two of those differ, so a failure names what was written */
  const differ = (a, b) => { const out = []; const go = (x, y, at) => { if (JSON.stringify(x) === JSON.stringify(y)) return;
    if (x && y && typeof x === 'object' && typeof y === 'object') new Set(Object.keys(x).concat(Object.keys(y))).forEach(k => go(x[k], y[k], at + '/' + k)); else out.push(at + ' ' + String(JSON.stringify(x)).slice(0, 60) + ' to ' + String(JSON.stringify(y)).slice(0, 60)); };
    go(JSON.parse(a), JSON.parse(b), ''); return out.join(' ; '); };

  /* a cold page answers its own first turns until the server's list of what it
     can do has come back, so nothing is read until one reply has: on a loaded
     machine the first check failed on that wait and on nothing CQ did */
  for (let i = 0; i < 5 && !sent.length; i++) await turn(null, 'none');
  await fresh();

  g('SENT · names only, and only to a server that reads them');
  const a = await turn(), names = a.body.abilities || [];
  ok(names.length > 10 && names.length <= 48 && names.every(x => /^[A-Za-z0-9][A-Za-z0-9.-]{0,39}$/.test(x)) && new Set(names).size === names.length, names.length + ' clean names: ' + names.join(' '));
  ok(!names.some(x => /delete|erase|remove/i.test(x)) && !/zofia/i.test(names.join(' ')), 'no delete, and nothing about the person');
  ok(a.shown === MODEL, 'a reply with no wants is used as it is: ' + a.shown);
  const kinds = await p.evaluate(() => typeof cqNets === 'function' ? cqNets().map(x => ({ name: x.name, offer: x.offer || '', job: cqAsk(x.intent).ask.kind === 'job' })) : []);
  ok(kinds.length === names.length && kinds.filter(x => x.job).length >= 3 && kinds.filter(x => x.job).every(x => /^[^?]{3,40}\?$/.test(x.offer)), 'every job is offered in one short question: ' + kinds.filter(x => x.offer).map(x => x.offer).join(' '));

  g('A READ · the page is the truth');
  {
    await fresh(); const say = await p.evaluate(() => { const c = cqCard('record').read; return { cq: c.cq().say, dq: c.dq().say, heavy: c.heaviest().say }; });
    const b = await turn('so how together am I looking then', 'cq-score', 'Your CQ is 99 percent, amazing.');
    ok(b.shown === say.cq && b.armed === null, 'the card answers and the model\'s number is gone: ' + b.shown);
    const c = await turn('and the other number', 'dq-score', 'It is about 4.'); ok(c.shown === say.dq, 'again: ' + c.shown);
    const d = await turn(); ok((d.body.recent || []).some(x => x.speaker === 'me' && x.text === say.dq), 'and the next request holds what CQ really said');
  }

  g('A JOB · offered once, staged by a yes, ended by a no');
  {
    await fresh(); const was0 = await record(); await turn(null, 'none'); await fresh(); const was = await record();
    ok(was === was0, 'an ordinary turn leaves the record as this test reads it: ' + differ(was0, was));
    let r = await turn('can we clear this fast somehow', 'quick-release', 'Done, I ran it for you.');
    ok(r.shown === 'Want a quick release?' && r.armed === 'ask', 'one short question, and the claim is gone: ' + r.shown);
    let y = await hub('yes'); /* CHANGED 31 December: what is released is named first, and the size answers both */
    ok(y.hit && /(?:we\u2019re releasing|let that (?:one )?go)\?$/.test(y.line) && y.armed === 'relwhat', 'the yes only opens a question, and it names what would be released: ' + y.line);
    y = await hub('20'); ok(/Start\?$/.test(y.line) && y.armed === 'qr', 'and nothing runs until Start? is answered: ' + y.line);
    y = await hub('no'); ok(y.line === 'Okay. Nothing has started.', 'a no there ends it: ' + y.line);
    await fresh(); { const w = await record(); ok(w === was, 'and nothing was written: ' + differ(was, w)); }
    await turn('I am so angry at my brother', 'none'); r = await turn('okay so get it out of me', 'quick-release'); y = await hub('20');
    ok(r.armed === 'ask' && /^That's .*anger.*up to 20 lines\.(?: I'll keep your story first\.)? This is a release\. Get comfortable .*Say yes when you're ready\. Start\?$/.test(y.line) && y.armed === 'qr', 'it is about the feeling just named, and a size is a yes to the offer and still not to Start: ' + y.line); await hub('no'); await fresh();
    r = await turn(null, 'quick-release'); y = await hub('no thanks'); ok(r.armed === 'ask' && y.hit && y.line === 'Okay.' && !y.armed, 'a no to the offer: ' + y.line);
    r = await turn(null, 'quick-release'); ok(r.shown === MODEL && r.armed === null && (r.body.abilities || []).length > 5 && r.body.abilities.indexOf('quick-release') < 0, 'it is not offered again in that talk: ' + r.shown);
    await fresh(); r = await turn(null, 'quick-release'); ok(r.armed === 'ask', 'a new talk may offer it');
    r = await turn('actually I was thinking about my sister today', 'none'); y = await hub('yes'); ok(r.armed === null && !y.hit, 'a yes two turns later starts nothing');
    r = await turn(null, 'new-affirmation', 'I added one to your ritual.'); y = await hub('yes'); ok(r.shown === 'Want a new affirmation?' && y.armed === 'aff', 'an affirmation is composed on the yes and still asks: ' + y.line);
    y = await hub('no'); r = await turn(null, 'open-settings'); ok(!r.armed && r.tab === await p.evaluate(() => TAB.SETTINGS), 'a page opens at once, nothing to save: ' + r.shown); await fresh();
    { const w = await record(); ok(w === was, 'still nothing written: ' + differ(was, w)); }
  }

  g('NEVER ACTS · every name in turn, no yes');
  {
    await fresh(); let was = await record(); const bad = [];
    for (const x of kinds) { const r = await turn(null, x.name, 'Done, I saved it and started it for you.');
      const opened = x.offer && !x.job;   /* a page opened by hand keeps where the person is too */
      const now = await record(); if (opened) was = now; else if (now !== was) bad.push(x.name + ' wrote ' + differ(was, now)); if (!r.went) bad.push(x.name + ' never asked');
      const asks = x.offer && x.job;
      /* one read ends in a question: what to work on asks "now or later?" and saves only on their yes (tests/questpage.js) */
      const q = x.name === 'what-to-work-on' && r.armed === 'qpick';
      if (asks ? r.shown !== x.offer || r.armed !== 'ask' : !r.shown || /^Done/.test(r.shown) || (r.armed && !q)) bad.push(x.name + ' said ' + r.shown);
      if (asks && await p.evaluate(() => S.tab !== TABREAL(TAB.STORY) || RUN.open || !!HUB.story)) bad.push(x.name + ' moved something');
      if (!asks && x.offer) await fresh(); }
    ok(kinds.length > 10 && !bad.length, kinds.length + ' names, nothing written, nothing started: ' + bad.join(' | '));
    ok(await p.evaluate(() => !document.querySelector('#hubcard') || !HUB.armed || HUB.armed.kind === 'ask'), 'only an offer is ever waiting');
  }

  g('DELETING · asks first');
  {
    await fresh();
    const rows = () => p.evaluate(() => thrRows(CURP.id).filter(r => /boss/.test(r.p)).length);
    await p.evaluate(() => thrRecord(CURP.id, [{ id: 't1', p: 'the boss thing', a: 'pluck' }], { now: Date.now(), own: true }));
    let y = await hub('stop bringing up the boss thing');
    ok(/forget it for good\?$/.test(y.line) && y.armed === 'quiet' && await rows() === 1, 'quiet at once, nothing deleted without a yes: ' + y.line);
    y = await hub('yes'); ok(await rows() === 0 && /forgotten/.test(y.line), 'and gone on the yes: ' + y.line);
    y = await hub('stop bringing up the garden'); ok(!y.armed && /won.t bring that up/.test(y.line), 'nothing kept, nothing to ask: ' + y.line);
    await fresh();
    await p.evaluate(() => memSave(function (q) { return memKeep(q, { k: 'person', p: 'Dana', r: 'sister' }, Date.now()); }));
    const kept = () => p.evaluate(() => memOf(CURP).kept.length);
    let r = await turn('please forget my sister', 'none'); ok(/forget that for good\?$/.test(r.shown) && await kept() === 1, 'a kept memory is asked about first: ' + r.shown);
    r = await turn('yes', 'none'); ok(await kept() === 0 && /gone/.test(r.shown), 'and gone on the yes: ' + r.shown);
  }

  g('IGNORED · used as today');
  {
    await fresh();
    for (const w of ['delete-story', 'del', 'delete', 'release', 'Quick-Release', '', 'none', 7, null, { a: 1 }, ['quick-release'], '__proto__', 'constructor']) { const r = await turn(null, w); /* CHANGED 28 December: deep in a talk the model's question may be cut and another put behind its words; the words are still the model's */ if (r.shown.indexOf(MODEL.split('. ')[0] + '.') !== 0 || r.armed) ok(false, 'wants ' + JSON.stringify(w) + ' was taken: ' + r.shown); }
    ok(true, 'an unknown or a malformed name leaves the reply as it is');
    await fresh(); await hub('let me tell you a story'); let r = await turn('he came home late and shouted at us', 'quick-release');
    ok(!('abilities' in r.body) && r.shown === MODEL && !r.armed, 'inside a story nothing is sent or offered: ' + r.shown);
    await p.evaluate(() => { HUB.story = null; }); await fresh();
    await p.evaluate(() => { window.QR = qpgIds; }); await hub('run a quick release'); await hub('20');
    r = await p.evaluate(() => ({ open: RUN.open, n: typeof hubAbilities === 'function' ? hubAbilities().length : -1, w: typeof hubWant === 'function' ? hubWant('cq-score', ['cq-score']) : 'none' }));
    ok(r.open && r.n === 0 && r.w === null, 'with a release on the screen nothing is sent or taken: ' + JSON.stringify(r));
    await fresh();
    r = await p.evaluate(() => { const s = stSafe; stSafe = () => true; const o = { n: typeof hubAbilities === 'function' ? hubAbilities().length : -1, w: typeof hubWant === 'function' ? hubWant('quick-release', ['quick-release']) : 'none', a: HUB.armed }; stSafe = s; return o; });
    ok(r.n === 0 && r.w === null && !r.a, 'under the safety line nothing is sent or taken: ' + JSON.stringify(r));
    /* a server from before this never hears of it */
    caps = Object.assign({}, CAPS); delete caps.wantsRevision; await p.evaluate(() => srcModelProbe(true)); await fresh();
    r = await turn(null, 'quick-release'); ok(r.went && !('abilities' in r.body) && r.shown === MODEL && !r.armed, 'an older server is sent no names, and its reply is used as today: ' + r.shown);
    caps = CAPS; await p.evaluate(() => srcModelProbe(true));
  }

  g('A NO TO A GUESS THE MODEL WORDED');
  {
    await fresh();
    const seat = await p.evaluate(() => { const s = srcPersonBriefNow; srcPersonBriefNow = function () { return window.B = { text: 'x Guesses, not confirmed: What feels heaviest is at the throat.', sure: 'x', parts: [{ k: 'topic', g: 'guess', w: ['the throat'], t: 'throat' }] }; }; window.SPB = s; return 1; });
    /* CHANGED 28 December: a body place they did not name is now cut from a reply (cqDrift), so they name it first */
    let r = await turn('my boss moved the deadline again and my throat went tight', 'none', 'That is a lot to take on. Does the throat feel like the part of it?');
    const q = r.shown; await turn('that is not me', 'none');
    const v = await p.evaluate(() => { srcPersonBriefNow = window.SPB; return SRC_VERDICTS.map(x => [x.seat, x.v]); });
    ok(/throat/.test(q) && v.length === 1 && v[0][0] === 'throat' && v[0][1] === 'no', 'the place the model asked about is turned down, and no other: ' + JSON.stringify([q, v]));
  }
  g('SHOW ME MY SECRETS · the ways it is said, and never inside a story');
  {
    const read = L => p.evaluate(L => L.map(t => (hubIntent(t, {}) || {}).intent || ''), L);
    const yes = ['show me my secrets', 'show me the secrets', 'show my secrets', 'what are my secrets', 'What\u2019s my secret\u2019s?', 'any secrets', 'any secrets for me', 'do I have any secrets', 'open my secrets', 'open the secrets',
      'SeaQ show me my secrets', 'Sea Q, show me my secrets please', 'hey SeaQ, my secrets', 'please show me my secret\u2019s', 'show me my secret panel'];
    const got = await read(yes), missed = yes.filter((t, i) => got[i] !== 'secrets'); ok(!missed.length, 'every way of asking is heard: missed ' + JSON.stringify(missed));
    const no = ['I keep my secrets from my wife', 'she wants to know my secrets and I froze', 'there are no secrets in my family', 'my secrets are eating me', 'any secrets he had went with him', 'show me the secrets my father kept'];
    const bad = await read(no), taken = no.filter((t, i) => bad[i] === 'secrets'); ok(!taken.length, 'a story about secrets stays a story: ' + JSON.stringify(taken));
    const told = await p.evaluate(() => (hubIntent('show me my secrets', { story: true }) || {}).intent || ''); ok(!told, 'and nothing is taken while a story is being told');
  }
  ok(errs.length === 0, 'no page error: ' + JSON.stringify(errs));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
