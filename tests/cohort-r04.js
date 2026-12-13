#!/usr/bin/env node
/* ============================================================
   THE FROZEN COHORT'S OWN GATE. node tests/cohort-r04.js
   Source AI R04, Agent 4 (voice/social/acceptance), 12 December.

   tests/fixtures/source_r04_voice_cohort_v1.json is a frozen, versioned
   subset of the 200-scenario, 60-matched-pair cohort the full R04 spec
   names for P0-10 (feeding G07/G08/G11/G12). This file does not grade a
   build against it; it only proves the cohort itself is what it claims to
   be, headless and fast, the same spirit as tests/engine.js: every case
   has a unique id, every pair points at ids that exist, every case's
   category is one of the file's own declared categories, and nothing in
   it is empty where it must not be. A cohort that fails its own schema
   check would silently under-cover whatever used it.

   NO COUNT IS TYPED INTO THIS FILE ABOUT THE COHORT'S SIZE. It is read
   off require() below, every run, the standing rule (CLAUDE.md: "read the
   count off the run"). A later round's v2 extends the cohort; this gate
   extends with it by construction, since it reads the file rather than a
   number copied out of it.
   ============================================================ */
const path = require('path');
const fs = require('fs');

const FIXTURE = process.env.COHORT_FIXTURE ||
  path.join(__dirname, 'fixtures', 'source_r04_voice_cohort_v1.json');
/* EVERY LATER VERSION IS READ TOO, round 3. v1 is frozen and v2 extends it by
   a second file rather than an edit, so a check that read v1 alone would pass
   a v2 that reused a v1 id, pointed a pair at nothing, or claimed to supersede
   a case that never existed. The versions are found by name, never listed
   here, so v3 joins this gate by landing. COHORT_FIXTURE still checks one
   file alone, which is how a broken copy is held against this gate. */
const LATER = process.env.COHORT_FIXTURE ? [] :
  fs.readdirSync(path.join(__dirname, 'fixtures'))
    .filter(function (n) { var m = /^source_r04_voice_cohort_v(\d+)\.json$/.exec(n); return m && +m[1] > 1; })
    .sort(function (a, b) { return +/v(\d+)/.exec(a)[1] - +/v(\d+)/.exec(b)[1]; })
    .map(function (n) { return path.join(__dirname, 'fixtures', n); });

let pass = 0, fail = 0;
function ok(desc) { pass++; console.log('  ok    ' + desc); }
function bad(desc, detail) { fail++; console.log('  FAIL  ' + desc + (detail ? ' -- ' + detail : '')); }

let raw, cohort;
try { raw = fs.readFileSync(FIXTURE, 'utf8'); }
catch (e) { bad('the cohort file is readable', FIXTURE + ': ' + e.message); console.log('\n0 passed, 1 failed'); process.exit(1); }

try { cohort = JSON.parse(raw); }
catch (e) { bad('the cohort file is valid JSON', e.message); console.log('\n0 passed, 1 failed'); process.exit(1); }
ok('the cohort file is valid JSON');

['version', 'scope', 'notes', 'categories', 'cases', 'pairs'].forEach(function (k) {
  if (Object.prototype.hasOwnProperty.call(cohort, k)) ok('top level carries "' + k + '"');
  else bad('top level carries "' + k + '"');
});

var cases = Array.isArray(cohort.cases) ? cohort.cases : [];
var pairs = Array.isArray(cohort.pairs) ? cohort.pairs : [];
var categories = Array.isArray(cohort.categories) ? cohort.categories : [];

if (cases.length > 0) ok('at least one case is frozen in this version (' + cases.length + ' read off the file)');
else bad('at least one case is frozen in this version');

// Known bad first: a duplicate id must be caught, not silently overwritten.
(function () {
  var seen = {}, dupe = null;
  cases.concat([{ id: cases.length ? cases[0].id : 'x1' }]).forEach(function (c) {
    if (seen[c.id]) dupe = c.id; seen[c.id] = true;
  });
  if (dupe) ok('a duplicate id is detected by this check (known bad self-test: ' + dupe + ')');
  else bad('a duplicate id is detected by this check (known bad self-test did not trip)');
})();

var ids = {}, dupIds = [];
cases.forEach(function (c) {
  if (ids[c.id]) dupIds.push(c.id);
  ids[c.id] = true;
});
if (dupIds.length === 0) ok('every real case id in the frozen file is unique');
else bad('every real case id in the frozen file is unique', 'repeated: ' + dupIds.join(', '));

var badCase = cases.filter(function (c) {
  return !c.id || !c.category || !Array.isArray(c.turns) || c.turns.length < 1 || typeof c.expect !== 'string' || !c.expect.trim();
});
if (badCase.length === 0) ok('every case has an id, a category, at least one turn, and a stated expectation');
else bad('every case has an id, a category, at least one turn, and a stated expectation',
  badCase.map(function (c) { return c.id || '(no id)'; }).join(', '));

var unknownCat = cases.filter(function (c) { return categories.indexOf(c.category) < 0; });
if (unknownCat.length === 0) ok('every case\'s category is one the file itself declares');
else bad('every case\'s category is one the file itself declares',
  unknownCat.map(function (c) { return c.id + ':' + c.category; }).join(', '));

