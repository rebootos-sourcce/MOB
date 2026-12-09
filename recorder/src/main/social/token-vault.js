'use strict';
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const {accountKey}=require('../../shared/social-contract');
const digest=value=>crypto.createHash('sha256').update(value).digest('hex');
function tokenString(value){return typeof value==='string'&&value.length>0&&value.length<=16384&&!Array.from(value).some(c=>c.charCodeAt(0)<32);}
function validate(record){
 if(!record||!tokenString(record.accessToken)||!tokenString(record.refreshToken)||!Number.isSafeInteger(record.expiresAt)||record.expiresAt<=0||!Array.isArray(record.scopes)||!record.scopes.length||record.scopes.some(s=>!tokenString(s)||s.length>512))throw Error('Invalid social token record');
 return {accessToken:record.accessToken,refreshToken:record.refreshToken,expiresAt:record.expiresAt,scopes:[...new Set(record.scopes)].sort()};
}
function createSocialVault({safeStorage,directory}){
 function requireSecure(){
  if(!safeStorage.isEncryptionAvailable()||(typeof safeStorage.getSelectedStorageBackend==='function'&&safeStorage.getSelectedStorageBackend()==='basic_text'))throw Error('Secure OS credential storage unavailable');
 }
 function locate(account){return path.join(directory,digest(accountKey(account))+'.enc');}
 function save(account,tokens){
  requireSecure();
  const file=locate(account),data=validate(tokens);
  const bytes=safeStorage.encryptString(JSON.stringify({version:1,account:accountKey(account),tokens:data}));
  fs.mkdirSync(directory,{recursive:true,mode:0o700});
  const temporary=file+'.'+crypto.randomUUID()+'.tmp';
  try{fs.writeFileSync(temporary,bytes,{mode:0o600,flag:'wx'});fs.renameSync(temporary,file);}
  catch(_){throw Error('Social credential write failed');}
  finally{try{fs.rmSync(temporary,{force:true});}catch(_){}}
 }
 function read(account){
  const file=locate(account);
  if(!fs.existsSync(file))return null;
  requireSecure();
  let record;
  try{record=JSON.parse(safeStorage.decryptString(fs.readFileSync(file)));}catch(_){throw Error('Social credential could not be opened');}
  if(!record||record.version!==1||record.account!==accountKey(account))throw Error('Social credential identity mismatch');
  return validate(record.tokens);
 }
 function clear(account){fs.rmSync(locate(account),{force:true});}
 return {save,read,clear};
}
function getSocialVault(){
 const {app,safeStorage}=require('electron');
 return createSocialVault({safeStorage,directory:path.join(app.getPath('userData'),'studio-social-vault')});
}
module.exports={createSocialVault,getSocialVault};
