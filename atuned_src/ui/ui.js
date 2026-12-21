
/* ============================================================
   POINTER. Drag a segment to load or clear it, click to drill.
   ============================================================ */
/* HOWTO WAS HERE AND NOTHING READ IT. Four paragraphs of how to use the
   wheel, one per depth, declared and never rendered. Removed in round HS
   rather than left for the next seat to wire in: the class of text it holds
   is the class he has asked, three times, never to see on a surface. The one
   route that says how the wheel moves is the Help sheet, which a person opens. */
/* still: the picture asking has no drag. The two renditions in ui/rings.js
   draw every address and none of them can be dragged to set a charge, so an
   address there says click and not drag. Omitted, which is how the wheel
   calls this, nothing changes. */
function describe(h,r,still){
 /* THE CORE SAID ITS ARITHMETIC AND NOT ITS MEANING.

    It read "intention 6.5 times integrity over resistance" and that is three
    variable names and a division. Nobody arriving at this screen knows what
    any of the three are, so the sentence carried nothing at all.

    Coherence is the alignment between what arrives, how you read it, what you
    intend by it, and what you then do. That is a circuit with four stations
    and this instrument reads every one. The formula is how the reading is
    computed. It is not what the reading means, and it does not go first. */
 /* while a law is open the head carries the core's sufficiency word and its
    meaning, CQX item 7 (cqSuff, engine/compute.js), never the floor figure */
 if(h.k==='core'){var su=cqSuff(r), held=!r.unread&&!su.show;
  return '<u>'+(held?esc(su.word):'CQ '+fmtPct('cq',r.CQ,{unread:r.unread}))+'</u> <b>the core</b><hr>'
  +(held?esc(unpackOf(su.word,'suff'))+'<hr>':'')
  +'Coherence is the alignment between what arrives, how you read it,<br>'
  +'what you intend, and what you then do.<br>'
  +'This reads every register in that circuit.<hr>'
  /* the inputs line named intention, integrity and resistance, which were
     CQ's three terms until 25 September. CQ is the 21 laws summed now. */
  +'<span class="tt-q">'+(r.complete?'every law answered':tierSay(r))+'</span>'
  +'<hr><b>Click for the breakdown.</b>';}
 /* the compass's own two words for its two ends, cone.js, and nothing new */
 if(h.k==='pole')return '<u>compass</u> <b>'+(h.end==='up'?'Coherent':'Decoherent')+'</b>'
  +'<hr><b>Click for detail.</b>';
 /* a Law of Action, right or wrong. It said "everything held weighs x0.70"
    under the share, and nothing held is multiplied by a gate (engine/verp.js),
    so that line went with the drill's.
    v.pct+'%' could print "0% of your story, in 1 sentence", because one
    sentence out of a long story can round below a whole percent. That is
    the same lie in a different shape as "0% held, read as nothing": the
    dash exists for exactly this, and fmtPct('gate',...) carries it here,
    percent phase 2 slice 4. */
 if(h.k==='gate'){var v=h.v;
  return '<u>'+(v.side==='higher'?'right action':'wrong action')+'</u> <b>'+esc(v.nm)+'</b><hr>'
   +esc(v.d||'')+'<hr>'+(v.n?'<b>'+fmtPct('gate',v.pct)+'</b> of your story, in '+v.n+' sentence'+(v.n===1?'':'s'):'not read yet')
   +'<hr><b>Click for detail.</b>';}
 /* V21, speak to a ten year old. This read "001 Fear / Root seat, Lumbar
    Plexus / axis Fear / susceptibility 1.00 / held 0.3, opposite 8.8 / SQ
    0.0": a storage index, which is CO-15 by name, and four variable names.
    Now it says where the address is, what it does in a life, and what is on
    it, in words. Every figure it had is still here except the index, and
    each one says what it counts. SQ is the engine's own sentence for it,
    compute.js: what is left of the held state after the opposite is in. */
 if(h.k==='node'){var n=h.n, c=CHILD.filter(function(x){return x.nm===n.cf;})[0];
  var aff=(AFFIN[r.root]||[]).indexOf(n.cf)>=0;
  return '<u>address</u> <b>'+esc(n.k)+'</b><hr>'
   +(n.n?'At the '+esc(n.n.toLowerCase())+', in the '+n.b.toLowerCase()+' point.'
        :'Just outside the body, by the '+n.b.toLowerCase()+' point.')
   +(n.d?' It shows up as '+esc(n.d.toLowerCase())+'.':'')
   +'<hr>charge held <b>'+fmtPct('held',n.held)+'</b>'
   +(c?'<br>'+esc(c.opp.toLowerCase())+' installed <b>'+fmtPct('installed',n.rep)+'</b>':'')
   +'<br>left after that <b>'+fmtPct('weight',n.sq)+'</b>'
   +'<br>takes <b>'+n.susc.toFixed(2)+'\u00d7</b> the charge'+(aff?', because of your '+esc(r.root)+' root':'')
   +'<hr><b>'+(still?'Click for detail.':'Drag to change, click for detail.')+'</b>';}
 /* AN ATOM. One story, one address, one weight, which is the smallest true
    unit this instrument holds. The snippet is the person's own sentence, so
    it goes in their words and not in a summary of them. */
 if(h.k==='atom'){var x=h.v,d='';
  try{d=new Date(x.t).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'});}
  catch(e){d='';}
  var snip=x.text.length>96?x.text.slice(0,96).replace(/\s\S*$/,'')+'\u2026':x.text;
  return '<u>what put it here</u> <b>'+esc(h.n.k)+'</b><hr>'
   +'<em>'+esc(snip)+'</em><hr>'
   +(d?d+', ':'')+'weighed <b>'+fmtPct('atom',x.amt)+'</b> at this address'
   +'<hr><b>Click to hold it.</b>';}
 /* the law says what it is. IQ_STEM is the exact phrase the person was asked
    about, so the definition is what was measured and nothing is invented. */
 if(h.k==='law'){var l=SI[h.j], stem=(typeof IQ_STEM!=='undefined'&&IQ_STEM[l.nm])||'';
  return '<u>law</u> <b>'+l.nm+'</b><hr>'+(stem?'How often you '+esc(stem)+'. ':'')
   +'Seated at the '+l.b.toLowerCase()+'.'
   /* and the hover says the dash the tick now draws. It said "reads 60%"
      over an empty field, the seed 6 printed as a percentage, which is the
      same lie the tick told in words. fmtPct already takes unread, the way
      the core's own line above passes it. */
   +'<br>reads <b>'+fmtPct('law',S.law[l.nm],{unread:r&&r.unread})+'</b><hr><b>Click for detail.</b>';}
 /* how fully it is expressed, ruled 16 October (engine/archexpr.js): 100%
    with nothing held, dragged down by the charge at its seat. affinity
    still orders the twelve and is printed nowhere, percent phase 2 slice 4. */
 if(h.k==='arch')return '<u>archetype</u> <b>'+ARCH[h.j].nm+'</b><hr>'+ARCH[h.j].v
  +'<br><b>'+fmtPct('archetype',archExpr(h.j))+'</b> expressed'
  +'<hr><b>Click to set as primary.</b>';
 if(h.k==='mk')return '<u>mask</u> <b>'+esc(maskSay(h.o.nm))+'</b><hr>worn over the '+(h.o.bands||[]).join(' and ')
  +'<br>load <b>'+fmtPct('weight',h.o.w)+'</b><hr><b>Click for detail.</b>';
 if(h.k==='dom'){var d=DOMAINS[h.j];
  return '<u>'+d.r+'</u> <b>'+d.nm+'</b><hr>'+d.d+'<br>weight <b>'+fmtPct('domain',DOMAIN[h.j]||0)
   +'</b><hr><b>Click to select, shift-click to add.</b>';}
 var o=h.o; if(!o)return '';
 var f=leaves(o);
 var nm={sab:'saboteur',cx:'complex',hy:'hyper-complex',sup:'super-complex'}[h.k];
 if(!nm)return '';
 return '<u>'+nm+'</u> <b>'+esc(o.nm)+'</b>'+(o.unnamed?' <em>inferred</em>':(SAB_PI.indexOf(o.nm)>=0?' <em>Positive Intelligence</em>':''))+'<hr>'
  /* never o.sub: on a hyper-complex that is the clinical correspondence,
     "depression · BPD · anxiety", and the ruling at the drill below keeps it
     off the screen of the person it is about. d is the plain line. And no
     storage index in front of a name, CO-15: Fear is not 001 to anybody. */
  +(o.auth?esc(o.auth)+'<br>':'')+(o.kind==='hy'&&o.d?esc(o.d)+'<br>':'')
  +'weight <b>'+fmtPct('chain',o.w)+'</b><hr><b>built on '+f.length+' address'+(f.length===1?'':'es')+'</b><br>'
  +f.slice(0,5).map(function(n){return esc(n.k)
   +' <b>'+fmtPct('weight',n.sq)+'</b>';}).join('<br>')
  +(f.length>5?'<br>and '+(f.length-5)+' more':'');}
/* AN ATOM IS THE SMALLEST THING DRAWN AND IT MUST WIN ITS OWN PIXEL.

   The scan runs backward so the last thing registered wins, which is the right
   default: later means drawn on top. Atoms break it. They are pushed at
   wheel.js:220, inside the shell loop, long before the addresses at :657, so
   an address whose wedge covers the atom takes every pointer that lands on it.

   That is not a stale ordering, it is a geometry dependent one, which is worse.
   It sat correct for months and only surfaced when a separate fix stopped a
   blank profile carrying twenty one invented law scores. The field moved by a
   few points, an address wedge slid over an atom, and the probe that hovers an
   atom to read the sentence behind it started reporting the address instead.
   Any future change to the arithmetic could do it again to a different atom.

   So atoms are resolved first, and only when the atom layer is actually up. A
   person zoomed in far enough to see atoms is looking at atoms: that is what
   the zoom was for. Two passes rather than a sort, because the common case is
   no atoms on screen at all and that case pays one length check. */
function hitTest(px,py){
 var i,h;
 if(typeof atomA==='function'&&atomA()>0){
  for(i=HIT.length-1;i>=0;i--){h=HIT[i];
   if(h.k!=='atom'||h.x===undefined)continue;
   if(Math.hypot(px-h.x,py-h.y)<=h.rad)return h;}}
 for(i=HIT.length-1;i>=0;i--){h=HIT[i];
  if(h.x!==undefined){if(Math.hypot(px-h.x,py-h.y)<=h.rad)return h;continue;}
  var d=Math.hypot(px-h.cx,py-h.cy);if(d<h.r0||d>h.r1)continue;
  var nz=function(x){while(x<-Math.PI)x+=TAU;while(x>Math.PI)x-=TAU;return x;};
  var a=Math.atan2(py-h.cy,px-h.cx);
  if(nz(a-h.a0)>=0&&nz(h.a1-a)>=0)return h;}
 return null;}
const loc=function(e){var b=cv.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top];};
let DRAG=null, PAN=null;
/* A finger is not a mouse and this cost a person their reading.
   The canvas carries touch-action:none, so it swallows a scroll gesture
   rather than passing it to the page. Combined with drag to charge, a
   thumb landing on the wheel to scroll dragged the value underneath it
   and saveYou() wrote it. Reproduced at 390 wide: a touch on Denial Of
   Light and a 60px drag upward moved Anger from 8.0 to 10.0 and the page
   did not move at all, and the charge was simply gone.

   On a coarse pointer the drag does not arm. A tap still opens the
   address, which is the thing a finger is actually good at, and the
   gesture reaches the page so the wheel stops being a dead zone. */
const COARSE=(typeof matchMedia==='function')&&matchMedia('(pointer:coarse)').matches;
/* A FINGER'S PRESS WAITS FOR ITS RELEASE. GF in TASKS.md, his words: "I want
   to be able to pinch zoom, and I can't, and the second that I put my fingers
   on it, the overlay dominates." Reproduced at 390 with a real two finger
   touch: the first finger's pointerdown ran hitPress on the spot, so a pinch
   that began on a mark opened that mark's drill before the second finger had
   landed. A tap is a press and a release in one place, so on a finger the
   press is armed here and fired on pointerup, and dropped by a second finger
   (fieldPinch below) or by the browser taking the gesture for a scroll
   (pointercancel). A mouse still acts on the press, as it always has. */
let TAP=null;
cv.addEventListener('pointerdown',function(e){
 /* a second finger is a pinch, never a press on whatever it landed on */
 if(fieldFingers()>1){fieldPressDrop();return;}
 var L=loc(e),x=L[0],y=L[1],h=hitTest(x,y);
 /* empty canvas, or the core, is grab space: the frame moves, nothing is set */
 if(!h||h.k==='core'){
  if(e.button===0||e.pointerType!=='mouse'){
   PAN={x:x,y:y,px:S.panx||0,py:S.pany||0,moved:false,core:!!h};
   /* a pointer that has already been released cannot be captured, and the
      throw would take the handler down with it */
   try{cv.setPointerCapture(e.pointerId);}catch(err){}
   cv.style.cursor='grabbing';}
  if(!h)return;}
 var touch=COARSE||e.pointerType==='touch'||e.pointerType==='pen';
 if(h.k==='node'&&h.n.cf&&!touch){
  DRAG={mode:'cf',cf:h.n.cf,y:y,s:S.charge[h.n.cf],node:h.n,moved:false};
  try{cv.setPointerCapture(e.pointerId);}catch(err){}
  return;}
 /* THE CORE NEVER GOES THROUGH TAP. GF deferred every touch press to
    pointerup so a drag could still be told from a tap, but pointerup checks
    TAP before it checks PAN and returns the moment TAP is set, so a core
    touch armed both and PAN, the branch that actually opens the core
    reading ("a press on the core that never moved is still a click on the
    core", below), never ran. hitPress itself has no case for the core, by
    the design recorded above it: opening it from a synchronous mouse press
    would fire the reading before a drag could start. Reproduced with
    proto/mobile/coretap.js: 0 of 6 opened the reading on a coarse pointer,
    where a tap on an address still opened its own. Left to PAN alone, on
    every pointer type, as it always was. */
 if(e.pointerType==='touch'){if(h.k==='core')return; TAP={h:h,e:{shiftKey:false},id:e.pointerId};return;}
 hitPress(h,e);});
/* WHAT A PRESS ON A MARK DOES, ONE COPY FOR EVERY PICTURE OF THE FIELD.

   This was the tail of the handler above, inline. The two renditions in
   ui/rings.js draw the same things and a press on one of them has to do what
   the same press does on the wheel, so the tail is lifted out unchanged
   rather than copied, and both call it. A copy would have been the second
   list of what a mark opens, and the first time one of them learned a new
   kind the other would have gone on opening nothing.

   Moved and not changed. The address line read "&&touch", which on the
   wheel was always true by the time it was reached, because a mouse press
   on an address has already armed the drag above and returned. A rendition
   has no drag, so every press it makes on an address is the tap case. */
