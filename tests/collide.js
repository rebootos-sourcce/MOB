const {chromium}=require('playwright');const path=require('path');
/* the target is overridable, so the delivery build can be put through the
   same gates as the source build rather than being trusted. */
/* ?dev=1: the same flag the boot sheet's own developer button sets, so this
   gate meets the instrument at once rather than meeting the new login
   screen ui/login.js puts in front of it on every boot. */
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
/* THE BOOT IS A THREE SECOND SHEET, so every page these gates open has to be
   allowed to finish booting before anything is measured or clicked. Without
   it the gates race the boot: they wait under a second, the sheet is still
   up, and a run fails intermittently on whichever surface it happened to
   reach first. Measured once as four failures in one run of four that would
   not reproduce, which is exactly the shape of this kind of race. */
const booted=async p=>{try{await p.waitForFunction(
  ()=>document.body.classList.contains('booted'),null,{timeout:12000});}
 catch(e){/* reduced motion clears it synchronously; a miss is not a failure */}};
let PASS=0,FAIL=0;const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
require('./net.js').guardBrowser(b);
const p=await b.newPage({viewport:{width:1680,height:1020}});
/* the wheel is measured with every layer on, tests/seed.js: the tier ruling
   of 1 October takes the chain off the wheel below tier one */
await p.addInitScript(require('./seed.js').FULL_SIGHT);
await p.goto(FILE,{waitUntil:'load'}); await booted(p);await p.waitForTimeout(800);
const people=await p.evaluate(()=>PEOPLE.map(x=>x.nm));
console.log('=== wheel nameplate overlaps, every persona x every depth ===');
for(const nm of people){
 const i=people.indexOf(nm);
 await p.evaluate(n=>{loadP(n);setTab(TAB.FIELD);},i);await p.waitForTimeout(80);
 let line=[];
 for(let v=0;v<4;v++){
  const res=await p.evaluate(vv=>{S.view=vv;S.tab=TAB.FIELD;draw(compute());
   const P=window.__PLATES||[];
   let bad=0;
   for(let a=0;a<P.length;a++)for(let c=a+1;c<P.length;c++)
    if(window.plateHit(P[a],P[c]))bad++;
   return {n:P.length,bad:bad};},v);
  ok(res.bad===0,nm+'/depth'+v+': '+res.bad+' overlapping plates');
  line.push(res.n+(res.bad?'!'+res.bad:''));}
 console.log(' ',nm.padEnd(8),'plates by depth:',line.join(' '));}
/* ============================================================
   Nothing past the ring.

   Ruled 26 September, CQ in TASKS.md: seat names never stick out past
   the ring, on any view, so the Field keeps one unbroken circular
   silhouette. Every name the Wheel drew ran outward from its anchor,
   so at every depth past Charge the seat names sat outside the shell,
   and at Blueprint nineteen domain names reached 1.2 of the unit. This
   holds every label to R_EDGE, the shell or at Blueprint the domain ring,
   for every persona at every depth, on a desktop and on a phone.

   A curved word carries ro, its true outer radius, because the box
   round a curve has corners off the arc: the first probe of this read
   corners and failed five seat names that the pixels showed inside. A
   straight run is read at its farthest corner, which only overstates.
   ============================================================ */
console.log('\n=== every label inside the ring, every persona x every depth ===');
for(const w of [[1680,1020],[390,844]]){
 await p.setViewportSize({width:w[0],height:w[1]});await p.waitForTimeout(160);
 let worst=0,n=0;
 for(let i=0;i<people.length;i++)for(let v=0;v<4;v++){
  const res=await p.evaluate(a=>{loadP(a[0]);setTab(TAB.FIELD);S.view=a[1];layout();draw(compute());
   /* the reach, then the edge taken off it. Unbracketed, the subtraction bound
      to the straight branch alone and every curved word was measured as its
      raw radius, which failed all seven seat names on its first run. */
   const past=LBL.map(l=>({t:l.t,r:(l.ro!=null?l.ro:Math.max(...[[l.x,l.y],[l.x+l.w,l.y],[l.x,l.y+l.h],
     [l.x+l.w,l.y+l.h]].map(q=>Math.hypot(q[0]-CX,q[1]-CY))))-R_EDGE})).filter(o=>o.r>1);
   return {n:LBL.length,past:past.map(o=>o.t+' by '+o.r.toFixed(1)+'px')};},[i,v]);
  n+=res.n;worst=Math.max(worst,res.past.length);
  ok(res.past.length===0,w.join('x')+'/'+people[i]+'/depth'+v+': past the ring: '+res.past.join(', '));}
 console.log('  '+w.join('x')+': '+n+' labels over '+people.length+' personas and 4 depths, '
  +(worst?'some past the ring':'none past the ring'));}
/* ============================================================
   No Laws of Action ring at the core, rule 98.

   16 November this section held the six gate glyphs round the core clear
   of each other. 18 December he ruled them off the Field: "we have the right
   action, wrong action attached to the center ring, the center CQ. Which is
   duplicating what we have in the left rail. So let's take that out." So it
   now holds the opposite, on every persona at every depth at both widths:
   no gate hit target is pushed and the core is still drawn, so a wheel that
   drew nothing at all cannot pass by having no gates.
   ============================================================ */
