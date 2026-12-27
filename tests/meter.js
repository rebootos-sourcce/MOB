#!/usr/bin/env node
/* ============================================================
   THE DASHBOARD'S COUNTS, IN A REAL BROWSER. 26 December.

        NODE_PATH=$(npm root -g) node tests/meter.js

   ui/meter.js ships switched off. This holds both halves of that:

     OFF  the build as committed keeps no key, sends no request, draws no
          switch, and the funnel pages carry nothing of it.
     ON   the same build with the one line turned (METER_ON=true, set here)
          counts each thing into the right band, and sends only a code, a
          band number and how many.

   Nothing real is called. The app is served at its own address from the file,
   the server's address answers from a stub in this file, and every other
   request is refused.

   METER_SAVE=file writes the bundles sent, for checking them elsewhere.
   No count is typed into this file. Read the counts off the run.
   ============================================================ */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const SRC = process.env.ATUNED_FILE ? path.resolve(process.env.ATUNED_FILE) : path.join(ROOT, 'source.html');
const OFF_LINE = 'const METER_ON=false;', ON_LINE = 'const METER_ON=true;';
const SITE = 'https://atuned.world', API = 'https://atuned-api.lance-o-powell.workers.dev';

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };

const html = fs.readFileSync(SRC, 'utf8');
ok(html.includes(OFF_LINE) && !html.includes(ON_LINE), 'the build ships with the counts switched off');
const onHtml = html.replace(OFF_LINE, ON_LINE);
/* every bundle of the whole run, read at the end for anything it may not carry */
const EVERY = [];

/* one browser's worth of the site: what was asked of the server is kept */
async function site(browser, app, pages) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const S = { cx, sent: [], reply: 200, errs: [], asked: [] };
  await cx.route('**/*', route => {
    const q = route.request(), u = new URL(q.url());
    if (u.origin === API) {
      S.asked.push(u.pathname);
      if (u.pathname === '/v1/meter' && q.method() === 'POST') {
        const one = { body: q.postData() || '', headers: q.headers() };
        S.sent.push(one); EVERY.push(one);
        if (S.reply === 'gone') return route.abort('internetdisconnected');
        return route.fulfill({ status: S.reply, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: S.reply === 200 ? '{"ok":true}' : '{"error":"no"}' });
      }
      const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
      if (q.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
      if (u.pathname === '/v1/auth/signup') return route.fulfill({ status: 200, contentType: 'application/json', headers: cors, body: JSON.stringify({ token: 'tok-secret-123456', account: { id: 'acct-secret-1', email: 'zebedee@example.com' } }) });
      return route.fulfill({ status: 404, headers: cors, body: '{}' });
    }
    if (u.origin === SITE && u.pathname === '/atuned') return route.fulfill({ status: 200, contentType: 'text/html', body: app });
    if (u.origin === SITE && pages && pages[u.pathname]) return route.fulfill({ status: 200, contentType: 'text/html', body: pages[u.pathname] });
    if (u.origin === 'https://www.reddit.com') return route.fulfill({ status: 200, contentType: 'text/html', body: '<a id="go" href="' + SITE + '/atuned">go</a>' });
    return route.abort();
  });
  S.open = async (url) => {
    const pg = S.pg || (S.pg = await cx.newPage());
    if (!S.hooked) {
      S.hooked = true;
      pg.on('pageerror', e => S.errs.push(String(e && e.message || e)));
      /* a microphone this file speaks into, and a page it can put away */
      await cx.addInitScript(() => {
        window.__vis = 'visible';
        Object.defineProperty(Document.prototype, 'visibilityState', { configurable: true, get: () => window.__vis });
        const SR = function () { window.__sr = this; };
        SR.prototype.start = function () { setTimeout(() => { if (this.onstart) this.onstart(); if (this.onaudiostart) this.onaudiostart(); }, 5); };
        SR.prototype.stop = SR.prototype.abort = function () { setTimeout(() => { if (this.onend) this.onend(); }, 5); };
        window.SpeechRecognition = window.webkitSpeechRecognition = SR;
      });
    }
    await pg.goto(url || SITE + '/atuned', { waitUntil: 'load' });
    if (new URL(pg.url()).pathname === '/atuned') {
      await pg.waitForFunction(() => typeof isBooted === 'function' && isBooted(), null, { timeout: 45000 });
      await pg.waitForTimeout(150);
    }
    return pg;
  };
  S.rows = () => S.sent.reduce((a, s) => a.concat(JSON.parse(s.body).c), []);
  /* how many were sent of one code and band */
  S.got = (code, band) => S.rows().filter(r => r[0] === code && r[1] === band).reduce((a, r) => a + r[2], 0);
  S.of = code => JSON.stringify(S.rows().filter(r => r[0] === code));
  S.clear = () => { S.sent.length = 0; };
  return S;
}
const held = pg => pg.evaluate(() => JSON.parse(localStorage.getItem('source.meter') || 'null'));
const queue = async pg => (await held(pg) || {}).q || {};
const put = async (pg, how) => { await pg.evaluate(h => { window.__vis = h; document.dispatchEvent(new Event('visibilitychange')); }, how || 'hidden'); await pg.waitForTimeout(150); };
const back = pg => put(pg, 'visible');
const expect = (S, code, band, many, what) => ok(S.got(code, band) === many, what + ': ' + code + ' band ' + band + ' x' + many + ' (sent ' + S.of(code) + ')');