function hitPress(h,e){
 /* ONE SOUND FOR A PRESS ON A MARK, on the wheel and on both renditions, since
    all three come through here. Before this the Field made no sound at all:
    the owner pressed it with the switch on and heard nothing, 2 October. */
 if(typeof sfx==='function')sfx('field',false,fieldSonReading(h));
 if(h.k==='node'&&h.n.cf){ /* a tap reads the address, it never writes it */
  S.pin=null; runNodeDrill(h.n); render(); return;}
 /* the same setters as the left rail's icons, so the same guard, notYours in
    personas.js: on a worked example a press refuses rather than loading the
    blank own profile under the person. */
 /* A DOMAIN, AN ARCHETYPE AND A MASK OPEN THEIR DRILL. DY: the owner
    pressed a domain, Ideological and Magician on the shipped Field and the
    Selection panel stayed on "Nothing selected" every time, on all three
    pictures, because this dispatch sent those three kinds to the setters or
    to a bare render and never to a drill. The setters still run as they
    always did, and the drill opens after them so it reads the selection the
    press just made. On a worked example the setter refuses, and the drill
    still opens, because reading a thing is not changing it. The mask left
    the Field for the Body's figure, CH in TASKS.md, and its press went with
    it: bmWire in ui/map.js opens the same drill. */
 var said=function(){S.pin=null;
  if(h.k==='dom')runDomDrill(DOMAINS[h.j]);
  else if(h.k==='mk')runMaskDrill(MASKS.filter(function(m){return m.nm===h.o.nm;})[0]||h.o);
  else runArchDrill(ARCH[h.j]);};
 if(h.k==='dom'){if(notYours('change the blueprint domain')){said();return;}
  if(e.shiftKey){var k=S.doms.indexOf(h.j);
   if(k>=0){if(S.doms.length>1)S.doms.splice(k,1);}else S.doms.push(h.j);}
  else S.doms=[h.j];
  buildSoul();syncSoul();saveYou();said();render();return;}
 if(h.k==='arch'){if(notYours('change the archetype')){said();return;}
  if(e.shiftKey){var k2=S.arcs.indexOf(h.j);
   if(k2>=0){if(S.arcs.length>1)S.arcs.splice(k2,1);}else S.arcs.push(h.j);}
  else S.arcs=[h.j].concat(S.arcs.filter(function(z){return z!==h.j;}).slice(0,3));
  buildSoul();syncSoul();saveYou();said();render();return;}
 if(h.k==='mk'){said();render();return;}
 if(h.k==='law'){S.pin=null;runLawDrill(SI[h.j]);render();return;}
 /* a seat band opens the seat. runSeatDrill takes the APC entry rather than a
    name, looked up here rather than passed a string it would have to parse,
    which is how the Summary already calls it. */
 if(h.k==='seat'){S.pin=null;
  var sc=APC.filter(function(x){return x.b===h.b;})[0];
  if(sc)runSeatDrill(sc); render(); return;}
 /* an atom holds, and holding it lights that one line and opens what it is.
    Pressing the one you are holding lets it go. */
 if(h.k==='atom'){
  var held=S.atom&&S.atom.i===h.n.i&&S.atom.ei===h.v.ei;
  S.atom=held?null:{i:h.n.i,ei:h.v.ei};
  S.pin=null; if(!held)runAtomDrill(h.n,h.v); render(); return;}
 /* the core is grab space. A press on it arms the pan above, and pointerup
    opens the reading only if the pointer never moved. Opening it here as well
    meant the drill fired on press and the drag never happened. */
 if(h.k==='gate'){S.pin=null;runGatesDrill(h.v.k);render();return;}
 /* a pole drawn in the core on a phone, GF, is the door the strip's end was */
 if(h.k==='pole'){S.pin=null;runPoleDrill(h.end);render();return;}
 var o=h.o||null;
 var same=o&&S.pin&&S.pin.nm===o.nm&&S.pin.kind===o.kind;
 S.pin=same?null:o; runDrill(S.pin); render();}
/* THE FRAME. The wheel is the instrument and a person reads it by moving in.
   The pointer keeps the address under it fixed while the scale changes, so
   zooming toward a segment lands on that segment. F reframes. */
/* WHAT ZOOM REACHED IS SAID ON THE GLASS BAR. paintDepth marked the depth
   button zoom had reached, so a person could see the extra detail came from
   the gesture and not from them. The depth row is gone, and the bar marks
   each layer zoom brought in instead, one circle at a time, fbPaint in
   ui/fieldbar.js. The line under the bar that once said it in words stays
   gone, ruled 25 September (BA2). coreResolved and fetResolved stay in
   wheel.js: they are the names of the layers, and the functional gate reads
   them to hold the order the layers arrive in. */
function setZoom(z,ax,ay){
 /* THE CEILING HAS TO CLEAR THE DEEPEST LAYER, or the deepest layer does not
    exist. The ceiling was five and the atoms open at 5.20, so the one thing
    past the fetters could not be reached by any gesture and the layer was
    dead code that measured correctly. A threshold above the ceiling is a
    feature nobody can get to. */
 var lo=1, hi=WHEEL_ZOOM_MAX, nz=Math.max(lo,Math.min(hi,z));
 if(nz===S.zoom)return;
 var wx=(ax-CX)/U, wy=(ay-CY)/U;
 /* a zoom is a person's change, so a layer it brings in arrives rather than
    appearing: layGesture in ui/wheel.js */
 layGesture();
 S.zoom=nz; reframe();
 S.panx += ax-(CX+wx*U); S.pany += ay-(CY+wy*U);
 reframe(); render();
 /* the room under the Field follows the zoom, ui/sound.js */
 if(typeof atmZoom==='function')atmZoom(nz,WHEEL_ZOOM_MAX);}
/* paintLegend is gone with the legend it wrote. Ruled 25 September (BA9), and
   the reason is at wheelLegend's old place in wheel.js. */
cv.addEventListener('wheel',function(e){
 if(S.tab!==TAB.FIELD)return;
 e.preventDefault();
 var L=loc(e);
 setZoom(S.zoom*(e.deltaY<0?1.12:1/1.12),L[0],L[1]);},{passive:false});
addEventListener('keydown',function(e){
 /* THE FIELD IS NOT THE ONLY FRAME NOW. LQ in TASKS.md: "when I hit F on the
    body, I can't reframe." True, and silent: F only ever knew the Field, so
    on the Body it did nothing and said nothing. The Body's own way back is a
    mouse button, "Whole body" (bmWhole, ui/map.js), shown only once a camera
    has moved in. F now calls that same function on the Body, so a keyboard
    reaches the move a mouse already had, for every panel that is opened. */
 if(S.tab!==TAB.FIELD&&S.tab!==TAB.ENERGY)return;
 var t=e.target&&e.target.tagName;
 if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return;
 /* a chord is the browser's or the system's, never the Field's: Ctrl F is
    find, and it reframed the wheel on the way past */
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 var k=e.key.toLowerCase();
 if(k==='f'&&S.tab===TAB.ENERGY){
  if(PMLAYER==='map'&&bmZoomed()){bmWhole();}
  return;}
 if(S.tab!==TAB.FIELD)return;
 /* F, plus and minus answer for the picture that is up. They only knew the
    wheel, so on Frames and Dial F reframed a wheel nobody could see and said
    so. fieldReframe and fieldZoomBy in ui/rings.js ask which picture is up. */
 if(k==='f'){fieldReframe();return;}
 if(k==='+'||k==='='){fieldZoomBy(1.25);return;}
 if(k==='-'||k==='_'){fieldZoomBy(1/1.25);return;}});
const HOWTO_ZOOM_OUT='Reframed. Scroll on the wheel to move in and the core opens as you go, drag to move the frame, F to come back.';
cv.addEventListener('pointerup',function(e){
 cv.style.cursor='';
 if(TAP){var tp=TAP; TAP=null; if(tp.id===e.pointerId)hitPress(tp.h,tp.e); return;}
 if(PAN){var wasCore=PAN.core, moved=PAN.moved, px0=PAN.x, py0=PAN.y; PAN=null;
  /* a press on the core that never moved is still a click on the core. A
     mouse or a pen already sounded it at the press, through hitPress; a
     finger never reaches hitPress for the core, so a finger's tap on it was
     the one silent press on the Field, and it sounds here */
  if(!moved&&wasCore){if(e.pointerType==='touch'&&typeof sfx==='function')sfx('field');S.pin=null;runCoreDrill();render();}
  /* A FINGER TOUCHES A WIRE BY TAPPING IT, because a finger has no hover and
     the spark is otherwise an arrival of the pointer. A tap on bare canvas
     that lands on a thread sparks; a mouse already sparked on the way in. A
     frame that moved under the pointer is a new frame, so whatever thread is
     under it now is taken in without a sound. */
  else if(!moved&&e.pointerType!=='mouse'){var sw=wireOn(px0,py0);if(sw&&typeof sfx==='function')sfx('spark',false,fieldWireReading(sw));}
  if(moved){var Lm=loc(e);WIRE_AT=wireKey(wireOn(Lm[0],Lm[1]));}
  return;}
 /* A MOUSE PRESS ON AN ADDRESS THAT NEVER MOVED IS A TAP, and it sounds like
    one. It arms the drag at the press and opens the drill here, so it never
    reaches hitPress, and the Field press was silent on the one mark a person
    presses most. A drag that moved is setting a value, not pressing, and
    stays silent. */
 if(DRAG&&!DRAG.moved&&DRAG.node){var n=DRAG.node;DRAG=null;if(typeof sfx==='function')sfx('field',false,fieldSonReading({k:'node',n:n}));S.pin=null;runNodeDrill(n);render();return;}
 DRAG=null;});
cv.addEventListener('pointercancel',function(){PAN=null;DRAG=null;TAP=null;cv.style.cursor='';});
/* double click puts the frame back, the same thing F does, because a person
   who has panned into a corner should not have to find a keyboard. */
cv.addEventListener('dblclick',function(){S.zoom=1;S.panx=0;S.pany=0;reframe();render();
 if(typeof atmZoom==='function')atmZoom(1,WHEEL_ZOOM_MAX);});
cv.addEventListener('pointermove',function(e){
 /* two fingers down is the pinch's, and fieldPinch moves the frame */
 if(fieldFingers()>1)return;
 var L=loc(e),x=L[0],y=L[1];
 /* PAN. Left press and drag anywhere the wheel is not a target and the frame
    moves under the pointer. The scroll wheel already zoomed and F already
    reframed, so the one thing missing was moving the view without changing it.
    Nothing here writes to the reading. */
 if(PAN){
  S.panx=PAN.px+(x-PAN.x); S.pany=PAN.py+(y-PAN.y);
  PAN.moved=PAN.moved||Math.hypot(x-PAN.x,y-PAN.y)>3;
  /* AND THE FRAME IS REBUILT. This wrote S.panx and then called render, and
     render draws from CX and CY, which only reframe() ever sets. So the
     numbers moved and the picture did not, at every zoom level. Measured: a
     72 pixel drag moved panx from 0 to 72 and left CX at 332. */
  reframe(); render(); return;}
 if(DRAG){var d=(DRAG.y-y)/22;
  if(Math.abs(DRAG.y-y)>3)DRAG.moved=true;
  toYou();S.charge[DRAG.cf]=clamp(DRAG.s+d,0,10);
  syncCh();saveYou();render();return;}
 /* A FINGER HAS NO HOVER. This readout is what a mouse sees resting over a
    mark, and a finger moving on the glass put it up over the middle of the
    picture: the overlay that "dominates" in GF, measured at 390 as a 158 by
    147 panel reading "mask Ideological" on top of the core mid pinch. A tap
    opens the mark's reading instead, on its release. */
 if(e.pointerType==='touch'||e.buttons||e.isTrusted===false)return;
 var h=hitTest(x,y),pr=$('probe');
 /* the tension lines, touched: a spark on arriving at one, on bare canvas
    only, since a mark under the pointer is what it is pointing at */
 wireTouch(h?null:wireOn(x,y));
 fieldSonHover(h);
 S.hover=h?(h.n||h.o||null):null;
 rlEcho(h);
 if(!h){pr.classList.remove('on');cv.style.cursor='crosshair';return;}
 var t=describe(h,computeSeen());
 if(!t){pr.classList.remove('on');return;}
 cv.style.cursor=(h.k==='node')?'ns-resize':'pointer';
 pr.innerHTML=t;
 probeAt(pr,cv,x,y);});
/* WHERE THE READOUT GOES, for a pointer at x and y inside el. Lifted out of
   the canvas's own handler unchanged, because a rendition of the Field puts
   the same readout up over the same stage and has to place it by the same
   rule, and the rule below was learned the hard way. */
function probeAt(pr,el,x,y){
 /* THE READOUT SAT ON THE POINTER, AND IT WAS THE COORDINATES. BA6.

    x and y are measured from the canvas and the readout is positioned against
    .stage, and the two stopped being the same box when the stage grew its 128
    pixel lanes and the rows above the wheel. Nothing translated them, so every
    readout landed 110 pixels left of and 87 above where it was aimed, which is
    on top of the pointer: measured at 1600 on Abraham, the core's readout at
    673,539 by 300,229 with the pointer at 783,626. It is pointer-events none
    and the press did reach the core, but the readout covered what the pointer
    was on and printed "Click for the breakdown" beside it, so a person aimed at
    the words, left the core for a law, and the click opened the law. His report
    was exact: the tooltip covers the mouse point.

    So the pointer is moved into the stage's box first, and on each axis the
    readout goes to whichever side of it has room. The clamp that was here
    could not do that: Math.min(CW-312) and Math.min(CH-200) pulled the box
    back over the pointer near the right and bottom of the wheel, and 200 is
    shorter than the core's own readout. Either side starts eighteen pixels
    clear of the pointer.

    An axis with room on neither side holds the readout inside the stage
    instead, because clear on one axis is already clear of the pointer. The
    first cut of this let it overflow, and at 390 the stage cut 81 of 136
    readouts off at its edge. The pointer can only be covered on a stage too
    small for the readout on both axes at once. */
 var box=pr.offsetParent||el.parentNode;
 var sx=el.offsetLeft+x, sy=el.offsetTop+y, pw=pr.offsetWidth, ph=pr.offsetHeight;
 var side=function(at,size,room){
  return at+18+size<=room?at+18:at-18-size>=0?at-18-size:Math.max(0,Math.min(room-size,at+18));};
 pr.style.left=side(sx,pw,box.clientWidth)+'px';
 pr.style.top=side(sy,ph,box.clientHeight)+'px';
 pr.classList.add('on');}
cv.addEventListener('pointerleave',function(){S.hover=null;DRAG=null;rlEcho(null);$('probe').classList.remove('on');WIRE_AT=null;FIELD_SON_AT=null;});
/* ============================================================
   THE TENSION LINES SPARK. 2 October, the owner: "Make sure there's sound
   effects for the tension lines on the field." The lines are the threads
   pulses() runs on, PUL in ui/wheel.js, from an address to its pattern and
   on in to the core. The sound is the spark row in ui/sound.js, and why it
   is a touch and not a bed is written there.

   AN ARRIVAL, NOT A HOVER HELD. WIRE_AT is the thread the pointer is on, by
   its two ends. A spark plays only when that changes to a thread, so a
   pointer resting on a line, or sliding along it, is silent, and sweeping
   across the web sparks on each new line it meets, down to the row's own
   gap. Off a line, WIRE_AT is cleared, so coming back to the same line is
   arriving again.

   The Wheel uses its canvas hit record; Frames and Dial pass the same
   semantic descriptors from their SVG paths into wireTouch.
   ============================================================ */
var WIRE_AT=null;
function wireOn(x,y){
 if(S.tab!==TAB.FIELD||(typeof fviewOn==='function'&&fviewOn()))return null;
 return threadAt(x,y,true);}
function wireKey(k){return k&&k.key||null;}
function fieldWireReading(k){return k&&k.ids.length?sonifyLink(k.key,k.ids,sonifyMode(),k.tension):null;}
function wireTouch(k){
 var was=WIRE_AT; WIRE_AT=wireKey(k);
 if(WIRE_AT&&WIRE_AT!==was&&typeof sfx==='function')sfx('spark',false,fieldWireReading(k));}
var FIELD_SON_AT=null;
function fieldSonReading(h){
 if(!h)return null;
 if(h.k==='seat')return sonifyBand(h.b,sonifyMode());
 return (h.k==='node'||h.k==='anchor'||h.k==='atom')&&h.n?sonifyRegister({kind:'address',id:h.n.i},sonifyMode()):null;
}
function fieldSonHover(h){var r=fieldSonReading(h), key=r&&r.key||null, was=FIELD_SON_AT;FIELD_SON_AT=key;if(key&&key!==was)sonifyPoint(r);}
/* ============================================================
   THE RENDITIONS ANSWER THE WAY THE WHEEL DOES. BP8.

   Each mark ui/rings.js draws carries the index of a hit record shaped like
   the wheel's own, so hovering one puts up this readout in describe()'s words
   and pressing one runs hitPress, the wheel's own dispatch. The mockups gave
   every mark a native tooltip instead. Kept, that would have been a second
   wording of every element on the surface beside the first, and no press on
   a rendition would have opened anything at all.

   Three differences, each for a reason. Nothing can be dragged, so an
   address says click and not drag. The core opens on the press, because on
   the wheel a press on the core also takes hold of the frame to move it, and
   a rendition has no frame to move. And the two things the wheel never drew
   get lines of their own: a seat's mark, which carries no word on the
   drawing, and the four addresses outside the body.
   ============================================================ */
function frDescribe(h,r){
 if(h.k==='seat'){var n=W.filter(function(x){return x.b===h.b;}).length;
  return '<u>point</u> <b>'+esc(h.b)+'</b><hr>'+n+' addresses<hr><b>Click for detail.</b>';}
 /* the anchor named itself and stopped, so a ring a person hovered carried a
    weight that counts in DQ and said nothing about it. anchorSays
    (ui/drills.js) is the same sentence the drill prints. */
 if(h.k==='anchor')return '<u>outside the body</u> <b>'+esc(h.n.k)+'</b><hr>'+esc(h.n.a||'')
  +(anchorSays(h.n)?'<hr>'+anchorSays(h.n):'');
 return describe(h,r,true);}
