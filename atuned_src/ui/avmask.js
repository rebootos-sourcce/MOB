/* ============================================================
   THE MASKS BESIDE THE AVATAR, 6 December. His words, rejecting the pill
   layout in full: "So the avatar and the masks are on the same center
   screen. The avatar silhouette is to the left, the masks are to the right.
   Pertinent information goes in the left rail. Summary information goes in
   the right."

   THE PILL LAYOUT IS WHAT THIS REPLACES. From 21 November to today Avatar
   and Masks were two pills, and pressing Masks threw the figure away and
   drew five small signs and a text card on an empty stage (the outside
   audit of 5 December graded that stage F). A person could never see the
   body and the masks worn over it at once, which is the one thing a mask
   means: a way of showing up, worn over named points of that body. So the
   Masks pill is gone and this renderer stands in the right half of the
   Avatar's own stage, beside the figure, always.

   THE SHAPE IS HIS OWN DIRECTION FOR THE MASKS, round MX: "all five masks as
   small icons on the left hand side ... it gives us we can maximize the rest
   of that space". A column of five signs, Child on top (round MZ, "Child on
   top"), and one large hero for the mask picked. The signs are the Character
   page's own (chMaskSvg, ui/character.js), arc and all, so a mask never
   looks one way here and another there. Under 720 of the half's own width
   the column becomes a row over the hero, his phone answer in the same
   round: "small icons, when you press one, it shows it in the large hero
   area", and DESIGN-masks.md's measured breakpoint for the rail.

   THE HERO IS THE EIGHT BIT MASK HE ASKED FOR AT KW: "Kind of eight bit.
   And each pixel represents a story and each cluster represents a saboteur
   that makes up the shadow." That reading already exists, once, in
   bmMaskRead (ui/map.js), which the Body figure's own mask patches draw
   from. It is CALLED here and not copied: a second grouping of stories into
   saboteurs is a second answer that can disagree with the Body tab about
   which story is under which mask. bmMaskRead lays stories into columns
   four places tall, so the hero's circle of places is cut into bands four
   rows deep and the bands are handed over as one long run of columns,
   left to right and top to bottom. Its blocks, its clear column between
   two saboteurs and its loose stories on alternate places all hold as
   written; where a block meets the circle's edge or the end of a band it
   carries on in the next column, exactly as it does where the Body's
   silhouette takes a place out of a patch.

   Around the squares, the charge arc, read the way the Character page and
   the old Masks pill read it (avMaskLoad, ui/avatarui.js), so a worked
   example, which has no stories and so no lit square, still shows how much
   its mask carries. An unread profile shows the empty grid and an empty
   arc: the shape a mask will fill is there before any of it is filled,
   which is the Body patch's own rule.

   WHAT IS SAID ABOUT A MASK IS NOT HERE. The hero carries the mask's name
   and its charge and nothing else; who it is worn over, its stories and its
   saboteurs are the left rail's Mask section (avMkInPaint), the pertinent
   information for the thing picked, his split. A hover or focus on a sign
   in the column shows that mask in the rail without picking it, and leaving
   puts the picked one back.
   ============================================================ */
var AVMK={hov:null, sab:null, geo:null, ks:{}, shown:null, lk:null, prev:null};
/* sixteen places across the circle: the hero is drawn at about 330 pixels
   at 1600 with both rails open, which puts a place near 14 pixels square,
   the size the round MX/MY addendum measured as reading as pixels and not
   as texture. The grid's radius stops short of the arc's track at 26. */
var AVMK_N=16, AVMK_R=19, AVMK_ROWS=4, AVMK_PHI=(1+Math.sqrt(5))/2;
/* THE FACE APERTURE, AVF-30, 10 December. The places stood in a stepped
   circle, which is a coin and not a face: a mask is worn on a face, and the
   Character page's own signs (chMaskSvg) already put each mask's sign inside
   a disc and an arc, so the face lives inside that same disc and arc here and
   the two never disagree about what the round is.

   A superellipse whose exponent is set per row, the art director's spec, i
   rows from the vertical centre: k = 1+2i/5 over the brow and k = phi^(-i/5)
   under it. i is measured upward, the way the spec writes it, so it is
   negative under the centre and phi^(-i/5) climbs from 1.05 toward 2 at the
   chin, while the brow climbs from 1.2 to 3.6. The spec's own sentence put
   1+2i/5 under the centre, and built that way the face came out upside down,
   measured on this grid: a larger exponent makes a row SQUARER, so wider, and
   the ramp that grows fastest squared the chin to 4 and pinched the brow to a
   diamond. The two ramps are the spec's to the digit; only the half each one
   governs is the one its intent names, a wide brow over a narrowing chin.
   166 places against the circle's 164, so bmMaskRead's capacity does not
   shrink, and the top and bottom rows stay empty, as they were. */
