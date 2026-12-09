'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {replyIntent}=require('../src/shared/social-contract');
const {createYouTubeReplyDispatcher}=require('../src/main/social/providers/youtube-reply');
const account={ownerId:'owner',platform:'youtube',accountId:'channel'};
const intent=replyIntent(account,{remotePostId:'video',remoteCommentId:'parent',draftId:'draft',version:'1',text:'Exact approved text'});
function fixture({foreign=false,nested=false,failPost=false,badReceipt=false,unapproved=false}={}){
 let pending=!unapproved,state='pending';const calls=[];
 const outbox={async claim(a,j){assert.equal(a,account);assert.equal(j,'job');if(!pending)return null;pending=false;return {intent,postId:'video',commentId:'parent'};},async finish(a,j,outcome){state=outcome.state;return outcome;}};
 const fetchImpl=async(raw,opts)=>{
  const u=new URL(raw);calls.push({u,opts});assert.equal(u.origin,'https://youtube.googleapis.com');assert.equal(opts.redirect,'error');
  let body;
  if(u.pathname.endsWith('/channels'))body={items:[{id:'channel'}]};
  else if(u.pathname.endsWith('/videos'))body={items:[{id:'video',snippet:{channelId:foreign?'other':'channel'}}]};
  else if(opts.method==='POST'){
   assert.deepEqual(JSON.parse(opts.body),{snippet:{parentId:'parent',textOriginal:intent.text}});
   if(failPost)throw Error('connection lost');
   body={id:'reply',snippet:{parentId:'parent',authorChannelId:{value:'channel'}}};
  }else if(u.searchParams.get('id')==='parent')body={items:[{id:'parent',snippet:{videoId:'video',...(nested?{parentId:'other'}:{})}}]};
  else body={items:[{id:'reply',snippet:{parentId:'parent',authorChannelId:{value:'channel'},textOriginal:badReceipt?'different':intent.text}}]};
  return {ok:true,json:async()=>body};
 };
 return {calls,getState:()=>state,dispatcher:createYouTubeReplyDispatcher({fetchImpl,account,accessToken:'fixture',manifest:{reply:'supported'},outbox})};
}
test('durable approved reply sends exact text once and verifies receipt',async()=>{
 const {dispatcher,calls}=fixture();
 assert.deepEqual(await dispatcher.send('job'),{state:'sent',remoteId:'reply'});
 assert.deepEqual(await dispatcher.send('job'),{state:'not_claimed'});
 assert.equal(calls.filter(c=>c.opts.method==='POST').length,1);
});
test('foreign video, nested target and missing approval never POST',async()=>{
 for(const opts of [{foreign:true},{nested:true},{unapproved:true}]){const {dispatcher,calls}=fixture(opts);await dispatcher.send('job');assert.equal(calls.filter(c=>c.opts.method==='POST').length,0);}
});
test('ambiguous send or mismatched readback never retries',async()=>{
 for(const opts of [{failPost:true},{badReceipt:true}]){const {dispatcher,calls}=fixture(opts);assert.equal((await dispatcher.send('job')).state,'unknown');await dispatcher.send('job');assert.equal(calls.filter(c=>c.opts.method==='POST').length,1);}
});
