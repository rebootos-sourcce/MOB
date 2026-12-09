'use strict';
// Trusted main-process orchestration only. The provider and source factories
// must be constructed by the authorized service, not supplied by a renderer.
const crypto=require('node:crypto');
const {accountKey}=require('../../shared/social-contract');
const {publishIntent}=require('./providers/youtube-upload');
const CHUNK=8*1024*1024;
const digest=intent=>crypto.createHash('sha256').update(JSON.stringify(intent)).digest('hex');
function createPublishDispatcher({outbox,sessionVault,openVerifiedAsset,protocolFor,stillAuthorized}){
 if(!outbox||!sessionVault||typeof openVerifiedAsset!=='function'||typeof protocolFor!=='function'||typeof stillAuthorized!=='function')throw Error('Publication dependencies missing');
 const active=new Set();
 async function dispatch(account,jobId,{signal,onProgress=()=>{}}={}){
  const key=JSON.stringify([accountKey(account),jobId]);
  if(active.has(key))throw Error('Publication already running');
  active.add(key);
  let claim,asset,remoteId=null,finalized=false;
  try{
   signal?.throwIfAborted();
   claim=await outbox.claim(account,jobId);
   if(!claim)return {state:'not_claimed'};
   const intent=publishIntent(account,claim.intent),payloadDigest=digest(intent);
   const check=async()=>{
    signal?.throwIfAborted();
    if(!await stillAuthorized(account))throw Error('Publication authorization unavailable');
   };
   await check();
   asset=await openVerifiedAsset(account,intent);
   if(!asset||asset.sha256!==intent.sha256||asset.bytes!==intent.bytes||asset.version!==intent.version)throw Error('Approved media identity changed');
   const protocol=await protocolFor(account);
   // A claimed job may only start one fresh session. If a checkpoint
   // exists, refuse fresh dispatch; reconciliation must explicitly handle it.
   if(sessionVault.read(account,jobId,payloadDigest))throw Error('Existing upload checkpoint requires reconciliation');
   await check();
   const started=await protocol.begin(intent,claim.approval,{signal});
   const session=started.session;
   const checkpoint=offset=>sessionVault.save(account,jobId,{session,offset,bytes:intent.bytes,payloadDigest});
   checkpoint(0);
   let offset=0;
   while(offset<intent.bytes){
    await check();
    const count=Math.min(CHUNK,intent.bytes-offset),chunk=await asset.read(offset,count);
    if(!Buffer.isBuffer(chunk)||chunk.length!==count)throw Error('Approved media read incomplete');
    await check();
    const result=await protocol.putChunk(intent,claim.approval,session,offset,chunk,{signal});
    if(result.state==='uploaded'){
     if(offset+count!==intent.bytes||typeof result.remoteId!=='string'||!result.remoteId||result.privacy!==intent.privacy)throw Error('Unexpected provider completion');
     remoteId=result.remoteId;
     await outbox.finish(account,jobId,{state:'sent',remoteId});finalized=true;
     try{sessionVault.clear(account,jobId);}catch(_){}
     try{onProgress({bytes:intent.bytes,total:intent.bytes});}catch(_){}
     return {state:'sent',remoteId};
    }
    if(result.state!=='incomplete'||!Number.isSafeInteger(result.nextOffset)||result.nextOffset<=offset||result.nextOffset>offset+count||result.nextOffset>=intent.bytes)throw Error('Provider progress uncertain');
    offset=result.nextOffset;checkpoint(offset);
    try{onProgress({bytes:offset,total:intent.bytes});}catch(_){}
   }
   throw Error('Missing verified upload receipt');
  }catch(_){
   // An interrupted request is NOT safe to retry from scratch. Persist
   // uncertainty and retain the checkpoint for read-only reconciliation.
   if(claim&&!finalized){
    try{await outbox.finish(account,jobId,{state:'unknown'});}catch(_){return {state:'persistence_uncertain'};}
    return {state:'unknown'};
   }
   if(!claim)return {state:'not_claimed_or_unavailable'};
   return {state:'sent',remoteId};
  }finally{
   if(asset)try{await asset.close();}catch(_){}
   active.delete(key);
  }
 }
 // Query only. Never initiate a fresh session or retransmit media for
 // ambiguous jobs, including expired sessions and incomplete remote bytes.
 async function reconcile(account,jobId,{signal}={}){
  const key=JSON.stringify([accountKey(account),jobId]);
  if(active.has(key))throw Error('Publication already running');
  active.add(key);
  try{
   signal?.throwIfAborted();
   if(!await stillAuthorized(account))return {state:'unknown',reason:'authorization_unavailable'};
   const saved=outbox.unknown(account,jobId);
   if(!saved)return {state:'not_unknown'};
   const intent=publishIntent(account,saved.intent);
   if(digest(intent)!==saved.payloadDigest)throw Error('Approval digest mismatch');
   const checkpoint=sessionVault.read(account,jobId,saved.payloadDigest);
   if(!checkpoint||checkpoint.bytes!==intent.bytes)return {state:'unknown',reason:'checkpoint_unavailable'};
   const protocol=await protocolFor(account);
   signal?.throwIfAborted();
   const receipt=await protocol.query(intent,saved.approval,checkpoint.session,{signal});
   if(receipt.state!=='uploaded'||receipt.privacy!==intent.privacy||typeof receipt.remoteId!=='string'||!receipt.remoteId)return {state:'unknown',reason:receipt.state==='expired'?'session_expired':'remote_unconfirmed'};
   signal?.throwIfAborted();
   if(!await stillAuthorized(account))return {state:'unknown',reason:'authorization_unavailable'};
   await outbox.confirmUnknown(account,jobId,{remoteId:receipt.remoteId,payloadDigest:saved.payloadDigest});
   try{sessionVault.clear(account,jobId);}catch(_){}
   return {state:'sent',remoteId:receipt.remoteId};
  }catch(_){return {state:'unknown',reason:'reconciliation_unconfirmed'};}
  finally{active.delete(key);}
 }
 return {dispatch,reconcile};
}
module.exports={createPublishDispatcher,CHUNK};
