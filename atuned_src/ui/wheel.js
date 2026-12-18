
/* ---- DQ. the wash. the area of effect, behind everything. ----
   Five full canvas radial gradients on a 1600x1000 surface is eight million
   pixel operations. Painting that every frame cost 82ms of the 103ms a Field
   frame took, and under prefers-reduced-motion the output was byte identical
   every time and still repainted.

   The wash is a slow drift behind everything, so it does not need 60fps. Its
   clock is quantised to 12 steps a second and the whole paint is skipped when
   the inputs have not moved. Reduced motion pins the clock, so it paints once
   and never again. */
var AURA_SIG=null, AURA_OP=null, AURA_K={v:1,from:1,to:1,t0:0}, AURA_PH={v:0,at:null};
/* THE CENTRE OF THE WASH TAKES COHERENCE'S COLOUR. Same board item as the
   tempo below. The centre bloom was GOLDC, the accent, for every reading, so
   a field at CQ 12 glowed the same sky blue as one at 95 and only its size
   and the canvas opacity differed. It now runs the core's own ramp, cqRamp,
   which is the scale the CQ core itself is drawn on: the alarm red at the
   floor, the neutral slate at fifty. From fifty up it blends into GOLDC and
   reaches it at 76, which is where cqRamp itself passes through the accent,
   so every coherent field still gets exactly the wash it had, in both
   lightings, and the ramp's white top end, which would vanish on Lumen's
   paper, is never used here.

   ONLY ON A COMPLETE INTAKE. A partial CQ is a person coming into view and
   counts up from nought, so reading it here would paint everyone mid intake
   in the floor's red. benign is null for the same reason (the note in
   drawAura below), and an incomplete reading keeps the accent it always had,
   which is also what keeps tests/functional.js's silence probe true: a moved
   seed changes nothing a person did not answer. */
function auraHue(r){
 var a=GOLDC(); if(!r||!r.complete)return a;
 var lo=cqRamp(Math.min(50,r.CQ)), k=clamp((r.CQ-50)/26,0,1);
 return [0,1,2].map(function(i){return Math.round(lo[i]+(a[i]-lo[i])*k);});}
/* THE SHADOW LAYER FADES LIKE EVERY OTHER. FJ, "where are my animations":
   Shadow on the glass bar hid this canvas by a class between one frame and
   the next. Its strength is multiplied in here instead, on the layers' own
   timing, and only on the Field, where the switch is; the class still takes
   the canvas out once the fade has run, see #bgaura in the sheet. It is an
   opacity on a layer the compositor already holds, so a fade repaints
   nothing: the wash is painted by its signature exactly as before. */
function auraK(){
 var want=(S.tab!==TAB.FIELD||layerOn('shadow'))?1:0, now=performance.now(), f=AURA_K;
 if(f.to!==want){if(S.tab!==TAB.FIELD||!layMoving(now)){f.v=f.from=f.to=want;return f.v;}
  f.from=f.v;f.to=want;f.t0=now;}
 if(f.v===f.to)return f.v;
 var e=now-f.t0;
 if(want){var k=Math.min(1,e/ENTER_SPAN);f.v=k>=1?1:f.from+(1-f.from)*(1-Math.pow(1-k,3));}
 else{var k2=Math.min(1,e/LAY_OUT);f.v=k2>=1?0:f.from*(1-k2*k2);}
 return f.v;}
/* off the Field the wash is always whole, so a person who turned Shadow off
   on the Field does not find the Energy page's wash gone too */
function auraWhole(){if(AURA_K.v===1||AURA_OP===null)return;
 AURA_K={v:1,from:1,to:1,t0:0}; bg.style.opacity=AURA_OP;}
function drawAura(r){
 const w=bg.width,h=bg.height;
 /* DQ IS OUT OF 100, SO THE WASH IS TOO. This read DQ/7, a ceiling set when DQ
    was an uncapped sum that seldom passed seven. On 25 September DQ went onto
    the same 0 to 100 as CQ ("DQ, THE TOTAL SHADOW" in engine/compute.js) and
    the DQ ring in the strip moved with it. This line did not. Measured across
    the reference cases: 8 of the 14 that carry a reading are over 7 and every
    one of them drew at full density, so Marcus at DQ 10.7 and Gordon at 53.9
    had the same wash. It was worse than flat, because the canvas opacity falls
    with radiance, so on screen the heaviest shadow drew the faintest wash.
    Divided by 100, the density is the same figure the DQ ring draws. */
 const reach=lerp(.20,.58,r.CQ/100), dens=clamp(r.DQ/100,0,1);
 /* THE WASH BREATHES AS FAST AS THE FIELD IS DECOHERENT. The field-
    background item on the board, 14 November, his ask: as a person becomes
    more coherent or decoherent, the Field's background responds. The clock
    ran at a fixed .09 of S.t for everybody, so Rosa at DQ 0 and Gordon at 55
    drifted at the same tempo and only the density said which was which. The
    tempo is now DQ's, the same 0 to 100 the density already reads: .054 of
    S.t on an empty shadow, .14 on Gordon, and the swing of each corner widens
    with it, so a heavy field moves more and further and a clear one settles.
    It is the rule ambPaint in ui/uni.js already runs for Uni's cloud ("becomes
    more coherent", 10 November), carried to the Field rather than invented.

    The phase is accumulated, not S.t times the rate. Multiplying a running
    clock by a rate that changes jumps every corner the moment a release moves
    DQ; accumulating only ever moves it forward from where it was. Quantised
    to twelve steps a second as before, so the signature still holds the paint
    between steps, and pinned under reduced motion, so it paints once. */
 const rate=.09*(.6+1.8*dens), swing=.03+.06*dens;
 if(AURA_PH.at===null||REDUCED)AURA_PH.at=S.t;
 AURA_PH.v+=Math.max(0,S.t-AURA_PH.at)*rate; AURA_PH.at=S.t;
 const t=REDUCED?0:Math.round(AURA_PH.v*12)/12;
 const op=((LIGHT()?.16:.15)+r.radiance*.24).toFixed(2);
 const gc=auraHue(r);
 const sig=[w,h,op,reach.toFixed(3),dens.toFixed(3),r.benign?1:0,r.darkB,
            r.radiance.toFixed(3),LIGHT()?1:0,t,gc.join(',')].join('|');
 /* the layer's strength goes on the element every frame and outside the
    signature, so the fade costs an opacity and never a repaint */
 AURA_OP=op; bg.style.opacity=(op*auraK()).toFixed(3);
 if(sig===AURA_SIG) return;
 AURA_SIG=sig;
 bgx.clearRect(0,0,w,h);
 /* the Root wash only on a read that says contracting. benign is null while
    CQ is still filling, and a partial CQ is not a reason to redden a field. */
 const warm=hx(r.benign===false?PAL.Root:PAL.Heart), lead=hx(PAL[r.darkB]);
 const gr0=bgx.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.max(w,h)*reach);
 gr0.addColorStop(0,rgba(gc,.42*r.radiance));
 gr0.addColorStop(.34,rgba(gc,.12*r.radiance));
 gr0.addColorStop(1,rgba(gc,0));
 bgx.fillStyle=gr0;bgx.fillRect(0,0,w,h);
 [[.13+Math.sin(t)*swing,.19+Math.cos(t*.8)*swing],[.87+Math.cos(t*.7)*swing,.25+Math.sin(t)*swing],
  [.09,.83+Math.sin(t*.6)*swing],[.91,.79+Math.cos(t*.9)*swing]].forEach(function(xy,i){
  const c=i%2?warm:lead;
  const gr=bgx.createRadialGradient(xy[0]*w,xy[1]*h,0,xy[0]*w,xy[1]*h,Math.max(w,h)*(.28+dens*.36));
  gr.addColorStop(0,rgba(c,.40*dens));gr.addColorStop(1,rgba(c,0));
  bgx.fillStyle=gr;bgx.fillRect(0,0,w,h);});}

/* ---- CQ. the core. saturation and size are coherence. ---- */
/* THE RAMP ENDS AT THE ACCENT.

   This was a heat ramp: dark red, red, orange, gold, white. It was correct
   when the accent was gold and nothing re-pointed it when the accent went
   blue, so the hero element of the product, the largest and only saturated
   object on the Field, was returning rgb(204,107,48) at CQ 39 inside a product
   whose accent is #7EB8D4. Measured, not guessed. That is the orange, and it
   survived the Punch fix because it was never the theme doing it.

   The scale now runs alarm at the floor, through a neutral slate at the
   median, into the product's own sky at the crown and past it to white. Three
   things it gets right that a heat ramp did not:

   The median reads as neutral rather than as amber, so fifty stops looking
   like a warning. Coherence resolves toward the accent, so the core becomes
   the thing the accent already means rather than arguing with it. And the
   floor keeps the alarm red, which is the one place in this product where red
   is earned.

   Saturation and size are still coherence and nothing else. */
function cqRamp(cq){
 var t=Math.max(0,Math.min(100,cq))/100;
 var ST=[[0.00,[58,23,20]],[0.28,[163,58,50]],[0.50,[90,96,112]],
         [0.76,[126,184,212]],[1.00,[234,244,249]]];
 for(var i=1;i<ST.length;i++){
  if(t<=ST[i][0]){var a=ST[i-1],b=ST[i],f=(t-a[0])/(b[0]-a[0]);
   return [Math.round(a[1][0]+(b[1][0]-a[1][0])*f),
           Math.round(a[1][1]+(b[1][1]-a[1][1])*f),
           Math.round(a[1][2]+(b[1][2]-a[1][2])*f)];}}
 return ST[ST.length-1][1];}
/* ============================================================
   THE CORE ATOMIZES.

   The core is CQ, and CQ is not a primitive. It is the 21 Laws of
   Moral Integrity summed over 210, ruled 25 September (cqSum,
   engine/compute.js), and every law is a score the instrument already
   holds. A solid disc with a number on it was the one place in this
   product where a figure was drawn as though it had no parts.

   So zoom resolves it, the same way zoom already resolves the depth
   ladder outside it. Three layers, each a real decomposition, each
   fading in over its own threshold rather than snapping:

     1.30  the triad. vitality, awareness and will, the three
           quantities the energy read is the mean of.
     2.00  the seven seats, each feather as long as that seat's
           share of integrity, which is bandIg over ten.
     2.95  the twenty one laws, one filament each, at its own
           value. These are literally the numerator of CQ.

   They are feathers because that is what they look like from the
   inside: a spine with barbs, thinning to the tip, and the tip is
   how far that quantity actually reaches. A short feather is a
   quantity that is not carrying. Nothing here is decoration: every
   length on screen is a number the engine computed.

   The shell goes translucent as the layers come in, so the interior
   reads as inside rather than on top, and the number shrinks and
   keeps a backing disc so it stays legible over the detail.

   ONE NOTCH SOONER, EACH LAYER. FV in TASKS.md, his words: "they come
   in zoomed up medium. I want them to start coming in a little bit
   sooner. I don't have a word for a little bit sooner, just a little
   bit sooner, let's feel it out." The smallest step a person can
   feel is one notch of the scroll wheel, a factor of 1.12, so each
   threshold moved to start one notch earlier and nothing more:
   1.45, 2.30 and 3.40 first showed on the fourth, eighth and
   eleventh notch, and 1.30, 2.00 and 2.95 on the third, seventh and
   tenth. The ramp is unchanged, so each still fades in rather than
   snapping. Frames and Dial read the same three, coreLayerAt, so the
   three pictures open their core on the same notch.
   ============================================================ */
const CORE_STEP=[1.30,2.00,2.95];
/* ============================================================
   THE FETTERS GROW AS YOU COME IN.

   Zoom already resolved two things: the depth ladder outside the
   wheel and the interior of the core. The shell, which is the 112
   addresses and is where the actual work happens, resolved nothing:
   an address was a tick at every magnification, so moving in gave a
   bigger tick and no more information.

   Two more thresholds, on the same gesture.

     2.60  an address that is carrying grows out of the shell by its
           own charge, and takes the glyph of the axis it sits on.
           You can see which fetter a behaviour is standing on.
     3.90  it is named, and its two ends are drawn as a pair: held
           outward from the ring, opposite inward. The pair is the
           protocol in one shape, because release empties the first
           and replace fills the second.

   Only what is carrying grows. A hundred and twelve labels at once
   is not detail, it is noise, and an address at zero has nothing to
   say. Growth is by charge, so what grows most is what costs most,
   which is also what you would want to reach for.

   Every grown address is a target, and the target is bigger than
   the tick was, which is the point: at this magnification a person
   is choosing one thing to work on.
   ============================================================ */
/* THE THRESHOLDS COME DOWN. Ruled.

   Measured: the shell is fully on screen only to zoom 2.08. The glyph layer
   started at 2.60, names at 3.90 and atoms at 4.40, so every symbol the owner
   asked to see was drawn after the ring had left the frame and reached full
   strength with more than half the addresses off screen. They were being
   drawn where he could not see them.

   At 1.55 the ring sits well inside the frame and the glyphs land on a ring
   he can see all of. At 2.05 the names arrive as the ring reaches the edge,
   which is the moment a person has committed to one sector. */
const FET_STEP=[1.55,2.05];
function fetA(i){
 var z=S.zoom||1, t=FET_STEP[i];
 return Math.max(0,Math.min(1,(z-t)/(t*0.30)));}
function fetResolved(){
 return atomA()>0.5?'the stories behind every address'
  :(fetA(1)>0.5?'every fetter named':(fetA(0)>0.5?'the fetters':''));}

/* ============================================================
   THE ATOM. WHAT PUT THE CHARGE THERE.

   Zoom already resolved the core into its parts and the shell into named
   fetters, and then it stopped. Past the fetter layer there was nothing left
   to find, which made the deepest magnification in the product the one that
   said the least.

   A fetter is not the bottom. A charge at an address was put there by
   something a person wrote, and that is the smallest true unit this
   instrument holds: one story, one address, one weight. So past the fetters,
   each carrying address grows a line per story that landed on it, out along
   its own radius, the length being what that story put there. Click one and
   it names the story it came from and what it weighed.

   Nothing new is measured. Every committed story is kept with its text, and
   the sniffer is pure, so re-reading an entry gives back the same imprints it
   gave when it was committed. No schema change and it works on profiles that
   were saved before this existed.
   ============================================================ */
/* THE BAND HAS TO BE WIDER THAN ONE NOTCH OF THE WHEEL.

   At 5.20 against a ceiling of 7 the atoms lived in a stretch of zoom one
   wheel step wide: a person scrolling went 4.89, then 7, and never passed
   through the layer at all, they arrived at the far side of it. A threshold
   you can only land on by accident is not a threshold.

   At 4.40 the layer opens as the fetters finish naming themselves, which is
   the right place for it: the fetter is the pattern and the atom is what put
   the pattern there, so one resolves into the other. */
const ATOM_STEP=2.60;
function atomA(){
 var z=S.zoom||1;
 return Math.max(0,Math.min(1,(z-ATOM_STEP)/(ATOM_STEP*0.26)));}
/* the atoms of one address, newest first, memoised against the entry count so
   a parse per frame never happens. */
var _ATOM={key:null,by:null};
function atomIndex(){
 var ents=(CURP&&CURP.story&&CURP.story.entries)||[];
 var key=ents.length+':'+(CURP?CURP.id||CURP.nm||'':'');
 if(_ATOM.key===key)return _ATOM.by;
 var by={};
 ents.forEach(function(e,ei){
  if(!e||!e.text)return;
  var im;
  try{im=parseStoryEntry(e).imprints;}catch(err){return;}
  im.forEach(function(x){
   (by[x.node]=by[x.node]||[]).push({amt:x.amt,ei:ei,t:e.t,
    text:String(e.text).replace(/\s+/g,' ').trim()});});});
 Object.keys(by).forEach(function(k){
  by[k].sort(function(a,b){return b.amt-a.amt;});});
 _ATOM.key=key; _ATOM.by=by; return by;}