/* every word this file feeds the app. None may appear in a request */
const SECRETS = ['Zebedee', 'zebedee', 'shouted', 'ashamed', 'chest', 'Quillon', 'father', 'tok-secret', 'acct-secret', 'example.com'];
const STORY = 'My father Zebedee shouted at me. I felt ashamed in my chest. I could not speak.';

/* ---------------- off ---------------- */
async function off(browser) {
  console.log('off, the build as it ships');
  const S = await site(browser, html);
  const pg = await S.open(SITE + '/atuned?from=podcast');
  await pg.evaluate(t => {
    ST_TEXT = t; ST_PARSED = parseStory(t); stCommit();
    setTab(TAB.RITUAL); setTab(TAB.FIELD);
    ritStartPlan({ steps: [PRACTICE[0].k], days: 7 }, 'x'); ritStop(ritPlans()[0].id);
    const q = questList('main')[0]; questKeep(CURP, questTake(CURP, q.id, q.levels[0].n, { by: 'person' }));
    stMic();
  }, STORY);
  await pg.waitForTimeout(100);
  await pg.evaluate(() => stMic());
  await pg.waitForTimeout(100);
  await put(pg); await back(pg); await S.open();
  ok(S.sent.length === 0, 'off: no request to the counting route');
  const keys = await pg.evaluate(() => Object.keys(localStorage).filter(k => k === 'source.meter' || k === 'source.door'));
  ok(keys.length === 0, 'off: nothing held in the browser (' + keys.join(', ') + ')');
  const sw = await pg.evaluate(() => { accOpen = null; return typeof accPrivacy === 'function' && /id="acshare"/.test(accPrivacy()); });
  ok(!sw, 'off: no switch is drawn');
  ok(!S.errs.length, 'off: no page error ' + S.errs.join(' | '));
  await S.cx.close();
}