console.log('\n=== no Laws of Action ring at the core, every persona x every depth (rule 98) ===');
for(const w of [[1600,1000],[390,844]]){
 await p.setViewportSize({width:w[0],height:w[1]});await p.waitForTimeout(160);
 let frames=0;
 for(let i=0;i<people.length;i++)for(let v=0;v<4;v++){
  const res=await p.evaluate(a=>{loadP(a[0]);setTab(TAB.FIELD);S.view=a[1];layout();
   draw(compute());
   return {gates:HIT.filter(h=>h.k==='gate').length,core:HIT.filter(h=>h.k==='core').length,laws:HIT.filter(h=>h.k==='law').length};},[i,v]);
  const tag=w.join('x')+'/'+people[i]+'/depth'+v;
  frames++;
  ok(res.gates===0,tag+': '+res.gates+' gates on the wheel, want none (rule 98)');
  ok(res.core>0,tag+': the core is not drawn, so the ring\'s absence proves nothing');}
 console.log('  '+w.join('x')+': '+frames+' frames, no gate ring');}
/* ============================================================
   And nothing past the dial's ring either.

   CR held the wheel to its edge and left the dial's callouts in its
   corners, asking as its Q5 whether they should come in. Ruled 26
   September, CT in TASKS.md, "for the field, I do not like the way
   that the words stick out", so they came in, and this holds them there
   on every profile at both widths. The dial is SVG and records nothing
   in LBL, so the ring is measured off the drawing, the outside of the
   domain band, and each callout line is read at its farthest corner.
   Run first against the build before the move: it failed there on every
   profile the dial names anything for.

   A zero here would pass by naming nothing, so the count of lines
   checked is printed and has to be more than nought at each width.
   ============================================================ */
console.log('\n=== every dial callout inside the ring, every persona ===');
for(const w of [[1680,1020],[390,844]]){
 await p.setViewportSize({width:w[0],height:w[1]});await p.waitForTimeout(160);
 let n=0;
 for(let i=0;i<people.length;i++){
  const res=await p.evaluate(async a=>{loadP(a);setTab(TAB.FIELD);fviewSet('dial');
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
   const fr=document.getElementById('frend');
   const doms=[...fr.querySelectorAll('.L-domains > [data-h]')].map(e=>e.getBoundingClientRect());
   const x0=Math.min(...doms.map(b=>b.left)),x1=Math.max(...doms.map(b=>b.right));
   const y0=Math.min(...doms.map(b=>b.top)),y1=Math.max(...doms.map(b=>b.bottom));
   const cx=(x0+x1)/2,cy=(y0+y1)/2,R=Math.max(x1-x0,y1-y0)/2;
   const lines=[...fr.querySelectorAll('[data-call] text')].map(t=>({t:t.textContent,b:t.getBoundingClientRect()}));
   const past=lines.map(o=>({t:o.t,r:Math.max(...[[o.b.left,o.b.top],[o.b.right,o.b.top],[o.b.left,o.b.bottom],
     [o.b.right,o.b.bottom]].map(q=>Math.hypot(q[0]-cx,q[1]-cy)))-R})).filter(o=>o.r>1);
   const box=[...fr.querySelectorAll('[data-call]')].map(g=>{const t=[...g.querySelectorAll('text')].map(e=>e.getBoundingClientRect());
    return {l:Math.min(...t.map(b=>b.left)),r:Math.max(...t.map(b=>b.right)),t:Math.min(...t.map(b=>b.top)),b:Math.max(...t.map(b=>b.bottom))};});
   let over=0;for(let j=0;j<box.length;j++)for(let k=j+1;k<box.length;k++){const A=box[j],B=box[k];
    if(A.l<B.r&&B.l<A.r&&A.t<B.b&&B.t<A.b)over++;}
   return {n:lines.length,past:past.map(o=>o.t+' by '+o.r.toFixed(1)+'px'),over:over};},i);
  n+=res.n;
  ok(res.past.length===0,w.join('x')+'/'+people[i]+'/dial: past the ring: '+res.past.join(', '));
  ok(res.over===0,w.join('x')+'/'+people[i]+'/dial: '+res.over+' callouts overlapping');}
 ok(n>0,w.join('x')+'/dial: the dial named nothing on any profile, so nothing was checked');
 console.log('  '+w.join('x')+': '+n+' callout lines over '+people.length+' personas, checked against the ring');}
/* ============================================================
   The Compass header clear of the Compass names, and the hint clear
   of the figure.

   EP in TASKS.md, 26 September. At 390 on Abraham, Flat, Regulation
   and Layers printed over Illumination and Desire and will on every
   lighting, and the line under the figure printed over the word
   Decoherent at both widths. Both were absolute blocks placed for a
   desk layout: the controls at top 10 of .cone-fig, which is the
   canvas top only while the rails are absolute too, and the hint at
   bottom 10, which is where the canvas draws its lowest label. The
   nameplate checks above never looked at this surface.

   Every lighting is read off LIGHTINGS at run time rather than listed
   here, and the counts checked have to be more than nought, so a
   renamed class cannot pass by finding nothing. Run first against the
   build before the fix: it failed there at 390 on every lighting.
   ============================================================ */
