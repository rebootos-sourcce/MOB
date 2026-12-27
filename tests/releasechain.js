#!/usr/bin/env node
/* ============================================================
   THE RELEASE CHAIN, 17 October. The owner: "Last I saw, the 'I am'
   statements were all broken ... find out where in the logic chain the
   release mechanism is failing." Walked end to end on main through the real
   controls, a story in the journal, the sniffer's picks, the setup, the run,
   the carousel, the voice, the closing, the meter and a reload, for six
   stories (grief, fear, shame, anger, money, a back in pain) at 1600 and 390.
   Four links broke, and this holds each one:

     env NODE_PATH=/opt/node22/lib/node_modules PLAYWRIGHT_BROWSERS_PATH=$PW_DIR \
       node tests/releasechain.js
     ENGINE=file          the headless half against another engine.js
     RELCHAIN_HTML=file   the browser half against another build

   HEADLESS, on engine.js:
     1  no line reads an address name straight after "that I am". The three
        Surprise addresses carry no card, and the strict syntax said "that I
        am betrayal." on every pass of every block at them

   IN A REAL CHROMIUM, at 1600 by 1000 and 390 by 844:
     2  a story's Run release runs what its words named. Grief and shame ran
        Addiction, Lust and Shame of Desire, addresses the sniffer filled a
        seat with (inferred), and said "that I am in apathy" over a death
     3  the voice asks the server once per line it has not rendered. A block is
        one head and the same pass again for every time said, and each repeat
        was a new render against the device's daily characters
     4  every line the voice is handed is the line on the screen as it is said
     5  the Story's own Run release sets times said in the card's word and to
        the card's ceiling: it said Patterns and capped at fifty under a
        default of a hundred
     6  the run screen states the session in the setup's count: the setup said
        150 lines and the run said 300 lines this session
     7  what the run opened is on the record after a reload

   CHECKED AGAINST THE BUILD FROM BEFORE THIS CHANGE FIRST, the standing rule
   (ENGINE and RELCHAIN_HTML pointing at origin/main aeab54e2's products): it
   fails on 1, 2, 3, 5 and 6. 4 and 7 held on main and are kept so they stay
   held.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const E = require(path.resolve(process.env.ENGINE || path.join(ROOT, 'engine.js')));
const SRC = path.resolve(process.env.RELCHAIN_HTML || path.join(ROOT, 'source.html'));
const CHROME = process.env.CHROME || require('playwright').chromium.executablePath();

let PASS = 0, FAIL = 0;
const ok = (c, m) => { if (c) { PASS++; console.log('  ok    ' + m); } else { FAIL++; console.log('  FAIL  ' + m); } };
const J = JSON.stringify;

/* the six stories of the walk, each in plain first person */
const STORIES = {
  grief: 'My father died in March. I cannot stop crying at night and the house feels empty. My chest is heavy and I feel completely alone.',
  fear: 'I am terrified of losing my job. I wake at three in the morning with my heart racing and I cannot breathe.',
  shame: 'I feel ashamed of who I am. I hide from people and I think I am not good enough. My face burns when someone looks at me.',
  anger: 'I am furious at my brother. He lied to me again and I want to scream. My jaw is clenched all day.',
  money: 'I am scared about money. Rent is due and I have nothing saved. I keep checking my bank account and my stomach knots.',
  pain: 'My lower back has hurt for six months. The pain shoots down my leg and I cannot sit at work. I am exhausted by it.'
};

