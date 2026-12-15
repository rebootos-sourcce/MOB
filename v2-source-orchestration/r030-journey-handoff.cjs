'use strict';
// Real journey engine, simulated host save. Not browser or cross-tab acceptance.
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
const E=new Function('module','exports',fs.readFileSync('engine.js','utf8')+';return {journeyGiftIssue,journeyLog,journeyWalk,journeyBlank,JOURNEY_LOG_MAX};')({exports:{}},{});
const a=src.indexOf('function obV2HandOff('),b=src.indexOf('/* THE PREVIEW',a);assert(a>=0&&b>a);
function run(mode){
 let p={meter:{lines:0,unique:[]}},calls=0,failed=[];
 if(mode==='full')p.journey={...E.journeyBlank(),log:Array(E.JOURNEY_LOG_MAX).fill({})};
 if(mode==='existing')p.journey=E.journeyBlank();
 const before=JSON.stringify(p);
 const result=new Function('CURP','OB','obV2Stale','obV2Context','obJyFail','obSave','journeyGiftIssue','journeyLog','journeyWalk',src.slice(a,b)+";return obHandOff({lines:10,addrs:[46]},'onboarding',null);")(p,{v2Preview:mode!=='legacy'},()=>false,()=>mode!=='stale',x=>failed.push(x),()=>{calls++;if(mode==='throw')throw Error('save');return mode==='success'||mode==='existing';},E.journeyGiftIssue,E.journeyLog,E.journeyWalk);
 return {result,calls,same:JSON.stringify(p)===before,log:p.journey?.log.length,step:p.journey?.walk?.step,failed};
}
let n=0;
for(const mode of ['failed','throw','full','stale','success','existing','legacy']){
 const x=run(mode);
 if(['failed','throw','full','stale'].includes(mode)){assert.equal(x.same,true,mode);assert.equal(x.result,false,mode);}
 if(['full','stale'].includes(mode))assert.equal(x.calls,0,mode);
 if(['success','existing'].includes(mode)){assert.equal(x.result,true,mode);assert.equal(x.calls,1,mode);assert.equal(x.log,2,mode);assert.equal(x.step,'release',mode);}
 if(mode==='legacy'){assert.equal(x.same,false);assert.equal(x.result,false);}
 n++;
}
console.log(n+' R030 journey rollback cases passed (actual engine, simulated host)');
