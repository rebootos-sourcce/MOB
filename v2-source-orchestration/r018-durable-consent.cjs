'use strict';
// Read-only V2 adapter for the real pPersist store shape (source.profiles).
// Existing preflight still decides exact canonical evidence. No writes or lock.
// A receipt must be rechecked before a separately authorized mutation.
function readReceipt(req,readBytes,engine,preflight){
 const no=reason=>({ok:false,reason});
 if(!req||req.authorized!==true||req.userSelected!==true||req.storySaved!==true||req.answersSaved!==true)return no('save_or_selection_unverified');
 if(typeof req.profileId!=='string'||req.profileId!==req.activeProfileId||!req.profileId||typeof req.storyId!=='string'||!req.storyId||typeof req.text!=='string'||!req.text.trim())return no('context_mismatch');
 try{
  const bytes=readBytes(), list=JSON.parse(bytes);
  if(!Array.isArray(list))return no('store_invalid');
  const rows=list.filter(x=>x&&x.id===req.profileId);
  if(rows.length!==1)return no('profile_not_unique');
  const v=engine.validateProfile(rows[0],{stored:true});
  if(!v.ok)return no('profile_invalid');
  const p=v.profile, es=(p.story&&p.story.entries)||[];
  const found=es.filter(x=>x&&x.t===req.storyId);
  if(found.length!==1||found[0].text!==req.text)return no('story_not_current');
  // Exact confirmation may be an onboarding answer or an existing stored trace edge.
  // Preflight checks current filtered graph provenance for both on this durable profile.
  const checked=preflight({profile:p,activeProfileId:req.profileId,authorized:true,userSelected:true,saved:true,storyId:req.storyId,patternId:req.patternId,objective:req.objective},engine);
  if(!checked.ok)return checked;
  if(readBytes()!==bytes)return no('store_changed');
  return {...checked,receipt:'observed_durable_snapshot',writeAuthority:'NONE'};
 }catch(e){return no('store_read_failed');}
}
module.exports={readReceipt};
