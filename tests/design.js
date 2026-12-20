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
const booted=async p=>{try{await p.waitForFunction(
  ()=>document.body.classList.contains('booted'),null,{timeout:12000});}
 catch(e){/* reduced motion clears it synchronously; a miss is not a failure */}};
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};

(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
require('./net.js').guardBrowser(browser);
/* every page measures the full reading, tests/seed.js: the tier ruling of 1
   October put the chain behind a plan and every persona is a free record */
browser.newPage=(orig=>async function(...a){
 const pg=await orig.apply(this,a);
 await pg.addInitScript(require('./seed.js').FULL_SIGHT);
 return pg;})(browser.newPage);
const page=await browser.newPage({viewport:{width:1600,height:1000}});
const errs=[];
page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
page.on('pageerror',e=>errs.push('PAGEERROR: '+e.message));
await page.goto(FILE,{waitUntil:'load'}); await booted(page);
await page.waitForTimeout(900);

console.log('\n=== 1 · load ===');
/* THE TWO RASTERS ARE A DESIGNED FALLBACK, not a failure. figure.js keeps the
   artwork external and the vector body renders in its place when it is absent,
   which is the state this repo is in, so the two file misses are expected and
   named. Everything else is a real error. The font miss used to be on this
   list and is not any more: the typeface is carried in the file. */
/* NOTHING IS KNOWN ANY MORE. The two rasters were whitelisted here and never
   existed, so this gate passed two failed requests a load for as long as it
   has been running. The floor is zero outbound requests, which is what the
   product has always claimed and can now be held to. */
const KNOWN=/$^/;
const realErrs=errs.filter(e=>!KNOWN.test(e)&&!/ERR_FILE_NOT_FOUND/.test(e));
ok(realErrs.length===0,'console errors: '+realErrs.slice(0,5).join(' | '));
console.log('  errors:',errs.length);
const shell=await page.evaluate(()=>({
 tabs:document.querySelectorAll('.tabtop').length,
 depths:document.querySelectorAll('#fbmenu [data-preset]').length,
 views:VIEWS.length,
 doms:document.querySelectorAll('#doms .ib').length,
 arcs:document.querySelectorAll('#ar1 .ib').length,
 laws:document.querySelectorAll('#laws .nf').length,
 axes:document.querySelectorAll('#chg .nf').length,
 chg:!!document.getElementById('chg'),
 mx:document.querySelectorAll('#mx button').length,
 mxHost:!!document.getElementById('mx'),
 tabdef:TABDEF.length,
 eshelf:!!document.getElementById('eshelf')}));
/* COUNTED FROM TABDEF, NOT WRITTEN DOWN. This said eight, and eight was right
   until Ritual went into the bar on the owner's ruling, at which point the
   gate failed for the one reason a gate must never fail: the product grew.
   Third hand written count found stale in one session, after the lighting
   count and the lighting list.

   What it protects is that every tab declared reaches the bar, and that holds
   at any number. Analytics is still the one fold left, which is why TABDEF is
   the right list to count and TAB is not. */
ok(shell.tabs===shell.tabdef,
 shell.tabdef+' tabs declared, '+shell.tabs+' in the bar');
/* the four depths are the glass bar's presets now, behind its Depth circle,
   and they are counted off VIEWS rather than written down */
ok(shell.depths===shell.views&&shell.views>0,shell.views+' depths declared, '+shell.depths+' presets on the bar');
ok(shell.doms===19,'19 domains, got '+shell.doms);
ok(shell.arcs===12,'12 archetypes, got '+shell.arcs);
ok(shell.laws===21,'21 law fields, got '+shell.laws);
/* CHANGED 18 NOVEMBER, his words: "I also asked you to remove the child
   emotions because we're going to have the person do self-reporting in the
   diagnostic." This said eighteen axis fields, the nine held and the nine
   opposite, in the left rail's Child emotions section. The section and its
   host are gone, so it asks that there are none and no host left behind. */
ok(shell.axes===0&&!shell.chg,'no axis fields and no host for them: Child emotions left the left rail, 18 November, got '+shell.axes);
/* CHANGED 30 NOVEMBER, his words: "The left-hand rail on the field where it
   says Psyche, I asked you to get rid of everything underneath that." This
   said 171 matrix cells. The Matrix and its host left the rail with Superego
   and Action, so it asks that there are none and no host left behind, in the
   same place, so the count is unchanged. */
ok(shell.mx===0&&!shell.mxHost,'no matrix cells and no host for them: the Matrix left the left rail, 30 November, got '+shell.mx);
/* THE ENERGY SHELF LEFT THE RAIL, 18 November: Flow, Seats, Running now and the
   Laws are not under Selection on any tab. This held that #eshelf existed. It
   holds that it does not, in the same place, so the count is unchanged. */
ok(!shell.eshelf,'#eshelf element is gone, the repeat blocks left the rail');
console.log('  shell:',JSON.stringify(shell));
/* EVERY DEPTH IS ON THE SCREEN, NOT ONLY IN THE DOCUMENT. The count above read
   four for six days while three of the four sat past the right edge: the depth
   buttons wore the rail's full width row class, so each was as wide as the
   whole bar and Patterns, the depth the Field opens on, began at x 1563 of
   1600. A count cannot see where a thing is, so this measures it.

   The depth row became the glass bar's Depth circle, EV in TASKS.md, so the
   measure moved with it: every circle the bar shows at 1600 is inside the
   window, and the Depth circle is one of them. */
/* THE BAR STARTS SHUT, SV18, 5 November, his words: "the top menu in the
   center field left to start closed." Shut, the bar is its one circle and
   the Depth circle is not drawn, so the measure opens it the way a person
   does, with its own control, reads every circle, and shuts it again so the
   checks after this one meet the page as it arrives. */
/* FIELD ROUND 14, approved 19 December: the glass bar is not drawn on the
   Field, and the layers it turned on, the Depth circle's four starting sets
   among them, are each their own button on the left rail (rule 118). So the
   same measure reads that row: every layer button is drawn and inside the
   window at 1600, and the bar draws nothing on the Field. */
const depthsOn=await page.evaluate(()=>{setTab(TAB.FIELD);
 const bar=[...document.querySelectorAll('#fbar .fb-b')].filter(b=>b.offsetParent).length;
 const out=[...document.querySelectorAll('#lbrow [data-lb]')].map(b=>{const r=b.getBoundingClientRect();
  return {nm:b.getAttribute('data-lb'),on:r.width>0&&r.left>=0&&r.right<=innerWidth+0.5};});
 return {bar:bar,out:out};});
ok(depthsOn.bar===0&&depthsOn.out.length>=6&&depthsOn.out.every(d=>d.on),
 'every layer button on the Field\'s left rail is on the screen at 1600, '+depthsOn.out.length+' of them, and the glass bar draws '
 +depthsOn.bar+' on the Field, off it: '+(depthsOn.out.filter(d=>!d.on).map(d=>d.nm).join(', ')||'none'));

console.log('\n=== 2 · one tab surface visible, plus whatever it carries ===');
/* THE INVARIANT MOVED, when the information architecture did, and moved back
   when the fold did. It used to be one visible surface per tab and nothing
   else, which is what caught three stacking bugs; folding Games into
   Knowledge and Analytics into Summary made a second surface visible on
   purpose, so the rule became that exactly one TAB surface is visible and
   anything else visible must be a fold's own descendant. Both folds are
   undone now, Games at KT and Analytics at round LV, so FOLDOF is empty:
   every tab this sweeps shows exactly its own surface and nothing riding
   in with it. Left declared rather than removed, since a fold is exactly
   the kind of ruling that gets made again, the same reasoning TABFOLD in
   engine/core.js already carries for the same empty state. */
const FOLDOF={};
/* indexed by the TAB integer, not by position, which is the rule this repo
   keeps relearning. 5 is Intake and it is not swept here. */
/* 0 is the journal page, named Discover since 23 October */
const TABN=['Discover','Summary','Field','Energy','Analytics','Intake','Knowledge base',
 'Games','Compass','Settings','Ritual','Character','Practitioner','Intake page'];
/* 16 is Energetics, 30 November, the Compass's card on its own door: the
   two share a renderer, so they are the pair most likely to show at once */
TABN[16]='Energetics';
/* 11 is the Character page, LP, in the host the Masks door had (LE). It sits
   over the same stage as the Body, so the two are the pair most likely to
   show through each other, and both are swept */
/* 12 is the practitioner sketch, LL, swept with its door shut, because setTab
   still opens it and a surface whose door is shut is still a surface */
for(const i of [0,1,2,3,4,6,7,8,11,12,16]){
 await page.evaluate(n=>setTab(n),i);
 await page.waitForTimeout(260);
 const vis=await page.evaluate(()=>{
  const ids=['story','sum','cv','emap','ana','know','games','cone','cnen','masksview','prac'];
  return ids.filter(id=>{const e=document.getElementById(id);if(!e)return false;
   const r=e.getBoundingClientRect();
   return getComputedStyle(e).display!=='none'&&r.width>0&&r.height>0;});});
 const tops=vis.filter(id=>!FOLDOF[id]);
 const orphan=vis.filter(id=>FOLDOF[id]&&tops.indexOf(FOLDOF[id])<0);
 ok(tops.length===1&&orphan.length===0,
  TABN[i]+': expected one tab surface and only its own folds, got ['+vis+']');
 console.log('  '+TABN[i].padEnd(10),'visible:',vis.join(',')||'NONE');}

console.log('\n=== 3 · CSS coverage. every class a renderer emits has a rule. ===');
const cssMiss=await page.evaluate(()=>{
 const defined=new Set();
 for(const sh of document.styleSheets){
  let rules; try{rules=sh.cssRules}catch(e){continue}
  for(const r of rules){
   const walk=rr=>{ if(rr.selectorText)
     (rr.selectorText.match(/\.[A-Za-z][\w-]*/g)||[]).forEach(c=>defined.add(c.slice(1)));
    if(rr.cssRules)for(const k of rr.cssRules)walk(k);};
   walk(r);}}
 const used=new Set();
 document.querySelectorAll('*').forEach(e=>e.classList.forEach(c=>used.add(c)));
 return [...used].filter(c=>!defined.has(c));});
ok(cssMiss.length===0,'classes with no CSS rule: '+cssMiss.join(', '));
console.log('  unstyled classes:',cssMiss.length?cssMiss.join(', '):'none');

console.log('\n=== 4 · type floor. nothing under 11px in CSS pixels. ===');
const small=await page.evaluate(()=>{
 const out={};
 /* TWO EXCEPTIONS, NAMED, AND NEITHER IS A LOOPHOLE.

    The floor exists because a string a person has to read in order to use the
    product must be readable. A wordmark subtitle is not that: it is identity,
    it is read once, it says nothing operational, and nothing is lost by
    somebody skipping it. The owner ruled it two points down from the floor
    and this records the carve out rather than quietly lowering the floor for
    everything.

    The first is by class, so the next thing that wants to be small has to
    come and argue here. */
 const EXEMPT=['bs'];
 /* THE SECOND IS NOT SMALL, IT IS REPLACED, 11 November. The Release panel's
    compact binaural switch (shell/head.html's .rel-fields.st-fields
    .st-relsws .ac-rl) paints "Audio" over accTog's own "Binaural tone" with a
    ::before, the same way "Imprints" and "Archive" already go icon-only
    elsewhere on this card without losing their real name; font-size:0 is how
    the real string is kept off the real string's own text node while the
    substitute, painted by a pseudo-element with its own explicit font-size,
    stays legible. That is not a person failing to read tiny text, it is a
    person never meant to see this exact string at all, read instead through
    the control's own aria-label. Scoped to the one real selector that causes
    it, never to the bare .ac-rl class: that class is a real, 14px, fully
    visible label everywhere else on the Account page, and exempting it by
    name would blind this gate to a real regression there. */
 const HIDDEN_BY_SUBSTITUTE='.rel-fields.st-fields .st-relsws .ac-rl';
 document.querySelectorAll('*').forEach(e=>{
  if(e.closest('svg'))return;                    // svg text scales with viewBox
  const t=(e.textContent||'').trim();
  if(!t||e.children.length)return;
  if(EXEMPT.some(c=>e.classList.contains(c)))return;
  if(e.matches(HIDDEN_BY_SUBSTITUTE))return;
  const fs=parseFloat(getComputedStyle(e).fontSize);
  if(fs<11){const k=e.className+' @'+fs+'px';out[k]=(out[k]||0)+1;}});
 return out;});
ok(Object.keys(small).length===0,'sub-11px text: '+JSON.stringify(small));
console.log('  sub-floor elements:',Object.keys(small).length?JSON.stringify(small):'none');

console.log('\n=== 5 · no all-caps UI copy ===');
const caps=await page.evaluate(()=>{
 const bad=[];
 /* THE WORDMARK IS NOT COPY. The ruling is that no UI copy is set in all
    caps, and a logotype is not UI copy: ATUNED has been uppercase since the
    owner ruled it, and it only ever passed this gate by being six characters
    long, which is luck rather than an exemption. SOURCE OS under it is nine.

    Named narrowly, on .brand and nothing else, so the rule still bites
    everywhere it is meant to. */
 document.querySelectorAll('*').forEach(e=>{
  if(e.children.length||e.closest('svg'))return;
  if(e.closest('.brand'))return;
  const t=(e.textContent||'').trim();
  if(t.length<7)return;
  const st=getComputedStyle(e);
  if(st.textTransform==='uppercase'){bad.push('transform:'+t.slice(0,28));return;}
  const letters=t.replace(/[^A-Za-z]/g,'');
  if(letters.length>6&&letters===letters.toUpperCase())bad.push(t.slice(0,34));});
 return bad;});
ok(caps.length===0,'all-caps strings: '+caps.slice(0,6).join(' | '));
console.log('  all-caps strings:',caps.length?caps.slice(0,6).join(' | '):'none');

/* ============================================================
   6. A panel fills the column that holds it, and no single class
   name is declared twice with conflicting geometry.

   The letting go deck declared a bare .card with width:min(380px,
   100% - 32px) after the rail panels had already claimed .card.
   The later rule won, so both rails rendered 32px narrower than
   their own column and every control inside sat beside dead space.
   Nothing failed, nothing logged, and it only showed up when
   someone measured. Two gates, because one word per concept is a
   ruling and a collision like this is how it gets broken quietly.
   ============================================================ */
console.log('\n=== 6 \u00b7 panels fill their columns, no name declared twice ===');
const fill=await page.evaluate(()=>{
 const bad=[];
 document.querySelectorAll('.mid > .col').forEach((col,i)=>{
  const cw=col.getBoundingClientRect().width;
  [...col.children].forEach(ch=>{
   const w=ch.getBoundingClientRect().width;
   if(cw-w>1)bad.push('col '+i+' child .'+String(ch.className).split(' ')[0]
    +' is '+w.toFixed(0)+' inside '+cw.toFixed(0));});});
 return bad;});
ok(fill.length===0,'panels short of their column: '+fill.join(' | '));
console.log('  short panels:',fill.length?fill.join(' | '):'none');

const dupe=await page.evaluate(()=>{
 /* a single class selector, no combinator and no second class, is a
    claim on that word. two such claims both setting geometry is the
    collision. */
 const GEO=['width','padding','padding-left','padding-right','max-width',
            'display','flex-direction'];
 const seen={}, bad=[];
 for(const sh of document.styleSheets){
  let rules; try{rules=sh.cssRules}catch(e){continue}
  const walk=r=>{
   if(r.selectorText&&/^\.[A-Za-z][\w-]*$/.test(r.selectorText.trim())){
    const k=r.selectorText.trim();
    const props=GEO.filter(g=>r.style.getPropertyValue(g));
    if(props.length){
     if(seen[k])bad.push(k+' declared twice, both setting '+props.join('/'));
     else seen[k]=1;}}
   if(r.cssRules&&!(r.media))for(const c of r.cssRules)walk(c);};
  for(const r of rules)walk(r);}
 return bad;});
ok(dupe.length===0,'class names declared twice with geometry: '+dupe.join(' | '));
console.log('  colliding names:',dupe.length?dupe.join(' | '):'none');

/* ============================================================
   7. The product makes no outbound request. Any of them.

   This file linked fonts.googleapis.com and fonts.gstatic.com, so
   every load sent the person's IP to Google before they had typed
   a word, in a product that holds somatic and psychological self
   report and promises nothing leaves the device. The typeface is
   carried now. This gate watches the network rather than reading
   the source, because a request can be made from anywhere.
   ============================================================ */
console.log('\n=== 7 \u00b7 nothing leaves the device ===');
{
 const asked=[];
 const p2=await browser.newPage({viewport:{width:1600,height:1000}});
 p2.on('request',r=>{const u=r.url(); if(!/^(file|data|blob|about):/.test(u))asked.push(u);});
 await p2.goto(FILE,{waitUntil:'load'}); await booted(p2);
 await p2.waitForTimeout(900);
 /* exercise the surfaces most likely to reach for something */
 await p2.evaluate(()=>{loadP(8);setTab(TAB.FIELD);render();
  setTab(TAB.ENERGY);render();setTab(TAB.KNOW);render();setTab(TAB.GAMES);render();});
 await p2.waitForTimeout(400);
 /* the two rasters are the only thing this product ever reaches for, and they
    are relative, so on a server they would be two requests to that server and
    nowhere else. A third of anything is a regression. */
 ok(asked.length===0,'no outbound request at all, and the count is '+asked.length
  +(asked.length?': '+asked.slice(0,4).join(' | '):''));
 ok(asked.every(u=>u.indexOf('googleapis')<0&&u.indexOf('gstatic')<0),
  'and nothing at all goes to a font host');
 console.log('  outbound requests:',asked.length?asked.slice(0,4).join(' | '):'none');
 /* and the typeface actually resolved, so the fix did not quietly cost the
    type. a silent fallback here would look like a success. */
 const face=await p2.evaluate(async()=>{
  try{await document.fonts.ready;}catch(e){}
  const set=[...document.fonts].map(f=>f.family+' '+f.status);
  return {loaded:set, onest:[...document.fonts].some(f=>/^"?Onest"?$/.test(f.family)&&f.status==='loaded')};});
 /* THE FACE IS ONEST, 18 December, rule 148: "Use the typeface that the art
    director has selected for this new round. All the fonts." It replaced
    Inter, so the face this checks resolved is Onest now. The check itself is
    unchanged: the carried face must load, never fall back silently. */
 ok(face.onest,'and Onest resolved from the file rather than falling back silently: '
  +face.loaded.join(', '));
 console.log('  faces:',face.loaded.join(', ')||'none');
 await p2.close();
}

console.log('\n=== 8 \u00b7 the tap floor. 44 by 44, every interactive element. ===');
/* THE GATE HAD A HOLE. Gate 4 checks the type floor and nothing checked the
   tap floor, which is the other measured number in this product's own UX rules
   and the one it was breaking in sixty nine places across three surfaces. A
   floor with no check is a preference.

   Measured on the element's own box, and only where it is actually on screen:
   a control in a folded section has no box and is not a violation. */
{
 const page3=await browser.newPage({viewport:{width:1600,height:1000}});
 await page3.goto(FILE,{waitUntil:'load'}); await booted(page3); await page3.waitForTimeout(900);
 const tap=await page3.evaluate(async()=>{
  const out={};
  const tabs=TABDEF.map(t=>[t.k,t.nm]);
  for(const [k,nm] of tabs){
   loadP(6); setTab(k);
   /* 120ms was enough while a tab switch was a single frame cut. The surface
      now rises in over the context step, and measuring through that reads a
      control mid arrival: the same button came back 0x0, then 882x44, then its
      real size, on three runs of the same page. A tap target is a fact about a
      settled screen, so the entrance is taken off before anything is measured.

      Waiting it out was tried first and is not deterministic. Every tap target
      in this product is exactly 44.0 with min-height:44px, which is correct and
      leaves no margin, and a descendant of an element carrying a fractional
      translateY comes back snapped to the compositor grid: 43.98 on one run,
      44 on the next, a different control each time. So this drops the class
      rather than waiting for it, which removes the transform instead of
      sampling around it. Gate 12 proves the entrance exists, so taking it off
      here hides nothing. */
   document.querySelectorAll('.tabin').forEach(e=>e.classList.remove('tabin'));
   await new Promise(r=>setTimeout(r,140));
   const bad=[...document.querySelectorAll(
     'button,select,input:not([type=range]),textarea,[role=tab]')]
    /* THE TARGET IS WHAT A FINGER CAN LAND ON, not what is painted. A native
       checkbox ignores padding, so an 18px box inside a label that meets the
       floor still has a 44px target, because clicking the label toggles it.
       That is a fact about the platform and not an exemption: measure the
       label where one wraps the control. */
    .map(e=>{
     const lab=e.closest&&e.closest('label');
     const box=(lab&&(e.type==='checkbox'||e.type==='radio'))?lab:e;
     return {e:e,r:box.getBoundingClientRect()};})
    .filter(x=>{
     const r=x.r;
     if(r.width<1||r.height<1)return false;            /* not on screen */
     if(getComputedStyle(x.e).visibility==='hidden')return false;
     return r.width<44||r.height<44;})
    .map(x=>{const e=x.e, r=x.r;
     return ((e.textContent||'').trim()||e.getAttribute('aria-label')||e.title||e.id||'?')
      .slice(0,26)+' '+Math.round(r.width)+'x'+Math.round(r.height);});
   out[nm]={n:bad.length,worst:[...new Set(bad)].slice(0,4)};}
  return out;});
 Object.keys(tap).forEach(nm=>{
  ok(tap[nm].n===0,nm+': '+tap[nm].n+' controls under the 44px tap floor  '
   +tap[nm].worst.join(' | '));
  console.log('  '+nm.padEnd(11),tap[nm].n?(tap[nm].n+' under floor'):'clean');});
 await page3.close();
}

console.log('\n=== 8b · the Practitioner page\'s own targets, gate 8 cannot see ===');
/* GATE 8 WALKS button,select,input,textarea,[role=tab], and a place ring on
   the body figure (ui/practitioner.js, pracFig) is none of those: it is an
   svg shape with role="button", because a 112-address figure drawn as a
   grid of real <button>s would break the figure's own geometry. Its hit
   target is the part of a place's reach nearer to it than to any other
   place (pracFigCells), so this reads that reach, data-reach, rather than a
   bounding rect: the plan's own floor is 22px of radius, measured against
   the figure's narrowest rendered width, a 390px phone showing one view.
   It read the attribute r while each target was a whole disc of that
   radius, and the discs overlapped one another, which tests/collide.js
   caught at 1600; the reach is the same number, kept, now cut between
   neighbours instead of drawn over them. */
{
 const page3b=await browser.newPage({viewport:{width:390,height:844}});
 await page3b.goto(FILE,{waitUntil:'load'}); await booted(page3b); await page3b.waitForTimeout(900);
 const rings=await page3b.evaluate(async()=>{
  pracSwitch(true); setTab(TAB.PRACTITIONER); await new Promise(r=>setTimeout(r,250));
  /* the left column starts shut on his own ruling (GO, ui/ui.js colFold),
     so its own pills are opened here or offsetParent would filter every
     one of them out and the check below would pass on nothing to check */
  if(document.body.classList.contains('lshut'))document.getElementById('lfold').click();
  await new Promise(r=>setTimeout(r,150));
  const hits=[...document.querySelectorAll('#prac .pr-fig-hit')];
  if(!hits.length)return {n:0,bad:[],pills:0,days:0};
  const svg=document.querySelector('#prac svg.pr-fig-ov');
  const sr=svg.getBoundingClientRect(), vb=svg.viewBox.baseVal;
  const px=sr.width/vb.width;
  const bad=hits.filter(h=>!(+h.getAttribute('data-reach')*px>=22))
   .map(h=>Math.round(+h.getAttribute('data-reach')*px));
  const pills=[...document.querySelectorAll('#lpanel .pr-sort button,#lpanel .pr-rail-h button')]
   .filter(b=>b.offsetParent).map(b=>b.getBoundingClientRect())
   .filter(r=>r.width<44||r.height<44).length;
  const days=[...document.querySelectorAll('#prrun .pr-day')].filter(b=>b.offsetParent)
   .map(b=>b.getBoundingClientRect()).filter(r=>r.width<44||r.height<44).length;
  return {n:hits.length,bad:bad,pills:pills,days:days};});
 ok(rings.n>0,'the figure draws at least one pressable place ring at 390, got '+rings.n);
 ok(rings.bad.length===0,rings.bad.length+' place rings read under 22px of radius at 390, '+rings.bad.join(','));
 ok(rings.pills===0,rings.pills+' left-rail pills (Attention/Name/Clients/Examples) are under the 44px tap floor');
 ok(rings.days===0,rings.days+' day cells in What is running are under the 44px tap floor');
 await page3b.close();
}

console.log('\n=== 9 \u00b7 four lightings, each its own ===');
/* A lighting is not a skin. Each has to resolve its own tokens and produce its
   own ground, and nothing checked that: snow was asserted by the shots tool and
   the other three were never measured at all.

   WHAT THIS GATE DOES NOT DO, stated rather than implied. It does not score
   contrast per lighting. Two probes tried: a regex that only knew rgb() read
   null from the color-mix grounds Punch and Glass build and fell back to its
   own defaults, so all four reported identical; a canvas readback did no
   better on oklab. Contrast on a computed ground needs pixel sampling from a
   real screenshot, which is a different tool than this one. Gate 4 holds the
   type floor and the measured contrast work is recorded in REVIEW-fields.md.
   A number this gate cannot stand behind is worse than no number. */
{
 const p4=await browser.newPage({viewport:{width:1600,height:1000}});
 await p4.goto(FILE,{waitUntil:'load'}); await booted(p4); await p4.waitForTimeout(900);
 const lit=await p4.evaluate(async()=>{
  const out={};
  for(const b of [...document.querySelectorAll('#themes button')]){
   const nm=(b.getAttribute('aria-label')||'').replace(' theme','');
   b.click(); loadP(6); setTab(TAB.FIELD);
   await new Promise(r=>setTimeout(r,220));
   const cs=getComputedStyle(document.body);
   out[nm]={cls:document.body.className.split(' ').filter(x=>!/^tab-/.test(x)).join(' '),
    theme:S.theme,
    /* the DECLARED token, not the computed colour. getComputedStyle on the
       body reported the dark ground for snow and the punch ground for glass,
       while shots.js proves snow renders light at rgb(237,235,230) and the
       body class is demonstrably correct. Reading the token compares what each
       lighting declares, needs no colour parsing, and cannot be wrong about
       which rule won. */
    bg:cs.getPropertyValue('--bg').trim(),
    ink:cs.getPropertyValue('--ink').trim(),
    panel:cs.getPropertyValue('--panel').trim(),
    edge:cs.getPropertyValue('--edge').trim(),
    accent:cs.getPropertyValue('--accent').trim()};}
  return out;});
 const names=Object.keys(lit);
 /* SIX, on the owner's ruling. Glass white is the same material under a
   different sun; Flat is the opposite position to all five others. */
 /* COUNTED FROM THE LIST, NOT WRITTEN DOWN. This said six, and six was right
    until a seventh landed, at which point the gate failed for the one reason a
    gate must never fail: the product grew. What it is actually protecting is
    that every lighting in LIGHTINGS reaches the bar and produces its own
    ground, and that holds at any number. */
 const declared=await p4.evaluate(()=>LIGHTINGS.length);
 ok(names.length===declared,
  declared+' lightings declared, '+names.length+' in the bar: '+names.join(', '));
 names.forEach(nm=>{
  const L=lit[nm];
  ok(!!L.panel&&!!L.edge&&!!L.ink&&!!L.accent,
   nm+': resolves its own tokens');
  ok(L.ink!==L.bg,nm+': ink and ground are not the same colour');
  console.log('  '+nm.padEnd(7),'['+(L.cls||'default')+'] --bg '+L.bg.slice(0,34));});
 /* four lightings that produce three grounds means one of them is not a
    lighting. This is the check that would have caught Glass inheriting Dark. */
 /* six lightings that produce five grounds means one of them is not a
    lighting. This is the check that caught Glass inheriting Dark. */
 /* ONE PAIR SHARES A GROUND BY RULING, AND ONLY ONE. 18 December, rule 149,
    his words: "Let's go with the color white that we've been using for this
    design. We're not using anything from the website." Snow, the lighting the
    approved white shell is, moved from #EDEBE6 to pure #FFFFFF, which is the
    ground Lumen already had. Every other lighting still needs a ground of its
    own, so the count below allows exactly that one pair at exactly that one
    value and nothing else; any other shared ground fails as before. And the
    reason the check exists, a lighting that is another one's skin, is held
    directly underneath: no two lightings may declare the same whole surface
    set, ground, panel, ink, edge and accent together, which is what Glass
    inheriting Dark looked like and what Snow and Lumen do not. */
 const RULED_SHARED={'#FFFFFF':['Lumen','Snow']};
 const byBg={}; names.forEach(n=>{(byBg[lit[n].bg.toUpperCase()]=byBg[lit[n].bg.toUpperCase()]||[]).push(n);});
 const shared=Object.keys(byBg).filter(g=>byBg[g].length>1);
 const ruled=shared.filter(g=>RULED_SHARED[g]&&byBg[g].slice().sort().join()===RULED_SHARED[g].join());
 const grounds=new Set(names.map(n=>lit[n].bg.toUpperCase()));
 ok(shared.length===ruled.length&&grounds.size===declared-ruled.length,
  declared+' lightings and '+grounds.size+' distinct grounds, shared only where ruled ('
  +(ruled.map(g=>byBg[g].join(' and ')+' at '+g).join('; ')||'none')+'). Equal or one of '
  +'them is a skin rather than a lighting.'
  +(shared.length>ruled.length?' Unruled: '+shared.filter(g=>ruled.indexOf(g)<0).map(g=>byBg[g].join(' and ')+' at '+g).join('; '):''));
 const sets=new Set(names.map(n=>[lit[n].bg,lit[n].panel,lit[n].ink,lit[n].edge,lit[n].accent].join('|').toUpperCase()));
 ok(sets.size===declared,declared+' lightings and '+sets.size+' distinct surface sets: none is another one\'s skin');
 const inks=new Set(names.map(n=>lit[n].ink));
 ok(inks.size>=2,'and the ink moves with them, got '+inks.size+' distinct');
 /* the accent is one value across every lighting but snow, which deepens it
    to hold against paper. That is the ruling and this is where it is held. */
 ok(lit.Dark.accent===lit.Punch.accent&&lit.Dark.accent===lit.Glass.accent,
  'the accent is one value on every dark lighting that inherits it');
 /* Flat carries its own accent on purpose: with no material doing any work,
    colour carries the whole hierarchy, so it gets a colour strong enough to. */
 ok(lit.Flat.accent!==lit.Dark.accent,'and Flat states its own, because it has nothing else');
 ok(lit.Snow.accent!==lit.Dark.accent,'and deepens on paper');
 /* THE LIGHTING PICKER HOLDS NO PARAGRAPH, 17 November, his words: "under the
    lighting, there's a bunch of text. We don't need that. The user can explore
    and figure out what kind of lighting scenario they want. When I, whichever
    one they change, they see the name." The paragraph is gone from the shell
    (shell/body.html) and nothing held it gone, so a well meant sentence put
    back under the row would have passed every gate here. It also described
    four lightings on a menu of seven, which is the defect of a count typed
    into prose. What the menu is allowed to carry is its header, one button
    for each entry of LIGHTINGS, and at most the name of a lighting. The name
    itself is on each button's own title, and the bar's button says which is
    on after a choice. Every press is a real one: the menu opens from the bar's
    button, a choice closes it, and the list is read off LIGHTINGS. */
 const LNAMES=await p4.evaluate(()=>LIGHTINGS.map(t=>t[1]));
 const pk=[];
 for(let i=0;i<LNAMES.length;i++){
  await p4.click('#lightbtn',{timeout:5000});
  const opened=await p4.evaluate(()=>{
   const m=document.getElementById('lightmenu'), cl=m.cloneNode(true);
   cl.querySelectorAll('.gmenu-hd,svg').forEach(e=>e.remove());
   const bs=[...m.querySelectorAll('#themes button')];
   return {shown:!m.hidden&&m.getBoundingClientRect().height>0, paras:m.querySelectorAll('p').length,
    rest:cl.textContent.replace(/\s+/g,' ').trim(), titles:bs.map(b=>b.title),
    labels:bs.map(b=>b.getAttribute('aria-label')||'')};});
  await p4.click('#themes button:nth-child('+(i+1)+')',{timeout:5000});
  await p4.waitForTimeout(120);
  const after=await p4.evaluate(()=>{const b=document.getElementById('lightbtn');
   return {title:b.title, label:b.getAttribute('aria-label'), exp:b.getAttribute('aria-expanded')};});
  pk.push({nm:LNAMES[i],opened,after});}
 const loose=pk.filter(x=>!x.opened.shown||x.opened.paras!==0||!(x.opened.rest===''||LNAMES.indexOf(x.opened.rest)>=0))
  .map(x=>x.nm+': '+JSON.stringify({shown:x.opened.shown,paras:x.opened.paras,rest:x.opened.rest.slice(0,60)}));
 ok(pk.length>0&&loose.length===0,'the lighting picker is a header and its buttons and holds no paragraph, only at most a name, on every one of '
  +LNAMES.length+' lightings, '+loose.join(' | '));
 ok(JSON.stringify(pk[0].opened.titles)===JSON.stringify(LNAMES)&&pk[0].opened.labels.every((l,i)=>l.indexOf(LNAMES[i])===0),
  'each lighting button carries its own name as its title and in its accessible name, '+JSON.stringify({titles:pk[0].opened.titles,want:LNAMES,labels:pk[0].opened.labels}));
 const wrongName=pk.filter(x=>x.after.title!=='Lighting, '+x.nm||x.after.label!=='Lighting, '+x.nm||x.after.exp!=='false').map(x=>x.nm+': '+JSON.stringify(x.after));
 ok(wrongName.length===0,'a choice closes the menu and the bar\'s button names the lighting picked, '+wrongName.join(' | '));
 await p4.close();
}

/* ============================================================
   10 · THE BODY PAINTS WHAT IT COUNTS

   The address marks on the Body figure sat inside a clip whose only child was
   a <g>. A clipPath may hold shapes, <text> and <use>; a <g> is not valid
   geometry, is ignored, and a clip with no geometry clips everything away. So
   forty nine marks were in the document, correctly placed, correctly sized,
   painting nothing, on every layer. Reading the source could not catch it and
   counting the nodes could not catch it, because both were right.

   This gate does the only thing that could: it counts the marks, then reads
   the pixels under them and asserts the figure is not the same picture with
   them as without. A drawing that is in the DOM and not on the screen fails
   here.
   ============================================================ */
{
 console.log('\n=== 10 · the body paints what it counts ===');
 /* CHANGED 28 SEPTEMBER, and changed rather than cut. This pressed Fetters,
    Saboteurs and Complexes in the Body's layer row, and the row is gone: KV
    in TASKS.md, his words, "I no longer need the secondary navigation of
    saboteurs, complexes, hypercomplexes, masks... These are icons. They're
    in my upper left hand navigation, just like my field." The promise is
    the same one, held against what replaced the row: each circle's count is
    the reading's, and switching a circle changes the pixels, or it is a
    switch for a drawing that is not on the screen.

    Reduced motion, so a frame is drawn only when something changed and two
    shots differ because of the switch and not because a line hummed. */
 const p5=await browser.newPage({viewport:{width:1600,height:1000},reducedMotion:'reduce'});
 await p5.goto(FILE,{waitUntil:'load'}); await booted(p5);
 await p5.waitForTimeout(900);
 await p5.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Gordon'));setTab(TAB.ENERGY);PMLAYER='map';render();});
 await p5.waitForTimeout(800);
 const frame=()=>p5.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const well=await p5.$('#emap .pm-well');
 const row=await p5.evaluate(()=>{const lb=document.getElementById('lbar');
  return {btns:lb?lb.querySelectorAll('button').length:0,shown:lb?getComputedStyle(lb).display!=='none':false};});
 ok(row.btns===0&&!row.shown,'the Body has no layer row, '+JSON.stringify(row));
 for(const [k,label,want] of [['addr','Addresses',null],['masks','Masks',null],['sab','Saboteurs','sabs'],
   ['cx','Complexes','cxs'],['hy','Hyper complexes','hys'],['sup','Super complexes','sups'],['flow','Flow',null],['heat','Charge',null]]){
  const m=await p5.evaluate(([k,want])=>{const r=compute(),b=document.querySelector('#bmov [data-bmov="'+k+'"]');
   return {has:!!b,pill:b&&b.querySelector('.fb-v')?b.querySelector('.fb-v').textContent:null,
    n:want?r[want].length:null,on:b?b.getAttribute('aria-pressed'):null};},[k,want]);
  ok(m.has,label+': the circle is on the map');
  if(want)ok(m.pill===String(m.n),label+': the pill is the reading\'s own count, '+m.pill+' against '+m.n);
  /* on, shot; off, shot. The two must differ. */
  const setOn=async v=>{await p5.evaluate(([k,v])=>{const b=document.querySelector('#bmov [data-bmov="'+k+'"]');
   if((b.getAttribute('aria-pressed')==='true')!==v)b.click();},[k,v]);await frame();await p5.waitForTimeout(120);};
  await setOn(true); const shotOn=await well.screenshot();
  await setOn(false); const shotOff=await well.screenshot();
  await setOn(m.on==='true');
  ok(!shotOn.equals(shotOff),label+': switching it changes the picture. identical means it paints nothing');}
 /* the clip itself. This is the shape of the bug, named, so nobody puts the
    <g> back. It lives in the seven layers' renderer, which nothing on the
    page reaches since the row went and which stays in ui/map.js until it is
    taken out with its own gates, so it is asked for by name here. */
 await p5.evaluate(()=>{PMLAYER='bands';render();});
 const clipOK=await p5.evaluate(()=>{
  const c=document.getElementById('pmClip'); if(!c)return 'no clipPath';
  const bad=[...c.children].filter(e=>!/^(path|circle|ellipse|rect|polygon|polyline|line|text|use)$/i
   .test(e.tagName)).map(e=>e.tagName);
  return bad.length?('invalid clip children: '+bad.join(',')):'ok';});
 ok(clipOK==='ok','the body clip holds only valid geometry, got '+clipOK);
 console.log('  clip:',clipOK);
 await p5.evaluate(()=>{PMLAYER='map';render();});
 await p5.close();
}

/* ============================================================
   11 · THE BOOT, AND ITS COLOURS

   The boot runs before any script has painted, so it cannot read the palette
   from the engine and its seven seat colours are canon.js values copied into
   the stylesheet. A copy drifts. This is the check that says so: every seat
   fill in the boot has to be a PAL value and all seven have to be there.

   And the boot has to LEAVE. A fade is CSS and a removal is not: an element
   at opacity zero still covers the app, still takes pointer events and is
   still in the tab order, so a boot that only animates out is a transparent
   sheet over a working instrument.
   ============================================================ */
{
 console.log('\n=== 11 · the boot ===');
 /* THIS ONE DOES NOT WAIT FOR THE BOOT, because the boot is what it is
    checking. The shared helper was applied to every goto in the file and it
    made this gate assert the sheet was up after waiting for it to come
    down, which it then correctly reported as a failure. */
 const p6=await browser.newPage({viewport:{width:1200,height:800}});
 /* THE FADE AND THE HANDOFF ARE RECORDED AS THEY HAPPEN, from before the
    first byte, because the thing under test is an order of events: the
    sheet's own fade starts, the Field's entrance starts, the fade ends, the
    sheet leaves. ET in TASKS.md found every one of those out of order. */
 await p6.addInitScript(()=>{window.__BOOTLOG={};
  addEventListener('animationstart',e=>{if(e.animationName==='bootOut'&&e.target.id==='boot')
   __BOOTLOG.start=performance.now();},true);
  addEventListener('animationend',e=>{if(e.animationName==='bootOut'&&e.target.id==='boot')
   __BOOTLOG.end=performance.now();},true);
  new MutationObserver(()=>{if(!__BOOTLOG.gone&&document.body&&__BOOTLOG.seen&&!document.getElementById('boot'))
   __BOOTLOG.gone=performance.now();if(document.getElementById('boot'))__BOOTLOG.seen=1;})
   .observe(document,{childList:true,subtree:true});});
 await p6.goto(FILE,{waitUntil:'load'});
 await p6.waitForTimeout(250);
 const early=await p6.evaluate(()=>{
  const e=document.getElementById('boot');
  if(!e)return null;
  const seats=[...document.querySelectorAll('.b-seat')]
   .map(x=>getComputedStyle(x).fill);
  return {up:true,seats:seats,addr:document.querySelectorAll('.b-addr line').length,
    pal:(typeof PAL!=='undefined')?Object.keys(PAL).map(k=>PAL[k]):[]};});
 ok(!!early,'the boot is up while the app loads');
 if(early){
  ok(early.seats.length===7,'seven seats, got '+early.seats.length);
  /* every boot seat colour is a PAL colour, compared as rgb so the
     stylesheet may write hex and the engine may write anything. */
  const toRgb=h=>{const m=/^#?([0-9a-f]{6})$/i.exec(h);if(!m)return h;
   const n=parseInt(m[1],16);
   return 'rgb('+((n>>16)&255)+', '+((n>>8)&255)+', '+(n&255)+')';};
  const palRgb=early.pal.map(toRgb);
  const off=early.seats.filter(c=>palRgb.indexOf(c)<0);
  ok(off.length===0,'every boot seat is a palette colour, off by '+off.length
   +(off.length?': '+off.join(' '):''));
  /* and all seven are distinct, so a copy that collapsed two is caught */
  ok(new Set(early.seats).size===7,'and all seven differ, got '
   +new Set(early.seats).size);
  ok(early.addr>0,'the addresses are drawn, '+early.addr+' of them');
 }
 /* THE FIGURE IS THE FIELD'S OWN LOOP, read back against the live engine.
    tools/bootgeo.js writes it off engine.js because the boot runs before any
    script and cannot ask; this is what says whether it was rerun when the
    loop last changed. Every address has its tick, in its own seat's colour,
    and every seat's bar spans exactly its own run of the loop. Nothing here
    is a typed count: both sides are read at run time. */
 const geo=await p6.evaluate(()=>{
  const e=document.getElementById('boot'); if(!e||typeof W==='undefined')return null;
  const rgb=h=>{const n=parseInt(h.slice(1),16);return 'rgb('+(n>>16&255)+', '+(n>>8&255)+', '+(n&255)+')';};
  const ticks=[...e.querySelectorAll('.b-addr line')];
  /* read off --c, the colour the tick rests at: while it is waiting to be
     thrown its stroke is Ember's white hot start, on purpose */
  const badTick=ticks.filter(l=>{const s=+l.getAttribute('data-s'),n=W[s];
   return !n||getComputedStyle(l).getPropertyValue('--c').trim().toUpperCase()!==PAL[n.b].toUpperCase();}).length;
  const seen=new Set(ticks.map(l=>+l.getAttribute('data-s')));
  const run={};W.forEach((n,s)=>{const q=run[n.b]||(run[n.b]={s0:s,n:0});q.n++;});
  const arcs=[...e.querySelectorAll('.bx-arc')];
  const badArc=arcs.filter((a,i)=>{const q=run[BANDS[i]];
   return !q||+a.getAttribute('data-s0')!==q.s0||+a.getAttribute('data-n')!==q.n
    ||getComputedStyle(a).stroke!==rgb(PAL[BANDS[i]]);}).length;
  return {ticks:ticks.length,loop:W.length,distinct:seen.size,badTick,arcs:arcs.length,seats:BANDS.length,badArc};});
 ok(!!geo,'the boot figure can be read against the engine');
 if(geo){
  ok(geo.ticks===geo.loop&&geo.distinct===geo.loop,'one boot tick per address on the loop, '
   +geo.ticks+' ticks, '+geo.distinct+' distinct, loop of '+geo.loop+'. Rerun node tools/bootgeo.js');
  ok(geo.badTick===0,'every tick is its own seat\'s colour, off by '+geo.badTick);
  ok(geo.arcs===geo.seats&&geo.badArc===0,'every seat\'s bar spans its own run of the loop, '
   +geo.arcs+' bars for '+geo.seats+' seats, '+geo.badArc+' wrong');}
 /* THE FLOOR AGREES WITH THE FADE. The removal timer is read off the fade's
    own end in ui/panels.js; this holds it there, so the two can never again
    be the 5450 against 7.02 that ET found: never before the fade has ended,
    and never more than half a second after it. */
 const fl=await p6.evaluate(()=>{const e=document.getElementById('boot');
  const a=e&&e.getAnimations().find(x=>x.animationName==='bootOut');
  return a&&a.startTime!=null?{floor:BOOT_FLOOR_AT,end:a.startTime+a.effect.getComputedTiming().endTime}:null;});
 ok(!!fl,'the sheet carries its own fade, and it has started');
 if(fl)ok(fl.floor>=fl.end&&fl.floor<=fl.end+500,'the removal floor sits just past the fade\'s own end, floor at '
   +Math.round(fl.floor)+'ms against the fade ending at '+Math.round(fl.end)+'ms');
 /* THE SEQUENCE IS SEVEN SECONDS NOW, 11 November, the owner's own "keep it
    at 7 for now" over the Uni-driven boot, so this waits past the end of it
    rather than past the end of the five second one it replaced. The fade
    itself is read dynamically above (fl.end) and needs no change here; only
    this fixed wait has to outlast it. Measured: fade due near 7112ms, node
    gone with it soon after. */
 await p6.waitForTimeout(8200);
 const late=await p6.evaluate(()=>({gone:!document.getElementById('boot'),
   booted:document.body.classList.contains('booted')}));
 ok(late.gone,'the boot is removed from the document, not just faded');
 ok(late.booted,'and the body says so');
 /* THE FADE PLAYED, AND THE FIELD ARRIVED WHERE IT CAN BE SEEN. The fade
    reached its own end before the sheet left, so it was not cut; and the
    Wheel's once a session entrance started no earlier than the first frame
    the sheet began to lift, so it did not run out under a solid sheet. */
 const ev=await p6.evaluate(()=>({log:__BOOTLOG,t0:typeof ENTER_T0==='undefined'?null:ENTER_T0,
   tab:S.tab,field:TAB.FIELD,nm:TABOF(S.tab).nm}));
 /* READ ON THE FADE'S OWN CLOCK, NOT ON THE ORDER TWO EVENTS ARRIVED IN.
    This asked for animationend before the removal. animationend is sent on
    the first frame after the fade's end, and the floor in ui/panels.js
    removes the sheet 200ms after that end by a timer, so the old form held
    only while every frame landed inside 200ms. The fade's frames are the
    heaviest of the session, because the Field's entrance starts on the same
    frame the fade does. Measured 2 October with the gate alone at top CPU
    priority: animationend 13 to 28ms after the fade's end at load 9 to 11,
    150ms after it at load 16 to 19, and on runs at load 7 and at load 80
    never, the floor removing the sheet first at 413 and 426ms past the fade's
    start, a fade that had already run its whole 240ms. That is a timer
    racing a frame, not a cut fade. What ET found, a removal 1.57s before the
    fade could begin, is a removal ahead of the fade's own end, and this
    still fails on that. Checked: a build whose floor is typed at 4000ms
    fails here and on the floor check above. */
 ok(ev.log.start>0&&!!fl&&ev.log.gone>=fl.end-1,
  'the sheet\'s fade played to its end before it left: began '+Math.round(ev.log.start)
  +'ms, due to end '+(fl?Math.round(fl.end):'unknown')+'ms, removed '+Math.round(ev.log.gone)+'ms'
  +(ev.log.end>0?', animationend at '+Math.round(ev.log.end)+'ms':', animationend not reached before the floor'));
 /* AND SINCE 23 OCTOBER THE APP OPENS ON DISCOVER (TABHOME, engine/core.js),
    so the Field is not the surface under the sheet. Nothing enters the Field
    at start up, so its entrance cannot run out under a solid sheet, and it
    waits for the first visit, where enterStart in ui/wheel.js runs it once a
    session. Both halves of ET's finding are held on that opening: it did not
    run under the sheet, and on the first visit it plays, after the sheet has
    left. Opened on the Field again, the original check is the one that
    applies, so it is kept for that case and read off where the app opened. */
 if(ev.tab===ev.field){
  ok(ev.t0>0&&ev.t0>=ev.log.start-5,'the Field\'s entrance started as the sheet lifted, not under it: '
   +'entrance '+Math.round(ev.t0)+'ms, lift '+Math.round(ev.log.start)+'ms');
 }else{
  ok(ev.t0===null,'the app opened on '+ev.nm+', so the Field\'s entrance did not run under the sheet: '+ev.t0);
  const first=await p6.evaluate(async()=>{setTab(TAB.FIELD); await new Promise(r=>requestAnimationFrame(()=>r()));
   return {t0:typeof ENTER_T0==='undefined'?null:ENTER_T0, reduced:typeof REDUCED!=='undefined'&&!!REDUCED};});
  ok(first.reduced?first.t0===0:(first.t0>0&&first.t0>=ev.log.gone),
   'and on the first visit to the Field it plays, after the sheet left: entrance '+Math.round(first.t0||0)
   +'ms, sheet gone '+Math.round(ev.log.gone)+'ms');
 }
 console.log('  cleared:',late.gone);
 await p6.close();
}

/* ---------------------------------------------------------------------------
   12 · MOTION IS NAMED

   Measured before the tokens existed: 381 of 384 live animated elements ran
   on the browser default ease, a symmetric curve. Four hand written beziers
   sat in the stylesheet and reached one live element. The cause was not a
   missing curve, it was the shorthand: transition:.16s computes to
   "all .16s ease", because the property list defaults to all and the timing
   function defaults to ease. A grep for transition:all found nothing while
   322 elements used it.

   So this gate reads the computed style of every animated element rather than
   the sheet. It refuses the default ease outright, and it refuses a duration
   that is not one of the four named steps, which is what stops a hover and a
   tab drifting to the same speed again.
--------------------------------------------------------------------------- */
{
 console.log('\n=== 12 · motion is named ===');
 const p7=await browser.newPage();
 await p7.setViewportSize({width:1600,height:1000});
 await p7.goto(FILE,{waitUntil:'load'}); await booted(p7);
 const m=await p7.evaluate(()=>{
  const cs=getComputedStyle(document.documentElement);
  const tok=n=>cs.getPropertyValue(n).trim();
  const out={tok:{},ease:[],dur:{},tot:0};
  ['--ease-out','--ease-in','--ease-land','--t-micro','--t-element',
   '--t-surface','--t-context'].forEach(n=>out.tok[n]=tok(n));
  document.querySelectorAll('*').forEach(e=>{
   const c=getComputedStyle(e);
   if(!c.transitionDuration||c.transitionDuration==='0s')return;
   out.tot++;
   /* a list transitions several properties, so every segment is checked */
   c.transitionTimingFunction.split(/,\s*(?![^(]*\))/).forEach(f=>{
    if(f.trim()==='ease'&&out.ease.length<6)
     out.ease.push(e.tagName.toLowerCase()+'.'+(e.className||'?').toString().slice(0,24));});
   /* visibility is discrete: it flips at the start or end of its own
      transition regardless of duration, so 0s on visibility specifically is
      not a missing step, it is the only value that keeps a synchronous
      focus() call right after a class toggle working, since any real
      duration defers the flip to the next frame. c.transitionProperty is
      the one list guaranteed to be in step with transitionDuration, both
      split the same way, so the two are read side by side rather than
      duration read alone and guessed at. */
   const props=c.transitionProperty.split(',').map(p=>p.trim());
   c.transitionDuration.split(',').forEach((d,i)=>{
    d=d.trim(); if(props[i]==='visibility')return;
    out.dur[d]=(out.dur[d]||0)+1;});});
  return out;});
 /* the seven tokens resolve. an unresolved var() reads as empty and every
    transition using it silently falls back to 0s, which is no motion at all. */
 const missing=Object.keys(m.tok).filter(k=>!m.tok[k]);
 ok(missing.length===0,'all seven motion tokens resolve'
  +(missing.length?', missing '+missing.join(' '):''));
 ok(m.tot>100,'there are live animated elements to check, '+m.tot);
 ok(m.ease.length===0,'no element runs on the browser default ease'
  +(m.ease.length?', found '+m.ease.join(', '):''));
 /* every duration on screen is one of the four steps, visibility exempted
    above. the boot keyframes are animations, not transitions, so they are
    not in this set either. */
 const ALLOW=['0.12s','0.22s','0.32s','0.42s'];
 const stray=Object.keys(m.dur).filter(d=>ALLOW.indexOf(d)<0);
 ok(stray.length===0,'every duration is one of the four named steps'
  +(stray.length?', stray '+stray.join(' '):''));
 console.log('  animated:',m.tot,' durations:',Object.keys(m.dur).join(' '));
 await p7.close();
}


console.log('\n=== 13 -  no lighting costs the Field its frame rate ===');
/* THE RULE IS THE MECHANISM, because the frame rate alone measures the runner.

   What broke: the Field's wheel canvas repaints every frame, and every element
   above it carrying a backdrop-filter has its backdrop re-read and re-filtered
   on each of those frames. Measured on Gordon, the worst case profile, at
   1600x1000 in isolation: dark 60.5, snow 60.5, punch 60.6, flat 60.6, glass
   12.0, glass white 16.4. Seventy one elements carried one under glass.

   It is not the radius: 26 to 10 gave 12.0. Not the pseudo elements: removing
   the specular and the fringe gave 12.9. Not the count: 71 down to 5 gave 12.7,
   because the cost is the readback and that goes with area. Not layerisation:
   will-change, translateZ, contain and isolation on the canvas all landed
   between 11.6 and 12.1. Stopping the wheel repainting gave 56.7, which is the
   proof, and removing every backdrop gave 60.6.

   So the gate asserts the structural fact, which is deterministic and does not
   move with load: nothing over the Field carries a backdrop-filter in any
   lighting. The frame rate is kept as a loose backstop only. It is set at 30,
   well under the 60 floor, because this file keeps several pages open at once
   and a lighting measured in that company reads 36 where the same build reads
   60.1 alone. A tighter number here would be a gate reporting on the gate,
   which this project has already been caught by twice. */
{
 const pf=await browser.newPage({viewport:{width:1600,height:1000}});
 await pf.goto(FILE,{waitUntil:'load'});
 await pf.mouse.click(800,500);
 await booted(pf); await pf.waitForTimeout(700);
 await pf.evaluate(()=>{const i=PEOPLE.findIndex(x=>x.nm==='Gordon');loadP(i);});
 /* Lumen was missing from this list, so the seventh lighting shipped with
    neither its frame rate nor its backdrop count guarded. A hand written list
    of lightings goes stale the moment one is added, which is the same fault
    the count in gate 9 had. */
 for(const t of await pf.evaluate(()=>LIGHTINGS.map(x=>x[0]))){
  await pf.evaluate(t=>{setLighting(t);setTab(TAB.FIELD);},t);
  await pf.waitForTimeout(700);
  const m=await pf.evaluate(()=>{
   let n=0,worst='';
   document.querySelectorAll('*').forEach(e=>{
    const cs=getComputedStyle(e);
    if(cs.backdropFilter&&cs.backdropFilter!=='none'&&cs.display!=='none'
       &&e.getBoundingClientRect().width>0){n++;if(!worst)worst=e.className||e.tagName;}});
   return {n,worst,cls:document.body.className};});
  ok(m.n===0,'nothing over the Field carries a backdrop under '+t
    +', found '+m.n+(m.worst?' e.g. '+String(m.worst).slice(0,40):''));
  console.log('  '+t.padEnd(11)+'backdrops '+String(m.n).padStart(3));
 }
 /* THE BACKSTOP IS A RATIO NOW, NOT A FLOOR, because a floor measured the
    runner. Measured 2 October, this build, Gordon seeded to full sight as
    every page here is, on a shared four core machine. With the gate alone at
    top CPU priority the floor failed two whole runs of this file in three at
    load 7 to 10 (punch 23.4 and 26.7, glass 24.9) and passed every lighting
    at 38 to 53 at load 4 to 8. Under the other seats' load every lighting
    fell together, 3.0 to 4.3 at load 80. The build this gate was written on,
    4103efb, read 29.5 in dark on the same runner at load 11, so the floor
    could not tell the build it was calibrated on from today's: the number
    moved with the machine, not with the product.
    What this backstop is for is one lighting costing the Field what the
    others do not: glass at 12.0 against dark at 60.5, a fifth, glass white
    at 16.4, about a quarter. So each lighting is measured three times,
    interleaved so a burst of load lands on all of them alike, and its median
    is held to at least a third of the best lighting's median. The
    regression this was written for sat at 0.20 and 0.27 of the best; today's
    worst, glass, read 0.44 to 0.93 of the best across eight measurements, so
    a third is the middle of that gap and not a number picked to pass. Load
    cancels because it moves both sides: the single windows of the two
    loaded runs above read their worst lighting at 0.70 and 0.54 of their
    best, and at six times CPU throttling glass read 0.92 to 1.14 of dark.
    Checked against a build with a blur backdrop put back on the glass
    panes: glass read 8.3 against 43.9, 0.19, and it fails here. */
 {
  const fpsWin=()=>pf.evaluate(()=>new Promise(r=>{
   let n=0;const t0=performance.now();
   (function f(){n++;if(performance.now()-t0<1400)requestAnimationFrame(f);
    else r(+(n/((performance.now()-t0)/1000)).toFixed(1));})();}));
  const LT=await pf.evaluate(()=>LIGHTINGS.map(x=>x[0]));
  const runs={}; LT.forEach(t=>runs[t]=[]);
  for(let i=0;i<3;i++)for(const t of LT){
   await pf.evaluate(t=>{setLighting(t);setTab(TAB.FIELD);},t);
   await pf.waitForTimeout(500);
   runs[t].push(await fpsWin());}
  const med=a=>[...a].sort((x,y)=>x-y)[Math.floor(a.length/2)];
  const md={}; LT.forEach(t=>md[t]=med(runs[t]));
  const best=Math.max(...LT.map(t=>md[t]));
  LT.forEach(t=>{const ratio=best>0?md[t]/best:0;
   ok(md[t]>0&&ratio>=1/3,'and the Field animates under '+t+' at no less than a third of the best lighting, median '
    +md[t]+' fps against '+best+', '+ratio.toFixed(2));
   console.log('  '+t.padEnd(11)+'fps '+runs[t].join(' ').padEnd(16)+' median '+String(md[t]).padStart(5)
    +'   of best '+ratio.toFixed(2));});
 }
 /* and the lighting is still itself: the panes are still translucent panes */
 const look=await pf.evaluate(()=>{setLighting('glass');setTab(TAB.FIELD);
  const el=document.querySelector('.glass.top')||document.querySelector('.panel');
  const cs=getComputedStyle(el);
  return {bg:cs.backgroundColor,shadow:cs.boxShadow!=='none'};});
 ok(/rgba\([^)]*0?\.\d+\s*\)/.test(look.bg),
  'glass keeps a translucent ground on the Field, got '+look.bg);
 ok(look.shadow,'and keeps its shadow');
 await pf.close();
}