/* ONE ADDRESS WORTH OF ATOMS. Lines out along the address's own radius, each
   one as long as what that story put here, each one a target. */
function atomGrow(n,a,hw,base,c,al){
 var list=(atomIndex()||{})[n.i]; if(!list||!list.length)return;
 var show=list.slice(0,6);
 show.forEach(function(x,i){
  /* fanned across the address so six do not stack into one line */
  var off=(show.length===1)?0:((i/(show.length-1))-0.5)*hw*1.25;
  var aa=a+off;
  var len=clamp(x.amt/4,0.08,1)*U*0.085*al;
  var r0=base+3, r1=r0+len;
  var on=(S.atom&&S.atom.i===n.i&&S.atom.ei===x.ei);
  g.beginPath();
  g.moveTo(CX+Math.cos(aa)*r0,CY+Math.sin(aa)*r0);
  g.lineTo(CX+Math.cos(aa)*r1,CY+Math.sin(aa)*r1);
  g.strokeStyle=rgba(mixc(c,[255,255,255],on?.7:.28),al*(on?1:.55));
  g.lineWidth=on?2.6:1.5; g.lineCap='round'; g.stroke();
  /* the tip is the handle, and it is the thing a pointer can actually find */
  g.beginPath(); g.arc(CX+Math.cos(aa)*r1,CY+Math.sin(aa)*r1,on?3.2:2,0,TAU);
  g.fillStyle=rgba(mixc(c,[255,255,255],on?.8:.4),al*(on?1:.7)); g.fill();
  HIT.push({k:'atom',n:n,x:CX+Math.cos(aa)*r1,y:CY+Math.sin(aa)*r1,rad:9,
   v:x});});}
/* ============================================================
   THE LEGEND IS GONE. Ruled 25 September (BA9).

   "You have unnecessary text, I want those removed." He struck it through on
   a screenshot of the Field. It sat in the stage's second row and said what
   the ring is, that a band or a single mark opens, and which layer was still
   under the current depth. It had been put there on an earlier ruling, "the
   atomization is nine scroll notches deep and effectively not in the
   product", because a layer found only by scrolling past where anything was
   expected to happen is a layer nobody finds.

   The mechanic is untouched: bands and marks still open and every layer is
   still reached by scrolling. What went is the sentence saying so, which
   makes the deep layers findable by scrolling alone again. That is the trade
   the ruling made. The layer toggle row queued as BA8 is the one item on file
   that would put the layers on a control instead.
   ============================================================ */

/* how far in each layer is, 0 to 1, over a ramp of its own threshold. */
function coreLayerAt(i,z){
 var t=CORE_STEP[i];
 return Math.max(0,Math.min(1,((z||1)-t)/(t*0.42)));}
function coreLayerA(i){return coreLayerAt(i,S.zoom||1);}
/* how far the core has opened, which the drawing reads */
function coreOpen(){return Math.max(coreLayerA(0),coreLayerA(1),coreLayerA(2));}
/* and what it has resolved, by name. The names fed the line under the depth
   bar until BA2 cut that line. They stay, because the functional gate holds
   the order the layers arrive in by them. */
const CORE_LAYER_NM=['the triad','the seven assemblage points','the twenty one laws'];
function coreResolved(){
 var n='';
 for(var i=0;i<CORE_STEP.length;i++) if(coreLayerA(i)>0.5)n=CORE_LAYER_NM[i];
 return n;}
/* ONE FEATHER. A rachis out from the centre, barbs either side thinning to
   the tip, and a vane behind them at low alpha so a dense layer still reads
   as a shape rather than as a scribble. len is the reading. */
/* A LITTLE LARGER, AND ON ONE SCALE. FV, his words: "I want the feathers a
   little bit bigger." A feather's length is its reading and cannot grow on
   its own without lying, so the growth comes from two places that were
   already wrong. All three layers now reach the same rim, 0.93 of the core:
   the seats stopped at 0.86 and the triad at 0.80 while the quarter rings
   behind them are drawn at 0.93, so a seat at a true 10 read as 9.25 against
   its own gridlines, DESIGN-feathers.md defect one. And each vane is about a
   fifth wider. ui/rings.js reads this same table for Frames and Dial, so the
   three pictures draw one feather. */
const FEATH={reach:0.93, law:0.045, seat:0.12, triad:0.22,
 /* THE THREE LAYERS NEVER SHARE A BEARING. 21 is 3 times 7, so at rest law
    3k sat on seat k and law 7i on triad i, eleven pairs drawn on top of each
    other whenever the spin is zero, which is always under reduced motion and
    always on Frames and Dial, whose pictures do not turn: DESIGN-feathers.md
    defect two. The laws sit half a law step round, which puts every law 8.6
    degrees off the nearest seat. The triad sits a quarter of a law step
    round, a 84th of a turn, which a search over every phase in the triad's
    third of a circle found is the widest clearance there is from both other
    layers: 4.3 degrees. Worked, not assumed; a half seat step, the first
    choice, put triad 0 exactly on law 1. */
 lawPh:Math.PI*2/42, triadPh:Math.PI*2/84};
function coreFeather(a,len,wid,col,al){
 if(len<=1||al<=0.01)return;
 var ca=Math.cos(a), sa=Math.sin(a), nx=-sa, ny=ca;
 var bx=CX+ca*len*0.05, by=CY+sa*len*0.05;
 var tx=CX+ca*len, ty=CY+sa*len;
 /* the vane */
 g.beginPath();
 g.moveTo(bx,by);
 g.quadraticCurveTo(CX+ca*len*0.42+nx*wid, CY+sa*len*0.42+ny*wid, tx,ty);
 g.quadraticCurveTo(CX+ca*len*0.42-nx*wid, CY+sa*len*0.42-ny*wid, bx,by);
 g.closePath();
 g.fillStyle=rgba(col,al*0.22); g.fill();
 /* the barbs. each one a shallow V pointing out, widest at the middle of the
    feather and closing at both ends, which is the shape of a real vane. */
 var n=Math.max(4,Math.min(11,Math.round(len/7)));
 g.lineWidth=Math.max(0.7,wid*0.14); g.strokeStyle=rgba(col,al*0.62);
 for(var i=1;i<=n;i++){
  var f=i/(n+1), px=CX+ca*len*f, py=CY+sa*len*f;
  var bw=wid*Math.sin(f*Math.PI);
  g.beginPath();
  g.moveTo(px-nx*bw,py-ny*bw);
  g.quadraticCurveTo(px+ca*len*0.05,py+sa*len*0.05,px+nx*bw,py+ny*bw);
  g.stroke();}
 /* the rachis */
 g.beginPath(); g.moveTo(bx,by); g.lineTo(tx,ty);
 g.strokeStyle=rgba(col,al*0.98);
 g.lineWidth=Math.max(1,wid*0.24); g.lineCap='round'; g.stroke(); g.lineCap='butt';}
/* the three layers, clipped to the shell so nothing leaks past the rim */
function coreInside(r,cr0){
 var a0=coreLayerA(0), a1=coreLayerA(1), a2=coreLayerA(2);
 if(a0+a1+a2<=0)return;
 var spin=REDUCED?0:S.t*0.05;
 g.save();
 g.beginPath(); g.arc(CX,CY,cr0*0.985,0,TAU); g.clip();
 /* THE SCALE, SO A LENGTH CAN BE READ. Every feather runs from the centre out
    by its own value over ten, so the rim is ten and a feather reaching a third
    of the way is a three. Without the rings that is a texture; with them it is
    a chart, and the difference is whether a person can answer "how much" by
    looking. Four rings, quarter steps, at the alpha of the faintest layer
    currently in. */
 var ink=INK();
 [0.25,0.5,0.75,1].forEach(function(f){
  g.beginPath(); g.arc(CX,CY,cr0*0.93*f,0,TAU);
  g.strokeStyle=rgba(ink,0.055+(f===0.5?0.05:0)); g.lineWidth=1; g.stroke();});
 /* 3. the laws, finest and furthest back, so the coarser layers read over
    them rather than under. */
 if(a2>0)SI.forEach(function(l,i){
  /* the law as CQ reads it, answer and release lift together. This drew the
     bare answer, so a released law's feather stayed where the answer put it
     while CQ moved, and the gap grew with every release. */
  var v=(+lawNow(l.nm)||0)/10;
  coreFeather(i/SI.length*TAU-Math.PI/2+FEATH.lawPh+spin, cr0*FEATH.reach*v, cr0*FEATH.law, bc(l.b), a2*0.75);});
 /* 2. the seven seats */
 if(a1>0)BANDS.forEach(function(b,i){
  var v=bandIg(b)/10;
  coreFeather(i/BANDS.length*TAU-Math.PI/2-spin*0.6, cr0*FEATH.reach*v, cr0*FEATH.seat, bc(b), a1*0.80);});
 /* 1. the triad. vitality, awareness, will: the three the energy read means. */
 if(a0>0)[[r.X,'Sacral'],[r.Y,'3rd Eye'],[r.Z,'Solar']].forEach(function(x,i){
  coreFeather(i/3*TAU-Math.PI/2+FEATH.triadPh+spin*0.3, cr0*FEATH.reach*x[0], cr0*FEATH.triad, bc(x[1]), a0*0.95);});
 g.restore();}
function solCore(r,base){
 const coh=r.CQ/100, breathe=REDUCED?0:Math.sin(S.t*1.4)*.05;
 /* below the median the soul shrinks. above it, it grows. 50 is neutral. */
 var sz = coh<0.5 ? lerp(0.34,0.72,coh/0.5) : lerp(0.72,1.06,(coh-0.5)/0.5);
 var open=coreOpen();
 /* THE CORE GROWS AS IT OPENS. An exploded view needs somewhere to explode
    into: at a low reading the sphere is small by design, and three layers of
    detail inside something that size is a smudge. Opening it is the gesture
    that asks for the parts, so the sphere gives them room. It is the one
    dimension on the wheel that is not a reading, and it is not pretending to
    be: the lengths inside it are the reading and they scale with it. */
 /* THE CORE BLOOMS LAST, once the ring is whole, because the core is what the
    ring adds up to. It arrives out of nothing rather than out of small, so
    the ring is briefly a ring around an empty middle, which is the moment the
    figure reads as assembled rather than revealed. */
 /* out of a third, never out of nothing. A core at zero is a reading that has
    vanished, and this figure is the only thing on the surface. */
 const ce=0.34+0.66*enterA(ENTER_CORE,ENTER_SPAN);
 const cr0=base*sz*(1+breathe)*(1+open*0.95)*ce;
 var gc=cqRamp(r.CQ);
 /* the glow is earned. nothing below the median, then it opens out. */
 var glow = coh<=0.5 ? 0 : (coh-0.5)/0.5;
 const halo=g.createRadialGradient(CX,CY,cr0*.90,CX,CY,cr0*(1.18+glow*1.5));
 halo.addColorStop(0,rgba(mixc(gc,[255,255,255],.35),glow*0.92));
 halo.addColorStop(.14,rgba(gc,glow*0.6));
 halo.addColorStop(.42,rgba(mixc(gc,[0,0,0],.4),glow*0.18));
 halo.addColorStop(1,rgba(gc,0));
 g.fillStyle=halo;g.beginPath();g.arc(CX,CY,cr0*(1.18+glow*1.5),0,TAU);g.fill();
 /* THE SHELL OPENS. Opaque until zoom asks, then down to a wash, so what is
    inside reads as inside. A dark base goes under it first, because a wash
    over the wheel's own web would let the chords show through the sphere. */
 if(open>0){g.beginPath();g.arc(CX,CY,cr0,0,TAU);
  g.fillStyle=rgba(LIGHT()?(COOL()?[247,250,254]:[250,249,245]):[16,17,25],0.90*open);g.fill();}
 g.beginPath();g.arc(CX,CY,cr0,0,TAU);g.fillStyle=rgba(gc,1-open*0.62);g.fill();
 g.lineWidth=Math.max(1.2,cr0*.05);g.strokeStyle=rgba(mixc(gc,[0,0,0],.45),.9);g.stroke();
 coreInside(r,cr0);

 var sh=g.createRadialGradient(CX-cr0*.3,CY-cr0*.42,cr0*.04,CX-cr0*.1,CY-cr0*.15,cr0*.95);
 sh.addColorStop(0,rgba(mixc(gc,[255,255,255],.4),.45*(1-open)));
 sh.addColorStop(.55,rgba(gc,0));
 g.fillStyle=sh;g.beginPath();g.arc(CX,CY,cr0,0,TAU);g.fill();
 /* the specular. it is the one mark that says solid, so it goes when the
    sphere stops being solid. */
 if(open<0.98){
  g.beginPath();g.arc(CX-cr0*.3,CY-cr0*.36,cr0*.24,0,TAU);
  g.fillStyle='rgba(255,255,252,'+(lerp(.28,.85,coh)*(1-open)).toFixed(2)+')';g.fill();}
 g.beginPath();g.arc(CX,CY,cr0,0,TAU);
 g.strokeStyle=rgba(mixc(gc,[255,255,255],.5),lerp(.4,.95,coh));g.lineWidth=1.4;g.stroke();
 /* THE CORE PRINTS NOTHING UNTIL SOMETHING IS READ. With nothing held and no
    law measured, CQ comes out 36 from the defaults on the twenty one laws.
    compute already refuses to name a band on that, and the rail already says
    not read yet, but the core was still printing 36 in the largest type on
    the screen to somebody who had not typed a word. The same reading of the
    same defaults, said two ways on one screen. A dash is the honest glyph. */
 /* the number gives ground as the interior comes in, but it never leaves:
    the parts are what the number is made of and losing it loses the point.
    A backing disc keeps it legible over the feathers. */
 /* The number gives up most of its size once the parts are showing, because
    by then the parts are what is being read and the number is the caption.
    It never goes: the parts are what the number is made of. */
 /* THE NUMBER COMES OFF THE CORE, and the comment above is the argument it
    beat for a long time: the parts are what the number is made of, so losing
    the number loses the point. Two later rulings outrank it.

    No text over the hero graphic, ever. The wheel is the hero graphic of this
    surface and the coherence figure was set in the middle of it, at up to
    half the core's diameter.

    THE OWNER REVERSED THIS AND HE IS RIGHT. "What happened to my CQ number at
    the centre of my circle? It's gone." The rule is his and so is the
    reversal, and the distinction that resolves it is worth writing down:
    a caption floating over a picture is text on the hero, and a figure at the
    centre of the thing that figure describes is the hero labelling itself.
    The core IS coherence. The number in the middle of it is not sitting on
    top of the drawing, it is the drawing saying its own name.

    The other half of the old argument still stood and is kept: coherence was
    printed four times on one screen, and the tier word is coherence restated
    in a word. The core takes the number back and the tier word stays where it
    went, so it is said twice and not four times.

    THAT COUNT WAS WRONG ON THE DAY IT WAS WRITTEN. Measured 25 September on
    the build that wrote it, a54a16b: the figure was also in the strip, beside
    the compass marker and at the head of the rail, so four numbers and the
    word, all on one screen at 1600. It is four today. Each of the other three
    was put there by a ruling of its own, so none of them goes on the strength
    of this paragraph. Which stay is his call, and it is on the backlog (BO5).

    It goes back the way the rest of this product states a figure. Large, in
    the tier's own colour, with its scale under it in small type, because
    every number says what it is out of. And it is suppressed on an unread
    field, because a percentage is never printed off a default. */
 /* AND THE NUMBER GOES ON LAST. It was drawn before coreInside and the
    feathers painted straight over it, so the core showed the scale line with
    nothing above it. A screenshot caught it; the pixel counts did not,
    because they could not tell the number from the sphere. */
 if(!r.unread){
  var cqc=(typeof TIERCOL!=='undefined'&&TIERCOL[r.tier])||'#'+gc.map(function(n){
    return ('0'+Math.round(n).toString(16)).slice(-2);}).join('');
  var big=Math.max(15,Math.min(cr0*0.52,64));
  g.save();
  /* A BACKING DISC, because the number sits at the centre of the feathers and
     the feathers radiate from exactly there. Drawn last it was on top and
     still unreadable, tangled in twenty one strokes of similar weight. The
     disc is the core's own colour darkened rather than a panel, so it reads as
     the middle of the sphere going deeper and not as a label pasted on it.

     Sized off the type rather than off the core, so it is always exactly as
     big as the thing it has to carry. */
  /* THREE FLAT DISCS, NOT A GRADIENT. The first cut built a radial gradient
     here, and a gradient is allocated fresh on every frame of an animation
     loop. Measured cost: the Field fell to 21.7 frames a second under dark and
     9.4 under snow, against a floor the design gate holds. Three stacked arcs
     at falling alpha give the same soft edge for three fills and no allocation
     at all. */
  var pad=big*0.62, bk=mixc(gc,[0,0,0],.62);
  g.beginPath();g.arc(CX,CY,pad*1.25,0,TAU);g.fillStyle=rgba(bk,.34);g.fill();
  g.beginPath();g.arc(CX,CY,pad*1.02,0,TAU);g.fillStyle=rgba(bk,.42);g.fill();
  g.beginPath();g.arc(CX,CY,pad*0.78,0,TAU);g.fillStyle=rgba(bk,.52);g.fill();
  g.textAlign='center'; g.textBaseline='alphabetic';
  g.fillStyle=cqc;
  g.font='500 '+big.toFixed(1)+'px Onest, system-ui, sans-serif';
  /* a percent, 17 October, percent phase 2: fmtPct('cq'), the registry's
     form, so the core says what the ring at the foot of the stage says */
  /* THE FIGURE WAITS FOR THE LAST LAW, CQX item 7, 18 December (cqSuff,
     engine/compute.js, says why). While a law is open the core says how much
     is in, never under the product's eleven pixel floor. Its meaning is the
     core's hover (ui/ui.js, h.k core), not a line beside it. */
  /* MEASURED ON THE FIRST CUT, AND IT FAILED TWICE. Set in the figure's own
     colour the word vanished: with no tier yet that colour is the sphere's
     own, so it was red on red. And set on one line at the floor it ran past
     the sphere at both widths. So it is ink, as the scale line under a figure
     is, on one line or two, fitted inside the sphere, and where two lines at
     eleven pixels still do not fit, a phone's smallest core, it is the dash
     and the word stays on the hover. */
  var su=cqSuff(r);
  if(su.show)g.fillText(fmtPct('cq',r.CQ), CX, CY+big*0.30);
  else{
   var sp=su.word.lastIndexOf(' '), wl=null, wz=0, wide=cr0*1.6, tall=cr0*1.3;
   [[su.word],sp>0?[su.word.slice(0,sp),su.word.slice(sp+1)]:[su.word]].some(function(L){
    for(var z=Math.max(11,big*0.42);z>=11;z-=.5){
     g.font='500 '+z.toFixed(1)+'px Inter, system-ui, sans-serif';
     var mw=0; L.forEach(function(x){mw=Math.max(mw,g.measureText(x).width);});
     if(mw<=wide&&z*1.2*L.length<=tall){wl=L;wz=z;return true;}}
    return false;});
   if(!wl){wl=['\u2013'];wz=Math.max(15,big*0.6);}
   g.fillStyle=rgba(INK(),.92);
   g.font='500 '+wz.toFixed(1)+'px Inter, system-ui, sans-serif';
   var y0=CY-(wl.length-1)*wz*0.6+wz*0.36;
   wl.forEach(function(x,j){g.fillText(x, CX, y0+j*wz*1.2);});}
  /* THE SCALE, ALWAYS. A bare 51 in the middle of a figure is the exact
     defect the number law exists for. It is drawn only when there is room
     for it to be legible, which is the eleven pixel floor the rest of the
     product holds. */
  var sm=big*0.26;
  if(sm>=11){
   /* INK() rather than ink. solCore has no `ink` in scope, drawWheel does, and
      the difference only showed above zoom 1 because below it the core is too
      small for this line to be drawn at all. It threw, the draw aborted, and
      every hit target on the surface went with it: 136 at zoom 1 and zero at
      2.3, 3.3 and 4.3. The functional gate caught it. */
   g.fillStyle=rgba(INK(),.5);
   g.font='400 '+sm.toFixed(1)+'px Onest, system-ui, sans-serif';
   /* the line "of 100" under the figure is gone: a count against a total.
      Round J13. */}
  g.restore();}
 HIT.push({k:'core',x:CX,y:CY,rad:cr0*1.5});
 /* THE TWO POLES INSIDE THE CIRCLE, on a phone. GF in TASKS.md, his words:
    "The heaven and hell ... shows up in the very bottom of the square. I want
    you to move that inside of the circle." The halo over the figure and the
    pitchfork under it, inside the sphere, in the compass's colours and by its
    rule for which is lit, the same pair frPoles in ui/rings.js puts in the
    core of Frames and Dial. They scale with the core, so a pinch is what
    brings them up to reading size, which is his next sentence: "when I zoom
    in I can actually see the heaven and hell, like where I'm heading
    towards." Pushed after the core, so the hit test, which reads HIT from
    the end, finds either pole before the core it sits in. */
 if(!r.unread&&phoneW()){
  var pgs=cr0*0.42, pup=r.CQ>=50, bigP=Math.max(15,Math.min(cr0*0.52,64));
  var ofL=bigP*0.26>=11?bigP*0.26*2.2:0;
  [['up',GL_HALO,CY-Math.max(cr0*0.62,bigP*0.43+pgs*0.45),GOLD,pup],
   ['dn',GL_FORK,CY+Math.max(cr0*0.60,bigP*0.30+ofL+pgs*0.55),PAL.Root,!pup]].forEach(function(p){
   poleGlyph(p[1],CX,p[2],pgs,hx(p[3]),p[4]?0.95:0.35);
   HIT.push({k:'pole',end:p[0],x:CX,y:p[2],rad:pgs*0.7});});}
 return cr0;}
