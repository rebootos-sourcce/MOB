'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {createPublishDispatcher,CHUNK}=require('../src/main/social/publish-dispatcher');
const {publishIntent}=require('../src/main/social/providers/youtube-upload');
const a={ownerId:'owner',platform:'youtube',accountId:'channel'};
const input={contentId:'recording',version:'v1',sha256:'a'.repeat(64),bytes:CHUNK+3,mime:'video/mp4',title:'Title',description:'Description',categoryId:'22',privacy:'private',madeForKids:false};
function fixture({uncertain=false,stale=false,revoked=false,existing=false}={}){
 const intent=publishIntent(a,input),events=[];let claimed=false,checkpoint=existing?{}:null;
 const outbox={claim:async()=>{if(claimed)return null;claimed=true;return {intent,approval:{approved:true,intent}};},finish:async(_a,_j,r)=>events.push(['finish',r])};
 const sessionVault={read:()=>checkpoint,save:(_a,_j,c)=>{checkpoint=c;events.push(['checkpoint',c.offset]);},clear:()=>{checkpoint=null;events.push(['clear']);}};
 const protocol={begin:async()=>{events.push(['begin']);return {session:'fixture'};},putChunk:async(_i,_a,_s,offset,buf)=>{events.push(['chunk',offset,buf.length]);if(uncertain)throw Error('lost response');return offset===0?{state:'incomplete',nextOffset:CHUNK}:{state:'uploaded',remoteId:'video',privacy:'private'};}};
 const d=createPublishDispatcher({outbox,sessionVault,openVerifiedAsset:async()=>({sha256:stale?'b'.repeat(64):intent.sha256,bytes:intent.bytes,version:intent.version,read:async(_o,n)=>Buffer.alloc(n),close:async()=>events.push(['close'])}),protocolFor:async()=>protocol,stillAuthorized:async()=>!revoked});
 return {d,events,getCheckpoint:()=>checkpoint};
}
test('one claimed session, checkpoints before transmission and durable receipt before cleanup',async()=>{
 const {d,events,getCheckpoint}=fixture();
 assert.deepEqual(await d.dispatch(a,'job'),{state:'sent',remoteId:'video'});
 assert.deepEqual(events,[['begin'],['checkpoint',0],['chunk',0,CHUNK],['checkpoint',CHUNK],['chunk',CHUNK,3],['finish',{state:'sent',remoteId:'video'}],['clear'],['close']]);
 assert.equal(getCheckpoint(),null);assert.equal((await d.dispatch(a,'job')).state,'not_claimed');
});
test('uncertain response retains checkpoint and cannot restart',async()=>{
 const {d,events,getCheckpoint}=fixture({uncertain:true});
 assert.equal((await d.dispatch(a,'job')).state,'unknown');assert.equal(getCheckpoint().offset,0);
 assert.deepEqual(events.at(-2),['finish',{state:'unknown'}]);assert.equal((await d.dispatch(a,'job')).state,'not_claimed');
 assert.equal(events.filter(e=>e[0]==='begin').length,1);
});
test('stale asset, revoked account and existing checkpoint never initiate network session',async()=>{
 for(const options of [{stale:true},{revoked:true},{existing:true}]){
  const {d,events}=fixture(options);assert.equal((await d.dispatch(a,'job')).state,'unknown');assert.equal(events.some(e=>e[0]==='begin'),false);
 }
});
