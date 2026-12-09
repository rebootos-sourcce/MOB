'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const init=require('sql.js');
const {runMigrations}=require('../src/main/db/migrate');
const {exportWithForeignKeys}=require('../src/main/db/export-safe');
const base=fs.readFileSync(path.join(__dirname,'../src/main/db/schema.sql'),'utf8');
async function fixture(fn){
 const SQL=await init(),native=new SQL.Database();let backups=0;
 const db={exec:s=>native.run(s),run:(s,a)=>native.run(s,a),all(s,a=[]){const stmt=native.prepare(s);try{stmt.bind(a);const rows=[];while(stmt.step())rows.push(stmt.getAsObject());return rows;}finally{stmt.free();}},get(s,a){return this.all(s,a)[0]||null;},backupBeforeMigration(){backups++;return exportWithForeignKeys(native);}};
 try{native.run(base);native.run('PRAGMA foreign_keys=ON');await fn({SQL,native,db,backups:()=>backups});}finally{native.close();}
}
test('actual v3 to v8 migration is idempotent and preserves recordings',()=>fixture(({db,native,backups})=>{
 for(const v of [1,2,3])native.run('INSERT INTO schema_version(version) VALUES(?)',[v]);
 native.run("INSERT INTO recordings(id,device_id,created_at) VALUES('recording','device','2026-12-09')");
 runMigrations(db);assert.equal(db.get('SELECT MAX(version) AS v FROM schema_version').v,8);assert.equal(backups(),1);
 assert.ok(db.get("SELECT name FROM sqlite_master WHERE name='studio_comment_sync'"));
 assert.ok(db.get("SELECT name FROM sqlite_master WHERE name='studio_approved_replies'"));
 assert.ok(db.get("SELECT name FROM sqlite_master WHERE name='edl_undo'"));
 assert.ok(db.get("SELECT name FROM sqlite_master WHERE name='studio_approved_publications'"));
 assert.equal(db.get('SELECT id FROM recordings').id,'recording');
 runMigrations(db);assert.equal(backups(),1);
 assert.equal(db.all('PRAGMA foreign_key_check').length,0);
}));
test('fresh schema migrates through every version and stays valid after export/reopen',()=>fixture(({SQL,db,native})=>{
 runMigrations(db);assert.equal(db.get('SELECT COUNT(*) AS n FROM schema_version').n,8);
 const bytes=exportWithForeignKeys(native);
 const copy=new SQL.Database(bytes);try{copy.run('PRAGMA foreign_keys=ON');assert.equal(copy.exec('SELECT MAX(version) FROM schema_version')[0].values[0][0],8);assert.deepEqual(copy.exec('PRAGMA foreign_key_check'),[]);}finally{copy.close();}
}));
test('every safe export keeps foreign keys enabled on the original connection',()=>fixture(({native,db})=>{
 runMigrations(db);
 for(let i=0;i<3;i++){
  exportWithForeignKeys(native);
  assert.equal(native.exec('PRAGMA foreign_keys')[0].values[0][0],1);
  assert.throws(()=>native.run("INSERT INTO studio_posts(owner_id,platform,account_id,post_id,updated_at) VALUES('other','youtube','a','p','now')"),/FOREIGN KEY/);
 }
}));
test('failed backup refuses migration before any version or schema writes',()=>fixture(({db})=>{
 db.backupBeforeMigration=()=>null;
 assert.throws(()=>runMigrations(db),/backup failed/);
 assert.equal(db.get('SELECT COUNT(*) AS n FROM schema_version').n,0);
 assert.equal(db.get("SELECT name FROM sqlite_master WHERE name='studio_accounts'"),null);
}));
test('failed migration rolls back its schema and version row',()=>fixture(({db})=>{
 for(const v of [1,2,3])db.run('INSERT INTO schema_version(version) VALUES(?)',[v]);
 const orig=db.exec;
 db.exec=s=>{orig(s);if(s.includes('CREATE TABLE IF NOT EXISTS studio_accounts'))throw Error('injected migration failure');};
 assert.throws(()=>runMigrations(db),/injected/);
 assert.equal(db.get('SELECT MAX(version) AS v FROM schema_version').v,3);
 assert.equal(db.get("SELECT name FROM sqlite_master WHERE name='studio_accounts'"),null);
}));
