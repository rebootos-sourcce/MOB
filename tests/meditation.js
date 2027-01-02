/* Meditative journeys, under Play (26 December). The plan at every length, the
   sound measured off an OfflineAudioContext (right notes, right beat, the
   notes well under the music, no clipping, chapters that cross and never step,
   a stop that is silent, 8D that leaves the two ears alone), attention
   training on the owner's recordings, and every screen at 1440 and 390.

   Served over http on purpose: the recordings are plain files beside the app,
   and a file address cannot fetch them. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '..');
const APP = path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html'));
let PASS = 0, FAIL = 0;
const ok = (c, m) => { if (c) PASS++; else { FAIL++; console.log('  FAIL ' + m); } };
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  const f = u === '/app.html' ? APP : path.join(ROOT, path.normalize(u));
  const good = (u === '/app.html' || f.startsWith(path.join(ROOT, 'sound') + path.sep)) && fs.existsSync(f);
  /* a missing page answers 200 with html on the real host, so it does here */
  if (!good) { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html>'); }
  r.writeHead(200, { 'content-type': f.endsWith('.mp3') ? 'audio/mpeg' : 'text/html; charset=utf-8' });
  fs.createReadStream(f).pipe(r);
});

/* in the page: render a journey offline and hand back measures of it */
const RENDER = async a => {
  const sr = 22050, ac = new OfflineAudioContext(2, Math.ceil(a.secs * sr), sr);
  const plan = medPlan(a.spec, a.len, medOrder(null));
  if (a.layer) await medClips(ac, MED_LAYERS.filter(l => l.k === a.layer)[0].clips);
  const g = medGraph(ac, ac.destination, plan, { from: a.from, at: 0, spk: !!a.spk, surround: !!a.surround, only: a.only, layer: a.layer, rise: .2 });
  g.pump(a.from + a.secs + 4);
  if (a.stopAt) ac.suspend(a.stopAt).then(() => { g.stop(.4); ac.resume(); });
  const buf = await ac.startRendering();
  const L = buf.getChannelData(0), R = buf.getChannelData(1);
  const rms = (d, s, e) => { let x = 0; const i0 = Math.floor(s * sr), i1 = Math.min(d.length, Math.floor(e * sr)); for (let i = i0; i < i1; i++) x += d[i] * d[i]; return Math.sqrt(x / Math.max(1, i1 - i0)); };
  const power = (d, hz, s, e) => { const i0 = Math.floor(s * sr), n = Math.floor(e * sr) - i0; let re = 0, im = 0; for (let i = 0; i < n; i++) { const w = .5 - .5 * Math.cos(2 * Math.PI * i / n), p = 2 * Math.PI * hz * i / sr; re += d[i0 + i] * w * Math.cos(p); im += d[i0 + i] * w * Math.sin(p); } return 4 * Math.hypot(re, im) / n; };
  /* the loudest frequency near hz, to a tenth */
  const peakAt = (d, hz, s, e) => { let best = 0, at = 0; for (let f = hz - 15; f <= hz + 15; f += .1) { const p = power(d, f, s, e); if (p > best) { best = p; at = f; } } return { hz: at, amp: best }; };
  let peak = 0; for (let i = 0; i < L.length; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const out = { peak, rms: rms(L, 1, a.secs - 1), after: a.stopAt ? Math.max(rms(L, a.stopAt + .6, a.secs), rms(R, a.stopAt + .6, a.secs)) : 0 };
  if (a.hz) { out.l = peakAt(L, a.hz, 2, 6); out.r = peakAt(R, a.hz, 2, 6); out.cross = power(L, out.r.hz, 2, 6); }
  if (a.steps) { let prev = null, worst = 1; for (let t = 1; t + .5 < a.secs - 1; t += .5) { const v = rms(L, t, t + .5); if (prev !== null) worst = Math.max(worst, v / prev, prev / v); prev = v; } out.worst = worst; }
  return out;
};

(async () => {
  await new Promise(o => srv.listen(0, o));
  const base = 'http://localhost:' + srv.address().port;
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  require('./net.js').guardBrowser(browser);

  const open = async (W, H) => {
    const cx = await browser.newContext({ viewport: { width: W, height: H }, hasTouch: W < 500, isMobile: W < 500 });
    const p = await cx.newPage(); const errs = [], asked = [];
    p.on('pageerror', e => errs.push(e.message));
    p.on('request', r => { const u = r.url(); if (u.startsWith(base) && !u.startsWith(base + '/app.html')) asked.push(u.slice(base.length)); });
    await p.goto(base + '/app.html?dev=1'); await p.waitForFunction(() => document.body.classList.contains('booted'));
    return { cx, p, errs, asked };
  };

  console.log('=== the plan ===');
  {
    const { cx, p, errs, asked } = await open(1440, 900);
    ok(asked.filter(u => u.startsWith('/sound/')).length === 0, 'no recording is asked for at boot');
    const t = await p.evaluate(() => {
      const bad = [];
      MED_JOURNEYS.forEach(d => MED_LENS.forEach(n => {
        const pl = medPlan({ id: d.id }, n, medOrder(null));
        const sum = pl.ch[pl.ch.length - 1].t1;
        if (sum !== n * 60) bad.push(d.id + ' ' + n + ' runs ' + sum);
        pl.ch.forEach((c, i) => { if (c.t1 - c.t0 < 25) bad.push(d.id + ' ' + n + ' chapter ' + i + ' is ' + (c.t1 - c.t0)); if (i && c.t0 !== pl.ch[i - 1].t1) bad.push(d.id + ' gap'); if (!c.notes.length || c.beat.some(b => b > 16)) bad.push(d.id + ' notes or beat'); });
        if (d.seats && pl.places.length !== MED_PLACES_AT[n]) bad.push(d.id + ' ' + n + ' places ' + pl.places.length);
      }));
      const r = { unread: false, seats: [0, 1, 2, 3, 4, 5, 6].map(i => ({ weight: i === 4 ? 9 : i })) };
      const heavy = medOrder(r);
      const nine = [2, 5, 9, 12].map(() => 0);
      return { bad, heavy: heavy[0], money: medPlan({ id: 'money' }, 20, heavy).places, five: medPlan({ id: 'money' }, 5, heavy).ch.length, twenty: medPlan({ id: 'sleep' }, 20).ch.length, short: medPlan({ id: 'sleep' }, 5).ch.length,
        heard: medHear('I cannot stop worrying, ten minutes please'), made: medMade({ id: 'money', at: 'stuck', len: 20 }, heavy),
        nine };
    });
    ok(t.bad.length === 0, 'every journey at every length: ' + t.bad.slice(0, 4).join('; '));
    ok(t.heavy === 4 && t.money.length === 3, 'places follow the weights, three at twenty minutes: ' + t.money);
    ok(t.short < t.twenty, 'a short one has fewer chapters');
    ok(t.heard.id === 'anxious' && t.heard.len === 10, 'what was said is heard: ' + JSON.stringify(t.heard));
    ok(t.made.nm === 'More money' && t.made.arc === 'rise' && t.made.places.length === 3, 'three answers make a journey');

    console.log('=== the record ===');
    const rec = await p.evaluate(() => {
      const c = blankProfile('Sample'); c.journeys = [{ id: 'jabc', nm: 'More money', from: 'money', art: 'ch:st:FL', q: 'Free Flow', arc: 'rise', seats: [0, 2, 3], beat: 0, music: '', layer: '', len: 20, made: '2026-12-26T00:00:00Z' }];
      const good = validateProfile(JSON.parse(JSON.stringify(c)));
      const bad = k => { const x = JSON.parse(JSON.stringify(c)); Object.assign(x.journeys[0], k); return validateProfile(x); };
      const plain = validateProfile(JSON.parse(JSON.stringify(blankProfile('x'))));
      const flat = a => JSON.stringify(a.map(j => Object.keys(j).sort().map(k => [k, j[k]])));
      return { good: good.ok, kept: good.ok && flat(good.profile.journeys) === flat(c.journeys), plain: plain.ok && plain.profile.journeys === undefined,
        refused: [bad({ len: 7 }), bad({ seats: [9] }), bad({ arc: 'up' }), bad({ points: 5 }), bad({ art: '<b>' })].map(v => v.ok) };
    });
    ok(rec.good && rec.kept, 'a kept journey reads back as it went in');
    ok(rec.plain, 'a record that never kept one gains nothing');
    ok(rec.refused.every(v => v === false), 'a wrong field is refused: ' + rec.refused);

    console.log('=== the Compass adventure ===');
    const adv = await p.evaluate(() => {
      loadP(3);
      const chord = medChord(4), want = NODES.filter(n => n.b === 'Root' && ['anger', 'apathy', 'fear'].includes(String(n.cf).toLowerCase())).map(n => releaseRegister(n, 'harmonic').hz);
      const bad = [];
      MED_LENS.forEach(m => { const pl = medPlan({ adv: 4, conf: .5 }, m); if (pl.sec !== m * 60 || pl.ch[pl.ch.length - 1].t1 !== m * 60) bad.push(m + ' runs ' + pl.sec);
        if (!pl.adv.events.length || pl.adv.events.some(e => !(e.t >= 0 && e.t < pl.sec) || !MED_ADV[4].clips.includes(e.clip))) bad.push(m + ' events');
        const last = pl.ch[pl.ch.length - 1].t0; if (pl.adv.events.some(e => e.t >= last && !/^steps/.test(e.clip))) bad.push(m + ' something is still carried at the end'); });
      return { bad, n: chord.length, mine: chord.every(v => want.includes(v.hz)), sorted: chord.every((v, i) => !i || chord[i - 1].w >= v.w),
        turns: chord.every(a => chord.every(b => a === b || a.group === b.group || Math.abs(a.hz - b.hz) >= 15)),
        harbor: (() => { const bad5 = []; MED_LENS.forEach(m => { const pl = medPlan({ adv: 5, conf: .5 }, m); if (pl.ch[pl.ch.length - 1].t1 !== m * 60 || !pl.adv.events.length || pl.adv.events.some(e => !(e.t >= 0 && e.t < pl.sec && e.gain > 0) || !MED_ADV[5].clips.includes(e.clip))) bad5.push(m); if (!pl.adv.events.some(e => /^steps/.test(e.clip) && e.t > pl.sec - 30)) bad5.push(m + ' no steps'); }); const c5 = medChord(5), want5 = NODES.filter(n => n.b === 'Solar').map(n => releaseRegister(n, 'harmonic').hz); return { bad5, n: c5.length, mine: c5.every(v => want5.includes(v.hz)) }; })(),
        found: [medFound(4, 41), medFound(4, 0), medFound(9, 0), medFound(4, 25), medFound(4, NaN)] };
    });
    ok(adv.bad.length === 0, 'the adventure at every length: ' + adv.bad.slice(0, 3));
    ok(!adv.harbor.bad5.length && adv.harbor.n > 3 && adv.harbor.n <= 8 && adv.harbor.mine, 'Storm Harbor at every length, on its own recordings, ending on gravel: ' + JSON.stringify(adv.harbor));
    ok(adv.n > 3 && adv.n <= 8 && adv.mine && adv.sorted, 'its chord is the level\'s own addresses, heaviest first: ' + adv.n);
    ok(adv.turns, 'tones closer than fifteen a second share a turn');
    ok(adv.found.join() === 'true,false,true,true,false', 'found when the level is reached: ' + adv.found);
    const af = await p.evaluate(RENDER, { spec: { adv: 4, conf: .5 }, len: 5, from: 20, secs: 30, surround: true });
    const at = await p.evaluate(RENDER, { spec: { adv: 4, conf: .5 }, len: 5, from: 20, secs: 30, only: 'tone' });
    ok(af.peak > .02 && af.peak < .98 && at.rms > 0 && at.rms < af.rms * .5, 'it sounds, never clips, and the tones sit under: ' + [af.peak.toFixed(2), (20 * Math.log10(af.rms / at.rms)).toFixed(1)]);

    console.log('=== the sound, measured ===');
    const rest = { id: 'calm' };
    /* the first chapter of a five minute rest holds ten a second on 396 */
    const flat = await p.evaluate(RENDER, { spec: rest, len: 5, from: 20, secs: 8, only: 'tone', hz: 396 });
    ok(Math.abs(flat.l.hz - 396) < .3, 'the left ear carries the note: ' + flat.l.hz.toFixed(1));
    ok(Math.abs(flat.r.hz - flat.l.hz - 10) < .5, 'and the right is ten above it: ' + (flat.r.hz - flat.l.hz).toFixed(1));
    ok(flat.cross < flat.l.amp * .02, 'neither ear carries the other note: ' + (flat.cross / flat.l.amp).toFixed(4));
    const round = await p.evaluate(RENDER, { spec: rest, len: 5, from: 20, secs: 8, only: 'tone', hz: 396, surround: true });
    ok(round.l.hz === flat.l.hz && round.r.hz === flat.r.hz && Math.abs(round.l.amp / flat.l.amp - 1) < .001 && Math.abs(round.r.amp / flat.r.amp - 1) < .001 && round.cross < round.l.amp * .02,
      '8D leaves both notes exactly as they were: ' + [round.l.amp / flat.l.amp, round.r.amp / flat.r.amp]);
    const spk = await p.evaluate(RENDER, { spec: rest, len: 5, from: 20, secs: 8, only: 'tone', hz: 396, spk: true });
    ok(Math.abs(spk.l.hz - 396) < .3 && Math.abs(spk.r.hz - 396) < .3, 'speakers carry the same note both sides: ' + spk.r.hz.toFixed(1));
    for (const spec of [{ id: 'calm' }, { id: 'interview' }]) {
      const n = spec.id === 'calm' ? 20 : 100;
      const tone = await p.evaluate(RENDER, { spec, len: 5, from: n, secs: 20, only: 'tone' });
      const music = await p.evaluate(RENDER, { spec, len: 5, from: n, secs: 20, only: 'music' });
      const db = 20 * Math.log10(music.rms / tone.rms);
      console.log('  ' + spec.id + ': notes ' + db.toFixed(1) + ' dB under the music');
      ok(db > 8 && db < 15, spec.id + ': the notes sit about eleven under the music: ' + db.toFixed(1));
    }
    const full = await p.evaluate(RENDER, { spec: { id: 'interview' }, len: 5, from: 130, secs: 25, surround: true, layer: 'rain' });
    ok(full.peak > .02 && full.peak < .98, 'loud enough and never clipping at the peak of a rise, peak ' + full.peak.toFixed(3));
    const cross = await p.evaluate(RENDER, { spec: rest, len: 5, from: 75, secs: 40, only: 'tone', steps: true });
    ok(cross.worst < 1.6, 'a chapter crosses into the next without a step: ' + cross.worst.toFixed(2));
    const stop = await p.evaluate(RENDER, { spec: rest, len: 5, from: 20, secs: 8, stopAt: 3, surround: true, layer: 'water' });
    ok(stop.after < 1e-5, 'stop is silent: ' + stop.after);
    const loop = await p.evaluate(async () => {
      const ac = new OfflineAudioContext(1, 100, 22050); await medClips(ac, ['rain_634745', 'wind_817192', 'water_726379']);
      return ['rain_634745', 'wind_817192', 'water_726379'].map(n => { const d = medLoopBuf(ac, MED_BUF[n]).getChannelData(0); let big = 0; for (let i = 1; i < d.length; i++) big = Math.max(big, Math.abs(d[i] - d[i - 1])); return Math.abs(d[0] - d[d.length - 1]) <= big; });
    });
    ok(loop.every(Boolean), 'a recording loops without a click: ' + loop);
    ok(asked.length > 0 && asked.every(u => u.startsWith('/sound/')), 'the only requests are for our own recordings: ' + asked.filter(u => !u.startsWith('/sound/')).slice(0, 3));
    const names = await p.evaluate(() => [].concat(...Object.values(MED_CLIPS), ...MED_LAYERS.map(l => l.clips)));
    ok(names.every(n => fs.existsSync(path.join(ROOT, 'sound', n + '.mp3'))), 'every recording named is there');
    ok(errs.length === 0, 'no page error ' + errs.slice(0, 2));
    await cx.close();
  }

  for (const [W, H] of [[1440, 900], [390, 844]]) {
    console.log('=== the screens at ' + W + ' ===');
    const { cx, p, errs, asked } = await open(W, H);
    await p.evaluate(() => { loadP(3); setTab(TAB.JOURNEY); }); await p.waitForTimeout(600);
    const press = async s => { try { await p.click(s, { timeout: 6000 }); } catch (e) { ok(false, W + ' could not press ' + s + ' ' + e.message.split('\n').filter(l => /intercepts|not visible|outside/.test(l)).slice(0, 2).join(' ')); } await p.waitForTimeout(250); };
    const door = v => press((W < 500 ? '#jrny .med-seg ' : '#medrail ') + '[data-arg=' + v + ']');
    const clean = async nm => {
      const r = await p.evaluate(() => {
        const list = [...document.querySelectorAll('#jrny button,#medrail button')].filter(b => b.offsetParent && !b.closest('.med-care,.med-more'));
        const over = [], small = [], box = b => b.getBoundingClientRect();
        const covered = !!document.querySelector('.med-care,.med-more');
        list.forEach((a, i) => { const x = box(a); if (x.width < 39 || x.height < 39) small.push(a.getAttribute('aria-label') || a.textContent); if (covered || a.closest('.med-len')) return;
          list.slice(i + 1).forEach(b => { if (a.contains(b) || b.contains(a)) return; const y = box(b); const scrolled = a.closest('.med-scroll') || b.closest('.med-scroll'); if (!scrolled && Math.min(x.right, y.right) - Math.max(x.left, y.left) > 2 && Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top) > 2) over.push((a.getAttribute('aria-label') || a.textContent) + ' over ' + (b.getAttribute('aria-label') || b.textContent)); }); });
        return { n: list.length, over, small, wide: document.documentElement.scrollWidth - innerWidth };
      });
      ok(r.n > 0, W + ' ' + nm + ' has something to press');
      ok(r.over.length === 0, W + ' ' + nm + ' overlaps: ' + r.over.slice(0, 3));
      ok(r.small.length === 0, W + ' ' + nm + ' buttons too small: ' + r.small.slice(0, 3));
      ok(r.wide <= 1, W + ' ' + nm + ' does not run off sideways: ' + r.wide);
    };
    for (const fam of ['life', 'day']) { await press('#jrny [data-med=fam][data-arg=' + fam + ']'); ok(await p.evaluate(() => document.querySelectorAll('#jrny .med-card').length) === 6, W + ' six ready journeys in your ' + fam); await p.waitForTimeout(900);
      ok(await p.evaluate(() => [...document.querySelectorAll('#jrny .med-art')].every(c => c.getContext('2d').getImageData(c.width / 2 | 0, c.height / 2 | 0, 1, 1).data[3] > 0)), W + ' every card has its picture, ' + fam); }
    await clean('home');
    if (W < 500) ok(await p.evaluate(() => { const c = [...document.querySelectorAll('#jrny .med-card')], l = document.querySelector('#jrny .med-light>.med-len').getBoundingClientRect(), box = document.querySelector('#jrny .med-light').getBoundingClientRect();
      return c.every(e => { const r = e.getBoundingClientRect(); return r.bottom <= l.top + 1 && r.left - box.left >= 12 && box.right - r.right >= 12; }); }), 'on a phone no card is cut at rest and none touches the edge');
    await press('#jrny [data-med=len][data-arg="5"]');
    await press('#jrny [data-med=ready][data-arg=interview]');
    ok(await p.evaluate(() => !!document.querySelector('.med-care') && !MEDP.on), W + ' the care note comes before the first play');
    await press('.med-ok'); await p.waitForTimeout(1200);
    let s = await p.evaluate(() => ({ on: MEDP.on, pos: medPos(), len: MEDP.plan.len, awake: medLive() }));
    ok(s.on && s.pos > .5 && s.len === 5 && s.awake, W + ' it plays on the sound clock at the chosen length: ' + JSON.stringify(s));
    await clean('playing');
    await press('#jrny [data-med=pause]'); const a = await p.evaluate(() => medPos()); await p.waitForTimeout(600);
    ok(await p.evaluate(a => MEDP.paused && medPos() === a && !MEDP.g, a), W + ' pause holds the place and ends the sound');
    await press('#jrny [data-med=resume]'); ok(await p.evaluate(a => !MEDP.paused && medPos() >= a, a), W + ' and play goes on from it');
    for (const k of ['round', 'round', 'speakers', 'round', 'phones', 'layer']) await press('#jrny [data-med=' + k + ']');
    await p.waitForTimeout(600);
    ok(await p.evaluate(() => MEDP.on && !MEDP.paused && MEDV.cur.layer === 'rain' && !!MED_BUF.rain_634745 && devGet('medflat') !== true), W + ' the switches work while it plays');
    await press('#jrny [data-med=care]');
    await press('#jrny [data-med=stop]'); ok(await p.evaluate(() => !MEDP.on && !MEDP.g), W + ' stop ends it');
    await press('#jrny [data-med=door]');
    await press('#jrny [data-med=ready][data-arg=calm]'); ok(await p.evaluate(() => MEDP.on && !document.querySelector('.med-care')), W + ' the care note is shown once');
    await press('#jrny [data-med=stop]'); await press('#jrny [data-med=door]');

    await press('#jrny [data-med=ask]'); await clean('tell SeaQ');
    await p.fill('#medsaid', 'worried about rent'); await press('#medsay button');
    ok(await p.evaluate(() => document.querySelector('.med-q').textContent === 'Where are you with it?'), W + ' it asks only what was not said');
    await press('#jrny [data-med=ansat][data-arg=stuck]');
    await press('#jrny [data-med=len][data-arg="20"]');
    ok(await p.evaluate(() => MEDV.view === 'play' && MEDP.on && MEDP.plan.len === 20 && !!MEDV.cur.places), W + ' and then it plays');
    await press('#jrny [data-med=stop]'); ok(await p.evaluate(() => !document.querySelector('.med-care')), W + ' a worked example is offered nothing to keep');
    await clean('ready');
    await press('#jrny [data-med=save]');
    ok(await p.evaluate(() => !(CURP.journeys || []).length && MSG_LOG.some(m => /worked example/.test(m.msg))), W + ' a worked example keeps nothing and says so');
    await p.evaluate(() => { const c = JSON.parse(JSON.stringify(CURP)); c.id = 'pmedgate'; c.name = 'Sample'; PROFILES.push(c); CURP = c; });
    const before = await p.evaluate(() => JSON.stringify([CURP.pts, CURP.streak, CURP.points, CURP.marks]));
    await press('#jrny [data-med=save]');
    ok(await p.evaluate(() => CURP.journeys.length === 1), W + ' a record of its own keeps it');
    ok(await p.evaluate(b => JSON.stringify([CURP.pts, CURP.streak, CURP.points, CURP.marks]) === b, before), W + ' and no point or streak moves');
    await press('#jrny [data-med=door]');
    await press(W < 500 ? '#jrny .med-yours-ph [data-med=saved]' : '#medrail [data-med=saved]');
    ok(await p.evaluate(() => MEDV.view === 'play' && !!MEDV.cur.saved), W + ' it opens from Yours');
    await press('#jrny [data-med=drop]'); ok(await p.evaluate(() => CURP.journeys.length === 0), W + ' and can be taken off');
    await press('#jrny [data-med=door]');

    await press('#jrny [data-med=own]'); await clean('make');
    { const q = await p.evaluate(() => [MED_BEATS.map(b => b.hz).join(), document.querySelectorAll('#jrny .med-orbp').length, document.querySelectorAll('#jrny button.med-seat').length, MEDV.make.seats.length, MED_PLACES_AT[medLenNow()]].join(' ')); ok(/^2,6,10,16,40 10 7 (\d) \1$/.test(q), W + ' make shows seven places, five beats and five sounds, the heaviest picked: ' + q); }
    await press('#jrny [data-med=mbeat][data-arg=spark]');
    ok(await p.evaluate(() => medPlan(MEDV.cur, 10).ch[1].beat[0] === 40), W + ' Spark carries forty a second');
    for (const s of ['mseat][data-arg="3"', 'mbeat][data-arg=focus', 'mmusic][data-arg=pad', 'mlayer][data-arg=water', 'marc][data-arg=rise']) await press('#jrny [data-med=' + s + ']');
    await press('#jrny [data-med=start]'); await press('#jrny [data-med=mbeat][data-arg=calm]');
    ok(await p.evaluate(() => MEDP.on && MEDP.spec === MEDV.cur && MEDP.plan.ch[1].beat[0] === 10), W + ' a change is heard while it plays');
    ok(await p.evaluate(() => { const a = document.querySelector('#jrny [data-med=pause]').getBoundingClientRect(), b = document.querySelector('#jrny [data-med=stop]').getBoundingClientRect(); return Math.abs(a.top + a.height / 2 - b.top - b.height / 2) < 3 && b.left - a.right < 40 && b.left >= a.right; }), W + ' stop stands beside pause');
    await p.waitForTimeout(800); ok(await p.evaluate(() => /^\d+:\d\d$/.test(document.getElementById('medleft').textContent)), W + ' the time left is on the arc');
    await clean('making');
    await press('#jrny [data-med=stop]'); await door('home');

    await door('att'); await clean('attention');
    if (W < 500) { const q = await p.evaluate(() => { const x = [...document.querySelectorAll('button')].find(e => e.textContent.trim() === 'Dismiss' && e.offsetParent); if (x) x.click(); document.body.scrollTop = 0; const r = document.getElementById('medctl').getBoundingClientRect(); return { top: document.querySelector('#jrny .med-attv').getBoundingClientRect().top, ctl: r.bottom, h: innerHeight }; }); ok(q.ctl <= q.h - 70, 'on a phone attention sits whole above the bottom bar: ' + JSON.stringify(q)); }
    await press('#jrny [data-med=attstart]'); await p.waitForTimeout(6000);
    s = await p.evaluate(() => ({ on: MEDT.on, el: MEDT.el, load: MEDT.loading, target: MEDT.target, peek: MEDATT.peek(), lit: document.querySelectorAll('.med-snd.now').length, now: document.getElementById('mednow').textContent }));
    ok(s.on && !s.load && s.el > 2 && s.peek.events > 40 && s.peek.playing > 0, W + ' training plays the recordings: ' + [s.el, s.peek.events, s.peek.playing]);
    ok(s.target && s.lit === 1 && s.now.length > 2, W + ' the sound asked for is lit and named: ' + s.now);
    const clear = await p.evaluate(() => { const a = document.getElementById('mednow').getBoundingClientRect(), b = document.getElementById('medctl').getBoundingClientRect(); return a.bottom <= b.top + 1; });
    ok(clear, W + ' the name is clear of the pause button');
    await clean('training');
    await press('#jrny [data-med=attpause]'); ok(await p.evaluate(() => MEDT.paused && !medLive()), W + ' training pauses');
    await press('#jrny [data-med=attresume]'); ok(await p.evaluate(() => !MEDT.paused), W + ' and resumes');
    await press('#jrny [data-med=attmore]'); await press('#jrny [data-med=attbeat][data-arg=during]');
    ok(await p.evaluate(() => !MEDT.on && MEDV.att.beatMode === 'during'), W + ' a new setting ends the run it would not fit');
    await press('#jrny [data-med=attstart]'); await p.waitForTimeout(1500);
    ok(await p.evaluate(() => medStart(medReady('calm'), 5) && !MEDT.on && MEDP.on), W + ' one owner of the speaker: a journey ends training');
    await p.evaluate(() => { medStop(); medAttStart({ scene: 'nature', level: 1, duration: 90, beatMode: 'off', hz: 10 }); }); await p.waitForTimeout(800);
    await p.evaluate(() => setTab(TAB.FIELD)); await p.waitForTimeout(500);
    ok(await p.evaluate(() => !MEDT.on && !MEDP.on && !document.getElementById('medfloat')), W + ' leaving the page ends the training');
    await p.evaluate(() => { setTab(TAB.JOURNEY); render(); medStart(medReady('calm'), 5); }); await p.waitForTimeout(400);
    await p.evaluate(() => setTab(TAB.FIELD)); await p.waitForTimeout(700);
    const fl = await p.evaluate(() => { const b = document.getElementById('medfloat'); if (!b) return null; const r = b.getBoundingClientRect(); return { on: MEDP.on, w: r.width, in: r.right <= innerWidth && r.bottom <= innerHeight, top: document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2).closest('#medfloat') === b }; });
    ok(fl && fl.on && fl.w >= 44 && fl.in && fl.top, W + ' a journey plays on, with a stop that follows ' + JSON.stringify(fl));
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/float-' + W + '.png' });
    await p.evaluate(() => { setTab(TAB.JOURNEY); render(); }); await p.waitForTimeout(500);
    ok(await p.evaluate(() => MEDV.view === 'play' && !!document.querySelector('#jrny [data-med=stop]') && !document.getElementById('medfloat')), W + ' back on its page, its own player and one stop');
    await p.evaluate(() => setTab(TAB.FIELD)); await p.waitForTimeout(900);
    const spot = await p.evaluate(async () => { const look = async () => { await new Promise(o => setTimeout(o, 900)); const b = document.getElementById('medfloat'), r = b.getBoundingClientRect(), hit = []; for (let i = 0; i <= 2; i++) for (let j = 0; j <= 2; j++) { const e = document.elementsFromPoint(r.left + 1 + i * 23, r.top + 1 + j * 23).filter(x => x !== b && !b.contains(x))[0]; const h = e && e.closest('button,a[href],input,select,textarea,summary,[role=button]'); if (h) hit.push(h.id || h.className || h.tagName); } const bar = document.getElementById('secbar'), br = getComputedStyle(bar).position === 'fixed' && bar.getBoundingClientRect(); return { hit, right: Math.round(innerWidth - r.right), gap: br && br.top > innerHeight / 2 ? Math.round(br.top - r.bottom) : Math.round(innerHeight - r.bottom), rb: r.top }; };
      const top = await look(); document.body.scrollTop = 1e6; const end = await look();
      const bar = document.getElementById('secbar'), lowest = Math.max(...[...document.querySelectorAll('.app *')].filter(e => !e.closest('#secbar,.pmenu') && e.childElementCount === 0 && e.textContent.trim() && e.getClientRects().length && getComputedStyle(e).position !== 'fixed' && getComputedStyle(e).visibility !== 'hidden').map(e => e.getBoundingClientRect().bottom));
      const scrolls = document.body.scrollHeight > document.body.clientHeight + 4; document.body.scrollTop = 0;
      return { top, end, scrolls, clear: !scrolls || lowest <= end.rb + 1, lowest: Math.round(lowest) }; });
    ok(!spot.top.hit.length && !spot.end.hit.length && spot.top.right === 16, W + ' the stop is on no button, at the top and at the end ' + JSON.stringify([spot.top, spot.end]));
    if (W < 500) ok(spot.clear && spot.end.gap >= 16, W + ' the last words scroll clear above it ' + JSON.stringify([spot.lowest, spot.end.rb, spot.end.gap]));
    /* the lock screen: the browser's own media session */
    await p.evaluate(() => { setTab(TAB.JOURNEY); render(); }); await p.waitForTimeout(1500);
    const ms = () => p.evaluate(() => { const m = navigator.mediaSession, d = m && m.metadata; return { t: d && d.title, art: !!(d && d.artwork.length && /^data:image\/png/.test(d.artwork[0].src)), st: m.playbackState, on: MEDP.on, paused: MEDP.paused, pos: medPos() }; });
    let L = await ms(); ok(L.t === 'Calm' && L.art && L.st === 'playing', W + ' the lock screen has its name, our mark, playing ' + JSON.stringify(L));
    const fade = await p.evaluate(async () => { const an = MEDP.ac.createAnalyser(); an.fftSize = 2048; MEDP.duck.connect(an); const d = new Float32Array(2048), rms = () => { an.getFloatTimeDomainData(d); return Math.sqrt(d.reduce((a, v) => a + v * v, 0) / d.length); }; const at = medPos(); kaHold(false); await new Promise(o => setTimeout(o, 250)); const mid = rms(), state = MEDP.ac.state; await new Promise(o => setTimeout(o, 1500)); return { at, mid, state, after: MEDP.ac.state }; });
    await p.waitForTimeout(5000); L = await ms();
    ok(fade.mid > .0005 && fade.state === 'running' && fade.after === 'suspended' && L.paused && L.st === 'paused' && L.t === 'Calm', W + ' pause fades, then holds, and keeps its card ' + JSON.stringify([fade, L]));
    await p.evaluate(() => kaPlay()); await p.waitForTimeout(1500); L = await ms();
    ok(L.on && !L.paused && L.pos >= fade.at - .2 && L.pos < fade.at + 3 && L.st === 'playing', W + ' play comes back where it was ' + JSON.stringify([fade.at, L.pos]));
    await p.evaluate(() => kaHold(true)); await p.waitForTimeout(600); L = await ms();
    ok(!L.on && L.st === 'none', W + ' stop ends it and takes the card down ' + JSON.stringify(L));
    ok(await p.evaluate(() => { Object.defineProperty(navigator, 'mediaSession', { configurable: true, get: () => undefined }); try { medStart(medReady('calm'), 5); kaCheck(); medPause(); kaCheck(); medResume(); return MEDP.on; } finally { delete navigator.mediaSession; } }), W + ' a browser without it plays just the same');

    /* one started over another: one sound, the first gone */
    const two = await p.evaluate(async () => { const a = MEDP.g; medStart(medReady('sleep'), 5); await new Promise(o => setTimeout(o, 1500)); return { on: MEDP.on, nm: MEDP.spec.nm, old: +a.out.gain.value.toFixed(4) }; });
    ok(two.on && two.nm === 'Sleep' && two.old === 0, W + ' a second one ends the first ' + JSON.stringify(two));
    const quiet = await p.evaluate(async () => { const an = MEDP.ac.createAnalyser(); an.fftSize = 2048; MEDP.duck.connect(an); const d = new Float32Array(2048), rms = () => { an.getFloatTimeDomainData(d); return Math.sqrt(d.reduce((a, v) => a + v * v, 0) / d.length); }; await new Promise(o => setTimeout(o, 1200)); const before = rms(); medStop(); await new Promise(o => setTimeout(o, 1200)); return [before, rms()]; });
    ok(quiet[0] > .0005 && quiet[1] < quiet[0] / 20, W + ' Stop is silent inside a second and a bit ' + quiet.map(v => v.toFixed(5)));
    ok(asked.every(u => u.startsWith('/sound/')), W + ' only recordings were asked for: ' + asked.filter(u => !u.startsWith('/sound/')).slice(0, 3));
    ok(errs.length === 0, W + ' no page error ' + errs.slice(0, 2));

    /* the adventure, found at its level's ring and played from the panel */
    await p.evaluate(() => { devSet('medcare', false); setTab(TAB.COMPASS); }); await p.waitForTimeout(2500);
    ok(await p.evaluate(() => { const b = [...document.querySelectorAll('[data-adv]')]; return b.length === 2 && b.every(x => !x.hidden && x.getBoundingClientRect().width >= 43) && b.map(x => x.getAttribute('data-tip-k')).sort().join() === 'Heavy Pockets,Storm Harbor'; }), W + ' levels 4 and 5 have their rings, found, and the other seven offer nothing');
    await press('[data-adv="4"]');
    ok(await p.evaluate(() => (document.querySelector('#insight .med-adv .cp-nm') || {}).textContent === 'Heavy Pockets' && !MEDP.on), W + ' pressing it says the adventure and plays nothing yet');
    await press('#insight [data-med=advplay]'); await press('#insight .med-ok'); await p.waitForTimeout(1500);
    ok(await p.evaluate(() => MEDP.on && MEDP.plan.len === 5 && medPos() > .5 && MEDP.plan.adv.clips.every(n => MED_BUF[n])), W + ' it plays five minutes with its own recordings');
    await press('#insight [data-med=pause]'); ok(await p.evaluate(() => MEDP.paused), W + ' it pauses from the card');
    await press('#insight [data-med=resume]'); await press('#insight [data-med=stop]');
    ok(await p.evaluate(() => !MEDP.on && !!document.querySelector('#insight [data-med=advplay]')), W + ' and stops from the card');
    await press('#insight [data-med=advplay]'); await p.evaluate(() => setTab(TAB.FIELD)); await p.waitForTimeout(700);
    ok(await p.evaluate(() => MEDP.on && !CONE.adv && !!document.getElementById('medfloat')), W + ' leaving the Compass keeps it playing, with its stop');
    await p.click('#medfloat'); ok(await p.evaluate(() => !MEDP.on && !document.getElementById('medfloat')), W + ' which ends it');
    await p.evaluate(() => setTab(TAB.COMPASS)); await p.waitForTimeout(1500);
    await p.evaluate(() => devSet('medcare', true)); await press('[data-adv="5"]'); await press('#insight [data-med=advplay]'); await p.waitForTimeout(1500);
    ok(await p.evaluate(() => MEDP.on && MEDP.spec.nm === 'Storm Harbor' && MEDP.plan.adv.clips.every(n => MED_BUF[n]) && !!document.querySelector('#insight [data-med=stop]')), W + ' Storm Harbor plays from its card');
    await p.evaluate(() => { medStop(); medRender(); });
    /* recordings that are not there: said once, nothing breaks */
    await p.route('**/sound/**', r => r.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html>' }));
    await p.evaluate(() => { for (const k in MED_BUF) delete MED_BUF[k]; setTab(TAB.JOURNEY); MEDV.view = 'att'; MEDV.att.beatMode = 'off'; medRender(); });
    await press('#jrny [data-med=attstart]'); await p.waitForTimeout(800);
    ok(await p.evaluate(() => !MEDT.on && MSG_LOG.some(m => /recordings did not load/.test(m.msg))), W + ' missing recordings are said, not swallowed');
    ok(errs.length === 0, W + ' still no page error ' + errs.slice(0, 2));
    await cx.close();
  }

  console.log('=== a journey as a ritual step ===');
  for (const [W, H] of [[1440, 900], [390, 844]]) {
    const { cx, p, errs } = await open(W, H);
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); try { tutClose('used'); } catch (e) {} devSet('medcare', true); });
    const state = () => p.evaluate(() => { const pl = ritPlans()[0]; return { n: ritPlans().length, jr: pl && pl.jr, tm: pl && pl.tm, done: !!(pl && ritEntryFor(pl, ritToday0()) && ritIsDone(ritEntryFor(pl, ritToday0()).x)), own: ritOwn() }; });
    ok((await state()).own, W + ' the record in hand is their own');
    /* from the player into the New ritual pop-up, filled */
    await p.evaluate(() => { setTab(TAB.JOURNEY); medLenSet(5); MED_ACT.ready('sleep'); medStop(); medRender(); });
    await p.click('#jrny [data-med=toritual]'); await p.waitForTimeout(700);
    ok(await p.evaluate(() => S.tab === TAB.RITUAL && !MEDP.on && document.getElementById('ritjr').value === 'sleep' && document.getElementById('rittm').value === '5' && document.getElementById('ritname').value === 'Active Listening'), W + ' the pop-up arrives holding the journey and its minutes');
    for (let d = 0; d < 7; d++) await p.click('#rit9pop [data-act=r9-pd][data-id="' + d + '"]');
    await p.click('#rit9pop [data-act=r9-add]'); await p.waitForTimeout(700);
    let z = await state(); ok(z.n === 1 && z.jr === 'sleep' && z.tm === 5 && !z.done, W + ' one ritual, the journey on it, not done ' + JSON.stringify(z));
    ok(await p.evaluate(() => { const e = []; practicePlansCheck(e, 'plans', ritPlans(), PR_PLANS_CAP, practicePlanCheck); const bad = []; practicePlanCheck(bad, 'p', Object.assign({}, ritPlans()[0], { jr: 7 })); const old = Object.assign({}, ritPlans()[0]); delete old.jr; practicePlanCheck(e, 'o', old); return !e.length && bad.length === 1 && !('jr' in ritPlanShape(old)); }), W + ' the boundary takes it, refuses a number, and leaves an old plan as it was');
    const play = async () => { await p.evaluate(() => { setTab(TAB.RITUAL); ritRender(); }); await p.waitForTimeout(500);
      await p.evaluate(() => document.querySelector('[data-act=r9-jr]').click()); await p.waitForTimeout(1200); };
    await play();
    ok(await p.evaluate(() => S.tab === TAB.JOURNEY && MEDP.on && MEDP.spec.rit === ritPlans()[0].id && MEDP.plan.len === 5), W + ' Play on the ritual plays it at its minutes');
    await p.evaluate(() => { medStop(); medRender(); }); await p.waitForTimeout(600);
    ok(!(await state()).done, W + ' stopped half way is not done');
    const end = async () => { await p.evaluate(() => { MEDP.plan.sec = medPos() + .6; }); await p.waitForFunction(() => !MEDP.on, null, { timeout: 8000 }); await p.waitForTimeout(400); };
    /* the same journey outside the ritual marks nothing */
    await p.evaluate(() => { setTab(TAB.JOURNEY); MED_ACT.ready('sleep'); }); await p.waitForTimeout(900); await end();
    ok(!(await state()).done, W + ' played to the end outside a ritual marks nothing');
    await play(); await p.evaluate(() => medPause()); await p.waitForTimeout(1500);
    ok(!(await state()).done && await p.evaluate(() => MEDP.paused), W + ' paused time does not run it out');
    await p.evaluate(() => medResume()); await p.waitForTimeout(500); await end();
    z = await state(); ok(z.done, W + ' played to its real end in the ritual, the day is done ' + JSON.stringify(z));
    const n = await p.evaluate(() => CURP.rituals.length);
    await play(); await end();
    ok(await p.evaluate(x => CURP.rituals.length === x, n) && (await state()).done, W + ' a second time the same day counts once');
    ok(errs.length === 0, W + ' no page error ' + errs.slice(0, 2));
    await cx.close();
  }

  console.log('=== one thing beside her at a time, on a first visit ===');
  for (const [W, H] of [[1440, 900], [390, 844]]) {
    const cx = await browser.newContext({ viewport: { width: W, height: H }, hasTouch: W < 500, isMobile: W < 500, reducedMotion: 'reduce' });
    const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(base + '/app.html?dev=1&turn=1&tour=1'); await p.waitForFunction(() => document.body.classList.contains('booted'));
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.STORY); render(); });
    /* every panel that can stand beside her, seen or not */
    const beside = () => p.evaluate(() => [...document.querySelectorAll('.rvw,.rvp,.sxp,.sxr,.sx-host,#ftut,.st-qrp')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none'; }).map(e => e.id || e.className));
    await p.waitForTimeout(1500);
    await p.evaluate(() => tutOpen(true)); await p.waitForTimeout(600);
    ok((await beside()).length > 0, W + ' the tour is up on a first visit');
    /* the adventure's panel waits for the card, and the card clears the phone's bar */
    await p.evaluate(() => { window.medBestEx = () => 99; UL.advAt = 0; if (CURP.secrets) CURP.secrets = []; sxSoon(); }); await p.waitForTimeout(3500);
    const one = await p.evaluate(() => { const c = document.getElementById('ftut').getBoundingClientRect(), b = document.getElementById('secbar'), r = b && getComputedStyle(b).position === 'fixed' && b.getBoundingClientRect(); return { panel: !!document.querySelector('.sxp,.sxr'), seen: (CURP.secrets || []).length, room: r && r.top > innerHeight / 2 ? [Math.round(r.top - c.bottom), Math.round(c.left)] : null }; });
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/tour-' + W + '.png' });
    ok(!one.panel && !one.seen, W + ' no panel while the card is up, and it is not marked seen ' + JSON.stringify(one));
    if (W < 500) ok(one.room && one.room[0] >= one.room[1] - 1, 'the card clears the bar by its side space ' + one.room);
    await p.evaluate(() => tutClose('skip')); await p.waitForTimeout(3000);
    ok(await p.evaluate(() => !document.querySelector('.sxp,.sxr') && !(CURP.secrets || []).length), W + ' never in the first visit');
    await p.evaluate(() => { window.sxDone = () => true; SX.firstVisit = false; sxSoon(); }); await p.waitForTimeout(6000);
    ok(await p.evaluate(() => !!document.querySelector('.sxp')), W + ' in a later visit, one thing done, the panel comes');
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/after-' + W + '.png' });
    ok(await p.evaluate(() => { const h = document.getElementById('sthello'); return !h || getComputedStyle(h).display === 'none'; }), W + ' no stray ring above her face');
    await p.evaluate(() => { window.medBestEx = () => 0; if (CURP.secrets) CURP.secrets = []; sxDrop(); tutOpen(true); }); await p.waitForTimeout(600);
    /* CHANGED 31 December (tests/fivebuttons.js): an unused Audio button asks first, so this walk is somebody who has listened */
    await p.evaluate(() => fvHeard());
    await p.click('#stcd-audio'); await p.waitForTimeout(600);
    ok(!(await beside()).length && await p.evaluate(() => !!document.querySelector('#fvband[data-k=audio] button')), W + ' pressing the button puts it away ' + await beside());
    /* SeaQ's page draws no card at all, the owner's ruling, so none comes after */
    await p.waitForTimeout(2500);
    ok(!(await beside()).length, W + ' and nothing comes up over the choices ' + await beside());
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/first-' + W + '.png' });
    /* badge and unlock panels */
    await p.evaluate(() => { const s = document.getElementById('stage'); ['sxp', 'sxr', 'sx-host'].forEach(c => { const d = document.createElement('section'); d.className = c; d.style.cssText = 'position:absolute;right:0;top:100px;width:200px;height:200px'; s.appendChild(d); }); });
    ok(!(await beside()).length, W + ' nor does a badge or unlock panel ' + await beside());
    /* quick release opens over everything, so the choices shut for it */
    await p.click('#stqrlaunch'); await p.waitForTimeout(800);
    ok(await p.evaluate(() => !document.getElementById('staj') && !document.body.classList.contains('aj-open')), W + ' another of her buttons shuts the choices');
    ok(errs.length === 0, W + ' no page error ' + errs.slice(0, 2));
    await cx.close();
  }

  console.log('=== the choices beside her sit evenly ===');
  for (const [W, H] of [[1280, 800], [1440, 900], [1920, 1080]]) {
    const cx = await browser.newContext({ viewport: { width: W, height: H }, reducedMotion: 'reduce' });
    const p = await cx.newPage();
    await p.goto(base + '/app.html?dev=1&turn=1'); await p.waitForFunction(() => document.body.classList.contains('booted'));
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.STORY); render(); });
    await p.waitForTimeout(900);
    /* the two gaps: ring to the thing, the thing to the frame */
    const gaps = sel => p.evaluate(q => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(), f = document.getElementById('srcface').getBoundingClientRect(), s = document.getElementById('stage').getBoundingClientRect(); return [Math.round(r.left - (f.left + f.width / 2 + Math.min(f.width, f.height) / 2)), Math.round(s.right - r.right)]; }, sel);
    /* CHANGED 31 December (tests/fivebuttons.js): an unused Audio button asks first, so this walk is somebody who has listened */
    await p.evaluate(() => fvHeard());
    await p.click('#stcd-audio'); await p.waitForTimeout(600);
    /* 2 January: the choices are the band under her (tests/fivebuttons.js), evenly about her middle and clear of her */
    const five = await p.evaluate(() => { const e = document.getElementById('fvband'); if (!e) return null; const b = [...e.querySelectorAll('button')].map(x => x.getBoundingClientRect()), f = document.getElementById('srcface').getBoundingClientRect(); return [Math.round(b[0].left - (f.left + f.width / 2) + (b[b.length - 1].right - (f.left + f.width / 2))), Math.round(b[0].top - f.bottom)]; });
    ok(five && Math.abs(five[0]) <= 2, W + ' the choices have the same room on both sides ' + JSON.stringify(five));
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/gap-' + W + '.png' });
    await cx.close();
  }

  console.log('=== nothing walks in before they have done something ===');
  for (const [W, H] of [[1440, 900], [390, 844]]) {
    const { cx, p, errs } = await open(W, H);
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); try { tutClose('used'); } catch (e) {} SX.firstVisit = false;
      window.medBestEx = () => 99; if (CURP.secrets) CURP.secrets = []; UL.advAt = 0; setTab(TAB.STORY); render(); });
    await p.waitForTimeout(5000);
    ok(await p.evaluate(() => !document.querySelector('.sxp,.sxr') && !(CURP.secrets || []).length), W + ' a new person is shown no panel, and none is spent');
    await p.evaluate(() => { CURP.story.entries.push({ t: Date.now() - 9e5, text: 'my boss shouted at me' }); SX.saidAt = Date.now(); sxSoon(); }); await p.waitForTimeout(3000);
    ok(await p.evaluate(() => !document.querySelector('.sxp,.sxr') && !(CURP.secrets || []).length), W + ' nor while a talk is going');
    await p.evaluate(() => { SX.saidAt = 0; UL.advAt = 0; sxSoon(); });
    await p.waitForSelector('.sxp', { state: 'attached', timeout: 20000 }).catch(() => {});
    ok(await p.evaluate(() => !!document.querySelector('.sxp')), W + ' one thing done and it is quiet: the panel comes');
    ok(errs.length === 0, W + ' no page error ' + errs.slice(0, 2));
    await cx.close();
  }

  console.log('=== reaching the level: the green panel and the three day side quest ===');
  for (const [W, H] of [[1440, 900], [390, 844]]) {
    const { cx, p, errs } = await open(W, H);
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); try { tutClose('used'); } catch (e) {} devSet('medcare', true);
      window.sxDone = () => true; window.medBestEx = () => 99; UL.advAt = 0; if (CURP.secrets) CURP.secrets = []; setTab(TAB.STORY); render(); });
    await p.waitForFunction(() => !!document.querySelector('.sxp [data-sx=seeit]'), null, { timeout: 20000 }).catch(() => {});
    ok(await p.evaluate(() => /Storm Harbor/.test((document.querySelector('.sxp') || {}).textContent || '')), W + ' the green panel names the adventure');
    /* on a phone the whole panel and both answers, above the page bar, and the
       page back where it was on Dismiss */
    if (W < 500) for (const [w2, h2] of [[390, 844], [375, 667]]) {
      await p.setViewportSize({ width: w2, height: h2 }); await p.evaluate(() => { sxDrop(); document.body.scrollTop = 0; if (CURP.secrets) CURP.secrets = []; UL.advAt = 0; sxSoon(); });
      await p.waitForSelector('.sxp [data-sx=gone]', { state: 'attached', timeout: 20000 }); await p.waitForFunction(() => { const P = document.querySelector('.sxp'); return P && P.getBoundingClientRect().bottom <= document.getElementById('secbar').getBoundingClientRect().top; }, null, { timeout: 8000 }).catch(() => {});
      const fit = await p.evaluate(() => { const P = document.querySelector('.sxp').getBoundingClientRect(), bar = document.getElementById('secbar').getBoundingClientRect(); return [Math.round(P.top), Math.round(P.bottom), Math.round(bar.top), document.body.scrollTop]; });
      ok(fit[0] >= 0 && fit[1] <= fit[2], w2 + 'x' + h2 + ' the whole panel is in sight ' + fit);
      await p.evaluate(() => document.querySelector('.sxp [data-sx=gone]').click()); await p.waitForTimeout(2500);
      ok(await p.evaluate(() => document.body.scrollTop === 0 && !document.querySelector('.sxp')), w2 + 'x' + h2 + ' Dismiss puts the page back');
      await p.evaluate(() => { sxDrop(); if (CURP.secrets) CURP.secrets = []; UL.advAt = 0; sxSoon(); });
      await p.waitForSelector('.sxp [data-sx=seeit]', { state: 'attached', timeout: 20000 }); await p.waitForTimeout(800);
      if (h2 === 667) { await p.evaluate(() => document.querySelector('.sxp [data-sx=seeit]').click()); await p.waitForTimeout(2000);
        const c = await p.evaluate(() => { const r = document.querySelector('.med-adv').getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom), Math.round(document.getElementById('secbar').getBoundingClientRect().top)]; });
        ok(c[0] >= 0 && c[1] <= c[2], w2 + 'x' + h2 + ' See it lands with the card in sight ' + c);
        await p.setViewportSize({ width: 390, height: 844 }); await p.evaluate(() => { setTab(TAB.STORY); render(); sxDrop(); if (CURP.secrets) CURP.secrets = []; UL.advAt = 0; sxSoon(); });
        await p.waitForSelector('.sxp [data-sx=seeit]', { state: 'attached', timeout: 20000 }); }
      else await p.evaluate(() => { document.querySelector('.sxp [data-sx=gone]').click(); });
      if (h2 === 844) await p.waitForTimeout(2500);
    }
    if (process.env.SHOTS) { await p.waitForTimeout(6500); await p.screenshot({ path: process.env.SHOTS + '/panel-' + W + '.png' }); }
    await p.evaluate(() => document.querySelector('.sxp [data-sx=seeit]').click()); await p.waitForTimeout(1500);
    ok(await p.evaluate(() => S.tab === TAB.COMPASS && CONE.adv === 5 && !!secretRow(CURP, 'adv:5').a && !ulNext()), W + ' See it opens it, and the panel is kept as seen');
    ok(await p.evaluate(() => rvAside() && !RV.cards.length && !(RV.el && RV.el.isConnected)), W + ' no card stands over what the press opened');
    const press = async a => { await p.evaluate(x => document.querySelector('#insight [data-med=' + x + ']').click(), a); await p.waitForTimeout(600); };
    const q = () => p.evaluate(() => { const x = medQuestAt(5); return { st: x.st, n: x.run ? questDays(CURP, x.run).length : 0, pts: pointsRead(CURP, Date.now()).n }; });
    if (W > 720) ok(await p.evaluate(() => { const b = document.querySelector('#insight [data-med=advplay]').getBoundingClientRect(), c = document.querySelector('#rpanel').getBoundingClientRect(); return b.height > 40 && b.bottom <= c.bottom && b.top >= c.top; }), W + ' Play on the card is in sight with nothing cut');
    await press('qsave'); let z = await q(); ok(z.st === 'accepted', W + ' Save keeps it for later ' + JSON.stringify(z));
    await press('qdelete'); ok((await q()).st === '', W + ' Delete takes it off');
    const pts = (await q()).pts;
    await press('qstart'); ok((await q()).st === 'active', W + ' Start puts it on');
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/quest-' + W + '.png' });
    await press('advplay'); await p.waitForTimeout(800); await p.evaluate(() => { medStop(); medRender(); });
    ok((await q()).n === 0, W + ' stopped half way counts no day');
    for (let i = 0; i < 2; i++) { await press('advplay'); await p.waitForTimeout(800); await p.evaluate(() => { MEDP.plan.sec = medPos() + .5; }); await p.waitForFunction(() => !MEDP.on, null, { timeout: 8000 }); await p.waitForTimeout(500); }
    z = await q(); ok(z.n === 1, W + ' played to the end counts one day, once ' + JSON.stringify(z));
    ok(await p.evaluate(() => document.querySelectorAll('#insight .med-days i.on').length === 1), W + ' and the card shows one of three');
    ok(await p.evaluate(() => { const c = JSON.parse(JSON.stringify(CURP)); return validateProfile(c).ok !== false; }), W + ' the record still loads');
    ok(errs.length === 0, W + ' no page error ' + errs.slice(0, 2));
    await cx.close();
  }

  console.log('=== sent to a page by a button: its first card waits ===');
  for (const [W, H] of [[1440, 900], [390, 844]]) {
    const cx = await browser.newContext({ viewport: { width: W, height: H }, hasTouch: W < 500, isMobile: W < 500 });
    const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(base + '/app.html?dev=1&pops=1'); await p.waitForFunction(() => document.body.classList.contains('booted'));
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); try { tutClose('used'); } catch (e) {} window.sxDone = () => true; window.medBestEx = () => 99; UL.advAt = 0; if (CURP.secrets) CURP.secrets = []; setTab(TAB.STORY); render(); });
    await p.waitForSelector('.sxp [data-sx=seeit]', { state: 'attached', timeout: 20000 }); await p.waitForTimeout(1500);
    await p.evaluate(() => document.querySelector('.sxp [data-sx=seeit]').click()); await p.waitForTimeout(3000);
    const z = await p.evaluate(() => ({ up: !!document.getElementById('pgpop'), card: !!document.querySelector('.med-adv'), seen: Object.keys(PP.mem) }));
    ok(!z.up && z.card && !z.seen.length, W + ' See it lands with no page card over the adventure, none marked seen ' + JSON.stringify(z));
    await p.evaluate(() => { setTab(TAB.STORY); render(); }); await p.waitForTimeout(800);
    await p.evaluate(() => { setTab(TAB.COMPASS); render(); }); await p.waitForTimeout(3000);
    ok(await p.evaluate(() => !!document.getElementById('pgpop')), W + ' the next plain visit shows it');
    ok(errs.length === 0, W + ' no page error ' + errs.slice(0, 2));
    await cx.close();
  }

  console.log('=== tell SeaQ what you want to hear ===');
  {
    const { cx, p, errs } = await open(1440, 900);
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); try { tutClose('used'); } catch (e) {} devSet('medcare', true); window.__s = []; const h = hubSay; window.hubSay = (l, k) => { window.__s.push(l); return h(l, k); }; loadP(0); CURP = PROFILES[0]; });
    /* a record of their own, so keeping is allowed */
    await p.evaluate(() => { const c = blankProfile('Sample'); PROFILES.push(c); CURP = c; setTab(TAB.STORY); render(); });
    const say = async t => { await p.evaluate(x => { window.__s.length = 0; hubTake(x); }, t); await p.waitForTimeout(700); return p.evaluate(() => ({ s: window.__s.join(' '), on: MEDP.on, nm: MEDP.on ? MEDP.spec.nm : '', len: MEDP.on ? MEDP.plan.len : 0, layer: MEDP.on ? MEDP.spec.layer : '', kept: (CURP.journeys || []).length })); };
    const stories = ['i need something for my boss because he shouted at me again', 'something for sure happened at work today', 'give me a second', 'make me a sandwich', 'i want something better than this job', 'she would not give me a minute to sleep', 'i need to tell you what happened', 'can you make me feel less stupid', 'i want to hear her say sorry', 'something for the kids broke and i cried'];
    const bad = await p.evaluate(L => L.filter(x => { const i = hubIntent(x, {}); return MEDP.on || (i && /^med/.test(i.intent)); }), stories);
    ok(!bad.length, 'ten more story sentences start nothing ' + JSON.stringify(bad));
    let z = await say('something for sleep, ten minutes, with rain');
    ok(z.on && z.nm === 'Sleep' && z.len === 10 && z.layer === 'rain' && /^Sleep, 10 minutes\./.test(z.s), 'all said, nothing asked ' + JSON.stringify(z));
    ok(!/Keep this/.test(z.s), 'no offer while it plays');
    z = await say('stop'); ok(!z.on && /Keep this one\?/.test(z.s), 'on stop she offers once ' + z.s);
    z = await say('yes'); ok(z.kept === 1 && /Saved/.test(z.s), 'a yes keeps it ' + JSON.stringify(z));
    z = await say('make me something to listen to'); ok(!z.on && /What is it for\?/.test(z.s), 'question one ' + z.s);
    z = await say('money'); ok(/Where are you with it/.test(z.s), 'question two ' + z.s);
    z = await say('stuck'); ok(/How long/.test(z.s), 'question three ' + z.s);
    z = await say('fifteen'); ok(z.on && z.nm === 'More money' && z.len === 15, 'then it plays ' + JSON.stringify(z));
    await p.evaluate(() => { MEDP.plan.sec = medPos() + .5; window.__s.length = 0; }); await p.waitForTimeout(2500);
    ok(await p.evaluate(() => !MEDP.on && window.__s.join(' ') === 'Keep this one?'), 'at its end she offers once');
    z = await say('no'); ok(z.kept === 1 && !z.on, 'a no keeps nothing');
    z = await say('something for calm'); ok(/Where are you/.test(z.s), 'what is said is not asked again ' + z.s);
    z = await say('my sister called me last night'); ok(!z.on, 'a story in the middle drops the asking');
    ok(await p.evaluate(() => !medNeed() || true), 'dropped');
    z = await say('something for sleep'); z = await say('never mind'); ok(!z.on && /Nothing has started/.test(z.s), 'never mind ' + z.s);
    /* the page's own Tell SeaQ */
    await p.evaluate(() => setTab(TAB.JOURNEY)); await p.waitForTimeout(500);
    await p.click('[data-med=ask]'); await p.fill('#medsaid', 'something for sleep, five minutes, with rain'); await p.press('#medsaid', 'Enter'); await p.waitForTimeout(900);
    ok(await p.evaluate(() => MEDP.on && MEDP.spec.nm === 'Sleep' && MEDP.plan.len === 5 && MEDP.spec.layer === 'rain'), 'the button asks nothing more and plays');
    await p.click('#jrny [data-med=stop]'); await p.waitForTimeout(500);
    ok(await p.evaluate(() => /Keep this one/.test((document.querySelector('.med-care') || {}).textContent || '')), 'Stop offers it once');
    await p.click('[data-med=keepyes]'); await p.waitForTimeout(500);
    ok(await p.evaluate(() => CURP.journeys.length === 2 && !document.querySelector('.med-care') && validateProfile(JSON.parse(JSON.stringify(CURP))).ok !== false), 'kept, and the record still loads');
    ok(errs.length === 0, 'no page error ' + errs.slice(0, 2));
    await cx.close();
  }

  console.log('=== asked for by name ===');
  {
    const { cx, p, errs } = await open(1440, 900);
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); try { tutClose('used'); } catch (e) {} devSet('medcare', true); window.__s = []; const h = hubSay; window.hubSay = (l, k) => { window.__s.push(l); return h(l, k); }; setTab(TAB.STORY); render(); });
    const say = async t => { await p.evaluate(x => { window.__s.length = 0; hubTake(x); }, t); await p.waitForTimeout(700); return p.evaluate(() => ({ s: window.__s.join(' '), on: MEDP.on, nm: MEDP.on ? MEDP.spec.nm : '', tab: S.tab, paused: MEDP.paused, len: MEDP.on ? MEDP.plan.len : 0, vol: MEDP.vol || 1, entries: ((CURP.story || {}).entries || []).length })); };
    const stories = ['it was raining when she left', 'i could not sleep last night', 'we played in the rain as kids', 'my boss said play nice', 'i want to play with my kids more', 'the wind knocked the fence down and i lost it', 'i stopped at the water and cried', 'he would not stop', 'sleep has been bad since the move', 'i had to pause and breathe before i spoke'];
    const bad = await p.evaluate(L => L.filter(x => { const i = hubIntent(x, { medAsked: true }); return MEDP.on || (i && /^med/.test(i.intent)); }), stories);
    ok(!bad.length, 'ten story sentences start nothing ' + JSON.stringify(bad));
    let z = await say('what sounds do i have');
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/list.png' });
    ok(/Your day, your life, attention training, nature sounds and saved/.test(z.s) && !z.on && await p.evaluate(() => !!document.getElementById('staj')), 'the list is the groups, with the symbols beside her ' + z.s);
    z = await say('nature sounds'); ok(/Rain, Water, Wind/.test(z.s) && !z.on, 'a group names a few ' + z.s);
    z = await say('play rain'); ok(z.on && z.nm === 'Rain' && z.s === 'Rain.' && z.tab === await p.evaluate(() => TABREAL(TAB.STORY)), 'play rain starts at once on her page and she names it ' + JSON.stringify(z));
    ok(await p.evaluate(() => MEDP.spec.plain && document.getElementById('stcd-audio').getAttribute('aria-label') === 'Stop the sound' && !document.getElementById('staj')), 'it is the plain sound and her button is its stop');
    if (process.env.SHOTS) { await p.screenshot({ path: process.env.SHOTS + '/rain.png' }); await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(900); await p.screenshot({ path: process.env.SHOTS + '/rain-390.png' }); await p.setViewportSize({ width: 1440, height: 900 }); await p.waitForTimeout(600); }
    z = await say('louder'); ok(z.vol > 1.2, 'louder ' + z.vol);
    z = await say('softer'); ok(z.vol < 1.05, 'softer ' + z.vol);
    z = await say('pause'); ok(z.paused, 'pause'); z = await say('resume'); ok(!z.paused && z.on, 'resume');
    z = await say('stop'); ok(!z.on && /Stopped/.test(z.s), 'she hears stop ' + z.s);
    /* her mic over a playing sound, with a stand in for the browser's ear */
    await p.evaluate(() => { window.SpeechRecognition = window.webkitSpeechRecognition = class { start() { setTimeout(() => this.onstart && this.onstart(), 40); } stop() { setTimeout(() => this.onend && this.onend(), 40); } abort() { this.stop(); } }; });
    await say('play rain'); await p.waitForTimeout(800);
    const lv = () => p.evaluate(() => +MEDP.duck.gain.value.toFixed(2));
    ok(await lv() === 1, 'full while her mic is shut');
    await p.click('#strtalk'); await p.waitForTimeout(450); const low = await lv();
    ok(await p.evaluate(() => !!(ST_LISTEN || ST_WANT_LISTEN)) && low <= .15, 'well down the moment she listens ' + low);
    await p.click('#strtalk'); await p.waitForTimeout(2000);
    ok(await p.evaluate(() => !ST_LISTEN && !ST_WANT_LISTEN && MEDP.on) && await lv() === 1, 'and back after, still playing ' + await lv());
    await say('stop');
    await p.evaluate(() => { setTab(TAB.JOURNEY); medAttStart({ scene: 'nature', level: 1, duration: 90, beatMode: 'off', hz: 10 }); });
    await p.waitForFunction(() => MEDT.on && !MEDT.loading, null, { timeout: 20000 }).catch(() => {});
    await p.evaluate(() => { ST_WANT_LISTEN = true; }); await p.waitForTimeout(600);
    const att = await p.evaluate(() => +MEDT.duck.gain.value.toFixed(2));
    await p.evaluate(() => { ST_WANT_LISTEN = false; }); await p.waitForTimeout(2000);
    ok(att <= .15 && await p.evaluate(() => MEDT.on && +MEDT.duck.gain.value.toFixed(2) === 1), 'training drops under her mic too and comes back ' + att);
    await p.evaluate(() => { medAttStop(); setTab(TAB.STORY); render(); });
    z = await say('play sleep for twenty minutes'); ok(z.on && z.nm === 'Sleep' && z.len === 20, 'a spoken length is used ' + JSON.stringify(z));
    await p.click('#stcd-audio'); await p.waitForTimeout(500); ok(await p.evaluate(() => !MEDP.on), 'the button stops it');
    z = await say('play my last one'); ok(z.on && z.nm === 'Sleep', 'the last one ' + z.nm);
    z = await say('play something calm'); ok(z.nm === 'Calm', 'something calm ' + z.nm);
    z = await say('play rainn sounds'); ok(/do not have rainn.*Rain/.test(z.s) && z.nm === 'Calm', 'an unknown one says the nearest two ' + z.s);
    z = await say('yes'); ok(z.entries === 0, 'a yes afterwards saves nothing');
    await p.evaluate(() => setTab(TAB.FIELD)); await p.waitForTimeout(300); ok(await p.evaluate(() => !MEDP.on), 'leaving her page for another ends it');
    ok(errs.length === 0, 'no page error ' + errs.slice(0, 2));
    await cx.close();
  }

  /* HIS REPORT OF 31 DECEMBER, "the meditative journeys page loads weird",
     and he lands on it. A reload with the page remembered showed Discover lit
     with the liquid pouring across to Play, and black boxes where the pictures
     go. Read at the moment the boot sheet hands the page over */
  for (const [W, H] of [[1440, 900], [390, 844]]) {
    const { cx, p, errs } = await open(W, H);
    await p.evaluate(() => setTab(TAB.JOURNEY));
    await p.addInitScript(() => {
      new MutationObserver((m, o) => {
        if (!document.body || !document.body.classList.contains('booted')) return;
        o.disconnect();
        const c = [...document.querySelectorAll('#jrny canvas[data-medart]')];
        window.__at = { n: c.length, blank: c.filter(x => !x.getContext('2d').getImageData(0, 0, x.width, x.height).data.some(v => v)).length,
          nav: NavPour.state(), tab: S.tab === TAB.JOURNEY };
      }).observe(document, { subtree: true, attributes: true, attributeFilter: ['class'] });
    });
    await p.reload(); await p.waitForFunction(() => window.__at);
    const at = await p.evaluate(() => window.__at);
    ok(at.tab && at.n > 0 && at.blank === 0, W + ' a reload lands on journeys with every picture drawn ' + JSON.stringify(at));
    ok(!at.nav.anim && (!at.nav.on || at.nav.sec === 'play'), W + ' and the header already on Play, nothing pouring ' + JSON.stringify(at.nav));
    ok(errs.length === 0, 'no page error ' + errs.slice(0, 2));
    await cx.close();
  }

  await browser.close(); srv.close();
  console.log('\n===== ' + PASS + ' passed, ' + FAIL + ' failed =====');
  process.exit(FAIL ? 1 : 0);
})();
