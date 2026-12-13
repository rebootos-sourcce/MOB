const {chromium}=require('playwright');const path=require('path');
/* ============================================================
   THE AVATAR AND THE MASKS ON ONE STAGE, 6 December. His words, rejecting
   the pill layout in full: "So the avatar and the masks are on the same
   center screen. The avatar silhouette is to the left, the masks are to the
   right. Pertinent information goes in the left rail. Summary information
   goes in the right."

   Held here, each against the real page in a real Chromium:
     the stage   the figure and the masks visible at once, figure left of
                 masks, and no Masks pill left to swap one for the other
     the masks   one lit square per story bmMaskRead places, the Body
                 figure's own reading, never a count of its own; a frame per
                 saboteur block; nothing lit and no arc on a blank profile
     the left    Point and Mask, the detail of what is picked, open on
                 arrival with the column itself open; a hover looks, a press
                 on a saboteur opens its stories in the person's own words
     the right   Summary, Release and Become, and the Point section gone
                 from it; the four Energy dials in Summary
     the drill   the Harmonics info card lands in a box a person can see
     the phone   the halves stack, the figure first, the masks a row

   Checked against the build before this change first (ATUNED_FILE pointed
   at main's source.html): it fails on the stage, the rails and the drill by
   name, and passes on this build.
   ============================================================ */
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const booted=async p=>{try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});}catch(e){}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 const p=await b.newPage({viewport:{width:1600,height:1000}});
 const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
 await p.goto(FILE); await booted(p); await p.waitForTimeout(300);

 console.log('\n=== the stage ===');
 const s=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t)), vis=e=>!!e&&e.getClientRects().length>0;
  const idx=PEOPLE.findIndex(x=>/^Ana\b/.test(x.name||''));
  loadP(idx<0?8:idx); setTab(TAB.INTAKE); AV.sub='becoming'; AV.sig=''; renderAvatar(); await w(200);
  /* the figure stands alone on the stage since 11 December, his red pen:
     no ring round it, and the five signs are the Mask section's picker */
  const ring=document.querySelector('#avbody .avb-fig'), mk=document.querySelector('#avbody .avmk2');
  const o={ring:vis(ring), masks:vis(mk), left:ring&&mk?ring.getBoundingClientRect().right<=mk.getBoundingClientRect().left+1:false,
   pill:document.querySelectorAll('#avbody [data-avsub="masks"]').length, signs:document.querySelectorAll('#avmkin .avmk-rail [data-avmask]').length, stageSigns:document.querySelectorAll('#avbody [data-avmask]').length,
   roster:MASKS_READ.length, first:(document.querySelector('#avmkin [data-avmask]')||{dataset:{}}).dataset.avmask,
   ringGone:!document.querySelector('#avbody .av-ring')&&!document.querySelector('#avbody [data-avsat]'), under:!document.querySelector('#avbody .avh-work,#avbody .avh-under,#avbody .avq,#avbody .avpot'),
   pick7:document.querySelectorAll('#avinsp .avin-pick [data-avsat]').length};
  /* the mask that carries the most stories on this person, so the squares
     have something to count */
  let best=MASKS_READ[0], bn=-1; const st=avState();
  MASKS_READ.forEach(m=>{const n=(typeof avmkRead==='function')?avmkRead(m,st.r).n:0; if(n>bn){bn=n;best=m;}});
  const btn=document.querySelector('#avmkin [data-avmask="'+best.nm+'"]'); if(btn){btn.click(); await w(120);}
  const st2=avState();
  o.pick=best.nm; o.want=(typeof bmMaskRead==='function'&&typeof avmkK==='function')?bmMaskRead(avmkK(best),st2.r).px.length:-1;
  o.lit=document.querySelectorAll('#avbody .avmk-hsvg .avmk-px.on').length;
  o.frames=document.querySelectorAll('#avbody .avmk-hsvg .avmk-cl').length;
  o.sabs=(typeof avmkRead==='function')?avmkRead(best,st2.r).cl.length:-1;
  o.cap=(document.querySelector('#avbody .avmk-cap b')||{}).textContent;
  o.frameCol=[...document.querySelectorAll('#avbody .avmk-cl')].every(e=>/^rgba?\(/.test(e.style.stroke));
  return o;});
 ok(s.ring&&s.masks,'the figure and the masks are on screen at once, '+JSON.stringify([s.ring,s.masks]));
 ok(s.left,'the figure stands left of the masks');
 ok(s.pill===0,'no Masks pill is left to swap one for the other, '+s.pill+' found');
 ok(s.signs===s.roster&&s.first==='Child'&&s.stageSigns===0,'all five signs are the Mask section\'s picker, Child first, none on the stage, '+s.signs+' '+s.first);
 ok(s.ringGone&&s.pick7===7,'no ring and no satellite on the stage, and the seven points are the Point section\'s picker, '+s.pick7);
 ok(s.under,'nothing stands under the stage');
 ok(s.want>0&&s.lit===s.want,'one lit square per story the Body figure\'s own reading places, '+s.lit+' against '+s.want+' on '+s.pick);
 ok(s.frames>=s.sabs&&s.sabs>0,'a frame round every saboteur\'s block, '+s.frames+' frames for '+s.sabs);
 ok(s.frameCol,'every frame wears its saboteur\'s colour, never the default grey');
 ok(s.cap===s.pick,'the hero names the mask picked, '+s.cap);

 console.log('\n=== the left rail, pertinent ===');
 const l=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t)), vis=e=>!!e&&e.getClientRects().length>0&&e.getBoundingClientRect().width>0;
  const sec=k=>document.querySelector('.lsec[data-sec="'+k+'"]');
  const o={open:!document.body.classList.contains('lshut'), point:vis(sec('avinsp')), mask:vis(sec('avmkin')),
   pointLeft:!!sec('avinsp')&&sec('avinsp').dataset.rail==='left', maskLeft:!!sec('avmkin')&&sec('avmkin').dataset.rail==='left'};
  const pick=avMaskPick().nm; o.reads=(document.querySelector('#avmkin .avin-t b')||{}).textContent===pick;
  const other=MASKS_READ.filter(m=>m.nm!==pick)[0].nm, el=document.querySelector('#avmkin [data-avmask="'+other+'"]');
  if(el){el.click(); await w(80);}
  o.look=(document.querySelector('#avmkin .avin-t b')||{}).textContent===other&&(document.querySelector('#avbody .avmk-cap b')||{}).textContent===other;
  const el2=document.querySelector('#avmkin [data-avmask="'+pick+'"]'); if(el2){el2.click(); await w(80);}
  o.back=(document.querySelector('#avmkin .avin-t b')||{}).textContent===pick;
  const row=document.querySelector('#avmkin [data-avmksab]');
  if(row){row.click(); await w(60);}
  const txt=[...document.querySelectorAll('#avmkin .avmk-st li')].map(e=>e.textContent);
  const ents=(CURP.story&&CURP.story.entries||[]).map(e=>String(e.text||'').replace(/\s+/g,' ').trim());
  o.stories=txt.length; o.own=txt.length>0&&txt.every(t=>ents.some(x=>x.indexOf(t.replace(/\.\.\.$/,''))===0)&&!/^\d{4}-\d\d-\d\d/.test(t));
  o.tipped=[...document.querySelectorAll('#avmkin .avin-l [data-tip]')].length;
  return o;});
 ok(l.open,'the left column is open on arrival on the Avatar');
 ok(l.point&&l.mask&&l.pointLeft&&l.maskLeft,'Point and Mask stand in the left rail, '+JSON.stringify(l));
 ok(l.reads,'the Mask section reads the mask picked');
 ok(l.look&&l.back,'a press on a sign in the Mask section picks that mask for the section and the hero both, and back');
 ok(l.stories>0&&l.own,'a saboteur pressed opens its stories in the person\'s own words, never a date, '+l.stories);
 ok(l.tipped===3,'three values, each label carrying its meaning on hover and tap, '+l.tipped);

 console.log('\n=== the right rail is Insight alone, 11 December ===');
 const r=await p.evaluate(()=>{
  const vis=e=>!!e&&e.getClientRects().length>0&&e.getBoundingClientRect().width>0;
  const sec=k=>document.querySelector('.lsec[data-sec="'+k+'"]');
  const L=k=>vis(sec(k))&&!!sec(k).closest('#lpanel');
  const left=[...document.querySelectorAll('#lpanel>.lsec.av-rail')].filter(vis).map(e=>e.dataset.sec).join(',');
  /* Insight is two sections that share its key on purpose (ins-chs, shell/body.html) */
  const right=[...new Set([...document.querySelectorAll('#rpanel>.lsec')].filter(vis).map(e=>e.dataset.sec))].join(',');
  return {left, right, sum:L('avsum'), rel:L('avrb'), nrg:L('avnrg'),
   bec:!!document.querySelector('#lpanel [data-sec="avrb"] #avbec'), noPoint:!document.querySelector('#rpanel [data-sec="avinsp"]'),
   dials:document.querySelectorAll('#avnrg .avd[data-avd]').length, dialsOff:document.querySelectorAll('#avbody .avd[data-avd],#avsum .avd[data-avd]').length,
   whole:!!document.querySelector('#avsum [data-tip-t="Whole"]')};});
 ok(r.sum&&r.rel&&r.nrg&&r.bec,'Energy, Release and Become, and Summary stand in the left rail, '+JSON.stringify(r));
 ok(r.left==='avinsp,avmkin,avnrg,avfield,avrb,avsum','the left rail reads Point, Mask, Energy, Field, Release and Become, Summary, '+r.left);
 ok(r.right==='you','the right rail is Insight and nothing else, '+r.right);
 ok(r.noPoint,'the Point section is no longer in the right rail');
 ok(r.dials===4&&r.dialsOff===0,'the four Energy dials are in Energy and nowhere else, '+r.dials+' '+r.dialsOff);
 ok(r.whole,'Whole carries its meaning on hover');
 /* the 6 December review of this layout, its five blocking findings */
 const v=await p.evaluate(()=>{
  const top=k=>{const e=document.querySelector('.lsec[data-sec="'+k+'"]'); return e&&e.getClientRects().length?e.getBoundingClientRect().top:null;};
  const lens=document.querySelector('#avbody .avs-stage.avs-big'), disc=document.querySelector('#avbody .avmk-hsvg circle');
  return {sum:top('avsum'), ins:top('you'), lead:[...document.querySelectorAll('#avsum .avin-l')].map(e=>e.textContent.trim()),
   lens:lens?getComputedStyle(lens).backgroundColor:'', edge:lens?getComputedStyle(lens).borderTopWidth+' '+getComputedStyle(lens).borderTopStyle:'', disc:disc?getComputedStyle(disc).fill:''};});
 ok(v.sum!==null&&v.ins!==null,'Summary and Insight both stand, in their own rails, '+v.sum+' '+v.ins);
 ok(v.lead.indexOf('Lead')>=0&&v.lead.indexOf('Mask')<0,'the Summary field is Lead, so Mask names one mask on screen, '+v.lead.join(','));
 /* 11 December, his second red pen: no frame round the stage, it stands on
    the centre panel's own ground the way the Body, the Field and the
    Compass do, so no edge and no fill of its own */
 ok(/^0px|none/.test(v.edge)&&/rgba\(0, 0, 0, 0\)|transparent/.test(v.lens),'the stage draws no frame and no ground of its own, '+v.edge+' '+v.lens);

 console.log('\n=== the Harmonics info card lands where it can be seen ===');
 const h=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  AV.sub='harm'; AV.sig=''; renderAvatar(); await w(150);
  const inf=document.querySelector('#avbody [data-avhinfo]'); if(inf){inf.click(); await w(100);}
  const d=document.querySelector('#avinsp [data-avidrill]'), bx=d?d.getBoundingClientRect():{width:0,height:0};
  const o={info:!!inf, w:Math.round(bx.width), h:Math.round(bx.height)};
  const bk=document.querySelector('#avinsp [data-avidback]'); if(bk){bk.click(); await w(60);}
  o.back=!document.querySelector('#avinsp [data-avidrill]')&&!!document.querySelector('#avinsp .avin');
  AV.sub='becoming'; renderAvatar();
  return o;});
 ok(!h.info||(h.w>100&&h.h>100),'the info card is drawn in the Point section at a size a person sees, '+h.w+' by '+h.h);
 ok(!h.info||h.back,'Back returns the section to the point');

 console.log('\n=== a blank profile ===');
 const z=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  pNew('Blank, avstage'); loadProfile(CURP); setTab(TAB.INTAKE); AV.sub='becoming'; AV.sig=''; renderAvatar(); await w(120);
  return {lit:document.querySelectorAll('#avbody .avmk-px.on').length, px:document.querySelectorAll('#avbody .avmk-px').length,
   arc:document.querySelectorAll('#avbody .avmk-ld').length, empty:!!document.querySelector('#avsum [data-say="empty"]'),
   mkEmpty:!!document.querySelector('#avmkin [data-say="empty"]')};});
 ok(z.px>0&&z.lit===0&&z.arc===0,'nothing read: the empty grid, no lit square and no arc, '+JSON.stringify(z));
 ok(z.empty&&z.mkEmpty,'Summary and Mask each say what puts something in');

 console.log('\n=== at 390 ===');
 await p.setViewportSize({width:390,height:844}); await p.waitForTimeout(300);
 const m=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  loadP(8); setTab(TAB.INTAKE); AV.sub='becoming'; AV.sig=''; renderAvatar(); await w(200);
  /* AVF-34, 11 December: a stacked screen shows one pane at a time, picked
     by the switch over the stage, and opens on Avatar. The figure and the
     masks used to be checked as one stack; each is checked in its pane. */
  const sh=e=>!!e&&e.getClientRects().length>0&&e.getBoundingClientRect().width>0;
  const q=s=>document.querySelector(s);
  const pane=()=>({ring:sh(q('#avbody .avb-fig')), mk:sh(q('#avbody .avmk2')), pt:sh(q('.lsec[data-sec="avinsp"]')),
   mkin:sh(q('.lsec[data-sec="avmkin"]')), stage:sh(q('#avbody .avs-stage')), rcol:sh(q('#rcol')), work:sh(q('#avinsp .avin-work')),
   nrg:sh(q('.lsec[data-sec="avnrg"]')), sum:sh(q('.lsec[data-sec="avsum"]')), rb:sh(q('.lsec[data-sec="avrb"]'))});
  const o={sw:sh(q('#avpn')), btns:[...document.querySelectorAll('#avpn [data-avpn]')].map(e=>e.getBoundingClientRect()), fig:pane()};
  q('[data-avpn="mask"]').click(); await w(60);
  o.mask=pane();
  const sg=[...document.querySelectorAll('#avmkin .avmk-rail [data-avmask]')].map(e=>e.getBoundingClientRect());
  /* one row by their centres: the picked sign is drawn a little larger */
  o.row=sg.length>1&&sg.every(r=>Math.abs((r.top+r.bottom)/2-(sg[1].top+sg[1].bottom)/2)<2); o.tap=sg.every(r=>r.width>=44&&r.height>=44);
  q('[data-avpn="sum"]').click(); await w(60);
  o.sum=pane(); o.swSum=sh(q('#avpn'));
  q('[data-avpn="fig"]').click(); await w(60);
  o.over=document.documentElement.scrollWidth<=innerWidth+1;
  return o;});
 const B=m.btns, gaps=B.slice(1).map((r,i)=>Math.round(r.left-B[i].right)), wd=B.map(r=>Math.round(r.width));
 ok(m.sw&&B.length===3&&gaps.every(g=>g===gaps[0])&&wd.every(x=>Math.abs(x-wd[0])<=1)&&B.every(r=>r.height>=44),
  'the pane switch is three even buttons, each at least 44 high, gaps '+gaps+' widths '+wd);
 ok(m.fig.ring&&!m.fig.mk&&m.fig.pt&&!m.fig.mkin&&m.fig.work&&m.fig.rb&&!m.fig.nrg&&!m.fig.sum&&!m.fig.rcol,'Avatar pane: the figure, Point with the release line in it, and Release and Become, '+JSON.stringify(m.fig));
 ok(!m.mask.ring&&m.mask.mk&&!m.mask.pt&&m.mask.mkin&&!m.mask.work&&!m.mask.rb&&!m.mask.nrg&&!m.mask.rcol,'Mask pane: the masks and Mask, '+JSON.stringify(m.mask));
 ok(!m.sum.stage&&!m.sum.pt&&!m.sum.rb&&m.sum.nrg&&m.sum.sum&&m.sum.rcol&&m.swSum,'Summary pane: Energy, Summary and Insight, no stage, the switch still there, '+JSON.stringify(m.sum));
 ok(m.row&&m.tap,'the five signs are a row, each at least 44 pixels, '+JSON.stringify(m.row)+' '+m.tap);
 ok(m.over,'no sideways scroll');
 const d=await p.evaluate(()=>{const st=document.querySelector('#avbody .avs-stage'), pt=document.querySelector('.lsec[data-sec="avinsp"]'),
   ai=null;
  return {inSlot:!!pt&&!!pt.closest('#avdetail'), after:st&&pt?pt.getBoundingClientRect().top>=st.getBoundingClientRect().bottom-1:false,
   before:!document.querySelector('#avbody .avh-work'),
   lcol:getComputedStyle(document.getElementById('lcol')).display};});
 ok(d.inSlot&&d.after&&d.before,'on a phone Point and Mask come right after the stage, and no work row stands under them, '+JSON.stringify(d));
 ok(d.lcol==='none','and the emptied left column is not left standing as an empty card');
 await p.setViewportSize({width:1600,height:1000}); await p.waitForTimeout(300);
 const back=await p.evaluate(()=>{const pt=document.querySelector('.lsec[data-sec="avinsp"]'); return !!pt&&!!pt.closest('#lpanel')&&!document.body.classList.contains('avdet');});
 ok(back,'widened again, they go home to the left rail');
 /* and a pane picked on a phone changes nothing on a wide screen: the switch
    is not drawn and both halves of the stage and the right rail all stand */
 const wide=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
  AV.pane='sum'; avPanePaint(); await w(60);
  const sh=e=>!!e&&e.getClientRects().length>0&&e.getBoundingClientRect().width>0, q=s=>document.querySelector(s);
  const o={sw:sh(q('#avpn')), ring:sh(q('#avbody .avb-fig')), mk:sh(q('#avbody .avmk2')), rcol:sh(q('#rcol')), stage:sh(q('#stage'))};
  AV.pane='fig'; avPanePaint(); return o;});
 ok(!wide.sw&&wide.ring&&wide.mk&&wide.rcol&&wide.stage,'at 1600 the pane switch is not drawn and every column stands, '+JSON.stringify(wide));

 ok(!errs.length,'no page errors, '+errs.join(' | '));
 await b.close();
 console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
 process.exit(FAIL?1:0);})();
