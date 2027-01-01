#!/usr/bin/env node
/* ============================================================
   THE PRESET BUTTONS ON THE QUICK RELEASE, 31 December. node tests/presets.js

   His words: "if they click on the thing, click a button like Fear of the Dark
   ... it automatically populates a quick release field and then they could run
   the release from there", and "What if a person has run through a few of
   these? Do these disappear off their board? Does something new come on?"

   FILL    a button fills the box and nothing starts; Start is the person's press
   PLAYS   each button's unchanged words play the address listed here, edited words go to the word reader
   BLANK   a person with nothing on their record can start every one of the fifty four, at both sizes
   SPEED   a draw with a hundred and twenty stories kept is under 50 ms
   OLD     a receipt as trunk's build writes it still loads and is drawn over
   DONE    a release run to its end from a button marks it for the day; one left
           at the ready screen or ended early marks nothing
   NEXT    the next day it steps aside: a kept story's line comes in first, else
           the next one not yet done; a newer story that carries it brings it back
   HABIT   the box opens on "I'm addicted to", the grip release hears the word, the bare words start nothing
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
/* what each button plays with its words as it put them, read one by one against the belief */
const PLAYS = [
  ['Fear of the dark', 'Fear'],
  ['Not good enough', 'Unworthiness'],
  ['Letting go', 'Control'],
  ['A broken heart', 'Longing'],
  ['Being found out', 'Shame'],
  ['Feeling alone', 'Separation'],
  ['Worry that won\'t stop', 'Obsession + Hypervigilance'],
  ['Not enough', 'Unworthiness'],
  ['All on me', 'Martyrdom'],
  ['Trusting people', 'Distrust'],
  ['Work is my worth', 'Seeking Validation'],
  ['On my own', 'Disconnection'],
  ['Afraid of everything', 'Fear'],
  ['How I look', 'Self-Judgment (Solar)'],
  ['Losing control', 'Control'],
  ['What people think', 'Need For Approval'],
  ['Working all the time', 'Compulsion'],
  ['Not belonging', 'Self-Exclusion'],
  ['Fear of failing', 'Anxiety'],
  ['Not deserving it', 'Unworthiness'],
  ['Being right', 'Speaking To Be Right'],
  ['Being rejected', 'Rejection'],
  ['Doing it myself', 'Control'],
  ['Not being heard', 'Self-Silencing'],
  ['Taking risks', 'Insecurity'],
  ['Must be perfect', 'Perfectionism'],
  ['Can\'t make mistakes', 'Perfectionism'],
  ['Saying what I mean', 'Self-Silencing'],
  ['Failure', 'Force'],
  ['Not understood', 'Separation'],
  ['Can\'t relax', 'Control'],
  ['Needing approval', 'Need For Approval'],
  ['Asking for help', 'Self-Silencing'],
  ['Getting close', 'Closed Heart'],
  ['Having the answers', 'Stuck In My Head'],
  ['Better alone', 'Closed Heart'],
  ['Always on guard', 'Hypervigilance'],
  ['Just average', 'Comparison'],
  ['Slowing down', 'Compulsion'],
  ['Putting myself first', 'Guilt'],
  ['No time', 'Scarcity'],
  ['Standing out', 'Shame'],
  ['Unsafe at rest', 'Hypervigilance'],
  ['Doubting myself', 'Doubt'],
  ['Staying alert', 'Hypervigilance'],
  ['Needing to be needed', 'Need To Be Needed'],
  ['Money', 'Competition'],
  ['Fitting in', 'People Pleasing'],
  ['Moving forward', 'Resistance'],
  ['Taking up space', 'Self-Silencing'],
  ['A habit I can\'t stop', 'grip Addiction'],
  ['Past hurts', 'Avoidance Of Grief'],
  ['Taking feedback', 'Self-Judgment (Solar)'],
  ['Carrying it alone', 'Martyrdom'],
];

