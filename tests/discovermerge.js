#!/usr/bin/env node
/* ============================================================
   JOURNAL AND IMPRINTS ARE ONE PAGE, 25 December. His words: "Build merged
   page." Then, on the gap: "there's no like commit bank button", "Add a little
   cha-ching sound to that too", and on the left column: "make that symmetrical
   and clean it all up and just add some like pin lines".

        node tests/discovermerge.js
        ATUNED_FILE=/path/to/other.html     runs it against another build, which
                                            is how it was shown red first
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const LINE = 'I am furious at my brother.';

async function open(b, w, h) {
  const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: w < 500 });
  await p.route('**/*', r => /^(file|data|blob):/.test(r.request().url()) ? r.continue() : r.abort());
  p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
  await p.goto(FILE);
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await p.evaluate(() => { if (typeof pagePopSeenAll === 'function') pagePopSeenAll(); setLighting('snow', true); });
  return p;
}
const vis = (p, q) => p.evaluate(q => { const e = document.querySelector(q); if (!e) return false;
  const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && getComputedStyle(e).visibility !== 'hidden'; }, q);
const box = (p, q) => p.evaluate(q => { const e = document.querySelector(q); if (!e) return null;
  const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, b: r.bottom }; }, q);
const own = p => p.evaluate(() => { loadP(0); setTab(TAB.REFLECT); render(); });

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  try {
    let p = await open(b, 1600, 1000);
    console.log('\n=== one page, and every old door lands on it ===');
    for (const t of ['REFLECT', 'IMPRINTS']) {
      await p.evaluate(t => { setTab(TAB.STORY); STV.dash = false; setTab(TAB.FIELD); setTab(TAB[t]); }, t);
      ok(await vis(p, '#mjcq #stuni') && await vis(p, '#j3host') && await vis(p, '#imp') && await vis(p, '#strel'),
        t + ' lands on CQ, today, the bank and the release together');
    }
    ok(await p.evaluate(() => !document.querySelector('.vt[data-tabk="15"]') && TAB.IMPRINTS === 15), 'the bar has no Imprints door and 15 is still 15');
    ok(!(await vis(p, '#lcol')), 'the developer rail is not on the page');
    ok(await p.evaluate(() => !document.getElementById('j3gen') && ![...document.querySelectorAll('button')].some(e => e.textContent.trim() === 'Imprints' || e.textContent.trim() === 'Generate')), 'no Imprints button and no Generate button');
    await p.evaluate(() => { setTab(TAB.STORY); STV.dash = false; render(); stRender(); });
    ok(await p.evaluate(() => !document.body.classList.contains('mj') && document.getElementById('story').nextElementSibling.id === 'imps'), 'Story gets its host back and is not the merged page');

    console.log('\n=== the columns ===');
    await own(p);
    const L = await box(p, '#imprl'), R = await box(p, '#impsr'), C = await box(p, '#impsl');
    ok(Math.abs(L.w - 371) <= 1 && Math.abs(R.w - 371) <= 1 && Math.abs((C.x - L.x - L.w) - (R.x - C.x - C.w)) <= 1,
      'left and right are 371 and the two gutters match: ' + [L.w, C.w, R.w].map(Math.round));
    const rows = await p.evaluate(() => [...document.querySelectorAll('#impsw [data-impsw], #imprail .ir-views [data-ig]')].map(e => { const r = e.getBoundingClientRect(); return [r.x | 0, r.width | 0, r.height | 0, r.y]; }));
    ok(rows.length === 8 && rows.every(r => r[0] === rows[0][0] && r[1] === rows[0][1] && r[2] === rows[0][2]) && rows[1][3] > rows[0][3],
      'Bank, Vault and the six views are eight rows of one size, Bank over Vault: ' + JSON.stringify(rows));
    ok(!(await vis(p, '#mjview')) && !(await vis(p, '#imprail .ir-hubs')), 'desktop has no View button, and the hub grid waits for Hub');
    await p.click('#imprail [data-ig="band"]');
    ok(await vis(p, '#imprail .ir-hubs'), 'Hub opens the hub grid');
    await p.click('#imprail [data-ig="sab"]');
    ok(await vis(p, '#imprail [data-ig="cx"]') && await vis(p, '#imprail [data-ig="sup"]'), 'Saboteur opens the three complexes');
    await p.click('#imprail [data-ig="story"]');
    ok((await vis(p, '#strpace')) && (await vis(p, '#strdose')) && !(await p.$('#strsetb')), 'the run\'s settings stand open, with no Settings button');
    /* 26 December, the owner: "When I click on bank, story, hub, nothing in my center column changes." */
    console.log('\n=== every row in the left panel moves the middle ===');
    const mid = () => p.evaluate(() => { const v = ['imp', 'impvault'].filter(i => !document.getElementById(i).hidden); const e = document.getElementById(v[0]), r = e.getBoundingClientRect(), b = document.querySelector('.imps-l').getBoundingClientRect(); return { up: v.join(), t: e.innerText.replace(/\s+/g, ' ').trim(), seen: r.top >= b.top - 1 && r.top < b.bottom - 40 }; });
    for (const who of ['own', 'empty', 'example']) {
      if (who === 'empty') await p.evaluate(() => { const e = CURP.story; window.__st = e; CURP.story = Object.assign({}, e, { entries: [] }); impRender(); });
      if (who === 'example') await p.evaluate(() => { CURP.story = window.__st; loadP(8); setTab(TAB.IMPRINTS); });
      const seen = [];
      for (const g of ['band', 'charge', 'sab', 'story']) {
        await p.click('#impsw [data-impsw="vault"]'); const v = await mid();
        await p.click('#imprail [data-ig="' + g + '"]'); const m = await mid(); seen.push(m.t);
        ok(v.up === 'impvault' && m.up === 'imp' && m.seen && m.t !== v.t, who + ': from the vault, ' + g + ' brings the bank back: ' + JSON.stringify([v.up, m.up, m.seen]));
      }
      if (who !== 'own') ok(new Set(seen).size === seen.length, who + ': and each view reads differently');
      await p.click('#imprail [data-ig="charge"]'); await p.click('#impsw [data-impsw="bank"]');
      ok((await mid()).t === seen[3] && await p.evaluate(() => IMP_GROUP === 'story'), who + ': Bank goes back to the sentences');
    }
    await own(p); await p.waitForTimeout(900); /* the page's own arrival settles first */
    const rs = await box(p, '#strel'), sc = await box(p, '#mjsched');
    ok(await p.evaluate(() => !document.querySelector('#strel #strsch') && !!document.querySelector('#mjsched #strsch')) && sc.y - (rs.y + rs.h) >= 20 && sc.y + sc.h <= 1000 && (await vis(p, '#strstime')),
      'the schedule has a card of its own under Release, clear of it, open and on screen: ' + [rs.y + rs.h, sc.y, sc.y + sc.h].map(Math.round));
    ok(await p.evaluate(() => { const m = document.querySelector('#strel .st-rlmid'); return document.getElementById('strun').getBoundingClientRect().bottom <= document.getElementById('strel').getBoundingClientRect().bottom && (!m || m.scrollHeight <= m.clientHeight + 2); }), 'and Release still fits without a scroll');

    console.log('\n=== Talk in the corner ===');
    const mic = await box(p, '#mjcq #j3talk'), orb = await box(p, '#stuni'), cl = await box(p, '#imprl');
    ok(mic.w >= 44 && Math.abs((mic.x + mic.w) - (cl.x + cl.w)) <= 1 && mic.y < orb.y + 40 && mic.x >= orb.x + orb.w,
      'Talk is in the upper right corner of the column and not over the circle: ' + JSON.stringify([mic, orb]));
    console.log('\n=== CQ\'s four symbols, under CQ ===');
    const four = await p.evaluate(() => [...document.querySelectorAll('#mjcq .st-qrl .st-qrl-btn')].map(e => { const r = e.getBoundingClientRect(); return { id: e.id, x: r.x + r.width / 2, y: r.y | 0, w: r.width }; }));
    const colx = await box(p, '#imprl');
    const gaps = four.slice(1).map((f, i) => Math.round(f.x - four[i].x));
    ok(four.length === 4 && four.every(f => f.y === four[0].y && f.w >= 44) && Math.max(...gaps) - Math.min(...gaps) <= 1
      && Math.abs((four[0].x + four[3].x) / 2 - (colx.x + colx.w / 2)) <= 1, 'four in one row, evenly spread and centred: ' + JSON.stringify([four.map(f => f.id), gaps]));
    const snap = () => p.evaluate(() => JSON.stringify(['#stuni', '#mjcq .st-qrl', '#impsw', '#imprail', '#impsl', '#impsr'].map(q => { const r = document.querySelector(q).getBoundingClientRect(); return [r.x | 0, r.y | 0, r.width | 0, r.height | 0]; })));
    const s0 = await snap(); let same = true;
    for (const id of four.map(f => f.id)) { await p.click('#' + id); await p.waitForTimeout(700); if ((await snap()) !== s0) same = false; }
    ok(same && !(await vis(p, '#hubline')), 'a press moves nothing and opens no text field');
    await p.evaluate(() => { if (RUN.open) relClose(); setTab(TAB.REFLECT); render(); });

    console.log('\n=== the keyboard: the whole centre panel is one page to write on ===');
    await p.waitForTimeout(1200);
    const c0 = await box(p, '#stuni'), mid0 = await box(p, '#impsl'), r0 = await box(p, '#impsr');
    ok(await p.evaluate(() => !!document.querySelector('#j3host .j3-hd #sttype') && document.querySelectorAll('#sttype').length === 1), 'one keyboard button, at the head of the centre panel');
    await p.click('#sttype');
    const c1 = await box(p, '#stuni'), mid1 = await box(p, '#impsl'), r1 = await box(p, '#impsr'), tin = await box(p, '#mjin'), done = await box(p, '#mjdone'), bm = await box(p, '#mjmic');
    const bg = () => p.evaluate(() => ['#impsl', '#j3host'].map(q => getComputedStyle(document.querySelector(q)).backgroundColor));
    await p.evaluate(() => setLighting('snow', true)); await p.waitForTimeout(600);
    ok((await bg()).every(c => c === 'rgb(255, 255, 255)'), 'writing is on white in the light look: ' + (await bg()));
    await p.evaluate(() => setLighting('snowdark', true)); await p.waitForTimeout(600);
    ok((await bg()).every(c => c !== 'rgb(255, 255, 255)'), 'and keeps its own ground in the dark look: ' + (await bg()));
    const ink = await p.evaluate(() => getComputedStyle(document.querySelector('#j3host .j3-hd>span')).color);
    ok(+ink.match(/\d+/)[0] > 200, 'with light words on it: ' + ink);
    ok(await p.evaluate(() => getComputedStyle(document.querySelector('#mjsched .r11-schb')).display === 'flex' && getComputedStyle(document.querySelector('#mjsched .r11-days')).display === 'grid'), 'the schedule card is dressed');
    await p.evaluate(() => setLighting('snow', true)); await p.waitForTimeout(600); await p.focus('#mjin');
    ok(await vis(p, '#mjin') && !(await vis(p, '#imp')) && !(await vis(p, '#sttext')), 'the panel is a writing page');
    ok(await p.evaluate(() => document.activeElement.id === 'mjin' && document.activeElement.placeholder === 'Type here'), 'a box that says Type here, with the cursor in it');
    ok(tin.w > mid1.w * 0.85 && mid1.y + mid1.h - (done.y + done.h) < 48 && done.y > tin.y + tin.h - 1 && done.x + done.w > mid1.x + mid1.w - 48 && bm.x + bm.w < done.x + 1 && Math.abs(bm.y - done.y) < 2,
      'pinned at the bottom: the mic, then Done in the lower right corner: ' + [tin, bm, done].map(q => [q.x, q.y, q.w, q.h].map(Math.round)));
    ok(JSON.stringify([c0, mid0, r0]) === JSON.stringify([c1, mid1, r1]), 'and nothing else moves or resizes: ' + JSON.stringify([c0, c1, mid0, mid1]));
    await p.keyboard.type('I am furious at my sister.'); await p.keyboard.press('Shift+Enter');
    ok((await p.inputValue('#mjin')).includes('\n') && !(await p.evaluate(() => ST_TEXT.trim())), 'Shift and Enter is a new line and sends nothing');
    await p.keyboard.press('Enter'); await p.waitForTimeout(500);
    ok((await p.inputValue('#mjin')) === '' && await p.evaluate(() => document.activeElement.id === 'mjin'), 'Enter sends it, and the box is empty with the cursor still in it');
    const card = await box(p, '#j3host .st-colb .j3-card'), tin2 = await box(p, '#mjin');
    ok(card.h > 20 && card.y + card.h <= tin2.y && (await p.textContent('#j3host .st-colb')).includes('sister'), 'the line stands above the box, under Today');
    ok(await p.evaluate(() => stRelModel().sel.length > 0), 'and it is in Release');
    await p.evaluate(() => { window.__SR = window.SpeechRecognition; window.SpeechRecognition = window.webkitSpeechRecognition = function () { const r = this; window.__rec = r; r.start = () => {}; r.stop = r.abort = () => { r.stopped = true; if (r.onend) r.onend(); }; }; });
    await p.click('#mjmic');
    await p.evaluate(() => __rec.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: 'she lied to me' }], { isFinal: true })] }));
    ok((await p.inputValue('#mjin')) === 'she lied to me' && !(await p.evaluate(() => ST_TEXT.includes('lied'))), 'speaking fills the same box, to be read before it is sent');
    await p.click('#mjmic'); ok(await p.evaluate(() => !!__rec.stopped), 'and the mic stops');
    await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    ok(await vis(p, '#imp') && (await p.inputValue('#j3line')) === 'she lied to me', 'Escape goes back to the list and the unsent words are still there');
    await p.evaluate(() => { setTab(TAB.FIELD); setTab(TAB.REFLECT); render(); });
    await p.reload(); await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }); await own(p, true);
    ok((await p.inputValue('#j3line')) === 'she lied to me', 'and across a change of tab and a reload');
    await p.click('#sttype'); await p.click('#mjdone'); await p.waitForTimeout(500);
    ok(await vis(p, '#imp') && (await p.textContent('#j3host .st-colb')).includes('lied'), 'Done sends what is in the box and returns to the lines');
    ok(await p.evaluate(() => !(CURP.story.entries || []).length), 'still nothing in the bank without a yes');
    await p.evaluate(() => { ST_TEXT = ''; ST_PARSED = null; STV.typed = false; stDraft(); stDraftSave(); Object.keys(IMP_PICK).forEach(k => delete IMP_PICK[k]); STV.fed = {}; stRender(); });

    console.log('\n=== a typed line reaches the release: Release now, then Begin ===');
    await p.fill('#j3line', LINE); await p.press('#j3line', 'Enter');
    await p.waitForTimeout(400);
    ok((await p.textContent('#j3host')).includes('furious'), 'the line is under Today');
    const in1 = await p.evaluate(() => ({ rows: document.querySelectorAll('#strel .st-rq').length, off: !document.getElementById('strun') || document.getElementById('strun').disabled,
      sel: stRelModel().sel.map(a => a.i), found: stFound().slice(0, stFound().named || 4).map(a => a.i), kept: ((CURP.story && CURP.story.entries) || []).length }));
    ok(in1.rows > 0 && !in1.off && in1.sel.length > 0 && in1.sel.every(i => in1.found.includes(i)), 'what it named is in Release and Release now is live, with no other press: ' + JSON.stringify(in1));
    ok(in1.kept === 0, 'and nothing is in the bank yet');
    await p.click('#strun'); await p.waitForTimeout(800);
    ok(await p.evaluate(() => RUN.open && /Begin/.test(document.getElementById('rel').textContent)), 'one press of Release now is at Begin');
    await p.evaluate(() => { relClose(); setTab(TAB.REFLECT); render(); });
    /* one taken out stays out */
    const out = await p.evaluate(() => { const x = document.querySelector('#strel [data-rm]'); if (!x) return null; const i = +x.getAttribute('data-rm'); x.dispatchEvent(new MouseEvent('click', { bubbles: true })); stPaintAll(); return { i, back: stRelModel().sel.some(a => a.i === i) }; });
    ok(out && !out.back, 'an address taken out stays out: ' + JSON.stringify(out));

    console.log('\n=== Add to bank: a refused save ===');
    ok(await p.evaluate(() => !document.getElementById('stapply').disabled), 'Add to bank is on once there is something of their own to add');
    await p.evaluate(() => { window.__set = Storage.prototype.setItem; Storage.prototype.setItem = function () { throw new Error('full'); }; window.__bank = []; const s = sfx; window.sfx = function (k) { const r = s.apply(this, arguments); window.__bank.push([k, r]); return r; }; });
    ok((await p.textContent('#j3host #stapply')).trim() === 'Add to bank', 'the button beside today reads Add to bank');
    await p.click('#stapply'); await p.waitForTimeout(500);
    const bad = await p.evaluate(() => ({ t: document.getElementById('stapply').textContent.trim(), words: ST_TEXT, coin: window.__bank.filter(x => x[0] === 'bank').length }));
    ok(/^Not saved/.test(bad.t) && bad.words.includes('furious') && bad.coin === 0, 'it says it did not save, keeps the words and plays no coin: ' + JSON.stringify(bad));
    console.log('\n=== Add to bank: kept ===');
    await p.evaluate(() => { Storage.prototype.setItem = window.__set; window.__p0 = SFX_PLAYED; });
    await p.waitForTimeout(700); await p.click('#stapply'); await p.waitForTimeout(500);
    const good = await p.evaluate(() => ({ t: document.getElementById('stapply').textContent.trim(), words: ST_TEXT, n: CURP.story.entries.length, coin: window.__bank.filter(x => x[0] === 'bank'), played: SFX_PLAYED - window.__p0 }));
    ok(good.t === 'In your bank' && !good.words && good.n === 1, 'once kept it reads In your bank, one entry: ' + JSON.stringify(good));
    /* sfx('bank') goes round through sfxYes and back, so the calls are two and the sound is one */
    ok(good.played === 1 && good.coin.some(x => x[1] === 'bank'), 'and the coin sounded once: ' + JSON.stringify(good));
    console.log('\n=== sound off ===');
    await p.evaluate(() => { sfxSwitch(false); window.__bank = []; });
    await p.fill('#j3line', 'I am ashamed of how I spoke to him.'); await p.press('#j3line', 'Enter'); await p.waitForTimeout(400);
    await p.click('#stapply'); await p.waitForTimeout(500);
    const mute = await p.evaluate(() => ({ n: CURP.story.entries.length, coin: window.__bank.filter(x => x[0] === 'bank') }));
    ok(mute.n === 2 && mute.coin.length === 1 && mute.coin[0][1] === false, 'kept, and silent with sound off: ' + JSON.stringify(mute));

    console.log('\n=== a spoken line ===');
    await p.evaluate(() => { Object.keys(IMP_PICK).forEach(k => delete IMP_PICK[k]); STV.fed = {}; srcTurnCommit('I am terrified of losing the house.'); });
    await p.waitForTimeout(500);
    ok(await p.evaluate(() => stRelModel().sel.length > 0 && !document.getElementById('strun').disabled), 'what was said is in Release with Release now live');
    ok(p.errs.length === 0, 'no page errors at 1600: ' + p.errs.slice(0, 3));
    await p.close();

    console.log('\n=== phone ===');
    p = await open(b, 390, 844);
    await own(p);
    await p.fill('#j3line', LINE); await p.press('#j3line', 'Enter'); await p.waitForTimeout(500);
    const q = async s => (await box(p, s)) || { y: -1, b: -1, w: 0, h: 0 };
    const go = await q('#strun');
    ok(go.y > 700 && go.b <= 844 && go.h >= 44, 'Release now is pinned at the foot: ' + Math.round(go.y) + ' to ' + Math.round(go.b));
    ok(await p.evaluate(() => { const r = document.getElementById('strun').getBoundingClientRect(); const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!e && !!e.closest('#strun'); }), 'and nothing covers it');
    const order = []; for (const s of ['#mjcq', '#j3host', '#strel', '#mjview', '#imp']) order.push((await q(s)).y);
    ok(order.every((y, i) => !i || y > order[i - 1]), 'order is CQ, today, release, View, bank: ' + order.map(Math.round));
    await p.click('#sttype'); await p.waitForTimeout(300);
    const w = await q('#j3host'), t = await q('#mjin'), d = await q('#mjdone');
    ok(w.y <= 1 && Math.abs(w.h - 844) <= 1 && d.b > 844 - 48 && t.y > 600, 'on a phone the writing panel fills the screen with the bar at its foot: ' + [w.y, w.h, t.y, d.b].map(Math.round));
    await p.setViewportSize({ width: 390, height: 480 }); await p.waitForTimeout(300);
    ok((await q('#mjdone')).b <= 481 && (await q('#mjin')).y > 0, 'and the box and Done stay above the on screen keyboard');
    await p.setViewportSize({ width: 390, height: 844 }); await p.click('#mjdone');
    ok(!(await vis(p, '#imprail')) && !(await vis(p, '#impsw')), 'the views and Bank or Vault are folded');
    await p.click('#mjview'); ok(await vis(p, '#imprail') && await vis(p, '#impsw'), 'View opens them');
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'no sideways scroll');
    ok(p.errs.length === 0, 'no page errors at 390: ' + p.errs.slice(0, 3));
  } finally { await b.close(); }
  console.log('\n  ' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