function avmkExp(i){return i>0?1+2*i/5:Math.pow(AVMK_PHI,-i/5);}
function avmkGeo(){
 if(AVMK.geo)return AVMK.geo;
 var s=2*AVMK_R/AVMK_N, cols=[], sl=[];
 for(var band=0;band*AVMK_ROWS<AVMK_N;band++){
  for(var cx=0;cx<AVMK_N;cx++){var col=[];
   for(var j=0;j<AVMK_ROWS;j++){var ry=band*AVMK_ROWS+j;
    var x=30-AVMK_R+(cx+.5)*s, y=30-AVMK_R+(ry+.5)*s;
    /* a place is in when its whole square is inside the outline, so the edge
       reads as stepped and never as squares cut by a curve */
    var dx=Math.abs(x-30)+s/2, dy=Math.abs(y-30)+s/2, k=avmkExp((AVMK_N-1)/2-ry);
    if(Math.pow(dx/AVMK_R,k)+Math.pow(dy/AVMK_R,k)>1)continue;
    var p={x:x, y:y, i:band*AVMK_N+cx, j:j, q:sl.length, band:band};
    sl.push(p); col.push(p);}
   col.byJ={}; col.forEach(function(p){p.c=cols.length; col.byJ[p.j]=p;});
   if(col.length)cols.push(col);}}
 return AVMK.geo={s:s, sl:sl, cols:cols};}
/* one record per mask, because bmMaskRead memoises its reading on the
   record it is handed; the places are shared and never written to */
function avmkK(m){
 var G=avmkGeo(), k=AVMK.ks[m.nm];
 if(!k||k.m!==m)k=AVMK.ks[m.nm]={nm:m.nm, m:m, sl:G.sl, cols:G.cols, rd:null};
 return k;}
function avmkRead(m,r){
 if(typeof bmMaskRead!=='function'||!r||r.unread)return {px:[], cl:[], loose:0, n:0, over:0, at:{}, wref:0, sid:{}};
 return bmMaskRead(avmkK(m),r);}
function avmkPl(n,one,many){return n+' '+(n===1?one:many);}
/* bmMaskRead hands a saboteur's colour as the rgb triple its canvas paints
   with, and the svg and the rail want a colour string: the first cut wrote
   the triple straight into stroke and border, which a browser drops, so the
   frames and the row edges drew in nothing and the default grey */
function avmkCol(c){return (c&&c.length===3&&typeof bmRgba==='function')?bmRgba(c,1):(c||'var(--edge-2)');}
/* the story's own words. bmMaskRead keeps the entry's index and its time,
   not its text, so the text is read off the record the index points at */
function avmkText(s){
 var e=(typeof CURP!=='undefined'&&CURP&&CURP.story&&CURP.story.entries||[])[s.ei];
 return String((e&&e.text)||'').replace(/\s+/g,' ').trim();}
/* the hero: the arc, the empty places faint, a lit place per story, and a
   frame round each saboteur's block in that saboteur's line colour, the
   Body patch's own three marks at hero size */
/* THE BEING UNDER THE MASK, 10 December, the creative review's own
   convergent finding, four seats independently: "over one constant
   luminous being", "underlying illumination stays constant under the
   obstruction... clearing removes active cells, revealing the light."
   Before this, an unlit place drew the mask's own faint hue and a lit
   (carrying) place drew it bright, so a loaded mask glowed and a cleared
   one went dark -- the grammar inverted, and a cleared mask read the same
   as an unread one, which both TDD 5.2/8 and this review's own measurement
   forbid. AVMK_LIGHT is the one shared light every mask reveals, warm and
   constant, never a seat hue and never mask specific -- "one constant
   luminous being" is one being, not five. A carrying place now draws the
   mask's own hue, MIXED DOWN toward the stage ground (--av-disc), as what
   sits over that light. An unread place draws neither: a plain neutral
   edge, so "nothing is known yet" never reads as "this is cleared."

   CORRECTED same day: the first pass left the carrying fill at the hue
   itself and let CSS opacity do the darkening (ui/avatarui.js, .avmk-px.on),
   which the art director's own measurement caught as backwards -- opacity
   .88 over a near black backing stays close to the hue's own luminance,
   and on all seven seat colors that is BRIGHTER than the light, 1.03 to
   1.54 to one. Obstruction has to read darker than what it covers. The
   fill itself is mixed down now, 24 percent hue into the ground, the one
   fraction that clears 3 to 1 against the light on the two worst seats
   (Solar, Heart) with margin; CSS opacity on .on is full now, the colour
   carries the darkness, not the alpha. */
