/* THE HEADER AND ITS POUR. node tests/navpour.js

   The approved comp is lookdev's flat round 14 header and the round 11 Pour,
   "Slide the row" (ui/navpour.js). Held at 1920 by 1080, the owner's width,
   and at 1440 by 900 as the no regression check, both in 1440 design units:

     NP1  the geometry as drawn: track y 13 / 40 tall, section pill y 17 / 32,
          tab pill y 59 / 32 (6 under the track, rule 297), 13 px from the tab pill's foot to the hairline at
          104, the tab pill centred under the section pill, the static neck
     NP2  the hit areas stay 44 on both rows, since the pills are drawn 32
     NP3  the Pour runs: mid press the section pill is between its two places
          and the old row is held; it ends at rest, on the same numbers as NP1
     NP4  a tab press turns the row under a pill that stays put
     NP5  reduced motion: no flow, the change has landed on the press
     NP6  the page's tabIn entrance runs on every tab, on every press
     NP7  the left column runs to the stage's foot on the Field and the Body
     NP8  secPaint and tabLitPaint call NavPour, and nothing is defined but unwired
   22 December, the owner: the top nav motion is not smooth. The pills are now
   groups moved by transform, so their geometry is read as getBBox (the same
   numbers), and the pour's clock starts on the second frame after a press.
     NP19 every section door pours, Discover included
     NP20 the press's own render eats none of the pour
     NP21 a pour writes transform and opacity only
     NP22 the curves and the panel, tab and pop-up timings are the sheet's tokens */
