'use strict';
const crypto=require('node:crypto');
const {accountKey,capability}=require('../../shared/social-contract');
const {publishIntent,validateApproval}=require('./providers/youtube-upload');
const SCOPE='owner_id=? AND platform=? AND account_id=?';
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const scope=a=>{accountKey(a);return [a.ownerId,a.platform,a.accountId];};
function transaction(db,fn){
 db.exec('BEGIN IMMEDIATE');
 try{const x=fn();db.exec('COMMIT');return x;}catch(e){try{db.exec('ROLLBACK');}catch(_){}throw e;}
}
// Main-process contract only. resolveAsset must independently identify
// the current verified media bytes from a trusted source, never renderer input.
function createPublishOutbox(db,{resolveAsset,clock=Date.now,ttlMs=300000}={}){
 if(typeof resolveAsset!=='function'||!Number.isSafeInteger(ttlMs)||ttlMs<1||ttlMs>3600000)throw Error('Invalid publication dependencies');
 function available(account){
  const a=db.get('SELECT status,capabilities_json FROM studio_accounts WHERE '+SCOPE,scope(account));
  return a?.status==='connected'&&capability(JSON.parse(a.capabilities_json),'publish')==='supported';
 }
 function current(account,input){
  const asset=resolveAsset(input.contentId,account);
  if(!asset||asset.version!==input.version||asset.sha256!==input.sha256||asset.bytes!==input.bytes||asset.mime!==input.mime)throw Error('Publication asset changed or unavailable');
  return publishIntent(account,input);
 }
 async function enqueue(account,input,approval){
  const keys=scope(account),now=clock(),stamp=new Date(now).toISOString();
  const result=transaction(db,()=>{
   if(!available(account))throw Error('Publication capability unavailable');
   const intent=current(account,input);validateApproval(intent,approval);
   const payload=JSON.stringify(intent),digest=hash(payload);
   const existing=db.get('SELECT o.job_id,o.intent_id,o.state,o.payload_digest,p.payload_json FROM studio_outbox o JOIN studio_approved_publications p USING(owner_id,platform,account_id,intent_id) WHERE o.owner_id=? AND o.platform=? AND o.account_id=? AND p.content_id=? AND p.content_version=?',[...keys,intent.contentId,intent.version]);
   if(existing){
    if(existing.payload_digest!==digest||existing.payload_json!==payload)throw Error('Publication version already approved with different metadata');
    return {jobId:existing.job_id,intentId:existing.intent_id,state:existing.state,reused:true};
   }
   const jobId=crypto.randomUUID(),intentId=crypto.randomUUID();
   db.run('INSERT INTO studio_outbox(owner_id,platform,account_id,job_id,intent_id,operation,payload_digest,approved_at,state,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)',[...keys,jobId,intentId,'publish',digest,stamp,'pending',stamp]);
   db.run('INSERT INTO studio_approved_publications VALUES(?,?,?,?,?,?,?,?,?)',[...keys,intentId,intent.contentId,intent.version,payload,stamp,new Date(now+ttlMs).toISOString()]);
   return {jobId,intentId,state:'pending',reused:false};
  });
  await db.flush();return result;
 }
 async function claim(account,jobId){
  const keys=scope(account),now=clock(),stamp=new Date(now).toISOString();
  const result=transaction(db,()=>{
   const row=db.get('SELECT o.state,o.payload_digest,p.payload_json,p.expires_at FROM studio_outbox o JOIN studio_approved_publications p USING(owner_id,platform,account_id,intent_id) WHERE o.owner_id=? AND o.platform=? AND o.account_id=? AND o.job_id=? AND o.operation=\'publish\'',[...keys,jobId]);
   if(!row||row.state!=='pending')return null;
   let intent;
   try{
    if(!available(account)||!Number.isFinite(Date.parse(row.expires_at))||Date.parse(row.expires_at)<=now||hash(row.payload_json)!==row.payload_digest)throw Error('Approval unavailable');
    intent=current(account,JSON.parse(row.payload_json));
    if(JSON.stringify(intent)!==row.payload_json)throw Error('Intent mismatch');
   }catch(_){
    db.run("UPDATE studio_outbox SET state='canceled',updated_at=? WHERE "+SCOPE+' AND job_id=?',[stamp,...keys,jobId]);return null;
   }
   db.run("UPDATE studio_outbox SET state='sending',updated_at=? WHERE "+SCOPE+' AND job_id=?',[stamp,...keys,jobId]);
   return {jobId,intent,approval:{approved:true,intent}};
  });
  await db.flush();return result;
 }
 function storedIntent(account,jobId){
  const row=db.get("SELECT o.state,o.payload_digest,p.payload_json,p.content_id,p.content_version FROM studio_outbox o JOIN studio_approved_publications p USING(owner_id,platform,account_id,intent_id) WHERE o.owner_id=? AND o.platform=? AND o.account_id=? AND o.job_id=? AND o.operation='publish'",[...scope(account),jobId]);
  if(!row)return null;
  if(hash(row.payload_json)!==row.payload_digest)throw Error('Stored approval mismatch');
  const intent=publishIntent(account,JSON.parse(row.payload_json));
  if(JSON.stringify(intent)!==row.payload_json||row.content_id!==intent.contentId||row.content_version!==intent.version)throw Error('Stored approval identity mismatch');
  return {state:row.state,intent,payloadDigest:row.payload_digest};
 }
 function registerReceipt(account,intent,remoteId,stamp){
  const keys=scope(account);
  const existing=db.get('SELECT content_id,content_version FROM studio_posts WHERE '+SCOPE+' AND post_id=?',[...keys,remoteId]);
  if(existing&&((existing.content_id!==null&&existing.content_id!==intent.contentId)||(existing.content_version!==null&&existing.content_version!==intent.version)))throw Error('Remote post receipt conflicts with prior media');
  db.run('INSERT INTO studio_posts(owner_id,platform,account_id,post_id,content_id,content_version,title,remote_url,updated_at) VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(owner_id,platform,account_id,post_id) DO UPDATE SET content_id=excluded.content_id,content_version=excluded.content_version,title=excluded.title,remote_url=excluded.remote_url,updated_at=excluded.updated_at',[...keys,remoteId,intent.contentId,intent.version,intent.title,'https://www.youtube.com/watch?v='+encodeURIComponent(remoteId),stamp]);
 }
 function unknown(account,jobId){
  if(!available(account))throw Error('Publication authorization unavailable');
  const saved=storedIntent(account,jobId);
  return saved?.state==='unknown'?{intent:saved.intent,payloadDigest:saved.payloadDigest,approval:{approved:true,intent:saved.intent}}:null;
 }
 async function confirmUnknown(account,jobId,{remoteId,payloadDigest}){
  if(typeof remoteId!=='string'||!remoteId.trim()||!(/^[a-f0-9]{64}$/).test(payloadDigest))throw Error('Invalid reconciled receipt');
  const stamp=new Date(clock()).toISOString(),keys=scope(account);
  const result=transaction(db,()=>{
   const saved=unknown(account,jobId);
   if(!saved||saved.payloadDigest!==payloadDigest)throw Error('Reconciliation state changed');
   registerReceipt(account,saved.intent,remoteId,stamp);
   db.run("UPDATE studio_outbox SET state='sent',remote_id=?,updated_at=? WHERE "+SCOPE+' AND job_id=?',[remoteId,stamp,...keys,jobId]);
   return {jobId,state:'sent',remoteId};
  });
  await db.flush();return result;
 }
 async function finish(account,jobId,{state,remoteId=null}){
  if(!['sent','unknown'].includes(state)||(state==='sent'&&(typeof remoteId!=='string'||!remoteId.trim()))||(state==='unknown'&&remoteId!==null))throw Error('Invalid publication outcome');
  const keys=scope(account),stamp=new Date(clock()).toISOString();
  const result=transaction(db,()=>{
   const row=db.get('SELECT state,operation FROM studio_outbox WHERE '+SCOPE+' AND job_id=?',[...keys,jobId]);
   if(!row||row.operation!=='publish'||row.state!=='sending')throw Error('Publication not sending');
   if(state==='sent'){
    const saved=storedIntent(account,jobId);
    if(!saved||saved.state!=='sending')throw Error('Stored publication missing');
    registerReceipt(account,saved.intent,remoteId,stamp);
   }
   db.run('UPDATE studio_outbox SET state=?,remote_id=?,updated_at=? WHERE '+SCOPE+' AND job_id=?',[state,remoteId,stamp,...keys,jobId]);
   return {jobId,state,remoteId};
  });
  await db.flush();return result;
 }
 async function recover(account){
  const keys=scope(account),stamp=new Date(clock()).toISOString();
  transaction(db,()=>db.run("UPDATE studio_outbox SET state='unknown',updated_at=? WHERE "+SCOPE+" AND operation='publish' AND state='sending'",[stamp,...keys]));
  await db.flush();
 }
 return {enqueue,claim,finish,recover,unknown,confirmUnknown};
}
module.exports={createPublishOutbox};
