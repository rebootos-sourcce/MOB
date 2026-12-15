#!/usr/bin/env node
'use strict';
// Run AFTER R003 is applied and canonical products rebuilt. Before R005 apply.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..'),src=path.join(root,'atuned_src/engine/evidence.js'),exp=path.join(root,'atuned_src/engine/export.js');
const source=fs.readFileSync(src,'utf8'),exportsSource=fs.readFileSync(exp,'utf8'),engine=fs.readFileSync(path.join(root,'engine.js'),'utf8');

function makeFusion(source,exportsSource){
 const swap=(s,a,b)=>{if(s.split(a).length!==2)throw Error('R005 anchor drift');return s.replace(a,()=>b);};
 let candidate=swap(source,
 " var heard=srcHear(t,prior,o.active||null);\n var p=t.trim()?parseStory(t):null, nm=normMap(t);",
 " var nm=normMap(t),p=t.trim()?parseStory(t):null;\n var heard=p?srcHearFromRaw(t,p,nm,prior,o.active||null):srcHear(t,prior,o.active||null);\n var dims=p?srcDimsFromRaw(t,nm,p):null;\n return evLedgerFromRaw(t,prior,o,heard,p,nm,dims,out);\n}\n/* Internal only: authoritative raw inputs originate in this engine. */\nfunction evLedgerFromRaw(t,prior,o,heard,p,nm,dims,out){");
 candidate=swap(candidate," var dims=t.trim()?srcDims(t):null;\n evCueRows(t,dims,nm)"," evCueRows(t,dims,nm)");
 const add="\n/* Synchronous turn/ledger fusion. No caller-supplied parsed object. */\n"+
 "function srcTurnAnalysis(full,entries,o){\n"+
 " o=o||{};full=String(full||'');var offset=o.subjectStart===undefined?0:o.subjectStart;\n"+
 " function finish(state,read,ledger){return {revision:'source-turn-analysis-1',state:state,read:read,ledger:ledger};}\n"+
 " if(srcSafe(full))return finish('held',srcTurnRead(full),null);\n"+
 " if(!Number.isInteger(offset)||offset<0||offset>full.length)return finish('invalid_scope',null,null);\n"+
 " if(offset&&o.verdicts&&o.verdicts.length)return finish('verdict_scope_unresolved',null,null);\n"+
 " var history=Array.isArray(entries)?entries:[],prior=srcPrior(history),read=srcTurnRead(full,prior,o.active||null,offset);\n"+
 " if(read.state!=='raw')return finish(read.state,read,null);\n"+
 " var t=full.slice(offset),out={ev:[],claims:{},order:[],thread:null,root:null,verdicts:[],behave:{}};\n"+
 " return finish('raw',read,evLedgerFromRaw(t,prior,o,read.heard,read.raw,normMap(t),read.dimensions,out));\n"+
 "}\n";
 candidate=swap(candidate,"\n/* which sentence an offset sits in:",add+"\n/* which sentence an offset sits in:");
 return {candidate,outExport:swap(exportsSource,"evLedger:evLedger, evVerdict:evVerdict,","evLedger:evLedger, srcTurnAnalysis:srcTurnAnalysis, evVerdict:evVerdict,")};
}

function verifyFusion(A,B,eq){
 const texts=['My brother made me feel angry.','I was not angry.','My sister was angry and I felt calm.','I feel tightness in my chest.','I did not avoid it.','I felt ashamed and afraid.','I am exhausted.','I want to kill myself.',''];
 for(const t of texts){const old=A.evLedger(t,[],{}),base=B.__r005Count(),now=B.evLedger(t,[],{});eq(now,old,'legacy ledger');eq(B.__r005Count()-base,t&&!A.srcSafe(t)?1:0,'legacy count');const before=B.__r005Count(),u=B.srcTurnAnalysis(t,[],{});if(t&&!A.srcSafe(t)){eq(u.ledger,old,'fusion ledger');eq(B.__r005Count()-before,1,'fusion count');}else{eq(u.ledger,null,'no ledger');eq(B.__r005Count()-before,0,'no parse');}}
 const t=texts[0],seat=A.srcHear(t).top.seat,verdicts=[{seat,v:'no'}];eq(B.srcTurnAnalysis(t,[],{verdicts}).ledger,A.evLedger(t,[],{verdicts}),'verdict');eq(B.srcTurnAnalysis('Earlier. '+t,[],{subjectStart:9,verdicts}).state,'verdict_scope_unresolved','scope hold');eq(B.srcTurnAnalysis('Earlier. '+t,[],{subjectStart:9}).ledger,A.evLedger(t,[],{}),'scope parity');
}
assert.ok(engine.split(source).length===2&&engine.split(exportsSource).length===2,'canonical source parity');assert.ok(engine.includes('function srcHearFromRaw(')&&engine.includes('function srcDimsFromRaw('),'R003 prerequisite');
const {candidate,outExport}=makeFusion(source,exportsSource);
function load(code){const m={exports:{}};new Function('module','exports',code+'\nvar __r005Count=0,__r005Parse=parseStory;parseStory=function(){__r005Count++;return __r005Parse.apply(this,arguments);};module.exports.__r005Count=function(){return __r005Count;};')(m,m.exports);return m.exports;}
let passed=0;verifyFusion(load(engine),load(engine.replace(source,()=>candidate).replace(exportsSource,()=>outExport)),(a,b,msg)=>{assert.deepEqual(a,b,msg);passed++;});console.log({passed});
if(process.argv.includes('--apply')){fs.writeFileSync(src,candidate);fs.writeFileSync(exp,outExport);console.log('R005 source only applied; regenerate canonical products');}
