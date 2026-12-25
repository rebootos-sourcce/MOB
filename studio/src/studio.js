// The live studio: camera, mic and shared screen drawn onto one canvas. That canvas is the preview and it is
// what gets recorded, so what he sees is what he keeps. Follows recorder/src/renderer/recorder/recorder.js.
import * as C from './core/capture.js';
import { SHAPES, RING_COLOR, ringWidth } from './core/shapes.js';

const md = typeof navigator !== 'undefined' ? navigator.mediaDevices : null;
const AC = typeof window !== 'undefined' ? window.AudioContext || window.webkitAudioContext : null;
export const can = {
  record: !!(md && window.MediaRecorder && HTMLCanvasElement.prototype.captureStream),
  screen: !!(md && md.getDisplayMedia),
  pip: typeof window !== 'undefined' && 'documentPictureInPicture' in window
};
export const formats = () => can.record ? C.listFormats(m => MediaRecorder.isTypeSupported(m)) : [];
// A voice to camera: nothing is playing back, and levelling happens after, where it can be undone.
const VOICE = { echoCancellation: false, noiseSuppression: true, autoGainControl: false, channelCount: 1, sampleRate: 48000 };

export const canvas = document.createElement('canvas');
canvas.width = 1280; canvas.height = 720; canvas.className = 'view';
canvas.setAttribute('aria-label', 'Live preview. This is what gets recorded.');

export const X = {
  active: false, cam: null, mic: null, screen: null, remote: null,
  cams: [], mics: [], error: '', camNote: '', micNote: '', note: '', muted: false,
  counting: 0, rec: null, level: 0, cropping: false
};
let env = { state: () => null, changed() {}, ended() {}, tick() {} };
export function init(e) {
  env = e;
  if (md && md.addEventListener) md.addEventListener('devicechange', async () => { if (!X.active) return; failed = {}; await refresh(); await sync(); env.changed(); });
  // Sound only runs once he has touched the page.
  document.addEventListener('pointerdown', () => { if (ac && ac.state === 'suspended') ac.resume().catch(() => {}); }, true);
}
const cfg = () => env.state().cap;
export function mode() {
  const m = cfg().mode;
  if (!m) return can.screen ? 'screencam' : 'camera';
  return C.usesScreen(m) && !can.screen ? 'camera' : m;
}

// ---- devices ----
const host = document.createElement('div'); host.className = 'media-host'; host.setAttribute('aria-hidden', 'true');
function source(stream, track) {
  const s = { stream, track, video: null, frame: null, reader: null, copy: null };
  if (track.kind !== 'video') return s;
  // Frames straight off the track keep coming while the tab is hidden. Phones have no screen to leave for, and
  // the video element turns their frames the right way up, so they use that.
  if (can.screen && window.MediaStreamTrackProcessor) {
    try {
      s.copy = track.clone();
      s.reader = new MediaStreamTrackProcessor({ track: s.copy }).readable.getReader();
      const reader = s.reader;
      (async () => { for (;;) { const { done, value } = await reader.read(); if (done) break; if (s.reader !== reader) { value.close(); break; } if (s.frame) s.frame.close(); s.frame = value; } })().catch(() => {});
    } catch (e) { s.reader = null; }
  }
  const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.autoplay = true; v.setAttribute('playsinline', '');
  v.srcObject = new MediaStream([track]); host.appendChild(v); v.play().catch(() => {}); s.video = v;
  v.addEventListener('loadedmetadata', () => { draw(); env.changed(); }, { once: true });
  return s;
}
function drop(s, stop) {
  if (!s) return;
  if (s.reader) { s.reader.cancel().catch(() => {}); s.reader = null; }
  // the copy the reader works on holds the device too: left running, the camera light stays on
  if (s.copy) { s.copy.stop(); s.copy = null; }
  if (s.frame) { s.frame.close(); s.frame = null; }
  if (s.video) { s.video.srcObject = null; s.video.remove(); }
  if (stop !== false) s.stream.getTracks().forEach(t => t.stop());
}
const size = s => !s ? null : s.frame ? { w: s.frame.displayWidth, h: s.frame.displayHeight } : s.video && s.video.videoWidth ? { w: s.video.videoWidth, h: s.video.videoHeight } : null;
const image = s => s.frame || s.video;
export const camSize = () => size(X.cam);

