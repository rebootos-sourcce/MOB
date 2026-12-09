'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path'),init=require('sql.js');
const {atomicWrite}=require('../src/main/db/atomic-write');
const db=require('../src/main/db/sqlite');
async function fixture(fn){
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'atune-persistence-'));
 try{await fn(dir);}finally{if(db.isReady())await db.close();await fs.rm(dir,{recursive:true,force:true});}
}
test('atomic write failure preserves prior bytes, cleans temp, retry succeeds',()=>fixture(async dir=>{
 const file=path.join(dir,'data.db');await fs.writeFile(file,'prior');
 await assert.rejects(()=>atomicWrite(file,Buffer.from('next'),{...fs,rename:async()=>{throw Error('injected rename failure');}}),/injected/);
 assert.equal(await fs.readFile(file,'utf8'),'prior');assert.deepEqual(await fs.readdir(dir),['data.db']);
 await atomicWrite(file,Buffer.from('next'));assert.equal(await fs.readFile(file,'utf8'),'next');
}));
test('future schema refuses startup without rewriting file',()=>fixture(async dir=>{
 const file=path.join(dir,'future.db'),SQL=await init(),native=new SQL.Database();
 native.run('CREATE TABLE schema_version(version INTEGER); INSERT INTO schema_version VALUES(999); CREATE TABLE future_data(value TEXT); INSERT INTO future_data VALUES(\'preserve\')');
 const before=Buffer.from(native.export());native.close();await fs.writeFile(file,before);
 await assert.rejects(()=>db.init(file),/Unsupported database schema version/);
 assert.equal(db.isReady(),false);assert.deepEqual(await fs.readFile(file),before);
}));
test('migration preserves exact prior database bytes and durable retry after I/O failure',()=>fixture(async dir=>{
 const file=path.join(dir,'prior.db'),SQL=await init(),native=new SQL.Database();
 native.run(await fs.readFile(path.join(__dirname,'../src/main/db/schema.sql'),'utf8'));
 native.run('INSERT INTO schema_version(version) VALUES(1),(2),(3)');
 native.run("INSERT INTO recordings(id,device_id,created_at) VALUES('original','device','now')");
 const before=Buffer.from(native.export());native.close();await fs.writeFile(file,before);
 await db.init(file);
 const backups=(await fs.readdir(dir)).filter(n=>n.includes('.pre-migration-v'));
 assert.equal(backups.length,1);assert.deepEqual(await fs.readFile(path.join(dir,backups[0])),before);
 const valid=await fs.readFile(file);
 db.run("UPDATE recordings SET title='pending' WHERE id='original'");
 const rename=fs.rename;fs.rename=async()=>{throw Error('injected disk failure');};
 try{await assert.rejects(()=>db.flush(),/injected/);}finally{fs.rename=rename;}
 assert.deepEqual(await fs.readFile(file),valid);
 assert.equal(db.get("SELECT title FROM recordings WHERE id='original'").title,'pending');
 await db.flush();await db.close();await db.init(file);
 assert.equal(db.get("SELECT title FROM recordings WHERE id='original'").title,'pending');
 assert.equal(db.all('PRAGMA foreign_key_check').length,0);
}));
