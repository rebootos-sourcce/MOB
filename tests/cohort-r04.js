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

console.log('\ncategories: ' + categories.join(', '));
console.log(cases.length + ' cases, ' + pairs.length + ' pairs, read off ' + path.basename(FIXTURE));
console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