export async function refresh() {
  if (!md || !md.enumerateDevices) return;
  const all = await md.enumerateDevices();
  X.cams = all.filter(d => d.kind === 'videoinput'); X.mics = all.filter(d => d.kind === 'audioinput');
}
// What to ask for, given what he picked and what is plugged in now.
function wantCam() {
  const c = cfg();
  if (c.camId === 'phone' && X.remote) return { key: 'phone:' + X.remote.id, remote: true };
  const known = X.cams.some(d => d.label);
  const pick = c.camId === 'phone' ? { id: '', missing: true } : C.pickDevice(X.cams, c.camId, c.camLabel);
  const id = known ? pick.id : c.camId === 'phone' ? '' : c.camId;
  const dim = c.res === '720' ? [1280, 720] : c.res === '1080' ? [1920, 1080] : [4096, 2160];
  // Behind a screen the camera is a small inset, so 720p is plenty.
  const [w, h] = mode() === 'screencam' ? [1280, 720] : dim;
  const video = { width: { ideal: w }, height: { ideal: h }, frameRate: { ideal: c.fps }, resizeMode: { ideal: 'none' } };
  if (id) video.deviceId = known ? { exact: id } : { ideal: id }; else video.facingMode = c.facing;
  return { key: [id, id ? '' : c.facing, w, c.fps].join('|'), video, missing: known && pick.missing };
}
function wantMic() {
  const c = cfg(), known = X.mics.some(d => d.label), pick = C.pickDevice(X.mics, c.micId, c.micLabel);
  const id = known ? pick.id : c.micId;
  const audio = Object.assign({}, VOICE, { echoCancellation: !!(X.screen && X.screen.stream.getAudioTracks().length) });
  if (id) audio.deviceId = known ? { exact: id } : { ideal: id };
  return { key: id || 'default', audio, missing: known && pick.missing };
}
let failed = {}, chain = Promise.resolve();
export function sync() { chain = chain.then(doSync).catch(e => { X.error = words(e); }); return chain; }
export function retry() { failed = {}; X.error = ''; return sync().then(() => env.changed()); }
const words = e => e && e.name === 'TimeoutError' ? 'Camera or mic did not answer.' : e && e.name === 'NotAllowedError' ? 'Access refused. Allow camera, mic or screen.' : e && e.name === 'NotFoundError' ? 'No camera or mic found.' : e && e.name === 'NotReadableError' ? 'Camera or mic is busy in another app.' : 'Could not start: ' + (e && e.message || e);
const signature = () => [X.cam && X.cam.key, X.mic && X.mic.key, X.screen && 1, X.error, X.camNote, X.micNote, X.cams.length, X.mics.length].join();

