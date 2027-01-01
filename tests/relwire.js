/* ============================================================
   THE RELEASE FLAGSHIP, BROWSER HALF. node tests/relwire.js

   tests/relflagship.js holds the engine half of the 3 December plan, and
   every helper it holds was built and never called: relHeavyKeys still
   folded a mark to its block, relCoolDown still wrote every reached address
   whole, nothing wrote a session's outcome, nothing withdrew a heavy mark,
   and a reload mid run lost the run. This drives ui/release.js's real call
   sites in a real Chromium, on the person's own record, and reads the record
   afterwards, one group per item of the plan:

     R3.1  two marks at two passes of one block are two exact marks, each
           with the sentence on the screen, its generator and its pile
     R3.2  End after part of an address writes only the part reached: the
           charge by the release keys reached, the install by the reframe
           keys, and nothing installed before a reframe was said
     R3.5  the rest and the check each write their real outcome onto the
           session: skipped, full or left, and skipped or answered
     R3.9  a rerun said to the end withdraws a heavy mark it left unmarked,
           keeps one it marked again, and keeps the history with its stamp
     R3.3  a reload mid run keeps what was reached and settles it as End on
           the next open, once
     R3.11 the results card pushes no next run (the handoff's D11)
     R3.12 the results card prints no caption, its meanings are tips
     R3.6  What changed is asked before any figure, offers Heavier, and one
           answer is one record about the session, not one per address
     SI3   two imprints pressed are read by the pattern that holds both

   EXPECTED RED UNTIL WIRED. DONE names the groups whose wiring has landed.
   A group not in it runs as expected red, tests/engine.js's shape: counted
   while red, and a failure the moment it goes green, so wiring cannot land
   without this file being told. Known bad first: every group was run as ok()
   against the build before its wiring and failed for the reason it names.
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
const DONE={r31:true, r32:true, r35:true, r39:true, r33:true, r311:true, r312:true, si3:true, r36:true};
let PASS=0,FAIL=0,XF=0;
const J=JSON.stringify;
const ok=(c,m)=>{if(c){PASS++; console.log('  ok   '+m);} else {FAIL++; console.log('  FAIL '+m);}};
const xf=(c,m)=>{if(c){FAIL++; console.log('  FAIL expected red went green, add it to DONE: '+m);}
 else {PASS++; XF++; console.log('  red  expected: '+m);}};
/* RELWIRE_ALL=1 runs every group as ok(), which is how the known bad run is made */
const chk=g=>(process.env.RELWIRE_ALL||DONE[g])?ok:xf;
const booted=async p=>{
 try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});}catch(e){}
 try{await p.waitForTimeout(600);
  await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});
  await p.waitForTimeout(120);}catch(e){}};
const ev=async(page,fn,arg)=>{try{return await page.evaluate(fn,arg);}catch(e){return {err:String(e.message).split('\n')[0]};}};
const STORY='I am afraid I will be left. When she goes quiet I panic and try to control everything, and my chest goes tight.';
/* the person's own record with a story on it, and a run picked at a dose of
   four on the heaviest addresses, parked on the list with no timer running,
   so a group moves the walker by hand and calls the real writer */