console.log('\n=== 14 -  the boot says how to get past it ===');
/* pointerdown and keydown have always cleared the boot. Nothing said so, so a
   person met a five second sheet with no visible end and no visible exit while
   the app underneath had been usable since 198ms. The gate asserts that the
   way out is legible well before the sequence ends, and that taking it works. */
{
 const pb=await browser.newPage({viewport:{width:1600,height:1000}});
 const t0=Date.now();
 await pb.goto(FILE,{waitUntil:'load'});
 /* RE-RULED 21 September: "the loading screen, at the very bottom there is
    some text that says press any so and so, get rid of that." The line is
    gone and the gesture stays, so this block asserts the gesture and the
    absence rather than the sentence. A row that asserted the copy would fail
    the day the copy was ruled out, which is exactly what happened here. */
 await pb.waitForTimeout(400);
 const line=await pb.evaluate(()=>document.querySelectorAll('.boot-skip').length);
 ok(line===0,'the boot sheet carries no instruction line, found '+line);
 await pb.mouse.click(800,500);
 let cleared=false;
 try{await pb.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:4000});
  cleared=true;}catch(e){}
 ok(cleared,'and a press still goes straight in, in '+(Date.now()-t0)+'ms');
 await pb.close();
}

/* ============================================================
   GATE 15. THE ALARM LAW.

   Ruled: "I have got 96 per cent flow accuracy and yet it is red. Red is a
   colour of danger. That is bad colouring."

   cr() reddens anything at or past ninety, which is correct for a charge and
   exactly backwards for every reading whose high end is the one a person is
   working toward. That had been a defect twice and was held by convention
   across nineteen call sites with nothing watching it, which is how it came
   back the second time.

   Two halves, because a gate that only forbids can be satisfied by breaking
   the mechanism. The first says no good end reading is ever in the alarm
   state. The second says the alarm still fires on a charge, so the first is
   passing because the rule is kept and not because the colour is dead.
   ============================================================ */