/* ============================================================
   TWO BLOCKS RETIRED WITH THEIR SUBJECTS, 30 November. "compass controls
   clear of the axis names" held the overlay controls off the side columns'
   axis names, and "compass figure carries no painted words" measured the
   arrow figure behind CONE.side. His round 2 notes cut the Figure: both side
   columns are out of the document on both doors (coneOpen), and the arrow
   figure was reachable only from a test before that (no control on main
   ever set CONE.side). Neither has anything left on screen to hold. The view
   from above, which Energetics still draws, is held below as it was.
   ============================================================ */
/* ============================================================
   The view from above, round IA, held to the same two rules: no word
   painted on the figure at all, and every glyph inside the canvas. It
   paints sixteen glyphs round a rim and a hub rather than two on an axis,
   so each one is read off coneGlyph's own translate and scale, which is
   where it is and how big. Regulation is switched on as well, because
   from above it has no spine to draw on, and its caption printing under
   a figure that shows no arrows would be a dead control's key.
   ============================================================ */
console.log('\n=== compass from above carries no painted words, and fits its canvas ===');
for(const w of [[1680,1020],[1280,800],[390,844]]){
 await p.setViewportSize({width:w[0],height:w[1]});await p.waitForTimeout(160);
 const res=await p.evaluate(()=>{
  /* Energetics' since 30 November: Top left the Compass for its own door */
  loadP(0);CONE.top=true;CONE.shells=false;/* CHANGED 21 December, owner ruling: Energetics tab hidden, tools moving to Avatar */ setTabHeld(TAB.ENERGETICS);render();
  CONE.layers=true;coneOpen(true);
  const said=[],box=[];const g=CONE.g,ft=g.fillText,tx=g.translate,sc=g.scale;let at=null;
  g.fillText=function(s){said.push(String(s));return ft.apply(this,arguments);};
  g.translate=function(x,y){at=[x,y];return tx.apply(this,arguments);};
  g.scale=function(k){if(at){box.push([at[0],at[1],24*k]);at=null;}return sc.apply(this,arguments);};
  coneDraw();g.fillText=ft;g.translate=tx;g.scale=sc;
  const cv=CONE.cv,W=cv.width/CONE.dpr,H=cv.height/CONE.dpr;
  const off=box.filter(b=>b[0]<0||b[1]<0||b[0]+b[2]>W||b[1]+b[2]>H).length;
  const key=document.querySelector('#cnen .cone-key');
  const res={said:said,glyphs:box.length,off:off,W:W,H:H,
   rows:key?key.querySelectorAll('.ck-r').length:0,want:CONE_HI.length+CONE_LO.length,
   axes:MIRROR.length,regBtn:!!document.querySelector('#cnen [data-cn="reg"]')};
  CONE.layers=false;coneOpen(true);setTab(TAB.COMPASS);
  return res;});
 const tag=w.join('x')+'/above';
 ok(res.said.length===0,tag+': words painted on the figure: '+res.said.join(', '));
 ok(res.glyphs>=res.axes,tag+': found '+res.glyphs+' glyphs, want at least '+res.axes+', so nothing was checked');
 ok(res.off===0,tag+': '+res.off+' glyphs run off the '+Math.round(res.W)+' by '+Math.round(res.H)+' canvas');
 ok(res.rows===res.want,tag+': the key carries '+res.rows+' rows, want the '+res.want+' Layers rows only');
 ok(!res.regBtn,tag+': the Regulation switch is offered where it draws nothing');
 console.log('  '+tag+': '+(res.said.length?res.said.length+' painted words':'no painted words')
  +', '+res.glyphs+' glyphs, '+res.off+' off the canvas, key '+res.rows+' rows');}
/* the wheel again, which is what every check below is measured on, and a
   stored view outlives the page */
await p.evaluate(()=>fviewSet('wheel'));
await p.setViewportSize({width:1680,height:1020});await p.waitForTimeout(160);
/* ============================================================
   A control laid over a label the wheel drew.

   The balance strip sat centred at the bottom of the stage, which
   is exactly where the wheel draws its lowest seat name, so the
   word Heart ran vertically through the middle of the reading.
   Nothing could catch it: the label is canvas pixels, the strip is
   DOM, and a probe that samples pixels to find one under the other
   lies. radialTxt now records the box of every label it draws, the
   way HIT records targets, so this is measured rather than looked
   at.
   ============================================================ */
