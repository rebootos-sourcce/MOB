/* ============================================================
   THE SHADOW CANON, GATED. node tests/shadowcanon.js

   11 December, the owner's call on the shadow figure question: adopt the
   derived Greed fix (layer 4 is Anger, Apathy and Fear, Shame out) and
   approve the candidate data as canon. This holds the wiring that call
   asked for, headless, on the built engine.js:

     SH1  the tool's own check: both data files are what it writes, and the
          derived table has no problem it knows how to name
     SH2  THE KNOWN BAD CASE FIRST. The register's trace read untouched, with
          derive.js's own top three, collides exactly where the research
          said: layer 1 equal to layer 6 and layer 5 equal to layer 7, 68 of
          72 ordered pairs separated. If that ever stops reproducing, the
          check after it proves nothing, and this says so.
     SH3  the edited table: nine distinct rows, every ordered pair separated
          by sabConfidence at SAB_NAME, the engine's own naming rule
     SH4  Greed and Fraud: the ruled rows, told apart both ways, in the table
          and through compute() and descentHeld()
     SH5  every figure row with a layer: placed where the tool's sources
          place it, every layer row a real, banded, SAB33 shaped set
     SH6  the seven with no layer in any source stay untied, never held
     SH7  through compute(): each layer's middle holds that layer alone, and
          holds exactly the figure rows on it
     SH8  the old behaviour, reproduced: a result with no r.inferno, which is
          every result before this, holds no figure row, and the dark read
          on it names what it named before
     SH9  the dark read: a held figure is lit, deepest first, between the
          hyper complex rows and Psychopathy
     SH10 the approved registries: on main, approval recorded, no approval
          marker left unflipped, every record a research only row that is
          never a challenge

   Every count is read off the files and the run.

   Run from tests/engine.js by one line, with that file's own ok() and g(),
   so it is inside the engine gate CI already requires; and on its own as
   node tests/shadowcanon.js. Its compute() probes load profiles, so like
   tests/daily.js it runs them on a private copy of the engine and never
   moves the state tests/engine.js goes on to read.
   ============================================================ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const ENGINE_FILE = path.resolve(ROOT, process.env.ENGINE || 'engine.js');
const T = require(path.join(ROOT, 'tools', 'shadow-canon.js'));
const J = x => JSON.stringify(x);
function privateEngine() {
 const ctx = { module: { exports: {} }, console: console };
 vm.createContext(ctx); vm.runInContext(fs.readFileSync(ENGINE_FILE, 'utf8'), ctx, { filename: 'engine-copy.js' });
 return ctx.module.exports;
}
function run(Eshared, ok, g) {
const E = privateEngine();
const FIG = E.DESCENT.filter(d => d.kind === 'circle governor' || d.kind === 'inversion');
const at = levels => atOn(E, levels);
ok(J(E.INFERNO_FET) === J(Eshared.INFERNO_FET) && E.DESCENT.length === Eshared.DESCENT.length,
 'the private copy is the engine the caller holds');
const NAME = { fear: 'Fear', anger: 'Anger', shame: 'Shame', disgust: 'Disgust', apathy: 'Apathy', shock: 'Shock', sadness: 'Sad', surprise: 'Surprise', anticipation: 'Anticipation' };
const setOf = parts => parts.map(p => NAME[p[0]]).sort().join(',');
const mid = parts => { const L = {}; parts.forEach(p => { L[NAME[p[0]]] = (p[1] + p[2]) / 2; }); return L; };
/* a field holding exactly these charges, through the boundary, as a person's would */
function atOn(E, levels) {
 const p = E.blankProfile('Shadow gate');
 E.CHILD.forEach(c => { p.axes[c.nm] = { held: levels[c.nm] || 0, opp: 0 }; });
 const v = E.validateProfile(JSON.parse(J(p)));
 if (!v.ok) throw Error('the boundary refused the probe: ' + v.why);
 E.loadProfile(v.profile);
 return E.compute();
}

g('SH1 · the data files are what the tool writes, and the table has no problem');
{
 ok(T.problems().length === 0, 'the derived table names no problem: ' + J(T.problems()));
 ok(fs.readFileSync(path.join(ROOT, T.FET_DATA), 'utf8') === T.fetFile(), T.FET_DATA + ' is exactly what emit writes');
 ok(fs.readFileSync(path.join(ROOT, T.XW_DATA), 'utf8') === T.xwFile(), T.XW_DATA + ' is exactly what emit writes');
 ok(J(E.INFERNO_FET.map(f => [f.layer, f.parts])) === J(T.LAYERS.map(x => [x.layer, T.ROWS[x.layer]])),
  'the engine carries the table the tool derives, row for row');
}

