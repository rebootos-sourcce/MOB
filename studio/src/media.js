// Everything that touches a camera, a screen, a recording or a transcript.
// The thinking here is the desktop recorder's own tested routines (core/intel.js). Nothing here calls an AI model.
import * as I from './core/intel.js';

export function canCapture() { return !!(navigator.mediaDevices && window.MediaRecorder); }
export function pickMime() {
  const c = ['video/mp4;codecs=avc1,mp4a', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  return c.find(m => { try { return MediaRecorder.isTypeSupported(m); } catch (e) { return false; } }) || '';
}

// ---- capture quality ----
// What he asks the device for. The device answers with what it can really do, and that answer is what gets kept.
export const QUALITY = {
  standard: { label: 'Standard', hint: '720p, smaller files', w: 1280, h: 720, fps: 30 },
  high: { label: 'High', hint: '1080p at 30 frames', w: 1920, h: 1080, fps: 30 },
  max: { label: 'Highest', hint: 'up to 4K at 60 frames, large files', w: 3840, h: 2160, fps: 60 }
};
// Bits per second from the picture the device really delivers. A screen compresses better than a face.
export function bitrateFor(w, h, fps, mode) {
  const k = mode === 'screen' ? 0.12 : 0.16, cap = mode === 'screen' ? 25e6 : 40e6;
  return Math.round(Math.max(2.5e6, Math.min(cap, (w || 1280) * (h || 720) * (fps || 30) * k)));
}
// A voice to camera: no echo cancelling (nothing is playing back), no automatic gain (levelling happens after,
// where it can be undone), noise suppression on.
const VOICE = { echoCancellation: false, noiseSuppression: true, autoGainControl: false, channelCount: 1, sampleRate: 48000 };

// mode: 'camera' (camera and microphone) or 'screen' (screen, its own sound if shared, and the microphone).
export async function startCapture(mode, quality = 'high') {
  const q = QUALITY[quality] || QUALITY.high;
  let stream, extra = [], ac = null;
  if (mode === 'screen') {
    // Ask for the screen at its full size. Sharp text matters more than smooth motion.
    const scr = await navigator.mediaDevices.getDisplayMedia({
      video: { width: { ideal: quality === 'standard' ? 1920 : 3840 }, height: { ideal: quality === 'standard' ? 1080 : 2160 }, frameRate: { ideal: q.fps, max: 60 } },
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
    });
    scr.getVideoTracks().forEach(t => { try { t.contentHint = 'detail'; } catch (e) { /* older browser */ } });
    let mic = null;
    try { mic = await navigator.mediaDevices.getUserMedia({ audio: Object.assign({}, VOICE, { echoCancellation: scr.getAudioTracks().length > 0 }) }); } catch (e) { mic = null; }
    let audio = [];
    const sys = scr.getAudioTracks();
    if (sys.length && mic) {
      // Both the screen's sound and his voice: lay them into one track.
      const AC = window.AudioContext || window.webkitAudioContext;
      ac = new AC({ sampleRate: 48000 });
      const dest = ac.createMediaStreamDestination();
      ac.createMediaStreamSource(new MediaStream(sys)).connect(dest);
      ac.createMediaStreamSource(mic).connect(dest);
      audio = dest.stream.getAudioTracks();
    } else audio = sys.length ? sys : mic ? mic.getAudioTracks() : [];
    stream = new MediaStream([...scr.getVideoTracks(), ...audio]);
    extra = [scr, mic].filter(Boolean);
  } else {
    const want = { width: { ideal: q.w }, height: { ideal: q.h }, frameRate: { ideal: q.fps }, facingMode: 'user' };
    try { stream = await navigator.mediaDevices.getUserMedia({ video: want, audio: VOICE }); }
    catch (e) { if (e && e.name === 'NotAllowedError') throw e; stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true }); }
    stream.getVideoTracks().forEach(t => { try { t.contentHint = 'motion'; } catch (e) { /* older browser */ } });
  }
  const vt = stream.getVideoTracks()[0], st = vt && vt.getSettings ? vt.getSettings() : {};
  const got = { w: st.width || 0, h: st.height || 0, fps: Math.round(st.frameRate || q.fps) };
  const vbps = bitrateFor(got.w, got.h, got.fps, mode), abps = 192000;
  const mime = pickMime();
  const opts = { videoBitsPerSecond: vbps, audioBitsPerSecond: abps };
  if (mime) opts.mimeType = mime;
  const rec = new MediaRecorder(stream, opts);
  const chunks = [];
  rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  const t0 = performance.now();
  rec.start(1000);
  let stopped = null, onEnded = null;
  function stop() {
    if (stopped) return stopped;
    stopped = new Promise(res => {
      rec.onstop = () => {
        const ms = Math.round(performance.now() - t0);
        [stream, ...extra].forEach(s => s.getTracks().forEach(t => t.stop()));
        if (ac) ac.close();
        res({ blob: new Blob(chunks, { type: rec.mimeType || mime || 'video/webm' }), ms, mime: rec.mimeType || mime, w: got.w, h: got.h, fps: got.fps, vbps, abps, mode });
      };
      try { rec.stop(); } catch (e) { rec.onstop(); }
    });
    return stopped;
  }
  // If he ends the screen share from the browser's own bar, treat that as stop.
  stream.getVideoTracks().forEach(t => t.addEventListener('ended', () => { if (onEnded) onEnded(); }));
  return { stream, stop, mime, got, vbps, started: Date.now(), set onended(f) { onEnded = f; } };
}

