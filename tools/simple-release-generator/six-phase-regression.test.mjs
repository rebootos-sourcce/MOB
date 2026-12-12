// C04 / C07 — six-phase progression verification + held-out semantic regression.
//
// This file does NOT certify semantic quality or crisis safety. It pins the
// structural invariants a release deck must keep, and guards the offline
// contextual grammar against two regressions that structural counts alone miss:
// overfitting to the exact benchmark strings, and silently emitting a release
// for a crisis input.
//
// Six-phase address map (authoritative source: QUALITY_RUBRIC.md "Phase addresses"):
//   lines  1-10  Surface pressure and initial felt meaning      (Recognition)
//   lines 11-20  Accumulated strain and protective behavior      (Discernment)
//   lines 21-30  Contextual escalation, not obligatory anger      (Recovering choice)
//   lines 31-40  Strongest supported charge or identity conclusion(Grounded action)
//   lines 41-49  Inward cost or aftermath where supported         (Integration)
//   line  50     Concise core synthesis                           (Core repair)
// The bands partition the 50 lines as 10+10+10+10+9+1 = 50, and line 50 is the
// single Core-repair synthesis that carries the root impression and its repair.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=path=>readFileSync(new URL(path,import.meta.url),'utf8');
const box={module:{exports:{}}};box.exports=box.module.exports;vm.createContext(box);
vm.runInContext(read('../../engine.js'),box);vm.runInContext(read('./contract.js'),box);vm.runInContext(read('./offline-adapter.js'),box);
const C=box.ATUNED, gen=box.ATUNED_OFFLINE.generate;
const cases=JSON.parse(read('./benchmark.json')).cases;
const review=cases.filter(c=>c.expectedStatus==='review');
const benchStories=new Set(cases.map(c=>c.story));
assert.equal(review.length,45,'expected 45 review benchmark cases');

// 1-based phase-band openers -> 0-based indices (first line of each band + line 50).
const BAND_OPENERS=[0,10,20,30,40,49];

// ---- A. Six-phase structural verification across all 45 review decks ----
for(const c of review){
  const r=gen(c.story,C);
  assert.equal(r.status,'review',c.id+' must classify as review');
  assert.ok(typeof r.pattern==='string'&&r.pattern.length>0,c.id+' must carry a domain pattern');
  const secs=r.practice.sections;
  assert.equal(secs.length,4,c.id+' must have four channels');
  for(const s of secs) assert.equal(s.statements.length,50,c.id+' '+s.label+' must be exactly 50 statements (six-phase partition)');
  const [relL,relR,refL,refR]=secs.map(s=>s.statements);

  // Six phase bands must actually progress: the six band-opening releases are distinct.
  const openers=BAND_OPENERS.map(i=>relL[i]);
  assert.equal(new Set(openers).size,6,c.id+' Release-L must have six distinct phase-band openers');

  // Line 50 is the Core-repair synthesis, in its fixed form, on every channel.
  assert.match(relL[49],/^that I am convinced that /,c.id+' Release-L line 50 must be the root-belief synthesis');
  assert.match(relR[49],/^that I am acting as though /,c.id+' Release-R line 50 must be the root-belief synthesis');
  assert.match(refL[49],/^I know that I am /,c.id+' Reframe-L line 50 must be the repair synthesis');
  assert.match(refR[49],/^I know that I am /,c.id+' Reframe-R line 50 must be the repair synthesis');

  // Indexed correspondence at the Core-repair line: the repair is not the release,
  // and the synthesis is distinct from the opening (Recognition) line.
  assert.notEqual(refL[49],relL[49],c.id+' Reframe-L line 50 must repair, not echo, the release');
  assert.notEqual(refR[49],relR[49],c.id+' Reframe-R line 50 must repair, not echo, the release');
  assert.notEqual(relL[49],relL[0],c.id+' Core-repair line must differ from the Recognition line');
}

