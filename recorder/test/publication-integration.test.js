'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto');
const init=require('sql.js');
const {createPublishOutbox}=require('../src/main/social/publish-outbox');
const {createPublishDispatcher}=require('../src/main/social/publish-dispatcher');
const {createPublicationAssets}=require('../src/main/social/publication-assets');
const {createSessionVault}=require('../src/main/social/session-vault');
const {createYouTubeUploadProtocol,publishIntent}=require('../src/main/social/providers/youtube-upload');
const account={ownerId:'device',platform:'youtube',accountId:'channel'};
const content=Buffer.from('synthetic fixture media bytes, not live video');
const metadata={title:'Fixture title',description:'Fixture description',categoryId:'22',privacy:'private',madeForKids:false};
async function fixture(fn){
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'atune-publish-integration-'));
 const SQL=await init(),native=new SQL.Database();
 const key=crypto.randomBytes(32),safeStorage={
  isEncryptionAvailable:()=>true,
  encryptString(s){const iv=crypto.randomBytes(12),c=crypto.createCipheriv('aes-256-gcm',key,iv);return Buffer.concat([iv,c.update(s),c.final(),c.getAuthTag()]);},
  decryptString(b){const d=crypto.createDecipheriv('aes-256-gcm',key,b.subarray(0,12));d.setAuthTag(b.subarray(-16));return Buffer.concat([d.update(b.subarray(12,-16)),d.final()]).toString('utf8');}
 };
 const persisted=path.join(dir,'durable.sqlite');
 const db={exec:s=>native.run(s),run:(s,a)=>native.run(s,a),get(s,a=[]){const q=native.prepare(s);try{q.bind(a);return q.step()?q.getAsObject():null;}finally{q.free();}},flush:async()=>{await fs.writeFile(persisted,Buffer.from(native.export()));native.run('PRAGMA foreign_keys=ON');}};
 try{
  native.run('PRAGMA foreign_keys=ON');
  for(const f of ['schema.sql','social-schema.sql','social-publish-schema.sql'])native.run(await fs.readFile(path.join(__dirname,'../src/main/db',f),'utf8'));
  const source=path.join(dir,'source.mp4');await fs.writeFile(source,content);
  native.run("INSERT INTO recordings(id,device_id,path,status,created_at) VALUES(?,?,?,'ready','now')",['recording','device',source]);
  native.run("INSERT INTO studio_accounts(owner_id,platform,account_id,status,capabilities_json,updated_at) VALUES(?,?,?,'connected',?,'now')",[account.ownerId,account.platform,account.accountId,'{"publish":"supported"}']);
  const assets=createPublicationAssets({db,root:path.join(dir,'assets'),ownerId:account.ownerId});
  const outbox=createPublishOutbox(db,{resolveAsset:(id,a)=>assets.resolve(a,id),clock:()=>1700000000000});
  const vault=createSessionVault({safeStorage,directory:path.join(dir,'sessions')});
  const intent=publishIntent(account,{...await assets.stage(account,'recording'),...metadata});
  await fn({dir,db,assets,outbox,vault,intent,persisted,SQL});
 }finally{native.close();await fs.rm(dir,{recursive:true,force:true});}
}
function transport({fail=false,vault,jobId,intent,requests}){
 const session='https://www.googleapis.com/upload/youtube/v3/videos?upload_id=fixture';
 return createYouTubeUploadProtocol({account,manifest:{publish:'supported'},accessToken:'fixture',fetchImpl:async(raw,opts)=>{
  const u=new URL(raw);requests.push([opts.method,u.pathname]);
  if(u.pathname.endsWith('/channels'))return new Response(JSON.stringify({items:[{id:account.accountId}]}));
  if(opts.method==='POST'){assert.equal(JSON.parse(opts.body).status.privacyStatus,'private');return new Response(null,{status:200,headers:{Location:session}});}
  const digest=crypto.createHash('sha256').update(JSON.stringify(intent)).digest('hex');
  assert.equal(vault.read(account,jobId,digest).offset,0);
  assert.deepEqual(opts.body,content);
  if(fail)throw Error('Ambiguous provider result');
  return new Response(JSON.stringify({id:'video',snippet:{channelId:account.accountId},status:{privacyStatus:'private'}}));
 }});
}
for(const fail of [false,true]){
 test('full publication fixture '+(fail?'uncertain outcome':'verified receipt'),()=>fixture(async({db,assets,outbox,vault,intent,persisted,SQL})=>{
  const {jobId}=await outbox.enqueue(account,intent,{approved:true,intent});
  const requests=[];
  const dispatcher=createPublishDispatcher({outbox,sessionVault:vault,openVerifiedAsset:(a,i)=>assets.open(a,i),protocolFor:()=>transport({fail,vault,jobId,intent,requests}),stillAuthorized:()=>db.get('SELECT status FROM studio_accounts WHERE owner_id=? AND platform=? AND account_id=?',[account.ownerId,account.platform,account.accountId])?.status==='connected'});
  const r=await dispatcher.dispatch(account,jobId);
  assert.equal(r.state,fail?'unknown':'sent');
  const readback=new SQL.Database(await fs.readFile(persisted));
  try{const row=readback.exec('SELECT state,remote_id FROM studio_outbox')[0].values[0];assert.deepEqual(row,[fail?'unknown':'sent',fail?null:'video']);}finally{readback.close();}
  const digest=crypto.createHash('sha256').update(JSON.stringify(intent)).digest('hex');
  assert.equal(!!vault.read(account,jobId,digest),fail);
  assert.equal((await dispatcher.dispatch(account,jobId)).state,'not_claimed');
  assert.equal(requests.filter(x=>x[0]==='POST').length,1);
  assert.equal(requests.filter(x=>x[0]==='PUT').length,1);
 }));
}
