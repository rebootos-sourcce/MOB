'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const init=require('sql.js');
const fs=require('node:fs');
const path=require('node:path');
const {planCuts,applyCuts,loadEdl,canUndo,undoLastCut}=require('../src/main/edl');
const {runMigrations}=require('../src/main/db/migrate');
const {exportWithForeignKeys}=require('../src/main/db/export-safe');
function adapter(native){
 return {exec:s=>native.run(s),run:(s,a)=>native.run(s,a),all(s,a=[]){const q=native.prepare(s);try{q.bind(a);const rows=[];while(q.step())rows.push(q.getAsObject());return rows;}finally{q.free();}},get(s,a){return this.all(s,a)[0]||null;},backupBeforeMigration:()=>exportWithForeignKeys(native)};
}
test('persisted undo survives reopening and no-op/full cuts do not change history',async()=>{
 const SQL=await init();let native=new SQL.Database();
 try{
  native.run(fs.readFileSync(path.join(__dirname,'../src/main/db/schema.sql'),'utf8'));
  native.run('PRAGMA foreign_keys=ON');let db=adapter(native);runMigrations(db);
  native.run("INSERT INTO recordings(id,device_id,duration_ms,created_at) VALUES('r','device',1000,'now')");
  const first=applyCuts('r',1000,[{start_ms:100,end_ms:200}],db);
  applyCuts('r',1000,[{start_ms:150,end_ms:180}],db);
  assert.equal(db.get('SELECT COUNT(*) AS n FROM edl_undo').n,1);
  assert.throws(()=>applyCuts('r',1000,[{start_ms:0,end_ms:1000}],db),/entire recording/);
  applyCuts('r',1000,[{start_ms:300,end_ms:400}],db);
  const bytes=exportWithForeignKeys(native);native.close();native=new SQL.Database(bytes);
  native.run('PRAGMA foreign_keys=ON');db=adapter(native);
  assert.equal(canUndo('r',db),true);
  undoLastCut('r',db);
  assert.deepEqual(loadEdl('r',db).map(r=>[r.source_start_ms,r.source_end_ms]),first.map(r=>[r.source_start_ms,r.source_end_ms]));
  undoLastCut('r',db);assert.equal(loadEdl('r',db).length,0);assert.equal(canUndo('r',db),false);
 }finally{native.close();}
});
test('deterministic randomized cut plan preserves source order and output duration',()=>{
 let seed=1701;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%1000);
 for(let trial=0;trial<100;trial++){
  const cuts=Array.from({length:5},()=>{const a=rand()%900,b=a+1+rand()%90;return {start_ms:a,end_ms:b};});
  const r=planCuts([],1000,cuts);
  const expected=Array.from({length:1000},(_,i)=>i).filter(i=>!cuts.some(c=>i>=c.start_ms&&i<c.end_ms)).length;
  assert.equal(r.entries.at(-1).output_end_ms,expected);
  let end=0,output=0;for(const e of r.entries){assert.ok(e.source_start_ms>=end);assert.equal(e.output_start_ms,output);assert.ok(e.source_end_ms>e.source_start_ms);end=e.source_end_ms;output=e.output_end_ms;}
 }
});