var AVMK_LIGHT='#F2E6C4';
/* THE RAMP INSIDE THE OBSTRUCTION, AVF-27, 11 December. A carrying place was
   one flat 24 percent whatever the story under it still held, because
   bmMaskRead dropped the amount; it hands each story's weight now (s.w, and
   the record's heaviest as rd.wref, bmStoryWeigh in ui/map.js). The heaviest
   story draws 10 percent hue into the ground, the lightest still carrying
   draws the 24 above, so more charge reads as more obstruction, darker, and a
   story thinning under release moves toward the light it is about to show.

   24 IS THE CEILING AND NOT A MIDPOINT. Measured, the way the fraction above
   was measured: the light at the place's own .55 over the disc ground
   (BMC.stage), against the hue mixed into that ground, over all seven seat
   colours. Contrast only rises as the hue fraction falls, because every seat
   colour is lighter than the ground on all three channels, so every value
   from 10 to 24 clears the floor the worst seat clears at 24: Solar 3.11 to
   one at 24 and 4.37 at 10, Heart 3.14 and 4.39. A ramp that went above 24
   for a light story would have crossed under 3 to 1 on those two seats at
   30. Under 10 the mask's own hue is gone into the ground and a carrying
   place reads as a hole and not as that mask's shadow. */
var AVMK_MIXLO=10, AVMK_MIXHI=24;
function avmkMix(s,ref){
 var t=(ref>0&&s&&s.w>0)?Math.max(0,Math.min(1,s.w/ref)):1;
 return (AVMK_MIXHI-(AVMK_MIXHI-AVMK_MIXLO)*t).toFixed(1)+'%';}
