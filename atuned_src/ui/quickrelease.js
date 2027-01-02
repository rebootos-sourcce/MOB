/* Quick Release generation boundary. No network. No persistence or meter
   write anywhere above THE USAGE AUTHORITY at the foot of this file, which
   is the one place this file spends and saves, through qrSettle and
   pSaveSnap, after review.
   The host owns the request, cancellation, authenticated scope and revision.
   A structurally valid candidate is NOT an approved script: semantic/channel
   review and the native safety route are still required before presentation. */
function qrFail(code){return {ok:false,code:code};}
function qrSameKeys(a,b){
 return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&
  a.every(function(k,i){return k===b[i];});
}
function qrPlain(value,max){
 if(typeof value!=='string'||value.length>max||/[\p{Cc}\p{Cf}\p{Cs}\p{Zl}\p{Zp}]/u.test(value))return null;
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
    REL_DOSES.indexOf(run.quickLimit)<0||!Array.isArray(run.pick)||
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
/* The native walker advances the underlying card line on each pass, while
   the charged plan key stays fixed. Record that exact schedule for a future
   pass-aware protocol, without requesting text or inventing new meter keys.
   A v1 response covers only the head; it cannot approve this schedule. */
function qrNativePassPlan(run,profile){
 var keys=qrCurrentPlan(run,profile);
 if(!keys||!Number.isSafeInteger(run.dose)||run.dose<1||
    typeof REL_DOSES==='undefined'||!Array.isArray(REL_DOSES)||
    run.dose>Math.max.apply(null,REL_DOSES)||typeof relPassAt!=='function')return null;
 var steps=[];
 for(var key of keys){
  var bits=key.split(':'),at={n:BY[+bits[0]],ch:CHAN.find(function(c){return c[0]+c[2]===bits[1];}),line:+bits[2],key:key};
  for(var pass=0;pass<run.dose;pass++){
   var line=relPassAt(at,pass);
   if(!line||line.n!==at.n||line.ch!==at.ch||line.key!==key||
      !Number.isSafeInteger(line.line)||line.line<0)return null;
   steps.push(Object.freeze({key:key,pass:pass,line:line.line}));
  }
 }
 return Object.freeze({dose:run.dose,steps:Object.freeze(steps)});
}
/* scope is an opaque, host-issued account/session/record-revision token,
   never a provider parameter. Snapshot holds only a profile reference and
   the keys, not the person's words. Never serialize the snapshot. */
function qrPrepare(run,profile,scope,requestId,input){
 var t=qrPlain(input,1200);
 if(!t)return qrFail('input');
 if(typeof srcSafe!=='function')return qrFail('safety-unavailable');
 if(srcSafe(t)||srcSafe(t.normalize('NFKC')))return qrFail('safety-route');
 if(!qrPlain(scope,256)||!qrPlain(requestId,128)||!run||!qrPlain(run.id,128))return qrFail('scope');
 // V1 reviews one tail per charged key, not the native subsequent passes.
 // Never send private text for a dose this contract cannot fully review.
 if(run.dose!==1)return qrFail('native-dose');
 var keys=qrCurrentPlan(run,profile);
 if(!keys)return qrFail('plan');
 var snap=Object.freeze({profile:profile,scope:scope,runId:run.id,
  requestId:requestId,limit:run.quickLimit,dose:run.dose,keys:Object.freeze(keys.slice())});
 return {ok:true,snapshot:snap,request:{version:1,requestId:requestId,text:t,keys:keys.slice()}};
}
function qrStillCurrent(snapshot,run,profile,scope){
 return !!(snapshot&&run&&snapshot.profile===profile&&snapshot.scope===scope&&
  snapshot.runId===run.id&&snapshot.limit===run.quickLimit&&snapshot.dose===1&&run.dose===snapshot.dose&&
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
  var normalized=t&&t.normalize('NFKC');
  if(!normalized||/[<>{}\[\]!?;.:]/.test(normalized)||/https?\/|www\.|(?:^|\s)(?:i am|i know|i['’]m letting go|i['’]m releasing)(?:\s|$)/i.test(normalized))
   return qrFail('tail');
  if(srcSafe(t)||srcSafe('I am '+t)||srcSafe(normalized)||srcSafe('I am '+normalized))return qrFail('safety-route');
  normalized=normalized.toLowerCase().replace(/\s+/g,' ');
  if(seen.has(normalized))return qrFail('duplicate');
  seen.add(normalized);tails[row.key]=t;
 }
 return {ok:true,tails:Object.freeze(tails),requiresSemanticReview:true};
}

/* Native text compatibility, not semantic approval. Use the native stems,
   split and repetition functions. Reject the entire script if a native pass
   would shorten, replace or reinterpret a reviewed tail. No Canon mutation. */
function qrNativeHeads(candidate){
 if(!candidate||!candidate.snapshot||!candidate.tails||
    typeof C3_STEM!=='string'||typeof C3_TRUTH!=='string'||
    typeof relKnow!=='function'||typeof relShort!=='function'||
    typeof relSplit!=='function'||typeof srcSafe!=='function')return null;
 var heads=Object.create(null);
 try{
  for(var key of candidate.snapshot.keys){
   var b=key.split(':'),n=BY[+b[0]],ch=CHAN.find(function(c){return c[0]+c[2]===b[1];});
   var line=+b[2],tail=candidate.tails[key];
   if(!n||!ch||!Number.isInteger(line)||line<0||line>=LINES_PER_CH||
      meterKey(n.i,b[1],line)!==key||qrPlain(tail,160)!==tail)return null;
   var truth=ch[2]==='truth',at={n:n,ch:ch,line:line,key:key};
   var text=truth?relKnow(C3_TRUTH+tail+'.'):C3_STEM+tail+'.';
   var split=relSplit(text),entries=truth?REF_ENTRY:REL_ENTRY;
   if(!split||split.pre+split.tail!==text||split.tail!==REL_THAT+tail+'.'||
      !Array.isArray(entries)||!entries.length||
      srcSafe(text)||srcSafe(text.normalize('NFKC')))return null;
   for(var i=0;i<entries.length;i++){
    var pass=relShort(at,i+1,text);
    if(pass!==entries[i]+tail+'.'||srcSafe(pass)||srcSafe(pass.normalize('NFKC')))return null;
   }
   var mk=qrMarkOf(candidate.prov,key,0,tail);
   heads[key]=Object.freeze({text:text,truth:truth,src:mk.src||'Quick Release',ai:mk.ai,aitip:mk.aitip});
  }
  return Object.freeze(heads);
 }catch(e){return null;}
}

/* A single request owner, constructed by the future UI host. No global
   singleton, provider credential, persistence, or automatic launch.
   A settled candidate remains owned until it is cancelled, superseded,
   invalidated by live context, or claimed once. isCurrent and claim require
   the exact immutable candidate, not a copy or a matching request ID.
   The trusted host injects a separate semantic reviewer. No reviewer means
   no claim. Review receives only the original text and exact keyed tails,
   not the profile, scope or snapshot; the host must keep review local unless
   a separate privacy contract is approved. A true verdict is an attestation
   by that reviewer, not proof of clinical safety or server authorization.
   Cancel on exit/profile change; claim immediately before synchronous native
   execution, after server authorization where required. */
function qrRequestOwner(readContext,transport,makeAbort,reviewer,version){
 var active=null,ready=null,reviewState=null,execution=null;
 function abort(ticket){
  if(ticket&&ticket.controller)try{ticket.controller.abort();}catch(e){}
 }
 function detachReady(){
  var old=reviewState;ready=null;reviewState=null;
  return old&&old.ticket;
 }
 function cancel(){
  var old=active;active=null;execution=null;
  var reviewTicket=detachReady();
  abort(old);if(reviewTicket!==old)abort(reviewTicket);
 }
 function isCurrent(candidate){
  if(!candidate||ready!==candidate)return false;
  var valid=false;
  try{
   var current=readContext();
   valid=!!(current&&(version===2?qrPassReviewCurrent:qrStillCurrent)(candidate.snapshot,current.run,current.profile,current.scope));
  }catch(e){}
  if(ready!==candidate)return false;
  valid=!!(valid&&reviewState&&!reviewState.ticket.controller.signal.aborted);
  if(!valid)abort(detachReady());
  return valid;
 }
 async function review(candidate){
  if(!isCurrent(candidate))return qrFail('stale');
  var state=reviewState;
  if(!state||state.phase!=='unreviewed')return qrFail('review-state');
  if(typeof reviewer!=='function'){abort(detachReady());return qrFail('review-unavailable');}
  state.phase='reviewing';
  try{
   var payload=candidate.snapshot.version===2?Object.freeze({version:2,requestId:candidate.snapshot.requestId,dose:candidate.snapshot.dose,text:state.text,lines:candidate.lines}):Object.freeze({version:1,requestId:candidate.snapshot.requestId,text:state.text,
    lines:Object.freeze(candidate.snapshot.keys.map(function(key){
     return Object.freeze({key:key,tail:candidate.tails[key]});
    }))});
   state.text=null;
   if(!isCurrent(candidate)||reviewState!==state)return qrFail('stale');
   var signal=state.ticket.controller.signal;
   if(signal.aborted){abort(detachReady());return qrFail('cancelled');}
   var verdict=await reviewer(payload,signal);
   if(!isCurrent(candidate)||reviewState!==state)return qrFail('stale');
   if(signal.aborted||verdict!==true){
    abort(detachReady());return qrFail(signal.aborted&&verdict===true?'cancelled':'review-refused');
   }
   state.phase='approved';
   return {ok:true};
  }catch(e){
   if(reviewState===state)abort(detachReady());
   return qrFail('review-failed');
  }
 }
 function claim(candidate){
  if(!isCurrent(candidate)||!reviewState||reviewState.phase!=='approved')return false;
  if(reviewState.ticket.controller.signal.aborted){abort(detachReady());return false;}
  detachReady();
  return true;
 }
 /* Claim an approved, native-compatible script. This is a read-only handle,
    not a launch or quota authorization. Host must stop on a null head rather
    than silently substitute ordinary text in a personalized run. */
 function claimNative(candidate){
  if(!isCurrent(candidate)||!reviewState||reviewState.phase!=='approved')return qrFail('review-state');
  var v2=candidate.snapshot.version===2;
  var heads=v2?null:qrNativeHeads(candidate);
  if(!v2&&!heads){
   if(ready===candidate)abort(detachReady());
   return qrFail('native-script');
  }
  var controller=reviewState.ticket.controller;
  if(!claim(candidate))return qrFail('stale');
  var snapshot=candidate.snapshot,token={};execution=token;
  var validating=false;
  function validExecution(){
   if(execution!==token)return false;
   if(validating){execution=null;return false;}
   validating=true;
   var valid=false;
   try{
    var c=readContext(),r=c&&c.run;
    valid=!!(!controller.signal.aborted&&r&&r.open&&!r.rerun&&['idle','welcome','opening','run'].indexOf(r.phase)>=0&&
     r.id===snapshot.runId&&r.quickLimit===snapshot.limit&&r.dose===snapshot.dose&&c.profile===snapshot.profile&&
     c.scope===snapshot.scope&&qrSameKeys(r.plan,snapshot.keys));
   }catch(e){}finally{validating=false;}
   if(execution!==token)return false;
   if(!valid){execution=null;return false;}
   return true;
  }
  function validAt(at){
   if(!at||!at.n||!at.ch||CHAN.indexOf(at.ch)<0||BY[at.n.i]!==at.n||
      !Number.isInteger(at.line)||at.line<0||at.line>=LINES_PER_CH||
      meterKey(at.n.i,at.ch[0]+at.ch[2],at.line)!==at.key)return false;
   return true;
  }
  function head(at){return validExecution()&&validAt(at)&&heads[at.key]||null;}
  function step(at,pass){
   if(!validExecution()||!validAt(at)||!Number.isSafeInteger(pass)||pass<0||pass>=snapshot.dose)return null;
   var i=snapshot.keys.indexOf(at.key);
   if(i<0)return null;
   var row=candidate.lines[i*snapshot.dose+pass],advanced;
   try{advanced=relPassAt(at,pass);}catch(e){execution=null;return null;}
   if(!row||row.key!==at.key||row.pass!==pass||!advanced||advanced.line!==row.line||
      advanced.key!==at.key||advanced.n!==at.n||advanced.ch!==at.ch){execution=null;return null;}
   var mk=qrMarkOf(candidate.prov,row.key,pass,row.tail);
   var out={kind:pass?'pass':'head',text:row.text,truth:row.truth,at:at,ai:mk.ai,aitip:mk.aitip};
   if(!pass)out.src=mk.src||'Quick Release';
   return Object.freeze(out);
  }
  var walkerIssued=false;
  function walk(){
   if(!v2||walkerIssued||!validExecution())return null;
   walkerIssued=true;
   return qrReviewedWalk(snapshot,step,validExecution,function(){if(execution===token)execution=null;});
  }
  return v2?Object.freeze({ok:true,step:step,walk:walk}):Object.freeze({ok:true,head:head});
 }
 async function start(requestId,input){
  var old=active,ticket={controller:null};active=ticket;execution=null;
  var reviewTicket=detachReady();
  try{
   abort(old);if(reviewTicket!==old)abort(reviewTicket);
   if(active!==ticket)return qrFail('cancelled');
   if(typeof readContext!=='function'||typeof transport!=='function')return qrFail('transport-unavailable');
   var context=readContext();
   if(active!==ticket)return qrFail('cancelled');
   if(!context)return qrFail('scope');
   if(version!==undefined&&version!==1&&version!==2)return qrFail('version');
   var prepared=(version===2?qrPreparePassReview:qrPrepare)(context.run,context.profile,context.scope,requestId,input);
   if(active!==ticket)return qrFail('cancelled');
   if(!prepared.ok)return prepared;
   var controller=(typeof makeAbort==='function')?makeAbort():
    (typeof AbortController==='function'?new AbortController():null);
   if(!controller||typeof controller.abort!=='function'||!controller.signal)return qrFail('cancellation-unavailable');
   if(active!==ticket){abort({controller:controller});return qrFail('cancelled');}
   ticket.controller=controller;
   if(controller.signal.aborted)return qrFail('cancelled');
   // Abort-controller creation is host code and can change live scope.
   // Check v2 again immediately before any input leaves the owner.
   if(version===2){
    var beforeSend=readContext();
    if(active!==ticket||controller.signal.aborted)return qrFail('cancelled');
    if(!beforeSend||!qrPassReviewCurrent(prepared.snapshot,beforeSend.run,beforeSend.profile,beforeSend.scope)){
     abort(ticket);return qrFail('stale');
    }
   }
   var response=await transport(prepared.request,controller.signal);
   if(active!==ticket||controller.signal.aborted)return qrFail('cancelled');
   var current=readContext();
   if(active!==ticket||controller.signal.aborted)return qrFail('cancelled');
   if(!current)return qrFail('stale');
   var candidate=(version===2?qrBindPassReview:qrBindResponse)(prepared.snapshot,current.run,current.profile,current.scope,response);
   if(active!==ticket||controller.signal.aborted)return qrFail('cancelled');
   if(!candidate.ok)return candidate;
   ready=prepared.snapshot.version===2?{ok:true,snapshot:prepared.snapshot,lines:candidate.review.lines,requiresSemanticReview:true}:
    {ok:true,snapshot:prepared.snapshot,tails:candidate.tails,requiresSemanticReview:true};
   /* WHOSE WORDS, read off the local generator's own record of what it
      built. Only qrLocalTransport registers one, and only for the exact
      response object it returned; any other transport's rows carry none and
      every one of them stays marked (qrMarkOf). */
   var prov=qrProvOf(response);
   if(prov)ready.prov=prov;
   ready=Object.freeze(ready);
   reviewState={phase:'unreviewed',text:qrPlain(input,1200),ticket:ticket};
   return ready;
  }catch(e){
   return qrFail(active!==ticket||(ticket.controller&&ticket.controller.signal.aborted)?'cancelled':'generation-failed');
  }finally{
   if(active===ticket)active=null;
  }
 }
 return Object.freeze({start:start,cancel:cancel,isCurrent:isCurrent,review:review,claim:claim,claimNative:claimNative,pending:function(){return active!==null;}});
}


/* Candidate-only, read-only playback acknowledgement coordinator. No timers,
   provider, native RUN writes or settlement authority. Each ticket authorizes
   exactly one current presentation. Pause discards it; resume repeats the
   coordinate. Acknowledgement is a host assertion, not proof of hearing.
   Terminal observations contain no text and are never billing receipts. */
function qrReviewedWalk(snapshot,step,live,revoke){
 var idx=0,pass=0,pending=null,phase='run',count=snapshot.keys.length,dose=snapshot.dose,busy=false;
 function observation(){
  return Object.freeze({phase:phase,acknowledged:idx*dose+pass,reach:relReachedCount(count,idx,pass),planN:count});
 }
 function active(){return phase==='run'||phase==='paused';}
 function end(state){
  if(active()){
   phase=state;pending=null;snapshot=null;step=null;live=null;
   var release=revoke;revoke=null;if(release)release();
  }
  return observation();
 }
 // Host context callbacks may synchronously call the public cursor again.
 // Reentry is ambiguous; revoke rather than let two operations share a ticket.
 function guard(fn,fallback){
  return function(arg){
   if(busy){end('revoked');return fallback();}
   busy=true;
   try{return fn(arg);}finally{busy=false;}
  };
 }
 function check(){
  if(!active())return false;
  if(!live()||!active()){end('revoked');return false;}
  return true;
 }
 function current(){
  if(!check()||phase!=='run')return null;
  var k=snapshot.keys[idx],bits=k&&k.split(':'),at=bits&&{n:BY[+bits[0]],ch:CHAN.find(function(c){return c[0]+c[2]===bits[1];}),line:+bits[2],key:k};
  var row=at&&step(at,pass);
  if(!row||phase!=='run'){end('revoked');return null;}
  if(!pending)pending=Object.freeze({idx:idx,pass:pass,key:k,text:row.text,truth:row.truth,kind:row.kind});
  return pending;
 }
 function acknowledge(ticket){
  if(!check()||phase!=='run'||!pending||ticket!==pending||current()!==ticket||phase!=='run'||pending!==ticket)return false;
  pending=null;var next=relListNext(idx,pass,dose);idx=next.idx;pass=next.pass;
  if(idx>=count)end('complete');
  return true;
 }
 function pause(){if(!check()||phase!=='run')return false;pending=null;phase='paused';return true;}
 function resume(){if(!check()||phase!=='paused')return false;phase='run';return true;}
 function stop(){if(check())return end('stopped');return observation();}
 function state(){check();return observation();}
 function no(){return false;}function none(){return null;}
 return Object.freeze({current:guard(current,none),acknowledge:guard(acknowledge,no),pause:guard(pause,no),resume:guard(resume,no),stop:guard(stop,observation),state:guard(state,observation)});
}


/* V2 structural review envelope, wired only to an explicitly selected
   synthetic request owner. No production transport, playback or settlement. The native pass coordinate is not a
   meter key. Review must see the exact rendered statement for every pass.
   This is a proposed contract, not an approved provider or cost policy. */
function qrSamePassSteps(a,b){
 return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&
  a.every(function(r,i){return !!(r&&b[i]&&r.key===b[i].key&&r.pass===b[i].pass&&r.line===b[i].line);});
}
function qrPreparePassReview(run,profile,scope,requestId,input){
 var t=qrPlain(input,1200);
 if(!t)return qrFail('input');
 if(typeof srcSafe!=='function')return qrFail('safety-unavailable');
 if(srcSafe(t)||srcSafe(t.normalize('NFKC')))return qrFail('safety-route');
 if(!qrPlain(scope,256)||!qrPlain(requestId,128)||!run||!qrPlain(run.id,128))return qrFail('scope');
 // Only the native public choices, not arbitrary doses, enter this proposal.
 if(!relDoseOk(run.dose,(run.plan||[]).length))return qrFail('native-dose');
 var plan=qrNativePassPlan(run,profile);
 if(!plan)return qrFail('plan');
 var snap=Object.freeze({version:2,profile:profile,scope:scope,runId:run.id,requestId:requestId,
  limit:run.quickLimit,dose:plan.dose,steps:plan.steps,
  keys:Object.freeze(plan.steps.filter(function(r){return r.pass===0;}).map(function(r){return r.key;}))});
 return {ok:true,snapshot:snap,request:Object.freeze({version:2,requestId:requestId,text:t,dose:plan.dose,steps:plan.steps})};
}
function qrPassReviewCurrent(s,run,profile,scope){
 if(!s||!run||s.profile!==profile||s.scope!==scope||s.runId!==run.id||
    s.limit!==run.quickLimit||s.dose!==run.dose)return false;
 var plan=qrNativePassPlan(run,profile);
 return !!(plan&&qrSamePassSteps(s.steps,plan.steps));
}
function qrBindPassReview(s,run,profile,scope,response){
 if(!qrPassReviewCurrent(s,run,profile,scope))return qrFail('stale');
 if(typeof srcSafe!=='function')return qrFail('safety-unavailable');
 if(!qrExactObject(response,['version','requestId','dose','lines'])||response.version!==2||
    response.requestId!==s.requestId||response.dose!==s.dose||
    !Array.isArray(response.lines)||response.lines.length!==s.steps.length)return qrFail('response');
 var rows=[],seen=new Set();
 for(var i=0;i<s.steps.length;i++){
  var step=s.steps[i],r=response.lines[i];
  if(!qrExactObject(r,['key','pass','line','tail'])||r.key!==step.key||
     r.pass!==step.pass||r.line!==step.line)return qrFail('coordinate');
  var t=qrPlain(r.tail,160),normalized=t&&t.normalize('NFKC');
  if(!normalized||/[<>{}\[\]!?;.:]/.test(normalized)||/https?\/|www\.|(?:^|\s)(?:i am|i know|i['’]m letting go|i['’]m releasing)(?:\s|$)/i.test(normalized))return qrFail('tail');
  if(srcSafe(t)||srcSafe('I am '+t)||srcSafe(normalized)||srcSafe('I am '+normalized))return qrFail('safety-route');
  var folded=normalized.toLowerCase().replace(/\s+/g,' ');
  if(seen.has(folded))return qrFail('duplicate');
  seen.add(folded);
  var bits=step.key.split(':'),ch=CHAN.find(function(c){return c[0]+c[2]===bits[1];}),n=BY[+bits[0]];
  if(!n||!ch)return qrFail('coordinate');
  var at={n:n,ch:ch,line:+bits[2],key:step.key},truth=ch[2]==='truth';
  var head=truth?relKnow(C3_TRUTH+t+'.'):C3_STEM+t+'.',split=relSplit(head);
  if(!split||split.pre+split.tail!==head||split.tail!==REL_THAT+t+'.')return qrFail('native-script');
  var entries=truth?REF_ENTRY:REL_ENTRY;
  if(!Array.isArray(entries)||!entries.length)return qrFail('native-script');
  var spoken=step.pass?relShort(at,step.pass,head):head;
  if(spoken!==(step.pass?entries[(step.pass-1)%entries.length]+t+'.':head))return qrFail('native-script');
  if(srcSafe(head)||srcSafe(head.normalize('NFKC'))||srcSafe(spoken)||srcSafe(spoken.normalize('NFKC')))return qrFail('safety-route');
  rows.push(Object.freeze({key:step.key,pass:step.pass,line:step.line,tail:t,text:spoken,truth:truth}));
 }
 return Object.freeze({ok:true,requiresSemanticReview:true,review:Object.freeze({
  version:2,requestId:s.requestId,dose:s.dose,lines:Object.freeze(rows)})});
}

/* Explicit candidate-only Text orchestration. Not bound to the public panel.
   The caller supplies the request owner, a current-context fence and the
   detached native host. No network, speech, account or writer here. */
function qrTextJourney(owner,current,mount,readNative){
 var phase='idle',session=null,epoch=0,native=null,busy=false;
 function live(){try{return current()===true;}catch(e){return false;}}
 function bind(){
  if(typeof readNative!=='function')return true;
  try{
   var c=readNative(),r=c&&c.run,p=c&&c.profile,keys=qrCurrentPlan(r,p);
   if(!keys)return false;
   native=Object.freeze({run:r,profile:p,id:r.id,dose:r.dose,keys:Object.freeze(keys.slice())});
   return true;
  }catch(e){return false;}
 }
 function same(){
  if(!native)return typeof readNative!=='function';
  try{
   var c=readNative(),r=c&&c.run,p=c&&c.profile;
   return r===native.run&&p===native.profile&&r.id===native.id&&r.dose===native.dose&&
    qrSameKeys(qrCurrentPlan(r,p),native.keys);
  }catch(e){return false;}
 }
 function fence(stamp,want){
  if(stamp!==epoch||phase!==want)return false;
  var ok=live()&&same();
  return ok&&stamp===epoch&&phase===want;
 }
 function stopOwner(){try{owner.cancel();}catch(e){}}
 function cancel(){
  if(phase==='cancelled')return;
  epoch++;phase='cancelled';var old=session;session=null;native=null;
  stopOwner();if(old)try{old.stop();}catch(e){}
 }
 function reject(code){cancel();phase='failed';return qrFail(code);}
 async function start(requestId,input){
  if(phase!=='idle')return qrFail('journey-state');
  phase='pending';var stamp=++epoch;
  function fresh(){return fence(stamp,'pending');}
  function stale(){return stamp!==epoch?qrFail('cancelled'):reject('stale');}
  try{
   if(!bind()||!fresh())return stale();
   var x=await owner.start(requestId,input);
   if(!fresh())return stale();
   if(!x||!x.ok)return reject(x&&x.code||'generation-failed');
   var v=await owner.review(x);
   if(!fresh())return stale();
   if(!v||!v.ok)return reject(v&&v.code||'review-refused');
   var h=owner.claimNative(x);
   if(!fresh())return stale();
   if(!h||!h.ok)return reject('stale');
   var s=mount(h);
   if(!fresh()){if(s)try{s.stop();}catch(e){}return stale();}
   if(!s)return reject('host-unavailable');
   session=s;
   if(!s.start()||!fresh())return stamp!==epoch?qrFail('cancelled'):reject('host-unavailable');
   phase='active';return Object.freeze({ok:true});
  }catch(e){return stamp!==epoch?qrFail('cancelled'):reject('journey-failed');}
 }
 function access(fn,fallback){
  if(phase!=='active'||!session)return fallback;
  if(busy){cancel();return fallback;}
  busy=true;var stamp=epoch,s=session;
  try{
   if(!fence(stamp,'active')){cancel();return fallback;}
   var value=fn(s);
   if(!fence(stamp,'active')||session!==s){cancel();return fallback;}
   return value;
  }catch(e){cancel();return fallback;}finally{busy=false;}
 }
 function state(){return access(function(s){return s.state();},null)||Object.freeze({phase:phase});}
 function stop(){return access(function(s){return s.stop();},null);}
 function prefix(){return access(function(s){return s.settlement();},null);}
 function control(name){return access(function(s){return typeof s[name]==='function'&&s[name]()===true;},false);}
 // No caller-supplied cursor or prefix. Read only the owned host's terminal
 // state, then recompute the exact native plan under the same fence.
 // This is still not writer admission, payment authority or a durable receipt.
 function recordProjection(){
  return access(function(s){
   if(!native)return null;
   var observation=s.state(),prefix=s.settlement();
   return qrRecordProjection(native.run,native.profile,observation,prefix);
  },null);
 }
 return Object.freeze({start:start,cancel:cancel,state:state,stop:stop,settlement:prefix,
  pause:function(){return control('pause');},resume:function(){return control('resume');},
  bookmark:function(){return control('bookmark');},recordProjection:recordProjection});
}

/* Candidate record handoff only. Convert the exact reviewed terminal
   observation to native cursor coordinates without writing or authorizing
   anything. A real account reservation and durable writer admission must
   still be supplied independently. Zero reach is a no-write projection. */
function qrRecordProjection(run,profile,observation,prefix){
 var plan=qrCurrentPlan(run,profile);
 if(!plan||!prefix||typeof relReviewedSettlement!=='function')return null;
 var expected=relReviewedSettlement(run.id,plan,run.dose,observation);
 if(!expected||prefix.runId!==expected.runId||prefix.planN!==expected.planN||
    prefix.reach!==expected.reach||!qrSameKeys(prefix.keys,expected.keys))return null;
 var ack=observation.acknowledged;
 return Object.freeze({runId:run.id,plan:Object.freeze(plan.slice()),keys:expected.keys,
  dose:run.dose,acknowledged:ack,reach:expected.reach,idx:Math.floor(ack/run.dose),
  pass:ack%run.dose,halted:observation.phase==='stopped',noWrite:ack===0});
}


/* Candidate composition with the existing authority usage port. The host binds
   openUsage to its authenticated context and supplies the independent native
   reviewer. Never install this on the public panel without approved ports.
   No ledger, network, private capture or writer is introduced here. The
   authority must atomically validate trusted observation and settle records. */
function qrAuthorizedTextJourney(readContext,openUsage,reviewer,mount,makeAbort){
 if([readContext,openUsage,reviewer,mount].some(function(f){return typeof f!=='function';})||openUsage===reviewer)return null;
 var started=false,cancelled=false,handle=null,launch=null,closing=null,authorityFailure=null;
 function failure(out,fallback,mode){
  var code=out&&out.code,allowed=['authority','safety','cancelled','unavailable','reservation-unknown','reservation-held','settlement-unknown','save-refused','review-refused','stale','plan','terminal'];
  var value={ok:false,code:allowed.indexOf(code)>=0?code:fallback};
  if(out&&typeof out.recover==='function'&&['reservation-unknown','settlement-unknown'].indexOf(value.code)>=0){
   value.recover=async function(){
    try{return receipt(await out.recover(),value.code,mode);}catch(e){return qrFail(value.code);}
   };
  }
  return Object.freeze(value);
 }
 function receipt(out,fallback,mode){
  var statuses=mode==='reserve'?['released','denied']:mode==='release'?['released']:['released','committed'];
  if(out&&out.ok===true&&statuses.indexOf(out.status)>=0)return Object.freeze({ok:true,status:out.status});
  return failure(out,fallback,mode);
 }
 async function transport(req,signal){
  var out;
  try{out=await openUsage(req,signal);}catch(e){authorityFailure=qrFail('reservation-unknown');return null;}
  if(!out||out.ok!==true){authorityFailure=failure(out,'unavailable','reserve');return null;}
  if(typeof out.complete!=='function'||typeof out.cancel!=='function'){
   authorityFailure=qrFail('reservation-unknown');return null;
  }
  handle=out;
  return out.response;
 }
 var owner=qrRequestOwner(readContext,transport,makeAbort,reviewer,2);
 var journey=qrTextJourney(owner,function(){return !cancelled&&!!readContext();},mount,readContext);
 function close(kind,projection){
  if(closing)return closing;
  if(!handle)return Promise.resolve(authorityFailure||qrFail('no-reservation'));
  // Assign before invoking injected host code; the first terminal operation
  // wins even if a cancellation or settlement reenters synchronously.
  closing=Promise.resolve().then(async function(){
   var mode=kind==='settle'&&projection.acknowledged?'settle':'release';
   try{
    var out;
    if(kind==='settle'){
     var obs=Object.freeze({phase:projection.halted?'stopped':'complete',acknowledged:projection.acknowledged,
      planN:projection.plan.length,reach:projection.reach});
     out=await handle.complete(obs);
    }else out=await handle.cancel();
    return receipt(out,'settlement-unknown',mode);
   }catch(e){return qrFail('settlement-unknown');}
   finally{handle=null;journey.cancel();}
  });
  return closing;
 }
 function start(requestId,input){
  if(started||cancelled)return Promise.resolve(qrFail('journey-state'));
  started=true;
  launch=Promise.resolve().then(async function(){
   if(cancelled)return qrFail('cancelled');
   var out=await journey.start(requestId,input);
   if(cancelled||!out.ok){
    if(handle){
     var released=await close('cancel');
     if(!released.ok)return released;
    }
    return authorityFailure||(!out.ok?out:qrFail('cancelled'));
   }
   return out;
  });
  return launch;
 }
 function cancel(){
  if(closing)return closing;
  cancelled=true;journey.cancel();
  if(handle)return close('cancel');
  if(launch)return launch.then(function(){return closing||authorityFailure||qrFail('no-reservation');});
  return Promise.resolve(qrFail('no-reservation'));
 }
 function state(){
  var out=journey.state();
  if(out.phase==='cancelled'&&!cancelled&&!closing)cancel();
  return out;
 }
 function settle(){
  if(closing)return closing;
  if(cancelled||!handle)return Promise.resolve(qrFail('journey-state'));
  var p=journey.recordProjection();
  if(cancelled||closing)return closing||Promise.resolve(qrFail('cancelled'));
  if(!p){
   if(journey.state().phase==='cancelled')return cancel();
   return Promise.resolve(qrFail('terminal-observation'));
  }
  return close('settle',p);
 }
 function control(name,fallback){
  if(cancelled||closing)return fallback;
  var out=journey[name]();
  state();
  return out;
 }
 return Object.freeze({start:start,cancel:cancel,settle:settle,state:state,
  stop:function(){return control('stop',null);},pause:function(){return control('pause',false);},
  resume:function(){return control('resume',false);},bookmark:function(){return control('bookmark',false);}});
}

/* Imprints preview of the Quick Release controls. No private text or audio
   capture until an approved generation and usage authority is available.
   The allowance is the native record's estimate, not a server reservation.
   Selection lives in the visible control only, not profile or storage.
   WHY GO STAYS DISABLED, checked 3 December. The screen a session runs on
   exists now (relReviewedOpen, ui/release.js, a journey's mount), and since
   the same day so do two of the three parts upstream of it:
   - the transport is qrLocalTransport, below, over engine/qrgen.js. Before
     it nothing in this build wrote a keyed tail from what a person types:
     THE GENERATOR (engine/data/cards.js) never reads the input, walks its
     fifty positions twice in a dose of a hundred, which qrBindPassReview
     refuses as duplicate, and ends its truths on a second sentence whose
     full stop the tail rule refuses. qrCompose was written against all three.
   - the reviewer is qrRuleReviewer, below. It attests one specific,
     checkable thing: every row is what the Quick Release rules build from
     these words and his canon, and passes the rules row by row. It does not
     attest meaning or clinical safety, and it never returns true for a row
     it did not rebuild itself.
   - the usage authority qrAuthorizedTextJourney requires is still missing.
     That is billing and is owned elsewhere.
   Until the third is real the button stays disabled and relQuickBlocked
   keeps any quick plan out of the ordinary walker and writer. When Go is
   enabled this gate's browser and plan checks change in the same commit.
   4 DECEMBER, all three exist: the reviewer also asks qrSafetyCheck of every
   row, and THE USAGE AUTHORITY below spends from the one meter through
   qrSettle. Go now reads qrGoReady, which is false while
   QUICK_RELEASE_ENABLED is, so this note's last sentence is the rollout. */
/* ============================================================
   THE LOCAL GENERATOR, AS A TRANSPORT. 3 December. The request owner
   calls a transport with the exact request it built and a cancellation
   signal, and binds whatever comes back through qrBindPassReview (v2) or
   qrBindResponse (v1). This one never leaves the device: it runs
   engine/qrgen.js's qrCompose on that request, checks the signal before
   it answers, and throws on a run the rules cannot fill, which the owner
   already reports as generation-failed with nothing of the text in it.
   mode is Text or Audio and set is the pattern a person chose on the
   panel, or null; both are bound here by the host, never sent.
   ============================================================ */
var QR_PROV=(typeof WeakMap==='function')?new WeakMap():null;
/* what the generator recorded about the response it returned, by identity,
   so a copy or another transport's response has none */
function qrProvOf(response){
 return QR_PROV&&response&&typeof response==='object'?QR_PROV.get(response)||null:null;}
function qrLocalTransport(mode,set,peak){
 var m=mode==='audio'?'audio':'text', s=typeof set==='string'&&set?set:null, last=null, refused=false;
 var pk=Number.isSafeInteger(peak)?peak:undefined; /* the person's 0 to 10 as a peak band, bound here by the host and never sent */
 function transport(req,signal){
  return Promise.resolve().then(function(){
   if(signal&&signal.aborted)throw Error('cancelled');
   if(typeof qrCompose!=='function')throw Error('generator-unavailable');
   var out=qrCompose(req,{mode:m,set:s,peak:pk});
   if(!out){refused=true;throw Error('generation-failed');}
   if(signal&&signal.aborted)throw Error('cancelled');
   if(QR_PROV)QR_PROV.set(out.response,out.prov);
   last=out.mirror;
   return out.response;});}
 /* the pattern the last run read, for the panel's value and its hover */
 transport.mirror=function(){return last;};
 /* whether the rules could not fill the last run. qrUsage reports any throw
    as unavailable, which the journey's allowed codes need, so Go reads this
    to say why rather than the bare "could not start" */
 transport.refused=function(){return refused;};
 return transport;}
/* how many runs each safety rule refused this session, by rule name only,
   for a monitor or a gate to read. No words, no record, never stored. */
var QR_SAFE_TALLY={};
/* THE RULE REVIEWER. Re-runs the generator on the payload's own words and
   rows with the same bound mode and pattern, and returns true only when it
   rebuilds every tail exactly and every row passes qrRuleCheck on its own:
   length, punctuation, stems, safety, the band of its pass, the pole of its
   side, a person's clause only in bands 0 to 2 of a release in Text, an
   install inside eight words, each of his lines once a run, and the
   rendered statement what the native pass says. Since 4 December it also
   asks qrSafetyCheck of every row, after qrRuleCheck. Anything else is false. */
function qrRuleReviewer(mode,set,peak){
 var m=mode==='audio'?'audio':'text', s=typeof set==='string'&&set?set:null, pk=Number.isSafeInteger(peak)?peak:undefined;
 return function(payload,signal){
  return Promise.resolve().then(function(){
   try{
    if(signal&&signal.aborted)return false;
    if(typeof qrCompose!=='function'||typeof qrRuleCheck!=='function'||typeof qrSafetyCheck!=='function')return false;
    if(!payload||typeof payload.text!=='string'||!Array.isArray(payload.lines)||!payload.lines.length)return false;
    var v=payload.version, req, dose;
    if(v===2){dose=payload.dose;req={version:2,requestId:payload.requestId,text:payload.text,dose:dose,
     steps:payload.lines.map(function(r){return {key:r.key,pass:r.pass,line:r.line};})};}
    else if(v===1){dose=1;req={version:1,requestId:payload.requestId,text:payload.text,
     keys:payload.lines.map(function(r){return r.key;})};}
    else return false;
    var out=qrCompose(req,{mode:m,set:s,peak:pk});
    if(!out||out.response.lines.length!==payload.lines.length)return false;
    var spent={};
    for(var i=0;i<payload.lines.length;i++){
     var row=payload.lines[i], mine=out.response.lines[i], pass=v===2?row.pass:0;
     if(!mine||mine.key!==row.key||mine.tail!==row.tail)return false;
     var pv=out.prov[row.key+'|'+pass];
     if(!qrRuleCheck({key:row.key,pass:pass,tail:row.tail},pv,dose,m,pk))return false;
     /* AND THEN WHETHER IT CAN BE SHOWN, 4 December (qrSafetyCheck,
        engine/qrgen.js). One row refused refuses the run: dropping it and
        keeping the rest would charge for lines the person never saw, and
        swapping one in would be a second, unreviewed generator. Only the
        rule's name is counted, never the words. */
     var sc=qrSafetyCheck({key:row.key,pass:pass,tail:row.tail,text:v===2?row.text:undefined},pv,
      {text:payload.text,why:out.mirror&&out.mirror.why});
     if(!sc.ok){QR_SAFE_TALLY[sc.rule]=(QR_SAFE_TALLY[sc.rule]||0)+1;return false;}
     if(pv.kind.indexOf('canon')===0){
      var id=pv.kind+':'+pv.set+':'+(pv.opposite||'')+':'+pv.idx;
      if(spent[id])return false;spent[id]=1;}
     if(v===2&&!qrSaysRow(row))return false;}
    return !(signal&&signal.aborted);
   }catch(e){return false;}});};}
/* what the native walker says for a reviewed v2 row, from the stems and the
   entry rungs, so the reviewer sees the exact rendered statement */
function qrSaysRow(row){
 var b=String(row.key).split(':'), truth=/truth$/.test(b[1]||''), t=row.tail;
 if(typeof C3_STEM!=='string'||typeof REL_KNOW!=='string')return false;
 var entries=truth?REF_ENTRY:REL_ENTRY;
 if(!Array.isArray(entries)||!entries.length)return false;
 var want=row.pass?entries[(row.pass-1)%entries.length]+t+'.':(truth?REL_KNOW+t+'.':C3_STEM+t+'.');
 return row.text===want&&row.truth===truth;}
/* WHOSE WORDS A LINE IS. Unmarked only when the generator's own record says
   it said his line whole and the tail is still, character for character,
   the frozen line in his canon; anything else, a touched line, a missing
   record or another transport's row, stays marked. The failure mode is too
   much marking, never too little (the 15 November ruling). */
function qrMarkOf(prov,key,pass,tail){
 var pv=prov&&prov[key+'|'+pass];
 if(pv&&typeof pv.kind==='string'&&pv.kind.indexOf('canon')===0&&typeof QR_CANON!=='undefined'&&Object.isFrozen(QR_CANON)){
  var set=null;
  for(var i=0;i<QR_CANON.length;i++)if(QR_CANON[i].id===pv.set)set=QR_CANON[i];
  var his=pv.kind==='canon-rel'?set&&set.cards[pv.idx]:(QR_EMBODY[pv.opposite]||[])[pv.idx];
  /* an install names the library it was read from, not the pattern's
     opposite: Rejection's installs are Safety's lines, his own fallback, and
     "Belonging, line 1" would cite a library that does not exist */
  var lib=pv.kind==='canon-rel'?set&&set.name:String(pv.opposite||'');
  if(set&&typeof his==='string'&&his===tail)
   return {ai:false,aitip:null,src:'Quick Release set, '+(pv.kind==='canon-rel'?lib:lib.charAt(0).toUpperCase()+lib.slice(1))+', line '+(pv.idx+1)};}
 var you=pv&&pv.parts&&pv.parts.trigFrom==='you';
 return {ai:true,aitip:pv&&typeof QR_GEN_TIP==='string'?(you?QR_GEN_TIP_YOU:QR_GEN_TIP):null,src:null};}

/* ============================================================
   THE USAGE AUTHORITY, 4 December. qrAuthorizedTextJourney has had a slot
   for one since it was written, filled only by test stand-ins. This fills it
   with the record's own meter, the same pool and keys regular Release
   spends, in relCoolDown's own order: meterBudget read, relWrite at each
   reached address, qrSettle where meterRun stands, releaseWork, pSaveSnap
   once. Nothing is sent anywhere; the receipt stays on the device with the
   rest of meter, until record sync exists (DECISIONS.md).

   ONE FLAG FOR EVERYONE, held off until the whole chain was proven in a real
   browser, the way PROFILE_SYNC_ENABLED ships held off (ui/auth.js). On, 4
   December, after one real Go press over http://localhost settled exactly
   once against the meter. Setting it false is the whole rollback.
   ============================================================ */
var QUICK_RELEASE_ENABLED=true;
var QR_JOURNEY=null;
/* THE PERSON'S OWN WORDS MAY HAVE LINES, 24 December. qrPlain refuses every
   control character, and a line break is one, which is right for a tail, a
   scope and an id: none of those has a second line, and a hidden character in
   one is a fault. It was also what read the person's words, and a saved talk
   puts a break between turns (ui/storyui.js), so every talk of two turns or
   more read as nothing and "quick release of the boss thing" answered "Which
   story?". So a break, a tab and the two Unicode line marks become the end of
   a sentence here, a full stop where the line had none, so one turn never runs
   into the next, and qrPlain then reads the line exactly as strictly as
   before. Only for words a person typed or said, on their way in: the request
   boundary (qrPrepare) still refuses a break, and so does what comes back. */
function qrSaidWords(value,max){
 if(typeof value!=='string')return null;
 return qrPlain(value.replace(/\t+/g,' ').replace(/[^\S\r\n\u2028\u2029]*[\r\n\u2028\u2029]+\s*/g,'\n').trim()
  .replace(/([^\n])\n/g,function(m,c){return /[.!?,;:\u2026]/.test(c)?c+' ':c+'. ';}),max);}
/* A KEPT STORY LONGER THAN THE BOX. The box holds 1200 characters and a talk
   may run past it. The sentences that carry weight are taken in the order they
   were said until the room is spent, so what runs is still only their words.
   The whole story is read for safety first: a part of an unsafe entry is not a
   safe entry. */
function qrStoryWords(text){
 var all=qrSaidWords(text,200000); if(!all)return '';
 if(typeof srcSafe==='function'&&(srcSafe(text)||srcSafe(all)||srcSafe(all.normalize('NFKC'))))return '';
 if(all.length<=1200)return all;
 var out='';
 (all.match(/[^.!?\u2026]+[.!?\u2026]*/g)||[]).forEach(function(s){
  s=s.trim(); if(!s||out.length+s.length+1>1200||!qrFoundFromText(s).length)return;
  out+=(out?' ':'')+s;});
 return out;}
/* WHICH SAVED STORY THESE WORDS ARE, or null. By the words and nothing else,
   so every door that opens a Quick Release on a story names the same one on
   its receipt without having to pass it along. The newest wins. */
function qrStoryOf(t){
 var L=(typeof CURP!=='undefined'&&CURP&&CURP.story&&CURP.story.entries)||[];
 for(var i=L.length-1;t&&i>=0;i--)if(L[i]&&typeof L[i].text==='string'&&qrStoryWords(L[i].text)===t)return L[i];
 return null;}
/* WHAT THE WORDS IN THIS BOX REACH, read fresh every time, 6 December. P0,
   Lance's own words: "when I type in what I want to run in quick release,
   the quick release button does not activate." It never could: readiness
   was n, read from the ordinary Release's own ticked list (stRelModel().sel,
   driven by the Story tab's last committed entry), never from this box's
   own text. A person who opened Quick Release and typed straight into it,
   the one thing the panel invites, could type all day and the button would
   stay dark, because nothing here ever asked what the typing itself named.
   parseStory is the same pure, host free reading the Story box already uses
   for its own live draft preview (stFound); calling it directly on this
   box's own text, rather than going through stFound's cached fallback,
   keeps this panel answerable to its own words and nobody else's box.
   parseStory's own srcSafe gate already empties imprints on unsafe text, so
   nothing here re-checks safety a second time against a different box. */
function qrFoundFromText(text){
 /* qrPlain, the same read the actual Go press checks, 7 December, P0. A
    plain trim here and a strict qrPlain at the real boundary let the two
    disagree: a stray control, format or surrogate character, the kind some
    dictation and autocorrect paths insert and a person never sees, still
    reads as a feeling word to a loose trim, so the button lit up here and
    Go, checking the same text with qrPlain, found nothing to work with and
    refused with qrStartSay('input') on the very press that looked ready.
    One reading, used here and at the boundary, closes that gap; qrPlain
    already lived above where a test harness slices this file from
    (panelCode in tests/quick-release-plan.js starts at QUICK_RELEASE_ENABLED)
    and is spliced into that sandbox the same way meterBudget already is.
    parseStory and BY are guarded the same way qrGoReady already guards
    qrSafetyCheck and friends: an isolated probe of the panel's own markup,
    with none of the sniffer loaded, reads an empty box rather than
    throwing. */
 var t=qrSaidWords(text,1200);
 if(!t||typeof parseStory!=='function'||typeof BY==='undefined')return [];
 var p=parseStory(t), found=[];
 p.imprints.forEach(function(im){var n=BY[im.node]; if(n&&n.cf&&found.indexOf(n)<0)found.push(n);});
 return found;
}
/* whether Go may be pressed, and why not. n is how many addresses the
   typed words reach. why is shown in the panel when ok is false and why is
   not empty; an empty why (nothing typed yet) earns no note, his own
   instruction, 6 December: "get rid of that tick an address to release."

   TYPED WORDS THAT REACH NOTHING ARE NOT THE SAME AS AN EMPTY BOX, 7
   December, P0. Before this, n===0 printed the same empty why whether the
   box was untouched or carried real words Quick Release could not use,
   crisis words among them: parseStory already reads an unsafe entry as one
   that named no feeling at all (engine/sniff.js's own documented 17 October
   change, so a crisis sentence and a blank box produced the identical dead
   button, in silence, with no route anywhere. qrStartSay's own
   'safety-route' line already existed for exactly this text, written and
   tested, and was unreachable from the panel because the button can never
   be pressed while disabled. This reads text is now passed in so a real,
   non-empty, non-working entry gets that line, or a plain one when the
   words simply named nothing Quick Release recognizes, instead of nothing
   at all. The button stays disabled either way: there is still no address
   to release, so there is still nothing Go can do. */
function qrGoReady(profile,n,text){
 if(!QUICK_RELEASE_ENABLED)return {ok:false,why:'Not available yet. Regular Release is still available below.'};
 if(typeof qrSafetyCheck!=='function'||typeof qrRuleReviewer!=='function'||typeof qrCompose!=='function')
  return {ok:false,why:'Quick Release review is not available. Regular Release is still available below.'};
 if(typeof qrSettle!=='function'||typeof qrUsage!=='function'||typeof pSaveSnap!=='function'||typeof meterBudget!=='function')
  return {ok:false,why:'Quick Release usage is not available. Regular Release is still available below.'};
 /* QUIET ON THE PANEL, 13 December, his words: "get rid of the text that says
    open your own profile to use quick release." The refusal itself stands,
    because a worked example still runs nothing (the 16 October ruling), so
    Go stays disabled and qrGo asks again on the press. quiet only stops the
    panel printing the sentence under the field; a press that somehow
    reaches qrGo still reports it through status(), never silently. */
 if(!profile||(typeof showOnly==='function'&&showOnly()))return {ok:false,quiet:true,why:'Open your own profile to use Quick Release.'};
 var b=meterBudget(profile);
 if(!b.allow||!(b.left>0))return {ok:false,why:'No patterns left in your allowance.'};
 if(!(n>0)){
  /* NOTHING TYPED YET IS NOT A REFUSAL, 6 December. An empty box earns no
     printed reason; the box itself, empty, says it. raw, a plain trim,
     decides only that: it is never what decides whether the words
     underneath are usable, which is qrPlain's question, 7 December, the
     same one qrFoundFromText above and the real Go press both ask. */
  var raw=typeof text==='string'?text.trim():'';
  if(!raw)return {ok:false,why:''};
  var t=qrSaidWords(text,1200);
  if(!t)return {ok:false,why:'That text has a character Quick Release cannot read. Try retyping it.'};
  if(typeof srcSafe==='function'&&(srcSafe(t)||srcSafe(t.normalize('NFKC'))))
   return {ok:false,why:qrStartSay('safety-route')};
  return {ok:false,why:'Nothing here names what Quick Release reads yet. Regular Release is still available below.'};
 }
 return {ok:true,why:''};}
/* lines said per half, read off the acknowledged count the way relCounts
   reads the ordinary walker: each plan key said dose times, in plan order */
function qrSaidSplit(plan,dose,ack){
 var out={said:0,put:0};
 plan.forEach(function(k,i){
  var n=Math.max(0,Math.min(dose,ack-i*dose));
  if(/truth$/.test(String(k).split(':')[1]||''))out.put+=n; else out.said+=n;});
 return out;}
/* THE WRITE, once the walk has ended and only for what it reached. Answers
   the receipt shapes qrAuthorizedTextJourney accepts: committed when the
   record took it, released when nothing was owed, and a named failure with
   the record restored when the browser refused the save. */
function qrSettleRun(runId,plan,dose,obs,profile){
 if(!profile||CURP!==profile||RUN.id!==runId||!RUN.qrAuth||RUN.qrAuth.runId!==runId)return {ok:false,code:'stale'};
 var st=relReviewedSettlement(runId,plan,dose,obs);
 if(!st)return {ok:false,code:'terminal'};
 if(!st.keys.length)return {ok:true,status:'released',added:0};
 /* settled already, by a retry or by this run in another tab: committed,
    and nothing written a second time, field or meter */
 qrMeterFill(CURP.meter||(CURP.meter={lines:0,unique:[],first:null,last:null,giftAt:null}));
 if(CURP.meter.qr.runs.some(function(r){return r.id===runId;}))return {ok:true,status:'committed',added:0,dup:true};
 if(showRefuse('release'))return {ok:false,code:'authority'};
 var b=meterBudget(CURP);
 if(!b.allow)return {ok:false,code:'authority'};
 if(typeof mtAdd==='function'){ if(obs.phase==='complete')mtAdd('rel.done',0);
  else mtRelStop(/truth/.test(plan[Math.floor(obs.acknowledged/dose)]||''),obs.acknowledged%dose); }
 var before=null; try{before=JSON.stringify(CURP);}catch(e){return {ok:false,code:'save-refused'};}
 var reached={}; st.keys.forEach(function(k){reached[String(k).split(':')[0]]=1;});
 var queue=(RUN.queue||[]).filter(function(n){return reached[n.i];});
 /* CQ and DQ before the write, for the receipt below, read where relCoolDown
    reads its own: before the first relWrite moves anything */
 var pre=compute();
 var at0=Math.floor(obs.acknowledged/dose), ps0=obs.acknowledged%dose;
 /* what the results card says of this run, read where relCoolDown reads its
    own: the counts where the walk stopped, and each address before the write */
 var res={tally:relQrAt(function(){return relCounts();},at0,ps0), bank0:relBankN(), vault0:relVaultN(), marks0:relMarksNow(),
  ex0:pre.EX, dq0:pre.DQ, cq0:pre.CQ, ahs0:relAhsOf(pre), hits:relHits(pre), log:[], freed:0};
 queue.forEach(function(n){
  var sq0=n.sq, m=relWrite(queue,n,sq0*10);
  res.freed+=Math.abs(m.d);
  res.log.push({node:n.i,name:n.k,band:n.b,fetter:n.cf,sq0:sq0,
   opp:(CHILD.filter(function(c){return c.nm===n.cf;})[0]||{}).opp||'',
   w0:Math.round(sq0*10),d:m.d,w1:m.w1,cleared:(m.w1<=6),heavy:[],felt:false});});
 var r=qrSettle(CURP,runId,st.keys), ok=!!(r&&r.settled);
 if(ok){
  var said=qrSaidSplit(plan,dose,obs.acknowledged);
  CURP.meter.relLines=(CURP.meter.relLines||0)+said.said;
  CURP.meter.truthLines=(CURP.meter.truthLines||0)+said.put;
  releaseWork(CURP,r.fresh||[]);
  queue.forEach(function(n){meterFirst(CURP,'addr:'+n.i,n.k+', '+n.b);});
  var seats={}; queue.forEach(function(n){seats[n.b]=1;});
  Object.keys(seats).forEach(function(s0){meterFirst(CURP,'seat:'+s0,'first release at the '+String(s0).toLowerCase());});
  /* THE RUN LINE, IN THE SAME SAVE, 25 December. This writer had none, so a
     pattern finished from Quick Release was never Integrated, and the quest's
     own button opens Quick Release. It names what the addresses actually
     reached run through, as relCoolDown's does. */
  var hit=relHits(pre,queue), pats=[];
  ['sab','cx','hy'].forEach(function(k){hit[k].forEach(function(x){pats.push({fam:k,nm:x.nm});});});
  if(queue.length){var line=relHitExecute(CURP,runId,pats);
   if(!line.ok&&typeof status==='function')status('The release is kept. The patterns it reached could not be written down. '+line.why,'fail');}
  /* THE BANKED LINES, IN THE SAME SAVE, as relCoolDown keeps them: the
     position goes on the said ledger first, because a second pass says a
     line that was never a plan key, and then the mark with its words */
  var marks=relQuickMarks(plan,st.keys);
  if(marks.length){
   meterSaidMark(CURP,marks.map(function(m){return m.key;}));
   var kept=meterHeavyMark(CURP,marks);
   if(kept.refused.length&&typeof status==='function')status(kept.refused.length+(kept.refused.length===1?' heavy mark was':' heavy marks were')+' not kept.','fail');
   res.log.forEach(function(x){x.heavy=marks.filter(function(m){return +m.key.split(':')[0]===x.node;}).map(function(m){return m.x;});});}
  ok=pSaveSnap();}
 if(!ok){
  /* relCoolDown's own restore: the record, the reading built from it, so
     a refused save leaves nothing tentative behind */
  try{
   var prev=JSON.parse(before);
   Object.keys(CURP).forEach(function(k){delete CURP[k];});
   Object.keys(prev).forEach(function(k){CURP[k]=prev[k];});
   loadProfile(CURP);
  }catch(e){}
  return {ok:false,code:'save-refused'};}
 var post=compute();
 /* THE SAME RECEIPT A REGULAR RELEASE LEAVES, 4 December (rcptWrite, engine/
    capture.js). The handoff: "a release is a release regardless of origin",
    so the Timeline lists a Quick Release beside a regular one, marked quick.
    meter.qr.runs above is the spend's own receipt and stays what qrSettle
    checks a retry against; this is the history's, written only after the
    save landed and keyed on the same run id, so a retry that reaches here
    writes nothing twice. Said when it fails, because the release did land.
    entry is the time of the story it came from, 24 December (CQ design S2),
    set when the start was said (hubStarted, ui/hub.js) and null for any other.
    halted said false for a run the person ended early, so CQ read a stopped
    release back as a finished one. */
 var rq=function(v){return (typeof v==='number'&&isFinite(v))?v:null;};
 var said2=qrSaidSplit(plan,dose,obs.acknowledged);
 var rc=(typeof rcptWrite==='function')?rcptWrite(CURP,{id:runId, pid:CURP.id, t:new Date().toISOString(),
  origin:'quick', addr:queue.map(function(n){return n.i;}), lines:st.keys.length,
  said:said2.said|0, put:said2.put|0, fresh:(r.fresh||[]).length, halted:obs.phase!=='complete',
  cq0:rq(pre&&pre.CQ), cq1:rq(post&&post.CQ), dq0:rq(pre&&pre.DQ), dq1:rq(post&&post.DQ), entry:RUN.storyT||null}):null;
 if(rc&&!rc.ok&&typeof status==='function')
  status('The release is on your record. This browser would not keep its receipt, so the Timeline will not list it.','fail');
 if(rc&&rc.ok&&obs.phase==='complete')questNamed('release',runId);
 if(obs.phase==='complete')qpgDraft('');
 /* THE QUICK RELEASE'S PICKS LEAVE THE PLATE TOO, 22 December. This writer
    is the Quick Release's own copy of relCoolDown's, so the flush that one
    does (relFlushPicks, WHAT WAS RUN LEAVES THE PLATE) is done here as well,
    over the same share of keys: a Quick Release run to its end came back to
    the Imprints page with every address it had just said still on the plate.
    After the save and the receipt, so a refused save, which returned above,
    leaves the picks where they were. */
 if(typeof relFlushPicks==='function')relFlushPicks(queue,relShare(plan,st.keys));
 qrResultsKeep(res,post,queue,plan,st,obs,r);
 /* AND THE DAY'S RITUAL IS KEPT, 25 December: relCoolDown's own rule (ritRelDone), which this copy of it never had, so a ritual's release run from Quick left the ritual unmarked */
 if(obs.phase==='complete')ritRelDone(queue.map(function(n){return n.i;}));
 return {ok:true,status:'committed',added:r.added};}
/* the figures relResults reads, on RUN, after the save and never before it.
   What changed is asked on the card unless CQ is running this one, who asks it
   aloud (hubRestDone), so it is never asked twice. The patterns reached are
   named and carry no Hit or Hold (RUN.hitOff). */
function qrResultsKeep(res,post,queue,plan,st,obs,r){
 Object.keys(res).forEach(function(k){RUN[k]=res[k];});
 RUN.resFor=RUN.id; RUN.freed=Math.round(res.freed*10)/10;
 RUN.halted=obs.phase!=='complete'; RUN.reach=st.reach; RUN.planN=plan.length;
 RUN.meter={added:r.added,fresh:r.fresh||[]}; RUN.charged={id:RUN.id,n:+r.added||0}; RUN.queue=queue; RUN.saved=true; RUN.ritDone=0; RUN.hitOff=true;
 RUN.bank1=relBankN(); RUN.vault1=relVaultN(); RUN.ahs1=relAhsOf(post);
 var was={}; (RUN.marks0||[]).forEach(function(k){was[k]=1;});
 RUN.marksNew=relMarksNow(true).filter(function(m){return !was[m.k];});
 RUN.log.forEach(function(x){var n=BY[x.node]; x.sq1=n?n.sq:null;});
 RUN.ask=!(typeof hubRunMine==='function'&&hubRunMine()); RUN.said=null; RUN.saidSaved=null; RUN.skip=false;}
/* openUsage for qrAuthorizedTextJourney: reserve against the allowance,
   generate on the device, and hand back complete and cancel for the run.
   A refusal is a named code the journey already knows, never a throw, so a
   generator failure is not reported as a lost reservation. */
function qrUsage(transport,runId,profile){
 var last=null;
 function usage(req,signal){
  return Promise.resolve().then(async function(){
   if(!profile||CURP!==profile||RUN.id!==runId)return {ok:false,code:'stale'};
   var b=meterBudget(profile), keys=req&&req.version===2&&Array.isArray(req.steps)
    ?Array.from(new Set(req.steps.map(function(x){return x.key;}))):[];
   if(!b.allow||!keys.length||keys.length>b.cap)return {ok:false,code:'authority'};
   var response;
   try{response=await transport(req,signal);}
   catch(e){return {ok:false,code:signal&&signal.aborted?'cancelled':'unavailable'};}
   var plan=RUN.plan.slice(), dose=RUN.dose, done=null;
   return {ok:true,response:response,
    cancel:async function(){return {ok:true,status:'released'};},
    complete:async function(o){
     if(done)return done;
     if(!o||!o.acknowledged)return (done={ok:true,status:'released'});
     done=qrSettleRun(runId,plan,dose,o,profile); last=done;
     return done;}};});}
 usage.last=function(){return last;};
 return usage;}
/* what the card says after the settlement, read off its answer */
function qrEndSay(out,usage){
 var r=usage&&usage.last&&usage.last();
 if(out&&out.ok&&out.status==='committed'){
  if(r&&r.dup)return 'Already saved to your record. Nothing was charged twice.';
  /* what it charged is on the results and not here, 25 December: it was the first thing said in the quietest minute there is */
  return 'Saved to your record.';}
 if(out&&out.ok)return 'No line was reached. Nothing was saved and nothing was charged.';
 if(out&&out.code==='save-refused')return 'This browser would not save. Nothing was charged and your record is as it was.';
 return 'It could not be saved. Nothing was charged.';}
/* why a start was refused, in the panel's status line */
function qrStartSay(code){
 /* NAMED, NEVER BARE, 4 December. An empty plan said "No patterns left in
    your allowance" whatever emptied it, so a person with patterns left whose
    ticked addresses had every line said was told their allowance was spent.
    And the rules refusing a run said only "could not start". */
 if(code==='spent')return 'Every line at the ticked addresses has been said. Nothing was charged. Tick another address above.';
 if(code==='generation-failed')return 'Quick Release could not write a full set of lines for these addresses. Nothing was charged. Regular Release is still available below.';
 if(code==='safety-route')return 'Quick Release does not run on these words. Regular Release is still available below.';
 if(code==='review-refused')return 'Quick Release stopped before it began: a line did not pass review. Nothing was charged.';
 if(code==='authority')return 'No patterns left in your allowance. Nothing was charged.';
 if(code==='input')return 'Write what needs to be released first.';
 return 'Quick Release could not start. Nothing was charged.';}
/* relClose's release of a journey that never reached its settlement */
function qrJourneyClose(){
 var j=QR_JOURNEY; QR_JOURNEY=null; RUN.qrAuth=null;
 if(j)try{j.cancel();}catch(e){}}
/* GO. The ticked addresses, the person's words and the pattern ceiling, into
   relPick's quick plan, then the authorized journey: reserve and generate,
   review, mount the session, and on its end the settlement. */
/* whether every channel at every picked address is open to its last line,
   which is the one empty plan the allowance is not the reason for */
function qrAllSaid(profile,pick){
 return !!(pick&&pick.length)&&pick.every(function(n){
  return CHAN.every(function(c){return meterNext(profile,n.i,c[0]+c[2])<0;});});}
/* THE MOST THIS RUN CAN SAY WITHOUT A REPEAT, 24 December. A run the rules cannot fill used to be refused at
   Begin. The run's own dose is tried first, then each smaller one a Quick run may carry (relDoseOk's list), and
   the first that composes whole is the answer. 0 is a run no dose can fill, which the start still names. */
function qrDoseFit(run,profile,scope,text,mode,peak){
 var n=(run.plan||[]).length, held=run.dose, fit=0, list=[held];
 REL_DOSES.concat(REL_DOSES.map(function(t){return relDoseFor(n,t);})).sort(function(a,b){return b-a;})
  .forEach(function(d){if(d<held&&list.indexOf(d)<0)list.push(d);});
 try{
  for(var i=0;i<list.length&&!fit;i++){
   run.dose=list[i];
   var p=qrPreparePassReview(run,profile,scope,'fit',text);
   if(p.ok&&qrCompose(p.request,{mode:mode,set:null,peak:peak}))fit=list[i];}
 }finally{run.dose=held;}
 return fit;}
/* the plan Go and Begin both open: checked, picked, and the screen held on
   ready. A refusal is said and answers its code; a pass answers the words. */
function qrOpen(text,ids,limit,going,total,marks){
 var ready=qrGoReady(CURP,(ids||[]).length,text);
 if(!ready.ok){status(ready.why,'fail');return {code:'not-ready'};}
 var t=qrSaidWords(text,1200);
 if(!t){status(qrStartSay('input'),'fail');return {code:'input'};}
 if(QR_JOURNEY)qrJourneyClose();
 /* the size is the ceiling as well, no more lanes than lines, and the story these words are, so its receipt can name it and it leaves the
    list of what is ready (storyReleased, engine/storyname.js) */
 var from={quickLimit:qrPanelLimit(limit==null?total:limit)}, ent=qrStoryOf(t); if(ent)from.story_t=ent.t;
 relPick(ids,from);
 if(!RUN.open||!RUN.plan.length){
  var why=RUN.open&&qrAllSaid(CURP,RUN.pick)?'spent':'authority';
  relClose();status(qrStartSay(why),'fail');return {code:why==='spent'?'spent':'plan'};}
 /* the Quick page's Patterns slider is a total: the dose is its share of this plan's lanes */
 if(total!=null){if(RUN.qrDoseHeld==null)RUN.qrDoseHeld=RUN.dose; RUN.dose=relDoseFor(RUN.plan.length,total);}
 var mk=qrMarksClean(marks);
 var fit=qrDoseFit(RUN,CURP,'device:'+RUN.id,t,(typeof relVoiceOn==='function'&&relVoiceOn())?'audio':'text',qrPeakOf((qrTopMark(mk)||{}).score));
 if(fit&&fit<RUN.dose){if(RUN.qrDoseHeld==null)RUN.qrDoseHeld=RUN.dose; RUN.dose=fit;
  status('This session says '+(fit*RUN.plan.length)+' lines. More would repeat a line.','warn');}
 RUN.qrReady=Object.freeze({text:t,ids:(ids||[]).slice(),limit:limit,going:going,total:total,marks:mk});
 RUN.qrMarks=mk.length?Object.freeze({text:t,marks:mk}):null;
 relRender();
 return {t:t};}
function qrReady(text,ids,limit,total,marks){return !!qrOpen(text,ids,limit,false,total,marks).t;}
/* THE MARKS A PRESS CARRIES, 21 December, owner ruling (Journal marks): the feeling, the person's own
   0 to 10 for it and the words it is about, one row per marked sentence, each as the Journal read or
   the person set it. A score is a number from 0 to 10 or null (never a default), a subject is the
   person's verbatim words or empty, and the seat names the colour. Cleaned here once, so nothing
   downstream trusts the caller. */
function qrMarksClean(marks){
 if(!Array.isArray(marks))return [];
 return marks.map(function(m){
  if(!m||typeof m!=='object')return null;
  var f=qrPlain(m.feeling,40); if(!f)return null;
  var sc=(typeof m.score==='number'&&isFinite(m.score)&&m.score>=0&&m.score<=10)?m.score:null;
  return Object.freeze({feeling:f,score:sc,subject:qrPlain(m.subject,160)||'',band:typeof m.band==='string'?m.band:''});}).filter(Boolean).slice(0,8);}
/* the strongest mark: the highest score, a mark with no score only when none has one */
function qrTopMark(marks){
 var top=null; (marks||[]).forEach(function(m){if(!top||(m.score!=null&&(top.score==null||m.score>top.score)))top=m;});
 return top;}
/* THE COLOUR BAR, drawn the same on the ready pop-up and on the closing card: the feeling's seat colour
   filled to the person's own score of ten, the score beside it, and nothing else. No mark with a score
   draws no bar. */
function qrMarkBar(marks){
 var m=qrTopMark(marks); if(!m||m.score==null)return '';
 var col=(typeof seatCol==='function'&&m.band)?seatCol(m.band):'var(--tw-acc,#2F6E92)', n=Math.round(m.score*10)/10;
 return '<div class="mk-bar" role="img" aria-label="'+esc(m.feeling)+', '+n+'" data-score="'+n+'">'
  +'<i style="--c:'+esc(col)+';--w:'+(n*10)+'%"></i><b>'+n+'</b></div>';}
/* the same bar under the person's quote on the closing card, from the run's own marks; no marks, nothing */
function qrMarkClosing(){
 var m=RUN&&RUN.qrMarks; if(!m||!qrMarkBar(m.marks))return '';
 return '<div class="rel-mk"><div class="rel-mkq">\u201C'+esc(m.text)+'\u201D</div>'+qrMarkBar(m.marks)+'</div>';}
function qrGo(text,ids,limit,total,marks){
 var o=qrOpen(text,ids,limit,true,total,marks);
 if(!o.t)return Promise.resolve(qrFail(o.code));
 var t=o.t, runId=RUN.id, profile=CURP, scope='device:'+runId;
 /* which preset button, if any, this run came from (ui/presets.js) */
 if(typeof presetRan==='function')presetRan(runId,t);
 /* THE VOICE DECIDES THE MODE, AT THE PRESS AND NEVER AFTER, 4 December. With
    Voice on, every line goes to the voice provider, and the person's own
    clause in a line there is unapproved external narrative processing
    (AR-22, engine/qrgen.js). So the script is generated and reviewed in
    Audio mode, where qrCompose never puts their clause in and qrRuleReviewer
    refuses a row that carries one, and only a session mounted from that
    script may speak (relReviewedOpen's voice). Turning Voice on mid session
    cannot make a Text script speak, because the session was mounted silent.
    Speed and the binaural tone carry nothing off the device and need no
    such fence. */
 var mode=(typeof relVoiceOn==='function'&&relVoiceOn())?'audio':'text';
 var peak=qrPeakOf((qrTopMark(qrMarksClean(marks))||{}).score), tr=qrLocalTransport(mode,null,peak), usage=qrUsage(tr,runId,profile), j=null;
 function context(){return RUN.open&&RUN.id===runId&&CURP===profile?{run:RUN,profile:profile,scope:scope}:null;}
 function mount(h){
  /* the token: this run's reservation, review and claim all came back */
  RUN.qrAuth={runId:runId};
  return relReviewedOpen(h,function(){
   return j.settle().then(function(out){
    if(!out.ok&&out.code==='terminal-observation')return j.cancel().then(function(){return qrEndSay({ok:true},usage);});
    if(QR_JOURNEY===j)QR_JOURNEY=null;
    if(out.ok&&out.status==='committed'&&typeof render==='function')render();
    return qrEndSay(out,usage);});},{voice:mode==='audio'});}
 j=qrAuthorizedTextJourney(context,usage,qrRuleReviewer(mode,null,peak),mount,null);
 QR_JOURNEY=j;
 return j.start('qr-'+runId,t).then(function(out){
  if(!out.ok&&QR_JOURNEY===j){QR_JOURNEY=null;RUN.qrAuth=null;
   if(RUN.open&&RUN.id===runId)relClose();
   status(qrStartSay(tr.refused()?'generation-failed':out.code),'fail');}
  return out;});}
function qrPanelLimit(v){
 return REL_DOSES.indexOf(v)>=0?v:REL_DOSES[0];
}
/* what is left and which period it is left in, or null where the meter
   cannot say. One reading for the chip's figure and its sentence, so the two
   never disagree. */
function qrPanelLeft(profile){
 if(!profile||typeof meterBudget!=='function'||typeof relPer!=='function')return null;
 var b=meterBudget(profile),per=relPer(b.allow);
 if(!b.allow||!Number.isSafeInteger(b.left)||b.left<0||
    !Number.isSafeInteger(b.cap)||b.cap<0)return null;
 return {left:b.left,cap:b.cap,per:per};}
function qrPanelAllowance(profile,limit){
 var a=qrPanelLeft(profile);
 if(!a)return 'Pattern allowance unavailable.';
 var period=a.per==='gift'?' in your gift':a.per==='month'?' this month':a.per==='week'?' this week':' in your current period';
 return a.left+' '+(a.left===1?'pattern':'patterns')+' left'+period+
  ', by local estimate. This run opens at most '+Math.min(a.cap,qrPanelLimit(limit))+'; your plan may open fewer.';
}
/* THE ALLOWANCE IS A FIGURE BESIDE A SYMBOL, NOT A SENTENCE, Imprints pass,
   4 December. It was a printed paragraph under the controls, "100 patterns
   left in your gift (local estimate). 25 maximum in the first run; the actual
   plan may be smaller.", which is the product explaining its meter on the
   surface: the caption the 27 November ruling strikes. The sentence is the
   tooltip through the one tooltip there is (ui/tip.js, data-tip, which
   opens on hover, tap and focus, where a native title opens on none of the
   last two), followed by the gift's own definition of a pattern from the
   glossary ('gift:pattern', engine/data/gloss.js), the same sentence Summary's
   gift line unpacks.
   AND THE FIGURE GOES BEHIND THE MARK, 13 December, his words: "the quick
   release is probably just the search field with the quick release icon, so
   it's got its own identity." The chip, "52 left" in a pill on its own header
   row, was a second object in a box he wants to be one field. Its sentence
   now rides on the field's own leading mark, the release ring, so the mark
   that names the box is also the thing a tap unpacks. The id is the chip's
   old one, so the binding and the gates still find the allowance. A paid
   period is not a gift, so the tip's name follows the period. */
function qrPanelGiftTip(profile,limit){
 var s=qrPanelAllowance(profile,limit), d=typeof unpackOf==='function'?unpackOf('pattern','gift'):'';
 return d?s+' '+d:s;}
function qrPanelGiftHtml(profile,limit){
 var a=qrPanelLeft(profile), k=(a&&a.per==='gift')?'Gift':'Patterns', tip=qrPanelGiftTip(profile,limit);
 return '<button type="button" class="qr-mark" id="qr-allowance" data-tip-k="'+k+'" data-tip="'+esc(tip)+'" aria-label="'+esc('Quick release. '+k+'. '+tip)+'">'
  +'<svg viewBox="0 0 24 24" aria-hidden="true">'+(typeof ST_MARK!=='undefined'?ST_MARK.r:'<circle cx="12" cy="12" r="8"/>')+'</svg></button>';}
/* Go's own ring: an arrow out of the field, drawn as a line like every icon
   here, never a fill */
const QR_GO_GL='<path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5"/>';
/* n, the caller's own count, is no longer read: a box answerable to another
   list is exactly the P0 this fixed, 6 December. draft, the words already
   in the box, is parsed fresh here with the same pure reading the live
   oninput handler below uses, so the first paint and every one after it
   agree on what counts. the parameter stays so a caller passing the old
   shape does not throw; it is simply unused now. */
/* ONE FIELD, NOT A SECOND RELEASE, 13 December, his words: "I'm kind of
   creating a problem by having a quick release and a release on top. So the
   quick release is probably just the search field with the quick release
   icon, so it's got its own identity, a red background. Otherwise, the
   settings, audio, the voice are the same, speed is the same."
   REFINED SAME DAY (round 2): the red is flat now, not a wash, with a title
   above the field and the field itself darker (FLAT RED, A TITLE, A DARKER
   FIELD, head.html). The markup below gains one wrapper, .qr-block, and is
   otherwise the same one field it was; everything in this paragraph still
   holds, the settings and voice still live on the ordinary Release row.

   What it replaced: a header row, a two line box, its own Speed, Patterns,
   Audio and Voice row (stPaceFld and stSoundFlds with a 'qr' prefix, 4
   December), a printed refusal, and a full width Quick Release button, so
   the column read as two complete release panels stacked. Speed, Audio and
   Voice were already one state each (RUN.pace, relToneOn, relVoiceWanted),
   written by both rows, so the copy here was a second set of controls over
   the same values and goes without anything to unify. The dose a quick run
   reads is RUN.dose, which only the ordinary row's Patterns field sets, and
   always did. The one setting that was this panel's alone was its Patterns
   select, the run's ceiling on allowance (RUN.quickLimit, one of REL_DOSES).
   With the row gone it is the run's own size, or qrPanelLimit's floor where
   none is given, which is the cautious ceiling: a ceiling only ever plans fewer.

   So the panel is one bar: the release mark leading (its identity, and the
   allowance on tap), the words, and Go as a ring at the end, which Enter in
   the field also presses. The label is still a real label for the field,
   read by a screen reader and hidden from the eye, because the mark beside
   it already says what the box is. The red is var(--root), the panel's own
   signifier since 6 December, carried by the whole bar now. */
function qrPanelHtml(profile,limit,n,draft){
 limit=qrPanelLimit(limit);
 var g=qrGoReady(profile,qrFoundFromText(draft).length,draft), off=g.ok?'':' disabled',
  shown=!g.ok&&g.why&&!g.quiet, said=shown?' aria-describedby="qr-unavailable"':'';
 return '<section class="qr-panel" aria-label="Quick Release">'
  /* the flat red block: the title above the field, the darker field below it
     (FLAT RED, A TITLE, A DARKER FIELD, head.html, 13 December round 2) */
  +'<div class="qr-block">'
  /* A PRINTED TITLE, 14 December: Quick Release has its own card now
     (#strelqr, ui/storyui.js), and a card needs a name a person reads the
     way Release's own lockup is read. The label is the title, so the one
     element names both the card and the field and nothing says it twice. */
  +'<label class="qr-lb" for="qr-text">Run a quick session</label>'
  +'<div class="qr-bar">'+qrPanelGiftHtml(profile,limit)
  +'<input type="text" id="qr-text" autocomplete="off" enterkeyhint="go" placeholder="What you want to release."'
  +(QUICK_RELEASE_ENABLED?'':' disabled')+said+' value="'+esc(typeof draft==='string'?draft:'')+'">'
  +'<button class="qr-go" id="qr-go" type="button" aria-label="Quick Release" title="Quick Release"'+off+said+'>'
  +'<svg viewBox="0 0 24 24" aria-hidden="true">'+QR_GO_GL+'</svg></button></div>'
  +'</div>'
  +(shown?'<p id="qr-unavailable" class="qr-note">'+esc(g.why)+'</p>':'')
  +'</section>';
}
/* readIds is accepted but no longer called for the Go press: ids now come
   from this box's own text (qrFoundFromText), the same fix as above, so a
   stale or unrelated list can never again decide whether typed words run.
   Kept in the signature only so an older call site does not throw. */
function qrPanelBind(host,readProfile,readIds){
 var go=host.querySelector('#qr-go'),box=host.querySelector('#qr-text'),
  unavail=host.querySelector('#qr-unavailable');
 /* THE LIVE FIX ITSELF, 6 December. Nothing in this panel ever told the
    button what had just been typed; this is the one line that does,
    on every keystroke, through the exact same qrGoReady the first paint
    used, so the two can never disagree. A quiet refusal (a worked example,
    13 December) disables Go and prints nothing, the same as the first
    paint. */
 if(go&&box)box.oninput=function(){
  var g=qrGoReady(readProfile(),qrFoundFromText(box.value).length,box.value);
  go.disabled=!g.ok;
  if(g.ok||!g.why||g.quiet){
   if(unavail){unavail.remove();unavail=null;}
   box.removeAttribute('aria-describedby'); go.removeAttribute('aria-describedby');
  } else {
   if(!unavail){
    unavail=document.createElement('p'); unavail.id='qr-unavailable'; unavail.className='qr-note';
    host.querySelector('.qr-panel').appendChild(unavail);}
   unavail.textContent=g.why;
   box.setAttribute('aria-describedby','qr-unavailable'); go.setAttribute('aria-describedby','qr-unavailable');
  }};
 if(!go||!box)return;
 function press(){
  if(go.disabled)return;
  qrReady(box.value,qrFoundFromText(box.value).map(function(n){return n.i;}),undefined,QPG.total);}
 go.onclick=press;
 /* a search field's own press: Enter in the box is Go, through the same
    disabled check, so a refused box does nothing on Enter either */
 box.onkeydown=function(ev){
  if(ev.key==='Enter'&&!ev.isComposing){ev.preventDefault();press();}};
}
/* ============================================================
   THE QUICK PAGE, 20 December. His words: "Quick is going to the imprints
   page. If I click on the word quick, it takes me not to the quick release
   page", and "the quick release is rapid release." TAB.QUICK, host #quickpg.
   One line to write in, the two sounds, the session length and Generate, in one
   housing: design F, approved 24 December ("Go with F. A little bit more
   breathing room"). It adds no engine: Generate is the press the Imprints box
   makes (qrFoundFromText, qrGoReady, qrReady), and Begin on the pop-up that
   opens is the same qrGo. Audiobook and Binaural are the voice and the tone
   preferences the ordinary Release row writes (relAudioSet); Patterns is
   QPG.total, the most lines the session says, one of REL_DOSES; the run's dose is its share of the plan's lanes (relDoseFor).
   24 December, his words: "2 minutes is the way to go". The pills read in minutes, each one that many lines at
   the spacing the next run will open at (qpgPace, relSpace), never a typed table; it is a ceiling, so the
   names say "Up to".
   ============================================================ */
var QPG={text:'',total:100,marks:null,marksText:''};
var QPG_BOLT='<svg class="gl" width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.3 2.2L10.9 4.8L5.2 12.4L4.7 12.8L5.3 14.5L11 14.4L10.5 14.2L10.3 13.6L9.3 20.9L9.6 22.3L11.1 21.6L17.1 13.4L19.2 10.7L18.6 9.2L12.9 9.7L12.4 9.8L12.3 9.9L12.1 10.2L12.3 10.5L12.4 10.6L17.9 11.2L17.4 10L17 10.7L14.9 13.6L9.8 20.6L10.8 20.5L11.2 21.2L12.4 13.9L12.2 12.6L11 12.3L6.1 12.3L6.2 12.3L6.7 13.6L6.7 13.5L12.6 5.7L14.4 2.8L14.4 2.5L14.2 2.1L13.7 2Z" fill="#624E01"></path><path d="M11.7 13.3L12.3 13.2L12.6 12.9L13 12.3L13.4 11.2L13.4 10.6L13.3 10.4L13.2 10.4L12.6 10.7L12 11.2L11.6 11.8L11.3 12.6L11.5 13.3L11.6 13.4Z" fill="#917401"></path></svg>';
/* the icons of design F: open strokes in a 24 box. Audiobook is a mouth with its sound, Binaural two
   overlapping circles, Minutes a clock */
var QPG_IC={
 voice:'<circle cx="7.5" cy="12" r="2.3"/><path d="M12.6 8.3a5.3 5.3 0 0 1 0 7.4M16 5.5a9.3 9.3 0 0 1 0 13"/>',
 bin:'<circle cx="9" cy="12" r="5.6"/><circle cx="15" cy="12" r="5.6"/>',
 music:'<circle cx="7" cy="17" r="2.6"/><circle cx="17" cy="15" r="2.6"/><path d="M9.6 17V6l10-2v11"/>',
 min:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/>'};
function qpgIc(k){
 return '<svg class="oi" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+QPG_IC[k]+'</svg>';}
/* A SIZE READS IN MINUTES, 24 December, his words: "I think 2 minutes is the way to go. And when I click on
   the start, it'll show me like 2 minutes and then the number of patterns." The run's own clock, a line every
   relSpace() seconds: minutes of a session of this many lines at the speed set now, to one decimal. The pace is the one relPick
   opens the next run at (ui/release.js, the same expression; tests/quickf.js F4 holds the two together) */
function qpgPace(){return Math.max(0.5,Math.min(2,Math.round(220/(RUN.speed||2.2))/100));}
function qpgMin(lines){return Math.round(lines*relSpace(qpgPace())/6)/10;}
function qpgUpTo(lines){var m=qpgMin(lines);return 'Up to '+m+(m===1?' minute':' minutes');}
/* the two sound buttons say what they are and whether this device can play them */
function qpgModeTip(which){
 if(which==='music')return 'Music. '+(relMusicOn()?'On. ':'Off. ')+'A quiet music bed under the session.'+(stToneCan()?'':' This device cannot play it.');
 var on=which==='voice'?relVoiceWanted():relToneOn(), can=which==='voice'?stVoiceCan():stToneCan();
 var name=which==='voice'?'Audiobook':'Binaural';
 var what=which==='voice'?'Every line is read aloud in a voice.':'A tone under the session that follows the patterns your words reach.';
 return name+'. '+(on?'On. ':'Off. ')+what+(can?'':' This device cannot play it.');}
function qpgSync(){
 var h=document.getElementById('quickpg'); if(!h)return;
 [['qpg-audio','voice'],['qpg-bin','tone']].forEach(function(m){
  var b=document.getElementById(m[0]); if(!b)return;
  var on=m[1]==='voice'?relVoiceWanted():relToneOn(), can=m[1]==='voice'?stVoiceCan():stToneCan();
  b.setAttribute('aria-pressed',String(!!on)); b.classList.toggle('dim',!can);
  b.title=qpgModeTip(m[1]);});
 var mu=document.getElementById('qpg-music');
 if(mu){mu.setAttribute('aria-pressed',String(relMusicOn())); mu.classList.toggle('dim',!stToneCan()); mu.title=qpgModeTip('music');}
 var g=document.getElementById('qpg-stops');
 if(g){
  if(REL_DOSES.indexOf(QPG.total)<0)QPG.total=REL_DOSES[REL_DOSES.length-1];
  /* the stops are REL_DOSES, drawn again only when the list changes, so focus stays on a pill */
  if(g.getAttribute('data-list')!==REL_DOSES.join()){
   g.setAttribute('data-list',REL_DOSES.join());
   g.innerHTML=REL_DOSES.map(function(d){return '<button type="button" role="radio" data-total="'+d+'"></button>';}).join('');}
  [].forEach.call(g.children,function(b){
   var d=+b.getAttribute('data-total'), on=d===QPG.total;
   b.setAttribute('aria-checked',String(on)); b.tabIndex=on?0:-1;
   b.textContent=String(qpgMin(d)); b.setAttribute('aria-label',qpgUpTo(d)); b.title=qpgUpTo(d);});
  g.setAttribute('aria-label',qpgUpTo(QPG.total)); g.title=qpgUpTo(QPG.total);}
 qpgGrow();}
function qpgDose(i){
 i=Math.max(0,Math.min(REL_DOSES.length-1,i)); QPG.total=REL_DOSES[i]; qpgSync();}
/* one line, growing to three as the person types, then scrolling inside */
function qpgGrow(){
 var t=document.getElementById('qpg-text'); if(!t)return;
 t.style.height='';
 if(!t.scrollHeight)return;
 var cs=getComputedStyle(t), lh=parseFloat(cs.lineHeight)||30, pad=(parseFloat(cs.paddingTop)||0)+(parseFloat(cs.paddingBottom)||0), max=lh*3+pad;
 t.style.height=Math.min(max,Math.max(lh+pad,t.scrollHeight))+'px';
 t.style.overflowY=t.scrollHeight>max+1?'auto':'hidden';}
if(typeof atuResize==='function')atuResize(qpgGrow);
/* the addresses a press releases: the ones the words reach, and where the
   words name none (a feeling in the body, with no pattern word in it), the
   heaviest addresses on this record by their own charge, the order every
   door sorts by (relRerunPick). Never an empty plan from a sentence. */
function qpgIds(text){
 /* a preset button's words as it put them (presetExact, ui/presets.js) */
 var kept=typeof presetExact==='function'?presetExact(text):[];
 if(kept.length)return [kept[0].i];
 var f=qrFoundFromText(text).map(function(n){return n.i;});
 /* words that name an address are the person asking for it, today or not */
 if(f.length)return f;
 /* a preset's line that names none has its own address (ui/presets.js) */
 var own=typeof presetAt==='function'?presetAt(text):[];
 if(own.length)return [own[0].i];
 /* words about a subject that name no address release the subject's own, and
    never the heaviest on the record: "I feel ugly" went to whatever was
    heaviest, which could be a loneliness address (2 January, P0) */
 var about=typeof qrSubjectAt==='function'?qrSubjectAt(text).filter(function(i){return BY[i]&&BY[i].cf;}):[];
 if(about.length)return about;
 /* words that name none: the heaviest addresses this record carries that have
    not been released today (relDayFresh), so asking twice in a day never serves
    the same three twice. When everything heavy is done for today, none. */
 return relDayFresh(Object.keys(BY).map(function(k){return BY[k];}).filter(function(n){return n&&n.cf&&n.sq>0;})
  .sort(function(a,b){return b.sq-a.sq;})).slice(0,3).map(function(n){return n.i;});}
function qpgGenerate(){
 var box=document.getElementById('qpg-text'); if(!box)return;
 QPG.text=box.value;
 /* banked marks ride with the words they were made from, and only while the box still holds exactly those words */
 /* a line break is read by qrSaidWords in qpgRun, which ends the sentence there */
 qpgRun(box.value,(QPG.marks&&box.value===QPG.marksText)?QPG.marks:null,box);}
/* THE PRESS, for any words: the box's own Generate, and the Journal's (j3Generate), which hands the bold words
   and the marks it read. box is the page's text box when there is one. */
/* pick, when CQ has already named the patterns (ui/hub.js): those addresses and
   not another reading of the words */
/* the subject of a release the person never put into words, or empty. Named by SeaQ, so no screen quotes it as theirs */
var QR_UNSAID='';
function qpgRun(raw,mkUse,box,total,pick,unsaid){
 var tot=total||QPG.total;
 var t=qrSaidWords(raw,1200); QR_UNSAID=unsaid?t:'';
 if(!t){status(qrStartSay('input'),'fail'); if(box)box.focus(); return;}
 if(typeof srcSafe==='function'&&(srcSafe(t)||srcSafe(t.normalize('NFKC')))){
  status(qrStartSay('safety-route'),'fail'); return;}
 if(typeof presetBare==='function'&&presetBare(t)){status('Type what it is after those words, then press Start.','fail'); if(box)box.focus(); return;}
 /* words that name an addiction open the grip release and no other, 31 December (engine/grip.js) */
 var grip=!pick&&(gripIn(t)||gripHint(t));
 if(grip){var told=qrStoryOf(t); if(typeof sfx==='function')sfx('tap'); gripOpen(grip.thing,tot,told?{story_t:told.t}:undefined); if(RUN.open&&typeof presetRan==='function')presetRan(RUN.id,t); return;}
 var ids=pick||qpgIds(t);
 if(!ids.length){status(Object.keys(relDayRead()).length?'Everything this record carries has been released today. Name a pattern to release it again.':'These words name no feeling yet, and this record holds nothing else to release. Add how it feels, such as afraid, ashamed or angry, then press Start.','fail'); return;}
 if(typeof sfx==='function')sfx('tap');
 if(typeof showOnly==='function'&&showOnly()){
  /* A WORKED EXAMPLE SHOWS THE POP-UP AND RUNS NOTHING (the 16 October
     ruling): the ready screen is drawn for it, and Begin asks qrGoReady
     again, which refuses in words. */
  if(QR_JOURNEY)qrJourneyClose();
  relPick(ids,{quickLimit:qrPanelLimit(tot)});
  if(!RUN.open)return;
  if(RUN.qrDoseHeld==null)RUN.qrDoseHeld=RUN.dose; RUN.dose=relDoseFor(RUN.plan.length,tot);
  var qmk=qrMarksClean(mkUse); RUN.qrReady=Object.freeze({text:t,ids:ids.slice(),limit:undefined,going:false,total:tot,marks:qmk}); RUN.qrMarks=qmk.length?Object.freeze({text:t,marks:qmk}):null;
  relRender();
 } else if(!qrReady(raw,ids,undefined,tot,mkUse))return;
 /* Voice on opens the microphone with the pop-up, so Begin can be said (relListenOpen) */
 if(RUN.open&&typeof relListenOpen==='function')relListenOpen();
 /* the press is over: focus goes to Begin, so no hint from this button stays up over the pop-up */
 var go=document.getElementById('relqrgo'); if(go)go.focus();}
/* THE WAY OUT ON A PHONE, 24 December. The page has a Close, which goes back
   to the page before it. The rules are here because the page is this file's. */
var QPG_FROM=null;
function qpgCss(){
 if(document.getElementById('qpg-out-css'))return;
 var s=document.createElement('style'); s.id='qpg-out-css';
 s.textContent='#quickpg .qpg-x{display:none}'
  +'@media(max-width:720px){'
  +'#quickpg .qpg-x{grid-area:1/1;justify-self:end;align-self:center;width:44px;height:44px;margin:0;padding:0;display:grid;place-items:center;box-sizing:border-box;'
  +'border:1px solid #C3D0D8;border-radius:50%;background:#fff;color:#1B1714;cursor:pointer}'
  +'#quickpg .qpg-x svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}'
  +'#quickpg .qpg-x:focus-visible{outline:2px solid var(--accent);outline-offset:2px}}';
 document.head.appendChild(s);}
function qpgClose(){
 var k=QPG_FROM; QPG_FROM=null;
 setTab(typeof k==='number'&&k!==TAB.QUICK?k:TABHOME);
 /* on a phone the focus goes to the thumb tab of the page it went back to */
 var t=matchMedia('(max-width:720px)').matches&&document.querySelector('#secbar .secb[aria-current]'); if(t)t.focus();}
/* THE WORDS IN THE BOX OUTLIVE THE PAGE, 25 December: a reload or Back before
   Begin emptied it. Kept in this browser only, under the record on screen,
   until a session on them has run to its end or the box is emptied. A worked
   example keeps nothing. */
/* AND A FULL STORE IS SAID, ONCE. The write sat in an empty catch, so words typed into the box were gone after a
   reload and nothing had said they would be. Said on the first refused write and again only after one has landed. */
var QPG_DRAFT='source.quickdraft.', QPG_UNKEPT=false;
function qpgDraft(v){
 if(typeof STORE_BOUND==='undefined'||!STORE_BOUND||!CURP||!CURP.id||showOnly(CURP))return '';
 var k=QPG_DRAFT+CURP.id;
 try{
  if(v===undefined)return String(STORE.get(k)||'').slice(0,1200);
  if(v)STORE.set(k,String(v).slice(0,1200)); else if(typeof STORE.remove==='function')STORE.remove(k); else STORE.set(k,'');
  QPG_UNKEPT=false;
 }catch(e){
  if(v&&!QPG_UNKEPT){QPG_UNKEPT=true;
   status('This browser would not save. Your words are in the box and not kept, so copy them before you reload.','fail');}}
 return '';}
function qpgRender(){
 var h=document.getElementById('quickpg'); if(!h)return;
 qpgCss();
 if(!QPG.text){QPG.text=qpgDraft(); var b0=document.getElementById('qpg-text'); if(b0&&!b0.value)b0.value=QPG.text;}
 if(!h.firstChild){
  h.innerHTML='<div class="qpg-col">'
   /* the phone's way out (qpgCss): first in the keyboard order, on the title's row, hidden on the computer */
   +'<button type="button" class="qpg-x" id="qpg-x" aria-label="Close" title="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'
   +'<h1 class="qpg-t"><i class="qpg-mark">'+QPG_BOLT+'</i><span>Quick release</span></h1>'
   /* the order in the page is the keyboard order: the line, the two sounds, the stops, the bolt. The
      stylesheet puts the sounds left of the line and the stops beside the title */
   +'<div class="qpg-field"><div class="qpg-in">'
   +'<textarea class="qpg-box" id="qpg-text" rows="1" maxlength="1200" placeholder="Describe what is troubling you." aria-label="What is troubling you"></textarea>'
   +'<button type="button" class="qpg-bw" id="qpg-audio" aria-pressed="true" aria-label="Audiobook">'+qpgIc('voice')+'</button>'
   +'<button type="button" class="qpg-bw" id="qpg-bin" aria-pressed="true" aria-label="Binaural">'+qpgIc('bin')+'</button>'
   +'<button type="button" class="qpg-bw" id="qpg-music" aria-pressed="false" aria-label="Music">'+qpgIc('music')+'</button></div></div>'
   +'<div class="qpg-pat"><span class="qpg-lab">'+qpgIc('min')+'<span>Minutes</span></span>'
   +'<div class="qpg-stops" id="qpg-stops" role="radiogroup"></div></div>'
   +'<button type="button" class="qpg-go" id="qpg-go" aria-label="Generate session" title="Generate session">'+QPG_BOLT+'</button></div>';
  var box=h.querySelector('#qpg-text'); box.value=QPG.text||'';
  box.oninput=function(){QPG.text=this.value; qpgDraft(QPG.text); qpgGrow();};
  /* Enter generates, as it did on the Imprints bar: it opens the ready pop-up, where nothing starts and
     nothing is charged until Begin. Shift and Enter is a new line. */
  box.onkeydown=function(ev){if(ev.key==='Enter'&&!ev.shiftKey&&!ev.isComposing){ev.preventDefault();qpgGenerate();}};
  h.querySelector('#qpg-x').onclick=qpgClose;
  h.querySelector('#qpg-go').onclick=qpgGenerate;
  h.querySelector('#qpg-audio').onclick=function(){
   if(!stVoiceCan()){status('This device cannot play the audiobook voice.','fail');return;}
   relAudioSet('voice',!relVoiceWanted()); qpgSync();};
  h.querySelector('#qpg-bin').onclick=function(){
   if(!stToneCan()){status('This device cannot play the binaural tone.','fail');return;}
   relAudioSet('tone',!relToneOn()); qpgSync();};
  h.querySelector('#qpg-music').onclick=function(){
   if(!stToneCan()){status('This device cannot play the music.','fail');return;}
   relAudioSet('music',!relMusicOn()); qpgSync();};
  var g=h.querySelector('#qpg-stops');
  g.onclick=function(ev){var b=ev.target.closest('[data-total]'); if(b)qpgDose(REL_DOSES.indexOf(+b.getAttribute('data-total')));};
  g.onkeydown=function(ev){
   var k=ev.key, d=(k==='ArrowRight'||k==='ArrowDown')?1:(k==='ArrowLeft'||k==='ArrowUp')?-1:0;
   if(!d&&k!=='Home'&&k!=='End')return;
   ev.preventDefault();
   var n=REL_DOSES.length, i=Math.max(0,REL_DOSES.indexOf(QPG.total));
   qpgDose(k==='Home'?0:k==='End'?n-1:(i+d+n)%n);
   var on=g.querySelector('[aria-checked="true"]'); if(on)on.focus();};}
 /* BINAURAL STARTS ON, as drawn: the first time a record reaches this page, and only if
    nobody has ever set its tone (uiSet marks ui.tonePicked on every write of it), the tone
    reads on. It is held in memory and goes to disk with the next save of anything; opening
    a page writes nothing, so it prints no "Saved." over whatever is open and it can never
    overwrite a setting the person made. ui.qpgbin notes it was offered, so a later choice,
    on or off, is never touched. */
 stToneDefault();
 qpgSync();
 if(typeof presetsMount==='function')presetsMount(h);}
/* THE RELEASE POP-UP, the ready screen of a Quick Release run, drawn from the
   approved comp. relRender calls it where it used to draw the full screen
   ready page; the ids (relx, relqrgo) are the ones release.js already binds,
   so Close and Begin are the same two calls as before. Every figure on it is
   read off the run: the first name, the typed words, the planned session's
   length with its rest, the steps. */
/* the card's zoom: the comp's own rule (the smaller of width over 1440 and height over 900, at most
   1.2), held so the card, from its top at 130 to its foot, is inside the window with a few pixels to
   spare. Under 1000 wide the stylesheet makes it a column and the zoom is not used. */
function qrPopZoom(){
 var W=window.innerWidth||1440, H=window.innerHeight||900;
 return Math.max(.3,Math.min(1.2,W/1440,H/900,(W-32)/798,(H-48)/764));}
function qrPopFit(){
 var c=document.querySelector('#rel .qpop-card'); if(c)c.style.zoom=qrPopZoom().toFixed(4);}
atuResize(qrPopFit);
/* THE WALK THROUGH BETWEEN BEGIN AND THE FIRST LINE, 25 December. His words on the live Quick release: "this goes
   from quick release immediately to releasing without the setup. And the setup is get comfortable. Let me walk you
   through your, onboarding. And then when you're ready, begin." The regular release says four lines before its first
   statement (relOpenAll, ui/release.js) and Quick went from Begin straight to "I am releasing", paused or running.
   The same four lines are said here, on the pop-up itself and BEFORE qrGo, so nothing is reserved, spent or written
   while they are said and the cross leaves with nothing to undo. go is what Begin used to do at once. Skip does it
   now. qrGo picks the run again (relPick), so the story CQ kept and the run CQ is waiting on are carried across.
   QR_WALK_OFF is the gates' seam (tests/net.js); tests/releasebegin.js turns it back off. */
var QR_WALK_T=null;
function qrWalking(rq){return !!(RUN.open&&RUN.qrReady===rq&&RUN.qrWalk&&RUN.qrWalk.rq===rq);}
function qrWalk(rq,go){
 if(window.QR_WALK_OFF){go();return;}
 var w={rq:rq,i:-1,go:null};
 w.go=function(){
  if(!qrWalking(rq))return;
  clearTimeout(QR_WALK_T); speakStop(); RUN.qrWalk=null;
  var was=RUN.id, t=RUN.storyT;
  go();
  if(t)RUN.storyT=t;
  if(typeof HUB!=='undefined'&&HUB.run&&HUB.run.id===was)HUB.run.id=RUN.id;};
 RUN.qrWalk=w;
 function next(){
  if(!qrWalking(rq)||RUN.qrWalk!==w)return;
  clearTimeout(QR_WALK_T);
  if(++w.i>=relOpenAll().length){w.go();return;}
  var st=relOpenStep(w.i), at=w.i, ms=relStepSec(st)*1000;
  function later(n){if(RUN.qrWalk!==w||w.i!==at)return; clearTimeout(QR_WALK_T); QR_WALK_T=setTimeout(next,n);}
  if(typeof relLvLine==='function')relLvLine(st);
  relRender();
  /* a voice that cannot say a line leaves it on screen for its reading time; one that never ends is not waited on */
  if(relVoiceOn()&&relSay(st,function(){later(REL_GAP_S*1000);},function(){later(ms);}))later(ms+9000);
  else later(ms);}
 next();}
function qrPopHtml(rq){
 /* the one greeting's name (ui/release.js): a label this product gave the record is nobody's */
 var nm=relHelloName().split(/[,\s]/)[0];
 var k=relStepNow(), n=REL_STEPS.length, sp=30, pad=15, w=pad*2+sp*(n-1), d='';
 d+='<line x1="'+pad+'" y1="14" x2="'+(w-pad)+'" y2="14" stroke="#6F675F" stroke-opacity=".18"/>';
 REL_STEPS.forEach(function(s,i){var x=pad+sp*i;
  d+=i===k?'<circle cx="'+x+'" cy="14" r="5.6" fill="#2F6E92"><title>'+esc(s)+'</title></circle>'
   :'<circle cx="'+x+'" cy="14" r="3.4" fill="var(--tw-raise,#FFFFFF)" stroke="#6F675F" stroke-opacity=".5"><title>'+esc(s)+'</title></circle>';});
 var rows=[['seat','Find a place calm and quiet.'],
  ['body','Keep your awareness inside your body to feel what your body\u2019s telling you.'],
  ['say','Say each line lightly or think it through, but follow along.']];
 if(relRestOn())rows.push(['rest','Then rest for '+Math.round(REL_SETTLE_S/60)+' minutes as the tension continues to release on its own.']);
 var tk='', i, a, c, s, big, tm=relMMSS(relNomSec(null));
 /* the lines this run will say, off the run itself: every planned lane, its dose of passes (relNomSec's own count) */
 var nl=(RUN.plan||[]).length*Math.max(1,RUN.dose|0);
 for(i=0;i<60;i++){a=i*Math.PI/30; c=Math.cos(a); s=Math.sin(a); big=i%5===0;
  tk+='<line x1="'+(60+52*s).toFixed(2)+'" y1="'+(60-52*c).toFixed(2)+'" x2="'+(60+(big?59:55.5)*s).toFixed(2)+'" y2="'+(60-(big?59:55.5)*c).toFixed(2)
   +'" stroke="#1B1714" stroke-opacity="'+(big?.38:.18)+'"/>';}
 return '<div class="qpop-card" role="dialog" aria-label="Release" data-ph="ready" style="zoom:'+qrPopZoom().toFixed(4)+'">'
  +'<div class="qpop-h">Release</div>'
  +'<div class="qpop-dots" role="img" aria-label="Step '+(k+1)+' of '+n+', '+esc(REL_STEPS[k])+'"><svg width="'+w+'" height="28" viewBox="0 0 '+w+' 28" stroke-width="1">'+d+'</svg></div>'
  +'<button type="button" class="qpop-rb qpop-bk" id="relqbook" title="Bookmark. It marks a line while the session runs." aria-label="Bookmark"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5h10v17l-5-4-5 4z"/></svg></button>'
  +'<button type="button" class="qpop-rb qpop-x" id="relx" title="Close. Nothing is started or charged." aria-label="Close"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.7 8.7l6.6 6.6M15.3 8.7l-6.6 6.6"/></svg></button>'
  +'<div class="qpop-hello">Hello'+(nm?', '+esc(nm):'')+'.</div>'
  +'<div class="qpop-subj" title="'+esc(rq.text)+'"><span class="qpop-lead">Releasing</span> <span class="qpop-q">'+esc(QR_UNSAID&&rq.text===QR_UNSAID?rq.text:'\u201C'+rq.text+'\u201D')+'</span></div>'
  +(qrWalking(rq)?'<style>.qpop-card .qpop-walk{position:absolute;left:64px;right:64px;top:270px;height:300px;margin:0;display:flex;align-items:center;justify-content:center;text-align:center;font-size:26px;line-height:38px}'
    /* the three guided lines on one screen, 2 January (relThreeHtml's twin):
       one size, evenly spaced, the one being said dark and the others quiet */
    +'.qpop-card .qpop-walk.qpop-three{flex-direction:column;gap:24px;font-size:21px;line-height:30px;text-wrap:balance}.qpop-three>span{color:#756C64}.qpop-three>span.on{color:#1B1714}'
    +'@media(max-width:999px){.qpop-card .qpop-walk{position:static;height:auto;min-height:220px}.qpop-card .qpop-walk.qpop-three{gap:16px;font-size:17px;line-height:25px}}</style>'
    +'<p class="qpop-walk'+(RUN.qrWalk.i<relGuidedN()?' qpop-three':'')+'" id="relqrsetup" aria-live="'+(relVoiceOn()?'off':'polite')+'">'
    +(RUN.qrWalk.i<relGuidedN()?relGuided().map(function(t,i){return '<span'+(i===RUN.qrWalk.i?' class="on" aria-current="step"':'')+'>'+esc(t)+'</span>';}).join(''):esc(relOpenStep(RUN.qrWalk.i).text))+'</p>'
    +'<button type="button" class="qpop-go" id="relqrwalk">Skip</button>'
   :qrMarkBar(rq.marks)
  +'<ol class="qpop-rows">'+rows.map(function(r){
    return '<li><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="#1B1714" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">'+REL_READY_IC[r[0]]+'</svg><span>'+esc(r[1])+'</span></li>';}).join('')+'</ol>'
  +'<div class="qpop-ring"><svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true" stroke-width="1"><circle cx="60" cy="60" r="48" fill="none" stroke="rgba(27,23,20,.10)" stroke-width="3"/>'+tk+'</svg><b'+(tm.length>5?' class="long"':'')+'>'+tm+'</b><span class="qpop-n">'+nl+(nl===1?' pattern':' patterns')+'</span></div>'
  /* A WORKED EXAMPLE HAS NO BEGIN, 25 December. It drew one, and pressing it did nothing a person could see: the
     refusal went behind a red "!" beside the button and he wrote "I hit begin, nothing happens". The card says why
     in its own words and hands him the way out (relExampleHtml, ui/release.js). */
  +(showOnly()?relExampleHtml('qpop-go'):'<button type="button" class="qpop-go" id="relqrgo"'+(rq.going?' disabled':'')+'>'+(rq.going?'Starting':'Begin')+'</button>'))+'</div>';}
