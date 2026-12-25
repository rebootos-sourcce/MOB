// The studio controls on Setup and Capture: one preview on the stage, round icon controls around it.
// Words live in tooltips and labels for screen readers.
import * as ST from './studio.js';
import * as C from './core/capture.js';
import { SHAPES, ORDER } from './core/shapes.js';
import * as LINK from './link.js';

const MODE = { screencam: ['screencam', 'Screen and camera'], screen: ['screen', 'Screen only'], camera: ['camera', 'Camera only'], audio: ['voice', 'Audio only'] };
export const QUALITY = { high: 'High', balanced: 'Balanced', small: 'Small' };
const RES = { 720: '720p', 1080: '1080p', native: 'Native' };
const mmss = ms => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

let h = null; // the page's own button, icon and escape helpers
let env = null; // { S, T, render, save }
export function init(helpers, e) { h = helpers; env = e; if (ST.can.screen) LINK.available().then(yes => { env.T.pairable = yes; if (yes && ST.X.active) env.render(); }); }
const cfg = () => env.S().cap;

const on = (cond) => cond ? 'on' : '';
const press = cond => ' aria-pressed="' + !!cond + '"';
const chip = (label, act, sel, extra) => h.btn(label, act, 'mini ' + on(sel), press(sel) + (extra || ''));
const group = (label, body) => '<div class="opt" role="group" aria-label="' + label + '"><span class="opt-l">' + label + '</span><div class="row">' + body + '</div></div>';