console.log('\n=== the alarm law ===');
{
 /* A LOADED PROFILE, because an empty one prints dashes and proves nothing.
    Diane is a real fixture and her readings straddle the threshold. */
 await page.evaluate(()=>{loadP(2);setTab(TAB.SUMMARY);render();});
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 /* the labels whose high end is the good end. Every one of them is a share, a
    proportion, a pass rate or a measure of how well read somebody is. */
 const GOOD=['accuracy','coherence','flow','integrity','identification',
   'share','replace','opposite','pass','open'];
 /* THE ALARM COLOUR IS THE LIGHTING'S OWN --alarm, read off the page, 18
    December. This compared against Dark's rgb(255,46,31) because every page
    opened in Dark. Snow is the default now (rule 149, LIGHT_HOME in
    ui/panels.js) and declares its own alarm, #D41200, so a fixed Dark value
    would let a Snow ring in the alarm colour pass the check above unseen and
    fail the live check below on a ring that is correctly red. */
 const ALARM=await page.evaluate(()=>{const d=document.createElement('i');d.style.color='var(--alarm)';
  document.body.appendChild(d);const c=getComputedStyle(d).color;d.remove();return c;});
 const bad=await page.evaluate(([G,A])=>{
  const out=[];
  document.querySelectorAll('.cr').forEach(e=>{
   const t=(e.getAttribute('title')||'').toLowerCase();
   if(!G.some(g=>t.indexOf(g)>=0))return;
   const arc=e.querySelector('.arc circle:last-child');
   const st=arc?getComputedStyle(arc).stroke:'';
   if(e.classList.contains('hot')||st===A)
    out.push(t.slice(0,44));});
  return out;},[GOOD,ALARM]);
 ok(bad.length===0,'no good end reading prints in the alarm colour, got '
   +JSON.stringify(bad.slice(0,4)));
 /* AND THE MECHANISM IS STILL LIVE. A ring built past the threshold with no
    hot decision has to redden, or the gate above is passing on a corpse.
    NAMED CHANGE, percent phase 2 slice 1, 17 October: a ring that prints a
    percent no longer takes the alarm at any fill (the default taken in
    DECISIONS.md, his to overrule: red on a percent reads as a failed mark).
    The ring built here prints no percent, a charge of 9.6 as a bare figure,
    so it is the case the alarm law still covers, and tests/pct.js holds the
    other half, that 96% draws its own colour. */
 const fires=await page.evaluate(()=>{
  const d=document.createElement('div');
  d.innerHTML=cr('Root',96,{size:'sm',label:'shadow weight',raw:'9.6'});
  document.body.appendChild(d);
  const e=d.querySelector('.cr');
  const arc=e.querySelector('.arc circle:last-child');
  const r={hot:e.classList.contains('hot'),stroke:getComputedStyle(arc).stroke};
  d.remove(); return r;});
 ok(fires.hot,'and a charge past ninety still reddens, so the rule is kept '
   +'rather than the colour removed');
 ok(fires.stroke===ALARM&&/^rgb\(\s*\d+,\s*\d+,\s*\d+\s*\)$/.test(ALARM),
   'and the alarm arc is the lighting\'s alarm colour '+ALARM+', got '+fires.stroke);
 /* THE TIER COLOURS ARE THE TIER'S, not the heaviest seat's. Ruled: "I do not
    like that it says I am 88 per cent embodied and the colour is not
    symbolic. We have got our ten tiers now, we should have colours that
    reflect those tiers." */
 /* RE-POINTED AGAIN, 27 November, off the plate's own ring and onto the Tier
    row of the profile sheet. The first pointing was the Summary's band
    (.s-pband b, struck 20 November), the second its plate's Coherence ring
    (struck 27 November with the plate, his words, DECISIONS.md "The Summary is
    who I am today and what Source AI is seeing"). The tier word still wears
    its colour somewhere a person reads it: profileSheet's Tier row
    (ui/panels.js), coloured TIERCOL[r.tier] on its own element. Same
    assertion, same colour, read where the mark still lives. */
 const tc=await page.evaluate(()=>{
  const r=compute();
  profileSheet();
  const row=[...document.querySelectorAll('#sheet-card .sh-row')].find(x=>x.firstChild&&x.firstChild.textContent==='Tier');
  const e=row&&row.querySelector('b');
  const out={tier:r.tier, want:TIERCOL[r.tier]||null, got:e?getComputedStyle(e).color:null};
  try{sheetShut();}catch(x){}
  return out;});
 ok(tc.want!==null,'every tier has a colour, missing for '+tc.tier);
 const hex2rgb=h=>'rgb('+[1,3,5].map(i=>parseInt(h.substr(i,2),16)).join(', ')+')';
 ok(tc.got===hex2rgb(tc.want),
   'and the Tier row of the profile sheet wears it, wanted '+hex2rgb(tc.want)+' got '+tc.got);
}

