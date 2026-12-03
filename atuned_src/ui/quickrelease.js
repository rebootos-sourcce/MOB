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
  if(!normalized||/[<>{}\[\]!?;.:]/.test(normalized)||/https?\/|www\.|(?:^|\s)(?:i am|i know|i['’]m letting go)(?:\s|$)/i.test(normalized))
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
   heads[key]=Object.freeze({text:text,truth:truth,src:'Quick Release',ai:true});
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
   var out={kind:pass?'pass':'head',text:row.text,truth:row.truth,at:at,ai:true,aitip:null};
   if(!pass)out.src='Quick Release';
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
   ready=prepared.snapshot.version===2?Object.freeze({ok:true,snapshot:prepared.snapshot,lines:candidate.review.lines,requiresSemanticReview:true}):
    Object.freeze({ok:true,snapshot:prepared.snapshot,tails:candidate.tails,requiresSemanticReview:true});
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
 if([25,50,100].indexOf(run.dose)<0)return qrFail('native-dose');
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
  if(!normalized||/[<>{}\[\]!?;.:]/.test(normalized)||/https?\/|www\.|(?:^|\s)(?:i am|i know|i['’]m letting go)(?:\s|$)/i.test(normalized))return qrFail('tail');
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
   exists now (relReviewedOpen, ui/release.js, a journey's mount), so the
   missing parts are upstream of it and none of them is local yet:
   - the transport. Nothing in this build writes a keyed tail from what a
     person types. The card generator (engine/data/cards.js, THE GENERATOR)
     writes every native line, but from the address alone: it never reads
     the input, so feeding it here would be a personalised release that
     ignores the person. Its shape does not fit either: a dose of a hundred
     walks its fifty positions twice, which qrBindPassReview refuses as
     duplicate, and its reframe lines end on a second sentence whose full
     stop the tail rule refuses. affSources and
     affCompose write seven affirmations opening on "I", which the tail rule
     refuses, and the Let Go packs are a fixed bank of whole sentences.
   - the reviewer. No local semantic reviewer exists, and a function that
     returns true would be an attestation nobody made.
   - the usage authority qrAuthorizedTextJourney requires. That is billing
     and is owned elsewhere.
   Until all three are real the button stays disabled and relQuickBlocked
   keeps any quick plan out of the ordinary walker and writer. */
function qrPanelLimit(v){
 return [25,50,100].indexOf(v)>=0?v:25;
}
function qrPanelAllowance(profile,limit){
 if(!profile||typeof meterBudget!=='function'||typeof relPer!=='function')
  return 'Pattern allowance unavailable.';
 var b=meterBudget(profile),per=relPer(b.allow);
 if(!b.allow||!Number.isSafeInteger(b.left)||b.left<0||
    !Number.isSafeInteger(b.cap)||b.cap<0)return 'Pattern allowance unavailable.';
 var period=per==='gift'?' in your gift':per==='month'?' this month':per==='week'?' this week':' in your current period';
 return b.left+' '+(b.left===1?'pattern':'patterns')+' left'+period+
  ' (local estimate). '+Math.min(b.cap,qrPanelLimit(limit))+' maximum in the first run; the actual plan may be smaller.';
}
function qrPanelHtml(profile,limit){
 limit=qrPanelLimit(limit);
 return '<section class="qr-panel" aria-label="Quick Release">'
  +'<label class="qr-prompt" for="qr-text">What needs to be released?</label>'
  +'<textarea id="qr-text" rows="2" disabled aria-describedby="qr-unavailable"></textarea>'
  +'<div class="qr-controls"><button class="btn" type="button" disabled>Text</button>'
  +'<button class="btn" type="button" disabled>Audio</button>'
  +'<label class="qr-patterns"><span>Patterns</span><select id="qr-limit">'
  +[25,50,100].map(function(n){return '<option value="'+n+'"'+(n===limit?' selected':'')+'>'+n+'</option>';}).join('')
  +'</select></label></div>'
  +'<p id="qr-allowance" class="qr-note" aria-live="polite">'+esc(qrPanelAllowance(profile,limit))+'</p>'
  +'<p id="qr-unavailable" class="qr-note">Not available yet. Regular Release is still available below.</p>'
  +'<button class="st-go" id="qr-go" type="button" disabled aria-describedby="qr-unavailable">Quick Release</button>'
  +'</section>';
}
function qrPanelBind(host,readProfile){
 var limit=host.querySelector('#qr-limit'),note=host.querySelector('#qr-allowance');
 if(!limit||!note)return;
 limit.onchange=function(){
  note.textContent=qrPanelAllowance(readProfile(),qrPanelLimit(+limit.value));
 };
}

