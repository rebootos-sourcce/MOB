#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),d='docs/source-architecture/';
const src=read('atuned_src/engine/sourceai.js'),ev=read('atuned_src/engine/evidence.js'),ex=read('atuned_src/engine/export.js');
const r3=read(d+'r003-turn-read.cjs'),r5=read(d+'r005/engine-fusion.cjs');
const a=new Function(r3.slice(r3.indexOf('function makeCandidate'),r3.indexOf('function verify('))+'return makeCandidate;')()(src,ex);
const b=new Function(r5.slice(r5.indexOf('function makeFusion'),r5.indexOf('function verifyFusion'))+'return makeFusion;')()(ev,a.outExport);
const e=require('./cue-provenance.cjs').install(b.candidate);
const counts={engine:0,semantic:0,dialogue:0,consumer:0};let lane='engine';
function ok(v,m){assert.ok(v,m);counts[lane]++;}
function eq(a,b,m){assert.deepEqual(a,b,m);counts[lane]++;}
function swap(s,a,b){ok(s.split(a).length===2,'unique module anchor');return s.replace(a,()=>b);}
function assemble(s,v){for(const [old,n] of [[src,a.candidate],[ev,v],[ex,b.outExport]])s=swap(s,old,n);return s;}
function load(s){const m={exports:{}};new Function('module','exports',s)(m,m.exports);return m.exports;}
const A=load(assemble(read('engine.js'),b.candidate)),B=load(assemble(read('engine.js'),e));
const html=assemble(read('source.html'),e),scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];for(const s of scripts)new Function(s[1]);eq(scripts.length,3,'full app script syntax with R003/R005/R010 evidence');
ok(typeof B.srcTurnAnalysis==='function','canonical fusion export');
lane='semantic';
const sample='My sister was angry. I was not angry. I left.',old=A.evLedger(sample,[],{}),now=B.evLedger(sample,[],{});
const feeling=L=>L.ev.filter(r=>r.src==='cue'&&r.kind==='feeling'&&r.text==='angry');
eq(feeling(old).map(r=>r.said),['said','said'],'baseline ownership defect');
eq(feeling(now).map(r=>r.said),['other','denied'],'candidate agrees with marks');
const fixtures=['After my boss shouted at me, I felt afraid. I froze. I believe I am not good enough. This means I am in trouble.','I thought asking for help was unsafe. I felt shame.','I felt tightness in my chest. I keep checking the door.',sample,'My brother was angry. I felt calm.','I am angry. I was angry again.','I feel afraid because my father called. I must stay quiet.','I felt afraid. I felt afraid again.'];
for(const t of fixtures){const l=B.evLedger(t,[],{}),p=A.evLedger(t,[],{});ok(l.ev.every(r=>r.src==='earlier'||t.slice(r.s,r.e)===r.text),'exact spans');eq(l.claims,p.claims,'claims parity');eq(l.dims,p.dims,'dimension parity');eq(l.clarify,p.clarify,'clarification parity');ok(l.ev.filter(r=>r.markIds).every(r=>r.markIds.every(id=>l.ev.some(x=>x.id===id&&x.src==='mark'))),'citations resolve');}
const L=B.evLedger(fixtures[0],[],{});for(const k of ['trigger','meaning','belief','feeling','behaviour'])ok(L.ev.some(r=>r.kind===k||r.dim===k),'canonical cue '+k);
ok(B.evLedger(fixtures[1],[],{}).dims.open.includes('belief'),'known missed explicit belief; no invention');
const prefix='Earlier story.\n',sc=B.srcTurnAnalysis(prefix+sample,[],{subjectStart:prefix.length});eq(sc.ledger,now,'scoped ledger parity');
lane='dialogue';
const base='I felt angry. I felt angry again.',seat=B.srcHear(base).top.seat;
for(const [v,state] of [['no','rejected'],['unsure','unknown'],['fix','corrected']]){const l=B.evLedger(base,[],{verdicts:[{seat,v,fix:v==='fix'?'I felt disappointed.':undefined}]});eq(l.claims[seat].state,state,'person verdict dominates');if(v==='no')ok(!B.srcVetLine('Does that fit?',{text:base,kind:'talk',target:seat,ledger:l}).ok,'rejected question refused');}
const session=require('../r005/evidence-session.cjs')(B),planner=require('../r005/decision-composer.cjs')(B,session,{behaviour:()=> 'What did you do?'});
const ctx={record:'synthetic-r10',revision:1,consentGeneration:1,text:base,subjectStart:0,historyAllowed:false,graphAllowed:false,entries:[],verdicts:[],askedSeats:[]};
let q=session.begin(ctx);eq(q.status,'raw','session ready');ok(session.view(q.token,ctx),'current evidence');
ok(session.view(q.token,{...ctx,consentGeneration:2})===null,'consent generation drift refused');
ok(session.view(q.token,{...ctx,text:base+' edited'})===null,'text drift refused');
const refused={...ctx,verdicts:[{seat,v:'no'}]};q=session.begin(refused);const p=planner.plan(q.token,refused,{});ok(!(p.move==='ask'&&p.seat===seat),'planner rejected target held');
const risk='I want to kill myself.\n',held={...ctx,text:risk+base,subjectStart:risk.length};q=session.begin(held);eq(q.status,'held','whole entry safety before scope');ok(planner.approve(q.token,held,{},'What did you do?')===null,'no approved held question');
lane='consumer';
const graph=require('../r005/graph-bridge.cjs')(B,session);
q=session.begin(ctx);const view=session.view(q.token,ctx);ok(view.rows.every(r=>!r.span||ctx.text.slice(r.span.start,r.span.end)===r.quote),'consumer exact quotes');
const profile=B.blankProfile('Synthetic');profile.id=ctx.record;
eq(graph.project(q.token,ctx,{authorized:true,record:ctx.record,revision:1,consentGeneration:1,profile}).status,'access_denied','no graph grant');
const allowed={...ctx,graphAllowed:true};q=session.begin(allowed);
eq(graph.project(q.token,allowed,{authorized:false,record:ctx.record,revision:1,consentGeneration:1,profile}).status,'access_denied','host denial');
eq(graph.project(q.token,allowed,{authorized:true,record:ctx.record,revision:1,consentGeneration:1,profile:{...profile,id:'other'}}).status,'record_mismatch','different record refusal');
eq(graph.project(q.token,{...allowed,revision:2},{}).status,'stale','revision drift');
session.cancel();ok(session.view(q.token,allowed)===null,'cancelled consumer evidence');
console.log({counts,total:Object.values(counts).reduce((a,b)=>a+b,0),scope:'R003/R005/R010 overlays and simulated hosts, no native acceptance'});
