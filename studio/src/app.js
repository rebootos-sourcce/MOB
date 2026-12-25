// MOB Recorder in the browser. Build 2.
// Built on Build 1's flow: fifteen lanes, a Library, and Virgil on every screen.
// What changed: the lanes do real work on a real recording, pieces are reviewed in a queue with a date per item,
// and any piece can be sent back a step or two without breaking anything (core/graph.js).
import * as G from './core/graph.js';
import * as M from './media.js';
import * as DB from './store.js';
import { pack, unpack } from './portable.js';

const app = document.getElementById('app');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mmss = ms => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const today = () => new Date().toISOString().slice(0, 10);
const size = b => b > 1e9 ? (b / 1e9).toFixed(1) + ' GB' : b > 1e6 ? (b / 1e6).toFixed(1) + ' MB' : Math.round(b / 1e3) + ' KB';

const BEATS = [['Opening', 'Say why this matters and who it is for'], ['Build', 'Show the first real step'], ['Turn', 'Name the mistake most people make'], ['Proof', 'Show a result people can check'], ['Invitation', 'Ask them to take the next step']];
const LONG = [BEATS[0], BEATS[1], ['Deeper', 'Go one level further on the first step'], BEATS[2], ['Story', 'Tell how you learned this yourself'], BEATS[3], ['Objection', 'Answer the doubt people still have'], BEATS[4]];
const ANGLES = ['Lead with the mistake most people make', 'Lead with the finished result, then explain', 'Lead with your own first attempt'];
const HOOKS = ['Most people get this wrong on day one.', 'Here is where we end up. Now let me show you how.', 'The first time I tried this, it went badly.'];

let S = null;
// T is what is happening right now. It is never saved.
const T = { rules: false, run: null, working: null, heard: '', confirm: null, cap: null, capErr: '', url: {}, pending: null, spoke: '', listening: false, room: null, step: '', render: null, outUrl: {} };

const C = () => S.camps.find(c => c.id === S.cur.camp) || S.camps[0] || null;
const P = () => (S.cur.piece && S.pieces[S.cur.piece]) || null;
const laneName = v => { const l = G.lane(v); return l ? l.name : 'the Library'; };
const pname = p => { const c = S.camps.find(x => x.id === p.camp); const i = c ? c.pieces.indexOf(p.id) : -1; return (i + 1) + '. ' + p.beat; };
const recKey = p => p.id + ':rec';
const durMs = p => (p.rec ? p.rec.ms : 0);
const outKey = (p, n) => p.id + ':out:' + n;
const clipOf = (p, n) => (p.clips || []).find(x => x.name === n) || null;
// A rendered file is current only while what it was made from has not changed.
const sig = (p, k) => JSON.stringify([p.cuts && p.cuts.list.length, p.cuts && p.cuts.savedMs, p.dial, p.capsOn, p.sound && p.sound.gainDb, k ? [k.from, k.to, k.x == null ? 50 : k.x] : 0]);
const outState = (p, n) => { const o = p.outs[n]; return !o ? 'none' : o.sig === sig(p, clipOf(p, n)) ? 'ready' : 'old'; };

let saveTimer = null;
function save() { clearTimeout(saveTimer); saveTimer = setTimeout(() => DB.put('kv', 'state', JSON.parse(JSON.stringify(S))).catch(() => {}), 150); }
async function recUrl(p) {
  if (!p || !p.rec) return null;
  if (T.url[p.id]) return T.url[p.id];
  const b = await DB.get('blobs', recKey(p));
  if (!b) return null;
  return (T.url[p.id] = URL.createObjectURL(b));
}
function dropUrl(p) { if (T.url[p.id]) { URL.revokeObjectURL(T.url[p.id]); delete T.url[p.id]; } }

// ---------- the lanes' work ----------
function need(p, what) { const e = new Error(what); e.need = true; throw e; }
const DO = {
  async edit(p) {
    if (!p.rec) need(p, 'No recording yet.');
    if (!p.words || !p.words.length) need(p, 'Need the words first.');
    Object.assign(p, M.buildEdit(p.words, durMs(p)));
    const b = await DB.get('blobs', recKey(p));
    if (b) {
      try { p.sound = await M.analyzeSound(b); } catch (e) { p.sound = null; }
      // Balance the picture for him unless he has set the dials by hand.
      if (!p.dialByHand) { try { const a = await M.autoBalance(b, durMs(p)); p.dial = a.dial; p.bal = a.measured; } catch (e) { p.bal = null; } }
    }
    G.complete(S, p, 'edit');
  },
  async clips(p) {
    if (!p.words || !p.words.length) need(p, 'Need the words first.');
    const old = p.clips || [];
    p.clips = M.suggestClips(p.words, durMs(p), p.kind);
    p.clips.forEach(k => { const o = old.find(x => x.name === k.name); if (o && o.on === false) k.on = false; });
    G.complete(S, p, 'clips');
  },
  async package(p) {
    const c = S.camps.find(x => x.id === p.camp), made = M.buildPackage(p, c && c.name);
    // Words he already wrote are his. The guide only fills what is empty or what it wrote itself.
    ['titleA', 'titleB', 'descr'].forEach(k => { if (!p[k] || p[k] === (p.made || {})[k]) p[k] = made[k]; });
    p.tags = made.tags; p.made = made; p.variants = M.buildVariants(p);
    G.complete(S, p, 'package');
  },
  async images(p) {
    if (p.rec) { const b = await DB.get('blobs', recKey(p)); if (b) { try { p.thumbs = await M.grabFrames(b, durMs(p), 4); } catch (e) { p.thumbs = []; } } }
    G.complete(S, p, 'images');
  },
  async schedule(p) { G.proposePlan(p, G.addDays(today(), 1)); G.complete(S, p, 'schedule'); }
};
async function renderOut(p, name) {
  const k = clipOf(p, name), b = await DB.get('blobs', recKey(p));
  if (!b) throw new Error('No recording to render.');
  const o = {
    keep: M.keepRanges(p.cuts ? p.cuts.list : [], durMs(p), k ? k.from : 0, k ? k.to : durMs(p)),
    shape: k && k.type === 'short' ? 'vertical' : 'full', x: k && k.x != null ? k.x : 50,
    filter: M.lookFilter(p.dial), captions: p.capsOn ? p.captions : null,
    gainDb: p.sound ? p.sound.gainDb : 0, level: !(p.sound && p.sound.silent)
  };
  if (!o.keep.length) throw new Error('Cuts leave nothing of ' + name + '.');
  T.render = { name, pct: 0 }; render();
  try {
    const r = await M.renderVideo(b, o, f => { if (T.render) T.render.pct = f; const e = document.getElementById('rprog'); if (e) e.textContent = Math.round(f * 100) + '%'; });
    await DB.put('blobs', outKey(p, name), r.blob);
    p.outs[name] = { bytes: r.blob.size, ms: r.ms, w: r.w, h: r.h, mime: r.mime, tookMs: r.tookMs, sig: sig(p, k), at: new Date().toISOString() };
  } finally { T.render = null; }
  T.room = await DB.room();
}
function restAuto(p) { return G.LANES.filter(l => l.auto && G.on(p, l) && !G.isDone(p, l.id)); }

function go(v) { T.run = null; T.working = null; T.heard = ''; T.confirm = null; T.capErr = ''; S.cur.view = v; render(); const m = document.getElementById('main'); if (m) m.focus({ preventScroll: true }); }
function done(p, id) { G.complete(S, p, id, 'owner'); go(G.nextOf(p, id)); }
async function runLane(p, id) {
  T.working = id; render();
  try { await DO[id](p); T.working = null; return true; }
  catch (e) { T.working = null; T.heard = e.need ? e.message : 'Failed: ' + e.message; return false; }
}
// After go, the guide carries the piece through every lane it may run alone, and stops at Review.
async function runAuto() {
  const p = P(); if (!p) return;
  const tok = T.run = G.uid();
  for (;;) {
    const left = restAuto(p);
    if (T.run !== tok) return;
    if (!left.length) break;
    S.cur.view = left[0].id;
    const ok = await runLane(p, left[0].id);
    if (T.run !== tok) return;
    if (!ok) { T.run = null; render(); return; }
  }
  T.run = null; S.cur.view = 'review';
  if (G.released(S, 'publish') && p.inPlan && G.readyForReview(p)) {
    try { G.approve(S, p.id, 'guide'); T.heard = 'On the plan, so I approved it. Take it back any time.'; } catch (e) { /* stays in the queue for him */ }
  }
  render();
}

// ---------- capture ----------
async function startRec(mode) {
  T.capErr = '';
  try {
    const cap = await M.startCapture(mode, S.quality || 'high');
    T.cap = cap; cap.onended = () => stopRec(true);
    render();
    T.capTimer = setInterval(() => { const e = document.getElementById('clock'); if (e && T.cap) e.textContent = mmss(Date.now() - T.cap.started); }, 500);
  } catch (e) { T.cap = null; T.capErr = e && e.name === 'NotAllowedError' ? 'Access refused. Allow camera, mic or screen.' : 'Could not start: ' + (e && e.message || e); render(); }
}
async function stopRec(keep) {
  clearInterval(T.capTimer);
  const cap = T.cap; T.cap = null;
  if (!cap) return;
  const r = await cap.stop();
  const p = P();
  if (!keep || !p) return render();
  await DB.put('blobs', recKey(p), r.blob);
  dropUrl(p);
  p.rec = { name: 'Recording, ' + p.beat, ms: r.ms, mime: r.mime, bytes: r.blob.size, w: r.w, h: r.h, fps: r.fps, vbps: r.vbps, mode: r.mode, at: new Date().toISOString() };
  G.newTake(p); // a new take puts later work out of date
  T.room = await DB.room();
  render();
}

