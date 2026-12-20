const {chromium}=require('playwright');
const path=require('path');
/* the target is overridable, so the delivery build can be put through the
   same gates as the source build rather than being trusted. */
/* ?dev=1: the same flag the boot sheet's own developer button sets, so this
   gate meets the instrument at once rather than meeting the new login
   screen ui/login.js puts in front of it on every boot. */
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
/* THE BOOT IS A THREE SECOND SHEET, so every page these gates open has to be
   allowed to finish booting before anything is measured or clicked. Without
   it the gates race the boot: they wait under a second, the sheet is still
   up, and a run fails intermittently on whichever surface it happened to
   reach first. Measured once as four failures in one run of four that would
   not reproduce, which is exactly the shape of this kind of race. */
/* READY MEANS THE START UP SAID SO, 16 October. This waited on the class the
   boot sheet's fade adds and treated a miss as success, then slept a fixed
   600 ms, and on a loaded runner a reload check read a page that had not
   finished starting: CI failed "they come back after a reload" twice and
   passed it once on one commit, and "after a reload the switch is still on"
   once on another, with the code identical. It waits now on data-boot, which
   the guard writes when __bootOk runs, and a page that never gets there is a
   failure by name here, instead of passing and failing a later check about
   something else. Nothing in here counts a pass, so the gate's count is
   unchanged. */
const notReady=(p,what)=>{FAIL++;console.log('  FAIL the page was not ready: '+what+', '+p.url().replace(/^.*\//,''));};
const ready=async(p,fn,ms,what,arg)=>{try{await p.waitForFunction(fn,arg===undefined?null:arg,{timeout:ms});return true;}
 catch(e){notReady(p,what+' within '+ms+' ms');return false;}};
/* A WRITE THAT HAS LEFT THE PAGE before a reload, tests/persist.js says why */
const persisted=async(p,fn,arg,what)=>{if(!await require('./persist.js').persisted(p,fn,arg))notReady(p,what+' within 20000 ms');};
const booted=async p=>{
 if(!await ready(p,()=>document.documentElement.getAttribute('data-boot')==='ok',30000,'the start up never called __bootOk'))return;
 /* the sheet lifts on its own clock after start up; reduced motion clears it
    at once, which adds the class the same way */
 await ready(p,()=>document.body.classList.contains('booted'),15000,'the boot sheet never cleared');
 /* AND THE OPENING IS DISMISSED, because every page here goes on to test the
    instrument and a first visit meets the onboarding sheet over it. That is
    real behaviour and the gate proved it by failing four Field checks the
    moment onboarding landed, so the sheet is closed the way a person closes
    it rather than hidden. The onboarding has a block of its own below, so
    getting past it here is not the same as not testing it. */
 /* AND THE 600 MS IS KEPT, after the flag and not instead of it. Work still
    lands after __bootOk: with the settle taken out, "remembered across a
    reload" read the seat tone switch off on a record that had saved it on,
    and the walk crashed on the next wait. Until that work is named and given
    a flag of its own, the settle stays, and the flag above is what says the
    page started at all. */
 await p.waitForTimeout(600);
 await p.evaluate(()=>{ if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose(); });
 await ready(p,()=>typeof OB==='undefined'||!OB.open,4000,'the onboarding sheet did not close');
 /* AND THE FIELD'S ENTRANCE IS LET FINISH. It assembles on arrival, so for
    its first second the parts are on their way to where they belong and a
    measurement taken then measures the animation. Waited out rather than
    turned off, because it is real and a person sees it. */
 await ready(p,()=>typeof enterOver!=='function'||enterOver(),10000,'the Field entrance never finished');
 /* THE COMPASS WAS THE FIGURE HERE until 30 November, by setting
    CONE.climb false before every check. The figure is cut from the product
    (his round 2 notes) and coneOpen now sets that flag from the door, so the
    line would do nothing: the view from above that the checks below were
    about is Energetics' (TAB.ENERGETICS), and they open that door. */
};
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
require('./net.js').guardBrowser(browser);
/* BY NAME, NEVER BY POSITION. Seven checks in this file said loadP(8) and
   meant Gordon, the heaviest case in the roster. The roster grew to fifteen
   and 8 became Ana, so every one of them had been measuring the wrong person
   and three rows about the safety referral were failing for that reason. It
   is the rule this repository already carries about the tab integers, and it
   holds for every table a thing is looked up in. Defined on the context so
   every page and every navigation has it. */
/* AND IT IS EVERY PERSON IN THE ROSTER, NOT ONLY THE HEAVY ONE. GORDON() was
   added after seven checks said loadP(8) and meant Gordon, and the same defect
   was still sitting in this file seventeen times as loadP(6): six is James in
   the browser, because ui/personas.js unshifts the custom persona, so every
   index here is one past the engine's own table and one comment in this file
   said Gordon over a call that loads James. Counted off the file: 34 calls
   carried a literal index and 23 of them named somebody other than the person
   themselves, and those 23 are by name now. PERSON throws rather than returning
   a wrong row, so a roster change fails the gate instead of quietly measuring
   the wrong person.
   loadP(0) stays a literal: zero is the custom persona, which is the person's
   own identity and is what saveYou and toYou both mean by it. */
const GORDON_FN=`window.PERSON=function(nm){
 for(var i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm===nm)return i;
 throw new Error(nm+' is not in the roster any more');};
window.GORDON=function(){return window.PERSON('Gordon');};`;
/* THE LEFT COLUMN STARTS SHUT ON A DESKTOP NOW, GO in TASKS.md: "the field left
   panel starts closed." Every check in this file that reads or presses the
   column was written when it always arrived open, and against a shut column
   they measured a dial of height 0 and a CQ that swept to NaN, which is the
   check measuring nothing rather than the product failing. So a fresh store is
   seeded as a person who has opened the column once, exactly what the product
   remembers after that press, and only a store with nothing in it: a check
   that shuts it and reloads still finds it shut. A page opened on #landing is
   not seeded, so the landing state itself is measured on a real first visit,
   in the GO block below. The product never reads the hash. The seed itself
   lives in tests/seed.js, and it waits for the page's own first touch of the
   store, because a touch at document start can leave a page with a store the
   browser never connected (17 October, the seed's own comment says how). */
/* THE TIER RULING OF 1 OCTOBER put the chain, the Registers and the Character
   masks behind a plan, and every persona this file loads is a free record. The
   checks below were written against the full reading, so each page and context
   is seeded as a person who can see all of it (tests/seed.js), and the lock's
   own group near the foot of this file sets it back to nothing to measure the
   lock. Sight alone reads the seed: Billing and the tiers page still read the
   record, so those checks are unchanged. */
const {FULL_SIGHT,LCOL_SEED}=require('./seed.js');
browser.newPage=(orig=>async function(...a){
 const pg=await orig.apply(this,a);
 await pg.addInitScript(GORDON_FN);
 await pg.addInitScript(LCOL_SEED);
 await pg.addInitScript(FULL_SIGHT);
 return pg;})(browser.newPage);
browser.newContext=(orig=>async function(...a){
 const cx=await orig.apply(this,a);
 await cx.addInitScript(GORDON_FN);
 await cx.addInitScript(LCOL_SEED);
 await cx.addInitScript(FULL_SIGHT);
 return cx;})(browser.newContext);
const page=await browser.newPage({viewport:{width:1600,height:1000}});
const real=[];
page.on('pageerror',e=>real.push('PAGEERROR: '+e.message));
page.on('console',m=>{if(m.type()==='error'){const t=m.text();
 if(!/ERR_CERT_AUTHORITY_INVALID|ERR_FILE_NOT_FOUND|fonts\.googleapis/.test(t))real.push(t);}});
await page.goto(FILE,{waitUntil:'load'}); await booted(page); await page.waitForTimeout(800);

/* THE SEED WAITED FOR THE PAGE, 17 October. A seed that touches localStorage
   at document start can leave the page on a store the browser never
   connected (tests/seed.js), which failed the reload checks below on CI on
   three heads in one day. This reads the seed's own word: it says it seeded
   at the page's first touch only if the accessor was wrapped and the page,
   not the seed, was the first to ask for the store. On the seed from before
   this it is undefined and fails. */
console.log('=== the gates touch the store when the page does ===');
{const sd=await page.evaluate(()=>[window.__lcolSeed,localStorage.getItem('lcol')]);
 ok(sd[0]==='seeded at first touch'&&sd[1]==='open',
  'the left column seed waited for the page\'s own first touch of the store, and seeded it, '+JSON.stringify(sd));}

console.log('\n=== figure fallback ===');
await page.evaluate(()=>setTab(TAB.ENERGY)); await page.waitForTimeout(400);
const fig=await page.evaluate(()=>({
 raster:document.querySelectorAll('#emap image.pm-art').length,
 vector:document.querySelectorAll('#emap g.pm-vec path').length,
 vecColor:(()=>{const v=document.querySelector('#emap .pm-vec');
  return v?getComputedStyle(v).color:'none'})(),
 seats:document.querySelectorAll('#emap circle.pm-seat').length}));
/* one outline in each of the Body's two panels, the Front's and the Back's, where the one svg held both before */
ok(fig.vector===2,'vector figure renders when raster is absent, one outline in each panel, got '+fig.vector);
ok(fig.vecColor!=='none'&&fig.vecColor!=='rgba(0, 0, 0, 0)','vector stroke colour resolves, got '+fig.vecColor);
ok(fig.seats===7,'7 seats drawn, got '+fig.seats);
console.log(' ',JSON.stringify(fig));

console.log('\n=== the energy layers, every persona ===');
/* CHANGED 28 SEPTEMBER, and changed rather than cut: masks was a layer here
   and is not one any more. He ruled them off every sub menu and onto the
   figure, CH in TASKS.md, so they are held below on the map, where they went. */
const layers=['bands','sab','cx','hyper','pain','nerves'];
const people=await page.evaluate(()=>PEOPLE.map(p=>p.nm));
for(const nm of people){
 const i=people.indexOf(nm);
 await page.evaluate(n=>loadP(n),i); await page.waitForTimeout(90);
 await page.evaluate(()=>setTab(TAB.ENERGY)); await page.waitForTimeout(90);
 let line=[];
 for(const L of layers){
  const res=await page.evaluate(l=>{PMLAYER=l;render();
   const svg=document.querySelector('#emap svg.pm-svg');
   /* THE ENERGY SHELF LEFT THE RIGHT RAIL, 18 November, with Flow, Running now
      and the Laws: "Everything beneath selection... it's all repeat." This
      asserted #eshelf held more than 40 characters on Body for every person
      and every layer, 96 times. It asserts that the repeat blocks are gone
      from the rail on every one of them instead, so the count is unchanged
      and what it holds is the new ruling. */
   const gone=!document.getElementById('eshelf')&&!document.getElementById('run')&&!document.getElementById('fire')
    &&!document.querySelector('#rpanel [data-sec="flow"],#rpanel [data-sec="running"],#rpanel [data-sec="laws"]');
   return {nodes:svg?svg.childElementCount:0,gone:gone};},L);
  ok(res.nodes>5,nm+'/'+L+': svg empty');
  ok(res.gone,nm+'/'+L+': Flow, Seats, Running now and the Laws are not on the rail');
  line.push(L+':'+res.nodes);}
 console.log(' ',nm.padEnd(8),line.join('  '));}

/* ---------------------------------------------------------------------------
   THE SIX MASKS ARE PIXELS ON THE FIGURE, NOT A LAYER.

   CH in TASKS.md, his words: "little pixelated dots start to fill in of
   which one is associated with child, preteen, teen, etc. I don't want that
   overlay on a sub menu, I want it on an overlay in that panel." They were a
   ring band on the Field and a layer in the Body's row. Held here: no switch
   anywhere names them, all six stand on the map's figure, and a press opens
   the mask's drill, which is the Field's DY fix carried to where the masks
   went.

   CHANGED 28 SEPTEMBER, and changed rather than cut: this held "each lights
   its own weight in dots" on Gordon, round(w/10 x places). KW in TASKS.md,
   his words: "each pixel represents a story and each cluster represents a
   saboteur that makes up the shadow for the child." So a lit pixel is held to
   one committed story now and a block to one saboteur, each checked against
   the entries re-parsed here by parseStory, not against the function that
   draws them. Gordon is a worked example with no stories, so on Gordon the
   right count is zero everywhere, and that is asserted rather than skipped;
   the stories are committed through the Story tab on a person's own profile,
   on a page of their own so no later check finds them. */
/* THE CHARACTER PAGE'S OWN PROBE, installed on every page that measures it.
   The page is one canvas drawn by ui/chcloud.js, so what it draws is read as
   paint and never off a bounding box: a shot is a settled frame, every ease
   finished (snap), at a fixed moment past the opening, with every point drawn
   and the colour field rebuilt (setQ(0), manual), so two shots of the same
   state are the same pixels. Measured: two shots in a row differ in 0 pixels.
   Without the fixed quality the governor's stride drew alternate halves of the
   cloud on alternate frames and two shots of one state differed by about four
   hundred pixels, which is the probe measuring its own frame count.

   AND THE TRACE'S OWN EASE IS FINISHED, which snap() leaves alone. Close
   trace sets the stop of the turn easing back to nothing over a few frames,
   and a tab switch inside those frames stops the loop with it part way, .26
   to .33 measured, so the next shots each turned the field by a different
   amount: James drawn twice, a page apart, measured 31,120 and then 32,999
   pixels apart from himself on two full runs (2 October), the probe
   measuring when it was called. Reproduced on its own page (trace, Close
   trace, Body, then James, Derek, James) at 45,551 apart, and 0 apart with
   the ease finished for the shot.

   The phases are started fresh as well, as a guard and not as the fix: the
   turn, the orbits, the flow and the breath are each a phase Scene.acc keeps
   counting from the last frame when that frame was under half a second ago,
   so a phase whose rate was still easing carries that history. Emptied for
   the shot, every phase is its rate times 3.2. Measured on its own it moved
   nothing in the cases tried, and it is cheap.

   The clock, the phases, the quality and the manual flag are put back after,
   so the live loop carries on as it was. A pixel counts as changed past 8 in
   luminance and as lit past 40. */
const CH_HELP=`window.__chShot=function(){var sc=CHV.sc,cv=sc.cv,q=sc.q,m=sc.manual,t=sc.t,am=sc.accm,ts=sc.ts;
 sc.snap();sc.setQ(0);sc.manual=true;sc.t=3.2;sc.accm={};sc.ts=sc.tsT;sc.render();
 var d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;sc.manual=m;sc.setQ(q);sc.t=t;sc.accm=am;sc.ts=ts;return d;};
window.__chL=function(a,i){return .2126*a[i]+.7152*a[i+1]+.0722*a[i+2];};
window.__chDiff=function(a,b){var n=0;for(var i=0;i<a.length;i+=4)if(Math.abs(__chL(a,i)-__chL(b,i))>8)n++;return n;};
window.__chLit=function(a){var n=0;for(var i=0;i<a.length;i+=4)if(__chL(a,i)>40)n++;return n;};`;
console.log('\n=== the six masks, as pixels on the figure ===');
{
 const was=await page.evaluate(()=>PMLAYER);
 const frames=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 await page.evaluate(()=>{loadP(PERSON('Gordon'));setTab(TAB.ENERGY);PMLAYER='map';render();});
 await frames(); await page.waitForTimeout(300);
 const m=await page.evaluate(()=>{const r=compute();
  return {row:[...document.querySelectorAll('#lbar [data-pml]')].map(b=>b.getAttribute('data-pml')),
   bar:[...document.querySelectorAll('#fbar [data-fb]')].map(b=>b.getAttribute('data-fb')),
   hits:[...new Set([...document.querySelectorAll('#bmsv [data-bmmask]')].map(h=>h.getAttribute('data-bmmask')))],
   want:MASKS_READ.map(x=>x.nm),ents:((CURP&&CURP.story&&CURP.story.entries)||[]).length,
   lit:BMG.masks.map(k=>({nm:k.nm,n:bmMaskLit(k,r),of:k.sl.length}))};});
 /* CHANGED 28 SEPTEMBER: this held a row with no Masks in it, and now there
    is no row. KV, his words: "I no longer need the secondary navigation of
    saboteurs, complexes, hypercomplexes, masks". The masks are a circle in
    the map's upper left, held in the block after this one. */
 ok(m.row.length===0,'the Body has no layer row, so no Masks layer in one, got '+m.row.join(','));
 ok(m.bar.length>0&&m.bar.indexOf('masks')<0,'and the glass bar no Masks switch, got '+m.bar.join(','));
 ok(m.hits.slice().sort().join()===m.want.slice().sort().join(),'every read mask stands on the figure, got '+m.hits.join(','));
 ok(m.lit.every(x=>x.of>=20),'each patch has room for twenty stories or more, '+m.lit.map(x=>x.nm+' '+x.of).join(', '));
 /* CHANGED IN ROUND QD. This held that Gordon, a worked example, had no
    stories and so lit nothing. Every example now opens with its journal in
    its record (engine/exdepth.js), so his masks light from his own entries
    and from nothing else. The empty case, no story and no pixel, is held on
    the person's own blank profile just below, before anything is committed. */
 const gH=await page.evaluate(()=>(EXDEPTH_HIST.Gordon.e||[]).length);
 ok(m.ents===gH&&gH>0&&m.lit.some(x=>x.n>0),'Gordon\'s masks light from his own journal, '
  +m.ents+' entries of '+gH+', '+m.lit.map(x=>x.nm+' '+x.n).join(', '));

 /* the person's own profile, with stories committed the way a person does */
 const sp=await browser.newPage({viewport:{width:1600,height:1000}});
 const spErr=[];sp.on('pageerror',e=>spErr.push(e.message));
 await sp.goto(FILE,{waitUntil:'load'}); await booted(sp);
 /* no story, no pixel: the own profile before its first commit */
 await sp.evaluate(()=>{loadP(0);setTab(TAB.ENERGY);PMLAYER='map';render();});
 await sp.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 await sp.waitForTimeout(300);
 const none=await sp.evaluate(()=>{const r=compute();
  return {ents:((CURP&&CURP.story&&CURP.story.entries)||[]).length,lit:BMG.masks.map(k=>({nm:k.nm,n:bmMaskLit(k,r)}))};});
 ok(none.ents===0&&none.lit.every(x=>x.n===0),'a profile with no stories lights no mask, '
  +none.ents+' entries, '+none.lit.map(x=>x.nm+' '+x.n).join(', '));
 /* THE JOURNAL IS VOICE ONLY NOW, round of 29 October: there is no reply
    box to fill and send any more, only srcTurnCommit, the one door a turn
    lands through whether it is typed or spoken (see the ruling at stMic
    in ui/storyui.js). #stapply still finishes the entry; only how the
    words reach ST_TEXT changed. */
 const commit=async t=>{
  /* Reflect, 4 December: Commit left the Story tab's conversation */
  await sp.evaluate(t=>{loadP(0);setTab(TAB.REFLECT);stRender();srcTurnCommit(t);},t);
  await sp.waitForTimeout(60);
  await sp.evaluate(()=>{const b=document.getElementById('stapply');if(b&&!b.disabled)b.click();});
  await sp.waitForTimeout(60);};
 for(const t of ['My chest is tight in every meeting and I have told no one.',
  'My stomach knots when my father calls. I was always afraid of him as a kid.',
  'I could not speak up when my boss took credit for my work. My throat closed.',
  'I am ashamed of my body and I hide it from my partner.',
  'I swallow my anger at work and smile, then I cannot sleep.',
  'I am terrified of being poor and homeless, I never feel safe.',
  'I always need to be in control and I panic when plans change.',
  'I drink too much on weekends to forget how lonely I am.',
  'I scream at my kids and then feel guilty all night.',
  'I feel disgusted with myself after I eat.'])await commit(t);
 await sp.evaluate(()=>{setTab(TAB.ENERGY);PMLAYER='map';render();});
 await sp.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 await sp.waitForTimeout(400);
 /* AND THE CANVAS HAS PAINTED THEM, 16 October. A fixed 400 ms read the
    canvas mid paint on a loaded machine: four busy loops on four cores made
    "the pixels reach the canvas" read Child 1/5 in two runs of sixteen. This
    waits, up to 8 s, for the same measure the check below takes; a canvas
    that never gets there still fails it below, with its numbers. */
 await sp.waitForFunction(()=>{const r=compute(),cx=BM.cv.getContext('2d');
  return BMG.masks.every(k=>{const px=bmMaskRead(k,r).px; let bone=0;
   px.forEach(x=>{const s=bmW2S(x.p.x,x.p.y),d=cx.getImageData(Math.round(s[0]*BM.dpr),Math.round(s[1]*BM.dpr),1,1).data;
    if(d[0]>90&&d[0]>=d[2]+12)bone++;});
   return bone>=px.length*0.5;});},null,{timeout:8000,polling:200}).catch(()=>{});
 /* EVERYTHING EXPECTED IS WORKED OUT HERE FROM THE ENTRIES THEMSELVES:
    which stories landed under each mask at an address still carrying, which
    saboteurs in r.sabs each of those touches, and the heaviest of them. */
 const own=await sp.evaluate(()=>{const r=compute(),cx=BM.cv.getContext('2d'),E=CURP.story.entries;
  const land=E.map(e=>parseStory(e.text).imprints.map(x=>x.node));
  return {ents:E.length,masks:BMG.masks.map(k=>{
   const rd=bmMaskRead(k,r), under={};
   land.forEach((ids,ei)=>{const mine=ids.filter(i=>BY[i]&&k.m.b.indexOf(BY[i].b)>=0&&BY[i].sq>=1);
    if(mine.length)under[ei]=mine;});
   const want=Object.keys(under).length;
   const bad=[];
   rd.px.forEach(x=>{const ids=under[x.s.ei];
    if(!ids){bad.push('story '+x.s.ei+' is not under '+k.nm);return;}
    const touch=r.sabs.filter(o=>o.parts.some(n=>ids.indexOf(n.i)>=0));
    if(x.c<0){if(touch.length)bad.push('story '+x.s.ei+' drawn loose but '+touch[0].nm+' is built on it');return;}
    if(!touch.length||touch[0].nm!==rd.cl[x.c].nm)
     bad.push('story '+x.s.ei+' in '+rd.cl[x.c].nm+', heaviest touching is '+(touch[0]||{nm:'none'}).nm);});
   /* the shape: a block's pixels touch each other side on, nothing of one
      block touches another block or a loose pixel, and no two loose pixels
      touch side on */
   const at={};rd.px.forEach(x=>{at[x.p.i+','+x.p.j]=x.c;});
   const nb=(x,d)=>at[(x.p.i+d[0])+','+(x.p.j+d[1])];
   const side=[[1,0],[-1,0],[0,1],[0,-1]], all8=side.concat([[1,1],[1,-1],[-1,1],[-1,-1]]);
   rd.px.forEach(x=>{
    if(x.c>=0&&rd.cl[x.c].n>1&&!side.some(d=>nb(x,d)===x.c))bad.push(k.nm+' block '+x.c+' has a pixel on its own');
    all8.forEach(d=>{const o=nb(x,d);if(o!==undefined&&o!==x.c&&(x.c>=0||o>=0))bad.push(k.nm+' '+x.c+' touches '+o);});
    if(x.c<0&&side.some(d=>nb(x,d)===-1))bad.push(k.nm+' two loose pixels touch');});
   /* the drawn pixels reach the canvas: bone, warm over cool */
   let bone=0;rd.px.forEach(x=>{const s=bmW2S(x.p.x,x.p.y),d=cx.getImageData(Math.round(s[0]*BM.dpr),Math.round(s[1]*BM.dpr),1,1).data;
    if(d[0]>90&&d[0]>=d[2]+12)bone++;});
   const say=[...BM.sv.querySelectorAll('[data-bmmask="'+k.nm+'"] title')].map(t=>t.textContent);
   return {nm:k.nm,want:want,n:rd.px.length,over:rd.over,cl:rd.cl.map(c=>c.nm+' '+c.n),loose:rd.loose,
    bad:bad,bone:bone,blocks:say.length-1,say:say[0]||''};})};});
 ok(own.ents>=8,'the stories committed on the person\'s own profile, '+own.ents+' entries');
 ok(own.masks.every(x=>x.n+x.over===x.want),'each mask lights one pixel per story held under it, '
  +own.masks.map(x=>x.nm+' '+x.n+'+'+x.over+' of '+x.want).join(', '));
 ok(own.masks.filter(x=>x.n>0).length>=3,'and the stories reach three masks or more, '+own.masks.filter(x=>x.n>0).map(x=>x.nm).join(','));
 ok(own.masks.some(x=>x.cl.length>0),'at least one story is part of a saboteur, '+own.masks.map(x=>x.nm+' ['+x.cl.join('; ')+']').join(' '));
 const bad=[].concat(...own.masks.map(x=>x.bad));
 ok(bad.length===0,'each pixel sits under the heaviest saboteur built on its addresses, blocks whole and apart, '
  +(bad.slice(0,4).join('; ')||'none wrong'));
 ok(own.masks.every(x=>x.bone>=x.n*0.5),'and the pixels reach the canvas, '+own.masks.map(x=>x.nm+' '+x.bone+'/'+x.n).join(', '));
 ok(own.masks.every(x=>x.blocks===x.cl.length),'one named target per saboteur block, '+own.masks.map(x=>x.nm+' '+x.blocks).join(', '));
 ok(own.masks.every(x=>x.want?new RegExp(x.want+' stor').test(x.say):/Nothing written/.test(x.say)),
  'each mask says how many stories it holds, '+own.masks.map(x=>x.say.split('. ').slice(2).join('. ')).join(' | '));
 /* live: one more story, into the pelvis, and the Child mask gains its pixel */
 const lv0=await sp.evaluate(()=>{const k=BMG.masks.find(x=>x.nm==='Child');return bmMaskLit(k,compute());});
 const newT='I am scared I will lose my home and I never feel safe at night.';
 await commit(newT);
 await sp.evaluate(()=>{setTab(TAB.ENERGY);PMLAYER='map';render();});
 const live=await sp.evaluate(async t=>{const k=BMG.masks.find(x=>x.nm==='Child'),r=compute();
  const into=parseStory(t).imprints.some(x=>BY[x.node]&&k.m.b.indexOf(BY[x.node].b)>=0&&BY[x.node].sq>=1);
  const b1=bmMaskLit(k,r), t0=performance.now();
  /* waited on the drawn count reaching the reading, not on a guess at how
     long a frame takes; three seconds is the ceiling, not the expectation */
  while(k.shown!==b1&&performance.now()-t0<3000)await new Promise(q=>requestAnimationFrame(q));
  return {into:into,b1:b1,shown:k.shown,ms:Math.round(performance.now()-t0)};},newT);
 ok(live.into&&live.b1===lv0+1&&live.shown===live.b1,'a story written into the pelvis is one more Child pixel, '
  +lv0+' to '+live.b1+', drawn '+live.shown+' in '+live.ms+'ms'+(live.into?'':', and the story did not land there'));
 /* THE CHARACTER PAGE, FIFTH BUILD, rounds ON to OW and PE (ui/character.js
    and ui/chcloud.js over engine/charfield.js). The door keeps integer 11 and
    host #masksview. Everything below is held against what that page actually
    is: one canvas in #chpstage with the five read masks upper left and four
    toggles upper right and no text in the centre, and every word the page says
    in the right rail's own section, #charrail.

    REWRITTEN 2 OCTOBER, round PZ, and rewritten rather than patched: the
    fourth build's grids, the Dark and Light switch, the weave and the pixel
    hover are gone, and chRead, CHV.face, CHV.weave and CHV.opened with them.
    This block crashed on chRead and reported nothing at all about the page that
    replaced it, which is a gate measuring a page that no longer exists.

    What is worked out here and not read off the function that draws it: the
    leading pattern is the largest of S.charge over CHILD; the trace's leaks are
    seats in order of seatField's mean charge, since a seat's leak only rises
    with it; the address the trace card names sits at the traced seat and its
    charge is addrField's; the story it quotes is one of this person's own
    entries; the hover names addrField's own address and charge. */
 await sp.evaluate(CH_HELP);
 const mv=await sp.evaluate(async()=>{
  const pressed=()=>[...document.querySelectorAll('#bmov [data-bmov][aria-pressed="true"]')].map(x=>x.getAttribute('data-bmov')).join(',');
  const before={on:pressed(),mode:BM.mode};
  const fr=()=>new Promise(q=>requestAnimationFrame(()=>requestAnimationFrame(q)));
  /* HELD OFF THE BAR, 17 November: "we want to hide character for now". The
     door is gone and the page is still a page, opened the way Games is, by
     setTab, so everything below still holds the page itself. */
  const btn=document.querySelector('.tabtop[data-tabk="'+TAB.MASKS+'"]');
  setTab(TAB.MASKS); render(); await fr();
  const host=document.getElementById('masksview'), stage=host.querySelector('#chpstage'), rail=document.getElementById('charrail');
  const cvs=stage?[...stage.querySelectorAll('canvas')]:[];
  const mk=()=>[...host.querySelectorAll('[data-chmask]')];
  const out={tab:S.tab===TAB.MASKS,sec:SECOF(TAB.MASKS),door:!!btn,label:TABOF(TAB.MASKS).nm,held:TABEXTRA[TAB.MASKS]&&TABEXTRA[TAB.MASKS].held,
   onBar:tabOnBar(TAB.MASKS),inDef:TABDEF.some(t=>t.k===TAB.MASKS),
   figure:!!(BM.cv&&host.contains(BM.cv)),emapFig:!!(BM.cv&&document.getElementById('emap').contains(BM.cv)),
   canvases:cvs.length,mine:!!(CHV.sc&&cvs[0]===CHV.sc.cv),role:cvs[0]&&cvs[0].getAttribute('role'),cvLabel:(cvs[0]&&cvs[0].getAttribute('aria-label'))||'',
   roster:MASKS_READ.map(m=>m.nm).join(),
   masks:mk().map(b=>({nm:b.getAttribute('data-chmask'),say:maskSay(b.getAttribute('data-chmask')),label:b.getAttribute('aria-label')||'',on:b.getAttribute('aria-pressed')})),
   ovs:[...host.querySelectorAll('[data-chov]')].map(b=>b.getAttribute('data-chov')+':'+b.getAttribute('aria-pressed')).join(),
   stageText:(stage?stage.textContent:'x').trim(),
   railShown:(()=>{const s=document.querySelector('.lsec.ch-rail');return !!s&&getComputedStyle(s).display!=='none'&&!!rail&&rail.textContent.length>0;})(),
   unread:compute().unread};
  /* THE CANVAS DRAWS: a settled frame, its lit pixels against its area */
  const sh=__chShot(); out.lit=__chLit(sh); out.px=sh.length/4;
  /* THE LEADING PATTERN, the largest of S.charge, first of a tie as CHILD lists them */
  let li=0; CHILD.forEach((c,i)=>{if((+S.charge[c.nm]||0)>(+S.charge[CHILD[li].nm]||0))li=i;});
  const lead=rail.querySelector('.chr-lead');
  out.lead={want:CHILD[li].nm,fig:fmtPct('charge',+S.charge[CHILD[li].nm]||0),got:lead?lead.textContent:''};
  /* TRACE. The toggle opens the card on the heaviest leak. */
  const SF=seatField(), byMean=SF.map((s,k)=>k).sort((a,b)=>SF[b].mean-SF[a].mean||a-b);
  const trace=host.querySelector('[data-chov="trace"]');
  trace.click(); await fr();
  let card=rail.querySelector('.chr-trace');
  const tabs=card?[...card.querySelectorAll('.chr-tabs [data-chtrace]')]:[];
  const ct=card?card.textContent:'', am=/Address (\d+)/.exec(ct), cm=/Charge ([\d.]+%?|–)/.exec(ct);
  const N=am?+am[1]:-1, af=addrField().filter(a=>a.i===N)[0];
  const q=card&&card.querySelector('.chr-q'), qt=q?q.textContent.replace(/^“|”$/g,'').replace(/\.\.\.$/,''):'';
  out.trace={pressed:trace.getAttribute('aria-pressed'),tracing:host.classList.contains('chp-tracing'),card:!!card,sel:CHV.sel,
   tabs:tabs.map(b=>+b.getAttribute('data-chtrace')),on:tabs.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>+b.getAttribute('data-chtrace')),
   names:tabs.map(b=>b.textContent.trim()),seats:tabs.map(b=>BANDS[+b.getAttribute('data-chtrace')]),byMean:byMean,meanSeats:byMean.map(k=>BANDS[k]),
   topSh:charSmooth(CHAR_SEAT_LO,CHAR_SEAT_FULL,SF[byMean[0]].mean),
   addr:{N:N,seat:BY[N]?BY[N].b:null,want:BANDS[CHV.sel],field:af?af.field:null,got:cm?cm[1]:null,charge:af?fmtPct('weight',af.sq):null},
   story:{q:qt,own:!!qt&&CURP.story.entries.some(e=>String(e.text).indexOf(qt)===0)}};
  /* Close trace puts all of it down */
  const tc=document.getElementById('chtc'); if(tc)tc.click(); await fr();
  out.closed={card:!!rail.querySelector('.chr-trace'),pressed:trace.getAttribute('aria-pressed'),tracing:host.classList.contains('chp-tracing'),sel:CHV.sel};
  /* THE HOVER. A real pointermove on the canvas, aimed at the drawn place of
     the most charged address the last frame put down, the same list the
     handler's own hit test reads. Rendered first in this same task, so no
     frame moves the points between the aim and the event. */
  const sc=CHV.sc, cv=sc.cv; sc.render();
  const rc=cv.getBoundingClientRect(), ap=sc.AP.slice().sort((a,b)=>sc.achT[b[2]]-sc.achT[a[2]])[0];
  cv.dispatchEvent(new PointerEvent('pointermove',{clientX:rc.left+ap[0],clientY:rc.top+ap[1],pointerType:'mouse',bubbles:true}));
  const hf=addrField()[ap[2]], hl=document.getElementById('chhover');
  out.hover={name:hf.name,charge:fmtPct('weight',hf.sq),txt:hl?hl.textContent:''};
  cv.dispatchEvent(new PointerEvent('pointerleave',{pointerType:'mouse',bubbles:true}));
  out.hover.off=hl?hl.textContent:'';
  /* READ THIS MASK opens its summary in Selection */
  const m0=CHV.pick, rd=document.getElementById('chread'); if(rd)rd.click(); await fr();
  const d=document.getElementById('rdrill');
  out.drill={pick:m0,shown:d.style.display!=='none',t:d.textContent};
  rdClose();
  setTab(TAB.ENERGY); render(); await fr();
  out.back={on:pressed(),mode:BM.mode,views:bmViews().join(','),
   orbs:document.querySelectorAll('#bmov .fb-b .fb-orb').length,orbsWant:BMOV.reduce((a,g)=>a+g.ls.length,0),regs:!!document.getElementById('bmregs'),
   fig:!!(BM.cv&&document.getElementById('emap').contains(BM.cv)),chp:!!host.querySelector('.chp')};
  out.before=before;
  /* the figure is the person's: two reference people, one mask, two drawings */
  const fig=async nm=>{loadP(PERSON(nm));setTab(TAB.MASKS);render();await fr();
   host.querySelector('[data-chmask="Child"]').click();await fr();return __chShot();};
  const ja=await fig('James'), de=await fig('Derek'), ja2=await fig('James');
  out.people={d:__chDiff(ja,de),same:__chDiff(ja,ja2)};
  return out;});
 ok(mv.tab&&mv.label==='Character'&&!mv.door&&!mv.inDef&&!mv.onBar&&mv.sec===null&&mv.held==='play',
  '17 November: Character is held off the bar, integer 11 still opens it, no door, no section, held for Play, '+JSON.stringify({door:mv.door,sec:mv.sec,held:mv.held,label:mv.label}));
 ok(!mv.figure&&mv.emapFig,'the Body\'s figure never comes to the Character page and stays in the Body\'s host');
 ok(mv.canvases===1&&mv.mine&&mv.role==='img'&&mv.cvLabel.length>20,
  'the stage is one canvas, the scene\'s own, named to a screen reader, '+JSON.stringify({n:mv.canvases,mine:mv.mine,role:mv.role}));
 ok(mv.stageText==='','round PE: the centre carries no text, got '+JSON.stringify(mv.stageText.slice(0,60)));
 ok(mv.railShown,'and the page\'s words are in the right rail\'s own section, which is shown');
 ok(!mv.unread&&mv.lit>mv.px*0.05,'the canvas draws this person: '+mv.lit+' lit pixels of '+mv.px+', the floor is a twentieth');
 ok(mv.masks.map(c=>c.nm).join()===mv.roster&&mv.masks.every(c=>c.label.indexOf(c.say+' mask')===0),
  /* named by the name a person reads, maskSay: AVF-40, 11 December, reads
     Ideological as Believer while data-chmask keeps the row's nm */
  'every read mask is a button in the roster\'s order, each named for a screen reader, '+mv.masks.map(c=>c.nm).join(','));
 ok(mv.masks.filter(c=>c.on==='true').map(c=>c.nm).join()==='Child'&&mv.masks.every(c=>c.on==='true'||c.on==='false'),
  'MX: a first visit opens on Child, the one mask pressed, '+mv.masks.map(c=>c.nm+' '+c.on).join(', '));
 ok(mv.ovs==='cloud:true,torus:true,heat:false,trace:false',
  'round PE: the four toggles, point cloud and torus on, heat map off and trace not tracing, '+mv.ovs);
 ok(mv.lead.got.indexOf(mv.lead.want)>=0&&mv.lead.got.indexOf(mv.lead.fig)>=0,
  'the leading pattern is the largest charge, '+mv.lead.want+' '+mv.lead.fig+', got '+JSON.stringify(mv.lead.got));
 const T=mv.trace;
 ok(T.pressed==='true'&&T.tracing&&T.card,'pressing trace opens the trace card and marks the stage tracing, '+JSON.stringify({p:T.pressed,t:T.tracing,c:T.card}));
 ok(T.topSh<.25||T.tabs.length>0,'a seat closed past a quarter is always a leak, heaviest seat at '+T.topSh.toFixed(2)+', '+T.tabs.length+' listed');
 ok(T.tabs.length>0&&T.tabs.length<=3&&T.tabs.join()===T.byMean.slice(0,T.tabs.length).join(),
  'the leaks it lists are the heaviest seats by their own mean charge, heaviest first, at most three, '+T.seats.join(',')+' against '+T.meanSeats.slice(0,3).join(','));
 ok(T.on.join()===String(T.tabs[0])&&T.sel===T.tabs[0]&&T.names.every((n,i)=>n.toLowerCase()===T.seats[i].toLowerCase()),
  'the first press traces the heaviest, its tab the one pressed, each tab named for its seat, '+T.names.join(','));
 ok(T.addr.N>=0&&T.addr.seat===T.addr.want&&T.addr.field===false&&T.addr.got!==null&&T.addr.got===T.addr.charge,
  'the card names a real address at the traced seat with its own charge, '+JSON.stringify(T.addr));
 ok(T.story.own,'and the story it quotes is one of this person\'s own entries, '+JSON.stringify(T.story.q.slice(0,60)));
 ok(!mv.closed.card&&mv.closed.pressed==='false'&&!mv.closed.tracing&&mv.closed.sel===-1,'Close trace puts the card, the toggle and the stage down, '+JSON.stringify(mv.closed));
 ok(mv.hover.txt.indexOf(mv.hover.name)===0&&mv.hover.txt.indexOf('Charge '+mv.hover.charge+'.')>=0,
  'a hovered point names its own address and charge, '+JSON.stringify(mv.hover));
 ok(mv.hover.off==='\u2013','and leaving the canvas puts the line back, '+mv.hover.off);
 ok(mv.drill.shown&&mv.drill.t.indexOf(mv.drill.pick)>=0&&/Worn over the/.test(mv.drill.t)&&/Carrying the most/.test(mv.drill.t),
  'Read this mask opens '+mv.drill.pick+'\'s summary in Selection, '+mv.drill.t.slice(0,60));
 ok(mv.back.on===mv.before.on&&mv.back.mode===mv.before.mode&&mv.back.views==='0,1'&&mv.back.orbs===mv.back.orbsWant&&mv.back.regs&&mv.back.fig&&mv.back.chp,
  'and the Body gets back all it had: '+mv.back.on+', '+mv.back.mode+', views '+mv.back.views+', '+mv.back.orbs+' circles');
 ok(mv.people.same===0&&mv.people.d>2000,'the figure is the person\'s: one mask, James against Derek, '+mv.people.d+' pixels apart, James twice '+mv.people.same);
 console.log('  Character: '+mv.lit+' lit, lead '+mv.lead.want+', trace '+T.seats.join('>')+' address '+T.addr.N+', hover '+mv.hover.name+', people '+mv.people.d);
 /* AND A STRANGER, on a fresh page with a fresh store. Unread, so the panel
    says so and leads with nothing (the house silence on r.unread, 5dcb45d:
    it printed "Leading pattern, Fear 0.0" in Fear's red). The field is dark:
    the torus draws nothing at all at no coherence, measured as paint with it
    on against it off. With the old floor two or three broken meridians draped
    the blank figure like a cape, which is the regression this holds, and the
    same probe on James, lit, is the case that proves it can see a torus.
    Then the overlays are set and the page reloaded, which is the only honest
    way to say a preference is kept. */
 {const bp=await (await browser.newContext({viewport:{width:1600,height:1000}})).newPage(); /* a context of its own, so persisted() can open a second page in it */
  const bpErr=[];bp.on('pageerror',e=>bpErr.push(e.message));
  await bp.goto(FILE,{waitUntil:'load'}); await booted(bp); await bp.evaluate(CH_HELP);
  const ovs=()=>bp.evaluate(()=>[...document.querySelectorAll('#masksview [data-chov]')].map(b=>b.getAttribute('data-chov')+':'+b.getAttribute('aria-pressed')).join());
  const bl=await bp.evaluate(async()=>{
   const fr=()=>new Promise(q=>requestAnimationFrame(()=>requestAnimationFrame(q)));
   loadP(0); setTab(TAB.MASKS); render(); await fr();
   const host=document.getElementById('masksview'), rail=document.getElementById('charrail'), sc=CHV.sc;
   const row=[...rail.querySelectorAll('.chr-row')].filter(x=>/Coherence/.test(x.textContent))[0];
   const o={unread:compute().unread,txt:rail.textContent,lead:!!rail.querySelector('.chr-lead'),
    coh:row?row.querySelector('b').textContent:null,chov:STORE.get('chov'),
    on:[...host.querySelectorAll('[data-chmask][aria-pressed="true"]')].map(b=>b.getAttribute('data-chmask')).join()};
   const cape=()=>{const was=sc.ov.torus;sc.ov.torus=true;const a=__chShot();sc.ov.torus=false;const b=__chShot();sc.ov.torus=was;return {d:__chDiff(a,b),lit:__chLit(a),px:a.length/4,c:sc.c};};
   o.blank=cape();
   loadP(PERSON('James')); render(); await fr(); o.james=cape();
   loadP(0); render(); await fr();
   host.querySelector('[data-chov="heat"]').click(); host.querySelector('[data-chov="cloud"]').click();
   o.set=STORE.get('chov');
   return o;});
  const set=await ovs();
  /* the presses in the store first and a page that has finished starting
     after, each a failure by name: CI read the defaults here twice on one
     commit and the presses on its third attempt, with the code unchanged */
  await ready(bp,()=>STORE.get('chov')==='torus,heat',3000,'the overlay presses were not in the store before the reload');
  await persisted(bp,()=>localStorage.getItem('chov')==='torus,heat',undefined,'the overlay presses had not left the page before the reload');
  await bp.reload({waitUntil:'load'}); await booted(bp);
  const rl=await bp.evaluate(async()=>{setTab(TAB.MASKS); render();
   await new Promise(q=>requestAnimationFrame(()=>requestAnimationFrame(q)));
   return {chov:STORE.get('chov'),on:CHV.ov};});
  await ready(bp,()=>document.querySelectorAll('#masksview [data-chov]').length===4,5000,'the overlay toggles were not drawn after the reload');
  const after=await ovs();
  ok(bl.unread&&/^Nothing read yet\. Write what happened in Discover/.test(bl.txt),'a stranger reads that nothing is read yet, got '+bl.txt.slice(0,60));
  ok(!bl.lead&&!/Leading pattern/.test(bl.txt),'and an unread profile leads with no pattern at all, 5dcb45d, got '+(bl.lead?'a lead block':'')+(/Leading pattern/.test(bl.txt)?' the words':''));
  ok(bl.coh==='–','its coherence reads a dash and not a number, got '+bl.coh);
  ok(bl.on==='Child','and it opens on Child, got '+bl.on);
  ok(bl.blank.c===0&&bl.blank.lit>0,'the blank figure is still drawn, dim, '+bl.blank.lit+' lit pixels at coherence '+bl.blank.c);
  ok(bl.james.c>.2&&bl.james.d>2000,'the probe sees a torus where there is one: James at coherence '+bl.james.c.toFixed(2)+', torus on against off, '+bl.james.d+' pixels');
  ok(bl.blank.d===0,'5dcb45d: at coherence zero the torus draws nothing, no cape of broken meridians, '+bl.blank.d+' pixels changed by it');
  ok(bl.chov===null&&set==='cloud:false,torus:true,heat:true,trace:false'&&bl.set==='torus,heat',
   'a fresh store holds no overlays, and the presses are kept under chov, '+JSON.stringify({was:bl.chov,set:bl.set,btn:set}));
  ok(rl.chov==='torus,heat'&&after===set,'and they come back after a reload, '+after+', stored '+rl.chov);
  ok(bpErr.length===0,'no page errors on a fresh page, '+bpErr.join(' | '));
  await bp.close();}
 ok(spErr.length===0,'no page errors on the story profile, '+spErr.join(' | '));
 await sp.close();
 /* the press, aimed at a lit dot with no address or line under it */
 await page.evaluate(()=>{loadP(PERSON('Gordon'));rdClose();render();});
 await frames(); await page.waitForTimeout(200);
 const pt=await page.evaluate(()=>{const sv=BM.sv.getBoundingClientRect();
  for(const nm of ['Teen','Child','Adult','Preteen','Professional','Ideological']){const k=BMG.masks.find(x=>x.nm===nm);
   for(const p of k.sl){const s=bmW2S(p.x,p.y),pk=bmPick(s[0],s[1]);if(pk.place||pk.sab)continue;
    const e=document.elementFromPoint(sv.left+s[0],sv.top+s[1]);
    if(e&&e.closest&&e.closest('[data-bmmask]')&&e.closest('[data-bmmask]').getAttribute('data-bmmask')===nm)
     return {x:sv.left+s[0],y:sv.top+s[1],nm:nm};}}
  return null;});
 ok(!!pt,'a mask has a dot clear of every address and line to press');
 if(pt){await page.mouse.click(pt.x,pt.y); await page.waitForTimeout(200);
  const got=await page.evaluate(()=>{const d=document.getElementById('rdrill');
   return {shown:d.style.display!=='none',t:d.textContent||'',held:bmHoldMask()};});
  ok(got.shown&&got.t.indexOf(pt.nm)>=0&&got.held===pt.nm,'pressing the '+pt.nm+' mask opens its drill, '
   +(got.shown?got.t.length+' chars':'nothing in the panel'));
  await page.mouse.move(5,5);}
 console.log('  '+own.masks.map(x=>x.nm+' '+x.n+(x.cl.length?' ['+x.cl.join('; ')+']':'')).join('  ')+'  live Child '+lv0+'>'+live.b1);
 /* put back what the loop above left: its last person and its last layer */
 await page.evaluate(w=>{rdClose();PMPICK=null;PMLAYER=w;loadP(PEOPLE.length-1);render();},was);}

/* ---------------------------------------------------------------------------
   CHARACTER: THE FIVE MASKS, THE OVERLAYS, RUNS UNDER AND THE LOCK.

   REWRITTEN 2 OCTOBER, round PZ. This section held the fourth build's own
   effects (running hot, overexpressed, the weave, the three drawer depths),
   every one of them read through chRead and CHV.face, which the fifth build
   removed with the grids they drew. What the fifth build does instead is held
   here, on the main page, and always as paint where paint is the claim:

     each mask press presses that one button and no other, is kept on the
     profile (CURP.ui.chmask, round MX) and bends the figure, so the five
     settled figures are five different drawings;
     each overlay toggle flips its own aria-pressed, is written under the
     store key character.js keeps it under, 'chov', and changes the drawing;
     the pick is the profile's own: a person who never picked opens on Child
     even straight after somebody else picked Adult (5dcb45d, which found the
     last person's mask carried across a profile switch);
     a "Runs under" row in a saboteur's drill opens that mask here, which is
     why chDrill survived the rewrite;
     and below the tier that carries the masks the host is the lock's own
     panel with nothing drawn, which is read off planNeed and PLANS and not
     typed here as a rung.
--------------------------------------------------------------------------- */
console.log('\n=== Character: the five masks, the overlays, Runs under (gone from the rail card), the lock ===');
{
 await page.evaluate(CH_HELP);
 const ms=await page.evaluate(async()=>{
  const fr=()=>new Promise(q=>requestAnimationFrame(()=>requestAnimationFrame(q)));
  rdClose(); loadP(PERSON('James')); setTab(TAB.MASKS); render(); await fr();
  const host=document.getElementById('masksview'), o={masks:[],pairs:[]}, shots={};
  const on=()=>[...host.querySelectorAll('[data-chmask][aria-pressed="true"]')].map(x=>x.getAttribute('data-chmask')).join();
  for(const b of [...host.querySelectorAll('[data-chmask]')]){
   const nm=b.getAttribute('data-chmask'); b.click(); await fr();
   o.masks.push({nm:nm,on:on(),pick:CHV.pick,kept:CURP.ui&&CURP.ui.chmask,drawn:CHV.sc.mask});
   shots[nm]=__chShot();}
  const nms=Object.keys(shots);
  for(let i=0;i<nms.length;i++)for(let j=i+1;j<nms.length;j++)o.pairs.push({a:nms[i],b:nms[j],d:__chDiff(shots[nms[i]],shots[nms[j]])});
  /* the overlays, each pressed and pressed back, on the Child figure */
  host.querySelector('[data-chmask="Child"]').click(); await fr();
  const base=__chShot(); o.noise=__chDiff(base,__chShot()); o.ov={};
  for(const k of ['cloud','torus','heat']){const b=host.querySelector('[data-chov="'+k+'"]'), was=b.getAttribute('aria-pressed');
   b.click(); await fr(); const now=b.getAttribute('aria-pressed'), kept=STORE.get('chov'), d=__chDiff(base,__chShot());
   b.click(); await fr(); o.ov[k]={was:was,now:now,back:b.getAttribute('aria-pressed'),kept:kept,d:d};}
  o.keptAfter=STORE.get('chov');
  /* THE PICK IS THE PROFILE'S. James picks Adult; somebody who never picked
     opens on Child; James comes back on Adult. */
  host.querySelector('[data-chmask="Adult"]').click(); await fr();
  loadP(PERSON('Derek')); render(); await fr();
  o.derek={kept:(CURP.ui&&CURP.ui.chmask)||null,on:on()};
  loadP(PERSON('James')); render(); await fr();
  o.jamesBack=on();
  /* RUNS UNDER LEFT THE RAIL'S CARD, 18 November. It was a row in a saboteur's
     drill that opened the mask the saboteur runs under, and the owner struck it
     on 15 November ("the runs under doesn't need to be there. Neither does made
     of") and again on 18 November, when the card became identity only. This
     held that the row existed and opened the mask. It holds the reverse: the
     card in the rail carries neither Runs under nor Made of, and lists the
     addresses as rows. The mask opens from the Character page's own buttons,
     held a few checks up. */
  const r=compute();
  let ru={gone:false};
  const s0=r.sabs[0];
  if(s0){
   runDrill(s0); await fr();
   const d=document.getElementById('rdrill');
   ru={gone:!d.querySelector('[data-rununder]')&&!/Runs under|Made of/.test(d.textContent)
     &&/Addresses/.test(d.textContent)&&d.querySelectorAll('.ad-r').length>0,sab:s0.nm};}
  o.ru=ru; rdClose();
  /* no rung carries the masks since 3 December: the table has no row for them */
  o.need=planNeed('mask');
  return o;});
 ok(ms.masks.every(x=>x.on===x.nm&&x.pick===x.nm&&x.kept===x.nm&&x.drawn===x.nm),
  'each mask press presses that one mask and no other, is kept on the profile and drawn, '+ms.masks.map(x=>x.nm+' '+x.on).join(', '));
 ok(ms.pairs.every(x=>x.d>2000),'and the five settled figures are five different drawings, '+ms.pairs.map(x=>x.a[0]+x.b[0]+' '+x.d).join(', '));
 ok(ms.noise===0,'two shots of one state are the same pixels, so a difference is the toggle and not the probe, got '+ms.noise);
 ok(['cloud','torus','heat'].every(k=>ms.ov[k].now!==ms.ov[k].was&&ms.ov[k].back===ms.ov[k].was),
  'each overlay flips its own aria-pressed and back, '+JSON.stringify(ms.ov));
 ok(ms.ov.cloud.kept==='torus'&&ms.ov.torus.kept==='cloud'&&ms.ov.heat.kept==='cloud,torus,heat'&&ms.keptAfter==='cloud,torus',
  'and each press is kept under chov, '+[ms.ov.cloud.kept,ms.ov.torus.kept,ms.ov.heat.kept,ms.keptAfter].join(' | '));
 ok(ms.ov.cloud.d>2000&&ms.ov.torus.d>2000&&ms.ov.heat.d>2000,
  'and each reaches the drawing, pixels changed: cloud '+ms.ov.cloud.d+', torus '+ms.ov.torus.d+', heat '+ms.ov.heat.d);
 ok(!ms.derek.kept&&ms.derek.on==='Child'&&ms.jamesBack==='Adult',
  '5dcb45d: the pick is the profile\'s own, Derek who never picked opens on '+ms.derek.on+' after James picked Adult, James comes back on '+ms.jamesBack);
 ok(ms.ru.gone,
  'a saboteur\'s card in the rail carries no Runs under and no Made of, and lists its addresses as rows, '+JSON.stringify({sab:ms.ru.sab}));
 /* NO LOCK, on two pages of their own: the seed every page here carries is
    overridden by a later init script. Until 3 December this was the rung under
    the masks' and the masks' own, the first holding the lock's panel; his
    words that day, "The masks, let's have it open to everyone.", took the row
    out of SIGHT, so free and tier four now both draw the page. */
 ok(ms.need===null,'no tier opens the masks, they are on every tier, '+JSON.stringify(ms.need));
 for(const [tier,sees] of [['free',true],['four',true]]){
  const lp=await browser.newPage({viewport:{width:1600,height:1000}});
  await lp.addInitScript("window.SIGHT_PLAN={tier:'"+tier+"',status:'active'};");
  const lpErr=[]; lp.on('pageerror',e=>lpErr.push(e.message));
  await lp.goto(FILE,{waitUntil:'load'}); await booted(lp);
  const lk=await lp.evaluate(async()=>{
   loadP(PERSON('James')); setTab(TAB.MASKS); render();
   await new Promise(q=>requestAnimationFrame(()=>requestAnimationFrame(q)));
   const host=document.getElementById('masksview'), door=document.querySelector('.tabtop[data-tabk="'+TAB.MASKS+'"]');
   return {sees:true,panel:!!host.querySelector('.lk-panel[data-lock-panel="mask"] .lk-go'),
    cv:host.querySelectorAll('canvas').length,masks:host.querySelectorAll('[data-chmask]').length,
    rail:((document.getElementById('charrail')||{}).textContent||'').length,sc:!!CHV.sc,door:door?door.getAttribute('data-lock'):'none',held:!tabOnBar(TAB.MASKS)};});
  ok(lk.sees===sees&&(sees
    ?(!lk.panel&&lk.cv===1&&lk.masks>0&&lk.rail>0&&lk.sc&&lk.door===(lk.held?'none':null))
    :(lk.panel&&lk.cv===0&&lk.masks===0&&lk.rail===0&&!lk.sc&&lk.door===(lk.held?'none':'mask'))),
   /* held off the bar since 17 November, so there is no door to padlock */
   'on '+tier+' the Character page is '+(sees?'drawn, no lock':'the lock\'s own panel, nothing drawn, the rail empty and the door padlocked')+', '+JSON.stringify(lk));
  ok(lpErr.length===0,'no page errors on '+tier+', '+lpErr.join(' | '));
  await lp.close();}
 await page.evaluate(()=>{rdClose();loadP(PEOPLE.length-1);render();});
}

/* ---------------------------------------------------------------------------
   THE BODY'S OVERLAYS ARE THE FIELD'S BAR, ON THE MAP.

   KV in TASKS.md, his words: "I can click on or off my saboteurs, complexes,
   hypercomplexes, or masks. It means I no longer need the secondary
   navigation... These are icons. They're in my upper left hand navigation,
   just like my field. Maps. I can hover over them and get tooltip
   information. I can turn them on and off, or I can press a little burger
   thing and it completely collapses." And the groups: "nodes, clusters,
   networks. Networks are what? Saboteurs, complexes, hypercomplexes. Pain,
   flow." And KU before it: "if I click on one of the lists it shows me the
   connections in the in my map".

   Held here: the row is gone and the circles are the Field's objects, in
   his three groups, each carrying a tooltip; each is its own switch and
   each switch reaches the drawing; a complex pressed on the figure holds,
   answers in Selection and lights the lines it is built of; its circle off
   puts it down; Pain is the map's own mode; Flow's five steps are read off
   the pass every seat already prints; the burger folds the rest; and the
   wheel, scrolled out, lands on the frame.
--------------------------------------------------------------------------- */
console.log('\n=== the Body\'s overlays, the Field\'s bar on the map ===');
{
 const frames=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 await page.evaluate(()=>{try{STORE.set('bmov','open');}catch(e){}
  loadP(PERSON('Gordon'));rdClose();setTab(TAB.ENERGY);PMLAYER='map';render();});
 await frames(); await page.waitForTimeout(250);
 const bar=await page.evaluate(()=>{const b=document.getElementById('bmov');
  return {groups:[...b.querySelectorAll('.fb-grp')].map(g=>g.getAttribute('aria-label')+':'
    +[...g.querySelectorAll('[data-bmov]')].map(x=>x.getAttribute('data-bmov')).join('+')),
   tips:[...b.querySelectorAll('[data-bmov]')].filter(x=>!(x.getAttribute('data-tip')||x.getAttribute('data-tip-t'))).length,
   orbs:b.querySelectorAll('.fb-b .fb-orb').length, want:BMOV.reduce((a,g)=>a+g.ls.length,0),
   on:[...b.querySelectorAll('[data-bmov][aria-pressed="true"]')].map(x=>x.getAttribute('data-bmov')).join(','),
   /* 29 November, "symmetrical and lined up": three columns, one left edge
      per column and one top per row, and every name in the same box */
   cols:[...new Set([...b.querySelectorAll('[data-bmov]')].map(x=>Math.round(x.getBoundingClientRect().left)))].length,
   rows:[...b.querySelectorAll('.fb-grp')].map(g=>[...new Set([...g.querySelectorAll('[data-bmov]')].map(x=>Math.round(x.getBoundingClientRect().top)))].length),
   nmH:[...new Set([...b.querySelectorAll('[data-bmov] .fb-nm')].map(x=>Math.round(x.getBoundingClientRect().height)))],
   gl:(()=>{const s=b.querySelector('[data-bmov="sup"] .fb-gl svg');return s?s.innerHTML:'';})(), supGl:(()=>{const d=document.createElement('div');d.innerHTML=fbSvg(CHAINGLYPH.sup);return d.querySelector('svg').innerHTML;})(),
   row:document.querySelectorAll('#lbar button').length,
   modeBtns:document.querySelectorAll('#rbar [data-bmmode]').length};});
 /* 18 December, an intended change: Nerve paths, the Harmonic module's
    "energy body connections", stands as a row of one under the square,
    centred on the middle column, so the three columns and one top per row
    below still hold exactly */
 ok(bar.groups.join('|')==='The body:addr+heat+pain|The cover:flow+masks+sab|The ladder:cx+hy+sup|The nerves:npath',
  '29 November: three rows of three, the body, what covers it, and the ladder climbing to Super complexes, and since 18 December Nerve paths alone under them, '+bar.groups.join(' | '));
 ok(bar.orbs===bar.want&&bar.want===10&&bar.tips===0,'the Field\'s circles, one per key, Super complexes and Nerve paths added, every one with a tooltip, '+bar.orbs+' circles, '+bar.tips+' without');
 ok(bar.cols===3&&bar.rows.every(n=>n===1)&&bar.nmH.length===1,'lined up: three columns, each row on one top, every name in one box, '
  +JSON.stringify({cols:bar.cols,rows:bar.rows,nameHeights:bar.nmH}));
 ok(!!bar.gl&&bar.gl===bar.supGl,'Super complexes wears the ring in a ring the Insight rail heads them with, one concept one mark');
 ok(bar.on==='addr,heat,masks,sab','it opens on what the figure drew before the bar, and the charge as heat, got '+bar.on);
 ok(bar.row===0&&bar.modeBtns===0,'and there is no row and no Pattern and Pain pair left beside it');
 /* each switch reaches the drawing: the pick, the hits, the hubs */
 const sw=await page.evaluate(()=>{const tap=k=>document.querySelector('#bmov [data-bmov="'+k+'"]').click();
  const out={};
  const cab=BM.sabs.find(s=>s.views[0]&&bmCable(s,0,BM.t));
  const cp=cab?bmW2S(cab.views[0].samp[Math.floor(cab.views[0].samp.length/2)][0],cab.views[0].samp[Math.floor(cab.views[0].samp.length/2)][1]):null;
  BM.conn=bmConnNow(); out.sabBefore=cp?!!bmPick(cp[0],cp[1]).sab:null;
  tap('sab'); BM.conn=bmConnNow(); out.sabAfter=cp?!!bmPick(cp[0],cp[1]).sab:null; tap('sab');
  const pl=BMG.places.find(p=>bmSolidOn(p,0)), ps=bmW2S(bmPlaceX(pl,0),pl.y);
  out.addrBefore=bmPick(ps[0],ps[1]).place===pl;
  tap('addr'); out.addrAfter=bmPick(ps[0],ps[1]).place===pl; tap('addr');
  out.masksOn=BM.sv.querySelectorAll('[data-bmmask]').length; out.masksWant=MASKS_READ.length;
  tap('masks'); out.masksOff=BM.sv.querySelectorAll('[data-bmmask]').length; tap('masks');
  out.hubs0=BM.hubs.length; tap('cx'); out.hubsCx=BM.hubs.filter(h=>h.k==='cx').length;
  out.cxWant=Math.min(BMSABMAX,compute().cxs.length); tap('hy'); out.hubsHy=BM.hubs.filter(h=>h.k==='hy').length;
  out.hyWant=Math.min(BMSABMAX,compute().hys.length);
  tap('sup'); out.hubsSup=BM.hubs.filter(h=>h.k==='sup').length; out.supWant=Math.min(BMSABMAX,compute().sups.length);
  tap('sup'); out.supOff=BM.hubs.filter(h=>h.k==='sup').length; tap('hy');
  return out;});
 ok(sw.sabBefore===true&&sw.sabAfter===false,'Saboteurs off takes the lines at rest off the figure, pointed at '+sw.sabBefore+' then '+sw.sabAfter);
 ok(sw.addrBefore===true&&sw.addrAfter===false,'Addresses off takes the addresses off, and nothing is left to point at');
 /* the count on is read and not typed: it was 5, every read mask on a
    worked example with no stories, and round QD gave every example its
    journal, so the masks carry their story presses as well (9 on Gordon) */
 ok(sw.masksOn>=sw.masksWant&&sw.masksOff===0,'Masks off takes every read mask off and their presses with them, '+sw.masksOn+' then '+sw.masksOff);
 ok(sw.hubs0===0&&sw.hubsCx===sw.cxWant&&sw.hubsHy===sw.hyWant,'Complexes and Hyper complexes draw their hubs, eight at most, '
  +JSON.stringify(sw));
 ok(sw.supWant>0&&sw.hubsSup===sw.supWant&&sw.supOff===0,'29 November, "add the super complex overlay": Super complexes draws its hubs, and off takes them away, '
  +JSON.stringify({on:sw.hubsSup,want:sw.supWant,off:sw.supOff}));
 /* a complex pressed on the figure, with the pointer, where its hub is */
 await frames(); await page.waitForTimeout(150);
 const hp=await page.evaluate(()=>{const sv=BM.sv.getBoundingClientRect();
  for(const h of BM.hubs){if(h.k!=='cx')continue;const s=bmW2S(h.at[0].x,h.at[0].y),pk=bmPick(s[0],s[1]);
   const e=document.elementFromPoint(sv.left+s[0],sv.top+s[1]);
   if(pk.hub===h&&e&&!(e.closest&&(e.closest('[data-seat]')||e.closest('#bmov'))))return {x:sv.left+s[0],y:sv.top+s[1],nm:h.o.nm};}
  return null;});
 ok(!!hp,'a complex has a hub on the front figure clear of every seat to press');
 if(hp){await page.mouse.click(hp.x,hp.y); await frames(); await page.waitForTimeout(200);
  const held=await page.evaluate(()=>{const o=bmHeldObj(),c=bmConn(o),d=document.getElementById('rdrill');
   const drawn=BM.sabs.map(s=>s.nm);
   const want=Object.keys(c.sab).filter(nm=>{const s=compute().sabs.find(x=>x.nm===nm);
    return s&&s.parts.filter(n=>BMG.byId[n.i]).length>1;});
   return {nm:o&&o.nm,kind:o&&o.kind,shown:d.style.display!=='none',t:d.textContent||'',
    lit:want.filter(nm=>drawn.indexOf(nm)>=0).length,want:want.length,ids:Object.keys(c.ids).length};});
  ok(held.kind==='cx'&&held.nm===hp.nm,'pressing the hub holds that complex, '+held.nm);
  ok(held.shown&&held.t.indexOf(hp.nm)>=0,'and it answers in Selection');
  ok(held.want>0&&held.lit===held.want&&held.ids>0,'and the lines it is built of are drawn, whatever they weigh, '
   +held.lit+' of '+held.want+' on '+held.ids+' addresses');
  const down=await page.evaluate(()=>{document.querySelector('#bmov [data-bmov="cx"]').click();
   return {pick:PMPICK,shown:document.getElementById('rdrill').style.display!=='none'};});
  ok(down.pick===null&&!down.shown,'and switching Complexes off puts it down');
  await page.mouse.move(5,5);}
 /* Pain is the map's own mode, and its circle is the one switch for it */
 const pain=await page.evaluate(()=>{const b=document.querySelector('#bmov [data-bmov="pain"]');
  b.click(); const on=BM.mode+':'+b.getAttribute('aria-pressed')+':'+!!document.getElementById('bmbrush');
  b.click(); return on+' '+BM.mode+':'+b.getAttribute('aria-pressed');});
 ok(pain==='pain:true:true pattern:false','the Pain circle switches the map into painting and out, '+pain);
 /* Flow's five steps, off the pass every seat prints */
 const fl=await page.evaluate(()=>{const s=flSeats(),st=k=>bmFlowStep(s.find(x=>x.p.k===k).pass);
  const t=BM.sv.querySelector('[data-seat="throat"] title');
  return {steps:BMFLOW.map(x=>x[1]).join(','),throat:st('throat'),crown:st('crown'),
   title:t?t.textContent:'',edge:[bmFlowStep(1),bmFlowStep(.8),bmFlowStep(.79),bmFlowStep(.2),bmFlowStep(.19),bmFlowStep(0)].join(',')};});
 ok(fl.steps==='open,mildly impaired,moderately impaired,heavily impaired,blocked','five steps, in his words, '+fl.steps);
 ok(fl.edge==='open,open,mildly impaired,heavily impaired,blocked,blocked','fifths of pass, '+fl.edge);
 ok(fl.throat==='blocked'&&fl.crown==='moderately impaired'&&fl.title.indexOf('blocked')>=0,
  'Gordon\'s throat passes 8 percent and reads blocked, on the seat\'s own name too, '+fl.title);
/* THE BURGER'S CHECK WENT WITH THE BURGER, 27 November. The overlays are keys
    in the left rail, and the rail's own fold (#lfold) is what puts them away;
    that is held in the left rail block below. */
 /* THE CORNER, 29 November. His words: "open the mark controls on the right
    side next to back in that right corner where it has feather mark, point,
    and patch or point. Remove that." The corner held three things and only
    the Mark circle and its row went: Whole body still stands there while a
    region is opened, and Heat, Brush and Clear paint while Pain is on, now
    with no fold over them. The checks that held the circle (its place, its
    start shut, its three readings, its store key, the band it opened) are
    replaced by these, because each would now either fail on a missing node
    or pass on nothing. */
 const lm=await page.evaluate(async()=>{const w=()=>new Promise(r=>setTimeout(r,400));
  const mk=document.getElementById('bmmk'), row=document.getElementById('bmmkb');
  const o={circle:!!document.querySelector('[data-bmmk]'),readings:document.querySelectorAll('[data-bmamode]').length,
   amode:BM.amode, ovInWell:BM.well.contains(document.getElementById('bmov')),
   rowShown:!!row.offsetParent&&getComputedStyle(row).display!=='none', band:BM.inT,
   sub:getComputedStyle(document.getElementById('subbar')).display};
  document.querySelector('#bmov [data-bmov="pain"]').click(); await w();
  o.pain=[!!row.offsetParent,!!row.querySelector('#bmbrush')];
  o.bandPain=BM.inT; o.headPain=bmW2S(50,0,0)[1];
  /* 30 November, his words: "I just need one style. Then get rid of that
     menu on the upper right." The menu is gone and Fade is the style; Clear
     stands only while there is paint, and takes it all with it */
  o.menu=!!document.getElementById('bmvar')||!!row.querySelector('select'); o.variant=BM.variant;
  o.capsule=getComputedStyle(row).backgroundColor;
  const saved=[BM.paint[0].slice(),BM.paint[1].slice()];
  BM.paint[0].fill(0);BM.paint[1].fill(0);bmBars();
  o.clearBare=!!row.querySelector('[data-bmclear]');
  BM.drag={painted:{},first:true}; bmPaintAt({cell:{v:0,i:10*BMCOLS+9}}); BM.drag=null;
  const cl=row.querySelector('[data-bmclear]'); o.clearPainted=!!cl;
  if(cl)cl.click();
  o.clearAfter=[BM.paint[0].some(Boolean)||BM.paint[1].some(Boolean),!!row.querySelector('[data-bmclear]')];
  BM.paint[0].set(saved[0]);BM.paint[1].set(saved[1]);bmRebuild(0);bmRebuild(1);bmMarkVals();bmBars();
  document.querySelector('#bmov [data-bmov="pain"]').click(); await w();
  o.bandBack=BM.inT; o.rowBack=!!row.offsetParent;
  const zb=mk.querySelector('[data-bmwhole]'); o.wholeRest=!!zb&&zb.hidden;
  bmZoomReg(BMG.reg[0]); bmBars(); await w();
  o.whole=!!zb&&!zb.hidden; o.seatsZoom=document.getElementById('bmseatp').classList.contains('off');
  zb.click(); await w();
  o.wholeAfter=zb.hidden; o.seatsBack=!document.getElementById('bmseatp').classList.contains('off');
  const wb=BM.well.getBoundingClientRect(), host=BM.well.parentNode.getBoundingClientRect();
  const rg=document.getElementById('bmregs');
  o.inWell=BM.well.contains(rg); o.inRail=document.getElementById('bmlrail').contains(rg); o.fill=Math.round(host.bottom-wb.bottom);
  o.parts=BMPARTS;
  /* THE PARTS, IN THE RAIL, 29 November. His words: "bring the body
     selection icons back on the left rail ... We're going to have it split.
     And I want those to also look like buttons. And you can add the charge
     there too as a pill in the lower right-hand corner." What is held:
     every part on its side and no other, one slot per BMPART row on both
     sides so a row is level across the rule, an empty slot where a side has
     no such part, the 44 pixel floor, a rule between the sides, and a pill
     exactly where the region carries charge, carrying bmRegIds' heaviest
     address, the number the region's own answer leads with. */
  const R=n=>Math.round(n), bx=e=>e.getBoundingClientRect();
  const cells=[...rg.children].filter(e=>e.matches('.bm-pt,.bm-pt0'));
  o.nf=BMPART.filter(p=>p.f).length; o.nb=BMPART.filter(p=>p.b).length;
  o.got=[rg.querySelectorAll('.bm-pt[data-bmpv="front"]').length,rg.querySelectorAll('.bm-pt[data-bmpv="back"]').length];
  /* the cells run front pair, back pair, row by row: slot j of row i is
     BMPART[2i+j % 2] on the front, then the same part on the back */
  o.slots=[]; o.level=[]; o.size=[];
  for(let i=0;i*4<cells.length;i++){const q=cells.slice(i*4,i*4+4);
   [0,1].forEach(j=>{const pt=BMPART[2*i+j]; if(!pt)return;
    const f=q[j], b=q[2+j];
    const fok=pt.f?(f.matches('.bm-pt')&&f.getAttribute('data-bmpart')===pt.k&&f.getAttribute('data-bmpv')==='front'):f.matches('.bm-pt0');
    const bok=pt.b?(b.matches('.bm-pt')&&b.getAttribute('data-bmpart')===pt.k&&b.getAttribute('data-bmpv')==='back'):b.matches('.bm-pt0');
    if(!fok||!bok)o.slots.push(pt.k);
    if(R(bx(f).top)!==R(bx(b).top))o.level.push(pt.k);
    [f,b].forEach(e=>{if(e.matches('.bm-pt')&&(R(bx(e).width)!==44||R(bx(e).height)!==44))o.size.push(pt.k);});});}
  const rule=rg.querySelector('.bm-prule'), rr=rule?bx(rule):null;
  const fr=bx(rg.querySelector('.bm-pt[data-bmpv="front"]')), br=bx(rg.querySelector('.bm-pt[data-bmpv="back"]'));
  o.rule=rr?[R(rr.width),R(rr.left-(fr.left+2*44+8)),R(br.left-rr.right),R(rr.height)>=R(44*8)]:null;
  /* THE WORD UNDER EVERY ICON, ONE LINE, 1 December. bmPtLabel (ui/map.js)
     is already down to one short word per part; the check here is that the
     browser agrees. A label taller than one line's own height, or wider
     than the tile that holds it (its own scrollWidth past its clientWidth),
     is the regression to catch. */
  o.lblBad=[];
  rg.querySelectorAll('.bm-pt .bm-ptnm').forEach(function(nm){
   const h=bx(nm), lh=parseFloat(getComputedStyle(nm).lineHeight)||h.height, bt=nm.closest('.bm-pt');
   if(!nm.textContent||R(h.height)>R(lh)+1||R(nm.scrollWidth)>R(nm.clientWidth)+1)
    o.lblBad.push(bt.getAttribute('data-bmpart')+':'+bt.getAttribute('data-bmpv')+':'+nm.textContent);});
  const rgr=bx(rg), ovr=bx(document.getElementById('bmov'));
  o.sep=[getComputedStyle(rg).borderTopWidth,R(rgr.top-ovr.bottom),R(parseFloat(getComputedStyle(rg).paddingTop))];
  o.pillBad=[]; o.pills=0;
  rg.querySelectorAll('.bm-pt').forEach(b=>{const pt=BMPART.find(p=>p.k===b.getAttribute('data-bmpart')), vn=b.getAttribute('data-bmpv');
   const top=bmPartTop(pt,vn), pill=b.querySelector('.fb-v');
   if(pill)o.pills++;
   if(top?(!pill||pill.textContent!==fmtPct('charge',top.sq)):!!pill)o.pillBad.push(pt.k+':'+vn+':'+(pill?pill.textContent:'none'));
   if(pill&&/^(–|0%?)$/.test(pill.textContent))o.pillBad.push('empty '+pt.k);});
  /* a press on a part opens it, as the shelves' did */
  const kn=rg.querySelector('.bm-pt[data-bmpart="knee"][data-bmpv="front"]'); kn.click(); await w();
  o.open=[bmPickKey(),document.getElementById('rdrill').style.display!=='none',
   rg.querySelector('.bm-pt[data-bmpart="knee"][data-bmpv="front"]').getAttribute('aria-pressed')];
  /* BR3, his words: "I can't select the front and back independently."
     Knee held on the front, then Calf pressed on the back: both stay held
     and lit, Selection answers the one pressed last, a second press on it
     puts the back down and brings the front's answer back, and a press on
     that puts the last one down. */
  const btn=(k,v)=>rg.querySelector('.bm-pt[data-bmpart="'+k+'"][data-bmpv="'+v+'"]');
  const st=()=>{const K=bmPickKeys(),sel=bmSelAll();
   return {f:K.front||null,b:K.back||null,ans:bmPickKey(),views:[...new Set(sel.map(q=>q.v))].sort().join(),
    pf:btn('knee','front').getAttribute('aria-pressed'),pb:btn('shin','back').getAttribute('aria-pressed'),
    shown:document.getElementById('rdrill').style.display!=='none'&&bmAnswering(),
    t:(document.querySelector('#rdrill .pm-dn')||{}).textContent||''};};
  btn('shin','back').click(); await w(); o.br3=[st()];
  btn('shin','back').click(); await w(); o.br3.push(st());
  btn('knee','front').click(); await w(); o.br3.push(st());
  rdClose(); await w();
  /* THE SEAT PILLS, where the key of three stood. His words: "have one of
     those pills at each level of a chakra. So the person can see the charge
     there directly." Seven, one width, each on the seam at its seat's own
     height, carrying the seat's own fullness, bodyTop3's arithmetic. */
  const sp=[...document.querySelectorAll('#bmseatp .bm-sp')], r=compute();
  o.key=!!document.getElementById('bmkey');
  o.seatN=sp.length; o.seatWant=PMBANDS.length; o.widths=[...new Set(sp.map(e=>R(bx(e).width)))];
  const sx=bx(BM.well).left+BM.pan[1].x0, sv=bx(BM.sv).top;
  o.seatBad=[];
  sp.forEach(e=>{const k=e.getAttribute('data-bmseatp'), b=PMBANDS.find(x=>x.k===k), s=r.seats.find(x=>x.seat===b.b);
   const p=pct('weight',s.weight*10)||0, c=bx(e);
   const dy=Math.abs((c.top+c.height/2)-(sv+bmW2S(50,b.yp,0)[1])), dx=Math.abs((c.left+c.width/2)-sx);
   const v=e.querySelector('.bm-spv').textContent;
   if(dy>1.5||(!BM.phone&&dx>1.5)||v!==(p?p+'%':'–')||e.querySelector('.bm-spn').textContent!==b.nm)
    o.seatBad.push(k+' dy '+dy.toFixed(1)+' dx '+dx.toFixed(1)+' '+v);});
  o.order=sp.map(e=>e.getAttribute('data-bmseatp')).join();
  return o;});
 ok(!lm.circle&&lm.readings===0&&lm.amode==='A4','the Mark circle and its three readings are gone, and the marks stay Fetter mark, '
  +JSON.stringify({circle:lm.circle,readings:lm.readings,amode:lm.amode}));
 ok(!lm.ovInWell&&!lm.rowShown&&lm.band===0&&lm.sub==='none','out of Pain the corner shows nothing and takes no band over the figures, '
  +JSON.stringify({rowShown:lm.rowShown,band:lm.band,sub:lm.sub}));
 ok(lm.pain.every(Boolean)&&lm.bandPain>0&&lm.headPain>=lm.bandPain&&lm.bandBack===0&&!lm.rowBack,
  'in Pain, the Brush pill stands in the corner with no fold over them, the figures fitted under them, and leave with Pain, '
  +JSON.stringify({pain:lm.pain,band:lm.bandPain,head:Math.round(lm.headPain),back:lm.bandBack}));
 ok(!lm.menu&&lm.variant==='A'&&/rgba\(0, 0, 0, 0\)|transparent/.test(lm.capsule),
  'the Heat menu and its glass bar are gone and the heat is Fade, the one style, '
  +JSON.stringify({menu:lm.menu,variant:lm.variant,capsule:lm.capsule}));
 ok(!lm.clearBare&&lm.clearPainted&&!lm.clearAfter[0]&&!lm.clearAfter[1],
  'Clear stands only while there is paint, and pressed it takes all of it and goes, '
  +JSON.stringify({bare:lm.clearBare,painted:lm.clearPainted,after:lm.clearAfter}));
 ok(lm.wholeRest&&lm.whole&&lm.wholeAfter,'Whole body stays in the corner, shown while a region is opened and gone once pressed, '
  +JSON.stringify({rest:lm.wholeRest,zoomed:lm.whole,after:lm.wholeAfter}));
 ok(!lm.inWell&&lm.inRail&&lm.fill<2,'no strip under the figure: the parts are in the left rail and the well takes the stage to its foot, '
  +JSON.stringify({inWell:lm.inWell,inRail:lm.inRail,left:lm.fill}));
 ok(lm.parts&&lm.got[0]===lm.nf&&lm.got[1]===lm.nb,'29 November, "bring the body selection icons back": every front part and every back part is a button in the rail, '
  +JSON.stringify({front:lm.got[0]+' of '+lm.nf,back:lm.got[1]+' of '+lm.nb}));
 ok(lm.slots.length===0&&lm.level.length===0,'each part has the same slot on both sides of the rule, level across it, and a side without that part keeps the slot empty, '
  +JSON.stringify({slots:lm.slots,level:lm.level}));
 ok(lm.size.length===0,'every part is a 44 by 44 button, '+JSON.stringify(lm.size));
 ok(lm.lblBad.length===0,'the word under every part icon is one line and fits the tile that holds it, '+JSON.stringify(lm.lblBad));
 ok(lm.rule&&lm.rule[0]===1&&lm.rule[1]===lm.rule[2]&&lm.rule[3],'a one pixel rule runs down the middle, the same distance from the front buttons as from the back ones, '+JSON.stringify(lm.rule));
 ok(lm.sep[0]==='1px'&&lm.sep[1]===16&&lm.sep[2]===16,'a one pixel rule under the overlay keys, sixteen above it and sixteen below, '+JSON.stringify(lm.sep));
 ok(lm.pills>0&&lm.pillBad.length===0,'a part wears a pill exactly where its region carries charge, with the region\'s own heaviest address, and never an empty one, '
  +lm.pills+' pills, '+JSON.stringify(lm.pillBad));
 ok(lm.open[0]==='front:Knee:*'&&lm.open[1]&&lm.open[2]==='true','pressing Knee opens both knees in Selection and lights its button, '+JSON.stringify(lm.open));
 {const [both,dropB,none]=lm.br3;
  ok(both.f==='front:Knee:*'&&both.b==='back:Calf:*'&&both.views==='0,1'&&both.pf==='true'&&both.pb==='true'&&both.ans==='back:Calf:*'&&both.shown&&/Calf/.test(both.t),
   'BR3, "I can\'t select the front and back independently": Knee on the front and Calf on the back are held and lit together, and Selection answers Calf, '+JSON.stringify(both));
  ok(dropB.f==='front:Knee:*'&&!dropB.b&&dropB.pb==='false'&&dropB.pf==='true'&&dropB.ans==='front:Knee:*'&&dropB.shown&&/Knee/.test(dropB.t),
   'Calf pressed again puts the back down only, and the front\'s Knee is answered again, '+JSON.stringify(dropB));
  ok(!none.f&&!none.b&&none.pf==='false'&&!none.shown,'Knee pressed again puts the last one down, '+JSON.stringify(none));}
 ok(!lm.key&&lm.seatN===lm.seatWant&&lm.widths.length===1,'the key of three is gone for a pill at every seat, all one width, '
  +JSON.stringify({key:lm.key,n:lm.seatN,widths:lm.widths}));
 ok(lm.seatBad.length===0&&lm.order==='root,sacral,solar,heart,throat,eye,crown','each seat pill stands on the seam at its seat\'s height, Root to Crown, with the seat\'s own fullness, '
  +JSON.stringify(lm.seatBad));
 ok(lm.seatsZoom&&lm.seatsBack,'the seat pills hide while a panel is opened into a region and come back with Whole body, '
  +JSON.stringify({zoomed:lm.seatsZoom,back:lm.seatsBack}));
 /* THE LEFT RAIL IS THE BODY'S OWN, and the Compass's, 27 November. His
    words: "For the body, the left rail, all that content does not apply ...
    Move the overlays from that top menu into buttons in the left rail." */
 const lr=await page.evaluate(async()=>{const w=()=>new Promise(r=>setTimeout(r,400));
  const vis=e=>!!(e&&e.offsetParent&&getComputedStyle(e).display!=='none');
  const kids=()=>[...document.getElementById('lpanel').children].filter(e=>!e.classList.contains('lfold')&&vis(e)).map(e=>e.id||e.className);
  const fold=document.getElementById('lfold'), was=document.body.classList.contains('lshut');
  if(was){fold.click(); await w();}
  const o={inPanel:document.getElementById('lpanel').contains(document.getElementById('bmov')),
   body:kids(), keys:[...document.querySelectorAll('#bmov [data-bmov]')].filter(vis).length, want:BMOV.reduce((a,g)=>a+g.ls.length,0),
   phone:BM.phone, turn:vis(document.querySelector('#bmturn [data-bmturn]'))};
  fold.click(); await w();
  o.shutKeys=[...document.querySelectorAll('#bmov [data-bmov]')].filter(vis).length;
  fold.click(); await w();
  /* the Turn circle, pressed by hand on a desk: it turns the face either way */
  const f0=BM.face; bmSetFace(f0==='back'?'front':'back'); o.turned=BM.face!==f0; bmSetFace(f0);
  setTab(TAB.COMPASS); render(); await w();
  o.cone=kids();
  const rl=document.getElementById('clrail');
  o.clIn=document.getElementById('lpanel').contains(rl)&&!document.getElementById('cone').contains(rl)&&rl.querySelectorAll('[data-cl]').length>0;
  /* C2: bound once. Every open rebuilds the card; the rail outlives it */
  coneOpen(CONE.tab); coneOpen(CONE.tab); await w();
  let n=0; const real=clPress; window.clPress=function(k){n++;};
  try{clPress=window.clPress;}catch(e){}
  rl.querySelector('[data-cl]').click();
  try{clPress=real;}catch(e){} window.clPress=real;
  o.fires=n;
  /* the Figure is cut, 30 November: no switch at the rail's head, and a
     flag left false from before cannot open the Compass on anything but
     the climb */
  o.sw=document.querySelectorAll('[data-clview]').length; o.hd=document.getElementById('clhead').textContent;
  CONE.climb=false; coneOpen(CONE.tab); await w();
  o.climb=CONE.climb&&!!document.querySelector('#cone .cone-fig.climb');
  o.cnms=document.querySelectorAll('.cn-nms,[data-cnax],[data-cnpole]').length;
  setTab(TAB.ENERGETICS); render(); await w();
  o.en=kids(); o.envs=[...document.querySelectorAll('#enviews [data-env]')].filter(vis).map(b=>b.getAttribute('data-env'));
  o.enms=document.querySelectorAll('.cn-nms,[data-cnax],[data-cnpole]').length;
  o.enOn=[...document.querySelectorAll('#enviews [data-env].on')].length;
  setTab(TAB.COMPASS); render(); await w();
  if(was){fold.click(); await w();}
  setTab(TAB.ENERGY); render(); await w();
  return o;});
 ok(lr.inPanel&&lr.body.join()==='bmlrail'&&lr.keys===lr.want,'the overlays are a key per BMOV entry in the left rail, and on the Body the rail shows nothing else, '+JSON.stringify({body:lr.body,keys:lr.keys}));
 ok(lr.shutKeys===0,'folding the left column still folds the Body\'s own rail, '+lr.shutKeys+' keys showing');
 ok(lr.turn===lr.phone&&lr.turned,'the Turn circle is shown on a phone only, and it turns the figure, '+JSON.stringify({phone:lr.phone,turn:lr.turn}));
 ok(lr.cone.join()==='cnlrail'&&lr.clIn,'on the Compass the rail shows only the climb, and the climb list is in the left column and not the stage, '+JSON.stringify(lr.cone));
 ok(lr.fires===1,'a press on a climb row fires once, however many times the card was rebuilt, '+lr.fires);
 ok(lr.sw===0&&lr.hd==='Climb'&&lr.climb===true&&lr.cnms===0,'30 November: the Figure is cut, the rail\'s head is the word Climb with no switch, the Compass is the climb whatever was set, and neither side column is in the document, '+JSON.stringify({sw:lr.sw,hd:lr.hd,climb:lr.climb,cnms:lr.cnms}));
 ok(lr.en.join()==='enlrail'&&lr.envs.join()==='top,shells'&&lr.enOn===1&&lr.enms===0,
  'Energetics owns the left column: its two views as keys and nothing else, exactly one on, and no side column in the document, '+JSON.stringify({en:lr.en,envs:lr.envs,on:lr.enOn,cnms:lr.enms}));
 /* KV: "If I scroll on the body map, I can't frame it." */
 const sv=await page.evaluate(()=>{const b=BM.sv.getBoundingClientRect();return {x:b.left,y:b.top};});
 await page.mouse.move(sv.x+140,sv.y+140);
 for(let i=0;i<4;i++){await page.mouse.wheel(0,-240);await page.waitForTimeout(40);}
 const inz=await page.evaluate(()=>bmZoomed());
 for(let i=0;i<14;i++){await page.mouse.wheel(0,240);await page.waitForTimeout(40);}
 await page.waitForTimeout(100);
 const cam=await page.evaluate(()=>{const f=bmFitCam(0),c=BM.pan[0].cam;
  return {d:Math.max(Math.abs(c.x-f.x),Math.abs(c.y-f.y),Math.abs(c.z-f.z)),z:c.z/f.z};});
 ok(inz&&cam.d<1e-6,'the wheel in and then out lands on the frame, not below it and off centre, '+JSON.stringify(cam));
 await page.mouse.move(5,5);
 await page.evaluate(()=>{rdClose();loadP(PEOPLE.length-1);render();});}

/* ---------------------------------------------------------------------------
   THE BODY'S TWO PANELS. His words, 18 November: "For the body, I want
   independent zoom on this left and right panel." And: "When you do create
   the independent panel for left and right, so I can zoom independently, I
   also want you to center the bodies to the panels."

   The Front is the left half of the well and the Back the right half, and
   each has a camera of its own (BM.pan[0] and BM.pan[1]). Five things are
   held here, each one a way this could be put back to one shared camera, or
   to two that were never really apart:

     1. one panel's zoom, drag, wheel or region never moves the other's camera
        (compared exactly, not within a tolerance: a camera the other panel
        touched is not the camera it had), and never repaints its picture;
     2. each body is centred in its own panel, measured off the pixels the
        canvas draws, at five widths, for both figures, and the titles with it;
     3. a press in one panel is turned into the world through that panel's
        camera and no other;
     4. one figure up, which is a phone, is as it was, to the digit;
     5. Whole body leaves no panel opened.

   MEASURED, NOT READ. The centring is the drawn body's own box (the figure
   filled through the panel's transform and scanned for its first and last lit
   rows and columns) against the panel's own edges, and then the same scan of
   the still layer the canvas really holds, so the camera arithmetic and what
   reaches the canvas are each checked and checked against each other.
--------------------------------------------------------------------------- */
console.log('\n=== the Body\'s two panels, a camera each ===');
{
 const fr=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const settle=async()=>{await page.waitForFunction(()=>!BM.pan.some(p=>p.camT),null,{timeout:15000}).catch(()=>{});await fr();await fr();};
 const cams=()=>page.evaluate(()=>BM.pan.map(p=>({x:p.cam.x,y:p.cam.y,z:p.cam.z,t:p.camT?1:0})));
 const same=(a,b)=>!!a&&!!b&&a.x===b.x&&a.y===b.y&&a.z===b.z&&a.t===b.t;
 const whole=async()=>{await page.evaluate(()=>{const z=document.querySelector('[data-bmwhole]');if(z&&!z.hidden)z.click();});await settle();};
 const fitOf=i=>page.evaluate(i=>{const f=bmFitCam(i),c=BM.pan[i].cam;return Math.max(Math.abs(c.x-f.x),Math.abs(c.y-f.y),Math.abs(c.z-f.z));},i);
 /* a picture of one panel's half of the still layer, so "left alone" means
    the pixels and not only the numbers */
 const pic=i=>page.evaluate(i=>{const P=BM.pan[i],d=BM.sctx.getImageData(P.dx0,0,P.dx1-P.dx0,BM.still.height).data;
  let h=2166136261;for(let k=0;k<d.length;k+=7){h=Math.imul(h^d[k],16777619);}return h>>>0;},i);
 const wheel=async(x,y,n,dir)=>{await page.mouse.move(x,y);for(let i=0;i<n;i++){await page.mouse.wheel(0,dir*240);await page.waitForTimeout(30);}await fr();};
 const sizeTo=async(w,h)=>{await page.setViewportSize({width:w,height:h});
  await page.waitForFunction(()=>{if(!BM.well)return false;const r=BM.well.getBoundingClientRect();
   return Math.round(r.width)===BM.W&&Math.round(r.height)===BM.H&&!BM.pan.some(p=>p.camT);},null,{timeout:15000}).catch(()=>{});
  await fr();await fr();await page.waitForTimeout(200);};

 await page.setViewportSize({width:1600,height:1000});
 await page.evaluate(()=>{rdClose();loadP(PERSON('Gordon'));setTab(TAB.ENERGY);PMLAYER='map';render();});
 await fr(); await page.waitForTimeout(300); await settle(); await whole();
 let sv=await page.evaluate(()=>{const b=BM.sv.getBoundingClientRect();return {x:b.left,y:b.top,w:b.width,h:b.height};});
 /* WHOLE PIXELS, because that is all a wheel event carries. Chromium hands a
    WheelEvent an integer clientX and clientY, so a pointer put down at 589.5
    arrives at 589 and the zoom is, correctly, about 589. The check below then
    measured the half pixel the browser dropped, times the zoom, and read 2.77
    px. It passed on the old frame only because a 920 wide well made sv.w*0.25
    land on a whole number. Measured 19 December: put down on whole pixels the
    drift is 0 on both the old frame and the 300 / 760 / 300 one, so the 0.75
    tolerance stays exactly where it was. */
 const L=[Math.round(sv.x+sv.w*0.25),Math.round(sv.y+sv.h*0.45)], R=[Math.round(sv.x+sv.w*0.75),Math.round(sv.y+sv.h*0.55)];

 /* ---- the panels exist, and stand where the well puts them ---- */
 const lay=await page.evaluate(()=>({np:bmPanN(),W:BM.W,w:BM.pan.map(p=>p.w),x0:BM.pan.map(p=>p.x0),
  svg:[...BM.sv.querySelectorAll('svg[data-bmp]')].map(s=>[+s.getAttribute('x'),+s.getAttribute('width')]),
  vec:document.querySelectorAll('#emap g.pm-vec path').length}));
 ok(lay.np===2&&lay.w[0]===lay.W/2&&lay.w[1]===lay.W/2&&lay.x0[0]===0&&lay.x0[1]===lay.W/2,
  'with both figures up there are two panels, each half the well, side by side, '+JSON.stringify(lay));
 ok(lay.svg.length===2&&lay.svg[0][0]===0&&lay.svg[1][0]===lay.W/2&&lay.svg[0][1]===lay.W/2&&lay.svg[1][1]===lay.W/2,
  'and the svg over each is laid on its own half, so a press is measured in the panel it is in, '+JSON.stringify(lay.svg));
 ok(lay.vec===2,'each panel carries its own outline of the figure, 2 in all, got '+lay.vec);
 /* and only its own: a wide panel shows more world than its figure, and the other figure's outline in it was a hand in the lane */
 const outl=await page.evaluate(()=>BM.pan.map(P=>P.vec.getAttribute('d')));
 const wantO=await page.evaluate(()=>[bmOutline1(),bmOutlineAt(BMOX)]);
 ok(outl[0]===wantO[0]&&outl[1]===wantO[1],'the Front\'s panel outlines the front alone and the Back\'s the back alone');
 /* the seam is drawn: a thin tall rectangle, once a frame, with two figures up */
 const seam=await page.evaluate(()=>new Promise(res=>{const g=BM.ctx,o=g.fillRect,got=[];
  g.fillRect=function(x,y,w,h){if(w<=40&&h>200)got.push([x,y,w,h]);return o.apply(this,arguments);};
  requestAnimationFrame(()=>requestAnimationFrame(()=>{g.fillRect=o;res({got:got,at:BM.pan[1].dx0});}));}));
 /* bmDivider was widened 7 screen pixels past its hairline, his approval, 20
    November, and it is drawn centred on the seam (x-(d>>1)). The capture took
    w<=3 and compared the left edge to the seam, both true only of a hairline,
    so it caught nothing and failed. The rule is a thin tall rect centred on
    the seam, so the centre is what is measured and a width change cannot
    break it again. */
 ok(seam.got.length>=1&&seam.got.every(r=>Math.abs((r[0]+r[2]/2)-seam.at)<=2),'a quiet line is drawn on the seam between the two panels, '+JSON.stringify(seam));

 /* what moves on its own moves once a frame and not once a panel: a pulse on a
    line advances by its speed times the frame's time, and two panels drawing
    the frame must not advance it twice */
 /* Verify the exact probe against known-good and known-bad synthetic frames
    before measuring the actual rendered body. No gate or tolerance is lowered. */
 const {pulseProbe,pulsePass}=require('./pulse-probe.js');
 const pulseFixtures=await require('./pulse-probe-fixture.js').verify();
 console.log('pulse probe fixtures: '+pulseFixtures+' passed, 0 failed');
 const pls=await page.evaluate(pulseProbe);
 ok(pulsePass(pls),'a pulse on a line moves once a frame, not once a panel, '+JSON.stringify(pls));

 /* ---- 1. zoom one, the other does not move ---- */
 const base=await cams(); const p0b=await pic(0), p1b=await pic(1);
 const world=await page.evaluate(p=>bmS2W(p[0]-BM.sv.getBoundingClientRect().left,p[1]-BM.sv.getBoundingClientRect().top),L);
 await wheel(L[0],L[1],4,-1); await settle();
 const a1=await cams(), p0a=await pic(0), p1a=await pic(1);
 ok(a1[0].z>base[0].z*1.5&&a1[0].t===0,'the wheel over the Front zooms the Front, '+base[0].z.toFixed(2)+' to '+a1[0].z.toFixed(2));
 ok(same(a1[1],base[1]),'and the Back\'s camera is exactly what it was, '+JSON.stringify([base[1],a1[1]]));
 ok(p1a===p1b&&p0a!==p0b,'and the Back\'s picture is the same pixels while the Front\'s is redrawn, '+JSON.stringify({back:[p1b,p1a],front:[p0b,p0a]}));
 const under=await page.evaluate(w=>{const s=bmW2S(w[0],w[1],0),r=BM.sv.getBoundingClientRect();return [s[0]+r.left,s[1]+r.top];},world);
 ok(Math.hypot(under[0]-L[0],under[1]-L[1])<0.75,'the zoom is about the pointer: the point under it stays under it, off by '
  +Math.hypot(under[0]-L[0],under[1]-L[1]).toFixed(3)+' px');
 await wheel(R[0],R[1],5,-1); await settle();
 const a2=await cams(), p0c=await pic(0), p1c=await pic(1);
 ok(a2[1].z>base[1].z*1.5&&same(a2[0],a1[0]),'the wheel over the Back zooms the Back and the Front stays as it was, '+JSON.stringify(a2));
 ok(p0c===p0a&&p1c!==p1a,'with the Front\'s picture the same pixels again, '+JSON.stringify({front:[p0a,p0c],back:[p1a,p1c]}));
 /* the Back's centre is its own panel's centre, not the well's */
 const w2=await page.evaluate(p=>{const r=BM.sv.getBoundingClientRect(),c=BM.pan[1].cam;return bmW2S(c.x,c.y,1)[0]-BM.pan[1].cx;},L);
 ok(Math.abs(w2)<1e-6,'a panel\'s camera is aimed at the middle of that panel, off by '+w2);
 /* the overlay follows each camera: a seat in the Front's svg is where the canvas draws it */
 const seat=await page.evaluate(()=>{const e=document.querySelector('[data-seat="throat"]'),r=e.getBoundingClientRect(),sv=BM.sv.getBoundingClientRect(),
   band=PMBANDS.filter(b=>b.k==='throat')[0],s=bmW2S(50,band.yp,0);
  return {dx:(r.left+r.width/2)-(sv.left+s[0]),dy:(r.top+r.height/2)-(sv.top+s[1])};});
 ok(Math.abs(seat.dx)<1&&Math.abs(seat.dy)<1,'a seat in the Front\'s svg stands where the Front\'s camera draws it, even with the Back opened, '+JSON.stringify(seat));
 /* and each panel's svg shows the world that panel's camera shows */
 const vbs=await page.evaluate(()=>BM.pan.map(P=>{const v=P.sv.getAttribute('viewBox').split(' ').map(Number),c=P.cam;
  return Math.max(Math.abs(v[0]-(c.x-P.w/2/c.z)),Math.abs(v[1]-(c.y-BM.H/2/c.z)),Math.abs(v[2]-P.w/c.z),Math.abs(v[3]-BM.H/c.z));}));
 ok(vbs.every(d=>d<0.01),'each panel\'s svg has the viewBox its own camera shows, off by '+vbs.map(d=>d.toFixed(4)).join(' and '));
 /* a drag moves the panel it began in, across the seam as well */
 const f0=await cams();
 await page.mouse.move(L[0],L[1]); await page.mouse.down(); await page.mouse.move(L[0]+260,L[1]+40,{steps:6}); await page.mouse.move(L[0]+700,L[1]+60,{steps:6}); await page.mouse.up(); await fr();
 const f1=await cams();
 ok(f1[0].x<f0[0].x-1&&same(f1[1],f0[1]),'a drag in the Front pans the Front, even carried over into the Back\'s half, and the Back does not move, '+JSON.stringify([f0,f1]));
 await page.mouse.move(R[0],R[1]); await page.mouse.down(); await page.mouse.move(R[0]-120,R[1]-30,{steps:6}); await page.mouse.up(); await fr();
 const f2=await cams();
 ok(f2[1].x>f1[1].x&&same(f2[0],f1[0]),'a drag in the Back pans the Back and the Front does not move, '+JSON.stringify([f1,f2]));
 await whole();
 /* the wheel out lands on the fit, and only on the panel it was over */
 await wheel(L[0],L[1],4,-1); await wheel(R[0],R[1],3,-1); await settle(); const z2=await cams();
 await wheel(L[0],L[1],14,1); await settle(); const z3=await cams(); const dfit=await fitOf(0);
 ok(dfit<1e-6&&same(z3[1],z2[1]),'the wheel out on the Front lands it on its fit exactly and leaves the Back opened, '+dfit+' '+JSON.stringify([z2[1],z3[1]]));
 await whole();

 /* ---- a region opens the panel that owns it ---- */
 const bz=await cams();
 await page.evaluate(()=>bmZoomRegs(BMG.reg.filter(r=>r.grp==='front:Knee'))); await settle();
 const kz=await cams();
 const knees=await page.evaluate(()=>{const P=BM.pan[0];return BMG.reg.filter(r=>r.grp==='front:Knee').map(r=>{const a=bmW2S(r.box[0],r.box[1],0),b=bmW2S(r.box[2],r.box[3],0);
  return [a[0]>=P.x0-1,b[0]<=P.x0+P.w+1,a[1]>=-1,b[1]<=BM.H+1];}).flat();});
 ok(kz[0].z>bz[0].z*2&&same(kz[1],bz[1]),'a region of the front opens the Front\'s panel and not the Back\'s, '+JSON.stringify([bz,kz]));
 ok(knees.length===2*4&&knees.every(Boolean),'a pair is one panel\'s two sides, and both knees stand inside the panel it opened, '+JSON.stringify(knees));
 await whole();
 await page.evaluate(()=>bmZoomRegs(BMG.reg.filter(r=>r.grp==='back:Calf'))); await settle();
 const cz=await cams();
 ok(cz[1].z>bz[1].z*2&&same(cz[0],bz[0]),'a region of the back opens the Back\'s panel and not the Front\'s, '+JSON.stringify([bz,cz]));
 await whole();
 /* its own answer's button does the same */
 const btn=await page.evaluate(()=>{const r=BMG.reg.find(x=>x.v===1&&x.nm==='Upper back');bmOpenKey(r.key,false);const z=document.getElementById('bmzoom');if(!z)return false;z.click();return true;});
 await settle(); const zb=await cams();
 ok(btn&&zb[1].z>bz[1].z*2&&same(zb[0],bz[0]),'Zoom into this region on a back region opens the Back\'s panel and leaves the Front\'s alone, '+JSON.stringify([btn,bz,zb]));
 await page.evaluate(()=>rdClose()); await whole();
 /* a double press, on the figure, in the Back's half */
 const dp=await page.evaluate(()=>{const r=BMG.reg.find(x=>x.v===1&&x.nm==='Calf'&&x.side==='l')||BMG.reg.find(x=>x.v===1&&x.nm==='Calf'),s=bmW2S(r.cx+BMOX,r.cy,1),b=BM.sv.getBoundingClientRect();return [b.left+s[0],b.top+s[1]];});
 await page.mouse.dblclick(dp[0],dp[1]); await settle(); const dz=await cams();
 ok(dz[1].z>bz[1].z*2&&same(dz[0],bz[0]),'a double press on the Back opens the Back\'s panel and leaves the Front\'s alone, '+JSON.stringify([bz,dz]));
 await page.evaluate(()=>rdClose()); await whole(); await page.mouse.move(5,5);

 /* ---- 3. a press is turned into the world through its own panel's camera ---- */
 await wheel(L[0],L[1],2,-1); await wheel(R[0],R[1],3,-1); await page.mouse.move(L[0]+90,L[1]-60); await settle();
 const route=await page.evaluate(()=>{const out=[],P=BM.pan;
  [0,1].forEach(i=>{BMG.reg.filter(r=>r.v===i&&bmIn(BMG,i,r.cx,r.cy)).forEach(r=>{
   const s=bmW2S(r.cx+bmVX(i),r.cy,i);
   if(s[0]<P[i].x0+20||s[0]>P[i].x0+P[i].w-20||s[1]<80||s[1]>BM.H-20)return;
   const pk=bmPick(s[0],s[1]);
   out.push({i:i,nm:r.nm,pi:pk.pi,v:pk.v,own:!!pk.reg&&pk.reg.v===i,
    dw:pk.w?Math.hypot(pk.w[0]-(r.cx+bmVX(i)),pk.w[1]-r.cy):9});});});
  return {n:out.length,seen:[0,1].map(i=>out.filter(o=>o.i===i).length),
   bad:out.filter(o=>o.pi!==o.i||o.v!==o.i||!o.own||o.dw>1e-6).map(o=>o.i+':'+o.nm+' pi '+o.pi+' v '+o.v+' own '+o.own+' dw '+o.dw.toFixed(3))};});
 ok(route.seen[0]>=3&&route.seen[1]>=3,'with the Front and the Back opened to different views, regions of each are pressed in its own panel, '+JSON.stringify(route.seen));
 ok(route.bad.length===0,'every one resolves to its own panel, its own figure and its own world point, through its own camera, '+route.bad.slice(0,4).join(' | '));
 await whole();

 /* ---- 2. each body is centred in its own panel ---- */
 /* viewport widths, and the well is what they leave after the rail: a width
    that leaves the well under 700 is a phone's one figure, which section 4
    holds, so it is passed over here and counted, never silently */
 const measured=[];
 for(const w of [760,1000,1100,1280,1440,1600,2000]){
  await sizeTo(w,1000); await whole(); await page.mouse.move(5,5);
  if((await page.evaluate(()=>bmPanN()))!==2)continue;
  measured.push(w);
  /* the titles' own x, read as they are drawn */
  await page.evaluate(()=>{window.__ttl=[];const o=CanvasRenderingContext2D.prototype.fillText;window.__ftx=o;
   CanvasRenderingContext2D.prototype.fillText=function(t,x,y){if(t==='Front'||t==='Back')window.__ttl.push([t,x,y]);return o.apply(this,arguments);};});
  await fr();await fr();
  const m=await page.evaluate(()=>{CanvasRenderingContext2D.prototype.fillText=window.__ftx;
   const out={W:BM.W,H:BM.H,T:BM.inT,np:bmPanN(),stage:!!BM.stage,ttl:window.__ttl.slice(-2),f:[]};
   const scan=(d,w,h,a)=>{let x0=1e9,x1=-1,y0=1e9,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(d[(y*w+x)*4+3]>=a){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}return [x0,y0,x1+1,y1+1];};
   [0,1].forEach(i=>{const P=BM.pan[i],dpr=BM.dpr;
    /* (a) the body filled through this panel's own transform, scanned */
    const c=document.createElement('canvas');c.width=BM.cv.width;c.height=BM.cv.height;const g=c.getContext('2d');
    bmAct(i);bmTf(g);g.fill(BMG.body[i]);
    const a=scan(g.getImageData(0,0,c.width,c.height).data,c.width,c.height,128).map(v=>v/dpr);
    /* (b) what the still layer really holds for this panel: the opaque man */
    const sd=BM.sctx.getImageData(P.dx0,0,P.dx1-P.dx0,BM.still.height).data,b0=scan(sd,P.dx1-P.dx0,BM.still.height,250);
    const b=[b0[0]/dpr+P.x0,b0[1]/dpr,b0[2]/dpr+P.x0,b0[3]/dpr];
    const row=q=>({l:q[0]-P.x0,r:P.x0+P.w-q[2],t:q[1]-BM.inT,b:BM.H-q[3],cx:(q[0]+q[2])/2-P.cx,cy:(q[1]+q[3])/2-(BM.inT+BM.H)/2});
    out.f.push({i:i,z:P.z0,zOld:Math.min(BM.W/154,(BM.H-24-BM.inT)/102),model:row(a),canvas:row(b),agree:Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]),Math.abs(a[2]-b[2]),Math.abs(a[3]-b[3]))});});
   out.px=BM.pan.map(p=>p.cx);return out;});
  const tol=1.5;
  m.f.forEach(f=>{
   ok(Math.abs(f.model.l-f.model.r)<=tol&&Math.abs(f.canvas.l-f.canvas.r)<=tol&&Math.abs(f.canvas.cx)<=tol,
    'at '+w+' the '+(f.i?'Back':'Front')+' body has the same margin either side in its panel, '+f.canvas.l.toFixed(2)+' and '+f.canvas.r.toFixed(2)+' px (model '+f.model.l.toFixed(2)+' and '+f.model.r.toFixed(2)+')');
   ok(Math.abs(f.model.t-f.model.b)<=tol&&Math.abs(f.canvas.t-f.canvas.b)<=tol,
    'at '+w+' the '+(f.i?'Back':'Front')+' body has the same room above and below, under the band, '+f.canvas.t.toFixed(2)+' and '+f.canvas.b.toFixed(2)+' px (model '+f.model.t.toFixed(2)+' and '+f.model.b.toFixed(2)+')');
   ok(Math.abs(f.z-f.zOld)<1e-9,'at '+w+' the '+(f.i?'Back':'Front')+' body is the size it was before the panels, fitted scale '+f.z.toFixed(4)+' against '+f.zOld.toFixed(4));
   ok(f.agree<=tol,'at '+w+' the '+(f.i?'Back':'Front')+' body\'s drawn pixels are where its camera puts it, '+f.agree.toFixed(2)+' px apart');});
  const tt=m.ttl.map(t=>({t:t[0],d:Math.abs(t[1]-m.px[t[0]==='Back'?1:0])}));
  ok(m.np===2&&!m.stage&&tt.length===2&&tt.every(t=>t.d<=0.75),'at '+w+' the Front and Back titles are centred over their bodies, '+JSON.stringify(tt));
  console.log('   centred at '+w+': '+m.f.map(f=>(f.i?'Back':'Front')+' margins '+f.canvas.l.toFixed(2)+'/'+f.canvas.r.toFixed(2)+' above/below '+f.canvas.t.toFixed(2)+'/'+f.canvas.b.toFixed(2)).join(', '));}
 ok(measured.length>=5,'the centring was measured at five widths or more with both figures up, '+measured.join(', '));
 await sizeTo(1600,1000); await whole();

 /* ---- 5. Whole body leaves no panel opened ---- */
 let wb=await page.evaluate(()=>{const z=document.querySelector('[data-bmwhole]');return !!z&&!z.hidden;});
 ok(wb===false,'at the whole body the Whole body button is not there');
 await wheel(R[0],R[1],5,-1); await settle();
 wb=await page.evaluate(()=>{const z=document.querySelector('[data-bmwhole]');return !!z&&!z.hidden;});
 ok(wb===true,'with only the Back opened, the Whole body button is there');
 const pre=await cams();
 await page.evaluate(()=>document.querySelector('[data-bmwhole]').click()); await settle();
 const post=await cams(), d1=await fitOf(1);
 ok(d1<1e-6&&post[1].t===0&&same(post[0],pre[0]),'it sends the Back home to its fit exactly and the Front is as it was, '+d1);
 wb=await page.evaluate(()=>{const z=document.querySelector('[data-bmwhole]');return !!z&&!z.hidden;});
 ok(wb===false,'and the button goes with it');
 await wheel(L[0],L[1],4,-1); await wheel(R[0],R[1],6,-1); await settle();
 await page.evaluate(()=>document.querySelector('[data-bmwhole]').click()); await settle();
 const both=await page.evaluate(()=>BM.pan.map((p,i)=>{const f=bmFitCam(i);return {d:Math.max(Math.abs(p.cam.x-f.x),Math.abs(p.cam.y-f.y),Math.abs(p.cam.z-f.z)),t:p.camT?1:0,open:bmPZoomed(p)};}));
 ok(both.every(b=>b.d<1e-6&&!b.t&&!b.open)&&!(await page.evaluate(()=>bmZoomed())),'with both opened, one press sends both home and leaves neither opened, '+JSON.stringify(both));
 await wheel(L[0],L[1],3,-1); await settle(); await page.keyboard.press('f'); await settle();
 ok((await fitOf(0))<1e-6&&!(await page.evaluate(()=>bmZoomed())),'the F key does the same, for whichever panel is opened');

 /* ---- 4. one figure up is as it was ---- */
 /* the face is the Front's, as a person who has not turned it finds it; the
    region presses above turned it to the back, and a phone shows what it is told */
 await page.evaluate(()=>bmSetFace('front'));
 await sizeTo(390,844);
 const ph=await page.evaluate(()=>{const T=BM.inT||0,z=Math.min(BM.W/52,(BM.H-24-T)/102),c=BM.pan[0].cam;
  return {one:bmOne(),np:bmPanN(),w:[BM.pan[0].w,BM.pan[1].w],W:BM.W,views:bmViews().join(),
   was:{x:50,y:50.5-T/(2*z),z:z},now:{x:c.x,y:c.y,z:c.z},z0:BM.pan[0].z0,face:BM.face,
   svgs:BM.sv.querySelectorAll('svg[data-bmp]').length,vec:document.querySelectorAll('#emap g.pm-vec path').length};});
 const phOut=await page.evaluate(()=>[BM.pan[0].vec.getAttribute('d')===bmOutline(),BM.pan[1].w]);
 ok(phOut[0]&&phOut[1]===0,'on a phone the one panel carries both outlines for the camera to turn between, and the second panel has no width, '+JSON.stringify(phOut));
 ok(ph.one&&ph.np===1&&ph.w[0]===ph.W&&ph.w[1]===0&&ph.views==='0','on a phone there is one panel, the width of the well, showing the front, '+JSON.stringify({one:ph.one,np:ph.np,w:ph.w,views:ph.views}));
 ok(ph.now.x===ph.was.x&&ph.now.y===ph.was.y&&ph.now.z===ph.was.z&&ph.z0===ph.was.z,'and its camera is the fit it always had, to the digit, '+JSON.stringify([ph.was,ph.now]));
 const seam1=await page.evaluate(()=>new Promise(res=>{const g=BM.ctx,o=g.fillRect,got=[];
  g.fillRect=function(x,y,w,h){if(w<=40&&h>200)got.push([x,y,w,h]);return o.apply(this,arguments);};
  requestAnimationFrame(()=>requestAnimationFrame(()=>{g.fillRect=o;res(got.length);}));}));
 ok(seam1===0,'and no seam is drawn through the one figure, '+seam1);
 /* the turn to the back carries the one camera across the world, as it did */
 const turn=await page.evaluate(()=>new Promise(res=>{const xs=[];bmSetFace('back');const t0=performance.now();
  (function f(){xs.push(BM.pan[0].cam.x);if(performance.now()-t0<900)requestAnimationFrame(f);
   else res({xs:xs,end:BM.pan[0].cam.x,views:bmViews().join(),np:bmPanN()});})();}));
 ok(Math.abs(turn.end-(74+50))<0.05&&turn.views==='1'&&turn.np===1,'the Back button turns the one panel to the back figure, '+JSON.stringify({end:turn.end,views:turn.views}));
 ok(turn.xs.some(x=>x>60&&x<114),'and it glides there across the world rather than cutting, '+turn.xs.slice(0,6).map(x=>x.toFixed(1)).join(' '));
 await page.evaluate(()=>bmSetFace('front')); await settle();
 /* the well is scrolled into view first: at 390 the columns stack with the
    rail first, and since 29 November the rail carries the part grid too, so
    the middle of the well sat under the bottom of an 844 pixel window and
    the wheel turned nothing */
 const pz=await page.evaluate(()=>{BM.sv.scrollIntoView({block:'center'});const b=BM.sv.getBoundingClientRect();return [b.left+b.width/2,b.top+b.height*0.5];});
 await wheel(pz[0],pz[1],4,-1); await settle();
 const pz1=await page.evaluate(()=>({z:BM.pan[0].cam.z/BM.pan[0].z0,open:bmZoomed(),btn:!!document.querySelector('#rbar [data-bmwhole],[data-bmwhole]:not([hidden])')}));
 ok(pz1.z>1.5&&pz1.open&&pz1.btn,'a phone still zooms its one figure and offers the way back, '+JSON.stringify(pz1));
 await page.evaluate(()=>{const z=document.querySelector('[data-bmwhole]');if(z)z.click();}); await settle();
 ok((await fitOf(0))<1e-6,'and Whole body returns the one figure to its fit');
 await sizeTo(1600,1000); await whole();
 await page.mouse.move(5,5);
 await page.evaluate(()=>{rdClose();loadP(PEOPLE.length-1);render();});
}

/* ---------------------------------------------------------------------------
   THE PAIN MAP OPENS BLANK AND IS PAINTED ON.

   Ruled. It used to print every carrying address the moment it was opened,
   which is the instrument answering before it has been asked: a pain map
   exists to be told where it hurts, and one that arrives already covered is
   telling the person instead.

   Three things are held here. Nothing is drawn until a region is painted. The
   regions are on the figure and not only in the row of buttons, and they are
   clipped to the silhouette so a click lands on the arm rather than beside it.
   And painting the region already selected puts the map back to blank, so a
   person is never stuck holding a selection they cannot drop.
--------------------------------------------------------------------------- */
console.log('\n=== the pain map opens blank ===');
{const pm=await page.evaluate(async()=>{
  loadP(PERSON('James')); setTab(TAB.ENERGY); PMLAYER='pain'; PAINPICK=null; render();
  await new Promise(r=>setTimeout(r,60));
  const marks=()=>document.querySelectorAll('#emap .pm-svg .pm-n').length
   +document.querySelectorAll('#emap .pm-svg g[filter] circle').length;
  const o={blank:marks(), regs:document.querySelectorAll('#emap .pm-pr').length,
   bare:PAINREG.filter(x=>!x.box||!x.box.length).length};
  /* every region is reachable and paints something or honestly nothing */
  const el=document.querySelector('#emap .pm-pr[data-reg="torso"]');
  el.dispatchEvent(new MouseEvent('click',{bubbles:true}));
  await new Promise(r=>setTimeout(r,60));
  o.picked=PAINPICK; o.after=marks();
  /* only the picked region's own bands are drawn */
  const want=PAINREG.filter(x=>x.k==='torso')[0].bands;
  o.foreign=pmMarks(compute()).filter(m=>want.indexOf(m.band)<0).length;
  /* painting it again drops it */
  document.querySelector('#emap .pm-pr[data-reg="torso"]')
   .dispatchEvent(new MouseEvent('click',{bubbles:true}));
  await new Promise(r=>setTimeout(r,60));
  o.cleared=PAINPICK; o.back=marks();
  PMLAYER='bands'; PAINPICK=null; render();
  return o;});
 ok(pm.blank===0,'nothing is drawn before a region is painted, got '+pm.blank);
 ok(pm.bare===0,'every pain region carries hit boxes, '+pm.bare+' without');
 ok(pm.regs>=9,'the regions are on the figure, got '+pm.regs+' boxes');
 ok(pm.picked==='torso','painting a region selects it, got '+pm.picked);
 ok(pm.after>0,'and it paints what that region holds, got '+pm.after);
 ok(pm.foreign===0,'and nothing outside its bands, got '+pm.foreign);
 ok(pm.cleared===null,'painting it again clears it, got '+pm.cleared);
 ok(pm.back===0,'and the map goes blank again, got '+pm.back);
 console.log('  blank',pm.blank,' painted',pm.after,' boxes',pm.regs);}

console.log('\n=== 4 field depths, every persona ===');
for(const nm of people){
 const i=people.indexOf(nm);
 await page.evaluate(n=>loadP(n),i);
 await page.evaluate(()=>setTab(TAB.FIELD)); await page.waitForTimeout(80);
 /* THE FIELD'S ENTRANCE IS NOT THE FIGURE. Since 23 October the app opens on
    Discover, so this is the first time the page enters the Field and its
    once a session entrance (enterStart, ui/wheel.js, 900ms) plays here, where
    before it had played at start up and was long over. Measured that day:
    the first person read 105, 91, 105 and 129 hit targets mid entrance and
    181, 136, 150 and 162 once it was over, every other person unchanged. So
    the count waits for the entrance to end, read off enterOver, and is a
    count of the figure and not of the animation. */
 await page.waitForFunction(()=>typeof enterOver!=='function'||enterOver(),null,{timeout:5000});
 let hits=[];
 for(let v=0;v<4;v++){
  const n=await page.evaluate(vv=>{S.view=vv;render();return HIT.length;},v);
  ok(n>100,nm+'/depth'+v+': only '+n+' hit targets');
  hits.push(n);}
 console.log(' ',nm.padEnd(8),'hit targets by depth:',hits.join(' '));}

console.log('\n=== every tab, every persona ===');
for(const nm of people){
 const i=people.indexOf(nm);
 await page.evaluate(n=>loadP(n),i);
 let line=[];
 for(let t=0;t<5;t++){
  await page.evaluate(tt=>setTab(tt),t); await page.waitForTimeout(60);
  const len=await page.evaluate(tt=>{
   const ids=['story','sum','cv','emap','ana'];
   const e=document.getElementById(ids[tt]);
   return tt===2?(typeof HIT!=='undefined'?HIT.length:0):(e?e.textContent.trim().length:0);},t);
  /* YOU, TAB0, IS THE ONE REAL EXCEPTION TO THE FLOOR BELOW, not a flake. The
     blank custom persona has written nothing, so the Journal correctly shows
     only the short "where to start" prompt ("What are we talking about
     today?", measured 32 characters) instead of a reading, per the 23
     October ruling that an unread surface shows the four doors and not a
     stale page. Every other persona/tab pair has real content and clears 50;
     this one pair is the one place a short page is the product working, so
     it gets its own floor instead of weakening the real check for everyone
     else. Confirmed by running tests/sound.js and this block alone, twice,
     before this was trusted as real rather than timing noise.*/
  const floor=(nm==='You'&&t===0)?20:50;
  ok(len>floor,nm+'/tab'+t+': content length '+len);
  line.push(len);}
 console.log(' ',nm.padEnd(8),line.join('  '));}

console.log('\n=== drills open and close ===');
await page.evaluate(()=>{loadP(PERSON('James'));setTab(TAB.FIELD);});   // James, heavily loaded
await page.waitForTimeout(120);
const drills=await page.evaluate(()=>{
 const out={};
 runCoreDrill(); out.core=document.getElementById('rdrill').textContent.length;
 runLawDrill(SI[0]); out.law=document.getElementById('rdrill').textContent.length;
 runNodeDrill(W[0]); out.node=document.getElementById('rdrill').textContent.length;
 runCellDrill(0,0); out.cell=document.getElementById('rdrill').textContent.length;
 runSpDrill('sign','Leo'); out.sp=document.getElementById('rdrill').textContent.length;
 const r=compute(); if(r.sabs.length){runDrill(r.sabs[0]);out.pat=document.getElementById('rdrill').textContent.length;}
 rdClose(); out.closed=document.getElementById('rdrill').textContent.length;
 return out;});
Object.keys(drills).forEach(k=>{
 if(k==='closed')ok(drills[k]===0,'drill closes, got '+drills[k]);
 else ok(drills[k]>120,k+' drill too short: '+drills[k]);});
console.log(' ',JSON.stringify(drills));

console.log('\n=== the wisdom school, the deck and the record ===');
const kb=await page.evaluate(()=>{
 setTab(TAB.KNOW); kbRender();
 /* scoped to #knowbody. Games folded into Knowledge and its two chooser tabs
    are also .kb-t, so an unscoped count reads 13. The eleven being asserted
    are the knowledge sections. */
 const secs=[...document.querySelectorAll('#knowbody .kb-t')].length;
 /* .kb-row, and the card is gone. The card was 236 by 150 carrying a 19 pixel
    glyph, nine tenths of one percent of its own area, plus three clamped lines
    of subtext that were 78 percent of every character on the page. The owner
    ruled the entry down to four things: the icon, the percent, the word and
    what it is associated with. Measured after the change, counted in a
    screenshot: twelve entries above the fold became thirty nine at 1600 and
    one became six on a phone. */
 const rows=()=>document.querySelectorAll('.kb-row').length;
 /* the addresses deck by name, not by whichever section opens by default.
    round KZ reversed KB_SECS to open on the universal laws, and this count
    is asserted against the 112 addresses regardless of which deck a person
    lands on first. */
 KB_SEC='addr'; kbRender(); const all=rows();
 /* search narrows, and a term that is in no table finds nothing anywhere */
 KB_Q='fear'; kbRender(); const hit=rows();
 KB_Q='zzzznotathing'; kbRender();
 const none=rows(), foundAll=[...document.querySelectorAll('.kb-t b')].reduce((a,b)=>a+ +b.textContent,0);
 KB_Q=''; kbRender();
 /* every section renders and every row opens something */
 let opened=0, empty=[], walked=0, marks={};
 ['addr','fetter','sab','hcx','law','mask','dom','arch','gate','card','seat','harm','gloss'].forEach(k=>{
  KB_SEC=k; kbRender();
  if(!document.querySelectorAll('.kb-row').length){empty.push(k);return;}
  walked++;
  /* THE FORMULA ROW STANDS BESIDE LAW AND HARM, NOT INSIDE EITHER. kbRender's
     own showCq prints kbFormulaRow() on both deck pages because the formula
     is what their cards add up to, not a 22nd law or a 28th universal law.
     data-kbk carries its real kind (kbRowHtml), so the count below reads
     what law and harm actually hold rather than what the page also shows
     beside them. */
  {const cards=[...document.querySelectorAll('.kb-row')].filter(c=>c.getAttribute('data-kbk')!=='cq');
   /* A MARK IS NOT ALWAYS A PATH, AND THE GLYPH IS NOT THE FIRST SVG IN THE
      ROW. crBadge draws two svgs: .crb-a, the charge ring, identical shape
      on every row; .crb-g, the glyph itself. The dual-pole open state draws
      its glyph as two bare circles with no <path>, so reading the row's
      first <path> happened to land on the glyph for every other state by
      accident, found none for open, and called a real, visible mark blank.
      Read the glyph svg by its own class, whatever shapes it is made of. */
   const ps=cards.map(c=>{const a=c.querySelector('.crb-g svg');
    return a?a.innerHTML:null;});
   /* THE MARK ON A ROW IS COMPOSED OF TWO CHANNELS and one of them is colour.
      Counting the path alone counts half the mark and would have reported the
      fetters deck as seven marks when the seat is what separates a Root Fear
      from a Solar Anger. The pair is what a person distinguishes, so the pair
      is what is counted. */
   const pairs=cards.map((c,i)=>(c.style.getPropertyValue('--c')||'')+'|'+(ps[i]||''));
   marks[k]={n:ps.length, uniq:new Set(ps.filter(Boolean)).size,
    pair:new Set(pairs).size, blank:ps.filter(x=>!x).length};}
  document.querySelector('.kb-row').click();
  if(document.getElementById('rdrill').textContent.length>40)opened++;});
 KB_SEC='addr'; KB_Q=''; kbRender();
 /* what the deck chip prints, and how many rows carry no figure */
 const chipEl=[...document.querySelectorAll('#knowbody [data-kb]')]
  .find(e=>e.getAttribute('data-kb')==='addr');
 const chip=chipEl?(chipEl.querySelector('b')||{}).textContent:'';
 const dash=[...document.querySelectorAll('.kb-rv.off')].length;
 /* the deck deals only from what is held, and a card names a real address */
 loadP(PERSON('James')); const pool=deckSize(), held=compute().loaded.length;
 deckDeal(); const card=DECK_CARD; deckClose();
 const rail=[...document.querySelectorAll('.lsec-hd span')].map(e=>e.textContent.trim());
 /* THE WORD MOVED OFF THE FACE OF THE CONTROL, 14 November: the five tabs
    are icons only now, "I just want icons, not full words, on one
    horizontal row," so textContent is a count digit or empty and the word
    this check wants is read off aria-label (and title carries the same
    word as the tap reachable fallback this product already uses). */
 /* THE FIVE TABS ARE GONE, 18 November: the stack is six levels now, each a
    header, and the child emotions' header carries the name in its aria-label
    where the tab did. Read off the headers in the order they stand. */
 const stack=[...document.querySelectorAll('#rpanel .stk-lv .stk-lh,#stack')]
  .map(e=>(e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' '));
 const text=document.body.innerText;
 return {secs,all,hit,none,foundAll,opened,walked,marks,empty,pool,held,chip,dash,rail,stack,text,
  cardIsHeld:!!(card&&card.n&&card.n.sq>=4), rank:card?card.rank:0,
  names:[...document.querySelectorAll('[data-kb]')].map(e=>e.textContent.trim()
   .replace(/\s+\d+$/,''))};});
/* ASSERT THE DECKS, NOT HOW MANY THERE ARE. This pinned the count at eleven,
   so adding Masks failed it while nothing was wrong, and renaming a deck to a
   word a person could find would have passed it while everything was. What
   matters is that every deck the codex claims to hold is reachable by name.
   The owner asked where the stack and the universal laws were: both were here
   under names that did not say what they held, so those two are named here. */
{const want=['Fetters','Child emotions','Saboteurs','Hyper complexes','Laws of Moral Integrity','Masks',
  'Domains','Archetypes','Laws of Action','The cards','The stack','Universal laws'];
 const miss=want.filter(w=>kb.names.indexOf(w)<0);
 ok(miss.length===0,'every deck is reachable by name'
  +(miss.length?', missing '+miss.join(', '):'')+', '+kb.names.length+' decks');
 ok(kb.names.indexOf('The catalog')<0&&kb.names.indexOf('The 76 laws')<0,
  'and neither old name survives');
 /* ONE WORD PER CONCEPT, AND THIS ONE WAS CARRYING TWO.

    The owner: "I do not know the difference between a node and a fetter the
    way you are using it. A fetter is a node. The fetters are the 108. Which
    you listed here between fear, anger, shame, these are the nine child
    emotions. Very different."

    He is right and the product's own glossary already agreed with him: a
    fetter is "a named conditional response pattern resident at a specific
    node address, one per physical node". That is the 112. The nine are the
    poled axes those patterns run on.

    So the deck of addresses is Fetters and the deck of nine is Child
    emotions, and neither old label may come back. The keys did not move:
    addr and fetter are identity and identity is never renamed here, which is
    why this asserts on what a person reads rather than on a key. */
 ok(kb.names.indexOf('Nodes')<0,
  'and the deck of addresses is no longer called Nodes');
 /* and on 22 October the three sets of laws took one scheme, so neither name
    the decks carried before it may come back either */
 ok(kb.names.indexOf('Laws')<0&&kb.names.indexOf('Moral integrity')<0&&kb.names.indexOf('Gates')<0,
  'and the twenty one are the Laws of Moral Integrity and the six the Laws of Action, not Laws, Moral integrity or Gates');
 /* the glossary is not a deck. A name is glossed once, in one table, and the
    search shows it; fifty six rows whose whole content is a definition are an
    answer to a question rather than a deck of readings. */
 ok(kb.names.indexOf('Glossary')<0,
  'and the glossary is not a deck, it is what the search answers with');
 /* THE RENAME REACHES EVERY SURFACE OR IT IS NOT A RENAME. The codex is one
    of three places the nine are named. The left rail's fourth section held
    their sliders and the right rail's stack counts them, and a word that
    moves in one place and not the others is how this product ends up with two
    vocabularies for one thing, which is what it just finished removing.

    CHANGED 18 NOVEMBER, his words: "I also asked you to remove the child
    emotions because we're going to have the person do self-reporting in the
    diagnostic." The left rail's Child emotions section, with its eighteen
    sliders, is gone, so this check, which asked that the section be there
    under that name, now asks that it be gone. The word itself still reaches
    the stack's own tab, which the check after the next one holds. */
 ok(kb.rail.indexOf('Child emotions')<0,
  'the left rail has no Child emotions section any more, 18 November, got '+kb.rail.join(', '));
 ok(kb.rail.indexOf('Fetters')<0,
  'and the rail no longer calls the nine fetters');
 /* the word moved off the tab's face to its aria-label, 14 November, but
    the name itself is unchanged: child emotions, not fetters. */
 /* THE STACK LEFT THE RAIL, 30 November (THE DISPLAY, ui/insightui.js): "anything
   that is beneath a summary panel... we're going to cut that out". Its child
   emotions level was where this held the name; the name is held on the deck
   that carries them, and the rail is held to draw no level at all. */
ok(kb.stack.length===0&&kb.names.indexOf('Child emotions')>=0,
  'the rail draws no stack level and the child emotions keep their name on their deck, got '+JSON.stringify({levels:kb.stack.length}));
 ok(!/child fetter/i.test(kb.text),
  'and the phrase child fetter reaches no surface');}
/* ALL 112, NEVER 108. W is the 108 somatic addresses and the four field
   anchors carry Field-Above and Field-Below, which are not seats, so they fell
   out of W and appeared in no deck: the surface that exists to list every
   address was showing 108 of the 112 the product states. A deck chip counting
   its own rows would have printed 108 to a person, and the count stated to
   users is 112. The four are in.

   CHANGED 25 SEPTEMBER. This asserted four en dashes, because the engine
   forced the four to 0 and computed nothing for them. The owner ruled they
   are SQ like the rest, each taking the mean of the seat it extends, so they
   carry a figure now and no row on the deck is a dash. */
ok(kb.all===112,'the fetters deck carries all 112 addresses, got '+kb.all);
ok(kb.chip==='112','and the deck chip says 112, got '+kb.chip);
ok(kb.dash===0,'and every one carries a figure, the four outside included, dashes '+kb.dash);
ok(kb.hit>0&&kb.hit<kb.all,'search narrows, '+kb.all+' to '+kb.hit);
ok(kb.none===0&&kb.foundAll===0,'a term in no table finds nothing in any section');
ok(kb.empty.length===0,'every section has rows, empty: '+kb.empty.join(','));
/* every deck that has cards opens a drill from the first of them. Counted
   against the decks walked rather than a literal, for the same reason as
   above: a new deck is a reason to check it opens, not a reason to fail. */
ok(kb.opened===kb.walked,'every section opens a drill, got '+kb.opened
 +' of '+kb.walked);

/* ---------------------------------------------------------------------------
   IF IT HAS A NAME, IT HAS AN ICON.

   Ruled by the owner, and the codex was the place it was least true. Every card
   read its glyph off its seat, so the twenty one Laws printed seven glyphs
   between them, the seventy six universal laws printed one, the thirty nine
   saboteurs printed one, and the six masks had no deck to print in.

   The rule is not one mark per card. A saboteur's identity is its
   hypercomplex and a universal law's is its axis, so those decks carry one
   mark per family, which is a deliberate count and not a fallback. What is
   refused is a deck of many cards showing a single mark, which is the shape
   the bug had, and any card with no mark at all.
--------------------------------------------------------------------------- */
/* THE FETTERS DECK COMPOSES ITS MARK, AND BOTH CHANNELS ARE THE MARK.

   112 named addresses wore seven marks between them, sixteen rows to a mark,
   which is the icon rule inverted: if it has a name it has an icon. Nobody is
   drawing 112 marks and nobody has to. Every address already states its axis
   and every axis already has a mark, and the seat is already the ring's
   colour. So the colour around the mark is the seat and the mark inside it is
   the axis. Two tables that both ship, nothing new drawn.

   Measured on the running deck: the pair takes the distinct marks from 7 to
   40 and the worst collision from 21 rows to 10. Asserted as a floor, because
   a new axis is a reason to have more marks and never a reason to fail.

   RECALIBRATED 28 OCTOBER. That 40 described the old per-node icon design.
   The locked dual-pole design (section 106 of the look-dev ruling) draws one
   of five live-state glyphs per address instead, which is a deliberate
   shrink in mark variety for a clearer reading, not a regression, and the
   stale floor of 30 failed every run against a design it was never measuring.
   Read off a real browser on James, the heaviest roster persona, with the
   row's own glyph svg (.crb-g svg), not the first path in the row: the ring
   arc drawn behind it is also an svg and has no path, which is a second,
   separate bug this same recalibration fixed, see the mark reader above. */
{const want={law:21, mask:5, sab:6, fetter:9};
 /* harm was 27 until 5b672b79, 21 November, his note "every law wears its
    own mark" (HARM_IC, engine/data/kb.js): the HARM deck now carries one
    distinct mark per card, so it is held to its own card count, read off
    the run, rather than to a typed number. */
 const one={harm:1};
 /* mask was 6, round NE: Professional hidden and not calculated, so the
    deck reads five distinct mask marks now, not a regression. */
 const floor={addr:18};
 Object.keys(floor).forEach(k=>{const m=kb.marks[k];
  ok(m&&m.pair>=floor[k],'the '+k+' deck composes its mark, '
   +(m?m.pair:0)+' distinct seat and glyph pairs against a floor of '+floor[k]
   +(m?', on '+m.uniq+' glyphs':''));});
 const bad=[];
 Object.keys(kb.marks).forEach(k=>{
  const m=kb.marks[k];
  if(m.blank)bad.push(k+': '+m.blank+' cards with no mark');
  if(one[k]&&m.uniq!==m.n)
   bad.push(k+': '+m.uniq+' marks on '+m.n+' cards, expected one each');
  else if(want[k]!==undefined&&m.uniq!==want[k])
   bad.push(k+': '+m.uniq+' marks, expected '+want[k]);
  else if(want[k]===undefined&&m.n>3&&m.uniq<2)
   bad.push(k+': '+m.n+' cards sharing one mark');});
 ok(bad.length===0,'every card wears a mark and no deck collapses to one'
  +(bad.length?'  '+bad.join(' | '):''));}
ok(kb.pool===kb.held,'the deck is exactly what is held, '+kb.pool+' against '+kb.held);
ok(kb.cardIsHeld,'a dealt card is an address that is actually carrying');
ok(kb.rank>=1&&kb.rank<=13,'the rank is a card rank, got '+kb.rank);

/* ============================================================
   A PRESS ON KNOWLEDGE ANSWERS ON THE SCREEN. 5 November, his words: "I
   can't click on anything and have it open up and show me what these things
   mean." Every check above reads #rdrill's text after a press, and #rdrill
   lives in the right column, which is shut on this page by his round RB
   ruling. So the text was there and the gate was green while the answer
   measured 0 by 0 at both widths for every row on the page. These presses
   are made with the mouse, and what is asserted is what a person sees: the
   element under the pointer is the answer.

   RESTORED 16 November. This block was written on 5 November (5f89048a)
   beside the fix, and the rescue that brought the fix to this branch
   (b33e7521) carried ui/knowledge.js and ui/drills.js and left this block
   behind, so the layer that puts the answer on screen had no gate at all,
   which is exactly how it went unseen the first time. Checked again before
   it went back in: a probe pressing every row of every deck with the mouse
   fails all of them on the committed build at 15f6952b (0 by 0) and passes
   all of them on this one, at 1600 and at 390.

   Two checks changed on the way back, both because the code moved on. E43,
   Responsibility, has its text on file now, so the honest gap is asserted on
   a fetter, the deck that still has none. And the formula's count is read
   off SI, never typed: this file has been bitten by a typed count before.

   ONE TRAP FOR WHOEVER PROBES THIS BY HAND. The boot sheet's skip trap
   (shell/body.html) eats the first press made while the overture stands,
   and its click, on purpose. A probe that loads, waits two and a half
   seconds and presses a row reads that as "the first press on Knowledge does
   nothing", which is the probe's bug: the sheet is still up and a person is
   looking at it. By this point in this file it is long gone.
   ============================================================ */
console.log('\n=== a press on knowledge answers on the screen ===');
for(const [w,h] of [[1600,1000],[390,844]]){
 await page.setViewportSize({width:w,height:h});
 /* the walk above presses a row in every deck and leaves the last answer
    open, which is a modal over the page now, so it is closed the way a
    person closes it before these presses */
 await page.evaluate(()=>{rdClose(); loadP(PERSON('Ana')); KB_Q=''; KB_SEC='all'; KB_SEAT='Crown';
  setTab(TAB.KNOW); render(); kbRender();});
 await page.waitForTimeout(150);
 const seen=async (nm,sel)=>{
  const row=page.locator(sel||'#knowbody .kb-row',nm?{hasText:nm}:undefined).first();
  await row.scrollIntoViewIfNeeded(); await row.click(); await page.waitForTimeout(120);
  const r=await page.evaluate(()=>{const d=document.getElementById('rdrill'), b=d.getBoundingClientRect();
   const x=Math.min(innerWidth-2,Math.max(1,b.left+b.width/2)), y=Math.min(innerHeight-2,Math.max(1,b.top+24));
   const at=document.elementFromPoint(x,y);
   return {w:Math.round(b.width),h:Math.round(b.height),hit:!!(at&&d.contains(at)),
    text:(d.textContent||'').replace(/\s+/g,' ')};});
  return r;};
 const lawRow=await seen('All Is One');
 ok(lawRow.hit&&lawRow.w>0&&lawRow.h>0,'at '+w+', a press on All Is One puts its answer on the screen, '+lawRow.w+' by '+lawRow.h);
 ok(/One field\. One source\./.test(lawRow.text),'at '+w+', and the answer is the book\'s text for it');
 /* escape is one of the ways a drill closes, and the panel goes home */
 await page.keyboard.press('Escape'); await page.waitForTimeout(80);
 const shut=await page.evaluate(()=>({layer:!!(document.getElementById('kbans')&&!document.getElementById('kbans').hidden),
  home:!!document.getElementById('rdrill').closest('.lsec')}));
 ok(!shut.layer&&shut.home,'at '+w+', escape closes the answer and hands the panel back to the rail, '+JSON.stringify(shut));
 const unity=await seen('Unity');
 ok(unity.hit,'at '+w+', a press on Unity answers on the screen');
 ok(/What it is\s*The field is not divided\./i.test(unity.text),
  'at '+w+', and a Law of Moral Integrity says what it is before how it runs through you');
 await page.evaluate(()=>rdClose());
 /* the fetters are the largest deck and the one row that is drawn as a pole
    bar rather than a ring, so a press on one is its own check */
 await page.evaluate(()=>{KB_SEC='addr'; kbRender();});
 const fet=await seen(null,'#knowbody .kb-row.kbp');
 ok(fet.hit&&fet.w>0&&fet.h>0,'at '+w+', a press on a fetter puts its answer on the screen, '+fet.w+' by '+fet.h);
 await page.evaluate(()=>{rdClose(); KB_SEC='all'; kbRender();});}
await page.setViewportSize({width:1600,height:1000});
{const o=await page.evaluate(()=>{
  loadP(PERSON('Ana')); KB_Q=''; KB_SEC='all'; KB_SEAT='Crown'; setTab(TAB.KNOW); kbRender();
  const body=document.getElementById('knowbody');
  const panels=[...body.querySelectorAll('[data-kbpn]')].map(e=>e.getAttribute('data-kbpn'));
  const hdr=(body.querySelector('.kb-hdr')||{}).textContent||'', ph=(document.getElementById('kbq')||{}).placeholder||'';
  /* the formula's door is the core drill */
  const cq=[...body.querySelectorAll('.kbs-cq .kb-row')][0]; if(cq)cq.click();
  const core=document.getElementById('rdrill').textContent;
  rdClose();
  /* CHANGED 20 NOVEMBER, round LY. A fetter had no meaning on file and the
     wisdom school said so; each of the 108 now carries one line composed from
     its own row, under the Source AI mark. So this asks that the line prints
     and wears the mark, and the gap moves to a child emotion the book and
     CHILD still disagree on, Fear, which keeps it until he rules. And the
     two they agree on print the book's words, unmarked. */
  KB_SEC='addr'; kbRender();
  const fx=kbRows('addr').filter(x=>BANDS.indexOf(x.o.b)>=0)[0]; kbOpen(fx);
  const fd=document.getElementById('rdrill');
  const said={t:fd.textContent, want:addrSay(fx.o), mark:!!fd.querySelector('.src-ai .src-mk')}; rdClose();
  /* CHANGED 22 NOVEMBER. 74564639 moved Fear's opposite to Safety, the
     book's own E60, so the book and CHILD no longer disagree on any child
     emotion and Fear now prints the book's entry like Shame below. The gap
     check holds that instead: Fear's line is the book's, unmarked. */
  kbOpen(kbRows('fetter').filter(x=>x.o.nm==='Fear')[0]);
  const gd=document.getElementById('rdrill');
  const gap={t:gd.textContent, mark:!!gd.querySelector('.src-ai')}; rdClose();
  kbOpen(kbRows('fetter').filter(x=>x.o.nm==='Shame')[0]);
  const shd=document.getElementById('rdrill');
  const shame={t:shd.textContent, mark:!!shd.querySelector('.src-ai')}; rdClose();
  /* an inferred saboteur says its composed line, marked */
  const inf=kbRows('sab').filter(x=>x.o.unnamed&&!computeSeen().sabs.some(s=>s.nm===x.o.nm))[0];
  let infs={t:'',want:'',mark:false};
  if(inf){kbOpen(inf); const d=document.getElementById('rdrill');
   infs={t:d.textContent,want:INFER_SAY[inf.o.nm]||'',mark:!!d.querySelector('.src-ai .src-mk')}; rdClose();}
  /* the hyper complex deck opens each family on its own record */
  const hx=kbRows('hcx'), hopen=hx.map(x=>{kbOpen(x); const t=document.getElementById('rdrill').textContent; rdClose();
   return t.indexOf(x.o.nm)>=0&&t.length>120;}).filter(Boolean).length;
  KB_SEC='all'; kbRender();
  /* a Body page press on a mask still answers in the rail, never in the layer */
  setTab(TAB.MASKS); render(); kbOpen({k:'mask',o:MASKS[0]});
  const inRail=!!document.getElementById('rdrill').closest('.lsec'); rdClose();
  /* and the page is left as the knowledge block above left it */
  loadP(PERSON('James')); setTab(TAB.KNOW); render();
  return {panels,hdr,ph,core,gap,said,shame,infs,hx:hx.length,hopen,inRail,n:SI.length};});
 ok(o.panels[0]==='cq'&&o.panels.indexOf('Crown')>0,'the coherence formula comes before the seat page that lists the universal laws, '+o.panels.join(','));
 ok(!/codex/i.test(o.hdr+o.ph)&&!/Crown down to root/.test(o.hdr),'the codex label, its search wording and the seat order line are gone, header "'+o.hdr+'", search "'+o.ph+'"');
 ok(new RegExp('The '+o.n+' laws, each read from nothing to ten, added together').test(o.core),'the formula opens the core drill, which states the ruled formula over '+o.n+' laws');
 ok(!!o.said.want&&o.said.t.indexOf(o.said.want)>=0&&!/No meaning on file yet\./.test(o.said.t),'a fetter in the wisdom school prints its own composed line, not the gap');
 ok(o.said.mark,'and that line wears the Source AI mark, because it is not the book');
 ok(/The most fundamental contraction\./.test(o.gap.t)&&!/No meaning on file yet\./.test(o.gap.t)&&!o.gap.mark,'Fear, now on the book\'s own opposite, Safety, prints the book\'s entry, no gap and no Source AI mark');
 ok(/The deepest collapse\./.test(o.shame.t)&&!o.shame.mark,'Shame, where they agree, prints the book\'s own entry and wears no Source AI mark');
 ok(!!o.infs.want&&o.infs.t.indexOf(o.infs.want)>=0&&o.infs.mark,'an inferred saboteur prints its composed line under the mark');
 ok(o.hx>0&&o.hopen===o.hx,'every hyper complex in its deck opens on its own record, '+o.hopen+' of '+o.hx);
 ok(o.inRail,'a mask opened from the Body page still answers in the rail');}

const rec=await page.evaluate(()=>{
 const p=CURP; p.history=[];
 for(let i=0;i<5;i++){CHARGES.forEach(c=>{S.charge[c]=Math.max(0,(S.charge[c]||3)-0.3);});
  p.history.push(snapshot(p));}
 setTab(TAB.ANALYTICS); anaRender();
 const pts=document.querySelectorAll('.rec-p').length;
 const rows=document.querySelectorAll('.rec-row').length;
 /* clicking an end moves it and the two never collapse onto one */
 document.querySelectorAll('.rec-p')[2].click();
 const same=(REC_A===REC_B);
 return {pts,rows,same,a:REC_A,b:REC_B};});
ok(rec.pts===5,'the record shows every snapshot, got '+rec.pts);
ok(rec.rows===10,'and ten measured rows, got '+rec.rows);
ok(!rec.same,'the two ends never collapse onto one snapshot, A '+rec.a+' B '+rec.b);

console.log('\n=== persistence: save, reload, read back ===');
/* The store must be bound through bindStore(), or pPersist() refuses every
   write. This is the gate that would have caught the shipped app writing
   nothing while reporting storage as blocked. */
const pers=await page.evaluate(()=>{
 const bound=STORE_BOUND; const okp=pPersist();
 return {bound, persist:okp, err:SAVE_ERR, keys:Object.keys(localStorage), n:PROFILES.length};});
ok(pers.bound===true,'store is bound through bindStore, got '+pers.bound);
ok(pers.persist===true,'pPersist reports success, got '+pers.persist+' '+pers.err);
ok(pers.keys.indexOf('source.profiles')>=0,'profile key present in localStorage: '+pers.keys.join(','));
await page.reload(); await booted(page); await page.waitForTimeout(900);
/* PROFILES hydrates lazily from the store on the first intake render, so the
   honest check after reload is what the store holds, not the in-memory array. */
const back=await page.evaluate(()=>({n:pStore().length, bound:STORE_BOUND}));
ok(back.n===pers.n&&back.n>0,'profiles survive reload: '+pers.n+' saved, '+back.n+' read back');
ok(back.bound===true,'store bound after reload');

console.log('\n=== games ===');
const gm=await page.evaluate(()=>{
 loadP(PERSON('Tomas')); setTab(TAB.GAMES); GAME='lg'; gmRender(); lgStart();
 const dealt=LG.cards.length;
 /* the deal is shuffled, so the kind of card at a given index is not fixed.
    each assertion picks a card of the kind it is about. A printed card says
    different things on the two sides and needs both run; an axes card is one
    bilateral statement and clears in one pass. */
 let pr=-1, bi=-1;
 LG.cards.forEach((c,i)=>{const L=lgLine(c.n);
  if(L.split&&pr<0)pr=i;
  if(!L.split&&/Letting go card/.test(L.src)&&bi<0)bi=i;});
 /* the printed card: a line, its paired truth, and both poles required */
 lgTurn(pr); const said=(document.querySelector('.gm-line')||{}).textContent||'';
 const truth=(document.querySelector('.gm-line.tru')||{}).textContent||'';
 lgTurn(pr);
 const half=LG.cards[pr].m&&!LG.cards[pr].f, counted=LG.turned, face=LG.cards[pr].face;
 LG.pole='f'; LG.cards.forEach(c=>{c.face=false;}); LG.open=null; LG.turned=lgCount();
 lgTurn(pr); const other=(document.querySelector('.gm-line')||{}).textContent||'';
 lgTurn(pr); const both=LG.cards[pr].m&&LG.cards[pr].f, after=LG.turned;
 /* the bilateral card: its truth is the install the card actually prints, and
    one pass clears it. Synthesising a truth from the coherent pole produced
    "that I am worth", so the card's own sentence is the only right source. */
 LG.pole='m'; LG.cards.forEach(c=>{c.face=false;}); LG.open=null; gmRender();
 lgTurn(bi); const biTru=(document.querySelector('.gm-line.tru')||{}).textContent||'';
 lgTurn(bi); const biClear=lgDone(LG.cards[bi]), biOne=LG.cards[bi].m&&!LG.cards[bi].f;
 /* every dealt line is the catalog's, never a sentence the catalog does not hold */
 const srcs=new Set(); LG.cards.forEach(c=>{srcs.add(lgLine(c.n).src);});
 lgStop();
 /* the deck never deals the same address twice */
 const ids=LG.cards.map(c=>c.n.i), uniq=new Set(ids).size;
 GAME='mt'; mtStart();
 const cards=MT.cards.length, pairs=new Set(MT.cards.map(c=>c.id)).size;
 const idx=[]; MT.cards.forEach((c,i)=>{if(c.id===0)idx.push(i);});
 mtTurn(idx[0]); mtTurn(idx[1]);
 const found=MT.found, opened=(document.querySelector('.gm-on')||{}).textContent||'';
 /* two that do not match do not stay face up */
 const a=MT.cards.findIndex(c=>!c.done), b=MT.cards.findIndex((c,i)=>!c.done&&c.id!==MT.cards[a].id&&i!==a);
 mtTurn(a); mtTurn(b); const locked=MT.lock;
 loadP(0);
 return {dealt,said,truth,half,counted,face,other,both,after,biTru,biClear,biOne,
  srcs:[...srcs],uniq,cards,pairs,found,opened,locked};});
ok(gm.dealt===24,'the run deals twenty four, got '+gm.dealt);
ok(gm.uniq===24,'and never the same address twice, got '+gm.uniq+' distinct');
/* THE SIX CHANNELS, RULED 26 SEPTEMBER, all six in one sentence. This
   accepted either of two nine word rosters, which is how two lists for one
   slot went unnoticed: the gate was written to pass on both. One stem now. */
const SIXSTEM='I am letting go of believing, perceiving, thinking, behaving, acting, and feeling that I am ';
ok(gm.said.indexOf(SIXSTEM)===0,'a turned card speaks the six channels: '+gm.said);
ok(/^I now embody the truth that I am /.test(gm.truth),
  'and the embodied truth paired to it: '+gm.truth);
ok(gm.half&&gm.counted===0&&!gm.face,
  'one pole of a printed card does not clear it, both channels must run');
ok(gm.other&&gm.other!==gm.said,'the other pole is a different sentence at the same address');
ok(gm.both&&gm.after===1,'both poles clear the printed card, got '+gm.after);

/* THE RELEASE A PERSON RUNS PRINTS THE LINE IT IS RUNNING, AND THE LINE CARRIES
   THE SIX. Before this the release card printed the address and a label like
   "Right limit, line 1" and no sentence at all, so none of the channel lists
   in the catalog reached the one surface that spends allowance. Driven through
   the real buttons, Begin then Skip the opening, then walked across every line
   of the plan it was shown. Closed rather than finished, so nothing is spent. */
const relsix=await page.evaluate(()=>{
 loadP(0); setTab(TAB.FIELD); render();
 const ids=W.filter(n=>n.cf).sort((a,b)=>b.sq-a.sq).slice(0,3).map(n=>n.i);
 relPick(ids);
 const o={plan:RUN.plan.length, begin:!!document.getElementById('relgo'), lines:[]};
 if(!o.begin){relClose(); return o;}
 document.getElementById('relgo').click();
 /* #346, 13 December: Release now lands on a held ready screen first, and
    its own Begin (relbegin) is the press into the opening */
 document.getElementById('relbegin').click();
 document.getElementById('relskip').click();
 clearInterval(RUN.timer);
 /* the half and the side moved from the static eyebrow to the carousel's own
    sticky row heading, round LY: the eyebrow read "Release, left channel"
    outside the list and the heading inside it read the same words, and his
    own instruction cut the first and kept the second. */
 const rd=()=>{const el=document.querySelector('#rel .rel-line');
  return {key:RUN.plan[RUN.idx], text:el?el.textContent:null,
   eye:(document.querySelector('#rel .rel-cr-h')||{}).textContent||''};};
 o.first=rd();
 for(let i=0;i<RUN.plan.length;i++){RUN.idx=i; relRender(); o.lines.push(rd());}
 o.unique=(CURP.meter.unique||[]).length;
 relClose();
 o.after=(CURP.meter.unique||[]).length;
 return o;});
ok(relsix.begin&&relsix.plan>0,'the release offers a run on the person\'s own record, '+relsix.plan+' lines');
ok(relsix.first.text&&relsix.first.text.indexOf(SIXSTEM)===0,
 'the first line of a live release runs the six channels: '+relsix.first.text);
{const lim=relsix.lines.filter(l=>/limit$/.test(String(l.key).split(':')[1]));
 const tru=relsix.lines.filter(l=>/truth$/.test(String(l.key).split(':')[1]));
 const bad=lim.filter(l=>!l.text||l.text.indexOf(SIXSTEM)!==0);
 ok(lim.length>0&&bad.length===0,'every release line of the run carries the six, '
  +lim.length+' checked'+(bad.length?'  '+bad.map(l=>l.key+' '+l.text).join(' | '):''));
 ok(tru.length>0&&tru.every(l=>l.text&&l.text.indexOf('letting go')<0),
  'and every reframe line installs rather than releasing again, '+tru.length+' checked');
 /* the side and the phase are still named above the line, in the carousel's
    own sticky heading now rather than a second, static line outside the
    list: round LY cut the duplicate and kept this one. The six sit inside
    the four blocks, they do not replace them. The heading is the book's
    order of telling it, the half and then the side, "Release, left channel",
    with the pole named after it where one exists. */
 ok(relsix.lines.every(l=>/^(Release|Reframe), (left|right) channel/.test(l.eye)),
  'every line still names its half and side: '+relsix.lines.map(l=>l.eye).slice(0,4).join(' | '));
 /* LEFT FIRST, the book's order at 2401: left release, right release, left
    reframe, right reframe, at every address. */
 const ord=relsix.lines.map(l=>String(l.key).split(':')[1]).slice(0,4).join(' ');
 ok(ord==='Llimit Rlimit Ltruth Rtruth','an address runs left release, right release, left reframe, '
  +'right reframe, got '+ord);}
ok(relsix.after===relsix.unique,'reading the lines spends nothing, the meter charges at the end of a run');
/* an axes card is one statement run bilaterally, so demanding two passes would
   be busywork the card does not ask for. */
ok(gm.biOne&&gm.biClear,'a bilateral axes card clears in one pass');
ok(!/^I now embody the truth that I am (worth|safety|calm)\.$/.test(gm.biTru)&&gm.biTru.length>40,
  'and its truth is the install the card prints, not one synthesised from a noun: '+gm.biTru.slice(0,60));
ok(gm.srcs.every(x=>/Release protocol card|Letting go card|Strict syntax/.test(x)),
  'every line names a catalogued source: '+gm.srcs.join(' / '));
ok(gm.cards===16&&gm.pairs===8,'the match deals eight pairs, got '+gm.cards+' cards, '+gm.pairs+' pairs');
ok(gm.found===1&&gm.opened.length>2,'a matched pair opens its fetter: '+gm.opened);
ok(gm.locked,'two that do not match lock until they turn back');

console.log('\n=== the record the person is actually editing ===');
/* loadP caches a profile per persona. replacing PROFILES at boot left that
   cache pointing outside the list, so every write after a persona round trip
   reported success onto an array nobody reads. */
const orph=await page.evaluate(async ()=>{
 /* a reference case is loaded, then the person marks the state as their own.
    toYou has to move the record too or the edit lands in the case's file. */
 loadP(PERSON('Angela')); toYou();
 const ownAfterToYou=(CURP===PROF_BY[PEOPLE[0].nm]);
 S.charge.Fear=7.7; syncCh(); saveYou();
 await new Promise(r=>setTimeout(r,600));
 const first=pStore()[0].axes.Fear.held;
 loadP(PERSON('Marcus')); loadP(0);
 const inList=PROFILES.indexOf(CURP)>=0;
 toYou(); S.charge.Fear=2.2; syncCh(); saveYou();
 await new Promise(r=>setTimeout(r,600));
 return {first, inList, ownAfterToYou, second:pStore()[0].axes.Fear.held};});
ok(orph.ownAfterToYou,'switching back to your own moves the record, not just the label');
ok(orph.first===7.7,'an edit reaches the store, got '+orph.first);
ok(orph.inList,'the current profile stays inside the profile list after a persona round trip');
ok(orph.second===2.2,'and an edit after that round trip still reaches the store, got '+orph.second);
/* a debounce with no flush loses what is in flight when the tab closes */
const flush=await page.evaluate(async ()=>{
 toYou(); S.charge.Anger=9.1; syncCh(); saveYou();
 dispatchEvent(new Event('pagehide'));
 await new Promise(r=>setTimeout(r,60));
 return pStore()[0].axes.Anger.held;});
ok(flush===9.1,'a pending write flushes when the page hides, got '+flush);

console.log('\n=== a stranger is not told they are incoherent ===');
/* The nine axes were seeded at charge 3, so a first load produced CQ 36 and
   the word Incoherent in the largest type on screen, next to a panel correctly
   saying nothing was held. Zeroing the charge was not enough, because CQ 36
   comes from the 21 laws sitting at the default 6. The tier was a reading of
   the defaults and it was being shown to someone who had not typed a word. */
/* a genuinely first load: the store has to be empty, or the page restores a
   field an earlier test in this run saved and this stops being a first load */
const blank=await browser.newPage({viewport:{width:1600,height:1000}});
await blank.goto(FILE,{waitUntil:'load'}); await booted(blank); await blank.waitForTimeout(400);
await blank.evaluate(()=>{try{localStorage.clear();}catch(e){}});
await blank.reload({waitUntil:'load'}); await booted(blank); await blank.waitForTimeout(700);
const virgin=await blank.evaluate(()=>{
 const r=compute();
 const o={unread:r.unread, measured:r.measured, carrying:r.loaded.length,
  charge:CHARGES.map(c=>S.charge[c]).reduce((a,b)=>a+b,0),
  tier:(document.getElementById('tier')||{}).textContent};
 profileSheet();
 o.profile=(document.getElementById('sheet-card').textContent||'').replace(/\s+/g,' ');
 sheetShut();
 setTab(TAB.ANALYTICS); anaRender();
 /* the whole page, since the hero this read went with the strip down,
    27 November: no word on Analytics may call a blank profile a band */
 o.ana=(document.getElementById('ana')||{}).textContent||'';
 setTab(TAB.FIELD); render();
 /* the whole first screen, not only the surfaces I remembered to guard. The
    right rail was missed on the first pass and a screenshot caught it. This
    has to be read BEFORE the charge below is set, or it reads a real one. */
 o.sweep=document.body.innerText;
 S.charge.Fear=7; syncCh(); render();
 o.after=(document.getElementById('tier')||{}).textContent;
 o.unreadAfter=compute().unread;
 return o;});
ok(virgin.charge===0,'a first load seeds no charge, total is '+virgin.charge);
ok(virgin.carrying===0,'and nothing is carrying');
ok(virgin.unread===true&&virgin.measured===0,'the reading knows it has not been read');
ok(!/Incoherent|Corrupt|Severe|Contracted/.test(virgin.tier),
 'the tier does not name a band, it reads: '+JSON.stringify(virgin.tier));
ok(!/Incoherent/.test(virgin.profile),'nor does the profile sheet');
ok(!/incoherent/.test(virgin.ana),'nor Analytics, which reads: '+JSON.stringify(virgin.ana.slice(0,160)));
/* CHANGED 25 SEPTEMBER. This asserted a band word here. One held address
   still makes it a reading, but CQ is the laws alone and this person has
   answered none, so the word waits for all 21 and the slot says what is left
   to answer. A band word here would be one read off laws nobody answered. */
ok(virgin.unreadAfter===false&&/^\d+ laws? to answer$/.test(virgin.after),
 'and one held address makes it a reading, with the band waiting on the laws: '+JSON.stringify(virgin.after));
const bands=['Incoherent','Corrupt','Severe','Contracted'].filter(w=>virgin.sweep.includes(w));
ok(bands.length===0,'no band word appears anywhere on an unread first screen, found: '
 +(bands.join(', ')||'none'));
await blank.close();

console.log('\n=== an unread Field draws its 21 law ticks empty, and answers to no seed nobody entered ===');
/* THE GATE FOR 22141540, 16 November. On a blank profile every law holds
   LAW_DEFAULT, the seed 6 nobody answered, and the wheel's law ticks read
   S.law straight, so all twenty one stood at six tenths of their run in their
   seats' colours under a core that prints a dash. The owner saw it as "a bunch
   of data that was loading up when there's no file selected". The fix changed
   two files and added no test, so nothing stopped the seed coming back.

   WHAT IS HELD. A canvas has no DOM, so a tick's length is read off the strokes
   themselves: the 2D context is wrapped for one synchronous draw, and the
   twenty one ticks are the only run of twenty one identical straight round
   capped strokes, one on each law's own angle (HIT carries that angle). Both
   halves of the engine's guard are named here, r.unread and r.lawSQ null, and
   a read field's lengths are taken as a ratio to the law's own value, so the
   gate carries no extent of its own and moves with the wheel's geometry.

   The seed is then moved under the unread field, all 21 to ten and all 21 to
   nought, the way the bulk law slider moves it (ui/panels.js, allLaw: an
   unanswered law takes the value and its seed goes with it, so it stays
   unanswered). The whole wheel is drawn again from a fresh compute and not one
   pixel of it may move, because nothing a person has not answered may be drawn
   as a reading. The same method on a complete intake has to see the frame
   move, or the zero above would be a detector that cannot see.

   THE WASH IS HELD ONLY AS FAR AS IT IS TRUE, and the line below says where it
   stops. What drawAura reads from CQ is held: CQ, DQ, benign and darkB are the
   unread reading's and no seed moves them. What it reads from r.radiance is
   NOT held, because it is not silent: radiance is built from Ig and It, which
   read the seed (6 on a blank profile, radiance 0.80, measured 18 November), so
   the glow and the wash's opacity answer to a value nobody entered. That is
   the coherence wash's line to close, wave 3 of the Field plan, and its
   check is the one this section already runs on the wheel: draw the wash again
   under a moved seed and count the pixels. The numbers are printed under each
   width so the day it reads 0 is seen in the log and the check can be added.

   The hover is the second half of the same lie ("reads 60%" over an empty
   field), so it is read through describe() at both widths, and through a real
   pointer at 1600 where the law ticks are the topmost target; at 390 the
   rings sit over them and a finger reaches them by the same describe(). */
const fieldSilenceProbe=()=>{
 const cv=document.getElementById('cv'), g=cv.getContext('2d'), wash=document.getElementById('bgaura');
 const snap=c=>new Uint32Array(c.getContext('2d').getImageData(0,0,c.width,c.height).data.buffer);
 const diff=(a,b)=>{let n=Math.abs(a.length-b.length);const m=Math.min(a.length,b.length);
  for(let i=0;i<m;i++)if(a[i]!==b[i])n++;return n;};
 const names=SI.map(l=>l.nm), kept=names.map(n=>S.law[n]), keptSeed=names.map(n=>LAW_SEED[n]);
 /* the seed moves the way the bulk law slider moves it (ui/panels.js, allLaw):
    an unanswered law takes the value and its seed goes with it, so it stays
    unanswered. Writing S.law alone is an answer, lawIn counts it, and CQ moves. */
 const seed=v=>names.forEach((n,i)=>{
  if(v===null){S.law[n]=kept[i];LAW_SEED[n]=keptSeed[i];return;}
  if(!lawIn(n))LAW_SEED[n]=v; S.law[n]=v;});
 /* what the wash is handed that comes from CQ, and the one thing that does not */
 const feed=r=>({CQ:r.CQ,DQ:r.DQ,benign:r.benign,darkB:r.darkB,unread:r.unread,radiance:+r.radiance.toFixed(3)});
 /* one frame of the wheel and of the wash, from a fresh reading. The two
    signatures are cleared so the draw is never skipped as "nothing moved". */
 const frame=forged=>{const r=computeSeen();DRAW_SIG=null;draw(r);AURA_SIG=null;
  drawAura(forged?Object.assign({},r,forged):r);return {w:snap(cv),a:snap(wash)};};
 /* the ticks, measured as they are drawn */
 const ticks=()=>{
  const M=['beginPath','moveTo','lineTo','stroke'], orig={}, rec=[]; let path=[];
  M.forEach(k=>{orig[k]=g[k];});
  g.beginPath=function(){path=[];return orig.beginPath.apply(g,arguments);};
  g.moveTo=function(x,y){path.push(['M',x,y]);return orig.moveTo.apply(g,arguments);};
  g.lineTo=function(x,y){path.push(['L',x,y]);return orig.lineTo.apply(g,arguments);};
  g.stroke=function(){rec.push({p:path.slice(),cap:g.lineCap,w:g.lineWidth});return orig.stroke.apply(g,arguments);};
  try{DRAW_SIG=null;draw(computeSeen());}finally{M.forEach(k=>{delete g[k];});}
  /* ONE RING IS ONE RADIUS TO WITHIN FLOATING NOISE, not to two printed
     decimals. The key was d.toFixed(2), which splits a ring whose radius sits
     on a half hundredth: on the 300 / 760 / 300 frame at 1600 the ticks stand
     at 99.705, measured 19 December as 99.70499999999998 for seventeen of them
     and 99.70500000000001 for four, so toFixed printed two keys, neither held
     all 21, and the gate read runs 0 over a wheel drawing every tick. A radius
     within 1e-6 of a ring already seen joins it, the same 1e-6 the direction
     test above already uses, so two real rings are still two. */
  const lh=HIT.filter(h=>h.k==='law'), groups={}, rings=[];
  const ringOf=(w,d)=>{for(const q of rings)if(q.w===w&&Math.abs(q.d-d)<1e-6)return q.k;
   const k=w.toFixed(3)+'@'+d.toFixed(2)+'#'+rings.length; rings.push({w:w,d:d,k:k}); return k;};
  lh.forEach(h=>{const a=(h.a0+h.a1)/2,ux=Math.cos(a),uy=Math.sin(a);
   rec.forEach(s=>{
    if(s.p.length!==2||s.p[0][0]!=='M'||s.p[1][0]!=='L'||s.cap!=='round')return;
    const dx=s.p[0][1]-h.cx,dy=s.p[0][2]-h.cy,d=Math.hypot(dx,dy);
    if(!d||Math.abs(dx/d-ux)>1e-6||Math.abs(dy/d-uy)>1e-6)return;
    const k=ringOf(s.w,d);
    (groups[k]=groups[k]||{})[h.j]=Math.hypot(s.p[1][1]-s.p[0][1],s.p[1][2]-s.p[0][2]);});});
  const whole=Object.keys(groups).filter(k=>Object.keys(groups[k]).length===lh.length);
  return {targets:lh.length,runs:whole.length,lens:whole.length===1?lh.map(h=>groups[whole[0]][h.j]):null};};
 const r0=computeSeen(), tk=ticks();
 const o={unread:r0.unread,complete:r0.complete,lawSQ:r0.lawSQ,CQ:r0.CQ,targets:tk.targets,runs:tk.runs,lens:tk.lens,
  laws:names.map(n=>S.law[n]),dash:PCT_DASH,onField:S.tab===TAB.FIELD,fview:fviewOn()};
 /* what the hover says, from the targets the frame just put down */
 o.say=HIT.filter(h=>h.k==='law').map(h=>describe(h,r0).replace(/<[^>]+>/g,' ').replace(/\s+/g,' '));
 /* the frame as it stands, drawn twice, then under a seed of ten and of nought */
 const A=frame(), A2=frame();
 seed(10); const rt=computeSeen(), B=frame();
 seed(0); const rz=computeSeen(), C=frame();
 seed(null);
 o.feed={as:feed(r0),ten:feed(rt),nought:feed(rz)};
 o.still={wheel:diff(A.w,A2.w),wash:diff(A.a,A2.a)};
 o.moved={wheelTen:diff(A.w,B.w),wheelNought:diff(A.w,C.w),washTen:diff(A.a,B.a),washNought:diff(A.a,C.a)};
 /* and the wash on a forged CQ, which only a complete intake may answer to */
 o.moved.washForged=diff(A.a,frame({CQ:r0.CQ>50?5:95}).a);
 o.px={wheel:A.w.length,wash:A.a.length};
 return o;};
const fieldTicksOnUnread=async W=>{
 const sp=await browser.newPage({viewport:{width:W,height:W===390?844:1000}});
 await sp.goto(FILE,{waitUntil:'load'}); await booted(sp); await sp.waitForTimeout(400);
 await sp.evaluate(()=>{try{localStorage.clear();}catch(e){}});
 await sp.reload({waitUntil:'load'}); await booted(sp); await sp.waitForTimeout(700);
 /* two frames for the render, and the entrance let finish: the Field assembles
    on arrival, and a frame measured while it does measures the animation */
 const settle=async()=>{await sp.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  await ready(sp,()=>typeof enterOver!=='function'||enterOver(),10000,'the Field entrance never finished');};
 await sp.evaluate(()=>{setTab(TAB.FIELD);render();}); await settle();
 const blankRead=await sp.evaluate(fieldSilenceProbe);
 /* a real pointer, where the ticks are the top target (1600 only) */
 let pointer=null;
 if(W===1600){
  const pts=await sp.evaluate(()=>{const rc=document.getElementById('cv').getBoundingClientRect();
   return HIT.filter(h=>h.k==='law').map(h=>{const a=(h.a0+h.a1)/2,r=(h.r0+h.r1)/2;
    return [rc.left+h.cx+Math.cos(a)*r,rc.top+h.cy+Math.sin(a)*r];});});
  pointer=[];
  for(const [X,Y] of pts){
   await sp.mouse.move(4,4); await sp.mouse.move(X,Y,{steps:3});
   pointer.push(await sp.evaluate(()=>{const pr=document.getElementById('probe');
    return pr.classList.contains('on')?pr.textContent.replace(/\s+/g,' '):'';}));}
  await sp.mouse.move(4,4);}
 /* then a complete intake, by name, on the same page */
 await sp.evaluate(()=>{loadP(PERSON('James'));setTab(TAB.FIELD);render();}); await settle();
 const readRead=await sp.evaluate(fieldSilenceProbe);
 await sp.close();
 return {blank:blankRead,read:readRead,pointer};};
for(const W of [1600,390]){
 const fs=await fieldTicksOnUnread(W), b=fs.blank, rd=fs.read, tag=W+': ';
 /* the guard the gate stands on, both halves of it */
 ok(b.unread===true&&b.lawSQ===null&&b.complete===false&&b.CQ===0&&b.onField&&!b.fview,
  tag+'a blank profile on the Field is unread, with no law answered, lawSQ null and CQ 0, '
  +JSON.stringify({unread:b.unread,lawSQ:b.lawSQ,CQ:b.CQ,complete:b.complete}));
 /* the ticks are found, so a zero below is a measurement and not a miss */
 ok(b.targets===21&&b.runs===1&&b.lens&&b.lens.length===21,
  tag+'the wheel puts down 21 law targets and the 21 ticks are found as one run of strokes, '
  +JSON.stringify({targets:b.targets,runs:b.runs}));
 ok(b.lens&&b.lens.every(x=>x<0.01)&&b.laws.every(x=>x>0),
  tag+'every tick is nought long while the seed under it is not, seeds '+b.laws.slice(0,3).join(',')
  +' ..., lengths '+(b.lens?b.lens.map(x=>+x.toFixed(2)).join(','):'none'));
 ok(b.say.length===21&&b.say.every(t=>/^\s*law\b/.test(t)&&t.indexOf('reads '+b.dash)>=0&&!/reads\s*[0-9]/.test(t)),
  tag+'and the hover on each says the dash, never the seed as a percentage, '+JSON.stringify(b.say.slice(0,1)));
 /* nothing answers to a number nobody entered */
 const fd=b.feed, same=(x,y)=>x.CQ===y.CQ&&x.DQ===y.DQ&&x.benign===y.benign&&x.darkB===y.darkB&&x.unread===y.unread;
 ok(fd.as.CQ===0&&fd.as.DQ===0&&fd.as.benign===null&&fd.as.unread===true&&same(fd.as,fd.ten)&&same(fd.as,fd.nought),
  tag+'a seed of ten and of nought on all 21 laws moves no CQ, DQ, benign or darkB and leaves the field unread, '+JSON.stringify(fd));
 ok(b.moved.wheelTen===0&&b.moved.wheelNought===0,
  tag+'and the wheel is drawn identically, '+b.moved.wheelTen+' and '+b.moved.wheelNought+' of '+b.px.wheel+' pixels moved');
 /* a complete intake draws what it was told, which is what makes the zeros above mean something */
 ok(rd.unread===false&&rd.complete===true&&rd.lawSQ!==null&&rd.targets===21&&rd.runs===1,
  tag+'a complete intake is read, whole, and its 21 ticks are found, '
  +JSON.stringify({unread:rd.unread,complete:rd.complete,lawSQ:rd.lawSQ,runs:rd.runs}));
 const ratio=rd.lens?rd.lens.map((x,i)=>x/rd.laws[i]):[0];
 ok(rd.lens&&rd.lens.every(x=>x>0)&&rd.laws.every(x=>x>0)&&new Set(rd.laws).size>1
   &&Math.max(...ratio)-Math.min(...ratio)<1e-6*Math.max(...ratio),
  tag+'each tick is as long as its own law, one length per point of the law and not all one length, laws '
  +rd.laws.slice(0,4).join(',')+' ..., lengths '+(rd.lens?rd.lens.slice(0,4).map(x=>+x.toFixed(2)).join(','):'none'));
 ok(rd.say.length===21&&rd.say.every(t=>/reads\s*[0-9]+%/.test(t)),
  tag+'and the hover reads a percentage again, '+JSON.stringify(rd.say.slice(0,1)));
 ok(b.still.wheel===0&&b.still.wash===0&&rd.moved.wheelTen>rd.still.wheel&&rd.moved.wheelNought>rd.still.wheel
   &&rd.moved.washForged>0,
  tag+'and the same method sees a read field move and a still one stay: an unread frame drawn twice is identical, a read wheel moves under '
  +'a seed change ('+rd.moved.wheelTen+', '+rd.moved.wheelNought+' pixels, against '+rd.still.wheel+' of its own) and the wash under a '
  +'different CQ ('+rd.moved.washForged+' pixels)');
 if(W===1600){
  ok(fs.pointer.length===21&&fs.pointer.every(t=>/^\s*law\b/.test(t)&&t.indexOf('reads '+b.dash)>=0&&!/reads\s*[0-9]/.test(t)),
   '1600: a real pointer on each of the 21 ticks reads a law and says the dash, '+fs.pointer.filter(t=>!/^\s*law\b/.test(t)).length
   +' of 21 did not reach a law at all');}
 /* the open line, printed and not counted: see THE WASH above */
 console.log('  '+W+': the wash under a moved seed on an unread field, '+b.moved.washTen+' and '+b.moved.washNought+' of '+b.px.wash
  +' pixels moved, from radiance '+b.feed.as.radiance+' at the seed, '+b.feed.ten.radiance+' at ten, '+b.feed.nought.radiance+' at nought');
}

console.log('\n=== nothing in the rail is clipped without an affordance ===');
/* Witness rendered as Witn at every desktop width, in a row that did not wrap
   and had no scrollbar. Rule 10: never hide a control with no affordance. */
const clip=await page.evaluate(()=>{
 loadP(PERSON('James')); setTab(TAB.FIELD); render();
 const bad=[];
 document.querySelectorAll('#roots > *, .vt, .tab, .kb-t').forEach(e=>{
  const r=e.getBoundingClientRect();
  if(r.width>0&&e.scrollWidth>e.clientWidth+1)bad.push((e.textContent||'').trim().slice(0,20));});
 const row=document.getElementById('roots');
 return {bad, rowOverflows:row.scrollWidth>row.clientWidth+1,
  names:[...row.children].map(c=>c.textContent.trim())};});
ok(clip.bad.length===0,'no control clips its own label: '+(clip.bad.join(', ')||'none'));
ok(!clip.rowOverflows,'and the root domain row does not overflow its box');
ok(clip.names.join()==='Architect,Engine,Weaver,Witness',
 'all four root domains render in full, got '+clip.names.join(', '));

console.log('\n=== undo, on the three irreversible writes ===');
/* ON THE PERSON'S OWN RECORD, BECAUSE THAT IS THE ONLY PLACE A COMMIT LANDS.
   This ran on James. The commit handler's last line calls toYou(), so the press
   wrote the charge onto James's field, the entry onto James's record, and then
   moved the pointer to the person's own, which left the undo for it belonging to
   a record the person was no longer standing in. The two rows here caught that
   the moment the history was keyed to its record: the arrow was correctly not
   offered and the field correctly did not come back. The commit refuses on a
   worked example now, and undo is checked where a person actually commits. */
const un=await page.evaluate(()=>{
 loadP(0); setTab(TAB.REFLECT); render();
 const o={hiddenAtRest:document.getElementById('undobtn').hidden};
 const before=JSON.stringify(S.charge);
 ST_TEXT='I could not stop going over it and it had me. I said nothing and I let it sit.';
 ST_PARSED=parseStory(ST_TEXT); stRender();
 const ap=document.getElementById('stapply'); if(ap)ap.click();
 o.changed=(JSON.stringify(S.charge)!==before);
 /* The label is the accessible name now, not printed text. Ruled: just the
    arrows. What it owes is unchanged, so this reads it where it moved to
    rather than dropping the assertion. */
 o.label=document.getElementById('undobtn').getAttribute('aria-label');
 o.shown=!document.getElementById('undobtn').hidden;
 document.getElementById('undobtn').click();
 o.restored=(JSON.stringify(S.charge)===before);
 o.hiddenAgain=document.getElementById('undobtn').hidden;
 return o;});
ok(un.hiddenAtRest,'the control is hidden when there is nothing to take back');
ok(un.changed,'committing a story changes the field');
ok(un.shown&&/committing the story/.test(un.label),
 'and the control still names what it will undo, as its accessible name: '+JSON.stringify(un.label));
ok(un.restored,'undo restores the field exactly');
ok(un.hiddenAgain,'and hides itself again when the stack empties');

console.log('\n=== Uni: the chakra pulse has a callable entry point (#138) ===');
/* Task #138. scanForImprint/spawnChakraPulse already fire the chakra pulse
   off a text match (CHAKRA_WORD_TRIGGERS); this is the callable half for a
   caller that already knows the seat (a sniffer hit, a Journal event) and
   has no sentence to scan. window.Uni exists at load regardless of which
   tab is open or whether she is mounted anywhere, so no setTab/mount is
   needed here. */
const cp=await page.evaluate(()=>({
 hasApi:typeof window.Uni.pulseChakra==='function'&&typeof window.Uni.chakraTags==='function',
 tags:window.Uni.chakraTags(),
 goodReal:window.Uni.pulseChakra('heart'),
 badFake:window.Uni.pulseChakra('not_a_real_seat'),
}));
ok(cp.hasApi,'window.Uni exposes pulseChakra and chakraTags');
ok(Array.isArray(cp.tags)&&cp.tags.includes('heart')&&cp.tags.includes('root')&&cp.tags.includes('crown'),
 'chakraTags() names the real seats, got '+JSON.stringify(cp.tags));
ok(cp.goodReal===true,'pulseChakra fires on a real seat tag');
ok(cp.badFake===false,'and refuses a tag that is not one of the real seats');

console.log('\n=== a label never appears without what it owes ===');
/* The owner's ruling. A word like Severe with nothing attached is a judgement.
   The same word with a definition, the behaviour and the direction is a
   reading. Checked on Gordon, the heaviest case in the roster. */
const lab=await page.evaluate(()=>{
 loadP(GORDON()); setTab(TAB.FIELD); render();
 const el=document.getElementById('tier');
 runCompassDrill();
 return {label:el.textContent, tip:el.title,
  drill:(document.getElementById('rdrill').textContent||'').replace(/\s+/g,' ')};});
ok(/Severe|Contracted|Corrupt|Incoherent/.test(lab.label),
 'the heaviest case gets a band, got '+JSON.stringify(lab.label));
ok(lab.tip.length>120,'and the label carries its meaning on hover, '+lab.tip.length+' chars');
ok(/Toward:/.test(lab.tip),'including the direction out of it');
/* the gate named Severe, so it broke when the scale went to ten bands and
   Gordon moved a band. it asks the drill about whatever word the label used. */
ok(new RegExp('What '+lab.label.replace(/[^A-Za-z]/g,' ').trim().split(/\s+/).pop()
  +' means','i').test(lab.drill),
 'the drill defines the word it used, '+JSON.stringify(lab.label));
ok(/How it shows up/i.test(lab.drill),'says how it shows up in a life');
ok(/Where it goes/i.test(lab.drill),'and where it goes next');
/* and the definition has to be reachable by TAP, not only by hover. It lived
   in a title attribute, and the audience arrives on phones. */
/* THE BLUEPRINT DOMAIN CARD LEFT THE TOP OF THE RAIL, 18 November. #psum was a
   fixed library blurb on every read record, above the word Insight. His words:
   "The insight panel at the very top should say insight. Whatever I select, it
   should give me source AI's reading." This block asserted the card was a
   control, 44px tall, with an aria-label, and that a tap opened the domain.
   Those five checks are kept in count and now hold the new design: the card is
   gone, the word Insight is the rail's first block, a domain is one more thing
   Insight reads when it is selected, and the full card still opens in Selection
   when the domain is pressed. Named in DECISIONS.md, 18 November. */
const tapPg=await browser.newPage({viewport:{width:390,height:844}});
await tapPg.goto(FILE,{waitUntil:'load'}); await booted(tapPg); await tapPg.waitForTimeout(700);
const tapped=await tapPg.evaluate(()=>{
 loadP(PERSON('Tomas')); setTab(TAB.FIELD); render();
 S.pin=null; render();
 const none={psum:!!document.getElementById('psum'),person:!!document.getElementById('person'),
  head:((document.querySelector('#rpanel .lsec[data-sec="you"] .lsec-hd')||{}).textContent||'').trim()};
 const d0=DOMAINS[S.doms[0]];
 runDomDrill(d0); render();
 const d=(document.getElementById('rdrill').textContent||'').replace(/\s+/g,' ');
 const ins=document.getElementById('insight');
 /* the kind left the line under the name for the ring, 30 November (THE
    DISPLAY, ui/insightui.js: "I want everything to fit on one line"), and is
    read off the ring's own name, which is what a screen reader says */
 return {none, name:(ins.querySelector('.ins-nm')||{}).textContent||'', kind:(ins.querySelector('.ins-rk')||{getAttribute:()=>''}).getAttribute('aria-label')||'',
  paras:ins.querySelectorAll('.ins-pg[data-on] .ins-p').length, dom:d0.nm, opened:d.length,
  full:/Blueprint domain/i.test(d)&&/cluster/i.test(d)&&(/Read clear/i.test(d)||/What it is/i.test(d))};});
ok(!tapped.none.psum&&!tapped.none.person,'the blueprint domain card is not on the rail');
ok(tapped.none.head==='Insight','the rail opens on the word Insight, got '+tapped.none.head);
ok(tapped.name===tapped.dom&&tapped.kind==='Blueprint domain','a domain that is selected is read by Insight, '+JSON.stringify({n:tapped.name,k:tapped.kind}));
/* one register a page since 20 November, his "not compressed insight on one
   page": the page in view is What it is, and the dots step down the other three */
ok(tapped.paras===1,'one register on the page in view, got '+tapped.paras);
ok(tapped.full,'and the full card still opens in Selection: the blueprint domain, its cluster and its clear or distorted read');
await tapPg.close();

console.log('\n=== zoom atomises the construct ===');
/* Zoom used to magnify the same picture while the depth ladder was a separate
   control for the same idea. Past a threshold the next layer resolves, so more
   zoom is literally more information and not just bigger pixels.
   NOTE: render is deferred to an animation frame, so HIT must be read after a
   wait. Reading it synchronously returns the previous frame and reports that
   nothing changed, which cost two probes before it was noticed. */
const zsteps=[];
for(const z of [1,2.3,3.3,4.3]){
 await page.evaluate(zz=>{loadP(PERSON('James'));setTab(TAB.FIELD);S.view=0;S.zoom=zz;reframe();render();},z);
 /* wait for the frame the render was deferred to, rather than for a guess at
    how long it takes. A fixed timeout here failed roughly one run in ten. */
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 zsteps.push(await page.evaluate(()=>{
  const k={};HIT.forEach(h=>k[h.k]=(k[h.k]||0)+1);
  return {n:HIT.length,eff:effView(),kinds:Object.keys(k)};}));}
ok(zsteps.map(x=>x.eff).join()==='0,1,2,3',
 'zoom resolves each layer in turn, got '+zsteps.map(x=>x.eff).join());
ok(zsteps[0].n<zsteps[1].n&&zsteps[1].n<zsteps[2].n&&zsteps[2].n<zsteps[3].n,
 'and each layer adds real targets, got '+zsteps.map(x=>x.n).join(' '));
ok(zsteps[1].kinds.indexOf('sab')>=0,'saboteurs resolve at the second layer');
/* CHANGED 28 SEPTEMBER: this asserted domains AND masks at the fourth. The
   masks left the wheel for the Body's figure, CH in TASKS.md, so the fourth
   resolves the domains, and no mask target is left on the wheel at any depth. */
ok(zsteps[3].kinds.indexOf('dom')>=0,'domains resolve at the fourth');
ok(zsteps.every(x=>x.kinds.indexOf('mk')<0),'and no depth puts a mask on the wheel, it is on the figure');
/* the button sets the floor: a gesture never takes away what a person chose */
await page.evaluate(()=>{S.view=3;S.zoom=1;reframe();render();});
await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
const floor=await page.evaluate(()=>({eff:effView(),n:HIT.length}));
ok(floor.eff===3&&floor.n>200,
 'the depth button holds at zoom 1, so zooming out never removes a chosen layer');

console.log('\n=== a real person reaches the cosmological layer ===');
/* The whole ephemeris was visible to nine fixtures and to nobody real.
   BIRTH.You is null, Intake wrote to CURP.who.born, and nothing read it. */
const birth=await page.evaluate(()=>{
 loadP(0); toYou();
 CURP.who=CURP.who||{};
 CURP.who.born={date:'1984-11-07',time:'14:25',place:'Chicago, IL'};
 renderSpirit();
 const known=(document.getElementById('spirit').textContent||'').replace(/\s+/g,' ');
 CURP.who.born={date:'1984-11-07',time:'14:25',place:'Nowhere, ZZ'};
 renderSpirit();
 const nocity=(document.getElementById('spirit').textContent||'').replace(/\s+/g,' ');
 CURP.who.born={};
 renderSpirit();
 const none=(document.getElementById('spirit').textContent||'').replace(/\s+/g,' ');
 return {known, nocity, none};});
ok(/Scorpio/.test(birth.known)&&/Taurus/.test(birth.known),
 'a birth date typed into intake produces a real sun and moon: '+birth.known.slice(0,60));
ok(/Pisces/.test(birth.known),'and a birthplace produces an ascendant');
ok(/gate \d/.test(birth.known),'and a real gene key gate off the wheel');
ok(/unresolved/.test(birth.nocity)&&/birthplace/.test(birth.nocity),
 'a place the gazetteer cannot locate says so rather than rendering blank');
ok(/No birth data/.test(birth.none),'and no birth data at all says that');

console.log('\n=== a birthplace the instrument cannot locate is not read as Greenwich ===');
/* A clock time typed with a place outside the nine city table was read at
   offset zero, so Auckland was thirteen hours out and the moon, both gates
   and the gene key printed as settled beside a Rising row that correctly
   said unresolved. 1990-01-01 at 08:00 is a day whose moon changes sign
   inside the window an unknown offset allows, so the moon row is exercised
   too and not only the gates, which a day always moves. Then the time zone
   is typed into the real Energetics field, the way the owner ruled a person
   supplies it, and the same rows must resolve to the sky at +13. */
const unloc=await page.evaluate(()=>{
 loadP(0); toYou();
 CURP.who=CURP.who||{}; CURP.who.sealed='';
 CURP.who.born={date:'1990-01-01',time:'08:00',place:'Auckland',zone:'',timeUnknown:false};
 renderSpirit();
 const txt=()=>(document.getElementById('spirit').textContent||'').replace(/\s+/g,' ');
 const rowOf=k=>{const r=[...document.querySelectorAll('#spirit .sp-row')]
  .find(x=>(x.querySelector('.sp-k')||{}).textContent===k);
  return r?r.textContent.replace(/\s+/g,' ').trim():'';};
 const before={all:txt(), moon:rowOf('Moon'), gk:rowOf('Gene key'), pers:rowOf('Personality'),
  design:rowOf('Design'), profile:rowOf('Profile'), rising:rowOf('Rising'),
  /* static, because a drill button into a value nobody read is the same claim */
  moonStatic:[...document.querySelectorAll('#spirit .sp-row.static .sp-k')].some(x=>x.textContent==='Moon')};
 setTab(TAB.INTAKE); renderIntake();
 const z=document.getElementById('wzone');
 const hasField=!!z, listed=!!(z&&z.list&&z.list.options.length>100);
 z.value='Pacific/Auckland'; z.dispatchEvent(new Event('change'));
 const saved=CURP.who.born.zone;
 const after={all:txt(), moon:rowOf('Moon'), gk:rowOf('Gene key'), rising:rowOf('Rising'), where:rowOf('Where')};
 const want=(function(){const sp=spiritualOf({d:'1990-01-01',t:'08:00',p:'Auckland',z:'Pacific/Auckland'});
  return {moon:sp.moon, gk:sp.gk.gate+'.'+sp.gk.line, rising:sp.rising};})();
 z.value='Middle/Earth'; z.dispatchEvent(new Event('change'));
 const bad={status:(document.getElementById('status')||{}).textContent||'', moon:rowOf('Moon')};
 CURP.who.born={}; pSave(); renderSpirit();
 return {before, hasField, listed, saved, after, want, bad};});
ok(/unresolved/.test(unloc.before.moon)&&/time zone/.test(unloc.before.moon)&&unloc.before.moonStatic,
 'no time zone: the moon says unresolved and asks for a time zone, got '+unloc.before.moon);
ok(['gk','pers','design','profile'].every(k=>/unresolved/.test(unloc.before[k])&&/time zone/.test(unloc.before[k])),
 'and so do the gene key, both gates and the profile, got '+unloc.before.gk);
ok(!/gate \d/.test(unloc.before.all),'and no gate number is printed anywhere on the rail');
ok(/birthplace/.test(unloc.before.rising),'rising still asks for a birthplace, got '+unloc.before.rising);
ok(unloc.hasField&&unloc.listed,'Energetics carries a time zone field with the zone list offered');
ok(unloc.saved==='Pacific/Auckland','typing the zone saves it to the profile, got '+unloc.saved);
ok(unloc.after.moon.indexOf(unloc.want.moon)>=0&&!/unresolved/.test(unloc.after.moon),
 'and the moon resolves to the sky at the real offset, got '+unloc.after.moon+' want '+unloc.want.moon);
ok(unloc.after.gk.indexOf(unloc.want.gk)>=0,'and the gene key, got '+unloc.after.gk+' want '+unloc.want.gk);
/* This asserted Rising still asked for a birthplace after the zone was typed.
   The zone now lends its published representative point as the horizon, so
   Auckland outside the nine city table has an ascendant, and it is the one the
   engine computes from that point. */
ok(unloc.want.rising&&unloc.after.rising.indexOf(unloc.want.rising)>=0&&!/unresolved/.test(unloc.after.rising),
 'and Rising resolves from the zone\'s own point, got '+unloc.after.rising+' want '+unloc.want.rising);
ok(/Pacific\/Auckland/.test(unloc.after.where),'and the zone read is shown beside the place, got '+unloc.after.where);
ok(/not a time zone this browser can read/.test(unloc.bad.status)&&/unresolved/.test(unloc.bad.moon),
 'a zone the browser cannot read is said out loud and the rail goes back to unresolved, got '+unloc.bad.status);

console.log('\n=== an untimed birth does not print the noon moon ===');
/* With no clock time the record was read at local noon and the moon printed
   as settled. James's date in Boston without his 17:30 read Aries at noon, and
   the moon crosses into Taurus later that same day, so the row printed a sign
   the record could not settle. It now asks for the time, and so do the gates,
   since a day always moves the sun across a line. */
const untimed=await page.evaluate(()=>{
 loadP(0); toYou();
 CURP.who=CURP.who||{}; CURP.who.sealed='';
 CURP.who.born={date:'1969-09-27',time:'',place:'Boston, MA',zone:'',timeUnknown:true};
 renderSpirit();
 const rowOf=k=>{const r=[...document.querySelectorAll('#spirit .sp-row')]
  .find(x=>(x.querySelector('.sp-k')||{}).textContent===k);
  return r?r.textContent.replace(/\s+/g,' ').trim():'';};
 const out={moon:rowOf('Moon'), sun:rowOf('Sun'), gk:rowOf('Gene key'), rising:rowOf('Rising'),
  all:(document.getElementById('spirit').textContent||'').replace(/\s+/g,' ')};
 CURP.who.born={}; pSave(); renderSpirit();
 return out;});
ok(/unresolved/.test(untimed.moon)&&/needs a birth time/.test(untimed.moon)&&!/Aries/.test(untimed.moon),
 'an untimed birth on a day the moon changes sign asks for the time, got '+untimed.moon);
ok(/Libra/.test(untimed.sun),'and the sun, settled all day, still prints, got '+untimed.sun);
ok(/needs a birth time/.test(untimed.gk)&&!/gate \d/.test(untimed.all),
 'and no gate is printed, the gene key asks for the time too, got '+untimed.gk);

console.log('\n=== the main button never destroys a field it was not asked to ===');
/* With nothing held, Run a release used to start a 2.8 second animation that
   zeroed every charge and raised every law toward ten. One click, no
   confirmation, no undo, and indistinguishable from the real thing. */
const rel=await page.evaluate(()=>{
 loadP(0); toYou();
 CHARGES.forEach(c=>{S.charge[c]=0;}); SINAMES.forEach(l=>{S.law[l]=5;});
 syncCh(); syncLw(); render();
 const l0=SINAMES.map(l=>S.law[l]).join();
 /* THE BUTTON MOVED INTO THE INSIGHT READING, 18 November, and acts on what is
    selected: with nothing held there is nothing selected and so no button to
    press. Where it is drawn the press goes through the same refusal. */
 const b=document.getElementById('bRel');
 if(b)b.click();
 insRelOpen(null);
 return {l0, wait:true, drawn:!!b};});
await page.waitForTimeout(3200);
const relAfter=await page.evaluate(()=>SINAMES.map(l=>S.law[l]).join());
ok(relAfter===rel.l0&&!rel.drawn,'with nothing held, no release button is drawn and no law changes');

console.log('\n=== a finger reads the wheel, it does not write it ===');
/* A thumb landing on the wheel to scroll used to drag the charge underneath
   it and save the result, because the canvas carries touch-action:none and so
   swallowed the gesture. Reproduced before the fix: Anger 8.0 to 10.0 with the
   page not moving. There is no undo, so the value was simply gone. */
const touchCtx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const touchPg=await touchCtx.newPage();
await touchPg.goto(FILE,{waitUntil:'load'}); await booted(touchPg); await touchPg.waitForTimeout(700);
/* The wheel is drawn on a requestAnimationFrame, and the app no longer opens on
   Field, so at this point in a fresh page the wheel has never been drawn and
   HIT is empty. Switch, let one frame pass, then probe. Nothing about the
   product changed here: it is the harness that was relying on the old opening
   surface having already painted. */
await touchPg.evaluate(()=>{loadP(PERSON('James')); setTab(TAB.FIELD); render();});
await touchPg.waitForTimeout(300);
const drag=await touchPg.evaluate(()=>{
 const before=JSON.parse(JSON.stringify(S.charge));
 const cv=document.getElementById('cv'), rect=cv.getBoundingClientRect();
 const sx=rect.width/cv.width, sy=rect.height/cv.height;
 let pick=null,pt=null;
 for(let i=HIT.length-1;i>=0;i--){const h=HIT[i];
  if(h.k!=='node'||!h.n||!h.n.cf||h.x!==undefined)continue;
  const rr=(h.r0+h.r1)/2, aa=(h.a0+h.a1)/2;
  const px=h.cx+rr*Math.cos(aa), py=h.cy+rr*Math.sin(aa);
  const t=hitTest(px,py);
  if(t&&t.k==='node'&&t.n&&t.n.cf){pick=t;pt={px,py};break;}}
 if(!pick)return {err:'no node reachable'};
 const x=rect.left+pt.px*sx, y=rect.top+pt.py*sy;
 const ev=(t,cy)=>cv.dispatchEvent(new PointerEvent(t,{clientX:x,clientY:cy,
  pointerId:1,bubbles:true,pointerType:'touch',isPrimary:true}));
 ev('pointerdown',y); for(let d=10;d<=60;d+=10)ev('pointermove',y-d); ev('pointerup',y-60);
 const after=JSON.parse(JSON.stringify(S.charge));
 const moved=Object.keys(before).filter(k=>Math.abs(before[k]-after[k])>0.01);
 return {moved, axis:pick.n.cf,
  drill:((document.getElementById('rdrill')||{}).textContent||'').length};});
ok(!drag.err,'a node on the wheel is reachable, '+(drag.err||'yes'));
ok(drag.moved&&drag.moved.length===0,
 'a touch drag across the wheel writes no charge, moved: '+((drag.moved||[]).join(',')||'none'));
ok(drag.drill>40,'and the tap opens the address instead, got '+drag.drill+' chars');
/* the canvas must also stop eating the scroll it used to swallow */
const ta=await touchPg.evaluate(()=>getComputedStyle(document.getElementById('cv')).touchAction);
ok(ta!=='none','the wheel lets a coarse pointer scroll the page, touch-action is '+ta);

console.log('\n=== GF: two fingers zoom the picture, and nothing else ===');
/* GF in TASKS.md, his words from his own phone: "I want to be able to pinch
   zoom, and I can't, and the second that I put my fingers on it, the overlay
   dominates." Measured before the fix with these same two touch points: the
   wheel stayed at 1 with the hover readout up over the core and a drill
   opened by the first finger, and Frames and Dial stayed at 1 while the page
   itself zoomed to 4.96. The touches go through the browser's own input
   pipeline, so touch-action and a refused default are exercised for real. */
{const cdp=await touchCtx.newCDPSession(touchPg);
 const pinch=async(sel)=>{
  const bb=await touchPg.evaluate(s=>{const e=document.querySelector(s);e.scrollIntoView({block:'center'});
   const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2-40};},sel);
  await touchPg.waitForTimeout(200);
  const tp=d=>[{x:bb.x-d/2,y:bb.y,id:1},{x:bb.x+d/2,y:bb.y,id:2}];
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:tp(50)});
  for(let i=1;i<=10;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:tp(50+i*15)});
   await touchPg.waitForTimeout(16);}
  const mid=await touchPg.evaluate(()=>({probe:document.getElementById('probe').classList.contains('on'),
   drill:(document.getElementById('rdrill').textContent||'').trim().length}));
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await touchPg.waitForTimeout(250);
  return Object.assign(mid,await touchPg.evaluate(()=>({wheel:S.zoom,fz:FZ.s,page:visualViewport.scale})));};
 for(const v of ['wheel','frames','dial']){
  await touchPg.evaluate(v=>{loadP(PERSON('James'));setTab(TAB.FIELD);fviewSet(v);
   S.zoom=1;S.panx=0;S.pany=0;reframe();FZ={s:1,x:0,y:0};fzApply();rdClose();render();},v);
  await touchPg.waitForTimeout(500);
  const z=await pinch(v==='wheel'?'#cv':'#frend'), got=v==='wheel'?z.wheel:z.fz;
  ok(got>2&&z.page===1,v+': a pinch zooms the picture to '+got.toFixed(2)+' and the page stays at '+z.page);
  ok(!z.probe&&z.drill===0,v+': and no readout and no drill come up under the fingers, probe '+z.probe+', drill '+z.drill);}
 await touchPg.evaluate(()=>{fviewSet('wheel');S.zoom=1;S.panx=0;S.pany=0;reframe();render();});

 /* "when I press CQ, DQ, whatever, it should pull up a tooltip if I press for
    a second and a half." A tap still opens the reading; a hold of 1.5s opens
    the definition, keeps it once the finger lifts, and opens nothing else. */
 const hold=async(sel,ms)=>{
  await touchPg.evaluate(()=>{rdClose();TIP.hide();});
  const bb=await touchPg.evaluate(s=>{const e=document.querySelector(s);e.scrollIntoView({block:'center'});
   const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};},sel);
  await touchPg.waitForTimeout(200);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:bb.x,y:bb.y,id:5}]});
  await touchPg.waitForTimeout(ms);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await touchPg.waitForTimeout(300);
  return touchPg.evaluate(()=>{const t=document.getElementById('tip'),d=document.getElementById('rdrill');
   return {tip:!!(t&&t.classList.contains('on')),drill:d.style.display!=='none'&&(d.textContent||'').trim().length>0};});};
 /* the DQ row left the dock on 1 December, so the bar held is Flow's */
 for(const sel of ['#fdock .kb[data-q=cq]','#fdock .kb[data-q=flow]','#accbtn']){
  const tap=await hold(sel,60), held=await hold(sel,1650);
  ok(tap.drill&&!tap.tip,sel+': a tap opens the reading and no definition, '+JSON.stringify(tap));
  ok(held.tip&&!held.drill,sel+': a hold of 1.5s opens the definition, keeps it, and opens nothing else, '+JSON.stringify(held));}
 await touchPg.evaluate(()=>{rdClose();TIP.hide();});

 /* the bar on a phone: collapsed to one tab, the loader, search (help's old
    place, KC; help itself is on the profile page) and the person
    at the upper right, undo and the bar's lighting menu gone, the strip's
    poles inside the core. Hidden is not removed: the undo stack still takes. */
 const bar=await touchPg.evaluate(()=>{const d=id=>getComputedStyle(document.getElementById(id)).display;
  undoPush('a phone edit');
  const r=id=>document.getElementById(id).getBoundingClientRect();
  return {tabbar:d('tabbar'),navtog:d('navtog'),psel:d('psel'),hist:d('histpair'),light:d('lightwrap'),
   pol2:d('pol2'),depth:undoDepth(),poles:HIT.filter(h=>h.k==='pole').length,
   together:Math.abs(r('ploadbtn').top-r('profbtn').top)<1&&r('ploadbtn').right<=r('srchbtn').left&&r('srchbtn').right<=r('profbtn').left,
   round:['ploadbtn','srchbtn','profbtn'].every(id=>getComputedStyle(document.getElementById(id)).borderRadius==='50%'),
   lights:document.querySelectorAll('#navthemes button').length===LIGHTINGS.length};});
 ok(bar.tabbar==='none'&&bar.navtog!=='none'&&bar.psel==='none'&&bar.light==='none',
  'on a phone the tabs fold to one, and the picker and the lighting menu leave the bar, '+JSON.stringify(bar));
 ok(bar.together&&bar.round,'the loader, search and the person sit together at the upper right, all three round');
 ok(bar.lights,'and every lighting is in the main menu');
 ok(bar.hist==='none'&&bar.depth>0,'undo is hidden on a phone and still takes, depth '+bar.depth);
 ok(bar.pol2==='none'&&bar.poles===2,'the poles are inside the core and the strip under the picture is gone, '+bar.poles+' poles');

 /* THE CORE'S OWN RELEASE PATH, ON A COARSE POINTER. GF deferred every touch
    to fire on release rather than on press, so a drag could still be told
    from a tap, and the core's own opening lived only in the pointerup
    handler's PAN branch, never in hitPress. Deferring the core through the
    same TAP path armed both and PAN never got read, because pointerup checks
    TAP first and returns. Measured with a real touch dispatch before this
    line existed: 0 of 6 press lengths opened the reading, where a tap on an
    address still opened its own. The core is now left out of TAP entirely,
    on every pointer type, so PAN alone decides it, exactly as before GF. */
 await touchPg.evaluate(()=>{fviewSet('wheel');S.zoom=1;S.panx=0;S.pany=0;reframe();rdClose();render();});
 await touchPg.waitForTimeout(300);
 const coreTouch=await(async()=>{
  const c=await touchPg.evaluate(()=>{const b=document.getElementById('cv').getBoundingClientRect();
   const h=HIT.find(h=>h.k==='core'); return {x:b.left+h.x,y:b.top+h.y};});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:c.x,y:c.y,id:7}]});
  await touchPg.waitForTimeout(150);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await touchPg.waitForTimeout(400);
  return touchPg.evaluate(()=>(document.getElementById('rdrill').textContent||'').trim());})();
 ok(/The core/.test(coreTouch),'a coarse pointer tap on the core opens the core reading, got '
  +JSON.stringify(coreTouch.slice(0,30)));
 await touchPg.evaluate(()=>rdClose());}
await touchPg.close(); await touchCtx.close();

console.log('\n=== the frame moves, and the core opens ===');
/* LEFT DRAG. It wrote S.panx and called render, and render draws from CX and
   CY, which only reframe() sets. So the numbers moved and the picture did not,
   at every zoom level. Measured before the fix: a 72 pixel drag took panx from
   0 to 72 and left CX at 332. */
await page.evaluate(()=>{loadP(PERSON('James'));setTab(TAB.FIELD);});
await page.waitForTimeout(300);
const pan=await page.evaluate(()=>{
 const cv=document.getElementById('cv'), rc=cv.getBoundingClientRect();
 /* a spot the hit test calls empty, found rather than assumed */
 let sx=null,sy=null;
 for(let yy=10;yy<rc.height-10&&sx===null;yy+=9)
  for(let xx=10;xx<rc.width-10;xx+=9){if(!hitTest(xx,yy)){sx=xx;sy=yy;break;}}
 const ev=(t,X,Y)=>cv.dispatchEvent(new PointerEvent(t,{clientX:rc.left+X,
  clientY:rc.top+Y,pointerId:9,button:0,buttons:1,bubbles:true,
  pointerType:'mouse',isPrimary:true}));
 function drag(z){
  S.zoom=z;S.panx=0;S.pany=0;reframe();render();
  const c0=CX, d0=CY;
  ev('pointerdown',sx,sy);
  for(let d=12;d<=72;d+=12)ev('pointermove',sx+d,sy+d);
  ev('pointerup',sx+72,sy+72);
  return {dx:Math.round(CX-c0),dy:Math.round(CY-d0)};}
 const at1=drag(1), at3=drag(3);
 /* a press that never moves is still a click on the core */
 S.zoom=1;S.panx=0;S.pany=0;reframe();render();rdClose();
 const core=HIT.filter(h=>h.k==='core')[0];
 ev('pointerdown',core.x,core.y); ev('pointerup',core.x,core.y);
 const opened=(document.getElementById('rdrill').textContent||'').trim().length;
 rdClose();
 /* and a NaN cannot brick the frame, which it could: CX is read by every draw
    and every hit test, so one bad value stopped the wheel for the session. */
 S.zoom=NaN; S.panx=NaN; reframe();
 const survives=isFinite(CX)&&isFinite(CY)&&isFinite(U);
 S.zoom=1;S.panx=0;S.pany=0;reframe();render();
 return {spot:[sx,sy],at1,at3,opened,survives};});
ok(pan.at1.dx===72&&pan.at1.dy===72,
 'left drag moves the frame at zoom 1, got '+JSON.stringify(pan.at1));
ok(pan.at3.dx===72&&pan.at3.dy===72,
 'and at zoom 3, got '+JSON.stringify(pan.at3));
ok(pan.opened>120,'a press on the core that never moves still opens the reading, got '+pan.opened);
ok(pan.survives,'a non finite zoom cannot leave the frame unrecoverable');
console.log(' ',JSON.stringify(pan));

/* THE CORE ATOMIZES. Three layers, each a real decomposition of CQ, each
   fading in over its own threshold. Nothing at zoom 1, which is the state
   every person starts in. */
/* a coherent field, so the feathers have length, and one frame per reading:
   the wheel draws on a requestAnimationFrame, so HIT belongs to the frame
   BEFORE the one this asked for. */
await page.evaluate(()=>{loadP(PERSON('Rosa')); setTab(TAB.FIELD);});
await page.waitForTimeout(260);
const core={steps:await page.evaluate(()=>CORE_STEP.slice())};
for(const [k,z] of [['z1',1],['z18',1.8],['z28',2.8],['z42',4.2]]){
 await page.evaluate(zz=>{S.zoom=zz;S.panx=0;S.pany=0;reframe();render();},z);
 await page.waitForTimeout(220);
 core[k]=await page.evaluate(()=>({
  a:[coreLayerA(0),coreLayerA(1),coreLayerA(2)].map(x=>+x.toFixed(2)),
  open:+coreOpen().toFixed(2),res:coreResolved(),
  rad:+(HIT.filter(h=>h.k==='core')[0].rad).toFixed(1)}));}
await page.evaluate(()=>{S.zoom=1;S.panx=0;S.pany=0;reframe();render();});
ok(core.z1.open===0&&core.z1.res==='',
 'the core is closed at zoom 1, which is where everybody starts');
ok(core.z18.a[0]>0&&core.z18.a[1]===0,'the triad comes in first, got '+core.z18.a);
ok(core.z28.a[1]>0&&core.z28.a[2]===0,'then the seven seats, got '+core.z28.a);
ok(core.z42.a[2]>0,'then the twenty one laws, got '+core.z42.a);
ok(core.steps[0]<core.steps[1]&&core.steps[1]<core.steps[2],
 'the thresholds are ordered, got '+core.steps);
/* each layer ramps rather than snapping, so nothing appears between one frame
   and the next */
ok(core.z18.a[0]>0&&core.z18.a[0]<1,'a layer fades in rather than snapping, got '+core.z18.a[0]);
/* an exploded view needs somewhere to explode into */
ok(core.z42.rad>core.z1.rad*1.5,
 'the core grows as it opens, '+core.z1.rad+' to '+core.z42.rad);
/* this said "and it says what it is showing", which was the line under the
   depth bar. BA2 cut that line, so nothing says it now; the name is still how
   this block holds which layer resolved at 2.8. */
ok(core.z28.res==='the seven assemblage points','and the layer resolved there is the seven assemblage points, got '+core.z28.res);
console.log(' ',JSON.stringify(core));

console.log('\n=== the readout stays off the pointer, and a real press reaches the core ===');
/* BA6. "The tooltip covers up the mouse point." The readout was placed in the
   canvas's coordinates and drawn in the stage's, so it landed 110 pixels left
   of and 87 above where it was aimed and sat on the pointer across the wheel.
   Measured on the build before the fix: 527 of 964 readouts over the pointer,
   at three widths and three zooms, the core first at every one.

   The press in the frame block above could not have seen it. It dispatches
   its events straight at the canvas, and an event handed to an element has
   already been delivered: nothing on top can intercept it and no box can cover
   it. These go through the mouse, which is the only route a person has. */
await page.evaluate(()=>{loadP(PERSON('Abraham'));setTab(TAB.FIELD);
 S.zoom=1;S.panx=0;S.pany=0;reframe();render();S.pin=null;rdClose();});
await page.waitForTimeout(300);
const offPtr=await (async()=>{
 /* one point per target, found from HIT rather than assumed, and only the
    ones a pointer can actually reach on this viewport */
 const pts=await page.evaluate(()=>{
  const rc=document.getElementById('cv').getBoundingClientRect(), out=[];
  HIT.forEach(h=>{let x,y;
   if(h.x!==undefined){x=h.x;y=h.y;}
   else{const a=(h.a0+h.a1)/2,r=(h.r0+h.r1)/2;x=h.cx+Math.cos(a)*r;y=h.cy+Math.sin(a)*r;}
   const X=rc.left+x,Y=rc.top+y;
   if(x>2&&y>2&&x<rc.width-2&&y<rc.height-2&&X<innerWidth-2&&Y<innerHeight-2)
    out.push([X,Y]);});
  return out;});
 let on=0,over=0,first=null;
 for(const [X,Y] of pts){
  await page.mouse.move(X,Y);
  const r=await page.evaluate(([X,Y])=>{const pr=document.getElementById('probe');
   if(!pr.classList.contains('on'))return null;
   const b=pr.getBoundingClientRect();
   return X>=b.left&&X<=b.right&&Y>=b.top&&Y<=b.bottom;},[X,Y]);
  if(r===null)continue; on++;
  if(r){over++; if(!first)first=[Math.round(X),Math.round(Y)];}}
 /* and the core, pressed the way a person presses it: arrive, read the
    readout that says to click, click */
 const c=await page.evaluate(()=>{S.pin=null;rdClose();
  const rc=document.getElementById('cv').getBoundingClientRect();
  const h=HIT.filter(h=>h.k==='core')[0]; return {x:rc.left+h.x,y:rc.top+h.y};});
 await page.mouse.move(c.x-60,c.y-60); await page.mouse.move(c.x,c.y,{steps:6});
 const said=await page.evaluate(()=>{const pr=document.getElementById('probe');
  return pr.classList.contains('on')?pr.textContent:'';});
 await page.mouse.down(); await page.mouse.up();
 await page.waitForTimeout(250);
 const opened=await page.evaluate(()=>
  (document.getElementById('rdrill').textContent||'').replace(/\s+/g,' ').trim());
 /* off the wheel and onto bare ground, so no later block inherits a hover */
 await page.mouse.move(4,996);
 await page.evaluate(()=>{S.pin=null;rdClose();render();});
 return {targets:pts.length,on,over,first,said,opened};})();
ok(offPtr.on>100,'the readout comes up on the wheel\'s targets under a real pointer, '
 +offPtr.on+' of '+offPtr.targets);
ok(offPtr.over===0,'and it is never over the pointer, '+offPtr.over+' of '+offPtr.on
 +(offPtr.first?', first at '+offPtr.first:''));
ok(/the core/.test(offPtr.said)&&/Click for the breakdown/.test(offPtr.said),
 'the core\'s readout is up and says to click, said '+JSON.stringify(offPtr.said.slice(0,40)));
/* runCoreDrill's own first two lines, which no other drill prints */
ok(/The core\s*(CQ \d|not read yet)/.test(offPtr.opened),
 'and a real press on the core opens the core, got '+JSON.stringify(offPtr.opened.slice(0,40)));
console.log('  '+offPtr.on+' readouts under a real pointer, '+offPtr.over+' over it, and the press opened '
 +JSON.stringify(offPtr.opened.slice(0,36)));

console.log('\n=== the lines he struck on the Field are gone ===');
/* BA2 and BA9. The line under Charge, "the core is showing the triad, the
   shell is showing the fetters", and the legend over the wheel, "The ring is
   the seven seats". Two elements and two writers, not one line counted twice.
   Read at zoom 2, because that is where the line under Charge used to appear:
   at zoom 1 it was hidden anyway and an absence there proves nothing. The
   third, the worked example notice, is held at the release below and at the
   rail's setters here. */
const struck=await page.evaluate(()=>{
 loadP(PERSON('Abraham')); setTab(TAB.FIELD);
 setZoom(2,CW/2,CH/2);
 /* innerText and not textContent: the stage also hosts the hidden surfaces of
    other tabs, the wisdom school among them, and a phrase in there is not a
    line on the Field */
 const txt=(document.getElementById('subbar').innerText||'')
  +' '+(document.getElementById('stage').innerText||'');
 const o={note:!!document.getElementById('zoomnote'),
  legend:!!document.getElementById('cvlegend'),
  resolved:coreResolved()+' / '+fetResolved(),
  showing:/is showing the/.test(txt), ring:/The ring is the seven seats/.test(txt)};
 S.zoom=1;S.panx=0;S.pany=0;reframe();render();
 return o;});
ok(!struck.note&&!struck.legend,'neither element is in the document, zoomnote '
 +struck.note+', legend '+struck.legend);
ok(/triad/.test(struck.resolved),'zoom 2 still resolves the layers the line used to name, '
 +struck.resolved);
ok(!struck.showing&&!struck.ring,'and neither sentence is anywhere on the Field there');
console.log('  '+JSON.stringify(struck));
/* THE NOTICE HAD SIX MORE DOORS. BC1 routed the rail's blueprint domains, root
   domains and archetypes, and the wheel's two rings, through notYours, which
   printed the struck sentence word for word from every one of them. A press
   on one of them on a worked example, through the control itself. */
const setter=await page.evaluate(()=>{
 loadP(PERSON('Abraham')); setTab(TAB.FIELD);
 const who=S.who, st=document.getElementById('status');
 document.querySelector('#doms button').click();
 return {stayed:S.who===who, said:st.textContent||'', kind:st.getAttribute('data-kind')};});
/* AND NOW IT SAYS NOTHING. Round HS: the one line this held to was the red
   "Nothing changed on a worked example." under the logo, which a fail status
   never clears, and he asked for it never to be there. The refusal still
   holds, so the profile stays put; the status region stays empty. */
ok(setter.stayed&&!setter.said&&!setter.kind,
 'a rail setter on a worked example stays put and prints nothing, said '
 +JSON.stringify(setter.said));

console.log('\n=== the fetters grow, and one of them runs a protocol ===');
/* The shell resolved nothing on zoom: an address was a tick at every
   magnification, so coming in gave a bigger tick and no more information. */
/* n.disp eases toward n.sq at 0.14 a frame, and the address depth is drawn
   from disp, so a reading taken before it settles is a reading of an animation
   in progress. Measured: the same address came back 13.3 on both zooms because
   both were read mid-ease. Let it land. */
await page.evaluate(()=>{loadP(PERSON('James'));setTab(TAB.FIELD);});
await page.waitForTimeout(900);
const fet={steps:await page.evaluate(()=>FET_STEP.slice())};
for(const [k,z] of [['z1',1],['z28',2.8],['z46',4.6]]){
 await page.evaluate(zz=>{S.zoom=zz;S.panx=0;S.pany=0;reframe();render();},z);
 await page.waitForTimeout(420);
 fet[k]=await page.evaluate(()=>{
  const hits=HIT.filter(h=>h.k==='node');
  /* the heaviest address, and how deep its target now reaches */
  const heavy=W.filter(x=>x.sq>=4).sort((a,b)=>b.sq-a.sq)[0];
  const hh=hits.filter(h=>h.n===heavy)[0];
  return {a:[fetA(0),fetA(1)].map(x=>+x.toFixed(2)),res:fetResolved(),
   n:hits.length,
   /* angular width and radial depth of one target, in the wheel's own units */
   wide:+((hh.a1-hh.a0)*1000).toFixed(1),
   deep:+((hh.r1-hh.r0)/U*100).toFixed(1)};});}
ok(fet.z1.a[0]===0&&fet.z1.res==='','the shell is closed at zoom 1');
/* THE THRESHOLDS CAME DOWN on the owner's ruling, because every symbol he
   asked to see was being drawn after the ring had left the frame: the shell
   is fully on screen only to zoom 2.08 and the glyph layer used to start at
   2.60. At 1.55 and 2.05 both layers are already open by 2.8, so the
   assertion is the ORDERING rather than a pair of values at one zoom. The
   glyph never arrives after the name. */
ok(fet.z28.a[0]>=fet.z28.a[1],'the glyph layer is never behind the name layer, got '+fet.z28.a);
ok(fet.z28.a[0]>0,'and the shell is open by 2.8, got '+fet.z28.a[0]);
ok(fet.z46.a[1]>0,'then they are named, got '+fet.z46.a);
ok(fet.z46.wide>fet.z1.wide,'a grown address is a wider target, '+fet.z1.wide+' to '+fet.z46.wide);
ok(fet.z46.deep>fet.z1.deep,'and a deeper one, '+fet.z1.deep+' to '+fet.z46.deep);
ok(fet.z1.n===108&&fet.z46.n===108,'and there are still 108, never more and never fewer');
console.log(' ',JSON.stringify(fet));

/* RUN THE PROTOCOL HERE. The reading used to end at the reading. */
const prot=await page.evaluate(()=>{
 S.zoom=1;S.panx=0;S.pany=0;reframe();render();
 const heavy=W.filter(x=>x.sq>=4).sort((a,b)=>b.sq-a.sq)[0];
 const empty=W.filter(x=>x.sq<1)[0];
 runNodeDrill(heavy);
 const onHeld=!!document.querySelector('[data-prot]');
 const copy=(document.getElementById('rdrill').textContent||'');
 runNodeDrill(empty);
 const onEmpty=!!document.querySelector('[data-prot]');
 const emptyCopy=(document.getElementById('rdrill').textContent||'');
 runNodeDrill(heavy);
 document.querySelector('[data-prot]').click();
 const out={onHeld,onEmpty,
  open:RUN.open,queue:RUN.queue.length,plan:RUN.plan.length,
  addr:RUN.queue[0]&&RUN.queue[0].k, want:heavy.k,
  /* the run names the address rather than leaving a person to press and find out */
  says:/Four channels, twenty five lines/.test(copy),
  emptySays:/nothing to release/.test(emptyCopy)};
 relClose(); rdClose();
 return out;});
ok(prot.onHeld,'an address that is carrying offers the protocol');
ok(!prot.onEmpty,'and an empty one does not, because that would be a ritual');
ok(prot.emptySays,'which it says, rather than showing a control that refuses');
ok(prot.says,'the control states what the run will be before it is pressed');
ok(prot.open&&prot.queue===1,'pressing it opens a run scoped to that one address');
ok(prot.addr===prot.want,'and it is the address that was clicked, '+prot.addr);
ok(prot.plan>0&&prot.plan<=25,'with a real plan under the cap, got '+prot.plan);
console.log(' ',JSON.stringify(prot));

console.log('\n=== the summary, the opening screen ===');
/* The app opens here, so this surface is what a stranger sees and what an
   owner comes back to. It carries four blocks that did not exist before this
   pass and none of them had a gate. */
const sum=await page.evaluate(()=>{
 loadP(PERSON('James')); setTab(TAB.SUMMARY);
 const q=s=>document.querySelectorAll(s).length;
 const body=document.getElementById('sumbody');
 /* every ring on this surface is the same object: icon, arc, pill. The
    Summary draws none on a read profile since 27 November (the coherence ring
    is struck), so this holds the ones the unread page and the rail may draw
    and passes with none. */
 const rings=[...document.querySelectorAll('#sumbody .cr,#sumstack .cr')];
 const badRing=rings.filter(c=>!c.querySelector('svg.arc')||!c.querySelector('.gl svg'));
 /* a pill that is empty must not paint, or a colour marker grows a chip */
 const emptyPill=rings.filter(c=>{const v=c.querySelector('.v');
  return v&&!v.textContent.trim()&&getComputedStyle(v).display!=='none';});
 const bars=[...document.querySelectorAll('#sumstack .ss-bar')];
 return {
  storyP:q('#sumbody .s-story .s-p'),
  bars:bars.length,
  fills:q('#sumstack .ss-fill'),
  /* every name printed, no hover needed: each bar's own text carries its value */
  empty:bars.filter(b=>!(b.querySelector('.ss-v')||{}).textContent).length,
  /* nothing he struck is still on the page */
  struck:['sumday','sumrun','sumloop'].filter(i=>document.getElementById(i)).length
   /* #sumhello stays in the document as the information rail's door on every
      other page (29 November); here it must not show, the talk is in place */
   +(((e)=>e&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().width>0)(document.getElementById('sumhello'))?1:0)
   +q('#sumbody .s-plate,#sumbody .sg-drive,#sumbody .sg-today,#sumbody .s-src'),
  /* no birth suggestion in the rail */
  sug:q('#sumstack .sp-sugs,#sumstack .sp-sug'),
  rings:rings.length, badRing:badRing.length, emptyPill:emptyPill.length,
  /* nothing may run wider than its own column */
  over:[...body.querySelectorAll('*')].filter(e=>e.scrollWidth>e.clientWidth+2
   &&getComputedStyle(e).overflowX==='visible').length,
  text:(body.textContent||'').replace(/\s+/g,' ')};});
/* RE-POINTED, 27 November, his words: the Summary is "who I am today and what
   Source AI is seeing", and the left rail is the root energetics as bars with
   the names printed. What the page and its rail carry is read where it lives
   now: the Reading as three paragraphs, and the stack as one bar per fact in
   #sumstack, with at least one filled (the archetypes, the only readings that
   carry a percent). What was struck is asserted absent: today's fields, What
   is running, the 15 percent ring, What drives it, "Written from" and the
   right rail's talk button. Every ring the page draws is still held to icon,
   arc and pill, and with none drawn the check passes. */
ok(sum.storyP===3,'the story is three paragraphs, got '+sum.storyP);
ok(sum.bars>=10,'the left rail is a stack of bars, one per fact, got '+sum.bars);
ok(sum.fills>=1,'the archetype bars fill, got '+sum.fills);
ok(sum.empty===0,'every bar prints its value, got '+sum.empty+' empty');
ok(sum.struck===0,'nothing he struck is on the page, got '+sum.struck);
ok(sum.sug===0,'no birth suggestion in the rail, got '+sum.sug);
ok(sum.badRing===0,
 sum.rings+' rings and every one is icon, arc and pill, bad '+sum.badRing);
ok(sum.emptyPill===0,'an empty value paints no pill, got '+sum.emptyPill);

/* ---------------------------------------------------------------------------
   THE LADDER, AND THE RULING IT HAD TO GET PAST

   The owner asked for badges, achievements and a score, and this product has a
   standing ruling that a reading is never a score and a count is never printed
   against a total. Both hold, because a reading and a record are different
   things: what is true of you now has no maximum and is nobody's business to
   score, and what you did is a count of events that happened.

   So the surface is allowed to count days, minutes, addresses and marks, and
   is not allowed to print any of them as a share of anything. This sweeps the
   rendered text for that shape. Sixteen marks exist and the word sixteen must
   not be on the page, nor "of 16", nor a percentage beside a mark.
--------------------------------------------------------------------------- */
console.log('\n=== the ladder, and no score ===');
{const ld=await page.evaluate(async()=>{
  loadP(PERSON('James'));
  const base=Date.now();
  CURP.rituals=[]; for(let i=0;i<9;i++)
   CURP.rituals.push({t:new Date(base-i*86400000).toISOString(),min:14,steps:['a']});
  setTab(TAB.COMPASS);
  await new Promise(r=>setTimeout(r,500));
  const el=document.querySelector('.ld');
  if(!el)return {missing:true};
  const txt=el.textContent;
  return {missing:false,
   marks:document.querySelectorAll('.ld-m').length,
   glyphs:[...document.querySelectorAll('.ld-m svg path')].map(x=>x.getAttribute('d')),
   streak:(document.querySelector('.ld-n')||{}).textContent,
   nexts:document.querySelectorAll('.ld-next').length,
   acc:document.querySelectorAll('.ld-acc button').length,
   /* the shapes a count against a total takes */
   ofN:/\b\d+\s*(of|\/)\s*\d+\b/i.test(txt),
   pct:/\d+\s*%/.test(txt),
   total:new RegExp('\\b'+MARKS.length+'\\b').test(txt),
   txt:txt.slice(0,40)};});
 ok(!ld.missing,'the ladder renders on the compass');
 ok(ld.marks>0,'earned marks are shown, got '+ld.marks);
 ok(ld.glyphs&&ld.glyphs.every(Boolean)&&new Set(ld.glyphs).size===ld.marks,
  'every mark wears its own icon');
 ok(ld.streak==='9','the streak is nine days, got '+ld.streak);
 ok(ld.nexts===1,'exactly one next mark is named, got '+ld.nexts);
 ok(ld.acc===1,'and the accountability half hands over one control, got '+ld.acc);
 ok(!ld.ofN,'no count is printed against a total');
 ok(!ld.pct,'and no mark carries a percentage');
 ok(!ld.total,'and the number of marks that exist is never stated');
 console.log('  marks',ld.marks,' streak',ld.streak);}
/* ANALYTICS HAS ITS OWN DOOR NOW, round LV, unfolded from Summary on the
   Games precedent: an integer never renumbers, so it kept TAB.ANALYTICS and
   this render is a tab of its own rather than a child that rode in on
   Summary's arrival. This used to read #ana's text while still on the
   Summary tab, where the fold left it visible; it is emptied on the way out
   now, the same as every other tab, so the check follows it to its own
   door. */
const anaTab=await page.evaluate(()=>{loadP(PERSON('James')); setTab(TAB.ANALYTICS);
 return (document.getElementById('ana').textContent||'').trim().length;});
ok(anaTab>200,'Analytics renders on its own tab, got '+anaTab+' chars');
ok(sum.over===0,'nothing on the surface overflows its own box, got '+sum.over);
/* the prose is a reading, not a template: it names what was measured */
ok(/blueprint you were born on|no birth data/.test(sum.text),
 'the story opens on the spiritual layer');
/* RE-RULED, for the same reason as the onboarding row above. This asserted the
   literal word "Momentum", which was a Label glued to the front of a Reading:
   one string doing two jobs, on a surface where neither of the other two
   paragraphs carries a label, and a sentence that opened on its own
   denominator. The intent is that the reading closes on which way the field
   leans, so the row asserts that instead of the word. */
/* 16 October, his words: "change the field to 'your energy leans malignant',
   because energy is more natural. Field is just too abstract." So the subject
   is held, and the word after it, and the old subject is held out. */
ok(/Your energy leans (?:positive|negative)\b/.test(sum.text)&&!/the field leans/i.test(sum.text),
 'and closes on which way your energy leans, never the field');
ok(!/undefined|NaN|\[object/.test(sum.text),'and nothing leaked a placeholder');
console.log(' ',JSON.stringify({bars:sum.bars,fills:sum.fills,rings:sum.rings}));

/* every control on the surface opens something. a button that does nothing is
   the defect this product keeps finding in itself. */
const sumOpen=await page.evaluate(()=>{
 loadP(PERSON('James')); setTab(TAB.SUMMARY);
 const sel=['[data-sp]','[data-num]','[data-dom]','[data-seat]','[data-arch]','[data-gl]'];
 const out={};
 sel.forEach(s=>{
  /* rdClose re-renders, and a re-render replaces the whole surface, so the
     node has to be found AFTER the close or the click lands on a detached
     element and silently does nothing. */
  rdClose();
  const b=document.querySelector('#sumbody '+s);
  if(!b){out[s]='absent';return;}
  b.click();
  out[s]=(document.getElementById('rdrill').textContent||'').trim().length;});
 rdClose();
 return out;});
Object.keys(sumOpen).forEach(k=>{
 ok(sumOpen[k]==='absent'||sumOpen[k]>60,
  'the summary control '+k+' opens a reading, got '+sumOpen[k]);});
console.log(' ',JSON.stringify(sumOpen));

/* the six numbers are the six numbers, and they are the person's own */
const numUI=await page.evaluate(()=>{
 loadP(PERSON('James'));
 const N=numerologyOf('James',null);
 setTab(TAB.SUMMARY);
 /* the six numbers are the left rail's bars now (#sumstack), 27 November */
 const txt=(document.getElementById('sumbody').textContent||'')+' '+(document.getElementById('sumstack').textContent||'');
 return {full:N.parts.join(' '), inPage:txt.indexOf('James Edward Cavanaugh')>=0,
  lp:N.lifePath, hasLp:txt.indexOf('Life path')>=0,
  /* THE CONVERGENCE SHOWS ITS BASIS, never a bare percentage.

     This asserted the literal form "N of M comparisons". That form is a count
     against a total, which the Bible forbids outright, and the copy underneath
     it used to carry a sentence explaining that it was not a score, which is an
     admission that it read as one. The ruling is the one that moved, not the
     code, so the gate now asserts what the ruling actually wants: both numbers
     are on the page, the word comparisons is there to say what they count, and
     no percentage is offered in their place. */
  basis:/\bcomparisons?\b/.test(txt)&&/\b\d+\b/.test(txt),
  noFrac:!/\d+\s+of\s+\d+\s+comparisons/.test(txt),
  pct75:/convergence[^.]*\d+%/i.test(txt)};});
ok(numUI.inPage,'the full name is read, not the roster nickname');
ok(numUI.hasLp,'and the six numbers are on the page');
/* RETIRED 20 November: the Birth comparison fold left the Summary with
   everything under Your patterns, on his ruling recorded above at "the
   summary, the opening screen". sumConverge still exists and its drill is
   unchanged. */
ok(numUI.noFrac,'and does not state them as a count against a total');
ok(!numUI.pct75,'and never a bare percentage with no denominator');

console.log('\n=== every tab fits a phone ===');
/* The stage drops its overflow and its min height at 720 so the wheel can flow
   down the screen. The tab panels stayed position:absolute against it, so every
   one of them rendered into a 36px window with the rest clipped: Knowledge had
   5,729 pixels of content inside it and Games 3,564, with no way to reach any
   of it. A panel taller than its own box is the whole bug, so that is the
   assertion. */
const phone=await browser.newPage({viewport:{width:390,height:844}});
await phone.goto(FILE,{waitUntil:'load'}); await booted(phone); await phone.waitForTimeout(700);
for(const [t,sel] of [['STORY','#story'],['SUMMARY','#sum'],['ANALYTICS','#ana'],
                      ['INTAKE','#iq'],['KNOW','#know'],['GAMES','#games']]){
 const r=await phone.evaluate(([tt,ss])=>{
  loadP(PERSON('James')); setTab(TAB[tt]);
  if(tt==='KNOW')kbRender();
  if(tt==='GAMES'){GAME='lg'; gmRender(); lgStart();}
  const e=document.querySelector(ss);
  const box=Math.round(e.getBoundingClientRect().height);
  return {box, sh:e.scrollHeight, body:document.body.scrollHeight,
   wide:document.documentElement.scrollWidth>window.innerWidth};},[t,sel]);
 await phone.waitForTimeout(120);
 ok(r.sh<=r.box+4,t+' is not clipped on a phone: '+r.sh+' of content in a '+r.box+' box');
 ok(r.box>200,t+' actually rendered on a phone, box '+r.box);
 ok(!r.wide,t+' does not scroll the page sideways on a phone');}
await phone.close();

console.log('\n=== real JS errors across all of the above ===');
ok(real.length===0,'JS errors: '+real.slice(0,4).join(' | '));
console.log('  count:',real.length);
console.log('\n=== settings does not take the rail with it when it leaves ===');
/* Settings has no entry in TABDEF, by design, and setTab cleared the body's
   tab class from TABDEF alone while adding it from TABDEF plus TABEXTRA. So
   tab-settings went on and never came off, and the rule that collapses the
   right rail on Settings stayed applied on every surface for the rest of the
   session. The centre column kept rendering, so nothing looked broken.

   Asserted on the class and on the measured rail, because the class is the
   cause and the rail is what a person loses. */
const stuck=await page.evaluate(()=>{
 /* the first rail section that is on the page, by what it is and not by
    where it sits: SV18 hid Energetic summary, the first [data-rail] in the
    document, and the first by position then measured a hidden section at 0 */
 const railW=()=>{const r=[...document.querySelectorAll('[data-rail]')].find(x=>x.getClientRects().length);
  return r?Math.round(r.getBoundingClientRect().width):-1;};
 const o={};
 setTab(TAB.FIELD); render(); o.before=railW();
 setTab(TAB.SETTINGS); render(); o.onSettings=railW();
 setTab(TAB.FIELD); render();
 o.after=railW();
 o.cls=document.body.className;
 /* every extra surface, not only Settings, because the defect is the table
    and not the tab */
 o.leftOver=Object.keys(TABEXTRA).filter(function(k){
  var T=TABEXTRA[k];
  return T&&T.cls&&document.body.classList.contains(T.cls);});
 return o;});
ok(stuck.before>0,'the rail is on the screen to begin with, measured '+stuck.before);
ok(stuck.after===stuck.before,
 'and it is the same width after a visit to settings, was '+stuck.before+' now '+stuck.after);
ok(stuck.leftOver.length===0,
 'no folded surface leaves its body class behind: '+(stuck.leftOver.join(' ')||'none'));

console.log('\n=== the compass has two ends and both are doors ===');
/* The cone was a picture of a direction with nothing at either end of it. The
   top is anchored by the twelve, the bottom by the blueprint and the nine
   circles, and the rule that governs both is that they render as behaviours
   and never as entities. */
const pole=await page.evaluate(()=>{
 const o={};
 loadP(GORDON()); setTab(TAB.FIELD); render();
 o.who=(PEOPLE[S.who]||{}).nm;
 o.ends=document.querySelectorAll('#pol2 [data-polend]').length;
 const txt=()=>(document.getElementById('rdrill').textContent||'').replace(/\s+/g,' ');
 runPoleDrill('up'); o.up=txt(); o.mirrorUp=MIRROR.map(m=>m.up);
 runPoleDrill('dn'); o.dn=txt();
 /* THE CASCADE STEP, 27 November. Six rows, each wearing the mark its own
    table entry carries, in the table's order, after the referral. The mark is
    compared to the data rather than only counted, so a row that drew some
    other state's icon fails here. */
 {const host=document.getElementById('rdrill');
  const rows=[...host.querySelectorAll('[data-cascade]')];
  o.casc=rows.map(r=>r.getAttribute('data-cascade'));
  o.cascWant=CASCADE.map(c=>c.nm);
  o.cascMarked=rows.filter((r,i)=>{const p=r.querySelector('svg.ad-gl path');
   return p&&CASCADE[i]&&p.getAttribute('d')===CASCADE[i].ic&&p.getAttribute('fill')==='none'
    &&r.getAttribute('title')===CASCADE[i].d;}).length;
  const html=host.innerHTML, ref=html.indexOf('licensed clinician'), cas=html.indexOf('data-cascade');
  o.cascAfterRefer=ref>=0&&cas>ref;}
 /* A DESCENT RECORD IS NEVER PAINTED, 23 October. The voice gate sets
    content.researchPasses and content.inferenceBasis aside as a record about
    the copy (NOT_COPY in .claude/skills/atuned-voice/check.py), on the ground
    that nothing that ships reads them, and its guard can only see a read by
    name. This measures the paint. The dark read is the one route a DESCENT
    entry has to a screen, so every string of those two records is looked for
    in what this drill draws, its text and every attribute, and none may be
    there. What it does paint, each step's name and its title, is looked for
    first: a probe that cannot find what is there proves nothing about what
    is not. */
 {const el=document.getElementById('rdrill'), seen=[el.textContent];
  el.querySelectorAll('*').forEach(n=>{for(const a of n.attributes)seen.push(a.value);});
  const paint=seen.join('\n'), rec=[];
  (function walk(v){if(typeof v==='string')rec.push(v);
   else if(v&&typeof v==='object')Object.values(v).forEach(walk);})
   (DESCENT.map(d=>[d.content&&d.content.researchPasses,d.content&&d.content.inferenceBasis]));
  o.steps=DESCENT.length;
  o.stepsPainted=DESCENT.filter(d=>paint.indexOf(d.nm)>=0&&paint.indexOf(d.d)>=0).length;
  o.recordStrings=rec.length;
  o.recordPainted=rec.filter(t=>t.length>=12&&paint.indexOf(t)>=0);}
 /* a row on either roster opens that axis with both poles on it */
 runPoleDrill('up');
 const row=document.querySelector('#rdrill [data-mirror]');
 o.rows=document.querySelectorAll('#rdrill [data-mirror]').length;
 if(row){row.click(); o.axis=txt();}
 /* EX and not CQ since 25 September, as the drill reads it: the descent and
    its referral read expression, because CQ is the laws alone and cannot see
    the load that makes a field decoherent. */
 const r=compute(); o.cq=Math.round(r.EX); o.dark=darkRead(r.malig/100,r.EX).dark;
 /* AND A COHERENT FIELD IS NEVER SHOWN IT. This used to build the clean case
    by hand, zeroing the nine and setting the laws to ten. Measured, that
    construction reads CQ 9 with malignancy 81: it is not a clean field and
    never was, and the check only passed because the branch it was testing was
    dead for everybody. So the clean case is a person who is actually clean,
    by name, and the roster carries several. */
 /* AND IT IS PUT BACK BY LOADING THE CASE AGAIN, NOT BY UNDO. This pushed a
    state here and popped it after switching person, which is the crossing the
    leak block below measures: a history belongs to the record it was taken from
    and the pop now refuses, correctly. loadP is the route a person has. */
 var ri=0; for(var q=0;q<PEOPLE.length;q++)if(PEOPLE[q].nm==='Rosa')ri=q;
 loadP(ri); render();
 const rc=compute();
 o.cleanCQ=Math.round(rc.EX); o.cleanMal=Math.round(rc.malig);
 o.cleanDark=darkRead(rc.malig/100,rc.EX).dark;
 runPoleDrill('dn'); o.clean=txt();
 o.cleanCasc=document.querySelectorAll('#rdrill [data-cascade]').length;
 loadP(GORDON()); render();
 return o;});
ok(pole.ends===2,'the cone carries a door at each end, got '+pole.ends);
ok(pole.rows===8,'and eight axes on the roster, got '+pole.rows);
/* 17 NOVEMBER. The eight axis rows print the behaviour word at the coherent
   end, so Discipline and Discernment are read off MIRROR rather than typed. The
   master list under them prints the word of the pole each master stands on
   too, since the same day's ruling on the Compass still showing teachers. */
ok(pole.mirrorUp.every(w=>pole.up.indexOf(w)>=0)&&/Clarity/.test(pole.up)&&/Free Flow/.test(pole.up)&&!/Musashi|Buddha|Akhenaten|Krishna/.test(pole.up),
 'the upward roster prints behaviour words for the eight axes and for the masters, and no teacher\'s name');
ok(/Shadow/.test(pole.dn)&&/Sacrificial Extraction/.test(pole.dn)&&/Satan frozen/.test(pole.dn)&&!/Lucifer/.test(pole.dn),
 'the downward roster names the inversions and the nine circles');
ok(/behaviours, not entities/.test(pole.dn),
 'and says in the copy that they are behaviours rather than entities');
ok(/Discipline against Sacrificial Extraction|against/.test(pole.axis),'an axis opens with both poles on it');
ok(/\?/.test(pole.axis),'carrying the question that tells them apart');
ok(/not a verdict/.test(pole.axis),'and saying it is not a verdict');
/* THE SAFETY RULE, carried out of the book. Gordon is the heaviest case in
   the roster and sits under the floor with a malignant shape, which is the one
   configuration the codex says to refer out rather than work. */
ok(pole.who==='Gordon','the heaviest case is the one being read, got '+pole.who);
ok(pole.dark===true,'the heaviest case reads malignant and decoherent at once, CQ '+pole.cq);
ok(/licensed clinician/.test(pole.dn),'and the referral is on the surface, not only in the book');
ok(/reading of what is running, not of who/.test(pole.dn),
 'said as a reading of what runs rather than a label on a person');
ok(pole.steps>0&&pole.stepsPainted===pole.steps,'the dark read paints every step of the descent by name and title, '
 +pole.stepsPainted+' of '+pole.steps+', so the probe below can see a DESCENT string');
ok(pole.recordStrings>0&&pole.recordPainted.length===0,'and paints none of the '+pole.recordStrings
 +' strings of the research record the voice gate sets aside, painted '+JSON.stringify(pole.recordPainted.slice(0,2)));
/* and none of it is shown to somebody it is not true of */
ok(pole.cleanDark===false,'a cleared field does not read as the descent, CQ '
 +pole.cleanCQ+' malignant '+pole.cleanMal);
ok(!/licensed clinician/.test(pole.clean),'and is never shown the referral');
ok(!/Both at once/.test(pole.clean),'nor the descent read');
ok(JSON.stringify(pole.casc)===JSON.stringify(pole.cascWant),
 'the dark read draws the cascade, all six states in the table\'s order, saw '+JSON.stringify(pole.casc));
ok(pole.cascMarked===pole.cascWant.length,'and every row wears its own state\'s ring mark and line, '
 +pole.cascMarked+' of '+pole.cascWant.length);
ok(pole.cascAfterRefer,'and the cascade comes after the referral, never above it');
ok(pole.cleanCasc===0,'and a cleared field is never shown the cascade, drew '+pole.cleanCasc);
/* THE FOUR CORNERS, and the one thing the surface must never do. A corner
   describes the shape of what is firing. The first build let a field at CQ 39
   read Angel because its stack all pointed inward, which is wrong twice. */
ok(/The Devil/.test(pole.dn)&&/The Demon/.test(pole.dn)&&/The Storm/.test(pole.dn)
 &&/Turned inward/.test(pole.dn),'all four stack corners are on the surface');
ok(/oldest mistake in this material/.test(pole.dn),
 'and the surface says that chaos is not malice');
ok(/It is what is left when nothing is running/.test(pole.dn),
 'and that angel is not a corner of the stack');
ok(/What is running here reads|no shape to read/.test(pole.dn),
 'the corner is phrased about what is running, never about the person');
/* the recognition lens, which is the owner's own entry framework */
const seen=await page.evaluate(()=>{
 const txt=()=>(document.getElementById('rdrill').textContent||'').replace(/\s+/g,' ');
 loadP(GORDON()); setTab(TAB.FIELD); render();
 runRecogniseDrill();
 const o={n:document.querySelectorAll('#rdrill [data-circ]').length, see:txt()};
 const first=document.querySelector('#rdrill [data-circ]');
 if(first){first.click(); o.one=txt();}
 return o;});
ok(seen.n===9,'nine sentences to start from, got '+seen.n);
ok(/^I |\bI /.test(seen.see),'written in the first person');
ok(/none of them is about being a bad person/i.test(seen.see),
 'and saying plainly that none of it is about being a bad person');
ok(!/narcissis|psychopath|saboteur/i.test(seen.see),
 'no diagnosis word appears on the sentence list');
ok(/What you might recognise/.test(seen.one)&&/Where it sits/.test(seen.one),
 'a sentence opens what it is and where it sits');
ok(/not a person and not a thing that exists/.test(seen.one),
 'and says the governor is a name for a pattern');
/* THE SECOND WAY IN. A person who cannot see themselves as bad gets the nine
   sentences. A person who cannot see themselves as identified gets the years,
   and that is most people, because an identification that is working does not
   feel like one. */
const age=await page.evaluate(()=>{
 const txt=()=>(document.getElementById('rdrill').textContent||'').replace(/\s+/g,' ');
 runRecogniseDrill();
 const o={door:!!document.getElementById('rdage')};
 if(o.door)document.getElementById('rdage').click();
 o.list=txt();
 o.years=document.querySelectorAll('#rdrill [data-age]').length;
 const y=document.querySelector('#rdrill [data-age="14"]');
 if(y){y.click(); o.year=txt();
  /* defended, and not cared about, is the one finding there is */
  const yes=document.querySelector('#rdrill [data-ag="defend"][data-v="1"]');
  if(yes)yes.click();
  const no=document.querySelector('#rdrill [data-ag="care"][data-v="0"]');
  if(no)no.click();
  o.found=txt();
  /* and the same position, meant, is a preference rather than a groove */
  const care=document.querySelector('#rdrill [data-ag="care"][data-v="1"]');
  if(care)care.click();
  o.pref=txt();}
 return o;});
ok(age.door,'the nine sentences carry a door to the years for anyone none of them fit');
ok(age.years===16,'sixteen years, got '+age.years);
ok(/mind sticks to anything that it defends/.test(age.list),'the mechanic is stated on the list');
ok(/Superman|Hulk/.test(age.list),'with the worked example that found it');
ok(/Nothing is stored here, and nothing is scored/.test(age.year),
 'a year says plainly that it keeps nothing');
ok(/A groove/.test(age.found)&&/groove, not a taste/.test(age.found),
 'defended and not meant reads as a groove');
ok(/preference, not a bias/.test(age.pref),
 'and the same position meant reads as a preference');
/* THE OPENING. A field with nothing in it had a tooltip saying to write a
   story, which is rule ten broken: a control with no affordance is the same as
   a missing feature. Both ways in were three clicks inside the bottom of the
   compass, which is rule six broken too. */
const open_=await page.evaluate(()=>{
 const o={};
 undoPush('the opening gate');
 CHILD.forEach(c=>{S.charge[c.nm]=0;S.replace[c.nm]=0;});
 SI.forEach(l=>{S.law[l.nm]=6;});
 /* unread is nothing held AND no law recorded, and four hundred checks have
    already run the intake on this page, so the recorded laws come out too and
    go back afterwards. */
 /* toYou reloads the profile when it actually switches, which puts the laws
    straight back, so the clear has to come after it and not before. */
 toYou();
 const keptLaws=CURP&&CURP.laws?JSON.parse(JSON.stringify(CURP.laws)):null;
 if(CURP)CURP.laws={};
 CHILD.forEach(c=>{S.charge[c.nm]=0;S.replace[c.nm]=0;});
 setTab(TAB.FIELD);
 /* the reading folds, and a folded section measures zero, so it is opened the
    way a person opens it rather than measured shut */
 const sec=document.querySelector('.lsec[data-sec="you"]');
 if(sec&&!sec.classList.contains('open'))sec.querySelector('.lsec-hd').click();
 render();
 o.unread=compute().unread;
 const st=document.getElementById('start');
 o.shown=!!st&&!st.hidden;
 o.txt=(st?st.textContent:'').replace(/\s+/g,' ');
 o.btns=document.querySelectorAll('#start .stbtn').length;
 o.tap=Math.min.apply(null,[...document.querySelectorAll('#start .stbtn')]
  .map(e=>{const b=e.getBoundingClientRect();return Math.min(b.width,b.height);}));
 /* each door actually opens */
 o.why={loaded:compute().loaded.length,measured:compute().measured,who:S.who,tab:S.tab};
 /* the doors moved to a data attribute. They render in the rail and on the
    summary now, and two elements cannot share one id. */
 const d2=document.querySelector('#start [data-start="nine"]'),
       d3=document.querySelector('#start [data-start="ages"]');
 if(d2){d2.click(); o.two=(document.getElementById('rdrill').textContent||'').replace(/\s+/g,' ');}
 if(d3){d3.click(); o.three=(document.getElementById('rdrill').textContent||'').replace(/\s+/g,' ');}
 /* and the block is gone once there is something to read */
 loadP(GORDON()); render();
 const st2=document.getElementById('start');
 o.after=compute().unread; o.afterShown=!!st2&&!st2.hidden;
 if(CURP&&keptLaws)CURP.laws=keptLaws;
 undoPop(); render();
 return o;});
ok(open_.unread&&open_.shown,'an empty field is offered a way in rather than a tooltip');
ok(open_.btns===4,'four doors, got '+open_.btns);
ok(open_.tap>=44,'each one clears the tap floor, smallest '+Math.round(open_.tap));
ok(/cannot think of themselves as the problem/.test(open_.txt)
 &&/cannot think of anything they identify with/.test(open_.txt),
 'and each says who it is for rather than only what it is');
/* THE AVATAR DOOR NAMES ITS DOOR AND STOPS. Round HS cut its second and third
   sentences, which defined release on a button. "Say who you are becoming" is
   where the work is aimed, and the line under it names the surface. */
ok(/Say who you are becoming\s*The avatar\.?/.test(open_.txt),
 'including the one that says where the work is aimed');
ok(/mind sticks to anything that it defends/.test(open_.three||'')
 &&/none of them is about being a bad person/i.test(open_.two||''),
 'both doors open the thing they name  '+JSON.stringify(open_.why));
ok(open_.after===false&&open_.afterShown===false,
 'and the block goes once there is something to read, because a call to action '
 +'that survives the action is furniture');
/* NOTHING IS PRINTED OFF THE DEFAULTS. With nothing held and no law measured
   CQ comes out 36 from the default six on twenty one laws. compute already
   refuses to name a band on that and the rail already says not read yet, and
   the core was still printing 36 in the largest type on the screen. The same
   reading of the same defaults, said two ways on one screen. */
const virginSweep=await page.evaluate(()=>{
 toYou();
 const keptLaws=CURP&&CURP.laws?JSON.parse(JSON.stringify(CURP.laws)):null;
 const keptIntake=CURP&&CURP.intake&&CURP.intake.answers?JSON.parse(JSON.stringify(CURP.intake.answers)):null;
 if(CURP)CURP.laws={};
 /* THE SPREAD IS ALSO DERIVED FROM THE DEFAULT SIX, percent phase 3. iqScore
    reads the three per-question answers under each law, not S.law's own
    committed figure, so this profile's real spread from an earlier step
    could still be read off it. Cleared and restored the same way laws is. */
 if(CURP&&CURP.intake)CURP.intake.answers={};
 CHILD.forEach(c=>{S.charge[c.nm]=0;S.replace[c.nm]=0;});
 /* A LAW COUNTS AS ANSWERED BY lawIn(), NOT BY S.law HOLDING A NUMBER.
    Setting S.law alone left LAW_UNSET and LAW_SEED holding whatever this
    profile's own history had set them to earlier in this same run, so
    lawIn() read every law as answered, r.complete came back true, and
    coneRead() printed Integrity off the fabricated 6es as a real figure:
    percent phase 3 turned that bare "7.7" into "77%", which this sweep
    is built to catch, and it did. loadProfile and practitioner.js's own
    reset both set S.law, LAW_UNSET and LAW_SEED together for exactly
    this reason; this sweep now does the same, and restores all three. */
 const keptUnset=Object.assign({},LAW_UNSET), keptSeed=Object.assign({},LAW_SEED);
 SI.forEach(l=>{S.law[l.nm]=6; LAW_UNSET[l.nm]=true; LAW_SEED[l.nm]=6;});
 /* EVERY TAB, NOT ONLY FIELD. A tab renders when it is set and not on every
    tick, so the Avatar's own intake summary (#iqbody) stayed drawn from
    whatever this profile last showed there and kept a real, non-default
    spread in the page's hidden markup. It surfaced once that figure carried
    a percent sign (engine/pct.js) and not before, which is this sweep's own
    signal working and not a new leak: the whole page is only honestly swept
    once every door onto it has actually been opened.

    AND TABEXTRA TOO, not only TABDEF. This swept every tab in the bar and
    still failed, intermittently, on a stray 77% traced by ancestor path to
    `#games`'s own match game: `mtBlock()` reads S.charge off CHILD, which
    this sweep does zero, but only once Games itself renders and recomputes
    it. Games (7) and Settings (9) are deliberately not in TABDEF, having no
    door in the bar (core.js's own comment on TABEXTRA), so this loop never
    reached Games, and whatever charge a prior test's real playthrough left
    on MT.pick (module state, never reset by toYou or loadP) sat stale in
    Games' markup for the rest of the run. monitor.js already walks TABDEF
    and TABEXTRA together for exactly this reason; this sweep now does the
    same. */
 TABDEF.forEach(function(t){setTab(t.k); render();});
 Object.keys(TABEXTRA).forEach(function(k){setTab(TABEXTRA[k].k); render();});
 setTab(TAB.FIELD); layout(); draw(compute());
 const r=compute();
 /* the whole rendered page, not one element, because the last time this was
    fixed the right rail was missed and a screenshot caught it. the profile
    picker comes out, because it legitimately carries ages and one of the
    people in the roster happens to be the age the defaults compute to. */
 const clone=document.body.cloneNode(true);
 clone.querySelectorAll('select,option,script,style,svg,canvas').forEach(function(x){x.remove();});
 const o={unread:r.unread, cq:Math.round(r.CQ),
  page:(clone.textContent||'').replace(/\s+/g,' ')};
 /* the canvas core is pixels, so it is read from what draw was asked to write */
 o.pol=(document.getElementById('pol').textContent||'').replace(/\s+/g,' ');
 if(CURP&&keptLaws)CURP.laws=keptLaws;
 if(CURP&&CURP.intake&&keptIntake)CURP.intake.answers=keptIntake;
 Object.assign(LAW_UNSET,keptUnset); Object.assign(LAW_SEED,keptSeed);
 return o;});
ok(virginSweep.unread,'the field reads as unread');
/* CHANGED 25 SEPTEMBER. These asserted the arithmetic still produced a
   number above 0 here, 36 off the default six, and then that the number
   appeared nowhere on the page. There is no default reading to leak any
   more: an unanswered law counts 0 by the owner's ruling, so CQ is 0 and
   filling. The regression this guards is the default six coming back into
   CQ, which would read 60 here, and that is asserted directly. The search
   for the figure on the page is gone with it, because 0 is on every page. */
ok(virginSweep.cq===0,'and with no law answered CQ is 0, filling, never a figure off the '
 +'default six, got '+virginSweep.cq);
ok(/Nothing read yet/.test(virginSweep.pol),
 'the benign split says there is none rather than printing one');
ok(!/72%|28%/.test(virginSweep.pol),'and prints no percentage off the defaults');
/* the whole class, not the one instance. every reading derived from the
   default six on the laws is silent until somebody enters something. DQ, SQ
   and Pole stay at zero because zero is true: nothing is held and nothing is
   installed. */
{const nums=(virginSweep.page.match(/\b\d{1,3}(\.\d+)?%/g)||[])
  .filter(s=>s!=='100%'&&s!=='0%');
 ok(nums.length===0,'no percentage is printed off the defaults anywhere'
  +(nums.length?'  '+nums.slice(0,5).join(', '):''));}
/* the roster itself is always there. only the descent read is conditional. */
ok(/Satan frozen/.test(pole.clean),'while the nine circles stay readable to anybody');

console.log('\n=== the opening, round PS: arrive, the twelve, settle, feel, body, story, mirror, bridge ===');
/* HIS RULINGS, GATED, CARRIED OVER FROM ROUND MP WHERE THEY STILL HOLD.
   Humble and warm, one flow for both arrivals, replayable from the profile.
   WHAT CHANGED THIS ROUND, named rather than left for a stale comment to
   contradict: "it does not spend real charge" was true of the signal test,
   which read nothing and asked nothing real. The reviewed, merged mockup
   (mockups/onboarding-v2/) ends in a real story and a real release, the
   same real entry ui/tutorial.js's own Day One sheet already writes, so this
   sheet now writes real charge on a real entry, on purpose, through the
   exact same stCommit the Story tab's own Apply button calls. A full walk
   through to a real release is tests/onboarding2.js's own job; this block
   stays the structural shape check every other gate in this file keeps. */
{const ob=await page.evaluate(async()=>{
  /* THE PERSON'S OWN RECORD, NEVER A WORKED EXAMPLE. stCommit refuses a
     commit on a persona by name, and the suite above this point is deep in
     Gordon's own record, so without this the real entry below would be
     refused and every assertion past it would be measuring a refusal
     instead of a release of its own. */
  loadP(0);
  const before=CHARGES.map(c=>+(S.charge[c]||0));
  obOpen(true);
  const o={opened:OB.open, steps:[], wrote:false};
  o.dots=document.querySelectorAll('.ob-dot').length;
  o.steps.push(document.querySelector('.ob-h').textContent);
  document.querySelector('[data-ob=next]').click();             /* arrive -> ask */
  await new Promise(r=>setTimeout(r,60));
  o.steps.push(document.querySelector('.ob-h').textContent);
  o.starts=document.querySelectorAll('[data-obpick]').length;
  document.querySelector('[data-obpick="3"]').click();           /* burnout, picking is the advance */
  await new Promise(r=>setTimeout(r,60));
  o.steps.push(document.querySelector('.ob-h').textContent);     /* settle */
  document.querySelector('[data-ob=next]').click();
  await new Promise(r=>setTimeout(r,60));
  o.steps.push(document.querySelector('.ob-h').textContent);     /* feel */
  o.feels=document.querySelectorAll('[data-obfeel]').length;
  document.querySelector('[data-obfeel="0"]').click();
  await new Promise(r=>setTimeout(r,60));
  o.steps.push(document.querySelector('.ob-h').textContent);     /* body */
  o.places=document.querySelectorAll('[data-obplace]').length;
  document.querySelector('[data-obplace="3"]').click();          /* chest, the Heart seat */
  await new Promise(r=>setTimeout(r,60));
  o.steps.push(document.querySelector('.ob-h').textContent);     /* story */
  o.blocked=document.getElementById('obdone').disabled;
  const ta=document.getElementById('obtext');
  ta.value='I felt tight in my chest when my boss yelled at me and I could not breathe.';
  ta.dispatchEvent(new Event('input'));
  o.freed=!document.getElementById('obdone').disabled;
  document.getElementById('obdone').click();
  await new Promise(r=>setTimeout(r,60));
  o.steps.push(document.querySelector('.ob-h').textContent);     /* mirror */
  o.said=document.querySelector('.ob-card').innerText;
  /* F4, ROUND QA: the mirror comes before the commit, and each address has
     its own Yes. Nothing is written until the mirror's Commit. */
  o.early=before.some((v,i)=>Math.abs(v-(+(S.charge[CHARGES[i]]||0)))>1e-9);
  document.querySelector('[data-obans="yes"]').click();
  await new Promise(r=>setTimeout(r,60));
  document.querySelector('[data-ob=mirrorcommit]').click();
  await new Promise(r=>setTimeout(r,60));
  o.k=OB.commit&&OB.commit.k;
  o.steps.push(document.querySelector('.ob-h').textContent);     /* bridge */
  o.bridgeSaid=document.querySelector('.ob-card').innerText;
  document.querySelector('[data-ob=done]').click();              /* Not now: close without a release */
  await new Promise(r=>setTimeout(r,60));
  o.closed=!OB.open;
  const after=CHARGES.map(c=>+(S.charge[c]||0));
  o.wrote=before.some((v,i)=>Math.abs(v-after[i])>1e-9);
  o.flagged=!!(CURP&&CURP.ui&&CURP.ui.onboarded);
  return o;});
 ok(ob.opened,'the opening opens');
 ok(ob.dots===8,'eight steps on the dots, arrive through the bridge, got '+ob.dots);
 ok(ob.steps.length===8,'eight headings walked, got '+ob.steps.length);
 ok(ob.starts===12,'the twelve starting points, got '+ob.starts);
 ok(ob.feels===7,'six feeling words and Not sure, got '+ob.feels);
 ok(ob.places===8,'seven body places and Not sure, got '+ob.places);
 ok(ob.blocked,'the story step will not go on under three words');
 ok(ob.freed,'and a real entry frees Done');
 ok(/This separates into its own components/.test(ob.said),
  'the mirror prints the real-engine read, never a scripted stand in');
 ok(ob.early===false,'and nothing is written while the mirror is being read, F4');
 ok(ob.k>0,'a real sentence reads real imprints, committed from the mirror, k='+ob.k);
 /* F5: the title says first release on a record that has not released yet,
    and the plain one otherwise (journeyRead). Which one this walk meets
    depends on persona 0's record, so either is the real release; the size it
    offers, and that it is read off the yes rows, is held in
    tests/onboarding2.js, not here. */
 ok(/Next is (your first|a) release/.test(ob.bridgeSaid),'the bridge offers the real release it found');
 ok(ob.closed,'and it closes');
 /* THE THING THAT CHANGED, STATED RATHER THAN LEFT IMPLICIT: a real entry
    writes real charge, the same way a real entry in the Day One tutorial
    and the Story tab both already do. A sheet that still claimed otherwise
    here would be asserting the old product. */
 ok(ob.wrote===true,'and a real entry writes real charge, the same path the Story tab uses');
 ok(ob.flagged,'the record remembers it was met, so it does not open twice');}
/* AND IT DOES NOT OPEN BY ITSELF. Ruled 20 September: onboarding is off for
   now. Off is a measurement and not a comment, so a fresh page with nothing
   stored is watched past the moment the sheet used to arrive, which is 5600ms
   after boot. The replay rows above still walk every step, which is the whole
   point of a flag rather than a deletion: the flow is intact and unmet. */
{const solo=await browser.newPage({viewport:{width:1600,height:1000}});
 await solo.goto(FILE,{waitUntil:'load'});
 await solo.waitForTimeout(7000);
 const q=await solo.evaluate(()=>({auto:(typeof OB_AUTO==='undefined'?null:OB_AUTO),
   open:!!(typeof OB!=='undefined'&&OB.open),
   sheet:!!document.querySelector('.ob-card'),
   replay:typeof obOpen==='function'}));
 await solo.close();
 ok(q.auto===false,'the automatic open is off by ruling, read OB_AUTO '+q.auto);
 ok(q.open===false&&q.sheet===false,'so a stranger meets the instrument and no sheet');
 ok(q.replay,'and the flow is still there to be replayed');}
/* HUMBLE AND WARM, AND NOT MECHANICAL. His words, and the copy is checked for
   them rather than trusted, because this is the first thing a stranger reads
   and the instrument's own voice is the wrong voice for it. */
{const words=await page.evaluate(async()=>{
  obOpen(true); const t=document.querySelector('.ob-card').innerText; obClose(); return t;});
 ok(/for you/i.test(words),'the first card speaks to the person');
 /* RE-RULED, and the row it replaces is the failure mode this repository has
    already turned a fixed defect into twice. It asserted the literal word
    "alone", which came from a clause that has since been cut: "you are not
    carrying it alone" answers a fear nobody has raised on that screen and
    claims companionship this product does not provide, being neither a coach,
    a friend nor a guide.

    What the owner ruled is the warmth, and he gave the words for it: "hey,
    this is you, and it is okay. No judgment." So the row asserts those two,
    which is the thing worth protecting, rather than a word that was never in
    the ruling. A gate that asserts a sentence fails the day the sentence is
    improved. */
 ok(/it is okay/i.test(words)&&/no judg/i.test(words),
   'and it is warm in the two phrases he ruled, it is okay and no judgment');
 ok(!/[0-9]+%/.test(words),'and prints no percentage at a stranger');}

console.log('\n=== the navigation is in the document and cannot drift ===');
/* THE BAR IS HARD CODED NOW, on his ruling after three builds in a row where
   the top menu was missing: it was nine buttons built in a loop at start up,
   so it existed only if the script reached that loop.

   Markup that duplicates a list in the engine is markup that goes stale, and
   this repository has been bitten by a hand written count five times. So the
   two are compared here, by identity integer and by name and in order, and
   the gate fails on any disagreement rather than waiting for somebody to
   notice a tab that opens the wrong surface. */
{const nav=await page.evaluate(()=>{
  const btns=[...document.querySelectorAll('#tabbar [data-tabk]')];
  return {markup:btns.map(b=>[+b.getAttribute('data-tabk'),b.textContent.trim()]),
          def:TABDEF.map(t=>[t.k,t.nm]),
          wired:btns.filter(b=>b.getAttribute('data-tabk')!==null).length,
          pressed:btns.filter(b=>b.getAttribute('aria-pressed')==='true')
                      .map(b=>b.textContent.trim())};});
 ok(nav.markup.length===nav.def.length,
  'the bar has as many buttons as TABDEF has entries, '
  +nav.markup.length+' against '+nav.def.length);
 ok(JSON.stringify(nav.markup)===JSON.stringify(nav.def),
  'and every one matches TABDEF by integer, by name and in order'
  +(JSON.stringify(nav.markup)===JSON.stringify(nav.def)?''
    :'  markup '+JSON.stringify(nav.markup)+'  def '+JSON.stringify(nav.def)));
 ok(nav.wired===nav.markup.length,'every button carries its own tab integer');
 ok(nav.pressed.length===1,'exactly one tab reads as pressed, got '+nav.pressed.length);
}
/* AND PRESSING ONE STILL MOVES THE SURFACE. A hard coded bar that is not wired
   is a picture of a menu. */
{const moved=await page.evaluate(async()=>{
  const b=[...document.querySelectorAll('#tabbar [data-tabk]')]
    .filter(x=>+x.getAttribute('data-tabk')!==S.tab)[0];
  /* TABREAL, 4 December: Reflect (17) is Story (0) in Full, so a press on
     it lands S.tab on 0, which is the surface it asked for */
  const want=TABREAL(+b.getAttribute('data-tabk'));
  b.click(); await new Promise(r=>setTimeout(r,320));
  return {want:want, got:S.tab,
          pressed:b.getAttribute('aria-pressed')};});
 ok(moved.got===moved.want,'pressing a tab moves the surface, asked '
  +moved.want+' got '+moved.got);
 ok(moved.pressed==='true','and the button it pressed reads as pressed');}
await page.evaluate(()=>setTab(TAB.FIELD));

console.log('\n=== the bar is the loop\'s four sections over a row of tabs, and no integer moved ===');
/* KC and KM in TASKS.md: Discover, Play and Flow as the first tier, the tabs
   as the second. KT made it the loop's four, his emergency: the loop is
   discover, play, flow, embody and the bar had no Embody. The section list
   and every placement are held to his last pass by name here, so a fifth
   key, a lost one or a tab in the wrong section is a named failure and not
   a silent reshuffle. And the tabs are a row under the sections, never
   beside them, starting under the pressed section's first letter: "I don't
   mean the same horizontal plane as the primary navigation. Ever."
   Membership is written once, in TABDEF's .sec, and the
   markup groups the same buttons by hand, so the two are compared here the
   same way the flat bar was. The identity integers are held to their values
   outright, because a reorganisation of the bar is exactly the change that
   tempts somebody to renumber them. */
{const nav=await page.evaluate(async()=>{
  const wait=()=>new Promise(r=>setTimeout(r,260));
  const vis=()=>[...document.querySelectorAll('#tabbar .tabtop')].filter(b=>b.offsetParent)
    .map(b=>+b.getAttribute('data-tabk'));
  const pressedSec=()=>[...document.querySelectorAll('#secbar .secb[aria-pressed=true]')]
    .map(b=>b.getAttribute('data-sec'));
  /* THE LOOP IS THE SECTIONS WITH NO MODE, round LL. Practitioner is a fifth
     section that shows only while its switch is on, and it is off here, so
     everything below that presses or measures a section walks the four a
     person can see. The mode's own block, further down, turns it on. */
  const LOOP=SECTIONS.filter(s=>!s.mode);
  const out={tab:JSON.stringify(TAB),
   secKeys:SECTIONS.map(s=>s.k), barKeys:[...document.querySelectorAll('#secbar .secb')].map(b=>b.getAttribute('data-sec')),
   loopKeys:LOOP.map(s=>s.k),
   shownKeys:[...document.querySelectorAll('#secbar .secb')].filter(b=>getComputedStyle(b).display!=='none').map(b=>b.getAttribute('data-sec')),
   unsectioned:TABDEF.filter(t=>!SECTIONS.some(s=>s.k===t.sec)).map(t=>t.nm),
   misgrouped:[...document.querySelectorAll('#tabbar [data-tabk]')].filter(b=>{
     const t=TABDEF.filter(x=>x.k===+b.getAttribute('data-tabk'))[0];
     return !t||b.closest('.tabgrp').getAttribute('data-sec')!==t.sec;}).map(b=>b.textContent.trim()),
   secof:{analytics:SECOF(TAB.ANALYTICS),settings:SECOF(TAB.SETTINGS)},
   press:{}};
  for(const s of LOOP){
   document.querySelector('#secbar .secb[data-sec="'+s.k+'"]').click(); await wait();
   /* A SECTION THAT IS ITS OWN DOOR, 23 October: Discover opens the journal
      page and its row shows no second door above the phone width, so the row
      is held to the section's doors less the one the section button already
      is (door:'section' in engine/core.js) */
   const all=TABDEF.filter(t=>t.sec===s.k), want=all.filter(t=>t.door!=='section').map(t=>t.k);
   out.press[s.k]={landed:all.some(t=>t.k===S.tab), shown:JSON.stringify(vis())===JSON.stringify(want),
    pressed:JSON.stringify(pressedSec())===JSON.stringify([s.k]),
    selfDoor:all.length===1&&all[0].door==='section'};
   /* the row and the letter, above the phone width where the bar is a row */
   if(innerWidth>720){
    const sn=document.querySelector('#secbar .secb[data-sec="'+s.k+'"] .sn').getBoundingClientRect();
    const t0=[...document.querySelectorAll('#tabbar .tabtop')].filter(b=>b.offsetParent)[0];
    if(!t0)out.press[s.k].empty=true;
    else{const tn=t0.querySelector('.n').getBoundingClientRect();
     out.press[s.k].below=tn.top>=sn.bottom;
     out.press[s.k].dx=Math.round((tn.left-sn.left)*10)/10;}}}
  out.first={};
  for(const s of LOOP){SEC_LAST={}; setTab(TAB.SETTINGS);
   document.querySelector('#secbar .secb[data-sec="'+s.k+'"]').click(); await wait();
   out.first[s.k]=TABOF(S.tab).nm;}
  setTab(TAB.COMPASS); await wait();
  document.querySelector('#secbar .secb[data-sec="flow"]').click(); await wait();
  document.querySelector('#secbar .secb[data-sec="play"]').click(); await wait();
  out.remembers=S.tab===TAB.COMPASS;
  /* KT by name, and not only by agreement between the engine and the markup,
     which would pass on any grouping at all: these are the placements he
     asked for, and Games off the bar with no section, like Settings */
  /* LE, his order, in the engine and in the markup: "field intake compass mask" */
  out.play=TABDEF.filter(t=>t.sec==='play').map(t=>t.nm).join(',')+' / '
   +[...document.querySelectorAll('.tabgrp[data-sec="play"] .tabtop .n')].map(n=>n.textContent).join(',');
  out.embody=TABDEF.filter(t=>t.sec==='embody').map(t=>t.nm).join(',')+' / '
   +[...document.querySelectorAll('.tabgrp[data-sec="embody"] .tabtop .n')].map(n=>n.textContent).join(',');
  /* 23 October, his words: "attach the Story link to Discover. So we're
     removing the word Story." Discover's group, in the engine and in the
     markup, and the word Story on no name, mark or title on the bar */
  out.discover={def:TABDEF.filter(t=>t.sec==='discover').map(t=>t.k+':'+t.nm+':'+(t.door||'')).join(','),
   btn:[...document.querySelectorAll('.tabgrp[data-sec="discover"] .tabtop')].map(b=>b.getAttribute('data-tabk')+':'
    +b.querySelector('.n').textContent+':'+(b.getAttribute('data-door')||'')).join(','),
   home:typeof TABHOME==='undefined'?null:TABHOME,
   story:[...document.querySelectorAll('#secbar .secb, #tabbar .tabtop, #navtog')].filter(b=>/\bstory\b/i.test(
    b.textContent+' '+(b.getAttribute('title')||'')+' '+(b.getAttribute('aria-label')||''))).map(b=>b.textContent.trim())};
  out.placed={avatar:SECOF(TAB.INTAKE),summary:SECOF(TAB.SUMMARY),intake:SECOF(TAB.QUESTIONS),story:SECOF(TAB.STORY),
   know:SECOF(TAB.KNOW),ritual:SECOF(TAB.RITUAL),acct:SECOF(TAB.ACCOUNT),field:SECOF(TAB.FIELD),
   body:SECOF(TAB.ENERGY),compass:SECOF(TAB.COMPASS),masks:SECOF(TAB.MASKS),games:SECOF(TAB.GAMES),
   clients:SECOF(TAB.PRACTITIONER), achieve:SECOF(TAB.ACHIEVE)};
  setTab(TAB.SETTINGS); await wait();
  out.settings={pressed:pressedSec().length, shown:vis().length};
  /* the fold, KN: the sections roll in to the pressed one */
  setTab(TAB.FIELD); await wait();
  const cb=document.getElementById('tabnames'); cb.click(); await new Promise(r=>setTimeout(r,450));
  out.folded=[...document.querySelectorAll('#secbar .secb')].filter(b=>b.style.display!=='none').map(b=>
    b.getAttribute('data-sec')+':'+getComputedStyle(b).visibility);
  cb.click(); await wait();
  /* the search, KC: help's old place, and Enter takes the words to the codex */
  const sb=document.getElementById('srchbtn'), q=document.getElementById('srchq');
  sb.click(); await wait();
  out.searchOpen=document.activeElement===q;
  q.value='shame'; q.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true})); await wait();
  out.searched={tab:S.tab===TAB.KNOW, q:KB_Q, closed:!document.getElementById('srch').classList.contains('open')};
  KB_Q=''; setTab(TAB.FIELD); await wait();
  return out;});
 ok(nav.tab==='{"STORY":0,"SUMMARY":1,"FIELD":2,"ENERGY":3,"ANALYTICS":4,"INTAKE":5,"KNOW":6,"GAMES":7,"COMPASS":8,"SETTINGS":9,"RITUAL":10,"MASKS":11,"PRACTITIONER":12,"QUESTIONS":13,"ACCOUNT":14,"IMPRINTS":15,"ENERGETICS":16,"REFLECT":17,"ACHIEVE":18}',
  'every identity integer holds its value, '+nav.tab);
 ok(JSON.stringify(nav.loopKeys)==='["discover","play","flow","embody"]'&&JSON.stringify(nav.shownKeys)===JSON.stringify(nav.loopKeys),
  'the first tier is discover, play, flow, embody, in his order, and with practitioner mode off those four are all the bar shows, '+JSON.stringify(nav.shownKeys));
 ok(JSON.stringify(nav.secKeys)==='["discover","play","flow","embody","practitioner"]'&&JSON.stringify(nav.barKeys)===JSON.stringify(nav.secKeys),
  'LL: Practitioner is a fifth section after the loop, in the engine and the markup alike, '+JSON.stringify(nav.barKeys));
 ok(JSON.stringify(nav.placed)==='{"avatar":"play","summary":"embody","intake":"embody","story":"discover","know":"embody","ritual":"flow","acct":"flow","field":"play","body":"play","compass":"play","masks":null,"games":null,"clients":"practitioner","achieve":"embody"}',
  /* round OG reverses round OD: the body map is Body, in Play, between Field
     and Compass. His words: "Body should be between field and compass...
     the intake that you call intake is body." And 23 October: "when you
     click Discover, you only get the journal and the imprints and the
     release. If I click on play, then I get all the other tools."
     engine/core.js has both. */
  /* and 17 November: "change the word compass to path... hide character for
     now... keep avatar there under play, but we're going to move summary,
     intake, and analytics under embody." */
  '17 November: the journal page alone in Discover, Field, Body, Compass and Avatar in Play, Ritual and Accountability in Flow, Knowledge base, Summary and Intake in Embody, Character and Games held off the bar, Clients in Practitioner, '+JSON.stringify(nav.placed));
 /* OVERRIDDEN, 20 November, his words: "change the title path back to
    compass, I think it's a better title." Only the word moved; the 17
    November placement this block checks did not. */
 /* AND ENERGETICS, 30 November, right of the Avatar where he placed it:
    Top and the Registers, off the Compass onto a door of their own */
 ok(nav.play==='Field,Body,Compass,Avatar,Energetics / Field,Body,Compass,Avatar,Energetics',
  '30 November: Play reads Field, Body, Compass, Avatar, Energetics, in the engine and the bar alike, '+nav.play);
 /* and Achievements last, 6 December (Compass and Achievements ca-20):
    every mark on it is a thing that happened, so it closes the section */
 ok(nav.embody==='Knowledge base,Summary,Intake,Analytics,Achievements / Knowledge base,Summary,Intake,Analytics,Achievements',
  '20 November: Embody reads Knowledge base again (Wisdom school from 18 November, Lyceum briefly on 20 November, reverted the same day), then Summary, Intake and Analytics in the order they stood in Play, and Achievements last since 6 December, in the engine and the bar alike, '+nav.embody);
 /* DISCOVER IS TWO DOORS, 27 November, his ruling: Journal and Imprints.
    The 23 October one door, named Discover and marked as the section's own,
    is what this replaced; the Journal keeps integer 0 and is still home. */
 /* 5 December (672906e), his words: "I never asked for you to do that.
    Change it back to journal." Integer 17 keeps its fold onto Story; only
    the word on its door is Journal again. */
 ok(nav.discover.def==='0:Story:,17:Journal:,15:Imprints:'&&nav.discover.btn==='0:Story:,17:Journal:,15:Imprints:'&&nav.discover.home===0,
  '5 December: Discover has three doors, Story, Journal, then Imprints, none marked as the section\'s own, in the engine and the markup, and Story is where the app opens, '+JSON.stringify(nav.discover));
 /* OVERRIDDEN, 4 December, his words: "we're going to have a new tab called
    Story." The 23 October ruling held here was "we're removing the word
    Story"; the word is back on exactly one door, integer 0, and the Discover
    section's title that names its doors. */
 ok(nav.discover.story.includes('Story')&&nav.discover.story.every(t=>t==='Discover'||/Story$/.test(t)),
  'and the word Story is on the Story door and the section that names it, nowhere else: '+JSON.stringify(nav.discover.story));
 ok(JSON.stringify(nav.first)==='{"discover":"Story","play":"Field","flow":"Ritual","embody":"Knowledge base"}',
  'a first visit to each section opens its first tab, Discover the Story and Play the Field, '+JSON.stringify(nav.first));
 ok(nav.unsectioned.length===0,'every tab sits in a section, unsectioned: '+nav.unsectioned.join(', '));
 ok(nav.misgrouped.length===0,'and every button sits in its own section\'s group, misgrouped: '+nav.misgrouped.join(', '));
 ok(nav.secof.analytics==='embody'&&nav.secof.settings===null,
  'a folded surface answers with its carrier\'s section and Settings with none, '+JSON.stringify(nav.secof));
 Object.keys(nav.press).forEach(k=>{const p=nav.press[k];
  ok(p.landed&&p.shown&&p.pressed,k+': pressing it opens a tab in it, shows exactly its tabs and presses it alone, '+JSON.stringify(p));
  if(p.dx!==undefined)ok(p.below&&Math.abs(p.dx)<=1,
   k+': its tabs are a row below it, the first tab\'s word starting under its first letter, off by '+p.dx+'px');
  /* an empty row is only right under a section that is its own door */
  if(p.empty)ok(p.selfDoor,k+': its row is empty because the section is its own door, '+JSON.stringify(p));});
 ok(nav.remembers,'a section goes back to the tab last used in it');
 ok(nav.settings.pressed===0&&nav.settings.shown>0,'Settings presses no section and leaves the last section\'s tabs in sight, '+JSON.stringify(nav.settings));
 ok(JSON.stringify(nav.folded)==='["discover:hidden","play:visible","flow:hidden","embody:hidden"]',
  'folded, the sections roll in to the pressed one, '+JSON.stringify(nav.folded));
 ok(nav.searchOpen,'the search circle opens the field and puts the cursor in it');
 ok(nav.searched.tab&&nav.searched.q==='shame'&&nav.searched.closed,
  'and Enter takes the words to the codex and rolls the field back in, '+JSON.stringify(nav.searched));}

console.log('\n=== practitioner mode: the switch, the fifth section and the sketch (LL) ===');
/* His words, round LL: "what I do want is the profile toggle on and off. The
   profile tab item being our main nav item being added when I toggle it on
   and a very rough framework." Walked through the switch a person presses,
   on a page of its own so the store it writes is its own, and read back after
   a reload, because a door that comes back shut is the switch lying about its
   state. Then off again by both routes that can shut it: the switch, and a
   change of profile while standing on the page whose door is going. */
{
 const pr=await (await browser.newContext({viewport:{width:1600,height:1000}})).newPage(); /* a context of its own, so persisted() can open a second page in it */
 await pr.goto(FILE,{waitUntil:'load'}); await booted(pr);
 const shown=()=>pr.evaluate(()=>[...document.querySelectorAll('#secbar .secb')]
  .filter(b=>getComputedStyle(b).display!=='none').map(b=>b.getAttribute('data-sec')));
 const off0=await shown();
 const o=await pr.evaluate(async()=>{
  const wait=()=>new Promise(r=>setTimeout(r,260)), o={}, $q=s=>document.querySelector(s);
  const vis=()=>[...document.querySelectorAll('#tabbar .tabtop')].filter(b=>b.offsetParent)
    .map(b=>+b.getAttribute('data-tabk'));
  o.grpOff=getComputedStyle($q('#tabbar .tabgrp[data-sec="practitioner"]')).display;
  ACC_OPEN='account'; setTab(TAB.SETTINGS); await wait();
  const sw=$q('#acprac'); o.sw=!!sw; if(!sw)return o;
  o.swOff=sw.getAttribute('aria-checked');
  sw.click(); await wait();
  o.swOn=$q('#acprac').getAttribute('aria-checked');
  /* A DEVICE SETTING since 2 October: in the browser's own store under its own
     key, and not on any profile */
  o.stored=devGet('practitioner')===true&&!(CURP.ui&&CURP.ui.practitioner);
  o.disk=[JSON.parse(localStorage.getItem('source.profiles.device')||'{}').practitioner];
  o.shownOn=[...document.querySelectorAll('#secbar .secb')]
   .filter(b=>getComputedStyle(b).display!=='none').map(b=>b.getAttribute('data-sec'));
  $q('#secbar .secb[data-sec="practitioner"]').click(); await wait();
  o.tab=S.tab===TAB.PRACTITIONER; o.row=vis(); o.want=[TAB.PRACTITIONER];
  o.pressed=[...document.querySelectorAll('#secbar .secb[aria-pressed=true]')].map(b=>b.getAttribute('data-sec'));
  const sn=$q('#secbar .secb[data-sec="practitioner"] .sn').getBoundingClientRect();
  const tn=$q('#tabbar .tabtop[data-tabk="'+TAB.PRACTITIONER+'"] .n').getBoundingClientRect();
  o.below=tn.top>=sn.bottom; o.dx=Math.round((tn.left-sn.left)*10)/10;
  const chost=$q('#prac'), cr=chost.getBoundingClientRect();
  /* ROUND [PHASE 1]: THE LEFT RAIL CARRIES THE CLIENT LIST AGAIN, his own
     ruling, "bring back the left rail, and move the clients there." #prac
     is the centre now, name and body figure only, and auto-opens the first
     row by Attention so it is never empty (pracAutoOpen, ui/practitioner.
     js). Signed out, as this gate runs, there is no live roster, so the
     honest check here is the left rail's own "Sign in" button, replacing
     the old "nobody yet, send a link" copy this file used to read before
     sharing moved the empty state onto the rail's own button.

     OPENED FIRST, because the left column starts shut on his own ruling
     (GO, ui/ui.js colFold), the same as every other tab: measuring its
     width before opening it read 0 and failed on a true thing. */
  if($q('body').classList.contains('lshut'))$q('#lfold').click();
  const lhost=$q('#prlist');
  o.list={w:Math.round(lhost.getBoundingClientRect().width), len:lhost.innerHTML.length,
   clients:lhost.querySelectorAll('.pr-client').length,
   headings:[...lhost.querySelectorAll('.pr-rail-h span:first-child')].map(e=>e.textContent),
   signin:/Sign in/.test((lhost.querySelector('[data-pr="signin"]')||{}).textContent||'')};
  o.centre={w:Math.round(cr.width),h:Math.round(cr.height),
   named:!!chost.querySelector('.pr-centre h2'), figure:!!chost.querySelector('[data-prcv]')};
  /* THE RIGHT RAIL NOW CARRIES THREE SECTIONS, What is running in front of
     Selection and Notes behind it, his words: "the right rail is our system
     information window." The left rail shows only its own Clients section,
     already opened above. */
  o.rails=[...document.querySelectorAll('.mid .col')].filter(c=>c.offsetParent).map(c=>c.id).join(',');
  o.leftSecs=[...document.querySelectorAll('#lpanel>.lsec')].filter(e=>getComputedStyle(e).display!=='none')
   .map(e=>e.getAttribute('data-sec')).join(',');
  o.railSecs=[...document.querySelectorAll('#rpanel>.lsec')].filter(e=>getComputedStyle(e).display!=='none')
   .map(e=>e.getAttribute('data-sec')).join(',');
  /* THE WAY BACK TO THE SWITCH, round [Phase 1]: pracModeGroup, the in-page
     "Open account" row with #pracacc, is deleted (the switch is already one
     tap away in the profile menu, the gate earlier in this file walks that
     route by name), so this goes to Account the plain way, through Settings. */
  ACC_OPEN='account'; setTab(TAB.SETTINGS); await wait();
  o.back=S.tab===TAB.SETTINGS&&ACC_OPEN==='account'&&!!$q('#acprac');
  return o;});
 ok(JSON.stringify(off0)==='["discover","play","flow","embody"]'&&o.grpOff==='none',
  'a new profile opens with practitioner mode off: four sections and the practitioner group shut, '+JSON.stringify(off0)+' '+o.grpOff);
 ok(o.sw&&o.swOff==='false'&&o.swOn==='true',
  'Account carries the switch, off, and one press turns it on, '+o.swOff+' to '+o.swOn);
 ok(o.stored&&o.disk.every(x=>x===true),
  'and it is written to the device store and not to the profile, '+JSON.stringify(o.disk));
 ok(JSON.stringify(o.shownOn)==='["discover","play","flow","embody","practitioner"]',
  'on, Practitioner joins the bar after the loop\'s four, which stay where they were, '+JSON.stringify(o.shownOn));
 ok(o.tab&&JSON.stringify(o.row)===JSON.stringify(o.want)&&JSON.stringify(o.pressed)==='["practitioner"]',
  'pressing it opens Clients, shows only its own tab and presses it alone, row '+JSON.stringify(o.row)+' pressed '+JSON.stringify(o.pressed));
 ok(o.below&&Math.abs(o.dx)<=1,
  'and Clients sits in the row below it, its word starting under Practitioner\'s first letter, off by '+o.dx+'px');
 ok(o.list.w>200&&o.list.len>1200&&o.list.signin&&o.list.clients>=10,
  'the left rail renders a real example list and, signed out, a Sign in button rather than a fabricated "nobody yet", '+JSON.stringify(o.list));
 ok(JSON.stringify(o.list.headings)==='["Clients","Examples"]',
  'the rail headings are exactly Clients and Examples, no "Worked" and no "Your", got '+JSON.stringify(o.list.headings));
 ok(o.centre.w>200&&o.centre.h>100&&o.centre.named&&o.centre.figure,
  'the centre is never empty: it auto opens the first row and draws a named figure, '+JSON.stringify(o.centre));
 ok(o.rails==='lcol,rcol','both rails stand, the left carrying Clients and the right its own three sections, '+o.rails);
 ok(o.leftSecs==='prlist','the left rail shows only its own Clients section, got '+o.leftSecs);
 /* and the client's own section first, 29 November, the information rail
    (pracRail, ui/practitioner.js; tests/practitioner.js reads it) */
 ok(o.railSecs==='client,prrun,sel,prnotes','the right rail shows the Client, What is running, Selection and Notes, in that order, got '+o.railSecs);
 ok(o.back,'Open Account goes back to the switch');
 /* ACROSS A RELOAD. applyUiPrefs never ran at start up, so this is the check
    that the door reads the stored switch on the way in. */
 /* the stored switch first, then a page that has finished starting, then a
    bar that has been drawn, each a failure by name, so the check below reads
    the door and not a page still on its way (CI run 38886546412, attempt 1,
    read the four loop sections with the switch on and passed on rerun) */
 await ready(pr,()=>devGet('practitioner')===true,3000,'the switch was not in the device store before the reload');
 await persisted(pr,()=>{try{return JSON.parse(localStorage.getItem('source.profiles.device')||'{}').practitioner===true;}catch(e){return false;}},
  undefined,'the switch had not left the page before the reload');
 await pr.reload({waitUntil:'load'}); await booted(pr);
 await ready(pr,()=>[...document.querySelectorAll('#secbar .secb')].filter(b=>getComputedStyle(b).display!=='none').length>=4,
  5000,'the section bar was not drawn after the reload');
 const reload=await shown();
 /* what the page holds when the door reads shut, so a red here says why */
 const why=JSON.stringify(reload)==='["discover","play","flow","embody","practitioner"]'?'':' '+JSON.stringify(await pr.evaluate(()=>{
  const b=document.querySelector('#secbar .secb[data-sec="practitioner"]');
  return {on:typeof pracOn==='function'?pracOn():'none',dev:typeof devGet==='function'?devGet('practitioner'):'none',
   inline:b?b.style.display:'no button',css:b?getComputedStyle(b).display:'',boot:document.documentElement.getAttribute('data-boot'),
   tab:S.tab,quiet:(document.getElementById('bootquiet')||{}).textContent||''};}));
 ok(JSON.stringify(reload)==='["discover","play","flow","embody","practitioner"]',
  'after a reload the switch is still on and so is the door, '+JSON.stringify(reload)+why);
 const o2=await pr.evaluate(async()=>{
  const wait=()=>new Promise(r=>setTimeout(r,260)), o={}, $q=s=>document.querySelector(s);
  const vis=()=>[...document.querySelectorAll('#tabbar .tabtop')].filter(b=>b.offsetParent).length;
  /* shut by a change of profile while standing on the page: the switch lives
     on the device, so shutting it while standing on the page shuts the door
     under the person, and they land home rather than on a page with no door.
     Home was the Field; it is Discover since 23 October (TABHOME). */
  setTab(TAB.PRACTITIONER); await wait();
  pracSwitch(false); await wait();
  o.landed=S.tab===TAB.STORY;
  o.secOff=document.querySelector('.top').getAttribute('data-sec');
  pracSwitch(true); await wait();
  /* and shut by the switch, having come to Account from the page, which is
     the route that leaves the bar pointing at the section that just went.
     Round [Phase 1] deleted pracModeGroup, the in-page "Open account" row
     (the switch is already one tap away in the profile menu, the gate
     above this one walks that route by name), so this goes to Account the
     plain way the person always could, through Settings. */
  setTab(TAB.PRACTITIONER); await wait();
  ACC_OPEN='account'; setTab(TAB.SETTINGS); await wait();
  $q('#acprac').click(); await wait();
  o.swOff=$q('#acprac').getAttribute('aria-checked');
  o.stored=pracOn();
  o.shown=[...document.querySelectorAll('#secbar .secb')]
   .filter(b=>getComputedStyle(b).display!=='none').map(b=>b.getAttribute('data-sec'));
  o.sec=document.querySelector('.top').getAttribute('data-sec');
  o.row=vis();
  o.selfDoor=TABDEF.filter(t=>t.sec===o.sec).every(t=>t.door==='section');
  /* and the row sits under the section it now shows, the first cut left it
     at Practitioner's offset, x 596 at 1600, under nothing */
  const t0=[...document.querySelectorAll('#tabbar .tabtop')].filter(b=>b.offsetParent)[0];
  const sn=$q('#secbar .secb[data-sec="'+o.sec+'"] .sn');
  o.dx=t0&&sn?Math.round((t0.querySelector('.n').getBoundingClientRect().left-sn.getBoundingClientRect().left)*10)/10:null;
  return o;});
 ok(o2.landed&&o2.secOff==='discover',
  'shut while standing on Clients, the person lands home on Discover and the bar on Discover, '+JSON.stringify(o2));
 ok(o2.swOff==='false'&&o2.stored===false&&JSON.stringify(o2.shown)==='["discover","play","flow","embody"]',
  'switched off in Account, the bar is the loop\'s four again with nothing left over, '+JSON.stringify(o2.shown));
 /* home is Discover since 23 October. It was a section that is its own door
    until 27 November, with no tab in the row under it; it has two doors
    since the split, so the row is held to its first letter like any other.
    Either way what is held is that it is not left pointing at the section
    that went */
 ok(o2.sec!=='practitioner'&&(o2.selfDoor?o2.row===0:(o2.row>0&&o2.dx!==null&&Math.abs(o2.dx)<=1)),
  'and the row under the bar is not left pointing at the section that went, section '+o2.sec+', '+o2.row+' tabs in sight'
  +(o2.selfDoor?', the section being its own door':', off its first letter by '+o2.dx+'px'));
 await pr.close();}

console.log('\n=== the build says which build it is, and how much of it arrived ===');
/* Two builds went out with a fix in them and the same failure came back both
   times, and there was no way to tell from this side which file was open. */
/* read off the root element, not off the boot card: the card is removed from
   the document once the sequence ends, which is precisely when a person asks
   which build they have. */
{const st=await page.evaluate(()=>{
  const e=document.getElementById('eof');
  return {stamp:(document.documentElement.getAttribute('data-build')||'').trim(),
          len:e?e.getAttribute('data-len'):''};});
 ok(/^v\d+\s+[0-9a-f]{7,}\s+\d{4}-\d{2}-\d{2}/.test(st.stamp),
  'the document carries the version, the commit and the build time, got '+JSON.stringify(st.stamp));
 ok(/^\d{9}$/.test(st.len),
  'and the end of file marker carries the byte length, got '+JSON.stringify(st.len));}

console.log('\n=== a release run spends thought lines, and charges the right person ===');
const relrun=await page.evaluate(()=>{
 const o={};
 /* what the person's own record holds BEFORE this run, so a leak from an
    earlier step in this page is not blamed on the release. */
 o.youBefore=Object.keys(PEOPLE[0].c||{}).reduce(function(a,k){
   return a+(+PEOPLE[0].c[k]||0);},0);
 /* A RELEASE ON A REFERENCE CASE REFUSES, and that is what this block now
    checks first. A reference case is a demonstration, not a record: the
    patterns would be the person's and the charge would not. Two earlier
    attempts at this wrote one person's field into the other's record and then
    wiped the field and billed for it; refusing is the only version that does
    neither. */
 loadP(GORDON()); setTab(TAB.FIELD); render();
 {const g=compute();
  relPick(W.filter(function(n){return n.sq>=4;}).slice(0,3).map(function(n){return n.i;}));
  RUN.phase='run'; RUN.idx=1e9;
  var refused=relCoolDown();
  var g2=compute();
  o.refOnRef=(S.who===GORDON());
  o.refCq=Math.abs(g2.CQ-g.CQ)<1e-9;
  o.refCarry=g2.loaded.length===g.loaded.length;
  o.refReturn=(refused===false);
  /* BA9. What the refusal said, and what the picker says while the case is
     up: the sentence he struck carried both, and they went to two places. */
  var st=document.getElementById('status'), ps=document.getElementById('psel');
  o.refSaid=st.textContent||''; o.refKind=st.getAttribute('data-kind'); o.refLine=showLine('release');
  o.refPicker=ps.options[ps.selectedIndex].textContent;
  RUN.done=false; RUN.phase='pick'; RUN.queue=[]; RUN.plan=[]; RUN.log=[];}
 /* and now the person's own, which is the path that actually runs */
 loadP(0); setTab(TAB.FIELD); render();
 {const ps=document.getElementById('psel');
  o.ownPicker=ps.options[ps.selectedIndex].textContent;
  o.ownName=((PROF_BY[PEOPLE[0].nm]||{}).name||'').trim();
  o.caseBack=ps.querySelector('option[value="'+GORDON()+'"]').textContent;
  o.caseAge=PEOPLE[GORDON()].age;}
 const held=W.filter(n=>n.sq>=4).slice(0,3).map(n=>n.i);
 relPick(held);
 o.plan=RUN.plan.length;
 o.setup=(document.getElementById('rel').textContent||'').replace(/\s+/g,' ');
 /* read off the button itself, not the blob: "Release" alone also matches
    the card's own heading, which was already true before the button's
    own rename, round of 29 October, so the blob regex alone cannot tell
    the two apart. */
 o.goText=(document.getElementById('relgo')||{}).textContent||'';
 o.distinct=new Set(RUN.plan).size;
 /* THE PERSON WHO RAN IT IS THE PERSON CHARGED, and nothing in the run moves
    who that is. An earlier build repointed CURP at the person's own record
    part way through, which charged one record and wrote the field of another;
    the repoint is gone and the refusal above stands in its place, so the run
    both starts and ends on whoever pressed it. */
 o.beforeWho=S.who;
 const ownBefore=(PROF_BY[PEOPLE[0].nm].meter.unique||[]).length;
 RUN.phase='run'; RUN.idx=RUN.plan.length-1;
 relCoolDown();
 o.afterWho=S.who;
 /* AND THE FIELD MOVED WITH THE IDENTITY. The meter half of this was fixed
    once and the field half was not, so the reference case's whole charge
    vector ended up in the person's own record: measured at 50.6 on a person
    whose nine axes were all zero. S.who===0 is a claim that S holds the
    person's own field, and this is the check that the claim is true. */
 o.youCharge=Object.keys(PEOPLE[0].c||{}).reduce(function(a,k){
   return a+(+PEOPLE[0].c[k]||0);},0);
 o.liveCharge=CHARGES.reduce(function(a,c){return a+(+S.charge[c]||0);},0);
 saveYou();
 o.savedCharge=Object.keys(PEOPLE[0].c||{}).reduce(function(a,k){
   return a+(+PEOPLE[0].c[k]||0);},0);
 o.ownGained=(PROF_BY[PEOPLE[0].nm].meter.unique||[]).length-ownBefore;
 /* THE REFERENCE CASE, BY NAME. This read PEOPLE[8], which is Ana, while the
    run it is reporting on was started on Gordon, so the number it printed was
    about a person the block never touched. */
 o.gordonGained=(PROF_BY[PEOPLE[GORDON()].nm]
   ?((PROF_BY[PEOPLE[GORDON()].nm].meter.unique||[]).length):0);
 /* a second run continues rather than repeating */
 relPick(held);
 o.plan2=RUN.plan.length;
 o.overlap=RUN.plan.filter(k=>(CURP.meter.unique||[]).indexOf(k)>=0).length;
 relClose();
 return o;});
/* A RUN COSTS THE MINIMUM NOW, RULED, so twenty five is a ceiling and not the
   size of every run. These pinned the old fill-to-the-cap behaviour, under
   which one address cost the same as eight and ten free patterns a week bought
   nothing at all. The assertions are the rule: the run is as big as the
   selection needs, it is never bigger than the cap, it never repeats a line
   inside itself, the setup quotes its own real size before anybody begins, and
   every line lands on the person's own record. */
ok(relrun.plan>0&&relrun.plan<=25,
 'a run is at most twenty five thought lines, got '+relrun.plan);
ok(relrun.distinct===relrun.plan,'and never repeats a line inside one run');
/* THE PANEL PRINTS NO PRICE, RULED 27 SEPTEMBER (round IG): "Cost runs left,
   that goes away. And just a run release button. So it's release your
   selections, pace, and how many patterns." These two rows asserted the price
   sentence he struck. What they now hold is the cut: the setup offers its two
   settings and its one button and quotes no cost, while the run below still
   charges exactly the plan it was shown, which is the rule the price sentence
   was there to keep. */
/* "Pace" read "Run speed" from round LY, his own words, "run speed instead
   of pace"; the field's id and RUN.pace are untouched, only the label moved. */
/* "TIMES SAID" READ "PATTERNS" AGAIN, round of 29 October, overriding the
   17 October rename this file used to test for by name: his words today,
   looking at the Story page's own matching field, put Patterns back. The
   card's button is Release now too, not Run release, same round. */
/* "RELEASE YOUR SELECTIONS" CAME OFF, round QH, his words: "get rid of the
   text that says release your selections. I want this to show me the stories
   or the patterns that I'm about to release." The heading's place is the
   Story and Seat toggle, and the selection is shown as what it is, each group
   with its count of patterns. */
ok(!/Release your selections/i.test(relrun.setup)&&/Story/.test(relrun.setup)&&/Point/.test(relrun.setup)
 /* counted in lines and the dose named Patterns again since 29 October,
    the controls he named are all still here */
 &&/\d+ ?lines/.test(relrun.setup)&&/Run speed/.test(relrun.setup)&&/Patterns/.test(relrun.setup)
 &&relrun.goText.trim()==='Release',
 'the setup is what is picked, by story or seat with its patterns, run speed, how many patterns and one button: '
 +relrun.setup.slice(0,160)+' | button: '+relrun.goText);
ok(!/patterns of the|thought lines? of new ground|you have left|empties the story/.test(relrun.setup),
 'and it quotes no cost and no framing, '+relrun.setup.slice(0,160));
ok(relrun.beforeWho===0&&relrun.afterWho===0,
 'the run starts and ends on the person\'s own record, no repoint in the middle');
ok(relrun.ownGained===relrun.plan,
 'and every line lands there rather than on the reference case, got '+relrun.ownGained);
ok(relrun.refReturn,'a release on a reference case refuses');
ok(relrun.refOnRef,'and leaves the person looking at the case they were on');
ok(relrun.refCq,'and does not move its coherence');
ok(relrun.refCarry,'and does not empty its carrying addresses');
/* BA9, the rule and not the words. The refusal still reports, because a write
   that fails in silence is the defect this codebase forbids by name, and it
   names its own reason. It is one sentence, because he struck the two sentence
   version that stood above the Field as unnecessary text. The state it also
   carried is on the picker for as long as the case is up, and goes when the
   case does. */
/* AND FROM 16 OCTOBER IT IS A PREVIEW, NOT A FAILURE. A worked example is
   show only and is the product's own preview of what the tiers do (engine/
   showonly.js, DECISIONS.md): the refusal is the one preview line, in the
   plain kind that fades, saying what the release would do on the person's
   own profile. It is three short sentences where BA9's wall was one, because
   the line now carries what the press would do and what their plan shows, and
   it no longer holds on screen in the fail colour, which is what he struck. */
/* #329, 12 December, his words: "get rid of the text that says a worked
   example shows every reading." The line opens on what the press would do on
   the person's own profile, which is still the reason, so that is asserted. */
ok(relrun.refKind!=='fail'&&/^On your own profile, /.test(relrun.refSaid)&&relrun.refSaid===relrun.refLine,
 'the refusal is the preview line, plain and not a failure, and names its reason, said '+JSON.stringify(relrun.refSaid));
ok(!/You are looking at/.test(relrun.refSaid)&&(relrun.refSaid.match(/[.!?](\s|$)/g)||[]).length<=3,
 'in short sentences, not the struck one');
ok(/^Gordon\b/.test(relrun.refPicker)&&/example/.test(relrun.refPicker),
 'the picker names the case and marks it as an example while it is up, reads '
 +JSON.stringify(relrun.refPicker));
/* round RB: the own entry reads Profile, his word for it, until the record
   has a name, and then the name. It read Custom. */
ok(relrun.ownPicker===((relrun.ownName&&relrun.ownName!=='You')?relrun.ownName:'Profile')
 &&!/example/.test(relrun.caseBack)
 &&relrun.caseBack.indexOf('Gordon, '+relrun.caseAge+', ')===0,
 'and on the person\'s own record it reads Profile or the record\'s name, and the case goes back to its age and role, '
 +JSON.stringify([relrun.ownPicker,relrun.ownName,relrun.caseBack]));
/* THE FIELD MOVES WITH THE IDENTITY, OR A STRANGER'S FIELD BECOMES YOURS.
   Measured before the fix: a person whose nine axes were all zero came out of a
   release run started on James carrying 50.6 of his charge, saved and
   persisted. The meter half of this was fixed once; the field half was not. */
ok(relrun.youCharge===relrun.youBefore,
 'a release run on a reference case leaves the person\'s own field where it was, '
 +'was '+relrun.youBefore.toFixed(2)+', now '+relrun.youCharge.toFixed(2));
/* This compared the live field after the release against the stored field
   before the save, which differ by exactly the release, so it was measuring
   the release and calling it a leak. What it means to check is that the live
   field and the person's record agree once the save has run. */
ok(Math.abs(relrun.liveCharge-relrun.savedCharge)<1e-9,
 'and the live field and the person\'s record agree once saved, got '
 +relrun.liveCharge.toFixed(2)+' live against '+relrun.savedCharge.toFixed(2)+' saved');
ok(relrun.overlap===0,'the next run continues rather than re-offering opened ground');

console.log('\n=== a worked example never reaches the person\'s own record ===');
/* TWO FIELD LEAKS, BOTH UPSTREAM OF THE RELEASE, BOTH MEASURED BEFORE THEY WERE
   FIXED AND BOTH MEASURED AFTER.

   The release path above is guarded and has been since 50.6 of a stranger's
   charge landed in somebody's record. These are the two routes into the same
   failure that the release guard cannot see, because neither of them goes
   through the release.

   One. Visiting a reference case pushed its scratch profile onto PROFILES,
   which is the person's own record list and the thing pPersist writes to the one
   storage key. Measured on a clean page before the fix: visit Gordon, come
   back, move one charge, and the store held a second record named Gordon
   carrying 78.0 units of held charge and 21 of 21 measured laws, surviving a
   reload. In a full run of this file the store reached 21 records, 15 of them
   personas and 6 of those duplicated.

   Two. The undo stack held one history for the whole app. A change made on a
   reference case sat on it, the person returned to their own record, and the
   arrow restored the case's field into S with S.who back at 0, which is the
   claim that S holds the person's own field. settle() then calls saveYou() and
   pSave() and writes it through. Measured in the full run of this file before
   the fix: 53.0 of James's charge in PEOPLE[0].c and in the person's own
   record, at the top of the release block, on a person who had entered nothing.

   Both rows count what they find rather than testing a number, so neither goes
   stale when the roster grows. */
{
 const lk=await browser.newPage({viewport:{width:1600,height:1000}});
 await lk.goto(FILE,{waitUntil:'load'});
 await lk.evaluate(()=>{try{localStorage.clear();}catch(e){}});
 await lk.reload({waitUntil:'load'}); await booted(lk);
 const leak=await lk.evaluate(()=>{
  const o={};
  const sumAx=p=>Object.keys(p.axes||{}).reduce((a,k)=>a+(+p.axes[k].held||0),0);
  const store=()=>{try{return JSON.parse(localStorage.getItem('source.profiles')||'[]');}
   catch(e){return [];}};
  const sumYou=()=>+CHARGES.reduce((a,c)=>a+(+PEOPLE[0].c[c]||0),0).toFixed(2);
  const gi=GORDON(); o.example=PEOPLE[gi].nm;
  /* ONE. a visit, then one edit of their own, which is every drag of a slider */
  loadP(gi);
  o.liveOnCase=+CHARGES.reduce((a,c)=>a+(+S.charge[c]||0),0).toFixed(2);
  toYou(); S.charge.Fear=2.2; syncCh(); saveYou(); persistNow();
  o.records=store().map(p=>({name:p.name, charge:+sumAx(p).toFixed(2),
   laws:Object.keys(p.laws||{}).filter(k=>p.laws[k]!=null).length}));
  const demos=PEOPLE.filter(p=>!p.you).map(p=>p.nm);
  o.borrowed=o.records.filter(r=>demos.indexOf(r.name)>=0);
  o.crossed=+o.borrowed.reduce((a,r)=>a+r.charge,0).toFixed(2);
  /* TWO. a change made on the case, then the arrow pressed on their own record */
  loadP(gi); setTab(TAB.FIELD); render();
  undoPush('a change on the worked example');
  S.charge.Fear=Math.min(10,(+S.charge.Fear||0)+1); syncCh(); render();
  toYou(); render();
  const btn=document.getElementById('undobtn');
  o.offered=!!btn&&!btn.hidden;
  o.youBefore=sumYou();
  o.recBefore=CURP?+sumAx(CURP).toFixed(2):0;
  if(btn)btn.click();
  o.youAfter=sumYou();
  o.recAfter=CURP?+sumAx(CURP).toFixed(2):0;
  o.who=S.who;
  /* AND IT IS KEYED, NOT CLEARED. Refusing by emptying the stack on every
     switch would cost a person their whole history for one look at a worked
     example, so the history has to still be there on the record it belongs to. */
  loadP(gi); render();
  const b2=document.getElementById('undobtn');
  o.backOffered=!!b2&&!b2.hidden;
  o.backDepth=undoDepth();
  /* THREE. and a story cannot be committed onto it either. Same crossing, same
     answer as the release: the words would be the person's and the field is not,
     and the commit handler ends on toYou(), so the press used to write the entry
     into a record the person does not own and then walk them away from it. */
  setTab(TAB.STORY); render();
  ST_TEXT='I could not stop going over it and it had me. I said nothing and I let it sit.';
  ST_PARSED=parseStory(ST_TEXT); stRender();
  /* THE EXAMPLE'S OWN RECORD IS HELD BEFORE THE PRESS, because the commit
     handler's last line calls toYou() and repoints CURP. The first cut of this
     row read CURP after the press, which is the person's own record by then, so
     it reported no entry added while the entry had gone into the example's. */
  const exRec=CURP;
  const ent0=((exRec&&exRec.story&&exRec.story.entries)||[]).length;
  /* THE BOX IS NOT THERE ON AN EXAMPLE ANY MORE, ruled 16 October: a worked
     example is show only (engine/showonly.js), so the journal is the preview
     line and Commit is not drawn. The refusal is still the thing measured:
     the press is the same stCommit the button called, made directly. */
  /* the Example chip under the sphere came off on 1 December ("it's junk"),
     so the example is known by its refusal alone and not by that mark */
  o.stArmed=!document.getElementById('stapply');
  stCommit();
  o.stEntries=((exRec&&exRec.story&&exRec.story.entries)||[]).length-ent0;
  o.stWho=S.who; o.stExample=gi;
  o.stSaid=((document.getElementById('status')||{}).textContent||'');
  return o;});
 ok(leak.borrowed.length===0,
  'the person\'s store holds only their own records, found '+leak.borrowed.length
  +' borrowed carrying '+leak.crossed.toFixed(2)+' units: '
  +(leak.borrowed.map(r=>r.name+' '+r.charge.toFixed(2)+' charge, '+r.laws+' laws')
    .join(' | ')||'none')+'   store: '+JSON.stringify(leak.records));
 ok(!leak.offered,
  'the arrows never offer a step that belongs to another record, offered '+leak.offered);
 ok(leak.youAfter===leak.youBefore,
  'an undo taken on a worked example cannot land in the person\'s own field, was '
  +leak.youBefore.toFixed(2)+', now '+leak.youAfter.toFixed(2)
  +', the example holding '+leak.liveOnCase.toFixed(2));
 ok(leak.recAfter===leak.recBefore,
  'nor in the record on disk, was '+leak.recBefore.toFixed(2)+', now '
  +leak.recAfter.toFixed(2));
 ok(leak.who===0,'and the person is still on their own record, S.who '+leak.who);
 ok(leak.backOffered&&leak.backDepth>0,
  'and the example still carries its own history when you go back to it, offered '
  +leak.backOffered+' depth '+leak.backDepth);
 ok(leak.stArmed,'the journal on the example is the preview line and offers no Commit, '
  +'so the commit below is the button\'s own call made directly');
 ok(leak.stEntries===0,
  'a story cannot be committed onto a worked example, entries added to its record '
  +leak.stEntries);
 ok(leak.stWho===leak.stExample,
  'and the press does not walk the person off the example either, S.who '+leak.stWho
  +' against '+leak.stExample);
 /* the reason and not the words. This quoted "worked example rather than
    your record", which was the long form he struck in BA9; the refusal is one
    line now and still names why. */
 ok(/^On your own profile, /.test(leak.stSaid)&&!/You are looking at/.test(leak.stSaid),
  'and it says why rather than clearing the box in silence, said '
  +JSON.stringify(leak.stSaid.slice(0,90)));
 console.log('  example '+leak.example+' holding '+leak.liveOnCase.toFixed(2)
  +'   store '+leak.records.length+' record'+(leak.records.length===1?'':'s')
  +'   borrowed '+leak.crossed.toFixed(2)
  +'   own field '+leak.youBefore.toFixed(2)+' to '+leak.youAfter.toFixed(2));
 await lk.close();
}

console.log('\n=== the record file has a door, and it opens on the record controls ===');
/* THE BOUNDARY HAD NO CALLER. validateProfile and pImport were built, atomic and
   reporting, and the only controls that reached them were written inside
   profileSheet, which nothing in the app opens: measured in the built product,
   the token profileSheet appears twice, the definition and one call inside itself
   to redraw after a density change. So a person finished the web reading, saved a
   real record, and had nowhere in the product to put it. The importer is drawn in
   the account area now, beside Export and Delete, and this row walks it: a real
   record out of pExport, pasted into the control a person can actually see, and
   the reading has to come out the same on the other side. */
{
 const door=await browser.newPage({viewport:{width:1600,height:1000}});
 await door.goto(FILE,{waitUntil:'load'}); await booted(door);
 const dr=await door.evaluate(()=>{
  const o={};
  /* a real record, carried the way a person carries one: as a file */
  /* off the person's own record carrying Gordon's charge: a worked example
     is show only from 16 October and pExport refuses one (engine/showonly.js),
     because its record carries the tier four plan loadP stamps on it */
  loadP(GORDON());
  const bc=Object.assign({},S.charge), br=Object.assign({},S.replace);
  loadP(0); CHARGES.forEach(k=>{S.charge[k]=bc[k]; S.replace[k]=br[k];});
  const rec=pExport();
  const want=compute();
  o.wantCQ=+want.CQ.toFixed(2); o.wantHeld=want.loaded.length;
  o.recBytes=(rec||'').length;
  /* and now the person, on their own empty record, looking for where it goes */
  loadP(0); setTab(TAB.SETTINGS); ACC_OPEN='privacy'; renderAccount();
  const box=document.getElementById('acimp'),
        go=document.getElementById('acimpgo'),
        pick=document.getElementById('acimpf');
  o.box=!!box; o.go=!!go; o.pick=!!pick;
  o.goTap=go?Math.min(go.getBoundingClientRect().width,go.getBoundingClientRect().height):0;
  o.before=+compute().CQ.toFixed(2); o.beforeUnread=compute().unread;
  o.records0=PROFILES.length;
  if(!box||!go)return o;
  box.value=rec; go.click();
  const got=compute();
  o.gotCQ=+got.CQ.toFixed(2); o.gotHeld=got.loaded.length;
  o.records1=PROFILES.length;
  o.curp=CURP&&CURP.name;
  o.said=(document.getElementById('acimpmsg')||{}).textContent||'';
  /* AND A REFUSAL MOVES NOTHING. The boundary is atomic and says why, and a door
     onto it is only safe while that stays true, so the door is measured on the
     refusal too and not only on the good case. */
  const keepName=CURP&&CURP.name, keepCQ=+compute().CQ.toFixed(2);
  /* the controls are looked up again, because a load redraws the surface they
     sit on and the old nodes are detached. A person types into the box that is
     on the screen, so the gate has to as well. */
  const box2=document.getElementById('acimp'), go2=document.getElementById('acimpgo');
  o.rearmed=!!box2&&!!go2;
  if(box2)box2.value='{"v":2,"name":"broken","avatar":"not an object"}';
  if(go2)go2.click();
  o.badSaid=(document.getElementById('acimpmsg')||{}).textContent||'';
  o.badCurp=CURP&&CURP.name; o.badCQ=+compute().CQ.toFixed(2);
  o.badKept=(keepName===o.badCurp&&Math.abs(keepCQ-o.badCQ)<1e-9);
  o.records2=PROFILES.length;
  return o;});
 ok(dr.box&&dr.go&&dr.pick,
  'the record controls are on the screen a person can reach, box '+dr.box
  +' load '+dr.go+' file '+dr.pick);
 ok(dr.goTap>=44,'and the load control clears the tap floor, smallest side '
  +Math.round(dr.goTap));
 ok(dr.beforeUnread===true&&dr.recBytes>500,
  'the person starts unread and the record is a real file, '+dr.recBytes+' bytes');
 ok(Math.abs(dr.gotCQ-dr.wantCQ)<0.01&&dr.gotHeld===dr.wantHeld,
  'loading it puts the same reading back, wanted '+dr.wantCQ+' on '+dr.wantHeld
  +' carrying, got '+dr.gotCQ+' on '+dr.gotHeld);
 ok(dr.records1===dr.records0+1,'and it lands as one new record, '+dr.records0
  +' before, '+dr.records1+' after');
 ok(/^Loaded /.test(dr.said),'and the control says what happened, said '
  +JSON.stringify(dr.said.slice(0,60)));
 ok(dr.rearmed,'the controls are still on the screen after a load, box and button '
  +dr.rearmed);
 ok(/^Not loaded\. /.test(dr.badSaid),
  'a record the boundary refuses says so by name, said '+JSON.stringify(dr.badSaid.slice(0,80)));
 ok(dr.badKept&&dr.records2===dr.records1,
  'and nothing moved on the refusal, record '+JSON.stringify(dr.badCurp)+' at '
  +dr.badCQ+', list '+dr.records2);
 console.log('  record '+dr.recBytes+' bytes   CQ '+dr.before+' to '+dr.gotCQ
  +' against '+dr.wantCQ+'   records '+dr.records0+' to '+dr.records1);
 await door.close();
}

console.log('\n=== the Intake page is back, and the questions are on it (round OG) ===');
/* His words: "just restore the intake page." A door of its own after Summary,
   hosting the diagnostic's questions; in Discover then, in Play since 23
   October with the rest of the tools. Opened, the questions are in #iqp and
   in view; the Avatar still draws them in its own menu and takes the host
   back. */
const ipg=await page.evaluate(async()=>{
 const wait=()=>new Promise(r=>setTimeout(r,250)), o={};
 loadP(GORDON()); setTab(TAB.QUESTIONS); render(); await wait();
 const h=document.getElementById('iqp'), q=document.getElementById('iqbody');
 const r=h.getBoundingClientRect();
 o.shown=getComputedStyle(h).display!=='none'&&r.width>300&&r.height>300;
 o.inside=!!q&&q.parentNode===h&&!q.hidden;
 o.laws=h.querySelectorAll('[data-law]').length;
 o.btn=[...document.querySelectorAll('.tabgrp[data-sec="embody"] .tabtop .n')].map(n=>n.textContent).join(',');
 o.pressed=document.querySelector('.tabtop[data-tabk="13"]').getAttribute('aria-pressed');
 o.avatarHidden=getComputedStyle(document.getElementById('iq')).display==='none';
 setTab(TAB.INTAKE); render(); await wait();
 o.avatarOwns=document.getElementById('iq').getBoundingClientRect().width>300&&document.getElementById('iqp').getBoundingClientRect().width===0;
 setTab(TAB.QUESTIONS); render(); await wait();
 o.again=document.getElementById('iqbody').parentNode===document.getElementById('iqp')&&document.getElementById('iqp').querySelectorAll('[data-law]').length;
 setTab(TAB.FIELD); render();
 return o;});
ok(ipg.shown&&ipg.inside&&ipg.laws>=21&&ipg.avatarHidden,'Intake opens its own page with the questions on it, '+JSON.stringify(ipg));
/* Achievements closes Embody since 6 December, the nav check above holds the
   order; this one was written before it and never moved */
ok(ipg.btn==='Knowledge base,Summary,Intake,Analytics,Achievements'&&ipg.pressed==='true','Embody reads Knowledge base, Summary, Intake, Analytics, Achievements (6 December) and the Intake door is pressed, '+ipg.btn);
ok(ipg.avatarOwns&&ipg.again>=21,'the Avatar still takes its page back and the questions come back to the Intake, '+JSON.stringify({a:ipg.avatarOwns,again:ipg.again}));

console.log('\n=== the profile is a menu, and the glow fills the frame (round OI) ===');
/* His words: "for the profile, I want a drop down that has the left menu
   settings there. And if I click settings, then it takes me to this single
   page." and "have it fill the frame" about the faint colour behind the
   Field, Body, Compass and Character. */
const pmn=await page.evaluate(async()=>{
 const wait=()=>new Promise(r=>setTimeout(r,300)), o={};
 loadP(GORDON()); setTab(TAB.FIELD); render(); await wait();
 document.getElementById('profbtn').click(); await wait();
 const m=document.getElementById('profmenu');
 o.open=!!m&&!m.hidden&&document.getElementById('profbtn').getAttribute('aria-expanded')==='true';
 o.items=m?[...m.querySelectorAll('[role=menuitem]')].map(e=>e.textContent.trim()):[];
 o.sfx=m?(()=>{const b=m.querySelector('[data-pmsfx]');return b?{h:b.getBoundingClientRect().height,on:b.getAttribute('aria-checked')}:null;})():null;
 /* Discord feedback joined at 3 October; Join our Discord is a row only once
    COMMUNITY_INVITE holds a real invite, so it is read off commInvite and not
    assumed either way. Is this a crisis? joined at 16 October, after the
    log and before Settings (ui/crisis.js); removed 11 November, his ruling,
    "if you can't fix it in 1 batch, turn it off in 1 batch" (the row was its
    own static markup in ui/account.js calling crisisOpen() directly, caught
    by tests/onboarding2.js still finding it after crisisBtn/crisisReachBtn/
    crisisFloor alone were zeroed out). */
 o.want=ACC_SECS.map(s=>s.nm).concat(['Discord feedback'],commInvite()?['Join our Discord']:[],['Message log','Settings']);
 o.tall=m?Math.min(...[...m.querySelectorAll('[role=menuitem]')].map(e=>e.getBoundingClientRect().height)):0;
 o.stillField=S.tab===TAB.FIELD;
 m.querySelector('[data-pms="billing"]').click(); await wait();
 o.page=S.tab===TAB.SETTINGS&&ACC_OPEN==='billing'&&m.hidden;
 document.getElementById('profbtn').click(); await wait();
 o.allOpen=!document.getElementById('profmenu').hidden;
 document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'})); await wait();
 o.esc=document.getElementById('profmenu').hidden;
 document.getElementById('profbtn').click(); await wait();
 document.querySelector('#profmenu .pm-all').click(); await wait();
 o.single=S.tab===TAB.SETTINGS;
 /* the glow, on each surface that carries it */
 loadP(GORDON()); const g={};
 for(const [k,t,id] of [['field',TAB.FIELD,'stage'],['body',TAB.ENERGY,'emap'],['compass',TAB.COMPASS,'cone']]){
  setTab(t); render(); await wait();
  const e=document.getElementById(id)||document.querySelector('.stage');
  g[k]=(getComputedStyle(e).backgroundImage||'').split('radial-gradient').length-1;}
 setTab(TAB.MASKS); render(); await wait();
 /* the fifth build's pool is the stage's own ground, .chp, one radial wash on
    black on every theme (head.html: the page draws light and needs a dark
    ground); the fourth build's .chv-wash went with its grids */
 {const c=document.querySelector('#masksview .chp');
  g.character=c?(getComputedStyle(c).backgroundImage||'').split('radial-gradient').length-1:0;}
 o.glow=g;
 setTab(TAB.FIELD); render();
 return o;});
ok(pmn.open&&JSON.stringify(pmn.items)===JSON.stringify(pmn.want)&&pmn.tall>=44&&pmn.stillField,
 'OI: the profile button opens a menu of the account sections and Settings, every row at the 44px floor, '+JSON.stringify({open:pmn.open,items:pmn.items,tall:pmn.tall}));
ok(pmn.sfx&&pmn.sfx.h>=44&&pmn.sfx.on==='true','OJ: the profile menu carries the Sound effects switch, on by default, at the 44px floor, '+JSON.stringify(pmn.sfx));
ok(pmn.page&&pmn.allOpen&&pmn.esc&&pmn.single,'OI: a section row opens the page on that section, Escape shuts the menu, and Settings opens the single page, '+JSON.stringify({page:pmn.page,esc:pmn.esc,single:pmn.single}));
ok(pmn.glow.field===4&&pmn.glow.body===4&&pmn.glow.compass===4&&pmn.glow.character>=1,
 'OI: the same four pools of faint colour sit behind the Field, the Body, the Compass and Character, '+JSON.stringify(pmn.glow));

await require('./msglog.js').msgGate(page,ok);
await require('./protocol.js').protocolGate(browser,FILE,ok,booted);
await require('./device.js').deviceGate(browser,FILE,ok,booted);
/* the feedback tracker. Its engine half is here and not in tests/engine.js
   because the drain it holds is a promise and that file is synchronous to its
   last line; it runs on a private copy of the engine either way. */
await require('./feedback.js').engineGate(ok);
await require('./feedback.js').feedbackGate(browser,FILE,ok,booted);

console.log('\n=== the avatar, and what it aims the work at ===');
/* The becoming half. The right hand sentence resolves to a seat and the seat
   has addresses with weight, which is what turns a value into something the
   release queue can aim at. */
const avat=await page.evaluate(()=>{
 const o={}, txt=()=>(document.getElementById('rdrill').textContent||'').replace(/\s+/g,' ');
 loadP(GORDON()); setTab(TAB.FIELD); render();
 const keptA=CURP.avatar, keptP=CURP.purpose;
 /* THE RESOLVER. It read p.hits and looked up BY[h.i], which is undefined on
    every hit, so it answered nothing for text it had in fact parsed. */
 o.seat=readSeat('I take every meeting home and I am angry about it');
 o.none=readSeat('the sky was grey');
 CURP.avatar={built:true,at:new Date().toISOString(),reviewedAt:new Date().toISOString(),
  pairs:[{be:'I leave work at work',notbe:'I take every meeting home and I am angry about it'}]};
 CURP.purpose={soul:['freedom','wisdom','truth'],ego:['health','family','stability'],
  sides:{partner:['a','b'],family:[],friends:[],community:[],coworkers:[],alone:[]}};
 runAvatarDrill(); o.av=txt();
 o.rows=document.querySelectorAll('#rdrill [data-avp]').length;
 document.querySelector('#rdrill [data-avp]').click(); o.pair=txt();
 runPurposeDrill(); o.pur=txt();
 CURP.avatar=keptA; CURP.purpose=keptP;
 return o;});
ok(avat.seat==='Solar','the resolver reads a seat out of a bad day sentence, got '+avat.seat);
ok(avat.none===null,'and nothing out of a sentence with no feeling in it');
ok(avat.rows===1,'one written pair, one row');
ok(/solar, \d+/.test(avat.av),
 'the row names the seat and what is held there, got '+(avat.av.match(/solar, \d+/)||['none'])[0]);
ok(/does not rule on whether an attribute is a real edge/.test(avat.av),
 'and the standing ruling is on the surface');
ok(/Read from what you have actually cleared, not from what you wrote/.test(avat.av),
 'progress is read from work done');
ok(/What is in the way/.test(avat.pair)&&/Self-Judgment|Pride|Need To Win/.test(avat.pair),
 'an attribute opens the addresses standing in the way of it');
ok(/right hand sentence steers the release/.test(avat.pair)
 &&/left hand one steers the reframe/.test(avat.pair),
 'and the routing is stated, because the other way round releases a value');
/* THE PURPOSE MAP. Six values in, three readings out, none of them typeable. */
ok(/freedom, wisdom, truth/.test(avat.pur),'the higher centre is the sum of its corners');
ok(/how you make money and how you find fulfilment/.test(avat.pur),
 'and the line between the two answers what it was ruled to answer');
/* NO COUNT AGAINST THIRTY, round RB. This held "2 of 30 written", which is
   a count against a total, the standing ruling against a score. A side shows
   five marks, lit for each line written, and the side's own name. */
ok(!/\d+ of (5|30)\b/.test(avat.pur)&&/Partner\s*\u25CF \u25CF \u25CB \u25CB \u25CB/.test(avat.pur),
 'the boundary shows five marks a side, two lit on the partner side, and no count against thirty');
ok(/A mirror half described shows half a person/.test(avat.pur),
 'and says why thirty is not a lot to ask');

console.log('\n=== the compass with volume ===');
/* A line cannot show what a cone shows. Two cones meeting at a neck, eight
   meridians, the person plotted on every one, and the whole thing spins. Its
   own canvas and its own context, no library and no new dependency. */
const cone=await page.evaluate(()=>{
 const o={};
 loadP(GORDON()); setTab(TAB.FIELD); render();
 /* reachable from BOTH ends of the flat compass. it sat inside the downward
    branch on its first write, so the upward roster had no way through. */
 runPoleDrill('up');   o.fromUp=!!document.getElementById('rdcone');
 runPoleDrill('dn');   o.fromDn=!!document.getElementById('rdcone');
 document.getElementById('rdcone').click();
 o.open=CONE.open;
 const cv=document.getElementById('conecv');
 o.cv=!!cv;
 if(cv){const b=cv.getBoundingClientRect(); o.w=Math.round(b.width); o.h=Math.round(b.height);}
 /* it draws something rather than an empty canvas */
 coneDraw();
 if(cv){const g=cv.getContext('2d');
  const d=g.getImageData(0,0,cv.width,cv.height).data;
  let lit=0; for(let i=3;i<d.length;i+=4*97)if(d[i]>8)lit++;
  o.lit=lit;}
 /* the poles-in-the-box and tilt checks measured the arrow figure (conePt,
    CONE.tilt), deleted with the Figure on 30 November; the sheet a drill
    throws up is the climb now, and the climb's poles are held in
    tests/collide.js. A drag on the canvas still turns it. */
 const s0=CONE.spin;
 cv.dispatchEvent(new PointerEvent('pointerdown',{clientX:400,clientY:300,pointerId:1,bubbles:true}));
 cv.dispatchEvent(new PointerEvent('pointermove',{clientX:520,clientY:900,pointerId:1,bubbles:true}));
 cv.dispatchEvent(new PointerEvent('pointerup',{clientX:520,clientY:900,pointerId:1,bubbles:true}));
 o.spun=(CONE.spin!==s0);
 coneClose(); o.shut=CONE.open;
 o.gone=!document.getElementById('conecv');
 return o;});
ok(cone.fromUp&&cone.fromDn,'both ends of the flat compass open the volume');
ok(cone.open&&cone.cv,'it opens with a canvas of its own');
ok(cone.w>200&&cone.h>200,'sized, got '+cone.w+' by '+cone.h);
ok(cone.lit>40,'and draws something, '+cone.lit+' lit samples');
ok(cone.spun,'a drag turns it');
ok(cone.shut===false&&cone.gone,'and it closes clean, taking its canvas with it');

console.log('\n=== the compass from above, and a release moves it ===');
/* Round IA. The tab opens on the view from above, B's eight mirror axes and
   C's seat shell together, and the reason B was in the pick at all is that it
   moves when a release takes charge off a seat. So that is what is held: a
   real release on the person's own record, made on another surface, moves at
   least one axis by at least a pixel on this canvas, and it arrives by the
   spring from where the Compass last drew it rather than already there.

   And the three off brand colours the round HS art direction pass named are
   held too, so none of them can come back quietly: the arrow figure under
   Lumen paints nothing in the Dark palette's Root, a low reading's marker is
   its tier's colour and not a seat red, and the inverted pole in the rail is
   its seat's token at an opacity rather than a mixed grey.

   Its own page, because the release writes the person's own record. */
{
 const cp=await browser.newPage({viewport:{width:1600,height:1000}});
 await cp.goto(FILE,{waitUntil:'load'}); await booted(cp);
 const o=await cp.evaluate(async()=>{
  const o={}, wait=ms=>new Promise(r=>setTimeout(r,ms));
  loadP(0);
  for(let i=0;i<63;i++)CURP.intake.answers[i]=5;
  iqApply(CURP); syncLw();
  CHARGES.forEach(c=>{S.charge[c]=7;});
  CONE.top=true; CONE.shells=false;
  setTab(TAB.ENERGETICS); render(); await wait(300);
  o.above=!!CONE.mir&&CONE.top;
  const cv=CONE.cv, W=cv.width/CONE.dpr, H=cv.height/CONE.dpr;
  const R=Math.min(W,H)/2-(W<520?24:34), per=(R-R*.2)/100;
  const before=CONE.mir.ax.map(a=>a.tgt);
  setTab(TAB.FIELD);
  const r0=compute();
  relPick(r0.carrying.slice(0,6).map(n=>n.i));
  RUN.phase='run'; RUN.idx=RUN.plan.length; relCoolDown(); relClose();
  setTab(TAB.ENERGETICS);
  const after=CONE.mir.ax.map(a=>a.tgt), drawn=CONE.mir.ax.map(a=>a.x);
  let big=0, bi=-1;
  after.forEach((v,i)=>{const d=Math.abs(v-before[i]); if(d>big){big=d;bi=i;}});
  o.pts=big; o.px=big*per; o.axis=bi>=0?MIRROR[bi].q:'none';
  o.arrives=bi>=0&&Math.abs(drawn[bi]-before[bi])<Math.abs(after[bi]-before[bi])*0.5;
  o.dir=bi>=0?CONE.mir.ax[bi].dir:0;
  /* COUNTED IN FRAMES, NOT MILLISECONDS. The spring steps once a frame, so
     a wait of 1200ms measured the machine and not the spring: under a loaded
     run it failed with the dial's own pulses reading 0.0px in 160ms, which is
     frames not arriving. Settled inside three seconds of frames, or it is not
     settling. */
  const done=()=>CONE.mir.ax.every(a=>Math.abs(a.x-a.tgt)<0.5);
  for(let f=0;f<180&&!done();f++)await new Promise(r=>requestAnimationFrame(r));
  o.settled=done();
  /* THE SIDE VIEW'S COLOURS AND THE ROW'S INVERTED TOKEN WENT WITH THEIR
     SUBJECTS, 30 November. Both were checks of the cut figure: the arrow
     figure behind CONE.side, which coneOpen no longer opens, and the
     inverted pole's token on an axis row in the side columns, which are no
     longer in the document. Nothing they held is drawn anywhere now. */
  o.dull=typeof coneDull;
  return o;});
 await cp.close();
 ok(o.above,'Energetics opens on the view from above');
 ok(o.px>=1,'a release moves an axis on the figure: '+o.axis+' by '+o.pts+' points, '
  +o.px.toFixed(1)+' pixels');
 ok(o.arrives,'and it arrives by the spring from where it was, not already there');
 ok(o.dir!==0,'and the axis keeps the direction it moved in');
 ok(o.settled,'and it settles');
 ok(o.dull==='undefined','the mixed grey is gone');}

console.log('\n=== sign in, against a stub of the real server, and keeps nothing on the record ===');
/* Round IA was a shell that said accounts were not live. On 30 September the
   reboot-os Worker went live and sign in goes to it, through ui/auth.js. This
   gate never touches that server: it holds real account data and a sign in
   limit per address, and a gate that ran against it would lock out whoever
   shares the address. It stands up a stub instead, on this machine, that
   answers the Worker's own routes with the Worker's own CORS headers, read off
   atuned/server/src/index.js on main. So what runs is the real fetch, the real
   preflight a downloaded file sends, from origin null with an Authorization
   header, and the real timer. The stub only replaces the database.

   What is held: every failure says what failed on the status line and holds
   there, and in the login card as well, since that card covers the status
   line; a refusal the server would give is given before anything is sent; a
   sign in lands the session under its own key and never on the profile, so an
   export cannot carry it; the boot check signs a person out on a 401 and not
   on a dropped connection; and sign out ends it here even when the server is
   out of reach. */
{
 const http=require('http');
 const CORS={'access-control-allow-origin':'*','access-control-allow-headers':'authorization, content-type',
  'access-control-allow-methods':'GET, POST, PUT, DELETE, OPTIONS'};
 const seen=[];
 const ACC={id:'acc_probe',research_id:'rsh_probe',plan:1,email:'probe@example.invalid'};
 const stub=http.createServer((req,res)=>{
  let raw=''; req.on('data',d=>raw+=d); req.on('end',()=>{
   const send=(st,b)=>{res.writeHead(st,Object.assign({'content-type':'application/json'},CORS)); res.end(JSON.stringify(b));};
   if(req.method==='OPTIONS'){res.writeHead(204,CORS); res.end(); return;}
   let b={}; try{b=JSON.parse(raw||'{}');}catch(e){}
   const auth=req.headers.authorization||'';
   seen.push({m:req.method,u:req.url,email:b.email||'',auth:auth,origin:req.headers.origin||''});
   const k=req.method+' '+req.url;
   if(k==='POST /v1/auth/signin'){
    if(b.email==='slow@example.invalid')return;                 /* never answers */
    if(b.email==='many@example.invalid')return send(429,{error:'too many attempts. wait fifteen minutes'});
    if(b.email===ACC.email&&b.password==='right-password-1')return send(200,{token:'t-probe',account:ACC});
    return send(401,{error:'no account matches'});}
   if(k==='POST /v1/auth/signup'){
    if(b.email==='taken@example.invalid')return send(409,{error:'an account with this email exists'});
    return send(201,{token:'t-new',account:Object.assign({},ACC,{email:b.email})});}
   if(k==='POST /v1/auth/forgot')return send(200,{ok:true});
   if(k==='POST /v1/auth/signout')return auth==='Bearer t-probe'?send(200,{ok:true}):send(401,{error:'sign in'});
   /* the plan read back: each of these sessions is an account whose billing
      says one thing, in the shape reboot-os store.js billingOf sends. t-probe
      sends no billing key at all, which is a server from before that field.
      The period is in 2036 because a plan past its end day is ended now
      (planPast, engine/plan.js) */
   const SPAN={since:'2036-10-01T00:00:00.000Z',until:'2036-11-01T00:00:00.000Z'};
   const BILL={'Bearer t-paid':Object.assign({tier:'one',status:'active'},SPAN),
    'Bearer t-late':Object.assign({tier:'one',status:'past_due'},SPAN),
    'Bearer t-ended':Object.assign({tier:'one',status:'canceled'},SPAN),
    'Bearer t-odd':Object.assign({tier:'five',status:'active'},SPAN),
    'Bearer t-none':null};
   if(k==='GET /v1/me'&&Object.prototype.hasOwnProperty.call(BILL,auth))
    return send(200,{account:ACC,consent:{share:false,at:null,v:1},records:0,entitlement:null,billing:BILL[auth]});
   if(k==='GET /v1/me')return auth==='Bearer t-probe'?send(200,{account:ACC,consent:{share:false,at:null,v:1},records:0,entitlement:null})
    :send(401,{error:'sign in'});
   /* Manage billing, in the Worker's own words: t-probe has never finished a
      checkout, so it gets the 409; t-paid has a customer and gets a page */
   if(k==='POST /v1/billing/portal'){
    if(auth==='Bearer t-paid')return send(200,{url:'https://billing.stripe.test/1'});
    if(auth==='Bearer t-probe')return send(409,{error:'there is no paid plan on this account yet, so there is no billing to manage'});
    return send(401,{error:'sign in'});}
   send(404,{error:'no such route'});});});
 await new Promise(r=>stub.listen(0,'127.0.0.1',r));
 const API='http://127.0.0.1:'+stub.address().port;
 const sp=await browser.newPage({viewport:{width:1600,height:1000}});
 const spErr=[]; sp.on('pageerror',e=>spErr.push(e.message));
 await sp.goto(FILE,{waitUntil:'load'}); await booted(sp);
 const o=await sp.evaluate(async(API)=>{
  const o={}, wait=ms=>new Promise(r=>setTimeout(r,ms));
  /* the boot's own login step fires at 5.6 seconds and runs the session check,
     so everything below starts after it, or it would race a stored session */
  while(performance.now()<6200)await wait(50);
  const said=()=>{const s=document.getElementById('status');return [s.textContent,s.getAttribute('data-kind')];};
  const idle=async()=>{for(let i=0;i<400&&(ACC_BUSY||LOGIN.busy);i++)await wait(25);};
  const held=()=>{try{return localStorage.getItem('source.session')||'';}catch(e){return 'unreadable';}};
  const openAcc=()=>{ACC_OPEN='account'; setTab(TAB.SETTINGS); render();};
  const press=async(mail,pw,id)=>{openAcc();
   document.getElementById('acmail').value=mail; document.getElementById('acpass').value=pw;
   if(id)document.getElementById(id).click(); else document.getElementById('acgo').click();
   await idle(); return said();};
  loadP(0);
  const recBefore=JSON.stringify(CURP);
  openAcc();
  o.form=!!(document.getElementById('acsignin')&&document.getElementById('acnew'));
  o.noUser=!document.getElementById('loginuser');
  /* no network at all: a port nothing listens on refuses the connection */
  AUTH_API='http://127.0.0.1:1';
  o.off=await press('probe@example.invalid','right-password-1');
  o.offAgain=!document.getElementById('acgo').disabled;
  o.offTyped=document.getElementById('acmail').value==='probe@example.invalid';
  AUTH_API=API;
  o.wrong=await press('probe@example.invalid','wrong-password');
  o.many=await press('many@example.invalid','whatever-1');
  const waitWas=AUTH_WAIT_MS; AUTH_WAIT_MS=400;
  o.slow=await press('slow@example.invalid','whatever-1');
  AUTH_WAIT_MS=waitWas;
  o.badMail=await press('probe@example','right-password-1');
  o.shortNew=await press('new@example.invalid','short','acnew');
  o.taken=await press('taken@example.invalid','long-enough-1','acnew');
  o.noSessionYet=held()==='';
  o.good=await press('probe@example.invalid','right-password-1');
  o.heldAfter=held();
  o.recordSame=JSON.stringify(CURP)===recBefore;
  o.exportClean=pExport().indexOf('t-probe')<0;
  o.diskClean=(localStorage.getItem('source.profiles')||'').indexOf('t-probe')<0;
  let leak=false;
  for(let i=0;i<localStorage.length;i++){const v=localStorage.getItem(localStorage.key(i))||'';
   if(v.indexOf('right-password-1')>=0||v.indexOf('wrong-password')>=0)leak=true;}
  o.pwLeak=leak;
  openAcc();
  o.signedRow=document.getElementById('settings').innerText.indexOf('probe@example.invalid')>=0
   &&!!document.getElementById('acout');
  ACC_OPEN='security'; render(); renderAccount();
  o.secMethod=document.getElementById('settings').innerText.indexOf('email and password')>=0;
  o.check=await authCheck();
  /* sign out while the server is out of reach still ends it here */
  AUTH_API='http://127.0.0.1:1';
  openAcc(); document.getElementById('acout').click(); await idle();
  o.outOff=said(); o.outOffHeld=held();
  AUTH_API=API;
  /* and signed in again, a sign out the server confirms */
  await press('probe@example.invalid','right-password-1');
  openAcc(); document.getElementById('acout').click(); await idle();
  o.out=said(); o.outHeld=held();
  /* the boot check: a session the server does not know is ended; a dropped
     connection leaves a session held */
  authKeep({token:'t-stale',email:'probe@example.invalid'});
  o.stale=await authCheck(); o.staleSaid=said(); o.staleHeld=held();
  authKeep({token:'t-probe',email:'probe@example.invalid'});
  AUTH_API='http://127.0.0.1:1';
  o.offCheck=await authCheck(); o.offCheckHeld=held().indexOf('t-probe')>=0;
  AUTH_API=API; authForget();
  authKeep({token:'t-stale',email:'probe@example.invalid'});
  o.plan401=await authPlanRead(); o.plan401Held=held();
  authKeep({token:'t-probe',email:'probe@example.invalid'});
  AUTH_API='http://127.0.0.1:1';
  o.planOffline=await authPlanRead(); o.planOfflineHeld=held();
  AUTH_API=API;
  // Deterministic delayed signout: a different sign-in lands before the
  // old response. Only synthetic credentials and a stubbed response.
  const originalCall=authCall; let finish;
  try{
   authCall=()=>new Promise(resolve=>{finish=resolve;});
   const oldOut=authSignOut();
   authKeep({token:'t-replacement',email:'new@example.invalid'});
   finish({ok:true,status:200,body:{ok:true}});
   o.lateOut=await oldOut; o.lateOutHeld=held();
  }finally{authCall=originalCall;authForget();}
  /* THE LOGIN CARD. Same routes, and the card carries every result itself. */
  const card=()=>document.getElementById('login');
  const msg=()=>{const m=document.getElementById('loginmsg');return m?[m.textContent,m.getAttribute('data-kind')]:null;};
  loginOpen();
  o.cardFields=!!(document.getElementById('loginmail')&&document.getElementById('loginpass')
   &&document.getElementById('loginb-go')&&document.getElementById('loginb-new'))
   &&!document.getElementById('loginuser');
  AUTH_API='http://127.0.0.1:1';
  document.getElementById('loginmail').value='probe@example.invalid';
  document.getElementById('loginpass').value='right-password-1';
  document.getElementById('loginb-go').click(); await idle();
  o.cardOff=msg(); o.cardStillOpen=LOGIN.open&&card().style.display!=='none';
  AUTH_API=API;
  document.getElementById('loginforgot').click();
  o.resetCarried=(document.getElementById('loginrmail')||{}).value;
  document.getElementById('loginb-send').click(); await idle();
  o.forgot=msg();
  document.getElementById('loginb-back').click();
  o.backCarried=(document.getElementById('loginmail')||{}).value;
  document.getElementById('loginpass').value='wrong-password';
  document.getElementById('loginb-go').click(); await idle();
  o.cardWrong=msg();
  document.getElementById('loginpass').value='right-password-1';
  document.getElementById('loginb-go').click(); await idle();
  o.cardIn=!LOGIN.open&&card().style.display==='none'; o.cardInSaid=said(); o.cardHeld=held();
  /* held, the boot does not show the door */
  DEV_SKIP=false; loginBoot(); o.bootSkipped=!LOGIN.open; DEV_SKIP=true;
  await idle(); await wait(200);
  authForget();
  /* MANAGE BILLING, through the seam checkout already uses. Pressed on the
     real button for both refusals, because the press goes PLAN_HOST, then
     authPlanPortal, then status. The yes is read off authPlanPortal itself,
     because pressing it would navigate this page to the URL. */
  /* P3-4, 24 October: Manage billing is drawn only on a record that names a
     paid tier, live or ended (planNamesPaid), so the server's refusals are
     pressed on a stopped tier one record, which is what a person who paid and
     stopped holds; on the blank record nothing is drawn to press */
  const STOPPED={tier:'one',status:'canceled',granted:0,carried:0,base:100,
   since:'2036-10-01T00:00:00.000Z',until:'2036-11-01T00:00:00.000Z',ends:null};
  const keptManPlan=CURP.plan;
  profileSheet();
  o.manFree={button:!!document.getElementById('planman'),
   line:/Manage billing opens/.test((document.getElementById('sheet-card')||{}).textContent||'')};
  sheetShut();
  const pressMan=async()=>{
   const was=said()[0]; CURP.plan=STOPPED; profileSheet();
   const b=document.getElementById('planman'); if(b)b.click();
   for(let i=0;i<160&&said()[0]===was;i++)await wait(25);
   const s=said(); sheetShut(); CURP.plan=keptManPlan; return b?s:['no Manage billing on a stopped record','fail'];};
  authForget(); status('probe, before Manage billing signed out');
  o.manOut=await pressMan();
  authKeep({token:'t-probe',email:'probe@example.invalid'}); status('probe, before Manage billing with no plan');
  o.manNone=await pressMan();
  authKeep({token:'t-paid',email:'probe@example.invalid'});
  o.manPaid=await authPlanPortal();
  AUTH_API='http://127.0.0.1:1';
  o.manOff=await authPlanPortal();
  AUTH_API=API; authForget();
  /* THE PLAN READ BACK. Nothing wrote CURP.plan from the server, so a person
     who paid read Free. Each session below is an account whose billing says
     one thing; authPlanRead lays it onto the open record. */
  const pl=()=>JSON.parse(JSON.stringify(CURP.plan||null));
  const onDisk=()=>{const r=JSON.parse(localStorage.getItem('source.profiles')||'[]').find(p=>p.id===CURP.id);return r?r.plan:null;};
  const keptPlan=pl();
  o.own=PROFILES.indexOf(CURP)>=0;
  CURP.plan={tier:'free',status:'',granted:0,carried:0,base:null,since:null,until:null}; pSave();
  const as=async tok=>{authKeep({token:tok,email:'probe@example.invalid'}); status('probe, before the plan read');
   const x=await authPlanRead(); return {took:x.took, said:said(), plan:pl(), free:planOf(CURP.plan).k};};
  o.rbPaid=await as('t-paid'); o.rbDisk=onDisk();
  o.rbAgain=await as('t-paid');
  o.rbLate=await as('t-late');
  /* and Billing's State row holds it, not only a line that fades (17 October,
     tests/money.js holds the arithmetic) */
  o.rbLateRow=(function(){var d=document.createElement('div'); d.innerHTML=planSection(meterRead(CURP));
   var r=d.querySelector('#planlate'); return r?d.textContent.replace(/\s+/g,' '):'';})();
  /* and the card then goes through, same period: P3-3, 24 October */
  o.rbFixed=await as('t-paid');
  o.rbEnded=await as('t-ended');
  await as('t-paid'); o.rbNone=await as('t-none');
  await as('t-paid'); o.rbOdd=await as('t-odd');
  o.rbOld=await as('t-probe');
  const real=CURP; CURP=Object.assign({},real); o.rbExample=(await as('t-ended')).took; CURP=real;
  /* the return from Stripe: read once off the address, taken off it, and
     every other parameter kept */
  const back=async(q,tok)=>{CURP.plan={tier:'free',status:'',granted:0,carried:0,base:null,since:null,until:null};
   if(tok)authKeep({token:tok,email:'probe@example.invalid'}); else authForget();
   history.replaceState(null,'',location.pathname+q); status('probe, before the return');
   await authCheck(); return {said:said(), search:location.search, tier:planOf(CURP.plan).k};};
  o.backDone=await back('?dev=1&billing=done','t-paid');
  o.backOut=await back('?billing=done&dev=1',null);
  o.backCancel=await back('?dev=1&billing=cancelled','t-probe');
  /* planWaitWas, not waitWas: this block already holds a waitWas for AUTH_WAIT_MS */
  const triesWas=AUTH_PLAN_TRIES, planWaitWas=AUTH_PLAN_WAIT_MS; AUTH_PLAN_TRIES=1; AUTH_PLAN_WAIT_MS=40;
  o.backWait=await back('?dev=1&billing=done','t-none');
  await wait(400); o.backWaitEnd=said();
  AUTH_PLAN_TRIES=triesWas; AUTH_PLAN_WAIT_MS=planWaitWas;
  history.replaceState(null,'',location.pathname+'?dev=1');
  CURP.plan=keptPlan||{tier:'free',status:'',granted:0,carried:0,base:null,since:null,until:null}; pSave();
  authForget();
  return o;},API);
 await sp.close();
 await new Promise(r=>stub.close(r));
 /* THIS GATE RUNS THE APP FROM A FILE. Golden E3f, closed 15 October: on a
    file page the account routes name the downloaded copy as the reason the
    server did not answer, because a file page's null origin is turned away
    before any answer, whatever the network is doing. The hosted copy keeps
    "Could not reach the server. Check the connection and try again." */
 const reach='This is a downloaded copy, and the server turns a downloaded copy away. Only the copy at atuned.world can make an account or sign in.';
 ok(o.form&&o.noUser,'the Account section carries the sign in form and Create account, and there is no username field');
 ok(o.off[0]===reach&&o.off[1]==='fail','no network on a file page says it is the downloaded copy, and holds, got '+JSON.stringify(o.off));
 ok(o.offAgain&&o.offTyped,'and the form comes back usable, with what was typed still in it');
 ok(o.wrong[0]==='No account matches that email and password.'&&o.wrong[1]==='fail',
  'a wrong password is refused without saying which field was wrong, got '+JSON.stringify(o.wrong));
 ok(o.many[0]==='Too many attempts. Wait fifteen minutes.','the rate limit says the server\'s own words, got '+JSON.stringify(o.many));
 ok(o.slow[0]==='The server did not answer in time. Try again.','a server that never answers is a failure and not a hang, got '+JSON.stringify(o.slow));
 ok(o.badMail[0]==='The email address is not complete.','an address the server would refuse is refused first, got '+JSON.stringify(o.badMail));
 ok(o.shortNew[0]==='A password needs at least 8 characters.','a new password under the server\'s floor is refused first, got '+JSON.stringify(o.shortNew));
 ok(!seen.some(s=>s.email==='probe@example'||s.email==='new@example.invalid'),'and neither of those two was sent');
 ok(o.taken[0]==='An account already uses that email. Log in instead.','a taken email names the way out, got '+JSON.stringify(o.taken));
 ok(o.noSessionYet,'nothing is held after seven refusals');
 /* since 21 November sync is on behind a yes, so a device this account has
    never synced names the switch instead of saying the story cannot come over */
 ok(o.good[0]==='Signed in as probe@example.invalid. Your story stays on this device. To open it on your other devices, turn on Keep my record on my account, under Account.'&&o.good[1]==='ok','a sign in says who, got '+JSON.stringify(o.good));
 ok(/"token":"t-probe"/.test(o.heldAfter)&&/probe@example.invalid/.test(o.heldAfter),'the session is held under its own key, got '+o.heldAfter);
 ok(o.recordSame&&o.exportClean&&o.diskClean,'and never on the record: the profile, its export and the profile store carry no token');
 ok(!o.pwLeak,'no password typed in any attempt reaches storage');
 ok(o.signedRow&&o.secMethod,'signed in, Account shows the email and Sign out, and Security names the method');
 ok(o.check==='ok','the boot check accepts a session the server knows');
 const bearer=seen.filter(s=>s.u==='/v1/me'&&s.auth==='Bearer t-probe');
 ok(bearer.length>0&&bearer[0].origin==='null','the check carries the bearer header, from the origin a downloaded file sends, and the preflight let it through');
 ok(/^Signed out on this browser\./.test(o.outOff[0])&&o.outOffHeld==='','sign out with no network still ends it here, and says the server did not hear, got '+JSON.stringify(o.outOff));
 ok(o.out[0]==='Signed out.'&&o.out[1]==='ok'&&o.outHeld==='','sign out the server confirms, got '+JSON.stringify(o.out));
 ok(seen.some(s=>s.u==='/v1/auth/signout'&&s.auth==='Bearer t-probe'),'and it told the server, with the session');
 ok(o.stale==='ended'&&o.staleHeld===''&&/^Signed out\./.test(o.staleSaid[0])&&o.staleSaid[1]==='fail',
  'a session the server does not know is ended at boot and says so, got '+JSON.stringify(o.staleSaid));
 ok(o.offCheck==='unchecked'&&o.offCheckHeld,'a boot with no network keeps the session, because offline is not signed out');
 ok(o.plan401.took==='ended'&&o.plan401.status===401&&o.plan401Held==='','a definitive 401 during billing refresh ends the session too');
 ok(o.planOffline.took==='unread'&&/t-probe/.test(o.planOfflineHeld),'offline billing refresh does not sign the account out');
 ok(o.lateOut.stale&&/t-replacement/.test(o.lateOutHeld),'an old signout response does not erase the replacement session');
 ok(o.cardFields,'the login card carries email, password, Log in and Create account, and no username');
 ok(o.cardOff&&o.cardOff[0]===reach&&o.cardOff[1]==='fail'&&o.cardStillOpen,
  'the card shows the failure itself, since it covers the status line, and stays open, got '+JSON.stringify(o.cardOff));
 ok(o.resetCarried==='probe@example.invalid'&&o.backCarried==='probe@example.invalid','the email is carried to the reset card and back');
 ok(o.forgot&&o.forgot[0]==='If an account uses that email, a link to set a new password is on its way.',
  'the forgotten password says the server\'s one answer for both cases, got '+JSON.stringify(o.forgot));
 ok(seen.some(x=>x.u==='/v1/auth/forgot'&&x.email==='probe@example.invalid'),'and the request reached the server');
 ok(o.cardWrong&&o.cardWrong[0]==='No account matches that email and password.','the card shows a refusal, got '+JSON.stringify(o.cardWrong));
 ok(o.cardIn&&o.cardInSaid[0]==='Signed in as probe@example.invalid. Your story stays on this device. To open it on your other devices, turn on Keep my record on my account, under Account.'&&/t-probe/.test(o.cardHeld),'a yes closes the card, says who, and holds the session');
 ok(o.bootSkipped,'a person already signed in is not shown the door');
 /* Manage billing used to answer "not built yet. Email support" on every
    press. It goes to /v1/billing/portal now, through ui/auth.js. */
 ok(/^Sign in first\./.test(o.manOut[0])&&o.manOut[1]==='fail'
  &&!seen.some(s=>s.u==='/v1/billing/portal'&&!s.auth),
  'Manage billing signed out answers here, and sends nothing, got '+JSON.stringify(o.manOut));
 ok(o.manNone[0]==='There is no paid plan on this account yet, so there is no billing to manage.'&&o.manNone[1]==='fail',
  'with nothing bought it says the server\'s own reason, got '+JSON.stringify(o.manNone));
 ok(!/not built|email support/i.test(o.manOut[0]+o.manNone[0]),'and neither answer says Manage billing is unbuilt');
 ok(o.manFree&&!o.manFree.button&&!o.manFree.line,
  'P3-4: a record that has never paid is offered no Manage billing, and no line saying what it opens, got '+JSON.stringify(o.manFree));
 ok(seen.some(s=>s.m==='POST'&&s.u==='/v1/billing/portal'&&s.auth==='Bearer t-probe'),
  'the request carries the session and nothing else names the account');
 ok(o.manPaid&&o.manPaid.ok&&o.manPaid.url==='https://billing.stripe.test/1',
  'with a customer on the account it hands back Stripe\'s page to go to, got '+JSON.stringify(o.manPaid));
 ok(o.manOff&&!o.manOff.ok&&o.manOff.say===reach,'and with no network it says so rather than hanging, got '+JSON.stringify(o.manOff));
 /* the plan read back off the account, through ui/auth.js authPlanTake */
 ok(o.own,'the plan walk runs on a real record, one PROFILES holds');
 ok(o.rbPaid.took==='live'&&o.rbPaid.free==='one'&&o.rbPaid.plan.status==='active'&&o.rbPaid.plan.until==='2036-11-01T00:00:00.000Z'
  &&o.rbPaid.said[0]==='Tier one is on this record now.',
  'a paid account lands its tier on the open record and says so after, got '+JSON.stringify(o.rbPaid));
 ok(o.rbDisk&&o.rbDisk.tier==='one'&&o.rbDisk.status==='active','and the record on the disk carries it, got '+JSON.stringify(o.rbDisk));
 ok(o.rbAgain.took==='same'&&o.rbAgain.said[0]==='probe, before the plan read','read again, nothing moves and nothing is said');
 ok(o.rbLate.took==='live'&&o.rbLate.free==='one'&&/did not go through/.test(o.rbLate.said[0])&&o.rbLate.said[1]==='fail',
  'past due keeps the tier and holds a line about the card, got '+JSON.stringify(o.rbLate.said));
 ok(/State\s*the card did not go through/.test(o.rbLateRow)&&/Everything you have opened still runs\. New patterns wait until the card does/.test(o.rbLateRow),
  'and Billing\'s State row says the card did not go through, what still runs and what waits, for as long as it is so, got '+JSON.stringify(o.rbLateRow.slice(0,240)));
 /* P3-3, 24 October: the read that found the card paid said nothing, though it
    is the read that opens the month's new patterns */
 ok(o.rbFixed&&o.rbFixed.took==='live'&&o.rbFixed.plan.status==='active'
  &&o.rbFixed.said[0]==='The card for Tier one went through. This month\'s new patterns are open.'&&o.rbFixed.said[1]!=='fail',
  'P3-3: and when the card goes through, that read says so, and that the month\'s new patterns are open, got '+JSON.stringify(o.rbFixed&&o.rbFixed.said));
 ok(o.rbEnded.free==='free'&&o.rbEnded.plan.tier==='one'&&o.rbEnded.plan.status==='canceled'
  &&o.rbEnded.said[0]==='Tier one has ended, so this record reads Free now.'&&o.rbEnded.said[1]==='fail',
  'a cancelled plan reads free, keeps which tier ended, and says so on a held line, got '+JSON.stringify(o.rbEnded.said));
 ok(o.rbNone.free==='free'&&o.rbNone.said[0]==='The account signed in has no paid plan, so this record reads Free now.',
  'an account with no paid plan never overwrites a paid record without saying so, got '+JSON.stringify(o.rbNone.said));
 ok(o.rbOdd.took==='refused'&&o.rbOdd.free==='one'&&/does not know, five/.test(o.rbOdd.said[0]),
  'a tier this build does not know is refused and nothing moves, got '+JSON.stringify(o.rbOdd));
 ok(o.rbOld.took==='silent'&&o.rbOld.free==='one','a server that sends no billing at all changes nothing');
 ok(o.rbExample==='not a record','a worked example is never written');
 ok(o.backDone.tier==='one'&&o.backDone.said[0]==='Tier one is on this record now.'&&o.backDone.search==='?dev=1',
  'back from Stripe the plan lands and ?billing= comes off the address, keeping ?dev=1, got '+JSON.stringify(o.backDone));
 ok(/^Payment finished\. Log in from Account/.test(o.backOut.said[0])&&o.backOut.search==='?dev=1',
  'back from Stripe with no session held says where the plan is, got '+JSON.stringify(o.backOut));
 ok(o.backCancel.said[0]==='Checkout was closed before paying, so nothing was charged.','a closed checkout says nothing was charged');
 ok(o.backWait.said[0]==='Payment finished. Waiting for Stripe to confirm it.'
  &&/^Stripe has not confirmed the payment yet\./.test(o.backWaitEnd[0])&&o.backWaitEnd[1]==='fail',
  'a payment Stripe has not confirmed yet is waited on, and the end of the wait is said, got '+JSON.stringify([o.backWait.said,o.backWaitEnd]));
 ok(spErr.length===0,'no page errors across the whole walk: '+spErr.join(' | '));}

console.log('\n=== the profiles on this device, by name (JZ) ===');
/* His words: "if I enter my profile, it saves my data. Under Lance. And I can
   delete or retrieve it." Walked through the controls a person presses, and
   read back off localStorage, because a list on screen that the disk does not
   hold is the lie rule three names. The last row is the mirror: a worked
   example and back must bring the retrieved profile's field, not the one the
   boot filled PEOPLE[0] from. */
{
 const pp=await browser.newPage({viewport:{width:1600,height:1000}});
 pp.on('dialog',d=>d.accept());
 await pp.goto(FILE,{waitUntil:'load'}); await booted(pp);
 const o=await pp.evaluate(async()=>{
  const o={}, disk=()=>JSON.parse(localStorage.getItem('source.profiles')||'[]').map(p=>p.name);
  const said=()=>(document.getElementById('status')||{}).textContent||'';
  const $q=s=>document.querySelector(s);
  loadP(0); S.charge.Fear=5; saveYou(); persistNow();
  ACC_OPEN='profiles'; setTab(TAB.SETTINGS); render();
  o.form=!!($q('#acpnm')&&$q('#acpsave')&&$q('#acpnew')&&$q('#acpstart'));
  if(!o.form)return o;
  const b=$q('#acpsave').getBoundingClientRect(); o.tap=Math.min(b.width,b.height);
  $q('#acpnm').value='Lance'; $q('#acpsave').click();
  o.saved=CURP.name; o.disk1=disk(); o.said1=said();
  $q('#acpnew').value='Sarah'; $q('#acpstart').click();
  o.cur2=CURP.name; o.fear2=S.charge.Fear; o.disk2=disk();
  $q('#acpnew').value=' LANCE '; $q('#acpstart').click();
  o.dup=said(); o.dupKind=document.getElementById('status').getAttribute('data-kind'); o.disk3=disk();
  const dupId=profList().find(x=>x.name==='LANCE'&&x.cur).id;
  const sarahId=profList().find(x=>x.name==='Sarah').id;
  renderAccount();
  const dupBtn=$q('[data-pfd="'+dupId+'"]');
  o.dupBtnFound=!!dupBtn; if(dupBtn)dupBtn.click();
  o.disk3b=disk();
  /* deleting the open LANCE moves CURP to whichever profile is first on the
     list, Lance, so Sarah is reopened here to put this run back exactly
     where it was before the repeated-name excursion above. */
  profOpen(sarahId); renderAccount();
  const L=profList().find(x=>x.name==='Lance'), Sa=profList().find(x=>x.name==='Sarah');
  $q('[data-pfo="'+L.id+'"]').click();
  o.cur4=CURP.name; o.fear4=S.charge.Fear;
  $q('[data-pfd="'+Sa.id+'"]').click();
  o.disk5=disk(); o.cur5=CURP.name;
  loadP(PERSON('Gordon')); toYou();
  o.cur6=CURP.name; o.fear6=S.charge.Fear;
  return o;});
 await pp.close();
 ok(o.form,'the Profiles section carries a name to save and a name to start');
 ok(o.tap>=44,'and its buttons are a finger wide, got '+o.tap);
 ok(o.saved==='Lance'&&JSON.stringify(o.disk1)==='["Lance"]','a name saves the open profile under it, on the disk: '+JSON.stringify(o.disk1));
 ok(o.said1==='Saved as Lance.','and says so, got "'+o.said1+'"');
 ok(o.cur2==='Sarah'&&o.fear2===0&&JSON.stringify(o.disk2)==='["Lance","Sarah"]',
  'a new profile opens blank and both are on the disk: '+JSON.stringify(o.disk2));
 ok(/is open. It starts blank/.test(o.dup)&&JSON.stringify(o.disk3.slice().sort())===JSON.stringify(['LANCE','Lance','Sarah'].sort()),
  'a repeated name, any case, opens a distinct third profile rather than being refused: "'+o.dup+'", got '+JSON.stringify(o.disk3));
 ok(o.dupBtnFound&&JSON.stringify(o.disk3b.slice().sort())===JSON.stringify(['Lance','Sarah'].sort()),
  'and it can be deleted like any other, leaving Lance and Sarah: '+JSON.stringify(o.disk3b));
 ok(o.cur4==='Lance'&&o.fear4===5,'Lance is retrieved with his own field, got '+o.cur4+' at '+o.fear4);
 ok(JSON.stringify(o.disk5)==='["Lance"]'&&o.cur5==='Lance','Sarah is deleted from the disk and Lance stays open');
 ok(o.cur6==='Lance'&&o.fear6===5,'a worked example and back returns to Lance and his field, got '+o.cur6+' at '+o.fear6);}

console.log('\n=== the plan, and the seam that now goes somewhere ===');
/* Stripe is a network and this file has none. The panel reads the plan off
   the record and calls one host function. Round NW ("build the paywall
   infrastructure") bound that function for real, in ui/ui.js next to
   bindStore, so a booted build now carries a PLAN_HOST that is not null,
   and o.boundAtBoot is the assertion that proves it rather than claiming it.
   The null-host path, rule three's "says so rather than opening a dead
   page", still has to work for a function this file cannot make the real
   server throw on demand, so it is tested here by unbinding on purpose
   first, not by trusting the build never binds anything. */
const plan=await page.evaluate(()=>{
 const o={}, txt=()=>(document.getElementById('sheet').textContent||'').replace(/\s+/g,' ');
 /* EXPLICITLY THE PERSON'S OWN RECORD, NOT WHATEVER WAS LEFT LOADED.
    Earlier blocks on this same page (the Intake page, the profile menu, the
    avatar, the compass) all end on a worked example (Gordon), and none of
    them had reason to switch back: nothing in this file promised the next
    block a free record, this one just happened to follow one that left the
    own profile loaded. Round PS, 2 October, gave every worked example tier
    four sight (ui/personas.js, loadP), so CURP.plan on a leftover example is
    no longer free by default and this assertion started failing on the
    example's own tier rather than on the person's, which is a defect in the
    test's precondition and not in the plan. loadP(0) states the precondition
    this block has always needed rather than borrowing it by accident.

    AND A FRESH GIFT, NOT WHATEVER THE OWN RECORD HAD ALREADY OPENED. "You" is
    one object PROF_BY keeps for the whole of this file's run, so every
    earlier block that touched the person's own record (there are dozens)
    left its mark on CURP.meter.unique, and "100 patterns left of the 100 you
    were given" is a claim about a gift nothing has drawn on yet. Before this
    block stated its own precondition it borrowed whichever profile loadP had
    last loaded, which was never this one, so the claim happened to hold by
    accident the same way the free tier did. Reset here rather than asserting
    a number this run cannot promise. */
 loadP(0);
 CURP.meter={lines:0,unique:[],firsts:[],first:null,last:null,giftAt:null,relLines:0,truthLines:0};
 const kept=CURP.plan?JSON.parse(JSON.stringify(CURP.plan)):null;
 const keptU=CURP.meter.unique.slice();
 o.boundAtBoot=(typeof PLAN_HOST==='function');
 profileSheet(); o.free=txt();
 CURP.plan={tier:'two',status:'active',granted:800,carried:0,base:100,
  since:'2036-09-01T00:00:00Z',until:'2036-10-01T00:00:00Z'};
 CURP.meter.unique=new Array(320).fill(0).map((_,i)=>'a'+i);
 profileSheet(); o.two=txt();
 /* a cancelled record must not read as the tier written on it */
 CURP.plan.status='canceled'; profileSheet(); o.dead=txt();
 CURP.plan.status='active';
 /* unbound on purpose: the control still reports rather than pretending
    when there is truly nothing on the other end of the seam */
 bindPlan(null);
 document.getElementById('planman').click();
 o.status=(document.getElementById('status').textContent||'').trim();
 o.kind=document.getElementById('status').getAttribute('data-kind');
 /* and once a host is bound it is called, with no key anywhere near this file */
 let called=null;
 bindPlan(function(what,tier){called={what:what,tier:tier};});
 profileSheet();
 document.getElementById('planup').click();
 o.called=called;
 bindPlan(null);
 CURP.plan=kept; CURP.meter.unique=keptU;
 sheetShut();
 return o;});
ok(plan.boundAtBoot,'a booted build binds PLAN_HOST for real rather than leaving it null (round NW)');
ok(/On\s*Free/.test(plan.free),'a record with no plan reads free');
ok(/100 patterns left of the 100 you were given/.test(plan.free),
 'and is inside the gift, with both halves of the number said');
ok(/400 of new ground a month/.test(plan.free),
 'the step up states its own figure rather than subtracting a week from a month');
ok(/On\s*Tier two/.test(plan.two)&&/580 of 800 left this month/.test(plan.two),
 'a live tier reads its own grant and what is left of it');
/* SIGHT BY TIER, ruled 1 October, reversing "sight is not for sale". The
   sheet says what this plan shows, off SIGHT, and so it is the table's own
   sentence for tier two: saboteurs and complexes. */
/* and since 5 December (c7e0dec, Avatar Stage 3a) the torus is a tier two
   layer in SIGHT, so the table's own sentence names it too */
ok(/You can see\s*your own reading, with saboteurs, complexes and the torus/.test(plan.two),
 'a tier two sheet says what tier two shows: your own reading, with saboteurs, complexes and the torus');
ok(!/You can see\s*everything/.test(plan.two)&&!/You can see\s*everything/.test(plan.free),
 'and nothing says everything, which was true only while sight was not for sale');
ok(/You can see\s*your own reading, without what is running it/.test(plan.free),
 'a free sheet says it shows the reading without what is running it');
ok(/On every tier including free/.test(plan.two),
 'and the panel names what is on every tier');
/* TWO MONTHS FREE IS OUT, on the owner's ruling, and this assertion is the
   reason it survived: it pinned the sentence "twelve months for the price of
   10" to the screen, so a ruling made in the design records could not reach
   the product without the gate refusing it.

   It asserts the rule now rather than the number. The annual line never
   offers months it is not giving away, and it always says the allowance is
   monthly, which is true at any price. */
ok(!/price of/.test(plan.two),
 'the annual line does not offer free months while none are ruled');
/* and a monthly record hears nothing about a year at all. This line pinned
   "allowance still arrives monthly" on tier two, which was the tail of "Paid
   for the year.", printed to a monthly payer. Monthly only is ruled. */
ok(!/Paid for the year|for the year|allowance still arrives monthly/.test(plan.two),
 'a monthly subscriber is not told they paid for the year');
ok(/On\s*Free/.test(plan.dead),
 'a cancelled record reads free however high the tier written on it');
/* "RERUNNING ANYTHING ALREADY OPEN COSTS NOTHING, ALWAYS" CAME OFF, round NW,
   22.K17 in PRIORITY.md. This gate used to pin that sentence to the screen
   with the comment "the one thing that is always true is always said",
   which was itself the thing not checked: meterNext only ever returns an
   unopened line, so a rerun spends the same allowance as new ground, or
   plans nothing once an address is fully open. Measured directly against
   meterPlan before this line changed. The rerun route is real now (the
   Lines pair on the release panel, gated below under 22.K17), and the
   sheet says it once already through PLAN_ALWAYS, so this second wording
   stays off. The gate asserts the claim is gone rather than present, the
   same way CO-25 asserts "two months free" stays off. */
ok(!/Rerunning anything already open costs nothing/.test(plan.two),
 'the plan sheet no longer claims a free rerun the product does not do');
ok(/no customer number/.test(plan.two),'and the record says what it does not hold');
ok(/not connected yet/.test(plan.status)&&plan.kind==='fail',
 'with nothing bound the control says so rather than opening a dead page');
/* ONE PLAN, ONE CHARGE. This asserted checkout, with tier three, from a live
   tier two record, which is the press that opened a second subscription and
   billed both. A live plan is moved on the portal; free still reaches
   checkout with its tier, asserted on the tiers below. */
ok(plan.called&&plan.called.what==='portal'&&plan.called.tier===null,
 'and once a host is bound, Move to on a live plan opens the portal and never a second checkout, got '
 +JSON.stringify(plan.called));
/* THE PROMISE. No key, no customer id, no card field anywhere in the build. */
const leak=await page.evaluate(()=>{
 /* the embedded typeface is forty eight kilobytes of base64 and base64 is
    every three letter sequence there is, so it comes out before the scan.
    Scanning it found cvc inside the font and reported a card field. */
 const src=document.documentElement.innerHTML
  .replace(/data:font\/woff2;base64,[A-Za-z0-9+/=]+/g,'data:font');
 const bad=[];
 [/sk_live/,/sk_test/,/pk_live/,/\bcus_[A-Za-z0-9]/,/\bsub_[A-Za-z0-9]/,
  /card\s*number/i,/cardnumber/i,/cvc/i].forEach(function(re){
   if(re.test(src))bad.push(String(re));});
 return bad;});
ok(leak.length===0,'no key, customer id or card field is anywhere in the build: '+leak.join(', '));

console.log('\n=== the tiers, side by side, under Billing (round NZ) ===');
/* ui/plans.js. One row per tier, the same on every tier said once across the
   top, a press on every rung above the one in force, and every press through
   the same planOpen the "Move to" button uses. Asserted on the rendered
   Billing section rather than on the function's string, because the route a
   person takes is setTab and a section press. */
const tiers=await page.evaluate(async()=>{
 const o={}, kept=CURP.plan?JSON.parse(JSON.stringify(CURP.plan)):null;
 const keptU=CURP.meter.unique.slice(), keptHost=PLAN_HOST;
 loadP(0);
 CURP.plan={tier:'free',status:'',granted:0,carried:0,base:null,since:null,until:null};
 ACC_OPEN='billing'; setTab(TAB.SETTINGS); renderAccount();
 await new Promise(r=>setTimeout(r,80));
 let g=document.getElementById('plantiers');
 o.there=!!g;
 o.rows=g?[...g.querySelectorAll('.pt-row')].map(r=>r.querySelector('.pt-nm').textContent):[];
 o.now=g?[...g.querySelectorAll('.pt-row.on .pt-nm')].map(e=>e.textContent):[];
 o.presses=g?[...g.querySelectorAll('[data-ptier]')].map(b=>b.getAttribute('data-ptier')):[];
 o.text=g?g.textContent.replace(/\s+/g,' '):'';
 o.same=g?(g.querySelector('.pt-same')||{}).textContent||'':'';
 /* SYMBOL FIRST, 16 November: what every tier carries is a row of marks, each
    holding its PLAN_ALWAYS phrase as its tooltip's title and its meaning as the
    tooltip's body, so the phrase is read off the carriers and not the text */
 o.sameTips=g?[...g.querySelectorAll('.pt-same [data-tip]')].map(e=>({t:e.getAttribute('data-tip-t'),b:e.getAttribute('data-tip'),
  tab:e.getAttribute('tabindex'),h:e.getBoundingClientRect().height})):[];
 o.same+=' '+o.sameTips.map(x=>x.t).join(', ');
 o.alwaysN=PLAN_ALWAYS.length;
 /* rows by identity, data-pt, round RB: a closed rung carries no button, so
    finding a row by its press found nothing for tier four */
 o.rowSees={}; o.rowGo={}; if(g)[...g.querySelectorAll('.pt-row')].forEach(r=>{
  const k=r.getAttribute('data-pt');
  o.rowSees[k]=(r.querySelector('.pt-sees')||{}).textContent||'';
  o.rowGo[k]=((r.querySelector('.pt-go')||{}).textContent||'').trim();
  if(k==='four')o.rowLine4=(r.querySelector('.pt-d')||{}).textContent||'';});
 o.closed4=(PLAN_BY.four.built===false);
 /* "Your plan" above keeps its state and Manage billing, and drops what the
    tiers below now carry, so nothing is said twice on one pane */
 const pane=document.querySelector('#settings .ac-pane');
 o.paneText=pane?pane.textContent.replace(/\s+/g,' '):'';
 /* scoped to the pane: the profile sheet the group above opened keeps its own
    #planup in the closed sheet, and a document lookup found that one */
 o.planup=!!(pane&&pane.querySelector('#planup'));
 o.planman=!!(pane&&pane.querySelector('#planman'));
 o.foot=((g&&g.querySelector('.ac-gf'))||{}).textContent||'';
 /* P2-1, 24 October: checkout is closed in this build, so no rung carries a
    press and each says the paywall's own word where its press sat. The rest of
    this block opens the paywall's harness seam (PW_PAY_SEAM, ui/paywall.js),
    which is what tests/paywall.js measures the open sheet with, so the presses
    are held as they will be the day paying opens. Closed again at the end. */
 o.closedPay=(typeof pwPayOpen==='function')&&pwPayOpen();
 o.pressesClosed=o.presses.slice();
 o.goClosed={one:o.rowGo.one,two:o.rowGo.two,three:o.rowGo.three};
 PW_PAY_SEAM=true; renderAccount();
 g=document.getElementById('plantiers');
 o.presses=[...g.querySelectorAll('[data-ptier]')].map(b=>b.getAttribute('data-ptier'));
 o.footOpen=(g.querySelector('.ac-gf')||{}).textContent||'';
 /* a press goes through the seam with the tier on the button */
 let called=null;
 bindPlan(function(what,tier){called={what:what,tier:tier};});
 const b2=g&&g.querySelector('[data-ptier="two"]'); if(b2)b2.click();
 o.called=called;
 /* the bars: tier four's ground equals tier three's, so the bars match */
 const w=k=>{const r=g.querySelector('.pt-row[data-pt="'+k+'"]');
  return r?r.querySelector('.pt-bar i').style.width:'';};
 o.bar3=w('three'); o.bar4=w('four');
 /* on tier two, the rows below carry no press */
 CURP.plan={tier:'two',status:'active',granted:800,carried:0,base:100,since:null,until:null};
 renderAccount();
 const g2=document.getElementById('plantiers');
 o.planman2=!!document.querySelector('#settings .ac-pane #planman');
 o.foot2=(g2.querySelector('.ac-gf')||{}).textContent||'';
 o.presses2=[...g2.querySelectorAll('[data-ptier]')].map(b=>b.getAttribute('data-ptier'));
 o.now2=[...g2.querySelectorAll('.pt-row.on .pt-nm')].map(e=>e.textContent);
 /* a press on a live plan goes to the portal, never a second checkout */
 called=null;
 const b3=g2.querySelector('[data-ptier="three"]'); if(b3)b3.click();
 o.called2=called;
 /* and past_due is still live, so it goes the same way */
 CURP.plan.status='past_due'; renderAccount();
 called=null;
 const b3d=document.querySelector('#plantiers [data-ptier="three"]'); if(b3d)b3d.click();
 o.calledDue=called;
 /* an ended plan is free again, so a press is a checkout */
 CURP.plan.status='canceled'; renderAccount();
 o.planmanEnded=!!document.querySelector('#settings .ac-pane #planman');
 called=null;
 const b3c=document.querySelector('#plantiers [data-ptier="three"]'); if(b3c)b3c.click();
 o.calledEnded=called;
 /* A CLOSED TIER IS REFUSED AT THE DOOR, round RB, even by a caller that
    forgot to ask: the host is never reached and the status line says why */
 called=null;
 planOpen('checkout','four');
 o.called4=called;
 o.status4=(document.getElementById('status').textContent||'').trim();
 /* and a tier three person is offered no Move to tier four on the sheet */
 CURP.plan={tier:'three',status:'active',granted:1200,carried:0,base:100,since:null,until:null};
 profileSheet(); o.sheet3up=!!document.querySelector('#sheet #planup'); sheetShut();
 /* every control on the surface meets the touch floor */
 o.small=[...g2.querySelectorAll('button')].filter(b=>{const r=b.getBoundingClientRect();
  return r.width>0&&r.height<44;}).length;
 bindPlan(keptHost);
 PW_PAY_SEAM=false;
 CURP.plan=kept; CURP.meter.unique=keptU; ACC_OPEN='account';
 return o;});
ok(tiers.there,'Billing carries the tiers group');
/* the top rung is named Practitioner since 17 October, keyed four still */
ok(JSON.stringify(tiers.rows)===JSON.stringify(['Free','Tier one','Tier two','Tier three','Practitioner']),
 'one row per tier, in ladder order, the gift left out: '+JSON.stringify(tiers.rows));
ok(JSON.stringify(tiers.now)==='["Free"]','the tier in force is marked, and only it: '+JSON.stringify(tiers.now));
/* P2-1 CLOSED STATE IS GONE, 16 November, 26a409e7, "Open checkout, per
   Lance's direct instruction." Billing still reads the paywall's answer to
   whether paying is open (pwPayOpen), but pwPayOpen() can no longer answer
   false: planCheckoutOpen() (engine/plan.js) is a hardcoded true, which
   pwPayOpen() (ui/paywall.js) ORs ahead of the harness seam this test
   forces open two lines below. The three assertions that measured the
   closed state before the seam was forced (no Move to at all, each rung
   reading "Opens soon", the foot staying silent about charging) are
   dropped, since tiers.closedPay/pressesClosed/goClosed/foot can no
   longer read that way on a real build. tiers.foot/footOpen now measure
   the same open state twice; kept rather than reworked, since the open
   assertion right below still needs footOpen's real value. */
ok(tiers.presses.join()===(tiers.closed4?'one,two,three':'one,two,three,four'),
 'once paying opens (the paywall\'s seam), from free every paid tier that can be bought has a press: '+tiers.presses.join());
/* TIER FOUR IS CLOSED UNTIL BUILT, round PK, enforced round RB */
if(tiers.closed4){
 ok(tiers.rowGo.four==='Opens with the lead suite','the closed rung says "Opens with the lead suite" where the press was: '+JSON.stringify(tiers.rowGo.four));
 ok(/Not open yet/.test(tiers.rowLine4||'')&&/None of it is built/.test(tiers.rowLine4||''),
  'and its line says it is not open and the suite is not built: '+JSON.stringify(tiers.rowLine4));
 ok(tiers.called4===null,'a checkout for tier four never reaches the billing host: '+JSON.stringify(tiers.called4));
 ok(/Practitioner is not open yet/.test(tiers.status4)&&/Nothing was charged/.test(tiers.status4),
  'and the status line says so, by name: '+JSON.stringify(tiers.status4));
 ok(!tiers.sheet3up,'a person on tier three is offered no Move to Practitioner on the plan sheet');
}
ok(tiers.called&&tiers.called.what==='checkout'&&tiers.called.tier==='two',
 'a press goes through planOpen to the same seam as Move to, with its own tier: '+JSON.stringify(tiers.called));
ok(/On every tier, free included/.test(tiers.same)&&/your 108 somatic addresses and 4 field anchors/i.test(tiers.same)&&/rerunning anything already open/i.test(tiers.same),
 'what every tier gets is said once, across the top, from PLAN_ALWAYS');
ok(tiers.sameTips.length>=tiers.alwaysN+2&&tiers.sameTips.every(x=>x.b&&x.t&&x.b.toLowerCase()!==x.t.toLowerCase()&&x.tab==='0'&&x.h>=44),
 'and each mark carries a meaning a tap reaches: focusable, at least 44 tall, a meaning on every one and never its own name again: '
 +JSON.stringify(tiers.sameTips.filter(x=>!(x.b&&x.tab==='0'&&x.h>=44))));
ok(!/the whole reading/i.test(tiers.same+tiers.text),
 'and the whole reading is not on every tier any more, so no row says it');
ok(/400 patterns a month/.test(tiers.text)&&/1,200 patterns a month/.test(tiers.text)&&/100 a week/.test(tiers.text)&&/10 patterns a week/.test(tiers.text),
 'each row states its own grant in its own period');
/* THE LADDER IS 12, 29, 59, 99, stated by the owner on 1 October and
   superseding DECISIONS.md line 1095 (12, 24, 36, 99). These lines held
   tiers one to three at "shown at checkout", then for one round asserted 24
   and 36, so they assert his four figures and the absence of the superseded
   two, not the absence of a price. */
ok(/12 dollars a month/.test(tiers.text)&&/29 dollars a month/.test(tiers.text)
 &&/59 dollars a month/.test(tiers.text)&&/99 dollars a month/.test(tiers.text),
 'every paid tier carries its stated price, 12, 29, 59 and 99');
ok(!/\b(24|36) dollars/.test(tiers.text)&&!/shown at checkout/.test(tiers.text),
 'the superseded 24 and 36 are nowhere, and no row is left unpriced');
/* one dollar a pattern is the internal unit and is never published, and the
   flat rate the ladder was chosen for is not printed either */
ok(!/(dollars?|cents?)\s+(a|per|each)\s+pattern/i.test(tiers.text),
 'no price is put against a single pattern');
ok(tiers.bar3&&tiers.bar3===tiers.bar4,'tier four draws the same ground as tier three, '+tiers.bar3+' and '+tiers.bar4);
/* NO SALES TROPES, and nothing counts down. The word sight is not printed: the
   owner did not know what it meant, so a customer would not. "Unlock" came
   off this list on 1 October: the ruling is his own, "where to go to unlock
   it", and the lock's description and the tiers page both say what a tier
   unlocks. What stays out is the pressure: no badge, no countdown, no struck
   saving, and nothing that says a locked tier is a lower person. */
ok(!/\bsight\b/i.test(tiers.text),'the tiers say what each tier shows in plain words, never "sight"');
ok(!/most popular|recommended|best value|limited|only \d+ left|save \d+|ends in/i.test(tiers.text),
 'no badge, no countdown, no struck saving');
ok(!/\b(level|rank|better|worse|behind|lower|beginner|advanced|mastery)\b/i.test(tiers.text),
 'and no tier is a level of the person: the view is part of a tier, the payment is not mastery');
/* WHICH TIER THE PERSON HAS, AND WHAT EVERY OTHER TIER UNLOCKS TO SEE, the two
   things the owner asked the upgrades page for on 1 October. */
ok(/Your tier\s*Free/.test(tiers.text)&&/You see your own reading, without what is running it/.test(tiers.text),
 'the page says first which tier the person has and what it shows: '+tiers.text.slice(0,260));
/* since 5 December (c7e0dec, Avatar Stage 3a) SIGHT carries the torus on
   tier two, the auric field on tier three and the energy body on tier four,
   so tier four unlocks a layer of its own rather than repeating the tier below */
ok(/Unlocks saboteurs\.$/.test(tiers.rowSees.one||'')&&/Unlocks complexes and the torus\.$/.test(tiers.rowSees.two||'')
 &&/Unlocks hyper complexes, super complexes, the registers and the auric field\.$/.test(tiers.rowSees.three||'')
 &&/Unlocks the energy body\.$/.test(tiers.rowSees.four||''),
 'every other tier says what it unlocks to see, off the table: '+JSON.stringify(tiers.rowSees));
ok(/Does not show saboteurs, complexes, hyper complexes and super complexes/.test(tiers.rowSees.free||''),
 'and free says what it leaves out');
ok(!/kundalini/i.test(tiers.text),'the Kundalini has no surface yet, so no tier is sold on it');
ok(/Locked: saboteurs, unlocked on tier one and above/.test(tiers.text),
 'a free person is told what is locked and which tier opens each, in the lock\'s own words');
/* P3-4, 24 October: Manage billing only for a record that names a paid tier,
   live or ended (planNamesPaid, engine/plan.js). On the free record above it
   could only have been refused. */
ok(!tiers.planman&&!/Manage billing/.test(tiers.paneText),
 'P3-4: a free record\'s Your plan carries no Manage billing, and nothing on the pane points at one');
ok(tiers.planman2&&tiers.planmanEnded,
 'P3-4: a record that names a paid tier, live or ended, keeps Manage billing above the tiers, '+JSON.stringify([tiers.planman2,tiers.planmanEnded]));
ok(!/Manage billing above/.test(tiers.foot)&&/Manage billing above/.test(tiers.foot2),
 'P3-4: and the foot points at Manage billing only where it is above it, '+JSON.stringify([tiers.foot,tiers.foot2]));
ok(!tiers.planup,'and drops its own Move to, because the tiers below carry every press');
ok((tiers.paneText.match(/On every tier/g)||[]).length===1,
 'what is on every tier is said once on the pane, not twice');
ok(tiers.presses2.join()===(tiers.closed4?'three':'three,four'),'on tier two only the buyable rungs above are offered: '+tiers.presses2.join());
ok(JSON.stringify(tiers.now2)==='["Tier two"]','and tier two is the one marked');
ok(tiers.called2&&tiers.called2.what==='portal'&&tiers.called2.tier===null,
 'on a live plan a press opens the portal, never a second checkout: '+JSON.stringify(tiers.called2));
ok(tiers.calledDue&&tiers.calledDue.what==='portal',
 'past_due is still live, so it opens the portal too: '+JSON.stringify(tiers.calledDue));
ok(tiers.calledEnded&&tiers.calledEnded.what==='checkout'&&tiers.calledEnded.tier==='three',
 'an ended plan reads free, so a press is a checkout with its tier: '+JSON.stringify(tiers.calledEnded));
ok(tiers.small===0,'every control on the tiers meets the 44 pixel floor, '+tiers.small+' under it');

/* ============================================================
   THE ATOM LAYER IS REACHABLE, AND IT DRAWS WHERE THE STORIES ARE

   Three things had to be true at once and two of them were false when this
   was first written, both silently.

   The threshold sat at 5.20 and the zoom ceiling was 5, so the deepest layer
   in the product could not be reached by any gesture. Every function in it
   measured correctly and none of them ever ran.

   And it was gated on the carrying floor. A story spreads its weight across
   up to four addresses per seat and applyStory scales what lands by a third,
   so two committed entries leave every touched address reading between 1.2
   and 2.8 against a floor of 4. The layer was invisible in exactly the case
   it exists for.

   So the gate zooms with the wheel rather than by assignment, which is the
   only path that reframes, and it asserts the atoms are there after a story
   that leaves nothing above the floor.
   ============================================================ */
{
 console.log('\n=== the atom, past the fetters ===');
 const pa=await browser.newPage({viewport:{width:1600,height:1000}});
 await pa.goto(FILE,{waitUntil:'load'}); await booted(pa);
 await pa.waitForTimeout(900);
 const tabs=await pa.$$eval('.tabtop',a=>a.map(x=>x.textContent.trim()));
 const go=async nm=>{await pa.$$eval('.tabtop',(a,i)=>a[i].click(),
   tabs.findIndex(t=>new RegExp(nm,'i').test(t))); await pa.waitForTimeout(600);};
 /* the journal page's door reads Journal since 27 November (Discover from
    23 October until the split); it briefly read Reflect from 4 December,
    OVERRIDDEN 5 December back to Journal, for the view that carries Commit:
    Story, the other door on 0, is conversation only */
 await go('Journal');
 /* voice only now, round of 29 October: srcTurnCommit is the one door */
 await pa.evaluate(()=>{srcTurnCommit('I was humiliated in the meeting and I said nothing. '
   +'My chest went tight and I felt ashamed the rest of the day.');});
 await pa.waitForTimeout(450);
 await pa.evaluate(()=>{const e=document.getElementById('stapply');if(e)e.click();});
 await pa.waitForTimeout(700);
 const ents=await pa.evaluate(()=>((window.CURP&&CURP.story&&CURP.story.entries)||[]).length);
 ok(ents===1,'the story committed, entries '+ents);
 const idx=await pa.evaluate(()=>Object.keys(atomIndex()||{}).length);
 ok(idx>0,'re-reading the entry gives back its imprints, '+idx+' addresses');
 /* AND NONE OF THEM IS ABOVE THE CARRYING FLOOR, which is the whole point.
    Read from sq and not from disp: disp is the eased display value and it
    does not exist until the wheel has drawn a frame, so asking for it from
    the Story tab throws on undefined.toFixed. The probe, not the product. */
 const below=await pa.evaluate(()=>Object.keys(atomIndex()||{})
   .every(k=>{const n=BY[+k];return n&&n.sq<4;}));
 ok(below,'and they sit under the carrying floor, where the old gate hid them');

 await go('Field');
 const box=await (await pa.$('#cv')).boundingBox();
 /* THROUGH THE GESTURE, AND ON THE RING.

    Setting S.zoom and calling render leaves U at the old magnification,
    because only setZoom reframes, so a probe that assigns it is testing a
    state the product never enters.

    And the anchor matters. Zoom is pointer anchored: whatever is under the
    pointer stays under it. Zooming from the middle of the canvas magnifies
    about the centre and pushes the whole shell out of the box, which is
    correct and is not what anybody does. A person zooming into an address
    puts the pointer on that address first. */
 /* and on an address the story actually landed on. At this magnification the
    visible slice of the ring is narrow, so zooming onto an arbitrary address
    keeps that address and pushes the seven that have atoms out of the box.
    Which is the instrument working: a person zooms into the thing they came
    to look at. */
 /* ONE ANCHOR IS NOT ENOUGH, BECAUSE NOT EVERY ANCHOR LEAVES AN ATOM REACHABLE.

    Zoom is pointer anchored, so at this magnification the ring is far larger
    than the canvas and most atoms fall outside it. Which ones survive depends
    entirely on which address was under the pointer. On top of that the
    identification readout floats over the lower right of the stage at 44px,
    and a nine pixel atom underneath it is drawn, is resolved correctly by
    hitTest, and cannot be hovered at all: elementFromPoint returns the button
    and the canvas never sees the pointer.

    Both were invisible while several atoms landed inside the canvas, because
    one of them was always in the clear. A separate fix stopped a blank profile
    carrying twenty one invented law scores, the field moved a few points, and
    a single anchor left exactly one atom on screen, underneath the button.

    A person who cannot reach a thing tries another one, so this does too. It
    walks the addresses the story landed on and uses the first anchor that
    leaves an atom the canvas actually owns. It fails only if no address in the
    whole story yields a reachable atom, which is the real assertion rather
    than a geometry coincidence. The overlap is recorded as a finding. */
 const anchors=await pa.evaluate(()=>{
   const want=Object.keys(atomIndex()||{}).map(Number);
   return HIT.filter(x=>x.k==='node'&&want.indexOf(x.n.i)>=0)
    .map(function(h){var a=(h.a0+h.a1)/2,r=(h.r0+h.r1)/2;
      return {x:CX+Math.cos(a)*r,y:CY+Math.sin(a)*r};});});
 ok(anchors.length>0,'there is an address with a story on it to zoom into');
 /* AND THE MAGNIFICATION IS NOT A CONSTANT EITHER.

    Sixteen notches was tuned to a canvas 725 high. The Field top row was split
    into two strips on the owner's ruling, the canvas gained 26 pixels, and at
    sixteen notches the whole atom cluster now lands at x 701 to 784 against a
    canvas 664 wide: past the right edge, at every anchor. The gate read that
    as no atom to hover.

    Measured at twelve notches on the same build: two atoms inside the canvas
    and elementFromPoint returns the canvas, so they are reachable and the
    product is fine. The comment above claimed walking the anchors made this a
    real assertion rather than a geometry coincidence. It was still a
    coincidence, one variable further out.

    So the depth is walked too. The assertion is that somewhere in the range a
    person can actually reach, an atom is hoverable, which is the thing worth
    protecting and does not move when a strip changes height. */
 let one=null;
 for(const anc of anchors){
  for(const notches of [12,14,10,16,8]){
  await pa.evaluate(()=>{S.zoom=1;S.panx=0;S.pany=0;render();});
  await pa.waitForTimeout(260);
  const b0=await (await pa.$('#cv')).boundingBox();
  await pa.mouse.move(b0.x+anc.x,b0.y+anc.y);
  for(let i=0;i<notches;i++){await pa.mouse.wheel(0,-120);await pa.waitForTimeout(25);}
  await pa.waitForTimeout(650);
  one=await pa.evaluate(()=>{
    const cv=document.getElementById('cv'), b=cv.getBoundingClientRect();
    const h=HIT.filter(x=>x.k==='atom'
      &&x.x>12&&x.x<b.width-12&&x.y>12&&x.y<b.height-12
      &&document.elementFromPoint(b.left+x.x,b.top+x.y)===cv)[0];
    return h?{x:h.x,y:h.y}:null;});
  if(one)break;}
  if(one)break;}

 const st=await pa.evaluate(()=>({z:S.zoom,a:atomA(),
   hits:HIT.filter(h=>h.k==='atom').length,res:fetResolved()}));
 ok(st.a>0,'the ceiling clears the threshold, zoom '+st.z.toFixed(2)+' alpha '+st.a.toFixed(2));
 ok(st.hits>0,'and the atoms are targets, '+st.hits+' of them');
 ok(/stories/.test(st.res),'the layer resolved is the stories, got "'+st.res+'"');
 /* HOVERING ONE NAMES THE STORY IN THE PERSON'S OWN WORDS.

    Taking the first atom in HIT is not enough: at this magnification the ring
    is far larger than the canvas and most of it is off screen, so the first
    one landed at x 1494 on a canvas 920 wide. The pointer clamps to the box,
    lands on the core, and the probe reports the core, which is the product
    behaving correctly and the probe asking the wrong question. Pick one that
    is actually on the canvas. */
 /* AND THE ATOM HAS TO BE SOMEWHERE A POINTER CAN ACTUALLY GO.

    Being inside the canvas is not the same as being on the screen. The canvas
    is 664 wide and its top sits about a third of the way down the page, so an
    atom at y 676 is comfortably inside the element and lands at roughly 1006
    on a viewport 1000 tall. hitTest resolves it correctly and the mouse cannot
    be put there, so the hover never fires and the probe reports nothing.

    This only started mattering when a separate fix stopped a blank profile
    carrying twenty one invented law scores: the field moved a few points and
    the number of atoms inside the canvas at this magnification fell to one.
    While there were several, one of them was always on screen by luck.

    So the pick is constrained to the intersection of the canvas and the
    viewport, which is the set a person could actually hover. */
 if(one){
  /* AND THE BOX IS RE-READ AGAIN, IMMEDIATELY BEFORE THE HOVER.
     box2 was taken right after the zoom settled, which was enough while
     several atoms were on the canvas and one of them was always near the
     pointer. It is not enough now. A separate fix stopped a blank profile
     carrying twenty one invented law scores, the field moved by a few points,
     and exactly one atom is inside the canvas at this magnification. Against a
     nine pixel target a box read a few hundred milliseconds early misses, and
     the probe then reports whatever is underneath and blames the product.
     The atom's own coordinates are already live: read the box at the same
     instant and the two agree. */
  const box3=await (await pa.$('#cv')).boundingBox();
  await pa.mouse.move(box3.x+one.x,box3.y+one.y);
  await pa.waitForTimeout(350);
  const txt=await pa.evaluate(()=>{const e=document.getElementById('probe');
    return e&&e.classList.contains('on')?e.textContent:'';});
  ok(/humiliated/.test(txt),'and it quotes the sentence that did it');
  ok(/weighed/.test(txt),'and says what it weighed');
  await pa.mouse.down(); await pa.mouse.up();
  await pa.waitForTimeout(500);
  const held=await pa.evaluate(()=>!!S.atom);
  ok(held,'clicking holds it');
 } else ok(false,'no atom to hover');
 await pa.close();
}


console.log('\n=== a stranger is a stranger, whoever was on screen before ===');
/* THE RULE, not the number: visiting a demo persona must not change what the
   blank profile has measured. The blank's own contents are the person's
   business and this file has been writing to them for a thousand lines, so
   the assertion is the DELTA across a round trip, which is the thing that
   actually broke and is true whatever the blank happens to hold.

   loadP read CURP to recover the custom persona's own laws, and CURP is not
   repointed to the target until eight lines later, so the blank inherited the
   previous persona's twenty one law scores and kept them. saveProfile then
   persisted them. Measured on a fresh page before the fix: loadP(0) alone
   gave unread true and measured 0; a trip through Lance and back gave unread false,
   measured 21, law mean 9.72 and the word Mastery, off Lance's numbers, on a
   profile where nobody had entered anything. That Lance, the author at 92, was
   cut in round QD; the trip now goes through Lance 100, every law at ten, the
   loudest table there is to leak. */
const base=await page.evaluate(()=>{loadP(0);const r=compute();
 return {unread:r.unread,measured:r.measured,
  laws:SINAMES.map(l=>S.law[l]).join(','),
  unset:SINAMES.filter(l=>LAW_UNSET[l]).length};});
for(const via of ['Lance 100','James','Sofia']){
 const s=await page.evaluate(v=>{const vi=PERSON(v);loadP(vi);loadP(0);const r=compute();
  return {unread:r.unread,measured:r.measured,nm:PEOPLE[vi].nm,
   laws:SINAMES.map(l=>S.law[l]).join(','),
   unset:SINAMES.filter(l=>LAW_UNSET[l]).length};},via);
 ok(s.measured===base.measured,'the blank measures the same after a trip through '+s.nm
   +', got '+s.measured+' want '+base.measured);
 ok(s.unread===base.unread,'and is as unread as before after '+s.nm);
 ok(s.unset===base.unset,'and the same laws are unset after '+s.nm
   +', got '+s.unset+' want '+base.unset);
 ok(s.laws===base.laws,'and not one law value moved after '+s.nm);
}
/* AND THE PRISTINE CASE, on a page of its own with the store cleared, because
   that is the state a stranger actually arrives in. */
const strg=await browser.newPage({viewport:{width:1600,height:1000}});
await strg.goto(FILE,{waitUntil:'load'}); await booted(strg); await strg.waitForTimeout(400);
await strg.evaluate(()=>{try{localStorage.clear();}catch(e){}});
await strg.reload({waitUntil:'load'}); await booted(strg); await strg.waitForTimeout(700);
const pris=await strg.evaluate(()=>{loadP(PERSON('Lance 100'));loadP(0);const r=compute();
 return {unread:r.unread,measured:r.measured,tier:r.tier,
  unset:SINAMES.filter(l=>LAW_UNSET[l]).length};});
ok(pris.unread===true,'a stranger who looked at a persona first is still unread');
ok(pris.measured===0,'and has measured nothing, got '+pris.measured);
ok(pris.unset===21,'and carries 21 unset laws, got '+pris.unset);
await strg.close();

/* THE BULK LAW SLIDER MOVES THE LAWS AND ANSWERS NONE OF THEM, P2-5 of the
   inference audit, 24 October. The "all" slider on the Field's right rail set
   every law in one drag, and a law moved off its seed counts as answered, so
   one gesture filled all 21 and CQ, the tier word and full coverage followed
   it. Held on a stranger's page: the drag moves every law and answers none,
   stores none and leaves the field unread; one law's own control then
   answers that law and no other; and a second drag moves the answered law
   too and leaves it answered, because it is the person's own answer. */
const bk=await browser.newPage({viewport:{width:1600,height:1000}});
await bk.goto(FILE,{waitUntil:'load'}); await booted(bk); await bk.waitForTimeout(400);
await bk.evaluate(()=>{try{localStorage.clear();}catch(e){}});
await bk.reload({waitUntil:'load'}); await booted(bk); await bk.waitForTimeout(700);
const bulk=await bk.evaluate(()=>{
 setTab(TAB.FIELD);
 /* the write to the record is debounced, persistYou, so each move is
    flushed before the record is read, the way leaving the page flushes it */
 const fire=(el,v)=>{el.value=String(v); el.dispatchEvent(new Event('input',{bubbles:true})); persistNow();};
 const state=()=>{const r=compute();
  return {answered:r.answered, measured:r.measured, unread:r.unread, cq:Math.round(r.CQ),
   vals:[...new Set(SINAMES.map(l=>S.law[l]))],
   stored:Object.keys((CURP&&CURP.laws)||{}).filter(k=>CURP.laws[k]!=null).length};};
 const a=state();
 fire(document.getElementById('allLaw'),8); const b=state();
 fire(LWF[SINAMES[0]].inp,3); const c=state();
 fire(document.getElementById('allLaw'),5); const d=state();
 return {a,b,c,d,first:S.law[SINAMES[0]]};});
await bk.close();
ok(bulk.a.answered===0&&bulk.a.measured===0&&bulk.a.unread,'a stranger starts with no law answered, '+JSON.stringify(bulk.a));
ok(bulk.b.vals.length===1&&bulk.b.vals[0]===8,'the all slider moves every law to 8, '+JSON.stringify(bulk.b.vals));
ok(bulk.b.answered===0&&bulk.b.measured===0&&bulk.b.unread&&bulk.b.stored===0&&bulk.b.cq===0,
 'and answers none of them: none answered, none stored, the field unread and CQ 0, '+JSON.stringify(bulk.b));
ok(bulk.c.answered===1&&bulk.c.measured===1&&bulk.c.stored===1,
 'one law\'s own control then answers that law and no other, '+JSON.stringify(bulk.c));
ok(bulk.d.answered===1&&bulk.d.measured===1&&bulk.d.stored===1&&bulk.first===5&&bulk.d.vals.length===1,
 'and a second drag moves that answer too and keeps it answered, '+JSON.stringify({d:bulk.d,first:bulk.first}));


console.log('\n=== carrying and held are two facts, and only one of them was said ===');
/* THE RULE: the product may say "Nothing is carrying" only to somebody who is
   carrying nothing. `loaded` is the addresses at or above the line at sq 4 and
   it drives the arithmetic; `carrying` is every address holding anything. An
   absolute cut at 4 on load that is spread thin meant three of the six ICPs
   reached a complete reading, were given a tier word earned by that load, and
   were told on the same screen that nothing was carrying and no action existed.
   Measured: Marcus 99 addresses carrying, heaviest 2.51, and the plate above
   the card called him Incoherent. Sofia 52, Angela 74. */
for(let i=1;i<15;i++){
 const c=await page.evaluate(async w=>{
  loadP(w); setTab(TAB.SUMMARY);
  await new Promise(r=>setTimeout(r,320));
  const r=compute();
  const txt=(document.getElementById('sumbody')||{innerText:''}).innerText||'';
  return {nm:PEOPLE[w].nm,carrying:r.carrying.length,unread:r.unread,
   saysNothing:/Nothing is carrying/.test(txt),
   heaviest:r.heaviest?+r.heaviest.sq.toFixed(2):0};},i);
 if(c.unread)continue;
 ok(!(c.saysNothing&&c.carrying>0),
  c.nm+' is not told nothing is carrying while carrying '+c.carrying
  +' (heaviest '+c.heaviest+')');
}
/* AND THE RELEASE CONTROL DOES NOT REFUSE SOMEBODY WHO IS STILL CARRYING.
   The queue was built at the sq 4 line, so the core loop had two runs in it and
   then the control refused. Measured on James: +4.05, +1.80, refused, while 72
   addresses were still carrying.

   18 November: the button is inside the Insight reading and acts on what is
   selected, not on the heaviest eight of the whole field, so the run is made
   from the heaviest pattern a person has picked. Four selections in a row, each
   the heaviest pattern that is not overshot and still holds charge, each pressed
   through the real button: the card opens every time something is carrying. */
const relOffer=await page.evaluate(async()=>{
 loadP(PERSON('James'));
 const seen=[];
 for(let k=0;k<4;k++){
  const r=computeSeen();
  const pool=[].concat(r.sups,r.hys,r.cxs,r.sabs).filter(o=>!o.over&&leaves(o).some(n=>n.cf&&n.sq>=1));
  const pick=pool.sort((a,b)=>b.w-a.w)[k%Math.max(1,pool.length)];
  S.pin=pick||null; if(pick)runDrill(pick); render();
  /* 30 November: Release opens the Imprints picker with the pattern's
     addresses picked (insRelOpen) instead of the release card, so offered
     means the picker opened holding picks, and the next pass goes back */
  const b=document.getElementById('bRel'); IMP_PICK={};
  if(b)b.click();
  await new Promise(z=>setTimeout(z,60));
  const picks=Object.keys(IMP_PICK).filter(x=>IMP_PICK[x]).length;
  seen.push({run:k+1,carrying:r.carrying.length,picked:!!pick,drawn:!!b,opened:S.tab===TAB.IMPRINTS&&picks>0&&!RUN.open,q:picks});
  IMP_PICK={}; setTab(TAB.FIELD); render();
 }
 return seen;});
relOffer.forEach(s=>{
 ok(!(s.carrying>0&&s.picked&&!(s.drawn&&s.opened)),
  'release run '+s.run+' is offered through the button while '+s.carrying+' addresses carry');});

console.log('\n=== the ceiling on release is computed, not guessed ===');
/* The ceiling is analytic. It must agree with actually clearing every charge
   and reading the number back, on every persona, or it is a number the
   product should not print. Checked against the brute force because a tool
   that lies is worse than no tool and this one goes on a screen.

   CHANGED 25 SEPTEMBER from cqCeiling and CQ to exCeiling and expression. CQ
   is the laws alone and a release cannot move it, so the ceiling a release
   works toward is expression's, and the brute force reads expression. */
const ceil=await page.evaluate(()=>{
 const out=[];
 for(let i=1;i<PEOPLE.length;i++){
  loadP(i);
  const analytic=exCeiling();
  const save=JSON.parse(JSON.stringify(S.charge));
  CHARGES.forEach(c=>{S.charge[c]=0;});
  const brute=compute().EX;
  CHARGES.forEach(c=>{S.charge[c]=save[c];});
  out.push({nm:PEOPLE[i].nm,d:Math.abs(analytic-brute)});}
 return out;});
ceil.forEach(c=>ok(c.d<0.05,'exCeiling matches clearing every charge for '+c.nm
 +', off by '+c.d.toFixed(3)));
ok(await page.evaluate(()=>{loadP(PERSON('James'));const r=compute();
  return exHeadroom(r.EX)>0&&exHeadroom(200)===0;}),
 'headroom is never negative and is positive where there is ground');


console.log('\n=== the phone reaches everything it draws ===');
/* MEASURE BOTH body.scrollWidth AND documentElement.scrollWidth. html clips the
   overflow, so documentElement reports the viewport width on every tab and a
   probe that reads only that reports no overflow and is wrong. That mistake has
   already produced one incorrect report on this defect, so the gate takes both
   and asserts on the difference, which is the part no gesture can reach.

   Measured before the fix at 390x844: Field body.scrollWidth 1386 against 390,
   so 996 pixels of that surface were unreachable. Story 432, Settings 402. */
const ph=await browser.newPage({viewport:{width:390,height:844}});
await ph.goto(FILE,{waitUntil:'load'}); await booted(ph); await ph.waitForTimeout(900);
/* by name, and loud when the name is gone: round QD cut the Lance this read,
   and findIndex handed -1 to loadP, which threw inside seedIntake with a
   message about _seeded rather than about a missing person. Lance 15, the
   heaviest of the four, so the phone is measured with the most drawn. */
await ph.evaluate(()=>{const i=PEOPLE.findIndex(x=>x.nm==='Lance 15');
 if(i<0)throw new Error('Lance 15 is not in the roster any more');loadP(i);});
for(const [nm,t] of [['discover',0],['summary',1],['field',2],['body',3],['intake',5],
                     ['know',6],['games',7],['compass',8],['settings',9]]){
 const o=await ph.evaluate(async t=>{setTab(t);await new Promise(r=>setTimeout(r,420));
  return {b:document.body.scrollWidth,h:document.documentElement.scrollWidth,w:innerWidth};},t);
 ok(o.b-o.h<=2,'no unreachable width on '+nm+', body '+o.b+' against html '+o.h);
 ok(o.h<=o.w+2,'and the document itself fits the phone on '+nm+', '+o.h+' against '+o.w);
}
/* THE COMPASS DREW ITSELF OFF SCREEN. #cone.tabmode kept position:absolute
   inside the phone band while .iq and .emap were both released from it.
   Measured: #conecv at y -612, 338 by 591, entirely above the viewport. The
   rule is that the surface a tab names is on the screen that tab opens. */
const phCone=await ph.evaluate(async()=>{setTab(8);await new Promise(r=>setTimeout(r,700));
 const el=document.getElementById('conecv'); if(!el)return {missing:true};
 const r=el.getBoundingClientRect();
 return {h:Math.round(r.height),w:Math.round(r.width),
  onScreen:r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth};});
ok(!phCone.missing,'the compass canvas exists on a phone');
ok(phCone.onScreen,'the compass is on the screen the Compass tab opens');
ok(phCone.h>120&&phCone.w>120,'and it has a box to draw in, '+phCone.w+' by '+phCone.h);
/* THE BODY DREW NO BODY. .pm-svg is absolute against .pm-well, which is flex:1
   inside .emap; releasing .emap from absolute left it auto height so the well
   resolved to zero. Measured: .pm-svg 374 wide by 0 tall. */
const phFig=await ph.evaluate(async()=>{setTab(3);await new Promise(r=>setTimeout(r,700));
 const s=document.querySelector('.pm-svg'); if(!s)return {missing:true};
 const r=s.getBoundingClientRect(); return {w:Math.round(r.width),h:Math.round(r.height)};});
ok(!phFig.missing,'the body figure exists on a phone');
ok(phFig.h>120,'the surface named Body draws a body, height '+phFig.h);
await ph.close();

console.log('\n=== a count under a word counts that word ===');
/* The Fetters layer counted every address carrying at or above the line OR
   holding the installed opposite at 4. The installed opposite is the other
   pole. Measured: Rosa, CQ 100 at Mastery carrying nothing, was told Fetters
   107; Lance, 87.7, Fetters 107; Gordon, the most loaded in the roster at CQ 1,
   97. The rule is that the number cannot run against the load. */
const fc=await page.evaluate(()=>{
 const out=[];
 for(let i=0;i<PEOPLE.length;i++){
  loadP(i); const r=compute();
  out.push({nm:PEOPLE[i].nm,count:pmCount(r,'bands'),carrying:r.carrying.length});}
 return out;});
fc.forEach(f=>ok(f.count===f.carrying,
 'the Fetters count is what '+f.nm+' carries, '+f.count+' against '+f.carrying));
const heavy=fc.find(f=>f.nm==='Gordon'), light=fc.find(f=>f.nm==='Rosa');
ok(heavy.count>light.count,
 'and the most loaded person counts more than the least, '+heavy.count+' against '+light.count);


console.log('\n=== a reading is not a score ===');
/* THE RULE: no surface prints the person's state as a count against a total.
   The headline reading was rendered as "88 of 100" in two places on Settings,
   in a file whose own comment six lines below had already struck "of 112" for
   this exact reason and left the number it was actually about. Held addresses
   were printed against the addresses at their seat in two more.

   A COUNT IS NOT A SCALE, AND THIS GATE COULD NOT TELL THEM APART.

   Two rulings met here and the gate caught the collision, which is what it is
   for. Never print a count against a total is one. Context is key, every
   number says what it is out of, is the other, and it was given later and
   given as an instruction to me rather than as a task: "you read 13, what
   does that mean. A number without its scale is my job to stop."

   They are not in conflict once the two things are named properly.

     A COUNT is a tally of discrete things against how many of them exist.
     Three of nine fetters, eleven of twenty one laws, forty of a hundred and
     twelve nodes. The denominator is the size of a set, the numerator is how
     much of it the person has, and the pair reads as a score out of a
     possible score. That is the thing that shames and it stays banned.

     A SCALE is a measurement against the range the measurement runs on.
     Coherence out of a hundred, integrity of ten. The denominator is not a
     quantity of anything, it is where the ruler ends. Without it the number
     is meaningless, which is the whole of his complaint.

   So the two scale bounds this instrument actually uses, ten and a hundred,
   are allowed, and every other denominator is still refused. That is narrow
   on purpose: a rule that allowed any round number would let "40 of 100
   addresses" back in, and an address count is a count whatever it is out of.

   Still not caught, deliberately: a length, like the intake's progress bar,
   because a bar is not a number; and a ratio that names its denominator as a
   method rather than as a total of the person, which the convergence line
   does in its own next sentence. */
for(const w of [[1600,1000],[390,844]]){
 const pg=await browser.newPage({viewport:{width:w[0],height:w[1]}});
 await pg.goto(FILE,{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(700);
 /* Lance 85 stands where the Lance cut in round QD stood, the light end */
 for(const who of ['Lance 85','Gordon','Sofia']){
  const hits=await pg.evaluate(async n=>{
   const i=PEOPLE.findIndex(x=>x.nm===n);
   if(i<0)throw new Error(n+' is not in the roster any more'); loadP(i);
   const bad=[];
   for(const t of [0,1,2,3,5,6,7,8,9]){
    setTab(t); await new Promise(r=>setTimeout(r,300));
    const txt=document.body.innerText||'';
    const RE=/\b(\d{1,3}(?:\.\d)?)\s*(?:of|out of)\s*(\d{1,3})\b/gi;
    /* the two bounds the instrument's rulers actually end at, and nothing
       else. a denominator that is the size of a set is still a count. */
    const SCALE={10:1,100:1};
    let m; while((m=RE.exec(txt))){
     if(SCALE[m[2]])continue;
     if(+m[2]>+m[1]&&+m[2]>1)bad.push('tab '+t+': '+m[0]);}
    /* AND THE OTHER HALF, RE-RULED. This used to demand the literal string
       "N of 100" on the compass, which was right under the ruling it was
       written for and is wrong under the one that replaced it: "if you cannot
       use regular words to describe it, do not describe it, and 40 to 60 out
       of 100 does not give a lot of specific detail."

       The thing worth protecting was never the denominator. It was that a
       reading is never a bare number with nothing to make sense of it by. So
       the assertion is that intent rather than that string: the compass
       reading carries EITHER a scale OR the band it sits in, said in words.
       Both satisfy a person. Only one satisfies a regular expression, which is
       why the regular expression was the wrong thing to assert. */
    /* round RG: the reading opens "Your coherence is" now, and the band is
       said as the figure's middle band, so the guard follows the words */
    if(t===8&&!/unread/i.test(txt)&&/Your coherence is/i.test(txt)
       &&!/\b\d{1,3}\s*(?:of|out of)\s*(?:10|100)\b/.test(txt)
       &&!/middle band/i.test(txt))
     bad.push('tab 8: a reading with neither a scale nor a band to read it by');}
   return bad;},who);
  ok(hits.length===0,'no count against a total at '+w[0]+' for '+who
    +(hits.length?', found '+hits.slice(0,4).join(', '):''));
 }
 await pg.close();
}

console.log('\n=== the intake says how long and why it repeats ===');
/* Two panel findings, both measured. Without a stated duration and a visible
   remainder, 63 questions loses about half its finishers. With both, plus one
   line naming the three way design, completion runs 29 points higher. The
   person who works out around question 40 that twenty one things are cycling
   feels handled unless it was said at the top, where the same fact reads as
   rigour. None of it was anywhere on the surface. */
/* THE THREE WAYS ARE SHOWN, NOT SAID. Round HS struck the three panels that
   explained the questionnaire above its first question, on his standing rule
   against a section explaining itself. The duration and the resume line are
   kept, as one line beside the scale key. The three way design is now held by
   layout: an open law puts its three framings side by side, each named. */
const iq=await page.evaluate(async()=>{
 loadP(0); IQ_OPEN=0; setTab(TAB.INTAKE);
 /* THE QUESTIONS ARE ON THEIR OWN SUBTAB SINCE ROUND JP, his ruling: "I want
    the becoming on its own subtab ... the archetypes ... and the intake
    questions to be on its own subtab." Becoming opens first, so the intake
    host is hidden until the subtab is pressed, and innerText does not read a
    hidden host. The press is the one a person makes.
    SINCE ROUND KH THE QUESTIONS ARE THE SECOND FACE OF THE RIGHT MENU on
    Becoming, his words: "for the question to be on the right menu". The press
    a person makes is that face's button now. */
 /* 20 December (S5): the Questions face of the right menu is the rail's Questions tile */
 const sub=document.querySelector('[data-avtile="questions"]'); if(sub)sub.click();
 await new Promise(r=>setTimeout(r,500));
 /* A REPAINT WITH THE QUESTIONS OPEN KEEPS THEM, 13 December. The menu's own
    paint wrote over #avqslot with the host still in it, so a second paint on
    the face already open took #iqbody out of the document for the session.
    20 December: a second press on the tile now shuts the questions (a toggle,
    like every tile in the rail), so the case is the paint itself, asked for
    directly, which is what the second press used to cause. */
 AV.sig=''; renderAvatar(); const again=null;
 await new Promise(r=>setTimeout(r,500));
 const kept=!!document.getElementById('iqbody')&&document.getElementById('iqbody').isConnected;
 /* read off the host itself. This read #iq, and since round KH the host is
    lent to the menu's #avqslot, outside #iq, so it read the avatar instead
    and four true facts failed as false */
 const el=document.getElementById('iqbody')||document.body;
 const t=(el.innerText||'').replace(/\s+/g,' ');
 const qc=[...el.querySelectorAll('.iq-law.open .iq-qc em')].map(e=>e.textContent.trim());
 IQ_OPEN=null;
 return {kept,mins:/fifteen minutes|15 minutes/i.test(t),
  three:qc.length===3&&new Set(qc).size===3,
  framings:qc,
  resume:/come back|stop whenever/i.test(t),
  left:/\bleft\b/i.test(t)};});
ok(iq.kept,'a second press on the Questions face, already open, keeps the questions in the document');
ok(iq.mins,'the intake states how long it takes');
ok(iq.three,'and an open law shows its three framings side by side, each named, got '
 +JSON.stringify(iq.framings));
ok(iq.resume,'and that it can be stopped and come back to');
ok(iq.left,'and the progress line says what is left');

console.log('\n=== the three blocks stacked under the laws, round PP ===');
/* HIS WORDS: "Intake, I asked for the Jungian archetypes. And we should also
   do the nine emotional axis and the six action axis ... Let's see what it
   looks like with all of them stacked." This fails when a block is missing
   from the page, and it reads the blocks off the data tables rather than
   naming them, so a fourth block or a struck question moves the gate with it.

   WHAT IT HOLDS: every block is a section on the Intake page, every row is a
   question with the eleven cell scale the laws use, the question's own words
   are on the page, a press records through the engine and survives the next
   draw, the read-out names a leader once a block is answered and its name
   carries its meaning, and the archetype rows do not carry an archetype's name
   before they are answered. Nothing a press does may move CQ. */
{
 const ix=await page.evaluate(async()=>{
  loadP(0); setTab(TAB.INTAKE);
  const sub=document.querySelector('[data-avtile="questions"]'); if(sub)sub.click();
  await new Promise(r=>setTimeout(r,500));
  renderIntake();
  const host=document.getElementById('iqbody'), out={blocks:[]};
  const cq0=compute().CQ;
  /* a build that does not carry the table at all fails here by name rather
     than by throwing, which is what the gate is for */
  out.table=(typeof IX_BLOCKS!=='undefined')?IX_BLOCKS.length:0;
  if(!out.table)return out;
  /* ROUND RB, THE ARCHETYPES ARE NESTED. His words: "the archetypes will be
     buttons, and if I press on one, the question pops down." So a plate is on
     the page only under the archetype that is open, and the block is read by
     pressing every tile in turn, the way a person would reach every question,
     and collecting each plate once by its row key. A pair sits under both of
     its archetypes, so it is met twice and counted once. */
  const AW=(()=>{
   const base=document.getElementById('iqx-arch'); if(!base)return null;
   const seen={}, text=[base.innerText]; let n=0, cells=true;
   const keys=[...base.querySelectorAll('[data-iqarch]')].map(e=>e.getAttribute('data-iqarch'));
   keys.forEach(k=>{
    document.querySelector('#iqbody [data-iqarch="'+k+'"]').click();
    const pn=document.querySelector('#iqx-arch [data-nest="iqarch"]:not([hidden])'); if(!pn)return;
    text.push(pn.innerText);
    pn.querySelectorAll('.iqx-ap').forEach(pl=>{const rk=pl.getAttribute('data-k'); if(seen[rk])return; seen[rk]=1;
     pl.querySelectorAll('.iq-sl').forEach(x=>{n++; if(x.querySelectorAll('button.iq-n').length!==11)cells=false;});
     pl.querySelectorAll('.iqx-dlb').forEach(x=>{n++; if(x.querySelectorAll('button').length!==2)cells=false;});});});
   IQ_ARCH=null; renderIntake();
   return {text:text.join(' ').replace(/\s+/g,' '), controls:n, cells:cells};})();
  IX_BLOCKS.forEach(b=>{
   const el=host.querySelector('#iqx-'+b.id);
   const t=(b.id==='arch'&&AW)?AW.text:el?(el.innerText||'').replace(/\s+/g,' '):'';
   /* THE ARCHETYPE BLOCK IS NOT THE SAME SHAPE, ROUND PQ. Every axes and acts
      row is still one eleven cell scale carrying its own q verbatim. An arch
      row is a dilemma (two buttons, .iqx-dlb, its scene is its q) or an
      either or (the eleven cell scale, same as before, but its q is read off
      ta and tb rather than printed as one joined sentence on the page), so a
      control is "one of either shape" and a row's words are read off the
      field that is actually rendered for its own type. */
   const isArch=(b.id==='arch');
   const scaleEls=el?[...el.querySelectorAll('.iq-sl')]:[];
   const dilEls=el?[...el.querySelectorAll('.iqx-dlb')]:[];
   out.blocks.push({id:b.id, present:!!el, heading:el&&t.indexOf(b.nm)>=0,
    scales:isArch?(AW?AW.controls:0):scaleEls.length, rows:b.rows.length,
    cells:isArch?!!(AW&&AW.cells):el?(scaleEls.every(s=>s.querySelectorAll('button.iq-n').length===11)
      &&dilEls.every(s=>s.querySelectorAll('button').length===2)):false,
    words:b.rows.filter(r=>isArch
      ?(r.type==='dilemma'?t.indexOf(r.scene.replace(/\s+/g,' '))<0
        :(t.toLowerCase().indexOf(r.ta.replace(/\s+/g,' ').toLowerCase())<0||t.toLowerCase().indexOf(r.tb.replace(/\s+/g,' ').toLowerCase())<0))
      :t.indexOf(r.q.replace(/\s+/g,' '))<0).map(r=>r.k),
    read:!!(el&&el.querySelector('.iqx-read'))});});
  /* THE ARCHETYPE ROWS NAME BOTH ARCHETYPES, IN HIS ORDER. Round PV reversed
     round PQ's rule, his words: "I want to see the symbol of the archetype and
     a description, and then the question." So every plate carries both of
     its archetypes, each with its own mark (the glyph ARCH holds for it), its
     name and its description, and they sit above the question, which sits
     above the answer. Read off positions on the page, not off the markup's
     order, because the order a person sees is the claim. And the plate is a
     mirror: the two marks and the two answers are the same distance either
     side of the plate's own centre, within a pixel. */
  out.nArch=IX_ARCH2.length;
  out.plates=IX_ARCH2.map(row=>{
   /* opened under its first archetype, as a press would (round RB) */
   const tile=document.querySelector('#iqbody [data-iqarch="'+row.a+'"]');
   if(tile&&tile.getAttribute('aria-expanded')!=='true')tile.click();
   const pl=document.querySelector('#iqx-arch [data-nest="iqarch"]:not([hidden]) .iqx-ap[data-k="'+row.k+'"]');
   if(!pl)return {k:row.k};
   const figs=[...pl.querySelectorAll('.iqx-af')];
   const marks=figs.map(f=>f.querySelector('.iqx-mk path')), q=pl.querySelector('.iqx-aq');
   const ansEl=pl.querySelector('.iqx-dlb')||pl.querySelector('.iqx-eol');
   const R=e=>e?e.getBoundingClientRect():null, pr=R(pl);
   const mid=pr.left+pr.width/2, ctr=r=>r.left+r.width/2;
   const mk=figs.map(f=>R(f.querySelector('.iqx-mk'))), dsc=figs.map(f=>R(f.querySelector('.iqx-ad')));
   const btn=[...pl.querySelectorAll('.iqx-ab,.iqx-eol>span[data-side]')].map(R);
   const A=ARCH.find(a=>a.nm===row.a)||{}, B=ARCH.find(a=>a.nm===row.b)||{};
   return {k:row.k,
    named:figs.length===2&&figs[0].innerText.indexOf(row.a)>=0&&figs[1].innerText.indexOf(row.b)>=0,
    glyph:marks.length===2&&!!marks[0]&&!!marks[1]&&marks[0].getAttribute('d')===A.ic&&marks[1].getAttribute('d')===B.ic,
    described:!!A.d&&!!B.d&&figs.length===2&&figs[0].innerText.indexOf(A.d)>=0&&figs[1].innerText.indexOf(B.d)>=0,
    order:!!(mk[0]&&dsc[0]&&q&&ansEl)&&mk[0].bottom<=dsc[0].top+1&&dsc[0].bottom<=R(q).top+1&&R(q).bottom<=R(ansEl).top+1,
    mirror:mk.length===2&&btn.length===2&&Math.abs((mid-ctr(mk[0]))-(ctr(mk[1])-mid))<=1
     &&Math.abs((mid-ctr(btn[0]))-(ctr(btn[1])-mid))<=1&&Math.abs(ctr(btn[0])-ctr(mk[0]))<=1,
    qOnAxis:!!q&&Math.abs(ctr(R(q))-mid)<=1};});
  IQ_ARCH=null; renderIntake();
  /* THE NEST ITSELF, ROUND RB: one tile per archetype in ARCH, all shut on
     arrival so no plate is drawn; a press opens that archetype's panel and
     only its own questions; a press on another moves the one open panel; a
     press on the open one shuts it; an answer keeps it open. And it is the
     seats' own tile, so the two rows on this page are one control. */
  out.nest=(()=>{
   const q=s=>[...document.querySelectorAll(s)];
   const ex=()=>q('#iqx-arch [data-iqarch][aria-expanded="true"]').map(e=>e.getAttribute('data-iqarch'));
   const shown=()=>q('#iqx-arch [data-nest="iqarch"]:not([hidden]) .iqx-ap').map(e=>e.getAttribute('data-k')).sort().join();
   const want=n=>IX_ARCH2.filter(r=>r.a===n||r.b===n).map(r=>r.k).sort().join();
   const press=k=>document.querySelector('#iqbody [data-iqarch="'+k+'"]').click();
   const o={tiles:q('#iqx-arch .iqa-tile[data-iqarch]').map(e=>e.getAttribute('data-iqarch')).sort().join(),
    want:ARCH.map(a=>a.nm).sort().join(),
    shutOnArrival:ex().length===0&&q('#iqx-arch .iqx-ap').filter(e=>e.getClientRects().length).length===0,
    seatTile:IQ_VIEW!=='list'||!!document.querySelector('#iqbody .iqa-map .iqa-tile[data-seat]')};
   const a=ARCH[0].nm, b=ARCH[1].nm;
   press(a); o.first=ex().join()===a&&shown()===want(a)&&q('#iqx-arch [data-nest="iqarch"]:not([hidden])').length===1;
   press(b); o.moved=ex().join()===b&&shown()===want(b);
   const btn=document.querySelector('#iqx-arch [data-nest="iqarch"]:not([hidden]) [data-ixb="arch"]');
   if(btn)btn.click(); o.answerKeeps=!!btn&&ex().join()===b;
   press(b); o.shut=ex().length===0&&q('#iqx-arch [data-nest="iqarch"]:not([hidden])').length===0;
   CURP.intake.more.arch={}; IQ_ARCH=null; renderIntake();
   return o;})();
  /* a page missing the block it presses on fails the checks above by name and
     stops here, rather than throwing on a null */
  if(!host.querySelector('#iqx-axes .iq-n[data-ixk="Anger"][data-v="8"]'))return out;
  /* a press, the way a person makes it */
  const b0=host.querySelector('#iqx-axes .iq-n[data-ixk="Anger"][data-v="8"]');
  b0.click(); await new Promise(r=>setTimeout(r,150));
  const after=document.querySelector('#iqx-axes .iq-n[data-ixk="Anger"][data-v="8"]');
  out.pressed={stored:CURP.intake.more.axes.Anger, on:!!(after&&after.classList.contains('on')&&after.getAttribute('aria-pressed')==='true'),
   part:(document.querySelector('#iqx-axes .iqx-read')||{innerText:''}).innerText};
  /* answer the rest of the axes, Anger on top, and the leader is named with its meaning */
  CHARGES.forEach((c,i)=>{if(c!=='Anger'){
   document.querySelector('#iqx-axes .iq-n[data-ixk="'+c+'"][data-v="'+(i%3)+'"]').click();}});
  await new Promise(r=>setTimeout(r,150));
  out.read=(document.querySelector('#iqx-axes .iqx-read')||{innerText:''}).innerText.replace(/\s+/g,' ');
  /* a different cell on the same row moves the answer and does not add one */
  document.querySelector('#iqx-axes .iq-n[data-ixk="Anger"][data-v="9"]').click();
  await new Promise(r=>setTimeout(r,100));
  out.moved=CURP.intake.more.axes.Anger;
  out.on=document.querySelectorAll('#iqx-axes .iq-sl:nth-of-type(1) .iq-n.on').length;
  out.onAnger=[...document.querySelectorAll('#iqx-axes .iq-n[data-ixk="Anger"].on')].length;
  /* a reload of the record keeps it */
  const wire=JSON.parse(JSON.stringify(saveProfile(CURP)));
  out.kept=validateProfile(wire).ok&&wire.intake.more.axes.Anger===9;
  out.cqMoved=Math.abs(compute().CQ-cq0)>1e-9;
  out.scrollW=document.documentElement.scrollWidth-innerWidth;
  return out;});
 ok(ix.table>0,'the build carries the archetype, emotional axis and action axis blocks at all');
 if(ix.table>0){
 for(const b of ix.blocks){
  ok(b.present,'the '+b.id+' block is on the Intake page');
  ok(b.present&&b.heading,'and says its name');
  ok(b.scales===b.rows&&b.scales>0,'and carries one scale for every question in its table, '+b.scales+' of '+b.rows);
  ok(b.cells,'and every scale is the eleven cell scale the laws use');
  ok(b.words.length===0,'and every question is on the page in its own words, missing '+JSON.stringify(b.words));
  ok(!b.read,'and before a block is answered it prints no read-out, '+b.id);}
 if(ix.pressed){
 {const P=ix.plates||[], bad=f=>P.filter(x=>!x[f]).map(x=>x.k);
  ok(P.length===ix.nArch,'every archetype question is drawn as one plate, '+P.length+' of '+ix.nArch);
  ok(bad('named').length===0,'every plate names both of its archetypes, missing on '+JSON.stringify(bad('named')));
  ok(bad('glyph').length===0,'and each wears its own mark from ARCH, not a new icon, missing on '+JSON.stringify(bad('glyph')));
  ok(bad('described').length===0,'and each carries its description, missing on '+JSON.stringify(bad('described')));
  ok(bad('order').length===0,'and the order is the mark, the description, the question, then the answer, broken on '+JSON.stringify(bad('order')));
  ok(bad('mirror').length===0,'and the plate is a mirror: both marks and both answers sit the same distance either side of its centre, each answer under its own archetype, broken on '+JSON.stringify(bad('mirror')));
  ok(bad('qOnAxis').length===0,'and the question sits on the centre axis, off on '+JSON.stringify(bad('qOnAxis')));}
 {const N=ix.nest||{};
  ok(N.tiles&&N.tiles===N.want,'the archetypes are buttons, one per archetype in ARCH, round RB, '+N.tiles);
  ok(N.shutOnArrival,'and on arrival every archetype is shut and no question is drawn');
  ok(N.first,'a press on one opens its panel and only the questions that name it');
  ok(N.moved,'a press on another moves the one open panel to it');
  ok(N.answerKeeps,'an answer leaves its archetype open');
  ok(N.shut,'and a press on the open one shuts it');
  ok(N.seatTile,'and the archetype tile is the seat tile, one control on this page and not two');}
 ok(ix.pressed.stored===8&&ix.pressed.on,'a press records the answer and the cell stays pressed after the page redraws, '+JSON.stringify(ix.pressed));
 /* FIXED, stale: a half answered block used to say what is left ("X of Y
    questions left"), a fraction, which NO-FRACTIONS-AUDIT.md (18 November,
    finding P09) replaced with a plain percent answered (ixSay, round PU,
    engine/intakemore.js), and this assertion was never moved to match. */
 ok(/%.*answered/.test(ix.pressed.part),'and a half answered block says how much is answered, as a percent and not a fraction, "'+ix.pressed.part+'"');
 /* Anger's opposite was Equanimity until the 21 November ruling moved it to
    the book's own word, Calm (canon.js CHILD, his words: "anger, calm,
    apathy, joy, sad, happy"); this assertion was never moved to match. */
 ok(/^Loudest axis: Anger\./.test(ix.read)&&/Felt in the upper abdomen/.test(ix.read)&&/Its other end is Calm: /.test(ix.read),
  'a finished block names its leader with the place and its other end unpacked, "'+ix.read+'"');
 ok(ix.moved===9&&ix.onAnger===1,'a second press on the same question moves the answer and leaves one cell pressed');
 ok(ix.kept,'and the answer survives the boundary on the way back in');
 ok(!ix.cqMoved,'and no press moved CQ');
 ok(ix.scrollW<=2,'and the stacked page does not push the document wider than the screen, '+ix.scrollW);
 }
 else ok(false,'the axes block has no scale to press, so nothing below it could be checked');
 await page.evaluate(()=>{CURP.intake.more=ixBlank(); setTab(TAB.FIELD);});
 }
}
{
 /* AND ON A PHONE, where the page is longest */
 const ph=await browser.newPage({viewport:{width:390,height:844}});
 await ph.goto(FILE,{waitUntil:'load'}); await booted(ph); await ph.waitForTimeout(700);
 const o=await ph.evaluate(async()=>{
  if(typeof IX_BLOCKS==='undefined')return {scales:0,want:1,over:0,w:0};
  loadP(0); setTab(TAB.INTAKE); await new Promise(r=>setTimeout(r,500));
  const sub=document.querySelector('[data-avtile="questions"]'); if(sub)sub.click();
  await new Promise(r=>setTimeout(r,400)); renderIntake();
  /* a control is an eleven cell scale or, for an archetype dilemma, its two
     buttons (.iqx-dlb), round PQ: see the note on the same count at 1600. */
  /* round RB: the archetype questions are reached by pressing each
     archetype, so each is counted once by its row key across every press,
     and the right edge is checked in every one of those states */
  const offRight=()=>[...document.querySelectorAll('#iqbody .iqx *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>innerWidth+1;}).length;
  const flat=[...document.querySelectorAll('#iqbody .iqx:not(#iqx-arch) .iq-sl')].length;
  const seen=new Set(); let over=offRight(), w=document.documentElement.scrollWidth-innerWidth;
  const tiles=[...document.querySelectorAll('#iqx-arch [data-iqarch]')];
  const tileBad=tiles.filter(e=>{const r=e.getBoundingClientRect(), n=e.querySelector('.iqa-tn');
   return r.width<44||r.height<44||(n&&n.scrollWidth>n.clientWidth+1);}).map(e=>e.getAttribute('data-iqarch'));
  tiles.map(e=>e.getAttribute('data-iqarch')).forEach(k=>{
   document.querySelector('#iqbody [data-iqarch="'+k+'"]').click();
   document.querySelectorAll('#iqx-arch [data-nest="iqarch"]:not([hidden]) .iqx-ap').forEach(pl=>{
    if(pl.querySelector('.iq-sl,.iqx-dlb'))seen.add(pl.getAttribute('data-k'));});
   over+=offRight(); w=Math.max(w,document.documentElement.scrollWidth-innerWidth);});
  IQ_ARCH=null; renderIntake();
  return {scales:flat+seen.size, want:IX_BLOCKS.reduce((n,b)=>n+b.rows.length,0), over:over, w:w, tileBad:tileBad};});
 ok(o.scales===o.want,'all of the questions are on the phone page, '+o.scales+' of '+o.want);
 ok(o.tileBad&&o.tileBad.length===0,'and every archetype button is at least 44 by 44 with its whole name showing, short on '+JSON.stringify(o.tileBad));
 ok(o.over===0&&o.w<=2,'and none of them runs off the right edge, '+o.over+' elements, document '+o.w+' wide of the screen');
 await ph.close();
}

console.log('\n=== the avatar is a ring, with tags from the lexicon, and archetypes carry no percent (KH) ===');
/* ROUND KH, his words: "The hero graphic, I just wanted to take up the
   majority of the space. There's way too much text all over the screen." And
   the tags "are just linked to the lexicon of the app", and "let's take the
   percentages off archetypes". A pair and its journal entry are put straight
   on the record rather than through the commit, so the field this run reads
   later is not moved; everything is put back at the end. */
const kh=await page.evaluate(async()=>{
 loadP(0); setTab(TAB.INTAKE); avSub('becoming'); render();
 await new Promise(r=>setTimeout(r,300));
 const o={}, keepA=CURP.avatar, keepS=CURP.story, keepSide=STORE.get(AV_KEY);
 const line='My chest aches and I feel lonely and rejected when my partner goes quiet.';
 CURP.avatar={built:true,at:new Date().toISOString(),pairs:[{be:'Someone who stays close when it gets hard.',notbe:line,seat:'Heart'}]};
 CURP.story={entries:[{t:new Date().toISOString(),text:line,imprints:1,bands:{}}]};
 AV.seat='Heart'; AV.face='story'; AV.tag=null; AV.tagOpen=false; renderAvatar();
 /* the seven points, the tags and the menu are the left rail's Point
    section since 11 December (his red pen), so the page is the host */
 const host=document.body, $=s=>host.querySelector(s);
 o.lede=($('.avh-lede')||{}).textContent;
 /* 20 December (M1): the seven points are the rail's rows, no Point picker */
 o.rings=host.querySelectorAll('#avrail .avr-r[data-avsat]').length;
 o.prose=!!$('.avs-story');
 /* since round LO the menu sits under the ring and the two boxes take the
    ring's two sides, so what the ring must out measure is either column.
    NOT SINCE 6 DECEMBER: his one stage layout puts the figure and the masks
    in two even halves of one frame (avHero, ui/avatarui.js), and the two
    boxes moved to the work row under it. This kept comparing the ring with
    those boxes, and at 1600 with both rails open the work row stands two
    across, so a box measured 430 against a ring of 405 that filled its half
    to the pixel: the check failed on a ring that could not be larger
    without breaking the even halves he ruled. KH's "the majority of the
    space" now reads as the ring filling its own half and out measuring
    what stands beside it, the mask hero. */
 o.hero=$('#avbody .avb-fig').getBoundingClientRect().width;
 o.half=$('#avbody .avs-fighalf').getBoundingClientRect().width;
 o.off=Math.abs(($('#avbody .avb-fig').getBoundingClientRect().left+o.hero/2)-($('#avbody .avs-fighalf').getBoundingClientRect().left+o.half/2));
 o.menu=Math.max(0,...[...host.querySelectorAll('.avmk-hero')].map(x=>x.getBoundingClientRect().width));
 /* 20 December (M1): the tags are the pills a seat row unfurls to. The Point
    section's add, take-off and found-story controls left with it (the write
    door returns with M8 and L5), so a tag is put on and taken off through the
    page's own avTagSet, the call those controls made, and what is read is the
    Heart row's pills, tag by tag. Sad's replacement state is Happy since
    74564639 (CHILD, engine/data/canon.js). */
 const nm=k=>avTagNm(k), pills=()=>{const r=host.querySelector('#avrail .avr-r[data-avrow="Heart"]');
  if(r&&r.getAttribute('aria-expanded')!=='true')r.click();
  return [...host.querySelectorAll('#avrail .avr-r[data-avrow="Heart"]')].map(r=>[...r.closest('.avr-g').querySelectorAll('.avr-bd .avr-p')].map(e=>e.textContent.trim()))[0]||[];};
 o.tags=pills();
 o.charge=avLexOf('Heart','Charge');
 avTagSet('Heart','Betrayal',true,avState()); AV.sig=''; renderAvatar();
 o.added=pills();
 avTagSet('Heart','Sad',false,avState()); AV.sig=''; renderAvatar();
 o.taken=pills();
 o.found=1;
 o.sad=nm('Sad'); o.betrayal=nm('Betrayal');
 const qt=document.querySelector('[data-avtile="questions"]'); qt.click();
 o.iq=!!document.querySelector('#avqslot #iqbody')&&!document.getElementById('iqbody').hidden;
 AV.face='story'; CURP.avatar=keepA; CURP.story=keepS;
 if(keepSide==null)STORE.set(AV_KEY,'{}'); else STORE.set(AV_KEY,keepSide);
 /* ARCHETYPES IS HIDDEN, 18 November (AV_ARCH_SHOWN, ui/avatarui.js), so
    avSub('arch') is refused and this would read Becoming. Hidden is not
    deleted: the view is turned on for these three checks and off again, so
    the wheel that one line brings back is still the one KH ruled. */
 const archWas=AV_ARCH_SHOWN; AV_ARCH_SHOWN=true;
 loadP(PERSON('Marcus')); setTab(TAB.INTAKE); avSub('arch'); render();
 await new Promise(r=>setTimeout(r,300));
 const t=document.getElementById('avbody').innerText;
 o.pct=/\d\s*%|percent/i.test(t+[...document.querySelectorAll('#avbody .av-mk')].map(x=>x.getAttribute('aria-label')+(x.title||'')).join(' '));
 o.emb=[...document.querySelectorAll('#avbody .av-mk')].filter(x=>/, embodied/.test(x.getAttribute('aria-label'))).length;
 o.pill=(document.querySelector('#avbody .avx-emb')||{}).textContent;
 o.threads=document.querySelectorAll('#avbody .avx-row').length;
 avSub('becoming'); AV_ARCH_SHOWN=archWas; loadP(0); render();
 return o;});
/* THE LEDE IS GONE, ROUND LV, REVERSING KH. His own words then: "you're
   setting up your avatar, we want to find out who it needs to become..."
   was the line this check held word for word. His words now: "get rid of
   that text that says 'you're setting up your avatar, we want to find out
   who needs to be' etc." `.avh-lede` no longer exists in avatarui.js at
   all, not merely emptied, so the check now holds the opposite: the host
   carries no lede element rather than one line held constant. */
ok(kh.lede===undefined,'Becoming carries no lede any more, round LV, got '+kh.lede);
ok(kh.rings===7&&!kh.prose,'seven points to select in the Point section, and no seat prose, got '+kh.rings+' rings, prose '+kh.prose);
/* 20 December: the mask hero left the stage with the masks (S1 to S4), so only the
   figure filling its half is held; the comparison with a mask hero is gone */
/* 20 December: with the masks half gone (S1 to S4) the figure stands alone and centred in the
   one half there is, so "fills its half" became "stands centred in it, and is the larger
   part of it": measured 578 in 836, centred to the pixel */
ok(kh.hero>=kh.half*0.6&&kh.off<=2,'the figure stands centred in the stage, no ring round it, figure '
 +Math.round(kh.hero)+' in a half of '+Math.round(kh.half)+', off centre '+Math.round(kh.off));
ok(kh.tags.includes('Sad')&&kh.tags.includes('Happy')&&kh.tags.includes('Rejection'),
 'the found tags are the fetter, its replacement state and the fetter the words named, got '+JSON.stringify(kh.tags));
ok(!kh.tags.includes('Martyrdom')&&!kh.tags.includes('Separation'),
 'and never an address the sniffer\'s arithmetic chose, got '+JSON.stringify(kh.tags));
ok(kh.charge===null,'a glossary word is not a tag');
ok(kh.added.includes(kh.betrayal)&&!kh.taken.includes(kh.sad),'a tag is added from the lexicon and a found one taken off, got '
 +JSON.stringify(kh.added)+' then '+JSON.stringify(kh.taken));
/* 20 December: the found-story list under a tag left with the Point section; no check of it remains */
ok(kh.found===1,'the tag rows are read off the rail, got '+kh.found);
ok(kh.iq,'the intake questions open in the rail from the Questions tile');
ok(!kh.pct,'the archetypes print no percent anywhere, not even in a label');
ok(kh.emb===3&&/^embodied$|^not embodied$/.test(kh.pill||''),'three read as embodied and the detail says which, got '+kh.emb+', '+kh.pill);
ok(kh.threads===3,'and three threads say how it runs through the other patterns, got '+kh.threads);

console.log('\n=== the ritual plan cap is one number, not two ===');
/* THE BOUNDARY AND THE SURFACE HAVE TO AGREE ABOUT FORTY. validateProfile
   refuses a when or a where past RIT_PLAN_MAX and never truncates it, and these
   two inputs are where a person meets that cap. The number used to be typed
   into the markup and absent from the boundary, which is how a five thousand
   character when got onto a record the surface then rendered. Read off the live
   inputs rather than off the source, because the source is not what ships. */
const rp=await page.evaluate(async()=>{
 loadP(PERSON('James')); setTab(TAB.RITUAL);
 await new Promise(r=>setTimeout(r,500));
 /* THE BUILDER NEEDS NO OPENING PRESS AT ALL, round SW: it is drawn on every
    paint since 931b4090 (5 November), with the Cue and Where fields always
    in it, so there has been nothing for this guard to wait for since then.
    It used to read '#lcol [data-act="add"]', the pre-931b4090 "+ New"
    button, which has not existed in this column since, so the guard's own
    click never fired and this already read the fields unconditionally; the
    dead branch is cut rather than kept pointing at a selector nothing has
    matched in three weeks. */
 /* ROUND 9, 19 December (ui/rit9.js): the builder is the New ritual pop-up,
    so its free text is read off that pop-up, opened by its own press. The
    two free text fields there are the name, a practice from the library, and
    where; the time is a time input, which carries no free text to cap. */
 const nb=document.getElementById('ritnew'); if(nb)nb.click();
 const w=document.getElementById('ritname'), e=document.getElementById('ritwhere');
 const out={there:!!(w&&e), cap:(typeof RIT_PLAN_MAX==='number')?RIT_PLAN_MAX:null,
  when:w?w.maxLength:-1, where:e?e.maxLength:-1};
 if(typeof rit9PopShut==='function'&&RIT9.pop)rit9PopShut();
 return out;});
ok(rp.there,'the ritual surface asks a name and where');
ok(rp.cap>0,'the boundary names the cap, '+rp.cap);
ok(rp.when===rp.cap,'the name input carries the boundary\'s cap, '+rp.when+' against '+rp.cap);
ok(rp.where===rp.cap,'and so does the where input, '+rp.where+' against '+rp.cap);

console.log('\n=== a teacher on the compass opens the behaviour complex and adds a starter ritual ===');
/* ROUND PL, J14, replacing the round KQ block that stood here. Pressing a
   teacher's name opens the pole as a pair of behaviours, what is released and
   what is installed, with a few starter rituals toward the second and one
   button to add the picked one through the one writer every ritual uses.
   Measured on the person's own blank profile, since a worked example saves
   nothing. Read off the tables at run time, so no teacher and no step is typed
   here. The pole is Perception because its third eye seat was the one a lookup
   by printed name once missed. */
{
 const tp=await browser.newPage({viewport:{width:1600,height:1000}});
 const terr=[]; tp.on('pageerror',e=>terr.push(e.message));
 await tp.goto(FILE,{waitUntil:'load'}); await booted(tp);
 const o=await tp.evaluate(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms||250));
  /* THE PRESS IS ON THE POLE ITSELF NOW, 30 November. It was the axis row
     in the Compass's side column, and both columns are cut with the figure.
     The view from above is Energetics', and its poles are the press: the
     hit the canvas recorded for PE is pressed as a pointer does it. */
  /* and a pole is only drawn, and only a target, where there is a reading
     to place it (conePlan), so profile 0 is given one first, the way the
     view from above's own block below gives it one */
  loadP(0); for(let a=0;a<63;a++)CURP.intake.answers[a]=5; iqApply(CURP); syncLw();
  CHARGES.forEach(c=>{S.charge[c]=7;});
  CONE.top=true; CONE.shells=false; setTab(TAB.ENERGETICS); await wait(400);
  const i=MIRROR.findIndex(m=>m.k==='PE');
  const hit=(CONE.hits||[]).find(h=>h.m===MIRROR[i]);
  const row=!!hit;
  if(hit){const b=CONE.cv.getBoundingClientRect(), at={clientX:b.left+hit.x,clientY:b.top+hit.y,pointerId:1,bubbles:true};
   CONE.cv.dispatchEvent(new PointerEvent('pointerdown',at)); CONE.cv.dispatchEvent(new PointerEvent('pointerup',at));}
  await wait();
  const box=document.querySelector('#rdrill .tcx'), rc=recipeOf('PE');
  const lis=sel=>box?[...box.querySelectorAll(sel+' li')].map(l=>l.textContent):[];
  const o={row:!!row, box:!!box, pole:box?box.getAttribute('data-tcx'):null,
   line:box?box.querySelector('.ad-nm').textContent.trim():'', want:rc.line,
   credit:box?box.querySelector('.ad-sub').textContent:'',
   rel:lis('.tcx-col:not(.tcx-in)'), ins:lis('.tcx-in'),
   rituals:box?box.querySelectorAll('[data-tcxr]').length:0,
   btn:box&&box.querySelector('[data-tcxgo]')?box.querySelector('[data-tcxgo]').textContent:'',
   draft:box?/first draft/i.test(box.textContent):false,
   text:(document.getElementById('rdrill')||{}).textContent||'',
   oldBlock:!!document.querySelector('#rdrill .tb-rit')};
  o.wantRel=rc.release.slice(); o.wantIns=rc.install.slice(); o.wantN=rc.rituals.length;
  /* no panel opened: return what was found, so the checks below fail by
     name instead of this block throwing and ending the gate */
  if(!box)return o;
  /* pick the second ritual, which must change in place and write nothing */
  const second=box.querySelectorAll('[data-tcxr]')[1];
  second.click(); await wait(80);
  o.picked=second.getAttribute('aria-pressed'); o.firstOff=box.querySelectorAll('[data-tcxr]')[0].getAttribute('aria-pressed');
  o.wroteOnPick=ritPlans().length;
  const id=second.getAttribute('data-tcxr'), rr=recipeRitual(id).ritual;
  o.wantSteps=recipeSteps(rr,ritFor(compute()).tier).steps;
  /* A FAILED WRITE SAYS SO. pSave throwing is the ritual writer's own failure
     path, and the status line must carry it and nothing must be kept */
  const was=window.pSave; window.pSave=function(){throw new Error('disk full');};
  box.querySelector('[data-tcxgo]').click(); await wait(100);
  o.failMsg=(document.getElementById('status')||{}).textContent||'';
  o.failKept=ritPlans().length;
  window.pSave=was;
  document.querySelector('#rdrill [data-tcxgo]').click(); await wait(300);
  const p=ritPlans().filter(x=>x.tc==='PE')[0]||null;
  o.plan=p?{band:p.band,days:p.days,steps:p.steps}:null;
  o.okMsg=(document.getElementById('status')||{}).textContent||'';
  o.active=document.querySelector('#rdrill .tcx-on')?document.querySelector('#rdrill .tcx-on').getAttribute('data-act'):null;
  o.goText=(document.querySelector('#rdrill [data-tcxgo]')||{}).textContent||'';
  o.pickKept=document.querySelector('#rdrill .tcx-on')?document.querySelector('#rdrill .tcx-on').getAttribute('data-tcxr'):null; o.pickWas=id;
  /* on the record since 21 November, practice schema 2 */
  o.saved=((CURP.practice&&CURP.practice.plans)||[]).some(x=>x.tc==='PE');
  /* the inverted end opens the same pair, because it is one pole */
  runTeacherDrill(MIRROR[i],'dn'); await wait(100);
  o.inverted=!!document.querySelector('#rdrill .tcx');
  /* a path standing on no axis opens a panel carrying its own recipe. The
     needle's path badges that also pressed it were deleted with the needle,
     30 November, so the count of their hits went with them */
  const own=PATHS.filter(p=>!MIRROR.some(m=>m.up===p.up&&m.upd===p.upd))[0];
  runPathDrill(own); await wait(100);
  const pb=document.querySelector('#rdrill .tcx');
  o.pathBox=pb?pb.getAttribute('data-tcx'):null; o.pathK=own.k;
  /* the Active list is Goals' Today, and with a ritual running the centre
     opens on the week since round RB, so the list is asked for by its view */
  setTab(TAB.RITUAL); await wait(400);
  /* the Today list's row is gone, 21 November: what a ritual is toward is
     said in its block's pop-up, so the ritual is opened there on today */
  {const st=ritRead(), i=ritWeekDay(st.today,st).findIndex(x=>{const q=x.p||ritSashPlan(x,st.today,st); return q&&q.tc==='PE';});
   o.row=0; if(i>=0){ritSashOpen(st.today,i);
    o.row=[...document.querySelectorAll('#sheet-card .rv-shfor')].map(s=>s.textContent).filter(t=>/(^|, )Toward Discernment/.test(t)).length;
    sheetShut(); RIT.pop=null;}}
  /* a worked example saves nothing, so the panel offers no button. It also
     said so, "is a worked example, so nothing here is saved", and SV19 cut
     that line on his words: "Get rid of Ana is worked example, so nothing is
     saved." The picker already reads "Gordon, example", and with no button
     there is no write to refuse, so the panel now holds neither */
  loadP(PERSON('Gordon')); setTab(TAB.COMPASS); await wait(300);
  runTeacherDrill(MIRROR[i],'up'); await wait(100);
  o.exBtn=!!document.querySelector('#rdrill [data-tcxgo]'); o.exSays=/worked example/.test((document.getElementById('rdrill')||{}).textContent||'');
  return o;});
 ok(o.box&&o.pole==='PE','pressing Buddha on the compass opens the behaviour complex for that pole');
 ok(o.line===o.want,'headed by the pole as one behaviour pair, '+o.line);
 ok(/^Discernment/.test(o.credit)&&!/Buddha/.test(o.credit),'with the pole\'s own word under it and no teacher\'s name, '+o.credit);
 ok(o.rel.join('|')===o.wantRel.join('|')&&o.rel.length>=3&&o.rel.length<=5,'what is released is listed, '+o.rel.length);
 ok(o.ins.join('|')===o.wantIns.join('|')&&o.ins.length>=3&&o.ins.length<=5,'and what is installed, '+o.ins.length);
 ok(o.rituals===o.wantN&&o.rituals>=2&&o.rituals<=3,'with the starter rituals, '+o.rituals);
 ok(o.btn==='Add to my ritual','and one button, '+o.btn);
 ok(o.draft,'and a line that this is a first draft');
 ok(!/%/.test(o.text)&&!/puts you at/.test(o.text),'no percent and no position score on the panel');
 ok(!o.oldBlock,'and the old two step ritual section is gone from it');
 ok(o.picked==='true'&&o.firstOff==='false'&&o.wroteOnPick===0,'picking a ritual changes the pick in place and writes nothing');
 ok(/Could not save/.test(o.failMsg)&&o.failKept===0,'a failed write is said through status and keeps nothing, '+JSON.stringify(o.failMsg));
 ok(o.plan&&o.plan.band==='3rd Eye'&&o.plan.days===7&&o.plan.steps.join()===o.wantSteps.join(),
  'Add keeps the picked ritual at the third eye for a week, '+JSON.stringify(o.plan)+' against '+o.wantSteps.join());
 ok(/^Added/.test(o.okMsg),'and says it was added through status, '+o.okMsg);
 ok(o.saved,'it is in the store beside the record, carrying the teacher');
 ok(o.active==='1'&&o.goText==='Open the ritual'&&o.pickKept===o.pickWas,'the card then says Active, keeps the pick and offers the ritual page, '+o.active+' '+o.goText);
 ok(o.inverted,'the inverted end opens the same pair');
 ok(o.pathBox===o.pathK,'a path on no axis opens its own recipe, '+o.pathBox);
 ok(o.row===1,'and the Active list names the teacher, '+o.row);
 ok(!o.exBtn&&!o.exSays,'a worked example offers no button, and no line saying it is one');
 ok(terr.length===0,'no errors, '+terr.join(' | '));
 await tp.close();
}

console.log('\n=== a release can be ended from its opening ===');
/* Round OZ, his words: "I can't even end the screen now. Priority." The
   opening and the welcome carried Skip and Pause and nothing that left. */
{
 const tp=await browser.newPage({viewport:{width:1600,height:1000}});
 const terr=[]; tp.on('pageerror',e=>terr.push(e.message));
 await tp.goto(FILE,{waitUntil:'load'}); await booted(tp);
 const o=await tp.evaluate(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  /* on the person's own profile carrying Gordon's charge in the working
     state only: a worked example is show only from 16 October and its card
     offers no Begin (engine/showonly.js) */
  loadP(PEOPLE.findIndex(x=>x.nm==='Gordon'));
  var bc=Object.assign({},S.charge), br=Object.assign({},S.replace);
  loadP(0); CHARGES.forEach(function(k){S.charge[k]=bc[k]; S.replace[k]=br[k];}); compute();
  var q=['Root','3rd Eye','Heart'].map(function(s){return NODES.filter(function(n){return n.cf&&n.b===s;})[0].i;});
  relPick(q); document.getElementById('relgo').click(); await wait(300);
  const o={phase:RUN.phase, has:!!document.getElementById('relstop'), before:RUN.log.length};
  document.getElementById('relstop').click(); await wait(300);
  o.open=RUN.open; o.after=RUN.phase; o.hidden=getComputedStyle(document.getElementById('rel')).display;
  o.wrote=RUN.log.length; return o;});
 ok(o.phase==='welcome'&&o.has,'the opening offers an End control, '+JSON.stringify(o));
 ok(o.open===false&&o.hidden==='none'&&o.after==='idle','and pressing it closes the release, '+JSON.stringify(o));
 ok(o.wrote===o.before,'having committed nothing');
 ok(terr.length===0,'no errors, '+terr.join(' | '));
 await tp.close();
}

console.log('\n=== the welcome after paying shows once and says the loop ===');
{
 const tp=await browser.newPage({viewport:{width:1600,height:1000}});
 const terr=[]; tp.on('pageerror',e=>terr.push(e.message));
 await tp.goto(FILE,{waitUntil:'load'}); await booted(tp);
 const o=await tp.evaluate(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  loadP(0);
  const first=paidWelcomeOpen(), h=document.getElementById('paidwelcome');
  const txt=h.textContent, shown=getComputedStyle(h).display;
  document.getElementById('pwgo').click(); await wait(700);
  return {first,txt,shown,hidden:getComputedStyle(h).display,onStory:S.tab===TAB.STORY,again:paidWelcomeOpen(),flag:!!(CURP.ui&&CURP.ui.paidWelcomed)};});
 ok(o.first&&o.shown==='flex','it opens when a payment has landed');
 ok(/loop/i.test(o.txt)&&/journal/i.test(o.txt)&&/ten minutes a day/i.test(o.txt),'and tells them the loop, the journal and ten minutes a day, '+o.txt);
 ok(o.hidden==='none'&&o.onStory,'Go to the journal closes it and lands on the journal');
 ok(o.flag&&o.again===false,'and it never opens twice on the same record');
 ok(terr.length===0,'no errors, '+terr.join(' | '));
 await tp.close();
}

console.log('\n=== the voice: OpenAI only, no sign in needed, and a failure is silence with a word, never another voice ===');
/* The OpenAI path (ui/sound.js, THE STUDIO VOICE), which is the only voice
   there is: the owner ruled on 9 October that the audio must not default to
   the browser's own voice, and there is no fallback to it, and then that it
   must be automatic, with no sign in. The Worker is faked with a route, so the
   binary half of authCall is held by a real request and a real Blob, and
   nothing leaves the machine. Then the walker's seam, relSay, with authVoice
   stubbed, because what is held there is the decision and not the sound card.
   tests/voice.js holds the same contract end to end. */
{
 const tp=await browser.newPage({viewport:{width:1600,height:1000}});
 const terr=[]; tp.on('pageerror',e=>terr.push(e.message));
 await tp.goto(FILE,{waitUntil:'load'}); await booted(tp);
 const reqs=[];
 await tp.route('https://voice.stub.test/**',r=>{
  const b=JSON.parse(r.request().postData()||'{}');
  reqs.push({auth:r.request().headers()['authorization']||'', body:b});
  if(b.text==='refused')return r.fulfill({status:503,contentType:'application/json',body:JSON.stringify({error:'the voice is not connected on this server yet: OPENAI_API_KEY is not set'})});
  return r.fulfill({status:200,contentType:'audio/mpeg',body:Buffer.from([0x49,0x44,0x33,4])});});
 const o=await tp.evaluate(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  /* a spy where the browser's own speech call is: nothing may reach it */
  window.__ss=0; try{ if(window.speechSynthesis)speechSynthesis.speak=function(){window.__ss++;}; }catch(e){}
  loadP(0); const api0=AUTH_API, av0=authVoice; AUTH_API='https://voice.stub.test';
  const out={};
  authForget();
  out.outRow=relVoiceRow(); out.outOn=relVoiceOn();
  out.outCall=await authVoice('I let go of fear.','list'); out.outSize=out.outCall.blob&&out.outCall.blob.size;
  out.dev=(typeof STORE!=='undefined'&&STORE_BOUND)?STORE.get('source.voicedev'):null;
  out.outCall2=await authVoice('I let go of shame.','list');
  authKeep({token:'tok_test',email:'v@x.co'});
  out.inRow=relVoiceRow(); out.blankOn=relVoiceOn();
  out.real=await authVoice('I let go of fear.','list'); out.realSize=out.real.blob&&out.real.blob.size;
  authForget();
  out.refused=await authVoice('refused','list');
  CURP.ui.voice=false; out.offOn=relVoiceOn(); out.offSay=relSay({kind:'pass',text:'I let go of fear.'},function(){},function(){});
  CURP.ui.voice=true; out.chosenOn=relVoiceOn();
  /* the server is not set up: the line is NOT said in any other voice, the run says why, and goes on at reading pace */
  const asked=[]; let failed=0; RUN.studioLost=false;
  authVoice=function(t,s){ asked.push(s); return Promise.resolve({ok:false,status:503}); };
  relSay({kind:'pass',text:'I let go of fear.'},function(){},function(){failed++;}); await wait(30);
  out.asked=asked.slice(); out.failed=failed; out.lost=RUN.studioLost;
  out.status=document.getElementById('status').textContent;
  out.second=relSay({kind:'pass',text:'I let go of shame.'},function(){},function(){}); await wait(30);
  out.askedAfter=asked.length;
  /* the frame is the slower style, the list the steadier one */
  RUN.studioLost=false; asked.length=0;
  relSay({kind:'cool',text:'Stop the work. Stay where you are.'},function(){},function(){}); await wait(30);
  out.frame=asked[0];
  /* a late line never plays over the line the run moved on to */
  RUN.studioLost=false; let fired=0;
  authVoice=function(){ return new Promise(r=>setTimeout(()=>r({ok:true,blob:new Blob([new Uint8Array([0x49,0x44,0x33,4])],{type:'audio/mpeg'})}),60)); };
  speakStudio('I let go of fear.',1,'list',function(){fired++;},function(){fired++;}); speakStop(); await wait(150);
  out.lateEl=STUDIO.el; out.lateFired=fired;
  out.ss=window.__ss;
  authVoice=av0; AUTH_API=api0; RUN.studioLost=false; authForget();
  return out;});
 ok(o.outOn===true&&/AI narration by OpenAI/.test(o.outRow),'signed out the voice is on and the switch says who speaks the line: no sign in is asked for');
 ok(o.outCall.ok===true&&o.outSize===4,'and a signed out request is answered with the audio bytes, '+JSON.stringify(o.outCall));
 const anon=reqs.filter(q=>!q.auth);
 ok(anon.length>=2&&anon.every(q=>typeof q.body.device==='string'&&/^[A-Za-z0-9_-]{16,64}$/.test(q.body.device)&&q.body.voice==='marin'&&Object.keys(q.body).sort().join()==='device,style,text,voice'),'it sends the line, its style and a device code and nothing else, with no session, '+JSON.stringify(anon.slice(0,1)));
 ok(anon.length>=2&&anon[0].body.device===anon[1].body.device&&o.dev===anon[0].body.device,'the same device code every time, and kept in the browser, '+o.dev);
 ok(/AI narration by OpenAI/.test(o.inRow)&&o.blankOn===true,'signed in, the same switch, on until the person turns it off');
 const inn=reqs.filter(q=>q.auth);
 ok(inn.length===1&&inn[0].auth==='Bearer tok_test'&&inn[0].body.voice==='marin'&&Object.keys(inn[0].body).sort().join()==='style,text,voice','signed in it sends the session and no device code, '+JSON.stringify(inn[0]));
 ok(o.real.ok===true&&o.realSize===4,'a yes from the server comes back as the audio bytes, '+JSON.stringify(o.real));
 ok(o.refused.ok===false&&o.refused.status===503,'a refusal comes back as its status, '+JSON.stringify(o.refused));
 ok(o.offOn===false&&o.offSay===false,'switched off, nothing is said and nothing is asked');
 ok(o.chosenOn===true,'switched on again, the run uses it');
 ok(o.asked[0]==='list'&&o.failed===1,'a refused line is reported once and is not said by anything else, '+JSON.stringify(o));
 ok(o.lost===true&&/not switched on at the server/.test(o.status)&&/reads on the screen/.test(o.status)&&!/OPENAI|API_KEY/.test(o.status),'the run says why in words, never the server setting, and says it reads on the screen, '+o.status);
 ok(o.second===false&&o.askedAfter===1,'and the rest of the run does not ask again');
 ok(o.frame==='frame','the words around the list ask for the frame style');
 ok(o.lateEl===null&&o.lateFired===0,'a line that arrives after a stop never plays and never reports');
 ok(o.ss===0,'the browser\'s own speech was called '+o.ss+' times, and it must be none');
 ok(terr.length===0,'no errors, '+terr.join(' | '));
 await tp.close();
}

console.log('\n=== the teacher panel prints no position and no load ===');
/* WAS "the teacher drill and the Compass panel read one axis position", found
   by the teachers design review: the drill handed mirrorAt a fraction where it
   takes the mean charge out of ten, so 95 of 120 persona by axis readings
   differed from the Compass panel, by up to 38 points. Round PL, J14 took both
   numbers off the panel on the ruling that it carries no percent and no score,
   which removes that defect class and not only that instance. What is held is
   the other half of the rule: the panel prints neither, on every axis, for the
   heaviest person in the roster, by name, and it still opens on every one. */
{
 const tp=await browser.newPage({viewport:{width:1600,height:1000}});
 const terr=[]; tp.on('pageerror',e=>terr.push(e.message));
 await tp.goto(FILE,{waitUntil:'load'}); await booted(tp);
 const rows=await tp.evaluate(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms||120));
  loadP(PERSON('Gordon')); setTab(TAB.COMPASS); await wait(400);
  const out=[];
  for(const m of MIRROR){
   runTeacherDrill(m,'up'); await wait(60);
   const t=(document.getElementById('rdrill')||{}).textContent||'';
   out.push({k:m.k, opens:!!document.querySelector('#rdrill .tcx[data-tcx="'+m.k+'"]'),
    pct:/%/.test(t), at:/puts you at|carrying|integrity reads/.test(t)});}
  return {out,n:MIRROR.length};});
 ok(rows.out.length===rows.n&&rows.n>0&&rows.out.every(r=>r.opens),'the panel opens on every axis, '+rows.out.filter(r=>!r.opens).map(r=>r.k).join(' '));
 ok(rows.out.every(r=>!r.pct&&!r.at),'and prints no percent, no load and no position on any of them: '+rows.out.filter(r=>r.pct||r.at).map(r=>r.k).join(' '));
 ok(terr.length===0,'no errors, '+terr.join(' | '));
 await tp.close();
}

console.log('\n=== the child pattern is found, marked and located ===');
/* THE COUNT IS READ OFF THE RUN AND NEVER TYPED HERE.

   childFound is the engine's answer and the panel is the rendering of it, so
   what this asserts is that the two agree, address by address, and that the
   blank profile lights nothing because nothing has been found. A number typed
   into this file would be the tenth time this repository has been bitten by
   exactly that, and the reading is his to rule on anyway: CHILD_READ is an
   assumption and the count moves by an order of magnitude if he moves it.

   The blank case is first and it is deliberately first. Every surface here
   opens to somebody who has entered nothing, and a panel announcing a special
   finding about a person who has not written a word is the worst version of
   this feature. */
{
 const kp=await browser.newPage({viewport:{width:1600,height:1000}});
 await kp.goto(FILE,{waitUntil:'load'}); await booted(kp);
 const blank=await kp.evaluate(async()=>{
  /* #imp is the Imprints page's since 27 November */
  setTab(TAB.IMPRINTS);
  await new Promise(r=>setTimeout(r,200));
  /* CHILD IS ITS OWN TAB NOW, 1 December, the same door every other
     grouping already gets, so its button (data-ig="child") reads "Child
     emotions" in the row of tabs whether or not anything is found, the
     same as Point or Charge would. What stays absent on a blank profile
     is the FIGURE, the count badge beside the header's own label, which
     this file's own header render only ever writes when kids.length is
     truthy (ui/imprints.js), never as a zero. */
  return {engine:childFound(compute()).n,
   pills:document.querySelectorAll('#imp .ip.kid').length,
   rows:document.querySelectorAll('#imp .ip-kr').length,
   figure:/Child emotions<\/span><span class="ip-n">\d/.test(document.getElementById('imp').innerHTML),
   held:compute().loaded.length};});
 ok(blank.held===0,'the blank profile holds nothing, got '+blank.held);
 ok(blank.engine===0,'and the engine finds no child pattern on it, got '+blank.engine);
 ok(blank.pills===0,'no pill is marked, got '+blank.pills);
 ok(blank.rows===0,'nothing is located, got '+blank.rows);
 ok(blank.figure===false,'and the figure is absent rather than reading nought');
 console.log('  blank      '+blank.pills+' marked, '+blank.rows+' located');
 const on=await kp.evaluate(async()=>{
  loadP(GORDON()); setTab(TAB.IMPRINTS); render();
  await new Promise(r=>setTimeout(r,250));
  const k=childFound(compute());
  const pills=[...document.querySelectorAll('#imp .ip.kid')].map(e=>+e.dataset.imp);
  /* a located row (.ip-kr) only prints under the Child emotions tab itself
     (ui/imprints.js's own IMP_GROUP==='child' branch), one door among six,
     the same as a Point row only prints under Point. A real press opens
     it, the same route impWire wires for every tab. */
  const childTab=document.querySelector('#imp [data-ig="child"]');
  if(childTab)childTab.click();
  await new Promise(r=>setTimeout(r,100));
  return {read:k.read, n:k.n, ids:k.found.map(x=>x.at.i), pills:pills,
   rows:[...document.querySelectorAll('#imp .ip-kr')].map(e=>e.textContent),
   held:compute().loaded.length,
   figure:(document.querySelector('#imp .ip-hd')||{}).textContent||''};});
 ok(on.n>0,'the loaded profile finds at least one, got '+on.n);
 ok(on.pills.length===on.n,
  'the panel marks exactly what the engine found, '+on.pills.length+' against '+on.n);
 ok(on.ids.slice().sort().join()===on.pills.slice().sort().join(),
  'and it marks the same addresses, engine '+on.ids.join(' ')+' against panel '+on.pills.join(' '));
 ok(on.rows.length===on.n,'every one of them is located, '+on.rows.length+' rows against '+on.n);
 /* a located row has to say where, or it is a list of names and not a
    location. The seat is the word the rest of the product uses for where. */
 const noWhere=on.rows.filter(t=>!/at the /.test(t));
 ok(noWhere.length===0,noWhere.length+' located rows say where');
 ok(on.n<=on.held,'and the child figure cannot exceed the held figure, '
  +on.n+' of '+on.held);
 ok(new RegExp('Childemotions'+on.n).test(on.figure.replace(/\s+/g,'')),
  'the header carries the figure beside its own label, got '
  +JSON.stringify(on.figure.replace(/\s+/g,' ').trim().slice(0,60)));
 console.log('  reading    '+on.read);
 console.log('  loaded     '+on.pills.length+' marked, '+on.rows.length
  +' located, of '+on.held+' held');
 on.rows.forEach(t=>console.log('    '+t.replace(/\s+/g,' ')));
 await kp.close();
}

console.log('\n=== one seed, so both doors read the same empty profile ===');
/* TWO DOORS ONTO ONE RECORD READ TWO DIFFERENT NUMBERS.

   An unmeasured law was seeded three times: a literal in engine/core.js,
   LAW_DEFAULT in engine/schema.js for the same purpose, and 6.5 in
   ui/personas.js with a fallback of 5.5 beneath it. Measured on the shipped
   build, same page, same empty profile: loadP(0) read CQ 42.25 and
   blankProfile plus loadProfile read 36.00. loadP(0) is every route a person
   takes to their own record, so the reading a stranger was shown on arrival
   was the one nobody could reproduce from the engine.

   Both doors are opened here in one page rather than comparing a browser
   number against a node number, because a cross process comparison would fail
   for a dozen reasons that are not this defect. */
{
 const sd=await browser.newPage({viewport:{width:1600,height:1000}});
 await sd.goto(FILE,{waitUntil:'load'}); await booted(sd);
 const seed=await sd.evaluate(()=>{
  loadP(0);
  const app={cq:+compute().CQ.toFixed(2), unread:!!compute().unread,
   seeds:[...new Set(SINAMES.map(l=>S.law[l]))]};
  const p=blankProfile('gate'); loadProfile(p);
  const eng={cq:+compute().CQ.toFixed(2), unread:!!compute().unread,
   seeds:[...new Set(SINAMES.map(l=>S.law[l]))]};
  return {app, eng, dflt:(typeof LAW_DEFAULT==='number'?LAW_DEFAULT:null),
   lawset:LAWSET.You, fallback:lawsFor({nm:'nobody in any table'})};});
 ok(seed.app.cq===seed.eng.cq,
  'the two doors read one empty profile the same, the app '+seed.app.cq
  +' and the boundary '+seed.eng.cq);
 ok(seed.app.seeds.length===1&&seed.eng.seeds.length===1,
  'each door seeds one value, '+seed.app.seeds.length+' and '+seed.eng.seeds.length);
 ok(seed.app.seeds[0]===seed.dflt,'and the app door uses the exported seed, '
  +seed.app.seeds[0]+' against '+seed.dflt);
 ok(seed.eng.seeds[0]===seed.dflt,'and so does the boundary, '
  +seed.eng.seeds[0]+' against '+seed.dflt);
 /* the two renderer literals, by the tables that held them */
 ok(seed.lawset&&seed.lawset._===seed.dflt,
  'the custom persona table carries the seed rather than one of its own, '
  +JSON.stringify(seed.lawset));
 ok(seed.fallback&&seed.fallback._===seed.dflt,
  'and so does the guard for a persona with no table, '+JSON.stringify(seed.fallback));
 ok(seed.app.unread&&seed.eng.unread,'and neither door claims the field was read');
 console.log('  seed '+seed.dflt+'  app '+seed.app.cq+'  boundary '+seed.eng.cq);
 await sd.close();
}

console.log('\n=== the release panel quotes a price it then charges ===');
/* THE PANEL QUOTED A PRICE AND NOTHING ENFORCED IT.

   Measured on the shipped build, the person's own record carrying charge, a
   free plan with the gift spent and base at 100: relLeft() read 0, the panel
   printed "25 patterns of the 0 you have left", Begin was offered, and the run
   went ahead. 110 unique patterns before it and 135 after, with relLeft() still
   reading 0 because the subtraction clamps at nought, so the overspend was
   invisible before, during and after. This is the one panel in the product that
   quotes a price, and it sits directly under the paid tiers.

   Two things are asserted and the second is the one that matters. Nought left
   means there is no run to begin, refused at the door, which is the only place
   a refusal is allowed: stopping a walk already under way is a worse failure
   than a wrong label, because the person has sat down and half a release is
   neither a release nor a refund. And a partial allowance is a SHORTER run and
   never a refused one, quoted at what it spends, because somebody with three
   patterns left should get three rather than nothing.

   The run is walked by setting the index to the end of the plan and committing,
   which is what the ticker does when it runs out of lines. Waiting out twenty
   five real ticks at 2.2 seconds each is fifty five seconds of gate. */
{
 const rl=await browser.newPage({viewport:{width:1600,height:1000}});
 await rl.goto(FILE,{waitUntil:'load'}); await booted(rl);
 const run=await rl.evaluate(async unique=>{
  loadP(0);
  CHARGES.forEach(c=>{S.charge[c]=7;});
  CURP.meter={lines:unique,unique:[],first:null,last:null};
  for(let i=0;i<unique;i++)CURP.meter.unique.push('seed'+i+':Rlimit:0');
  CURP.plan={tier:'free',status:'',granted:0,carried:0,base:100,since:null,until:null};
  const ids=compute().carrying.slice(0,8).map(n=>n.i);
  const left=relLeft();
  relPick(ids);
  await new Promise(r=>setTimeout(r,120));
  const host=document.getElementById('rel');
  const txt=e=>{const n=host.querySelector(e);return n?n.textContent.trim():'';};
  const out={left, addresses:RUN.queue.length, plan:(RUN.plan||[]).length,
   sub:txt('.rel-sub'), note:txt('.rel-note'),
   begin:!!document.getElementById('relgo'),
   route:!!document.getElementById('relplan'),
   label:(document.getElementById('relplan')||{}).textContent||'',
   before:CURP.meter.unique.length};
  /* ROUND NZ. The route lands on the tiers, not on whichever account section
     was last open, which by default is the sign in form. */
  const rp=document.getElementById('relplan');
  /* 17 OCTOBER. The route opens the paywall over the screen, with nothing
     marked because nothing locked was pressed, the same door a lock's See
     tiers opens (ui/paywall.js). It still never lands on the sign in form. */
  if(rp){ACC_OPEN='account'; const t0=S.tab; rp.click(); await new Promise(r=>setTimeout(r,120));
   out.landed=paywallIsOpen()&&PW.k===null&&PW.door===null&&S.tab===t0&&ACC_OPEN==='account'
    &&document.querySelectorAll('#paywall .pw-c').length>0;
   paywallClose(); setTab(TAB.FIELD);}
  if(out.begin){RUN.phase='run'; RUN.idx=RUN.plan.length; relCoolDown();}
  out.after=CURP.meter.unique.length;
  out.spent=out.after-out.before;
  return out;},110);
 ok(run.left===0,'the gift spent and the week spent leaves nothing, got '+run.left);
 ok(run.addresses>0,'eight addresses are still picked, got '+run.addresses);
 ok(run.plan===0,'and there is no plan to sell, got '+run.plan);
 ok(run.begin===false,'so Begin is not offered at all, rather than offered and disabled');
 ok(run.route===true,'and the panel routes to the one thing that changes the answer');
 ok(run.label==='See the tiers'&&run.landed===true,
  'and the route opens the paywall with the tiers, not the last account section: '
  +JSON.stringify(run.label)+' landed '+run.landed);
 ok(run.spent===0,'and nothing is spent, '+run.spent+' patterns went out the door');
 ok(!/\b0 patterns of the 0\b/.test(run.sub),
  'the panel does not quote a price of nought against an allowance of nought, got '
  +JSON.stringify(run.sub));
 /* the reason is the empty card's since 17 October (tests/allowance.js): what
    is spent, in the period's own word, and not the word allowance */
 ok(/^This week's new patterns are all opened\./.test(run.note),'and the refusal says why, got '+JSON.stringify(run.note));
 console.log('  spent      '+JSON.stringify(run.note));
 /* AND THE PARTIAL CASE, which is the half a refusal would have broken. */
 const part=await rl.evaluate(async unique=>{
  loadP(0);
  CHARGES.forEach(c=>{S.charge[c]=7;});
  CURP.meter={lines:unique,unique:[],first:null,last:null};
  for(let i=0;i<unique;i++)CURP.meter.unique.push('seed'+i+':Rlimit:0');
  CURP.plan={tier:'free',status:'',granted:0,carried:0,base:100,since:null,until:null};
  const ids=compute().carrying.slice(0,8).map(n=>n.i);
  const left=relLeft();
  relPick(ids);
  await new Promise(r=>setTimeout(r,120));
  const host=document.getElementById('rel');
  const txt=e=>{const n=host.querySelector(e);return n?n.textContent.trim():'';};
  const out={left, plan:(RUN.plan||[]).length, sub:txt('.rel-sub'), note:txt('.rel-note'),
   begin:!!document.getElementById('relgo'), before:CURP.meter.unique.length};
  if(out.begin){RUN.phase='run'; RUN.idx=RUN.plan.length; relCoolDown();}
  out.spent=CURP.meter.unique.length-out.before;
  return out;},102);
 /* TWO OF THE WEEK SPENT AND NOT SEVEN, 17 October. Three left is less than
    one whole address, and a run opens whole addresses only now (meterPlanWhole,
    engine/schema.js), so three left plans nothing new and the card offers the
    rerun: tests/allowance.js holds that case. Eight left is the shorter run. */
 ok(part.left>0,'two of the week spent leaves some, got '+part.left);
 ok(part.begin===true,'a short allowance is a shorter run and not a refused one');
 ok(part.plan===part.left,'the plan is exactly what is left, '+part.plan
  +' against '+part.left);
 ok(part.spent===part.plan,'and the run spends exactly what the panel quoted, '
  +part.spent+' against '+part.plan);
 /* the price sentence that stood here was struck at round IG. What the
    panel owes a short allowance now is a run and not a quote: the plan above
    is exactly what is left and the run spends exactly that. */
 /* and one line says the run is shorter than what was picked, which is not a
    price: it names addresses and room, never a count of patterns or what is
    left, so round IG's cut stands (relShortSay, ui/release.js) */
 ok(part.sub===''&&/^This run opens \d+ new address(es)?\. This week has room for \d+, and you picked \d+\.$/.test(part.note)
  &&!/left|patterns? of/.test(part.note),
  'and the panel quotes no price for it, only that it is shorter, got '
  +JSON.stringify([part.sub,part.note]));
 await rl.close();
}

console.log('\n=== a rerun is picked on purpose, priced before it starts, and charges nothing, 22.K17 ===');
/* DECISIONS.md: "Anything already opened may be rerun without limit and
   without cost, forever", and "a rerun is a deliberate act". The engine gate
   holds the arithmetic (tests/engine.js 38b). This holds the panel: the
   choice is offered only where something is open, it opens on New every
   time, Rerun says its price before Run release, a spent allowance still
   reruns, and the commit leaves the allowance where it was. The record is
   the person's own, one address run once through the panel's own plan and
   the rest of the allowance spent, so the new route is shut. */
{
 const rp=await browser.newPage({viewport:{width:1600,height:1000}});
 await rp.goto(FILE,{waitUntil:'load'}); await booted(rp);
 const o=await rp.evaluate(async()=>{
  loadP(0);
  CHARGES.forEach(c=>{S.charge[c]=7;});
  const ids=compute().carrying.slice(0,2).map(n=>n.i);
  relPick([ids[0]]); RUN.phase='run'; RUN.idx=RUN.plan.length; relCoolDown(); relClose();
  const opened=CURP.meter.unique.slice();
  for(let i=0;CURP.meter.unique.length<110;i++)CURP.meter.unique.push('seed'+i+':Rlimit:0');
  CURP.plan={tier:'free',status:'',granted:0,carried:0,base:100,since:null,until:null};
  const host=document.getElementById('rel'), pressed=k=>{
   const b=host.querySelector('[data-relmode="'+k+'"]'); return b?b.getAttribute('aria-pressed'):null;};
  /* nothing open at the second address alone, so no choice is offered */
  relPick([ids[1]]);
  const out={opened:opened.length, bare:pressed('rerun')};
  relPick(ids);
  out.left0=relLeft(); out.newOn=pressed('new'); out.rerunOn=pressed('rerun');
  out.beginNew=!!document.getElementById('relgo');
  /* THE EMPTY CARD'S FIRST PRESS IS RERUN THESE SINCE 17 OCTOBER, and the
     toggle is not drawn on it (tests/allowance.js holds the press itself). The
     rerun setup below is relMode(true), which both the toggle and that press
     call, so what is asserted about the rerun card is unchanged. */
  out.again=(document.getElementById('relrerun')||{}).textContent||''; out.rerunAt0=RUN.rerun;
  relMode(true);
  out.rerunOn2=pressed('rerun'); out.rerun=RUN.rerun;
  out.note=(host.querySelector('.rel-note')||{}).textContent||'';
  out.beginRerun=!!document.getElementById('relgo');
  out.queue=RUN.queue.length; out.plan=RUN.plan.slice();
  out.allOpen=RUN.plan.every(k=>opened.indexOf(k)>=0);
  out.time=((host.querySelector('.rel-time')||{}).textContent||'');
  const u0=CURP.meter.unique.length, l0=CURP.meter.lines;
  RUN.phase='run'; RUN.idx=RUN.plan.length; relCoolDown();
  out.spent=CURP.meter.unique.length-u0; out.lines=CURP.meter.lines-l0;
  out.left1=relLeft(); out.metered=!!(RUN.meter&&RUN.meter.rerun); out.log=RUN.log.length;
  relClose();
  /* and the next pick opens on New again, never carried over */
  relPick(ids); out.after=pressed('new'); out.afterRerun=RUN.rerun; relClose();
  return out;});
 ok(o.opened===4,'one address run once opens four lines, got '+o.opened);
 ok(o.bare===null,'an address with nothing open is offered no rerun');
 ok(o.left0===0,'the allowance is spent, got '+o.left0);
 ok(o.rerunAt0===false&&o.newOn===null&&o.rerunOn===null&&o.again==='Rerun these',
  'the spent panel opens on New, never on Rerun, and offers the rerun as its first press: '
  +JSON.stringify([o.rerunAt0,o.newOn,o.rerunOn,o.again]));
 ok(o.beginNew===false,'and with nothing left New offers no run, as before');
 ok(o.rerunOn2==='true'&&o.rerun===true,'pressing Rerun picks the rerun');
 ok(/costs nothing/.test(o.note),'and its price is said before it begins, got '+JSON.stringify(o.note));
 ok(/1 address you picked has nothing open yet/.test(o.note),
  'and it says which part of the pick it leaves out, got '+JSON.stringify(o.note));
 ok(o.beginRerun===true,'a spent allowance still reruns');
 ok(o.queue===1&&o.plan.length===4&&o.allOpen,
  'over the one address with ground open, four lines, every one already open: '+o.plan.join(' '));
 ok(/^\d+:\d\d$/.test(o.time)&&o.time!=='0:00','and the time it will take is shown, '+o.time);
 ok(o.metered&&o.spent===0,'the commit goes through meterRerun and spends nothing, '+o.spent);
 ok(o.lines===4,'while the four lines are counted as spoken, '+o.lines);
 ok(o.left1===0,'and the allowance reads what it read before, '+o.left1);
 ok(o.log===1,'only the address reached is released, '+o.log+' in the log');
 /* on New, never carried over. The spent card draws no toggle since 17
    October, so New is read off RUN.rerun and the empty card's own press */
 ok(o.after===null&&o.afterRerun===false,'and the next pick opens on New again: '+JSON.stringify([o.after,o.afterRerun]));
 console.log('  rerun      '+JSON.stringify(o.note));
 await rp.close();
}

console.log('\n=== a release lifts the laws at its seat, and the undo arrow takes it back ===');
/* CORRECTED 25 SEPTEMBER, AFTER SHIP. "Those 15k releases raised my CQ." The
   engine gate drives the lift headlessly (tests/engine.js 36b and 36e). This is
   the same thing through the panel a person presses, on their own record with
   every law answered through the intake, so what is under test is the wiring:
   relCoolDown hands the meter's new ground to releaseWork, only the laws at the
   seats that ground sits at move, CQ rises by exactly those laws over 210 and
   by a fraction of a point, a rerun of the same ground adds nothing, and the
   undo arrow takes the lift back with the release. */
{
 const lf=await browser.newPage({viewport:{width:1600,height:1000}});
 await lf.goto(FILE,{waitUntil:'load'}); await booted(lf);
 const o=await lf.evaluate(async()=>{
  loadP(0);
  for(let i=0;i<63;i++)CURP.intake.answers[i]=5;
  iqApply(CURP); syncLw();
  CHARGES.forEach(c=>{S.charge[c]=7;});
  const r0=compute(), law0={}; SINAMES.forEach(l=>{law0[l]=lawNow(l);});
  relPick(r0.carrying.slice(0,6).map(n=>n.i));
  const plan=(RUN.plan||[]).slice();
  RUN.phase='run'; RUN.idx=RUN.plan.length; relCoolDown();
  const fresh=(RUN.meter&&RUN.meter.fresh)||[], seat={};
  fresh.forEach(k=>{const b=BY[+k.split(':')[0]].b; seat[b]=(seat[b]||0)+1;});
  const r1=compute();
  const moved=SINAMES.filter(l=>lawNow(l)!==law0[l]).sort();
  const want=SI.filter(l=>seat[l.b]).map(l=>l.nm).sort();
  const sum=SINAMES.reduce((a,l)=>a+lawNow(l)-law0[l],0)/210*100;
  const out={plan:plan.length, fresh:fresh.length, seats:Object.keys(seat), moved, want,
   cq0:r0.CQ, cq1:r1.CQ, sum, answered:r0.answered};
  relClose();
  /* the same ground again: a rerun is free and lifts nothing */
  const wk=JSON.stringify(CURP.work), c2=compute().CQ;
  CHARGES.forEach(c=>{S.charge[c]=7;});
  RUN.queue=[]; RUN.plan=plan; RUN.done=false; RUN.open=true; RUN.log=[];
  RUN.phase='run'; RUN.idx=plan.length; relCoolDown(); relClose();
  out.rerunFresh=((RUN.meter&&RUN.meter.fresh)||[]).length;
  out.rerunSame=(JSON.stringify(CURP.work)===wk&&compute().CQ===c2);
  /* and back, through the arrow a person presses, twice: the rerun, then the release */
  const ub=document.getElementById('undobtn');
  ub.onclick(); ub.onclick();
  out.undoCq=compute().CQ; out.undoWork=JSON.stringify(CURP.work||{});
  return out;});
 ok(o.answered===21,'every law answered through the intake, '+o.answered);
 ok(o.fresh>0&&o.fresh===o.plan,'the run opened new ground, '+o.fresh+' of a plan of '+o.plan);
 ok(o.moved.length>0&&o.moved.join()===o.want.join(),
  'the laws that moved are exactly the laws at the seats it opened, '+o.seats.join(', ')+': '+o.moved.join(', '));
 ok(o.cq1>o.cq0,'and CQ rose, '+o.cq0.toFixed(3)+' to '+o.cq1.toFixed(3));
 ok(Math.abs((o.cq1-o.cq0)-o.sum)<1e-9,'by exactly those laws over 210 and nothing else');
 ok(o.cq1-o.cq0<0.5,'by a fraction of a point, '+(o.cq1-o.cq0).toFixed(3)+', which is his "you may not see CQ move"');
 ok(o.rerunFresh===0&&o.rerunSame,'the same ground again opens nothing and lifts nothing');
 ok(Math.abs(o.undoCq-o.cq0)<1e-9&&o.undoWork==='{}',
  'and the undo arrow takes the lift back with the release, CQ '+o.undoCq.toFixed(3)+', work '+o.undoWork);
 console.log('  lift       CQ '+o.cq0.toFixed(3)+' to '+o.cq1.toFixed(3)+' on '+o.fresh
  +' patterns at '+o.seats.join(', '));
 await lf.close();
}

console.log('\n=== switching between two of your own records keeps both fields ===');
/* THE SECOND HALF OF THE FIELD LEAK, and the same class as the undo leak
   closed at 88181e6.

   PEOPLE[0] is the table loadP(0) reads the person's own field back out of, and
   it mirrors exactly one record. saveYou guarded on S.who===0, and S.who names
   a PERSONA, so every one of the person's own records answers 0. The Intake's
   switcher repoints CURP and loads another record's field into S while S.who
   stays 0, and the next slider drag then wrote record B's field into the table
   record A is read from. Measured on the shipped build: 2.20 units of held
   charge in PEOPLE[0] before, 63.00 after one saveYou taken while a second own
   record was loaded, and 63.00 still there after loadP(0), so record A's field
   was gone for good.

   The guard is the record's id, which S.rec carries, and nothing repoints,
   because two attempts at repointing are recorded in ui/release.js as each
   worse than the bug.

   AND THE COST OF THE GUARD IS ASSERTED BESIDE IT. persistYou has exactly one
   caller and it is saveYou, so it is the only route by which a slider drag
   reaches storage. The first cut returned before it, which traded destroying
   record A for silently losing every edit to record B: measured at 63 units in
   the record before the guard and 0 after. The mirror is guarded and the write
   through is not, and both halves are held here, because a gate that only
   checks the leak would pass the fix that causes the loss. */
{
 const sw=await browser.newPage({viewport:{width:1600,height:1000}});
 await sw.goto(FILE,{waitUntil:'load'}); await booted(sw);
 const leak=await sw.evaluate(async()=>{
  const sum=o=>+CHARGES.reduce((t,c)=>t+(o[c]||0),0).toFixed(2);
  const held=p=>+CHILD.reduce((t,c)=>t+((p.axes&&p.axes[c.nm]&&p.axes[c.nm].held)||0),0).toFixed(2);
  loadP(0);
  const A=CURP;
  S.charge.Fear=2.2; saveYou();
  const aBefore=sum(PEOPLE[0].c);
  pNew('a second record of my own');
  const B=PROFILES[PROFILES.length-1];
  /* the Intake switcher, exactly as ui/intakeui.js writes it */
  CURP=B; loadProfile(CURP);
  CHARGES.forEach(c=>{S.charge[c]=7;});
  const who=S.who, mirrored=saveYou();
  const aAfter=sum(PEOPLE[0].c);
  /* the debounce is 400ms, and the point of the second half is that it fires */
  await new Promise(r=>setTimeout(r,700));
  const bHeld=held(B);
  loadP(0);
  return {aBefore, who, mirrored, aAfter, aOnReturn:sum(PEOPLE[0].c),
   sOnReturn:sum(S.charge), bHeld, aId:A.id, bId:B.id, differ:A.id!==B.id};});
 ok(leak.differ,'two records of the same person have two ids');
 ok(leak.who===0,'and both of them answer to persona nought, which is why the '
  +'index could not tell them apart');
 ok(leak.aBefore===2.2,'record A carries what was put in it, '+leak.aBefore);
 ok(leak.mirrored===false,'the mirror declines to write for a record it does not mirror');
 ok(leak.aAfter===leak.aBefore,'so record A is untouched by a drag on record B, '
  +leak.aAfter+' against '+leak.aBefore);
 ok(leak.aOnReturn===leak.aBefore,'and it is still there on the way back through '
  +'loadP(0), '+leak.aOnReturn);
 ok(leak.sOnReturn===leak.aBefore,'and the working field is record A\'s again, '
  +leak.sOnReturn);
 /* THE COST ROW. Record B is the record being edited, so its own write must land. */
 ok(leak.bHeld>0,'and the drag on record B is written to record B, '+leak.bHeld
  +' units of held charge in it after the debounce');
 console.log('  record A   '+leak.aBefore+' before, '+leak.aAfter+' after a drag on B, '
  +leak.aOnReturn+' on return');
 console.log('  record B   '+leak.bHeld+' held, written by its own record\'s save');
 await sw.close();
}

console.log('\n=== the orientation dial says nothing about an unread field ===');
/* #pol HAS SILENCED ITSELF ON r.unread SINCE THE RULING AND #polbar HAD NOT.

   Selecting somebody who has entered nothing printed 84 benign against 16
   malignant with the bar reaching 34 per cent of the way out, measured on
   loadP(0) in the shipped build, directly under a rail correctly saying nothing
   had been read. Two readings of one field, one of them invented.

   The bar is left in the document with nothing in it rather than hidden,
   because an empty trough is the honest picture of an empty field and the
   Field's own layout is measured against its height, so both are asserted. */
{
 const pd=await browser.newPage({viewport:{width:1600,height:1000}});
 await pd.goto(FILE,{waitUntil:'load'}); await booted(pd);
 const dial=await pd.evaluate(async()=>{
  setTab(TAB.FIELD); loadP(0);
  await new Promise(r=>setTimeout(r,260));
  /* ROUND RB, ported in the P3 menu pass: the dial is the rail's pair bar
     now, rbPair. Unread, it keeps its two marks and words and prints a dash
     for each figure, and lays no colour: the bar is .off and its fills are
     not drawn. */
  const pb=document.getElementById('polbar'), pol=document.getElementById('pol');
  const bar=()=>pb&&pb.querySelector('.rb2');
  /* NAMED CHANGE, 30 October, r1: a read pair lays its colours as its two
     tinted halves and stands its mark; an unread one is .off and stands none */
  const laid=()=>{const b=bar(); if(!b)return false;
   return !b.classList.contains('off')&&!!b.querySelector('.rb2-nd');};
  const blank={unread:!!compute().unread,
   text:pb?pb.textContent.replace(/\s+/g,''):null,
   fill:laid(),
   mid:!!(bar()&&bar().querySelector('.rb2-t')),
   h:pb?Math.round(pb.getBoundingClientRect().height):0,
   /* round RZ: this dial carries its tooltip as data-tip, not the native
      title attribute, which axDial now removes outright on every build
      (never on touch, unreliable on hover). Read the real carrier. */
   title:pb?(pb.getAttribute('data-tip')||''):'', pol:pol?pol.textContent.trim().slice(0,60):''};
  loadP(PERSON('Gordon'));
  await new Promise(r=>setTimeout(r,260));
  const read={unread:!!compute().unread,
   text:pb?pb.textContent.replace(/\s+/g,''):null,
   fill:laid(),
   h:pb?Math.round(pb.getBoundingClientRect().height):0};
  return {blank, read};});
 ok(dial.blank.unread,'an arrival who has entered nothing reads as unread');
 ok(!/\d/.test(dial.blank.text||'x')&&/Positive/.test(dial.blank.text)&&/Negative/.test(dial.blank.text),
  'and the bar prints no figure at all, only its two words and dashes, got '+JSON.stringify(dial.blank.text));
 ok(dial.blank.fill===false,'and lays no colour');
 ok(dial.blank.mid===true,'and keeps its track, so the bar is still a bar');
 ok(dial.blank.h>0,'and keeps its height, which the Field\'s layout is measured '
  +'against, got '+dial.blank.h);
 ok(/[Nn]othing read yet/.test(dial.blank.title),
  'and says so where a person can ask, got '+JSON.stringify(dial.blank.title));
 ok(/[Nn]othing read yet/.test(dial.blank.pol),
  'which is what the strip above it has always said, got '+JSON.stringify(dial.blank.pol));
 ok(dial.read.unread===false&&/\d/.test(dial.read.text||''),
  'and a field that HAS been read still prints its figures, got '
  +JSON.stringify(dial.read.text));
 ok(dial.read.fill===true,'and lays its colours');
 ok(dial.read.h===dial.blank.h,'and the two states are the same height, '
  +dial.read.h+' against '+dial.blank.h);
 console.log('  blank      '+JSON.stringify(dial.blank.text)+'  height '+dial.blank.h);
 console.log('  read       '+JSON.stringify(dial.read.text)+'  height '+dial.read.h);
 await pd.close();
}

console.log('\n=== the story lights what the engine read, once ===');
/* THE HIGHLIGHTER READ THE SENTENCE TWICE AND LIT THE WRONG WORDS.

   The scanner records hit.at on every hit, an offset into the normalised copy it
   scanned. The page threw those away and ran its own global regular expression
   over the raw text. Measured on the shipped build with an 87 word story: the
   engine read 8 hits and the page lit 5. It dropped the coherent hit, because it
   filtered coherent hits out of the table it built the expression from, so the
   words that take charge OFF a person were the only ones invisible on the
   surface whose whole job is to show the reading. And neither of the two names
   the engine holds, "silenced" and "self-attack", appeared anywhere on the page.

   engine/sniff.js carries normMap and marksOf now and the page walks them, so
   there is one reading of the sentence. The counts are read off the run: 8 hits
   become 6 marks because an adjective sitting on the same word as a placed term
   merges into it rather than drawing twice, which is the scanner's own
   precedence, so what is asserted is that the page and marksOf agree and that
   nothing the engine read is left dark. A number typed in here would be wrong
   the first time the lexicon grows.

   THE REGISTER IS ASSERTED TOO, because it is what the whole layer depends on.
   The highlight is a second copy of the text behind a transparent textarea, and
   if the two hold different characters every mark after the difference lands on
   the wrong letters. A mark that spans punctuation makes that easy to get wrong,
   so the layer's own text is compared against the textarea's, character for
   character. */
{
 const st=await browser.newPage({viewport:{width:1600,height:1000}});
 await st.goto(FILE,{waitUntil:'load'}); await booted(st);
 /* GUARDED, BECAUSE AN UNREACHABLE FUNCTION MUST FAIL BY NAME. Run against the
    build before this landed, the probe threw "marksOf is not defined" out of
    page.evaluate and took the whole gate with it, so a real regression here
    would report a stack trace from node and nothing from the gate. The two
    reachability rows below are the gate's own answer. */
 const reach=await st.evaluate(()=>({
  marks:typeof marksOf==='function', norm:typeof normMap==='function'}));
 ok(reach.marks,'marksOf reaches the page from the engine half');
 ok(reach.norm,'and so does normMap');
 /* THE HIGHLIGHT LAYER IS THE WRITE BOX'S OWN, STILL REAL CODE, round of 28
    October: the Journal is conversation only now, so this box only renders
    in a crisis (STV.crisis, ui/crisis.js). What this whole gate holds is
    still true of that box, so it is reached the same way crisis reaches
    it, by STV.chat=false, rather than measured on a box that is gone. */
 const lit=reach.marks?await st.evaluate(async()=>{
  STV.chat=false;
  setTab(TAB.STORY);
  await new Promise(r=>setTimeout(r,320));
  const read=(tag,text)=>{
   ST_TEXT=text; ST_PARSED=parseStory(text); stRender();
   const hl=document.getElementById('sthl'), ta=document.getElementById('sttext');
   const ms=[...hl.querySelectorAll('mark')];
   return {tag, words:text.trim().split(/\s+/).length,
    hits:ST_PARSED.hits.length,
    engineMarks:marksOf(text,ST_PARSED).length,
    lit:ms.length,
    text:ms.map(e=>e.textContent),
    names:ms.map(e=>e.getAttribute('data-nm')).filter(Boolean),
    coh:ms.filter(e=>e.getAttribute('data-coh')).map(e=>e.textContent),
    seated:ms.filter(e=>/--c:\s*#/.test(e.getAttribute('style')||'')).length,
    /* the layer holds the person's own text and nothing else. The painter adds
       one newline so the last line keeps its height, so that is allowed for. */
    register:hl.textContent.replace(/\n$/,'')===ta.value,
    taText:ta.value===text,
    /* the engine's own answer for the same story, to compare against */
    engineCoh:ST_PARSED.hits.filter(h=>h.band==='coherent').length,
    engineNames:ST_PARSED.hits.filter(h=>h.label).map(h=>h.label)};};
  return {
   story:read('story',
    "When my manager cut me off in the meeting I stayed quiet and just let it go, "
    +"because speaking up has never once worked out for me. Later I told myself it was fine, "
    +"that I was being reasonable, but my chest was tight all afternoon and I could not eat. "
    +"I keep replaying it. I am furious with him and ashamed of myself, and I have no idea "
    +"which of those two is actually mine to carry, or whether I am simply too tired to tell."),
   idiom:read('idiom',
    'I wanted to shut the door, and not come out at all. I felt so tired.'),
   empty:read('empty','')};}):null;
 if(!lit){
  ok(false,'so nothing this surface draws can be measured against it');
 } else {
 [lit.story,lit.idiom].forEach(r=>{
  ok(r.lit===r.engineMarks,r.tag+': the page lights exactly what marksOf placed, '
   +r.lit+' against '+r.engineMarks);
  ok(r.lit>0,r.tag+': and that is more than nothing, '+r.lit);
  ok(r.register,r.tag+': the highlight layer holds the same characters as the box '
   +'it sits behind, which is what keeps every mark in register');
  ok(r.taText,r.tag+': and the box holds what was written into it');
  ok(r.seated>0,r.tag+': a seated mark carries its seat colour, '+r.seated+' do');});
 /* THE COHERENT HIT, which the expression filtered out by construction. */
 ok(lit.story.engineCoh>0,'the story carries a coherent hit for the page to lose, '
  +lit.story.engineCoh);
 ok(lit.story.coh.length===lit.story.engineCoh,
  'and every one of them is lit and says it is coherent, '+lit.story.coh.length
  +' against '+lit.story.engineCoh+': '+JSON.stringify(lit.story.coh));
 /* THE NAME THE ENGINE HOLDS, which never reached this surface at all. It is
    carried on the mark and not drawn: the layer is aria-hidden and behind the
    textarea, so where a person reads these is a decision about this page rather
    than a defect in how it reads the sentence. */
 ok(lit.story.engineNames.length>0,'the story carries named hits, '
  +lit.story.engineNames.join(', '));
 lit.story.engineNames.forEach(n=>ok(lit.story.names.indexOf(n)>=0,
  'and the page carries the name the engine holds, '+JSON.stringify(n)
  +', got '+JSON.stringify(lit.story.names)));
 /* THE IDIOM ACROSS PUNCTUATION, which a search over the raw text cannot find. */
 /* ROUND QZ: "I felt so tired" now reads too, as weary, so the sentence
    carries two marks. What this row guards is the idiom: lit once, as one
    stretch, first. */
 const idm=(lit.idiom.text||[]).filter(t=>/shut the door/.test(t));
 ok(idm.length===1&&lit.idiom.lit===lit.idiom.engineMarks,'the idiom is one mark and not none, got '+idm.length
  +' of '+lit.idiom.lit+': '+JSON.stringify(lit.idiom.text));
 ok(/,/.test(lit.idiom.text[0]),
  'lit as one stretch including the punctuation inside it, got '
  +JSON.stringify(lit.idiom.text[0]));
 ok(lit.idiom.names.length===1,'and it prints the engine\'s name for it, '
  +JSON.stringify(lit.idiom.names));
 /* and an empty box is an empty layer, because this runs on every keystroke */
 ok(lit.empty.lit===0,'an empty story lights nothing, got '+lit.empty.lit);
 ok(lit.empty.register,'and the two layers still agree about it');
 console.log('  story      '+lit.story.hits+' hits, '+lit.story.lit+' lit, '
  +lit.story.coh.length+' coherent, '+lit.story.names.length+' named');
 console.log('             '+JSON.stringify(lit.story.text));
 console.log('  idiom      '+JSON.stringify(lit.idiom.text)+' as '
  +JSON.stringify(lit.idiom.names));
 }
 /* THE FRONT LAYER STAYS CLEAR WHILE IT HAS FOCUS, UNDER EVERY LIGHTING.
    Punch filled .st-ta:focus with a solid panel, which covered the layer the
    words are drawn on, so a person typing saw only the caret. Every register
    row above read the DOM and passed, because the text was all there and all
    lit, just painted over. So this reads the painted background of the focused
    box itself, and the lighting list off LIGHTINGS so a new one is covered. */
 await st.focus('#sttext');
 const clear=await st.evaluate(()=>{const was=S.theme,ta=document.getElementById('sttext'),out=[];
  const alpha=c=>{const m=c.match(/rgba\([^)]*,\s*([\d.]+)\)|\/\s*([\d.]+)\)/);
   return m?+(m[1]||m[2]):c==='transparent'?0:1;};
  for(const L of LIGHTINGS){setLighting(L[0]);
   if(document.activeElement!==ta)ta.focus();
   const bg=getComputedStyle(ta).backgroundColor;
   out.push({k:L[0],focused:document.activeElement===ta,bg,a:alpha(bg)});}
  setLighting(was);return out;});
 const covered=clear.filter(r=>!r.focused||r.a!==0);
 ok(clear.length>2&&covered.length===0,'the focused story box is transparent under all '
  +clear.length+' lightings, so the words behind it show, failing: '
  +(covered.map(r=>r.k+(r.focused?' '+r.bg:' not focused')).join('; ')||'none'));
 await st.close();
}

console.log('\n=== a sentence does not disappear at a pause, round NU ===');
/* HIS OWN REPORT: "every sentence I stop and pause at seems like it
   disappears." Reproduced against the real bug before it was fixed: stMic
   kept one frozen `base`, read once when Record was pressed, and rebuilt
   ST_TEXT from it plus whatever e.resultIndex pointed at on the latest
   event. A pause is exactly when the real SpeechRecognition API finalises
   the sentence just spoken and the next event's resultIndex moves past it,
   so a sentence read once into a result this handler then discarded.

   No real microphone here. SpeechRecognition is replaced with a stand in
   that fires the exact event shape a pause produces: a first event whose
   lone result is final, then a second event whose resultIndex has moved
   past it, carrying only the next sentence. A passing gate before this fix
   existed would have shown the second sentence alone; the first already
   gone. */
{
 const st=await browser.newPage({viewport:{width:1600,height:1000}});
 await st.goto(FILE,{waitUntil:'load'}); await booted(st);
 const heard=await st.evaluate(()=>{
  setTab(TAB.STORY);
  function FakeSR(){}
  FakeSR.prototype.start=function(){};
  FakeSR.prototype.stop=function(){if(this.onend)this.onend();};
  window.SpeechRecognition=FakeSR;
  ST_TEXT=''; stMic();
  const rec=ST_REC;
  const seg=t=>({0:{transcript:t},isFinal:true,length:1});
  /* first sentence finalises on its own, at resultIndex 0 */
  rec.onresult({resultIndex:0,results:{0:seg('I felt insecure about it.'),length:1}});
  /* the pause: the next event's resultIndex has moved past the first
     sentence, the real API's own shape once a result is final */
  rec.onresult({resultIndex:1,results:{0:seg('I felt insecure about it.'),
   1:seg('Then I spoke up anyway.'),length:2}});
  /* TALK COMMITS AS IT GOES, round of 29 October: a finalised sentence is a
     turn the moment it finalises (srcTurnCommit), landing straight in
     ST_TEXT the same as it always has, so this still reads off ST_TEXT. See
     the ruling at stMic in ui/storyui.js. */
  const out=ST_TEXT; rec.stop(); return out;});
 ok(/insecure/.test(heard)&&/spoke up/.test(heard),
  'both sentences survive the pause between them, got '+JSON.stringify(heard));
 await st.close();
}

console.log('\n=== "it can\'t hear me": a browser that ends its own listening is restarted, round of 29 October ===');
/* HIS OWN REPORT: the button said Listening and it was not hearing him.
   Reproduced against the real cause: Chrome's own continuous recognition
   still ends itself on its own, well before a person is done talking, and
   the old onend read that exactly the same as the person pressing stop, so
   the mic looked live while the browser had already walked away from it.
   No real microphone here: the stand-in's onend fires on its own, the way
   the browser's does, never because anyone pressed Record again, and start
   is counted so a restart is read off the count and not guessed at. */
{
 const st=await browser.newPage({viewport:{width:1600,height:1000}});
 await st.goto(FILE,{waitUntil:'load'}); await booted(st);
 const r=await st.evaluate(()=>{
  setTab(TAB.STORY);
  function FakeSR(){this.starts=0;}
  FakeSR.prototype.start=function(){this.starts++;};
  FakeSR.prototype.stop=function(){if(this.onend)this.onend();};
  window.SpeechRecognition=FakeSR;
  ST_TEXT=''; stMic();
  const rec=ST_REC, before=rec.starts;
  /* the browser's own end, unasked: nobody pressed Record again */
  rec.onend();
  const afterEnd={starts:rec.starts,listen:ST_LISTEN,same:ST_REC===rec};
  /* a sentence still lands after the restart, so the restart is a real one */
  rec.onresult({resultIndex:0,results:{0:{0:{transcript:'Still here.'},isFinal:true,length:1},length:1}});
  const afterSay={text:ST_TEXT,listen:ST_LISTEN};
  /* now the person presses Record again, the real stop: no further restart */
  stMic();
  const afterStop={listen:ST_LISTEN,starts:rec.starts};
  return {before,afterEnd,afterSay,afterStop};});
 ok(r.afterEnd.starts===r.before+1&&r.afterEnd.listen&&r.afterEnd.same,
  'the browser\'s own end restarts the same recognizer rather than reading as a stop: '+JSON.stringify(r.afterEnd));
 ok(/Still here/.test(r.afterSay.text)&&r.afterSay.listen,
  'and it is still listening, a sentence after the restart lands: '+JSON.stringify(r.afterSay));
 ok(!r.afterStop.listen&&r.afterStop.starts===r.before+1,
  'a press on Record is still a real stop, with no further restart: '+JSON.stringify(r.afterStop));
 await st.close();
}

console.log('\n=== "it can\'t hear me": no-speech alone is never read as a failure ===');
/* the browser's own no-speech error precedes its own onend on a silent
   stretch; stMicSay must never speak for it, since the browser is about to
   recover on its own through the restart the test above holds. Read off
   MSG_LOG, the one place status() ever writes (see log() in tests/honest.js
   for the same read), rather than intercepting status itself: window.status
   is the browser's own status bar property and not a safe thing to shadow. */
{
 const st=await browser.newPage({viewport:{width:1600,height:1000}});
 await st.goto(FILE,{waitUntil:'load'}); await booted(st);
 const r=await st.evaluate(()=>{
  setTab(TAB.STORY);
  function FakeSR(){this.starts=0;}
  FakeSR.prototype.start=function(){this.starts++;};
  FakeSR.prototype.stop=function(){};
  window.SpeechRecognition=FakeSR;
  ST_TEXT=''; stMic();
  MSG_LOG.length=0;
  ST_REC.onerror({error:'no-speech'});
  const afterError={listen:ST_LISTEN,msgs:MSG_LOG.map(m=>m.msg)};
  ST_REC.onend();
  const afterEnd={listen:ST_LISTEN,starts:ST_REC.starts,msgs:MSG_LOG.map(m=>m.msg)};
  return {afterError,afterEnd};});
 ok(r.afterError.listen&&!r.afterError.msgs.length,
  'no-speech alone says nothing and does not stop listening: '+JSON.stringify(r.afterError));
 ok(r.afterEnd.listen&&r.afterEnd.starts>=1&&!r.afterEnd.msgs.length,
  'the onend that follows it restarts quietly, the real recovery: '+JSON.stringify(r.afterEnd));
 await st.close();
}

/* ---------------------------------------------------------------------------
   THE SEAT TONE. Ruled 25 September, on hearing it: the Solfeggio number of
   the seat being released, chosen by the address and never by a picker, on a
   switch in the release that is off until a person turns it on.

   Two blocks on one page of their own, so the record they write is a new
   person's. The first measures the sound and the second drives the release,
   because a tone can be wired perfectly to the wrong waveform, and a correct
   waveform can be wired to the wrong seat.
--------------------------------------------------------------------------- */
console.log('\n=== the seat tone is binaural, and it is the seat\'s own ===');
{const tp=await (await browser.newContext({viewport:{width:1600,height:1000}})).newPage(); /* a context of its own, so persisted() can open a second page in it */
 const terr=[]; tp.on('pageerror',e=>terr.push('PAGEERROR: '+e.message));
 /* The acoustic gate may now have both channels enabled. Block voice requests
    at the browser boundary, including after the preference reload. No provider spend. */
 await tp.route('**/v1/voice/synthesize*',route=>route.fulfill({status:503,contentType:'application/json',body:'{"error":"test stub"}',headers:{'access-control-allow-origin':'*'}}));
 await tp.goto(FILE,{waitUntil:'load'}); await booted(tp);
 /* the two beats, read off the page, so no number here can drift from them */
 const [THETA,ALPHA]=await tp.evaluate(()=>[BED_THETA,BED_ALPHA]);
 /* THE SOUND, RENDERED OFFLINE THROUGH THE PRODUCT'S OWN bedOn, and read with
    the sound seat's own instrument. It tested itself on a known pair before it
    read anything else, and that is what caught its first cut: a 2 ms envelope
    is shorter than one cycle at 393 Hz, and it read a 6.0 beat as 16.6. So the
    self test runs here first too, with a monaural control that must NOT read
    as steady, because a mix of the two tones in one ear is exactly what a
    missing panner used to produce and exactly what this block exists to stop. */
 const snd=await tp.evaluate(async()=>{
  var SR=44100;
  function render(dur,setup){
   var ac=new OfflineAudioContext(2,Math.round(dur*SR),SR);
   BED=null; setup(ac);
   return ac.startRendering().then(function(buf){ BED=null;
    return {L:buf.getChannelData(0),R:buf.getChannelData(1)};});}
  /* frequency by positive going zero crossings, linearly interpolated */
  function freqZC(x,i0,i1){
   var first=-1,last=-1,n=0;
   for(var i=i0+1;i<i1;i++){ if(x[i-1]<0&&x[i]>=0){
    var t=(i-1)+(-x[i-1])/(x[i]-x[i-1]);
    if(first<0)first=t; last=t; n++; }}
   return (n-1)/((last-first)/SR);}
  function rmsWin(x,i0,i1,w){
   var k=Math.round(w*SR),out=[];
   for(var i=i0;i+k<=i1;i+=k){var s=0; for(var j=i;j<i+k;j++)s+=x[j]*x[j]; out.push(Math.sqrt(s/k));}
   return out;}
  /* how steady one ear is: max over min of rms in 50 ms windows. a beat
     inside one ear swings this far above 1, a binaural pair leaves it at 1 */
  function flat(x,i0,i1){var r=rmsWin(x,i0,i1,0.05);
   return Math.max.apply(null,r)/Math.min.apply(null,r);}
  /* the beat of the two ears summed, which is what a speaker produces: square,
     average into 1 ms blocks, remove the mean, Hann window, then find the
     strongest component from 0.5 to 30 Hz and refine around it */
  function beatOfSum(L,R,i0,i1){
   i0=Math.round(i0); i1=Math.round(i1);
   var B=Math.round(SR/1000), n=Math.floor((i1-i0)/B), e=new Float64Array(n), m=0;
   for(var k=0;k<n;k++){var a=0; for(var j=0;j<B;j++){var v=L[i0+k*B+j]+R[i0+k*B+j]; a+=v*v;}
    e[k]=a/B; m+=e[k];}
   m/=n; for(var k=0;k<n;k++)e[k]=(e[k]-m)*(0.5-0.5*Math.cos(2*Math.PI*k/(n-1)));
   function mag(f){var re=0,im=0,w=2*Math.PI*f/1000;
    for(var k=0;k<n;k++){re+=e[k]*Math.cos(w*k); im-=e[k]*Math.sin(w*k);} return re*re+im*im;}
   var best=0.5,bm=-1; for(var f=0.5;f<=30;f+=0.05){var q=mag(f); if(q>bm){bm=q;best=f;}}
   var lo=best-0.06,hi=best+0.06;
   for(var f=lo;f<=hi;f+=0.001){var q=mag(f); if(q>bm){bm=q;best=f;}}
   return best;}
  function peak(x,i0,i1){var p=0; for(var i=Math.round(i0);i<Math.round(i1);i++){var a=Math.abs(x[i]); if(a>p)p=a;} return p;}
  function maxStep(x,i0,i1){var p=0; for(var i=Math.max(1,Math.round(i0));i<Math.round(i1);i++){var a=Math.abs(x[i]-x[i-1]); if(a>p)p=a;} return p;}
  var o={};
  {var n=4*SR, L=new Float32Array(n), R=new Float32Array(n), M=new Float32Array(n);
   for(var i=0;i<n;i++){var t=i/SR;
    L[i]=0.025*Math.sin(2*Math.PI*393*t); R[i]=0.025*Math.sin(2*Math.PI*399*t);
    M[i]=0.0125*(Math.sin(2*Math.PI*393*t)+Math.sin(2*Math.PI*399*t));}
   o.self={left:freqZC(L,0,n),right:freqZC(R,0,n),lf:flat(L,0,n),rf:flat(R,0,n),
    sum:beatOfSum(L,R,0,n),control:flat(M,0,n)};}
  /* every seat a release can sound, at both of its beats */
  o.seats=[];
  for(var s=0;s<BANDS.length;s++){ for(var bi=0;bi<2;bi++){
   var hz=seatHz(BANDS[s]), bt=[BED_THETA,BED_ALPHA][bi];
   var r=await render(5,function(ac){bedOn(ac,ac.destination,hz,bt,BED_GAIN,0.5);});
   o.seats.push({seat:BANDS[s],hz:hz,beat:bt,left:freqZC(r.L,SR,5*SR),right:freqZC(r.R,SR,5*SR),
    lf:flat(r.L,SR,5*SR),rf:flat(r.R,SR,5*SR),sum:beatOfSum(r.L,r.R,SR,5*SR),
    peak:20*Math.log10(peak(r.L,SR,5*SR))});}}
  /* the cross, theta to alpha over one line, and the next seat over one line */
  var L1=RUN.speed*REL_GLIDE, root=seatHz('Root'), heart=seatHz('Heart'), a0=(2.5+L1+0.2)*SR, a1=(2.5+L1+4.4)*SR;
  var g=await render(2.5+L1+4.5,function(ac){bedOn(ac,ac.destination,root,BED_THETA,BED_GAIN,0.5);
   bedTo(root,BED_ALPHA,L1,2.5);});
  o.rise={before:beatOfSum(g.L,g.R,0.6*SR,2.4*SR),after:beatOfSum(g.L,g.R,a0,a1),
   left:freqZC(g.L,a0,a1),right:freqZC(g.R,a0,a1),root:root};
  var c=await render(2.5+L1+4.5,function(ac){bedOn(ac,ac.destination,root,BED_ALPHA,BED_GAIN,0.5);
   bedTo(heart,BED_THETA,L1,2.5);});
  o.glide={left:freqZC(c.L,a0,a1),right:freqZC(c.R,a0,a1),beat:beatOfSum(c.L,c.R,a0,a1),
   stepIn:maxStep(c.L,2.5*SR,(2.5+L1)*SR),stepAfter:maxStep(c.L,a0,a1),heart:heart};
  /* the fade in under the opening, and the switch pressed in the middle of it */
  var fin=OPENING.length*RUN.speed;
  var f=await render(fin+2,function(ac){bedOn(ac,ac.destination,seatHz('Crown'),BED_THETA,BED_GAIN,fin);});
  o.fade={secs:fin,first:maxStep(f.L,0,0.1*SR),steady:maxStep(f.L,(fin+0.5)*SR,(fin+1.5)*SR)};
  var off=await render(2+BED_OUT+2,function(ac){bedOn(ac,ac.destination,heart,BED_THETA,BED_GAIN,fin);
   bedOff(BED_OUT,2);});
  o.off={before:maxStep(off.L,1.6*SR,1.98*SR),around:maxStep(off.L,1.98*SR,2.3*SR),
   after:peak(off.L,(2+BED_OUT+0.2)*SR,(2+BED_OUT+2)*SR)};
  return o;});
 const r3=v=>Math.round(v*1000)/1000;
 ok(Math.abs(snd.self.left-393)<0.01&&Math.abs(snd.self.right-399)<0.01&&snd.self.lf<1.01
  &&snd.self.rf<1.01&&Math.abs(snd.self.sum-6)<0.05,
  'the instrument reads a known 393 and 399 pair as itself first, got '
  +[snd.self.left,snd.self.right,snd.self.lf,snd.self.rf,snd.self.sum].map(r3).join(' '));
 ok(snd.self.control>1.5,'and a monaural mix of the same pair reads as unsteady, '+r3(snd.self.control));
 snd.seats.forEach(x=>{
  ok(Math.abs(x.left-(x.hz-x.beat/2))<0.02&&Math.abs(x.right-(x.hz+x.beat/2))<0.02,
   x.seat+' at '+x.beat+': each ear on its own side of '+x.hz+', got '+r3(x.left)+' and '+r3(x.right));
  ok(x.lf<1.02&&x.rf<1.02,x.seat+' at '+x.beat+': and each ear steady, so the beat is between '
   +'the ears and never inside one, '+r3(x.lf)+' and '+r3(x.rf));
  ok(Math.abs(x.sum-x.beat)<0.05,x.seat+' at '+x.beat+': and the beat they make is '+x.beat
   +', got '+r3(x.sum));});
 ok(Math.abs(snd.rise.before-THETA)<0.05&&Math.abs(snd.rise.after-ALPHA)<0.05,
  'the cross rises from theta to alpha inside one line, '+r3(snd.rise.before)+' to '+r3(snd.rise.after));
 ok(Math.abs(snd.rise.left-(snd.rise.root-ALPHA/2))<0.02
  &&Math.abs(snd.rise.right-(snd.rise.root+ALPHA/2))<0.02,
  'and the pitch stays on the seat while the beat moves, '+r3(snd.rise.left)+' and '+r3(snd.rise.right));
 ok(Math.abs(snd.glide.left-(snd.glide.heart-THETA/2))<0.02
  &&Math.abs(snd.glide.right-(snd.glide.heart+THETA/2))<0.02&&Math.abs(snd.glide.beat-THETA)<0.05,
  'the next seat is reached inside one line, '+r3(snd.glide.left)+' and '+r3(snd.glide.right)
  +', beat '+r3(snd.glide.beat));
 ok(snd.glide.stepIn<=snd.glide.stepAfter*1.02,
  'and nothing inside the glide steps harder than the sine it arrives at, which is what a click is, '
  +snd.glide.stepIn.toExponential(2)+' against '+snd.glide.stepAfter.toExponential(2));
 ok(snd.fade.first<snd.fade.steady/10,'the fade in under the opening starts from silence, '
  +snd.fade.first.toExponential(2)+' against '+snd.fade.steady.toExponential(2)+' at level');
 ok(snd.off.around<=snd.off.before*1.5,'off in the middle of the fade in does not click, '
  +snd.off.around.toExponential(2)+' against '+snd.off.before.toExponential(2)+' before it');
 ok(snd.off.after===0,'and it is silence, not quiet, once the tone has stopped, '+snd.off.after);
 console.log('  '+snd.seats.filter(x=>x.beat===THETA).map(x=>x.seat+' '+r3(x.left)+'/'+r3(x.right)
  +' beat '+r3(x.sum)).join(', '));
 console.log('  level '+r3(snd.seats[0].peak)+' dB, rise '+r3(snd.rise.before)+' to '+r3(snd.rise.after)
  +', fade in over '+r3(snd.fade.secs)+' s, least steady ear '
  +r3(Math.max.apply(null,snd.seats.map(x=>Math.max(x.lf,x.rf)))));

 console.log('\n=== the seat tone follows the release, and it is off until turned on ===');
 const pick=()=>tp.evaluate(()=>{
  var q=['Root','3rd Eye','Heart'].map(function(s){
   return NODES.filter(function(n){return n.cf&&n.b===s;})[0].i;});
  relPick(q); return RUN.queue.map(function(n){return n.b;});});
 const sw=()=>tp.evaluate(()=>{var b=document.getElementById('reltone');
  if(!b)return null; var em=b.parentElement.querySelector('.ac-rl em');
  return {checked:b.getAttribute('aria-checked'),role:b.getAttribute('role'),
   hz:em?em.textContent:'',style:em?(em.getAttribute('style')||''):''};});
 const bed=()=>tp.evaluate(()=>bedState());
 const kept=()=>tp.evaluate(()=>{try{var me=JSON.parse(localStorage.getItem(PKEY)||'[]')
  .filter(function(r){return r.id===CURP.id;})[0]; return me&&me.ui?me.ui.tone:null;}
  catch(e){return 'unreadable';}});
 /* The switch writes through the profile's normal save path. Wait for both the
    rendered control and the persisted preference; a fixed 150 ms delay allowed
    the next reload to race this save on a slow runner and cascade eleven false
    tone failures from one missed state transition. */
 const toneSaved=async expected=>tp.waitForFunction(expected=>{
  var b=document.getElementById('reltone'), me=null;
  try{me=JSON.parse(localStorage.getItem(PKEY)||'[]').filter(function(r){return r.id===CURP.id;})[0];}
  catch(e){}
  return !!(b&&b.getAttribute('aria-checked')===String(expected)
    &&me&&me.ui&&me.ui.tone===expected);
 },expected,{timeout:3000});
 const bedOnWait=async hz=>tp.waitForFunction(hz=>{
  var s=bedState();
  return s.on&&s.ctx==='running'&&(hz===null||s.carrier===hz);
 },hz==null?null:hz,{timeout:3000});
 const bedOffWait=async()=>tp.waitForFunction(()=>!bedState().on,null,{timeout:3000});
 /* waits for the oscillators themselves to land, rather than for a number of
    milliseconds, because the audio clock and the page clock are two clocks */
 const lands=async(l,r)=>{try{await tp.waitForFunction(a=>{var s=bedState();
   return s.on&&Math.abs(s.left-a[0])<0.05&&Math.abs(s.right-a[1])<0.05;},[l,r],{timeout:9000});}
  catch(e){} return bed();};
 await pick();
 const s0=await sw(), b0=await bed();
 ok(s0&&s0.role==='switch'&&s0.checked==='false',
  'the release offers the seat tone as a switch, and it is off until a person turns it on: '
  +JSON.stringify(s0));
 /* SILENCE IS THE DEFAULT, SO SILENCE IS THE CASE THAT MUST NEVER BREAK. Asked
    for by name in DESIGN-release.md: the run renders and completes with the
    tone off, and nothing audio is touched on the way. */
 await tp.click('#relgo'); await tp.waitForTimeout(150);
 await tp.click('#relbegin'); await tp.waitForTimeout(150);
 await tp.click('#relskip'); await tp.waitForTimeout(150);
 const quietRun=await tp.evaluate(()=>({phase:RUN.phase,
  node:(document.querySelector('#rel .rel-node')||{}).textContent||''}));
 /* a pass has been said before End, 2 October: End at the very first line,
    before anything is said, closes the release and charges nothing, so a run
    that is meant to reach the cooldown has to have reached a line first */
 await tp.evaluate(()=>{ clearTimeout(RUN.timer); RUN.pass=1; });
 await tp.click('#relstop'); await tp.waitForTimeout(200);
 const quietEnd=await tp.evaluate(()=>({phase:RUN.phase,
  eye:(document.querySelector('#rel .pm-eye')||{}).textContent||'',
  sw:!!document.getElementById('reltone'), bed:bedState()}));
 ok(quietRun.phase==='run'&&quietRun.node.length>0&&quietEnd.phase==='done'&&/Released/.test(quietEnd.eye),
  'with the tone off a release runs and completes, '+JSON.stringify([quietRun,quietEnd.phase,quietEnd.eye]));
 /* the context is shared with the effects (sound is on by default, round OH),
    so it may be running; what must never exist is the tone's own pair */
 ok(!quietEnd.bed.on&&quietEnd.bed.carrier===null,
  'and the tone itself was never opened for it, '+JSON.stringify(quietEnd.bed));
 ok(!quietEnd.sw,'and the finished card offers no switch, because nothing is left to sound');
 await tp.evaluate(()=>relClose());
 /* ON, BY A PRESS, SAVED THROUGH THE ONE WRITER, AND NOTHING SOUNDS YET */
 await tp.evaluate(()=>{relAudioSet('voice',true);});
 await pick();
 await tp.click('#reltone'); await toneSaved(true);
 const s1=await sw(), b1=await bed(), k1=await kept();
 /* ONE WRITE CARRIES BOTH (PR #246): tone on clears voice in the same save,
    and a legacy record with both flags set follows its binaural choice */
 const exclusive=await tp.evaluate(()=>{
  const stored=JSON.parse(localStorage.getItem(PKEY)||'[]').find(r=>r.id===CURP.id);
  return !!(stored&&stored.ui.tone===true&&stored.ui.voice===true&&relVoiceWanted());
 });
 ok(exclusive,'turning the bed on preserves the independent voice preference');
 const legacyVoice=await tp.evaluate(()=>{
  const was=CURP.ui.voice; CURP.ui.voice=true;
  try{return relVoiceWanted();}
  finally{CURP.ui.voice=was;}
 });
 ok(legacyVoice,'a current record can use both audio channels');
 const said1=await tp.evaluate(()=>document.getElementById('status').textContent);
 ok(s1&&s1.checked==='true'&&k1===true,'a press turns it on and it is saved to the record, '
  +JSON.stringify([s1&&s1.checked,k1]));
 ok(/Saved/.test(said1),'and the save reports like every other preference, said '+JSON.stringify(said1));
 ok(!b1.on&&b1.carrier===null,'and nothing sounds before Begin, '+JSON.stringify(b1));
 /* REMEMBERED. The page is reloaded and the switch reads the record, once
    the record has left the page (persisted, above). */
 const toneId=await tp.evaluate(()=>CURP.id);
 await persisted(tp,id=>{try{const me=JSON.parse(localStorage.getItem('source.profiles')||'[]').filter(r=>r.id===id)[0];
   return !!(me&&me.ui&&me.ui.tone===true);}catch(e){return false;}},toneId,'the tone switch had not left the page before the reload');
 await tp.reload({waitUntil:'load'}); await booted(tp);
 /* The reload has proved persistence. Keep the waveform portion deterministic. */
 await tp.evaluate(()=>{relAudioSet('voice',false);});
 await pick();
 const s2=await sw();
 ok(s2&&s2.checked==='true','remembered across a reload, '+JSON.stringify(s2));
 /* BEGIN IS THE PRESS THAT OPENS THE CHANNEL, and the tone is the first seat's */
 await tp.click('#relgo'); await bedOnWait(null);
 await tp.evaluate(()=>clearInterval(RUN.timer));
 const want=await tp.evaluate(()=>RUN.queue.map(function(n){return {b:n.b,hz:releaseRegister(n,relRegisterMode()).hz,col:seatCol(n.b)};}));
 const b2=await bed(), s3=await sw();
 ok(b2.on&&b2.ctx==='running'&&b2.carrier===want[0].hz&&b2.beat===THETA,
  'Begin opens the channel inside the press and sounds the first seat, '+want[0].b+' at '
  +want[0].hz+', under theta: '+JSON.stringify(b2));
 /* SETTINGS AT SETUP, 13 December (#345), his words: "once I've already had
    my settings set, when I go to run it, I don't want to see more settings."
    The switch, and the hertz it printed, are on the setup only. */
 ok(s3===null,'the ready screen carries no tone switch, it was set before Begin, '+JSON.stringify(s3));
 const b3=await lands(want[0].hz-THETA/2,want[0].hz+THETA/2);
 ok(Math.abs(b3.left-(want[0].hz-THETA/2))<0.05&&Math.abs(b3.right-(want[0].hz+THETA/2))<0.05,
  'the ears themselves sit either side of it, '+[b3.left,b3.right].map(r3).join(' and '));
 /* THE CROSS, AT THE SAME ADDRESS: the beat moves and the pitch does not */
 await tp.click('#relbegin'); await tp.waitForTimeout(100);
 await tp.click('#relskip'); await tp.waitForTimeout(100);
 await tp.evaluate(()=>{ RUN.idx=RUN.plan.findIndex(function(k){var p=k.split(':');
  return +p[0]===RUN.queue[0].i&&/truth$/.test(p[1]);}); relRender(); });
 const b4=await lands(want[0].hz-ALPHA/2,want[0].hz+ALPHA/2);
 ok(b4.carrier===want[0].hz&&b4.beat===ALPHA
  &&Math.abs(b4.left-(want[0].hz-ALPHA/2))<0.05&&Math.abs(b4.right-(want[0].hz+ALPHA/2))<0.05,
  'at the switch to reframe the beat is alpha and the seat holds, '+JSON.stringify(b4));
 /* THE NEXT ADDRESS, and it is the 3rd Eye on purpose: the one seat a lookup
    by FLOWSEAT's printed name could not find */
 await tp.evaluate(()=>{ RUN.idx=RUN.plan.findIndex(function(k){
  return +k.split(':')[0]===RUN.queue[1].i;}); relRender(); });
 const b5=await lands(want[1].hz-THETA/2,want[1].hz+THETA/2), s5=await sw();
 ok(want[1].b==='3rd Eye'&&b5.carrier===want[1].hz&&b5.beat===THETA
  &&Math.abs(b5.left-(want[1].hz-THETA/2))<0.05&&Math.abs(b5.right-(want[1].hz+THETA/2))<0.05,
  'the next address moves the tone to its own seat, '+want[1].b+' at '+want[1].hz+': '+JSON.stringify(b5));
 const runSw=await tp.evaluate(()=>['reltone','relvoice'].filter(i=>document.getElementById(i)));
 ok(s5===null&&runSw.length===0,'and nor does the run card, Binaural tone and Voice stay on the setup, '+JSON.stringify(runSw));
 /* NOTHING ON THE CARD PULSES AT THE BEAT. Six to ten a second is past the
    three flashes a second WCAG 2.3.1 allows, so the beat is never drawn. */
 const flash=await tp.evaluate(()=>document.getAnimations().filter(function(a){
  var t=a.effect&&a.effect.target; if(!t||!t.closest||!t.closest('#rel'))return false;
  var tm=a.effect.getComputedTiming(); return tm.iterations>1&&tm.duration<334;}).length);
 ok(flash===0,'and nothing on the card repeats faster than three times a second, '+flash+' do');
 /* PAUSE SILENCES IT, RESUME BRINGS IT BACK, AND THE SWITCH NEVER MOVES */
 await tp.click('#relpause'); await bedOffWait();
 const b6=await bed(), on6=await tp.evaluate(()=>relToneOn());
 ok(!b6.on&&on6===true,'Pause silences the tone and leaves the setting on, '
  +JSON.stringify([b6.on,on6]));
 await tp.click('#relpause'); await bedOnWait(want[1].hz);
 const b7=await bed();
 ok(b7.on&&b7.carrier===want[1].hz,'and Resume brings back the seat the card is on, '+JSON.stringify(b7));
 /* OFF MID RUN AND VOICE MID RUN WERE CHECKED HERE, by pressing #reltone and
    #relvoice on the run card. Since 13 December (#345) neither is on the run
    card, by his ruling above, so there is no press to make: Pause is the
    quiet room's answer mid run, held just above. */
 /* STOP ENDS IT, AND THE CHANNEL IS PUT TO SLEEP ONCE THE FADE IS OVER */
 await tp.click('#relstop'); await tp.waitForTimeout(150);
 const b10=await bed(), end=await tp.evaluate(()=>({phase:RUN.phase,sw:!!document.getElementById('reltone')}));
 ok(!b10.on&&end.phase==='done'&&!end.sw,'Stop ends the tone with the run, '+JSON.stringify([b10,end]));
 let nap='running';
 try{ await tp.waitForFunction(()=>bedState().ctx==='suspended',null,{timeout:(4+3)*1000});
  nap='suspended'; }catch(e){ nap=(await bed()).ctx; }
 ok(nap==='suspended','and the channel sleeps once the fade out is done, rather than holding the '
  +'device awake, '+nap);
 await tp.evaluate(()=>relClose());
 /* A REFUSED RUN IS STILL AN ENDED RUN. relCoolDown refuses on a worked
    example and returns without a render, and a render is what moves the tone,
    so this is the path that would have left it sounding with the card frozen.
    AND FROM 16 OCTOBER THE RUN NEVER BEGINS THERE: a worked example is show
    only (engine/showonly.js) and its card offers no Begin, so the tone is
    never opened for it. A run that reaches its end on one anyway, by any
    other route, is still refused at the end and still leaves no tone. */
 const rf=await tp.evaluate(()=>{ loadP(GORDON()); render();
  if(!CURP.ui)CURP.ui={}; CURP.ui.tone=true;
  relPick(W.filter(function(n){return n.cf&&n.sq>=4;}).slice(0,2).map(function(n){return n.i;}));
  var begin=!!document.getElementById('relgo');
  RUN.phase='run'; RUN.idx=RUN.plan.length; var r=relCoolDown();
  var o={begin:begin, returned:r, phase:RUN.phase, bed:bedState().on}; relClose(); return o;});
 ok(!rf.begin&&rf.returned===false&&rf.phase==='pick'&&rf.bed===false,
  'on a worked example the card offers no Begin, and a run that reaches its end there anyway is refused with no tone left, '+JSON.stringify(rf));
 ok(terr.length===0,'and the seat tone raised no page error, '+terr.join(' | '));
 await tp.close();
}

console.log('\n=== the Field drawn three ways, and the switch between them (BP8) ===');
/* RULED 25 SEPTEMBER. "I really like nested frames. You don't need to zoom,
   you can see everything... Let me see that dial with callouts too... do that
   in the app itself", with the switch "on the far left, because there's
   nothing there" and not upper right, which is the rail's tier line.

   Its own context, so the choice the switch stores cannot leak into another
   section of this file: a stored view outlives a reload on purpose, and a
   later section measuring the wheel would have found a rendition instead.

   Most of this is invisible to the design gate. It skips svg text for the
   type floor, it measures the default state, which is the wheel, and it knows
   the Field by #cv alone. So the floors it holds for the rest of the product
   are held here for the renditions, one by one. */
{
 const fx=await browser.newContext({viewport:{width:1600,height:1000}});
 const fp=await fx.newPage();
 const ferr=[];
 fp.on('pageerror',e=>ferr.push('PAGEERROR: '+e.message));
 fp.on('console',m=>{if(m.type()==='error'){const t=m.text();
  if(!/ERR_CERT_AUTHORITY_INVALID|ERR_FILE_NOT_FOUND|fonts\.googleapis/.test(t))ferr.push(t);}});
 /* a first visit, GO: the bar and the renditions are measured on the column
    the Field lands with, shut, and the column is opened by a press below,
    before the readings that live in it */
 await fp.goto(FILE+'#landing',{waitUntil:'load'}); await booted(fp);
 const frame=pg=>pg.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 /* no masks: the six left both renditions for the Body's figure, CH */
 const LAYERS=['domains','addresses','stories','archetypes','patterns','chains','laws','gates','shadow'];

 /* WHERE IT SITS, on the default. Measured against the stage and the glass
    bar, which are the two things the ruling placed it by. */
 const place=await fp.evaluate(()=>{loadP(PERSON('James'));setTab(TAB.FIELD);render();
  const sw=document.getElementById('fview'),st=document.getElementById('stage'),fb=document.getElementById('fbar');
  const b=sw.getBoundingClientRect(),s=st.getBoundingClientRect();
  const lead=[...fb.querySelectorAll('.fb-b')].filter(x=>x.offsetParent)[0].getBoundingClientRect();
  const btns=[...sw.querySelectorAll('[data-fview]')];
  const zm=document.getElementById('fzoom').getBoundingClientRect();
  const d=id=>getComputedStyle(document.getElementById(id)).display;
  return {keys:btns.map(x=>x.getAttribute('data-fview')).join(','),
   pressed:btns.filter(x=>x.getAttribute('aria-pressed')==='true').map(x=>x.getAttribute('data-fview')).join(','),
   inStage:st.contains(sw),rightGap:s.right-b.right,leftGap:lead.left-s.left,
   mid:Math.abs((b.top+b.height/2)-(lead.top+lead.height/2)),barRight:fb.getBoundingClientRect().right,swLeft:b.left,
   folded:fb.classList.contains('folded'),zoomIn:zm.right<=s.right&&zm.bottom<=s.bottom&&zm.width>0,
   words:(sw.innerText||'').trim(),
   sizes:btns.map(x=>{const r=x.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)];}),
   cv:d('cv'),fbar:d('fbar'),frend:d('frend'),subbar:d('subbar'),fview:d('fview'),
   retired:['vbar','flay'].filter(id=>document.getElementById(id))};});
 /* THE SWITCH IS OFF, SV18, 5 November, his words with Frames struck through
    in red: "the other ways of displaying the field, let's turn those off."
    EZ's placement checks, the mirror of the bar's first circle and the bar's
    centre line, measured a switch that is no longer on the page, so they go
    with it, and what is held instead is that it is not on the page and that
    the picture is the wheel. The renditions stay drawable by fviewSet, and
    every check below that drives them by name still runs. */
 ok(place.fview==='none','the Wheel, Frames and Dial switch is not on the page, display '+place.fview);
 ok(place.pressed==='wheel','and the picture is the wheel, got '+place.pressed);
 ok(place.zoomIn,'and zoom, which left the bar to make that room, is on the stage');
 ok(place.cv==='block'&&place.fbar==='flex'&&place.frend==='none'&&place.subbar==='none',
  'on the wheel the canvas and the glass bar are up, no rendition, and no sub bar: "I don\'t want that secondary navigation"');
 ok(place.retired.length===0,'the depth row and the layer row the bar replaced are not in the document, found: '
  +(place.retired.join(', ')||'none'));
 /* THE SWITCH IS THE FIELD'S ALONE. The stage hosts every other surface as
    well, and nothing else in this file or the design gate would notice three
    buttons left in the left lane of the Summary: they clear the tap floor and
    they are not a tab host. With a rendition up, so its host and layer row
    are held to the same rule on the way out. */
 const away=await fp.evaluate(()=>{fviewSet('frames');const out=[];
  TABDEF.forEach(T=>{if(T.k===TAB.FIELD)return;setTab(T.k);
   ['fview','frend','fbar'].forEach(id=>{const e=document.getElementById(id),r=e.getBoundingClientRect();
    if(getComputedStyle(e).display!=='none'&&r.width>0&&r.height>0)out.push(T.nm+': '+id);});});
  setTab(TAB.FIELD);fviewSet('wheel');return out;});
 ok(away.length===0,'on every other surface the switch, the rendition and the glass bar are down, up: '+(away.join(', ')||'none'));

 /* EACH RENDITION, on a loaded profile. Every layer draws, the loop carries
    every body address and none of the four outside it, the core prints the
    reading, and nothing is set under the eleven pixel floor. */
 /* EVERY LAYER ON, which is the Blueprint preset. One set of switches on the
    glass bar drives all three pictures now, and the Field opens on
    Patterns, so the layers past it are off until someone turns them on;
    what this holds is that every layer draws when it is on.

    SEATS, SHADOW AND STORIES LEFT THE BAR'S OWN SWITCH ROW, 5 November, his
    red marks on the Field screenshot. LAYADD (ui/wheel.js) still carries
    them, so the pictures still draw them when they are on; only FB_LAYERS
    (ui/fieldbar.js), the bar's own switch list, lost the three entries.
    "want" is read off FB_LAYERS now, not LAYADD, so this checks the bar
    against what it still offers rather than against the model underneath
    it, which a regression that brings a switch back would still fail. */
 const drawn=async v=>{
  /* the bar opens shut since SV18, so it is opened with its own control to be
     measured; the switches it carries are FB_LAYERS, the model's less the
     three entries he took off it entirely */
  await fp.evaluate(v=>{loadP(PERSON('James'));setTab(TAB.FIELD);layPick(3);fviewSet(v);
   if(FB.classList.contains('shut'))FB_TOG.click();},v);
  await frame(fp);
  return fp.evaluate(L=>{const fr=document.getElementById('frend'),d=id=>getComputedStyle(document.getElementById(id)).display;
   const texts=[...fr.querySelectorAll('text')];
   const lays=[...document.querySelectorAll('#fbar .fb-full [data-fb]')];
   return {svg:!!fr.querySelector('svg.frsvg'),cv:d('cv'),fbar:d('fbar'),frend:d('frend'),subbar:d('subbar'),
    w:fr.clientWidth,h:fr.clientHeight,
    lays:lays.map(b=>b.getAttribute('data-fb')).sort().join(','),want:FB_LAYERS.map(l=>l.k).sort().join(','),
    layOn:lays.every(b=>b.getAttribute('aria-pressed')==='true'),
    laySizes:lays.map(b=>{const r=b.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)];}),
    counts:L.map(k=>[k,fr.querySelectorAll('.L-'+k+' [data-h], .L-'+k+' rect, .L-'+k+' path, .L-'+k+' circle').length]),
    nodes:FR_HIT.filter(h=>h.k==='node').length,body:W.length,
    outside:FR_HIT.filter(h=>h.k==='anchor'||(h.n&&FIELD.indexOf(h.n)>=0)).map(h=>h.n.k),
    kept:FIELD.length+' '+FIELD.every(n=>isFinite(n.sq)),
    /* NAMED CHANGE, percent phase 2 slice 1: the core prints CQ as a percent */
    figures:texts.map(t=>t.textContent).filter(s=>/^\d+%$/.test(s)),cq:Math.round(compute().CQ),
    small:texts.filter(t=>parseFloat(getComputedStyle(t).fontSize)<11).map(t=>t.textContent),
    calls:[...fr.querySelectorAll('[data-call]')].length};},LAYERS);};
 for(const v of ['frames','dial']){
  const o=await drawn(v);
  ok(o.svg&&o.frend==='block'&&o.cv==='none','"'+v+'" draws into the wheel\'s own cell and the canvas steps aside, '+o.w+' by '+o.h);
  ok(o.fbar==='flex'&&o.subbar==='none','"'+v+'" keeps the glass bar up over the picture, the same bar as the wheel\'s');
  ok(o.lays===o.want&&o.layOn,'"'+v+'": the bar carries a switch for every layer it still offers, all on, got '+o.lays);
  ok(o.laySizes.every(s=>s[0]>=44&&s[1]>=44),'"'+v+'": every layer clears the tap floor, '+JSON.stringify(o.laySizes.slice(0,3)));
  /* a worked example carries no story, so its stories layer is empty by right;
     the stories layer is held on a committed story further down */
  const empty=o.counts.filter(c=>c[0]!=='stories'&&c[1]===0).map(c=>c[0]);
  ok(empty.length===0,'"'+v+'": every layer draws on James, empty: '+(empty.join(',')||'none'));
  /* CHANGED 26 SEPTEMBER, and changed rather than cut. This asserted 112
     places, the 108 body addresses and the four outside the body drawn as
     anchors at the seam. The owner then ruled the four hidden from the
     picture and kept in the maths, CB in TASKS.md, so the check now holds
     both halves of that: every body address is on the loop, not one mark
     or hit record belongs to the four, and the engine still carries all four
     with a figure each. FR_SHOW_OUTSIDE in ui/rings.js turns them back on,
     and this is the check that has to be turned with it. */
  ok(o.nodes===o.body,'"'+v+'": every body address is on the loop, '+o.nodes+' of '+o.body);
  ok(o.outside.length===0,'"'+v+'": the four outside the body are not drawn, got '+(o.outside.join(', ')||'none'));
  ok(o.kept==='4 true','"'+v+'": and the engine still carries the four, each with a figure, got '+o.kept);
  ok(o.figures.length===1&&parseInt(o.figures[0],10)===o.cq,'"'+v+'": the core prints the reading, '+o.figures.join(',')+' against CQ '+o.cq);
  ok(o.small.length===0,'"'+v+'": nothing set under eleven pixels, '+JSON.stringify(o.small));
  console.log('  '+v.padEnd(7)+o.w+'x'+o.h+'  '+o.counts.map(c=>c[0].slice(0,4)+' '+c[1]).join('  ')
   +(v==='dial'?'  callouts '+o.calls:''));}

 /* HIDDEN UNDER EVERY LIGHTING AND AT BOTH WIDTHS, because the ruling said
    gone and not gone on the default. Each lighting reads its own ground off
    the stage and each width builds its own box, so each is a separate build of
    the picture, and a build is what this counts, read off FR_HIT after it. */
 const sweep=await fp.evaluate(async()=>{const was=S.theme,out=[],n=[0];loadP(PERSON('James'));setTab(TAB.FIELD);
  for(const L of LIGHTINGS)for(const v of ['frames','dial']){setLighting(L[0]);fviewSet(v);
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));n[0]++;
   const bad=FR_HIT.filter(h=>h.k==='anchor'||(h.n&&FIELD.indexOf(h.n)>=0)).length,
    nodes=FR_HIT.filter(h=>h.k==='node').length;
   if(bad||nodes!==W.length)out.push(L[0]+'/'+v+': '+bad+' outside, '+nodes+' body');}
  setLighting(was);return {builds:n[0],want:LIGHTINGS.length*2,bad:out};});
 ok(sweep.builds===sweep.want&&sweep.want>2&&sweep.bad.length===0,'the four are drawn under no lighting, '+sweep.builds
  +' builds at 1600, failing: '+(sweep.bad.join('; ')||'none'));
 await fp.setViewportSize({width:390,height:844});
 const narrow=[];
 for(const v of ['frames','dial']){const o=await drawn(v);
  if(o.outside.length||o.nodes!==o.body||o.w<60)narrow.push(v+': '+o.outside.length+' outside, '+o.nodes+' body, '+o.w+' wide');}
 ok(narrow.length===0,'and none at 390 either, failing: '+(narrow.join('; ')||'none'));
 /* back to the box and the rendition the loop above left, the dial at 1600,
    which is what the toggle and the callout checks below are measured on */
 await fp.setViewportSize({width:1600,height:1000});
 await drawn('dial');

 /* A LAYER TOGGLE HIDES THE LAYER AND ITS WORDS, and brings them back. */
 /* the switch is on the glass bar now, and a switch is a class the frame loop
    writes on the host, so each state is read a frame after the press */
 const tog=await fp.evaluate(async()=>{
  const fr2=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const b=document.querySelector('#fbar .fb-full [data-fb="saboteurs"]');
  /* A LAYER NOW LEAVES AND ARRIVES, FJ in TASKS.md: "where are my
     animations?" It fades out over 220ms and is then taken out by
     visibility, where it was display:none on the same frame. So a state is
     read once its move has run, 420ms after the press, and "gone" is what a
     person gets: not drawn and not pressable. Read on the frame after the
     press, the layer is still there and on its way out, which is the
     animation and not a defect. */
  const settle=()=>new Promise(r=>setTimeout(r,420));
  const gone=e=>{const cs=getComputedStyle(e);return cs.display==='none'||cs.visibility==='hidden';};
  const vis=()=>[...document.querySelectorAll('#frend .L-patterns')].filter(e=>!gone(e)).length;
  /* A FADE IS READ AS ANY FRAME BETWEEN WHOLE AND GONE, NOT AS ONE FRAME AT 120ms.
     The single read at 120ms had a margin of a few hundredths: measured on the
     build before this round and on this one alike, opacity read 0.90 to 0.96
     there when the fade had started on time and 1 when the frame loop was a
     frame late, so the gate failed three runs in four on a CPU that was
     otherwise idle. Sampling every frame for the 420ms the move takes asks the
     question that was meant, whether it ever stood part way, and a cut still
     fails it, because a cut has no frame between one and nothing. */
  /* THE FADE IS ALSO READ FROM THE STYLE, because a stalled frame loop on a
     loaded runner can step over the whole 220ms move without drawing a frame
     inside it, and sampling alone then reads a fade as a cut (it failed a
     documents only pull request on GitHub). A cut has no transition on
     opacity, so the configured move is the stable half of the question. */
  const before=vis(); b.click(); await fr2();
  const lp0=document.querySelector('#frend .frsvg .L-patterns');
  const tcs=lp0?getComputedStyle(lp0):null;
  const cfg=!!tcs&&/opacity|all/.test(tcs.transitionProperty)&&tcs.transitionProperty.split(',').some((x,i)=>/opacity|all/.test(x)&&(parseFloat(tcs.transitionDuration.split(',')[i%tcs.transitionDuration.split(',').length])||0)>0);
  let leaving=1, lo=1; const tEnd=performance.now()+400;
  while(performance.now()<tEnd){
   const o=[...document.querySelectorAll('#frend .frsvg .L-patterns')].map(e=>+getComputedStyle(e).opacity)[0];
   if(o>0&&o<1){leaving=o;break;} if(o===0){lo=0;break;}
   await new Promise(r=>requestAnimationFrame(r));}
  await settle(); const off=vis(), pressed=b.getAttribute('aria-pressed');
  b.click(); await fr2(); await settle();
  return {before:before,off:off,pressed:pressed,back:vis(),again:b.getAttribute('aria-pressed'),leaving:leaving,cfg:cfg};});
 ok(tog.before>0&&tog.off===0&&tog.pressed==='false','a toggle takes its layer off, marks and words, '+tog.before+' groups to '+tog.off);
 ok(tog.back===tog.before&&tog.again==='true','and a second press puts it back');
 ok((tog.leaving>0&&tog.leaving<1)||tog.cfg,'and it left by a fade, not a cut: a frame after the press read a part way opacity ('+tog.leaving+') or the layer carries a move on opacity ('+tog.cfg+')');

 /* THE CALLOUTS ARE INSIDE THE DIAL AND OFF EACH OTHER. The dial's reach is
    the outside of its domain band, measured off the drawing rather than
    derived. REVERSED 26 September, CT in TASKS.md: this held every name box
    clear of that reach, in the corners, and the owner then ruled "for the
    field, I do not like the way that the words stick out", which answered
    CR's Q5 on these six. Every box now has to sit inside it, read at its
    farthest corner, which only overstates. tests/collide.js holds the same
    on every profile at both widths. */
 const clear=await fp.evaluate(()=>{
  const fr=document.getElementById('frend'),hb=fr.getBoundingClientRect();
  const doms=[...fr.querySelectorAll('.L-domains > [data-h]')].map(e=>e.getBoundingClientRect());
  const x0=Math.min(...doms.map(b=>b.left)),x1=Math.max(...doms.map(b=>b.right));
  const y0=Math.min(...doms.map(b=>b.top)),y1=Math.max(...doms.map(b=>b.bottom));
  const cx=(x0+x1)/2,cy=(y0+y1)/2,R=Math.max(x1-x0,y1-y0)/2;
  const boxes=[...fr.querySelectorAll('[data-call] text')].map(t=>t.getBoundingClientRect());
  const inside=boxes.filter(b=>[[b.left,b.top],[b.right,b.top],[b.left,b.bottom],[b.right,b.bottom]]
   .every(q=>Math.hypot(q[0]-cx,q[1]-cy)<=R)).length;
  let over=0;for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i],b=boxes[j];
   if(a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom)over++;}
  const out=boxes.filter(b=>b.left<hb.left||b.right>hb.right||b.top<hb.top||b.bottom>hb.bottom).length;
  return {n:boxes.length,inside:inside,over:over,out:out,R:Math.round(R)};});
 ok(clear.n>=2,'the dial names something on James, '+clear.n+' lines');
 ok(clear.inside===clear.n,'every callout word sits inside the dial, '+clear.inside+' of '+clear.n+' inside a reach of '+clear.R);
 ok(clear.over===0&&clear.out===0,'and none overlaps another or leaves the cell, '+clear.over+' overlapping, '+clear.out+' outside');

 /* THE READOUT AND THE DRILL ARE THE WHEEL'S OWN. A real pointer, so the
    check also proves a thread drawn over an address does not take its press. */
 await fp.evaluate(()=>fviewSet('frames'));
 await frame(fp);
 const target=await fp.evaluate(()=>{
  let best=null;document.querySelectorAll('#frend .L-addresses [data-h]').forEach(e=>{const h=FR_HIT[+e.getAttribute('data-h')];
   if(h&&h.k==='node'&&h.n.cf&&(!best||h.n.sq>best.h.n.sq))best={e:e,h:h};});
  if(!best)return null;
  const b=best.e.getBoundingClientRect();rdClose();
  return {x:b.left+b.width/2,y:b.top+b.height/2,nm:best.h.n.k};});
 ok(!!target,'a held address is on the frames to point at');
 if(target){
  await fp.mouse.move(target.x,target.y); await fp.waitForTimeout(80);
  const pr=await fp.evaluate(()=>{const p=document.getElementById('probe');return {on:p.classList.contains('on'),t:p.textContent};});
  ok(pr.on&&pr.t.indexOf(target.nm)>=0,'hovering it puts the wheel\'s readout up, naming '+target.nm);
  ok(/Click for detail/.test(pr.t)&&!/Drag to change/.test(pr.t),'and it offers the click and not a drag nothing here can do');
  await fp.mouse.click(target.x,target.y); await fp.waitForTimeout(150);
  const dr=await fp.evaluate(()=>(document.getElementById('rdrill').textContent||''));
  ok(dr.indexOf(target.nm)>=0,'pressing it opens the address\'s own drill, '+dr.length+' chars');
  await fp.mouse.move(5,5);}

 /* A DOMAIN, A MASK AND AN ARCHETYPE ANSWER A PRESS, ON ALL THREE PICTURES.
    DY in TASKS.md, the owner on the shipped Field: "I click on Ideological, I
    get nothing in the information panel. I click on Magician, I get
    nothing." Reproduced 9 of 9 dead on James, a worked example, where the
    setter refuses: the dispatch sent a mask to a bare render and a domain or
    an archetype to its setter, and none of them to a drill.

    A real pointer, aimed at a pixel whose topmost mark is the one meant and
    whose 1.5 pixel cross is too. The first cut of this probe aimed at the
    centre of each mark's box, and the centre of a band's box is not on the
    band, so it pressed the empty cell and reported nothing opening for a
    reason that was its own. The saboteur is the control: its drill already
    opened before the fix, so a probe that cannot see an open panel fails
    there first. */
 /* CHANGED 28 SEPTEMBER: Ideological was pressed here as a mask. The masks
    left all three pictures for the Body's figure, CH in TASKS.md, and their
    press went with them: it is held on the figure in the energy block above,
    so the DY fix is still gated, on the surface that now carries it. */
 const presses=[['dom',null],['arch','Magician'],['sab',null]];
 await fp.evaluate(()=>{loadP(PERSON('James'));setTab(TAB.FIELD);});
 for(const view of ['wheel','frames','dial']){
  await fp.evaluate(v=>{layPick(3);fviewSet(v);render();},view);
  await frame(fp); await fp.waitForTimeout(120);
  for(const [kind,nm] of presses){
   const pt=await fp.evaluate(([view,kind,nm])=>{
    rdClose();
    const want=h=>h&&h.k===kind&&(kind!=='mk'||h.o.nm===nm)&&(kind!=='arch'||ARCH[h.j].nm===nm)
     &&(kind!=='dom'||S.doms.indexOf(h.j)>=0);
    const name=h=>kind==='dom'?DOMAINS[h.j].nm:kind==='arch'?ARCH[h.j].nm:h.o.nm;
    if(view==='wheel'){
     const c=document.getElementById('cv').getBoundingClientRect(),w=c.width,ht=c.height;
     for(let y=2;y<ht;y+=3)for(let x=2;x<w;x+=3){const h=hitTest(x,y);
      if(!want(h))continue;
      const all=[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].every(d=>hitTest(x+d[0],y+d[1])===h);
      if(all)return {x:c.left+x,y:c.top+y,nm:name(h)};}
     return null;}
    const at=(x,y)=>{const t=document.elementFromPoint(x,y);return t&&t.closest?t.closest('[data-h]'):null;};
    for(const e of document.querySelectorAll('#frend [data-h]')){
     const h=FR_HIT[+e.getAttribute('data-h')]; if(!want(h))continue;
     const r=e.getBoundingClientRect(); if(!r.width)continue;
     for(let gy=2;gy<=18;gy++)for(let gx=2;gx<=18;gx++){
      const x=r.left+r.width*gx/20,y=r.top+r.height*gy/20;
      if([[0,0],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].every(d=>at(x+d[0],y+d[1])===e))return {x:x,y:y,nm:name(h)};}}
    return null;},[view,kind,nm]);
   ok(!!pt,view+': a '+kind+' mark is there to press on James');
   if(!pt)continue;
   await fp.mouse.click(pt.x,pt.y); await fp.waitForTimeout(120);
   const got=await fp.evaluate(()=>{const d=document.getElementById('rdrill');
    return {shown:d.style.display!=='none',t:d.textContent||''};});
   ok(got.shown&&got.t.indexOf(pt.nm)>=0,view+': pressing '+pt.nm+' ('+kind+') opens its drill, '
    +(got.shown?got.t.length+' chars':'nothing in the panel'));}
  await fp.mouse.move(5,5);}
 /* and on the person's own profile the archetype press still sets the
    primary, and the drill it opens says so, because it reads after the set */
 const own=await fp.evaluate(async()=>{loadP(0);setTab(TAB.FIELD);fviewSet('frames');
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  rdClose(); const j=ARCH.findIndex(a=>a.nm==='Magician'), was=S.arcs.slice();
  hitPress({k:'arch',j:j},{shiftKey:false});
  const out={primary:S.arcs[0]===j,t:document.getElementById('rdrill').textContent||''};
  /* put it back, so the blank profile the checks below read is still blank */
  S.arcs=was; buildSoul(); syncSoul(); saveYou(); rdClose();
  return out;});
 ok(own.primary&&own.t.indexOf('Magician')>=0,'on your own profile the press still sets Magician as primary and opens its drill');
 await fp.evaluate(()=>{rdClose();loadP(PERSON('James'));});

 /* NOTHING IS READ OFF THE DEFAULTS. The person's own blank profile: no
    figure anywhere in the picture, and the dial names nothing. */
 const blank=await fp.evaluate(async()=>{loadP(0);setTab(TAB.FIELD);fviewSet('dial');
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const fr=document.getElementById('frend');
  return {unread:compute().unread,texts:[...fr.querySelectorAll('text')].map(t=>t.textContent),
   calls:fr.querySelectorAll('[data-call]').length};});
 ok(blank.unread,'the own profile is blank at a fresh start');
 ok(blank.texts.every(s=>!/\d/.test(s)),'no figure is printed off the defaults, got '+JSON.stringify(blank.texts));
 ok(blank.calls===0,'and the dial names nothing, '+blank.calls+' callouts');

 /* A STORY MARK SITS AT ITS OWN ADDRESS. The mockup read the atom key as a
    position, and the key is the address id, so every mark was drawn one
    address clockwise of its own. Two lines committed the way a person commits
    them, through the Story tab, on the person's own profile. */
 for(const t of ['My chest is tight in every meeting and I have told no one.',
                 'I felt nothing when we let forty people go and that frightens me.']){
  await fp.evaluate(t=>{loadP(0);setTab(TAB.REFLECT);stRender();srcTurnCommit(t);},t);
  await fp.waitForTimeout(60);
  await fp.evaluate(()=>{const b=document.getElementById('stapply');if(b&&!b.disabled)b.click();});
  await fp.waitForTimeout(60);}
 const atoms=await fp.evaluate(async()=>{setTab(TAB.FIELD);fviewSet('frames');
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const A=atomIndex(),total=Object.keys(A).reduce((a,k)=>a+A[k].length,0);
  const marks=[...document.querySelectorAll('#frend .L-stories [data-h]')].map(e=>FR_HIT[+e.getAttribute('data-h')]);
  return {total:total,marks:marks.length,wrong:marks.filter(h=>!A[h.n.i]||A[h.n.i].indexOf(h.v)<0).length};});
 ok(atoms.total>0,'the committed story put atoms on the field, '+atoms.total);
 ok(atoms.marks===atoms.total&&atoms.wrong===0,'every one is drawn, at its own address, '+atoms.marks+' drawn, '
  +atoms.wrong+' at the wrong address');

 /* ============================================================
    THE GLASS BAR, PORTED, AND HELD HERE SO IT STAYS TRUE OF THE BUILD.
    EV in TASKS.md: every piece of it was reported done while it was true of
    proto/glassbar alone, and the owner opened the Field and found the depth
    row, the switch in the centre pane and the readings along the foot. Each
    check below is one of the things ruled, measured on the shipped file,
    with a real pointer and real keys where a person would use them.
    ============================================================ */
 await fp.evaluate(()=>{rdClose();loadP(PERSON('James'));setTab(TAB.FIELD);layPick(3);fviewSet('frames');});
 await frame(fp);
 /* FLUSH. "I want the entire thing flush to the rectangle of the area." The
    visible marks, taken together, meet the frame's own box on all four
    sides. And with Domains off the frame makes room: the addresses move out
    into the band the domains left, rather than sitting where they were
    inside a band nobody can see. */
 const edges=()=>fp.evaluate(()=>{const fr=document.getElementById('frend'),hb=fr.getBoundingClientRect();
  const boxOf=sel=>{const rs=[...fr.querySelectorAll(sel)].map(e=>e.getBoundingClientRect()).filter(r=>r.width>0&&r.height>0);
   if(!rs.length)return null;
   return {l:Math.min(...rs.map(r=>r.left))-hb.left,t:Math.min(...rs.map(r=>r.top))-hb.top,
    r:hb.right-Math.max(...rs.map(r=>r.right)),b:hb.bottom-Math.max(...rs.map(r=>r.bottom))};};
  return {all:boxOf('.frsvg [data-h]'),addr:boxOf('.L-addresses [data-h]'),w:hb.width,h:hb.height};});
 const eOn=await edges();
 ok(eOn.all&&[eOn.all.l,eOn.all.t,eOn.all.r,eOn.all.b].every(g=>g>=-0.5&&g<=1.5),
  'frames: flush to its own box on all four sides, gaps '+JSON.stringify(eOn.all));
 await fp.evaluate(()=>{layToggle('domains');render();}); await frame(fp);
 const eOff=await edges();
 ok(eOff.addr&&eOn.addr&&eOff.addr.l<eOn.addr.l-4&&eOff.addr.t<eOn.addr.t-4,
  'frames: with Domains off the addresses move out to the edge the band left, left gap '
  +(eOn.addr&&eOn.addr.l.toFixed(1))+' to '+(eOff.addr&&eOff.addr.l.toFixed(1)));
 await fp.evaluate(()=>{layPick(3);render();}); await frame(fp);
 /* ZOOM. "With Dial and Frame, I want to be able to use mouse wheel zoom in,
    and then when I frame it, it just snaps back." A real mouse wheel over the
    picture, a real drag, and the F key, on both renditions and on the wheel. */
 for(const v of ['frames','dial']){
  await fp.evaluate(v=>{rdClose();fviewSet(v);},v); await frame(fp);
  const at=await fp.evaluate(()=>{const b=document.getElementById('frend').getBoundingClientRect();
   return {x:b.left+b.width*.3,y:b.top+b.height*.4};});
  await fp.mouse.move(at.x,at.y);
  for(let i=0;i<4;i++){await fp.mouse.wheel(0,-100);await fp.waitForTimeout(30);}
  const z=await fp.evaluate(p=>{const fr=document.getElementById('frend'),b=fr.getBoundingClientRect();
   return {s:FZ.s,t:fr.querySelector('.frsvg').style.transform,px:p.x-b.left,py:p.y-b.top,
    wx:(p.x-b.left-FZ.x)/FZ.s,wy:(p.y-b.top-FZ.y)/FZ.s,pill:(document.querySelector('#fzoom [data-fb=zfit] .fb-v')||{}).textContent};},at);
  ok(z.s>1.3&&/scale/.test(z.t),v+': the mouse wheel zooms the picture in, to '+z.s.toFixed(2)+'x');
  ok(Math.abs(z.wx-z.px)<1&&Math.abs(z.wy-z.py)<1,v+': about the pointer, the point under it stays under it, '
   +z.wx.toFixed(1)+','+z.wy.toFixed(1)+' against '+z.px.toFixed(1)+','+z.py.toFixed(1));
  ok(z.pill===z.s.toFixed(1)+'×',v+': and the reframe circle says how far in, '+z.pill);
  const d0=await fp.evaluate(()=>({x:FZ.x,y:FZ.y}));
  await fp.mouse.down(); await fp.mouse.move(at.x+60,at.y+40,{steps:8}); await fp.mouse.up();
  await fp.waitForTimeout(60);
  const d1=await fp.evaluate(()=>({x:FZ.x,y:FZ.y,drill:document.getElementById('rdrill').style.display}));
  ok(Math.abs(d1.x-d0.x-60)<1.5&&Math.abs(d1.y-d0.y-40)<1.5,v+': a drag pans it, moved '
   +(d1.x-d0.x).toFixed(1)+','+(d1.y-d0.y).toFixed(1)+' for a 60,40 drag');
  ok(d1.drill==='none'||d1.drill==='','and a drag that moved the picture opened nothing on the way, drill '+d1.drill);
  await fp.keyboard.press('f');
  const r=await fp.evaluate(()=>({s:FZ.s,x:FZ.x,y:FZ.y,t:document.querySelector('#frend .frsvg').style.transform}));
  ok(r.s===1&&r.x===0&&r.y===0&&r.t==='',v+': F snaps it back to the whole picture, '+JSON.stringify(r));
  await fp.mouse.move(5,5);}
 {await fp.evaluate(()=>{fviewSet('wheel');}); await frame(fp);
  const c=await fp.evaluate(()=>{const b=document.getElementById('cv').getBoundingClientRect();return {x:b.left+b.width/2,y:b.top+b.height/2};});
  await fp.mouse.move(c.x,c.y);
  for(let i=0;i<3;i++){await fp.mouse.wheel(0,-100);await fp.waitForTimeout(30);}
  const zin=await fp.evaluate(()=>S.zoom);
  await fp.keyboard.press('f');
  const zout=await fp.evaluate(()=>({z:S.zoom,x:S.panx,y:S.pany}));
  ok(zin>1.3&&zout.z===1&&zout.x===0&&zout.y===0,'wheel: the mouse wheel zooms in, to '+zin.toFixed(2)+'x, and F snaps it back, '+JSON.stringify(zout));
  await fp.mouse.move(5,5);}
 /* A SWITCH REACHES THE WHEEL. Laws off on the glass bar and the wheel draws
    no law and offers none to press; on again and they are back. */
 const lawsGone=await fp.evaluate(async()=>{const fr2=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const b=document.querySelector('#fbar .fb-full [data-fb="laws"]'),n=()=>HIT.filter(h=>h.k==='law').length;
  const before=n(); b.click(); await fr2(); const off=n(); b.click(); await fr2();
  return {before:before,off:off,back:n(),custom:LAYSET,view:S.view};});
 ok(lawsGone.before>0&&lawsGone.off===0&&lawsGone.back===lawsGone.before,
  'wheel: the Laws switch takes the laws off the wheel and puts them back, '+lawsGone.before+' to '+lawsGone.off+' to '+lawsGone.back);
 ok(lawsGone.custom===null&&lawsGone.view===3,'and a set that lands back on a preset is that preset again, not a copy of it');
 /* THE GLASS TAKES THE TONE OF THE GROUND IT LIES ON, read by stageLight().
    Glass white lays a paper stage, and so does Glass blue, which is Glass white
    with its greys moved toward blue (18 November); Snow keeps the ruled #101010
    under paper rails, so there the glass stays dark. */
 const tone=await fp.evaluate(()=>{const was=S.theme,o={};
  ['dark','snow','glasswhite','glassblue'].forEach(t=>{setLighting(t);o[t]={lt:document.getElementById('fbar').classList.contains('fb-lt'),stage:stageLight()};});
  setLighting(was);return o;});
 ok(Object.keys(tone).every(t=>tone[t].lt===tone[t].stage)&&tone.glasswhite.lt&&tone.glassblue.lt&&!tone.snow.lt,
  'the bar\'s glass follows the stage\'s own ground under every lighting tried, '+JSON.stringify(tone));
 /* THE READINGS, IN THE LEFT RAIL, AS CIRCLES, CQ THE LARGER. "You should go
    on the left hand side" and "I do want the CQ number bigger, so it's in
    your face." And EZ in TASKS.md: SQ out of this row, "SQ is a total sum of
    the DQ anyway", accuracy kept in it, "just make sure there's just two
    rows." So DQ and CQ on one centre line, the four under them, and no SQ in
    the dock while the bar's Addresses circle still carries it.
    AND ACCURACY IS NOT IN IT. Round LR in TASKS.md, his words: "move it back
    to the center render area, but lower left-hand corner, opposite of like
    the zoom keys on the horizontal line." So it is held to zoom: on the
    stage, in the lower left, its circle on the centre line of the lowest
    zoom circle, and as far in from the left edge as zoom is from the right.
    Measured with the column open, which is the narrower stage. */
 /* the readings are in the left column, which a first visit lands on shut, GO,
    so it is opened the way a person opens it */
 await fp.click('#lfold'); await fp.waitForTimeout(300);
 /* ROUND OG AND ROUND RB: EVERY ELEMENT OF THE BLOCK IS ONE BAR. OG, his
    words: "instead of the circles, have those horizontal bars stacked on top
    of each other with the text, with their name, and the color of the bar
    based off of the percent." RB: "This stack of elements should all be bar
    style with the symbolic icon and the text inside of the bar itself to
    maximize space. Coherence, decoherence is CQ and DQ is on the same bar."
    So the block is eight bars in one column: the CQ and DQ pair, the five
    single readings, and the orientation and balance pairs. OT gave three of
    the singles their element's colour, "Energy is yellow. Awareness is Indigo
    will is blue", and the two he gave no element keep the ramp. Measured
    after the first sight's sweep has finished, so a fill is the value and
    not a frame on the way to it. The rest of the menu's rules are held whole
    in tests/railmenu.js, called at the end of this file. */
 const dock=await fp.evaluate(async()=>{const d=document.getElementById('fdock'),left=document.getElementById('lcol');
  await new Promise(r=>setTimeout(r,ENTER_SPAN+9*ENTER_STAGGER+250));
  const mid=r=>r.top+r.height/2;
  const rows=[...d.querySelectorAll('.rbar,.rb2')].filter(e=>e.offsetParent), rr=rows.map(e=>e.getBoundingClientRect());
  const bars=[...d.querySelectorAll('.rbar')], rc=bars.map(e=>e.getBoundingClientRect());
  const R=compute(), f=R.flow;
  /* NAMED CHANGE, percent phase 2 slice 1, 17 October: each bar fills
     pct(kind, value), the whole percent its figure prints (engine/pct.js),
     so the fill and the colour ramp are read off that and not off the raw
     value times a hundred. */
  /* NAMED CHANGE, 30 October: r1 "the level" from mockups/dual-readings,
     picked by the owner for the left-hand side. DQ leads the amounts in the
     root red, Radiance is drawn in light (the ink warmed by Solar), and Flow
     is seven cells in its seats' own colours with its mark in the ink, so the
     two that kept the ramp under round OG do not any more. */
  /* NAMED CHANGE, 1 December, screenshot 117: the DQ row is gone (Flow
     shows the shadow weight seat by seat, ui/ui.js says how that was
     checked), and Vitality, Awareness, Will and Radiance are the Body page's
     ring buttons (rbOrb), so Flow is the one bar left and the four are
     measured as rings below, against the same figures and colours. */
  const want=[['Flow',pct('flow',f),'var(--ink)']];
  const owant=[['Vitality',pct('vitality',R.X),seatCol('Solar')],['Awareness',pct('awareness',R.Y),seatCol('3rd Eye')],['Will',pct('will',R.Z),seatCol('Throat')],
   ['Radiance',pct('radiance',R.radiance),'color-mix(in srgb,var(--ink) 86%,'+seatCol('Solar')+')']];
  /* MOVED TO #keytop, 2 December: Vitality, Awareness, Will and Radiance
     left #keylo for their own host, first inside #fdock, above the pairs
     (ui/ui.js, atuned_src/shell/body.html). #keylo kept only Flow. */
  const orbs=[...d.querySelectorAll('#keytop .rb-orb')], orc=orbs.map(e=>e.getBoundingClientRect());
  const pairs=[...d.querySelectorAll('.rb2')];
  const sp=v=>String(v||'').replace(/\s+/g,'').toLowerCase();
  const bar={names:bars.map(e=>e.querySelector('.rb-n').textContent),
   pairNames:pairs.map(p=>[...p.querySelectorAll('.rb2-n')].map(n=>n.textContent)),
   stacked:rr.every((r,i)=>i===0||r.top>=rr[i-1].bottom-0.5),
   oneColumn:new Set(rr.map(r=>Math.round(r.left))).size===1&&new Set(rr.map(r=>Math.round(r.width))).size===1,
   heights:[...new Set(rr.map(r=>Math.round(r.height)))],
   fills:bars.map((e,i)=>{const f=e.querySelector('.rb-f'); return want[i][0]==='Flow'?!f:!!f&&Math.abs(parseFloat(f.style.width)-Math.max(0,Math.min(100,want[i][1])))<0.1;}),
   colours:bars.map((e,i)=>sp(e.style.getPropertyValue('--c'))===sp(want[i][2])),
   tall:Math.min(...rr.map(r=>r.height)),
   /* r1: the name and the figure sit on one line inside the row and above
      its track, never inside a fill, and nothing draws them twice */
   inside:bars.every(e=>{const b=e.getBoundingClientRect(),n=e.querySelector('.rb-n').getBoundingClientRect(),v=e.querySelector('.rb-v').getBoundingClientRect(),
    t=e.querySelector('.rb-t').getBoundingClientRect();
    return n.top>=b.top&&v.top>=b.top&&n.bottom<=t.top+0.5&&v.bottom<=t.top+0.5&&Math.abs((n.top+n.bottom)/2-(v.top+v.bottom)/2)<2&&v.right<=b.right;}),
   /* in a pair, each pole's mark and word sit on the row's line, at its own
      end, with the one figure between them */
   pairInside:pairs.every(p=>{const b=p.getBoundingClientRect(), ps=[...p.querySelectorAll('.rb2-p')].map(x=>x.getBoundingClientRect()), f=p.querySelector('.rb2-f').getBoundingClientRect();
    const ics=p.querySelectorAll('.rb2-p .rb-ic').length;
    return ps.length===2&&ics===2&&p.querySelectorAll('.rb2-v').length===1&&ps.every(x=>x.top>=b.top-0.5&&x.bottom<=b.bottom+0.5&&x.left>=b.left&&x.right<=b.right)&&ps[0].right<=f.left&&f.right<=ps[1].left;}),
   twice:d.querySelectorAll('.rb-over').length,
   orbNames:orbs.map(e=>e.querySelector('.fb-nm').textContent),
   orbFills:orbs.map((e,i)=>Math.abs(parseFloat(e.querySelector('.fb-arc .val').getAttribute('stroke-dasharray'))-Math.max(0,Math.min(100,owant[i][1])))<0.1),
   orbColours:orbs.map((e,i)=>sp(e.style.getPropertyValue('--c'))===sp(owant[i][2])),
   /* TWO ROWS OF TWO, NOT ONE ROW OF FOUR, 1 December, his words: "do those
      2 by 2... what can we do to maximize their button space." Same four,
      same reading order, the top pair level with each other and the
      bottom pair level with each other, the bottom pair strictly under
      the top one, so a reader's eye still lands on Vitality first. */
   orbOneRow:orc.length===4&&Math.round(orc[0].top)===Math.round(orc[1].top)
    &&Math.round(orc[2].top)===Math.round(orc[3].top)&&orc[2].top>orc[0].bottom-0.5,
   orbTap:orc.every(r=>r.width>=44&&r.height>=44),
   /* the grid still starts and ends on Flow's own edges, column position
      carrying that regardless of how many rows sit under it. NAMED
      CHANGE, 5 December: measured against Flow's card and no longer its
      track. Flow is a bordered card with 12 of padding on every side now
      (head.html, "ONE GAP, MEASURED ON THE INK"), so its track sits 13
      inside the card, and the tiles' borders line up with the card's
      border, which is the edge the eye reads. */
   orbEdges:orc.length===4&&bars.length===1?[+(orc[0].left-bars[0].getBoundingClientRect().left).toFixed(1),
    +(orc[3].right-bars[0].getBoundingClientRect().right).toFixed(1)]:null,
   /* the wire is gone and gives its gutter back: nothing in the dock to the
      left of the bars */
   wire:!!d.querySelector('.rw-bus,.rw-rad'), gutter:Math.round(rr[0].left-d.getBoundingClientRect().left)};
  const st=document.getElementById('stage'),s=st.getBoundingClientRect(),acc=document.getElementById('acc');
  const ac=document.querySelector('#accbtn .cr').getBoundingClientRect(),ab=acc.getBoundingClientRect();
  const zs=[...document.querySelectorAll('#fzoom .fb-b')].filter(x=>x.offsetParent).map(x=>x.getBoundingClientRect());
  const low=zs.sort((a,b)=>b.bottom-a.bottom)[0];
  return {inLeft:left.contains(d),inStage:st.contains(d),bar,
   sq:!!document.querySelector('#fdock [data-q=sq]'),
   sqElsewhere:/SQ/.test((document.querySelector('#fbar [data-fb=addresses]')||{}).getAttribute('data-tip')||''),
   keylo:left.contains(document.getElementById('keylo')),
   acc:{inStage:st.contains(acc),inLeft:left.contains(acc),
    lowerLeft:ab.left-s.left<s.width/4&&s.bottom-ab.bottom<s.height/8,
    level:+Math.abs(mid(ac)-mid(low)).toFixed(2),
    mirror:+Math.abs((ab.left-s.left)-(s.right-Math.max(...zs.map(r=>r.right)))).toFixed(2),
    overlay:typeof OVERLAY!=='undefined'&&OVERLAY.indexOf('acc')>=0}};});
 ok(dock.inLeft&&!dock.inStage&&dock.keylo,'the readings sit at the head of the left rail and none of them along the stage\'s foot');
 ok(JSON.stringify(dock.bar.names)==='["Flow"]',
  '1 December: Flow is the one amount left as a bar, the DQ row is gone, '+JSON.stringify(dock.bar.names));
 ok(JSON.stringify(dock.bar.orbNames)==='["Vitality","Awareness","Will","Radiance"]'&&dock.bar.orbOneRow&&dock.bar.orbTap,
  '1 December: the four are buttons 2 by 2, in reading order, each at the 44px floor, '+JSON.stringify(dock.bar.orbNames));
 ok(dock.bar.orbFills.every(Boolean)&&dock.bar.orbColours.every(Boolean),
  'OG, OT: each ring is filled to its own figure in its element\'s colour, radiance in light, '+JSON.stringify([dock.bar.orbFills,dock.bar.orbColours]));
 ok(dock.bar.orbEdges&&dock.bar.orbEdges.every(x=>Math.abs(x)<1),
  '16 November symmetry: the grid of four starts and ends on Flow\'s own edges, '+JSON.stringify(dock.bar.orbEdges));
 /* THREE PAIRS, NOT FOUR, 2 December: action left the pair shape for six
    ring tiles (#actbar), the same shape the four above already use, so it
    never enters this list; see tests/railmenu.js RM1/RM4 for that check. */
 ok(JSON.stringify(dock.bar.pairNames)==='[["CQ","DQ"],["Positive","Negative"],["Masculine","Feminine"]]',
  '30 October: three pairs, and the coherence pair reads CQ at one end and DQ at the other, '+JSON.stringify(dock.bar.pairNames));
 ok(dock.bar.stacked&&dock.bar.oneColumn,'r1: every bar stacked one on top of the next, in one column of one width, '+JSON.stringify({stacked:dock.bar.stacked,oneColumn:dock.bar.oneColumn}));
 ok(dock.bar.tall>=44,'r1: every row at the 44px floor, '+JSON.stringify(dock.bar.heights));
 ok(dock.bar.fills.every(Boolean),'OG, r1: every amount is filled to its own figure, and Flow is its cells, '+JSON.stringify(dock.bar.fills));
 ok(dock.bar.colours.every(Boolean),'OT, r1: flow\'s mark in the ink, '+JSON.stringify(dock.bar.colours));
 ok(dock.bar.inside&&dock.bar.twice===0,'r1: the name and the number sit on one line above the track, never inside a fill and never drawn twice, '+JSON.stringify({inside:dock.bar.inside,twice:dock.bar.twice}));
 ok(dock.bar.pairInside,'r1: in every pair both poles\' marks and words sit on the row\'s line, each at its own end, with one figure between them');
 ok(!dock.bar.wire&&dock.bar.gutter<=1,'RB, RZ: the unnamed wire beside the bars is gone and its gutter with it, '+JSON.stringify({wire:dock.bar.wire,gutter:dock.bar.gutter}));
 ok(!dock.sq&&dock.sqElsewhere,'SQ is off the dock and only off the dock: the bar\'s Addresses circle still says SQ');
 ok(dock.acc.inStage&&!dock.acc.inLeft&&dock.acc.lowerLeft,
  'LR: accuracy lies on the stage in its lower left and not in the rail, '+JSON.stringify(dock.acc));
 ok(dock.acc.level<1&&dock.acc.mirror<1,
  'LR: accuracy\'s circle is level with the lowest zoom circle and as far in from the left as zoom is from the right, '+JSON.stringify(dock.acc));
 ok(dock.acc.overlay,'LR: and it is in OVERLAY, so the wheel measures its radius against it');

 /* THE CIRCLES MOVE INTO A CHANGED VALUE rather than snapping, EZ: "I want to
    be able to see the animations on these." Sampled a frame after a load that
    moves CQ: the ring is on its way and not yet at the end. */
 /* CQ is half of the pair since round RB, so the single bar sampled is
    vitality, and the CQ pole is read off the pair's own record in the frame
    the change lands: it leaves from where it stood for the new figure, which
    is a sweep and not a snap whatever the machine's frame rate. */
 const mo=await fp.evaluate(async()=>{loadP(PERSON('Marcus'));render();
  /* VITALITY IS A RING SINCE 1 DECEMBER (rbOrb), swept by the same mover
     the bar was (RB_ROW, ui/component.js), so its fill is the ring's dash */
  /* MOVED TO #keytop, 2 December: see the comment above dock.bar.orbs. */
  const row=()=>document.querySelector('#keytop .rb-orb[data-q=xyz]');
  const bar=()=>{const c=row().querySelector('.fb-arc .val');
   return {style:{width:c.getAttribute('stroke-dasharray').split(' ')[0]}};};
  /* AND THE ROW HAS TO BE ON SCREEN TO SWEEP AT ALL, 17 November. #keylo is
     display:none off the Field (head.html, body:not(.tab-field)), and the
     Field's own left column can be shut, which is the same thing again: with
     no offsetParent rbMotion skips the row on purpose, nothing tweens it, and
     the width stays at the figure rbRow already wrote into the markup, which
     is the goal. Every reading below then says snap for a product that is
     fine, the same trap tests/seed.js's LCOL_SEED was written for. So the
     precondition is measured and carried out, rather than assumed: a check
     that cannot see its own row says so instead of blaming the sweep. */
  const shown=!!row().offsetParent;
  await new Promise(r=>setTimeout(r,ENTER_SPAN+9*ENTER_STAGGER+250));
  const was=parseFloat(bar().style.width), cqWas=RB2.coh.l1; loadP(PERSON('James'));render();
  const goal2=parseFloat(row().getAttribute('data-w'));
  const cqFrom=RB2.coh.l0, cqTo=RB2.coh.l1;
  /* WATCHED, NOT SAMPLED AT ONE GUESSED INSTANT, 17 November, after three
     measured attempts at an instant all missed. The old reading took two
     requestAnimationFrame callbacks and called that "part way in", but a
     frame is whatever the renderer has time for: measured on this page they
     ate 314 of the sweep's own 380ms (ENTER_SPAN) and landed 0.14 from the
     end of a 27 point swing, which reads as a snap against a product that is
     sweeping correctly. A fixed 80ms delay was no better, because a timer
     here overruns by hundreds of milliseconds under load: four runs read
     15.12, 16.20, 20.99 and 16.23, so one of the four still missed.
     Neither instant is wrong by a little; asking for an instant is the wrong
     question on a machine that cannot promise one. So the sweep is watched
     all the way instead, and the check is the one it always meant: a sweep
     passes through the middle, a snap never does. A slow machine takes fewer
     samples, it does not take a wrong one, and a snap gives none at all. */
  /* read off the row's own mover, the way the CQ pole below is read off
     RB2: it is set up in the same render that changes the figure, and it
     carries where the sweep leaves from, where it is going and whether it
     has anything left to do. A tween laid from the old figure to the new
     one is the sweep; w0 already at the goal, or a mover done before it
     starts, is the snap. Nothing here waits, so nothing here can be late. */
  /* by the row's own identity and never by where it sits, which is this
     project's own rule and the reason the render watch once measured one
     strip nine times */
  /* MOVED TO #keytop, 2 December: rbMotion keys its movers by host id and
     the row's own index inside that host (ui/component.js), so the key
     moved with the row. */
  var hk=document.getElementById('keytop');
  var rows=Array.prototype.slice.call(hk.querySelectorAll(RB_ROW));
  var mk=RBMO['keytop:'+rows.indexOf(row())];
  const laid=!!mk&&!mk.done&&Math.abs(mk.w0-was)<1&&Math.abs(mk.w1-goal2)<0.05;
  const seen=[]; const t0w=performance.now();
  while(performance.now()-t0w<ENTER_SPAN+60){
   const w=parseFloat(bar().style.width); seen.push(w);
   if(Math.abs(w-goal2)<0.01)break;
   await new Promise(r=>requestAnimationFrame(r)); }
  const mid2=seen.find(w=>Math.abs(w-goal2)>0.5&&Math.abs(w-was)>0.01);
  const swept=mid2!==undefined;
  await new Promise(r=>setTimeout(r,ENTER_SPAN+120));
  const end=parseFloat(bar().style.width);
  return {shown,laid,swept,seen:seen.length,was,goal2,mid2,end,cqWas,cqFrom,cqTo,cqWant:compute().CQ};});
 ok(mo.shown,'the vitality row is on screen, so the sweep below is measurable at all');
 ok(mo.shown&&mo.laid&&Math.abs(mo.goal2-mo.was)>1,
  'a changed vitality is laid out as a sweep and not a snap: from '+mo.was.toFixed(1)+' toward '+mo.goal2.toFixed(1)
  +(mo.swept?', seen part way at '+mo.mid2.toFixed(1):', and the paint between the two went by in under a frame'));
 ok(Math.abs(mo.cqFrom-mo.cqWas)<0.5&&Math.abs(mo.cqTo-mo.cqWant)<0.05&&Math.abs(mo.cqTo-mo.cqWas)>1,
  'RB: the CQ pole sweeps too, leaving from '+mo.cqFrom.toFixed(1)+' for '+mo.cqTo.toFixed(1));
 ok(Math.abs(mo.end-mo.goal2)<0.05,'and lands exactly on its value, '+mo.end.toFixed(2)+' against '+mo.goal2.toFixed(2));

 /* ROUND OM AND OO, THE LEFT MENU RE-CUT. His words: "For coherence and
    decoherence, the percent is fine. For shadow, have hashes for each of the
    shadow chakra colors. And have those bars moving. Vertically. Flow. Let's
    use an actual sine wave. When a person's sine wave is healthy, it ranges
    full spectrum zero to one. Otherwise, we get to show how choppy it is. By
    the weights of the chakra. Let's move masculine and feminine and benign
    and malignant here." And OO: the animation in the left menu does not reach
    into the centre pane. Held here: the six rows are still six rows; the
    shadow row is seven hashes, one a seat in the seat's colour, each as high
    as the charge on that seat's addresses; the flow row is a wave of seven
    stretches whose range is the full zero to one when every seat passes
    everything and is rougher and smaller when they do not; the two dials sit
    in the block; the Awareness grids are folded to two lines on a first
    visit; the word was Decoherence on the bar and on its circle until 5
    November, when his own red marks took that circle off the bar entirely,
    held below as its absence rather than its name; and nothing of the menu
    is drawn on the stage. */
 const om=await fp.evaluate(async()=>{
  loadP(PERSON('Tomas'));setTab(TAB.FIELD);render();
  await new Promise(r=>setTimeout(r,ENTER_SPAN+9*ENTER_STAGGER+300));
  /* ROUND RB AND PC, ported in the P3 menu pass: the seven hashes went with
     "a solid bar of color". NAMED CHANGE, 30 October, r1: the CQ and DQ bar
     went with RB's drawing, coherence is CQ against its own shadow, DQ is an
     amount, and round OM's wave is seven cells, which the r1 review records
     as "OM, Flow as a sine wave: replaced by cells". What OM asked the wave
     to show is still held, by the cells: a healthy chain, every seat passing
     everything, ends its step at the top, and a heavy one ends lower. The
     pair's swing and the cells' own rules are held in tests/railmenu.js. */
  const fl=document.querySelector('#fdock .rbar[data-q=flow]'), pair=document.querySelector('#fdock .rb2[data-pair=coh]');
  const end=d=>+(/V(-?[\d.]+)H700$/.exec(d)||[,NaN])[1];
  const dock=document.getElementById('fdock');
  return {rows:dock.querySelectorAll('.rbar,.rb2').length,
   hashes:dock.querySelectorAll('.rb-hash').length,
   cohName:pair?[...pair.querySelectorAll('.rb2-n')].map(n=>n.textContent).join():'',
   dqRow:!!dock.querySelector('#keylo .rbar[data-q=dq]'),
   cells:fl.querySelectorAll('.rb-cell').length, wave:fl.querySelectorAll('path.wv,.rb-wave').length,
   flTall:fl.getBoundingClientRect().height,
   healthyEnd:end(rbStepD([1,1,1,1,1,1,1])), tomEnd:end(fl.querySelector('.rb-step path').getAttribute('d')), tomFlow:flSpeed()*100,
   dials:dock.contains(document.getElementById('polbar'))&&dock.contains(document.getElementById('bal'))&&!document.getElementById('axpick'),
   oldSection:!!document.querySelector('.lsec[data-sec=lean]'),
   /* the fold sits inside Root Energetics since 30 November, so it has a box
      only once that is open; Psychospiritual itself stays shut */
   reOpen:(()=>{const e=document.querySelector('.lsec[data-sec=energetics]');if(!e.classList.contains('open'))e.querySelector('.lsec-hd').click();return e.classList.contains('open');})(),
   soulOpen:document.querySelector('.lsec[data-sec=soul]').classList.contains('open'),
   fold:[...document.querySelectorAll('#awsum .aw-r')].map(b=>{const r=b.getBoundingClientRect();return [b.getAttribute('data-aw'),Math.round(r.height),Math.round(r.width)];}),
   foldCircles:document.querySelectorAll('#awsum .aw-c').length,
   /* and shut again, so the arrival checks below still find it as it opens */
   reShut:(()=>{const e=document.querySelector('.lsec[data-sec=energetics]');if(e.classList.contains('open'))e.querySelector('.lsec-hd').click();return !e.classList.contains('open');})(),
   shadowCircle:(document.querySelector('#fbar [data-fb=shadow]')||{getAttribute:()=>''}).getAttribute('aria-label'),
   overlay:!!document.getElementById('rlink'),
   rail2:document.body.classList.contains('rail2')};});
 /* NAMED CHANGE, 2 December, overriding the 1 December round 2 note kept
    for the record: Action left the pair shape for six ring tiles
    (#actbar), the same shape the four above already use, so coh/lean/bal
    and Flow are the only rows left, four of them, and the six gates are
    buttons and not rows, same as the four orbs above and DQ still no row
    of its own. */
 ok(om.rows===4&&om.hashes===0&&om.cohName==='CQ,DQ'&&!om.dqRow,'30 October, 2 December: four rows, no hash column, coherence is CQ against DQ and DQ is no row of its own, '+JSON.stringify([om.rows,om.hashes,om.cohName,om.dqRow]));
 ok(om.cells===7&&om.wave===0&&om.flTall>=44,'r1: Flow is seven cells, one a seat, and the wave is gone, '+JSON.stringify({cells:om.cells,wave:om.wave,tall:om.flTall}));
 ok(om.healthyEnd===0&&Math.abs(om.tomEnd-(100-om.tomFlow))<0.1,
  'OM, r1: a healthy chain\'s step ends at the top, and a heavy person\'s ends at what reaches the crown, '+JSON.stringify({healthy:om.healthyEnd,tomas:om.tomEnd,flow:+om.tomFlow.toFixed(2)}));
 ok(om.dials&&!om.oldSection,'OM, RB: orientation and balance sit in the block with the readings, their old section is gone, and so is the switch between two dial designs');
 ok(!om.soulOpen&&om.fold.length===2&&om.fold.every(f=>f[1]>=44)&&om.foldCircles>=2,'OM: the Awareness grids fold to a domain line and an archetype line, each 44 or more, '+JSON.stringify(om.fold));
 ok(om.shadowCircle==='','OM: the Decoherence circle is gone from the bar, 5 November, his own mark on it, got '+JSON.stringify(om.shadowCircle));
 ok(!om.overlay&&!om.rail2,'OO: nothing of the left menu is drawn on the stage, and option two is not on by default');
 /* THE CHAIN KEY IS GONE, 18 November, his words: "I also asked you to get
    rid of the chain. I don't even know what this is doing here." It said only
    what is computed (round of 31 October: its fifth row read "Archetype: the
    shape the whole pattern points toward" under a heading that made it a tier,
    and the four field anchors were in no key) and three checks held that: the
    heading, the Archetype row, and the anchors' row with its live crown and
    root figures. They are replaced by this one, which asks that the section,
    its key and its Outside the chain rows are not in the rail at all. What an
    anchor says about itself did not go with the key: the drill and the hover
    below read FIELD and are held as before. Each figure is read off FIELD,
    never typed, so those checks hold for whichever person this page carries. */
 const ck=await fp.evaluate(()=>{
  const pc=n=>Math.max(0,Math.min(100,Math.round((n.sq||0)*10)));
  const up=FIELD.filter(n=>n.b==='Field-Above'), dn=FIELD.filter(n=>n.b==='Field-Below');
  return {gone:!document.getElementById('chainkey')&&!document.querySelector('.lsec[data-sec=chain]')&&!document.querySelector('.chk-row'),
   above:pc(up[0]), below:pc(dn[0]),
   drill:nodeDrillHtml(up[0]), hover:frDescribe({k:'anchor',n:dn[0]},compute())};});
 ok(ck.gone,'chain key: the chain section, its colour key and the Outside the chain rows are gone from the left rail, 18 November');
 /* FIXED, stale: drills.js said "seat" here before the 18 November rename
    (seat to point, tools/vocab-rules.py); the hover check right below
    already read "point" and this one was the one occurrence the vocab
    merge missed. */
 ok(!/Charge held here/.test(ck.drill)&&ck.drill.indexOf('average weight of the crown point it extends, <b>'+ck.above+'%</b>')>=0,
  'an anchor\'s drill states its point average and never "held 0.0, left after that" more');
 ok(ck.hover.indexOf('average weight of the root point it extends, <b>'+ck.below+'%</b>')>=0&&/decoherence/.test(ck.hover),
  'an anchor\'s hover on a rendition carries its weight and where it counts');
 /* Psychospiritual's head is a plain header since 1 December; its grids
    open from the domain line under it (awSum, ui/railtiles.js) */
 await fp.evaluate(()=>{const s=document.querySelector('#lpanel .lsec[data-sec=soul]');if(s&&!s.classList.contains('open'))s.querySelector('#awsum .aw-r').click();});
 await fp.waitForTimeout(300);

 /* EVERY LAYER STARTS ON, EZ: "everything should start on." A fresh page on
    the Field is Blueprint, every switch on the bar is pressed, and so Frames
    and Dial, which follow the same switches, open with every layer too. */

 /* ROOT ENERGETICS, EZ: States with its Western, Eastern, Number and Design,
    moved above the readings, renamed, closed on arrival, and carrying the
    full numerology off numerologyOf. And the block under it says Energy. */
 const re=await fp.evaluate(()=>{loadP(PERSON('Marcus'));setTab(TAB.FIELD);render();
  const sec=document.querySelector('#lpanel .lsec[data-sec=energetics]'),dk=document.getElementById('fdock');
  const N=numerologyOf('Marcus',CURP);
  const nums=[...document.querySelectorAll('#spirit [data-num]')].map(b=>[b.getAttribute('data-num'),b.querySelector('.sp-v').textContent]);
  return {name:sec?sec.querySelector('.lsec-hd').textContent.trim():'',closed:sec&&!sec.classList.contains('open'),
   above:sec&&!!(sec.compareDocumentPosition(dk)&Node.DOCUMENT_POSITION_FOLLOWING),
   holds:sec&&sec.contains(document.getElementById('spirit')),
   heads:[...document.querySelectorAll('#spirit .sp-hd')].map(h=>h.textContent).join(','),
   states:[...document.querySelectorAll('.lsec-hd')].some(h=>h.textContent.trim()==='States'),
   nums,match:nums.every(x=>String(N[x[0]])===x[1]),
   blocks:[...document.querySelectorAll('#lpanel .rblk')].filter(h=>getComputedStyle(h).display!=='none').map(h=>h.textContent).join(','),
   nested:sec&&sec.contains(document.querySelector('.lsec[data-sec=soul]'))&&sec.contains(document.getElementById('roots'))
    &&sec.contains(document.getElementById('ar1'))&&sec.contains(document.getElementById('awsum')),
   inner:((document.querySelector('.lsec[data-sec=soul]>.lsec-hd')||{}).textContent||'').trim(),
   gone:['mx','mxk','mxcap','amprows','gaterows'].filter(i=>document.getElementById(i))
    .concat(['matrix','superego','gates'].filter(k=>document.querySelector('.lsec[data-sec='+k+']')))};});
 /* capitalised on FV, his words: "I want energetics capitalized" */
 ok(re.name==='Root Energetics'&&re.closed&&re.above&&re.holds,'Root Energetics sits above the readings, holds the birth data, and opens closed, '
  +JSON.stringify({name:re.name,closed:re.closed,above:re.above}));
 /* the fourth is named for its system since 1 December, Western numerology
    (ui/personas.js, RE_SEL, says why) */
 ok(/Western,Eastern,Western numerology,Design/.test(re.heads)&&!re.states,'it is States moved, not beside it: '+re.heads);
 ok(re.nums.length>=4&&re.match,'and it carries the name\'s numerology, the same figures numerologyOf gives, '+JSON.stringify(re.nums));
 /* CHANGED 30 NOVEMBER, his words: "get rid of everything underneath [Psyche]
    ... And then energy, merge with root energetics. And it will be nested
    under that tab." This held that the blocks read Energy,Psyche. It holds
    that the Field shows neither heading, that Awareness sits inside Root
    Energetics as Psychospiritual with its ids, and that Matrix, Superego and
    Action and their hosts are gone. */
 ok(re.blocks===''&&re.nested&&re.inner==='Psychospiritual'&&!re.gone.length,
  'Energy is nested in Root Energetics as Psychospiritual, and nothing of Psyche is on the Field, '+JSON.stringify({blocks:re.blocks,nested:re.nested,inner:re.inner,gone:re.gone}));

 /* FV, MOVED TO THE LEFT RAIL 3 October. ROOT ENERGETICS READ ACROSS, at the
    very top of the left rail now and closed; the section set apart, the
    same tint Root Energetics wears below it; a mark on every section
    header; no root names on the matrix; Running as badges; and the core's
    feathers on Frames and Dial as well as the wheel. */
 const fv=await fp.evaluate(async()=>{loadP(PERSON('Tomas'));setTab(TAB.FIELD);render();
  const panel=document.getElementById('rootsum').closest('.panel');
  const sec=document.querySelector('.lsec[data-rail=left][data-sec=overlap]');
  /* the first section, and not the first child: the rail's own fold control,
     lfold, leads the panel and is not a .lsec, so :scope>.lsec skips past it
     to whatever section actually stands first */
  const first=panel.querySelector(':scope>.lsec');
  const closed=!sec.classList.contains('open');
  sec.querySelector('.lsec-hd').click();
  await new Promise(r=>setTimeout(r,60));
  const host=document.getElementById('rootsum');
  const R=rootOverlap(spiritual('Tomas'),numerologyOf('Tomas',CURP));
  const out={first:first===sec,closed,name:sec.querySelector('.lsec-hd').textContent.trim(),
   meets:[...host.querySelectorAll('.rs-a .rs-t b')].map(b=>b.textContent),
   want:R.shown.map(a=>a.t),
   lit:[...host.querySelectorAll('.rs-a')].map(a=>[...a.querySelectorAll('.rs-seg')].map(x=>x.classList.contains('on')?1:0).join('')),
   wantLit:R.shown.map(a=>['W','E','N','D'].map(k=>a.sys.indexOf(k)>=0?1:0).join('')),
   says:[...host.querySelectorAll('.rs-say')].every(p=>p.textContent.trim().length>10),
   range:host.querySelectorAll('.rs-r').length, wantRange:R.range.length,
   noFigure:!/0\.\d{2}|\d%/.test(host.textContent),
   /* SV18 reversed FV's set apart panel for Root Energetics, "this design
      element looks nothing like the left side of the menu", and hid the
      summary, "Just hide it". Held: Root Energetics is a section like the
      rail's others, untinted, and the summary is not on the page. */
   tinted:(()=>{const e=document.querySelector('.lsec[data-sec=energetics]'),o=document.querySelector('.lsec[data-sec=overlap]');
    return !e.classList.contains('re')&&getComputedStyle(e).backgroundColor==='rgba(0, 0, 0, 0)'
     &&getComputedStyle(o).display==='none';})(),
   bare:[...document.querySelectorAll('.lsec-hd')].filter(h=>!h.querySelector('svg')).map(h=>h.textContent.trim()),
   mx:/Architect|Engine|Weaver|Witness/.test((document.getElementById('mxk')||{}).textContent||''),
   /* RUNNING NOW LEFT THE RAIL, 18 November ("Running now, grandiosity, that's all
      repeat, get rid of that"), and the stack under the Insight reading became
      the one list of what is running, until 30 November cut it too. What runs
      is read on the Chain now, parent to child. This held a Running chip, then a
      stack bar; it holds that every Chain rung wears its mark and its name. */
   run:[...document.querySelectorAll('#inspath .ich-r')].map(e=>!!e.querySelector('.ich-g svg,.ich-c .ich-g svg')&&!!e.querySelector('.ich-nm')),
   heads:[...document.querySelectorAll('#spirit .sp-hd')].every(h=>!!h.querySelector('svg'))};
  sec.querySelector('.lsec-hd').click();
  /* a blank profile has no birth, and the summary says what unlocks it */
  loadP(0);render();
  out.blank=document.getElementById('rootsum').textContent.replace(/\s+/g,' ').slice(0,80);
  out.blankGo=!!document.querySelector('#rootsum .rs-go');
  loadP(PERSON('Tomas'));render();
  /* the feathers: none at the whole picture, the triad in on the notch the
     wheel brings it, and every layer on both renditions */
  const fe={};
  for(const v of ['frames','dial']){fviewSet(v);await new Promise(r=>setTimeout(r,120));
   const h=document.getElementById('frend');
   fzAt(1,h.clientWidth/2,h.clientHeight/2);
   const at1=+getComputedStyle(h).getPropertyValue('--frf0')||0;
   fzAt(1.12*1.12*1.12,h.clientWidth/2,h.clientHeight/2);
   const at3=+getComputedStyle(h).getPropertyValue('--frf0')||0;
   fe[v]={layers:[0,1,2].map(i=>h.querySelectorAll('.frf'+i+' path').length),at1,at3,
    op:+getComputedStyle(h.querySelector('.frf0')).opacity};
   fzAt(1,h.clientWidth/2,h.clientHeight/2);}
  fviewSet('wheel');
  out.fe=fe;
  return out;});
 /* named Energetic Summary since GO, so it still does not share Root
    Energetics' name now that the two sit on the same rail, asserted above */
 ok(fv.first&&fv.closed&&fv.name==='Energetic summary','the summary is the left rail\'s first section, closed on arrival, '
  +JSON.stringify({first:fv.first,closed:fv.closed,name:fv.name}));
 ok(fv.meets.length&&fv.meets.join()===fv.want.join(),'it leads with the meetings the engine finds, '+fv.meets.join(', '));
 ok(fv.lit.join()===fv.wantLit.join(),'each band lights exactly the systems that land there, '+fv.lit.join(' '));
 ok(fv.says&&fv.range===fv.wantRange,'each meeting says what it means, and the range carries every other reading, '+fv.range);
 ok(fv.noFigure,'and no probability or percentage is printed at the person');
 ok(/No birth data/.test(fv.blank)&&fv.blankGo,'a blank profile is told what unlocks it, with the door, '+fv.blank);
 ok(fv.tinted,'Root Energetics wears no panel of its own, and Energetic summary is off the page');
 ok(!fv.bare.length,'every section header carries its mark, bare: '+fv.bare.join(', '));
 ok(fv.heads,'and every Root Energetics heading its system\'s');
 ok(!fv.mx,'the matrix carries no root names');
 ok(fv.run.length&&fv.run.every(Boolean),'every rung of the Chain wears its mark and its name, '+fv.run.length);
 for(const v of ['frames','dial']){const x=fv.fe[v];
  /* three paths a feather, and a reading at nought draws none, so the count
     is a multiple of three up to the layer's size and never empty */
  ok(x.layers.every((n,i)=>n>0&&n%3===0&&n<=[9,21,63][i]),v+': the core draws the triad, seven seats and twenty one laws as feathers, '+x.layers);
  ok(x.at1===0&&x.at3>0,v+': none at the whole picture, and the triad arrives on the third notch, '+x.at1+' then '+x.at3.toFixed(2));}

 /* THE ARCHETYPE GRIDS LOSE A ROW, EZ: "shrink them the icon size down so we
    can collapse the row size down one." Twelve in each, six by two, and every
    target still clears the tap floor. */
 /* the grids sit inside Root Energetics since 30 November, which opens
    closed, so it is opened first, as a person reaches them; a shut section
    measures every target at nought */
 await fp.evaluate(()=>['energetics','soul'].forEach(k=>{const s=document.querySelector('#lpanel .lsec[data-sec='+k+']');
  /* Psychospiritual opens from its domain line since 1 December */
  if(s&&!s.classList.contains('open'))s.querySelector(k==='soul'?'#awsum .aw-r':':scope>.lsec-hd').click();}));
 /* and let the rail's own entrance finish: opening a section staggers its
    circles in (ui/railmotion.js), and a circle measured mid entrance read
    under 44 on one run and whole on the next */
 await fp.waitForTimeout(900);
 const ag=await fp.evaluate(()=>['ar1','ar2'].map(id=>{const bs=[...document.getElementById(id).querySelectorAll('.ib')].map(b=>b.getBoundingClientRect());
  return {n:bs.length,rows:new Set(bs.map(r=>Math.round(r.top))).size,small:bs.filter(r=>r.width<44||r.height<44).length};}));
 ok(ag.every(g=>g.n===12&&g.rows===2&&g.small===0),'both archetype grids read twelve in two rows, none under 44, '+JSON.stringify(ag));

 /* THE LEFT COLUMN CLOSES, EZ: "I want to be able to close up that column."
    Shut, the column is its one control and the stage takes the width; open
    again, everything is back; and a reload keeps what was chosen. */
 const fold=await fp.evaluate(async()=>{const st=()=>document.getElementById('stage').getBoundingClientRect().width;
  const b=document.getElementById('lfold'), w0=st();
  b.click(); await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const shut={w:st(),exp:b.getAttribute('aria-expanded'),seen:[...document.getElementById('lpanel').children].filter(e=>e.offsetParent).map(e=>e.id),
   tap:b.getBoundingClientRect().width>=44&&b.getBoundingClientRect().height>=44,stored:STORE.get('lcol')};
  return {w0,shut};});
 ok(fold.shut.w>fold.w0+150&&fold.shut.exp==='false'&&fold.shut.seen.join()==='lfold'&&fold.shut.tap,
  'the column shuts to its one control and the stage takes the width, '+Math.round(fold.w0)+' to '+Math.round(fold.shut.w)+', '+JSON.stringify(fold.shut));
 await fp.reload({waitUntil:'load'}); await booted(fp); await frame(fp);
 /* measured on this fresh page, because everything above has pressed the bar */
 const on=await fp.evaluate(()=>{const lays=[...document.querySelectorAll('#fbar .fb-full [data-fb]')];
  return {view:S.view,custom:LAYSET,off:lays.filter(b=>b.getAttribute('aria-pressed')!=='true').map(b=>b.getAttribute('data-fb')),
   /* read against FB_LAYERS, not LAYADD: seats, shadow and stories left the
      bar's own switch row entirely (his red marks, both rounds), though
      LAYADD and the frames/dial pictures still carry and draw them when on,
      which LAYSET null and view 3 already say */
   n:lays.length,want:FB_LAYERS.length};});
 const fold2=await fp.evaluate(async()=>{const kept=document.body.classList.contains('lshut');
  document.getElementById('lfold').click(); await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  return {kept,open:!document.body.classList.contains('lshut')&&!!document.getElementById('fdock').offsetParent,
   exp:document.getElementById('lfold').getAttribute('aria-expanded'),stored:STORE.get('lcol')};});
 ok(fold2.kept&&fold2.open&&fold2.exp==='true'&&fold2.stored==='open','a reload keeps it shut, and one press opens it again, '+JSON.stringify(fold2));
 /* AND THE RIGHT ONE NO LONGER SHUTS, 30 November, his words: "Get rid of that
    right panel's ability to close." LO's control is gone, the column holds the
    stage to its width, Settings with the left shut keeps its one full track,
    and a shut stored before the change does not survive a reload, because
    with no control there would be no way to open it again. */
 const rf=await fp.evaluate(async()=>{const st=()=>document.getElementById('stage').getBoundingClientRect().width;
  const two=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const w0=st(), shut0=document.body.classList.contains('rshut');
  railTab(); await two();
  const o={w0,shut0,fold:!!document.getElementById('rfold'),w1:st(),shut1:document.body.classList.contains('rshut'),
   seen:!!document.getElementById('rdrill-none').closest('.lsec').offsetParent};
  document.getElementById('lfold').click(); setTab(TAB.SETTINGS); await two();
  o.set=document.getElementById('settings').getBoundingClientRect().width;
  setTab(TAB.FIELD); document.getElementById('lfold').click(); await two();
  o.vw=innerWidth; try{STORE.set('rcol','shut');}catch(e){}
  return o;});
 ok(!rf.fold&&!rf.shut0&&!rf.shut1&&rf.seen&&Math.abs(rf.w1-rf.w0)<1,
  'the right column has no fold control and stays open, the stage keeping its width, '+JSON.stringify(rf));
 ok(rf.set>rf.vw*0.8,'Settings with the left column shut keeps its one full track, '+Math.round(rf.set)+' of '+rf.vw);
 await fp.reload({waitUntil:'load'}); await booted(fp); await frame(fp);
 const rf2=await fp.evaluate(async()=>({stored:STORE.get('rcol'),shut:document.body.classList.contains('rshut'),
  open:!!document.getElementById('rdrill-none').closest('.lsec').offsetParent}));
 ok(rf2.stored==='shut'&&!rf2.shut&&rf2.open,'a shut stored before the fold went does not shut the right column after a reload, '+JSON.stringify(rf2));
 ok(on.view===3&&on.custom===null&&on.off.length===0&&on.n===on.want,'every layer starts on, Blueprint, nothing off on the bar: '
  +JSON.stringify(on));
 await fp.evaluate(()=>{layPick(1);render();});

 /* THE CHOICE WAS KEPT, and a reload opened the Field the way it was left.
    SV18 turned the other pictures off, so the reverse is held now: a browser
    whose store still says dial, from before the switch went, opens on the
    wheel, because a picture with no switch on the page is a picture with no
    way back from it. */
 await fp.evaluate(()=>fviewSet('dial'));
 await fp.reload({waitUntil:'load'}); await booted(fp); await frame(fp);
 const kept=await fp.evaluate(()=>{const on=document.querySelector('#fview [aria-pressed="true"]');
  return {stored:STORE.get('fview'),view:FVIEW,pressed:on?on.getAttribute('data-fview'):null,
   frend:getComputedStyle(document.getElementById('frend')).display};});
 ok(kept.stored==='dial'&&kept.view==='wheel'&&kept.pressed==='wheel','a stored dial opens on the wheel now, '+JSON.stringify(kept));
 ok(kept.frend==='none','and no rendition is drawn over it');
 /* and back to the wheel, which has to be measured again: hidden behind a
    rendition it had a box of nothing */
 const back=await fp.evaluate(async()=>{loadP(PERSON('James'));fviewSet('wheel');
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  return {cv:getComputedStyle(document.getElementById('cv')).display,fbar:getComputedStyle(document.getElementById('fbar')).display,
   CW:CW,CH:CH,hits:HIT.length,stored:STORE.get('fview')};});
 ok(back.cv==='block'&&back.fbar==='flex'&&back.CW>0&&back.CH>0&&back.hits>0,
  'back on the wheel it is measured and drawn, '+Math.round(back.CW)+' by '+Math.round(back.CH)+', '+back.hits+' targets');
 ok(back.stored==='wheel','and the store says wheel again');
 ok(ferr.length===0,'no errors through any of it: '+ferr.join(' | '));
 await fx.close();

 /* ON A PHONE the stage is one column. The switch reads before the picture
    it changes, a rendition takes exactly the wheel's square, and nothing runs
    past the side of the screen. */
 const px=await browser.newContext({viewport:{width:390,height:844}});
 const pp=await px.newPage();
 const perr=[];pp.on('pageerror',e=>perr.push(e.message));
 await pp.goto(FILE,{waitUntil:'load'}); await booted(pp);
 for(const v of ['frames','dial']){
  await pp.evaluate(v=>{loadP(PERSON('James'));setTab(TAB.FIELD);fviewSet(v);},v);
  await frame(pp);
  const m=await pp.evaluate(()=>{const sw=document.getElementById('fbar').getBoundingClientRect(),
   fr=document.getElementById('frend').getBoundingClientRect();
   const lays=[...document.querySelectorAll('#fbar .fb-b')].filter(b=>b.offsetParent).map(b=>b.getBoundingClientRect());
   return {swBottom:sw.bottom,frTop:fr.top,frH:fr.height,want:Math.min(innerWidth*.86,390),
    body:document.body.scrollWidth,doc:document.documentElement.scrollWidth,
    layOut:lays.filter(b=>b.right>innerWidth+.5||b.left<-.5).length,svg:!!document.querySelector('#frend svg.frsvg'),
    small:[...document.querySelectorAll('#frend text')].filter(t=>parseFloat(getComputedStyle(t).fontSize)<11).length};});
  ok(m.svg&&m.swBottom<=m.frTop+1,'390, "'+v+'": the glass bar sits above the picture, '+Math.round(m.swBottom)+' against '+Math.round(m.frTop));
  ok(Math.abs(m.frH-m.want)<1,'390, "'+v+'": the picture takes the wheel\'s own square, '+m.frH.toFixed(1)+' against '+m.want.toFixed(1));
  ok(m.body<=390&&m.doc<=390,'390, "'+v+'": nothing runs past the screen, body '+m.body+', document '+m.doc);
  ok(m.layOut===0,'390, "'+v+'": the glass bar folds rather than hiding a layer off the edge, '+m.layOut+' off screen');
  ok(m.small===0,'390, "'+v+'": nothing under eleven pixels, '+m.small);
  /* BO2 IN THE RENDITIONS. The wheel keeps its gate pills at 8.5 because at
     11 they sat under the next gate's disc. These are at 11 and are spaced
     by their pills, and 390 is where the spacing is tightest: measured
     before the fix, a pill sat under a neighbour sixty times over the
     fifteen reference cases on the frames and thirty on the dial. */
  const under=await pp.evaluate(()=>{let n=0;
   const gs=[...document.querySelectorAll('#frend .L-gates > g')].map(g=>{const c=g.querySelector('circle'),q=g.querySelector('rect');
    return {x:+c.getAttribute('cx'),y:+c.getAttribute('cy'),r:+c.getAttribute('r'),px:+q.getAttribute('x'),
     py:+q.getAttribute('y'),pw:+q.getAttribute('width'),ph:+q.getAttribute('height')};});
   gs.forEach((a,i)=>gs.forEach((o,j)=>{if(i===j)return;
    const nx=Math.max(a.px,Math.min(o.x,a.px+a.pw)),ny=Math.max(a.py,Math.min(o.y,a.py+a.ph));
    if(Math.hypot(nx-o.x,ny-o.y)<o.r-0.5)n++;}));
   return {gates:gs.length,n:n};});
  ok(under.gates===6&&under.n===0,'390, "'+v+'": no gate pill sits under another gate, '+under.n+' of '+under.gates);}
 ok(perr.length===0,'390: no errors, '+perr.join(' | '));
 await px.close();
}

/* ============================================================
   FJ. FOUR THINGS HE ASKED FOR ON THE FIELD, EACH HELD HERE.
   "I shouldn't see text when I'm zoomed all the way out. Text only fades in
   when I'm zooming in." "With my layers, where are my animations?"
   "Orientation and balance ... designed the same way ... give me two
   different designs." "Lines animating to show me which is the tension."
   ============================================================ */
console.log('\n=== FJ: words with the zoom, layers that move, one dial in two designs, the tension running ===');
{
 const fj=await browser.newPage({viewport:{width:1600,height:1000}});
 const ferr=[];fj.on('pageerror',e=>ferr.push(e.message));
 await fj.goto(FILE,{waitUntil:'load'}); await booted(fj); await fj.waitForTimeout(500);
 const fr2=()=>fj.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 await fj.evaluate(()=>{loadP(PERSON('James'));setTab(TAB.FIELD);layPick(3);fviewSet('wheel');});
 /* WORDS AND THE ZOOM, on the wheel. At the whole picture no word is set, at
    all, and every one is still placed; from 1.75x in every one is set. */
 const wz=[];
 for(const z of [1,1.12,1.4,1.75,2.2]){
  await fj.evaluate(z=>{S.zoom=z;S.panx=0;S.pany=0;reframe();render();},z); await fr2();
  wz.push(await fj.evaluate(()=>({z:S.zoom,n:LBL.length,set:LBL.filter(l=>l.set>0.004).length,
   full:LBL.filter(l=>l.set>=0.999).length})));}
 ok(wz[0].n>0&&wz[0].set===0,'wheel at 1x: '+wz[0].n+' words placed and none set, got '+wz[0].set+' set');
 ok(wz[1].set===0,'wheel at the first notch, 1.12x: still none set, got '+wz[1].set);
 ok(wz[2].set>0&&wz[2].full===0,'wheel at 1.4x: the words are coming in and none is at full strength yet, '+wz[2].set+' set, '+wz[2].full+' full');
 ok(wz[3].n>0&&wz[3].full===wz[3].n,'wheel at 1.75x: every word at full strength, '+wz[3].full+' of '+wz[3].n);
 console.log('  wheel words set by zoom: '+wz.map(o=>o.z+'x '+o.set+'/'+o.n).join('  '));
 /* and the figure at the core is not a word: it prints at 1x */
 const core=await fj.evaluate(()=>{S.zoom=1;S.panx=0;S.pany=0;reframe();render();return compute().unread;});
 ok(core===false,'the core still has a figure to print at 1x, James is read');
 /* on Frames and Dial the words are taken out at 1x, not set faint, and
    come back on the same curve off FZ.s */
 for(const v of ['frames','dial']){
  await fj.evaluate(v=>{fviewSet(v);},v); await fr2();
  /* WAITS FOR THE REAL STATE, NOT A GUESSED DELAY, round of 31 October. A
     fixed 220ms against the CSS's own 120ms (--t-micro) fade was margin
     enough on a quiet machine and not on a busy one: three other gates
     running alongside this one lost the race on "frames" 1x, read 0 names
     expected and some number of names still mid fade. Polling for the
     count this zoom should settle on, up to two full seconds, passes at
     the same speed when the machine is quiet and never flakes when it is
     not; if the fade genuinely never finishes the poll times out and the
     ok() below reports the real, unsettled count rather than a lucky one. */
  const at=async s=>{await fj.evaluate(s=>{const h=document.getElementById('frend');FZ={s:1,x:0,y:0};
   fzAt(s,h.clientWidth*.5,h.clientHeight*.12);},s);
   await fj.waitForFunction(s=>{const h=document.getElementById('frend');
    const shown=sel=>[...h.querySelectorAll(sel)].filter(e=>getComputedStyle(e).visibility!=='hidden'&&!e.classList.contains('hid')).length;
    return s===1?shown('.frnm span')===0:shown('.frnm span')>0;},s,{timeout:2000}).catch(()=>{});
   return fj.evaluate(()=>{const h=document.getElementById('frend');
    const shown=sel=>[...h.querySelectorAll(sel)].filter(e=>getComputedStyle(e).visibility!=='hidden'&&!e.classList.contains('hid')).length;
    return {notext:h.classList.contains('notext'),tx:+h.style.getPropertyValue('--fztx'),
     names:shown('.frnm span'),calls:shown('[data-call]'),figures:[...h.querySelectorAll('.frsvg text')].filter(t=>/^\d+%$/.test(t.textContent)&&getComputedStyle(t).visibility!=='hidden').length};});};
  const a1=await at(1), a2=await at(2);
  ok(a1.notext&&a1.tx===0&&a1.names===0&&a1.calls===0,'"'+v+'" at 1x: no word shown, names '+a1.names+', callouts '+a1.calls);
  ok(a1.figures===1,'"'+v+'" at 1x: the core figure still prints, '+a1.figures);
  ok(!a2.notext&&a2.tx===1&&a2.names>0,'"'+v+'" at 2x: the words are in, '+a2.names+' names'+(v==='dial'?', '+a2.calls+' callouts':''));
  await fj.evaluate(()=>{FZ={s:1,x:0,y:0};fzApply();});}
 /* THE TENSION RUNS. Every thread carries a pulse whose speed is its own
    tension, so a sheet of pulses whose speeds all agree would be decoration */
 await fj.evaluate(()=>fviewSet('wheel')); await fr2();
 const tw=await fj.evaluate(()=>{const ts=PUL.map(p=>p.t);
  return {n:PUL.length,distinct:new Set(ts.map(t=>t.toFixed(3))).size,lo:Math.min(...ts),hi:Math.max(...ts)};});
 ok(tw.n>50&&tw.distinct>4&&tw.hi>tw.lo,'wheel: '+tw.n+' threads carry a pulse, at '+tw.distinct+' distinct tensions from '
  +tw.lo.toFixed(2)+' to '+tw.hi.toFixed(2));
 await fj.evaluate(()=>fviewSet('dial')); await fr2();
 const fw=await fj.evaluate(async()=>{const ps=[...document.querySelectorAll('#frend .frflow path')];
  const d=new Set(ps.map(p=>getComputedStyle(p).animationDuration)).size, e=ps[0];
  const o0=parseFloat(getComputedStyle(e).strokeDashoffset); await new Promise(r=>setTimeout(r,160));
  return {n:ps.length,durs:d,moved:Math.abs(parseFloat(getComputedStyle(e).strokeDashoffset)-o0)};});
 ok(fw.n>50&&fw.durs>4&&fw.moved>0.5,'dial: '+fw.n+' pulses at '+fw.durs+' speeds, and they run, moved '+fw.moved.toFixed(1)+'px in 160ms');
 /* A LAYER MOVES. A press on the bar starts the sweep on the wheel: the layer
    is mid arrival two frames later, pressable at once, and whole by 450ms */
 await fj.evaluate(()=>{fviewSet('wheel');layPick(3);}); await fr2();
 /* the bar opens shut since SV18, so it is opened first, as a person must */
 const lm=await fj.evaluate(async()=>{if(FB.classList.contains('shut'))FB_TOG.click();
  const b=document.querySelector('#fbar .fb-full [data-fb="archetypes"]');
  const two=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  b.click(); await two(); const out={offV:LAYF.archetypes.v,offHits:HIT.filter(h=>h.k==='arch').length};
  await new Promise(r=>setTimeout(r,400));
  b.click(); await two(); out.inV=LAYF.archetypes.v; out.inSw=LAYF.archetypes.sw; out.inHits=HIT.filter(h=>h.k==='arch').length;
  await new Promise(r=>setTimeout(r,450)); await two(); out.endV=LAYF.archetypes.v; return out;});
 ok(lm.offV>0&&lm.offV<1&&lm.offHits===0,'wheel: Archetypes off fades out, '+lm.offV.toFixed(2)+' two frames in, and offers nothing to press, '+lm.offHits);
 ok(lm.inV>0&&lm.inV<1&&lm.inSw<1&&lm.inHits===12,'wheel: Archetypes on sweeps in, '+lm.inV.toFixed(2)+' present and '
  +lm.inSw.toFixed(2)+' of the way round, and all 12 are pressable from the first frame, '+lm.inHits);
 ok(lm.endV===1,'and it is whole once the move has run, '+lm.endV);
 /* and a change nobody made with their hand lands: layPick from the program */
 const land=await fj.evaluate(async()=>{await new Promise(r=>setTimeout(r,700));layPick(1);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const v=LAYF.archetypes.v; layPick(3); return v;});
 ok(land===0,'a depth set by the program lands on the next frame, archetypes read '+land);
 /* ONE MECHANIC, ONE DRAWING. FJ ruled orientation and balance the same
    mechanic; round RB made both, and CQ against DQ, the rail's one pair bar,
    ported in the P3 menu pass. NAMED CHANGE, 30 October: r1's pair. Each
    whole pair is still two shares of one whole, said in its spoken name; the
    fill now grows from the centre line toward the heavier pole and the mark
    stands on that side, at the lighter pole's share from the left end. The
    two dial designs and their switch are gone with the dial. */
 {const o=await fj.evaluate(async()=>{setTab(TAB.FIELD);render();
   if(document.body.classList.contains('lshut')){document.getElementById('lfold').click();}
   await new Promise(r=>setTimeout(r,ENTER_SPAN+9*ENTER_STAGGER+300));
   const sc=(e,re)=>{const m=re.exec((e&&e.style.transform)||'');return m?+m[1]:NaN;};
   const q=(k,host)=>{const el=document.querySelector('#fdock .rb2[data-pair='+k+']'), said=document.getElementById(host).getAttribute('aria-label')||'';
   return {figs:[...said.matchAll(/(\d+) per cent|zero/g)].slice(0,2).map(m=>m[1]?+m[1]:0),
    x:sc(el.querySelector('.rb2-nd'),/translateX\((-?[\d.]+)%\)/),
    fl:sc(el.querySelector('.rb2-fl.l'),/scaleX\((-?[\d.]+)\)/), fr:sc(el.querySelector('.rb2-fl.r'),/scaleX\((-?[\d.]+)\)/)};};
   return {pol:q('lean','polbar'),bal:q('bal','bal'),axpick:!!document.getElementById('axpick')};});
  for(const k of ['pol','bal']){const x=o[k],sum=x.figs[0]+x.figs[1];
   ok(x.figs.length===2&&Math.abs(sum-100)<=1,'RB: '+k+' carries two shares of one whole, '+x.figs.join(' and '));
   const heavy=x.figs[0]>x.figs[1]?'l':'r';
   ok(x.figs[0]===x.figs[1]||(heavy==='l'?x.x<50&&x.fl>0&&x.fr===0:x.x>50&&x.fr>0&&x.fl===0),
    'r1: '+k+'\'s fill grows from the centre toward the heavier pole, '+heavy+', and its mark stands there, at '+x.x.toFixed(1));}
  ok(!o.axpick,'RB: there is one design, so there is no switch');}
 ok(ferr.length===0,'FJ: no errors, '+ferr.join(' | '));
 await fj.close();
}

/* ============================================================
   GQ. THE RING BENDS UNDER LOAD, AND RUNNING HOT IS ON ANALYTICS.
   "Please add that as part of the normal field." The Fringe mockup, ported
   into ui/wheel.js. Held here: only an address past five carries stress; a
   charge rising bends it out past its standing bulge and a charge falling
   dents it in; a switch of record starts every address steady rather than
   reading the move between two people as a move in one; reduced motion
   lands on the end state in one frame; a bent address is still where its
   target is; and the list on Analytics names exactly who the Field bends for.
   ============================================================ */
console.log('\n=== GQ: the ring bends under load, and running hot is on Analytics ===');
for(const rm of ['no-preference','reduce']){
 const gq=await browser.newPage({viewport:{width:1600,height:1000},reducedMotion:rm});
 const gerr=[];gq.on('pageerror',e=>gerr.push(e.message));
 await gq.goto(FILE,{waitUntil:'load'}); await booted(gq); await gq.waitForTimeout(400);
 const settle=()=>gq.waitForTimeout(rm==='reduce'?120:1400);
 await gq.evaluate(()=>{loadP(PERSON('Ana'));setTab(TAB.FIELD);fviewSet('wheel');S.zoom=1;S.panx=0;S.pany=0;reframe();render();});
 await settle();
 const rest=await gq.evaluate(()=>{const hot=W.filter(n=>n.sq>LEVER_MU);
  /* an address far from every hot one carries nothing: the spread is 7 either side */
  const far=W.filter((n,i)=>W.every((m,j)=>{const d=Math.min(Math.abs(i-j),W.length-Math.abs(i-j));return m.sq<=LEVER_MU||d>7;}));
  return {hot:hot.length,list:hotList().length,steady:hotList().every(n=>hotDir(n)==='steady'),
   hotStress:hot.every(n=>n.frStr>0.03&&n.frB>0),farFlat:far.every(n=>!(n.frStr>0)&&Math.abs(n.frB||0)<0.01),far:far.length};});
 ok(rest.hot>0&&rest.list===rest.hot,rm+': the list is exactly the addresses past five, '+rest.list+' of '+rest.hot);
 ok(rest.steady,rm+': on arrival every hot address is steady, nothing has moved yet');
 ok(rest.hotStress,rm+': every hot address carries stress and a standing bulge');
 ok(rest.far>0&&rest.farFlat,rm+': an address with nothing hot within reach stays on its circle, '+rest.far+' of them');
 /* a charge rising, the input a story writes */
 const up=await gq.evaluate(()=>{const before=W.filter(n=>n.cf==='Anticipation').map(n=>n.frB||0);
  S.charge.Anticipation=10;render();return before;});
 await settle();
 const rise=await gq.evaluate(()=>{const A=W.filter(n=>n.cf==='Anticipation'&&n.sq>LEVER_MU);
  return {n:A.length,dir:A.map(hotDir),bend:A.map(n=>n.frB),tgt:A.map(n=>n.frTgt)};});
 ok(rise.n>0&&rise.dir.every(d=>d==='expanding'),rm+': a charge rising reads expanding, '+rise.dir.join(' '));
 ok(rise.bend.every(b=>b>Math.max(...up)),rm+': and bulges past where it stood, '+rise.bend.map(b=>b.toFixed(1)).join(' '));
 /* a charge falling, the input a release writes */
 await gq.evaluate(()=>{S.replace.Anger=(S.replace.Anger||0)+1.2;render();});
 await settle();
 const fall=await gq.evaluate(()=>{const A=W.filter(n=>n.cf==='Anger'&&n.sq>LEVER_MU);
  return {n:A.length,dir:A.map(hotDir),dent:A.filter(n=>n.frB<0).length};});
 ok(fall.n>0&&fall.dir.every(d=>d==='collapsing'),rm+': the opposite going in reads collapsing, '+fall.n+' addresses');
 ok(fall.dent>0,rm+': and the ring dents in under them, '+fall.dent+' of '+fall.n);
 if(rm==='reduce'){
  const land=await gq.evaluate(()=>W.every(n=>Math.abs((n.frB||0)-(n.frTgt||0))<1e-6));
  ok(land,'reduce: every bend is at its mark on the first frame, no spring');}
 /* a bent address is still pressable where it has landed */
 const hit=await gq.evaluate(()=>{const n=W.filter(x=>x.frTgt>2).sort((a,b)=>b.frTgt-a.frTgt)[0];
  if(!n)return {none:true};
  const h=HIT.filter(x=>x.k==='node'&&x.n===n)[0], r=R_SHELL+n.frTgt-2;
  return {none:false,inside:!!h&&r>=h.r0&&r<=h.r1,r:r.toFixed(1),r1:h?h.r1.toFixed(1):'none'};});
 ok(!hit.none&&hit.inside,rm+': the most bulged address still answers at its outer edge, '+hit.r+' inside '+hit.r1);
 /* a switch of record is not a move */
 const sw=await gq.evaluate(()=>{loadP(PERSON('Tomas'));render();
  return hotList().every(n=>hotDir(n)==='steady');});
 ok(sw,rm+': a switch of record starts every address steady');
 /* the list on Analytics, its own tab since round LV, no longer a fold
    reached by opening Summary */
 await gq.evaluate(()=>{loadP(PERSON('Ana'));setTab(TAB.FIELD);render();});
 await settle();
 await gq.evaluate(()=>{S.charge.Anticipation=10;render();});
 await settle();
 const ana=await gq.evaluate(()=>{setTab(TAB.ANALYTICS);render();
  const box=document.querySelector('#ana .ana-hot'), rows=box?[...box.querySelectorAll('.ad-r[data-addr]')]:[];
  const L=hotList();
  return {box:!!box,rows:rows.length,want:Math.min(ANA_HOT_ROWS,L.length),
   order:rows.every((r,i)=>+r.getAttribute('data-addr')===L[i].i),
   dirs:rows.every((r,i)=>r.getAttribute('data-dir')===hotDir(L[i])),
   exp:rows.filter(r=>r.getAttribute('data-dir')==='expanding').length,
   text:box?box.innerText:''};});
 ok(ana.box&&ana.rows===ana.want,rm+': Analytics lists the heaviest past five, '+ana.rows+' of '+ana.want);
 ok(ana.order&&ana.dirs,rm+': in the Field\'s own order, each with the Field\'s own direction');
 ok(ana.exp>0,rm+': the load that just rose reads expanding there too, '+ana.exp);
 ok(!/\u2014/.test(ana.text),rm+': no em dash in the list');
 await gq.click('#ana .ana-hot .ad-r'); await gq.waitForTimeout(300);
 const drill=await gq.evaluate(()=>{const d=document.getElementById('rdrill');return !!d&&d.style.display!=='none'&&d.innerText.length>20;});
 ok(drill,rm+': a row opens its address');
 /* nothing on a field that has not been read */
 const blank=await gq.evaluate(()=>{loadP(0);setTab(TAB.SUMMARY);render();return !!document.querySelector('#ana .ana-hot');});
 ok(!blank,rm+': an unread field shows no list');
 ok(gerr.length===0,rm+': GQ, no errors, '+gerr.join(' | '));
 await gq.close();
}

console.log('\n=== GB: the glass bar closes and opens, and accuracy takes no box of its own ===');
/* His words: "with our overlay nav, I want a button so I can minimize it and
   open it up, the tools menu, upper left hand side. The accuracy pill is
   bigger than everything else. Make all of those uniform." A real mouse on
   both, because a class toggled by a script is not a press, and the hover
   slab that made accuracy bigger than the rest existed only under a pointer. */
{
 const gx=await browser.newContext({viewport:{width:1600,height:1000}});
 const gp=await gx.newPage();
 const gerr=[];
 gp.on('pageerror',e=>gerr.push('PAGEERROR: '+e.message));
 /* ON A REAL FIRST VISIT, because the bar's room is the left column's and the
    column starts shut on one now, GO. Seeded open, the row folds at 1600. */
 await gp.goto(FILE+'#landing',{waitUntil:'load'}); await booted(gp);
 await gp.evaluate(()=>{loadP(PERSON('James'));setTab(TAB.FIELD);render();});
 await gp.waitForTimeout(300);
 const bar=()=>gp.evaluate(()=>{const F=document.getElementById('fbar'),T=F.querySelector('.fb-tog'),
   st=document.getElementById('stage').getBoundingClientRect(),r=T.getBoundingClientRect(),
   vis=[...F.querySelectorAll('.fb-b')].filter(b=>b.offsetParent);
  return {shut:F.classList.contains('shut'),folded:F.classList.contains('folded'),n:vis.length,
   lead:vis[0]&&vis[0].getAttribute('aria-label'),next:vis[1]&&vis[1].getAttribute('aria-label'),
   x:r.left-st.left,y:r.top-st.top,w:r.width,h:r.height,
   exp:T.getAttribute('aria-expanded'),label:T.getAttribute('aria-label'),stored:STORE.get('fbar')};});
 /* IT ARRIVES SHUT, SV18, 5 November, his words: "I want that top middle, the
    top menu in the center field left to start closed." It arrived open and a
    press was stored, so the order here was open, shut, reload shut, open.
    Now it is shut, open, shut, and a reload is shut again whatever was
    pressed, with nothing written to the store, because a stored open from
    one press on another day is how this change would not have reached him. */
 const first=await bar();
 ok(first.shut&&first.n===1&&first.lead==='Open the tools'&&first.exp==='false'&&first.stored===null,
  'it arrives shut, the one circle saying it opens, and nothing stored, '+JSON.stringify(first));
 ok(first.w>=44&&first.h>=44,'the fold clears the 44 pixel tap floor, '+first.w+' by '+first.h);
 await gp.click('#fbar .fb-tog'); await gp.waitForTimeout(200);
 const open=await bar();
 /* THE FOLD LEADS THE ROW NOW, GO: "the first left, upper left icon. Expand,
    close." Addresses is the first layer, one along. */
 ok(!open.shut&&!open.folded&&open.lead==='Close the tools'&&open.next==='Addresses'&&open.exp==='true'&&open.stored===null,
  'one press opens the full row at 1600, the fold at its head and Addresses next, and the store keeps nothing, '+JSON.stringify(open));
 ok(Math.abs(first.x-open.x)<=1&&Math.abs(first.y-open.y)<=1,'open or shut, the fold stays where it was, the upper left corner, at '
  +Math.round(open.x)+','+Math.round(open.y));
 await gp.click('#fbar .fb-tog'); await gp.waitForTimeout(200);
 const shut=await bar();
 ok(shut.shut&&shut.n===1&&shut.lead==='Open the tools'&&shut.exp==='false','a second press shuts it to the one circle again, '+JSON.stringify(shut));
 await gp.click('#fbar .fb-tog'); await gp.waitForTimeout(200);
 await gp.reload({waitUntil:'load'}); await booted(gp);
 await gp.evaluate(()=>{loadP(PERSON('James'));setTab(TAB.FIELD);render();});
 const kept=await bar();
 ok(kept.shut&&kept.n===1&&kept.stored===null,'left open and reloaded, it arrives shut again, '+JSON.stringify(kept));
 /* the checks below press DQ, which is in the column. Accuracy is on the
    stage since round LR and is pressed where it lies. */
 await gp.click('#lfold'); await gp.waitForTimeout(250);
 /* THE ACCURACY BOX. DQ's button is the reference: whatever DQ draws under a
    pointer, accuracy draws, and on Flat its word carries no fill at rest */
 const fill=async sel=>{await gp.hover(sel);await gp.waitForTimeout(250);
  return gp.evaluate(s=>getComputedStyle(document.querySelector(s)).backgroundColor,sel);};
 /* Flow's bar since 1 December, when DQ's row left the dock: the same
    .kb.rbar, so the same reference */
 const dqBg=await fill('#fdock .kb[data-q=flow]'), accBg=await fill('#accbtn');
 ok(accBg===dqBg,'hovered, accuracy draws what DQ draws behind it and no slab of its own, '+accBg+' against '+dqBg);
 await gp.mouse.move(800,900);
 /* THE WORD IS GONE, 21 November: "get rid of the text accuracy and just
    keep the icon of the pill". This check read the word's fill on Flat and
    would now throw on a null, so it holds the ruling instead: no word on any
    lighting, the circle still titled so the definition opens from it, and
    the circle centred in its capsule now the word's inset is gone with it. */
 const flat=await gp.evaluate(()=>{setLighting('flat');render();
  const a=document.getElementById('acc'),c=document.querySelector('#accbtn .cr');
  const r=a.getBoundingClientRect(),q=c.getBoundingClientRect();
  const o={word:!!a.querySelector('.acc-l'),text:a.innerText.replace(/\s+/g,' ').trim(),
   title:c.getAttribute('title')||'',l:Math.round(q.left-r.left),rt:Math.round(r.right-q.right)};
  setLighting('dark');return o;});
 ok(!flat.word&&!/accuracy/i.test(flat.text)&&/^Accuracy, /.test(flat.title)&&Math.abs(flat.l-flat.rt)<=1,
  'the word Accuracy is off the pill, the circle still carries its title, and it sits even in its capsule, '+JSON.stringify(flat));
 ok(gerr.length===0,'GB: no errors, '+gerr.join(' | '));
 await gx.close();
}

console.log('\n=== GO: the Field lands with its column shut, two names changed, and depth reads what is drawn ===');
/* His words, GO in TASKS.md: "the field left panel starts closed ... change
   the title to energetic summary ... Seats needs a better name. These are
   assemblage points ... change gates to action ... And depth. It should
   already start at full depth." Each on a real first visit, #landing, so the
   seed every other block gets is not here to hide the default. */
{
 /* THE FIRST VISIT TO THE FIELD, since 23 October. The app opens on Discover
    now (TABHOME, engine/core.js), so a first visit reaches the Field by going
    there, and that is what is measured: the Field's own defaults on the first
    visit it gets, with nothing stored. Through setTab and not a press, since
    a press inside the first moment after start up can be dropped (see the
    settle note in tests/landing.js), and this block is about the Field. */
 const land=async(w,h)=>{const cx=await browser.newContext({viewport:{width:w,height:h}});
  const pg=await cx.newPage(); const err=[]; pg.on('pageerror',e=>err.push('PAGEERROR: '+e.message));
  await pg.goto(FILE+'#landing',{waitUntil:'load'}); await booted(pg);
  await pg.evaluate(()=>{setTab(TAB.FIELD);render();}); await pg.waitForTimeout(300);
  return {cx,pg,err};};
 const wide=await land(1600,1000);
 const a=await wide.pg.evaluate(()=>{const F=document.getElementById('fbar'),
   lay=k=>F.querySelector('.fb-full [data-fb='+k+']'), dv=F.querySelector('[data-fb=depth] .val');
  const names=[...F.querySelectorAll('.fb-full [data-fb]')].map(b=>b.getAttribute('aria-label'));
  return {tab:S.tab===TAB.FIELD,lshut:document.body.classList.contains('lshut'),stored:STORE.get('lcol'),
   energetics:!document.querySelector('[data-sec=energetics]').classList.contains('open'),
   left:document.querySelector('[data-sec=energetics] .lsec-hd').textContent.trim(),
   esum:document.querySelector('[data-sec=overlap] .lsec-hd').textContent.trim(),
   /* SEATS LEFT THE BAR ENTIRELY, not a rename: the FB_LAYERS entry itself is
      gone (fieldbar.js), so FB_BYK.seats no longer exists to read a name
      off. Asserted here as its absence, not its name, so a regression that
      brings the circle back under any label still fails this line. Gates
      (Laws of Action) is still a circle and still named. */
   seatsGone:!lay('seats')&&!FB_BYK.seats,gates:lay('gates').getAttribute('aria-label'),
   stale:names.filter(n=>/^(Seats|Gates)$/.test(n)),
   view:S.view,custom:LAYSET,ring:dv.getAttribute('stroke-dasharray'),
   togMark:F.querySelector('.fb-tog svg').innerHTML,foldMark:document.querySelector('#lfold svg').innerHTML};});
 ok(a.tab&&a.lshut&&a.stored===null,'a first visit to the Field at 1600 finds the left column shut and nothing stored, '+JSON.stringify({lshut:a.lshut,stored:a.stored}));
 ok(a.energetics&&a.left==='Root Energetics','the left rail keeps Root Energetics, closed, '+a.left);
 ok(a.esum==='Energetic summary','and the summary keeps its own name, Energetic summary, so no two sections share one, '+a.esum);
 ok(a.seatsGone&&a.gates==='Laws of Action'&&!a.stale.length,'the bar says Laws of Action, and Assemblage points is gone from the bar entirely, not renamed, '+JSON.stringify([a.seatsGone,a.gates,a.stale]));
 ok(a.view===3&&a.custom===null&&a.ring==='100.0 100','depth starts full, Blueprint, and its ring reads full, '+a.ring);
 ok(a.togMark!==a.foldMark,'the bar\'s fold and the column\'s fold wear two marks, since they now stand side by side');
 /* ONE PRESS ON ONE LAYER IS NOT DEPTH GOING TO NOTHING. The ring was binary,
    a preset or empty, and a press on Seats was what emptied it for him. */
 /* Seats was the layer he pressed, and it is off the bar since SV18, so the
    one press is on Laws of Action, which holds the same thing: one layer off
    is a set of his own and not depth going to nothing. The bar is opened
    first with its own control, because it arrives shut. */
 await wide.pg.click('#fbar .fb-tog'); await wide.pg.waitForTimeout(200);
 await wide.pg.click('#fbar .fb-full [data-fb=gates]'); await wide.pg.waitForTimeout(250);
 const b=await wide.pg.evaluate(()=>{const d=document.querySelector('#fbar [data-fb=depth]');
  return {custom:!!LAYSET,ring:d.querySelector('.val').getAttribute('stroke-dasharray'),on:d.classList.contains('on'),
   tip:d.getAttribute('data-tip')||d.getAttribute('aria-label')};});
 ok(b.custom&&b.ring==='100.0 100'&&!b.on,'with Laws of Action off the set is his own, and depth still reads full, '+JSON.stringify(b));
 await wide.pg.evaluate(()=>{layPick(0);render();});
 const c=await wide.pg.evaluate(()=>document.querySelector('#fbar [data-fb=depth] .val').getAttribute('stroke-dasharray'));
 ok(c==='25.0 100','and at Charge it reads a quarter, one depth of four, '+c);
 await wide.pg.evaluate(()=>{layPick(3);render();});
 /* the drills a press on those two layers reaches answer under the same words */
 const d=await wide.pg.evaluate(()=>{runSeatDrill(APC[0]);const s=document.querySelector('#rdrill .pm-eye').textContent;
  runGatesDrill('aware');const g=document.querySelector('#rdrill .pm-eye').textContent;rdClose();return [s,g];});
 ok(/^Assemblage point$/i.test(d[0])&&/^Right action$/i.test(d[1]),'the drills they open say assemblage point and right action, '+d.join(', '));
 /* THE COLUMN OPENED IS REMEMBERED, and at 1600 the row folds to its fold,
    Layers and Depth, rather than hanging a circle under itself */
 await wide.pg.click('#lfold'); await wide.pg.waitForTimeout(300);
 const e=await wide.pg.evaluate(()=>{const F=document.getElementById('fbar');
  return {open:!document.body.classList.contains('lshut'),stored:STORE.get('lcol'),folded:F.classList.contains('folded'),
   row:[...F.querySelectorAll('.fb-b')].filter(x=>x.offsetParent).map(x=>x.getAttribute('aria-label')),
   tops:[...new Set([...F.querySelectorAll('.fb-b')].filter(x=>x.offsetParent).map(x=>Math.round(x.getBoundingClientRect().top)))].length};});
 /* CHANGED 28 SEPTEMBER. This asserted the fold itself. The Masks circle left
    the bar for the Body's figure, CH in TASKS.md, and one circle fewer is
    what the full row needed to fit beside the open column at 1600, so it no
    longer folds there. What the check was for is kept exactly: the row is
    either whole on one line or folded to its fold, and never hangs a circle
    under itself, and the fold leads it either way. */
 const whole=!e.folded&&e.tops===1&&e.row[0]==='Close the tools'&&e.row.indexOf('Domains')>=0;
 const folded=e.folded&&e.row.join()==='Close the tools,Layers,Depth';
 ok(e.open&&e.stored==='open'&&(whole||folded),'opened, the column is stored open and the bar is whole on one line or folded, its fold first either way, '+JSON.stringify(e));
 await wide.pg.reload({waitUntil:'load'}); await booted(wide.pg);
 const f=await wide.pg.evaluate(()=>!document.body.classList.contains('lshut'));
 ok(f,'and a reload keeps the column open, because he chose it');
 ok(wide.err.length===0,'GO at 1600: no errors, '+wide.err.join(' | '));
 await wide.cx.close();
 /* A PHONE STACKS THE COLUMN UNDER THE PICTURE, so a shut one gains no room
    and hides CQ and DQ behind an empty card. It lands open there. */
 const narrow=await land(390,844);
 const g=await narrow.pg.evaluate(()=>({lshut:document.body.classList.contains('lshut'),stored:STORE.get('lcol'),
  dock:!!document.getElementById('fdock').offsetParent,
  lead:[...document.querySelectorAll('#fbar .fb-b')].filter(x=>x.offsetParent).map(x=>x.getAttribute('aria-label'))[0]}));
 /* and the bar arrives shut there too, SV18, so the fold is its only circle */
 ok(!g.lshut&&g.stored===null&&g.dock&&g.lead==='Open the tools','at 390 the column lands open with the readings in view, and the bar arrives shut to its fold, '+JSON.stringify(g));
 ok(narrow.err.length===0,'GO at 390: no errors, '+narrow.err.join(' | '));
 await narrow.cx.close();
}

/* ---------------------------------------------------------------------------
   THE PROFILE PICKER IS SORTED BY COHERENCE TIER, J12 round PL. The owner:
   "Fix all of the profiles. By tier." The group heading is the tier name, the
   groups run Contracted to Mastery, and inside a group the lowest CQ comes
   first. Read off the live select and the live engine, so what is asserted is
   what a person sees and not what the sort function was meant to do.
--------------------------------------------------------------------------- */
console.log('\n=== the profile picker: grouped by tier, lowest first ===');
{
 const pk=await page.evaluate(()=>{
  const sel=document.getElementById('psel'), groups=[].map.call(sel.children,g=>g.tagName==='OPTGROUP'?{
   label:g.label, opts:[].map.call(g.children,o=>+o.value)}:{own:true, you:!!PEOPLE[+g.value].you, label:g.textContent, opts:[+g.value]});
  /* the number a person sees for each, through the one door every example goes by */
  const keep=S.who, cq={};
  PEOPLE.forEach((p,i)=>{if(p.you)return; loadP(i); cq[i]=compute().CQ;});
  loadP(keep);
  return {groups,cq,tiers:TIERDEF.map(t=>t.nm),each:PEOPLE.map((p,i)=>p.you?null:{i,tier:tierOf(cq[i]).nm,nm:p.nm}).filter(Boolean),
   nExamples:PEOPLE.filter(p=>!p.you).length,
   words:[].map.call(sel.querySelectorAll('option'),o=>o.textContent)};});
 /* round RB: the person's own entry sits in front with no heading over it,
    and every heading after it opens on Test cases, so none of them reads as
    a group of real people. It was a group of one called Your own. */
 const own=pk.groups.filter(g=>g.own), tg=pk.groups.filter(g=>!g.own);
 ok(pk.groups[0].own&&own.length===1&&own[0].opts.length===1&&own[0].you,
  'the blank profile stays in front, on its own, got '+pk.groups.map(g=>g.label).join(', '));
 const TC='Test cases, ';
 ok(tg.length>0&&tg.every(g=>g.label.indexOf(TC)===0),
  'every group heading after it says Test cases, got '+tg.map(g=>g.label).join(', '));
 const heads0=tg.map(g=>g.label);
 tg.forEach(g=>{g.label=g.label.slice(TC.length);});
 /* every group is a tier, once, and they run lowest band first */
 const order=pk.tiers.slice().reverse();
 const idx=tg.map(g=>order.indexOf(g.label));
 ok(idx.every(i=>i>=0),'every group heading is a tier name, got '+tg.map(g=>g.label).join(', '));
 ok(idx.every((v,k)=>k===0||v>idx[k-1]),'the groups run from the lowest band to the highest, got '+tg.map(g=>g.label).join(', '));
 ok(new Set(tg.map(g=>g.label)).size===tg.length,'and no tier is split into two groups');
 /* every example is listed once, under the tier its own reading names */
 const listed=[].concat.apply([],tg.map(g=>g.opts));
 ok(listed.length===pk.nExamples&&new Set(listed).size===listed.length,
  'every example is in the picker exactly once, '+listed.length+' listed of '+pk.nExamples);
 const wrong=[]; tg.forEach(g=>g.opts.forEach(i=>{const e=pk.each.find(x=>x.i===i); if(e.tier!==g.label)wrong.push(e.nm+' is '+e.tier+' under '+g.label);}));
 ok(wrong.length===0,'each person sits under the tier their reading names, '+wrong.join('; '));
 /* inside a group, and across the whole list, CQ never goes down */
 const run=listed.map(i=>pk.cq[i]);
 ok(run.every((v,k)=>k===0||v>=run[k-1]-1e-9),'the whole list reads from the lowest CQ to the highest, '
  +run[0].toFixed(1)+' to '+run[run.length-1].toFixed(1));
 /* and a row still says who it is: name, age and role, as it did */
 ok(pk.words.filter(w=>/, \d+, /.test(w)||/, example$/.test(w)).length>=pk.nExamples,
  'each row keeps the name, the age and the role');
 /* the phone menu is read off the same select, so it carries the same groups */
 const menu=await page.evaluate(()=>{const b=document.getElementById('ploadbtn'); if(!b)return null;
  b.click(); const m=document.getElementById('pload');
  const heads=[].map.call(m.querySelectorAll('.pl-g'),x=>x.textContent); b.click(); return heads;});
 ok(menu!==null&&menu.join('|')===heads0.join('|'),
  'the phone menu lists the same groups in the same order, got '+(menu&&menu.join(', ')));
}

/* ---------------------------------------------------------------------------
   THE FITTINGS, the interface's own sounds in ui/sound.js. The gate lives in
   tests/sound.js, on a context of its own, because it counts audio nodes by
   wrapping the context before the page loads, and it runs alone as
   node tests/sound.js. It is called from here so a full functional run holds
   it too, through the same code, so the two can never disagree.
--------------------------------------------------------------------------- */
console.log('\n=== the fittings: the interface\'s own sounds ===');
await require('./sound.js').soundGate(browser,FILE,ok,booted);

/* THE LOCKS, tests/locks.js, the tier ruling of 1 October. It lives in a file of
   its own, as the fittings do, so it can be run alone, and it is called here so
   a full run holds it through the same code. It sets sight back to the record's
   own plan on its own pages, because everything above ran as a person on the
   top tier (tests/seed.js). */
console.log('\n=== the locks: what a tier cannot see is greyed, padlocked, described and not drawn ===');
await require('./locks.js').lockGate(browser,FILE,ok,booted);

/* THE LAYER ROW, tests/layerrow.js, 18 December, rules 118, 119, 131 and 141.
   The six layer buttons in the left column, black and white and inverting when
   pressed, Masks present and inert. Called here, as the locks are, so a full run
   holds it through the same code. */
console.log('\n=== the layer row: black and white, inverting when pressed ===');
await require('./layerrow.js').layerRowGate(browser,FILE,ok,booted);

/* THE WHITE PAGE BY DEFAULT, tests/whitedefault.js, 18 December, rule 149 and
   the round 14 field colour. A fresh device opens in Snow, a chosen lighting is
   kept across a reload, and in Snow the Field's window is the approved slate.
   Called here, as the layer row is, so a full run holds it through the same
   code. */
console.log('\n=== the white page by default, and the slate Field on it ===');
await require('./whitedefault.js').whiteDefaultGate(browser,FILE,ok,booted);

/* THE FLOW TOOL SETS, tests/flowtools.js, 2 October. His words: "On the flow
   pages, get rid of the left and right menu. Actually, sorry. Move the new
   ritual to the right menu. And you're supposed to move accountability to its
   own tool set. You should have rules on a TDD for all this." The rules are
   DESIGN-flow-tools.md, and the file is called from here, as the fittings and
   the locks are, so a full run holds it through the same code and it can still
   be run alone. */
console.log('\n=== flow, one page of three columns: inputting new, the ritual, the accountability tracker ===');
await require('./flowtools.js').flowGate(browser,FILE,ok,booted);

/* THE ANALYTICS TRAIL, tests/anatrail.js, round RB. His words: "I should be
   able to click on it and drill down deeper and trace all my patterns down to
   the fetters." A file of its own so it can run alone, called here so a full
   run holds it through the same code. */
console.log('\n=== analytics: every figure a door, the chain walked down to the fetter and back ===');
await require('./anatrail.js').anaTrailGate(browser,FILE,ok,booted);

/* ONE CHARACTER ON SCREEN, tests/stackname.js, 23 October. His ruling: the
   rung where two hyper complexes join is the super complex, and Character is
   the whole of it, at the very top. A file of its own so it can run alone,
   called here so a full run holds it too. */
console.log('\n=== one Character on screen: the rung is the super complex, ruled 23 October ===');
await require('./stackname.js').stackNameGate(browser,FILE,ok,booted);

/* THE HEADS PACKAGE, 9 October: case, the tab tooltips and Help's build
   stamp. Each is a file of its own that runs alone, called
   here so a full run holds it through the same code. */
console.log('\n=== no all caps anywhere, and a tooltip opens on a capital ===');
await require('./casing.js').casingGate(browser,FILE,ok,booted);
console.log('\n=== a tab\'s tooltip names the tab, then says what is there ===');
await require('./tabtips.js').tabTipGate(browser,FILE,ok,booted);
console.log('\n=== help says when this build was made, read off the build itself ===');
await require('./helpstamp.js').helpStampGate(browser,FILE,ok,booted);

/* THE LEFT MENU, tests/railmenu.js, the P3 menu pass. His words, round RB:
   "This stack of elements should all be bar style with the symbolic icon and
   the text inside of the bar itself to maximize space." Since 30 October it
   holds r1, his pick for the left-hand side: "Yeah, those are the menus I
   like." A file of its own so it can run alone, called here so a full run
   holds it too. */
console.log('\n=== the left menu: r1, two families on one grammar, every word with its meaning ===');
await require('./railmenu.js').railMenuGate(browser,FILE,ok,booted);

/* THE JOURNAL'S FULL VIEW, tests/stfull.js, 2 November. His words: "use a
   left menu and the right menu." The crisis door this file's own name still
   names is gone, removed 11 November, his ruling; Phase 0 now checks its
   absence instead of real presses reaching it. Then the left rail's Energy,
   the fold's own key, and Simple left as it was. A file of its own so it
   can run alone, called here so a full run holds it. */
console.log('\n=== the Journal\'s Full view ===');
await require('./stfull.js').stFullGate(browser,FILE,ok,booted);
/* AND THE MINI DASHBOARD HOLDS THE SAME RULINGS, 17 November: the same file,
   the two presentations of one record against one set of rules */
console.log('\n=== the mini dashboard and the Full one, one set of rulings ===');
await require('./stfull.js').stParityGate(browser,FILE,ok,booted);
/* THE THREE CORNER FOLDS AND THE RAIL'S PIXELS, 17 November: the same file.
   Left rail, Release column and widgets row each pressed, kept across a reload,
   and opened again, with the face on its axis; and the left rail measured in
   drawn pixels at 390 and 1600, because every other check on it reads the DOM. */
console.log('\n=== the Journal\'s left rail fold, shut on every load ===');
await require('./stfull.js').stFoldGate(browser,FILE,ok,booted);
console.log('\n=== the left rail draws something, in pixels, at 390 and 1600 ===');
await require('./stfull.js').stRailPixelGate(browser,FILE,ok,booted);

/* WHEN VOICE CANNOT RUN, tests/voicefall.js, 3 November. A browser with no
   speech recognition, or a page that is not a secure context, was told
   "Typing works." on a Journal with nothing to type in. It opens the crisis
   door's plain box now, for those two cases only; voice that can run, a
   refused permission and silence draw no box, as ruled 29 October. A file of
   its own so it can run alone, called here so a full run holds it. */
console.log('\n=== when voice cannot run, the Journal still takes words ===');
await require('./voicefall.js').voiceFallGate(browser,FILE,ok,booted);

/* THE INSIGHT WELL TALKS: resolved, 8 December. tests/stksay.js, 17
   November, built one button on the stack's own per-tier summary row
   (railStkKids/railStkParent/insightSay, the old ui/ui.js); the insight-rail
   unnesting, 18 November, removed that row outright, and this file stopped
   calling the gate the same day (that entry stood here until this one,
   "needs a real decision on where it attaches... before it is called from
   anywhere again"). The decision landed 1 December, in ui/stksay.js's own
   "THE FIELD'S TALK": the control moved to the ring already in the Insight
   panel's corner, #sumhello, reading the panel's actual current selection.
   It is built, shipped and gated, tests/sumtalk.js, its own file, called
   directly from deploy.yml rather than from here. The old
   per-row functions and tests/stksay.js, which existed only as "the record
   of what the button is meant to do" pending that decision, are retired now
   that the decision is built; tests/sumtalk.js's own N5 section carries the
   one piece of that file's coverage (the stkSayIntent command table) that
   survives the control it was written for. */

/* TYPE INSTEAD, tests/typein.js, 4 November. His words: "We should probably
   just add the typing panel, closed, to the bottom of the journal. And if a
   person wants to use it, they can just use it." The same box voicefall.js
   holds, opened on request on a browser where voice works, and never drawn
   beside the forced box or the crisis door's. A file of its own so it can
   run alone, called here so a full run holds it. */
console.log('\n=== type instead, the box on request while voice works ===');
await require('./typein.js').typeInGate(browser,FILE,ok,booted);

/* THE NAMED ADDRESS LAYER, tests/addrlayer.js, 5 November. S.addr is what a
   story that names a body place adds at that address, and undo, opening a
   worked example and the practitioner roster's read of a client each swapped
   S without it, so a story on You leaked into all three. A file of its own
   so it can run alone, called here so a full run holds it. */
console.log('\n=== the named address layer follows the record it belongs to ===');
await require('./addrlayer.js').addrLayerGate(browser,FILE,ok,booted);

/* A CONTROL SAYS WHAT HAPPENED TO THE SAVE, tests/honeststatus.js, 5
   November. Both Exports said copied before the clipboard answered, Undo and
   Redo said Took back as ok over a refused save, and an intake answer press
   said nothing at all. A file of its own so it can run alone, called here so
   a full run holds it. */
console.log('\n=== a control says what happened to the save ===');
await require('./honeststatus.js').honestStatusGate(browser,FILE,ok,booted);

/* GW, task #80, 12 November. The Psyche stack tiles named a tier and a count
   and never said what the tier is; the Analytics CQ and DQ tiles and the
   rail Compass typed their own sentence for each figure, the Compass's as a
   flat 112. Each now asks unpackOf, the one table GLOSS reaches a tooltip
   through. Held on the page, on a loaded record, against the table itself,
   so the check cannot pass on a sentence the page typed. tests/engine.js
   group GW holds the engine half. */
console.log('\n=== GW: the glossary reaches the Psyche stack, Analytics and Compass tooltips ===');
{
 const gw=await page.evaluate(async()=>{
  loadP(PERSON('Gordon')); setTab(TAB.STORY); STV.dash=true; render();
  if(typeof stDashLeft==='function')stDashLeft();
  await new Promise(r=>setTimeout(r,120));
  const tiles=[...document.querySelectorAll('#st-psyche-ls .st-pl')].map(b=>({k:(b.getAttribute('data-stdrill')||'').split('|')[1],
   t:b.getAttribute('title')||'',a:b.getAttribute('aria-label')||''}));
  const TERM={sab:'saboteur',cx:'complex',hy:'hyper complex',sup:'super complex'};
  const want={}; Object.keys(TERM).forEach(k=>{want[k]=unpackOf(TERM[k]);});
  stOpenPsyche('hy'); await new Promise(r=>setTimeout(r,60));
  const card=(document.getElementById('rdrill')||{}).textContent||'';
  /* THE ANALYTICS CQ AND DQ READINGS ARE RETIRED, 28 November, with the
     reading cards (ANA_MET, ui/analytics.js) that were the last thing to
     print them; the Compass below is where CQ and DQ carry the glossary's
     sentence now, and it is held against the same unpackOf key. */
  const cps=document.createElement('div'); cps.innerHTML=stDashCompass();
  return {tiles,want,card,ucq:unpackOf('cq'),udq:unpackOf('dq'),
   ctop:(cps.querySelector('.st-cps-top')||{}).title,cbot:(cps.querySelector('.st-cps-bot')||{}).title};});
 ok(gw.tiles.length===4,'GW: the Psyche stack draws its four tiles on a loaded record, got '+gw.tiles.length);
 ok(gw.tiles.length===4&&gw.tiles.every(x=>gw.want[x.k]&&x.t.indexOf(gw.want[x.k])>=0&&x.a===x.t),
  'GW: each Psyche stack tile\'s tooltip and spoken name carry the glossary\'s sentence for its tier, '+JSON.stringify(gw.tiles.map(x=>x.t)));
 ok(gw.want.hy&&gw.card.indexOf(gw.want.hy)>=0,'GW: and the card the tile opens says the same sentence, read from the same key');
 ok(typeof ANA_MET==='undefined'&&!!gw.ucq&&!!gw.udq,'GW: the retired Analytics readings are gone and the glossary still holds a CQ and a DQ sentence for the Compass, '+JSON.stringify([gw.ucq,gw.udq].map(x=>String(x).slice(0,40))));
 ok(gw.ctop===gw.ucq&&gw.cbot===gw.udq&&!/\b112\b/.test(gw.cbot||''),'GW: the Compass\'s CQ and DQ titles are the glossary\'s, and no flat 112, '+JSON.stringify([gw.ctop,gw.cbot]));
 await page.evaluate(()=>{if(typeof rdClose==='function')rdClose();loadP(0);render();});
}

await browser.close();

console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
process.exit(FAIL?1:0);
})();