console.log('\n=== 1. no line reads an address name after "that I am" ===');
{
  const { C3_STEM, C3_TRUTH, relLine, LINES_PER_CH } = E;
  const ADDR = Object.values(E.BY).filter(n => n && n.cf);
  const bare = [], junk = [];
  let lines = 0;
  ADDR.forEach(n => ['Llimit', 'Rlimit', 'Ltruth', 'Rtruth'].forEach(ch => {
    for (let i = 0; i < LINES_PER_CH; i++) {
      const L = relLine(n, ch, i); lines++;
      const t = L && L.text, nm = String(n.k).toLowerCase();
      if (!t || /undefined|null|NaN|\[object/.test(t)) junk.push(n.i + ':' + ch + ':' + i);
      else if (t === C3_STEM + nm + '.' || t === C3_TRUTH + 'not ' + nm + '.') bare.push(n.k + ' ' + ch + ': ' + t.slice(C3_STEM.length - 10));
    }
  }));
  ok(lines > 0, 'every key at every address with a feeling was built, ' + lines + ' lines over ' + ADDR.length + ' addresses');
  ok(junk.length === 0, 'none is empty or carries a template word: ' + J(junk.slice(0, 3)));
  ok(bare.length === 0, 'and none says "I am" straight onto an address name: ' + J(bare.filter((x, i, a) => a.indexOf(x) === i).slice(0, 4)));
  /* the three Surprise addresses ran the strict syntax until 29 November;
     they run the Surprise card now, the tenth axes card, at the top position
     of the side since 13 December (c3Top in engine/data/cards.js) */
  const sur = ADDR.find(n => n.cf === 'Surprise');
  if (sur) {
    const t = relLine(sur, 'Llimit', E.C3_SIDE - 1).text;
    ok(t === C3_STEM + E.AXC_BY.Surprise.rel, 'a Surprise address runs the Surprise card: ' + t.slice(C3_STEM.length - 10));
  }
}

const booted = async p => {
  try { await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 20000 }); } catch (e) { }
  try { await p.waitForTimeout(500); await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); }); } catch (e) { }
};
// The persisted-record assertions need the new app to finish booting.
const reloadBooted = async page => {
  const events=[];
  const req=r=>{if(r.isNavigationRequest())events.push(['request',r.method()]);};
  const fail=r=>{if(r.isNavigationRequest())events.push(['failed',r.failure()?.errorText]);};
  const frame=f=>{if(f===page.mainFrame())events.push(['committed']);};
  const crash=()=>events.push(['crash']),close=()=>events.push(['close']);
  const listeners=[['request',req],['requestfailed',fail],['framenavigated',frame],['crash',crash],['close',close]];
  listeners.forEach(([name,fn])=>page.on(name,fn));
  const start=Date.now();
  try {
    await page.reload({ waitUntil: 'commit' });
    await page.waitForFunction(() => document.documentElement.getAttribute('data-boot') === 'ok', null, { timeout: 30000 });
    await booted(page);
  } catch(e) {
    console.log('RELOAD_DIAGNOSTIC '+J({elapsedMs:Date.now()-start,closed:page.isClosed(),events}));
    throw e;
  } finally {listeners.forEach(([name,fn])=>page.off(name,fn));}
};
/* a read that throws on a build missing what it reads reports as a failed
   check rather than ending the run, so a known bad build names every miss */
const ev = async (page, fn, arg) => { try { return await page.evaluate(fn, arg); } catch (e) { return { err: String(e.message).split('\n')[0] }; } };

