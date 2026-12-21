/* QUIZ V3 SLICE A3, THE TAP ONLY ROUND 1, 21 December. funnel/quiz.html?quiz=3
   asks the 42 items of engine/data/quizcq.js on a two row 0 to 10 control, one
   line at a time, and the page without that query is untouched. Held here:

     dark       no query: the old intro stands, the v3 pane is hidden, no QZ3
     opener     the tap opener, and "About five minutes." in it
     control    two rows (0 to 5, 6 to 10), every stop 44 px or more
     lines      each line is the item's round 1 lens (qzLens), and no law,
                feeling or archetype name is ever on screen
     beats      the four act beats are drawn on screen
     trail      the last five answers of the current act, and only that act
     readings   42 readings, round 1, via tap, the lens and version the engine
                says, and they pass validateProfile (the reader of slice A0)
     back       changing an answer retires the old reading (sup) and adds one
     pause      Pause keeps every answer, resume opens on the first unanswered,
                a reload opens with the picking up line
     mute       toggles and is kept
     quiet      no request leaves the page, no page error

   Browser gate: needs NODE_PATH at a playwright install. Run from the repo root. */
const { chromium } = require('playwright');
const path = require('path');
const { walkV3 } = require('./lib/quizdrive.js');
const E = require(path.resolve(process.env.ENGINE || 'engine.js'));
let P = 0, F = 0; const ok = (c, m) => { if (c) P++; else { F++; console.log('  FAIL  ' + m); } };
const URL = 'file://' + path.resolve(__dirname, '..', process.env.QUIZ_PAGE || path.join('funnel', 'quiz.html'));

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || require('playwright').chromium.executablePath() });
  const open = async (q, w) => {
    const ctx = await browser.newContext({ viewport: { width: w || 1200, height: 900 } });
    const page = await ctx.newPage(); page.net = []; page.errs = [];
    page.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) page.net.push(r.url()); });
    page.on('pageerror', e => page.errs.push(String(e)));
    await page.goto(URL + (q || ''), { waitUntil: 'load' });
    page.ctx = ctx; return page;
  };
  const names = E.QZ_ITEMS.map(i => i.nm);
  const lineOf = (i) => { const o = []; const k = { L: 0, A: 0, E: 0 }; E.QZ_ITEMS.forEach(it => { o.push({ it, lens: E.qzLens(it.kind, k[it.kind]++, 1) }); }); return o[i]; };

  console.log('\n--- dark: no query, nothing changes ---');
  { const p = await open('');
    const s = await p.evaluate(() => ({ intro: getComputedStyle(document.getElementById('intro')).display, qz: document.getElementById('qz3').hidden, api: typeof window.QZ3 }));
    ok(s.intro !== 'none' && s.qz === true && s.api === 'undefined', 'the default quiz keeps its intro and the v3 pane stays hidden: ' + JSON.stringify(s));
    await p.ctx.close(); }

  console.log('\n--- opener, control, lines ---');
  { const p = await open('?quiz=3');
    const o = await p.evaluate(() => ({ intro: getComputedStyle(document.getElementById('intro')).display, open: document.getElementById('qz3-openline').textContent }));
    ok(o.intro === 'none', 'the old intro is hidden under ?quiz=3');
    ok(o.open === E.QZ_FIXED.OPEN_TAP && /About five minutes\./.test(o.open), 'the tap opener says about five minutes: ' + o.open);
    await p.click('#qz3-ready');
    const c = await p.evaluate(() => ({ rows: document.querySelectorAll('.qz3-row').length, n: Array.from(document.querySelectorAll('.qz3-row')).map(r => r.children.length), min: Math.min.apply(null, Array.from(document.querySelectorAll('.qz3-stop')).map(b => Math.min(b.getBoundingClientRect().width, b.getBoundingClientRect().height))), role: document.getElementById('qz3-stops').getAttribute('role'), labelled: document.getElementById('qz3-stops').getAttribute('aria-labelledby'), txt: Array.from(document.querySelectorAll('.qz3-stop')).map(b => b.textContent).join(',') }));
    ok(c.rows === 2 && c.n.join() === '6,5' && c.txt === '0,1,2,3,4,5,6,7,8,9,10', 'two rows, 0 to 5 and 6 to 10: ' + JSON.stringify([c.n, c.txt]));
    ok(c.min >= 44, 'every stop is 44 px or more: ' + c.min);
    ok(c.role === 'radiogroup' && c.labelled === 'qz3-line', 'a radiogroup labelled by the question');
    const l0 = await p.textContent('#qz3-line');
    const w0 = lineOf(0);
    await p.waitForTimeout(1400);
    const l0b = await p.textContent('#qz3-line');
    ok(l0b === w0.it.lines[w0.lens][0], 'the first line is L01 on its round 1 lens (' + w0.lens + ')');
    await p.ctx.close(); }

  console.log('\n--- a full walk of 42, beats, trail, readings ---');
  { const p = await open('?quiz=3', 390);
    const seen = { text: [], beats: [], trail: [], maxTrail: 0 };
    await p.click('#qz3-ready');
    for (let i = 0; i < 42; i++) {
      for (let t = 0; t < 40; t++) {
        const s = await p.evaluate(() => ({ line: document.getElementById('qz3-line').textContent, beat: document.getElementById('qz3-beat').hidden ? '' : document.getElementById('qz3-beat').textContent, stops: !document.getElementById('qz3-stops').hidden }));
        if (s.beat) seen.beats.push(s.beat);
        if (s.line && s.stops) break; await p.waitForTimeout(100);
      }
      seen.text.push(await p.evaluate(() => document.body.innerText));
      const tr = await p.evaluate(() => document.querySelectorAll('#qz3-trail .qz3-tr').length);
      seen.trail.push(tr);
      await p.click('#qz3-stops .qz3-stop[data-v="' + ((i * 7 + 3) % 11) + '"]');
      await p.waitForTimeout(340);
    }
    await p.waitForTimeout(1200);
    const end = await p.evaluate(() => ({ end: !document.getElementById('qz3-end').hidden, line: document.getElementById('qz3-endline').textContent, st: window.QZ3.state, store: localStorage.getItem('atuned_quiz_session_v3') }));
    ok(end.end && end.line === E.QZ_FIXED.CLOSE, 'the 42nd answer lands on the closing line');
    const rv = await p.evaluate(() => ({ ticks: document.querySelectorAll('#qz3-ring .tk').length, cq: document.getElementById('qz3-cq').textContent, cqIn: document.getElementById('qz3-cq').classList.contains('in'), s1: document.getElementById('qz3-slot1').hidden ? '' : document.getElementById('qz3-slot1').textContent, s2: document.getElementById('qz3-slot2').hidden ? '' : document.getElementById('qz3-slot2').textContent, su: document.getElementById('qz3-signup').textContent, btn: document.getElementById('qz3-account').textContent, ready: document.getElementById('qz3-account').getAttribute('data-ready'), href: document.getElementById('qz3-account').href, btns: Array.from(document.querySelectorAll('#qz3-end .btn.primary')).filter(b => !b.hidden).length, unp: document.getElementById('qz3-cqunp').hidden }));
    const live42 = end.st.reads.filter(r => !r.sup), wantCQ = E.qzCQ(live42), sl = E.qzSlots(live42);
    ok(rv.ticks === 42, 'the ring is 42 ticks');
    ok(rv.cq === String(wantCQ) && /^\d+$/.test(rv.cq) && rv.cqIn, 'the CQ is the engine\'s whole number, faded in once: ' + rv.cq + ' against ' + wantCQ);
    ok(rv.unp === true, 'the unpacked line is not on the screen until the number is tapped');
    await p.click('#qz3-cq');
    ok((await p.textContent('#qz3-cqunp')) === E.QZ_FIXED.CQ_UNP, 'a tap on the number says it reads about three points either way');
    ok(rv.su === E.QZ_FIXED.SIGNUP && rv.btn === 'Make an account' && rv.btns === 1, 'the sign up line and one primary button');
    ok((!sl.slot1 || rv.s1 === E.QZ_FIXED[sl.slot1]) && (!sl.slot2 || rv.s2 === E.QZ_FIXED[sl.slot2]), 'the two slots are the engine\'s: ' + JSON.stringify(sl));
    {const endText = await p.evaluate(() => document.getElementById('qz3-end').innerText);
     const leak2 = names.filter(n => new RegExp('\\b' + n.replace(/-/g, '[- ]') + '\\b', 'i').test(endText));
     ok(leak2.length === 0 && !/adjusted/i.test(endText), 'the reveal names no law, feeling or archetype and shows no adjusted figure: ' + leak2.join(', '));}
    await p.waitForFunction(() => document.getElementById('qz3-account').getAttribute('data-ready') === '1', null, { timeout: 8000 });
    {
      const href = await p.getAttribute('#qz3-account', 'href');
      const hash = href.split('#r=')[1];
      ok(!!hash, 'the button carries the record in the address');
      const bytes = E.linkUnwrap(hash), rec = JSON.parse(require('zlib').gunzipSync(Buffer.from(bytes)).toString('utf8'));
      const vr2 = E.validateProfile(rec);
      ok(vr2.ok && vr2.profile.intake.reads.length === 42, 'the record in the link passes the boundary with 42 readings: ' + JSON.stringify(vr2.errs));
      ok(Object.keys(rec.laws || {}).every(k => rec.laws[k] === null), 'the quiz no longer writes p.laws into the record: every law is still empty in the link');
      ok(vr2.ok && E.qzCQ(vr2.profile.intake.reads) === wantCQ && vr2.profile.laws.Truth !== undefined, 'the app side derives the same CQ and the laws from the readings');
    }
    const beatSet = Array.from(new Set(seen.beats));
    ok(['B_LAWS', 'B_HALF', 'B_ARCH', 'B_EMO'].every(k => beatSet.includes(E.QZ_FIXED[k])), 'the four act beats were drawn on screen: ' + beatSet.length);
    ok(Math.max.apply(null, seen.trail) === 5, 'the trail is capped at five: ' + Math.max.apply(null, seen.trail));
    ok(seen.trail[21] === 0 && seen.trail[33] === 0 && seen.trail[3] === 3 && seen.trail[25] === 4, 'the trail is the current act only: it is empty at the first archetype and the first emotion');
    const leak = names.filter(n => seen.text.some(t => new RegExp('\\b' + n.replace(/-/g, '[- ]') + '\\b').test(t)));
    ok(leak.length === 0, 'no law, feeling or archetype name is ever on screen: ' + leak.join(', '));
    const reads = end.st.reads.filter(r => !r.sup);
    ok(reads.length === 42 && reads.every(r => r.round === 1 && r.via === 'tap' && r.sup === false), '42 live readings, round 1, via tap: ' + reads.length);
    let lensOk = true; { const k = { L: 0, A: 0, E: 0 }; E.QZ_ITEMS.forEach((it, i) => { const ln = E.qzLens(it.kind, k[it.kind]++, 1); const r = reads[i]; if (!r || r.item !== it.id || r.lens !== ln || r.ver !== E.qzVer(it) || r.v !== ((i * 7 + 3) % 11)) lensOk = false; }); }
    ok(lensOk, 'each reading carries its item, the engine\'s lens and version, and the number tapped');
    const prof = JSON.parse(JSON.stringify(E.saveProfile(E.blankProfile('q3'))));
    prof.intake.reads = end.st.reads; prof.intake.rounds = [new Date().toISOString(), null, null];
    const vr = E.validateProfile(prof); ok(vr.ok, 'the readings pass the boundary of slice A0: ' + JSON.stringify(vr.errs));
    ok(end.store && !/[A-Za-z]{12,}/.test(end.store.replace(/"(?:item|ver|lens|round|v|at|via|sup|mute|tap|reads)"/g, '').replace(/[0-9a-f]{8}/g, '').replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, '')), 'the session on this device holds numbers and ids, no words');
    ok(p.net.length === 0 && p.errs.length === 0, 'no request left the page and no page error: ' + JSON.stringify(p.net.concat(p.errs)));
    await p.ctx.close(); }

  console.log('\n--- back, pause, resume, mute ---');
  { const p = await open('?quiz=3');
    await walkV3(p, { stopAfter: 4, values: i => 5 });
    let n = await p.evaluate(() => ({ at: window.QZ3.state.at, trail: document.querySelectorAll('#qz3-trail .qz3-tr').length }));
    ok(n.at === 4 && n.trail === 4, 'four answered, four in the trail: ' + JSON.stringify(n));
    await p.click('#qz3-trail .qz3-tr[data-i="1"]');
    const back = await p.evaluate(() => window.QZ3.state.at);
    ok(back === 1, 'a trail tap goes back to that item');
    await p.click('#qz3-stops .qz3-stop[data-v="9"]'); await p.waitForTimeout(400);
    const rd = await p.evaluate(() => window.QZ3.state.reads.filter(r => r.item === 'L02'));
    ok(rd.length === 2 && rd[0].sup === true && rd[0].v === 5 && rd[1].sup === false && rd[1].v === 9, 'a changed answer retires the old reading and adds the new: ' + JSON.stringify(rd.map(r => [r.v, r.sup])));
    await p.click('#qz3-stop');
    const pz = await p.evaluate(() => ({ line: document.getElementById('qz3-pauseline').textContent, shown: !document.getElementById('qz3-pause').hidden, kept: window.QZ3.state.v.filter(x => typeof x === 'number').length }));
    ok(pz.shown && pz.line === E.QZ_FIXED.PAUSE && pz.kept >= 4, 'Pause says so and keeps every answer: ' + JSON.stringify(pz));
    await p.click('#qz3-resume');
    const rs = await p.evaluate(() => window.QZ3.state.at);
    ok(rs === 4, 'resume opens on the first unanswered item: ' + rs);
    await p.click('#qz3-mute'); const m = await p.getAttribute('#qz3-mute', 'aria-pressed');
    ok(m === 'true', 'mute toggles');
    await p.reload({ waitUntil: 'load' });
    const rl = await p.evaluate(() => ({ line: document.getElementById('qz3-openline').textContent, mute: window.QZ3.state.mute }));
    ok(rl.line === E.QZ_FIXED.OPEN_BACK && rl.mute === true, 'a reload picks up where it left off, and mute is kept: ' + JSON.stringify(rl));
    ok(p.errs.length === 0, 'no page error: ' + p.errs.join(' | '));
    await p.ctx.close(); }

  await browser.close();
  console.log('\n===== ' + P + ' passed, ' + F + ' failed =====');
  process.exit(F ? 1 : 0);
})().catch(e => { console.log('  FAIL  ' + (e && e.stack || e)); process.exit(1); });
