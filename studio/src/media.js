// Everything that touches a camera, a screen, a recording or a transcript.
// The thinking here is the desktop recorder's own tested routines (core/intel.js). Nothing here calls an AI model.
import * as I from './core/intel.js';

export function canCapture() { return !!(navigator.mediaDevices && window.MediaRecorder); }
export function pickMime() {
  const c = ['video/mp4;codecs=avc1,mp4a', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  return c.find(m => { try { return MediaRecorder.isTypeSupported(m); } catch (e) { return false; } }) || '';
}

// mode: 'camera' (camera and microphone) or 'screen' (screen with the microphone laid over it).
export async function startCapture(mode) {
  let stream, extra = [];
  if (mode === 'screen') {
    const scr = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
    let mic = null;
    try { mic = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { mic = null; }
    stream = new MediaStream([...scr.getVideoTracks(), ...(mic ? mic.getAudioTracks() : [])]);
    extra = [scr, mic].filter(Boolean);
  } else {
    stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
  }
  const mime = pickMime();
  const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
  const chunks = [];
  rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  const t0 = performance.now();
  rec.start(1000);
  let stopped = null;
  function stop() {
    if (stopped) return stopped;
    stopped = new Promise(res => {
      rec.onstop = () => {
        const ms = Math.round(performance.now() - t0);
        [stream, ...extra].forEach(s => s.getTracks().forEach(t => t.stop()));
        res({ blob: new Blob(chunks, { type: rec.mimeType || mime || 'video/webm' }), ms, mime: rec.mimeType || mime });
      };
      try { rec.stop(); } catch (e) { rec.onstop(); }
    });
    return stopped;
  }
  // If he ends the screen share from the browser's own bar, treat that as stop.
  stream.getVideoTracks().forEach(t => t.addEventListener('ended', () => { if (onEnded) onEnded(); }));
  let onEnded = null;
  return { stream, stop, mime, started: Date.now(), set onended(f) { onEnded = f; } };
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