// A recording made in the browser has no length written in it. This loads it so it can be scrubbed.
export function loadVideo(blob) {
  return new Promise((res, rej) => {
    const v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.preload = 'auto';
    v.src = URL.createObjectURL(blob);
    v.onerror = () => rej(new Error('This recording could not be opened.'));
    v.onloadedmetadata = () => {
      if (Number.isFinite(v.duration)) return res(v);
      v.currentTime = 1e7;
      v.ontimeupdate = () => { v.ontimeupdate = null; v.currentTime = 0; res(v); };
    };
  });
}
function seek(v, t) { return new Promise(res => { v.onseeked = () => { v.onseeked = null; res(); }; v.currentTime = t; }); }
// Real frames from his own recording, as small pictures, for thumbnails.
export async function grabFrames(blob, durMs, n = 4) {
  const v = await loadVideo(blob);
  const d = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : durMs / 1000;
  const w = 480, h = Math.round(w * (v.videoHeight || 9) / (v.videoWidth || 16));
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const cx = cv.getContext('2d'), out = [];
  for (let i = 0; i < n; i++) {
    await seek(v, d * (i + 1) / (n + 1));
    cx.drawImage(v, 0, 0, w, h);
    out.push({ at: Math.round(d * (i + 1) / (n + 1) * 1000), url: cv.toDataURL('image/jpeg', 0.72) });
  }
  URL.revokeObjectURL(v.src);
  return out;
}

