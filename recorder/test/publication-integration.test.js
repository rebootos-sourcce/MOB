'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto');
const init=require('sql.js');
const {createInbox}=require('../src/main/social/inbox');
const {createWorkspace}=require('../src/main/social/workspace');
const {createReplyOutbox}=require('../src/main/social/reply-outbox');
const {createYouTubeReader}=require('../src/main/social/providers/youtube-reader');
const {createYouTubeReplyDispatcher}=require('../src/main/social/providers/youtube-reply');
const {replyIntent}=require('../src/shared/social-contract');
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
 const db={exec:s=>native.run(s),run:(s,a)=>native.run(s,a),get(s,a=[]){const q=native.prepare(s);try{q.bind(a);return q.step()?q.getAsObject():null;}finally{q.free();}},all(s,a=[]){const q=native.prepare(s),rows=[];try{q.bind(a);while(q.step())rows.push(q.getAsObject());return rows;}finally{q.free();}},flush:async()=>{await fs.writeFile(persisted,Buffer.from(native.export()));native.run('PRAGMA foreign_keys=ON');}};
 try{
  native.run('PRAGMA foreign_keys=ON');
  for(const f of ['schema.sql','social-schema.sql','social-approval-schema.sql','social-inbox-schema.sql','social-publish-schema.sql'])native.run(await fs.readFile(path.join(__dirname,'../src/main/db',f),'utf8'));
  const source=path.join(dir,'source.mp4');await fs.writeFile(source,content);
  native.run("INSERT INTO recordings(id,device_id,path,status,created_at) VALUES(?,?,?,'ready','now')",['recording','device',source]);
  native.run("INSERT INTO studio_accounts(owner_id,platform,account_id,status,capabilities_json,updated_at) VALUES(?,?,?,'connected',?,'now')",[account.ownerId,account.platform,account.accountId,'{"publish":"supported","reply":"supported","listComments":"supported","listReplies":"supported"}']);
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

test('publication to inbox to explicitly approved reply and persistent readback',()=>fixture(async({db,assets,outbox,vault,intent,persisted,SQL})=>{
 const {jobId}=await outbox.enqueue(account,intent,{approved:true,intent});
 const dispatch=createPublishDispatcher({outbox,sessionVault:vault,openVerifiedAsset:(a,i)=>assets.open(a,i),protocolFor:()=>transport({vault,jobId,intent,requests:[]}),stillAuthorized:()=>true});
 const published=await dispatch.dispatch(account,jobId);assert.equal(published.state,'sent');
 const video=published.remoteId,keys=[account.ownerId,account.platform,account.accountId],stamp='2026-12-09T01:00:00.000Z';
 // Publication receipt automatically registers the exact owned post.
 assert.equal(db.get('SELECT content_id FROM studio_posts WHERE owner_id=? AND platform=? AND account_id=? AND post_id=?',[...keys,video]).content_id,intent.contentId);
 const incoming={id:'comment-1',snippet:{videoId:video,textDisplay:'<script>literal feedback</script>',updatedAt:stamp}};
 const second={id:'comment-2',snippet:{videoId:video,textDisplay:'Can you explain this?',updatedAt:stamp}};
 const replyText='Yes, here is the explanation.';
 let sent=null,posts=0,limited=false;
 const manifest={publish:'supported',listComments:'supported',listReplies:'supported',reply:'supported'};
 const fetchImpl=async(raw,opts)=>{
  const u=new URL(raw),resource=u.pathname.split('/').at(-1);assert.equal(u.origin,'https://youtube.googleapis.com');assert.equal(opts.redirect,'error');
  const ok=data=>new Response(JSON.stringify(data));
  if(resource==='channels')return ok({items:[{id:account.accountId}]});
  if(resource==='videos')return ok({items:[{id:video,snippet:{channelId:account.accountId}}]});
  if(resource==='commentThreads'){
   if(limited)return new Response(JSON.stringify({error:{errors:[{reason:'quotaExceeded'}]}}),{status:403});
   return ok({items:[incoming,second].map(c=>({id:'thread-'+c.id,snippet:{videoId:video,channelId:account.accountId,topLevelComment:c,totalReplyCount:sent&&c.id===incoming.id?1:0}}))});
  }
  if(resource==='comments'&&opts.method==='POST'){
   posts++;assert.deepEqual(JSON.parse(opts.body),{snippet:{parentId:incoming.id,textOriginal:replyText}});
   sent={id:'reply-1',snippet:{parentId:incoming.id,videoId:video,authorChannelId:{value:account.accountId},textOriginal:replyText,textDisplay:replyText,updatedAt:'2026-12-09T01:01:00.000Z'}};
   return ok(sent);
  }
  if(resource==='comments'&&u.searchParams.has('parentId'))return ok({items:sent?[sent]:[]});
  if(resource==='comments')return ok({items:[incoming,second,sent].filter(c=>c&&c.id===u.searchParams.get('id'))});
  throw Error('Unexpected fixture request');
 };
 const reader=createYouTubeReader({account,manifest,accessToken:'fixture',fetchImpl});
 const inbox=createInbox(db),workspace=createWorkspace(db,account.ownerId);
 const first=await reader.listVideoComments(video);
 assert.equal(first.complete,true);assert.equal(first.records.length,2);
 assert.equal((await inbox.ingest(account,video,first,{attemptedAt:stamp})).inserted,2);
 assert.equal((await inbox.ingest(account,video,first,{attemptedAt:stamp})).unchanged,2);
 assert.deepEqual(workspace.list().map(c=>c.body).sort(),[incoming.snippet.textDisplay,second.snippet.textDisplay].sort());
 assert.equal(workspace.list({search:'literal feedback'}).length,1);
 assert.equal(createWorkspace(db,'other-device').list().length,0);
 const draft=await workspace.saveDraft({platform:account.platform,accountId:account.accountId,postId:video,commentId:incoming.id,text:replyText});
 const reply=replyIntent(account,{remotePostId:video,remoteCommentId:incoming.id,draftId:draft.draftId,version:String(draft.version),text:replyText});
 const replies=createReplyOutbox(db,{clock:()=>Date.parse(stamp)});
 await assert.rejects(()=>replies.enqueue(account,reply,{...reply,approved:false}));
 const approved=await replies.enqueue(account,reply,{...reply,approved:true});
 const sender=createYouTubeReplyDispatcher({account,manifest,accessToken:'fixture',fetchImpl,outbox:replies});
 assert.equal((await sender.send(approved.jobId)).state,'sent');
 assert.equal((await sender.send(approved.jobId)).state,'not_claimed');assert.equal(posts,1);
 const next=await reader.listVideoComments(video);assert.equal(next.records.length,3);
 await inbox.ingest(account,video,next,{attemptedAt:'2026-12-09T01:01:00Z'});
 assert.equal(workspace.list().find(c=>c.commentId==='reply-1').parentId,incoming.id);
 limited=true;const partial=await reader.listVideoComments(video);assert.equal(partial.complete,false);
 await inbox.ingest(account,video,partial,{attemptedAt:'2026-12-09T01:02:00Z'});
 assert.equal(workspace.list().length,3);assert.ok(workspace.list().every(c=>c.syncReason==='rate_limit'));
 const saved=new SQL.Database(await fs.readFile(persisted));
 try{
  assert.deepEqual(saved.exec('SELECT operation,state,remote_id FROM studio_outbox ORDER BY operation')[0].values,[['publish','sent',video],['reply','sent','reply-1']]);
  assert.equal(saved.exec('SELECT COUNT(*) FROM studio_comments')[0].values[0][0],3);
 }finally{saved.close();}
 console.log('STUDIO_ENGAGEMENT_FIXTURE '+JSON.stringify({published:1,seededComments:2,ingestedComments:2,readbackReplies:1,duplicatePosts:posts-1,partialPreserved:3,ownerIsolation:true,provider:'fixture'}));
}));

test('lost upload response can reconcile exact existing session without media retransmission',()=>fixture(async({db,assets,outbox,vault,intent,persisted,SQL})=>{
 const {jobId}=await outbox.enqueue(account,intent,{approved:true,intent});
 const requests=[],queries=[];
 const dispatcher=createPublishDispatcher({outbox,sessionVault:vault,openVerifiedAsset:(a,i)=>assets.open(a,i),protocolFor:()=>transport({fail:true,vault,jobId,intent,requests}),stillAuthorized:()=>true});
 assert.equal((await dispatcher.dispatch(account,jobId)).state,'unknown');
 let outcome='incomplete',authorized=true;
 const reconciler=createPublishDispatcher({outbox,sessionVault:vault,openVerifiedAsset:()=>{throw Error('Must not open media');},stillAuthorized:()=>authorized,protocolFor:()=>createYouTubeUploadProtocol({account,manifest:{publish:'supported'},accessToken:'fixture',fetchImpl:async(raw,opts)=>{
  const url=new URL(raw);queries.push(opts.method);
  if(url.pathname.endsWith('/channels'))return new Response(JSON.stringify({items:[{id:account.accountId}]}));
  assert.equal(opts.method,'PUT');assert.equal(opts.headers['Content-Length'],'0');assert.equal(opts.headers['Content-Range'],'bytes */'+intent.bytes);assert.equal(opts.body,undefined);
  if(outcome==='incomplete')return new Response(null,{status:308});
  if(outcome==='expired')return new Response(null,{status:410});
  return new Response(JSON.stringify({id:'reconciled-video',snippet:{channelId:account.accountId},status:{privacyStatus:'private'}}));
 }})});
 authorized=false;assert.equal((await reconciler.reconcile(account,jobId)).reason,'authorization_unavailable');assert.equal(queries.length,0);
 authorized=true;assert.equal((await reconciler.reconcile(account,jobId)).state,'unknown');
 outcome='expired';assert.equal((await reconciler.reconcile(account,jobId)).reason,'session_expired');
 outcome='uploaded';assert.deepEqual(await reconciler.reconcile(account,jobId),{state:'sent',remoteId:'reconciled-video'});
 assert.equal(await reconciler.reconcile(account,jobId).then(x=>x.state),'not_unknown');
 assert.equal((await reconciler.dispatch(account,jobId)).state,'not_claimed');
 assert.equal(queries.filter(x=>x==='POST').length,0);
 assert.equal(db.get('SELECT post_id FROM studio_posts').post_id,'reconciled-video');
 const saved=new SQL.Database(await fs.readFile(persisted));
 try{assert.deepEqual(saved.exec('SELECT state,remote_id FROM studio_outbox')[0].values,[['sent','reconciled-video']]);}finally{saved.close();}
 assert.equal(vault.read(account,jobId,crypto.createHash('sha256').update(JSON.stringify(intent)).digest('hex')),null);
}));
