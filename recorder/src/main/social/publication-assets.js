'use strict';
const fs=require('node:fs');
const fsp=require('node:fs/promises');
const path=require('node:path');
const crypto=require('node:crypto');
const {pipeline}=require('node:stream/promises');
const {Transform}=require('node:stream');
const {accountKey}=require('../../shared/social-contract');
const MAX_BYTES=2*1024*1024*1024;
const identity=x=>crypto.createHash('sha256').update(x).digest('hex');
const mimeOf=p=>({'.mp4':'video/mp4','.webm':'video/webm'})[path.extname(p).toLowerCase()];
function unchanged(a,b){return a.dev===b.dev&&a.ino===b.ino&&a.size===b.size&&a.mtimeMs===b.mtimeMs&&a.ctimeMs===b.ctimeMs;}
async function hashFile(handle,size){
 const hash=crypto.createHash('sha256'),buf=Buffer.alloc(1024*1024);
 for(let at=0;at<size;){
  const n=Math.min(buf.length,size-at),r=await handle.read(buf,0,n,at);
  if(r.bytesRead!==n)throw Error('Media changed while hashing');
  hash.update(buf.subarray(0,n));at+=n;
 }
 return hash.digest('hex');
}
function createPublicationAssets({db,root,ownerId,maxBytes=MAX_BYTES}){
 if(typeof ownerId!=='string'||!ownerId||!Number.isSafeInteger(maxBytes)||maxBytes<1||maxBytes>MAX_BYTES)throw Error('Invalid asset service configuration');
 const snapshots=new Map();
 const checkAccount=a=>{accountKey(a);if(a.ownerId!==ownerId)throw Error('Asset owner mismatch');};
 const key=(a,id)=>JSON.stringify([accountKey(a),id]);
 async function stage(account,contentId){
  checkAccount(account);
  if(typeof contentId!=='string'||!contentId||contentId.length>512)throw Error('Invalid recording identity');
  const row=db.get("SELECT path FROM recordings WHERE id=? AND device_id=? AND status='ready'",[contentId,ownerId]);
  if(!row||!row.path)throw Error('Recording not available');
  const mime=mimeOf(row.path);
  if(!mime)throw Error('Unsupported media extension');
  const original=await fsp.lstat(row.path);
  if(!original.isFile()||original.isSymbolicLink()||original.size<=0||original.size>maxBytes)throw Error('Unsupported media size or file');
  const src=await fsp.open(row.path,'r');
  let dir;
  try{
   if(!unchanged(original,await src.stat()))throw Error('Media changed before snapshot');
   await fsp.mkdir(root,{recursive:true,mode:0o700});
   dir=await fsp.mkdtemp(path.join(root,'publication-'));
   const snapshot=path.join(dir,'media'+path.extname(row.path).toLowerCase());
   const hash=crypto.createHash('sha256');let bytes=0;
   const meter=new Transform({transform(chunk,_enc,cb){
    bytes+=chunk.length;
    if(bytes>original.size||bytes>maxBytes)return cb(Error('Media grew during snapshot'));
    hash.update(chunk);cb(null,chunk);
   }});
   await pipeline(src.createReadStream({autoClose:false}),meter,fs.createWriteStream(snapshot,{flags:'wx',mode:0o600}));
   if(bytes!==original.size||!unchanged(original,await src.stat()))throw Error('Media changed during snapshot');
   const sha256=hash.digest('hex'),version=identity(JSON.stringify([contentId,sha256,bytes,mime]));
   const id=key(account,contentId),prior=snapshots.get(id);
   if(prior&&prior.inUse)throw Error('Publication asset is in use');
   const entry={contentId,version,sha256,bytes,mime,snapshot,dir,inUse:false};
   snapshots.set(id,entry);dir=null;
   if(prior)await fsp.rm(prior.dir,{recursive:true,force:true}).catch(()=>{});
   return {contentId,version,sha256,bytes,mime};
  }finally{await src.close();if(dir)await fsp.rm(dir,{recursive:true,force:true}).catch(()=>{});}
 }
 function resolve(account,contentId){
  checkAccount(account);const e=snapshots.get(key(account,contentId));
  return e?{version:e.version,sha256:e.sha256,bytes:e.bytes,mime:e.mime}:null;
 }
 async function open(account,intent){
  checkAccount(account);
  const e=snapshots.get(key(account,intent.contentId));
  if(!e||e.inUse||['version','sha256','bytes','mime'].some(k=>e[k]!==intent[k]))throw Error('Approved snapshot unavailable');
  e.inUse=true;let handle;
  try{
   const before=await fsp.lstat(e.snapshot);
   if(!before.isFile()||before.size!==e.bytes)throw Error('Approved snapshot changed');
   handle=await fsp.open(e.snapshot,'r');
   if(!unchanged(before,await handle.stat())||await hashFile(handle,e.bytes)!==e.sha256||!unchanged(before,await handle.stat()))throw Error('Approved snapshot changed');
   let closed=false;
   return {version:e.version,sha256:e.sha256,bytes:e.bytes,
    async read(offset,count){
     if(closed||!Number.isSafeInteger(offset)||!Number.isSafeInteger(count)||offset<0||count<1||count>8*1024*1024||offset+count>e.bytes)throw Error('Invalid media read');
     if(!unchanged(before,await handle.stat()))throw Error('Approved snapshot changed');
     const buf=Buffer.alloc(count),r=await handle.read(buf,0,count,offset);
     if(r.bytesRead!==count||!unchanged(before,await handle.stat()))throw Error('Approved snapshot changed');
     return buf;
    },
    async close(){if(!closed){closed=true;try{await handle.close();}finally{e.inUse=false;}}}
   };
  }catch(err){if(handle)await handle.close().catch(()=>{});e.inUse=false;throw err;}
 }
 async function discard(account,contentId){
  checkAccount(account);const id=key(account,contentId),e=snapshots.get(id);
  if(!e)return false;if(e.inUse)throw Error('Publication asset is in use');
  snapshots.delete(id);await fsp.rm(e.dir,{recursive:true,force:true});return true;
 }
 return {stage,resolve,open,discard};
}
module.exports={createPublicationAssets};
