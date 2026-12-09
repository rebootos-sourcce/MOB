'use strict';
const {accountKey,postKey,normalizedComment,mergeComments,capability}=require('../../shared/social-contract');
const SCOPE='owner_id=? AND platform=? AND account_id=?';
const scope=a=>{accountKey(a);return [a.ownerId,a.platform,a.accountId];};
function tx(db,fn){
 db.exec('BEGIN IMMEDIATE');
 try{const result=fn();db.exec('COMMIT');return result;}
 catch(err){db.exec('ROLLBACK');throw err;}
}
function iso(value){if(typeof value!=='string'||!Number.isFinite(Date.parse(value)))throw Error('invalid sync time');return new Date(value).toISOString();}
function createInbox(db){
 // Only trusted main-process callers may supply an owner/account. No IPC
 // exposure or renderer-selected identity is provided by this module.
 async function ingest(account,postId,result,{attemptedAt=new Date().toISOString()}={}){
  const keys=scope(account);postKey(account,postId);
  const stamp=iso(attemptedAt);
  if(!result||!Array.isArray(result.records)||result.records.length>10000||typeof result.complete!=='boolean')throw Error('invalid sync batch');
  const reason=result.complete?null:result.reason;
  if(result.complete&&result.reason!=null)throw Error('complete sync has partial reason');
  if(!result.complete&&(typeof reason!=='string'||!reason||reason.length>128))throw Error('partial reason required');
  const incoming=result.records.map(r=>{
   const clean=normalizedComment(account,r);
   if(r.accountKey!==accountKey(account)||r.key!==clean.key||clean.remotePostId!==postId)throw Error('comment scope mismatch');
   return clean;
  });
  const dedup=mergeComments(account,incoming,[]);
  const report=tx(db,()=>{
   const a=db.get('SELECT status,capabilities_json FROM studio_accounts WHERE '+SCOPE,keys);
   if(!a||a.status!=='connected'||capability(JSON.parse(a.capabilities_json),'listComments')!=='supported')throw Error('account unavailable for comment sync');
   if(!db.get('SELECT post_id FROM studio_posts WHERE '+SCOPE+' AND post_id=?',[...keys,postId]))throw Error('post not registered to account');
   let inserted=0,updated=0,unchanged=0;
   for(const item of dedup){
    const row=db.get('SELECT * FROM studio_comments WHERE '+SCOPE+' AND post_id=? AND comment_id=?',[...keys,postId,item.remoteCommentId]);
    if(!row){
     db.run('INSERT INTO studio_comments(owner_id,platform,account_id,post_id,comment_id,parent_id,body,updated_at,deleted) VALUES(?,?,?,?,?,?,?,?,?)',[...keys,postId,item.remoteCommentId,item.parentId,item.text,item.updatedAt,Number(item.deleted)]);
     inserted++;continue;
    }
    const prior=normalizedComment(account,{remotePostId:row.post_id,remoteCommentId:row.comment_id,parentId:row.parent_id,text:row.body,updatedAt:row.updated_at,deleted:!!row.deleted});
    const selected=mergeComments(account,[prior],[item])[0];
    if(JSON.stringify(selected)===JSON.stringify(prior)){unchanged++;continue;}
    db.run('UPDATE studio_comments SET parent_id=?,body=?,updated_at=?,deleted=?,author_label=CASE WHEN ?=1 THEN NULL ELSE author_label END WHERE '+SCOPE+' AND post_id=? AND comment_id=?',[selected.parentId,selected.text,selected.updatedAt,Number(selected.deleted),Number(selected.deleted),...keys,postId,item.remoteCommentId]);
    updated++;
   }
   // A partial/older response must not regress freshness or mark missing
   // comments deleted. Only explicit provider tombstones erase bodies.
   const old=db.get('SELECT * FROM studio_comment_sync WHERE '+SCOPE+' AND post_id=?',[...keys,postId]);
   if(!old||stamp>=old.attempted_at){
    const lastComplete=result.complete?stamp:(old?.last_complete_at??null);
    db.run('INSERT INTO studio_comment_sync VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(owner_id,platform,account_id,post_id) DO UPDATE SET attempted_at=excluded.attempted_at,complete=excluded.complete,reason=excluded.reason,received_count=excluded.received_count,last_complete_at=excluded.last_complete_at',[...keys,postId,stamp,Number(result.complete),reason,dedup.length,lastComplete]);
   }
   else if(result.complete&&(!old.last_complete_at||stamp>old.last_complete_at)){
    db.run('UPDATE studio_comment_sync SET last_complete_at=? WHERE '+SCOPE+' AND post_id=?',[stamp,...keys,postId]);
   }
   return {inserted,updated,unchanged,complete:result.complete,reason};
  });
  await db.flush();return report;
 }
 function list(ownerId,{state=null,platform=null,search='',limit=100,offset=0}={}){
  accountKey({ownerId,platform:'youtube',accountId:'validation'});
  if(state!==null&&!['unread','read','archived'].includes(state))throw Error('invalid inbox filter');
  if(platform!==null)accountKey({ownerId,platform,accountId:'validation'});
  if(!Number.isSafeInteger(limit)||limit<1||limit>200||!Number.isSafeInteger(offset)||offset<0)throw Error('invalid inbox page');
  const where=["c.owner_id=?","c.deleted=0","a.status='connected'"],args=[ownerId];
  if(typeof search!=='string'||search.length>200)throw Error('invalid search');
  if(search.trim()){where.push("(instr(lower(c.body),lower(?))>0 OR instr(lower(coalesce(p.title,'')),lower(?))>0)");args.push(search.trim(),search.trim());}
  if(state!==null){where.push('c.read_state=?');args.push(state);}
  if(platform!==null){where.push('c.platform=?');args.push(platform);}
  return db.all('SELECT c.*,p.title AS post_title,p.remote_url,a.display_name,s.attempted_at AS sync_attempted_at,s.complete AS sync_complete,s.reason AS sync_reason FROM studio_comments c JOIN studio_accounts a USING(owner_id,platform,account_id) JOIN studio_posts p USING(owner_id,platform,account_id,post_id) LEFT JOIN studio_comment_sync s USING(owner_id,platform,account_id,post_id) WHERE '+where.join(' AND ')+' ORDER BY c.updated_at DESC,c.platform,c.account_id,c.post_id,c.comment_id LIMIT ? OFFSET ?',[...args,limit,offset]);
 }
 async function mark(account,postId,commentId,state){
  const keys=scope(account);
  if(!['unread','read','archived'].includes(state))throw Error('invalid read state');
  const changed=tx(db,()=>{
   const row=db.get('SELECT deleted FROM studio_comments WHERE '+SCOPE+' AND post_id=? AND comment_id=?',[...keys,postId,commentId]);
   if(!row||row.deleted)return false;
   db.run('UPDATE studio_comments SET read_state=? WHERE '+SCOPE+' AND post_id=? AND comment_id=?',[state,...keys,postId,commentId]);return true;
  });
  await db.flush();return changed;
 }
 return {ingest,list,mark};
}
module.exports={createInbox};