/* ============================================================
   GATE 16. ONE TOOLTIP.

   Ruled: "the tooltip design is inconsistent across the board." The audit
   found eight mechanisms doing the job of one, plus a ninth pattern that is
   not a tooltip and does a tooltip's job. Two of the eight were built panels
   and both are now retired into TIP.

   A count is not the assertion, because the count will change as the
   migration runs. What must stay true is that a carrier opens exactly one
   panel: the moment two mechanisms read the same attribute, a control grows a
   second tooltip, which is how this got to eight in the first place.
   ============================================================ */
console.log('\n=== one tooltip ===');
{
 await page.evaluate(()=>{loadP(2);setTab(TAB.SUMMARY);render();});
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 /* the retired panel is gone from the document and from the sheet. */
 const dead=await page.evaluate(()=>({
  railtip:!!document.getElementById('railtip'),
  css:[...document.styleSheets].some(sh=>{
   try{return [...sh.cssRules].some(r=>r.selectorText&&/\.railtip/.test(r.selectorText));}
   catch(e){return false;}})}));
 ok(!dead.railtip,'the retired rail panel is not in the document');
 ok(!dead.css,'and its rule is not in the sheet');
 /* one panel, and it is the one. Every carrier this product has is walked. */
 const one=await page.evaluate(async()=>{
  const cs=[...document.querySelectorAll('[data-tip],[data-tip-t]')]
   .filter(e=>e.getBoundingClientRect().width>0);
  if(!cs.length)return {none:true};
  let opened=0, panels=0, empty=0;
  for(const c of cs.slice(0,12)){
   TIP.show(c);
   await new Promise(r=>setTimeout(r,140));
   const on=[...document.querySelectorAll('.tip.on,.probe.on')];
   panels=Math.max(panels,on.length);
   const e=document.getElementById('tip');
   if(e&&e.classList.contains('on')){
    opened++;
    /* AND IT SAYS SOMETHING. The retired panel drew an empty bold and a rule
       with nothing above it on half its carriers, which is the defect a
       presence check would have passed. */
    if(!e.innerText.replace(/\s/g,''))empty++;}}
  TIP.hide();
  return {n:cs.length, tried:Math.min(12,cs.length), opened:opened,
   panels:panels, empty:empty};});
 ok(!one.none,'there are carriers to test');
 ok(one.opened===one.tried,
  'every carrier opens the tooltip, '+one.opened+' of '+one.tried);
 ok(one.panels<=1,'and never more than one panel at a time, saw '+one.panels);
 ok(one.empty===0,'and none of them opens empty, '+one.empty+' did');
}

