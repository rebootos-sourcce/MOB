'use strict';
const crypto=require('node:crypto');
const {accountKey,replyIntent,capability}=require('../../shared/social-contract');
const {createInbox}=require('./inbox');
const {summarizeFeedback}=require('./feedback-insights');
const SCOPE='owner_id=? AND platform=? AND account_id=?';
// Owner ID is fixed by the main process, never read from renderer arguments.
function createWorkspace(db,ownerId){
 accountKey({ownerId,platform:'youtube',accountId:'validation'});
 const inbox=createInbox(db);
 function account(input){
  if(!input||Object.hasOwn(input,'ownerId'))throw Error('Invalid local account selection');
  const a={ownerId,platform:input.platform,accountId:input.accountId};
  accountKey(a);return a;
 }
 function keys(a){return [ownerId,a.platform,a.accountId];}
 function accounts(){
  return db.all('SELECT platform,account_id,display_name,status,capabilities_json,updated_at FROM studio_accounts WHERE owner_id=? ORDER BY platform,account_id',[ownerId]).map(r=>{
   const manifest=JSON.parse(r.capabilities_json);
   return {platform:r.platform,accountId:r.account_id,label:r.display_name,status:r.status,reply:capability(manifest,'reply'),publish:capability(manifest,'publish')};
  });
 }
 function list(filters={}){
  if(!filters||Object.hasOwn(filters,'ownerId'))throw Error('Invalid inbox filters');
  return inbox.list(ownerId,{state:filters.state??null,platform:filters.platform??null,search:filters.search??'',limit:filters.limit??100,offset:filters.offset??0}).map(r=>({
   platform:r.platform,accountId:r.account_id,postId:r.post_id,commentId:r.comment_id,parentId:r.parent_id,body:r.body,updatedAt:r.updated_at,readState:r.read_state,postTitle:r.post_title,accountLabel:r.display_name,syncComplete:r.sync_complete,syncReason:r.sync_reason
  }));
 }
 async function mark(input){
  const a=account(input);
  return inbox.mark(a,input.postId,input.commentId,input.state);
 }
 async function saveDraft(input){
  const a=account(input),k=keys(a);
  const row=db.get('SELECT c.deleted,c.parent_id,a.status,a.capabilities_json FROM studio_comments c JOIN studio_accounts a USING(owner_id,platform,account_id) WHERE c.owner_id=? AND c.platform=? AND c.account_id=? AND c.post_id=? AND c.comment_id=?',[...k,input.postId,input.commentId]);
  if(!row||row.deleted||row.status!=='connected'||capability(JSON.parse(row.capabilities_json),'reply')!=='supported')throw Error('Reply unavailable');
  if(a.platform==='youtube'&&row.parent_id)throw Error('YouTube nested reply unsupported; choose the top-level comment explicitly');
  const draftId=crypto.randomUUID();
  const intent=replyIntent(a,{remotePostId:input.postId,remoteCommentId:input.commentId,draftId,version:'1',text:input.text});
  db.run('INSERT INTO studio_reply_drafts VALUES(?,?,?,?,?,?,?,?,?)',[...k,draftId,1,input.postId,input.commentId,intent.text,new Date().toISOString()]);
  await db.flush();
  return {draftId,version:1,state:'draft'};
 }
 function drafts(){
  return db.all('SELECT d.platform,d.account_id,d.draft_id,d.version,d.post_id,d.comment_id,d.body,d.updated_at FROM studio_reply_drafts d JOIN studio_accounts a USING(owner_id,platform,account_id) JOIN studio_comments c USING(owner_id,platform,account_id,post_id,comment_id) WHERE d.owner_id=? AND a.status=\'connected\' AND c.deleted=0 ORDER BY d.updated_at DESC LIMIT 100',[ownerId]);
 }
 function insights(){
  const from=" FROM studio_comments c JOIN studio_accounts a USING(owner_id,platform,account_id) WHERE c.owner_id=? AND c.deleted=0 AND a.status='connected'";
  const total=db.get('SELECT COUNT(*) AS n'+from,[ownerId]).n;
  const rows=db.all('SELECT c.platform,c.account_id,c.post_id,c.comment_id,c.body,c.deleted'+from+' ORDER BY c.updated_at DESC,c.platform,c.account_id,c.post_id,c.comment_id LIMIT 500',[ownerId]);
  return summarizeFeedback(rows,{total});
 }
 return {accounts,list,mark,saveDraft,drafts,insights};
}
module.exports={createWorkspace};
