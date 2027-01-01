/* TALK TIME. The owner, 1 January: a warning when SeaQ is running low and one
   when she is out. ui/talktime.js, read off the voice server's own
   `talk-left` header, which is faked here. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const HTML = fs.readFileSync(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html'), 'utf8');
const HOME = 'http://localhost:4599/source.html?dev=1';
let PASS = 0, FAIL = 0;
const ok = (c, m) => { if (c) PASS++; else { FAIL++; console.log('  FAIL  ' + m); } };

/* a fifth of a second of silence */
function wav() {
  const n = 1600, b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(8000, 24); b.writeUInt32LE(16000, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  return b;
}

async function open(b, W) {
  const p = await b.newPage({ viewport: { width: W || 1440, height: W ? 844 : 900 } });
  const srv = { head: null, refuse: false, said: [], errs: [] };
  p.on('pageerror', e => srv.errs.push(e.message));
  await p.route(/^https?:/, r => {
    const u = r.request().url();
    if (u.indexOf('http://localhost:4599/') === 0) return r.fulfill({ contentType: 'text/html', body: HTML });
    if (u.indexOf('/voice/') > 0) {
      const h = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-expose-headers': 'talk-left' };
      if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: h });
      if (u.indexOf('capabilities') > 0) return r.fulfill({ headers: h, contentType: 'application/json', body: '{}' });
      let text = ''; try { text = JSON.parse(r.request().postData()).text; } catch (e) {}
      srv.said.push(text);
      if (srv.refuse) return r.fulfill({ status: 429, headers: h, contentType: 'application/json', body: '{"code":"talk_month"}' });
      if (srv.head) h['talk-left'] = srv.head;
      return r.fulfill({ headers: h, contentType: 'audio/wav', body: wav() });
    }
    return r.abort();
  });
  await p.goto(HOME);
  await p.waitForFunction(() => document.body.classList.contains('booted'));
  await p.waitForTimeout(1200);
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); });
  return { p, srv };
}
const speak = async (p, line, ms) => { await p.evaluate(l => stSrcSpeak(l, { own: true }), line); await p.waitForTimeout(ms || 3500); };
const see = p => p.evaluate(() => { const c = document.getElementById('talkcard'), a = document.activeElement;
  return { card: c ? c.innerText.replace(/\s+/g, ' ') : '', more: !!(c && c.querySelector('.tk-more')), focus: a ? a.id : '', n: (document.getElementById('talkn') || {}).textContent || '' }; });
const LOW = /^We’ve got about 2 minutes of talking left this month\. What matters most right now\?$/;
const OUT = /That’s our talking time for this month\. I’m still here, so type to me\./;

