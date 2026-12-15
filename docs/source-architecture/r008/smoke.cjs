#!/usr/bin/env node
'use strict';
// Reproduce R008 tests before applying prior engine or UI candidates.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const J7=require('../r007/journal.cjs'),D7=require('../r007/delivery.cjs'),G7=require('../r007/graph.cjs');
const J8=require('./journal-freshness.cjs'),D8=require('./question-coverage.cjs'),G8=require('./graph-parity.cjs');
const ui=read('atuned_src/ui/storyui.js'),av=read('atuned_src/ui/avatarui.js');
const jc=J8.install(ui),dc=D8.install(jc),gc=G8.install(av);
new Function(dc);new Function(gc);new Function(read('docs/source-architecture/r008/apply.cjs').replace(/^#![^\n]*\n/,''));
let count=0;function ok(v,msg){assert.ok(v,msg);count++;}
ok(true,'exact anchors compile');
const m={exports:{}};new Function('module','exports',read('engine.js'))(m,m.exports);const E=m.exports;
const core=jc.slice(jc.indexOf('var SRC_ARCH_READ=null;'),jc.indexOf('/* THE LEAD IS SAID ONCE A SEAT'));
const text1='My brother made me feel angry. I felt angry again.';
function journal(core,s){return new Function('E','s','with(s){var srcSafe=E.srcSafe,evLedger=E.evLedger,srcHear=E.srcHear,srcPrior=E.srcPrior;function srcConvText(){return ST_TEXT.slice(SRC_FROM);}function srcHistoryEntries(){return s.entries;}function srcHistoryAllowed(){return s.history;}function stMine(){return s.owner;}function showOnly(){return s.readOnly;}'+core+'\nreturn {ledger:srcLedgerNow,heard:srcHeardNow};}')(E,s);}
const make=()=>({ST_TEXT:text1,SRC_FROM:0,ST_ACTIVE:{},SRC_VERDICTS:[],SRC_LOG:[],SRC_LEDGER:null,SRC_LEDGER_K:'',ST_OWN:{id:'r'},SRC_HISTORY_GRANT:{},history:true,owner:true,readOnly:false,STR:{},entries:[{text:'I was afraid.',bands:{root:2},t:'2026-12-01'}]});
let s=make(),h=journal(J7.core,s),first=h.ledger();s.entries=[{text:'I felt angry.',bands:{solar:3},t:'2026-12-01'}];
const baseline=h.ledger(),expected=E.evLedger(text1,s.entries,{active:{},verdicts:[],asked:[]});
ok(baseline===first&&JSON.stringify(baseline)!==JSON.stringify(expected),'R007 same-count history defect reproduced');
s=make();h=journal(core,s);first=h.ledger();s.entries=[{text:'I felt angry.',bands:{solar:3},t:'2026-12-01'}];const now=h.ledger();
ok(now!==first&&JSON.stringify(now)===JSON.stringify(expected),'history parity fixed');ok(h.ledger()===now,'identical snapshot reused');s.entries=[];ok(JSON.stringify(h.ledger())===JSON.stringify(E.evLedger(text1,[],{active:{},verdicts:[],asked:[]})),'history removal');
const qcore=dc.slice(dc.indexOf('var SRC_ARCH_QUESTIONS='),dc.indexOf('function srcReplyHtml('));
const seat=E.srcHear(text1).top.seat,ledger=E.evLedger(text1,[],{}),selected=E.srcChoose(E.srcFamilyCands('',seat),{text:text1,ledger,asked:[],passed:false});
function qhost(core,row){
 let user={t:text1},s={ST_TEXT:text1,SRC_FROM:0,SRC_VERDICTS:[],ST_ACTIVE:{},ST_OWN:{id:'r'},STV:{chat:true},SRC_PASSED:false,SRC_VENT:false,SRC_LISTEN_PAUSE:false,SRC_HISTORY_GRANT:null,SRC_VET:selected,SRC_CHAT:[user,row],user,history:false,owner:true,readOnly:false,safe:false,asked:[]};
 const q=new Function('E','s',"with(s){var srcVetLine=E.srcVetLine;function srcLatestUserTurn(){return s.user;}function stMine(){return s.owner;}function showOnly(){return s.readOnly;}function stSafe(){return s.safe;}function srcHistoryAllowed(){return s.history;}function srcSaidBefore(){return s.asked;}function srcTalkCtx(){return {kind:'talk',text:s.ST_TEXT,ledger:E.evLedger(s.ST_TEXT,[],{}),asked:s.asked,passed:s.SRC_PASSED};}"+core+'\nreturn {bind:srcArchQuestionBind,gate:srcArchQuestionGate,has:r=>SRC_ARCH_QUESTIONS.has(r)};}')(E,s);
 return {s,q};
}
let row={w:'src',key:'ask|'+seat,q:selected.q,ask:selected.q};let {s:ds,q}=qhost(qcore,row);
q.bind(row,row.ask);ok(q.has(row)&&q.gate(row),'canonical exact enrolled');ds.SRC_VENT=true;ok(!q.gate(row),'vent invalidates');ds.SRC_VENT=false;ok(!q.gate(row),'no stale resurrection');
let prefixed=['I hear you. ','You said “angry”. ','Okay. '].map(p=>p+selected.q).find(line=>E.srcVetLine(line,{kind:'talk',text:text1,ledger,asked:[],passed:false}).ok);
ok(!!prefixed,'actual verifier permits prefixed line');row={w:'src',key:'ask|'+seat,q:prefixed,ask:selected.q};({s:ds,q}=qhost(qcore,row));q.bind(row,row.ask);ok(q.has(row)&&q.gate(row),'composed row enrolled');
let old=qhost(D7.core,row);old.q.bind(row,row.ask);ok(!old.q.has(row),'R007 composed coverage gap reproduced');
row={w:'src',key:'ask|'+seat,q:'Invented threat. '+selected.q,ask:selected.q};({s:ds,q}=qhost(qcore,row));q.bind(row,'wrong');ok(!q.has(row),'mismatched selected line not enrolled');
const gcore=gc.slice(gc.indexOf('var avArchReadGraph='),gc.indexOf('function avGraphHTML('));const graph=new Function(gcore+'\nreturn avArchReadGraph;')();
let p=E.blankProfile('Test');p.id='r8-fixture';p.story.entries=[{text:'I felt angry.',t:'2026-12-01T00:00:00Z',ob:{yes:[12],no:[]}}];let raw=JSON.stringify([p]),calls=0,owner=true;
const gh={owner:()=>owner,open:()=>true,readOnly:()=>false,bound:()=>true,active:()=>p,store:()=>raw,validate:x=>{calls++;return E.validateProfile(x,{stored:true});},reading:()=>null,project:E.avatarGraphProject,engine:()=>E};
const oldg=G7.project(gh,{kind:'pattern',id:12});ok(calls===4,'R007 four validations');calls=0;const newg=graph(gh,{kind:'pattern',id:12});ok(calls===2,'R008 two validations');ok(JSON.stringify(oldg)===JSON.stringify(newg)&&newg.status==='ready','positive graph parity');
let race={...gh,project:x=>{const result=E.avatarGraphProject(x);p.story.entries[0].ob.yes=[];return result;}};ok(graph(race,{kind:'pattern',id:12}).status==='stale','live drift blocks');p.story.entries[0].ob.yes=[12];
race={...gh,project:x=>{let result=E.avatarGraphProject(x);raw='[]';return result;}};ok(graph(race,{kind:'pattern',id:12}).status==='stale','durable drift blocks');raw=JSON.stringify([p]);
race={...gh,project:x=>{let result=E.avatarGraphProject(x);owner=false;return result;}};ok(graph(race,{kind:'pattern',id:12}).status==='stale','ownership drift blocks');
console.log({passed:count,scope:'canonical engine; simulated hosts and exact source candidates'});