// ---------- what the big button does on each screen ----------
const PRIMARY = {
  vision(c) {
    if (!c.pieces.length) {
      if (!c.intent.trim()) { T.heard = 'Say what it is for first.'; return render(); }
      [[['The piece', c.intent]], BEATS, LONG][c.span].forEach(x => { const p = G.newPiece(c.id, x[0], x[1]); S.pieces[p.id] = p; c.pieces.push(p.id); });
      S.cur.piece = c.pieces[0];
    }
    go('arc');
  },
  arc(c) { const n = c.pieces.find(id => !S.pieces[id].learned); if (n) { S.cur.piece = n; go(G.position(S.pieces[n]) || 'route'); } else { T.heard = 'All done. Add a piece.'; render(); } },
  route(c, p) { done(p, 'route'); },
  idea(c, p) { if (!p.hook) p.hook = HOOKS[p.angle]; done(p, 'idea'); },
  setup(c, p) { done(p, 'setup'); },
  capture(c, p) {
    if (T.cap) return stopRec(true);
    if (!p.rec) { T.heard = 'Record or bring in first.'; return render(); }
    if (!G.isDone(p, 'capture')) G.complete(S, p, 'capture', 'owner');
    if (S.mode === 'run' && restAuto(p).length) { render(); runAuto(); } else go(G.nextOf(p, 'capture'));
  },
  async edit(c, p) { if (!G.isDone(p, 'edit')) { await runLane(p, 'edit'); render(); } else go(G.nextOf(p, 'edit')); },
  async clips(c, p) { if (!G.isDone(p, 'clips')) { await runLane(p, 'clips'); render(); } else go(G.nextOf(p, 'clips')); },
  async package(c, p) { if (!G.isDone(p, 'package')) { await runLane(p, 'package'); render(); } else go(G.nextOf(p, 'package')); },
  async images(c, p) { if (!G.isDone(p, 'images')) { await runLane(p, 'images'); render(); } else go(G.nextOf(p, 'images')); },
  async schedule(c, p) { if (!G.isDone(p, 'schedule')) { await runLane(p, 'schedule'); render(); } else go('review'); },
  review(c, p) { approve(p); },
  publish(c, p) { go('reply'); },
  reply(c, p) { go('learn'); },
  learn(c, p) { if (!p.approved) return go('review'); p.learned = true; G.complete(S, p, 'learn', 'owner'); const n = c.pieces.find(id => !S.pieces[id].learned); S.cur.piece = n || p.id; go('arc'); },
  library() { go('arc'); }
};
function primary() { const c = C(), p = P(), v = S.cur.view; if (!['vision', 'arc', 'library', 'review'].includes(v) && !p) return go('arc'); PRIMARY[v](c, p); }
function approve(p) {
  if (!p) return;
  try { G.approve(S, p.id, 'owner'); T.heard = 'Approved: ' + pname(p); const q = G.reviewQueue(S)[0]; if (q) S.cur.piece = q.id; }
  catch (e) { T.heard = e.message; }
  render();
}
function kick(to, note) {
  const p = P(); if (!p) return;
  try {
    const r = G.kickBack(S, p.id, to, note, 'owner');
    S.cur.view = to;
    T.heard = 'Back to ' + laneName(to) + '.' + (r.stale.length ? ' Redo: ' + r.stale.map(laneName).join(', ') + '. Old kept.' : '') + (note ? ' Note kept as a rule.' : '');
  } catch (e) { T.heard = e.message; }
  render();
}