(function(){
 var fr=$('frend'); if(!fr)return;
 var hitOf=function(e){var t=e.target&&e.target.closest?e.target.closest('[data-h]'):null;
  return t?(FR_HIT[+t.getAttribute('data-h')]||null):null;};
 fr.addEventListener('pointermove',function(e){
  /* a finger has no hover, the wheel's own reason above */
  if(e.pointerType==='touch'||e.buttons||FZDRAG||fieldFingers()>1||e.isTrusted===false)return;
  var h=hitOf(e),pr=$('probe'); wireTouch(h&&h.k==='sonwire'?h.son:null);fieldSonHover(h); if(!pr)return;
  var vr=h&&h.k==='sonwire'&&h.son?{key:'wire:'+h.son.key}:fieldSonReading(h);
  if(vr&&e.target.closest)sonifyFlash(e.target.closest('[data-h]'),vr.key);
  if(h&&h.k==='sonwire'){pr.classList.remove('on');return;}
  var t=h?frDescribe(h,computeSeen()):'';
  if(!t){pr.classList.remove('on');return;}
  pr.innerHTML=t;
  var b=fr.getBoundingClientRect();
  probeAt(pr,fr,e.clientX-b.left,e.clientY-b.top);});
 fr.addEventListener('pointerleave',function(){FIELD_SON_AT=null;WIRE_AT=null;$('probe').classList.remove('on');});
 fr.addEventListener('click',function(e){
  var h=hitOf(e); if(!h)return;
  $('probe').classList.remove('on');
  /* an address outside the body holds no charge of its own and has no drill
     yet, so its readout promises nothing and the press does nothing */
  if(h.k==='anchor')return;
  if(h.k==='sonwire'){if(e.isTrusted&&e.pointerType!=='mouse'&&h.son){sfx('spark',false,fieldWireReading(h.son));if(e.target.closest)sonifyFlash(e.target.closest('[data-h]'),'wire:'+h.son.key);}return;}
  if(h.k==='core'){S.pin=null;runCoreDrill();render();return;}
  hitPress(h,e);var vr=fieldSonReading(h);if(vr&&e.target.closest)sonifyFlash(e.target.closest('[data-h]'),vr.key);});})();

/* ============================================================
   THE PINCH. GF in TASKS.md, 27 September, his words: "I want to be able to
   pinch zoom, and I can't, and the second that I put my fingers on it, the
   overlay dominates."

   Reproduced before this existed, at 390 with isMobile and hasTouch and two
   real touch points driven through the browser's own input pipeline, a
   spread from 60 to 200 pixels on each picture:

     Wheel    S.zoom 1 before and 1 after. Nothing anywhere listened for two
              fingers: the zoom was wired to the mouse wheel and to keys and
              to nothing else. touch-action pan-y on the canvas, which is
              right, kept the browser's own zoom off it, so the gesture went
              nowhere. Each finger was read as a mouse instead: the first
              pressed whatever mark it landed on and opened its drill, and
              moving put the hover readout over the core.
     Frames   FZ.s 1 before and 1 after, and the page's visualViewport scale
     Dial     went from 1 to 4.96. #frend had no touch-action, so the browser
              took the pinch as a zoom of the whole page: the bar, the glass
              bar and every panel grew with it and the picture's own zoom
              never moved. That is the "I can pinch zoom here" in the same
              message, and it is why the overlay dominated there too.

   So both hosts take two fingers here, off the touch events, which are the
   only events that say how many fingers are down and the only ones whose
   default can still be refused once the browser has seen them. The distance
   between the fingers scales the picture about their midpoint, the midpoint
   moving pans it, and the wheel and the renditions each go through the zoom
   they already had, setZoom in this file and fzAt in ui/rings.js, so the
   ceilings, the layers a zoom brings in and the glass bar's circles all
   answer to a pinch exactly as they answer to a scroll. One finger is left
   alone entirely: it still scrolls the page, which is the lesson recorded at
   COARSE above and the functional gate's "a finger reads the wheel".
   ============================================================ */
var FINGERS={}, PINCH=null, PINCH_END=0;
/* fingers are counted in the capture phase at the window, so the count is
   already right when a host's own pointerdown for the second finger runs */
addEventListener('pointerdown',function(e){if(e.pointerType==='touch')FINGERS[e.pointerId]=1;},true);
['pointerup','pointercancel'].forEach(function(t){
 addEventListener(t,function(e){delete FINGERS[e.pointerId];},true);});
function fieldFingers(){return Object.keys(FINGERS).length;}
/* whatever one finger had started is not also a press, a pan or a drag */
function fieldPressDrop(){TAP=null;PAN=null;DRAG=null;FZDRAG=null;
 var pr=$('probe'); if(pr)pr.classList.remove('on');}
function fieldPinch(host,wheel){
 if(!host)return;
 var two=function(e){var a=e.touches[0],b=e.touches[1],r=host.getBoundingClientRect();
  return {d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),
   x:(a.clientX+b.clientX)/2-r.left, y:(a.clientY+b.clientY)/2-r.top};};
 host.addEventListener('touchstart',function(e){
  if(S.tab!==TAB.FIELD||e.touches.length<2)return;
  if(wheel===fviewOn())return;
  PINCH=two(e); fieldPressDrop();
  if(e.cancelable)e.preventDefault();},{passive:false});
 host.addEventListener('touchmove',function(e){
  if(!PINCH||e.touches.length<2)return;
  /* refused while the browser still allows it, so no page zoom and no scroll
     starts under the pinch. A browser that already committed to a scroll
     makes this uncancelable, and the picture still follows the fingers. */
  if(e.cancelable)e.preventDefault();
  var n=two(e), k=PINCH.d>0?n.d/PINCH.d:1, dx=n.x-PINCH.x, dy=n.y-PINCH.y;
  if(wheel){
   setZoom(S.zoom*k,n.x,n.y);
   if(dx||dy){S.panx=(S.panx||0)+dx; S.pany=(S.pany||0)+dy; reframe(); render();}}
  else{
   fzAt(FZ.s*k,n.x,n.y);
   if(dx||dy){FZ.x+=dx; FZ.y+=dy; fzClamp(); fzApply();}}
  PINCH=n;},{passive:false});
 var end=function(e){if(PINCH&&e.touches.length<2){PINCH=null;PINCH_END=performance.now();}};
 host.addEventListener('touchend',end); host.addEventListener('touchcancel',end);
 /* the last finger up after a pinch is not a tap on what it lifted from */
 host.addEventListener('click',function(e){
  if(performance.now()-PINCH_END<400){e.stopPropagation();e.preventDefault();}},true);}
fieldPinch(cv,true);
fieldPinch($('frend'),false);

/* ---- collapsible sections ---- */
/* One open section per rail. It was a single value, so opening anything on
   the right would have folded the left. */
/* EVERY SECTION CAN BE OPEN AT ONCE. Ruled.

   This was one open per rail: clicking Child fetters folded Awareness shut, so
   a person could never see the blueprint and the axes they were setting at the
   same time, which is the one comparison the left rail exists to support.
   Folding is for getting a long rail under control, not for rationing what a
   person is allowed to look at.

   A set per rail rather than a single value, so the state is what is open
   rather than what is the one thing open. The drill still opens Selection when
   a reading arrives, and now it opens it beside what was already there instead
   of closing it. */
/* lean opens with soul because it holds Orientation and Balance, which sat in
   soul and were open on arrival until the rail split into Spirit and Psyche.
   A split that closed them would have taken two readings off the first rail a
   person sees, and nobody ruled that. */
/* SPIRIT OPENS TOO, BECAUSE A CLOSED STATES READ AS AN EMPTY ONE.

   The owner, 26 September: "the left side of that screen doesn't have the
   spiritual layer to it yet, where is it, your Eastern Western sign". It did.
   renderSpirit has filled #spirit on every render since the engine was built,
   sun, moon, rising, the year animal, life path, the design gates and the gene
   key, and the functional gate has asserted the text for a real birth date.
   Measured on the built file: 2263 characters of markup with a birth date on
   file, 132 without. What nobody measured was whether a person could see it.
   spirit was never in this set, so the section arrived closed, a header with
   nothing under it, and a closed header reads as a section with nothing in
   it, which is how it came to be reported to the team as unwired.

   Only the default moves. A person who closes it keeps it closed, because
   the header writes this same set. */
/* AND NOW IT OPENS CLOSED, ON HIS WORD, WHICH REVERSES THE PARAGRAPH ABOVE.
   EZ in TASKS.md: States went to the head of the rail as Root energetics,
   "and I want that one to start closed." The finding above still holds, a
   closed header can read as an empty one, and it is answered differently
   now: the section says what it holds in its own name, where States sat
   fifth under a word nobody read as birth data. Its key is energetics, not
   spirit, so nothing that remembered the old section opens the new one by
   accident. (It was the first thing in the rail until 3 October, when
   Energetic summary moved above it from the right rail; both still open
   closed, off the same empty left set below, so the move needed no entry
   here.) */
/* avrel and avbec, the Avatar page's Release and Become panels, stand open
   on arrival: they are that page's content, not a reading to unfold. client,
   the practitioner's info rail (pracRail, ui/practitioner.js), the same, 29
   November: it is what that rail is for, and shut it read as an empty rail. */
/* AND SINCE 6 December the Avatar's rails are split by his rule, pertinent
   left and summary right (shell/body.html): Point and Mask on the left,
   Summary, Release and Become on the right, every one of them open on
   arrival for the same reason. Release changed rails, so its key moved
   with it. Since 11 December (AVF-33) Release and Become are one section,
   avrb, which is data-fixed and so open without an entry here; its key is
   new, so nothing that remembered either old section opens it by accident. */
/* and since 20 December the Avatar's left rail is one fixed section, avseats
   (shell/body.html), open without an entry here like avrb */
var OPENSEC={left:{}, right:{you:1, client:1}};
/* which surfaces have already had their sections seeded, so a tab opens what
   it is about the first time and never argues with a person who closed it. */
var SEC_SEEDED={};
function railOf(sec){return sec.dataset.rail||'left';}
function wireSections(){
 document.querySelectorAll('.lsec').forEach(function(sec){
  var hd=sec.querySelector('.lsec-hd'); if(!hd||hd._w)return; hd._w=1;
  /* a fixed section is always open and its head presses nothing: Insight,
     30 November, "Get rid of that right panel's ability to close" */
  if(sec.hasAttribute('data-fixed'))return;
  /* a head that is not a button is a plain header and presses nothing:
     Psychospiritual, 1 December, his words, "a plain header, not a
     dropdown". Its grids open from the two lines under it (awSum) */
  if(hd.tagName!=='BUTTON')return;
  /* OPENING A SECTION USED TO THROW THE RAIL DOWN THE PAGE.

     Opening Matrix put 171 cells into the rail, the column grew by 264px,
     and the browser's scroll anchoring chose an anchor below the fold and
     moved scrollTop from 0 to 355 to keep it still. Measured, not guessed:
     the rail jumps exactly that far every time.

     Scroll anchoring is off on the rail, and the thing that should stay
     still is named rather than left to the browser to pick: the header you
     just pressed. Its position on screen is taken before the layout changes
     and restored after, so the section opens under your finger and nothing
     else moves. */
  hd.onclick=function(){var rl=railOf(sec);
   var sc=hd.closest?hd.closest('.sc'):null;
   var was=sc?hd.getBoundingClientRect().top:0;
   var k=sec.dataset.sec, set=OPENSEC[rl];
   var opening=!set[k];
   if(set[k])delete set[k]; else set[k]=1;
   paintSections();
   railSection(sec,opening);
   if(opening&&typeof fitGrids==='function')requestAnimationFrame(fitGrids);
   if(!sc)return;
   /* PRESSING A HEADER PUTS THAT SECTION AT THE TOP. ALWAYS.

      Matrix puts 171 cells into the column and its header sits below the
      fold, so pressing it both scrolled the header into view and grew the
      rail by 264px underneath. That is the screen jumping around, and it was
      the browser choosing where to land rather than the product.

      Holding the header exactly still is not the fix either: it leaves what
      you just opened below the bottom edge, and on a close it cannot hold at
      all, because the column shrinks and scrollTop clamps.

      So there is one rule in both directions. Press a header and that
      section goes to the top. Opening, you see what you opened. Closing, you
      see the section you just collapsed and what follows it. The movement is
      the same every time, which is what stops it reading as a jump: a person
      learns it once.

      The rail carries a tail below its last section so there is always room
      to finish the move. Without it scrollTop clamped and the header stopped
      530px short, which is a movement that starts and does not arrive. */
   /* the top is the rail's padding edge and not its border edge, 30 November.
      Measured from the border edge the header landed flush on the panel's
      rim, 16 pixels above where the rail's first line sits. A bare word there
      read as merely tight; once the left rail's headers became outlined rows
      (head.html, "THE LEFT RAIL'S HEADERS ARE BUTTONS") the rim and its
      rounded corner cut the row's top edge off on every press. */
   var top=sc.getBoundingClientRect().top+(parseFloat(getComputedStyle(sc).paddingTop)||0);
   sc.scrollTop+=(hd.getBoundingClientRect().top-top);
   void was; void opening;};});
 paintSections();}
function paintSections(){
 document.querySelectorAll('.lsec').forEach(function(sec){
  var fixed=sec.hasAttribute('data-fixed'), on=fixed||!!OPENSEC[railOf(sec)][sec.dataset.sec];
  sec.classList.toggle('open',on);
  var hd=sec.querySelector('.lsec-hd');if(hd&&!fixed&&hd.tagName==='BUTTON')hd.setAttribute('aria-expanded',on?'true':'false');});}
/* THE LEFT COLUMN CLOSES, EZ in TASKS.md: "I want to be able to close up that
   column." A section folds its own body; this folds the whole column to the
   width of the one control that opens it again, and the stage takes the rest.
   It is a body class and not a display write, because the grid that places
   the column is in the sheet and the sheet is the one writer of layout.

   Kept in the store as a convenience and nothing more: a store that cannot be
   read opens the column, which is the state nobody has to find their way
   back from. The canvas refits itself off its own ResizeObserver; the icon
   grids do not, because a grid in a shut column measures nought and fitGrid
   rightly skips it, so they are refitted on the way back open. */
function colFoldPaint(shut){
 document.body.classList.toggle('lshut',shut);
 var b=$('lfold'); if(!b)return;
 var say=shut?'Open the left column':'Close the left column';
 b.setAttribute('aria-expanded',shut?'false':'true');
 /* fbTip and not data-tip straight: on a phone a tooltip carrier takes its
    first tap to explain itself, and a fold that has to be pressed twice is
    the toggle rule ui/fieldbar.js already settled for the glass bar */
 b.setAttribute('aria-label',say); fbTip(b,say);}
/* AND IT STARTS SHUT. GO in TASKS.md, his words: "the field left panel starts
   closed," and before that, BD1: "we keep the left panel closed." The Root
   Energetics section was already closed on arrival and still is; what stood
   open on landing was the column itself, with Energy and Lean unfolded under
   it, measured at 730 and 305 pixels on a blank profile. So a person who has
   never chosen arrives on a shut column, the stage takes the width, and the
   bar has the room to put Close the tools at its head (ui/fieldbar.js).

   Only a store with nothing in it defaults. A person who opened the column
   keeps it open, because the press writes 'open'. A store that throws still
   opens it, the state nobody has to find their way back from, which is the
   reason given above and it has not changed.

   AND ONLY WHERE THE COLUMN STANDS BESIDE THE STAGE. Below 1181 the columns
   stack under the picture, so a shut column takes nothing from it: measured
   at 390 it became an empty card holding one small mark between the picture
   and the readings, with CQ and DQ behind it. That is a control hidden for no
   room gained, so a phone arrives on the column open, as it always did. The
   width is the sheet's own breakpoint for the grid rule above. */
var LCOL_BESIDE='(min-width:1181px)';
/* THE COMPASS HAS ITS OWN FOLD, round OU, his words: "I want the compass left
   panel to start closed. Yeah, the root energetics panel." One shared fold
   meant a column opened on the Field stayed open on the Compass, which is the
   surface that wants the width. Its state is kept under its own key, and the
   column is repainted from the right key on every arrival (colTab, from
   setTab), so a person who opens it on the Compass keeps it open there and the
   Field's choice is untouched. */
