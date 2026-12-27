/* The sound of a meditative journey, held to measured limits (27 December).
   Nobody here can hear, so each is a number off an OfflineAudioContext:
   no clipping, no journey much louder than another, high notes no louder than
   the music where a small speaker is sharpest, no tick at a loop, a stop or a
   recording's ends, one steady tone while it tunes in, 8D that survives a
   mono speaker, the six decibel dip for a spoken line, and a bed for Heavy
   Pockets that lightens. Every measure is first run on a broken case, which
   it must refuse, so a check that cannot fail cannot pass here. */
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
  if (!good) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': f.endsWith('.mp3') ? 'audio/mpeg' : 'text/html; charset=utf-8' });
  fs.createReadStream(f).pipe(r);
});

/* the measures, in the page */
const TOOLS = () => {
  const SR = 48000;
  const biq = (d, c) => { const o = new Float32Array(d.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < d.length; i++) { const x = d[i], y = c[0] * x + c[1] * x1 + c[2] * x2 - c[3] * y1 - c[4] * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; o[i] = y; } return o; };
  const rb = (hp, f) => { const w = 2 * Math.PI * f / SR, al = Math.sin(w) / 1.414, c = Math.cos(w), a = 1 + al, k = hp ? (1 + c) / 2 : (1 - c) / 2; return [k / a, (hp ? -2 : 2) * k / a, k / a, -2 * c / a, (1 - al) / a]; };
  const rms = (d, s, e) => { let z = 0; const i0 = Math.floor(s * SR), i1 = Math.min(d.length, Math.floor(e * SR)); for (let i = i0; i < i1; i++) z += d[i] * d[i]; return Math.sqrt(z / Math.max(1, i1 - i0)); };
  const db = v => 20 * Math.log10(v + 1e-12);
  const M = window.MX = {
    SR, rms, db,
    band: (d, lo, hi, s, e) => { let y = d; for (let k = 0; k < 2; k++) y = biq(biq(y, rb(true, lo)), rb(false, hi)); return db(rms(y, s, e)); },
    /* loudness as broadcast measures it (BS.1770): weighted, in blocks, silence left out */
    lufs: (L, R) => { const K = d => biq(biq(d, [1.53512485958697, -2.69169618940638, 1.19839281085285, -1.69065929318241, .73248077421585]), [1, -2, 1, -1.99004745483398, .99007225036621]);
      const a = K(L), b = K(R), B = .4 * SR, z = []; for (let i = 2 * SR; i + B <= L.length; i += B / 4) { let s = 0; for (let j = i; j < i + B; j++) s += a[j] * a[j] + b[j] * b[j]; z.push(s / B); }
      const lk = v => -.691 + 10 * Math.log10(v + 1e-20), mean = x => x.reduce((p, q) => p + q, 0) / (x.length || 1);
      let g = z.filter(v => lk(v) > -70); const rel = lk(mean(g)) - 10; return lk(mean(g.filter(v => lk(v) > rel))); },
    peak: (L, R) => { let p = 0; for (let i = 0; i < L.length; i++) p = Math.max(p, Math.abs(L[i]), Math.abs(R[i])); return p; },
    /* a click is a bend in the wave far sharper than the tone itself makes */
    bend: (d, s, e) => { let m = 0; for (let i = Math.max(2, Math.floor(s * SR)); i < Math.min(d.length, Math.floor(e * SR)); i++) m = Math.max(m, Math.abs(d[i] - 2 * d[i - 1] + d[i - 2])); return m; },
    /* a loop: the step where the end meets the start, against the largest step
       inside, and how far the fifth of a second across the seam falls below the
       usual one */
    seam: d => { let big = 0; for (let i = 1; i < d.length; i++) big = Math.max(big, Math.abs(d[i] - d[i - 1]));
      const W = 9600, at = i => { let z = 0; for (let j = 0; j < W; j++) { const v = d[(i + j + d.length) % d.length]; z += v * v; } return Math.sqrt(z / W); };
      const all = []; for (let i = 0; i + W <= d.length; i += W) all.push(at(i)); all.sort((a, b) => a - b);
      return { step: Math.abs(d[0] - d[d.length - 1]) / (big || 1), gap: db(at(-W / 2) / all[all.length >> 1]) }; },
    pitch: (d, hz, s, e) => { const i0 = Math.floor(s * SR), n = Math.floor(e * SR) - i0; let best = 0, at = 0; for (let f = hz - 26; f <= hz + 26; f += .25) { let re = 0, im = 0; for (let i = 0; i < n; i += 4) { const w = .5 - .5 * Math.cos(2 * Math.PI * i / n), p = 2 * Math.PI * f * i / SR; re += d[i0 + i] * w * Math.cos(p); im += d[i0 + i] * w * Math.sin(p); } const v = re * re + im * im; if (v > best) { best = v; at = f; } } return at; },
    /* how far the level moves, one tenth of a second to the next, in dB */
    swing: (d, s, e) => { const v = []; for (let t = s; t + .025 <= e; t += .025) v.push(db(rms(d, t, t + .025))); return Math.max(...v) - Math.min(...v); },
    render: async a => {
      const ac = new OfflineAudioContext(2, Math.ceil(a.secs * SR), SR), plan = medPlan(a.spec, a.len || 10, medOrder(null));
      const lay = MED_LAYERS.filter(l => l.k && l.k === a.layer)[0];
      if (lay) await medClips(ac, lay.clips);
      if (plan.adv) await medClips(ac, plan.adv.clips);
      const g = medGraph(ac, ac.destination, plan, { from: a.from || 0, at: 0, spk: !!a.spk, surround: a.surround !== false, only: a.only, layer: a.layer, rise: a.rise, id: a.spec.id });
      g.pump((a.from || 0) + a.secs + 4);
      if (a.stopAt) ac.suspend(a.stopAt).then(() => { g.stop(a.fade); ac.resume(); });
      if (a.dipAt) ac.suspend(a.dipAt).then(() => { g.dip(a.dipFor); ac.resume(); });
      const b = await ac.startRendering();
      return { L: b.getChannelData(0), R: b.getChannelData(1), plan };
    }
  };
};