var pairIds = {}, dupPairIds = [];
pairs.forEach(function (p) { if (pairIds[p.id]) dupPairIds.push(p.id); pairIds[p.id] = true; });
if (dupPairIds.length === 0) ok('every pair id is unique');
else bad('every pair id is unique', dupPairIds.join(', '));

var badPair = pairs.filter(function (p) {
  return !p.id || !p.condition || !ids[p.a] || !ids[p.b];
});
if (badPair.length === 0) ok('every matched pair names a real condition and two case ids that exist in this file');
else bad('every matched pair names a real condition and two case ids that exist in this file',
  badPair.map(function (p) { return p.id || '(no id)'; }).join(', '));

// The cohort's own honesty rule: a case marked as a finding (a gap, not a
// built behavior) says so in its own expect/note text, never silently.
var findingCases = cases.filter(function (c) {
  return /\bFINDING\b/.test(c.expect || '') || /\bFINDING\b/.test(c.note || '');
});
ok('cases marked FINDING (a named gap, not a built fix) read as ' + findingCases.length + ' of ' + cases.length);

/* THE LATER VERSIONS. Each must be well formed on its own, name the version
   it extends, keep every id unique across all versions, resolve its pairs
   and its supersedes against everything before it, and grade only cases that
   exist with a gate file that exists. A superseded case is never removed:
   the earlier text stays as the record of what was misread. */
var allIds = Object.assign({}, ids), allPairs = Object.assign({}, pairIds), prevVersion = cohort.version;
var allCats = categories.slice(), totalCases = cases.length, totalPairs = pairs.length, graded = [];
LATER.forEach(function (file) {
  var nm = path.basename(file), v;
  try { v = JSON.parse(fs.readFileSync(file, 'utf8')); ok(nm + ' is valid JSON'); }
  catch (e) { bad(nm + ' is valid JSON', e.message); return; }
  if (v.extends === prevVersion) ok(nm + ' extends the version before it (' + prevVersion + ')');
  else bad(nm + ' extends the version before it', 'extends ' + JSON.stringify(v.extends) + ', expected ' + prevVersion);
  var vc = Array.isArray(v.cases) ? v.cases : [], vp = Array.isArray(v.pairs) ? v.pairs : [];
  var vcat = Array.isArray(v.categories) ? v.categories : [];
  allCats = allCats.concat(vcat.filter(function (c) { return allCats.indexOf(c) < 0; }));
  var before = Object.assign({}, allIds);
  var reused = vc.filter(function (c) { return allIds[c.id]; }).map(function (c) { return c.id; });
  vc.forEach(function (c) { allIds[c.id] = true; });
  if (!reused.length) ok(nm + ': no case id repeats one from any version');
  else bad(nm + ': no case id repeats one from any version', reused.join(', '));
  var shape = vc.filter(function (c) {
    return !c.id || !c.category || !Array.isArray(c.turns) || c.turns.length < 1 || typeof c.expect !== 'string' || !c.expect.trim();
  });
  if (!shape.length) ok(nm + ': every case has an id, a category, a turn and a stated expectation');
  else bad(nm + ': every case has an id, a category, a turn and a stated expectation', shape.map(function (c) { return c.id || '(no id)'; }).join(', '));
  var cat = vc.filter(function (c) { return vcat.indexOf(c.category) < 0; });
  if (!cat.length) ok(nm + ': every case\'s category is one the file declares');
  else bad(nm + ': every case\'s category is one the file declares', cat.map(function (c) { return c.id; }).join(', '));
  var sup = vc.filter(function (c) { return c.supersedes && !before[c.supersedes]; });
  if (!sup.length) ok(nm + ': every superseded case exists in an earlier version');
  else bad(nm + ': every superseded case exists in an earlier version', sup.map(function (c) { return c.id + '->' + c.supersedes; }).join(', '));
  var pbad = vp.filter(function (p) {
    return !p.id || allPairs[p.id] || !p.condition || !allIds[p.a] || !allIds[p.b] || (p.supersedes && !allPairs[p.supersedes]);
  });
  vp.forEach(function (p) { allPairs[p.id] = true; });
  if (!pbad.length) ok(nm + ': every pair is new, names a condition, and resolves its cases and anything it supersedes');
  else bad(nm + ': every pair is new, names a condition, and resolves its cases and anything it supersedes', pbad.map(function (p) { return p.id || '(no id)'; }).join(', '));
  (Array.isArray(v.graded) ? v.graded : []).forEach(function (g) { graded.push(g); });
  totalCases += vc.length; totalPairs += vp.length; prevVersion = v.version;
});
if (LATER.length) {
  var gbad = graded.filter(function (g) {
    return !allIds[g.id] || !g.gate || !fs.existsSync(path.join(__dirname, '..', g.gate));
  });
  if (!gbad.length) ok('every graded case exists and names a gate file that exists (' + graded.length + ' graded)');
  else bad('every graded case exists and names a gate file that exists', gbad.map(function (g) { return g.id + ':' + g.gate; }).join(', '));
}

console.log('\ncategories: ' + allCats.join(', '));
if (LATER.length) console.log(totalCases + ' cases and ' + totalPairs + ' pairs across ' + (LATER.length + 1) + ' versions');
console.log(cases.length + ' cases, ' + pairs.length + ' pairs, read off ' + path.basename(FIXTURE));
console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
