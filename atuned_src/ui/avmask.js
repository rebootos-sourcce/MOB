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
var AVMK={hov:null, sab:null, geo:null, ks:{}, shown:null};
/* sixteen places across the circle: the hero is drawn at about 330 pixels
   at 1600 with both rails open, which puts a place near 14 pixels square,
   the size the round MX/MY addendum measured as reading as pixels and not
   as texture. The grid's radius stops short of the arc's track at 26. */
var AVMK_N=16, AVMK_R=19, AVMK_ROWS=4;
function avmkGeo(){
 if(AVMK.geo)return AVMK.geo;
 var s=2*AVMK_R/AVMK_N, cols=[], sl=[];
 for(var band=0;band*AVMK_ROWS<AVMK_N;band++){
  for(var cx=0;cx<AVMK_N;cx++){var col=[];
   for(var j=0;j<AVMK_ROWS;j++){var ry=band*AVMK_ROWS+j;
    var x=30-AVMK_R+(cx+.5)*s, y=30-AVMK_R+(ry+.5)*s;
    /* a place is in when its whole square is inside the circle, so the edge
       reads as a stepped circle and never as squares cut by a curve */
    var dx=Math.abs(x-30)+s/2, dy=Math.abs(y-30)+s/2;
    if(dx*dx+dy*dy>AVMK_R*AVMK_R+s*s*.6)continue;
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
 if(typeof bmMaskRead!=='function'||!r||r.unread)return {px:[], cl:[], loose:0, n:0, over:0, at:{}};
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
var AVMK_LIGHT='#F2E6C4', AVMK_MIX='24%';
function avmkHero(m,r,unread){
 var c=CHC.maskCols(m), ld=avMaskLoad(m,unread), rd=avmkRead(m,r), G=avmkGeo(), s=G.s;
 var R=26, C=2*Math.PI*R, id=m.nm.replace(/\W/g,'');
 var o='<svg class="avmk-hsvg" viewBox="0 0 60 60" aria-hidden="true"><defs>'
  +'<linearGradient id="avmhlg'+id+'" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient>'
  /* ONE DECLARED LIGHT, upper left, the same position the figure's aura
     gradient reads (.avf-aura, ui/avatarui.js): the hero and the figure
     beside it are lit from one place, not two. */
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
 var gap=s*.16, w=s-gap, box={};
 G.sl.forEach(function(p){var i=rd.at[p.q], lit=i!=null;
  /* unread: a plain neutral place, nothing known yet. carrying: the mask's
     own hue, the obstruction. otherwise (a real record, cleared or simply
     never touched here): the shared light, showing through. */
  var fill=unread?'var(--edge-2)':(lit?'color-mix(in srgb,'+c[1]+' '+AVMK_MIX+',var(--av-disc,var(--sunk)))':AVMK_LIGHT);
  o+='<rect class="avmk-px'+(lit?' on':'')+(unread?' unread':'')+'" x="'+(p.x-w/2).toFixed(3)+'" y="'+(p.y-w/2).toFixed(3)+'" width="'+w.toFixed(3)+'" height="'+w.toFixed(3)+'"'
   +' style="fill:'+fill+'"/>';
  var q=lit?rd.px[i].c:-1;
  /* a block can run past the end of a band into the next, so a frame is
     one per saboteur per band, never one box spanning the gap between */
  if(q>=0){var key=q+'|'+p.band, b=box[key]||(box[key]={q:q, b:[1e9,1e9,-1e9,-1e9]});
   b.b[0]=Math.min(b.b[0],p.x-s/2); b.b[1]=Math.min(b.b[1],p.y-s/2); b.b[2]=Math.max(b.b[2],p.x+s/2); b.b[3]=Math.max(b.b[3],p.y+s/2);}});
 Object.keys(box).forEach(function(key){var x=box[key], cl=rd.cl[x.q], on=AVMK.sab===cl.nm;
  o+='<rect class="avmk-cl'+(on?' on':'')+'" data-avmkcl="'+esc(cl.nm)+'" x="'+(x.b[0]-.35).toFixed(3)+'" y="'+(x.b[1]-.35).toFixed(3)+'"'
   +' width="'+(x.b[2]-x.b[0]+.7).toFixed(3)+'" height="'+(x.b[3]-x.b[1]+.7).toFixed(3)+'" style="stroke:'+avmkCol(cl.col)+'"/>';});
 return o+'</svg>';}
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
 var unread=!st.r||!!st.r.unread, pick=avMaskPick(), col=CHC.maskCols(pick), ld=avMaskLoad(pick,unread);
 var rail=MASKS_READ.map(function(m){var on=m.nm===pick.nm, c=CHC.maskCols(m), l=avMaskLoad(m,unread);
  return '<button type="button" class="chp-mk" data-avmask="'+esc(m.nm)+'" aria-pressed="'+on+'"'
   +' aria-label="'+esc(m.nm)+' mask" data-tip-t="'+esc(m.nm)+'" data-tip="'+esc(avMaskTip(m,l,unread))+'"'
   +' style="--mc1:'+c[0]+';--mc2:'+c[1]+';--c:'+c[0]+'">'+chMaskSvg(m,'avm',l)+'</button>';}).join('');
 var rd=avmkRead(pick,st.r), p=unread?0:pct('portion',ld);
 var say=pick.nm+' mask. '+(unread?'Nothing read yet.'
  :(p?fmtPct('portion',ld)+' charged. ':'Carrying nothing. ')+(rd.n?avmkPl(rd.n,'story','stories')+' held here.':'No story has landed here yet.'));
 return '<section class="avmk2" aria-label="Masks" style="--c:'+col[0]+'">'
  +'<div class="avmk-rail" role="group" aria-label="The five masks">'+rail+'</div>'
  +'<div class="avmk-hero" role="img" aria-label="'+esc(say)+'">'+avmkHero(pick,st.r,unread)
  +'<div class="avmk-cap"><b data-say="name">'+esc(pick.nm)+'</b>'
  +'<span class="avmk-v" data-say="value">'+(unread||!p?PCT_DASH:fmtPct('portion',ld))+'</span></div>'
  +'</div>'
  +'</section>';}
function avMaskStageBind(host){
 host.querySelectorAll('[data-avmask]').forEach(function(el){
  var nm=el.dataset.avmask;
  el.onclick=function(){
   if(!MASKS_READ.some(function(m){return m.nm===nm;}))return;
   if(typeof CHV!=='undefined')CHV.pick=nm;
   if(typeof uiSet==='function')uiSet('chmask',nm);
   AVMK.hov=null; AVMK.sab=null;
   renderAvatar();
   var b=document.querySelector('#avbody [data-avmask="'+nm+'"]'); if(b)b.focus();};
  /* a look, not a pick: the rail reads the mask under the pointer or the
     focus and goes back to the picked one when it leaves */
  /* AND IT REPAINTS ONLY WHEN THE MASK SHOWN CHANGES. Leaving the sign of the
     mask already picked repainted the rail anyway, so a pointer on its way
     from that sign to a saboteur row in the rail arrived at a row that had
     just been replaced: measured, the press landed on a detached node and
     did nothing. */
  var show=function(){var want=AVMK.hov||avMaskPick().nm; if(want!==AVMK.shown)avMkInPaint(avState());};
  var look=function(){AVMK.hov=nm; show();};
  var back=function(){if(AVMK.hov!==nm)return; AVMK.hov=null; show();};
  el.onmouseenter=look; el.onfocus=look; el.onmouseleave=back; el.onblur=back;});
 /* a frame pressed picks its saboteur in the rail. The frames are a pointer's
    convenience, like the seven points on the figure: a block is a few places
    wide, under any touch floor, so the rail's own rows are the controls */
 host.querySelectorAll('[data-avmkcl]').forEach(function(el){el.onclick=function(){
  var nm=el.getAttribute('data-avmkcl'); AVMK.sab=AVMK.sab===nm?null:nm;
  host.querySelectorAll('[data-avmkcl]').forEach(function(x){x.classList.toggle('on',x.getAttribute('data-avmkcl')===AVMK.sab);});
  avMkInPaint(avState());};});}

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
 var unread=!st.r||!!st.r.unread, ld=avMaskLoad(m,unread), rd=avmkRead(m,st.r), c=CHC.maskCols(m), p=unread?0:pct('portion',ld);
 var val=function(term,label,v){
  return '<div class="avin-v"><span class="avin-l">'+unp(term,label)+'</span><b class="avin-n">'+v+'</b></div>';};
 var seats=chSeats(m); seats=seats.charAt(0).toUpperCase()+seats.slice(1);
 var o='<div class="avin" style="--c:'+c[0]+'">'
  +'<div class="avin-hd"><span class="avin-sign" style="--mc1:'+c[0]+';--mc2:'+c[1]+'">'+chMaskSvg(m,'avmi',ld)+'</span>'
  +'<span class="avin-t"><b tabindex="0" data-tip-t="'+esc(m.nm)+'" data-tip="'+esc(chSentence('It '+m.v))+'">'+esc(m.nm)+'</b><i data-say="value">'+esc(seats)+'</i></span></div>'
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
  +(unread?'Write a story and its charge shows here.':rd.n?'None of these stories runs a saboteur yet.':'No story has landed on this mask yet.')+'</p>';
 else{
  var by={}; rd.px.forEach(function(x){if(x.c<0)return; (by[x.c]=by[x.c]||[]).push(x.s);});
  tail='<ul class="avr-list avmk-sabs">'+rd.cl.map(function(cl,q){var on=AVMK.sab===cl.nm, S=by[q]||[];
   return '<li><button type="button" class="avr-row avmk-sab'+(on?' on':'')+'" data-avmksab="'+esc(cl.nm)+'" aria-pressed="'+on+'" style="--c:'+avmkCol(cl.col)+'">'
    +'<span class="avr-t"><b>'+esc(cl.nm)+'</b><i data-say="value">'+avmkPl(cl.all,'story','stories')+'</i></span></button>'
    +(on&&S.length?'<ul class="avmk-st">'+S.slice(0,4).map(function(s){var t=avmkText(s);
      return '<li data-say="reading">'+esc(t.length>140?t.slice(0,137)+'...':t)+'</li>';}).join('')+'</ul>':'')+'</li>';}).join('')+'</ul>';}
 return o+tail+'</div>';}
function avMkInPaint(st){
 var el=document.getElementById('avmkin'); if(!el)return;
 el.innerHTML=avMkInHTML(st);
 AVMK.shown=(typeof MASKS_READ!=='undefined'&&AVMK.hov&&MASKS_READ.some(function(x){return x.nm===AVMK.hov;}))?AVMK.hov
  :(typeof MASKS_READ!=='undefined'?avMaskPick().nm:null);
 el.querySelectorAll('[data-avmksab]').forEach(function(b){b.onclick=function(){
  var nm=b.getAttribute('data-avmksab'); AVMK.sab=AVMK.sab===nm?null:nm;
  document.querySelectorAll('#avbody [data-avmkcl]').forEach(function(x){x.classList.toggle('on',x.getAttribute('data-avmkcl')===AVMK.sab);});
  avMkInPaint(avState());
  var f=document.querySelector('#avmkin [data-avmksab="'+nm+'"]'); if(f)f.focus();};});}
