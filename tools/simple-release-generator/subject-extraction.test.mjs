// R54 — subject-extraction correctness. Two defects found by independent review
// over frozen head 33b73ec, both in offline-adapter.js subject capture:
//
//  P0  A plausible multi-line story ("I am anxious because my boss\nkeeps
//      changing the deadline") put a newline inside the captured subject; the
//      newline survived .trim() into the generated statements and contract.js
//      validate() (/[\r\n]/ guard) threw "Invalid statement in section 1".
//      Ordinary two-line textarea paste crashed generation.
//
//  P1  The generic because/since/about/when/of/for fallback scanned the WHOLE
//      story and took the FIRST clause, with no requirement it sit in the same
//      sentence as the feeling cue that selected the domain. So
//      "My coworker brought cake because it was her birthday. Lately I feel
//      worthless at my job." built the entire practice around "it was her
//      birthday" — a phrase the person never presented as their problem
//      (rule-7 failure: a real substring treated as license to put it onscreen).
//
// Fix: scope the generic fallback to the cue's own sentence (cueScope) and
// collapse whitespace in the captured subject. These assertions bite against
// the pre-fix engine (P0 threw; P1 embedded the wrong subject).
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const box={module:{exports:{}}};box.exports=box.module.exports;vm.createContext(box);
vm.runInContext(read('../../engine.js'),box);
vm.runInContext(read('./contract.js'),box);
vm.runInContext(read('./offline-adapter.js'),box);
const gen=s=>box.ATUNED_OFFLINE.generate(s,box.ATUNED);
const practiceText=p=>p.sections.map(s=>s.statements.join(' ')).join(' ').toLowerCase();

const passed=[];const check=(label,ok)=>{assert.ok(ok,label);passed.push(label)};

// ---- P0: multi-line story must generate, not throw ----
const multiline="I am anxious because my boss\nkeeps changing the deadline";
let p0;
assert.doesNotThrow(()=>{p0=gen(multiline).practice;},'multi-line story must not throw Invalid statement');
check('multi-line story generates a complete practice',
  !!p0&&p0.sections.length===4&&p0.sections.every(s=>s.statements.length===50));
check('no generated statement contains a raw line break',
  p0.sections.every(s=>s.statements.every(line=>!/[\r\n]/.test(line))));
// The captured subject carried the second line's words, whitespace-collapsed.
check('multi-line subject is collapsed to one line, not truncated at the break',
  practiceText(p0).includes('keeps changing the deadline'));

// ---- P1a: subject must not come from an unrelated earlier sentence ----
const cake="My coworker brought cake because it was her birthday. Lately I feel worthless at my job.";
const p1a=gen(cake).practice;
check('practice is not anchored to the unrelated earlier clause (birthday)',
  !practiceText(p1a).includes('birthday'));
check('practice does not drag in the unrelated earlier subject (cake)',
  !practiceText(p1a).includes('cake'));

// ---- P1b: first because/for clause in another sentence is not the subject ----
const moved="We moved for my husband's job last year. Now I feel afraid about the future.";
const p1b=gen(moved).practice;
check('practice is not built around the earlier relocation clause (husband)',
  !practiceText(p1b).includes('husband'));

// Guard: the fix must not have broken ordinary single-sentence subject capture.
const single=gen("I keep worrying because I might lose my job").practice;
check('single-sentence subject capture still works (job)',
  practiceText(single).includes('lose my job')||practiceText(single).includes('my job'));

console.log(JSON.stringify({passed:passed.length,tests:passed,mode:'native-node-synthetic-only',providerCalls:0},null,2));
