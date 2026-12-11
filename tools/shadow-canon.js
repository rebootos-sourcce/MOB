#!/usr/bin/env node
/* ============================================================
   THE SHADOW CANON, DERIVED. 11 December.

   The owner's call on the shadow figure question: adopt the derived Greed
   fix (layer 4 is Anger, Apathy and Fear, Shame out) and approve the
   candidate data as canon. proposals/graph-shadow-2026-12-11/ was the
   research and derive.js its method. This is that method carried into the
   build, and the two data files it writes are what the engine reads:

     engine/data/infernofet.js   INFERNO_FET, one SAB33 shaped fetter row
                                 per Inferno layer. compute() reads it into
                                 r.inferno and descentHeld() holds a DESCENT
                                 row whose layer is there.
     engine/data/xwcanon.js      XW_CANON, the approved registries as rows of
                                 the crosswalk's research only label.

     node tools/shadow-canon.js emit    write both data files
     node tools/shadow-canon.js check   exit 1 if either file is not what
                                        emit would write, or if the derived
                                        table fails its own checks
     node tools/shadow-canon.js         print the derivation and the checks

   Run after BUILD-engine.sh: every band, weight and threshold is read off
   the built engine (SAB33, sabWeight, SAB_ARITY, sabConfidence, SAB_NAME
   off core.js), and canon's complex compositions off canonrec.js, exactly as
   derive.js reads them. Nothing numeric is typed here.

   THE METHOD, unchanged from derive.js. A layer reaches the saboteurs its
   register candidate_trace names, plus the saboteur parts of the complexes
   it names. Each reached saboteur contributes its SAB33 fetter bands,
   weighted by its own sabWeight. A fetter's share is its weighted count over
   the layer total; its band is the mean of the contributing bands, rounded
   to whole points as SAB33 is. The row keeps the top shares up to SAB33's
   largest arity. Hyper complexes are not expanded (derive.js variant B
   shows why).

   WHAT CHANGED FROM THE PROPOSAL, AND WHY. derive.js adopted the derived
   row only on layer 4 and kept Reboot-OS PR 71's typed sets elsewhere, some
   with fetters the layer's own trace never reaches, which have no band and
   cannot be read by sabConfidence at all. A row the engine reads needs a
   band on every fetter, so every layer here takes its derived row. That
   keeps layer 4 at Anger, Apathy, Fear and layer 8 at Shame, Anger, Fear,
   the two rows the owner ruled on, and it surfaces the two collisions
   derive.js recorded and left: layer 1 equal to layer 6, and layer 5 equal
   to layer 7. Those are resolved below, each from the register's own words,
   the product's own shipped lines and the text, and each limited to the
   rows the derivation could not tell apart.
   ============================================================ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const E = require(path.join(ROOT, 'engine.js'));
const REG_PATH = 'proposals/graph-shadow-2026-12-11/input/psyche_super_complex_archetype_register.json';
const OVERLAY_PATH = 'docs/data/compass/integration/v1/INFERNO_RESEARCH_WIRING_OVERLAY_V1.json';
const INDEX_PATH = 'docs/data/compass/integration/v1/INFERNO_RESEARCH_RECORD_INDEX_V1.json';
const SHADOW_PATH = 'docs/data/compass/shadow_archetypes/v1/SHADOW_ARCHETYPES_REGISTRY_V1.json';
const TEACHER_PATH = 'docs/data/compass/teachers/v1/TEACHER_OPPOSITES_REGISTRY_V1.json';
const XW17_PATH = 'docs/data/compass/integration/v17/REALM_LAYER_ARCHETYPE_LAW_CROSSWALK_V17.json';
const FET_DATA = 'atuned_src/engine/data/infernofet.js';
const XW_DATA = 'atuned_src/engine/data/xwcanon.js';
const J = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));

/* canon's compositions, read out of the data file itself, as derive.js does */
const PARTS = {};
{
 const ctx = {}; vm.createContext(ctx);
 vm.runInContext(fs.readFileSync(path.join(ROOT, 'atuned_src/engine/data/canonrec.js'), 'utf8') + ';this.CANON_REC=CANON_REC;', ctx);
 ctx.CANON_REC.forEach(r => { if (r.sec === 'registers.complexes' || r.sec === 'registers.hyper_complexes') PARTS[r.nm] = r.parts || []; });
}
const SAB_NAME = +/var SAB_NAME=([0-9.]+);/.exec(fs.readFileSync(path.join(ROOT, 'atuned_src/engine/core.js'), 'utf8'))[1];
const CANON_TO_SAB = {}; Object.keys(E.SAB_PI_AS).forEach(k => { CANON_TO_SAB[E.SAB_PI_AS[k]] = k; });
const SAB = {}; E.SAB33.forEach(r => { SAB[r[0]] = r[1]; });
const sabOf = nm => { const n = CANON_TO_SAB[nm] || nm; return SAB[n] ? n : null; };
const KEY = {}; E.CHARGES.forEach(c => { KEY[c] = c === 'Sad' ? 'sadness' : c.toLowerCase(); });
const NAME = {}; Object.keys(KEY).forEach(c => { NAME[KEY[c]] = c; });
const ARITY_MAX = Math.max.apply(null, Object.keys(E.SAB_ARITY).map(Number));
const uniq = a => a.filter((x, i) => a.indexOf(x) === i);
function expand(nm, seen) {
 seen = seen || {}; if (seen[nm]) return []; seen[nm] = 1;
 const s = sabOf(nm); if (s) return [s];
 return [].concat.apply([], (PARTS[nm] || []).map(x => expand(x, seen)));
}
function derive(sabs) {
 let tot = 0; const acc = {};
 sabs.forEach(s => {
  const parts = SAB[s], w = E.sabWeight(s, parts); tot += w;
  parts.forEach(p => {
   const a = acc[p[0]] || (acc[p[0]] = { w: 0, lo: 0, hi: 0, n: 0, from: [] });
   a.w += w; a.lo += p[1]; a.hi += p[2]; a.n++; a.from.push(s);
  });
 });
 const all = Object.keys(acc).map(k => { const a = acc[k];
  return { fetter: NAME[k], key: k, share: tot ? a.w / tot : 0, lo: Math.round(a.lo / a.n), hi: Math.round(a.hi / a.n), from: a.from }; });
 all.sort((a, b) => b.share - a.share || ((b.lo + b.hi) - (a.lo + a.hi)) || E.CHARGES.indexOf(a.fetter) - E.CHARGES.indexOf(b.fetter));
 return all;
}

