'use strict';
// Exact-head candidate gate. Run from MOB root:
// node v2-source-orchestration/r019-receipt-parity.cjs
// Uses the generated engine read-only; this file is outside the product manifest.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {preflight}=require('./preflight.cjs');
const {readReceipt}=require('./r018-durable-consent.cjs');
const m={exports:{}};
new Function('module','exports',fs.readFileSync(process.env.ENGINE||'engine.js','utf8')
 +'\nObject.assign(module.exports,{traceStorySupportReadEdges,srcSafe,AVATAR_GRAPH});')(m,m.exports);
const E=m.exports,t='2026-12-14T12:00:00.000Z',address=46;
const fresh=()=>{
 const p=E.blankProfile('V2 synthetic test person');p.id='v2-fixture';
 p.story.entries=[{t,text:'I feel ashamed and my chest is tight when I speak up at work.',imprints:3,bands:{}}];
 return p;
};
const validated=p=>{
 const v=E.validateProfile(JSON.parse(JSON.stringify(p)));
 assert.equal(v.ok,true,JSON.stringify(v.errs||[]));return v.profile;
};
const storedYes=()=>{
 const p=fresh(),r=E.traceEditAdd(p,{type:'story',id:t},'supports',
  {type:'pattern',id:String(address)},'user_confirmed',t);
 assert.equal(r.ok,true);p.trace=r.trace;return p;
};
let passed=0;
function check(name,p,expected,change){
 const q=validated(p),req={profileId:q.id,activeProfileId:q.id,authorized:true,
  userSelected:true,storySaved:true,answersSaved:true,storyId:t,
  text:q.story.entries[0].text,patternId:address,objective:'release'};
 const bytes=JSON.stringify([q]);let reads=0;
 const out=readReceipt(req,()=>{reads++;return change&&reads===2?bytes+' ':bytes},E,preflight);
 assert.equal(out.ok? 'ok':out.reason,expected,name+': '+JSON.stringify(out));
 assert.equal(out.writeAuthority,out.ok?'NONE':undefined);
 passed++;
}
const ob=fresh();ob.story.entries[0].ob={yes:[address],no:[]};
check('onboarding exact yes',ob,'ok');
check('stored exact trace yes',storedYes(),'ok');
const rejected=storedYes();rejected.story.entries[0].ob={yes:[],no:[address]};
check('explicit no overrides trace',rejected,'pattern_rejected');
check('store changes between reads',ob,'store_changed',true);
check('no confirmation',fresh(),'exact_pattern_confirmation_required');
console.log(passed+' passed, 0 failed');
