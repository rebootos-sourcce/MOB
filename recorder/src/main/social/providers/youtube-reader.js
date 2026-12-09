'use strict';
// Video comments only. No live network is initiated unless an authorized
// main-process caller explicitly supplies a transport and access token.
// Community posts are a separate, approval-limited provider capability.
const {accountKey,capability,normalizedComment,mergeComments}=require('../../../shared/social-contract');
const BASE='https://youtube.googleapis.com/youtube/v3/';
class YouTubeReadError extends Error{
 constructor(kind,status){super('YouTube read failed: '+kind);this.name='YouTubeReadError';this.kind=kind;this.status=status;}
}
function id(value){
 if(typeof value!=='string'||!value||value.length>512||value.trim()!==value)throw Error('invalid provider identity');
 return value;
}
function normalize(account,videoId,item,parentId=null){
 if(!item||!item.snippet)throw Error('invalid comment resource');
 const s=item.snippet;
 if(s.videoId&&s.videoId!==videoId)throw Error('video mismatch');
 if(parentId&&s.parentId!==parentId)throw Error('parent mismatch');
 if(!parentId&&s.parentId)throw Error('unexpected reply in top-level results');
 return normalizedComment(account,{remotePostId:videoId,remoteCommentId:id(item.id),parentId,text:s.textDisplay,updatedAt:s.updatedAt||s.publishedAt});
}
function createYouTubeReader({fetchImpl,accessToken,account,manifest,maxPages=100,maxRecords=10000}){
 if(typeof fetchImpl!=='function'||typeof accessToken!=='string'||!accessToken||!account||account.platform!=='youtube')throw Error('authorized transport and account required');
 accountKey(account);
 if(!Number.isSafeInteger(maxPages)||maxPages<1||maxPages>1000)throw Error('invalid page budget');
 if(!Number.isSafeInteger(maxRecords)||maxRecords<1||maxRecords>10000)throw Error('invalid record budget');
 if(capability(manifest,'listComments')!=='supported'||capability(manifest,'listReplies')!=='supported')throw Error('comment read capability unavailable');
 async function get(resource,params,signal){
  const url=new URL(resource,BASE);
  for(const [key,value] of Object.entries(params))url.searchParams.set(key,String(value));
  const response=await fetchImpl(url.href,{method:'GET',headers:{Authorization:'Bearer '+accessToken,Accept:'application/json'},redirect:'error',signal});
  let data;try{data=await response.json();}catch(_){throw new YouTubeReadError('invalid_response',response.status);}
  if(!response.ok){
   const reason=data?.error?.errors?.[0]?.reason;
   const kind=response.status===401?'authorization':response.status===429||['quotaExceeded','rateLimitExceeded','userRateLimitExceeded','dailyLimitExceeded'].includes(reason)?'rate_limit':reason==='commentsDisabled'?'comments_disabled':response.status===403?'forbidden':response.status===404?'not_found':'provider_error';
   throw new YouTubeReadError(kind,response.status);
  }
  if(!data||!Array.isArray(data.items))throw new YouTubeReadError('invalid_response',response.status);
  return data;
 }
 async function listVideoComments(videoId,{signal}={}){
  id(videoId);
  const channel=await get('channels',{part:'id',mine:'true',maxResults:50},signal);
  // Never select an arbitrary account from credentials intended for another.
  if(!channel.items.some(c=>c.id===account.accountId))throw new YouTubeReadError('account_mismatch',403);
  const video=await get('videos',{part:'snippet',id:videoId},signal);
  if(!video.items.some(v=>v.id===videoId&&v.snippet?.channelId===account.accountId))throw new YouTubeReadError('video_not_owned',403);
  const videoTitle=video.items.find(v=>v.id===videoId&&v.snippet?.channelId===account.accountId)?.snippet?.title;
  let remaining=maxPages,records=[],complete=true,reason=null;
  function add(record){if(records.length>=maxRecords)throw new YouTubeReadError('record_budget',200);records.push(record);}
  async function pages(resource,params,onPage){
   const seen=new Set();let pageToken;
   do{
    if(remaining===0){complete=false;reason='page_budget';return;}
    if(pageToken&&seen.has(pageToken)){complete=false;reason='cursor_cycle';return;}
    if(pageToken)seen.add(pageToken);
    remaining--;
    const data=await get(resource,{...params,...(pageToken?{pageToken}:{})},signal);
    await onPage(data.items);
    if(data.nextPageToken!==undefined&&(typeof data.nextPageToken!=='string'||!data.nextPageToken))throw new YouTubeReadError('invalid_cursor',200);
    pageToken=data.nextPageToken;
   }while(pageToken);
  }
  try{
   await pages('commentThreads',{part:'snippet',videoId,maxResults:100,textFormat:'plainText'},async items=>{
    for(const item of items){
     const s=item.snippet;
     if(!s||s.videoId!==videoId||s.channelId!==account.accountId)throw new YouTubeReadError('thread_identity_mismatch',200);
     const top=normalize(account,videoId,s.topLevelComment);
     add(top);
     if(!Number.isSafeInteger(s.totalReplyCount)||s.totalReplyCount<0)throw new YouTubeReadError('invalid_reply_count',200);
     if(s.totalReplyCount>0){
      const before=records.length;
      await pages('comments',{part:'snippet',parentId:top.remoteCommentId,maxResults:100,textFormat:'plainText'},async replies=>{
       for(const reply of replies)add(normalize(account,videoId,reply,top.remoteCommentId));
      });
      if(complete&&new Set(records.slice(before).map(r=>r.remoteCommentId)).size!==s.totalReplyCount){complete=false;reason='reply_count_changed';}
     }
    }
   });
  }catch(err){
   if(err instanceof YouTubeReadError&&['rate_limit','comments_disabled','forbidden','not_found','record_budget'].includes(err.kind)){complete=false;reason=err.kind;}
   else throw err;
  }
  // Missing comments are NOT tombstones; a partial or changing provider
  // response cannot establish deletion. Ingestion handles explicit versions.
  return {records:mergeComments(account,records,[]),complete,reason,pagesUsed:maxPages-remaining,videoTitle:typeof videoTitle==='string'?videoTitle.slice(0,512):null};
 }
 return {listVideoComments};
}
module.exports={createYouTubeReader,YouTubeReadError};