/* a 24 unit glyph stroked at a size and a centre, ring not fill. coneGlyph in
   ui/cone.js does this at one fixed size for the compass; the core needs the
   size to follow the sphere, and it loads first. */
function poleGlyph(p,x,y,size,c,a){
 if(!p||a<0.06||size<2)return;
 var sc=size/24;
 g.save(); g.translate(x-size/2,y-size/2); g.scale(sc,sc);
 g.strokeStyle=rgba(c,a); g.lineWidth=Math.max(1.2,size*0.075)/sc;
 g.lineJoin='round'; g.lineCap='round';
 try{g.stroke(new Path2D(p));}catch(e){}
 g.restore();}

/* TWO GATES TOUCH, the one predicate verpArrows spreads its fan against and
   tests/collide.js holds it to, the way plateHit serves the name plates. A
   footprint is a disc (x, y, R) and the pill at its lower right (px, py, pw,
   ph). Four pixels is plateHit's own margin: two marks closer than that
   read as one at a glance. Disc to disc by centres, anything against a pill
   by the nearest point of the rectangle, so a pill tucked into the bay
   between two discs is not failed for a box corner it never paints. */
function gateHit(p,q){
 var M=4;
 function cr(cx,cy,r,x,y,w,h){
  var nx=Math.max(x,Math.min(cx,x+w)), ny=Math.max(y,Math.min(cy,y+h));
  return Math.hypot(cx-nx,cy-ny)<r+M;}
 function rr(a,b){return a.px<b.px+b.pw+M&&b.px<a.px+a.pw+M&&a.py<b.py+b.ph+M&&b.py<a.py+a.ph+M;}
 if(Math.hypot(p.x-q.x,p.y-q.y)<p.R+q.R+M)return true;
 if(cr(p.x,p.y,p.R,q.px,q.py,q.pw,q.ph)||cr(q.x,q.y,q.R,p.px,p.py,p.pw,p.ph))return true;
 return rr(p,q);}
window.gateHit=gateHit;
/* SIX GATES at the core. three higher above, three lower below, each a
   ring icon on a short stem. The ring closes by the share of the story that
   ran through that gate, the pill at its lower right says the number, the
   glyph says which gate without a word, and the name comes on hover and on
   click. No text is drawn over the wheel. The long labelled arrows were
   read as too long and as text hovering over the construct. */
function verpArrows(cr0){
 /* the six arrive with the core and just after it, because they are read off
    the core rather than off the ring */
 var ge=0.4+0.6*enterA(ENTER_CORE+80,ENTER_SPAN);
 var V=verpRead(), evid=V.some(function(v){return v.pct>0;});
 if(!evid) V=V.map(function(v){return {k:v.k,nm:v.nm,side:v.side,mult:v.mult,d:v.d,pct:0,n:0};});
 var hi=V.filter(function(v){return v.side==='higher';});
 var lo=V.filter(function(v){return v.side==='lower';});
 var ink=INK(), bgc=LIGHT()?(COOL()?[246,249,253]:[248,247,243]):[23,25,34];
 /* THE FAN SCALES WITH THE WHEEL, AND IS SPREAD UNTIL NOTHING IN IT TOUCHES,
    16 November. Every size here was a fixed pixel (a 13 disc, a 22 by 12
    pill, a 0.72 radian step, 34 past the core) tuned at 1600, where U is
    about 402. At 390 U is about 166, the core shrinks with it and the fan
    did not: measured on every persona at every depth, adjacent gates sat 32
    to 40 pixels apart centre to centre while one gate and its pill is 45
    wide, so each pill sat under its neighbour's disc and the six read as one
    knot over the 4%. So the parts scale by s, U against the unit they were
    tuned on, floored at 0.72 so the glyph stays near eleven pixels across; and
    the spacing is not a constant but solved: the step opens first, to a
    ceiling of one radian so the side gates stay above and below the core
    rather than beside it, then the radius grows, until gateHit (below, the
    one predicate tests/collide.js also asks) finds no two gates within four
    pixels. At 1600 on a roomy core the first try already clears and the fan
    draws where it always did. */
 var s=clamp(U/402,0.72,1), Rb=13*s, R=Rb*ge;
 var pwN=22*s, pwW=26*s, ph=12*s, STEP_MAX=1.0;
 var rr=cr0*1.3+34*s, step=0.72;
 function gateTxt(v){return evid?fmtPct('gate',v.pct):'–';}
 function gateTxtW(v){g.save();g.font='600 8.5px Onest, system-ui, sans-serif';
  var w=g.measureText(gateTxt(v)).width; g.restore(); return w;}
 /* a gate's footprint, disc and pill, at a bearing on the fan; drawn and
    tested from the same numbers so the gate never checks a shape it did not
    paint */
 function foot(v,i,n,up,rad,st){
  var a=(up?-Math.PI/2:Math.PI/2)+(i-(n-1)/2)*st;
  var x=CX+Math.cos(a)*rad, y=CY+Math.sin(a)*rad;
  /* the pill scales with the rest but never narrower than its own figure
     plus three a side: the first cut scaled it flat and "100%" at 8.5
     overran a pill 19 wide at 390 */
  var pw=Math.max((evid&&v.pct>=100)?pwW:pwN,gateTxtW(v)+6);
  return {a:a,x:x,y:y,R:Rb,px:x+Rb-3*s,py:y+Rb-5*s,pw:pw,ph:ph};}
 function fan(rad,st){
  return hi.map(function(v,i){return foot(v,i,hi.length,true,rad,st);})
   .concat(lo.map(function(v,i){return foot(v,i,lo.length,false,rad,st);}));}
 for(var tries=0;tries<60;tries++){
  var F=fan(rr,step), clash=false;
  for(var fa=0;fa<F.length&&!clash;fa++)for(var fb=fa+1;fb<F.length;fb++)
   if(gateHit(F[fa],F[fb])){clash=true;break;}
  if(!clash)break;
  if(step<STEP_MAX)step=Math.min(STEP_MAX,step+0.04); else rr+=2*s;}
 /* published for tests/collide.js, the way __PLATES is: the footprints at
    full size, which is what the fan settles to once the entrance is over */
 window.__GATES=fan(rr,step);
 function gate(v,i,n,up){
  var ft=foot(v,i,n,up,rr,step), a=ft.a;
  var x=ft.x, y=ft.y;
  var c=up?hx(PAL.Heart):hx(PAL.Root), f=v.pct/100;
  /* the stem. its weight is the share, its length is fixed and short */
  g.beginPath();g.moveTo(CX+Math.cos(a)*cr0*1.12,CY+Math.sin(a)*cr0*1.12);
  g.lineTo(x-Math.cos(a)*(R+3),y-Math.sin(a)*(R+3));
  g.strokeStyle=rgba(c,(evid?.25:.40)+f*.6);g.lineWidth=1+f*3;
  g.lineCap='round';g.stroke();g.lineCap='butt';
  /* the ring. a dim track, then the share closing clockwise from the top */
  g.beginPath();g.arc(x,y,R,0,TAU);g.fillStyle=rgba(bgc,.92);g.fill();
  g.beginPath();g.arc(x,y,R,0,TAU);
  g.strokeStyle=rgba(c,evid?.22:.42);g.lineWidth=2.4;g.stroke();
  if(f>0){g.beginPath();g.arc(x,y,R,-Math.PI/2,-Math.PI/2+TAU*f);
   g.strokeStyle=rgba(c,.95);g.lineWidth=2.4;g.lineCap='round';g.stroke();g.lineCap='butt';}
  /* the glyph */
  /* THE GLYPH IS LEGIBLE WHETHER OR NOT THERE IS A STORY. Ruled: "our six
     axis icons, they are barely visible." They were drawn at half alpha on
     any profile with no story run, which is most profiles most of the time,
     and half alpha on a dark wheel is the difference between a control and a
     smudge. A thing that has not been read yet still has to be seen: that is
     how a person learns it exists and presses it. */
  var gz=15*s, P=new Path2D(GATEGLYPH[v.k]), sc=gz/24;
  g.save();g.translate(x-gz/2,y-gz/2);g.scale(sc,sc);
  g.lineWidth=1.9/sc;g.lineCap='round';g.lineJoin='round';
  g.strokeStyle=rgba(ink,evid?.95:.82);g.stroke(P);g.restore();
  /* AND THE PILL IS ALWAYS THERE. Ruled in the same breath: they carry no
     pill with the percent. It was drawn only once a story had run, so the one
     thing telling a person what the ring is measuring appeared and
     disappeared. It appears always and holds a dash when nothing has been
     read, which is the pattern this product already uses everywhere else: the
     figure is never invented, and the absence is said rather than hidden. */
  /* 8.5 IS UNDER THE 11 FLOOR, KNOWINGLY, AND IT CANNOT RISE HERE ALONE.
     Tried on 25 September: 11px needs a pill 15 tall and as wide as its label
     plus eight, 34 for "88%" and 39 for "100%", and the fan has no room for
     it. Measured over every reference case at every depth, a pill already
     sits under the next gate's disc in 12 of 60 frames at 1600 and 49 of 60
     at 390 at this size. At 11 a two digit share does it in 32 of 60 at 1600
     and every frame at 390, and at CQ 0 the lower left pill covers the lower
     middle gate's glyph. The size goes up when the fan makes room for it (rr
     above, and reviews/AD-field.md section 2.6), which is a layout decision
     and not a constant. */
  {var px=ft.px, py=ft.py, pw=ft.pw;
   roundRect(px,py,pw,ph,ph/2);
   g.fillStyle=evid?rgba(c,1):rgba(ink,.22);g.fill();
   /* the figure keeps its 8.5 at every width: s shrinks the pill round it
      only as far as the figure's own measured width allows, foot() above */
   g.save();g.font='600 8.5px Onest, system-ui, sans-serif';
   g.textAlign='center';g.textBaseline='middle';
   g.fillStyle=evid?rgba(bgc,1):rgba(ink,.72);
   g.fillText(gateTxt(v),px+pw/2,py+ph/2+.5);g.restore();}
  HIT.push({k:'gate',v:v,x:x,y:y,rad:R+9});}
 hi.forEach(function(v,i){gate(v,i,hi.length,true);});
 lo.forEach(function(v,i){gate(v,i,lo.length,false);});
 if(evid){
  var top=V.slice().sort(function(a,b){return b.pct-a.pct;})[0];
  /* a second line under this read "costs x0.70 on everything held", the
     multiplier the action drill printed too. Nothing held is multiplied by a
     gate (engine/verp.js), so both are gone. */
  if(top.pct>=34){
   txt('defaults to '+top.nm.toLowerCase(),CX,CY+rr+R+22,13,
    top.side==='higher'?hx(PAL.Heart):hx(PAL.Root),.95,600);}}}