function avmkHero(m,r,unread){
 var c=CHC.maskCols(m), ld=avMaskLoad(m,unread), rd=avmkRead(m,r), G=avmkGeo(), s=G.s;
 var R=26, C=2*Math.PI*R, id=m.nm.replace(/\W/g,'');
 var o='<svg class="avmk-hsvg" viewBox="0 0 60 60" aria-hidden="true"><defs>'
  +'<linearGradient id="avmhlg'+id+'" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient>'
  /* ONE DECLARED LIGHT, upper left. This said it sat where the figure's
     aura reads; the aura was moved here to match and moved back the same
     day, because the aura is a reading and not a light (.avf-aura,
     ui/avatarui.js), so the two no longer share a position and never
     should. */
  +'<radialGradient id="avmhrg'+id+'" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="'+AVMK_LIGHT+'" stop-opacity=".22"/><stop offset="1" stop-color="'+AVMK_LIGHT+'" stop-opacity="0"/></radialGradient></defs>'
  /* the back disc on the stage's one disc ground (--av-disc, avHero), so
     the hero and the figure's lens beside it are one lighting in Snow too */
  +'<circle cx="30" cy="30" r="28.4" style="fill:var(--av-disc,var(--sunk))"/>'
  +'<circle cx="30" cy="30" r="28.4" fill="url(#avmhrg'+id+')"/>'
  +'<circle cx="30" cy="30" r="'+R+'" fill="none" stroke="url(#avmhlg'+id+')" stroke-width="1" opacity=".35"/>'
  /* no arc at all when nothing is carried: a dash of nought with a round
     cap still draws a dot at twelve o'clock, measured on a blank profile,
     which reads as a charge of one */
  +(ld?'<circle class="avmk-ld" cx="30" cy="30" r="'+R+'" fill="none" stroke="url(#avmhlg'+id+')" stroke-width="1.8" stroke-linecap="round" transform="rotate(-90 30 30)"'
  +' stroke-dasharray="'+(C*ld).toFixed(2)+' '+C.toFixed(2)+'"/>':'');
 var gap=s*.16, w=s-gap, box={}, gone=avmkCleared(m,rd,unread);
 G.sl.forEach(function(p){var i=rd.at[p.q], lit=i!=null;
  /* unread: a plain neutral place, nothing known yet. carrying: the mask's
     own hue, the obstruction. otherwise (a real record, cleared or simply
     never touched here): the shared light, showing through. */
  var fill=unread?'var(--edge-2)':(lit?'color-mix(in srgb,'+c[1]+' '+avmkMix(rd.px[i].s,rd.wref)+',var(--av-disc,var(--sunk)))':AVMK_LIGHT);
  o+='<rect class="avmk-px'+(lit?' on':'')+(unread?' unread':'')+'" x="'+(p.x-w/2).toFixed(3)+'" y="'+(p.y-w/2).toFixed(3)+'" width="'+w.toFixed(3)+'" height="'+w.toFixed(3)+'"'
   +(lit?avmkAddrAttr(rd.px[i].s):'')+' style="fill:'+fill+'"/>';
  var q=lit?rd.px[i].c:-1;
  /* a block can run past the end of a band into the next, so a frame is
     one per saboteur per band, never one box spanning the gap between */
  if(q>=0){var key=q+'|'+p.band, b=box[key]||(box[key]={q:q, b:[1e9,1e9,-1e9,-1e9]});
   b.b[0]=Math.min(b.b[0],p.x-s/2); b.b[1]=Math.min(b.b[1],p.y-s/2); b.b[2]=Math.max(b.b[2],p.x+s/2); b.b[3]=Math.max(b.b[3],p.y+s/2);}});
 Object.keys(box).forEach(function(key){var x=box[key], cl=rd.cl[x.q], on=AVMK.sab===cl.nm;
  o+='<rect class="avmk-cl'+(on?' on':'')+'" data-avmkcl="'+esc(cl.nm)+'" x="'+(x.b[0]-.35).toFixed(3)+'" y="'+(x.b[1]-.35).toFixed(3)+'"'
   +' width="'+(x.b[2]-x.b[0]+.7).toFixed(3)+'" height="'+(x.b[3]-x.b[1]+.7).toFixed(3)+'" style="stroke:'+avmkCol(cl.col)+'"/>';});
 /* the rims last, over the frames, so a place that cleared inside a block
    is not drawn under that block's own outline */
 G.sl.forEach(function(p){if(!gone[p.q])return;
  o+='<rect class="avmk-clr" x="'+(p.x-w/2).toFixed(3)+'" y="'+(p.y-w/2).toFixed(3)+'" width="'+w.toFixed(3)+'" height="'+w.toFixed(3)+'" style="stroke:'+AVMK_LIGHT+'"/>';});
 return o+'</svg>';}
/* THE PLACE AND THE BODY ARE ONE ADDRESS, AVF-28, 10 December. A lit place
   is a story, and bmMaskRead already hands back the addresses that story
   landed on under this mask (s.ids, keyed by the engine's own node id), so
   the place carries those ids and the seats BY says they sit on. The figure
   beside it has seven points, one per seat and not one per address
   (avFigPts), so the link is drawn at the seat: a place lights the points of
   the seats its story sits on, a point lights every place with a story on
   its seat. The ids ride along so a later per address figure can match on
   them without a second lookup. */
function avmkAddrAttr(s){
 var ids=Object.keys(s&&s.ids||{}), seats=[];
 ids.forEach(function(i){var n=BY[i]; if(n&&seats.indexOf(n.b)<0)seats.push(n.b);});
 /* and the story's own id, AVF-37, so a place can be matched to the same
    story on the next paint wherever the re-centring has moved it */
 return (s&&s.id!=null?' data-avsid="'+esc(String(s.id))+'"':'')
  +(ids.length?' data-avaddr="'+ids.join(' ')+'" data-avseat="'+esc(seats.join(' '))+'"':'');}
/* THE MOMENT A PLACE CLEARS, AVF-32, 10 December. Nothing drew a story
   leaving the shadow: a place simply went from the mask's hue to the light
   on the next paint, which reads as a redraw and not as a release. Each
   place that was carrying on the last paint of THIS mask, for THIS person,
   and is not carrying now gets one rim in the light, once.

   THREE WAYS IT COULD LIE, AND WHAT STOPS EACH. bmMaskRead centres the
   blocks on every read, so a story ADDED can shift a block a column and
   leave a place dark that nobody released; the rim therefore fires only
   when a story that was under this mask before is under it no more. The
   same centring means one story released can darken three places while two
   others light, measured on Lance 15's Adult mask, so a rim on every place
   that went dark drew three rims for one release; there is one rim per
   story that left. And a first paint, a mask picked, a person changed or an
   unread reading has no last paint to compare with, so it resets and never
   fires. Reduced motion and Quiet draw no rim at all: the beat's end state
   is the light the place already shows.

   ON THAT STORY'S OWN SQUARE, AVF-37, 11 December. Until today a story was
   matched across two paints by its entry index and its rim went to the
   nearest place that had gone dark, because nothing said which square on
   the last paint was which story once the blocks re-centred: the honest best
   that reading allowed, and said so here. bmMaskRead carries the entry's own
   id now (s.id, traceStoryIds, the time it was written), so the last paint
   is remembered as id to square, a story that left is found by that id and
   not by an index that moves when an entry before it goes (and not by the
   squares drawn either: a story a new one pushed past the patch's room is
   still under the mask, rd.sid, and is not a release), and its rim is
   drawn on the square that story itself stood on. That square may hold a
   neighbour by now, shifted in by the re-centring; the rim still marks
   where the story that cleared was, which is the one thing it says. */
