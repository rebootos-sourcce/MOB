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

   20 December, S5 and M1 (the rail): the Point, Mask, Energy, Field and Summary
   sections this file used to hold are gone from the build by the approved design
   (ruling 40 and the handshake's S5 and M1), and the masks left the stage in S1 to
   S4, so the blocks that asserted them are replaced by the same questions put to
   the new rail: what stands on the stage, what stands in each rail, what a blank
   profile shows, what a phone stacks. The seat rail itself is held by
   tests/avseats.js.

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
  const ring=document.querySelector('#avbody .avb-fig');
  return {ring:vis(ring), pill:document.querySelectorAll('#avbody [data-avsub]').length,
   stageSigns:document.querySelectorAll('#avbody [data-avmask]').length,
   ringGone:!document.querySelector('#avbody .av-ring')&&!document.querySelector('#avbody [data-avsat]'),
   under:!document.querySelector('#avbody .avh-work,#avbody .avh-under,#avbody .avq,#avbody .avpot'),
   rows:document.querySelectorAll('#lpanel #avrail .avr-r[data-avsat]').length, pick:document.querySelectorAll('.avin-pick').length};});
 ok(s.ring,'the figure is on screen');
 /* 20 December: the lone stage switch is gone with the Boundary tile in the rail */
 ok(s.pill===0,'no stage switch and no Masks pill on the Avatar, '+s.pill+' found');
 ok(s.stageSigns===0,'no mask sign on the stage');
 ok(s.ringGone&&s.rows===7&&s.pick===0,'no ring and no satellite on the stage, and the seven points are the rail\'s rows, '+s.rows+' rows '+s.pick+' pickers');
 ok(s.under,'nothing stands under the stage');

 console.log('\n=== the left rail ===');
 const l=await p.evaluate(()=>{
  const vis=e=>!!e&&e.getClientRects().length>0&&e.getBoundingClientRect().width>0;
  const left=[...document.querySelectorAll('#lpanel>.lsec.av-rail')].filter(vis).map(e=>e.dataset.sec).join(',');
  return {open:!document.body.classList.contains('lshut'), left, seats:!!document.querySelector('#lpanel [data-sec="avseats"] #avrail'),
   bec:!document.querySelector('#avbec,#avrel,[data-sec="avrb"]')};});
 ok(l.open,'the left column is open on arrival on the Avatar');
 /* 20 December: Point, Mask, Energy, Field and Summary are replaced by the seat rail; Release and Become stays */
 /* later the same day (owner review): Release and Become, Heard, Banked and Release first left the rail too */
 ok(l.seats&&l.bec&&l.left==='avseats','the left rail reads the seat rail and nothing else, '+l.left);

 console.log('\n=== the right rail is Insight alone ===');
 const r=await p.evaluate(()=>{
  const vis=e=>!!e&&e.getClientRects().length>0&&e.getBoundingClientRect().width>0;
  /* Insight is two sections that share its key on purpose (ins-chs, shell/body.html) */
  /* the Avatar wears the Field's right rail, where Insight's section is display:contents and its children stand in the box (20 December, round 2) */
  const visC=e=>vis(e)||(getComputedStyle(e).display==='contents'&&[...e.querySelectorAll('*')].some(vis));
  const right=[...new Set([...document.querySelectorAll('#rpanel>.lsec')].filter(visC).map(e=>e.dataset.sec))].join(',');
  const sec=k=>document.querySelectorAll('.lsec[data-sec="'+k+'"]').length;
  return {right, gone:['avinsp','avmkin','avnrg','avfield','avsum'].map(sec).join(','),
   dials:document.querySelectorAll('.avd[data-avd]').length};});
 ok(r.right==='you','the right rail is Insight and nothing else, '+r.right);
 ok(r.gone==='0,0,0,0,0','the Point, Mask, Energy, Field and Summary sections are gone from the build, '+r.gone);
 ok(r.dials===0,'and the four Energy dials with them, '+r.dials);
 const v=await p.evaluate(()=>{
  const lens=document.querySelector('#avbody .avs-stage.avs-big');
  return {edge:lens?getComputedStyle(lens).borderTopWidth+' '+getComputedStyle(lens).borderTopStyle:'', lens:lens?getComputedStyle(lens).backgroundColor:''};});
 /* 11 December, his second red pen: no frame round the stage, it stands on
    the centre panel's own ground the way the Body, the Field and the
    Compass do, so no edge and no fill of its own */
 ok(/^0px|none/.test(v.edge)&&/rgba\(0, 0, 0, 0\)|transparent/.test(v.lens),'the stage draws no frame and no ground of its own, '+v.edge+' '+v.lens);

 console.log('\n=== a blank profile ===');
 const z=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  pNew('Blank, avstage'); loadProfile(CURP); setTab(TAB.INTAKE); AV.sub='becoming'; AV.sig=''; renderAvatar(); await w(120);
  const rows=[...document.querySelectorAll('#avrail .avr-r')]; rows.forEach(e=>{if(e.getAttribute('aria-expanded')!=='true')e.click();});
  await w(120);
  return {rows:document.querySelectorAll('#avrail .avr-r').length, pills:document.querySelectorAll('#avrail .avr-p').length, chals:document.querySelectorAll('#avrail .avr-c').length,
   text:document.getElementById('avrail').innerText.replace(/\s+/g,' ').trim()};});
 /* 20 December: nothing read means nothing under a name, no placeholder (rule 6) */
 ok(z.rows===8&&z.pills===0&&z.chals===0,'nothing read: eight rows open to nothing, '+JSON.stringify(z));

 console.log('\n=== at 390 ===');
 await p.setViewportSize({width:390,height:844}); await p.waitForTimeout(300);
 const m=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  loadP(8); setTab(TAB.INTAKE); AV.sub='becoming'; AV.sig=''; renderAvatar(); await w(200);
  /* AVF-34, 11 December: a stacked screen shows one pane at a time, picked by the
     switch over the stage and opening on Avatar. 20 December: two panes, Avatar and
     Summary, the Mask pane having left with the masks. */
  const sh=e=>!!e&&e.getClientRects().length>0&&e.getBoundingClientRect().width>0;
  const q=s=>document.querySelector(s);
  const pane=()=>({ring:sh(q('#avbody .avb-fig')), stage:sh(q('#avbody .avs-stage')), rail:sh(q('#avrail .avr-r')), rb:sh(q('#avrel,#avbec')), rcol:sh(q('#rcol'))});
  const o={sw:sh(q('#avpn')), btns:[...document.querySelectorAll('#avpn [data-avpn]')].map(e=>e.getBoundingClientRect()), fig:pane()};
  q('[data-avpn="sum"]').click(); await w(60);
  o.sum=pane(); o.swSum=sh(q('#avpn'));
  q('[data-avpn="fig"]').click(); await w(60);
  o.over=document.documentElement.scrollWidth<=innerWidth+1;
  return o;});
 const B=m.btns, gaps=B.slice(1).map((r,i)=>Math.round(r.left-B[i].right)), wd=B.map(r=>Math.round(r.width));
 ok(m.sw&&B.length===2&&gaps.every(g=>g===gaps[0])&&wd.every(x=>Math.abs(x-wd[0])<=1)&&B.every(r=>r.height>=44),
  'the pane switch is two even buttons, each at least 44 high, gaps '+gaps+' widths '+wd);
 ok(m.fig.ring&&m.fig.rail&&!m.fig.rb&&!m.fig.rcol,'Avatar pane: the figure and the seat rail, '+JSON.stringify(m.fig));
 ok(!m.sum.stage&&!m.sum.rail&&!m.sum.rb&&m.sum.rcol&&m.swSum,'Summary pane: Insight alone, no stage, the switch still there, '+JSON.stringify(m.sum));
 ok(m.over,'no sideways scroll');
 await p.setViewportSize({width:1600,height:1000}); await p.waitForTimeout(300);
 /* a pane picked on a phone changes nothing on a wide screen: the switch
    is not drawn and the stage and the right rail all stand */
 const wide=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
  AV.pane='sum'; avPanePaint(); await w(60);
  const sh=e=>!!e&&e.getClientRects().length>0&&e.getBoundingClientRect().width>0, q=s=>document.querySelector(s);
  const o={sw:sh(q('#avpn')), ring:sh(q('#avbody .avb-fig')), rcol:sh(q('#rcol')), stage:sh(q('#stage')), rail:sh(q('#avrail .avr-r'))};
  AV.pane='fig'; avPanePaint(); return o;});
 ok(!wide.sw&&wide.ring&&wide.rcol&&wide.stage&&wide.rail,'at 1600 the pane switch is not drawn and every column stands, '+JSON.stringify(wide));

 ok(!errs.length,'no page errors, '+errs.join(' | '));
 await b.close();
 console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
 process.exit(FAIL?1:0);})();