function modes() {
  const m = ST.mode(), live = !!(ST.X.rec || ST.X.counting);
  const b = C.MODES.map(k => {
    const no = C.usesScreen(k) && !ST.can.screen;
    const title = no ? 'Computer only. Phones and tablets cannot share the screen to a web page.' : MODE[k][1];
    return h.btn(h.ico(MODE[k][0]), 'capmode:' + k, 'round ' + (m === k ? 'on' : '') + (no ? ' nope' : ''), press(m === k) + ' aria-label="' + MODE[k][1] + (no ? ', computer only' : '') + '" title="' + title + '"' + (no ? ' aria-disabled="true"' : '') + (live && !no ? ' disabled' : ''));
  }).join('');
  return '<div class="modes"><div class="seg" role="group" aria-label="What to record">' + b + '</div>' + (ST.can.screen ? '' : '<span class="why" title="Phones and tablets cannot share the screen to a web page. Record screens from a computer.">Screen: computer only</span>') + '</div>';
}
function viewbox() {
  return '<div class="viewbox' + (ST.X.cropping ? ' cropping' : '') + '" id="viewbox"><div id="viewhost"></div>' +
    '<div class="hit" id="hit" data-drag="move" title="Drag the camera" hidden></div><button type="button" class="grip" id="grip" data-drag="size" aria-label="Resize the camera. Arrow keys work too." title="Drag to resize" hidden></button>' +
    '<div class="cropsel" id="cropsel" hidden></div>' + (ST.X.counting ? '<div class="cdown" role="status">' + ST.X.counting + '</div>' : '') + '</div>';
}
function meterline() {
  const note = [ST.X.camNote, ST.X.micNote, ST.X.note].filter(Boolean).join(' ');
  return '<div class="meterline">' + h.ib(ST.X.muted ? 'mic-off' : 'mic', ST.X.muted ? 'Unmute the mic' : 'Mute the mic', 'mute', on(ST.X.muted), press(ST.X.muted)) + '<div class="meter" role="meter" aria-label="Mic level" aria-valuemin="0" aria-valuemax="100"><i id="meter"></i></div></div>' +
    (ST.X.error ? '<p class="warn" role="alert">' + h.esc(ST.X.error) + ' ' + h.btn('Try again', 'retry', 'mini') + '</p>' : '') +
    (note ? '<p class="warn" role="status">' + h.esc(note) + '</p>' : '');
}
function transport(view) {
  const X = ST.X;
  if (X.rec) {
    return '<div class="live"><span class="dot' + (X.rec.paused ? ' held' : '') + '" aria-hidden="true"></span><p class="clock" id="clock" aria-live="off">' + mmss(X.rec.ms()) + '</p>' +
      h.ib(X.rec.paused ? 'play' : 'pause', X.rec.paused ? 'Resume' : 'Pause', 'recpause', on(X.rec.paused)) + h.ib('stop', 'Stop', 'stop', 'stop') +
      h.ib('flag', 'Mark a chapter here', 'marker:chapter') + h.ib('refresh', 'Mark a retake. Say the line again.', 'marker:retake') +
      (ST.can.pip ? h.ib('float', C.floatShowsCamera(X.screen && X.screen.surface, X.rec.mode) ? 'Float the camera and controls over other apps' : 'Float the controls over other apps. With a whole screen shared the window shows buttons only, so your camera is not recorded twice. The window itself is visible in the video.', 'float', on(env.T.pip)) : '') + '</div>';
  }
  if (X.counting) return '<div class="live">' + h.ib('x', 'Cancel the countdown', 'stop') + '</div>';
  if (view !== 'capture') return '';
  const m = ST.mode(), need = C.usesScreen(m) && !X.screen;
  return '<div class="deck">' + (ST.can.record ? h.btn('<i></i>Record', 'rec:' + m, 'rec', ' aria-label="Record"') : '') +
    (C.usesScreen(m) ? h.btn('<i>' + h.ico('screen') + '</i>' + (need ? 'Share screen' : 'Change'), 'share', '', ' title="Pick the screen or window"') : '') +
    h.btn('<i>' + h.ico('download') + '</i>Bring in', 'bring', '', ' title="Bring in a recording"') + '</div>';
}
function tools() {
  const m = ST.mode(), c = cfg(), X = ST.X, live = !!X.rec, tray = env.T.tray;
  const t = (icon, label, id) => h.ib(icon, label, 'tray:' + id, on(tray === id), ' aria-expanded="' + (tray === id) + '"');
  let b = t('devices', 'Camera and mic', 'devices');
  if (C.usesCamera(m)) {
    b += t('shape', 'Camera shape and size', 'shape');
    b += h.ib('flip-h', 'Mirror left to right', 'mirror', on(ST.mirrored()), press(ST.mirrored()));
    b += h.ib('flip-v', 'Flip upside down', 'flipv', on(c.flipV), press(c.flipV));
    b += h.ib('rotate', 'Turn the camera. Now ' + c.rot + ' degrees.', 'rotate', on(c.rot), ' data-rot="' + c.rot + '"');
    if (!ST.can.screen) b += h.ib('swap', c.facing === 'user' ? 'Use the back camera' : 'Use the front camera', 'facing');
    if (m === 'screencam') b += h.ib(c.hidden ? 'eye-off' : 'eye', c.hidden ? 'Show the camera' : 'Hide the camera', 'hidecam', on(c.hidden), press(c.hidden));
  }
  if (C.usesScreen(m) && X.screen && !live) b += h.ib('crop', c.crop ? 'Record the whole screen again' : 'Record only part of the screen: drag on the picture', 'crop', on(X.cropping || c.crop), press(X.cropping || c.crop));
  b += t('gear', 'Picture, file and countdown', 'output');
  return '<div class="tools2" role="toolbar" aria-label="Capture tools">' + b + '</div>';
}
function tray() {
  const c = cfg(), m = ST.mode(), X = ST.X, live = !!(X.rec || X.counting), open = env.T.tray;
  const dis = live ? ' disabled' : '';
  if (open === 'devices') {
    const sel = (id, label, list, cur, extra) => '<label class="f"><span>' + label + '</span><select id="cap-' + id + '" data-cap="' + id + '"' + (extra || '') + '>' +
      '<option value="">Default</option>' + list.filter(d => d.deviceId && d.deviceId !== 'default').map((d, i) => '<option value="' + h.esc(d.deviceId) + '"' + (d.deviceId === cur || (d.label && d.label === c[id.replace('Id', 'Label')]) ? ' selected' : '') + '>' + h.esc(d.label || label + ' ' + (i + 1)) + '</option>').join('') +
      (id === 'camId' && X.remote ? '<option value="phone"' + (cur === 'phone' ? ' selected' : '') + '>Phone over Wi-Fi</option>' : '') + '</select></label>';
    return '<div class="tray">' + (C.usesCamera(m) ? sel('camId', 'Camera', X.cams, c.camId) : '') + sel('micId', 'Mic', X.mics, c.micId, X.rec && !X.rec.mix ? ' disabled title="Change the mic between takes"' : '') +
      (env.T.pairable && C.usesCamera(m) && !phone ? '<div class="row">' + h.btn(h.ico('phone') + 'Use phone', 'usephone', 'mini', ' title="Use your phone as the camera over Wi-Fi"') + '</div>' : '') + '</div>';
  }
  if (open === 'shape' && C.usesCamera(m)) {
    const solo = m === 'camera', cur = solo ? c.solo : c.shape, sh = ST.shapeNow();
    const swatch = id => { const s = SHAPES[id], w = s.aspect >= 1 ? 26 : 26 * s.aspect, ht = w / s.aspect; return '<i class="swatch" style="width:' + w.toFixed(0) + 'px;height:' + ht.toFixed(0) + 'px;clip-path:' + s.css(w, ht) + '"></i>'; };
    let body = (solo ? h.ib('full', 'Full picture, no shape', 'shape:full', on(cur === 'full'), press(cur === 'full')) : '') +
      ORDER.map(id => h.btn(swatch(id), 'shape:' + id, 'round ' + on(cur === id), press(cur === id) + ' aria-label="' + SHAPES[id].label + '" title="' + SHAPES[id].label + '"')).join('');
    let out = '<div class="tray"><div class="row shapes">' + body + '</div>';
    if (sh) {
      const p = C.PRESETS[solo ? 'camera' : 'screencam'];
      out += '<div class="row">' + Object.keys(p).map(k => chip(k, 'camsize:' + k, Math.abs(sh.box.s - p[k]) < 0.005, ' aria-label="Size ' + k + '"')).join('') +
        h.ib('ring', 'Border ring', 'ring', on(c.ring), press(c.ring)) +
        ['tl', 'tr', 'bl', 'br'].map(k => h.ib('corner-' + k, 'Snap to ' + { tl: 'top left', tr: 'top right', bl: 'bottom left', br: 'bottom right' }[k], 'corner:' + k)).join('') + '</div>' +
        '<input type="range" id="camsize" data-cap="size" min="' + Math.round(C.MIN_S * 100) + '" max="' + Math.round(C.MAX_S * 100) + '" value="' + Math.round(sh.box.s * 100) + '" aria-label="Camera size">';
    }
    return out + '</div>';
  }
  if (open === 'output') {
    const list = ST.formats(), f = C.chooseFormat(list, c.format);
    return '<div class="tray">' +
      group('Resolution', Object.keys(RES).sort((a, b) => (a === 'native') - (b === 'native') || a - b).map(k => chip(RES[k], 'res:' + k, c.res === k, dis)).join('')) +
      group('Frames', [30, 60].map(n => chip(n + ' fps', 'fps:' + n, c.fps === n, dis)).join('')) +
      group('Quality', Object.keys(QUALITY).map(k => chip(QUALITY[k], 'quality:' + k, env.S().quality === k, dis)).join('')) +
      group('File', list.map(x => chip(x.label, 'format:' + x.id, f && f.id === x.id, dis)).join('') || '<span class="why">This browser cannot record</span>') +
      group('Countdown', [0, 3, 5].map(n => chip(n ? n + 's' : 'Off', 'countdown:' + n, c.countdown === n, dis)).join('')) + '</div>';
  }
  return '';
}
export function studio(view) {
  if (!ST.can.record) return '<p class="warn" title="Open the page in Chrome, Edge or Safari over https.">Cannot record in this browser.</p>';
  return modes() + viewbox() + meterline() + phoneBox() + transport(view) + tools() + tray();
}