/* ---------- THE TWO COLLISIONS, RESOLVED ----------

   LAYER 6 IS RE-TRACED. The register traces layers 1 and 6 through the very
   same three saboteurs and the very same two complexes, so no derivation can
   tell them apart; the register's own source_note on layer 6 says "Keep it
   distinct from the owner's broader layer-1 'disbelief' overlay". So layer 1
   keeps its whole trace, being the broader one by the register's own word,
   and layer 6 keeps only what answers heresy's own behaviour atoms (dogmatic
   denial, closed belief system, rejection of correction) and the product's
   own circle 6 line (CIRCLES: "Belief replacing direct experience. Doctrine
   as identity armour.", sin Pride), read against each part's composition in
   this repository's canon:
     Skeptic        kept. SABAUTH "Refusal to be moved" is rejection of
                    correction.
     Cold Analysis  kept. canon's own note, "Judgement with the feeling
                    switched off"; its Judge is "Certainty without evidence",
                    which is dogmatic denial, and its Hyper-Rational carries
                    "Arrogance", circle 6's Pride.
     Nihilist       dropped. "Refusal of meaning" refuses belief; heresy is
                    belief held against experience. That is layer 1's atom.
     Cynic          dropped. "Doubt" is disbelief, layer 1's, and the
                    opposite of a closed belief.
     Meaning        dropped. canon's own note, "Anhedonia plus restricted
     Withdrawal     affectivity", answers no atom of layer 6.
   Inferno X, the heretics in open tombs (Farinata, Cavalcante) who "see" the
   future and not the present, is the same reading: a belief that stopped
   taking in what is in front of it.

   LAYERS 5 AND 9 TAKE A CITED THIRD FETTER. With the register's own traces,
   layers 5, 7 and 9 all lead Anger then Apathy, because Aggressor and
   Manipulator both carry exactly those two. Their third fetter is what tells
   them apart, and it is a minority share on each:
     layer 5  Disgust and Sad tie at the same share and the same band. The
              tie fell to CHARGES order, which is no reason, and that is how
              5 came out equal to 7. It goes to Sad: the register names the
              circle "Wrath and sullenness" and its atom "suppressed
              resentment"; the product's circle 5 line is "sloth inward as
              shutdown"; and Dante's sullen say it of themselves, "Tristi
              fummo", we were sad (Inferno VII 121-123). Victim, on this
              layer's own trace, is the only saboteur carrying it.
     layer 9  Its Sad arrives through Victim alone, the same one saboteur that
              carries it on 5, so it cannot tell 9 from 5; with 5 reading Sad,
              9 equal to 5 is the same collision moved. 9 takes its own
              trace's Shock (Skeptic, through Machiavellian Tactics): the
              product's own Shock fetter's unwanted face is Frozen (CHILD),
              its circle 9 line is "Full system locked, no circuit completing
              anywhere", the register's Lucifer atom is "frozen immobilization",
              and Dante's traitors are frozen into Cocytus (Inferno XXXII to
              XXXIV).
   Layer 7 is not touched: its derived third, Disgust, is its own. Layers 4
   and 8 are not touched: their derived rows are the ones the owner ruled.

   A PICK MAY ONLY NAME A FETTER THE LAYER'S OWN TRACE REACHES, and the
   check below fails if one does not. Nothing here adds a saboteur. */
