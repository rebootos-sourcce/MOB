/* THE PAGE POP-UPS' OWN GATE, 25 December (ui/pagepop.js). His words: "Each of
   these pages is supposed to have a pop-up that explains what you're supposed
   to do on each page."

   Real Chromium at 1600 and 390: every page on the bar, plus Quick and Games,
   opens one card of three pictured steps on the first visit each time the app
   opens, until turned off for that page; the card is the decided
   shape and moves nothing behind it; X, Escape and Got it close it; the top bar
   circle brings it back and Show me opens the screen guide; the Screen guides
   switch turns it all off; Settings lists a switch a page; it never opens over a release, safety text, the
   microphone, a sheet or the first tutorial, and then waits for a later visit.
   The page list is read off TABDEF at run time. Run from the repo root.
   SHOTS=dir writes one picture per width. */
const {chromium}=require('playwright');
const path=require('path');
const APP=path.resolve(process.env.ATUNED_FILE||'source.html');
let pass=0, fail=0;
const ok=(c,m)=>{ if(c)pass++; else{fail++; console.log('  FAIL '+m);} };
const booted=p=>p.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:30000});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 for(const [W,H] of [[1600,1000],[390,844]]){
  console.log('\n=== '+W+' ===');
  const cx=await b.newContext({viewport:{width:W,height:H}});
  const p=await cx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
  const wait=ms=>p.waitForTimeout(ms);
  const up=()=>p.evaluate(()=>!!document.getElementById('pgpop'));
  const go=async k=>{ await p.evaluate(k=>{ setTab(k); render(); },k); await wait(1000); };
  /* the quiet way in the other gates use: under dev=1 alone, no card */
  await p.goto('file://'+APP+'?dev=1'); await booted(p); await p.evaluate(()=>loadP(3));
  await go(2); ok(!(await up()), 'dev=1 without pops=1 opens no card');
  await p.goto('file://'+APP+'?dev=1&pops=1'); await booted(p);
  ok(await p.evaluate(()=>typeof pagePopSeenAll==='function'), 'pagePopSeenAll exists');
  if(!(await p.evaluate(()=>typeof pagePopSeenAll==='function'))){ await cx.close(); continue; }
  await p.evaluate(()=>{ loadP(3); });
  await wait(1000);
  if(await up())await p.click('#pgpop [data-ppok]');
  const fresh=()=>p.evaluate(()=>{ devSet('pagepopoff',{}); PP.mem={}; PP.off={}; });
  const shut=async()=>{ if(await up())await p.click('#pgpop [data-ppok]'); };
  const away=async()=>{ await p.evaluate(()=>{ setTab(TAB.SETTINGS); render(); }); await wait(300); };
  await fresh();
  const pages=await p.evaluate(()=>TABDEF.filter(d=>d.k!==TAB.REFLECT&&d.k!==TAB.IMPRINTS).map(d=>[d.k,d.nm])
   .concat([[TAB.REFLECT,'Journal'],[TAB.QUICK,'Quick'],[TAB.GAMES,'Games']]));
  await away(); await wait(600);
  ok(!(await up()), 'Settings has no card');
  const still=()=>p.evaluate(()=>['.top','#stage','#cv','#srcface','#lcol','#rcol'].map(q=>{const e=document.querySelector(q); if(!e)return ''; const r=e.getBoundingClientRect(); return [r.x,r.y,r.width,r.height].map(Math.round).join();}).join('|'));
  let how=0;
  for(const [k,nm] of pages){
   await go(k);
   const shown=await up(); ok(shown, nm+': first visit opens its card');
   if(!shown)continue;
   const g=await p.evaluate(()=>{ const q=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)], c=q('#pgpop .pp-card'), r=c.getBoundingClientRect(), cs=getComputedStyle(c);
    const h=s=>{const e=q(s); return e?e.getBoundingClientRect().height:0;};
    return {l:r.left, rt:innerWidth-r.right, t:r.top, bt:innerHeight-r.bottom, w:r.width, rad:cs.borderTopLeftRadius, pad:cs.paddingLeft,
     ring:q('#pgpop .pp-ring').getBoundingClientRect().width, okh:h('#pgpop [data-ppok]'), off:h('#pgpop [data-ppoff]'), x:h('#pgpop .pp-x'),
     why:q('#pgpop .pp-why').textContent.trim(), steps:all('#pgpop .pp-steps li').length,
     pics:all('#pgpop .pp-steps li svg.pp-pic').filter(e=>e.getBoundingClientRect().height>=60).length,
     marks:all('#pgpop .pp-hl').length, side:c.scrollWidth-c.clientWidth, over:c.scrollHeight-c.clientHeight, text:c.textContent};});
   ok(g.w<=760.5&&g.l>=15.5&&g.rt>=15.5&&Math.abs(g.l-g.rt)<2&&Math.abs(g.t-g.bt)<3&&g.side<2, nm+': centred, inside the window '+JSON.stringify([g.l,g.rt,g.t,g.bt,g.w,g.side]));
   ok(g.rad==='22px'&&g.pad==='24px'&&Math.round(g.ring)===64, nm+': radius 22, padding 24, icon in a 64 ring');
   ok(g.okh>=44&&g.off>=44&&g.x>=44, nm+': 44 px controls');
   ok(g.why.length>20&&g.steps===3&&g.pics===3, nm+': a why line and three steps with a picture each '+JSON.stringify([g.steps,g.pics]));
   ok(!/\u2014/.test(g.text)&&!/\bCQ\b(?! is how)/.test(g.text), nm+': no em dash, and the helper is SeaQ');
   /* the pictures are read off the screen, so a mark missing on a computer
      means a step names something that is not there */
   if(W>900){ ok(g.marks===3, nm+': all three steps mark something on the screen, '+g.marks); ok(g.over<2, nm+': fits without scrolling, '+g.over); }
   if(process.env.SHOTS&&(nm==='Story'||nm==='Body'))await p.screenshot({path:path.join(process.env.SHOTS,'pagepop-'+nm+'-'+W+'.png')});
   const a=await still();
   const way=how++%3;
   if(way===0)await p.click('#pgpop [data-ppok]'); else if(way===1)await p.click('#pgpop .pp-x'); else await p.keyboard.press('Escape');
   await wait(400);
   ok(!(await up()), nm+': '+['Got it','X','Escape'][way]+' closes it');
   ok(a===(await still()), nm+': nothing behind moved');
   await away(); await go(k); ok(!(await up()), nm+': a second visit opens nothing');}
  await go(15); ok(!(await up()), 'the Journal and Imprints are one entry');
  /* each time the app is opened, until turned off for that page */
  await p.reload(); await booted(p); await p.evaluate(()=>loadP(3)); await wait(900); await shut(); await away(); await p.evaluate(()=>{ PP.mem={}; }); await go(2);
  ok(await up(), 'it comes again the next time the app is opened');
  await p.click('#pgpop [data-ppoff]'); await wait(300);
  ok(!(await up()), 'Turn off for this page closes it');
  await p.reload(); await booted(p); await p.evaluate(()=>loadP(3)); await wait(900); await shut(); await away(); await go(2);
  ok(!(await up()), 'turned off stays off after a reload');
  await go(3); ok(await up(), 'another page still has its card'); await shut();
  /* the settings list */
  await away();
  await p.evaluate(()=>{ setTab(TAB.SETTINGS); render(); }); await wait(300);
  await p.click('#profbtn'); await wait(300); await p.click('[data-pms="display"]'); await wait(600);
  const list=await p.evaluate(()=>Object.keys(PP_PAGES).map(g=>{const e=document.getElementById('acpp-'+g); return e?e.getAttribute('aria-checked'):null;}));
  ok(list.every(x=>x!==null)&&list.filter(x=>x==='false').length===1, 'Settings lists a switch a page, one off '+JSON.stringify(list));
  ok(await p.evaluate(()=>!!document.getElementById('acguides')), 'and the one switch for all of them');
  if(process.env.SHOTS){ await p.evaluate(()=>document.getElementById('acguides').scrollIntoView({block:'start'})); await wait(300);
   await p.screenshot({path:path.join(process.env.SHOTS,'pagepop-settings-'+W+'.png')}); }
  await p.click('#acpp-field'); await wait(300);
  ok(await p.evaluate(()=>pagePopOn('field')&&document.getElementById('acpp-field').getAttribute('aria-checked')==='true'), 'the switch turns the page back on');
  await go(2); ok(await up(), 'and its card comes back');
  await shut();
  /* the circle brings it back, and Show me opens the screen guide */
  await p.click('#guidebtn'); await wait(400);
  ok(await up(), 'the top bar circle brings the card back');
  await p.click('#pgpop [data-ppshow]'); await wait(400);
  ok(!(await up())&&await p.evaluate(()=>GD.open), 'Show me shuts the card and opens the screen guide');
  await p.keyboard.press('Escape'); await wait(200);
  /* never over */
  const holds=[['a release','RUN.open=true','RUN.open=false'],['safety text','STV.safeSaid=true','STV.safeSaid=false'],
   ['SeaQ listening','ST_LISTEN=true','ST_LISTEN=false'],['SeaQ speaking','SRC_VOICE.el=new Audio()','SRC_VOICE.el=null'],
   ['the tutorial','TUT.open=true','TUT.open=false'],['sign in','LOGIN.open=true','LOGIN.open=false'],
   ['a sheet',"document.getElementById('sheet').hidden=false","document.getElementById('sheet').hidden=true"]];
  for(const [nm,on,off] of holds){
   await away(); await fresh(); await p.evaluate(on); await go(8);
   ok(!(await up()), 'never over '+nm);
   await p.evaluate(off); await away(); await go(8); ok(await up(), 'after '+nm+' it comes on a later visit');
   await shut();}
  await away(); await fresh(); await go(8);
  if(await up()){ await p.evaluate('ST_LISTEN=true'); await wait(900);
   ok(!(await up())&&!(await p.evaluate(()=>PP.mem.cone)), 'the microphone opening takes the card down, unseen'); await p.evaluate('ST_LISTEN=false'); }
  else ok(false,'no card to interrupt');
  await away(); await fresh(); await p.evaluate(()=>pagePopSeenAll()); await go(8);
  ok(!(await up()), 'pagePopSeenAll: no card anywhere');
  await away(); await fresh(); await p.evaluate(()=>guideSwitch(false)); await go(8);
  ok(!(await up()), 'Screen guides off: no card');
  await p.evaluate(()=>guideSwitch(true));
  await p.emulateMedia({reducedMotion:'reduce'}); await away(); await go(3);
  ok(await up()&&await p.evaluate(()=>getComputedStyle(document.getElementById('pgpop')).transitionDuration)==='0s', 'reduced motion: no transition');
  await p.emulateMedia({reducedMotion:'no-preference'});
  /* SAY BANK, 25 December, "that should also be added to the pop up". On the
     pages whose release takes a mark, and never a word nobody is hearing */
  const tail=' if you feel strong resistance and want to keep it in rotation.';
  const line=async(k,set)=>{ await p.evaluate(([k,set])=>{ window.SpeechRecognition=window.SpeechRecognition||function(){this.start=this.stop=this.abort=function(){};};
     devSet('pagepopoff',{}); PP.mem={}; PP.off={}; pagePopClose(true); CURP.demo=false; CURP.ui.voice=true; if(set)eval(set); setTab(TAB[k]); render(); pagePopOpen(true); },[k,set||'']);
    await wait(500); const t=await p.evaluate(()=>{ const e=document.querySelector('#pgpop .pp-bank'); return e?e.textContent:''; }); await shut(); return t; };
  const mine=await p.evaluate(()=>{ const id=CURP.id; return id; });
  await p.evaluate(()=>{ showOnly=function(){return false;}; });
  for(const k of ['REFLECT','ENERGY','QUICK']){
   ok(await line(k)==='Say bank'+tail, k+': the card says Say bank');
   ok(await line(k,'CURP.ui.voice=false')==='Tap the line'+tail, k+': Voice off, the card says tap');
   ok(await line(k,'REL_LV.denied=true')==='Tap the line'+tail, k+': a refused microphone, the card says tap');
   await p.evaluate(()=>{REL_LV.denied=false;});}
  ok(await line('RITUAL')==='', 'the Ritual card does not offer it');
  /* and the word is heard: a run that is reading a line, the word handed to the
     run's own ear, one mark in the bank pile and the bank sound */
  await p.evaluate(()=>{ CURP.ui.voice=true; setTab(TAB.FIELD); render(); });
  await p.mouse.click(5,5);
  const got=await p.evaluate(()=>{ relOpen(relRerunPick().slice(0,2)); if(!RUN.plan.length)relOpen(NODES.slice(0,40).map(n=>n.i)); relBegin();
    RUN.phase='run'; RUN.idx=0; RUN.pass=0; relStep(); REL_LV.cur={rid:RUN.id,idx:0,pass:0,at:-1e9,text:'a line'}; REL_LV.prev=null;
    const open=RUN.open&&Object.keys(RUN.heavy).length===0; SFX_ROW=null; relLvHeard('Bank.',0.95);
    const r={open, mark:RUN.heavy['0:0']||'', sound:SFX_ROW&&SFX_ROW.k}; relClose(); return r; });
  ok(got.open&&got.mark==='bank', 'bank said during a run marks the line '+JSON.stringify(got));
  ok(got.sound==='bank', 'and the bank sound answers it '+JSON.stringify(got));
  ok(errs.length===0, 'no page errors'+(errs.length?': '+errs.join(' | '):''));
  await cx.close();}
 await b.close();
 console.log('\n===== '+pass+' passed, '+fail+' failed =====');
 process.exit(fail?1:0);})();