function avmkCleared(m,rd,unread){
 var P=AVMK.prev, me=(typeof CURP!=='undefined')?CURP:null, out={}, at={};
 rd.px.forEach(function(x){if(x.s&&x.s.id!=null)at[x.s.id]=x.p.q;});
 if(!unread&&P&&P.nm===m.nm&&P.who===me&&!(typeof rbStill==='function'&&rbStill()))
  Object.keys(P.at).forEach(function(id){if(!(id in (rd.sid||at)))out[P.at[id]]=1;});
 AVMK.prev=unread?null:{nm:m.nm, who:me, at:at};
 return out;}
/* one seat list lit on both sides, or none. Matched on the space separated
   list each side carries, so a place on two seats lights both points */
function avmkLink(seats){
 AVMK.lk=seats||null;
 var want=seats?seats.split(' '):[];
 document.querySelectorAll('#avbody [data-avseat]').forEach(function(el){
  var mine=(el.getAttribute('data-avseat')||'').split(' ');
  el.classList.toggle('lk',want.some(function(b){return mine.indexOf(b)>=0;}));});}
/* THE PERSON'S OWN WORDS, 10 December, TRIED under the hero and REVERTED
   same day. The narrative finding stands -- a person arrives carrying
   something, and the first thing this stage shows them should be their own
   sentence -- but the hero was the wrong place for it: the art director's
   review caught that a paragraph in one column of a two-column stage
   (align-items:center, one shared horizon) shifts that column's own centre
   up by half the paragraph's height, so the hero and the rail stop sharing
   a horizon and stop reading as one weight. The brief's own reject list
   already names "extra explanations below the center." The rail's Mask
   section (avMkInHTML, below) already prints the stories under their
   saboteur once opened, which is where this belongs; defaulting that row
   open on arrival, so the quote shows without a click, is real and wanted
   but is its own small change, not folded in here. */
/* the column of five and the hero, the right half of the Avatar's stage */
function avMaskStage(st){
 if(typeof MASKS_READ==='undefined'||typeof chMaskSvg!=='function'||typeof CHC==='undefined')return '';
 /* A PAST FRAME IS NOT A READING OF THE MASKS, AVF-35. avhStage hands a
    reading that kept seven clear shares and nothing per mask, and every read
    below goes to the live charge (avMaskLoad reads S.charge, bmMaskRead reads
    W), so at a past stop each would draw today under that date. It draws the
    not-recorded grid instead, the unread look, and says why in its label. */
 var was=!!(st.r&&st.r.past);
 var unread=!st.r||!!st.r.unread||was, pick=avMaskPick(), col=CHC.maskCols(pick), ld=avMaskLoad(pick,unread);
 return avmkHeroWrap(st,was,unread,pick,col,ld);}
/* THREE GROUPINGS, ONE RENDERER, AVF-S4a (AVF-23's three), 11 December.
   Not superseded by AVF-30: the face aperture is the shape of one mask's
   places, and this is the order of the five signs. Begun on 6 December on
   branch avatar-finish-6dec (5b296bcb) as rows against the pill layout; the
   picker is one row of five in a rail now, so each grouping is an order:
     age     MASKS_READ's own, Child first, his round MZ ruling
     body    by where each is worn, crown end first, the figure's top down
     charge  the heaviest first, a tie kept in age order
   AVMK_GROUP ships age, the team's pick, open to correction: the picker is
   a control, and charge would move a sign out from under a finger whenever
   a release moved the numbers. The blind score the plan asked for needs
   people, so it is not claimed here. */