/* AND FLOW HAS ITS OWN, round QF, for the opposite reason to the Compass's.
   His ruling that the left column starts shut names one surface, "the field
   left panel starts closed", and on the Field the column is a rail of readings
   a person can go and open. On Flow it is the input menu: "Left menu will be
   for inputting new." A menu that arrives shut is a control hidden with no
   affordance, which is the one thing this product never does, so Flow's key
   defaults open. The key is its own, the Compass's own pattern, so a person
   who shuts it on Flow keeps it shut on Flow and the Field's choice is
   untouched. */
/* AND KNOWLEDGE HAS ITS OWN, round RB, his words: "on the knowledge start
   with the left and right menus closed." The page is one centre column built
   around the seven seats, so both columns start shut there, at every width:
   on a phone they stack under the codex, and a reference a person came to
   read should not end in two open rails of readings. Its own key, the
   Compass's pattern, so a choice made on the Field does not open it here and
   a person who opens it here keeps it open here. */
/* AND THE JOURNAL HAS ITS OWN, 2 November. It fell through to the Field's
   'lcol', so the Journal and the Field fought over one fold: recorded 28
   October at head.html's "THE LEFT COLUMN IS GONE FROM THE STORY TOO", where
   the Field's open rail turned up over the Journal. The column comes back on
   the Journal in the Full view only, his words "use a left menu and the right
   menu", and there it is the Full view's own left rail (ui/stdash.js), the
   thing a person pressed Dashboard to see. So it defaults open at every
   width, Flow's reason: a rail that arrives shut on the view that exists to
   show it is a control hidden with no affordance. Its own key, so a fold made
   here never moves the Field's and the Field's never moves this one. */
/* THE JOURNAL'S RAIL STARTS SHUT ON EVERY LOAD, 27 November, his ruling on
   the split of Discover: what a person sees first on the Journal is Source
   AI and the imprints, every time. So 'lcols' no longer reads or writes the
   store. A person who opens it has it open for the rest of that load, across
   tab changes, and a reload shuts it again; remembering it across loads would
   break "first thing seen every time". What this replaced is below, at the
   OVERRIDDEN note in colShut. */
var LCOLS_OPEN=true;
function colKey(){
 if(typeof TAB==='undefined'||!S)return 'lcol';
 if(S.tab===TAB.COMPASS)return 'lcolc';
 if(S.tab===TAB.ENERGETICS)return 'lcolen';
 if(S.tab===TAB.RITUAL)return 'lcolf';
 if(S.tab===TAB.KNOW)return 'lcolk';
 if(S.tab===TAB.STORY)return 'lcols';
 if(S.tab===TAB.SUMMARY)return 'lcolsum';
 if(S.tab===TAB.ENERGY)return 'lcolb';
 if(S.tab===TAB.PRACTITIONER)return 'lcolpr';
 if(S.tab===TAB.INTAKE)return 'lcolav';
 return 'lcol'; }
function colShut(){
 /* RITUAL'S OWN RAIL NEVER SHUTS, round SW, his words: "get rid of the
    close-right-icon-column and the left-icon-column, get rid of both of
    those." lcolf already defaults open (dflt, below), but a default is
    only what an EMPTY store answers: before this tab lost its fold icon a
    press here could still write 'shut' under lcolf, and that answer would
    still be read back below. Returned before the store is even opened, so
    nothing this tab ever stored can shut it and nothing is written here
    either: leaving Ritual restores whatever a person had wherever that
    choice is actually made now, which is nowhere, because there is no
    press left to make it. */
 if(typeof TAB!=='undefined'&&S&&S.tab===TAB.RITUAL)return false;
 /* THE FIELD'S RAIL IS SHOWN OPEN, rule 3 of the reskin (18 December,
    round 14 approved whole, rule 138): "LEFT = tools rail, shown OPEN, fully
    visible, no scroll." That replaces GO's "the field left panel starts
    closed", above. Ritual's way: decided before the store is opened, and
    the Field draws no fold control (shell/head.html), so nothing can shut it. */
 if(typeof TAB!=='undefined'&&S&&S.tab===TAB.FIELD)return false;
 /* THE AVATAR'S RAIL IS SHOWN OPEN TOO, 20 December (S5, M1): the Field's way,
    decided before the store is opened. The two tiles and the seven rows are
    the page's way in, so nothing may shut them, and the page draws no fold
    control (shell/head.html). */
 if(typeof TAB!=='undefined'&&S&&S.tab===TAB.INTAKE)return false;
 var beside=true; try{beside=matchMedia(LCOL_BESIDE).matches;}catch(e){}
 var k=colKey();
 if(k==='lcols')return !LCOLS_OPEN;
 /* only a store with nothing in it defaults, and what it defaults to is the
    surface's own answer: shut where the column is a rail, open where it is
    the menu the surface is for, and shut at every width on Knowledge */
 /* AND THE SUMMARY HAS ITS OWN, 20 November, defaulting open, Flow's
    reason. It shared the Field's 'lcol', which starts shut beside the stage,
    and on 20 November the Summary's left rail became where a person's
    celestial placements, root, domains, archetypes and What is running are
    read, his words: "On the left side panel, I want a person's celestial
    information down to their archetypes exposed." A reading that lands
    shut is a reading nobody sees, and a fold made here no longer moves the
    Field's or the other way round. */
 /* AND THE BODY AND THE COMPASS, 27 November, both open, Flow's reason
    once more. Their left columns became their own controls that day (the
    Body's overlay keys, the Compass's climb list, shell/body.html .lown),
    and a column that arrives shut would hide the only overlay switches the
    Body has. The Body had shared the Field's 'lcol', so it gets its own key,
    and a fold made on the Field no longer moves it. OVERRIDDEN for the
    Compass: round OU, "I want the compass left panel to start closed. Yeah,
    the root energetics panel." That panel is gone from the Compass, and the
    rail in its place is the one he asked to see. Energetics, 30 November,
    the same reason: its two views are buttons in that column and nowhere
    else, so the column arrives open. */
 /* AND THE CLIENTS PAGE, 4 December, open, the Energetics reason once
    more. Practitioner fell through to the Field's 'lcol', so it arrived on
    the Field's shut default and a fold made on either page moved the other.
    Its left column is the Clients rail, the only place the roster and the
    Invite button are drawn, so a practitioner arriving fresh saw a figure
    with no way to reach a client or ask for one: tests/praclive.js could
    not press Invite without opening the column itself first. Its own key,
    so a practitioner who shuts it here keeps it shut here. */
 /* AND THE AVATAR, 6 December, open, Flow's reason. It fell through to the
    Field's 'lcol', shut beside the stage, and from today its left column is
    the pertinent information for what a person picks on the stage, his
    words: "Pertinent information goes in the left rail." A detail that
    lands behind a shut column is a detail nobody sees, so it has its own
    key, and a fold made on the Field no longer moves it. */
 var dflt=(k==='lcolf'||k==='lcols'||k==='lcolsum'||k==='lcolb'||k==='lcolc'||k==='lcolen'||k==='lcolpr'||k==='lcolav')?false:(k==='lcolk')?true:beside;
 var shut=dflt;
 /* THE JOURNAL'S OWN RAIL FOLDS AGAIN, 17 November, OVERRIDDEN from the
    10 November ruling kept below for the record: his new annotated
    screenshot asks for exactly the door that round removed, "closes
    left if I click that left box," which is new information and not a
    challenge to the old ruling, so the seats make the change rather
    than relitigate it. The one real reason the stored answer was
    skipped, a hidden control with no way back, is gone now that
    .lfold is shown again on body.tab-story.st-full (shell/head.html):
    this key reads its stored answer exactly as every other surface's
    does, below, defaulting open (dflt, above) the same way Flow's menu
    and the Compass's own rail do not default shut either.
    WHAT THIS REPLACED: "if(k==='lcols')return false;", which hard coded
    the Journal's rail open regardless of what was stored, because its
    one door to shut it did not exist. */
 try{var got=STORE.get(k); shut=got?(got==='shut'):dflt;}catch(e){shut=false;}
 return shut;}
function colTab(){ colFoldPaint(colShut()); }
function colFold(){
 colFoldPaint(colShut());
 var b=$('lfold'); if(!b)return;
 b.onclick=function(){
  var now=!document.body.classList.contains('lshut');
  colFoldPaint(now);
  if(colKey()==='lcols')LCOLS_OPEN=!now;
  else{ try{STORE.set(colKey(),now?'shut':'open');}catch(e){} }
  if(!now&&typeof fitGrids==='function')requestAnimationFrame(fitGrids);
  /* the column's first opening is the rail's first sight, ui/railmotion.js */
  if(!now)requestAnimationFrame(railOpened);};}
/* OPTION TWO OF THE READINGS, round OM, behind the address and nowhere else:
   ?rail=2 draws the six readings as fields of colour with a ring each. The page
   opens on option one, the bars, and a person who never types the address
   never meets this. The sheet that draws it is the last in head.html. */
try{if(/[?&]rail=2(&|$)/.test(location.search))document.body.classList.add('rail2');}catch(e){}
/* THE INSIGHT PANEL TRIM, three live silhouettes, 4 December, R29 and R30 of
   the Insight Panel brief (docs/briefs/insight-panel-v2-2026-12-04.md): "a
   subtly wider-than-rail distinctive panel silhouette... not circular,"
   compared in place rather than as a mockup, the same door ?rail=2 already
   opens and nowhere else. ?insTrim=1, 2 or 3 picks one; the page opens on
   the shipped display and a person who never types the address never meets
   any of the three. The CSS is in shell/head.html, kept with .ins-disp. */
try{var itm=/(?:^|[?&])insTrim=([123])(?:&|$)/.exec(location.search); if(itm)document.body.classList.add('itrim'+itm[1]);}catch(e){}
/* THE FIELD ECHO, EXPERIMENT ONLY, 4 December, R28 and R35 of the same
   brief: a faint synchronized ring on the Field's own figure for whatever
   the Insight panel currently has focused, off by default and reached only
   behind the address. ?fecho=1 turns it on. The hook is insFieldEchoFollow
   (ui/map.js), told from insFollow (ui/insightui.js) exactly when
   insHarmFollow is, and nowhere else: never on a page turn or a mark. */
try{if(/[?&]fecho=1(&|$)/.test(location.search))document.body.classList.add('fecho');}catch(e){}
/* THE RIGHT COLUMN CLOSED FROM LO in TASKS.md ("Add a widget to the right
   menu to collapse it") to 30 November, with its own key per surface from
   round RB (rcol, and rcolk on Knowledge). Both are retired below. rshut is
   still the one class the sheet reads for a shut column, so this keeps it
   off. */
function railFoldPaint(shut){ document.body.classList.toggle('rshut',!!shut); }
/* THE RIGHT COLUMN NO LONGER SHUTS, 30 November. His words, on the Insight
   display: "Get rid of that right panel's ability to close", and he is
   moving away from the fold entirely. #rfold is gone from shell/body.html
   and nothing writes rcol or rcolk any more. This answers open on every tab
   whatever the store holds, because a person who shut the column before
   today still has 'shut' stored, and with the control gone that column
   would have stayed shut with nothing on the screen to open it. The keys are
   left in the store rather than cleared: reading them is harmless now and a
   write here would be one more thing that can fail. railTab still runs on
   every tab change (ui/panels.js) and paints open, so a body still carrying
   rshut from before the change loses it on the first one. Ritual's own
   reason for never shutting, round SW, is the rule for every page now. */
function railShut(){ return false; }
function railTab(){ railFoldPaint(railShut());
 /* the Field's talk is about the Field, so a tab change stops it */
 if(typeof fieldSayLeave==='function')fieldSayLeave(); }

/* ============================================================
   RENDER. One truth, five windows. Nothing here holds its own copy
   of a derived value.
   ============================================================ */
/* The one line that is always on screen: coherence, the tier it names, and
   how much of the field is carrying. Everything else folds behind a label. */
/* THE STACK AND THE INSIGHT READING MOVED TO ui/insightui.js, 18 November.
   The five tabs, the nested cascade, the well and insightSay (Built from,
   Feeds, Reading) are gone: his words, "Let's unnest them", and "This should
   just be the bars". railStack, stkAmount and stkFetBar kept their names and
   lived there until 30 November, when the stack was cut from the rail on his
   words, "anything that is beneath a summary panel... we're going to cut
   that out" (THE DISPLAY, ui/insightui.js). DECISIONS.md, 18 November, names
   each earlier ruling this replaces. */
/* THE BALANCE STRIP, AND WHICH END IS WHICH.

   The two poles are masculine and feminine. cards.js states the codex
   position: masculine is structure and direction, feminine is energy and
   receptivity, masculine runs the right channel and sympathetic, feminine the
   left and parasympathetic, and the spec is explicit that feminine is not
   women and masculine is not men. Outward is the masculine end and inward the
   feminine one.

   The owner ruled the masculine symbol on the left and the feminine on the
   right, which is the opposite handedness from the body. That is not a
   conflict, it is what a mirror is: face one and your right hand is on the
   left. This product is a mirror a person holds up to themselves and the strip
   is drawn the way they would see it, so the screen is mirrored against the
   body on purpose. Logged in BOOK-ERRATA so the codex and the screen disagree
   in writing rather than by accident.

   So the strip reads masculine on the left and feminine on the right, the lean
   is mirrored with it, and the marker still sits where the field actually is.
   The centre is a hairline, the same one the compass draws down its axis. */
const GLYPH_M='<circle cx="10" cy="14" r="6"/><path d="M14.5 9.5L20 4M15.5 4H20v4.5"/>';
const GLYPH_F='<circle cx="12" cy="9" r="6"/><path d="M12 15v7M8.5 19h7"/>';
/* ============================================================
   ORIENTATION AND BALANCE ARE ONE MECHANIC, AND ONE BAR. FJ in TASKS.md,
   his words: "Orientation and balance, those two elements need to be designed
   the same way, it's the same mechanic." Each is two shares of one whole.
   Orientation is benign against malignant, leanRead, and the two add to 100.
   Balance is the outward mean against the inward mean, balance(), and as
   shares of their sum they add to 100 as well.

   ROUND RB TOOK THEM OFF THEIR DIALS, ported in the P3 menu pass. His words:
   "This stack of elements should all be bar style with the symbolic icon and
   the text inside of the bar itself to maximize space ... It's the same
   mechanic for orientation. That's the same mechanic for benign and
   malignant." The trough with its figures in pills, its heading over it and
   its pole names under it, and the Arc design beside it with the switch that
   picked between them, were three rows of the rail spent on one reading and
   drawn unlike every row above them. Each is rbPair now (ui/component.js),
   the bar every pair on the rail is drawn with: the two poles press in from
   their own ends in their own colours, mark, word and share inside the bar at
   each end, and they meet where the field stands. The switch is gone because
   there is one design.

   UNREAD SAYS NOTHING. Both ends keep their marks and words and print a dash,
   and no colour is laid, which is the rule both dials held.

   AND SINCE 30 OCTOBER THE BAR IS r1's PAIR, the owner's pick for the rail:
   a track with a line at 50 and one mark, the fill growing from the centre
   toward the lean, one figure over the line. rbPair in ui/component.js says
   how it reads; what is above is the drawing it replaced.
   ============================================================ */
/* WHERE THE FIELD'S HALF OF THE LEAN SWINGS. leanRead blends the field's lean
   with the story's by trust, and the field's lean is a function of coherence:
   none at fifty or over, and (50 less CQ) over 50 below it. So as coherence
   wanders its band (cqRange, on the compass marker's drift) the field's half
   wanders with it and the story's half holds. Returned as rbPair's pole spec:
   the malignant share's offset at a moment, and the width it covers. */
function leanSwing(r,L){
 if(!L||!L.read||r.malig===null||r.malig===undefined)return {sw:null,fw:0};
 var tr=+L.trust||0, f0=+r.malig||0, rg=cqRange(r.CQ), half=(rg.hi-rg.lo)/2;
 var fm=function(cq){return cq>=50?0:(50-cq)/50*100;};
 var at=function(cq){return (fm(cq)-f0)*(1-tr);};
 var lo=at(rg.hi), hi=at(rg.lo);
 /* lo and hi are the two ends of that wander as offsets of the malignant
    share, so the r1 rail can draw the band the swing stays inside */
 return {fw:Math.abs(hi-lo), lo:lo, hi:hi,
  sw:hi-lo>0.05?function(t){return at(clamp(r.CQ+rbDrift(t)*half,0,100));}:null};}
