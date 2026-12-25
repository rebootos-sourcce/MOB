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
    if (!p.rec) need(p, 'There is no recording yet.');
    if (!p.words || !p.words.length) need(p, 'I need the transcript before I can edit. Give me one on this screen.');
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
    if (!p.words || !p.words.length) need(p, 'I need the transcript to find the clips.');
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
  if (!b) throw new Error('There is no recording to render from.');
  const o = {
    keep: M.keepRanges(p.cuts ? p.cuts.list : [], durMs(p), k ? k.from : 0, k ? k.to : durMs(p)),
    shape: k && k.type === 'short' ? 'vertical' : 'full', x: k && k.x != null ? k.x : 50,
    filter: M.lookFilter(p.dial), captions: p.capsOn ? p.captions : null,
    gainDb: p.sound ? p.sound.gainDb : 0, level: !(p.sound && p.sound.silent)
  };
  if (!o.keep.length) throw new Error('Nothing is left of ' + name + ' after the cuts.');
  T.render = { name, pct: 0 }; render();
  try {
    const r = await M.renderVideo(b, o, f => { if (T.render) T.render.pct = f; const e = document.getElementById('rprog'); if (e) e.textContent = Math.round(f * 100) + '%'; });
    await DB.put('blobs', outKey(p, name), r.blob);
    p.outs[name] = { bytes: r.blob.size, ms: r.ms, w: r.w, h: r.h, mime: r.mime, tookMs: r.tookMs, sig: sig(p, k), at: new Date().toISOString() };
  } finally { T.render = null; }
  T.room = await DB.room();
}
function restAuto(p) { return G.LANES.filter(l => l.auto && G.on(p, l) && !G.isDone(p, l.id)); }

function go(v) { T.run = null; T.working = null; T.heard = ''; T.confirm = null; T.capErr = ''; S.cur.view = v; render(); const m = document.getElementById('main'); if (m) m.focus(); }
function done(p, id) { G.complete(S, p, id, 'owner'); go(G.nextOf(p, id)); }
async function runLane(p, id) {
  T.working = id; render();
  try { await DO[id](p); T.working = null; return true; }
  catch (e) { T.working = null; T.heard = e.need ? e.message : 'That did not work: ' + e.message; return false; }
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
    try { G.approve(S, p.id, 'guide'); T.heard = 'This piece was on the plan and you released me for publishing, so I approved it. Take that back any time.'; } catch (e) { /* stays in the queue for him */ }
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
  } catch (e) { T.cap = null; T.capErr = e && e.name === 'NotAllowedError' ? 'The browser did not give access. Allow the camera, microphone or screen and try again.' : 'Could not start: ' + (e && e.message || e); render(); }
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
  const again = !!p.rec;
  p.rec = { name: 'Recording, ' + p.beat, ms: r.ms, mime: r.mime, bytes: r.blob.size, w: r.w, h: r.h, fps: r.fps, vbps: r.vbps, mode: r.mode, at: new Date().toISOString() };
  p.outs = {}; p.sound = null; p.bal = null;
  p.words = null; p.wordsFrom = null; p.thumbs = [];
  if (again && G.isDone(p, 'capture')) G.complete(S, p, 'capture', 'owner'); // a new take puts later work out of date
  T.room = await DB.room();
  render();
}

