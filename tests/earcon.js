#!/usr/bin/env node
/* ============================================================
   THE YES SOUNDS, in a real browser. 25 December, the owner: "very subtle
   Pavlovian like hits... people do something that's positive". The family is
   kept, done, mark and bank, played through sfxYes(act, item), ui/sound.js.

     PK  the schedule: voicings in turn by the day's count, a daily cap, once
         per item, a richer hit on a first, on a challenge, and about one in
         SFX_YES.richOneIn, never twice running; 0 takes the random one out
     HO  held while CQ listens or speaks, on a heavy moment, off and quiet,
         and a held one spends nothing
     WV  every voicing and the richer hit stay under the row's ceiling and cap
     HK  the real acts: a ritual mark, a kept story, a loss told, a refused save

   env NODE_PATH=$(npm root -g) node tests/earcon.js
   ============================================================ */
const path = require('path');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ok   ' + m); } else { fail++; console.log('  FAIL ' + m); } };
const J = x => JSON.stringify(x);

(async () => {
  const { chromium } = require('playwright');
  const { guardBrowser } = require('./net.js');
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  try {
    const p = await (await browser.newContext({ viewport: { width: 1600, height: 1000 } })).newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
    await p.waitForTimeout(500);
    await p.evaluate(() => { if (OB.open) obClose(); stSrcSpeak = function () { return false; }; });
    await p.mouse.click(5, 995); await p.waitForTimeout(300);
    const has = await p.evaluate(() => typeof sfxYes === 'function' && typeof sfxPick === 'function' && !!SFX_BY.bank);
    ok(has, 'the yes family is there: sfxYes, sfxPick and a bank row');
    if (!has) throw new Error('nothing to test');

    console.log('\n=== PK, the schedule ===');
    const pk = await p.evaluate(() => {
      const run = (act, n, rand, item) => { let s = {}, out = []; for (let i = 0; i < n; i++) { const r = sfxPick(s, act, item ? item(i) : null, 'd1', rand); if (r) { s = r.state; out.push(r); } else out.push(null); } return { s, out }; };
      const never = () => 0.999;
      const b = run('bank', 5, never);
      const next = sfxPick(b.s, 'bank', null, 'd2', never);
      const it = run('ritual', 3, never, i => i === 2 ? 'b' : 'a');
      const ch = run('challenge', 3, never, i => 'c' + i);
      let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const many = run('ritual', 6000, rnd, i => 'x' + i).out.slice(1);
      const rich = many.filter(r => r.rich).length / many.length, twice = many.some((r, i) => i && r.rich && many[i - 1].rich);
      const was = SFX_YES.richOneIn; SFX_YES.richOneIn = 0;
      const none = run('ritual', 200, () => 0, i => 'y' + i).out.slice(1).filter(r => r.rich).length;
      SFX_YES.richOneIn = was;
      return { v: b.out.map(r => r && r.v), first: b.out.map(r => r && r.rich), next: next && next.v, it: it.out.map(r => !!r), ch: ch.out.map(r => r.rich), rich, twice, none, was };
    });
    ok(J(pk.v) === J(['a', 'b', 'c', null, null]), 'add to bank: three voicings in turn, then quiet for the day ' + J(pk.v));
    ok(J(pk.first) === J([true, false, false, null, null]) && pk.next === 'a', 'the first ever is the richer hit, and a new day starts again');
    ok(J(pk.it) === J([true, false, true]), 'once per item per day: marked again is silent ' + J(pk.it));
    ok(pk.ch.every(Boolean), 'a finished challenge is always the richer hit');
    ok(pk.was === 5 && pk.rich > 0.17 && pk.rich < 0.23 && !pk.twice, 'about one in five is richer, never twice running: ' + pk.rich.toFixed(3));
    ok(pk.none === 0, 'richOneIn 0 takes the random one out');

    console.log('\n=== HO, held ===');
    const ho = await p.evaluate(() => {
      const o = {}, st = () => J(devGet('yes'));
      const J = JSON.stringify;
      const tryIt = (name, on, off) => { on(); const a = st(); o[name] = { r: [sfxYes('bank'), sfx('done'), sfx('mark'), sfx('kept')].filter(Boolean).length, spent: st() !== a }; off(); };
      sfxSwitch(true); CURP.ui.quiet = false;
      tryIt('listening', () => { ST_LISTEN = true; }, () => { ST_LISTEN = false; });
      tryIt('speaking', () => { STK_SAY.phase = 'speaking'; }, () => { STK_SAY.phase = 'idle'; });
      tryIt('heavy', () => { sfxHeavy(); }, () => { SFX_HEAVY_UNTIL = 0; });
      tryIt('quiet', () => { CURP.ui.quiet = true; }, () => { CURP.ui.quiet = false; });
      tryIt('off', () => { sfxSwitch(false); }, () => { sfxSwitch(true); });
      o.open = sfxYes('bank');
      return o;
    });
    for (const k of ['listening', 'speaking', 'heavy', 'quiet', 'off']) ok(ho[k].r === 0 && !ho[k].spent, k + ': silent and nothing spent ' + J(ho[k]));
    ok(ho.open === 'bank', 'and with nothing holding it, add to bank sounds: ' + ho.open);

    console.log('\n=== WV, the voicings, measured ===');
    const wv = await p.evaluate(async () => {
      const bad = [];
      for (const k of ['kept', 'done', 'mark', 'bank']) for (const v of ['a', 'b', 'c']) for (const rich of [false, true]) {
        const x = sfxVary(SFX_BY[k], { v, rich }), ac = new OfflineAudioContext(1, 44100, 44100);
        sfxRender(ac, ac.destination, x, 0.01);
        const d = (await ac.startRendering()).getChannelData(0); let pk = 0;
        for (const s of d) pk = Math.max(pk, Math.abs(s));
        if (!(pk > 0.01 && pk <= x.ceil && sfxLen(x) === sfxLen(SFX_BY[k]))) bad.push([k, v, rich, +pk.toFixed(4), x.ceil]);
      }
      return bad;
    });
    ok(!wv.length, 'all 24 are under their ceiling and no longer than the plain row ' + J(wv));

    console.log('\n=== HK, the acts ===');
    await p.waitForTimeout(1100);
    const hk = await p.evaluate(async () => {
      const heard = [], was = sfx;
      sfx = function () { const k = was.apply(this, arguments); if (k) heard.push(k); return k; };
      const wait = () => new Promise(r => setTimeout(r, 1700));
      const take = () => heard.splice(0);
      devSet('yes', null);
      loadP(0); const own = ritOwn; ritOwn = () => true;
      const keep = ritMoreWrite; let store = { did: [], said: [] };
      ritMore = () => store; ritMoreWrite = f => { f(store); return true; };
      const o = {};
      ritDayMark('said', 'z1'); o.mark = take(); await wait();
      ritDayMark('said', 'z1'); ritDayMark('said', 'z1'); o.again = take(); await wait();
      ritMoreWrite = () => false; ritDayMark('said', 'z2'); o.refused = take(); ritMoreWrite = keep; ritOwn = own;
      const story = async t => { loadP(0); setTab(TAB.REFLECT); stRender(); srcTurnCommit(t); await wait(); take(); stCommit(); const r = take(); await wait(); return r; };
      o.kept = await story('The kettle was on and the window was open.');
      SFX_HEAVY_UNTIL = 0;
      o.loss = await story('My dad died on Sunday and the house is quiet.');
      o.after = sfxYes('bank');
      o.finish = /\['challenge'/.test(QST_DO.finish.toString());
      sfx = was; return o;
    });
    ok(J(hk.mark) === J(['done']), 'a ritual line marked sounds once ' + J(hk.mark));
    ok(!hk.again.length, 'taken off and marked again is silent ' + J(hk.again));
    ok(!hk.refused.length, 'a refused save is silent ' + J(hk.refused));
    ok(hk.kept.length === 1, 'a story kept sounds ' + J(hk.kept));
    ok(!hk.loss.length && hk.after === false, 'a story that tells a loss is silent, and nothing chimes right after it ' + J(hk));
    ok(hk.finish, 'finishing a challenge is hooked');
    console.log('\n=== FN, a find is not a win ===');
    const fn = await p.evaluate(() => {
      loadP(0); sfxSwitch(true); SFX_HEAVY_UNTIL = 0; CURP.achieve = achBlank(); sfxMarksTake();
      const at = new Date().toISOString();
      CURP.achieve.marks.push({ k: 'found:sab:judge', at, v: 1, ev: ['nm:Judge'] });
      const found = sfxMarkNew();
      CURP.achieve.marks.push({ k: 'whole:sab:judge', at, v: 1, ev: ['nm:Judge'] });
      return { found, whole: sfxMarkNew() };
    });
    ok(fn.found === false, 'a shape found in a story plays no win sound ' + J(fn));
    ok(fn.whole === true, 'and one released whole still does ' + J(fn));
    const card = await p.evaluate(() => {
      const o = { calm: fsBusy() };
      SFX_HEAVY_UNTIL = Date.now() + 5000; o.heavy = fsBusy(); SFX_HEAVY_UNTIL = 0;
      ST_LISTEN = true; o.mic = fsBusy(); ST_LISTEN = false;
      return o;
    });
    ok(!card.calm && card.heavy && card.mic, 'no award card on a heavy entry or while the microphone is open ' + J(card));
    ok(!errs.length, 'no page errors ' + J(errs));
  } catch (e) { fail++; console.log('  FAIL ' + e.message); }
  await browser.close();
  console.log('\n===== ' + pass + ' passed, ' + fail + ' failed =====');
  process.exit(fail ? 1 : 0);
})();