async function doSync() {
  if (!X.active || !md) return;
  const before = signature(), m = mode();
  if (!X.cams.length && !X.mics.length) await refresh();
  if (!C.usesScreen(m) && X.screen && !X.rec) dropScreen();
  const cam = C.usesCamera(m) ? wantCam() : null, mic = wantMic();
  // A recording without the mixer holds the mic track itself, so that track must stay.
  const micLocked = !!(X.rec && !X.rec.mix);
  const needCam = !!cam && (!X.cam || X.cam.key !== cam.key) && !failed['v' + cam.key];
  const needMic = !micLocked && (!X.mic || X.mic.key !== mic.key) && !failed['a' + mic.key];
  if (X.cam && (!cam || needCam)) { drop(X.cam, !X.cam.remote); X.cam = null; }
  if (X.mic && needMic) { unwire(); drop(X.mic); X.mic = null; }
  X.camNote = cam && cam.missing ? (cfg().camId === 'phone' ? 'Phone not connected. Using the default camera.' : 'Chosen camera is unplugged. Using the default.') : '';
  X.micNote = mic.missing ? 'Chosen mic is unplugged. Using the default.' : failed['a' + mic.key] ? 'No microphone.' : '';
  // Device names are only given once permission is: from then on a request that stays silent is a wedged device.
  const granted = X.cams.concat(X.mics).some(d => d.label);
  const open = (video, audio) => C.patient(() => md.getUserMedia({ video: video || false, audio: audio || false }), granted ? 6000 : 0);
  let v = null, a = null, err = null;
  if (needCam && cam.remote) v = X.remote.getVideoTracks()[0];
  const askV = needCam && !cam.remote ? cam.video : null, askA = needMic ? mic.audio : null;
  if (askV && askA) {
    try { const s = await open(askV, askA); v = s.getVideoTracks()[0]; a = s.getAudioTracks()[0]; }
    catch (e) {
      // a wedged device stays wedged: say so now. Anything else, ask for the two apart to find which one it is.
      if (e.name === 'TimeoutError') { failed['v' + cam.key] = 1; failed['a' + mic.key] = 1; X.error = words(e); env.changed(); return; }
    }
  }
  if (askV && !v) { try { v = (await open(askV)).getVideoTracks()[0]; } catch (e) { try { v = (await open(e.name === 'NotAllowedError' ? askV : true)).getVideoTracks()[0]; } catch (x) { failed['v' + cam.key] = 1; err = x; } } }
  if (askA && !a) { try { a = (await open(false, askA)).getAudioTracks()[0]; } catch (e) { failed['a' + mic.key] = 1; X.micNote = 'No microphone.'; if (m === 'audio') err = e; } }
  if (!X.active) { [v, a].forEach(t => { if (t && !(cam && cam.remote && t === v)) t.stop(); }); return; }
  if (v) {
    try { v.contentHint = 'motion'; } catch (e) { /* older browser */ }
    X.cam = source(new MediaStream([v]), v); X.cam.key = cam.key; X.cam.remote = !!cam.remote;
    v.addEventListener('ended', () => lost('cam', v));
  }
  if (a) { X.mic = source(new MediaStream([a]), a); X.mic.key = mic.key; a.enabled = !X.muted; a.addEventListener('ended', () => lost('mic', a)); wire(); }
  if (err) X.error = words(err); else if ((!cam || X.cam) && (X.mic || failed['a' + mic.key])) X.error = '';
  if (v || a) await refresh();
  if (X.active) run();
  if (signature() !== before) env.changed();
}
// A device was pulled out. Fall back to the default and say so; his choice is kept for when it returns.
async function lost(which, track) {
  const s = X[which]; if (!s || s.track !== track) return;
  if (which === 'mic') unwire();
  drop(s, !s.remote); X[which] = null; failed = {};
  await refresh(); await sync(); env.changed();
}
export function setRemote(stream) {
  X.remote = stream;
  if (!stream && X.cam && X.cam.remote) { drop(X.cam, false); X.cam = null; }
  failed = {};
  return sync().then(() => env.changed());
}

// ---- screen ----
export async function share() {
  if (!can.screen) return false;
  wakeAudio();
  try {
    const c = cfg();
    const s = await md.getDisplayMedia({
      video: { frameRate: { ideal: c.fps, max: 60 }, width: { ideal: 3840 }, height: { ideal: 2160 } },
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      selfBrowserSurface: 'exclude', surfaceSwitching: 'include', systemAudio: 'include'
    });
    dropScreen();
    const t = s.getVideoTracks()[0];
    try { t.contentHint = 'detail'; } catch (e) { /* older browser */ }
    X.screen = source(s, t); X.screen.stream = s; X.error = '';
    X.screen.surface = (t.getSettings && t.getSettings().displaySurface) || '';
    c.crop = null;
    t.addEventListener('ended', () => { if (!X.screen || X.screen.track !== t) return; if (X.rec) return env.ended(); dropScreen(); env.changed(); });
    if (X.rec && X.rec.mix) X.rec.mix.screen(s);
    run(); env.changed(); return true;
  } catch (e) { X.error = e && e.name === 'NotAllowedError' ? 'Screen not shared.' : words(e); env.changed(); return false; }
}
function dropScreen() { if (X.screen) { drop(X.screen); X.screen = null; } X.cropping = false; }

