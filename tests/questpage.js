#!/usr/bin/env node
/* ============================================================
   THE QUEST, ON THE PAGE. 24 December. node tests/questpage.js

   tests/questwire.js proves the engine's joins headless. This one proves the
   joins a surface makes, each by reading its FAR SIDE: what the browser's
   store holds after a press, what CQ is handed, what the rail draws after the
   quiz's own link lands. Real Chromium, real clicks, no engine call standing
   in for a control.

   CHECKED RED FIRST against trunk before this change: there is no quest door
   on that page, so the first click finds nothing and the run fails by name.

        NODE_PATH=<playwright> node tests/questpage.js
        ATUNED_FILE=other.html node tests/questpage.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const ROOT = path.join(__dirname, '..');
const APP = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html'));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify;

async function open(browser, w, h, url) {
  const cx = await browser.newContext({ viewport: { width: w, height: h } });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); p.cx = cx; p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  p.setDefaultTimeout(60000);
  await p.goto(url || APP + '?dev=1', { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 }).catch(() => {});
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); });
  return p; }
/* what the browser's own store holds for the open record, never the page's memory */
const disk = p => p.evaluate(() => { const L = JSON.parse(localStorage.getItem(PKEY) || '[]'), a = Array.isArray(L) ? L : L.profiles || Object.values(L);
  const me = a.filter(x => x && x.id === CURP.id)[0]; return me && me.practice && me.practice.quests || null; });
const acts = q => q ? q.runs.map(r => r.q + ':' + r.steps.map(s => s.act + (s.act === 'did' ? '/' + s.ref.kind : '')).join(',')) : [];
/* CHANGED 1 January 2027: the two cards are rows in the left menu and one stands open at a time. Its name and its day are on
   the row, so a card is read with its row, and a closed one is opened first, as a person would */
