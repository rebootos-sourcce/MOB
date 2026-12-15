'use strict';
// Real journey engine, simulated consent/save host. No browser acceptance.
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
const E=new Function('module','exports',fs.readFileSync('engine.js','utf8')+';return {journeyLog,journeyBlank,JOURNEY_LOG_MAX};')({exports:{}},{});
const a=src.indexOf('function obCommit()'),b=src.indexOf('/* an answer redraws',a);assert(a>=0&&b>a);
function run(mode){
 const ent={t:'T',text:'story'},p={story:{entries:[ent]}};
 if(mode==='existing'){ent.ob={yes:[99]};p.journey=E.journeyBlank();}
 if(mode==='full'||mode==='second-full')p.journey={...E.journeyBlank(),log:Array(E.JOURNEY_LOG_MAX-(mode==='second-full'?1:0)).fill({})};
 const before=JSON.stringify(p),oldJourney=p.journey,oldOb=ent.ob;
 let calls=0,active=true;const OB={v2Preview:mode!=='legacy',rec:true,text:'story',fixes:[],pick:null,feel:null,place:null},receipt={ok:true,saved:true,t:'T',text:'story'};
 new Function('OB','CURP','obV2Stale','obV2Context','parseStory','stCommit','obYes','obNo','obJy','pSave','obJyFail','obRender','status','var ST_TEXT,ST_PARSED,ST_OWN;'+src.slice(a,b)+';obCommit();')(OB,p,()=>false,()=>active,x=>x,()=>receipt,()=>[{i:46}],()=>[{i:47}],(type,ref,d)=>{if(mode==='logthrow')throw Error('log');const out=E.journeyLog(p,type,ref,d);if(mode==='stale')active=false;return out.ok;},()=>{calls++;if(mode==='throw')throw Error('save');return mode==='success';},()=>{},()=>{},()=>{});
 return {calls,answersSaved:receipt.answersSaved,same:JSON.stringify(p)===before,journeyIdentity:p.journey===oldJourney,obIdentity:ent.ob===oldOb,log:p.journey?.log.length,yes:ent.ob?.yes};
}
let n=0;for(const mode of ['failed','throw','existing','full','second-full','logthrow','stale','success','legacy']){
 const x=run(mode);
 if(['failed','throw','existing','full','second-full','logthrow','stale'].includes(mode)){assert(x.same&&x.journeyIdentity&&x.obIdentity,mode);assert.equal(x.answersSaved,false,mode);}
 if(['full','second-full','logthrow','stale'].includes(mode))assert.equal(x.calls,0,mode);
 if(mode==='success')assert(x.answersSaved&&x.calls===1&&x.log===2&&x.yes[0]===46,mode);
 if(mode==='legacy')assert(!x.same&&x.calls===1&&x.log===2,mode);
 n++;
}
console.log(n+' R031 consent log rollback cases passed (actual engine, simulated host)');