// Put the live canvas back in the freshly drawn page and line the drag handles up with the camera.
export function mount() {
  const host = document.getElementById('viewhost'); if (!host) return;
  host.appendChild(ST.canvas);
  place();
}
export function place() {
  const box = document.getElementById('viewbox'); if (!box) return;
  const W = ST.canvas.width, H = ST.canvas.height;
  if (box.dataset.ar !== W + 'x' + H) { box.dataset.ar = W + 'x' + H; box.style.setProperty('--ar', (W / H).toFixed(4)); box.style.aspectRatio = W + ' / ' + H; }
  const hit = document.getElementById('hit'), grip = document.getElementById('grip');
  const r = ST.X.cam && !ST.X.cropping && !ST.X.counting ? ST.bubble() : null;
  hit.hidden = grip.hidden = !r;
  if (!r) return;
  const pc = (v, of) => (v / of * 100).toFixed(3) + '%';
  Object.assign(hit.style, { left: pc(r.x, W), top: pc(r.y, H), width: pc(r.w, W), height: pc(r.h, H) });
  const s = SHAPES[ST.shapeNow().id];
  Object.assign(grip.style, { left: pc(r.x + s.grip[0] * r.w, W), top: pc(r.y + s.grip[1] * r.h, H) });
}

// ---- the phone over Wi-Fi ----
let phone = null;
const phoneUrl = code => location.origin + location.pathname + '#phone=' + code;
function onPhone(link) {
  if (link !== phone) return;
  if (link.state === 'live' && link.stream && ST.X.remote !== link.stream) { cfg().camId = 'phone'; cfg().camLabel = ''; ST.setRemote(link.stream); }
  if (link.state !== 'live' && ST.X.remote) ST.setRemote(null);
  env.render();
}
function phoneBox() {
  if (!phone || phone.state === 'closed') return '';
  const st = phone.state, again = h.btn('Try again', 'usephone', 'mini'), stop = h.btn(st === 'live' ? 'Disconnect' : 'Cancel', 'phoneoff', 'mini');
  let body = '';
  if (st === 'starting') body = '<span class="why">Getting a code</span>';
  if (st === 'waiting') body = '<p class="why">On the phone, open this link</p><p class="paircode" aria-label="Pairing code">' + phone.code.slice(0, 4) + '-' + phone.code.slice(4) + '</p><p class="pairlink">' + h.esc(phoneUrl(phone.code)) + '</p><div class="row mid">' + h.btn('Copy link', 'copylink', 'mini') + stop + '</div>';
  if (st === 'confirm') body = '<p>A phone wants to connect. Its number</p><p class="paircode">' + phone.check + '</p><div class="row mid">' + h.btn('Allow', 'phoneallow', 'pri') + h.btn('No', 'phonedeny') + '</div>';
  if (st === 'connecting') body = '<span class="why">Connecting</span>' + stop;
  if (st === 'live') body = '<div class="row mid"><span class="tag solid">Phone connected</span>' + stop + '</div>';
  if (st === 'failed' || st === 'lost' || st === 'expired' || st === 'error') body = '<p class="warn">' + (st === 'failed' ? LINK.FAILED : st === 'lost' ? 'Phone disconnected.' : st === 'expired' ? 'Code expired.' : 'Pairing is not available right now.') + '</p><div class="row mid">' + again + stop + '</div>';
  return '<div class="tray pair" role="group" aria-label="Phone camera">' + body + '</div>';
}

