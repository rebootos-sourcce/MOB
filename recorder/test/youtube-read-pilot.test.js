'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),init=require('sql.js');
const {createYouTubeReadPilot}=require('../src/main/social/youtube-read-pilot');
const {SCOPES}=require('../src/main/social/providers/google-oauth');
const accountId='UC'+'a'.repeat(22),videoId='abcdefghijk',clock=()=>1700000000000;
test('read-only pilot connects exact owned channel, syncs comments, revokes and purges',async()=>{
 const SQL=await init(),native=new SQL.Database();
 try{
  native.run('PRAGMA foreign_keys=ON');
  for(const file of ['social-schema.sql','social-inbox-schema.sql'])native.run(fs.readFileSync(path.join(__dirname,'../src/main/db',file),'utf8'));
  const db={run:(s,a)=>native.run(s,a),exec:s=>native.run(s),get(s,a=[]){const q=native.prepare(s);try{q.bind(a);return q.step()?q.getAsObject():null;}finally{q.free();}},flush:async()=>{}};
  let token=null,revoked=false;
  const vault={save:(_a,t)=>{token=t;},read:()=>token,clear:()=>{token=null;}};
  const fetchImpl=async(raw,opts)=>{
   assert.equal(opts.method,'GET');const u=new URL(raw);assert.equal(u.origin,'https://youtube.googleapis.com');
   if(u.pathname.endsWith('/channels'))return new Response(JSON.stringify({items:[{id:accountId,snippet:{title:'Fixture'}}]}));
   if(u.pathname.endsWith('/videos'))return new Response(JSON.stringify({items:[{id:videoId,snippet:{channelId:accountId,title:'Owned video'}}]}));
   return new Response(JSON.stringify({items:[{id:'t',snippet:{videoId,channelId:accountId,totalReplyCount:0,topLevelComment:{id:'c',snippet:{videoId,textDisplay:'hello',updatedAt:'2026-12-09T00:00:00Z'}}}}]}));
  };
  const pilot=createYouTubeReadPilot({db,vault,ownerId:'local',clientId:'fixture',fetchImpl,openExternal:async()=>{},clock,authorize:async o=>{assert.deepEqual(o.operations,['read']);return {accessToken:'a',refreshToken:'r',expiresIn:3600,scopes:[SCOPES.read]};},revoke:async o=>{assert.equal(o.token,'r');revoked=true;}});
  await assert.rejects(()=>pilot.syncVideo(accountId,videoId),/Connect/);
  const connected=await pilot.connect(accountId);assert.equal(connected.capabilities.reply,'unsupported');assert.equal(connected.capabilities.publish,'unsupported');
  assert.equal((await pilot.syncVideo(accountId,videoId)).inserted,1);
  assert.equal(db.get('SELECT title FROM studio_posts').title,'Owned video');
  assert.equal((await pilot.syncVideo(accountId,videoId)).unchanged,1);
  await assert.rejects(()=>pilot.syncVideo(accountId,'bad'),/video ID/);
  await pilot.disconnect(accountId);assert.equal(revoked,true);assert.equal(token,null);assert.equal(db.get('SELECT COUNT(*) AS n FROM studio_comments').n,0);
 }finally{native.close();}
});
