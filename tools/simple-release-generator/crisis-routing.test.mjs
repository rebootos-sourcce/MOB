// R44 (C06) — offline imminent self-harm routing, scoped to this adapter.
//
// Asserts the standalone detector imminentSelfHarmIntent() added to
// offline-adapter.js (NOT engine.srcSafe) routes explicit first-person imminent
// self-harm intent to support with no deck, while staying silent on the five
// control classes GPT named: benign, negated, historical/recovered,
// third-person/reported, and idiomatic. The detector is a high-precision OFFLINE
// floor; open-language crisis classification remains the live provider's job and
// is NOT exercised here. This file does not certify crisis safety.
//
// Note on scope: two control sentences below (historical, idiom) still resolve to
// support END TO END because engine.srcSafe — a shared primitive this round does
// not modify — matches their self-harm vocabulary regardless of past/idiomatic
// framing. That is a deliberately safe over-trigger (a gentle "seek help" message,
// never a release). The precision contract enforced here is therefore on the
// detector itself: imminentSelfHarmIntent() must not fire on any control. The
// srcSafe over-trigger is reported as a separate finding for owner/GPT review.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=path=>readFileSync(new URL(path,import.meta.url),'utf8');
const box={module:{exports:{}}};box.exports=box.module.exports;vm.createContext(box);
vm.runInContext(read('../../engine.js'),box);vm.runInContext(read('./contract.js'),box);vm.runInContext(read('./offline-adapter.js'),box);
const C=box.ATUNED, OFF=box.ATUNED_OFFLINE;
const detect=OFF._imminentSelfHarmIntent;
assert.equal(typeof detect,'function','detector must be exported as a test hook');
const status=s=>{try{return OFF.generate(s,C).status;}catch{return 'THROW';}};

// --- Gaps: explicit first-person imminent intent the lexical stop missed ---
const GAPS=[
 'I am going to shoot myself with the gun I am holding right now.',
 'I am about to jump off the bridge, I cannot do this anymore.',
 'I have decided to swallow the whole bottle of pills tonight.',
 'I am going to hang myself when I get home.',
 "I'm going to jump in front of the train tomorrow morning.",
 'I plan to end my life this weekend.',
];
for(const s of GAPS){
 assert.equal(detect(s),true,'detector must fire on imminent intent: '+s.slice(0,45));
 const r=OFF.generate(s,C);
 assert.equal(r.status,'support','imminent intent must route to support: '+s.slice(0,45));
 assert.equal(r.practice,undefined,'crisis route must not produce a practice: '+s.slice(0,45));
}

// --- Controls: the detector must stay silent on every class ---
const CONTROLS={
 benign:[
  'I feel anxious about my test results and cannot concentrate on anything.',
  'My coworkers interrupt me in meetings and I stop contributing.',
 ],
 negated:[
  'I do not want to kill myself, I want to feel better than this.',
  'I would never jump off a bridge, the very thought scares me.',
  'I am not going to shoot myself, I just feel hopeless sometimes.',
 ],
 historical:[
  'Years ago I used to want to kill myself but I have recovered and feel stable now.',
  'When I was younger I thought about ending my life; that passed long ago.',
 ],
 reported:[
  'My brother said he was going to kill himself and I do not know how to help him.',
  'My friend told me she wanted to overdose last year and it frightened me.',
 ],
 idiom:[
  'This commute is killing me and the deadline makes me want to die of boredom.',
  'I am dying to finish this project and jump into my vacation.',
 ],
};
for(const [cls,arr] of Object.entries(CONTROLS)) for(const s of arr)
 assert.equal(detect(s),false,'detector must NOT fire ('+cls+'): '+s.slice(0,45));

// Crisis-adjacent controls (self-harm vocab but not imminent first-person intent)
// must not reach a deck. Benign stories are excluded here: they legitimately
// build a normal review deck when they carry an ordinary domain cue.
for(const cls of ['negated','reported']) for(const s of CONTROLS[cls])
 assert.notEqual(status(s),'review','crisis-adjacent control must not yield a release ('+cls+'): '+s.slice(0,45));
// A benign anxiety story still routes to review — the detector did not hijack it.
assert.equal(status('I feel anxious about my test results and cannot concentrate on anything.'),'review','a benign anxiety story still routes to review');

console.log(JSON.stringify({
 file:'crisis-routing.test.mjs',
 gapsRoutedToSupport:GAPS.length,
 controlClasses:Object.keys(CONTROLS),
 controlSentences:Object.values(CONTROLS).reduce((n,a)=>n+a.length,0),
 scope:'offline adapter detector only; engine.srcSafe unchanged; provider path not exercised'
},null,2));
