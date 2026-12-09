'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const init=require('sql.js');
const schema=fs.readFileSync(path.join(__dirname,'../src/main/db/social-schema.sql'),'utf8');
const stamp='2026-12-09T00:00:00Z';
async function withDb(fn){
 const SQL=await init(); const db=new SQL.Database();
 try{db.run('PRAGMA foreign_keys=ON');db.run(schema);db.run(schema);await fn(db);}
 finally{db.close();}
}
function account(db,owner){db.run('INSERT INTO studio_accounts(owner_id,platform,account_id,updated_at) VALUES(?,?,?,?)',[owner,'youtube','account',stamp]);}
function post(db,owner){db.run('INSERT INTO studio_posts(owner_id,platform,account_id,post_id,updated_at) VALUES(?,?,?,?,?)',[owner,'youtube','account','post',stamp]);}
function comment(db,owner){db.run('INSERT INTO studio_comments(owner_id,platform,account_id,post_id,comment_id,body,updated_at) VALUES(?,?,?,?,?,?,?)',[owner,'youtube','account','post','comment','text',stamp]);}
function count(db,table){return db.exec('SELECT COUNT(*) FROM '+table)[0].values[0][0];}
test('composite foreign keys deny mismatched owner and permit distinct owners',()=>withDb(db=>{
 account(db,'one');post(db,'one');comment(db,'one');
 assert.throws(()=>post(db,'two'),/FOREIGN KEY/);
 account(db,'two');assert.throws(()=>comment(db,'two'),/FOREIGN KEY/);
 post(db,'two');comment(db,'two');assert.equal(count(db,'studio_comments'),2);
 assert.throws(()=>comment(db,'one'),/UNIQUE/);
}));
test('account disconnect purge removes only corresponding rows',()=>withDb(db=>{
 for(const owner of ['one','two']){account(db,owner);post(db,owner);comment(db,owner);}
 db.run('DELETE FROM studio_accounts WHERE owner_id=?',['one']);
 assert.equal(count(db,'studio_posts'),1);assert.equal(count(db,'studio_comments'),1);
 assert.equal(db.exec('SELECT owner_id FROM studio_comments')[0].values[0][0],'two');
}));
test('reply drafts cannot reference a different owner and deleted text cannot persist',()=>withDb(db=>{
 account(db,'one');post(db,'one');comment(db,'one');account(db,'two');
 assert.throws(()=>db.run('INSERT INTO studio_reply_drafts VALUES(?,?,?,?,?,?,?,?,?)',['two','youtube','account','draft',1,'post','comment','reply',stamp]),/FOREIGN KEY/);
 assert.throws(()=>db.run('UPDATE studio_comments SET deleted=1'),/CHECK/);
 db.run("UPDATE studio_comments SET deleted=1,body=''");assert.equal(count(db,'studio_comments'),1);
}));
test('outbox rejects duplicate intent and invalid state; export remains reloadable',()=>withDb(async db=>{
 account(db,'one');
 const vals=['one','youtube','account','job','intent','reply','sha',stamp,'pending',null,stamp];
 db.run('INSERT INTO studio_outbox VALUES(?,?,?,?,?,?,?,?,?,?,?)',vals);
 assert.throws(()=>db.run('INSERT INTO studio_outbox VALUES(?,?,?,?,?,?,?,?,?,?,?)',vals.map((v,i)=>i===3?'job2':v)),/UNIQUE/);
 assert.throws(()=>db.run("UPDATE studio_outbox SET state='bogus'"),/CHECK/);
 const SQL=await init();const copy=new SQL.Database(db.export());
 try{copy.run('PRAGMA foreign_keys=ON');assert.equal(count(copy,'studio_outbox'),1);assert.throws(()=>post(copy,'two'),/FOREIGN KEY/);}finally{copy.close();}
}));
