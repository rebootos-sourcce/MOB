'use strict';
const crypto=require('node:crypto');
const http=require('node:http');
const AUTH='https://accounts.google.com/o/oauth2/v2/auth';
const TOKEN='https://oauth2.googleapis.com/token';
const REVOKE='https://oauth2.googleapis.com/revoke';
const SCOPES=Object.freeze({
 read:'https://www.googleapis.com/auth/youtube.readonly',
 reply:'https://www.googleapis.com/auth/youtube.force-ssl',
 publish:'https://www.googleapis.com/auth/youtube.upload'
});
const random=()=>crypto.randomBytes(32).toString('base64url');
function valid(value,max=2048){return typeof value==='string'&&value.length>0&&value.length<=max&&!Array.from(value).some(c=>c.charCodeAt(0)<32);}
function validateRedirect(value){
 const u=new URL(value);
 if(u.protocol!=='http:'||u.hostname!=='127.0.0.1'||!u.port||u.pathname!=='/oauth/callback'||u.search||u.hash||u.username||u.password)throw Error('Invalid desktop OAuth callback');
 return u.href;
}
function createTransactions({clock=Date.now,ttlMs=300000}={}){
 if(!Number.isSafeInteger(ttlMs)||ttlMs<=0||ttlMs>600000)throw Error('Invalid OAuth TTL');
 const pending=new Map();
 function begin({ownerId,clientId,redirectUri,operations}){
  if(!valid(ownerId,512)||!valid(clientId)||!Array.isArray(operations)||!operations.length||operations.some(o=>!Object.hasOwn(SCOPES,o)))throw Error('Invalid OAuth request');
  const now=clock();
  for(const [key,record] of pending)if(record.expiresAt<=now)pending.delete(key);
  if(pending.size>=16)throw Error('Too many OAuth requests');
  const redirect=validateRedirect(redirectUri),state=random(),verifier=random();
  const scope=[...new Set(operations.map(o=>SCOPES[o]))].sort().join(' ');
  const record={ownerId,clientId,redirectUri:redirect,verifier,scope,expiresAt:now+ttlMs};
  pending.set(state,record);
  const u=new URL(AUTH);
  for(const [k,v] of Object.entries({client_id:clientId,redirect_uri:redirect,response_type:'code',scope,state,code_challenge:crypto.createHash('sha256').update(verifier).digest('base64url'),code_challenge_method:'S256',access_type:'offline',prompt:'consent'}))u.searchParams.set(k,v);
  return {state,url:u.href};
 }
 function consume({state,callbackUrl,ownerId}){
  const record=pending.get(state);
  if(!record||record.ownerId!==ownerId)throw Error('OAuth state mismatch');
  const u=new URL(callbackUrl);
  if(u.origin+u.pathname!==record.redirectUri||u.searchParams.getAll('state').length!==1||u.searchParams.get('state')!==state)throw Error('OAuth callback mismatch');
  pending.delete(state);
  if(clock()>=record.expiresAt)throw Error('OAuth request expired');
  if(u.searchParams.has('error'))throw Error('OAuth authorization declined');
  const code=u.searchParams.get('code');
  if(u.searchParams.getAll('code').length!==1||!valid(code,4096))throw Error('OAuth code missing');
  return {...record,code};
 }
 function cancel(state){pending.delete(state);}
 return {begin,consume,cancel};
}
async function tokenRequest(fetchImpl,fields,signal){
 const response=await fetchImpl(TOKEN,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(fields).toString(),redirect:'error',signal});
 if(!response.ok)throw Error('OAuth token exchange failed: HTTP '+response.status);
 const token=await response.json();
 if(!token||!valid(token.access_token,16384)||String(token.token_type).toLowerCase()!=='bearer'||!Number.isSafeInteger(token.expires_in)||token.expires_in<=0||!valid(token.scope,4096))throw Error('Invalid OAuth token response');
 return {accessToken:token.access_token,refreshToken:token.refresh_token||null,expiresIn:token.expires_in,scopes:token.scope.split(/\s+/).filter(Boolean)};
}
function checkScopes(granted,requested){
 if(!requested.split(' ').every(s=>granted.includes(s)))throw Error('Required OAuth scopes not granted');
}
async function exchangeCode({fetchImpl,transaction,clientSecret,signal}){
 const t=transaction;
 if(!t||!valid(t.code,4096)||!valid(t.verifier)||!valid(t.clientId)||!valid(t.scope,4096))throw Error('Invalid OAuth transaction');
 const token=await tokenRequest(fetchImpl,{client_id:t.clientId,code:t.code,code_verifier:t.verifier,redirect_uri:validateRedirect(t.redirectUri),grant_type:'authorization_code',...(clientSecret?{client_secret:clientSecret}:{})},signal);
 checkScopes(token.scopes,t.scope);
 return token;
}
async function refreshToken({fetchImpl,clientId,clientSecret,refreshToken:prior,requiredScopes,signal}){
 if(!valid(clientId)||!valid(prior,16384)||!valid(requiredScopes,4096))throw Error('Invalid refresh request');
 const token=await tokenRequest(fetchImpl,{client_id:clientId,refresh_token:prior,grant_type:'refresh_token',...(clientSecret?{client_secret:clientSecret}:{})},signal);
 checkScopes(token.scopes,requiredScopes);return {...token,refreshToken:token.refreshToken||prior};
}
async function revokeToken({fetchImpl,token,signal}){
 if(!valid(token,16384))throw Error('Invalid revoke request');
 const response=await fetchImpl(REVOKE,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({token}).toString(),redirect:'error',signal});
 if(!response.ok)throw Error('OAuth revoke failed: HTTP '+response.status);
}
// Main-process only: random loopback port, system browser injected by host.
// No embedded login, no token or callback URL returned to renderer.
async function authorizeDesktop({ownerId,clientId,clientSecret,operations,openExternal,fetchImpl,timeoutMs=300000}){
 if(typeof openExternal!=='function'||typeof fetchImpl!=='function')throw Error('Desktop authorization transport required');
 const tx=createTransactions({ttlMs:timeoutMs});
 let pending,timer,server;
 try{
  const callback=new Promise((resolve,reject)=>{
   server=http.createServer((req,res)=>{
    try{
     if(!pending||req.method!=='GET'||req.headers.host!=='127.0.0.1:'+server.address().port||!req.url.startsWith('/oauth/callback?')){res.writeHead(404);res.end();return;}
     const url='http://127.0.0.1:'+server.address().port+req.url;
     const t=tx.consume({state:pending.state,callbackUrl:url,ownerId});
     res.writeHead(200,{'Content-Type':'text/plain','Cache-Control':'no-store','Referrer-Policy':'no-referrer'});res.end('Authorization received. Return to Atune Studio.');resolve(t);
    }catch(_){res.writeHead(400,{'Content-Type':'text/plain','Cache-Control':'no-store'});res.end('Authorization was not accepted.');}
   });
   server.once('error',reject);
   timer=setTimeout(()=>reject(Error('OAuth authorization timed out')),timeoutMs);
  });
  // Attach a handler immediately so early server errors cannot go unhandled.
  callback.catch(()=>{});
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  pending=tx.begin({ownerId,clientId,operations,redirectUri:'http://127.0.0.1:'+server.address().port+'/oauth/callback'});
  await openExternal(pending.url);
  const transaction=await callback;
  return await exchangeCode({fetchImpl,transaction,clientSecret,signal:AbortSignal.timeout(30000)});
 }finally{
  clearTimeout(timer);if(pending)tx.cancel(pending.state);
  if(server){server.closeAllConnections?.();server.close();}
 }
}
module.exports={createTransactions,exchangeCode,refreshToken,revokeToken,authorizeDesktop,SCOPES};
