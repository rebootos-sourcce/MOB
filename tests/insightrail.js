#!/usr/bin/env node
/* ============================================================
   THE INSIGHT RAIL, IN A REAL BROWSER. 18 November.

   env NODE_PATH=$(npm root -g) CHROME=/path/to/chromium node tests/insightrail.js
   INSIGHT_HTML=file      runs against another build, for checking the checker
   MUTANTS=1              runs the gate against its own mutants and says which
                          check caught each one
   MUT_ONLY=a,b           with MUTANTS=1, only the mutants named

   The owner, 18 November, on the right rail: "The insight panel at the very top
   should say insight. Whatever I select, it should give me source AI's reading
   of the cascade of that information, how it flows through me, and what the
   appropriate actions are. And then underneath that, it lists the stack from
   superego down, which I can run protocols against. When I click on the icons
   for saboteur, complex, hypercomplex, supercomplex, there's too much text in
   there. This should just be the bars... The insight panel will always show 3
   paragraphs with dots for more information that you can select and click
   through that panel. I don't think the nested complex or super complex, hyper
   complex, etc. on that right rail is the way to go. Let's unnest them." And
   then: "Everything beneath selection, including flow, including seats,
   including grandiosity and predatory and unbending and collapse... it's all
   repeat. Running now, grandiosity, that's all repeat, get rid of that. Laws of
   integrity. Yeah, they're all on diagnostics. Get rid of that."

   WHAT IT HOLDS, each a named check below:

     Insight is the first block of the rail and nothing of the old card is left
     nothing renders after Selection, on every surface
     whatever is selected is read: every kind of door fills Insight, and
       Insight never says nothing is selected while Selection shows a card
     the reading is five registers in his order, each headed by Source AI's
       mark and its name, in a display of fixed size that never scrolls: the
       screens are laid on one row and paged sideways, 4 December, and since
       13 December the registers pour down each screen as a cascade, as many
       as fit, so What it is never stands alone over empty glass
     the header is one line, ring, name and percent; the kind is on the ring,
       unpacked; every example profile's pattern names fit it, never cut and
       never under 14 pixels
     the pager, under Release, goes left and right: back, the rings on one
       line, forward, 44 pixels each; tap, arrow keys and swipe page it, a new
       selection starts at the first, and the display never changes height
     Release stands at the foot of the Chain and opens the Imprints picker
       with the selection's addresses picked, starting nothing
     no stack, no fold: the panel cannot close, and a column shut before
       cannot stay shut
     an overshot item is offered no release, and the safety line is the whole
       behaviour register, with no Release drawn, while the check holds

   CUT 30 NOVEMBER, with the stack itself (THE DISPLAY, ui/insightui.js): the
   STACK, NERVE, RUN, POLES and PICK checks held the Superego bars, the five
   pattern levels, their nerve marks, run glyphs, poles and Pick several. The
   bars are gone from the rail on his words, so a check that they draw would
   be a check that the ruling was not carried out; each is replaced by the
   check that they are gone (NOSTACK) and by what took their job (RELEASE).
     the Selection card holds none of what it borrowed from Insight
     percents only, in the rail, in the dark and in Glass white
     an old store carrying keys the old rail kept loads clean
     390 wide fits: no sideways scroll, a gutter on both sides
     an unread record shows the doors and nothing else

   CHECKED AGAINST THE BUILD FROM BEFORE THIS CHANGE FIRST, the standing rule:
   run with INSIGHT_HTML at the c2bf52a2 build it fails the first thing it
   reads, by name, and passes on this one. MUTANTS=1 then breaks this build one
   way at a time and shows that each check is the one that notices.
   ============================================================ */
'use strict';
const fs=require('fs'), path=require('path'), os=require('os');
const {chromium}=require('playwright');
const SEED=require('./seed.js');
const SRC=process.env.INSIGHT_HTML?path.resolve(process.env.INSIGHT_HTML):path.resolve(__dirname,'..','source.html');
const CHROME=process.env.CHROME||require('playwright').chromium.executablePath();
const booted=pg=>pg.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:30000});

/* PERSON is the test helper every gate injects: a name to a roster index, and a
   throw rather than a wrong row when the roster changes (functional.js says why) */
const PERSON_FN=`window.PERSON=function(nm){
 for(var i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm===nm)return i;
 throw new Error(nm+' is not in the roster any more');};`;