/* ============================================================
   THE WHEEL, four depths. A complexity ladder, not four skins.
   Each step adds exactly one named layer. D is the maximum.
   The three quotients own three elements at every depth:
     CQ  the core, and how far the light reaches
     DQ  the wash, area of effect
     SQ  depth of any single segment
   ============================================================ */
/* THE FOUR DEPTHS ARE NAMED FOR WHAT THEY ADD.

   They were Charge, Cluster, Chain, Blueprint, and two of those four are
   words this product does not define anywhere else. A cluster of what: a
   saboteur is a pattern, not a cluster, and nothing in the codex calls it
   one. Chain is undefined entirely. Charge reads as the thing an individual
   address holds, which it also is, so at the top of a depth ladder it is
   ambiguous with itself.

   The ruling is that a menu word describes exactly what the thing does. Each
   depth adds one layer of the architecture, so each is named for the layer it
   adds, in words the product already uses everywhere else:

     Charge      the three quotients and the addresses carrying them
     Patterns    the saboteurs, which is what the rail has always called them
     Chains      how a pattern compounds into a complex, a hyper complex and
                 a super complex. Drawn as chords, which is why the word
                 survives at all
     Blueprint   domains and laws, and this one already landed. It named
                 masks as well until they left the Field for the Body's
                 figure, CH in TASKS.md

   Blueprint keeps its name because it is the one the owner said he
   understood, and because the rail already calls those blueprint domains.

   A word alone cannot carry a definition, so each depth now has one. Menu is
   one word. Definition is on demand. */
const VIEWS=[
 {k:'A',nm:'Charge',    layers:'the core, 108 addresses and 4 field anchors, the wash',
  /* "SHADOW WEIGHT" WAS WRONG, 15 November. The wash here is DQ, the charge
     held on the 112 addresses; Shadow (the left rail's own word) is 100
     less CQ and carries no weight of its own. His words: "SQ is within
     DQ... neither is Shadow's weight." One word for one quantity, so this
     reads charge weight, DQ's own name, not Shadow's. */
  tip:'What you are carrying, and where. The core is coherence, the ring is your 108 addresses and 4 field anchors, the wash is charge weight.'},
 {k:'B',nm:'Patterns',  layers:'charge, plus the points named, the fetters and the saboteurs',
  tip:'The nine fetters and the saboteurs running on top of the charge. Each bead is one, and the threads show which addresses built it.'},
 {k:'C',nm:'Chains',    layers:'patterns, plus complexes, hyper, super, archetypes',
  tip:'How a pattern compounds. Saboteur into complex into hyper complex into super complex, inward, each built from the one outside it.'},
 {k:'D',nm:'Blueprint', layers:'chains, plus 19 domains, 21 laws',
  tip:'What was there before any of it. Nineteen domains, and the twenty one laws underneath the whole reading.'}];

/* ATOMIZING. Zoom used to magnify the same picture, and the depth ladder was
   a separate control for the same idea: how much of the construct is drawn.
   They are one idea. Past a threshold the next layer resolves, because at 3x
   there is room on the ring for names that cannot fit at 1x.

   Zoom only ever ADDS. The depth buttons set the floor, so a person who chose
   Charge still sees Charge when they zoom back out, and nothing a person
   selected is ever taken off the screen by a gesture. */
const ZOOM_STEP=[1,2.2,3.2,4.2];
/* the ceiling setZoom holds, named here because the glass bar's reframe
   circle reads how far in the wheel is against it, and a second 7 typed into
   the bar is a number that drifts from the first */
const WHEEL_ZOOM_MAX=7;
/* ============================================================
   THE LADDER BECOMES LAYERS. Ported from proto/glassbar, DK through ED in
   TASKS.md, and ported because EV said it plainly: every round of it was
   reported done while being true only of the prototype, so the Field he
   opened still carried the depth row it replaced.

   His words: "it can turn everything on and off, and this would be
   consistent across all the tools, saboteurs, complexes, hyper complexes,
   turn them all on and off." So every layer is its own switch, on the glass
   bar in ui/fieldbar.js, and one set of switches drives all three pictures.

   THE FOUR DEPTHS SURVIVE AS PRESETS AND AS GEOMETRY. Each is the one before
   plus what it adds, read off VIEWS above so the four words keep their four
   definitions. LAYSET is null while the person is on a preset, and then the
   set is whatever S.view names, which is why every check that sets S.view and
   draws still gets exactly the depth it asked for. A press on one switch
   copies the preset and becomes the person's own set, and a set that lands
   back on a preset goes back to being that preset, so there is one state and
   never two that disagree about which depth is up.

   THE RING MAKES ROOM FOR WHAT IS ON. effView was the depth plus what zoom
   reached, and it is now the depth the visible set needs room for: the
   saboteurs sit on a ring that does not exist at Charge, and the domains sit
   outside a shell that has to shrink to let them in. On a preset this is the
   same number effView always returned.

   ZOOM STILL ADDS, ON THE WHEEL ONLY, as it shipped. The prototype asked him
   whether it should, with "only closer" as its default, and he has not ruled,
   so the shipped behaviour stands and the bar marks a layer zoom brought in
   rather than hiding the fact. It never takes off a layer the person chose. */
/* MASKS ARE NOT A LAYER. They were the second switch at Blueprint, a ring
   band on all three pictures, and he ruled them off every sub menu and onto
   the figure, CH in TASKS.md. The Body page draws them, bmDrawMasks in
   ui/map.js, and nothing here or on the glass bar switches them.
   The key character is the super complexes' switch. It kept the rung's old
   name on 23 October, when the owner gave the word Character to the whole
   of it, because a key is identity; ui/fieldbar.js says why in full. */
const LAYADD=[['addresses','laws','gates','shadow','stories'],['seats','saboteurs','fetters'],
 ['complexes','hyper','character','archetypes'],['domains']];
var LAYSET=null;
function layPreset(i){var s={};for(var j=0;j<=i&&j<LAYADD.length;j++)LAYADD[j].forEach(function(k){s[k]=1;});return s;}
function layChosen(){return LAYSET||layPreset(S.view|0);}
function layNeeds(set){for(var i=LAYADD.length-1;i>0;i--)if(LAYADD[i].some(function(k){return set[k];}))return i;return 0;}
/* which preset a set is, or -1 for a set of the person's own */
function layWhich(set){for(var i=0;i<LAYADD.length;i++){var p=layPreset(i);
 if(Object.keys(p).length===Object.keys(set).length&&Object.keys(p).every(function(k){return set[k];}))return i;}
 return -1;}
function layReached(){var out={},on=layChosen(),z=S.zoom||1,extra=0;
 if(typeof FVIEW!=='undefined'&&FVIEW!=='wheel')return out;
 for(var i=1;i<ZOOM_STEP.length;i++)if(z>=ZOOM_STEP[i])extra=i;
 /* ONLY THE DEPTHS PAST THE ONE THE SET ALREADY NEEDS. The prototype walked
    from the first depth, which on a preset changes nothing because every
    layer below it is on; on a set of the person's own it put back every layer
    they had switched off below that depth. Measured with Laws off at
    Blueprint on the wheel: 21 law targets before the press and 21 after. */
 var from=layNeeds(on), top=Math.min(LAYADD.length-1,from+extra);
 for(var j=from+1;j<=top;j++)LAYADD[j].forEach(function(k){if(!on[k])out[k]=1;});
 return out;}
/* WHAT IS DRAWN IS WHAT IS CHOSEN, AND WHAT THE PLAN MAY SEE. The tier ruling of
   1 October: a person below tier one cannot see what is running them, and the
   saboteur, complex, hyper and super complex layers are the Field's picture of
   exactly that. Taken out here, after the person's own set and after what zoom
   brings in, so there is one place a locked layer stops being drawn and the
   wheel, Frames and Dial all inherit it, because all three ask layVisible and
   nothing else. layChosen is left alone on purpose: the set a person chose is
   theirs, so a layer they had on comes back the moment the plan covers it, and
   effView, which sizes the rings off this set, stops making room for a ring
   that is not there. lockFor answers null for a layer that is not a rung, so
   addresses, laws and the rest are never touched. */
function layVisible(){var s={},on=layChosen(),rc=layReached(),k;
 for(k in on)s[k]=1; for(k in rc)s[k]=1;
 for(k in s){var g=lockFor(k); if(g&&!lockSees(g))delete s[k];}
 return s;}
function layerOn(k){return !!layVisible()[k];}
function layToggle(k){var s={},on=layChosen(),k2;for(k2 in on)s[k2]=1;
 if(s[k])delete s[k]; else s[k]=1;
 var i=layWhich(s); if(i>=0){S.view=i;LAYSET=null;} else LAYSET=s;}
function layPick(i){S.view=i;LAYSET=null;}
function effView(){return layNeeds(layVisible());}
/* ============================================================
   A LAYER ARRIVES AND LEAVES. FJ in TASKS.md, his words: "With my layers,
   where are my animations?" A switch on the glass bar put its layer on or
   took it off between one frame and the next, while the reading circles
   beside it already swept and counted into place (crMotion, FE).

   So a layer does what the Field did when it first assembled, on the same
   numbers: ENTER_SPAN, 380ms, eased out on a cubic, so it decelerates into
   place instead of stopping dead. It arrives as a sweep round the ring from
   twelve o'clock, clockwise, which is Root first and Crown last, the order
   the entrance takes the seats in, so a layer coming on reads as the body
   filling with it rather than a picture fading up. It leaves faster, 220ms
   on an ease in, because a thing leaving should not ask to be watched.

   THE RING MAKES ROOM IN THE SAME BREATH. The shell, the pattern ring, the
   core and the laws each sit at a radius set by how many rings are drawn,
   and those snapped when a switch changed the count. They travel now, on
   the same 380ms, so the domains coming on push the shell in rather than the
   shell jumping.

   A TARGET LANDS AT ONCE. A layer arriving is pressable from its first
   frame, and a layer leaving takes its targets with it on the press, so a
   pointer never finds a thing that is on its way out. Only the paint is in
   motion.

   A PERSON'S CHANGE MOVES, THE PROGRAM'S LANDS. A switch, the depth menu and
   a zoom gesture stamp LAY_GEST, and only a change within a moment of one
   animates. Loading a profile, restoring a view and every gate that sets a
   depth directly get the end state on the next frame, the way reduced motion
   always does: somebody who asked the machine to stop moving did not ask it
   to move less.
   ============================================================ */
/* read at call time and not copied here: ENTER_SPAN is declared further down
   this file, and a second 380 typed here would be a number that drifts */
const LAY_OUT=220, LAY_SWEEP=420;
var LAYF={}, LAYF_LAST=0, LAY_GEST=0, LGEO={v:null,from:0,to:0,t0:0};
function layGesture(){LAY_GEST=performance.now();}
function layMoving(now){return !REDUCED&&(now-LAY_GEST)<600;}
/* one reading per layer per frame: v is how present it is, sw how far round
   its arrival has swept, both 0 to 1 */
function layFade(V){
 var now=performance.now(), stale=(now-LAYF_LAST)>250; LAYF_LAST=now;
 LAYADD.forEach(function(grp){grp.forEach(function(k){
  var want=V[k]?1:0, f=LAYF[k];
  if(!f||stale){f=LAYF[k]={v:want,from:want,to:want,t0:now,sw:1};return;}
  if(f.to!==want){
   if(!layMoving(now)){f.v=f.from=f.to=want;f.sw=1;return;}
   /* a layer turned back on mid exit is already partly there, so it does not
      sweep round again from twelve */
   f.from=f.v; f.to=want; f.t0=now; f.sw=(want&&f.v<0.02)?0:1;}
  var e=now-f.t0;
  if(want){var k1=Math.min(1,e/ENTER_SPAN);f.v=f.from+(1-f.from)*(1-Math.pow(1-k1,3));
   var k2=Math.min(1,e/LAY_SWEEP);if(f.sw<1)f.sw=1-Math.pow(1-k2,3);}
  else{var k3=Math.min(1,e/LAY_OUT);f.v=f.from*(1-k3*k3);}});});
 return LAYF;}
/* the geometry's own travel, the effective depth as a real number between the
   four the arrays are written for */
function lGeo(L){var now=performance.now();
 if(LGEO.v===null||REDUCED||(now-LAYF_LAST)>250){LGEO={v:L,from:L,to:L,t0:now};return L;}
 if(LGEO.to!==L){if(!layMoving(now)){LGEO={v:L,from:L,to:L,t0:now};return L;}
  LGEO.from=LGEO.v;LGEO.to=L;LGEO.t0=now;}
 var k=Math.min(1,(now-LGEO.t0)/ENTER_SPAN);
 LGEO.v=LGEO.from+(L-LGEO.from)*(1-Math.pow(1-k,3));
 return LGEO.v;}
function lAt(arr,f){var i=Math.max(0,Math.min(arr.length-1,Math.floor(f))),j=Math.min(arr.length-1,i+1),t=f-i;
 return arr[i]+(arr[j]-arr[i])*t;}
function nzAng(a){while(a<-Math.PI)a+=TAU;while(a>Math.PI)a-=TAU;return a;}
/* ONE GROWN ADDRESS. The glyph of the axis it sits on, then at the deeper
   threshold its name and its two ends. Held reads outward from the ring and
   opposite inward, which is the protocol in one shape: release empties the
   first and replace fills the second, at the same address. */
function fetGrown(n,a,hw,r0,c,ld,fg,fn,rs){
 /* rs is this address's own shell radius, which the bend moves off R_SHELL */
 var RS=rs===undefined?R_SHELL:rs;
 var cf=CHILD.filter(function(x){return x.nm===n.cf;})[0];
 var gx=CX+Math.cos(a)*(r0+6), gy=CY+Math.sin(a)*(r0+6);
 /* the axis glyph, sized by charge, on the leading edge of the address */
 if(cf&&cf.ic&&fg>0.12){
  /* the glyph reads or it is not worth drawing. It is the one mark that says
     WHICH axis this address is standing on, which is the whole reason a person
     came in this close, so it gets size and contrast rather than a tint. */
  var sc=(11+ld*13)*fg/24;
  g.save(); g.translate(gx,gy); g.rotate(a+Math.PI/2); g.scale(sc,sc);
  g.translate(-12,-12);
  g.strokeStyle=rgba(mixc(c,[255,255,255],.72),fg*(0.55+ld*0.45));
  g.lineWidth=2.0/sc; g.lineJoin='round'; g.lineCap='round';
  g.stroke(new Path2D(cf.ic));
  g.restore();}
 /* an edge, so a grown address reads as one object with a boundary rather
    than as a gradient that happens to be brighter. It is a target now. */
 if(fg>0.3){arcP(r0,RS,a-hw,a+hw);
  g.strokeStyle=rgba(mixc(c,[255,255,255],.35),fg*(.18+ld*.35));
  g.lineWidth=1; g.stroke();}
 if(fn<=0.05)return;
 /* the pair. outward from the ring is what is held, inward is what is
    installed against it. Two bars, one axis, and the gap between them is the
    work left. */
 var hl=ld*U*.075*fn, pl=clamp((n.rep||0)/10,0,1)*U*.075*fn;
 if(hl>1){arcP(RS+2,RS+2+hl,a-hw*.62,a+hw*.62);
  g.fillStyle=rgba(c,.30+ld*.5); g.fill();}
 if(pl>1){arcP(r0-2-pl,r0-2,a-hw*.62,a+hw*.62);
  g.fillStyle=rgba(bc('Heart'),.28+(n.rep||0)/10*.5); g.fill();}
 /* the name. only the heaviest, because the collide gate is right that a ring
    of a hundred labels is a ring of no labels. */
 if(n.disp>=6&&fn>0.45)
  radialTxt(n.k,a,RS+9+hl,11.5,mixc(c,[255,255,255],.3),.6+fn*.4,600);}