var AVMK_GROUP='age';
function avmkSeat(m){var ix=m.b.map(function(b){return BANDS.indexOf(b);}).filter(function(i){return i>=0;});
 return ix.length?ix.reduce(function(a,i){return a+i;},0)/ix.length:0;}
function avmkOrder(kind,unread){
 var L=MASKS_READ.slice(), at=function(m){return MASKS_READ.indexOf(m);};
 if(kind==='body')L.sort(function(a,b){return avmkSeat(b)-avmkSeat(a)||at(a)-at(b);});
 else if(kind==='charge')L.sort(function(a,b){return avMaskLoad(b,unread)-avMaskLoad(a,unread)||at(a)-at(b);});
 return L;}
/* the five signs, for the Mask section's picker */
function avmkSigns(unread){
 var pick=avMaskPick();
 return '<div class="avmk-rail" role="group" aria-label="The five masks">'+avmkOrder(AVMK_GROUP,unread).map(function(m){var on=m.nm===pick.nm, c=CHC.maskCols(m), l=avMaskLoad(m,unread);
  return '<button type="button" class="chp-mk" data-avmask="'+esc(m.nm)+'" aria-pressed="'+on+'"'
   +' aria-label="'+esc(maskSay(m.nm))+' mask" data-tip-t="'+esc(maskSay(m.nm))+'" data-tip="'+esc(avMaskTip(m,l,unread))+'"'
   +' style="--mc1:'+c[0]+';--mc2:'+c[1]+';--c:'+c[0]+'">'+chMaskSvg(m,'avm',l)+'</button>';}).join('')+'</div>';}
function avmkHeroWrap(st,was,unread,pick,col,ld){
 var R=was?null:st.r, rd=avmkRead(pick,R), p=unread?0:pct('portion',ld);
 var say=maskSay(pick.nm)+' mask. '+(was?'Not kept in this saved reading.':unread?'Nothing read yet.'
  :(p?fmtPct('portion',ld)+' charged. ':'Carrying nothing. ')+(rd.n?avmkPl(rd.n,'story','stories')+' held here.':'No story has landed here yet.'));
 return '<section class="avmk2" aria-label="Masks" style="--c:'+col[0]+'">'
  /* THE FIVE SIGNS ARE THE MASK SECTION'S PICKER since 11 December, his red
     pen (avMkInHTML); the hero stays here and still names what is picked */
  +'<div class="avmk-hero" role="img" aria-label="'+esc(say)+'">'+avmkHero(pick,R,unread)
  +'<div class="avmk-cap"><b data-say="name">'+esc(maskSay(pick.nm))+'</b>'
  +'<span class="avmk-v" data-say="value">'+(unread||!p?PCT_DASH:fmtPct('portion',ld))+'</span></div>'
  +'</div>'
  +'</section>';}
function avMaskStageBind(host){
 /* the five signs and their look-on-hover left the stage for the Mask
    section's picker, 11 December (avMkInPaint binds them there) */
 /* a frame pressed picks its saboteur in the rail. The frames are a pointer's
    convenience, like the seven points on the figure: a block is a few places
    wide, under any touch floor, so the rail's own rows are the controls */
 host.querySelectorAll('[data-avmkcl]').forEach(function(el){el.onclick=function(){
  var nm=el.getAttribute('data-avmkcl'); AVMK.sab=AVMK.sab===nm?null:nm;
  host.querySelectorAll('[data-avmkcl]').forEach(function(x){x.classList.toggle('on',x.getAttribute('data-avmkcl')===AVMK.sab);});
  avMkInPaint(avState());};});
 /* the place under the pointer, read off the point and not off the place's
    own events: a lit place sits under its saboteur's frame, whose fill takes
    the pointer so the frame can be pressed, and a place's own enter never
    fired inside a block. A paint drops every element the link was on, so it
    starts clear rather than claiming a pointer it can no longer see. */
 AVMK.lk=null;
 var svg=host.querySelector('.avmk-hsvg');
 if(svg){
  var under=function(e){var hit=document.elementsFromPoint?document.elementsFromPoint(e.clientX,e.clientY):[];
   for(var i=0;i<hit.length;i++)if(hit[i].classList&&hit[i].classList.contains('avmk-px'))return hit[i].getAttribute('data-avseat')||null;
   return null;};
  svg.onpointermove=svg.onpointerdown=function(e){var b=under(e); if(b!==AVMK.lk)avmkLink(b);};
  /* a press on a lit place opens its story in the Point section, AVF-S3a
     (avPlaceDrill). Read off the point like the link, because the frame over
     the place takes the press; the frame still picks its saboteur first */
  svg.onclick=function(e){
   var hit=document.elementsFromPoint?document.elementsFromPoint(e.clientX,e.clientY):[];
   for(var i=0;i<hit.length;i++)if(hit[i].classList&&hit[i].classList.contains('avmk-px')&&hit[i].hasAttribute('data-avsid')){
    if(typeof avPlaceDrill==='function')avPlaceDrill(hit[i].getAttribute('data-avsid')); return;}};
  svg.onpointerleave=function(){if(AVMK.lk)avmkLink(null);};}}
