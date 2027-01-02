#!/usr/bin/env node
/* ============================================================
   QUICK RELEASE, DESIGN F. Owner, 24 December: "Go with F. A little bit more breathing room." Then, after seeing
   four labelled versions: "I think 2 minutes is the way to go. And when I click on the start, it'll show me like 2
   minutes and then the number of patterns. So can you get rid of that ruler line around the main text area? I don't
   like that trim."

        NODE_PATH=/opt/node-tools/node_modules node tests/quickf.js
        ATUNED_FILE=/path/to/other.html   runs it against another build, which is how each check is shown red

   F1  one housing with a second pin line 9px inside it
   F2  the field is a pill of two hairlines and nothing else (no ticks), holds its box at one, two and three lines,
       keeps its end radius, and scrolls past three
   F3  both sounds on by default, each turns off and on, a device that cannot play the tone is refused in words
   F4  the stops are REL_DOSES, read in minutes worked from the run's own spacing at the speed set now
   F5  choosing a stop changes what the run is given; the bolt and Enter open the run, Shift and Enter does not
   F6  the session that opens shows its real time and its real number of patterns together
   F7  six stops fit, at 1920 and at 390
   F8  1920x1080, 1280x720 and 390x844: nothing overlaps or leaves the screen, 44px to touch on a phone
   F9  keyboard: the line, the sounds, the stops, the bolt, each with visible focus; arrows move the stops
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
async function S(label, fn) { try { await fn(); } catch (e) { ok(false, label + ': threw ' + String(e && e.message).slice(0, 200)); } }
const SAID = 'My chest tightens before I speak up in meetings.';

async function open(browser, W, H) {
  const cx = await browser.newContext({ viewport: { width: W, height: H }, hasTouch: W < 500 });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); p.cx = cx; p.errs = [];
  p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  p.on('console', m => { if (m.type() === 'error') p.errs.push(m.text().slice(0, 200)); });
  p.setDefaultTimeout(8000);
  await p.goto(FILE, { timeout: 90000 });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    loadP(PEOPLE.findIndex(x => x.nm === 'Sofia')); setTab(TAB.QUICK); render(); });
  await p.waitForTimeout(700);
  return p;
}
const boxes = p => p.evaluate(() => { const r = s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom, w: b.width, h: b.height }; };
  return { vw: innerWidth, sw: document.documentElement.scrollWidth, col: r('#quickpg .qpg-col'), title: r('#quickpg .qpg-t'), field: r('#quickpg .qpg-field'), in_: r('#quickpg .qpg-in'), box: r('#qpg-text'),
    audio: r('#qpg-audio'), bin: r('#qpg-bin'), go: r('#qpg-go'), stops: r('#qpg-stops'), pills: [...document.querySelectorAll('#qpg-stops button')].map(e => { const b = e.getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom, w: b.width, h: b.height, cut: e.scrollWidth > e.clientWidth + 1 }; }) }; });
const hit = (a, b) => a && b && a.l < b.r - .5 && b.l < a.r - .5 && a.t < b.b - .5 && b.t < a.b - .5;
const inside = (a, c) => a && c && a.l >= c.l - .5 && a.r <= c.r + .5 && a.t >= c.t - .5 && a.b <= c.b + .5;
function layout(T, B, phone, stacked) {
  const all = ['title', 'field', 'audio', 'bin', 'box', 'go', 'stops'];
  ok(B.sw <= B.vw && all.every(k => inside(B[k], B.col)) && B.col.l >= 0 && B.col.r <= B.vw + .5, T + 'nothing leaves the housing or the screen, scroll width ' + B.sw + ' of ' + B.vw + ', ' + all.filter(k => !inside(B[k], B.col)).join(' '));
  const pairs = [['audio', 'bin'], ['audio', 'box'], ['bin', 'box'], ['audio', 'go'], ['bin', 'go'], ['box', 'go'], ['title', 'stops'], ['title', 'field'], ['field', 'stops']];
  const bad = pairs.filter(([a, b]) => hit(B[a], B[b]));
  ok(B.go && bad.length === 0, T + 'no two parts overlap' + (bad.length ? ': ' + bad.map(x => x.join('/')).join(' ') : ''));
  ok(B.pills.length > 0 && B.pills.every(q => inside(q, B.stops) && !q.cut), T + 'the ' + B.pills.length + ' stops sit whole in their track');
  if (stacked) ok(B.title && B.field && B.stops && B.title.b <= B.field.t && B.field.b <= B.stops.t, T + 'the title, then the field, then the minutes');
  else ok(B.stops && B.stops.b <= B.field.t && B.title.l < B.stops.l, T + 'the title and the minutes share the first row, the field under them');
  if (phone) { const small = [B.audio, B.bin, B.go, ...B.pills].filter(q => !q || q.h < 43.5 || q.w < 43.5);
    ok(B.pills.length > 0 && small.length === 0, T + 'every button and stop is at least 44px to touch, ' + small.length + ' short'); }
}

(async () => {
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  const errs = [];

  await S('F1 to F6', async () => {
    g('1920x1080');
    const p = await open(browser, 1920, 1080);
    await S('F1', async () => {
      const s = await p.evaluate(() => { const c = document.querySelector('#quickpg .qpg-col'), a = getComputedStyle(c), b = getComputedStyle(c, '::before');
        return { bw: a.borderTopWidth, rad: a.borderTopLeftRadius, bg: a.backgroundImage, ibw: b.borderTopWidth, ins: [b.top, b.left, b.right, b.bottom] }; });
      ok(s.bw === '1px' && s.rad === '40px' && /gradient/.test(s.bg) && s.ibw === '1px' && s.ins.every(v => v === '9px'), 'F1: one frosted housing with a second pin line 9px inside, ' + JSON.stringify(s));
    });
    await S('F2', async () => {
      const read = () => p.evaluate(() => { const o = document.querySelector('.qpg-field'), i = document.querySelector('.qpg-in'), t = document.getElementById('qpg-text'),
          a = o.getBoundingClientRect(), b = i.getBoundingClientRect(), so = getComputedStyle(o), si = getComputedStyle(i);
        return { gap: [b.left - a.left, b.top - a.top, a.right - b.right, a.bottom - b.bottom], h: a.height, th: t.clientHeight, sh: t.scrollHeight, ov: getComputedStyle(t).overflowY, rad: so.borderTopLeftRadius, bw: [so.borderTopWidth, si.borderTopWidth],
          extra: o.querySelectorAll('canvas,line').length + [...o.querySelectorAll('svg')].filter(s => !s.closest('button')).length, img: so.backgroundImage + si.backgroundImage }; });
      const word = 'and then it happens again ', seen = [];
      for (const lines of [1, 2, 3, 6]) {
        await p.fill('#qpg-text', lines === 1 ? 'Short.' : Array(lines).fill('One more line of it.').join('\n'));
        await p.waitForTimeout(120); seen.push(await read());
      }
      const [a, b, c, d] = seen;
      ok(a.bw.join() === '1px,1px' && a.extra === 0 && a.img === 'nonenone', 'F2: the field is two hairlines and nothing else, no ticks, ' + JSON.stringify({ bw: a.bw, extra: a.extra, img: a.img }));
      ok(seen.every(s => s.gap.every(v => Math.abs(v - 10) <= 1)), 'F2: the outer line holds the inner box within 1px at one, two, three and six lines, ' + JSON.stringify(seen.map(s => s.gap)));
      /* CHANGED 28 December: the box is 44 high at one line, the tap floor, so each height carries 14 of its own padding */
      ok(a.th === 44 && b.th === 74 && c.th === 104 && d.th === 104 && d.sh > d.th && d.ov === 'auto', 'F2: one line grows to three and then scrolls, ' + JSON.stringify(seen.map(s => [s.th, s.sh, s.ov])));
      ok(Math.abs(a.h - 140) <= 1 && b.h > a.h && c.h > b.h && Math.abs(d.h - c.h) <= 1 && seen.every(s => s.rad === a.rad), 'F2: 140px at one line, the ring grows with the words and keeps its ends, ' + JSON.stringify(seen.map(s => [s.h, s.rad])));
      await p.focus('#qpg-text');
      await p.waitForTimeout(400);
      const f = await p.evaluate(() => ({ in_: getComputedStyle(document.querySelector('.qpg-in')).borderTopColor, o: getComputedStyle(document.getElementById('qpg-text')).outlineStyle }));
      ok(f.in_ === 'rgb(47, 111, 143)' && f.o === 'none', 'F2: focus shows on the inner pin line, no outline box, ' + JSON.stringify(f));
      await p.fill('#qpg-text', '');
    });
    await S('F3', async () => {
      const at = () => p.evaluate(() => ['qpg-audio', 'qpg-bin'].map(id => { const b = document.getElementById(id); return { p: b.getAttribute('aria-pressed'), bg: getComputedStyle(b).backgroundColor, name: b.getAttribute('aria-label') }; }));
      await p.evaluate(() => { window.__can = [stVoiceCan, stToneCan]; stVoiceCan = () => true; stToneCan = () => true; relAudioSet('voice', true); relAudioSet('tone', true); qpgSync(); });
      let s = await at();
      ok(s.every(x => x.p === 'true' && x.bg === 'rgb(126, 184, 212)') && s[0].name === 'Audiobook' && s[1].name === 'Binaural', 'F3: Audiobook and Binaural are on, ' + JSON.stringify(s));
      for (const [i, id] of [[0, '#qpg-audio'], [1, '#qpg-bin']]) {
        await p.click(id); await p.waitForTimeout(400); const off = (await at())[i];
        const pref = await p.evaluate(i => i ? relToneOn() : relVoiceWanted(), i);
        await p.click(id); await p.waitForTimeout(400); const on = (await at())[i];
        ok(off.p === 'false' && off.bg === 'rgb(255, 255, 255)' && !pref && on.p === 'true', 'F3: ' + on.name + ' turns off (white) and on again, ' + JSON.stringify({ off, pref, on: on.p }));
      }
      await p.evaluate(() => { stToneCan = () => false; qpgSync(); });
      await p.click('#qpg-bin', { force: true });
      const r = await p.evaluate(() => ({ s: document.getElementById('status').textContent, p: document.getElementById('qpg-bin').getAttribute('aria-pressed') }));
      ok(/cannot play the binaural tone/.test(r.s), 'F3: a device that cannot play the tone is refused in words, ' + JSON.stringify(r));
      await p.evaluate(() => { [stVoiceCan, stToneCan] = window.__can; qpgSync(); status(''); });
    });
    await S('F4', async () => {
      const read = () => p.evaluate(() => ({ list: [...document.querySelectorAll('#qpg-stops [role=radio]')].map(b => +b.getAttribute('data-total')), doses: REL_DOSES.slice(),
        txt: [...document.querySelectorAll('#qpg-stops [role=radio]')].map(b => b.textContent), aria: [...document.querySelectorAll('#qpg-stops [role=radio]')].map(b => b.getAttribute('aria-label')),
        group: document.getElementById('qpg-stops').getAttribute('aria-label'), tip: document.getElementById('qpg-stops').title, head: document.querySelector('.qpg-lab').textContent, speed: RUN.speed,
        want: REL_DOSES.map(d => String(Math.round(d * REL_SPACE_W * REL_WORD_S / Math.max(.5, .8 * Math.max(.5, Math.min(2, Math.round(220 / (RUN.speed || 2.2)) / 100))) / 6) / 10)) }));
      const a = await read();
      ok(a.list.join() === a.doses.join() && a.list.length > 0, 'F4: the stops are REL_DOSES, ' + a.list.join(' '));
      ok(a.head === 'Minutes' && a.txt.join() === a.want.join() && a.aria.every((v, i) => v === 'Up to ' + a.want[i] + ' minutes') && /^Up to [\d.]+ minutes$/.test(a.group) && a.tip === a.group, 'F4: under "Minutes" each reads its real time, ' + a.txt.join(' ') + ', and the names say Up to, ' + JSON.stringify(a.group));
      const b = await p.evaluate(() => { window.__sp = RUN.speed; RUN.speed = 2.2 / 1.5; qpgRender(); return [...document.querySelectorAll('#qpg-stops [role=radio]')].map(x => x.textContent); });
      const c = await read();
      ok(b.join() === c.want.join() && b.join() !== a.txt.join(), 'F4: at speed 1.5 the labels follow, ' + b.join(' '));
      /* and they are the pace a run really opens at: open one, and read the run's own spacing */
      await p.fill('#qpg-text', SAID); await p.click('#qpg-go'); await p.waitForSelector('.qpop-card');
      const r = await p.evaluate(() => ({ pace: RUN.pace, want: REL_DOSES.map(d => String(Math.round(d * relSpace() / 6) / 10)) }));
      const real = await p.evaluate(() => { const o = RUN.morn; const a = [relReal(1), relReal(1.25), relReal(.5)]; RUN.morn = {}; a.push(relReal(1)); RUN.morn = o; return a; });
      ok(real.map(x => +x.toFixed(2)).join() === '0.8,1,0.5,1', 'F4: 1 shown is 0.8 spoken, 1.25 is the old 1, nothing goes under half, and a morning keeps its own, ' + JSON.stringify(real));
      ok(r.pace === 1.5 && r.want.join() === b.join(), 'F4: a run opened at that speed holds each line as the labels were worked, ' + JSON.stringify(r));
      await p.evaluate(() => { relClose(); RUN.speed = window.__sp; qpgRender(); });
      await p.waitForTimeout(400); await p.fill('#qpg-text', '');
    });
    await S('F5 F6', async () => {
      const doses = await p.evaluate(() => REL_DOSES.slice()), runs = [];
      for (const total of [doses[0], doses[doses.length - 1]]) {
        await p.fill('#qpg-text', SAID);
        await p.click('#qpg-stops [data-total="' + total + '"]');
        await p.evaluate(() => { window.__pick = null; if (!window.__rp) { window.__rp = relPick; relPick = function (ids, from) { window.__pick = { ids: ids.length, from }; return window.__rp.apply(this, arguments); }; } });
        await p.click('#qpg-go'); await p.waitForSelector('.qpop-ring .qpop-n');
        const r = await p.evaluate(() => { let said = 0; for (let i = 0; i < RUN.plan.length; i++) if (relAt(i) && relAt(i).n) said += RUN.dose;
          return { pick: window.__pick, open: RUN.open, total: RUN.qrReady && RUN.qrReady.total, lanes: RUN.plan.length, dose: RUN.dose, want: relDoseFor(RUN.plan.length, RUN.qrReady.total), said,
            time: document.querySelector('.qpop-ring b').textContent, dial: relMMSS(relNomSec(null)), mmss: relMMSS(said * relSpace()), count: document.querySelector('.qpop-ring .qpop-n').textContent }; });
        runs.push(r);
        ok(r.open && r.pick && r.pick.ids > 0 && r.total === total && r.dose === r.want, 'F5: the bolt opens a run that is given the chosen ' + total + ', ' + JSON.stringify({ pick: r.pick, total: r.total, lanes: r.lanes, dose: r.dose }));
        ok(r.count === r.said + (r.said === 1 ? ' pattern' : ' patterns') && r.said > 0 && r.time === r.dial && r.time === r.mmss, 'F6: the session shows its own time and count together, "' + r.time + ' · ' + r.count + '", the run says ' + r.said + ' lines and its dial reads ' + r.dial);
        await p.evaluate(() => relClose()); await p.waitForTimeout(500);
      }
      ok(runs[0].said !== runs[1].said, 'F5: a different stop is a different run, ' + runs[0].said + ' against ' + runs[1].said + ' lines');
      await p.fill('#qpg-text', SAID); await p.focus('#qpg-text'); await p.keyboard.press('End'); await p.keyboard.press('Shift+Enter');
      const sh = await p.evaluate(() => ({ v: document.getElementById('qpg-text').value, open: !!document.querySelector('.qpop-card') }));
      await p.keyboard.type('Then I go quiet.');
      await p.keyboard.press('Enter'); await p.waitForTimeout(700);
      const en = await p.evaluate(() => ({ open: !!document.querySelector('.qpop-card'), phase: RUN.phase, q: (document.querySelector('.qpop-q') || {}).textContent }));
      ok(sh.v === SAID + '\n' && !sh.open && en.open && en.phase === 'idle' && en.q === '\u201C' + SAID + ' Then I go quiet.\u201D', 'F5: Shift and Enter is a new line; Enter opens the ready screen with both lines and starts nothing, ' + JSON.stringify({ sh: sh.open, en }));
      await p.evaluate(() => relClose()); await p.waitForTimeout(500);
    });
    errs.push(...p.errs); await p.cx.close();
  });

  for (const [W, H] of [[1920, 1080], [1280, 720], [390, 844]]) await S('F8 ' + W, async () => {
    const T = 'F8: ' + W + 'x' + H + ': ', phone = W < 500, stacked = phone || H <= 760;
    g(W + 'x' + H);
    const p = await open(browser, W, H);
    layout(T, await boxes(p), phone, stacked);
    await p.fill('#qpg-text', Array(30).fill('it happens again').join(' '));
    layout(T + 'three lines typed: ', await boxes(p), phone, stacked);
    if (W !== 1280) {
      await p.evaluate(() => { window.__doses = REL_DOSES; REL_DOSES = [10, 20, 40, 60, 80, 100]; qpgRender(); });
      const B = await boxes(p);
      ok(B.pills.length === 6 && B.sw <= B.vw && inside(B.stops, B.col) && !hit(B.stops, B.title) && B.pills.every(q => inside(q, B.stops) && !q.cut && (!phone || (q.h >= 43.5 && q.w >= 43.5))), 'F7: ' + W + 'x' + H + ': six stops fit, ' + B.pills.length + ' pills, narrowest ' + Math.min(...B.pills.map(q => q.w)).toFixed(0) + 'px');
      await p.evaluate(() => { REL_DOSES = window.__doses; qpgRender(); });
    }
    if (phone) {
      /* F6 on the phone: the time and the count are on the card, not only in the page */
      await p.fill('#qpg-text', SAID); await p.click('#qpg-go'); await p.waitForSelector('.qpop-ring .qpop-n'); await p.waitForTimeout(600);
      const s = await p.evaluate(() => { const r = q => { const b = document.querySelector(q).getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom }; }; return { card: r('.qpop-card'), time: r('.qpop-ring b'), count: r('.qpop-ring .qpop-n') }; });
      ok(inside(s.time, s.card) && inside(s.count, s.card), T + 'the ready card shows the time and the number of patterns, ' + JSON.stringify(s));
    }
    errs.push(...p.errs); await p.cx.close();
  });

  await S('F9', async () => {
    g('keyboard');
    const p = await open(browser, 1920, 1080);
    await p.focus('#qpg-text');
    const order = [], rings = [];
    for (let i = 0; i < 5; i++) {
      await p.keyboard.press('Tab');
      const s = await p.evaluate(() => { const e = document.activeElement, c = getComputedStyle(e); return { id: e.id || (e.getAttribute('role') === 'radio' ? 'stop' : e.tagName), ring: c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) >= 2 }; });
      order.push(s.id); rings.push(s.ring);
    }
    ok(order.join() === 'qpg-audio,qpg-bin,qpg-music,stop,qpg-go' && rings.every(Boolean), 'F9: Tab goes line, sounds, stops, bolt, each with a ring, ' + order.join(' ') + ' ' + rings.join(' '));
    await p.focus('#qpg-stops [aria-checked=true]');
    const at = () => p.evaluate(() => ({ t: QPG.total, f: +document.activeElement.getAttribute('data-total'), d: REL_DOSES.slice(), tab: document.querySelectorAll('#qpg-stops [tabindex="0"]').length }));
    const a = await at(); await p.keyboard.press('ArrowLeft'); const b = await at(); await p.keyboard.press('ArrowRight'); const c = await at();
    ok(b.t === a.d[a.d.indexOf(a.t) - 1] && b.f === b.t && c.t === a.t && c.f === c.t && c.tab === 1, 'F9: the arrows move the choice and the focus, ' + [a.t, b.t, c.t].join(' '));
    errs.push(...p.errs); await p.cx.close();
  });

  /* F10, 25 December: "say bank if you feel strong resistance", in a Quick run
     too. A word and a tap each keep the line on screen in the bank */
  await S('F10', async () => {
    g('bank said or tapped in a Quick run');
    const p = await open(browser, 1600, 1000);
    await p.evaluate(() => { window.__recs = []; window.SpeechRecognition = window.webkitSpeechRecognition = function () { window.__recs.push(this); this.start = this.stop = this.abort = function () {}; };
      loadP(0); CHARGES.forEach(c => { S.charge[c] = 7; }); pSave(); ftAuto = () => false; setTab(TAB.QUICK); render(); });
    await p.mouse.click(5, 5);
    await p.evaluate(said => { qpgRun(said, null, null); }, SAID);
    await p.click('#relqrgo');
    await p.waitForSelector('#relqr [aria-current="true"]', { timeout: 30000 });
    const said = await p.evaluate(() => { const row = document.querySelector('#relqr [aria-current="true"]'), k = row.getAttribute('data-relh');
      SFX_ROW = null; const rec = REL_LV.rec; if (rec) rec.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: 'bank', confidence: 0.95 }], { isFinal: true })] });
      const now = document.querySelector('#relqr [data-relh="' + k + '"]'), m = now.querySelector('.rel-cr-m');
      return { k, rec: !!rec, mark: RUN.heavy[k] || '', seen: getComputedStyle(m).visibility === 'visible' && now.getAttribute('aria-pressed') === 'true', sound: SFX_ROW && SFX_ROW.k, text: now.querySelector('.rel-cr-t').textContent }; });
    ok(said.rec && said.mark === 'bank' && said.seen && said.sound === 'bank', 'F10: the word banks the line on screen, shows it and sounds ' + JSON.stringify(said));
    /* the tap is on the next line, once it is the one being said */
    await p.waitForFunction(k => { const r = document.querySelector('#relqr [aria-current="true"]'); return r && r.getAttribute('data-relh') !== k; }, said.k, { timeout: 30000 });
    const k2 = await p.evaluate(() => document.querySelector('#relqr [aria-current="true"]').getAttribute('data-relh'));
    await p.click('#relqr [data-relh="' + k2 + '"]', { force: true });
    ok(await p.evaluate(k => RUN.heavy[k] === 'bank', k2), 'F10: a tap banks a line too');
    await p.click('#relqrstop');
    await p.waitForFunction(() => CURP.meter.qr && CURP.meter.qr.runs.length > 0, null, { timeout: 30000 });
    const rec = await p.evaluate(() => ({ heavy: CURP.meter.heavy.slice(), words: CURP.meter.heavy.map(k => (meterHeavyText(CURP, k) || {}).x), valid: !!validateProfile(JSON.parse(JSON.stringify(CURP))).ok }));
    ok(rec.heavy.length >= 1 && rec.words.indexOf(said.text) >= 0, 'F10: the banked line is on the record with its words ' + JSON.stringify(rec));
    ok(rec.valid, 'F10: and the record still passes the boundary');
    errs.push(...p.errs); await p.cx.close();
  });

  g('F11 a draft the browser refuses is said');
  await S('F11', async () => {
    const p = await open(browser, 1280, 720);
    const said = () => p.evaluate(() => MSG_LOG.filter(m => m.kind === 'fail' && /would not save/.test(m.msg)).length);
    await p.evaluate(() => { loadP(0); pSave(); setTab(TAB.QUICK); render(); });
    await p.evaluate(() => { window.__set = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) {
      if (String(k).indexOf('source.quickdraft.') === 0) throw new DOMException('full', 'QuotaExceededError'); return window.__set.call(this, k, v); }; });
    await p.fill('#qpg-text', 'I was tense');
    await p.type('#qpg-text', ' all day');
    ok(await said() === 1 && (await p.inputValue('#qpg-text')) === 'I was tense all day', 'F11: a full store is reported once and the words stay in the box, ' + await said());
    await p.evaluate(() => { Storage.prototype.setItem = window.__set; });
    errs.push(...p.errs); await p.cx.close();
  });

  ok(errs.length === 0, 'no console error on any page: ' + JSON.stringify(errs.slice(0, 3)));
  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { console.log('FAILED:\n  ' + fails.join('\n  ')); process.exitCode = 1; }
})().catch(e => { console.error(e); process.exitCode = 1; });