(async () => {
  if (!fs.existsSync(SRC)) { console.log(path.relative(ROOT, SRC) + ' is missing: build first'); process.exit(1); }
  let chromium;
  try { ({ chromium } = require('playwright')); } catch (e) { ok(false, 'playwright is not installed, so the browser half did not run'); return done(); }
  const browser = await chromium.launch({ executablePath: CHROME });
  require('./net.js').guardBrowser(browser);
  const { WAV } = require('./net.js');
  for (const [W, H] of [[1600, 1000], [390, 844]]) {
    const open = async () => {
      const ctx = await browser.newContext({ viewport: { width: W, height: H } });
      const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
      await page.goto('file://' + SRC + '?dev=1', { waitUntil: 'load' }); await booted(page);
      await ev(page, () => { var d = document.getElementById('msgdock'); if (d) d.style.visibility = 'hidden'; });
      return { ctx, page, errs };
    };
    /* the journal, through its own Commit. Voice only now, round of
       29 October, so the words reach ST_TEXT through srcTurnCommit, the
       one door a turn lands through whether it is typed or spoken. */
    const commit = async (page, text) => {
      /* Reflect, 4 December: Commit left the Story tab's conversation */
      await ev(page, () => { setTab(TAB.REFLECT); });
      await page.waitForTimeout(200);
      await ev(page, t => { srcTurnCommit(t); }, text);
      await page.waitForTimeout(200);
      await page.click('#stapply'); await page.waitForTimeout(400);
    };

    console.log('\n=== 2. a story\'s Run release runs what its words named, at ' + W + ' ===');
    for (const [k, text] of Object.entries(STORIES)) {
      const { ctx, page, errs } = await open();
      const named = await ev(page, t => { var p = parseStory(t), out = [];
        p.imprints.forEach(function (im) { var n = BY[im.node]; if (!im.inferred && n && n.cf && out.indexOf(n.i) < 0) out.push(n.i); });
        return out; }, text);
      await commit(page, text);
      /* CHANGED 25 December, "Build merged page": the page is one, so what was said today is already chosen in
         Release and Release now is live (two presses to Begin). It replaces ASKED, NOT PICKED on this page. */
      const asked = await ev(page, () => { setTab(TAB.IMPRINTS); render(); var M = stRelModel(), g = document.getElementById('strun');
        return { ask: M.ask, take: M.take.map(function (n) { return n.i; }), sel: M.sel.length,
          q: (document.getElementById('strlask') || {}).textContent || null, off: !!(g && g.disabled) }; });
      ok(asked && asked.ask === false && asked.take.length > 0 && asked.sel > 0 && asked.off === false,
        k + ': what the words reached is chosen and Release is live: ' + J(asked));
      const r = await ev(page, () => { [].slice.call(document.querySelectorAll('#strel [data-rq]')).forEach(function (b) { b.click(); });
        var M = stRelModel(); return M.sel.map(function (n) { return n.i + ' ' + n.k + ' (' + n.cf + ')'; }); });
      const ids = Array.isArray(r) ? r.map(s => +s.split(' ')[0]) : [];
      /* only what the words named runs, when they named anything at all */
      const want = named.length ? ids.every(i => named.indexOf(i) >= 0) : true;
      ok(ids.length > 0 && want && asked && ids.length === asked.take.length, k + ': once ticked, runs exactly the ticked ' + J(r) + ', and the words named ' + J(named));
      ok(errs.length === 0, k + ': no page error' + (errs.length ? ': ' + errs[0] : ''));
      await ctx.close();
    }

    console.log('\n=== 3 to 7. the grief story\'s run, start to finish, at ' + W + ' ===');
    {
      const { ctx, page, errs } = await open();
      /* the server, answered here and counted here, so what is counted is
         what left the page */
      const asked = [];
      await page.route(/\/v1\/voice\/synthesize/, route => {
        const q = route.request();
        if (q.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'POST, OPTIONS' } });
        try { asked.push(JSON.parse(q.postData() || '{}')); } catch (e) { asked.push({}); }
        return route.fulfill({ status: 200, headers: { 'content-type': 'audio/wav', 'access-control-allow-origin': '*' }, body: WAV });
      });
      await commit(page, STORIES.grief);
      /* the Release panel is the Imprints page's since 27 November */
      const f5 = await ev(page, () => { setTab(TAB.IMPRINTS); var f = document.getElementById('strdose'), l = f && (f.closest('label') || document.querySelector('label[for="strdose"]'));
        return { label: l ? (l.querySelector('span') || l).textContent.trim() : null, max: f ? +f.max : null, value: f ? +f.value : null, dose: RUN.dose,
          card: typeof REL_DOSES !== 'undefined' ? REL_DOSES[REL_DOSES.length - 1] : null }; });
      /* PATTERNS, not Times said, round of 29 October, overriding 17
         October's own rename this check used to hold the opposite way;
         the Story's field and the card's own are kept in step either way. */
      ok(f5.label === 'Patterns', '5. the Story\'s field says Patterns, the card\'s word: ' + J(f5.label));
      ok(f5.max === f5.card && f5.value <= f5.max, '5. and its ceiling is the card\'s own, so the default it shows is one it allows: ' + J(f5));
      /* the press the Story's Run release makes, with the setup drawn first,
         and a short dose so the walk covers every block */
      const s6 = await ev(page, () => {
        REL_WORD_S = 0.0004; REL_GAP_S = 0.001; REL_HEAD_S = 0; REL_FRAME_S = 0;
        CURP.ui.voice = true; CURP.ui.tone = false;
        /* the person ticks what the release asked about (ASKED, NOT PICKED) */
        [].slice.call(document.querySelectorAll('#strel [data-rq]')).forEach(function (b) { b.click(); });
        var M = stRelModel(); relPick(M.sel.map(function (n) { return n.i; }), M.fromLast && STV.lastT ? { story_t: STV.lastT } : null);
        var d = document.getElementById('reldose'); d.value = '3'; d.dispatchEvent(new Event('change'));
        var g = document.querySelector('#rel .rel-gsum'), b = g ? g.querySelectorAll('b') : [];
        window.__shown = []; var o = window.relStep;
        window.relStep = function () { var r = o.apply(this, arguments); var st = relCur();
          var ln = document.querySelector('#rel .rel-line'); if (st && (st.kind === 'head' || st.kind === 'pass')) window.__shown.push({ st: st.text, dom: ln ? ln.textContent : null }); return r; };
        return { setup: b[1] ? +b[1].textContent : null, plan: RUN.plan.length, u0: CURP.meter.unique.length };
      });
      await page.click('#relgo');
      await page.click('#relbegin');
      await page.waitForFunction(() => RUN.phase === 'run', null, { timeout: 20000 }).catch(() => { });
      await page.waitForTimeout(100);
      /* 1 December: the plate's "N release lines this session" was struck on
         his screenshot, so the run carries no second count of the session to
         disagree with the setup's; the setup still states it */
      const plate = await ev(page, () => { var t = (document.querySelector('#relhd') || {}).textContent || ''; return { t: t, n: /this session|Pass \d/.test(t) }; });
      ok(s6.setup != null && s6.setup > 0 && plate.n === false, '6. the setup states the session\'s count and the run screen does not repeat it: setup ' + s6.setup + ', plate ' + J(plate.t));
      await page.waitForFunction(() => RUN.phase === 'done' && RUN.cool >= COOLING.length, null, { timeout: 180000 }).catch(() => { });
      const r = await ev(page, () => ({ done: RUN.phase === 'done' && RUN.cool >= COOLING.length, lost: RUN.studioLost, shown: window.__shown,
        unique: CURP.meter.unique.slice(), vault: relVaultN(), fresh: (RUN.meter && RUN.meter.added) || 0 }));
      ok(r.done && !r.lost, 'the run went to its end and the voice never gave up: ' + J({ done: r.done, lost: r.lost }));
      const said = asked.map(b => (b.style || '') + '\n' + (b.text || ''));
      const distinct = new Set(said).size;
      const chars = asked.reduce((s, b) => s + String(b.text || '').length, 0);
      ok(asked.length > 0 && asked.length === distinct, '3. the server was asked once per line it had not rendered: ' + asked.length + ' requests for ' + distinct
        + ' distinct lines, ' + chars + ' characters, over ' + r.shown.length + ' lines said');
      const onScreen = new Set(r.shown.map(x => x.dom));
      const listAsked = asked.filter(b => b.style === 'list');
      ok(r.shown.length > 0 && r.shown.every(x => x.st === x.dom), '4. every line said is the line on the screen as it is said, ' + r.shown.length + ' lines: '
        + J(r.shown.filter(x => x.st !== x.dom).slice(0, 2)));
      ok(listAsked.length > 0 && listAsked.every(b => onScreen.has(b.text)), '4. and every list line the voice was handed was one of them, ' + listAsked.length + ' handed');
      ok(r.fresh === s6.plan && r.unique.length - s6.u0 === s6.plan, '7. the run opened its whole plan on the record: ' + J({ plan: s6.plan, added: r.fresh }));
      await ev(page, () => { var b = (RUN.settleAt&&(RUN.settleAt-=REL_SETTLE_S*1000,relSecond()),null); if (b) b.click(); var c = document.getElementById('relclose'); if (c) c.click(); });
      await reloadBooted(page);
      const back = await ev(page, () => ({ unique: CURP.meter.unique.slice(), vault: relVaultN() }));
      ok(J(back.unique) === J(r.unique) && back.vault === r.vault, '7. and it is still there after a reload: ' + J({ before: [r.unique.length, r.vault], after: [back.unique.length, back.vault] }));
      ok(errs.length === 0, 'no page error' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''));
      await ctx.close();
    }

    /* 8. ONLY A PRESS OF HIT IS A HIT, 13 November. The owner's 21 October
       clarification, docs/ATUNED_CQ_DQ_SQ_RELEASE_HIT_FEEDBACK_ADDENDUM_v1.md
       section 4: "Executing a release does not prove that the candidate was a
       hit", "Retries and replay are idempotent". Before this the results
       listed every pattern the run reached and nothing asked the person, so
       on the build from before it there are no controls to press and every
       check below that presses one fails. engine/relhit.js holds the rules
       headless (tests/relhit.js); this holds them through the real card. */
    console.log('\n=== 8. only a press of Hit is a hit, and a replay counts nothing twice, at ' + W + ' ===');
    {
      const { ctx, page, errs } = await open();
      /* A FIELD WITH PATTERNS RUNNING. The grief story alone on a blank record
         runs no saboteur, complex or hyper complex, measured: the card then
         says so and presents nothing to mark, which is correct and holds
         nothing here. So the nine axes are charged and saved first, and the
         run is picked by hand on the first saboteur's own addresses. */
      const pick = await ev(page, () => {
        REL_WORD_S = 0.0004; REL_GAP_S = 0.001; REL_HEAD_S = 0; REL_FRAME_S = 0;
        CURP.ui.voice = false; CURP.ui.tone = false;
        CHARGES.forEach(function (c) { S.charge[c] = 7; }); pSave();
        var sab = (compute().sabs || []).filter(function (o) { return !o.over; })[0];
        var ids = sab ? leaves(sab).map(function (n) { return n.i; }).slice(0, 3) : [];
        relPick(ids, null);
        var d = document.getElementById('reldose'); if (d) { d.value = '1'; d.dispatchEvent(new Event('change')); }
        return { sab: sab ? sab.nm : null, ids: ids };
      });
      ok(pick && pick.sab && pick.ids.length > 0, '8. a charged field has a saboteur to run on: ' + J(pick));
      await page.click('#relgo');
      await page.click('#relbegin');
      await page.waitForFunction(() => RUN.phase === 'done', null, { timeout: 180000 }).catch(() => { });
      await ev(page, () => { var b = (RUN.settleAt&&(RUN.settleAt-=REL_SETTLE_S*1000,relSecond()),null); if (b) b.click(); });
      await page.waitForFunction(() => document.querySelector('#rel [data-relhit]'), null, { timeout: 20000 }).catch(() => { });
      const s0 = await ev(page, () => {
        var s = relHitSession(CURP, RUN.id), r = compute();
        return { saved: RUN.saved, items: s ? s.items.length : -1, states: s ? s.items.map(function (x) { return x.state; }) : [],
          hits: relHitCount(CURP).hits, btn: document.querySelectorAll('#rel [data-relhit]').length,
          pressed: document.querySelectorAll('#rel [data-relhit][aria-pressed="true"]').length,
          n: (document.getElementById('relhitn') || {}).textContent || null, cq: r.CQ, dq: r.DQ, log: CURP.relhit ? CURP.relhit.log.length : 0,
          kinds: CURP.relhit ? CURP.relhit.log.map(function (x) { return x.kind + (x.cooldown ? ':' + x.cooldown : ''); }) : [] };
      });
      ok(s0.saved && s0.items > 0 && s0.states.every(x => x === 'shown'), '8. a release that ran presents its patterns as shown, none as a hit: ' + J({ items: s0.items, states: s0.states.slice(0, 4) }));
      /* the rest's own outcome line (relOutcome, ui/release.js) is written
         when the rest ends, here skipped by #relrest; it is not a decision
         and counts nothing. So: one execute line, no decide line, no hit. */
      ok(s0.hits === 0 && s0.kinds.filter(k => k === 'execute').length === 1 && s0.kinds.every(k => k === 'execute' || /^outcome/.test(k)),
        '8. and the record counts no hit for the run itself, one execute line and no decision: ' + J({ hits: s0.hits, log: s0.log, kinds: s0.kinds }));
      ok(s0.btn === s0.items * 3 && s0.pressed === 0, '8. each presented pattern has Hit, Hold and Not a hit, none pressed: ' + J({ btn: s0.btn, items: s0.items }));
      ok(/^No hits marked/.test(s0.n || ''), '8. the card says no hits are marked: ' + J(s0.n));
      /* the first pattern's Hit, through the real control, twice */
      const first = await ev(page, () => { var b = document.querySelector('#rel [data-relhit][data-relcmd="hit"]'); return b ? b.getAttribute('data-relhit') : null; });
      if (typeof first !== 'string') { ok(false, '8. there is a Hit control to press: ' + J(first)); await ctx.close(); continue; }
      await page.click('#rel [data-relhit="' + first + '"][data-relcmd="hit"]');
      const s1 = await ev(page, p => ({ hits: relHitCount(CURP).hits, st: relHitState(CURP, RUN.id, p), log: CURP.relhit.log.length,
        pressed: (document.querySelector('#rel [data-relhit="' + p + '"][data-relcmd="hit"]') || {}).getAttribute('aria-pressed'),
        n: (document.getElementById('relhitn') || {}).textContent || null }), first);
      ok(s1.hits === 1 && s1.st === 'confirmed' && s1.pressed === 'true', '8. a press of Hit is one confirmed hit, shown pressed: ' + J(s1));
      ok(/^1 hit marked on your record/.test(s1.n || ''), '8. and the card\'s count reads the record: ' + J(s1.n));
      await page.click('#rel [data-relhit="' + first + '"][data-relcmd="hit"]');
      const s2 = await ev(page, () => ({ hits: relHitCount(CURP).hits, log: CURP.relhit.log.length }));
      ok(s2.hits === 1 && s2.log === s1.log, '8. a second press of Hit writes nothing and counts nothing: ' + J({ before: s1.log, after: s2.log }));
      /* the same event delivered twice, the retry case */
      const s3 = await ev(page, p => { var n0 = CURP.relhit.log.length;
        var a = relHitPress(p, 'hold', 'rh_gate_replay_0001'), n1 = CURP.relhit.log.length;
        var b = relHitPress(p, 'hold', 'rh_gate_replay_0001'), n2 = CURP.relhit.log.length;
        relHitPress(p, 'hit', 'rh_gate_replay_0002');
        return { a: a, b: b, n0: n0, n1: n1, n2: n2, hits: relHitCount(CURP).hits }; }, first);
      ok(s3.a && s3.b && s3.n1 === s3.n0 + 1 && s3.n2 === s3.n1 && s3.hits === 1, '8. one event id delivered twice is written once: ' + J(s3));
      /* Not a hit on another pattern sets it aside and counts nothing */
      const second = await ev(page, p => { var b = [].slice.call(document.querySelectorAll('#rel [data-relhit][data-relcmd="reject"]')).filter(function (x) { return x.getAttribute('data-relhit') !== p; })[0];
        return b ? b.getAttribute('data-relhit') : null; }, first);
      if (second) {
        await page.click('#rel [data-relhit="' + second + '"][data-relcmd="reject"]');
        const s4 = await ev(page, p => ({ hits: relHitCount(CURP).hits, st: relHitState(CURP, RUN.id, p),
          off: !!document.querySelector('#rel [data-relrow="' + p + '"].rel-rh-off') }), second);
        ok(s4.hits === 1 && s4.st === 'rejected' && s4.off, '8. Not a hit sets the pattern aside and counts nothing: ' + J(s4));
      }
      const s5 = await ev(page, () => { var r = compute(); return { cq: r.CQ, dq: r.DQ, log: CURP.relhit.log.slice() }; });
      ok(s5.cq === s0.cq && s5.dq === s0.dq, '8. no mark moves CQ or DQ: ' + J({ cq: [s0.cq, s5.cq], dq: [s0.dq, s5.dq] }));
      await ev(page, () => { var c = document.getElementById('relclose'); if (c) c.click(); });
      await reloadBooted(page);
      const back = await ev(page, () => ({ hits: relHitCount(CURP).hits, log: CURP.relhit ? CURP.relhit.log : null }));
      ok(back.hits === 1 && J(back.log) === J(s5.log), '8. a reload reads the same one hit and the same log: ' + J({ hits: back.hits, log: back.log && back.log.length, was: s5.log.length }));
      ok(errs.length === 0, '8. no page error' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''));
      await ctx.close();
    }

    /* 9. SR2 AND SR3, PROOFS OF BEHAVIOUR THAT ALREADY EXISTED. Both were built
       in round IG and nothing failed when either broke.
       SR2: pills picked in the imprints bank (IMP_PICK) are what the Story's
       release column runs (stRelModel), so two picks are two rings and both
       run, and a build that ignored the picks or kept only one would fail
       here. tests/becoming.js picks two but holds their order only.
       SR3: #strpace is a typed number. It is clamped to the card's own 0.5 to 2
       and carried into the run, and a value that is no number falls back to 1.
       THE ONE LIMIT, kept from when the Story's simple layout hid both: the
       pills and the buttons are pressed with .click(), which runs the same
       handlers a press does. They stand side by side on the Imprints page
       since 27 November, which is where this opens. A typed number is set on the field and
       change is dispatched, which is what typing then leaving the field does. */
    console.log('\n=== 9. two picks are two rings and both release, and the speed takes a typed number, at ' + W + ' ===');
    {
      const { ctx, page, errs } = await open();
      const s9 = await ev(page, () => {
        REL_WORD_S = 0.0004; REL_GAP_S = 0.001; REL_HEAD_S = 0; REL_FRAME_S = 0;
        CURP.ui.voice = false; CURP.ui.tone = false;
        CHARGES.forEach(function (c) { S.charge[c] = 7; }); pSave();
        /* the bank and the release are the Imprints page since 27 November */
        Object.keys(IMP_PICK).forEach(function (k) { delete IMP_PICK[k]; });
        /* the bank by hub, the view this check offers addresses from (Story, the first View by, reads sentences) */
        /* and the queue is not seeded for this check, which starts from nothing picked (impSeedPicks seeds once a record) */
        STV.impSeedFor = CURP; IMP_GROUP = 'band'; setTab(TAB.IMPRINTS); render();
        var o = {}, num = function (a, b) { return a - b; };
        var ids = [].slice.call(document.querySelectorAll('#imp [data-imp]')).map(function (e) { return +e.dataset.imp; })
          .filter(function (i) { return BY[i] && BY[i].cf; });
        /* the first and the last pill the bank offers, so the pair is not the heaviest two */
        o.bank = ids.length; o.picks = ids.length > 1 ? [ids[0], ids[ids.length - 1]].sort(num) : [];
        /* data-addr, not data-rq: a bank pick states itself now (storyui.js
           stRelModel/stRelPanel, the P0 Lance reported live 8 December,
           "why do I have to reselect them... they should already be
           active"), so a bank-driven row is a plain div with nothing to
           click, and data-rq only exists on the real asked-list button.
           data-addr carries the address on every row, asked or stated,
           for exactly this kind of check. */
        var rings = function () { return [].slice.call(document.querySelectorAll('#strel .st-rq')).map(function (e) { return +e.getAttribute('data-addr'); }).sort(num); };
        o.r0 = rings().length; o.go0 = document.getElementById('strun').disabled;
        if (o.picks.length < 2) return o;
        document.querySelector('#imp [data-imp="' + o.picks[0] + '"]').click(); o.r1 = rings().length;
        document.querySelector('#imp [data-imp="' + o.picks[1] + '"]').click(); o.r2 = rings(); o.go2 = document.getElementById('strun').disabled;
        o.sel = stRelModel().sel.map(function (n) { return n.i; }).sort(num);
        var d = document.getElementById('strdose'); d.value = '25'; d.dispatchEvent(new Event('change'));
        /* SR3, before the run: the default, then typed values. A field of type
           number that is given text reads back empty, which is what a person
           typing letters into it leaves. */
        var f = document.getElementById('strpace');
        o.pace0 = [f.value, RUN.pace];
        o.typed = [['1.5'], ['9'], ['0.3'], ['0'], ['abc']].map(function (c) {
          f.value = c[0]; f.dispatchEvent(new Event('change')); return [c[0], f.value, RUN.pace]; });
        f.value = '1.5'; f.dispatchEvent(new Event('change'));
        o.kept = [f.value, RUN.pace, RUN.speed];
        return o;
      });
      ok(s9 && s9.bank >= 2 && s9.picks && s9.picks.length === 2, '9. the imprints bank offers addresses to pick: ' + J({ bank: s9 && s9.bank, picks: s9 && s9.picks }));
      if (s9 && s9.picks && s9.picks.length === 2) {
        ok(s9.r0 === 0 && s9.go0 === true, '9. SR2: with nothing picked there is no ring and Release is off: ' + J({ rings: s9.r0, off: s9.go0 }));
        ok(s9.r1 === 1, '9. SR2: one pick is one ring: ' + J(s9.r1));
        ok(J(s9.r2) === J(s9.picks) && s9.go2 === false, '9. SR2: two picks are two rings, the two that were picked, and Release is on: ' + J({ rings: s9.r2, picks: s9.picks, off: s9.go2 }));
        ok(J(s9.sel) === J(s9.picks), '9. SR2: the release column runs exactly those two: ' + J({ sel: s9.sel, picks: s9.picks }));
        ok(J(s9.pace0) === J(['1', 1]), '9. SR3: the speed reads 1 and the run is at 1 before anything is typed: ' + J(s9.pace0));
        /* Speed is the comp's slider now (0.5 to 2, snapping), so a typed 0 lands on the slider's floor, 0.5, and
           text the browser cannot read is set to the slider's own midpoint; what the check holds is unchanged:
           the field and the run agree, and the run is never outside what the card allows. */
        const want = [['1.5', '1.5', 1.5], ['9', '2', 2], ['0.3', '0.5', 0.5], ['0', '0.5', 0.5], ['abc', null, null]];
        want.forEach((w, i) => {
          const g = s9.typed && s9.typed[i];
          if (w[1] === null) { ok(g && +g[1] === g[2] && g[2] >= 0.5 && g[2] <= 2, '9. SR3: typing ' + J(w[0]) + ' leaves the field and the run agreeing inside 0.5 to 2: ' + J(g)); return; }
          ok(g && g[1] === w[1] && g[2] === w[2], '9. SR3: typing ' + J(w[0]) + ' leaves the field at ' + w[1] + ' and the run at ' + w[2] + ': ' + J(g));
        });
        ok(s9.kept && s9.kept[0] === '1.5' && s9.kept[1] === 1.5 && Math.abs(s9.kept[2] - 2.2 / 1.5) < 1e-9, '9. SR3: 1.5 is kept, with the card\'s own run speed to match: ' + J(s9.kept));
        /* the press, and the run it opens, to its end */
        await ev(page, () => { document.getElementById('strun').click(); var bg = document.getElementById('relbegin'); if (bg) bg.click(); });
        await page.waitForFunction(() => RUN.phase === 'run' || RUN.phase === 'done', null, { timeout: 20000 }).catch(() => { });
        const r9 = await ev(page, () => ({ pick: RUN.pick.map(function (n) { return n.i; }).sort(function (a, b) { return a - b; }),
          plan: RUN.plan.slice(), pace: RUN.pace, speed: RUN.speed, phase: RUN.phase }));
        const reach = id => Array.isArray(r9.plan) && r9.plan.some(k => String(k).split(':')[0] === String(id));
        ok(J(r9.pick) === J(s9.picks), '9. SR2: the run opened on the two picked addresses: ' + J({ pick: r9.pick, picks: s9.picks }));
        ok(s9.picks.every(reach), '9. SR2: and its plan reaches both of them: ' + J({ plan: (r9.plan || []).length, picks: s9.picks }));
        ok(r9.pace === 1.5 && Math.abs(r9.speed - 2.2 / 1.5) < 1e-9, '9. SR3: the typed speed is carried into the run: ' + J({ pace: r9.pace, speed: r9.speed }));
        /* a press that opened no run is not waited on for three minutes: the
           checks that follow say so at once */
        if (r9.phase === 'run' || r9.phase === 'done')
          await page.waitForFunction(() => RUN.phase === 'done', null, { timeout: 180000 }).catch(() => { });
        const d9 =await ev(page, () => ({ done: RUN.phase === 'done', lost: RUN.studioLost, unique: CURP.meter.unique.slice() }));
        const opened = id => (d9.unique || []).filter(k => String(k).split(':')[0] === String(id)).length;
        ok(d9.done && !d9.lost, '9. SR2: the run went to its end: ' + J({ done: d9.done, lost: d9.lost }));
        ok(s9.picks.every(id => opened(id) > 0), '9. SR2: and both addresses were released, lines opened on the record at each: ' + J(s9.picks.map(id => [id, opened(id)])));
      }
      /* 9b, round 11c: Story is the first View by, the Release column is filled from the engine's own queue in it, and
         Release now opens a real run on exactly those three */
      {
        const b = await ev(page, () => {
          Object.keys(IMP_PICK).forEach(function (k) { delete IMP_PICK[k]; }); STV.impSeedFor = null; IMP_GROUP = 'story';
          /* the engine fills it only for a record that has never released (27 December, tests/relflush.js
             holds the other half), so the runs above are set aside while it is drawn */
          var ran = CURP.meter.unique; CURP.meter.unique = [];
          setTab(TAB.IMPRINTS); render(); CURP.meter.unique = ran;
          var rings = [].slice.call(document.querySelectorAll('#strel .st-rq')).map(function (e) { return +e.getAttribute('data-addr'); }).sort(function (a, c) { return a - c; });
          var q = relQueueOf(3).map(function (n) { return n.i; }).sort(function (a, c) { return a - c; });
          var g = document.getElementById('strun'); var o = { rings: rings, q: q, off: !!(g && g.disabled), view: IMP_GROUP };
          if (g) { g.click(); var bg = document.getElementById('relbegin'); if (bg) bg.click(); }
          return o; });
        ok(b && b.view === 'story' && J(b.rings) === J(b.q) && b.rings.length === 3 && b.off === false, '9b. Story view: the Release column holds the engine\'s own three and Release now is on: ' + J(b));
        await page.waitForFunction(() => RUN.phase === 'run' || RUN.phase === 'done', null, { timeout: 20000 }).catch(() => { });
        const r9b = await ev(page, () => ({ pick: RUN.pick.map(function (n) { return n.i; }).sort(function (a, c) { return a - c; }), phase: RUN.phase }));
        ok(b && J(r9b.pick) === J(b.q) && (r9b.phase === 'run' || r9b.phase === 'done'), '9b. Release now from Story view opens a real run on those three: ' + J(r9b));
      }
      ok(errs.length === 0, '9. no page error' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''));
      await ctx.close();
    }
  }
  await browser.close();
  done();
})().catch(e => { ok(false, 'the run threw: ' + (e && e.stack || e)); done(); });

function done() {
  console.log('\n===== ' + PASS + ' passed, ' + FAIL + ' failed =====');
  process.exit(FAIL ? 1 : 0);
}
