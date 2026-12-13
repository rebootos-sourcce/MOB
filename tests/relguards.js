/* ============================================================
   TWO GUARDS AROUND A RUNNING RELEASE. node tests/relguards.js

   The Release flagship plan of 3 December (R1.3 e and f, R3.8) found both by
   reading, and this is them reproduced in a real Chromium:

     e  Quiet does not still the release. Quiet (body.quiet, the person's
        own switch, ui/account.js) and the in-app reduced motion switch
        (body.rm) stop every breathing surface in the shell (shell/head.html
        holds each one to them), and the release's background wash, .rel-far,
        kept breathing: its own sheet (ui/release.js relCss) answers only the
        operating system's prefers-reduced-motion and nothing reads rbStill.
     f  The ritual reminder can open over a release. remindQuiet (ui/remind.js)
        stands down for a modal, and the release card sets no aria-modal, so
        the once-a-day pop-up could land in the middle of a run.
     h  In Audiobook the next line is drawn before its voice is asked for
        (relStep calls relRender and then relSay), so the highlight leads the
        narration by the whole fetch. Held here as expected red, because its
        fix (plan R4.1) sits in relStep, which Quick Release is rewriting.

   Both fail on main bf85d3f3, which is the instrument checked against a known
   bad case: the wash's animation reads rel-far's own keyframes under Quiet,
   and remindQuiet answers false with the card open. Both are fixed outside
   ui/release.js (a rule in shell/head.html and one line in ui/remind.js),
   because Quick Release is rewriting release.js's sheet in an open branch.
   ============================================================ */
const path=require('path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c){PASS++; console.log('  ok   '+m);} else {FAIL++; console.log('  FAIL '+m);}};
/* expected red, tests/engine.js's shape: counted as a pass while it is red,
   and a failure the moment it goes green, so a fix cannot land unnoticed */
let XF=0;
const xf=(c,m)=>{if(c){FAIL++; console.log('  FAIL expected red went green, remove the xf: '+m);}
 else {PASS++; XF++; console.log('  red  expected: '+m);}};
const booted=async p=>{
 try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});}catch(e){}
 try{await p.waitForTimeout(600);
  await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});
  await p.waitForTimeout(120);}catch(e){}};
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(browser);
 try{
  for(const [w,h] of [[1600,1000],[390,844]]){
   console.log('\n=== at '+w+' ===');
   const pg=await browser.newPage({viewport:{width:w,height:h}});
   const err=[]; pg.on('pageerror',e=>err.push(e.message));
   await pg.goto(FILE,{waitUntil:'load'}); await booted(pg);
   const r=await pg.evaluate(async()=>{
    const wait=ms=>new Promise(x=>setTimeout(x,ms)), o={};
    loadP(0); CHARGES.forEach(c=>{S.charge[c]=7;}); setTab(TAB.FIELD); render();
    relPick(compute().carrying.slice(0,2).map(n=>n.i)); await wait(120);
    document.getElementById('relgo').click(); clearTimeout(RUN.timer);
    RUN.phase='run'; RUN.idx=0; RUN.pass=0; relRender(); await wait(150);
    const far=document.getElementById('relfar');
    o.far=!!far;
    const anim=()=>far?getComputedStyle(far).animationName:'';
    o.moving=anim();
    /* e: the person's own Quiet, and the in-app reduced motion switch */
    document.body.classList.add('quiet'); await wait(60); o.quiet=anim();
    document.body.classList.remove('quiet');
    document.body.classList.add('rm'); await wait(60); o.rm=anim();
    document.body.classList.remove('rm'); await wait(60); o.back=anim();
    /* f: the reminder with the card open, and with it closed. Read as the
       person's own record outside the dev route, because remindQuiet already
       stands down for a roster person and for ?dev=1, and either would make
       both answers true and the check say nothing. Put back afterwards. */
    const dev=DEV_SKIP, who=S.who; DEV_SKIP=false; S.who=0;
    o.open=RUN.open; o.remindOpen=(typeof remindQuiet==='function')?remindQuiet():'absent';
    relClose(); await wait(80);
    o.closed=RUN.open; o.remindClosed=(typeof remindQuiet==='function')?remindQuiet():'absent';
    DEV_SKIP=dev; S.who=who;
    return o;});
   ok(r.far&&r.moving&&r.moving!=='none','at '+w+', the wash breathes while a release runs, '+JSON.stringify(r.moving));
   ok(r.quiet==='none','at '+w+', Quiet stills the release\'s wash (R1.3 e), '+JSON.stringify(r.quiet));
   ok(r.rm==='none','at '+w+', and so does the in-app reduced motion switch, '+JSON.stringify(r.rm));
   ok(r.back===r.moving,'at '+w+', and taking Quiet off lets it breathe again, '+JSON.stringify(r.back));
   ok(r.open===true&&r.remindOpen===true,'at '+w+', the ritual reminder stands down while a release is open (R1.3 f), '+JSON.stringify(r.remindOpen));
   ok(r.closed===false&&r.remindClosed===false,'at '+w+', and only while it is open: closed, the reminder may come, '+JSON.stringify(r.remindClosed));
   /* h, EXPECTED RED: in Audiobook the next line is drawn before its voice
      is even asked for (relStep calls relRender, then relSay), so the
      highlight leads the narration by the whole network fetch. The fix,
      plan R4.1, moves the highlight to the audio's own start and sits in
      relStep, which Quick Release is rewriting tonight, so it is held here as
      expected red: the day it is fixed this line fails and says to drop it. */
   const ord=await pg.evaluate(async()=>{
    const wait=ms=>new Promise(x=>setTimeout(x,ms)), log=[];
    loadP(0); CHARGES.forEach(c=>{S.charge[c]=7;});
    relPick(compute().carrying.slice(0,2).map(n=>n.i)); await wait(120);
    document.getElementById('relgo').click(); clearTimeout(RUN.timer);
    RUN.phase='run'; RUN.idx=0; RUN.pass=0;
    const keep={say:relSay, render:relRender, voice:relVoiceOn, listen:relListenMode};
    relVoiceOn=()=>true; relListenMode=()=>true;
    relSay=function(){log.push('say'); return true;};
    relRender=function(){log.push('render'); return keep.render.apply(this,arguments);};
    try{relStep();}finally{relSay=keep.say; relRender=keep.render; relVoiceOn=keep.voice; relListenMode=keep.listen;}
    clearTimeout(RUN.timer); relClose();
    return log;});
   xf(ord.indexOf('say')>=0&&ord.indexOf('say')<ord.indexOf('render'),
    'at '+w+', in Audiobook a line is not drawn before its voice is asked for (R1.3 h), '+JSON.stringify(ord));
   ok(err.length===0,'at '+w+', no page errors, '+err.join(' | '));
   await pg.close();}
 }catch(e){FAIL++; console.log('  FAIL the gate threw: '+e.stack);}
 await browser.close();
 console.log('\n===== '+PASS+' passed, '+FAIL+' failed, '+XF+' expected red =====');
 process.exit(FAIL?1:0);})();