async function open(browser,file,w,h,extra){
 const ctx=await browser.newContext({viewport:{width:w,height:h}});
 await ctx.addInitScript(SEED.FULL_SIGHT); await ctx.addInitScript(SEED.LCOL_SEED);
 await ctx.addInitScript(PERSON_FN);
 if(extra)await ctx.addInitScript(extra);
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(String(e.message)));
 await pg.goto('file://'+file+'?dev=1',{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(500);
 pg.errs=errs; return pg;}

/* NAMEFIT, 30 November: the header is one line, so every pattern name in
   every example profile is put in it, and each must fit at 16 pixels, or at
   no less than 14, or break once, balanced, and never be cut. Read off the
   drawn box, at the width it runs at. */
async function nameFit(pg){
 return pg.evaluate(()=>{
  const out=[]; const cur=CURP;
  for(let pi=0;pi<PEOPLE.length;pi++){
   loadP(pi); setTab(TAB.FIELD); const r=computeSeen(); if(r.unread)continue;
   for(const k of ['sups','hys','cxs','sabs'])for(const o of (r[k]||[])){
    S.pin=o; railInsight(r); const e=document.querySelector('#insight .ins-nm'); if(!e)continue;
    const fs=parseFloat(getComputedStyle(e).fontSize), lh=parseFloat(getComputedStyle(e).lineHeight)||fs*1.25;
    out.push({p:PEOPLE[pi].nm,n:o.nm,fs,lines:Math.round(e.getBoundingClientRect().height/lh),
     cut:e.scrollWidth>e.clientWidth+1||e.textContent!==o.nm&&!o.nm.startsWith(e.textContent)});}}
  S.pin=null; render();
  /* a name breaks once; a name that is two patterns joined by a plus, each
     marked overshot, can need a third line in the 1600 rail, measured
     30 November on "Crown Mourner overshot + Heart Mourner overshot" at 14
     pixels, and the only way to keep it to two would be to cut it or shrink
     it under the floor, which is what this check forbids */
  return {n:out.length,small:out.filter(x=>x.fs<14),cut:out.filter(x=>x.cut),three:out.filter(x=>x.lines>(/ \+ /.test(x.n)?3:2)),
   shrunk:out.filter(x=>x.fs<16&&x.lines===1).length,wrapped:out.filter(x=>x.lines===2).map(x=>x.n)};});}

async function readOrder(pg){
 /* THE SELECTED READING LEADS, 5 December, his words on the Body page with
    Chest open: "This is the selected information. This is what belongs
    actually under the Insight panel." The Body page's region card is a
    Selection card Insight does not read, so with it open the card stands
    straight under the header and the Chain under the card; a pattern is read
    by Insight itself, so the reading stands first and the Chain stays under
    it, above the card. Read off the drawn boxes, top to bottom.
    19 December, Field round 14 approved whole (rule 138): on the Field the
    comp shows the reading and the Chain and no Selection card, so with a
    pattern read there the card is not drawn at all. */
 return pg.evaluate(()=>{
  const T=s=>{const e=document.querySelector(s); if(!e)return null; const r=e.getBoundingClientRect(); return r.height?{t:Math.round(r.top),b:Math.round(r.bottom)}:null;};
  loadP(PERSON('Lance 15')); setTab(TAB.ENERGY); S.pin=null; rdClose(); render();
  const reg=BMG.reg.find(q=>q.v===0&&/chest/i.test(q.nm)); bmOpenKey(reg.key,false);
  const body={hd:T('#rpanel .lsec[data-sec="you"] .lsec-hd'),ins:T('#insdisp'),card:T('#rdrill'),chain:T('#inspath'),
   text:((document.getElementById('rdrill')||{}).innerText||'').slice(0,200)};
  setTab(TAB.FIELD); S.pin=null; rdClose(); const r=computeSeen(); S.pin=r.hys[0]; runDrill(S.pin); render();
  const pat={hd:T('#rpanel .lsec[data-sec="you"] .lsec-hd'),ins:T('#insdisp'),card:T('#rdrill'),chain:T('#inspath')};
  S.pin=null; rdClose(); render();
  return {body,pat};});}
function orderOk(o,phone){
 const b=o.body, p=o.pat;
 /* CHANGED 26 December: the panel holds what was picked and nothing else, so under a region's card there is no Chain of
    some other pattern the person never picked */
 return !!(b.hd&&!b.ins&&b.card&&!b.chain&&/Chest/.test(b.text)&&b.card.t>=b.hd.b&&b.card.t-b.hd.b<=40
  &&p.ins&&p.chain&&(phone?(p.card&&p.card.t>=p.chain.b):!p.card)&&p.ins.t-p.hd.b<=40&&p.chain.t>=p.ins.b);}

/* the gate itself. ok() records into one list, so MUTANTS=1 can read which
   check noticed each break. */
async function gate(browser,file,ok){
 /* ---------- 1600, a loaded record, the heaviest in the roster ---------- */
 const pg=await open(browser,file,1600,1000);
 await pg.evaluate(()=>{loadP(PERSON('Lance 15'));setTab(TAB.FIELD);S.pin=null;rdClose();render();});
 await pg.waitForTimeout(300);

 /* FIRST: Insight is the first block, and the old card is gone */
 const top=await pg.evaluate(()=>{
  const rp=document.getElementById('rpanel');
  const vis=e=>e&&e.getBoundingClientRect().height>0&&getComputedStyle(e).display!=='none';
  const kids=[...rp.children].filter(e=>vis(e)&&!e.classList.contains('rfold')).map(e=>(e.getAttribute&&e.getAttribute('data-sec'))||e.id||e.className);
  const hd=document.querySelector('#rpanel .lsec[data-sec="you"] .lsec-hd');
  return {kids,head:hd?hd.textContent.trim():'',person:!!document.getElementById('person'),psum:!!document.getElementById('psum'),
   firstText:(rp.innerText||'').trim().split('\n')[0]};});
 /* 26 December: nothing picked leaves the heading alone in the rail, and the heading's section has no box of its own */
 ok((top.kids.length===0||top.kids[0]==='you')&&top.firstText==='Insight'&&top.head==='Insight'&&!top.person&&!top.psum,
  'FIRST: the rail opens on the word Insight and the Blueprint domain card is gone, '+JSON.stringify({kids:top.kids.slice(0,4),head:top.head,person:top.person}));

 /* RE-RULED 26 December, overriding round 15 (the page opened on the heaviest saboteur): "In the insight panel, shouldn't this
    start blank unless you select something? And then when you select something, it gives you insight on what you selected."
    So on the Field and the Body, with nothing picked, the panel holds no reading, no Chain, no Parts, no Release and no words
    of a selection; a pick fills it; clearing the pick empties it again. */
 const blank=await pg.evaluate(()=>{
  const see=()=>{const h=document.getElementById('insight'), c=document.getElementById('inspath'), n=document.getElementById('rdrill-none');
   return {sel:insSelNow(),ins:h?h.innerText.trim():'',read:h?h.querySelectorAll('.ins2,.ins-id,.ins-scr').length:0,chain:c?c.innerText.trim():'',
    none:!!(n&&n.getClientRects().length),rel:!!document.getElementById('bRel')};};
  const out={}; [['field',TAB.FIELD],['body',TAB.ENERGY]].forEach(([k,t])=>{
   S.pin=null; rdClose(); setTab(t); render(); out[k]=see();
   const x=insByW(computeSeen().sabs)[0]; S.pin=x; runDrill(x); render(); out[k+'Pick']=Object.assign(see(),{want:x.nm});
   S.pin=null; rdClose(); render(); out[k+'Clear']=see();});
  return out;});
 const empty=o=>o.sel===null&&o.ins===''&&o.read===0&&o.chain===''&&!o.none&&!o.rel;
 ok(empty(blank.field)&&empty(blank.body),'BLANK: with nothing picked the Insight is blank on the Field and the Body, '+JSON.stringify([blank.field,blank.body]).slice(0,400));
 ok(['fieldPick','bodyPick'].every(k=>blank[k].sel&&blank[k].sel.nm===blank[k].want&&blank[k].read>0&&blank[k].chain!==''),'BLANK: a pick fills it with what was picked and its Chain, '+JSON.stringify([blank.fieldPick,blank.bodyPick]).slice(0,300));
 ok(empty(blank.fieldClear)&&empty(blank.bodyClear),'BLANK: clearing the pick empties it again, '+JSON.stringify([blank.fieldClear,blank.bodyClear]).slice(0,300));
 const hdb=await pg.evaluate(()=>{const o={};[['field',TAB.FIELD],['body',TAB.ENERGY]].forEach(([k,t])=>{S.pin=null;rdClose();setTab(t);render();
   const h=document.querySelector('#rpanel .lsec[data-sec="you"] .lsec-hd'), r=h&&h.getBoundingClientRect(); o[k]=h?{w:h.textContent.trim(),h:Math.round(r.height)}:null;});return o;});
 ok(['field','body'].every(k=>hdb[k]&&hdb[k].w==='Insight'&&hdb[k].h>10),'BLANK: the blank panel still wears its own heading, Insight, on the Field and the Body, '+JSON.stringify(hdb));
 await pg.evaluate(()=>{S.pin=null;rdClose();setTab(TAB.COMPASS);render();});
 await pg.waitForTimeout(300);

 /* NOTHING SELECTED: said in two parts, in both places */
 const none=await pg.evaluate(()=>({ins:(document.getElementById('insight')||{}).innerText||'',
  /* the display's empty state is a halo whose sentences are its tooltip
     since the Imprints pass of 4 December (insNoneHtml), so it is read off
     the mark's own attributes and its printed text must be nothing */
  nil:(function(){const e=document.querySelector('#insight .ins-nil');
   return e?{k:e.getAttribute('data-tip-k'),tip:e.getAttribute('data-tip'),say:e.getAttribute('data-say'),txt:(e.innerText||'').trim(),svg:!!e.querySelector('svg')}:null;})(),
  sel:(document.getElementById('rdrill-none')||{}).innerText||'',bRel:!!document.getElementById('bRel'),
  dots:document.querySelectorAll('.ins-dot,.ins-pager').length}));
 /* OVERRIDDEN, 5 December: the idle wave of 4 December (R13, R31) is gone from
    the display, his words: "That waveform becomes a button, a harmonic button
    the user can play just to the left of the source AI button. Remove it from
    where it is right now." With nothing picked Insight draws nothing, its
    display folds away, and no wave is anywhere in the rail. */
 const idle=await pg.evaluate(()=>({html:(document.getElementById('insight')||{}).innerHTML,
  wave:document.querySelectorAll('#rpanel .ins-wave').length,
  disp:getComputedStyle(document.getElementById('insdisp')).display}));
 /* OVERRIDDEN 20 December, the Compass round 3: the Compass always has a station in the plate (the comp draws Station 1 on arrival), so it is never nothing picked; held instead that it draws the plate and no wave. */
 ok(/^<div class="cp">/.test(idle.html)&&idle.wave===0,
  'NONE: with nothing picked Insight draws nothing, no wave, and its display folds away, '+JSON.stringify(idle));
 ok(!/Nothing selected|Pick an address/.test(none.ins)&&!none.bRel&&none.dots===0,
  'NONE: and says no words of a selection, draws no Release and no pager, '+JSON.stringify(none.ins.slice(0,90)));
 /* the header's pill is read with a pick in the panel, since nothing is picked for a person any more */
 await pg.evaluate(()=>{setTab(TAB.FIELD);const x=insByW(computeSeen().sabs)[0];S.pin=x;runDrill(x);render();});
 await pg.waitForTimeout(300);
 /* THE HARMONIC, 5 December: the wave's place is a 44 pixel ring in the
    header, immediately left of Source AI's, its own name and meaning on
    hover, tap and focus, ring and not fill, and a press pauses the hum that
    follows the selection and the next press plays it again */
 const harm=await pg.evaluate(()=>{
  const b=document.getElementById('insharm'), h=document.getElementById('sumhello'); if(!b||!h)return null;
  const rb=b.getBoundingClientRect(), rh=h.getBoundingClientRect();
  /* drawn is the painted pill, the border box less its clear edge; hit is what a finger lands on */
  const cb=getComputedStyle(b), ch=getComputedStyle(h), bw=(c,k)=>parseFloat(c['border'+k+'Width'])||0;
  return {w:Math.round(rb.width),hit:Math.round(rb.height),hgt:Math.round(rb.height-bw(cb,'Top')-bw(cb,'Bottom')),dy:Math.round(Math.abs(rb.top-rh.top)),
   gap:Math.round((rh.left+bw(ch,'Left'))-(rb.right-bw(cb,'Right'))),
   tag:b.tagName,label:b.getAttribute('aria-label'),hlabel:h.getAttribute('aria-label'),tip:b.getAttribute('data-tip'),htip:h.getAttribute('data-tip'),
   gloss:unpackOf('harmonic'),pressed:b.getAttribute('aria-pressed'),
   fill:[...b.querySelectorAll('svg:not(.ihz-g) circle,svg:not(.ihz-g) path')].map(e=>getComputedStyle(e).fill),
   shown:[...b.querySelectorAll('svg')].filter(v=>getComputedStyle(v).display!=='none').map(v=>v.getAttribute('class')||''),
   inHead:b.closest('.lsec[data-sec="you"]')===h.closest('.lsec[data-sec="you"]')};});
 ok(harm&&harm.tag==='BUTTON'&&harm.w>=44&&harm.hit>=44&&harm.hgt===30&&harm.dy<=1&&harm.gap>=0&&harm.gap<=8&&harm.inHead,
  'HARMONIC: a pill drawn 30 high (15 per cent under the comp\'s 36, owner, 20 December), with a target at least 44 by 44 (the tap floor), drawn no more than 8 from Source AI\'s, on the Insight header line, immediately to the left of Source AI\'s ring, '+JSON.stringify(harm));
 ok(harm&&harm.label==='Harmonic'&&harm.label!==harm.hlabel&&harm.gloss&&harm.tip===harm.gloss&&harm.tip!==harm.htip&&harm.fill.every(f=>f==='none')&&harm.shown.length===1&&/ihz-g/.test(harm.shown[0]),
  'HARMONIC: its own name, its own meaning from the glossary on hover, tap and focus, distinct from Source AI\'s, its rings never filled, and on the Field the comp\'s headphone mark alone (R14), '+JSON.stringify(harm&&{l:harm.label,t:harm.tip,f:harm.fill,g:harm.shown}));
 const press=await pg.evaluate(async()=>{
  const b=document.getElementById('insharm'), st=()=>(document.getElementById('status')||{}).textContent||'';
  const tick=()=>new Promise(z=>setTimeout(z,60));
  const a={pressed:b.getAttribute('aria-pressed'),on:INSH.on};
  b.click(); await tick();
  const p={pressed:b.getAttribute('aria-pressed'),on:INSH.on,iso:insHarmState().iso,say:st()};
  b.click(); await tick();
  const q={pressed:b.getAttribute('aria-pressed'),on:INSH.on,say:st()};
  /* the slow breath is drawn only while it sounds, and is still under Quiet and reduced motion */
  b.setAttribute('data-harm','playing');
  const g=()=>getComputedStyle(b.querySelector('.ihm-g1')).animationName;
  const m=g(); document.body.classList.add('quiet'); const qq=g(); document.body.classList.remove('quiet');
  document.body.classList.add('rm'); const rm=g(); document.body.classList.remove('rm');
  insHarmPaint();
  return {a,p,q,anim:{m,qq,rm}};});
 /* CHANGED 21 December, owner ruling: harmonic tones play on Listen after a click, never on hover. Listen plays the clicked selection's tones, so with a pick in the panel a press is iso and says what you picked, not the whole field. */
 ok(press.a.pressed==='false'&&press.a.on===false&&press.p.pressed==='true'&&press.p.on===true&&press.p.iso===true&&/what you picked/.test(press.p.say)
  &&press.q.pressed==='false'&&press.q.on===false&&/off/.test(press.q.say),
  'HARMONIC: off on arrival, a press turns it on to what is picked and says so, the next press is off and says so (13 December), '+JSON.stringify(press));
 ok(press.anim.m!=='none'&&press.anim.qq==='none'&&press.anim.rm==='none',
  'HARMONIC: its two rings beat while the hum sounds, and is still under Quiet and reduced motion, '+JSON.stringify(press.anim));
 ok(/Nothing selected\./.test(none.sel)&&/Pick an address, a pattern or a row above to read it here\./.test(none.sel),
  'NONE: and so does Selection, in the same two parts, got '+JSON.stringify(none.sel.slice(0,90)));

 const ord=await readOrder(pg);
 ok(orderOk(ord),'ORDER: at 1600 a Body region\'s card stands right under the Insight header with no Chain of anything unpicked, and on the Field a pattern\'s own reading stands first with the Chain under it and no card (R14), '+JSON.stringify(ord));
 await pg.evaluate(()=>{loadP(PERSON('Lance 15'));setTab(TAB.FIELD);S.pin=null;rdClose();render();});
 /* A HYPER COMPLEX SELECTED: the reading */
 await pg.evaluate(()=>{const r=computeSeen();S.pin=r.hys[0];runDrill(S.pin);render();});
 await pg.waitForTimeout(250);
 const rd=await pg.evaluate(()=>{
  const ins=document.getElementById('insight'); if(!ins)return null;
  /* 20 November, his words: "cycle through the depth of the insight... not
     compressed insight on one page." One register on the page in view, the
     four of them in his order across the pages. */
  const on=[...ins.querySelectorAll('.ins-pg[data-on] .ins-p')];
  const ps=[...ins.querySelectorAll('.ins-pg .ins-p')];
  /* textContent: a page out of view is visibility hidden, and innerText reads it as nothing */
  const words=ps.map(p=>p.textContent.trim().split(/\s+/).length);
  const rdb=document.getElementById('insrd'), rk=ins.querySelector('.ins-kl'), id=ins.querySelector('.ins-id');
  return {name:(ins.querySelector('.ins-nm')||{}).textContent||'',kind:rk?rk.textContent.trim():'',kindTip:rk?(rk.getAttribute('data-tip')||''):'',kindTab:rk?rk.getAttribute('tabindex'):'',
   hz:(document.getElementById('inshz')||{}).textContent||'',hzWant:(()=>{try{const cs=sonifyScope(INSH.latest.sel,computeSeen(),sonifyMode()).carriers;return cs.length===1?Math.round(cs[0].hz)+' Hz':cs.length>1?cs.length+' tones':'';}catch(e){return 'none';}})(),
   kindPrinted:!!ins.querySelector('.ins-kd'),
   fig:(ins.querySelector('.ins-fg')||{}).textContent||'',paras:on.length,pages:ins.querySelectorAll('.ins-pg').length,
   heads:[...ins.querySelectorAll('.ins-pg .ins-rn')].map(e=>e.textContent),words,bold:ps.filter(p=>p.querySelector('b')).length,
   marks:ins.querySelectorAll('.ins-pg .ins-rg .src-mk').length,ai:ps.filter(p=>p.classList.contains('src-ai')).length,
   italic:ps.some(p=>getComputedStyle(p).fontStyle==='italic'),
   idH:id?Math.round(id.getBoundingClientRect().height):0,rkW:rk?Math.round(rk.getBoundingClientRect().width):0,
   rdH:rdb?Math.round(rdb.getBoundingClientRect().height):0,
   selHead:(document.getElementById('rdrill')||{}).innerText||''};});
 /* CHANGED 25 December, owner ruling ("peeling back the onion layers"): a pattern reads a day, how it works, its name,
    the other side, then the bigger picture, so the inversion is page 3 below where it was 4. */
 ok(rd&&rd.paras===1&&rd.pages>=5&&[...new Set(rd.heads)].join('|')==='In your day|How it works in you|Its name|The other side|The bigger picture'&&rd.bold===0,
  'READING: one register on screen at a time, the five in his order, each under its own name and not a bold label, '+JSON.stringify(rd&&{on:rd.paras,pages:rd.pages,h:rd.heads,b:rd.bold}));
 ok(rd&&rd.marks===rd.pages&&rd.ai===rd.pages&&!rd.italic,
  'READING: every register headed by the Source AI mark, every register in the Source AI colour, none slanted, '+JSON.stringify({m:rd&&rd.marks,ai:rd&&rd.ai}));
 ok(rd&&rd.words.reduce((a,b)=>a+b,0)>=60&&rd.words.every(w=>w<=93),'READING: longer than the old one line in all, and no register past its ceiling, '+(rd&&rd.words.join(',')));
 ok(rd&&rd.name&&/^\d+%$/.test(rd.fig)&&rd.idH<=44&&!rd.kindPrinted,
  'HEADER: one line, the name and a percent, no kind printed under it, '+JSON.stringify(rd&&{n:rd.name,f:rd.fig,h:rd.idH,kd:rd.kindPrinted}));
 ok(rd&&rd.kind==='Hyper complex'&&rd.kindTip.length>20&&rd.rkW>0&&rd.kindTab==='0',
  'HEADER: the kind stands on its own line above the name (R14), its meaning on hover and focus, '+JSON.stringify(rd&&{k:rd.kind,t:rd.kindTip.slice(0,40),w:rd.rkW,tab:rd.kindTab}));
 ok(rd&&rd.hz&&rd.hz===rd.hzWant,'HEADER: the harmonic pill says what a press plays, one tone in hertz or how many tones, read off the scope it sounds (R14), '+JSON.stringify(rd&&{got:rd.hz,want:rd.hzWant}));
 /* THE DISPLAY, 30 November: a fixed screen, 600 on a 1000 tall desktop, that
    holds its height whatever it says. 4 December: it no longer scrolls inside,
    it pages sideways (brief R08). */
 const disp=await pg.evaluate(()=>{
  const d=()=>Math.round(document.getElementById('insdisp').getBoundingClientRect().height);
  const r=computeSeen(), hs=[], pts=[], two=[];
  [r.hys[0],r.cxs[0],r.sups[0],r.cxs[r.cxs.length-1]].forEach(o=>{S.pin=o; runDrill(o); render(); hs.push(d());
   const pw=document.getElementById('inspgw'); pts.push(pw?Math.round(pw.getBoundingClientRect().top):-1);
   two.push(Math.round(document.querySelector('#insight .ins-id').getBoundingClientRect().height)>50);});
  /* read before the next render: a render replaces #insrd, and a detached
     node reports no overflow and no scroll height, which is how this check
     first failed on a correct build */
  S.pin=r.hys[0]; runDrill(S.pin); render();
  const rdb=document.getElementById('insrd');
  return {hs,pts,two,ov:getComputedStyle(rdb).overflowY,inner:rdb.scrollHeight>rdb.clientHeight+1,pager:!!document.querySelector('#insight .ins-pager .ins-dot')};});
 /* 19 December, R14: the dots sit in the display under the reading, so the
    display holds one height whether the name takes one line or two, and
    the reading gives up the room a second line takes */
 ok(disp.hs.every(h=>h===disp.hs[0])&&disp.hs[0]===546&&disp.two.indexOf(true)>=0&&disp.two.indexOf(false)>=0&&disp.pts.every(t=>t===disp.pts[0])&&disp.ov==='hidden'&&!disp.inner&&disp.pager,
  'DISPLAY: a fixed screen at 1600 by 1000, the same height for four different readings with names of one line and two, nothing to scroll inside it, the dots under the reading in the same place every time (R14), '+JSON.stringify(disp));

 const nf=await nameFit(pg);
 ok(nf.n>50&&!nf.small.length&&!nf.cut.length&&!nf.three.length,
  'NAMEFIT: at 1600 every pattern name in every example profile fits the one line header, never under 14 pixels and never cut, '
  +JSON.stringify({n:nf.n,small:nf.small.slice(0,2),cut:nf.cut.slice(0,2),three:nf.three.slice(0,2),shrunk:nf.shrunk,wrapped:nf.wrapped}));
 await pg.evaluate(()=>{loadP(PERSON('Lance 15'));setTab(TAB.FIELD);const r=computeSeen();S.pin=r.hys[0];runDrill(S.pin);render();});

 /* THE SELECTION CARD HOLDS NONE OF WHAT IT BORROWED */
 const card=await pg.evaluate(()=>{
  const out={};
  const read=()=>(document.getElementById('rdrill').innerText||'').replace(/\s+/g,' ');
  const r=computeSeen();
  ['sab','cx','hy','sup'].forEach(k=>{const o=r[({sab:'sabs',cx:'cxs',hy:'hys',sup:'sups'})[k]][0]; S.pin=o; runDrill(o); out[k]=read();});
  S.pin=null; runFetterDrill(CHILD[4]); out.fet=read();
  return out;});
 const BORROWED=['The opposite','What happens','The sentence it runs','What becomes available','Next move','Runs under','Made of',
  'How it runs through you','Where it sits','Both halves','Which way it leans','What you might recognise','What it costs'];
 /* innerText applies the stylesheet's capitalize, so an eyebrow written 'Made of' reads 'Made Of'
    and a case sensitive match never saw it: found by the mutant that put Made of back */
 const dirty=[]; Object.keys(card).forEach(k=>BORROWED.forEach(b=>{if(card[k].toLowerCase().indexOf(b.toLowerCase())>=0)dirty.push(k+': '+b);}));
 ok(dirty.length===0,'CARD: the Selection card holds none of what it borrowed from Insight, '+JSON.stringify(dirty.slice(0,4)));
 ok(Object.keys(card).every(k=>/Addresses/.test(card[k])&&/\d+%|toward/.test(card[k])),
  'CARD: it keeps identity, the name, the kind, a figure and the addresses as rows, '+JSON.stringify(card.hy&&card.hy.slice(0,120)));

 /* A CHILD EMOTION: the line that used to sit in the card sits in the reading.
    Apathy's opposite is Joy since 21 November (engine/data/canon.js, the book's
    own words, 74564639). This asserted Vitality and went red on that ruling. */
 const fe=await pg.evaluate(()=>{S.pin=null;runFetterDrill(CHILD.find(c=>c.nm==='Apathy'));
  const ins=document.getElementById('insight');
  return {name:(ins.querySelector('.ins-nm')||{}).textContent||'',kind:(ins.querySelector('.ins-rk')||{getAttribute:()=>''}).getAttribute('aria-label')||'',
   text:ins.querySelector('.ins-pg[data-on]')?ins.querySelector('.ins-pg[data-on]').innerText.replace(/\s+/g,' '):'',
   card:(document.getElementById('rdrill').innerText||'').replace(/\s+/g,' ')};});
 ok(fe.name.replace(/\s+/g,' ')==='Joy \u00b7 Apathy'&&fe.kind==='Child emotion'&&/Joy and Apathy are two ends of the same feeling/.test(fe.text)&&/The record says: \u201cShoulder girdle/.test(fe.text)&&!/Where it sits|Both halves/.test(fe.card),
  'BORROWED: "child emotion Joy \u00b7 Apathy" (rule 304: positive pole first), its axis and the book\'s line are in the reading and not in the card, '+JSON.stringify({n:fe.name,k:fe.kind}));

 /* EVERY DOOR FILLS INSIGHT, and Insight never says nothing while Selection shows a card */
 const doors=await pg.evaluate(()=>{
  const out=[]; const r=computeSeen();
  const tries=[
   ['address',()=>runNodeDrill(W.slice().sort((a,b)=>b.sq-a.sq)[0])],
   ['child emotion',()=>runFetterDrill(CHILD[0])],
   ['domain',()=>runDomDrill(DOMAINS[S.doms[0]])],
   ['archetype',()=>runArchDrill(ARCH[0])],
   ['mask',()=>runMaskDrill(MASKS[0])],
   ['law',()=>runLawDrill(SI[0])],
   ['seat',()=>runSeatDrill(APC[0])],
   ['core',()=>runCoreDrill()],
   ['path',()=>runCompassDrill()],
   ['balance',()=>runBalDrill()],
   ['pole',()=>runPoleDrill('up')],
   ['saboteur',()=>{S.pin=r.sabs[0];runDrill(S.pin);}],
   ['complex',()=>{S.pin=r.cxs[0];runDrill(S.pin);}],
   ['super complex',()=>{S.pin=r.sups[0];runDrill(S.pin);}]];
  tries.forEach(([nm,fn])=>{
   S.pin=null; rdClose(); try{fn();}catch(e){out.push({nm,err:String(e.message)});return;}
   const card=document.getElementById('rdrill'), ins=document.getElementById('insight');
   const shown=card&&card.style.display!=='none'&&card.innerText.trim().length>0;
   /* CHANGED 22 December, owner ruling: two-sided Insight, positive first, on an archetype press too. An archetype whose
      paired saboteur is running draws the pair, itself open, not a paged register */
   const two=ins.querySelector('.ins2');
   if(two){const q=two.querySelector('.ins2-nm'), t=q&&q.lastChild?q.lastChild.textContent:'';
    /* 25 December: and a saboteur or an archetype on its own is the same panel with no tabs */
    out.push({nm,shown,nm2:nm==='archetype'&&t!==ARCH[0].nm?'':t,none:false,paras:two.querySelectorAll('.ins2-lead').length});return;}
   out.push({nm,shown,nm2:(ins.querySelector('.ins-nm')||{}).textContent||'',
    none:!!ins.querySelector('.ins-none'),paras:ins.querySelectorAll('.ins-pg[data-on] .ins-p').length});});
  S.pin=null; rdClose();
  return out;});
 const bad=doors.filter(d=>d.err||!d.shown||d.none||!d.nm2||d.paras!==1);
 ok(doors.length===14&&bad.length===0,'DOORS: every kind of selection is read by Insight, one register a page, while Selection shows its card, '
  +JSON.stringify(bad.slice(0,3)));

 /* THE DOTS, on a complex: a saboteur has no pages since 25 December */
 await pg.evaluate(()=>{const r=computeSeen();S.pin=r.cxs[0];runDrill(S.pin);render();});
 await pg.waitForTimeout(250);
 const dots=await pg.evaluate(()=>{
  const ds=[...document.querySelectorAll('#inspgw .ins-pager .ins-dot')];
  const h=()=>{const r=document.getElementById('insdisp').getBoundingClientRect(); return Math.round(r.height);};
  const txt=()=>((document.querySelector('#insight .ins-pg[data-on]')||{}).innerText||'').replace(/\s+/g,' ').slice(0,60);
  const o={n:ds.length,sizes:ds.map(d=>{const r=d.getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height);}),
   labels:ds.map(d=>d.getAttribute('aria-label')),tips:ds.map(d=>d.getAttribute('data-tip')),names:ds.map(d=>d.getAttribute('data-tip-k')),screens:INS_FLAT.length,
   current:ds.map(d=>d.getAttribute('aria-current')==='true'?1:0).join(''),first:txt(),h0:h(),hs:[]};
  for(let i=1;i<ds.length;i++){ds[i].click(); o.hs.push(h());}
  o.second=null;
  if(ds[1]){ds[1].click(); o.second=txt(); o.cur2=[...document.querySelectorAll('#inspgw .ins-dot')].map(d=>d.getAttribute('aria-current')==='true'?1:0).join('');}
  return o;});
 ok(dots.n>=2&&dots.n===dots.screens&&dots.sizes.every(s=>s==='44x44'),
  'PAGER: one dot a screen, each a 44 by 44 target on the comp\'s 30 pitch (R14 drew 30 by 28; QA round 3, 21 December, the tap floor wins and the drawn dot is unchanged), '+JSON.stringify({n:dots.n,screens:dots.screens,s:dots.sizes}));
 ok(dots.labels.every((l,i)=>l===('Page '+(i+1)+' of '+dots.n+', '+l.replace(/^Page \d+ of \d+, /,'')))&&dots.labels.every(l=>/^Page \d+ of \d+, \S/.test(l||''))&&dots.names.every((k,i)=>k&&dots.labels[i].endsWith(k))&&dots.tips.every(t=>/\.$/.test(t||'')&&t.length>20),
  'PAGER: each dot names what its screen holds and gives each one\'s meaning on hover, '+JSON.stringify(dots.labels));
 ok(dots.current==='1'+'0'.repeat(dots.n-1)&&dots.second&&dots.second!==dots.first&&dots.cur2==='01'+'0'.repeat(dots.n-2),
  'PAGER: the first page is current, a tap on the second lights the second register of the reading, '+JSON.stringify({a:dots.first,b:dots.second,cur:dots.current,cur2:dots.cur2}));
 ok(dots.hs.every(h=>Math.abs(h-dots.h0)<=1),'PAGER: the display never changes height as it pages, '+dots.h0+' then '+dots.hs.join(','));
 /* LEFT AND RIGHT, 30 November, his words: "instead of the arrows going up
    and down, which is odd, have it go left and right, which is the way people
    read." Back at the left, forward at the right, the rings between them on
    one line, all on one row; back says there is nothing before the first
    page, forward pages on and back pages back. Measured off the boxes, never
    off a class name. */
 /* 19 December, R14: the dots run left to right in reading order on one
    row under the reading, above the Chain, and the comp draws no arrows on
    the Field; back and forward are the arrow keys and a swipe, read below.
    A dot goes to its own screen. Measured off the boxes. */
 const lr=await pg.evaluate(async()=>{
  insPage(0); await new Promise(z=>setTimeout(z,50));
  const ds=()=>[...document.querySelectorAll('#inspgw .ins-pager .ins-dot')];
  const box=e=>e.getBoundingClientRect(), mid=e=>Math.round(box(e).top+box(e).height/2);
  const d0=ds(), o={n:d0.length,row:new Set(d0.map(mid)).size===1,rightward:d0.every((d,i)=>i===0||box(d).left>box(d0[i-1]).left),
   arrows:[...document.querySelectorAll('#inspgw .ins-pb')].filter(b=>box(b).width>0).length};
  const f=k=>INS_FLAT[Math.min(k,INS_FLAT.length-1)];
  o.want=[f(1).reg,f(2).reg,f(1).reg]; o.screens=INS_FLAT.length;
  const pb=[...document.querySelectorAll('#inspgw .ins-pb')];
  o.firstBack=!!pb[0]&&pb[0].getAttribute('aria-disabled')==='true'; o.fwdName=pb[1]&&pb[1].getAttribute('aria-label'); o.fwdGo=pb[1]&&pb[1].getAttribute('data-go');
  o.wantName='Forward, '+insRegName(INS_OUT.pages[f(1).reg])+(insPartWord(f(1).reg,f(1).sub)?', '+insPartWord(f(1).reg,f(1).sub):'');
  ds()[1].click(); o.a=INS_PAGE; o.slid=insFlatAt(INS_PAGE,INS_SUB); ds()[2].click(); o.b=INS_PAGE; ds()[1].click(); o.c=INS_PAGE;
  const p=box(document.getElementById('inspgw')), rd=box(document.getElementById('insrd')), ch=box(document.getElementById('inspath'));
  o.under=p.top>=rd.bottom-1&&ch.top>=p.bottom-1;
  return o;});
 ok(lr.n>=3&&lr.row&&lr.rightward&&lr.arrows===0,
  'PAGER: left and right, the dots in reading order on one row, no arrows on the Field (R14), '+JSON.stringify(lr));
 ok(lr.screens>=3&&lr.slid===1&&[lr.a,lr.b,lr.c].join()===lr.want.join()&&lr.under,
  'PAGER: a dot goes to its own screen, and the dots sit under the reading and above the Chain (R14), '+JSON.stringify(lr));
 ok(lr.firstBack&&lr.fwdName===lr.wantName&&lr.fwdGo==='1',
  'PAGER: on the first screen back is off and forward names what the next screen opens on, for the screens that draw the arrows, '+JSON.stringify({b:lr.firstBack,f:lr.fwdName,w:lr.wantName,g:lr.fwdGo}));
 const keys=await pg.evaluate(()=>{
  const rdb=document.getElementById('insrd'); rdb.focus();
  const cur=()=>{const i=[...document.querySelectorAll('#inspgw .ins-dot')].findIndex(d=>d.getAttribute('aria-current')==='true'); return i<0?-1:INS_FLAT[i].reg;};
  const k=(key)=>rdb.dispatchEvent(new KeyboardEvent('keydown',{key:key,bubbles:true}));
  insPage(0); const f=j=>INS_FLAT[Math.min(j,INS_FLAT.length-1)].reg, want=[0,f(1),f(2),f(1)].join();
  const a=cur(); k('ArrowRight'); const b=cur(); k('ArrowRight'); const c=cur(); k('ArrowLeft'); const d=cur();
  return {got:[a,b,c,d].join(),want};});
 ok(keys.got===keys.want,'PAGER: the arrow keys page it a screen at a time, right and left, from the reading, '+JSON.stringify(keys));
 const swipe=await pg.evaluate(()=>{
  const rdb=document.getElementById('insrd'); insPage(0);
  const cur=()=>{const i=[...document.querySelectorAll('#inspgw .ins-dot')].findIndex(d=>d.getAttribute('aria-current')==='true'); return i<0?-1:INS_FLAT[i].reg;};
  const ev=(t,x,y)=>rdb.dispatchEvent(new PointerEvent(t,{clientX:x,clientY:y,bubbles:true,pointerId:1}));
  ev('pointerdown',300,200); ev('pointerup',200,205); const a=cur();
  ev('pointerdown',200,200); ev('pointerup',300,205); const b=cur();
  ev('pointerdown',200,200); ev('pointerup',205,380); const c=cur();
  return {got:[a,b,c].join(),want:[INS_FLAT[1].reg,0,0].join()};});
 ok(swipe.got===swipe.want,'PAGER: a swipe left pages forward a screen, a swipe right pages back, a scroll does neither, '+JSON.stringify(swipe));
 const reset=await pg.evaluate(()=>{
  const r=computeSeen(); insPage(2);
  /* CHANGED 22 December, owner ruling: two-sided Insight, positive first. A paired saboteur has no paged reading, so
     the second selection is one that still pages: another complex, or a hyper complex */
  const before=insSelNow().nm;
  S.pin=r.cxs.filter(s=>s.nm!==before)[0]||r.hys[0];runDrill(S.pin);render();
  return [...document.querySelectorAll('#inspgw .ins-dot')].findIndex(d=>d.getAttribute('aria-current')==='true');});
 ok(reset===0,'PAGER: a new selection starts at the first page, '+reset);

 /* SLICE A, 4 December, THE OWNER'S BRIEF (docs/briefs/insight-panel-v2-2026-12-04.md).
    R07 and R08: five registers, paged laterally, no vertical scroll anywhere
    in the reading, and a register that does not fit continues on the next
    screen as the SAME register, reached by the same control. "One register a
    screen" is OVERRIDDEN, 13 December, by his words on the Imprints page:
    "The insight panel should be showing a cascade of insightful information
    from the top of the selection down to the bottom." A screen now holds as
    many registers as fit, one under another (CASCADE, below). R26: the fifth register, the inversion. R13 and R31: the wave.
    The hook for the sound builder. */
 const lat=await pg.evaluate(async()=>{
  const r=computeSeen(); S.pin=r.hys[0]; runDrill(S.pin); render(); insPage(0); await new Promise(z=>setTimeout(z,300));
  const rdb=document.getElementById('insrd'), b=e=>e.getBoundingClientRect(), rb=b(rdb);
  const secs=[...rdb.querySelectorAll('.ins-pg')], on=secs.filter(x=>x.hasAttribute('data-on'));
  /* THE CASCADE, 13 December: the screen, .ins-scr, is what lies on the row
     and slides; the registers stand one under another inside it, the one
     being read lit. Off the current screen, off to the side and hidden. */
  const scrs=[...rdb.querySelectorAll('.ins-scr')], sOn=scrs.filter(x=>x.hasAttribute('data-on')), away=scrs.filter(x=>!x.hasAttribute('data-on'));
  const o={n:secs.length,on:on.length,onIn:on[0]&&Math.abs(b(on[0]).left-rb.left)<=14&&Math.abs(b(on[0]).width-rb.width)<=14,
   scr:scrs.length,scrOn:sOn.length,lit:sOn[0]?[...sOn[0].querySelectorAll('.ins-pg')].filter(x=>x.hasAttribute('data-on')).length:0,
   first:scrs[0]?scrs[0].querySelectorAll('.ins-pg').length:0,
   seen:sOn[0]?getComputedStyle(sOn[0]).visibility==='visible':false,
   rest:away.every(x=>b(x).left>=rb.right-1||b(x).right<=rb.left+1),
   hidden:away.every(x=>getComputedStyle(x).visibility==='hidden'),
   ov:getComputedStyle(rdb).overflowY, ovx:getComputedStyle(rdb).overflowX, scrollY:rdb.scrollHeight>rdb.clientHeight+1,
   secOver:scrs.filter(x=>x.scrollHeight>x.clientHeight+1).length, track:getComputedStyle(rdb.querySelector('.ins-pgs')).transitionDuration,
   fs:Math.min.apply(null,[...rdb.querySelectorAll('.ins-p')].map(p=>parseFloat(getComputedStyle(p).fontSize)))};
  /* every register in turn, each on its own screen, at its own place on the row */
  o.walk=[]; for(let i=0;i<5;i++){insPage(i); await new Promise(z=>setTimeout(z,500));
   const cur=[...rdb.querySelectorAll('.ins-pg[data-on]')]; o.walk.push([INS_PAGE,cur.length,cur[0]&&cur[0].dataset.reg,Math.round(Math.abs(b(cur[0]).left-rb.left))]);}
  insPage(0); return o;});
 ok(lat.n>=5&&lat.on===1&&lat.onIn&&lat.scrOn===1&&lat.lit===1&&lat.seen&&lat.rest&&lat.hidden,'LATERAL: the screens lie on one row, one screen wide each, one on screen with the register being read lit, and the rest off to the side and hidden from the eye and the tab key, '+JSON.stringify(lat));
 ok(lat.first>=2&&lat.scr<lat.n,'CASCADE: the first screen pours on past What it is, registers one under another, so a short register never stands alone over empty glass, '+JSON.stringify({first:lat.first,screens:lat.scr,parts:lat.n}));
 ok(lat.ov==='hidden'&&lat.ovx==='hidden'&&!lat.scrollY&&lat.secOver===0,'LATERAL: nothing in the reading can scroll, vertical or sideways, and no screen holds words past its own edge, '+JSON.stringify({ov:lat.ov,ovx:lat.ovx,scrollY:lat.scrollY,over:lat.secOver}));
 ok(lat.fs>=14&&lat.walk.map(w=>w[2]).join()==='behaviour,how,what,inversion,mechanic'&&lat.walk.every(w=>w[0]===lat.walk.indexOf(w)&&w[1]===1&&w[3]<=14),
  'LATERAL: the five in his order, each brought to the front in turn, none under the 14 pixel floor, '+JSON.stringify({walk:lat.walk,fs:lat.fs}));

 /* NO SCROLL ANYWHERE: every pattern of every example profile, every screen */
 const noscroll=await pg.evaluate(async()=>{
  const out={n:0,bad:[],cont:0,max:0}; const cur=CURP;
  for(let pi=0;pi<PEOPLE.length;pi++){
   loadP(pi); setTab(TAB.FIELD); const r=computeSeen(); if(r.unread)continue;
   for(const k of ['sups','hys','cxs','sabs'])for(const o of (r[k]||[])){
    S.pin=o; railInsight(r); const rdb=document.getElementById('insrd'); if(!rdb)continue; out.n++;
    const secs=[...rdb.querySelectorAll('.ins-pg')], scrs=[...rdb.querySelectorAll('.ins-scr')];
    if(scrs.some(x=>x.scrollHeight>x.clientHeight+1)||rdb.scrollHeight>rdb.clientHeight+1)out.bad.push(PEOPLE[pi].nm+' '+o.nm);
    if(INS_SUBS.some(n=>n>1))out.cont++; out.max=Math.max(out.max,INS_FLAT.length);
    if(secs.length!==INS_SUBS.reduce((a,b)=>a+b,0)||scrs.length!==INS_FLAT.length)out.bad.push('flat '+o.nm);}}
  loadP(PERSON('Lance 15')); setTab(TAB.FIELD); S.pin=null; render(); return out;});
 ok(noscroll.n>50&&noscroll.bad.length===0,'NOSCROLL: at 1600 every pattern in every example profile, '+noscroll.n+' readings, fits its screens with nothing to scroll, '+JSON.stringify(noscroll.bad.slice(0,3))+', most screens '+noscroll.max+', continued '+noscroll.cont);

 /* A REGISTER THAT DOES NOT FIT CONTINUES, same register, same control, nothing cut */
 const cont=await pg.evaluate(async()=>{
  const r=computeSeen(); S.pin=r.hys[0]; runDrill(S.pin); render(); await new Promise(z=>setTimeout(z,200));
  const long=[]; for(let i=0;i<14;i++)long.push({t:'text',text:'Continuation clause number '+i+' keeps going with enough plain words to take a line or three of the screen at this width.',src:['model:test'],kind:'model',speak:true});
  const before=INS_OUT.pages[3].paras[0].segs.length, want=INS_OUT.pages[3].paras[0].segs.concat(long).map(x=>x.text).join(' ').replace(/\s+/g,' ');
  INS_OUT.pages[3].paras[0].segs=INS_OUT.pages[3].paras[0].segs.concat(long);
  insRefit(); await new Promise(z=>setTimeout(z,300));
  const rdb=document.getElementById('insrd'), secs=[...rdb.querySelectorAll('.ins-pg[data-reg="inversion"]')];
  const got=secs.map(x=>x.querySelector('.ins-p').textContent.trim()).join(' ').replace(/\s+/g,' ');
  const o={subs:INS_SUBS.slice(),flat:INS_FLAT.length,secs:secs.length,fits:secs.every(x=>x.scrollHeight<=x.clientHeight+1),
   whole:got===want,heads:secs.map(x=>x.querySelector('.ins-rn').textContent).join('|'),
   labels:secs.map(x=>x.getAttribute('aria-label')),fs:Math.min.apply(null,secs.map(x=>parseFloat(getComputedStyle(x.querySelector('.ins-p')).fontSize))),
   scroll:rdb.scrollHeight>rdb.clientHeight+1};
  const dots=[...document.querySelectorAll('#inspgw .ins-dot')];
  insPage(3); o.dots=dots.length; const k4=insFlatAt(3,1); o.lit=dots.map(d=>d.getAttribute('aria-current')==='true'?1:0).join(''); o.litWant=dots.map((d,i)=>i===insFlatAt(3,0)?1:0).join('');
  o.tip=dots[k4]?dots[k4].getAttribute('data-tip'):''; o.lab=dots[k4]?dots[k4].getAttribute('aria-label'):'';
  /* forward from the first register walks every screen, the continuation included, by the same control */
  insPage(0); const seq=[]; rdb.focus(); const fw=()=>rdb.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));
  for(let i=0;i<20&&insFlatAt(INS_PAGE,INS_SUB)<INS_FLAT.length-1;i++){fw(); await new Promise(z=>setTimeout(z,40)); seq.push(INS_PAGE+'.'+INS_SUB);}
  o.seq=seq.join(' '); o.fwdLabel=null; o.seqWant=INS_FLAT.slice(1).map(f=>f.reg+'.'+f.sub).join(' ');
  /* every part in reading order across the screens: a continuation always after its own register */
  o.order=[].concat(...INS_SCRS).map(x=>x.reg+'.'+x.sub).join(' ');
  const keys=[]; rdb.focus(); const k=key=>rdb.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true}));
  insPage(3); const back4=INS_FLAT[insFlatAt(3,0)]; o.keysWant='3.1 '+back4.reg+'.'+back4.sub;
  k('ArrowRight'); keys.push(INS_PAGE+'.'+INS_SUB); k('ArrowLeft'); keys.push(INS_PAGE+'.'+INS_SUB);
  o.keys=keys.join(' ');
  insPage(0); return o;});
 ok(cont.secs>=2&&cont.subs[3]===cont.secs&&cont.fits&&cont.whole&&!cont.scroll&&cont.fs>=14,
  'CONT: a register whose words run past the screen continues on the next screen of the SAME register, whole, nothing cut, nothing shrunk, nothing scrolling, '+JSON.stringify({subs:cont.subs,secs:cont.secs,fits:cont.fits,whole:cont.whole,fs:cont.fs}));
 ok(new Set(cont.heads.split('|')).size===1&&cont.labels[0]&&/part 1 of \d/.test(cont.labels[0])&&/part \d of \d/.test(cont.labels[cont.labels.length-1]),'CONT: each continuation carries its own register\'s heading and says its part to a screen reader, '+JSON.stringify(cont.labels));
 /* 6 December, R03: the mechanic lists every part and path and its figure
    line, so on a hyper complex it can run to a second screen of its own at
    1600 as well. The rule held is unchanged: a register that continues
    carries a pip a screen and one that fits carries none, read off the
    screens the rail measured (cont.subs) rather than assuming which one
    continues. */
 /* 19 December, R14: a dot a screen, so a continuation has its own dot, which
    says its part on hover and to a screen reader */
 ok(cont.dots===cont.flat&&cont.lit===cont.litWant&&/Part 2 of \d+\./.test(cont.tip)&&/The other side, part 2 of \d+/.test(cont.lab),
  'CONT: the pager shows the position honestly, a dot a screen, the one on screen lit, a continuation\'s dot saying its part on hover, '+JSON.stringify({dots:cont.dots,flat:cont.flat,lit:cont.lit,want:cont.litWant,tip:cont.tip.slice(-40),lab:cont.lab}));
 const orderWant=[].concat(...cont.subs.map((n,i)=>Array.from({length:n},(_,j)=>i+'.'+j))).join(' ');
 ok(cont.seq===cont.seqWant&&cont.order===orderWant,'CONT: forward walks every screen in order, by the arrow key, and the parts stand in reading order across them, each continuation after its own register, '+JSON.stringify({seq:cont.seq,want:cont.seqWant,order:cont.order}));
 ok(cont.keys===cont.keysWant,'CONT: the arrow keys step into a continuation and back to the screen it continued from, '+cont.keys+' against '+cont.keysWant);
 await pg.evaluate(()=>{const r=computeSeen();S.pin=r.hys[0];runDrill(S.pin);render();});

 /* THE INVERSION on screen: the opposite named, as potential */
 const invp=await pg.evaluate(async()=>{
  const r=computeSeen(); S.pin=r.hys[0]; runDrill(S.pin); render(); insPage(3); await new Promise(z=>setTimeout(z,300));
  const on=document.querySelector('#insight .ins-pg[data-on]'), dot=document.querySelectorAll('#inspgw .ins-dot')[insFlatAt(3,0)];
  return {reg:on&&on.dataset.reg,name:on&&on.querySelector('.ins-rn').textContent,text:on?on.querySelector('.ins-p').textContent:'',
   dotLabel:dot&&dot.getAttribute('aria-label'),dotTip:dot&&dot.getAttribute('data-tip'),gloss:unpackOf('the inversion'),
   ban:INS_INV_BAN.test(on?on.textContent:'')};});
 ok(invp.reg==='inversion'&&invp.name==='The other side'&&/opposite/i.test(invp.text)&&!invp.ban&&/^Page \d+ of \d+, (.+, )?The other side/.test(invp.dotLabel)&&invp.gloss&&invp.dotTip.indexOf(invp.gloss)>=0,
  'INVERSION: the inversion\'s dot names The other side and carries the glossary\'s meaning on hover, and the screen names an opposite without a promise, '+JSON.stringify(invp).slice(0,300));
 await pg.evaluate(()=>{const r=computeSeen();S.pin=r.hys[0];runDrill(S.pin);render();insPage(0);});

 /* THE HOOK THE SOUND BUILDER READS, 4 December: told when the focus changes or
    clears, and at no other time */
 const hook=await pg.evaluate(async()=>{
  /* on the Compass, where a cleared pick falls back to its station */
  setTab(TAB.COMPASS); render();
  const calls=[]; window.insHarmFollow=function(sel,r){calls.push(sel?(sel.kind+':'+(sel.nm||sel.i)):'idle'+(r?'':'!'));};
  const r=computeSeen(), A=r.hys[0], B=r.sabs[0], w=ms=>new Promise(z=>setTimeout(z,ms));
  S.pin=null; rdClose(); render(); await w(80); const idle=calls.length; calls.length=0;
  S.pin=A; runDrill(A); render(); await w(80); const sel=calls.slice(); calls.length=0;
  render(); render(); await w(60); const again=calls.length;
  insPage(2); insPage(4); insLat(-1); document.querySelectorAll('#inspgw .ins-dot')[1].click(); await w(80); const paged=calls.length;
  document.getElementById('insrd').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true})); await w(60); const fwd=calls.length;
  S.pin=B; runDrill(B); render(); await w(80); const swap=calls.slice(); calls.length=0;
  S.pin=null; rdClose(); render(); await w(80); const clear=calls.slice(); calls.length=0;
  S.pin=null; render(); await w(60); const still=calls.length;
  delete window.insHarmFollow; setTab(TAB.FIELD); render(); return {idle,sel,again,paged,fwd,swap,clear,still};});
 ok(hook.sel.join()==='hy:'+hook.sel[0].split(':')[1]&&hook.sel.length===1&&hook.again===0&&hook.paged===0&&hook.fwd===0&&hook.swap.length===1&&/^sab:/.test(hook.swap[0])&&hook.clear.join()==='seat:Root'&&hook.still===0,
  'HOOK: insHarmFollow(sel,r) is told once when the focus changes and once, with null, when it clears, and never for a render that leaves it, a page, a screen or an arrow, '+JSON.stringify(hook));

 /* SLICE B, 4 December, THE OWNER'S BRIEF (docs/briefs/insight-panel-v2-2026-12-04.md).
    R17 and R18: explore a part by refocusing the reading on it, and a visible
    way back that restores the subject and its screen. R19 and R20: mark any
    row for release, independent of focus, without moving the reading, the
    page, the voice or the sound, and Release hands Imprints ONLY the marked
    set, each address once. */
 const PARTS=await pg.evaluate(async()=>{
  const w=ms=>new Promise(z=>setTimeout(z,ms));
  loadP(PERSON('Lance 15')); setTab(TAB.FIELD); INS_MARK={}; INS_HIST=[];
  const r=computeSeen(), o=r.hys[0]; S.pin=o; runDrill(o); render(); await w(150);
  const kids=insKids({kind:o.kind,nm:o.nm},r);
  const rows=[...document.querySelectorAll('#inspath .ich-parts .ich-r')];
  const hd=document.querySelector('#inspath .ich-ph'), ch=document.querySelector('#inspath .ich-h:not(.ich-ph)');
  const g=insGraph(), gk=traceNeighbors(g,traceKey('hyper_complex',o.nm),'supports').filter(e=>e.dir==='in').map(e=>traceSplit(e.key)).filter(s=>s.type==='complex').map(s=>'cx:'+s.id).sort();
  return {n:kids.length,rows:rows.length,names:rows.map(x=>x.querySelector('.ich-nm').textContent),want:kids.slice(0,5).map(k=>k.label),
   head:hd&&hd.textContent.trim(),tip:hd&&hd.getAttribute('data-tip'),gloss:unpackOf('parts'),
   mk:rows.map(x=>{const b=x.querySelector('.ich-mk'); if(!b)return 'none'; const q=b.getBoundingClientRect(); return b.tagName+':'+Math.round(q.width)+'x'+Math.round(q.height);}),
   graph:gk.join('|'), kids:kids.map(k=>k.key).sort().join('|'), above:!!hd&&!!ch&&hd.getBoundingClientRect().top<ch.getBoundingClientRect().top,
   /* CHANGED 21 December, owner report: Insight chain and liquid dots. The domain, archetype and mask are rows now and hold nothing to release, so they carry no mark, as the chips before them carried none. */
   chainMk:[...document.querySelectorAll('#inspath .ich:not(.ich-parts) .ich-r')].filter(x=>!/^(domain|archetype|mask)$/.test((x.querySelector('.ich-k')||{}).textContent)).map(x=>!!x.querySelector('.ich-mk')).join()};});
 ok(PARTS.n>=2&&PARTS.rows===Math.min(5,PARTS.n)&&PARTS.names.join('|')===PARTS.want.join('|')&&PARTS.head==='Parts'&&PARTS.tip===PARTS.gloss&&PARTS.above,
  'PARTS: the registered parts of the selection stand above the Chain under their own heading, heaviest first, its meaning on hover, '+JSON.stringify({n:PARTS.n,rows:PARTS.rows,names:PARTS.names,head:PARTS.head,above:PARTS.above}));
 ok(PARTS.graph===PARTS.kids&&PARTS.kids.length>0,'PARTS: they are the graph\'s own children of the selection, never inferred, '+JSON.stringify({graph:PARTS.graph,kids:PARTS.kids}));
 ok(PARTS.mk.every(m=>/^(BUTTON|SPAN):44x44$/.test(m))&&!/false/.test(PARTS.chainMk),'MARK: every row, parts and Chain, carries a 44 pixel mark for release, '+JSON.stringify({mk:PARTS.mk,chain:PARTS.chainMk}));

 /* CHAIN KEEPS THE HEAVIEST SABOTEUR ON THE LINE, NOT THE FIRST BY NAME, 13
    December. irPick returned the first parent on the lineage and the graph
    lists parents by name, so the Chain climbed the alphabetically-first
    saboteur even when a heavier one ran: on Lance 15 with Addiction it climbed
    Enabler, the lightest of five, while the reading above named Hyper-Achiever,
    so the two halves of the panel named different patterns for one press. This
    holds irPick to the weight directly, with no gate before it: given the
    saboteurs in name order, the order the graph presents them, it must return
    the heaviest (a tie going to the one the reading lists first), never the
    first by name when a heavier one exists. It picks a real record where the
    two disagree so it fails by name on the pre-fix build. */
 const HEAVY=await pg.evaluate(()=>{
  var found=null, scanned=0, withTwo=0;
  for(var pi=0;pi<PEOPLE.length&&!found;pi++){
   loadP(pi); var r=computeSeen(); if(r.unread)continue; scanned++;
   var sabs=(r.sabs||[]).slice(); if(sabs.length<2)continue; withTwo++;
   var byW=sabs.slice().sort(function(a,b){return (b.w||0)-(a.w||0)||r.sabs.indexOf(a)-r.sabs.indexOf(b);});
   var heaviest=byW[0];
   var byName=sabs.map(function(s){return s.nm;}).sort();
   if(heaviest.nm===byName[0])continue; /* need a record where weight and name order disagree */
   var ps=byName.map(function(nm){return {type:'saboteur',id:nm};}); /* graph lists parents by name */
   var L={}; sabs.forEach(function(s){L['sab:'+s.nm]=true;});
   var pick=irPick(r,L,insGraph())(ps);
   found={person:pi,pick:pick&&pick.id,heaviest:heaviest.nm,nameFirst:byName[0],heaviestW:heaviest.w,count:sabs.length};
  }
  return {found:found,scanned:scanned,withTwo:withTwo};});
 ok(HEAVY.found&&HEAVY.found.pick===HEAVY.found.heaviest&&HEAVY.found.pick!==HEAVY.found.nameFirst,
  'CHAIN: irPick keeps the heaviest saboteur on the line, not the first by name, '+JSON.stringify(HEAVY));

 /* the list pages when there are more than five, and paging it moves nothing else */
 const PP=await pg.evaluate(async()=>{
  const w=ms=>new Promise(z=>setTimeout(z,ms)), calls=[]; window.insHarmFollow=sel=>calls.push(sel?sel.kind:'idle');
  let hit=null;
  for(let pi=0;pi<PEOPLE.length&&!hit;pi++){loadP(pi);setTab(TAB.FIELD);const r=computeSeen();if(r.unread)continue;
   for(const k of ['sabs','cxs','hys','sups'])for(const o of (r[k]||[])){if(insKids({kind:o.kind,nm:o.nm},r).length>5){hit={pi,o};break;}if(hit)break;}}
  if(!hit){delete window.insHarmFollow; return null;}
  loadP(hit.pi); setTab(TAB.FIELD); INS_MARK={}; const r=computeSeen(); S.pin=r.sabs.concat(r.cxs,r.hys,r.sups).find(o=>o.nm===hit.o.nm&&o.kind===hit.o.kind); runDrill(S.pin); render(); await w(150);
  insPage(2); calls.length=0;
  const kids=insKids({kind:S.pin.kind,nm:S.pin.nm},r), rdb=document.querySelector('#insight .ins2,#insrd'), keyBefore=INS_KEY, pageBefore=INS_PAGE;
  const names=()=>[...document.querySelectorAll('#inspath .ich-parts .ich-b')].map(x=>x.textContent.trim());
  const ppn=()=>{const e=document.querySelector('#inspath .ich-ppn'); return e&&e.textContent.trim();};
  const dis=()=>[...document.querySelectorAll('#inspath .ich-ppb')].map(b=>b.getAttribute('aria-disabled')==='true'?1:0).join('');
  const o={total:kids.length,first:names(),ppn:ppn(),dis:dis(),tip:(document.querySelector('#inspath .ich-ppn')||{getAttribute:()=>''}).getAttribute('data-tip'),
   sizes:[...document.querySelectorAll('#inspath .ich-ppb')].map(b=>Math.round(b.getBoundingClientRect().width)+'x'+Math.round(b.getBoundingClientRect().height))};
  document.querySelectorAll('#inspath .ich-ppb')[1].click(); await w(80);
  o.second=names(); o.ppn2=ppn(); o.dis2=dis();
  o.moved={key:INS_KEY!==keyBefore,page:INS_PAGE!==pageBefore,reading:!rdb||document.querySelector('#insight .ins2,#insrd')!==rdb||!document.contains(rdb),calls:calls.length};
  o.want2=kids.slice(5,10).map(k=>k.label);
  delete window.insHarmFollow; return o;});
 ok(PP&&PP.total>5&&PP.first.length===5&&/^1 of \d+$/.test(PP.ppn)&&PP.dis==='10'&&PP.sizes.every(z=>z==='44x44')&&/^Parts 1 to 5 of \d+\.$/.test(PP.tip),
  'PARTS: more than five stand five a screen with their place and the total, back off on the first, 44 pixel arrows, '+JSON.stringify(PP));
 ok(PP&&PP.second.join('|')===PP.want2.join('|')&&/^2 of \d+$/.test(PP.ppn2)&&PP.moved.key===false&&PP.moved.page===false&&PP.moved.reading===false&&PP.moved.calls===0,
  'PARTS: the arrow steps the list and moves nothing else, not the focus, the page, the reading or the hook, '+JSON.stringify({s:PP&&PP.second,w:PP&&PP.want2,m:PP&&PP.moved}));

 /* EXPLORE AND BACK */
 const EXP=await pg.evaluate(async()=>{
  const w=ms=>new Promise(z=>setTimeout(z,ms)), calls=[]; window.insHarmFollow=sel=>calls.push(sel?sel.kind+':'+(sel.nm||sel.i):'idle');
  loadP(PERSON('Lance 15')); setTab(TAB.FIELD); INS_MARK={}; INS_HIST=[];
  const r=computeSeen(), hy=r.hys[0]; S.pin=hy; runDrill(hy); render(); await w(150); calls.length=0;
  const o={start:INS_KEY,startBack:!!document.querySelector('#insight .ins-bk')};
  insPage(2);
  const kid=document.querySelector('#inspath .ich-parts .ich-b'); const kidName=kid.textContent.trim(); kid.click(); await w(200);
  o.kid=kidName; o.a={key:INS_KEY,name:(document.querySelector('#insight .ins-nm')||{}).textContent,pg:INS_PAGE,hist:INS_HIST.length,
   back:!!document.querySelector('#insight .ins-bk'),backName:(document.querySelector('#insight .ins-bkn')||{}).textContent,calls:calls.slice(),
   backH:Math.round((document.querySelector('#insight .ins-bk')||{getBoundingClientRect:()=>({height:0})}).getBoundingClientRect().height),
   pin:S.pin&&S.pin.nm};
  calls.length=0;
  insPage(3); const pbWant=(INS_FLAT[insFlatAt(3,0)-1]||{reg:-1}).reg; document.getElementById('insrd').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true})); await w(60);
  o.pagerBack={hist:INS_HIST.length,key:INS_KEY,pg:INS_PAGE,want:pbWant,calls:calls.length};
  insPage(3);
  const k2=document.querySelector('#inspath .ich-parts .ich-b'); o.kid2=k2.textContent.trim(); k2.click(); await w(200);
  o.depth={hist:INS_HIST.length,key:INS_KEY}; calls.length=0;
  {const bk=document.querySelector('#insight .ins-bk'); if(bk)bk.click();} await w(200);
  o.b1={key:INS_KEY,pg:INS_PAGE,hist:INS_HIST.length,calls:calls.slice(),name:(document.querySelector('#insight .ins-bkn')||{}).textContent};
  calls.length=0; {const bk=document.querySelector('#insight .ins-bk'); if(bk)bk.click();} await w(200);
  o.b2={key:INS_KEY,pg:INS_PAGE,hist:INS_HIST.length,back:!!document.querySelector('#insight .ins-bk'),calls:calls.slice()};
  /* a subject chosen any other way starts a new trail, and clearing ends it */
  document.querySelector('#inspath .ich-parts .ich-b').click(); await w(150); o.pre=INS_HIST.length;
  const r2=computeSeen(); S.pin=r2.sabs[0]; runDrill(S.pin); render(); await w(120); o.other={hist:INS_HIST.length,back:!!document.querySelector('#insight .ins-bk')};
  document.querySelector('#inspath .ich-parts .ich-b'); const kk=document.querySelector('#inspath .ich-parts .ich-b'); if(kk){kk.click(); await w(150);} o.pre2=INS_HIST.length;
  S.pin=null; rdClose(); render(); await w(120); o.cleared={hist:INS_HIST.length,back:!!document.querySelector('#insight .ins-bk')};
  /* a rung of the Chain explores the same way, parent as well as child */
  S.pin=hy; runDrill(hy); render(); await w(150); INS_HIST=[]; calls.length=0;
  const up=[...document.querySelectorAll('#inspath .ich:not(.ich-parts) .ich-r:not(.sel) button.ich-b')][0];
  o.rung={had:!!up}; if(up){up.click(); await w(200); o.rung.hist=INS_HIST.length; o.rung.calls=calls.length; o.rung.key=INS_KEY;}
  delete window.insHarmFollow; return o;});
 ok(EXP.start&&!EXP.startBack&&EXP.a.key!==EXP.start&&EXP.a.name===EXP.kid&&EXP.a.pg===0&&EXP.a.hist===1&&EXP.a.back&&EXP.a.calls.length===1&&EXP.a.backH>=44,
  'EXPLORE: a press on a part refocuses the reading on it, on its first page, a visible Back appears, and the focus hook is told once, '+JSON.stringify(EXP.a));
 ok(EXP.a.backName&&EXP.a.backName.length>2&&EXP.pagerBack.hist===1&&EXP.pagerBack.key===EXP.a.key&&EXP.pagerBack.want>=0&&EXP.pagerBack.pg===EXP.pagerBack.want&&EXP.pagerBack.calls===0,
  'BACK: the pager\'s back steps a screen and Back steps a subject, two controls, and the first leaves the trail and the focus alone, '+JSON.stringify(EXP.pagerBack));
 ok(EXP.depth.hist===2&&EXP.b1.hist===1&&EXP.b1.pg===3&&EXP.b1.key===EXP.a.key&&EXP.b1.calls.length===1&&EXP.b1.calls[0]===EXP.b1.key.replace(/^(\w+):/,'$1:')&&EXP.b2.hist===0&&!EXP.b2.back&&EXP.b2.key===EXP.start&&EXP.b2.pg===2&&EXP.b2.calls.length===1,
  'BACK: back through two levels returns each subject on the screen it was left on, one hook call a step, and the control goes when the trail is empty, '+JSON.stringify({d:EXP.depth,b1:EXP.b1,b2:EXP.b2}));
 ok(EXP.pre===1&&EXP.other.hist===0&&!EXP.other.back&&EXP.pre2===1&&EXP.cleared.hist===0&&!EXP.cleared.back,
  'BACK: a subject chosen any other way starts a new trail and clearing the focus ends it, '+JSON.stringify({pre:EXP.pre,other:EXP.other,cleared:EXP.cleared}));
 ok(EXP.rung.had&&EXP.rung.hist===1&&EXP.rung.calls===1,'EXPLORE: a rung of the Chain explores the same way, one step on the trail and one hook call, '+JSON.stringify(EXP.rung));

 /* MARK FOR RELEASE */
 const MK=await pg.evaluate(async()=>{
  const w=ms=>new Promise(z=>setTimeout(z,ms)), calls=[]; window.insHarmFollow=sel=>calls.push(sel?sel.kind:'idle');
  loadP(PERSON('Lance 15')); setTab(TAB.FIELD); INS_MARK={}; INS_HIST=[];
  const r=computeSeen(), hy=r.hys[0]; S.pin=hy; runDrill(hy); render(); await w(150);
  insPage(2); calls.length=0;
  const rdb=document.getElementById('insrd'), pgEl=rdb.querySelector('.ins-pg[data-on]'), before={key:INS_KEY,pg:INS_PAGE,sub:INS_SUB,fk:INS_FKEY,text:document.getElementById('insight').innerHTML};
  const kids=insKids({kind:hy.kind,nm:hy.nm},r), kid=kids.find(k=>insightRelease({kind:k.kind,nm:k.nm},r,insCtx()).ok);
  const t1=document.querySelector('.ich-parts .ich-mk[data-mk="'+kid.key+'"]'); t1.click(); await w(80);
  const t1b=document.querySelector('.ich-mk[data-mk="'+kid.key+'"]');
  const o={key:kid.key,pressed:t1b.getAttribute('aria-pressed'),tick:t1b.querySelectorAll('path').length,label:t1b.getAttribute('aria-label'),focus:document.activeElement===t1b,
   same:{key:INS_KEY===before.key,pg:INS_PAGE===before.pg&&INS_SUB===before.sub,fk:INS_FKEY===before.fk,reading:document.getElementById('insrd')===rdb&&pgEl.isConnected&&document.getElementById('insight').innerHTML===before.text,hist:INS_HIST.length===0},
   calls:calls.length,marks:Object.keys(INS_MARK)};
  /* one more, on the Chain's own rung for the selection: a parent and its part together */
  const rung=document.querySelector('#inspath .ich:not(.ich-parts) .ich-r.sel .ich-mk'); o.rungMk=!!rung&&rung.tagName==='BUTTON';
  if(rung){rung.click(); await w(80);}
  const b=document.getElementById('bRel'); o.rel={drawn:!!b,label:b&&b.getAttribute('aria-label'),n:b&&(b.querySelector('.ir-n')||{}).textContent,clr:!!document.querySelector('.ir-clr')};
  o.calls2=calls.length; o.marks2=Object.keys(INS_MARK).length;
  /* Release hands over only the marked set, each address once */
  const want=insightReleaseSet(insMarkedSels(computeSeen()),computeSeen(),insCtx()), whole=insightCanRelease({kind:hy.kind,nm:hy.nm},computeSeen()).ids;
  IMP_PICK={}; const was=RUN.open; if(b)b.click(); await w(150);
  const got=Object.keys(IMP_PICK).filter(k=>IMP_PICK[k]).map(Number);
  o.sent={tab:S.tab===TABREAL(TAB.IMPRINTS),n:got.length,uniq:new Set(got).size===got.length,same:got.slice().sort((a,c)=>a-c).join()===want.ids.slice().sort((a,c)=>a-c).join(),
   noRun:!(RUN.open&&!was),calls:calls.slice()};
  /* a part alone, the parent unmarked: strictly the part's addresses */
  setTab(TAB.FIELD); S.pin=hy; runDrill(hy); render(); await w(150);
  const rung2=document.querySelector('#inspath .ich:not(.ich-parts) .ich-r.sel .ich-mk'); rung2.click(); await w(60);
  const one=insightCanRelease({kind:kid.kind,nm:kid.nm},computeSeen()).ids;
  IMP_PICK={}; (document.getElementById('bRel')||{click:function(){}}).click(); await w(150);
  const got2=Object.keys(IMP_PICK).filter(k=>IMP_PICK[k]).map(Number);
  o.part={n:got2.length,wholeN:whole.length,same:got2.slice().sort((a,c)=>a-c).join()===one.slice().sort((a,c)=>a-c).join(),smaller:got2.length<whole.length};
  setTab(TAB.FIELD); S.pin=hy; runDrill(hy); render(); await w(150);
  /* clear marks */
  const c=document.querySelector('.ir-clr'); o.clr=!!c; if(c){c.click(); await w(60);} o.cleared={marks:Object.keys(INS_MARK).length,n:!!document.querySelector('.ir-n'),key:INS_KEY===before.key};
  /* no mark, the focused subject releases as it always did */
  IMP_PICK={}; (document.getElementById('bRel')||{click:function(){}}).click(); await w(150);
  const got3=Object.keys(IMP_PICK).filter(k=>IMP_PICK[k]).map(Number); o.plain={same:got3.slice().sort((a,c)=>a-c).join()===whole.slice().sort((a,c)=>a-c).join()};
  IMP_PICK={}; setTab(TAB.FIELD); INS_MARK={}; render();
  delete window.insHarmFollow; return o;});
 ok(MK.pressed==='true'&&MK.tick===2&&/^Marked for release, /.test(MK.label)&&MK.focus&&MK.marks.length===1,'MARK: a press sets the mark, the ring gains a tick and says so to a screen reader, and the focus stays on it, '+JSON.stringify({p:MK.pressed,t:MK.tick,l:MK.label,f:MK.focus}));
 ok(MK.same.key&&MK.same.pg&&MK.same.fk&&MK.same.reading&&MK.same.hist&&MK.calls===0&&MK.calls2===0,'MARK: marking changes no focus, no page, no screen, not one character of the reading, and never calls the hook, '+JSON.stringify({s:MK.same,c:MK.calls,c2:MK.calls2}));
 ok(MK.rungMk&&MK.rel.drawn&&/^Release, 2 marked$/.test(MK.rel.label||'')&&MK.rel.n==='2'&&MK.rel.clr&&MK.marks2===2,'MARK: a Chain rung marks the same way, and Release says how many are marked and offers to clear them, '+JSON.stringify(MK.rel));
 ok(MK.sent.tab/* Imprints is folded into the Journal's page since 25 December (TABFOLD, engine/core.js), so that is where Release lands */&&MK.sent.n>0&&MK.sent.uniq&&MK.sent.same&&MK.sent.noRun&&MK.sent.calls.every(c=>c==='idle'),'RELEASE: with a parent and its part both marked Imprints gets each address once, exactly the resolver\'s set, nothing started, and the only thing the hook hears is Imprints having no selection of its own, '+JSON.stringify(MK.sent));
 ok(MK.part.same&&MK.part.smaller&&MK.part.n>0,'RELEASE: with only a part marked Imprints gets only that part\'s addresses, fewer than the whole selection\'s, '+JSON.stringify(MK.part));
 ok(MK.clr&&MK.cleared.marks===0&&!MK.cleared.n&&MK.cleared.key&&MK.plain.same,'RELEASE: clearing the marks leaves the reading where it was, and with none marked the selection releases as it always did, '+JSON.stringify({c:MK.cleared,p:MK.plain}));

 /* a row with nothing to release says so and cannot be marked */
 const OFF=await pg.evaluate(()=>{
  for(let pi=0;pi<PEOPLE.length;pi++){loadP(pi);setTab(TAB.FIELD);const r=computeSeen();if(r.unread)continue;
   for(const k of ['sabs','cxs','hys','sups'])for(const o of (r[k]||[])){S.pin=o;runDrill(o);render();
    const off=document.querySelector('#inspath .ich-mk.off'); if(off)return {tag:off.tagName,role:off.getAttribute('role'),label:off.getAttribute('aria-label'),tip:off.getAttribute('data-tip'),tab:off.tabIndex,
     pressable:off.hasAttribute('data-mk'),p:PEOPLE[pi].nm+' '+o.nm};}}
  return null;});
 ok(OFF&&OFF.tag==='SPAN'&&OFF.role==='img'&&/^Nothing to release at /.test(OFF.label)&&OFF.tip.length>10&&OFF.tab===0&&!OFF.pressable,'MARK: a row that holds nothing to release draws a dashed ring that says why and takes no press, '+JSON.stringify(OFF));
 await pg.evaluate(()=>{INS_MARK={}; INS_HIST=[]; loadP(PERSON('Lance 15'));setTab(TAB.FIELD);const r=computeSeen();S.pin=r.hys[0];runDrill(S.pin);render();});

 /* NO STACK AND NO FOLD, 30 November. His words: "anything that is beneath a
    summary panel, like where it says justification, entitlement, etc., we're
    going to cut that out", and "Get rid of that right panel's ability to
    close". Cut, not hidden: no host, no level, no bar anywhere in the rail.
    The Insight head is a heading and pressing it closes nothing. */
 const nos=await pg.evaluate(async()=>{
  const you=document.querySelector('#rpanel .lsec[data-sec="you"]'), hd=you.querySelector('.lsec-hd');
  hd.click(); await new Promise(z=>setTimeout(z,60)); render();
  return {stack:!!document.getElementById('stack'),levels:document.querySelectorAll('#rpanel .stk-lv,#rpanel .stk-row,#rpanel .stk-run,#rpanel .stk-pk').length,
   superego:/Justification|Perfectionism/.test(you.innerText),fold:!!document.getElementById('rfold'),
   chev:!!hd.querySelector('i'),btn:hd.tagName==='BUTTON',open:you.classList.contains('open')&&getComputedStyle(you.querySelector('.lsec-bd')).display!=='none'};});
 ok(!nos.stack&&nos.levels===0&&!nos.superego,'NOSTACK: the stack is cut from the rail, no host, no level, no bar, no Superego row, '+JSON.stringify(nos));
 ok(!nos.fold&&!nos.chev&&!nos.btn&&nos.open,'NOFOLD: no fold control, the Insight head is a heading, and pressing it leaves the panel open, '+JSON.stringify(nos));

 /* RELEASE AT THE FOOT OF THE CHAIN, AND IT OPENS THE PICKER, 30 November.
    It used to run straight off the rail (insRunGo). Now it stands under the
    Chain's last rung and opens Imprints with this selection's addresses
    picked, so the release beside the bank runs exactly those, and starts
    nothing on its own. A pick left from another pattern is cleared first.
    What it should pick is worked out from insightCanRelease, the rail's own
    answer, and the bank is read back off the page. */
 const rel=await pg.evaluate(async()=>{
  setTab(TAB.FIELD); const r=computeSeen(); S.pin=r.hys[0]; runDrill(S.pin); render();
  const b=document.getElementById('bRel'), rungs=[...document.querySelectorAll('#inspath .ich-r')];
  const o={drawn:!!b,inChain:!!(b&&b.closest('#inspath')),inDisplay:!!(b&&b.closest('#insdisp')),word:b?b.textContent.trim():'',
   h:b?Math.round(b.getBoundingClientRect().height):0,
   below:!!b&&rungs.length>0&&rungs.every(x=>x.getBoundingClientRect().bottom<=b.getBoundingClientRect().top+1)};
  const want=insightCanRelease(insSelNow(),computeSeen()).ids.map(Number).sort((a,c)=>a-c);
  const stray=W.find(n=>want.indexOf(n.i)<0&&n.sq>0); IMP_PICK={}; if(stray)IMP_PICK[stray.i]=1;
  const was=RUN.open;
  if(b){b.click(); await new Promise(z=>setTimeout(z,120));}
  const got=Object.keys(IMP_PICK).filter(k=>IMP_PICK[k]).map(Number).sort((a,c)=>a-c);
  const strel=document.getElementById('strel');
  o.tab=S.tab===TABREAL(TAB.IMPRINTS); o.want=want.length; o.same=got.join()===want.join(); o.stray=!!stray&&!IMP_PICK[stray.i];
  o.run=RUN.open&&!was; o.panel=!!strel&&strel.innerHTML.length>0&&strel.getBoundingClientRect().height>0;
  o.bank=want.filter(i=>{const e=document.querySelector('#imps [data-imp="'+i+'"]'); return e&&/\bon\b/.test(e.className);}).length;
  o.bankShown=want.filter(i=>document.querySelector('#imps [data-imp="'+i+'"]')).length;
  IMP_PICK={}; setTab(TAB.FIELD); render();
  return o;});
 ok(rel.drawn&&rel.inChain&&!rel.inDisplay&&rel.below&&rel.word==='Release'&&rel.h>=44,
  'RELEASE: one Release, at the foot of the Chain under its last rung and outside the display, 44 pixels tall, '+JSON.stringify(rel));
 ok(rel.tab&&rel.want>0&&rel.same&&rel.stray&&!rel.run&&rel.panel&&rel.bank===rel.bankShown,
  'RELEASE: it opens Imprints with exactly this selection\'s addresses picked, an older pick cleared, the release panel drawn and no run started, '+JSON.stringify(rel));

 /* THE REPEAT BLOCKS ARE GONE FROM EVERY SURFACE, and nothing renders after Selection */
 const surfR=await pg.evaluate(async()=>{
  const out=[]; const tabs=TABDEF.map(t=>t.k).concat(Object.keys(TABEXTRA||{}).map(k=>TABEXTRA[k].k));
  const dupe=(a)=>a.filter((x,i)=>a.indexOf(x)===i);
  for(const k of dupe(tabs)){
   try{setTab(k); render();}catch(e){continue;}
   await new Promise(z=>setTimeout(z,60));
   const rp=document.getElementById('rpanel'); if(!rp)continue;
   const kids=[...rp.children];
   const selI=kids.findIndex(e=>e.getAttribute&&e.getAttribute('data-sec')==='sel');
   const after=kids.slice(selI+1).filter(e=>e.getBoundingClientRect().height>0&&getComputedStyle(e).display!=='none'&&!e.classList.contains('rfold'));
   out.push({k,selI,after:after.map(e=>e.id||e.getAttribute('data-sec')||e.className),
    bad:!!rp.querySelector('#eshelf,#run,#fire,[data-sec="flow"],[data-sec="running"],[data-sec="laws"]')});}
  return {rows:out, prac:TAB.PRACTITIONER};});
 /* THE PRACTITIONER PAGE IS THE ONE NAMED EXCEPTION, round [Phase 1], his own
    words quoted in CLAUDE.md: "the right rail is our system information
    window," What is running in front of Selection and Notes behind it, in
    that order, on that one tab. Everywhere else the 18 November rule still
    holds exactly as before: nothing at all after Selection. TAB only exists
    inside the page, so its own value for Practitioner rides out with the
    rows rather than being read a second time out here, where it is not
    defined at all. */
 const surf=surfR.rows, afterOk=s=>s.k===surfR.prac?JSON.stringify(s.after)==='["prnotes"]':s.after.length===0;
 ok(surf.length>=8&&surf.every(s=>s.selI>=0&&afterOk(s)&&!s.bad),
  'AFTER: on every surface nothing renders after Selection, Practitioner excepted for Notes, and Flow, Seats, Running now and the Laws are not on the rail, '
  +JSON.stringify(surf.filter(s=>s.selI<0||!afterOk(s)||s.bad).slice(0,3))+' of '+surf.length);
 /* EVERYWHERE, 29 November, his words: the info rail is on the right "regardless
    of the section of the app that they're in", Source AI at its very top, then
    the patterns parent to child. Measured before it was built, the Insight
    section was missing on the Journal, Imprints and Ritual. On every page on the
    bar but two the column is drawn, the Insight section is its first visible
    section, the Talk control stands first in it (stepped aside on the Journal,
    which is the conversation, and on the Summary, where Source AI talks in
    place since 30 November, ui/sumtalk.js), and the Chain is a line of real rungs, each a
    tap tall, each kind word carrying its meaning. The Wisdom school keeps its
    own rail (tests/kbtable.js) and Clients carries the client's
    (tests/practitioner.js). */
 const every=await pg.evaluate(async()=>{
  const out=[]; const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).display!=='none';
  for(const t of TABDEF){
   if(t.k===TAB.KNOW||t.k===TAB.PRACTITIONER)continue;
   /* Story is pressed the way the bar presses it, 4 December: Reflect, the
      next door, leaves STV.dash on and only the Story door clears it */
   if(t.k===TAB.STORY)STV.dash=false;
   /* CHANGED 26 December: the panel starts blank, so the Chain is read with something picked */
   setTab(t.k); S.pin=insByW(computeSeen().sabs)[0]; render(); await new Promise(z=>setTimeout(z,60));
   /* the plate (display:contents on the Insight frame, head.html) draws that frame's header in the
      grid's first row and has no box of its own, so the frame is seen through its header */
   const box=e=>getComputedStyle(e).display==='contents'?(e.querySelector('.lsec-hd')||e):e;
   const secs=[...document.querySelectorAll('#rpanel>.lsec')].filter(e=>vis(box(e))).sort((a,b)=>box(a).getBoundingClientRect().top-box(b).getBoundingClientRect().top);
   const you=document.querySelector('#rpanel .lsec[data-sec="you"]'), h=document.getElementById('sumhello');
   const rungs=[...document.querySelectorAll('#inspath .ich-r')];
   out.push({nm:t.nm, aside:t.k===TAB.STORY||t.k===TAB.REFLECT||t.k===TAB.SUMMARY, col:vis(document.getElementById('rcol')), first:secs.length?secs[0].getAttribute('data-sec'):'',
    hello:vis(h), helloFirst:vis(h)?(function(){const k=[...you.querySelector('.lsec-bd').children].filter(vis); /* the harmonic stands first only on the Play surfaces since 13 December
     (OFF ON EVERY ARRIVAL, ui/insharm.js); elsewhere Source AI's ring is first */
    const play=[TAB.FIELD,TAB.ENERGY,TAB.COMPASS,TAB.INTAKE,TAB.ENERGETICS,TAB.JOURNEY].indexOf(TABREAL(t.k))>=0;
    return play?(!!k[0]&&k[0].id==='insharm'&&k[1]===h):(!!k[0]&&k[0]===h&&!vis(document.getElementById('insharm')));})():null,
    rungs:rungs.length, low:rungs.filter(r=>r.getBoundingClientRect().height<44).length,
    bare:rungs.filter(r=>!(r.querySelector('.ich-k')||{getAttribute:()=>''}).getAttribute('data-tip')).length, /* CHANGED 21 December, owner report: Insight chain and liquid dots */
    head:!!document.querySelector('#inspath .ich-h[data-tip]'),
    seaq:vis(document.querySelector('#flowside .sum-hello')), youShown:vis(you), plate:!!document.querySelector('#insight .cp'),avs:!!document.querySelector('#insight .avi-nm'), /* 1 January 2027: the Avatar's own Insight, ui/avinsight.js */
    sum:!!document.querySelector('#insight .ins-conv,#insight .ins-none')});
   /* OVERRIDDEN, 2 December: "remove the right rail from the mini
      dashboard." The column is Full's only again, STV.full true below is
      where it is checked; on Simple (the pass this loop is on right now
      for the Journal) col is false, by name, and nothing else about the
      rail is asked of a surface that no longer carries one.
      OVERRIDDEN same day, 1 December: his words, "the mini dashboard not
      having an insight panel on the right side... this is for the mini
      dashboard, please fix this." The column went back on Simple too,
      same shape as Full: Insight first, the conversation's summary alone,
      no Chain under it (stConvSumHtml, ui/storyui.js) -- until the
      override above took Simple's column away again. What follows is the
      ruling that one replaced, kept for the record: "the mini dashboard
      (Simple, where the app lands) carries no column at all, and on Full
      the Insight panel is the conversation's summary alone, so no Chain
      under it." */
   if(t.k===TAB.STORY){const o=out[out.length-1], was=STV.dash;
    /* re-entered, because st-full is written by stRender on the way in */
    STV.dash=true; setTab(TAB.STORY); render(); await new Promise(z=>setTimeout(z,120));
    const fs=[...document.querySelectorAll('#rpanel>.lsec')].filter(vis).sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top);
    o.full={col:vis(document.getElementById('rcol')), first:fs.length?fs[0].getAttribute('data-sec'):'',
     rungs:document.querySelectorAll('#inspath .ich-r').length, sum:!!document.querySelector('#insight .ins-conv,#insight .ins-none')};
    STV.dash=was; setTab(TAB.STORY); render();}}
  return out;});
 /* the Journal's door reads Story since 4 December, and Journal itself,
    its Full view on the bar, is held to what the Story pass holds of Full */
 const wrong=every.filter(e=>e.nm==='Story'
  ?(e.col||!e.full||e.full.col||e.full.first==='you'||e.full.rungs!==0) /* OVERRIDDEN 25 December: the Journal is one page with Imprints and Release (TABFOLD, engine/core.js), so Full draws no column either */ /* OVERRIDDEN 21 December, Journal round 3: Story's Full view is the Journal (STV.dash), the imprints plate, no Insight (rules 261, 284) */
  /* OVERRIDDEN 21 December, the Journal round 3 (rules 261 and 284, the approved comp): "No Insight panel. The imprints sit
     on the Insight plate." The column is drawn and its plate is the imprints (#j3host); Insight is not shown in it and there
     is no Chain. tests/journal3.js J4 holds the plate itself. What follows is the 29 November reading it replaced. */
  :e.nm==='Journal'?(e.col||e.youShown||e.first==='you'||e.rungs!==0)
  /* OVERRIDDEN 11 December: the right rail is Insight alone on the Avatar,
     his words, so Insight is first there too. What follows is the 6
     December ruling it replaced, kept for the record.
     THE AVATAR OPENED ITS RAIL ON SUMMARY, 6 December, the one named
     exception to "Insight first": his words that day, "Summary information
     goes in the right", and the art and UX review that put Summary above
     Insight's chain on that tab (head.html, body.tab-intake order). Every
     other check on the rail still holds there: Insight is drawn, Talk
     stands first inside it and the Chain is real rungs. This overrides the
     29 November "Source AI at its very top" on that one tab and is flagged
     to him as the team's pick. */
  /* OVERRIDDEN 13 December for Imprints, his words on the live page: "that
     insight panel needs to go, hide it for now." Insight read nothing a
     person does there (it reads S.pin and the page never sets it), so the
     column is gone on that tab until a Detail drill opens Selection, and
     held to that here: no column, so nothing in it can be first. */
  :e.nm==='Imprints'?e.col
  /* RITUAL, 19 December, ruling 278 ("this is approved", the round 9 comp):
     the comp's right column is one card, Accountability, with SeaQ in its
     title row, and no Insight section. Held to exactly that here: the
     column is drawn, Insight is not shown in it, and the talk control the
     other rails carry (.sum-hello, the same delegated press) stands in the
     card, so Source AI is still one press away. Asked in BUILD_STATUS item
     12, question 4; one word puts Insight back. */
  :e.nm==='Ritual'?(!e.col||e.youShown||!e.seaq)
  /* COMPASS, 20 December, round 3, the approved comp (skin/compass3/compass3_2x.png): the right column is the Field's plate with the station in it, SeaQ in its title row, and no Chain and no Insight section below it. Held to that: the column is drawn, the plate is in it, and Talk to Source AI stands in its title row. */
  :e.nm==='Compass'?(!e.col||!e.plate||!e.hello)
  /* AVATAR, round 2 (design-avatar-2, rule on the right rail): the Summary reading fills the plate under its header chip and the Chain section
     is not drawn on this tab (head.html, body.tab-intake #rpanel>.lsec.ins-chs), so there is no first visible section named you and no rung to
     count. Held to what the page now draws: the column, the Summary reading in the plate, and Talk to Source AI first in the header row. */
  :e.nm==='Avatar'?(!e.col||!e.avs||!(e.hello&&e.helloFirst))
  /* OVERRIDDEN 1 January, the owner: "we can get rid of the insight entirely on the right side."
     The Summary is an index and four pages (tests/sumrows.js), so it has no column at all. */
  :e.nm==='Summary'?e.col
  :(!e.col||e.first!=='you'||e.rungs<3||e.low||e.bare||!e.head||(e.aside?e.hello:!(e.hello&&e.helloFirst))));
 ok(every.length>=9&&wrong.length===0,
  'EVERYWHERE: the rail, Insight first, Talk to Source AI at its top and the Chain under the reading, on every page on the bar, '
  +JSON.stringify(wrong.slice(0,3))+' of '+every.length);
 /* IMPRINTS, 13 December: Insight hidden there and nowhere else. No column
    and the panes take its track; a Detail drill brings the column back with
    Selection in it and Insight still hidden; the Field keeps Insight. */
 const impHide=await pg.evaluate(async()=>{
  const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).display!=='none';
  const w=()=>new Promise(z=>setTimeout(z,120));
  setTab(TAB.IMPRINTS); render(); await w();
  const rc=document.getElementById('rcol'), you=document.querySelector('#rpanel .lsec[data-sec="you"]');
  const o={col:vis(rc), you:vis(you), wide:Math.round(document.getElementById('imps').getBoundingClientRect().right)>=innerWidth-40||innerWidth<=1180};
  const pill=document.querySelector('#imp [data-imp]');
  if(pill){pill.click(); await w(); const d=document.getElementById('impinfo'); if(d&&!d.disabled)d.click(); await w();
   o.drill={col:vis(rc), sel:vis(document.querySelector('#rpanel .lsec[data-sec="sel"]')), you:vis(you)};
   if(typeof rdClose==='function')rdClose();}
  setTab(TAB.FIELD); render(); await w();
  /* on the Field at desktop the you section is display:contents inside the
     plate (R14), so it has no box of its own; its pinned header is what shows */
  o.field=vis(document.getElementById('rcol'))&&vis(document.querySelector('#rpanel .lsec[data-sec="you"] .lsec-hd'));
  return o;});
 ok(!impHide.col&&!impHide.you&&impHide.wide&&(!impHide.drill||(impHide.drill.col&&impHide.drill.sel&&!impHide.drill.you))&&impHide.field,
  'IMPRINTS: Insight is off the Imprints page and its column with it, the panes take the track, a Detail drill brings Selection back alone, and the Field still shows Insight, '+JSON.stringify(impHide));
 const follow=await pg.evaluate(async()=>{
  setTab(TAB.FIELD); const r=computeSeen(); S.pin=r.cxs[2]; runDrill(S.pin); render(); await new Promise(z=>setTimeout(z,60));
  const rows=[...document.querySelectorAll('#inspath .ich:not(.ich-parts) .ich-r')];
  const sel=rows.filter(x=>x.classList.contains('sel')).map(x=>x.querySelector('.ich-nm').textContent);
  const up=rows.filter(x=>/^(domain|archetype|mask)$/.test((x.querySelector('.ich-k')||{}).textContent)).map(x=>x.querySelector('.ich-nm').textContent); /* CHANGED 21 December, owner report: Insight chain and liquid dots */
  const kinds=rows.filter(x=>x.querySelector('.ich-k')).map(x=>x.querySelector('.ich-k').textContent);
  const pin=S.pin.nm; S.pin=null; rdClose(); render();
  return {pin,sel,kinds,up};});
 ok(follow.sel.length===1&&follow.sel[0]===follow.pin&&follow.kinds[follow.kinds.length-1]==='address'
  &&follow.kinds.indexOf('saboteur')>follow.kinds.indexOf('complex')&&follow.up.length===3,
  'EVERYWHERE: the Chain follows the selection, parent above child, ending on its address, '+JSON.stringify(follow));
 /* OWNER REPORT 21 December: the Chain's domain, archetype and mask drew as chips in one row inside a Chain row, so the comp's
    grid broke "Dissolution" one letter a line and put "Preteen" in the Weight column; and the liquid dots were reported gone.
    Ana (a super complex with all three above it) on the Field and the Body: every row is a row, no name wraps by letter, and
    the reading's liquid dots stand on each Play page that reads (the Compass draws its own pager, the Avatar its own dots). */
 for(const [tn,tab] of [['Field','FIELD'],['Body','ENERGY']]){
  const ch=await pg.evaluate(async(tab)=>{
   loadP(PERSON('Ana')); setTab(TAB[tab]); S.pin=null; rdClose(); render(); await new Promise(z=>setTimeout(z,300));
   const r=computeSeen(); S.pin=r.sups[0]; runDrill(S.pin); render(); await new Promise(z=>setTimeout(z,400));
   const rows=[...document.querySelectorAll('#inspath .ich:not(.ich-parts) .ich-r')];
   const bad=rows.filter(x=>{const n=x.querySelector('.ich-nm'),k=x.querySelector('.ich-k'),g=x.querySelector('.ich-g svg');
    if(!n||!k||!g)return true; const t=n.textContent.trim(); if(t.length<=3)return false;
    const cs=getComputedStyle(n), one=parseFloat(cs.fontSize); return n.getBoundingClientRect().width<one*2||n.getBoundingClientRect().height>one*1.35*4;}).map(x=>x.textContent.slice(0,30));
   const dots=document.querySelectorAll('#rpanel .ins-dot').length, pgw=document.querySelector('#rpanel .ins-pgw'), pgwh=pgw?pgw.getBoundingClientRect().height:0;
   const kinds=rows.map(x=>(x.querySelector('.ich-k')||{}).textContent);
   S.pin=null; rdClose(); render();
   return {n:rows.length,bad,dots,pgwh,kinds};},tab);
  ok(ch.n>=8&&ch.bad.length===0&&ch.kinds.slice(0,3).join()==='domain,archetype,mask',
   'CHAIN ROWS: on the '+tn+' every Chain row has its disc, kind and name, none wraps a letter to a line, the domain, archetype and mask lead, '+JSON.stringify(ch));
  ok(ch.dots>=2&&ch.pgwh>=40,'LIQUID DOTS: the reading on the '+tn+' carries its paging dots under the text, '+JSON.stringify({dots:ch.dots,pgwh:ch.pgwh}));}
 const laws=await pg.evaluate(()=>({n:document.querySelectorAll('#laws .nf').length,all:!!document.getElementById('allLaw'),
  inRail:!!document.querySelector('#rpanel #laws,#rpanel #allLaw'),hand:!!document.querySelector('#iqhand')}));
 ok(laws.n===21&&laws.all&&!laws.inRail&&laws.hand,'LAWS: the 21 law boxes and the all slider moved to the Intake fold, not lost, '+JSON.stringify(laws));
 await pg.evaluate(()=>{setTab(TAB.QUESTIONS);render();}); await pg.waitForTimeout(500);
 /* the Intake page is TAB.QUESTIONS (host #iqp). TAB.INTAKE is the Avatar and keeps its old name,
    and its Energetics body is hidden there, so the fold has no height on that tab and is not lost */
 const fold=await pg.evaluate(()=>{const f=document.getElementById('iqhand'); return {inPage:!!(f&&f.closest('#iqp')),seen:!!(f&&f.getBoundingClientRect().height>0),
  boxes:f?f.querySelectorAll('.nf').length:0};});
 ok(fold.inPage&&fold.seen&&fold.boxes===21,'LAWS: and the fold is on the Intake page with all 21, '+JSON.stringify(fold));

 /* PERCENTS ONLY, in the rail. Two passes, both Snow now (rule 282: Dark and Glass white are gone). */
 const dec=[];
 for(const th of ['','snow']){
  const d=await pg.evaluate(async(th)=>{
   if(th)setLighting(th);
   setTab(TAB.FIELD); const r=computeSeen(); S.pin=r.cxs[0]; runDrill(S.pin); render(); await new Promise(z=>setTimeout(z,300));
   const t=document.getElementById('rpanel').innerText;
   return {th,theme:document.body.className,n:(t.match(/\d+(\.\d+)?%/g)||[]).length,bad:(t.match(/\d+\.\d+/g)||[]).slice(0,4),
    nan:/NaN|undefined|null/.test(t)};},th);
  dec.push(d);}
 /* 19 December, R14: the Field's rail shows the Chain's weights and no
    Selection card, seven percents on this record where it showed more */
 ok(dec.every(d=>d.n>=5&&d.bad.length===0&&!d.nan),'PERCENT: only whole percents in the rail, no decimal, no NaN, in both lightings, '+JSON.stringify(dec.map(d=>({n:d.n,bad:d.bad}))));
 await pg.evaluate(()=>{setLighting('snow');});

 /* OVERSHOT: no release, anywhere in the rail */
 await pg.evaluate(()=>{loadP(PERSON('Sofia'));setTab(TAB.FIELD);S.pin=null;rdClose();render();});
 const ov=await pg.evaluate(async()=>{
  const r=computeSeen();
  const o=[].concat(r.sups,r.hys,r.cxs,r.sabs).find(x=>x.over);
  if(!o)return {none:true};
  S.pin=o; runDrill(o); render(); await new Promise(z=>setTimeout(z,150));
  /* the behaviour register is the third page, by its key and not by where it sits */
  const p3=document.querySelector('#insight .ins-pg[data-reg="behaviour"] .ins-p');
  return {nm:o.nm,bRel:!!document.getElementById('bRel'),p3:p3?p3.textContent.replace(/\s+/g,' '):''};});
 ok(!ov.none&&!ov.bRel&&/a good thing with too much of it/.test(ov.p3),
  'OVERSHOT: no Release on an overshot pattern, and the reading says why, '+JSON.stringify(ov));

 /* NO RED THAT NOTHING HOLDS, 27 November. His words on the live rail: "the
    insight panel has red, but there's nothing in it that's red." A pattern's
    bar and the Insight ring took the seat of the pattern's FIRST address, and
    the first address is a Root one whenever the pattern touches Root, so a
    pattern drew Root's red when Root held a sliver of it or nothing at all
    (an overshot pattern). The expected seat is worked out HERE, from the
    addresses' own charge summed by seat, and not by calling the helper the
    fix added, so the check cannot agree with a wrong helper. A pattern whose
    addresses carry no charge must paint no seat colour at all. Every record,
    every row on the rail, and the Insight ring for each pattern whose first
    address is not where its charge sits.

    12 December: this check's own heavy() did not know the 11 December
    ruling that a field anchor counts at the seat it extends (FIELD_SEAT,
    engine/insight.js's patSeat), so Field Anchor Above and Field Anchor
    Below read back as holding charge in no seat and failed against the
    app correctly painting them Crown and Root. The fix is the same one
    line patSeat already carries, kept here so the two still cannot agree
    on a wrong helper. */
 const tint=await pg.evaluate(()=>{
  const SEATS=BANDS.map(b=>String(seatCol(b)).toLowerCase());
  const heavy=o=>{const by={}; leaves(o).forEach(n=>{const v=+n.sq||0, b=n&&(FIELD_SEAT[n.b]||n.b); if(b&&v>0)by[b]=(by[b]||0)+v;});
   let best=null,bv=0; BANDS.forEach(b=>{if((by[b]||0)>bv){bv=by[b];best=b;}}); return best;};
  const varOf=(st,v)=>{const m=new RegExp('(?:^|;)\\s*'+v+':\\s*([^;]+)').exec(st||''); return m?m[1].trim().toLowerCase():'';};
  const want=o=>{const h=heavy(o); return h?String(seatCol(h)).toLowerCase():null;};
  const fits=(got,o)=>{const w=want(o); return got!==''&&(w?got===w:SEATS.indexOf(got)<0);};
  const bad=[]; let rows=0, rings=0, rootFirst=0;
  const LIST={sab:'sabs',cx:'cxs',hy:'hys',sup:'sups'};
  PEOPLE.forEach((p,pi)=>{
   loadP(pi); setTab(TAB.FIELD); S.pin=null; rdClose(); render();
   const r=computeSeen(); if(r.unread)return;
   /* the rows this read were the stack's bars, cut 30 November; the Chain's
      pattern rungs are painted by the same insColFor and are read instead */
   S.pin=insByW(r.sabs)[0]||insByW(r.cxs)[0]||null; if(S.pin){runDrill(S.pin); render();}
   document.querySelectorAll('#inspath .ich-r [data-irsk]').forEach(btn=>{
    const o=(r[LIST[btn.getAttribute('data-irsk')]]||[])[+btn.getAttribute('data-irsi')]; if(!o)return;
    const got=varOf(btn.closest('.ich-r').getAttribute('style'),'--c');
    rows++; if(!fits(got,o))bad.push(p.nm+' rung '+o.nm+' painted '+got+' charge in '+heavy(o));});
   [].concat(r.sabs||[],r.cxs||[],r.hys||[],r.sups||[]).forEach(o=>{
    const lv=leaves(o); if(!lv.length||lv[0].b===heavy(o))return;
    rootFirst+=lv[0].b==='Root'?1:0;
    S.pin=o; runDrill(o); render();
    /* CHANGED 25 December, owner: "Right now these are all gold, which is not what we're doing". The open side wears its own
       hue: the archetype its seat, opened first, never the pair table's one colour for both */
    const pb=document.querySelector('#insight .ins2');
    if(pb){const pr=insPairOf({kind:'sab',nm:o.nm},computeSeen(),insCtx()), pg2=varOf(pb.getAttribute('style'),'--c');
     if(pr&&pr.solo){rings++; if(!fits(pg2,o))bad.push(p.nm+' alone '+o.nm+' painted '+pg2+' charge in '+heavy(o)); return;}
     if(!pr||pg2!==String(seatCol(ARCH[pr.i].b)).toLowerCase())bad.push(p.nm+' pair '+o.nm+' painted '+pg2); return;}
    const id=document.querySelector('#insight .ins-id');
    const got=id?varOf(id.getAttribute('style'),'--c'):'';
    rings++; if(!fits(got,o))bad.push(p.nm+' ring '+o.nm+' painted '+got+' charge in '+heavy(o));});});
  S.pin=null; rdClose();
  return {rows,rings,rootFirst,bad};});
 ok(tint.rows>10&&tint.rings>10&&tint.rootFirst>10&&tint.bad.length===0,
  'TINT: every Chain pattern rung and Insight ring takes the seat its charge sits in, never its first address, and a pattern with no charge paints no seat colour, '
  +JSON.stringify({rows:tint.rows,rings:tint.rings,rootFirst:tint.rootFirst,n:tint.bad.length,bad:tint.bad.slice(0,4)}));
 /* FIELD, 27 November, his words: "Colour Field saboteurs by charge, not
    first address." TINT above holds the rail; this holds the wheel. Every
    saboteur bead the Field draws is read back off HIT, which carries the
    colour the bead was painted in, and the colour it should be is worked out
    HERE, from its addresses' own charge summed by seat, never by calling
    patSeat, so the check cannot agree with a wrong helper. A saboteur none
    of whose addresses holds charge is painted the accent, never a seat. The
    check must also find saboteurs whose first address is not where their
    charge sits, or it proved nothing. */
 const field=await pg.evaluate(async()=>{
  const heavy=o=>{const by={}; leaves(o).forEach(n=>{const v=+n.sq||0, b=n&&(FIELD_SEAT[n.b]||n.b); if(b&&v>0)by[b]=(by[b]||0)+v;});
   let best=null,bv=0; BANDS.forEach(b=>{if((by[b]||0)>bv){bv=by[b];best=b;}}); return best;};
  const same=(a,b)=>a&&b&&a.length>=3&&a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2];
  const bad=[]; let beads=0, away=0;
  for(let pi=0;pi<PEOPLE.length;pi++){
   loadP(pi); S.view=1; LAYSET=null; setTab(TAB.FIELD); S.pin=null; rdClose(); render();
   await new Promise(z=>setTimeout(z,450));
   /* drawn and read in one tick off one reading: the address nodes are shared
      and any later compute rewrites their charge, so a bead read back after a
      frame the page drew on its own can be read against another moment's
      charge. Measured under load, 27 November: 6 of 170 beads. */
   draw(computeSeen());
   HIT.filter(h=>h.k==='sab').forEach(h=>{const o=h.o, w=heavy(o); /* the Field paints in the Body's seat colours since 26 December (0bb225465), so the colour wanted is read the same way */ FIELD_PAINT=true; const want=w?bc(w):hx(GOLD); FIELD_PAINT=false;
    beads++; if(w&&o.parts[0].b!==w)away++;
    if(!same(h.c,want))bad.push(PEOPLE[pi].nm+' '+o.nm+' painted '+JSON.stringify(h.c)+' charge in '+w+' first address '+o.parts[0].b);});}
  return {beads,away,bad};});
 ok(field.beads>50&&field.away>5&&field.bad.length===0,
  'FIELD: every saboteur bead on the wheel takes the seat its charge sits in, never its first address, '
  +JSON.stringify({beads:field.beads,away:field.away,n:field.bad.length,bad:field.bad.slice(0,4)}));
 await pg.evaluate(()=>{loadP(PERSON('Lance 15'));setTab(TAB.FIELD);S.pin=null;rdClose();render();});

 /* THE SAFETY LINE is the whole third paragraph and no Release is drawn */
 await pg.evaluate(()=>{loadP(PERSON('Lance 15'));setTab(TAB.FIELD);const r=computeSeen();S.pin=r.hys[0];runDrill(S.pin);render();});
 const safe=await pg.evaluate(async()=>{
  const was=window.stSafe; window.stSafe=function(){return true;}; stSafe=window.stSafe;
  insRefresh(); await new Promise(z=>setTimeout(z,100));
  const ps=[...document.querySelectorAll('#insight .ins-pg[data-on] .ins-p')];
  const on=document.querySelector('#insight .ins-pg[data-on]');
  const o={bRel:!!document.getElementById('bRel'),reg:on?on.getAttribute('data-reg'):'',
   p3:ps[0]?ps[0].innerText.replace(/\s+/g,' ').trim():'',q:CRISIS_SAY.q};
  window.stSafe=was; stSafe=was; insRefresh();
  return o;});
 ok(!safe.bRel&&safe.reg==='behaviour'&&safe.p3===safe.q,
  'SAFETY: with the check on, the page in view is the behaviour register, the one safety line, and no Release is drawn anywhere, '+JSON.stringify({b:safe.bRel,reg:safe.reg,p3:safe.p3.slice(0,80)}));

 /* A STALE STORE LOADS CLEAN */
 const stale=await open(browser,file,1600,1000,`(function(){try{
  localStorage.setItem('rcol','shut'); localStorage.setItem('rcolk','shut'); localStorage.setItem('stacktab','sab'); localStorage.setItem('stkopen','{"/sup:Grandiosity":true}');
  localStorage.setItem('stk','{"tab":"hy","open":{"/hy:Collapse":1}}'); localStorage.setItem('opensec','{"right":{"flow":1,"running":1,"laws":1}}');
  localStorage.setItem('source.rail','{"tab":"fet","well":true}');}catch(e){}})();`);
 /* a throw in the render is a failed check with a name, not a dead gate */
 let stThrew='';
 try{await stale.evaluate(()=>{loadP(PERSON('Gordon'));setTab(TAB.FIELD);const r=computeSeen();S.pin=r.sabs[0];runDrill(S.pin);render();});}
 catch(e){stThrew=String((e&&e.message)||e).split('\n')[0].slice(0,80);}
 await stale.waitForTimeout(300);
 const sv=await stale.evaluate(()=>({reads:document.querySelectorAll('#insight .ins-pg[data-on] .ins-p,#insight .ins2-lead').length,
  shut:document.body.classList.contains('rshut'),col:getComputedStyle(document.getElementById('rpanel')).display!=='none'&&document.getElementById('insdisp').getBoundingClientRect().height>400}));
 ok(!stThrew&&stale.errs.length===0&&sv.reads===1&&!sv.shut&&sv.col,'STALE: a store that carries the old rail\'s keys, a shut column among them, loads clean, open, and reads, '+JSON.stringify({threw:stThrew,errs:stale.errs.slice(0,2),sv}));
 await stale.context().close();

 ok(pg.errs.length===0,'ERRORS: no page error through the whole walk, '+JSON.stringify(pg.errs.slice(0,2)));
 await pg.context().close();

 /* ---------- an unread record: the doors and nothing else ---------- */
 /* STILL SHOWS HERE, on the Field tab: the cut that removed this text was
    scoped to the Journal's own rail alone (ui/ui.js, 3 December, his words
    "that starting text in the Insight panel... get rid of all that
    text"), because on the Field tab these doors are the only way in on an
    unread screen and not a second, furniture copy of anything else there.
    tests/functional.js, "an empty field is offered a way in rather than a
    tooltip", is the gate that caught a first, too-broad cut of this. */
 const bl=await open(browser,file,1600,1000);
 await bl.evaluate(()=>{loadP(0);setTab(TAB.FIELD);S.pin=null;rdClose();render();});
 await bl.waitForTimeout(300);
 const b0=await bl.evaluate(()=>({start:(document.getElementById('start')||{}).innerText||'',startShown:!!document.getElementById('start')&&!document.getElementById('start').hidden,
  ins:(document.getElementById('insight')||{}).innerHTML||'',disp:document.getElementById('insdisp').getBoundingClientRect().height,
  bars:document.querySelectorAll('#rpanel .stk-row,#rpanel .rb-f,.ins-dot,.ins-pager').length,bRel:!!document.getElementById('bRel'),
  head:((document.querySelector('#rpanel .lsec[data-sec="you"] .lsec-hd')||{}).textContent||'').trim()}));
 ok(b0.head==='Insight'&&b0.startShown&&b0.start.length>20&&b0.ins.trim()===''&&b0.disp===0&&b0.bars===0&&!b0.bRel,
  'BLANK: an unread record shows Insight and the Where to start doors, no display, no reading, no pager, no Release and no bar, '+JSON.stringify({s:b0.start.slice(0,40),bars:b0.bars,ins:b0.ins.length}));
 await bl.context().close();

 /* ---------- 390: it fits ---------- */
 const ph=await open(browser,file,390,844);
 await ph.evaluate(()=>{loadP(PERSON('Lance 15'));setTab(TAB.FIELD);const r=computeSeen();S.pin=r.hys[0];runDrill(S.pin);render();});
 await ph.waitForTimeout(400);
 const fit=await ph.evaluate(()=>{
  const de=document.documentElement, W=innerWidth;
  const els=[...document.querySelectorAll('#insdisp,#insight .ins-id,#insight .ins-rd,.ins-pager,#bRel,#inspath .ich-r,#insight .ins-pg[data-on] .ins-p')];
  const lo=Math.min.apply(null,els.map(e=>e.getBoundingClientRect().left)), hi=Math.max.apply(null,els.map(e=>e.getBoundingClientRect().right));
  const ins=document.getElementById('insight'); const f=document.querySelector('#rpanel .lsec[data-sec="you"]');
  const fr=f.getBoundingClientRect();
  return {over:de.scrollWidth>de.clientWidth+1,lo:Math.round(lo),hi:Math.round(hi),W,left:Math.round(fr.left),right:Math.round(W-fr.right),
   disp:Math.round(document.getElementById('insdisp').getBoundingClientRect().height),
   first:!!ins&&ins.querySelectorAll('.ins-p').length>=3,small:[...document.querySelectorAll('.ins-dot,.ins-pb,#bRel,.ins-rk,#sumhello,.ich-mk,.ich-ppb,.ins-bk,.ir-clr')].filter(e=>{const r=e.getBoundingClientRect();return r.height>0&&(r.width<44||r.height<44);}).length};});
 ok(!fit.over&&fit.lo>=0&&fit.hi<=fit.W&&fit.left>=12&&fit.right>=12&&fit.small===0&&fit.disp===506,
  '390: the rail fits, no sideways scroll, a gutter on both sides, every control 44 pixels, the display 506 tall, '+JSON.stringify(fit));
 const nf3=await nameFit(ph);
 ok(nf3.n>50&&!nf3.small.length&&!nf3.cut.length&&!nf3.three.length,
  'NAMEFIT: at 390 every pattern name in every example profile fits, never under 14 pixels and never cut, '
  +JSON.stringify({n:nf3.n,small:nf3.small.slice(0,2),cut:nf3.cut.slice(0,2),three:nf3.three.slice(0,2),shrunk:nf3.shrunk,wrapped:nf3.wrapped}));
 await ph.evaluate(()=>{loadP(PERSON('Lance 15'));setTab(TAB.FIELD);const r=computeSeen();S.pin=r.hys[0];runDrill(S.pin);render();});
 const order=await ph.evaluate(()=>{const g=id=>{const e=document.getElementById(id); return e?e.getBoundingClientRect().top:-1;};
  return {stage:document.querySelector('.stage').getBoundingClientRect().top,insight:g('insight'),chain:g('inspath'),sel:document.getElementById('rdrill').getBoundingClientRect().top};});
 ok(order.insight>order.stage&&order.chain>order.insight&&order.sel>order.chain,'390: stacked under the stage in the same order, the reading, the Chain, then Selection, '+JSON.stringify(order));
 const ord3=await readOrder(ph);
 ok(orderOk(ord3,true),'ORDER: at 390 the same, a Body region\'s card under the header and the Chain under the card, '+JSON.stringify(ord3));
 ok(ph.errs.length===0,'390: no page error, '+JSON.stringify(ph.errs.slice(0,2)));
 await ph.context().close();
 /* QA round 3, 21 December (items 4 and 7). The reading at the comp's own spacing: from the Insight heading the name is at 71, the Chain's header at 595
    (the comp's numbers at 1920 and 1440 alike), and at 1920 the whole Chain sits inside the panel; at 1440 the panel scrolls when the comp's content is
    taller, and its last row is reachable. Every pager dot is a 44 by 44 target with its drawn dot unchanged. */
 for(const [w,h] of [[1920,1080],[1440,900]]){
  const q=await open(browser,file,w,h);
  /* a complex, since 25 December: the lead is a saboteur, and a saboteur has no pages to measure */
  await q.evaluate(()=>{loadP(PERSON('Lance 15'));setTab(TAB.FIELD);rdClose();S.pin=computeSeen().hys[0];runDrill(S.pin);render();});
  await q.waitForTimeout(1500);
  const m=await q.evaluate(()=>{
   const hd=[...document.querySelectorAll('*')].filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()==='Insight')&&e.getBoundingClientRect().x>w0())[0];
   function w0(){return innerWidth*0.45;}
   const y0=hd?hd.getBoundingClientRect().y:null, rp=document.getElementById('rpanel'), rb=rp.getBoundingClientRect();
   const off=s=>{const e=document.querySelector(s);return e&&y0!==null?Math.round(e.getBoundingClientRect().y-y0):null;};
   const rows=[...document.querySelectorAll('#rpanel .ich-r')], last0=rows.length?Math.max(...rows.map(e=>e.getBoundingClientRect().bottom)):null;
   const st=rp.scrollTop; rp.scrollTop=1e6; const last=rows.length?Math.max(...rows.map(e=>e.getBoundingClientRect().bottom)):null; rp.scrollTop=st;
   const dots=[...document.querySelectorAll('#inspgw .ins-dot')].map(d=>{const r=d.getBoundingClientRect(),i=d.querySelector('i').getBoundingClientRect();return [Math.round(r.width),Math.round(r.height),Math.round(i.width),Math.round(i.height)];});
   return {name:off('.ins-nm'),chain:off('.ins-chs .ich-h'),last,last0,rbBottom:rb.bottom,sh:rp.scrollHeight,ch:rp.clientHeight,oy:getComputedStyle(rp).overflowY,dots};});
  /* 22 December, the Field's last three comp differences: at 1080 tall the display is 606 (clamp(546px,100vh - 474px,640px)) so page one holds the comp's three
     sections, What it is, How it works and The behaviour, and the Chain sits 60 lower, at 655. At 900 tall it is still 546 and the Chain still at 595. */
  /* 25 December: measured on a picked pattern now, whose list opens on Parts, 22 lower than the lead's Chain; the build before reads the same 677 */
  const chainAt=(h>=1080?655:595)+22;
  ok(m.name!==null&&Math.abs(m.name-71)<=2&&m.chain!==null&&Math.abs(m.chain-chainAt)<=2,w+': the reading sits at the comp\'s spacing, the name at 71 and the Chain at '+chainAt+' from the Insight heading, '+JSON.stringify([m.name,m.chain]));
  ok(m.last!==null&&m.last<=m.rbBottom+1,w+': the whole Chain can be reached inside the panel (scrolled to its end the last row ends at '+m.last+', the panel at '+m.rbBottom+'), '+JSON.stringify([m.last0,m.sh,m.ch,m.oy]));
  ok(m.last0<=m.rbBottom+1||(m.sh>m.ch&&/auto|scroll/.test(m.oy)),w+': a Chain that does not fit is scrolled inside the panel and never clipped, '+JSON.stringify([m.last0,m.sh,m.ch,m.oy]));
  ok(m.dots.length>=2&&m.dots.every(d=>d[0]>=44&&d[1]>=44&&d[2]<=16&&d[3]<=16),w+': every pager dot is at least 44 by 44 and draws no bigger than before, '+JSON.stringify(m.dots));
  /* THE DOOR WEARS THE LENS, rule 303, 21 December. His words: "create an icon for it that looks like our CQ main story design...
     That way it's not taking up so much horizontal space." Sofia, the Field: a 44 round target, a 7 clear edge, a 30 near-black
     disc, the lens's icon 22 times --tk wide, the gold arc at her own coherence under the lens's own gate, and no word. */
  await q.evaluate(()=>{loadP(PERSON('Sofia'));setTab(TAB.FIELD);S.pin=null;rdClose();render();});
  await q.waitForTimeout(1200);
  const sq=await q.evaluate(()=>{
   const b=document.getElementById('sumhello'), cs=getComputedStyle(b), r=b.getBoundingClientRect(), bw=['Top','Right','Bottom','Left'].map(k=>parseFloat(cs['border'+k+'Width']));
   const disc={l:r.left+bw[3],r:r.right-bw[1],t:r.top+bw[0],b:r.bottom-bw[2]}, ic=b.querySelector('svg.cqi'), ics=ic&&getComputedStyle(ic), ir=ic&&ic.getBoundingClientRect();
   const hm=document.getElementById('insharm').getBoundingClientRect(), rp=document.getElementById('rpanel'), rr=rp.getBoundingClientRect();
   const tk=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tk'))||1;
   const se=computeSeen(), cq=(se&&!se.unread&&se.measured>0&&isFinite(se.CQ))?Math.max(0,Math.min(100,+se.CQ)):null;
   const arc=b.querySelector('.cqi-arc'), co=b.querySelector('.cqi-co');
   /* THE WAVES ARE THE HEADSET'S, 25 December, owner: "instead of the circles that look like sound waves in the background" */
   const wv=[...document.querySelectorAll('#insharm .ihz-w')], an=()=>wv.map(e=>getComputedStyle(e).animationName).join(), live=an();
   document.body.classList.add('rm'); const calm=an(); document.body.classList.remove('rm');
   const hb=getComputedStyle(document.getElementById('insharm')), ring=getComputedStyle(rp).backgroundImage.includes('radial-gradient')||getComputedStyle(document.querySelector('#rpanel>.lsec[data-sec=you]>.lsec-hd')).backgroundImage.includes('radial-gradient');
   const pressed=(on,rm)=>{b.setAttribute('aria-pressed',on?'true':'false'); document.body.classList.toggle('rm',!!rm); const n=getComputedStyle(co).animationName; document.body.classList.remove('rm'); b.removeAttribute('aria-pressed'); return n;};
   return {box:[Math.round(r.width*10)/10,Math.round(r.height*10)/10], bw, drawn:[disc.r-disc.l,disc.b-disc.t], rad:cs.borderTopLeftRadius, bg:cs.backgroundColor,
    word:!!b.querySelector('.seaq,.seaq-g'), text:b.innerText.trim(), name:b.getAttribute('aria-label'), tipk:b.getAttribute('data-tip-k'),
    icon:!!ic&&ics.display!=='none', iw:ir&&ir.width, tk, cx:ir&&Math.abs((ir.left+ir.right)/2-(disc.l+disc.r)/2), cy:ir&&Math.abs((ir.top+ir.bottom)/2-(disc.t+disc.b)/2),
    cq, dataCq:ic&&ic.getAttribute('data-cq'), dash:arc&&arc.getAttribute('stroke-dasharray'),
    gap:disc.l-hm.right, edge:rr.right-disc.r, ring, live, calm, ends:hb.borderTopLeftRadius,
    breathe:pressed(true,false), breatheRm:pressed(true,true)};});
  ok(sq.box[0]===44&&sq.box[1]===44&&sq.bw.every(x=>x===7)&&Math.abs(sq.drawn[0]-30)<.5&&Math.abs(sq.drawn[1]-30)<.5&&sq.rad==='50%'&&sq.bg==='rgb(27, 23, 20)',
   w+': SQ1 the door is a 44 round target, a 7 clear edge all round, a 30 near-black disc, '+JSON.stringify({b:sq.box,bw:sq.bw,d:sq.drawn,r:sq.rad,bg:sq.bg}));
  ok(!sq.word&&sq.text===''&&sq.name==='SeaQ'&&sq.tipk==='SeaQ',w+': SQ2 no word and no glyph of the word, no text, its accessible name is SeaQ, '+JSON.stringify({w:sq.word,t:sq.text,n:sq.name,k:sq.tipk}));
  ok(sq.icon&&Math.abs(sq.iw-22*sq.tk)<=.5&&sq.cx<=.5&&sq.cy<=.5,w+': SQ3 the lens icon is shown, 22 times --tk wide and centred on the disc, '+JSON.stringify({w:sq.iw,tk:sq.tk,cx:sq.cx,cy:sq.cy}));
  ok(sq.cq!==null&&sq.dataCq===sq.cq.toFixed(2)&&!!sq.dash&&sq.dash.split(' ')[0]===sq.cq.toFixed(2),w+': SQ4 the arc is the lens\'s own figure, her real coherence, under the lens\'s own gate, '+JSON.stringify({cq:sq.cq,d:sq.dataCq,dash:sq.dash}));
  ok(sq.gap>=6&&sq.gap<=8&&Math.abs(sq.edge-23.5)<=1,w+': SQ5 7 right of the tone pill, its drawn right edge 23.5 inside the rail, '+JSON.stringify({gap:sq.gap,edge:sq.edge}));
  ok(!sq.ring&&sq.live==='ihzCall,ihzCall'&&sq.calm==='none,none'&&sq.ends==='15px 22px',w+': SQ6 no rings behind the panel, the headset carries the waves and is still for a calm body, the pill\'s ends are half circles, '+JSON.stringify({ring:sq.ring,live:sq.live,calm:sq.calm,ends:sq.ends}));
  ok(sq.breathe==='cqibreathe'&&sq.breatheRm==='none',w+': SQ7 the core breathes while SeaQ is live and holds still under reduced motion, '+JSON.stringify({live:sq.breathe,rm:sq.breatheRm}));
  const sq8=await q.evaluate(async()=>{
   const out={field:document.querySelector('#sumhello svg.cqi').getAttribute('data-cq')}, wait=ms=>new Promise(r=>setTimeout(r,ms));
   const read=sel=>{const b=document.querySelector(sel); if(!b)return null; const cs=getComputedStyle(b), r=b.getBoundingClientRect(), bw=parseFloat(cs.borderTopWidth), ic=b.querySelector('svg.cqi');
    return {box:[Math.round(r.width),Math.round(r.height)], drawn:Math.round(r.width-2*bw), name:b.getAttribute('aria-label'), text:b.innerText.trim(), cq:ic&&ic.getAttribute('data-cq')};};
   setTab(TAB.KNOW); await wait(900); out.kb=read('.kbx-seaq');
   setTab(TAB.RITUAL); await wait(900); out.rit=read('.r9-seaq');
   setTab(TAB.FIELD); await wait(300); return out;});
  ok(['kb','rit'].every(k=>sq8[k]&&sq8[k].box[0]===44&&sq8[k].box[1]===44&&sq8[k].drawn===30&&sq8[k].name==='SeaQ'&&sq8[k].text===''&&sq8[k].cq===sq8.field&&sq8.field!==''),
   w+': SQ8 one face everywhere, the Knowledge base and the Ritual wear the same 44 round door with the same arc and no word, '+JSON.stringify(sq8));
  await q.evaluate(()=>{loadProfile(blankProfile('x'));setTab(TAB.FIELD);render();});
  await q.waitForTimeout(800);
  const sq4b=await q.evaluate(()=>({arc:document.querySelectorAll('.cqi-arc').length, tr:document.querySelectorAll('#sumhello .cqi-tr').length, dc:(document.querySelector('#sumhello svg.cqi')||{getAttribute:()=>null}).getAttribute('data-cq')}));
  ok(sq4b.arc===0&&sq4b.tr===1&&sq4b.dc==='',w+': SQ4 with no laws read there is no arc and no figure, the track and the marks stay, '+JSON.stringify(sq4b));
  /* A CHILD EMOTION SHOWS BOTH POLES, rule 304: the pair, positive first, then the three sections, no percent */
  await q.evaluate(()=>{loadP(PERSON('Sofia'));setTab(TAB.FIELD);S.pin=null;rdClose();render();runFetterDrill(CHILD.find(c=>c.nm==='Anger'));});
  await q.waitForTimeout(900);
  const po=await q.evaluate(()=>{
   const ps=[...document.querySelectorAll('#insight .ins-nm .ins-pole')], rs=ps.map(e=>e.getBoundingClientRect());
   const names=[...document.querySelectorAll('#insight .ins-rn')].map(e=>e.textContent);
   const bad=[]; document.querySelectorAll('#insight .ins-pg').forEach(pg=>{const t=document.createTreeWalker(pg,NodeFilter.SHOW_TEXT); let n; while((n=t.nextNode()))if(/\d+%/.test(n.textContent))bad.push(n.textContent.slice(0,40));});
   return {n:ps.length, t:ps.map(e=>e.textContent), before:rs.length===2&&(rs[0].left<rs[1].left||rs[0].top<rs[1].top), names, pct:bad};});
  ok(po.n===2&&po.t.join('|')==='Calm|Anger'&&po.before,w+': POLES Anger reads Calm then Anger, the positive pole first, '+JSON.stringify({n:po.n,t:po.t,b:po.before}));
  const pgs=await q.evaluate(()=>{const o=[]; for(let i=0;i<3;i++){insPage(i); o.push([...document.querySelectorAll('#insight .ins-rn')].map(e=>e.textContent).join(','));} insPage(0); return o;});
  ok(po.names.indexOf('What it is')>=0&&pgs.join('|').indexOf('What lives at this address')>=0&&pgs.join('|').indexOf('How both poles work')>=0
   &&pgs.join('|').indexOf('What it is')<pgs.join('|').indexOf('What lives at this address')&&pgs.join('|').indexOf('What lives at this address')<pgs.join('|').indexOf('How both poles work'),
   w+': POLES the three sections read in order, What it is, What lives at this address, How both poles work, '+JSON.stringify(pgs));
  const pc=await q.evaluate(()=>{const bad=[]; for(let i=0;i<3;i++){insPage(i); document.querySelectorAll('#insight .ins-pg').forEach(pg=>{const t=document.createTreeWalker(pg,NodeFilter.SHOW_TEXT); let n; while((n=t.nextNode()))if(/\d+%/.test(n.textContent))bad.push(n.textContent.slice(0,40));});} insPage(0); return bad;});
  ok(po.pct.length===0&&pc.length===0,w+': POLES no page of a child emotion prints a percent, '+JSON.stringify(po.pct.concat(pc).slice(0,2)));
  await q.evaluate(()=>{runFetterDrill(CHILD.find(c=>c.nm==='Anticipation'));});
  await q.waitForTimeout(700);
  const an=await q.evaluate(()=>[...document.querySelectorAll('#insight .ins-nm .ins-pole')].map(e=>({t:e.textContent,n:e.getClientRects().length,ws:getComputedStyle(e).whiteSpace,dot:getComputedStyle(document.querySelector('#insight .ins-sep')).color})));
  ok(an.length===2&&an[0].t==='Presence'&&an[1].t==='Anticipation'&&an.every(x=>x.n===1&&x.ws==='nowrap'&&x.dot==='rgb(143, 136, 129)'),w+': POLES Presence \u00b7 Anticipation breaks only between the poles, each pole whole and held nowrap, the dot the quiet grey, '+JSON.stringify(an));
  ok(q.errs.length===0,w+': no page error, '+JSON.stringify(q.errs.slice(0,2)));
  await q.context().close();}

 /* PLATE: every page with an Insight panel wears the one approved plate, 21 December. Rule 284: "the
    Insight panel is the approved blue plate." Field and Body, the Compass and the Avatar had it; the
    Summary, Intake, Analytics, Achievements, Energetics and Games drew an older header (a small
    document icon, 12 px word, 52 px bar, no CQ door). Each is read at 1920 against the Field: the
    header bar's height and the word's size, the plate's own ground, the CQ door drawn as the dark
    button with its lens, and the Chain's rows laid out as the plate's grid. The Summary keeps no CQ door, by the standing ruling in
    EVERYWHERE (Source AI talks in place there, ui/sumtalk.js). */
 {const q=await open(browser,file,1920,1080);
  const rows=await q.evaluate(async()=>{
   loadP(PERSON('Lance 15')); const out={};
   /* the Summary has no rail since 1 January, so no plate to wear */
   for(const k of ['FIELD','ENERGY','COMPASS','INTAKE','ENERGETICS','ANALYTICS','ACHIEVE','QUESTIONS','GAMES']){
    /* CHANGED 21 December, owner ruling: Energetics tab hidden, tools moving to Avatar */ setTabHeld(TAB[k]); S.pin=null; rdClose(); render(); await new Promise(r=>setTimeout(r,300));
    const rp=document.getElementById('rpanel'), hd=rp.querySelector(':scope>.lsec[data-sec=you]:not(.ins-chs)>.lsec-hd');
    const sp=hd&&hd.querySelector('span'), hello=document.getElementById('sumhello'), lens=hello&&hello.querySelector('svg.cqi');
    const box=e=>{if(!e)return null; const r=e.getBoundingClientRect(); return r.width>0&&r.height>0?[Math.round(r.width),Math.round(r.height)]:null;};
    const cs=e=>e?getComputedStyle(e):null, ch=rp.querySelector('.ich-r');
    out[k]={hdH:hd?Math.round(hd.getBoundingClientRect().height):0,word:sp?cs(sp).fontSize+'|'+cs(sp).fontWeight:'',
     icon:hd?[...hd.querySelectorAll('svg')].filter(s=>box(s)).length:-1,
     door:box(hello),doorBg:cs(hello)&&cs(hello).backgroundColor,lens:box(lens),
     panel:cs(rp).display+'|'+cs(rp).height,rowGrid:ch?cs(ch).display:'',tab:document.body.className.match(/tab-[a-z]+/)[0]};}
   setTab(TAB.FIELD); render(); return out;});
  const F=rows.FIELD, bad=[];
  for(const k of Object.keys(rows)){const r=rows[k];
   if(r.hdH!==F.hdH||r.word!==F.word||r.icon!==0||(!r.door||r.doorBg!==F.doorBg||!r.lens||r.lens[0]!==F.lens[0])||r.panel!==F.panel||(r.rowGrid&&r.rowGrid!=='grid'))bad.push(k+' '+JSON.stringify(r));}
  ok(F.hdH>0&&parseFloat(F.word)>=20&&F.lens&&bad.length===0,
   '1920: PLATE every page with an Insight panel wears the approved plate, the Field is the measure, '+JSON.stringify({field:F,off:bad.slice(0,3)}));
  await q.context().close();}

 /* RULE 322 (21 December): Insight is text that describes the person. No icon, ring or image inside the reading, its
    paragraphs at 17 px, and words on Sofia from the real engine. No digits in the Field and Body readings. (The Avatar's
    reading still quotes figures, and the Compass draws station icons; both are named open, not tested here.) */
 {const q=await open(browser,file,1920,1080);
  const rd=await q.evaluate(async()=>{
   for(let i=0;i<PEOPLE.length;i++)if(/Sofia/.test(PEOPLE[i].nm)){loadP(i);break;}
   const out={}; const seen=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).display!=='none';};
   for(const k of ['FIELD','ENERGY']){ /* CHANGED 1 January 2027: the Avatar's Insight is a number, a line and a press now, held by tests/avbecoming.js */
    setTab(TAB[k]); S.pin=null; rdClose(); render();
    /* 26 December: the Field and Body panel starts blank, so the heaviest saboteur is picked first */
    if(k!=='INTAKE'){const x=insByW(computeSeen().sabs)[0]; S.pin=x; runDrill(x); render();}
    await new Promise(r=>setTimeout(r,300));
    /* 25 December: a saboteur's four beats are its reading, and the one mark in its head is the symbol he asked for that day */
    const ps=[...document.querySelectorAll('#insight .ins-p,#insight .ins2-txt p:not(.ins2-lead):not(.ins2-own)')];
    out[k]={n:ps.length,fs:[...new Set(ps.map(e=>getComputedStyle(e).fontSize))].join(','),words:ps.map(e=>e.innerText).join(' ').trim().length,
     icons:[...document.querySelectorAll('#insight svg,#insight img,#insight .ins-ring')].filter(e=>seen(e)&&!e.closest('.ins2-hd')).length,
     digits:(ps.map(e=>e.innerText).join(' ').match(/\d/g)||[]).length};}
   setTab(TAB.FIELD); render(); return out;});
  const bad322=Object.keys(rd).filter(k=>{const r=rd[k]; return r.n<1||r.fs!=='17px'||r.words<40||r.icons>0||(k!=='INTAKE'&&r.digits>0);});
  ok(bad322.length===0,'1920: READING322 the Insight reading is text only, 17px, with words on Sofia (Field and Body, no digits), '+JSON.stringify(rd));
  await q.context().close();}
}