/* ---------------- on ---------------- */
async function on(browser) {
  console.log('on, the doors');
  let S = await site(browser, onHtml);
  let pg = await S.open(SITE + '/atuned?from=podcast');
  expect(S, 'door', 1, 1, 'a tagged link');
  expect(S, 'door.tag', 'podcast', 1, 'the tag');
  expect(S, 'gap', 0, 1, 'a first visit');
  await S.open(SITE + '/atuned?from=other-link');
  expect(S, 'door', 1, 1, 'one browser counts for one door');

  /* a website, with a path and a query in its address */
  const W = await site(browser, onHtml);
  await W.cx.addInitScript(() => Object.defineProperty(Document.prototype, 'referrer', { configurable: true, get: () => 'https://www.Reddit.com/r/somewhere/comments/abc?user=zebedee' }));
  await W.open();
  expect(W, 'door', 2, 1, 'another website');
  expect(W, 'door.host', 'reddit.com', 1, 'kept as its name only');
  ok(!W.sent.some(s => /somewhere|comments|user=|zebedee/i.test(s.body)), 'no path and no query is sent');
  await W.cx.close();
  for (const [url, band, what] of [['/atuned?from=share', 3, 'a share'], ['/atuned', 4, 'typed or unknown'], ['/atuned#r=zz', 0, 'from our quiz'],
    ['/atuned?from=a%40b.com', 1, 'a tag that is not a word']]) {
    const D = await site(browser, onHtml);
    await D.open(SITE + url);
    expect(D, 'door', band, 1, what);
    ok(!D.sent.some(s => /b\.com/.test(s.body)), what + ': nothing else of the address is sent');
    await D.cx.close();
  }
  /* a browser that used the app before is not a new one */
  const O = await site(browser, onHtml);
  await O.cx.addInitScript(() => { if (!localStorage.getItem('source.tab')) localStorage.setItem('source.tab', '0'); });
  await O.open(SITE + '/atuned?from=podcast');
  ok(!O.rows().some(r => r[0] === 'door' || r[0] === 'gap'), 'a returning browser is not counted as new (' + JSON.stringify(O.rows()) + ')');
  await O.cx.close();

  console.log('on, a story, a recording and a talk');
  S.clear();
  await pg.evaluate(t => { ST_TEXT = t; ST_PARSED = parseStory(t); const ta = document.getElementById('sttext'); MTR.typed = true; stCommit(); }, STORY);
  ok((await queue(pg))['say.count|1'] === 1, 'three statements saved: band 2 to 3');
  ok((await queue(pg))['say.how|1'] === 1, 'typed');
  ok(S.sent.length === 0, 'a story count waits for the page to be put away');
  const say = async words => { await pg.evaluate(w => { const r = [{ transcript: w, confidence: 0.95 }]; r.isFinal = true; window.__sr.onresult({ resultIndex: 0, results: [r] }); }, words); await pg.waitForTimeout(250); };
  const mic = async () => { await pg.evaluate(() => stMic()); await pg.waitForTimeout(150); };
  await pg.evaluate(() => { setTab(TAB.STORY); });
  await mic();
  ok(await pg.evaluate(() => ST_LISTEN === true && !!MTR.rec), 'the microphone opened');
  await pg.evaluate(() => { MTR.rec.at -= 45000; });
  await say('my father Zebedee shouted at me again');
  await mic();
  let q = await queue(pg);
  ok(q['rec.sec|3'] === 1, '45 seconds: band 31 to 60 (' + JSON.stringify(q) + ')');
  ok(q['rec.end|0'] === 1, 'the words were kept');
  ok(q['talk.turns|0'] === 1 && q['talk.end|0'] === 1, 'one turn, and he said stop (' + JSON.stringify(q) + ')');
  await mic();
  await mic();
  q = await queue(pg);
  ok(q['rec.sec|0'] === 1 && q['rec.end|2'] === 1, 'a press with nothing said: under 5 seconds, nothing heard');
  await pg.evaluate(() => stCommit());
  ok((await queue(pg))['say.how|0'] === 1, 'spoken');
  await mic();
  await pg.evaluate(() => window.__sr.onerror({ error: 'not-allowed' }));
  await pg.waitForTimeout(100);
  ok((await queue(pg))['rec.end|3'] === 1, 'a refused microphone');

  console.log('on, rituals');
  await pg.evaluate(() => {
    ritStartPlan({ steps: [PRACTICE[0].k], days: 7 }, 'x');
    ritStartPlan({ steps: [PRACTICE[1].k], days: 7 }, 'x');
    ritStartPlan({ steps: [PRACTICE[2].k], days: 7 }, 'x');
    ritStop(ritPlans()[0].id);
    ritDelPlan(ritPlans()[1].id); ritPutBack();
    ritSchedWrite(rows => rows.concat([{ id: 'aff', kind: 'aff', on: null, at: '', from: ritDayIso(ritToday0() - 4), days: 30, ex: null, miss: null, ack: null, ans: [] }]));
    ritSchedStop('aff', 'x');
    const walk = (i, j) => { HUB.rit = { q: [0, 1, 2, 3, 4, 5, 6, 7].map(() => ({ say: ['a'] })), i: i, j: j, seq: 0, t: 0 }; ritsayEnd(); };
    walk(0, 0); walk(1, 0); walk(3, 0); walk(5, 0); walk(6, 0); walk(7, 0); walk(8, 0);
  });
  q = await queue(pg);
  ok(q['rit.quit|0'] === 1, 'a ritual stopped on its first day; one deleted and put back is not (' + JSON.stringify(q) + ')');
  ok(q['rit.quit|2'] === 1, 'an affirmation row taken out on day 5: band 4 to 7');
  ok(q['rit.stop|0'] === 1 && q['rit.stop|1'] === 1 && q['rit.stop|2'] === 1 && q['rit.stop|3'] === 1 && q['rit.stop|4'] === 1,
    'a spoken ritual put down, one in each of the five places, and a finished one is none (' + JSON.stringify(q) + ')');

  console.log('on, quests');
  await pg.evaluate(() => {
    const m = questList('main')[0], sides = questList('side');
    const take = questKeep(CURP, questTake(CURP, m.id, m.levels[0].n, { by: 'person' }));
    window.__main = take.run;
    questKeep(CURP, questTurnDown(CURP, sides[0].id, { by: 'person', from: 'rule' }));
    questKeep(CURP, questTake(CURP, sides[1].id, sides[1].levels[0].n, { by: 'person', from: 'rule', start: false }));
    questRestMain({ def: m });
  });
  q = await queue(pg);
  ok(q['quest.answer|0'] === 1, 'a quest started');
  ok(q['quest.answer|3'] === 1, 'a quest turned down');
  ok(q['quest.answer|2'] === 1, 'a quest saved to the rituals');
  ok(q['quest.answer|4'] === 1, 'a quest left unanswered');
  /* the four answers on the card and in SeaQ's ring (questRight) */
  const quits = () => queue(pg).then(x => Object.keys(x).filter(k => /^quest\.quit\|/.test(k)).reduce((a, k) => a + x[k], 0));
  const said = await pg.evaluate(() => {
    const d = questLawDef(CURP, SINAMES[0]);
    const out = [questRight({ def: d }, 'save').ok];
    const id = questRuns(CURP).filter(r => r.q === d.id)[0].id;
    QST_DO.sdelete(id);
    out.push(questRight({ def: questLawDef(CURP, SINAMES[1]) }, 'delete').ok);
    return out;
  });
  q = await queue(pg);
  ok(said.join() === 'true,true' && q['quest.answer|1'] === 1, 'Save is Save, not To ritual (' + said + ' ' + JSON.stringify(q) + ')');
  ok(q['quest.answer|2'] === 1 && q['quest.answer|3'] === 2, 'Delete on an offer is Delete (' + JSON.stringify(q) + ')');
  ok(await quits() === 0, 'deleting a saved quest that never started is not a quit');

  console.log('on, pages, the day and the visit');
  await pg.evaluate(() => { setTab(TAB.FIELD); });
  await pg.evaluate(() => { setTab(TAB.BODY); setTab(TAB.STORY); });
  /* once a day: the reloads above have already taken today's */
  await pg.evaluate(() => { MTR.at -= 5 * 60000; const m = JSON.parse(localStorage.getItem('source.meter')); delete m.snap; localStorage.setItem('source.meter', JSON.stringify(m)); });
  await put(pg);
  expect(S, 'rit.plan', 2, 1, 'two rituals in the plan');
  expect(S, 'quest.on', 1, 1, 'one quest running');
  expect(S, 'say.count', 1, 1, 'what was held is sent when the page is put away');
  ok(Object.keys(await queue(pg)).length === 0, 'nothing is left waiting after a yes');
  await back(pg); await put(pg);
  expect(S, 'rit.plan', 2, 1, 'once a day');
  await back(pg);
  await pg.evaluate(() => { const r = questRun(CURP, window.__main); questKeep(CURP, questCancel(CURP, r.id, { by: 'person' })); });
  ok((await queue(pg))['quest.quit|0'] === 1, 'a quest dropped on its first day');
  await pg.evaluate(() => { const m = questList('side')[0]; mtQuestKept({}, { quests: { runs: [{ id: 'x.1', q: m.id, steps: [{ id: 'completed', act: 'completed', at: new Date().toISOString() }] }] } }); });
  ok((await queue(pg))['quest.done|1'] === 1, 'a side quest finished');
  S.clear();
  await S.open();
  expect(S, 'visit.min', 2, 1, 'five minutes in front: band 4 to 10');
  ok(S.rows().some(r => r[0] === 'page.last'), 'the page the visit ended on (' + S.of('page.last') + ')');
  const body = await pg.evaluate(() => TABREAL(TAB.BODY));
  ok(S.got('page.back', body) >= 1, 'a page left inside five seconds (' + S.of('page.back') + ')');

  console.log('on, days');
  const shift = async (days, more) => {
    await pg.evaluate(([d, more]) => { const m = JSON.parse(localStorage.getItem('source.meter')); const t = pracDay(Date.now());
      m.last = t - d; Object.assign(m, more); if (more.first != null) m.first = t - more.first; delete m.snap; localStorage.setItem('source.meter', JSON.stringify(m)); }, [days, more || {}]);
    S.clear(); await S.open();
  };
  await shift(3, { first: 3, back: 0 });
  expect(S, 'gap', 2, 1, 'three days away');
  expect(S, 'back', 1, 1, 'first return on day 2 to 3');
  ok(S.rows().some(r => r[0] === 'rit.done') === false, 'no plan on that day, no done count');
  await shift(10, { first: 10 });
  expect(S, 'gap', 4, 1, 'ten days away');
  ok(!S.rows().some(r => r[0] === 'back'), 'back is once');
  await pg.evaluate(() => { const t = pracDay(Date.now()); const m = JSON.parse(localStorage.getItem('source.meter'));
    m.days = [t - 7, t - 5, t - 2]; delete m.week; localStorage.setItem('source.meter', JSON.stringify(m)); });
  await shift(2, { first: 7 });
  ok((await queue(pg))['week|3'] === 1 || S.got('week', 3) === 1, 'three days used of the first seven');
  await pg.evaluate(() => { const ps = ritPlans(); ps[0].from = new Date(Date.now() - 3 * 864e5).toISOString(); ritPlanPut(ps); pSave(); });
  await shift(1, {});
  ok((await queue(pg))['rit.done|0'] === 1 || S.got('rit.done', 0) === 1, 'none of the last day\'s plan done');

  console.log('on, a release');
  const open = () => pg.evaluate(() => { const ids = (STV.lastFound || []).slice(0, 3); relOpen(ids.length ? ids.map(x => x.i != null ? x.i : x) : [1, 2, 3]); return { phase: RUN.phase, plan: (RUN.plan || []).length }; });
  await shift(1, {});
  let r = await open();
  ok(r.plan > 0, 'a release opened (' + JSON.stringify(r) + ')');
  await pg.evaluate(() => { RUN.phase = 'run'; RUN.idx = 0; RUN.pass = 3; RUN.halted = true; relCoolDown(); relClose(); });
  ok((await queue(pg))['rel.stop|3'] === 1, 'stopped on the third word (' + JSON.stringify(await queue(pg)) + ')');
  r = await open();
  await pg.evaluate(() => { RUN.phase = 'run'; RUN.idx = RUN.plan.length; RUN.pass = 0; RUN.halted = false; relCoolDown(); relClose(); });
  ok((await queue(pg))['rel.done|1'] === 1, 'a full release finished');
  await pg.evaluate(() => mtRelStop(true, 2));
  ok((await queue(pg))['rel.stop|7'] === 1, 'stopped on the reframe');
  /* the Quick Release has its own settlement, walked as tests/morning.js walks it */
  const quick = await pg.evaluate(() => {
    const go = (phase, share) => { const n = NODES[0]; relPick([n.i], { quickLimit: CQ_SIZES[0] }); const id = RUN.id, plan = RUN.plan.slice(); RUN.qrAuth = { runId: id };
      const w = relReviewedSettlement; relReviewedSettlement = () => ({ keys: plan }); let out;
      try { out = qrSettleRun(id, plan, 8, { phase: phase, acknowledged: Math.floor(plan.length * share) }, CURP); } finally { relReviewedSettlement = w; }
      RUN.qrAuth = null; relClose(); return out.ok ? out.status : out.code; };
    return [go('complete', 1), go('stopped', 0.5)];
  });
  const qq = await queue(pg);
  ok(qq['rel.done|0'] === 1, 'a Quick Release finished (' + quick + ' ' + JSON.stringify(qq) + ')');
  ok(Object.keys(qq).filter(k => /^rel\.stop\|/.test(k)).reduce((a, k) => a + qq[k], 0) === 3, 'and one stopped part way (' + JSON.stringify(qq) + ')');

  console.log('on, an account, the server, export and sync');
  S.clear();
  await pg.evaluate(() => authEnter('signup', 'zebedee@example.com', 'a long password'));
  await pg.waitForTimeout(200);
  expect(S, 'door.join', 1, 1, 'an account made, by the same door');
  const carried = await pg.evaluate(() => String(pExport()) + JSON.stringify(profileSyncBare(CURP)));
  ok(!/source\.meter|source\.door|rit\.plan|say\.count|rec\.sec|quest\.answer/.test(carried), 'an export and a sync hold nothing of the counts');
  S.clear(); S.reply = 'gone';
  await pg.evaluate(() => { mtAdd('say.how', 2); });
  await put(pg);
  ok((await queue(pg))['say.how|2'] === 1, 'no connection: the row is kept');
  await back(pg); S.reply = 400; await put(pg);
  ok(!(await queue(pg))['say.how|2'], 'a refusal: the row is dropped');
  await back(pg); S.reply = 200; S.clear();
  await pg.evaluate(() => { for (let i = 0; i < 20; i++) mtAdd('page.last', i); for (let i = 0; i < 20; i++) mtAdd('page.back', i); for (let i = 0; i < 6; i++) mtAdd('rec.sec', [1, 6, 20, 40, 90, 200][i]); });
  await put(pg);
  ok(S.sent.length >= 2 && S.sent.every(s => JSON.parse(s.body).c.length <= 40 && Buffer.byteLength(s.body) <= 2048), 'more than 40 rows go in more than one bundle, none over 2 KB (' + S.sent.length + ')');
  ok(!S.errs.length, 'on: no page error ' + S.errs.join(' | '));
  await S.cx.close();
}

