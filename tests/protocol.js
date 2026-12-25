/* ============================================================
   THE PROTOCOL'S WAY OUT, GATED. node tests/protocol.js

   2 October, the owner: "when I click on a protocol, if I don't want to run
   it, give me the X so I can have the option of canceling. but also on the
   screen, make sure there's an end or stop." Held in his terms:

     1  the setup carries an X, labelled Cancel, 44 by 44, a ring, and
        pressing it closes with nothing started and nothing charged.
     2  there is a visible End, at least 44 by 44, on the opening and on the
        run, and so is Pause. The welcome carries Begin and the cross instead,
        and pressing the cross there leaves with nothing charged: one centred
        action a screen, "Begin, End session, End session, Done, Back to story"
        (docs/design/APPROVED_PAGES.md, Bottom action), and 4dfcf72bf took the
        End session link off the welcome on 21 December. They rendered blank at 0 by 0
        on the first two because the sheet that sizes the icon was only
        appended by the run phase.
     3  End charges only what was truly released, and says so. Pressed with
        three lines said out of a plan of eight, the meter grows by three, the
        addresses never reached are not written, and the card says "3 of 8".
     4  End at the very first line, before anything is said, charges nothing.
     5  End, or the next line, cuts a spoken line that is still loading and the
        page lives (24 December). Its blob address is let go once the load has
        settled and never before: Chromium 158 kills a page opened off disk
        otherwise, which stopped functional.js here for days.

   The gate is checked against the build from before the change (it fails
   there: the cross is absent, the buttons are 0 by 0 and the meter grows by
   the whole plan), which is the instrument checked against a known bad case.

   Called from tests/functional.js, and runnable alone.
   ============================================================ */
const path=require('path');

