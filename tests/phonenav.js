/* THE PHONE'S NAVIGATION, 26 December. The owner: "navigation can't be
   overwhelming and fill up the entire screen. It's got to be very simple and
   very clean." Run: node tests/phonenav.js  (ATUNED_FILE names the build.)

   N1  four thumb tabs fixed at the foot: Discover, Play, Flow, Embody (Quick release is a page under Discover),
       icon over word, 44 or more each way, the chosen one lit and aria-current
   N2  the top is one 52 line, logo and profile; search, the guide, the profile
       loader and Clients are rows in the profile menu and each one works
   N3  under it one 44 row holding only the chosen section's pages, none where
       there is one page, scrolled to the chosen one where it does not fit
   N4  no dropdown menu
   N5  the tabs leave for the keyboard, the loader, the sign in door and a
       running release, and nothing sits under them at a page's end */
const path=require('path'); const {chromium}=require('playwright');
const {FULL_SIGHT}=require('./seed.js');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||path.join(__dirname,'..','source.html'));
let P=0,F=0; const ok=(c,m)=>{if(c){P++;}else{F++;console.log('  FAIL  '+m);}};
const J=JSON.stringify;

const NAV=()=>{
 const shown=e=>!!e&&e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})&&e.getBoundingClientRect().width>0;
 const one=b=>{const r=b.getBoundingClientRect(),s=b.querySelector('svg'),w=b.querySelector('.sn,.n'),cs=getComputedStyle(b);
  return {t:(w?w.textContent:'').trim(),w:r.width,h:r.height,l:r.left,r:r.right,cur:b.getAttribute('aria-current'),
   over:!!(s&&w)&&s.getBoundingClientRect().bottom<=w.getBoundingClientRect().top+1,font:w?parseFloat(getComputedStyle(w).fontSize):0,bg:cs.backgroundColor};};
 const bar=document.getElementById('secbar'), row=document.getElementById('tabbar'), br=bar.getBoundingClientRect();
 const probe=document.createElement('i'); probe.style.background='var(--nav-pill)'; document.body.appendChild(probe);
 const pill=getComputedStyle(probe).backgroundColor; probe.remove();
 const top=document.querySelector('.top').getBoundingClientRect();
 return {bar:shown(bar),pos:getComputedStyle(bar).position,bt:br.top,bb:br.bottom,bh:br.height,H:innerHeight,W:innerWidth,
  tabs:[...bar.querySelectorAll('button')].filter(shown).map(one),pill,
  row:shown(row),rh:row.getBoundingClientRect().height,rows:[...row.querySelectorAll('.tabtop')].filter(shown).map(one),rl:row.getBoundingClientRect().left,rr:row.getBoundingClientRect().right,
  /* CHANGED 27 December, the owner's even spacing on a phone: 8 above and under the top line on every page but Games and the Story page's plain view (body without st-full), so 62 there */
  line:(c=>c.contains('tab-games')||(c.contains('tab-story')&&!c.contains('st-full'))?52:62)(document.body.classList),
  toph:top.height,topc:[...document.querySelectorAll('.top button,.top select,.top input:not(.tabnames-i)')].filter(e=>shown(e)&&!bar.contains(e)&&!row.contains(e)).map(e=>e.id),
  navtog:shown(document.getElementById('navtog'))||shown(document.querySelector('.top.navopen')),
  sw:document.documentElement.scrollWidth,bsw:document.body.scrollWidth};};

