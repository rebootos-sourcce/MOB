#!/usr/bin/env node
/* ============================================================
   THE PRESET BUTTONS ON THE QUICK RELEASE, 31 December. node tests/presets.js

   His words: "if they click on the thing, click a button like Fear of the Dark
   ... it automatically populates a quick release field and then they could run
   the release from there", and "What if a person has run through a few of
   these? Do these disappear off their board? Does something new come on?"

   FILL    a button fills the box and nothing starts; Start is the person's press
   DONE    a release run to its end from a button marks it for the day; one left
           at the ready screen or ended early marks nothing
   NEXT    the next day it steps aside: a kept story's line comes in first, else
           the next one not yet done; a newer story that carries it brings it back
   HABIT   the box opens on "I can't stop" and the grip release hears the word
   TURNS   no name is on two boards of one turn
   KEPT    nothing is sent, the record's shape does not move, a worked example
           keeps nothing and a deleted profile's note goes with it
   PHONE   no name touches its button's edge; only a library group has a symbol

        NODE_PATH=<playwright> node tests/presets.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const FILE = 'file://' + path.join(__dirname, '..', 'source.html');
let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('  FAIL  ' + m); } };
const g = t => console.log('\n=== ' + t + ' ===');

(async () => {
  const browser = await chromium.launch();
  const sent = [], errs = [];
  async function open(w, h) {
    const cx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500 });
    const p = await cx.newPage(); p.cx = cx; p.setDefaultTimeout(15000);
    p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
    p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) sent.push(r.url().slice(0, 120)); });
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
    await p.waitForTimeout(400);
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose();
      document.querySelectorAll('#login,.ob,#ftut').forEach(e => e.remove());
      ftBefore = () => false; ftAuto = () => false; window.QR_WALK_OFF = true;
      REL_WORD_S = 0.0004; REL_GAP_S = 0.001; REL_HEAD_S = 0; REL_FRAME_S = 0;
      CHARGES.forEach(c => { S.charge[c] = 7; }); pSave(); relAudioSet('voice', false);
      setTab(TAB.QUICK); render(); });
    await p.waitForTimeout(500);
    return p;
  }
  const board = p => p.evaluate(() => { qpgRender(); return [...document.querySelectorAll('.pre-board .pre-w')].map(b => ({ n: b.dataset.name, done: b.classList.contains('pre-done'), tip: b.dataset.tip })); });
  const press = (p, name) => p.locator('#pre-view [data-name="' + name + '"]').click();
  const box = p => p.evaluate(() => { const t = document.getElementById('qpg-text'); return { v: t.value, at: t.selectionStart, open: !!RUN.open }; });
  const start = async p => { await p.locator('#qpg-go').click(); await p.waitForTimeout(300); };
  const close = async p => { await p.evaluate(() => { try { relClose(); } catch (e) {} }); await p.waitForTimeout(200); };
  /* Begin, and wait for the receipt the finished run leaves */
  async function finish(p) {
    const had = await p.evaluate(() => rcptOf(CURP.id, false).length);
    await p.evaluate(() => { const b = document.getElementById('relqrgo') || document.getElementById('relbegin'); b.click(); });
    await p.waitForFunction(h => rcptOf(CURP.id, false).length > h, had, { timeout: 90000 });
    await p.waitForTimeout(300);
    const halted = await p.evaluate(() => rcptOf(CURP.id, false).slice(-1)[0].halted);
    await close(p);
    return halted;
  }
  /* every receipt moved back a day, which is the next day as the page reads it */
  const tomorrow = p => p.evaluate(() => { const L = rcptRead();
    L.rows.forEach(r => { r.t = new Date(Date.parse(r.t) - 864e5 * 1.01).toISOString(); });
    STORE.set(RCPT_KEY, JSON.stringify({ v: RCPT_V, rows: L.rows })); });
  const tell = (p, text) => p.evaluate(t => { CURP.story = CURP.story || { entries: [] };
    CURP.story.entries.push({ t: new Date().toISOString(), text: t }); }, text);

  const p = await open(1440, 900);
  g('FILL');
  const wired = await p.evaluate(() => ({ lines: new Set(PRESET_ORDER.map(x => PRESET_BY[x].line)).size, names: PRESET_ORDER.length,
    grid: PRESET_LIB.map(x => x[2].length).join(), top: PRESET_TOP.every(t => !!PRESET_BY[t[1]]), who: !!presetWho() }));
  ok(wired.lines === wired.names && wired.grid === '9,9,9,9,9,9' && wired.top && wired.who, 'six groups of nine, one name one line, on a real record: ' + JSON.stringify(wired));
  const first = await board(p);
  ok(first.length === 12 && first.every(b => !b.done), 'twelve on the board, none done');
  await press(p, 'Feeling alone'); await p.waitForTimeout(600);
  let b = await box(p);
  ok(b.v === "I'm alone" && b.at === b.v.length && !b.open, 'a button fills the box, the cursor after it, and nothing starts: ' + JSON.stringify(b));

  g('DONE');
  await start(p);
  ok(await p.evaluate(() => !!RUN.open && RUN.phase !== 'run' && !!document.getElementById('relqrgo')), 'Start opens the ready screen and runs nothing');
  await close(p);
  ok((await board(p)).every(x => !x.done), 'a run left at the ready screen marks nothing');
  await p.evaluate(() => { REL_WORD_S = 0.4; }); await start(p);
  await p.evaluate(() => document.getElementById('relqrgo').click()); await p.waitForTimeout(2500);
  await close(p); await p.waitForTimeout(800);
  await p.evaluate(() => { REL_WORD_S = 0.0004; });
  ok((await board(p)).every(x => !x.done), 'a run cut short marks nothing');
  await press(p, 'Feeling alone'); await p.waitForTimeout(600); await start(p);
  const halted = await finish(p);
  ok(await p.evaluate(() => !!document.querySelector('.pre-board [data-name="Feeling alone"].pre-done')), 'the mark is there as the pop-up closes');
  let now = await board(p);
  const slot = first.findIndex(x => x.n === 'Feeling alone');
  ok(!halted && now[slot].n === 'Feeling alone' && now[slot].done && now.filter(x => x.done).length === 1, 'run to its end, it keeps its place with a mark: ' + JSON.stringify(now.filter(x => x.done)));

  g('NEXT');
  await tell(p, 'Failure is not an option in this house.');
  await tomorrow(p);
  now = await board(p);
  ok(now[slot].n === 'Failure' && !now.some(x => x.n === 'Feeling alone'), 'the next day it steps aside and the kept story\u2019s line comes in: ' + now[slot].n);
  ok(now.every((x, i) => i === slot || x.n === first[i].n), 'and nothing else moves');
  await p.locator('[data-view="lib"]').click(); await p.locator('.pre-tab[data-g="5"]').click(); await p.waitForTimeout(300);
  ok(await p.evaluate(() => document.querySelector('.pre-list [data-name="Feeling alone"]').classList.contains('pre-done')), 'it stays in the library with its mark');
  ok(await p.evaluate(() => !document.querySelector('.pre-list .pre-w:not(.pre-done) svg') && document.querySelectorAll('.pre-tab svg').length === 6), 'only the group carries a symbol');
  await p.locator('[data-view="top"]').click(); await p.waitForTimeout(300);
  const turns = await p.evaluate(() => { const s = presetSets(), all = [].concat(...s); return { n: s.length, all: all.length, one: new Set(all).size, left: PRESET_ORDER.filter(x => all.indexOf(x) < 0) }; });
  ok(turns.all === turns.one && turns.left.join() === 'Feeling alone', 'a whole turn shows each name once, all but the one stepped aside: ' + JSON.stringify(turns));
  const seen = [];
  for (let i = 0; i < turns.n; i++) { seen.push((await board(p)).map(x => x.n).join('|')); await p.locator('.pre-turn').click(); await p.waitForTimeout(600); }
  ok(new Set(seen).size === turns.n && (await board(p)).map(x => x.n).join('|') === seen[0], 'the arrow walks every board and comes back to the first');
  await p.waitForTimeout(50); await tell(p, "I'm alone again tonight.");
  now = await board(p);
  const back = now.find(x => x.n === 'Feeling alone');
  ok(back && !back.done && /It came back\.$/.test(back.tip), 'a newer story that carries it brings it back and says so: ' + JSON.stringify(back));
  /* with no story behind it, the next one not yet done */
  await p.evaluate(() => { CURP.story.entries = []; });
  await press(p, 'How I look'); await p.waitForTimeout(600); await start(p); await finish(p);
  const before = await board(p), at = before.findIndex(x => x.n === 'How I look');
  await tomorrow(p); now = await board(p);
  ok(now[at].n !== 'How I look' && !before.some(x => x.n === now[at].n) && !now[at].done, 'with no story, the next one not yet done takes the place: ' + now[at].n);

  g('HABIT');
  const h = "A habit I can't stop";
  if (!(await board(p)).some(x => x.n === h)) ok(false, 'the habit is on the board');
  await press(p, h); await p.waitForTimeout(600);
  b = await box(p);
  ok(b.v === "I can't stop " && b.at === b.v.length && !b.open, 'the box opens on "I can\'t stop", the cursor after it: ' + JSON.stringify(b));
  await p.keyboard.type('scrolling'); await start(p);
  ok(await p.evaluate(() => !!gripRun() && gripRun().thing === 'scrolling' && RUN.phase === 'welcome'), 'the grip release hears it and waits on Begin');
  await finish(p);
  ok((await board(p)).some(x => x.n === h && x.done), 'run to its end, the habit is marked');

  g('KEPT');
  const kept = await p.evaluate(() => ({ rec: Object.keys(CURP).filter(k => /preset/i.test(k)), note: !!STORE.get('source.presets.' + CURP.id),
    out: /source\.presets|Feeling alone/.test(JSON.stringify(CURP)) }));
  ok(!kept.rec.length && kept.note && !kept.out, 'the note sits beside the record and not in it: ' + JSON.stringify(kept));
  const gone = await p.evaluate(() => { const id = CURP.id; pNew('Two'); setTab(TAB.QUICK); render();
    const other = [...document.querySelectorAll('.pre-board .pre-done')].length; profDelete(id);
    return { other, note: STORE.get('source.presets.' + id) || '' }; });
  ok(!gone.other && !gone.note, 'another profile sees no marks, and a deleted one takes its note: ' + JSON.stringify(gone));
  const ex = await p.evaluate(() => { loadP(0); showMark(CURP); setTab(TAB.QUICK); qpgRender(); return { ex: showOnly(CURP), who: presetWho(), done: document.querySelectorAll('.pre-done').length }; });
  ok(ex.ex && !ex.who && !ex.done, 'a worked example keeps nothing: ' + JSON.stringify(ex));
  await p.cx.close();

  g('PHONE');
  const q = await open(390, 844);
  const edges = () => q.evaluate(() => [...document.querySelectorAll('#pre-view .pre-w')].filter(b => { const r = document.createRange(); r.selectNodeContents(b.querySelector('span'));
    const o = b.getBoundingClientRect(); return [...r.getClientRects()].some(t => t.left - o.left < 7 || o.right - t.right < 7 || t.top < o.top || t.bottom > o.bottom) || o.height < 43.9; }).map(b => b.textContent));
  const tight = [];
  const boards = await q.evaluate(() => presetSets().length);
  for (let i = 0; i < boards; i++) { await q.evaluate(k => { PRESET_SET = k; presetBody(); }, i); tight.push(...await edges()); }
  await q.locator('[data-view="lib"]').click();
  for (let i = 0; i < 6; i++) { await q.locator('.pre-tab[data-g="' + i + '"]').click(); await q.waitForTimeout(300); tight.push(...await edges()); }
  ok(!tight.length, 'no name touches its edge at 390: ' + tight.join(', '));
  await q.cx.close();

  ok(!sent.length, 'nothing is sent: ' + sent.slice(0, 3).join(' '));
  ok(!errs.length, 'no page error: ' + errs.slice(0, 3).join(' | '));
  await browser.close();
  console.log('\n===== ' + (n - bad) + ' passed, ' + bad + ' failed =====');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log(e); process.exit(1); });