function renderBal(r){
 var e=document.getElementById('bal'); if(!e)return;
 var b=r.balance;
 /* THE STRIP'S RULINGS HOLD on the bar: masculine on the left and feminine
    on the right, which is the opposite handedness from the body and is what
    a mirror is, logged in BOOK-ERRATA. An engine refusal, read false, is not
    a reading and is never printed as one: the bar draws its ends and its
    words and nothing else, and the refusal keeps its full sentence one door
    in, in runBalDrill.

    The two figures are the two means as shares of their sum, so they add to
    100 like orientation's, and their difference is the lean this strip has
    always printed: 62 against 38 is the old "24% masculine". */
 var t=b.outMean+b.inMean, m=t?b.outMean/t*100:50, read=!!b.read;
 /* SEX AT BIRTH is a reference point and not a reading. The dial drew it as
    an unnamed tick, and a mark with no word beside it is the standalone
    symbol round PC ruled out, so it is said in words in the bar's own
    sentence, and only when a person has given it. */
 var sx=CURP&&CURP.who?CURP.who.sex:'';
 var ref=sx==='m'?' Sex at birth, given as a reference and not a reading: male.'
  :sx==='f'?' Sex at birth, given as a reference and not a reading: female.':'';
 var spec={read:read, whole:true,
  L:{nm:'Masculine',ic:'<g>'+GLYPH_M+'</g>',c:seatCol('Solar'),v:m},
  R:{nm:'Feminine',ic:'<g>'+GLYPH_F+'</g>',c:seatCol('Throat'),v:100-m}};
 /* THE SPLIT WAS SAID TWICE AND BOTH TIMES AS A SCORE, round J13. The bar
    draws the split; the sentence says which way it leans and stops. */
 var lean=read?(b.lean===0?'It is even':'It leans '+(b.lean>0?'masculine':'feminine'))+', and the mark on the line shows where you sit.'
  :'Not read yet. Neither side reaches 1, so no direction is named.';
 var say=rbPairSays('Balance',spec,lean)+ref;
 e.innerHTML=rbPair('bal',spec);
 e.setAttribute('data-tip-k','Balance'); e.setAttribute('data-tip',say);
 e.setAttribute('aria-label',rbPairAria('Balance',spec,say,'Opens the reading.'));
 e.removeAttribute('title');
 rbPairSet('bal',spec);}
/* ---- the rail's doors. one delegated set, on the rail itself ---- */
var _KBJ=false;
function wireKbJump(){
 if(_KBJ)return; _KBJ=true;
 var host=document.body; if(!host)return;
 /* #RAILTIP IS RETIRED. It was one of eight mechanisms doing one job, and
    once TIP landed it was the second tooltip on the same element, because
    both read data-tip off the same carriers. Two panels on one control is
    worse than the inconsistency it was part of.

    It also carried two defects of its own. It looked for a `.tn` child and
    the depth buttons carry a `.n`, so it drew an empty bold and a horizontal
    rule with nothing above it on half its carriers. And it measured 288 where
    the other panel measured 300, and sat absolute where the other sat fixed.
    Both go with it. The name and the action line are attributes now, read by
    the one tooltip, so nothing has to find them in the markup.

    What stays is the half that was never a tooltip: pressing one of these
    opens the knowledge page on its entry. */
 host.addEventListener('click',function(e){
  var el=e.target.closest?e.target.closest('.kbjump'):null; if(!el)return;
  var sec=el.getAttribute('data-kbs'), t=el.getAttribute('data-kbt');
  if(!sec||!t)return;
  if(typeof TIP!=='undefined')TIP.hide();
  KB_SEC=sec;
  setTab(TAB.KNOW);
  var row=(kbRows(sec)||[]).filter(function(x){return x.t===t;})[0];
  if(row)kbOpen(row);});}

function railTop(r){
 var e=document.getElementById('railtop'); if(!e)return;
 /* "18 of 112 held" read as a score out of a total, which is a test rather
    than a mirror. Coherence and the tier it names are the line. The count
    was cut everywhere a count read against a total. */
 /* the ring draws empty and the tail carries a dash, for the same reason the
    core does: the word beside it already says not read yet, and a percentage
    beside that word is the contradiction the word exists to prevent. */
 /* THE BAND WORD SAYS WHAT IT MEANS, ON THE SCREEN.

    It printed "42%" and "Oscillating" side by side and the definition lived in
    a title attribute, which is not a route on the device most of this audience
    arrives on and is not a route for anybody in a hurry. A word this product
    puts on a person has to carry its own meaning where it is said.

    One line, in plain words, from the same table the drill reads. */
 var td=r.unread?null:TIER_BY[r.tier];
 /* THE BAND'S OWN COLOUR, here as on the plate. Ten tiers, ten colours,
    and the rail was drawing the heaviest seat's instead, so the rail and the
    plate disagreed about what colour a person's band is. High coherence is
    the good end, so it never reddens. */
 var tcol=(!r.unread&&TIERCOL[r.tier])||null;
 /* ONE CELL, THE SAME CELL AS THE DOCK'S. Ruled 26 September, CQ in
    TASKS.md: this corner should sit flush and uniform with the other
    readouts around the frame, not on its own alignment. It was a bare 30
    high chip centred against a 44 high word, so its top sat seven pixels
    below the word's and neither matched the boxed 44 high cells every other
    readout on the Field sits in. The ring and the word share one box now. */
 /* CQ AS A PERCENT, 17 October, percent phase 2: the 16 October ruling
    supersedes round PQ's bare number. The ring fills pct('cq') and the pill
    prints the same figure, so the two cannot disagree. */
 /* NO FIGURE UNTIL THE LAST LAW IS IN, CQX item 7, 18 December (cqSuff,
    engine/compute.js, says why). While a law is open the ring draws empty
    and its pill carries the sufficiency word, whose meaning is the ring's
    tooltip, so the word is never bare and no sentence is printed beside it.
    Unread keeps its dash: the slot beside it already says not read yet, and
    a second "nothing" beside that is the same word said twice. */
 var su=cqSuff(r), held=!r.unread&&!su.show;
 e.innerHTML='<span class="rt-cell">'+cr(r.darkB, (r.unread||held)?0:pct('cq',r.CQ), {size:'sm', label:'Coherence',
   raw:held?su.word:fmtPct('cq',r.CQ,{unread:r.unread}), hot:false, color:tcol||undefined,
   title:held?unpackOf(su.word,'suff'):undefined})
  /* THE TIER IS A CONTROL WHEREVER IT LIVES. Taking the word off the Field
     centre was ruled, and it took the only tappable route to the definition
     with it: there was exactly one tier control in the product and it was the
     one on the stage. A label never appears without what it owes, and the
     definition has to be reachable by tap rather than by hover, because the
     audience arrives on phones. So the word in the rail is the button now. */
  +'<button type="button" class="rt-t tierbtn" id="tier" title="'
  +esc(td?(td.def+'  '+td.energy+'  Toward: '+td.toward)
       :r.unread?'Nothing has been read yet. Write a story or set a charge.'
       :tierBuilding())+'"'
  +(tcol?' style="color:'+tcol+'"':'')
  /* while CQ is still filling there is no word, so the slot says what is
     left to answer rather than naming a band off laws nobody answered */
  +'>'+esc(r.unread?'not read yet':tierSay(r))+'</button></span>';
 /* THE DEFINITION LINE UNDER THE WORD IS GONE, ON HIS RULING. Round IT, his
    words: "get rid of that text that said the field builds more than it
    spends." That line was td.def printed on the rail, put there because hover
    is not a route on a phone. It still is not, and nothing is lost by the
    cut: the word is the button, and a tap opens runCompassDrill, which gives
    the definition, the behaviour and the direction in full. The title below
    carries the same three for a pointer. */
 /* and a tap gets the whole thing, because hover is not a route on the device
    most of this audience arrives on. */
 var tb=e.querySelector('#tier');
 if(tb)tb.onclick=function(){S.pin=null; runCompassDrill(); render();};
 /* the label never stands alone: hovering it gives the definition and the
    direction, and clicking the strip opens the whole thing. */
 e.title=td?(td.nm+'. '+td.def+' '+td.energy+' Toward: '+td.toward)
  :r.unread?'Nothing has been read yet. Write a story or set a charge.':tierBuilding();}
/* THE READOUT BELONGS TO WHOEVER WAS UNDER THE POINTER. The hover readout
   (#probe) kept its last text when a different profile loaded, so the page
   carried the previous person's figure. It printed "CQ 89" and nothing
   checked it; with percent phase 2 it printed "CQ 89%" and functional's
   "no percentage is printed off the defaults anywhere" caught it on a blank
   profile. A change of person takes the readout down and empties it. */
var PROBE_WHO=null;
function probeForWho(){
 var who=((typeof CURP!=='undefined'&&CURP&&CURP.id)||'')+':'+S.who;
 if(who===PROBE_WHO)return; PROBE_WHO=who;
 var pr=document.getElementById('probe'); if(pr){pr.classList.remove('on'); pr.innerHTML='';}}
