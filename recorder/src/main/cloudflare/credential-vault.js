'use strict';
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');

function workerOrigin(value){
 if(typeof value!=='string'||!value.trim())throw Error('Worker URL required');
 let url;try{url=new URL(value.trim());}catch(_){throw Error('Invalid Worker URL');}
 if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash||url.pathname!=='/')throw Error('Worker URL must be an HTTPS origin');
 return url.origin;
}
function validateToken(token){
 if(typeof token!=='string'||token.length<32||token.length>4096||token.trim()!==token)throw Error('Invalid device credential');
 return token;
}
function createVault({safeStorage,directory}){
 const file=path.join(directory,'studio-device-credential.enc');
 function requireEncryption(){
  if(!safeStorage.isEncryptionAvailable()||(typeof safeStorage.getSelectedStorageBackend==='function'&&safeStorage.getSelectedStorageBackend()==='basic_text'))throw Error('Secure OS credential storage unavailable');
 }
 function save(origin,token){
  const normalized=workerOrigin(origin);validateToken(token);requireEncryption();
  const blob=safeStorage.encryptString(JSON.stringify({version:1,origin:normalized,token}));
  fs.mkdirSync(directory,{recursive:true});
  const temporary=file+'.'+crypto.randomUUID()+'.tmp';
  try{fs.writeFileSync(temporary,blob,{mode:0o600,flag:'wx'});fs.renameSync(temporary,file);}
  catch(_){throw Error('Secure credential write failed');}
  finally{try{fs.rmSync(temporary,{force:true});}catch(_){}}
 }
 function read(origin){
  if(!fs.existsSync(file))return null;
  const normalized=workerOrigin(origin);requireEncryption();
  let record;try{record=JSON.parse(safeStorage.decryptString(fs.readFileSync(file)));}catch(_){throw Error('Secure credential could not be opened');}
  if(!record||record.version!==1||record.origin!==normalized)return null;
  return validateToken(record.token);
 }
 function clear(){fs.rmSync(file,{force:true});}
 return {save,read,clear};
}
function getVault(){
 const {app,safeStorage}=require('electron');
 return createVault({safeStorage,directory:app.getPath('userData')});
}
module.exports={workerOrigin,validateToken,createVault,getVault};