// ---- transcript ----
// Words typed or pasted have no timing, so they are spread evenly over the recording. Marked as estimated.
export function wordsFromText(text, durMs) {
  const w = (text || '').split(/\s+/).filter(Boolean);
  if (!w.length) return [];
  const each = Math.max(0.12, (durMs / 1000) / w.length);
  return w.map((x, i) => ({ word: x, start: +(i * each).toFixed(3), end: +(i * each + each * 0.85).toFixed(3) }));
}
function stamp(s) { const m = s.trim().replace(',', '.').split(':').map(Number); return m.length === 3 ? m[0] * 3600 + m[1] * 60 + m[2] : m[0] * 60 + m[1]; }
// A caption file (.srt or .vtt) carries real timing per line. Words are spread inside each line.
export function wordsFromCaptionFile(text) {
  const out = [];
  (text || '').replace(/\r/g, '').split(/\n\n+/).forEach(block => {
    const lines = block.split('\n').filter(Boolean);
    const ti = lines.findIndex(l => l.includes('-->'));
    if (ti < 0) return;
    const [a, b] = lines[ti].split('-->').map(x => stamp(x.trim().split(' ')[0]));
    const w = lines.slice(ti + 1).join(' ').replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean);
    if (!w.length || !(b > a)) return;
    const each = (b - a) / w.length;
    w.forEach((x, i) => out.push({ word: x, start: +(a + i * each).toFixed(3), end: +(a + (i + 1) * each).toFixed(3) }));
  });
  return out;
}
// Transcription on his own machine, in the page. Same model the desktop recorder uses.
// WRITTEN, NOT YET RUN: it needs the page hosted and a model download of about 150MB on first use.
export async function transcribeOnDevice(blob, onStep) {
  onStep && onStep('Loading the model. The first time, this downloads about 150MB.');
  const { pipeline } = await import('https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2');
  const asr = await pipeline('automatic-speech-recognition', 'Xenova/whisper-base.en');
  onStep && onStep('Reading the sound.');
  const AC = window.AudioContext || window.webkitAudioContext;
  const ac = new AC({ sampleRate: 16000 });
  const buf = await ac.decodeAudioData(await blob.arrayBuffer());
  let data = buf.getChannelData(0);
  if (buf.numberOfChannels > 1) { const r = buf.getChannelData(1); const m = new Float32Array(data.length); for (let i = 0; i < m.length; i++) m[i] = (data[i] + r[i]) / 2; data = m; }
  ac.close();
  onStep && onStep('Transcribing. This runs on your machine.');
  const res = await asr(data, { chunk_length_s: 30, stride_length_s: 5, return_timestamps: 'word' });
  return (res.chunks || []).filter(c => c.timestamp && c.timestamp[0] != null)
    .map(c => ({ word: c.text.trim(), start: c.timestamp[0], end: c.timestamp[1] == null ? c.timestamp[0] + 0.3 : c.timestamp[1] }));
}

// ---- the lanes' real work ----
function mergeRanges(r) {
  const s = [...r].sort((a, b) => a.start_ms - b.start_ms), out = [];
  for (const x of s) { const l = out[out.length - 1]; if (l && x.start_ms <= l.end_ms) l.end_ms = Math.max(l.end_ms, x.end_ms); else out.push({ ...x }); }
  return out;
}
export function buildEdit(words, durMs) {
  const fillers = I.detectFillers(words), silences = I.detectSilences(words, durMs);
  const cuts = mergeRanges([...fillers, ...silences]);
  return {
    cuts: { fillers: fillers.length, silences: silences.length, list: cuts, savedMs: cuts.reduce((s, c) => s + (c.end_ms - c.start_ms), 0) },
    captions: I.formCaptions(words),
    chapters: I.detectChapters(words, durMs)
  };
}
function vttTime(ms) { const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60, r = ms % 1000; return [h, m, s].map(x => String(x).padStart(2, '0')).join(':') + '.' + String(r).padStart(3, '0'); }
export function toVtt(captions) { return 'WEBVTT\n\n' + (captions || []).map((c, i) => `${i + 1}\n${vttTime(c.start_ms)} --> ${vttTime(c.end_ms)}\n${c.text}`).join('\n\n') + '\n'; }

