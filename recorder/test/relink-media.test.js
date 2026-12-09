'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');
const {createRelinker}=require('../src/main/relink-media');
async function fixture(fn){
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'atune-relink-')),source=path.join(root,'original.mp4');
 try{
  await fs.writeFile(source,'fixture media');
  const row={id:'imported',path:null,status:'missing',duration_ms:10000};
  let flushed=0;
  const db={get:()=>({...row}),run:(_s,a)=>{row.path=a[0];row.device_id=a[1];row.status='ready';},flush:async()=>{flushed++;}};
  const make=probe=>createRelinker({db,root:path.join(root,'managed'),ownerId:'local-device',probe});
  await fn({root,source,row,make,flushed:()=>flushed});
 }finally{await fs.rm(root,{recursive:true,force:true});}
}
test('explicit relink creates independent managed copy and persists registration',()=>fixture(async({source,row,make,flushed})=>{
 const result=await make(async()=>10000).relink('imported',source);
 assert.equal(result.identityVerified,false);assert.equal(flushed(),1);assert.equal(row.status,'ready');assert.equal(row.device_id,'local-device');assert.notEqual(row.path,source);
 assert.equal(await fs.readFile(row.path,'utf8'),'fixture media');assert.equal(await fs.readFile(source,'utf8'),'fixture media');
}));
test('duration mismatch never registers or alters selected original',()=>fixture(async({source,row,make,flushed})=>{
 await assert.rejects(()=>make(async()=>40000).relink('imported',source),/duration/);assert.equal(row.path,null);assert.equal(flushed(),0);assert.equal(await fs.readFile(source,'utf8'),'fixture media');
}));
test('existing linked recording cannot be replaced',()=>fixture(async({source,row,make})=>{
 row.path='existing';row.status='ready';await assert.rejects(()=>make(async()=>10000).relink('imported',source),/unlinked/);assert.equal(row.path,'existing');
}));
