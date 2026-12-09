'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {createOwnedCommentReader}=require('../src/main/social/providers/owned-comment-reader');
const stamp='2026-12-09T00:00:00Z',manifest={listComments:'supported',listReplies:'supported'};
const ok=data=>new Response(JSON.stringify(data));
function create(platform,overrides={}){
 const linked=platform==='linkedin',accountId=linked?'urn:li:organization:123':'123',postId=linked?'urn:li:share:456':platform==='facebook'?'123_456':'456';
 const account={ownerId:'device',platform,accountId};
 const calls=[];
 const row=(id,parent)=>linked?{commentUrn:'urn:li:comment:(urn:li:activity:456,'+id+')',message:{text:'<literal> '+id},created:{time:Date.parse(stamp)},...(parent?{parentComment:parent}:{})}:platform==='facebook'?{id,message:'<literal> '+id,created_time:stamp}:{id,text:'<literal> '+id,timestamp:stamp};
 const top=row('1'),topId=top.commentUrn||top.id,reply=row('2',topId),replyId=reply.commentUrn||reply.id;
 const config={account,manifest,accessToken:'fixture',apiVersion:linked?'202610':'v27.0',verifyAuthorization:async()=>true,fetchImpl:async(raw,o)=>{
  const u=new URL(raw),resource=decodeURIComponent(u.pathname).split('/').slice(2).join('/');
  calls.push({u,o});assert.equal(o.method,'GET');assert.equal(o.redirect,'error');assert.equal(o.headers.Authorization,'Bearer fixture');assert.equal(u.searchParams.has('access_token'),false);
  assert.equal(u.origin,linked?'https://api.linkedin.com':platform==='facebook'?'https://graph.facebook.com':'https://graph.instagram.com');
  if(linked){assert.equal(o.headers['LinkedIn-Version'],'202610');if(resource==='posts/'+postId)return ok({id:postId,author:accountId,commentary:'Title'});if(resource==='socialActions/'+postId+'/comments')return ok({elements:[top]});if(resource==='socialActions/'+topId+'/comments')return ok({elements:[reply]});if(resource==='socialActions/'+replyId+'/comments')return ok({elements:[]});}
  else {
   if(resource==='me')return ok({id:accountId});
   if(resource===postId)return ok({id:postId,from:{id:accountId},message:'Title'});
   if(resource===accountId+'/media')return ok({data:[{id:postId,caption:'Title'}]});
   if(resource===postId+'/comments')return ok({data:[top]});
   if(resource===topId+'/'+(platform==='facebook'?'comments':'replies'))return ok({data:[reply]});
  }
  throw Error('Unexpected fixture resource '+resource);
 },...overrides};
 return {reader:createOwnedCommentReader(config),calls,postId,topId,replyId,account};
}
for(const platform of ['facebook','instagram','linkedin'])test(platform+' owned post and nested comment fixture',async()=>{
 const {reader,postId,topId,replyId,calls}=create(platform);
 const r=await reader.read(postId);assert.equal(r.complete,true);assert.equal(r.records.length,2);assert.equal(r.records.find(x=>x.remoteCommentId===replyId).parentId,topId);assert.equal(r.records.find(x=>x.remoteCommentId===topId).text,'<literal> 1');assert.ok(calls.every(x=>x.o.method==='GET'));
});
test('unverified access fails before any API request',async()=>{
 const {reader,postId,calls}=create('facebook',{verifyAuthorization:async()=>false});await assert.rejects(()=>reader.read(postId),/not verified/);assert.equal(calls.length,0);
});
test('foreign post denied before reading comments',async()=>{
 const {reader,postId}=create('facebook',{fetchImpl:async raw=>new URL(raw).pathname.endsWith('/me')?ok({id:'123'}):ok({id:'123_456',from:{id:'999'}})});await assert.rejects(()=>reader.read(postId),/not owned/);
});
test('Graph pagination never follows arbitrary provider URL and flags quota partial',async()=>{
 const urls=[];const {reader,postId}=create('instagram',{fetchImpl:async raw=>{
  const u=new URL(raw);urls.push(u);assert.equal(u.origin,'https://graph.instagram.com');
  if(u.pathname.endsWith('/media'))return ok({data:[{id:'456'}]});
  if(u.pathname.endsWith('/456/comments')&&!u.searchParams.has('after'))return ok({data:[],paging:{next:'https://evil.invalid/token',cursors:{after:'opaque'}}});
  return new Response(JSON.stringify({error:{code:4}}),{status:429});
 }});
 const r=await reader.read(postId);assert.equal(r.complete,false);assert.equal(r.reason,'rate_limit');assert.equal(urls.at(-1).searchParams.get('after'),'opaque');
});
test('budget partial, no inferred deletion',async()=>{
 const {reader,postId}=create('facebook',{maxPages:3});const r=await reader.read(postId);assert.equal(r.complete,false);assert.equal(r.reason,'page_budget');assert.equal(r.records.length,1);assert.equal(r.records[0].deleted,false);
});