const openRow = (p, k) => p.evaluate(k => { const r = document.querySelector('#avrail [data-avq1="' + k + '"]'); if (r && r.getAttribute('aria-expanded') !== 'true') r.click(); }, k);
const card = async (p, k) => { await openRow(p, k); return p.evaluate(k => { const c = document.querySelector('[data-qcard="' + k + '"]'); return c ? (c.closest('.avr-g') || c).innerText.replace(/\s+/g, ' ') : null; }, k); };
const press = async (p, k, sel) => { await openRow(p, k); await p.click('[data-qcard="' + k + '"] ' + sel); await p.waitForTimeout(80); };
const said = p => p.evaluate(() => (document.getElementById('status') || {}).textContent);
const goQuest = async p => { await p.evaluate(() => { AV.sub = 'becoming'; AV.face = 'story'; setTab(TAB.INTAKE); renderAvatar(); }); /* CHANGED 1 January 2027: the quest's door is the Quest tile in the left menu */ await p.click('#avrail [data-avtile="quest"]'); await p.waitForSelector('.qst'); };
const ask = (p, t) => p.evaluate(t => { const was = SRC_CHAT.length; HUB.done = null; const took = hubTry(t), L = HUB.log[HUB.log.length - 1]; return { took, line: L ? L.line : '', armed: HUB.armed && HUB.armed.kind, chat: SRC_CHAT.length - was }; }, t);

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const p = await open(browser, 1600, 1000);

  g('0 · the door is never on the Refine CQ questions, 26 December');
  await p.evaluate(() => { AV.sub = 'becoming'; AV.face = 'story'; setTab(TAB.INTAKE); renderAvatar(); }); await p.waitForTimeout(600);
  await p.getByText('Refine CQ', { exact: true }).first().click(); await p.waitForTimeout(300);
  /* 1 January 2027: the tile opens the menu, and the questions start from it */
  await p.click('#avrail [data-avtalk]'); await p.waitForTimeout(900);
  const dq = await p.evaluate(() => ({ sit: !!document.querySelector('#avcq .rq-line'), door: [...document.querySelectorAll('.qst-door')].some(e => e.offsetHeight) }));
  ok(dq.sit && !dq.door, 'the questions stand alone: ' + JSON.stringify(dq));
  g('1 · the door, the quest, and a level picked before anything is kept');
  await goQuest(p);
  const c0 = await card(p, 'main'), s0 = await card(p, 'side');
  ok(/Keep your word to yourself/.test(c0) && /says tomorrow/.test(c0) && /One small thing\./.test(c0) && !/sample/i.test(c0) && /21 days/.test(c0) && /Rebel/.test(c0) && /Negotiator/.test(c0), 'the quest shows its title, intention, days, archetype and pattern, and no sample: ' + c0.slice(0, 120));
  ok(/Nothing here yet\. Take the main quest first/.test(s0), 'the side card is empty and names what puts one there');
  const lv = await p.evaluate(() => [...document.querySelectorAll('[data-qcard=main] [data-qlv]')].map(b => b.getAttribute('data-tip')));
  ok(lv.length === 3 && lv.every(t => /minutes a day/.test(t)), 'three levels, each with its preview on hover and tap');
  await press(p, 'main', '[data-qlv="3"]'); const c3 = await card(p, 'main');
  ok(/20 minutes a day/.test(c3) && await p.$$eval('[data-qcard=main] .qst-l li', L => L.length) === 4, 'level 3 is previewed with its own practices');
  ok(await disk(p) === null, 'and nothing is written until a yes');
  await press(p, 'main', '[data-qlv="1"]');
  await p.focus('[data-qcard=main] [data-qlv="1"]');
  ok(await p.evaluate(() => { const [a, b] = ['main', 'side'].map(k => document.querySelector('[data-qcard=' + k + ']').closest('.avr-sec').getBoundingClientRect());
    return a.width > 200 && Math.abs(a.width - b.width) < 1 && Math.abs(a.left - b.left) < 1 && b.top >= a.bottom; }), 'the two stand one under the other, on one left edge and one width');

  g('2 · the yes is kept, and only the yes');
  await press(p, 'main', '[data-qact=take]');
  ok(J(acts(await disk(p))) === J(['QU004:offered,accepted,started']) && /It is on/.test(await said(p)), 'the store holds the enrolment, and the page says so after: ' + J(acts(await disk(p))));
  ok(await p.evaluate(() => !(CURP.practice.chal || []).length && !(CURP.practice.enrol || []).length), 'and it is no challenge row');
  ok(/Day 1 of 21/.test(await card(p, 'main')), 'day 1 of 21');
  await press(p, 'main', '[data-qlv="2"]');
  ok((await disk(p)).runs[0].steps.slice(-1)[0].act === 'level' && (await disk(p)).runs[0].steps.slice(-1)[0].by === 'person' && /10 minutes/.test(await card(p, 'main')), 'the level moves on their press, kept as theirs');
  ok(await p.$('[data-qact=landed]') === null, 'did it land is not asked while nothing is on the record');
  const before = await p.evaluate(() => { const r = compute(); return JSON.stringify([r.CQ, r.DQ, progressEvents(CURP, Date.now()), chalPoints(CURP)]); });
  await press(p, 'main', '[data-qact=did]');
  ok(/did\/evidence$/.test(acts(await disk(p))[0]) && await p.getAttribute('[data-qcard=main] [data-qact=did]', 'aria-pressed') === 'true', 'a practice they say they did is one record, and shows done');
  ok(await p.evaluate(() => { const r = compute(); return JSON.stringify([r.CQ, r.DQ, progressEvents(CURP, Date.now()), chalPoints(CURP)]); }) === before, 'it pays no points and moves no CQ');
  await press(p, 'main', '[data-qact=pause]');
  ok(/Paused/.test(await card(p, 'main')) && await p.$('[data-qcard=main] [data-qact=did]') === null, 'paused, and nothing is asked today');
  await press(p, 'main', '[data-qact=resume]');
  ok(/Did it land\?/.test(await card(p, 'main')), 'did it land is asked of them');
  await press(p, 'main', '[data-qact=landed][data-qarg="0"]'); await press(p, 'main', '[data-qact=landed][data-qarg="1"]');
  const la = (await disk(p)).runs[0].steps.slice(-1)[0];
  ok(la.act === 'lived_yes' && la.by === 'person' && /It landed/.test(await card(p, 'main')), 'and only their yes says it is lived');
  await press(p, 'main', '[data-qact=why]');
  ok(/Nothing on your record points here yet/.test(await card(p, 'main')), 'why says the record holds no reason, and gives none');
  await press(p, 'main', '[data-qact=notme][data-qarg="S01"]');
  ok((await disk(p)).runs[0].steps.slice(-1)[0].about === 'S01' && !/Negotiator/.test(await card(p, 'main')), 'not me takes it off the quest for good');

  g('3 · the acts of the app are named by the quest');
  await p.evaluate(() => { ritStartPlan(ritOnceOf({ steps: ['box'], band: '', track: 'x', days: 7, when: '', where: '', tags: [], on: null, tm: null, at: null })); const q = ritPlans()[0]; ritLog(q.id); });
  ok(/did\/ritual/.test(acts(await disk(p))[0]), 'a ritual marked done: ' + acts(await disk(p))[0]);
  await p.evaluate(() => { chalMarkRefusal = () => null; ritChalMark('cf:Fear'); });
  ok(/did\/challenge/.test(acts(await disk(p))[0]), 'a challenge day marked');
  ok(await p.evaluate(() => questDue(CURP).length) === 0, 'neither of those brings the side quest');
  await p.evaluate(() => { ST_TEXT = 'I am afraid I will be left. I was furious and ashamed when he laughed at me.'; ST_PARSED = parseStory(ST_TEXT); stCommit(); compute();
    setTab(TAB.STORY); relPick(relQueueOf(2).map(x => x.i)); RUN.dose = 1; RUN.phase = 'run'; RUN.idx = RUN.plan.length; relCoolDown(); relClose(); });
  const dr = await disk(p);
  ok(/did\/release/.test(acts(dr)[0]), 'a release run to its end is named by its own receipt');

  g('4 · the side quest is asked once, and a no is a no');
  ok(dr.runs.length === 1, 'the offer is on no record before they answer');
  /* the side quest put to them is their own saboteur and never a written one
     (26 December), so this record needs one forming */
  await p.evaluate(() => { const x = PEOPLE.find(y => y.nm === 'Diane'); CHILD.forEach(c => CURP.axes[c.nm] = { held: x.c[c.nm] || 0, opp: (x.rep && x.rep[c.nm]) || 0 });
    const LS = LAWSET[x.nm] || { _: LAW_DEFAULT }; SINAMES.forEach(l => CURP.laws[l] = Math.max(4, LS[l] !== undefined ? LS[l] : LS._)); loadProfile(CURP); setTab(TAB.INTAKE); AV.sub = 'becoming'; renderAvatar(); });
  ok(await p.$('#avrail [data-avtile="quest"][data-avq="wait"]') !== null && /waiting/.test(await p.getAttribute('#avrail [data-avtile="quest"]', 'aria-label')), 'the door wears a ring while it waits');
  await p.click('#avrail [data-avtile="quest"]'); await p.waitForSelector('.qst');
  ok(await p.evaluate(() => /Do you wish to take it\?/.test(document.querySelector('#avrail').innerText)), 'and the press lands on the one that asks');
  ok(/Do you wish to take it\?/.test(await card(p, 'side')) && /Slay the /.test(await card(p, 'side')) && !/three small things/.test(await card(p, 'side')), 'it asks, and names their saboteur: ' + (await card(p, 'side')).slice(0, 90));
  await p.evaluate(() => { stSafe_was = stSafe; stSafe = () => true; renderAvatar(); });
  ok(!/Do you wish/.test(await card(p, 'side')), 'and never while the door to help is open');
  await p.evaluate(() => { stSafe = stSafe_was; renderAvatar(); });
  await press(p, 'side', '[data-qact=turn]');
  const d4 = await disk(p); ok(/^QG\.[A-Za-z_]+:offered,declined$/.test(acts(d4)[1]) && d4.runs[1].steps[0].by === 'rule' && d4.runs[1].steps[1].by === 'person', 'no is kept as theirs: ' + acts(d4)[1]);
  ok(/Nothing here yet/.test(await card(p, 'side')) && /Day 1 of 21/.test(await card(p, 'main')), 'it costs nothing and the main quest stands');
  await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 }).catch(() => {});
  await goQuest(p);
  ok(/Day 1 of 21/.test(await card(p, 'main')) && !/Do you wish/.test(await card(p, 'side')), 'after a reload the quest is there and the no still holds');

  g('5 · CQ is told the quest and the day, and answers in plain asks');
  const brief = await p.evaluate(() => { const b = srcPersonBrief({ first: 'Sam' }); return typeof b === 'string' ? b : JSON.stringify(b); });
  ok(/Their quest: Keep your word to yourself, day 1 of 21\./.test(brief) && !/level/i.test(brief), 'the notes hold its name and the day and no level: ' + brief.slice(-160));
  const a1 = await ask(p, 'what is my quest'); ok(a1.took && /Keep your word to yourself\. Day 1 of 21\. Today/.test(a1.line), 'what is my quest: ' + a1.line);
  const a2 = await ask(p, 'why this quest'); ok(a2.took && /points to it yet|on your record/.test(a2.line), 'why this quest: ' + a2.line);
  await p.evaluate(() => archSeedApply(CURP, [.1, .2, .9, .1, .7, .1, .1, .1, .1, .1, .1, .1]));
  const a2b = await ask(p, 'why this quest'); ok(/^Rebel\. Your answers put it in your first two\.$/.test(a2b.line), 'and with answers on the record it names them: ' + a2b.line);
  const at0 = J(await disk(p));
  const a3 = await ask(p, 'change my level to 3'); ok(a3.line === 'Set your quest to level 3?' && a3.armed === 'questlevel' && J(await disk(p)) === at0, 'change my level asks first: ' + a3.line);
  const a4 = await ask(p, 'yes'); const l4 = (await disk(p)).runs[0].steps.slice(-1)[0];
  ok(a4.line === 'It is at level 3.' && l4.act === 'level' && l4.level === 3 && l4.by === 'person', 'and their yes writes it, as theirs');
  const a5 = await ask(p, 'change my level'); ok(/^Which level feels right, 1, 2 or 3\?$/.test(a5.line), 'with no number it asks which: ' + a5.line);
  await ask(p, 'pause my quest'); const at1 = J(await disk(p)); await ask(p, 'no'); ok(J(await disk(p)) === at1, 'a no to pause writes nothing');
  await ask(p, 'pause my quest'); const a6 = await ask(p, 'yes'); ok(/^Paused/.test(a6.line) && (await disk(p)).runs[0].steps.slice(-1)[0].act === 'paused', 'pause my quest: ' + a6.line);
  ok(!/quest/i.test(await p.evaluate(() => JSON.stringify(srcPersonBrief({ first: 'Sam' })))), 'a paused quest is no line in the notes');
  ok(/paused/.test((await ask(p, 'what is my quest')).line), 'and CQ says it is paused');
  await ask(p, 'resume my quest'); await ask(p, 'yes');
  await ask(p, 'add ten slow breaths to my quest'); const a7 = await ask(p, 'yes'), d7 = (await disk(p)).runs[0].steps.slice(-2);
  ok(a7.line === 'It is in your quest.' && d7[0].act === 'proposed' && d7[0].by === 'cq' && d7[1].act === 'plan_yes' && d7[1].by === 'person', 'a practice added: CQ proposes, they agree, in one save');
  await p.evaluate(() => { setTab(TAB.STORY); }); await ask(p, 'open my quests'); ok(await p.evaluate(() => S.tab === TAB.INTAKE && AV.sub === 'quest'), 'open my quests lands on the quest page');
  ok(/Ten slow breaths/.test(await card(p, 'main')), 'and the added practice is on it');
  ok(await p.evaluate(() => !cqNets().some(x => /level/.test(x.name) || x.intent === 'questlevel')), 'the model can not bring up a level');

  g('6 · a refused save, a worked example, and no sample');
  await p.evaluate(() => { questSave_was = pSave; pSave = () => false; });
  const b6 = await p.evaluate(() => JSON.stringify(CURP.practice)); await press(p, 'main', '[data-qact=pause]');
  ok(/did not save/.test(await said(p)) && await p.evaluate(() => JSON.stringify(CURP.practice)) === b6 && /Day 1 of 21/.test(await card(p, 'main')), 'a save the browser refused is said, and nothing moved: ' + await said(p));
  await p.evaluate(() => { pSave = questSave_was; });
  const out = await p.evaluate(() => { const t = pExport(), was = CURP.id; const q = pImport(t); const same = !!q && JSON.stringify(q.practice.quests) === JSON.stringify(PROFILES.filter(x => x.id === was)[0].practice.quests); return { same, why: importError() }; });
  ok(out.same, 'exported and imported, the quest comes back byte for byte: ' + J(out));
  await p.evaluate(() => { AV.sub = 'quest'; setTab(TAB.INTAKE); renderAvatar(); });
  ok(!/sample/i.test(await p.evaluate(() => document.querySelector('.qst').innerText + document.getElementById('qstrail').innerText)) && await p.evaluate(() => QUEST_PLACEHOLDER_ON === false), 'the switch is off as shipped, and no sample shows');
  await p.evaluate(() => { loadP(3); setTab(TAB.INTAKE); AV.sub = 'quest'; renderAvatar(); });
  /* CHANGED 1 January 2027: an example's quests are rows that open, and Insight's press answers on screen only. What is asked is the
     same: nothing there takes, keeps or writes a quest */
  const ex = await p.evaluate(() => { const all = () => JSON.stringify([PEOPLE[S.who], PROFILES, CURP && CURP.practice, Object.keys(localStorage).sort().map(k => [k, localStorage[k]])]);
    const was = all(), rows = document.querySelectorAll('#avrail [data-avq1]').length; document.querySelectorAll('#avrail [data-avq1]').forEach((e, i) => document.querySelectorAll('#avrail [data-avq1]')[i].click());
    const bt = document.querySelector('.avi-bt'), nm = bt && bt.textContent; if (bt) bt.click(); return { rows, nm, acts: document.querySelectorAll('.qst [data-qact]').length, same: all() === was }; });
  ok(ex.rows === 3 && ex.nm === 'Take the quest' && ex.acts === 0 && ex.same, 'a worked example has nothing that takes a quest, and its one press writes nothing: ' + J(ex));
  ok(p.errs.length === 0, 'no error on the page: ' + J(p.errs)); await p.cx.close();

  g('6b · a finished quest is a mark on the Achievements page');
  for (const [vw, vh] of [[1600, 1000], [390, 844]]) { const t = await open(browser, vw, vh), at = vw + ': ';
    const band = () => t.evaluate(() => [...document.querySelectorAll('#ach .ach-won [data-won]')].map(b => ({ a: b.dataset.won, lived: b.dataset.lived, tip: b.dataset.tip, h: b.getBoundingClientRect().height })));
    await t.evaluate(() => { setTab(TAB.ACHIEVE); }); ok(await t.$('#ach .ach-won') === null, at + 'nothing finished, no band and no empty slot');
    const made = await t.evaluate(() => { const day = 86400000, t0 = Date.now() - 25 * day, me = n => ({ by: 'person', now: t0 + n * day });
      const keep = r => questKeep(CURP, r).ok; if (!keep(questTake(CURP, 'QU004', 1, me(0)))) return 'take';
      for (let i = 0; i < 21; i++) { const q = questRead(CURP, questRun(CURP, 'QU004.1'), me(i)); if (!keep(questPress(CURP, 'QU004.1', q.practices.filter(s => s.type !== 'release')[0].id, me(i)))) return 'day ' + i; }
      if (!keep(questComplete(CURP, 'QU004.1', me(21)))) return 'finish'; achRender(); return 'ok'; });
    let w = await band(); ok(made === 'ok' && J(w.map(x => x.a)) === J(['AR01', 'AR03']) && w.every(x => x.lived === '0' && x.h >= 44 && /Keep your word to yourself/.test(x.tip)), at + 'Warrior and Rebel each carry a mark: ' + made + ' ' + J(w));
    await t.click('#ach [data-won="AR01"]'); await t.waitForTimeout(150);
    const c = await t.evaluate(() => (document.getElementById('rdrill') || {}).innerText || '');
    ok(/Keep your word to yourself/.test(c) && /21 kept days/.test(c), at + 'a press opens what earned it: ' + c.replace(/\s+/g, ' ').slice(0, 120));
    await t.evaluate(() => { questKeep(CURP, confirmEmbodiment(CURP, 'QU004.1', true, { by: 'person' })); achRender(); });
    w = await band(); ok(w.length === 2 && w.every(x => x.lived === '1' && /showed up in your life/.test(x.tip)), at + 'their yes fills it');
    ok(await t.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), at + 'no sideways scroll');
    if (process.env.RV_SHOTS) await t.screenshot({ path: process.env.RV_SHOTS + '/won-' + vw + '.png' });
    ok(t.errs.length === 0, at + 'no error on the page: ' + J(t.errs)); await t.cx.close(); }

  g('7 · the twelve, from the quiz to the rail');
  /* an old quiz record, every answer set and two archetypes above the rest (fixtures/oldquiz.json) */
  const old = require('./fixtures/oldquiz.json').low, link = { hash: '#r=' + old.payload, vals: old.archVals };
  const r = await open(browser, 1600, 1000, APP + '?dev=1' + link.hash);
  await r.waitForFunction(() => CURP && CURP.archSeed && CURP.archSeed.vals, null, { timeout: 20000 }).catch(() => {});
  const got = await r.evaluate(() => ({ vals: CURP.archSeed && CURP.archSeed.vals, two: primaryTwo(CURP) }));
  ok(J(got.vals) === J(link.vals), 'the quiz\'s twelve answers are on the record the link opened');
  await goQuest(r);
  const rail = () => r.evaluate(() => ({ all: [...document.querySelectorAll('[data-qarch]')].map(b => b.dataset.qarch), two: [...document.querySelectorAll('.qst-two')].map(b => b.dataset.qarch), text: document.getElementById('qstrail').innerText,
    meter: document.querySelectorAll('#qstrail :is(progress,meter,[role=meter],[role=progressbar],[aria-valuenow])').length }));
  let x = await rail(); ok(J(x.two) === J(got.two.two.map(a => a.nm)), 'the rail names what the answers name and no more: ' + J([x.two, got.two.tied.length]));
  const put = v => r.evaluate(v => { archSeedApply(CURP, v); QST.open = null; renderAvatar(); }, v);
  await put([.2, .9, .3, .1, .7, .1, .1, .1, .1, .1, .1, .1]); x = await rail();
  ok(x.all.length === 12 && new Set(x.all).size === 12 && x.meter === 0 && !/\d/.test(x.text), 'all twelve stand, with no meter and no figure');
  ok(J(x.two) === J(x.all.slice(0, 2)) && x.two.length === 2, 'the primary two stand first: ' + J(x.two));
  await r.click('[data-qarch="' + x.two[1] + '"]'); const body = await r.evaluate(() => document.querySelector('.qst-ab').innerText);
  ok(/Your own answers put it second/.test(body) && /The Creator builds what is missing/.test(body), 'a press opens the evidence and what that archetype does');
  ok(/Your own answers put it first/.test(await r.getAttribute('[data-qarch="' + x.two[0] + '"]', 'data-tip')), 'and the evidence is on hover too');
  await put([.5, .5, .5, .5, .5, .5, .5, .5, .5, .5, .5, .5]); x = await rail(); ok(x.two.length === 0 && /Nothing stands out yet/.test(x.text) && x.all.length === 12, 'a tie names nobody');
  await r.evaluate(() => { delete CURP.archSeed; renderAvatar(); }); x = await rail(); ok(x.two.length === 0 && /Not read yet/.test(x.text), 'no answers, no name, and it says what fills it');
  ok(r.errs.length === 0, 'no error on the page: ' + J(r.errs)); await r.cx.close();
  for (const [vw, vh] of [[1600, 1000], [390, 844]]) { const t = await open(browser, vw, vh); await goQuest(t); const at = vw + ': ';
    await t.click('[data-qask="start"]'); ok(await t.evaluate(() => /^1 of 12/.test(document.querySelector('.qst-as').innerText) && document.querySelector('[data-qask=next]').disabled), at + 'the twelve are asked here, one at a time, and Next waits for an answer');
    const sm = await t.evaluate(() => [...document.querySelectorAll('.qst-as button,#qst-asr')].filter(e => e.getBoundingClientRect().height < 43.5).length); ok(sm === 0, at + 'every press on it is 44 high');
    if (process.env.RV_SHOTS) await t.screenshot({ path: process.env.RV_SHOTS + '/ask-' + vw + '.png' });
    for (let i = 0; i < 12; i++) { await t.focus('#qst-asr'); for (let k = 0; k < (i === 4 ? 5 : i === 7 ? 3 : 1); k++) await t.keyboard.press(i === 4 || i === 7 ? 'ArrowRight' : 'ArrowLeft'); if (i === 11) ok(await t.evaluate(() => !CURP.archSeed), at + 'nothing is written before the last one'); await t.click('[data-qask="next"]'); }
    const e = await t.evaluate(() => ({ two: [...document.querySelectorAll('.qst-two')].map(b => b.dataset.qarch), vals: (JSON.parse(localStorage.getItem(PKEY)).filter(p => p.id === CURP.id)[0].archSeed || {}).vals, arcs: JSON.stringify(S.arcs) === JSON.stringify(CURP.soul.arcs), ask: !!document.querySelector('[data-qask]') }));
    ok(J(e.two) === J(['Creator', 'Explorer']) && e.vals && e.vals[4] === 1 && e.vals[7] === .8 && e.arcs && !e.ask, at + 'their two stand first and the store holds the answers: ' + J(e));
    if (!await t.$('.qst-ab')) await t.click('[data-qarch="Creator"]'); ok(/Challenge\s*Show one person/.test(await t.evaluate(() => document.querySelector('.qst-ab').innerText)), at + 'and the first of them opens its starter kit');
    if (process.env.RV_SHOTS) await t.screenshot({ path: process.env.RV_SHOTS + '/kit-' + vw + '.png' });
    ok(t.errs.length === 0, at + 'no error on the page: ' + J(t.errs)); await t.cx.close(); }

  g('8 · no sample text can reach a screen');
  const w = await open(browser, 1600, 1000);
  /* the meter first: a sample put on the page is seen. The Wisdom school's film tiles say TBD on purpose until the films exist (ui/kbtable.js) and are not looked for */
  const found = () => w.evaluate(() => (document.body.innerText + ' ' + [...document.querySelectorAll('[data-tip],[aria-label],[title],[placeholder]')].map(e => ['data-tip', 'aria-label', 'title', 'placeholder'].map(a => e.getAttribute(a) || '').join(' ')).join(' ')).match(/\bsample (?:side )?(?:quest|intention|level|release|reframe|practice|challenge|purpose|gift|shadow|limiting|embodied)|lorem ipsum|\bplaceholder text/gi));
  await w.evaluate(() => { const d = document.createElement('p'); d.id = 'zz'; d.textContent = 'Sample quest: a check'; document.body.appendChild(d); });
  ok(!!(await found()), 'the check sees one put there on purpose'); await w.evaluate(() => document.getElementById('zz').remove());
  const seen = [], at = async t => { const f = await found(); if (f) seen.push(t + ': ' + f.join(', ')); };
  for (const who of ['', 'Sofia']) for (const [nm, k] of await w.evaluate(() => Object.entries(TAB))) {
    await w.evaluate(([w, k]) => { loadP(w ? PEOPLE.findIndex(x => x.nm === w) : 0); AV.sub = 'becoming'; setTab(k); render(); }, [who, k]); await w.waitForTimeout(150); await at((who || 'nothing entered') + ' ' + nm); }
  await w.evaluate(() => loadP(0));
  await goQuest(w); await at('the quest page');
  for (const l of [2, 3]) if (await w.$('[data-qcard="main"] [data-qlv="' + l + '"]')) { await press(w, 'main', '[data-qlv="' + l + '"]'); await at('level ' + l); }
  for (const a of await w.$$eval('[data-qarch]', L => L.map(b => b.dataset.qarch))) { await w.click('[data-qarch="' + a + '"]'); const b = await w.evaluate(() => document.querySelector('.qst-ab').innerText); if (!b.trim() || /Nothing here yet/.test(b)) seen.push(a + ' is empty'); await at(a); }
  ok(!seen.length, 'every page, the quest at each size and all twelve archetypes hold none: ' + J(seen.slice(0, 6)));
  const rows = await w.evaluate(() => ({ on: QUEST_PLACEHOLDER_ON, n: QUEST_DEFS.concat(ARCH_KITS).concat(Object.values(FT_LINES)).filter(r => r.placeholder).length, short: FT_ORDER.filter(k => ftSteps(k).length !== FT_TESTS[k].steps.length || ftSteps(k).some(s => s.cue && !ftLine(s.cue))) }));
  ok(rows.on === false && rows.n === 0 && !rows.short.length, 'no sample row is in the build, and the signal and observer tests run whole without the switch: ' + J(rows));
  await w.cx.close();

  g('9 · on a phone');
  const m = await open(browser, 390, 844); await goQuest(m);
  const ph = await m.evaluate(() => { const a = document.querySelector('[data-qcard=main]').getBoundingClientRect(), b = document.querySelector('[data-qcard=side]').getBoundingClientRect();
    return { stack: b.top >= a.bottom + 12, wide: document.documentElement.scrollWidth <= 391, small: [...document.querySelectorAll('.qst button,.qst-ar')].filter(e => { const r = e.getBoundingClientRect(); return r.height < 43.5; }).length }; });
  ok(ph.stack && ph.wide && ph.small === 0, 'the cards stack, nothing runs off the side, every press is 44 high: ' + J(ph));
  ok(m.errs.length === 0, 'no error on the page: ' + J(m.errs));

  g('9 · "I see something here": now, later or no');
  for (const [vw, vh] of [[1600, 1000], [390, 844]]) { const t = await open(browser, vw, vh), at = vw + ': ';
    const fresh = id => t.evaluate(id => { if (RUN.open) relClose(); HUB.armed = null; HUB.done = null; loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = id; o.name = 'Zofia'; delete o.ex; delete o.example; delete o.showonly; PROFILES.push(o); CURP = o; loadProfile(o); S.who = 0; pSave(); setTab(TAB.STORY); render(); }, id);
    const say = v => t.evaluate(v => { const s = stSrcSpeak, out = []; stSrcSpeak = l => { out.push(String(l)); return false; }; HUB.done = null; const hit = hubTry(v); stSrcSpeak = s; const c = document.getElementById('hubcard');
      return { hit, line: out.join(' '), armed: HUB.armed && HUB.armed.kind, card: !!c && !c.hidden, run: !!RUN.open, going: !!(RUN.open && RUN.phase && RUN.phase !== 'welcome'), side: questSideMine(CURP) }; }, v);
    const own = () => t.evaluate(() => JSON.stringify([CURP.practice && CURP.practice.plans || [], (CURP.practice && CURP.practice.chal) || [], (CURP.rituals || []).length, progressEvents(CURP, Date.now()), chalPoints(CURP), compute().CQ]));

    await fresh('yes-no'); let a = await say('what should I work on');
    ok(/^I see something here\. Your .+ Do you want to do that, now or later\?$/.test(a.line) && a.armed === 'qpick' && !a.card && !a.run && await disk(t) === null, at + 'one line, one question, nothing written and nothing drawn: ' + a.line);
    const first = a.line; let y = await say('no');
    ok(y.line === 'Okay.' && !y.run && !y.side && J(acts(await disk(t))).indexOf('declined') > 0, at + 'a no is kept and says no more: ' + y.line);
    a = await say('what should I work on'); ok(a.line !== first, at + 'and it rests: ' + a.line);

    await fresh('yes-later'); const before = await own(); a = await say('what should I work on'); y = await say('later');
    ok(y.line === 'Saved in your rituals. Run it when you\'re ready.' && !y.run && y.side && /offered,accepted$/.test(acts(await disk(t))[0]), at + 'later is saved and opens nothing: ' + y.line + ' ' + J(acts(await disk(t))));
    ok(await own() === before, at + 'their rituals, points and CQ are as they were');
    await t.evaluate(() => { setTab(TAB.RITUAL); });
    await t.waitForSelector('.r9-quest');
    const row = () => t.evaluate(() => { const r = document.querySelector('.r9-quest'), b = r.querySelector('.r9-go'), q = b && b.getBoundingClientRect(); return { text: r.innerText.replace(/\s+/g, ' '), h: q && q.height, in: !!q && q.right <= innerWidth + 1, wide: document.documentElement.scrollWidth <= innerWidth + 1 }; });
    let w = await row(); ok(/Slay the .+ Later Run now/i.test(w.text) && w.in && w.wide && (vw > 500 || w.h >= 43.5), at + 'it shows in the ritual, with Run now: ' + J(w));
    if (process.env.RV_SHOTS) await t.screenshot({ path: process.env.RV_SHOTS + '/ritual-' + vw + '.png' });
    await t.evaluate(() => { setTab(TAB.INTAKE); AV.sub = 'quest'; renderAvatar(); });
    /* CHANGED 26 December: one saved for later is in the Saved list, not on the side card */
    const c = await card(t, 'saved'); ok(!!c && /Saved/.test(c) && /Slay the /.test(c) && !/Level 1/.test(c), at + 'and in Saved on the quests page: ' + String(c).slice(0, 140));
    await t.evaluate(() => setTab(TAB.COMPASS));
    await t.waitForFunction(() => !!document.querySelector('[aria-label="Side quest. One is yours now."]'), null, { timeout: 8000 }).catch(() => {});
    ok(await t.$('[aria-label="Side quest. One is yours now."]') !== null, at + 'the Compass side quest pocket is lit');
    await t.evaluate(() => setTab(TAB.RITUAL)); await t.click('.r9-go'); await t.waitForTimeout(150);
    ok(await t.evaluate(() => !!RUN.open) && /accepted,started$/.test(acts(await disk(t))[0]), at + 'Run now opens the release and starts the quest');
    await t.evaluate(() => { RUN.dose = 1; RUN.phase = 'run'; RUN.idx = RUN.plan.length; relCoolDown(); relClose(); });
    ok(/did\/release/.test(acts(await disk(t))[0]), at + 'a release of its own places is counted: ' + acts(await disk(t))[0]);
    ok(/\d+% done|Closed/.test((await row()).text), at + 'the row says so as the release closes, with no other press: ' + (await row()).text);
    await t.evaluate(() => { setTab(TAB.RITUAL); ritRender(); }); w = await row(); ok(/\d+% done|Closed/.test(w.text), at + 'and the row reads how far along: ' + w.text);

    await fresh('yes-now'); a = await say('what should I work on'); y = await say('yes');
    ok(y.line === 'Here it is. Press Begin when you\'re ready.' && y.run && !y.going && y.side && /accepted,started$/.test(acts(await disk(t))[0]), at + 'yes, now opens the release and waits for Begin: ' + y.line);
    await t.evaluate(() => relClose());
    ok(t.errs.length === 0, at + 'no error on the page: ' + J(t.errs)); await t.cx.close(); }

  g('the written ones run out: Find me one');
  { const t = await open(browser, 1440, 900);
    await t.evaluate(() => { const x = PEOPLE.find(y => y.nm === 'Diane'), r = blankProfile(); r.name = 'Kit';
      CHILD.forEach(c => r.axes[c.nm] = { held: x.c[c.nm] || 0, opp: (x.rep && x.rep[c.nm]) || 0 });
      const LS = LAWSET[x.nm] || { _: LAW_DEFAULT }; /* CHANGED 26 December: Diane has laws under 4, and a red light's quest now asks first (tests/redquest.js). Lifted to 4, so the saboteur's is still the one under test */
    SINAMES.forEach(l => r.laws[l] = Math.max(4, LS[l] !== undefined ? LS[l] : LS._));
      r.soul = { doms: [x.dom], arcs: [x.a1, x.a2], roots: [] }; pImport(JSON.stringify(r)); setTab(TAB.INTAKE); avSub('quest'); render(); });
    await t.waitForSelector('.qst');
    ok(/Find me one/.test(await card(t, 'side')), 'the empty side card has one thing to press');
    await press(t, 'side', '[data-qact=find]'); const found = await card(t, 'side');
    ok(/Slay the /.test(found) && /Take it/.test(found) && await disk(t) === null, 'it gives one from their own patterns, and keeps nothing yet: ' + found.slice(0, 80));
    await press(t, 'side', '[data-qact=take]'); const q = await disk(t);
    ok(q && /^QG\./.test(q.runs[0].q) && /accepted/.test(acts(q)[0]), 'the yes takes it: ' + J(acts(q)));
    ok(t.errs.length === 0, 'no error on the page: ' + J(t.errs)); await t.cx.close(); }

  g('the quest hands on: one next step after a release, and its own pattern');
  { const t = await open(browser, 390, 844);
    await t.evaluate(() => { const x = PEOPLE.find(y => y.nm === 'Diane'), r = blankProfile(); r.name = 'Kit';
      CHILD.forEach(c => r.axes[c.nm] = { held: x.c[c.nm] || 0, opp: (x.rep && x.rep[c.nm]) || 0 });
      const LS = LAWSET[x.nm] || { _: LAW_DEFAULT }; /* CHANGED 26 December: Diane has laws under 4, and a red light's quest now asks first (tests/redquest.js). Lifted to 4, so the saboteur's is still the one under test */
    SINAMES.forEach(l => r.laws[l] = Math.max(4, LS[l] !== undefined ? LS[l] : LS._));
      r.soul = { doms: [x.dom], arcs: [x.a1, x.a2], roots: [] }; pImport(JSON.stringify(r)); setTab(TAB.STORY); render(); });
    ok(await t.evaluate(() => relNextStep()) === null, 'no quest and no ritual: no next button');
    await t.evaluate(() => { questKeep(CURP, questTake(CURP, 'QU004', 1, { by: 'person' })); pSave();
      relOpen([W[0].i]); RUN.dose = 1; RUN.phase = 'run'; RUN.idx = RUN.plan.length; relCoolDown(); RUN.open = true; relRender(); });
    await t.waitForSelector('#relrest, #relnext'); if (await t.$('#relrest')) await t.click('#relrest');
    await t.waitForSelector('#relnext');
    const two = await t.evaluate(() => [...document.querySelectorAll('#relnext,#relclose')].map(b => { const r = b.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right), Math.round(r.top), Math.round(r.height), b.classList.contains('pri')]; }));
    ok(two.length === 2 && two[0][4] && !two[1][4] && two[0][2] === two[1][2] && two.every(x => x[0] >= 0 && x[1] <= 390 && x[3] >= 44), 'the next step is the one main button, beside Back, on a phone: ' + J(two));
    await t.click('#relnext'); await t.waitForSelector('.qst');
    ok(await t.evaluate(() => !RUN.open && tabLit(S.tab) === tabLit(TAB.INTAKE) && AV.sub === 'quest'), 'and it goes to the quest');
    /* Negotiator, the written quest's own saboteur, forms on Derek and not on Diane */
    await t.evaluate(() => { relClose(); const x = PEOPLE.find(y => y.nm === 'Derek'), r = blankProfile(); r.name = 'Lee';
      CHILD.forEach(c => r.axes[c.nm] = { held: x.c[c.nm] || 0, opp: (x.rep && x.rep[c.nm]) || 0 });
      const LS = LAWSET[x.nm] || { _: LAW_DEFAULT }; /* CHANGED 26 December: Diane has laws under 4, and a red light's quest now asks first (tests/redquest.js). Lifted to 4, so the saboteur's is still the one under test */
    SINAMES.forEach(l => r.laws[l] = Math.max(4, LS[l] !== undefined ? LS[l] : LS._));
      r.soul = { doms: [x.dom], arcs: [x.a1, x.a2], roots: [] }; pImport(JSON.stringify(r));
      questKeep(CURP, questTake(CURP, 'QU004', 1, { by: 'person' })); setTab(TAB.INTAKE);
      questRelease(questRuns(CURP)[0].id); });
    const own = await t.evaluate(() => ({ open: RUN.open, plan: (RUN.plan || []).length, going: RUN.phase === 'run', tab: S.tab === TAB.QUICK }));
    ok(own.open && own.plan > 0 && !own.going && !own.tab, 'the quest release opens on its pattern and waits for Begin: ' + J(own));
    ok(t.errs.length === 0, 'no error on the page: ' + J(t.errs)); await t.cx.close(); }

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAILED: ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
