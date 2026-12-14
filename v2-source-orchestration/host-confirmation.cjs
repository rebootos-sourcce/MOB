'use strict';
// Isolated P01 candidate. Host must supply trusted UI selection, own-profile
// snapshot and atomic compare-and-save; no browser writer is implemented.
function confirmAddress(handle,H,E,preflight){
 const no=reason=>({ok:false,reason});
 try{
  const s=H.readOwnSnapshot(),a=H.resolveExplicitSelection(handle);
  if(!s||!a||!s.profile||s.profile.id!==a.profileId||s.revision!==a.revision||s.saved!==true)return no('stale_or_unauthorized');
  const p=JSON.parse(JSON.stringify(s.profile)),ids=E.traceStoryIds(p),entries=p.story.entries;
  const i=ids.indexOf(a.storyId),e=entries[i];
  if(i<0||ids.filter(x=>x===a.storyId).length!==1||!e||e.text!==a.storyText||entries.filter(x=>x.t===e.t).length!==1||E.srcSafe(e.text))return no('story_changed_or_held');
  if(!Number.isSafeInteger(a.patternId)||a.patternId<0||!['release','becoming'].includes(a.objective))return no('invalid_selection');
  const req=q=>({profile:q,activeProfileId:p.id,authorized:true,userSelected:true,saved:true,storyId:a.storyId,patternId:a.patternId,objective:a.objective});
  const prior=preflight(req(p),E);
  if(prior.ok)return {ok:true,status:'already_confirmed',writeAuthority:'NONE'};
  if(prior.reason!=='exact_pattern_confirmation_required')return no(prior.reason);
  const ed=E.traceEditAdd(p,{type:'story',id:a.storyId},'supports',{type:'pattern',id:String(a.patternId)},'user_confirmed',a.now);
  if(!ed.ok)return no('trace_refused');
  const v=E.validateProfile({...p,trace:ed.trace});
  if(!v.ok)return no('profile_refused');
  if(!preflight(req(v.profile),E).ok)return no('confirmation_not_current');
  const receipt=H.compareAndSave({profileId:p.id,revision:s.revision,profile:v.profile});
  if(!receipt||receipt.ok!==true||receipt.profileId!==p.id||receipt.previousRevision!==s.revision||receipt.revision===s.revision||receipt.revision==null)return no('save_not_verified');
  return {ok:true,status:'confirmed_saved',writeAuthority:'NONE',revision:receipt.revision};
 }catch(_){return no('host_or_engine_failed');}
}
function hostTests(E,pf){
 const t='2026-12-14T12:00:00.000Z';let n=0;const ck=(x,s)=>{if(!x)throw Error(s);n++};
 const fixture=()=>{let p=E.blankProfile('V2 test');p.id='p1';p.story.entries=[{t,text:'I feel ashamed when I speak up at work.',imprints:3,bands:{}}];const v=E.validateProfile(p);if(!v.ok)throw Error(v.errs);let state=v.profile,rev=1,writes=0;const a={profileId:'p1',revision:1,storyId:t,storyText:state.story.entries[0].text,patternId:46,objective:'release',now:t};const h={readOwnSnapshot:()=>({profile:state,revision:rev,saved:true}),resolveExplicitSelection:x=>x==='gesture'?a:null,compareAndSave:x=>{if(x.revision!==rev||x.profileId!==state.id)return {ok:false};state=x.profile;const old=rev++;writes++;return {ok:true,profileId:state.id,previousRevision:old,revision:rev}}};return {a,h,state:()=>state,writes:()=>writes,advance:()=>rev++}};
 const run=(f,h='gesture')=>confirmAddress(h,f.h,E,pf);
 let f=fixture(),before=JSON.stringify(f.state());
 ck(run(f,'bad').reason==='stale_or_unauthorized','untrusted handle');ck(JSON.stringify(f.state())===before,'no mutation');
 ck(run(f).status==='confirmed_saved','save');ck(f.writes()===1,'one write');f.a.revision=2;ck(run(f).status==='already_confirmed'&&f.writes()===1,'repeat idempotent');
 f=fixture();f.advance();ck(!run(f).ok&&f.writes()===0,'stale revision');
 f=fixture();f.a.storyText='other';ck(!run(f).ok,'changed story');
 f=fixture();f.a.profileId='other';ck(!run(f).ok,'cross profile');
 f=fixture();f.h.compareAndSave=()=>({ok:false});before=JSON.stringify(f.state());ck(run(f).reason==='save_not_verified'&&JSON.stringify(f.state())===before,'refused save');
 f=fixture();f.a.patternId=999999;ck(!run(f).ok,'unknown pattern');
 f=fixture();f.state().story.entries[0].ob={no:[46]};ck(!run(f).ok,'explicit no');
 return {passed:n,failed:0};
}
module.exports={confirmAddress,hostTests};
if(require.main===module){const fs=require('node:fs'),m={exports:{}};new Function('module','exports',fs.readFileSync(process.env.ENGINE||'engine.js','utf8')+'\nObject.assign(module.exports,{traceStorySupportReadEdges,srcSafe});')(m,m.exports);console.log(hostTests(m.exports,require('./preflight.cjs').preflight));}
