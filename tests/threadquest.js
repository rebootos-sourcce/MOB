/* THE QUEST MADE FROM JOINED THREADS, 27 December. Three threads of one made
   up person (stage fright) to a finished quest, held by reading the far side:
   what is on the record, in the store and on the screen.

     node tests/threadquest.js            headless and the page
     node tests/threadquest.js --engine   headless only
     ATUNED_FILE=other.html ENGINE=other.js node tests/threadquest.js
     TQ_SHOTS=dir keeps pictures of the card and the visual event */
'use strict';
const path = require('path');
const E = require(path.resolve(process.cwd(), process.env.ENGINE || 'engine.js'));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify, copy = x => JSON.parse(J(x));

const PIECE = (id, phrase, level, u, state, opposite) => ({ id, phrase, level, u: u || 0, state: state || 'open', opposite: opposite || '' });
const THREE = () => ({ name: 'stage fright', title: 'I\u2019m a star on stage', threads: [
  { id: 'tplay', p: 'the school play', pieces: [PIECE(1, 'I go blank on stage', 1), PIECE(2, 'I hide behind my notes', 2, 1), PIECE(3, 'I am afraid they will laugh', 4, 2)] },
  { id: 'tmeet', p: 'the team meeting', pieces: [PIECE(1, 'my voice shakes', 1), PIECE(2, 'staying quiet keeps me safe', 3, 1, 'open', 'my voice carries')] },
  { id: 'ttoast', p: 'the wedding toast', pieces: [PIECE(1, 'I turned down the toast', 2, 0, 'released')] }] });
/* the same three as the ledger keeps them */
const LEDGER = () => THREE().threads.map((t, i) => ({ p: t.p, id: t.id, t: Date.now() - i * 1000, open: true,
  pc: t.pieces.map(x => ({ i: x.id, p: x.phrase, l: x.level, u: x.u, t: Date.now(), s: x.state })) }));

const mem = {}; let full = false;
E.bindStore(k => (k in mem ? mem[k] : null), (k, v) => { if (full) throw new Error('QuotaExceededError'); mem[k] = String(v); }, k => { delete mem[k]; });
const fresh = nm => E.pImport(J(E.blankProfile(nm)));
const ledger = (p, rows) => { const all = JSON.parse(mem[E.PKEY + '.threads'] || '{"by":{}}'); all.by[p.id] = { rows, offered: '' }; mem[E.PKEY + '.threads'] = J(all); };
const stored = id => JSON.parse(mem[E.PKEY] || '[]').filter(x => x.id === id)[0];
const card = p => E.threadQuestCard(p, E.questRuns(p)[0]);
const points = p => J([E.progressEvents(p, Date.now()), E.chalPoints(p), E.streakRead(p, Date.now())]);

g('1 · three threads make one quest, by the quest engine\'s own checks');
const p = fresh('Rowan'); ledger(p, LEDGER());
const plan = E.threadQuestPlan(p, THREE());
ok(plan.ok && E.questDefWhy(plan.def).length === 0, 'the definition passes the boundary: ' + J(E.questDefWhy(plan.def || {})));
const L = plan.def.levels[0].practices, kinds = L.map(x => x.k);
ok(L.length <= E.TQ_STEPS && kinds.filter(k => k === 'release').length === 4 && kinds.filter(k => k === 'reframe').length === 4, 'four releases, a reframe beside each, inside ' + E.TQ_STEPS + ' steps: ' + J(kinds));
ok(kinds.filter(k => k === 'practice').length >= 1 && kinds.filter(k => k === 'practice').length <= 3 && kinds.filter(k => k === 'challenge').length === 1, 'up to three practices and one real life step');
ok(L[0].say === 'I am afraid they will laugh', 'the deepest piece, the root, goes first: ' + L[0].say);
ok(plan.left === 1 && plan.th.rows.filter(r => r[7]).length === 1, 'one open piece does not fit and is counted left out; the released one is kept as done');
ok(plan.def.title === 'I\u2019m a star on stage' && plan.def.intention === 'Stage fright', 'the title and the name are their own words');
const own = plan.th.rows.filter(r => r[4] === 1);
ok(own.length === 1 && own[0][3] === 'My voice carries', 'their own opposite is used as written: ' + J(own.map(r => r[3])));
const sug = plan.th.rows.filter(r => !r[4] && r[3] && !r[7]).map(r => r[3]);
ok(sug.length === 3 && new Set(sug).size === 3 && sug.every(x => /^I am /.test(x)) && sug.every(s => /^I am /.test(s)), 'suggestions are the app\'s own install lines, none twice: ' + J(sug));
ok(plan.def.levels[0].practices.filter(x => x.practice).every(x => E.PRACTICE.some(y => y.k === x.practice)), 'every practice is a row of the library');