function render(){
 /* the Journal's words are a record's (ST_OWN, ui/imprints.js), and every
    route that moves CURP ends here, so the switch is met before anything is
    drawn, on every tab. One identity compare when nothing moved. */
 var stMoved=(typeof stOwn==='function')&&stOwn();
 probeForWho();
 /* THE READING A PERSON MAY SEE, not compute()'s own. Everything render hands
    down, the rails, the glass bar, the wheel and the Body, draws and lists
    only the rungs of the chain this plan can see: sightR in ui/lock.js. */
 /* p, PEOPLE[S.who], left render() on 14 November with the italic persona
    line it fed (.psay below): that line was its only remaining reader here,
    and nothing else in this function asks who the record belongs to. */
 const r=computeSeen();
 /* the tier is a name for a person. it is not printed off the defaults, and it
    never appears without what it owes: the definition, the behaviour and the
    direction. Hover gives all three, the compass drill gives them in full. */
 /* the wiring lives with the button now, in railTop, because this ran before
    railTop wrote the markup and would have found nothing. */
 /* The heaviest seat and its charge go onto the body so a theme can derive
    its chrome from the reading. Punch reads both; Dark and Snow ignore them. */
 document.body.style.setProperty('--seat',seatCol(r.darkB));
 document.body.style.setProperty('--seat-w',Math.max(0,Math.min(1,(r.darkV||0)/10)).toFixed(2));
 railTop(r);
 if(typeof glowApply==='function')glowApply(r);
 if(typeof envStagePaint==='function')envStagePaint(r);
 if(typeof impRoomPaint==='function')impRoomPaint(r);
 /* the screen guide's circle follows the screen on show, ui/guide.js */
 if(typeof guidePaint==='function')guidePaint();
 /* benign against malignant, as percentages of one field */
 (function(){
  var mal=Math.max(0,Math.min(100,r.malig||0)), ben=100-mal;
  /* and the split is a reading of CQ, so it is not printed off the defaults
     either. Seventy two percent benign to somebody who has typed nothing is
     the same lie in a different shape. */
  if(r.unread){$('pol').innerHTML='<div class="bmnote">Nothing read yet, so there is '
   +'no split to show.</div>'; return;}
  /* malig is null while CQ is still filling. Read as 0 it drew a field 100
     per cent benign for somebody who had answered no law at all. */
  if(r.malig===null){$('pol').innerHTML='<div class="bmnote">Coherence is still filling, '
   +'so there is no split to show.</div>'; return;}
  $('pol').innerHTML='<div class="bmrow"><span class="bmk">Positive</span>'
   +'<span class="bmbar"><i style="width:'+ben.toFixed(0)+'%;background:'+PAL.Heart+'"></i></span>'
   /* fmtPct('lean'), 17 October, percent phase 2: a share of nought is the
      dash and never "0%", the registry's one rule for every figure */
   +'<span class="bmv" style="color:'+PAL.Heart+'">'+fmtPct('lean',ben)+'</span></div>'
   +'<div class="bmrow"><span class="bmk">Negative</span>'
   +'<span class="bmbar"><i style="width:'+mal.toFixed(0)+'%;background:'+PAL.Root+'"></i></span>'
   +'<span class="bmv" style="color:'+PAL.Root+'">'+fmtPct('lean',mal)+'</span></div>'
   /* This said "building more than it costs", which is the ledger sentence and
      the ledger belongs to the scale, where it is defined against the median.
      A field at CQ 39 read Incoherent in the rail and "building more than it
      costs" two inches away, because this line was reading the positive split
      and not coherence at all. It says what it actually measures.
      RENAMED 30 October, his ruling against religious tone: benign/malignant
      became positive/negative. */
   +'<div class="bmnote">'+(ben>=mal?'most of what is held is positive'
     :'most of what is held is negative')+'</div>';})();
 /* The how to block sat permanently under the wheel repeating what the depth
    buttons already say. Ruled out. The text survives as the depth button's own
    tooltip, where it is asked for rather than always on. */
 (function(){var e=$('howto'); if(e){e.textContent=''; e.style.display='none';}})();
 /* ORIENTATION, benign against malignant, on the rail's one pair bar, round
    RB, ported in the P3 menu pass (rbPair, ui/component.js). The two poles
    press in from their own ends and meet where the lean is, so the thing a
    person sees is still the lean itself: which way, and how far. Since 30
    October it is r1's pair (rbPair): the mark stands where the lean is, and
    the band is leanSwing's range, so it says the same two things.

    THE HALO AND THE PITCHFORK, round OT, his words: "benign malignant, I want
    a halo and a pitchfork." The closed ring and the broken ring this bar wore
    were an earlier pair of marks; the halo and the pitchfork are the
    compass's own two ends, GL_HALO and GL_FORK, so one thing has one mark on
    every surface that draws it.

    AND IT SILENCES ITSELF ON AN UNREAD FIELD, like every other surface that
    prints a reading, and on a field whose CQ is still filling with no story
    cue yet, which has no lean to show either: leanRead says so rather than
    printing 100 to 0. The bar is left in the document with nothing laid on it
    rather than hidden, because an empty track is the honest picture of an
    empty field and the Field's own layout is measured against its height.

    It is not a door: no reading of its own sits behind it. It is a carrier a
    keyboard reaches, so its sentence opens on focus as on a hover or a hold. */
 (function(){
  var pb=$('polbar'); if(!pb)return;
  var L=r.unread?{read:false}:leanRead(r), read=L.read!==false;
  var sw=read?leanSwing(r,L):{sw:null,fw:0};
  /* the meeting point is the benign share, so a malignant swing moves it the
     other way, and the left pole carries the swing for the pair */
  var spec={read:read, whole:true,
   L:{nm:'Positive',ic:'halo',c:seatCol('Heart'),v:L.ben||0,sw:sw.sw?function(t){return -sw.sw(t);}:null,fw:sw.fw},
   R:{nm:'Negative',ic:'fork',c:seatCol('Root'),v:L.mal||0},
   /* the band, as positive shares: the negative wander, turned. RENAMED 30
      October, his ruling against religious tone: benign/malignant became
      positive/negative, the 25 October wording this branch now carries. */
   band:sw.sw?[(L.ben||0)-sw.hi,(L.ben||0)-sw.lo]:null};
  var n=Math.round(L.cues||0);
  var lean=r.unread?'Nothing read yet, so there is no lean to show.'
   :!read?'Coherence is still filling, so there is no lean to show.'
   :(L.ben>L.mal?'It leans positive':L.mal>L.ben?'It leans negative':'It is even')
    +', and the mark on the line shows where you sit. '
    +(n?'It is read from '+(r.malig!==null&&r.malig!==undefined?'your coherence and ':'')+n+' cue'+(n===1?'':'s')+' in your stories.'
      :'No story yet, so it is read from your coherence alone.')
    +(sw.sw?' The faint mark moves with your coherence, inside the pale band it can reach.':'');
  var say=rbPairSays('Orientation',spec,lean);
  pb.innerHTML=rbPair('lean',spec);
  pb.setAttribute('data-tip-k','Orientation'); pb.setAttribute('data-tip',say);
  pb.setAttribute('aria-label',rbPairAria('Orientation',spec,say,''));
  pb.removeAttribute('title');
  rbPairSet('lean',spec);})();
 /* ACTION, AS SIX ICONS, 2 December, overriding "ACTION, AS ONE BAR" below,
    kept for the record since it is the reason the pair shape was tried
    first. His words this round: "right action and wrong action are the six
    prongs coming off the center of the CQ in the Field node... those six
    buttons are the ones that should be on the left-hand side... instead of
    it being a bar, it should be 3 icons on top, 3 icons on bottom." The six
    are VERP (engine/verp.js) read through verpRead(), the same gates the
    wheel's own fan draws (verpArrows, ui/wheel.js) and GATEGLYPH
    (engine/data/canon.js) the same glyphs. Each is its own rbOrb ring tile,
    the shape #keytop already uses for Vitality and its three, so a six-gate
    row and a four-gate row read as one family rather than two. The three
    higher gates (awareness, detachment, intention) sit in Heart's colour
    and the three lower (ignorance, attachment, aversion) in Root's, the
    same split the wheel's own fan colours its up and down arcs. Each tile
    opens its own gate's reading (stOpenVerp, ui/stdash.js, through
    runQDrill's 'verp:' case, ui/drills.js) -- the thing the "one bar" note
    below calls "every one of the six still reads on its own door" is true
    here too, only now each door has its own visible tile instead of
    sharing one pair's two ends.
    ACTION, AS ONE BAR, 1 December, OVERRIDDEN above. His words then: "where
    are my right and wrong action icons? I asked you to tear them out of
    the center design and move them to that left rail." A first cut gave
    this rail #gaterows, the six-bar grid renderGates already draws for the
    Journal: tests/railmenu.js caught it at once, because this rail already
    carried its own shape for a pair (rbPair, the one CQ/DQ, Balance and
    Orientation use) and six new rows was a second shape for one thing, so
    the six were folded into that one pair, each end wearing its strongest
    gate's own mark. His own next round asked for the six back, visibly,
    which this override builds. */
 (function(){
  var ag=$('actbar'); if(!ag)return;
  var V=verpRead(), evid=V.some(function(v){return v.pct>0;});
  var hi=V.filter(function(v){return v.side==='higher';}), lo=V.filter(function(v){return v.side==='lower';});
  var tile=function(v){
   /* rbSay HARDCODES THE RAIL CONTEXT, which only Vitality/Awareness/Will/
      Radiance/Flow/Orientation/Balance have sentences under (rail:, gloss.js).
      These six already have their own sentences, written 10 November for the
      Journal's own action bars (gate:, gloss.js) -- the real meaning each
      tile's hover and tap need, so this reads that table directly rather
      than through rbSay, which would hand four of the six no sentence at
      all (unpackKey's bare-key fallback made Awareness and Intention look
      fine by accident, off an unrelated bare entry, which is how this stayed
      hidden). */
   /* THE ZONE'S COLOUR WHETHER OR NOT A STORY HAS LIT IT, 6 December, his
      words on the six drawn grey: "These colors should also reflect the zone
      that they represent." The zone is the side, right action in Heart and
      wrong action in Root, the split the wheel's own fan already draws, and
      no gate has a seat of its own in the engine to colour it by instead
      (VERP, engine/verp.js, carries a side and nothing else), so a seat per
      gate would be canon written here. hue keeps that colour on a tile no
      story has read yet (rbOrb, ui/component.js); the pill still says dash.

      THE FIGURE IS THE SNIFFER'S. verpRead's pct is VERPMIX's share, and
      VERPMIX is filled by verpApply beside applyStory on every committed
      story (engine/read.js) and saved with the record (gatesSave). An
      example profile's stories are never applied (showRefuse) and none of
      Marcus's four carries a phrase VERPCUE knows, measured 6 December by
      running verpScan over each of them, so his six print a dash because
      nothing in his words says which move he made. */
   return rbOrb('verp:'+v.k,v.nm,evid?v.pct:0,evid?fmtPct('gate',v.pct):'–',
    {unread:!evid,hue:true,fk:'verp',ic:'<path d="'+GATEGLYPH[v.k]+'"/>',
     col:seatCol(v.side==='higher'?'Heart':'Root'),title:unpackOf(v.nm,'gate')});};
  ag.innerHTML=hi.map(tile).join('')+lo.map(tile).join('');})();
 /* THE READINGS ARE BARS, round OG. His words, on the circles under Root
    Energetics: "we've got a bunch of icons all varying size. So for the root
    energetics, instead of the circles, have those horizontal bars stacked on
    top of each other with the text, with their name, and the color of the bar
    based off of the percent. This should tighten up that root energetics
    area." Still buttons that open the reading on the right, and still
    carrying the sentence that says what each one is, read off the meaning
    table (rbSay, ui/component.js) so the bar, its tooltip and its spoken name
    say the same thing.

    CQ AND DQ ARE ONE BAR, rounds OT, OV, PC and RB. His words, OT: "coherence
    just changes CQ, decoherence changes to DQ ... put decoherence and
    coherence on the same bar. Put CQ on one end, DQ on the other." OV: "we're
    just going to use CQ and DQ." So the two words are CQ and DQ, each with
    its sentence one hold away. They are two figures out of 100 each and not
    two shares of one (DQ is not 100 less CQ, ruled in engine/compute.js), so
    CQ runs in from the left in the accent, his "coherence blue", and DQ from
    the right in the root seat's red, each to its own figure; the bare track
    between is what neither holds, and an overlap is laid in both. Each half
    of the bar is still its own door: the left opens CQ's reading, the right
    DQ's. Its swing is the band coherence wanders in and the breath the
    shadow pulses by, rbPair's comment says which numbers. An unread field
    draws the two ends and two dashes, never a number nobody entered. SQ stays
    off this rail (EZ: "SQ is a total sum of the DQ anyway") and on the glass
    bar. Accuracy keeps its circle on the stage (round LR).

    COHERENCE IS CQ AGAINST ITS OWN SHADOW, 30 October, r1 from
    mockups/dual-readings, which the owner picked: "Yeah, those are the menus
    I like. For the left-hand side." What is above was true until then. The
    review's reason for the change: a line at 50 between CQ and DQ draws a
    figure the engine does not compute, and no sampled person got past 60 on
    DQ. lawSQ, the shadow the law answers alone leave (engine/compute.js, 27
    October), is 100 less CQ by construction, so CQ and Shadow are a true
    pair with a true centre. DQ is an amount now and is the first row under
    How much, still its own door, still the root seat's red. Both halves of
    this pair open CQ's reading, because the shadow is CQ's own complement and
    has no reading apart from it.

    AND IT IS SILENT UNTIL THE LAWS ARE ALL ANSWERED. lawSQ is null on an
    incomplete intake, the engine's own guard against a shadow building
    toward false certainty, so the pair draws no mark and prints a dash
    rather than a 100 less CQ the engine refused to state. */
 /* NOT TOUCHED THIS ROUND, 15 November, after starting to and reverting.
    His correction ("the counter lever to CQ is DQ... the battle is CQ
    versus DQ") reads as wanting this whole pair replaced, and a first pass
    here did that: swapped rbPair for a single CQ bar with DQ's own pull
    hatched into it. Stopped and reverted on finding the real size of that
    change: rbPair's swing, drift band and ghost marks (rbPairPaint,
    rbPairTick, RBMO below) are load-bearing, tested behaviour
    (tests/railmenu.js alone holds seven separate blocks against
    `.rb2[data-pair=coh]`, plus tests/golden.js and tests/pct.js), not
    incidental markup. Removing the pair to answer one note would have
    meant rewriting or dropping all of that in the same pass, which is a
    bigger call than this round's own scope. What is real and checked
    (systems-director's pass, same round): CQ and DQ are still two
    unrelated inputs with no battle the engine computes between them; the
    real, already-computed contest is EX=CQ*(1-PULL), compute.js:622,
    never shown anywhere. The honest fix is still open: either teach this
    pair to show CQ against EX/PULL instead of against Shadow, or add a
    second, connected reading beside it, both real engineering, neither
    done here. Flagged rather than guessed into a half answer.
    CLOSED 6 December by the second of those two: the pair is untouched and
    carries the pull as a connected reading on its own track (pull, below,
    and rbPullSeg in ui/component.js). */
 (function(){
  var cr0=r.unread?null:cqRange(r.CQ), half=cr0?(cr0.hi-cr0.lo)/2:0;
  var read=!r.unread&&cqSuff(r).show;
  var wait=r.unread?'Not read yet.':'Coherence is still filling, so it has no shadow to set against yet.';
  var spec={read:read, whole:true,
   L:{nm:'CQ',ic:'cq',c:'var(--accent)',v:read?r.CQ:0,q:'cq',fk:'laws',kind:'cq',
    sw:read&&half>0.05?function(t){return rbDrift(t)*half;}:null,
    note:read?'The pale band is the range your coherence swings in, the faint mark moves through it, and the solid mark is where it stands now.':wait},
   /* THE OTHER END IS SHADOW, NOT DQ, 20 December, the coherence audit. It
      read DQ from 1 December (his note on screenshot 117) while drawing 100
      less CQ, because rbPair draws one lean and not two amounts (the
      15 November note above says why that is a rebuild and not a label).
      DQ is the charge on every address over 1120 and is never 100 less CQ
      (DECISIONS.md, "DQ is a total shadow"): on Marcus this end read 38
      where r.DQ is 11, and on Rosa it read 40 where r.DQ is 0, and the
      rail ring beside it printed the real one under the same two letters.
      So the end carries the word the line already had, Shadow, with its own
      gloss entry 'rail:shadow', and says what it is: the rest of the line
      after coherence. The value is the line's own complement, 100 less the
      left end, taken here and no longer read off r.lawSQ, which has no
      reader left on any surface (tests/cqunified.js holds that). */
   R:{nm:'Shadow',ic:'shadow',c:seatCol('Root'),v:read?Math.max(0,Math.min(100,100-r.CQ)):0,q:'cq',fk:'laws',kind:'lawsq',
    note:read?pullSay(r):wait},
   band:read&&half>0.05?[cr0.lo,cr0.hi]:null,
   /* THE BATTLE, DRAWN. The 15 November note above left this open; it is
      closed by rbPullSeg in ui/component.js, whose comment carries the
      reasoning. The pair keeps everything it had and adds the shadow's pull
      on CQ, r.PULL, which is the engine's own EX = CQ times (1 less PULL).
      Board item cq-dq-shadow, the team's pick, open to his correction. */
   pull:read?r.PULL:0};
  $('key').innerHTML=rbPair('coh',spec);
  rbPairSet('coh',spec);})();
 /* TWO KINDS, TWO STRIPS. Ruled, and the grouping is his: CQ, DQ and SQ are
    one kind of reading. Vitality, awareness, will and flow are another, and
    they go lower left. Radiance joined them as a bar, round RB and round RZ,
    his words: "Radiance doesn't have a bar that's doing anything, and it has
    no icon that says anything." It was a line of small type with no box; it is
    the root of the three squares above it, the figure the wash behind the
    wheel takes its brightness from, and it opens the same reading they do.

    THE THREE TAKE THEIR ELEMENT'S COLOUR, round OT, his words: "Vitality to
    me is energy. Energy is yellow. Awareness is Indigo will is blue." Solar,
    the 3rd Eye and Throat are the seats that carry those three colours, so
    each bar is filled in its seat's colour by seatCol and moves with the
    lighting. Radiance and flow were not given an element, so they keep the
    ramp by their figure, round OG, until he gives them one. */
 (function(){
  /* FLOW, OFF r.seats NOW, 15 November, not flSpeed(): r.flow is the same
     product (a product is the same number in any order), ported in
     compute.js's seatRows() beside pass/held so this row reads the one
     canonical table rather than a second copy of its own arithmetic. */
  var f=r.unread?0:r.flow, lo=$('keylo'); if(!lo)return;
  var nr=r.unread?' Not read yet.':'';
  var seatPass=rbSeatPass(r.seats), seatHeld=rbSeatHeld(r.seats), seatNames=rbSeatNames();
  /* THE WORST CHOKE, NAMED, 15 November, his words: "I don't understand
     what that is trying to tell me" of a bare "3%". rbBlock already finds
     the held seat passing least; this just says it in words instead of
     leaving it to a hover. */
  var blockAt=r.unread?-1:rbBlock(seatPass,seatHeld);
  var flowCopy=r.unread?nr:(' How much of what starts at the root gets to the crown. Each point holding '
   +'charge lets less through, and the losses multiply.'
   +(blockAt>=0?(' '+seatNames[blockAt]+' lets the least through right now, '+fmtPct('flow',seatPass[blockAt],{})+'.'):''));
  /* each bar fills pct(kind) and prints fmtPct(kind), 17 October, percent
     phase 2: they filled X*100 and printed X.toFixed(2), so vitality was drawn
     as 17 and read as 0.17. One figure now, the registry's. */
  var u={unread:r.unread};
  /* DQ LEADS THE AMOUNTS, 30 October, r1: it is a figure out of a hundred
     from none, so it fills from the left end like the five under it, in the
     root seat's red, and a rise in it is the one move here that is a cost
     (bad, so its chip says so). Radiance is drawn in light, not a seat's
     colour, because it is the brightness of the field and not a seat, the
     r1 review's reading of round RZ. It was the ink warmed by the Solar seat,
     which on Snow, the only lighting left, is near black: the Radiance bar drew
     black where the approved Field draws it a dark gold, the Vitality family.
     22 December: the Solar seat's gold deepened with a little ink, fixed. */
  /* THE DQ ROW IS GONE, 1 December, his note on screenshot 117: "Flow
     already shows the shadow weight." Checked against compute.js before it
     came off, not taken on the word: r.DQ is every address's sq summed over
     the most the body could hold (compute.js, DQ), and Flow's seven cells
     are each seat's pass, one less 1.35 times the sq its loaded addresses
     carry (seatRows). One charge, read twice: the total as a figure, and
     where it sits, seat by seat, as how much it holds back. The pair above
     now carries the word DQ at its other end, and r.DQ itself still reads in
     Analytics' Shadow row and on the Character page.

     AND THE FOUR ARE BUTTONS, the same day and the same screenshot: "the
     same pattern as the Body page's address, charge and saboteur buttons."
     The Body page's keys are fbOrb tiles (ui/map.js, bmOvBuild): a ring that
     carries the figure, the mark inside it, the figure in a pill at its
     lower right, the name under it, on a raised tile. rbOrb (ui/component.js)
     writes that markup as a string, because this host is rewritten whole on
     every render and fbOrb builds a node. Each is still the same door its bar
     was, .kb with data-q and data-fk, so runQDrill opens the same reading.

     THEIR COLOURS ARE THE FIELD'S OWN, the team's pick and not his ruling.
     His words read both ways ("the colors should be the chakra colors... so
     these should just keep these colors for the field, keep them as they
     are"), and keeping round OT's seat colours, his "Vitality to me is
     energy. Energy is yellow. Awareness is Indigo will is blue", is the
     plainer reading and the one a single word puts back. Open to his
     correction. */
  /* VITALITY, AWARENESS, WILL AND RADIANCE MOVED OUT OF THIS HOST, 2
     December: see "VITALITY, AWARENESS, WILL AND RADIANCE MOVE TO THE TOP"
     at #keytop in shell/body.html. #keylo now writes Flow alone; the grid
     writes into #keytop, still from this same read so the two can never
     disagree with each other about one person's own numbers. */
  var top=$('keytop');
  if(top)top.innerHTML=rbOrb('xyz','Vitality',pct('vitality',r.X),fmtPct('vitality',r.X,u),
    {unread:r.unread,fk:'core',ic:'vitality',col:seatCol('Solar'),title:rbSay('Vitality')+nr})
   +rbOrb('xyz','Awareness',pct('awareness',r.Y),fmtPct('awareness',r.Y,u),
    {unread:r.unread,fk:'core',ic:'awareness',col:seatCol('3rd Eye'),title:rbSay('Awareness')+nr})
   +rbOrb('xyz','Will',pct('will',r.Z),fmtPct('will',r.Z,u),
    {unread:r.unread,fk:'core',ic:'will',col:seatCol('Throat'),title:rbSay('Will')+nr})
   +rbOrb('xyz','Radiance',r.unread?0:pct('radiance',r.radiance),fmtPct('radiance',r.radiance,u),
    {unread:r.unread,fk:'core',ic:'rad',col:'color-mix(in srgb,#1B1714 22%,'+seatCol('Solar')+')',title:rbSay('Radiance')+nr});
  lo.innerHTML=rbRow('flow','Flow',pct('flow',f),fmtPct('flow',f,u),
    {unread:r.unread,fk:'seats',ic:'flow',col:'var(--ink)',cells:seatPass,held:seatHeld,names:seatNames,
     title:rbSay('Flow')+flowCopy});})();
 /* the Insight card: the summary box, and the doors while nothing is read */
 (function(){
 /* THE INSIGHT CARD, 4 November, his annotated screenshot of this rail
    (DECISIONS.md, "The right rail's Reading panel"). Three cuts and one
    change of job, each struck on the screenshot:

    THE NAME CAME OFF. His words: "the person already knows who they are."
    Round IT had put the person's first name here in place of You, and round
    IX hung the summary window under it; the window stays and the name goes.
    Summary's plate still prints the name, which he did not strike.

    BY WEIGHT AND BY ASSEMBLAGE POINT CAME OFF, and the Field block under them
    (Carrying, Filled in, Heaviest, Most shut). His words this round: "we
    don't do anything like gaining by weight, by assemblage point, field,
    carrying, filled in, heaviest, most shut." The Field block was cut first
    on 2 November (d5db0e55 on stackbuild, landed on main as 51cc72ea through
    pull request 180); this cut takes the two lists above it. What is running is
    the cascade under this card now, parent through children, and a second
    list of the same patterns beside it is the flat list he struck in the same
    reaction.

    hotTrack still runs on every render. It was called here for the rows that
    are gone, and Analytics and the wheel read the direction it records, so
    the call is kept rather than left to whichever of them draws first. */
  if(typeof hotTrack==='function')hotTrack();
  /* WHERE TO START IS GONE FROM THE JOURNAL'S OWN RAIL ONLY, 3 December,
     his words on the Journal's Insight panel specifically: "that starting
     text in the Insight panel, please get rid of all that text. I don't
     understand what it is. It's nonsensical." On the Journal the circle
     itself (press to talk, or type) is already a way in, so the rail's
     second copy of the same four doors was furniture there. It is not
     furniture everywhere this rail shows: tests/functional.js, "an empty
     field is offered a way in rather than a tooltip", caught it the first
     time this was tried as a blanket cut (was `if(!st)return; st.innerHTML
     =''; st.hidden=true;` with nothing else) -- on the Field tab these
     doors are the ONLY thing on an unread screen a person can press, and
     a first cut here made that page as blank as the one he was actually
     complaining about. So this stays scoped to the one tab named. Summary
     keeps its own exclusion below it, unchanged. */
  /* AND FROM THE IMPRINTS PAGE, Imprints pass, 4 December. Its own pill bank
     is the way in on that page: on an unread record the bank's empty state
     says what to do and the release beside it is where it goes, so the rail
     repeating four doors there was a third column of the same offer. The
     Field keeps them, for the reason above; nothing else moves. */
  (function(){var st=$('start'); if(!st)return;
   if(!r.unread||S.tab===TAB.SUMMARY||S.tab===TAB.STORY||S.tab===TAB.IMPRINTS){st.innerHTML='';st.hidden=true;return;}
   st.hidden=false;
   st.innerHTML=startHTML();})();
  /* THE BLUEPRINT DOMAIN CARD LEFT THE TOP OF THIS RAIL, 18 November. It stood
     here as #person, written by this block: a fixed library blurb about the
     default domain, printed on every read record whether or not anything was
     selected, above the word Insight. His words: "The insight panel at the
     very top should say insight. Whatever I select, it should give me source
     AI's reading." A domain is one more thing the reading reads when it is
     selected (railInsight, ui/insightui.js), and pressing a domain still
     opens its full card in Selection (runDomDrill). */})();
 railInsight(r); railChain(r); renderBal(r);
 /* THE INSTRUMENTS ROW CAME OFF THIS CARD, 4 November. His words, live, on
    this panel: "Everything under instruments get rid of because we've got
    that on the opposite side." Integrity, law reach, pole, overshoot and
    distortion each print one press away on the Field's own left rail, in the
    drills its rows open (runXYZDrill and runPoleDrill, ui/drills.js), so the
    figures are not lost, only the second copy of them here. Intention, said
    against done (intentionRead, engine/ladder.js), was printed only here; it
    leaves the Field with the row, and the report that carried this change
    says so. The CO-31 and percent phase 2 rulings that shaped the row are in
    the history of this file. */
 /* WHAT IS RUNNING WAS PRINTED HERE FOUR WAYS AND IS PRINTED ONCE, 18
    November. The four pattern cards (#run, the Flow section), the Running now
    list (#fire) and the five-tab cascade all listed the same patterns, and
    the first two were the repeat he struck: "Running now, grandiosity,
    that's all repeat, get rid of that." The stack under the Insight reading
    lists every pattern, by level, as bars (railStack, ui/insightui.js), and
    Analytics' What is running draws them as bubbles. */
 /* THE RAIL'S DOORS AND THEIR TOOLTIPS, WIRED ONCE.

    Delegated on the rail rather than bound per row, because the rail is
    rebuilt on every render and a listener per row per frame is a leak with a
    name. Hover shows the meaning in the product's own tooltip. Press takes
    the person to the knowledge page with that entry already open, so a word
    they did not know is two gestures from being a word they do. */
/* THE PSYCHE PANEL'S TWO READINGS, 18 November, his words: "super ego, make
   those icons. 4 icons horizontal... And give it a %. We don't do points
   anymore", and of the six gates "Actually make it a bar. Make them all bars,
   like the ones for like CQ, vitality, energy, flow." The three sections
   under the Psyche heading are Matrix, Superego and Action (body.html says
   why). The chain key, the book's levels and the nine sliders went with the
   round and nothing here draws them.

   SUPEREGO IS FOUR SYMBOLS IN ONE ROW. Each is a real address AMPLIFIER
   maps to, read the way every address on this page is read, BY[i].sq, no
   new number. The ring is crBadge's (ui/component.js), bare, so the figure
   sits under the ring where four of them stay even and none hangs off one
   side,
   and the figure is fmtPct('weight', ...), the registry's own form: a whole
   number and a percent sign, and the dash for nothing held or nothing read.
   The weight used to print as 10.0 beside a ring filled in percent, points
   in the one place the product had ruled them out. The state words the old
   rows spoke, impaired and blocked, read as a verdict on a defence and are
   gone. A press opens the node drill, as it always did, and the name and
   its sentence are on hover and tap and in the spoken name, never printed
   beside the symbol, because "Perfectionism" is wider than its column. The
   card a press opens is headed with the defence's own name and its one table
   sentence (nodeDrillHtml, ui/drills.js, o.amp), so it never reads as a
   reading of the defence that it is not. */
 /* AMP_FOUR IS FOUR, BY HIS OWN WORDS, 18 November: "super ego, make those
    icons. 4 icons horizontal." round FD, 21 November, tried reading
    AMPLIFIER directly (all six rows, Judgment and Comparison included) on
    the theory that the four name subset was silently hiding two real rows;
    that broke the ruling above (tests/psychepanel.js, section B, caught a
    4+2 wrap at 390 and two symbols with no icon, SUPEREGO_IC never having
    carried Judgment or Comparison) and is reverted here. Judgment and
    Comparison stay real AMPLIFIER rows, read everywhere else the table is
    read (Analytics, the node map, nodeDrillHtml by direct address), only
    not drawn as a fifth and sixth Superego symbol. */
 var AMP_FOUR=['Justification','Entitlement','Perfectionism','Obsession'];
 function renderAmplifiers(r){
  var h=document.getElementById('amprows'); if(!h)return;
  var unread=!!(r&&r.unread);
  h.innerHTML=AMP_FOUR.map(function(nm){return AMPLIFIER.filter(function(a){return a.nm===nm;})[0];})
   .filter(Boolean).map(function(a){
    var n=BY[a.i]; if(!n)return '';
    var f=fmtPct('weight',n.sq,{unread:unread}), held=f!==PCT_DASH, say=unpackOf(a.nm,'superego');
    return '<button type="button" class="amp-i'+(held?'':' off')+'" data-amp-i="'+a.i+'" data-tip-k="'+esc(a.nm)+'" data-tip="'+esc(say)+'"'
     +' aria-label="'+esc(a.nm+', '+(held?f:'nothing held')+'. '+say+' Opens the address.')+'">'
     +crBadge(n.b,held?(pct('weight',n.sq)||0):0,{size:'md',bare:true,color:bc(n.b),
       glyph:'<path d="'+(SUPEREGO_IC[a.nm]||'')+'"/>'})
     +'<span class="amp-v">'+esc(f)+'</span></button>';}).join('');
  var hd=document.querySelector('.lsec[data-sec=superego] .lsec-hd');
  if(hd){var hs=unpackOf('Superego');
   hd.setAttribute('data-tip-k','Superego'); hd.setAttribute('data-tip',hs); hd.setAttribute('aria-label','Superego. '+hs);}
  if(!h.getAttribute('data-wired')){h.setAttribute('data-wired','1');
   h.addEventListener('click',function(e){
    var b=e.target.closest('[data-amp-i]'); if(!b)return;
    var n=BY[+b.getAttribute('data-amp-i')]; if(n)runNodeDrill(n,{amp:b.getAttribute('data-tip-k')});});}}
 /* ACTION IS SIX BARS, the same bar the readings above draw. rbRow
    (ui/component.js) is called as the CQ, vitality and flow rows call it, so
    the track, the ticks, the head, the sweep and the move of a figure are one
    drawing; its o.gate says only that a press opens the gate's own drill
    (runGatesDrill, the delegated .gate-r[data-gate] click below) and not a
    reading, and o.side says which side of the law it stands on. The three
    that keep the law come first in the Heart seat's colour, the three that
    break it under them in the Root seat's, the two colours the gate drill,
    the dial and the Journal's rail already use, with the 10 pixel gap the
    dock puts above DQ between them and a hatch on the broken fill, so the
    two sides do not rest on a hue alone.

    THE FIGURE IS THE SHARE, verpRead().pct: the gate's count over every
    gate's count across the person's stories, so the six add to one whole
    (engine/verp.js). A gate with nothing of its own prints the dash through
    fmtPct('gate'), the same call the drill makes, so the bar and the drill
    never say two things. With no story read at all every bar draws unlit.
    The avoidance line is not here: it is built from two other readings and
    is never shown without them (sniffGates, engine/sniff.js), and the
    Journal's Laws accordion already shows it with both. */
 function renderGates(r){
  var h=document.getElementById('gaterows'); if(!h)return;
  var V=verpRead(), none=!V.some(function(v){return v.pct>0;});
  h.innerHTML=V.map(function(v){
   var up=v.side==='higher', say=unpackOf(v.nm,'gate');
   return rbRow('gate:'+v.k,v.nm,none?0:(pct('gate',v.pct)||0),fmtPct('gate',v.pct,{unread:none}),
    {unread:none,gate:v.k,side:up?'higher':'lower',col:up?seatCol('Heart'):seatCol('Root'),
     ic:'<path d="'+GATEGLYPH[v.k]+'"/>',title:say});}).join('');
  var hd=document.querySelector('.lsec[data-sec=gates] .lsec-hd');
  if(hd){var hs=unpackOf('Action','rail');
   hd.setAttribute('data-tip-k','Action'); hd.setAttribute('data-tip',hs); hd.setAttribute('aria-label','Action. '+hs);}}
 wireKbJump();
 renderAcc(r); renderSpirit(); renderRootSum(); renderPol2(r); syncMx(); renderGates(r); renderAmplifiers(r);
 /* "YOUR PATTERNS" LEFT THE FIELD'S RAIL, 14 November, his words: "I'm not
    quite certain what that does or what it's for." Only the rail's own
    copy, #loopside, is gone (ui/loopread.js lost loopPaint, the function
    that painted it); Summary's own zone, #sumloop, is a different reader
    of the same loopHtml and is untouched. */
 /* the dock's circles move into their values rather than snapping, and only
    after all three of its hosts are written, so one stagger runs across the
    two rows in reading order. ui/component.js, crMotion. */
 crMotion([$('acc')]); rbMotion([$('key'),$('keylo'),$('gaterows'),$('keytop'),$('actbar')]); rbRate(r); rlArcs(r); fieldRows(r);
 /* the rail's pairs take their elements and their fades after the rows have
    been written, ui/component.js rbPairs. The wire the six rows used to hang
    on is gone, rounds RZ and RB: it was the vertical bar he asked about, "I
    don't know what that bar is on the left-hand side ... Kill it", and the
    contacts it drew are said by the bars and their sentences now. */
 rbPairs(); railFirstSight();
 /* and the rails' readings on the same beat, each list sweeping in its own
    order the first time it is seen and moving only when its values do */
 crMotion([$('railtop'),$('stack')]);
 /* RUNNING NOW, the second of the three repeat lists, is gone from the rail,
    18 November, with #run above and the cascade's own tabs: the stack under
    the Insight reading is the one list of what is running. The Body map's
    hover trace on those chips (ui/map.js) went with them, a loss he is told
    about in DECISIONS.md. */
 /* the glass bar's rings read the reading this render just took, not a
    second one, and only where the bar is */
 if(S.tab===TAB.FIELD)fbRead(r);
 else if(S.tab===TAB.ENERGY)renderMap(r);
 /* THE CHARACTER PAGE, round LP, the six masks as pixel grids of their own
    (ui/character.js). It was renderMasks, the Body's figure with the masks
    alone on it, which he ruled replaced in full. */
 else if(S.tab===TAB.MASKS)renderCharacter(r);
 /* a profile loaded while the Summary is open is that profile's first open */
 else if(S.tab===TAB.SUMMARY){sumRender();}
 else if(S.tab===TAB.ANALYTICS)anaRender();
 /* Achievements repaints on a profile change, a save and a closed card, the
    last of which is how its pulse comes back (ui/achievements.js) */
 else if(S.tab===TAB.ACHIEVE&&typeof achRender==='function')achRender();
 /* a release, an undo and a profile change all move what the Story's
    release column offers and what its vault holds, and none of them passes
    through the Story's own code. Without this the vault read nought after a
    run until the tab was left and entered again. */
 else if(S.tab===TAB.STORY&&typeof stFieldPaint==='function')stFieldPaint(stMoved);
 /* and the Imprints page, since 27 November, which holds the release and the
    vault: without this the vault's count read stale after a run until the
    tab was left and entered again, the fault the line above was written for */
 else if(S.tab===TAB.IMPRINTS&&typeof stImpsRender==='function')stImpsRender();}
 /* RITUAL, KNOWLEDGE AND GAMES HAD NO DISPATCH ANYWHERE FOR A PROFILE
    SWITCH, found by the profile-switch-audit workflow 14 November: sit on
    one of these three and switch profiles, and the whole tab kept showing
    the record that was open before the switch until you left and came
    back. A branch was tried here first, same as Summary/Analytics/Story
    above, and tests/flowtools.js's FT23 caught why that was wrong for
    Ritual specifically: setTab (panels.js) already calls ritRender() once
    directly on tab entry, arming RIT.arrive so the page draws in once, and
    this function's own render() is called a second time later in that
    same setTab, so the branch fired ritRender() again right after,
    consuming RIT.arrive a second time and repainting without the arrive
    class it had just drawn, measured as both arrived1 and arrived2 coming
    back false where the gate wants true then false. Routed to loadP
    (personas.js) instead, the one place that actually has the gap: it
    calls this render() directly, never through setTab, so a dispatch
    there fires exactly once, on a real profile switch, and never
    interferes with setTab's own tab-entry call. */

