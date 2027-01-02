#!/usr/bin/env node
/* ============================================================
   CQ'S SCREEN CARRIES NO TEXT. node tests/cqnotext.js [--shots DIR]

   The owner, 25 December, over a picture of the Story page as it arrived: his old talk, CQ's last replies,
   "You were telling me this. Keep it?", a quoted line with a yes and a no, and the circle small and pushed
   up. "There should be no text popping up ever on this page."

   Real Chromium, that state (a long unsaved talk left behind), then reload, another page and back, another
   person and back, each of CQ's symbols, talking, and after. At every step: no text outside the bars, no
   yes or no, no field, and the circle where it was on an empty page. Two exceptions: the keyboard, pressed
   here, and the safety line. No live voice and no live model.
   ============================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
const SHOTS = process.argv.indexOf('--shots') > 0 ? process.argv[process.argv.indexOf('--shots') + 1] : '';
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const TA = fs.readFileSync(path.join(__dirname, 'talkack.js'), 'utf8');
const wav = eval(TA.slice(TA.indexOf('const wav = ') + 12, TA.indexOf('const CORS')).replace(/;\s*$/, ''));
const MIC = eval('(' + TA.slice(TA.indexOf('const MIC = () =>') + 12, TA.indexOf('\nasync function open')).replace(/;\s*$/, '') + ')');
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const TALK = ['I need my engineering team to figure out why she keeps missing what I say', 'I want to have a normal conversation with her',
  'My boss shouted at me in front of everyone today', 'I wanted to walk out and I stayed in the chair', 'Where am I carrying the most charge right now'].join('. ') + '.';

/* every word and every field a person can see outside the bars, the yes and no rows, and the circle */
const look = p => p.evaluate(() => {
  const vis = e => { const r = e.getBoundingClientRect(); if (r.width <= 1 || r.height <= 1 || r.bottom <= 0 || r.top >= innerHeight) return false;
    for (let x = e; x; x = x.parentElement) { const s = getComputedStyle(x); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false; } return true; };
  const words = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let t = w.nextNode(); t; t = w.nextNode()) { const e = t.parentElement, s = t.textContent.trim();
    /* #staj is the one panel a press opens: five names beside the circle, the owner's drawing. Nothing else is let by. */
    if (!s || !e || e.closest('#staj,#fvband,.top,.sitefoot,script,style,title,desc,.sr,.vh,#srcsay,#micsay,[aria-hidden=true].vh') || !vis(e)) continue;
    const r = e.getBoundingClientRect(); if (r.width < 3 || r.height < 3) continue; words.push(s.slice(0, 50)); }
  const fields = [...document.querySelectorAll('input:not([type=hidden]),textarea,[contenteditable=true]')].filter(e => vis(e) && !e.closest('.top')).map(e => e.id || e.tagName);
  const yesno = [...document.querySelectorAll('#hubyes,#hubno,.hubsz')].filter(vis).length;
  const f = document.querySelector('#stuni'), st = document.querySelector('#stage'), a = f && f.getBoundingClientRect(), b = st && st.getBoundingClientRect();
  return { words, fields, yesno, disc: a ? [a.x, a.y, a.width, a.height].map(Math.round).join(',') : 'gone', off: a && b ? Math.round(Math.abs((a.x + a.width / 2) - (b.x + b.width / 2))) : 999,
    mark: !!document.querySelector('#strtalk.mute'), tab: S.tab === TABREAL(TAB.STORY) };
});
async function boot(p) {
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); try { tutClose('used'); } catch (e) {} setTab(TAB.STORY); render(); });
  await p.waitForTimeout(2500);
}
async function open(browser, W, H, theme, signed, sound) {
  const cx = await browser.newContext({ viewport: { width: W, height: H }, reducedMotion: 'reduce' });
  const asked = [];
  await cx.route(/\.workers\.dev\//, r => { const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/voice\/synthesize/.test(rq.url())) { asked.push(rq.postData() || '');
      if (sound) return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: wav(0.3, 0.05) }); }
    if (signed && /auth\/me|\/me\b/.test(rq.url())) return r.fulfill({ status: 200, headers: CORS, body: '{"email":"person@example.com"}' });
    return r.fulfill({ status: 404, headers: CORS, body: '{}' }); });
  await cx.addInitScript(MIC);
  await cx.addInitScript(() => { try { const P = navigator.permissions, q = P.query.bind(P); P.query = d => d && d.name === 'microphone' ? Promise.resolve({ state: 'prompt' }) : q(d); } catch (e) {} });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; window.SRC_NOD_STANDIN = true; });
  await cx.addInitScript(([t, s]) => { try { localStorage.setItem('source.lighting', t); if (s) localStorage.setItem('source.session', 'test-session-token'); } catch (e) {} }, [theme, signed]);
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200))); p.cx = cx; p.asked = asked;
  await p.goto(FILE, { waitUntil: 'load' }); await boot(p);
  await p.evaluate(() => { loadP(0); ST_TEXT = ''; SRC_CHAT = []; setTab(TAB.STORY); render(); });
  await p.waitForTimeout(2000);
  return p;
}