console.log('\n=== stage controls clear of the labels the wheel draws ===');
for(const w of [[1680,1020],[1440,960],[1280,900],[1180,820],[2560,1400]]){
 for(const V of [0,1,2,3]){
 await p.setViewportSize({width:w[0],height:w[1]});
 await p.waitForTimeout(160);
 const hits=await p.evaluate(v=>{
  loadP(0);setTab(TAB.FIELD);S.view=v;layout();draw(compute());
  const cv=document.getElementById('cv').getBoundingClientRect();
  const sc=cv.width/CW;                       /* canvas units to CSS pixels */
  const boxes=LBL.map(l=>({t:l.t,left:cv.left+l.x*sc,top:cv.top+l.y*sc,
   right:cv.left+(l.x+l.w)*sc,bottom:cv.top+(l.y+l.h)*sc}));
  /* the ink, not the container. #pol2 is a full height flex box holding a
     104px drawing, so its bounding box covers half the stage and says nothing
     about what is painted. a leaf with text, or a drawing, is the ink. */
  const ink=[];
  document.querySelectorAll('#stage > *').forEach(e=>{
   if(e.id==='cv'||e.id==='probe')return;   /* probe is the hover readout at the core */
   const st=getComputedStyle(e);
   if(st.display==='none'||st.visibility==='hidden'||+st.opacity===0)return;
   const nm=e.id||String(e.className).split(' ')[0];
   const leaves=e.querySelectorAll('svg,img,canvas,*:not(:has(*))');
   const set=leaves.length?leaves:[e];
   set.forEach(l=>{
    const ls=getComputedStyle(l);
    if(ls.display==='none'||ls.visibility==='hidden'||+ls.opacity===0)return;
    if(!l.querySelector('*')&&!(l.textContent||'').trim()
       &&!/^(SVG|IMG|CANVAS)$/.test(l.tagName))return;
    const r=l.getBoundingClientRect();
    if(r.width&&r.height)ink.push({nm:nm,r:r});});});
  const bad=[];
  ink.forEach(o=>{const r=o.r;
   boxes.forEach(bx=>{
    if(r.left<bx.right&&r.right>bx.left&&r.top<bx.bottom&&r.bottom>bx.top)
     bad.push(o.nm+' over '+bx.t);});});
  return {n:boxes.length,bad:[...new Set(bad)]};},V);
 const tag=w.join('x')+'/depth'+V;
 ok(hits.bad.length===0,tag+': '+hits.bad.join(', '));
 console.log('  '+tag+': '+hits.n+' labels, '
  +(hits.bad.length?hits.bad.join(', '):'none covered'));
 /* and the wheel draws inside its own canvas. 3rd Eye rendered as d Eye once
    the stage became a grid, because the radius reserved a share of itself for
    the labels rather than the width of a word. */
 const off=await p.evaluate(()=>LBL.filter(l=>l.x<-0.5||l.y<-0.5||l.x+l.w>CW+0.5||l.y+l.h>CH+0.5)
   .map(l=>l.t+' by '+Math.round(Math.max(-l.x,-l.y,l.x+l.w-CW,l.y+l.h-CH))+'px'));
 ok(off.length===0,tag+': labels off the canvas: '+off.join(', '));
 if(off.length)console.log('  '+tag+': clipped '+off.join(', '));}}

/* ============================================================
   THE STORY PAGE ON A SHORT WINDOW. Every visible control takes a press.

   The Imprints panel in the Story page's middle column was given a fixed half
   of the column (.st-ch, flex 0 0 50%). In a window shorter than about 645px
   its own content was taller than that half, the three view icons at the foot
   of it spilled out under the panel, and the list below (#stls) was drawn over
   them, so a press landed on the list. A 1366 by 657 laptop is that window.
   Found by tests/storage.js, which had to name it expected red until now.
   Measured as a press at each control's centre, the way a hand lands, and not
   as a rectangle compared with a rectangle.
   ============================================================ */
/* the journal page, named Discover since 23 October and Journal since 27
   November, when Discover split into Journal and Imprints; the integer is
   still TAB.STORY, and the Imprints page is TAB.IMPRINTS */
console.log('\n=== Discover: every visible control takes a press, short windows too ===');
/* AND IN THE FULL VIEW, 2 November, his words: "use a left menu and the right
   menu." Dashboard brings back the left column with the Journal's own rail in
   it (ui/stdash.js), and the bank brings back the right one, so the same
   press is measured three ways at every window: Simple, which is where a
   person lands and is the row this check always measured, Full, and Full
   with the bank open, which is the widest the row gets. */
/* SPLIT, 27 November: Simple and Full are one view now (STV.dash starts true
   and its door is not drawn), and the bank is a page of its own, so the press
   is measured on the Journal and on the Imprints page at every window, the
   Journal with its rail shut as it lands and opened by its fold, and the
   Imprints page with a pick made so Detail is live. */