/* ============================================================
   GATE 17. A SENTENCE IN A LABEL CLASS CARRIES PLAIN.

   head.html applies text-transform:capitalize to thirteen label classes, on
   the owner's ruling that a header takes a capital on every word. That ruling
   stands. What it does not cover is a whole statement that happens to be
   written in one of those classes, and that is invisible in the source: the
   strings are written in sentence case and correctly so, because the transform
   is what does the capitalising. It is only wrong on the screen.

   Measured before the fix, on three profiles across ten surfaces at both
   widths: 95 distinct strings in those classes and 42 of them were statements.
   The screen carried "Moral Integrity, 21 Of The 76 Laws, Each 0 To 10, None
   Shut", "Nothing Held, 15 Installed", "A Ten Is A Hundred Out Of A Hundred"
   and "The Statement Runs Nine Gates At Once".

   IT IS V13 IN THE VOICE SKILL, which names this defect, quotes the imprint
   row as its corpse, and ends "tests/design.js watches all caps; nothing
   watches title case on a value, so this one is yours to see." This is that
   watch. A value is never titled.

   THE RULE, which is the stylesheet's and is stated there in full. A label is
   a short name for a region: four words or fewer, and no comma with a word
   after it. Everything else is a sentence, takes plain, and stays in sentence
   case. A comma with a word after it is the sharpest of the two marks, because
   a comma means a second part and a name has one part, so "Imprints, 21" is a
   name with a count on it and stays a label while "Coherence, corrupt, 0 to
   100" is a statement and does not.

   THREE PROBE BUGS WERE WALKED INTO WHILE MEASURING THIS, and all three are
   answered by construction here rather than left as advice.

   1. textContent does not tell you what a capitalize rule renders. The render
      is simulated, and the simulation is checked against a case whose answer
      is known before any of its output is believed.
   2. The style is read off the element that owns the text, not off the
      container that matched. .ip-bh is a label and a value in one row and the
      value opts out on its em, so reading the container reported the fix as
      not landed.
   3. There is no visibility filter. A collapsed accordion reports zero height,
      and filtering on it reported that .sp-hd and .lbl did not exist at all. A
      string in a capitalize class is wrong whether or not the section holding
      it happens to be open.

   WHAT THIS DOES NOT REACH, named rather than left to be discovered. It walks
   surfaces, so it sees the centre column, both rails and anything else in the
   document at the time. A drill renders into #rdrill on a click and a help
   sheet into its own host, so neither is swept unless one is open. On the day
   this gate was written a static scan of the source found 24 literals in that
   markup that read as sentences: twenty in drills.js, two in panels.js, one in
   record.js and one in knowledge.js, which is the surface another seat is
   rebuilding. Extending the walk to open every drill is the next step and it
   is a bigger copy pass than this one was.
   ============================================================ */