/* ---- the loop ---- */
let last=0;
function loop(ts){
 if(!REDUCED)S.t+=(last?Math.min(.05,(ts-last)/1e3):0);
 last=ts; 
 /* the bars' own motion runs here and nowhere else: nothing is written when
    none of them is moving. ui/component.js, rbTick */
 if(RB_LIVE)rbTick(ts);
 var r=computeSeen();
 /* the wheel breathes, so it is drawn every frame. A rendition does not move,
    and ringsDraw builds it only when its signature does */
 if(S.tab===TAB.FIELD){if(fviewOn())ringsDraw(r);else draw(r);drawAura(r);renderPol2(r);
  /* the rail's pairs swing on the Field's clock, and nothing they do is
     drawn on the stage */
  rbPairTick(ts);}
 /* only the Body stands on the wash now. The Masks door did because it was
    the Body's figure; the Character page draws its own grids on an opaque
    stage, so it takes the still wash every other page takes. Round MQ gave
    the Masks page its own breath, but on a CSS animation over its own
    inline SVG (see .chv-glow, .chv-rim-on in head.html), never in this loop
    and never touching bgaura, so this line stays true of the canvas wash. */
 else if(S.tab===TAB.ENERGY){drawAura(r);}
 /* the Story's instrument draws on this frame and no other, so leaving the
    tab stops it without a second loop to remember to cancel. It paints only
    while something on it is moving, ui/storyui.js. */
 else if(S.tab===TAB.STORY){if(typeof stFrame==='function')stFrame(ts);auraWhole();}
 else auraWhole();
 requestAnimationFrame(loop);}

/* ---- init ---- */
/* the engine ships with a no-op store. this is the browser's one. It must go
   through bindStore(): assigning STORE directly left STORE_BOUND false, so
   pPersist() refused every write and every save in the shipped app reported
   a failure it had caused. Nothing was ever written. The functional gate now
   saves, reloads and reads back. */
