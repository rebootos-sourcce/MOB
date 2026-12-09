'use strict';
const fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto');
const {createDerivative,registerDerivative}=require('./derivative');
const MAX_BYTES=2*1024*1024*1024;
function same(a,b){return a.dev===b.dev&&a.ino===b.ino&&a.size===b.size&&a.mtimeMs===b.mtimeMs&&a.ctimeMs===b.ctimeMs;}
function createRelinker({db,root,ownerId,probe,maxBytes=MAX_BYTES}){
 if(typeof ownerId!=='string'||!ownerId||typeof probe!=='function')throw Error('Invalid relink configuration');
 const busy=new Set();
 async function relink(recordingId,selectedPath){
  if(typeof recordingId!=='string'||!recordingId||busy.has(recordingId))throw Error('Relink already running or invalid recording');
  const current=db.get('SELECT id,path,status,duration_ms FROM recordings WHERE id=?',[recordingId]);
  if(!current||current.status!=='missing'||current.path!==null)throw Error('Recording is not an unlinked metadata import');
  const format=path.extname(selectedPath).toLowerCase().slice(1);
  if(!['mp4','webm'].includes(format))throw Error('Select an MP4 or WebM recording');
  busy.add(recordingId);
  try{
   const before=await fs.lstat(selectedPath);
   if(!before.isFile()||before.isSymbolicLink()||before.size<=0||before.size>maxBytes)throw Error('Unsupported source file or size');
   const artifact=await createDerivative(root,format,async temp=>{
    await fs.copyFile(selectedPath,temp,require('node:fs').constants.COPYFILE_EXCL);
    if(!same(before,await fs.lstat(selectedPath)))throw Error('Selected file changed during copy');
    const durationMs=await probe(temp);
    if(!Number.isFinite(durationMs)||durationMs<=0)throw Error('Selected file has no validated video');
    if(Number.isFinite(current.duration_ms)&&current.duration_ms>0&&Math.abs(durationMs-current.duration_ms)>Math.max(1000,current.duration_ms*.01))throw Error('Selected video duration does not match imported metadata');
    return {durationMs};
   });
   const fresh=db.get('SELECT id,path,status,duration_ms FROM recordings WHERE id=?',[recordingId]);
   if(!fresh||fresh.status!=='missing'||fresh.path!==null||fresh.duration_ms!==current.duration_ms){await artifact.discard();throw Error('Recording changed during relink');}
   // Preserve the original and keep imported derived data untouched.
   // New cloud identity is assigned only after explicit local relink.
   const cloudKey='rec-'+crypto.randomUUID()+'.'+format;
   await registerDerivative(artifact,()=>db.run("UPDATE recordings SET path=?,device_id=?,duration_ms=?,size_bytes=?,codec=NULL,thumb=NULL,r2_key=?,status='ready' WHERE id=?",[artifact.path,ownerId,current.duration_ms>0?current.duration_ms:artifact.result.durationMs,artifact.size,cloudKey,recordingId]),()=>db.flush());
   return {ok:true,path:artifact.path,identityVerified:false};
  }finally{busy.delete(recordingId);}
 }
 return {relink};
}
module.exports={createRelinker};