// ---- drag, resize and crop on the preview, by finger or mouse ----
function setBox(sh, box) { cfg()[sh.key] = C.clampBox(box, SHAPES[sh.id].aspect, ST.canvas.width, ST.canvas.height); ST.draw(); place(); }
export function bind(app) {
  let d = null;
  const at = e => { const r = ST.canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, r }; };
  app.addEventListener('pointerdown', e => {
    if (!env.S()) return; // the phone page has no studio
    if (ST.X.cropping && e.target.closest('#viewbox')) { d = { kind: 'crop', from: at(e), id: e.pointerId }; }
    else {
      const t = e.target.closest('[data-drag]'), sh = ST.shapeNow(); if (!t || !sh) return;
      const p = at(e), r = ST.bubble(), W = ST.canvas.width, H = ST.canvas.height, cx = (r.x + r.w / 2) / W, cy = (r.y + r.h / 2) / H;
      d = { kind: t.getAttribute('data-drag'), sh, box: { x: cx, y: cy, s: sh.box.s }, from: p, id: e.pointerId, far: Math.hypot((p.x - cx) * W, (p.y - cy) * H) || 1 };
    }
    e.preventDefault();
  });
  window.addEventListener('pointermove', e => {
    if (!d || e.pointerId !== d.id) return;
    const p = at(e);
    if (d.kind === 'crop') {
      const el = document.getElementById('cropsel'), n = C.normRect(d.from, p, 0.001); d.to = p;
      if (el && n) { el.hidden = false; Object.assign(el.style, { left: n.x * 100 + '%', top: n.y * 100 + '%', width: n.w * 100 + '%', height: n.h * 100 + '%' }); }
    } else if (d.kind === 'move') setBox(d.sh, { x: d.box.x + p.x - d.from.x, y: d.box.y + p.y - d.from.y, s: d.box.s });
    else { const W = ST.canvas.width, H = ST.canvas.height; setBox(d.sh, C.resizeBox(d.box, d.box.s * Math.hypot((p.x - d.box.x) * W, (p.y - d.box.y) * H) / d.far)); }
    e.preventDefault();
  }, { passive: false });
  const up = e => {
    if (!d || e.pointerId !== d.id) return;
    const was = d; d = null;
    if (was.kind === 'crop') {
      const n = was.to && C.normRect(was.from, was.to);
      if (n) { cfg().crop = n; ST.X.cropping = false; }
      ST.draw();
    } else if (was.kind === 'move') { const s = ST.shapeNow(); if (s) setBox(s, C.snapBox(s.box, SHAPES[s.id].aspect, ST.canvas.width, ST.canvas.height)); }
    env.render();
  };
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);
  app.addEventListener('keydown', e => {
    const sh = env.S() && ST.shapeNow(); if (!sh || !e.target.matches('[data-drag]')) return;
    const k = { ArrowLeft: [-0.02, 0], ArrowRight: [0.02, 0], ArrowUp: [0, -0.02], ArrowDown: [0, 0.02] }[e.key]; if (!k) return;
    e.preventDefault(); setBox(sh, C.resizeBox(sh.box, sh.box.s + k[0] - k[1])); env.save();
  });
  app.addEventListener('change', e => {
    const t = e.target, key = t.getAttribute && t.getAttribute('data-cap'); if (!key) return;
    if (key === 'size') return env.render();
    const c = cfg(), list = key === 'camId' ? ST.X.cams : ST.X.mics, dev = list.find(d => d.deviceId === t.value);
    c[key] = t.value; c[key.replace('Id', 'Label')] = dev ? dev.label : '';
    ST.retry(); env.render();
  });
  app.addEventListener('input', e => {
    const t = e.target; if (!t.getAttribute || t.getAttribute('data-cap') !== 'size') return;
    const sh = ST.shapeNow(); if (sh) { setBox(sh, C.resizeBox(sh.box, +t.value / 100)); env.save(); }
  });
}

