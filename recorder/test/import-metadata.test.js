'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const init=require('sql.js');
const {importMetadata}=require('../src/main/db/import-metadata');
const rec={id:'new',device_id:'device',path:'/private/do-not-touch.mp4',thumb:'/private/file.png',r2_key:'secret',status:'ready',created_at:'now'};
const bundle=tables=>({kind:'mob-library-export',version:1,tables});
async function fixture(fn){
 const SQL=await init(),native=new SQL.Database();
 const db={exec:s=>native.run(s),run:(s,a)=>native.run(s,a),all(s,a=[]){const q=native.prepare(s);try{q.bind(a);const rows=[];while(q.step())rows.push(q.getAsObject());return rows;}finally{q.free();}},get(s,a){return this.all(s,a)[0]||null;}};
 try{native.run(fs.readFileSync(path.join(__dirname,'../src/main/db/schema.sql'),'utf8'));native.run('PRAGMA foreign_keys=ON');await fn(db);}finally{native.close();}
}
test('metadata only import strips external file and cloud references',()=>fixture(db=>{
 const r=importMetadata(db,bundle({recordings:[rec],markers:[{id:100,recording_id:'new',type:'chapter',at_ms:10,created_at:'now'}]}));
 const row=db.get('SELECT * FROM recordings');assert.equal(row.path,null);assert.equal(row.thumb,null);assert.equal(row.r2_key,null);assert.equal(row.status,'missing');assert.equal(r.mediaRelinkRequired,true);
 assert.equal(db.get('SELECT COUNT(*) AS n FROM markers').n,1);
 importMetadata(db,bundle({recordings:[rec],markers:[{id:100,recording_id:'new',type:'chapter',at_ms:10,created_at:'now'}]}));
 assert.equal(db.get('SELECT COUNT(*) AS n FROM markers').n,1);
}));
test('unknown SQL column rolls back complete import, not partial state',()=>fixture(db=>{
 assert.throws(()=>importMetadata(db,bundle({recordings:[rec],markers:[{recording_id:'new',type:'chapter',at_ms:1,created_at:'now','id) VALUES (1); --':1}]})),/column/);
 assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n,0);
}));
test('parent-first import and cross-recording reference isolation',()=>fixture(db=>{
 db.run("INSERT INTO recordings(id,device_id,created_at) VALUES('existing','device','now')");
 db.run("INSERT INTO clips(id,recording_id,type,start_ms,end_ms,created_at) VALUES('foreign','existing','clip',0,100,'now')");
 assert.throws(()=>importMetadata(db,bundle({recordings:[rec],production_packages:[{id:'pkg',device_id:'device',recording_id:'new',clip_id:'foreign',created_at:'now'}]})),/Cross-recording/);
 const r=importMetadata(db,bundle({recordings:[rec],clips:[{id:'clip',recording_id:'new',type:'clip',start_ms:0,end_ms:100,created_at:'now'}],production_packages:[{id:'pkg',device_id:'device',recording_id:'new',clip_id:'clip',created_at:'now'}]}));
 assert.equal(r.inserted.production_packages,1);
}));