const ACT = {
  go: a => go(a), primary: () => primary(), run: () => runAuto(),
  pause() { T.run = null; T.working = null; render(); },
  span(a) { C().span = +a; render(); },
  make(a) { S.cur.piece = a; S.cur.camp = S.pieces[a].camp; go(G.position(S.pieces[a]) || 'route'); },
  open(a, b) { S.cur.piece = a; S.cur.camp = S.pieces[a].camp; go(b || 'route'); },
  up(a) { const c = C(), i = c.pieces.indexOf(a); if (i > 0) { c.pieces.splice(i, 1); c.pieces.splice(i - 1, 0, a); } render(); },
  down(a) { const c = C(), i = c.pieces.indexOf(a); if (i < c.pieces.length - 1) { c.pieces.splice(i, 1); c.pieces.splice(i + 1, 0, a); } render(); },
  ask(a) { T.confirm = a; render(); }, cancel() { T.confirm = null; T.pending = null; render(); },
  async remove(a) { const c = C(), i = c.pieces.indexOf(a); if (i >= 0) c.pieces.splice(i, 1); const p = S.pieces[a]; if (p) { dropUrl(p); for (const k of await DB.keys('blobs')) if (String(k).indexOf(p.id + ':') === 0) await DB.del('blobs', k); } delete S.pieces[a]; if (S.cur.piece === a) S.cur.piece = null; T.confirm = null; render(); },
  add() { const c = C(), p = G.newPiece(c.id, 'New piece', 'Say what this piece is for'); S.pieces[p.id] = p; c.pieces.push(p.id); render(); },
  kind(a) { const p = P(); p.kind = +a; p.lanes = Object.assign({}, G.KINDS[p.kind][1]); p.clips = null; render(); },
  angle(a) { const p = P(); if (!p.hook || HOOKS.includes(p.hook)) p.hook = HOOKS[+a]; p.angle = +a; render(); },
  mode(a) { S.mode = a; render(); },
  rec: a => startRec(a), stop: () => stopRec(true),
  quality(a) { S.quality = a; render(); },
  async render(a) { const p = P(); try { await renderOut(p, a); T.heard = a + ' rendered.'; } catch (e) { T.heard = 'Render failed: ' + e.message; } render(); },
  async renderall() { const p = P(); try { for (const n of G.items(p)) if (outState(p, n) !== 'ready') await renderOut(p, n); T.heard = 'All rendered.'; } catch (e) { T.heard = 'Render stopped: ' + e.message; } render(); },
  async dlout(a) { const p = P(), b = await DB.get('blobs', outKey(p, a)); if (b) dl(b, p.beat + ' ' + a + '.' + (/mp4/.test(b.type) ? 'mp4' : 'webm')); },
  async autobal() { const p = P(), b = await DB.get('blobs', recKey(p)); if (!b) return; p.dialByHand = false; try { const a = await M.autoBalance(b, durMs(p)); p.dial = a.dial; p.bal = a.measured; T.heard = 'Picture balanced.'; } catch (e) { T.heard = 'Frames unreadable: ' + e.message; } render(); },
  async exportlib() { const files = []; for (const k of await DB.keys('blobs')) files.push({ key: k, blob: await DB.get('blobs', k) }); dl(pack(JSON.parse(JSON.stringify(S)), files), 'MOB Recorder library ' + today() + '.mobrec'); T.heard = 'Library saved, ' + files.length + ' files inside.'; render(); },
  importlib() { document.getElementById('libfile').click(); },
  async again() { const p = P(); dropUrl(p); await DB.del('blobs', recKey(p)); p.rec = null; G.newTake(p); render(); },
  bring() { document.getElementById('bringfile').click(); },
  async words(a) {
    const p = P();
    if (a === 'paste') { const e = document.getElementById('tx'); const t = e ? e.value.trim() : ''; if (!t) { T.heard = 'Paste your words first.'; return render(); } p.words = /-->/.test(t) ? M.wordsFromCaptionFile(t) : M.wordsFromText(t, durMs(p)); p.wordsFrom = /-->/.test(t) ? 'a caption file, real timing per line' : 'typed text, timing estimated evenly'; }
    if (a === 'device') {
      T.working = 'transcribe'; T.step = 'Starting.'; render();
      try { const b = await DB.get('blobs', recKey(p)); p.words = await M.transcribeOnDevice(b, s => { T.step = s; render(); }); p.wordsFrom = 'transcribed on this machine'; }
      catch (e) { T.heard = 'Transcribing failed here: ' + (e && e.message || e) + '. Paste instead.'; }
      T.working = null;
    }
    if (p.words && G.isDone(p, 'edit')) G.invalidateAfter(p, 'capture');
    render();
  },
  clearwords() { const p = P(); p.words = null; p.wordsFrom = null; render(); },
  play(a) { const p = P(), k = p.clips[+a], v = document.getElementById('player'); if (!v || !k) return; v.currentTime = k.from / 1000; v.play(); const stop = () => { if (v.currentTime >= k.to / 1000) { v.pause(); v.removeEventListener('timeupdate', stop); } }; v.addEventListener('timeupdate', stop); },
  pick(a) { const p = P(); p.titlePick = +a; p.variants = M.buildVariants(p); render(); },
  thumb(a) { P().thumb = +a; render(); },
  hold() { const p = P(); p.hold = !p.hold; render(); },
  approve(a) { S.cur.piece = a; approve(S.pieces[a]); },
  kick() { const s = document.getElementById('kickto'), n = document.getElementById('kicknote'); if (s) kick(s.value, n ? n.value.trim() : ''); },
  takesug(a) { const s = S.suggestions.find(x => x.id === a); if (s) { S.cur.piece = s.piece; kick(s.to, s.why); } },
  dropsug(a) { S.suggestions = S.suggestions.filter(x => x.id !== a); render(); },
  async pack() {
    const p = P(), c = C();
    const out = { campaign: c.name, intention: c.intent, piece: pname(p), idea: p.idea, title: p.titlePick ? p.titleB : p.titleA, description: p.descr, hashtags: p.tags, chapters: p.chapters, variants: p.variants, schedule: p.plan, platforms: Object.keys(p.plats).filter(k => p.plats[k]), cut_list: p.cuts && p.cuts.list, clips: (p.clips || []).filter(k => k.on) };
    dl(new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' }), p.beat + ' package.json');
    if (p.captions && p.captions.length) dl(new Blob([M.toVtt(p.captions)], { type: 'text/vtt' }), p.beat + ' captions.vtt');
    let sent = 0; for (const n of G.items(p)) if (p.outs[n]) { await ACT.dlout(n); sent++; }
    if (!sent) { const b = await DB.get('blobs', recKey(p)); if (b) dl(b, p.beat + ' recording.' + (/mp4/.test(b.type) ? 'mp4' : 'webm')); }
  },
  grant(a) { T.pending = { scope: a, words: 'pressed the button' }; T.heard = confirmLine(a); render(); },
  yesgrant() { const g = T.pending; T.pending = null; if (g) { G.grant(S, g.scope, g.words, 'owner'); T.heard = g.scope === 'all' ? 'Done. Every lane, plan only.' : 'Done. ' + laneName(g.scope) + ' is mine.'; } render(); },
  revoke(a) { G.revoke(S, a, 'owner'); T.heard = 'Taken back. You see it first.'; render(); },
  lib(a) { S.cur.lib = a; render(); },
  camp(a) { S.cur.camp = a; const c = C(); S.cur.piece = c.pieces.find(id => !S.pieces[id].learned) || c.pieces[0] || null; go(c.pieces.length ? 'arc' : 'vision'); },
  newcamp() { const c = G.newCamp(); S.camps.push(c); S.cur.camp = c.id; S.cur.piece = null; go('vision'); },
  delrule(a, b) { (S.rules[a] || []).splice(+b, 1); render(); },
  teach() { T.rules = true; const e = document.getElementById('teach'); if (e && e.value.trim()) { G.addRule(S, S.cur.view, e.value.trim()); T.heard = 'Rule kept for ' + laneName(S.cur.view) + '.'; } render(); },
  async clean() { for (const k of await DB.keys('blobs')) await DB.del('blobs', k); Object.values(S.pieces).forEach(dropUrl); S = fresh(); T.confirm = null; render(); },
  speak() { S.speak = !S.speak; if (!S.speak && window.speechSynthesis) speechSynthesis.cancel(); render(); },
  listen() { listen(); }
};
function dl(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
function confirmLine(scope) { return scope === 'all' ? 'Heard: on my own, every lane, posting only the plan. Yes or no?' : 'Heard: on my own in ' + laneName(scope) + '. Yes or no?'; }

// ---------- talking to Virgil ----------
function command(t) {
  const s = t.toLowerCase().trim(); if (!s) return;
  const p = P(); let m;
  const find = q => { q = q.replace(/^the /, '').trim(); return G.LANES.find(l => l.name.toLowerCase() === q || q.indexOf(l.name.toLowerCase()) === 0) || null; };
  const mention = q => G.PIECE_LANES.find(l => q.includes(l.name.toLowerCase())) || null;
  const plat = q => G.PLATFORMS.find(x => q.includes(x.toLowerCase())) || null;
  if (T.pending) { if (/^(yes|yeah|yep|confirm|do it|sure|correct)\b/.test(s)) return ACT.yesgrant(); T.pending = null; T.heard = 'Unchanged. You see it first.'; return render(); }
  // Any clear go-ahead counts. No fixed phrase. Virgil says back what it heard before it acts.
  if (/(you('ve| have)? got (it|this)|on your own|by yourself|without (me|asking)|you run (it|this|posting|publishing)|i trust you (with|on))/.test(s)) { const l = mention(s); T.pending = { scope: l ? l.id : 'all', words: t.trim() }; T.heard = confirmLine(T.pending.scope); return render(); }
  if (/(take (it|that) back|back to supervised|show me first|stop (posting|going|running) on your own|i('ll| will) look at (each|every))/.test(s)) { const l = mention(s); ACT.revoke(l ? l.id : 'all'); return; }
  if ((m = s.match(/^(send|kick|push|move) (it|this|that|the piece)? ?back (?:to |down to )?(?:the )?([a-z]+)[\s,.:]*(.*)$/)) && p) { const l = find(m[3]); if (l) return kick(l.id, t.trim().slice(t.toLowerCase().indexOf(m[3]) + m[3].length).replace(/^[\s,.:]+/, '')); }
  if (/^(next|go|continue|yes|do it|now go|ok|okay)\b/.test(s)) return primary();
  if (/^(pause|stop|wait)\b/.test(s)) return T.cap ? stopRec(true) : ACT.pause();
  if (/^(run|take it from here)/.test(s) && p) return runAuto();
  if (/library/.test(s)) return go('library');
  if (/^approve/.test(s) && p) return approve(p);
  if (/^(queue|review)/.test(s)) return go('review');
  if ((m = s.match(/^(open|go to|show|take me to) (.+)/))) { const l = find(m[2]); if (l) return go(l.id); }
  if ((m = s.match(/^(skip|turn off|drop|no|without) (.+)/)) && p) { const x = plat(m[2]); if (x) { p.plats[x] = false; T.heard = 'Off: ' + x; return render(); } const l2 = find(m[2]); if (l2 && l2.opt) { p.lanes[l2.opt] = false; T.heard = 'Off: ' + l2.name; return render(); } }
  if ((m = s.match(/^(turn on|add|use|with) (.+)/)) && p) { const y = plat(m[2]); if (y) { p.plats[y] = true; T.heard = 'On: ' + y; return render(); } const l3 = find(m[2]); if (l3 && l3.opt) { p.lanes[l3.opt] = true; T.heard = 'On: ' + l3.name; return render(); } }
  if (/^(i like|i prefer|i want|i don't|i do not|always|never|keep|make)\b/.test(s)) { G.addRule(S, S.cur.view, t.trim()); T.heard = 'Rule kept for ' + laneName(S.cur.view) + '.'; return render(); }
  T.heard = 'Missed that. Try: next, open clips, turn off LinkedIn.'; render();
}
// Push to talk. One sentence, then it stops listening. Never open while a recording is running,
// so a word said to the camera cannot stop a take.
function listen() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { T.heard = 'No speech here. Type instead.'; return render(); }
  if (T.cap) { T.heard = 'Not listening while recording.'; return render(); }
  const r = new SR(); r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 1;
  T.listening = true; render();
  r.onresult = e => { T.listening = false; command(e.results[0][0].transcript); };
  r.onerror = e => { T.listening = false; T.heard = e.error === 'not-allowed' ? 'Mic refused.' : 'Heard nothing.'; render(); };
  r.onend = () => { if (T.listening) { T.listening = false; render(); } };
  r.start();
}
function say(text) {
  if (!S.speak || !window.speechSynthesis || !text || text === T.spoke) return;
  T.spoke = text; speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}

// ---------- screens ----------
const ico = n => '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-' + n + '"/></svg>';
const tip = t => t ? ' title="' + esc(t) + '"' : '';
const card = (t, b, full) => '<section class="card"' + tip(full) + '>' + (t ? '<h2>' + t + '</h2>' : '') + b + '</section>';
// The one dark surface of a screen, holding that screen's live instrument.
const stage = (b, cls, label) => '<section class="stage ' + (cls || '') + '"' + (label ? ' aria-label="' + esc(label) + '"' : '') + '>' + b + '</section>';
const btn = (label, act, cls, extra) => '<button type="button" class="btn ' + (cls || '') + '" data-act="' + act + '"' + (extra || '') + '>' + label + '</button>';
// A round icon button. The words live in the tooltip and for screen readers.
const ib = (icon, label, act, cls, extra) => btn(ico(icon), act, 'round ' + (cls || ''), ' aria-label="' + esc(label) + '" title="' + esc(label) + '"' + (extra || ''));
const go1 = (label, act, extra) => '<div class="row act">' + btn(label + ico('next'), act || 'primary', 'pri go', extra) + '</div>';
const chk = (id, path, val, text, full) => '<label class="chk" for="' + id + '"' + tip(full) + '><input type="checkbox" id="' + id + '" data-set="' + path + '"' + (val ? ' checked' : '') + '><span>' + text + '</span></label>';
const tag = (t, k, full) => '<span class="tag ' + (k === 'line' ? '' : k) + '"' + tip(full) + '>' + esc(t) + '</span>';
// "Planned" is the resting state of every piece, so it is not worth a word on each row.
const stTag = st => st[0] === 'Planned' ? '' : tag(st[0], st[1]);
// An honest "this is not connected": a few words on screen, the whole sentence in the tooltip.
const off = (t, full) => tag(t, 'off', full);
const num = (value, label, full) => '<div class="num"' + tip(full) + '><b>' + esc(value) + '</b><span>' + esc(label) + '</span></div>';
const empty = (icon, t, b, full) => stage(ico(icon) + '<p' + tip(full) + '>' + t + '</p>' + (b ? '<div class="row mid">' + b + '</div>' : ''), 'empty');
const head = (t, full, extra) => '<div class="row"><h1' + tip(full) + '>' + t + '</h1>' + (extra || '') + '</div>';
const needRec = () => empty('camera', 'No recording yet', btn('Capture', 'go:capture', 'pri'));
const staleNote = (p, id) => G.laneState(p, id) === 'stale' ? '<p class="warn" title="The piece was sent back, so this was made from the old version. It is kept until it is redone.">Out of date. Kept until redone.</p>' : '';
const working = (id, text) => T.working === id ? stage('<div class="step"><span class="box run" aria-hidden="true"></span><span>' + text + '</span></div>', 'empty') : '';
const player = (p, withCaps) => '<video id="player" class="player" controls playsinline data-rec="' + p.id + '" style="filter:' + look(p) + '">' + (withCaps && p.capsOn && p.captions ? '<track id="captrack" kind="captions" srclang="en" label="Captions" default>' : '') + '</video>';
const look = p => M.lookFilter(p.dial);
const outTag = (p, n) => { const st = outState(p, n); return T.render && T.render.name === n ? tag('Rendering ' + Math.round(T.render.pct * 100) + '%', 'solid') : st === 'ready' ? tag('Rendered ' + size(p.outs[n].bytes), 'solid') : st === 'old' ? tag('Old render', 'dash', 'The render is out of date') : ''; };
const outBtn = (p, n) => btn(outState(p, n) === 'ready' ? 'Again' : 'Render', 'render:' + n, '', (T.render ? ' disabled' : '') + ' aria-label="Render ' + esc(n) + '"') + (p.outs[n] ? ib('download', 'Save file', 'dlout:' + n) : '');
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const PLAT = ['youtube', 'tiktok', 'linkedin'], PLATNAME = { youtube: 'YouTube', tiktok: 'TikTok', linkedin: 'LinkedIn' };
// Each lane's line icon and the color of the mode it belongs to.
const LOOK = {
  vision: ['eye', 'plan'], arc: ['arc', 'plan'], route: ['route', 'plan'], idea: ['idea', 'plan'],
  setup: ['setup', 'camera'], capture: ['camera', 'camera'], edit: ['edit', 'edit'], clips: ['clips', 'edit'],
  package: ['production', 'production'], images: ['images', 'production'], schedule: ['schedule', 'distribution'],
  review: ['review', 'distribution'], publish: ['distribution', 'distribution'], reply: ['reply', 'distribution'], learn: ['learn', 'distribution']
};

const VIEW = {
  vision(c) {
    return head('What are you making?') +
      stage('<label class="f"><span>Intention</span><textarea id="cintent" rows="4" data-bind="c.intent" placeholder="One sentence is enough">' + esc(c.intent) + '</textarea></label>' +
        '<div class="row"><label class="f"><span>Campaign</span><input type="text" id="cname" data-bind="c.name" value="' + esc(c.name) + '" placeholder="Name"></label>' +
        '<label class="f"><span>For who</span><input type="text" id="cwho" data-bind="c.who" value="' + esc(c.who) + '"></label>' +
        '<label class="f"><span>Leads to</span><input type="text" id="cdest" data-bind="c.dest" value="' + esc(c.dest) + '"></label></div>' +
        '<h2>Length</h2><div class="row"' + tip(c.pieces.length ? 'The arc is already built, so its length is fixed. Add or remove pieces in the Arc.' : '') + '>' + ['One video', 'A few weeks', 'A season'].map((t, i) => btn(t, 'span:' + i, c.span === i ? 'on' : '', c.pieces.length ? ' disabled' : '')).join('') + '</div>') +
      go1(c.pieces.length ? 'Open the arc' : 'Build the arc');
  },
  arc(c) {
    if (!c.pieces.length) return head('Arc') + empty('arc', 'No arc yet', btn('Vision', 'go:vision', 'pri'));
    const nextId = c.pieces.find(id => !S.pieces[id].learned), q = G.reviewQueue(S).length;
    return head(esc(c.name || 'Arc'), c.intent) +
      stage('<div class="list">' + c.pieces.map((id, i) => {
        const p = S.pieces[id], st = G.status(p);
        return '<div class="item"><span class="no sq' + (i % 7) + '">' + (i + 1) + '</span><div class="grow"' + tip(p.desc) + '><strong>' + esc(p.beat) + '</strong>' + (p.idea ? '<div class="small clamp">' + esc(p.idea) + '</div>' : '') + '</div>' + (id === nextId ? tag('Next up', 'solid') : '') + stTag(st) +
          '<div class="acts">' + btn(p.learned ? 'Open' : 'Work', 'make:' + id) +
          (T.confirm === id ? btn('Remove', 'remove:' + id, '', ' aria-label="Yes, remove ' + esc(p.beat) + '"') + btn('Keep', 'cancel') :
            ib('up', 'Move ' + p.beat + ' up', 'up:' + id, '', i === 0 ? ' disabled' : '') + ib('down', 'Move ' + p.beat + ' down', 'down:' + id, '', i === c.pieces.length - 1 ? ' disabled' : '') + ib('x', 'Remove ' + p.beat, 'ask:' + id)) + '</div></div>';
      }).join('') + '</div>') +
      '<div class="row act">' + btn('Next piece' + ico('next'), 'primary', 'pri go') + btn(ico('plus') + 'Piece', 'add', '', ' aria-label="Add a piece"') + btn(ico('queue') + 'Queue ' + q, 'go:review') + '</div>';
  },
  route(c, p) {
    return head('Route') +
      stage('<label class="f"><span>Idea</span><input type="text" id="pidea" data-bind="p.idea" value="' + esc(p.idea) + '" placeholder="' + esc(p.desc) + '"></label>' +
        '<h2>Kind</h2><div class="row">' + G.KINDS.map((k, i) => btn(k[0], 'kind:' + i, p.kind === i ? 'on' : '')).join('') + '</div>' +
        '<h2>Lanes</h2><div class="grid3">' + G.ROUTE_OPTIONS.map(o => chk('ln-' + o[0], 'p.lanes.' + o[0], p.lanes[o[0]] !== false, o[1])).join('') + '</div>' +
        '<h2>Goes to</h2><div class="grid3">' + G.PLATFORMS.map((x, i) => chk('pl-' + i, 'p.plats.' + x, p.plats[x], x)).join('') + '</div>') +
      go1('Confirm route');
  },
  idea(c, p) {
    return head(esc(p.idea || p.beat), p.desc) +
      stage('<h2>Angle</h2><div class="pick">' + ANGLES.map((a, i) => btn(a, 'angle:' + i, p.angle === i ? 'on' : '', ' aria-pressed="' + (p.angle === i) + '"')).join('') + '</div>' +
        '<label class="f"><span>Hook, first 5 seconds</span><input type="text" id="phook" data-bind="p.hook" value="' + esc(p.hook || HOOKS[p.angle]) + '"></label>' +
        '<h2>Three beats</h2>' + [0, 1, 2].map(i => '<label class="f"><span>' + (i + 1) + '</span><input type="text" id="pout' + i + '" data-bind="p.outline.' + i + '" value="' + esc(p.outline[i]) + '" placeholder="' + ['Set it up', 'Show it', 'Land it'][i] + '"></label>').join('')) +
      '<div class="row">' + off('Fixed angles, no AI', 'These three angles are fixed starting points. Ideas shaped from your intention need the AI model, which is not connected yet.') + '</div>' +
      go1('Use this');
  },
  setup(c, p) {
    const qk = S.quality || 'high';
    return head('Setup') +
      stage('<div class="grid3">' + [['Camera framed', 'Camera is on and framed'], ['Mic picking up', 'Microphone is picking you up'], ['Light on face', 'Light is on your face'], ['Outline in view', 'Outline is where you can see it']].map((t, i) => chk('su' + i, 'p.setup.' + i, p.setup[i], t[0], t[1])).join('') + '</div>' +
        '<h2 title="The camera or screen gives what it can, and what it really gave is shown after the take. Screens are captured at full size with sharp text first. Your voice is recorded without automatic gain, so levelling happens after and can be redone.">Quality</h2><div class="row">' + Object.keys(M.QUALITY).map(k => btn(M.QUALITY[k].label + ' ' + (k === 'max' ? '4K' : M.QUALITY[k].h + 'p'), 'quality:' + k, qk === k ? 'on' : '', tip(M.QUALITY[k].hint))).join('') + '</div>' +
        '<h2>Mode</h2><div class="row">' + btn('Guide, then run', 'mode:run', S.mode === 'run' ? 'on' : '', tip('After you record, Virgil runs every lane that is on and stops at Review.')) + btn('Guide only', 'mode:guide', S.mode === 'guide' ? 'on' : '', tip('Virgil walks you through each lane and waits for you at every step.')) + '</div>' +
        '<div class="row">' + (M.canCapture() ? '' : tag('Cannot record here', 'dash', 'This browser cannot record. Open the page in Chrome, Edge or Safari over https.')) + '</div>') +
      go1('Set, go');
  },
  capture(c, p) {
    const qk = S.quality || 'high';
    let b;
    if (T.cap) b = stage('<video id="live" class="player" autoplay muted playsinline></video><div class="live"><span class="dot" aria-hidden="true"></span><p class="clock" id="clock" aria-live="off">0:00</p>' + ib('stop', 'Stop', 'stop', 'stop') + '</div>', '', 'Recording');
    else if (p.rec) b = stage(player(p) + '<div class="row"' + tip([p.rec.name, size(p.rec.bytes), p.rec.fps ? p.rec.fps + ' fps' : '', p.rec.vbps ? (p.rec.vbps / 1e6).toFixed(1) + ' Mbps' : ''].filter(Boolean).join(', ')) + '>' + tag('Take kept', 'solid') + tag(mmss(p.rec.ms), 'line') + (p.rec.w ? tag(p.rec.w + ' x ' + p.rec.h, 'line') : '') + '</div>', '', 'Your recording') +
      '<div class="row act">' + btn((S.mode === 'run' && restAuto(p).length ? 'Run the rest' : 'Next') + ico('next'), 'primary', 'pri go') + (T.confirm === 'again' ? btn('Throw take away', 'again', 'bad') + btn('Keep it', 'cancel') : btn(ico('refresh') + 'Again', 'ask:again', '', ' title="Record again"')) + '</div>';
    else b = stage('<div class="deck">' + (M.canCapture() ? btn('<i></i>Camera', 'rec:camera', 'rec', ' aria-label="Record camera"') + btn('<i>' + ico('screen') + '</i>Screen', 'rec:screen', '', ' aria-label="Record screen"') : '') + btn('<i>' + ico('download') + '</i>Bring in', 'bring', '', ' title="Bring in a recording"') + '</div>' +
      '<div class="row mid">' + (M.canCapture() ? tag(M.QUALITY[qk].label + ' ' + (qk === 'max' ? '4K' : M.QUALITY[qk].h + 'p'), 'line', M.QUALITY[qk].hint + '. Change it in Setup.') : tag('Cannot record here', 'dash', 'This browser cannot record here.')) + tag('Stays on this device', 'line', 'The recording stays in this browser on this machine. Nothing is uploaded.') + '</div>' +
      '<input type="file" id="bringfile" accept="video/*,audio/*" hidden>', 'empty', 'Record') + (T.capErr ? '<p class="warn">' + esc(T.capErr) + '</p>' : '');
    return head(esc(p.idea || p.beat), p.desc) + staleNote(p, 'capture') + b + (p.outline.join('') ? card('Outline', '<ul>' + p.outline.filter(Boolean).map(o => '<li>' + esc(o) + '</li>').join('') + '</ul>') : '');
  },
  edit(c, p) {
    if (!p.rec) return head('Edit') + needRec();
    const has = p.words && p.words.length, d = G.isDone(p, 'edit'), seen = d || G.laneState(p, 'edit') === 'stale', main = G.mainName(p), dur = durMs(p) || 1;
    const tx = has ? card('Transcript', '<div class="row">' + tag(plural(p.words.length, 'word'), 'line', 'From ' + (p.wordsFrom || 'a transcript')) + (/estimated/.test(p.wordsFrom || '') ? tag('Timing estimated', 'dash', 'From ' + p.wordsFrom) : '') + btn('Replace', 'clearwords') + '</div><p class="small clamp">' + esc(p.words.slice(0, 40).map(w => w.word).join(' ')) + '</p>')
      : card('Words needed', T.working === 'transcribe' ? '<div class="step"><span class="box run" aria-hidden="true"></span><span>' + esc(T.step) + '</span></div>' :
        '<textarea id="tx" rows="4" aria-label="Transcript or caption file text" placeholder="Paste words, .srt or .vtt"></textarea>' +
        '<div class="row">' + btn('Use words', 'words:paste', 'pri') + btn(ico('mic') + 'Transcribe here', 'words:device', '', tip('Transcribing on this machine downloads a model of about 150MB the first time. That path is written and has not been run yet.')) + off('Untested', 'Transcribing on this machine downloads a model of about 150MB the first time. That path is written and has not been run yet.') + '</div>');
    const cutbar = seen && p.cuts ? '<div class="timeline" aria-hidden="true">' + p.cuts.list.map(k => '<i class="cut" style="left:' + (k.start_ms / dur * 100).toFixed(1) + '%;width:' + Math.max(.4, (k.end_ms - k.start_ms) / dur * 100).toFixed(1) + '%"></i>').join('') + '</div><div class="legend"><span><i class="sq sq0"></i>Cut</span></div>' : '';
    const o = main && p.outs[main];
    const out = seen && main ? '<h2 title="Rendering plays the kept stretches into a new file, so it takes about as long as the cut runs. Cuts, levelled sound, the look and captions are baked in. It does not change your recording.">Finished cut</h2><div class="row">' + outTag(p, main) + outBtn(p, main) + (T.render ? '<span id="rprog" class="small"></span>' : '') + '</div>' +
      (o ? '<video class="player" controls playsinline data-out="' + esc(main) + '"></video><div class="row">' + tag(o.w + ' x ' + o.h, 'line') + tag(mmss(o.ms), 'line') + tag('Took ' + mmss(o.tookMs), 'line') + '</div>' : '') : '';
    const res = seen ? card('Found', '<div class="tiles">' + num(p.cuts.fillers, 'fillers', 'Filler words marked to cut') + num(p.cuts.silences, 'pauses', 'Long pauses marked to cut') + num(mmss(p.cuts.savedMs), 'shorter') + num(p.captions.length, 'captions', 'Caption lines, up to ten words each') + num(p.chapters.length, 'chapters') +
      (p.sound && !p.sound.silent ? num((p.sound.gainDb >= 0 ? '+' : '') + p.sound.gainDb, 'dB sound', 'Sound measured at ' + p.sound.rmsDb + ' dB, peaks at ' + p.sound.peakDb + '. It will be ' + (p.sound.gainDb >= 0 ? 'raised ' : 'lowered ') + Math.abs(p.sound.gainDb) + ' dB and evened out') : num('None', 'sound', p.sound ? 'No sound found in this take' : 'Sound could not be measured')) +
      num(p.dialByHand ? 'Hand' : p.bal ? 'Auto' : 'Off', 'picture', p.dialByHand ? 'Picture set by your hand' : p.bal ? 'Picture balanced automatically from 6 frames' : 'Picture not balanced') + '</div>', 'Nothing here has changed your recording. Rendering makes a new file with all of it applied.') : '';
    return head('Edit') + staleNote(p, 'edit') + (has ? '' : tx) + working('edit', 'Cutting and captioning') +
      stage(player(p, true) + cutbar + '<div class="row">' + chk('caps1', 'p.capsOn', p.capsOn, 'Captions') + '</div>' + out, '', 'Player') +
      res + (has ? tx : '') +
      card('Look', '<div class="grid3">' + [['b', 'Brightness'], ['c', 'Contrast'], ['w', 'Warmth']].map(x => '<label class="f"><span>' + x[1] + '</span><input type="range" id="dial-' + x[0] + '" min="0" max="100" value="' + p.dial[x[0]] + '" data-bind="p.dial.' + x[0] + '" data-live="look"></label>').join('') + '</div><div class="row">' + btn('Auto balance', 'autobal', p.dialByHand ? '' : 'on', tip(p.dialByHand ? 'Set by hand. Press to hand it back to me.' : 'Balanced automatically. Move a dial and it stays where you put it.')) + off('No named looks yet', 'The look is baked in when you render. Named looks chosen by voice are not built yet.') + '</div>') +
      (has || d ? go1(d ? 'Next' : 'Run the edit', 'primary', T.working ? ' disabled' : '') : '<div class="row">' + btn('Run the edit' + ico('next'), 'primary', '', T.working ? ' disabled' : '') + '</div>');
  },
  clips(c, p) {
    if (!p.rec) return head('Clips') + needRec();
    if (!p.clips) return head('Clips') + (working('clips', 'Scoring the talk') || empty('clips', 'No clips yet', btn('Find clips', 'primary', 'pri')));
    const d = durMs(p) || 1;
    return head('Clips', '', off('Scored by pace, not meaning', 'Suggested by pace and word mix, the desktop recorder\'s own score. It does not understand meaning. Suggestions that serve your intention need the AI model. A short renders upright, 9 by 16, cut from the middle of the picture unless you move its frame.')) + staleNote(p, 'clips') +
      stage(player(p, true) + (p.clips.length ? '<div class="timeline" aria-hidden="true">' + p.clips.map(k => '<i class="' + (k.type === 'short' ? 'sh' : 'seg') + (k.on ? '' : ' gone') + '" style="left:' + (k.from / d * 100).toFixed(1) + '%;width:' + Math.max(1.5, (k.to - k.from) / d * 100).toFixed(1) + '%"></i>').join('') + '</div><div class="legend"><span><i class="sq line"></i>Segment</span><span><i class="sq sq2"></i>Short</span><span>' + mmss(d) + '</span></div>' : '') +
        (p.clips.length ? '<div class="list">' + p.clips.map((k, i) => '<div class="item"><div class="grow">' + chk('cl' + i, 'p.clips.' + i + '.on', k.on, esc(k.name) + ' <span class="small">' + mmss(k.from) + '-' + mmss(k.to) + '</span>') + '</div>' + (k.type === 'short' ? '<label class="f frame" title="Frame, left to right"><span>Frame</span><input type="range" id="fx' + i + '" min="0" max="100" value="' + (k.x == null ? 50 : k.x) + '" data-bind="p.clips.' + i + '.x"></label>' : '') + '<div class="acts">' + ib('play', 'Play ' + k.name, 'play:' + i) + outTag(p, k.name) + outBtn(p, k.name) + '</div></div>').join('') + '</div>' : '<p class="mute">Too short for clips</p>'), '', 'Clips') +
      go1(G.isDone(p, 'clips') ? 'Keep these' : 'Find again');
  },
  package(c, p) {
    if (!p.variants) return head('Package') + (working('package', 'Writing titles') || empty('production', 'Nothing written', btn('Write package', 'primary', 'pri')));
    const v = p.variants;
    return head('Package') + staleNote(p, 'package') +
      stage([['ta', 'titleA', 'A', 'from your idea'], ['tb', 'titleB', 'B', 'your strongest line']].map((t, i) => '<label class="f"><span>Title ' + t[2] + ', ' + t[3] + '</span><input type="text" id="' + t[0] + '" data-bind="p.' + t[1] + '" data-log="package" value="' + esc(p[t[1]]) + '"></label><div class="row">' + btn((p.titlePick === i ? ico('check') : '') + 'Lead with ' + t[2], 'pick:' + i, p.titlePick === i ? 'on' : '') + tag((p[t[1]] || '').length + ' / 100', 'line') + '</div>').join(''), '', 'Titles') +
      card('Description', '<textarea id="pdesc" rows="3" aria-label="Description for every platform" data-bind="p.descr" data-log="package">' + esc(p.descr) + '</textarea>' + (p.tags.length ? '<div class="row">' + p.tags.slice(0, 12).map(t => tag(t, 'line')).join('') + '</div>' : '<div class="row">' + tag('No tags', 'dash', 'Tags come from the transcript.') + '</div>')) +
      card('Per platform', PLAT.map(k => '<details><summary>' + PLATNAME[k] + '</summary><pre class="pre">' + esc(Object.entries(v[k]).map(([a, b]) => a + ': ' + (Array.isArray(b) ? b.join(' ') : b)).join('\n\n')) + '</pre></details>').join(''), 'These rebuild when you change a word above. Every change you make is kept so the lane can learn from it.') +
      go1('Next');
  },
  images(c, p) {
    if (!G.isDone(p, 'images') && G.laneState(p, 'images') !== 'stale') return head('Images') + (working('images', 'Pulling frames') || empty('images', 'No frames yet', btn('Pull frames', 'primary', 'pri')));
    return head('Thumbnail', '', off('Real frames only', 'These are real frames from your recording. Generated images need the AI model.')) + staleNote(p, 'images') +
      (p.thumbs.length ? stage('<div class="thumbs">' + p.thumbs.map((t, i) => '<div class="thumb' + (p.thumb === i ? ' on' : '') + '"><img class="pic" src="' + t.url + '" alt="Frame at ' + mmss(t.at) + '">' + btn((p.thumb === i ? ico('check') : '') + mmss(t.at), 'thumb:' + i, p.thumb === i ? 'on' : '', ' aria-pressed="' + (p.thumb === i) + '" aria-label="Pick the frame at ' + mmss(t.at) + '"') + '</div>').join('') + '</div>', '', 'Frames') : empty('images', 'No recording to pull from')) +
      go1('Next');
  },
  schedule(c, p) {
    const it = G.items(p);
    if (!G.isDone(p, 'schedule') && G.laneState(p, 'schedule') !== 'stale') return head('Schedule') + (working('schedule', 'Placing days') || empty('schedule', 'No dates yet', btn('Propose dates', 'primary', 'pri')));
    return head('Schedule') + staleNote(p, 'schedule') +
      stage('<div class="list">' + it.map((n, i) => '<div class="item"><span class="no sq' + (i % 7) + '">' + (i + 1) + '</span><div class="grow"><strong>' + esc(n) + '</strong></div><input type="date" id="d' + i + '" data-when="' + esc(n) + '" value="' + esc(p.plan[n] || '') + '" aria-label="Date for ' + esc(n) + '"></div>').join('') + '</div>' +
        '<div class="row">' + chk('inplan', 'p.inPlan', p.inPlan, 'In the plan', 'This piece is on the plan from our strategy session') + '</div>', '', 'Dates') +
      '<div class="row act">' + btn('To review' + ico('next'), 'primary', 'pri go') + btn(p.hold ? 'Release hold' : 'Hold all', 'hold', p.hold ? 'on' : '') + '</div>';
  },
  review(c, p) {
    const q = G.reviewQueue(S), cur = p && q.includes(p) ? p : null;
    const sug = S.suggestions.map(s => { const x = S.pieces[s.piece]; return x ? '<div class="item"><div class="grow"' + tip(s.why) + '><strong>' + esc(pname(x)) + '</strong> <span class="small">back to ' + laneName(s.to) + '</span><div class="small">' + esc(s.why) + '</div></div>' + btn('Send back', 'takesug:' + s.id) + btn('Leave', 'dropsug:' + s.id) + '</div>' : ''; }).join('');
    const queue = (q.length ? card('Waiting ' + q.length, '<div class="list">' + q.map(x => '<div class="item"><span class="sq sq4"></span><div class="grow"><strong>' + esc(pname(x)) + '</strong><div class="small">' + esc(G.firstDate(x)) + (x.kicks ? ' · sent back ' + x.kicks + 'x' : '') + '</div></div>' + (cur === x ? tag('Open', 'solid') : btn('Open', 'open:' + x.id + ':review')) + '</div>').join('') + '</div>') : '') +
      (sug ? card('Virgil suggests', '<div class="list">' + sug + '</div>', 'Only you send a piece back.') : '');
    if (!cur) {
      const top = p && p.approved ? empty('review', esc(pname(p)) + ': approved', btn('Publish' + ico('next'), 'go:publish', 'pri'))
        : p ? empty('queue', q.length ? 'Open one below' : 'Queue empty', btn('Go to ' + laneName(G.position(p) || 'review'), 'go:' + (G.position(p) || 'route'), 'pri'), 'Not in the queue yet. ' + pname(p) + ' stands at ' + laneName(G.position(p) || 'review') + '. A piece arrives here when every lane before Review is done.')
          : empty('queue', 'Queue empty', '', 'A piece arrives here when every lane before Review is done.');
      return head('Review') + top + queue;
    }
    const it = G.items(p), ck = G.checks(p), pl = G.PLATFORMS.filter(x => p.plats[x]);
    return head(esc(pname(p))) +
      stage((p.rec ? player(p, true) : '') + '<p class="big">' + esc((p.titlePick ? p.titleB : p.titleA) || p.idea) + '</p><div class="row">' + pl.map(x => tag(x, 'line')).join('') + (pl.length ? '' : tag('No platforms on', 'dash')) + '</div>' +
        '<div class="checks" title="These are checks this build can really make. It does not inspect the picture for anything private. That check is not built.">' + ck.map(x => '<div class="step"' + tip(x[1] ? '' : 'Not yet') + '><span class="box ' + (x[1] ? 'yes' : '') + '" aria-hidden="true"></span><span>' + esc(x[0].replace(' (100 characters or fewer)', '')) + (x[1] ? '' : ': not yet') + '</span></div>').join('') + '</div>', '', 'Queue item') +
      '<div class="row act">' + btn(ico('check') + 'Approve', 'primary', 'pri go', ' aria-label="Approve this piece"') + '</div><div class="row">' + off('Posts nothing', 'Approving sets this one piece to go out on its dates. Nothing in this build posts anywhere.') + off('No privacy check', 'It does not inspect the picture for anything private. That check is not built.') + '</div>' +
      card('Dates', '<div class="list">' + it.map((n, i) => '<div class="item"><div class="grow"><strong>' + esc(n) + '</strong></div><input type="date" id="rd' + i + '" data-when="' + esc(n) + '" value="' + esc(p.plan[n] || '') + '" aria-label="Date for ' + esc(n) + '"></div>').join('') + '</div>') +
      queue;
  },
  publish(c, p) {
    if (!p.approved) return head('Publish') + empty('distribution', 'Approve first', btn('Review queue', 'go:review', 'pri'), 'Nothing goes out until you approve this piece in the queue.');
    const it = G.items(p), pl = G.PLATFORMS.filter(x => p.plats[x]), t = today();
    return head('Publish', '', off('Posting not connected', 'This build posts nothing anywhere. Posting needs the small server and your sign-in to each platform. Until then, download the package and post it by hand.')) +
      stage('<div class="row">' + tag(p.hold ? 'On hold' : 'Approved', p.hold ? 'dash' : 'solid') + pl.map(x => tag(x, 'line')).join('') + (pl.length ? '' : tag('No platforms on', 'dash')) + '</div>' +
        '<div class="list">' + it.map((n, i) => { const d = p.plan[n], isDue = d <= t && !p.hold, o = p.outs[n]; return '<div class="item"><span class="no sq' + (i % 7) + '">' + (i + 1) + '</span><div class="grow"><strong>' + esc(n) + '</strong>' + (o ? '<div class="small">' + o.w + ' x ' + o.h + ' · ' + mmss(o.ms) + '</div>' : '') + '</div>' + tag(p.hold ? 'Held' : isDue ? 'Due ' + d : d || 'No date', isDue ? 'solid' : 'dash') + '<div class="acts">' + outTag(p, n) + outBtn(p, n) + '</div></div>'; }).join('') + '</div>' +
        '<div class="row">' + btn('Render missing', 'renderall', '', T.render ? ' disabled' : '') + (T.render ? '<span id="rprog" class="small"></span>' : '') + '</div>', '', 'Files to post') +
      '<div class="row act">' + btn(ico('download') + 'Package', 'pack', 'pri go', ' title="Download the package and post it by hand"') + btn(p.hold ? 'Release hold' : 'Hold all', 'hold', p.hold ? 'on' : '') + btn('Next' + ico('next'), 'primary') + '</div>';
  },
  reply(c, p) {
    return head('Reply') + empty('reply', 'Comments not connected', btn('Learn' + ico('next'), 'go:learn', 'pri'), 'No comments are read in this build, and none are invented. Reading and answering them needs the small server and your sign-in to each platform. YouTube and Instagram allow it. LinkedIn does through a programme it vets. TikTok does not offer it.');
  },
  learn(c, p) {
    const ch = S.changes.filter(x => x.piece === p.id), kicks = p.history.filter(h => h.type === 'kicked');
    return head('Learn', '', off('No audience data', 'No audience results are read in this build, and none are invented. What is real is below: what you changed and what you sent back.')) +
      stage('<h2>Your changes ' + ch.length + '</h2>' + (ch.length ? '<div class="list">' + ch.map(x => '<div class="item"><div class="grow">' + tag(laneName(x.lane), 'line') + ' <span class="small">' + esc(x.field) + '</span><div class="small"><s>' + esc(x.before) + '</s></div><div>' + esc(x.after) + '</div></div></div>').join('') + '</div>' : '<p class="mute">None yet</p>') +
        '<h2>Sent back ' + kicks.length + '</h2>' + (kicks.length ? '<div class="list">' + kicks.map(k => '<div class="item"><div class="grow">To ' + esc(laneName(k.to)) + (k.note ? ': ' + esc(k.note) : '') + '<div class="small">Redone: ' + esc(k.stale.map(laneName).join(', ') || 'nothing') + '</div></div></div>').join('') + '</div>' : '<p class="mute">Never</p>'), '', 'What you changed') +
      '<div class="row act">' + (p.learned ? tag('Piece done', 'solid') + btn('Arc' + ico('next'), 'go:arc', 'pri go') : p.approved ? btn('Finish, open next' + ico('next'), 'primary', 'pri go') : btn('Review queue' + ico('next'), 'go:review', 'pri go')) + '</div>';
  },
  library(c) {
    const tab = S.cur.lib || 'pieces', q = (S.q || '').toLowerCase(), hit = t => !q || t.toLowerCase().includes(q);
    let body = '';
    if (tab === 'campaigns') body = '<div class="list">' + S.camps.map(k => hit(k.name + ' ' + k.intent) ? '<div class="item"><span class="sq sq6"></span><div class="grow"' + tip(k.intent) + '><strong>' + esc(k.name || 'Untitled') + '</strong><div class="small clamp">' + esc(k.intent || 'No intention yet') + '</div></div>' + tag(plural(k.pieces.length, 'piece'), 'dash') + btn(k.id === c.id ? 'Open' : 'Switch', 'camp:' + k.id) + '</div>' : '').join('') + '</div><div class="row">' + btn(ico('plus') + 'Campaign', 'newcamp', 'pri', ' aria-label="Start a new campaign"') + '</div>';
    if (tab === 'pieces') body = c.pieces.length ? '<div class="list">' + c.pieces.map((id, i) => { const p = S.pieces[id], st = G.status(p); return hit(p.beat + ' ' + p.idea + ' ' + p.desc + ' ' + st[0]) ? '<div class="item"><span class="no sq' + (i % 7) + '">' + (i + 1) + '</span><div class="grow"' + tip(p.desc) + '><strong>' + esc(p.beat) + '</strong>' + (p.idea ? '<div class="small clamp">' + esc(p.idea) + '</div>' : '') + '</div>' + stTag(st) + btn('Open', 'make:' + id) + '</div>' : ''; }).join('') + '</div>' : '<p class="mute" title="Build the arc from Vision.">No pieces yet</p>';
    if (tab === 'assets') {
      let rows = [];
      c.pieces.forEach(id => {
        const p = S.pieces[id], n = pname(p), old = l => G.laneState(p, l) === 'stale' ? ' (out of date)' : '';
        if (p.rec) rows.push(['Recording', p.rec.name + ', ' + mmss(p.rec.ms) + ', ' + size(p.rec.bytes), n, id, 'capture']);
        if (p.words) rows.push(['Transcript', p.words.length + ' words', n, id, 'edit']);
        if (p.captions) rows.push(['Captions', p.captions.length + ' lines' + old('edit'), n, id, 'edit']);
        (p.clips || []).forEach(k => { if (k.on) rows.push([k.type === 'short' ? 'Short' : 'Segment', k.name + ', ' + mmss(k.from) + ' to ' + mmss(k.to) + old('clips'), n, id, 'clips']); });
        if (p.variants) rows.push(['Package', (p.titlePick ? p.titleB : p.titleA) + old('package'), n, id, 'package']);
        if (p.thumbs.length) rows.push(['Image', p.thumbs.length + ' frames' + old('images'), n, id, 'images']);
      });
      rows = rows.filter(r => hit(r.join(' ')));
      body = rows.length ? '<div class="list">' + rows.map(r => '<div class="item">' + tag(r[0], 'line') + '<div class="grow"><strong>' + esc(r[1]) + '</strong><div class="small">' + esc(r[2]) + '</div></div>' + btn(ico(LOOK[r[4]][0]) + '<span class="lbl">' + laneName(r[4]) + '</span>', 'open:' + r[3] + ':' + r[4], '', ' aria-label="Open in ' + laneName(r[4]) + '"') + '</div>').join('') + '</div>' : '<p class="mute" title="Assets appear here as each lane makes them.">Nothing here</p>';
    }
    if (tab === 'rules') {
      const ks = Object.keys(S.rules).filter(k => S.rules[k].length);
      body = (ks.length ? ks.map(k => '<h2>' + esc(laneName(k)) + '</h2><div class="list">' + S.rules[k].map((r, i) => hit(r) ? '<div class="item"><div class="grow">' + esc(r) + '</div>' + btn('Forget', 'delrule:' + k + ':' + i) + '</div>' : '').join('') + '</div>').join('') : '<p class="mute" title="On any screen, tell Virgil what you like and it is kept here.">No rules yet</p>') +
        '<h2 title="Tell Virgil in your own words when a lane is ready to run without you. It says back what it heard before anything changes.">Who goes first</h2><p>' + (S.release.all ? 'Virgil, every lane, since ' + esc(S.release.all.at.slice(0, 10)) + '. "' + esc(S.release.all.words) + '"' : Object.keys(S.release.lanes).length ? 'Virgil, in ' + esc(Object.keys(S.release.lanes).map(laneName).join(', ')) : 'You. Virgil shows you first.') + '</p>' + (G.released(S, 'publish') ? '<div class="row">' + btn('Take it back', 'revoke:all') + '</div>' : '');
    }
    const kept = 'Everything is kept in this browser on this machine' + (DB.durable ? '' : ', and this browser is refusing storage, so it will be lost when the page closes') + '.';
    return head('Library') + '<div class="row">' + [['campaigns', 'Campaigns'], ['pieces', 'Pieces'], ['assets', 'Assets'], ['rules', 'Rules']].map(t => btn(t[1], 'lib:' + t[0], tab === t[0] ? 'on' : '')).join('') + '</div>' +
      '<input type="text" id="find" data-find="1" aria-label="Find anything" value="' + esc(S.q || '') + '" placeholder="Find">' +
      stage('<div id="libbody" class="col">' + body + '</div>', '', 'Library') +
      card('Storage', '<div class="row">' + (DB.durable ? tag('On this device', 'line', kept) : '<span class="tag warn" title="' + esc(kept) + '">Will be lost on close</span>') + (T.room ? tag(size(T.room.used) + ' of ' + size(T.room.quota), 'line') : '') + '</div>' +
        '<div class="row">' + btn(ico('download') + 'Save library', 'exportlib', '', ' title="Save the whole library as one file"') + (T.confirm === 'import' ? btn('Replace what is here', 'importlib', 'bad') + btn('Keep mine', 'cancel') : btn('Restore', 'ask:import', '', ' title="Bring a library back"')) + '<input type="file" id="libfile" accept=".mobrec" hidden>' + (T.confirm === 'clean' ? btn('Clear all, recordings too', 'clean', 'bad') + btn('Keep it', 'cancel') : btn('Start clean', 'ask:clean')) + '</div>');
  }
};

// What Virgil says: [short line, doing now, needs from you, the whole sentence].
// Rule-based from the real state of the piece. No AI model is connected.
function virgil(v, c, p) {
  const run = S.mode === 'run';
  if (v === 'vision') return c.pieces.length ? [plural(c.pieces.length, 'piece') + '.', [], 'Intention', 'Change the intention any time and I will keep to it.'] : ['What is it for?', [], 'Intention', 'Before we make anything, tell me what this is for. Every piece gets shaped around it.'];
  if (v === 'arc') { const n = c.pieces.find(id => !S.pieces[id].learned), q = G.reviewQueue(S).length; return [!c.pieces.length ? 'No arc yet.' : (q ? q + ' to review. ' : '') + (n ? S.pieces[n].beat + ' is next.' : 'All done.'), [], 'Pick a piece', n ? S.pieces[n].beat + ' stands at ' + laneName(G.position(S.pieces[n]) || 'learn') + '.' : '']; }
  if (v === 'library') return ['All you made.', [], 'Nothing', 'Everything you have made is here, with where each piece stands.'];
  if (v === 'review') { const q = G.reviewQueue(S); return q.length ? ['One at a time.', ['Holding until you approve'], 'Approve or send back', 'Set the date for each item, then approve the piece or send it back and say why.'] : ['Queue empty.', [], 'Nothing']; }
  if (!p) return ['Pick a piece.', [], 'A piece'];
  const st = G.laneState(p, v), w = T.working === v;
  if (st === 'stale') return ['Out of date. Say go.', [], 'Go', 'This was made before the piece went back. It is out of date. Say go and I redo it.'];
  const nl = G.ROUTE_OPTIONS.filter(o => p.lanes[o[0]] !== false).length;
  switch (v) {
    case 'route': return [nl + ' of ' + G.ROUTE_OPTIONS.length + ' lanes on.', [], 'Confirm', 'Turn off any lane this piece does not need.'];
    case 'idea': return ['Three ways in.', [], 'Angle and hook', 'Pick one, or write your own hook.'];
    case 'setup': return ['Tick, then go.', [], 'Go', run ? 'After you record, I run the rest and stop at the review queue.' : 'I walk you through each lane and wait for you.'];
    case 'capture': return T.cap ? ['Recording. Just talk.', ['Recording'], 'Press Stop', 'I am not listening for commands until you press Stop.'] : p.rec ? ['Got it, ' + mmss(p.rec.ms) + '.', [], 'Say go', run && restAuto(p).length ? 'Say go and I take it from here.' : 'The recording is kept.'] : ['Ready when you are.', [], 'Record', 'Camera or screen.'];
    case 'edit': return [w ? 'Editing.' : T.working === 'transcribe' ? 'Transcribing.' : st === 'done' ? (outState(p, 'Main video') === 'ready' ? 'Cut is rendered.' : 'Edit done. Render when ready.') : p.words ? 'Say go.' : 'I need the words.', w ? ['Cutting', 'Captioning'] : [], st === 'done' ? 'Nothing' : p.words ? 'Go' : 'Words', st === 'done' ? 'Send it back if the cut is wrong.' : 'Paste the words, or let me transcribe on this machine.'];
    case 'clips': { const cl = (p.clips || []).filter(x => x.on); return [w ? 'Scoring.' : p.clips ? plural(cl.filter(x => x.type === 'segment').length, 'segment') + ', ' + plural(cl.filter(x => x.type === 'short').length, 'short') + '.' : 'Say go.', w ? ['Scoring'] : [], p.clips ? 'Untick what you skip' : 'Go', 'Found by pace. Play each one. You know which serve the main piece.']; }
    case 'package': return [w ? 'Writing.' : p.variants ? 'Pick a title.' : 'Say go.', w ? ['Titles', 'Tags'] : [], p.variants ? 'Words, if you want' : 'Go', 'Title A is your idea. Title B is the strongest line you said. Change any word and I keep the change.'];
    case 'images': return [w ? 'Pulling frames.' : p.thumbs.length ? plural(p.thumbs.length, 'real frame') + '.' : 'Say go.', w ? ['Pulling frames'] : [], p.thumbs.length ? 'Pick a frame' : 'Go'];
    case 'schedule': return [w ? 'Placing.' : st === 'done' ? 'Dated from tomorrow.' : 'Say go.', [], st === 'done' ? 'Move any date' : 'Go', 'We set the final dates together in the queue.'];
    case 'publish': return [!p.approved ? 'Holding for approval.' : p.hold ? 'On hold.' : 'Packed. Post by hand.', [], p.approved ? 'Download' : 'Approve', 'I cannot post yet in this build.'];
    case 'reply': return ['Comments not connected.', [], 'Nothing', 'I cannot read comments yet. That needs the small server. I will not make any up.'];
    case 'learn': return [p.learned ? 'Piece done.' : 'No audience data yet.', [], p.approved ? 'Finish' : 'Approve first', 'What I have is real: what you changed and what you sent back. That is what the lanes learn from.'];
  }
  return ['', [], ''];
}
// The status numbers at the top of the right rail. Only what is really known.
function stats(c, p) {
  const n = [num(G.reviewQueue(S).length, 'queue', 'Pieces waiting for review'), num(c.pieces.filter(id => S.pieces[id].learned).length + '/' + c.pieces.length, 'pieces', 'Pieces finished')];
  if (p) {
    const on = G.PIECE_LANES.filter(l => G.on(p, l));
    n.push(num(on.filter(l => G.isDone(p, l.id)).length + '/' + on.length, 'lanes', 'Lanes done for this piece'));
    if (p.rec) n.push(num(mmss(p.rec.ms), 'take'));
    if (p.words) n.push(num(p.words.length, 'words'));
    if (p.clips) n.push(num(p.clips.filter(k => k.on).length, 'clips', 'Clips kept'));
  }
  return '<div class="stats">' + n.join('') + '</div>';
}
function panel(v, c, p) {
  const t = T.pending ? [T.heard, [], 'Yes or no'] : virgil(v, c, p), r = S.rules[v] || [];
  const canRun = p && p.rec && !T.run && !T.working && restAuto(p).length && G.lane(v) && v !== 'capture';
  const back = p ? G.PIECE_LANES.filter(l => G.on(p, l) && l.id !== 'review' && G.PIECE_LANES.indexOf(l) < G.PIECE_LANES.findIndex(x => x.id === (G.position(p) || 'learn')) && G.PIECE_LANES.indexOf(l) < G.PIECE_LANES.findIndex(x => x.id === 'review')) : [];
  say(t[0]);
  const own = G.released(S, 'publish');
  return '<aside aria-label="Virgil">' + stats(c, p) +
    '<div class="vhead"><strong title="Virgil follows fixed rules here. No AI model is connected yet.">Virgil</strong>' + tag(own ? 'On its own' : 'Supervised', 'line') +
    ib('mic', T.listening ? 'Listening' : 'Talk', 'listen', T.listening ? 'on' : '', T.cap ? ' disabled' : '') + ib(S.speak ? 'speaker' : 'mute', S.speak ? 'Voice on' : 'Voice off', 'speak', S.speak ? 'on' : '', ' aria-pressed="' + !!S.speak + '"') + '</div>' +
    '<p class="says" aria-live="polite"' + tip(t[3]) + '>' + esc(t[0]) + '</p>' +
    (T.heard && !T.pending ? '<p class="heard" aria-live="polite">' + esc(T.heard) + '</p>' : '') +
    (T.pending ? '<div class="row">' + btn('Yes', 'yesgrant', 'pri') + btn('No', 'cancel') + '</div>' : '') +
    (t[1].length ? '<ul aria-label="Doing now">' + t[1].map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') +
    (t[2] && t[2] !== 'Nothing' ? '<p class="need"><span>You</span><strong>' + esc(t[2]) + '</strong></p>' : '') +
    (T.run ? '<div class="row">' + btn(ico('pause') + 'Pause', 'pause') + '</div>' : canRun ? '<div class="row">' + btn('Run the rest', 'run', '', ' title="Run the rest for me"') + '</div>' : '') +
    '<form id="cmdf" class="say" autocomplete="off"><input type="text" id="cmd" aria-label="Tell Virgil" placeholder="Tell Virgil" title="next, open clips, send it back to edit"><button type="submit" class="btn round" aria-label="Send" title="Send">' + ico('next') + '</button></form>' +
    (back.length ? '<details id="kickbox"><summary>Send back</summary><div class="col" title="Work made after that lane is kept and marked out of date until it is redone."><label class="f"><span>Back to</span><select id="kickto">' + back.slice().reverse().map(l => '<option value="' + l.id + '">' + l.name + '</option>').join('') + '</select></label><label class="f"><span>Change what</span><input type="text" id="kicknote" placeholder="Cut the middle tighter"></label><div class="row">' + btn('Send it back', 'kick') + '</div></div></details>' : '') +
    '<details id="rulesbox"' + (T.rules ? ' open' : '') + '><summary>Rules ' + r.length + '</summary><div class="col">' + (r.length ? '<ul class="rules">' + r.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') +
    '<label class="f"><span>Rule for ' + esc(laneName(v)) + '</span><input type="text" id="teach" placeholder="I like tighter cuts"></label><div class="row">' + btn('Keep rule', 'teach') + '</div></div></details>' +
    (v === 'vision' || v === 'library' ? '<div class="row">' + off('No AI yet', 'Virgil follows fixed rules here. No AI model is connected yet.') + off('No posting or results', 'Build 2. Recording, transcript work, automatic sound and picture balancing, rendering, clips, vertical shorts, captions, frames, the review queue and sending a piece back are real. Posting, comments, results and the AI model are not connected, and nothing is faked in their place.') + '</div>' : '') + '</aside>';
}
// The left rail on wide screens: the pieces of this campaign, one small color chip each.
function railList(c) {
  return '<nav class="pieces" aria-label="Pieces"><h2' + tip(c.intent) + '>' + esc(c.name || 'New campaign') + '</h2>' + (c.pieces.length ? c.pieces.map((id, i) => {
    const p = S.pieces[id];
    return '<button type="button" data-act="make:' + id + '"' + (S.cur.piece === id ? ' aria-current="true"' : '') + tip(G.status(p)[0]) + '><i class="sq sq' + (i % 7) + '" aria-hidden="true"></i><span>' + esc(p.beat) + '</span><em>' + (p.learned ? 'done' : p.approved ? 'ok' : G.staleLanes(p).length ? 'redo' : i + 1) + '</em></button>';
  }).join('') : '<p>No pieces yet</p>') + '</nav>';
}

function render() {
  const c = C(), p = P(); let v = S.cur.view;
  const a = document.activeElement, aid = a && a.id; let pos = null;
  try { if (a && a.selectionStart != null) pos = a.selectionStart; } catch (e) { /* not a text field */ }
  const pv = document.getElementById('player'), keep = pv && !pv.paused ? pv.currentTime : null;
  if (!VIEW[v]) v = S.cur.view = 'arc';
  const needs = !['vision', 'arc', 'library', 'review'].includes(v);
  const moved = v !== T.shown; T.shown = v;
  const was = app.querySelector('.strip'), wasX = was ? was.scrollLeft : null;
  const body = needs && !p ? head(esc(laneName(v))) + empty(LOOK[v][0], 'Pick a piece', btn('Arc', 'go:arc', 'pri'), 'Every lane works on one piece.') : VIEW[v](c, p);
  let strip = '';
  G.LANES.forEach((l, i) => {
    if (i === 2 || i === 11) strip += '<span class="gap"></span>';
    const st = p && l.level !== 'campaign' ? G.laneState(p, l.id) : '';
    strip += '<button type="button" data-act="go:' + l.id + '" class="c-' + LOOK[l.id][1] + ' ' + (l.id === v ? 'cur ' : '') + st + '"' + (l.id === v ? ' aria-current="step"' : '') + (st === 'off' ? ' title="Off for this piece. You can still open it"' : st === 'stale' ? ' title="Out of date. Needs redoing"' : '') + '>' + ico(LOOK[l.id][0]) + l.name + (st === 'stale' ? ' <span class="redo">redo</span>' : '') + '</button>';
  });
  const q = G.reviewQueue(S).length;
  app.innerHTML = '<header class="top"><span class="brand">MOB Recorder</span><span class="where' + (p ? ' has' : '') + '"><span class="camp">' + esc(c.name || 'New campaign') + (p ? ' <span aria-hidden="true">/</span> ' : '') + '</span>' + (p ? '<strong>' + esc(pname(p)) + '</strong>' : '') + '</span>' +
    '<div class="tools">' + btn(ico('queue') + (q ? '<b>' + q + '</b>' : ''), 'go:review', 'round count' + (v === 'review' ? ' on' : ''), ' aria-label="Queue (' + q + ')" title="Review queue"') + ib('library', 'Library', 'go:library', v === 'library' ? 'on' : '') + '</div>' +
    '<nav class="strip" aria-label="Lanes">' + strip + '</nav></header>' +
    '<div class="wrap">' + railList(c) + '<main id="main" tabindex="-1"' + (moved ? ' class="enter"' : '') + '>' + (T.heard && !T.pending ? '<p class="toast" aria-hidden="true">' + esc(T.heard) + '</p>' : '') + body + '</main>' + panel(v, c, p) + '</div>';
  if (aid) { const e = document.getElementById(aid); if (e) { e.focus(); if (pos != null) { try { e.setSelectionRange(pos, pos); } catch (x) { /* not a text field */ } } } }
  const live = document.getElementById('live'); if (live && T.cap) live.srcObject = T.cap.stream;
  const pl = document.getElementById('player');
  if (pl && p) recUrl(p).then(u => {
    if (!u || !pl.isConnected) return;
    pl.src = u; if (keep != null) { pl.currentTime = keep; pl.play().catch(() => {}); }
    pl.addEventListener('ended', () => { if (!p.watched) { p.watched = true; save(); if (S.cur.view === 'review') render(); } }, { once: true });
    const tr = document.getElementById('captrack'); if (tr && p.captions) tr.src = URL.createObjectURL(new Blob([M.toVtt(p.captions)], { type: 'text/vtt' }));
  });
  if (p) app.querySelectorAll('video[data-out]').forEach(async el => {
    const n = el.getAttribute('data-out'), o = p.outs[n]; if (!o) return;
    const key = p.id + n + o.at;
    if (!T.outUrl[key]) { const b = await DB.get('blobs', outKey(p, n)); if (!b) return; T.outUrl[key] = URL.createObjectURL(b); }
    if (el.isConnected) el.src = T.outUrl[key];
  });
  if (moved) { hideTip(); window.scrollTo(0, 0); }
  // Keep the lane strip where it was, and glide to the current lane when the screen changes.
  const s = app.querySelector('.strip'), cur = s && s.querySelector('.cur');
  if (s && wasX != null) s.scrollLeft = wasX;
  if (cur && (moved || wasX == null)) {
    const x = Math.max(0, cur.offsetLeft - s.clientWidth / 2 + cur.clientWidth / 2);
    s.scrollTo({ left: x, behavior: wasX == null || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  save();
}
function getPath(path) { const parts = path.split('.'); let o = parts[0] === 'p' ? P() : parts[0] === 'c' ? C() : S; for (let i = 1; i < parts.length && o != null; i++) o = o[parts[i]]; return o; }
function setPath(path, val) { const parts = path.split('.'); let o = parts[0] === 'p' ? P() : parts[0] === 'c' ? C() : S; if (!o) return; for (let i = 1; i < parts.length - 1; i++) { o = o[parts[i]]; if (o == null) return; } o[parts[parts.length - 1]] = val; }

// ---------- tap to read ----------
// A title tooltip never opens under a finger, so a tap shows the same words.
let tipEl = null, tipFor = '', tipTimer = null;
function hideTip() { clearTimeout(tipTimer); if (tipEl) tipEl.remove(); tipEl = null; tipFor = ''; }
function showTip(text, at) {
  hideTip();
  tipEl = document.createElement('div'); tipEl.className = 'tip'; tipEl.setAttribute('role', 'status'); tipEl.textContent = text; tipFor = text;
  document.body.appendChild(tipEl);
  const w = tipEl.offsetWidth, h = tipEl.offsetHeight, below = at.bottom + 8;
  tipEl.style.left = Math.max(12, Math.min(at.left + at.width / 2 - w / 2, document.documentElement.clientWidth - w - 12)) + 'px';
  tipEl.style.top = Math.max(12, below + h > window.innerHeight - 12 ? at.top - h - 8 : below) + 'px';
  tipTimer = setTimeout(hideTip, 8000);
}
document.addEventListener('click', e => {
  const t = e.target;
  if (!t.closest || t.closest('.tip')) return;
  if (t.tagName === 'INPUT' && !e.detail) return; // the second click a label sends to its checkbox
  const ctl = t.closest('button,a,input,textarea,select,summary,label,video');
  // Controls still do their job. Only a long explanation is shown after it, and only for touch.
  const el = ctl ? (window.matchMedia('(pointer: coarse)').matches && ctl.matches('button,label') && (ctl.title || '').length > 30 ? ctl : null) : t.closest('[title]');
  const text = el && el.title;
  if (!text || (!ctl && text === tipFor)) return hideTip();
  const at = el.getBoundingClientRect();
  setTimeout(() => showTip(text, at), 0);
}, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape') hideTip(); });
window.addEventListener('scroll', hideTip, { passive: true });

const before = {};
app.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; const a = b.getAttribute('data-act').split(':'); const f = ACT[a[0]]; if (f) f(a[1], a[2]); });
app.addEventListener('focusin', e => { const b = e.target.getAttribute && e.target.getAttribute('data-bind'); if (b && e.target.getAttribute('data-log')) before[b] = getPath(b); });
app.addEventListener('input', e => {
  const t = e.target;
  if (t.getAttribute('data-find')) { S.q = t.value; return render(); }
  const b = t.getAttribute('data-bind'); if (!b) return;
  setPath(b, t.type === 'range' ? +t.value : t.value);
  if (t.getAttribute('data-live') === 'look') { P().dialByHand = true; const v = document.getElementById('player'); if (v) v.style.filter = look(P()); }
  save();
});
app.addEventListener('change', e => {
  const t = e.target, p = P();
  const w = t.getAttribute('data-when');
  if (w && p) { try { G.setWhen(S, p, w, t.value); } catch (x) { T.heard = x.message; } return render(); }
  const lg = t.getAttribute('data-log'), b = t.getAttribute('data-bind');
  if (lg && b && p) { G.logChange(S, p.id, lg, b.split('.').pop(), before[b] || '', t.value); before[b] = t.value; if (p.variants) p.variants = M.buildVariants(p); return save(); }
  if (t.id === 'bringfile' && t.files[0] && p) return bringIn(t.files[0]);
  if (t.id === 'libfile' && t.files[0]) return bringLibrary(t.files[0]);
  if (t.type === 'range' && b && b.indexOf('p.clips.') === 0) return render();
  const s = t.getAttribute('data-set'); if (!s) return;
  setPath(s, t.checked);
  if (p && (s.indexOf('p.lanes.') === 0 || s.indexOf('p.clips.') === 0) && G.isDone(p, 'schedule')) G.proposePlan(p, G.addDays(today(), 1));
  render();
});
app.addEventListener('toggle', e => { if (e.target.id === 'rulesbox') T.rules = e.target.open; }, true);
app.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'cmdf') { const i = document.getElementById('cmd'); const v = i.value; i.value = ''; command(v); } });

async function bringLibrary(file) {
  try {
    const lib = await unpack(file), st = G.migrate(lib.state);
    if (!st) throw new Error('The library file holds no campaigns.');
    for (const k of await DB.keys('blobs')) await DB.del('blobs', k);
    for (const f of lib.files) await DB.put('blobs', f.key, new Blob([await f.blob.arrayBuffer()], { type: f.blob.type }));
    Object.keys(T.url).forEach(k => URL.revokeObjectURL(T.url[k])); T.url = {}; T.outUrl = {};
    S = st; T.confirm = null; T.room = await DB.room();
    T.heard = 'Restored: ' + Object.keys(S.pieces).length + ' pieces, ' + lib.files.length + ' files, saved ' + String(lib.made).slice(0, 10) + '.';
  } catch (e) { T.confirm = null; T.heard = 'Restore failed: ' + e.message; }
  render();
}
async function bringIn(file) {
  const p = P();
  try {
    const v = await M.loadVideo(file); const ms = Math.round((Number.isFinite(v.duration) ? v.duration : 0) * 1000); URL.revokeObjectURL(v.src);
    await DB.put('blobs', recKey(p), file); dropUrl(p);
    p.rec = { name: file.name, ms, mime: file.type, bytes: file.size, w: v.videoWidth, h: v.videoHeight, at: new Date().toISOString() }; G.newTake(p);
    T.room = await DB.room();
  } catch (e) { T.capErr = e.message; }
  render();
}

function fresh() { const s = G.newState(); const c = G.newCamp(); s.camps.push(c); s.cur.camp = c.id; s.speak = false; return s; }
async function boot() {
  let saved = null;
  try { saved = await DB.get('kv', 'state'); } catch (e) { saved = null; }
  if (!saved) { try { const old = localStorage.getItem('mobrec.flow.v1'); if (old) saved = JSON.parse(old); } catch (e) { saved = null; } }
  S = (saved && G.migrate(saved)) || fresh();
  if (!C()) { const c = G.newCamp(); S.camps.push(c); S.cur.camp = c.id; }
  DB.keep(); T.room = await DB.room();
  render();
  window.__mob = { S: () => S, G, M, T, ACT, command, DB, pack, unpack }; // for the smoke run and for looking under the hood
}
boot();
