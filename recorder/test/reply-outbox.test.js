'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const init=require('sql.js');
const {createReplyOutbox}=require('../src/main/social/reply-outbox');
const {replyIntent}=require('../src/shared/social-contract');
const account={ownerId:'one',platform:'youtube',accountId:'channel'};
const accountB={...account,ownerId:'two'};
const stamp='2026-12-09T00:00:00.000Z';
const intent=replyIntent(account,{remotePostId:'post',remoteCommentId:'comment',draftId:'draft',version:'1',text:'A reply'});
const approve={...intent,approved:true};
async function fixture(fn){
 const SQL=await init(),native=new SQL.Database();let ms=Date.parse(stamp),flushes=0;
 const db={exec:sql=>native.run(sql),run:(sql,args)=>native.run(sql,args),get(sql,args){
  const stmt=native.prepare(sql);try{stmt.bind(args);return stmt.step()?stmt.getAsObject():null;}finally{stmt.free();}
 },flush:async()=>{flushes++;}};
 try{
  native.run('PRAGMA foreign_keys=ON');
  for(const f of ['social-schema.sql','social-approval-schema.sql'])native.run(fs.readFileSync(path.join(__dirname,'../src/main/db',f),'utf8'));
  for(const a of [account,accountB]){
   const k=[a.ownerId,a.platform,a.accountId];
   native.run('INSERT INTO studio_accounts(owner_id,platform,account_id,status,capabilities_json,updated_at) VALUES(?,?,?,?,?,?)',[...k,'connected','{"reply":"supported"}',stamp]);
   native.run('INSERT INTO studio_posts(owner_id,platform,account_id,post_id,updated_at) VALUES(?,?,?,?,?)',[...k,'post',stamp]);
   native.run('INSERT INTO studio_comments(owner_id,platform,account_id,post_id,comment_id,body,updated_at) VALUES(?,?,?,?,?,?,?)',[...k,'post','comment','comment text',stamp]);
   native.run('INSERT INTO studio_reply_drafts VALUES(?,?,?,?,?,?,?,?,?)',[...k,'draft',1,'post','comment','A reply',stamp]);
  }
  await fn({db,out:createReplyOutbox(db,{clock:()=>ms,ttlMs:1000}),advance:()=>{ms+=1001;},flushes:()=>flushes});
 }finally{native.close();}
}
test('approval exact, tenant-bound and duplicate-resistant',()=>fixture(async({db,out,flushes})=>{
 await assert.rejects(()=>out.enqueue(account,intent,{...approve,text:'changed'}),/approval mismatch/);
 await assert.rejects(()=>out.enqueue(accountB,intent,approve),/approval mismatch/);
 assert.equal(db.get('SELECT COUNT(*) AS n FROM studio_outbox',[]).n,0);
 const first=await out.enqueue(account,intent,approve),second=await out.enqueue(account,intent,approve);
 assert.equal(first.jobId,second.jobId);assert.equal(second.reused,true);
 assert.equal(flushes(),2);
 assert.equal(await out.claim(accountB,first.jobId),null);
 const claimed=await out.claim(account,first.jobId);
 assert.equal(claimed.intent.text,'A reply');assert.equal(await out.claim(account,first.jobId),null);
 await out.finish(account,first.jobId,{state:'sent',remoteId:'reply-1'});
 assert.equal(db.get('SELECT state FROM studio_outbox',[]).state,'sent');
 assert.equal((await out.enqueue(account,intent,approve)).state,'sent');
}));
test('expiry and stale draft prevent dispatch',()=>fixture(async({db,out,advance})=>{
 const job=await out.enqueue(account,intent,approve);advance();
 assert.equal(await out.claim(account,job.jobId),null);
 assert.equal(db.get('SELECT state FROM studio_outbox',[]).state,'canceled');
}));
test('changed draft or deleted comment prevents dispatch',()=>fixture(async({db,out})=>{
 const job=await out.enqueue(account,intent,approve);
 db.run('INSERT INTO studio_reply_drafts VALUES(?,?,?,?,?,?,?,?,?)',['one','youtube','channel','draft',2,'post','comment','new',stamp]);
 assert.equal(await out.claim(account,job.jobId),null);
 await assert.rejects(()=>out.enqueue(account,intent,approve),/stale/);
}));
test('crash recovery never automatically retries an ambiguous remote write',()=>fixture(async({db,out})=>{
 const job=await out.enqueue(account,intent,approve);
 assert.ok(await out.claim(account,job.jobId));await out.recover(account);
 assert.equal(await out.claim(account,job.jobId),null);
 assert.equal(db.get('SELECT state FROM studio_outbox',[]).state,'unknown');
 await assert.rejects(()=>out.finish(account,job.jobId,{state:'sent',remoteId:'late'}),/not sending/);
}));
test('revocation after approval denies dispatch',()=>fixture(async({db,out})=>{
 const job=await out.enqueue(account,intent,approve);
 db.run("UPDATE studio_accounts SET status='revoked' WHERE owner_id='one'",[]);
 assert.equal(await out.claim(account,job.jobId),null);
 assert.equal(db.get('SELECT state FROM studio_outbox',[]).state,'canceled');
}));