/* AND A WRITE OF THE RECORD THAT LANDED IS SEEN HERE, the one place every
   profile write passes, after setItem has returned. ui/keep.js keeps its
   marker and asks the browser to keep the storage from it. Its own guard
   swallows anything it throws, so a save that landed is never reported as
   one that failed because of what happened after it. */
try{ localStorage.getItem(PKEY);
 bindStore(function(k){return localStorage.getItem(k);},
           function(k,v){localStorage.setItem(k,v);
            if(k===PKEY&&typeof keepWrote==='function'){ try{ keepWrote(); }catch(e){} }},
           function(k){localStorage.removeItem(k);}); }catch(e){}
/* THE PAYWALL SEAM, round NW, bound the same way bindStore is just above: the host hands the
   UI one function and the UI stays ignorant of what is on the other side of it. planOpen in
   ui/panels.js already calls PLAN_HOST(what,tier) and already says "Billing is not connected
   yet." when nothing answers; this is the real answer, and it is still the only thing this
   file does on top of what ui/auth.js hands back, because ui/auth.js stays the one file that
   calls fetch.

   'portal' (Manage billing) is built now, the same way. It used to say "Managing billing from
   here is not built yet. Email support to change or cancel a plan." because the server had
   only /v1/billing/checkout; it has /v1/billing/portal beside it now, and authPlanPortal is
   its caller. The two cases share one redirect so the guard on it is written once. Anything
   else handed to the seam is refused by name rather than read as a checkout with no tier. */
bindPlan(function(what,tier){
 var ask=(what==='checkout')?authPlanCheckout(tier):(what==='portal')?authPlanPortal():null;
 if(!ask){ status('Could not open the billing page. Nothing has changed.','fail'); return; }
 var page=(what==='portal')?'billing':'checkout';
 ask.then(function(r){
  if(!r.ok){ status(r.say,'fail'); return; }
  /* the redirect itself is the one step nothing here can rehearse: a browser that refuses to
     navigate (a locked down kiosk mode, an extension) must say so rather than sit on a button
     that looks pressed and did nothing. */
  try{ location.href=r.url; }
  catch(e){ status('Could not open the '+page+' page. Nothing has changed.','fail'); }});});
/* THE OUTBOX GETS ITS HOST, the same way billing got its own above: the
   engine queues and validates, ui/auth.js makes the request, and this line is
   the only thing joining them. Bound at boot, so an entry held from an
   earlier visit goes on the next Send or the Send now in Help. */
bindSend(authFeedback);
/* One delegated handler for every address row the drills render, so a row
   opens the address it names instead of being a dead end. */
document.addEventListener('click',function(e){
 /* THE STACK'S PRESSES, THE RUN GLYPHS AND THE READING'S DOTS live beside the
    code that draws them, ui/insightui.js, in one delegated handler of their
    own. This chain keeps the doors that are not part of the rail. */
 var kb=e.target.closest?e.target.closest('.kb[data-q]'):null;
 if(kb){S.pin=null;ANA_PICK=null;runQDrill(kb.getAttribute('data-q'));return;}
 var gate=e.target.closest?e.target.closest('.gate-r[data-gate]'):null;
 if(gate){runGatesDrill(gate.getAttribute('data-gate'));return;}
 if(e.target.closest&&e.target.closest('#pol2')){
  S.pin=null;ANA_PICK=null;
  /* either end of the cone opens its own roster. the shaft opens the reading. */
  var pe=e.target.closest('[data-polend]');
  if(pe)runPoleDrill(pe.getAttribute('data-polend')); else runCompassDrill();
  return;}
 if(e.target.closest&&e.target.closest('#bal')){S.pin=null;ANA_PICK=null;runBalDrill();return;}
 var row=e.target.closest?e.target.closest('.ad-r[data-addr]'):null;
 /* a row inside the Analytics trail is that trail's, round RB */
 if(!row||row.hasAttribute('data-ana'))return;
 var n=BY[+row.getAttribute('data-addr')];
 if(!n)return;
 /* No render() here. runNodeDrill paints the drill itself, and on Analytics a
    render would run anaDrill straight over the top of it: the handler fired,
    the node resolved, and the old drill reappeared unchanged. ANA_PICK is
    cleared so the next render does not resurrect it either. */
 if(typeof ANA_PICK!=='undefined')ANA_PICK=null;
 S.pin=null; runNodeDrill(n);});

/* ============================================================
   START UP IN SEGMENTS, SO ONE FAILURE COSTS ONE FEATURE.

   Ruled after the third failure in a row: "can't you write a wrapper for it,
   so it stops breaking, so you're not bouncing back and forth between a
   broken display area."

   It was a straight run of calls. Anything that threw in any of them took
   every line after it with it, which is how one bad module became a screen
   with no navigation and no centre. The navigation is in the document now and
   cannot vanish, and this is the other half: each step runs inside its own
   guard, so a step that fails costs what that step does and nothing else.

   step() reports rather than swallowing. A silent catch would be worse than
   the crash it replaces, because the product would then be quietly missing a
   piece with nothing anywhere saying so. Every failure is recorded, named,
   and put where the boot guard can print it.

   The order still matters: this is not permission to reorder them. It is
   permission for the screen to survive one of them.
   ============================================================ */
var BOOT_FAILED=[];
function step(nm,fn){
 try{ fn(); return true; }
 catch(e){
  BOOT_FAILED.push(nm+': '+((e&&e.message)||e));
  try{ if(window.console)console.error('[atuned] '+nm+' failed',e); }catch(e2){}
  return false; }}
/* the guard asks for this when it decides whether the app is usable */
window.__bootFailures=function(){return BOOT_FAILED.slice();};

step('layout',layout);
step('matrix key',mxKey);
step('rail sections',wireSections);
step('left column fold',colFold);
step('right column',railTab);
step('tools bar fold',fbShutWire);
step('first profile',function(){loadP(0);});
/* A saved record is the person's own state, so it wins over the demo "You"
   that loadP(0) just installed. Nothing read the store at boot before, so a
   reload always came back to the demo. */
step('the stored record',function(){
 try{ PROFILES=pStore(); }catch(e){ PROFILES=[]; }
 var blank=!PROFILES.length;
 /* A STORE THE BROWSER CLEARED IS NOT A FIRST VISIT, M9. A marker over an
    empty store says a record was saved here and is gone, so the blank is
    made in memory and nothing is written over the evidence until the person
    writes something; ui/keep.js says so once the boot sheet lifts and offers
    the import. With no marker this is exactly the first visit it always was. */
 if(blank){ if(typeof keepLost==='function'&&keepLost())keepBlank('You'); else pNew('You'); }
 /* AN EMPTY LIST IS TWO DIFFERENT THINGS, AND ONLY ONE OF THEM IS SILENT.
    A first visit gets a blank "You" and nothing to say. A store pStore could
    not read also arrives here as an empty list, and it used to get the same
    blank and the same silence while pNew wrote over the only copy of the
    person's record. pStore sets the bytes aside now (engine/schema.js,
    storeSetAside), so the blank is safe to make and the person is told why
    they are looking at one. A fail stays on the status line until replaced. */
 var unread=storeUnread();
 if(unread)status(unread.key
  ?'Your saved profiles could not be read, so this is a new blank profile. '
   +'The unreadable copy is kept in this browser, untouched.'
  :'Your saved profiles could not be read or copied. Nothing saves in this '
   +'session, so they stay as they are.','fail');
 /* AND A RECORD THE BOUNDARY REFUSED SAYS SO, round QB. storeRefused had no
    caller, so a store that parsed but held a record validateProfile would not
    take opened on a blank "You" and the status line said nothing. That is
    exactly what every person who finished onboarding met on their next visit
    while ob was undeclared: their record was still on the disk, kept by
    pPersist beside the blank, and nothing told them it existed. The person is
    told what happened and that it is safe, in plain words; the boundary's own
    reasons go to the console, where a person helping them can read them, and
    are never printed as if they were a sentence. */
 var refused=storeRefused();
 if(refused.length){
  try{ if(window.console)console.warn('[atuned] saved profiles this build would not read',refused); }catch(e){}
  var one=refused.length===1;
  status((one?'One saved profile':refused.length+' saved profiles')
   +' could not be read by this version of the app'
   +(blank?', so this is a new blank profile. ':' and '+(one?'is':'are')+' not shown. ')
   +(one?'It is':'They are')+' kept in this browser, untouched.','fail');}
 /* WHICH ONE WAS OPEN LAST, read back through the same device pointer
    profOpen and pImport now write (round QZ3, the fix for a record loaded
    from the quiz link reopening as "You" on the very next reload, since
    nothing before this read anything but index 0). Falls back to
    PROFILES[0] exactly as before when there is no pointer, the pointed-to
    profile is gone, or the store cannot be read. */
 var openId=null; try{ openId=devGet('open'); }catch(e){}
 var opened=null;
 if(openId)for(var oi=0;oi<PROFILES.length;oi++)
  if(PROFILES[oi].id===openId){ opened=PROFILES[oi]; break; }
 CURP=opened||PROFILES[0];
 /* loadP(0) cached a blank profile under the persona name a moment ago, and
    replacing PROFILES left that cache pointing at an object no longer in the
    list. Picking a reference case and coming back sent CURP to the orphan,
    and every write after that reported success onto an array nobody reads.
    Reproduced: two edits, a persona round trip between them, the second one
    gone after a reload with no error shown. The cache points at the record. */
 PROF_BY[PEOPLE[0].nm]=CURP;
 loadProfile(CURP);
 if(typeof studioScopeSync==='function')studioScopeSync();
 /* AND THE MIRROR IS FILLED FROM IT, because loadProfile writes S and nothing
    else. PEOPLE[0] is what loadP(0) reads the person's field back out of, and
    at boot it still held the persona table's zeros, so the first visit to a
    worked example and back put zero charge in S, saveProfile copied it onto
    the record, and the next save wrote it over the disk. Measured: 7.24 on
    disk across a reload, 0.00 in S on return from James, 0.00 on disk after
    one save. The story commit's missing saveYou was the same loss inside a
    session; this is it across one. mirrorYou and not saveYou, because nothing
    has changed yet and a boot has no business writing the store. */
 mirrorYou();
 /* the bar's own entry names the record just pointed at, round RB */
 if(typeof pselOwnSync==='function')pselOwnSync();
 syncCh(); syncLw(); syncSoul();
});
/* A RECORD CARRIED IN FROM THE QUIZ, round QZ, ui/panels.js recordLinkBoot.
   After the stored record and not before it: pImport adds to PROFILES, and the
   step above replaces PROFILES with what is on the disk, so a record loaded
   earlier would be written over by the person's own list. The address is read
   and cleared here, synchronously; the inflate finishes a moment after the
   boot does and reports through status() when it has an answer. The promise
   is kept where a gate can wait on it. */
var RECORD_LINK=null;
step('record from a link',function(){ RECORD_LINK=recordLinkBoot(); });
/* A PRACTITIONER'S LINK, round PS, ui/praclive.js: read and cleared here the
   same way, then both connection lists are read and the snapshot published
   once something is live. The promise is kept where a gate can wait on it. */
var PRAC_LIVE=null;
step('practitioner link',function(){ PRAC_LIVE=pracLiveBoot(); });
/* THE APP OPENS ON THE FIELD, on the owner's ruling of 19 September, which
   reverses the earlier one that opened it on Summary.

   This line is what actually decides the opening surface. The default on S is
   only what holds until this runs, and it has said FIELD the whole time, so
   changing the default alone would have looked right in the source and done
   nothing on screen. Both say Field now, as they did before the Summary
   ruling, and the comment says why rather than leaving the next reader to
   wonder which of the two is the live one. */
/* THE FIELD OPENS DRAWN THE WAY THIS PERSON LEFT IT. Read here and not when
   ui/rings.js loads, because the browser's store is bound above and a read
   before that meets the engine's empty one, which would put everybody back
   on the wheel. Its own step, so a store that throws costs the switch and
   not the start up. */
step('field view',function(){FVIEW=fviewGet(); fviewPaint(S.tab);});
/* THE PRACTITIONER DOOR, round LL, read off the stored record once it is
   loaded above. applyUiPrefs is not called at start up, so without this the
   switch read on after a reload while the door stayed shut. Its own step, so
   a throw here costs the door and not the start up. */
step('practitioner door',function(){pracPaint();});
/* THE OPENING SURFACE IS WHERE THIS DEVICE LEFT OFF, and TABHOME when it has
   never left anywhere. TABHOME is Discover since 23 October, his words: "the
   app opens on Discover" (engine/core.js). It was the Field from 19 September,
   and the note above says why this step and the default on S must name the
   same surface: they both read TABHOME now. The first arrival from the funnel
   or the first run is still sent to Summary, once, by tabLandFirst in
   ui/panels.js, which says why. */
/* A RELEASE A RELOAD CUT OFF IS SETTLED AS END, 5 December (relResume,
   ui/release.js). After the stored record, because it is that record's own
   run and is settled only on it, and before the opening surface, so the
   surface drawn first already carries what the run wrote. Its own step, so
   a store that throws costs the settle and not the start up. */
step('an interrupted release',function(){if(typeof relResume==='function')relResume();});
/* THE LIGHTING THIS DEVICE CHOSE, and Snow when it never chose one, 18
   December, rule 149 (LIGHT_HOME, ui/panels.js). After the store is bound,
   because a read before that meets the engine's empty one and would put
   everybody in the default; before the opening surface, so the first surface
   is drawn in the lighting it will stay in. Its own step, so a store that
   throws costs the memory and not the start up. */
step('lighting',function(){var k=(typeof lightRead==='function')?lightRead():null; setLighting(k===null?LIGHT_HOME:k,true);});
step('opening surface',function(){var k=(typeof tabRead==='function')?tabRead():null; setTab(k===null?TABHOME:k);});
/* LOGIN, AFTER THE BOOT SHEET HAS GONE so the two do not stack. Round MH
   and MI, ui/login.js: the login screen is the return door, met on every
   boot, and onboarding behind it is still met once, gated on its own flag
   inside loginGo(). OB_AUTO's own September ruling, "let's turn off
   onboarding for now," is read by onboard.js's own automatic-open call and
   is left exactly as written for that; this step never called it, so
   nothing here reads OB_AUTO. What this step reads is DEV_SKIP, which is
   now set only at load from ?dev=1 on a file or localhost, the corner
   button having gone on 21 December.

   It is a step like the others, so a login that fails to open costs the
   login and not the instrument behind it.

   loginBoot reads DEV_SKIP now, at the same moment this did, and adds the
   one decision this step could not make on its own since sign in went live
   on 30 September: a person already signed in is not shown the door. */
step('login',function(){
 if(typeof loginBoot!=='function')return;
 /* OPENED AT ONCE, UNDER THE BOOT SHEET. It used to open at 5.6 seconds,
    which left the sheet's fade finishing first and one frame of the Field
    or the dashboard showing before the door arrived. The sheet is above the
    login (z-index 9999), so the door is already standing when it lifts. The
    developer button on the sheet closes it again: see panels.js. */
 try{ loginBoot(); }catch(e){}});
/* THE ONLY COPY, M9, ui/keep.js. Last of the steps, so every write before it
   is the boot's and every write after it is the person's: the first of those
   asks the browser to keep the storage, and a store found cleared is said
   here, once the sheet lifts. Its own step, so a throw costs the notice and
   not the start up. */
step('the only copy',function(){ if(typeof keepBoot==='function')keepBoot(); });
/* THE RITUAL REMINDER, accounts-push, ui/remind.js. Its own step, so a throw
   costs the reminder and not the start up, and after the only copy so the
   store it remembers the day in has already been asked to keep. */
step('the reminder',function(){ if(typeof remindBoot==='function')remindBoot(); });
/* THE FRAME LOOP IS NOT OPTIONAL AND IS STARTED LAST, outside the steps, so
   that even a start up which lost several pieces still paints. A loop that
   throws would stop itself on the first frame, so the body is guarded rather
   than the call. */
requestAnimationFrame(loop);
/* THE LAST LINE OF THE START UP SAYS SO. The boot guard in its own script
   block watches for this and, if it never comes, puts the reason on the
   screen instead of leaving the frame standing with nothing in it. It is the
   last statement on purpose: anything that stops the script before here is
   exactly what the guard exists to report.

   It is called even when steps failed, because the app is on screen and
   usable and the guard's full screen message would be the wrong answer to
   three missing rail sections. The failures go to the guard, which decides
   how loudly to say it. */
if(typeof window.__bootOk==='function')window.__bootOk(BOOT_FAILED);
