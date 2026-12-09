'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');
const {createPublicationAssets}=require('../src/main/social/publication-assets');
const account={ownerId:'device',platform:'youtube',accountId:'channel'};
async function fixture(fn){
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'atune-asset-')),source=path.join(root,'recording.mp4'),staging=path.join(root,'snapshots');
 try{
  await fs.writeFile(source,'original media');
  const db={get:(_sql,p)=>p[0]==='recording'&&p[1]==='device'?{path:source}:null};
  await fn({root,source,staging,assets:createPublicationAssets({db,root:staging,ownerId:'device'})});
 }finally{await fs.rm(root,{recursive:true,force:true});}
}
test('approved snapshot is independent of subsequent source changes',()=>fixture(async({assets,source})=>{
 const intent=await assets.stage(account,'recording');
 assert.equal(intent.bytes,14);assert.equal(intent.mime,'video/mp4');
 await fs.writeFile(source,'changed');
 const asset=await assets.open(account,intent);
 assert.equal((await asset.read(0,14)).toString(),'original media');
 await assert.rejects(()=>assets.discard(account,'recording'),/in use/);
 await asset.close();await assets.discard(account,'recording');
 assert.equal(assets.resolve(account,'recording'),null);
}));
test('owner and exact media version enforced',()=>fixture(async({assets})=>{
 await assert.rejects(()=>assets.stage({...account,ownerId:'other'},'recording'),/owner/);
 const intent=await assets.stage(account,'recording');
 await assert.rejects(()=>assets.open(account,{...intent,sha256:'b'.repeat(64)}),/unavailable/);
 await assert.rejects(()=>assets.open({...account,accountId:'other'},intent),/unavailable/);
}));
test('snapshot mutation detected before transmission',()=>fixture(async({assets,staging})=>{
 const intent=await assets.stage(account,'recording');
 const [dir]=await fs.readdir(staging);
 await fs.writeFile(path.join(staging,dir,'media.mp4'),'tampered media');
 await assert.rejects(()=>assets.open(account,intent),/changed/);
}));
