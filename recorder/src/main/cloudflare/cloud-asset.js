'use strict';
const fs=require('node:fs/promises'),crypto=require('node:crypto'),path=require('node:path');
const MAX_UPLOAD_BYTES=32*1024*1024;
function resolveCloudAsset(db,ownerId,recordingId,packageId){
 const rec=db.get('SELECT * FROM recordings WHERE id=?',[recordingId]);
 const pkg=db.get('SELECT * FROM production_packages WHERE id=?',[packageId]);
 if(!rec||!pkg||rec.device_id!==ownerId||pkg.device_id!==ownerId||pkg.recording_id!==rec.id||rec.status!=='ready'||!rec.path)throw Error('Select a ready local recording and matching production package');
 if(pkg.clip_id||db.get('SELECT 1 AS edited FROM edl_entries WHERE recording_id=? LIMIT 1',[recordingId]))throw Error('Render edits or clips as a separate recording and generate its own package before cloud sharing');
 const ext=path.extname(rec.path).toLowerCase();
 if(!['.mp4','.webm'].includes(ext)||typeof rec.r2_key!=='string'||!(/^rec-[A-Za-z0-9_-]{1,128}\.(mp4|webm)$/).test(rec.r2_key)||!rec.r2_key.endsWith(ext))throw Error('Cloud media identity unavailable');
 return {recordingId:rec.id,path:rec.path,r2Key:rec.r2_key,mimeType:ext==='.webm'?'video/webm':'video/mp4'};
}
async function loadCloudBytes(asset,{signal}={}){
 signal?.throwIfAborted();
 const stat=await fs.lstat(asset.path);
 if(!stat.isFile()||stat.size<1||stat.size>MAX_UPLOAD_BYTES)throw Error('Cloud sharing supports files up to 32 MiB; keep larger recordings local');
 const handle=await fs.open(asset.path,'r');
 try{
  const before=await handle.stat();
  if(before.dev!==stat.dev||before.ino!==stat.ino||before.size!==stat.size)throw Error('Cloud media changed before read');
  const data=Buffer.alloc(stat.size);let offset=0;
  while(offset<data.length){
   signal?.throwIfAborted();
   const r=await handle.read(data,offset,Math.min(1024*1024,data.length-offset),offset);
   if(!r.bytesRead)throw Error('Cloud media changed during read');offset+=r.bytesRead;
  }
  const after=await handle.stat();
  if(before.size!==after.size||before.mtimeMs!==after.mtimeMs||before.ctimeMs!==after.ctimeMs)throw Error('Cloud media changed during read');
  return {data,bytes:data.length,sha256:crypto.createHash('sha256').update(data).digest('hex')};
 }finally{await handle.close();}
}
module.exports={resolveCloudAsset,loadCloudBytes,MAX_UPLOAD_BYTES};