/* and the figure's points the other way, bound once by avFigEl on the lens
   it makes. The first cut bound it here, looking the lens up in #avbody, and
   found nothing on every paint: this runs inside avBind, after the stage's
   innerHTML has taken the lens out of its slot and before avFigMount puts it
   back, so the point side of the link was never wired */
function avmkLens(lens){
 lens.addEventListener('pointerover',function(e){var p=e.target&&e.target.closest&&e.target.closest('.avf-pt[data-avseat]');
  var b=p?p.getAttribute('data-avseat'):null; if(b!==AVMK.lk)avmkLink(b);});
 lens.addEventListener('pointerleave',function(){if(AVMK.lk)avmkLink(null);});}

/* ============================================================
   THE MASK SECTION OF THE LEFT RAIL, the pertinent information for the
   mask on screen: its sign, the points it is worn over, its charge, how
   many stories it holds, and its saboteurs, each a row that opens to the
   stories it is built from. The mask's own line, what it does, is the
   name's hover and not a sentence on the rail, the unpack every symbol
   ruling. A saboteur's stories are the person's own words, so they are a
   reading about them and are printed.
   ============================================================ */
function avMkInHTML(st){
 if(typeof MASKS_READ==='undefined'||typeof CHC==='undefined')return '';
 var m=(AVMK.hov&&MASKS_READ.filter(function(x){return x.nm===AVMK.hov;})[0])||avMaskPick();
 /* the Mask section rewinds with the strip the way Point does (AVF-35), to
    the not-recorded state, for the reason avMaskStage gives */
 if(typeof avhStage==='function')st=avhStage(st);
 var was=!!(st.r&&st.r.past);
 var unread=!st.r||!!st.r.unread||was, ld=avMaskLoad(m,unread), rd=avmkRead(m,was?null:st.r), c=CHC.maskCols(m), p=unread?0:pct('portion',ld);
 var val=function(term,label,v){
  return '<div class="avin-v"><span class="avin-l">'+unp(term,label)+'</span><b class="avin-n">'+v+'</b></div>';};
 var seats=chSeats(m); seats=seats.charAt(0).toUpperCase()+seats.slice(1);
 var o='<div class="avin" style="--c:'+c[0]+'">'+avmkSigns(unread)
  +'<div class="avin-hd"><span class="avin-sign" style="--mc1:'+c[0]+';--mc2:'+c[1]+'">'+chMaskSvg(m,'avmi',ld)+'</span>'
  +'<span class="avin-t"><b tabindex="0" data-tip-t="'+esc(maskSay(m.nm))+'" data-tip="'+esc(chSentence('It '+m.v))+'">'+esc(maskSay(m.nm))+'</b><i data-say="value">'+esc(seats)+'</i></span></div>'
  +'<div class="avin-vals">'
  +val('mask charge','Charge',p?fmtPct('portion',ld).replace('%','<small>%</small>'):PCT_DASH)
  +val('mask stories','Stories',unread?PCT_DASH:String(rd.n))
  /* the table's own saboteur sentence: one word carries one meaning
     everywhere (tests/unpack.js), and what a framed block is says itself
     on the hero's frames */
  +val('saboteur','Saboteurs',unread?PCT_DASH:String(rd.cl.length))
  +'</div>';
 /* the empty state, or the saboteurs with the stories behind the one picked,
    read off the same reading the hero drew so the rail and the squares
    cannot name a different saboteur */
 var tail;
 if(unread||!rd.cl.length)tail='<p class="avr-none" data-say="empty">'
  +(was?'Not kept in this saved reading.':unread?'Write a story and its charge shows here.':rd.n?'None of these stories runs a saboteur yet.':'No story has landed on this mask yet.')+'</p>';
 else{
  var by={}; rd.px.forEach(function(x){if(x.c<0)return; (by[x.c]=by[x.c]||[]).push(x.s);});
  /* RELEASE FROM THE SABOTEUR, AVF-29, 10 December. Pressing a block picked
     its saboteur and showed its stories, and then the person had to go and
     find those same addresses somewhere else to release them. The row opened
     carries the release of exactly what it shows: the addresses its stories
     landed on under this mask (bmMaskRead's own s.ids, still carrying, or the
     story would not be lit), handed to relPick, the one route every other
     Release button on this page takes. Here and not on the hero: the stage's
     centre carries the name and the charge and nothing under them. */
  var rel=AVMK.sab&&(typeof showOnly!=='function'||!showOnly())&&typeof relOpen==='function';
  tail='<ul class="avr-list avmk-sabs">'+rd.cl.map(function(cl,q){var on=AVMK.sab===cl.nm, S=by[q]||[];
   return '<li><button type="button" class="avr-row avmk-sab'+(on?' on':'')+'" data-avmksab="'+esc(cl.nm)+'" aria-pressed="'+on+'" style="--c:'+avmkCol(cl.col)+'">'
    +'<span class="avr-t"><b>'+esc(cl.nm)+'</b><i data-say="value">'+avmkPl(cl.all,'story','stories')+'</i></span></button>'
    +(on&&S.length?'<ul class="avmk-st">'+S.slice(0,4).map(function(s){var t=avmkText(s);
      return '<li data-say="reading">'+esc(t.length>140?t.slice(0,137)+'...':t)+'</li>';}).join('')+'</ul>'
     +(rel?'<button type="button" class="btn avr-b avmk-rel" data-avmkrel="'+q+'" aria-label="Release the stories under '+esc(cl.nm)+'">Release</button>':''):'')
    +'</li>';}).join('')+'</ul>';}
 return o+tail+'</div>';}