const RETRACE = {
 6: { saboteurs: ['Skeptic'], complexes: ['Cold Analysis'] },
};
const PICK = {
 5: 'Sad',
 9: 'Shock',
};

const REG = J(REG_PATH);
/* edits false reads the register's trace untouched and takes derive.js's
   own top three, which is derive.js's variant A: the gate reproduces the
   collisions on it before it holds that the edits remove them */
function layerTrace(L, edits) {
 const t = L.candidate_trace || {}, r = edits === false ? null : RETRACE[L.layer];
 const direct = r ? r.saboteurs : (t.saboteurs || []).map(x => x.name);
 const cxs = r ? r.complexes : (t.complexes || []).map(x => x.name);
 let set = direct.map(sabOf).filter(Boolean);
 cxs.forEach(c => { set = set.concat(expand(c)); });
 return { direct: direct, complexes: cxs, sabs: uniq(set) };
}
function layerRow(L, edits) {
 const tr = layerTrace(L, edits), all = derive(tr.sabs);
 let row = all.slice(0, ARITY_MAX), pick = edits === false ? null : (PICK[L.layer] || null);
 if (pick) {
  const hit = all.filter(p => p.fetter === pick)[0];
  if (!hit) throw Error('layer ' + L.layer + ' picks ' + pick + ', which its own trace never reaches');
  row = all.slice(0, ARITY_MAX - 1).filter(p => p.fetter !== pick).concat([hit]).slice(0, ARITY_MAX);
 }
 return { layer: L.layer, trace: tr, all: all, row: row, retraced: !!RETRACE[L.layer], pick: pick };
}
const LAYERS = REG.inferno_layers.map(L => layerRow(L));
const RAW = REG.inferno_layers.map(L => layerRow(L, false));
const ROWS = {}; LAYERS.forEach(x => { ROWS[x.layer] = x.row.map(p => [p.key, p.lo, p.hi]); });