/* every request of a whole run, read for anything it may not carry */
function clean(bundles, what) {
  const codes = /^(door|door\.join|door\.host|door\.tag|gap|back|week|visit\.min|rec\.sec|rec\.end|say\.count|say\.how|talk\.turns|talk\.end|rit\.plan|rit\.done|rit\.stop|rit\.quit|quest\.answer|quest\.on|quest\.quit|quest\.done|rel\.stop|rel\.done|page\.last|page\.back)$/;
  const bad = [];
  for (const s of bundles) {
    const b = JSON.parse(s.body);
    if (Object.keys(b).join() !== 'v,c') bad.push('keys ' + Object.keys(b));
    for (const r of b.c) {
      const word = r[0] === 'door.host' || r[0] === 'door.tag';
      if (r.length !== 3 || !codes.test(r[0]) || !(word ? /^[a-z0-9.-]{1,60}$/.test(r[1]) : Number.isInteger(r[1])) || !(Number.isInteger(r[2]) && r[2] > 0 && r[2] <= 100)) bad.push(JSON.stringify(r));
    }
    for (const w of SECRETS) if (s.body.includes(w)) bad.push('carries ' + w);
    for (const h of Object.keys(s.headers)) if (/authorization|cookie|x-/i.test(h)) bad.push('header ' + h);
  }
  ok(bundles.length > 0 && !bad.length, what + ': only codes, bands and counts, no words, no names, no sign in (' + bad.slice(0, 4).join('; ') + ')');
}