/* ============================================================
   THE MUTANTS. Each one breaks this build in one way, by editing the built
   file, and names the check that must notice. A check that nothing notices is
   decoration, which is the standing rule for every gate here.
   ============================================================ */
const MUT=[
 ['person-card-back',"<div class=\"lsec open\" data-rail=\"right\" data-sec=\"you\" data-fixed=\"1\">",'<div class="person" id="person">Blueprint Domain</div><div class="lsec open" data-rail="right" data-sec="you" data-fixed="1">','FIRST:'],
 ['flow-section-back','<!-- FLOW, SEATS, RUNNING NOW, THE LAWS AND THE OLD FOOT','<div class="lsec" data-rail="right" data-sec="flow"><button class="lsec-hd" type="button">Flow</button><div class="lsec-bd"><div id="eshelf">x</div></div></div><!-- FLOW, SEATS, RUNNING NOW, THE LAWS AND THE OLD FOOT','AFTER:'],
 ['dots-dead','function insPage(n){\n if(!INS_OUT)return;','function insPage(n){\n return;','PAGER: the first page is current'],
 ['no-arrow-keys',"if(e.key==='ArrowRight'){e.preventDefault(); insLat(1);}","",'PAGER: the arrow keys'],
 ['no-swipe','Math.abs(dx)>40&&','Math.abs(dx)>4000&&','PAGER: a swipe left'],
 ['page-kept-across-selections',"if(out.id.key!==INS_KEY){INS_SIDE='pos'; INS_KEY=out.id.key; INS_PAGE=0; INS_SUB=0; if(!INS_GO)INS_HIST=[];}",'INS_KEY=out.id.key;','PAGER: a new selection starts'],
 ['borrowed-text-in-card',"+'<div class=\"pm-eye\">Addresses</div><div class=\"ad-rows\">'\n  +lv.slice(0,8)","+'<div class=\"pm-eye\">Made of</div><div class=\"ad-rows\">'\n  +lv.slice(0,8)",'CARD: the Selection card holds none'],
 ['decimal-in-identity',"if(obj)fig=fmtPct('chain',obj.w);","if(obj)fig=obj.w.toFixed(1)+'%';",'HEADER: one line'],
 ['decimal-in-chain',"(o?fmtPct('chain',o.w):'');","(o?o.w.toFixed(1)+'%':'');",'PERCENT:'],
 ['rail-off-the-journal','body.tab-story .lsec[data-rail="right"]:not(.st-rail):not([data-sec="sel"]):not([data-sec="you"]){display:none}','body.tab-story .lsec[data-rail="right"]:not(.st-rail):not([data-sec="sel"]){display:none}','EVERYWHERE: the rail'],
 ['chain-ignores-selection',"var pt=(pick&&pick(ps))||ps[0];","var pt=ps[ps.length-1];",'EVERYWHERE: the Chain follows'],
 ['safety-offer-kept',"if(x.ok&&ctx.safe)return {ok:false,ids:[],first:null,why:'safe'};","",'SAFETY:'],
 ['door-silent',"function runLawDrill(l){if(l){insDoor('law',l.nm);rdShell","function runLawDrill(l){if(l){rdShell",'DOORS:'],
 ['overshot-releases',"if(p.over){base.why='over';return base;}","",'OVERSHOT:'],
 ['ring-tint-first-address',"ob=patSeat(o); return ob?seatCol(ob):'var(--accent)';","ob=(leaves(o)[0]||{}).b||'Heart'; return seatCol(ob);",'TINT:'],
 ['field-bead-first-address',"r.sabs.forEach(s=>bead(s,R.sab,5.4,patBc(s)));","r.sabs.forEach(s=>bead(s,R.sab,5.4,bc(s.parts[0].b)));",'FIELD:'],
 ['field-bead-root-when-empty',"function patBc(o){var b=patSeat(o); return b?bc(b):hx(GOLD);}","function patBc(o){var b=patSeat(o); return bc(b||'Root');}",'FIELD:'],
 ['laws-lost-from-intake',"if(f.parentNode!==host)host.appendChild(f);}","}",'LAWS: and the fold'],
 ['register-dropped',"a.push({html:insSegHtml(sg),text:sg.text});});});","a.push({html:insSegHtml(sg).slice(0,0),text:sg.text});});});",'READING: longer than the old one line'],
 ['no-source-mark',"'<div class=\"ins-rg\">'+srcMark()+","'<div class=\"ins-rg\">'+",'READING: every register headed'],
 ['kind-printed-again',":'<span class=\"ins-nm\">'+esc(out.id.title)+'</span>')+'</span>'+fig",":'<span class=\"ins-nm\">'+esc(out.id.title)+'</span><span class=\"ins-kd\">'+esc(kw)+'</span>')+'</span>'+fig",'HEADER: one line'],
 ['kind-unexplained',"+(say?' tabindex=\"0\" data-tip-k=\"'+esc(kw)+'\" data-tip=\"'+esc(say)+'\"':'')+'>'","+'>'",'HEADER: the kind stands'],
 ['display-grows','html body:is(.tab-field,.tab-energy) #rpanel #insight:has(.ins-id){height:clamp(546px,calc(100vh - 474px),640px);flex:none}','html body:is(.tab-field,.tab-energy) #rpanel #insight:has(.ins-id){flex:none}','DISPLAY:'],
 ['name-cut','.ins-nm.ins-wrap{white-space:normal;text-wrap:balance}','.ins-nm{overflow:hidden;text-overflow:ellipsis}','NAMEFIT: at 390'],
 ['name-under-floor','for(var z=16;z>=14;z-=0.5)','for(var z=16;z>=9;z-=0.5)','NAMEFIT: at 390'],
 ['small-dots','html body:is(.tab-field,.tab-energy) #rpanel .ins-dot{flex:0 0 44px;width:44px;height:44px;','html body:is(.tab-field,.tab-energy) #rpanel .ins-dot{flex:0 0 14px;width:14px;height:14px;','PAGER: one dot a screen'],
 ['pager-up-and-down','html body.tab-field #rpanel .ins-trk{display:flex;','html body.tab-field #rpanel .ins-trk{display:flex;flex-direction:column;','PAGER: left and right'],
 ['pager-back-wrong-way',"var d=+b.getAttribute('data-dir'), to=f+d,","var d=+b.getAttribute('data-dir'), to=f-d,",'PAGER: on the first screen back is off'],
 ['pager-not-in-display','insPaginate(); insTrack(false); insPagerPut();','insPaginate(); insTrack(false);','DISPLAY:'],
 ['height-jumps','.ins-pg:last-child{margin-bottom:8px}','.ins-pg:last-child{margin-bottom:8px}.ins-pg:not([data-on]){display:none}html body.tab-field #rpanel #insight:has(.ins-id){height:auto!important}html body.tab-field #rpanel #insrd{flex:none!important}','DISPLAY: a fixed screen'],
 ['stack-back',"railInsight(r); railChain(r); renderBal(r);","railInsight(r); railChain(r); renderBal(r); (function(){var y=document.querySelector('[data-sec=you] .lsec-bd'); if(y&&!document.getElementById('stack'))y.insertAdjacentHTML('beforeend','<div class=\"stack\" id=\"stack\"><section class=\"stk-lv\" data-lv=\"ego\"><div class=\"stk-row\">Justification</div></section></div>');})();",'NOSTACK:'],
 ['header-folds-again',"  if(sec.hasAttribute('data-fixed'))return;\n","",'NOFOLD:'],
 ['column-stays-shut','function railShut(){ return false; }',"function railShut(){ try{return STORE.get('rcol')==='shut';}catch(e){return false;} }",'STALE:'],
 ['release-runs-blind',"IMP_PICK={}; x.ids.forEach(function(i){IMP_PICK[i]=1;});\n setTab(TAB.IMPRINTS); render();","relPick(x.ids); if(RUN.open&&typeof relBegin==='function')relBegin();",'RELEASE: it opens Imprints'],
 ['release-keeps-old-picks',"IMP_PICK={}; x.ids.forEach(","x.ids.forEach(",'RELEASE: it opens Imprints'],
 ['release-mid-panel',"if(plan.ok)\n  btn='<div class=\"ins-rel ir-rel'","if(plan.ok&&false)\n  btn='<div class=\"ins-rel ir-rel'",'RELEASE: one Release'],
 ['blank-draws-reading',"if(r.unread){INS_KEY=''; INS_HIST=[]; insFollow(null,r); host.innerHTML=''; if(slot)slot.innerHTML=''; return;}","",'BLANK:'],
 ['wave-back',"if(!sel){INS_KEY=''; INS_HIST=[]; insFollow(null,r); host.innerHTML='';","if(!sel){INS_KEY=''; INS_HIST=[]; insFollow(null,r); host.innerHTML='<div class=\"ins-wave\" role=\"img\" aria-label=\"x\"></div>';",'NONE: with nothing picked'],
 ['chain-above-card','>.ins-chs{order:1}','>.ins-chs{order:0}','ORDER: at 1600'],
/* rule 303 and rule 304, 21 December: each new check is the one that notices its own break */
 ['seaq-round-box-back','html body:is(.tab-field,.tab-energy) #rpanel #sumhello{width:44px!important;min-width:44px;padding:0!important;border-width:7px!important;\n border-radius:50%!important;justify-content:center;gap:0;margin:0 -7px 0 0!important}','html body:is(.tab-field,.tab-energy) #rpanel #sumhello{margin:0 0 0 6px!important}','SQ1'],
 ['seaq-name-back',"b.setAttribute('aria-label','SeaQ'); b.setAttribute('data-tip-k','SeaQ');\n  b.setAttribute('data-tip',busy","b.setAttribute('aria-label',busy?'Stop Source AI':'Talk to Source AI about this'); b.setAttribute('data-tip-k','Talk to Source AI');\n  b.setAttribute('data-tip',busy",'SQ2'],
 ['seaq-arc-fixed','stroke-dasharray="\'+cq.toFixed(2)+\' 100"','stroke-dasharray="75 100"','SQ4'],
 ['seaq-paint-uncalled',"if(typeof seaqIconPaint==='function')seaqIconPaint();\n",'','SQ4'],
 ['kb-seaq-word-back','data-tip="Opens Source AI, where you speak and she answers.">\'+seaqIcon()+\'</button>\';}\nfunction kbxPlayGlyph','data-tip="Opens Source AI, where you speak and she answers.">SeaQ</button>\';}\nfunction kbxPlayGlyph','SQ8'],
 ['poles-pair-backwards','pair:c0?[c0.opp,c0.nm]:null','pair:c0?[c0.nm,c0.opp]:null','POLES Anger reads Calm'],
 ['poles-nowrap-gone','#insight .ins-pair .ins-pole{white-space:nowrap}','#insight .ins-pair .ins-pole{}','POLES Presence'],
 ['harm-turns-nothing',"var st=insHarmTurn(!INSH.on), w=insHarmGate();","var st=insHarmState(), w=insHarmGate();",'HARMONIC: off on arrival'],
 ['harm-no-meaning',"if(say&&b.getAttribute('data-tip')!==say)b.setAttribute('data-tip',say);","",'HARMONIC: its own name'],
 ['harm-not-beside-talk','html body.tab-field #rpanel #sumhello{grid-column:3;','html body.tab-field #rpanel #sumhello{grid-column:1;','HARMONIC: a pill'],
 ['reading-scrolls-again','#insight .ins-rd{display:flex;overflow:hidden;padding-right:0}','#insight .ins-rd{display:flex;overflow-y:auto;padding-right:0}','LATERAL: nothing in the reading can scroll'],
 ['no-continuation',"if(fits(atoms.map(function(x){return x.html;}).join(' '))){subs[i]=1; return;}","subs[i]=1; return;",'CONT: a register whose words run past'],
 ['hook-on-every-render',"var k=sel?insSelKey(sel):'';\n if(k===INS_FKEY)return;","var k=sel?insSelKey(sel):'';",'HOOK:'],
 ['mark-refocuses',"if(typeof railChain==='function')railChain(computeSeen());\n var b=document.querySelector('[data-mk=","render();\n var b=document.querySelector('[data-mk=",'MARK: marking changes no focus'],
 ['mark-tells-the-sound',"if(INS_MARK[key])delete INS_MARK[key]; else INS_MARK[key]=1;","if(INS_MARK[key])delete INS_MARK[key]; else INS_MARK[key]=1; if(typeof insHarmFollow==='function')insHarmFollow(insSelNow(),computeSeen());",'MARK: marking changes no focus'],
 ['release-ignores-marks',"if(marks.length){\n  var x=insightReleaseSet(marks,r,ctx);","if(false){\n  var x=insightReleaseSet(marks,r,ctx);",'RELEASE: with only a part marked'],
 ['back-forgets-the-screen',"if(INS_OUT&&e.page<INS_OUT.pages.length)insSync(e.page,e.sub<(INS_SUBS[e.page]||1)?e.sub:0);","",'BACK: back through two levels'],
 ['explore-keeps-no-trail',"if(from&&!same)INS_HIST.push(from);","",'EXPLORE: a press on a part'],
 ['games-off-the-plate','tab-games) #rpanel>.lsec[data-sec=you]:not(.ins-chs)>.lsec-hd>span{font-size:20px;line-height:26px','tab-gamez) #rpanel>.lsec[data-sec=you]:not(.ins-chs)>.lsec-hd>span{font-size:20px;line-height:26px','1920: PLATE'],
 ['rail-overflows-390','.ins-rd{position:relative;outline:none;border-radius:var(--r-xs);','.ins-rd{position:relative;outline:none;border-radius:var(--r-xs);min-width:900px;','390: the rail fits'],
];