// ---- the floating window (desktop Chrome and Edge) ----
// It stays on top of other apps. If he shares a whole screen the window is in the picture too, so it then shows
// controls only: the camera is already drawn into the recording and must not appear twice.
let pip = null;
export function closeFloat() { if (pip) pip.win.close(); }
async function openFloat() {
  if (pip) return closeFloat();
  const X = ST.X; if (!X.rec) return;
  const cam = C.floatShowsCamera(X.screen && X.screen.surface, X.rec.mode);
  let win;
  try { win = await window.documentPictureInPicture.requestWindow({ width: 280, height: cam ? 320 : 90 }); }
  catch (e) { env.T.heard = 'Could not open the floating window.'; return env.render(); }
  const d = win.document;
  const css = d.createElement('link'); css.rel = 'stylesheet'; css.href = new URL('../styles.css', import.meta.url).href; d.head.appendChild(css);
  const sprite = document.querySelector('body > svg[hidden]'); if (sprite) d.body.appendChild(d.importNode(sprite, true));
  d.body.className = 'pipwin';
  const root = d.createElement('div'); root.className = 'stage pip'; d.body.appendChild(root);
  let view = null;
  if (cam) { view = d.createElement('canvas'); view.width = view.height = 440; view.className = 'pipcam'; root.appendChild(view); }
  const bar = d.createElement('div'); bar.className = 'live'; root.appendChild(bar);
  bar.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; const [a, v] = b.getAttribute('data-act').split(':'); if (a === 'stop') env.stop(); else acts[a](v); });
  d.addEventListener('keydown', env.hotkey);
  pip = { win, view, bar, state: '' };
  win.addEventListener('pagehide', () => { pip = null; env.T.pip = false; env.render(); });
  env.T.pip = true; pipDraw(); env.render();
}
export function pipDraw() {
  if (!pip) return;
  const X = ST.X; if (!X.rec) return closeFloat();
  const state = [X.rec.paused, X.muted].join();
  if (pip.state !== state) {
    pip.state = state;
    pip.bar.innerHTML = h.ib(X.rec.paused ? 'play' : 'pause', X.rec.paused ? 'Resume' : 'Pause', 'recpause') + h.ib('stop', 'Stop', 'stop', 'stop') + h.ib(X.muted ? 'mic-off' : 'mic', X.muted ? 'Unmute' : 'Mute', 'mute', on(X.muted)) + h.ib('flag', 'Chapter', 'marker:chapter') + h.ib('refresh', 'Retake', 'marker:retake');
  }
  if (!pip.view) return;
  const cx = pip.view.getContext('2d'), sh = ST.shapeNow(), id = sh ? sh.id : 'square', a = SHAPES[id].aspect, W = pip.view.width;
  cx.clearRect(0, 0, W, W);
  if (!X.cam || (X.rec.mode === 'screencam' && cfg().hidden)) return;
  const w = a >= 1 ? W : W * a, ht = w / a;
  ST.drawShape(cx, id, { x: (W - w) / 2, y: (W - ht) / 2, w, h: ht }, cfg().ring);
}

