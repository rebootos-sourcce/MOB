'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const crypto=require('node:crypto');
const {createSocialVault}=require('../src/main/social/token-vault');
const {createYouTubeAccounts}=require('../src/main/social/youtube-accounts');
const {SCOPES}=require('../src/main/social/providers/google-oauth');
const a={ownerId:'owner',platform:'youtube',accountId:'channel'};
const b={...a,ownerId:'other'};
const tokens={accessToken:'access-secret-value',refreshToken:'refresh-secret-value',expiresAt:1700000000000,scopes:[SCOPES.read]};
function fixture(fn){
 const directory=fs.mkdtempSync(path.join(os.tmpdir(),'studio-social-vault-')),key=crypto.randomBytes(32);
 const safeStorage={isEncryptionAvailable:()=>true,encryptString(s){const iv=crypto.randomBytes(12),c=crypto.createCipheriv('aes-256-gcm',key,iv);return Buffer.concat([iv,c.update(s),c.final(),c.getAuthTag()]);},decryptString(blob){const d=crypto.createDecipheriv('aes-256-gcm',key,blob.subarray(0,12));d.setAuthTag(blob.subarray(-16));return Buffer.concat([d.update(blob.subarray(12,-16)),d.final()]).toString('utf8');}};
 return Promise.resolve().then(()=>fn({directory,vault:createSocialVault({safeStorage,directory}),safeStorage})).finally(()=>fs.rmSync(directory,{recursive:true,force:true}));
}
test('social token vault is account-bound, encrypted and individually revocable',()=>fixture(({directory,vault})=>{
 vault.save(a,tokens);vault.save(b,{...tokens,refreshToken:'other-key'});
 const files=fs.readdirSync(directory);assert.equal(files.length,2);
 for(const f of files)assert.equal(fs.readFileSync(path.join(directory,f)).includes(Buffer.from(tokens.refreshToken)),false);
 assert.deepEqual(vault.read(a),tokens);assert.equal(vault.read(b).refreshToken,'other-key');
 vault.clear(a);assert.equal(vault.read(a),null);assert.equal(vault.read(b).refreshToken,'other-key');
}));
test('social vault fails closed when OS encryption unavailable',()=>fixture(({vault,safeStorage})=>{
 safeStorage.isEncryptionAvailable=()=>false;assert.throws(()=>vault.save(a,tokens),/unavailable/);
}));
test('enrollment verifies exact channel, persists metadata only, outbound remains gated',()=>fixture(async({vault})=>{
 const calls=[];
 const db={run:(sql,args)=>calls.push({sql,args}),flush:async()=>{}};
 const fetchImpl=async(url,opts)=>{assert.equal(new URL(url).origin,'https://youtube.googleapis.com');assert.equal(opts.redirect,'error');return {ok:true,json:async()=>({items:[{id:'channel',snippet:{title:'Test channel'}}]})};};
 const svc=createYouTubeAccounts({db,vault,fetchImpl,clock:()=>1700000000000});
 const received={accessToken:tokens.accessToken,refreshToken:tokens.refreshToken,expiresIn:3600,scopes:[SCOPES.read,SCOPES.reply,SCOPES.publish]};
 await assert.rejects(()=>svc.enroll({ownerId:'owner',accountId:'wrong',tokens:received}),/does not match/);
 const r=await svc.enroll({ownerId:'owner',accountId:'channel',tokens:received});
 assert.equal(r.capabilities.reply,'approval_required');assert.equal(r.capabilities.publish,'approval_required');
 assert.equal(JSON.stringify(calls).includes(tokens.refreshToken),false);
 assert.equal(vault.read(a).refreshToken,tokens.refreshToken);
 await svc.disconnect(a,{revoke:async token=>assert.equal(token,tokens.refreshToken)});
 assert.equal(vault.read(a),null);assert.ok(calls.at(-1).sql.startsWith('DELETE FROM studio_accounts'));
}));
