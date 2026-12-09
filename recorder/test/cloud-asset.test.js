'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto');
const {resolveCloudAsset,loadCloudBytes,MAX_UPLOAD_BYTES}=require('../src/main/cloudflare/cloud-asset');
test('cloud selects only matching ready local recording and denies unrendered edits',()=>{
 const rec={id:'r',device_id:'d',path:'source.mp4',r2_key:'rec-r.mp4',status:'ready'},pkg={id:'p',device_id:'d',recording_id:'r',clip_id:null};
 let edited=false;
 const db={get:s=>s.includes('recordings')?rec:s.includes('production_packages')?pkg:edited?{edited:1}:null};
 assert.equal(resolveCloudAsset(db,'d','r','p').r2Key,'rec-r.mp4');
 assert.throws(()=>resolveCloudAsset(db,'other','r','p'),/matching/);
 edited=true;assert.throws(()=>resolveCloudAsset(db,'d','r','p'),/Render/);
 edited=false;pkg.clip_id='clip';assert.throws(()=>resolveCloudAsset(db,'d','r','p'),/Render/);
 pkg.clip_id=null;pkg.recording_id='other';assert.throws(()=>resolveCloudAsset(db,'d','r','p'),/matching/);
});
test('cloud byte snapshot has exact digest and cap',async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'atune-cloud-'));
 try{
  const file=path.join(dir,'source.mp4');await fs.writeFile(file,'fixture');
  const media=await loadCloudBytes({path:file});assert.equal(media.bytes,7);assert.equal(media.sha256,crypto.createHash('sha256').update('fixture').digest('hex'));
  const controller=new AbortController();controller.abort();await assert.rejects(()=>loadCloudBytes({path:file},{signal:controller.signal}));
  await fs.truncate(file,MAX_UPLOAD_BYTES+1);await assert.rejects(()=>loadCloudBytes({path:file}),/32 MiB/);
 }finally{await fs.rm(dir,{recursive:true,force:true});}
});