(async()=>{
 const b=require('./net.js').guardBrowser(await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()}));
 const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'}); await c.addInitScript(FULL_SIGHT);
 const p=await c.newPage(); p.setDefaultTimeout(20000); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 try{
 await p.goto(FILE+'?dev=1',{waitUntil:'load'}); await p.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:45000});
 await p.evaluate(()=>{try{obClose();}catch(e){} loginClose(); loadP(PEOPLE.findIndex(x=>x.nm==='Ana'));}); await p.waitForTimeout(500);
 const T=await p.evaluate(()=>TAB);
 const go=async k=>{await p.evaluate(k=>{setTab(k); render(); document.body.scrollTop=0;},k); await p.waitForTimeout(150);};
 const nav=()=>p.evaluate(NAV);
 const FIVE=['Discover','Play','Flow','Embody'];
 const DISC=['Quick release','Story','Journal'];
 const PAGES=[['QUICK','Discover',DISC],['STORY','Discover',DISC],['REFLECT','Discover',DISC],
  ['INTAKE','Play',['Avatar','Field','Body','Compass','Meditative journeys']],['FIELD','Play',['Avatar','Field','Body','Compass','Meditative journeys']],
  ['ENERGY','Play',['Avatar','Field','Body','Compass','Meditative journeys']],['COMPASS','Play',['Avatar','Field','Body','Compass','Meditative journeys']],
  ['RITUAL','Flow',[]],['KNOW','Embody',null],['SUMMARY','Embody',null],
  /* CHANGED 1 January: the Intake tab is gone and its integer opens the Avatar's Refine CQ */
  ['QUESTIONS','Play',['Avatar','Field','Body','Compass','Meditative journeys']],['ANALYTICS','Embody',null],['ACHIEVE','Embody',null],
  ['SETTINGS',null,[]],['PRACTITIONER',null,[]]];
 const EMB=['Knowledge base','Summary','Analytics','Achievements'];

 /* every page at 390, a page of each kind at the other widths */
 for(const W of [390,320,360,430]){
  await p.setViewportSize({width:W,height:844});
  for(const [key,sec,want0] of PAGES.filter(x=>W===390||['QUICK','STORY','COMPASS','RITUAL','ACHIEVE'].includes(x[0]))){
   await go(T[key]); const n=await nav(), at=W+' '+key+': ', want=want0||EMB;
   ok(n.bar&&n.pos==='fixed'&&Math.abs(n.bb-n.H)<1&&Math.abs(n.bh-60)<=1,at+'N1 the tabs are fixed at the foot, 60 tall, '+J([n.bar,n.pos,n.bb,n.bh]));
   ok(J(n.tabs.map(x=>x.t))===J(FIVE),at+'N1 the four, in order, '+J(n.tabs.map(x=>x.t)));
   ok(n.tabs.every(x=>x.w>=44&&x.h>=44&&x.over&&x.font>=12),at+'N1 icon over word, a finger each, 12px or more, '+J(n.tabs.map(x=>[Math.round(x.w),Math.round(x.h),x.over,x.font])));
   const lit=n.tabs.filter(x=>x.cur), pl=n.tabs.filter(x=>x.bg===n.pill);
   ok(sec?(lit.length===1&&lit[0].t===sec&&pl.length===1&&pl[0].t===sec):(lit.length===0&&pl.length===0),at+'N1 the chosen tab is lit and aria-current, '+J([lit.map(x=>x.t),pl.map(x=>x.t)]));
   ok(!n.navtog,at+'N4 no dropdown menu');
   ok(J(n.topc)===J(['brand','profbtn']),at+'N2 the logo and the profile are all the top line holds, '+J(n.topc));
   ok(Math.abs(n.toph-(n.line+(want.length?44:0)))<=2,at+'N2 N3 the bar is '+n.line+', and 44 more with a row, '+n.toph);
   ok(n.row===want.length>0&&J(n.rows.map(x=>x.t))===J(want),at+'N3 the row holds '+J(want)+', '+J(n.rows.map(x=>x.t)));
   if(want.length){
    ok(Math.abs(n.rh-44)<=1&&n.rows.every(x=>x.w>=44&&x.h>=44&&x.font>=12),at+'N3 44 tall, a finger each, 12px or more, '+J(n.rows.map(x=>[Math.round(x.w),Math.round(x.h),x.font])));
    const on=n.rows.filter(x=>x.cur==='page');
    ok(on.length===1&&on[0].bg===n.pill&&on[0].l>=n.rl-1&&on[0].r<=n.rr+1,at+'N3 the chosen page is lit, aria-current and in view, '+J(on.map(x=>[x.t,Math.round(x.l),Math.round(x.r)])));}
   ok(n.sw<=W&&n.bsw<=W,at+'no sideways scroll, '+n.sw+' '+n.bsw);
   const end=await p.evaluate(()=>{document.body.scrollTop=1e7; const bar=document.getElementById('secbar'), t=bar.getBoundingClientRect().top; const bad=[];
    const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); let n;
    while((n=tw.nextNode())){const e=n.parentElement; if(!n.data.trim()||!e||bar.contains(e)||/^(SCRIPT|STYLE)$/.test(e.tagName)||!e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}))continue;
     const g=document.createRange(); g.selectNodeContents(n); const q=g.getBoundingClientRect(); if(q.height<2||q.width<2||q.bottom<=t+1||q.top>=innerHeight||q.right<=0||q.left>=innerWidth)continue;
     const at=document.elementFromPoint(Math.max(1,Math.min(innerWidth-2,q.left+q.width/2)),Math.max(t+2,q.top+q.height/2)); if(at&&bar.contains(at))bad.push(n.data.trim().slice(0,30));}
    const fixedStill=Math.abs(bar.getBoundingClientRect().bottom-innerHeight)<1; document.body.scrollTop=0; return {bad:bad.slice(0,3),fixedStill};});
   ok(!end.bad.length&&end.fixedStill,at+'N5 scrolled to the end, nothing sits under the tabs, '+J(end));
  }
 }
 await p.setViewportSize({width:390,height:844});

 /* a finger on each tab goes there; a section remembers its page */
 await go(T.STORY);
 for(const [sel,key] of [['play',null],['flow',T.RITUAL],['embody',null],['discover',T.STORY]]){
  await p.tap('#secbar .secb[data-sec="'+sel+'"]'); await p.waitForTimeout(200);
  const got=await p.evaluate(()=>[SECOF(S.tab),S.tab]); ok(got[0]===sel&&(key===null||got[1]===key),'N1 a touch on '+sel+' opens it, '+J(got));}
 await p.tap('#quickgo'); await p.waitForTimeout(200); ok(await p.evaluate(()=>S.tab===TAB.QUICK),'N1 a touch on Quick opens Quick');
 await p.evaluate(()=>{if(document.activeElement)document.activeElement.blur();});
 await go(T.COMPASS); await go(T.SUMMARY); await p.tap('#secbar .secb[data-sec="play"]'); await p.waitForTimeout(200);
 ok(await p.evaluate(()=>S.tab===TAB.COMPASS),'N1 Play comes back to the page last used in it');
 await go(T.ACHIEVE); await go(T.KNOW); let n=await nav();
 ok(n.rows.some(x=>x.cur&&x.t==='Knowledge base'&&x.l>=n.rl-1),'N3 back to the first page, the row scrolls back to it');

 /* keyboard focus is visible */
 await go(T.FIELD);
 for(const sel of ['#secbar .secb[data-sec="flow"]','#tabbar .tabtop[data-tabk="'+T.ENERGY+'"]','#profbtn']){
  await p.focus(sel); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab');
  const f=await p.evaluate(s=>{const e=document.querySelector(s),c=getComputedStyle(e); return {on:document.activeElement===e,o:c.outlineStyle,w:parseFloat(c.outlineWidth),sh:c.boxShadow};},sel);
  ok(f.on&&((f.o!=='none'&&f.w>=1.5)||f.sh!=='none'),'keyboard focus shows on '+sel+', '+J(f));}
 const still=await p.evaluate(()=>[...document.querySelectorAll('#secbar button,#tabbar .tabtop')].filter(e=>e.offsetParent||e.closest('#secbar')).map(e=>getComputedStyle(e).transitionDuration).filter(d=>d.split(',').some(x=>parseFloat(x)>0.01)));
 ok(still.length===0,'reduced motion: the tabs do not animate, '+J(still.slice(0,2)));
 ok(await p.evaluate(()=>[...document.styleSheets].some(s=>{try{return [...s.cssRules].some(r=>/#secbar[^{]*\{[^}]*env\(safe-area-inset-bottom/.test(r.cssText));}catch(e){return false;}})),'N1 the tabs add the safe area under them');

 /* N2, the menu rows */
 const menu=async()=>{await p.evaluate(()=>{if(document.activeElement)document.activeElement.blur();}); await p.tap('#profbtn'); await p.waitForTimeout(250);};
 await go(T.FIELD); await menu();
 const rows=await p.evaluate(()=>[...document.querySelectorAll('#profmenu [data-pmph]')].map(e=>[e.textContent.trim(),e.getBoundingClientRect().height]));
 ok(J(rows.map(x=>x[0]))===J(['Search the codex','Guide to this screen','Load a profile'])&&rows.every(x=>x[1]>=44),'N2 search, guide and loader are rows of the profile menu, '+J(rows));
 const inside=await p.evaluate(()=>{const r=document.getElementById('profmenu').getBoundingClientRect(); return [r.top,r.bottom,document.getElementById('secbar').getBoundingClientRect().top];});
 ok(inside[0]>=0&&inside[1]<=inside[2],'N2 the menu ends above the tabs, '+J(inside));
 if(rows.length){
  await p.tap('#profmenu [data-pmph="srchbtn"]'); await p.waitForTimeout(250);
  const s=await p.evaluate(()=>{const q=document.getElementById('srchq'),r=q.getBoundingClientRect(); return {f:document.activeElement===q,w:r.width,h:r.height,in:r.left>=0&&r.right<=innerWidth,bar:document.getElementById('secbar').checkVisibility()};});
  ok(s.f&&s.w>200&&s.h>=44&&s.in,'N2 Search opens a box with the cursor in it, '+J(s));
  ok(!s.bar,'N5 the tabs leave while the keyboard is up in the search box');
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  ok(await p.evaluate(()=>!document.getElementById('srch').classList.contains('open')&&document.activeElement.id==='profbtn'&&document.getElementById('secbar').checkVisibility()),'N2 N5 Escape shuts it, focus to the profile, the tabs return');
  await menu(); await p.tap('#profmenu [data-pmph="guidebtn"]'); await p.waitForTimeout(400);
  ok(await p.evaluate(()=>{const g=document.getElementById('guide'),c=document.querySelector('.ppop,.pp-card,[class*="ppop"]'); return !!((g&&!g.hidden&&g.children.length)||(c&&c.checkVisibility()));}),'N2 Guide to this screen opens the guide');
  await p.keyboard.press('Escape'); await p.evaluate(()=>{try{guideShut();}catch(e){} try{pagePopShut();}catch(e){}});
  await menu(); await p.tap('#profmenu [data-pmph="ploadbtn"]'); await p.waitForTimeout(250);
  const l=await p.evaluate(()=>{const m=document.getElementById('pload'),r=m.getBoundingClientRect(); return {open:!m.hidden&&m.checkVisibility(),n:m.querySelectorAll('.pl-i').length,in:r.left>=0&&r.right<=innerWidth&&r.width>300&&r.top<120};});
  ok(l.open&&l.n>3&&l.in,'N2 Load a profile opens the list, '+J(l));
  if(l.open){const who=await p.evaluate(()=>S.who); await p.tap('#pload .pl-i[aria-pressed="false"]'); await p.waitForTimeout(500);
   ok(await p.evaluate(w=>S.who!==w,who),'N2 and a name in it loads that profile');}}
 await menu(); await p.tap('#profmenu [data-pmprac]'); await p.waitForTimeout(300);
 const cl=await p.$('#profmenu [data-pmclients]'); ok(!!cl,'N2 Clients is in the profile menu with practitioner mode on');
 if(cl){await cl.tap(); await p.waitForTimeout(300); n=await nav(); ok(await p.evaluate(()=>S.tab===TAB.PRACTITIONER)&&n.tabs.length===4&&!n.row,'N2 and opens Clients, with four tabs still, '+n.tabs.length);}
 await p.evaluate(()=>pracSwitch(false));

 /* N5 */
 const vis=()=>p.evaluate(()=>document.getElementById('secbar').checkVisibility());
 await go(T.QUICK); await p.focus('#qpg-text'); ok(!await vis(),'N5 the tabs leave for the keyboard');
 await p.evaluate(()=>document.activeElement.blur()); ok(await vis(),'N5 and return when it goes');
 await p.evaluate(()=>loginOpen()); await p.evaluate(()=>document.activeElement&&document.activeElement.blur()); ok(!await vis(),'N5 no tabs at the sign in door');
 await p.evaluate(()=>loginClose()); ok(await vis(),'N5 back after it');
 await p.fill('#qpg-text','I am afraid of failing at work'); await p.tap('#qpg-go'); await p.waitForSelector('#relqrgo'); await p.evaluate(()=>document.activeElement&&document.activeElement.blur());
 ok(!await vis(),'N5 no tabs over the release card'); await p.tap('#relqrgo'); await p.waitForSelector('.rel-card[data-ph="run"]'); ok(!await vis(),'N5 no tabs while a release runs');
 ok(errs.length===0,'no page errors, '+J(errs.slice(0,3)));

 /* the loader and the intro film: the page as it first opens */
 const c2=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true}); const q=await c2.newPage();
 await q.goto(FILE,{waitUntil:'domcontentloaded'}); await q.waitForSelector('#secbar',{state:'attached'});
 const boot=await q.evaluate(()=>({film:!!document.getElementById('boot'),bar:document.getElementById('secbar').checkVisibility()}));
 ok(boot.film&&!boot.bar,'N5 no tabs under the intro, '+J(boot));
 }catch(e){ok(false,'the gate stopped: '+String(e.message||e).split('\n')[0]);}
 await b.close(); console.log('\n===== '+P+' passed, '+F+' failed =====\n'); process.exit(F?1:0);
})();