(async () => {
  const browser = await chromium.launch();
  const sent = [], errs = [];
  async function open(w, h, blank) {
    const cx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500 });
    const p = await cx.newPage(); p.cx = cx; p.setDefaultTimeout(15000);
    p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
    p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) sent.push(r.url().slice(0, 120)); });
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
    await p.waitForTimeout(400);
    await p.evaluate(blank => { if (typeof OB !== 'undefined' && OB.open) obClose();
      document.querySelectorAll('#login,.ob,#ftut').forEach(e => e.remove());
      ftBefore = () => false; ftAuto = () => false; window.QR_WALK_OFF = true;
      REL_WORD_S = 0.0004; REL_GAP_S = 0.001; REL_HEAD_S = 0; REL_FRAME_S = 0;
      if (!blank) { CHARGES.forEach(c => { S.charge[c] = 7; }); pSave(); }
      relAudioSet('voice', false); setTab(TAB.QUICK); render(); }, !!blank);
    await p.waitForTimeout(500);
    return p;
  }
  const board = async p => { await p.evaluate(() => qpgRender()); await p.waitForFunction(() => !PRESET_MORE); return p.evaluate(() => { return [...document.querySelectorAll('.pre-board .pre-w')].map(b => ({ n: b.dataset.name, done: b.classList.contains('pre-done'), tip: b.dataset.tip })); }); };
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
  ok(b.v === "I'm addicted to " && b.at === b.v.length && !b.open, 'the box opens on "I\'m addicted to", the cursor after it: ' + JSON.stringify(b));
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

  g('BLANK');
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const z = await open(w, h, true);
    ok(await z.evaluate(() => Object.keys(BY).every(k => !(BY[k].sq > 0))), w + ': the record is blank');
    const names = await z.evaluate(() => PRESET_TOP.map(t => t[1]));
    const stuck = [];
    for (const name of names) {
      await press(z, name); await z.waitForTimeout(450);
      if (name === "A habit I can't stop") await z.keyboard.type('sugar');
      await start(z);
      if (!await z.evaluate(() => !!RUN.open && RUN.plan.length > 0)) stuck.push(name);
      await close(z);
    }
    ok(!stuck.length, w + ': each of the twelve first buttons starts: ' + stuck.join(', '));
    const all = await z.evaluate(() => PRESET_ORDER.filter(name => { const line = PRESET_BY[name].line;
      document.getElementById('qpg-text').value = name === "A habit I can't stop" ? line + 'sugar' : line; qpgGenerate();
      const on = !!RUN.open && RUN.plan.length > 0; try { relClose(); } catch (e) {} return !on; }));
    ok(!all.length, w + ': and each of the fifty four: ' + all.join(', '));
    await z.evaluate(() => { document.getElementById('qpg-text').value = ''; });
    /* the habit's bare words ask for the word */
    await press(z, "A habit I can't stop"); await z.waitForTimeout(500); await start(z);
    const bare = await z.evaluate(() => ({ open: !!RUN.open, said: document.getElementById('status').textContent, box: document.getElementById('qpg-text').value }));
    ok(!bare.open && /Type what it is/.test(bare.said) && bare.box === "I'm addicted to ", w + ': Start on the bare words asks for the word and starts nothing: ' + JSON.stringify(bare));
    for (const word of ['sugar', 'my phone', 'scrolling']) {
      await press(z, "A habit I can't stop"); await z.waitForTimeout(500); await z.keyboard.type(word); await start(z);
      ok(await z.evaluate(v => !!gripRun() && gripRun().thing === v, word), w + ': "' + word + '" reaches the grip release');
      await close(z);
      await z.evaluate(() => { document.getElementById('qpg-text').value = ''; });
    }
    /* their own words that name none: said, with what would let it run */
    const own = await z.evaluate(() => { document.getElementById('qpg-text').value = 'My desk is by the window'; qpgGenerate();
      const a = { open: !!RUN.open, said: document.getElementById('status').textContent };
      document.getElementById('qpg-text').value = 'My desk is by the window and I feel afraid'; qpgGenerate();
      a.then = !!RUN.open; try { relClose(); } catch (e) {} return a; });
    ok(!own.open && /Add how it feels/.test(own.said) && own.then, w + ': typed words naming none are told what to add, and then run: ' + JSON.stringify(own));
    if (w > 1000) {
      await z.evaluate(() => { document.getElementById('qpg-text').value = ''; });
      await press(z, 'How I look'); await z.waitForTimeout(500); await start(z);
      const cut = await finish(z);
      ok(!cut && await z.evaluate(() => rcptOf(CURP.id, false).slice(-1)[0].addr.join() === '46' && !!document.querySelector('.pre-board [data-name="How I look"].pre-done')), 'and a blank person finishes one on the line\u2019s own address, marked');
    }
    await z.cx.close();
  }

  g('PLAYS');
  const y = await open(1440, 900);
  const got = await y.evaluate(() => PRESET_ORDER.map(x => { const l = PRESET_BY[x].line;
    document.getElementById('qpg-text').value = x === "A habit I can't stop" ? l + 'sugar' : l; qpgGenerate();
    const ids = [...new Set(RUN.plan.map(k => +k.split(':')[0]))], grip = !!gripRun(); try { relClose(); } catch (e) {}
    return [x, (grip ? 'grip ' : '') + ids.map(i => BY[i].k).join(' + ')]; }));
  const off = PLAYS.filter(a => (got.find(b => b[0] === a[0]) || [])[1] !== a[1]).map(a => a[0] + ' plays ' + (got.find(b => b[0] === a[0]) || [])[1]);
  ok(got.length === PLAYS.length && PLAYS.length === 54 && !off.length, 'each button plays the address on the list: ' + off.join(', '));
  const edited = await y.evaluate(() => [qpgIds("I'm not enough."), qpgIds("I'm not enough since school")].map(a => a.join()));
  ok(edited[0] === '44' && edited[1] === '108', 'unchanged words play the line\u2019s own address, edited words are read as typed: ' + edited.join(' / '));
  await y.cx.close();

  g('SPEED');
  const f = await open(1440, 900);
  const ms = await f.evaluate(() => {
    CURP.story = { entries: Array.from({ length: 120 }, (_, i) => ({ t: new Date(Date.now() - 36e5 * (200 - i)).toISOString(),
      text: 'Day ' + i + '. The meeting ran long and my manager talked over me again. I went home, ate standing up and did not call my sister back.' })) };
    const old = new Date(Date.now() - 864e5 * 9).toISOString(), n = { v: 1, runs: {}, board: null };
    PRESET_TOP.slice(0, 6).forEach((t, i) => { n.runs['release_old' + i] = t[1]; });
    STORE.set('source.presets.' + CURP.id, JSON.stringify(n));
    /* receipts in the shape trunk writes them, thirteen keys and no more */
    STORE.set(RCPT_KEY, JSON.stringify({ v: RCPT_V, rows: PRESET_TOP.slice(0, 6).map((t, i) => ({ id: 'release_old' + i, pid: CURP.id, t: old, origin: 'quick', addr: [1], lines: 4, said: 2, put: 2, fresh: 0, halted: false, cq0: 40, cq1: 41, dq0: 20, dq1: 19, entry: null })) }));
    const time = () => { const a = performance.now(); presetBody(); return Math.round(performance.now() - a); };
    PRESET_SAID = {}; PRESET_REACH = {}; PRESET_READ = 0; const first = time(); let worst = first, draws = 1; while (PRESET_MORE && draws < 100) { worst = Math.max(worst, time()); draws++; }
    const again = time();
    return { first, worst, draws, again, old: rcptOf(CURP.id, false).length, why: rcptRead().rows.map(rcptWhy).filter(Boolean), moved: presetState().board.slice(0, 6).filter((x, i) => x !== PRESET_TOP[i][1]).length };
  });
  ok(ms.old === 6 && !ms.why.length && ms.moved === 6, 'a receipt as trunk writes it loads, and the next day\u2019s board is read off it: ' + JSON.stringify(ms));
  ok(ms.worst < 50 && ms.again < 50 && ms.draws < 100, 'a draw with 120 stories kept is under 50 ms: worst ' + ms.worst + ' of ' + ms.draws + ', then ' + ms.again);
  await f.cx.close();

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
