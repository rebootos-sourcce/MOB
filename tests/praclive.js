/* ============================================================
   PRACTITIONER SHARING, END TO END. ROS=<reboot-os checkout> node tests/praclive.js

   Round PS, 26 November, wired for real: the reboot-os Worker (its own
   test/serve.mjs, the real routes over the real migrations on an in-memory
   database) and this build served over http, a practitioner and a client in
   two separate browser profiles, walked by pressing. P1 a link, C1 the yes
   with Body on, P3 and P4 the roster and the client by key, P5 and C3 a
   ritual sent and taken through the client's own writer (ritStartPlan), C2
   Body switched off and gone from the server's answer, C4 a disconnect that
   both sides read.

   It needs the server, which lives in the other repository, so it is not in
   CLAUDE.md's every-commit list: with ROS unset it says so and stops. The
   Worker side has its own gate, reboot-os atuned/server/test/prac.test.mjs.
   Run from the repo root with NODE_PATH at a playwright install.
   ============================================================ */
const path=require('path'), fs=require('fs'), http=require('http'), {spawn}=require('child_process');
const ROS=process.env.ROS;
if(!ROS||!fs.existsSync(path.join(ROS,'atuned/server/test/serve.mjs'))){
 console.log('NOT RUN: set ROS to a reboot-os checkout that has atuned/server/src/prac.js'); process.exit(0);}
const OUT=process.env.OUT||fs.mkdtempSync(path.join(require('os').tmpdir(),'praclive-'));
const API_PORT=8799, APP_PORT=8798;
const {chromium}=require('playwright');
const API='http://127.0.0.1:'+API_PORT, APP='http://localhost:'+APP_PORT+'/source.html?dev=1';
let P=0,F=0; const ok=(c,m)=>{if(c){P++;console.log('  ok   '+m);}else{F++;console.log('  FAIL '+m);}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function open(b,email){
 const ctx=await b.newContext({viewport:{width:1600,height:1000}});
 const pg=await ctx.newPage();
 const errs=[]; pg.on('pageerror',e=>errs.push(String(e)));
 await pg.goto(APP,{waitUntil:'load'});
 await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000}).catch(()=>{});
 await wait(800);
 const r=await pg.evaluate(async([api,email])=>{
  AUTH_API=api; try{sheetShut();loginClose&&loginClose();}catch(e){}
  const r=await authCall('POST','/v1/auth/signup',{email,password:'eight chars!'});
  if(r.ok)authKeep({token:r.body.token,email,accountId:r.body.account.id});
  return {ok:r.ok,status:r.status};},[API,email]);
 return {pg,errs,r};
}
function serve(){
 const file=path.resolve(process.env.ATUNED_FILE||'source.html');
 return new Promise(r=>{const srv=http.createServer((q,res)=>{
  if(!/^\/source\.html/.test(q.url)){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'content-type':'text/html; charset=utf-8'}); fs.createReadStream(file).pipe(res);}).listen(APP_PORT,'127.0.0.1',()=>r(srv));});}
function worker(){
 return new Promise((r,j)=>{const p=spawn(process.execPath,['test/serve.mjs',String(API_PORT)],{cwd:path.join(ROS,'atuned/server')});
  p.stdout.on('data',d=>{if(/listening/.test(String(d)))r(p);}); p.on('exit',c=>j(new Error('the Worker exited '+c)));});}
