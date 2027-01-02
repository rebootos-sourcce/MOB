#!/usr/bin/env node
/* THE BODY PAGE'S RAILS AND CENTRE, rounds 4 and 5 (design-body-4). node tests/bodyrail.js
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
     BR5  Insight's two tabs, Archetype and Saboteur, where the pager's dots were (25 December): both there, 44 high to
          press on a phone and 40 on the desk, never narrower than 44.

   ROUND 5 (the approved round 4 comp, skin/body4/body4.html) held as measurements, each read off the page:

     BR6  The views row: Energy body, Auric field, Toroidal field and Nerve paths, four across, edge to edge, above
          the Overlays head. The three views the Body does not draw yet say so on hover and never press or light;
          Nerve paths is a real switch.
     BR7  A key is a white tile with a hairline and solid ink with a white name when on, the mark above the name, and
          it carries no count or ring (the comp prints none).
     BR8  The parts: Front and Back, two columns each, a word on a pill with no icon, solid ink when pressed, its
          charge a pill at the lower right, grey words with no box where it holds nothing.
     BR9  The well: the figures at the comp's scale (78.5 percent of the well tall, the top 9.4 percent down), the
          outline blue grey and 3.1 wide, the body the ground with twelve percent black over it, the seven seat pills
          dark with no number and the real weight as the ring, the eye lower left and the zoom lower right, 1.0x at rest
          and its press the way back to the whole body.

   CHANGED 21 December, owner-approved Body menu (bodymenu3 After): BR7 is now the Overlays as a vertical list of rows with
   switches; BR8's parts are white raised tiles (a reading) or flat (none) with a 3 px charge bar and no pill; BR11 holds the
   panels (#DFE8ED, 1px #C9D7DF, 14, padding 8, level), two midline buttons to a row, Nodes, Butt, and no percent on a button.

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
  /* every measurement here reads the settled style, so transitions are off: on a loaded machine a 160 ms colour change had not finished when it was read */
  await ctx.addInitScript(()=>{document.addEventListener('DOMContentLoaded',()=>{const e=document.createElement('style');e.textContent='*,*::before,*::after{transition:none!important}';document.head.appendChild(e);});});
  const pg=await ctx.newPage();
  const errs=[]; pg.on('pageerror',e=>errs.push(String(e.message)));
  await pg.goto(FILE,{timeout:90000});
  try{await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
  /* BR5 is read on a person who carries both an archetype and a saboteur: one with only one of them has no tabs to press */
  await pg.evaluate(()=>{loadP(PERSON('Ana'));setTab(TAB.ENERGY);}); await pg.waitForTimeout(900);
  /* CHANGED 26 December, owner: the panel starts blank and nothing is picked for a person, so the heaviest saboteur that
     pairs with an archetype is picked here, which the panel used to do by itself */
  await pg.evaluate(()=>{const r=computeSeen(),o=(r.sabs||[]).find(o=>{const p=insPairOf({kind:'sab',nm:o.nm},r,insCtx());return p&&!p.solo;});if(o){INS_SEL={kind:'sab',nm:o.nm};render();}}); await pg.waitForTimeout(400);
  const tabs=await pg.evaluate(()=>[...document.querySelectorAll('#rpanel .ins2-tab')].map(e=>{const q=e.getBoundingClientRect();return {w:q.width,h:q.height};}));
  await pg.evaluate(()=>{loadP(PERSON('Lance 15'));setTab(TAB.ENERGY);});
  await pg.waitForTimeout(2200);
  const m=await pg.evaluate(()=>{
   const R=e=>{const r=e.getBoundingClientRect();return {x:r.left,y:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height};};
   const lp=document.querySelector('#lpanel'),rp=document.querySelector('#rpanel'),ov=document.querySelector('#bmov'),rg=document.querySelector('#bmregs'),hd=document.querySelector('#bmlrail .lown-hd'),vw=document.querySelector('#bmview')||document.createElement('div');
   const well=document.querySelector('#stage');
   const L=R(lp),keys=[...ov.querySelectorAll('.fb-b')],cells=[...rg.querySelectorAll('.bm-pt')];
   const vkeys=[...vw.querySelectorAll('.fb-b')],vr=vkeys.map(R);
   const kr=keys.map(R),cr=cells.map(R),all=kr.concat(cr).concat(vr);
   const rows=(rs)=>{const m={};rs.forEach(r=>{const k=Math.round(r.y);(m[k]=m[k]||[]).push(r);});return Object.values(m);};
   const span=g=>[Math.min(...g.map(r=>r.x)),Math.max(...g.map(r=>r.r))];
   const kfull=rows(kr.concat(vr)).map(span);
   const cfull=rows(cr).filter(g=>g.length===4).map(span);
   const cs=getComputedStyle(lp);
   const nmClip=[...ov.querySelectorAll('.fb-nm'),...vw.querySelectorAll('.fb-nm')].filter(n=>n.scrollHeight>n.clientHeight+.5||n.scrollWidth>n.clientWidth+.5).map(n=>n.textContent);
   const ptClip=cells.filter(c=>{const n=c.querySelector('.bm-ptnm'),a=R(n),t=R(c);return n.scrollWidth>n.clientWidth+.5||a.x<t.x||a.r>t.r+.5;}).map(c=>c.querySelector('.bm-ptnm').textContent);
   const pill=s=>{const e=document.querySelector(s);return e?parseFloat(getComputedStyle(e).fontSize):null;};
   return {L,tilesTop:Math.min(...vr.map(r=>r.y)),hdTop:R(hd).y,hdX:R(hd).x,vrb:Math.max(...vr.map(r=>r.b)),krt:Math.min(...kr.map(r=>r.y)),nViews:vkeys.length,
    left:Math.min(...all.map(r=>r.x))-L.x,right:L.r-Math.max(...all.map(r=>r.r)),bottom:L.b-Math.max(...cr.map(r=>r.b)),
    scroll:lp.scrollHeight-lp.clientHeight,kfull,cfull,nmClip,ptClip,nKeys:keys.length,nCells:cells.length,
    tk:parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tk')),
    fs:{pt:pill('#bmregs .bm-ptnm'),rv:pill('#bmregs .fb-v'),nm:pill('#bmov .fb-nm')},
    ovPillShown:[...document.querySelectorAll('#bmview .fb-v,#bmov .fb-v,#bmview .fb-arc,#bmov .fb-arc')].filter(e=>getComputedStyle(e).display!=='none').length,
    rp:R(rp),well:well?R(well):null,pv:[...document.querySelectorAll('#bmregs .bm-pv')].map(R),inner:{w:innerWidth,h:innerHeight},docW:document.documentElement.scrollWidth};});
  const near=(a,b,t)=>Math.abs(a-b)<=(t||1);
  ok(m.nKeys===10&&m.nViews===0&&m.nCells===24 /* CHANGED 24 December, owner ruling: Body clean-up (Nerve paths is a row) */,'BR0: '+tag+'the rail holds no view key, ten overlay keys and the 24 parts of the face the figure shows (22 December), '+m.nViews+' views, '+m.nKeys+' keys, '+m.nCells+' parts');
  ok(m.nmClip.length===0,'BR2: '+tag+'no overlay key name clips: '+m.nmClip.join(', '));
  ok(m.ptClip.length===0,'BR2: '+tag+'no region word clips: '+m.ptClip.join(', '));
  ok(m.docW<=m.inner.w,'BR2: '+tag+'no sideways page scroll, '+m.docW+' in '+m.inner.w);
  ok(near(m.fs.pt,12*m.tk,.05),'BR3: '+tag+'region word '+m.fs.pt+' is 12 x '+m.tk+' (rule 320: 12 so Low back, Sacrum and Abdomen fit a control panel button)');
  /* CHANGED 21 December, owner-approved Body menu (bodymenu3 After) */
  ok(m.fs.rv===null,'BR3: '+tag+'no region button carries a percent pill any more (the charge is a 3 px bar), '+m.fs.rv);
  ok(m.ovPillShown===0,'BR3: '+tag+'no key carries a ring or a count, the comp prints none (rule 7), '+m.ovPillShown+' shown');
  /* CHANGED 21 December, owner-approved Body menu (bodymenu3 After) */
  ok(near(m.fs.nm,13.5*m.tk,.05),'BR3: '+tag+'overlay name '+m.fs.nm+' is 13.5 x '+m.tk+' (a list row, bodymenu3 After)');
  if(W>=1920)ok(near(m.tk,1.07,.001),'BR3: '+tag+'--tk is 1.07 at 1920, '+m.tk);
  ok(tabs.length===2,'BR5: '+tag+'Insight has its two tabs, '+tabs.length);
  tabs.forEach((d,i)=>{ok(d.w>=44&&d.h>=(W<=760?44:40),'BR5: '+tag+'tab '+i+' is '+Math.round(d.w)+'x'+Math.round(d.h)+' to press');});
  if(desk){
   ok(near(m.left,16)&&near(m.right,16),'BR1: '+tag+'content stands '+m.left+' from the left and '+m.right+' from the right');
   /* CHANGED 24 December, owner ruling: Body clean-up (the lone button is gone, the head opens the rail) */
   ok(near(m.hdTop-m.L.y,16),'BR1: '+tag+'the Overlays head starts '+(m.hdTop-m.L.y)+' under the rail top');
   /* CHANGED 24 December, owner ruling: Body clean-up (no views row) */
   ok(m.hdTop<=m.krt,'BR6: '+tag+'the Overlays head stands over the keys, '+JSON.stringify([m.hdTop,m.krt]));
   /* CHANGED 21 December, owner-approved Body menu (bodymenu3 After) */
   /* CHANGED 22 December, owner ruling: the Pain row is gone, so nine overlay rows and the views row */
   ok(m.kfull.length===10&&m.kfull.every(r=>near(r[0]-m.L.x,16)&&near(m.L.r-r[1],16)),'BR1: '+tag+'every overlay row (one per overlay, ten) runs edge to edge of the rail, 10 rows '+JSON.stringify(m.kfull));
   ok(m.pv.length===1&&near(m.pv[0].x-m.L.x,16)&&near(m.L.r-m.pv[0].r,16),'BR1: '+tag+'the one panel, headed Front | Back, runs edge to edge of the rail, '+JSON.stringify(m.pv.map(r=>[r.x,r.r])));
   /* 22 December: ten overlay rows (Nadis and Meridians added), so the rail may scroll by under two rows */
   /* CHANGED 25 December, owner ruling: "Body left menu still scrolls" (was: by no more than 60 at 1920) */
   ok(m.scroll<=0,'BR1: '+tag+'the left rail does not scroll, '+m.scroll);
   ok(near(m.L.b,m.inner.h-16)&&near(m.rp.b,m.inner.h-16),'BR4: '+tag+'both rails end 16 above the window, '+m.L.b+' and '+m.rp.b+' in '+m.inner.h);
   ok(near(m.L.y,m.rp.y),'BR4: '+tag+'both rails start together, '+m.L.y+' and '+m.rp.y);
   if(m.well){ok(near(m.well.x-m.L.r,16)&&near(m.rp.x-m.well.r,16),'BR4: '+tag+'the centre is 16 from each rail, '+(m.well.x-m.L.r)+' and '+(m.rp.x-m.well.r));
    ok(near(m.well.y,m.L.y)&&near(m.well.b,m.L.b),'BR4: '+tag+'the centre runs the rails full height, '+m.well.y+' to '+m.well.b);
    if(W===1920)ok(near(m.well.w,1100),'BR4: '+tag+'the centre is 1100 wide, '+m.well.w);}
   else ok(false,'BR4: '+tag+'the centre (#stage) could not be found');
  }
  /* BR6, the views row (rule 320, 21 December): Nerve paths alone, a real switch; the three Avatar views are off the Body */
  const v6=await pg.evaluate(()=>{
   const vk=[...document.querySelectorAll('#bmview .fb-b')], rail=document.querySelector('#bmlrail'), L=document.querySelector('#lpanel').getBoundingClientRect();
   const out={names:vk.map(k=>k.querySelector('.fb-nm').textContent),soon:document.querySelectorAll('#bmlrail [data-bmsoon]').length,
    gone:['ebody','aura','torus'].map(k=>typeof BMOVL[k]),
    words:[...rail.querySelectorAll('.fb-nm,.bm-ptnm')].map(e=>e.textContent).filter(t=>/Energy body|Auric field|Toroidal field/.test(t)).length};
   const np=document.querySelector('#bmov [data-bmov="npath"]'),a=np?np.getAttribute('aria-pressed'):null;
   if(np){const r=np.getBoundingClientRect();
    out.at=[r.left-L.x,L.right-r.right,[...document.querySelectorAll('#bmov .fb-b')].indexOf(np),r.height];
    np.click();out.np=[a,np.getAttribute('aria-pressed'),!!BM.ov.on.npath];np.click();out.npBack=np.getAttribute('aria-pressed');}
   return out;});
  /* CHANGED 24 December, owner ruling: Body clean-up (Nerve paths is a row under Nodes) */
  ok(v6.names.length===0&&v6.soon===0&&v6.gone.every(t=>t==='undefined')&&v6.words===0,'BR6: '+tag+'there is no views row, and Energy body, Auric field and Toroidal field are off the Body page (no key, no BMOVL entry), '+JSON.stringify([v6.names,v6.soon,v6.gone,v6.words]));
  if(desk)ok(v6.at&&near(v6.at[0],16)&&near(v6.at[1],16)&&v6.at[2]===1&&(H>=1000?v6.at[3]===34:v6.at[3]>=27&&v6.at[3]<=34) /* CHANGED 25 December, owner ruling: no scroll, so a window under 1000 high draws shorter rows */,'BR6: '+tag+'Nerve paths is a row of the list, the second, directly under Nodes, '+JSON.stringify(v6.at));
  ok(v6.np&&v6.np[0]==='false'&&v6.np[1]==='true'&&v6.np[2]===true&&v6.npBack==='false','BR6: '+tag+'Nerve paths is a real switch, '+JSON.stringify(v6.np));
  /* BR7, an overlay is a list row (bodymenu3 After): the mark in its colour, the name, a switch on the right, one row under the next */
  /* CHANGED 21 December, owner-approved Body menu (bodymenu3 After) */
  const v7=await pg.evaluate(()=>{const cs=getComputedStyle,R=e=>e.getBoundingClientRect();
   const rows=[...document.querySelectorAll('#bmov .fb-b')];
   const on=rows.find(k=>k.classList.contains('on')),off=rows.find(k=>!k.classList.contains('on'));
   const geo=k=>{const g=R(k.querySelector('.fb-gl')),n=R(k.querySelector('.fb-nm')),w=R(k.querySelector('.bm-sw')),t=R(k);
    return {order:g.right<=n.left+1&&n.right<=w.left+1,swRight:Math.abs(t.right-w.right)<=1,h:t.height,ic:cs(k.querySelector('.fb-orb')).opacity,sw:cs(k.querySelector('.bm-sw')).backgroundColor,nm:cs(k.querySelector('.fb-nm')).color,
     knob:R(k.querySelector('.bm-sw')).left};};
   const ys=rows.map(k=>R(k).top),xs=rows.map(k=>Math.round(R(k).left));
   return {n:rows.length,on:geo(on),off:geo(off),stack:ys.every((y,i)=>i===0||y>ys[i-1]+(innerHeight>=1000?30:26) /* CHANGED 25 December, owner ruling: no scroll, shorter rows under 1000 high */)&&xs.every(x=>x===xs[0]),sws:rows.filter(k=>k.querySelector('.bm-sw')).length};});
  ok(v7.n===10&&v7.sws===10&&v7.stack /* CHANGED 24 December, owner ruling: Body clean-up (ten rows) */,'BR7: '+tag+'the ten overlays are one vertical list, a row each, every row with a switch, '+JSON.stringify([v7.n,v7.sws,v7.stack]));
  /* CHANGED 21 December, owner ruling: Body menu bodymenu3 */
  const lr=await pg.evaluate(()=>[...document.querySelectorAll('#bmregs .bm-pl')].map(e=>{const s=getComputedStyle(e);return [e.textContent,s.fontWeight,s.color,s.textAlign==='right'];}));
  ok(lr.length===2&&lr.every((x,i)=>x[1]==='400'&&x[2]==='rgb(90, 85, 79)' /* CHANGED 25 December: the reading floor, 4.5 to 1 (shell/dark.html) */&&x[3]===(i%2===1)),'BR11: '+tag+'side labels are regular #5A554F, the second against the right edge, '+JSON.stringify(lr));
  ok(v7.on.order&&v7.off.order&&v7.on.swRight&&v7.off.swRight&&(m.inner.w>1180?(m.inner.h>=1000?v7.on.h===34:v7.on.h>=27&&v7.on.h<=34) /* CHANGED 25 December, owner ruling: no scroll */:v7.on.h===44)&&v7.off.h===v7.on.h,'BR7: '+tag+'a row is 34 high, 27 to 34 under 1000 high (44 at 1180 and under, the tap floor): mark, then name, then the switch at the right edge, '+JSON.stringify([v7.on,v7.off]));
  ok(v7.on.sw==='rgb(126, 184, 212)' /* CHANGED 2 January, owner: the chosen tab's blue */&&v7.on.nm==='rgb(22, 24, 29)'&&v7.on.ic==='1','BR7: '+tag+'an overlay that is on has a blue switch track and an ink name, '+JSON.stringify([v7.on.sw,v7.on.nm,v7.on.ic]));
  ok(v7.off.sw==='rgb(227, 231, 234)'&&v7.off.nm==='rgb(110, 107, 101)' /* CHANGED 25 December: still greyed, and at the reading floor */&&parseFloat(v7.off.ic)<.6,'BR7: '+tag+'an overlay that is off has a light grey switch track and a greyed mark and name, '+JSON.stringify([v7.off.sw,v7.off.nm,v7.off.ic]));
  /* BR11, the Body menu's approved words and panels (bodymenu3 After) */
  const v11=await pg.evaluate(async()=>{const cs=getComputedStyle,R=e=>e.getBoundingClientRect();
   const w=t=>new Promise(r=>setTimeout(r,t));
   const pv=()=>document.querySelector('#bmregs .bm-pv');
   const pan=p=>{const c=cs(p);return {bg:c.backgroundColor,bw:c.borderTopWidth,bc:c.borderTopColor,rad:c.borderTopLeftRadius,pad:[c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft].join(' ')};};
   const mid=p=>{const rows={};[...p.querySelectorAll('.bm-pt:not([data-bmside])')].forEach(b=>{const k=Math.round(R(b).top);(rows[k]=rows[k]||[]).push(b.querySelector('.bm-ptnm').textContent);});return Object.values(rows).map(r=>r.join('/'));};
   const ovn=[...document.querySelectorAll('#bmov .fb-nm')].map(e=>e.textContent);
   const txt=()=>[...document.querySelectorAll('#bmregs .bm-pt')].map(b=>b.textContent).join('|');
   const face=()=>({p:pan(pv()),mid:mid(pv()),t:txt()});
   const F=face(); bmSetFace('back'); await w(300); const B=face();
   const buttBtn=document.querySelector('#bmregs .bm-pt[data-bmpart="hip"][data-bmpv="back"][data-bmside="r"]');
   const o1={pf:F.p,pb:B.p,midF:F.mid,midB:B.mid}, regtxt=F.t+'|'+B.t;
   buttBtn.click();await w(500);
   return {...o1,ovn,regtxt,pct:/%/.test(regtxt),pills:document.querySelectorAll('#bmregs .fb-v').length,
    butt:buttBtn.querySelector('.bm-ptnm').textContent,ins:(document.querySelector('#rdrill .pm-dn')||{}).textContent||'',
    bodyHasButtock:/Buttock/.test(document.querySelector('#bmlrail').innerText+((document.querySelector('#rdrill')||{}).innerText||''))};});
  ok(JSON.stringify(v11.pf)===JSON.stringify(v11.pb)&&v11.pf.bg==='rgb(223, 232, 237)'&&v11.pf.bw==='1px'&&v11.pf.bc==='rgb(201, 215, 223)'&&v11.pf.rad==='14px'&&v11.pf.pad==='8px 8px 8px 8px','BR11: '+tag+'Front and Back each sit on a panel, fill #DFE8ED, 1px #C9D7DF, radius 14, padding 8 on all four sides, '+JSON.stringify([v11.pf,v11.pb]));
  ok(v11.midF.join('|')==='Head/Neck|Chest/Abdomen'&&v11.midB.join('|')==='Head/Neck|Upper/Mid|Low/Sacrum','BR11: '+tag+'the midline buttons go two to a row, Front Head, Neck / Chest, Abdomen and Back Head, Neck / Upper, Mid / Low, Sacrum, '+JSON.stringify([v11.midF,v11.midB]));
  ok(v11.ovn.includes('Nodes')&&!v11.ovn.includes('Addresses'),'BR11: '+tag+'the Body menu says Nodes and not Addresses, '+JSON.stringify(v11.ovn));
  ok(/Butt\|/.test(v11.regtxt+'|')&&!/Buttock/.test(v11.regtxt)&&v11.butt==='Butt'&&/^Butt, right/.test(v11.ins)&&!v11.bodyHasButtock,'BR11: '+tag+'the buttock reads Butt on the button and in the Insight heading, '+JSON.stringify([v11.butt,v11.ins]));
  ok(!v11.pct&&v11.pills===0,'BR11: '+tag+'no region button prints a percent or carries a pill, '+v11.pills);
  if(desk){
   await pg.evaluate(()=>{rdClose();bmSetFace('front');});
   /* BR9, the well, is tests/bodyglow.js since 22 December (one figure, seven glowing seats) */
   /* BR8, the parts: a control panel (rule 320). Front and Back, each with a Right and a Left group, every part a tile */
   const v8f=()=>pg.evaluate(()=>{const cs=getComputedStyle,R=e=>e.getBoundingClientRect();
    const cells=[...document.querySelectorAll('#bmregs .bm-pt')];
    const pvs=[...document.querySelectorAll('#bmregs .bm-pv')];
    const hd=[...document.querySelectorAll('#bmregs .bm-ph')];
    const ch=cells.find(c=>!c.classList.contains('nc')),nc=cells.find(c=>c.classList.contains('nc'));
    const pill=ch.querySelector('.bm-bar'),cr=R(ch),pr=pill?R(pill):null;
    /* every fill is as high as its part's real charge: pct('charge', the heaviest address) of the button. CHANGED 31 December, owner ruling: a fill from the bottom, not a 3 px bar */
    const barBad=[];cells.forEach(c=>{const b=c.querySelector('.bm-bar');if(!b)return;
     const pt=BMPART.filter(p=>p.k===c.getAttribute('data-bmpart'))[0],vn=c.getAttribute('data-bmpv'),sd=c.getAttribute('data-bmside')||'';
     const top=bmPartTop(pt,vn,sd),want=top?pct('charge',top.sq):null,got=R(b).height/R(c).height*100;
     if(want===null||Math.abs(got-Math.max(want,300/R(c).height))>1.2||getComputedStyle(b).backgroundColor!==(()=>{const e=document.createElement('i');/* CHANGED 2 January, owner: "color themes that are supposed to be consistent": one pale tint of the tab's blue for every part */e.style.color='color-mix(in srgb,#7EB8D4 38%,transparent)';document.body.appendChild(e);const v=getComputedStyle(e).color;e.remove();return v;})()||Math.abs(R(b).width-R(c).width)>1||Math.abs(R(b).left-R(c).left)>1||Math.abs(R(b).bottom-R(c).bottom)>1)barBad.push(c.textContent+' '+got.toFixed(1)+' '+want);});
    const nBar=cells.filter(c=>c.querySelector('.bm-bar')).length,nRead=cells.filter(c=>!c.classList.contains('nc')).length;
    const grp={};[BM.face+':r',BM.face+':l'].forEach(g=>{const e=document.querySelector('#bmregs [data-bmgrp="'+g+'"]');
     const bs=e?[...e.querySelectorAll('.bm-pt')]:[];const v=g.split(':')[0],s=g.split(':')[1];
     const lab=[...pvs.find(p=>p.getAttribute('data-bmview')===v).querySelectorAll('.bm-pl')].map(l=>({t:l.textContent,x:R(l).left,y:R(l).top}));
     grp[g]={n:bs.length,same:bs.every(b=>b.getAttribute('data-bmside')===s&&b.getAttribute('data-bmpv')===v),
      x:bs.length?Math.min(...bs.map(b=>R(b).left)):null,top:bs.length?Math.min(...bs.map(b=>R(b).top)):null,lab:lab};});
    return {barBad,nBar,nRead,hd:hd.map(h=>h.textContent.trim()),pv:pvs.map(p=>p.getAttribute('data-bmview')),grp,
     icons:cells.filter(c=>c.querySelector('svg')&&cs(c.querySelector('svg')).display!=='none').length,
     ch:{bg:cs(ch).backgroundColor,sh:cs(ch).boxShadow,pill:!!pill,low:pr?pr.bottom>cr.bottom:false,right:pr?Math.abs(pr.right-cr.right)<=6:false,pbg:pill?cs(pill).backgroundColor:null},
     nc:{bg:cs(nc).backgroundColor,sh:cs(nc).boxShadow,pill:!!nc.querySelector('.fb-v')||!!nc.querySelector('.bm-bar'),col:cs(nc).color}};}).catch(e=>({err:String(e.message).slice(0,90)}));
   /* CHANGED 27 December, approved motion: a bar seen for the first time grows from nothing, so it is read once it has
    landed (figMove's own state), never part way */
   const landed=()=>pg.waitForFunction(()=>Object.values(FIGM.bodybars||{}).every(o=>o.done),null,{timeout:8000}).catch(()=>{});
   await landed(); const v8=await v8f(); await pg.evaluate(()=>bmSetFace('back')); await pg.waitForTimeout(400); await landed(); const v8k=await v8f(); await pg.evaluate(()=>bmSetFace('front')); await pg.waitForTimeout(400);
   if(!v8.err&&!v8k.err){Object.assign(v8.grp,v8k.grp);v8.pv=v8.pv.concat(v8k.pv);v8.barBad=v8.barBad.concat(v8k.barBad);v8.nBar+=v8k.nBar;v8.nRead+=v8k.nRead;v8.icons+=v8k.icons;}
   ok(!v8.err,'BR8: '+tag+'the parts can be read, '+(v8.err||''));
   if(!v8.err){
   ok(v8.hd.join('|')==='FrontBack'&&v8.pv.join('|')==='front|back','BR8: '+tag+'Front and Back head their two panels, '+JSON.stringify(v8.hd));
   const G=v8.grp;
   ok(Object.values(G).every(g=>g.n>=9&&g.same),'BR8: '+tag+'Front and Back each hold a Right group and a Left group of sided parts, nine or ten buttons each, every one of its own side, '+JSON.stringify(Object.entries(G).map(([k,g])=>[k,g.n,g.same])));
   ok(Object.entries(G).every(([k,g])=>g.lab.some(l=>l.t===(k.split(':')[1]==='l'?'Left':'Right')&&near(l.x,g.x,3)&&l.y<g.top)),'BR8: '+tag+'each group is headed by its word, Right or Left, over its own column, '+JSON.stringify(Object.entries(G).map(([k,g])=>[k,g.lab])));
   ok(G['front:r'].x<G['front:l'].x&&G['back:l'].x<G['back:r'].x,'BR8: '+tag+'the columns stand where the sides stand on the drawing: on the front the right is the viewer\'s left, on the back the left is, '+JSON.stringify([G['front:r'].x,G['front:l'].x,G['back:l'].x,G['back:r'].x]));
   ok(v8.icons===0,'BR8: '+tag+'a part is a word and no icon, '+v8.icons+' icons shown');
   /* CHANGED 21 December, owner-approved Body menu (bodymenu3 After) */
   ok(v8.ch.bg==='rgb(255, 255, 255)'&&v8.ch.sh==='rgba(30, 60, 80, 0.16) 0px 0px 0px 1px inset' /* CHANGED 24 December, owner ruling: Body clean-up (one tile, a hairline) */&&v8.ch.pill&&v8.ch.pbg!=='rgba(0, 0, 0, 0)','BR8: '+tag+'a part that holds charge is a white hairline tile filled from its bottom edge, '+JSON.stringify(v8.ch));
   ok(v8.nBar===v8.nRead&&v8.nBar>0&&v8.barBad.length===0,'BR8: '+tag+'every part with a reading is filled, full width, as high as its real charge, in one pale blue, '+v8.nBar+' bars, '+v8.nRead+' readings, '+JSON.stringify(v8.barBad.slice(0,3)));
   /* CHANGED 21 December, owner-approved Body menu (bodymenu3 After) */
   ok(v8.nc.bg==='rgb(255, 255, 255)'&&v8.nc.sh==='rgba(30, 60, 80, 0.16) 0px 0px 0px 1px inset'&&v8.nc.col==='rgb(98, 114, 124)'&&!v8.nc.pill /* CHANGED 24 December, owner ruling: Body clean-up (one tile for every part) */,'BR8: '+tag+'a part that holds nothing is the same white tile with a quieter word, #62727C, and no bar (rule 320: still a real button), '+JSON.stringify(v8.nc));
   await pg.evaluate(()=>{const c=document.querySelector('#bmregs .bm-pt:not(.nc)');c.click();});
   await pg.waitForTimeout(600);
   const v8b=await pg.evaluate(()=>{const c=document.querySelector('#bmregs .bm-pt.on');const cs=getComputedStyle;
    return c?{bg:cs(c).backgroundColor,col:cs(c.querySelector('.bm-ptnm')).color,pill:!!c.querySelector('.bm-bar')}:null;});
   ok(v8b&&v8b.bg==='rgb(126, 184, 212)'&&v8b.col==='rgb(11, 20, 24)'&&v8b.pill,'BR8: '+tag+'a part that is pressed is solid blue with a dark word, '+JSON.stringify(v8b));
   }
  }
  /* BR10, every part is a real button that presses the real selection, at every width */
  const v10=await pg.evaluate(async()=>{
   const w=t=>new Promise(r=>setTimeout(r,t));
   const R=e=>e.getBoundingClientRect(), out={calls:[],bad:[],small:[],n:0,sideBad:[]};
   rdClose(); await w(200);
   const orig=window.bmPartOpen; window.bmPartOpen=function(pt,vn,s){out.calls.push(pt.k+':'+vn+':'+(s||''));return orig.apply(this,arguments);};
   const list=()=>[...document.querySelectorAll('#bmregs .bm-pt')].map(b=>[b.getAttribute('data-bmpart'),b.getAttribute('data-bmpv'),b.getAttribute('data-bmside')||'']);
   const all=list(); bmSetFace('back'); await w(200); all.push(...list()); bmSetFace('front'); await w(200);
   for(const [k,v,s] of all){
    if((v==='back'?'back':'front')!==BM.face){bmSetFace(v);await w(200);}
    const sel='#bmregs .bm-pt[data-bmpart="'+k+'"][data-bmpv="'+v+'"]'+(s?'[data-bmside="'+s+'"]':':not([data-bmside])');
    const b=document.querySelector(sel); if(!b){out.bad.push(sel);continue;}
    if(b.tagName!=='BUTTON')out.bad.push('not a button '+sel);
    const r=R(b); if(r.width<44||r.height<(innerWidth>=1181?(innerHeight>1000?28:24):44) /* CHANGED 25 December, owner ruling: no scroll, so 13 rows of parts on a window 1000 high or under stand 24 */)out.small.push(k+':'+v+':'+s+' '+Math.round(r.width)+'x'+Math.round(r.height));
    const n0=out.calls.length; b.click(); await w(60); out.n++;
    const b2=document.querySelector(sel), want=k+':'+v+':'+s;
    if(out.calls.length!==n0+1||out.calls[n0]!==want)out.bad.push('call '+want+' got '+out.calls.slice(n0).join('|'));
    else{const K=bmPickKeys(), sel1=bmSelAll();
     const mine=sel1.filter(q=>q.v===(v==='back'?1:0));
     if(!b2||b2.getAttribute('aria-pressed')!=='true'||!K[v]||mine.length!==1||mine[0].side!==s)out.sideBad.push(want);}
    }
   window.bmPartOpen=orig;
   /* a press shows in the Insight panel: the right knee is named there */
   bmSetFace('front'); await w(200);
   const kb=document.querySelector('#bmregs .bm-pt[data-bmpart="knee"][data-bmpv="front"][data-bmside="r"]'); kb.click(); await w(400);
   out.ins=(document.querySelector('#rdrill .pm-dn')||{}).textContent||'';
   out.sel=bmSelAll().filter(q=>q.v===0).map(q=>q.nm+':'+q.side).join();
   return out;}).catch(e=>({err:String(e.message).slice(0,120)}));
  ok(!v10.err,'BR10: '+tag+'the parts can be pressed, '+(v10.err||''));
  if(!v10.err){
   ok(v10.n===48&&v10.bad.length===0,'BR10: '+tag+'every one of the 48 parts is a button and pressing it calls the real selection (bmPartOpen) once with its own part, face and side, '+v10.n+' pressed, '+JSON.stringify(v10.bad.slice(0,4)));
   ok(v10.sideBad.length===0,'BR10: '+tag+'each press lights its own button and its own side of the figure and no other side, '+JSON.stringify(v10.sideBad.slice(0,4)));
   ok(v10.small.length===0,'BR10: '+tag+'every part is at least 44 wide, and 44 tall at 1180 and under, 28 tall on a desk over 1000 high and 24 under it, where 13 rows share the rail (see the 44 note in the commit), '+JSON.stringify(v10.small.slice(0,4)));
   ok(/Knee/.test(v10.ins)&&/right/i.test(v10.ins)&&v10.sel==='Knee:r','BR10: '+tag+'the right Knee shows in the Insight panel and lights the right knee alone, '+JSON.stringify([v10.ins,v10.sel]));}
  ok(errs.length===0,'BR: '+tag+'no page errors, '+JSON.stringify(errs));
  await ctx.close();
 }
 await browser.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})().catch(e=>{console.error(e);process.exit(2);});
