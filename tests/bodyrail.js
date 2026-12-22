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
     BR5  The Insight pager's dots are 44 by 44 to press and the ring drawn in
          them is the size it was (8 to 10).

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
   const dots=[...document.querySelectorAll('#rpanel .ins-dot')].map(d=>({w:R(d).w,h:R(d).h,iw:R(d.querySelector('i')).w,ih:R(d.querySelector('i')).h}));
   return {L,tilesTop:Math.min(...vr.map(r=>r.y)),hdTop:R(hd).y,hdX:R(hd).x,vrb:Math.max(...vr.map(r=>r.b)),krt:Math.min(...kr.map(r=>r.y)),nViews:vkeys.length,
    left:Math.min(...all.map(r=>r.x))-L.x,right:L.r-Math.max(...all.map(r=>r.r)),bottom:L.b-Math.max(...cr.map(r=>r.b)),
    scroll:lp.scrollHeight-lp.clientHeight,kfull,cfull,nmClip,ptClip,nKeys:keys.length,nCells:cells.length,
    tk:parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tk')),
    fs:{pt:pill('#bmregs .bm-ptnm'),rv:pill('#bmregs .fb-v'),nm:pill('#bmov .fb-nm')},
    ovPillShown:[...document.querySelectorAll('#bmview .fb-v,#bmov .fb-v,#bmview .fb-arc,#bmov .fb-arc')].filter(e=>getComputedStyle(e).display!=='none').length,
    rp:R(rp),well:well?R(well):null,dots,pv:[...document.querySelectorAll('#bmregs .bm-pv')].map(R),inner:{w:innerWidth,h:innerHeight},docW:document.documentElement.scrollWidth};});
  const near=(a,b,t)=>Math.abs(a-b)<=(t||1);
  ok(m.nKeys===9&&m.nViews===1&&m.nCells===48,'BR0: '+tag+'the rail holds its one view key, nine overlay keys and 48 parts (one per region, rule 320), '+m.nViews+' views, '+m.nKeys+' keys, '+m.nCells+' parts');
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
  ok(m.dots.length>=2,'BR5: '+tag+'the pager has its dots, '+m.dots.length);
  m.dots.forEach((d,i)=>{ok(d.w>=44&&d.h>=44,'BR5: '+tag+'dot '+i+' is '+Math.round(d.w)+'x'+Math.round(d.h)+', 44x44 to press');
   if(desk)ok(d.ih===8&&d.iw===8,'BR5: '+tag+'dot '+i+' draws its ring at '+d.iw+'x'+d.ih+', unchanged (8 by 8)');});
  if(desk){
   ok(near(m.left,16)&&near(m.right,16),'BR1: '+tag+'content stands '+m.left+' from the left and '+m.right+' from the right');
   ok(near(m.tilesTop-m.L.y,16),'BR1: '+tag+'the views row starts '+(m.tilesTop-m.L.y)+' under the rail top');
   ok(m.vrb<=m.hdTop&&m.hdTop<=m.krt,'BR6: '+tag+'the Overlays head stands between the views row and the keys, '+JSON.stringify([m.vrb,m.hdTop,m.krt]));
   /* CHANGED 21 December, owner-approved Body menu (bodymenu3 After) */
   ok(m.kfull.length===10&&m.kfull.every(r=>near(r[0]-m.L.x,16)&&near(m.L.r-r[1],16)),'BR1: '+tag+'the views row and every overlay row (one per overlay, nine) run edge to edge of the rail, 10 rows '+JSON.stringify(m.kfull));
   ok(m.pv.length===2&&near(m.pv[0].x-m.L.x,16)&&near(m.L.r-m.pv[1].r,16),'BR1: '+tag+'the Front and Back panels run edge to edge of the rail, '+JSON.stringify(m.pv.map(r=>[r.x,r.r])));
   if(W>=1920){
    /* CHANGED 21 December, owner-approved Body menu (bodymenu3 After) */
    ok(near(m.bottom,25)&&near(m.L.b-Math.max(...m.pv.map(r=>r.b)),16),'BR1: '+tag+'the last part stands '+m.bottom+' above the rail foot (8 padding and 1 border of its panel, then the 16), the panels end 16 above it');
    ok(m.scroll<=1,'BR1: '+tag+'the left rail does not scroll, '+m.scroll+' over');}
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
   const np=document.querySelector('#bmview [data-bmov="npath"]'),a=np?np.getAttribute('aria-pressed'):null;
   if(np){const r=np.getBoundingClientRect(),hd=document.querySelector('#bmlrail .lown-hd').getBoundingClientRect();
    out.at=[r.left-L.x,L.right-r.right,r.top-L.y,hd.top-r.bottom,r.height];
    np.click();out.np=[a,np.getAttribute('aria-pressed'),!!BM.ov.on.npath];np.click();out.npBack=np.getAttribute('aria-pressed');}
   return out;});
  ok(v6.names.join('|')==='Nerve paths'&&v6.soon===0&&v6.gone.every(t=>t==='undefined')&&v6.words===0,'BR6: '+tag+'the views row holds Nerve paths alone, and Energy body, Auric field and Toroidal field are off the Body page (no key, no BMOVL entry), '+JSON.stringify([v6.names,v6.soon,v6.gone,v6.words]));
  if(desk)ok(v6.at&&near(v6.at[0],16)&&near(v6.at[1],16)&&near(v6.at[2],16)&&v6.at[3]>=16&&v6.at[4]>=44,'BR6: '+tag+'Nerve paths stands by itself at the top of the rail, the rail\'s full width, 16 in and 16 down, 44 tall or more, above the Overlays head, '+JSON.stringify(v6.at));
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
   return {n:rows.length,on:geo(on),off:geo(off),stack:ys.every((y,i)=>i===0||y>ys[i-1]+30)&&xs.every(x=>x===xs[0]),sws:rows.filter(k=>k.querySelector('.bm-sw')).length};});
  ok(v7.n===9&&v7.sws===9&&v7.stack,'BR7: '+tag+'the nine overlays are one vertical list, a row each, every row with a switch, '+JSON.stringify([v7.n,v7.sws,v7.stack]));
  /* CHANGED 21 December, owner ruling: Body menu bodymenu3 */
  const lr=await pg.evaluate(()=>[...document.querySelectorAll('#bmregs .bm-pl')].map(e=>{const s=getComputedStyle(e);return [e.textContent,s.fontWeight,s.color,s.textAlign==='right'];}));
  ok(lr.length===4&&lr.every((x,i)=>x[1]==='400'&&x[2]==='rgb(108, 130, 144)'&&x[3]===(i%2===1)),'BR11: '+tag+'side labels are regular #6C8290, the second against the right edge, '+JSON.stringify(lr));
  ok(v7.on.order&&v7.off.order&&v7.on.swRight&&v7.off.swRight&&v7.on.h===(m.inner.w>1180?34:44)&&v7.off.h===v7.on.h,'BR7: '+tag+'a row is 34 high (44 at 1180 and under, the tap floor): mark, then name, then the switch at the right edge, '+JSON.stringify([v7.on,v7.off]));
  ok(v7.on.sw==='rgb(22, 24, 29)'&&v7.on.nm==='rgb(22, 24, 29)'&&v7.on.ic==='1','BR7: '+tag+'an overlay that is on has a dark switch track and an ink name, '+JSON.stringify([v7.on.sw,v7.on.nm,v7.on.ic]));
  ok(v7.off.sw==='rgb(227, 231, 234)'&&v7.off.nm==='rgb(154, 163, 170)'&&parseFloat(v7.off.ic)<.6,'BR7: '+tag+'an overlay that is off has a light grey switch track and a greyed mark and name, '+JSON.stringify([v7.off.sw,v7.off.nm,v7.off.ic]));
  /* BR11, the Body menu's approved words and panels (bodymenu3 After) */
  const v11=await pg.evaluate(async()=>{const cs=getComputedStyle,R=e=>e.getBoundingClientRect();
   const w=t=>new Promise(r=>setTimeout(r,t));
   const pvs=[...document.querySelectorAll('#bmregs .bm-pv')],fr=pvs[0],bk=pvs[1];
   const pan=p=>{const c=cs(p);return {bg:c.backgroundColor,bw:c.borderTopWidth,bc:c.borderTopColor,rad:c.borderTopLeftRadius,pad:[c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft].join(' ')};};
   const mid=p=>{const rows={};[...p.querySelectorAll('.bm-pt:not([data-bmside])')].forEach(b=>{const k=Math.round(R(b).top);(rows[k]=rows[k]||[]).push(b.querySelector('.bm-ptnm').textContent);});return Object.values(rows).map(r=>r.join('/'));};
   const ovn=[...document.querySelectorAll('#bmov .fb-nm')].map(e=>e.textContent);
   const regtxt=[...document.querySelectorAll('#bmregs .bm-pt')].map(b=>b.textContent).join('|');
   const buttBtn=document.querySelector('#bmregs .bm-pt[data-bmpart="hip"][data-bmpv="back"][data-bmside="r"]');
   const o1={pf:pan(fr),pb:pan(bk),hf:R(fr).height,hb:R(bk).height,bf:R(fr).bottom,bb:R(bk).bottom,tf:R(fr).top,tb:R(bk).top,midF:mid(fr),midB:mid(bk)};
   buttBtn.click();await w(500);
   return {...o1,ovn,regtxt,pct:/%/.test(regtxt),pills:document.querySelectorAll('#bmregs .fb-v').length,
    butt:buttBtn.querySelector('.bm-ptnm').textContent,ins:(document.querySelector('#rdrill .pm-dn')||{}).textContent||'',
    bodyHasButtock:/Buttock/.test(document.querySelector('#bmlrail').innerText+((document.querySelector('#rdrill')||{}).innerText||''))};});
  ok(JSON.stringify(v11.pf)===JSON.stringify(v11.pb)&&v11.pf.bg==='rgb(223, 232, 237)'&&v11.pf.bw==='1px'&&v11.pf.bc==='rgb(201, 215, 223)'&&v11.pf.rad==='14px'&&v11.pf.pad==='8px 8px 8px 8px','BR11: '+tag+'Front and Back each sit on a panel, fill #DFE8ED, 1px #C9D7DF, radius 14, padding 8 on all four sides, '+JSON.stringify([v11.pf,v11.pb]));
  ok(near(v11.hf,v11.hb,1),'BR11: '+tag+'the Front and Back panels are the same height, '+v11.hf+' and '+v11.hb);
  if(desk&&W>=1700)ok(near(v11.bf,v11.bb,1)&&near(v11.tf,v11.tb,1),'BR11: '+tag+'the two panels start and end level, '+JSON.stringify([v11.tf,v11.tb,v11.bf,v11.bb]));
  ok(v11.midF.join('|')==='Head/Neck|Chest/Abdomen'&&v11.midB.join('|')==='Head/Neck|Upper/Mid|Low/Sacrum','BR11: '+tag+'the midline buttons go two to a row, Front Head, Neck / Chest, Abdomen and Back Head, Neck / Upper, Mid / Low, Sacrum, '+JSON.stringify([v11.midF,v11.midB]));
  ok(v11.ovn.includes('Nodes')&&!v11.ovn.includes('Addresses'),'BR11: '+tag+'the Body menu says Nodes and not Addresses, '+JSON.stringify(v11.ovn));
  ok(/Butt\|/.test(v11.regtxt+'|')&&!/Buttock/.test(v11.regtxt)&&v11.butt==='Butt'&&/^Butt, right/.test(v11.ins)&&!v11.bodyHasButtock,'BR11: '+tag+'the buttock reads Butt on the button and in the Insight heading, '+JSON.stringify([v11.butt,v11.ins]));
  ok(!v11.pct&&v11.pills===0,'BR11: '+tag+'no region button prints a percent or carries a pill, '+v11.pills);
  if(desk){
   /* BR9, the well */
   const v9=await pg.evaluate(async()=>{
    const R=e=>{const r=e.getBoundingClientRect();return {x:r.left,y:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height};};
    const wait=t=>new Promise(r=>setTimeout(r,t));
    const well=R(BM.well),b=BMG.bbox,P=BM.pan[0],H=BM.H;
    const top=(b[1]-P.cam.y)*P.cam.z+H/2,hh=(b[3]-b[1])*P.cam.z;
    const sp=[...document.querySelectorAll('#bmseatp .bm-sp')],r=compute();
    const seats=sp.map(e=>{const k=e.getAttribute('data-bmseatp'),bd=PMBANDS.find(x=>x.k===k),s=r.seats.find(x=>x.seat===bd.b),p=pct('weight',s.weight*10)||0;
     const v=e.querySelector('.bm-spa .v');
     return {k,text:e.textContent,bg:getComputedStyle(e).backgroundColor,p,dash:parseFloat((v.getAttribute('stroke-dasharray')||'').split(' ')[0]),hid:v.style.opacity==='0'};});
    const ey=R(document.querySelector('#bmeye')),ft=R(document.querySelector('#bmfit')),fv=()=>document.querySelector('#bmfit .bm-fitv').textContent;
    const path=BM.sv.querySelector('[data-bmp="0"] .pm-vec path');
    /* the canvas alpha over the body: the fill is twelve percent black, so the commonest drawn alpha inside him is 31 of 255 */
    const cx=BM.still.getContext('2d'),w=Math.max(1,Math.round(P.dx1-P.dx0)),h=BM.still.height;
    const d=cx.getImageData(Math.round(P.dx0),0,w,h).data,al=[];
    for(let i=3;i<d.length;i+=4*7){if(d[i]>0)al.push(d[i]);}
    al.sort((x,y)=>x-y);const med=al.length?al[al.length>>1]:null;
    const rest=fv();
    const c0={x:P.cam.x,y:P.cam.y},z0=P.z0;
    bmFlyTo(c0.x,c0.y,z0*2,0);for(let i=0;i<40&&fv()!=='2.0\u00d7';i++)await wait(250);const zoomed=fv(),isZ=bmZoomed();
    document.querySelector('#bmfit').click();for(let i=0;i<40&&(fv()!=='1.0\u00d7'||bmZoomed());i++)await wait(250);
    return {well,ratio:hh/H,top:top/H,seats,ey,ft,rest,zoomed,isZ,back:fv(),backZ:bmZoomed(),stroke:path?path.getAttribute('stroke'):null,sw:path?path.getAttribute('stroke-width'):null,med,
     seatLeft:R(document.querySelector('#bmseatp')).w};}).catch(e=>({err:String(e.message).slice(0,90)}));
   ok(!v9.err,'BR9: '+tag+'the well\'s figure, seat pills, eye and zoom can be read, '+(v9.err||''));
   if(!v9.err){
   ok(near(v9.ratio,.785,.012)&&near(v9.top,.094,.012),'BR9: '+tag+'the figure stands at the comp\'s scale, '+(v9.ratio*100).toFixed(1)+' percent of the well tall and '+(v9.top*100).toFixed(1)+' percent down (78.5 and 9.4)');
   ok(v9.stroke==='#4B5A69'&&parseFloat(v9.sw)>=3,'BR9: '+tag+'the outline is the comp\'s blue grey and 3.1 wide, '+v9.stroke+' '+v9.sw);
   ok(v9.med!==null&&near(v9.med,31,3),'BR9: '+tag+'the body is the ground with twelve percent black over it and not a solid ink, the commonest alpha drawn in him is '+v9.med+' of 255 (31)');
   ok(v9.seats.length===7&&v9.seats.every(k=>!/[0-9%]/.test(k.text)&&k.bg==='rgba(27, 31, 33, 0.92)'),'BR9: '+tag+'seven dark seat pills with no number in them, '+JSON.stringify(v9.seats.map(k=>[k.k,k.text,k.bg])));
   ok(v9.seats.every(k=>k.p?near(k.dash,Math.min(100,k.p),.01):k.hid),'BR9: '+tag+'the ring of each seat pill is that seat\'s real weight, '+JSON.stringify(v9.seats.map(k=>[k.k,k.p,k.dash])));
   ok(near(v9.ey.x-v9.well.x,24)&&near(v9.well.b-v9.ey.b,20)&&near(v9.well.r-v9.ft.r,24)&&near(v9.well.b-v9.ft.b,20),'BR9: '+tag+'the eye stands lower left and the zoom lower right, 24 in and 20 up, '+JSON.stringify({eye:[v9.ey.x-v9.well.x,v9.well.b-v9.ey.b],zoom:[v9.well.r-v9.ft.r,v9.well.b-v9.ft.b]}));
   ok(v9.rest==='1.0\u00d7'&&v9.zoomed==='2.0\u00d7'&&v9.isZ&&v9.back==='1.0\u00d7'&&!v9.backZ,'BR9: '+tag+'the zoom reads 1.0x at rest, the real factor opened, and its press is the way back to the whole body, '+JSON.stringify([v9.rest,v9.zoomed,v9.back]));
   }
   /* BR8, the parts: a control panel (rule 320). Front and Back, each with a Right and a Left group, every part a tile */
   const v8=await pg.evaluate(()=>{const cs=getComputedStyle,R=e=>e.getBoundingClientRect();
    const cells=[...document.querySelectorAll('#bmregs .bm-pt')];
    const pvs=[...document.querySelectorAll('#bmregs .bm-pv')];
    const hd=[...document.querySelectorAll('#bmregs .bm-ph')];
    const ch=cells.find(c=>!c.classList.contains('nc')),nc=cells.find(c=>c.classList.contains('nc'));
    const pill=ch.querySelector('.bm-bar'),cr=R(ch),pr=pill?R(pill):null;
    /* every bar is as wide as its part's real charge: pct('charge', the heaviest address) of the button, or the paint out of ten in Pain */
    const barBad=[];cells.forEach(c=>{const b=c.querySelector('.bm-bar');if(!b)return;
     const pt=BMPART.filter(p=>p.k===c.getAttribute('data-bmpart'))[0],vn=c.getAttribute('data-bmpv'),sd=c.getAttribute('data-bmside')||'';
     const top=bmPartTop(pt,vn,sd),want=top?pct('charge',top.sq):null,got=R(b).width/R(c).width*100;
     if(want===null||Math.abs(got-want)>1.2||getComputedStyle(b).backgroundColor!==(()=>{const e=document.createElement('i');e.style.color=insFlowSw(top.b);document.body.appendChild(e);const v=getComputedStyle(e).color;e.remove();return v;})()||R(b).height!==3||Math.abs(R(b).left-R(c).left)>1||Math.abs(R(b).bottom-R(c).bottom)>1)barBad.push(c.textContent+' '+got.toFixed(1)+' '+want);});
    const nBar=cells.filter(c=>c.querySelector('.bm-bar')).length,nRead=cells.filter(c=>!c.classList.contains('nc')).length;
    const grp={};['front:r','front:l','back:r','back:l'].forEach(g=>{const e=document.querySelector('#bmregs [data-bmgrp="'+g+'"]');
     const bs=e?[...e.querySelectorAll('.bm-pt')]:[];const v=g.split(':')[0],s=g.split(':')[1];
     const lab=[...pvs.find(p=>p.getAttribute('data-bmview')===v).querySelectorAll('.bm-pl')].map(l=>({t:l.textContent,x:R(l).left,y:R(l).top}));
     grp[g]={n:bs.length,same:bs.every(b=>b.getAttribute('data-bmside')===s&&b.getAttribute('data-bmpv')===v),
      x:bs.length?Math.min(...bs.map(b=>R(b).left)):null,top:bs.length?Math.min(...bs.map(b=>R(b).top)):null,lab:lab};});
    return {barBad,nBar,nRead,hd:hd.map(h=>h.textContent.trim()),pv:pvs.map(p=>p.getAttribute('data-bmview')),grp,
     icons:cells.filter(c=>c.querySelector('svg')&&cs(c.querySelector('svg')).display!=='none').length,
     ch:{bg:cs(ch).backgroundColor,sh:cs(ch).boxShadow,pill:!!pill,low:pr?pr.bottom>cr.bottom:false,right:pr?Math.abs(pr.right-cr.right)<=6:false,pbg:pill?cs(pill).backgroundColor:null},
     nc:{bg:cs(nc).backgroundColor,sh:cs(nc).boxShadow,pill:!!nc.querySelector('.fb-v')||!!nc.querySelector('.bm-bar'),col:cs(nc).color}};}).catch(e=>({err:String(e.message).slice(0,90)}));
   ok(!v8.err,'BR8: '+tag+'the parts can be read, '+(v8.err||''));
   if(!v8.err){
   ok(v8.hd.join('|')==='Front|Back'&&v8.pv.join('|')==='front|back','BR8: '+tag+'Front and Back head their two panels, '+JSON.stringify(v8.hd));
   const G=v8.grp;
   ok(Object.values(G).every(g=>g.n>=9&&g.same),'BR8: '+tag+'Front and Back each hold a Right group and a Left group of sided parts, nine or ten buttons each, every one of its own side, '+JSON.stringify(Object.entries(G).map(([k,g])=>[k,g.n,g.same])));
   ok(Object.entries(G).every(([k,g])=>g.lab.some(l=>l.t===(k.split(':')[1]==='l'?'Left':'Right')&&near(l.x,g.x,3)&&l.y<g.top)),'BR8: '+tag+'each group is headed by its word, Right or Left, over its own column, '+JSON.stringify(Object.entries(G).map(([k,g])=>[k,g.lab])));
   ok(G['front:r'].x<G['front:l'].x&&G['back:l'].x<G['back:r'].x,'BR8: '+tag+'the columns stand where the sides stand on the drawing: on the front the right is the viewer\'s left, on the back the left is, '+JSON.stringify([G['front:r'].x,G['front:l'].x,G['back:l'].x,G['back:r'].x]));
   ok(v8.icons===0,'BR8: '+tag+'a part is a word and no icon, '+v8.icons+' icons shown');
   /* CHANGED 21 December, owner-approved Body menu (bodymenu3 After) */
   ok(v8.ch.bg==='rgb(255, 255, 255)'&&v8.ch.sh==='rgba(30, 60, 80, 0.06) 0px 0px 0px 1px, rgba(30, 60, 80, 0.16) 0px 1.5px 0px 0px, rgba(30, 60, 80, 0.22) 0px 3px 6px -2px'&&v8.ch.pill&&v8.ch.pbg!=='rgba(0, 0, 0, 0)','BR8: '+tag+'a part that holds charge is a white raised tile with a 3 px bar along its inside bottom edge, '+JSON.stringify(v8.ch));
   ok(v8.nBar===v8.nRead&&v8.nBar>0&&v8.barBad.length===0,'BR8: '+tag+'every part with a reading has a bar, from the left, 3 high, as wide as its real charge, in its seat\'s chakra colour (insFlowSw), '+v8.nBar+' bars, '+v8.nRead+' readings, '+JSON.stringify(v8.barBad.slice(0,3)));
   /* CHANGED 21 December, owner-approved Body menu (bodymenu3 After) */
   ok(v8.nc.bg==='rgba(255, 255, 255, 0.35)'&&v8.nc.sh==='none'&&v8.nc.col==='rgb(143, 163, 174)'&&!v8.nc.pill,'BR8: '+tag+'a part that holds nothing is flat, 35 percent white, #8FA3AE, with no bar (rule 320: still a real button), '+JSON.stringify(v8.nc));
   await pg.evaluate(()=>{const c=document.querySelector('#bmregs .bm-pt:not(.nc)');c.click();});
   await pg.waitForTimeout(600);
   const v8b=await pg.evaluate(()=>{const c=document.querySelector('#bmregs .bm-pt.on');const cs=getComputedStyle;
    return c?{bg:cs(c).backgroundColor,col:cs(c.querySelector('.bm-ptnm')).color,pill:!!c.querySelector('.bm-bar')}:null;});
   ok(v8b&&v8b.bg==='rgb(27, 23, 20)'&&v8b.col==='rgb(255, 255, 255)'&&v8b.pill,'BR8: '+tag+'a part that is pressed is solid ink with a white word and its charge bar, '+JSON.stringify(v8b));
   }
  }
  /* BR10, every part is a real button that presses the real selection, at every width */
  const v10=await pg.evaluate(async()=>{
   const w=t=>new Promise(r=>setTimeout(r,t));
   const R=e=>e.getBoundingClientRect(), out={calls:[],bad:[],small:[],n:0,sideBad:[]};
   rdClose(); await w(200);
   const orig=window.bmPartOpen; window.bmPartOpen=function(pt,vn,s){out.calls.push(pt.k+':'+vn+':'+(s||''));return orig.apply(this,arguments);};
   const all=[...document.querySelectorAll('#bmregs .bm-pt')].map(b=>[b.getAttribute('data-bmpart'),b.getAttribute('data-bmpv'),b.getAttribute('data-bmside')||'']);
   for(const [k,v,s] of all){
    const sel='#bmregs .bm-pt[data-bmpart="'+k+'"][data-bmpv="'+v+'"]'+(s?'[data-bmside="'+s+'"]':':not([data-bmside])');
    const b=document.querySelector(sel); if(!b){out.bad.push(sel);continue;}
    if(b.tagName!=='BUTTON')out.bad.push('not a button '+sel);
    const r=R(b); if(r.width<44||r.height<(innerWidth>=1181?28:44))out.small.push(k+':'+v+':'+s+' '+Math.round(r.width)+'x'+Math.round(r.height));
    const n0=out.calls.length; b.click(); await w(60); out.n++;
    const b2=document.querySelector(sel), want=k+':'+v+':'+s;
    if(out.calls.length!==n0+1||out.calls[n0]!==want)out.bad.push('call '+want+' got '+out.calls.slice(n0).join('|'));
    else{const K=bmPickKeys(), sel1=bmSelAll();
     const mine=sel1.filter(q=>q.v===(v==='back'?1:0));
     if(!b2||b2.getAttribute('aria-pressed')!=='true'||!K[v]||mine.length!==1||mine[0].side!==s)out.sideBad.push(want);}
    }
   window.bmPartOpen=orig;
   /* a press shows in the Insight panel: the right knee is named there */
   const kb=document.querySelector('#bmregs .bm-pt[data-bmpart="knee"][data-bmpv="front"][data-bmside="r"]'); kb.click(); await w(400);
   out.ins=(document.querySelector('#rdrill .pm-dn')||{}).textContent||'';
   out.sel=bmSelAll().filter(q=>q.v===0).map(q=>q.nm+':'+q.side).join();
   return out;}).catch(e=>({err:String(e.message).slice(0,120)}));
  ok(!v10.err,'BR10: '+tag+'the parts can be pressed, '+(v10.err||''));
  if(!v10.err){
   ok(v10.n===48&&v10.bad.length===0,'BR10: '+tag+'every one of the 48 parts is a button and pressing it calls the real selection (bmPartOpen) once with its own part, face and side, '+v10.n+' pressed, '+JSON.stringify(v10.bad.slice(0,4)));
   ok(v10.sideBad.length===0,'BR10: '+tag+'each press lights its own button and its own side of the figure and no other side, '+JSON.stringify(v10.sideBad.slice(0,4)));
   ok(v10.small.length===0,'BR10: '+tag+'every part is at least 44 wide, and 44 tall at 1180 and under, 28 tall on a desk where 13 rows share the rail (see the 44 note in the commit), '+JSON.stringify(v10.small.slice(0,4)));
   ok(/Knee/.test(v10.ins)&&/right/i.test(v10.ins)&&v10.sel==='Knee:r','BR10: '+tag+'the right Knee shows in the Insight panel and lights the right knee alone, '+JSON.stringify([v10.ins,v10.sel]));}
  ok(errs.length===0,'BR: '+tag+'no page errors, '+JSON.stringify(errs));
  await ctx.close();
 }
 await browser.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})().catch(e=>{console.error(e);process.exit(2);});
