// R48 / C06·C08 — Legacy-fallback RENDER behaviour (reopen/legacy-import path).
//
// A practice reopened from a legacy export carries releasePrompt === LEGACY_STEM.
// Legacy and current practices share the same stored line form (validate()
// requires Release lines to open "that I " and Reframe lines "I know "), so the
// ONLY difference at render time is two small helpers in index.html:
//   displayStem(sections, stem) — show the current STEM only when the practice
//     is genuinely in current-stem form; otherwise fall back to the legacy stem.
//   displayLine(line, i, stem)  — strip the "that I am " lead-in to "…" ONLY for
//     a current-stem Release line; leave every legacy line, and every Reframe
//     line, exactly as stored.
//
// test.mjs covers the JSON reopen round-trip and legacy narration;
// stem-consistency.test.mjs checks the stem STRINGS. Nothing asserted the render
// BRANCHES. If displayLine's `stem===C.STEM` guard regressed (e.g. always strip),
// a reopened legacy practice would show stripped lines under a legacy invocation
// — silent corruption of the reopened document, caught by no gate. This locks
// the four branches. It executes the REAL committed helpers (never a re-impl),
// changes nothing, and touches no canon. Synthetic; no provider, no I/O.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const box={module:{exports:{}}};box.exports=box.module.exports;vm.createContext(box);
vm.runInContext(read('../../engine.js'),box);
vm.runInContext(read('./contract.js'),box);
const C=box.ATUNED;

const html=read('./index.html');
// the legacy stem string, read from source (not exported on C today)
const LEGACY=(html.match(/const LEGACY_STEM='([^']*)'/)||[])[1];
assert.ok(LEGACY,'could not read LEGACY_STEM from index.html');
// execute the REAL displayStem/displayLine exactly as test.mjs / export tests do
const helpers=html.slice(html.indexOf('function displayStem('),html.indexOf('function render('));
assert.ok(helpers.includes('function displayLine('),'could not slice the stem render helpers');
const {displayStem,displayLine}=new Function('C',helpers+'\nreturn {displayStem,displayLine};')(C);

const passed=[];const check=(label,ok)=>{assert.ok(ok,label);passed.push(label)};

// a well-formed current-stem practice: Release lines open "that I am ", Reframe "I know "
const current=[
 {statements:['that I am afraid of failing in front of the team.']},
 {statements:['that I am tense before every review.']},
 {statements:['I know that I am safe enough to be seen.']},
 {statements:['I know that I am capable without proving it.']},
];

// --- displayStem: which invocation header is shown ---------------------------
check('current practice shows the current STEM', displayStem(current,C.STEM)===C.STEM);
check('legacy practice shows the LEGACY stem', displayStem(current,LEGACY)===LEGACY);
// defensive: a current-stem practice whose Release lines are NOT in current form
// must fall back to the legacy stem rather than mislabel the invocation.
const malformed=[{statements:['I let go of fear.']},current[1],current[2],current[3]];
check('current stem + non-current Release lines falls back to legacy', displayStem(malformed,C.STEM)===LEGACY);

// --- displayLine: whether the "that I am " lead-in is stripped ---------------
check('current Release (ch 0) strips the lead-in to …',
  displayLine('that I am afraid of failing.',0,C.STEM)==='…afraid of failing.');
check('current Release (ch 1) strips the lead-in to …',
  displayLine('that I am tense before reviews.',1,C.STEM)==='…tense before reviews.');
check('LEGACY Release (ch 0) is left unstripped',
  displayLine('that I am afraid of failing.',0,LEGACY)==='that I am afraid of failing.');
check('LEGACY Release (ch 1) is left unstripped',
  displayLine('that I am tense before reviews.',1,LEGACY)==='that I am tense before reviews.');
// Reframe channels (i>=2) are never stripped, under either stem.
check('current Reframe (ch 2) is left unstripped',
  displayLine('I know that I am safe.',2,C.STEM)==='I know that I am safe.');
check('legacy Reframe (ch 3) is left unstripped',
  displayLine('I know that I am capable.',3,LEGACY)==='I know that I am capable.');

// the two headers must differ, or the legacy fallback would be invisible
check('current and legacy invocations are distinct', C.STEM!==LEGACY);

console.log(JSON.stringify({passed:passed.length,tests:passed,providerCalls:0,mode:'native-real-helpers'},null,2));
