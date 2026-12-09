'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {createYouTubeReader}=require('../src/main/social/providers/youtube-reader');
const account={ownerId:'owner',platform:'youtube',accountId:'channel'};
const manifest={listComments:'supported',listReplies:'supported'};
const stamp='2026-12-09T00:00:00Z';
const comment=(id,parentId)=>({id,snippet:{videoId:'video',textDisplay:'<literal> '+id,updatedAt:stamp,...(parentId?{parentId}:{})}});
const thread=(id,n)=>({id:'thread-'+id,snippet:{channelId:'channel',videoId:'video',topLevelComment:comment(id),totalReplyCount:n}});
function fixture({maxPages=100,override}={}){
 const calls=[];
 const fetchImpl=async (raw,opts)=>{
  const url=new URL(raw);assert.equal(url.origin,'https://youtube.googleapis.com');assert.equal(opts.method,'GET');assert.equal(opts.redirect,'error');assert.equal(opts.headers.Authorization,'Bearer fixture-token');
  calls.push(url);
  const custom=override?.(url);if(custom)return custom;
  let body;
  if(url.pathname.endsWith('/channels'))body={items:[{id:'channel'}]};
  else if(url.pathname.endsWith('/videos'))body={items:[{id:'video',snippet:{channelId:'channel'}}]};
  else if(url.pathname.endsWith('/commentThreads'))body=url.searchParams.has('pageToken')?{items:[thread('top2',0)]}:{items:[thread('top1',2)],nextPageToken:'next-thread'};
  else if(url.pathname.endsWith('/comments'))body=url.searchParams.has('pageToken')?{items:[comment('r2','top1')]}:{items:[comment('r1','top1')],nextPageToken:'next-reply'};
  else throw Error('unexpected endpoint');
  return {ok:true,status:200,json:async()=>body};
 };
 return {calls,reader:createYouTubeReader({fetchImpl,accessToken:'fixture-token',account,manifest,maxPages})};
}
test('video ownership, all thread/reply pages, and literal comment content',async()=>{
 const {reader,calls}=fixture();const result=await reader.listVideoComments('video');
 assert.equal(result.complete,true);assert.equal(result.pagesUsed,4);assert.equal(result.records.length,4);
 assert.equal(result.records.find(r=>r.remoteCommentId==='r1').parentId,'top1');
 assert.equal(result.records.find(r=>r.remoteCommentId==='r1').text,'<literal> r1');
 assert.ok(calls.filter(u=>u.pathname.endsWith('/comments')).every(u=>u.searchParams.get('parentId')==='top1'));
 assert.ok(calls.slice(2).every(u=>u.searchParams.get('textFormat')==='plainText'));
});
test('foreign video is denied before reading comments',async()=>{
 const {reader,calls}=fixture({override:u=>u.pathname.endsWith('/videos')?{ok:true,status:200,json:async()=>({items:[{id:'video',snippet:{channelId:'other'}}]})}:null});
 await assert.rejects(()=>reader.listVideoComments('video'),/video_not_owned/);assert.equal(calls.length,2);
});
test('budget exhaustion is visibly partial, not a deletion signal',async()=>{
 const {reader}=fixture({maxPages:2});const r=await reader.listVideoComments('video');
 assert.equal(r.complete,false);assert.equal(r.reason,'page_budget');assert.equal(r.records.length,2);assert.ok(r.records.every(x=>!x.deleted));
});
test('quota and disabled comments are explicit incomplete results',async()=>{
 for(const [reason,status,kind] of [['quotaExceeded',403,'rate_limit'],['commentsDisabled',403,'comments_disabled']]){
  const {reader}=fixture({override:u=>u.pathname.endsWith('/commentThreads')?{ok:false,status,json:async()=>({error:{errors:[{reason}]}})}:null});
  const r=await reader.listVideoComments('video');assert.equal(r.complete,false);assert.equal(r.reason,kind);
 }
});
test('capability and supplied provider transport are mandatory',()=>{
 assert.throws(()=>createYouTubeReader({fetchImpl:()=>{},accessToken:'t',account,manifest:{}}),/capability/);
 assert.throws(()=>createYouTubeReader({accessToken:'t',account,manifest}),/transport/);
});
