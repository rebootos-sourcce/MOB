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
console.log(`CQAI-007 ${n}/${n} checks passed, 0 failed`);
