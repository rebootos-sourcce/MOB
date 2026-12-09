'use strict';
// Atune Studio social record and approval contract. Pure helpers only; NOT an auth or persistence boundary. Provider I/O, server-owned identity, durable approval and idempotency remain separate gates.
const PLATFORMS=Object.freeze(["youtube","instagram","facebook","linkedin","tiktok","x"]);
const OPERATIONS=Object.freeze(["publish","listPosts","listComments","listReplies","reply","moderate","insights"]);
function requiredString(value,name,max=512){
  if(typeof value!=="string"||value.length===0||value.trim()!==value||value.length>max||Array.from(value).some(char => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127)) throw new TypeError(`invalid ${name}`);
  return value;
}

function accountKey(account){
  if(!account||!PLATFORMS.includes(account.platform)) throw new TypeError("unsupported platform");
  return JSON.stringify([requiredString(account.ownerId,"ownerId"),account.platform,requiredString(account.accountId,"accountId")]);
}

function postKey(account,remotePostId){
  return JSON.stringify([accountKey(account),requiredString(remotePostId,"remotePostId")]);
}

function commentKey(account,remotePostId,remoteCommentId){
  return JSON.stringify([postKey(account,remotePostId),requiredString(remoteCommentId,"remoteCommentId")]);
}

function normalizedComment(account,input){
  if(!input||typeof input!=="object") throw new TypeError("invalid comment");
  const key=commentKey(account,input.remotePostId,input.remoteCommentId);
  if(typeof input.text!=="string"||input.text.length>100000) throw new TypeError("invalid comment text");
  const updatedAt=Date.parse(input.updatedAt);
  if(typeof input.updatedAt!=="string"||!Number.isFinite(updatedAt)) throw new TypeError("invalid updatedAt");
  const parentId=input.parentId==null?null:requiredString(input.parentId,"parentId");
  if(parentId===input.remoteCommentId) throw new TypeError("self parent");
  if(input.deleted!==undefined&&typeof input.deleted!=="boolean") throw new TypeError("invalid deleted flag");
  return Object.freeze({key,accountKey:accountKey(account),remotePostId:input.remotePostId,remoteCommentId:input.remoteCommentId,parentId,text:input.deleted?"":input.text,updatedAt:new Date(updatedAt).toISOString(),deleted:input.deleted===true});
}

function mergeComments(account,existing,incoming){
  const expected=accountKey(account);
  const out=new Map();
  function merge(record){
    if(record.accountKey!==expected) throw new Error("account mismatch");
    const clean=normalizedComment(account,record);
    if(clean.key!==record.key) throw new Error("invalid record identity");
    const prior=out.get(clean.key);
    if(!prior||clean.updatedAt>prior.updatedAt){out.set(clean.key,clean);return;}
    if(clean.updatedAt===prior.updatedAt){
      if(clean.deleted&&!prior.deleted)out.set(clean.key,clean);
      else if(!clean.deleted&&!prior.deleted&&JSON.stringify(clean)!==JSON.stringify(prior))throw new Error("ambiguous comment version; reconcile");
    }
  }
  for(const r of existing)merge(r);
  for(const r of incoming)merge(normalizedComment(account,r));
  return [...out.values()].sort((a,b)=>a.key<b.key?-1:a.key>b.key?1:0);
}

function capability(manifest,operation){
  if(!OPERATIONS.includes(operation)) throw new TypeError("unknown operation");
  const state=manifest&&Object.hasOwn(manifest,operation)?manifest[operation]:"unverified";
  if(!["supported","unsupported","approval_required","unverified"].includes(state))throw new TypeError("invalid capability state");
  return state;
}

function replyIntent(account,request){
  if(!request||typeof request.text!=="string"||request.text.trim().length===0||request.text.length>10000)throw new TypeError("invalid reply text");
  return Object.freeze({operation:"reply",accountKey:accountKey(account),targetKey:commentKey(account,request.remotePostId,request.remoteCommentId),draftId:requiredString(request.draftId,"draftId"),version:requiredString(request.version,"version"),text:request.text});
}

function validateReplyApproval(intent,approval,manifest){
  if(capability(manifest,"reply")!=="supported")throw new Error("reply capability unavailable");
  if(!approval||approval.approved!==true||!intent||intent.operation!=="reply")throw new Error("explicit approval required");
  for(const k of ["operation","accountKey","targetKey","draftId","version","text"])if(typeof intent[k]!=="string"||intent[k]!==approval[k])throw new Error("approval mismatch");
  return true;
}
module.exports={accountKey,postKey,commentKey,normalizedComment,mergeComments,capability,replyIntent,validateReplyApproval};