(async () => {
  await new Promise(o => srv.listen(0, o));
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  require('./net.js').guardBrowser(browser);
  const p = await browser.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:' + srv.address().port + '/app.html?dev=1');
  await p.waitForFunction(() => document.body.classList.contains('booted'));
  await p.evaluate(TOOLS);
  const say = (n, v) => console.log('  ' + n + ': ' + v);

  console.log('=== each measure refuses a broken case ===');
  const broke = await p.evaluate(async () => {
    const M = MX, sr = M.SR, n = sr * 3, tone = new Float32Array(n);
    for (let i = 0; i < n; i++) tone[i] = .3 * Math.sin(2 * Math.PI * 397.3 * i / sr);
    const loud = tone.map(v => v * 4), cut = tone.slice(); cut.fill(0, Math.floor(1.5 * sr) + 30);
    const jump = tone.slice(0, sr * 2 + 37), hole = tone.slice(0, sr * 2); hole.fill(0, hole.length - 9600); hole.fill(0, 0, 9600);
    const wob = tone.map((v, i) => v * (.75 + .25 * Math.sin(2 * Math.PI * 10 * i / sr)));
    const flip = tone.map(v => -v), mono = tone.map((v, i) => (v + flip[i]) / 2);
    return {
      clip: M.peak(loud, loud), loud: M.lufs(loud, loud) - M.lufs(tone, tone),
      click: M.bend(cut, 1.4, 1.6) / M.bend(tone, .5, 1), step: M.seam(jump).step, gap: M.seam(hole).gap,
      wob: M.swing(wob, .5, 2.5), steady: M.swing(tone, .5, 2.5), mono: M.db(M.rms(mono, 0, 3)) - M.db(M.rms(tone, 0, 3))
    };
  });
  ok(broke.clip > .98, 'a render four times too loud reads as clipping');
  ok(broke.loud > 4, 'and as far louder than its neighbour');
  ok(broke.click > 3, 'a cut wave reads as a click: ' + broke.click.toFixed(1));
  ok(broke.step >= 1, 'a loop that jumps is caught: ' + broke.step.toFixed(2));
  ok(broke.gap < -12, 'a loop with a hole is caught: ' + broke.gap.toFixed(1));
  ok(broke.wob > 3 && broke.steady < 1, 'a pulsing tone is told from a steady one: ' + [broke.wob.toFixed(1), broke.steady.toFixed(1)]);
  ok(broke.mono < -12, 'a sound that cancels in mono is caught');

  console.log('=== the mix ===');
  const JOBS = { sleep: { id: 'sleep' }, anxious: { id: 'anxious' }, work: { id: 'work' }, money: { id: 'money' }, custom: { arc: 'rise', places: [4, 5, 6] }, pockets: { adv: 4, conf: .5 } };
  const mix = {};
  for (const [nm, spec] of Object.entries(JOBS)) {
    mix[nm] = await p.evaluate(async spec => {
      const M = MX, b = medPlan(spec, 10, medOrder(null)).ch[1].t0, out = { peak: 0 };
      for (const [k, from, secs] of [['open', 0, 40], ['change', b - 12, 24]]) {
        const r = await M.render({ spec, from, secs }); out[k] = M.lufs(r.L, r.R); out.peak = Math.max(out.peak, M.peak(r.L, r.R));
      }
      return out;
    }, spec);
    say(nm, 'loudness ' + mix[nm].open.toFixed(1) + ' opening, ' + mix[nm].change.toFixed(1) + ' at a chapter change, peak ' + mix[nm].peak.toFixed(2));
    ok(mix[nm].peak < .9, nm + ' does not clip: ' + mix[nm].peak.toFixed(3));
  }
  for (const k of ['open', 'change']) {
    const v = Object.values(mix).map(m => m[k]), spread = Math.max(...v) - Math.min(...v);
    ok(spread < 4, 'journeys are about as loud as each other, ' + k + ': ' + spread.toFixed(1));
  }
  for (const layer of ['rain', 'water', 'wind', 'insect', 'bird', 'owl']) {
    const r = await p.evaluate(async layer => {
      const M = MX, a = { spec: { id: 'sleep' }, from: 100, secs: 24 };
      const bare = await M.render(a), with_ = await M.render({ ...a, layer });
      return { peak: M.peak(with_.L, with_.R), up: M.lufs(with_.L, with_.R) - M.lufs(bare.L, bare.R), mid: M.band(with_.L, 200, 700, 2, 23) - M.band(bare.L, 200, 700, 2, 23), top: M.band(with_.L, 2000, 6000, 2, 23) };
    }, layer);
    say(layer, 'adds ' + r.up.toFixed(1) + ' dB, high band ' + r.top.toFixed(1));
    ok(r.peak < .9 && Math.abs(r.up) < 3 && Math.abs(r.mid) < 3, layer + ' sits under without masking the music: ' + [r.peak.toFixed(2), r.up.toFixed(1), r.mid.toFixed(1)]);
    ok(r.top < -39, layer + ' is not harsh: ' + r.top.toFixed(1));
  }
  const high = await p.evaluate(async spec => {
    const M = MX, a = { spec, from: 25, secs: 24 };
    const t = await M.render({ ...a, only: 'tone' }), m = await M.render({ ...a, only: 'music' });
    return M.band(t.L, 700, 1200, 2, 23) - M.band(m.L, 700, 1200, 2, 23);
  }, JOBS.custom);
  say('high notes against the music, 700 to 1200', high.toFixed(1) + ' dB');
  ok(high < 1, 'the highest notes are no louder than the music there: ' + high.toFixed(1));
  const own = await p.evaluate(async () => {
    const M = MX, r = [];
    for (const id of ['sleep', 'anxious']) r.push((await M.render({ spec: { id }, secs: 12, only: 'music' })).L);
    const d = r[0].map((v, i) => v - r[1][i]); return M.rms(d, 2, 11) / M.rms(r[0], 2, 11);
  });
  ok(own > .3, 'two ready journeys do not play the same music: ' + own.toFixed(2));

  console.log('=== loops and the ends of recordings ===');
  const loops = await p.evaluate(async () => {
    const M = MX, ac = new OfflineAudioContext(1, 100, M.SR), out = [];
    const all = [...new Set([].concat(...Object.values(MED_CLIPS), ...MED_LAYERS.map(l => l.clips)))];
    await medClips(ac, all);
    for (const n of all) {
      const d = MED_BUF[n].getChannelData(0);
      const x = { n, ends: Math.max(Math.abs(d[0]), Math.abs(d[d.length - 1])) };
      if (/^(rain|water|wind|insect)_|^bird_2$/.test(n)) Object.assign(x, M.seam(medLoopBuf(ac, MED_BUF[n]).getChannelData(0)));
      out.push(x);
    }
    return out;
  });
  ok(loops.length > 30 && loops.every(x => x.ends < .002), 'every recording starts and ends at nothing: ' + loops.filter(x => x.ends >= .002).map(x => x.n).slice(0, 4));
  const looped = loops.filter(x => x.step !== undefined);
  ok(looped.length >= 10 && looped.every(x => x.step < 1), 'no loop steps at its seam: ' + looped.filter(x => x.step >= 1).map(x => x.n));
  ok(looped.every(x => x.gap > -6), 'no loop has a hole at its seam: ' + looped.filter(x => x.gap <= -6).map(x => x.n + ' ' + x.gap.toFixed(1)));

  console.log('=== fades ===');
  const fades = await p.evaluate(async () => {
    const M = MX, spec = { id: 'calm' }, sec = medPlan(spec, 5).sec, out = {};
    /* the tone alone, where a tick has nowhere to hide */
    const a = await M.render({ spec, len: 5, from: 40, secs: 8, only: 'tone', stopAt: 4 });
    const ref = M.bend(a.L, 2, 3.5);
    out.start = M.bend(a.L, 0, .2) / ref; out.stop = M.bend(a.L, 3.9, 6) / ref;
    out.halfway = M.db(M.rms(a.L, 4.35, 4.45) / M.rms(a.L, 3.8, 3.9)); out.silent = M.rms(a.L, 5.2, 8);
    const e = await M.render({ spec, len: 5, from: sec - 12, secs: 13, only: 'tone' });
    out.end = M.bend(e.L, 11, 13) / M.bend(e.L, 1, 3); out.over = M.rms(e.L, 12.1, 13);
    const c = await M.render({ spec, len: 5, from: medPlan(spec, 5).ch[1].t0 - 8, secs: 16, only: 'tone' });
    /* against the fuller side, since higher notes bend the wave more */
    out.change = M.bend(c.L, 4, 12) / Math.max(M.bend(c.L, 1, 3), M.bend(c.L, 13, 15));
    return out;
  });
  ok(fades.start < 1.5 && fades.stop < 1.5 && fades.end < 1.5 && fades.change < 1.5, 'no tick at start, stop, end or a chapter change: ' + JSON.stringify(fades));
  ok(fades.halfway > -12, 'a stop fades and does not drop: ' + fades.halfway.toFixed(1) + ' dB half way');
  ok(fades.silent < 1e-5 && fades.over < 1e-4, 'and then there is silence');

  console.log('=== tuning in ===');
  const tune = await p.evaluate(async () => {
    const M = MX, spec = { id: 'work' }, a = await M.render({ spec, secs: 32, only: 'tone' }), k = await M.render({ spec, secs: 32, only: 'tone', spk: true });
    const hz = MED_HZ[a.plan.ch[0].notes[0]];
    return { early: Math.abs(M.pitch(a.L, hz, 1, 3) - hz), settled: Math.abs(M.pitch(a.L, hz, 24, 28) - hz), held: Math.abs(M.pitch(a.L, hz, 28, 32) - hz),
      tuning: M.swing(k.L, 3, 16), after: M.swing(k.L, 28, 31) };
  });
  say('tuning in', 'off by ' + tune.early + ' Hz early, ' + tune.settled + ' settled');
  ok(tune.early > 3 && tune.settled < .5 && tune.held < .5, 'the tone hunts and then holds: ' + JSON.stringify(tune));
  ok(tune.tuning < 1 && tune.after > 3, 'on speakers it is one steady tone until it has tuned: ' + [tune.tuning.toFixed(1), tune.after.toFixed(1)]);

  console.log('=== 8D ===');
  const round = await p.evaluate(async () => {
    const M = MX, a = { spec: { id: 'sleep' }, from: 100, secs: 64, layer: 'rain' };
    const on = await M.render(a), off = await M.render({ ...a, surround: false });
    const mono = r => r.L.map((v, i) => (v + r.R[i]) / 2), x = mono(on), y = mono(off), d = [];
    for (let t = 2; t + 8 <= 62; t += 8) d.push(M.db(M.rms(x, t, t + 8) / M.rms(y, t, t + 8)));
    return { lo: Math.min(...d), hi: Math.max(...d) };
  });
  say('8D in mono against plain stereo', round.lo.toFixed(1) + ' to ' + round.hi.toFixed(1) + ' dB');
  ok(round.lo > -4 && round.hi < 4 && round.hi - round.lo < 3, '8D holds up on one speaker: ' + JSON.stringify(round));

  console.log('=== the dip for a spoken line ===');
  const dip = await p.evaluate(async () => {
    const M = MX, a = { spec: { id: 'sleep' }, from: 100, secs: 16, only: 'music', surround: false };
    const flat = await M.render(a), d = await M.render({ ...a, dipAt: 4, dipFor: 4 });
    const at = (s, e) => M.db(M.rms(d.L, s, e) / M.rms(flat.L, s, e));
    return { before: at(2, 3.9), under: at(4.6, 8.2), half: at(9.2, 9.6), back: at(10.6, 14) };
  });
  say('dip', JSON.stringify(dip, (k, v) => typeof v === 'number' ? +v.toFixed(1) : v));
  ok(Math.abs(dip.before) < .2 && Math.abs(dip.under + 6) < 1, 'music and bed go down about six decibels for a line: ' + dip.under.toFixed(1));
  ok(dip.half < -1 && dip.half > -5 && Math.abs(dip.back) < .3, 'and come back over two seconds: ' + [dip.half.toFixed(1), dip.back.toFixed(1)]);
  /* the slot itself, with a tone standing in for a line nobody has recorded */
  const slot = await p.evaluate(async () => {
    const ac = sfxCtx(), b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = .1 * Math.sin(2 * Math.PI * 300 * i / ac.sampleRate);
    MED_BUF.standin = b; MED_LINES.arrive = 'standin'; const was = medVoiceOn; medVoiceOn = () => true;
    medStart({ id: 'sleep' }, 5); let dipped = 0; MEDP.g.dip = s => { dipped = s; };
    await new Promise(o => setTimeout(o, 300));
    const out = { dipped, playing: MEDP.g.srcs.some(n => n.buffer === b) };
    medStop(); medVoiceOn = was; delete MED_LINES.arrive; delete MED_BUF.standin; return out;
  });
  /* a quieter voice and a loud one must arrive at the same level over the music */
  const even = await p.evaluate(() => {
    const ac = new OfflineAudioContext(1, 100, 48000), mk = a => { const b = ac.createBuffer(1, 96000, 48000), d = b.getChannelData(0); for (let i = 0; i < 48000; i++) d[i] = a * Math.sin(2 * Math.PI * 300 * i / 48000); return b; };
    const out = [.14, .14 * Math.pow(10, -1.5 / 20), .02].map(a => { const b = mk(a), l = medLineLevel(b); return { db: 20 * Math.log10(medSpeech(b).rms * l.gain), dip: 20 * Math.log10(l.dip) }; });
    const spiky = mk(.02); spiky.getChannelData(0)[10] = .9; const l = medLineLevel(spiky);
    return { out, spiky: 20 * Math.log10(l.dip) };
  });
  ok(even.out.every(x => Math.abs(x.db + 20) < .2 && Math.abs(x.dip + 6) < .2), 'a line is brought to one level whatever it was recorded at: ' + JSON.stringify(even.out));
  ok(even.spiky < -8 && even.spiky > -11, 'and one that cannot be raised gets a deeper dip: ' + even.spiky.toFixed(1));
  ok(slot.dipped === 2 && slot.playing, 'a chapter with a line plays it and dips for its length: ' + JSON.stringify(slot));

  console.log('=== the bed of Heavy Pockets ===');
  const bed = await p.evaluate(async () => {
    const M = MX, spec = { adv: 4, conf: .5 }, pl = medPlan(spec, 5), out = [];
    for (const c of pl.ch) { const r = await M.render({ spec, len: 5, from: Math.max(24, c.t0 + 6), secs: 26, surround: false }); out.push(M.band(r.L, 100, 250, 1, 25)); }
    return out;
  });
  say('low weight by part', bed.map(v => v.toFixed(1)).join(', '));
  ok(bed[0] - bed[1] > 2 && bed[1] - bed[2] > 1 && bed[0] - bed[2] > 6, 'heavy and low at the start, lighter each step: ' + bed.map(v => v.toFixed(1)));

  ok(errs.length === 0, 'no page error ' + errs.slice(0, 2));
  await browser.close(); srv.close();
  console.log('\n===== ' + PASS + ' passed, ' + FAIL + ' failed =====');
  process.exit(FAIL ? 1 : 0);
})();