async function safety(browser) {
  console.log('on, the safety stop and the switch');
  const S = await site(browser, onHtml);
  const pg = await S.open();
  S.clear();
  await pg.evaluate(() => { setTab(TAB.STORY); ST_TEXT = 'I want to kill myself'; ST_PARSED = parseStory(ST_TEXT); });
  ok(await pg.evaluate(() => stSafe()), 'the words trip the stop');
  await pg.evaluate(() => {
    stMic(); stMic(); mtSaidTurn('I want to kill myself'); mtTalkEnd(0); stCommit();
    setTab(TAB.FIELD); setTab(TAB.BODY); MTR.at -= 60000; mtRitStop(1, 0, 4); mtAdd('rel.done', 1);
  });
  await pg.waitForTimeout(100);
  await put(pg);
  ok(S.sent.length === 0, 'the safety stop sends nothing (' + S.sent.map(s => s.body).join() + ')');
  ok(Object.keys(await queue(pg)).length === 0, 'and holds nothing (' + JSON.stringify(await queue(pg)) + ')');
  await S.open();
  ok(!S.rows().some(r => /^(visit|page|say|rec|talk)\./.test(r[0])), 'and the visit it fell in is not read as a stop (' + JSON.stringify(S.rows()) + ')');

  await pg.evaluate(() => mtAdd('say.how', 1));
  const drawn = await pg.evaluate(() => /id="acshare"/.test(accPrivacy()) && /Share counts/.test(accPrivacy()));
  ok(drawn, 'on: the Share counts switch is under Privacy, starting on');
  await pg.evaluate(() => { ACC_OPEN = 'privacy'; renderAccount(); });
  ok(!!(await pg.$('#acshare')), 'the switch is on the screen');
  await pg.evaluate(() => { const b = document.getElementById('acshare'); if (b) b.click(); });
  S.clear();
  await pg.evaluate(t => { setTab(TAB.STORY); ST_TEXT = t; ST_PARSED = parseStory(t); stCommit(); setTab(TAB.FIELD); mtAdd('rel.done', 1); }, STORY);
  await put(pg); await S.open();
  ok(S.sent.length === 0, 'switched off: nothing sent');
  const kept = await pg.evaluate(() => localStorage.getItem('source.meter') + ' ' + localStorage.getItem('source.door'));
  ok(kept === '{"v":1,"off":1} {"old":1}', 'switched off: nothing kept (' + kept + ')');
  ok(!S.errs.length, 'no page error ' + S.errs.join(' | '));
  await S.cx.close();
}

