'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {publishIntent,createYouTubeUploadProtocol,sessionUrl,nextOffset}=require('../src/main/social/providers/youtube-upload');
const account={ownerId:'owner',platform:'youtube',accountId:'channel'};
const input={contentId:'recording',version:'v1',sha256:'a'.repeat(64),bytes:3,mime:'video/mp4',title:'Title',description:'Description',categoryId:'22',privacy:'private',madeForKids:false};
const approval={approved:true,intent:publishIntent(account,input)};
const session='https://www.googleapis.com/upload/youtube/v3/videos?upload_id=fixture';
function fixture(){
 const calls=[];
 const fetchImpl=async(raw,opts)=>{
  const url=new URL(raw);calls.push({url,opts});assert.equal(opts.redirect,'manual');
  if(url.pathname.endsWith('/channels'))return new Response(JSON.stringify({items:[{id:'channel'}]}),{status:200});
  if(opts.method==='POST'){assert.equal(JSON.parse(opts.body).status.privacyStatus,'private');assert.equal(url.searchParams.get('notifySubscribers'),'false');return new Response(null,{status:200,headers:{Location:session}});}
  if(opts.headers['Content-Range']==='bytes */3')return new Response(null,{status:308,headers:{Range:'bytes=0-0'}});
  assert.equal(opts.headers['Content-Range'],'bytes 1-2/3');
  assert.deepEqual(opts.body,Buffer.from([2,3]));
  return new Response(JSON.stringify({id:'video-id',snippet:{channelId:'channel'},status:{privacyStatus:'private'}}),{status:200});
 };
 return {calls,protocol:createYouTubeUploadProtocol({fetchImpl,accessToken:'fixture',account,manifest:{publish:'supported'}})};
}
test('explicit approved private session, query confirmed range and resume',async()=>{
 const {protocol}=fixture();
 const started=await protocol.begin(input,approval);assert.equal(started.session,session);
 const q=await protocol.query(input,approval,session);assert.equal(q.nextOffset,1);
 assert.deepEqual(await protocol.putChunk(input,approval,session,q.nextOffset,Buffer.from([2,3])),{state:'uploaded',remoteId:'video-id',privacy:'private'});
});
test('changed approved metadata, absent privacy, wrong session or invalid chunk rejected',async()=>{
 const {protocol,calls}=fixture();
 await assert.rejects(()=>protocol.begin({...input,title:'changed'},approval),/mismatch/);
 await assert.rejects(()=>protocol.begin({...input,privacy:undefined},approval),/privacy/);
 await assert.rejects(()=>protocol.putChunk(input,approval,session,0,Buffer.from([1])),/align/);
 assert.equal(calls.length,0);
 assert.throws(()=>sessionUrl('https://example.invalid/upload/youtube/v3/videos?upload_id=x'),/Invalid/);
 assert.throws(()=>nextOffset(new Response(null,{status:308,headers:{Range:'bytes=0-9'}}),3),/offset/);
});
test('expired session never automatically starts a fresh upload',async()=>{
 let posts=0;
 const protocol=createYouTubeUploadProtocol({account,manifest:{publish:'supported'},accessToken:'fixture',fetchImpl:async(raw,opts)=>{
  if(opts.method==='POST')posts++;
  if(new URL(raw).pathname.endsWith('/channels'))return new Response(JSON.stringify({items:[{id:'channel'}]}));
  return new Response(null,{status:404});
 }});
 assert.equal((await protocol.query(input,approval,session)).state,'expired');assert.equal(posts,0);
});