/* ---------- WHICH LAYER EACH DESCENT FIGURE ROW SITS ON ----------

   Three sources, read together:
     CIRCLES        the product's own shipped table. A circle governor is the
                    DESCENT row whose nm is a circle's by, accepted 17
                    November. Satan frozen, the ninth governor, is Lucifer,
                    whom DESCENT's Shadow row carries.
     the overlay    INFERNO_RESEARCH_WIRING_OVERLAY_V1, approved 11 December,
                    whose figure_in_level edges place F01 Charon to F11
                    Lucifer, one circle each.
     the register   each figure's own candidate_layers, and the layers whose
                    figures list names it.
   Where they agree nothing is decided. Where they disagree it is said here.

   THE REGISTER'S SELF CONTRADICTION IS AN OMISSION, NOT A CONFLICT. Six
   figures sit on a layer in one half of the register and on none in the
   other: Druj [8], Set [7], Asmodeus [2,5], Belial [6,7] and Mammon [4] by
   their own records with no layer list naming them, and Minos [2] by layer
   2's list with an empty record. No figure is placed on two different
   layers by the two halves, so the union loses nothing and contradicts
   nothing, and it is the reading taken. Minos on 2 is also CIRCLES's and the
   overlay's. Belial and Mammon have no DESCENT row, so they place nothing
   here.

   THE FURIES ARE ON 6, NOT 5. Layer 5's list in the register names them
   beside Phlegyas. CIRCLES puts Vengeance on circle 6 (Heresy), the
   overlay's F06 edge is L06, and Dante's Furies are on the tower of Dis
   (Inferno IX 34-63), the threshold of the sixth circle, after Phlegyas has
   ferried the poets across the Styx (VIII). Two shipped sources and the text
   against one list: 6.

   ASMODEUS IS ON 2 AND 7. His record says [2,5]. The overlay's X03 edges go
   to B09 Lust and B10 Violence, the behaviours of circles 2 and 7; the
   register's own atoms for him are lust and "anger/rapine", and rapine is
   violent seizure; Tobit 3:8 has him kill seven husbands. Lust is 2 on every
   reading, and the second layer follows the approved overlay and the text:
   7, not 5.

   SEVEN ROWS HAVE NO LAYER IN ANY SOURCE and are left untied, with no
   parentage invented: Sacrificial Extraction (Moloch), Extractive Control
   (Malak), Sabotage (Apep), Forced Growth (the farmer of Song), Poisoning
   (Kaliya), Coercive Abduction (Ravana) and Forced Alteration (Shu and Hu).
   None is in the register; the overlay holds Malak as X01 with no edge; the
   rest come from outside Dante (Leviticus, the Egyptian solar myth, Mencius,
   the Bhagavata Purana, the Ramayana, Zhuangzi) and no source places them
   on a circle. */