/* ---------------- the funnel pages ---------------- */
function funnelBuilt(flag) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'meter-funnel-'));
  for (const p of ['funnel', 'tools', 'atuned_src']) fs.cpSync(path.join(ROOT, p), path.join(d, p), { recursive: true, filter: s => !s.includes(path.join('funnel', 'dist')) });
  fs.copyFileSync(path.join(ROOT, 'engine.js'), path.join(d, 'engine.js'));
  const m = path.join(d, 'atuned_src', 'ui', 'meter.js');
  if (flag) fs.writeFileSync(m, fs.readFileSync(m, 'utf8').replace(OFF_LINE, ON_LINE));
  execFileSync('bash', [path.join(d, 'funnel', 'BUILD-single.sh')], { stdio: 'pipe' });
  const read = f => fs.readFileSync(path.join(d, 'funnel', 'dist', f), 'utf8');
  return { '/': read('atuned-funnel.html'), '/quiz': read('atuned-quiz.html') };
}
async function funnel(browser) {
  console.log('the funnel pages');
  const offPages = funnelBuilt(false), onPages = funnelBuilt(true);
  ok(!/mtDoorWrite|source\.door/.test(offPages['/'] + offPages['/quiz']), 'off: the front page and the quiz carry nothing of it');
  for (const [url, page, band] of [['/quiz', '/quiz', 0], ['/?from=podcast', '/', 1]]) {
    const S = await site(browser, onHtml, onPages);
    const pg = await S.open(SITE + url);
    await pg.waitForTimeout(400);
    const door = await pg.evaluate(() => JSON.parse(localStorage.getItem('source.door') || 'null'));
    ok(door && door.k === band && !door.sent, page + ' writes the door on the device (' + JSON.stringify(door) + ')');
    ok(S.asked.indexOf('/v1/meter') < 0 && S.sent.length === 0, page + ' sends nothing');
    await S.open(SITE + '/atuned');
    expect(S, 'door', band, 1, 'the app sends it, once, from the first page opened (' + page + ')');
    ok(S.rows().filter(r => r[0] === 'door').length === 1, 'one door for one browser');
    await S.cx.close();
  }
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  try {
    await off(browser);
    await on(browser);
    await safety(browser);
    await funnel(browser);
    clean(EVERY, 'every bundle of the run');
    if (process.env.METER_SAVE) fs.writeFileSync(process.env.METER_SAVE, EVERY.map(s => s.body).join('\n') + '\n');
  } catch (e) {
    ok(false, 'the run stopped: ' + (e && e.stack || e));
  }
  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  fails.forEach(f => console.log('  - ' + f));
  process.exit(fails.length ? 1 : 0);
})();
