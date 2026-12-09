'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const init=require('sql.js');
const {createInbox}=require('../src/main/social/inbox');
const {normalizedComment}=require('../src/shared/social-contract');
const A={ownerId:'one',platform:'youtube',accountId:'channel'};
const B={...A,ownerId:'two'};
const C={...A,platform:'instagram'};
const t1='2026-12-09T00:00:00.000Z',t2='2026-12-09T01:00:00.000Z',t3='2026-12-09T02:00:00.000Z';
function record(account,id,text='hello',updatedAt=t1,deleted=false){return normalizedComment(account,{remotePostId:'post',remoteCommentId:id,text,updatedAt,deleted});}
const batch=(records,complete=true,reason=null)=>({records,complete,reason});
async function fixture(fn){
 const SQL=await init(),native=new SQL.Database();
 const db={exec:s=>native.run(s),run:(s,a)=>native.run(s,a),all(s,a){const stmt=native.prepare(s);try{stmt.bind(a);const rows=[];while(stmt.step())rows.push(stmt.getAsObject());return rows;}finally{stmt.free();}},get(s,a){return this.all(s,a)[0]||null;},flush:async()=>{}};
 try{
  native.run('PRAGMA foreign_keys=ON');
  for(const f of ['social-schema.sql','social-inbox-schema.sql'])native.run(fs.readFileSync(path.join(__dirname,'../src/main/db',f),'utf8'));
  for(const a of [A,B,C]){
   const k=[a.ownerId,a.platform,a.accountId];
   native.run('INSERT INTO studio_accounts(owner_id,platform,account_id,status,capabilities_json,updated_at) VALUES(?,?,?,?,?,?)',[...k,'connected','{"listComments":"supported"}',t1]);
   native.run('INSERT INTO studio_posts(owner_id,platform,account_id,post_id,updated_at) VALUES(?,?,?,?,?)',[...k,'post',t1]);
  }
  await fn({db,inbox:createInbox(db)});
 }finally{native.close();}
}
test('aggregate connected channels without cross-owner leakage and retain read state',()=>fixture(async({inbox})=>{
 await inbox.ingest(A,'post',batch([record(A,'same')]),{attemptedAt:t1});
 await inbox.ingest(B,'post',batch([record(B,'same','private')]),{attemptedAt:t1});
 await inbox.ingest(C,'post',batch([record(C,'same','other channel')]),{attemptedAt:t1});
 assert.equal(inbox.list('one').length,2);assert.equal(inbox.list('two').length,1);
 assert.equal(inbox.list('one',{platform:'youtube'}).length,1);
 assert.equal(await inbox.mark(A,'post','same','read'),true);
 await inbox.ingest(A,'post',batch([record(A,'same','updated',t2)]),{attemptedAt:t2});
 assert.equal(inbox.list('one',{state:'read'})[0].body,'updated');
 assert.equal(inbox.list('one',{state:'unread'}).length,1);
}));
test('duplicates, older snapshots and partial results never erase missing comments',()=>fixture(async({inbox,db})=>{
 const a=record(A,'a','new',t2),z=record(A,'z');
 const x=await inbox.ingest(A,'post',batch([a,a,z]),{attemptedAt:t2});assert.equal(x.inserted,2);
 await inbox.ingest(A,'post',batch([record(A,'a','old')],false,'rate_limit'),{attemptedAt:t1});
 assert.equal(inbox.list('one').length,2);assert.equal(inbox.list('one').find(r=>r.comment_id==='a').body,'new');
 await inbox.ingest(A,'post',batch([],false,'rate_limit'),{attemptedAt:t3});
 const s=db.get('SELECT * FROM studio_comment_sync',[]);assert.equal(s.complete,0);assert.equal(s.last_complete_at,t2);assert.equal(s.reason,'rate_limit');
 assert.equal(inbox.list('one').length,2);
}));
test('explicit deletion removes body and does not resurrect from older version',()=>fixture(async({inbox,db})=>{
 await inbox.ingest(A,'post',batch([record(A,'a')]),{attemptedAt:t1});
 await inbox.ingest(A,'post',batch([record(A,'a','',t2,true)]),{attemptedAt:t2});
 await inbox.ingest(A,'post',batch([record(A,'a')]),{attemptedAt:t3});
 assert.equal(inbox.list('one').length,0);assert.equal(db.get('SELECT body FROM studio_comments',[]).body,'');
}));
test('wrong-account record or same-version conflict rejects whole batch',()=>fixture(async({inbox})=>{
 await inbox.ingest(A,'post',batch([record(A,'a')]),{attemptedAt:t1});
 await assert.rejects(()=>inbox.ingest(A,'post',batch([record(B,'b')]),{attemptedAt:t2}),/scope mismatch/);
 await assert.rejects(()=>inbox.ingest(A,'post',batch([record(A,'new'),record(A,'a','conflict')]),{attemptedAt:t2}),/ambiguous/);
 assert.equal(inbox.list('one').length,1);
}));
test('revoked account hidden from inbox and cannot ingest',()=>fixture(async({inbox,db})=>{
 await inbox.ingest(A,'post',batch([record(A,'a')]),{attemptedAt:t1});
 db.run("UPDATE studio_accounts SET status='revoked' WHERE owner_id='one' AND platform='youtube'",[]);
 assert.equal(inbox.list('one').length,0);
 await assert.rejects(()=>inbox.ingest(A,'post',batch([record(A,'a')]),{attemptedAt:t2}),/unavailable/);
}));