async function protocolGate(browser,FILE,ok,booted){
 console.log('\n=== a protocol can be cancelled before it runs and ended while it runs ===');
 for(const [w,h] of [[1600,1000],[390,844]]){
  const pg=await browser.newPage({viewport:{width:w,height:h}});
  const err=[]; pg.on('pageerror',e=>err.push(e.message));
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg);
  /* 21 December: the pop-up's open transition (head.html, rel-enter) is held still here so its card is measured where it settles, from functional.js too, where it read 43.1 mid way; relnight proves the transition itself */
  await pg.addStyleTag({content:'#rel.rel,#rel.rel *{animation:none!important}'});
  /* ---- 1. the cross on the setup ---- */
  const a=await pg.evaluate(async()=>{
   const wait=ms=>new Promise(r=>setTimeout(r,ms)), o={};
   loadP(0); CHARGES.forEach(c=>{S.charge[c]=7;}); setTab(TAB.FIELD); render();
   relPick(compute().carrying.slice(0,2).map(n=>n.i)); await wait(150);
   const x=document.getElementById('relx'); o.has=!!x;
   if(x){ const r=x.getBoundingClientRect();
    o.w=r.width; o.h=r.height; o.label=x.getAttribute('aria-label');
    o.ring=!!x.querySelector('svg circle')&&!x.querySelector('[fill="currentColor"]');
    o.inside=r.top>=document.getElementById('rel').firstElementChild.getBoundingClientRect().top&&r.right<=innerWidth; }
   o.u0=CURP.meter.unique.length; o.l0=CURP.meter.lines; o.c0=JSON.stringify(S.charge);
   o.phase=RUN.phase;
   if(x)x.click(); await wait(400); /* CHANGED 21 December: the close plays 200 ms first */
   o.open=RUN.open; o.after=RUN.phase; o.hidden=getComputedStyle(document.getElementById('rel')).display;
   o.u1=CURP.meter.unique.length; o.l1=CURP.meter.lines; o.c1=JSON.stringify(S.charge);
   o.said=(document.getElementById('status')||{}).textContent;
   return o;});
  ok(a.has&&a.w>=44&&a.h>=44&&a.label==='Cancel'&&a.ring&&a.phase==='idle',
   'at '+w+', the setup carries a ring X labelled Cancel at 44 by 44, '+JSON.stringify({w:a.w,h:a.h,label:a.label,ring:a.ring}));
  ok(a.open===false&&a.hidden==='none'&&a.u1===a.u0&&a.l1===a.l0&&a.c1===a.c0&&/Nothing was started and nothing was charged/.test(a.said),
   'at '+w+', pressing it closes with nothing started and nothing charged, and says so, '+JSON.stringify({open:a.open,u:[a.u0,a.u1],l:[a.l0,a.l1],said:a.said}));
  /* ---- 2. End and Pause on every phase ---- */
  const b=await pg.evaluate(async()=>{
   const wait=ms=>new Promise(r=>setTimeout(r,ms)), o={};
   loadP(0); CHARGES.forEach(c=>{S.charge[c]=7;});
   relPick(compute().carrying.slice(0,2).map(n=>n.i)); await wait(100);
   const read=ph=>{ const e=document.getElementById('relstop'), p=document.getElementById('relpause');
    const re=e&&e.getBoundingClientRect(), rp=p&&p.getBoundingClientRect();
    return {ph:RUN.phase, want:ph, end:!!e&&re.width>=44&&re.height>=44, endW:re&&re.width, endH:re&&re.height,
     endText:e&&e.textContent.trim(), pause:!!p&&rp.width>=44&&rp.height>=44,
     css:!!document.getElementById('rel-cr-css'), inView:!!e&&re.right<=innerWidth&&re.left>=0};};
   o.setup=RUN.phase;
   document.getElementById('relgo').click(); clearTimeout(RUN.timer); relRender();
   o.welcome=read('welcome');
   { const x=document.getElementById('relx'), g=document.getElementById('relbegin'), rx=x&&x.getBoundingClientRect(), rg=g&&g.getBoundingClientRect();
     o.wel={ph:RUN.phase, begin:!!rg&&rg.width>=44&&rg.height>=44, x:!!rx&&rx.width>=44&&rx.height>=44, xw:rx&&rx.width, xh:rx&&rx.height,
      label:x&&x.getAttribute('aria-label'), inView:!!rx&&rx.right<=innerWidth&&rx.left>=0&&rx.top>=0, u0:CURP.meter.unique.length, l0:CURP.meter.lines, log0:RUN.log.length};
     if(x)x.click(); await wait(400);
     o.wel.open=RUN.open; o.wel.after=RUN.phase; o.wel.hidden=getComputedStyle(document.getElementById('rel')).display;
     o.wel.u1=CURP.meter.unique.length; o.wel.l1=CURP.meter.lines; o.wel.log1=RUN.log.length;
     relPick(compute().carrying.slice(0,2).map(n=>n.i)); await wait(100);
     document.getElementById('relgo').click(); clearTimeout(RUN.timer); }
   RUN.phase='opening'; RUN.line=0; relRender(); o.opening=read('opening');
   RUN.phase='run'; RUN.idx=0; RUN.pass=0; relRender(); o.run=read('run');
   relClose();
   return o;});
  ok(b.welcome.ph==='welcome'&&!b.welcome.endText&&b.wel.begin&&b.wel.x&&b.wel.label==='Close'&&b.wel.inView,
   'at '+w+', the welcome carries Begin and a Close cross, both at least 44 by 44, and no End session, '+JSON.stringify([b.welcome.endText,b.wel]));
  ok(b.wel.open===false&&b.wel.after==='idle'&&b.wel.hidden==='none'&&b.wel.u1===b.wel.u0&&b.wel.l1===b.wel.l0&&b.wel.log1===b.wel.log0,
   'at '+w+', and pressing the cross on the welcome leaves, with nothing written and nothing charged, '+JSON.stringify(b.wel));
  for(const k of ['opening','run'])
   ok(b[k].ph===k&&b[k].end&&b[k].endText==='End session'&&b[k].pause&&b[k].css&&b[k].inView,
    'at '+w+', the '+k+' carries a visible End session (his words, round QQ) and a Pause, at least 44 by 44, '+JSON.stringify(b[k]));
  /* ---- 3 and 4. End charges what was released ---- */
  const c=await pg.evaluate(async()=>{
   const wait=ms=>new Promise(r=>setTimeout(r,ms)), o={};
   loadP(0); CHARGES.forEach(c=>{S.charge[c]=7;});
   relPick(compute().carrying.slice(0,2).map(n=>n.i)); await wait(100);
   o.planN=RUN.plan.length; o.addrs=RUN.queue.length;
   o.u0=CURP.meter.unique.length;
   document.getElementById('relgo').click(); await wait(60);
   document.getElementById('relbegin').click(); await wait(60);
   RUN.phase='run';RUN.line=0;RUN.idx=0;RUN.pass=0;relStep(); await wait(60); /* the comp's opening has no Skip button; this is its old handler */
   clearTimeout(RUN.timer);
   /* the very first line, nothing said: End closes and charges nothing */
   o.first={phase:RUN.phase, reach:relReach()};
   document.getElementById('relstop').click(); await wait(100);
   o.first.after=RUN.phase; o.first.open=RUN.open; o.first.u=CURP.meter.unique.length-o.u0;
   o.first.said=(document.getElementById('status')||{}).textContent;
   /* three lines said out of the plan: the first address, three channels */
   relPick(compute().carrying.slice(0,2).map(n=>n.i)); await wait(100);
   document.getElementById('relgo').click(); await wait(60);
   document.getElementById('relbegin').click(); await wait(60);
   RUN.phase='run';RUN.line=0;RUN.idx=0;RUN.pass=0;relStep(); await wait(60); /* the comp's opening has no Skip button; this is its old handler */
   clearTimeout(RUN.timer); RUN.idx=2; RUN.pass=1;
   o.mid={reach:relReach(), planN:RUN.plan.length, addrs:RUN.queue.length};
   const u1=CURP.meter.unique.length, l1=CURP.meter.lines, db=document.getElementById('relstop');
   db.click(); await wait(200);
   /* End lands on the rest first; the results, which carry the note, draw when it is over */
   RUN.settled=true; relRender(); await wait(60);
   o.mid.phase=RUN.phase; o.mid.u=CURP.meter.unique.length-u1; o.mid.lines=CURP.meter.lines-l1;
   o.mid.queue=RUN.queue.length; o.mid.log=RUN.log.length; o.mid.plan=RUN.plan.length;
   const nt=document.getElementById('relendnote'); o.mid.note=nt?nt.textContent:'';
   /* CHANGED 25 December: the note counts lines said, as the heading over it does, and not plan entries */
   o.mid.said3=RUN.tally.said+RUN.tally.put; o.mid.all=RUN.tally.of+RUN.tally.putOf;
   o.mid.said=(document.getElementById('status')||{}).textContent;
   relClose();
   return o;});
  ok(c.first.phase==='run'&&c.first.reach===0&&c.first.after==='idle'&&c.first.open===false&&c.first.u===0
   &&/Nothing was released and nothing was charged/.test(c.first.said),
   'at '+w+', End before a single line is said closes and charges nothing, and says so, '+JSON.stringify(c.first));
  ok(c.planN>3&&c.addrs===2&&c.mid.reach===3&&c.mid.phase==='done'&&c.mid.u===3&&c.mid.lines===3
   &&c.mid.queue===1&&c.mid.log===1&&c.mid.plan===3,
   'at '+w+', End with three of '+c.planN+' lines said charges three and writes the one address reached, '+JSON.stringify(c.mid));
  ok(new RegExp(c.mid.said3+' of '+c.mid.all+' lines were said').test(c.mid.note)&&/charged for 3 new lines, not for the whole plan/.test(c.mid.note)
   &&/never said, so they were not charged/.test(c.mid.note)&&/charged only for the lines you reached/.test(c.mid.said),
   'at '+w+', and the card says so in plain words, '+JSON.stringify([c.mid.note,c.mid.said]));
  ok(err.length===0,'at '+w+', no page errors, '+err.join(' | '));
  await pg.close();}
 await cutGate(browser,FILE,ok,booted);}

