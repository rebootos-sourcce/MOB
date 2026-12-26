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
/* and the figure's points the other way, bound once by avFigEl on the lens
   it makes. The first cut bound it here, looking the lens up in #avbody, and
   found nothing on every paint: this runs inside avBind, after the stage's
   innerHTML has taken the lens out of its slot and before avFigMount puts it
   back, so the point side of the link was never wired */
function avmkLens(lens){
 lens.addEventListener('pointerover',function(e){var p=e.target&&e.target.closest&&e.target.closest('.avf-pt[data-avseat]');
  var b=p?p.getAttribute('data-avseat'):null; if(b!==AVMK.lk)avmkLink(b);});
 lens.addEventListener('pointerleave',function(){if(AVMK.lk)avmkLink(null);});}

