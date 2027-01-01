/* ============================================================
   SOURCE'S FACE, THE LEDGER, IN UNI'S SLOT ON THE JOURNAL. Wired in 16
   November, his words: "The ledger is the one I want wired in." Before that
   it was a demo file (pulse-ledger-v2.html) and a mockup that proved it fits
   #stuni in both the Dashboard and the hero view without moving anything
   else on the page, measured element by element.

   THE LOOK IS "SOURCE, THE LEDGER, AMPLIFIED", corrected 16 November. The
   first wiring ported the pie mockup: seven 1/7 wedges, each seat's
   addresses in two rows inside its own wedge, the chain climbing three inner
   orbits. He sent a screenshot of the design he had actually picked, and it
   is the amplified round: every seat is one whole concentric ring, Root
   innermost and Crown outermost at (ring+1.6)/8 of the structure, and each
   seat's addresses are spread round the full turn of their own ring, so the
   108 read as a starfield of rings and not as a pie. draw() below is that
   file's draw(), ported with its constants, and the motion comes with it:
   each address drifts on its own sines, a heartbeat leaves the centre and
   throws every address outward on a spring, and at high coherence the rings
   lock into phase and turn as one. That is more motion than the house's near
   stillness, on purpose, by his own ask for this design ("more dynamic, more
   natural, more alive"). Reduced motion still gets the placed end state.

   What the amplified file carried that is not here, and why:
    -  its reasoning column, legend, HUD, caption, story box, Speak button and
       the "Four seats" and "Two seats" presets. Testing furniture. The box
       is as small as 74 by 94 on a phone Dashboard, the Journal already
       holds the real words, and the real voice is played elsewhere.
    -  its compound orbits. It had none: its chain is the saboteur pattern
       trace, and that is what is drawn here, on the real sabs. The complex,
       hyper-complex and super-complex orbits and the plan lock grille were
       the pie mockup's and sat at radii the seven seat rings now occupy, so
       they came off the face with the pie. readChain still reads all four
       lists and the plan's locks, and state() still reports them.
    -  the outer halo it painted round the face on a window wide dark fill.
       In this box that fill is the frame he ruled out round Uni on 10
       November, and the halo cropped by the box's edge is a square.
    -  the gold --beat it wrote onto the page for its own HUD marks, and its
       click and touch on the canvas are kept, since they only move the face.

   What changed in wiring it is only where every input comes from. The demo
   carried all of them as constants and each one was a stand in:

    1  THE ADDRESSES are W (engine/core.js), the engine's own 108 somatic
       addresses in BANDS order, with sq and cf exactly as compute() has
       just set them. The demo's DATA.addrs was a baked profile of 107, with
       address 8 pushed in by hand; W always has all 108, and address 8,
       Root_08_Unnamed, is drawn at its real sq with no feeling, as W holds
       it. Nothing is filled in: a seat draws the addresses W gives it.
    2  THE CHAIN is computeSeen() (ui/lock.js), compute()'s own sabs, cxs,
       hys and sups as this plan may see them. Their parts are the real
       links: a saboteur's parts are address nodes. The pattern trace cycles
       through the real sabs the way the amplified file cycled its four.
    3  THE SNIFFER is parseStory() (engine/sniff.js), called on the turn the
       Journal was just handed. The demo carried a 29 word cut of the
       lexicon and "the heaviest wins" in place of the real rule, so it had
       no negation and no proportional split. Here a raw hit is one of
       parseStory's own counted hits, a denied hit ("I was not angry") or
       one about someone else never fires because the engine never counts
       it, and a seat resolves to the addresses and the fetter the engine's
       own imprints land on. There is no second copy of that logic here.
    4  CQ is the reading's own r.CQ, the figure every other CQ display
       reads, and no arc at all while r.unread. The demo held it at 100, so
       its screenshot is the locked state; a real partial CQ is not locked.
    5  THE VOICE is the product's one voice. stSrcSpeak (ui/storyui.js)
       hands this the real audio element it is about to play, and the face
       follows that element: it speaks while the element plays, the reading
       is held until it ends, and the word the voice is on is read off the
       element's own playback position. The demo's Speak button and its
       path through the browser's own built in speech are gone; the product
       has no browser voice.
    6  THE MOUNT is the canvas-wrap inside #stuni, Uni's own box, done by
       uniMount (ui/uni.js) when the target is #stuni, which pauses Uni's
       loop and hides her canvas there. The boot intro's #bootuni is the
       same kind of mount and takes the same route, 16 November.

   KNOWN GAPS, said rather than papered over:
    a  The person's own words have no timing anywhere in the product. A
       typed turn arrives whole, and a spoken one arrives whole from the
       recogniser, one result an utterance. So the raw hits of a turn are
       paced on the ledger's own word clock, 160 a minute, over the real
       words of that turn. It is the ledger's fallback clock, kept, and it
       is the one input here that is a clock and not a reading.
    b  The voice server sends audio and nothing else, no word timings
       (authVoice, ui/auth.js). So the word the voice is on is placed by
       the element's real currentTime over its real duration, weighted by
       the ledger's own per word lengths and pauses. It follows the real
       audio and never runs ahead of it, but it is placed, not reported.
    c  The 21 rim marks are the laws, clockwise in answer.order(). A person's own
       answer to a law lights its mark (answer, below). No story lights one law over another: nothing in the engine links a
       story to a single law. What moves them is the file's own sweep, the
       beat reaching the rim, and coherence, which is read from the law
       answers. The file also carried a per law tickE that nothing ever
       set; it is left out rather than ported as a promise.
   ============================================================ */