(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });

  { /* nothing with no header, nothing with plenty */
    const { p, srv } = await open(b);
    await speak(p, 'One.'); srv.head = '500/600'; await speak(p, 'Two.');
    const s = await see(p);
    ok(srv.said.length === 2 && !s.card, 'no header and plenty left say nothing ' + JSON.stringify([srv.said, s]));
    /* low: once, after the reply, in the real time */
    srv.head = '96/600'; await speak(p, 'Three.', 6000);
    ok(srv.said.length === 4 && LOW.test(srv.said[3]), 'low is said after the reply, with the time ' + JSON.stringify(srv.said.slice(2)));
    await speak(p, 'Four.');
    ok(srv.said.filter(t => LOW.test(t)).length === 1, 'and only once this month');
    ok(await p.evaluate(() => !!(devGet('talklow') || {}).device), 'the month is remembered');
    ok(srv.errs.length === 0, 'no page error ' + srv.errs);
    await p.close();
  }

  { /* held after a hurt, heard after a lighter turn's answer */
    const { p, srv } = await open(b);
    await p.evaluate(() => { setTab(TAB.FIELD); render(); seaqHereOpen(); seaqHereAdd('me', 'My dad died in March.'); STK_SAY.phase = 'listen'; STK_SAY.mode = 'x'; });
    srv.head = '96/600'; await speak(p, 'I am sorry.', 6000);
    ok(srv.said.length === 1, 'nothing about time after a loss ' + JSON.stringify(srv.said));
    await p.evaluate(() => seaqHereAdd('me', 'We had a good lunch today.')); await p.waitForTimeout(3000);
    ok(srv.said.length === 1, 'a lighter turn is answered first ' + JSON.stringify(srv.said));
    await speak(p, 'That sounds good.', 6000);
    ok(srv.said.length === 3 && LOW.test(srv.said[2]), 'then it is said ' + JSON.stringify(srv.said));
    await p.close();
  }

  { /* a hurt and the talk ends: written, not spoken */
    const { p, srv } = await open(b);
    await p.evaluate(() => { setTab(TAB.FIELD); render(); seaqHereOpen(); seaqHereAdd('me', 'He hit me.'); });
    srv.head = '96/600'; await speak(p, 'I am sorry.', 5000);
    const s = await see(p);
    ok(srv.said.length === 1 && /about 2 minutes/.test(s.card), 'written once the talk is over ' + JSON.stringify([srv.said, s.card]));
    await p.close();
  }

  for (const W of [0, 390]) { /* out */
    const { p, srv } = await open(b, W);
    await p.evaluate(() => { setTab(TAB.FIELD); render(); });
    srv.head = '12/600'; await speak(p, 'One.', 5000);
    let s = await see(p);
    ok(srv.said.length === 2 && OUT.test(srv.said[1]), W + ' out is said after the answer ' + JSON.stringify(srv.said));
    ok(OUT.test(s.card) && /Your minutes come back on 1 [A-Z]/.test(s.card) && s.more, W + ' the card has the day and More time ' + s.card);
    ok(s.focus === 'sqhin', W + ' the type line has the cursor ' + s.focus);
    ok(await p.evaluate(() => { const i = document.getElementById('sqhin'), r = i.getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e === i; }), W + ' and nothing covers it');
    await p.keyboard.type('What is my CQ?'); await p.keyboard.press('Enter'); await p.waitForTimeout(3000);
    ok(await p.evaluate(() => { const r = [...document.querySelectorAll('#sqhlog > *')].map(e => e.textContent); const i = r.findIndex(t => /What is my CQ/.test(t)); return i >= 0 && r.length > i + 1; }), W + ' typing still gets a written answer');
    await p.evaluate(() => document.querySelector('#talkcard .tk-more').click()); await p.waitForTimeout(600);
    ok(await p.evaluate(() => S.tab === TAB.SETTINGS && ACC_OPEN === 'billing' && !document.getElementById('talkcard')), W + ' More time opens Billing');
    ok(srv.errs.length === 0, W + ' no page error ' + srv.errs);
    await p.close();
  }

  { /* the Story page's own type line, and a paid person sees only the day */
    const { p, srv } = await open(b);
    await p.evaluate(() => { setTab(TAB.STORY); render(); planOf = () => ({ k: 'one' }); });
    srv.head = '12/14400'; await speak(p, 'One.', 5000);
    const s = await see(p);
    ok(s.focus === 'mjin', 'the journal’s Type here line has the cursor ' + s.focus);
    ok(OUT.test(s.card) && !s.more, 'paid: the day and no button ' + JSON.stringify(s));
    await p.close();
  }

  { /* refused: written only */
    const { p, srv } = await open(b);
    await p.evaluate(() => { setTab(TAB.FIELD); render(); });
    srv.refuse = true; await speak(p, 'One.', 4000);
    const s = await see(p);
    ok(srv.said.length === 1 && OUT.test(s.card) && s.focus === 'sqhin', 'a refusal is written and not spoken ' + JSON.stringify([srv.said, s]));
    await p.close();
  }

  { /* the last thirty seconds */
    const { p, srv } = await open(b);
    await p.evaluate(() => { setTab(TAB.FIELD); render(); devSet('talklow', { device: talkMonth() }); seaqHereOpen(); ST_WANT_LISTEN = true; });
    srv.head = '26/600'; await speak(p, 'One.', 2500);
    let s = await see(p);
    ok(s.n === '26 seconds left', 'a count beside the talk button ' + JSON.stringify(s));
    await p.evaluate(() => { ST_WANT_LISTEN = false; }); await p.waitForTimeout(900);
    s = await see(p);
    ok(!s.n, 'and gone when the talk stops');
    /* a read aloud that will not fit is not started in the voice */
    const r = await p.evaluate(() => { RUN.id = 'x'; RUN.plan = []; const was = relVoiceOn; relVoiceOn = () => true; const fits = talkRunFits(); relVoiceOn = was;
      const c = document.getElementById('talkcard'); return { fits, card: c ? c.innerText.replace(/\s+/g, ' ') : '' }; });
    ok(!r.fits && /talking left/.test(r.card) && /Read it on screen/.test(r.card), 'a release that will not fit offers the screen ' + JSON.stringify(r));
    await p.close();
  }

  await b.close();
  console.log('\n===== ' + PASS + ' passed, ' + FAIL + ' failed =====');
  process.exit(FAIL ? 1 : 0);
})();