g('SH2 · known bad first: the register read untouched collides where the research said');
const rawSep = T.separation(T.RAW);
{
 ok(J(T.dupes(T.RAW)) === J(['1=6', '5=7']), 'untouched, layer 1 equals layer 6 and layer 5 equals layer 7, got ' + J(T.dupes(T.RAW)));
 const miss = rawSep.filter(s => !s.sep).map(s => s.i + '>' + s.j).sort();
 ok(J(miss) === J(['1>6', '5>7', '6>1', '7>5']), 'and exactly those four ordered pairs are not separated, got ' + J(miss));
 console.log('     read off the run, untouched: ' + rawSep.filter(s => s.sep).length + ' of ' + rawSep.length + ' ordered pairs separated');
 const raw4 = T.RAW.filter(x => x.layer === 4)[0], raw8 = T.RAW.filter(x => x.layer === 8)[0];
 ok(raw4.row.map(p => p.fetter).sort().join() === 'Anger,Apathy,Fear' && raw8.row.map(p => p.fetter).sort().join() === 'Anger,Fear,Shame',
  'and the untouched derivation already gives the two rows the owner ruled on, so no edit made them');
}

g('SH3 · the edited table: nine distinct rows, every ordered pair separated');
const sep = T.separation();
{
 ok(E.INFERNO_FET.length === E.CIRCLES.length && E.INFERNO_FET.every((f, i) => f.layer === E.CIRCLES[i].c),
  'one row per circle, keyed by the circle\'s own number');
 ok(T.dupes().length === 0, 'no two layer rows are the same set');
 ok(sep.length === E.INFERNO_FET.length * (E.INFERNO_FET.length - 1) && sep.every(s => s.sep),
  'at every layer\'s band middles its own row names and every other row does not, ' + sep.filter(s => s.sep).length + ' of ' + sep.length);
 console.log('     read off the run, edited: ' + sep.filter(s => s.sep).length + ' of ' + sep.length + ' ordered pairs separated');
 /* the three edits are the only difference from the untouched derivation */
 const moved = T.LAYERS.filter((x, i) => J(x.row.map(p => [p.key, p.lo, p.hi])) !== J(T.RAW[i].row.map(p => [p.key, p.lo, p.hi]))).map(x => x.layer);
 ok(J(moved) === J([5, 6, 9]) && J(Object.keys(T.RETRACE).map(Number).concat(Object.keys(T.PICK).map(Number)).sort()) === J([5, 6, 9]),
  'only the re-traced layer 6 and the picked layers 5 and 9 differ from the untouched derivation, got ' + J(moved));
 ok(T.LAYERS.filter(x => x.pick).every(x => x.all.some(p => p.fetter === x.pick)), 'every pick is a fetter its layer\'s own trace reaches');
 const l6 = T.LAYERS.filter(x => x.layer === 6)[0], l1 = T.LAYERS.filter(x => x.layer === 1)[0];
 ok(l6.trace.sabs.every(s => l1.trace.sabs.indexOf(s) >= 0), 'layer 6 re-traced keeps only saboteurs the register already gave it, none added');
}

g('SH4 · Greed and Fraud are the ruled rows and are told apart');
{
 const f4 = E.INFERNO_FET.filter(f => f.layer === 4)[0], f8 = E.INFERNO_FET.filter(f => f.layer === 8)[0];
 ok(setOf(f4.parts) === 'Anger,Apathy,Fear', 'Greed, layer 4, is Anger, Apathy and Fear: the derived fix, Shame out');
 ok(setOf(f8.parts) === 'Anger,Fear,Shame', 'Fraud, layer 8, is Shame, Anger and Fear');
 const s48 = sep.filter(s => (s.i === 4 && s.j === 8) || (s.i === 8 && s.j === 4));
 ok(s48.length === 2 && s48.every(s => s.sep), 'each names at its own middle and the other does not: ' + s48.map(s => 'at ' + s.i + ' the other reads ' + s.cj.toFixed(3)).join(', '));
 const r4 = at(mid(f4.parts)), r8 = at(mid(f8.parts));
 const pos = E.descentStep('Possessiveness'), fr = E.descentStep('Fraud');
 ok(E.descentHeld(pos, r4) && !E.descentHeld(fr, r4), 'a field at Greed\'s middle holds Possessiveness and not Fraud');
 ok(E.descentHeld(fr, r8) && !E.descentHeld(pos, r8), 'a field at Fraud\'s middle holds Fraud and not Possessiveness');
}