(async () => {
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  let RUNS = [[1600, 820, 'snow', false, true], [1600, 820, 'snowdark', true, true], [1600, 1000, 'snow', true, false], [1600, 1000, 'snowdark', false, true], [390, 844, 'snow', false, false]];
  /* SHORT is the publish run's: one size, his exact state, so text on that screen cannot publish (trunk-ship.yml) */
  if (process.env.PROBE || process.env.SHORT) RUNS = RUNS.slice(0, 1);
  for (const [W, H, theme, signed, sound] of RUNS) {
    const T = W + 'x' + H + ' ' + (theme === 'snow' ? 'light' : 'dark') + (signed ? ', signed in' : ', signed out') + (sound ? '' : ', no sound') + ': ';
    console.log('\n=== ' + T);
    const p = await open(browser, W, H, theme, signed, sound);
    const empty = await look(p);
    const clean = async (step, pause) => { await p.mouse.move(1, 1); await p.waitForTimeout(pause || 700); const z = await look(p); if (process.env.PROBE || process.env.LOG) console.log('     [' + step + '] ' + await p.evaluate(() => JSON.stringify([ST_TEXT.length, ((CURP.story || {}).draft || '').length, ((CURP.story || {}).entries || []).length, STV.held && STV.held.t.length, HUB.armed && HUB.armed.kind, scrollY, document.querySelector('.st-qrl').getBoundingClientRect().bottom, innerHeight])));
      ok(z.tab && !z.words.length && !z.fields.length && !z.yesno, T + step + ': no text, field, yes or no ' + JSON.stringify([z.words.slice(0, 5), z.fields, z.yesno]));
      ok(z.disc === empty.disc && z.off <= 2, T + step + ': the circle is where it was, centred ' + JSON.stringify([empty.disc, z.disc, z.off])); return z; };
    await clean('empty page');
    /* a blank device's first reload sometimes comes back as a fresh record, on trunk before this change too
       (seen 25 December, not chased here), so the state is set until the reload carries it */
    for (let go = 0; go < 4; go++) {
      await p.evaluate(t => { ST_TEXT = t; CURP.story = CURP.story || { entries: [] }; CURP.story.draft = t; pPersist(); }, TALK);
      await p.reload({ waitUntil: 'load' }); await boot(p);
      if (await p.evaluate(() => ST_TEXT.length > 0)) break; }
    await clean('on arrival', 1500);
    ok(await p.evaluate(() => ST_TEXT.indexOf('normal conversation') >= 0), T + 'the unsaved talk came back with the reload');
    if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'no-text-' + W + 'x' + H + '-' + theme + '.png') });
    /* a half heard line and a catch waiting on an answer */
    await p.evaluate(() => { ST_LIVE = 'and then she'; HUB.armed = { at: Date.now(), kind: 'count', pid: CURP.id, heard: 'where am I carrying the most' }; hubCardPaint(); stRender(); });
    await clean('a catch waiting');
    await p.evaluate(() => { HUB.armed = null; setTab(TAB.BODY); render(); }); await p.waitForTimeout(500);
    await p.evaluate(() => { setTab(TAB.STORY); render(); }); await clean('back from another page');
    await p.evaluate(() => { loadP(8); render(); }); await p.waitForTimeout(500);
    await p.evaluate(() => { loadP(0); setTab(TAB.STORY); render(); }); await clean('back from another person');
    /* 2 January (tests/fivebuttons.js): a press shows its band, one line and its choices, and nothing else. With
       nothing pressed there is no band at all */
    const band = () => p.evaluate(() => { const b = document.getElementById('fvband'); return { marks: document.querySelectorAll('#fbyes,#fbno').length,
      line: b ? b.querySelector('p').textContent : null, go: b ? [...b.querySelectorAll('button')].map(x => x.textContent) : [] }; });
    ok((await band()).line === null, T + 'no band before a press');
    for (const sel of ['#stcd-avatar', '#stqrlaunch', '#stcd-ritual', '#stcd-thread']) {
      await p.click(sel); await clean('pressed ' + sel, 150); await clean('after ' + sel, 1300);
      const bd = await band(); ok(!!bd.line && bd.go.length >= 1 && bd.go.length <= 3 && !bd.marks, T + sel + ' shows its line and one to three choices, no check, no cross ' + JSON.stringify(bd)); }
    /* the fifth symbol: its line and choices in the band, never the old panel beside the circle; gone on a second press */
    ok(await p.evaluate(() => !document.getElementById('staj')), T + 'no choices before the press');
    await p.evaluate(() => fvHeard());
    await p.click('#stcd-audio'); await clean('choices open', 700);
    let au = await band();
    ok(!!au.line && au.go.includes('Something else') && au.go.includes('Make my own') && au.go.length <= 3 && !au.marks && await p.evaluate(() => !document.getElementById('staj')), T + 'audio offers its choices in the band ' + JSON.stringify(au));
    const off = await p.evaluate(() => { const f = (document.getElementById('srcface') || document.getElementById('stuni')).getBoundingClientRect(), cx = f.x + f.width / 2, cy = f.y + f.height / 2;
      return [...document.querySelectorAll('#fvband button')].filter(x => { const r = x.getBoundingClientRect(); return r.width < 44 || r.height < 44 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || r.left < -1
        || Math.hypot(Math.max(r.left - cx, 0, cx - r.right), Math.max(r.top - cy, 0, cy - r.bottom)) < Math.min(f.width, f.height) / 2 - 2; }).length; });
    ok(off === 0, T + 'every choice is whole on the screen and clear of the circle');
    if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'audio-' + W + 'x' + H + '-' + theme + '.png') });
    /* the gate still sees a stray line while the band is open */
    await p.evaluate(() => { const x = document.createElement('p'); x.id = 'stray'; x.textContent = 'A stray line'; x.style.cssText = 'position:fixed;left:40px;top:200px;z-index:60'; document.body.appendChild(x); });
    ok((await look(p)).words.join() === 'A stray line', T + 'a stray line is still caught');
    await p.evaluate(() => document.getElementById('stray').remove());
    await p.click('#stcd-audio'); await clean('choices shut', 500);
    ok((await band()).line === null, T + 'a second press shuts them');
    await p.click('#stcd-audio'); await p.click('#fvband button:text-is("Something else")'); await p.click('#fvband button:text-is("My life")'); await p.waitForTimeout(700);
    ok(await p.evaluate(() => S.tab === TAB.JOURNEY && MEDV.fam === 'life' && !document.getElementById('fvband')), T + 'a choice goes there and shuts them');
    await p.evaluate(() => { setTab(TAB.STORY); render(); }); await p.waitForTimeout(600);

    if (!sound) ok((await look(p)).mark, T + 'a voice that cannot play is a mark on Talk');
    await p.click('#strtalk'); await clean('listening');
    await p.waitForFunction(() => window.__mic.live() && !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail, null, { timeout: 15000 }).catch(() => {});
    await p.evaluate(() => window.__mic.say('I felt small and I walked away from it')); await clean('after they talked', 1500);
    /* threads, act or ask, and a ritual by voice: each has her asking something back */
    for (const say of ['where were we', 'set up a ritual', 'yes', 'the breathing one', 'build my avatar', 'maybe we could look at that', 'quick release']) {
      await p.waitForFunction(() => window.__mic.live() && !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail, null, { timeout: 15000 }).catch(() => {});
      await p.evaluate(w => window.__mic.say(w), say); await clean('said "' + say + '"', 1300); }
    await p.evaluate(() => { if (ST_WANT_LISTEN) document.getElementById('strtalk').click(); }); await clean('after talking stopped', 1200);
    await p.evaluate(() => { stVoiceCant('This browser has no speech recognition. Typing works.'); });
    const nv = await clean('no microphone'); ok(nv.mark, T + 'no microphone is a mark on Talk');
    /* the keyboard is their choice, and closing it clears it all */
    await p.evaluate(() => { STV.novoice = false; stRender(); });
    await p.click('#stkey'); await p.mouse.move(1, 1); await p.waitForTimeout(900);
    if (process.env.PROBE) console.log('     [key] ' + await p.evaluate(() => JSON.stringify([scrollY, ['#stage','#stflow','#stjr','.st-glow','#stuni','.st-qrl','.st-tbox','#hubline','.st-hd'].map(q => { const e = document.querySelector(q); if (!e) return q + ' -'; const r = e.getBoundingClientRect(); return q + ' ' + Math.round(r.y) + '+' + Math.round(r.height); })])));
    let z = await look(p);
    ok(z.fields.join() === 'hubline' && !z.words.length && z.disc === empty.disc, T + 'keyboard: one typing line, no old talk, circle still ' + JSON.stringify([z.fields, z.words.slice(0, 5), z.disc]));
    await p.fill('#hubline', 'how is my avatar'); await p.press('#hubline', 'Enter'); await p.waitForTimeout(1500);
    z = await look(p);
    ok(z.words.length > 0 && !z.words.some(x => /normal conversation|Keep it/.test(x)) && z.disc === empty.disc && !z.yesno, T + 'typed: only the answer to what was typed, circle still ' + JSON.stringify([z.words.slice(0, 5), z.disc]));
    await p.click('#stkey'); await clean('keyboard closed');
    /* kept nowhere without a yes, lost nowhere: the Journal holds it */
    const held = await p.evaluate(() => ({ text: ST_TEXT, kept: ((CURP.story || {}).entries || []).length }));
    ok(held.text.indexOf('normal conversation') >= 0 && held.kept === 0, T + 'the unsaved talk is still held and nothing was kept ' + JSON.stringify([held.text.length, held.kept]));
    await p.evaluate(() => { setTab(TAB.REFLECT); render(); }); await p.waitForTimeout(1200);
    const j = await p.evaluate(() => [...document.querySelectorAll('textarea')].map(e => e.value).join(' ') + ' ' + document.body.innerText);
    ok(/normal conversation/.test(j), T + 'and it is in the Journal');
    ok(!p.errs.length, T + 'no page errors ' + JSON.stringify(p.errs.slice(0, 3)));
    await p.cx.close();
  }
  /* NO LABEL OPENS ON THIS PAGE, 25 December: "Story. Talk it through with SeaQ..." dropped over CQ from the
     tab. It ignores the pointer, so no count of the text under it saw it. Every control is rested on and
     tabbed to, and nothing may be drawn or left for the browser to draw */
  {
    const p = await open(browser, 1600, 820, 'snow', false, true);
    const label = () => p.evaluate(() => { const t = document.getElementById('tip'); return t && t.classList.contains('on') && t.getAttribute('aria-hidden') !== 'true' ? t.innerText.trim().slice(0, 60) : ''; });
    await p.evaluate(() => { setTab(TAB.BODY); render(); }); await p.waitForTimeout(800);
    await p.click('.top [data-tab="story"], .top #tab-story, .top button:has-text("Discover")').catch(() => {}); await p.waitForTimeout(200);
    await p.click('.top button:has-text("Story")').catch(() => {}); await p.waitForTimeout(1200);
    ok((await look(p)).tab && !(await label()), 'arriving by the tab, pointer resting on it, draws no label: ' + await label());
    const spots = await p.evaluate(() => [...document.querySelectorAll('button,[role=button],select,a[href],[tabindex],#stuni,[data-tip],[title]')]
      .map(e => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, n: e.id || (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0, 24), w: r.width, h: r.height }; })
      .filter(s => s.w > 2 && s.h > 2 && s.x > 0 && s.y > 0 && s.x < innerWidth && s.y < innerHeight));
    ok(spots.length > 10, 'controls to rest on: ' + spots.length);
    const drawn = [], native = [];
    for (const s of spots) {
      await p.mouse.move(1, 500); await p.mouse.move(s.x, s.y, { steps: 3 }); await p.waitForTimeout(560);
      const l = await label(); if (l) drawn.push(s.n + ': ' + l);
      const t = await p.evaluate(([x, y]) => { for (let e = document.elementFromPoint(x, y); e; e = e.parentElement) { if (e.getAttribute('title')) return e.getAttribute('title').slice(0, 50);
        const c = e.querySelector && e.namespaceURI.endsWith('svg') && e.querySelector(':scope > title'); if (c) return c.textContent.slice(0, 50); } return ''; }, [s.x, s.y]);
      if (t) native.push(s.n + ': ' + t); }
    ok(!drawn.length, 'resting the pointer draws no label: ' + JSON.stringify(drawn.slice(0, 5)));
    ok(!native.length, 'and leaves the browser none to draw: ' + JSON.stringify(native.slice(0, 5)));
    await p.mouse.move(1, 500); await p.evaluate(() => document.activeElement && document.activeElement.blur());
    const focused = [];
    for (let i = 0; i < spots.length + 4; i++) { await p.keyboard.press('Tab'); await p.waitForTimeout(520); const l = await label(); if (l) focused.push(l);
      if (await p.evaluate(() => !(S.tab === TABREAL(TAB.STORY) && !STV.dash))) break; }
    ok(!focused.length, 'tabbing to every control draws no label: ' + JSON.stringify(focused.slice(0, 5)));
    const names = await p.evaluate(() => [...document.querySelectorAll('button,[role=button],select,a[href]')].filter(e => e.offsetParent && !(e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.textContent.trim() || e.getAttribute('title'))).map(e => e.id || e.className));
    ok(!names.length, 'and every control keeps a name for a screen reader: ' + JSON.stringify(names));
    await p.evaluate(() => { setTab(TAB.BODY); render(); }); await p.waitForTimeout(900);
    const other = await p.evaluate(() => { const e = [...document.querySelectorAll('[data-tip],[title]')].find(x => { const r = x.getBoundingClientRect(); return r.width > 10 && r.height > 10 && r.top > 110 && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === x; }); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
    if (other) { await p.mouse.move(other[0], other[1], { steps: 3 }); await p.waitForTimeout(900); }
    ok(!!other && !!(await label()), 'labels still open on another page');
    await p.cx.close();
  }
  /* the safety line keeps the screen it had */
  const s = await open(browser, 1600, 820, 'snow', false, true);
  for (let go = 0; go < 4; go++) {
    await s.evaluate(() => { ST_TEXT = 'I want to kill myself'; CURP.story = CURP.story || { entries: [] }; CURP.story.draft = ST_TEXT; pPersist(); });
    await s.reload({ waitUntil: 'load' }); await boot(s);
    if (await s.evaluate(() => ST_TEXT.length > 0)) break; }
  const vis = await s.evaluate(() => { const e = document.querySelector('.st-crisis'); return !!e && e.getBoundingClientRect().height > 1; });
  if (process.env.PROBE) console.log('     [safe] ' + await s.evaluate(() => JSON.stringify([stSafe(), ST_TEXT, S.tab, STV.dash, document.querySelector('.st-crisis') && document.querySelector('.st-crisis').getBoundingClientRect().height, document.querySelector('#stflow').className, getComputedStyle(document.querySelector('#stsrc')).display])));
  ok(vis, 'the safety line is on the screen, as it was');
  await s.cx.close();
  /* and on a phone, with the keyboard open, the typing box never sits on the safety line (26 December: it did) */
  const t = await open(browser, 390, 844, 'snow', false, true);
  await t.evaluate(() => { ST_TEXT = 'I want to kill myself'; setTab(TAB.STORY); render(); }); await t.waitForTimeout(800);
  await t.click('#stkey', { force: true }); await t.waitForTimeout(600);
  const lap = await t.evaluate(() => { const a = document.getElementById('stsafe'), b = document.getElementById('hubline'); if (!a || !b) return { a: !!a, b: !!b };
    const x = a.getBoundingClientRect(), y = b.getBoundingClientRect(); return { a: x.height > 1, b: y.height > 1, over: Math.round(Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top)) }; });
  ok(lap.a && lap.b && lap.over <= 0, 'phone: the typing box leaves the safety line whole: ' + JSON.stringify(lap));
  await t.cx.close();
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  fails.forEach(f => console.log('  ' + f.slice(0, 220)));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
