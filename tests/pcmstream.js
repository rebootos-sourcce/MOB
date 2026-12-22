#!/usr/bin/env node
/* ============================================================
   RAW PCM CHUNK PLAYBACK, 22 December. The voice server's Realtime door
   (reboot-os src/voice-realtime.js, VOICE_PROVIDER=openai_realtime) streams
   24 kHz 16 bit mono PCM instead of mp3, because OpenAI retires the mp3
   speech models on 6 January 2027. The line's one <audio> element is fed from
   Web Audio by authPcmMedia (ui/auth.js). This holds, in real Chromium with a
   stubbed stream and no network:

     FIRST     sound starts (the element's own 'playing') while the stream is
               still open, not after its last byte
     ODD       a chunk boundary inside a 16 bit sample loses no byte and
               shifts no sample: the kept WAV holds exactly the bytes sent
     END       ended fires once, after the audio has played, and the element
               reads ended true
     KEEP      the whole line is handed to result.keep as a WAV
     FAIL      a stream that errors calls the failure hook and not ended
     ROUTE     authVoiceStream takes audio/pcm as a stream and tells
               srcVoiceStreamMedia so, and still takes audio/mpeg as before

   NODE_PATH=$(npm root -g) node tests/pcmstream.js
   No count is typed into this file. Read the counts off the run.
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const SRC = path.resolve(__dirname, '..', 'source.html');
let P = 0, F = 0;
const g = n => console.log('\n' + n);
const ok = (c, m) => { if (c) { P++; console.log('  ok    ' + m); } else { F++; console.log('  FAIL  ' + m); } };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  const pg = await browser.newPage();
  const errs = [];
  pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto('file://' + SRC);
  await pg.waitForFunction(() => typeof authPcmMedia === 'function' && typeof srcVoiceStreamMedia === 'function', null, { timeout: 20000 });

  g('FIRST, ODD, END, KEEP · a 0.8 s tone in odd sized chunks, the last held back');
  const r = await pg.evaluate(async () => {
    const n = 19200, pcm = new Uint8Array(n * 2), dv = new DataView(pcm.buffer);
    for (let i = 0; i < n; i++) dv.setInt16(i * 2, Math.round(Math.sin(i / 8) * 9000), true);
    const cuts = [7, 1001, 4003, 9001, 17999, 30000, pcm.length];
    let release; const gate = new Promise(res => { release = res; });
    let streamOpenAtPlaying = null, keptBlob = null, closed = 0;
    const stream = new ReadableStream({
      async start(c) {
        let at = 0;
        for (let k = 0; k < cuts.length; k++) {
          if (k === cuts.length - 1) await gate;
          c.enqueue(pcm.subarray(at, cuts[k])); at = cuts[k];
          await new Promise(res => setTimeout(res, 5));
        }
        c.close();
      }
    });
    const result = { stream, close() { closed++; }, format: 'pcm', keep(b) { keptBlob = b; } };
    const media = srcVoiceStreamMedia(result);
    const a = new Audio(); a.srcObject = media.srcObject; media.attach(a);
    const ev = { playing: 0, ended: 0, endedProp: null, failed: 0 };
    const t0 = performance.now(); let tPlay = 0, tEnd = 0;
    a.addEventListener('playing', () => { ev.playing++; tPlay = performance.now() - t0; streamOpenAtPlaying = true; setTimeout(release, 50); });
    a.addEventListener('ended', () => { ev.ended++; tEnd = performance.now() - t0; ev.endedProp = a.ended; });
    media.start(() => { ev.failed++; });
    await a.play().catch(() => {});
    for (let i = 0; i < 100 && !ev.ended; i++) await new Promise(res => setTimeout(res, 100));
    const bytes = keptBlob ? new Uint8Array(await keptBlob.arrayBuffer()) : null;
    return { ev, tPlay, tEnd, streamOpenAtPlaying, closed, kept: bytes && { len: bytes.length, riff: String.fromCharCode(...bytes.slice(0, 4)), same: bytes.length === 44 + pcm.length && bytes.slice(44).every((v, i) => v === pcm[i]) } };
  });
  ok(r.ev.playing >= 1, 'the element reports playing');
  ok(r.streamOpenAtPlaying === true && r.tPlay < r.tEnd, 'sound started before the stream was finished (' + Math.round(r.tPlay) + ' ms in, ended at ' + Math.round(r.tEnd) + ')');
  ok(r.ev.ended === 1 && r.ev.endedProp === true, 'ended fired once and the element reads ended');
  ok(r.ev.failed === 0, 'no failure reported');
  ok(r.kept && r.kept.riff === 'RIFF' && r.kept.same, 'the kept clip is a WAV holding exactly the bytes sent, across odd chunk boundaries');
  ok(r.closed >= 1, 'the transport was released');

  g('FAIL · a stream that errors');
  const f = await pg.evaluate(async () => {
    const stream = new ReadableStream({ start(c) { c.enqueue(new Uint8Array(4800)); setTimeout(() => c.error(new Error('x')), 30); } });
    const media = srcVoiceStreamMedia({ stream, close() {}, format: 'pcm' });
    const a = new Audio(); a.srcObject = media.srcObject; media.attach(a);
    let failed = 0, ended = 0; a.addEventListener('ended', () => ended++);
    media.start(() => { failed++; });
    await new Promise(res => setTimeout(res, 600));
    return { failed, ended };
  });
  ok(f.failed === 1 && f.ended === 0, 'the failure hook ran once and nothing ended');

  g('ROUTE · authVoiceStream reads the content type');
  const rt = await pg.evaluate(async () => {
    const real = window.fetch, out = {};
    VOICE_STREAM_CAP = { base: AUTH_API, at: 0, ready: true, rev: VOICE_STREAM_PCM_REV };
    let body = null;
    for (const type of ['audio/pcm; rate=24000; encoding=s16le', 'audio/mpeg', 'audio/wav']) {
      window.fetch = async (u, o) => { body = JSON.parse(o.body); return new Response(new Uint8Array([1, 0]), { status: 200, headers: { 'content-type': type } }); };
      const x = await authVoiceStream('Hi there.', 'peer', 'marin');
      out[type] = { ok: x.ok, format: x.format, delivery: body.delivery };
      if (x.close) x.close();
    }
    window.fetch = real;
    return out;
  });
  const pcm = rt['audio/pcm; rate=24000; encoding=s16le'];
  ok(pcm.ok && pcm.format === 'pcm' && pcm.delivery === 'voice-stream-pcm-1', 'audio/pcm is a stream, tagged pcm, asked for under the pcm revision');
  ok(rt['audio/mpeg'].ok && rt['audio/mpeg'].format === 'mp3', 'audio/mpeg is still a stream, tagged mp3');
  ok(!rt['audio/wav'].ok, 'anything else is still refused');
  ok(errs.length === 0, 'no page errors' + (errs.length ? ': ' + errs[0] : ''));

  await browser.close();
  console.log('\n' + P + ' passed, ' + F + ' failed');
  process.exit(F ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
