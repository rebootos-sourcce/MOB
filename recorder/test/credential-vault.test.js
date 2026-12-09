'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const crypto=require('node:crypto');
const {workerOrigin,createVault}=require('../src/main/cloudflare/credential-vault');
const origin='https://worker.example.invalid',token='test-device-key-012345678901234567890';
function fixture(fn){
 const directory=fs.mkdtempSync(path.join(os.tmpdir(),'studio-vault-'));
 const key=crypto.randomBytes(32),iv=crypto.randomBytes(12);
 const safeStorage={isEncryptionAvailable:()=>true,getSelectedStorageBackend:()=> 'test-fixture',encryptString(s){
  const cipher=crypto.createCipheriv('aes-256-gcm',key,iv);return Buffer.concat([cipher.update(s,'utf8'),cipher.final(),cipher.getAuthTag()]);
 },decryptString(b){
  const cipher=crypto.createDecipheriv('aes-256-gcm',key,iv);cipher.setAuthTag(b.subarray(-16));return Buffer.concat([cipher.update(b.subarray(0,-16)),cipher.final()]).toString('utf8');
 }};
 try{fn({directory,safeStorage,vault:createVault({directory,safeStorage})});}finally{fs.rmSync(directory,{recursive:true,force:true});}
}
test('vault saves ciphertext, binds to exact HTTPS origin and clears',()=>fixture(({directory,vault})=>{
 assert.equal(vault.read(origin),null);vault.save(origin,token);
 const file=fs.readFileSync(path.join(directory,'studio-device-credential.enc'));
 assert.equal(file.includes(Buffer.from(token)),false);
 assert.equal(vault.read(origin),token);
 assert.equal(vault.read('https://other.example.invalid'),null);
 vault.clear();assert.equal(vault.read(origin),null);
}));
test('vault refuses unavailable or plaintext OS encryption',()=>fixture(({directory,safeStorage})=>{
 safeStorage.isEncryptionAvailable=()=>false;
 assert.throws(()=>createVault({directory,safeStorage}).save(origin,token),/unavailable/);
 safeStorage.isEncryptionAvailable=()=>true;safeStorage.getSelectedStorageBackend=()=> 'basic_text';
 assert.throws(()=>createVault({directory,safeStorage}).save(origin,token),/unavailable/);
 assert.deepEqual(fs.readdirSync(directory),[]);
}));
test('worker origins do not allow credentials, paths or insecure schemes',()=>{
 assert.equal(workerOrigin(origin+'/'),origin);
 for(const value of ['http://worker.example.invalid','https://u:p@worker.example.invalid','https://worker.example.invalid/path','https://worker.example.invalid/?q=1','https://worker.example.invalid/#x'])assert.throws(()=>workerOrigin(value));
});
