'use strict';
const assert=require('node:assert/strict');
const E=require('../engine.js');
const base={text:'I was scared at work today. My boss yelled at me in the meeting.',
 ledger:E.evLedger('I was scared at work today. My boss yelled at me in the meeting.',[],{})};
const violations=[
 ['You are broken.',12],['You should forgive him.',13],['You will be fine.',14],
 ['I remember feeling that way too.',11],['You need to let it go.',5],
 ['You said “furious”.',3],['Your Rebel is showing.',17],
 ['It lands at the base of your spine.',7],['Where do you feel it right now?',16]
];
let n=0;
for(const [line,rule] of violations){
 const ctx={...base,kind:'model',...(rule===16?{last:'No.'}:{})};
 const result=E.srcVetLine(line,ctx);
 assert(result.fails.some(f=>f.n===rule),`${rule}: ${line}`);
 assert.equal(E.srcModelRepair(line,ctx).line,'');n++;
}
const long='The difference between a definition and what you observed matters in this conversation.';
assert.equal(E.srcVetLine('The record does not show why that happened.',{...base,kind:'model'}).ok,true);n++;
assert.equal(E.srcVetLine('The record does not show why that happened because he hates you.',{...base,kind:'model'}).ok,false);n++;
assert.equal(E.srcVetLine(long,{...base,kind:'model'}).ok,true);n++;
const grade='A conceptual interpretation is different from a reported observation.';
assert.equal(E.srcVetLine(grade,{...base,kind:'model'}).ok,true);n++;
assert.equal(E.srcVetLine(grade,{...base,kind:'talk'}).ok,false);n++;
const twice='I hear you.';
assert.equal(E.srcVetLine(twice,{...base,kind:'model',asked:[twice]}).ok,true);n++;
const repair=E.srcModelRepair('I hear you. What happened? Do you want to add more?',{...base});
assert.equal(repair.reason,'repair_pass');
assert.equal(repair.line,'I hear you. What happened?');n++;
assert.deepEqual(E.srcVetLine('You are broken.',{...base,kind:'model'}).reasons,['safety_hold']);n++;
/* THE GAP srcModelLand NOW CLOSES FOR V1. A v1 reply sends the model one
   turn and no prior turns, so a claim the whole story carries but that one
   turn does not is ungrounded relative to what the model saw. The broad
   whole-story door passes it (the word is somewhere in the text); the
   single-turn model door, read against only the turn the model saw, holds
   it. This is the same door the v2 path runs, now reached in v1. */
const whole='I was furious last week. My sister cancelled the meeting today.';
const seen='My sister cancelled the meeting today.';
assert.equal(E.srcVetLine('You said “furious”.',{text:whole,ledger:E.evLedger(whole,[],{}),kind:'talk'}).ok,true);n++;
assert.equal(E.srcVetLine('You said “furious”.',{kind:'model',text:seen,last:seen,
 evidenceTurns:[seen],ledger:E.evLedger(seen,[],{})}).ok,false);n++;
console.log(`CQAI-007 ${n}/${n} checks passed, 0 failed`);