// ---- sound ----
let ac = null, analyser = null, meterData = null, micNode = null;
function wakeAudio() {
  if (!AC) return null;
  if (!ac) { try { ac = new AC(); } catch (e) { return null; } }
  if (ac.state === 'suspended') ac.resume().catch(() => {});
  return ac;
}
function wire() {
  unwire();
  if (!X.mic || !wakeAudio()) return;
  try {
    micNode = ac.createMediaStreamSource(X.mic.stream);
    analyser = ac.createAnalyser(); analyser.fftSize = 1024; meterData = new Float32Array(analyser.fftSize);
    micNode.connect(analyser);
    if (X.rec && X.rec.mix) micNode.connect(X.rec.mix.dest);
  } catch (e) { micNode = null; analyser = null; }
}
function unwire() { if (micNode) { try { micNode.disconnect(); } catch (e) { /* gone already */ } } micNode = null; analyser = null; X.level = 0; }
function meter() {
  if (!analyser) { X.level = 0; return; }
  analyser.getFloatTimeDomainData(meterData);
  let sum = 0; for (let i = 0; i < meterData.length; i++) sum += meterData[i] * meterData[i];
  const db = 10 * Math.log10(sum / meterData.length || 1e-12);
  X.level = X.muted ? 0 : Math.max(0, Math.min(1, (db + 60) / 54));
}
export function mute(on) { X.muted = on == null ? !X.muted : !!on; if (X.mic) X.mic.track.enabled = !X.muted; env.changed(); }

// ---- the picture ----
export function shapeNow() {
  const c = cfg(), m = mode();
  if (m === 'camera') return SHAPES[c.solo] ? { id: c.solo, box: c.soloBox, key: 'soloBox' } : null;
  if (m === 'screencam' && !c.hidden) return { id: SHAPES[c.shape] ? c.shape : 'circle', box: c.bubble, key: 'bubble' };
  return null;
}
export const bubble = () => { const s = shapeNow(); return s ? C.bubbleRect(s.box, SHAPES[s.id].aspect, canvas.width, canvas.height) : null; };
export function mirrored() {
  const c = cfg(), t = X.cam && X.cam.track, f = t && t.getSettings ? t.getSettings().facingMode : '';
  return f === 'environment' ? c.mirrorBack : c.mirror;
}
function wanted() {
  const c = cfg(), m = mode();
  if (m === 'audio') return { w: 640, h: 360 };
  if (C.usesScreen(m)) {
    const s = size(X.screen);
    if (!s) return C.outputSize(1920, 1080, c.res);
    const k = C.cropSource(X.cropping ? null : c.crop, s.w, s.h);
    return C.outputSize(k.sw, k.sh, c.res);
  }
  const s = size(X.cam);
  if (!s) return C.outputSize(1280, 720, c.res);
  const r = C.rotatedSize(s.w, s.h, c.rot);
  return C.outputSize(r.w, r.h, c.res);
}
const ctx = canvas.getContext('2d', { alpha: false });
function drawCam(cx, x, y, w, h) {
  const s = size(X.cam); if (!s) return;
  const c = cfg(), d = C.coverSize(s.w, s.h, w, h, c.rot);
  cx.save();
  cx.translate(x + w / 2, y + h / 2);
  cx.scale(mirrored() ? -1 : 1, c.flipV ? -1 : 1);
  cx.rotate(c.rot * Math.PI / 180);
  cx.drawImage(image(X.cam), -d.dw / 2, -d.dh / 2, d.dw, d.dh);
  cx.restore();
}
export function drawShape(cx, id, r, ring) {
  const shape = SHAPES[id];
  cx.save();
  shape.path(cx, r.x, r.y, r.w, r.h); cx.clip();
  cx.fillStyle = '#1c1f25'; cx.fillRect(r.x, r.y, r.w, r.h);
  drawCam(cx, r.x, r.y, r.w, r.h);
  const bw = ringWidth(r.w, r.h, ring);
  if (bw) { shape.path(cx, r.x, r.y, r.w, r.h); cx.lineWidth = bw * 2; cx.strokeStyle = RING_COLOR; cx.stroke(); }
  cx.restore();
}
export function draw() {
  if (!X.active || !env.state()) return;
  const c = cfg(), m = mode();
  // A recording keeps one size from its first frame to its last.
  if (!X.rec) { const n = wanted(); if (canvas.width !== n.w || canvas.height !== n.h) { canvas.width = n.w; canvas.height = n.h; } }
  const W = canvas.width, H = canvas.height, u = Math.min(W, H);
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.fillStyle = '#0D1014'; ctx.fillRect(0, 0, W, H);
  if (m === 'audio') {
    const t = X.rec ? X.rec.ms() : 0;
    ctx.fillStyle = X.muted ? '#6F675F' : '#5FD5A6';
    for (let i = 0; i < 21; i++) { const h = Math.max(u * 0.02, u * 0.4 * X.level * (0.35 + 0.65 * Math.abs(Math.sin(i * 1.7 + t / 180)))); ctx.fillRect(W / 2 + (i - 10.5) * u * 0.05, H * 0.46 - h / 2, u * 0.028, h); }
    ctx.fillStyle = '#EFEDE8'; ctx.font = '600 ' + Math.round(u * 0.09) + 'px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const s = Math.floor(t / 1000); ctx.fillText(Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'), W / 2, H * 0.82);
    return;
  }
  if (C.usesScreen(m)) {
    const s = size(X.screen);
    if (s) { const k = C.cropSource(X.cropping ? null : c.crop, s.w, s.h); ctx.drawImage(image(X.screen), k.sx, k.sy, k.sw, k.sh, 0, 0, W, H); }
    else { ctx.strokeStyle = 'rgba(255,255,255,.24)'; ctx.lineWidth = Math.max(2, u * 0.008); ctx.strokeRect(W / 2 - u * 0.2, H / 2 - u * 0.14, u * 0.4, u * 0.25); ctx.beginPath(); ctx.moveTo(W / 2 - u * 0.09, H / 2 + u * 0.17); ctx.lineTo(W / 2 + u * 0.09, H / 2 + u * 0.17); ctx.stroke(); }
    if (X.cropping) return;
  }
  const sh = shapeNow();
  if (sh && X.cam) drawShape(ctx, sh.id, bubble(), c.ring);
  else if (m === 'camera' && !sh && X.cam) drawCam(ctx, 0, 0, W, H);
}