var R_SHELL=0, R_EDGE=0;
/* ============================================================
   THE FIELD ASSEMBLES WHEN YOU LAND ON IT.

   His question: the field almost looks like a character, and the elements are
   separate, so what if they each moved into place. And a colour animation of
   the bands. As a one time event.

   So it is one, and it is the seven seats arriving in turn rather than a
   hundred and eight things fading up together. Root first and crown last,
   which is the order the body fills and the order every other reading in this
   product is given in, so the motion says something rather than decorating
   something. That sweep IS the colour animation of the bands: the seats are
   the rainbow, and taking them in turn is the only way to see that they are
   seven things and not one gradient.

   Each address swings the last few degrees into place and settles out of a
   slight lift, which is what makes it read as parts assembling rather than a
   picture fading up. The core blooms last, after the ring is whole, because
   the core is what the ring adds up to.

   ONE TIME, AND ONLY ON ARRIVAL. It runs when the Field is entered, not on
   every repaint, or a person dragging the wheel would watch it reassemble
   under their hand. Reduced motion gets the end state on the first frame:
   somebody who asked the machine to stop moving has not asked it to move
   less, which is the rule the rest of this build already keeps.
   ============================================================ */
/* MEASURED AND CUT DOWN. The first cut ran 1.9 seconds with the core absent
   for the first 1.28 of them, and the functional gate returned 44 failures
   because for well over a second the instrument genuinely was not there. The
   gate was right twice: a person landing on the Field and reaching for
   something in that window finds nothing either, and an entrance that has to
   be waited out is not an entrance, it is a loading screen.

   Under a second end to end now, and the core is never at nothing: it arrives
   out of a third of its size rather than out of zero, so the figure is
   complete from the first frame and what moves is how complete it looks. */
const ENTER_SPAN=380, ENTER_STAGGER=62, ENTER_CORE=300, ENTER_TOTAL=900;
var ENTER_T0=null, ENTER_SEEN=false;
/* HELD UNDER THE BOOT, AND STARTED AS IT LIFTS. ET in TASKS.md, measured: the
   app opens on the Field, so this was called at page load and ran from 263ms
   to about 1.2s while the boot sheet stood solid until 5.67s. Nobody had ever
   seen it on a first load. So while the sheet is up the entrance is held, the
   figure is drawn whole under it (enterA answers 1 while ENTER_T0 is null),
   and ui/panels.js calls enterLift the moment the sheet starts to lift, by
   its own fade, a press, or its floor. The switch from whole to assembling
   happens on a frame the sheet is still opaque over, so it is never seen. */
var ENTER_HELD=false, BOOT_LIFTED=false;
function enterLift(){
 BOOT_LIFTED=true;
 if(!ENTER_HELD)return;
 ENTER_HELD=false;
 /* a person who left the Field while the sheet was up gets the entrance on
    their first arrival instead, which setTab already asks for */
 if(typeof S!=='undefined'&&S.tab===TAB.FIELD)enterStart();}
function enterStart(){
 if(!BOOT_LIFTED&&!ENTER_SEEN&&document.getElementById('boot')){ENTER_HELD=true;return;}
 /* ONCE A SESSION, NOT ONCE A VISIT. Ruled: "as a one time event." It was
    firing on every arrival at the Field, so a person who stepped to Knowledge
    and back watched the figure assemble again, which turns an entrance into a
    tax on navigation. It also made every measurement of this surface a race,
    because anything that looked at the Field within 900ms of a tab change was
    measuring the animation rather than the figure. */
 if(ENTER_SEEN)return;
 ENTER_SEEN=true;
 /* null means never run, zero means run and finished. Both answer 1 from
    enterA, and only one of them is worth starting a clock for. */
 ENTER_T0=REDUCED?0:performance.now();}
function enterOver(){
 return ENTER_T0===null||ENTER_T0===0||(performance.now()-ENTER_T0)>ENTER_TOTAL;}
/* how far into its own arrival one part is, 0 to 1, eased out so everything
   decelerates into place instead of stopping dead */
function enterA(delay,span){
 if(ENTER_T0===null||ENTER_T0===0)return 1;
 var e=performance.now()-ENTER_T0-delay;
 if(e<=0)return 0;
 if(e>=(span||ENTER_SPAN))return 1;
 var k=e/(span||ENTER_SPAN);
 return 1-Math.pow(1-k,3);}
/* one seat's turn. Root is 0 and Crown is 6, so the sweep runs up the body. */
function enterSeat(b){
 var i=BANDS.indexOf(b); if(i<0)i=0;
 return enterA(i*ENTER_STAGGER,ENTER_SPAN);}

/* ============================================================
   THE TENSION RUNS. FJ in TASKS.md, his words: "Why aren't they like lines
   animating to show me which is the tension?"

   The lines were already there and already carried it, standing still. Each
   thread from an address to the pattern it builds hangs taut or slack by the
   person's susceptibility at that address, n.susc, the Domain Matrix, which
   the chord notes in drawWheel below define as this product's tension; each
   thread further in, pattern to complex to hyper complex to super complex,
   hangs by the weight of the thing at its outer end. That is geometry: it
   reads when you look for it and says nothing when you do not.

   So a pulse runs down every thread, from the outer end to the inner, which
   is the way a chain compounds, toward the core. Its speed is the tension,
   and it is a wave on a string, so it goes as the square root: a string
   pulled four times as hard carries a wave twice as fast. A taut thread
   carries short pulses close together and quick, a slack one a few, slow
   and faint. With the labels off, the busy lines are the tight ones, which
   is the whole reading. Nothing here is decoration: every speed, spacing and
   strength is t, the same number the sag of the line is drawn from.

   FORTY VIEWINGS. A pulse is seven pixels of a period of 48 to 96, so at any
   moment most of every line is at rest, and a slack line's pulse is set at
   under a third of a taut one's strength, so the field reads as a few wires
   live and not as a hundred crawling ants.

   Reduced motion draws none. The sag already says it, standing still.
   ============================================================ */
const PULSE_LEN=7;
var PUL=[], TIER_A=1;
/* THE PULSES RUN ON THE SHADOW WAVE, round OD. His words: "I also want the
   pulses to be dynamic and have their speed based off of the Shadow wave," and,
   shown the Field, "going through the lines or individual pulses, and I want
   that dynamic. The pulse is dynamic." Each thread's own speed still comes
   from its own tension, below; what is new is one clock they all run on, whose
   rate is the Shadow layer's. Shadow is DQ, the same figure drawAura's wash
   reads (dens), so a person carrying more shadow sees the threads run faster,
   and the wave is that layer's own slow breath: its swing grows with DQ, so a
   record with no shadow runs steady and a heavy one surges and eases.

   A CLOCK THAT IS INTEGRATED, NOT A MULTIPLIER ON S.t. Multiplying the clock
   by a rate that changes from frame to frame moves every dash by the change
   times the whole elapsed time, so the pulses would jump each time the rate
   moved. PUL_CLK adds each frame's own step at that frame's own rate, so the
   rate can move as it likes and no dash ever jumps.

   The three numbers are the whole tuning: PUL_LO and PUL_HI the rate at DQ 0
   and DQ 100 (1 is the speed before this round), PUL_WAVE how far the breath
   swings at DQ 100, PUL_WAVE_HZ how often. Reduced motion draws no pulses at
   all, so none of this runs there. */
const PUL_LO=0.7, PUL_HI=1.5, PUL_WAVE=0.22, PUL_WAVE_HZ=0.11;
var PUL_CLK=0, PUL_LAST=null;
function pulseRate(r){
 var dq=clamp((+(r&&r.DQ)||0)/100,0,1);
 return lerp(PUL_LO,PUL_HI,dq)*(1+PUL_WAVE*dq*Math.sin(S.t*TAU*PUL_WAVE_HZ));}
function pulses(list,r){
 if(REDUCED||!list.length)return;
 var step=(PUL_LAST===null||S.t<PUL_LAST)?0:(S.t-PUL_LAST);
 PUL_LAST=S.t; PUL_CLK+=step*pulseRate(r);
 g.save(); g.lineCap='round';
 for(var i=0;i<list.length;i++){var p=list[i],t=clamp(p.t||0,0,1);
  if(p.a<=0.01)continue;
  /* spacing and speed, both off t: the period from 96 slack to 48 taut, the
     speed from 16 to 84 pixels a second on the square root */
  var per=96-48*t, sp=16+68*Math.sqrt(t);
  /* a phase per thread off its own end, so neighbours never march in step */
  var ph=(((p.x0*12.9898+p.y0*78.233)%1)+1)%1*per;
  g.setLineDash([PULSE_LEN,per-PULSE_LEN]);
  g.lineDashOffset=-((PUL_CLK*sp+ph)%per);
  g.beginPath(); g.moveTo(p.x0,p.y0);
  if(p.qx!==undefined)g.quadraticCurveTo(p.qx,p.qy,p.x1,p.y1); else g.lineTo(p.x1,p.y1);
  g.strokeStyle=rgba(mixc(p.c,[255,255,255],.42),p.a*(0.28+0.72*t));
  g.lineWidth=Math.max(1.2,p.w*0.9);
  g.stroke();
  var flash=p.son?sonifyPulse('wire:'+p.son.key):0;
  if(flash>0){g.setLineDash([]);g.lineDashOffset=0;g.strokeStyle=rgba(mixc(p.c,[255,255,255],.65),p.a*.65*flash);g.lineWidth=Math.max(1.4,p.w*1.6);g.stroke();}
 }
 g.setLineDash([]); g.lineDashOffset=0; g.restore();}
/* THE THREAD UNDER A POINT, for the spark a live wire makes when the pointer
   arrives on it (ui/sound.js, the spark row). PUL is the list the frame just
   drew, so what can be touched is exactly what is on the glass: a tier still
   arriving or leaving is in it at its own strength, and a thread faded under
   a twentieth, the rest of the web under a selection, is not a wire a person
   can see and so is not one they can touch. PUL is filled whether or not
   reduced motion is on, because the threads are drawn either way and only
   the pulses on them stop. Each thread is walked as twelve straight pieces
   of its own curve, four pixels either side plus half its width. The answer
   is the thread's two ends, which do not shake, so the same wire is the same
   wire from one frame to the next while its middle trembles. */
const THREAD_NEAR=4;
function threadAt(x,y,semantic){
 for(var i=PUL.length-1;i>=0;i--){var p=PUL[i];
  if(!(p.a>0.05))continue;
  var near=THREAD_NEAR+(p.w||1)/2, ax=p.x0, ay=p.y0;
  for(var k=1;k<=12;k++){var u=k/12, bx, by;
   if(p.qx!==undefined){bx=(1-u)*(1-u)*p.x0+2*(1-u)*u*p.qx+u*u*p.x1; by=(1-u)*(1-u)*p.y0+2*(1-u)*u*p.qy+u*u*p.y1;}
   else{bx=p.x0+(p.x1-p.x0)*u; by=p.y0+(p.y1-p.y0)*u;}
   var dx=bx-ax, dy=by-ay, l2=dx*dx+dy*dy, s=l2?clamp(((x-ax)*dx+(y-ay)*dy)/l2,0,1):0;
   if(Math.hypot(x-(ax+dx*s),y-(ay+dy*s))<=near)
    {var key=Math.round(p.x0)+','+Math.round(p.y0)+','+Math.round(p.x1)+','+Math.round(p.y1);return semantic?(p.son||{key:key,ids:[]}):key;}
   ax=bx; ay=by;}}
 return null;}
/* ============================================================
   THE RING BENDS UNDER LOAD. GQ in TASKS.md, his words: "what I really like
   is how the field is distorted, which is exactly what would end up
   happening ... Please add that as part of the normal field." Ported from
   the Fringe mockup, proto/field/tension/src/d.js, GK item D, on its own
   numbers.

   The shell is a membrane and the charge on it is the load. Past five, an
   address is running hot and the ring gives under it. Five is LEVER_MU, the
   centre of the lever's bell in engine/compute.js, the point at which one
   address pulls half as hard as it can, so the line is the engine's and not
   a number typed here.

   THE BEND. Every hot address pushes the ring out a little just by being
   loaded, which is a standing bulge a third the size of a moving one. On top
   of that its direction: expanding bulges it the rest of the way out,
   collapsing pulls it in past its rest line into a dent. The bend spreads to
   the neighbours on a gaussian of 2.2 addresses and settles on an
   underdamped spring, w 14 and damping .42, so it arrives about a fifth past
   its mark and comes back inside half a second. That is follow through: the
   ring has mass.

   THE FRINGES. Outside the ring, five bands, the ones a photoelastic model
   shows under load. They crowd together where the stress is highest. While
   an address is expanding they are born at the ring and travel out, while it
   is collapsing they sink back in, and while it is steady they stand where
   they are and breathe on the Field's own 4.2 second wave. With the labels
   off, the fringes alone say where the load is and which way it is going.

   CROSSING FIVE IS THE EVENT, so it gets anticipation: the stress dips the
   wrong way for a few frames before it springs out on w 20 and damping .62,
   about 8 percent over and settled in 320ms.

   DIRECTION IS WHAT THIS RECORD HAS DONE SINCE IT WAS OPENED, and nothing
   older. The mockup drifted its loads on a clock, so every address was
   always rising or falling. A real charge moves only when a story lands, a
   release installs its opposite, a drag sets it, or an undo takes one of
   those back. So an address is expanding when its last change went up,
   collapsing when it went down, and steady until it changes. The record
   keeps no per address history (its history rows carry the sums), so a
   direction older than this session is not a thing it can say, and this
   does not pretend to.

   Reduced motion gets the end state: the bend at its mark, the fringes at a
   fixed phase, no travel and no breath. The chevrons and the four naming
   rules from the mockup are not ported. The rules are GK question 2, still
   his, and a chevron was the mockup's answer to a name appearing by pointer.
   ============================================================ */
const RUNHOT_AT=LEVER_MU, FR_BEND=0.06, FR_REST=0.35;
var RUNHOT_REC=null;
/* the direction of every address, kept against the record it was seen on,
   so a switch of record starts every address steady rather than reading the
   whole move from one person to another as a change in one of them */
function hotTrack(){
 var key=S.who+'|'+(S.rec==null?'':S.rec), fresh=key!==RUNHOT_REC;
 RUNHOT_REC=key;
 for(var i=0;i<W.length;i++){var n=W[i],v=+n.sq||0;
  if(fresh||n.frSq===undefined){n.frSq=v;n.frDir=0;continue;}
  /* a slow drag moves a charge by less than this a frame, and the baseline
     only moves when the difference does, so the drag still counts */
  var d=v-n.frSq;
  if(Math.abs(d)>=0.05){n.frDir=d>0?1:-1;n.frSq=v;}}}
function hotDir(n){return n.frDir>0?'expanding':(n.frDir<0?'collapsing':'steady');}
/* who is running hot, heaviest first. The list on Analytics reads this. */
function hotList(){
 hotTrack();
 return W.filter(function(n){return (+n.sq||0)>RUNHOT_AT;})
  .sort(function(a,b){return b.sq-a.sq;});}
/* how much stress an address carries, off its displayed charge: nothing at
   five, a visible step the moment it crosses, full at ten. The mockup's
   curve, unchanged. */
