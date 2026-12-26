// CQ says one short warm line when something good is finished (25 December).
// node tests/cheer.js   (NODE_PATH at a playwright install)
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { LCOL_SEED, FULL_SIGHT } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await p.waitForTimeout(500);
  const got = await p.evaluate(() => typeof affYes === 'function');
  ok(got, 'there is one affirming voice');
  if (got) {
    const fresh = () => p.evaluate(() => {
      if (typeof OB !== 'undefined' && OB.open) obClose();
      loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'aff' + Math.random(); o.name = 'Zofia'; delete o.ex; delete o.example; delete o.showonly; o.story = { text: '', entries: [] }; o.avatar = Object.assign({}, o.avatar, { description: 'Calm and honest.', name: '' });
      PROFILES.push(o); CURP = o; loadProfile(CURP); S.who = 0; ST_TEXT = ''; srcFresh(); SRC_CHAT.length = 0; setTab(TAB.RITUAL); render();
      window.SAID = []; window.PLAY = true; window.srcVoiceWhyNot = () => '';
      window.stSrcSpeak = (l, o) => { SAID.push(String(l)); setTimeout(() => o && o.onEnd && o.onEnd(PLAY, PLAY ? 'played' : 'refused'), 10); return true; };
      CURP.practice = practiceBlank();
      CURP.practice.plans = ['box', 'slow'].map((k, i) => ({ id: 'p' + i, steps: [k], days: 0, from: new Date().toISOString(), when: '', where: '', at: null, rel: null }));
      SFX_HEAVY_UNTIL = 0; CHEER.at = 0; CHEER.done = {}; CHEER_WAIT = 30; CHEER_GAP = 250; });
    const said = async (ms) => { await p.waitForTimeout(ms || 200); return p.evaluate(() => SAID.splice(0)); };
    const act = f => p.evaluate(f);
    const L = await p.evaluate(() => ({ all: AFF_LINES.concat(AFF_WORD), own: AFF_OWN }));
    ok(L.all.length + L.own.length >= 12 && L.all.length + L.own.length <= 15, 'twelve to fifteen lines: ' + (L.all.length + L.own.length));
    ok(await p.evaluate(() => { let last = '', seen = new Set(); for (let i = 0; i < 400; i++) { const l = affPick(last, 'Calm and honest.', Math.random); if (l === last) return false; last = l; seen.add(l); } return seen.size >= 12 && [...seen].some(l => l.indexOf('Calm and honest') >= 0); }), 'never the same twice running, and some use their words');
    ok(await p.evaluate(() => { const kept = /kept your word|said you would/i; let off = false, on = false, last = ''; for (let i = 0; i < 600; i++) { const a = affPick(last, '', Math.random); if (kept.test(a)) off = true; if (kept.test(affPick(last, '', Math.random, true))) on = true; last = a; } return !off && on; }), 'kept your word is said only of a planned ritual kept');
    await fresh(); await act(() => { window.QK = window.questKeep; window.questKeep = () => ({ saved: true }); window.AO = window.avOwn; window.avOwn = () => true; window.QC = window.questComplete; window.questComplete = () => ({ ok: true }); QST_DO.finish('side-one'); QST_DO.finish('side-one'); window.questKeep = QK; window.avOwn = AO; window.questComplete = QC; });
    ok((await said(400)).length === 1, 'a side quest finished: one line, once');
    await fresh(); await act(() => ritLog('p0'));
    let s = await said(); ok(s.length === 1 && s[0].length < 140, 'a ritual kept: one line: ' + JSON.stringify(s));
    await act(() => ritLog('p0')); ok((await said(400)).length === 0, 'taken off: nothing');
    await act(() => ritLog('p0')); ok((await said(400)).length === 0, 'the same act marked again: nothing');
    await fresh(); await act(() => { ritLog('p0'); ritLog('p1'); }); ok((await said(500)).length === 1, 'two kept close together: one line');
    await act(() => affYes('ritual', 'later')); ok((await said()).length === 1, 'a later act gets its own');
    await fresh(); await act(() => { window.PS = window.pSave; window.pSave = () => false; ritLog('p0'); window.pSave = window.PS; });
    ok((await said()).length === 0, 'a refused save: nothing');
    await fresh(); await act(() => { sfxHeavy(); affYes('ritual', 'h'); }); ok((await said()).length === 0, 'beside a safety moment or a loss: nothing');
    for (const t of ['My dad died last week.', 'He hit me.']) {
      await fresh(); await act(t => 0, t); await p.evaluate(t => { SRC_CHAT.push({ w: 'me', t }); ritLog('p0'); }, t);
      ok((await said()).length === 0, 'after a hard thing told: nothing (' + t + ')'); }
    await fresh(); await act(() => { affYes('story', 's'); affYes('bank', 'b'); }); ok((await said()).length === 0, 'a story kept is not a finished act');
    const rel = halted => p.evaluate(h => { RUN.id = 'r' + Math.random(); RUN.saved = true; RUN.halted = h; RUN.resumed = false; relOutcome({ cooldown: 'full' }, false); }, halted);
    await fresh(); await rel(false); ok((await said()).length === 1, 'a release finished: one line');
    await fresh(); await rel(true); ok((await said()).length === 0, 'a release ended early: nothing');
    await fresh(); await act(() => { PLAY = false; ritLog('p0'); }); await p.waitForTimeout(250);
    let st = await p.evaluate(() => document.getElementById('status').textContent);
    ok(/^Done\. /.test(st) && st.length > 8, 'voice not heard: the finish message carries it: ' + st);
    await fresh(); await act(() => { CURP.ui = Object.assign({}, CURP.ui, { voice: false }); ritLog('p0'); });
    s = await said(); st = await p.evaluate(() => document.getElementById('status').textContent);
    ok(!s.length && /^Done\. /.test(st) && st.length > 8, 'voice off: not spoken, on the finish message: ' + st);
    await fresh(); await act(() => { setTab(TAB.STORY); render(); status(''); PLAY = false; affYes('ritual', 'cq'); });
    s = await said(400); ok(s.length === 1 && !(await p.evaluate(s => document.body.innerText.indexOf(s) >= 0, s[0])), 'on the CQ screen it is spoken only, never written');
  }
  ok(!errs.length, 'no page error: ' + errs.join(' | '));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})();