g('SH5 · every figure row with a layer is placed by its sources and has a real fetter set');
const tied = FIG.filter(d => d.layer), untied = FIG.filter(d => !d.layer);
{
 const place = {}; T.PLACE.forEach(p => { place[p.nm] = p.layer; });
 ok(FIG.every(d => J(d.layer || []) === J(place[d.nm] || [])), 'every figure row carries the layers the tool places it on, and no other');
 ok(FIG.length === Object.keys(place).length, 'and the tool places every figure row in the table, ' + FIG.length);
 const SABK = new Set([].concat(...E.SAB33.map(r => r[1].map(p => p[0]))));
 tied.forEach(d => {
  const rows = d.layer.map(n => E.INFERNO_FET.filter(f => f.layer === n)[0]);
  ok(rows.length && rows.every(f => f && f.parts.length === 3 && f.parts.every(p => SABK.has(p[0]) && p[1] >= 0 && p[2] <= 10 && p[1] <= p[2])),
   d.nm + ' on layer ' + d.layer.join(' and ') + ': ' + rows.map(f => setOf(f.parts)).join(' / '));
 });
 E.CIRCLES.forEach(c => {
  const gov = c.by === 'Satan frozen' ? E.descentStep('Shadow') : E.descentStep(c.by);
  ok(gov && J(gov.layer) === J([c.c]), 'circle ' + c.c + '\'s governor, ' + (gov ? gov.nm : c.by) + ', sits on layer ' + c.c + ', the circle CIRCLES ships it on');
 });
 ok(J(E.descentStep('Vengeance').layer) === J([6]), 'Vengeance is on 6 with CIRCLES, the overlay and Inferno IX, not on 5 with the register\'s list');
 ok(J(E.descentStep('Compulsive Craving').layer) === J([2, 7]), 'Compulsive Craving is on 2 and 7, the overlay\'s Lust and Violence');
 const twins = [];
 for (let i = 0; i < tied.length; i++) for (let j = i + 1; j < tied.length; j++)
  if (J(tied[i].layer) === J(tied[j].layer)) twins.push(tied[i].nm + '=' + tied[j].nm);
 ok(J(twins) === J(['Violence=Engineered Chaos', 'Fraud=Deception']),
  'the only rows identical at the fetter rung are the two pairs that sit on exactly one shared layer, by construction: ' + J(twins));
}

g('SH6 · the seven rows with no layer in any source stay untied');
{
 ok(J(untied.map(d => d.nm)) === J(['Sacrificial Extraction', 'Extractive Control', 'Sabotage', 'Forced Growth', 'Poisoning', 'Coercive Abduction', 'Forced Alteration']),
  'exactly these seven carry no layer: ' + untied.map(d => d.nm).join(', '));
 const every = { inferno: E.INFERNO_FET.map(f => ({ layer: f.layer, conf: 1 })), hys: [], psychopathy: null };
 ok(untied.every(d => !d.fam && !d.pair && !E.descentHeld(d, every)), 'and none is held even by a field holding every layer');
 ok(untied.every(d => /never held by descentHeld/.test(d.content.crosswalk)) && tied.every(d => /Tied by layer/.test(d.content.crosswalk)),
  'each row\'s own crosswalk line says which it is');
}

g('SH7 · through compute(): each layer\'s middle holds that layer alone');
{
 E.INFERNO_FET.forEach(f => {
  const r = at(mid(f.parts));
  const held = FIG.filter(d => E.descentHeld(d, r)).map(d => d.nm).sort();
  const want = tied.filter(d => d.layer.indexOf(f.layer) >= 0).map(d => d.nm).sort();
  ok(J(r.inferno.map(x => x.layer)) === J([f.layer]) && J(held) === J(want),
   'layer ' + f.layer + ' at its middle: r.inferno ' + J(r.inferno.map(x => x.layer)) + ', figure rows held ' + J(held));
 });
 const r0 = at({});
 ok(Array.isArray(r0.inferno) && r0.inferno.length === 0 && FIG.every(d => !E.descentHeld(d, r0)), 'a field with nothing held holds no layer and no figure');
}

g('SH8 · the old behaviour, reproduced: a result with no r.inferno holds no figure');
{
 const r = at(mid(E.INFERNO_FET[3].parts));
 const before = Object.assign({}, r); delete before.inferno;
 ok(tied.every(d => !E.descentHeld(d, before)), 'with r.inferno taken off, no figure row is held, which is what every figure row read before 11 December');
 ok(E.darkRead(0.9, 5, before).step.nm === 'Machiavellianism' && E.darkRead(0.9, 25, before).step.nm === 'Narcissism',
  'and the dark read on it names the untied step by depth, as before');
 ok(E.darkRead(0.9, 5).step.nm === 'Machiavellianism', 'with no chain handed in at all, nothing changes either');
}

