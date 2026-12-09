'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const init=require('sql.js');
const {createPublishOutbox}=require('../src/main/social/publish-outbox');
const {publishIntent}=require('../src/main/social/providers/youtube-upload');
const account={ownerId:'one',platform:'youtube',accountId:'channel'};
const other={...account,ownerId:'two'};
const input={contentId:'asset',version:'v1',sha256:'a'.repeat(64),bytes:3,mime:'video/mp4',title:'Title',description:'Description',categoryId:'22',privacy:'private',madeForKids:false};
const approval={approved:true,intent:publishIntent(account,input)};
async function fixture(fn){
 const SQL=await init(),native=new SQL.Database();let now=1700000000000,asset={...input};
 const db={exec:s=>native.run(s),run:(s,a)=>native.run(s,a),get(s,a){const q=native.prepare(s);try{q.bind(a||[]);return q.step()?q.getAsObject():null;}finally{q.free();}},flush:async()=>{}};
 try{
  native.run('PRAGMA foreign_keys=ON');
  for(const f of ['social-schema.sql','social-publish-schema.sql'])native.run(fs.readFileSync(path.join(__dirname,'../src/main/db',f),'utf8'));
  for(const a of [account,other])native.run('INSERT INTO studio_accounts(owner_id,platform,account_id,status,capabilities_json,updated_at) VALUES(?,?,?,?,?,?)',[a.ownerId,a.platform,a.accountId,'connected','{"publish":"supported"}','now']);
  await fn({db,out:createPublishOutbox(db,{resolveAsset:()=>asset,clock:()=>now,ttlMs:1000}),advance:()=>{now+=1001;},change:()=>{asset={...asset,sha256:'b'.repeat(64)};}});
 }finally{native.close();}
}
test('exact approval binds account and asset; duplicate intent reuses same job',()=>fixture(async({out})=>{
 await assert.rejects(()=>out.enqueue(other,input,approval),/mismatch/);
 await assert.rejects(()=>out.enqueue(account,{...input,title:'Changed'},approval),/mismatch/);
 const first=await out.enqueue(account,input,approval),second=await out.enqueue(account,input,approval);
 assert.equal(second.jobId,first.jobId);assert.equal(second.reused,true);
 assert.equal(await out.claim(other,first.jobId),null);
 const claim=await out.claim(account,first.jobId);assert.deepEqual(claim.intent,approval.intent);
 assert.equal(await out.claim(account,first.jobId),null);
 await out.finish(account,first.jobId,{state:'sent',remoteId:'video'});
 assert.equal((await out.enqueue(account,input,approval)).state,'sent');
}));
test('stale assets and expired approvals cannot dispatch',()=>fixture(async({db,out,change})=>{
 const j=await out.enqueue(account,input,approval);change();
 assert.equal(await out.claim(account,j.jobId),null);
 assert.equal(db.get('SELECT state FROM studio_outbox').state,'canceled');
}));
test('expiry prevents dispatch',()=>fixture(async({out,advance})=>{
 const j=await out.enqueue(account,input,approval);advance();assert.equal(await out.claim(account,j.jobId),null);
}));
test('crash becomes unknown and never silently retries',()=>fixture(async({db,out})=>{
 const j=await out.enqueue(account,input,approval);await out.claim(account,j.jobId);await out.recover(account);
 assert.equal(await out.claim(account,j.jobId),null);assert.equal(db.get('SELECT state FROM studio_outbox').state,'unknown');
}));