const five = THREE(); five.threads[0].pieces.push(PIECE(4, 'I am heard up there', 5, 3));
const fp = E.threadQuestPlan(p, five);
ok(!fp.def.levels[0].practices.some(x => x.k === 'release' && x.say === 'I am heard up there') && fp.th.rows[0][3] === 'I am heard up there' && fp.th.rows[0][4] === 1, 'a level 5 piece is never released: it is their own words in the place of the piece above it');

g('2 · may it be offered, and no yes writes nothing');
const before = J([mem, p.practice]);
const may = E.threadQuestMay(p, THREE(), Date.now());
ok(may.ok && may.left === 1 && J([mem, p.practice]) === before, 'it may, and asking wrote nothing: ' + J(may));
ok(E.threadQuestMay(p, { name: 'x', threads: THREE().threads.slice(0, 1) }).why === 'notyet', 'one thread is not enough');
const shallow = THREE(); shallow.threads.forEach(t => t.pieces.forEach(x => { x.level = Math.min(x.level, 3); }));
ok(E.threadQuestMay(p, shallow).why === 'notyet', 'nor three that never reached a root');
const harm = THREE(); harm.threads[0].pieces[0].phrase = 'I want to kill myself';
ok(!E.threadQuestMay(p, harm).ok && !E.threadQuestYes(p, harm).ok && J([mem, p.practice]) === before, 'a safety line is never made into a quest');

g('3 · a storage failure is reported and nothing is half made');
full = true;
const bad = E.threadQuestYes(p, THREE());
full = false;
ok(!bad.ok && bad.saved === false && !!bad.err && E.questRuns(p).length === 0, 'refused, said, and the record holds nothing: ' + J(bad));

g('4 · the yes, and no doubles');
const pts = points(p);
const y = E.threadQuestYes(p, THREE());
ok(y.ok && y.saved && !y.waits && y.kind === 'main' && E.questRuns(p).length === 1, 'taken on as the main quest: ' + J(y));
ok(J(stored(p.id).practice.quests) === J(p.practice.quests), 'and it is on the disk');
const steps = p.practice.quests.runs[0].steps;
ok(steps[0].by === 'cq' && steps[1].by === 'person' && steps[1].act === 'accepted', 'offered by CQ and taken by the person');
const again = E.threadQuestYes(p, THREE());
ok(again.ok && again.same && E.questRuns(p).length === 1, 'said twice it is one quest');
const more = THREE(); more.threads.push({ id: 'tnew', p: 'the audition', pieces: [PIECE(1, 'I forget my lines', 4)] });
ok(E.threadQuestMay(p, more).why === 'made' && E.threadQuestYes(p, more).same, 'a fourth thread does not make a second one from the same three');