console.log('\n=== a sentence in a label class carries plain ===');
{
 /* THE CLASS LIST IS READ OFF THE SHEET, never typed here. A list typed into a
    gate is the defect this repository has now been bitten by nine times, and
    this one would go stale the first time a class joined the rule. */
 const SEL=await page.evaluate(()=>{
  let s=null;
  [...document.styleSheets].forEach(sh=>{try{[...sh.cssRules].forEach(r=>{
   if(r.style&&r.style.textTransform==='capitalize'&&r.selectorText
     &&!/\.plain/.test(r.selectorText))s=r.selectorText;});}catch(e){}});
  return s;});
 ok(!!SEL&&/\.pm-eye/.test(SEL),'the capitalize rule is in the sheet, got '+SEL);
 const WALK=function(a){
  const SEL=typeof a==='string'?a:a.sel;
  /* THE ROOT, because a drill renders into one host and walking the whole
     document again for each of several hundred of them is the same work done
     five hundred times. A drill sweep passes #rdrill and reads only that. */
  const ROOT=(typeof a==='object'&&a.root&&document.querySelector(a.root))||document;
  const cap=s=>s.replace(/(^|[\s(‘'"\/-])([a-z])/g,(m,a,b)=>a+b.toUpperCase());
  /* checked against a known answer. If this is wrong nothing below it means
     anything, which is the lesson the repo already carries about tools. */
  const selfok=cap('this is accuracy, not judgment')==='This Is Accuracy, Not Judgment'
   &&cap('CQ and the field')==='CQ And The Field';
  const out=[];
  ROOT.querySelectorAll(SEL).forEach(e=>{
   const cells=[];
   const walk=n=>{n.childNodes.forEach(c=>{
    if(c.nodeType===3){const t=c.nodeValue.replace(/\s+/g,' ').trim();if(t)cells.push([t,n]);}
    else if(c.nodeType===1)walk(c);});};
   walk(e);
   const cls=[...e.classList].filter(c=>SEL.indexOf('.'+c)>=0).join('.')||e.className;
   /* THE HOST ID, because the sweep is document wide and a hidden surface keeps
      its markup. Reporting the tab that happened to be open named the wrong
      surface: a games string was reported against energetics. The id of the
      nearest host is what a person needs to go and find the string. */
   const host=(e.closest('[id]')||{}).id||'';
   cells.forEach(pair=>{const st=getComputedStyle(pair[1]);
    if(st.textTransform!=='capitalize')return;
    out.push({cls:cls,src:pair[0],render:cap(pair[0]),host:host});});});
  return {selfok:selfok,rows:out};};
 /* four words or fewer and no comma with a word after it, which is the rule
    the stylesheet states. A full stop with a sentence after it counts too: the
    paragraph this gate was written for began its second sentence lowercase. */
 const isSentence=s=>{const t=s.trim();
  return /[,;:]\s*\S*[A-Za-z]/.test(t)||/[.!?]\s+\S/.test(t)||t.split(/\s+/).length>4;};
 const TABS=await page.evaluate(()=>{
  const a=TABDEF.map(t=>[t.nm.toLowerCase(),t.k]);
  Object.keys(TABEXTRA).forEach(k=>a.push([TABEXTRA[k].nm.toLowerCase(),TABEXTRA[k].k]));
  return a;});
 /* THREE PROFILES, AND THE HEAVY ONE IS FOUND RATHER THAN TYPED. A test that
    said loadP(8) and meant the heaviest person in a roster that then grew is
    on this repository's list of numbers that went stale, so the heaviest is
    asked for at run time. More load means more strings, and a string that only
    renders on a full field is exactly the one nobody looks at. */
 const HEAVY=await page.evaluate(()=>{
  let best=0,bi=0;
  PEOPLE.forEach((p,i)=>{const n=((p.story&&p.story.entries)||[]).length
    +Object.keys(p.charge||{}).length;
   if(n>best){best=n;bi=i;}});
  return bi;});
 const seen=new Map(); let selfok=true, n=0;
 let drills=0, drillErr=[], drillNames=[], drillRan={};
 for(const [w,h] of [[1600,1000],[390,844]]){
  await page.setViewportSize({width:w,height:h});
  for(const who of ['blank',0,HEAVY]){
   if(who!=='blank')await page.evaluate(i=>loadP(i),who);
   for(const [nm,t] of TABS){
    await page.evaluate(k=>setTab(k),t);
    await page.waitForTimeout(140);
    const r=await page.evaluate(WALK,SEL);
    if(!r.selfok)selfok=false;
    r.rows.forEach(x=>{n++;
     if(isSentence(x.src)&&!seen.has(x.cls+'|'+x.src))
      seen.set(x.cls+'|'+x.src,{...x,where:'#'+(x.host||'?')+' at '+w});});}
   /* ============================================================
      AND EVERY DRILL, OPENED.

      The walk above sees what a surface renders. A drill renders into
      #rdrill on a click and nothing on any surface opens one, so until this
      block landed the sweep could not reach a single string inside one. A
      static scan of the source counted 24 literals in that markup reading as
      sentences, twenty of them in drills.js, and the rule this gate enforces
      could not touch any of them. A rule that cannot reach a string is not a
      rule there.

      THE OPENERS ARE DISCOVERED, NEVER TYPED. Every global named runSomething
      Drill, Pair or Year is found at run time and wrapped, so opening one
      through another one counts. The wisdom school has a single dispatcher
      over every row it holds, which is most of them, and the rest are opened
      from the live data tables. The gate then asserts that every discovered
      opener ran at least once: a drill added tomorrow fails this until
      somebody teaches the sweep how to open it, which is the only way a
      reach gate does not go stale. Three counts typed into gates in this
      repository have already gone stale exactly that way.

      It runs once per width on each profile, inside one evaluate, because a
      drill renders synchronously and a round trip per drill is four hundred
      round trips.
      ============================================================ */
   const dr=await page.evaluate(([src,SEL])=>{
    /* the same walker the surfaces are read with, handed to the page so the
       harvest can happen inside one round trip per profile instead of one per
       drill. Two harvesters would be two things that can disagree. */
    const W=(0,eval)('('+src+')');
    const rows=[];
    const grab=()=>{const r=W({sel:SEL,root:'#rdrill'});
     if(r&&r.rows)r.rows.forEach(x=>rows.push(x));};
    const NAMES=Object.keys(window)
     .filter(k=>/^run[A-Z]\w*(?:Drill|Pair|Year)$/.test(k)
              &&typeof window[k]==='function').sort();
    const ran={}, err=[];
    const real={}; let keep=null;
    NAMES.forEach(k=>{real[k]=window[k];
     window[k]=function(){ran[k]=(ran[k]||0)+1;return real[k].apply(this,arguments);};});
    const fire=(k,args)=>{try{window[k].apply(null,args); grab();}
     catch(e){err.push(k+': '+String(e&&e.message).slice(0,90));}};
    try{
     /* the wisdom school, one dispatcher, every row of every family */
     if(typeof kbRows==='function'&&typeof kbOpen==='function'
        &&typeof KB_SECS!=='undefined')
      KB_SECS.concat([['gloss','']]).forEach(sec=>{
       let kr=[]; try{kr=kbRows(sec[0])||[];}catch(e){err.push('kbRows '+sec[0]);}
       kr.forEach(x=>{try{kbOpen(x); grab();}catch(e){
        err.push('kbOpen '+sec[0]+': '+String(e&&e.message).slice(0,70));}});});
     const r=(typeof compute==='function')?compute():{};
     /* everything the dispatcher does not reach, from the live tables */
     [['runCoreDrill',[[]]],['runXYZDrill',[[]]],['runFlowDrill',[[]]],
      ['runBalDrill',[[]]],['runRecogniseDrill',[[]]],['runAvatarDrill',[[]]],
      ['runPurposeDrill',[[]]],['runAgeDrill',[[]]],['runCompassDrill',[[]]],
      ['runAccDrill',[[]]],
      ['runQDrill',[['cq'],['dq'],['sq'],['pole'],['xyz'],['flow']]],
      ['runPoleDrill',[['up'],['dn']]]
     ].forEach(p=>p[1].forEach(a=>fire(p[0],a)));
     if(typeof MIRROR!=='undefined')MIRROR.forEach(m=>{
      fire('runTeacherDrill',[m,'up']); fire('runTeacherDrill',[m,'dn']);
      fire('runMirrorDrill',[m.k]);});
     /* round KQ: the five paths, each with its ritual toward it */
     if(typeof PATHS!=='undefined')PATHS.forEach(p=>fire('runPathDrill',[p]));
     if(typeof CIRCLES!=='undefined')CIRCLES.forEach(c=>fire('runCircleDrill',[c.c]));
     if(typeof AGES!=='undefined')AGES.forEach(x=>fire('runAgeYear',[x.a]));
     if(typeof NUM_LABEL!=='undefined')Object.keys(NUM_LABEL)
      .forEach(k=>fire('runNumDrill',[k]));
     if(typeof CHILD!=='undefined')CHILD.forEach(c=>fire('runFetterDrill',[c]));
     if(typeof DOMAINS!=='undefined'&&typeof CHILD!=='undefined'){
      DOMAINS.forEach((d,i)=>fire('runCellDrill',[i,0]));
      CHILD.forEach((c,j)=>fire('runCellDrill',[0,j]));}
     [].concat(r.sups||[],r.hys||[],r.cxs||[],r.sabs||[])
      .forEach(o=>fire('runDrill',[o]));
     /* BODY'S TWO READINGS, which were printed in its shelf until Body
        started answering in the drill and so were never swept at all. Every
        seat by its key and every pain region by its key, off the two tables
        they are keyed by, so a seat or a region added later is opened too. */
     if(typeof FLOWSEAT!=='undefined')FLOWSEAT.forEach(x=>fire('runSeatFlowDrill',[x.k]));
     if(typeof PAINREG!=='undefined')PAINREG.forEach(x=>fire('runPainDrill',[x.k]));
     /* one atom: a node and the entry that put charge on it */
     if(typeof atomIndex==='function'&&typeof BY!=='undefined'){
      const ai=atomIndex()||{};
      Object.keys(ai).slice(0,4).forEach(i=>{
       if(BY[i]&&ai[i]&&ai[i][0])fire('runAtomDrill',[BY[i],ai[i][0]]);});}
     /* the spread rows are doors on a rendered surface, so the arguments are
        read off the doors rather than invented */
     document.querySelectorAll('[data-sp]').forEach(b=>fire('runSpDrill',
      [b.getAttribute('data-sp'),b.getAttribute('data-spv')]));
     /* ============================================================
        AND THREE DRILLS HAVE NO DOOR IN THE ROSTER AT ALL.

        An atom is one story entry landing on one address, and an avatar pair
        is two sentences a person writes about themselves. Measured: every
        reference profile carries zero story entries and zero avatar pairs, so
        runAtomDrill and runAvPair cannot be reached from any of them however
        many surfaces are walked. Their copy is therefore the least read copy
        in the product, which is the opposite of what a sweep should skip.

        So one of each is written, the drills are opened, and what was there
        is put back in the finally below. The seeded sentence is one of the
        funnel's own items rather than invented prose.
        ============================================================ */
     if(typeof CURP!=='undefined'&&CURP){
      keep={story:CURP.story,avatar:CURP.avatar};
      /* THE SEEDED SENTENCE HAS TO LAND SOMEWHERE, and the first one tried
         did not: a sentence about a tight chest and a yes parsed to zero
         imprints, so the atom drill still could not be opened and the gate
         reported it as unreachable. The sentence is checked below rather than
         assumed, which is the rule this repository carries about tools. */
      CURP.story={entries:[{t:Date.now(),
       text:'I am afraid of running out of money and it sits in my gut.'}]};
      CURP.avatar={built:true,at:Date.now(),reviewedAt:null,
       pairs:[{be:'steady under load',notbe:'I snap at the people nearest me '
        +'when I am tired and afraid'}]};
      if(typeof atomIndex==='function'&&typeof BY!=='undefined'){
       const ai=atomIndex()||{};
       if(!Object.keys(ai).length)err.push('the seeded story parsed to no '
        +'imprints, so the atom drill has nothing to open on');
       Object.keys(ai).slice(0,4).forEach(i=>{
        if(BY[i]&&ai[i]&&ai[i][0])fire('runAtomDrill',[BY[i],ai[i][0]]);});}
     }
     /* the avatar pairs only exist once the avatar drill has drawn them */
     fire('runAvatarDrill',[]);
     [...document.querySelectorAll('[data-avp]')].forEach(b=>
      fire('runAvPair',[+b.getAttribute('data-avp')]));
     /* the three home poles (Akhenaten, Zoroaster, Confucius), round RB:
        each opens the same behaviour panel every teacher opens, found by
        key through compassPoleOf, never by place on the figure. */
     if(typeof compassPoleOf==='function')['SA','TU','NA'].forEach(k=>
      fire('runHomePoleDrill',[compassPoleOf(k)]));
    }finally{NAMES.forEach(k=>{window[k]=real[k];});
     if(keep&&typeof CURP!=='undefined'&&CURP){
      CURP.story=keep.story; CURP.avatar=keep.avatar;}}
    return {names:NAMES,ran:ran,err:err,rows:rows};},[WALK.toString(),SEL]);
   drillErr=drillErr.concat(dr.err);
   drillNames=dr.names;
   drillRan=Object.assign(drillRan,dr.ran);
   drills+=Object.keys(dr.ran).reduce((a,k)=>a+dr.ran[k],0);
   dr.rows.forEach(x=>{n++;
    if(isSentence(x.src)&&!seen.has(x.cls+'|'+x.src))
     seen.set(x.cls+'|'+x.src,{...x,where:'#rdrill at '+w});});
   await page.evaluate(()=>{if(typeof rdClose==='function')rdClose();}).catch(()=>{});
  }}
 await page.setViewportSize({width:1600,height:1000});
 ok(selfok,'the capitalize simulation renders a known case correctly');
 ok(n>0,'there are strings in the label classes to test, saw '+n);
 const bad=[...seen.values()];
 bad.forEach(b=>console.log('  SENTENCE WITHOUT plain  ['+b.cls+'] in '+b.where
   +'\n     wrote     '+b.src+'\n     renders   '+b.render));
 ok(bad.length===0,bad.length+' sentence'+(bad.length===1?'':'s')
   +' in a capitalize class without plain: '
   +bad.map(b=>'['+b.cls+'] '+b.src).slice(0,4).join(' | '));
 /* AND THE REACH IS ASSERTED, not assumed. A drill the sweep cannot open is a
    drill whose copy nothing reads, so an opener that never ran fails here by
    name rather than quietly shrinking what this gate covers. */
 const missed=drillNames.filter(k=>!drillRan[k]);
 ok(drillNames.length>0,'the drill openers are discoverable, found '+drillNames.length);
 ok(missed.length===0,'every drill opener was opened, '+missed.length
   +' were not'+(missed.length?': '+missed.join(', '):''));
 ok(drillErr.length===0,drillErr.length+' drill'+(drillErr.length===1?'':'s')
   +' threw while opening'+(drillErr.length?': '+drillErr.slice(0,4).join(' | '):''));
 console.log('  '+n+' strings walked, '+bad.length+' sentence'
   +(bad.length===1?'':'s')+' without plain');
 console.log('  '+drills+' drills opened across '+drillNames.length+' openers');
}

console.log('\n=== the child treatment holds on every lighting LIGHTINGS names ===');
/* WHAT THIS SCORES, AND WHY IT IS NOT THE THING GATE 9 REFUSES TO SCORE.

   Gate 9 says in its own words that it does not score contrast per lighting,
   because a ground built out of color-mix defeated both probes that tried:
   one knew only rgb() and read null, the other read back oklab off a canvas.
   Both of those were trying to score a whole surface against its ground.

   This scores one thing: a treatment against its own control. The child pill
   and a plain pill in the SAME seat on the SAME ground, so the palette and
   the lighting cancel and what is left is the treatment. It composites the
   alpha itself rather than trusting a token, and it parses the one form that
   beat the earlier probe: a computed color-mix comes back as
   color(srgb 0.83 0.32 0.29 / 0.58), which is 0 to 1 and not 0 to 255. A
   probe of mine read those floats as bytes and reported every seat on every
   lighting as the same number to two decimals, which is the tell, because
   seven colours cannot produce one number.

   Two things are asserted and neither is a number typed in here. The child
   pill is further from its ground than the plain pill is, on every lighting,
   which is what intensity means. And it moves in the direction the ground
   dictates: darker on the paper lightings, lighter on the dark ones, which is
   the owner's ruling and which one rule in the sheet produces because every
   seat colour is darker than paper and lighter than every dark ground. */
{
 const kd=await browser.newPage({viewport:{width:1600,height:1000}});
 await kd.goto(FILE,{waitUntil:'load'}); await booted(kd); await kd.waitForTimeout(900);
 const lit=await kd.evaluate(async()=>{
  const rgb=s=>{const v=(s.match(/[\d.]+/g)||[0,0,0]).map(Number);
   const a=/^color\(/.test(s.trim())?v.slice(0,3).map(x=>x*255):v.slice(0,3);
   return {c:a, a:(v.length>3?v[3]:1)};};
  const lum=c=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};
   return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2]);};
  /* the ground behind an element: every ancestor's background laid over the
     one beneath it, root first. That is what the browser paints it over.

     IT TOOK THE FIRST OPAQUE ANCESTOR, AND THAT LIED ON GLASS. Every rail
     panel is translucent: glasswhite paints the right rail white at 0.62 over
     a blurred canvas. Skipping it measured the imprints' located names, which
     moved into the right rail in round GO, against the body's grey, rgb 198,
     and failed Crown at 1.79 to 1. Measured in real pixels on the same build
     the ground is rgb 247 246 244 and every seat's name holds 9.89 to 10.86.
     Checked against the known good case first: on the stage, where the
     ground is opaque, both methods read Crown at 10.40. Compositing still
     leaves the blurred canvas out, so it errs toward a darker ground on paper,
     which is the conservative side for dark text. */
  const groundOf=e=>{const chain=[];let n=e.parentElement;
   while(n){chain.unshift(n);n=n.parentElement;}
   let g=[0,0,0];
   chain.forEach(x=>{const p=rgb(getComputedStyle(x).backgroundColor);
    g=p.c.map((v,i)=>v*p.a+g[i]*(1-p.a));});
   return g;};
  const over=(e,g)=>{const f=rgb(getComputedStyle(e).backgroundColor);
   return f.c.map((v,i)=>v*f.a+g[i]*(1-f.a));};
  const out=[];
  for(const L of LIGHTINGS.map(x=>x[0])){
   setLighting(L);
   let gi=0; for(let i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm==='Gordon')gi=i;
   /* the bank, #imp, is the Imprints page's since 27 November */
   loadP(gi); setTab(TAB.IMPRINTS); render();
   await new Promise(r=>setTimeout(r,220));
   /* READ ONCE THE LIGHTING HAS ARRIVED. The body's background transitions
      between lightings, measured at 208 on its way to 232 on glasswhite 220ms
      after the switch. Behind the opaque stage that never showed. Behind the
      rail, which is translucent and is where the imprints live since GO, it
      showed as a ground half way between two lightings. So the read waits for
      the body to hold one colour across 120ms, with a ceiling.

      AND HOLDING ONE COLOUR FOR 120ms IS NOT ARRIVING, WHEN A FRAME TAKES
      LONGER THAN THAT. The transition only advances when a frame is drawn,
      and in this Chromium, which has no GPU, a frame under the Glass
      lightings can take 380ms. Two reads came back equal half way: on HEAD
      406c272 Glass read alpha 0.582 against its settled 0.55 and passed on
      margin, and with the Story's canvas on screen Glass white read 0.867
      and scored the pills over a half dark ground. So it waits for the body's
      own transitions to have ended, which is the fact the old test stood in
      for, and keeps the colour read after it with the same ceiling. */
   for(const t0=performance.now();document.body.getAnimations().length&&performance.now()-t0<3000;)
    await new Promise(r=>setTimeout(r,60));
   for(let i=0,was='';i<25;i++){const now=getComputedStyle(document.body).backgroundColor;
    if(now===was)break; was=now; await new Promise(r=>setTimeout(r,120));}
   const kid=document.querySelector('#imp .ip.kid');
   if(!kid){out.push({L,err:'no child pill'});continue;}
   const seat=(kid.getAttribute('style')||'').match(/--c:([^;]+)/)[1];
   const plain=[...document.querySelectorAll('#imp .ip')].filter(e=>
    !e.classList.contains('kid')&&!e.classList.contains('ghost')
    &&!e.classList.contains('inst')&&!e.classList.contains('hot')
    &&(e.getAttribute('style')||'').indexOf('--c:'+seat)>=0)[0];
   if(!plain){out.push({L,err:'no plain pill in the same seat to compare with'});continue;}
   const g=groundOf(kid), k=over(kid,g), p=over(plain,g);
   /* and the name in the located rows, on every seat rather than on the
      seats this one profile happens to light. Solar is the lightest colour
      in the palette and is the worst case on paper, and Gordon does not
      light it, so the seats are probed rather than sampled. */
   const probe=document.createElement('div');
   probe.innerHTML=BANDS.map(b=>'<div class="ip-kr" style="--c:'+seatCol(b)
    +'"><span class="ip-kn">'+b+'</span><span class="ip-ka">x</span><b>1.0</b></div>').join('');
   document.getElementById('imp').appendChild(probe);
   let worst=99, worstAt='';
   [...probe.querySelectorAll('.ip-kn')].forEach(n=>{
    const gg=groundOf(n), t=rgb(getComputedStyle(n).color).c;
    const A=lum(t), B=lum(gg);
    const r=(Math.max(A,B)+0.05)/(Math.min(A,B)+0.05);
    if(r<worst){worst=r; worstAt=n.textContent;}});
   probe.remove();
   out.push({L, seat:seat.trim(), n:document.querySelectorAll('#imp .ip.kid').length,
    lk:lum(k), lp:lum(p), lg:lum(g), name:worst, nameAt:worstAt});}
  return out;});
 const paper=[];
 lit.forEach(r=>{
  if(r.err){ok(false,r.L+': '+r.err);return;}
  ok(r.n>0,r.L+': the panel marks at least one child pattern, got '+r.n);
  const dk=Math.abs(r.lk-r.lg), dp=Math.abs(r.lp-r.lg);
  ok(dk>dp,r.L+': the child pill stands further off its ground than a plain one, '
   +dk.toFixed(3)+' against '+dp.toFixed(3));
  const light=r.lg>0.5;
  const moved=light?(r.lk<r.lp):(r.lk>r.lp);
  ok(moved,r.L+': on a '+(light?'paper':'dark')+' ground the treatment goes '
   +(light?'darker':'lighter')+', and it goes '+(r.lk<r.lp?'darker':'lighter'));
  /* the located rows are text and take the text floor, not the graphic one */
  ok(r.name>=4.5,r.L+': the located name holds 4.5 to 1 on every seat, worst is '
   +r.nameAt+' at '+r.name.toFixed(2));
  if(light)paper.push(r.L);
  const ratio=(a,b)=>((Math.max(a,b)+0.05)/(Math.min(a,b)+0.05));
  console.log('  '+r.L.padEnd(11)+(light?'paper':'dark ')
   +'  child:plain '+ratio(r.lk,r.lp).toFixed(2)
   +'  child:ground '+ratio(r.lk,r.lg).toFixed(2)
   +'  name '+r.name.toFixed(2)
   +'  '+(r.lk<r.lp?'darker':'lighter'));});
 ok(paper.length>0&&paper.length<lit.length,
  'the run covers both kinds of ground, '+paper.length+' paper of '+lit.length);
 await kd.close();
}

console.log('\n=== a figure is legible against the ground it is printed on ===');
/* WHAT THIS SCORES, AND HOW IT DIFFERS FROM THE TWO PROBES THAT FAILED.

   Gate 9 refuses to score contrast per lighting, and it is right to: a ground
   built out of color-mix defeated a probe that knew only rgb() and a canvas
   readback that met oklab. The block above scores a treatment against its own
   control so the palette cancels. This one scores something narrower and
   absolute: a figure against the ground the browser actually paints it over,
   which needs no token and no screenshot, only every see through layer between
   the figure and the first opaque ancestor, composited in order.

   THE LAYER THAT WAS SKIPPED IS THE WHOLE LESSON. A first probe of mine
   composited the nearest background and read 3.93 on a hot chip where the
   screen shows 3.28. A hot chip paints alarm soft on the chip and again on the
   pill inside it, so one of the two layers was missing, and a number a probe
   cannot stand behind is worse than no number. It walks the whole stack now and
   it was checked against a known case first: the plain chip's worst seat, read
   by hand off the same build, agrees.

   TWO FIGURES, MEASURED BECAUSE BOTH FAILED.

   The ring chip's value took var(--c) over a ground of that same colour at 17
   per cent, which is one hue two steps apart in lightness. Worst of the thirty
   plain chips on the Field with Gordon loaded: 2.77 to 1 at 11.5 pixels on the
   root seat, against a text floor of 4.5, and root carries the malignant end,
   the shadow weight and will. The six hot chips were worse at 3.28, so the
   number that means something is wrong was the least readable on the surface.

   The orientation dial's two end figures printed ink at .86 with the fill
   reaching under them. The fill grows from the centre, so a benign lean travels
   right into the right hand figure and a malignant lean travels left into the
   left hand one: 12.48 over the bare trough, 5.48 over the malignant fill and
   3.12 over the benign one, which is the lightest colour in the palette. It
   failed on exactly the leans that matter.

   The floor is the text floor, 4.5 to 1, because all three are text. */
{
 const fg=await browser.newPage({viewport:{width:1600,height:1000}});
 await fg.goto(FILE,{waitUntil:'load'}); await booted(fg); await fg.waitForTimeout(900);
 const seen=await fg.evaluate(async()=>{
  const rgb=s=>{const v=(String(s).match(/[\d.]+/g)||[0,0,0]).map(Number);
   const a=/^color\(/.test(String(s).trim())?v.slice(0,3).map(x=>x*255):v.slice(0,3);
   return {c:a, a:(v.length>3?v[3]:1)};};
  const lum=c=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};
   return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2]);};
  const comp=(fgc,a,bg)=>fgc.map((v,i)=>v*a+bg[i]*(1-a));
  const ratio=(a,b)=>(Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
  /* EVERY see through layer, in order, not the nearest one. */
  const painted=e=>{const stack=[]; let n=e;
   while(n){const p=rgb(getComputedStyle(n).backgroundColor);
    if(p.a>=0.999){stack.push(p.c);break;}
    if(p.a>0.001)stack.push(p);
    n=n.parentElement;}
   let out=stack.pop(); if(!Array.isArray(out))out=[0,0,0];
   while(stack.length){const l=stack.pop(); out=comp(l.c,l.a,out);}
   return out;};
  const inkOn=(e,g)=>comp(rgb(getComputedStyle(e).color).c,
   parseFloat(getComputedStyle(e).opacity||'1'),g);
  setTab(TAB.FIELD);
  let gi=0; for(let i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm==='Gordon')gi=i;
  loadP(gi); render();
  await new Promise(r=>setTimeout(r,300));
  const chip={plain:{r:99,n:0},hot:{r:99,n:0}};
  /* NAMED CHANGE, percent phase 2 slice 1, 17 October: no ring that prints a
     percent is hot any more (DECISIONS.md, the default taken), and every ring
     on the Field prints one, so Gordon's Field has no hot chip left to
     measure. The alarm survives on a ring that prints no percent, so one is
     put beside the first chip, on the same ground, and measured there. */
  let probe=null;
  if(!document.querySelector('.cr.hot')){const c0=document.querySelector('.cr');
   if(c0){c0.insertAdjacentHTML('afterend',cr('Root',96,{size:'sm',raw:'9.6',label:'probe'}));probe=c0.nextElementSibling;}}
  [...document.querySelectorAll('.cr')].forEach(c=>{
   const v=c.querySelector('.v'); if(!v)return;
   const g=painted(v), r=+ratio(lum(inkOn(v,g)),lum(g)).toFixed(2);
   const k=c.classList.contains('hot')?'hot':'plain';
   chip[k].n++;
   if(r<chip[k].r){chip[k].r=r;
    chip[k].seat=((c.getAttribute('style')||'').match(/--c:\s*([^;]+)/)||[,'?'])[1].trim();
    chip[k].px=+parseFloat(getComputedStyle(v).fontSize).toFixed(1);
    chip[k].txt=v.textContent.trim();}});
  if(probe)probe.remove();
  /* THE PAIR BARS' FIGURES. NAMED CHANGE, 30 October: r1 "the level" from
     mockups/dual-readings replaced round RB's bar, so a pair prints one
     figure, over the centre line, in the leaning side's colour, on the bare
     panel and never over a fill. Which side that is depends on the person,
     so the figure is measured in each pole's colour in turn: whichever way
     anybody leans, it is one of those two. Six measurements, as before, two
     a pair. The first r1 build printed it in the pole's colour itself, and
     the root red, the shadow side of coherence and the malignant side of
     orientation, measured 4.14 to 1 on the panel at 15px, read off this
     check on 30 October. */
  const dial=[];
  document.querySelectorAll('#fdock .rb2').forEach(pr=>{
   const v=pr.querySelector('.rb2-v'); if(!v)return;
   const base=painted(v), was=pr.style.getPropertyValue('--sc');
   ['l','r'].forEach(side=>{
    pr.style.setProperty('--sc','var(--'+side+'c)');
    const r=ratio(lum(inkOn(v,base)),lum(base));
    dial.push({lean:pr.getAttribute('data-pair')+':'+side, covered:false, pilled:false,
     px:+parseFloat(getComputedStyle(v).fontSize).toFixed(1), r:+r.toFixed(2)});});
   pr.style.setProperty('--sc',was);});
  return {chip, dial};});
 const FLOOR=4.5;
 ok(seen.chip.plain.n>0,'the Field draws ring chips to measure, got '+seen.chip.plain.n);
 ok(seen.chip.hot.n>0,'and some of them are hot, got '+seen.chip.hot.n);
 ok(seen.chip.plain.r>=FLOOR,'the worst plain chip figure holds '+FLOOR+' to 1, got '
  +seen.chip.plain.r+' on '+seen.chip.plain.seat+' at '+seen.chip.plain.px+'px');
 ok(seen.chip.hot.r>=FLOOR,'and so does the worst hot one, which used to be the '
  +'worst of all, got '+seen.chip.hot.r+' on '+seen.chip.hot.seat
  +' at '+seen.chip.hot.px+'px');
 console.log('  chip plain '+seen.chip.plain.r.toFixed(2)+'  worst of '
  +seen.chip.plain.n+' on '+seen.chip.plain.seat);
 console.log('  chip hot   '+seen.chip.hot.r.toFixed(2)+'  worst of '
  +seen.chip.hot.n+' on '+seen.chip.hot.seat);
 /* 2 December Field layout: Action is six rbOrb tiles, not a fourth rb2.
    Keep the exact remaining pair identities and both pole measurements;
    railmenu separately holds the six Action tiles, their figures and doors. */
 const expectedDial=['bal:l','bal:r','coh:l','coh:r','lean:l','lean:r'];
 const pairTotal=(await fg.evaluate(()=>document.querySelectorAll('#fdock .rb2').length))*2;
 ok(seen.dial.length===pairTotal&&JSON.stringify(seen.dial.map(d=>d.lean).sort())===JSON.stringify(expectedDial),
  'the three Field pairs each have a figure measured in both pole colours: '+JSON.stringify(seen.dial.map(d=>d.lean)));
 seen.dial.forEach(d=>{
  ok(d.r>=FLOOR,'the '+d.lean+' figure holds '+FLOOR+' to 1 on the panel when that side is the one leaned to, '
   +d.r+' at '+d.px+'px');
  console.log('  pair '+d.lean.padEnd(10)+d.r.toFixed(2)+'  in that side\'s colour, on the panel');});
 await fg.close();
}