/* the addresses under one saboteur on the mask on screen, read off the same
   reading the rail printed, so the release runs what the row showed */
function avmkSabIds(q){
 var m=(AVMK.hov&&MASKS_READ.filter(function(x){return x.nm===AVMK.hov;})[0])||avMaskPick();
 var rd=avmkRead(m,avState().r), ids=[];
 rd.px.forEach(function(x){if(x.c!==q)return;
  Object.keys(x.s.ids).forEach(function(i){i=+i; if(ids.indexOf(i)<0)ids.push(i);});});
 return ids;}
function avMkInPaint(st){
 var el=document.getElementById('avmkin'); if(!el)return;
 el.innerHTML=avMkInHTML(st);
 /* the picker, a press and not a look: hovering a sign here would repaint
    the section under the pointer, the detached node defect the stage's own
    hover note records. A past Harmonics stop refuses it (avhGuard), because
    a pick writes CURP.ui. */
 if(typeof avhGuard==='function')avhGuard(el);
 el.querySelectorAll('[data-avmask]').forEach(function(b){b.onclick=function(){
  var nm=b.dataset.avmask; if(!MASKS_READ.some(function(m){return m.nm===nm;}))return;
  if(typeof CHV!=='undefined')CHV.pick=nm;
  if(typeof uiSet==='function')uiSet('chmask',nm);
  AVMK.hov=null; AVMK.sab=null; renderAvatar();
  var f=document.querySelector('#avmkin [data-avmask="'+nm+'"]'); if(f)f.focus();};});
 AVMK.shown=(typeof MASKS_READ!=='undefined'&&AVMK.hov&&MASKS_READ.some(function(x){return x.nm===AVMK.hov;}))?AVMK.hov
  :(typeof MASKS_READ!=='undefined'?avMaskPick().nm:null);
 el.querySelectorAll('[data-avmksab]').forEach(function(b){b.onclick=function(){
  var nm=b.getAttribute('data-avmksab'); AVMK.sab=AVMK.sab===nm?null:nm;
  document.querySelectorAll('#avbody [data-avmkcl]').forEach(function(x){x.classList.toggle('on',x.getAttribute('data-avmkcl')===AVMK.sab);});
  avMkInPaint(avState());
  var f=document.querySelector('#avmkin [data-avmksab="'+nm+'"]'); if(f)f.focus();};});
 el.querySelectorAll('[data-avmkrel]').forEach(function(b){b.onclick=function(){
  var ids=avmkSabIds(+b.getAttribute('data-avmkrel'));
  if(!ids.length){if(typeof status==='function')status('Nothing under this saboteur is carrying now.','warn'); return;}
  relOpen(ids); if(typeof avWatch==='function')avWatch(null);};});}
