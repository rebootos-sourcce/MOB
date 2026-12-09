'use strict';
const fs=require('node:fs/promises');
const path=require('node:path');
// Final video is published without replacing a preexisting path.
// Same-directory staging permits an atomic hard link on supported volumes.
// Unsupported filesystems fail closed and the raw original stays intact.
async function saveFinalVideo(output,format,produce,{signal}={}){
 if(!['mp4','webm'].includes(format)||path.extname(output).toLowerCase()!=='.'+format)throw Error('Output extension does not match recording format');
 const dir=path.dirname(output);
 await fs.mkdir(dir,{recursive:true});
 try{await fs.lstat(output);throw Error('Output already exists; select a new filename');}
 catch(err){if(err.code!=='ENOENT')throw err;}
 const staging=await fs.mkdtemp(path.join(dir,'.atune-finalize-'));
 const temp=path.join(staging,'partial.'+format);
 try{
  signal?.throwIfAborted();
  const result=await produce(temp);
  signal?.throwIfAborted();
  const stat=await fs.lstat(temp);
  if(!stat.isFile()||stat.size===0)throw Error('Final video is empty or invalid');
  const handle=await fs.open(temp,'r+');try{await handle.sync();}finally{await handle.close();}
  signal?.throwIfAborted();
  try{await fs.link(temp,output);}
  catch(err){if(err.code==='EEXIST')throw Error('Output already exists; select a new filename');throw Error('Cannot safely publish on this volume: '+err.code);}
  return {...result,output,sizeBytes:stat.size};
 }finally{try{await fs.rm(staging,{recursive:true,force:true});}catch(_){}}
}
module.exports={saveFinalVideo};
