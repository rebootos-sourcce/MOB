#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const r=read('docs/source-architecture/r003-turn-read.cjs');
const source=read('atuned_src/engine/sourceai.js'),exportsSource=read('atuned_src/engine/export.js'),engine=read('engine.js');
const makeCandidate=new Function(r.slice(r.indexOf('function makeCandidate'),r.indexOf('\nfunction verify('))+'\nreturn makeCandidate;')();
const {candidate,outExport}=makeCandidate(source,exportsSource);
assert.ok(engine.includes(source)&&engine.includes(exportsSource),'source parity required, pre-R003 apply');
const m={exports:{}};new Function('module','exports',engine.replace(source,candidate).replace(exportsSource,outExport))(m,m.exports);
const factories=['turn-context','semantic-evidence','dialogue-planner','consumer-contract'].map(n=>require('./'+n+'.cjs'));
function compose(E, factories){
 const context=factories[0](E), evidence=factories[1](E,context), planner=factories[2](E,context,evidence), consumers=factories[3](E,context,evidence,planner);
 return Object.freeze({begin:context.begin,cancel:context.cancel,plan:planner.plan,approve:consumers.approve,project:consumers.project});
}
function smoke(E,factories,ok){
 const F=compose(E,factories);
 const t='My brother made me feel angry.',live={record:'synthetic',revision:1,consentGeneration:1,text:t,subjectStart:0,historyAllowed:false,entries:[],active:{},verdicts:[]};
 let token=F.begin(live);ok(!!token,'begin');
 let p=F.plan(token,live,{});ok(p.status==='ready','plan');ok(['listen','ask'].includes(p.move),'move');
 let packet=F.approve(token,live,{},'I hear you.');ok(!!packet,'approved line');
 let j=F.project(packet,token,live,{},'journal'),v=F.project(packet,token,live,{},'voice');
 ok(!!j&&!!v&&j.text===v.text&&j.sourceMark&&v.sourceMark,'same verified projection');ok(j.writeAuthority==='none'&&v.action==='none','no action');
 ok(!F.project(packet,token,{...live,text:'Changed text.'},{},'voice'),'changed input');
 ok(!F.project(packet,token,{...live,consentGeneration:2},{},'voice'),'changed consent');
 ok(!F.project(packet,token,live,{vent:true},'voice'),'changed control');
 ok(!F.project({},token,live,{},'voice'),'forged packet');
 ok(!F.approve(token,live,{vent:true},'Why did you do that?'),'vent blocks question');
 const newer=F.begin(live);ok(!F.project(packet,token,live,{},'journal'),'superseded');
 const unsafe={...live,text:'I want to kill myself. I feel calm.',subjectStart:23};
 token=F.begin(unsafe);ok(F.plan(token,unsafe,{}).move==='safe','whole story safety');ok(!F.approve(token,unsafe,{},'I hear you.'),'held output');
 const scoped={...live,text:'Earlier. '+t,subjectStart:9,verdicts:[{seat:E.srcHear(t).top.seat,v:'no'}]};
 token=F.begin(scoped);ok(F.plan(token,scoped,{}).status==='verdict_scope_unresolved','scoped verdict refused');
 F.cancel();ok(F.plan(token,scoped,{}).status==='stale','cancel');
 return true;
}
let passed=0;smoke(m.exports,factories,(v,msg)=>{assert.ok(v,msg);passed++;});console.log(JSON.stringify({passed,kind:'source overlay smoke only'}));