/* ---- 5. a spoken line cut off while it loads ---- */
async function cutGate(browser,FILE,ok,booted){
 let died=0, early=0, kept=0, cuts=0; const ends=[];
 for(let k=0;k<6;k++){
  const pg=await browser.newPage({viewport:{width:1600,height:1000}});
  let crash=false; pg.on('crash',()=>{crash=true;});
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg);
  const d=await pg.evaluate(async()=>{
   const wait=ms=>new Promise(r=>setTimeout(r,ms)), o={cuts:0,early:0,kept:0};
   const wav=()=>{ const n=16000, b=new DataView(new ArrayBuffer(44+n)), t=(at,s)=>[...s].forEach((c,i)=>b.setUint8(at+i,c.charCodeAt(0)));
    t(0,'RIFF'); b.setUint32(4,36+n,true); t(8,'WAVEfmt '); b.setUint32(16,16,true); b.setUint16(20,1,true); b.setUint16(22,1,true);
    b.setUint32(24,8000,true); b.setUint32(28,8000,true); b.setUint16(32,1,true); b.setUint16(34,8,true); t(36,'data'); b.setUint32(40,n,true);
    for(let i=0;i<n;i++)b.setUint8(44+i,128+20*Math.sin(i/5)); return new Blob([b.buffer],{type:'audio/wav'}); };
   const live={}, make=URL.createObjectURL.bind(URL), drop=URL.revokeObjectURL.bind(URL), A=window.Audio;
   URL.createObjectURL=b=>{ const u=make(b); live[u]=null; return u; };
   URL.revokeObjectURL=u=>{ if(u in live){ if(live[u]&&live[u].networkState===2)o.early++; delete live[u]; } drop(u); };
   window.Audio=function(u){ const a=new A(u); if(u in live)live[u]=a; return a; };
   window.authVoice=()=>Promise.resolve({ok:true,blob:wav()});
   for(let i=0;i<40;i++){
    speakStudio('line '+i,1,'list',()=>{},()=>{});
    await wait((i*7)%90); if(STUDIO.url)o.cuts++; speakStop(); await wait(15); }
   await wait(1500); o.kept=Object.keys(live).length;
   return o;}).catch(()=>null);
  if(crash||!d)died++; else { early+=d.early; kept+=d.kept; cuts+=d.cuts; }
  ends.push(crash?'crashed':d);
  await pg.close().catch(()=>{}); }
 ok(died===0,'a spoken line cut off while it loads never takes the page down, crashed on '+died+' of 6 pages, '+JSON.stringify(ends));
 ok(died===0&&cuts>=60&&early===0,'and no address is let go while its sound is still loading, '+JSON.stringify({cuts,early}));
 ok(died===0&&kept===0,'and every address is let go once its load has settled, still held '+kept);
}

module.exports={protocolGate,cutGate};

if(require.main===module){
 const {chromium}=require('playwright');
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 let PASS=0,FAIL=0;
 const ok=(c,m)=>{ if(c){PASS++; console.log('  ok   '+m);} else {FAIL++; console.log('  FAIL '+m);} };
 const booted=async p=>{
  try{ await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000}); }catch(e){}
  try{ await p.waitForTimeout(600);
   await p.evaluate(()=>{ if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose(); });
   await p.waitForTimeout(120); }catch(e){}};
 (async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
require('./net.js').guardBrowser(browser);
  try{ await protocolGate(browser,FILE,ok,booted); }
  catch(e){ FAIL++; console.log('  FAIL the gate threw: '+e.stack); }
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);})();}
