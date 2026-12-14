'use strict';
// Ephemeral host-owned ticket, not persisted or model-visible. A ticket
// identifies precisely the proposal presented and the session that saw it.
// The host still owns trusted gesture, authorization, CAS and persistence.
function revisionTicket(H,P,req,B,E){
 const no=reason=>({ok:false,reason});
 try{
  const s=H.snapshot();if(!s||s.own!==true||!s.profileId||s.session==null||s.revision==null||JSON.stringify(s.practice)!==JSON.stringify(P))return no('snapshot_mismatch');
  const x=B.reviseAfterMiss(P,req,E);if(!x.ok)return x;
  const proposed=JSON.stringify(x.practice),base=JSON.stringify(P),profile=s.profileId,session=s.session,revision=s.revision;
  const context=Object.freeze({ritualId:req.ritualId,classification:req.classification,adaptation:req.adaptation,version:req.expectedVersion+1});
  let consumed=false;
  return {ok:true,status:'display_proposal',practice:JSON.parse(proposed),accept(gesture,now){
   if(consumed)return no('ticket_consumed');
   const current=H.snapshot();
   if(!current||current.own!==true||current.profileId!==profile||current.session!==session||current.revision!==revision||JSON.stringify(current.practice)!==base)return no('stale_snapshot');
   if(!H.confirmDisplayed(gesture,{profile,session,revision,context,proposed}))return no('selection_required');
   const r=B.acceptRevision(JSON.parse(proposed),{...context,explicit:true,now},E);
   if(!r.ok)return r;
   consumed=true;
   return {ok:true,status:'candidate_only',practice:r.practice,writeAuthority:'NONE'};
  }};
 }catch(_){return no('ticket_refused');}
}
function tests(E,B){
 const t='2026-12-14T12:00:00.000Z';let P=E.blankProfile('fixture').practice,n=0;
 const ck=(v,s)=>{if(!v)throw Error(s);n++};
 const go=(act,args,at=t)=>{const r=E.practiceDo(P,act,args,at);if(!r.ok)throw Error(act+JSON.stringify(r.errs));P=r.P};
 go('protocol_add',{id:'timed',class:'behavior',target_patterns:['addr:46'],steps:[{type:'timer',instruction:'Practice speaking',duration:{value:2,unit:'min'}}],generated_by:{system:'test',model_version:'0'}});
 go('protocol_accept',{id:'timed'});go('ritual_create',{id:'rt',protocol_id:'timed',title:'Timed practice'});
 for(let i=1;i<=3;i++){let at='2026-12-0'+i+'T12:00:00.000Z';go('event_schedule',{id:'mt'+i,ritual_id:'rt',scheduled_at:at},at);go('event_move',{id:'mt'+i,to:'missed'},t)}
 const req={explicit:true,ritualId:'rt',classification:'too_long',adaptation:'shorten',expectedVersion:1,duration:1,unit:'min',now:t};
 const f=()=>{let s={own:true,profileId:'p',session:{},revision:1,practice:P};return {s,H:{snapshot:()=>s,confirmDisplayed:(g,details)=>g==='yes'&&details.context.classification==='too_long'}}};
 let x=f(),ticket=revisionTicket(x.H,P,req,B,E);ck(ticket.ok,'proposal');
 ck(!ticket.accept('no',t).ok,'explicit gesture');
 const original=JSON.stringify(P),history=JSON.stringify(P.practice_events),old=JSON.stringify(P.protocols[0]);
 ticket.practice.protocol_steps.find(y=>y.duration.value===1).duration.value=99;
 let a=ticket.accept('yes',t);ck(a.ok,'accept exact captured proposal');ck(a.practice.protocol_steps.some(y=>y.duration.value===1)&&!a.practice.protocol_steps.some(y=>y.duration.value===99),'display copy cannot mutate ticket');
 ck(JSON.stringify(a.practice.practice_events)===history,'historical events unchanged');
 ck(JSON.stringify(a.practice.protocols[0])===old,'historical protocol unchanged');
 ck(JSON.stringify(P)===original,'no mutation');ck(!ticket.accept('yes',t).ok,'one use');
 x=f();ticket=revisionTicket(x.H,P,req,B,E);x.s.revision++;ck(!ticket.accept('yes',t).ok,'revision change');
 x=f();ticket=revisionTicket(x.H,P,req,B,E);x.s.session={};ck(!ticket.accept('yes',t).ok,'session change');
 x=f();ticket=revisionTicket(x.H,P,req,B,E);x.s.profileId='other';ck(!ticket.accept('yes',t).ok,'profile change');
 x=f();ticket=revisionTicket(x.H,P,req,B,E);x.s.practice={...P,log:[]};ck(!ticket.accept('yes',t).ok,'content changed');
 x=f();x.s.own=false;ck(!revisionTicket(x.H,P,req,B,E).ok,'not own');
 return {passed:n,failed:0};
}
module.exports={revisionTicket,tests};
if(require.main===module){const fs=require('node:fs'),m={exports:{}};new Function('module','exports',fs.readFileSync(process.env.ENGINE||'engine.js','utf8')+'\nObject.assign(module.exports,{practiceMissRead,practiceInvestigate});')(m,m.exports);console.log(tests(m.exports,require('./becoming-handoff.cjs')));}
