'use strict';
const {accountKey}=require('../../shared/social-contract');
const {SCOPES}=require('./providers/google-oauth');
// Trusted main-process service. OAuth consent and exact channel selection
// happen before enrollment. No renderer token access, no public write.
function createYouTubeAccounts({db,vault,fetchImpl,clock=Date.now}){
 if(!db||!vault||typeof fetchImpl!=='function')throw Error('Account service dependencies missing');
 async function enroll({ownerId,accountId,tokens}){
  const account={ownerId,platform:'youtube',accountId};accountKey(account);
  if(!tokens||typeof tokens.accessToken!=='string'||!tokens.refreshToken||!Array.isArray(tokens.scopes)||!Number.isSafeInteger(tokens.expiresIn)||tokens.expiresIn<=0)throw Error('Durable authorization required');
  if(!tokens.scopes.some(s=>[SCOPES.read,SCOPES.reply].includes(s)))throw Error('Channel read scope required');
  const url='https://youtube.googleapis.com/youtube/v3/channels?part=id%2Csnippet&mine=true&maxResults=50';
  const r=await fetchImpl(url,{method:'GET',headers:{Authorization:'Bearer '+tokens.accessToken,Accept:'application/json'},redirect:'error'});
  if(!r.ok)throw Error('Channel verification failed: HTTP '+r.status);
  const data=await r.json();
  const channel=data?.items?.find(c=>c.id===accountId);
  if(!channel)throw Error('Authorized channel does not match selected account');
  const k=[ownerId,'youtube',accountId],now=clock();
  const manifest={listComments:'supported',listReplies:'supported',listPosts:'supported',reply:tokens.scopes.includes(SCOPES.reply)?'approval_required':'unsupported',publish:tokens.scopes.includes(SCOPES.publish)?'approval_required':'unsupported'};
  // Scope grant is not equivalent to provider write qualification.
  // Keep outbound actions disabled until a separately authorized test.
  vault.save(account,{accessToken:tokens.accessToken,refreshToken:tokens.refreshToken,expiresAt:now+tokens.expiresIn*1000,scopes:tokens.scopes});
  try{
   db.run('INSERT INTO studio_accounts(owner_id,platform,account_id,display_name,status,capabilities_json,updated_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(owner_id,platform,account_id) DO UPDATE SET display_name=excluded.display_name,status=excluded.status,capabilities_json=excluded.capabilities_json,updated_at=excluded.updated_at',[...k,typeof channel.snippet?.title==='string'?channel.snippet.title.slice(0,512):accountId,'connected',JSON.stringify(manifest),new Date(now).toISOString()]);
   await db.flush();
  }catch(err){try{vault.clear(account);}catch(_){}throw err;}
  return {accountId,platform:'youtube',status:'connected',capabilities:manifest};
 }
 async function disconnect(account,{revoke}={}){
  accountKey(account);
  if(account.platform!=='youtube')throw Error('Incorrect provider');
  const tokens=vault.read(account);
  if(tokens){
   if(typeof revoke!=='function')throw Error('Provider revoke required');
   await revoke(tokens.refreshToken);
  }
  // Delete local credentials first; no further dispatch can use the account.
  vault.clear(account);
  db.run('DELETE FROM studio_accounts WHERE owner_id=? AND platform=? AND account_id=?',[account.ownerId,account.platform,account.accountId]);
  await db.flush();
 }
 return {enroll,disconnect};
}
module.exports={createYouTubeAccounts};