// ---- what each control does ----
export const acts = {
  capmode(k) {
    if (C.usesScreen(k) && !ST.can.screen) return;
    cfg().mode = k; ST.X.cropping = false; ST.X.error = ''; env.render();
  },
  tray(k) { env.T.tray = env.T.tray === k ? '' : k; env.render(); },
  async share() { await ST.share(); env.render(); },
  shape(id) { const c = cfg(); if (ST.mode() === 'camera') c.solo = id; else { c.shape = id; c.hidden = false; } env.render(); },
  camsize(k) { const sh = ST.shapeNow(); if (sh) setBox(sh, C.resizeBox(sh.box, C.PRESETS[ST.mode() === 'camera' ? 'camera' : 'screencam'][k])); env.render(); },
  corner(k) { const sh = ST.shapeNow(); if (sh) setBox(sh, C.cornerBox(k, sh.box, SHAPES[sh.id].aspect, ST.canvas.width, ST.canvas.height)); env.render(); },
  ring() { cfg().ring = !cfg().ring; env.render(); },
  mirror() { const c = cfg(), next = !ST.mirrored(); const t = ST.X.cam && ST.X.cam.track; if (t && t.getSettings && t.getSettings().facingMode === 'environment') c.mirrorBack = next; else c.mirror = next; env.render(); },
  flipv() { cfg().flipV = !cfg().flipV; env.render(); },
  rotate() { cfg().rot = C.nextRotation(cfg().rot); env.render(); },
  facing() { const c = cfg(); c.facing = c.facing === 'user' ? 'environment' : 'user'; c.camId = ''; c.camLabel = ''; ST.retry(); env.render(); },
  hidecam() { cfg().hidden = !cfg().hidden; env.render(); },
  crop() { const c = cfg(); if (c.crop) c.crop = null; else ST.X.cropping = !ST.X.cropping; env.render(); },
  res(k) { cfg().res = k; env.render(); },
  fps(n) { cfg().fps = +n; env.render(); },
  format(id) { cfg().format = id; env.render(); },
  countdown(n) { cfg().countdown = +n; env.render(); },
  mute() { ST.mute(); },
  float() { openFloat(); },
  usephone() { if (phone) phone.close(); env.T.tray = ''; phone = LINK.host(onPhone); env.render(); },
  phoneallow() { if (phone) phone.allow(); },
  phonedeny() { if (phone) phone.deny(); phone = null; env.render(); },
  phoneoff() { const p = phone; phone = null; if (p) p.close(); ST.setRemote(null); env.render(); },
  async copylink() { try { await navigator.clipboard.writeText(phoneUrl(phone.code)); env.T.heard = 'Link copied.'; } catch (e) { env.T.heard = 'Copy it by hand.'; } env.render(); },
  retry() { ST.retry(); },
  recpause() { const r = ST.X.rec; if (!r) return; if (r.paused) r.resume(); else r.pause(); },
  marker(type) { const at = ST.X.rec && ST.X.rec.marker(type); if (at == null) return; env.T.heard = (type === 'chapter' ? 'Chapter' : 'Retake') + ' marked at ' + mmss(at) + '.'; env.render(); }
};
