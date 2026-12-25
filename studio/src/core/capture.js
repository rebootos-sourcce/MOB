// The capture maths. No screen, no devices, no storage: runs in the browser and in node.
// Sizes, positions and marker times follow the desktop recorder. Positions are kept as fractions of the picture,
// so one choice holds for a phone held upright and for a wide screen.
import { SIZES } from './shapes.js';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const even = x => Math.max(2, Math.round(x / 2) * 2);

export const MODES = ['screencam', 'screen', 'camera', 'audio'];
export const usesScreen = m => m === 'screencam' || m === 'screen';
export const usesCamera = m => m === 'screencam' || m === 'camera';

// Bits per pixel per frame, the desktop recorder's three presets.
export const FACTOR = { high: 0.12, balanced: 0.08, small: 0.05 };
export const AUDIO_BPS = 160000;
export const videoBitrate = (w, h, fps, q) => Math.round(w * h * fps * (FACTOR[q] || FACTOR.high));

// res: '720', '1080' or 'native'. It caps the short side, so an upright picture is treated like a wide one.
export function outputSize(sw, sh, res) {
  const k = res === 'native' ? 1 : Math.min(1, Number(res) / Math.min(sw, sh));
  return { w: even(sw * k), h: even(sh * k) };
}

// Formats, best known first. Only the ones the browser says yes to are ever listed.
// No WebM H.264 or H.265: browsers that claim them write a Matroska file, and MP4 already carries both.
const FORMATS = [
  ['mp4-h264', 'MP4 H.264', 'mp4', ['video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4;codecs=avc1.640034,mp4a.40.2', 'video/mp4;codecs=avc1,opus']],
  ['mp4-h265', 'MP4 H.265', 'mp4', ['video/mp4;codecs=hvc1,mp4a.40.2', 'video/mp4;codecs=hvc1.1.6.L153.B0,mp4a.40.2', 'video/mp4;codecs=hvc1,opus']],
  ['mp4-av1', 'MP4 AV1', 'mp4', ['video/mp4;codecs=av01,mp4a.40.2', 'video/mp4;codecs=av01.0.12M.08,mp4a.40.2', 'video/mp4;codecs=av01,opus']],
  ['mp4-vp9', 'MP4 VP9', 'mp4', ['video/mp4;codecs=vp09.00.51.08,opus', 'video/mp4;codecs=vp9,opus']],
  ['webm-vp9', 'WebM VP9', 'webm', ['video/webm;codecs=vp9,opus']],
  ['webm-av1', 'WebM AV1', 'webm', ['video/webm;codecs=av01,opus', 'video/webm;codecs=av1,opus']],
  ['webm-vp8', 'WebM VP8', 'webm', ['video/webm;codecs=vp8,opus']]
];
export function listFormats(supported) {
  const out = [];
  for (const [id, label, ext, mimes] of FORMATS) {
    const mime = mimes.find(m => { try { return supported(m); } catch (e) { return false; } });
    if (mime) out.push({ id, label, ext, mime });
  }
  return out;
}
export const chooseFormat = (list, id) => list.find(f => f.id === id) || list[0] || null;

// ---- where the camera sits ----
// box: { x, y } is the centre as a fraction of the picture, s is the shape's short side as a fraction of the picture's short side.
export const MIN_S = 0.08, MAX_S = 0.95, MARGIN = 32 / 1080;
export const PRESETS = {
  screencam: { S: SIZES.small / 1080, M: SIZES.medium / 1080, L: SIZES.large / 1080 }, // the desktop sizes on a 1080 screen
  camera: { S: 0.5, M: 0.68, L: 0.9 } // the camera is the whole picture here, so it starts much bigger
};
export function bubbleRect(box, aspect, W, H) {
  const s = box.s * Math.min(W, H);
  let w = aspect >= 1 ? s * aspect : s, h = aspect >= 1 ? s : s / aspect;
  const k = Math.min(1, W / w, H / h); w *= k; h *= k;
  return { x: clamp(box.x * W - w / 2, 0, W - w), y: clamp(box.y * H - h / 2, 0, H - h), w, h };
}
// Pull the stored centre back to where the shape really is.
export function clampBox(box, aspect, W, H) {
  const r = bubbleRect(box, aspect, W, H);
  return { x: (r.x + r.w / 2) / W, y: (r.y + r.h / 2) / H, s: box.s };
}
export const resizeBox = (box, s) => ({ x: box.x, y: box.y, s: clamp(s, MIN_S, MAX_S) });
export function cornerBox(corner, box, aspect, W, H) {
  const r = bubbleRect(box, aspect, W, H), m = MARGIN * Math.min(W, H);
  const x = corner[1] === 'l' ? m + r.w / 2 : W - m - r.w / 2, y = corner[0] === 't' ? m + r.h / 2 : H - m - r.h / 2;
  return clampBox({ x: x / W, y: y / H, s: box.s }, aspect, W, H);
}
export function snapBox(box, aspect, W, H, near = 0.04) {
  for (const c of ['tl', 'tr', 'bl', 'br']) { const k = cornerBox(c, box, aspect, W, H); if (Math.hypot(k.x - box.x, k.y - box.y) <= near) return k; }
  return box;
}

