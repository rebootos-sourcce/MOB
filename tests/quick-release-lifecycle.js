/* Request lifecycle source probe. Native planner functions, synthetic profile,
   mock safety and transport. No network, provider or native browser acceptance. */
'use strict';
const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8');
const schema=read('atuned_src/engine/schema.js'),plan=read('atuned_src/engine/plan.js'),
 release=read('atuned_src/ui/release.js'),qr=read('atuned_src/ui/quickrelease.js')+'\nfunction atuResize(){}\n',cards=read('atuned_src/engine/data/cards.js');
const get=(t,n,e)=>{const s=t.indexOf('function '+n+'('),i=t.indexOf(e,s);if(s<0||i<0)throw Error(n);return t.slice(s,i+e.length);};
const native=[schema.match(/const LINES_PER_CH=\d+;/)[0],plan.match(/const RUN_MAX=\d+;/)[0],
 release.match(/var CHAN=\[[^\n]+;/)[0],get(schema,'meterKey','));}'),
 get(schema,'meterNext','return -1;}'),get(schema,'meterPlanWhole','return out;}'),
 get(schema,'meterBudget','allow:a};}')].join('\n');
const scriptNative=[cards.slice(cards.indexOf('const C3_VERB='),cards.indexOf('/* ---- the escalation curve')),
 fs.readFileSync('atuned_src/engine/cqflow.js','utf8').match(/var CQ_SIZES=\[[^\n]+;/)[0]+release.match(/var REL_DOSES=[^\n]+;/)[0],get(release,'relPassAt',':at;}'),get(release,'relDoseFor','/k)));}'),get(release,'relDoseOk','===dose;});}'),
 release.match(/var REL_ENTRY=\[[^\n]+;/)[0],release.match(/var REL_KNOW=[^\n]+;/)[0],
 release.match(/var REL_KNOW_PRE=[^\n]+;/)[0],release.match(/var REF_ENTRY=[^\n]+;/)[0],
 release.match(/var REL_THAT=[^\n]+;/)[0],
 get(release,'relKnow','t.slice(1));}'),get(release,'relRefTail',":'';}"),
 get(release,'relStemPre','REL_THAT.length);}'),get(release,'relSplit','return null;}'),
 get(release,'relRelTail',".trim();}"),get(release,'relShort','+t+\'.\':head;}'),get(release,'relListNext','return {idx:idx,pass:pass};}'),get(release,'relReachedCount','idx+(pass>0?1:0));}')].join('\n');
const settlementNative=release.slice(release.indexOf('function relSettlementPrefix('),release.indexOf('/* WHAT END DID'));
const a=new Function(native+'\n'+scriptNative+'\n'+settlementNative+'\n'+qr+'\n'+[
 "var BY={1:{i:1,cf:'fixture',sq:1}}, profile={meter:{unique:[]}}, left=100;",
 "var run={id:'run',open:true,phase:'idle',quickLimit:40,dose:1,rerun:false,pick:[BY[1]]};",
 "function planAllowance(){return {left:left};} function meterGiftAt(){return null;}",
 "function srcSafe(t){return t.includes('safety-fixture');} function relOpp(){return 'fixture opposite';}",
 "run.plan=meterPlanWhole(profile,[1],CHAN.map(c=>c[0]+c[2]),25,[1]);",
 "return {run,profile,journey:qrTextJourney,authorized:qrAuthorizedTextJourney,recordProjection:qrRecordProjection,owner:qrRequestOwner,prepare:qrPrepare,bind:qrBindResponse,setLeft:n=>left=n,head:qrNativeHeads,short:relShort,split:relSplit,at:key=>{let b=key.split(':');return {key,n:BY[+b[0]],ch:CHAN.find(c=>c[0]+c[2]===b[1]),line:+b[2]};}};"
].join('\n'))();
let n=0;
const ok=(m,c)=>{if(!c)throw Error(m);n++;console.log('PASS '+m);};
const ctx={run:a.run,profile:a.profile,scope:'session-revision'},calls=[];
const response=req=>({version:1,requestId:req.requestId,lines:req.keys.map((key,i)=>({key,tail:'holding concern '+i}))});
const fakeAbort=()=>({signal:{aborted:false},abort(){this.signal.aborted=true;}});
const transport=(req,signal)=>new Promise((resolve,reject)=>calls.push({req,signal,resolve,reject}));
const owner=a.owner(()=>ctx,transport,fakeAbort);
(async()=>{
 let p=owner.start('a','I feel worried');
 ok('pending after start',owner.pending());
 ok('only request payload crosses transport',Object.keys(calls[0].req).sort().join(',')==='keys,requestId,text,version');
 let q=owner.start('b','I feel worried');
 ok('superseded signal aborted',calls[0].signal.aborted);
 calls[0].resolve(response(calls[0].req));ok('late superseded response cancelled',(await p).code==='cancelled');
 ok('superseded completion cannot clear newer request',owner.pending());
 calls[1].resolve(response(calls[1].req));let out=await q;
 ok('latest response accepted as candidate only',out.ok&&out.requiresSemanticReview===true&&out.snapshot.requestId==='b');
 ok('settled request no longer pending',!owner.pending());
 p=owner.start('c','I feel worried');owner.cancel();ok('explicit cancel aborts',calls[2].signal.aborted&&!owner.pending());
 calls[2].resolve(response(calls[2].req));ok('ignoring abort cannot deliver response',(await p).code==='cancelled');
 p=owner.start('d','I feel worried');ctx.scope='new-session';calls[3].resolve(response(calls[3].req));
 ok('scope changed during transport',(await p).code==='stale');ctx.scope='session-revision';
 p=owner.start('e','I feel worried');a.setLeft(0);calls[4].resolve(response(calls[4].req));
 ok('balance changed during transport',(await p).code==='stale');a.setLeft(100);
 p=owner.start('f','I feel worried');calls[5].reject(Error('fixture secret'));
 out=await p;ok('transport error is generic',out.code==='generation-failed'&&!JSON.stringify(out).includes('fixture secret'));
 ok('error clears pending',!owner.pending());
 const before=calls.length;
 for(const dose of [20,40,60,80,100]){
  a.run.dose=dose;
  ok('v1 multi-pass dose '+dose+' never crosses transport',(await owner.start('dose','synthetic concern')).code==='native-dose'&&calls.length===before);
 }
 a.run.dose=1;
 ok('invalid input never leaves host',(await owner.start('g','')).code==='input'&&calls.length===before);
 ok('normalized safety stop before transport',(await owner.start('h','ｓａｆｅｔｙ-fixture')).code==='safety-route'&&calls.length===before);
 ok('missing transport fails closed',(await a.owner(()=>ctx,null,fakeAbort).start('i','text')).code==='transport-unavailable');
 ok('missing cancellation controller fails closed',(await a.owner(()=>ctx,transport,()=>null).start('i','text')).code==='cancellation-unavailable'&&calls.length===before);
 const prep=a.prepare(a.run,a.profile,ctx.scope,'j','I feel worried');
 for(const v of ['＜b＞text＜/b＞','Ｉ ａｍ an invented statement','ｈｔｔｐｓ／site','a\u00adb','a\u061cb','a\ud800b','I’m letting go of x']){
  let res=response(prep.request);res.lines[0].tail=v;
  ok('reject compatibility/control/stem tail',a.bind(prep.snapshot,a.run,a.profile,ctx.scope,res).code==='tail');
 }
 let res=response(prep.request);res.lines[0].tail='ｓａｆｅｔｙ-fixture';
 ok('normalized output safety check',a.bind(prep.snapshot,a.run,a.profile,ctx.scope,res).code==='safety-route');
 ok('no metering or records changed',a.profile.meter.unique.length===0);

 /* Settled response ownership: no native launch, semantic acceptance or quota spend. */
 const immediate=async req=>response(req);
 let live=ctx, onRead=null;
 const fence=a.owner(()=>{if(onRead)onRead();return live;},immediate,fakeAbort,async()=>true);
 const fresh=()=>fence.start('same-request-id','synthetic concern');
 let c=await fresh();
 ok('ready candidate and nested payload are immutable',Object.isFrozen(c)&&Object.isFrozen(c.snapshot)&&Object.isFrozen(c.snapshot.keys)&&Object.isFrozen(c.tails));
 ok('settled candidate is current but still requires semantic review',fence.isCurrent(c)&&c.requiresSemanticReview===true);
 ok('copied candidate cannot claim',!fence.claim(Object.assign({},c))&&fence.isCurrent(c));
 fence.cancel();ok('cancel after settlement invalidates candidate',!fence.isCurrent(c)&&!fence.claim(c));
 c=await fresh();let newer=await fresh();
 ok('same request id cannot resurrect superseded candidate',!fence.isCurrent(c)&&!fence.claim(c)&&fence.isCurrent(newer));
 ok('unreviewed candidate cannot claim',!fence.claim(newer));
 ok('trusted review returns explicit approval',(await fence.review(newer)).ok);
 ok('claim exact ready candidate once',fence.claim(newer)&&!fence.claim(newer)&&!fence.isCurrent(newer));
 c=await fresh();ctx.scope='new-scope';
 ok('scope drift refuses claim',!fence.claim(c));ctx.scope='session-revision';
 ok('restoring scope does not resurrect invalidated candidate',!fence.claim(c));
 c=await fresh();a.setLeft(0);ok('allowance drift refuses claim',!fence.claim(c));a.setLeft(100);
 ok('restoring allowance does not resurrect candidate',!fence.claim(c));
 c=await fresh();live=Object.assign({},ctx,{profile:{meter:{unique:[]}}});
 ok('profile identity drift refuses claim',!fence.claim(c));live=ctx;
 c=await fresh();a.run.phase='playing';ok('nonidle native run refuses claim',!fence.claim(c));a.run.phase='idle';
 c=await fresh();live=null;ok('missing context refuses claim',!fence.claim(c));live=ctx;
 c=await fresh();onRead=()=>{throw Error('fixture secret');};ok('context read error fails closed',!fence.claim(c));onRead=null;
 c=await fresh();onRead=()=>fence.cancel();ok('reentrant cancel during context read refuses claim',!fence.claim(c));onRead=null;
 c=await fresh();let replacement;onRead=()=>{onRead=null;replacement=fresh();};
 ok('reentrant replacement during context read refuses stale claim',!fence.claim(c));newer=await replacement;
 ok('stale check does not invalidate reentrant newer candidate',fence.isCurrent(newer));
 c=await fresh();let invalid=await fence.start('invalid','');
 ok('failed replacement invalidates prior candidate',!invalid.ok&&!fence.isCurrent(c));
 c=await fresh();ok('foreign owner cannot claim ready candidate',!owner.claim(c)&&fence.isCurrent(c));fence.cancel();
 let stopped, nested, hooks=0, transportCalls=[];
 const reentrant=a.owner(()=>ctx,(req,signal)=>new Promise(resolve=>transportCalls.push({req,resolve})),()=>{
  const id=hooks++;return {signal:{aborted:false},abort(){this.signal.aborted=true;if(id===0)nested=reentrant.start('nested','text');}};
 },async()=>true);
 stopped=reentrant.start('old','text');
 const overtaken=reentrant.start('middle','text');
 ok('reentrant abort replacement does not send overtaken request',transportCalls.length===2&&transportCalls[1].req.requestId==='nested'&&(await overtaken).code==='cancelled');
 transportCalls[0].resolve(response(transportCalls[0].req));ok('old request remains cancelled',(await stopped).code==='cancelled');
 transportCalls[1].resolve(response(transportCalls[1].req));newer=await nested;
 ok('reentrant newest request remains owned',(await reentrant.review(newer)).ok&&reentrant.claim(newer));
 let sent=0;const preaborted=a.owner(()=>ctx,()=>{sent++;},()=>({signal:{aborted:true},abort(){}}));
 ok('already aborted controller never sends transport',(await preaborted.start('x','text')).code==='cancelled'&&sent===0);
 ok('post-response ownership tests leave record untouched',a.profile.meter.unique.length===0);

 /* Semantic attestation wiring only: synthetic reviewer verdicts, not clinical review. */
 const noReviewer=a.owner(()=>ctx,immediate,fakeAbort);
 c=await noReviewer.start('no-review','synthetic concern');
 ok('unconfigured reviewer denies claim',!noReviewer.claim(c)&&(await noReviewer.review(c)).code==='review-unavailable'&&!noReviewer.isCurrent(c));
 let pendingReviews=[];
 const reviewed=a.owner(()=>ctx,immediate,fakeAbort,(payload,signal)=>new Promise((resolve,reject)=>pendingReviews.push({payload,signal,resolve,reject})));
 const startReview=()=>reviewed.start('review-id','synthetic concern');
 c=await startReview();
 let check=reviewed.review(c),r=pendingReviews.at(-1);
 ok('review payload is limited and immutable',Object.keys(r.payload).sort().join(',')==='lines,requestId,text,version'&&Object.isFrozen(r.payload)&&Object.isFrozen(r.payload.lines)&&r.payload.lines.every(Object.isFrozen));
 ok('review text and exact ordered keyed tails match candidate',r.payload.text==='synthetic concern'&&r.payload.lines.every((line,i)=>line.key===c.snapshot.keys[i]&&line.tail===c.tails[line.key]));
 ok('pending review and copied candidate cannot claim',!reviewed.claim(c)&&!reviewed.claim(Object.assign({},c)));
 ok('duplicate review refused',(await reviewed.review(c)).code==='review-state'&&pendingReviews.length===1);
 r.resolve({approved:true});ok('nonboolean verdict fails closed',(await check).code==='review-refused'&&!reviewed.claim(c));
 c=await startReview();check=reviewed.review(c);r=pendingReviews.at(-1);r.resolve(false);
 ok('explicit refusal invalidates ready candidate',!(await check).ok&&!reviewed.isCurrent(c));
 c=await startReview();check=reviewed.review(c);r=pendingReviews.at(-1);r.reject(Error('fixture secret'));
 let result=await check;ok('review exception redacted and candidate invalidated',result.code==='review-failed'&&!JSON.stringify(result).includes('fixture secret')&&!reviewed.claim(c));
 c=await startReview();check=reviewed.review(c);r=pendingReviews.at(-1);reviewed.cancel();r.resolve(true);
 ok('cancel during review aborts and ignores late approval',r.signal.aborted&&!(await check).ok&&!reviewed.claim(c));
 c=await startReview();check=reviewed.review(c);r=pendingReviews.at(-1);newer=await startReview();r.resolve(true);
 ok('superseded review cannot approve replacement',r.signal.aborted&&!(await check).ok&&!reviewed.claim(c)&&!reviewed.claim(newer)&&reviewed.isCurrent(newer));
 check=reviewed.review(newer);r=pendingReviews.at(-1);ctx.scope='changed';r.resolve(true);
 ok('scope drift during review blocks approval',!(await check).ok&&!reviewed.claim(newer));ctx.scope='session-revision';
 c=await startReview();check=reviewed.review(c);r=pendingReviews.at(-1);r.resolve(true);
 ok('explicit true approves exact candidate only',(await check).ok&&!reviewed.claim(Object.assign({},c)));
 ok('approved candidate remains single use',reviewed.claim(c)&&!reviewed.claim(c));
 c=await startReview();check=reviewed.review(c);r=pendingReviews.at(-1);r.resolve(true);await check;
 reviewed.cancel();ok('cancel after approval blocks claim',!reviewed.claim(c));
 c=await startReview();check=reviewed.review(c);r=pendingReviews.at(-1);r.resolve(true);await check;
 a.setLeft(0);ok('post approval allowance drift blocks claim',!reviewed.claim(c));a.setLeft(100);
 ok('review fixtures do not change records',a.profile.meter.unique.length===0);

 /* Native heads and passes use retrieved repository functions, not parallel stems. */
 const nativeOwner=a.owner(()=>ctx,immediate,fakeAbort,async()=>true);
 c=await nativeOwner.start('native','synthetic concern');
 ok('unreviewed native script refused',!nativeOwner.claimNative(c).ok);
 ok('native review fixture approves',(await nativeOwner.review(c)).ok);
 let script=nativeOwner.claimNative(c);
 ok('approved native script claimed once',script.ok&&!nativeOwner.claimNative(c).ok);
 for(const key of c.snapshot.keys){
  let at=a.at(key),h=script.head(at),tail=c.tails[key],sp=a.split(h.text);
  ok('native head marked AI and exact key/channel/tail',h.ai&&h.src==='Quick Release'&&h.truth===(at.ch[2]==='truth')&&sp.pre+sp.tail===h.text&&sp.tail==='that I am '+tail+'.');
  ok('native repetition preserves reviewed tail',a.short(at,1,h.text)===(h.truth?'I know that I am ':'that I am ')+tail+'.');
 }
 ok('native head rejects forged address metadata',script.head(Object.assign({},a.at(c.snapshot.keys[0]),{line:49}))===null);
 a.run.phase='run';ok('active native phase retains exact head',!!script.head(a.at(c.snapshot.keys[0])));a.run.phase='idle';
 ctx.scope='changed';ok('scope drift invalidates native script',script.head(a.at(c.snapshot.keys[0]))===null);ctx.scope='session-revision';
 ok('restoring scope cannot resurrect script',script.head(a.at(c.snapshot.keys[0]))===null);
 const build=async()=>{let x=await nativeOwner.start('native','synthetic concern');await nativeOwner.review(x);return {x,s:nativeOwner.claimNative(x)};};
 let pair=await build();nativeOwner.cancel();ok('cancel clears claimed script',pair.s.head(a.at(pair.x.snapshot.keys[0]))===null);
 pair=await build();await nativeOwner.start('replacement','synthetic concern');ok('supersession clears claimed script',pair.s.head(a.at(pair.x.snapshot.keys[0]))===null);
 pair=await build();a.run.dose=25;ok('dose change revokes claimed head',pair.s.head(a.at(pair.x.snapshot.keys[0]))===null);a.run.dose=1;
 ok('restoring dose does not resurrect script',pair.s.head(a.at(pair.x.snapshot.keys[0]))===null);
 pair=await build();a.run.phase='done';ok('completed run clears claimed script',pair.s.head(a.at(pair.x.snapshot.keys[0]))===null);a.run.phase='idle';
 pair=await build();let oldPlan=a.run.plan;a.run.plan=oldPlan.slice(1);ok('changed plan clears script',pair.s.head(a.at(pair.x.snapshot.keys[0]))===null);a.run.plan=oldPlan;
 const longOwner=a.owner(()=>ctx,async req=>{let r=response(req);let row=r.lines.find(x=>x.key.includes('truth'));row.tail='one two three four five six seven eight nine';return r;},fakeAbort,async()=>true);
 c=await longOwner.start('long','synthetic concern');ok('long truth can pass structural candidate gate',c.ok);await longOwner.review(c);
 ok('native truth fallback cannot silently replace reviewed text',longOwner.claimNative(c).code==='native-script'&&!longOwner.claim(c));
 ok('native adapter never mutates records',a.profile.meter.unique.length===0);

 /* Full pass-aware contract, synthetic transport/reviewer only. */
 let received,reviewedPayload;
 const passResponse=req=>({version:2,requestId:req.requestId,dose:req.dose,lines:req.steps.map((s,i)=>({...s,tail:'fixture concern '+i}))});
 const passOwner=a.owner(()=>ctx,async req=>{received=req;return passResponse(req);},fakeAbort,async payload=>{reviewedPayload=payload;return true;},2);
 for(const dose of [20,40,60,80,100]){
  a.run.dose=dose;
  const x=await passOwner.start('pass-fixture','synthetic concern');
  ok('v2 exact schedule '+dose,x.ok&&x.lines.length===a.run.plan.length*dose&&received.steps.length===x.lines.length&&Object.keys(received).sort().join(',')==='dose,requestId,steps,text,version');
  ok('v2 immutable schedule and rendered rows '+dose,Object.isFrozen(x.snapshot.steps)&&x.snapshot.steps.every(Object.isFrozen)&&Object.isFrozen(x.lines)&&x.lines.every(Object.isFrozen));
  ok('v2 unreviewed native script refused '+dose,!passOwner.claimNative(x).ok);
  ok('v2 exact rendered lines reviewed '+dose,(await passOwner.review(x)).ok&&reviewedPayload.lines===x.lines&&Object.keys(reviewedPayload).sort().join(',')==='dose,lines,requestId,text,version'&&reviewedPayload.dose===dose&&reviewedPayload.text==='synthetic concern');
  const s=passOwner.claimNative(x);
  ok('v2 one-use claim '+dose,s.ok&&!passOwner.claimNative(x).ok);
  a.run.phase='run';
  ok('v2 every native pass resolves exact reviewed statement '+dose,x.lines.every(row=>{
   const step=s.step(a.at(row.key),row.pass);
   return step&&step.text===row.text&&step.truth===row.truth&&step.at.key===row.key&&step.kind===(row.pass?'pass':'head')&&row.line===a.at(row.key).line+row.pass;
  }));
  ok('v2 no silent fallback for invalid coordinate '+dose,s.step(a.at(x.snapshot.keys[0]),dose)===null&&s.step({...a.at(x.snapshot.keys[0]),line:49},0)===null);
  a.run.phase='idle';
  a.run.dose=dose===100?25:100;
  ok('v2 dose drift permanently revokes '+dose,s.step(a.at(x.snapshot.keys[0]),0)===null);
  a.run.dose=dose;
  ok('v2 restoration cannot resurrect '+dose,s.step(a.at(x.snapshot.keys[0]),0)===null);
 }
 a.run.dose=25;
 const badCases=[
  ['missing pass',r=>r.lines.pop(),'response'],
  ['reordered passes',r=>[r.lines[0],r.lines[1]]=[r.lines[1],r.lines[0]],'coordinate'],
  ['wrong line',r=>r.lines[1].line++,'coordinate'],
  ['wrong key',r=>r.lines[1].key='other','coordinate'],
  ['duplicate tail',r=>r.lines[1].tail=r.lines[0].tail.toUpperCase(),'duplicate'],
  ['safety tail',r=>r.lines[1].tail='safety-fixture','safety-route'],
  ['markup tail',r=>r.lines[1].tail='<b>fixture</b>','tail'],
  ['extra field',r=>r.lines[1].private='not allowed','coordinate'],
  ['wrong version',r=>r.version=1,'response'],
  ['wrong dose',r=>r.dose=50,'response'],
  ['wrong request',r=>r.requestId='old','response']
 ];
 for(const [name,mutate,code] of badCases){
  const o=a.owner(()=>ctx,async req=>{let r=passResponse(req);mutate(r);return r;},fakeAbort,async()=>true,2);
  const x=await o.start('bad-pass','synthetic concern');
  ok('v2 rejects '+name,!x.ok&&x.code===code);
 }
 let x=await passOwner.start('pass-scope','synthetic concern');
 ctx.scope='new';ok('v2 scope drift before review refuses',(await passOwner.review(x)).code==='stale');ctx.scope='session-revision';
 x=await passOwner.start('pass-cancel','synthetic concern');await passOwner.review(x);let s=passOwner.claimNative(x);passOwner.cancel();
 ok('v2 cancellation revokes all passes',s.step(a.at(x.snapshot.keys[0]),1)===null);
 ok('v2 leaves native metering untouched',a.profile.meter.unique.length===0);
 a.run.dose=1;
 ok('v2 unsupported dose never reaches transport',(await passOwner.start('v2-one','synthetic concern')).code==='native-dose');


 /* V2 delayed transport/reviewer, stale preflight, and native projection. */
 a.run.dose=25;
 let sendCount=0;
 const preflight=a.owner(()=>ctx,async req=>{sendCount++;return passResponse(req);},()=>{
  ctx.scope='changed during controller';return fakeAbort();
 },async()=>true,2);
 let denied=await preflight.start('v2-preflight','synthetic concern');
 ok('v2 reentrant controller scope drift blocks private payload before transport',denied.code==='stale'&&sendCount===0);
 ctx.scope='session-revision';
 let delayedSends=[],delayedReviews=[];
 const delayed=a.owner(()=>ctx,(req,signal)=>new Promise(resolve=>delayedSends.push({req,signal,resolve})),fakeAbort,
  (payload,signal)=>new Promise((resolve,reject)=>delayedReviews.push({payload,signal,resolve,reject})),2);
 let older=delayed.start('v2-old','synthetic concern'),latest=delayed.start('v2-new','synthetic concern');
 ok('v2 superseding pending request aborts old signal',delayedSends[0].signal.aborted);
 delayedSends[0].resolve(passResponse(delayedSends[0].req));ok('v2 late transport cannot settle',(await older).code==='cancelled');
 delayedSends[1].resolve(passResponse(delayedSends[1].req));let newest=await latest;
 let reviewPending=delayed.review(newest);let reviewJob=delayedReviews.at(-1);
 ok('v2 reviewer input and rendered script are exact immutable payload',reviewJob.payload.text==='synthetic concern'&&reviewJob.payload.lines===newest.lines&&Object.isFrozen(reviewJob.payload)&&Object.isFrozen(reviewJob.payload.lines));
 ok('v2 pending review and copied handle cannot claim',!delayed.claimNative(newest).ok&&!delayed.claimNative({...newest}).ok);
 delayed.cancel();reviewJob.resolve(true);
 ok('v2 late approval after cancel cannot authorize',reviewJob.signal.aborted&&!(await reviewPending).ok&&!delayed.claimNative(newest).ok);
 const rejectOwner=a.owner(()=>ctx,async req=>passResponse(req),fakeAbort,async()=>false,2);
 newest=await rejectOwner.start('v2-refused','synthetic concern');
 ok('v2 explicit semantic refusal invalidates',(await rejectOwner.review(newest)).code==='review-refused'&&!rejectOwner.claimNative(newest).ok);
 const errorOwner=a.owner(()=>ctx,async req=>passResponse(req),fakeAbort,async()=>{throw Error('fixture private error');},2);
 newest=await errorOwner.start('v2-error','synthetic concern');
 let error=await errorOwner.review(newest);
 ok('v2 reviewer exception redacted',error.code==='review-failed'&&!JSON.stringify(error).includes('fixture private error')&&!errorOwner.claimNative(newest).ok);
 let ctl;
 const abortedOwner=a.owner(()=>ctx,async req=>passResponse(req),()=>ctl=fakeAbort(),async()=>true,2);
 newest=await abortedOwner.start('v2-aborted','synthetic concern');ctl.abort();
 ok('v2 externally aborted candidate is not current',!abortedOwner.isCurrent(newest)&&!abortedOwner.claimNative(newest).ok);
 ok('v2 asynchronous failures leave native record untouched',a.profile.meter.unique.length===0);
 a.run.dose=1;


 { // Scoped native cursor acknowledgement fixture; no real audio or settlement.
 a.run.dose=25;
 const walking=async()=>{
  const o=a.owner(()=>ctx,async req=>passResponse(req),fakeAbort,async()=>true,2);
  const x=await o.start('v2-walk','synthetic concern');await o.review(x);
  const h=o.claimNative(x);return {o,x,h,w:h.walk()};
 };
 let walk=await walking(),w=walk.w,first=w.current();
 ok('walker issued once from claimed handle',!!w&&!walk.h.walk());
 ok('first ticket exact immutable reviewed statement',Object.isFrozen(first)&&first.text===walk.x.lines[0].text&&first.pass===0&&first.idx===0&&w.current()===first);
 ok('presenting without acknowledgement reaches nothing',w.state().reach===0&&w.state().acknowledged===0);
 ok('copied ticket cannot advance',!w.acknowledge({...first})&&w.current()===first);
 ok('pause invalidates ticket without advancing',w.pause()&&!w.current()&&!w.acknowledge(first)&&w.state().acknowledged===0);
 ok('resume presents same coordinate with new ticket',w.resume()&&w.current()!==first&&w.current().text===first.text);
 let replay=w.current();
 ok('late pre-pause callback cannot advance',!w.acknowledge(first)&&w.acknowledge(replay)&&!w.acknowledge(replay));
 ok('first acknowledged pass reaches one native key',w.state().reach===1&&w.state().acknowledged===1&&w.current().pass===1);
 let exact=true;
 for(let i=1;i<walk.x.lines.length;i++){
  let ticket=w.current(),row=walk.x.lines[i];
  exact=exact&&ticket&&ticket.key===row.key&&ticket.pass===row.pass&&ticket.text===row.text&&w.acknowledge(ticket);
 }
 let ended=w.state();
 ok('all reviewed statements acknowledged in native order',exact&&ended.phase==='complete'&&ended.acknowledged===walk.x.lines.length&&ended.reach===walk.x.snapshot.keys.length);
 ok('terminal walk cannot resume, repeat or expose text',!w.current()&&!w.resume()&&!w.acknowledge(replay)&&walk.h.step(a.at(walk.x.snapshot.keys[0]),0)===null&&!JSON.stringify(ended).includes('fixture concern'));
 walk=await walking();w=walk.w;first=w.current();
 let stopped=w.stop();
 ok('stop before first ack reaches zero',stopped.phase==='stopped'&&stopped.reach===0&&!w.acknowledge(first));
 walk=await walking();w=walk.w;w.acknowledge(w.current());stopped=w.stop();
 ok('early stop preserves observational reached prefix only',stopped.phase==='stopped'&&stopped.reach===1&&stopped.acknowledged===1&&Object.keys(stopped).sort().join(',')==='acknowledged,phase,planN,reach');
 walk=await walking();w=walk.w;first=w.current();ctx.scope='revoked';
 ok('scope drift rejects in-flight acknowledgement',!w.acknowledge(first)&&w.state().phase==='revoked'&&w.state().reach===0);
 ctx.scope='session-revision';
 ok('restoring context cannot revive stopped walk',!w.current()&&!w.resume());
 walk=await walking();w=walk.w;first=w.current();walk.o.cancel();
 ok('owner cancellation clears pending walk',!w.acknowledge(first)&&w.state().phase==='revoked');
 ok('walk never mutates record',a.profile.meter.unique.length===0&&a.run.phase==='idle');
 a.run.dose=1;
 }


 { // Reentrant context callback must never advance or expose a terminal walk.
 a.run.dose=25;
 let hook=null;
 const o=a.owner(()=>{if(hook){let fn=hook;hook=null;fn();}return ctx;},async req=>passResponse(req),fakeAbort,async()=>true,2);
 const make=async()=>{const x=await o.start('reentry-fixture','synthetic concern');await o.review(x);const h=o.claimNative(x);return {x,h,w:h.walk()};};
 let q=await make(),w=q.w,t=w.current();
 hook=()=>w.stop();
 ok('reentrant stop during current cannot expose another ticket',w.current()===null&&w.state().phase!=='run'&&w.state().reach===0);
 q=await make();w=q.w;t=w.current();hook=()=>w.acknowledge(t);
 ok('reentrant acknowledgement cannot advance twice or acknowledge invalidated ticket',!w.acknowledge(t)&&w.state().reach===0&&w.state().phase==='revoked');
 q=await make();w=q.w;t=w.current();hook=()=>w.pause();
 ok('reentrant pause during current fails closed',w.current()===null&&w.state().phase==='revoked');
 q=await make();w=q.w;t=w.current();hook=()=>o.cancel();
 ok('reentrant owner cancel during acknowledgement refuses',!w.acknowledge(t)&&w.state().reach===0&&w.state().phase==='revoked');
 q=await make();w=q.w;hook=()=>q.h.step(a.at(q.x.snapshot.keys[0]),0);
 ok('reentrant direct resolution revokes execution',w.current()===null&&w.state().phase==='revoked');
 q=await make();w=q.w;t=w.current();w.stop();
 ok('terminal cursor denies resolution after context restoration',w.current()===null&&q.h.step(a.at(q.x.snapshot.keys[0]),0)===null&&w.state().reach===0);
 a.run.dose=1;
 }
 /* Text orchestration uses explicit dependencies; no public panel activation. */
 {
 const make=(options={})=>{
  let calls=[],valid=true,resolve,reviewResolve;
  const session={start(){calls.push('host-start');return true;},stop(){calls.push('host-stop');return {phase:'stopped'};},state(){return {phase:'run'};},settlement(){return null;}};
  const owner={start(){calls.push('start');return options.pending?new Promise(r=>resolve=r):Promise.resolve({ok:true});},review(){calls.push('review');return options.reviewPending?new Promise(r=>reviewResolve=r):Promise.resolve({ok:!options.deny,code:'review-refused'});},claimNative(){calls.push('claim');return {ok:true};},cancel(){calls.push('cancel');}};
  const j=a.journey(owner,()=>valid,()=>{calls.push('mount');return session;});
  return {j,calls,revoke:()=>valid=false,resolve:()=>resolve({ok:true}),reviewResolve:()=>reviewResolve({ok:true})};
 };
 let t=make();ok('Text journey starts only after review and claim',(await t.j.start('a','synthetic')).ok&&t.calls.join(',')==='start,review,claim,mount,host-start');
 ok('Text journey rejects duplicate launch',(await t.j.start('b','synthetic')).code==='journey-state');
 ok('Text journey exposes host observation not a receipt',t.j.state().phase==='run'&&t.j.settlement()===null);
 t.revoke();ok('Text journey revocation clears host',t.j.state().phase==='cancelled'&&t.calls.slice(-2).join(',')==='cancel,host-stop');
 t=make({deny:true});ok('Text journey review denial never mounts',(await t.j.start('a','synthetic')).code==='review-refused'&&!t.calls.includes('mount'));
 t=make({pending:true});let p=t.j.start('a','synthetic');t.j.cancel();t.resolve();ok('Text journey late generation after cancel never reviews',(await p).code==='cancelled'&&!t.calls.includes('review'));
 t=make({reviewPending:true});p=t.j.start('a','synthetic');await Promise.resolve();t.revoke();t.reviewResolve();ok('Text journey stale review never claims',(await p).code==='stale'&&!t.calls.includes('claim'));
 t=make();t.revoke();ok('Text journey stale initial context never sends',(await t.j.start('a','synthetic')).code==='stale'&&!t.calls.includes('start'));
 }
 { // Exact terminal coordinate handoff, not admission to a writer.
 a.run.dose=25;
 const keys=a.run.plan.slice(),obs=(ack,phase='stopped')=>({phase,acknowledged:ack,planN:keys.length,reach:Math.ceil(ack/25)});
 const pre=ack=>({runId:a.run.id,planN:keys.length,reach:Math.ceil(ack/25),keys:keys.slice(0,Math.ceil(ack/25))});
 const project=(o,p)=>a.recordProjection(a.run,a.profile,o,p);
 let x=project(obs(26),pre(26));
 ok('record handoff exact partial cursor',x&&x.idx===1&&x.pass===1&&x.reach===2&&x.halted&&x.keys.join()===keys.slice(0,2).join());
 ok('record handoff immutable copy',Object.isFrozen(x)&&Object.isFrozen(x.keys)&&Object.isFrozen(x.plan)&&x.plan!==a.run.plan);
 x=project(obs(0),pre(0));ok('record handoff zero no-write',x&&x.noWrite&&x.keys.length===0);
 x=project(obs(keys.length*25,'complete'),pre(keys.length*25));ok('record handoff complete cursor',x&&x.idx===keys.length&&x.pass===0&&!x.halted);
 ok('record handoff denies revoked',project(obs(1,'revoked'),pre(1))===null);
 ok('record handoff denies inconsistent reach',project({...obs(26),reach:1},pre(26))===null);
 ok('record handoff denies wrong prefix',project(obs(26),{...pre(26),keys:keys.slice(1,3)})===null);
 ok('record handoff denies wrong run',project(obs(1),{...pre(1),runId:'other'})===null);
 a.setLeft(0);ok('record handoff rejects changed allowance',project(obs(1),pre(1))===null);a.setLeft(100);
 ok('record handoff never changes native record',a.profile.meter.unique.length===0&&a.run.phase==='idle'&&a.run.plan.join()===keys.join());
 a.run.dose=1;
 }
 { // Owned host terminal projection, not a caller-provided receipt.
 a.run.dose=25;
 const keys=a.run.plan.slice(),obs={phase:'stopped',acknowledged:26,planN:keys.length,reach:2},prefix={runId:a.run.id,planN:keys.length,reach:2,keys:keys.slice(0,2)};
 const owner={start:async()=>({ok:true}),review:async()=>({ok:true}),claimNative:()=>({ok:true}),cancel(){}};
 let terminal=false,revoked=false,profile=a.profile,hook=null,reads=0;
 const session={start:()=>true,stop(){terminal=true;return obs;},state(){return terminal?obs:{phase:'run'};},settlement(){return terminal?prefix:null;},pause:()=>true,resume:()=>true,bookmark:()=>true};
 const make=()=>a.journey(owner,()=>{if(hook){const h=hook;hook=null;h();}return !revoked;},()=>session,()=>{reads++;return {run:a.run,profile};});
 let j=make();
 ok('owned projection absent before start',j.recordProjection()===null);
 ok('owned projection native journey starts',(await j.start('owned','fixture')).ok);
 ok('owned projection absent during run',j.recordProjection()===null);
 ok('owned journey controls use same host',j.pause()&&j.resume()&&j.bookmark());
 j.stop();const x=j.recordProjection({phase:'complete'},{});ok('owned projection ignores caller cursor',x&&x.acknowledged===26&&x.reach===2&&x.keys.join()===keys.slice(0,2).join());
 profile={meter:{unique:[]}};ok('owned projection rejects replaced profile',j.recordProjection()===null&&j.state().phase==='cancelled');
 profile=a.profile;ok('owned projection cannot revive after restore',j.recordProjection()===null);
 terminal=false;j=make();await j.start('owned2','fixture');j.stop();a.setLeft(0);
 ok('owned projection rejects changed allowance',j.recordProjection()===null);a.setLeft(100);
 terminal=false;j=make();await j.start('owned3','fixture');j.stop();hook=()=>j.cancel();
 ok('owned projection rejects reentrant cancel in context read',j.recordProjection()===null&&j.state().phase==='cancelled');
 terminal=false;j=make();hook=()=>j.cancel();ok('reentrant cancel before launch does not start',(await j.start('owned4','fixture')).code==='cancelled');
 a.run.dose=1;
 }

 { // Actual request owner and native reviewed walker, injected authority only.
 a.run.dose=25;
 const make=(options={})=>{
  let calls=[],observation,walk,resolveOpen,resolveClose,valid=true;
  const release=()=>{calls.push('release');return {ok:true,status:options.badRelease?'committed':'released'};};
  const open=async(req,signal)=>{
   calls.push('reserve');const result={ok:true,response:passResponse(req),
    cancel:async()=>release(),complete:async o=>{calls.push('close');observation=o;
     return options.pendingClose?new Promise(r=>resolveClose=r):options.unknown?{ok:false,code:'settlement-unknown',recover:async()=>{calls.push('lookup');return {ok:true,status:'committed'};}}:{ok:true,status:o.acknowledged||options.badZero?'committed':'released'};}};
   if(options.denied)return {ok:false,code:'authority'};
   if(options.unknownReserve)return {ok:false,code:'reservation-unknown',recover:async()=>{calls.push('lookup');return {ok:true,status:options.badLookup?'committed':'released'};}};
   if(options.pendingOpen)await new Promise(r=>resolveOpen=r);
   return result;
  };
  const review=async()=>{calls.push('review');return !options.denyReview;};
  const mount=h=>{calls.push('mount');walk=h.walk();return {
   start:()=>!!walk,stop:()=>walk.stop(),state:()=>walk.state(),settlement:()=>{const x=walk.state();return ['complete','stopped'].includes(x.phase)?{runId:a.run.id,planN:x.planN,reach:x.reach,keys:a.run.plan.slice(0,x.reach)}:null;},
   pause:()=>walk.pause(),resume:()=>walk.resume(),bookmark:()=>true};};
  const j=a.authorized(()=>valid?ctx:null,open,review,mount,fakeAbort);
  return {j,calls,obs:()=>observation,advance:n=>{for(let i=0;i<n;i++){const t=walk.current();if(!t||!walk.acknowledge(t))throw Error('native acknowledgement');}},revoke:()=>valid=false,open:()=>resolveOpen(),close:()=>resolveClose({ok:true,status:'committed'})};
 };
 ok('authority composition refuses absent ports',a.authorized(()=>ctx,null,()=>true,()=>null,fakeAbort)===null);
 let t=make();ok('authority settlement denied before launch',(await t.j.settle()).code==='journey-state');
 ok('authority gates generation and mount',(await t.j.start('account','synthetic concern')).ok&&t.calls.join(',')==='reserve,review,mount');
 ok('authority cannot settle nonterminal walk',(await t.j.settle()).code==='terminal-observation'&&t.calls.length===3);
 t.advance(26);t.j.stop();let result=await t.j.settle({acknowledged:999999});
 ok('authority close derives owned partial observation',result.ok&&result.status==='committed'&&t.obs().acknowledged===26&&t.obs().reach===2&&t.obs().phase==='stopped');
 ok('authority duplicate terminal operations reuse first result',(await t.j.cancel()).status==='committed'&&(await t.j.settle()).status==='committed'&&t.calls.filter(x=>x==='close').length===1);
 t=make();await t.j.start('zero','synthetic concern');t.j.stop();result=await t.j.settle();
 ok('authority zero reach closes as release',result.status==='released'&&t.obs().acknowledged===0&&t.obs().reach===0);
 t=make();await t.j.start('full','synthetic concern');t.advance(a.run.plan.length*25);result=await t.j.settle();
 ok('authority full reach uses exact completion',result.status==='committed'&&t.obs().phase==='complete'&&t.obs().reach===a.run.plan.length);
 t=make({denied:true});result=await t.j.start('deny','synthetic concern');
 ok('authority denial prevents reviewer and mount',result.code==='authority'&&t.calls.join(',')==='reserve');
 t=make({denyReview:true});result=await t.j.start('deny-review','synthetic concern');
 ok('authority releases hold on native review refusal',result.code==='review-refused'&&t.calls.join(',')==='reserve,review,release');
 t=make({pendingOpen:true});let pending=t.j.start('cancel-open','synthetic concern');await Promise.resolve();await Promise.resolve();let cancelled=t.j.cancel();t.open();await pending;await cancelled;
 ok('authority late hold releases without review or mount',t.calls.join(',')==='reserve,release');
 t=make();await t.j.start('stale','synthetic concern');t.revoke();t.j.stop();await t.j.cancel();
 ok('authority context revocation releases once',t.calls.filter(x=>x==='release').length===1&&!t.calls.includes('close'));
 t=make({pendingClose:true});await t.j.start('race','synthetic concern');t.advance(1);t.j.stop();pending=t.j.settle();cancelled=t.j.cancel();await Promise.resolve();t.close();
 ok('authority cancel cannot race committed close',pending===cancelled&&(await pending).status==='committed'&&!t.calls.includes('release'));
 t=make({unknown:true});await t.j.start('lost-close','synthetic concern');t.advance(1);t.j.stop();result=await t.j.settle();
 ok('authority lost close exposes read-only recovery',result.code==='settlement-unknown'&&typeof result.recover==='function'&&(await result.recover()).status==='committed');
 await t.j.settle();ok('authority unknown outcome never replays close',t.calls.filter(x=>x==='close').length===1&&t.calls.filter(x=>x==='lookup').length===1);
 t=make({unknownReserve:true});result=await t.j.start('lost-reserve','synthetic concern');
 ok('authority lost reservation preserves recovery',result.code==='reservation-unknown'&&(await result.recover()).status==='released'&&t.calls.join(',')==='reserve,lookup');
 t=make();pending=t.j.start('early-cancel','synthetic concern');cancelled=t.j.cancel();await pending;result=await cancelled;
 ok('authority cancel before send is not a release receipt',result.code==='no-reservation'&&t.calls.length===0);
 t=make({badRelease:true});await t.j.start('bad-release','synthetic concern');result=await t.j.cancel();
 ok('authority cancellation rejects incompatible committed receipt',result.code==='settlement-unknown'&&!result.ok);
 t=make({badZero:true});await t.j.start('bad-zero','synthetic concern');t.j.stop();result=await t.j.settle();
 ok('authority zero reach refuses committed receipt',result.code==='settlement-unknown');
 t=make({unknownReserve:true,badLookup:true});result=await t.j.start('bad-lookup','synthetic concern');
 ok('authority reservation recovery rejects unrelated commit',(await result.recover()).code==='reservation-unknown');
 t=make();await t.j.start('stale-settle','synthetic concern');t.advance(1);t.j.stop();t.revoke();result=await t.j.settle();
 ok('authority stale terminal closes by release, not settlement',result.status==='released'&&!t.calls.includes('close'));
 t=make();await t.j.start('stale-state','synthetic concern');t.revoke();t.j.state();await t.j.cancel();
 ok('authority stale state observation triggers release exactly once',t.calls.filter(x=>x==='release').length===1);
 ok('authority fixture never writes local meter',a.profile.meter.unique.length===0);
 a.run.dose=1;
 }
 console.log(n+' passed, 0 failed');
})().catch(e=>{throw e;});