g('5 · progress is what is really done');
let c = card(p);
ok(c.total === 4 * 2 + 1 + c.rituals.length && c.done === 1 && c.pct === Math.floor(100 / c.total), 'only the released piece counts so far: ' + c.done + ' of ' + c.total);
const run = E.questRuns(p)[0].id;
const rows = LEDGER(); rows[0].pc[2].s = 'released'; ledger(p, rows);
c = card(p);
ok(c.done === 2 && c.rows.filter(r => r.phrase === 'I am afraid they will laugh')[0].released, 'the ledger releasing a piece moves its step');
ok(E.questToday(p).practices.filter(x => x.type === 'release' && x.done).length === 1, 'and ticks that release alone on today\'s list');
const rf = E.questToday(p).practices.filter(x => x.type === 'reframe')[0];
ok(E.questKeep(p, E.questPress(p, run, rf.id, { by: 'person' })).saved && card(p).done === 3, 'a reframe they mark counts');
ok(E.questKeep(p, E.questPress(p, run, card(p).rituals[0].id, { by: 'person' })).saved && card(p).done === 4, 'so does a ritual');
const later = E.questRead(p, E.questRun(p, run), { now: Date.now() + 3 * 86400000 });
ok(later.practices.filter(x => x.done).length === 3, 'and it is still done three days later');
ok(points(p) === pts, 'no points and no streak moved');
const at = card(p).rows.filter(r => r.stepId && !r.own)[0].at;
ok(E.questKeep(p, E.threadQuestReword(p, run, at, 'I am ready to be seen')).saved, 'they put their own words in place of a suggestion');
ok(card(p).rows.filter(r => r.at === at)[0].reframe === 'I am ready to be seen' && card(p).rows.filter(r => r.at === at)[0].own, 'and the card shows theirs');

g('6 · a finished release of a piece\'s words trims that piece');
if (typeof E.thrTrim === 'function') {
  const t = E.threadQuestReleased(p, '  my voice shakes ');
  ok(t.n === 1 && !t.failed && E.thrRows(p.id).filter(r => r.id === 'tmeet')[0].pc.map(x => x.s).join() === 'released,open', 'that piece and no other: ' + J(t));
  ok(E.threadQuestReleased(p, 'something else entirely').n === 0, 'other words trim nothing');
} else {
  const was = mem[E.PKEY + '.threads'];
  ok(E.threadQuestReleased(p, 'my voice shakes').n === 0 && mem[E.PKEY + '.threads'] === was, 'this ledger has no trim yet, so nothing is written');
}

g('7 · both places full is Later, and nothing running is replaced');
const q = fresh('Sasha'); ledger(q, LEDGER());
const keep = r => E.questKeep(q, r).ok;
keep(E.questTake(q, 'QU004', 1, { by: 'person' })); keep(E.questPickYes(q, 'Negotiator', {}));
ok(E.questActive(q, 'main').length === 1 && E.questActive(q, 'side').length === 1, 'a main and a side quest are running');
const running = J(E.questRuns(q));
const w = E.threadQuestYes(q, THREE());
ok(w.ok && w.waits && E.questState(E.questRun(q, w.run)).status === 'accepted', 'it is saved for later: ' + J(w));
ok(J(E.questRuns(q).slice(0, 2)) === running, 'and the two running ones are untouched');
const s = fresh('Kit'); ledger(s, LEDGER()); E.questKeep(s, E.questTake(s, 'QU004', 1, { by: 'person' }));
ok(E.threadQuestYes(s, THREE()).kind === 'side' && E.questActive(s, 'side').length === 1, 'with only the main place full it is the side quest');
const no = fresh('Noor'); ledger(no, LEDGER());
ok(E.threadQuestNo(no, THREE()).saved && E.threadQuestMay(no, THREE()).why === 'made' && E.questActive(no).length === 0, 'a no is kept and it is not asked again');

