'use strict';
const {accountKey,capability}=require('../../shared/social-contract');
const {createYouTubeAccounts}=require('./youtube-accounts');
const {createYouTubeReader}=require('./providers/youtube-reader');
const {createInbox}=require('./inbox');
const {SCOPES,authorizeDesktop,refreshToken,revokeToken}=require('./providers/google-oauth');
// Read-only pilot. Configuration and authorization stay in the main process.
// No provider writes, automatic polling, or renderer-supplied credentials.
function createYouTubeReadPilot({db,vault,ownerId,clientId,clientSecret,fetchImpl,openExternal,clock=Date.now,authorize=authorizeDesktop,refresh=refreshToken,revoke=revokeToken}){
 if(!db||!vault||typeof clientId!=='string'||!clientId.trim()||typeof fetchImpl!=='function'||typeof openExternal!=='function')throw Error('YouTube read pilot is not configured');
 const active=new Set(),accounts=createYouTubeAccounts({db,vault,fetchImpl,clock}),inbox=createInbox(db);
 function selected(accountId){
  if(typeof accountId!=='string'||!/^UC[A-Za-z0-9_-]{22}$/.test(accountId))throw Error('Enter the exact YouTube channel ID (UC...)');
  return {ownerId,platform:'youtube',accountId};
 }
 function keys(a){accountKey(a);return [a.ownerId,a.platform,a.accountId];}
 async function exclusive(a,fn){
  const k=accountKey(a);if(active.has(k))throw Error('Channel operation already running');
  active.add(k);try{return await fn();}finally{active.delete(k);}
 }
 async function connect(accountId){
  const a=selected(accountId);
  return exclusive(a,async()=>{
   const tokens=await authorize({ownerId,clientId,clientSecret,operations:['read'],openExternal,fetchImpl});
   if(!tokens.scopes.includes(SCOPES.read)||tokens.scopes.some(s=>s!==SCOPES.read))throw Error('Read-only scope required');
   return accounts.enroll({ownerId,accountId,tokens});
  });
 }
 async function syncVideo(accountId,videoId,{signal}={}){
  const a=selected(accountId),k=keys(a);
  if(typeof videoId!=='string'||!(/^[A-Za-z0-9_-]{11}$/).test(videoId))throw Error('Enter a YouTube video ID');
  return exclusive(a,async()=>{
   const row=db.get('SELECT status,capabilities_json FROM studio_accounts WHERE owner_id=? AND platform=? AND account_id=?',k);
   if(!row||row.status!=='connected')throw Error('Connect the channel first');
   const manifest=JSON.parse(row.capabilities_json);
   if(capability(manifest,'listComments')!=='supported')throw Error('Read capability unavailable');
   let tokens=vault.read(a);
   if(!tokens||!tokens.scopes.includes(SCOPES.read)||tokens.scopes.some(s=>s!==SCOPES.read))throw Error('Read-only credentials unavailable');
   if(tokens.expiresAt<=clock()+60000){
    const fresh=await refresh({fetchImpl,clientId,clientSecret,refreshToken:tokens.refreshToken,requiredScopes:SCOPES.read,signal});
    if(fresh.scopes.some(s=>s!==SCOPES.read))throw Error('Read-only scope required');
    tokens={accessToken:fresh.accessToken,refreshToken:fresh.refreshToken,expiresAt:clock()+fresh.expiresIn*1000,scopes:fresh.scopes};vault.save(a,tokens);
   }
   const attemptedAt=new Date(clock()).toISOString();
   const result=await createYouTubeReader({fetchImpl,accessToken:tokens.accessToken,account:a,manifest,maxPages:30,maxRecords:10000}).listVideoComments(videoId,{signal});
   signal?.throwIfAborted();
   // The reader verifies account and video ownership before returning.
   db.run('INSERT INTO studio_posts(owner_id,platform,account_id,post_id,title,remote_url,updated_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(owner_id,platform,account_id,post_id) DO UPDATE SET title=excluded.title,remote_url=excluded.remote_url,updated_at=excluded.updated_at',[...k,videoId,result.videoTitle||videoId,'https://www.youtube.com/watch?v='+videoId,attemptedAt]);
   return inbox.ingest(a,videoId,result,{attemptedAt});
  });
 }
 async function disconnect(accountId){
  const a=selected(accountId);
  return exclusive(a,async()=>{
   // Keep a failed provider revoke visible. User can retry or revoke
   // from Google Account settings; never pretend remote consent was erased.
   await accounts.disconnect(a,{revoke:token=>revoke({fetchImpl,token,signal:AbortSignal.timeout(30000)})});
   return {ok:true};
  });
 }
 return {connect,syncVideo,disconnect};
}
module.exports={createYouTubeReadPilot};
