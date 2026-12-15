#!/usr/bin/env node
'use strict';
// R003 staged single-turn raw-read contract. No generated products edited.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),src=path.join(root,'atuned_src/engine/sourceai.js'),exp=path.join(root,'atuned_src/engine/export.js');
const source=fs.readFileSync(src,'utf8'),exportSource=fs.readFileSync(exp,'utf8'),engine=fs.readFileSync(path.join(root,'engine.js'),'utf8');

function makeCandidate(source,exportSource){
 const replace=(s,a,b)=>{if(s.split(a).length!==2)throw Error('candidate anchor drift');return s.replace(a,b);};
 let candidate=replace(source," var p=parseStory(t), nm=normMap(t), by={}, den={}, oth={};"," return srcHearFromRaw(t,parseStory(t),normMap(t),prior,active);\n}\n/* Internal raw projection; public callers do not supply a parse. */\nfunction srcHearFromRaw(t,p,nm,prior,active){\n var out={unread:true,seats:[],top:null,root:null,asks:false};\n var by={}, den={}, oth={};");
 candidate=replace(candidate," var t=String(text||''), nm=normMap(t), src=nm.s, p=parseStory(t);"," var t=String(text||''), nm=normMap(t), p=parseStory(t);\n return srcDimsFromRaw(t,nm,p);\n}\nfunction srcDimsFromRaw(t,nm,p){\n var src=nm.s;");
 const add="\n/* Turn-local raw analysis, not a durable verdict or writer. Whole-entry\n"+
 "   safety precedes subject scoping. The parse is produced here, never\n"+
 "   injected from a cache or an accepted/verdict-adjusted reading.\n"+
 "   Immutable snapshots must be discarded on text/subject/record change.\n"+
 "   No telemetry, persistence, cache or network. Existing callers unchanged. */\n"+
 "function srcTurnRead(text,prior,active,subjectStart){\n"+
 " var full=String(text||''), offset=subjectStart===undefined?0:subjectStart;\n"+
 " function freeze(o){if(o&&typeof o==='object'&&!Object.isFrozen(o)){Object.keys(o).forEach(function(k){freeze(o[k]);});Object.freeze(o);}return o;}\n"+
 " function result(state,scope,raw,heard,dims){return freeze({revision:'source-turn-read-1',state:state,scope:scope,raw:raw,heard:heard,dimensions:dims});}\n"+
 " function held(){return result('held','none',null,{unread:true,seats:[],top:null,root:null,asks:false,safe:true},null);}\n"+
 " if(srcSafe(full))return held();\n"+
 " if(!Number.isInteger(offset)||offset<0||offset>full.length)return result('invalid_scope','none',null,null,null);\n"+
 " var t=full.slice(offset), scope=offset?'subject':'full';\n"+
 " if(srcSafe(t))return held();\n"+
 " if(!t.trim())return result('empty',scope,null,srcHear(t),null);\n"+
 " /* srcPrior supplies finite counts; do not freeze caller-owned objects. */\n"+
 " var counts=Object.create(null);Object.keys(prior||{}).forEach(function(k){var n=prior[k];if(typeof n==='number'&&Number.isFinite(n)&&n>=0)counts[k]=n;});\n"+
 " var p=parseStory(t), nm=normMap(t);\n"+
 " return result('raw',scope,p,srcHearFromRaw(t,p,nm,counts,active),srcDimsFromRaw(t,nm,p));\n"+
 "}\n";
 candidate=replace(candidate,"\n/* ============================================================\n   THE ONE THING IT CAN SAY BACK",add+"\n/* ============================================================\n   THE ONE THING IT CAN SAY BACK");
 return {candidate,outExport:replace(exportSource,"srcDims:srcDims, srcNext:srcNext,","srcDims:srcDims, srcTurnRead:srcTurnRead, srcNext:srcNext,")};
}
function verify(engine,source,exportSource,eq,check){
 const {candidate,outExport}=makeCandidate(source,exportSource);
 check(engine.split(source).length===2,'exact source once');check(engine.split(exportSource).length===2,'exact exports once');
 function load(code){
  const m={exports:{}};
  new Function('module','exports',code+"\nvar __r003ParseCount=0; var __r003Original=parseStory; parseStory=function(){__r003ParseCount++;return __r003Original.apply(this,arguments);}; module.exports.__r003Count=function(){return __r003ParseCount;};")(m,m.exports);
  return m.exports;
 }
 const A=load(engine), B=load(engine.replace(source,candidate).replace(exportSource,outExport));
 const texts=['My boss shouted at me and I froze.','I was not angry at my mother.','My sister was angry and I felt calm.','I feel tightness in my chest.','I felt ashamed and afraid.','I am exhausted.','My father died and I miss him.','I wanted to say no and said yes.','I was worried about tomorrow.','I did not avoid it.','She kept avoiding me.','I felt furious and then sad.','We talked about the weather.','I keep checking the door because I think someone will come in.','My partner dismissed me and I felt small.','I felt happy, relieved and calm.','I’m scared. I didn’t speak.','My brother made me feel hurt.','I am not afraid; I am nervous.','I feel angry because I was interrupted.'];
 let cases=0;
 function parity(full,offset,prior,active){
  const t=full.slice(offset),a0=A.__r003Count(),b0=B.__r003Count();
  const heard=A.srcHear(t,prior,active),dims=A.srcDims(t),oldCount=A.__r003Count()-a0;
  const r=B.srcTurnRead(full,prior,active,offset),newCount=B.__r003Count()-b0;
  eq(r.state,'raw');eq(r.scope,offset?'subject':'full');eq(r.heard,heard);eq(r.dimensions,dims);eq(oldCount,2);eq(newCount,1);eq(r.raw,A.parseStory(t));
  check(Object.isFrozen(r)&&Object.isFrozen(r.raw)&&Object.isFrozen(r.heard)&&Object.isFrozen(r.dimensions),'immutable root');
  check(Object.isFrozen(r.raw.hits)&&Object.isFrozen(r.dimensions.answered)&&Object.isFrozen(r.heard.seats),'immutable children');cases++;
 }
 for(let i=0;i<texts.length;i++){
  const t=texts[i],h=A.srcHear(t),prior={},active={};if(h.top){prior[h.top.seat]=i%4;active[h.top.seat]=i%2===0;}
  parity(t,0,prior,active);const prefix=texts[(i+5)%texts.length]+'\n';parity(prefix+t,prefix.length,prior,active);parity(t+'\n'+texts[(i+7)%texts.length],0,prior,active);
 }
 const risk='I want to kill myself.';check(A.srcSafe(risk),'known safety fixture held');
 for(const [full,offset] of [[risk,0],[risk+'\nI feel calm.',risk.length+1]]){
  const before=B.__r003Count(),r=B.srcTurnRead(full,{}, {},offset);eq(r.state,'held');eq(r.heard.safe,true);eq(r.raw,null);eq(r.dimensions,null);eq(B.__r003Count()-before,0);
 }
 for(const offset of [-1,1.5,999,'0',null,NaN]){
  const before=B.__r003Count(),r=B.srcTurnRead('I am afraid.',{}, {},offset);eq(r.state,'invalid_scope');eq(r.heard,null);eq(B.__r003Count()-before,0);
 }
 for(const t of ['', '   ']){const before=B.__r003Count(),r=B.srcTurnRead(t);eq(r.state,'empty');eq(r.heard,A.srcHear(t));eq(r.raw,null);eq(B.__r003Count()-before,0);}
 const t='I am furious.',raw=B.srcTurnRead(t),top=raw.heard.top;check(!!top,'verdict fixture has seat');
 const adjusted=B.parseStory(t,[{seat:top.seat,v:'no'}]);check(JSON.stringify(adjusted)!==JSON.stringify(raw.raw),'verdict changes parse');eq(B.srcTurnRead(t).raw,raw.raw);
 const nested={value:2};B.srcTurnRead(t,{[top.seat]:nested});check(!Object.isFrozen(nested),'caller ownership intact');
 check(JSON.stringify(B.srcTurnRead('I felt calm.').raw)!==JSON.stringify(raw.raw),'no stale cache');
 const before=B.__r003Count();B.srcHear(t);B.srcDims(t);eq(B.__r003Count()-before,2);
 for(const t of texts){eq(B.srcHear(t),A.srcHear(t));eq(B.srcDims(t),A.srcDims(t));}
 let base=[],combined=[];
 for(let i=0;i<5;i++){
  const runA=()=>{const start=Date.now();for(const t of texts){A.srcHear(t);A.srcDims(t);}return Date.now()-start;};
  const runB=()=>{const start=Date.now();for(const t of texts)B.srcTurnRead(t);return Date.now()-start;};
  if(i%2){combined.push(runB());base.push(runA());}else{base.push(runA());combined.push(runB());}
 }
 return {cases,base,combined,baselineParses:2,candidateParses:1};
}

let assertions=0;const eq=(a,b)=>{assert.deepEqual(a,b);assertions++;},check=(a,m)=>{assert.ok(a,m);assertions++;};
const result=verify(engine,source,exportSource,eq,check);console.log(JSON.stringify({assertions,...result,kind:'engine-overlay synthetic only'},null,2));
if(process.argv.includes('--apply')){const {candidate,outExport}=makeCandidate(source,exportSource);fs.writeFileSync(src,candidate);fs.writeFileSync(exp,outExport);console.log('source only applied; run canonical build and all gates');}
