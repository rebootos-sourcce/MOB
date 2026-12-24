/* ============================================================
   THE LAYER ROW, GATED. node tests/layerrow.js, and called from
   tests/functional.js so a full run holds it through the same code.

   18 December, rules 118, 119, 131 and 141, his words: "We need our buttons
   that turn on fetters, saboteurs, complexes, hypercomplexes... or
   supercomplexes, and masks. I want to see those buttons on the left side",
   "the icons will just go across that bottom", and "just make these black and
   white, and if I press it, they're white and black... If I press it, then it
   inverts." And for Masks: "keep the mask button there for now."

   WHAT IT HOLDS
     1  on the Field the row is in the left column under Root Energetics, six
        across in one row, in the chain's order, Masks last, none touching
        another and every one at the 44 pixel tap floor
     2  every one says what it is on hover or a held press, in at most two
        sentences, in the bar's own words for the same layer
     3  pressed means drawn: on a fresh Field all five layers are pressed and
        black with a white mark, and a press turns the layer off on the
        picture, on the glass bar and on the row together, white with a black
        mark, and a second press turns it back
     4  flat: no lift and no shadow, at rest or under a mouse
     5  Masks is live, 21 December, his words: "The last one, Masks, does
        nothing: no masks drawn on the field, nothing in the Insight panel."
        It was held inert on rule 131, and he now reads that as a bug. On a
        fresh Field it is pressed, the wheel draws the five masks of a
        reading as pressable arcs (hit kind mk), a press turns them off and
        on again on the picture and on the row together, and pressing a mask
        puts it in the Insight panel (insSelNow names it). Not aria-disabled,
        and no longer saying it is not on the Field.
     6  off the Field the row is not shown
   Checked against a known bad case: it fails on the build from before the
   row, and passes on the row.
   ============================================================ */
'use strict';
const path=require('path');