const FIGURE = {
 Gatekeeping: 'Charon', Judgment: 'Minos', Insatiability: 'Cerberus', Possessiveness: 'Plutus',
 Reactivity: 'Phlegyas', Vengeance: 'Furies', Violence: 'Minotaur', Fraud: 'Geryon', Shadow: 'Lucifer',
 'Compulsive Craving': 'Asmodeus', 'Engineered Chaos': 'Set', 'Sacrificial Extraction': 'Moloch',
 'Extractive Control': 'Malak', Deception: 'Druj', Sabotage: 'Apep', 'Forced Growth': 'the farmer of Song',
 Poisoning: 'Kaliya', 'Coercive Abduction': 'Ravana', 'Forced Alteration': 'Shu and Hu',
};
const OVERLAY = J(OVERLAY_PATH), INDEX = J(INDEX_PATH);
const LABEL = {}; INDEX.records.forEach(r => { LABEL[r.recordId] = r.label; });
const strip = id => id.replace(/^inferno:/, '');
function overlayLayers(fig) {
 const ids = Object.keys(LABEL).filter(k => /^[FX]/.test(k) && LABEL[k].split(' ')[0] === fig.split(' ')[0]);
 const out = [];
 OVERLAY.edges.forEach(e => {
  const f = strip(e.from), t = strip(e.to);
  if (ids.indexOf(f) < 0) return;
  if (/^L\d+$/.test(t)) out.push(+t.slice(1));
  /* a behaviour edge places the figure on the circle the overlay files
     that behaviour under, level_behavior_candidate read from its level */
  if (/^B\d+$/.test(t)) OVERLAY.edges.forEach(e2 => {
   if (e2.type === 'level_behavior_candidate' && strip(e2.to) === t && /^L\d+$/.test(strip(e2.from))) out.push(+strip(e2.from).slice(1));
  });
 });
 return uniq(out).sort((a, b) => a - b);
}
function registerLayers(fig) {
 const a = REG.archetypes.filter(x => x.name.split(' / ')[0] === fig)[0];
 const own = a && Array.isArray(a.candidate_layers) ? a.candidate_layers : [];
 const listed = REG.inferno_layers.filter(L => (L.figures || []).some(f => f.split(' / ')[0] === fig)).map(L => L.layer);
 return { own: own, listed: listed, union: uniq(own.concat(listed)).sort((x, y) => x - y) };
}
/* the rulings above, as data, so the check can hold DESCENT to them */
const LAYER_RULED = { Furies: [6], Asmodeus: [2, 7] };
function placement() {
 return Object.keys(FIGURE).map(nm => {
  const fig = FIGURE[nm], circ = E.CIRCLES.filter(c => c.by === nm || (nm === 'Shadow' && c.by === 'Satan frozen'))[0];
  const reg = registerLayers(fig), ov = overlayLayers(fig);
  const use = LAYER_RULED[fig] || (circ ? [circ.c] : reg.union.length ? reg.union : ov);
  return { nm: nm, fig: fig, circle: circ ? circ.c : null, register: reg, overlay: ov, layer: use };
 });
}
const PLACE = placement();

/* ---------- the checks the table has to pass ---------- */
const sameSet = (a, b) => a.length === b.length && a.slice().sort().join() === b.slice().sort().join();
function separation(layers) {
 const res = [], rows = {};
 layers = layers || LAYERS;
 layers.forEach(x => { rows[x.layer] = x.row.map(p => [p.key, p.lo, p.hi]); });
 layers.forEach(a => layers.forEach(b => {
  if (a === b) return;
  const Pa = rows[a.layer], Pb = rows[b.layer], Lv = {};
  Pa.forEach(p => { Lv[p[0]] = (p[1] + p[2]) / 2; });
  const ca = E.sabConfidence('L' + a.layer, Pa, Lv), cb = E.sabConfidence('L' + b.layer, Pb, Lv);
  res.push({ i: a.layer, j: b.layer, ci: ca, cj: cb, sep: ca >= SAB_NAME && cb < SAB_NAME });
 }));
 return res;
}
function dupes(layers) {
 const out = [];
 layers = layers || LAYERS;
 for (let i = 0; i < layers.length; i++) for (let j = i + 1; j < layers.length; j++)
  if (sameSet(layers[i].row.map(p => p.key), layers[j].row.map(p => p.key))) out.push(layers[i].layer + '=' + layers[j].layer);
 return out;
}
function problems() {
 const p = [];
 const greed = ROWS[4].map(x => NAME[x[0]]).sort().join(), fraud = ROWS[8].map(x => NAME[x[0]]).sort().join();
 if (greed !== 'Anger,Apathy,Fear') p.push('layer 4 is not the ruled Anger, Apathy, Fear: ' + greed);
 if (fraud !== 'Anger,Fear,Shame') p.push('layer 8 is not the ruled Shame, Anger, Fear: ' + fraud);
 dupes().forEach(d => p.push('identical layer rows ' + d));
 separation().filter(s => !s.sep).forEach(s => p.push('not separated at layer ' + s.i + '\'s middle: layer ' + s.j + ' reads ' + s.cj.toFixed(3)));
 LAYERS.forEach(x => { if (x.row.some(q => !(q.lo >= 0 && q.hi <= 10 && q.lo <= q.hi))) p.push('layer ' + x.layer + ' has a band out of range'); });
 return p;
}

