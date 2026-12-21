#!/usr/bin/env node
/* THE BODY PAGE'S RAILS AND CENTRE, round 4 (design-body-4). node tests/bodyrail.js
   ATUNED_FILE=other.html  runs against another build, for checking the checker.

   The owner's notes on the live Body page, held as measurements:

     BR1  "Left rail symmetrical, no gaps anywhere": inside the left rail the
          content stands the same distance from the left edge, the right edge
          and the foot (16), the rail starts 16 under the nav and ends 16 above
          the window, and at 1920 it does not scroll. The keys of a row and the
          four region cells of a row run edge to edge of the rail.
     BR2  "The Abdomen label clips... nothing may clip": every region word fits
          its tile and every overlay key's name fits its box, at every width.
     BR3  The +7% at 1920 (--tk 1.07): the region word, the region pill and the
          overlay pill are 11 x --tk, the key name 12 x --tk. 1440 stays 11 / 12.
     BR4  The centre takes what is left between the two rails: 16 from each, 1100
          wide at 1920, and the three columns share one top and one foot.
     BR5  The Insight pager's dots are 44 by 44 to press and the ring drawn in
          them is the size it was (8 to 10).

   Each assertion reads a rect off the page, none a CSS value typed here. */
const {chromium}=require('playwright');
const path=require('path');
const SEED=require('./seed.js');
/* PERSON: a name to a roster index, and a throw rather than a wrong row (functional.js says why) */
const PERSON_FN=`window.PERSON=function(nm){
 for(var i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm===nm)return i;
 throw new Error(nm+' is not in the roster any more');};`;
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL '+m);}};
(async()=>{
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 for(const [W,H] of [[1920,1080],[1600,1000],[1440,900],[1180,820],[390,844]]){
  const tag=W+': ', desk=W>=1181, phone=W<=720;
  const ctx=await browser.newContext({viewport:{width:W,height:H},isMobile:phone,hasTouch:phone});
  await ctx.addInitScript(SEED.FULL_SIGHT); await ctx.addInitScript(SEED.LCOL_SEED);
  await ctx.addInitScript(PERSON_FN);
  const pg=await ctx.newPage();
  const errs=[]; pg.on('pageerror',e=>errs.push(String(e.message)));
  await pg.goto(FILE,{timeout:90000});
  try{await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
  await pg.evaluate(()=>{loadP(PERSON('Lance 15'));setTab(TAB.ENERGY);});
  await pg.waitForTimeout(2200);
  const m=await pg.evaluate(()=>{
   const R=e=>{const r=e.getBoundingClientRect();return {x:r.left,y:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height};};
   const lp=document.querySelector('#lpanel'),rp=document.querySelector('#rpanel'),ov=document.querySelector('#bmov'),rg=document.querySelector('#bmregs'),hd=document.querySelector('#bmlrail .lown-hd');
   const well=document.querySelector('#stage');
   const L=R(lp),keys=[...ov.querySelectorAll('.fb-b')],cells=[...rg.querySelectorAll('.bm-pt')];
   const kr=keys.map(R),cr=cells.map(R),all=kr.concat(cr);
   const rows=(rs)=>{const m={};rs.forEach(r=>{const k=Math.round(r.y);(m[k]=m[k]||[]).push(r);});return Object.values(m);};
   const span=g=>[Math.min(...g.map(r=>r.x)),Math.max(...g.map(r=>r.r))];
   const kfull=rows(kr).map(span);
   const cfull=rows(cr).filter(g=>g.length===4).map(span);
   const cs=getComputedStyle(lp);
   const nmClip=[...ov.querySelectorAll('.fb-nm')].filter(n=>n.scrollHeight>n.clientHeight+.5||n.scrollWidth>n.clientWidth+.5).map(n=>n.textContent);
   const ptClip=cells.filter(c=>{const n=c.querySelector('.bm-ptnm'),a=R(n),t=R(c);return n.scrollWidth>n.clientWidth+.5||a.x<t.x||a.r>t.r+.5;}).map(c=>c.querySelector('.bm-ptnm').textContent);
   const pill=s=>{const e=document.querySelector(s);return e?parseFloat(getComputedStyle(e).fontSize):null;};
   const dots=[...document.querySelectorAll('#rpanel .ins-dot')].map(d=>({w:R(d).w,h:R(d).h,iw:R(d.querySelector('i')).w,ih:R(d.querySelector('i')).h}));
   return {L,hdTop:R(hd).y,hdX:R(hd).x,
    left:Math.min(...all.map(r=>r.x))-L.x,right:L.r-Math.max(...all.map(r=>r.r)),bottom:L.b-Math.max(...cr.map(r=>r.b)),
    scroll:lp.scrollHeight-lp.clientHeight,kfull,cfull,nmClip,ptClip,nKeys:keys.length,nCells:cells.length,
    tk:parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tk')),
    fs:{pt:pill('#bmregs .bm-ptnm'),rv:pill('#bmregs .fb-v'),ov:pill('#bmov .fb-v'),nm:pill('#bmov .fb-nm')},
    rp:R(rp),well:well?R(well):null,dots,inner:{w:innerWidth,h:innerHeight},docW:document.documentElement.scrollWidth};});
  const near=(a,b,t)=>Math.abs(a-b)<=(t||1);
  ok(m.nKeys>=9&&m.nCells>=14,'BR0: '+tag+'the rail holds its keys and parts, '+m.nKeys+' keys, '+m.nCells+' parts');
  ok(m.nmClip.length===0,'BR2: '+tag+'no overlay key name clips: '+m.nmClip.join(', '));
  ok(m.ptClip.length===0,'BR2: '+tag+'no region word clips: '+m.ptClip.join(', '));
  ok(m.docW<=m.inner.w,'BR2: '+tag+'no sideways page scroll, '+m.docW+' in '+m.inner.w);
  ok(near(m.fs.pt,11*m.tk,.05),'BR3: '+tag+'region word '+m.fs.pt+' is 11 x '+m.tk);
  ok(near(m.fs.rv,11*m.tk,.05),'BR3: '+tag+'region pill '+m.fs.rv+' is 11 x '+m.tk);
  ok(near(m.fs.ov,11*m.tk,.05),'BR3: '+tag+'overlay pill '+m.fs.ov+' is 11 x '+m.tk);
  ok(near(m.fs.nm,12*m.tk,.05),'BR3: '+tag+'overlay name '+m.fs.nm+' is 12 x '+m.tk);
  if(W>=1920)ok(near(m.tk,1.07,.001),'BR3: '+tag+'--tk is 1.07 at 1920, '+m.tk);
  ok(m.dots.length>=2,'BR5: '+tag+'the pager has its dots, '+m.dots.length);
  m.dots.forEach((d,i)=>{ok(d.w>=44&&d.h>=44,'BR5: '+tag+'dot '+i+' is '+Math.round(d.w)+'x'+Math.round(d.h)+', 44x44 to press');
   if(desk)ok(d.ih===8&&d.iw===8,'BR5: '+tag+'dot '+i+' draws its ring at '+d.iw+'x'+d.ih+', unchanged (8 by 8)');});
  if(desk){
   ok(near(m.left,16)&&near(m.right,16),'BR1: '+tag+'content stands '+m.left+' from the left and '+m.right+' from the right');
   ok(near(m.hdTop-m.L.y,16),'BR1: '+tag+'the rail head starts '+(m.hdTop-m.L.y)+' under the rail top');
   ok(m.kfull.length>=4&&m.kfull.every(r=>near(r[0]-m.L.x,16)&&near(m.L.r-r[1],16)),'BR1: '+tag+'every row of keys runs edge to edge of the rail '+JSON.stringify(m.kfull));
   ok(m.cfull.length>=5&&m.cfull.every(r=>near(r[0]-m.L.x,16)&&near(m.L.r-r[1],16)),'BR1: '+tag+'every row of four parts runs edge to edge of the rail, '+m.cfull.length+' rows');
   if(W>=1920){
    ok(near(m.bottom,16),'BR1: '+tag+'the last part stands '+m.bottom+' above the rail foot');
    ok(m.scroll<=1,'BR1: '+tag+'the left rail does not scroll, '+m.scroll+' over');}
   ok(near(m.L.b,m.inner.h-16)&&near(m.rp.b,m.inner.h-16),'BR4: '+tag+'both rails end 16 above the window, '+m.L.b+' and '+m.rp.b+' in '+m.inner.h);
   ok(near(m.L.y,m.rp.y),'BR4: '+tag+'both rails start together, '+m.L.y+' and '+m.rp.y);
   if(m.well){ok(near(m.well.x-m.L.r,16)&&near(m.rp.x-m.well.r,16),'BR4: '+tag+'the centre is 16 from each rail, '+(m.well.x-m.L.r)+' and '+(m.rp.x-m.well.r));
    ok(near(m.well.y,m.L.y)&&near(m.well.b,m.L.b),'BR4: '+tag+'the centre runs the rails full height, '+m.well.y+' to '+m.well.b);
    if(W===1920)ok(near(m.well.w,1100),'BR4: '+tag+'the centre is 1100 wide, '+m.well.w);}
   else ok(false,'BR4: '+tag+'the centre (#stage) could not be found');
  }
  ok(errs.length===0,'BR: '+tag+'no page errors, '+JSON.stringify(errs));
  await ctx.close();
 }
 await browser.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})().catch(e=>{console.error(e);process.exit(2);});