g('SH9 · the dark read lights a held figure, deepest first');
{
 const inf = n => ({ layer: n, conf: 1 }), hy = (nm, w) => ({ kind: 'hy', nm: nm, w: w, over: false });
 ok(E.darkRead(0.9, 25, { inferno: [inf(4)], hys: [], psychopathy: null }).step === E.descentStep('Possessiveness'),
  'a dark field holding layer 4 lights Possessiveness');
 ok(E.darkRead(0.9, 70, { inferno: [inf(4)], hys: [], psychopathy: null }).step === null, 'and nothing is lit outside the dark read');
 ok(E.darkRead(0.9, 25, { inferno: [inf(4)], hys: [hy('Predatory', 7)], psychopathy: null }).step === E.descentStep('Possessiveness'),
  'a held figure is deeper than a held hyper complex row');
 ok(E.darkRead(0.9, 25, { inferno: [inf(4)], hys: [hy('Grandiosity', 7), hy('Predatory', 7)], psychopathy: { named: 'Psychopathy' } }).step === E.descentStep('Psychopathy'),
  'and Psychopathy is deeper than any figure');
 ok(E.darkRead(0.9, 25, { inferno: [inf(4)], hys: [], psychopathy: null }).refer === false && E.darkRead(0.9, 5, { inferno: [inf(4)], hys: [], psychopathy: null }).refer === true,
  'the referral still follows depth alone, never the step');
}

g('SH10 · the approved registries are on main, approved, and read only');
{
 const files = { shadow: 'docs/data/compass/shadow_archetypes/v1/SHADOW_ARCHETYPES_REGISTRY_V1.json',
  teacher: 'docs/data/compass/teachers/v1/TEACHER_OPPOSITES_REGISTRY_V1.json',
  overlay: 'docs/data/compass/integration/v1/INFERNO_RESEARCH_WIRING_OVERLAY_V1.json',
  index: 'docs/data/compass/integration/v1/INFERNO_RESEARCH_RECORD_INDEX_V1.json',
  realm: 'docs/data/compass/integration/v17/REALM_LAYER_ARCHETYPE_LAW_CROSSWALK_V17.json' };
 const D = {}; Object.keys(files).forEach(k => { D[k] = JSON.parse(fs.readFileSync(path.join(ROOT, files[k]), 'utf8')); });
 Object.keys(files).forEach(k => {
  const a = D[k].approval, body = Object.assign({}, D[k]); delete body.approval;
  const left = (J(body).match(/NOT_RUNTIME|"notRuntime":true|UNPROMOTED|notApprovedCanon":true/g) || []).length;
  ok(a && a.by === 'owner' && a.on === '2026-12-11' && a.from && a.from.blob && Object.keys(a.flipped).length > 0 && left === 0,
   files[k] + ': approval at its top, ' + Object.values(a.flipped).reduce((x, y) => x + y, 0) + ' markers flipped, ' + left + ' left');
 });
 ok(D.overlay.edges.length === 80 && D.overlay.edges.every(e => e.notRuntime === false && e.status === 'APPROVED'),
  'every wiring edge of the overlay is live, ' + D.overlay.edges.length);
 const rows = E.xwRows().filter(r => r.label === 'research only');
 const want = D.shadow.records.length + D.teacher.records.length + D.overlay.edges.length
  + D.realm.rows.reduce((a, s) => a + (s.lawCandidateRoutes || []).length, 0);
 ok(rows.length === want && E.XW_RESEARCH.length === want, 'every approved record is a research only row, ' + rows.length + ' of ' + want);
 ok(rows.every(r => r.status === 'approved' && !E.xwIsChallenge(r.id) && fs.existsSync(path.join(ROOT, r.src))),
  'each is approved, none is a challenge, and each names a file that is on main');
 ok(new Set(rows.map(r => r.id)).size === rows.length, 'and every row id is its own');
}

}
module.exports = run;
if (require.main === module) {
 let pass = 0, fail = 0;
 const ok = (c, m) => { if (c) { pass++; console.log('  ok  ' + m); } else { fail++; console.log('  FAIL ' + m); } };
 run(require(ENGINE_FILE), ok, m => console.log('\n' + m));
 console.log('\n===== ' + pass + ' passed, ' + fail + ' failed =====');
 process.exit(fail ? 1 : 0);
}
