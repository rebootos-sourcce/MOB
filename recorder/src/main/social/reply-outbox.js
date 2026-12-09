'use strict';
const crypto=require('node:crypto');
const {accountKey,replyIntent,validateReplyApproval}=require('../../shared/social-contract');

// Only a trusted main-process approval flow may call this service. The
// renderer is NOT authorized to manufacture an approval object. No network
// or IPC is wired here; a future dispatcher must establish that boundary.
const SCOPE='owner_id=? AND platform=? AND account_id=?';
const digest=value=>crypto.createHash('sha256').update(value).digest('hex');
function scope(account){accountKey(account);return [account.ownerId,account.platform,account.accountId];}
function transaction(db,fn){
 db.exec('BEGIN IMMEDIATE');
 try{const value=fn();db.exec('COMMIT');return value;}
 catch(err){db.exec('ROLLBACK');throw err;}
}
function currentDraft(db,account,intent){
 const keys=scope(account);
 const accountRow=db.get('SELECT status,capabilities_json FROM studio_accounts WHERE '+SCOPE,keys);
 if(!accountRow||accountRow.status!=='connected')throw Error('account unavailable');
 const manifest=JSON.parse(accountRow.capabilities_json);
 if(manifest.reply!=='supported')throw Error('reply capability unavailable');
 const draft=db.get('SELECT * FROM studio_reply_drafts WHERE '+SCOPE+' AND draft_id=? ORDER BY version DESC LIMIT 1',[...keys,intent.draftId]);
 if(!draft||String(draft.version)!==intent.version)throw Error('draft version stale');
 const expected=replyIntent(account,{remotePostId:draft.post_id,remoteCommentId:draft.comment_id,draftId:draft.draft_id,version:String(draft.version),text:draft.body});
 validateReplyApproval(expected,{...intent,approved:true},manifest);
 const comment=db.get('SELECT deleted FROM studio_comments WHERE '+SCOPE+' AND post_id=? AND comment_id=?',[...keys,draft.post_id,draft.comment_id]);
 if(!comment||comment.deleted)throw Error('comment unavailable');
 return {draft,manifest};
}
function stamp(clock){
 const ms=clock();if(!Number.isSafeInteger(ms)||ms<0)throw Error('invalid clock');
 return {ms,iso:new Date(ms).toISOString()};
}
function createReplyOutbox(db,{clock=Date.now,ttlMs=300000}={}){
 if(!Number.isSafeInteger(ttlMs)||ttlMs<=0||ttlMs>3600000)throw Error('invalid approval TTL');
 async function enqueue(account,intent,approval){
  const keys=scope(account),now=stamp(clock);
  const result=transaction(db,()=>{
   const {draft,manifest}=currentDraft(db,account,intent);
   validateReplyApproval(intent,approval,manifest);
   const payload=JSON.stringify(replyIntent(account,{remotePostId:draft.post_id,remoteCommentId:draft.comment_id,draftId:draft.draft_id,version:String(draft.version),text:draft.body}));
   const hash=digest(payload);
   const existing=db.get('SELECT a.intent_id,a.payload_json,o.job_id,o.state,o.payload_digest FROM studio_approved_replies a JOIN studio_outbox o USING(owner_id,platform,account_id,intent_id) WHERE a.owner_id=? AND a.platform=? AND a.account_id=? AND a.draft_id=? AND a.version=?',[...keys,draft.draft_id,draft.version]);
   if(existing){
    if(existing.payload_digest!==hash||existing.payload_json!==payload)throw Error('approved payload mismatch');
    return {jobId:existing.job_id,intentId:existing.intent_id,state:existing.state,reused:true};
   }
   const intentId=crypto.randomUUID(),jobId=crypto.randomUUID();
   db.run('INSERT INTO studio_outbox(owner_id,platform,account_id,job_id,intent_id,operation,payload_digest,approved_at,state,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)',[...keys,jobId,intentId,'reply',hash,now.iso,'pending',now.iso]);
   db.run('INSERT INTO studio_approved_replies VALUES(?,?,?,?,?,?,?,?,?,?,?)',[...keys,intentId,draft.draft_id,draft.version,draft.post_id,draft.comment_id,payload,now.iso,new Date(now.ms+ttlMs).toISOString()]);
   return {jobId,intentId,state:'pending',reused:false};
  });
  // Do not hand a claim to a dispatcher until durable flush completes.
  await db.flush();return result;
 }
 async function claim(account,jobId){
  const keys=scope(account),now=stamp(clock);
  const result=transaction(db,()=>{
   const job=db.get('SELECT * FROM studio_outbox WHERE '+SCOPE+' AND job_id=?',[...keys,jobId]);
   if(!job||job.operation!=='reply'||job.state!=='pending')return null;
   const approval=db.get('SELECT * FROM studio_approved_replies WHERE '+SCOPE+' AND intent_id=?',[...keys,job.intent_id]);
   let intent;
   try{
    if(!approval||!Number.isFinite(Date.parse(approval.expires_at))||Date.parse(approval.expires_at)<=now.ms||digest(approval.payload_json)!==job.payload_digest)throw Error('expired or invalid approval');
    intent=JSON.parse(approval.payload_json);
    const {draft}=currentDraft(db,account,intent);
    if(approval.post_id!==draft.post_id||approval.comment_id!==draft.comment_id||approval.draft_id!==draft.draft_id||approval.version!==draft.version)throw Error('approval target mismatch');
   }catch(_){
    db.run("UPDATE studio_outbox SET state='canceled',updated_at=? WHERE "+SCOPE+' AND job_id=?',[now.iso,...keys,jobId]);return null;
   }
   db.run("UPDATE studio_outbox SET state='sending',updated_at=? WHERE "+SCOPE+' AND job_id=?',[now.iso,...keys,jobId]);
   return {jobId,intent,postId:approval.post_id,commentId:approval.comment_id};
  });
  await db.flush();return result;
 }
 async function finish(account,jobId,{state,remoteId=null}){
  if(!['sent','unknown'].includes(state)||(state==='sent'&&(typeof remoteId!=='string'||!remoteId.trim()))||(state==='unknown'&&remoteId!==null))throw Error('invalid send outcome');
  const keys=scope(account),now=stamp(clock);
  const result=transaction(db,()=>{
   const job=db.get('SELECT state FROM studio_outbox WHERE '+SCOPE+' AND job_id=?',[...keys,jobId]);
   if(!job||job.state!=='sending')throw Error('job not sending');
   db.run('UPDATE studio_outbox SET state=?,remote_id=?,updated_at=? WHERE '+SCOPE+' AND job_id=?',[state,remoteId,now.iso,...keys,jobId]);
   return {jobId,state,remoteId};
  });
  await db.flush();return result;
 }
 async function recover(account){
  // A crash after a remote call but before local receipt is ambiguous.
  // Never retry automatically: only remote reconciliation can resolve it.
  const keys=scope(account),now=stamp(clock);
  transaction(db,()=>db.run("UPDATE studio_outbox SET state='unknown',updated_at=? WHERE "+SCOPE+" AND operation='reply' AND state='sending'",[now.iso,...keys]));
  await db.flush();
 }
 return {enqueue,claim,finish,recover};
}
module.exports={createReplyOutbox};
