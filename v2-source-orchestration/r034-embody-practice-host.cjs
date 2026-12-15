'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
const E=new Function('module','exports',fs.readFileSync('engine.js','utf8')+';return {blankProfile,validateProfile,traceFromRecord,traceStorySupportReadEdges,srcSafe,relHitExecute,relHitSession,relHitVoid,practiceDo};')({exports:{}},{});
const i=src.indexOf('function obV2ReleaseReady('),j=src.indexOf('function obV2ReleaseRefused(',i);assert(i>=0&&j>i);
const t='2026-12-14T12:00:00.000Z',story='I feel ashamed and my chest is tight when I speak up at work.',sid='release_r034';
function host(mode){
 let p=E.blankProfile('V2 fixture');p.id='v2-fixture';p.story.entries=[{t,text:story,imprints:3,bands:{},ob:{yes:[46],no:[]}}];
 assert(E.relHitExecute(p,sid,[],t).ok);p=E.validateProfile(p).profile;
 const OB={open:true,step:9,v2Preview:true,v2Return:{run:sid,lines:4,planned:4,addrs:[46],confirmation:{ok:true,saved:true,answersSaved:true,t,text:story}}};
 let bytes=JSON.stringify([p]),calls=0,context=true;
 const STORE={get:()=>bytes};
 const save=()=>{calls++;if(mode==='throw')throw Error('save');if(mode==='fail')return false;if(mode==='unknown'){bytes=JSON.stringify([p]);return false;}bytes=JSON.stringify([p]);return true;};
 const h=new Function('OB','CURP','OB_END','obV2Context','STORE_BOUND','STORE','PKEY','validateProfile','srcSafe','traceFromRecord','traceStorySupportReadEdges','relHitSession','practiceDo','pSave','esc','BY',src.slice(i,j)+';return {obV2Propose,obV2AcceptProposal,obV2ProposalHTML};')(OB,p,9,()=>context,true,STORE,'profiles',E.validateProfile,E.srcSafe,E.traceFromRecord,E.traceStorySupportReadEdges,E.relHitSession,E.practiceDo,save,x=>String(x).replace(/</g,'&lt;'),{46:{k:'Pattern'}});
 return {p,OB,h,calls:()=>calls,disk:()=>JSON.parse(bytes)[0],revoke:()=>{context=false;},drift:()=>{bytes+=' ';},decline:()=>{OB.v2Proposal=null;},no:()=>{p.story.entries[0].ob={yes:[],no:[46]};},void:()=>{assert(E.relHitVoid(p,sid,true,t).ok);}};
}
let n=0;function check(name,fn){fn();n++;console.log('PASS '+name);}
function propose(x){return x.h.obV2Propose('Speak for myself','State one need clearly',46,true);}
check('proposal is no write; review shows exact user action',()=>{let x=host();let before=JSON.stringify(x.p);assert(propose(x));assert.equal(JSON.stringify(x.p),before);assert.equal(x.calls(),0);assert(x.h.obV2ProposalHTML(x.OB.v2Return).includes('State one need clearly'));});
check('explicit acceptance creates one accepted protocol and ritual but no event or outcome',()=>{let x=host();assert(propose(x));assert(x.h.obV2AcceptProposal(true));assert.equal(x.calls(),1);let P=x.disk().practice;assert.equal(P.protocols[0].status,'accepted');assert.equal(P.rituals.length,1);assert.equal(P.practice_events.length,0);assert.equal(P.evidence.length,0);assert.equal(P.outcomes.length,0);assert.equal(P.protocols[0].target_patterns.pattern_ids[0],'addr:46');assert(!x.h.obV2AcceptProposal(true));assert.equal(x.calls(),1);});
check('untrusted proposal and acceptance refuse',()=>{let x=host();assert(!x.h.obV2Propose('Goal','Action',46,false));assert(propose(x));assert(!x.h.obV2AcceptProposal(false));assert.equal(x.calls(),0);});
check('no automatic proposal without text or reached address',()=>{let x=host();assert(!x.h.obV2Propose('','Action',46,true));assert(!x.h.obV2Propose('Goal','',46,true));assert(!x.h.obV2Propose('Goal','Action',47,true));assert.equal(x.calls(),0);});
for(const mode of ['fail','throw','unknown'])check(mode+' save refuses success and replay',()=>{let x=host(mode);assert(propose(x));assert(!x.h.obV2AcceptProposal(true));assert.equal(x.calls(),1);assert(!x.OB.v2Accepted);assert(x.OB.v2ProposalBlocked);assert(!propose(x));assert(!x.h.obV2AcceptProposal(true));assert.equal(x.calls(),1);assert.equal(x.p.practice.rituals.length,mode==='unknown'?1:0);});
for(const mode of ['revoke','drift','no','void','decline'])check(mode+' after proposal refuses acceptance',()=>{let x=host();assert(propose(x));x[mode]();assert(!x.h.obV2AcceptProposal(true));assert.equal(x.calls(),0);});
check('new proposal is not generated after acceptance',()=>{let x=host();assert(propose(x));assert(x.h.obV2AcceptProposal(true));assert(!propose(x));assert.equal(x.calls(),1);});
check('host has trusted click gate and distinct actions',()=>{assert(src.includes("!e.isTrusted||!b.closest('#ob')"));assert(src.includes('data-ob="v2propose"'));assert(src.includes('data-ob="v2accept"'));});
check('leaving uncertain V2 acceptance does not silently resave',()=>{
 const start=src.indexOf('function obClose(how){'),end=src.indexOf('/* ============================================================',start);
 assert(start>=0&&end>start);
 for(const blocked of [true,false]){
  let saves=0,land=0,msg=[],OB={step:9,open:true,v2Preview:true,v2Return:{},v2ProposalBlocked:blocked,rec:false},p={};
  const noop=()=>{},cl={add:noop,remove:noop},h={classList:cl};
  new Function('OB','CURP','document','JOURNEY_WALK','obV2Context','obPushOut','setTimeout','OB_LEAVE_MS','pSave','tabLandFirst','render','status',src.slice(start,end)+';obClose("end")')(OB,p,{getElementById:()=>h,body:{classList:cl}},[],()=>true,noop,()=>1,520,()=>{saves++;return true;},()=>{land++;},noop,(...a)=>msg.push(a));
  assert.equal(saves,blocked?0:1);assert.equal(land,blocked?0:1);assert.equal(OB.open,false);
  if(blocked)assert(msg.some(x=>x[1]==='fail'));
 }
});
new Function(src);
console.log(n+' R034 checks passed (actual practice engine, simulated UI and persistence host).');
