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
  ok(near(m.fs.rv,11*m.tk,.05),'BR3: '+tag+'region pill '+m.fs.rv+' is 11 x '+m.tk);
  ok(m.ovPillShown===0,'BR3: '+tag+'no key carries a ring or a count, the comp prints none (rule 7), '+m.ovPillShown+' shown');
  ok(near(m.fs.nm,12*m.tk,.05),'BR3: '+tag+'overlay name '+m.fs.nm+' is 12 x '+m.tk);
  if(W>=1920)ok(near(m.tk,1.07,.001),'BR3: '+tag+'--tk is 1.07 at 1920, '+m.tk);
  ok(m.dots.length>=2,'BR5: '+tag+'the pager has its dots, '+m.dots.length);
  m.dots.forEach((d,i)=>{ok(d.w>=44&&d.h>=44,'BR5: '+tag+'dot '+i+' is '+Math.round(d.w)+'x'+Math.round(d.h)+', 44x44 to press');
   if(desk)ok(d.ih===8&&d.iw===8,'BR5: '+tag+'dot '+i+' draws its ring at '+d.iw+'x'+d.ih+', unchanged (8 by 8)');});
  if(desk){
   ok(near(m.left,16)&&near(m.right,16),'BR1: '+tag+'content stands '+m.left+' from the left and '+m.right+' from the right');
   ok(near(m.tilesTop-m.L.y,16),'BR1: '+tag+'the views row starts '+(m.tilesTop-m.L.y)+' under the rail top');
   ok(m.vrb<=m.hdTop&&m.hdTop<=m.krt,'BR6: '+tag+'the Overlays head stands between the views row and the keys, '+JSON.stringify([m.vrb,m.hdTop,m.krt]));
   ok(m.kfull.length===4&&m.kfull.every(r=>near(r[0]-m.L.x,16)&&near(m.L.r-r[1],16)),'BR1: '+tag+'the views row and every row of keys run edge to edge of the rail, 4 rows '+JSON.stringify(m.kfull));
   ok(m.pv.length===2&&near(m.pv[0].x-m.L.x,16)&&near(m.L.r-m.pv[1].r,16),'BR1: '+tag+'the Front and Back panels run edge to edge of the rail, '+JSON.stringify(m.pv.map(r=>[r.x,r.r])));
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
  /* BR7, a key: white and a hairline, ink when on, the mark above the name */
  const v7=await pg.evaluate(()=>{const cs=getComputedStyle;
   const on=document.querySelector('#bmov .fb-b.on'),off=document.querySelector('#bmov .fb-b:not(.on)');
   const geo=k=>{const g=k.querySelector('.fb-gl').getBoundingClientRect(),n=k.querySelector('.fb-nm').getBoundingClientRect(),t=k.getBoundingClientRect();
    return {above:g.bottom<=n.top+1,gx:Math.abs((g.left+g.right)/2-(t.left+t.right)/2),nx:Math.abs((n.left+n.right)/2-(t.left+t.right)/2)};};
   return {on:{bg:cs(on).backgroundColor,nm:cs(on.querySelector('.fb-nm')).color,g:geo(on)},off:{bg:cs(off).backgroundColor,nm:cs(off.querySelector('.fb-nm')).color,sh:cs(off).boxShadow,g:geo(off)}};});
  ok(v7.on.bg==='rgb(27, 23, 20)'&&v7.on.nm==='rgb(255, 255, 255)','BR7: '+tag+'a key that is on is solid ink with a white name, '+JSON.stringify([v7.on.bg,v7.on.nm]));
  ok(v7.off.bg==='rgb(255, 255, 255)'&&v7.off.nm==='rgb(27, 23, 20)'&&/inset/.test(v7.off.sh),'BR7: '+tag+'a key that is off is white with a hairline and an ink name, '+JSON.stringify([v7.off.bg,v7.off.nm,v7.off.sh]));
  ok([v7.on.g,v7.off.g].every(g=>g.above&&g.gx<=1.5&&g.nx<=1.5),'BR7: '+tag+'the mark stands above the name and both are centred in the key, '+JSON.stringify([v7.on.g,v7.off.g]));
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
    const pill=ch.querySelector('.fb-v'),cr=R(ch),pr=pill?R(pill):null;
    const grp={};['front:r','front:l','back:r','back:l'].forEach(g=>{const e=document.querySelector('#bmregs [data-bmgrp="'+g+'"]');
     const bs=e?[...e.querySelectorAll('.bm-pt')]:[];const v=g.split(':')[0],s=g.split(':')[1];
     const lab=[...pvs.find(p=>p.getAttribute('data-bmview')===v).querySelectorAll('.bm-pl')].map(l=>({t:l.textContent,x:R(l).left,y:R(l).top}));
     grp[g]={n:bs.length,same:bs.every(b=>b.getAttribute('data-bmside')===s&&b.getAttribute('data-bmpv')===v),
      x:bs.length?Math.min(...bs.map(b=>R(b).left)):null,top:bs.length?Math.min(...bs.map(b=>R(b).top)):null,lab:lab};});
    return {hd:hd.map(h=>h.textContent.trim()),pv:pvs.map(p=>p.getAttribute('data-bmview')),grp,
     icons:cells.filter(c=>c.querySelector('svg')&&cs(c.querySelector('svg')).display!=='none').length,
     ch:{bg:cs(ch).backgroundColor,sh:cs(ch).boxShadow,pill:!!pill,low:pr?pr.bottom>cr.bottom:false,right:pr?Math.abs(pr.right-cr.right)<=6:false,pbg:pill?cs(pill).backgroundColor:null},
     nc:{bg:cs(nc).backgroundColor,sh:cs(nc).boxShadow,pill:!!nc.querySelector('.fb-v')}};}).catch(e=>({err:String(e.message).slice(0,90)}));
   ok(!v8.err,'BR8: '+tag+'the parts can be read, '+(v8.err||''));
   if(!v8.err){
   ok(v8.hd.join('|')==='Front|Back'&&v8.pv.join('|')==='front|back','BR8: '+tag+'Front and Back head their two panels, '+JSON.stringify(v8.hd));
   const G=v8.grp;
   ok(Object.values(G).every(g=>g.n>=9&&g.same),'BR8: '+tag+'Front and Back each hold a Right group and a Left group of sided parts, nine or ten buttons each, every one of its own side, '+JSON.stringify(Object.entries(G).map(([k,g])=>[k,g.n,g.same])));
   ok(Object.entries(G).every(([k,g])=>g.lab.some(l=>l.t===(k.split(':')[1]==='l'?'Left':'Right')&&near(l.x,g.x,3)&&l.y<g.top)),'BR8: '+tag+'each group is headed by its word, Right or Left, over its own column, '+JSON.stringify(Object.entries(G).map(([k,g])=>[k,g.lab])));
   ok(G['front:r'].x<G['front:l'].x&&G['back:l'].x<G['back:r'].x,'BR8: '+tag+'the columns stand where the sides stand on the drawing: on the front the right is the viewer\'s left, on the back the left is, '+JSON.stringify([G['front:r'].x,G['front:l'].x,G['back:l'].x,G['back:r'].x]));
   ok(v8.icons===0,'BR8: '+tag+'a part is a word and no icon, '+v8.icons+' icons shown');
   ok(v8.ch.bg==='rgb(255, 255, 255)'&&/inset/.test(v8.ch.sh)&&v8.ch.pill&&v8.ch.low&&v8.ch.right&&v8.ch.pbg!=='rgba(0, 0, 0, 0)','BR8: '+tag+'a part that holds charge is a white tile with its charge pill at the lower right, '+JSON.stringify(v8.ch));
   ok(v8.nc.bg==='rgb(255, 255, 255)'&&/inset/.test(v8.nc.sh)&&!v8.nc.pill,'BR8: '+tag+'a part that holds nothing is still a white tile with a hairline and no pill (rule 320: every part a real button), '+JSON.stringify(v8.nc));
   await pg.evaluate(()=>{const c=document.querySelector('#bmregs .bm-pt:not(.nc)');c.click();});
   await pg.waitForTimeout(600);
   const v8b=await pg.evaluate(()=>{const c=document.querySelector('#bmregs .bm-pt.on');const cs=getComputedStyle;
    return c?{bg:cs(c).backgroundColor,col:cs(c.querySelector('.bm-ptnm')).color,pill:!!c.querySelector('.fb-v')}:null;});
   ok(v8b&&v8b.bg==='rgb(27, 23, 20)'&&v8b.col==='rgb(255, 255, 255)'&&v8b.pill,'BR8: '+tag+'a part that is pressed is solid ink with a white word and its charge pill, '+JSON.stringify(v8b));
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
