'use strict';
// Existing practice engine owns transitions. Classification must originate
// from the person; acceptance is a separate trusted host gesture.
function progression(P,ritualId,classification,E){
 const no=reason=>({ok:false,reason});
 try{
  const m=E.practiceMissRead(P,ritualId);
  if(!m||m.stage!=='investigate')return no('investigation_not_due');
  if(classification==null)return {ok:true,status:'ask_user',run:m.run,writeAuthority:'NONE'};
  const r=E.practiceInvestigate(classification);
  if(!r.ok||r.decided_by!=='user')return no('classification_refused');
  return {ok:true,status:'proposed',ritualId,classification,options:r.proposals.map(x=>x.adaptation),writeAuthority:'NONE'};
 }catch(_){return no('practice_read_failed');}
}
function acceptProgression(P,selection,E,now){
 if(!selection||selection.explicit!==true)return {ok:false,reason:'selection_required'};
 const q=progression(P,selection.ritualId,selection.classification,E);
 if(!q.ok||q.status!=='proposed'||!q.options.includes(selection.adaptation))return {ok:false,reason:'stale_or_unoffered'};
 const r=E.practiceDo(P,'adapt',{ritual_id:selection.ritualId,classification:selection.classification,adaptation:selection.adaptation},now);
 if(!r.ok)return {ok:false,reason:'engine_refused'};
 return {ok:true,status:'candidate_only',practice:r.P,writeAuthority:'NONE',requiresRevision:selection.adaptation!=='pause'};
}
function progressionTests(E){
 const t='2026-12-14T12:00:00.000Z';let P=E.blankProfile('V2 test').practice,n=0;
 const ck=(x,s)=>{if(!x)throw Error(s);n++};
 const go=(act,args,at=t)=>{const r=E.practiceDo(P,act,args,at);if(!r.ok)throw Error(act+JSON.stringify(r.errs));P=r.P};
 go('protocol_add',{id:'p1',class:'release',target_patterns:['addr:46'],steps:[{type:'release',instruction:'Practice'}],generated_by:{system:'test',model_version:'0'}});
 go('protocol_accept',{id:'p1'});go('ritual_create',{id:'r1',protocol_id:'p1',title:'Practice'});
 ck(!progression(P,'r1',null,E).ok,'no missed event');
 for(let i=1;i<=3;i++){const at='2026-12-0'+i+'T12:00:00.000Z';go('event_schedule',{id:'e'+i,ritual_id:'r1',scheduled_at:at},at);go('event_move',{id:'e'+i,to:'missed'},t)}
 ck(progression(P,'r1',null,E).status==='ask_user','three misses ask');
 ck(!progression(P,'r1','lazy',E).ok,'no motivation judgment');
 ck(progression(P,'r1','too_long',E).options.includes('shorten'),'existing recommendation');
 const sel={explicit:true,ritualId:'r1',classification:'too_long',adaptation:'shorten'},before=JSON.stringify(P);
 ck(!acceptProgression(P,{...sel,explicit:false},E,t).ok,'no consent');
 ck(!acceptProgression(P,{...sel,adaptation:'pause'},E,t).ok,'unoffered');
 const out=acceptProgression(P,sel,E,t);
 ck(out.ok&&out.requiresRevision,'nonpause revision pending');
 ck(JSON.stringify(P)===before,'no mutation');
 ck(out.practice.evidence.length===0&&out.practice.outcomes.length===0,'no outcomes');
 ck(!acceptProgression(out.practice,sel,E,t).ok,'repeat stale');
 const pause=acceptProgression(P,{...sel,classification:'goal_changed',adaptation:'pause'},E,t);
 ck(pause.ok&&pause.practice.rituals[0].active===false&&!pause.requiresRevision,'explicit pause');
 return {passed:n,failed:0};
}
module.exports={progression,acceptProgression,progressionTests};
if(require.main===module){const fs=require('node:fs'),m={exports:{}};new Function('module','exports',fs.readFileSync(process.env.ENGINE||'engine.js','utf8')+'\nObject.assign(module.exports,{practiceMissRead,practiceInvestigate});')(m,m.exports);console.log(progressionTests(m.exports));}