(async()=>{
 const srv=await serve(), wk=await worker();
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(b);
 const pr=await open(b,'dana@example.invalid'), cl=await open(b,'wren@example.invalid');
 ok(pr.r.ok&&cl.r.ok,'both sign up against the real Worker '+JSON.stringify([pr.r,cl.r]));

 console.log('P1: the practitioner makes a link');
 await pr.pg.evaluate(()=>{pracSwitch(true); setTab(TAB.PRACTITIONER); render&&render(); renderPrac();});
 await wait(900);
 /* round [Phase 1]: P1 and P2 moved off their own rail cards into a sheet
    the Clients heading's own Invite button opens */
 await pr.pg.click('[data-pr="invite"]'); await wait(400);
 await pr.pg.fill('#pllabel','Dana Okafor');
 await pr.pg.click('#plinvform button[type=submit]'); await wait(900);
 const link=await pr.pg.inputValue('#pllink').catch(()=>'');
 ok(/#prac=[A-Za-z0-9_-]{40,}$/.test(link),'a one-time link is shown: '+link.slice(0,60)+'...');
 const p2=await pr.pg.evaluate(()=>document.querySelector('#sheet-card').innerText);
 ok(/Pending/.test(p2)&&/Not used yet/.test(p2),'P2: Pending lists the open link, in the same sheet');
 await pr.pg.screenshot({path:OUT+'/p1-invite.png'});
 /* and closed the way a person closes it, because P1 and P2 moved from rail
    cards into this sheet at round [Phase 1] and the sheet stood over the
    roster: P3's press on the client row landed on #sheet instead */
 await pr.pg.keyboard.press('Escape'); await wait(200);

 console.log('C1: the client opens the link and answers');
 const tok=link.split('#prac=')[1];
 await cl.pg.evaluate(async(t)=>{history.replaceState(null,'',location.pathname+location.search+'#prac='+t); await pracLiveBoot();},tok);
 await wait(900);
 const sheet=await cl.pg.evaluate(()=>{const c=document.getElementById('sheet-card');return {shown:!document.getElementById('sheet').hidden, t:c?c.innerText:''};});
 ok(sheet.shown&&/Dana Okafor asks to see your record/i.test(sheet.t),'the accept sheet names the practitioner');
 ok(/always shared/.test(sheet.t),'Summary is fixed');
 const offs=await cl.pg.evaluate(()=>[...document.querySelectorAll('#sheet-card [data-plc1s]')].map(b=>b.getAttribute('aria-checked')));
 ok(offs.join()==='false,false','Body and Field start off: '+offs);
 ok(!/#prac=/.test(await cl.pg.evaluate(()=>location.href)),'the link is cleared from the address bar');
 await cl.pg.screenshot({path:OUT+'/c1-accept.png'});
 await cl.pg.click('#sheet-card [data-plc1s="body"]'); await wait(200);
 await cl.pg.click('#sheet-card [data-plc1="yes"]');
 /* WAITS ON THE ANSWER, NOT ON A CLOCK. Accept is three round trips in a
    row (accept, then pracMineRead, then pracPublish), and on 4 December the
    accept answered 200 and said Connected while PL.mine was still read
    empty at the old fixed 1500ms: the snapshot PUT landed about seven
    seconds after the accept on a 9MB build. A clock that short failed a
    flow that worked; a clock long enough would hide one that hangs. */
 await cl.pg.waitForFunction(()=>PL.mine&&PL.mine.grants.length&&PL.pubAt>0,null,{timeout:20000}).catch(()=>{});
 const st=await cl.pg.evaluate(()=>({mine:PL.mine&&PL.mine.grants.map(g=>[g.status,g.sight]), own:ritOwn(), pub:PL.pubAt}));
 ok(st.mine&&st.mine[0][0]==='active'&&st.mine[0][1].body===true&&st.mine[0][1].field===false,'C1: live with Summary and Body '+JSON.stringify(st.mine));
 ok(st.pub>0,'the client device published its snapshot (own record '+st.own+')');

 console.log('P3, P4: the practitioner sees the client by key, the figure from the shared Body, Field not shared');
 await pr.pg.evaluate(async()=>{await pracLiveRead(); renderPrac();}); await wait(500);
 const row=await pr.pg.evaluate(()=>{const e=document.querySelector('[data-plo]');return e?e.innerText:'';});
 /* CHANGED 25 December: the row leads with the coherence number now */
 ok(/Client [A-Z0-9]{6}/.test(row)&&/Summary/.test(row)&&/Body/.test(row),'P3: the row is a key with the grant level: '+row.replace(/\n/g,' | '));
 ok(!/wren@/i.test(await pr.pg.evaluate(()=>document.body.innerText)),'the client\'s email appears nowhere on the practitioner page');
 await pr.pg.screenshot({path:OUT+'/p3-roster.png'});
 await pr.pg.click('[data-plo]'); await wait(1200);
 /* P4, round [Phase 1]: the Summary/Body/Field tab switcher and plRingCard/
    plBodyCard this used to read (#prmid) are gone; the centre is the name
    and the body figure now, built off the shared Body (plCentreData,
    ui/praclive.js), found by selector rather than by a tab press, the way
    every other check in this file was already told to move. */
 const centre=await pr.pg.evaluate(()=>{
  /* CHANGED 25 December: the name is at the head of the right rail and the
     centre is the body alone */
  const h2=document.querySelector('#prrail .pr-head .ins-nm'), cv=document.querySelector('#prbody canvas#bmcv');
  return {h2:h2?h2.textContent:'', cv:!!cv, w:cv?cv.width:0, h:cv?cv.height:0};});
 ok(!!centre.h2&&centre.cv&&centre.w>50&&centre.h>20,
  'P4: the centre draws a named figure off the shared Body, '+JSON.stringify(centre));
 await pr.pg.screenshot({path:OUT+'/p4-figure.png'});
 /* and again at 390, where the figure drops to one view with a Front/Back
    toggle rather than drawing both at a width that has no room for them */
 await pr.pg.setViewportSize({width:390,height:844}); await wait(400);
 const reduced=await pr.pg.evaluate(()=>{
  const cv=document.querySelector('#prbody canvas#bmcv'), face=document.querySelector('#prac .pr-face');
  return {cv:!!cv, w:cv?cv.width:0, faceShown:!!face&&getComputedStyle(face).display!=='none',
   pills:face?face.querySelectorAll('button').length:0};});
 ok(reduced.cv&&reduced.w>50&&reduced.faceShown&&reduced.pills===2,
  'P4 at 390: the figure is still drawn, reduced to one view with its Front/Back toggle, '+JSON.stringify(reduced));
 await pr.pg.screenshot({path:OUT+'/p4-figure-390.png'});
 await pr.pg.setViewportSize({width:1600,height:1000}); await wait(400);
 /* Field was left off in C1 below, so What is running reads the one value
    CLAUDE.md's symbol-first rule asks for rather than a sentence, and the
    top addresses at or above the display line, since that much is read
    off the shared Body even with Field off. */
 const run=await pr.pg.evaluate(()=>document.querySelector('#prrun').innerText);
 ok(/Field, not shared/.test(run),'P4: What is running reads "Field, not shared" since Field is off, got "'+run.slice(0,160)+'"');
 await pr.pg.screenshot({path:OUT+'/p4-run.png'});

 /* 25 December: the Body page's renderer, fed with what the client shared and
    nothing else, and the practitioner's own numbers untouched */
 await pr.pg.setViewportSize({width:1600,height:1000}); await wait(900);
 try{
  /* the client carries some charge, and publishes it */
  await cl.pg.evaluate(async()=>{S.charge[CHARGES[0]]=8; S.charge[CHARGES[1]]=6; compute(); await pracPublish(true);}); await wait(1500);
  await pr.pg.evaluate(async()=>{await pracLiveRead(); await plOpen(PL.sel);}); await wait(1200);
  const hero=await pr.pg.evaluate(()=>{const host=document.getElementById('prbody');
   const mine=()=>JSON.stringify([W.map(n=>n.sq),S.charge,S.who]); const was=mine();
   const top=plLiveCarry(PL.sel).slice().sort((a,b)=>b.sq-a.sq)[0];
   let drawn=null; if(top)pracBodyBorrow(()=>{drawn=BY[top.i].sq;});
   return {own:!!host&&BM.host===host&&!!BM.raf, pills:document.querySelectorAll('#prbody [data-bmseatp]').length,
    drawn, want:top?top.sq:0, sabs:PB?PB.r.sabs.length:-1, same:was===mine()};});
  ok(hero.own&&hero.pills===7&&hero.want>0&&hero.drawn===hero.want&&hero.sabs===0&&hero.same,
   'a real client\'s body is the Body page\'s drawing of their shared charges, and the practitioner\'s own are untouched: '+JSON.stringify(hero));
  await pr.pg.screenshot({path:OUT+'/live-body.png'});
 }catch(e){ok(false,'the live body did not run: '+String(e.message).split('\n')[0]);}

 console.log('P5, C3: rituals put on the wheel and sent, then accepted through the client\'s own writer');
 /* CHANGED 25 December: the New ritual form is replaced by the wheel the owner
    approved. Each thing on it is one proposal, sent in wheel order. */
 let k='', band='';
 try{
  await pr.pg.click('[data-predit]',{timeout:4000}); await wait(1200);
  const none=await pr.pg.evaluate(()=>({tabs:document.querySelectorAll('[data-prkind]').length,
   rel:document.querySelectorAll('#prac .pr-slot.pr-rel').length, time:!!document.querySelector('[data-prtime]')}));
  ok(none.tabs===0&&none.rel===0&&!none.time,'a live client has no release order and no time of day, the server carries neither: '+JSON.stringify(none));
  const two=await pr.pg.evaluate(()=>[...document.querySelectorAll('[data-prcard]')].slice(0,2).map(e=>e.getAttribute('data-prcard')));
  k=two[0]; band=await pr.pg.evaluate(k=>pracCards(pracPerson(pracOpenId()),'rit').filter(c=>c.v===k)[0].b,k);
  for(const c of two){await pr.pg.click('[data-prcard="'+c+'"]'); await wait(150);}
  /* Monday and Wednesday: the other five off */
  for(const d of [1,3,4,5,6]){await pr.pg.click('[data-prday="'+d+'"]'); await wait(80);}
  await pr.pg.fill('#prmsg','Ten minutes before you go in.');
  await pr.pg.screenshot({path:OUT+'/p5-wheel.png'});
  await pr.pg.click('[data-prsend]'); await wait(2500);
  const sent=await pr.pg.evaluate(()=>({t:document.querySelector('#prrail').innerText,
   w:document.querySelectorAll('#prrail [data-plw]').length, left:document.querySelectorAll('#prac button.pr-slot').length}));
  ok(/Sent/.test(sent.t)&&sent.w===2&&sent.left===0,'P5: both sent, listed with Withdraw, and off the wheel: '+JSON.stringify([sent.w,sent.left]));
  await pr.pg.screenshot({path:OUT+'/p5-sent.png'});
 }catch(e){ok(false,'P5 did not run: '+String(e.message).split('\n')[0]);}
 const before=await cl.pg.evaluate(()=>(CURP.practice&&CURP.practice.plans||[]).length);
 await cl.pg.evaluate(async()=>{await pracMineRead(); setTab(TAB.RITUAL); render&&render();}); await wait(1200);
 const sug=await cl.pg.evaluate(()=>{const e=document.querySelector('[data-plra]');return e?e.closest('li').innerText:'';});
 ok(/From Dana Okafor/.test(sug)&&/Ten minutes before you go in/.test(sug),'C3: the suggestion row names who sent it and why');
 await cl.pg.screenshot({path:OUT+'/c3-suggested.png'});
 await cl.pg.click('[data-plra]',{timeout:4000}).catch(()=>{}); await wait(1500);
 const after=await cl.pg.evaluate(([k,band])=>({n:(CURP.practice&&CURP.practice.plans||[]).length, has:!!(CURP.practice&&CURP.practice.plans||[]).some(p=>p.steps.join()===k&&p.band===band&&String(p.on)==='0,2'), left:((PL.mine&&PL.mine.proposals)||[]).length}),[k,band]);
 ok(after.n===before+1&&after.has,'C3: the ritual is on the client\'s own record, through ritStartPlan '+JSON.stringify(after));
 ok(after.left===1,'and it leaves the suggestions, the second still waiting: '+after.left);
 await pr.pg.evaluate(async()=>{const g=PL.sel; await plOpen(g); renderPrac();}); await wait(800);
 ok(/Accepted/.test(await pr.pg.evaluate(()=>document.querySelector('#prrail').innerText)),'the practitioner reads Accepted');

 console.log('Field on: days off the client\'s own rituals, nothing unanswered, the many view');
 try{
  /* the ritual is moved to six days ago and yesterday is marked done, through
     the record's own shapes */
  await cl.pg.evaluate(async()=>{const t=ritToday0(), p=CURP.practice.plans[CURP.practice.plans.length-1];
   p.from=ritDayIso(t-6); p.on=null; CURP.rituals=(CURP.rituals||[]).filter(e=>pracDay(e.t)>=t);
   CURP.rituals.push(ritEntryOf({t:ritDayIso(t-1),steps:p.steps,done:true}));
   ACC_OPEN='privacy'; setTab(TAB.SETTINGS); renderAccount();});
  await wait(600);
  await cl.pg.click('[data-plsw$=":field"]'); await wait(2500);
  await pr.pg.evaluate(async()=>{PRAC_EDIT=false; await pracLiveRead(); await plOpen(PL.sel);}); await wait(1200);
  const acc=await pr.pg.evaluate(()=>({v:[...document.querySelectorAll('#prrun .pr-acct b')].map(b=>b.textContent),
   row:(document.querySelector('#prlist [data-plo] .pr-cst')||{}).textContent||'',
   field:PL.snap[PL.sel].snap.field}));
  const end=await pr.pg.evaluate(()=>{const c=[...document.querySelectorAll('#prrun .pr-day')]; const l=c[c.length-1];
   return l?{n:l.textContent,cls:l.className,today:String(new Date().getDate())}:null;});
  ok(end&&end.n===end.today&&/st-scheduled/.test(end.cls),'a real client\'s window ends today, not marked yet: '+JSON.stringify(end));
  ok(JSON.stringify(acc.v)==='["1","1","4"]','streak 1, kept 1, missed 4, counted off the rituals the client runs: '+JSON.stringify(acc.v));
  ok(acc.row==='practised yesterday','the list says so too, got "'+acc.row+'"');
  ok(acc.field.loop.unanswered===0&&!acc.field.loop.declined.length&&acc.field.loop.patterns.every(x=>x.state==='confirmed'),
   'no unanswered or declined pattern left the client\'s device');
  await pr.pg.screenshot({path:OUT+'/live-person.png'});
  await pr.pg.click('#prlist [data-prtick^="g:"]'); await pr.pg.click('#prlist [data-prtick^="ex:"]'); await wait(400);
  const many=await pr.pg.evaluate(()=>({rows:document.querySelectorAll('.pr-many tbody tr').length,
   line:!!document.getElementById('prline'), send:!!document.querySelector('[data-prlinesend]')}));
  ok(many.rows===2&&!many.line&&!many.send,'a live client in the many view, with no line to many: '+JSON.stringify(many));
  await pr.pg.screenshot({path:OUT+'/live-many.png'});
  await pr.pg.click('#prlist [data-prtick^="g:"]'); await pr.pg.click('#prlist [data-prtick^="ex:"]'); await wait(300);
 }catch(e){ok(false,'Field on did not run: '+String(e.message).split('\n')[0]);}

 console.log('C2: the client turns Body off, and the practitioner loses it at once');
 await cl.pg.evaluate(()=>{ACC_OPEN='privacy'; setTab(TAB.SETTINGS); render&&render(); renderAccount();}); await wait(800);
 const c2=await cl.pg.evaluate(()=>document.querySelector('#settings .ac-pane').innerText);
 ok(/Dana Okafor/.test(c2)&&/always shared/.test(c2)&&/Disconnect/.test(c2),'C2: the practitioner is listed with Summary fixed and Disconnect');
 await cl.pg.evaluate(()=>{const e=document.querySelector('[data-plsw]'); e&&e.scrollIntoView({block:'center'});}); await wait(300);
 await cl.pg.screenshot({path:OUT+'/c2-who.png'});
 await cl.pg.setViewportSize({width:390,height:844}); await wait(500);
 await cl.pg.evaluate(()=>{const e=document.querySelector('[data-plsw]'); e&&e.scrollIntoView({block:'center'});}); await wait(300);
 await cl.pg.screenshot({path:OUT+'/c2-who-390.png'});
 await cl.pg.setViewportSize({width:1600,height:1000}); await wait(400);
 await cl.pg.evaluate(()=>{ACC_OPEN='privacy'; setTab(TAB.SETTINGS); renderAccount();}); await wait(500);
 await cl.pg.click('[data-plsw$=":body"]'); await wait(1500);
 const snap=await pr.pg.evaluate(async()=>{const r=await plCall('GET','/v1/prac/grants/'+PL.sel+'/snapshot');return r.body;});
 ok(snap.grant.sight.body===false&&snap.snapshot.body===null&&!!snap.snapshot.sum,'the server answers Summary and no Body '+JSON.stringify(snap.grant.sight));

 console.log('C4: the client disconnects, and both sides read it');
 await cl.pg.click('#settings [data-plend]'); await wait(1500);
 const c4=await cl.pg.evaluate(()=>document.querySelector('#settings .ac-pane').innerText);
 ok(/was ended by you/.test(c4),'C4 client: the ended notice');
 await cl.pg.screenshot({path:OUT+'/c4-client.png'});
 await pr.pg.evaluate(async()=>{PL.sel=null; await pracLiveRead(); renderPrac();}); await wait(600);
 /* round [Phase 1]: a row carries one value and no sentence any more, so an
    ended connection reads "ended" on its own disabled row in the rail
    rather than the old explanatory paragraph (CLAUDE.md, "no third tier
    text"); found by selector on #prlist, not on #prac, which holds nothing
    once PL.sel is cleared. */
 const p4=await pr.pg.evaluate(()=>{
  const row=[].find.call(document.querySelectorAll('#prlist .pr-client[aria-disabled]'),r=>/Dana|Client/i.test(r.textContent));
  return row?row.textContent:'';});
 ok(/ended/i.test(p4),'C4 practitioner: the ended row reads "ended", got "'+p4+'"');
 await pr.pg.screenshot({path:OUT+'/c4-practitioner.png'});

 ok(!pr.errs.length&&!cl.errs.length,'no page errors '+JSON.stringify(pr.errs.concat(cl.errs)).slice(0,300));
 console.log('\n'+P+' passed, '+F+' failed');
 await b.close(); srv.close(); wk.kill(); console.log('pictures in '+OUT); process.exit(F?1:0);
})();