console.log('\n=== the release runs to its end in silence, and says what it speaks ===');
/* ASKED FOR BY NAME IN DESIGN-release.md SECTION 7: "Add a gate that asserts
   the flow renders and completes with sound off, because silence is the
   default and the default is the case that must never break." The voice opens
   on since TASKS RF10, so silence is now a choice a person makes, and it is
   still the case that must never break: every fact the voice states is on the
   screen, so a run with the voice off has to be complete without it.

   Driven through the real button, Run release, and walked by the product's own
   walker to the last line of the cooldown, at the full dose. Nothing is set by
   hand but the clock: the walker's own four timing constants are shrunk, so a
   run that takes twenty minutes at speaking pace takes seconds here and every
   step still goes through relStep, relAdvance and relCoolDown in order. The
   dose is read off the engine, LINES_PER_CH, and never typed here. */
{
 const rp=await browser.newPage({viewport:{width:1600,height:1000}});
 const rerr=[]; rp.on('pageerror',e=>rerr.push(e.message));
 await rp.goto(FILE,{waitUntil:'load'}); await booted(rp);
 const walk=async(voice,dose)=>rp.evaluate(async a=>{
  REL_WORD_S=0.0004; REL_GAP_S=0.001; REL_HEAD_S=0; REL_FRAME_S=0;
  if(!window.__relSeen){
   const orig=relRender;
   window.relRender=function(){ orig();
    const el=document.querySelector('#rel .rel-line')||document.querySelector('#rel .rel-speak');
    const k=[RUN.phase,RUN.idx,RUN.pass,RUN.line,RUN.cool].join('/');
    const S0=window.__relSeen, last=S0[S0.length-1];
    if(!last||last.k!==k)S0.push({k:k,ph:RUN.phase,idx:RUN.idx,pass:RUN.pass,cool:RUN.cool,
     key:(RUN.plan||[])[RUN.idx]||'',text:el?el.textContent:'',
     eye:(document.querySelector('#rel .pm-eye')||{}).textContent||''});};}
  window.__relSeen=[];
  const spoken=[];
  /* the studio voice stood in for, at its seam: a line could be spoken, and
     it ends a moment after it starts. There is no other voice to stand in for. */
  window.relVoiceCan=function(){ return true; };
  window.speakStudio=function(t,rate,style,onend){
   spoken.push(t); setTimeout(function(){ if(onend)onend(1); },1); return true;};
  loadP(0);
  CHARGES.forEach(c=>{S.charge[c]=7;});
  CURP.ui.voice=a.voice; CURP.ui.tone=false;
  const ids=compute().carrying.slice(0,1).map(n=>n.i);
  relPick(ids);
  if(a.dose){const d=document.getElementById('reldose');
   d.value=String(a.dose); d.dispatchEvent(new Event('change'));}
  const before=(CURP.meter.unique||[]).length, plan=RUN.plan.slice(), dose=RUN.dose;
  const setup=(document.getElementById('rel').textContent||'').replace(/\s+/g,' ');
  const go=document.getElementById('relgo');
  if(!go)return {go:false,setup:setup};
  go.click(); document.getElementById('relbegin').click();
  const t0=Date.now();
  /* Four-way Chromium contention outlasted the fixed 90s deadline on the
     full default dose (four blocks x 100 passes); three solo runs passed.
     Do not loosen the every-line, cooldown, or meter assertions below.
     Allow up to 450ms per required line under load, never below 90s.
     An actually stuck run will still time out and fail the same checks. */
  const limitMs=Math.max(90000,plan.length*dose*450);
  while(!(RUN.phase==='done'&&RUN.cool>=COOLING.length)&&Date.now()-t0<limitMs)
   await new Promise(r=>setTimeout(r,50));
  /* the approved pop-up rests before it congratulates: the rest is run out so the results are what the eye reads */
  const msRun=Date.now()-t0;
  if(RUN.settleAt){RUN.settleAt-=REL_SETTLE_S*1000; relSecond(); await new Promise(r=>setTimeout(r,250));}
  const out={go:true,setup:setup,plan:plan,dose:dose,lpc:LINES_PER_CH,limitMs:limitMs,
   seen:window.__relSeen.slice(),spoken:spoken,opening:OPENING.slice(),cooling:COOLING.slice(),
   stem:C3_STEM,phase:RUN.phase,cool:RUN.cool,ms:msRun,
   eye:(document.querySelector('#rel .rel-hero, #rel .pm-eye')||{}).textContent||'',
   spent:(CURP.meter.unique||[]).length-before,bed:bedState()};
  relClose();
  return out;},{voice:voice,dose:dose});
 const q=await walk(false,0);
 ok(q.go,'the setup offers Run release on the person\'s own record: '+q.setup.slice(0,120));
 if(q.go){
  const op=q.seen.filter(s=>s.ph==='opening').map(s=>s.text);
  const run=q.seen.filter(s=>s.ph==='run');
  /* the card settles on the last line once the cooldown has run out, which is
     one more render of the same line and not one more line */
  const cool=q.seen.filter(s=>s.ph==='done'&&s.cool<q.cooling.length).map(s=>s.text);
  ok(JSON.stringify(op)===JSON.stringify(q.opening),'with the sound off the opening shows every line, in order: '
   +op.join(' / '));
  /* round LY moved the default from LINES_PER_CH's fifty to a hundred, his
     own words, "defaults at one hundred"; LINES_PER_CH is untouched, since it
     is still the printed card's own count and never was the default's name. */
  ok(q.dose===100,'the dose opens at his own default of a hundred, got '+q.dose);
  /* every block of the plan, each walked through every pass */
  const blocks=q.plan.map((k,i)=>({k:k,passes:new Set(run.filter(s=>s.idx===i).map(s=>s.pass)).size}));
  ok(blocks.length===4&&blocks.every(b=>b.passes===q.dose),
   'one address is four blocks and each runs its full dose: '+blocks.map(b=>b.k+' x'+b.passes).join(', '));
  const ord=q.plan.map(k=>k.split(':')[1]).join(' ');
  ok(ord==='Llimit Rlimit Ltruth Rtruth','left release, right release, left reframe, right reframe, got '+ord);
  ok(run.length===q.plan.length*q.dose,'and the run shows every line of it, '+run.length+' of '
   +(q.plan.length*q.dose));
  /* THE EYEBROW READING "RELEASE, LEFT CHANNEL" IS GONE, round LY: "get rid
     of the text saying release left channel, feminine, parasympathetic."
     Which channel opens the plan is still checked, by the plan's own key
     order just above (Llimit first), so nothing this line verified is
     unverified now; it is verified by the plan instead of by a sentence the
     product no longer prints. */
  const head=run.find(s=>s.idx===0&&s.pass===0);
  ok(head&&head.text.indexOf(q.stem)===0,
   'the first statement opens on the six channels: '+(head?head.text:'none'));
  ok(JSON.stringify(cool)===JSON.stringify(q.cooling),'and the cooldown shows every line: '+cool.join(' / '));
  ok(q.phase==='done'&&/released/i.test(q.eye),'the run completes to Released, '+q.phase+' '+q.eye+' ('+q.ms+'ms / '+q.limitMs+'ms budget)');
  ok(q.spent===q.plan.length,'and charges exactly the plan it was shown, '+q.spent+' of '+q.plan.length);
  ok(q.spoken.length===0&&q.bed.ctx==='none','and with the sound off nothing was spoken and no audio channel '
   +'was opened, '+q.spoken.length+' lines, context '+q.bed.ctx);
  console.log('  silent run  '+q.seen.length+' steps in '+q.ms+' ms, plan '+q.plan.join(' '));}
 /* AND WITH THE VOICE ON, WHAT IS SAID IS WHAT IS SHOWN. The studio voice is
    stood in for at its seam, because a headless browser has no server to hear,
    and the stand in ends each line a moment after it starts, which the walker
    must treat as a line not spoken and wait out rather than race past. */
 const v=await walk(true,2);
 if(v.go){
  const words=t=>String(t).replace(/\s+/g,' ').trim();
  const shown=words(v.seen.filter(s=>!(s.ph==='done'&&s.cool>=v.cooling.length)).map(s=>s.text).join(' ')),
   said=words(v.spoken.join(' '));
  if(said!==shown)console.log('  shown '+shown.slice(0,900)+'\n  said  '+said.slice(0,900));
  ok(v.spoken.length>0&&said===shown,'with the voice on every line shown is the line spoken, '
   +v.spoken.length+' utterances, first "'+v.spoken[0]+'"');
  ok(v.spoken.some(t=>t.indexOf('I am letting go of believing, perceiving, thinking, behaving, acting, and feeling')===0),
   'and the voice says the six channel statement');
  ok(v.phase==='done'&&v.spent===v.plan.length,'and the spoken run completes and charges its plan, '
   +v.phase+' '+v.spent+' of '+v.plan.length);
  ok(v.bed.ctx==='none','and the voice alone opens no audio channel, '+v.bed.ctx);}
 ok(rerr.length===0,'the release raised no page error, '+rerr.join(' | '));
 await rp.close();
}

