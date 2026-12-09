'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const {createTransactions,exchangeCode,refreshToken,revokeToken,authorizeDesktop,SCOPES}=require('../src/main/social/providers/google-oauth');
const redirectUri='http://127.0.0.1:49152/oauth/callback';
const base={ownerId:'owner',clientId:'desktop-client',redirectUri,operations:['read','reply']};
function start(options={}){const tx=createTransactions(options),p=tx.begin(base);return {tx,p,url:new URL(p.url),callback:redirectUri+'?state='+p.state+'&code=fixture-code'};}
test('PKCE S256, state, loopback, least requested scopes and single use',()=>{
 const {tx,p,url,callback}=start();
 assert.equal(url.origin,'https://accounts.google.com');assert.equal(url.searchParams.get('code_challenge_method'),'S256');
 assert.equal(url.searchParams.get('scope').includes(SCOPES.publish),false);
 const t=tx.consume({state:p.state,callbackUrl:callback,ownerId:'owner'});
 assert.equal(url.searchParams.get('code_challenge'),crypto.createHash('sha256').update(t.verifier).digest('base64url'));
 assert.throws(()=>tx.consume({state:p.state,callbackUrl:callback,ownerId:'owner'}),/state/);
});
test('wrong owner, callback origin, duplicated state and expiry are rejected',()=>{
 let now=10;const {tx,p,callback}=start({clock:()=>now,ttlMs:100});
 for(const bad of [{ownerId:'another',callbackUrl:callback},{ownerId:'owner',callbackUrl:callback.replace('49152','49153')},{ownerId:'owner',callbackUrl:callback+'&state='+p.state}])assert.throws(()=>tx.consume({state:p.state,...bad}));
 now=110;assert.throws(()=>tx.consume({state:p.state,callbackUrl:callback,ownerId:'owner'}),/expired/);
 assert.throws(()=>createTransactions().begin({...base,redirectUri:'https://example.com/oauth/callback'}),/callback/);
});
test('token exchange and refresh use fixed provider endpoint, scope gate and no redirects',async()=>{
 const {tx,p,callback}=start(),t=tx.consume({state:p.state,callbackUrl:callback,ownerId:'owner'});
 const fake=async(url,opts)=>{assert.equal(url,'https://oauth2.googleapis.com/token');assert.equal(opts.redirect,'error');const f=new URLSearchParams(opts.body);assert.equal(f.get('client_id'),'desktop-client');if(f.get('grant_type')==='authorization_code')assert.equal(f.get('code_verifier'),t.verifier);return {ok:true,json:async()=>({access_token:'access',token_type:'Bearer',expires_in:3600,scope:t.scope})};};
 assert.equal((await exchangeCode({fetchImpl:fake,transaction:t})).accessToken,'access');
 assert.equal((await refreshToken({fetchImpl:fake,clientId:'desktop-client',refreshToken:'refresh',requiredScopes:t.scope})).refreshToken,'refresh');
 await assert.rejects(()=>exchangeCode({transaction:t,fetchImpl:async()=>({ok:true,json:async()=>({access_token:'a',token_type:'Bearer',expires_in:3600,scope:SCOPES.read})})}),/scopes/);
});
test('revoke uses body not query string',async()=>{
 await revokeToken({token:'fixture',fetchImpl:async(url,opts)=>{assert.equal(url,'https://oauth2.googleapis.com/revoke');assert.equal(new URLSearchParams(opts.body).get('token'),'fixture');return {ok:true};}});
});
test('desktop loopback flow uses system browser callback and closes server',async()=>{
 let callback;
 const token=await authorizeDesktop({ownerId:'owner',clientId:'desktop-client',operations:['read'],timeoutMs:5000,openExternal:async raw=>{const u=new URL(raw);callback=u.searchParams.get('redirect_uri')+'?state='+u.searchParams.get('state')+'&code=fixture';const r=await fetch(callback);assert.equal(r.status,200);},fetchImpl:async()=>({ok:true,json:async()=>({access_token:'a',token_type:'Bearer',expires_in:3600,scope:SCOPES.read})})});
 assert.equal(token.accessToken,'a');await assert.rejects(()=>fetch(callback));
});
