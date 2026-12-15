#!/usr/bin/env node
'use strict';
// Reproducible overlay test on the R005 canonical baseline. No runtime edit.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
let count=0;function ok(v,msg){assert.ok(v,msg);count++;}
const eng=read('engine.js'),src=read('atuned_src/engine/sourceai.js'),ev=read('atuned_src/engine/evidence.js'),exp=read('atuned_src/engine/export.js'),manifest=read('atuned_src/MANIFEST'),ui=read('atuned_src/ui/storyui.js');
const r3=read('docs/source-architecture/r003-turn-read.cjs'),r5=read('docs/source-architecture/r005/engine-fusion.cjs');
const a=new Function(r3.slice(r3.indexOf('function makeCandidate'),r3.indexOf('function verify('))+'return makeCandidate;')()(src,exp);
const b=new Function(r5.slice(r5.indexOf('function makeFusion'),r5.indexOf('function verifyFusion'))+'return makeFusion;')()(ev,a.outExport);
const P=require('./package.cjs'),J=require('./journal.cjs'),D=require('./delivery.cjs'),G=require('./graph.cjs');
const parts=['evidence-session','decision-composer','graph-bridge'].map(n=>read('docs/source-architecture/r005/'+n+'.cjs'));
const p=P.prepare(manifest,b.outExport,parts);
function swap(s,a,b){ok(s.split(a).length===2,'unique overlay');return s.replace(a,()=>b);}
const code=swap(swap(swap(eng,src,a.candidate),ev,b.candidate),exp,p.source+'\n'+p.exportSource);
const m={exports:{}};
new Function('module','exports',code+'\nvar r6count=0,r6parse=parseStory;parseStory=function(){r6count++;return r6parse.apply(this,arguments);};module.exports.r6count=function(){return r6count;};')(m,m.exports);
const E=m.exports;
const actual=J.install(ui);new Function(actual);new Function(D.binding);new Function(G.binding);ok(typeof E.srcCreateFramework==='function','canonical export');
const st=ui.indexOf('var SRC_DIMQ='),end=ui.indexOf("/* THE BUTTON'S QUESTION",st),templates=new Function(ui.slice(st,end)+'\nreturn SRC_DIMQ;')();
const F=E.srcCreateFramework(E,templates),text1='My brother made me feel angry. I felt angry again.';
let live={record:'r',revision:1,consentGeneration:1,text:text1,subjectStart:0,historyAllowed:false,graphAllowed:false,entries:[],active:{},verdicts:[]};
let t=F.begin(live);ok(t.status==='raw','framework raw');ok(F.evidence(t.token,live).rows.length>0,'evidence');F.cancel();ok(F.evidence(t.token,live)===null,'cancel');
const scope={ST_TEXT:text1,SRC_FROM:0,ST_ACTIVE:{},SRC_VERDICTS:[],SRC_LOG:[],SRC_LEDGER:null,SRC_LEDGER_K:'',ST_OWN:{id:'r'},SRC_HISTORY_GRANT:null,history:false,owner:true,readOnly:false};
const host=new Function('E','s','with(s){var srcSafe=E.srcSafe,evLedger=E.evLedger,srcTurnAnalysis=E.srcTurnAnalysis;function srcConvText(){return ST_TEXT.slice(SRC_FROM);}function srcHistoryEntries(){return [];}function srcHistoryAllowed(){return s.history;}function stMine(){return s.owner;}function showOnly(){return s.readOnly;}'+J.replacement+'\nreturn srcLedgerNow;}')(E,scope);
let before=E.r6count();const l=host();ok(E.r6count()-before===1,'one parse ledger route');
ok(JSON.stringify(l)===JSON.stringify(E.evLedger(text1,[],{active:{},verdicts:[],asked:[]})),'legacy parity');
before=E.r6count();ok(host()===l&&E.r6count()===before,'same snapshot cache');
scope.ST_OWN={id:'other'};ok(host()!==l,'owner change');
scope.ST_TEXT='I want to kill myself.';ok(JSON.stringify(host())===JSON.stringify(E.evLedger(scope.ST_TEXT,[],{active:{},verdicts:[],asked:[]})),'safety unchanged');
const heard=E.srcHear(text1),seat=heard.top.seat,ledger=E.evLedger(text1,[],{}),selected=E.srcChoose(E.srcFamilyCands('',seat),{text:text1,ledger,asked:[],passed:false});
const ctx={kind:'talk',text:text1,ledger,asked:[],passed:false};
let c={owner:{},user:{},row:{w:'src',key:'ask|'+seat,q:selected.q},selection:selected,context:ctx,state:'a',held:false,paused:false,passed:false,history:false,model:false},voice=true;
const delivery=D.createDelivery({read:()=>c,vet:E.srcVetLine,voiceTicket:()=>({}),voiceCurrent:()=>voice});
let ticket=delivery.issue();ok(!!ticket,'selected canonical question approved');ok(delivery.project(ticket,'journal').text===delivery.project(ticket,'voice').text,'same text');
voice=false;ok(delivery.project(ticket,'voice')===null,'voice gate');c={...c,state:'b'};ok(delivery.project(ticket,'journal')===null,'state change');c={...c,paused:true};ok(delivery.issue()===null,'pause');
const profile=E.blankProfile();profile.id='r006-fixture';profile.story=profile.story||{};profile.story.entries=[{text:'I felt angry.',t:'2026-12-01T00:00:00Z',ob:{yes:[12],no:[]}}];
let gh={authorized:true,open:true,profile,snapshot:JSON.stringify(profile),reading:null,engine:E};
const graph=G.createGraphReader({read:()=>gh},E.avatarGraphProject),g=graph({kind:'pattern',id:12});
ok(g.status==='ready'||g.status==='partial','positive graph');ok(g.projection.nodes.some(n=>n.key==='pattern:12'&&n.status==='confirmed'),'confirmed node');ok(JSON.stringify(profile)===gh.snapshot,'unchanged profile');gh={...gh,authorized:false};ok(graph({kind:'pattern',id:12}).status==='access_denied','graph denied');
console.log({passed:count,scope:'actual canonical engine overlay, simulated hosts'});