/* CHANGED 22 December, owner ruling */
for(const w of [[1366,657],[1280,600],[1600,700],[1600,1000],[390,844]])for(const md of ['journal','imprints']){
 await p.setViewportSize({width:w[0],height:w[1]});await p.waitForTimeout(200);
 /* EACH WINDOW STARTS CLEAN, with no drill carried over from an earlier
    section of this file. The bank shows the rail's Selection section, where a
    drill opens, so a drill an earlier section left open turned up here: its
    sticky Back bar sat over its own Close because the rail was scrolled, and
    this check counted that as a covered control. Measured 2 November with a
    drill opened on purpose in the bank, on main and on this branch, Simple
    and Full: Close takes the press every time. A carried over drill is state
    from another check, so it is shut here, the way loadP resets the person. */
 await p.evaluate(md=>{if(typeof rdClose==='function')rdClose();loadP(0);setTab(TAB.STORY);render();
  },md);await p.waitForTimeout(400);
 ok(await p.evaluate(()=>!document.body.classList.contains('lshut')&&!document.getElementById('lfold')),
  'Discover, '+md+', at '+w[0]+' by '+w[1]+': the rail stands open and nothing closes it'); /* CHANGED 22 December, owner ruling */
 /* THE JOURNAL IS VOICE ONLY NOW, round of 29 October: there is no reply box
    or send to fill, only srcTurnCommit, the one door a turn lands through
    whether it is typed or spoken (see the ruling at stMic in ui/storyui.js).
    No real microphone in this check, so it calls the door directly. */
 await p.evaluate(()=>{srcTurnCommit('I keep replaying what she said and I am furious and ashamed.');});
 await p.waitForTimeout(500);
 /* nothing said is kept without a yes since 25 December, so the bank is filled by keeping the line */
 if(md==='imprints'){await p.evaluate(()=>{ST_TEXT='I keep replaying what she said and I am furious and ashamed.'; ST_PARSED=parseStory(ST_TEXT); stCommit(); fsClose(); setTab(TAB.IMPRINTS);render();
  var pill=document.querySelector('#imp [data-imp]'); if(pill)pill.click();});await p.waitForTimeout(400);}
 const r=await p.evaluate(()=>{
  const vw=innerWidth,vh=innerHeight,out={n:0,bad:[]};
  /* a box ends just before its right and bottom edge, as elementFromPoint reads it: a row scrolled so its middle sits on the edge is cut off */
  const clipped=(el,x,y)=>{for(let a=el.parentElement;a&&a!==document.documentElement;a=a.parentElement){
   const cs=getComputedStyle(a);if(cs.overflowX==='visible'&&cs.overflowY==='visible')continue;
   const q=a.getBoundingClientRect();if(x<q.left||x>=q.right||y<q.top||y>=q.bottom)return true;}return false;};
  document.querySelectorAll('button,a[href],input,select,textarea').forEach(el=>{
   const cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.pointerEvents==='none'||cs.display==='none')return;
   const q=el.getBoundingClientRect();if(q.width<1||q.height<1)return;
   const x=q.left+q.width/2,y=q.top+q.height/2;
   if(x<0||y<0||x>=vw||y>=vh||clipped(el,x,y))return;
   out.n++;
   const h=document.elementFromPoint(x,y);
   if(h!==el&&!el.contains(h))out.bad.push((el.id?'#'+el.id:el.tagName.toLowerCase()+'.'+String(el.className).split(' ')[0])
    +' "'+(el.textContent||el.value||'').trim().slice(0,18)+'" at '+Math.round(y)+'px under '+(h?(h.id?'#'+h.id:h.tagName.toLowerCase()):'nothing'));});
  return out;});
 ok(r.n>0&&r.bad.length===0,'Discover, '+md+', at '+w[0]+' by '+w[1]+': each of '+r.n+' visible controls takes a press at its centre'
  +(r.bad.length?': '+r.bad.join('; '):''));
 if(md==='imprints'){
  const separate=await p.evaluate(()=>{
   const list=document.getElementById('imp'), footHost=document.getElementById('impbar'),
    foot=footHost&&footHost.querySelector(':scope > .ip-bar');
   if(!list||!foot||list.parentElement!==footHost.parentElement)return {ok:false,reason:'missing sibling list/footer'};
   /* 22 December: at 390 the page is one stacked column (QA-3) and the BODY scrolls, so the bank starts below the fold and
      its first pill sits under the bottom edge of an unscrolled window (measured: list top 823 of 844, 0 pills tested).
      A person reaches it by scrolling, so the check scrolls the page to the list first and then asks the same question
      of the same elements. Nothing in the assertion below is loosened. */
   list.scrollIntoView({block:'start'});
   const a=list.getBoundingClientRect(),b=foot.getBoundingClientRect();
   const saved=list.scrollTop, max=list.scrollHeight-list.clientHeight, bad=[];
   let tested=0;
   /* the merged page (25 December) scrolls its middle column, and the body on a phone where Release now stays on the
      bottom edge: so every pill, not a sample, is brought to the middle of the window and must take a press there */
   list.querySelectorAll('button[data-imp]').forEach(el=>{
    el.scrollIntoView({block:'center'});
    const q=el.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2;
    tested++;const hit=document.elementFromPoint(x,y);
    if(hit!==el&&!el.contains(hit))bad.push(el.dataset.imp);
   });
   list.scrollTop=saved;
   /* Imprints round 11 (rule 197) took the footer's Detail button and counts
      off: with nothing released the bar is an empty span and has no height, so
      there is nothing for the list to run into. A footer that is drawn still
      has to sit below the list. */
   return {ok:a.height>0&&(b.height>0?a.bottom<=b.top+1:a.bottom<=innerHeight+1)&&getComputedStyle(document.getElementById('impsl')).overflowY==='auto'&&bad.length===0&&
     (!list.querySelector('button[data-imp]')||tested>0),
    tested,bad,listBottom:a.bottom,footerTop:b.top};
  });
  ok(separate.ok,'Discover, Imprints list and footer do not overlap at '+w[0]+' by '+w[1]+': '+JSON.stringify(separate));
 }}
