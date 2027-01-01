/* ============================================================
   THE CQ BUTTON OPENS SeaQ WHERE IT IS PRESSED. node tests/seaqhere.js

   The owner, 1 January: "I'm on the knowledge base, the coherence formula, and
   I just click the CQ button in the upper right-hand column, and it takes me to
   the story page. It should not. This should bring up CQ and allow me to talk
   to CQ intelligently from here."

   On their own record, in the states that sent it away: a story thread
   waiting, the first secret waiting, the Ritual page's own copy of the button.
   Then every page that draws the button. On each: the page does not change,
   the box opens, and a typed line is answered in it. Nothing is sent to a
   server here but what the talk already sends (the wire is stood in for).
   ============================================================ */
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + (process.env.ATUNED_FILE || path.resolve(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; console.log((c ? '  ok    ' : '  FAIL  ') + m); if (!c) fails.push(m); };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    console.log('\n=== ' + w + ' ===');
    const cx = await browser.newContext({ viewport: { width: w, height: h } });
    await cx.route(/^https?:/, r => r.abort());
    const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
    await p.evaluate(() => {
      if (typeof OB !== 'undefined' && OB.open) obClose();
      window.__said = []; stSrcSpeak = (t, o) => { __said.push(String(t)); ++SRC_VOICE.seq; setTimeout(() => { if (o && o.onEnd) o.onEnd(true); }, 5); return true; };
      loadP(0); ['My boss shouted at me in the meeting and I felt small and ashamed.', 'I checked the numbers ten times because I was scared of getting it wrong.'].forEach(x => { ST_TEXT = x; ST_PARSED = parseStory(x); stCommit(); }); ST_TEXT = '';
    });
    const go = async tab => { await p.evaluate(t => { if (typeof seaqHereClose === 'function') seaqHereClose(); stkSayIdle(); setTab(TAB[t]); render(); }, tab); await p.waitForTimeout(500); };
    const press = async () => {
      const box = await p.evaluate(() => { const b = [...document.querySelectorAll('.sum-hello')].filter(x => { const r = x.getBoundingClientRect(); return r.width && r.height && getComputedStyle(x).visibility !== 'hidden'; })[0];
        if (!b) return null; b.scrollIntoView({ block: 'nearest' }); const o = { was: S.tab, cls: b.className, thread: b.hasAttribute('data-thread'), door: b.getAttribute('data-quest') }; b.click(); return o; });
      await p.waitForTimeout(500); return box; };
    const see = () => p.evaluate(() => { const d = document.getElementById('seaqhere'), r = d && d.getBoundingClientRect();
      return { tab: S.tab, open: !!r && r.width > 0 && r.left >= 0 && r.right <= innerWidth + 1 && r.top >= 0 && r.bottom <= innerHeight + 1, input: !!document.getElementById('sqhin'),
        me: [...document.querySelectorAll('#seaqhere .sqh-me')].map(x => x.textContent), q: [...document.querySelectorAll('#seaqhere .sqh-q')].map(x => x.textContent.trim()),
        marked: [...document.querySelectorAll('#seaqhere .sqh-q')].every(x => !!x.querySelector('svg')), fk: !!document.getElementById('ft') }; });
    const type = async t => { if (!(await p.$('#sqhin'))) return; await p.fill('#sqhin', t); await p.press('#sqhin', 'Enter'); await p.waitForTimeout(3200); };

    /* 1. the state he was in: a thread waiting, on the coherence formula */
    await go('KNOW');
    await p.evaluate(() => { thrRecord(CURP.id, [{ id: 'tb', p: 'the boss thing', a: 'pluck', loss: false }], { now: Date.now(), own: true }); render(); });
    await p.waitForTimeout(300);
    let b = await press(), s = await see();
    ok(b && b.thread, 'the button on the coherence formula wears the thread mark');
    ok(b && s.tab === b.was, 'a press with a thread waiting does not leave the page: ' + JSON.stringify({ was: b && b.was, now: s.tab }));
    ok(s.open && s.input && s.q.some(x => /boss/.test(x)) && s.marked, 'SeaQ opens there and asks about it: ' + JSON.stringify(s.q));
    await type('He yelled at me again about the numbers.');
    s = await see();
    ok(s.tab === (b && b.was) && s.me.length === 1 && s.q.length >= 2, 'typed, it is answered in the same box: ' + JSON.stringify(s.q));
    ok(await p.evaluate(() => SRC_CHAT.some(r => r.w === 'me' && /yelled at me again/.test(r.t))), 'and the answer is kept as their story, as on the Story page');

    /* 2. the coherence formula, nothing waiting */
    await go('KNOW'); await p.evaluate(() => { ST_TEXT = ''; srcFresh(); SRC_CHAT.length = 0; });
    b = await press(); s = await see();
    ok(b && s.tab === b.was && s.open && s.q.some(x => /coherence formula/i.test(x)), 'on the coherence formula it talks about the formula: ' + JSON.stringify(s.q[0] || ''));
    const had = s.q.length;
    await type('how do I practice it');
    s = await see();
    ok(s.tab === (b && b.was) && s.me.join() === 'how do I practice it' && s.q.length > had, 'and a typed question is answered there: ' + JSON.stringify(s.q.slice(had)));
    const kept = await p.evaluate(() => ({ chat: SRC_CHAT.filter(r => r.w === 'me').map(r => (r.t || r.q || '').slice(0, 40)), txt: ST_TEXT.slice(0, 80) }));
    ok(!kept.chat.length && !kept.txt, 'nothing said about a page is kept: ' + JSON.stringify(kept));
    await p.evaluate(() => { const r = document.querySelector('[data-kbx]:not([data-kbx="cq"])'); if (r) r.click(); });
    await p.waitForTimeout(300);
    await type('say it again');
    s = await see();
    const law = await p.evaluate(() => kbxName2());
    ok(law !== 'The coherence formula' && String(s.q[s.q.length - 1]).indexOf(law) >= 0, 'with a law opened it talks about that law: ' + law);

    /* 3. the Ritual page's own copy of the button */
    await go('RITUAL');
    b = await press(); s = await see();
    ok(b && s.tab === b.was && s.open, 'on Ritual it opens there (' + (b && b.cls) + '): ' + JSON.stringify(s.q[0] || ''));

    /* 4. the first secret waiting */
    await go('KNOW');
    await p.evaluate(() => { window.__due = ftDoorDue; ftDoorDue = () => true; questRingPaint(); });
    b = await press(); s = await see();
    ok(b && b.door === 'door' && s.tab === b.was && s.fk, 'the first secret opens as a card on the same page: ' + JSON.stringify(s));
    await p.evaluate(() => { const x = document.querySelector('#ft [aria-label="Close"], #ft .ft-x'); if (x) x.click(); ftDoorDue = window.__due; questRingPaint(); });
    await p.waitForTimeout(200);
    await p.evaluate(() => { const f = document.getElementById('ft'); if (f) f.remove(); FTU.open = false; });

    /* 5. every page that draws it */
    const tabs = await p.evaluate(() => Object.keys(TAB).filter(k => TABREAL(TAB[k]) === TAB[k] && k !== 'STORY'));
    const drawn = [], bad = [];
    for (const t of tabs) {
      await go(t); b = await press(); if (!b) continue; drawn.push(t); s = await see();
      if (!(s.tab === b.was && s.open && s.q.length)) bad.push(t + ' ' + JSON.stringify({ was: b.was, now: s.tab, open: s.open, q: s.q.length }));
    }
    ok(drawn.length >= 4 && !bad.length, 'on every page that draws it (' + drawn.join(' ') + ') it opens in place: ' + bad.join(' | '));
    await p.click('#sqhx').catch(() => {});
    ok(!(await p.$('#seaqhere')), 'the cross closes it');
    /* the Summary has its own SeaQ button, which talked in place and had no line to type in */
    await go('SUMMARY'); await p.evaluate(() => { window.__why = srcVoiceWhyNot; srcVoiceWhyNot = () => ''; sumRender(); });
    await p.evaluate(() => document.getElementById('sumtalkb').click()); await p.waitForTimeout(500);
    ok(!!(await p.$('#sumin')), 'on the Summary a press gives a line to type in');
    if (await p.$('#sumin')) { await p.fill('#sumin', 'where do I hold it'); await p.press('#sumin', 'Enter'); await p.waitForTimeout(500); }
    const sm = await p.evaluate(() => ({ tab: S.tab === TAB.SUMMARY, me: [...document.querySelectorAll('#sumtalk .me')].map(x => x.textContent), q: document.querySelectorAll('#sumtalk .src-ai').length }));
    ok(sm.tab && sm.me.join() === 'where do I hold it' && sm.q >= 2, 'and what is typed is answered there: ' + JSON.stringify(sm));
    await p.evaluate(() => { srcVoiceWhyNot = window.__why; });
    ok(!errs.length, 'no page errors ' + errs.join(' | '));
    await cx.close();
  }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})();