/* ---------- the two data files ---------- */
function fetFile() {
 const rows = LAYERS.map(x => ' {layer:' + x.layer + ', parts:' + JSON.stringify(ROWS[x.layer]) + '}').join(',\n');
 return '/* ============================================================\n'
  + '   INFERNO_FET. WRITTEN BY tools/shadow-canon.js emit. DO NOT EDIT BY HAND.\n'
  + '   node tools/shadow-canon.js check holds this file to what emit writes.\n\n'
  + '   One SAB33 shaped row per Inferno layer, [fetter, low, high], derived\n'
  + '   from the layer\'s own saboteur trace in Reboot-OS PR 71\'s register\n'
  + '   through SAB33\'s bands and sabWeight, the method of\n'
  + '   proposals/graph-shadow-2026-12-11/derive.js. Approved as canon by the\n'
  + '   owner, 11 December, with the Greed fix: layer 4 is Anger, Apathy, Fear.\n'
  + '   The tool\'s header names the one re-trace (layer 6) and the two cited\n'
  + '   picks (layers 5 and 9) that keep the nine rows apart.\n\n'
  + '   compute() reads each row with sabConfidence on the exact charge, the\n'
  + '   rule it names a saboteur by, and keeps the layers that reach SAB_NAME\n'
  + '   as r.inferno. A DESCENT row carrying layer is held by descentHeld()\n'
  + '   when one of its layers is there. Data, host free.\n'
  + '   ============================================================ */\n'
  + 'const INFERNO_FET=[\n' + rows + '];\n';
}
/* THE APPROVED REGISTRIES AS CROSSWALK ROWS. Each row carries an id, the
   kind of record, the word the product already prints for it where there is
   one, the two ends of an edge, and which file it came from; crosswalk.js
   fills the fields every research only row shares. No body text: engine.js ships in the quiz
   page and every string in it is read by the claims and voice gates, and the
   records' prose is research register, not copy. The record itself is the
   file named in src. A figure's own name is a trace name and is never put
   in nm. */
function xwRows() {
 const out = [];
 const SH = J(SHADOW_PATH), TE = J(TEACHER_PATH), XW = J(XW17_PATH);
 SH.records.forEach(r => out.push({ id: r.id, kind: 'shadow figure', nm: r.displayLabel || null, src: 'shadow' }));
 TE.records.forEach(r => out.push({ id: r.id, kind: r.kind === 'compass_teacher' ? 'teacher' : 'teacher opposite', nm: r.def || null, src: 'teacher' }));
 OVERLAY.edges.forEach(e => out.push({ id: 'wire:' + e.from + '>' + e.to, kind: 'inferno wiring', type: e.type, from: e.from, to: e.to, src: 'overlay' }));
 XW.rows.forEach(s => (s.lawCandidateRoutes || []).forEach(l => out.push({ id: 'realm:' + s.sceneId + '>' + l.lawId, kind: 'realm law route',
  nm: l.lawName, from: s.sceneId, to: l.lawId, src: 'realm' })));
 return out;
}
const XW_SRC = { shadow: SHADOW_PATH, teacher: TEACHER_PATH, overlay: OVERLAY_PATH, realm: XW17_PATH };
function xwFile() {
 const rows = xwRows();
 return '/* ============================================================\n'
  + '   XW_CANON. WRITTEN BY tools/shadow-canon.js emit. DO NOT EDIT BY HAND.\n\n'
  + '   The registries the owner approved as canon on 11 December, as rows of\n'
  + '   the crosswalk\'s research only label (engine/data/crosswalk.js): the\n'
  + '   shadow figure registry, the teacher opposites registry, the Inferno\n'
  + '   wiring overlay\'s edges and the realm to law crosswalk\'s routes. src\n'
  + '   names the file in XW_CANON_SRC, each under docs/data/compass/ with its\n'
  + '   approval recorded at its top. Read, never earned: achievementsRead\n'
  + '   reads only challenge and legacy mark rows. Count them off xwRows, not\n'
  + '   off this comment.\n'
  + '   ============================================================ */\n'
  + 'const XW_CANON_SRC=' + JSON.stringify(XW_SRC) + ';\n'
  + 'const XW_CANON=[\n' + rows.map(r => ' ' + JSON.stringify(r)).join(',\n') + '];\n';
}