async function layerRowGate(browser,FILE,ok,booted){
 const pg=await browser.newPage({viewport:{width:1600,height:1000}});
 await pg.goto(FILE); await booted(pg);
 await pg.evaluate(()=>{loadP(3);setTab(TAB.FIELD);layPick(3);render();
  if(document.body.classList.contains('lshut')){var f=document.getElementById('lopen');/* CHANGED 22 December, owner ruling */if(f)f.click();}});
 await pg.waitForTimeout(500);
 const a=await pg.evaluate(()=>{
  const row=document.getElementById('lbrow'); if(!row)return {row:false};
  const en=document.querySelector('#lpanel > .lsec[data-sec="energetics"]');
  const bs=[...row.querySelectorAll('.lb')];
  const rs=bs.map(b=>b.getBoundingClientRect());
  const face=b=>getComputedStyle(b,'::before');
  const sent=t=>(String(t||'').match(/[.!?](\s|$)/g)||[]).length;
  return {row:true,shown:getComputedStyle(row).display!=='none'&&rs.every(r=>r.width>0),
   under:!!en&&en.nextElementSibling===row,
   keys:bs.map(b=>b.getAttribute('data-lb')).join(','),
   oneRow:rs.every(r=>Math.abs(r.top-rs[0].top)<1),
   apart:rs.every((r,i)=>i===0||r.left>=rs[i-1].right-0.5),
   faceGap:rs.length>1?(rs[1].left+parseFloat(face(bs[1]).left))-(rs[0].left+parseFloat(face(bs[0]).left)+parseFloat(face(bs[0]).width)):0,
   tap:rs.map(r=>[Math.round(r.width*10)/10,Math.round(r.height*10)/10]),
   tips:bs.map(b=>[b.getAttribute('data-tip-t'),b.getAttribute('data-tip')]),
   long:bs.filter(b=>sent(b.getAttribute('data-tip'))>2||!sent(b.getAttribute('data-tip'))).map(b=>b.getAttribute('data-lb')),
   same:bs.every(b=>{var l=FB_BYK[b.getAttribute('data-lb')];
    return l&&b.getAttribute('data-tip-t')===l.nm&&(b.getAttribute('data-tip')===l.tip||b.hasAttribute('data-lock'));}),
   flat:bs.every(b=>getComputedStyle(b).transform==='none'&&face(b).boxShadow==='none'&&getComputedStyle(b).boxShadow==='none')};});
 ok(a.row,'the Field has a layer row in the left column');
 if(!a.row){await pg.close(); return;}
 ok(a.shown&&a.under,'it is shown on the Field, directly under Root Energetics, shown '+a.shown+' under '+a.under);
 ok(a.keys==='fetters,saboteurs,complexes,hyper,character,masks','six, in the chain\'s order and Masks last, got '+a.keys);
 ok(a.oneRow&&a.apart,'one row, and no two buttons overlap');
 ok(a.faceGap>=6,'the faces stand apart, an even gap of '+a.faceGap.toFixed(1)+' px between them');
 ok(a.tap.every(t=>t[0]>=44&&t[1]>=44),'every one clears the 44 pixel tap floor, '+JSON.stringify(a.tap));
 ok(a.tips.every(t=>t[0]&&t[1])&&!a.long.length,'every one says what it is in one or two sentences, over: '+(a.long.join(',')||'none'));
 ok(a.same,'and in the glass bar\'s own words for the same layer');
 ok(a.flat,'flat: no lift and no shadow at rest');

 /* pressed means drawn, and it inverts */
 const b=await pg.evaluate(()=>{
  const row=document.getElementById('lbrow'), q=k=>row.querySelector('[data-lb="'+k+'"]');
  const bar=k=>document.querySelector('#fbar [data-fb="'+k+'"]');
  const look=k=>{const e=q(k);return {pressed:e.getAttribute('aria-pressed'),ink:getComputedStyle(e).color,
   face:getComputedStyle(e,'::before').backgroundColor};};
  const keys=['fetters','saboteurs','complexes','hyper','character'];
  const fresh=keys.map(k=>[k,q(k).getAttribute('aria-pressed'),layerOn(k),q(k).hasAttribute('data-lock')]);
  const k=keys.filter(k=>!q(k).hasAttribute('data-lock'))[0];
  window.__lb={q,bar,look};
  return {k,fresh,on:k?look(k):null};});
 /* every read waits out the face's own transition, so it reads the settled colour */
 const step=async(k,press)=>{ if(press)await pg.evaluate(k=>__lb.q(k).click(),k); await pg.waitForTimeout(450);
  return pg.evaluate(k=>Object.assign(__lb.look(k),{layer:layerOn(k),bar:__lb.bar(k)&&__lb.bar(k).getAttribute('aria-pressed')}),k);};
 if(b.k){ b.off=await step(b.k,true); b.back=await step(b.k,true); }
 /* MASKS, live. The wheel's hit list is rebuilt every frame, so each read
    waits out the layer's own 380 ms arrival or exit first. */
 const mk=async press=>{ if(press)await pg.evaluate(()=>document.querySelector('#lbrow [data-lb="masks"]').click());
  await pg.waitForTimeout(700);
  return pg.evaluate(()=>{const m=document.querySelector('#lbrow [data-lb="masks"]');
   return {dis:m.getAttribute('aria-disabled'),pressed:m.getAttribute('aria-pressed'),layer:layerOn('masks'),
    hits:HIT.filter(h=>h.k==='mk').map(h=>h.o.nm),want:r0().maskRing.map(x=>x.nm),
    tip:m.getAttribute('data-tip')||''};});};
 await pg.evaluate(()=>{window.r0=()=>compute();});
 b.maskOn=await mk(false);
 b.maskOff=await mk(true);
 b.maskBack=await mk(true);
 b.maskPress=await pg.evaluate(()=>{const h=HIT.filter(x=>x.k==='mk')[0]; if(!h)return {hit:false};
  hitPress(h,{shiftKey:false}); const s=insSelNow();
  return {hit:true,nm:h.o.nm,sel:s&&s.kind,selNm:s&&s.nm,tip:describe(h,compute(),false)};});
 ok(b.fresh.every(f=>f[3]?f[1]==='false':f[1]==='true'&&f[2]===true),
  'on a fresh Field every layer the plan can see is on and pressed, '+JSON.stringify(b.fresh));
 ok(!!b.k,'and at least one of them can be pressed, '+b.k);
 if(b.k){
  ok(b.on.face==='rgb(27, 23, 20)'&&b.on.ink==='rgb(255, 255, 255)','pressed is black with a white mark, '+JSON.stringify(b.on));
  ok(b.off.pressed==='false'&&b.off.layer===false&&b.off.bar==='false','a press turns '+b.k+' off on the picture, the bar and the row together, '+JSON.stringify(b.off));
  ok(b.off.face==='rgb(255, 255, 255)'&&b.off.ink==='rgb(27, 23, 20)','and unpressed is white with a black mark, '+JSON.stringify(b.off));
  ok(b.back.pressed==='true'&&b.back.layer===true&&b.back.bar==='true','a second press turns it back, '+JSON.stringify(b.back));}
 ok(b.maskOn.dis===null&&b.maskOn.pressed==='true'&&b.maskOn.layer===true,'Masks is live and pressed on a fresh Field, '+JSON.stringify(b.maskOn));
 ok(b.maskOn.hits.length===5&&b.maskOn.hits.join()===b.maskOn.want.join(),'and the wheel draws the five masks of the reading, drawn '+b.maskOn.hits.join()+' of '+b.maskOn.want.join());
 ok(b.maskOff.pressed==='false'&&b.maskOff.layer===false&&b.maskOff.hits.length===0,'a press takes them off the picture and off the row, '+JSON.stringify(b.maskOff));
 ok(b.maskBack.pressed==='true'&&b.maskBack.layer===true&&b.maskBack.hits.length===5,'a second press draws them again, '+JSON.stringify(b.maskBack));
 ok(b.maskPress.hit&&b.maskPress.sel==='mask'&&b.maskPress.selNm===b.maskPress.nm,'pressing a mask on the Field puts it in the Insight panel, '+JSON.stringify(b.maskPress));
 ok(/mask/i.test(b.maskPress.tip||'')&&/Click for detail/.test(b.maskPress.tip||''),'and hovering one says what it is, '+(b.maskPress.tip||'').slice(0,80));
 ok(!/not yet on the Field/.test(b.maskOn.tip),'and the row no longer says it is off the Field, '+b.maskOn.tip);

 /* under a mouse: the edge darkens, nothing lifts */
 const k0=b.k||'fetters';
 if(b.k)await step(k0,true);
 const edge=()=>pg.evaluate(k=>{const e=document.querySelector('#lbrow [data-lb="'+k+'"]'),f=getComputedStyle(e,'::before');
  return {t:getComputedStyle(e).transform,sh:f.boxShadow,edge:f.borderTopColor,
   rest:getComputedStyle(document.body).getPropertyValue('--lb-edge').trim(),hi:getComputedStyle(document.body).getPropertyValue('--lb-edge-hi').trim()};},k0);
 const r0=await edge();
 await pg.hover('#lbrow [data-lb="'+k0+'"]'); await pg.waitForTimeout(450);
 const h=await edge();
 ok(h.t==='none'&&h.sh==='none','under a mouse nothing lifts, '+JSON.stringify(h));
 const lum=c=>{const m=String(c).match(/[\d.]+/g)||[0,0,0];return .2126*m[0]+.7152*m[1]+.0722*m[2];};
 ok(h.edge!==r0.edge&&lum(h.edge)<lum(r0.edge),'and the edge of an unpressed one darkens, '+r0.edge+' to '+h.edge);
 await pg.mouse.move(0,0); if(b.k)await step(k0,true);

 /* off the Field it is not shown */
 const off=await pg.evaluate(()=>{setTab(TAB.STORY);render();return getComputedStyle(document.getElementById('lbrow')).display;});
 ok(off==='none','off the Field the row is not shown, got '+off);
 await pg.close();}

module.exports={layerRowGate};

if(require.main===module){
 const {chromium}=require('playwright');
 const {FULL_SIGHT,LCOL_SEED}=require('./seed.js');
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 let PASS=0,FAIL=0;
 const ok=(c,m)=>{ if(c){PASS++;} else {FAIL++; console.log('  FAIL '+m);} };
 const booted=async p=>{
  try{ await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000}); }catch(e){}
  try{ await p.waitForTimeout(600);
   await p.evaluate(()=>{ if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose(); });
   await p.waitForTimeout(120); }catch(e){}
  try{ await p.waitForFunction(()=>typeof enterOver!=='function'||enterOver(),null,{timeout:4000}); }catch(e){}};
 (async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
  require('./net.js').guardBrowser(browser);
  browser.newPage=(orig=>async function(...a){const pg=await orig.apply(browser,a);
   await pg.addInitScript(LCOL_SEED); await pg.addInitScript(FULL_SIGHT); return pg;})(browser.newPage);
  console.log('\n=== the layer row: black and white, inverting when pressed ===');
  try{ await layerRowGate(browser,FILE,ok,booted); }
  catch(e){ FAIL++; console.log('  FAIL the gate threw: '+e.stack); }
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);})();}