// ---- the clock that draws ----
let worker = null, timer = null, rate = 0, track = null;
function frame() {
  meter(); draw();
  if (track && X.rec && !X.rec.paused) track.requestFrame();
  env.tick();
}
function run() {
  const fps = (X.rec ? X.rec.fps : cfg().fps) || 30;
  if (!host.isConnected) document.body.appendChild(host);
  if (fps === rate) return;
  halt(); rate = fps;
  try { worker = new Worker(new URL('./tick-worker.js', import.meta.url)); worker.onmessage = () => { try { frame(); } finally { if (worker) worker.postMessage('done'); } }; worker.postMessage(fps); }
  catch (e) { worker = null; timer = setInterval(frame, 1000 / fps); }
}
function halt() { if (worker) worker.terminate(); worker = null; clearInterval(timer); timer = null; rate = 0; }

export function open() { X.active = true; if (env.state()) { run(); draw(); } return sync(); }
export function close() {
  if (!X.active || X.rec || X.counting) return;
  X.active = false; halt(); unwire();
  drop(X.cam, !(X.cam && X.cam.remote)); drop(X.mic); dropScreen(); X.cam = X.mic = null;
  X.error = ''; X.camNote = ''; X.micNote = ''; failed = {}; X.level = 0;
}

// ---- the take ----
let cancel = null, starting = false;
export function stopCountdown() { if (cancel) cancel(); }
export async function start() {
  if (X.rec || starting || !can.record) return null;
  starting = true;
  try { return await prepare(); } finally { starting = false; X.counting = 0; }
}
async function prepare() {
  wakeAudio();
  X.active = true; X.error = ''; failed = {};
  const m = mode();
  // The screen picker only opens straight from his press, so it goes first.
  if (C.usesScreen(m) && !X.screen && !(await share())) return null;
  await sync();
  if (m === 'camera' && !X.cam) { X.error = X.error || 'No camera.'; env.changed(); return null; }
  if (m === 'audio' && !X.mic) { X.error = X.error || 'No microphone.'; env.changed(); return null; }
  for (let i = 0; i < 40 && ((X.cam && !size(X.cam)) || (X.screen && !size(X.screen))); i++) await new Promise(r => setTimeout(r, 50));
  X.cropping = false; run();
  let off = false;
  for (let n = cfg().countdown; n > 0 && !off; n--) {
    X.counting = n; env.changed();
    await new Promise(r => { const t = setTimeout(r, 1000); cancel = () => { off = true; clearTimeout(t); r(); }; });
  }
  cancel = null; X.counting = 0;
  if (off) { env.changed(); return null; }
  return begin(m);
}
function mixer(sys) {
  if (!ac || ac.state !== 'running' || !can.screen) return null;
  const dest = ac.createMediaStreamDestination();
  let node = null;
  const screen = s => { if (node) node.disconnect(); node = s && s.getAudioTracks().length ? ac.createMediaStreamSource(s) : null; if (node) node.connect(dest); };
  screen(sys);
  return { dest, screen, close() { if (node) node.disconnect(); if (micNode) { try { micNode.disconnect(dest); } catch (e) { /* not connected */ } } } };
}
function begin(m) {
  const c = cfg(), q = env.state().quality, fps = c.fps;
  draw();
  const manual = can.screen && !!window.MediaStreamTrackProcessor;
  let video = manual ? canvas.captureStream(0) : null;
  if (!video || !video.getVideoTracks()[0].requestFrame) video = canvas.captureStream(fps);
  const vt = video.getVideoTracks()[0];
  const sys = C.usesScreen(m) && X.screen ? X.screen.stream : null;
  const sysTracks = sys ? sys.getAudioTracks() : [];
  const mix = X.mic || sysTracks.length ? mixer(sys) : null;
  if (mix && micNode) micNode.connect(mix.dest);
  const audio = mix && (micNode || sysTracks.length) ? mix.dest.stream.getAudioTracks() : X.mic ? [X.mic.track] : sysTracks;
  const stream = new MediaStream([vt, ...audio]);
  const fmt = C.chooseFormat(formats(), c.format);
  const vbps = C.videoBitrate(canvas.width, canvas.height, fps, q), abps = C.AUDIO_BPS;
  const make = mime => { const o = { videoBitsPerSecond: vbps, audioBitsPerSecond: abps }; if (mime) o.mimeType = mime; const r = new MediaRecorder(stream, o); r.start(1000); return r; };
  let rec;
  X.note = '';
  try { rec = make(fmt && fmt.mime); }
  catch (e) { try { rec = make(''); X.note = (fmt ? fmt.label : 'That format') + ' would not start here. Used the browser default.'; } catch (x) { if (mix) mix.close(); vt.stop(); X.error = words(x); env.changed(); return null; } }
  if (!audio.length) X.note = 'No microphone in this recording.';
  const chunks = [], markers = [], time = C.clock();
  rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  rec.onerror = e => { X.error = 'Recording failed: ' + ((e.error && e.error.message) || 'encoder error'); env.ended(); };
  let done = null;
  const take = {
    mix, fps, mode: m, paused: false, markers, stream, w: canvas.width, h: canvas.height, mime: rec.mimeType,
    ms: () => time.ms(),
    pause() { if (rec.state === 'recording') { rec.pause(); time.pause(); take.paused = true; env.changed(); } },
    resume() { if (rec.state === 'paused') { rec.resume(); time.resume(); take.paused = false; env.changed(); } },
    marker(type) { if (rec.state === 'inactive') return null; const at = time.ms(); markers.push({ type, at }); return at; },
    stop() {
      if (done) return done;
      done = new Promise(res => {
        const ms = time.ms();
        const end = () => {
          vt.stop(); if (mix) mix.close(); track = null; X.rec = null;
          const type = rec.mimeType || (fmt && fmt.mime) || 'video/webm';
          res({ blob: new Blob(chunks, { type }), ms, mime: type, w: take.w, h: take.h, fps, vbps, abps, mode: m, markers });
          if (C.usesScreen(m)) dropScreen();
        };
        rec.onstop = end;
        try { rec.stop(); } catch (e) { end(); }
      });
      return done;
    }
  };
  X.rec = take; track = vt.requestFrame ? vt : null;
  run(); if (track) track.requestFrame();
  env.changed();
  return take;
}