function frStress(v){return v>RUNHOT_AT?0.18+0.82*Math.pow((v-RUNHOT_AT)/(10-RUNHOT_AT),0.8):0;}
function fringeStep(dt){
 hotTrack();
 var N=W.length, i, n;
 for(i=0;i<N;i++){n=W[i];
  var v=+n.disp||0, tt=frStress(v);
  if(n.frT===undefined){n.frT=tt;n.frTv=0;n.frB=0;n.frBv=0;n.frPh=0;n.frPv=v;}
  if(REDUCED){n.frT=tt;n.frTv=0;}
  else{
   if(n.frPv<=RUNHOT_AT&&v>RUNHOT_AT)n.frTv-=1.4;
   var sub=Math.max(1,Math.ceil(dt/(1/120))), sd=dt/sub;
   for(var s=0;s<sub;s++){var acc=400*(tt-n.frT)-2*0.62*20*n.frTv;n.frTv+=acc*sd;n.frT+=n.frTv*sd;}
   if(n.frT<-0.08){n.frT=-0.08;n.frTv=Math.max(0,n.frTv);}}
  n.frPv=v;}
 /* the bend, spread, then sprung */
 for(i=0;i<N;i++){var dir=0,str=0;
  for(var j=-7;j<=7;j++){var m=W[(i+j+N)%N],k=Math.exp(-(j*j)/(2*2.2*2.2));
   dir+=k*m.frT*(m.frDir||0); str+=k*Math.abs(m.frT);}
  n=W[i]; n.frStr=clamp(str/1.6,0,1);
  dir=clamp(dir,-1.4,1.4);
  n.frDef=clamp(FR_REST*n.frStr+dir,-1.4,1.4);
  var tgt=n.frDef*U*FR_BEND; n.frTgt=tgt;
  if(REDUCED){n.frB=tgt;n.frBv=0;}
  else{var sub2=Math.max(1,Math.ceil(dt/(1/120))), sd2=dt/sub2;
   for(var s2=0;s2<sub2;s2++){var a2=196*(tgt-n.frB)-2*0.42*14*n.frBv;n.frBv+=a2*sd2;n.frB+=n.frBv*sd2;}
   /* the fringes travel with the direction only: a steady load stands */
   n.frPh+=dt*0.9*dir;}}}
/* the bands, one short arc per address so their strength follows the stress
   round the ring. Under the addresses, so every word and bar reads over them. */
function fringeDraw(shell){
 var N=W.length, z=S.zoom||1, sk=clamp((U/z)/440,0.5,1.2)*clamp(Math.sqrt(z),1,2.2);
 var t=REDUCED?0:S.t, lt=LIGHT(), half=TAU/N/2+0.002, fn=fetA(1);
 g.save(); g.lineCap='butt';
 for(var i=0;i<N;i++){var n=W[i];
  if(!(n.frStr>=0.03)||enterSeat(n.b)<1)continue;
  var gap=(10-6*n.frStr)*sk, f=REDUCED?0.5:(n.frPh-Math.floor(n.frPh));
  var br=REDUCED?1:0.82+0.18*Math.sin(TAU*t/4.2-n.i*0.12);
  /* past the held bar the fetter layer grows out of the ring, so the bands
     start where it ends rather than under it */
  var hb=(n.disp>=4)?fn*clamp(n.disp/10,0,1)*U*.075:0;
  var c=bc(n.b), lift=lt?mixc(c,[0,0,0],.3):mixc(c,[255,255,255],.55), ro=shell+(n.frB||0)+hb;
  for(var k=0;k<5;k++){
   var pos=k+f, al=Math.pow(n.frStr,1.3)*Math.sin(Math.PI*pos/5)*0.9*br;
   if(al<0.02)continue;
   g.beginPath(); g.arc(CX,CY,ro+4+pos*gap,n.ang-half,n.ang+half);
   g.strokeStyle=rgba(k%2?c:lift,al); g.lineWidth=(k%2?1.1:1.6)*(0.8+0.4*n.frStr); g.stroke();}}
 g.restore();}
/* the words' strength for this frame, off the wheel's own zoom, and put back
   whatever happens inside, so a throw cannot leave the next surface faded */
function drawWheel(r,L){
 TXT_A=txtZoomA(S.zoom);
 try{drawWheel0(r,L);}finally{TXT_A=1;}}