const SETUP=`window.__relSetup=function(dose,n,ids){
 loadP(0);
 if(!window.__relStory){ST_TEXT=${J(STORY)}; ST_PARSED=parseStory(ST_TEXT); stCommit(); window.__relStory=1;}
 compute();
 var pick=ids||W.filter(function(x){return x.cf&&x.sq>=1;}).sort(function(a,b){return b.sq-a.sq;}).slice(0,n||1).map(function(x){return x.i;});
 relPick(pick); RUN.dose=dose; RUN.plan=relPlan(); RUN.queue=relReached(RUN.pick,RUN.plan);
 relTicker(false); clearTimeout(RUN.timer);
 RUN.phase='run'; RUN.idx=0; RUN.pass=0; RUN.halted=false; RUN.heavy={};
 return pick;};`;

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(browser);
 const page=await browser.newPage({viewport:{width:1600,height:1000}});
 const errs=[]; page.on('pageerror',e=>errs.push(e.message));
 await page.goto(FILE,{waitUntil:'load'}); await booted(page);
 await page.evaluate(SETUP);
 await page.evaluate(()=>{var d=document.getElementById('msgdock'); if(d)d.style.visibility='hidden';});
 try{

 console.log('\nR3.1 · each pass gets its own exact heavy mark');
 const r1=await ev(page,()=>{
  __relSetup(4,1);
  var at=relAt(0), x1=relStepAt(at,1).text, x3=relStepAt(at,3).text;
  var k1=meterPosKey(at.key,1), k3=meterPosKey(at.key,3);
  RUN.heavy={'0:1':1,'0:3':'shadow'};
  RUN.idx=RUN.plan.length; RUN.pass=0; relCoolDown();
  var h=CURP.meter.heavy||[];
  return {k1:k1,k3:k3,head:at.key,heavy:h.slice(),t1:meterHeavyText(CURP,k1),t3:meterHeavyText(CURP,k3),x1:x1,x3:x3,
   g:C3_GEN_V,sid:RUN.id,said:meterSaidHas(CURP,k1)&&meterSaidHas(CURP,k3)};});
 const c1=chk('r31');
 c1(r1.heavy&&r1.heavy.indexOf(r1.k1)>=0&&r1.heavy.indexOf(r1.k3)>=0&&r1.heavy.indexOf(r1.head)<0,
  'two passes of one block are two marks on their own positions, not one on the head, '+J({want:[r1.k1,r1.k3],got:r1.heavy}));
 c1(r1.t1&&r1.t1.exact&&r1.t1.x===r1.x1&&r1.t1.pile==='bank'&&r1.t1.g===r1.g&&r1.t1.sid===r1.sid,
  'the tapped pass keeps the sentence that was on the screen, the generator and the bank, '+J(r1.t1));
 c1(r1.t3&&r1.t3.exact&&r1.t3.x===r1.x3&&r1.t3.pile==='shadow','the swiped pass keeps its own sentence and the shadow, '+J(r1.t3));
 c1(r1.said===true,'and both positions are on the said ledger, which is what lets them be marked');

 console.log('\nR3.2 · End credits only the keys actually reached');
 const r2=await ev(page,()=>{
  __relSetup(4,1); compute();
  var at=relAt(0), n=at.n, P=RUN.plan.slice();
  var mine=P.filter(function(k){return +k.split(':')[0]===n.i;});
  var lo=mine.filter(function(k){return /limit$/.test(k.split(':')[1]);}).length;
  var head=/limit$/.test(at.key.split(':')[1]);
  /* what a whole write of this address would do from here, then put back */
  var c0=S.charge[n.cf]||0, r0=S.replace[n.cf]||0, a0=Object.assign({},S.addr), w0=n.sq*10;
  relWrite([n],n,w0); var c1=S.charge[n.cf], r1=S.replace[n.cf];
  /* a release lowers the place's own named weight too, so the put back holds all three */
  S.charge[n.cf]=c0; S.replace[n.cf]=r0; S.addr=a0;
  /* End on the second line, before any of its passes: one key reached */
  RUN.idx=1; RUN.pass=0; RUN.halted=true; relCoolDown();
  var want=c0+(c1-c0)/lo;
  return {head:head,lo:lo,reach:RUN.reach,planN:RUN.planN,c0:c0,c1:c1,r0:r0,r1:r1,cNow:S.charge[n.cf],rNow:S.replace[n.cf],want:want,
   log:(RUN.log[0]||{}).d,full:-Math.round(w0*0.21+2)};});
 const c2=chk('r32');
 ok(r2.head&&r2.lo>=2&&r2.reach===1,'the run stopped after one release key of '+r2.lo+' at its first address, '+J({reach:r2.reach,lo:r2.lo}));
 c2(Math.abs(r2.cNow-r2.want)<1e-9&&r2.cNow>r2.c1,'the charge moved by the share of release keys reached, not the whole address, '+J({got:r2.cNow,want:r2.want,whole:r2.c1}));
 c2(r2.rNow===r2.r0,'nothing was installed, because no reframe was said, '+J({got:r2.rNow,before:r2.r0,whole:r2.r1}));
 c2(r2.log!==r2.full&&Math.abs(r2.log-r2.full/r2.lo)<1e-9,'and the card\'s own log says the part written, '+J({log:r2.log,whole:r2.full}));

 console.log('\nR3.5 · the rest and the check write their real outcome on the session');
 const r5=await ev(page,async()=>{
  const wait=ms=>new Promise(x=>setTimeout(x,ms)), out={};
  const run=()=>{__relSetup(4,1); RUN.idx=RUN.plan.length; RUN.pass=0; relCoolDown(); return RUN.id;};
  /* the pauses between the steps are Chromium's: a run begun while the last one is still drawing dies in it
     (headless shell and full Chrome alike), so each is let finish */
  /* the rest turned off (the approved Rest has Done and no Skip), skipped check */
  uiSet('restoff',true);
  var a=run(); out.exec=!!relHitSession(CURP,a); out.restBtn=!relResting()&&!document.getElementById('relset'); await wait(400);
  uiSet('restoff',false);
  relAskSkip(); await wait(400);
  out.a=relHitSession(CURP,a); out.skipSaid=(document.getElementById('relsaid')||{}).textContent||'';
  /* the rest run out, the check answered */
  var c=run(); await wait(400); RUN.settleAt=Date.now()-(REL_SETTLE_S*1000+50); relSecond(); await wait(400);
  relAnswer(RV_ANSWERS[0]); out.c=relHitSession(CURP,c);
  /* left in the middle of the rest */
  var d=run(); await wait(400); relClose(); await wait(400); out.d=relHitSession(CURP,d);
  /* a reload reads it back off the record, not off the run */
  out.v=validateProfile(JSON.parse(JSON.stringify(CURP))).ok;
  return out;});
 const c5=chk('r35');
 ok(r5.exec&&r5.restBtn,'each run is executed on the hit log and its card has no rest to sit, '+J({exec:r5.exec,btn:r5.restBtn}));
 c5(r5.a&&r5.a.cooldown==='skipped'&&r5.a.origin==='release','turning the rest off writes skipped, and where the session came from, '+J(r5.a&&{c:r5.a.cooldown,o:r5.a.origin}));
 c5(r5.a&&r5.a.verify==='skipped','skipping the check writes skipped, '+J(r5.a&&r5.a.verify));
 c5(/No answer was recorded/.test(r5.skipSaid),'and the card no longer says nothing was recorded, which stopped being true, '+J(r5.skipSaid));
 c5(r5.c&&r5.c.cooldown==='full'&&r5.c.verify==='answered','the rest sat to its end writes full, an answer writes answered, '+J(r5.c&&{c:r5.c.cooldown,v:r5.c.verify}));
 c5(r5.d&&r5.d.cooldown==='left','closing the card in the middle of the rest writes left, '+J(r5.d&&r5.d.cooldown));
 ok(r5.v===true,'and the record still crosses the boundary');

 console.log('\nR3.9 · a rerun said to the end withdraws what it left unmarked');
 const r9=await ev(page,()=>{
  var ids=__relSetup(4,1), at=relAt(0);
  var k0=at.key, k1=meterPosKey(at.key,1), k2=meterPosKey(at.key,2);
  RUN.heavy={'0:0':1,'0:1':1,'0:2':1};
  RUN.idx=RUN.plan.length; RUN.pass=0; relCoolDown();
  var before=(CURP.meter.heavy||[]).slice();
  /* the rerun of the same address, at the same dose */
  __relSetup(4,1,ids); RUN.pick=RUN.queue.slice(); relMode(true); relTicker(false); clearTimeout(RUN.timer);
  RUN.phase='run'; RUN.idx=0; RUN.pass=0; RUN.halted=false; RUN.heavy={};
  var j=RUN.plan.indexOf(k0);
  if(j>=0)RUN.heavy[j+':2']=1;
  var sid=RUN.id; RUN.idx=RUN.plan.length; relCoolDown();
  var h=CURP.meter.heavy||[];
  return {rerun:RUN.rerun,j:j,before:before,k0:k0,k1:k1,k2:k2,after:h.slice(),
   t0:meterHeavyText(CURP,k0),t2:meterHeavyText(CURP,k2),sid:sid,
   v:validateProfile(JSON.parse(JSON.stringify(CURP))).ok};});
 const c9=chk('r39');
 ok(r9.rerun&&r9.j>=0,'the rerun planned the line the first run opened, '+J({rerun:r9.rerun,j:r9.j,err:r9.err}));
 c9(r9.before.indexOf(r9.k0)>=0&&r9.after.indexOf(r9.k0)<0&&r9.after.indexOf(r9.k1)<0,
  'said to the end in the rerun and left unmarked, both marks come off, '+J({before:r9.before,after:r9.after}));
 /* a guard, true before the wiring as after it: nothing came off then */
 ok(r9.after.indexOf(r9.k2)>=0,'a mark the rerun marked again stays, '+J(r9.after));
 c9(r9.t0&&!r9.t0.active&&r9.t0.off&&r9.t0.off.sid===r9.sid&&/left unmarked/.test(r9.t0.off.why),
  'and the history stays, stamped with the rerun that took it off, '+J(r9.t0));
 ok(r9.v===true,'the record crosses the boundary after the rerun');

 console.log('\nR3.3 · a reload mid run keeps what was reached and settles it as End');
 const r3a=await ev(page,()=>{
  __relSetup(4,1);
  var u0=CURP.meter.unique.length, l0=CURP.meter.relLines||0, n0=(CURP.relhit&&CURP.relhit.log||[]).length;
  RUN.phase='run'; RUN.idx=1; RUN.pass=2; RUN.open=true;
  relStep(); relHush(); relTicker(false);
  return {u0:u0,l0:l0,n0:n0,id:RUN.id,plan:RUN.plan.slice(0,2),pid:CURP.id};});
 await page.reload({waitUntil:'load'}); await booted(page);
 const r3b=await ev(page,a=>{
  var u=CURP.meter.unique, out={pid:CURP.id,u:u.length,l:CURP.meter.relLines||0,
   has:a.plan.every(function(k){return u.indexOf(k)>=0;}),ses:!!relHitSession(CURP,a.id),
   left:(function(){try{return STORE.get('source.relrun.'+CURP.id);}catch(e){return 'threw';}})(),open:RUN.open};
  return out;},r3a);
 const c3=chk('r33');
 ok(r3b.pid===r3a.pid,'the same record opened after the reload, '+J([r3a.pid,r3b.pid]));
 c3(r3b.has&&r3b.u===r3a.u0+2,'the two lines the run reached are on the record after the reload, '+J({before:r3a.u0,after:r3b.u,keys:r3a.plan}));
 c3(r3b.l>r3a.l0&&r3b.ses,'the lines said are counted and the session is on the hit log, '+J({lines:[r3a.l0,r3b.l],ses:r3b.ses}));
 /* two guards, true before the wiring as after it, which is the point:
    the settle must never open a card or happen twice */
 ok(r3b.left==null&&r3b.open===false,'and it is settled once: nothing is left to settle and no card is opened over the app, '+J({left:r3b.left,open:r3b.open}));
 await page.reload({waitUntil:'load'}); await booted(page);
 const r3c=await ev(page,()=>CURP.meter.unique.length);
 ok(r3c===r3b.u,'a second reload settles nothing twice, '+J([r3b.u,r3c]));

 /* the reloads above took the helper with the page */
 await page.evaluate(SETUP);
 console.log('\ncooldown-five · a five minute rest, a switch that turns it off, one end sound');
 const r6=await ev(page,async()=>{
  const wait=ms=>new Promise(x=>setTimeout(x,ms)), out={len:REL_SETTLE_S, words:REL_REST};
  const run=()=>{__relSetup(4,1); RUN.idx=RUN.plan.length; RUN.pass=0; relCoolDown(); return RUN.id;};
  /* on, the default: the rest runs, and its end is heard once */
  var a=run(); out.restingOn=relResting(); out.coolOn=COOLING.indexOf(REL_REST)>=0;
  var heard=[], keep=sfx; sfx=function(k){heard.push(k); return keep.apply(this,arguments);};
  try{RUN.settleAt=Date.now()-(REL_SETTLE_S*1000+50); relSecond(); relSecond();}finally{sfx=keep;}
  out.heard=heard;
  /* the switch, off: drawn on the setup, kept across the boundary */
  __relSetup(4,1); RUN.phase='idle'; relRender(); await wait(60);
  var sw=document.getElementById('relrestsw'); out.sw=!!sw; if(sw)sw.click(); await wait(60);
  out.stored=!!(CURP.ui&&CURP.ui.restoff);
  out.kept=validateProfile(JSON.parse(JSON.stringify(CURP))).profile.ui.restoff===true;
  var b=run(); out.restingOff=relResting(); out.coolOff=COOLING.indexOf(REL_REST)>=0;
  var s=relHitSession(CURP,b); out.outOff=s&&s.cooldown;
  /* and back on */
  uiSet('restoff',false); out.back=relRestOn(); relClose();
  return out;});
 /* CHANGED 28 December, his ruling: the closing words say 2 to 5 minutes; the countdown is as it was */
ok(r6.len===300&&/2 to 5 minutes/.test(r6.words),'the rest counts down from five minutes, and the closing says 2 to 5, '+J({len:r6.len,words:r6.words}));
 ok(r6.restingOn&&r6.coolOn,'by default a finished run lands on the rest, and the closing tells them to rest');
 /* CHANGED 25 December: the rest ends on the soft swell and not on the knock */
 ok(r6.heard&&r6.heard.filter(k=>k==='time').length===1&&r6.heard.indexOf('done')<0,'the end of the rest is heard once, '+J(r6.heard));
 ok(r6.sw&&r6.stored&&r6.kept,'the switch is on the release card, and off is kept on the record across the boundary, '+J({sw:r6.sw,stored:r6.stored,kept:r6.kept}));
 ok(r6.restingOff===false&&r6.coolOff===false&&r6.outOff==='skipped','off, the run goes to its results, says nothing about resting, and the session says the rest was skipped, '+J({resting:r6.restingOff,cool:r6.coolOff,out:r6.outOff}));
 ok(r6.back===true,'and it turns back on');

 /* THE RESULTS CARD, 5 December. One run to the end with the rest off, so
    the card that closes a release is drawn, then read twice. */
 const rc=await ev(page,async()=>{
  const wait=ms=>new Promise(x=>setTimeout(x,ms));
  uiSet('restoff',true);
  __relSetup(4,2); RUN.idx=RUN.plan.length; RUN.pass=0; relCoolDown(); relRender(); await wait(80);
  var h=document.getElementById('rel'), txt=h?h.innerText:'';
  var heads=[].slice.call(h.querySelectorAll('.rel-rs-h')).map(function(e){return e.textContent;});
  var tipOf=function(w){var e=[].slice.call(h.querySelectorAll('[data-tip]')).filter(function(x){return x.textContent.trim()===w;})[0];
   return e?e.getAttribute('data-tip'):null;};
  var out={phase:RUN.phase, again:!!document.getElementById('relagain'), heads:heads, txt:txt,
   ans:!!compute().answered, expr:(typeof unpackOf==='function')?unpackOf('expression','field'):'',
   tips:{}};
  ['Bank','Vault','Released','Recharged','Every address','Shadow weight'].forEach(function(w){out.tips[w]=tipOf(w);});
  uiSet('restoff',false); relClose();
  return out;});

 console.log('\nR3.11 · no next run is pushed on the results');
 /* D11 of the 3 December handoff: "No automatic reminders, unsolicited
    release suggestions or forced progression." The card listed the
    heaviest addresses still held under Run another and offered a button
    that opened them picked. Known bad: against the build before this
    change both checks fail, the section and the button are there. */
 const c11=chk('r311');
 ok(rc.phase==='done','the results card is drawn, '+rc.phase);
 c11(rc.heads.indexOf('Run another')<0&&!/Run another release starts on them/.test(rc.txt),
  'no section recommends what to release next, '+J(rc.heads));
 c11(rc.again===false,'and no Run another button opens a picked run');

 console.log('\nR3.12 · the results card carries no captions, its meanings are on hover');
 /* The 27 November ruling (CLAUDE.md, UNPACK EVERY SYMBOL), held by
    tests/nocaption.js on every tab, never reached the release card, which
    is an overlay no tab walk opens. Each sentence below was printed under
    its figure. Known bad: against the build before this change every one
    of them is on the card and no label carries its tip. */
 const c12=chk('r312');
 const STRUCK=[/Released is a release line said/,/What is still held in your body/,/Every address you have ever released, kept/,
  /DQ is your shadow reading/,/Weight at a point is/,/CQ is your coherence number/,/A bookmark marks a line to come back to\. It stays/,
  /The heaviest ones are the work/];
 const left=STRUCK.filter(rx=>rx.test(rc.txt)).map(String);
 c12(left.length===0,'no struck caption is printed on the card, '+J(left));
 /* the line about Expression left the card on 25 December (56e0f6377), for the three part bar */
c12(!!rc.expr&&rc.txt.indexOf(rc.expr)<0&&!/Expression (up|down|did not move)/.test(rc.txt),'no line about Expression, and its meaning is not printed');
 const untipped=Object.keys(rc.tips).filter(w=>w!=='Shadow weight'&&!rc.tips[w]);
 c12(untipped.length===0,'Bank, Vault, Released, Recharged and Every address each carry their meaning as a tip, missing '+J(untipped));
 /* the readings about the person stay: the congratulations and the move */
 ok(/You released \d+ lines?/.test(rc.txt)&&!/lighter and brighter/.test(rc.txt)&&/Release has about/.test(rc.txt)===rc.ans,'and the readings about this run stay on the card: the congratulation names its lines and the move, with no line of hope');

 console.log('\nR3.6 · What changed comes first, has Heavier, and is the session\'s one answer');
 /* The 3 December handoff's R06 and R09, the plan's R3.6 and R2.9. The
    question sat fifth on the card, under left and right, the bank and
    vault, the shadow weight and CQ, so a person read the model's account of
    the run before giving their own; there was no answer for a release that
    left them heavier; and one tap was copied onto every address the run
    worked, which the card owned up to with "Your answer is kept with each
    address this release worked." Known bad: against the build before this
    change every check in the group fails for the reason it names. */
 const r36=await ev(page,async()=>{
  const wait=ms=>new Promise(x=>setTimeout(x,ms));
  uiSet('restoff',true);
  __relSetup(4,2); RUN.idx=RUN.plan.length; RUN.pass=0; relCoolDown(); relRender(); await wait(80);
  var h=document.getElementById('rel'), ask=document.getElementById('relask');
  var figs=[].slice.call(h.querySelectorAll('.rel-rs-f,.rel-lrw,#relrscq,.rel-seats'));
  var before=!!ask&&figs.length>0&&figs.every(function(f){return !!(ask.compareDocumentPosition(f)&Node.DOCUMENT_POSITION_FOLLOWING);});
  var keys=[].slice.call(h.querySelectorAll('#relask [data-relsaid]')).map(function(b){return b.getAttribute('data-relsaid');});
  var words=[].slice.call(h.querySelectorAll('#relask [data-relsaid]')).map(function(b){return b.textContent;});
  var cap=/kept with each address/.test(h.innerText);
  var n0=((CURP.practice&&CURP.practice.evidence)||[]).length, sid=RUN.id, q=(RUN.queue||[]).map(function(x){return x.i;});
  var b=h.querySelector('#relask [data-relsaid="heavier"]'); if(b)b.click(); await wait(80);
  var ev=((CURP.practice&&CURP.practice.evidence)||[]).slice(n0);
  var at=q.map(function(a){return releaseVerifyAt(CURP.practice,a).filter(function(x){return x.session_id===sid;}).map(function(x){return x.scope;});});
  var said=(document.getElementById('relsaid')||{}).textContent||'';
  var v=validateProfile(JSON.parse(JSON.stringify(CURP))).ok;
  uiSet('restoff',false); relClose();
  return {before:before,nfig:figs.length,keys:keys,words:words,cap:cap,ev:ev.map(function(e){return {p:e.pattern_id,sid:e.session_id,ad:e.addrs,v:e.value};}),
   sid:sid,q:q,at:at,said:said,v:v};});
 const c36=chk('r36');
 ok(r36.q&&r36.q.length>=2&&r36.nfig>0,'the run worked more than one address and its card carries figures, '+J({q:r36.q,figs:r36.nfig}));
 c36(r36.before===true,'What changed is asked above every figure on the card, '+J(r36.before));
 c36(r36.keys&&r36.keys.indexOf('heavier')>=0&&r36.words.indexOf('Heavier')>=0,'Heavier is one of the answers, '+J(r36.words));
 c36(r36.cap===false,'and the card no longer says the answer is kept with each address');
 c36(r36.ev&&r36.ev.length===1&&r36.ev[0].p===null&&r36.ev[0].sid===r36.sid&&J(r36.ev[0].ad)===J(r36.q)&&r36.ev[0].v==='heavier',
  'one press writes one record about the session, naming no single address, '+J(r36.ev));
 c36(r36.at&&r36.at.length===r36.q.length&&r36.at.every(x=>x.join()==='session'),'and every address the run worked reads it as the session\'s answer, '+J(r36.at));
 ok(/You said: Heavier\. Kept on your record\./.test(r36.said),'the card says what was kept, '+J(r36.said));
 ok(r36.v===true,'and the record still crosses the boundary');

 console.log('\nAVF-39 · the results card says how far the harmonic signature moved');
 /* the before and after are read here independently of the card, off
    compute() either side of the real writer, and the move is held to the
    timeline's own rule by asking avatarTimeline about the row this release
    wrote. Known bad: with relAhsHtml's call taken off the card, the four
    checks that read the card fail (59 passed, 4 failed, 10 December); the
    others read the record and the engine and pass either way. */
 const a39=await ev(page,async()=>{
  const wait=ms=>new Promise(x=>setTimeout(x,ms));
  uiSet('restoff',true);
  /* the approved results show the baseline CQ before and after only when a person has answered the laws,
     so the run is read on a person who has */
  SI.forEach(function(l){CURP.laws[l.nm]=5; S.law[l.nm]=5;}); compute();
  __relSetup(4,2);
  var s0=ahsOf(ahsSc(compute())), n0=(CURP.history||[]).length;
  RUN.idx=RUN.plan.length; RUN.pass=0; relCoolDown(); relRender(); await wait(80);
  var s1=ahsOf(ahsSc(compute())), h=document.getElementById('rel'), box=document.getElementById('relrsahs');
  var figs=box?[].slice.call(box.querySelectorAll('.rel-fig')).map(function(f){var l=f.querySelector('span');
   return {l:l.textContent, v:f.querySelector('b').textContent, tip:!!l.getAttribute('data-tip')};}):[];
  var H=CURP.history||[], last=H[H.length-1];
  var tl=avatarTimeline(CURP,Date.now()).filter(function(x){return x.type==='reading'&&x.id===(last&&last.t);})[0];
  var cq=document.getElementById('relrscq');
  var after=!!(box&&cq&&(cq.compareDocumentPosition(box)&Node.DOCUMENT_POSITION_FOLLOWING));
  var txt=box?box.closest('section').innerText:'';
  /* a move under one hertz, set on the finished card's own before and
     after: the card leaves the signature out */
  RUN.ahs1={alg:RUN.ahs0.alg, m:RUN.ahs0.m, hz:RUN.ahs0.hz+0.4};
  var flat=ahsMove(RUN.ahs0,RUN.ahs1); relRender(); await wait(60);
  var still=document.getElementById('relrsahs');
  var figs2=still?[].slice.call(still.querySelectorAll('.rel-fig span')).map(function(s){return s.textContent;}):[];
  uiSet('restoff',false); relClose();
  return {h0:s0&&s0.hz, h1:s1&&s1.hz, wrote:H.length===n0+1, rowHz:tl&&tl.hz, figs:figs, after:after, txt:txt, figs2:figs2, flat:flat};});
 const want=(a39.h0!=null&&a39.h1!=null)?Math.round((a39.h1-a39.h0)*100)/100:null;
 const wantD=(want!=null&&Math.abs(Math.round(want))>=1)?want:null;
 ok(a39.h0!=null&&a39.h1!=null&&a39.wrote,'the run wrote its row and has a signature either side, '+J([a39.h0,a39.h1]));
 ok(wantD!==null,'and this fixture moves it by a hertz or more, so the figures below are read on a real move: '+want);
 ok(a39.figs.length===3&&a39.figs.map(f=>f.l).join()==='Before,After,Moved'&&a39.figs.every(f=>f.tip),'the card shows Before, After and Moved, each with its meaning on hover, '+J(a39.figs));
 ok(a39.figs.length===3&&a39.figs[0].v===Math.round(a39.h0)+' Hz'&&a39.figs[1].v===Math.round(a39.h1)+' Hz'
  &&a39.figs[2].v===(wantD>0?'+':'−')+Math.abs(Math.round(wantD))+' Hz','the numbers are the readings either side of the write, in whole hertz and signed, '+J(a39.figs.map(f=>f.v)));
 ok(a39.rowHz===a39.h1,'After is the signature on the row this release wrote, '+a39.rowHz);
 ok(a39.after,'it sits beside CQ, after it on the card');
 ok(!/because|caused|led to|thanks to|as a result|due to/i.test(a39.txt),'and nothing on it says why');
 /* CHANGED 25 December: the results say what moved, so a signature that did not is left out */
 ok(a39.figs2.length===0&&a39.flat===null,'a move under one hertz prints no signature at all, '+J(a39.figs2));

 console.log('\nSI3 · several imprints are read together, by the pattern they make');
 /* TASKS.md SI3: "press several and it tells you about each, and then how
    they work through you together", the engine's own complexes. Known bad:
    the build before this read only the newest pill, so two pills of one
    saboteur left the reading on the second address alone. */
 const si=await ev(page,()=>{
  /* the first worked example whose own reading holds a saboteur on two
     pills of its bank, found by asking each one rather than by a name or a
     position, so a roster that grows or renames does not blank this group
     (the person's own record above holds one story and no such saboteur) */
  var ids=[], r=null, pair=null, who=null;
  for(var pi=1;pi<PEOPLE.length&&!pair;pi++){
   loadP(pi); compute(); setTab(TAB.IMPRINTS);
   Object.keys(IMP_PICK).forEach(function(k){IMP_PICK[k]=false;}); IMP_ORDER=[]; insClear(); impRender();
   ids=[].slice.call(document.querySelectorAll('#imp [data-imp]:not([data-fet])')).map(function(e){return +e.dataset.imp;});
   r=compute();
   r.sabs.forEach(function(s){if(pair)return;
    var lv=leaves(s).map(function(n){return n.i;}).filter(function(i){return ids.indexOf(i)>=0;});
    if(lv.length>=2)pair=lv.slice(0,2);});
   if(pair)who=PEOPLE[pi].nm;}
  if(!pair)return {nopair:true,n:PEOPLE.length};
  var press=function(i){document.querySelector('#imp [data-imp="'+i+'"]').click();};
  press(pair[0]); var one=INS_SEL&&JSON.parse(JSON.stringify(INS_SEL));
  press(pair[1]); var two=INS_SEL&&JSON.parse(JSON.stringify(INS_SEL));
  var pat=two&&INS_LIST[two.kind]?(r[INS_LIST[two.kind]]||[]).filter(function(p){return p.nm===two.nm;})[0]:null;
  var holds=pat?pair.every(function(i){return leaves(pat).some(function(n){return n.i===i;});}):false;
  var take=stRelModel().take.map(function(n){return n.i;}).sort();
  var read=((document.getElementById('insight')||{}).textContent||'').length;
  /* SR3, a guard that was already true: the release beside the bank has a
     speed a person types into, and it opens on one */
  var pace=[].slice.call(document.querySelectorAll('input[id$="pace"]')).filter(function(e){return e.offsetParent!==null;})[0];
  var sr3=pace?{id:pace.id,type:pace.type,v:pace.value}:null;
  press(pair[1]); var back=INS_SEL&&JSON.parse(JSON.stringify(INS_SEL));
  press(pair[0]); var none=INS_SEL;
  return {sr3:sr3,who:who,pair:pair,one:one,two:two,holds:holds,take:take,read:read,back:back,none:none};});
 const csi=chk('si3');
 ok(!si.nopair&&!si.err,'a worked example holds two pills of one saboteur on the Imprints page, '+J(si.nopair||si.err?si:[si.who,si.pair]));
 ok(si.one&&si.one.kind==='addr'&&si.one.i===si.pair[0],'one pill pressed reads that address, '+J(si.one));
 csi(si.two&&si.two.kind!=='addr'&&si.holds,'two pressed read the pattern that holds both, '+J(si.two));
 ok(si.read>0,'and the Insight reading has words in it, '+si.read);
 /* SR2, a guard that was already true: the picks are what the release runs */
 ok(!!si.pair&&J(si.take)===J(si.pair.slice().sort()),'both picks are what the release beside the bank would run, '+J(si.take));
 /* Imprints round 11 (rule 197) re-ruled the typed field into the hash-mark Speed slider (gate imprints11), so the expectation reads the ruled control: a range that opens on one. */
 ok(si.sr3&&si.sr3.type==='range'&&+si.sr3.v===1,'the release beside the bank has a speed slider that opens on one, '+J(si.sr3));
 ok(si.back&&si.back.kind==='addr'&&si.back.i===si.pair[0],'taking one out reads the one still lit, '+J(si.back));
 ok(si.none==null,'and taking the last out puts the reading down, '+J(si.none));

 }catch(e){FAIL++; console.log('  FAIL the gate threw: '+e.stack);}
 ok(errs.length===0,'no page errors, '+errs.join(' | '));
 await browser.close();
 console.log('\n===== '+PASS+' passed, '+FAIL+' failed, '+XF+' expected red =====');
 process.exit(FAIL?1:0);})();