// Suggested segments and shorts: the highest scoring stretches of talk that do not overlap.
// The score is the desktop routine's own. It measures pace and word mix, not meaning.
function topWindows(sorted, durMs, lenMs, count, taken) {
  const step = Math.max(1000, Math.round(lenMs / 4)), cand = [];
  for (let t = 0; t + lenMs <= durMs; t += step) cand.push({ from: t, to: t + lenMs, score: I.scoreWindow(sorted, t, t + lenMs) });
  cand.sort((a, b) => b.score - a.score);
  const pick = [];
  for (const c of cand) {
    if (pick.length >= count) break;
    if (c.score <= 0) break;
    if ([...pick, ...taken].some(x => c.from < x.to && x.from < c.to)) continue;
    pick.push(c);
  }
  return pick.sort((a, b) => a.from - b.from);
}
export function suggestClips(words, durMs, kind) {
  const sorted = [...words].sort((a, b) => a.start - b.start), out = [];
  const shortLen = Math.min(55000, Math.max(5000, Math.round(durMs * 0.12)));
  const shorts = topWindows(sorted, durMs, shortLen, 3, []);
  const segLen = Math.min(120000, Math.max(8000, Math.round(durMs * 0.22)));
  const segs = kind === 1 ? [] : topWindows(sorted, durMs, segLen, 2, []);
  segs.forEach((s, i) => out.push({ name: 'Segment ' + 'AB'[i], type: 'segment', from: s.from, to: s.to, score: s.score, on: true }));
  shorts.forEach((s, i) => out.push({ name: 'Short ' + (i + 1), type: 'short', from: s.from, to: s.to, score: s.score, on: true }));
  return out;
}
function sentences(words) {
  const out = []; let cur = [];
  words.forEach(w => { cur.push(w); if (/[.!?]$/.test(w.word)) { out.push(cur); cur = []; } });
  if (cur.length) out.push(cur);
  return out.map(s => ({ text: s.map(w => w.word).join(' '), start: s[0].start * 1000, end: s[s.length - 1].end * 1000 }));
}
// Title A is his own idea line. Title B is the highest scoring sentence he actually said.
export function buildPackage(p, campName) {
  const text = (p.words || []).map(w => w.word).join(' ');
  const tags = text ? I.extractHashtags(text).map(h => h.tag) : [];
  const base = p.idea || p.desc || 'Untitled';
  let said = '';
  if (text) {
    const kw = new Set(tags.map(t => t.replace('#', '')));
    const best = sentences(p.words).filter(s => s.text.split(' ').length >= 4)
      .map(s => ({ s, e: I.scoreSegmentEnergy(s.text, s.start, s.end, kw).energy })).sort((a, b) => b.e - a.e)[0];
    if (best) said = best.s.text.replace(/[.!?]+$/, '');
  }
  const titleA = base.slice(0, 100);
  const titleB = (said || 'Before you try this: ' + base.charAt(0).toLowerCase() + base.slice(1)).slice(0, 100);
  const descr = base + '. Part of the series: ' + (campName || 'this campaign') + '.';
  return { titleA, titleB, descr, tags };
}
export function buildVariants(p) {
  return I.generateVariants({
    title: p.titlePick ? p.titleB : p.titleA, description: p.descr,
    hashtags_json: JSON.stringify(p.tags || []), chapters_json: JSON.stringify(p.chapters || [])
  });
}

// ---- automatic balancing ----
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const dB = x => 20 * Math.log10(Math.max(x, 1e-9));
// Measure how loud the take is, and work out how far to move it. Target is about -20 dB average for speech,
// which lands near the -16 loudness the desktop recorder levels to. Nothing is changed here: the move is
// applied when the video is rendered, with a limiter so no peak clips.
export async function analyzeSound(blob) {
  const AC = window.AudioContext || window.webkitAudioContext;
  const ac = new AC({ sampleRate: 8000 }); // low rate keeps a long take small in memory. Loudness does not need more.
  try {
    const buf = await ac.decodeAudioData(await blob.arrayBuffer());
    const d = buf.getChannelData(0), win = 800; // tenth of a second
    let peak = 0, sum = 0, n = 0; const loud = [];
    for (let i = 0; i + win <= d.length; i += win) {
      let e = 0; for (let j = i; j < i + win; j++) { const x = d[j]; e += x * x; const ax = x < 0 ? -x : x; if (ax > peak) peak = ax; }
      loud.push(e / win);
    }
    // Leave the quiet gaps out of the average, so pauses do not drag the measure down.
    const top = [...loud].sort((x, y) => y - x), gate = (top[Math.floor(top.length * 0.1)] || 0) * 0.01;
    loud.forEach(e => { if (e > gate) { sum += e; n++; } });
    if (!n || peak < 1e-4) return { silent: true, rmsDb: -90, peakDb: -90, gainDb: 0 };
    const rmsDb = dB(Math.sqrt(sum / n)), peakDb = dB(peak);
    return { silent: false, rmsDb: +rmsDb.toFixed(1), peakDb: +peakDb.toFixed(1), gainDb: +clamp(-20 - rmsDb, -12, 20).toFixed(1) };
  } finally { ac.close(); }
}
// Look at frames across the take and set brightness, contrast and warmth so the picture sits in a normal range.
// Returns dial values (0 to 100, 50 is untouched) and what was measured.
export async function autoBalance(blob, durMs, n = 6) {
  const v = await loadVideo(blob);
  const d = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : durMs / 1000;
  const w = 96, h = 54, cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  let R = 0, G = 0, B = 0, L = 0, L2 = 0, N = 0;
  for (let i = 0; i < n; i++) {
    await seek(v, d * (i + 0.5) / n);
    cx.drawImage(v, 0, 0, w, h);
    const px = cx.getImageData(0, 0, w, h).data;
    for (let j = 0; j < px.length; j += 4) {
      const r = px[j] / 255, g = px[j + 1] / 255, b = px[j + 2] / 255, l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      R += r; G += g; B += b; L += l; L2 += l * l; N++;
    }
  }
  URL.revokeObjectURL(v.src);
  const mean = L / N, std = Math.sqrt(Math.max(0, L2 / N - mean * mean)), rb = (R / N) / Math.max(1e-6, B / N);
  const bright = clamp(0.46 / Math.max(mean, 0.02), 0.75, 1.45), contrast = clamp(0.2 / Math.max(std, 0.02), 0.85, 1.3);
  // Blue cast (rb below 1) wants warmth. Warm cast (rb above 1) wants cooling. Small casts are left alone.
  // Kept gentle on purpose: a red wall is not a colour cast, so the correction is capped.
  const cast = Math.abs(rb - 1) < 0.08 ? 0 : clamp((1 - rb) * 30, -15, 15);
  return {
    dial: { b: Math.round(clamp((bright - 0.5) * 100, 0, 100)), c: Math.round(clamp((contrast - 0.5) * 100, 0, 100)), w: Math.round(clamp(50 + cast, 0, 100)) },
    measured: { brightness: +mean.toFixed(3), spread: +std.toFixed(3), redToBlue: +rb.toFixed(3) }
  };
}
export function lookFilter(dial) {
  return 'brightness(' + (0.5 + dial.b / 100).toFixed(2) + ') contrast(' + (0.5 + dial.c / 100).toFixed(2) + ') sepia(' + Math.max(0, (dial.w - 50) / 100).toFixed(2) + ') hue-rotate(' + Math.min(0, (dial.w - 50) * 0.3).toFixed(0) + 'deg)';
}