// ---------- what the big button does on each screen ----------
const PRIMARY = {
  vision(c) {
    if (!c.pieces.length) {
      if (!c.intent.trim()) { T.heard = 'Tell me what you are trying to do first. One sentence is enough.'; return render(); }
      [[['The piece', c.intent]], BEATS, LONG][c.span].forEach(x => { const p = G.newPiece(c.id, x[0], x[1]); S.pieces[p.id] = p; c.pieces.push(p.id); });
      S.cur.piece = c.pieces[0];
    }
    go('arc');
  },
  arc(c) { const n = c.pieces.find(id => !S.pieces[id].learned); if (n) { S.cur.piece = n; go(G.position(S.pieces[n]) || 'route'); } else { T.heard = 'Every piece in this arc is done. Add a piece first.'; render(); } },
  route(c, p) { done(p, 'route'); },
  idea(c, p) { if (!p.hook) p.hook = HOOKS[p.angle]; done(p, 'idea'); },
  setup(c, p) { done(p, 'setup'); },
  capture(c, p) {
    if (T.cap) return stopRec(true);
    if (!p.rec) { T.heard = 'Record first, or bring in a recording you already have.'; return render(); }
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
  try { G.approve(S, p.id, 'owner'); T.heard = 'Approved. ' + pname(p) + ' is set to go out on its dates.'; const q = G.reviewQueue(S)[0]; if (q) S.cur.piece = q.id; }
  catch (e) { T.heard = e.message; }
  render();
}
function kick(to, note) {
  const p = P(); if (!p) return;
  try {
    const r = G.kickBack(S, p.id, to, note, 'owner');
    S.cur.view = to;
    T.heard = 'Sent back to ' + laneName(to) + '.' + (r.stale.length ? ' Out of date now, kept, and I will redo them: ' + r.stale.map(laneName).join(', ') + '.' : '') + (note ? ' I kept your note as a rule for ' + laneName(to) + '.' : '');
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
  async render(a) { const p = P(); try { await renderOut(p, a); T.heard = a + ' is rendered: cuts applied, sound levelled, look and captions baked in.'; } catch (e) { T.heard = 'Rendering did not finish: ' + e.message; } render(); },
  async renderall() { const p = P(); try { for (const n of G.items(p)) if (outState(p, n) !== 'ready') await renderOut(p, n); T.heard = 'Everything this piece sends out is rendered.'; } catch (e) { T.heard = 'Rendering stopped: ' + e.message; } render(); },
  async dlout(a) { const p = P(), b = await DB.get('blobs', outKey(p, a)); if (b) dl(b, p.beat + ' ' + a + '.' + (/mp4/.test(b.type) ? 'mp4' : 'webm')); },
  async autobal() { const p = P(), b = await DB.get('blobs', recKey(p)); if (!b) return; p.dialByHand = false; try { const a = await M.autoBalance(b, durMs(p)); p.dial = a.dial; p.bal = a.measured; T.heard = 'Picture balanced from your frames.'; } catch (e) { T.heard = 'Could not read the frames: ' + e.message; } render(); },
  async exportlib() { const files = []; for (const k of await DB.keys('blobs')) files.push({ key: k, blob: await DB.get('blobs', k) }); dl(pack(JSON.parse(JSON.stringify(S)), files), 'MOB Recorder library ' + today() + '.mobrec'); T.heard = 'Library saved as one file: ' + files.length + ' recordings and renders inside.'; render(); },
  importlib() { document.getElementById('libfile').click(); },
  async again() { const p = P(); dropUrl(p); await DB.del('blobs', recKey(p)); p.rec = null; p.words = null; p.thumbs = []; render(); },
  bring() { document.getElementById('bringfile').click(); },
  async words(a) {
    const p = P();
    if (a === 'paste') { const e = document.getElementById('tx'); const t = e ? e.value.trim() : ''; if (!t) { T.heard = 'Paste or type what you said first.'; return render(); } p.words = /-->/.test(t) ? M.wordsFromCaptionFile(t) : M.wordsFromText(t, durMs(p)); p.wordsFrom = /-->/.test(t) ? 'a caption file, real timing per line' : 'typed text, timing estimated evenly'; }
    if (a === 'device') {
      T.working = 'transcribe'; T.step = 'Starting.'; render();
      try { const b = await DB.get('blobs', recKey(p)); p.words = await M.transcribeOnDevice(b, s => { T.step = s; render(); }); p.wordsFrom = 'transcribed on this machine'; }
      catch (e) { T.heard = 'Transcription on this machine did not run here: ' + (e && e.message || e) + '. Paste the words or a caption file instead.'; }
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
  yesgrant() { const g = T.pending; T.pending = null; if (g) { G.grant(S, g.scope, g.words, 'owner'); T.heard = g.scope === 'all' ? 'Done. I go on my own in every lane, from the plan only. Say take it back any time.' : 'Done. I go on my own in ' + laneName(g.scope) + '. Say take it back any time.'; } render(); },
  revoke(a) { G.revoke(S, a, 'owner'); T.heard = 'Taken back. I show you first again.'; render(); },
  lib(a) { S.cur.lib = a; render(); },
  camp(a) { S.cur.camp = a; const c = C(); S.cur.piece = c.pieces.find(id => !S.pieces[id].learned) || c.pieces[0] || null; go(c.pieces.length ? 'arc' : 'vision'); },
  newcamp() { const c = G.newCamp(); S.camps.push(c); S.cur.camp = c.id; S.cur.piece = null; go('vision'); },
  delrule(a, b) { (S.rules[a] || []).splice(+b, 1); render(); },
  teach() { T.rules = true; const e = document.getElementById('teach'); if (e && e.value.trim()) { G.addRule(S, S.cur.view, e.value.trim()); T.heard = 'Kept as a rule for ' + laneName(S.cur.view) + '.'; } render(); },
  async clean() { for (const k of await DB.keys('blobs')) await DB.del('blobs', k); Object.values(S.pieces).forEach(dropUrl); S = fresh(); T.confirm = null; render(); },
  speak() { S.speak = !S.speak; if (!S.speak && window.speechSynthesis) speechSynthesis.cancel(); render(); },
  listen() { listen(); }
};
function dl(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
function confirmLine(scope) { return scope === 'all' ? 'I heard: I go on my own in every lane, and I post only what the plan holds. Say yes to confirm, or no.' : 'I heard: I go on my own in ' + laneName(scope) + '. Say yes to confirm, or no.'; }

// ---------- talking to Virgil ----------
function command(t) {
  const s = t.toLowerCase().trim(); if (!s) return;
  const p = P(); let m;
  const find = q => { q = q.replace(/^the /, '').trim(); return G.LANES.find(l => l.name.toLowerCase() === q || q.indexOf(l.name.toLowerCase()) === 0) || null; };
  const mention = q => G.PIECE_LANES.find(l => q.includes(l.name.toLowerCase())) || null;
  const plat = q => G.PLATFORMS.find(x => q.includes(x.toLowerCase())) || null;
  if (T.pending) { if (/^(yes|yeah|yep|confirm|do it|sure|correct)\b/.test(s)) return ACT.yesgrant(); T.pending = null; T.heard = 'Left as it was. I still show you first.'; return render(); }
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
  if ((m = s.match(/^(skip|turn off|drop|no|without) (.+)/)) && p) { const x = plat(m[2]); if (x) { p.plats[x] = false; T.heard = x + ' is off for this piece.'; return render(); } const l2 = find(m[2]); if (l2 && l2.opt) { p.lanes[l2.opt] = false; T.heard = l2.name + ' is off for this piece.'; return render(); } }
  if ((m = s.match(/^(turn on|add|use|with) (.+)/)) && p) { const y = plat(m[2]); if (y) { p.plats[y] = true; T.heard = y + ' is on for this piece.'; return render(); } const l3 = find(m[2]); if (l3 && l3.opt) { p.lanes[l3.opt] = true; T.heard = l3.name + ' is on for this piece.'; return render(); } }
  if (/^(i like|i prefer|i want|i don't|i do not|always|never|keep|make)\b/.test(s)) { G.addRule(S, S.cur.view, t.trim()); T.heard = 'Kept as a rule for ' + laneName(S.cur.view) + '.'; return render(); }
  T.heard = 'I did not catch that. Try: next, open clips, send it back to edit and say why, turn off LinkedIn, or I like tighter cuts.'; render();
}
// Push to talk. One sentence, then it stops listening. Never open while a recording is running,
// so a word said to the camera cannot stop a take.
function listen() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { T.heard = 'This browser has no speech recognition. Chrome and Edge do. Type to me instead.'; return render(); }
  if (T.cap) { T.heard = 'I do not listen for commands while you record. Press Stop.'; return render(); }
  const r = new SR(); r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 1;
  T.listening = true; render();
  r.onresult = e => { T.listening = false; command(e.results[0][0].transcript); };
  r.onerror = e => { T.listening = false; T.heard = e.error === 'not-allowed' ? 'The browser did not give me the microphone.' : 'I did not hear anything.'; render(); };
  r.onend = () => { if (T.listening) { T.listening = false; render(); } };
  r.start();
}
function say(text) {
  if (!S.speak || !window.speechSynthesis || !text || text === T.spoke) return;
  T.spoke = text; speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}

// ---------- screens ----------
const card = (t, b) => '<section class="card">' + (t ? '<h2>' + t + '</h2>' : '') + b + '</section>';
const btn = (label, act, cls, extra) => '<button type="button" class="btn ' + (cls || '') + '" data-act="' + act + '"' + (extra || '') + '>' + label + '</button>';
const chk = (id, path, val, text) => '<label class="chk" for="' + id + '"><input type="checkbox" id="' + id + '" data-set="' + path + '"' + (val ? ' checked' : '') + '><span>' + text + '</span></label>';
const tag = (t, k) => '<span class="tag ' + (k === 'line' ? '' : k) + '">' + esc(t) + '</span>';
const empty = (t, b) => '<div class="empty"><p>' + t + '</p>' + b + '</div>';
const needRec = () => empty('There is no recording for this piece yet.', btn('Go to Capture', 'go:capture', 'pri'));
const staleNote = (p, id) => G.laneState(p, id) === 'stale' ? '<p class="note warn">Out of date. The piece was sent back, so this was made from the old version. It is kept until it is redone.</p>' : '';
const working = (id, text) => T.working === id ? card('', '<div class="step"><span class="box run" aria-hidden="true"></span><span>' + text + '</span></div>') : '';
const player = (p, withCaps) => '<video id="player" class="player" controls playsinline data-rec="' + p.id + '" style="filter:' + look(p) + '">' + (withCaps && p.capsOn && p.captions ? '<track id="captrack" kind="captions" srclang="en" label="Captions" default>' : '') + '</video>';
const look = p => M.lookFilter(p.dial);
const outTag = (p, n) => { const st = outState(p, n); return T.render && T.render.name === n ? tag('Rendering ' + Math.round(T.render.pct * 100) + '%', 'solid') : st === 'ready' ? tag('Rendered, ' + size(p.outs[n].bytes), 'solid') : st === 'old' ? tag('Render is out of date', 'dash') : tag('Not rendered', 'dash'); };
const outBtn = (p, n) => btn(outState(p, n) === 'ready' ? 'Render again' : 'Render', 'render:' + n, 'sm', T.render ? ' disabled' : '') + (p.outs[n] ? btn('Save file', 'dlout:' + n, 'sm') : '');

const VIEW = {
  vision(c) {
    return '<h1>What are you trying to do?</h1>' +
      card('', '<label class="f"><span>Name this campaign</span><input type="text" id="cname" data-bind="c.name" value="' + esc(c.name) + '"></label>' +
        '<label class="f"><span>Your intention, in your own words</span><textarea id="cintent" rows="3" data-bind="c.intent">' + esc(c.intent) + '</textarea></label>' +
        '<div class="row"><label class="f"><span>Who it is for</span><input type="text" id="cwho" data-bind="c.who" value="' + esc(c.who) + '"></label>' +
        '<label class="f"><span>Where it should lead them</span><input type="text" id="cdest" data-bind="c.dest" value="' + esc(c.dest) + '"></label></div>' +
        '<h2>How long this runs</h2><div class="row">' + ['One video', 'A few weeks', 'A season'].map((t, i) => btn(t, 'span:' + i, c.span === i ? 'on' : '', c.pieces.length ? ' disabled' : '')).join('') + '</div>' +
        (c.pieces.length ? '<p class="small mute">The arc is already built, so its length is fixed. Add or remove pieces in the Arc.</p>' : '')) +
      '<div class="row">' + btn(c.pieces.length ? 'Go to the arc' : 'Build the arc', 'primary', 'pri') + '</div>';
  },
  arc(c) {
    if (!c.pieces.length) return '<h1>The arc</h1>' + empty('This campaign has no arc yet. Start with what you are trying to do.', btn('Go to Vision', 'go:vision', 'pri'));
    const nextId = c.pieces.find(id => !S.pieces[id].learned);
    return '<h1>' + esc(c.name || 'The arc') + '</h1><p class="mute">' + esc(c.intent) + '</p>' +
      card('The arc, piece by piece', '<div class="list">' + c.pieces.map((id, i) => {
        const p = S.pieces[id], st = G.status(p);
        return '<div class="item"><div class="grow"><strong>' + (i + 1) + '. ' + esc(p.beat) + '</strong>' + (id === nextId ? ' ' + tag('Up next', 'solid') : '') + '<div class="small mute">' + esc(p.idea || p.desc) + '</div></div>' + tag(st[0], st[1]) +
          '<div class="row">' + btn(p.learned ? 'Open' : 'Work on this', 'make:' + id, 'sm' + (id === nextId ? ' pri' : '')) +
          btn('Up', 'up:' + id, 'sm', ' aria-label="Move ' + esc(p.beat) + ' up"' + (i === 0 ? ' disabled' : '')) + btn('Down', 'down:' + id, 'sm', ' aria-label="Move ' + esc(p.beat) + ' down"' + (i === c.pieces.length - 1 ? ' disabled' : '')) +
          (T.confirm === id ? btn('Yes, remove', 'remove:' + id, 'sm') + btn('Keep', 'cancel', 'sm') : btn('Remove', 'ask:' + id, 'sm', ' aria-label="Remove ' + esc(p.beat) + '"')) + '</div></div>';
      }).join('') + '</div>') +
      '<div class="row">' + btn('Work on the next piece', 'primary', 'pri') + btn('Add a piece', 'add') + btn('Open the review queue (' + G.reviewQueue(S).length + ')', 'go:review') + '</div>';
  },
  route(c, p) {
    return '<h1>Which lanes does this piece need?</h1>' +
      card('', '<label class="f"><span>The idea, in a sentence</span><input type="text" id="pidea" data-bind="p.idea" value="' + esc(p.idea) + '" placeholder="' + esc(p.desc) + '"></label>' +
        '<h2>Kind of piece</h2><div class="row">' + G.KINDS.map((k, i) => btn(k[0], 'kind:' + i, p.kind === i ? 'on' : '')).join('') + '</div>' +
        '<h2>Lanes for this piece. Turn any off</h2><div class="chips">' + G.ROUTE_OPTIONS.map(o => chk('ln-' + o[0], 'p.lanes.' + o[0], p.lanes[o[0]] !== false, o[1])).join('') + '</div>' +
        '<h2>Where it goes</h2><div class="chips">' + G.PLATFORMS.map((x, i) => chk('pl-' + i, 'p.plats.' + x, p.plats[x], x)).join('') + '</div>') +
      '<div class="row">' + btn('Confirm the route', 'primary', 'pri') + '</div>';
  },
  idea(c, p) {
    return '<h1>' + esc(p.idea || p.desc) + '</h1>' +
      card('Angle. Pick one', '<div class="col">' + ANGLES.map((a, i) => btn(a, 'angle:' + i, p.angle === i ? 'on' : '', ' style="text-align:left"')).join('') + '</div>') +
      card('Hook. The first five seconds', '<label class="f"><span>Say it your way</span><input type="text" id="phook" data-bind="p.hook" value="' + esc(p.hook || HOOKS[p.angle]) + '"></label>') +
      card('Outline. Three beats', [0, 1, 2].map(i => '<label class="f"><span>Beat ' + (i + 1) + '</span><input type="text" id="pout' + i + '" data-bind="p.outline.' + i + '" value="' + esc(p.outline[i]) + '" placeholder="' + ['Set it up', 'Show it', 'Land it'][i] + '"></label>').join('')) +
      '<p class="small mute">These three angles are fixed starting points. Ideas shaped from your intention need the AI model, which is not connected yet.</p>' +
      '<div class="row">' + btn('Use this', 'primary', 'pri') + '</div>';
  },
  setup(c, p) {
    return '<h1>Get set up</h1>' +
      card('Setup checklist', '<div class="chips">' + ['Camera is on and framed', 'Microphone is picking you up', 'Light is on your face', 'Outline is where you can see it'].map((t, i) => chk('su' + i, 'p.setup.' + i, p.setup[i], t)).join('') + '</div>' +
        '<p class="small mute">' + (M.canCapture() ? 'This browser can record.' : 'This browser cannot record. Open the page in Chrome, Edge or Safari over https.') + '</p>') +
      card('Recording quality', '<div class="row">' + Object.keys(M.QUALITY).map(k => btn(M.QUALITY[k].label, 'quality:' + k, (S.quality || 'high') === k ? 'on' : '')).join('') + '</div><p class="small mute">' + esc(M.QUALITY[S.quality || 'high'].hint) + '. The camera or screen gives what it can, and what it really gave is shown after the take. Screens are captured at full size with sharp text first. Your voice is recorded without automatic gain, so levelling happens after and can be redone.</p>') +
      card('How do you want to work', '<div class="row">' + btn('Guide me, then run it', 'mode:run', S.mode === 'run' ? 'on' : '') + btn('Guide me only', 'mode:guide', S.mode === 'guide' ? 'on' : '') + '</div>' +
        '<p class="small mute">' + (S.mode === 'run' ? 'After you record, Virgil runs every lane that is on and stops at Review.' : 'Virgil walks you through each lane and waits for you at every step.') + '</p>') +
      '<div class="row">' + btn('This is set up, now go', 'primary', 'pri') + '</div>';
  },
  capture(c, p) {
    let b;
    if (T.cap) b = card('Recording', '<video id="live" class="player" autoplay muted playsinline></video><p class="clock" id="clock" aria-live="off">0:00</p><div class="row">' + btn('Stop', 'stop', 'pri') + '</div>');
    else if (p.rec) b = card('Recording kept', player(p) + '<p><strong>' + esc(p.rec.name) + '</strong>, ' + mmss(p.rec.ms) + ' long, ' + size(p.rec.bytes) + (p.rec.w ? '. ' + p.rec.w + ' by ' + p.rec.h + (p.rec.fps ? ', ' + p.rec.fps + ' frames a second, ' + (p.rec.vbps / 1e6).toFixed(1) + ' megabits' : '') : '') + '</p><div class="row">' + btn(S.mode === 'run' && restAuto(p).length ? 'Go. Run the rest for me' : 'Next', 'primary', 'pri') + (T.confirm === 'again' ? btn('Yes, throw this take away', 'again') + btn('Keep it', 'cancel') : btn('Record again', 'ask:again')) + '</div>');
    else b = card('Ready', (M.canCapture() ? '<div class="row">' + btn('Record camera', 'rec:camera', 'pri') + btn('Record screen', 'rec:screen') + btn('Bring in a recording', 'bring') + '</div>' : '<p class="mute">This browser cannot record here.</p><div class="row">' + btn('Bring in a recording', 'bring', 'pri') + '</div>') +
      (T.capErr ? '<p class="note warn">' + esc(T.capErr) + '</p>' : '') + '<p class="small mute">Quality: ' + esc(M.QUALITY[S.quality || 'high'].label) + ', ' + esc(M.QUALITY[S.quality || 'high'].hint) + '. Change it in Setup. The recording stays in this browser on this machine. Nothing is uploaded.</p><input type="file" id="bringfile" accept="video/*,audio/*" hidden>');
    return '<h1>' + esc(p.idea || p.desc) + '</h1>' + staleNote(p, 'capture') + b + (p.outline.join('') ? card('Your outline', '<ul>' + p.outline.filter(Boolean).map(o => '<li>' + esc(o) + '</li>').join('') + '</ul>') : '');
  },
  edit(c, p) {
    if (!p.rec) return '<h1>Edit</h1>' + needRec();
    const has = p.words && p.words.length, d = G.isDone(p, 'edit');
    const tx = has ? card('Transcript', '<p><strong>' + p.words.length + ' words</strong>, from ' + esc(p.wordsFrom || 'a transcript') + '.</p><p class="small mute clamp">' + esc(p.words.slice(0, 60).map(w => w.word).join(' ')) + (p.words.length > 60 ? ' ...' : '') + '</p><div class="row">' + btn('Replace the transcript', 'clearwords', 'sm') + '</div>')
      : card('Transcript. I need the words before I can edit', (T.working === 'transcribe' ? '<div class="step"><span class="box run" aria-hidden="true"></span><span>' + esc(T.step) + '</span></div>' :
        '<label class="f"><span>Paste what you said, or the contents of a caption file</span><textarea id="tx" rows="4" placeholder="Paste the words, or an .srt or .vtt file"></textarea></label>' +
        '<div class="row">' + btn('Use these words', 'words:paste', 'pri') + btn('Transcribe on this machine', 'words:device') + '</div>' +
        '<p class="small mute">Transcribing on this machine downloads a model of about 150MB the first time. That path is written and has not been run yet.</p>'));
    const res = d || G.laneState(p, 'edit') === 'stale' ? card('What the edit found', '<div class="steps">' +
      [[p.cuts.fillers + ' filler word' + (p.cuts.fillers === 1 ? '' : 's') + ' marked to cut', 1], [p.cuts.silences + ' long pause' + (p.cuts.silences === 1 ? '' : 's') + ' marked to cut', 1], [mmss(p.cuts.savedMs) + ' shorter after the cuts', 1], [p.captions.length + ' caption lines, up to ten words each', 1], [p.chapters.length + ' chapter' + (p.chapters.length === 1 ? '' : 's'), 1],
        [p.sound ? (p.sound.silent ? 'Sound: no sound found in this take' : 'Sound measured at ' + p.sound.rmsDb + ' dB, peaks at ' + p.sound.peakDb + '. It will be ' + (p.sound.gainDb >= 0 ? 'raised ' : 'lowered ') + Math.abs(p.sound.gainDb) + ' dB and evened out') : 'Sound: could not be measured', 1],
        [p.dialByHand ? 'Picture: set by your hand' : p.bal ? 'Picture balanced automatically from ' + 6 + ' frames' : 'Picture: not balanced', 1]]
        .map(x => '<div class="step"><span class="box yes" aria-hidden="true"></span><span>' + x[0] + '</span></div>').join('') + '</div>' +
      '<p class="small mute">Nothing above has changed your recording. Rendering makes a new file with all of it applied.</p>') +
      (G.mainName(p) ? card('The finished cut', '<div class="row">' + outTag(p, G.mainName(p)) + outBtn(p, G.mainName(p)) + (T.render ? '<span id="rprog" class="small mute"></span>' : '') + '</div>' + (p.outs[G.mainName(p)] ? '<video class="player" controls playsinline data-out="' + esc(G.mainName(p)) + '"></video><p class="small mute">' + p.outs[G.mainName(p)].w + ' by ' + p.outs[G.mainName(p)].h + ', ' + mmss(p.outs[G.mainName(p)].ms) + ' long. Took ' + mmss(p.outs[G.mainName(p)].tookMs) + ' to render.</p>' : '') + '<p class="small mute">Rendering plays the kept stretches into a new file, so it takes about as long as the cut runs. Cuts, levelled sound, the look and captions are baked in.</p>') : '') : '';
    return '<h1>Edit</h1>' + staleNote(p, 'edit') + tx + working('edit', 'Finding filler and pauses, building captions.') + res +
      '<div class="grid2">' + card('Playback', player(p, true) + chk('caps1', 'p.capsOn', p.capsOn, 'Show captions on the video')) +
      card('Look, by hand', '<div class="col">' + [['b', 'Brightness'], ['c', 'Contrast'], ['w', 'Warmth']].map(x => '<label class="f"><span>' + x[1] + '</span><input type="range" id="dial-' + x[0] + '" min="0" max="100" value="' + p.dial[x[0]] + '" data-bind="p.dial.' + x[0] + '" data-live="look"></label>').join('') + '</div><div class="row">' + btn('Balance it for me', 'autobal', 'sm' + (p.dialByHand ? '' : ' on')) + '</div><p class="small mute">' + (p.dialByHand ? 'Set by hand. Press the button to hand it back to me.' : 'Balanced automatically. Move a dial and it stays where you put it.') + ' The look is baked in when you render. Named looks chosen by voice are not built yet.</p>') + '</div>' +
      '<div class="row">' + btn(d ? 'Next' : 'Run the edit', 'primary', 'pri', T.working ? ' disabled' : '') + '</div>';
  },
  clips(c, p) {
    if (!p.rec) return '<h1>Clips and shorts</h1>' + needRec();
    if (!p.clips) return '<h1>Clips and shorts</h1>' + (working('clips', 'Scoring every stretch of talk.') || empty('Virgil has not looked for clips in this recording yet.', btn('Find the clips', 'primary', 'pri')));
    const d = durMs(p) || 1;
    return '<h1>Clips and shorts</h1>' + staleNote(p, 'clips') +
      card('Your recording, ' + mmss(d) + ' long', player(p, true) + '<div class="timeline" aria-hidden="true">' + p.clips.map(k => '<i class="' + (k.type === 'short' ? 'sh' : 'seg') + (k.on ? '' : ' gone') + '" style="left:' + (k.from / d * 100).toFixed(1) + '%;width:' + Math.max(1.5, (k.to - k.from) / d * 100).toFixed(1) + '%"></i>').join('') + '</div><p class="small mute">Outlined blocks are segments. Filled blocks are shorts.</p>') +
      card('Suggested. Untick any you do not want', (p.clips.length ? '<div class="list">' + p.clips.map((k, i) => '<div class="item"><div class="grow">' + chk('cl' + i, 'p.clips.' + i + '.on', k.on, esc(k.name) + ', ' + mmss(k.from) + ' to ' + mmss(k.to)) + '</div>' + (k.type === 'short' ? '<label class="f frame"><span>Frame, left to right</span><input type="range" id="fx' + i + '" min="0" max="100" value="' + (k.x == null ? 50 : k.x) + '" data-bind="p.clips.' + i + '.x"></label>' : '') + btn('Play', 'play:' + i, 'sm') + outTag(p, k.name) + outBtn(p, k.name) + '</div>').join('') + '</div>' : '<p class="mute">The recording is too short to suggest clips from.</p>') +
        '<p class="small mute">Suggested by pace and word mix, the desktop recorder\'s own score. It does not understand meaning. Suggestions that serve your intention need the AI model. A short renders upright, 9 by 16, cut from the middle of the picture unless you move its frame.</p>') +
      '<div class="row">' + btn(G.isDone(p, 'clips') ? 'Keep these' : 'Find them again', 'primary', 'pri') + '</div>';
  },
  package(c, p) {
    if (!p.variants) return '<h1>Package</h1>' + (working('package', 'Writing titles and tags.') || empty('Nothing is written yet.', btn('Write the package', 'primary', 'pri')));
    const v = p.variants;
    return '<h1>Package</h1>' + staleNote(p, 'package') +
      card('Title. Two versions', '<label class="f"><span>Version A, from your idea</span><input type="text" id="ta" data-bind="p.titleA" data-log="package" value="' + esc(p.titleA) + '"></label><label class="f"><span>Version B, the strongest line you said</span><input type="text" id="tb" data-bind="p.titleB" data-log="package" value="' + esc(p.titleB) + '"></label>' +
        '<div class="row">' + btn('Lead with A', 'pick:0', p.titlePick === 0 ? 'on' : '') + btn('Lead with B', 'pick:1', p.titlePick === 1 ? 'on' : '') + '</div>') +
      card('Description', '<label class="f"><span>For every platform</span><textarea id="pdesc" rows="3" data-bind="p.descr" data-log="package">' + esc(p.descr) + '</textarea></label><p class="small mute">' + (p.tags.length ? esc(p.tags.slice(0, 12).join(' ')) : 'No tags yet. They come from the transcript.') + '</p>') +
      card('Per platform', ['youtube', 'tiktok', 'linkedin'].map(k => '<details><summary>' + { youtube: 'YouTube', tiktok: 'TikTok', linkedin: 'LinkedIn' }[k] + '</summary><pre class="pre">' + esc(Object.entries(v[k]).map(([a, b]) => a + ': ' + (Array.isArray(b) ? b.join(' ') : b)).join('\n\n')) + '</pre></details>').join('') + '<p class="small mute">Change a word above and these rebuild when you press Next. Every change you make is kept so the lane can learn from it.</p>') +
      '<div class="row">' + btn('Next', 'primary', 'pri') + '</div>';
  },
  images(c, p) {
    if (!G.isDone(p, 'images') && G.laneState(p, 'images') !== 'stale') return '<h1>Images</h1>' + (working('images', 'Pulling frames from your recording.') || empty('No frames pulled yet.', btn('Pull frames', 'primary', 'pri')));
    return '<h1>Images</h1>' + staleNote(p, 'images') +
      card('Thumbnail. Pick a frame', (p.thumbs.length ? '<div class="thumbs">' + p.thumbs.map((t, i) => '<div class="thumb"><img class="pic" src="' + t.url + '" alt="Frame at ' + mmss(t.at) + '">' + btn(p.thumb === i ? 'Picked' : 'Pick, ' + mmss(t.at), 'thumb:' + i, 'sm' + (p.thumb === i ? ' on' : '')) + '</div>').join('') + '</div>' : '<p class="mute">No recording to pull frames from.</p>') +
        '<p class="small mute">These are real frames from your recording. Generated images need the AI model.</p>') +
      '<div class="row">' + btn('Next', 'primary', 'pri') + '</div>';
  },
  schedule(c, p) {
    const it = G.items(p);
    if (!G.isDone(p, 'schedule') && G.laneState(p, 'schedule') !== 'stale') return '<h1>Schedule</h1>' + (working('schedule', 'Placing each item on a day.') || empty('Nothing is dated yet.', btn('Propose dates', 'primary', 'pri')));
    return '<h1>Schedule</h1>' + staleNote(p, 'schedule') +
      card('A date for each item', '<div class="list">' + it.map((n, i) => '<div class="item"><div class="grow"><strong>' + esc(n) + '</strong></div><input type="date" id="d' + i + '" data-when="' + esc(n) + '" value="' + esc(p.plan[n] || '') + '" aria-label="Date for ' + esc(n) + '"></div>').join('') + '</div>' +
        chk('inplan', 'p.inPlan', p.inPlan, 'This piece is on the plan from our strategy session')) +
      '<div class="row">' + btn('Take it to review', 'primary', 'pri') + btn(p.hold ? 'Release the hold' : 'Hold everything', 'hold', p.hold ? 'on' : '') + '</div>';
  },
  review(c, p) {
    const q = G.reviewQueue(S), cur = p && q.includes(p) ? p : null;
    const sug = S.suggestions.map(s => { const x = S.pieces[s.piece]; return x ? '<div class="item"><div class="grow"><strong>' + esc(pname(x)) + '</strong>: I would send this back to ' + laneName(s.to) + '. ' + esc(s.why) + '</div>' + btn('Send it back', 'takesug:' + s.id, 'sm') + btn('Leave it', 'dropsug:' + s.id, 'sm') + '</div>' : ''; }).join('');
    let body = '<h1>Review queue</h1>' +
      card(q.length + ' piece' + (q.length === 1 ? '' : 's') + ' waiting on you', q.length ? '<div class="list">' + q.map(x => '<div class="item"><div class="grow"><strong>' + esc(pname(x)) + '</strong><div class="small mute">' + esc((x.titlePick ? x.titleB : x.titleA) || x.idea || x.desc) + '. First out ' + esc(G.firstDate(x)) + (x.kicks ? '. Sent back ' + x.kicks + ' time' + (x.kicks === 1 ? '' : 's') : '') + '</div></div>' + (cur === x ? tag('Open', 'solid') : btn('Open', 'open:' + x.id + ':review', 'sm')) + '</div>').join('') + '</div>' : '<p class="mute">Nothing is waiting. A piece arrives here when every lane before Review is done.</p>') +
      (sug ? card('Virgil suggests', '<div class="list">' + sug + '</div><p class="small mute">Only you send a piece back.</p>') : '');
    if (!cur) return body + (p && p.approved ? card(esc(pname(p)), '<div class="row">' + tag('Approved', 'solid') + btn('Go to Publish', 'go:publish', 'pri') + '</div>') : p ? card(esc(pname(p)), '<p class="mute">Not in the queue yet. It stands at ' + esc(laneName(G.position(p) || 'review')) + '.</p><div class="row">' + btn('Go there', 'go:' + (G.position(p) || 'route'), 'pri') + '</div>') : '');
    const it = G.items(p), ck = G.checks(p), pl = G.PLATFORMS.filter(x => p.plats[x]);
    return body + '<h1>' + esc(pname(p)) + '</h1><div class="grid2">' +
      card('What goes out', (p.rec ? player(p, true) : '') + '<p><strong>' + esc((p.titlePick ? p.titleB : p.titleA) || p.idea) + '</strong></p><div class="row">' + pl.map(x => tag(x, 'line')).join('') + (pl.length ? '' : '<span class="mute">No platforms are on.</span>') + '</div>') +
      card('Checks', '<div class="steps">' + ck.map(x => '<div class="step"><span class="box ' + (x[1] ? 'yes' : '') + '" aria-hidden="true"></span><span>' + esc(x[0]) + (x[1] ? '' : ': not yet') + '</span></div>').join('') + '</div><p class="small mute">These are checks this build can really make. It does not inspect the picture for anything private. That check is not built.</p>') + '</div>' +
      card('When each item goes out', '<div class="list">' + it.map((n, i) => '<div class="item"><div class="grow"><strong>' + esc(n) + '</strong></div><input type="date" id="rd' + i + '" data-when="' + esc(n) + '" value="' + esc(p.plan[n] || '') + '" aria-label="Date for ' + esc(n) + '"></div>').join('') + '</div>') +
      '<div class="row">' + btn('Approve this piece', 'primary', 'pri') + '</div><p class="small mute">Approving sets this one piece to go out on its dates. Nothing in this build posts anywhere.</p>';
  },
  publish(c, p) {
    if (!p.approved) return '<h1>Publish</h1>' + empty('Nothing goes out until you approve this piece in the queue.', btn('Go to the review queue', 'go:review', 'pri'));
    const it = G.items(p), pl = G.PLATFORMS.filter(x => p.plats[x]), t = today();
    return '<h1>Publish</h1><p class="note">This build posts nothing anywhere. Posting needs the small server and your sign-in to each platform. Until then, download the package and post it by hand.</p>' +
      card('Approved' + (p.hold ? '. On hold' : ''), '<div class="list">' + it.map(n => { const d = p.plan[n], isDue = d <= t && !p.hold; return '<div class="item"><div class="grow"><strong>' + esc(n) + '</strong><div class="small mute">' + esc(pl.join(', ') || 'No platforms on') + '</div></div>' + tag(p.hold ? 'Held' : isDue ? 'Due ' + d : 'Set for ' + d, isDue ? 'solid' : 'dash') + '</div>'; }).join('') + '</div>') +
      card('Files to post', '<div class="list">' + it.map(n => '<div class="item"><div class="grow"><strong>' + esc(n) + '</strong>' + (p.outs[n] ? '<div class="small mute">' + p.outs[n].w + ' by ' + p.outs[n].h + ', ' + mmss(p.outs[n].ms) + '</div>' : '') + '</div>' + outTag(p, n) + outBtn(p, n) + '</div>').join('') + '</div><div class="row">' + btn('Render everything missing', 'renderall', 'sm', T.render ? ' disabled' : '') + (T.render ? '<span id="rprog" class="small mute"></span>' : '') + '</div>') +
      '<div class="row">' + btn('Download the package', 'pack', 'pri') + btn(p.hold ? 'Release the hold' : 'Hold everything', 'hold', p.hold ? 'on' : '') + btn('Next', 'primary') + '</div>';
  },
  reply(c, p) {
    return '<h1>Reply</h1>' + empty('No comments are read in this build, and none are invented. Reading and answering them needs the small server and your sign-in to each platform. YouTube and Instagram allow it. LinkedIn does through a programme it vets. TikTok does not offer it.', btn('Go to Learn', 'go:learn', 'pri'));
  },
  learn(c, p) {
    const ch = S.changes.filter(x => x.piece === p.id), kicks = p.history.filter(h => h.type === 'kicked');
    return '<h1>Learn</h1><p class="note">No audience results are read in this build, and none are invented. What is real is below: what you changed and what you sent back.</p>' +
      card('What you changed after Virgil made it (' + ch.length + ')', ch.length ? '<div class="list">' + ch.map(x => '<div class="item"><div class="grow">' + tag(laneName(x.lane), 'line') + ' <span class="small mute">' + esc(x.field) + '</span><div class="small"><s>' + esc(x.before) + '</s></div><div>' + esc(x.after) + '</div></div></div>').join('') + '</div>' : '<p class="mute">Nothing yet.</p>') +
      card('Times you sent it back (' + kicks.length + ')', kicks.length ? '<div class="list">' + kicks.map(k => '<div class="item"><div class="grow">To ' + esc(laneName(k.to)) + (k.note ? ': ' + esc(k.note) : '') + '<div class="small mute">Went out of date: ' + esc(k.stale.map(laneName).join(', ') || 'nothing') + '</div></div></div>').join('') + '</div>' : '<p class="mute">Never.</p>') +
      '<div class="row">' + (p.learned ? tag('This piece is done', 'line') + btn('Back to the arc', 'go:arc', 'pri') : p.approved ? btn('Finish this piece and open the next', 'primary', 'pri') : btn('Go to the review queue', 'go:review', 'pri')) + '</div>';
  },
  library(c) {
    const tab = S.cur.lib || 'pieces', q = (S.q || '').toLowerCase(), hit = t => !q || t.toLowerCase().includes(q);
    let body = '';
    if (tab === 'campaigns') body = card('Campaigns', '<div class="list">' + S.camps.map(k => hit(k.name + ' ' + k.intent) ? '<div class="item"><div class="grow"><strong>' + esc(k.name || 'Untitled campaign') + '</strong><div class="small mute">' + esc(k.intent || 'No intention written yet') + '</div></div>' + tag(k.pieces.length + ' piece' + (k.pieces.length === 1 ? '' : 's'), 'dash') + btn(k.id === c.id ? 'Open' : 'Switch to this', 'camp:' + k.id, 'sm') + '</div>' : '').join('') + '</div>') + '<div class="row">' + btn('Start a new campaign', 'newcamp', 'pri') + '</div>';
    if (tab === 'pieces') body = card('Pieces in ' + esc(c.name || 'this campaign'), c.pieces.length ? '<div class="list">' + c.pieces.map(id => { const p = S.pieces[id], st = G.status(p); return hit(p.beat + ' ' + p.idea + ' ' + p.desc + ' ' + st[0]) ? '<div class="item"><div class="grow"><strong>' + esc(pname(p)) + '</strong><div class="small mute">' + esc(p.idea || p.desc) + '</div></div>' + tag(st[0], st[1]) + btn('Open', 'make:' + id, 'sm') + '</div>' : ''; }).join('') + '</div>' : '<p class="mute">No pieces yet. Build the arc from Vision.</p>');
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
      body = card('Everything made for ' + esc(c.name || 'this campaign'), rows.length ? '<div class="list">' + rows.map(r => '<div class="item">' + tag(r[0], 'line') + '<div class="grow"><strong>' + esc(r[1]) + '</strong><div class="small mute">' + esc(r[2]) + '</div></div>' + btn('Open in ' + laneName(r[4]), 'open:' + r[3] + ':' + r[4], 'sm') + '</div>').join('') + '</div>' : '<p class="mute">Nothing matches. Assets appear here as each lane makes them.</p>');
    }
    if (tab === 'rules') {
      const ks = Object.keys(S.rules).filter(k => S.rules[k].length);
      body = card('What Virgil has been taught', ks.length ? ks.map(k => '<h2>' + esc(laneName(k)) + '</h2><div class="list">' + S.rules[k].map((r, i) => hit(r) ? '<div class="item"><div class="grow">' + esc(r) + '</div>' + btn('Forget', 'delrule:' + k + ':' + i, 'sm') + '</div>' : '').join('') + '</div>').join('') : '<p class="mute">No rules yet. On any screen, tell Virgil what you like and it is kept here.</p>') +
        card('Who goes first', '<p>' + (S.release.all ? 'Virgil goes on its own in every lane, since ' + esc(S.release.all.at.slice(0, 10)) + '. Your words: "' + esc(S.release.all.words) + '"' : Object.keys(S.release.lanes).length ? 'Virgil goes on its own in: ' + esc(Object.keys(S.release.lanes).map(laneName).join(', ')) + '.' : 'Virgil is supervised in every lane. It shows you first.') + '</p><div class="row">' + (G.released(S, 'publish') ? btn('Take it back', 'revoke:all', 'sm') : '') + '</div><p class="small mute">Tell Virgil in your own words when a lane is ready to run without you. It says back what it heard before anything changes.</p>');
    }
    return '<h1>Library</h1><div class="row">' + [['campaigns', 'Campaigns'], ['pieces', 'Pieces'], ['assets', 'Assets'], ['rules', 'Rules and release']].map(t => btn(t[1], 'lib:' + t[0], tab === t[0] ? 'on' : '')).join('') + '</div>' +
      '<label class="f"><span>Find anything</span><input type="text" id="find" data-find="1" value="' + esc(S.q || '') + '" placeholder="A piece, a clip, a rule"></label><div id="libbody" class="col">' + body + '</div>' +
      card('This build', '<p class="small mute">Everything is kept in this browser on this machine' + (DB.durable ? '' : ', and this browser is refusing storage, so it will be lost when the page closes') + '.' + (T.room ? ' Using ' + size(T.room.used) + ' of about ' + size(T.room.quota) + '.' : '') + '</p><div class="row">' + btn('Save the whole library as one file', 'exportlib', 'sm') + (T.confirm === 'import' ? btn('Yes, replace what is here', 'importlib', 'sm') + btn('Keep mine', 'cancel', 'sm') : btn('Bring a library back', 'ask:import', 'sm')) + '<input type="file" id="libfile" accept=".mobrec" hidden></div><div class="row">' + (T.confirm === 'clean' ? btn('Yes, clear everything, recordings too', 'clean', 'sm') + btn('Keep it', 'cancel', 'sm') : btn('Start clean', 'ask:clean', 'sm')) + '</div>');
  }
};

// What Virgil says. Rule-based from the real state of the piece. No AI model is connected.
function virgil(v, c, p) {
  const run = S.mode === 'run';
  if (v === 'vision') return [c.pieces.length ? 'This campaign has ' + c.pieces.length + ' piece' + (c.pieces.length === 1 ? '' : 's') + '. Change the intention any time and I will keep to it.' : 'Before we make anything, tell me what this is for. Every piece gets shaped around it.', [], 'Your intention, in your own words.'];
  if (v === 'arc') { const n = c.pieces.find(id => !S.pieces[id].learned), q = G.reviewQueue(S).length; return [!c.pieces.length ? 'There is no arc yet. Start at Vision.' : (q ? q + ' piece' + (q === 1 ? ' is' : 's are') + ' waiting in the review queue. ' : '') + (n ? S.pieces[n].beat + ' is up next. It stands at ' + laneName(G.position(S.pieces[n]) || 'learn') + '.' : 'Every piece in this arc is done.'), [], 'Pick a piece, or open the queue.']; }
  if (v === 'library') return ['Everything you have made is here, with where each piece stands.', [], 'Nothing. Ask for what you want.'];
  if (v === 'review') { const q = G.reviewQueue(S); return [q.length ? 'We go through these one at a time. Set the date for each item, then approve the piece or send it back.' : 'The queue is empty.', q.length ? ['Holding everything until you approve it'] : [], q.length ? 'Approve, change a date, or send it back and say why.' : 'Nothing.']; }
  if (!p) return ['Pick a piece in the arc and I will take you through it.', [], 'A piece to work on.'];
  const st = G.laneState(p, v), w = T.working === v;
  if (st === 'stale') return ['This was made before the piece went back. It is out of date. Say go and I redo it.', [], 'Say go.'];
  const nl = G.ROUTE_OPTIONS.filter(o => p.lanes[o[0]] !== false).length;
  switch (v) {
    case 'route': return [nl === G.ROUTE_OPTIONS.length ? 'Every lane is on for this piece. Turn off any you do not need.' : nl + ' of ' + G.ROUTE_OPTIONS.length + ' lanes are on. Turn any back on.', [], 'Confirm the route.'];
    case 'idea': return ['Three ways in. Pick one, or write your own hook.', [], 'An angle and a hook.'];
    case 'setup': return [run ? 'Tick these off and say go. After you record, I run the rest and stop at the review queue.' : 'Tick these off. I walk you through each lane and wait for you.', [], 'Say go when you are set.'];
    case 'capture': return [T.cap ? 'Recording. Talk it through. I am not listening for commands until you press Stop.' : p.rec ? (run && restAuto(p).length ? 'Got it, ' + mmss(p.rec.ms) + '. Say go and I take it from here.' : 'Got it. The recording is kept.') : 'Ready when you are. Camera or screen.', T.cap ? ['Recording'] : [], T.cap ? 'Nothing. Just talk.' : p.rec ? 'Say go.' : 'Start when you are ready.'];
    case 'edit': return [w ? 'Working on the edit.' : T.working === 'transcribe' ? 'Transcribing on your machine.' : st === 'done' ? 'I marked ' + p.cuts.fillers + ' filler words and ' + p.cuts.silences + ' long pauses, built ' + p.captions.length + ' caption lines, measured the sound and balanced the picture. ' + (outState(p, 'Main video') === 'ready' ? 'The cut is rendered.' : 'Render it when you want the finished file.') : p.words ? 'I have the words. Say go and I run the edit.' : 'I need the transcript first. Paste it, or let me transcribe on this machine.', w ? ['Finding filler and pauses', 'Building captions'] : [], st === 'done' ? 'Nothing. Send it back if the cut is wrong.' : p.words ? 'Say go.' : 'The words.'];
    case 'clips': { const cl = (p.clips || []).filter(x => x.on); return [w ? 'Scoring every stretch of talk.' : p.clips ? 'I found ' + cl.filter(x => x.type === 'segment').length + ' segments and ' + cl.filter(x => x.type === 'short').length + ' shorts by pace. Play each one. You know which serve the main piece.' : 'I can find the clips in this recording. Say go.', w ? ['Scoring the recording'] : [], 'Untick any you do not want.']; }
    case 'package': return [w ? 'Writing the package.' : p.variants ? 'Title A is your idea. Title B is the strongest line you said. Change any word and I keep the change.' : 'I can write the package. Say go.', w ? ['Writing titles', 'Pulling tags from your words'] : [], 'Nothing, unless you want different words.'];
    case 'images': return [w ? 'Pulling frames.' : p.thumbs.length ? 'Four real frames from your recording. Pick one.' : 'I can pull frames from your recording. Say go.', w ? ['Pulling frames'] : [], 'Pick a frame.'];
    case 'schedule': return [w ? 'Placing each item.' : st === 'done' ? 'Each item has a date, starting tomorrow. Move any of them. We set the final dates together in the queue.' : 'I can propose dates. Say go.', [], 'Move any date you want.'];
    case 'publish': return [!p.approved ? 'I am holding everything until you approve this piece.' : p.hold ? 'Everything is on hold.' : 'Approved. I cannot post yet in this build, so I packed it for you to post by hand.', [], p.approved ? 'Download the package.' : 'Approve it in the queue.'];
    case 'reply': return ['I cannot read comments yet. That needs the small server. I will not make any up.', [], 'Nothing.'];
    case 'learn': return [p.learned ? 'This piece is done. I kept what you changed and what you sent back.' : 'No audience numbers yet. What I have is real: what you changed and what you sent back. That is what the lanes learn from.', [], p.approved ? 'Finish the piece when you are ready.' : 'Approve it first.'];
  }
  return ['', [], ''];
}
function panel(v, c, p) {
  const t = T.pending ? [T.heard, [], 'Yes or no.'] : virgil(v, c, p), r = S.rules[v] || [];
  const canRun = p && p.rec && !T.run && !T.working && restAuto(p).length && G.lane(v) && v !== 'capture';
  const back = p ? G.PIECE_LANES.filter(l => G.on(p, l) && l.id !== 'review' && G.PIECE_LANES.indexOf(l) < G.PIECE_LANES.findIndex(x => x.id === (G.position(p) || 'learn')) && G.PIECE_LANES.indexOf(l) < G.PIECE_LANES.findIndex(x => x.id === 'review')) : [];
  say(t[0]);
  return '<aside aria-label="Virgil"><div class="vhead"><span class="dot" aria-hidden="true"></span><strong>Virgil</strong><span class="small mute" style="margin-left:auto">' + (G.released(S, 'publish') ? 'on its own' : 'supervised') + '</span></div>' +
    '<p class="says" aria-live="polite">' + esc(t[0]) + '</p>' +
    (T.heard && !T.pending ? '<p class="heard" aria-live="polite">' + esc(T.heard) + '</p>' : '') +
    (T.pending ? '<div class="row">' + btn('Yes', 'yesgrant', 'sm pri') + btn('No', 'cancel', 'sm') + '</div>' : '') +
    (t[1].length ? '<h2>Doing now</h2><ul>' + t[1].map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') +
    '<h2>Needs from you</h2><p><strong>' + esc(t[2]) + '</strong></p>' +
    (T.run ? '<div class="row">' + btn('Pause', 'pause', 'sm') + '</div>' : canRun ? '<div class="row">' + btn('Run the rest for me', 'run', 'sm') + '</div>' : '') +
    '<form id="cmdf" class="col" autocomplete="off"><label class="f"><span>Tell Virgil</span><input type="text" id="cmd" placeholder="next, open clips, send it back to edit"></label><div class="row"><button type="submit" class="btn sm">Send</button>' + btn(T.listening ? 'Listening' : 'Talk', 'listen', 'sm' + (T.listening ? ' on' : ''), T.cap ? ' disabled' : '') + btn(S.speak ? 'Voice on' : 'Voice off', 'speak', 'sm' + (S.speak ? ' on' : '')) + '</div></form>' +
    (back.length ? '<details id="kickbox"><summary>Send this piece back</summary><div class="col"><label class="f"><span>Back to</span><select id="kickto">' + back.slice().reverse().map(l => '<option value="' + l.id + '">' + l.name + '</option>').join('') + '</select></label><label class="f"><span>What to change</span><input type="text" id="kicknote" placeholder="The middle drags. Cut it tighter"></label><div class="row">' + btn('Send it back', 'kick', 'sm') + '</div><p class="small mute">Work made after that lane is kept and marked out of date until it is redone.</p></div></details>' : '') +
    '<details id="rulesbox"' + (T.rules ? ' open' : '') + '><summary>Your rules in ' + esc(laneName(v)) + ' (' + r.length + ')</summary><div class="col">' + (r.length ? '<ul class="rules">' + r.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '<p class="small mute">None yet. Tell Virgil what you like here and it is kept.</p>') +
    '<label class="f"><span>Teach a rule</span><input type="text" id="teach" placeholder="I like tighter cuts"></label><div class="row">' + btn('Keep this rule', 'teach', 'sm') + '</div></div></details>' +
    '<p class="small mute">Virgil follows fixed rules here. No AI model is connected yet.</p></aside>';
}

function render() {
  const c = C(), p = P(); let v = S.cur.view;
  const a = document.activeElement, aid = a && a.id; let pos = null;
  try { if (a && a.selectionStart != null) pos = a.selectionStart; } catch (e) { /* not a text field */ }
  const pv = document.getElementById('player'), keep = pv && !pv.paused ? pv.currentTime : null;
  if (!VIEW[v]) v = S.cur.view = 'arc';
  const needs = !['vision', 'arc', 'library', 'review'].includes(v);
  const body = needs && !p ? '<h1>' + esc(laneName(v)) + '</h1>' + empty('Pick a piece first. Every lane works on one piece.', btn('Go to the arc', 'go:arc', 'pri')) : VIEW[v](c, p);
  let strip = '';
  G.LANES.forEach((l, i) => {
    if (i === 2 || i === 11) strip += '<span class="gap"></span>';
    const st = p && l.level !== 'campaign' ? G.laneState(p, l.id) : '';
    strip += '<button type="button" data-act="go:' + l.id + '" class="' + (l.id === v ? 'cur ' : '') + st + '"' + (l.id === v ? ' aria-current="step"' : '') + (st === 'off' ? ' title="Off for this piece. You can still open it"' : st === 'stale' ? ' title="Out of date. Needs redoing"' : '') + '>' + l.name + (st === 'stale' ? ' <span class="redo">redo</span>' : '') + '</button>';
  });
  app.innerHTML = '<header class="top"><span class="brand">MOB Recorder</span><span class="where">' + esc(c.name || 'New campaign') + (p ? ' <span aria-hidden="true">/</span> <strong>' + esc(pname(p)) + '</strong>' : '') + '</span>' + btn('Queue (' + G.reviewQueue(S).length + ')', 'go:review', 'sm' + (v === 'review' ? ' on' : '')) + btn('Library', 'go:library', 'sm' + (v === 'library' ? ' on' : '')) + '</header>' +
    '<p class="note">Build 2. Recording, transcript work, automatic sound and picture balancing, rendering, clips, vertical shorts, captions, frames, the review queue and sending a piece back are real. Posting, comments, results and the AI model are not connected, and nothing is faked in their place.</p>' +
    '<nav class="strip" aria-label="Lanes">' + strip + '</nav><div class="wrap"><main id="main" tabindex="-1">' + body + '</main>' + panel(v, c, p) + '</div>';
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
  const cur = app.querySelector('.strip .cur'); if (cur) { try { const s = cur.parentNode; s.scrollLeft = Math.max(0, cur.offsetLeft - s.clientWidth / 2 + cur.clientWidth / 2); } catch (x) { /* layout not ready */ } }
  save();
}
function getPath(path) { const parts = path.split('.'); let o = parts[0] === 'p' ? P() : parts[0] === 'c' ? C() : S; for (let i = 1; i < parts.length && o != null; i++) o = o[parts[i]]; return o; }
function setPath(path, val) { const parts = path.split('.'); let o = parts[0] === 'p' ? P() : parts[0] === 'c' ? C() : S; if (!o) return; for (let i = 1; i < parts.length - 1; i++) { o = o[parts[i]]; if (o == null) return; } o[parts[parts.length - 1]] = val; }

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
    T.heard = 'Library brought back: ' + Object.keys(S.pieces).length + ' pieces and ' + lib.files.length + ' files, saved ' + String(lib.made).slice(0, 10) + '.';
  } catch (e) { T.confirm = null; T.heard = 'That library could not be brought back: ' + e.message; }
  render();
}
async function bringIn(file) {
  const p = P();
  try {
    const v = await M.loadVideo(file); const ms = Math.round((Number.isFinite(v.duration) ? v.duration : 0) * 1000); URL.revokeObjectURL(v.src);
    await DB.put('blobs', recKey(p), file); dropUrl(p);
    p.rec = { name: file.name, ms, mime: file.type, bytes: file.size, w: v.videoWidth, h: v.videoHeight, at: new Date().toISOString() }; p.words = null; p.thumbs = []; p.outs = {}; p.sound = null; p.bal = null;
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