function report() {
 const pct = x => (x * 100).toFixed(1) + '%';
 console.log('SAB_NAME read off core.js: ' + SAB_NAME + '   arity cap read off SAB_ARITY: ' + ARITY_MAX);
 LAYERS.forEach(x => {
  console.log('L' + x.layer + (x.retraced ? ' RE-TRACED' : '') + (x.pick ? ' PICK ' + x.pick : '') + '  ['
   + x.trace.sabs.join(', ') + ']');
  console.log('    row  ' + x.row.map(p => p.fetter + ' ' + p.lo + '-' + p.hi + ' (' + pct(p.share) + ')').join(', '));
 });
 const d = dupes(), s = separation();
 console.log('identical layer rows: ' + (d.length ? d.join(', ') : 'none'));
 console.log('ordered pairs separated by sabConfidence at SAB_NAME: ' + s.filter(x => x.sep).length + ' of ' + s.length);
 s.filter(x => !x.sep).forEach(x => console.log('    not separated: L' + x.i + ' middle, L' + x.j + ' at ' + x.cj.toFixed(3)));
 console.log('\nDESCENT figure rows, placed:');
 PLACE.forEach(p => console.log('  ' + p.nm.padEnd(24) + (p.layer.length ? 'layer ' + p.layer.join(',') : 'NO LAYER')
  + '   circle ' + (p.circle || '-') + ', overlay [' + p.overlay + '], register own [' + p.register.own + '] listed [' + p.register.listed + ']'));
 const twins = [];
 for (let i = 0; i < PLACE.length; i++) for (let j = i + 1; j < PLACE.length; j++)
  if (PLACE[i].layer.length && PLACE[i].layer.join() === PLACE[j].layer.join()) twins.push(PLACE[i].nm + ' = ' + PLACE[j].nm);
 console.log('rows on exactly the same layers, so identical at the fetter rung by construction: ' + (twins.length ? twins.join('; ') : 'none'));
 const p = problems();
 console.log(p.length ? '\nPROBLEMS\n  ' + p.join('\n  ') : '\nno problems');
 return p;
}

module.exports = { LAYERS, RAW, ROWS, PLACE, RETRACE, PICK, SAB_NAME, separation, dupes, problems, fetFile, xwFile, xwRows, FET_DATA, XW_DATA };
if (require.main === module) {
 const mode = process.argv[2] || 'report';
 const p = report();
 if (mode === 'emit') {
  fs.writeFileSync(path.join(ROOT, FET_DATA), fetFile());
  fs.writeFileSync(path.join(ROOT, XW_DATA), xwFile());
  console.log('wrote ' + FET_DATA + ' and ' + XW_DATA);
 }
 if (mode === 'check') {
  const stale = [[FET_DATA, fetFile()], [XW_DATA, xwFile()]].filter(f => {
   try { return fs.readFileSync(path.join(ROOT, f[0]), 'utf8') !== f[1]; } catch (e) { return true; } }).map(f => f[0]);
  stale.forEach(f => console.log('STALE ' + f + ': run node tools/shadow-canon.js emit'));
  process.exit(p.length || stale.length ? 1 : 0);
 }
 process.exit(p.length ? 1 : 0);
}
