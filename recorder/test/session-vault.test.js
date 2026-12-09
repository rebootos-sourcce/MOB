'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const crypto=require('node:crypto');
const {createSessionVault}=require('../src/main/social/session-vault');
test('encrypted session is scoped to account, job and approval digest',()=>{
 const directory=fs.mkdtempSync(path.join(os.tmpdir(),'atune-session-')),key=crypto.randomBytes(32);
 const storage={isEncryptionAvailable:()=>true,encryptString(s){const iv=crypto.randomBytes(12),c=crypto.createCipheriv('aes-256-gcm',key,iv);return Buffer.concat([iv,c.update(s),c.final(),c.getAuthTag()]);},decryptString(b){const d=crypto.createDecipheriv('aes-256-gcm',key,b.subarray(0,12));d.setAuthTag(b.subarray(-16));return Buffer.concat([d.update(b.subarray(12,-16)),d.final()]).toString('utf8');}};
 const v=createSessionVault({safeStorage:storage,directory}),a={ownerId:'one',platform:'youtube',accountId:'channel'},d='a'.repeat(64),checkpoint={session:'https://www.googleapis.com/upload/youtube/v3/videos?upload_id=private-fixture',offset:1,bytes:3,payloadDigest:d};
 try{
  v.save(a,'job',checkpoint);assert.deepEqual(v.read(a,'job',d),checkpoint);
  assert.equal(v.read({...a,ownerId:'two'},'job',d),null);
  assert.throws(()=>v.read(a,'job','b'.repeat(64)),/mismatch/);
  assert.equal(fs.readFileSync(path.join(directory,fs.readdirSync(directory)[0])).includes(Buffer.from('private-fixture')),false);
  v.clear(a,'job');assert.equal(v.read(a,'job',d),null);
 }finally{fs.rmSync(directory,{recursive:true,force:true});}
});
