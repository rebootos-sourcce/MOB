/* THE PAGE POP-UPS' OWN GATE, 25 December (ui/pagepop.js). His words: "Each of
   these pages is supposed to have a pop-up that explains what you're supposed
   to do on each page."

   Real Chromium at 1600 and 390: every page on the bar, plus Quick and Games,
   opens one card on the first visit and never again; the card is the decided
   shape and moves nothing behind it; X, Escape and Got it close it; the top bar
   circle brings it back and Show me opens the screen guide; the Screen guides
   switch turns it all off; it never opens over a release, safety text, the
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
  await p.evaluate(()=>{ devSet('pagepop',{}); PP.mem={}; });
  const pages=await p.evaluate(()=>TABDEF.filter(d=>d.k!==TAB.REFLECT).map(d=>[d.k,d.nm]).concat([[TAB.QUICK,'Quick'],[TAB.GAMES,'Games']]));
  await p.evaluate(()=>{ setTab(TAB.SETTINGS); render(); }); await wait(900);
  ok(!(await up()), 'Settings has no card');
  const still=()=>p.evaluate(()=>['.top','#stage','#cv','#srcface','#lcol','#rcol'].map(q=>{const e=document.querySelector(q); if(!e)return ''; const r=e.getBoundingClientRect(); return [r.x,r.y,r.width,r.height].map(Math.round).join();}).join('|'));
  let how=0;
  for(const [k,nm] of pages){
   await go(k);
   const shown=await up(); ok(shown, nm+': first visit opens its card');
   if(!shown)continue;
   const g=await p.evaluate(()=>{ const q=s=>document.querySelector(s), c=q('#pgpop .pp-card'), r=c.getBoundingClientRect(), cs=getComputedStyle(c);
    const h=s=>{const e=q(s); return e?e.getBoundingClientRect().height:0;};
    return {l:r.left, rt:innerWidth-r.right, t:r.top, bt:innerHeight-r.bottom, w:r.width, rad:cs.borderTopLeftRadius, pad:cs.paddingLeft,
     ring:q('#pgpop .pp-ring').getBoundingClientRect().width, icon:!!q('#pgpop .pp-ring svg'), okh:h('#pgpop [data-ppok]'), x:h('#pgpop .pp-x'),
     show:q('#pgpop [data-ppshow]')?h('#pgpop [data-ppshow]'):null, pos:getComputedStyle(q('#pgpop')).position,
     text:q('#pgpop .pp-card').textContent, title:q('#pgpop h2').textContent.trim(), say:q('#pgpop .pp-say').textContent.trim()};});
   ok(g.pos==='fixed'&&g.w<=360.5&&g.l>=15.5&&g.rt>=15.5&&Math.abs(g.l-g.rt)<2&&Math.abs(g.t-g.bt)<3, nm+': centred, 360 at most, 16 aside '+JSON.stringify([g.l,g.rt,g.t,g.bt,g.w]));
   ok(g.rad==='22px'&&g.pad==='24px'&&Math.round(g.ring)===64&&g.icon, nm+': radius 22, padding 24, icon in a 64 ring');
   ok(g.okh>=44&&g.x>=44&&(g.show===null||g.show>=44), nm+': 44 px controls');
   ok(g.title&&g.say&&!/\u2014/.test(g.text), nm+': a name and one instruction, no em dash');
   const a=await still();
   const way=how++%3;
   if(way===0)await p.click('#pgpop [data-ppok]'); else if(way===1)await p.click('#pgpop .pp-x'); else await p.keyboard.press('Escape');
   await wait(400);
   ok(!(await up()), nm+': '+['Got it','X','Escape'][way]+' closes it');
   ok(a===(await still()), nm+': nothing behind moved');
   await p.evaluate(()=>{ setTab(TAB.SETTINGS); render(); }); await wait(300);
   await go(k); ok(!(await up()), nm+': a second visit opens nothing');}
  await p.evaluate(()=>{ setTab(TAB.STORY); STV.dash=true; stRender(); render(); }); await wait(900);
  ok(!(await up()), 'Story and Journal are one page: the Journal view opens nothing');
  await p.evaluate(()=>{ STV.dash=false; stRender(); render(); });
  await p.reload(); await booted(p); await p.evaluate(()=>loadP(3)); await go(2);
  ok(!(await up()), 'once per device: a reload opens nothing');
  /* the circle brings it back, and Show me opens the screen guide */
  await p.click('#guidebtn'); await wait(400);
  ok(await up(), 'the top bar circle brings the card back');
  if(process.env.SHOTS)await p.screenshot({path:path.join(process.env.SHOTS,'pagepop-'+W+'.png')});
  await p.click('#pgpop [data-ppshow]'); await wait(400);
  ok(!(await up())&&await p.evaluate(()=>GD.open), 'Show me shuts the card and opens the screen guide');
  await p.keyboard.press('Escape'); await wait(200);
  /* never over */
  const fresh=()=>p.evaluate(()=>{ devSet('pagepop',{}); PP.mem={}; });
  const holds=[['a release','RUN.open=true','RUN.open=false'],['safety text','STV.safeSaid=true','STV.safeSaid=false'],
   ['CQ listening','ST_LISTEN=true','ST_LISTEN=false'],['CQ speaking','SRC_VOICE.el=new Audio()','SRC_VOICE.el=null'],
   ['the tutorial','TUT.open=true','TUT.open=false'],['sign in','LOGIN.open=true','LOGIN.open=false'],
   ['a sheet',"document.getElementById('sheet').hidden=false","document.getElementById('sheet').hidden=true"]];
  for(const [nm,on,off] of holds){
   await go(3); if(await up())await p.click('#pgpop [data-ppok]'); await fresh();
   await p.evaluate(on); await go(8);
   ok(!(await up()), 'never over '+nm);
   await p.evaluate(off); await go(3); if(await up())await p.click('#pgpop [data-ppok]');
   await go(8); ok(await up(), 'after '+nm+' it comes on a later visit');
   if(await up())await p.click('#pgpop [data-ppok]');}
  await fresh(); await go(3); await go(8);
  if(await up()){ await p.evaluate('ST_LISTEN=true'); await wait(900);
   ok(!(await up())&&!(await p.evaluate(()=>(devGet('pagepop')||{}).cone)), 'the microphone opening takes the card down, unseen'); await p.evaluate('ST_LISTEN=false'); }
  else ok(false,'no card to interrupt');
  /* one call marks them all, for any gate that wants them out of the way */
  await fresh(); await p.evaluate(()=>pagePopSeenAll()); await go(3); await go(8);
  ok(!(await up()), 'pagePopSeenAll: no card anywhere');
  /* the switch */
  await fresh(); await p.evaluate(()=>guideSwitch(false)); await go(3); await go(8);
  ok(!(await up()), 'Screen guides off: no card');
  await p.evaluate(()=>guideSwitch(true));
  await p.emulateMedia({reducedMotion:'reduce'}); await go(3);
  ok(await up()&&await p.evaluate(()=>getComputedStyle(document.getElementById('pgpop')).transitionDuration)==='0s', 'reduced motion: no transition');
  ok(errs.length===0, 'no page errors'+(errs.length?': '+errs.join(' | '):''));
  await cx.close();}
 await b.close();
 console.log('\n===== '+pass+' passed, '+fail+' failed =====');
 process.exit(fail?1:0);})();