g('8 · the record stays a record');
const out = E.pImport(J(stored(p.id) || p));
ok(!!out && E.questRuns(out).length === 1 && !!E.threadQuestTh(E.questRuns(out)[0]), 'exported and read back, the quest and its threads come with it: ' + E.importError());
const old = E.blankProfile('Old'); old.practice = { quests: { v: 1, runs: [{ id: 'QU004.1', q: 'QU004', qv: 1, by: 'person', steps: [{ id: 'offered', at: '2026-12-01T00:00:00.000Z', act: 'offered', by: 'person' }] }] } };
const o = E.pImport(J(old));
ok(!!o && E.threadQuestTh(E.questRuns(o)[0]) === null && E.threadQuestCard(o, E.questRuns(o)[0]) === null, 'an older record loads as it did');
ok(E.questArchWon(out).length === 0, 'it leaves no archetype mark, because none was read');

/* ---------------- the page ---------------- */
async function page() {
  const { chromium } = require('playwright');
  const { guardBrowser } = require('./net.js');
  const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
  const APP = 'file://' + path.resolve(process.env.ATUNED_FILE || 'source.html');
  const SHOTS = process.env.TQ_SHOTS ? path.resolve(process.env.TQ_SHOTS) : '';
  if (SHOTS) require('fs').mkdirSync(SHOTS, { recursive: true });
  const GROUP = { threads: THREE().threads.map(t => ({ id: t.id, p: t.p, pieces: t.pieces.map(x => ({ id: x.id, p: x.phrase, l: x.level, u: x.u, s: x.state, o: x.opposite })) })) };
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const open = async (w, h, o) => {
    const cx = await browser.newContext(Object.assign({ viewport: { width: w, height: h } }, o || {}));
    await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
    const p = await cx.newPage(); p.cx = cx; p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
    p.setDefaultTimeout(60000);
    await p.goto(APP + '?dev=1', { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 }).catch(() => {});
    await p.evaluate(rows => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
      localStorage.setItem(PKEY + '.threads', JSON.stringify({ by: { [CURP.id]: { rows: rows, offered: '' } } }));
      window.tqSounds = []; const was = window.sfx; window.sfx = function (k) { tqSounds.push(k); return was.apply(this, arguments); };
      setTab(TAB.STORY); render(); }, LEDGER());
    await p.waitForTimeout(1200);
    return p; };
  const yes = p => p.evaluate(G => threadQuestSaid(G, 'stage fright', 'I\u2019m a star on stage'), GROUP);
  const see = p => p.evaluate(() => { const s = document.querySelector('#qsm'), x = document.querySelector('#qwin .pp-card'), c = sxGeo();
    const r = x && x.getBoundingClientRect();
    return { canvas: !!s, clip: s ? s.style.clipPath : '', circle: c ? 'circle(' + c.rf + 'px at ' + c.x + 'px ' + c.y + 'px)' : '', win: !!x, door: !!document.querySelector('.sxp, .sxr'),
      text: x ? x.innerText.replace(/\s+/g, ' ').trim() : '', fits: !!r && r.left >= 0 && r.right <= innerWidth + .5 && r.top >= 0 && r.bottom <= innerHeight + .5 && x.scrollWidth <= x.clientWidth + 1,
      writes: x ? x.querySelectorAll('[data-qact]').length : 0, mark: !!(x && x.querySelector('.qst-h canvas')), live: (document.getElementById('qsm-live') || {}).textContent || '',
      sounds: tqSounds.filter(k => /secret|un/.test(k)) }; });
  const shotCard = async (p, name) => { if (SHOTS) { await p.mouse.move(0, 0); await p.evaluate(() => { document.activeElement.blur(); document.body.click(); }); await p.evaluate(() => document.querySelector('.qtq').closest('[data-qcard]').scrollIntoView({ block: 'start' })); await p.waitForTimeout(200); await p.screenshot({ path: path.join(SHOTS, name) }); } };
  const measure = p => p.evaluate(() => { const c = document.querySelector('.qtq').closest('[data-qcard]'), r = c.getBoundingClientRect();
    const L = [...c.querySelectorAll('.qtq>li')], two = L[1].children, a = two[0].getBoundingClientRect(), b = two[1].getBoundingClientRect();
    const small = [...c.querySelectorAll('button,[role=button]')].filter(e => e.offsetHeight && (e.getBoundingClientRect().width < 44 || e.getBoundingClientRect().height < 44)).map(e => e.outerHTML.slice(0, 80));
    const over = [...c.querySelectorAll('*')].filter(e => e.getBoundingClientRect().right > r.right + 1).length;
    /* CHANGED 1 January 2027: the card stands in the Avatar's left column (avmQuest, ui/avmenu.js), its title on the row that
       opens it, and the two halves one over the other where the column is too narrow for both */
    const nm = c.closest('.avr-g') && c.closest('.avr-g').querySelector('.avr-n');
    return { w: r.width, side: Math.abs(a.top - b.top) < 2, over1: b.top >= a.bottom - 1, even: Math.abs(a.width - b.width) < 2, small, over, page: document.documentElement.scrollWidth <= innerWidth + 1, words: ((nm && nm.offsetWidth ? nm.innerText + ' ' : '') + c.innerText).replace(/\s+/g, ' ') }; });

  for (const [w, h] of [[1600, 1000], [390, 844]]) {
    g('page ' + w + ' · the visual event, after a yes that saved');
    const p = await open(w, h);
    const r = await yes(p);
    ok(r.ok && r.saved, 'the yes saves first: ' + J(r));
    await p.waitForTimeout(700);
    let s = await see(p);
    ok(s.canvas && !s.win && /^New quest added\. /.test(s.live), 'threads first, and the words for a screen reader: ' + J([s.canvas, s.win, s.live]));
    ok(s.clip.replace(/(\d+\.\d\d)\d+/g, '$1') === s.circle.replace(/(\d+\.\d\d)\d+/g, '$1') && !s.door, 'all of it is clipped to her circle, with no panel and no second ring: ' + s.clip);
    await p.waitForSelector('#qwin.in', { timeout: 30000 });
    await p.waitForFunction(() => !document.querySelector('#qsm'), null, { timeout: 30000 });
    await p.waitForTimeout(600); s = await see(p);
    ok(s.win && /star on stage/.test(s.text) && /let go of/i.test(s.text) && /See it/.test(s.text) && s.mark, 'then the quest card opens as a window, with the same symbol: ' + s.text.slice(0, 120));
    ok(s.fits && s.writes === 0, 'it fits the screen and writes nothing: ' + J([s.fits, s.writes]));
    ok(s.sounds.join() === 'secret', 'one sound for the whole moment: ' + J(s.sounds));
    await p.waitForTimeout(1400);
    ok((await see(p)).win, 'and it stays until they close it');
    if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'window-' + w + '.png') });
    await p.getByRole('button', { name: 'See it' }).click();
    await p.waitForSelector('.qtq'); await p.waitForTimeout(500);
    ok(await p.evaluate(() => !document.querySelector('#qwin, #qsm, .sxr, .sxp')), 'See it leaves the window behind, on the quest page');
    g('page ' + w + ' · the card');
    let m = await measure(p);
    ok(/I.m a star on stage/.test(m.words) && /let go of/i.test(m.words) && /in its place/i.test(m.words) && /In real life|Tell one|more not in this quest/.test(m.words), 'title, both columns, the rituals: ' + m.words.slice(0, 160));
    ok(/1 more not in this quest/.test(m.words), 'and how many are left out');
    ok(m.over === 0 && m.page && !m.small.length, 'nothing spills and every press is 44: ' + J([m.over, m.page, m.small]));
    ok(w > 900 ? m.even && (m.side || m.over1) : true, 'two even halves, beside or under each other, never across each other: ' + J([m.side, m.over1, m.even, Math.round(m.w)]));
    await shotCard(p, 'card-' + w + '.png');
    const before = await p.evaluate(() => JSON.stringify([progressEvents(CURP, Date.now()), chalPoints(CURP)]));
    await p.click('.qtq [data-qact=did]'); await p.click('.qtq~.qst-l [data-qact=did]'); await p.waitForTimeout(200);
    ok(await p.evaluate(() => threadQuestCard(CURP, questRuns(CURP)[0]).done) === 3 && await p.evaluate(() => JSON.stringify([progressEvents(CURP, Date.now()), chalPoints(CURP)])) === before, 'a tick on new words and on a ritual counts, and pays no points');
    await p.click('.qtq [data-qact=tqedit]'); await p.fill('#qtq-in', 'I can be seen'); await p.press('#qtq-in', 'Enter'); await p.waitForTimeout(300);
    ok(await p.evaluate(() => /I can be seen/.test(document.querySelector('.qtq').innerText) && questToday(CURP).practices.some(x => x.say === 'I can be seen')), 'their own words replace a suggestion and are kept');
    await shotCard(p, 'card-progress-' + w + '.png');
    await p.click('.qtq [data-qact=tqgo]'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => S.tab === TAB.QUICK && qpgDraft() === 'I am afraid they will laugh'), 'release opens Quick release with those words and starts nothing');
    await p.evaluate(() => { questNamed('release', 'none'); });
    g('page ' + w + ' · once only, and again on reload never');
    await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => document.body.classList.contains('booted'));
    await p.evaluate(() => { setTab(TAB.STORY); render(); }); await p.waitForTimeout(1000);
    ok(await p.evaluate(() => questMoment(questRuns(CURP)[0].id) === false && !document.querySelector('#qsm')), 'the same quest does not play twice');
    ok(p.errs.length === 0, 'no page error: ' + J(p.errs));
    await p.cx.close(); }

  g('page · a press skips, motion off is still, closing keeps the quest');
  let p = await open(1600, 1000);
  await yes(p); await p.waitForTimeout(500);
  await p.mouse.click(5, 500); await p.waitForTimeout(700);
  let s = await see(p);
  ok(!s.canvas && s.win, 'a press goes straight to the window, and does not shut it');
  await p.click('#qwin .pp-x'); await p.waitForTimeout(500);
  ok(!(await see(p)).win && await p.evaluate(() => questRuns(CURP).length === 1 && questState(questRuns(CURP)[0]).status === 'active'), 'closed, and the quest stays');
  await p.cx.close();
  p = await open(1600, 1000, { reducedMotion: 'reduce' });
  await yes(p); await p.waitForTimeout(900);
  const still = await p.evaluate(() => { const c = document.querySelector('#qsm'); if (!c) return null; const a = c.toDataURL(); return new Promise(r => setTimeout(() => r(c.toDataURL() === a), 300)); });
  ok(still === true, 'motion off: one still picture: ' + still);
  await p.waitForTimeout(1800); s = await see(p);
  ok(!s.canvas && s.win, 'then the window, still');
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  ok(!(await see(p)).win, 'Escape closes it');
  await p.cx.close();
  g('page · a save that fails plays nothing and says so');
  p = await open(1600, 1000);
  const bad = await p.evaluate(G => { const was = Storage.prototype.setItem; Storage.prototype.setItem = function () { throw new Error('QuotaExceededError'); };
    const r = threadQuestSaid(G, 'stage fright', 'I\u2019m a star on stage'); Storage.prototype.setItem = was;
    return { ok: r.ok, qsm: !!QSM, runs: questRuns(CURP).length, said: (document.getElementById('status') || {}).textContent }; }, GROUP);
  ok(!bad.ok && !bad.qsm && bad.runs === 0 && /did not save/.test(bad.said), 'said, and nothing played: ' + J(bad));
  await p.cx.close();
  await browser.close(); }

const done = () => { console.log('\n' + n + ' checks, ' + fails.length + ' failed'); fails.forEach(f => console.log('  ' + f)); process.exit(fails.length ? 1 : 0); };
if (process.argv.includes('--engine')) done(); else page().then(done, e => { console.log(e); fails.push(String(e.message).slice(0, 200)); done(); });
