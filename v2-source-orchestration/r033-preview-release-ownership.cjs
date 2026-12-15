'use strict';
const fs=require('fs'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../atuned_src/ui/release.js'),'utf8');
const ob=fs.readFileSync(path.join(__dirname,'../atuned_src/ui/onboard.js'),'utf8');
const take=(a,b)=>{let i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i);return src.slice(i,j);};
const code=take('function relV2Owner(){','function relRestFloorLeft(){')+take('function relBegin(){','/* WHAT RERUN THESE RUNS.')+take('function relCoolDown(){','/* CANCEL BEFORE A RUN.')+take("var REL_JOURNAL='source.relrun.';",'/* a card closed while its rest');
let count=0;
function check(name,fn){fn();count++;console.log('PASS '+name);}
function host(change){
 let owner={id:'own'},other={id:'other'},RUN={id:'run123456',storyT:'story',mini:true,rerun:false,quickLimit:null,
  v2Intent:{owner,id:'run123456',story:'story',text:'original',ids:[4]},pick:[{i:4}],queue:[{i:4}],plan:['4:Llimit:0'],
  phase:'welcome',open:true,saved:false,done:false,dose:25,idx:0,pass:0,heavy:{}},
 OB={v2Preview:true,v2Owner:owner,commit:{t:'story',text:'original'}},s={CURP:owner,consent:true,context:true,raw:null,calls:[],statuses:[]};
 if(change)change({RUN,OB,s,owner,other});
 const stop=()=>{s.calls.push('settle-entry');throw Error('reached settlement');};
 const h=new Function('RUN','OB','CURP','obV2Context','obV2ReleaseReady','relClose','status','relQuickBlocked','showRefuse','relLvStop','relTicker','relLvStart','relStep','STORE_BOUND','STORE','showOnly','BY','RUN_MAX','LINES_PER_CH','REL_DOSES','relPick',code+'\nreturn {relV2Owner,relV2Current,relStart,relBegin,relCoolDown,relJournal,relResume};')(RUN,OB,s.CURP,()=>s.context,()=>s.consent,()=>{s.calls.push('close');RUN.open=false;},(...v)=>s.statuses.push(v),()=>false,()=>false,stop,()=>{},()=>{},()=>s.calls.push('step'),true,{get:()=>s.raw,set:(_,v)=>{s.raw=v;s.calls.push('journal');},remove:()=>{s.raw=null;}},()=>false,{4:{cf:true}},50,50,[25,50,100],()=>{s.calls.push('legacy-resume');throw Error('legacy-resume');});
 return {h,RUN,OB,s};
}
check('valid preview starts',()=>{let {h,RUN,s}=host();h.relStart();assert.equal(RUN.phase,'opening');assert.deepEqual(s.calls,['step']);});
for(const [name,mut] of [
 ['other profile',({s,other})=>s.CURP=other],['same id replaced',({s,owner})=>s.CURP={id:owner.id}],['preview closed/replaced',({OB})=>OB.v2Preview=false],
 ['story changed',({OB})=>OB.commit.t='other'],['same story text changed',({OB})=>OB.commit.text='revised'],['run replaced',({RUN})=>RUN.id='other-run'],['consent revoked',({s})=>s.consent=false],
 ['dev context revoked',({s})=>s.context=false],['address changed',({RUN})=>RUN.queue=[{i:5}]],['plan changed',({RUN})=>RUN.plan=['5:Llimit:0']],['rerun',({RUN})=>RUN.rerun=true]
]) check(name+' refuses start and settlement',()=>{let a=host(mut);assert.equal(a.h.relStart(),false);assert.equal(a.RUN.saved,false);assert.deepEqual(a.s.calls,['close']);let b=host(mut);assert.equal(b.h.relCoolDown(),false);assert.deepEqual(b.s.calls,['close']);assert.equal(b.s.statuses[0][1],'fail');});
check('valid preview reaches settlement entry',()=>{let {h,s}=host();assert.throws(()=>h.relCoolDown(),/reached settlement/);assert.deepEqual(s.calls,['settle-entry']);});
check('legacy start unchanged',()=>{let {h,RUN,s}=host(({RUN,s})=>{RUN.v2Intent=null;s.consent=false;s.context=false;});h.relStart();assert.equal(RUN.phase,'opening');assert.deepEqual(s.calls,['step']);});
check('valid begin reaches welcome',()=>{let {h,RUN,s}=host();h.relBegin();assert.equal(RUN.phase,'welcome');assert.deepEqual(s.calls,['step']);});
check('stale begin refuses',()=>{let {h,s}=host(({s})=>s.consent=false);assert.equal(h.relBegin(),false);assert.deepEqual(s.calls,['close']);});
check('preview journal is tagged and not replayed',()=>{let {h,s}=host(({RUN})=>RUN.phase='run');h.relJournal();assert.equal(JSON.parse(s.raw).v2Preview,true);assert.equal(h.relResume(),false);assert(!s.calls.includes('legacy-resume'));assert.equal(s.raw,null);});
check('stale owner cannot journal to another profile',()=>{let {h,s}=host(({RUN,s,other})=>{RUN.phase='run';s.CURP=other;});h.relJournal();assert.equal(s.raw,null);});
check('legacy journal has original shape and reaches existing resume',()=>{let {h,s}=host(({RUN})=>{RUN.phase='run';RUN.v2Intent=null;});h.relJournal();assert(!Object.hasOwn(JSON.parse(s.raw),'v2Preview'));assert.throws(()=>h.relResume(),/legacy-resume/);});
check('actual V2 handoff and new pick reset are wired',()=>{assert(ob.includes('v2Preview:OB.v2Preview===true'));assert(src.includes('RUN.v2Intent=from&&from.v2Preview===true?'));});
new Function(src);new Function(ob);
console.log(count+' targeted checks passed. Browser/canonical acceptance not run.');