console.log('\n=== the headline coherence is a percent, equal to its fill ===');
/* ROUND PQ, his words: "No, it doesn't need to be a percent. Just a number."
   This section held CQ and DQ bare on the glass bar's Laws and Decoherence
   circles and the ring at the foot of the stage. SUPERSEDED 16 October, his
   words: "Instead of 0.0, site wide, we need to convert those numbers into
   percent." DECISIONS.md records that the ruling replaces round PQ for CQ and
   DQ. NAMED CHANGE, percent phase 2 slice 1, 17 October: the three now print
   fmtPct('cq') and fmtPct('dq'), the registry's form (engine/pct.js), and an
   unread field still prints a dash in all three, never 0%. Held on Marcus,
   whose figures are neither empty nor whole.

   THE DECOHERENCE CIRCLE IS GONE, 3 November, his own red marks on the Field
   screenshot: the glass bar's own Decoherence circle, not DQ itself, which is
   still read in full on the rail, in Summary, Character, Analytics and the
   drills (ui/ui.js's rbRow('dq',...), ui/summary.js, ui/character.js,
   ui/drills.js, ui/analytics.js). This section drops the DQ half of its own
   name along with the circle it measured and asserts the circle's absence
   instead, so a regression that brings a Decoherence switch back onto this
   bar still fails it. The CQ half, the Laws circle against the ring at the
   foot of the stage, is untouched: neither of those circles was marked. */
{
 const pq=await browser.newPage({viewport:{width:1600,height:1000}});
 await pq.goto(FILE,{waitUntil:'load'}); await booted(pq); await pq.waitForTimeout(700);
 const read=()=>pq.evaluate(async nm=>{
  loadP(PEOPLE.findIndex(x=>x.nm===nm)); setTab(TAB.FIELD); render();
  await new Promise(r=>setTimeout(r,ENTER_SPAN+12*ENTER_STAGGER+300));
  const R=compute(), t=s=>{const e=document.querySelector(s); return e?e.textContent.trim():null;};
  return {laws:t('#fbar [data-fb=laws] .fb-v'), shadowGone:!document.querySelector('#fbar [data-fb=shadow]'),
   ring:t('#railtop .cr .v'), cq:fmtPct('cq',R.CQ), dq:fmtPct('dq',R.DQ), unread:!!R.unread};},'Marcus');
 const m=await read();
 ok(!m.unread&&m.laws===m.cq&&/%$/.test(m.laws),'PQ: the glass bar\'s Laws circle prints CQ as a percent, '+m.laws+' against '+m.cq);
 ok(m.shadowGone,'PQ: and the Decoherence circle is gone from the bar, his own mark on it');
 ok(m.ring===m.cq,'PQ: the ring at the foot of the stage prints CQ as a percent, '+m.ring+' against '+m.cq);
 const u=await pq.evaluate(async()=>{loadP(0); setTab(TAB.FIELD); render();
  await new Promise(r=>setTimeout(r,400));
  const t=s=>{const e=document.querySelector(s); return e?e.textContent.trim():null;};
  return {unread:!!compute().unread, laws:t('#fbar [data-fb=laws] .fb-v'), ring:t('#railtop .cr .v')};});
 ok(u.unread&&[u.laws,u.ring].every(v=>v==='–'),'PQ: and an unread field prints a dash in both, '+JSON.stringify(u));
 console.log('  Marcus laws '+m.laws+'  ring '+m.ring+'   unread '+[u.laws,u.ring].join(' '));
 await pq.close();
}

console.log('\n=== the Avatar\'s light holds its contrast in every lighting LIGHTINGS names (AVF-11) ===');
/* The tokens are --av-light, the substrate the conditioning is drawn over,
   --av-tess-<seat>, the seven tesserae, and --av-bloom, the substrate's glow
   (shell/head.html). White was the obvious substrate and fails: 1.19 to 1 on
   Snow. So each lighting is read off the page as it renders, never off a
   list typed here, and held to three things: every tessera 3 to 1 on the
   light, the light 3 to 1 on the ground, and the light never brighter than
   the frame it sits in (no lighter than the ink on a dark ground, darker than
   the ground on a light one). The bloom is the light at less than full
   opacity, so it can never outshine it. Checked against a known bad case
   before it was trusted: with --av-light forced to #FFFFFF every lighting
   fails at least one check, 17 failures in all, and Snow reads 1.19 to 1 on
   its ground, the figure the brief measured by hand. */
{
 const pl=await browser.newPage({viewport:{width:1600,height:1000}});
 await pl.goto(FILE,{waitUntil:'load'}); await booted(pl); await pl.waitForTimeout(500);
 const SEATS=['root','sacral','solar','heart','throat','eye','crown'];
 const lum=h=>{const m=/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(h).trim()); if(!m)return null;
  const f=c=>{c=parseInt(c,16)/255; return c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4);};
  return 0.2126*f(m[1])+0.7152*f(m[2])+0.0722*f(m[3]);};
 const cr=(a,b)=>{const x=lum(a), y=lum(b); if(x===null||y===null)return 0; return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);};
 /* every colour is resolved by the page's own canvas, so a ground written
    as color-mix (Punch's is, and computes to oklab) or a bloom that computes
    to color(srgb ... / a) reads as the pixel it paints, not as a string this
    gate failed to parse: the first cut of this check read Punch's ground as
    0.00 to 1 for exactly that reason, which was the probe's bug. */
 const read=sel=>pl.evaluate(([sel,SEATS])=>{
  const el=sel?document.querySelector(sel):document.body; if(!el)return null;
  const cs=getComputedStyle(el), v=k=>cs.getPropertyValue(k).trim();
  const cv=document.createElement('canvas'); cv.width=cv.height=1; const cx=cv.getContext('2d',{willReadFrequently:true});
  const px=css=>{const probe=document.createElement('div'); probe.style.background=css; el.appendChild(probe);
   const c=getComputedStyle(probe).backgroundColor; probe.remove();
   cx.clearRect(0,0,1,1); cx.fillStyle='#000'; cx.fillStyle=c; cx.fillRect(0,0,1,1);
   const d=cx.getImageData(0,0,1,1).data;
   return {hex:'#'+[d[0],d[1],d[2]].map(n=>n.toString(16).padStart(2,'0')).join(''), a:d[3]/255, raw:c};};
  const bl=px('var(--av-bloom)');
  return {light:v('--av-light'), ground:px(sel?cs.backgroundColor:'var(--bg)').hex, ink:v('--ink'), bloomA:bl.a, bloom:bl.raw,
   tess:SEATS.map(s=>v('--av-tess-'+s))};},[sel,SEATS]);
 const LT=await pl.evaluate(()=>LIGHTINGS.map(x=>x[0]));
 for(const t of LT){
  /* on the Avatar's own tab, because Lumen's stage is black only where a tool
     draws and the Avatar is one of those places */
  await pl.evaluate(t=>{setLighting(t); setTab(TAB.INTAKE);},t); await pl.waitForTimeout(150);
  const hosts=[['',t]]; if(t==='lumen')hosts.push(['.stage',t+' stage']);
  for(const [sel,nm] of hosts){
   const k=await read(sel);
   if(!k){ok(false,'AVF-11: '+nm+' has no host to read'); continue;}
   const ground=k.ground;
   ok(lum(k.light)!==null,'AVF-11: '+nm+' declares --av-light as a colour, got '+JSON.stringify(k.light));
   const gr=cr(k.light,ground);
   ok(gr>=3,'AVF-11: under '+nm+' the light is 3 to 1 on the ground, '+gr.toFixed(2)+' ('+k.light+' on '+ground+')');
   const worst=k.tess.map((c,i)=>({s:SEATS[i],c,r:cr(c,k.light)})).sort((a,b)=>a.r-b.r)[0];
   ok(k.tess.every(c=>lum(c)!==null)&&worst.r>=3,'AVF-11: under '+nm+' every tessera is 3 to 1 on the light, worst '+worst.s+' '+worst.r.toFixed(2));
   const dark=lum(ground)<0.5;
   ok(dark?lum(k.light)<=lum(k.ink):lum(k.light)<lum(ground),'AVF-11: under '+nm+' the light is never brighter than its frame');
   ok(k.bloomA>0&&k.bloomA<1,'AVF-11: under '+nm+' the bloom is the light at less than full opacity, '+k.bloom);
   console.log('  '+nm.padEnd(13)+'light '+k.light+' on '+ground+' '+gr.toFixed(2)+'   worst tessera '+worst.s+' '+worst.r.toFixed(2));}}
 await pl.close();
}

await browser.close();
console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
process.exit(FAIL?1:0);
})();
