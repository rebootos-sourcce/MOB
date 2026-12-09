'use strict';
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const {accountKey}=require('../../shared/social-contract');
const {sessionUrl}=require('./providers/youtube-upload');
function createSessionVault({safeStorage,directory}){
 function secure(){if(!safeStorage.isEncryptionAvailable()||safeStorage.getSelectedStorageBackend?.()==='basic_text')throw Error('Secure session storage unavailable');}
 function key(account,jobId){
  if(typeof jobId!=='string'||!jobId||jobId.length>512)throw Error('Invalid job identity');
  return JSON.stringify([accountKey(account),jobId]);
 }
 function file(id){return path.join(directory,crypto.createHash('sha256').update(id).digest('hex')+'.enc');}
 function save(account,jobId,checkpoint){
  secure();const id=key(account,jobId);
  if(!checkpoint||!Number.isSafeInteger(checkpoint.offset)||checkpoint.offset<0||!Number.isSafeInteger(checkpoint.bytes)||checkpoint.bytes<=0||checkpoint.offset>checkpoint.bytes||!(/^[a-f0-9]{64}$/).test(checkpoint.payloadDigest))throw Error('Invalid upload checkpoint');
  const record={id,version:1,session:sessionUrl(checkpoint.session),offset:checkpoint.offset,bytes:checkpoint.bytes,payloadDigest:checkpoint.payloadDigest};
  fs.mkdirSync(directory,{recursive:true,mode:0o700});const final=file(id),tmp=final+'.'+crypto.randomUUID()+'.tmp';
  try{fs.writeFileSync(tmp,safeStorage.encryptString(JSON.stringify(record)),{mode:0o600,flag:'wx'});fs.renameSync(tmp,final);}
  finally{try{fs.rmSync(tmp,{force:true});}catch(_){}}
 }
 function read(account,jobId,payloadDigest){
  const id=key(account,jobId),p=file(id);
  if(!fs.existsSync(p))return null;secure();
  let record;try{record=JSON.parse(safeStorage.decryptString(fs.readFileSync(p)));}catch(_){throw Error('Upload session could not be opened');}
  if(record.id!==id||record.version!==1||record.payloadDigest!==payloadDigest||!Number.isSafeInteger(record.bytes)||record.bytes<=0||!Number.isSafeInteger(record.offset)||record.offset<0||record.offset>record.bytes)throw Error('Upload session identity mismatch');
  return {session:sessionUrl(record.session),offset:record.offset,bytes:record.bytes,payloadDigest:record.payloadDigest};
 }
 function clear(account,jobId){fs.rmSync(file(key(account,jobId)),{force:true});}
 return {save,read,clear};
}
module.exports={createSessionVault};
