'use strict';
// Run only after R020 and R019 Release patches have been applied in a disposable worktree.
const fs=require('node:fs'), assert=require('node:assert/strict');
const cut=(path,start,end)=>{
 const s=fs.readFileSync(path,'utf8'), i=s.indexOf(start), j=s.indexOf(end,i);
 assert(i>=0&&j>i,path+' source seam');return s.slice(i,j).trim();
};
const ob=cut('atuned_src/ui/onboard.js','function obCommit()','/* an answer redraws');
const rel=cut('atuned_src/ui/release.js','function relAnswer(k)','/* Skip:');
let passed=0;
function run({preview=true,saved=true,answer=true,throws=false,existing=false,wrong=false,duplicate=false,enabled=true}={}){
 const ent={t:'T',text:'story'},prior={yes:[99]};
 if(existing)ent.ob=prior;
 const owner={story:{entries:duplicate?[ent,{...ent}]:[ent]}};
 const st={ok:true,t:wrong?'other':'T',text:'story',saved};
 const OB={text:'story',v2Preview:preview,fixes:[],rec:false};
 let calls=0;
 new Function('OB','CURP','parseStory','stCommit','obYes','obNo','obV2Enabled','pSave','obJyFail','obRender','status',
 'var ST_TEXT,ST_PARSED,ST_OWN;'+ob+'\nobCommit();')(OB,owner,x=>x,()=>st,()=>[{i:46}],()=>[],()=>enabled,
 ()=>{calls++;if(throws)throw Error('save');return answer;},()=>{},()=>{},()=>{});
 return {ent,prior,calls,OB};
}
function check(name,ok){assert(ok,name);passed++;console.log('PASS',name);}
let q=run({answer:false});check('V2 refused answer rolls back new confirmation',!Object.hasOwn(q.ent,'ob')&&q.calls===1&&!q.OB.commit.answersSaved);
q=run({answer:false,existing:true});check('V2 refused answer restores previous confirmation',q.ent.ob===q.prior);
q=run({throws:true});check('V2 throwing save restores previous state',!Object.hasOwn(q.ent,'ob')&&!q.OB.commit.answersSaved);
q=run({saved:false});check('V2 refuses answer when story save failed',q.calls===0&&!Object.hasOwn(q.ent,'ob'));
q=run({enabled:false});check('V2 refuses answer when preview context revoked',q.calls===0&&!Object.hasOwn(q.ent,'ob'));
q=run();check('V2 successful answer retained',q.calls===1&&q.OB.commit.answersSaved&&q.ent.ob.yes[0]===46);
q=run({preview:false,saved:false,answer:false});check('V1 offline confirmation remains session-only as before',q.calls===1&&q.ent.ob.yes[0]===46);
q=run({duplicate:true});check('ambiguous story identity refused',q.calls===0&&!Object.hasOwn(q.ent,'ob'));
q=run({wrong:true});check('wrong story identity refused',q.calls===0&&!Object.hasOwn(q.ent,'ob'));
for(const mode of ['ok','false','throw'])for(const hit of [true,false]){
 const p={practice:{old:1}};if(hit)p.relhit={old:2};
 const RUN={ask:true,queue:[{i:46}],id:'r',open:false};let checkpoints=0;
 const result=new Function('RUN','CURP','releaseVerify','relOutcome','pSave','status','authFunnelCheckpoint',rel+"\nreturn relAnswer('same');")
 (RUN,p,()=>({ok:true,P:{changed:1},ids:[46]}),()=>{p.relhit={new:2}},()=>{if(mode==='throw')throw Error('save');return mode==='ok';},()=>{},()=>checkpoints++);
 check('Release '+mode+' prior hit '+hit,mode==='ok'?(result&&p.practice.changed===1&&checkpoints===1):
 (!result&&p.practice.old===1&&(hit?p.relhit.old===2:!Object.hasOwn(p,'relhit'))&&checkpoints===0));
}
console.log(passed+' source-seam simulated-host checks passed; not browser acceptance.');