await p.evaluate(()=>{setTab(TAB.STORY); render();});
/* ============================================================
   THE CLIMB, 21 November. The board the Compass tab opens on, its two poles
   (first an up arrow and a down arrow, on his words "a distinct point on
   the bottom and a distinct point on top... an arrow up, arrow down"; then,
   the same day, a cloud named Coherence and a flame named Decoherence, on
   his words "instead of saying source with a little arrow at the top, I'm
   not sure what that is"), and the rail beside it, seats Crown to Root,
   which holds the teachers the board no longer draws. Held
   to the same rule as every surface here, nothing printed over anything,
   and to the defect the first climb shipped with: a card's title behind the
   sticky "Back to the compass" bar.
   ============================================================ */
console.log('\n=== the climb: two poles clear of everything, the rail in seat order, a card under its bar ===');
for(const w of [[1600,1000],[390,844]]){
 await p.setViewportSize({width:w[0],height:w[1]});await p.waitForTimeout(160);
 for(const who of [0,1]){
  const r=await p.evaluate(async who=>{
   const wait=ms=>new Promise(r=>setTimeout(r,ms));
   loadP(who);setTab(TAB.COMPASS);CONE.climb=true;CONE.clSel=null;coneOpen(true);render();await wait(300);
   const bx=e=>e.getBoundingClientRect();
   const hit=(a,c)=>a.left<c.right-0.5&&c.left<a.right-0.5&&a.top<c.bottom-0.5&&c.top<a.bottom-0.5;
   const nm=e=>(e.textContent||e.getAttribute('class')||'').trim().slice(0,24);
   /* CHANGED 24 December, owner ruling: new Compass (the road board replaces the pyramid, ui/compassboard.js). Each
      check keeps its question and asks it of the board: the face in the middle clear of every station button and
      inside the board, every station outside it and on the board, 21 station buttons clear of each other's centres
      with no name printed in the page over the canvas */
   const host=document.getElementById('cnclimb'), sb=bx(host);
   const poles=[...host.querySelectorAll('.cb-hit[data-cl="src"]')];
   const st=[...host.querySelectorAll('.cb-hit[data-cs]')].map(e=>bx(e));
   const mid=q=>({x:(q.left+q.right)/2,y:(q.top+q.bottom)/2,r:(q.right-q.left)/2});
   const over=[];poles.forEach(a=>{const c=mid(bx(a));st.forEach((q,i)=>{const m=mid(q);if(Math.hypot(m.x-c.x,m.y-c.y)<c.r)over.push('station '+(i+1)+' on the face');});});
   let dover=0;for(let i=0;i<st.length;i++)for(let j=i+1;j<st.length;j++){const a=mid(st[i]),c=mid(st[j]);
    if(Math.hypot(a.x-c.x,a.y-c.y)<a.r)dover++;}
   const dtext=(host.textContent||'').trim().length;
   const ub=poles[0]&&bx(poles[0]);
   const inside=q=>q.left>=sb.left-0.5&&q.right<=sb.right+0.5&&q.top>=sb.top-0.5&&q.bottom<=sb.bottom+0.5;
   const full=st.length;
   /* the rail is in the left column since 27 November, his words: "The table
      that has Crown, Transmutation, Clarity ... moves into the left rail" */
   const rail=document.getElementById('clrail'), rb=rail&&bx(rail);
   const inLeft=!!rail&&document.getElementById('lpanel').contains(rail)&&!document.getElementById('cone').contains(rail);
   /* ROUND 3, one to one with the approved comp (tests/compass.js has the rest): the rail is the 21
      stations, numbered, grouped by seat from the Root up, one row each */
   const seats=[...document.querySelectorAll('#clrail .cs-g')].map(e=>e.getAttribute('aria-label'));
   const parts=[...document.querySelectorAll('#clrail .cs-r .cs-h')];
   const rover=[];for(let i=0;i<parts.length;i++)for(let j=i+1;j<parts.length;j++)
    if(!parts[i].contains(parts[j])&&hit(bx(parts[i]),bx(parts[j])))rover.push(nm(parts[i])+' / '+nm(parts[j]));
   const lastB=parts.length?Math.max(...parts.map(e=>bx(e).bottom)):0;
   const railEnds=[...rail.querySelectorAll('.cs-r')].map(e=>e.getAttribute('data-cs'));
   /* NO CAPTION ON THE RAIL, 30 November, his round 2 notes: the range and
      the "opens at" line came off every row. tests/nocaption.js skips text
      inside a <button> and every row is one, which is how those lines got
      past it, so the rail's own text is read here: each entry is a name and
      at most one number, and a row's state and its number agree, green and
      open with the number bare, red and shut with the number in the pill. */
   /* each text node read on its own and joined with a space: textContent
      runs the name and the number together ("Transmutation99"), since they
      are two spans with nothing between them, which read every correct row
      as wrong on the first run of this check */
   const words=e=>{const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),a=[];let n;
    while((n=w.nextNode()))if(n.nodeValue.trim())a.push(n.nodeValue.trim());return a.join(' ').replace(/\s+/g,' ');};
   /* a row's own words are its number and its name, and on the one unfurled row that is shut the comp's
      "Opens at CQ n": nothing else is a caption */
   const capt=[...rail.querySelectorAll('.cs-h')]
    .map(words)
    .filter(t=>!/^\d{1,2} [A-Za-z][A-Za-z -]*(?: Opens at CQ \d{1,3})?$/.test(t));
   /* a row's mark and its state agree: a ring when open, a padlock when shut, a tick when whole */
   const state=[...rail.querySelectorAll('.cs-r')].filter(e=>{const m=e.querySelector('.cs-m'); if(!m)return true;
    const kind=m.getAttribute('data-tip-k'), lock=!!m.querySelector('rect'), ring=!!m.querySelector('circle:not([fill])')||!!m.querySelector('circle[fill=none]');
    return e.classList.contains('open')?false:(kind==='Shut'?!lock:(kind==='Open'?!ring:kind!=='Completed'));}).map(e=>e.getAttribute('data-cs'));
   const tips=[...rail.querySelectorAll('.cs-r')].filter(e=>!e.getAttribute('data-tip')).length;
   /* a press on a row selects the station: the row unfurls, the board marks it, the plate names it */
   const row=document.querySelector('#clrail .cs-r[data-cs="5"]');const k=row&&LAW_TEACHER[row.querySelector('.cs-nm').textContent];
   const kk=row&&(climbNameOf(k)===row.querySelector('.cs-nm').textContent?k:'law:'+row.querySelector('.cs-nm').textContent);
   if(row)row.click();await wait(350);
   const plateNm=(document.querySelector('#insight .cp-nm')||{}).textContent, rowOpen=!!(row&&document.querySelector('#clrail .cs-r[data-cs="5"]').classList.contains('open'));
   const selWas=CONE.clSel;
   /* and the board's own press still opens the full station card, its title under the bar */
   clPress(k);await wait(350);
   const bar=document.querySelector('.rd-top'), ttl=document.querySelector('.cl-card .sh-h');
   const card={k:kk,sel:selWas,bar:bar?bx(bar).bottom:null,title:ttl?bx(ttl).top:null,
    /* a press on a station's row unfurls the row, names it on the plate and marks it on the board */
    marked:rowOpen&&plateNm===(row&&row.querySelector('.cs-nm').textContent)&&!!document.querySelector('#cnclimb .cb-hit[data-cs="5"][aria-pressed="true"]'),
    recipes:document.querySelectorAll('.cl-card .cl-rc').length,
    wantRecipes:(recipeOf(k)||{rituals:[]}).rituals.length};
   try{rdClose();}catch(e){}
   const circ=[...host.querySelectorAll('.cb-hit[data-circ]')].map(e=>e.getAttribute('data-circ')).join();
   const cvb=bx(host.querySelector('canvas.cb-cv')), filled=Math.abs(cvb.width-sb.width)<1&&Math.abs(cvb.height-sb.height)<1;
   return {circ:circ,filled:filled,poles:poles.length,over:over,dn:st.length,dover:dover,dtext:dtext,upIn:!!ub&&inside(ub),dnIn:st.every(inside),
    seats:seats,wantSeats:BANDS.slice(),rover:rover,clipped:rail&&innerWidth>=900?lastB>rb.bottom+0.5:false,
    ends:railEnds,card:card,inLeft:inLeft,capt:capt,state:state,tips:tips,
    /* his words, 21 November: the teachers out of the centre into the rail,
       and the two poles named Coherence and Decoherence */
    tchOnBoard:document.querySelectorAll('#cnclimb .cl-t').length,
    poleNames:[...document.querySelectorAll('#cnclimb .cb-hit[data-cl="src"]')].map(e=>e.getAttribute('data-tip-k')),markers:full};},who);
  const tag=w.join('x')+'/profile '+who;
  ok(r.poles===1,tag+': the board has its face in the middle, saw '+r.poles);
  ok(r.over.length===0,tag+': a station sits on the face: '+r.over.slice(0,4).join('; '));
  ok(r.upIn&&r.dnIn,tag+': the face or a station runs off the board (face '+r.upIn+', stations '+r.dnIn+')');
  ok(r.dn===21&&r.markers===21&&r.dover===0&&r.dtext===0,tag+': the board has '+r.dn+' of 21 stations, '+r.dover+' covering another, '+r.dtext+' characters printed over it');
  ok(r.circ==='9,8,7,6,5,4,3,2,1',tag+': the nine circles stand on the board, 9 to 1, got '+r.circ);
  ok(r.filled,tag+': the canvas does not fill its board');
  ok(r.seats.join()===r.wantSeats.join(),tag+': the rail reads '+r.seats.join(', ')+', want Root to Crown');
  ok(r.inLeft,tag+': the climb\'s rail is not in the left column');
  ok(r.ends.length===21&&r.ends[0]==='0'&&r.ends[20]==='20',tag+': the rail does not run from station 1 to station 21: '+r.ends.join());
  ok(r.rover.length===0,tag+': rail entries print over each other: '+r.rover.slice(0,3).join('; '));
  ok(!r.clipped,tag+': the rail runs past its own bottom');
  ok(r.capt.length===0,tag+': rail rows carry more than a number and a name: '+r.capt.slice(0,4).join(' | '));
  ok(r.state.length===0,tag+': a row\'s state and its number disagree, or a shut one has no padlock: '+r.state.join(', '));
  ok(r.tips===0,tag+': '+r.tips+' rail rows have no meaning on hover, tap or focus');
  ok(r.card.sel===r.card.k&&r.card.marked,tag+': a press on the rail did not select its station on the board and the plate ('+r.card.k+', board has '+r.card.sel+')');
  ok(r.tchOnBoard===0,tag+': '+r.tchOnBoard+' teachers still drawn on the board, they belong to the rail');
  ok(r.poleNames.join()==='Coherence',tag+': the orb reads '+r.poleNames.join(', ')+', want Coherence');
  ok(r.card.recipes===r.card.wantRecipes&&r.card.recipes>0,tag+': the card lists '+r.card.recipes+' recipes of '+r.card.wantRecipes+' for '+r.card.k);
  ok(r.card.bar!==null&&r.card.title!==null&&r.card.title>=r.card.bar-0.5,tag+': the card title sits behind the back bar, title '
   +r.card.title+' bar '+r.card.bar);
  console.log('  '+tag+': poles '+r.poles+', '+r.seats.length+' seats on the rail, card '+r.card.k+' title at '
   +Math.round(r.card.title)+' under the bar at '+Math.round(r.card.bar));}}