async function main(){
 const browser=await chromium.launch({executablePath:CHROME});
 try{require('./net.js').guardBrowser(browser);}catch(e){}
 if(process.env.MUTANTS){
  const src=fs.readFileSync(SRC,'utf8'); let bad=0;
  const only=process.env.MUT_ONLY?process.env.MUT_ONLY.split(','):null;
  for(const [id,a,b,want] of MUT){
   if(only&&only.indexOf(id)<0)continue;
   const n=src.split(a).length-1;
   if(n!==1){console.log('  MUTANT '+id+': the text to break appears '+n+' times, not once'); bad++; continue;}
   const f=path.join(os.tmpdir(),'insightrail-mutant-'+id+'.html');
   fs.writeFileSync(f,src.replace(a,()=>b));
   const fails=[]; let threw='';
   try{await gate(browser,f,(c,m)=>{if(!c)fails.push(m);});}catch(e){threw=String(e&&e.message||e).slice(0,100);}
   try{fs.unlinkSync(f);}catch(e){}
   const hit=fails.filter(m=>m.indexOf(want)===0||m.indexOf(want)>=0);
   console.log((hit.length?'  CAUGHT ':'  MISSED ')+id.padEnd(30)+' by '+(hit[0]||fails[0]||threw||'nothing').slice(0,90)+(fails.length>1?'  (+'+(fails.length-1)+' more)':''));
   if(!hit.length)bad++;}
  await browser.close();
  console.log('\n  '+(only?only.length:MUT.length)+' mutants, '+bad+' missed');
  process.exit(bad?1:0);}
 let P=0,F=0;
 const ok=(c,m)=>{if(c)P++; else{F++;console.log('  FAIL  '+m);}};
 try{await gate(browser,SRC,ok);}catch(e){F++;console.log('  FAIL  the gate threw: '+(e&&e.stack||e));}
 await browser.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);}
if(require.main===module)main();
module.exports={MUT,gate,SRC};
