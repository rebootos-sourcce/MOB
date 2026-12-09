'use strict';
const fs=require('node:fs/promises');
const path=require('node:path');

// Each operation owns a new directory. No source path or prior output is
// overwritten, even when the same recording is rendered concurrently.
// A failed producer is removed before a DB success row can be inserted.
async function createDerivative(root,format,produce){
  if(!['mp4','webm'].includes(format))throw new TypeError('invalid derivative format');
  await fs.mkdir(root,{recursive:true});
  const dir=await fs.mkdtemp(path.join(root,'take-'));
  const temp=path.join(dir,'partial.'+format);
  const output=path.join(dir,'output.'+format);
  try{
    const result=await produce(temp);
    const stat=await fs.lstat(temp);
    if(!stat.isFile()||stat.size<=0)throw new Error('Derivative is empty or not a regular file');
    await fs.rename(temp,output);
    return {path:output,size:stat.size,result,discard:()=>fs.rm(dir,{recursive:true,force:true})};
  }catch(error){
    try{await fs.rm(dir,{recursive:true,force:true});}catch(_){}
    throw error;
  }
}

// Only discard if registration itself failed. A failed flush can leave
// an in-memory row referencing the file; never delete that file blindly.
async function registerDerivative(artifact,insert,flush){
  try{insert();}catch(error){
    try{await artifact.discard();}catch(_){}
    throw error;
  }
  await flush();
}
module.exports={createDerivative,registerDerivative};