await p.setViewportSize({width:1680,height:1020});await p.waitForTimeout(160);

/* ============================================================
   THE PRACTITIONER PAGE, round [Phase 1]: three columns now instead of one,
   the client list in the left rail, the name and body figure in the centre,
   What is running, Selection and Notes stacked in the right rail. Checked
   with a client open (the page never opens on nothing, pracAutoOpen) and
   with a drill open in Selection, the same stress Discover's own bank-open
   pass puts on its rail, using the same "every visible control takes a
   press at its centre" probe rather than a second collision method.
   ============================================================ */
console.log('\n=== the practitioner page: every visible control takes a press, both rails up ===');
for(const w of [[1600,1000],[390,844]]){
 await p.setViewportSize({width:w[0],height:w[1]});await p.waitForTimeout(200);
 await p.evaluate(()=>{pracSwitch(true); setTab(TAB.PRACTITIONER);});
 await p.waitForTimeout(300);
 /* THE LEFT COLUMN OPENS ON ITS OWN HERE since 4 December (ui/ui.js colShut,
    'lcolpr'), because Clients is the only thing in it. Kept as a guard: if
    that default ever regresses, Clients is still opened here so its own
    pills and rows are on screen for this probe to measure. */
 await p.evaluate(()=>{if(document.body.classList.contains('lshut'))document.getElementById('lopen').click();}); /* CHANGED 22 December, owner ruling */
 await p.waitForTimeout(200);
 /* a figure's own ring, pressed, puts a real drill in Selection, so the
    stacked rail is measured full rather than on its own empty note */
 /* CHANGED 25 December: the points are painted by the Body's renderer, so the
    heaviest place in the rail opens the drill */
 await p.evaluate(()=>{const r=document.querySelector('#prrail [data-prd^="addr:"]'); if(r)r.click();});
 await p.waitForTimeout(250);
 const r=await p.evaluate(()=>{
  const vw=innerWidth,vh=innerHeight,out={n:0,bad:[]};
  const clipped=(el,x,y)=>{for(let a=el.parentElement;a&&a!==document.documentElement;a=a.parentElement){
   const cs=getComputedStyle(a);if(cs.overflowX==='visible'&&cs.overflowY==='visible')continue;
   const q=a.getBoundingClientRect();if(x<q.left||x>=q.right||y<q.top||y>=q.bottom)return true;}return false;};
  document.querySelectorAll('button,a[href],input,select,textarea,[role=button]').forEach(el=>{
   /* the drawing in the centre of the practitioner page is inert, a picture */
   if(el.closest('#prbody'))return;
   const cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.pointerEvents==='none'||cs.display==='none')return;
   const q=el.getBoundingClientRect();if(q.width<1||q.height<1)return;
   const x=q.left+q.width/2,y=q.top+q.height/2;
   if(x<0||y<0||x>=vw||y>=vh||clipped(el,x,y))return;
   out.n++;
   const h=document.elementFromPoint(x,y);
   if(h!==el&&!el.contains(h)&&!(h&&h.contains&&h.contains(el)))out.bad.push((el.id?'#'+el.id:el.tagName.toLowerCase()+'.'+String(el.className).split(' ')[0])
    +' "'+(el.textContent||el.value||'').trim().slice(0,18)+'" at '+Math.round(y)+'px under '+(h?(h.id?'#'+h.id:h.tagName.toLowerCase()):'nothing'));});
  return out;});
 ok(r.n>0&&r.bad.length===0,'the practitioner page at '+w[0]+' by '+w[1]+': each of '+r.n+' visible controls takes a press at its centre'
  +(r.bad.length?': '+r.bad.join('; '):''));}
await p.setViewportSize({width:1680,height:1020});await p.waitForTimeout(160);

await b.close();
console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
process.exit(FAIL?1:0);})();