(function(){
 'use strict';
 const SEATCOL=['#D6524C','#D8924E','#DABF6A','#5FD5A6','#5EBBDB','#7D93E0','#A77EDB'];
 const GOLD='#C2A063';
 /* the same hard threshold Uni's harmonic radiance disk uses */
 const HI_GATE=92;
 /* reduced motion is the house's own test, rbStill (ui/component.js), read
    live, because the person can turn quiet on and off with the face open;
    the ledger read the media query once at load */
 let RM=false;
 const still=()=>{ try{ return typeof rbStill==='function'?rbStill():matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){ return false; } };
 const PI=Math.PI, TAU=PI*2;
 const clamp=(x,a,b)=>x<a?a:x>b?b:x;
 const mix=(a,b,t)=>a+(b-a)*t;
 const easeOut=x=>1-Math.pow(1-clamp(x,0,1),3);
 const easeInOut=x=>{x=clamp(x,0,1);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;};
 /* the house curves, solved exactly, so the canvas and the CSS move on the same timing */
 function cbz(x1,y1,x2,y2){ return x=>{ x=clamp(x,0,1); let u=x; for(let k=0;k<7;k++){ const m=1-u; const xu=3*x1*u*m*m+3*x2*u*u*m+u*u*u-x; const d=3*x1*m*m+6*(x2-x1)*u*m+3*(1-x2)*u*u; if(Math.abs(d)<1e-6) break; u=clamp(u-xu/d,0,1); } const m=1-u; return 3*y1*u*m*m+3*y2*u*u*m+u*u*u; }; }
 const EIN=cbz(.4,0,1,1), OVS=cbz(.34,1.56,.64,1);
 /* c1 2.4 peaks at 1.18 */
 const backOut=(x,c1)=>{ x=clamp(x,0,1); const c3=c1+1; return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2); };
 const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
 const GOLDRGB=rgb(GOLD);
 function mixc(c,g,t){ return [Math.round(mix(c[0],g[0],t)),Math.round(mix(c[1],g[1],t)),Math.round(mix(c[2],g[2],t))]; }
 /* an rgb triple back to the hex sprite() reads, the one direction rgb()
    above never needed before this */
 const toHex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
 /* the lens's own two ground stops, the literals the fill always drew,
    named so the tinted fill can be held to their brightness */
 const BGIN=rgb('#0b0a0d'), BGOUT=rgb('#060608');
 const lumOf=a=>Math.max(a[0],a[1],a[2]);
 const atLum=(c,L)=>{ const m=lumOf(c)||1; return c.map(v=>v*L/m); };
 /* seeded, so every load drifts the same way and a screenshot can be
    repeated. Two generators where the file had one: the layout's is
    restarted on every read of W, so an address keeps its own phases across
    readings instead of taking whatever the draw loop left in the stream */
 const mkRnd=s0=>{ let seed=s0; return ()=>{ seed|=0; seed=seed+0x6D2B79F5|0; let x=Math.imul(seed^seed>>>15,1|seed); x=x+Math.imul(x^x>>>7,61|x)^x; return ((x^x>>>14)>>>0)/4294967296; }; };
 const rnd=mkRnd(0x2B1D9);
 /* THE TYPE FLOOR IS THE HOUSE'S, 11 PIXELS. design.js cannot see inside a
    canvas, which is a reason to hold it here, not a licence. */
 const FS=11;

 const canvas=document.createElement('canvas');
 canvas.id='srcface';
 canvas.hidden=true;
 canvas.setAttribute('aria-label',"Source's reading circle. Seven rings are the seven assemblage points, Root at the center and Crown outside, and each dot on a ring is one body address, brighter where it carries more charge.");
 /* UNPACK EVERY SYMBOL: the amplified file's caption, which named every mark
    on the face, travelled with it as the hover, since the box has no room for
    a caption of its own.

    THE HOVER IS OFF, 18 November, his words, looking at the seven line card
    hung off the right of the circle: "this tooltip isn't working. Let's turn
    that off for now." The text is kept, as KEY, so turning it back on is one
    line and the words are still the ruled ones; what is gone is the title
    attribute, because the tooltip engine (ui/tip.js) takes any title as a
    hover target and hangs its card off the canvas box, which is 900 by 420
    in the Journal while the circle is 416 across, so the card stood 250
    pixels from what it described. The canvas keeps its aria-label above, and
    SrcFace.key() hands the key to anything that wants to print it. Nothing
    may set a title or a data-tip on this canvas while the ruling stands.

    THE KEY IS THE SILENCE ROUND'S, NOT THE ONE LINE, integration 18
    November. Two branches met here: source-ai/natural-conversation cut the
    hover to one line, fix/talk-silence turned the hover off and kept the
    ruled key below. His ruling on the integration was that the tooltip is
    off and no one line tooltip survives from the conversation round, so the
    key kept for when it is turned back on is this one, and tests/srcconvo.js
    holds only that nothing hangs a hover on the canvas. */
 /* THE HOVER IS A KEY, ONE MARK A LINE, 17 November, his words, crossing out
    the paragraph that stood here: "This tooltip, it's insane. That text in the
    tooltip needs to be direct." Each line names a mark the canvas really
    draws and says what it is, and nothing else. Cut because the canvas does
    not draw it: the named plexus or nerve (a fact about an address, not a
    mark), the slow beat (motion, and it runs only once a story is under way,
    see engaged below), and the CQ score, a term of art. The structure is the
    ruled one, 108 somatic addresses and 4 field anchors, never a bare total.
    Checked against draw(): a dot's size and brightness follow its charge
    (baseR, charge), the rings are the seats Root inward to Crown outward, the
    light between dots is the saboteur trace, the rim is the law ticks, the
    four short marks sit at the top and bottom outside the rim, and the arc
    runs from the top by cqv/100 of a turn. The lines break on a newline,
    which the tooltip sets (.tip-b, shell/head.html). */
 const TITLE=["Source's reading circle",
  "Dots: the 108 somatic addresses, exact places in your body. Bigger means more charge",
  "Rings: the seven assemblage points, base of the spine in the center, top of the head outside",
  "Light between dots: a saboteur, a habit running on those places",
  "Rim marks: the laws, ways of keeping your integrity. A red one is a law you put under 4",
  "Top and bottom marks: the 4 field anchors, two above the body, two below"].join("\n");
 let KEY=TITLE;
 const ctx=canvas.getContext('2d');
 /* the emissive layer and its three bloom copies, the amplified file's */
 const L=document.createElement('canvas'), lx=L.getContext('2d');
 const B=[1,2,3].map(()=>{const c=document.createElement('canvas');return {c,x:c.getContext('2d')};});
 let W0=0,H0=0,DPR=1,running=false,raf=0, Rf=12, RIMON=false;
 /* THE INSTRUMENT RIM, the approved CQ comp (rule 284): two hairline rings and 100 ticks just outside
    the disc, every tenth longer. Its radii are the comp's own, measured on its pixels (disc radius 276 at
    1920x1200: rings 283 and 299, ticks 285 to 290 and, every tenth, to 296), as multiples of the disc's. */
 const RIM_R1=1.0242, RIM_R2=1.0821, RIM_T0=1.0338, RIM_T1=1.0507, RIM_T2=1.0725, RIM_N=100, RIM_PAD=2;
 /* on the Story page's own face only, and only when the box is 400 across or more (a phone's 354 wide
    box keeps its disc as it was), so that fine ticks are fine */
 function rimWanted(w,h){
  try{ const hp=canvas.parentNode; if(!hp||!hp.closest||!hp.closest('#stuni')) return false;
  }catch(e){ return false; }
  return Math.min(w,h)>=400;
 }
 let REST=false, STALE=false, PAINTS=0;   // the intro film covers the face: it paints nothing until woken
 let nextDelay=0, lastPaintTs=-9e9, wakeFlag=true;  // resting throttle: ms, 0 full / 45 rest / 167 quiet
 function wake(){ wakeFlag=true; }
 /* CHANGE 1. Sized off the box, read every frame through clientWidth, so the
    Dashboard toggle, which resizes #stuni without a window resize, is
    followed on the next frame. */
 let RIMINK='27,23,20', COREPR=0, COREROT=0;   // the seed of life's last petal radius and turn, for the gates
 /* the page's own ink (Snow: #1B1714, the comp's), read when the size changes and not on a frame */
 function rimInk(){ return RIMINK; }
 function rimInkRead(){ try{ const v=getComputedStyle(document.body).getPropertyValue('--ink').trim();
   const m=/^#([0-9a-f]{6})$/i.exec(v); if(m) RIMINK=[0,2,4].map(i=>parseInt(m[1].slice(i,i+2),16)).join(','); }catch(e){} }
 /* and when the lighting changes, 25 December: the rim stands on the page and not on the disc, so its ink is the
    page's in either look. setLighting (ui/panels.js) calls this through the face's own handle */
 function fit(){
  const w=canvas.clientWidth, h=canvas.clientHeight; const d=atuDpr(2), rim=rimWanted(w,h);
  if(w===W0&&h===H0&&d===DPR&&rim===RIMON) return; W0=w; H0=h; DPR=d; RIMON=rim; if(rim) rimInkRead();
  canvas.width=Math.max(1,Math.round(W0*DPR)); canvas.height=Math.max(1,Math.round(H0*DPR)); STALE=true;
  L.width=canvas.width; L.height=canvas.height;
  /* the face is the largest circle the box holds with a 2 pixel margin: in
     this layout the field anchors and the rim sit inside it, where the pie
     put the anchors outside */
  Rf=Math.max(12,(Math.min(W0,H0)/2-RIM_PAD)/(RIMON?RIM_R2:1));
  sizeVar();
  /* the bloom's downsample steps were 4, 8 and 16 pixels against a face 430
     across the window. Kept in proportion to the face, the way every other
     length in the file scales by Rf/430, or a 40 pixel face is smeared to a
     blur by a 16 pixel step */
  const U=Rf/430;
  [4,8,16].forEach((b,k)=>{ const dd=Math.max(1,Math.round(b*U)); B[k].d=dd; B[k].c.width=Math.max(1,Math.ceil(W0/dd)); B[k].c.height=Math.max(1,Math.ceil(H0/dd)); });
 }

 /* ---- sprites: built once, a glow costs one blit ---- */
 function sprite(hex,stops,S){
  S=S||128; const c=document.createElement('canvas'); c.width=c.height=S; const g=c.getContext('2d');
  const [r,gg,b]=rgb(hex); const gr=g.createRadialGradient(S/2,S/2,0,S/2,S/2,S/2);
  stops.forEach(([x,a,white])=>{ const m=white||0; gr.addColorStop(x,`rgba(${Math.round(r+(255-r)*m)},${Math.round(gg+(255-gg)*m)},${Math.round(b+(255-b)*m)},${a})`); });
  g.fillStyle=gr; g.fillRect(0,0,S,S); return c;
 }
 const gauss=[]; for(let k=0;k<=14;k++){const x=k/14; gauss.push([x,Math.exp(-x*x*6)*(1-x*x),0]);}
 const HALO=SEATCOL.map(c=>sprite(c,gauss));
 const CORE=SEATCOL.map(c=>sprite(c,[[0,1,1],[.18,1,.55],[.42,.55,0],[.7,.12,0],[1,0,0]],64));
 const HOT=sprite('#fff4de',[[0,1,0],[.25,.6,0],[.6,.1,0],[1,0,0]],64);
 const GOLDH=sprite(GOLD,gauss);
 /* THE CENTRE GLOW ONLY IS NOW CQDQ-TINTED, not his own fixed gold, 21
    November, on the real screenshot: "the color needs to match the CQDQ
    color with dominant chakra color influence." This is its own sprite,
    COREH, never GOLDH itself: GOLDH is blitted at the arc's head (the gold
    CQ arc, below), at the resolution animation's travelling sparks and its
    settling ring (resFx, further down) and at its node-ping glow, four
    call sites that sit right beside literal rgba(240,218,170,...) gold
    strokes drawn in the same frames; mutating GOLDH in place, as a first
    pass here did, retinted all four along with the centre and left them
    fighting their own neighbour's still-fixed gold. None of those four
    are "the circle's colour" the screenshot was read against, so GOLDH
    stays exactly the fixed gold it always was and only COREH moves.
    COREH is "built once, a glow costs one blit" per the sprite note
    above, which a repaint every frame would break (sprite() rebuilds a
    gradient canvas, the cost that note exists to avoid), so it stays a
    `let` and is only rebaked when the CQDQ COLOUR block, in the draw loop
    below, actually lands on a new rounded colour, the same guard uni.js's
    own ambPaint uses for the cloud behind Uni (ui/uni.js, "only when the
    rounded rgb triples actually change"). Unread or unmeasured it keeps
    this exact gold, the same gate the CQ arc already draws under: no
    reading, no colour claim. */
 let COREH=sprite(GOLD,gauss), coreGoldKey=GOLDRGB.join(',');
 const SEATRGB=SEATCOL.map(rgb);
 const WARM=sprite('#f3e2c0',gauss);
 const NEB=SEATCOL.map(c=>sprite(c,[[0,.9,0],[.35,.45,0],[.7,.12,0],[1,0,0]],256));
 const STREAK=(()=>{const c=document.createElement('canvas');c.width=256;c.height=16;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,256,0);gr.addColorStop(0,'rgba(255,236,205,0)');gr.addColorStop(.5,'rgba(255,240,215,1)');gr.addColorStop(1,'rgba(255,236,205,0)');
  const gv=g.createLinearGradient(0,0,0,16);gv.addColorStop(0,'rgba(0,0,0,1)');gv.addColorStop(.5,'rgba(0,0,0,0)');gv.addColorStop(1,'rgba(0,0,0,1)');
  g.fillStyle=gr;g.fillRect(0,0,256,16);g.globalCompositeOperation='destination-out';g.fillStyle=gv;g.fillRect(0,0,256,16);return c;})();
 function blit(c,img,x,y,s,a){ if(!(a>0.003)||!(s>0)) return; c.globalAlpha=Math.min(1,a); c.drawImage(img,x-s/2,y-s/2,s,s); }
 /* a blit with squash and stretch along an axis: sr along the radius, st across it */
 function blitT(c,img,x,y,s,a,ang,sr,st){ if(!(a>0.003)||!(s>0)) return; c.save(); c.translate(x,y); c.rotate(ang); c.scale(sr,st); c.globalAlpha=Math.min(1,a); c.drawImage(img,-s/2,-s/2,s,s); c.restore(); }

 /* the seat names are BANDS (engine/data/canon.js), read and never retyped,
    so ring r is BANDS[r]: Root 0 through Crown 6, the ledger's own order */
 const SEATNM=BANDS.slice();

 /* ---- input 1: the addresses, read off W ---- */
 let ringList=[[],[],[],[],[],[],[]], addrs=[], byI={};
 /* the profile's own lightest, heaviest and mean charge. The amplified file
    wrote its profile's as constants (2.6 and 5.08 in charge, 4.34 in the
    dash speed); these are the same three numbers read off the real reading */
 let SQ={lo:0,hi:0,mean:0}, GW=[];
 /* The layout is the amplified ledger's: each seat's addresses, ordered by
    address number, spread evenly round the whole of its own ring, with each
    ring's start turned 0.7 of a radian from the last so no two seats line
    up. W's own .ang spaces all 108 round one circle with no seats, which is
    the wheel's layout and not this face's, so the face reads only i, b, sq
    and cf. A snapshot, because compute() writes sq onto these same nodes
    for every reading anyone asks for, a practitioner's view of another
    record included, and the face must keep showing the reading it was
    handed. A spring in flight is carried across the snapshot by address,
    or every reading would snap the field still for a frame. */
 function readAddrs(){
  const rl=[[],[],[],[],[],[],[]];
  (typeof W!=='undefined'&&Array.isArray(W)?W:[]).forEach(n=>{
   const ring=SEATNM.indexOf(n&&n.b); if(ring<0) return;
   rl[ring].push({i:n.i,b:n.b,ring,sq:+n.sq||0,cf:n.cf||null});});
  const lr=mkRnd(0x51A7E), prev=byI, out=[];
  rl.forEach((list,r)=>{ list.sort((a,b)=>a.i-b.i);
   list.forEach((a,k)=>{ a.rf=(r+1.6)/8; a.spreadAng=(k/list.length)*TAU+r*0.7; a.col=SEATCOL[r];
    /* independent micro drift: two incommensurate sines per axis, a twinkle of its own */
    a.f1=0.11+lr()*0.27; a.f2=0.23+lr()*0.41; a.p1=lr()*TAU; a.p2=lr()*TAU; a.f3=0.15+lr()*0.3; a.p3=lr()*TAU; a.tw=0.5+lr()*1.1; a.pt=lr()*TAU;
    const o=prev[a.i]; a.sx=o?o.sx:0; a.sv=o?o.sv:0; a.lx=o?o.lx:0; a.ly=o?o.ly:0; a.la=o?o.la:0;
    out.push(a); }); });
  ringList=rl; addrs=out; byI={}; out.forEach(a=>byI[a.i]=a);
  const qs=out.map(a=>a.sq);
  SQ={lo:qs.length?Math.min(...qs):0, hi:qs.length?Math.max(...qs):0, mean:qs.length?qs.reduce((s,v)=>s+v,0)/qs.length:0};
  /* glints at rest are weighted by charge, so the heaviest addresses spark most often */
  GW=[]; let acc=0; out.forEach(a=>{ acc+=Math.pow(a.sq,4); GW.push(acc); }); GW.tot=acc;
 }

 /* ---- input 2: the chain, read off computeSeen() ---- */
 let CH={sabs:[],cxs:[],hys:[],sups:[]}, LOCKED=new Set(), CQ=null;
 /* DQ, the real total-shadow score (engine/compute.js, same r this file
    already reads CQ off), and DOM, the dominant seat: whichever of
    r.seats (seatRows(), the same real per-seat weight the Field and
    map.js already read, 0-1, root through crown, the same order SEATCOL
    is indexed by below) carries the most. Both feed the centre glow's
    colour, cqdqTint() below; neither is a second reading of its own and
    neither draws anything while CQ is null, the same no-reading-no-claim
    gate the arc already stands behind. */
 let DQ=0, DOM=-1;
 /* a saboteur sits in the seat most of its addresses sit in */
 function seatOf(parts){ const c=[0,0,0,0,0,0,0]; parts.forEach(i=>{ if(byI[i]) c[byI[i].ring]++; }); let best=0; c.forEach((v,k)=>{ if(v>c[best]) best=k; }); return best; }
 function readChain(r){
  const L2=k=>Array.isArray(r&&r[k])?r[k]:[];
  const seen=new Map();
  const sabs=L2('sabs').map(s=>{ const parts=(s.parts||[]).map(n=>n&&n.i).filter(i=>byI[i]);
   const o={nm:s.nm,w:s.w,parts,ring:seatOf(parts)}; seen.set(s,o); return o; });
  /* a compound's parts are the rung below it; a part the plan has hidden
     (sightR emptied its list) is not on the face */
  const up=(list,fam)=>list.map(n=>{ const ps=(n.parts||[]).map(p=>seen.get(p)).filter(Boolean);
   const o={nm:n.nm,fam:fam(n),parts:ps}; seen.set(n,o); return o; });
  const cxs=up(L2('cxs'),n=>n.hcx), hys=up(L2('hys'),n=>n.nm), sups=up(L2('sups'),n=>n.nm);
  CH={sabs,cxs,hys,sups};
  LOCKED=new Set(Array.isArray(r&&r.locked)?r.locked:[]);
  /* NO LAW ANSWERED IS NOT COHERENCE ZERO, 17 November, his words on this
     face: "I haven't said anything and talk is not active and the
     animations are going haywire." This gated on r.unread alone. A record
     that carries imprints (a quiz, a seed, an older story) is not unread,
     but with no law measured compute() reports CQ 0 because no law is in
     (engine/compute.js, at UNREAD), and the face took that 0 as a real
     reading of no coherence: disorder 1, so driftK below ran every address
     at 2.15 against its floor of 0.35, six times the drift, and the hover
     said "now 0 percent". measured is the count of laws actually answered,
     the same lawRec read compute() makes, so a 0 there is no reading of
     coherence at all and draws no arc and no disorder, as unread does. */
  CQ=(r&&!r.unread&&r.measured>0&&isFinite(r.CQ))?clamp(+r.CQ,0,100):null;
  DQ=(r&&isFinite(r.DQ))?clamp(+r.DQ,0,100):0;
  /* -1 is no dominant seat. The first cut started best at -1, so a reading
     with every seat at weight 0 (laws answered, no story charge yet, which
     seatRows returns as seven zeros) crowned the root, index 0, and tinted
     the centre red for a seat holding nothing; and a reading with no seats
     at all kept whatever seat the last one had. Only a seat carrying
     charge can be dominant. */
  DOM=-1;
  if(r&&Array.isArray(r.seats)){
   let best=0; r.seats.forEach((s,i)=>{ const w=+s.weight||0; if(w>best&&i<SEATRGB.length){ best=w; DOM=i; } });
  }
  /* UNPACK EVERY SYMBOL: the arc's number travels with the face's own
     meaning on hover, since the canvas prints no number of its own */
  const ARC='\nGold arc: coherence, mind, actions and body pointing the same way';
  /* the arc's figure waits for the last law the way the rail ring's does,
     CQX item 7 (cqSuff, engine/compute.js): the arc still turns with the
     answers, and the hover names how much is in rather than a percent that
     is only a floor */
  const SU=(r&&!r.unread&&typeof cqSuff==='function')?cqSuff(r):null;
  KEY=TITLE+(CQ==null?(r&&!r.unread
    ?ARC+'. It is drawn once you answer the laws'
    :ARC+'. Not read yet')
   :SU&&!SU.show?ARC+'. '+unpackOf(SU.word,'suff')
   /* a percent, as the Field tile prints the same figure: "of 100" is a
      count against a total, which reads as pass or fail, CO-05 */
   :ARC+'. Now '+Math.round(CQ)+' percent of the way round'
    +(CQ>=HI_GATE?'\nAt '+HI_GATE+' percent and above the rings lock and turn as one':''));
 }
 /* coherence is eased, the amplified file's 1.4 seconds, so a new reading
    turns the arc and the lock rather than cutting to them */
 let cqFrom=0, cqTo=0, cqT0=-9e9, cqv=0, cqSeen=false;
 /* DQ eases on the exact same clock, cp below, since both land off the
    same sync(r) call: a reading moves its colour and its arc together,
    never one cutting while the other glides */
 let dqFrom=0, dqTo=0, dqv=0;
 /* and the dominant seat on it too: the first cut swapped SEATRGB[DOM]
    the instant a new seat led, a 28 percent hue cut under a CQ that was
    still gliding, and a reading whose only change was its leading seat
    never restarted the clock at all. The draw blends the from and to
    seats' tints by the same cp. */
 let domFrom=-1, domTo=-1;
 const CQ_DUR=1400;
 /* called by uniApply (ui/storyui.js) with the reading it has just taken */
 function sync(r){ readAddrs(); readChain(r||{});
  if(anN()&&AN.who!==S.who) anClear();
  /* a person with no reading keeps the resting cloud (AIR_REST) from one sync to the next; it is dropped
     only when the person changes or a reading goes away, or it would be rebuilt for ever and never seen */
  if(FOG.who!==S.who||(CQ==null&&FOG.read)){ FOG.who=S.who; FOG.cv=FOG.prev=null; FOG.key=FOG.want=''; NEBU.tx=NEBU.prev=null; }
  FOG.read=CQ!=null;
  if(CQ!=null){ if(!cqSeen){ cqFrom=cqTo=cqv=CQ; dqFrom=dqTo=dqv=DQ; domFrom=domTo=DOM; cqSeen=true; } else if(CQ!==cqTo||DQ!==dqTo||DOM!==domTo){ cqFrom=cqv; cqTo=CQ; dqFrom=dqv; dqTo=DQ; domFrom=domTo; domTo=DOM; cqT0=performance.now(); } }
  if(sabIdx>=CH.sabs.length){ sabIdx=0; sabStart=performance.now()+400; lastCyc={}; } }

 const RD={on:false,seats:{},order:[],closed:false,id:0,imp:{},hk:{}};
 /* A CALLER'S HOOK MAY NOT STOP THE FACE. The intro (ui/srcintro.js) hangs
    its captions off these, and a throw from one of them inside a word timer
    would leave the reading half fired, the seat held as a cross for ever */
 function hook(name,arg){ const f=RD.hk&&RD.hk[name]; if(typeof f!=='function') return; try{ f(arg); }catch(e){} }
 const rawFx=[], resFx={};
 let lastInput=-9e9, lastEvent=-9e9, speaking=false, holdTimer=0;
 /* THE IDLE WORD IS NO WORD, 17 November, his words: "there's text at the
    center of it that says waiting. I don't want it to, it looks broken."
    It was 'Waiting', printed in the centre from the first frame to a person
    who had not said anything, with nothing beside it to say what was
    awaited. The four words that name something happening (Listening,
    Found, Weighing, Holding, and Answering for the voice) are unchanged;
    between them the centre is empty. */
 const IDLE='';
 let stateWord=IDLE;
 /* AT REST UNTIL SOMETHING HAPPENS, the same day and the same words: "something
    is being activated before I've ever even engaged in conversation." The
    centre beat, the springs it throws and the saboteur trace all ran from
    the first frame, so a face nobody had spoken to looked like it was mid
    reading. This is the one switch for it: false until a reading starts
    (read), the voice plays over the face (voice), or the intro calls a beat
    (cue), and false again after clear(), so the intro's example does not
    leave the Journal's face running for a person who has said nothing yet.
    The surfaces that print a reading do the same thing on r.unread (CLAUDE.md,
    "the app opens on Discover"); this face is drawn on a loaded record too,
    so engagement and not unread is what it rests on. At rest the rings,
    the addresses at their real charge, their own slow drift and the rim
    stay, which is the placed field and not a reading. */
 let engaged=false;
 /* live state, the amplified file's */
 const flares={};            // address i -> {t0,s}
 const waves=[];             // word wavefronts
 const VOICE_WAVE_LIMIT=24;
 function voiceWave(w){waves.push(w);if(waves.length>VOICE_WAVE_LIMIT)waves.splice(0,waves.length-VOICE_WAVE_LIMIT);}
 const pulses=[];            // the centre beat
 const sparks=[];            // the beat handed ring to ring
 const rimWaves=[];          // the laws answer in order, Crown at the top down to Root
 const squash={};            // address i -> ms the raw charge landed on it
 const rotA=[0,0,0,0,0,0,0];
 const ringS=new Float32Array(7), ringV=new Float32Array(7);
 let speakLvl=0, wordE=0, rimE=0, readE=0, hiE=0, wasHi=false, domSeed=0;
 /* THE DOTS BREATHE WHILE SOURCE AI IS ON, 3 December, his words: "When
    it's on, I want the animation inside of it to show me that it's active,
    not the red box around it... The dots in the eyes could breathe or
    pulsate when it's communicating to show that it's talking." The red
    ring round .st-glow (shell/head.html) is gone and this carries the
    signal instead, inside the circle, on the marks it already draws.

    One language, two tempos. Listening: a slow breath, 2.4 seconds, a
    quick inhale (40 percent of the cycle, house ease out) and a longer
    exhale (house ease in out). Speaking: the same breath at 1.2 seconds,
    and every word the voice reaches kicks the dots once more (wordE,
    already driven by voiceTick). The inhale starts at the centre and
    climbs Root to Crown, about 108ms a seat at the listening tempo, so it
    reads as one breath rising through the body and not seven rings
    blinking. A heavier address breathes deeper (0.45 to 1 by its charge),
    so the breath still says where the charge is.

    actE is the envelope, eased on the same exponential speakLvl uses, so
    turning on and off is one motion grammar with the voice. It never
    starts a second loop: it is a set of multipliers inside paint(), which
    already runs while the face is mounted, and at actE 0 it adds nothing.
    Reduced motion gets the end state: actE snaps, the breath holds at 0.7,
    dots sit visibly larger and hotter for as long as Source AI is on.

    lisSrc is where listening is read from. ST_LISTEN is written in more
    than ten places across ui/storyui.js and ui/stksay.js, so the Journal
    hands this a function once (stWire) and the face reads it every frame;
    listen(true|false) pushes a plain flag for any other caller. */
 let lisOn=false, lisSrc=null, lisE=0, actE=0, brPh=0;
 const attR=new Float32Array(7); let attC=0;
 function listen(on){ if(typeof on==='function'){ lisSrc=on; return true; } lisSrc=null; lisOn=!!on; if(lisOn) wake(); return lisOn; }
 /* A THIRD SOURCE INTO THE BREATH, the "I heard you, I'm thinking" state. From
    the moment the person finishes a turn to the first word of the reply there
    is a real wait: the model's round trip, then the voice synthesised. The
    breath is already the owner's signal that Source AI is active (3 December,
    above), so the wait wears it too, at the slow considering tempo, so the
    face is never frozen between the person finishing and the voice starting.
    It drives only actE, never engaged: a reply with no reading still leaves
    the centre beat and the pattern trace off (17 and 18 November, and
    tests/srcconvo.js holds "a yes is a turn and the circle reads nothing for
    it"), so this is the breath and nothing else. Self limiting: a ceiling past
    the model's own 11s wait drops it if no reply ever lands, so the face can
    never breathe on at rest. Cleared the instant the voice starts (voice,
    below) or the reply is decided without one (ui/storyui.js, srcModelLand). */
 const SRC_THINK_LVL=0.62, SRC_THINK_MAX=14000;
 let thinking=false, thinkE=0, thinkTimer=0;
 function think(on){
  clearTimeout(thinkTimer); thinkTimer=0;
  if(on){ thinking=true; wake();
   /* a swell visible within the first frame, not an ease up from nothing */
   if(!still()&&thinkE<0.22) thinkE=0.22;
   thinkTimer=setTimeout(()=>{ thinking=false; }, SRC_THINK_MAX);
   return true; }
  thinking=false; return false; }
 /* the breath's shape at a phase: inhale on the house ease out, exhale on the ease in out */
 const brShape=f=>{ f=((f%1)+1)%1; return f<0.4?EOUT(f/0.4):1-easeInOut((f-0.4)/0.6); };
 /* THE STATE IS THE DIRECTION, 25 December. The four states above wore one breath, so listening and thinking could not be told
    apart, and the ring round the circle that named them drew an egg. Now the way the light travels says which it is, on the seven
    rings, the centre and the rim that are already drawn:

      hear   he is talking: the light comes in, rim to centre, as loud as he is
      hold   he stopped: the breath in stays full, the centre leans, the rim stays lit. It waits and counts nothing
      taken  his turn is taken: the light runs in and goes down, once, 420 ms
      think  the rings are low and only the flower at the centre turns
      speak  the light goes out, centre to rim, one push a word
      listen the microphone is open and nothing is said yet: the slow breath, coming in

    Loudness is the open microphone's own sound where the page has it (ST_OVER, ui/talkover.js), and where it has not, each new
    word heard is one push. It is a set of numbers read in paint(): no canvas, no timer, and it never decides when a turn is taken.
    Reduced motion and Quiet: one still for each, nothing eased, and all of them differ by which rings are lit and not by colour. */
 const VX={m:'rest',at:0,live:'',heard:0,snd:0,word:-9e9,lvl:0,h:new Float32Array(16),hi:0,ht:0,from:new Float32Array(7),fc:0,tick:0,rot:0,rk:0,buf:null};
 const VX_LAG=40, VX_QUIET=250, VX_IDLE=12000;
 function vxLoud(){
  const o=typeof ST_OVER!=='undefined'?ST_OVER:null; if(!o||!o.an||!o.track||o.track.readyState!=='live') return 0;
  try{ if(!VX.buf||VX.buf.length!==o.an.fftSize) VX.buf=new Float32Array(o.an.fftSize); o.an.getFloatTimeDomainData(VX.buf); }catch(e){ return 0; }
  let q=0; const n=Math.min(1024,VX.buf.length), z=VX.buf.length; for(let i=z-n;i<z;i++) q+=VX.buf[i]*VX.buf[i];
  return clamp((Math.sqrt(q/n)-0.008)/0.06,0,1); }
 function voxStep(pn,dt,t,RM){
  const words=typeof ST_LIVE!=='undefined'?String(ST_LIVE||''):'', mic=(lisOn||AN.hear)&&!thinking&&!speaking;
  let push=0;
  if(mic&&AN.word){ push=1; VX.heard=VX.snd=AN.word; } AN.word=0;
  if(mic){ if(words&&words!==VX.live){ push=1; VX.heard=VX.snd=pn; } VX.live=words;
   if(VX.heard&&pn-VX.heard<90) push=1;   /* a word is a push of 90 ms, whatever the frame rate */
   const l=vxLoud(); if(l>0.25&&VX.heard) VX.snd=pn; push=Math.max(push,l);
   if(VX.heard&&pn-VX.snd>VX_IDLE) VX.heard=0; }
  else{ VX.live=''; VX.lvl=0; }
  const was=VX.m, quiet=RM?700:VX_QUIET;
  let m=speaking?'speak':thinking?((was==='hear'||was==='hold'||(was==='taken'&&pn-VX.at<420))&&!RM?'taken':'think')
   :mic?(VX.heard?(pn-VX.snd<quiet?'hear':'hold'):'listen'):(speakLvl>0.02&&was==='speak')?'speak':'rest';
  if(!mic) VX.heard=0;
  if(m!==was){ VX.m=m; VX.at=pn; VX.from.set(attR); VX.fc=attC; }
  const age=pn-VX.at, tkT=m==='hold'?1:m==='hear'?0.25:0, tnT=m==='think'?1:0;
  if(RM){ const lit={listen:0.7,hear:0.35,hold:1,think:0,speak:0}[m]; for(let i=0;i<7;i++) attR[i]=lit==null?0.7:m==='speak'&&i>3?1:lit;
   attC=m==='hear'?0.35:m==='hold'||m==='think'?1:m==='speak'?0:0.7; VX.tick=tkT===1?1:0; return; }
  /* his voice as one line that every ring reads a little later than the ring outside it */
  VX.lvl+=(push-VX.lvl)*(1-Math.exp(-dt/(push>VX.lvl?0.02:0.08)));
  if(pn-VX.ht>=20){ VX.ht=pn; VX.hi=(VX.hi+1)&15; } VX.h[VX.hi]=VX.lvl;
  const past=ms=>VX.h[(VX.hi-Math.min(15,Math.round(ms/20))+16)&15];
  const wd=ms=>{ const x=pn-VX.word-ms; return x<=0?0:x<160?EOUT(x/160):x<480?1-EIN((x-160)/320):0; };
  const ease=(i,to,tau)=>{ attR[i]+=(to-attR[i])*(1-Math.exp(-dt/tau)); };
  const spoken=pn-VX.word<1200;
  for(let i=0;i<7;i++){ const inw=6-i;
   if(m==='hear') ease(i,0.35+0.65*past(inw*VX_LAG),0.04);
   else if(m==='hold') attR[i]=mix(VX.from[i],0.85+0.035*(1-Math.cos(Math.max(0,age-600)/4200*TAU)),EOUT(age/600));
   else if(m==='taken') attR[i]=mix(VX.from[i],0.25,EIN(clamp((age-inw*30)/240,0,1)));
   else if(m==='think') ease(i,0.25,0.12);
   else if(m==='speak') ease(i,spoken?0.3+0.7*wd(i*VX_LAG):brShape(brPh-0.06-i*0.045),0.04);
   else ease(i,brShape(brPh-0.06-inw*0.045),was===m&&age>900?0.03:0.3); }
  const cT=m==='hear'?0.15+0.25*past(7*VX_LAG):m==='hold'?0.36+0.035*(1-Math.cos(Math.max(0,age-600)/4200*TAU)):m==='taken'?(age<240?0.36:0.8):m==='think'?0.6
   :m==='speak'&&spoken?wd(0):brShape(m==='speak'?brPh:brPh-0.33);
  if(m==='hold') attC=mix(VX.fc,cT,EOUT(age/600)); else attC+=(cT-attC)*(1-Math.exp(-dt/(m==='listen'||m==='rest'?0.1:0.05)));
  VX.tick+=(tkT-VX.tick)*(1-Math.exp(-dt/0.18)); VX.rk+=(tnT-VX.rk)*(1-Math.exp(-dt/0.13));
  VX.rot+=dt*mix(0.12,TAU/12,VX.rk); }
 let pendClick=null, clickP=null;
 /* first beat lands about two seconds in */
 let pPh=0.62, lastBeat=-9e9;
 /* the beat's own period on the last frame, for cue(), which has to say how
    long until the beat it has just called lands. 5.4 seconds, the ordinary
    period, until the first frame has measured one */
 let curPeriod=5.4;
 /* the pattern cycle, over the real saboteurs */
 let sabIdx=0, sabStart=performance.now()+1700, lastCyc={};
 const SAB_HOLD=4200, SAB_FADE=900;
 /* ============================================================
    THE WAKE, 28 December. The long film is a birth; this is a morning. A
    returning person finds the page there and CQ in its place, whole, asleep,
    and it opens like an eye from the centre out, takes one breath and is with
    them. intro(clock,o) is the door the 17 November boot intro used, kept: it
    hands the face a clock in seconds and the face plays these beats off it,
    so the face can never run ahead of the score. The scatter of stars and the
    ring lock that lived here are gone: nothing leaves its place, and a lock is
    earned at a coherence of 92.

      asleep  below 0   night disc and printed scale normal, rings and stars
                        at a quarter, the flower folded to one warm point, the
                        person's own arc at its true length, dim
      0.00    the point swells and warms; 0.40 it draws in, the rings lean in
      notes   the light steps out to 47, 83 and 100 percent of the dial, then
              the 21 law marks go round the rim. A star flashes and cools as
              the light reaches it, a ring wakes in its own seat's colour, and
              only the thin moving edge takes the note's colour
      2.00    everything draws in two percent; 2.29 one heartbeat, the landing
      2.90    the rings ease from bright to normal, Root to Crown, a chime each

    kind 'full' is all of it, 'short' opens straight to the rim on the fourth
    note, 'breath' is a dial already lit taking one breath of light. left is
    the ring that weighed most in the last saved story: it stays lit a second
    longer and eases on its own tone. ui/introwake.js owns when, the clock and
    the sound. Reduced motion never enters this: intro() answers false.
    ============================================================ */
 const WT={note:[0.702,1.085,1.452,1.819], lead:0.03, step:0.17, r:[0.06,0.47,0.83,1.02], col:[2,1,3,4],
  hush:2.00, hushed:2.27, land:2.29, rest:2.89, chime:0.09, ease:0.36, tone:4.25, breath:1.4, dim:0.25};
 const EOUT=cbz(.22,1,.36,1);
 /* the disc's full radius, for paint, whose own Rf the landing may swell */
 const rfull=()=>Rf;
 const WSTEP=cbz(.3,.2,.3,1.25), WSHUT=cbz(.5,0,.6,1);
 const seg=(t,a,b)=>clamp((t-a)/(b-a),0,1);
 let IN=null, TOUCH=null;
 /* the light's own steps for a kind: when each sets off, and where it rests */
 const wakeSteps=kind=>kind==='short'?{T:[WT.note[3]-WT.lead],R:[WT.r[0],WT.r[3]],C:[3]}
  :{T:WT.note.slice(0,3).map(n=>n-WT.lead),R:WT.r,C:[0,1,2]};
 /* how far out the light stands at t, a share of the disc: a step to a note, a
    little past its mark, then drawn back until the next, so each springs */
 function lightR(t,W){
  let r=0;
  for(let i=0;i<W.T.length;i++){ if(t<W.T[i]) break;
   const last=i===W.T.length-1, b=W.R[i+1]*(last?1:1.04); r=W.R[i]+(b-W.R[i])*WSTEP(seg(t,W.T[i],W.T[i]+WT.step));
   if(!last) r-=(b-W.R[i+1])*WSHUT(seg(t,W.T[i]+WT.step,W.T[i+1])); }
  return r; }
 /* the moment the light first reaches a radius */
 function litAt(f,W){
  for(let i=0;i<W.T.length;i++){ if(f>W.R[i+1]&&i<W.T.length-1) continue;
   for(let k=0;k<=24;k++){ const t=W.T[i]+WT.step*k/24; if(lightR(t,W)>=f) return t; }
   return W.T[i]+WT.step; }
  return W.T[0]; }
 /* EVERYTHING THE WAKE ASKS OF ONE FRAME, each at its resting value once it is
    over. k is how far a quick finish has gone: it takes every one of them
    home together, so a face spoken to mid wake is whole in 0.2 seconds */
 function wakeAt(t,pn){
  const kind=IN.kind, k=IN.out===null?0:clamp((pn-IN.out)/200,0,1), q=1-k, to=(v,n)=>n+(v-n)*q;
  if(kind==='breath'){ const u=clamp(t/WT.breath,0,1), b=Math.sin(PI*easeInOut(u))*q;
   return {t,k,air:1,flower:1,core:1,flash:0.35*b,lean:1,swell:1,arc:1,light:0,edge:null,br:b,pre:0,tk:0,lit:()=>9,ring:()=>1,glow:()=>0.45*b,tick:()=>1,done:u>=1}; }
  const W=IN.W, r=lightR(t,W), T0=W.T[0], n3=WT.note[3]-WT.lead;
  const age=f=>t-litAt(f,W);
  const chime=i=>WT.rest+i*WT.chime;
  /* the seat they left off on holds, and leaves on its own tone */
  const held=i=>i!==IN.left?0:mix(0.55,1,easeInOut(seg(t,WT.tone,WT.tone+0.3)))*(1-easeInOut(seg(t,WT.tone+0.35,WT.tone+0.95)));
  const bright=i=>Math.max(1-easeInOut(seg(t,chime(i),chime(i)+WT.ease)),held(i));
  const land=t-WT.land, coil=t<T0?easeInOut(seg(t,0.40,0.67)):0;
  const warm=kind==='short'?0.5:easeInOut(seg(t,0,0.40));
  const open=t<T0?0:WSTEP(seg(t,T0,T0+0.34));
  let n=-1; for(let i=0;i<W.T.length;i++) if(t>=W.T[i]) n=i;
  const at4=t>=n3, nt=at4?n3:n<0?0:W.T[n];
  return {t,k,air:to(mix(0.4,1,seg(r,0,1)),1),
   flower:to(open,1), core:to(t<T0?mix(0.5,1.15,warm)*(1-0.33*coil):1,1),
   point:(t<T0?mix(0.38,0.95,warm):0)*q,
   flash:(t<T0?0:Math.exp(-(t-T0)/0.2)*0.8+(land>=0?1.1*Math.exp(-land/0.16):0))*q,
   lean:to(1-0.01*coil-0.02*easeInOut(seg(t,WT.hush,WT.hushed))*(1-seg(t,WT.land,WT.land+0.07)),1),
   swell:1+0.02*(land<0?0:land<0.07?easeOut(land/0.07):Math.exp(-(land-0.07)/0.13))*q,
   arc:to(mix(WT.dim,1,seg(age(0.87),0,0.12)),1),
   light:0.085*seg(r,0,0.4)*(1-easeInOut(seg(t,WT.rest,WT.rest+0.8)))*q,
   edge:n<0||t>WT.hushed?null:{r,c:SEATCOL[WT.col[at4?3:W.C[n]]],w:(1-easeInOut(seg(t,nt,nt+0.38)))*q,k:(1-seg(t,WT.hush-0.05,WT.hushed))*q},
   br:0, pre:land<0?easeInOut(seg(t,WT.hush,WT.hushed))*q:0, tk:(land<0?0:Math.exp(-land/0.22))*q,
   lit:f=>q>0?age(f):9,
   ring:f=>to(mix(WT.dim,1,seg(age(f),0,0.1)),1),
   glow:(i,f)=>{ const a=age(f); return a<0?0:(0.42*bright(i)*seg(a,0,0.08)+0.5*Math.exp(-a/0.14)+(t>=chime(i)?0.3*Math.exp(-(t-chime(i))/0.08):0))*q; },
   bright,
   tick:i=>to(mix(WT.dim,1,seg(t,n3+i*0.0125,n3+i*0.0125+0.05)),1),
   spark:i=>{ const a=t-n3-i*0.0125; return a<0?0:Math.exp(-a/0.28)*q; },
   done:t>=(IN.left>=0?WT.tone+1:WT.rest+6*WT.chime+WT.ease)}; }
 /* START OR END IT. clock() answers seconds, below nought while asleep. The
    asleep pose is painted before this returns, so whatever covered the face
    can go in the same task. intro(null) is the ordinary face from this frame;
    intro(null,true) goes there in 0.2 seconds, for a face spoken to */
 function introOver(){ if(!IN) return; IN=null; cqT0=-9e9; t0f=(prevNow!=null?prevNow:performance.now())-99000; sabStart=performance.now()+1500; lastCyc={}; wakeFlag=true; }
 function intro(clock,o){
  if(typeof clock==='function'){ if(still()) return false;
   const kind=o&&o.kind||'full', left=o&&o.left>=0&&kind==='full'?o.left:-1;
   IN={clock,kind,left,W:wakeSteps(kind),fired:false,last:0,out:null,seen:null};
   if(running&&!canvas.hidden){ prevNow=null; paint(performance.now()); }
   return true; }
  if(IN){ if(o===true){ if(IN.out===null) IN.out=performance.now(); } else introOver(); }
  return true;
 }
 /* CQ ANSWERS A FIRST TOUCH after a silent wake: one ripple out from the core,
    and the rim brightens on the side that was pressed. x and y are the window's */
 function touch(x,y){
  if(still()||!running) return false;
  const b=canvas.getBoundingClientRect(), dx=x-b.left-b.width/2, dy=y-b.top-b.height/2;
  TOUCH={t0:performance.now(),a:x===undefined||Math.hypot(dx,dy)<2?null:Math.atan2(dy,dx)};
  voiceWave({t0:TOUCH.t0,amp:0.9}); wake(); return true; }
 function partsFor(idx){ const s=CH.sabs[idx]; if(!s) return []; return s.parts.map(i=>byI[i]).filter(Boolean); }
 function beat(now,amp){ const sd=rnd()*TAU; pulses.push({t0:now,amp,crossed:-1,rim:false,seed:sd}); lastBeat=now; domSeed=sd; }
 const MOTES=[];
 function spawnMote(m,init){ m.rf=Math.pow(rnd(),0.6)*1.08; m.r0=m.rf; m.vr=0; m.ox=m.oy=m.vx=m.vy=0; m.a=rnd()*TAU; m.life=6+rnd()*10; m.age=init?rnd()*m.life:0; m.s=0.5+rnd()*1.2; m.seed=rnd()*100; }
 for(let k=0;k<300;k++){ const m={}; spawnMote(m,true); MOTES.push(m); }
 /* a word said, the amplified file's onWord: a wavefront sized by the word,
    and a second, full one where a sentence ends */
 function wordWave(wd){ const len=String(wd||'').replace(/[^A-Za-z0-9]/g,'').length;
  voiceWave({t0:performance.now(),amp:clamp(0.35+len*0.07,0.35,1)});
  if(/[.!?]$/.test(wd)) voiceWave({t0:performance.now()+120,amp:1});
  wordE=1; VX.word=performance.now(); }
 /* the file's click and touch, in this canvas's own coordinates rather than the window's */
 function poke(x,y){ const b=canvas.getBoundingClientRect(); clickP={t0:performance.now(),x:x-b.left,y:y-b.top}; pendClick={x:clickP.x,y:clickP.y}; wake(); }
 canvas.addEventListener('click',e=>poke(e.clientX,e.clientY));
 canvas.addEventListener('touchstart',e=>{ if(e.touches&&e.touches[0]) poke(e.touches[0].clientX,e.touches[0].clientY); },{passive:true});

 /* ---- input 3: the sniffer, parseStory on the turn ---- */
 /* what the engine resolved each seat to, from its own imprints: the
    addresses it lands on, and the fetter carrying the most of the seat's
    charge among them. Keyed by ring. */
 function imprintsBySeat(p,text){
  const out={};
  (p.imprints||[]).forEach(m=>{ const ring=SEATNM.indexOf(m.band); if(ring<0) return;
   const o=out[ring]||(out[ring]={addrs:[],amt:{}});
   if(m.node!=null&&byI[m.node]&&o.addrs.indexOf(m.node)<0) o.addrs.push(m.node);
   if(m.fetter) o.amt[m.fetter]=(o.amt[m.fetter]||0)+(+m.amt||0); });
  Object.keys(out).forEach(k=>{ const o=out[k]; const fs=Object.keys(o.amt).sort((a,b)=>o.amt[b]-o.amt[a]); o.fet=fs[0]||null;
   /* the light is the reading; a word is drawn only when it is theirs */
   const own=typeof ST_TEXT==='string'&&(typeof ST_OWN==='undefined'||!ST_OWN||ST_OWN===CURP);
   o.say=mirrorSeatWords([{text:(own?ST_TEXT+'\n':'')+(text||''),placed:own?stPlacedNow():[],verdicts:own?SRC_VERDICTS:[]}],B2K[SEATNM[k]],fs); });
  return out;
 }
 function startReading(imp,hk){
  for(const k in RD.seats) clearTimeout(RD.seats[k].timer); RD.id++; clearTimeout(holdTimer);
  RD.on=true; RD.closed=false; RD.seats={}; RD.order=[]; RD.imp=imp; RD.hk=hk||{}; engaged=true;
  for(const k in resFx) delete resFx[k]; rawFx.length=0;
  stateWord='Listening'; wake();
 }
 function fireHit(ring){
  const pn=performance.now(); lastEvent=pn;
  const st=RD.seats[ring]||(RD.seats[ring]={ring,resolved:false,timer:0,addrs:new Set()});
  /* the addresses this seat will land on, held as a cross until it decides */
  const ad=(RD.imp[ring]&&RD.imp[ring].addrs)||[];
  ad.forEach(i=>{ st.addrs.add(i); flares[i]={t0:pn,s:1.15}; });
  rawFx.push({ring,addrs:ad,t0:pn,jit:ad.map(()=>[rnd()-0.5,rnd()-0.5]),landed:false});
  if(st.resolved){ st.resolved=false; if(resFx[ring]) resFx[ring].rel=pn; }
  clearTimeout(st.timer); st.timer=setTimeout(()=>resolveSeat(ring),760);
 }
 function resolveSeat(ring){
  const st=RD.seats[ring]; if(!st||st.resolved) return; clearTimeout(st.timer); st.resolved=true;
  const m=RD.imp[ring];
  /* a seat the engine landed nothing on does not resolve: the ledger fell
     back to the seat's most common tone, a rule the real parse does not
     have, so here the raw hit stands alone and fades */
  if(!m||!m.addrs.length) return;
  /* the reading's point on the ring is placed in draw, off where its
     addresses are on that frame, because in this layout they move */
  resFx[ring]={ring,fet:m.fet,say:m.say,addrs:m.addrs.slice(),t0:performance.now(),rel:0,ping:0}; lastEvent=performance.now();
  if(!RD.order.includes(ring)) RD.order.push(ring);
  stateWord='Found';
 }
 const HOLD=12000;
 function hold(id){ clearTimeout(holdTimer); holdTimer=setTimeout(()=>{ if(RD.id===id) releaseReading(); },HOLD); }
 function closeStory(){
  const id=RD.id; const pending=Object.values(RD.seats).filter(s=>!s.resolved);
  stateWord='Weighing'; hook('onClose');
  pending.forEach((s,k)=>setTimeout(()=>{ if(RD.id===id) resolveSeat(s.ring); },RM?0:k*380));
  /* the amplified file closes the reading here, once every seat has
     weighed; the pie's climb up three compound orbits that used to sit
     between this and the hold went with the orbits */
  setTimeout(()=>{ if(RD.id!==id) return; RD.closed=true; stateWord=speaking?'Answering':'Holding'; hold(id); hook('onHold'); },RM?0:pending.length*380+1100);
 }
 function releaseReading(){
  /* the reading is held while the voice is still saying something about it;
     the voice's own end starts the hold again (voiceEnd) */
  if(speaking) return;
  RD.on=false; const pn=performance.now();
  for(const k in resFx) if(!resFx[k].rel) resFx[k].rel=pn;
  /* AND THE FACE GOES BACK TO REST WITH IT, 18 November, his words: "Source
     AI animation appears broken when I load up the dashboard without saying
     anything... Animations are automatically playing." engaged was raised by
     a reading, by the voice and by the intro, and lowered only by the
     intro's own clear(), so after one reading or one spoken line the centre
     beat, the springs it throws and the pattern trace ran for the rest of
     the page's life. Measured: one press of Talk and one greeting, nothing
     said, and engaged stayed true 30 seconds on, the trace cycling saboteur
     names with rings lit. Once the reading has been let go, and nothing is
     being said aloud, it rests again, after the same 2.2 seconds the
     fading rings take. */
  setTimeout(()=>{ if(!RD.on&&!speaking){ stateWord=IDLE; engaged=false; } },2200);
 }
 /* the ledger's word clock, kept for the person's own words, which arrive
    whole and carry no timing anywhere in the product (gap a, above) */
 let wordTimers=[];
 function wordGaps(words){ const base=60000/160; return words.map(wd=>base*(0.55+0.45*wd.replace(/[^A-Za-z0-9]/g,'').length/5)+(/[,;:]$/.test(wd)?180:0)+(/[.!?]$/.test(wd)?380:0)); }
 /* called by srcTurnCommit (ui/storyui.js) with the turn it was handed, and
    by the intro (ui/srcintro.js) with its one example and three hooks, so the
    intro's captions land on this clock and never on a second copy of it:
    onWord({k,w}) as word k is read, onHit({k,n,ring,seat,key,col}) as a
    counted hit fires on the n words ending at k, onClose() as the story
    closes and the open seats are weighed, and onHold() once the reading is
    closed and held. A hook rides one reading only: the next read or a
    clear() drops it with the reading it belonged to. */
 /* WHAT A READING OF THIS TEXT WILL DO, WITHOUT DOING IT. The words on the
    face's clock and the counted hits that will fire on them, worked out
    exactly as read() works them out, because read() asks this. The intro
    lays its sentence out from it before the first word is read, so a skip
    or reduced motion can show the whole end frame at once, and the face and
    the caption cannot disagree about which words a hit lands on. null where
    read() would not read at all. */
 function plan(text){
  text=String(text||'').trim(); if(!text) return null;
  /* THE DOOR IS A DOOR AND NOT AN ALARM, the guard uniApply carries: a face
     that visibly reacted the moment srcSafe tripped would be the escalation
     the crisis ruling rules out, in a different channel */
  if(typeof srcSafe==='function'&&(srcSafe(text)||(typeof ST_TEXT==='string'&&srcSafe(ST_TEXT)))) return null;
  if(typeof parseStory!=='function'||typeof normMap!=='function') return null;
  const p=parseStory(text), nm=normMap(text);
  const words=nm.s.trim().split(/\s+/).filter(Boolean);
  /* the counted hits that name a seat. parseStory has already sent a denied
     hit to p.denied and one about someone else to p.others, so neither is
     here; an adjective hit names a charge and no seat, and coherent is not a
     seat. A phrase lands on its last word, the ledger's own rule. */
  const at=[];
  (p.hits||[]).forEach(h=>{ if(h.kind==='adj'||!h.band||h.band==='coherent') return;
   const ring=SEATNM.indexOf(K2BAND[h.band]); if(ring<0) return;
   const n=String(h.t||'').split(' ').length;
   const k=nm.s.slice(0,h.at).trim().split(/\s+/).filter(Boolean).length+n-1;
   at.push({k:Math.min(k,Math.max(0,words.length-1)),n,ring,seat:SEATNM[ring],key:h.band,col:SEATCOL[ring]}); });
  return {p,words,hits:at};
 }
 function read(text,opts){
  const pl=plan(text); if(!pl||(opts&&opts.onlyHits&&!pl.hits.length)) return;
  RM=still();
  const words=pl.words, at=pl.hits;
  wordTimers.forEach(clearTimeout); wordTimers=[];
  const hk={}; ['onWord','onHit','onClose','onHold'].forEach(n=>{ if(opts&&typeof opts[n]==='function') hk[n]=opts[n]; });
  startReading(imprintsBySeat(pl.p,String(text||'')),hk);
  const gaps=wordGaps(words); let acc=0;
  words.forEach((wd,k)=>{ const fire=at.filter(a=>a.k===k);
   /* no wordWave here, the same report as speakLvl in paint: a wavefront a
      word is what a word said looks like, and on this clock nothing is said.
      The real voice still throws one a word as it reaches it (voiceTick),
      and the hits below still flare their seats, which is the reading */
   wordTimers.push(setTimeout(()=>{ lastInput=performance.now(); hook('onWord',{k,w:wd});
    fire.forEach(a=>{ fireHit(a.ring); hook('onHit',{k:a.k,n:a.n,ring:a.ring,seat:a.seat,key:a.key,col:a.col}); }); },RM?0:acc));
   /* opts.fast, 21 December, CQ speech gap: the reading of a spoken turn lit
      its seats at 160 words a minute, the sentence read again aloud on a
      silent clock while the reply was being made, so the seat a person had
      just named lit several seconds after it. Every found seat is lit at
      once instead; the intro keeps the clock, its captions ride it. */
   if(!(opts&&opts.fast)) acc+=gaps[k]; });
  wordTimers.push(setTimeout(closeStory,RM?0:acc+300));
 }

 /* ---- input 5: the real voice ---- */
 /* the element stSrcSpeak plays, with the words it says and where each word
    falls in it, by the ledger's own lengths and pauses (gap b, above) */
 let VO=null;
 const SEATWORD={}; Object.keys(K2BAND).forEach(k=>{ SEATWORD[k]=SEATNM.indexOf(K2BAND[k]); });
 function voiceEnd(el){
  if(!VO||VO.el!==el) return; VO=null; speaking=false; waves.length=0; lastEvent=performance.now();
  if(RD.on&&RD.closed){ stateWord='Holding'; hold(RD.id); } else if(!RD.on){ stateWord=IDLE; engaged=false; }
 }
 function voice(el,text){
  if(!el||typeof el.addEventListener!=='function') return;
  if(VO)voiceEnd(VO.el);
  const words=String(text||'').trim().split(/\s+/).filter(Boolean);
  const gaps=wordGaps(words), tot=gaps.reduce((a,b)=>a+b,0)||1; let acc=0;
  const starts=gaps.map(g=>{ const s=acc/tot; acc+=g; return s; });
  VO={el,raw:words,words:words.map(w=>w.replace(/[^A-Za-z0-9]/g,'').toLowerCase()),starts,idx:-1};
  /* THE VOICE DOES NOT ENGAGE THE FACE, 18 November. A line Source AI speaks
     lifts the face while it plays (speakLvl, the wavefront below) and that is
     all: the greeting that Talk speaks, with nothing said, used to set
     engaged and so start the centre beat and the pattern trace for good. A
     reading is what engages it (startReading), and the intro (cue). */
  el.addEventListener('playing',()=>{ if(!VO||VO.el!==el) return; speaking=true; wake(); think(false); lastInput=performance.now(); voiceWave({t0:performance.now(),amp:0.8});
   /* a closed reading is answered too. This read !RD.on alone, so a line
      spoken over a reading the face was holding left the centre on
      Holding while the voice talked about it, which is the one moment the
      intro's spoken line exists for; a story still being read keeps its
      Listening, since the person's own words are still arriving */
   if(!RD.on||RD.closed) stateWord='Answering'; });
  ['ended','pause','error','emptied'].forEach(ev=>el.addEventListener(ev,()=>voiceEnd(el)));
 }
 /* where the voice is, read off the element each frame: every word it
    reaches throws its wavefront, and a seat it names rings once at that
    seat's resolved point, the amplified file's ping */
 // Audio is the clock. A late frame or seek advances directly to the
 // actual word, not a replay of all missed transient wave effects.
 function voiceWordAt(starts,f){
 let lo=0,hi=starts.length;
 while(lo<hi){const m=(lo+hi)>>>1;if(starts[m]<=f)lo=m+1;else hi=m;}
 return lo-1;
}
 function voiceCatchupStart(previous,current){
 return Math.max(previous+1,current-2);
}
 function voiceTick(){
  if(!VO||!speaking) return;
  const el=VO.el, d=el.duration, t=el.currentTime;
  if(!(d>0&&Number.isFinite(d))||!Number.isFinite(t)||t<0) return;
  const k=voiceWordAt(VO.starts,t/d);
  if(k===VO.idx)return;
  // Backward seeks also update the cursor; never replay skipped effects.
  if(k>VO.idx)for(let j=voiceCatchupStart(VO.idx,k);j<=k;j++){
   wordWave(VO.raw[j]);const r=SEATWORD[VO.words[j]];
   if(r!==undefined&&r>=0&&resFx[r])resFx[r].ping=performance.now();
  }
  VO.idx=k;lastInput=performance.now();
 }

 const fs0='Onest,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif';
 let t0f=null, prevNow=null;

 // Opt-in, ephemeral, numeric-only frame profiling. No storage or network,
 // and the usual frame path has no additional clock reads when disabled.
 let FRAME_PROFILE=null;
 function frameProfileNew(){return {previous:null,frames:[],count:0};}
 function frameProfileRecord(p,now,cost,mode){
 if(!p||!Number.isFinite(now)||now<0||!Number.isFinite(cost)||cost<0||![0,1,2,3].includes(mode))return;
 const interval=p.previous!==null&&now>=p.previous?now-p.previous:null;
 p.previous=now;p.count++;
 p.frames.push({interval,cost,mode});if(p.frames.length>240)p.frames.shift();
}
 function frameProfileStats(values){
 const xs=values.filter(v=>Number.isFinite(v)&&v>=0).sort((a,b)=>a-b);
 return {samples:xs.length,p50:xs.length?xs[Math.ceil(xs.length*.5)-1]:null,p95:xs.length?xs[Math.ceil(xs.length*.95)-1]:null};
}
 function frameProfileSummary(p){
 const frames=p?p.frames:[], result={enabled:!!p,totalFrames:p?p.count:0,retainedFrames:frames.length,windowFrames:240,modes:{}};
 ['idle','reading','speaking','readingAndSpeaking'].forEach((key,mode)=>{
  const rows=frames.filter(r=>r.mode===mode);
  result.modes[key]={frames:rows.length,paintCpuMs:frameProfileStats(rows.map(r=>r.cost)),frameIntervalMs:frameProfileStats(rows.map(r=>r.interval)),intervalsOver50Ms:rows.filter(r=>r.interval!==null&&r.interval>50).length};
 });
 return result;
}
 function frameProfile(on){
  if(on===true)FRAME_PROFILE=frameProfileNew();
  else if(on===false)FRAME_PROFILE=null;
  return frameProfileSummary(FRAME_PROFILE);
 }
 function draw(now){
  if(!running) return; raf=requestAnimationFrame(draw);
  if(REST) return;
  if(!wakeFlag && (now-lastPaintTs)<nextDelay) return;  // resting throttle; wake() overrides
  wakeFlag=false; lastPaintTs=now;
  const p=FRAME_PROFILE;
  if(!p){paint(now);return;}
  const t=performance.now(),mode=(RD.on?1:0)+(speaking?2:0);
  try{paint(now);}finally{
   if(FRAME_PROFILE===p)frameProfileRecord(p,now,performance.now()-t,mode);
  }
 }
 /* ONE FRAME, PAINTED NOW. draw is the loop; paint is the frame, split out
    17 November so a host change can repaint at its new size in the same
    task that moved it. Until then the canvas carried its old bitmap into a
    new box for one frame, stretched to the box's shape: measured on the
    boot's hand over, a 489 pixel square face shown for a frame across a
    900 by 420 Journal box. show() and refit() call it; nothing else does. */
 function paint(now){
  /* the voice is followed ahead of the size check: the desktop hero view
     mounts #stuni zero wide, measured 16 November, and a face with no room
     to draw must still know where the voice is, or the pings and the hold
     it drives land late once the box has a size */
  RM=still(); voiceTick();
  fit(); if(!(W0>0&&H0>0)) return;
  /* at rest only a canvas a new size has just cleared is painted again */
  if(REST&&!STALE) return;
  STALE=false; PAINTS++;
  if(t0f===null) t0f=now;
  const dt=prevNow===null?0.016:clamp((now-prevNow)/1000,0,0.05); prevNow=now;
  const t=RM?0:now/1000;
  /* the intro's clock, when one is lent; reduced motion never reads it */
  let it=null;
  if(IN&&!RM){ try{ it=+IN.clock(); }catch(e){ it=null; } if(!isFinite(it)) it=null; else IN.last=it; }
  const INT=it!==null;
  /* at rest the one painted frame is the settled face: a quick press must not
     freeze the rim part way through its fade, to pop in at the landing */
  const boot=RM||INT||REST?99:Math.max(0,(now-t0f)/1000);
  const w=W0,h=H0, cx=w/2, cy=h/2;
  /* the landing swells the disc two percent, never past its own canvas; the
     printed scale round it (RF1) holds its place */
  const RF1=rfull(), wk=INT?wakeAt(it,now):null, Rf=wk?Math.min(RF1*wk.swell,Math.min(w,h)/2-0.5):RF1;
  if(wk) IN.seen=wk;
  const U=Rf/430;
  const breath=RM?0:Math.sin(t*TAU/5.6);
  /* 0.6 percent of the radius is the house breath, felt more than seen. air is
     how much of the room behind the rings is lit, brG the wake's one breath */
  const air=wk?wk.air:1, brG=wk?wk.br:0;
  /* the structure, which never reaches the face edge */
  const R=Rf*0.80*(1+0.006*breath+0.012*brG)*(wk?wk.lean:1);
  /* TEXT TIERS, the mockup's: a resolved seat's name is dropped below a face
     of 140, where an 11 pixel label would cover the rings it names, and the
     canvas title carries the meaning */
  const TX={res:Rf>=140};
  const pn=performance.now();
  ctx.setTransform(DPR,0,0,DPR,0,0); lx.setTransform(DPR,0,0,DPR,0,0);

  /* coherence, eased; the gate itself is hard at 92, and no reading is not a lock */
  /* a waking face never counts its score up */
  const cp=INT?1:easeInOut((now-cqT0)/CQ_DUR); cqv=mix(cqFrom,cqTo,cp); dqv=mix(dqFrom,dqTo,cp);
  const isHi=CQ!=null&&cqv>=HI_GATE;
  /* CQDQ COLOUR, 21 November, his words on the real screenshot: "the color
     needs to match the CQDQ color with dominant chakra color influence."
     Three real signals, none invented here: window.Uni.getPalette(cqv/100),
     the same five-stop ladder the cloud behind Uni and Uni's own face
     already read; SEATRGB, the dominant seat's own colour (domFrom to domTo), the same
     array already tinting every per-address dot on these rings; and dqv,
     pulled toward the ladder's own oscillation stop (c:0.52, a real named
     stop, not a plain desaturation, which would just read as duller gold
     and name nothing) rather than toward grey. The seat nudges the hue by
     up to 0.28, DQ by up to 0.35, both capped so a high CQ reading still
     reads as itself and neither pull can erase it. No reading, no colour
     claim: unread or unmeasured keeps the original fixed gold exactly as
     before, the same gate the arc above stands behind. */
  let coreTint=GOLDRGB, bgCore=null, bgEdge=null;
  if(CQ!=null&&window.Uni&&window.Uni.getPalette){
   const p=window.Uni.getPalette(cqv/100), osc=window.Uni.getPalette(0.52);
   const seatT=0.28, dqT=Math.min(0.35,dqv/100*0.35);
   const withSeat=d=>d<0?p.cl:mixc(p.cl,SEATRGB[d],seatT);
   coreTint=mixc(mixc(withSeat(domFrom),withSeat(domTo),cp),osc.cl,dqT);
   /* THE GROUND TAKES THE CAST, NEVER THE LIGHT. The first cut filled
      the lens with the ladder's bg and ed stops, and ed is the rim LIGHT
      of the cloud behind Uni, 118,52,0 at full coherence, not a ground:
      measured on the real canvas, CQ 100 painted the lens an opaque
      copper disc and CQ 70 an olive one, each brighter at the rim than at
      the centre, the reverse of the lens this face is (the vignette below
      darkens toward the rim). The fill keeps the original two stops'
      exact brightness, the brightest channel of #0b0a0d and of #060608,
      and only its hue moves, the centre glow's own hue, so the circle
      reads as one colour and the screenshot he called accurate stays
      dark. */
   bgCore=atLum(coreTint,lumOf(BGIN)); bgEdge=atLum(coreTint,lumOf(BGOUT));
  }
  const coreKey=coreTint.join(',');
  if(coreKey!==coreGoldKey){ coreGoldKey=coreKey; COREH=sprite(toHex(coreTint),gauss); }
  hiE+=((isHi?1:0)-hiE)*(1-Math.exp(-dt/0.45)); if(RM) hiE=isHi?1:0;
  /* the lock lands as one large beat; the wake has its own, below */
  if(isHi&&!wasHi&&!RM&&!INT){ beat(now,1.35); pPh=0; }
  wasHi=isHi;
  /* 0.4 at the amplified profile's 60, 0 at 100. No reading has no disorder
     to show, so it rests at the floor driftK keeps below, the least life
     the file allows a field */
  const disorder=CQ==null?0:clamp(1-cqv/100,0,1);
  /* at rest, see engaged: no beat, no trace, and nothing the beat would throw */
  const rest=!engaged;

  /* SPEAKING IS THE VOICE AND NOTHING ELSE, 17 November, his report: "the
     source AI starts playing, even though there's no dialogue being
     spoken." This read speaking||(RD.on&&!RD.closed), ported from the
     amplified file, which spoke the story aloud and so was speaking through
     it. Nothing here speaks the person's turn: read() replays it on a
     silent word clock. So every turn held speakLvl at 1.0 for the whole
     clock, about nine seconds on a two sentence turn, with no audio element
     ever made (measured on the Dashboard: lis 1.0 from 1.5s to 8.8s,
     SRC_VOICE.el null, no play() called). It was there before tonight, and
     tonight is when it showed: the face now stands on the Dashboard
     whenever there is a reading and a reply prints after every turn, so a
     face mouthing over a printed line read as a voice that never came.
     `speaking` is set only by the element's own playing event and cleared
     by its ended, pause, error and emptied (voice, voiceEnd, below), which
     is the one real signal that a line is being heard */
  speakLvl+=((speaking?1:0)-speakLvl)*(1-Math.exp(-dt/0.35));
  wordE*=Math.exp(-dt/0.18); rimE*=Math.exp(-dt/0.55);
  /* SOURCE AI IS ON: the breath, see lisOn above */
  if(lisSrc){ try{ lisOn=!!lisSrc(); }catch(e){ lisOn=false; } }
  lisE+=((lisOn||AN.hear?1:0)-lisE)*(1-Math.exp(-dt/0.35));
  thinkE+=((thinking?SRC_THINK_LVL:0)-thinkE)*(1-Math.exp(-dt/0.30));
  actE=RM?((lisOn||AN.hear||speaking||thinking)?1:0):Math.max(lisE,speakLvl,thinkE);
  const spkShare=actE>1e-3?clamp(speakLvl/actE,0,1):0;
  if(actE<0.005) brPh=0; else if(!RM) brPh+=dt/mix(2.4,1.2,spkShare);
  voxStep(pn,dt,t,RM);
  const wordK=RM?0:0.3*wordE*speakLvl;
  for(let k=rimWaves.length-1;k>=0;k--) if(now-rimWaves[k].t0>2600) rimWaves.splice(k,1);

  /* ---- the centre beat: constant background cognition, its own clock ----
     ordinary: 5.4s with a little variability and a second, softer beat 260ms on.
     high coherence: about 4.2s, the rings locked in phase while the shared tempo drifts the way a
     healthy heart does, every beat a little different in strength, and the soft dub kept 300ms on. */
  /* THE LANDING. One beat at the lock's own 1.35 on the score's own hit, and
     the ordinary clock starts from nought behind it. And at rest, see engaged
     above: no beat fires at all until a story is actually underway, which is
     the fix for "I haven't said anything... and the animations are going
     haywire." */
  if(wk&&!IN.fired&&IN.kind!=='breath'&&IN.out===null&&it>=WT.land){ IN.fired=true; if(it<WT.land+0.4){ beat(now,1.35);
   /* the push and nothing after it: no relay, no late run round the rim, so nothing moves under the rests */
   const p=pulses[pulses.length-1]; p.rim=true; p.crossed=6; } pPh=0; }
  if(!RM && boot>0.4 && !rest && !INT){
   const period=mix(5.4*(1+0.07*Math.sin(t*0.23)+0.04*Math.sin(t*0.61)),4.2*(1+0.045*Math.sin(t*0.19)+0.025*Math.sin(t*0.53+1.3)),hiE);
   curPeriod=period; pPh+=dt/period;
   if(pPh>=1){ pPh-=1; const amp=0.9+0.2*rnd(); beat(now,amp); pulses.push({t0:now+mix(260,300,hiE),amp:mix(0.42,0.22,hiE)*amp,crossed:-1,rim:false,dub:1,seed:rnd()*TAU}); }
  }
  const PT=3.0;
  function pulseR(p){ const x=clamp(Math.max(0,(now-p.t0)/1000)/PT,0,1); return R*1.12*(1-Math.pow(1-x,2.2)); }
  function pulseAt(rr,lag,ang){
   let s=0; for(const p of pulses){ if(now<p.t0) continue; const x=Math.max(0,(now-p.t0)/1000)/PT; if(x>=1) continue;
    const wr=pulseR(p)-(lag||0)*R; const wW=R*(0.05+0.05*x); const q=(rr-wr)/wW; let v=p.amp*Math.pow(1-x,1.3)*Math.exp(-q*q);
    if(ang!==undefined && !RM) v*=0.75+0.25*Math.sin(2*ang+p.seed);
    s+=v; }
   return s;
  }
  /* anticipation: the centre draws in over the last 12 percent of the period, then releases */
  const sinceBeat=Math.max(0,(now-lastBeat)/1000);
  const pre=RM?0:wk&&wk.pre>0?wk.pre:(pPh>0.88?easeInOut((pPh-0.88)/0.12):0);
  const beatE=RM?0:Math.exp(-sinceBeat/0.32);

  /* ring rotation: ordinary, the seats counter turn at their own rates; high coherence, they lock and turn as one */
  for(let r=0;r<7;r++){ const own=(r%2?-1:1)*0.055/(1+r*0.5); rotA[r]+=RM?0:dt*mix(own,0.03,hiE); }
  /* pull each ring's phase into register, so the lock is visible, not only the rate */
  if(hiE>0.001&&!RM){
   for(let r=1;r<7;r++){ if(!ringList[r].length) continue; let d=(rotA[0]-rotA[r])%(TAU/ringList[r].length); rotA[r]+=d*hiE*dt*0.6; }
  }

  function dispS(rr){ let d=0; for(const wv of waves){ const age=Math.max(0,(now-wv.t0)/1000); const wr=R*1.12*easeOut(age/1.1); const q=(rr-wr)/(R*0.07); d+=wv.amp*Math.exp(-q*q)*(1-clamp(age/1.1,0,1)); } return d; }
  /* high coherence means the parts move together, not that they stop */
  const wobK=RM?0:0.018*(1-0.2*hiE);
  /* each seat ring is a living membrane: two slow travelling lobes, held to 60 percent when locked */
  const membK=RM?0:mix(1,0.6,hiE);
  function memb(i,th,base){ if(!membK) return 0; return membK*(base*(0.004*Math.sin(3*th+t*0.31+i)+0.0025*Math.sin(5*th-t*0.47+2*i))+R*0.003*Math.sin(2*th+0.23*t+i*1.7)); }
  const dirMul=th=>RM?1:0.75+0.25*Math.sin(2*th+domSeed);
  /* springs: every address and every ring is thrown by the beat, overshoots about 20 percent and settles
     in about 650ms (stiffness 140, damping 11). Inner rings are reached first, so they settle first. */
  const SLIM=R*0.02;
  if(!RM){
   if(pendClick){ const c=pendClick; pendClick=null; const rad=R*0.25;
    for(const a of addrs){ const dx=a.lx-c.x, dy=a.ly-c.y, d=Math.hypot(dx,dy); if(d>=rad) continue; const ux=Math.cos(a.la||0), uy=Math.sin(a.la||0); const k=1-d/rad; const dot=d>0.5?(dx*ux+dy*uy)/d:1; a.sv+=R*0.55*k*(0.35+0.65*Math.abs(dot))*(dot<0?-1:1); }
    for(const m of MOTES){ const mx=cx+Math.cos(m.a)*m.rf*R+m.ox, my=cy+Math.sin(m.a)*m.rf*R+m.oy; const dx=mx-c.x, dy=my-c.y, d=Math.hypot(dx,dy); if(d>=rad||d<0.5) continue; const k=(1-d/rad); m.vx+=dx/d*260*k; m.vy+=dy/d*260*k; } }
   const n=Math.max(1,Math.ceil(dt/0.008)), hs=dt/n;
   const drive=[]; for(let i=0;i<7;i++){ const base=R*((i+1.6)/8); drive.push(pulseAt(base,0.03)*R*0.0225); }
   for(const a of addrs){ const ang0=a.spreadAng-PI/2+rotA[a.ring]; const tg=pulseAt(R*a.rf,0.03,ang0)*R*0.0225;
    for(let q=0;q<n;q++){ a.sv+=(140*(tg-a.sx)-11*a.sv)*hs; a.sx+=a.sv*hs; } }
   for(let i=0;i<7;i++){ for(let q=0;q<n;q++){ ringV[i]+=(140*(drive[i]-ringS[i])-11*ringV[i])*hs; ringS[i]+=ringV[i]*hs; } }
  } else pendClick=null;
  /* a soft limit, never a hard stop, keeps every dot on its own seat */
  const soft=x=>SLIM*Math.tanh(x/SLIM);

  /* ---- reading state: while Source reads a story the pattern trace stands aside ---- */
  readE+=((RD.on?1:0)-readE)*(1-Math.exp(-dt/0.45)); if(RM) readE=RD.on?1:0;
  if(RD.on&&readE>0.9) sabStart=now+400;
  /* the trace stands aside at rest the same way, held one step short of starting */
  if(rest) sabStart=now+400;
  /* ---- pattern timing ---- */
  let cyclePos=Math.max(0,now-sabStart);
  if(speaking) cyclePos=Math.min(cyclePos,SAB_HOLD-1);
  if(cyclePos>=SAB_HOLD+SAB_FADE){ sabIdx=(sabIdx+1)%Math.max(1,CH.sabs.length); sabStart=now; cyclePos=0; lastCyc={}; }
  const preSab=now<sabStart;
  const fadeIn=preSab?0:Math.min(1,cyclePos/500);
  const fadeOut=cyclePos>SAB_HOLD?1-easeInOut((cyclePos-SAB_HOLD)/SAB_FADE):1;
  /* the pattern trace stands aside for the whole intro: staging, one thing
     at a time, and the sky is the thing */
  const traceAlpha=INT?0:(preSab?0:fadeIn*fadeOut)*(1-readE);
  const lit=preSab||INT?[]:partsFor(sabIdx);
  const litSeats=new Set(lit.map(a=>a.ring));
  function litScale(ms){ if(ms<160){const p=ms/160;return 1-0.15*p*p;} if(ms<560){ const x=(ms-160)/400, c1=1.56,c3=c1+1; return 0.85+0.5*(1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)); } return 1.35; }
  const lsc=RM?1.35:1+(litScale(cyclePos)-1)*fadeOut;

  /* 1.01 at CQ 60, floored at 0.35 so a locked field still lives */
  const driftK=RM?0:Math.max(0.35,(0.25+1.9*disorder)*(1-0.75*hiE));
  function pos(a){
   const dA=driftK*(0.03*Math.sin(t*a.f1+a.p1)+0.012*Math.sin(t*a.f2*1.7+a.p2));
   const ang=a.spreadAng-PI/2+rotA[a.ring]+dA;
   const base=R*a.rf*(1+wobK*Math.sin(t*1.05-a.ring*0.85));
   let rr=base+memb(a.ring,ang,base);    // the address rides its own ring's membrane
   rr+=driftK*R*0.011*Math.sin(t*a.f3+a.p3);
   rr+=soft(a.sx);                       // the beat throws each address outward on its spring
   rr+=dispS(rr)*R*0.035;
   rr=Math.min(rr,R*0.985);
   return {x:cx+Math.cos(ang)*rr,y:cy+Math.sin(ang)*rr,rr,ang};
  }
  /* ======== base: the face floats in the page ========
     the file filled the window #030304 and lit a faint halo outside the
     face. Neither is drawn: in this box the fill is the dark frame he ruled
     out round Uni on 10 November, and the halo would be cropped square by
     the box. The face itself is the file's, a lens that darkens to its rim. */
  ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1;
  ctx.clearRect(0,0,w,h);
  ctx.save(); ctx.beginPath(); ctx.arc(cx,cy,Rf,0,TAU); ctx.clip();
  let faceFill;
  { const fg=ctx.createRadialGradient(cx,cy,0,cx,cy,Rf);
   /* this gradient is already rebuilt fresh every frame regardless, so
      the computed bgCore/bgEdge above cost nothing extra here */
   fg.addColorStop(0,toHex(bgCore||BGIN)); fg.addColorStop(1,toHex(bgEdge||BGOUT)); faceFill=fg;
   ctx.fillStyle=fg; ctx.fillRect(cx-Rf,cy-Rf,Rf*2,Rf*2); }
  /* the person's room, under everything else (see THE PERSON'S ROOM IN THE LENS) */
  /* THE DEPTH (see THE CIRCLE HAS DEPTH), over the cloud and under everything else */
  const deep=depthStep(pn,dt,t,cx,cy,Rf,R,wk,air*clamp(boot/1.2,0,1));
  { const fog=fogLayer(); if(DP.log) DP.log=['ground'];
    if(fog&&AIRON){ farLay(fog,faceFill,cx,cy,R,Rf,U,t,air); if(DP.log) DP.log.push('fog'); } }
  if(deep&&!DP.noGal){ depthGal(deep,t,cx,cy,Rf); if(DP.log) DP.log.push('galaxy'); }
  if(deep){ depthLay(deep,pn,t,cx,cy,R,Rf,U,wobK); if(DP.log) DP.log.push('stars'); }
  ctx.globalCompositeOperation='lighter';
  for(let k=0;k<7;k++){
   const a=k*0.9+t*0.034*(k%2?1:-1), rr=Rf*(0.22+0.15*Math.sin(t*0.07+k));
   const nx=cx+Math.cos(a)*rr, ny=cy+Math.sin(a*1.3)*rr*0.8;
   const lift=litSeats.has(k)?0.05*traceAlpha:0;
   blit(ctx,NEB[k],nx,ny,Rf*(1.3+0.15*Math.sin(t*0.07+k*2)),(0.085+lift+0.035*speakLvl)*(1-0.15*hiE)*(0.75+0.25*Math.sin(t*0.3+k))*(1+0.25*beatE)*clamp(boot/1.2,0,1)*air*(1+0.9*brG));
  }
  /* THE CENTRE GLOW'S PEAK CUT WITH THE BLOOM, 13 December (see the bloom
     note below). The resting 0.05 holds, so the orb at rest is unchanged;
     every term that drove it brighter mid-voice drops about a third, so the
     core and the bloom no longer stack into a white point. */
  blit(ctx,COREH,cx,cy,R*(2.4+0.4*hiE)*(1+0.04*brG),(0.05+0.035*speakLvl+0.035*wordE+0.045*hiE+0.04*beatE+0.05*brG)*air);
  /* the light as it opens: one flat disc on a hard edge, gone as the rings rest */
  if(wk&&wk.light>0.001){ ctx.globalAlpha=1; ctx.fillStyle=`rgba(120,140,190,${wk.light})`; ctx.beginPath(); ctx.arc(cx,cy,Math.min(1,lightR(it,IN.W))*Rf,0,TAU); ctx.fill(); }
  /* spherical depth: the face darkens toward its rim, like a lens */
  ctx.globalCompositeOperation='source-over';
  { const vg=ctx.createRadialGradient(cx,cy,Rf*0.55,cx,cy,Rf); vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(0,0,0,0.42)');
   ctx.fillStyle=vg; ctx.fillRect(cx-Rf,cy-Rf,Rf*2,Rf*2); }
  ctx.restore();

  lx.globalCompositeOperation='source-over'; lx.clearRect(0,0,w,h); lx.globalCompositeOperation='lighter';

  /* ---- seven seat rings ---- */
  if(DP.log) DP.log.push('data');
  const ringBase=[];
  for(let i=0;i<7;i++){
   const ba=clamp((boot-i*0.09)/0.5,0,1);
   const base=R*((i+1.6)/8)*(1+wobK*Math.sin(t*1.05-i*0.85));
   ringBase.push(base); if(ba<=0) continue;
   const wave=RM?0:0.5+0.5*Math.sin(t*1.05-i*0.85);
   const pb=pulseAt(base);
   const r0=base+dispS(base)*R*0.035, rs=soft(ringS[i]);
   const path=new Path2D(), wd=wk?wk.ring(base/Rf):1, wg=wk?wk.glow(i,base/Rf):0;
   for(let q=0;q<=128;q++){ const th=q/128*TAU-PI/2; const rr=Math.min(r0+memb(i,th,base)+rs*dirMul(th),R*0.99); const x=cx+Math.cos(th)*rr, y=cy+Math.sin(th)*rr; q?path.lineTo(x,y):path.moveTo(x,y); }
   path.closePath();
   const col=mixc(rgb(SEATCOL[i]),[236,214,168],0.5*hiE);
   ctx.globalAlpha=1; ctx.lineWidth=1; ctx.strokeStyle=`rgba(${col.join(',')},${(0.12+0.07*wave+0.06*speakLvl+0.14*hiE+0.3*pb+0.24*actE*attR[i])*ba*wd+0.4*wg})`; ctx.stroke(path);
   const glow=(litSeats.has(i)?0.32*traceAlpha:0)+0.4*pb+0.12*hiE+0.3*actE*attR[i]+(RM?0:Math.min(0.25,Math.abs(ringV[i])/(R*0.25)))+wg;
   if(glow>0.01){ lx.globalAlpha=1; lx.strokeStyle=`rgba(${col.join(',')},${Math.min(1,glow*ba)})`; lx.lineWidth=1.4; lx.stroke(path); }
  }

  /* ---- the beat, drawn: felt more than seen in the ordinary state ---- */
  for(let k=pulses.length-1;k>=0;k--){ const p=pulses[k]; if(now<p.t0) continue; const age=Math.max(0,(now-p.t0)/1000); const x=age/PT;
   if(x>=1){ pulses.splice(k,1); continue; }
   const wr=Math.max(0,Math.min(pulseR(p),R*1.12)); const env=p.amp*Math.pow(1-x,1.3);
   const col=mixc([236,220,190],[240,206,140],hiE);
   const wpath=new Path2D();
   for(let q=0;q<=96;q++){ const th=q/96*TAU; const rr=wr*(1+(RM?0:0.004*Math.sin(3*th+t*0.31+k)+0.0025*Math.sin(5*th-t*0.47+2*k))); const x2=cx+Math.cos(th)*rr, y2=cy+Math.sin(th)*rr; q?wpath.lineTo(x2,y2):wpath.moveTo(x2,y2); }
   wpath.closePath();
   [[7,0.035+0.05*hiE],[1.3,0.10+0.18*hiE]].forEach(([lw,al])=>{ lx.globalAlpha=1;
    let st=`rgba(${col.join(',')},${al*env})`;
    if(!RM && lx.createConicGradient){ const g=lx.createConicGradient(0,cx,cy); for(let q=0;q<=16;q++){ const th=q/16*TAU; g.addColorStop(q/16,`rgba(${col.join(',')},${clamp(al*env*(0.75+0.25*Math.sin(2*th+p.seed))*1.15,0,1)})`); } st=g; }
    lx.strokeStyle=st; lx.lineWidth=lw*Math.max(U,0.4); lx.stroke(wpath); });
   /* the beat is handed outward ring by ring: as it crosses a seat, two of its addresses fire into the next seat */
   while(p.crossed<6 && ringBase[p.crossed+1]!==undefined && wr>=ringBase[p.crossed+1]){
    p.crossed++; const r=p.crossed; if(r>=6||p.amp<0.3||!ringList[r].length||!ringList[r+1].length) continue;
    const n=Math.round(2+3*hiE)*(p.dub?0:1)+(p.dub?1:0);
    for(let s=0;s<n;s++){ const A=ringList[r][Math.floor(rnd()*ringList[r].length)]; sparks.push({A,r,t0:now+s*70+rnd()*60,dur:0.3+0.4*rnd(),cv:(0.08+0.22*rnd())*(rnd()<.5?-1:1),amp:p.amp}); }
   }
   if(!p.rim && wr>=R*1.06){ p.rim=true; if(!p.dub){ rimE=Math.max(rimE,p.amp*(0.45+0.55*hiE)); if(!RM) rimWaves.push({t0:now,amp:p.amp}); } }
  }

  /* ---- rim: 21 law ticks, clockwise in answer.order() (gap c, above: no story names one law) ---- */
  const ta=clamp((boot-0.5)/0.6,0,1);
  const toA=TOUCH?(pn-TOUCH.t0)/1000:9; if(toA>1.4) TOUCH=null;
  const anTicks=AN.law.size?anOrder():null;
  /* A RED LIGHT, 26 December: a law they put low stands red in its own place
     on the rim (lightsShown, ui/questui.js). Still, the same length as every
     tenth mark, and the circle does not move. Read twice a second, not a frame */
  if(now-redAt>500||now<redAt){redAt=now; redNames=typeof lightsShown==='function'?lightsShown():[];
   if(redNames.length&&!redOrder)redOrder=anOrder();}
  for(let i=0;i<21;i++){
   const ang=(i/21)*TAU-PI/2; const major=i%3===0;
   const scan=RM?0:Math.pow(Math.max(0,Math.cos(ang+PI/2-t*0.42)),24);
   /* at high coherence every law reads full; each beat then travels round the rim from the top, down both
      sides 45ms a tick, and closes at the bottom about 450ms later. Each tick shimmers on its own clock. */
   const dI=Math.min(i,21-i); let rw=0;
   for(const q of rimWaves){ const ag=(now-q.t0)/1000-dI*0.045; if(ag>0) rw=Math.max(rw,q.amp*(ag<0.05?ag/0.05:Math.exp(-(ag-0.05)/0.42))); }
   const twk=RM?0:0.08*Math.sin(t*(0.7+0.05*i)+i*2.1);
   /* the wake lights the marks one after another from the top, and a first touch the side it came from */
   const tk=ta*(wk?wk.tick(i):1), sp=wk&&wk.spark?wk.spark(i):0;
   const tch=toA<1.4?0.95*clamp((toA-0.12)/0.16,0,1)*Math.exp(-Math.max(0,toA-0.28)/0.34)*(TOUCH.a===null?0.7:Math.pow(Math.max(0,Math.cos(ang-TOUCH.a)),2)):0;
   const e=clamp(Math.max((scan*(0.55*(1-hiE)+0.25*hiE)+twk*(0.4+0.6*hiE))*(wk?tk:1),hiE*(0.55+0.45*rw),0.6*rw,sp,tch),0,1);
   const r0=R*(major?0.99:1.005)-e*R*0.012, r1=R*1.045+e*R*0.008;
   const c0=Math.cos(ang), s0=Math.sin(ang);
   ctx.globalAlpha=1; ctx.beginPath(); ctx.moveTo(cx+c0*r0,cy+s0*r0); ctx.lineTo(cx+c0*r1,cy+s0*r1);
   ctx.strokeStyle=`rgba(216,213,204,${(major?0.42:0.2)*tk})`; ctx.lineWidth=major?1.3:0.8; ctx.stroke();
   if(redNames.length&&redNames.indexOf(redOrder[i])>=0){ ctx.beginPath(); ctx.moveTo(cx+c0*R*0.985,cy+s0*R*0.985); ctx.lineTo(cx+c0*R*1.045,cy+s0*R*1.045); ctx.strokeStyle=`rgba(${RED_INK},${0.95*tk})`; ctx.lineWidth=Math.max(2,2.6*U); ctx.stroke(); }
   if(e>0.02){ lx.globalAlpha=1; lx.beginPath(); lx.moveTo(cx+c0*r0,cy+s0*r0); lx.lineTo(cx+c0*r1,cy+s0*r1); lx.strokeStyle=`rgba(255,226,170,${e*0.9})`; lx.lineWidth=2; lx.stroke(); blit(lx,HOT,cx+c0*r1,cy+s0*r1,(14*e+5)*Math.max(U,0.4),e*0.6); }
   if(anTicks) anMark(anTicks[i],cx,cy,c0,s0,R,U,t,pn);
  }
  /* the four field anchors, two above the body and two below */
  const tb=ta*(wk?wk.tick(0):1);
  [-6,6].forEach(off=>{[0,180].forEach(bs=>{
   const ang=(bs+off)*PI/180-PI/2; const pulseA=RM?0.5:0.5+0.2*Math.sin(t*0.8+bs)+0.3*rimE;
   const r0=R*1.13, r1=R*1.17, c0=Math.cos(ang), s0=Math.sin(ang);
   ctx.globalAlpha=1; ctx.beginPath(); ctx.moveTo(cx+c0*r0,cy+s0*r0); ctx.lineTo(cx+c0*r1,cy+s0*r1); ctx.strokeStyle=`rgba(216,213,204,${Math.min(1,pulseA)*tb})`; ctx.lineWidth=1.4; ctx.stroke();
   blit(lx,HOT,cx+c0*r1,cy+s0*r1,9*Math.max(U,0.4),0.25*tb*pulseA);
  });});

  /* ---- gold CQ arc, at the reading's own figure. None while unread. ---- */
  /* asleep the arc is at its true length and only dim (aw): it never counts up */
  const cqFrac=CQ==null?0:cqv/100*easeOut((boot-0.8)/1.2), aw=wk?wk.arc:1;
  if(cqFrac>0.001){
   const Rc=R*1.09, a0=-PI/2, a1=a0+cqFrac*TAU;
   [[6,0.12+0.1*hiE],[3,0.35],[1.5,0.95]].forEach(([lw,al])=>{ lx.globalAlpha=1; lx.beginPath(); lx.arc(cx,cy,Rc,a0,a1); lx.strokeStyle=`rgba(214,178,112,${aw*Math.min(1,al*(0.85+0.15*breath+0.25*speakLvl+0.4*rimE*hiE))})`; lx.lineWidth=lw*Math.max(U,0.4); lx.lineCap='round'; lx.stroke(); });
   lx.lineCap='butt';
   const hx=cx+Math.cos(a1)*Rc, hy=cy+Math.sin(a1)*Rc;
   const gl=(0.55+0.25*(RM?0:Math.sin(t*1.6)))*aw;
   blit(lx,GOLDH,hx,hy,34*U,gl); blit(lx,HOT,hx,hy,Math.max(4,9*U),gl);
   lx.globalAlpha=0.22*gl; lx.drawImage(STREAK,hx-50*U,hy-2.5*U,100*U,5*U);
  }

  /* ---- positions ---- */
  const P={}; addrs.forEach(a=>{ const q=pos(a); P[a.i]=q; a.lx=q.x; a.ly=q.y; a.la=q.ang; });
  const anLit=anInner(P,ringBase,cx,cy,U,t,pn);

  /* ---- high coherence lattice: each address bound to its nearest neighbour one seat out ---- */
  if(hiE>0.01){
   lx.globalAlpha=1; lx.lineWidth=0.9;
   for(let r=0;r<6;r++){ for(const a of ringList[r]){ const pa=P[a.i]; let best=null,bd=9;
     for(const b of ringList[r+1]){ let d=Math.abs(((P[b.i].ang-pa.ang)%TAU+TAU+PI)%TAU-PI); if(d<bd){bd=d;best=b;} }
     if(!best) continue;
     const pb=P[best.i]; const mid=(pa.rr+pb.rr)/2; const e=0.13+0.5*pulseAt(mid,0,pa.ang)+(RM?0:0.07*Math.max(0,Math.sin(t*1.1-mid/R*9+a.i*0.7)));
     lx.beginPath(); lx.moveTo(pa.x,pa.y); lx.lineTo(pb.x,pb.y); lx.strokeStyle=`rgba(236,206,148,${hiE*Math.min(0.7,e)*(1-0.75*readE)})`; lx.stroke(); } }
  }

  /* ---- relay sparks: the beat passed from one seat to the next ---- */
  for(let k=sparks.length-1;k>=0;k--){ const s=sparks[k]; if(now<s.t0) continue; const age=Math.max(0,(now-s.t0)/1000);
   const pa=P[s.A.i]; if(!pa){ sparks.splice(k,1); continue; }
   if(!s.B){ let best=null,bd=9; for(const b of ringList[s.r+1]){ let d=Math.abs(((P[b.i].ang-pa.ang)%TAU+TAU+PI)%TAU-PI); if(d<bd){bd=d;best=b;} } s.B=best; }
   if(!s.B||!P[s.B.i]){ sparks.splice(k,1); continue; }
   if(age>s.dur){ flares[s.B.i]={t0:pn,s:0.45*s.amp}; sparks.splice(k,1); continue; }
   const p0=pa, p1=P[s.B.i]; const u=easeInOut(age/s.dur);
   const mx=(p0.x+p1.x)/2, my=(p0.y+p1.y)/2, nx=-(p1.y-p0.y)*s.cv, ny=(p1.x-p0.x)*s.cv;
   const c={x:mx+nx,y:my+ny};
   const colI=mix(s.r,s.r+1,u)>s.r+0.5?s.r+1:s.r;
   const env=Math.sin(PI*clamp(age/s.dur,0,1));
   for(let q=5;q>=0;q--){ const uu=clamp(u-q*0.04,0,1), m=1-uu; const x=m*m*p0.x+2*m*uu*c.x+uu*uu*p1.x, y=m*m*p0.y+2*m*uu*c.y+uu*uu*p1.y; const fall=1-q/6;
    blit(lx,q?HALO[colI]:HOT,x,y,(q?(5+9*fall):6+3*hiE)*Math.max(U,0.4),(q?0.16*fall:0.55)*env*(0.7+0.5*hiE)); }
  }

  /* ---- the saboteur trace: brighter, faster, riding on top of the beat ---- */
  const MU=Math.max(U,0.4);
  function bz(p0,c,p1,u){ const m=1-u; return {x:m*m*p0.x+2*m*u*c.x+u*u*p1.x, y:m*m*p0.y+2*m*u*c.y+u*u*p1.y}; }
  function comet(pa,c,pb,u,col,amp){
   for(let s=9;s>=0;s--){ const uu=clamp(u-s*0.018,0,1); const q=bz(pa,c,pb,uu); const fall=1-s/10;
    blit(lx,HALO[col],q.x,q.y,(8+12*fall)*amp*MU,0.17*fall*amp*traceAlpha); }
   const q=bz(pa,c,pb,u); blit(lx,HOT,q.x,q.y,11*amp*MU,0.9*traceAlpha); blit(lx,HALO[col],q.x,q.y,32*amp*MU,0.34*traceAlpha);
  }
  const pairs=[];
  for(let i=0;i<lit.length;i++) for(let j=i+1;j<lit.length;j++) pairs.push([lit[i],lit[j]]);
  function ctrl(p0,p1){ return {x:(p0.x+p1.x)/2+(cx-(p0.x+p1.x)/2)*0.22, y:(p0.y+p1.y)/2+(cy-(p0.y+p1.y)/2)*0.22}; }
  if(traceAlpha>0.01 && pairs.length){
   pairs.forEach(([A,Bn],k)=>{
    const p0=P[A.i], p1=P[Bn.i]; const c=ctrl(p0,p1);
    const rev=RM?1:easeOut((cyclePos-150-k*90)/520); const end=cyclePos>SAB_HOLD?1-easeInOut((cyclePos-SAB_HOLD)/SAB_FADE):1;
    if(rev<=0) return;
    const [r,g,b]=rgb(SEATCOL[A.ring]);
    [[5,0.08],[1.3,0.5]].forEach(([lw,al])=>{ lx.globalAlpha=1; lx.beginPath(); for(let s=0;s<=40;s++){ const q=bz(p0,c,p1,s/40*rev); s?lx.lineTo(q.x,q.y):lx.moveTo(q.x,q.y);} lx.strokeStyle=`rgba(${Math.min(255,r+70)},${Math.min(255,g+60)},${Math.min(255,b+50)},${al*fadeIn*end*(1-readE)})`; lx.lineWidth=lw*MU; lx.stroke(); });
    if(rev<0.98||RM) return;
    for(let m=0;m<3;m++){
     const ph=(now-sabStart)/1000*0.75+k*0.21+m/3; const cyc=Math.floor(ph), f=ph-cyc; const dir=cyc%2;
     const u=easeInOut(f); const key=k+':'+m;
     if(lastCyc[key]!==undefined && cyc>lastCyc[key] && traceAlpha>0.4) flares[(dir?A:Bn).i]={t0:pn,s:1};
     lastCyc[key]=cyc;
     dir?comet(p1,c,p0,u,Bn.ring,1):comet(p0,c,p1,u,A.ring,1);
    }
   });
  } else if(traceAlpha>0.01 && lit.length===1){
   const A=lit[0], pA=P[A.i];
   for(let m=0;m<3;m++){
    const ph=(now-sabStart)/1000*0.55+m/3; const cyc=Math.floor(ph), f=ph-cyc; const key='s'+m;
    if(lastCyc[key]!==undefined && cyc>lastCyc[key] && traceAlpha>0.4) flares[A.i]={t0:pn,s:1};
    lastCyc[key]=cyc; if(RM) break;
    const u=easeInOut(f);
    for(let s=9;s>=0;s--){ const an=pA.ang+TAU*clamp(u-s*0.012,0,1); const fall=1-s/10; blit(lx,HALO[A.ring],cx+Math.cos(an)*pA.rr,cy+Math.sin(an)*pA.rr,(10+18*fall)*MU,0.22*fall*traceAlpha); }
    const an=pA.ang+TAU*u; const qx=cx+Math.cos(an)*pA.rr, qy=cy+Math.sin(an)*pA.rr;
    blit(lx,HOT,qx,qy,13*MU,0.9*traceAlpha); blit(lx,HALO[A.ring],qx,qy,44*MU,0.5*traceAlpha);
   }
  }

  /* ---- the centre: not an eye, a held breath that releases on every beat ----
     a raw hit is anticipated: the centre contracts to 0.85 over 80ms on the ease in curve, then throws the bolt */
  let hpre=0, hrel=0;
  if(!RM) for(const f of rawFx){ const ag=(pn-f.t0)/1000; if(ag<0.08) hpre=Math.max(hpre,EIN(ag/0.08)); else if(ag<0.5) hrel=Math.max(hrel,Math.exp(-(ag-0.08)/0.1)); }
  {
   /* THE CENTRE STANDS INSIDE THE RED RING, 1 January. His words: "the circle is on top of the red chakras ... it
      just looks like a bug. I want it to be slightly smaller than the chakras." The root's ring is at 0.2 R and
      this outline stood at 0.209 and breathed past it. 0.084 puts it at 0.16, and the cap below holds it there
      when a beat or a hit swells it. Was 0.11. */
   let cs=R*0.084*(1-0.16*pre)*(1+0.45*beatE)*(1+0.1*hiE)*(1-0.15*hpre)*(1+0.3*hrel)*(1+0.12*brG);
   let ca=(0.32+0.1*breath*(RM?0:1))*(1-0.35*pre)+0.55*beatE+0.25*hiE+0.1*brG+0.22*actE*attC;
   /* the breath leaves from the centre: it swells first, the rings follow */
   cs*=1+0.14*actE*attC;
   /* THE FIRST THING IN THE DARK, the wake's: the flower folded to one warm
      point, which swells, then coils, drawing in by a third, and opens on the
      first note with a flash that falls away. */
   if(wk){ cs*=wk.core*(1+0.35*wk.flash); ca=Math.max(ca*mix(0.4,1,clamp(wk.flower,0,1)),wk.point||0)+0.6*wk.flash; }
   const ox=cx+DP.fx, oy=cy+DP.fy;
   blit(lx,WARM,ox,oy,cs*2.6,ca*0.55);
   blit(lx,HOT,ox,oy,cs*0.3,Math.min(1,ca*0.8+0.5*hrel));
   /* THE CENTRE AS THE SEVEN SEATS IN ONE, the approved CQ comp's core (rule 284): a seed of life, seven
      circles of the seats' own seven colours (SEATCOL, the colours on every ring here) set round the
      centre, each as far from it as it is wide, turning once in 52 seconds and breathing with the face,
      and the one ring at twice that radius that holds them. Fixed geometry, no figure in it: the reading
      is the arc and the rings, not this. Asleep it is folded to nothing, and the first note opens it. */
   { const fo=wk?Math.max(0,wk.flower):1, pr=Math.min(cs*0.95*(1+0.06*breath),R*0.088)*fo, rot=(RM?0:VX.rot)-(1-fo)*0.6, ke=Math.min(1,fo); COREPR=pr; COREROT=rot; lx.lineWidth=Math.max(0.9,1.2*U);
     for(let k=0;k<7;k++){ const a=rot+k*TAU/7, px=ox+Math.cos(a)*pr, py=oy+Math.sin(a)*pr, q=rgb(SEATCOL[k]);
       lx.globalAlpha=1; lx.beginPath(); lx.arc(px,py,pr,0,TAU); lx.strokeStyle=`rgba(${q[0]},${q[1]},${q[2]},${(0.42+0.2*breath+0.3*hrel)*ke})`; lx.stroke();
       blit(lx,HOT,ox+Math.cos(a)*pr*2,oy+Math.sin(a)*pr*2,cs*0.16,(0.5+0.3*breath)*ke); }
     lx.globalAlpha=1; lx.beginPath(); lx.arc(ox,oy,pr*2,0,TAU); lx.strokeStyle=`rgba(240,218,170,${(0.3+0.15*breath)*ke})`; lx.stroke(); }
   /* harmonic radiance: concentric rings born at the centre, the same mark Uni earns at 92 */
   if(hiE>0.01){
    lx.lineWidth=1;
    for(let k=0;k<6;k++){ const f=((k/6)+(RM?0:t*0.22))%1; const rr=Math.max(0,R*0.15*f); lx.globalAlpha=1;
     lx.beginPath(); lx.arc(cx,cy,rr,0,TAU); lx.strokeStyle=`rgba(240,210,150,${hiE*0.55*(1-f)*(0.6+0.4*Math.sin(PI*f))})`; lx.stroke(); }
   }
  }

  /* ---- the addresses ---- */
  if(!RM && boot>2.2 && !INT && GW.tot>0 && rnd()<1-Math.exp(-0.35*dt)){ const u=rnd()*GW.tot; let k=0; while(k<GW.length-1&&GW[k]<u) k++; const g=addrs[k]; if(g&&(!flares[g.i]||pn-flares[g.i].t0>900)) flares[g.i]={t0:pn,s:0.3}; }
  const inv=new Set(); for(const k in resFx) resFx[k].addrs.forEach(i=>inv.add(i)); for(const k in RD.seats) RD.seats[k].addrs.forEach(i=>inv.add(i));
  const anyRead=readE>0.01||Object.keys(resFx).length>0;
  const span=SQ.hi-SQ.lo;
  addrs.forEach(a=>{
   const p=P[a.i]; const ba=clamp((boot-0.2-a.ring*0.09)/0.45,0,1); if(ba<=0) return;
   /* A STAR AS THE LIGHT PASSES IT: a quarter of its light until then, a white
      flash with a small glint, and it cools to its seat's colour */
   let sA=1, sF=0, sC=0;
   if(wk){ const f=a.rf*0.8, ig=wk.lit(f), q=1-wk.k; sA=wk.ring(f);
    if(ig>=0&&ig<9){ sF=0.8*Math.exp(-ig/0.14)*q; sC=(Math.exp(-ig/0.5)+(wk.bright?0.3*wk.bright(a.ring):0))*q; } sC+=0.3*wk.br; }
   const isLit=lit.includes(a);
   let dim=lit.length?(isLit?1:1-0.35*traceAlpha):1;
   /* the rest stay readable while a pattern runs */
   if(anyRead&&!inv.has(a.i)) dim*=1-0.42*readE;
   /* 0 at the lightest real charge in this reading, 1 at the heaviest; a
      reading where every address carries the same charge has no heaviest */
   const charge=span>1e-6?(a.sq-SQ.lo)/span:0;
   const baseR=(1.4+Math.sqrt(Math.max(0,a.sq)/10)*5.2)*U;
   /* luminance: the shared breath plus a twinkle of its own, so no two dots are ever in step */
   const lum=RM?0.85:0.68+0.2*(0.5+0.5*Math.sin(t*TAU/5.6-a.ring*0.55+a.i*0.37))+0.12*(1-0.25*hiE)*Math.sin(t*a.tw+a.pt);
   const fr=flares[a.i]; const fl=fr?Math.max(0,(pn-fr.t0)/1000):9;
   const fE=fl<1.2?0.75*(fr?fr.s:0)*Math.exp(-fl/0.2):0;
   const pb=Math.min(1.2,pulseAt(p.rr,0,p.ang));
   const wv=dispS(p.rr);
   /* a lit mark holds near 1.35, but on its own clock, so none of them are in step */
   const hold=(isLit&&!RM)?0.04*Math.sin(t*1.7+a.i)*clamp((cyclePos-560)/300,0,1)*fadeOut:0;
   /* the breath, see lisOn: deeper on a heavier address, and a kick a word while she speaks */
   const ab=actE*attR[a.ring]*(0.45+0.55*charge), an=anLit[a.i]||0;
   const sc=(isLit?lsc+hold:1)*(1+0.9*fE)*(1+0.5*wv)*(1+0.3*pb)*(1+0.6*ab+wordK)*(1+0.35*an);
   /* the raw charge lands with mass: 1.5 across by 0.7 along the radius, recovering on the overshoot curve */
   let sR=1, sT=1; const sq0=squash[a.i];
   if(sq0!==undefined){ const ps=(pn-sq0)/180; if(ps>=1||RM) delete squash[a.i]; else if(ps>=0){ const k=OVS(ps); sR=mix(0.7,1,k); sT=mix(1.5,1,k); } }
   /* the dot floor, the mockup's: 108 dots that cannot be seen are not 108 */
   const rr=Math.max(0.6,baseR*sc*ba)*(1+0.9*sF);
   a.br=rr;
   const A=dim*ba*sA;
   const col=a.ring;
   const haloA=(0.28+0.22*charge)*lum*A*(isLit?1.2:1)+0.25*wv*A+0.3*pb*A+0.35*sF*A+(0.4*ab+0.1*actE+0.3*an)*A, hotA=(0.25+0.5*charge*lum+(isLit?0.25*traceAlpha:0)+0.8*fE+0.45*pb+0.15*hiE+1.4*sF+0.6*sC+0.6*ab+0.12*actE+1.2*wordK+0.35*an)*A;
   if(sF>0.04){ const gl=(3+11*sF)*Math.max(U,0.4); lx.globalAlpha=1; lx.lineWidth=1;
    lx.strokeStyle=`rgba(255,246,230,${Math.min(1,0.9*sF*A)})`;
    lx.beginPath(); lx.moveTo(p.x-gl,p.y); lx.lineTo(p.x+gl,p.y); lx.moveTo(p.x,p.y-gl); lx.lineTo(p.x,p.y+gl); lx.stroke(); }
   if(sR!==1||sT!==1){
    blitT(lx,HALO[col],p.x,p.y,rr*(6+charge*5)*(isLit?1.25:1),haloA,p.ang,sR,sT);
    blitT(lx,CORE[col],p.x,p.y,rr*2.6,(0.78+0.22*lum)*A,p.ang,sR,sT);
    blitT(lx,HOT,p.x,p.y,rr*(1.1+0.6*charge),hotA,p.ang,sR,sT);
   } else {
    blit(lx,HALO[col],p.x,p.y,rr*(6+charge*5)*(isLit?1.25:1),haloA);
    blit(lx,CORE[col],p.x,p.y,rr*2.6,(0.78+0.22*lum)*A);
    blit(lx,HOT,p.x,p.y,rr*(1.1+0.6*charge),hotA);
   }
   if(charge>0.9||fE>0.05){ const s=(charge>0.9?0.3*lum:0)+0.8*fE; lx.globalAlpha=clamp(s,0,1)*A*0.6; const sw=Math.min(rr*(9+12*fE),R*0.25); lx.drawImage(STREAK,p.x-sw/2,p.y-rr*0.32,sw,rr*0.64); }
   /* a hollow ring means a resolved reading while one is shown, so flares drop theirs */
   if(fE>0.01 && fl<0.55 && !anyRead){ const rad=Math.max(0,rr*1.6+easeOut(fl/0.55)*30*MU*fr.s); lx.globalAlpha=1; const [r,g,b]=rgb(a.col);
    lx.beginPath(); lx.arc(p.x,p.y,rad,0,TAU); lx.strokeStyle=`rgba(${Math.min(255,r+80)},${Math.min(255,g+80)},${Math.min(255,b+80)},${0.55*(1-fl/0.55)})`; lx.lineWidth=1.3; lx.stroke(); }
  });
  for(const k in flares){ if(Math.max(0,(pn-flares[k].t0)/1000)>1.5) delete flares[k]; }

  /* ======== the two layers of the reading ========
     LOWER: a raw hit. Fast, sharp, jagged, white hot, gone in about half a second. */
  for(let k=rawFx.length-1;k>=0;k--){ const f=rawFx[k]; const age0=Math.max(0,(pn-f.t0)/1000); if(age0>0.70){ rawFx.splice(k,1); continue; }
   /* the anticipation is drawn by the centre */
   const ANT=RM?0:0.08; if(age0<ANT) continue;
   const age=age0-ANT;
   const env=Math.pow(1-clamp(age/0.62,0,1),2); const [r,g,b]=rgb(SEATCOL[f.ring]); const u=RM?1:clamp(age/0.08,0,1);
   if(u>=1&&!f.landed){ f.landed=true; if(!RM) f.addrs.forEach(i=>squash[i]=pn); }
   if(f.addrs.length){
    f.addrs.forEach((i,ai)=>{ const p=P[i]; if(!p) return; const ex=cx+(p.x-cx)*u, ey=cy+(p.y-cy)*u;
     const dx=ex-cx, dy=ey-cy, dl=Math.hypot(dx,dy)||1, jj=f.jit[ai]||[0,0];
     const j1=(RM?0:jj[0])*R*0.04, j2=(RM?0:jj[1])*R*0.03;
     const k1x=cx+dx*0.36-dy/dl*j1, k1y=cy+dy*0.36+dx/dl*j1, k2x=cx+dx*0.7-dy/dl*j2, k2y=cy+dy*0.7+dx/dl*j2;
     [[3.2,`rgba(${r},${g},${b},${0.32*env})`],[1,`rgba(255,246,230,${0.95*env})`]].forEach(([lw,st])=>{ lx.globalAlpha=1; lx.beginPath(); lx.moveTo(cx,cy); lx.lineTo(k1x,k1y); lx.lineTo(k2x,k2y); lx.lineTo(ex,ey); lx.strokeStyle=st; lx.lineWidth=lw*Math.max(U,0.4); lx.stroke(); });
     if(u>=1){ const L2=U*(5+16*Math.exp(-age/0.09)); lx.globalAlpha=1; lx.strokeStyle=`rgba(255,248,236,${env})`; lx.lineWidth=1.1; lx.beginPath();
      lx.moveTo(p.x-L2,p.y); lx.lineTo(p.x+L2,p.y); lx.moveTo(p.x,p.y-L2); lx.lineTo(p.x,p.y+L2); lx.stroke(); blit(lx,HOT,p.x,p.y,12*MU,env); }
    });
   } else { // the seat is known and no address carries the feeling: the whole ring takes the hit
    const rr=ringBase[f.ring], tk=6*MU; lx.globalAlpha=1; lx.beginPath(); lx.arc(cx,cy,rr,0,TAU); lx.strokeStyle=`rgba(255,246,230,${0.85*env})`; lx.lineWidth=1.6; lx.stroke();
    lx.strokeStyle=`rgba(${r},${g},${b},${0.3*env})`; lx.lineWidth=5*MU; lx.stroke();
    lx.beginPath(); for(let q=0;q<24;q++){ const an=q/24*TAU+rotA[f.ring], c0=Math.cos(an), s0=Math.sin(an); lx.moveTo(cx+c0*(rr-tk),cy+s0*(rr-tk)); lx.lineTo(cx+c0*(rr+tk),cy+s0*(rr+tk)); }
    lx.strokeStyle=`rgba(255,246,230,${0.8*env})`; lx.lineWidth=1; lx.stroke();
    const n0=cx+Math.cos(-PI/2+rotA[f.ring])*rr*u, n1=cy+Math.sin(-PI/2+rotA[f.ring])*rr*u;
    lx.beginPath(); lx.moveTo(cx,cy); lx.lineTo(n0,n1); lx.strokeStyle=`rgba(255,246,230,${0.9*env})`; lx.lineWidth=1; lx.stroke();
   }
  }
  /* held but not yet weighed: the hit addresses flicker, a charge waiting for its seat to decide */
  for(const k in RD.seats){ const st=RD.seats[k]; if(st.resolved) continue;
   st.addrs.forEach(i=>{ const p=P[i]; if(!p) return; const fl=RM?0.5:0.35+0.45*rnd(); const L2=Math.max(3,U*4.5); lx.globalAlpha=1; lx.strokeStyle=`rgba(255,244,226,${fl*0.7})`; lx.lineWidth=1;
    lx.beginPath(); lx.moveTo(p.x-L2,p.y); lx.lineTo(p.x+L2,p.y); lx.moveTo(p.x,p.y-L2); lx.lineTo(p.x,p.y+L2); lx.stroke(); }); }
  /* HIGHER: the resolution. Slow, smooth, in order: the hits are gathered one after another into one point,
     the seat ring is drawn closed around it, and a hollow ring marks the reading. It then holds, steady.
     The point sits on the seat's own ring at the mean angle of the addresses it gathers, read off where
     they are this frame, so the reading turns with its ring. */
  const labels=[];
  const dashK=SQ.mean>0?1/SQ.mean:0;
  for(const k in resFx){ const f=resFx[k]; const ring=f.ring; const a=RM?9:Math.max(0,(pn-f.t0)/1000);
   const rel=f.rel?1-easeInOut((pn-f.rel)/2200):1; if(rel<=0){ delete resFx[k]; continue; }
   const ad=f.addrs.filter(i=>P[i]); if(!ad.length) continue;
   const rr=ringBase[ring]; const [r,g,b]=mixc(rgb(SEATCOL[ring]),[240,214,160],0.35);
   let sx=0,sy=0; ad.forEach(i=>{sx+=Math.cos(P[i].ang);sy+=Math.sin(P[i].ang);}); const na=Math.atan2(sy,sx);
   const nx=cx+Math.cos(na)*rr, ny=cy+Math.sin(na)*rr;
   const ord=ad.slice().sort((x,y)=>{ const d=i=>((P[i].ang-na)%TAU+TAU+PI)%TAU-PI; return d(x)-d(y); });
   ord.forEach((i,q)=>{ const p=P[i]; const u=easeInOut((a-0.12-q*0.16)/0.95); if(u<=0) return;
    const c={x:(p.x+nx)/2+(cx-(p.x+nx)/2)*0.28, y:(p.y+ny)/2+(cy-(p.y+ny)/2)*0.28};
    const settled=u>=1; const al=settled?0.34+0.08*(RM?0:Math.sin(t*0.9+q+ring*1.1)):0.75;
    /* once settled the line carries current: dashes run toward the reading, faster for a heavier hit */
    const passes=settled?[[4,0.12,0],[1.1,al*0.35,0],[1.4,al*1.5,1]]:[[4,0.12,0],[1.1,al,0]];
    passes.forEach(([lw,am,dash])=>{ lx.globalAlpha=1; lx.beginPath(); for(let s2=0;s2<=30;s2++){ const v=s2/30*u, m=1-v; const x=m*m*p.x+2*m*v*c.x+v*v*nx, y=m*m*p.y+2*m*v*c.y+v*v*ny; s2?lx.lineTo(x,y):lx.moveTo(x,y); }
     if(dash){ lx.setLineDash([2*MU,9*MU]); lx.lineDashOffset=RM?0:-(t*18*MU*(byI[i].sq*dashK)); lx.lineCap='round'; }
     lx.strokeStyle=`rgba(${r},${g},${b},${Math.min(1,am)*rel})`; lx.lineWidth=lw*(lw>2?MU:1); lx.stroke(); if(dash){ lx.setLineDash([]); lx.lineDashOffset=0; lx.lineCap='butt'; } });
    if(!settled){ const m=1-u; const bx=m*m*p.x+2*m*u*c.x+u*u*nx, by=m*m*p.y+2*m*u*c.y+u*u*ny; blit(lx,GOLDH,bx,by,30*MU,0.55*rel); blit(lx,WARM,bx,by,10*MU,0.5*rel); }
    blit(lx,WARM,p.x,p.y,U*16,0.42*rel);
   });
   const gStart=0.12+Math.max(0,ord.length-1)*0.16+0.6;
   const sw=easeInOut((a-gStart)/1.25);
   if(sw>0){ [[7,0.1],[2.2,0.62]].forEach(([lw,am])=>{ lx.globalAlpha=1; lx.beginPath(); lx.arc(cx,cy,rr,na,na+sw*TAU); lx.strokeStyle=`rgba(${r},${g},${b},${am*rel*(sw>=1?0.9+0.1*(RM?0:Math.sin(t*0.8+ring*1.1)):1)})`; lx.lineWidth=lw*MU; lx.lineCap='round'; lx.stroke(); });
    lx.lineCap='butt';
    if(sw<1){ const ha=na+sw*TAU; blit(lx,GOLDH,cx+Math.cos(ha)*rr,cy+Math.sin(ha)*rr,26*MU,0.5*rel); } }
   /* the node ring lands on an overshoot: up to 1.18 and settled in 260ms */
   const nd=RM?1:backOut((a-gStart+0.2)/0.26,2.4)*((a-gStart+0.2)>0?1:0);
   if(nd>0){ const ns=Math.max(2.5,U*7.5)*nd; lx.globalAlpha=1; lx.beginPath(); lx.arc(nx,ny,ns,0,TAU); lx.strokeStyle=`rgba(240,218,170,${0.95*rel})`; lx.lineWidth=1.5; lx.stroke(); blit(lx,GOLDH,nx,ny,ns*6,0.32*rel);
    const em=(a-gStart-0.3); if(!RM&&em>0&&em<1.6){ const e2=easeOut(em/1.6); lx.beginPath(); lx.arc(nx,ny,ns+e2*R*0.12,0,TAU); lx.strokeStyle=`rgba(240,218,170,${0.5*(1-e2)*rel})`; lx.lineWidth=1; lx.stroke(); }
    if(f.ping&&!RM){ const pa=(pn-f.ping)/1000; if(pa<1.4){ const e3=easeOut(pa/1.4); lx.beginPath(); lx.arc(nx,ny,ns+e3*R*0.16,0,TAU); lx.strokeStyle=`rgba(244,226,182,${0.7*(1-e3)*rel})`; lx.lineWidth=1.3; lx.stroke(); blit(lx,GOLDH,nx,ny,60*MU,0.4*(1-e3)*rel); } }
   }
   /* the label fades in over 240ms while sliding 6px out along the radius; its seat bar grows 60ms later */
   const lp=RM?1:clamp((a-gStart-0.35)/0.24,0,1), la=lp*rel, bh=RM?1:easeOut((a-gStart-0.35-0.06)/0.18);
   if(la>0&&TX.res&&f.say) labels.push({x:nx,y:ny,na,txt:f.say,al:la,col:SEATCOL[ring],sl:6*(1-easeOut(lp)),bh});
  }

  /* ---- motes: the space between the rings carries slow current ---- */
  if(!RM){
   for(const m of MOTES){
    m.age+=dt; if(m.age>m.life){ spawnMote(m,false); continue; }
    const om=0.05/(0.35+m.rf)*(1+0.8*speakLvl);
    const psi=0.6*Math.sin(m.rf*9+t*0.2)*Math.cos(m.a*3-t*0.13);   // curl: the velocity turns with the field
    const pk=pulseAt(m.rf*R,0,m.a);
    m.vr+=pk*0.08*dt*4.5; m.vr*=Math.exp(-dt/0.8);                 // each beat kicks it out; the kick decays over 0.8s
    m.a+=dt*om*Math.cos(psi);
    m.rf+=dt*(om*(0.35+m.rf)*Math.sin(psi)*0.9+0.012*Math.sin(t*0.4+m.seed)*driftK+pk*0.08+m.vr+(m.r0-m.rf)*0.22);
    if(m.ox||m.oy||m.vx||m.vy){ m.vx+=(-18*m.ox-6*m.vx)*dt; m.vy+=(-18*m.oy-6*m.vy)*dt; m.ox+=m.vx*dt; m.oy+=m.vy*dt; if(Math.abs(m.ox)+Math.abs(m.oy)+Math.abs(m.vx)+Math.abs(m.vy)<0.02) m.ox=m.oy=m.vx=m.vy=0; }
    if(m.rf>1.1){ m.rf=0.2; m.r0=0.2; }
    const lf=m.age/m.life, env=Math.sin(PI*lf);
    const ring=clamp(Math.floor(m.rf*7),0,6);
    blit(lx,CORE[ring],cx+Math.cos(m.a)*m.rf*R+m.ox,cy+Math.sin(m.a)*m.rf*R+m.oy,m.s*4*U*(1+0.6*Math.min(1,pk)),(0.28+0.3*speakLvl+0.35*Math.min(1,pk))*env*clamp(boot/1.5,0,1)*air);
   }
  }

  /* ---- word wavefronts: faster and brighter than the beat ---- */
  for(let k=waves.length-1;k>=0;k--){ const wv=waves[k]; const age=Math.max(0,(now-wv.t0)/1000); if(age>1.1){ waves.splice(k,1); continue; }
   if(RM) continue;
   const wr=Math.max(0,R*1.12*easeOut(age/1.1)); const al=wv.amp*0.32*(1-age/1.1);
   lx.globalAlpha=1; lx.beginPath(); lx.arc(cx,cy,wr,0,TAU); lx.strokeStyle=`rgba(232,206,150,${al})`; lx.lineWidth=Math.max(0.5,(1+2.5*wv.amp*(1-age/1.1))*MU); lx.stroke(); }

  /* ---- click impulse ---- */
  if(clickP){ const age=Math.max(0,(pn-clickP.t0)/1000);
   if(age<1.4&&!RM){ const rr=Math.max(0,easeOut(age/1.4)*R*0.9); lx.globalAlpha=1; lx.beginPath(); lx.arc(clickP.x,clickP.y,rr,0,TAU); lx.strokeStyle=`rgba(255,240,215,${0.5*(1-age/1.4)})`; lx.lineWidth=1.5; lx.stroke(); } else clickP=null; }
  lx.globalAlpha=1;

  /* the wake's moving edge: thick on the note, thinning, in the note's own colour. Its glow goes under the
     bloom, faint; the line itself is laid after it, solid, so the colour is the seat's and not a white of it */
  const edge=wk&&wk.edge&&wk.edge.k>0?(lw=>({lw,r:Math.min(wk.edge.r*Rf,Rf-1-lw/2),c:wk.edge.c}))(Math.max(2,(1.6+8*wk.edge.w)*U)*wk.edge.k):null;
  const edgeLine=(c,al)=>{ if(!edge||!(edge.r>0)) return; c.globalAlpha=al; c.beginPath(); c.arc(cx,cy,edge.r,0,TAU); c.strokeStyle=edge.c; c.lineWidth=edge.lw; c.stroke(); c.globalAlpha=1; };
  edgeLine(lx,0.25);

  /* structure is held inside the face: mask the emissive layer to the circle */
  lx.setTransform(1,0,0,1,0,0); lx.globalCompositeOperation='destination-in'; lx.beginPath(); lx.arc(cx*DPR,cy*DPR,(Rf-1)*DPR,0,TAU); lx.fillStyle='#000'; lx.fill();
  lx.globalCompositeOperation='source-over';

  /* ======== composite, then bloom; only the bloom may bleed past the edge ======== */
  domeLay(cx+DP.fx,cy+DP.fy,breath,air*(wk?clamp(wk.flower,0,1)*(1+0.8*wk.flash+0.8*brG):1));
  ctx.globalAlpha=1; ctx.globalCompositeOperation='lighter';
  ctx.drawImage(L,0,0,w,h);
  B[0].x.globalCompositeOperation='copy'; B[0].x.drawImage(L,0,0,B[0].c.width,B[0].c.height);
  B[1].x.globalCompositeOperation='copy'; B[1].x.filter='blur(1.5px)'; B[1].x.drawImage(B[0].c,0,0,B[1].c.width,B[1].c.height); B[1].x.filter='none';
  B[2].x.globalCompositeOperation='copy'; B[2].x.filter='blur(1.5px)'; B[2].x.drawImage(B[1].c,0,0,B[2].c.width,B[2].c.height); B[2].x.filter='none';
  /* THE CORE STAYS REFINED, IT NEVER BLOWS OUT TO WHITE, 13 December. His
     words on the approved mini-dashboard mockup: the orb's white core is
     too hot for the muted palette, the sexier read is dimmer. Two dials
     move, and only the loud end of each: the bloom's own base alphas drop
     a touch (the resting spread softens about a tenth) and its speak/word/
     high-energy gain drops from 0.25 to 0.15 a term, so the third, widest
     bloom copy peaks near 0.72 under full voice instead of saturating to a
     clamped 1.0, which was the white that read as blown out. The centre
     glow's own peak is cut beside it (below), so the two loudest layers no
     longer stack to a white point. Rest is all but unchanged; the dimming
     lands where the orb was hottest, mid-voice, which is the state the
     mockup was read against. */
  const bl=1+0.15*speakLvl+0.15*wordE+0.15*hiE;
  ctx.globalAlpha=Math.min(1,0.34*bl); ctx.drawImage(B[0].c,0,0,w,h);
  ctx.globalAlpha=Math.min(1,0.45*bl); ctx.drawImage(B[1].c,0,0,w,h);
  ctx.globalAlpha=Math.min(1,0.56*bl); ctx.drawImage(B[2].c,0,0,w,h);

  ctx.globalCompositeOperation='source-over'; edgeLine(ctx,1); ctx.globalCompositeOperation='lighter';

  /* ---- resolved labels: drawn crisp, after the bloom, and kept inside the face ----
     The file placed each label off its point and pulled it in to the face's
     edge. Two seats resolved near the same angle stacked their labels; the
     box here is too small to leave that, so a label that would overlap one
     already placed steps up or down, away from the centre. It first stepped
     inward along its radius, the pie wiring's rule, and on a 390 phone that
     walked "Sacral, Apathy" straight onto the centre word, so the centre
     word's own box is held as placed before any label is */
  /* NO WORD AT THE CENTRE, 18 November: see the end of paint. The box that
     kept a label off it is gone with it. */
  if(labels.length){ ctx.save(); ctx.beginPath(); ctx.arc(cx,cy,Rf-4,0,TAU); ctx.clip(); ctx.globalCompositeOperation='source-over';
   const fs=Math.max(FS,Math.round(12*U)); ctx.font='500 '+fs+'px '+fs0; ctx.textBaseline='middle';
   const placed=[];
   labels.forEach(l=>{ const c0=Math.cos(l.na), s0=Math.sin(l.na); const off=U*16-l.sl; let lxp=l.x+c0*off, lyp=l.y+s0*off;
    const tw=ctx.measureText(l.txt).width; ctx.textAlign=c0>=0?'left':'right';
    const x0=c0>=0?lxp:lxp-tw; const d=Math.hypot(Math.max(Math.abs(x0-cx),Math.abs(x0+tw-cx)),lyp-cy); if(d>Rf-14){ const k2=(Rf-14)/d; lxp=cx+(lxp-cx)*k2; lyp=cy+(lyp-cy)*k2; }
    const box=()=>{ const bx=c0>=0?lxp-5:lxp-tw-5; return {x0:bx,x1:bx+tw+10,y0:lyp-fs*0.72,y1:lyp+fs*0.72}; };
    const hit=()=>{ const q=box(); return placed.some(r=>q.x0<r.x1&&q.x1>r.x0&&q.y0<r.y1&&q.y1>r.y0); };
    const away=lyp>=cy?1:-1;
    for(let k=0;k<8&&hit();k++) lyp+=away*fs*1.25;
    const q=box(); placed.push(q);
    ctx.globalAlpha=l.al*0.8; ctx.fillStyle='rgba(3,3,4,.72)'; ctx.fillRect(q.x0,q.y0,tw+10,fs*1.44);
    ctx.globalAlpha=l.al; ctx.fillStyle=l.col; ctx.fillRect(c0>=0?q.x0:q.x0+tw+9,lyp-fs*0.72*l.bh,1,fs*1.44*l.bh);
    ctx.fillStyle='#f1e4c6'; ctx.fillText(l.txt,lxp,lyp); });
   ctx.restore(); ctx.globalAlpha=1; }

  /* ---- the face edge: a thin bezel; at high coherence each beat leaves the face as light ---- */
  /* the lens was clipped to its circle, and a canvas clip is not anti-aliased everywhere (measured at the
     disc's top, white to black in one pixel); one fill of the same circle, kept with destination-in,
     takes the edge pixels to their fraction */
  ctx.globalCompositeOperation='destination-in'; ctx.globalAlpha=1; ctx.fillStyle='#000'; ctx.beginPath(); ctx.arc(cx,cy,Rf,0,TAU); ctx.fill();
  ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1;
  ctx.beginPath(); ctx.arc(cx,cy,Rf-0.75,0,TAU); ctx.lineWidth=1;
  ctx.strokeStyle=`rgba(${mixc([216,213,204],[236,206,148],hiE).join(',')},${(0.22+0.1*hiE+0.3*rimE+0.2*actE*attR[6])})`; ctx.stroke();
  /* THE INSTRUMENT RIM (see RIM_R1): two hairlines and 100 ticks outside the disc, in the page's ink,
     drawn straight on the canvas at its own device pixels, so it is as sharp as the face. */
  if(RIMON){ const ik=rimInk(), kk=Math.min(1.25,RF1/276), e1=RF1*RIM_R1, e2=RF1*RIM_R2, tkv=Math.max(VX.tick,wk?wk.tk:0);
   ctx.lineCap='butt';
   ctx.beginPath(); ctx.arc(cx,cy,e1,0,TAU); ctx.strokeStyle=`rgba(${ik},${(0.27+0.2*tkv)*ta})`; ctx.lineWidth=Math.max(0.75,0.8*kk); ctx.stroke();
   ctx.beginPath(); ctx.arc(cx,cy,e2,0,TAU); ctx.strokeStyle=`rgba(${ik},${0.16*ta})`; ctx.lineWidth=Math.max(0.7,0.7*kk); ctx.stroke();
   for(let pass=0;pass<2;pass++){ ctx.beginPath();
    for(let i=0;i<RIM_N;i++){ const lg=i%10===0; if((pass===1)!==lg) continue; const an=-PI/2+i*TAU/RIM_N, c0=Math.cos(an), s0=Math.sin(an), r0=RF1*RIM_T0, r1=RF1*(lg?RIM_T2:RIM_T1);
     ctx.moveTo(cx+c0*r0,cy+s0*r0); ctx.lineTo(cx+c0*r1,cy+s0*r1); }
    ctx.strokeStyle=`rgba(${ik},${(pass?0.59+0.41*tkv:0.27+0.4*tkv)*ta})`; ctx.lineWidth=pass?Math.max(1,1.07*kk):Math.max(0.75,0.67*kk); ctx.stroke(); } }
  /* the beat's light used to leave the face here, a pale ring past the disc's edge at a high CQ. Out, 22
     December, his words: "I don't want it to bleed outside of the ring. We already have that. That wasn't good." */
  ctx.globalCompositeOperation='source-over';

  /* NO WORD AT THE CENTRE, 18 November, his words: "There's text still that
     says I'm listening that needs to go." The centre drew the face's state in
     grey, Listening, Found, Weighing, Holding, Answering, from the moment a
     result landed and for twelve seconds after it, over the glow. Source AI's
     words are on the text display and the face carries no text at rest
     (17 November); a state word that appears with every turn is text on the
     face. stateWord is kept: it is the face's own state, read by the gates
     and by the intro's captions through state() and the hooks, and it is
     not drawn. The seat labels are the reading's answer, and stay. */
  ctx.globalAlpha=1;

  const schedBusy=INT||engaged||boot<2.6||actE>0.01||anyRead||(now-cqT0)<CQ_DUR
    ||pulses.length||sparks.length||rawFx.length||rimWaves.length||clickP||TOUCH||anBusy(pn);
  /* 21 December: busy meant every frame (60 a second) even while the face
     only waits for a reply to be made, which is when the page is also doing
     the parse, the request and the decode. Held to about 20 until a voice is
     heard or a hand is on it; nothing at rest changes. Hearing them runs at 30:
     nothing else is being made while they talk. A turn just taken is the busiest
     moment there is, so it keeps the 20. */
  nextDelay=schedBusy?((!speaking&&!INT&&boot>=2.6&&!clickP&&!TOUCH)?(VX.m==='hear'?33:50):0):(RM?167:45);
  /* the wake is over, by its clock or by a quick finish: the next frame is the ordinary face */
  if(wk&&(wk.done||wk.k>=1)) introOver();
 }

 /* ============================================================
    HER RING ANSWERS BACK, 25 December. His words: "if a person's answering
    something of their other laws... she has those 21 bars around the ring.
    They should animate or do something... To show that it's listening to
    her", then "the elements are already there". So nothing new is drawn
    round her and the circle does not move: the 21 rim marks, her own points,
    her rings and her saboteur trace are what light.

      SrcFace.answer.law(name, 0..10)   that law's own mark, in its seat's colour, as long
                                        as the number
      SrcFace.answer.order()            the laws clockwise from the top: SINAMES taken seat
                                        by seat, Root to Crown
      SrcFace.answer.arch(name, 0..10)  an archetype: the points of its seat, spread
                                        from one side, wider for a higher number
      SrcFace.answer.feeling(name, 0..10)  the same for a child feeling, from top or bottom
      SrcFace.answer.saboteur(name)     one they said yes to: her trace over its addresses
      SrcFace.answer.hear(on), word()   she shows she is hearing
      SrcFace.answer.clear()

    null (or false for a saboteur) takes one back. {quiet:true} places it with
    no travel, for putting saved answers back. Nothing is drawn or changed
    until one of these is called. A low number is a short mark in the same
    colour and light as a high one, never a warning. Reduced motion places the
    end state.

    THE LAWS' MOVE IS THE ONE HE APPROVED, the clip of 25 December, and is
    not to be redesigned without him: a light leaves the centre on a smooth
    step, the mark grows from the rim on the ease out, and the last one said
    stands full while the others breathe. The first three take 900ms and
    600ms, so it can be followed, and each after them 260ms and 200ms. The
    inner answers are quieter, 420ms and 420ms. Taking one back is 200ms on
    the ease in. */
 const AN_GO=0.42, AN_GROW=0.42, AN_OUT=0.2;
 const RED_INK='214,86,72';
 const AN_COL=['255,120,116','240,170,104','238,210,120','116,232,190','116,212,244','150,172,255','200,160,250'];  // the seats' light, Root to Crown
let redAt=-1e9, redNames=[], redOrder=null;
const AN={law:new Map(),arch:new Map(),feel:new Map(),sab:new Map(),hear:false,word:0,who:null,hot:null};
 const lawSeat=nm=>SEATNM.indexOf((SI.filter(l=>l.nm===nm)[0]||{}).b);
 const anOrder=()=>SINAMES.slice().sort((a,b)=>lawSeat(a)-lawSeat(b));
 const anN=()=>AN.law.size+AN.arch.size+AN.feel.size+AN.sab.size;
 const anLen=v=>v==null?0:0.01+0.012*v;             // of R, inward from the rim
 const anSpan=v=>v==null?0:(10+7*v)*PI/180;         // half the arc of a seat's points
 const anAge=(m,pn)=>RM||m.quiet?99:(pn-m.t0)/1000;
 /* where a value stands this frame: from what it was to what was said */
 function anNow(m,pn,size,ease){ const a=anAge(m,pn);
  if(m.v==null) return mix(m.from,0,EIN(clamp(a/AN_OUT,0,1)));
  return a<m.go?m.from:mix(m.from,size(m.v),ease(clamp((a-m.go)/m.grow,0,1))); }
 function anSet(map,key,v,size,opts,more){
  const pn=performance.now(), old=map.get(key);
  if(v==null&&!old) return true;
  if(AN.who!==S.who){ anClear(); AN.who=S.who; }
  const from=old?(old.len||0):0, quiet=!!(opts&&opts.quiet);
  if(v==null&&(still()||quiet)) map.delete(key);
  else map.set(key,Object.assign({v:v==null?null:clamp(+v,0,10),from,len:still()||quiet?size(v):from,t0:pn,quiet,go:AN_GO,grow:AN_GROW},more));
  wake(); return true; }
 const anNum=v=>v==null||(v!==''&&isFinite(+v));
 function anLaw(nm,v,opts){ if(SINAMES.indexOf(nm)<0||!anNum(v)) return false;
  const slow=[...AN.law.keys()].filter(k=>k!==nm).length<3;
  anSet(AN.law,nm,v,anLen,opts,slow?{go:0.9,grow:0.6}:{go:0.26,grow:0.2});
  if(v!=null&&!(opts&&opts.quiet)) AN.hot=nm; return true; }
 /* two archetypes can share a seat: the first takes the right side of its ring and the next the left.
    Feelings take the top and the bottom, so the two sets do not land on one another */
 function anSeat(map,rows,seatOf,home,nm,v,opts){
  const row=rows.filter(r=>r.nm===nm)[0]; if(!row||!anNum(v)) return false;
  const ring=SEATNM.indexOf(seatOf(row)); if(ring<0) return false;
  const k=rows.filter(r=>seatOf(r)===seatOf(row)).indexOf(row);
  return anSet(map,nm,v,anSpan,opts,{ring,home:home+(k%2)*PI}); }
 const anArch=(nm,v,opts)=>anSeat(AN.arch,ARCH,r=>r.b,0,nm,v,opts);
 const anFeel=(nm,v,opts)=>anSeat(AN.feel,CHILD,r=>r.seat,-PI/2,nm,v,opts);
 /* the addresses the reading already holds for it, or else the library's own */
 function anSab(nm,on,opts){
  const key=KB_KEY(String(nm||'')), got=CH.sabs.filter(x=>KB_KEY(x.nm)===key)[0], row=SAB_LIB_BY[key];
  if(on===false||on===null){ AN.sab.delete(key); wake(); return true; }
  const ids=(got&&got.parts.length?got.parts:row?row.nids:[]).filter(i=>byI[i]);
  if(!ids.length) return false;
  if(AN.who!==S.who){ anClear(); AN.who=S.who; }
  AN.sab.set(key,{nm:got?got.nm:row.nm,ids,t0:performance.now(),quiet:!!(opts&&opts.quiet)});
  wake(); return true; }
 function anClear(){ AN.law.clear(); AN.arch.clear(); AN.feel.clear(); AN.sab.clear(); AN.hot=null; wake(); }
 /* anything still travelling or growing wants every frame */
 function anBusy(pn){ if(!anN()||RM) return false;
  for(const map of [AN.law,AN.arch,AN.feel]) for(const m of map.values()) if(!m.quiet&&pn-m.t0<(m.go+m.grow+0.1)*1000) return true;
  for(const m of AN.sab.values()) if(!m.quiet&&pn-m.t0<4000) return true;
  return false; }
 /* the light on its way out from the centre, a head and a short tail */
 function anFly(a,go,x0,y0,x1,y1,halo,K,soft){
  if(a<=0||a>=go) return;
  const u=a/go, e=u*u*(3-2*u);
  for(let g=9;g>=0;g--){ const uu=clamp(e-g*0.022,0,1);
   blit(lx,g?halo:HOT,mix(x0,x1,uu),mix(y0,y1,uu),(g?10+14*(1-g/10):15)*K,(g?0.2*(1-g/10):0.95)*soft); }
 }
 function anMark(nm,cx,cy,c0,s0,R,U,t,pn){
  const m=AN.law.get(nm); if(!m) return;
  const a=anAge(m,pn), K=Math.max(U,0.4), ring=lawSeat(nm), col=AN_COL[ring];
  if(m.v==null&&a>=AN_OUT){ AN.law.delete(nm); return; }
  const len=m.len=anNow(m,pn,anLen,easeOut), tip=R*(1.045-len);
  if(m.v!=null) anFly(a,m.go,cx,cy,cx+c0*R*1.03,cy+s0*R*1.03,HALO[ring],K,1);
  if(len<=0) return;
  const fl=AN.hot===nm?1:RM?0.6:0.55+0.12*Math.sin(t*1.1+SINAMES.indexOf(nm));
  lx.globalAlpha=1; lx.lineCap='round';
  [[5,0.16],[1.7,0.95]].forEach(([w,al])=>{ lx.beginPath(); lx.moveTo(cx+c0*tip,cy+s0*tip); lx.lineTo(cx+c0*R*1.045,cy+s0*R*1.045); lx.strokeStyle=`rgba(${col},${al*(0.55+0.45*fl)})`; lx.lineWidth=w*K; lx.stroke(); });
  lx.lineCap='butt';
  blit(lx,HOT,cx+c0*tip,cy+s0*tip,(7+9*fl)*K,0.6*fl);
 }
 /* archetypes, feelings and saboteurs: in the light inside the ring. Returns how much each
    address is lit, which the address loop adds to her own points */
 function anInner(P,ringBase,cx,cy,U,t,pn){
  const lit={}, K=Math.max(U,0.4); if(!anN()) return lit;
  const apart=(x,y)=>Math.abs(((x-y)%TAU+TAU+PI)%TAU-PI);
  [AN.arch,AN.feel].forEach(map=>map.forEach((m,nm)=>{
   const a=anAge(m,pn), rr=ringBase[m.ring];
   if(m.v==null&&a>=AN_OUT){ map.delete(nm); return; }
   const span=m.len=anNow(m,pn,anSpan,easeOut);
   if(m.v!=null) anFly(a,m.go,cx,cy,cx+Math.cos(m.home)*rr,cy+Math.sin(m.home)*rr,HALO[m.ring],K,0.6);
   if(span<=0) return;
   ringList[m.ring].forEach(q=>{ const p=P[q.i]; const w=clamp((span-apart(p.ang,m.home))/0.18+0.5,0,1); if(w>(lit[q.i]||0)) lit[q.i]=w; });
   const c=rgb(SEATCOL[m.ring]).join(',');
   const near=m.ring===0?2:1;   // the innermost ring lies under the seed of life and needs more to be seen
   [[5,0.07],[1.4,0.34]].forEach(([w,al])=>{ lx.globalAlpha=1; lx.beginPath(); lx.arc(cx,cy,rr,m.home-span,m.home+span); lx.lineCap='round'; lx.strokeStyle=`rgba(${c},${al*near})`; lx.lineWidth=w*near*K; lx.stroke(); });
   lx.lineCap='butt'; }));
  AN.sab.forEach(m=>{
   const a=anAge(m,pn), pts=m.ids.filter(i=>P[i]); if(!pts.length) return;
   const first=P[pts[0]], ringOf=i=>byI[i].ring;
   anFly(a,AN_GO,cx,cy,first.x,first.y,HALO[ringOf(pts[0])],K,0.6);
   if(a<AN_GO) return;
   const calm=RM?1:clamp((a-AN_GO-2.4)/1.2,0,1);
   pts.forEach(i=>{ lit[i]=Math.max(lit[i]||0,mix(1,0.8,calm)); });
   const bz=(p0,c,p1,u)=>{ const v=1-u; return {x:v*v*p0.x+2*v*u*c.x+u*u*p1.x, y:v*v*p0.y+2*v*u*c.y+u*u*p1.y}; };
   /* a chain through its addresses, one address lights the point where it sits */
   for(let k=0;k+1<pts.length||k===0;k++){
    const i0=pts[k], i1=pts[k+1]!==undefined?pts[k+1]:pts[k], p0=P[i0], p1=P[i1];
    const c={x:(p0.x+p1.x)/2+(cx-(p0.x+p1.x)/2)*0.22, y:(p0.y+p1.y)/2+(cy-(p0.y+p1.y)/2)*0.22};
    const rev=RM||m.quiet?1:easeOut((a-AN_GO-k*0.09)/0.52); if(rev<=0) continue;
    const q0=rgb(SEATCOL[ringOf(i0)]);
    [[4,0.06],[1.2,mix(0.5,0.34,calm)]].forEach(([w,al])=>{ lx.globalAlpha=1; lx.beginPath(); for(let j=0;j<=32;j++){ const q=bz(p0,c,p1,j/32*rev); j?lx.lineTo(q.x,q.y):lx.moveTo(q.x,q.y); } lx.strokeStyle=`rgba(${Math.min(255,q0[0]+70)},${Math.min(255,q0[1]+60)},${Math.min(255,q0[2]+50)},${al})`; lx.lineWidth=w*K; lx.stroke(); });
    if(!RM&&rev>0.98&&i0!==i1){ const ph=(pn-m.t0)/1000*0.22+k*0.37, u=easeInOut(ph%1), q=Math.floor(ph)%2?bz(p0,c,p1,1-u):bz(p0,c,p1,u);
     blit(lx,HOT,q.x,q.y,9*K,mix(0.6,0.35,calm)); blit(lx,HALO[ringOf(i0)],q.x,q.y,24*K,mix(0.2,0.12,calm)); }
    blit(lx,HOT,p0.x,p0.y,10*K,0.35); blit(lx,HOT,p1.x,p1.y,10*K,0.35*rev);
   } });
  return lit;
 }
 function anState(){
  const seats=map=>[...map].map(([nm,m])=>({nm,v:m.v,seat:SEATNM[m.ring],span:m.len}));
  return {hear:AN.hear,hot:AN.hot,busy:anBusy(performance.now()),
   laws:[...AN.law].map(([nm,m])=>({nm,v:m.v,tick:anOrder().indexOf(nm),seat:SEATNM[lawSeat(nm)],colour:SEATCOL[lawSeat(nm)],len:m.len,go:m.go,grow:m.grow})),
   arch:seats(AN.arch), feel:seats(AN.feel), sabs:[...AN.sab.values()].map(m=>({nm:m.nm,ids:m.ids.slice()}))};
 }
 const ANSWER={order:anOrder,law:anLaw,arch:anArch,feeling:anFeel,saboteur:anSab,clear:anClear,state:anState,
  hear:on=>{ AN.hear=!!on; wake(); return AN.hear; }, word:()=>{ AN.word=performance.now(); wake(); }};

 /* LENT, THE FACE IS NOT MOVED. The intro borrows the one canvas for its own
    stage, and anything that renders the Journal underneath it in the
    meantime (an auth answer, a status line, a render() from the login's
    own close) reaches uniMount or uniPark, which would take the face off
    the intro mid sentence or pause it there. While lent, those two are
    answered as if done and do nothing; give() ends the loan and the caller
    hands the face back through uniHandBack, the boot's own route home. */
 let lent=null;
 /* THE FACE'S OWN DIAMETER, HANDED TO THE CSS, 21 November. The
    Dashboard's dish (shell/head.html, SET INTO A DISH) draws its floor,
    wall and bevel round exactly this circle, and only
    this file knows it: the circle is the largest the canvas box holds, less
    two pixels, so its size is min(width, height) of a box CSS cannot take
    the minimum of. Written on the host, so a move carries it. */

 /* THE PERSON'S ROOM IN THE LENS, rule 298: "the body or the field atmosphere ... wired into the
    black area of CQ ... a person's CQ as the kind of cloudy fog". The Field's and the Body's own
    renderer (EnvFX, ui/envfx.js), drawn once for this reading into a small canvas the size of the
    face at the Field's own detail (one sample every 6 px, as envStagePaint draws the window), its
    ground taken away so only the room's light is left, and added into the lens. A still, as on
    the Field. No reading, no fog. EnvFX is a var from ui/envfx.js, which loads after this file,
    so it is only named at paint time. */
 const FOG_STEP=6, FOG_GAIN=2.5, FOG_CAP=56;
 /* NO READING IS NOT NO ATMOSPHERE, 25 December, his words over a black disc: "Where's the atmosphere in
    the back of CQ, by the way? Why is that missing?" The cloud was gated on a reading, so a person who had
    talked and kept nothing got bare black, and once the last example's cloud stopped carrying over to them
    (9f0b362d7) nothing was left at all. With no reading the cloud is drawn in one resting colour, the same
    for everyone. It claims no number: no gold arc and no disorder, as before. */
 const AIR_REST=[70,30];
 const airCq=()=>CQ==null?AIR_REST[0]:cqTo, airDq=()=>CQ==null?AIR_REST[1]:dqTo;
 let FOG={key:'',cv:null,prev:null,room:null,builds:0,gain:0,peak:0,want:'',fade:1,t0:0,pend:false};
 function fogBuild(){
  FOG.pend=false;
  const want=FOG.want; if(!want||want===FOG.key) return;
  /* never in a spoken turn, never while the face is moving between readings: try again later */
  if(actE>0.01||speaking||thinking||(performance.now()-cqT0)<CQ_DUR){ fogSchedule(); return; }
  if(typeof EnvFX==='undefined') return;
  const d=Math.round(2*Rf), g=Math.max(8,Math.ceil(d/FOG_STEP));
  const key=[g,airCq().toFixed(2),airDq().toFixed(2)].join('|');
  if(key===FOG.key) return;
  try{
   const room=FOG.room||(FOG.room=document.createElement('canvas'));
   const o={w:g,h:g,cx:g/2,cy:g/2,cq:airCq(),dq:airDq(),chaos:'cq',on:1,dpr:1,step:1,halo:false};
   EnvFX.size(room,o); room.getContext('2d',{willReadFrequently:true}); EnvFX.draw(room,o,0);
   const rx=room.getContext('2d'), im=rx.getImageData(0,0,room.width,room.height), D=im.data, gr=EnvFX.ground(airCq());
   let pk=1; for(let i=0;i<D.length;i+=4) for(let m=0;m<3;m++){ const v=D[i+m]-gr[m]; if(v>pk) pk=v; }
   const gain=Math.min(FOG_GAIN,FOG_CAP/pk);
   for(let i=0;i<D.length;i+=4){ for(let m=0;m<3;m++) D[i+m]=clamp((D[i+m]-gr[m])*gain,0,255); D[i+3]=255; }
   const cv=document.createElement('canvas'); cv.width=room.width; cv.height=room.height; cv.getContext('2d').putImageData(im,0,0);
   nebBuild();
   FOG.prev=FOG.cv; FOG.cv=cv; FOG.key=key; FOG.gain=gain; FOG.peak=pk; FOG.builds++; FOG.t0=performance.now(); FOG.fade=RM?1:0;
  }catch(e){ /* no fog is the safe answer */ }
 }
 /* THE NEBULA BEHIND THE RINGS, 22 December, his words: "having it look like a nebula behind, that's super
    dope. Do not have it bleed out into the white." Two clouds from the room's own renderer (EnvFX), in the
    colour the person's CQ gives the room, made once with the fog above (in idle time, never in a turn) and
    after that only turned, slowly and against each other. They are mixed in one small canvas, so a frame
    pays one blit onto the face. Laid inside the lens's own clip, under every ring and dot, and faded out
    before the edge, so nothing of it can reach the page. Its turbulence keeps a floor, so a high CQ still
    has weather. No reading, no nebula, as with the fog; reduced motion holds it at its first frame. */
 /* 30 percent down, 22 December, his words: "Drop the nebula intensity down by 30%." */
 const NEB_K=.7;
 const NEB_G=96, NEB_M=192, NEBU={tx:null,prev:null,mix:null,cq:null};
 function nebBuild(){
  const g=NEB_G, h=g/2, col=EnvFX.params({cq:airCq(),dq:airDq(),chaos:'cq'}).col, m=(col[0]+col[1]+col[2])/3, tx=[];
  /* held to one brightness whoever it is, so a near white room at a high CQ is still a dark sky */
  const gn=Math.min(1,128/Math.max(col[0],col[1],col[2]));
  for(let q=0;q<2;q++){
   const c=document.createElement('canvas'), o={w:g,h:g,cx:h,cy:h,cq:airCq(),dq:Math.max(42,100-airCq()),chaos:'dq',on:1,dpr:1,step:1,halo:false};
   EnvFX.size(c,o); const x=c.getContext('2d',{willReadFrequently:true}); EnvFX.draw(c,o,7+q*19);
   const im=x.getImageData(0,0,g,g), D=im.data, V=new Float32Array(g*g); let lo=1e9, hi=0;
   for(let i=0;i<V.length;i++){ const v=V[i]=D[i*4]*.4+D[i*4+1]*.35+D[i*4+2]*.25; if(Math.hypot(i%g-h,(i/g|0)-h)<h*.95){ if(v<lo) lo=v; if(v>hi) hi=v; } }
   for(let i=0;i<V.length;i++){ const r=Math.hypot(i%g-h,(i/g|0)-h)/h; let v=clamp((V[i]-lo)/Math.max(6,hi-lo),0,1); v=Math.pow(v,2.7);
    const e=easeInOut(clamp((.97-r)/.4,0,1))*clamp((r-.10)/.30,.25,1);
    for(let k=0;k<3;k++) D[i*4+k]=Math.round(mix(col[k],m,.12)); D[i*4+3]=255*v*e*gn; }
   x.putImageData(im,0,0); tx.push(c); }
  NEBU.prev=NEBU.tx; NEBU.tx=tx; NEBU.cq=airCq(); NEBU.tint='rgb('+col.map(v=>Math.round(255*v/Math.max(col[0],col[1],col[2])))+')';
 }
 /* at the top of the scale the still fog is a wide bright bloom, and the two together would lift the black
    past what tests/storycq.js B9 holds; from CQ 75 up the still one steps back and the moving one carries it */
 const nebTop=()=>clamp((airCq()-75)/20,0,1), nebRoom=()=>NEBU.tx?1-.75*nebTop():1;
 /* THE CENTRE CIRCLE, 22 December. His words: "MOVE the flower of life over the dome, i want the animation
    of the circle, but not the shading or highlight." So it is one flat tint in the centre's own colour, laid
    before the seed of life, which draws on top of it. It breathes and swells with the seed (COREPR), and its
    light rises on the breath. It only adds light, so it can never dim a line. */
 let DOMEON=true;   // the gates paint once without the circle to read what it lays down
 function domeLay(cx,cy,breath,a){
  const r=COREPR*2*1.045; if(!DOMEON||!(r>4)||!(a>0)) return;
  const c=mixc(coreGoldKey.split(',').map(Number),[255,238,215],.2);
  ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=a*(.13+.03*breath+.10*actE*attC);
  ctx.fillStyle=`rgb(${c})`; ctx.beginPath(); ctx.arc(cx,cy,r,0,TAU); ctx.fill(); ctx.restore();
 }
 function nebLay(t){
  if(!NEBU.tx) return null; if(FOG.fade>=1) NEBU.prev=null;
  if(!NEBU.mix){ const c=document.createElement('canvas'); c.width=c.height=NEB_M; NEBU.mix=c.getContext('2d'); }
  const g=NEBU.mix, h=NEB_M/2;
  g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation='source-over'; g.clearRect(0,0,NEB_M,NEB_M); g.globalCompositeOperation='lighter';
  const lay=(tx,k)=>tx.forEach((c,q)=>{ g.setTransform(1,0,0,1,h,h); g.rotate(q?2-t*.026:t*.036); g.globalAlpha=k*(.80-.12*q)*(1+.15*Math.sin(t*.23+q*2)); g.drawImage(c,-h,-h,NEB_M,NEB_M); });
  if(NEBU.prev) lay(NEBU.prev,1-FOG.fade); lay(NEBU.tx,NEBU.prev?FOG.fade:1);
  return g.canvas;
 }
 /* THE CLOUD IS FAR BEHIND, 25 December. His words: "I said the haze, the atmosphere goes in the background.
    Period. Underneath the stars, underneath the center orb, underneath the gold ring, underneath all that."
    The still fog and the moving cloud are mixed in one canvas of their own, one unbroken soft field, dim,
    and blitted once. Nothing is cut out of it round a star: a wide cut read as a dark pit. Only under what
    is in front, a star's own bright core, the orb and the gold line itself, is the bare face laid back over
    it, so those are exactly as they are with no cloud. One fill and one stroke a frame. The stars are where
    the last frame put them, which they have barely left. */
 /* THE CIRCLE HAS DEPTH, 31 December. His words: "is there a way to get more depth and more atmosphere
    in there so that it feels more like a galaxy that you're looking into? Or a universe? Very subtle. Very
    subtle." And the same day: "just give it some life of its own ... when you look at it that there's
    something there, that there's an intelligence there that's, mm, it's me. But there's a lot there."

    He was shown a whisper and a little more, and then typed: "I want to see way more depth. Like three times
    more depth ... Very subtle parallax. And with the Galaxy, I think we can push it a little bit more." So depth
    is distance cues and not brightness: very many tiny far stars, fewer middle ones, a few near ones a touch
    larger and out of focus, stars crowding toward the centre and growing toward the rim, a two armed galaxy in
    three tones of the room's colour (warm near, cool far) with dark lanes in front of brighter dust, a dark
    well round the flower and a dark rim. It overrides the 22 and 25 December cloud caps for these layers only.
    It all stays behind the data, and it turns: the layers lean toward a person who rests or starts to talk or
    type, and every so often turn on their own toward a heavy point of this reading or one the last story
    touched. The 108, the rings, the rim and the gold arc never move for it; only the centre flower leans,
    1.5 px at most on a 416 px circle. Far and middle stars are under half the size of the smallest real point,
    the near ones under three quarters, and none is over DEPTH_AMAX of light (under half a real point's),
    glows, sits on a ring, a real point, the orb or the gold line, or reads the data. Only on the SeaQ circle
    (#stuni) at 120 px across or more: not the quiz page, the intro's example, the compass board or the little
    circles. Reduced motion: one still frame, nothing leans.

    DEPTH_K is the one strength number, for showing him another setting. Seeded, so a picture can be repeated.
    The stars are a few tenths of a pixel, so the field is drawn as a handful of filled paths a frame, which is
    what lets one star step aside for a ring. From the back: the black ground, the person's own cloud, the galaxy,
    the far stars, and then every real thing. */
 const DEPTH_K=1;
 const DEPTH_MIN=120, DEPTH_AMAX=0.42, DEPTH_DRIFT=[1,2.5,5];
 /* far, middle, near: how many at 416 px, how they crowd the centre, size as a share of the smallest real point's
    diameter, light, and how much of it the rim takes */
 const DEPTH_L=[{n:2000,crowd:0.74,size:[0.4,0.5],a:[0.18,0.29],fall:0.5,arm:0.82},
  {n:260,crowd:0.62,size:[0.46,0.5],a:[0.28,0.34],fall:0.4,arm:0.6},
  {n:32,crowd:0.26,size:[0.68,0.75],a:[0.4,0.46],fall:0.15,arm:0}];
 /* THE SHAPE, drawn and not a compass spiral, "C1", which he picked: two arms that swell and taper, the first
    leading, the second fainter and longer, a spur off each, seen at an angle. k is how tight they wind, w how
    broad each arm gets, tilt the angle it is seen at, wisp how far the outer ends come apart into threads, body
    the soft dust between them, edge how much of the opacity the outer arms give up */
 const DEPTH_SHAPE={tilt:22,axis:-24,k:2.3,w:[0.18,0.15],lum:[1,0.72],end:[0.87,0.99],spur:0.6,wisp:0.55,body:0.3,bulge:0.55,gap:0.26,edge:0.35};
 /* how strongly the galaxy lies over the person's own cloud, which has to keep showing through it */
 const DEPTH_GAL=0.34;
 const DP={on:true,k:DEPTH_K,shown:false,key:'',stars:[],col:[],host:null,inStory:false,galaxy:null,gtint:'',log:null,
  off:[[0,0],[0,0],[0,0]],fx:0,fy:0,scale:1,quiet:0,a:1,rare:null,rareNext:0,hit:new Set(),rd:-1,who:undefined};
 /* what it is attending to. g is where the depth has turned, -1 to 1 each way; t is where it is going */
 const GZ={x:0,y:0,vx:0,vy:0,tx:0,ty:0,mode:'rest',since:0,until:0,next:0,addr:null,looks:[],px:0,py:0,talk:false,key:-9e9,keyDir:null,done:false};
 /* the pointer or finger, raw, in the window's coordinates. moved is when it last left a 6 px spot */
 const PTR={x:0,y:0,ax:0,ay:0,moved:-9e9,at:-9e9,on:false,touch:false,held:null};
 const depthRnd=mkRnd(0x6A2E1);
 const between=(a,b)=>a+(b-a)*depthRnd();
 function ptrAt(x,y,touch){ const n=performance.now();
  if(!PTR.on||Math.hypot(x-PTR.ax,y-PTR.ay)>6){ PTR.ax=x; PTR.ay=y; PTR.moved=n; }
  PTR.x=x; PTR.y=y; PTR.at=n; PTR.on=true; PTR.touch=!!touch; }
 const ptrGone=()=>{ PTR.on=false; };
 if(typeof window!=='undefined'&&window.addEventListener){
  const OPT={passive:true,capture:true};
  window.addEventListener('pointermove',e=>ptrAt(e.clientX,e.clientY,e.pointerType==='touch'),OPT);
  window.addEventListener('pointerdown',e=>ptrAt(e.clientX,e.clientY,e.pointerType==='touch'),OPT);
  /* a scrolling finger ends the pointer events but not the touch ones */
  ['touchstart','touchmove'].forEach(k=>window.addEventListener(k,e=>{ const q=e.touches&&e.touches[0]; if(q) ptrAt(q.clientX,q.clientY,true); },OPT));
  ['touchend','touchcancel'].forEach(k=>window.addEventListener(k,ptrGone,OPT));
  window.addEventListener('pointerup',e=>{ if(e.pointerType==='touch') ptrGone(); },OPT);
  document.addEventListener('mouseleave',ptrGone,OPT);
  /* the first key of a line, not every key: where they are typing is where they are */
  window.addEventListener('keydown',e=>{ const f=e.target; if(!running||!f||!f.getBoundingClientRect||!(/^(INPUT|TEXTAREA)$/.test(f.tagName)||f.isContentEditable)) return;
   const n=performance.now(), first=n-GZ.key>4000; GZ.key=n; if(first){ const b=f.getBoundingClientRect(); GZ.keyDir=[b.left+b.width/2,b.top+b.height/2]; } },OPT);
 }
 function depthHost(){ const hp=canvas.parentNode; if(hp!==DP.host){ DP.host=hp; try{ DP.inStory=!!(hp&&hp.closest&&hp.closest('#stuni')); }catch(e){ DP.inStory=false; } } return DP.inStory; }
 /* the galaxy in its own flat plane, made once a room colour: warm and full round the flower, cool and in fine
    threads at the edge, a dark lane along the inside of each arm. The tilt is put on when it is turned */
 function depthGalaxy(tint){
  const S0=DEPTH_SHAPE, M=FAR_M, h=M/2, r0=mkRnd(0x3C71), G=[]; for(let i=0;i<289;i++) G.push(r0());
  const at=(a,b)=>G[((a%17+17)%17)*17+((b%17+17)%17)];
  const noise=(x,y)=>{ const ix=Math.floor(x), iy=Math.floor(y), fx=x-ix, fy=y-iy, u=fx*fx*(3-2*fx), v=fy*fy*(3-2*fy);
   return mix(mix(at(ix,iy),at(ix+1,iy),u),mix(at(ix,iy+1),at(ix+1,iy+1),u),v); };
  const tone=(c,m)=>[0,1,2].map(i=>mix(tint[i],c[i],m));
  const warm=tone([255,170,100],0.74), own=tone([255,255,255],0.08), cool=tone([70,112,255],0.6), born=tone([255,236,220],0.7);
  const soft=x=>easeInOut(clamp(x,0,1)), bell=(d,w)=>Math.exp(-(d*d)/(w*w)), wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
  const K=S0.k, lean=Math.sqrt(1+K*K);
  /* where an arm is at a radius: a log spiral bent by two slow waves, so it reads as drawn */
  const armAt=(n,r)=>0.6+n*PI+(n?0.35:0)+K*Math.log(r+0.07)+0.22*Math.sin(5.3*r+n*2.1)+0.09*Math.sin(12*r+n);
  const SPUR=[[0,0.42],[1,0.55]].map(([n,rs])=>({rs,th:armAt(n,rs),n}));
  /* knots of several sizes along the arms, and three places where stars are born */
  const kr=mkRnd(0x77B1), knots=[];
  for(let i=0;i<26;i++){ const n=i%2, r=0.24+0.6*kr(), a=armAt(n,r)+(kr()-0.5)*S0.w[n]*lean/r*0.7; knots.push({x:Math.cos(a)*r,y:Math.sin(a)*r,s:0.012+0.04*Math.pow(kr(),2),v:(0.25+0.45*kr())*S0.lum[n],born:false}); }
  [[0,0.34],[0,0.6],[1,0.5]].forEach(([n,r],i)=>{ const a=armAt(n,r); knots.push({x:Math.cos(a)*r,y:Math.sin(a)*r,s:0.03+0.006*i,v:0.95*S0.lum[n],born:true}); });
  const make=()=>{ const c=document.createElement('canvas'); c.width=c.height=M; const g=c.getContext('2d'); return {c,g,im:g.createImageData(M,M)}; };
  const lit=make(), dark=make(), map=new Float32Array(M*M);
  for(let y=0;y<M;y++) for(let x=0;x<M;x++){ const dx=(x-h)/h, dy=(y-h)/h, r=Math.hypot(dx,dy), i=(y*M+x)*4;
   if(r>=1) continue;
   const th=Math.atan2(dy,dx), lr=Math.log(r+0.07);
   /* along the flow and across it, warped: what makes threads that trail the turn and no round puffs */
   const flow=th-K*lr, warp=noise(dx*4+3,dy*4+7)-0.5, fine=noise(dx*13+1,dy*13+2)-0.5;
   const across=flow*17/TAU*3+2.6*warp, along=lr*2.2+0.7*warp;
   const thread=Math.pow(1-Math.abs(2*noise(across,along)-1),3), thread2=Math.pow(1-Math.abs(2*noise(across*2+9,along*1.7+4)-1),4);
   const fray=soft((r-0.45)/0.4)*S0.wisp;
   let arm=0, lane=0;
   for(let n=0;n<2;n++){
    const d=r*wrap(th-armAt(n,r))/lean+0.022*warp, u=(r-0.12)/(S0.end[n]-0.12); if(u<=0||u>=1) continue;
    const w=S0.w[n]*(0.3+0.7*Math.pow(Math.sin(PI*Math.pow(u,0.8)),0.8))*(1+0.28*Math.sin(10*r+n*3)+0.5*fray);
    const b=S0.lum[n]*soft(u/0.14)*soft((1-u)/0.42);
    /* feathered on both sides: a broad skirt under the body */
    arm+=b*(0.68*bell(d,w*0.8)+0.32*bell(d,w*1.7));
    lane=Math.max(lane,b*bell(d-w*0.62-0.012*fine,w*0.2+0.006)); }
   for(const q of SPUR){ const u=(r-q.rs)/0.3; if(u<=0||u>=1) continue;
    const d=r*wrap(th-(q.th+0.85*K*Math.log((r+0.07)/(q.rs+0.07))*0.45))/lean, w=S0.w[q.n]*0.36*(1-0.6*u);
    arm+=S0.spur*S0.lum[q.n]*(1-u)*soft(u/0.12)*bell(d,w)*0.8; }
   let e=arm*(0.82+0.5*warp+0.45*fine);
   e=mix(e,e*(0.04+2.1*thread+1.3*thread2),fray);
   e+=S0.body*bell(r-0.42,0.3)*(0.75+0.8*warp+0.6*thread2);
   /* the bulge: full and warm round the flower, fading out */
   const bulge=S0.bulge*bell(r,0.29)*(0.92+0.3*fine);
   e+=bulge;
   let kv=0, bv=0; for(const q of knots){ const ex=dx-q.x, ey=dy-q.y, s2=q.s*q.s; if(ex*ex+ey*ey>s2*9) continue; const g=Math.exp(-(ex*ex+ey*ey)/s2)*q.v; kv+=g*(0.8+0.8*fine); if(q.born) bv+=g; }
   e=clamp(e*0.82+kv*0.7,0,1)*soft((0.995-r)/0.3)*(1-S0.edge*soft((r-0.28)/0.4));
   const c=r<0.46?[0,1,2].map(k=>mix(warm[k],own[k],soft((r-0.24)/0.22))):[0,1,2].map(k=>mix(own[k],cool[k],soft((r-0.46)/0.28)));
   for(let k=0;k<3;k++) lit.im.data[i+k]=mix(c[k],born[k],clamp(bv*1.3,0,1)); lit.im.data[i+3]=Math.round(255*e); map[y*M+x]=e;
   const gap=clamp(lane*(0.75+0.7*thread)*soft((r-0.15)/0.14),0,1), well=Math.exp(-((r-0.19)*(r-0.19))/0.0012);
   dark.im.data[i+3]=Math.round(255*clamp(Math.max(gap,0.6*well,S0.gap*(1-clamp(arm,0,1))*soft((r-0.3)/0.2)),0,1)); }
  lit.g.putImageData(lit.im,0,0); dark.g.putImageData(dark.im,0,0);
  DP.galaxy={lit:lit.c,dark:dark.c,map,born:knots.filter(q=>q.born),turned:document.createElement('canvas'),step:null};
 }
 /* the plane turned in itself and then seen at an angle: the matrix a star and the dust both take */
 function depthPlane(t){
  const S0=DEPTH_SHAPE, turn=0.3+Math.floor(t*4)/4*TAU/420, a=S0.axis*PI/180, k=Math.cos(S0.tilt*PI/180);
  const ca=Math.cos(a), sa=Math.sin(a), ct=Math.cos(turn), st=Math.sin(turn);
  /* R(a) * scale(1,k) * R(-a) * R(turn) */
  const m00=ca*ca+k*sa*sa, m01=(1-k)*ca*sa, m11=sa*sa+k*ca*ca;
  return {a:m00*ct+m01*st,b:m01*ct+m11*st,c:-m00*st+m01*ct,d:-m01*st+m11*ct,axis:a};
 }
 function depthStars(Rf){
  const col=typeof EnvFX==='undefined'?[255,255,255]:EnvFX.params({cq:airCq(),dq:airDq(),chaos:'cq'}).col;
  const top=Math.max(col[0],col[1],col[2])||1, tint=col.map(v=>255*v/top);
  /* held to one luminance whoever it is, so a star never brightens with a score. Cool far, warm near */
  DP.col=[[[120,150,255],0.45],[tint,0.3],[[255,214,170],0.45]].map(([c2,m])=>{ const c=[0,1,2].map(i=>mix(mix(255,tint[i],0.35),c2[i],m)), l=0.2126*c[0]+0.7152*c[1]+0.0722*c[2]; return c.map(v=>Math.round(v*Math.min(1,205/l))).join(','); });
  const made=tint.join(',');
  if(DP.gtint!==made){ DP.gtint=made; depthGalaxy(tint); }
  /* the smallest a real point can be, across: baseR at no charge, over the dot floor */
  const lr=mkRnd(0x9D57A), U=Rf/430, small=2*Math.max(0.6,1.4*U), many=clamp(Math.pow(Rf/208,1.4),0.25,1.6), out=[];
  const G=DP.galaxy, M=FAR_M;
  DEPTH_L.forEach((L,l)=>{ const n=Math.round(L.n*many); for(let i=0,tries=0;i<n&&tries<n*7;tries++){
   const q=0.95*Math.pow(lr(),L.crowd), an=lr()*TAU, u=lr(), sx=Math.cos(an)*q, sy=Math.sin(an)*q;
   const e=G.map[Math.floor((sy+1)*0.499*M)*M+Math.floor((sx+1)*0.499*M)];
   if(lr()<L.arm*(1-clamp(e*1.8,0,1))) continue; i++;
   out.push({l,sx:sx*Rf,sy:sy*Rf,d:small*mix(L.size[0],L.size[1],clamp(0.6*q/0.95+0.4*lr(),0,1)),
    b:mix(L.a[0],L.a[1],u)*(1-L.fall*Math.pow(q/0.95,3)),x:0,y:0,a:0}); } });
  /* the three birthplaces, each a little crowd of its own */
  G.born.forEach(b=>{ for(let i=0;i<Math.round(46*many);i++){ const q=b.s*1.6*Math.pow(lr(),0.8), an=lr()*TAU;
   out.push({l:0,sx:(b.x+Math.cos(an)*q)*Rf,sy:(b.y+Math.sin(an)*q)*Rf,d:small*mix(0.4,0.5,lr()),b:mix(0.24,0.33,lr()),x:0,y:0,a:0}); } });
  DP.stars=out;
 }
 function depthGaze(now,dt,cx,cy,Rf,R,talking,busy,wk){
  /* its own clock: the face's step is capped at 50 ms, and a slow phone would slow the lean with it */
  dt=GZ.last?Math.min(0.2,(now-GZ.last)/1000):dt; GZ.last=now;
  if(RD.id!==DP.rd){ DP.rd=RD.id; DP.hit.clear(); }
  if(S.who!==DP.who){ DP.who=S.who; DP.hit.clear(); }
  for(const k in resFx) resFx[k].addrs.forEach(i=>DP.hit.add(i));
  if(!GZ.next) GZ.next=now+between(12000,25000);
  let p=null, far=9;
  if(PTR.on){ const b=canvas.getBoundingClientRect(), dx=PTR.x-b.left-cx, dy=PTR.y-b.top-cy; far=Math.hypot(dx,dy)/Rf;
   const m=Math.min(1,far/1.3)/(Math.hypot(dx,dy)||1); p=[dx*m,dy*m,dx,dy]; }
  /* the little that follows the pointer at once, eased, and forgotten when the hand has been still a while */
  const follow=p&&now-PTR.at<8000?p:null, pk=1-Math.exp(-dt/0.9);
  GZ.px+=((follow?follow[0]:0)-GZ.px)*pk; GZ.py+=((follow?follow[1]:0)-GZ.py)*pk;
  const go=(mode,x,y,until)=>{ GZ.mode=mode; GZ.tx=x; GZ.ty=y; GZ.since=now; GZ.until=until||0; if(mode!=='look') GZ.addr=null; };
  /* after a person, its own next look waits its turn again; after its own look the clock is already running */
  const release=()=>{ if(GZ.mode!=='look') GZ.next=Math.max(GZ.next,now+between(12000,25000)); go('rest',0,0); };
  const started=talking&&!GZ.talk; GZ.talk=talking;
  if(busy||wk){ if(GZ.mode!=='rest') release(); GZ.keyDir=null; }
  else if(started||GZ.keyDir){
   /* the first word: talking is toward the reader, typing is toward the box they type in */
   let x=0, y=0.8; if(!started){ const b=canvas.getBoundingClientRect(), dx=GZ.keyDir[0]-b.left-cx, dy=GZ.keyDir[1]-b.top-cy, m=0.85/(Math.hypot(dx,dy)||1); x=dx*m; y=dy*m; }
   GZ.keyDir=null; go('them',x,y,now+5000); }
  else if(GZ.mode==='lean'){ if(!p||far>1.7||Math.hypot(PTR.x-PTR.held[0],PTR.y-PTR.held[1])>0.3*Rf||now>GZ.until) release(); }
  else if(p&&far<1.6&&now-PTR.moved>=450&&PTR.held!==null&&Math.hypot(PTR.x-PTR.held[0],PTR.y-PTR.held[1])<=6){ /* that spot has had its answer */
   if(GZ.mode!=='rest'&&now>GZ.until) release(); }
  else if(p&&far<1.6&&now-PTR.moved>=450){ PTR.held=[PTR.x,PTR.y]; const m=0.85/(Math.hypot(p[2],p[3])||1)*Math.min(1,far/0.35); go('lean',p[2]*m,p[3]*m,now+9000); }
  else if(GZ.mode!=='rest'){ if(now>GZ.until) release(); }
  else if(now>=GZ.next&&!talking&&!RD.on){
   const top=addrs.filter(a=>a.sq>SQ.lo+1e-6).sort((a,b)=>b.sq-a.sq).slice(0,5);
   const pool=top.concat(addrs.filter(a=>DP.hit.has(a.i))).filter((a,i,l)=>a.lx!=null&&a.i!==GZ.addr&&l.indexOf(a)===i);
   const a=CQ!=null||DP.hit.size||SQ.hi>SQ.lo?pool[Math.floor(depthRnd()*pool.length)]:null;
   const hold=between(3000,5500);
   if(a){ go('look',0,0,now+hold); GZ.addr=a.i; }
   else{ const an=depthRnd()*TAU; go('look',Math.cos(an)*0.45,Math.sin(an)*0.45,now+hold); GZ.addr=null; }
   GZ.next=now+between(12000,25000); GZ.looks.push({t:now,addr:GZ.addr}); if(GZ.looks.length>24) GZ.looks.shift();
  }
  if(GZ.mode==='look'&&GZ.addr!==null){ const a=byI[GZ.addr]; if(a&&a.lx!=null){ const dx=a.lx-cx, dy=a.ly-cy, d=Math.hypot(dx,dy)||1, m=Math.min(0.8,0.45+0.5*d/R)/d; GZ.tx=dx*m; GZ.ty=dy*m; } }
  /* a spring: about 900 ms in with a small settle, slower and with none on the way back */
  const w=GZ.mode==='rest'?1.9:GZ.mode==='look'?2.6:3.65, z=GZ.mode==='rest'?1:GZ.mode==='look'?0.85:0.7;
  const n=Math.max(1,Math.ceil(dt/0.008)), h=dt/n;
  for(let q=0;q<n;q++){ GZ.vx+=(w*w*(GZ.tx-GZ.x)-2*z*w*GZ.vx)*h; GZ.vy+=(w*w*(GZ.ty-GZ.y)-2*z*w*GZ.vy)*h; GZ.x+=GZ.vx*h; GZ.y+=GZ.vy*h; }
 }
 /* everything the frame needs, worked out before anything is drawn. null is no depth */
 function depthStep(now,dt,t,cx,cy,Rf,R,wk,a){
  DP.fx=DP.fy=0; DP.shown=DP.on&&2*Rf>=DEPTH_MIN&&depthHost()&&a>0.001;
  if(!DP.shown) return null;
  const key=[Math.round(Rf*2),airCq().toFixed(0),airDq().toFixed(0)].join('|');
  if(key!==DP.key){ DP.key=key; depthStars(Rf); }
  DP.a=a;
  const talking=!!(lisOn||AN.hear), busy=thinking||speaking;
  if(RM){ DP.off.forEach(o=>{ o[0]=o[1]=0; }); DP.scale=1; DP.quiet=0; DP.rare=null; GZ.x=GZ.y=GZ.vx=GZ.vy=GZ.px=GZ.py=GZ.tx=GZ.ty=0; GZ.mode='rest'; GZ.next=0; return DP; }
  depthGaze(now,dt,cx,cy,Rf,R,talking,busy,wk);
  /* thinking: quieter and drawn in. speaking: open again */
  DP.quiet=clamp(thinkE/SRC_THINK_LVL,0,1)*(1-clamp(speakLvl,0,1));
  DP.scale=1-0.028*DP.quiet+0.012*speakLvl;
  const s=Rf/208, br=t*TAU/5.6;
  /* at rest it still wanders, slowly and never round, so the layers part without a pointer */
  let ux=0.35*GZ.px+0.65*GZ.x+0.1*Math.sin(br)+0.36*Math.sin(t*TAU/23), uy=0.35*GZ.py+0.65*GZ.y+0.07*Math.cos(br)+0.26*Math.cos(t*TAU/31);
  const um=Math.hypot(ux,uy); if(um>1){ ux/=um; uy/=um; }
  DP.off.forEach((o,l)=>{ o[0]=ux*DEPTH_DRIFT[l]*s; o[1]=uy*DEPTH_DRIFT[l]*s; });
  const gm=Math.max(1,Math.hypot(GZ.x,GZ.y)); DP.fx=GZ.x/gm*1.5*s; DP.fy=GZ.y/gm*1.5*s;
  /* the one rare thing: one far star slowly up and down, never while anybody is talking */
  const hush=talking||busy||RD.on||!!wk;
  if(!DP.rareNext) DP.rareNext=now+between(9000,20000);
  if(DP.rare){ DP.rare.env=hush?Math.max(0,DP.rare.env-dt/0.5):Math.min(1,DP.rare.env+dt/0.5); if(now-DP.rare.t0>DP.rare.dur||DP.rare.env<=0) DP.rare=null; }
  if(!DP.rare&&now>=DP.rareNext){ DP.rareNext=now+between(18000,40000); if(!hush) DP.rare={i:Math.floor(depthRnd()*DP.stars.length*0.45),t0:now,dur:between(6000,10000),env:1}; }
  return DP;
 }
 /* the stars. Each keeps off the seven rings, and so off their points, the orb and the gold line, fading over
    2 px so none pops as it drifts or a ring breathes */
 function depthLay(D,now,t,cx,cy,R,Rf,U,wobK){
  const P=depthPlane(t);
  const paths={}, arc=CQ==null?0:cqv/100*TAU, Ra=R*1.09, aw=Math.max(5,3*U)/2, orb=COREPR*2.09;
  const base=Math.min(1.5,D.k)*D.a*(1-0.4*D.quiet);
  const rings=[], near=[[],[],[],[],[],[],[]];
  for(let i=0;i<7;i++) rings.push(R*((i+1.6)/8)*(1+wobK*Math.sin(t*1.05-i*0.85)));
  for(const q of addrs) if(q.lx!=null&&q.br!=null) near[q.ring].push(q.lx-cx,q.ly-cy,Math.max(2.3,q.br*1.15));
  for(let i=0;i<D.stars.length;i++){ const s=D.stars[i], o=D.off[s.l];
   let x=(s.l<2?P.a*s.sx+P.c*s.sy:s.sx)*D.scale+o[0], y=(s.l<2?P.b*s.sx+P.d*s.sy:s.sy)*D.scale+o[1], rr=Math.hypot(x,y); if(rr>Rf*0.96){ x*=Rf*0.96/rr; y*=Rf*0.96/rr; rr=Rf*0.96; }
   let al=Math.min(DEPTH_AMAX,base*s.b);
   if(D.rare&&D.rare.i===i){ const u=clamp((now-D.rare.t0)/D.rare.dur,0,1), e=Math.sin(PI*u); al=mix(al,0.34*D.a,e*e*D.rare.env); }
   const m=s.d/2; let f=orb>0?clamp((Math.hypot(x-D.fx,y-D.fy)-orb-m)/3,0,1):1;
   const k=clamp(Math.round(rr/R*8-1.6),0,6), off=Math.abs(rr-rings[k]);
   f*=clamp((off-m-1.4)/2,0,1);
   if(f>0&&off<14){ const p=near[k]; for(let j=0;j<p.length;j+=3){ const dx=x-p[j], dy=y-p[j+1], gp=p[j+2]+m+0.8; if(Math.abs(dx)<gp+2&&Math.abs(dy)<gp+2) f=Math.min(f,clamp((Math.hypot(dx,dy)-gp)/2,0,1)); } }
   if(f>0&&arc>0&&Math.abs(rr-Ra)<aw+m+3){ const an=((Math.atan2(y,x)+PI/2)%TAU+TAU)%TAU; if(an<arc+0.06||an>TAU-0.06) f*=clamp((Math.abs(rr-Ra)-aw-m)/3,0,1); }
   x+=cx; y+=cy; al*=f; s.x=x; s.y=y; s.a=al; if(al<=0.006) continue;
   const lv=Math.round(al*64), key=s.l*100+lv, path=paths[key]||(paths[key]=new Path2D());
   if(s.l<2){ const w=s.d*0.89; path.rect(x-w/2,y-w/2,w,w); }
   else{ path.moveTo(x+m,y); path.arc(x,y,m,0,TAU); } }
  ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=1;
  for(const key in paths){ const l=(key/100)|0, al=(key%100)/64;
   /* a near star is out of focus: a soft disc and a smaller middle, inside its own size */
   ctx.fillStyle=`rgba(${D.col[l]},${l<2?al:al*0.55})`; ctx.fill(paths[key]); }
  for(const s of D.stars){ if(s.l<2||s.a<=0.006) continue; ctx.fillStyle=`rgba(${D.col[2]},${s.a*0.6})`; ctx.fillRect(s.x-s.d*0.22,s.y-s.d*0.22,s.d*0.44,s.d*0.44); }
  ctx.restore();
 }
 /* the galaxy, over the person's cloud and under the stars and every real thing. Turned, tilted and put
    together in a small picture of its own four times a second and copied from there every frame */
 function depthGal(D,t,cx,cy,Rf){
  const G=D.galaxy, h=FAR_M/2, step=Math.floor(t*4); if(!G) return;
  if(G.step!==step){ G.step=step; const P=depthPlane(t);
   const pane=(cv)=>{ cv.width=cv.height=FAR_M; const g=cv.getContext('2d'); g.translate(h,h); g.transform(P.a,P.b,P.c,P.d,0,0); return g; };
   const c=G.turned, d=G.turnedDark||(G.turnedDark=document.createElement('canvas'));
   pane(d).drawImage(G.dark,-h,-h,FAR_M,FAR_M);
   const g=pane(c); g.drawImage(G.lit,-h,-h,FAR_M,FAR_M); g.setTransform(1,0,0,1,0,0);
   /* the dark lanes, in front of the brighter dust, and then over the cloud behind */
   g.globalCompositeOperation='source-atop'; g.globalAlpha=0.72; g.drawImage(d,0,0);
   /* the far side of the tilted disc is a little dimmer than the near side */
   const fx=Math.sin(P.axis)*h, fy=-Math.cos(P.axis)*h, dim=DEPTH_SHAPE.tilt/90, gr=g.createLinearGradient(h+fx,h+fy,h-fx,h-fy);
   gr.addColorStop(0,`rgba(0,0,0,${dim*1.1})`); gr.addColorStop(0.6,'rgba(0,0,0,0)'); g.globalAlpha=1; g.fillStyle=gr; g.fillRect(0,0,FAR_M,FAR_M);
   g.globalCompositeOperation='source-over'; g.globalAlpha=0.5; g.drawImage(d,0,0); g.globalAlpha=1;
   /* gone before the gold line */
   g.globalCompositeOperation='destination-in'; const v=g.createRadialGradient(h,h,FAR_M*0.3,h,h,FAR_M*0.43); v.addColorStop(0,'#000'); v.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=v; g.fillRect(0,0,FAR_M,FAR_M);
   /* its opacity is put on here, and then the rim goes dark over it and the cloud, which is what makes the
      middle far away. Both in one picture, so a frame pays for one copy */
   /* on a phone's circle the warm light inside the flower is taken down, so the flower stays first and nothing
      washes it. The warm core round it keeps its light */
   if(Rf<185){ const o=g.createRadialGradient(h,h,0,h,h,FAR_M*0.15); o.addColorStop(0,'rgba(0,0,0,0.92)'); o.addColorStop(0.65,'rgba(0,0,0,0.92)'); o.addColorStop(1,'rgba(0,0,0,0)');
    g.globalCompositeOperation='source-atop'; g.fillStyle=o; g.fillRect(0,0,FAR_M,FAR_M); g.globalCompositeOperation='destination-in'; }
   g.globalAlpha=Math.min(1,DEPTH_GAL*D.k); g.fillStyle='#000'; g.fillRect(0,0,FAR_M,FAR_M); g.globalAlpha=1;
   g.globalCompositeOperation='source-over'; const m=g.createRadialGradient(h,h,h*0.46,h,h,h); m.addColorStop(0,'rgba(0,0,0,0)'); m.addColorStop(0.55,'rgba(0,0,0,0.46)'); m.addColorStop(1,'rgba(0,0,0,0.82)'); g.fillStyle=m; g.fillRect(0,0,FAR_M,FAR_M); }
  const w=Rf*D.scale, ox=cx+(D.off[0][0]+D.off[1][0])/2, oy=cy+(D.off[0][1]+D.off[1][1])/2;
  ctx.save(); ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=Math.min(1,D.a*(1-0.25*D.quiet)); ctx.imageSmoothingEnabled=true;
  ctx.drawImage(G.turned,ox-w,oy-w,2*w,2*w); ctx.restore();
 }
 function depthState(o){
  if(o!==undefined){ if(typeof o==='object'){ if(o.log!==undefined) DP.log=o.log?[]:null; if(o.k) DP.k=o.k; if(o.galaxy!==undefined) DP.noGal=!o.galaxy; } else DP.on=!!o; paint(performance.now()); }
  return {order:DP.log?DP.log.slice():[],on:DP.on,k:DP.k,shown:DP.shown,amax:DEPTH_AMAX,drift:DEPTH_DRIFT.slice(),dpr:DPR,rf:Rf,
   stars:DP.shown?DP.stars.map(s=>({x:s.x*DPR,y:s.y*DPR,r:s.d/2*DPR,a:s.a,l:s.l})):[],
   off:DP.off.map(v=>v.slice()),flower:[DP.fx,DP.fy],scale:DP.scale,quiet:DP.quiet,rare:DP.rare?{i:DP.rare.i,dur:DP.rare.dur}:null,
   gaze:{mode:GZ.mode,x:GZ.x,y:GZ.y,addr:GZ.addr,next:GZ.next},looks:GZ.looks.map(l=>Object.assign({},l))};
 }
 const FAR_K=.36, FAR_M=256;
 let AIRON=true;   // the gates paint once without the cloud to read a star on bare black
 const FAR={x:null};
 function farLay(fog,fg,cx,cy,R,Rf,U,t,a){
  if(!FAR.x){ const c=document.createElement('canvas'); c.width=c.height=FAR_M; FAR.x=c.getContext('2d'); }
  const x=FAR.x;
  x.setTransform(1,0,0,1,0,0); x.globalCompositeOperation='source-over'; x.globalAlpha=1; x.clearRect(0,0,FAR_M,FAR_M);
  x.globalCompositeOperation='lighter'; x.imageSmoothingEnabled=true; x.imageSmoothingQuality='high';
  if(FOG.prev&&FOG.fade<1){ x.globalAlpha=1-FOG.fade; x.drawImage(FOG.prev,0,0,FAR_M,FAR_M); }
  x.globalAlpha=FOG.fade*nebRoom(); x.drawImage(fog,0,0,FAR_M,FAR_M);
  const neb=nebLay(t); if(neb){ x.globalAlpha=NEB_K*(1-.35*nebTop()); x.drawImage(neb,0,0,FAR_M,FAR_M); }
  /* depth, and its own colour: the thin parts of the cloud fall away (it is laid over itself), and it is
     deepened to the room's colour, which shows far more for the light it adds, so a star on it keeps its
     contrast. Faded out before the gold ring, which then stands on the bare face. */
  x.globalCompositeOperation='multiply'; x.globalAlpha=.6; x.drawImage(x.canvas,0,0); x.globalAlpha=1;
  x.fillStyle=NEBU.tint||'#fff'; x.fillRect(0,0,FAR_M,FAR_M); x.fillRect(0,0,FAR_M,FAR_M);
  x.globalCompositeOperation='destination-in'; { const g=x.createRadialGradient(FAR_M/2,FAR_M/2,FAR_M*.3,FAR_M/2,FAR_M/2,FAR_M*.43);
   g.addColorStop(0,'#000'); g.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=g; x.fillRect(0,0,FAR_M,FAR_M); }
  x.globalAlpha=1; x.globalCompositeOperation='source-over';
  /* inside its own save, so the smoothing asked for here is not left on for the glows drawn after it,
     which would then differ with the cloud and without it */
  ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=a*FAR_K*(1-.4*nebTop()); ctx.imageSmoothingEnabled=true; ctx.imageSmoothingQuality='high';
  ctx.drawImage(x.canvas,cx-Rf,cy-Rf,Rf*2,Rf*2); ctx.restore();
  /* what is in front, on the bare face */
  ctx.save(); ctx.globalAlpha=a; ctx.fillStyle=ctx.strokeStyle=fg; ctx.beginPath();
  const dot=(px,py,r)=>{ ctx.moveTo(px+r,py); ctx.arc(px,py,r,0,TAU); };
  for(const q of addrs){ if(q.lx!=null&&q.br!=null) dot(q.lx,q.ly,Math.max(2.3,q.br*1.15)); }
  if(COREPR>0) dot(cx+DP.fx,cy+DP.fy,COREPR*2.09);
  ctx.fill();
  if(CQ!=null&&cqv>0){ ctx.beginPath(); ctx.arc(cx,cy,R*1.09,-PI/2,-PI/2+cqv/100*TAU); ctx.lineWidth=Math.max(5,3*U); ctx.lineCap='round'; ctx.stroke(); }
  ctx.restore();
 }
 function fogSchedule(){
  if(FOG.pend) return; FOG.pend=true;
  if(typeof requestIdleCallback==='function') requestIdleCallback(fogBuild,{timeout:1500}); else setTimeout(fogBuild,300);
 }
 /* the only work done per frame: a key compare. A build is asked for, never made, here. */
 function fogLayer(){
  if(typeof EnvFX==='undefined'||Rf<40) return null;
  const g=Math.max(8,Math.ceil(Math.round(2*Rf)/FOG_STEP)), key=[g,airCq().toFixed(2),airDq().toFixed(2)].join('|');
  if(key!==FOG.key){ FOG.want=key; fogSchedule(); }
  if(!FOG.cv) return null;
  const k=RM?1:clamp((performance.now()-FOG.t0)/320,0,1); FOG.fade=1-(1-k)*(1-k);
  if(k>=1) FOG.prev=null;
  return FOG.cv;
 }
 function sizeVar(){ const hp=canvas.parentNode; if(hp&&hp.style) hp.style.setProperty('--sf-d',(2*Rf).toFixed(1)+'px'); }
 function show(host){ const moved=canvas.parentNode!==host; if(moved) host.appendChild(canvas); canvas.hidden=false; if(moved) sizeVar();
  wakeFlag=true;
  if(!running){ running=true; prevNow=null; lastPaintTs=-9e9; nextDelay=0; raf=requestAnimationFrame(draw); }
  else if(moved) refit();
  return true; }
 /* A HOST THAT CHANGED SIZE UNDER THE CANVAS, painted at its new size now
    rather than on the next frame (paint, above). uniMount calls it after
    moving the face's whole widget, which leaves the canvas's own parent
    where it was, so show() alone cannot see the move. */
 function refit(){ if(!running||canvas.hidden) return; if(canvas.clientWidth!==W0||canvas.clientHeight!==H0) paint(performance.now()); }
 function mount(host){ if(!host) return false; if(lent) return true; return show(host); }
 function pause(){ if(lent) return; running=false; cancelAnimationFrame(raf); canvas.hidden=true; if(FRAME_PROFILE)FRAME_PROFILE.previous=null; }
 function take(host){ if(!host) return false; lent=host; return show(host); }
 function give(){ lent=null; }
 /* CALL THE BEAT. The lock's own move, beat(now,1.35);pPh=0, starts a beat at
    once; this one only brings the next beat forward to where its 12 percent
    anticipation begins, so the centre draws in and then releases on the
    face's own curve. Answers how long, in ms, until that beat lands, read
    off the period the last frame used. A beat already inside its
    anticipation is left where it is, and reduced motion has no beat. */
 function cue(){ engaged=true; if(RM) return 0; pPh=Math.max(pPh,0.88); return Math.round((1-pPh)*curPeriod*1000); }
 /* DROP THE READING AT ONCE. A reading normally leaves on its own: closed,
    held for HOLD, then released over 2.2 seconds, about fourteen seconds in
    all. The intro's example must not still be on the face when the
    Journal's own first reading is due, or a person's first words would
    land on rings still lit by a stranger's, so everything the reading left
    on the face goes in one call: its word clock, its seats and their
    timers, both layers of the reading, the flares and squash its hits
    left, and the hold. RD.id moves, so a closeStory or resolve still
    queued for the old reading finds it gone. The voice is not touched: it
    is the product's one voice, and ends on its own element's events. */
 function clear(){
  wordTimers.forEach(clearTimeout); wordTimers=[]; clearTimeout(holdTimer); holdTimer=0;
  for(const k in RD.seats) clearTimeout(RD.seats[k].timer);
  RD.id++; RD.on=false; RD.closed=false; RD.seats={}; RD.order=[]; RD.imp={}; RD.hk={};
  for(const k in resFx) delete resFx[k]; rawFx.length=0;
  for(const k in flares) delete flares[k]; for(const k in squash) delete squash[k];
  readE=0; engaged=speaking; stateWord=speaking?'Answering':IDLE; think(false); }
 readAddrs();
 /* rest and wake, ui/intro.js. Going to rest it paints once, so the size and
    the rim are the ones the film lands on; waking it paints at once */
 function rest(on){
  on=!!on; if(on===REST) return;
  const live=running&&!canvas.hidden;
  if(on){ REST=true; STALE=true; if(live) paint(performance.now()); }
  else{ REST=false; wakeFlag=true; prevNow=null; if(live) paint(performance.now()); } }
 window.SrcFace={red:()=>redNames.slice(),answer:ANSWER,mount,pause,sync,read,voice,voiceEnd,cue,clear,take,give,intro,touch,refit,listen,think,frameProfile,rest,
  key:()=>KEY,
  /* what the gates read for the instrument rim: where it is, off the face's own radius */
  inkRead:()=>rimInkRead(),
  rim:()=>(REST&&(fit(),STALE)&&paint(performance.now()),{on:RIMON, rf:Rf, w:W0, h:H0, dpr:DPR, r1:Rf*RIM_R1, r2:Rf*RIM_R2, t0:Rf*RIM_T0, t1:Rf*RIM_T1, t2:Rf*RIM_T2, n:RIM_N, ink:RIMINK, core:{pr:COREPR, rot:COREROT}}),
  fog:()=>({on:!!(FOG.cv&&Rf>=40), key:FOG.key, cq:CQ==null?null:cqTo, dq:dqTo, gain:FOG.gain, peak:FOG.peak, builds:FOG.builds, cap:FOG_CAP, cv:FOG.cv}),
  depth:depthState,
  dome:on=>{ if(on!==undefined){ DOMEON=!!on; paint(performance.now()); } return {r:COREPR*2*1.045,on:DOMEON}; },
  air:on=>{ if(on!==undefined){ AIRON=!!on; paint(performance.now()); } return AIRON; },
  stars:()=>addrs.filter(a=>a.lx!=null&&a.br!=null).map(a=>({x:a.lx*DPR,y:a.ly*DPR,r:a.br*DPR})),
  nebula:()=>({k:NEB_K, on:!!(NEBU.tx&&FOG.cv&&Rf>=40), cq:NEBU.cq, cv:NEBU.mix?NEBU.mix.canvas:null}),
  plan:t=>{ const q=plan(t); return q?{words:q.words.slice(),hits:q.hits.map(h=>Object.assign({},h))}:null; },
  /* what the gates read, the way window.Uni exposes chakraTags */
  state:()=>({resting:REST,paints:PAINTS,voice:VX.m,rings7:Array.from(attR),ticks:VX.tick,word:stateWord,engaged,thinking,lis:speakLvl,listen:lisOn,act:actE,breath:attC,W:W0,H:H0,running,speaking,cq:CQ,hi:hiE,addrs:addrs.length,rm:RM,
   rings:ringList.map(l=>l.length),
   locked:[...LOCKED],rungs:{sab:CH.sabs.length,cx:CH.cxs.length,hy:CH.hys.length,sup:CH.sups.length},
   trace:CH.sabs[sabIdx]?{nm:CH.sabs[sabIdx].nm,parts:CH.sabs[sabIdx].parts.slice()}:null,
   seats:Object.keys(resFx).map(k=>({seat:SEATNM[k],fet:resFx[k].fet,say:resFx[k].say,addrs:resFx[k].addrs.slice()})),
   /* a reading in flight that has not resolved a seat yet is still a
      reading: what a gate reads to know clear() left nothing behind */
   reading:RD.on, held:Object.keys(RD.seats).length, lent:!!lent, host:canvas.parentNode?canvas.parentNode.id||canvas.parentNode.className||'':'',
   voiceWord:VO?VO.idx:-1,voiceWaves:waves.length,
   /* the intro's clock on the last frame, null when none is running */
   intro:IN?IN.last:null,
   wake:IN&&IN.seen?{kind:IN.kind,left:IN.left,t:IN.last,k:IN.seen.k,r:IN.kind==='breath'?1:lightR(IN.last,IN.W),flower:IN.seen.flower,fired:IN.fired,
    rings:[0,1,2,3,4,5,6].map(i=>IN.seen.ring(0.1*(i+1.6))),bright:[0,1,2,3,4,5,6].map(i=>IN.seen.bright?IN.seen.bright(i):0)}:null})};
})();
