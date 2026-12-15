#!/usr/bin/env node
'use strict';
// Run after canonical R003/R005 apply and build. Synthetic smoke, not full QA.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');const root=path.resolve(__dirname,'../../..');
const code=fs.readFileSync(path.join(root,'engine.js'),'utf8');const m={exports:{}};new Function('module','exports',code+'\nvar __r005Count=0,__r005Parse=parseStory;parseStory=function(){__r005Count++;return __r005Parse.apply(this,arguments);};module.exports.__r005Count=function(){return __r005Count;};')(m,m.exports);
const u=fs.readFileSync(path.join(root,'atuned_src/ui/storyui.js'),'utf8'),start=u.indexOf('var SRC_DIMQ='),end=u.indexOf("/* THE BUTTON'S QUESTION",start);assert.ok(start>=0&&end>start);const templates=new Function(u.slice(start,end)+'\nreturn SRC_DIMQ;')();
function smoke(E,create,templates,ok){
 const F=create(E,templates),t='My brother made me feel angry.',live={record:'synthetic',revision:1,consentGeneration:1,text:t,subjectStart:0,historyAllowed:false,graphAllowed:false,entries:[],active:{},verdicts:[]};
 const before=E.__r005Count(),a=F.begin(live);ok(a.status==='raw'&&!!a.token,'begin');ok(E.__r005Count()-before===1,'one parse for raw/ledger');
 const v=F.evidence(a.token,live);ok(v.rows.length>0&&v.rows.every(r=>!r.span||t.slice(r.span.start,r.span.end)===r.quote),'exact spans');ok(v.claims.every(c=>c.confidence===null),'no invented confidence');ok(F.plan(a.token,live,{}).status==='ready','plan');
 const p=F.approve(a.token,live,{vent:true},'I hear you.');ok(!!p,'approve local line');ok(F.project(p,a.token,live,{vent:true},'journal').text===F.project(p,a.token,live,{vent:true},'voice').text,'same vetted line');
 ok(!F.approve(a.token,live,{vent:true},'What did you do?'),'vent blocks question');ok(!F.project(p,a.token,{...live,revision:2},{vent:true},'voice'),'stale revision');ok(F.graph(a.token,live,{authorized:true}).status==='access_denied','graph denial');
 const g={...live,graphAllowed:true},b=F.begin(g);ok(F.graph(b.token,g,{authorized:true,record:g.record,revision:1,consentGeneration:1,profile:{id:'other'}}).status==='record_mismatch','other record blocked');
 const denied=F.begin({...live,text:'I want to kill myself.'});ok(denied.status==='held','safety');ok(!F.approve(denied.token,{...live,text:'I want to kill myself.'},{},'I hear you.'),'no held response');
 const cycle={};cycle.self=cycle;ok(F.begin({...live,active:cycle}).status==='invalid_or_over_limit','cyclic input fails closed');
 const scoped={...live,text:'Earlier. '+t,subjectStart:9};const c=F.begin(scoped),z=F.evidence(c.token,scoped);ok(z.rows.every(r=>!r.span||r.span.start>=9&&scoped.text.slice(r.span.start,r.span.end)===r.quote),'full offsets');
 F.cancel();ok(F.plan(c.token,scoped,{}).status==='stale','cancel');
}
let passed=0;smoke(m.exports,require('./index.cjs'),templates,(v,msg)=>{assert.ok(v,msg);passed++;});console.log({passed});