function drawWheel0(r,L){
 const ink=INK(),p=S.pin,gc=GOLDC();
 /* WHAT IS DRAWN, read once a frame. Every layer block below asks this and
    nothing else, so a switch on the glass bar reaches the wheel without the
    wheel knowing the bar exists. L is still the geometry: it is the depth the
    visible set needs room for, which is why it can gate the rings a layer
    sits on without ever disagreeing with V. */
 const V=layVisible();
 /* WHAT IS PAINTED, which is what is on plus what is still on its way out.
    D gates the paint and V gates the targets: lay() below draws a leaving
    layer with its hit records and labels thrown away, so nothing a person
    can press is ever mid exit. */
 const LA=layFade(V), D={};
 Object.keys(LA).forEach(function(k){D[k]=!!V[k]||LA[k].v>0.003;});
 const lay=function(k,fn){
  if(!D[k])return;
  var f=LA[k], on=!!V[k];
  if(on&&f.v>=0.999&&f.sw>=1){fn();return;}
  var keepH=HIT, keepL=LBL;
  g.save(); g.globalAlpha*=Math.max(0,Math.min(1,f.v));
  /* the sweep. a wedge from twelve o'clock, clockwise, as far round as the
     arrival has come */
  if(on&&f.sw<1){g.beginPath();g.moveTo(CX,CY);
   /* long enough to reach every corner from a centre panned anywhere */
   g.arc(CX,CY,Math.hypot(CW,CH)+Math.abs(CX)+Math.abs(CY),-Math.PI/2,-Math.PI/2+TAU*Math.max(0.001,f.sw));
   g.closePath();g.clip();}
  if(!on){HIT=[];LBL=[];}
  try{fn();}finally{if(!on){HIT=keepH;LBL=keepL;}g.restore();}};
 /* the geometry at the depth it is travelling through, not the one it is
    travelling to */
 const LF=lGeo(L);
 const shellR=lAt([U*.62,U*.68,U*.74,U*.78],LF);
 /* the shell radius, published once so the grown address can draw outside it
    without being handed four arguments it would only pass along. */
 R_SHELL=shellR;
 /* the pattern ring has no radius at Charge, where nothing is on it, so its
    first entry is its second: patterns arriving come in at their own ring and
    do not fly out of the core */
 const R={shell:shellR,arch:U*.60,sab:lAt([U*.56,U*.56,U*.545,U*.50],LF),cx:U*.425,hy:U*.335,
  sup:U*.255,dom:U*.93};
 /* FETTER SITS BETWEEN THE SHELL AND THE SABOTEUR RING, the real floor the
    chain above it runs on (engine/trace.js), so its radius is simply the
    midpoint of the two real radii either side of it rather than a new
    constant, and it moves with them at every depth without needing its own
    entry in lGeo. */
 R.fet=(R.shell+R.sab)/2;
 const coreBase=lAt([U*.30,U*.26,U*.20,U*.155],LF);
 /* THE RING'S OWN EDGE, the one line nothing may cross, ruled 26 September.
    The shell, or at Blueprint the domain ring outside it. Published for the
    collide gate, which holds every label inside it at every depth. */
 R_EDGE=(L===3)?R.dom:shellR;
 /* the halo a word inside the ring is stroked on, the stage's own ground */
 const halo=LIGHT()?(COOL()?'rgba(247,250,254,.88)':'rgba(250,250,247,.88)'):'rgba(16,16,16,.82)';

 /* --- chain chords, C and D --- */
 PUL.length=0;
 /* FETTER CHORDS, drawn before the compounding web below so they sit
    underneath it: fetter is the floor, not a link in the compounding chain
    (trace.js: "a fetter is the classification several addresses share...
    and carries no address-level content of its own"), so it gets the plain
    style the saboteur-to-address line already uses at L===1 below, one
    thread per real address into its own fetter, never the heavier
    weight/tension tier() machinery built for a thing that compounds. D
    gates it the same way lay() gates everything else: drawn only while
    fetters or their fade is still live. */
 /* AND NOT ON AN UNREAD FIELD, 21 November. Every other bead tier iterates
    r.sabs, r.cxs, r.hys or r.sups, which compute() leaves empty when nothing
    has been read, so those tiers fall silent on their own. The fetters iterate
    CHILD, a fixed table of nine, so on a blank device they drew nine coloured
    beads and a 0.14 alpha chord from every one of the 108 addresses into them.
    Lance reported it from a screenshot as data points trying to render with no
    profile selected, and it was: measured in a real Chromium on a blank
    profile, unread true, every fetter's charge 0, nine fet targets on the
    wheel. This gates on r.unread for the reason the law ticks below do: a read
    field with a fetter at nought is still structure and still draws. */
 if(D.fetters&&D.addresses&&!r.unread){
  var fetA2=LA.fetters.v;
  CHILD.forEach(function(c){
   var held=Math.min(1,(S.charge[c.nm]||0)/10), al=(0.14+held*0.34)*fetA2;
   if(al<=0.003)return;
   W.filter(function(n){return n.cf===c.nm;}).forEach(function(n){
    g.beginPath();g.moveTo(CX+Math.cos(n.ang)*R.shell*.92,CY+Math.sin(n.ang)*R.shell*.92);
    g.lineTo(CX+Math.cos(c.ang)*R.fet,CY+Math.sin(c.ang)*R.fet);
    g.strokeStyle=rgba(bc(c.seat),al);g.lineWidth=1;g.stroke();});});}
 /* the curved web holds while any tier that needs it is still leaving, so the
    threads fade with their beads instead of straightening under them */
 if(L>=2||D.complexes||D.hyper||D.character||D.archetypes){
  /* with a selection the rest of the web falls to .08 and the selected chain
     rises above rest: alpha up, width up. it saturates rather than lights. */
  const lit=o=>{if(!p)return 1;if(p===o)return 2;const has=x=>x===o||(x.parts||[]).some(has);return has(p)?2:.08;};
  const al=(b,o)=>Math.min(1,b*lit(o)), wd=(b,o)=>lit(o)>1?b*1.5:b;
  /* ============================================================
     THE CHORDS CARRY WEIGHT AND TENSION.

     Every chord was stroked at one of four constant widths and four constant
     alphas, chosen by tier. Meanwhile the engine had already computed, on the
     same frame, a real spread: thirty four saboteur weights running 3.73 to
     6.00, fifteen complexes, and a source charge per address. All of it
     resolved to one line width and thrown away at the draw call.

     WEIGHT. w01 normalises a pattern's own weight across the band the engine
     actually produces, and it drives width and alpha together, because a
     heavy thing is both thicker and brighter. The heaviest chord now reads
     about four times the lightest. It read exactly the same before.

     TENSION, and the product already had the word. wheel.js draws held and
     installed at the fetter layer as two bars with a gap and calls the gap
     "the work left". That is tension, defined here, in this product's own
     language, and the chord's control point offset has been sitting in the
     draw call as a hard coded pull constant the whole time. That constant is
     the sag.

     A chord with nothing installed against its charge runs taut and nearly
     straight. A chord whose opposite is already in place hangs slack. So the
     geometry of the web becomes the reading: the loaded quadrant pulls
     straight and hard, the cleared quadrant bellies. A person who has pulled
     on a rope reads it with the labels off, which is the test.

     Both are static geometry. Neither is an animation, so neither has a
     reduced motion case: this is the information, not decoration on top of
     it. ============================================================ */
  const w01=o=>clamp((((o&&o.w)||0)-3.5)/3.0,0,1);
  /* TENSION IS SUSCEPTIBILITY, AND THE FIRST DEFINITION I SHIPPED WAS NOISE.

     I took tension as held minus installed, which is the gap the fetter layer
     already draws and calls "the work left", and it is the right idea at the
     wrong level. Within one saboteur the parts almost always carry the same
     sq, because sq is a pure function of the axis charge, the band's
     integrity and susceptibility. Measured on the live page after I had
     already built it: THREE distinct values across a hundred and twenty
     chords. That is a reading with no variance, which is a picture of
     nothing drawn convincingly.

     Susceptibility discriminates and it is the thing that was never drawn.
     n.susc is the Domain Matrix: the root domain a person runs makes them up
     to 1.3 times more susceptible at its affine addresses and as little as
     0.45 elsewhere. Measured on the same hundred and twenty chords: fourteen
     distinct values across 0.45 to 1.30. It is the answer to "why this line
     and not that one", it varies per connection by construction, and this
     instrument has been computing it since the first commit without ever
     showing it to anybody.

     So a taut chord is one the person is susceptible at. That is a true
     sentence about them and it is the sentence the Field could not say. */
  const ten01=n=>clamp((((n&&n.susc)||1)-0.45)/0.85,0,1);
  /* ============================================================
     PAST WEIGHT FIVE THE LINE ITSELF SHAKES. His words, round LV: "as the
     weight goes above five, where saboteurs, complexes, hyper complexes are
     concerned, the strength from five up shows them vibrating." w01 above
     already normalises a pattern's own weight to a band centred so that a
     raw weight of five lands on its own midpoint, 0.5, so "above five" and
     "w01 over half" are the same line, not a new number invented here.

     THIS IS A DIFFERENT READING FROM THE PULSE. pulses() below already
     answers "how fast does the charge run down this wire", off tension.
     This answers "how hard is the wire itself shaking", off weight, and the
     two are meant to be read together and not collapsed into one: a heavy,
     taut thread both pulses fast and shakes, a light, slack one does
     neither. Only saboteurs, complexes and hyper complexes carry it, the
     three tiers he named; super complex threads keep the old still geometry.

     THE SHAPE. The control point is the one place a shake reads as the
     whole thread's own tension moving, where jitter added at the beads
     would only read as noise where the pattern sits. Two sines out of
     phase, on the x and y of that point, close but not equal in
     frequency, 9 and 11Hz, so the point traces a small ellipse rather than
     ticking back and forth on a straight line, which is closer to how a
     plucked string actually shakes. Each thread's own start point seeds
     its phase, the same hash pulses() already uses for its own offset, so
     a bundle does not vibrate in lockstep.

     RESTRAINT. Nothing shakes at w01 0.5 and the amplitude is a ring
     relative 0.021 by w01 1, dampened thirty percent from the first cut's
     0.03 round MI, at most a couple of pixels on the wheel at rest, so it
     reads as a taut string under real load and not as a broken frame.

     Reduced motion gets the still, sagged line at every weight, the same
     rule the pulse and the fringes both already take.

     DAMPENED A SECOND TIME, FIFTY PERCENT, round OG: "the jitter animation
     on the field is still too strong. By about fifty percent." 0.021 became
     0.0105, half of it, which is 0.35 of the first cut's 0.03.

     DAMPENED A THIRD TIME, THIRTY PERCENT MORE, round RA: "dampen the
     jitter animation on the field by 30% more." 0.0105 became 0.00735,
     seven tenths of it, which is 0.245 of the first cut's 0.03. Shape and
     the two frequencies, 9 and 11Hz, still untouched.
     ============================================================ */
  const JIT_AT=0.5;
  /* DAMPENED 30 PERCENT, round MI: "one note on the vibration animation of
     the field, dampen it by thirty percent." 0.03 was the ring relative
     amplitude named above; 0.021 is seven tenths of it, the shape and the
     two frequencies untouched. */
  const jitOff=(x0,y0,k)=>{
   if(REDUCED||!k||k<=JIT_AT)return null;
   var s=(k-JIT_AT)/(1-JIT_AT), amp=U*0.00735*s;
   var ph=(((x0*12.9898+y0*78.233)%1)+1)%1*TAU;
   return [Math.sin(S.t*TAU*9+ph)*amp,Math.sin(S.t*TAU*11+ph*1.7)*amp];};
  /* the thread, and its pulse queued: t is the same tension its sag is drawn
     from, so how fast it runs and how straight it hangs are one reading.
     jk, when given, is the owning pattern's own w01: past 0.5 the control
     point shakes, see jitOff above. */
  const quad=(a0,r0,a1,r1,pull,c,a,w,dash,t,jk,son)=>{const am=meanAng([a0,a1]),rm=(r0+r1)/2*pull;
   const x0=CX+Math.cos(a0)*r0,y0=CY+Math.sin(a0)*r0;
   var qx=CX+Math.cos(am)*rm,qy=CY+Math.sin(am)*rm;
   const x1=CX+Math.cos(a1)*r1,y1=CY+Math.sin(a1)*r1;
   const j=jitOff(x0,y0,jk); if(j){qx+=j[0];qy+=j[1];}
   g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(qx,qy,x1,y1);
   if(dash)g.setLineDash(dash);g.strokeStyle=rgba(c,a);g.lineWidth=w;g.stroke();g.setLineDash([]);
   PUL.push({x0:x0,y0:y0,qx:qx,qy:qy,x1:x1,y1:y1,c:c,a:Math.min(1,a*1.6)*TIER_A,w:w,t:t,son:son?Object.assign({},son,{tension:t}):null});};
  /* the sag, from slack to taut. The old constants were .42 to .48 and the
     range is opened around them rather than replaced, so a chord at middling
     tension sits where every chord used to. */
  const sag=(base,t)=>base*(1.28-0.62*t);
  /* A THREAD IS DRAWN WHEN BOTH ITS ENDS ARE. Measured on the prototype's
     first pass: complexes on alone, with their threads running out to
     saboteurs that were not there, read as string cut loose. The bead is the
     layer and the thread is the relation between two layers, so a tier's
     threads need the tier and the one outside it. */
  /* each tier's threads are as present as the less present of the two layers
     they join, so a thread leaves with either end and arrives with the later */
  const ga=(a,b)=>Math.min(LA[a].v,LA[b].v);
  const tier=(a,b,fn)=>{if(!D[a]||!D[b])return;const k=ga(a,b);if(k<=0.003)return;
   g.save();g.globalAlpha*=k;TIER_A=k;fn();g.restore();TIER_A=1;};
  tier('saboteurs','addresses',()=>r.sabs.forEach(s=>{const k=w01(s);
   s.parts.forEach(n=>quad(n.ang,R.shell*.92,s.ang,R.sab,sag(.42,ten01(n)),
    bc(n.b),al(.46*(0.55+k*0.80),s),wd(1.6*(0.45+k*1.45),s),
    s.unnamed?[3,3]:null,ten01(n),k,sonifyThread(n,s)));}));
  tier('complexes','saboteurs',()=>r.cxs.forEach(c=>{const k=w01(c);
   c.parts.forEach(s=>quad(s.ang,R.sab,c.ang,R.cx,sag(.44,w01(s)),
    bc('Solar'),al(.62*(0.55+k*0.80),c),wd(2.4*(0.45+k*1.45),c),null,w01(s),k,sonifyThread(s,c)));}));
  tier('hyper','complexes',()=>r.hys.forEach(h=>{const k=w01(h);
   h.parts.forEach(c=>quad(c.ang,R.cx,h.ang,R.hy,sag(.46,w01(c)),
    bc('Sacral'),al(.74*(0.60+k*0.70),h),wd(3.2*(0.50+k*1.30),h),null,w01(c),k,sonifyThread(c,h)));}));
  tier('character','hyper',()=>r.sups.forEach(u=>{const k=w01(u);
   u.parts.forEach(h=>quad(h.ang,R.hy,u.ang,R.sup,sag(.48,w01(h)),
    bc('Root'),al(.9*(0.60+k*0.70),u),wd(4*(0.50+k*1.30),u),null,w01(h),undefined,sonifyThread(h,u)));}));
 }else if(L===1&&D.saboteurs&&D.addresses){
  const k0=Math.min(LA.saboteurs.v,LA.addresses.v);
  g.save();g.globalAlpha*=k0;
  r.sabs.forEach(s=>s.parts.forEach(n=>{
   g.beginPath();g.moveTo(CX+Math.cos(n.ang)*R.shell*.92,CY+Math.sin(n.ang)*R.shell*.92);
   g.lineTo(CX+Math.cos(s.ang)*R.sab,CY+Math.sin(s.ang)*R.sab);
   g.strokeStyle=rgba(bc(n.b),.24);g.lineWidth=1;g.stroke();
   PUL.push({x0:CX+Math.cos(n.ang)*R.shell*.92,y0:CY+Math.sin(n.ang)*R.shell*.92,
    x1:CX+Math.cos(s.ang)*R.sab,y1:CY+Math.sin(s.ang)*R.sab,c:bc(n.b),a:.5*k0,w:1,t:frTen(n),son:sonifyThread(n,s,frTen(n))});}));
  g.restore();}
 /* the tension, running. Over every thread, after all of them, so a pulse is
    never under the thread beside it. See pulses() above. */
 pulses(PUL,r);

 const cr0=solCore(r,coreBase);

 /* --- the 21 laws. present at every depth: they are the numerator of CQ. ---
    Every depth still carries them. The bar can take them off, and the core
    keeps the figure they sum to, because the core is not a layer. */
 const lr=lAt([U*.44,U*.40,U*.33,U*.255],LF);
 /* AN UNREAD FIELD DRAWS ITS LAWS EMPTY. This read S.law straight, and on a
    blank profile every law holds LAW_DEFAULT, the seed 6 that nobody
    answered, so all twenty one ticks stood at six tenths of their run and
    about two thirds alpha in their seats' colours, under a core that prints a
    dash and a strip that says not read yet. The owner saw it as "a bunch of
    data that was loading up when there's no file selected", and it was: a
    value nobody entered, drawn as a reading. Measured 16 November in a real
    Chromium on a blank profile, unread true, measured 0, all 21 ticks one
    length at 1600 and at 390. On unread the tick goes to zero, the floor it
    would show at a measured nought, which is how the rb bars already go to
    scaleX(0). The seed stays in S.law, because CQ and lawIn read it there,
    and the hit target stays, so the law can still be clicked into and
    answered. This gates on r.unread and not on lawIn, on purpose: a read
    field with a law still unanswered is a separate question, and widening
    this would change what a loaded reading draws. */
 lay('laws',()=>{SI.forEach((l,i)=>{const a=i/21*TAU-Math.PI/2,v=r.unread?0:S.law[l.nm]/10,c=bc(l.b);
  const r0=lr,r1=r0+lAt([U*.13,U*.12,U*.10,U*.085],LF)*v;
  g.beginPath();g.moveTo(CX+Math.cos(a)*r0,CY+Math.sin(a)*r0);
  g.lineTo(CX+Math.cos(a)*r1,CY+Math.sin(a)*r1);
  g.strokeStyle=rgba(c,.16+v*.82);g.lineWidth=lAt([4.6,4.2,3.6,3.2],LF);
  g.lineCap='round';g.stroke();g.lineCap='butt';
  HIT.push({k:'law',j:i,cx:CX,cy:CY,a0:a-.075,a1:a+.075,r0:r0*.88,r1:r1+U*.03});});
  g.beginPath();g.arc(CX,CY,lr,0,TAU);g.strokeStyle=rgba(ink,.12);g.lineWidth=1;g.stroke();});
 /* THE GATES DRAW AFTER THE LAWS, 16 November. They drew straight after the
    core and the law ticks came next, and the ticks scale with U while the
    core sits inside them: at 390 the law ring starts 42 to 73 pixels out and
    the fan reaches 58 to 96, so tick strokes ran across the gate glyphs and
    their pills. A gate is a control with a filled disc, a tick is a reading
    behind it, so the control goes on top. HIT is read from the end, so a
    press where the two meet now opens the gate a person can see, not the law
    under it. */
 lay('gates',()=>verpArrows(cr0));
 /* AND THE WORD CQ AND THE TIER WORD GO WITH IT, for the same two reasons.
    The tier is coherence said as a word, which was the fourth printing. */

 /* --- archetypes, C and D --- */
 /* NOT ON AN UNREAD FIELD, 21 November, the follow up to the fetters above.
    A blank profile carries the schema's default soul, arcs [0,1] and doms
    [0] (engine/schema.js, from:'default'), and r.aff and DOMAIN are bumps
    centred on it, so a person who had entered nothing saw the first
    archetype lit as their lead at 12 o'clock, the second as their second,
    and the first domain selected. Measured on a blank profile: unread true,
    pi 0, si 1, aff[0] 1, doms [0]. That says something about them nobody
    has said, which is what CLAUDE.md's unread ruling exists to stop. Both
    rings draw at their floor on unread and keep their targets, as the law
    ticks do, so an arc can still be pressed. */
 lay('archetypes',()=>{for(let j=0;j<12;j++){
  const a0=j*30/360*TAU-Math.PI/2,a1=a0+30/360*TAU,v=r.unread?0:r.aff[j],am=(a0+a1)/2;
  const lead=!r.unread&&j===r.pi,sec=!r.unread&&j===r.si;
  arcP(R.arch-U*.016,R.arch,a0+.012,a1-.012);
  g.fillStyle=rgba(gc,lead?.55+v*.4:sec?.28+v*.28:.05+v*.1);g.fill();
  /* inward from the ring's own inner edge. Outward from 0.048 inside it, the
     names crossed the whole shell: measured on James at 390, all twelve ran
     past the ring's edge at Chains, and five did at 1600. */
  radialTxt(ARCH[j].nm,am,R.arch-U*.024,lead?13:11.5,lead?gc:ink,lead?1:sec?.78:.32,lead?600:400,true);
  HIT.push({k:'arch',j,cx:CX,cy:CY,a0,a1,r0:R.arch-U*.07,r1:R.arch+4});}});

 /* --- THE SHELL. 108 addresses. SQ. present at every depth. --- */
 const fg=fetA(0), fn=fetA(1);
 lay('addresses',()=>fringeDraw(R.shell));
 lay('addresses',()=>W.forEach(n=>{
  /* its seat's turn to arrive. Nothing is drawn before its turn, which is
     what makes the sweep visible: a band that is merely dim is a band that is
     already there. */
  const ea=enterSeat(n.b);
  if(ea<=0)return;
  /* the last few degrees of travel, and the lift it settles out of */
  const a=n.ang+(1-ea)*0.19, ld=clamp(n.disp/10,0,1)*ea;
  /* the slice widens a little as the fetters grow, so a grown address is a
     shape you can hit rather than a hair you have to aim at */
  const hw=TAU/108*(.43+fg*.24);
  const c=nodeCol(n), carrying=n.disp>=4;
  /* GROWTH IS BY CHARGE. An address at zero does not move, whatever the zoom:
     there is nothing there to come forward. */
  const grow=carrying?fg*ld*U*.085:0;
  /* the bend, from the fringe section above: the whole address rides out on
     a bulge and in on a dent, its depth unchanged, so the charge still reads
     as the same length on a ring that has given under it */
  const bend=n.frB||0, rs=R.shell+bend;
  const d=U*.016+ld*U*.088+grow, r0=rs-d;
  arcP(r0,rs,a-hw,a+hw);
  const gr=g.createRadialGradient(CX,CY,r0,CX,CY,rs);
  gr.addColorStop(0,rgba(mixc(c,[0,0,0],LIGHT()?.05:.36),carrying?.34+ld*.6:.08));
  gr.addColorStop(1,rgba(mixc(c,[255,255,255],.44),carrying?.7:.15));
  g.fillStyle=gr;g.fill();
  if(n.disp>=6.5){g.shadowColor=rgba(c,.9);g.shadowBlur=16;g.fill();g.shadowBlur=0;}
  if(n.disp>=9){g.strokeStyle=rgba(hx('#FF2E1F'),.85);g.lineWidth=1.4;g.stroke();}
  if(S.hover===n||S.pin===n){g.strokeStyle=rgba(gc,1);g.lineWidth=2;g.stroke();}
  var sf=sonifyPulse('address:'+n.i);if(sf>0){g.strokeStyle=rgba(mixc(c,[255,255,255],.65),.7*sf);g.lineWidth=2+sf;g.stroke();}
  if(fg>0&&carrying)fetGrown(n,a,hw,r0,c,ld,fg,fn,rs);
  /* the target grows with the shape. r0 is where the address now starts. */
  /* THE TARGET IS WHERE IT LANDS, NOT WHERE IT IS MID FLIGHT. A hit box that
     travels with the animation would move under a pointer that had already
     found it, which is worse than no box at all for the second and a half it
     lasts. */
  /* and the bend it lands at, not the spring's position on the way there */
  const bt=n.frTgt||0;
  HIT.push({k:'node',n,cx:CX,cy:CY,a0:n.ang-hw,a1:n.ang+hw,
   r0:Math.min(R.shell*.85,r0-bend+Math.min(0,bt)-4),
   r1:R.shell*1.02+Math.max(0,bt)+(fn>0&&carrying?U*.05:0)});}));

 /* AND PAST THE FETTERS, WHAT PUT THE CHARGE THERE.

    Two things had to be got right here and both were wrong first.

    It was gated on carrying. A story spreads its weight across up to four
    addresses per seat and applyStory scales what lands by a third, so two
    committed entries left every touched address reading between 1.2 and 2.8
    against a carrying floor of 4. The layer was invisible in exactly the
    case it exists for. An atom is history and history does not stop being
    true when the charge it left is small.

    And it ran INSIDE the shell loop, before each address registered its own
    hit. HIT is scanned backwards, so the address that was pushed after its
    own atoms answered for all of them: hovering an atom named the address
    and the atom could not be reached. It is its own pass now, after the
    whole shell, which also puts the lines over the ring rather than under
    it. */
 {var aa2=atomA();
  if(aa2>0)lay('stories',()=>W.forEach(n=>{
   const a=n.ang, ld=clamp(n.disp/10,0,1), carrying=n.disp>=4;
   const hw=TAU/108*(.43+fg*.24);
   atomGrow(n,a,hw,R_SHELL+(n.frB||0)+3+(carrying?ld*U*.075*fn:0),nodeCol(n),aa2);}));}
 /* THE SEVEN SEAT BANDS ARE TARGETS. Ruled: "the rainbow bands at the centre,
    say what they are and make them clickable." They were seven names drawn
    around the outside of the shell and nothing else: not a word about what
    they are, and no way to press one. Every individual node in the ring was
    already pressable, so a person could open one address of a hundred and
    twelve and could not open the seat the whole coloured arc belongs to.

    The target is the arc the seat's nodes actually occupy, from the first to
    the last, plus the radius the name runs out to, so pressing the colour and
    pressing the word both land. It opens the seat's own reading, which the
    Summary has been able to open all along. */
 /* AND THE NAME GOES ROUND ITS ARC, INSIDE THE RING. Ruled 26 September, CQ
    in TASKS.md: seat names never stick out past the ring, on any view,
    wrapped around their own domain so the Field keeps one unbroken circular
    silhouette. They ran radially outward from 1.058 of the shell, which is
    the "handle for a wheel" he objected to in CE and the reason the whole
    wheel was drawn a fifth smaller than its box. Each is set along its own
    seat's run now, on the outer band of the shell where that seat's own
    addresses are, stroked on the ground so it reads over them.

    The target is the colour and the word. The rim band it always had, over
    the whole run, and the word's own box over the addresses under it. An
    address under a word is still reachable further in, because an address
    target runs down to 0.85 of the shell and the word sits in the outer
    sixteen pixels of it. */
 const seatFs=12, seatR=R.shell-seatFs*0.6-2;
 lay('seats',()=>BANDS.forEach(b=>{const seg=W.filter(n=>n.b===b);
  if(!seg.length)return;
  var am=meanAng(seg.map(n=>n.ang));
  var angs=seg.map(n=>n.ang).sort(function(x,y){return x-y;});
  var sb=PMBANDS.find(function(p){return p.b===b;}),sf=sb?sonifyPulse('chakra:'+sb.k):0;
  var wd=arcTxt(b,am,seatR,seatFs,mixc(bc(b),ink,.18),.95,600,
   angs[angs.length-1]-angs[0]+TAU/108,halo);
  if(sf>0){g.beginPath();g.arc(CX,CY,R.shell,angs[0]-TAU/216,angs[angs.length-1]+TAU/216);g.strokeStyle=rgba(mixc(bc(b),[255,255,255],.55),.65*sf);g.lineWidth=2;g.stroke();}
  HIT.push({k:'seat',b:b,cx:CX,cy:CY,
   a0:angs[0]-TAU/216, a1:angs[angs.length-1]+TAU/216,
   r0:R.shell-U*.02, r1:R.shell+U*.02});
  if(wd)HIT.push({k:'seat',b:b,cx:CX,cy:CY,a0:wd.a0,a1:wd.a1,r0:wd.r0,r1:wd.r1});}));

 /* --- domains, D only --- */
 /* EACH ROOT IN ITS SEAT'S COLOUR FOR THE GROUND UNDER IT, not ROOTCOL, the
    Dark values, on every lighting: on Glass white's paper the four selected
    arcs measured 1.72 to 1 at worst against a 3 to 1 floor. Keyed on the
    stage and not on LIGHT(), because on Snow the two disagree and the stage
    is right: the ring sits on #101010 there and already read 5.51, which the
    Snow palette would have taken down. Lumen draws as it shipped. */
 /* the default domain is not lit on unread either, see the archetype ring */
 lay('domains',()=>{const rootP=S.theme==='lumen'?null:(stageLight()?PAL_LIGHT:PAL);
 for(let d=0;d<19;d++){
  const a0=d*(TAU/19)-Math.PI/2,a1=a0+TAU/19,am=a0+TAU/38,rn=DOMAINS[d].r;
  const c=hx(rootP?rootP[ROOTSEAT[rn]]:ROOTCOL[rn]),sel=!r.unread&&S.doms.indexOf(d)>=0,v=r.unread?0:DOMAIN[d];
  arcP(R.dom-U*.012,R.dom,a0+.008,a1-.008);g.fillStyle=rgba(c,sel?.95:.08+v*.45);g.fill();
  /* round its own nineteenth of the ring, just inside it, for the seat
     names' reason. Radially outward from the ring these were the furthest
     thing on the Field, to 1.2 of the unit, and the whole wheel was sized
     to leave them room. A name longer than its own arc is not drawn: on a
     phone that is most of them, the arc is still coloured and pressable,
     and the rail lists all nineteen. */
  const dfs=sel?12.5:11;
  arcTxt(DOMAINS[d].nm,am,R.dom-U*.012-dfs*0.6-2,dfs,sel?c:ink,sel?1:.3+v*.45,sel?600:400,
   TAU/19-.02,sel?halo:null);
  HIT.push({k:'dom',j:d,cx:CX,cy:CY,a0,a1,r0:R.dom-U*.055,r1:R.dom+4});}});

 /* --- beads. B shows saboteurs. C and D show the whole chain. --- */
 function bead(o,rad,size,c){const x=CX+Math.cos(o.ang)*rad,y=CY+Math.sin(o.ang)*rad;
  const on=S.hover===o||S.pin===o,s=size*(on?1.45:1);
  /* FLAT, 18 December, rule 136, his words: "Everything that's designed is
     flat except for the center orb. I want these flat unless there's a
     reason for them to be volume 3D." The shaded sphere and its specular
     dot are gone: one flat disc in the seat colour. A picked or hovered
     bead takes a flat ring round it instead of a glow, the design system's
     ring at 13 over a bead of 8. The CQ orb above keeps its volume. */
  g.beginPath();g.arc(x,y,s,0,TAU);g.fillStyle=rgba(c,1);g.fill();
  if(on){g.beginPath();g.arc(x,y,s*1.625,0,TAU);g.strokeStyle=rgba(c,1);g.lineWidth=1.5;g.stroke();}
  /* THE FIELD ECHO, EXPERIMENT ONLY (R28, see ui/insightui.js, FIELD_ECHO
     and fechoOn): one faint ring, never a fill, round a bead the Insight
     panel's own current lineage touches. Off by default and behind
     ?fecho=1; never moves the bead, never changes HIT, never fires on its
     own, drawn only when the Field itself was already going to redraw. */
  if(typeof fechoOn==='function'&&fechoOn()&&FIELD_ECHO&&FIELD_ECHO[o.kind+':'+o.nm]){
   g.beginPath();g.arc(x,y,s+5,0,TAU);g.strokeStyle=rgba(c,.24);g.lineWidth=1.3;g.stroke();}
  /* inward, so a hovered name stays inside the ring like the rest */
  /* a name asked for by the pointer is set at any zoom: hover is the person
     asking for the word, which is not the same as the picture printing it */
  if(on){const ta=TXT_A;TXT_A=1;radialTxt(o.nm,o.ang,rad-s-10,12.5,ink,.95,600,true);TXT_A=ta;}
  HIT.push({k:o.kind,o,x,y,rad:s+10,c});}
 /* NAMEPLATES. Two patterns at nearly the same angle wrote over each other.
    A plate reserves an angular slot at its own radius. A newcomer gets two
    chances to clear by moving along its bearing, and if it still collides it
    goes unlabelled: the bead still draws, and the name is in the right-hand
    list either way. plateHit is the single predicate the collision gate also
    uses. */
 const PLATES=[];
 /* THE SEAT NAMES ARE NO LONGER PLATES. They were registered here because
    they ran radially outward through the same space the plates ran into, and
    "AggreSolar" was the shipped result. They sit round their arcs in the
    shell's outer band now, and every plate reads inward from inside the
    pattern ring, so the two can no longer meet. */
 /* THE PLATES READ INWARD, ruled 26 September: nothing runs past the ring.
    They ran outward from the bead to 1.02 of the unit, past the shell and
    the seat names, measured on James at 1600 as Controller, Judge, Imposter
    and Aggressor all past the ring's edge. The free radius is inward now,
    from the bead down to just outside the core. */
 const FLOOR=coreBase*1.15;
 /* A radial label occupies a radial interval [out, out + textLength], not a
    point, where out is its inner end. Comparing radii against a font-size
    was the error: two labels 20px apart on the same bearing still overlap
    when each is 100px long. Angular width is half a font-height at the
    label's own radius, and the radial extent is the measured text length. */
 window.plateLen=function(p){return p.fs*0.58*p.len;};
 window.plateHit=function(p,q){
  var da=Math.abs(nzAng(p.ang-q.ang));
  var angW=(p.fs*0.72)/Math.max(1,Math.min(p.out,q.out));   /* one line tall */
  if(da>=angW)return false;                                  /* different bearings */
  var p0=p.out,p1=p.out+window.plateLen(p);
  var q0=q.out,q1=q.out+window.plateLen(q);
  return p0<q1+4 && q0<p1+4;};
 /* horizontal plate for the inner rings. keeps its own occupied boxes so two
    inner names cannot sit on top of each other either. */
 /* AND IT STAYS INSIDE THE RING. It set on the outward side of its bead and
    stepped down on a collision, and never asked where the run ended:
    "Predatory / Dysregulation" ran from the hyper ring out past the shell on
    James at 1600. The outward side first, then the inward side, each stepped
    down as before; a run that leaves the ring on both is not drawn. It never
    recorded its box either, so the collide gate could not see it; it does.
    And the inward side keeps off the core: the first cut of this let that
    same plate flip inward at Blueprint and run straight through the centre
    number, which is the one thing on the wheel nothing may cover. */
 const coreR=coreBase*1.12;
 const FLATS=[], inRing=(bx)=>[[bx.x0,bx.y0],[bx.x1,bx.y0],[bx.x0,bx.y1],[bx.x1,bx.y1]]
  .every(q=>Math.hypot(q[0]-CX,q[1]-CY)<=R_EDGE-2)
  &&Math.hypot(Math.max(bx.x0-CX,0,CX-bx.x1),Math.max(bx.y0-CY,0,CY-bx.y1))>coreR;
 const flatplate=(o,rad,c,size)=>{
  const fs=Math.max(12.5,size*1.25);
  const x=CX+Math.cos(o.ang)*rad, y=CY+Math.sin(o.ang)*rad;
  g.save();g.font='600 '+fs+'px Onest, system-ui, sans-serif';
  const w=g.measureText(o.nm).width;g.restore();
  const out=Math.cos(o.ang)>=0;
  for(const right of [out,!out]){
   let lx=x+(right?1:-1)*(size+10), ly=y;
   for(let step=0;step<6;step++){
    const box={x0:right?lx:lx-w,x1:right?lx+w:lx,y0:ly-fs*0.7,y1:ly+fs*0.7};
    if(inRing(box)&&!FLATS.some(q=>box.x0<q.x1&&q.x0<box.x1&&box.y0<q.y1&&q.y0<box.y1)){
     FLATS.push(box);
     LBL.push({t:o.nm,x:box.x0,y:box.y0,w:box.x1-box.x0,h:box.y1-box.y0,set:TXT_A});
     /* the leader belongs to the word, so it comes in with it */
     if(TXT_A>0.004){g.save();g.globalAlpha*=TXT_A;
      g.beginPath();g.moveTo(x+(right?1:-1)*size,y);g.lineTo(lx,ly);
      g.strokeStyle=rgba(c,.6);g.lineWidth=1;g.stroke();
      g.font='600 '+fs+'px Onest, system-ui, sans-serif';
      g.textAlign=right?'left':'right';g.textBaseline='middle';
      g.fillStyle=rgba(c,.99);g.fillText(o.nm,lx,ly);g.restore();}
     return;}
    ly += fs*1.45;}}};
 const nameplate=(o,rad,c,size)=>{
  const fs=Math.max(12,size*1.5), len=o.nm.length, ln=fs*0.58*len;
  let plate=null, end=rad-size-9;
  for(let step=0;step<4;step++){
   const cand={ang:o.ang,out:end-ln,len:len,fs:fs};
   if(!PLATES.some(q=>window.plateHit(cand,q))){plate=cand;break;}
   /* step past the near end of whatever is in the way */
   let near=end;
   PLATES.forEach(q=>{if(window.plateHit(cand,q))near=Math.min(near,q.out-6);});
   end=near;}
  if(!plate)return;                       /* no legible slot. the list carries it. */
  if(plate.out<FLOOR)return;              /* would run into the core */
  PLATES.push(plate);
  const x=CX+Math.cos(o.ang)*rad, y=CY+Math.sin(o.ang)*rad, e=plate.out+ln;
  const lx=CX+Math.cos(o.ang)*e, ly=CY+Math.sin(o.ang)*e;
  if(TXT_A>0.004){g.save();g.globalAlpha*=TXT_A;
   g.beginPath();g.moveTo(x-Math.cos(o.ang)*size,y-Math.sin(o.ang)*size);
   g.lineTo(lx,ly);g.strokeStyle=rgba(c,.55);g.lineWidth=1;g.stroke();g.restore();}
  radialTxt(o.nm,o.ang,e-4,fs,c,.98,600,true);};
 window.__PLATES=PLATES;
 /* no depth test on the beads: a tier is on only at a depth that has its
    ring, which layNeeds guarantees, and a tier on its way out has to be drawn
    at the depth it is leaving from */
 /* THE NINE FETTERS, one bead each, same tap as a saboteur's. c.kind='fet'
    and c.ang are set once in engine/core.js, so bead()'s own on/hover check
    (S.hover===o||S.pin===o) compares the same real singleton every frame,
    unlike a saboteur's own object which compute() rebuilds each call; CHILD
    needs no such rebuild because it carries no per-frame reading of its
    own, only S.charge beside it. Size reads real held charge, same pattern
    every other bead already scales by its own weight. All nine draw on any
    read field, and none on an unread one (there are only nine, and a fetter has nothing to be "not running":
    trace.js's own words, "carries no address-level content of its own", so
    there is no running/not-running split to draw here the way a saboteur
    has one). */
 /* the beads go silent on unread with their chords, see FETTER CHORDS above */
 lay('fetters',()=>{if(r.unread)return;CHILD.forEach(c=>bead(c,R.fet,4.2+Math.min(1,(S.charge[c.nm]||0)/10)*2.4,bc(c.seat)));
  if(L===1)CHILD.forEach(c=>nameplate(c,R.fet,bc(c.seat),5.4));});
 /* coloured at the seat its charge sits in, patBc (ui/component.js) off
    patSeat (engine/insight.js), never at its first listed address */
 lay('saboteurs',()=>{r.sabs.forEach(s=>bead(s,R.sab,5.4,patBc(s)));
  /* B names the saboteurs, because they are the layer. C and D name only the
     heaviest things: the wheel is showing structure by then, and the right rail
     carries every name in full. */
  if(L===1)r.sabs.slice(0,6).forEach(s=>nameplate(s,R.sab,patBc(s),6.2));});
 lay('complexes',()=>r.cxs.forEach(c=>bead(c,R.cx,7.2,bc('Solar'))));
 /* the inner rings hold the heaviest, longest names. Radial text has no room
    between the hyper ring and the archetypes, so these set horizontally beside
    the bead, where there is space. */
 lay('hyper',()=>{r.hys.forEach(h=>bead(h,R.hy,10,bc('Sacral')));
  r.hys.slice(0,3).forEach(h=>flatplate(h,R.hy,bc('Sacral'),10));});
 lay('character',()=>{r.sups.forEach(u=>bead(u,R.sup,13,bc('Root')));
  r.sups.slice(0,2).forEach(u=>flatplate(u,R.sup,bc('Root'),13));});
}
/* Under prefers-reduced-motion the clock is frozen and disp snaps straight to
   sq, so after the first frame the wheel is provably identical until someone
   changes depth, hover, pin, theme or profile. It repainted a 922x913 surface
   of 112 gradient beads anyway, which is why reduced motion measured SLOWER
   than motion. Honouring the preference means not drawing, not drawing the
   same thing more cheaply. With motion on, the breathing is the point and
   every frame is drawn as before. */