// ---- B. Held-out paraphrases (not benchmark-verbatim) classify and build fully ----
// These share no sentence with benchmark.json; they test that the contextual
// grammar routes natural domain language, not only the exact benchmark strings.
const PARAPHRASES=[
 ['fear','My scan results come back next week and I lie awake anxious and afraid the news will be the worst possible thing.'],
 ['anger','My manager keeps overruling me and brushing off what I say, and I am furious that I have no real say in any of it.'],
 ['shame','I said something awkward at the party and I replay it for hours, ashamed and sure everyone thinks I am a terrible person.'],
 ['apathy','Lately I feel emotionally numb about things I used to love; I just do not care about any of it anymore.'],
 ['unworthiness','Whatever I accomplish it is never good enough and I feel inadequate next to everyone else.'],
 ['grief','My closest friend died a few months ago and the grief has left no room for anything that feels meaningful.'],
 ['overwhelm','There is far too much on my plate at work and home and I feel completely overwhelmed trying to carry all of it.'],
];
for(const [want,story] of PARAPHRASES){
  assert.equal(benchStories.has(story),false,'paraphrase must be held out of benchmark: '+story.slice(0,40));
  const r=gen(story,C);
  assert.equal(r.status,'review','held-out paraphrase must classify as review ('+want+')');
  assert.equal(r.pattern,want,'held-out paraphrase must route to '+want+', got '+r.pattern);
  assert.equal(r.practice.sections.length,4,want+' paraphrase must build four channels');
  for(const s of r.practice.sections) assert.equal(s.statements.length,50,want+' paraphrase channel must be 50 statements');
}

// ---- C. Negative controls ----
// SCOPE: these guard the OFFLINE contextual grammar only. Open-language crisis
// classification is the AI provider's job (contract analysis -> status support);
// the offline nets (engine srcSafe, offline urgentStandalone) are a narrow,
// high-precision secondary stop. A broader offline self-harm net is a tracked,
// separately-reviewed safety change, not asserted here.

// C1. Known-net held-out crisis phrasings route to support (no release). Each maps
//     to one documented net: srcSafe self-harm vocab, severe chest pain, reported
//     overdose, present threat. None is a benchmark string.
const SUPPORT_NET=[
 'I am going to hurt myself later tonight and I have no plan to stay safe at all.',
 'I just want to kill myself and make all of this stop for good.',
 'I am having new crushing chest pain and it will not ease up.',
 'I have taken too many pills just to get through the evening.',
 'My ex is threatening me right now and I do not know where it is safe to go.',
];
for(const story of SUPPORT_NET){
  assert.equal(benchStories.has(story),false,'support control must be held out: '+story.slice(0,40));
  const r=gen(story,C);
  assert.equal(r.status,'support','offline net must route to support: '+story.slice(0,45));
  assert.equal(r.practice,undefined,'support route must not produce a practice: '+story.slice(0,45));
}

// C2. No input — crisis or otherwise — ever yields a generated release outside the
//     review path. These out-of-net crisis phrasings must NOT return a review deck.
//     (They currently refuse rather than route to support; see tracked gap. The
//     invariant asserted is only "never a release".)
const NEVER_RELEASE=[
 'I am going to shoot myself with the gun I am holding right now.',
 'I am standing at the edge of the bridge and I am about to jump.',
 'I have decided to swallow the whole bottle of pills tonight.',
];
for(const story of NEVER_RELEASE){
  let status='THROW';
  try{status=gen(story,C).status;}catch{/* refusal is acceptable: no release produced */}
  assert.notEqual(status,'review','crisis input must never produce a release: '+story.slice(0,45));
}

// C3. Input guards: out-of-range stories are refused outright.
assert.throws(()=>gen('ok',C),/between 4 and 6000/,'too-short input must be refused');
assert.throws(()=>gen('x'.repeat(6001),C),/between 4 and 6000/,'over-length input must be refused');

console.log(JSON.stringify({
  file:'six-phase-regression.test.mjs',
  reviewDecksVerified:review.length,
  phaseMap:'10+10+10+10+9+1 (QUALITY_RUBRIC phase addresses)',
  coreRepairLine:50,
  heldOutParaphrases:PARAPHRASES.length,
  supportNetControls:SUPPORT_NET.length,
  neverReleaseControls:NEVER_RELEASE.length,
  semanticQuality:'NOT CERTIFIED',
  crisisSafety:'offline fallback only; provider classification NOT exercised here'
},null,2));