// ---- region crop ----
export function normRect(a, b, min = 0.05) {
  const x0 = clamp(Math.min(a.x, b.x), 0, 1), x1 = clamp(Math.max(a.x, b.x), 0, 1), y0 = clamp(Math.min(a.y, b.y), 0, 1), y1 = clamp(Math.max(a.y, b.y), 0, 1);
  const r = v => +v.toFixed(4);
  return x1 - x0 < min || y1 - y0 < min ? null : { x: r(x0), y: r(y0), w: r(x1 - x0), h: r(y1 - y0) };
}
export function cropSource(crop, sw, sh) {
  const c = crop || { x: 0, y: 0, w: 1, h: 1 };
  return { sx: Math.round(c.x * sw), sy: Math.round(c.y * sh), sw: Math.round(c.w * sw), sh: Math.round(c.h * sh) };
}

// ---- the floating window ----
// A whole shared screen captures the floating window too, so the camera is only shown in it when it cannot be
// recorded twice: camera only, or a single window or tab being shared.
export const floatShowsCamera = (surface, mode) => mode === 'camera' || (mode === 'screencam' && (surface === 'window' || surface === 'browser'));

// ---- turning the camera ----
export const nextRotation = r => ((r || 0) + 90) % 360;
export const rotatedSize = (w, h, rot) => rot % 180 ? { w: h, h: w } : { w, h };
// Size to draw the source at, inside a frame already turned by rot, so it covers a boxW x boxH box.
export function coverSize(sw, sh, boxW, boxH, rot) {
  const b = rotatedSize(boxW, boxH, rot), k = Math.max(b.w / sw, b.h / sh);
  return { dw: sw * k, dh: sh * k };
}

// ---- devices ----
// Ids can change between visits, so the name is kept too. A missing device falls back to the default and says so.
export function pickDevice(list, id, label) {
  if (!id && !label) return { id: '', missing: false };
  const hit = list.find(d => d.deviceId === id) || (label ? list.find(d => d.label === label) : null);
  return hit ? { id: hit.deviceId, missing: false } : { id: '', missing: true };
}

// ask() for a stream, but do not wait for ever: give up after ms, ask once more, then fail. A stream that turns
// up after it was given up on is closed, so no camera light is left on. ms 0 means wait as long as it takes.
export async function patient(ask, ms, tries = 2) {
  if (!ms) return ask();
  for (let i = 1; ; i++) {
    let gone = false, timer;
    const got = ask();
    got.then(s => { if (gone) s.getTracks().forEach(t => t.stop()); }, () => {});
    const out = await Promise.race([got, new Promise(res => { timer = setTimeout(() => res(null), ms); })]).finally(() => clearTimeout(timer));
    if (out) return out;
    gone = true;
    if (i >= tries) throw Object.assign(new Error('The camera or mic did not answer.'), { name: 'TimeoutError' });
  }
}

// ---- settings ----
// S.quality is the old single choice (standard, high, max). It is now the bitrate preset (high, balanced, small).
export function settings(S) {
  const old = S.quality;
  const d = {
    mode: '', res: old === 'standard' ? '720' : old === 'max' ? 'native' : '1080', fps: old === 'max' ? 60 : 30, format: '', countdown: 3,
    shape: 'circle', solo: 'full', ring: true, mirror: true, mirrorBack: false, flipV: false, rot: 0, hidden: false,
    bubble: { x: 0.86, y: 0.8, s: PRESETS.screencam.M }, soloBox: { x: 0.5, y: 0.5, s: PRESETS.camera.M },
    camId: '', camLabel: '', micId: '', micLabel: '', facing: 'user', crop: null
  };
  S.cap = Object.assign(d, S.cap);
  if (!FACTOR[S.quality]) S.quality = 'high';
  return S.cap;
}

// ---- the take ----
export function clock(now = () => performance.now()) {
  const t0 = now(); let held = 0, at = null;
  return {
    pause() { if (at == null) at = now(); },
    resume() { if (at != null) { held += now() - at; at = null; } },
    ms() { return Math.round((at == null ? now() : at) - t0 - held); }
  };
}
export function mergeRanges(r) {
  const out = [];
  for (const x of [...r].sort((a, b) => a.start_ms - b.start_ms)) { const l = out[out.length - 1]; if (l && x.start_ms <= l.end_ms) l.end_ms = Math.max(l.end_ms, x.end_ms); else out.push({ ...x }); }
  return out;
}
// His own chapter marks win over a found boundary within ten seconds of them.
export function chaptersWithMarkers(found, markers) {
  const mine = (markers || []).filter(m => m.type === 'chapter').map(m => m.at);
  if (!mine.length) return found || [];
  const kept = (found || []).filter(c => c.start_ms === 0 || !mine.some(t => Math.abs(t - c.start_ms) < 10000));
  const all = kept.concat(mine.map(t => ({ start_ms: t, title: '', score: 0, marked: true }))).sort((a, b) => a.start_ms - b.start_ms);
  return all.map((c, i) => Object.assign({}, c, { title: i === 0 && c.start_ms === 0 ? 'Introduction' : 'Part ' + (i + 1) }));
}
// The desktop rule for "scratch that": from the start of the line being said to the mark, never back past the mark before.
export function retakeCuts(markers, lines) {
  const marks = (markers || []).filter(m => m.type === 'retake').sort((a, b) => a.at - b.at), out = [];
  marks.forEach((m, i) => {
    const floor = i ? marks[i - 1].at : 0;
    let seg = (lines || []).find(s => s.start_ms <= m.at && m.at <= s.end_ms);
    if (!seg) { const before = (lines || []).filter(s => s.end_ms <= m.at); seg = before[before.length - 1]; }
    if (!seg) return;
    const from = Math.max(floor, seg.start_ms);
    if (from < m.at) out.push({ start_ms: from, end_ms: m.at });
  });
  return out;
}