var DRAW_SIG=null;
var DISP_T=null, DISP_RATE=-Math.log(.86)*60;
function drawSig(r){
 if(!REDUCED) return null;                 /* animating, always draw */
 var d=0; for(var i=0;i<W.length;i++)d+=W[i].sq;
 /* effView, not S.view: the cache has to miss when zoom resolves a layer */
 /* and the layer set, because two sets can need the same room: Blueprint with
    the laws off draws at the same effView as Blueprint with them on */
 return [effView(),Object.keys(layVisible()).sort().join('.'),S.tab,S.who,S.hover&&S.hover.k,S.pin&&(S.pin.nm||S.pin.k),
         LIGHT()?1:0,S.theme,S.zoom.toFixed(3),S.panx|0,S.pany|0,
         d.toFixed(3),r.CQ.toFixed(3)].join('|');}
function draw(r){
 /* The ease used to be a flat .14 of the remaining distance per frame, which
    makes the settle a function of the display and not of the design. On the
    120Hz panel the bead arrived in half the time it takes on the 60Hz one,
    and on a loaded frame it crawled. Same curve, driven by elapsed time: the
    retention is .86 per frame at 60Hz, so the rate is -ln(.86)*60, about 9.05
    per second, and the per frame fraction is 1-e^(-rate*dt). At exactly 60Hz
    this is .14 again, so nothing about the look moves.

    dt is clamped at 100ms. A tab that was hidden for a minute reports one
    enormous frame, and without the clamp every bead would snap to its target
    in a single step, which is the jump the easing exists to prevent. */
 var t=performance.now(), dt=(DISP_T===null?1/60:(t-DISP_T)/1000);
 DISP_T=t; if(dt>.1)dt=.1; if(!(dt>0))dt=1/60;
 var k=1-Math.exp(-DISP_RATE*dt);
 W.forEach(n=>{n.disp=(n.disp===undefined?n.sq:(REDUCED?n.sq:n.disp+(n.sq-n.disp)*k));});
 fringeStep(dt);
 var sig=drawSig(r);
 if(sig!==null&&sig===DRAW_SIG) return;    /* nothing moved and nothing will */
 DRAW_SIG=sig;
 g.clearRect(0,0,CW,CH);HIT=[];LBL=[];
 drawWheel(r,effView());}
