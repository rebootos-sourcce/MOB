'use strict';
const fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto');
// Unique exclusive temp, flush file bytes, same-directory replacement.
// Do not claim power-loss durability across all OS/filesystem configurations.
async function atomicWrite(destination,data,io=fs){
 await io.mkdir(path.dirname(destination),{recursive:true});
 const temp=destination+'.tmp-'+crypto.randomUUID();
 let handle,owned=false;
 try{
  handle=await io.open(temp,'wx',0o600);owned=true;
  await handle.writeFile(data);await handle.sync();await handle.close();handle=null;
  await io.rename(temp,destination);
  owned=false;
 }finally{
  if(handle)try{await handle.close();}catch(_){}
  if(owned)try{await io.unlink(temp);}catch(_){}
 }
}
module.exports={atomicWrite};
