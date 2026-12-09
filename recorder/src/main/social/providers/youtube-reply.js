'use strict';
// A claimed durable job is required. This module is not exposed over IPC.
// No implicit retry or redirect of a reply to a different parent.
const {accountKey,commentKey,capability}=require('../../../shared/social-contract');
const BASE='https://youtube.googleapis.com/youtube/v3/';
function createYouTubeReplyDispatcher({fetchImpl,accessToken,account,manifest,outbox}){
 if(typeof fetchImpl!=='function'||typeof accessToken!=='string'||!accessToken||account?.platform!=='youtube'||!outbox||capability(manifest,'reply')!=='supported')throw Error('Authorized reply transport required');
 const expected=accountKey(account);
 async function request(resource,params,{body,signal}={}){
  const url=new URL(resource,BASE);
  for(const [k,v] of Object.entries(params))url.searchParams.set(k,v);
  const res=await fetchImpl(url.href,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+accessToken,Accept:'application/json',...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{}),redirect:'error',signal});
  if(!res.ok)throw Error('YouTube request failed: HTTP '+res.status);
  return res.json();
 }
 async function send(jobId,{signal}={}){
  // Claim includes durable approval, latest draft, capability, and expiry.
  const claimed=await outbox.claim(account,jobId);
  if(!claimed)return {state:'not_claimed'};
  const {intent,postId,commentId}=claimed;
  let remoteId;
  try{
   if(intent.operation!=='reply'||intent.accountKey!==expected||intent.targetKey!==commentKey(account,postId,commentId)||typeof intent.text!=='string'||!intent.text.trim())throw Error('Claim identity mismatch');
   const own=await request('channels',{part:'id',mine:'true'},{signal});
   if(!own.items?.some(c=>c.id===account.accountId))throw Error('Account mismatch');
   const video=await request('videos',{part:'snippet',id:postId},{signal});
   if(!video.items?.some(v=>v.id===postId&&v.snippet?.channelId===account.accountId))throw Error('Video not owned');
   const target=await request('comments',{part:'snippet',id:commentId,textFormat:'plainText'},{signal});
   const parent=target.items?.find(c=>c.id===commentId)?.snippet;
   if(!parent||parent.videoId!==postId||parent.parentId)throw Error('Top-level target not available');
   // Recheck cancellation before the sole POST attempt.
   signal?.throwIfAborted();
   const result=await request('comments',{part:'snippet'},{signal,body:{snippet:{parentId:commentId,textOriginal:intent.text}}});
   if(typeof result.id!=='string'||!result.id||result.snippet?.parentId!==commentId||result.snippet?.authorChannelId?.value!==account.accountId)throw Error('Unconfirmed reply receipt');
   const receipt=await request('comments',{part:'snippet',id:result.id,textFormat:'plainText'},{signal});
   const confirmed=receipt.items?.find(c=>c.id===result.id)?.snippet;
   if(!confirmed||confirmed.parentId!==commentId||confirmed.authorChannelId?.value!==account.accountId||confirmed.textOriginal!==intent.text)throw Error('Reply readback not confirmed');
   remoteId=result.id;
  }catch(_){
   // Even a preflight error is conservatively held here; no retry or
   // different target without a new explicit approval/reconciliation.
   return outbox.finish(account,jobId,{state:'unknown'});
  }
  return outbox.finish(account,jobId,{state:'sent',remoteId});
 }
 return {send};
}
module.exports={createYouTubeReplyDispatcher};
