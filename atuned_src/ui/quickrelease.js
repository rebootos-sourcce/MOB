/* Quick Release generation boundary. No network, persistence or meter writes.
   The host owns the request, cancellation, authenticated scope and revision.
   A structurally valid candidate is NOT an approved script: semantic/channel
   review and the native safety route are still required before presentation. */
function qrFail(code){return {ok:false,code:code};}
function qrSameKeys(a,b){
 return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&
  a.every(function(k,i){return k===b[i];});
}
function qrPlain(value,max){
 if(typeof value!=='string'||value.length>max||/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/.test(value))return null;
 var t=value.trim();
 return t?t:null;
}
function qrExactObject(value,keys){
 if(!value||typeof value!=='object'||Array.isArray(value))return false;
 var actual=Object.keys(value);
 return actual.length===keys.length&&keys.every(function(k){return Object.prototype.hasOwnProperty.call(value,k);});
}
function qrCurrentPlan(run,profile){
 if(!run||!profile||!run.open||run.phase!=='idle'||run.rerun||
    [25,50,100].indexOf(run.quickLimit)<0||!Array.isArray(run.pick)||
    !Array.isArray(run.plan)||!run.plan.length)return null;
 var budget=meterBudget(profile), cap=Math.min(budget.cap,run.quickLimit);
 if(!Number.isFinite(cap)||cap<=0)return null;
 var chans=CHAN.map(function(c){return c[0]+c[2];});
 if(run.pick.some(function(n){return !n||BY[n.i]!==n||!n.cf;}))return null;
 var keys=meterPlanWhole(profile,run.pick.map(function(n){return n.i;}),chans,cap,
  run.pick.map(function(n){return n.sq;}));
 if(!keys.length||!qrSameKeys(keys,run.plan)||new Set(keys).size!==keys.length)return null;
 if(keys.some(function(k){
  var b=k.split(':'),i=Number(b[0]),line=Number(b[2]);
  return b.length!==3||!BY[i]||!BY[i].cf||chans.indexOf(b[1])<0||
   !Number.isInteger(line)||line<0||line>=LINES_PER_CH||meterKey(i,b[1],line)!==k;
 }))return null;
 return keys;
}
/* scope is an opaque, host-issued account/session/record-revision token,
   never a provider parameter. Snapshot holds only a profile reference and
   the keys, not the person's words. Never serialize the snapshot. */
function qrPrepare(run,profile,scope,requestId,input){
 var t=qrPlain(input,1200);
 if(!t)return qrFail('input');
 if(typeof srcSafe!=='function')return qrFail('safety-unavailable');
 if(srcSafe(t))return qrFail('safety-route');
 if(!qrPlain(scope,256)||!qrPlain(requestId,128)||!run||!qrPlain(run.id,128))return qrFail('scope');
 var keys=qrCurrentPlan(run,profile);
 if(!keys)return qrFail('plan');
 var snap=Object.freeze({profile:profile,scope:scope,runId:run.id,
  requestId:requestId,limit:run.quickLimit,keys:Object.freeze(keys.slice())});
 return {ok:true,snapshot:snap,request:{version:1,requestId:requestId,text:t,keys:keys.slice()}};
}
function qrStillCurrent(snapshot,run,profile,scope){
 return !!(snapshot&&run&&snapshot.profile===profile&&snapshot.scope===scope&&
  snapshot.runId===run.id&&snapshot.limit===run.quickLimit&&
  qrSameKeys(snapshot.keys,qrCurrentPlan(run,profile)));
}
/* The only permitted provider content is an ordered list of keyed tails.
   No instructions, diagnoses, scores, history claims, markup or arbitrary
   fields belong in the transport schema. Structural checks cannot establish
   whether a tail actually obeys the semantic policy. No auto-launch here. */
function qrBindResponse(snapshot,run,profile,scope,response){
 if(!qrStillCurrent(snapshot,run,profile,scope))return qrFail('stale');
 if(typeof srcSafe!=='function')return qrFail('safety-unavailable');
 if(!qrExactObject(response,['version','requestId','lines'])||response.version!==1||
    response.requestId!==snapshot.requestId||!Array.isArray(response.lines)||
    response.lines.length!==snapshot.keys.length)return qrFail('response');
 var tails=Object.create(null),seen=new Set();
 for(var i=0;i<snapshot.keys.length;i++){
  var row=response.lines[i];
  if(!qrExactObject(row,['key','tail'])||row.key!==snapshot.keys[i])return qrFail('key');
  var t=qrPlain(row.tail,160);
  if(!t||/[<>{}\[\]!?;.:]/.test(t)||/https?\/|www\.|(?:^|\s)(?:i am|i know|i'm letting go)(?:\s|$)/i.test(t))
   return qrFail('tail');
  if(srcSafe(t)||srcSafe('I am '+t))return qrFail('safety-route');
  var normalized=t.normalize('NFKC').toLowerCase().replace(/\s+/g,' ');
  if(seen.has(normalized))return qrFail('duplicate');
  seen.add(normalized);tails[row.key]=t;
 }
 return {ok:true,tails:Object.freeze(tails),requiresSemanticReview:true};
}