const {chromium}=require('playwright');
const path=require('path');
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL '+m);}};
(async()=>{
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 for(const [W,H] of [[1920,1080],[1440,900]]){
  const tag=W+': ';
  const ctx=await browser.newContext({viewport:{width:W,height:H}});
  const pg=await ctx.newPage();
  const errs=[]; pg.on('pageerror',e=>errs.push(String(e.message)));
  await pg.goto(FILE,{timeout:90000});
  try{await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
  await pg.evaluate(()=>{setTab(TAB.FIELD);});
  await pg.waitForTimeout(1500);
  const geo=()=>pg.evaluate(()=>{
   const top=document.querySelector('.top'),t=top.getBoundingClientRect();
   const a=k=>{const e=document.querySelector('.ng-'+k),b=e.getBBox(),r=v=>Math.round(v*100)/100;return {x:r(b.x),y:r(b.y),w:r(b.width),h:r(b.height),d:e.getAttribute('d')};};
   const hb=e=>{const r=e.getBoundingClientRect();return {w:r.width,h:r.height};};
   const sb=document.querySelector('#secbar .secb[aria-pressed=true]'),tb=document.querySelector('#tabbar .tabtop[aria-pressed=true]');
   return {cls:top.className,track:a('track'),pill:a('pill'),chip:a('chip'),shelf:a('shelf'),
    hair:document.querySelector('.top').getBoundingClientRect().height-1,
    secs:[...document.querySelectorAll('#secbar .secb,#secbar .qkb')].filter(e=>e.offsetParent).map(hb),
    tabs:[...document.querySelectorAll('#tabbar .tabtop')].filter(e=>e.offsetParent).map(hb),
    litSec:sb&&sb.getAttribute('data-sec'),litTab:tb&&tb.getAttribute('data-tabk'),st:NavPour.state()};});
  let g=await geo();
  ok(/navgoo/.test(g.cls),'NP1: '+tag+'the header carries the pour, '+g.cls);
  ok(g.track.y===13&&g.track.h===40,'NP1: '+tag+'track y 13 h 40, '+JSON.stringify(g.track));
  ok(g.pill.y===17&&g.pill.h===32,'NP1: '+tag+'section pill y 17 h 32, '+JSON.stringify(g.pill));
  ok(g.chip.y===59&&g.chip.h===32,'NP1: '+tag+'tab pill y 59 h 32, '+JSON.stringify(g.chip));
  ok(g.hair-(g.chip.y+g.chip.h)===13,'NP1: '+tag+'13 px from the tab pill to the hairline, '+(g.hair-(g.chip.y+g.chip.h)));
  ok(Math.abs((g.pill.x+g.pill.w/2)-(g.chip.x+g.chip.w/2))<.6,'NP1: '+tag+'the tab pill is centred under the section pill');
  ok(/^M[\d.]+ 39L[\d.]+ 39L[\d.]+ 65L[\d.]+ 65Z$/.test(g.shelf.d||''),'NP1: '+tag+'the static neck is the comp rect, '+g.shelf.d);
  /* NP1a to NP1g, rule 297 (the owner, 20 December: shorten the space between the two rows by about 10, and equal space above the track and under row 2) */
  ok(g.hair===104,'NP1a: '+tag+'the header is still 104 to its hairline, '+g.hair);
  ok(g.track.y===g.hair-(g.chip.y+g.chip.h),'NP1b: '+tag+'the space above the track equals the space under row 2, '+g.track.y+' against '+(g.hair-(g.chip.y+g.chip.h)));
  ok(g.chip.y-(g.track.y+g.track.h)===6,'NP1c: '+tag+'the two rows are 6 apart, '+(g.chip.y-(g.track.y+g.track.h)));
  const nb=await pg.evaluate(()=>{const t=document.querySelector('.top').getBoundingClientRect(),sb=document.getElementById('secbar').getBoundingClientRect();
   const tab=[...document.querySelectorAll('#tabbar .tabtop')].filter(e=>e.offsetParent),lit=document.querySelector('#tabbar .tabtop[aria-pressed=true]');
   const n=lit&&lit.querySelector('.n'),nr=n?n.getBoundingClientRect():null;
   const row1=[...document.querySelectorAll('#secbar .secb')].filter(e=>e.offsetParent).map(e=>e.getBoundingClientRect().bottom-t.top);
   const row2=tab.map(e=>e.getBoundingClientRect().top-t.top);
   const mid=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return r.top+r.height/2-t.top;};
   return {secTop:sb.top-t.top,nCy:nr?nr.top+nr.height/2-t.top:null,row1:Math.max(...row1),row2:Math.min(...row2),brand:mid('.top .brand'),psel:mid('#psel'),prof:mid('#profbtn')};});
  ok(Math.abs(nb.secTop-g.track.y)<=.5,'NP1d: '+tag+'the drawn track sits on #secbar, '+JSON.stringify([nb.secTop,g.track.y]));
  ok(nb.nCy!==null&&Math.abs(nb.nCy-(g.chip.y+g.chip.h/2))<=1,'NP1e: '+tag+'the lit tab\'s words are centred in its pill, '+JSON.stringify([nb.nCy,g.chip.y+g.chip.h/2]));
  ok(nb.row1<=nb.row2+.01,'NP1f: '+tag+'the row 1 hit areas end where row 2\'s begin, never overlapping, '+JSON.stringify([nb.row1,nb.row2]));
  ok([nb.brand,nb.psel,nb.prof].every(c=>c!==null&&Math.abs(c-(g.track.y+20))<=1),'NP1g: '+tag+'the wordmark, person pill and utilities are centred on the track, '+JSON.stringify([nb.brand,nb.psel,nb.prof,g.track.y+20]));
  ok(g.secs.every(s=>s.h>=44)&&g.tabs.every(s=>s.h>=44),'NP2: '+tag+'every button on both rows is 44 or more high');
  /* the virtual clock: the same frames every run */
  const clock=()=>pg.evaluate(()=>{window.__o={raf:window.requestAnimationFrame,now:performance.now.bind(performance)};window.__vt=performance.now();window.__t0=window.__vt;window.__q=[];
   window.requestAnimationFrame=cb=>{window.__q.push(cb);return 1};performance.now=()=>window.__vt;
   window.__step=t=>{window.__vt=window.__t0+t;const q=window.__q.splice(0);q.forEach(f=>f(window.__vt));};});
  const unclock=()=>pg.evaluate(()=>{window.requestAnimationFrame=window.__o.raf;performance.now=window.__o.now;});
  await clock();
  await pg.evaluate(()=>document.querySelector('#secbar .secb[data-sec="embody"]').click());
  await pg.evaluate(()=>{window.__step(0);window.__step(0)});
  let m0=await pg.evaluate(()=>({ghost:!!document.querySelector('.navghost'),op:document.getElementById('tabbar').style.opacity,pill:document.querySelector('.ng-pill').getBBox().x}));
  ok(m0.ghost&&m0.op==='0','NP3: '+tag+'the old row is held, the new one waits, '+JSON.stringify(m0));
  await pg.evaluate(()=>window.__step(250));
  let m1=await pg.evaluate(()=>({anim:NavPour.state().anim,pill:document.querySelector('.ng-pill').getBBox().x,ph:document.querySelector('.ng-pill').getBBox().height,rest:+document.querySelector('#secbar .secb[data-sec="embody"]').getBoundingClientRect().left}));
  ok(m1.anim&&m1.pill>m0.pill+5&&m1.pill<m1.rest-5,'NP3: '+tag+'at 250 ms the pill is between its places, '+JSON.stringify([m0.pill,m1.pill,m1.rest]));
  ok(m1.ph<32,'NP3: '+tag+'and flattened, '+m1.ph);
  await pg.evaluate(()=>window.__step(1000));
  await pg.evaluate(()=>window.__step(1001));
  g=await geo();
  ok(!g.st.anim&&g.litSec==='embody'&&g.chip.y===59&&g.chip.h===32&&g.pill.y===17&&g.pill.h===32,'NP3: '+tag+'it lands at rest, '+JSON.stringify([g.st,g.pill,g.chip]));
  ok(Math.abs((g.pill.x+g.pill.w/2)-(g.chip.x+g.chip.w/2))<.6&&/39L/.test(g.shelf.d||''),'NP3: '+tag+'and the tab pill is under the section pill with the static neck');
  /* a tab press */
  const w0=g.chip.w;
  await pg.evaluate(()=>{window.__t0=window.__vt;document.querySelector('#tabbar .tabgrp[data-sec="embody"] .tabtop:nth-of-type(3)').click();window.__step(0);window.__step(0)});
  await pg.evaluate(()=>window.__step(240));
  const t1=await pg.evaluate(()=>({anim:NavPour.state().anim,row:NavPour.state().row,cw:document.querySelector('.ng-chip').getBBox().width}));
  ok(t1.anim,'NP4: '+tag+'a tab press animates, '+JSON.stringify(t1));
  await pg.evaluate(()=>{window.__step(600);window.__step(601)});
  const t2=await pg.evaluate(()=>({anim:NavPour.state().anim,row:NavPour.state().row}));
  ok(!t2.anim&&Math.abs(t2.row-t1.row)>0.5,'NP4: '+tag+'it settles, and the row moved from mid-pour, '+JSON.stringify([t1.row,t2.row]));
  /* NP19 to NP21. NP20 on the virtual clock: 300 ms pass between the press and the first frame, as the page's render does */
  const eaten=await pg.evaluate(()=>{const x=()=>document.querySelector('.ng-pill').getBoundingClientRect().left;const from=x();
   window.__t0=window.__vt;document.querySelector('#secbar .secb[data-sec="play"]').click();window.__vt+=300;window.__t0=window.__vt;window.__step(0);
   return {anim:NavPour.state().anim,moved:x()-from};});
  ok(eaten.anim&&Math.abs(eaten.moved)<1,'NP20: '+tag+'a 300 ms render after the press eats none of the pour, '+JSON.stringify(eaten));
  await pg.evaluate(()=>{window.__step(0);window.__step(2000);window.__step(2001)});
  await unclock();
  await pg.waitForTimeout(600);
  const doors=[];
  for(const d of ['flow','embody','discover','play']){
   doors.push(await pg.evaluate(d=>{document.querySelector('#secbar .secb[data-sec="'+d+'"]').click();return [d,NavPour.state().anim];},d));
   await pg.waitForTimeout(1600);}
  ok(doors.every(d=>d[1]),'NP19: '+tag+'every section door pours, '+JSON.stringify(doors));
  const wr=await pg.evaluate(async()=>{const seen={};const mo=new MutationObserver(l=>l.forEach(m=>{const t=m.target;
    const k=(t.closest&&t.closest('.navgoo-svg')?'svg ':'row ')+(t.getAttribute('class')||t.tagName).split(' ')[0]+' '+m.attributeName;seen[k]=(seen[k]||0)+1;}));
   mo.observe(document.querySelector('.navgoo-svg'),{subtree:true,attributes:true});
   document.querySelector('#secbar .secb[data-sec="embody"]').click();
   await new Promise(r=>setTimeout(r,2500));mo.disconnect();return seen;});
  /* per frame: transform. A handful of one-off writes per switch: the track's place, the static neck at each end, the lit word's class */
  const heavy=Object.entries(wr).filter(([k,n])=>/^svg /.test(k)&&!/ transform$/.test(k)&&n>6);
  ok(heavy.length===0&&Object.keys(wr).some(k=>/ transform$/.test(k)),'NP21: '+tag+'the pour writes transform and nothing else frame by frame, '+JSON.stringify(heavy));
  const tk=await pg.evaluate(()=>{const cs=getComputedStyle(document.documentElement),el=document.createElement('div');el.className='tabin';document.body.appendChild(el);
   const c=getComputedStyle(el),o={move:cs.getPropertyValue('--ease-move').trim(),tab:c.animationDuration};el.remove();
   const rules=[...document.styleSheets].flatMap(s=>{try{return [...s.cssRules]}catch(e){return []}}).map(r=>r.cssText).filter(t=>/^(\.tabin|#rel\.rel-(enter|leave)[ ,{]|\.j3-pop )/.test(t)&&/animation/.test(t));
   o.n=rules.length;o.bare=rules.filter(t=>/animation:[^;]*(\d(\.\d+)?m?s\b|cubic-bezier)/.test(t.replace(/var\([^)]*\)/g,'')));return o;});
  ok(tk.move&&tk.tab==='0.28s'&&tk.n>=5&&tk.bare.length===0,'NP22: '+tag+'tab switch on --m-open, pop-ups on the tokens, '+JSON.stringify(tk));
  await pg.evaluate(()=>setTab(TAB.FIELD)); await pg.waitForTimeout(900);
  /* reduced motion */
  const rctx=await browser.newContext({viewport:{width:W,height:H},reducedMotion:'reduce'});
  const rp=await rctx.newPage(); await rp.goto(FILE,{timeout:90000});
  try{await rp.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
  await rp.evaluate(()=>setTab(TAB.FIELD)); await rp.waitForTimeout(1200);
  await rp.evaluate(()=>document.querySelector('#secbar .secb[data-sec="flow"]').click());
  const rr=await rp.evaluate(()=>{const s=document.querySelector('#secbar .secb[data-sec="flow"]').getBoundingClientRect(),p=document.querySelector('.ng-pill');
   return {anim:NavPour.state().anim,gap:Math.abs(p.getBBox().x-s.left),ghost:!!document.querySelector('.navghost')};});
  ok(!rr.anim&&rr.gap<1&&!rr.ghost,'NP5: '+tag+'reduced motion lands on the press, '+JSON.stringify(rr));
  await rctx.close();
  /* the page arrives on every press */
  const keys=await pg.evaluate(()=>[...document.querySelectorAll('#tabbar .tabtop')].map(e=>+e.getAttribute('data-tabk')));
  let bad=[];
  for(const k of keys){
   const r=await pg.evaluate(async k=>{setTab(k);await new Promise(r=>setTimeout(r,30));return document.getAnimations().filter(x=>x.animationName==='tabIn').length;},k);
   if(!r)bad.push(k);}
  ok(bad.length===0,'NP6: '+tag+'tabIn runs on every tab, missing on '+JSON.stringify(bad));
  /* every tab of every section lands under its section with the straight neck, and the words are the comp's */
  const keys2=await pg.evaluate(()=>[...document.querySelectorAll('#tabbar .tabtop')].map(e=>+e.getAttribute('data-tabk')));
  let off=[];
  for(const k of keys2){
   const r=await pg.evaluate(async k=>{setTab(k);await new Promise(r=>setTimeout(r,100));for(let i=0;i<60&&NavPour.state().anim;i++)await new Promise(r=>setTimeout(r,100));
    const p=document.querySelector('.ng-pill'),c=document.querySelector('.ng-chip'),sh=document.querySelector('.ng-shelf').getAttribute('d')||'';
    const x=n=>n.getBBox().x,w=n=>n.getBBox().width;
    return {k,d:Math.abs((x(p)+w(p)/2)-(x(c)+w(c)/2)),w:w(c),neck:/^M[\d.]+ 39L[\d.]+ 39L[\d.]+ 65L[\d.]+ 65Z$/.test(sh)};},k);
   if(r.w>0&&(r.d>.6||!r.neck))off.push(r);}
  ok(off.length===0,'NP9: '+tag+'the lit tab sits straight under its section with the static neck on every page, '+JSON.stringify(off));
  /* CHANGED 28 December, the owner: Quick release sits under Discover, so its word is read on that row */
  await pg.evaluate(()=>setTab(TAB.QUICK)); await pg.waitForTimeout(900);
  const fs=await pg.evaluate(()=>{const f=s=>{const e=[...document.querySelectorAll(s)].filter(x=>x.offsetParent)[0];return e?getComputedStyle(e).fontSize+'/'+getComputedStyle(e).fontWeight:null;};
   const all=[...new Set([...document.querySelectorAll('#tabbar .tabtop .n')].filter(x=>x.offsetParent).map(e=>getComputedStyle(e).fontSize+'/'+getComputedStyle(e).fontWeight))];
   return [f('#secbar .secb .sn'),f('#quickgo .n')].concat(all);});
  /* the owner's 20 December order: type in the header 7 per cent up at 1920, as --tk (1 at 1440 or under, 1.07 at 1920 or over): 13 px times it, at 500 */
  /* CHANGED 21 December, owner ruling: menu type a smidge thicker, 500 to 550 */
  const tkv=await pg.evaluate(()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tk')));
  const want=(Math.round(13*tkv*100)/100)+'px/550', tkWant=W>=1920?1.07:1;
  ok(tkv===tkWant&&fs.every(v=>v&&v.replace(/(\.\d\d)\d*px/,'$1px')===want.replace(/(\.\d\d)\d*px/,'$1px')),'NP9: '+tag+'the words are the comp\'s 13 px at 550 times the type factor '+tkv+', Quick release with the rest, '+JSON.stringify([want,fs]));
  /* a press leaves no ring */
  await pg.evaluate(()=>setTab(2)); await pg.waitForTimeout(900);
  await pg.mouse.click(10,500);
  const tb=await pg.evaluate(()=>{const e=[...document.querySelectorAll('#tabbar .tabtop')].filter(b=>b.offsetParent)[1];const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];});
  await pg.mouse.click(tb[0],tb[1]); await pg.waitForTimeout(900);
  const ring=await pg.evaluate(()=>{const e=document.activeElement;return e&&e.closest('.top')?getComputedStyle(e,'::after').display+'|'+getComputedStyle(e).outlineStyle:'none';});
  ok(ring.split('|')[0]!=='block','NP10: '+tag+'no focus ring after a mouse press, '+ring);
  await pg.keyboard.press('Tab');
  const ring2=await pg.evaluate(()=>{const e=document.activeElement;return e?getComputedStyle(e,'::after').display:'';});
  ok(ring2==='block','NP10: '+tag+'the ring shows for the keyboard, '+ring2);
  /* the left column */
  for(const [k,nm] of [[2,'the Field'],[3,'the Body']]){
   const r=await pg.evaluate(async k=>{setTab(k);await new Promise(r=>setTimeout(r,900));const l=document.getElementById('lpanel').getBoundingClientRect(),s=document.getElementById('stage').getBoundingClientRect();return {l:Math.round(l.bottom),s:Math.round(s.bottom)};},k);
   ok(r.l===r.s,'NP7: '+tag+nm+': the left column ends at '+r.l+', the stage at '+r.s);}
  /* NP13 (QA round 3, 21 December): the 7 per cent type factor applies evenly. Each of these is its 1440 size at 1440 and that size times --tk at 1920:
     the Ritual place icon, the Body left rail's labels, figures and tiles, the fold chevron, the Compass rail's orbs and marks, the Insight header icons
     and "Back to the compass". And the Field's CQ label is the comp's ink, and the old #popbtn header button is gone. */
  const TKS=[[3,'.bm-ptnm','fs',12],/* CHANGED 22 December, owner ruling: the fold chevron is gone from the Body, so it has no size to hold */
   /* the header's glyph is the 26 wide tone symbol since 25 December (07b9bca6e) */ [4,'.ins-harm svg','w',26],[5,'.r9-pl svg','w',26]];
  const tkOff=[]; let lastTab=null;
  for(const [tabK,sel,prop,base] of TKS){
   const tabN=await pg.evaluate(k=>({3:TAB.ENERGY,4:TAB.COMPASS,5:TAB.RITUAL}[k]),tabK);
   const v=await pg.evaluate(async([n,sel,prop,fresh])=>{if(fresh){setTab(n);await new Promise(r=>setTimeout(r,2500));}
    const e=[...document.querySelectorAll(sel)].find(x=>x.getBoundingClientRect().width>0);if(!e)return null;
    return prop==='w'?e.getBoundingClientRect().width:parseFloat(getComputedStyle(e).fontSize);},[tabN,sel,prop,lastTab!==tabK]); lastTab=tabK;
   if(v===null||Math.abs(v-base*tkv)>.25)tkOff.push(sel+' '+prop+' '+v+' want '+(base*tkv).toFixed(2));}
  ok(tkOff.length===0,'NP13: '+tag+'the type factor '+tkv+' is applied evenly, '+JSON.stringify(tkOff));
  await pg.evaluate(()=>setTab(TAB.FIELD)); await pg.waitForTimeout(1300);
  const cqc=await pg.evaluate(()=>{const e=document.querySelector('.fr-r[data-q=cq][data-tip-k=CQ] .fr-n');return e?getComputedStyle(e).color:null;});
  ok(cqc==='rgb(27, 23, 20)','NP13: '+tag+'the left rail\'s CQ label is the comp\'s ink, '+cqc);
  const pb=await pg.evaluate(()=>({el:!!document.getElementById('popbtn'),css:[...document.styleSheets].some(s=>{try{return [...s.cssRules].some(r=>/popbtn/.test(r.cssText));}catch(e){return false;}})}));
  ok(!pb.el&&!pb.css,'NP13: '+tag+'no #popbtn header button and no rule for it, '+JSON.stringify(pb));
  /* NP14 to NP17, 21 December: the Field's left rail is symmetrical. His words: "I like everything goddamn symmetrical ...
     Why does the flow not go down to the very bottom?" and "For root energetics ... it looks like it's 3/4 ... have it go
     across." Measured on both profiles (the blank one and Lance 100) with the Root Energetics roll-up closed and open. The frame
     is the band between the header's hairline and the window's foot: the first row's text starts 16 under the hairline, the last
     Flow swatch ends 16 over the window, and the roll-up (text, chevron, and everything in its open body) takes the rows' own left
     and right edge. Where the rail is taller than the window it scrolls inside itself; the ends are read at the two ends of the scroll. */
  for(const nm of ['You','Lance 100']) for(const open of [false,true]){
   const r=await pg.evaluate(async([nm,open])=>{
    const wait=t=>new Promise(r=>setTimeout(r,t));
    const i=PEOPLE.findIndex(x=>x.nm===nm); loadP(i<0?0:i); setTab(TAB.FIELD); render(); await wait(900);
    const sec=document.querySelector('#lpanel .lsec[data-sec=energetics]');
    if(sec.classList.contains('open')!==open){sec.querySelector(':scope>.lsec-hd').click(); await wait(700);}
    const lp=document.getElementById('lpanel'), rect=e=>e.getBoundingClientRect();
    const hair=rect(document.querySelector('.top')).bottom-1;
    lp.scrollTop=0; await wait(120);
    const first=rect(sec.querySelector(':scope>.lsec-hd>span')).top;
    lp.scrollTop=lp.scrollHeight; await wait(250);
    const sws=[...lp.querySelectorAll('.fr-sw')], last=Math.max(...sws.map(e=>rect(e).bottom));
    lp.scrollTop=0; await wait(120);
    const hd=rect(sec.querySelector(':scope>.lsec-hd')), chev=rect(sec.querySelector(':scope>.lsec-hd>i'));
    const row=[...lp.querySelectorAll('.fr-r')].filter(e=>rect(e).height>0)[0], rr=rect(row);
    const L=[],R=[];
    if(open){
     const ring=e=>{const b=rect(e);return [b.left+3,b.right-3]};
     const sy=[...lp.querySelectorAll('#spirit .sp-sys,#spirit .sp-born')].filter(e=>rect(e).height>0);
     if(sy.length){L.push(Math.min(...sy.map(e=>ring(e)[0])));R.push(Math.max(...sy.map(e=>ring(e)[1])));}
     const ph=lp.querySelector('.lsec.ps-plain>.lsec-hd>span'); if(ph)L.push(rect(ph).left);
     const ak=lp.querySelector('.aw-r .aw-k'); if(ak)L.push(rect(ak).left);
     const at=lp.querySelector('.aw-r .aw-t'); if(at)R.push(rect(at).right);
    }
    const pitch=[...lp.querySelectorAll('#frows>.fr-s:not(.fr-fl)')].map(g=>{const rs=[...g.querySelectorAll('.fr-r')];
     return rs.length>1?(rect(rs[rs.length-1]).top-rect(rs[0]).top)/(rs.length-1):0;});
    return {hair,first,last,ih:innerHeight,sh:lp.scrollHeight,ch:lp.clientHeight,hdL:hd.left,hdR:hd.right,hdW:hd.width,chR:chev.right,rowL:rr.left,rowR:rr.right,rowW:rr.width,L,R,pitch};
   },[nm,open]);
   const t=tag+nm+(open?' open: ':' closed: '), near=(a,b,e)=>Math.abs(a-b)<=(e||.6);
   const gt=r.first-r.hair, gb=r.ih-r.last;
   ok(near(gt,gb)&&near(gt,16),'NP14: '+t+'the space over the first row ('+gt.toFixed(1)+') equals the space under the last ('+gb.toFixed(1)+'), both 16');
   ok(near(r.last,r.ih-16),'NP15: '+t+'the Flow swatches end 16 above the window, at '+r.last.toFixed(1)+' of '+r.ih+(r.sh>r.ch?' (the rail scrolls inside itself, '+r.sh+' in '+r.ch+')':''));
   ok(near(r.hdW,r.rowW)&&near(r.hdL,r.rowL)&&near(r.hdR,r.rowR)&&r.rowR-r.chR>=0&&r.rowR-r.chR<=4,'NP16: '+t+'the roll-up spans the rows\' width, '+r.hdL+' to '+r.hdR+' against '+r.rowL+' to '+r.rowR+', its chevron ends '+(r.rowR-r.chR).toFixed(1)+' from the edge');
   if(open)ok(r.L.length>=2&&r.L.every(v=>near(v,r.rowL))&&r.R.length>=1&&r.R.every(v=>near(v,r.rowR)),'NP16: '+t+'the open body lines up with the rows, left '+JSON.stringify(r.L)+' of '+r.rowL+', right '+JSON.stringify(r.R)+' of '+r.rowR);
   if(!open){const pm=r.pitch;ok(pm.length===3&&Math.max(...pm)-Math.min(...pm)<=.6,'NP17: '+t+'the row pitch is one number across Balance, Energy and Action, '+JSON.stringify(pm.map(v=>+v.toFixed(2))));}
  }
  /* NP9: a repaint that changes nothing reads no layout (a spoken turn re-renders Story and calls sync) */
  const lay=await pg.evaluate(async()=>{await new Promise(r=>setTimeout(r,900));let n=0;const P=Element.prototype,g=P.getBoundingClientRect,o=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'offsetParent');
   P.getBoundingClientRect=function(){n++;return g.call(this);};Object.defineProperty(HTMLElement.prototype,'offsetParent',{get(){n++;return o.get.call(this);},configurable:true});
   try{tabLitPaint();tabLitPaint();}finally{P.getBoundingClientRect=g;Object.defineProperty(HTMLElement.prototype,'offsetParent',o);}
   return {n,st:NavPour.state()};});
  ok(lay.n===0,'NP9: '+tag+'a repaint with nothing changed reads no layout, '+lay.n+' reads, '+JSON.stringify(lay.st));
  ok(errs.length===0,'NP: '+tag+'no page errors, '+JSON.stringify(errs));
  await ctx.close();
 }
 const src=await (async()=>{const pg=await browser.newPage();await pg.goto(FILE,{timeout:90000});const r=await pg.evaluate(()=>({a:secPaint.toString(),b:tabLitPaint.toString(),n:Object.keys(NavPour)}));await pg.close();return r;})();
 ok(/NavPour\.pre\(\)/.test(src.a)&&/NavPour\.sync\(\)/.test(src.a),'NP8: secPaint calls NavPour.pre and sync');
 ok(/NavPour\.sync\(\)/.test(src.b),'NP8: tabLitPaint calls NavPour.sync');
 /* NP11, NP12 (QA round 2, 20 December): Quick's keyboard ring is Quick's own,
    and a section pressed mid-pour leaves no tab faded anywhere */
 { const c=await browser.newContext({viewport:{width:1920,height:1080}});const q=await c.newPage();
  await q.goto(FILE,{timeout:90000});try{await q.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
  await q.waitForTimeout(800);
  await q.keyboard.press('Shift+Tab');
  const ring=await q.evaluate(()=>{const k=document.querySelector('.top .qkb');if(!k)return {none:true};k.focus();
   document.querySelector('.top').classList.add('navkbd');
   const a=getComputedStyle(k,'::after'),b=k.getBoundingClientRect();return {w:parseFloat(a.width),own:b.width,fv:k.matches(':focus-visible')};});
  ok(ring.none||(ring.fv&&Math.abs(ring.w-ring.own)<2),'NP11: Quick\'s keyboard ring is Quick\'s own width, '+JSON.stringify(ring));
  const secs=await q.evaluate(()=>[...document.querySelectorAll('#secbar .secb')].filter(b=>b.offsetParent).map(b=>b.getAttribute('data-sec')));
  const press=k=>q.evaluate(k=>document.querySelector('#secbar .secb[data-sec="'+k+'"]').click(),k);
  let left=[];
  for(const d of [160,220,300]){
   for(let i=0;i+1<secs.length;i++){await press(secs[i]);await q.waitForTimeout(1300);await press(secs[i+1]);await q.waitForTimeout(d);await press(secs[(i+2)%secs.length]);await q.waitForTimeout(1500);
    const f=await q.evaluate(()=>[...document.querySelectorAll('.top .tabtop')].filter(b=>b.style.opacity!==''||b.style.transform!=='').map(b=>b.getAttribute('data-tabk')+':'+b.style.opacity));
    if(f.length)left.push(d+'ms '+secs[i+1]+'>'+secs[(i+2)%secs.length]+' '+f.join(','));}}
  ok(left.length===0,'NP12: a section pressed 160 to 300 ms into a pour leaves no tab faded, '+JSON.stringify(left.slice(0,4)));
  await c.close();}
 /* NP10: below desktop the Pour draws nothing and adds no height (QA, 20 December: a 300 x 150 svg on phones) */
 for(const [W,H] of [[1180,900],[900,900],[390,844]]){
  const c=await browser.newContext({viewport:{width:W,height:H}});const q=await c.newPage();
  await q.goto(FILE,{timeout:90000});try{await q.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
  await q.waitForTimeout(800);
  const r=await q.evaluate(()=>{const s=document.querySelector('.navgoo-svg');const b=s?s.getBoundingClientRect():{width:0,height:0};return {disp:s?getComputedStyle(s).display:'none',w:b.width,h:b.height};});
  ok(r.disp==='none'&&r.w===0&&r.h===0,'NP10: '+W+': the Pour draws nothing below desktop, '+JSON.stringify(r));
  await c.close();}
 { const c=await browser.newContext({viewport:{width:1920,height:1080}});const q=await c.newPage();
  await q.goto(FILE,{timeout:90000});try{await q.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
  await q.waitForTimeout(800);await q.setViewportSize({width:1000,height:900});await q.waitForTimeout(600);
  const r=await q.evaluate(()=>{const s=document.querySelector('.navgoo-svg');return {disp:getComputedStyle(s).display,h:s.getBoundingClientRect().height,faded:[...document.querySelectorAll('#tabbar .tabtop')].filter(b=>b.style.opacity!==''||b.style.transform!=='').length};});
  ok(r.disp==='none'&&r.h===0&&r.faded===0,'NP10: desktop shrunk to 1000 leaves no drawing and no faded tab, '+JSON.stringify(r));
  await c.close();}
 /* NP18, 21 December, owner ruling: "Let's hide the energetics tab for now. A lot of those tools are migrating into Avatar."
    At 1920 on Sofia: Play shows four sub-tabs and no Energetics (no button, no word, nothing focusable for it), the four are
    evenly spaced and starting at the Play pill's left edge as the five did, and a request for Energetics from anywhere (a deep link, a voice command, a
    search result, an in-app link all end in setTab) lands on the Avatar. The page itself is kept: setTabHeld still opens it.
    CHANGED 22 December, owner ruling: "I want the avatar left of the field, but I want it to start on the field." The order is
    Avatar, Field, Body, Compass, and what sits under the Play pill's centre is the lit Field, not the row's left edge. */
 /* CHANGED 27 December: Meditative journeys is the fifth, after Compass, the owner asked for it under Play. */
 { const c=await browser.newContext({viewport:{width:1920,height:1080}});const q=await c.newPage();
  await q.goto(FILE,{timeout:90000});try{await q.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
  await q.waitForTimeout(800);
  const r=await q.evaluate(async()=>{
   for(let i=0;i<PEOPLE.length;i++)if(/Sofia/.test(PEOPLE[i].nm)){loadP(i);break;}
   setTab(TAB.FIELD); render(); await new Promise(z=>setTimeout(z,900));
   const vis=b=>{const k=b.getBoundingClientRect();return k.width>0&&k.height>0&&getComputedStyle(b).display!=='none'&&b.offsetParent;};
   const tabs=[...document.querySelectorAll('.top .tabtop')].filter(vis);
   const names=tabs.map(b=>(b.querySelector('.n')||b).textContent.trim());
   const bx=tabs.map(b=>b.getBoundingClientRect());
   const gaps=bx.slice(1).map((k,i)=>k.left-bx[i].right);
   const pill=document.querySelector('#secbar .secb[data-sec="play"]').getBoundingClientRect();
   const anyEn=!!document.querySelector('.top [data-tabk="16"]')||/Energetics/.test((document.querySelector('.top')||{}).textContent||'');
   const out={names,gapSpread:Math.max(...gaps)-Math.min(...gaps),off:Math.abs((bx[1].left+bx[1].width/2)-(pill.left+pill.width/2)),anyEn};
   const reached=[];
   for(let n=0;n<2;n++){
    setTab(TAB.FIELD); setTab(TAB.ENERGETICS); await new Promise(z=>setTimeout(z,300));
    reached.push({tab:S.tab===TAB.INTAKE,cls:document.body.classList.contains('tab-intake')&&!document.body.classList.contains('tab-energetics'),
     host:getComputedStyle(document.getElementById('cnen')).display});}
   out.reached=reached;
   try{STORE.set(TAB_KEY,String(TAB.ENERGETICS));}catch(e){} out.kept=tabRead();
   setTab(TAB.FIELD);(typeof setTabHeld==='function'?setTabHeld:setTab)(TAB.ENERGETICS); await new Promise(z=>setTimeout(z,300));
   out.kept2=S.tab===TAB.ENERGETICS&&document.body.classList.contains('tab-energetics'); setTab(TAB.FIELD);
   return out;});
  ok(JSON.stringify(r.names)==='["Avatar","Field","Body","Compass","Meditative journeys"]'&&!r.anyEn,'NP18: Play shows five sub-tabs and no Energetics, '+JSON.stringify([r.names,r.anyEn]));
  ok(r.gapSpread<=1.5&&r.off<=2,'NP18: the five are evenly spaced and the Field sits under the Play pill, gap spread '+r.gapSpread.toFixed(2)+', off centre '+r.off.toFixed(2));
  ok(r.reached.every(x=>x.tab&&x.cls&&x.host==='none'),'NP18: a request for Energetics lands on the Avatar and the Energetics host stays hidden, '+JSON.stringify(r.reached));
  ok(r.kept===null&&r.kept2,'NP18: it is never remembered as the tab to reopen, and its page is kept and still opens through setTabHeld, '+JSON.stringify([r.kept,r.kept2]));
  await c.close();}
 await browser.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})().catch(e=>{console.error(e);process.exit(2);});