// ---- rendering ----
// The stretches to keep: everything that is not a cut, inside an optional window.
export function keepRanges(cuts, durMs, from = 0, to = durMs) {
  const out = []; let t = from;
  [...(cuts || [])].sort((a, b) => a.start_ms - b.start_ms).forEach(c => {
    if (c.end_ms <= from || c.start_ms >= to) return;
    if (c.start_ms > t) out.push({ from: t, to: Math.min(c.start_ms, to) });
    t = Math.max(t, c.end_ms);
  });
  if (t < to) out.push({ from: t, to });
  return out.filter(r => r.to - r.from >= 80);
}
const even = x => Math.max(2, Math.round(x / 2) * 2);
// Where to cut the picture from, and how big the result is. 'vertical' is 9 by 16 for shorts.
export function frameFor(sw, sh, shape, x = 50) {
  if (shape === 'vertical') {
    const sWd = Math.min(sw, sh * 9 / 16), h = even(Math.min(1920, sh)), w = even(h * 9 / 16);
    return { sx: (sw - sWd) * clamp(x, 0, 100) / 100, sy: 0, sw: sWd, sh, w, h };
  }
  const k = Math.min(1, 1920 / sw, 1920 / sh);
  return { sx: 0, sy: 0, sw, sh, w: even(sw * k), h: even(sh * k) };
}
function drawCaption(cx, w, h, text) {
  const size = Math.round(h * (w < h ? 0.034 : 0.05)), pad = size * 0.5, maxW = w * 0.86;
  cx.font = '600 ' + size + 'px system-ui, -apple-system, "Segoe UI", sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
  const words = text.split(' '), lines = []; let cur = '';
  words.forEach(wd => { const t = cur ? cur + ' ' + wd : wd; if (cx.measureText(t).width > maxW && cur) { lines.push(cur); cur = wd; } else cur = t; });
  if (cur) lines.push(cur);
  const lh = size * 1.3, base = h * (w < h ? 0.78 : 0.88) - (lines.length - 1) * lh;
  lines.forEach((ln, i) => {
    const y = base + i * lh, tw = cx.measureText(ln).width;
    cx.fillStyle = 'rgba(0,0,0,0.72)'; cx.fillRect(w / 2 - tw / 2 - pad, y - lh / 2, tw + pad * 2, lh);
    cx.fillStyle = '#fff'; cx.fillText(ln, w / 2, y);
  });
}
// Play the kept stretches into a new recording: cuts applied, sound levelled, look baked in, captions drawn on,
// reframed if asked. It runs at the speed of playback, so a 10 minute cut takes about 10 minutes.
// o: { keep:[{from,to}], shape, x, filter, captions, gainDb, level }
export async function renderVideo(blob, o, onProgress) {
  const v = await loadVideo(blob);
  v.muted = false; v.volume = 1;
  const f = frameFor(v.videoWidth || 1280, v.videoHeight || 720, o.shape, o.x);
  const cv = document.createElement('canvas'); cv.width = f.w; cv.height = f.h;
  const cx = cv.getContext('2d');
  const AC = window.AudioContext || window.webkitAudioContext, ac = new AC({ sampleRate: 48000 });
  try { await ac.resume(); } catch (e) { /* starts on its own in most browsers */ }
  const src = ac.createMediaElementSource(v), dest = ac.createMediaStreamDestination();
  let node = src;
  if (o.level !== false) {
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -24; comp.knee.value = 12; comp.ratio.value = 3; comp.attack.value = 0.005; comp.release.value = 0.2;
    const gain = ac.createGain(); gain.gain.value = Math.pow(10, (o.gainDb || 0) / 20);
    const limit = ac.createDynamicsCompressor(); limit.threshold.value = -1.5; limit.knee.value = 0; limit.ratio.value = 20; limit.attack.value = 0.001; limit.release.value = 0.08;
    src.connect(comp); comp.connect(gain); gain.connect(limit); node = limit;
  }
  node.connect(dest);
  const fps = 30, vbps = bitrateFor(f.w, f.h, fps, 'camera');
  const stream = new MediaStream([...cv.captureStream(fps).getVideoTracks(), ...dest.stream.getAudioTracks()]);
  const mime = pickMime(), opts = { videoBitsPerSecond: vbps, audioBitsPerSecond: 192000 }; if (mime) opts.mimeType = mime;
  const rec = new MediaRecorder(stream, opts), chunks = [];
  rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  const caps = o.captions || null;
  function draw() {
    cx.filter = o.filter || 'none';
    cx.drawImage(v, f.sx, f.sy, f.sw, f.sh, 0, 0, f.w, f.h);
    cx.filter = 'none';
    if (caps) { const t = v.currentTime * 1000, c = caps.find(k => t >= k.start_ms && t <= k.end_ms); if (c) drawCaption(cx, f.w, f.h, c.text); }
  }
  const total = o.keep.reduce((a, r) => a + (r.to - r.from), 0) || 1; let doneMs = 0;
  function playTo(end) {
    return new Promise(res => {
      let live = true;
      const finish = () => { if (!live) return; live = false; clearInterval(iv); res(); };
      const tick = () => { if (!live) return; draw(); if (v.currentTime >= end || v.ended) return finish(); if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(tick); };
      // The timer is the fallback where frame callbacks are missing or paused in a hidden tab.
      const iv = setInterval(() => { if (!v.requestVideoFrameCallback) draw(); if (v.currentTime >= end || v.ended) finish(); }, 1000 / 60);
      if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(tick);
    });
  }
  rec.start(1000); rec.pause();
  const t0 = performance.now();
  for (const r of o.keep) {
    await seek(v, r.from / 1000); draw();
    rec.resume(); await v.play();
    await playTo(r.to / 1000);
    rec.pause(); v.pause();
    doneMs += r.to - r.from; onProgress && onProgress(doneMs / total);
  }
  const out = await new Promise(res => { rec.onstop = () => res(new Blob(chunks, { type: rec.mimeType || mime || 'video/webm' })); rec.resume(); rec.stop(); });
  stream.getTracks().forEach(t => t.stop()); ac.close(); URL.revokeObjectURL(v.src);
  return { blob: out, ms: Math.round(total), w: f.w, h: f.h, mime: out.type, tookMs: Math.round(performance.now() - t0) };
}
