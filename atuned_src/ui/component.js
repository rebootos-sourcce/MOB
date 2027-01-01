
/* ============================================================
   THE COMBINED PILL AND RING.
   The earlier model put the symbol-versus-number crossover at six to
   eight weeks of use, which meant new users wanted the number and long
   users wanted the glyph. Keeping both in one object removes the choice.
   Nothing has to be learned, and the glyph still earns its place.

     cr(band, pct, opts)
       band  seat name, picks colour and glyph
       pct   0-100, drives the arc and the tail number
       opts  size 'lg'|'md'|'sm'|'xs', label, raw (show a 0-10 value
             instead of a percentage), hot (force the alarm state),
             act (clickable), on (selected), data (data-* attributes)
   ============================================================ */
var CRGEO={lg:{box:46,r:18,w:3.5},md:{box:34,r:13,w:3},sm:{box:24,r:9,w:2.4},xs:{box:18,r:6.5,w:2},
 /* THE READINGS AS CIRCLES, ED in TASKS.md: "a circle and the icon inside of
    it, and the percent complete ring around it are the primary features, and
    then there's a pill to the lower right." orb is the tap floor, 44, and
    hero is CQ alone. The prototype drew these by rewriting the small ring's
    viewBox after it landed; a size of their own draws them right first. */
 orb:{box:44,r:16.5,w:2.8},hero:{box:72,r:27,w:4}};
var HOT_AT=90;                         /* the alarm band. severity gets its own channel. */
/* one stroked icon, 24 unit box. declared here because this file loads first
   and every renderer after it wants one. */
const svgI=function(p){return '<svg viewBox="0 0 24 24">'+p+'</svg>';};
/* THE FOUR TIERS OF A CHAIN, as marks. They were written inline in the
   rail's stack tabs, railStack in ui/ui.js, and the glass bar needs the same
   four for its own switches: one concept, one mark, on every surface, which
   two copies of a path cannot promise. Two locked rings a saboteur, three a
   complex, a lattice a hyper complex, a ring in a ring the super complex.

   FET JOINS THE FOUR, 14 November. The child emotions tier had no key here:
   ui/fieldbar.js read CHAINGLYPH.fet for its own glass bar switch, got
   undefined, and glyphPath fell back to the bare SEATGLYPH._ circle, while
   ui/ui.js's stack tab kept drawing the real one ring mark on its own
   separate variable, STK_FETGLYPH. Two drawings of one concept, against this
   comment's own promise. ui/ui.js now reads it from here instead of
   carrying a second copy, so the icons-only stack row and the glass bar
   finally draw the same mark for Child emotions. Found live: the Field's
   glass bar and the Insight stack drew different marks for the same tier
   before this fix.

   FET WAS STILL THE OLD CAPSULE, not the ring, corrected the same day. The
   consolidation above carried forward a stadium path (two straight sides,
   round caps) that PR 203 (6 November) had already replaced, because the
   capsule, at the tab's 15px/2.2 stroke render, is indistinguishable from
   the numeral 0 next to its own count -- a real shape bug, not a missing
   asset, under this file's own "one ring is a fetter" comment. The true
   ring, in CHAINGLYPH.cx's own two-arc idiom, is restored below.

   HY NEVER NESTED, fixed the same day, carrying PR 203's own fix forward:
   the lattice/wireframe diamond below did not read as part of the same
   "ring in a ring" family sab/cx/sup use. Replaced with two concentric
   hexagons, the same nested-shell idea as sup, with angular facets so
   Hyper still reads as its own tier rather than a smaller sup.

   ONE SIZE FRAME, 15 November. Reproduced live at the tab's own render
   size (15px): the first three marks measured 3.8 to 6.3px across inside
   a 24 unit box while hy and sup already filled it to 17.2, so fet/sab/cx
   read as loose dots and hy/sup read as real shapes, not five icons in one
   family. His words: "give them an outline so they're more iconographic."
   Every mark now sits on the same outer ring, 3.4 to 20.6, the one hy and
   sup already drew, and what used to be the whole mark becomes what sits
   inside that ring: fet an inner ring with a gap at twelve o'clock, so it
   is not read as sup's own closed ring in a ring; sab two small rings,
   chain links rather than a figure 8; cx three small rings in a triangle,
   one per saboteur a complex can hold plus the room between them. hy and
   sup are already on this frame and are unchanged.

   THE SHARED OUTER RING CAME OFF AGAIN, 16 November, and the count of rings
   is the mark. The frame above fixed the size and cost the meaning: four of
   the five drew the same 8.6 ring, so what told them apart was a 1.4 to 2.2
   radius mark inside it, three and a half pixels across at the tab's 18,
   and the row read as five circles with specks in them. Worse, every tier
   then sat inside an enclosure, which is the one thing only the super
   complex is: the pattern a person cannot see as separate from themselves.
   So no tier carries a frame it does not mean, and each draws its own
   chain at full size on the 24 grid, no ring under 3.5 so a 1.8 stroke
   still leaves a hole at 18 pixels:

     fet  one ring, 6.5, on a floor line: the floor the chain runs on
     sab  two rings of 5, overlapped like two links
     cx   three of 4.5, interlocked in a triangle
     hy   four of 4 in a two by two mesh, each linked to its neighbours
          and not across the diagonal, which is what makes it a mesh
     sup  a ring of 8 round a ring of 4, the only nested mark in the set

   chainRing writes a circle as two arcs, the idiom every ring above
   already used, so a path stays one d attribute for svgI and for Path2D. */
function chainRing(cx,cy,r){
 /* rounded, or 8.7-4 writes 4.699999999999999 into the path */
 var n=function(x){return +x.toFixed(2);};
 return 'M'+n(cx-r)+' '+n(cy)+'a'+r+' '+r+' 0 1 0 '+n(2*r)+' 0a'+r+' '+r+' 0 1 0 '+n(-2*r)+' 0';}
const CHAINGLYPH={
 fet:chainRing(12,10.5,6.5)+'M5 20h14',
 sab:chainRing(9,12,5)+chainRing(15,12,5),
 cx:chainRing(12,8.6,4.5)+chainRing(8.6,14.6,4.5)+chainRing(15.4,14.6,4.5),
 hy:chainRing(8.7,8.7,4)+chainRing(15.3,8.7,4)+chainRing(8.7,15.3,4)+chainRing(15.3,15.3,4),
 sup:chainRing(12,12,8)+chainRing(12,12,4)};
/* THE NERVE STATE MARK, FIVE RUNGS, 5 December. One ring, the house mark, and
   what crosses it says the state, so the five differ by shape and never by
   shade alone: empty, a bar a third across, a bar to the centre, a bar
   right across, and a wave through the ring (the approved Closed mark,
   docs/design/atuned_design_system.html rule 93, two periods of amplitude
   2.3 from 1.3 to 22.7, in place of the cross on 31 December). Four of the five are the shapes the Insight
   rail drew from 20 November (STK_NSGLYPH, retired with that rail's one
   reading ruling) at the same radius, so a person who learned them there
   reads them here; the third bar is the one his 3 December ruling added,
   the light "impaired" rung, sitting between empty and half the way its
   band sits between open and moderate. A quarter was tried first and read
   as a notch in the ring at 15px, measured on the results card, so it
   reaches a third. Read through nerve5Of (engine/data/
   canon.js) and never chosen by a caller.

   ONE MARK, THREE PLACES, the release flagship's identity rule (the 3
   December handoff's D15: "every imprint ... conveys chakra, pattern,
   weight, release state and existing five-state nerve icon"): the pill in
   the Imprints bank, the row in the release column beside it, and each
   address on the release's results, before and after. The same helper
   draws all three so the mark cannot be drawn two ways. role img with the
   state as its label, so a button that holds it reads "Fear, nerve state
   moderately impaired" and its text content (what every gate reads) is
   untouched; the meaning sentence rides the holder's own tip or title. */
var NV5R=7.2;
const NERVE5GLYPH={
 open:chainRing(12,12,NV5R),
 impaired:chainRing(12,12,NV5R)+'M4.8 12h3.3',
 moderate:chainRing(12,12,NV5R)+'M4.8 12H12',
 heavy:chainRing(12,12,NV5R)+'M4.8 12h14.4',
 blocked:chainRing(12,12,NV5R)
  +'M1.30 12.00L1.75 11.40L2.19 10.85L2.64 10.37L3.08 10.01L3.53 9.78L3.97 9.70L4.42 9.78L4.87 10.01L5.31 10.37L5.76 10.85L6.20 11.40L6.65 12.00L7.10 12.60L7.54 13.15L7.99 13.63L8.43 13.99L8.88 14.22L9.33 14.30L9.77 14.22L10.22 13.99L10.66 13.63L11.11 13.15L11.55 12.60L12.00 12.00L12.45 11.40L12.89 10.85L13.34 10.37L13.78 10.01L14.23 9.78L14.68 9.70L15.12 9.78L15.57 10.01L16.01 10.37L16.46 10.85L16.90 11.40L17.35 12.00L17.80 12.60L18.24 13.15L18.69 13.63L19.13 13.99L19.58 14.22L20.02 14.30L20.47 14.22L20.92 13.99L21.36 13.63L21.81 13.15L22.25 12.60L22.70 12.00'};
function nerve5Html(v){
 var s=nerve5Of(v);
 return '<span class="nv5" data-nv="'+s.k+'" role="img" aria-label="'+esc('nerve state '+s.nm)+'">'
  +svgI('<path d="'+NERVE5GLYPH[s.k]+'"/>')+'</span>';}
/* THE FOUR SYSTEMS OF ROOT ENERGETICS, AND WHERE A BIRTH WAS, AS MARKS. FV in
   TASKS.md, his words: "everything should have meaning, everything should
   have an icon." The rail's Western, Eastern, Number and Design headings were
   the one set of headers on it printing a word and nothing else, and the
   summary on the right rail names the same four on every meeting it reads, so
   one mark per system serves both and they cannot drift apart. Western is the
   sky's wheel, two rings and the four angles. Eastern is the two halves of
   one cycle. Number is the grid digits are counted on. Design is the mark the
   Summary's own chip already gives Human Design, kept rather than redrawn,
   because one concept has one mark. Born is the place, a pin. */
const SYSGLYPH={
 W:'<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="4.2"/>'
  +'<path d="M12 3.4v4.4M12 16.2v4.4M3.4 12h4.4M16.2 12h4.4"/>',
 E:'<circle cx="12" cy="12" r="8.6"/><path d="M12 3.4a4.3 4.3 0 010 8.6 4.3 4.3 0 000 8.6"/>'
  +'<circle cx="12" cy="7.7" r="1"/><circle cx="12" cy="16.3" r="1"/>',
 N:'<path d="M9.8 4.4L8.2 19.6M15.8 4.4l-1.6 15.2M5 9.2h14.4M4.6 14.8H19"/>',
 D:'<path d="M7 4v16M17 4v16M7 9h10M7 15h10"/>',
 born:'<path d="M12 20.6s-6.2-5.4-6.2-10a6.2 6.2 0 0112.4 0c0 4.6-6.2 10-6.2 10z"/>'
  +'<circle cx="12" cy="10.6" r="2.2"/>'};
const SYSNAME={W:'Western',E:'Eastern',N:'Number',D:'Design'};
/* THE NINE PLANETS A SIGN AND A NUMBER CAN MEET ON, engine/overlap.js. Drawn
   on the 24 grid in the house stroke, ring never fill, each the planet's own
   astronomical mark reduced to the few lines that still read at eleven
   pixels. A Unicode glyph would come from whatever fallback face the device
   has, and the zodiac glyphs on this rail already show how uneven that is. */
const PLANETGLYPH={
 Sun:'<circle cx="12" cy="12" r="7.6"/><circle cx="12" cy="12" r="1.4"/>',
 Moon:'<path d="M15.6 4.4a8 8 0 100 15.2 6.8 6.8 0 010-15.2z"/>',
 Mercury:'<path d="M8.8 3.6a3.2 3.2 0 006.4 0"/><circle cx="12" cy="10.2" r="3.6"/>'
  +'<path d="M12 13.8v7M9.2 17.6h5.6"/>',
 Venus:'<circle cx="12" cy="8.8" r="4.8"/><path d="M12 13.6v7.2M8.8 17.4h6.4"/>',
 Mars:'<circle cx="10" cy="14" r="5.2"/><path d="M13.7 10.3l5.7-5.7M14.6 4.6h4.8v4.8"/>',
 Jupiter:'<path d="M6.2 6.8c2.4-2.6 6.6-1.8 5.4 2.2-.8 2.6-3.4 5.2-5.6 7.4h12M15.6 4.4v15.6"/>',
 Saturn:'<path d="M8 3.6v12.4M5.4 6.4h5.2M8 12c1.2-2.6 6.8-3 6.8 1.2 0 3-3.4 3.6-3.4 6.2 0 1.2 1 1.8 2.2 1.2"/>',
 Uranus:'<circle cx="12" cy="15.2" r="5"/><circle cx="12" cy="15.2" r="1.1"/><path d="M12 10.2V3.8M9.4 6.4L12 3.8l2.6 2.6"/>',
 Neptune:'<path d="M5.8 5.2c0 4.8 2.6 7.2 6.2 7.2s6.2-2.4 6.2-7.2M12 4v16.6M8.8 17.4h6.4'
  +'M4.6 6.6l1.2-1.4 1.2 1.4M10.8 5.4L12 4l1.2 1.4M17 6.6l1.2-1.4 1.2 1.4"/>'};
/* THE GATE MARK, ONE DISC SPLIT BY ONE LINE. A Human Design or Gene Keys gate
   is an I Ching hexagram by number, drawn as a circle with a single stroke
   through it: a figure read whole and then halved. First drawn, unnamed, for
   the Summary's own Gene key chip (ui/summary.js); named here so every
   caller that draws a gate reaches for the one mark rather than redrawing it. */
const GATE_IC='<circle cx="12" cy="12" r="8.4"/><path d="M12 3.6v16.8"/>';
/* THE SIX NUMEROLOGY ROWS IN ROOT ENERGETICS CARRIED NO MARK AT ALL, text
   only, the one family on the rail that Western, Eastern and Design all had
   theirs and this did not. 2026-11-03, redrawing the Root Energetics icon
   set after the owner's own words on the Concept A mock-up: "redesign the
   icons... review the icon symbolism and use a match the word."

   EACH MARK IS FIXED TO WHAT THE NUMBER MEANS, NEVER TO ITS DIGIT. A mark
   keyed to the value a row happens to hold repeats itself the first day two
   of a person's six numbers reduce to the same figure, which real charts do
   (this profile's own Expression and Personality both land on 1, read off
   lookdev/handoff/builds/images/46.png). So the glyph is the word's own
   picture: Path a road narrowing ahead, Master the higher charge the comment
   on ROOT_NUMPLANET's own table already names, Expression a voice, Soul urge
   the numerologist's own name for it, Heart's Desire, Personality the word's
   own root, a mask, Birthday a calendar cell, Maturity a line climbing. Same
   grammar as SYSGLYPH and PLANETGLYPH: 24 box, open stroke, no fill. */
const NUMFIELD_IC={
 path:'<path d="M7 20L11 4M17 20L13 4"/>',
 /* lifePath is spNumRows's own key for the same reading when it prints
    unaccompanied, on the no-birth-data fallback; same number, same mark */
 lifePath:'<path d="M7 20L11 4M17 20L13 4"/>',
 master:'<path d="M6 15l6-6 6 6M6 21l6-6 6 6"/>',
 expression:'<path d="M4 5h16v9h-9.5l-3.5 3.5V14H4z"/>',
 soul:'<path d="M12 19.4C7.8 16.3 5 13.3 5 9.9A4 4 0 0112 7.3a4 4 0 017 2.6c0 3.4-2.8 6.4-7 9.5z"/>',
 personality:'<path d="M4.5 8.6c0-2.6 3-4.1 7.5-4.1s7.5 1.5 7.5 4.1c0 5-3.2 9-7.5 9s-7.5-4-7.5-9z"/>'
  +'<circle cx="9" cy="10" r=".9"/><circle cx="15" cy="10" r=".9"/>',
 birthday:'<path d="M4.5 5.5h15v14h-15z"/><path d="M4.5 9.5h15M8 3.5v4M16 3.5v4"/>',
 maturity:'<path d="M4 18L10 12L14 15L20 7"/><path d="M15 7h5v5"/>'};
/* THE TWO DESIGN ROWS A GATE MARK DOES NOT ALREADY COVER. Profile is two
   lines, not a gate, so it draws the two lines its own row already names,
   "personality line over design line". The personality gate's own row
   already says what it is, "the sun at birth", so it wears the Sun's own
   mark rather than a second invented one. The design gate and the gene key
   are both a gate by number, so both wear GATE_IC, the one the Summary's own
   chip already draws for Gene key: one concept, one mark, never two gates
   drawn two ways on the same panel. */
const DESIGNFIELD_IC={
 profile:'<path d="M5 9h14M5 15h14"/><circle cx="8" cy="9" r="1.3"/><circle cx="16" cy="15" r="1.3"/>',
 personality:PLANETGLYPH.Sun,
 design:'<path d="M6 7h5M15 7h3M6 12h12M6 17h5M15 17h3"/>',
 genekey:GATE_IC};
/* A MARK IS EITHER PATH DATA OR FINISHED MARKUP, and the tables hold both.
   CHILD, SI, HCX_LIB, GATEGLYPH and the nineteen domains carry a bare d
   string. SEATGLYPH carries a finished <path> or <circle>, because a seat's
   mark is sometimes two shapes and one d attribute cannot hold a circle.

   Every renderer that wrapped a mark in <path d="..."> without asking which
   it had got a nested path for the seven seats, which draws nothing and
   throws 'Expected moveto path command' once per row. It is invisible in a
   screenshot and loud in the console, which is where it was found. One
   emitter reads the first character, so a seat never renders as a broken
   path again. */
function glyphPath(ic){
 if(!ic)return SEATGLYPH._;
 return String(ic).charAt(0)==='<' ? ic : '<path d="'+ic+'"/>';}
/* THE TIER WORD, OR WHAT IS STILL TO ANSWER BEFORE THERE IS ONE. compute()
   sets r.tier null until all 21 laws are in, because a word on a CQ that is
   still filling would name everybody on day one by the laws they have not
   answered yet. Every surface that had a slot for the word puts this in it,
   so the building state is said one way across the app. */
function tierSay(r){
 if(r.tier)return r.tier;
 var left=SI.length-(r.answered||0);
 return left+(left===1?' law':' laws')+' to answer';}
/* and the same state as a sentence, for a slot that carries the definition */
function tierBuilding(){
 return 'Coherence fills as each law is answered. The band is named once all '
  +SI.length+' are in.';}
/* A NAME IS ALWAYS PRINTED CAPITALISED, round OT: "the names always have to be
   capitalized", after a greeting began with a lower case first name. Display
   only: the record keeps what the person typed. Each word gets its first
   letter raised and the rest is left as typed, so McKay and O'Neill survive. */
function capName(s){return String(s==null?'':s).replace(/(^|[\s\-'’])(\p{Ll})/gu,function(m,a,b){return a+b.toUpperCase();});}
/* THE SINGLE QUOTE IS ESCAPED TOO, 20 December hardening pass (audit M4). Every
   attribute built from data today is double quoted, so nothing was open; but
   an escaper that stops at the double quote is one single-quoted attribute away
   from an injection, and the next person to write one would not look here.
   &#39; is read back as ' by summary.js's own unescape, which already expected it. */
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
/* ============================================================
   UNPACK, THE ONE WAY A MEANING IS SHOWN. Round PO, "unpack every symbol".

   engine/data/gloss.js is the one table of what a term means. This is the one
   way a renderer puts it on a screen, and it is not a new component: the
   product already has one tooltip, ui/tip.js, which opens on hover, on a tap
   and on keyboard focus, and the sheet sets the one class that says a word
   carries something, .tipu, a dotted underline. So every term becomes a
   carrier of its sentence. OVERRIDDEN in part, 27 November (CO-33): this said a
   term that has room is followed by the sentence itself, and that printed line
   is the caption he struck as junk on every page. The sentence is the
   tooltip and is never set beside the term on a surface.

     unp(term,label,ctx)     the term as a carrier, or plain text when the table
                             has no sentence for it. Never a guess.
     unpAttr(term,ctx,label) the same three attributes, for an element a caller
                             already owns, such as a chip that is a button.
     unpSay(term,ctx)        the sentence, escaped. FOR A DRILL THE PERSON OPENED
                             (#rdrill) AND NEVER FOR A SURFACE: tests/nocaption.js
                             fails a surface that prints it as a line.

   The meaning is always in the same element as the term or on the term itself,
   never behind a link to another page. The rule and its reason are in
   CLAUDE.md, UNPACK EVERY SYMBOL.
   ============================================================ */
function unpSay(term,ctx){return esc(unpackOf(term,ctx));}
function unpAttr(term,ctx,label){
 var s=unpackOf(term,ctx); if(!s)return '';
 return ' tabindex="0" data-tip-k="'+esc(label==null?term:label)+'" data-tip="'+esc(s)+'"';}
function unp(term,label,ctx){
 var t=label==null?term:label, a=unpAttr(term,ctx,t);
 return a?'<span class="tipu"'+a+'>'+esc(t)+'</span>':esc(t);}
/* WHY THE SCORE IS NOT 100, AS ONE BAR, 25 December. The formula ran and a
   release ended on one line of text about Expression. f is a formulaRead
   (engine/compute.js); from, when given, is the reading before, and the bar is
   drawn at those widths and moved once to f's (formulaBarGo).

   The widths are the figures, with no minimum: a held part of 2 is drawn as 2.
   So the words cannot sit inside the track, and each part is a key under it.
   The three whole numbers are cut from the rounded ends and not rounded one at
   a time, so they add to 100 and the first two to the score. A part that is
   there and rounds to nothing says so; a part that is not there is a dash.
   Not ready draws nothing, because a stranger is not a person at 0. */
var FBAR_PARTS=[['through','Through','expressed'],['held','Held','held'],['unbuilt','Unbuilt','notBuilt']];
function formulaBarHtml(f,from,still){
 if(!f||!f.ready)return '';
 var s=Math.round(f.score), t=Math.round(f.expressed), whole=[t,s-t,100-s];
 var was=(from&&from.ready)?from:null;
 /* still: it has moved once already, and a redraw must not move it again */
 var moves=!still&&!!was&&FBAR_PARTS.some(function(p){return Math.abs(f[p[2]]-was[p[2]])>=0.05;});
 var w=function(x){return Math.max(0,x).toFixed(2);};
 var track='', keys='';
 FBAR_PARTS.forEach(function(p,i){
  var now=w(f[p[2]]), at=moves?w(was[p[2]]):now;
  var fig=whole[i]>0?whole[i]+'%':(+now>0?'under 1%':PCT_DASH);
  track+='<i class="fmla-s fmla-'+p[0]+'" style="width:'+at+'%" data-to="'+now+'"'
    +' data-tip-k="'+p[1]+'" data-tip="'+esc(unpackOf(p[0],'part'))+'"></i>';
  keys+='<span class="fmla-p" data-k="'+p[0]+'" data-v="'+now+'"'+(was?' data-v0="'+w(was[p[2]])+'"':'')
    +unpAttr(p[0],'part',p[1])+'><span class="fmla-n"><i class="fmla-m fmla-'+p[0]+'" aria-hidden="true"></i>'+p[1]+'</span>'
    +'<b>'+fig+'</b></span>';});
 return '<div class="fmla" role="group" aria-label="Your 100, in three parts"'+(moves?' data-move':'')+'>'
  +'<div class="fmla-t" aria-hidden="true">'+track+'</div><div class="fmla-k">'+keys+'</div></div>';}
/* THE ONE MOVE, when the bar is first on screen: it sits under a long list, so
   a move on paint would be over before anybody scrolled to it. A CSS
   transition does the moving. */
function formulaBarGo(host,done){
 var el=host&&host.querySelector('.fmla[data-move]'); if(!el)return;
 var go=function(){el.removeAttribute('data-move'); if(done)done();
  Array.prototype.forEach.call(el.querySelectorAll('.fmla-s'),function(s){s.style.width=s.getAttribute('data-to')+'%';});};
 if(typeof IntersectionObserver!=='function'){go();return;}
 var io=new IntersectionObserver(function(es){
  if(!es.some(function(e){return e.isIntersecting;}))return;
  io.disconnect(); setTimeout(go,350);},{threshold:1});
 io.observe(el);}
/* THE COLOUR A SEAT WEARS DEPENDS ON WHAT IT IS SITTING ON, and this knew
   about one light ground out of two. Lumen arrived with paper rails and the
   dark palette went onto them unchanged, so Weaver, Solar and half the
   readings in the rail were drawn in colours meant for a black panel. Every
   value written by JS rather than by a token had the same fault, which is why
   the rail looked washed while the sheet looked right. */
/* THE LIGHTINGS WHOSE BODY CARRIES THE GLASS WHITE CLASS. Glass blue is Glass
   white with its neutral greys moved toward blue (shell/head.html), so it
   stands where Glass white stands: the light palette, the light ink, the
   paper stage. setLighting in ui/panels.js reads this list to put the
   glasswhite class on both, and the ladders below read it so a third member
   is one entry here and not a hunt for every comparison to the string. */
/* GLASSWHITE_KIN is gone with Glass white and Glass blue, rule 282. */
/* AND IT KNEW ABOUT TWO OUT OF THREE. Glass white was paper, a warm grey under
   rails at sixty two percent white, and it fell through to the dark palette,
   so every seat colour on it was drawn for a black panel: Connection's icon
   measured 1.59 to 1 against a 3 to 1 floor, and 5.14 after. It takes the
   Snow palette because it is the same question, a light ground.
   bc() below is the canvas twin of this ladder and moves through LIGHT(),
   which is where the Glass white stage was taken on, with its ink and wash. */
/* THE FLOW SWATCHES IN THE COMP'S FULL COLOUR, round 15: the approved comp (Field round 14, D.FAMS) fills each seat's swatch in
   the mid of that seat's colour family, by seat, Root to Crown, not in the paper palette seatCol returns, which read
   washed out at 40 high. A seat the table does not hold keeps its own colour. */
var FLOW_MID={'Root':'#D14743','Sacral':'#AA6821','Solar':'#917401','Heart':'#00885C','Throat':'#0281A4','3rd Eye':'#5773C6','Crown':'#8C63C2'};
function insFlowSw(b){return FLOW_MID[b]||seatCol(b);}
/* THE DARK TWIN'S SEAT INKS, 25 December. Snow's seven are deepened to hold on
   paper; on the twin's slate the same seven are lifted to hold there, hue for
   hue, chroma kept low. Every one clears 4.5 to 1 on the lightest card the
   twin draws (--tw-raise). Script colours only: the sheet's own seven are in
   shell/dark.html and are the same values. The canvases are not asked: the
   Field, the Body and the Compass are dark rooms in both looks and are painted
   the same in both. */
const PAL_TWIN={'Root':'#D98681','Sacral':'#D39C62','Solar':'#CDB76E','Heart':'#72BF9F',
 'Throat':'#74B6CC','3rd Eye':'#93A3DB','Crown':'#B297D3'};
/* The swatch fills, lifted the same way. FLOW_MID is read by name in several
   modules, so its values move and the table stays one table. */
const FLOW_SNOW=Object.assign({},FLOW_MID), FLOW_TWIN={'Root':'#E0625E','Sacral':'#C4853E','Solar':'#B1932A',
 'Heart':'#23A67C','Throat':'#2F9FC0','3rd Eye':'#7690DC','Crown':'#A680D8'};
function darkTwin(){return S.theme==='snowdark';}
function twinPaint(){Object.assign(FLOW_MID,darkTwin()?FLOW_TWIN:FLOW_SNOW);}
function seatCol(b){
 var P = darkTwin()?PAL_TWIN:PAL_LIGHT;
 return P[b]||'var(--gold)';}
/* THE ICON GRIDS, PUNCHED UP FIFTEEN PERCENT. The owner: "all our normal
   icons under Blueprint Domains, Primary, I think we want those punched up a
   little more, more saturated, they're just a little dull." Ruled option B
   from the proto/rooticons board, 26 September. Most of the dullness was the
   resting opacity in the sheet, which is gone; this is the other part, chroma
   times 1.15 in OKLCH with hue and lightness held, so a colour gets louder
   without getting lighter or darker.

   The clamp gives up chroma and never hue or lightness, which is what CSS
   Color 4 asks of a relative colour and what Chromium does not do yet. That
   is why this is arithmetic here and not oklch(from ...) in the sheet.

   Two things are held. Root keeps its shipped value, because a chroma
   multiplier walks it toward ALARM: OKLab distance from #FF2E1F is 0.082 as
   shipped and 0.060 lifted, and the alarm is reserved for something being
   wrong. And Lumen is not touched at all, because it is the owner's own
   palette and whether it moves is his open question on that board. */
var _lift={};
function icLift(hex){
 if(_lift[hex])return _lift[hex];
 if(!/^#[0-9a-f]{6}$/i.test(hex))return hex;
 var lin=function(v){return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4);};
 var unlin=function(v){return v<=0.0031308?12.92*v:1.055*Math.pow(v,1/2.4)-0.055;};
 var c=hx(hex).map(function(v){return lin(v/255);});
 var l=Math.cbrt(0.4122214708*c[0]+0.5363325363*c[1]+0.0514459929*c[2]);
 var m=Math.cbrt(0.2119034982*c[0]+0.6806995451*c[1]+0.1073969566*c[2]);
 var s=Math.cbrt(0.0883024619*c[0]+0.2817188376*c[1]+0.6299787005*c[2]);
 var L=0.2104542553*l+0.7936177850*m-0.0040720468*s;
 var A=1.9779984951*l-2.4285922050*m+0.4505937099*s;
 var B=0.0259040371*l+0.7827717662*m-0.8086757660*s;
 var toRgb=function(k){
  var a=A*k,b=B*k;
  var l3=Math.pow(L+0.3963377774*a+0.2158037573*b,3);
  var m3=Math.pow(L-0.1055613458*a-0.0638541728*b,3);
  var s3=Math.pow(L-0.0894841775*a-1.2914855480*b,3);
  return [4.0767416621*l3-3.3077115913*m3+0.2309699292*s3,
   -1.2684380046*l3+2.6097574011*m3-0.3413193965*s3,
   -0.0041960863*l3-0.7034186147*m3+1.7076147010*s3];};
 var inG=function(v){return v.every(function(x){return x>=-1e-4&&x<=1+1e-4;});};
 var k=1.15, rgb=toRgb(k);
 if(!inG(rgb)){var lo=1,hi=k;
  for(var i=0;i<24;i++){var mid=(lo+hi)/2; if(inG(toRgb(mid)))lo=mid; else hi=mid;}
  rgb=toRgb(lo);}
 return (_lift[hex]='#'+rgb.map(function(v){
  v=Math.round(Math.max(0,Math.min(1,unlin(Math.max(0,v))))*255);
  return (v<16?'0':'')+v.toString(16);}).join('').toUpperCase());}
/* the colour an icon in the rail's grids wears, for a seat, and for a root,
   which is its seat's. LUMEN DRAWS BOTH AS IT SHIPPED. Routed through seatCol
   it takes the vivid palette, and on its paper that moved the archetype grid
   from 2.86 to 1 down to 2.22, measured: a change to his own palette that makes
   it worse, which nobody has ruled. So Lumen keeps ROOTCOL for the roots and
   the one accent for the archetypes until he does. */
function icCol(b){
 var c=seatCol(b);
 return b==='Root'?c:icLift(c);}
function rootCol(rn){
 return icCol(ROOTSEAT[rn]);}
/* A ROOT'S COLOUR EVERYWHERE THAT IS NOT THE RAIL'S GRIDS. rootCol above
   carries the grids' chroma lift, which was ruled for those icons, so the
   reading, the codex, the matrix and the domain chips take the plain seat,
   the value an archetype beside them already takes from seatCol. They drew
   ROOTCOL, the Dark values, on every lighting: on Snow the root names in the
   reading measured 2.41 to 1 at worst against a 4.5 text floor, and 4.97
   after, and the Blueprint chips' icons 1.43 against 3, and 4.09 after. On
   Dark this is ROOTCOL to the digit. Lumen
   keeps ROOTCOL for the reason icCol gives, and a name that is not a root
   comes back empty, as ROOTCOL[name] did, so a caller's fallback still
   fires rather than a stray word being painted the accent. */
function rootPlain(rn){
 return !ROOTSEAT[rn]?ROOTCOL[rn]:seatCol(ROOTSEAT[rn]);}
function cr(band,pct,o){
 o=o||{};
 var size=o.size||'md', G=CRGEO[size]||CRGEO.md;
 var p=Math.max(0,Math.min(100,pct||0));
 var C=2*Math.PI*G.r, off=C*(1-p/100);
 var col=o.color||seatCol(band);
 var hot=(o.hot!==undefined)?o.hot:(p>=HOT_AT);
 /* THE CENTRE TAKES LETTERS AS WELL AS A DRAWING. Ruled: "CQ, DQ, SQ is
    essentially an icon, make this a centre ring element instead of a pill."
    For those three the letters are the icon, because they are the names
    everything in this product calls them by and a drawing would be a second
    name for a thing that already has one. Everything else gets a drawing. */
 var glyph=o.glyph||SEATGLYPH[band]||SEATGLYPH._;
 var val=(o.raw!=null)?o.raw:(Math.round(p)>0?Math.round(p)+'%':'\u2013');
 /* A ZERO IS A DASH, ruled in COPY.md under Value and said again on 2 October:
    "the hardest carrying zero percent. I don't want that." Every figure this
    component prints passes through here, so a ring that reads nought prints the
    dash and its title says so, and no caller has to remember. Round J13. */
 if(/^0(?:\.0+)?%?$/.test(String(val)))val='\u2013';
 /* A PERCENT IS NEVER THE ALARM. 17 October, percent phase 2: every score now
    prints as a percent of its own range (engine/pct.js), so a weight of 9.2
    reads 92%, and a ring past ninety went alarm red beside a figure that now
    looks like a mark out of a hundred. Red on a percent reads as a failed
    grade, which nothing here sets out to give. Default taken by the team and
    written in DECISIONS.md as his to overrule: a ring printing a percent draws
    its own colour at every fill, so the arc shows an amount and nothing else.
    A ring printing something other than a percent keeps the alarm law. */
 if(/%$/.test(String(val)))hot=false;
 var cls='cr '+size+(hot?' hot':'')+(o.act?' act':'')+(o.on?' on':'');
 var attrs=o.data||'';
 /* THE RING NAMED ITS COLOUR AND NOT ITS SUBJECT. The fallback led with the
    band, which is the seat the ring is painted in, so the Trust ring on the
    rail titled itself "Heart · 0.0" and the Fear ring "Root · 9.4". A title
    that names the paint is worse than none. With a label it names the thing;
    without one it says nothing, and the name printed beside the ring does
    the job. DESIGN-tooltip-copy.md, example 5. */
 /* AND IT OPENS ON A CAPITAL, like any line a person reads. Most labels are
    written lower case because the same word sits mid sentence elsewhere, so
    the title read "shadow weight, 54". tests/casing.js holds it. */
 var lab=o.label?String(o.label):'';
 var title=o.title||(lab?lab.charAt(0).toUpperCase()+lab.slice(1)+', '+val:'');
 var tag=o.act?'button':'span';
 /* and no attribute at all when there is nothing to say: an empty title still
    matches the tooltip's [title] carrier and would eat the hover of the row
    the ring sits in. */
 return '<'+tag+' class="'+cls+'" style="--c:'+col+'"'+(title?' title="'+esc(title)+'"':'')+' '+attrs+'>'
  +'<span class="ring"><svg class="arc" width="'+G.box+'" height="'+G.box+'" aria-hidden="true">'
   +'<circle cx="'+(G.box/2)+'" cy="'+(G.box/2)+'" r="'+G.r+'" fill="none" '
    +'stroke="rgba(128,128,128,.22)" stroke-width="'+G.w+'"/>'
   +'<circle cx="'+(G.box/2)+'" cy="'+(G.box/2)+'" r="'+G.r+'" fill="none" stroke="'
    +(hot?'var(--alarm)':col)+'" stroke-width="'+G.w+'" stroke-linecap="round" '
    +'stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'"/></svg>'
   +(o.text?'<span class="gl gl-t">'+esc(o.text)+'</span>'
          :'<span class="gl"><svg viewBox="0 0 24 24" aria-hidden="true">'+glyph+'</svg></span>')+'</span>'
  +'<span class="v">'+esc(val)+'</span></'+tag+'>';}
/* ============================================================
   THE DOCK'S CIRCLES MOVE INTO THEIR VALUES. EZ in TASKS.md, his words:
   "I want to be able to see the animations on these." They snapped: render
   writes the dock's whole markup, so every ring arrived at its final arc in
   the frame it was written and a changed reading jumped from one figure to
   the next with nothing to watch.

   So each ring sweeps from where it was to where it is and its pill counts
   with it. The first sight of the dock sweeps from empty, one circle after
   the next in reading order, on the wheel's own entrance numbers, ENTER_SPAN
   and ENTER_STAGGER in ui/wheel.js, and the wheel's curve, a cubic out. It
   is the wheel assembling and the readings filling in the same breath, once
   a session and not once a visit, which is the ruling enterStart carries.
   After that a ring moves only when its value does.

   A TWEEN AND NOT A CSS TRANSITION, because the markup is rewritten on every
   render: a transition lives on an element, and the next render replaced the
   element mid sweep with one already at the end. The tween is kept by host
   and position and writes into whichever element is there on each frame, so
   a render landing mid sweep continues it rather than cutting it.

   A HIDDEN DOCK IS NOT A FIRST SIGHT. The first render at boot runs before
   the Field's class is on the body, and a sweep started then runs where
   nobody can see it and is spent by the time anybody can. Hidden, nothing is
   recorded, so a value changed on another tab moves on the way back.
   Reduced motion gets the value in the frame it is written. */
/* UNDER THE BOOT SHEET NOTHING IS SEEN TO MOVE. The Field is the opening
   surface, so its first render lands while the sheet still covers it, and an
   entrance started then has finished before the sheet has gone. The wheel
   learned this first, ET in TASKS.md, and holds its entrance until the sheet
   starts to lift: ui/panels.js calls enterLift, and ui/wheel.js keeps the
   answer in BOOT_LIFTED. This reads the same answer rather than keeping a
   second one, so the wheel and the circles over it start on one frame. No
   sheet in the document is lifted too, which is the case panels.js already
   treats that way. One frame check while waiting, none once it has lifted. */
function isBooted(){
 return (typeof BOOT_LIFTED!=='undefined'&&BOOT_LIFTED)||!document.getElementById('boot');}
function afterBoot(fn){if(isBooted()){fn();return;}
 requestAnimationFrame(function(){afterBoot(fn);});}
/* EVERY OTHER FIGURE AND BAR MOVES ON A CHANGE TOO, 27 December. The rings
   swept and the Field's rows, the Summary's figures and the Body's seats cut
   in one frame: CQ 62% to 42%. Same span, curve and stagger as the ring sweep.
   An item is {k: who it is, el, p: a CSS property for a bar and none for a
   figure, snap: true where there is nothing to count}. The rewritten markup
   holds the true value and it is stashed on the element before anything is
   written over it, so a count always lands on what the renderer wrote. A dash
   is not a number, so it is shown at once; so is a first sight. */
var FIGM={}, FIGM_RAF=0;
function figAt(m,now){return m.from+(m.to-m.from)*crMoAt(m,now);}
function figPaint(m,now){
 if(m.done||now>=m.t0+m.dur){m.done=true;
  if(m.prop)m.el.style.setProperty(m.prop,m.raw); else m.el.textContent=m.raw;
  if(m.prop)m.el.style.transition=m.tr; return;}
 var s=figAt(m,now).toFixed(m.dp)+m.suf;
 if(m.prop)m.el.style.setProperty(m.prop,s); else m.el.textContent=s;}
function figTick(now){
 FIGM_RAF=0; var live=false;
 Object.keys(FIGM).forEach(function(g){Object.keys(FIGM[g]).forEach(function(k){var m=FIGM[g][k];
  if(m.done)return; figPaint(m,now); if(!m.done)live=true;});});
 if(live)FIGM_RAF=requestAnimationFrame(figTick);}
function figMove(group,items){
 var now=performance.now(), was=FIGM[group], next={}, still=rbStill()||!isBooted(), n=0, any=false;
 items.forEach(function(it){var el=it.el; if(!el)return; any=true;
  /* out of sight, what was last seen is kept, so a change made elsewhere moves
     on the way back. A thing never seen is noted as it stands, to move from */
  var hid=!el.offsetParent;
  if(hid&&was&&was[it.k]){next[it.k]=was[it.k];return;}
  if(el._figTo===undefined){el._figTo=it.p?el.style.getPropertyValue(it.p):el.textContent; el._figTr=el.style.transition;}
  var raw=el._figTo, num=crMoNum(raw), m=was&&was[it.k];
  if(!num)return;
  var o={el:el,prop:it.p||'',raw:raw,to:num.n,dp:num.dp,suf:num.suf,dur:ENTER_SPAN,from:num.n,t0:now,done:true,tr:el._figTr};
  if(m&&m.raw===raw){o.from=m.from;o.t0=m.t0;o.done=m.done;o.dp=m.dp;}
  else if(!still&&!hid&&!it.snap){
   /* from where the last move had got to; a bar that was not there grows from nothing */
   var from=m?(m.done?m.to:figAt(m,now)):(was&&it.p?0:null);
   if(from!==null&&from!==num.n&&(!m||m.suf===num.suf)){o.from=from;o.done=false;
    o.t0=now+Math.min(n++,8)*ENTER_STAGGER; if(m)o.dp=Math.max(m.dp,num.dp);}}
  if(!o.done&&still)o.done=true;
  next[it.k]=o;
  if(o.prop&&!o.done)el.style.transition='none';
  if(!hid)figPaint(o,now);});
 if(any)FIGM[group]=next;
 if(!FIGM_RAF&&Object.keys(next).some(function(k){return !next[k].done;}))FIGM_RAF=requestAnimationFrame(figTick);}
var CRMO={}, CRMO_RAF=0;
function crMoNum(t){var m=/^(-?\d+(?:\.(\d+))?)(\D*)$/.exec(t||'');
 return m?{n:+m[1],dp:m[2]?m[2].length:0,suf:m[3]}:null;}
function crMoAt(m,now){var k=(now-m.t0)/m.dur;
 return k<=0?0:k>=1?1:1-Math.pow(1-k,3);}
/* THE RING AND THE BADGE ARE ONE MOTION. FV in TASKS.md, his words: "Where's
   the animation of the bands animating?" The dock's circles swept and counted
   and every other reading on the two rails snapped: the archetype and domain
   shares under Reading, the stack's axes and patterns, the coherence ring at
   the rail's head and the Running badges. They are the same two objects, the
   ring cr() draws and the badge crBadge() draws, with the same arc and the
   same pill, so this reads both and ui.js hands it those hosts too. */
var CRMO_SEL='.cr,.crb';
function crMoParts(el){return {arc:el.querySelector('svg.arc circle:last-child,svg.crb-a circle:last-child'),
 pv:el.querySelector('.v,.crb-v')};}
function crMoPaint(m,now){
 var h=document.getElementById(m.host), el=h?h.querySelectorAll(CRMO_SEL)[m.j]:null; if(!el)return;
 var e=crMoAt(m,now), pt=crMoParts(el), arc=pt.arc, pv=pt.pv;
 if(arc)arc.style.strokeDashoffset=(m.a0+(m.a1-m.a0)*e).toFixed(2);
 if(pv&&m.n0!==null&&m.n1!==null)pv.textContent=(m.n0+(m.n1-m.n0)*e).toFixed(m.dp)+m.suf;}
function crMoTick(now){
 CRMO_RAF=0; var live=false;
 Object.keys(CRMO).forEach(function(k){var m=CRMO[k]; if(m.done)return;
  crMoPaint(m,now); if(now<m.t0+m.dur)live=true; else m.done=true;});
 if(live)CRMO_RAF=requestAnimationFrame(crMoTick);}
function crMotion(hosts){
 var now=performance.now(), fresh=[];
 hosts.forEach(function(h){
  if(!h)return;
  h.querySelectorAll(CRMO_SEL).forEach(function(el,j){
   /* visibility read off the circle and not its host: #key takes no box of
      its own in the dock, display:contents, and such an element has no
      offsetParent whether it is on screen or not */
   if(!el.offsetParent)return;
   var pt=crMoParts(el), arc=pt.arc, pv=pt.pv; if(!arc)return;
   var key=h.id+':'+j, m=CRMO[key], num=crMoNum(pv?pv.textContent:''),
    C=parseFloat(arc.getAttribute('stroke-dasharray'))||0,
    to=parseFloat(arc.getAttribute('stroke-dashoffset'))||0, n1=num?num.n:null;
   if(m&&Math.abs(m.a1-to)<.05&&m.n1===n1){if(!m.done)crMoPaint(m,now);return;}
   var nm={host:h.id,j:j,a1:to,n1:n1,dp:num?num.dp:0,suf:num?num.suf:'',dur:ENTER_SPAN,t0:now,done:false};
   if(REDUCED){nm.a0=to;nm.n0=n1;nm.done=true;}
   /* from wherever the last one had got to, so a second change mid sweep
      turns rather than jumping back to where the first began */
   else if(m){var e=crMoAt(m,now);nm.a0=m.a0+(m.a1-m.a0)*e;
    nm.n0=(m.n0!==null&&m.n1!==null&&n1!==null&&m.suf===nm.suf)?m.n0+(m.n1-m.n0)*e:null;}
   else{nm.a0=C;nm.n0=n1===null?null:0;fresh.push({m:nm,r:el.getBoundingClientRect()});}
   CRMO[key]=nm; crMoPaint(nm,now);});});
 /* the stagger reads the page and not the markup: CQ is written before DQ
    and draws after it, and the eye goes along the row that is drawn */
 fresh.sort(function(a,b){return Math.round(a.r.top/24)-Math.round(b.r.top/24)||a.r.left-b.r.left;});
 /* under the sheet the rings hold empty, and the sweep starts as it clears */
 function go(){var t=performance.now();
  /* the stagger stops growing at the eighth, because the stack can put twenty
     rings on first sight and a sweep still starting a second and a half in is
     a wait and not an entrance. The dock's seven are under the cap. */
  fresh.forEach(function(f,i){f.m.t0=t+Math.min(i,8)*ENTER_STAGGER; crMoPaint(f.m,t);});
  if(!CRMO_RAF&&Object.keys(CRMO).some(function(k){return !CRMO[k].done;}))
   CRMO_RAF=requestAnimationFrame(crMoTick);}
 if(fresh.length&&!isBooted()){
  fresh.forEach(function(f){f.m.t0=Infinity; crMoPaint(f.m,now);});
  afterBoot(go);}
 else go();}
/* ============================================================
   THE DOCK'S READINGS AS BARS, round OG. One row per reading, the name on the
   left, the figure on the right, and a bar under both that fills to the
   figure. The colour is cqRamp's (ui/wheel.js), alarm at the floor, slate at
   the median, the accent at the crown, so a bar and the core agree. A reading
   where high is the wrong end (the shadow) passes bad and is coloured from its
   own inverse. An unread reading draws an empty bar in the dim ink.

   THEY STILL MOVE INTO THEIR VALUES, which is the standing ruling the circles
   carried (EZ: "I want to be able to see the animations on these"). The
   markup is rewritten on every render, so this is a tween kept by host and
   position, the same way crMotion keeps the rings': it writes into whichever
   element is there on each frame, a change mid sweep turns from where the
   bar had got to, the first sight sweeps from empty after the boot sheet
   lifts, one row after the next in reading order, and reduced motion gets the
   value in the frame it is written. It is a second small function and not a
   branch in crMotion because a bar has no arc to read, and crMotion's
   reading of an arc is the thing that would have to be bent.
   ============================================================ */
function rbCol(p,bad){var c=cqRamp(bad?100-p:p);return 'rgb('+c[0]+','+c[1]+','+c[2]+')';}
/* THE BAR IS THE ROW, round OG. His words: "I want for the color bar to be
   taller than the font and I want the font inside the color bar so as the
   color bar grows you see the word underneath... treat the color differently
   when it's over it than when it's not. And then put the percent, it needs a
   better visual treatment." So the fill is the whole 44 pixel row, the name
   and the number sit inside it, and the words are drawn twice: once in the
   panel's ink on the empty track, and once in the dark ink clipped to exactly
   the filled width, so a letter changes colour at the edge of the fill the
   way a gauge does. --w carries the width to the clip, and rbPaint moves
   both together. The second copy is aria-hidden: one reading, said once.

   THE ROW NAMES ITS CIRCLE, round OJ. o.fk is the glass bar's own layer key
   for the same reading, written to data-fk: Coherence is the laws summed, so
   it is the Laws circle; Decoherence is the circle of the same name, and both
   circles print the figure the row does; Flow is the seats' chain. Vitality,
   awareness and will are the core's triad and have no circle, so they carry
   data-fk="core". A pointer on the circle lights its row in the rail
   (ui/railtiles.js); the rail does not reach back, which is the ruling.

   EVERY ROW WEARS ITS MARK. A thing with a name has an icon (o.ic), drawn
   inside .rb-n so the clipped second copy carries it across the edge of the
   fill with the word. Three more things ride inside a row when the reading
   has them, all read off the engine and none of them new arithmetic:
     o.pull   the share of the fill the shadow is holding down. Coherence is
              scaled by what the shadow leaves, so a hatched band along the
              fill's foot says how much of it is not getting through.
     o.cells  Flow's seven seat passes, root to crown, the numbers flSeats()
              already keeps and Flow is the product of, with o.held, which of
              them flSeats calls held. Round OM's sine wave drew them until
              30 October, when the owner picked r1 and its seven cells
              (rbRow below says how they read).
     o.col    the bar's own colour, where the colour is the element it
              reflects and not its figure, round OT, his words: "I want their
              colors to be representative of the elements that they reflect
              ... Vitality to me is energy. Energy is yellow. Awareness is
              Indigo will is blue." The three take the seat colours that carry
              those three, Solar, the 3rd Eye and Throat, from seatCol, so a
              lighting that moves the seats moves the bars with them. A bar
              with no o.col keeps the ramp by its figure, round OG.

   ROUND RB, EVERY ROW IS ONE BAR. His words: "every single element looks
   completely different ... This stack of elements should all be bar style
   with the symbolic icon and the text inside of the bar itself to maximize
   space." So the wave no longer takes a taller row of its own with no fill
   under it: Flow is a 44px bar like the others, filled to its figure, and the
   wave rides inside it between the name and the number. The seven
   decoherence hashes went with the same ruling and with round PC's "a solid
   bar of color": decoherence shares one bar with coherence now, rbPair below,
   and a hash row inside a pole would be a second drawing of the figure the
   pole already fills to. Where the shadow sits seat by seat is still the
   Decoherence reading's own list, and the wheel's.

   EVERY WORD CARRIES ITS MEANING, round PO. The one word on a bar is the
   carrier of its sentence, read off the meaning table (engine/data/gloss.js,
   the rail context) and never written here, so the tooltip, the screen
   reader's name and the gate all read the same sentence. */
/* THE RAIL'S LINE ART, 26 December. His words: "the field is using the old icons", and of shaded ones, "Go back to just
   the clean line art". The brush traces in three tones (RAIL_ART) are gone. Each mark is one open line in a 24 box, no
   fill and no second tone, in the row's own colour. The six acts are the Engine's own GATEGLYPH, read and not copied.
   Every surface that carries one of these marks reads it from here (railArt): the Field rail and its layer row, the
   Body's Flow key, the Avatar dials, the plans page's Shadow. */
var RAIL_LINE={
 lb_fetters:'M12 4a6 6 0 1 0 0 12 6 6 0 1 0 0-12M5.5 20h13',
 lb_saboteurs:'M9 7a5 5 0 1 0 0 10 5 5 0 1 0 0-10M15 7a5 5 0 1 0 0 10 5 5 0 1 0 0-10',
 lb_complexes:'M12 4.1a4.5 4.5 0 1 0 0 9 4.5 4.5 0 1 0 0-9M8.6 10.1a4.5 4.5 0 1 0 0 9 4.5 4.5 0 1 0 0-9M15.4 10.1a4.5 4.5 0 1 0 0 9 4.5 4.5 0 1 0 0-9',
 lb_hyper:'M8.7 4.7a4 4 0 1 0 0 8 4 4 0 1 0 0-8M15.3 4.7a4 4 0 1 0 0 8 4 4 0 1 0 0-8M8.7 11.3a4 4 0 1 0 0 8 4 4 0 1 0 0-8M15.3 11.3a4 4 0 1 0 0 8 4 4 0 1 0 0-8',
 lb_character:'M12 4a8 8 0 1 0 0 16 8 8 0 1 0 0-16M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8',
 lb_masks:'M4.5 6.5h15v4.5a7.5 7.5 0 0 1-15 0zM8 10.5h2.4M13.6 10.5H16',
 cq:'M3 11.5c2.6-6.4 6.4-6.4 9 0s6.4 6.4 9 0M4 20.5h16',
 shadow:'M3 8.5l2.8 4L8.4 5l3.4 10L14.6 7l2.6 7L21 6M4 20.5h16',
 halo:'M4 9.5a8 3.4 0 1 0 16 0a8 3.4 0 1 0-16 0M8.5 18.5c2.2 1.3 4.8 1.3 7 0',
 negative:'M12 21V3M5.5 4v4.2c0 3.4 2.6 5.3 6.5 5.3s6.5-1.9 6.5-5.3V4M9 17.5h6',
 masc:'M10 8.5a5.8 5.8 0 1 0 0 11.6 5.8 5.8 0 1 0 0-11.6M14.1 10.2L20.2 4M15.4 4h4.8v4.8',
 fem:'M12 2.8a5.8 5.8 0 1 0 0 11.6 5.8 5.8 0 1 0 0-11.6M12 14.4v7M8.7 18h6.6',
 vitality:'M12 2.8c3.4 4 6.2 7.2 6.2 11.2a6.2 6.2 0 0 1-12.4 0c0-4 2.8-7.2 6.2-11.2zM12 12.2c1.4 1.7 2.4 2.9 2.4 4.4a2.4 2.4 0 0 1-4.8 0c0-1.5 1-2.7 2.4-4.4z',
 rad:'M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8M12 2.5v2.7M12 18.8v2.7M2.5 12h2.7M18.8 12h2.7M5.3 5.3l1.9 1.9M16.8 16.8l1.9 1.9M18.7 5.3l-1.9 1.9M7.2 16.8l-1.9 1.9',
 flow:'M3 7.5c2-2.4 4-2.4 6 0s4 2.4 6 0 4-2.4 6 0M3 12.5c2-2.4 4-2.4 6 0s4 2.4 6 0 4-2.4 6 0M3 17.5c2-2.4 4-2.4 6 0s4 2.4 6 0 4-2.4 6 0',
 awareness:'M5.8 17.5a6.2 6.2 0 0 1 12.4 0M2.5 17.5h19M12 4.5v3.2M4.8 8.5l2.2 2.2M19.2 8.5L17 10.7',
 will:'M12 19.8V3.5M7.4 8.1L12 3.5l4.6 4.6M6 20h12',
 aware:GATEGLYPH.aware,
 detach:GATEGLYPH.detach,
 intent:GATEGLYPH.intent,
 ignore:GATEGLYPH.ignore,
 attach:GATEGLYPH.attach,
 averse:GATEGLYPH.averse};
function railArt(k){return RAIL_LINE[k]?'<path d="'+RAIL_LINE[k]+'"/>':'';}
var RB_IC={cq:railArt('cq'),
 dq:'<path d="M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17M4.2 14.2h15.6"/>',
 rad:railArt('rad'), vitality:railArt('vitality'), negative:railArt('negative'), masc:railArt('masc'), fem:railArt('fem'),
 aware:railArt('aware'), detach:railArt('detach'), intent:railArt('intent'), ignore:railArt('ignore'), attach:railArt('attach'), averse:railArt('averse'),
 shadow:railArt('shadow'), halo:railArt('halo'), flow:railArt('flow'), awareness:railArt('awareness'), will:railArt('will'),
 /* the two families' own marks: a centre line with a mark off it, and a run
    from one end with a mark along it */
 lean:'<path d="M12 3.5v17M3.5 12h17"/><circle cx="16.5" cy="12" r="2.4"/>',
 amount:'<path d="M3.5 7v10M3.5 12h11.5"/><circle cx="17.4" cy="12" r="2.4"/>',
 chevL:'<path d="M14.5 6l-6 6 6 6"/>', chevR:'<path d="M9.5 6l6 6-6 6"/>'};
/* THE HALO AND THE PITCHFORK, round OT, his words: "benign malignant, I want a
   halo and a pitchfork." They are the compass's own two ends, GL_HALO and
   GL_FORK below, read when a bar is drawn and not when this file loads,
   because those two are declared further down it. One thing, one mark. A key
   that is already markup, a seat's or a pole's own glyph, is drawn as it is. */
function rbIcon(k){
 var d=(k&&k.charAt(0)==='<')?k:k==='fork'?'<path d="'+GL_FORK+'"/>'
  :(RB_IC[k]||(k&&QICON[k])||'');
 return d?'<svg class="rb-ic" viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>':'';}
/* ONE WORD AND ITS SENTENCE, read off the table. A word the table has no
   sentence for says nothing rather than a guess, and the gate calls it bare. */
function rbSay(word){return (typeof unpackOf==='function')?unpackOf(word,'rail'):'';}
/* the seven seats' passes, root first, straight off r.seats (compute.js
   seatRows, 15 November): BANDS order already, so no K2B lookup is needed
   to line them up. Pass is seatRows().pass, and Flow is their product
   (r.flow), the one figure read off this same table now, not a second copy
   of its arithmetic. ui/map.js's flSeats/flSpeed stay as they were for their
   own, separate callers. */
function rbSeatPass(seats){
 return (seats||[]).map(function(s){return Math.max(0,Math.min(1,s.pass));});}
/* WHICH SEATS ARE HELD, root first, r.seats' own rule: at least two of the
   seat's addresses, and at least 28 percent of them, carrying. The r1
   mockup's second round caught "blocked at Root" on a root holding back 7
   percent with two addresses of sixteen carrying, which is a person called
   blocked who holds nothing there, so only a held seat can be where Flow is
   blocked. */
function rbSeatHeld(seats){return (seats||[]).map(function(s){return !!s.held;});}
/* EACH SEAT BY FLOW'S OWN NAME for it, FLOWSEAT's n, root first: FLOWSEAT
   calls the 3rd Eye "Brow", which the meaning table already reads as the
   3rd Eye. Measured 30 October at 1600, where a cell is 35.4 pixels: "3rd
   Eye" needs 36 even at 10px. This is a label lookup only, no arithmetic,
   so it stays off r.seats and reads FLOWSEAT directly by band. */
function rbSeatNames(){var by={};
 FLOWSEAT.forEach(function(x){by[K2BAND[x.k]]=x.n;});
 return BANDS.map(function(b){return by[b]||b;});}
/* the held seat that passes on the least, or -1 when no seat is held */
function rbBlock(pass,held){var i=-1;
 for(var j=0;j<7;j++)if(held&&held[j]&&(i<0||pass[j]<pass[i]))i=j;
 return i;}
/* THE STEP. What is still moving after each seat, root to crown, as one line
   across the seven cells: it starts at the top, drops at each seat by what
   that seat holds back, and ends at the figure Flow prints. viewBox 700 by
   100, a cell a hundred wide. */
function rbStepD(pass){var cum=100, d='M0 0';
 for(var i=0;i<7;i++){cum=cum*Math.max(0,Math.min(1,pass[i])); d+='H'+(i*100)+'V'+(100-cum).toFixed(1)+'H'+((i+1)*100);}
 return d;}
/* THE SPOKEN NAME. A bar is read once to a screen reader, the way it is seen:
   its word, its figure or that nothing is read yet, then the same sentence
   the tooltip carries, then what pressing it does. */
function rbAria(nm,raw,read,say,does){
 return nm+', '+(read&&raw&&raw!=='–'?raw:read?'zero':'not read yet')+'. '+(say?say+' ':'')+(does||'');}
/* AN AMOUNT, 30 October, r1 "the level" from mockups/dual-readings, picked by
   the owner for the left-hand side, his words: "Yeah, those are the menus I
   like. For the left-hand side." The review graded what this replaced C+ for
   one reason: "the rail draws a lean and an amount with the same shape, so
   the eye cannot tell which way from how much without reading the words."
   Round OG's fill was the whole 44px row with the words inside it, and
   rbPair below borrowed that same fill for the pairs, so a lean and an
   amount were one drawing.

   So an amount is one line of words over one track. Its mark and its word on
   the left, its figure on the right where the fill is heading, and a track
   under both that fills from the left end, which is none of it, toward the
   right, which is all of it. Ticks at a quarter, a half and three quarters,
   and a 2px head at the end of the fill so a small figure still has an edge.
   The pair below has the same line, the same track height and the same gap,
   and a centre line where this one has none: that difference is the whole
   point.

   Flow is seven cells, root to crown, in place of round OM's wave, which the
   r1 review records as replaced. Each cell is its seat's colour filled from
   the foot to what that seat passes on, so the hatching left above it is what
   it holds back. One line steps down across them by what each seat holds, and
   lands on the figure Flow prints. The ringed cell is where Flow is blocked,
   the held seat passing on the least (rbBlock), and its name is said beside
   the word Flow. A person with no held seat is not blocked anywhere.

   The fill keeps its width, written here and tweened by rbPaint, because the
   functional gate reads it as the figure. Every value is in the markup, so
   the row is correct before any motion runs and with none. */
function rbRow(q,nm,pct,raw,o){
 o=o||{};
 var p=Math.max(0,Math.min(100,+pct||0)), read=!o.unread, w=read?p.toFixed(2):'0';
 var cl=function(v){return Math.max(0,Math.min(1,+v||0));};
 var sv=null, track='', seats='', sub='', cls='';
 if(o.cells&&o.cells.length===7){cls=' rb-flow';
  if(read)sv=o.cells.map(cl);
  var bl=read?rbBlock(sv,o.held):-1;
  if(read)sub='<em class="rb-sub'+(bl<0?'':' bk')+'"'+(bl<0?'':' style="--bc:'+seatCol(BANDS[bl])+'"')+'>'
   +(bl<0?'no point blocked':'blocked at '+esc((o.names||BANDS)[bl]))+'</em>';
  track='<span class="rb-t rb-cells" aria-hidden="true">'
   +BANDS.map(function(b,i){
    /* THE NEGATIVE SPACE IS SHADOW, 1 December, his words: "for the flow
       area, the negative space, that is shadow. Is there anything we can
       do with that?" The hatch above each cell's fill was always exactly
       that: what the seat holds back, 1 minus pass, drawn and never
       moving. A held seat's own hatch breathes now, --hb carrying how
       much there is to hold, the animation (head.html, .rb-cell.hd) tied
       to the Field's own --rate, the same clock the fill's own sweep
       already runs on. An unheld seat's hatch stays exactly as still as
       it always was: only a seat that is really holding gets a pulse,
       so the eye finds where without reading a word. */
    var held=read&&o.held&&o.held[i];
    /* --ci, root to crown, is the cell's own stagger: --k above it is the
       whole ROW's place among the rail's bars (the fill's own sweep reads
       it), and every cell in one row would inherit the same --k, so seven
       hatches would have breathed as one held breath rather than root to
       crown a beat apart. */
    return '<i class="rb-cell'+(i===bl?' bk':'')+(held?' hd':'')+'" style="--sc:'+seatCol(b)+';--ci:'+i
     +(held?';--hb:'+(1-(sv?sv[i]:0)).toFixed(4):'')+'">'
    +'<b style="transform:scaleY('+(sv?sv[i]:0).toFixed(4)+')"></b></i>';}).join('')
   +(sv?'<svg class="rb-step" viewBox="0 0 700 100" preserveAspectRatio="none"><path d="'+rbStepD(sv)+'"/></svg>':'')
   +'</span>';
  seats='<span class="rb-seats" aria-hidden="true">'+BANDS.map(function(b,i){
   return '<span'+(i===bl?' class="bk" style="--bc:'+seatCol(b)+'"':'')+'>'+esc((o.names||BANDS)[i])+'</span>';}).join('')+'</span>';}
 else track='<span class="rb-t" aria-hidden="true"><s style="left:25%"></s><s style="left:50%"></s><s style="left:75%"></s>'
  +'<i class="rb-f" style="width:'+w+'%"></i><em class="rb-h"></em></span>';
 var c=read?(o.col||rbCol(p,o.bad)):'var(--dim)';
 /* A GATE'S BAR IS THIS BAR. o.gate names the gate it stands for, 18
    November, the Psyche panel's Action section: the row carries data-gate and
    the .gate-r class the delegated click reads (ui/ui.js) and no data-q, so a
    press opens the gate's own drill and not a reading it is not one of. o.side
    is which side of the law it stands on, 'higher' or 'lower', for the hatch
    the broken fill wears in head.html. Nothing else about the row differs. */
 return '<button type="button" class="kb rbar'+cls+(read?'':' off')+(o.gate?' gate-r':'')+'" '
  +(o.gate?'data-gate="'+esc(o.gate)+'"'+(o.side?' data-side="'+esc(o.side)+'"':''):'data-q="'+q+'"')+' data-w="'+p.toFixed(2)+'"'
  +(o.fk?' data-fk="'+o.fk+'"':'')+(o.bad?' data-bad="1"':'')
  +(sv?' data-s="'+sv.map(function(v){return v.toFixed(3);}).join(',')+'"':'')
  +' data-v="'+esc(raw)+'" style="--c:'+c+'"'
  +(o.title?' data-tip-k="'+esc(nm)+'" data-tip="'+esc(o.title)+'"':'')
  +' aria-label="'+esc(rbAria(nm,raw,read,o.title,o.gate?'Opens the action.':'Opens the reading.'))+'">'
  +'<span class="rb-row"><span class="rb-n">'+rbIcon(o.ic)+esc(nm)+'</span>'+sub
  +'<span class="rb-v">'+esc(raw)+'</span></span>'
  +track+seats
  +'<span class="rb-d" aria-hidden="true"></span></button>';}
/* ONE READING AS THE BODY PAGE'S BUTTON, 1 December, for the Field's four
   (ui/ui.js says his words). fbOrb's markup (ui/fieldbar.js) to the class,
   so .fb-orb, .fb-arc, .fb-v and .fb-nm draw it with no rule of their own,
   written as a string because #keylo is rewritten whole on every render.
   The ring is filled to pct and the pill prints raw, rbRow's two numbers, so
   the ring and the figure are one reading. It is rbRow's door and not a
   switch: .kb and data-q, the delegated press in ui/ui.js, and no .on,
   because nothing here is turned on or off. Unread draws the track, a dash
   and the dim ink, the way rbRow's .off does.

   o.hue KEEPS THE COLOUR ON AN UNREAD TILE, 6 December, for the six moves.
   Their colour names the zone a move belongs to, right action or wrong
   action, which is true before any story has been read; Vitality's colour
   is its seat's, and an unread Vitality has no seat lit, so it stays dim.
   An unread six still prints the dash in a dim pill and the dim name
   (.rb-orbs .off), so the colour never claims a reading it does not have.
   The owner, on the six drawn grey: "These colors should also reflect the
   zone that they represent." */
function rbOrb(q,nm,pct,raw,o){
 o=o||{};
 var read=!o.unread, p=read?Math.max(0,Math.min(100,+pct||0)):0;
 return '<button type="button" class="kb fb-b rb-orb'+(read?'':' off')+'" data-q="'+q+'" data-w="'+p.toFixed(2)+'"'
  +(o.fk?' data-fk="'+o.fk+'"':'')+' data-v="'+esc(raw)+'" style="--c:'+(read||o.hue?o.col:'var(--dim)')+'"'
  +(o.title?' data-tip-k="'+esc(nm)+'" data-tip="'+esc(o.title)+'"':'')
  +' aria-label="'+esc(rbAria(nm,raw,read,o.title,'Opens the reading.'))+'">'
  +'<span class="fb-orb"><svg class="fb-arc" viewBox="0 0 40 40" aria-hidden="true">'
  +'<circle class="trk" cx="20" cy="20" r="18"/>'
  +'<circle class="val" cx="20" cy="20" r="18" pathLength="100" stroke-dasharray="'+p.toFixed(1)+' 100"/></svg>'
  +'<span class="fb-gl">'+rbIcon(o.ic)+'</span>'
  +'<span class="fb-v">'+esc(raw)+'</span></span>'
  +'<span class="fb-nm">'+esc(nm)+'</span></button>';}
/* THE BARS RUN AT THE FIELD'S OWN RATE. pulseRate in ui/wheel.js is the one
   clock every thread on the Field runs on, and it is the Shadow layer's: DQ
   sets how fast. A bar's light sweeps at that rate, so a person carrying more
   shadow sees the rail run faster, and a record with none sees it steady.
   The shadow's own breath used to be a CSS swing on the decoherence row; the
   row is half of the CQ and DQ pair since round RB, and the breath is the
   swing of its edge (rbPair). One custom property on the dock, written when a
   reading is and never per frame. */
function rbRate(r){
 var d=document.getElementById('fdock'); if(!d)return;
 var dq=clamp((+(r&&r.DQ)||0)/100,0,1), v=lerp(PUL_LO,PUL_HI,dq).toFixed(3);
 d.style.setProperty('--rate',v);
 /* the Action bars in the left rail's Psyche panel are rbRow's own bars and
    sweep at the same rate, though they stand outside the dock (18 November) */
 var g=document.getElementById('gaterows'); if(g)g.style.setProperty('--rate',v);}
/* ============================================================
   WHAT A BAR DOES, ONE LANGUAGE. Three verbs and no others, every one of them
   an opacity or a transform except the fill's own width, which the gate reads
   and which therefore keeps its tween, ENTER_SPAN on the wheel's cubic out.

     arrive   the first time the rail is seen, once per session: each row
              slides 10px in from the left and fades over 260ms, on the
              wheel's own ENTER_STAGGER, as its fill sweeps from empty.
     rest     a light travels the fill at the Field's rate. CSS, nothing in a
              frame. The pairs' edges swing on the Field's clock (rbPair).
     move     a reading that changes. The fill tweens. A head, the fill's
              leading edge, throws past it on a rise and settles, and on a fall
              just follows, so a gain has energy and a loss has weight. A
              hairline stays where the fill stood and fades over 2.4s, and a
              chip says by how much for the same 2.4s. A second change inside
              the window adds to the first, so a drag reads as one total.

   A profile arriving is not an edit: switching person moves every bar to a
   stranger's figure, so the fills sweep and the heads throw but no chip says
   +31 over somebody else's reading, and no hairline marks a place the person
   never stood. Under reduced motion, Quiet and Rm the figure is written in
   the frame the render lands in, and the chip still prints for 2.4s and
   clears, with no slide, the way a status does.

   THE TICK IS THE FIELD'S. rbTick runs inside loop() in ui/ui.js and writes
   nothing at all when no bar is moving, so a still rail costs the page no
   script. The single rows each own a record, RBMO, keyed by host and position
   because the markup is rewritten on every render and the record has to
   outlive the element it is painted on.
   ============================================================ */
var RBMO={}, RB_LIVE=false, RB_WHO=null;
var RB_ENTER=260, RB_HEAD=700, RB_CHIP=2400, RB_GHOST=2400;
function rbStill(){var c=document.body.classList;return !!REDUCED||c.contains('quiet')||c.contains('rm');}
function rbE3(x){return x<=0?0:x>=1?1:1-Math.pow(1-x,3);}
/* THE NAMED CURVES, for anything drawn by hand, READ OFF THE SHEET'S OWN
   TOKENS (shell/head.html), so a canvas, a script and a card move the same way
   and one edit there retimes all three. out arrives, in leaves, move is a slow
   start and a long soft stop, land overshoots once, breath is an even in and
   out. MOTION.css holds the same five for element.animate. No sheet, no curve:
   the move is then even. */
var MOTION=(function(){
 var C={}, M={css:{}};
 ['out','in','move','land','breath'].forEach(function(k){var v=null;
  try{v=getComputedStyle(document.documentElement).getPropertyValue('--ease-'+k).match(/-?[\d.]+/g);}catch(e){}
  C[k]=(v&&v.length===4)?v.map(Number):[0,0,1,1];});
 Object.keys(C).forEach(function(k){
  var c=C[k], x1=c[0], y1=c[1], x2=c[2], y2=c[3];
  M.css[k]='cubic-bezier('+c.join(',')+')';
  M[k]=function(x){
   if(x<=0)return 0; if(x>=1)return 1;
   /* halving, not Newton: it cannot fail where a curve runs flat */
   var lo=0, hi=1, u=x, i, m;
   for(i=0;i<22;i++){ u=(lo+hi)/2; m=1-u; if(3*x1*u*m*m+3*x2*u*u*m+u*u*u<x)lo=u; else hi=u; }
   m=1-u; return 3*y1*u*m*m+3*y2*u*u*m+u*u*u;};});
 return M;})();
/* WHAT CHANGED, SAID ONCE AND LET GO. The hairline where the fill stood and
   the chip are CSS animations on a negative delay, set by the time already
   spent, so a rewrite of the markup mid fade continues them and does not
   restart them. */
function rbGhost(el,m,now){
 if(REDUCED||!m||!m.gt||now-m.gt>=RB_GHOST)return;
 el.style.setProperty('--gw',m.gw.toFixed(2)+'%');
 el.style.setProperty('--gd',(-(now-m.gt)).toFixed(0)+'ms');
 el.classList.add('rb-gh');}
function rbChip(el,m,now){
 if(!m||!m.chip||now-m.ct>=RB_CHIP)return;
 var d=el.querySelector('.rb-d'); if(!d)return;
 var age=now-m.ct;
 d.textContent=m.chip; d.className='rb-d on'+(m.chipBad?' bad':'');
 if(rbStill()){
  /* prefers-reduced-motion turns every CSS animation off at the root, so a chip
     that is cleared by one would never print: it is held lit by its class and
     put away by a timer, once, at the 2.4s every chip lives for */
  d.classList.add('st');
  if(m.ctm!==m.ct){m.ctm=m.ct; setTimeout(function(){
   [].forEach.call(document.querySelectorAll('#fdock .rb-d.st'),function(e){e.className='rb-d';});},Math.max(0,RB_CHIP-age));}}
 else d.style.setProperty('--cd',(-age).toFixed(0)+'ms');}
function rbSeatsOf(el){var s=el.getAttribute('data-s'); return s?s.split(',').map(parseFloat):null;}
function rbFx(m,el,f,now){
 if(m.still)return;
 var k=now-m.t0;
 if(m.first){var ee=rbE3(k/RB_ENTER);
  el.style.opacity=ee<1?ee.toFixed(3):''; el.style.transform=ee<1?'translateX('+(-10*(1-ee)).toFixed(2)+'px)':'';}
 var hd=el.querySelector('.rb-h'); if(!hd||!m.tw)return;
 var a=0, x=f*m.tw/100;
 if(m.dir&&k>=0&&k<RB_HEAD&&m.w1>.2){
  /* a rise overshoots by an eighth of the move, three pixels at least and
     eight at most, on a spring that is settled inside the head's own 700ms */
  if(m.dir>0){var amp=Math.max(3,Math.min(8,Math.abs(m.w1-m.w0)*m.tw/100*.12)), ts=k/1000;
   x+=amp*Math.sin(24*ts)*Math.exp(-7*ts);}
  a=1-rbE3(k/RB_HEAD);}
 hd.style.transform='translateX('+Math.max(0,Math.min(m.tw,x)).toFixed(2)+'px)';
 hd.style.opacity=a.toFixed(3);}
/* THE FIELD'S FOUR BUTTONS RIDE THE SAME MOVER, 1 December. Vitality,
   Awareness, Will and Radiance became rbOrb's ring tiles, and a ring written
   into markup rewritten on every render can never run a CSS transition, so
   it snapped where its bar had swept (EZ: "I want to be able to see the
   animations on these"). RB_ROW is every row the mover drives, so an orb
   takes the bar's record, its sweep and its count; its fill is the ring's
   dash and its figure is the pill. */
var RB_ROW='.rbar,.rb-orb';
function rbPaint(m,now){
 var h=document.getElementById(m.host), el=h?h.querySelectorAll(RB_ROW)[m.j]:null; if(!el)return;
 var e=crMoAt(m,now), f=m.w0+(m.w1-m.w0)*e, i=el.querySelector('.rb-f');
 if(i)i.style.width=f.toFixed(2)+'%';
 var arc=el.querySelector('.fb-arc .val'); if(arc)arc.setAttribute('stroke-dasharray',f.toFixed(2)+' 100');
 if(m.n0!==null&&m.n1!==null){var txt=(m.n0+(m.n1-m.n0)*e).toFixed(m.dp)+m.suf;
  el.querySelectorAll('.rb-v,.fb-v').forEach(function(pv){pv.textContent=txt;});}
 if(m.s1&&m.s0&&m.s1!==m.s0){
  /* FLOW'S SEVEN CELLS fill between the old passes and the new on the row's
     own ease, and the step line is redrawn through them, so the line and the
     cells it runs across are never two frames apart */
  var cs=el.querySelectorAll('.rb-cell b'), st=el.querySelector('.rb-step path');
  var ps=m.s1.map(function(v,q){return m.s0[q]+(v-m.s0[q])*e;});
  for(var z=0;z<cs.length&&z<7;z++)cs[z].style.transform='scaleY('+ps[z].toFixed(4)+')';
  if(st)st.setAttribute('d',rbStepD(ps));}
 rbFx(m,el,f,now);}
function rbTick(now){
 var live=false;
 Object.keys(RBMO).forEach(function(k){var m=RBMO[k]; if(m.done)return;
  rbPaint(m,now); if(now<m.t0+m.span)live=true; else m.done=true;});
 RB_LIVE=live;}
function rbMotion(hosts){
 var now=performance.now(), fresh=[], still=rbStill();
 var who=((typeof CURP!=='undefined'&&CURP&&CURP.id)||'')+':'+S.who, arrival=(who!==RB_WHO); RB_WHO=who;
 hosts.forEach(function(h){
  if(!h)return;
  h.querySelectorAll(RB_ROW).forEach(function(el,j){
   /* read off the row and not its host, as crMotion does: #key takes no box
      of its own in the dock */
   if(!el.offsetParent)return;
   var key=h.id+':'+j, m=RBMO[key], off=el.classList.contains('off'),
    to=off?0:(parseFloat(el.getAttribute('data-w'))||0),
    /* THE FIGURE IS READ OFF data-v, WHICH NOTHING ANIMATES, and not off
       the figure on screen, which rbPaint is counting. railFirstSight calls
       this a second time inside the same render, after the first call had
       started every figure counting up from "0%", so the second read "0%"
       as the reading, called it a fall, and chipped "−20%" on DQ and the
       whole figure on every row; the next render then chipped it back up.
       A person arriving got six chips over their own readings, the thing
       rbMotion's arrival rule exists to prevent. Measured 30 October on
       Diane at 1600, the old build and this one alike. */
    pv=el.querySelector('.rb-v,.fb-v'), num=crMoNum(el.getAttribute('data-v')||(pv?pv.textContent:'')), n1=num?num.n:null,
    tt=el.querySelector('.rb-t'), sv=rbSeatsOf(el);
   if(m&&Math.abs(m.w1-to)<.05&&m.n1===n1){
    m.tw=tt?tt.offsetWidth:0; m.s1=sv;
    if(!m.done)rbPaint(m,now);
    rbGhost(el,m,now); rbChip(el,m,now); return;}
   var nm={host:h.id,j:j,w1:to,n1:n1,dp:num?num.dp:0,suf:num?num.suf:'',dur:ENTER_SPAN,span:ENTER_SPAN,
    t0:now,done:false,tw:tt?tt.offsetWidth:0,bad:el.hasAttribute('data-bad'),dir:0,first:false,still:still,
    s0:sv,s1:sv,chip:'',ct:0,chipBad:false,dsum:0};
   if(still){nm.w0=to;nm.n0=n1;nm.done=true;}
   else if(!m){nm.w0=0;nm.n0=n1===null?null:0;nm.first=true;nm.dir=1;nm.s0=sv?sv.map(function(){return 0;}):null;
    nm.span=Math.max(ENTER_SPAN,RB_HEAD,RB_ENTER);
    fresh.push({m:nm,r:el.getBoundingClientRect()});}
   else{
    /* from wherever the last one had got to, so a second change mid sweep
       turns rather than jumping back to where the first began */
    var e=crMoAt(m,now);nm.w0=m.w0+(m.w1-m.w0)*e;
    nm.n0=(m.n0!==null&&m.n1!==null&&n1!==null&&m.suf===nm.suf)?m.n0+(m.n1-m.n0)*e:null;
    /* m.s0 IS NULL WHEN THE ROW FIRST ARRIVED WITH NO SEAT WAVE. The settled
       path above refreshes m.s1 and never m.s0, so a row that gained its wave
       later held s1 and a null s0, and the next change threw on m.s0.map
       inside render. Seen in tests/functional.js on the percent phase 2
       build, where the Flow figure stopped moving between two renders and
       took that path. With no s0 the wave starts where it now is. */
    if(m.s0&&m.s1&&sv&&m.s1.length===sv.length)nm.s0=m.s0.map(function(v,q){return v+(m.s1[q]-v)*e;});
    nm.dir=to>m.w1+.05?1:to<m.w1-.05?-1:0;
    nm.span=Math.max(ENTER_SPAN,nm.dir?RB_HEAD:0);}
   /* a figure that moved, and not the first sight of one and not a different
      person's, says so */
   if(m&&!arrival){
    if(Math.abs(m.w1-to)>=.5){nm.gt=now;nm.gw=m.w1;}
    else if(m.gt){nm.gt=m.gt;nm.gw=m.gw;}
    if(n1!==null&&m.n1!==null&&n1!==m.n1){
     var d=n1-m.n1, up=(now-m.ct<RB_CHIP)&&m.chip&&((m.dsum>0)===(d>0));
     nm.dsum=up?m.dsum+d:d;
     var txt=Math.abs(nm.dsum).toFixed(nm.dp);
     /* the chip carries the pill's own unit, 17 October, percent phase 2: a
        bare "+3" beside "61%" was a move in a unit the row does not show */
     if(+txt>0){nm.chip=(nm.dsum>0?'+':'−')+txt+nm.suf;nm.ct=now;nm.chipBad=nm.bad&&nm.dsum>0;}}
    else if(m.chip&&now-m.ct<RB_CHIP){nm.chip=m.chip;nm.ct=m.ct;nm.chipBad=m.chipBad;nm.dsum=m.dsum;}}
   RBMO[key]=nm; rbPaint(nm,now); rbGhost(el,nm,now); rbChip(el,nm,now);});});
 fresh.sort(function(a,b){return a.r.top-b.r.top;});
 function go(){var t=performance.now();
  fresh.forEach(function(f,i){f.m.t0=t+Math.min(i,8)*ENTER_STAGGER; rbPaint(f.m,t);});
  if(Object.keys(RBMO).some(function(k){return !RBMO[k].done;}))RB_LIVE=true;}
 /* under the sheet the bars hold empty, and the sweep starts as it clears */
 if(fresh.length&&!isBooted()){
  fresh.forEach(function(f){f.m.t0=Infinity; rbPaint(f.m,now);});
  afterBoot(go);}
 else go();
}
/* ============================================================
   A PAIR, ONE TRACK WITH A LINE AT 50 AND ONE MARK. 30 October, r1 "the
   level" from mockups/dual-readings, picked by the owner for the left-hand
   side: "Yeah, those are the menus I like. For the left-hand side." It
   replaces round RB's bar, where each pole was a colour pressing in from its
   own end with its word and figure inside it and the edge between them
   swinging. The review graded that C+: a lean and an amount were drawn with
   the same shape, and CQ and DQ pressed in toward each other as though they
   were one figure, when DQ is not 100 less CQ (engine/compute.js, ruled).

   THE LINE OF WORDS. Each pole's mark and word at its own end, in the dim ink,
   and the pole the person leans to lit in the full ink. Over the centre line,
   because that is where a lean is measured from, one figure: how far, in the
   leaning side's colour, with a chevron pointing to that side. One figure and
   not two, round 1 of the mockup's own review: the figure at each pole said
   one reading twice. Even prints 50% with no chevron and lights neither.

   THE TRACK. Its two halves are tinted in their poles' colours, faintly, so
   the colours are the legend. A fill grows from the centre line toward the
   leaning side, as far as the lean goes, and a mark stands where the person
   sits. The mark is placed from the left end at the right pole's share, so a
   person who is all CQ has it pinned at CQ's end, and ten of the sixteen
   sampled people read 100% positive, so a mark at an end is the usual case
   and not an edge case.

   THE THREE PAIRS, and why each is a pair:
     coherence   CQ against its own shadow, lawSQ, which is 100 less CQ by
                 construction (engine/compute.js, 27 October), so a line at 50
                 between them is real. DQ is not on this line: it is an amount
                 and moves under How much, where the arithmetic puts it.
     orientation benign against malignant, leanRead's two shares of one whole
     balance     masculine against feminine, the two means as shares of their
                 sum

   WHAT SWINGS, AND WHY IT IS NOT INVENTED. A pale band is the range the
   reading wanders in, and a faint second mark wanders inside it on the
   Field's own clock, S.t, while the real mark holds the figure printed:
     coherence   cqRange (ui/personas.js) on rbDrift, the band the compass
                 marker beside the wheel already rides, so the two move as one
     orientation the field's half of the lean follows coherence through the
                 same drift, scaled by leanRead's trust (leanSwing, ui/ui.js).
                 A coherence that never dips under fifty never moves it.
     balance     nothing in the engine moves it between readings, so it holds
                 still. A swing with no number under it would be decoration.

   THE WORDS AND THE DOORS are rbPair's as they were: a pole that is its own
   reading is its own door, half the row each, carrying its word, its sentence
   and its spoken name; a pair that is one reading is carried by its host.

   COST. Every position is a percent transform written into the markup, so a
   row is right with no script, and rbPairPaint only moves what has moved: the
   mark, the two fills and the wandering mark, a compositor move each.

   STILL. Reduced motion, Quiet and Rm get the figures where they are: no
   sweep in, and the wandering mark rests on the real one.
   ============================================================ */
var RB2={}, RB2_ON=false;
/* the compass marker's own wander, lifted so the two are one function */
function rbDrift(t){return Math.sin(t*0.55)*0.62+Math.sin(t*0.23+1.1)*0.38;}
/* A FIGURE AS THE BAR PRINTS IT, through the registry. Every pole on a pair
   bar is already a share of a hundred, so each names its kind (cq, dq, lean)
   and fmtPct prints it: a whole percent, and nought is the dash.
   rbBare is gone, 17 October, percent phase 2. Round PQ ("No, it doesn't need
   to be a percent. Just a number.") is superseded for CQ and DQ by the 16
   October ruling, his words: "Instead of 0.0, site wide, we need to convert
   those numbers into percent." DECISIONS.md, 16 October. */
function rbVal(P,v){return fmtPct((P&&P.kind)||'lean',v);}
/* the side a pair leans to, read the way it prints: the left share rounded,
   the right its complement, so the figure and the lit pole always agree */
function rbPairSide(o){
 if(!o.read)return 0;
 var lr=Math.round(clamp(+o.L.v||0,0,100)), rr=100-lr;
 return lr>rr?-1:rr>lr?1:0;}
/* A PAIR WHOSE MARK IS NOT A SHARE NAMES ITS OWN FIGURE. The stack's child
   emotion bars place the mark by held less installed (stkFetBar, ui/ui.js),
   so the leaning pole's v is a position and printing it would print a share
   nobody holds. Such a pair hands over fig, the leaning pole's own amount,
   already formatted. Every other pair leaves it out and prints as it did. */
function rbPairFig(o){
 if(o.fig!==undefined)return o.fig;
 if(!o.read)return '–';
 var sd=rbPairSide(o);
 return sd<0?rbVal(o.L,o.L.v):sd>0?rbVal(o.R,o.R.v):'50%';}
/* each pair's spec as last drawn, by key, so the Field's rows (fieldRows,
   below) print the very figures the pair printed */
var RB_SPECS={};
/* the pairs that say both shares: coherence, orientation and balance */
var RB_BOTH={coh:1,lean:1,bal:1};
function rbPair(k,o){
 RB_SPECS[k]=o;
 var L=o.L, R=o.R, read=!!o.read, sd=rbPairSide(o);
 var lv=read?clamp(+L.v||0,0,100):50, x=100-lv;
 function pole(P,side){
  var lit=read&&sd===(side==='l'?-1:1);
  /* THE OTHER POLE'S SHARE, 24 December. The Field's rows (frPair, below) say
     both ends of a pair on a desktop, and a phone draws this bar instead, so
     the end not leaned to had no figure there and none behind its tap. It
     stands beside its own word, in that pole's quiet ink. The figure over the
     line is still the one lean, in .rb2-v. Only the Field's three pairs carry
     it: a pair with a figure of its own (fig) has no second share to say. */
  var other=read&&sd&&!lit&&o.fig===undefined&&RB_BOTH[k]
   ?' <span class="rb2-o" style="flex:none;position:relative;top:-1px;font-family:var(--num);font-size:12px;font-weight:500;line-height:1;font-variant-numeric:tabular-nums">'
    +esc(Math.round(P.v)>0?rbVal(P,P.v):'\u2013')+'</span>':'';
  return '<span class="rb2-p '+side+(lit?' lit':'')+'" style="--pc:'+P.c+'">'
   +(side==='l'?rbIcon(P.ic)+'<span class="rb2-n">'+esc(P.nm)+'</span>'+other:'<span class="rb2-n">'+esc(P.nm)+'</span>'+other+rbIcon(P.ic))+'</span>';}
 /* a pole with its own reading is its own door, half the row each, both at
    the 44px floor; a pair that is one reading is pressed as one, by its host */
 function key(P,side){
  if(!P.q)return '';
  var say=(rbSay(P.nm)+(P.note?' '+P.note:'')).trim();
  return '<button type="button" class="kb rb2-k '+side+'" data-q="'+P.q+'"'
   +(P.fk?' data-fk="'+P.fk+'"':'')+' style="--pc:'+P.c+'"'
   +' data-tip-k="'+esc(P.nm)+'" data-tip="'+esc(say)+'"'
   +' aria-label="'+esc(rbAria(P.nm,read?rbVal(P,P.v):'–',read,say,'Opens the reading.'))+'"></button>';}
 var sc=sd<0?L.c:sd>0?R.c:'var(--ink)';
 /* the band is given as a range of the left share, and drawn from the left
    end as the right share, where the mark is */
 var band='';
 if(read&&o.band){var b0=clamp(Math.min(o.band[0],o.band[1]),0,100), b1=clamp(Math.max(o.band[0],o.band[1]),0,100);
  if(b1-b0>0.05)band='<i class="rb2-band" style="left:'+(100-b1).toFixed(2)+'%;width:'+(b1-b0).toFixed(2)+'%"></i>';}
 var drift=read&&L.sw;
 /* DATA-FIGFIXED, 20 November. The figure printed in the middle is the
    dominant pole's own share, and equals the lean this bar draws, except
    when the caller hands over its own fig (fetBar and stkPolar's pattern
    rows): a held-less-installed amount or a chain weight, on its own scale,
    never the lean's position. The two are different quantities sharing one
    widget on purpose (the comment above rbPairFig says so), so a reader that
    checks the printed number against the drawn lean needs to know which
    case it is looking at without guessing from the numbers alone. This bit
    is that fact, carried on the markup the way the arc's own dasharray
    already carries a ring's. tests/pct.js reads it rather than assume. */
 return '<span class="rb2'+(read?'':' off')+'" data-pair="'+k+'"'+(o.fig!==undefined?' data-figfixed="1"':'')
  +' style="--lc:'+L.c+';--rc:'+R.c+';--sc:'+sc+'">'
  +'<span class="rb2-ln" aria-hidden="true">'+pole(L,'l')
  +'<span class="rb2-f">'+(sd<0?rbIcon('chevL'):'')+'<b class="rb2-v">'+esc(rbPairFig(o))+'</b>'+(sd>0?rbIcon('chevR'):'')+'</span>'
  +pole(R,'r')+'</span>'
  +'<span class="rb2-t" aria-hidden="true"><i class="rb2-h l"></i><i class="rb2-h r"></i>'+band
  +'<i class="rb2-fl l" style="transform:scaleX('+(Math.max(0,50-x)/50).toFixed(4)+')"></i>'
  +'<i class="rb2-fl r" style="transform:scaleX('+(Math.max(0,x-50)/50).toFixed(4)+')"></i>'
  +rbPullSeg(o,lv)
  +'<i class="rb2-mid"></i>'
  /* THE MARKS RIDE A RAIL THAT CLIPS. Each is a layer the track's width,
     slid by a percent of itself, so at a share of 80 its box runs 80 percent
     past the track's right end; the left column scrolled sideways by 231
     pixels at 1600 the first time this was built. The rail is the track
     plus the mark's own overhang and clips the rest. */
  +(read?'<i class="rb2-ride">'
   +(drift?'<i class="rb2-hold rb2-gh" style="transform:translateX('+x.toFixed(2)+'%)"><i></i></i>':'')
   +(rbPullW(o,lv)>=RB_PULL_RING?'<i class="rb2-hold rb2-ex" style="transform:translateX('+(x+rbPullW(o,lv)).toFixed(2)+'%)"><i></i></i>':'')
   +'<i class="rb2-hold rb2-nd" style="transform:translateX('+x.toFixed(2)+'%)"><i></i></i></i>':'')+'</span>'
  +key(L,'l')+key(R,'r')+'</span>';}
/* ============================================================
   THE SHADOW'S PULL, ON THE COHERENCE LINE. The board's CQ against DQ item,
   his words, 15 November: "the counter lever to CQ is DQ... the battle is CQ
   versus DQ... solve it for me in a simple, clean way."

   The first answer swapped this whole pair for a single CQ bar and was
   reverted the same day, because the pair's swing, drift band and ghost
   marks are tested behaviour (tests/railmenu.js, golden.js, pct.js). The
   systems pass of that round named the honest fix: the engine already
   computes the contest, EX = CQ times (1 less PULL) in compute(), and shows
   it nowhere. PULL is the lever read off the same 108 somatic points and four
   field anchors that DQ sums, so it is DQ's own arithmetic acting on CQ, not
   a second figure set beside it.

   So the pair keeps every part it had, and gains one connected reading,
   additive and optional: o.pull, the share of CQ the shadow holds back. A
   striped stretch runs from the mark toward the DQ end, as long as CQ times
   PULL on the track's own scale, and a hollow mark stands where it ends,
   which is EX, coherence as it is expressed. Nothing invented: two lengths
   the engine already returned. Every other pair leaves pull out and draws
   exactly as before, and the printed figure is still the lean.

   UNDER HALF A POINT IT IS NOT DRAWN. Marcus carries 99 points at a heaviest
   of 2.51 and the lever holds back a tenth of a point; a stripe that thin is
   a hairline that says something is there when, on this scale, nothing is.
   Measured on the roster, 6 December: Gordon 9.8 points, Ana 10.0, Derek
   6.2, James 5.4, Rosa, Sofia and Angela nothing.
   ============================================================ */
/* AND THE HOLLOW MARK WAITS FOR THREE POINTS. It is ten pixels across on a
   track about three hundred and forty wide at both widths, so under three
   points it lands on the solid mark and the two read as one blot: Lance 50,
   2.9 points, measured on the 390 shot. The stripe still says the pull is
   there; the ring arrives once it has room to stand apart. */
var RB_PULL_RING=3;
function rbPullW(o,lv){
 if(!o||!o.read||!(o.pull>0))return 0;
 var w=lv*clamp(+o.pull,0,1);
 return w>=0.5?w:0;}
function rbPullSeg(o,lv){
 var w=rbPullW(o,lv); if(!w)return '';
 return '<i class="rb2-pl" style="left:'+(100-lv).toFixed(2)+'%;width:'+w.toFixed(2)+'%"></i>';}
/* WHAT THE STRIPE MEANS, said on the DQ end's hover and tap and never printed
   on the rail (UNPACK EVERY SYMBOL, 27 November). Both figures are on CQ's own
   scale, through the registry, so the sentence and the track agree: CQ where
   the solid mark is, expression where the hollow one is. Nothing to say when
   rbPullW draws nothing, by the same half point. */
function pullSay(r){
 if(!r||!r.complete||!(r.PULL>0)||r.CQ*r.PULL<0.5)return '';
 return 'The striped stretch is the shadow’s pull: the charge you carry draws your coherence from '
  +fmtPct('cq',r.CQ)+' down to '+fmtPct('expression',r.EX)
  +(r.CQ*r.PULL>=RB_PULL_RING?', and the hollow mark is where it lands.':'.');}
/* ONE CHILD EMOTION AS ITS TWO POLES, the held pattern and its coherent
   opposite, for any surface. SV17, 5 November: he has asked for this bar by
   name three times, round RF on 3 October ("two opposing forces... the
   termination line between the two is data-driven"), the Insight cascade on
   4 November, and the Ritual popup now. The Insight cascade drew it first, as
   stkFetBar in ui/ui.js on PR 182, and these are that function's lines
   lifted out unchanged, so a ritual's bar and the cascade's are one drawing
   and not two. stkFetBar keeps its button and its words and should call this
   for the bar once both are merged; until then the two bodies are the same
   six lines, which is the one copy this file is allowed to carry for a day.

   THE LEAN IS THE DIFFERENCE, NOT THE SHARE. Held and installed are two
   amounts on the same nought to ten, so the mark sits at the centre less five
   points per unit of held over installed, and the figure over the line is the
   leaning pole's own amount through the registry. A share would pin Fear held
   at 0.5 and Fear held at 9 to the same end, both "100%". rbPair takes the
   figure as fig. k is the pair's key, unique on the page. */
function fetBar(ci,k){
 var c=CHILD[ci], v=S.charge[c.nm]||0, p=S.replace[c.nm]||0, read=v>0||p>0;
 var lean=clamp(50+(v-p)*5,0,100), fv=fmtPct('charge',v), fp=fmtPct('installed',p);
 var side=!read?0:Math.round(lean)>50?-1:Math.round(lean)<50?1:0;
 var ic='<path d="'+c.ic+'"/>';
 var spec={read:read, whole:true, fig:!read?'–':side>0?fp:fv,
  L:{nm:c.nm,ic:ic,c:seatCol(c.seat),v:lean},
  R:{nm:c.opp,ic:ic,c:'var(--accent)',v:100-lean}};
 return rbPair(k,spec);}
/* WHAT A HOST CARRIES for a pair that is one reading: its own sentence, then
   each pole's word and sentence, then the lean in words, never as a score.
   The same string is the tooltip's body and, with the figures said first, the
   spoken name. */
function rbPairSays(pairWord,o,lean){
 var s=[rbSay(pairWord),rbSay(o.L.nm),rbSay(o.R.nm)].filter(Boolean).join(' ');
 return (s+(lean?' '+lean:'')).trim();}
/* SAID IN WORDS, NOT PRINTED. This already read the registry, pct() off the
   pole's own kind, so the figure is the one the bar prints. Percent phase 3
   swapped it for fmtPct and the spoken name became "62%" and the dash, which
   a screen reader says as a symbol and which tests/functional.js's RB check,
   reading "N per cent" or "zero", failed on both pairs. A spoken name says
   the figure the way it is spoken. Put back as it was. */
function rbPairAria(pairWord,o,say,does){
 var f=function(P){var p=pct(P.kind||'lean',P.v);
  return P.nm+' '+(o.read?(p>0?p+' per cent':'zero'):'not read yet');};
 return pairWord+'. '+f(o.L)+', '+f(o.R)+'. '+say+(does?' '+does:'');}
/* a reading arrives. o is rbPair's own spec, with each pole's v, its swing
   sw(t) as an offset from v in the same units, and fw, the width that swing
   covers. Called by render() for each pair it writes. */
function rbPairSet(k,o){
 var m=RB2[k], now=performance.now(), still=rbStill();
 var lv=o.read?clamp(+o.L.v||0,0,100):0, rv=o.read?clamp(o.whole?100-lv:(+o.R.v||0),0,100):0;
 if(!m){RB2[k]=m={k:k,seen:false,l0:0,l1:lv,r0:0,r1:rv,t0:now,dur:ENTER_SPAN,last:{}};}
 else if(Math.abs(m.l1-lv)>.05||Math.abs(m.r1-rv)>.05){
  /* from wherever it had got to, so a second change mid sweep turns */
  var e=rbE3((now-m.t0)/m.dur);
  m.l0=m.l0+(m.l1-m.l0)*e; m.r0=m.r0+(m.r1-m.r0)*e; m.l1=lv; m.r1=rv; m.t0=now;
  if(still||!m.seen){m.l0=lv;m.r0=rv;}}
 m.o=o; m.read=!!o.read; m.whole=!!o.whole;}
/* where the mark, the two fills and the wandering mark go, and the figure
   the pair prints. Writes nothing that has not moved. */
function rbPairPaint(m,now){
 var el=m.el; if(!el||!m.read)return;
 var o=m.o, e=rbE3((now-m.t0)/m.dur), lv=m.l0+(m.l1-m.l0)*e, x=100-lv, still=rbStill();
 var put=function(sel,key,tf){if(m.last[key]===tf)return; m.last[key]=tf;
  var n=el.querySelector(sel); if(n)n.style.transform=tf;};
 put('.rb2-nd','nd','translateX('+x.toFixed(2)+'%)');
 put('.rb2-fl.l','fl','scaleX('+(Math.max(0,50-x)/50).toFixed(4)+')');
 put('.rb2-fl.r','fr','scaleX('+(Math.max(0,x-50)/50).toFixed(4)+')');
 /* the pull rides the mark through the sweep, as the same share of it, so
    the stripe and the hollow mark never sit where the reading is not */
 if(o.pull>0){var pw=lv*clamp(+o.pull,0,1);
  if(m.last.pl!==x.toFixed(2)+'/'+pw.toFixed(2)){m.last.pl=x.toFixed(2)+'/'+pw.toFixed(2);
   var pl=el.querySelector('.rb2-pl'); if(pl){pl.style.left=x.toFixed(2)+'%';pl.style.width=pw.toFixed(2)+'%';}}
  put('.rb2-ex','ex','translateX('+(x+pw).toFixed(2)+'%)');}
 if(o.L.sw){var gl=still?lv:clamp(lv+o.L.sw(S.t),0,100);
  put('.rb2-gh','gh','translateX('+(100-gl).toFixed(2)+'%)');}
 /* the figure counts out from the centre with the mark and is written as the
    reading once it lands, so what the row says is never a frame on the way */
 var txt=e<1?rbVal(o.L,Math.max(lv,100-lv)):rbPairFig(o);
 if(m.last.txt!==txt){m.last.txt=txt; var v=el.querySelector('.rb2-v'); if(v)v.textContent=txt;}}
/* the rail's pairs found again after a render or the column opening: each
   one takes its element, and the first sight of each sweeps out from the
   centre line, one after the other in reading order */
function rbPairs(){
 var now=performance.now(), still=rbStill(), dock=document.getElementById('fdock');
 RB2_ON=!!(dock&&dock.offsetParent&&S.tab===TAB.FIELD);
 var rows=dock?[].slice.call(dock.querySelectorAll('.rbar,.rb2')).filter(function(x){return x.offsetParent;}):[];
 rows.sort(function(a,b){return a.getBoundingClientRect().top-b.getBoundingClientRect().top;});
 Object.keys(RB2).forEach(function(k){var m=RB2[k];
  var el=dock?dock.querySelector('.rb2[data-pair="'+k+'"]'):null;
  if(!el||!el.offsetParent){m.el=null;return;}
  if(m.el!==el){m.el=el; m.last={};}
  if(!m.seen){m.seen=true;
   if(still||!m.read){m.l0=m.l1;m.r0=m.r1;m.t0=now;}
   else{var i=Math.max(0,rows.indexOf(el));
    /* from the centre and not from an end: a lean starts at even */
    m.l0=50; m.r0=50; m.dur=ENTER_SPAN;
    if(isBooted())m.t0=now+Math.min(i,8)*ENTER_STAGGER;
    else{m.t0=Infinity; afterBoot(function(){m.t0=performance.now()+Math.min(i,8)*ENTER_STAGGER;});}}}
  rbPairPaint(m,isFinite(m.t0)?now:-1);});}
function rbPairTick(now){
 if(!RB2_ON)return;
 for(var k in RB2){var m=RB2[k]; if(m.el)rbPairPaint(m,now);}}
/* ============================================================
   THE FOUR THAT MOVE THROUGH A PERSON, DRAWN.

   Ruled: the strip becomes a ring with the icon in the centre and a pill
   with the number, and the words go to their tooltips, which saves the space
   four labels were taking. CQ, DQ and SQ carry their letters. These four had
   no icon at all, because they had never needed one while the word was
   sitting next to them.

   Each is argued from what the reading is rather than from what the word
   sounds like, which is the rule the rest of the icon set keeps. Ring, never
   fill, on the same 24 unit grid.
   ============================================================ */
/* wrapped as markup, not as bare path data, because cr() drops the glyph
   straight into an svg and SEATGLYPH hands it a <path> element. Bare d data
   rendered as an empty ring, which is the one thing a glyph must never be. */
function qp(d){return '<path d="'+d+'"/>';}
const QICON_D={
 /* VITALITY. What is left after apathy and the shadow weight, so it is a
    shoot: the thing that grows back when the weight comes off. */
 /* REDRAWN 5 December, the owner's note on the Field's left rail: "those
    icons are really tiny ... redesigned so they are symbolically, visually
    representative." The team's pick (art direction, Petra Nikau on
    symbol), open to his correction. The shoot read as a cup at 18 pixels.
    His own word for this reading is energy ("Vitality to me is energy.
    Energy is yellow."), so it is a flame, with the second flame inside it
    that is what is left when the weight comes off. */
 vitality:'M12 21a6.5 6.5 0 0 1-6.5-6.5c0-3.6 2.4-5.6 4-8 .4 1.7 1.2 2.8 2.5 3.3'
   +'C12 6.6 13.4 4.2 15.6 2.6c.2 3.6 3.4 6.4 3.4 11.9A6.5 6.5 0 0 1 12 21z'
   +'M12 13c1.4 1.7 3 2.9 3 4.9a3 3 0 0 1-6 0c0-2 1.6-3.2 3-4.9z'};
const QICON={};
Object.keys(QICON_D).forEach(function(k){QICON[k]=qp(QICON_D[k]);});
/* WHETHER NOTHING HAS BEEN READ, asked of the engine and never typed. Surfaces
   that print a figure ask it before they do, and a figure printed off the seed
   is a figure about the seed. Round J13. */
function unreadNow(){try{return !!compute().unread;}catch(e){return false;}}
/* an address, a saboteur or a seat, rendered as one object */
/* EVERY ADDRESS RING PRINTS ITS FILL. 17 October, percent phase 2: the ring
   filled sq*10 and printed sq.toFixed(1), so one reading was drawn as 87 and
   printed as 8.7. Both are pct('weight') now, the registry's one formula
   (engine/pct.js), so the arc and the pill cannot disagree. A weight that
   rounds to nothing is the dash, and its title says nothing is held. */
function crNode(n,size,o){o=o||{};
 var f=fmtPct('weight',n.sq);
 return cr(n.b, pct('weight',n.sq)||0, Object.assign({size:size||'sm', raw:f,
  label:n.k, title:n.k+', '+n.b.toLowerCase()+' point. '+(f!==PCT_DASH?f+' left after the opposite':'Nothing held.')},o));}
/* An address row. analytics.js and drills.js each carried a byte identical
   copy of this markup, a filled dot plus a bare number, while crNode sat
   unused. crNode was built for exactly this: the ring carries the seat colour
   and the value, so the filled dot and the loose <b> both go. */
function addrRow(n,o){o=o||{};
 var opp=(CHILD.filter(function(c){return c.nm===n.cf;})[0]||{}).opp||'';
 /* The row named an address and went nowhere. runNodeDrill already exists and
    is already wired from the wheel, so the row carries its address and a
    delegated handler in ui.js opens the same drill. */
 /* the badge, not the ring and a bare number. This row is the one that
    prints Lethargy and Disconnection down a rail twenty at a time. */
 /* o.em and o.ink let a caller say something else at the right of the row,
    the Reading's direction word and seat name in round IT, without a third
    copy of this markup. Every caller that passes neither is unchanged. */
 /* o.ana, round RB: the row also carries the Analytics trail's key, and the
    trail's own handler opens it inside the trail (ui/analytics.js). The
    address handler in ui.js leaves a row carrying it alone. */
 return '<button type="button" class="ad-r" data-addr="'+n.i+'" '
  +(o.ana?'data-ana="addr|'+n.i+'" ':'')
  +'title="Open '+esc(n.k)+'">'+crbNode(n,'sm')
  +'<span>'+esc(n.k)+'</span><em'+(o.ink?' style="color:'+o.ink+'"':'')+'>'
  /* ROUND PO. When the right of the row is a seat, the seat says what it is. */
  +(function(t){return (typeof BANDS!=='undefined'&&BANDS.indexOf(t)>=0)?unp(String(t).toLowerCase(),t,'seat'):esc(t);}(
   o.em!=null?o.em:(opp||n.b)))+'</em></button>';}
/* ============================================================
   THE BADGE. AN ICON CARRYING ITS OWN PERCENT, AND THE NUMBER IN A PILL.

   Ruled, and repeated more than anything else: the named things print as a
   word and a bare figure. Lethargy 5.4. Disconnection 3.1. A figure with no
   shape next to it is the least readable way to carry a quantity, and after
   twenty of them down a rail a person is reading a spreadsheet of feelings.

   What replaces it is one object with two parts.

   The ICON carries the reading, as a ring drawn around its own glyph, so the
   quantity is a shape before it is a number and a row of these reads at a
   glance as a row of fuller and emptier rings. The glyph is the thing's own
   symbol, which is the icon rule: if it has a name it has an icon, the icon
   has a family, and the family has a colour that means something. The colour
   here is the seat.

   The PILL sits at the lower right of the icon and carries the actual
   figure, for when a person wants the number rather than the impression.
   Overlapping the icon rather than sitting beside it, because two things
   side by side are two things and this is one reading in two resolutions.
   ============================================================ */
const CRB={xs:{box:26,r:10,w:2.4},sm:{box:34,r:13.5,w:3},md:{box:44,r:17.5,w:3.6}};
function crBadge(band,pct,o){
 o=o||{};
 var size=o.size||'sm', G=CRB[size]||CRB.sm;
 var p=Math.max(0,Math.min(100,pct||0));
 var C=2*Math.PI*G.r, off=C*(1-p/100);
 var col=o.color||seatCol(band);
 /* THE CENTRE TAKES LETTERS AS WELL AS A DRAWING. Ruled: "CQ, DQ, SQ is
    essentially an icon, make this a centre ring element instead of a pill."
    For those three the letters are the icon, because they are the names
    everything in this product calls them by and a drawing would be a second
    name for a thing that already has one. Everything else gets a drawing. */
 var glyph=o.glyph||SEATGLYPH[band]||SEATGLYPH._;
 var val=(o.raw!=null)?o.raw:(Math.round(p)>0?Math.round(p)+'%':'\u2013');
 /* A ZERO IS A DASH, ruled in COPY.md under Value and said again on 2 October:
    "the hardest carrying zero percent. I don't want that." Every figure this
    component prints passes through here, so a ring that reads nought prints the
    dash and its title says so, and no caller has to remember. Round J13. */
 if(/^0(?:\.0+)?%?$/.test(String(val)))val='\u2013';
 var half=G.box/2;
 /* BARE IS THE RING WITHOUT ITS PILL. The codex row carries the figure at the
    far right of the row, where it aligns with every other figure in the
    column, so a pill overlapping the mark would be the same reading printed
    twice two centimetres apart. The geometry stays here rather than being
    redrawn, which is the porting rule: same box, same radius, same stroke. */
 var bare=!!o.bare;
 return '<span class="crb '+size+(bare?' bare':'')+'" style="--c:'+col+'"'
  +(o.title?' title="'+esc(o.title)+'"':'')+'>'
  +'<svg class="crb-a" width="'+G.box+'" height="'+G.box+'" aria-hidden="true">'
  +'<circle cx="'+half+'" cy="'+half+'" r="'+G.r+'" fill="none" '
   +'stroke="rgba(128,128,128,.22)" stroke-width="'+G.w+'"/>'
  +'<circle cx="'+half+'" cy="'+half+'" r="'+G.r+'" fill="none" stroke="'+col+'" '
   +'stroke-width="'+G.w+'" stroke-linecap="round" '
   +'stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'"/></svg>'
  +'<span class="crb-g"><svg viewBox="0 0 24 24" aria-hidden="true">'+glyph+'</svg></span>'
  +(bare?'':'<span class="crb-v">'+esc(val)+'</span>')+'</span>';}
/* an address as a badge. the same reading the ring carried, in the shape the
   ruling asked for. */
function crbNode(n,size,o){o=o||{};
 var f=fmtPct('weight',n.sq);
 return crBadge(n.b, pct('weight',n.sq)||0, Object.assign({size:size||'sm', raw:f,
  title:n.k+', '+n.b.toLowerCase()+' point. '+(f!==PCT_DASH?f+' left after the opposite':'Nothing held.')},o));}
/* a saboteur, complex, hyper or super complex, on the registry's chain kind.
   hot:p.w>=9 stays as the caller's word, and cr() keeps it off the arc because
   the figure is a percent; overshot is said in the title. */
function crPat(p,size,o){o=o||{};
 /* the seat its charge sits in, patSeat; a pattern with none claims no seat
    and is drawn in the accent, the same neutral the Insight rail uses */
 var b=patSeat(p), f=fmtPct('chain',p.w);
 return cr(b, pct('chain',p.w)||0, Object.assign({size:size||'md', raw:f, label:p.nm,
  color:b?seatCol(b):'var(--accent)',
  hot:p.w>=9||!!p.over,
  title:p.nm+', weight '+f+(p.over?', overshot':'')},o));}
/* leaves() and patFam() live in engine/insight.js now, 18 November: the
   Insight composer needs them and the engine may not read a renderer. Same
   names, same bodies, so every caller below still finds them. */

/* ============================================================
   CANVAS UTILITIES
   ============================================================ */
const cv=document.getElementById('cv'),g=cv.getContext('2d');
const bg=document.getElementById('bgaura'),bgx=bg.getContext('2d');
let CW=1e3,CH=1e3,CX=500,CY=500,DPR=1,HIT=[],U=400;
/* Every label the wheel draws, in canvas coordinates, recorded the way HIT
   records targets. A DOM overlay sat on top of the lowest seat label for a
   long time and nothing could see it, because a canvas label is pixels and
   a probe that reads pixels lies. This gives the collide gate the boxes. */
let LBL=[];
/* where the outermost thing drawn sits, and the margin kept past it. It was
   1.20 and 30: the outermost LABEL, nineteen domain names radiating past the
   Blueprint ring to 1.2 of the unit. Nothing runs past its ring now, ruled 26
   September, so the outermost thing is that ring itself at 0.93, and the
   room the names were reserved goes back to the picture: the wheel draws
   about a third larger in the same box at 1600, and its silhouette at the
   Patterns depth lands within a few pixels of where the names used to end. */
const LBL_R=0.95, LBL_M=10;
/* what sits over the canvas and therefore bounds the wheel. Accuracy left
   this list when it left the stage's foot for the left rail, ED in TASKS.md,
   because a readout that no longer sits over the canvas has no business
   taking radius from it. It is back, round LR, because it is back on the
   stage in the lower left, and reframe() below measures it by id like the
   rest: the nearest corner of its box to the canvas centre caps the radius,
   and a box the circle cannot reach costs nothing, which is the wide stage. */
const OVERLAY=['tl','bal','howto','acc','railtop'];
const hx=h=>{const n=parseInt(String(h).slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255];};
/* THE FIELD'S INK IS LAID SOLID, owner 24 December: thin paint let the room show through every
   element and read as a veil over the field. While draw() (ui/wheel.js) paints the wheel, every
   alpha a is lifted to 1-(1-a)^4: .06 to .22, .1 to .34, .35 to .82, 0 and 1 unchanged. That is
   the alpha the first fix reached by laying the finished frame over itself twice (each lay squares
   what shows through), at the price of a rasterise in the middle of every frame. */
let INK_SOLID=false;
const inkSolid=a=>{const t=1-Math.max(0,Math.min(1,+a));return 1-t*t*t*t;};
const rgba=(c,a)=>'rgba('+c[0]+','+c[1]+','+c[2]+','+(INK_SOLID?inkSolid(a):+a).toFixed(3)+')';
const mixc=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const lerp=(a,b,t)=>a+(b-a)*t;
/* GLASS WHITE PAINTS ITS RENDER GROUND LIGHT and this said dark, so the
   wheel and the compass drew Dark's ink, halo, palette and wash onto
   a warm paper. Measured on the Field with Gordon loaded: ink 1.14 to 1 against
   its own ground, seat names 1.62 at worst, the accent 2.10. The whole
   canvas moves together, which is why it is this line and not a Glass white
   arm in bc() alone: bc() without the halo put dark names in a dark outline.
   SNOW IS NOT WHAT THIS SAYS. Its Field, Body and Compass keep the ruled
   #101010, so this answers light over a black ground there, and the wheel's
   ink reads 1.06 to 1 on Snow, carried by the halo. That is Snow's own
   question and is left as shipped. Anything that must match the ground and
   not the lighting reads stageLight() below, as rings.js does. */
const LIGHT=()=>true;
/* COOL() is gone with Glass blue, rule 282: its blue twins are Snow's own cool greys now. */
/* what the Field's canvas actually sits on, read off the stage the way
   frMount in rings.js reads it. The stage carries no transition, so the
   answer is settled the moment the lighting's class lands. */
function stageLight(){
 var st=document.getElementById('stage'),m=st&&/rgba?\(([^)]+)\)/.exec(getComputedStyle(st).backgroundColor);
 var c=m?m[1].split(',').map(parseFloat):[16,16,16];
 return (0.2126*c[0]+0.7152*c[1]+0.0722*c[2])/255>0.5;}
const INK=()=>LIGHT()?[22,23,28]:[239,237,232];
/* the accent, for the canvas, which cannot read a custom property. the two
   values are the same two the sheet declares and they move together. */
const GOLDC=()=>hx(LIGHT()?'#2F6E92':'#7EB8D4');
/* AND THE CANVAS NEEDS THE SAME ANSWER seatCol GOT. PAL_VIVID went in for
   Lumen and was reached only by seatCol, which serves the HTML rings, so the
   whole centre field carried on painting the muted dark palette and Lumen
   against Dark was the same picture. Vibrancy was the entire point of the
   lighting and it was not delivered. One ternary, and it is the same ladder
   seatCol uses so the two cannot drift apart again. */
/* 26 December, the card's "Field and Body agree on colour": the Field's window is dark, and its canvas was painting
   seats in the deep inks made for paper. While the Field paints (drawSolid, ui/wheel.js) a seat is the Body's colour */
var FIELD_PAINT=false;
function bc(b){
 const P = (LIGHT()&&!FIELD_PAINT) ? PAL_LIGHT : PAL;
 return hx(P[b]);}
/* A PATTERN'S PAINT ON A CANVAS, 27 November, his words: "Colour Field
   saboteurs by charge, not first address." The seat its charge sits in,
   patSeat (engine/insight.js), and the accent when none of its addresses
   carries any, the neutral the Insight rail and the frames' own M.seat
   already fall back to. Never the seat of its first listed address, which is
   SAB_LIB's fixed order and drew Tomas's Avoider root red while the crown
   holds the most of it. tests/insightrail.js FIELD holds it. */
function patBc(o){var b=patSeat(o); return b?bc(b):hx(GOLD);}
function nodeCol(n){const base=bc(n.b),ld=clamp(n.disp/10,0,1);
 return mixc(mixc(base,LIGHT()?[238,241,242]:[150,160,180],.74),base,Math.pow(ld,.55));}
/* ---- the one status writer ----
   Every surface reports through here so the wording, the timing and the
   announcement behave the same way wherever they come from.

   NO BOTTOM BAR, 22 December, the owner: "you have these pop-up messages like
   keep log, still listening, heard you... I don't want any pop-ups there." So
   the dock, its Keep and Log buttons and every bottom toast are gone. #status
   is visually hidden and is still the one region with role=status, so a screen
   reader hears every message. A routine note shows nothing. Every message is
   in MSG_LOG, the last fifty of this session, opened from the profile menu.
   A failure or a refusal (kind fail or warn) puts a small mark on the control
   it belongs to, and the words are on a tap or a hover of that mark. A
   listening, thinking, heard or speaking state is shown by the Talk button and
   the orb (voiceState below). */
var _stT=null, MSG_LOG=[], MSG_MAX=50, MSG_HOLD_MS=3260;
function msgTip(e,tip){
 if(tip){ e.setAttribute('data-tip',tip); e.setAttribute('data-tip-k','Why'); }
 else{ e.removeAttribute('data-tip'); e.removeAttribute('data-tip-k'); }}
function msgHide(){
 clearTimeout(_stT);
 var e=document.getElementById('status');
 if(e){ e.textContent=''; e.removeAttribute('data-kind'); msgTip(e,''); }}
/* ---- the failure mark ----
   It belongs to the control the person last pressed. A failure nobody pressed
   for, or whose control has left the screen, sits on the profile button, which
   is where the message log is. */
var FM={on:false, el:null, sel:'', msg:'', tip:'', t:null}, CTL={el:null, sel:'', at:0}, CTL_MS=20000;
function fmSeen(e){
 if(!e||!e.isConnected)return false;
 var r=e.getBoundingClientRect(); if(r.width<1||r.height<1)return false;
 if(r.bottom<=0||r.right<=0||r.top>=innerHeight||r.left>=innerWidth)return false;
 return getComputedStyle(e).visibility!=='hidden';}
function fmAnchor(){
 var e=FM.el;
 if(!fmSeen(e)&&FM.sel)e=document.querySelector(FM.sel);
 return fmSeen(e)?e:document.getElementById('profbtn');}
function fmPlace(){
 var m=document.getElementById('failmark'), c=document.getElementById('failcard'), a=fmAnchor();
 if(!FM.on||!m)return;
 if(!a||!fmSeen(a)){ m.style.visibility='hidden'; return; }
 /* never past the control's own middle: on a 44 control the corner of the mark sat on the centre and took the next press */
 var r=a.getBoundingClientRect(), x=Math.max(0,Math.min(innerWidth-44,Math.max(r.right-22,r.left+r.width/2+2))), y=Math.max(0,Math.min(innerHeight-44,r.top-22));
 /* held inside a corner of the window it lay over the middle of the control
    itself, which on a phone is the profile button, so the person who pressed
    their profile got the mark. It goes to the other corner of the control. */
 if(x<r.left+r.width/2&&y+44>r.top+r.height/2)x=Math.max(0,Math.min(x,r.left-22));
 /* and on the profile button no corner is enough: at 1600 half of it opened the
    note instead of the profile. Beside it on a phone, under it elsewhere */
 if(a.id==='profbtn'){ if(innerWidth<=600){ x=Math.max(0,r.left-44); y=Math.max(0,r.top); } else { x=Math.max(0,Math.min(innerWidth-44,r.left)); y=r.bottom; } }
 m.style.visibility=''; m.style.left=x+'px'; m.style.top=y+'px';
 a.setAttribute('data-failed','1');
 if(c&&!c.hidden){
  var cr=c.getBoundingClientRect(), cx=Math.max(8,Math.min(innerWidth-cr.width-8,x+44-cr.width)), cy=y+44;
  if(cy+cr.height>innerHeight-8)cy=Math.max(8,y-cr.height);
  c.style.left=cx+'px'; c.style.top=cy+'px'; }}
function fmUnmark(){ [].forEach.call(document.querySelectorAll('[data-failed]'),function(e){ e.removeAttribute('data-failed'); }); }
function fmClear(){
 FM.on=false; FM.el=null; FM.sel=''; clearInterval(FM.t); fmUnmark();
 var m=document.getElementById('failmark'), c=document.getElementById('failcard');
 if(m)m.remove(); if(c)c.remove();}
function fmOpen(on){
 var c=document.getElementById('failcard'), m=document.getElementById('failmark'); if(!c||!m)return;
 c.hidden=!on; m.setAttribute('aria-expanded',on?'true':'false'); if(on)fmPlace();}
function fmShow(msg,tip){
 fmClear();
 var recent=CTL.at&&Date.now()-CTL.at<CTL_MS;
 FM.on=true; FM.el=recent?CTL.el:null; FM.sel=recent?CTL.sel:''; FM.msg=msg; FM.tip=tip;
 var m=document.createElement('button'), c=document.createElement('div');
 m.type='button'; m.id='failmark'; m.setAttribute('aria-label','Failed. '+msg);
 m.setAttribute('aria-expanded','false'); m.innerHTML='<i aria-hidden="true">!</i>';
 c.id='failcard'; c.setAttribute('role','note'); c.hidden=true;
 c.textContent=msg;
 if(tip){ var w=document.createElement('small'); w.textContent=tip; c.appendChild(w); }
 /* a tap pins the words open and a second tap shuts them; a mouse may hover */
 var pin=false;
 m.addEventListener('click',function(){ pin=!pin||c.hidden; fmOpen(pin); });
 m.addEventListener('pointerenter',function(ev){ if(ev.pointerType==='mouse')fmOpen(true); });
 m.addEventListener('pointerleave',function(ev){ if(ev.pointerType==='mouse'&&!pin)fmOpen(false); });
 document.body.appendChild(m); document.body.appendChild(c);
 fmPlace(); FM.t=setInterval(fmPlace,250);}
(function(){
 function note(ev){
  var t=ev.target; if(!t||!t.closest)return;
  if(t.closest('#failmark,#failcard'))return;
  if(FM.on)fmOpen(false);
  if(ev.type==='keydown'&&ev.key!=='Enter'&&ev.key!==' ')return;
  var c=t.closest('button,a[href],input,select,textarea,label,[role=button],[role=tab],[role=switch]');
  if(!c||c.closest('#msglog'))return;
  /* pressing the marked control again is a new try */
  if(FM.on&&c.hasAttribute('data-failed'))fmClear();
  CTL.el=c; CTL.sel=c.id?'#'+CSS.escape(c.id):''; CTL.at=Date.now();}
 ['pointerdown','keydown','click'].forEach(function(k){ document.addEventListener(k,note,true); });
 document.addEventListener('keydown',function(ev){ if(ev.key==='Escape'&&FM.on)fmOpen(false); });
}());
/* ---- the voice states on the Talk button ----
   SeaQ's own face shows them inside the circle (VX, ui/srcface.js) and wears
   no ring: drawn round the face the ring was an egg.
   Listening, thinking, heard, speaking. Drawn as a ring on the control
   (shell/head.html, [data-voice]), still under reduced motion, named on hover,
   and said in the hidden live region when SeaQ starts to think or to speak. */
var VOICE_HEARD_UNTIL=0, VOICE_WAS='';
var VOICE_SAY={listening:'Listening.',thinking:'SeaQ is thinking.',speaking:'SeaQ is speaking.'};
function voiceState(){
 if((typeof SRC_VOICE!=='undefined'&&SRC_VOICE.el)||(typeof ST_HUSH!=='undefined'&&ST_HUSH)
   ||(typeof STK_SAY!=='undefined'&&STK_SAY.playing))return 'speaking';
 var last=typeof SRC_CHAT!=='undefined'&&SRC_CHAT[SRC_CHAT.length-1];
 /* while CQ waits to see if they are done (srcBreath, ui/storyui.js) the turn is
    still theirs, so the ring stays on listening, 25 December */
 /* and nothing says "heard" 350 ms after a word: that told a person who was only
    breathing that their turn was over */
 if(typeof srcBreath==='function'&&srcBreath())return 'listening';
 if(last&&last.mp)return 'thinking';
 return (typeof ST_LISTEN!=='undefined'&&ST_LISTEN)?'listening':'';}
function voicePaint(){
 var s=voiceState(), hover=window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches;
 [].forEach.call(document.querySelectorAll('#strtalk,#j3talk'),function(e){
  if((e.getAttribute('data-voice')||'')===s)return;
  if(s)e.setAttribute('data-voice',s); else e.removeAttribute('data-voice');
  /* the failure mark keeps its meaning, over whatever is being said */
  if(hover&&e.tagName==='BUTTON'){ if(e.classList.contains('mute'))e.title=stMuteTitle();
   else if(s)e.title=VOICE_SAY[s];
   else e.removeAttribute('title'); }});
 /* speaking is heard, so only thinking is said, and the microphone's own line
    comes back when it is over */
 if(s!==VOICE_WAS&&typeof micSay==='function'){
  if(s==='thinking')micSay(VOICE_SAY[s]);
  else if(VOICE_WAS==='thinking')micSay(typeof ST_LISTEN!=='undefined'&&ST_LISTEN?'Microphone open.':'Microphone closed.'); }
 VOICE_WAS=s;}
setInterval(voicePaint,150);
/* why is optional, a term in the meaning table (engine/data/gloss.js, through
   unpackOf), and it is the bar's hover and tap: the detail behind a failure a
   person may want and is never made to read, 18 December, first for the
   written reply's reason (srcModelSayFail, ui/storyui.js). Every call clears
   it, so a hover never outlives the message it explained. */
function status(msg,kind,why){
 var e=document.getElementById('status'); if(!e)return;
 clearTimeout(_stT);
 e.textContent=msg||'';
 var tip=msg&&why&&typeof unpackOf==='function'?unpackOf(why):'';
 msgTip(e,tip);
 /* every refusal the product writes is heard here, once, and not at each of
    its call sites. ui/sound.js: off until turned on */
 if(kind==='fail'&&typeof sfx==='function')sfx('refuse');
 if(kind)e.setAttribute('data-kind',kind); else e.removeAttribute('data-kind');
 if(!msg){ msgHide(); fmClear(); return; }
 MSG_LOG.push({t:Date.now(), msg:String(msg), kind:kind||'', tip:tip});
 if(MSG_LOG.length>MSG_MAX)MSG_LOG.shift();
 if(kind==='fail'||kind==='warn')fmShow(String(msg),tip);
 else if(kind==='ok'||msg==='Saved.')fmClear();
 /* the words leave the hidden region after the same hold they always had */
 _stT=setTimeout(msgHide,MSG_HOLD_MS);
 if(typeof msgLogOpen==='function'&&msgLogIsOpen())msgLogDraw();}
/* THE LOG SHEET. Last fifty, oldest first so the newest is at the bottom the
   way a log reads, drawn fresh each time it opens and again while it is open
   when a message lands. Times are the person's own clock. A failure carries
   the word as well as the colour, because a red line alone says nothing to
   a person who cannot see red. */
function msgLogIsOpen(){ var l=document.getElementById('msglog'); return !!l&&!l.hidden; }
function msgLogDraw(){
 var l=document.getElementById('msglog'); if(!l)return;
 var pad=function(n){return (n<10?'0':'')+n;};
 l.innerHTML='<div class="msglog-h"><span>Messages, this session</span>'
  +'<button type="button" class="msg-b" id="msglogx" aria-label="Close">'
  +'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" '
  +'stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button></div>'
  +'<ul class="msglog-b" id="msglogb">'
  +(MSG_LOG.length?MSG_LOG.map(function(m){var t=new Date(m.t);
    return '<li'+(m.kind?' data-kind="'+m.kind+'"':'')+'><time>'+pad(t.getHours())+':'+pad(t.getMinutes())+':'+pad(t.getSeconds())
     +'</time><span'+(m.tip?' class="tipu" tabindex="0" data-tip-k="Why" data-tip="'+esc(m.tip)+'"':'')+'>'+(m.kind==='fail'?'Failed. ':'')+esc(m.msg)+'</span></li>';}).join('')
   :'<li class="msglog-e">Nothing has been said yet.</li>')
  +'</ul>';
 var x=document.getElementById('msglogx'); if(x)x.onclick=msgLogShut;
 var bd=document.getElementById('msglogb'); if(bd)bd.scrollTop=bd.scrollHeight;}
function msgLogOpen(){
 var l=document.getElementById('msglog'); if(!l)return;
 fmClear(); msgHide();
 l.hidden=false; msgLogDraw();
 var x=document.getElementById('msglogx'); if(x)x.focus();}
function msgLogShut(){
 var l=document.getElementById('msglog'); if(!l)return;
 l.hidden=true; l.innerHTML='';
 var b=document.getElementById('profbtn'); if(b&&b.offsetParent)b.focus();}
(function(){
 document.addEventListener('keydown',function(ev){
  if(ev.key==='Escape'&&msgLogIsOpen()){ msgLogShut(); ev.stopPropagation(); }},true);
}());
/* saving is the case that was lying, so it gets its own wording */
function statusSaved(){
 var st=(typeof saveState==='function')?saveState():{ok:true};
 if(st.ok)status('Saved.');
 /* A REFUSAL NAMES ITS OWN REASON. One message for every failure said storage
    was full or blocked, which is the wrong sentence for a save onto a worked
    example: nothing is wrong with the browser and there is something the person
    can do. The words follow the release's refusal, which is the same crossing
    answered the same way. */
 /* and they still follow it: one line since BA9, 25 September, when he struck
    the long form above the Field. The profile picker carries the state. */
 else if(st.err==='NotARecord')
  status('Nothing saved on a worked example.','fail');
 else if(st.err==='OtherTab')status(JOIN_REFUSED,'fail');
 else status('Not saved. Storage is full or blocked, so this session will not survive a reload.','fail');
 return st.ok;}

/* the key strip sits in flow above the canvas, so the canvas box is the
   measure, not the stage. */
/* Zoom is applied to the unit radius and the centre rather than to the canvas
   transform, so hit testing needs no inverse: every HIT region is built from
   the same CX, CY and U the draw used. */
var BASE_U=1;
const AURA_DIV=8;
function reframe(){
 /* HOW BIG THE WHEEL IS ALLOWED TO BE.

    Two things bounded it and neither was being asked. The labels ran outward
    past the rings, furthest at the blueprint depth where nineteen domain names
    radiated to 1.2 of the unit radius, so a rule that stopped at the canvas
    edge put 3rd Eye and Knowledge half off it. They are inside their rings
    now, so the bound is the outermost ring, LBL_R above. And the readouts parked in the
    corners are only safe while the circle does not reach them, which is true
    on a wide stage and false on a square one.

    So the free radius is measured rather than assumed: the half box, then cut
    back to the nearest corner of anything sitting over the canvas. The wheel
    is whatever fits inside that once the longest label is taken out. On a wide
    stage the corners are far away and this changes nothing. On a square one
    the wheel gives up the difference, which is the honest trade. */
 var half=Math.min(CW,CH)/2, free=half;
 if(cv&&cv.getBoundingClientRect){
  var cb=cv.getBoundingClientRect(), fx=cb.left+CW/2, fy=cb.top+CH/2;
  OVERLAY.forEach(function(id){
   var e=document.getElementById(id); if(!e)return;
   var st=window.getComputedStyle(e);
   if(st.display==='none'||st.visibility==='hidden'||+st.opacity===0)return;
   var b=e.getBoundingClientRect(); if(!b.width||!b.height)return;
   var dx=Math.max(b.left-fx,0,fx-b.right), dy=Math.max(b.top-fy,0,fy-b.bottom);
   free=Math.min(free,Math.hypot(dx,dy));});}
 BASE_U=Math.max(40,Math.min(half,(free-LBL_M)/LBL_R));
 /* A NON FINITE FRAME IS UNRECOVERABLE. CX and CY are written here and read
    by every draw and every hit test, so one NaN reaching them stops the wheel
    drawing for the rest of the session with no error and no way back but a
    reload. Cheap to guard and it costs a comparison a frame. Found by a probe
    that forgot to pass its own argument and set S.zoom to undefined, which is
    a bug in the probe and a demonstration of the hazard. */
 if(!isFinite(BASE_U)||BASE_U<=0)BASE_U=40;
 if(!isFinite(S.zoom)||S.zoom<=0)S.zoom=1;
 if(!isFinite(S.panx))S.panx=0;
 if(!isFinite(S.pany))S.pany=0;
 U=BASE_U*S.zoom;
 /* HOW FAR THE FRAME MAY TRAVEL.

    This used to be a flat 0.9 of the canvas WIDTH on both axes, and then it
    threw the whole thing away at zoom 1. So dragging did nothing at the
    default zoom, which is the zoom everybody is at, and at a higher zoom the
    vertical limit was measured against the wrong side of the box.

    The budget is two terms and each one is a reason. Half the box, so the
    wheel can always be repositioned within its own frame whatever the zoom.
    Plus however much of the magnified wheel is currently outside the box, so
    a person who has zoomed in can reach the far edge of what they zoomed
    into and no further. At zoom 1 the second term is zero and the first still
    lets a person move the instrument off centre, which is the whole request. */
 var outW=Math.max(0,U*LBL_R-CW/2), outH=Math.max(0,U*LBL_R-CH/2);
 var limX=CW*0.5+outW, limY=CH*0.5+outH;
 S.panx=Math.max(-limX,Math.min(limX,S.panx));
 S.pany=Math.max(-limY,Math.min(limY,S.pany));
 CX=CW/2+S.panx; CY=CH/2+S.pany;
 if(typeof DRAW_SIG!=='undefined')DRAW_SIG=null;}
function layout(){const b=cv.getBoundingClientRect();
 DPR=atuDpr(2);cv.width=b.width*DPR;cv.height=b.height*DPR;
 CW=b.width;CH=b.height;reframe();
 g.setTransform(DPR,0,0,DPR,0,0);
 /* THE AURA IS PAINTED SMALL AND SCALED UP, AND THE CSS BLUR IS GONE.

    The wash was a full viewport canvas inset by 25 percent on both axes, so
    2400 by 1500 at this size, carrying a 120px CSS blur and recompositing
    whenever its content changed. Measured on the Field with a loaded
    profile: 7.7 frames a second, against 59.5 with that one element hidden.
    Eighty seven percent of the frame budget was going into blurring four
    radial gradients that are already soft. Dropping the radius did not save
    it either: 40px at a smaller inset still only reached 15.2.

    So it is painted at an eighth scale and stretched back up. The browser's
    bilinear upscale is the blur, it is free, and eight times is far past the
    point where a gradient shows a step. The backing store goes from about
    3.6 million pixels to 56 thousand, which is 64 times less to paint and
    nothing at all to filter. */
 bg.width=Math.max(2,Math.ceil(innerWidth/AURA_DIV));
 bg.height=Math.max(2,Math.ceil(innerHeight/AURA_DIV));
 /* assigning width clears the canvas, so the cached wash is gone even when
    the size is unchanged. drop its signature or the next frame skips the
    repaint and the wash stays blank. */
 if(typeof AURA_SIG!=='undefined')AURA_SIG=null;
 if(typeof DRAW_SIG!=='undefined')DRAW_SIG=null;}
function layoutRender(){layout();render();}
atuResize(layoutRender);
/* The stage changes height without the window resizing: the depth sub bar
   appears, a tab swaps, a webfont arrives. layout() ran once at init against
   a stage that was still 913 tall, and the buffer stayed 913 inside an 847.6
   box for the whole session. Every circle drew as an ellipse squashed 7.2
   percent, and U came out 456.9 where the box wanted 424.8, so the wheel was
   laid out for a canvas it did not have. Guarded against its own writes: a
   re-layout that does not change the size does not schedule another. */
if(typeof ResizeObserver!=='undefined'){
 new ResizeObserver(function(){
  var b=cv.getBoundingClientRect();
  if(Math.abs(b.width-CW)<0.5&&Math.abs(b.height-CH)<0.5)return;
  /* LEAVING THE FIELD IS NOT A RESIZE. The canvas is put away, its box reads nothing, and that rendered the whole
     app a second time on every arrival at another page. The Field lays itself out on the way back (setTab). */
  if(!b.width&&!b.height&&S.tab!==TAB.FIELD)return;
  atuFrame(layoutRender);}).observe(cv);}   /* the canvas, not the stage: the stage
    is a grid and the wheel's cell resizes without the stage doing so. */
function arcP(r0,r1,a0,a1){g.beginPath();g.arc(CX,CY,r0,a0,a1);g.arc(CX,CY,r1,a1,a0,true);g.closePath();}
/* ============================================================
   THE WORDS COME IN WITH THE ZOOM. FJ in TASKS.md, his words: "I shouldn't
   see text when I'm zoomed all the way out. Text only fades in when I'm
   zooming in."

   One curve for all three pictures, read off the zoom each already keeps,
   S.zoom on the wheel and FZ.s on Frames and Dial, and never off a clock:
   hold the zoom still and the words hold still with it. At the whole
   picture, 1x, the answer is 0 and nothing is set at all, not set faint.
   The first notch of the scroll wheel, 1.12x, still reads 0, so a person
   who nudges the wheel by accident gets no flash of type. From there it
   rises on a smoothstep to full strength at 1.75x, five notches in: slow in
   off the floor so the first letters arrive as a tint rather than a switch,
   and slow out into full so the last notch does not snap either.

   FIGURES ARE NOT WORDS. The number at the core and the percent in each
   gate's pill stay at every zoom. The core figure is his own reversal, "what
   happened to my CQ number at the centre of my circle? It's gone", and the
   pill is his standard language for a value. Neither is a caption.

   A WORD NOT SET IS STILL PLACED. Every run below still measures itself and
   still records its box in LBL, marked with the strength it was set at, so
   the gates that hold every label inside the ring and off every other label
   keep holding the words that are about to arrive, at the zoom they arrive. */
const TXT_Z0=1.12, TXT_Z1=1.75;
function txtZoomA(z){var t=((+z||1)-TXT_Z0)/(TXT_Z1-TXT_Z0);
 t=t<=0?0:t>=1?1:t; return t*t*(3-2*t);}
/* the wheel's multiplier, set by drawWheel for its own frame and put back to
   1 after it, so no other canvas surface inherits a zoom it does not have */
var TXT_A=1;
/* INWARD, ruled 26 September, CQ in TASKS.md: nothing on the Field sticks
   out past the ring. A radial run always read outward from its anchor, so
   every ring that named its members drew those names past itself: the
   archetypes through the shell, the masks through it at Blueprint, the
   pattern plates out to the canvas edge. Inward, the run ends at the anchor
   and reads toward the centre, and a ring's names stay on its own side. */
function radialTxt(s,ang,rad,size,c,a,w,inward){
 g.save();g.translate(CX+Math.cos(ang)*rad,CY+Math.sin(ang)*rad);
 let rot=ang,left=Math.cos(ang)<0;if(left)rot+=Math.PI;
 g.textAlign=(left!==!!inward)?'right':'left';
 g.rotate(rot);g.font=(w||450)+' '+size+"px Onest, system-ui, sans-serif";
 g.textBaseline='middle';
 if(TXT_A>0.004){g.globalAlpha*=TXT_A;g.fillStyle=rgba(c,a);g.fillText(s,0,0);}
 /* the axis aligned box the rotated run actually occupies */
 var tw=g.measureText(s).width, sn=Math.abs(Math.sin(rot)), cs=Math.abs(Math.cos(rot));
 var bw=tw*cs+size*sn, bh=tw*sn+size*cs;
 var px=CX+Math.cos(ang)*rad, py=CY+Math.sin(ang)*rad;
 var off=(g.textAlign==='right'?-tw/2:tw/2);
 px+=Math.cos(rot)*off; py+=Math.sin(rot)*off;
 LBL.push({t:s,x:px-bw/2,y:py-bh/2,w:bw,h:bh,set:TXT_A});
 g.restore();}
/* A WORD WRAPPED ROUND ITS OWN ARC. Ruled 26 September, CQ in TASKS.md, on
   the seat names: "wrapped around their own domain so the Field keeps one
   unbroken circular silhouette". It is option B from CE's label sheet, the
   word set along the seat's own arc inside the ring, which he was shown
   beside the radial names he objected to as sticking out "like a handle for
   a wheel".

   Centred on am at radius rad, one glyph at a time, each turned to the
   tangent. Upright either way: clockwise on the upper half, anticlockwise on
   the lower, so no word is ever set upside down. Each glyph is centred on
   rad rather than sat on it, so both halves hold the same band of radius.

   It refuses to draw rather than overflow: a word wider than span radians is
   not drawn and false comes back, because a word that runs past its own arc
   has left its domain, which is the thing being fixed. The arc under it is
   still coloured and still a target, and the rail still lists it.

   halo is a ground colour stroked under the glyphs, because a word inside
   the ring sits over marks in its own seat's hue and without it the word
   and the mark under it are the same colour. */
function arcTxt(s,am,rad,size,c,a,w,span,halo){
 g.save();g.font=(w||450)+' '+size+"px Onest, system-ui, sans-serif";
 const tw=g.measureText(s).width, need=tw/Math.max(1,rad);
 if(span&&need>span){g.restore();return false;}
 const low=Math.sin(am)>0.25, dir=low?-1:1, rr=rad;
 g.textAlign='center';g.textBaseline='middle';
 /* the halo fades with the word, or a word not yet set would leave its ground
    behind as a dark smudge where it is about to be */
 const set=TXT_A>0.004; g.globalAlpha*=TXT_A;
 let t=am-dir*need/2, x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 for(const ch of s){
  const cw=g.measureText(ch).width, th=t+dir*(cw/2)/rr;
  const x=CX+Math.cos(th)*rr, y=CY+Math.sin(th)*rr;
  if(set){g.save();g.translate(x,y);g.rotate(th+dir*Math.PI/2);
   if(halo){g.lineJoin='round';g.lineWidth=3;g.strokeStyle=halo;g.strokeText(ch,0,0);}
   g.fillStyle=rgba(c,a);g.fillText(ch,0,0);g.restore();}
  x0=Math.min(x0,x-size/2);y0=Math.min(y0,y-size/2);
  x1=Math.max(x1,x+size/2);y1=Math.max(y1,y+size/2);
  t+=dir*cw/rr;}
 /* ro is the run's true outer radius. The box is axis aligned round a curve,
    so its corners sit off the arc and past the ring even when every glyph is
    inside it; a gate asking how far a word reaches reads ro, not the box. */
 LBL.push({t:s,x:x0,y:y0,w:x1-x0,h:y1-y0,ro:rr+size*0.5,set:TXT_A});
 g.restore();return {a0:Math.min(am-need/2,am+need/2),a1:Math.max(am-need/2,am+need/2),
  r0:rr-size*0.6,r1:rr+size*0.6};}
function txt(s,x,y,size,c,a,w,fam){if(TXT_A<=0.004)return;g.save();
 g.font=(w||450)+' '+size+'px '+(fam||'Onest, system-ui, sans-serif');
 g.textAlign='center';g.textBaseline='middle';g.fillStyle=rgba(c,a*TXT_A);g.fillText(s,x,y);g.restore();}
function roundRect(x,y,w,h,r){
 if(g.roundRect){g.beginPath();g.roundRect(x,y,w,h,r);return;}
 g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);
 g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
/* THE BAND CAPTIONS ARE OFF THE HERO, AND pill() WENT WITH THEM.

   Ruled, and it settles a collision that had been open all session between
   law 8, no text over the hero graphic ever, and the ruling that said the gate
   ring must always carry its pill so the absence is said rather than hidden.

   His words: "Get rid of all that overlay. You do not need 112 addresses, SQ,
   loaded, because you already have your SQ in the upper left, and the addresses
   are already visible in the field. Twenty one laws, integrity six point five,
   get rid of all that. Your integrity should be at the centre point of your
   feathers, because your integrity is your CQ."

   That is the whole rule in one sentence. A caption naming a ring is text
   floating on the picture and it goes. A figure at the centre of the thing it
   describes is the picture saying its own name and it stays. Nine captions came
   off the Field and one number went back into the core.

   The function is deleted rather than left with no callers, because a drawing
   helper nobody calls is the next person's invitation to caption something.
   It is in the history if a surface with a different ruling ever needs it. */
/* the rAF loop honours reduced motion: the field stops breathing. */
var REDUCED=(window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches);
/* THE PHONE, asked where it is asked, so a picture drawn by script agrees with
   the sheet's own phone rules to the pixel. The width is the sheet's, 720, and
   it is read live because a window can be narrowed without a reload. */
function phoneW(){try{return matchMedia('(max-width:720px)').matches;}catch(e){return false;}}
/* THE THREE POLE GLYPHS, on the 24 unit grid every icon in this product uses.
   Ring, not fill, like the rest. A halo is a ring with nothing in it. Ego
   compression is a ring with two arrows pressing on it. The pitchfork is a
   pitchfork.

   Moved here from ui/cone.js on GF in TASKS.md. The compass drew them alone
   until the Field's own pictures took them into their cores on a phone, and
   ui/wheel.js and ui/rings.js load before the compass, so the paths live in
   the module every one of the three loads after. */
const GL_HALO='M4 12 A8 3.4 0 1 0 20 12 A8 3.4 0 1 0 4 12';
/* GL_COMPRESS is gone with the third glyph it drew. A constant nothing draws
   is how the destructive release animation survived in this build for weeks,
   so an unused path does not stay in the file. */
const GL_FORK='M12 21V9M6 9V3.5M12 9V3M18 9V3.5M5 9h14';

/* ============================================================
   WHERE TO START. One set of doors, two places that show them.

   The rail carried them and the summary now needs them, because the
   summary is where the app opens and a person arriving has read
   nothing. Two copies meant two sets of ids, and two elements with
   one id is a broken document, so the doors carry a data attribute
   and one delegated listener answers for every copy of them.
   ============================================================ */
const STARTD=[
 /* HS SWEEP, THE DOORS. A door's second line says which door is yours, and
    that is all it is for. "The engine reads the charge out of it" and "A
    release empties a story out of the body. This is what you are filling it
    toward" explained the product behind the door, on a button, in small
    type, on every tab of a blank profile. The two "for anyone who" lines stay:
    they are the only thing telling a person which of the two middle doors is
    theirs. The definition of release stays where GS put it, in the drill. */
 ['story','Write what happened',
  'The day, in your own words.'],
 /* TWO REASSURANCES AGAINST FEARS NOBODY HAD RAISED, CUT. V12. "None of them
    is a diagnosis" and "which is most people" answered a worry on a door the
    person has not opened yet; the drill behind the door is where that worry
    arrives, and where it is answered. And the avatar door says what a release
    empties in the owner's own terms, ruled in GS: "the release is any story...
    empty the body of stories, period." */
 ['nine','Read nine sentences',
  'For anyone who cannot think of themselves as the problem.'],
 /* THE QUESTIONS THAT MAKE CQ WERE NOT A DOOR, 25 December: somebody who
    skipped the quiz met a dash for CQ and nothing that leads to it. They take
    the place of "Go year by year", which still opens from the drill. */
 ['questions','Answer the questions',
  'Your CQ comes from them.'],
 ['avatar','Say who you are becoming',
  'The avatar.']];
/* THE LEAD LINE IS GONE, Imprints pass, 4 December. "Nothing has been read
   yet. Four ways in." sat between the eyebrow and the four doors, a sentence
   about the four buttons directly under it, which is the caption the 27
   November ruling strikes: cover it and a person loses nothing about
   themselves. The eyebrow names the block and the doors say the rest. The
   lead argument went with it; Summary was its one caller. */
function startHTML(){
 return '<div class="pm-eye">Where to start</div>'
  +STARTD.map(function(d){
   return '<button type="button" class="stbtn" data-start="'+d[0]+'"><b>'+d[1]+'</b>'
    +'<span>'+d[2]+'</span></button>';}).join('');}
/* One listener, bound once, for every door on the page now or later. The
   handlers are declared in later modules, so they are reached at click time
   rather than at bind time. */
addEventListener('click',function(e){
 var b=e.target&&e.target.closest?e.target.closest('[data-start]'):null;
 if(!b)return;
 var k=b.getAttribute('data-start');
 if(k==='story'){setTab(TAB.STORY);render();
  /* voice is the one door now, round of 29 October; #sttext is still the
     crisis path's own box and still gets the focus when that is what is
     on screen (STV.crisis&&!STV.chat) */
  var ta=document.getElementById('sttext')||document.querySelector('.st-glow'); if(ta)ta.focus(); return;}
 if(k==='nine'){runRecogniseDrill();return;}
 if(k==='ages'){runAgeDrill();return;}
 if(k==='questions'){setTab(TAB.QUESTIONS);render();return;}
 if(k==='avatar'){runAvatarDrill();return;}});
/* AN EMPTY FIELD AND AN EMPTY BODY SAY WHAT FILLS THEM, 25 December. The
   four doors above are in the Insight panel, which is on the first screen only
   while the three columns stand side by side. Below 1181 they stack and the
   doors went with the panel: measured at 390 by 844 with nothing entered,
   "Write what happened" sat 1584px down the Field and 2095px down the Body, so
   a person saw dim rings or empty circles and no word about either.

   It goes into .mid ahead of the stage and not onto it: the Body's points run
   the stage's whole height and the Field's controls hold its corners, so
   anything laid over the picture covers something a finger is meant to reach.
   Above 1180 the panel's own door is showing and a second copy is not drawn.
   The press is the doors' own [data-start], and the door to help closes this
   one for the same reason. */
function stageTell(r){
 var t=document.getElementById('stagetell');
 var on=r.unread&&(S.tab===TAB.FIELD||S.tab===TAB.ENERGY)&&!(typeof stSafe==='function'&&stSafe());
 if(!on){if(t)t.remove(); return;}
 if(t)return;
 var mid=document.querySelector('.mid'); if(!mid)return;
 if(!document.getElementById('stagetellcss')){var c=document.createElement('style'); c.id='stagetellcss';
  c.textContent=['#stagetell{display:none}',
   '@media (max-width:1180px){',
   /* order -3, ahead of the Body's own Front and Back at -2. The two tab
      classes keep it off any page a tab change reaches without a render */
   'body.tab-field #stagetell,body.tab-energy #stagetell{order:-3;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;padding:8px 8px 8px 16px}',
   '#stagetell p{margin:0;color:var(--mid)}',
   '#stagetell .btn{min-height:44px}}'].join('');
  document.head.appendChild(c);}
 t=document.createElement('div'); t.id='stagetell'; t.className='glass';
 t.innerHTML='<p data-say="empty">Nothing read yet.</p><button type="button" class="btn pri" data-start="story">Write what happened</button>';
 mid.insertBefore(t,mid.firstChild);}
/* A PANEL FACE SAYS A WORD AND THE NERVE MARK, 31 December, his words: "get rid
   of the 5 dots and use the 5 states of the nerve icon". One table, NERVE5,
   read through nerve5Of, and one drawing, nerve5Html above. No number on the
   face: the exact percent is on hover, tap and focus, and in the drill the row
   opens. kind says which way the figure runs: nothing for a good thing (at its
   top it reads open), 'load' for held charge and 'bad' for a wrong action (at
   their top they read blocked). The arrow says which way the figure last moved
   for this person since the page opened; on a load, down is lighter. */
var ST_MOVED={};
function stArrow(key,v){
 var k=S.who+'|'+(S.rec==null?'':S.rec)+'|'+key, m=ST_MOVED[k];
 if(!m){ST_MOVED[k]={v:v,d:0};return 0;}
 if(v!==m.v){m.d=v>m.v?1:-1;m.v=v;}
 return m.d;}
/* WHAT OPEN AND BLOCKED MEAN, ONE SENTENCE A ROW, for the hover. A right
   action and the wrong action across from it are one line seen from its two
   ends, so their two sentences mirror each other. */
var ST_MEANS={
 CQ:'Open means you keep nearly all your laws, blocked means you keep very few.',
 Shadow:'Open means little is left over after your coherence, blocked means most of the line is left over.',
 Vitality:'Open means you have plenty of energy left, blocked means almost none.',
 Awareness:'Open means what you mean comes through whole, blocked means very little of it does.',
 Will:'Open means what you decide gets through, blocked means very little of it does.',
 Radiance:'Open means your energy, meaning and will are all strong, blocked means they are all weak.',
 Flow:'Open means nearly all of it gets from the base of your spine to the top of your head, blocked means very little does.',
 aware:'Open means you mostly notice the feeling, blocked means you mostly miss it.',
 ignore:'Open means you seldom miss the feeling, blocked means you mostly miss it.',
 detach:'Open means you mostly stay out of the story, blocked means the story mostly takes hold.',
 attach:'Open means the story seldom takes hold, blocked means it mostly does.',
 intent:'Open means you mostly keep to what you were doing, blocked means you mostly go around the feeling.',
 averse:'Open means you seldom go around the feeling, blocked means you mostly do.',
 held:'Open means little or no charge is held here, blocked means it is nearly full.'};
/* the word, the arrow and the mark for one figure. p is the whole percent */
function stFace(key,p,kind){
 var v=(kind?p:100-p)/10, s=nerve5Of(v), d=stArrow(key,p);
 /* down always points toward open and up toward blocked, so a good thing that grew points down */
 var way=kind?d:-d;
 var a='<span class="stw-a" aria-hidden="true">'+(way<0?'\u2193':way>0?'\u2191':'')+'</span>';
 var up=kind==='load'?' Heavier than before.':' Less open than before.';
 var down=kind==='load'?' Lighter than before.':' More open than before.';
 return {s:s, move:way<0?down:way>0?up:'',
  word:'<span class="stw-w">'+s.nm+'</span>', arrow:d?a:'', icon:nerve5Html(v)};}
/* THE FIELD'S LEFT RAIL AS ROWS, round 14 as approved (flat_flat_r14_field):
   Balance, Energy, Action and Flow, each line an icon, its name, a thin bar
   and its whole percent, a dash where nothing is read. Nothing here computes
   a figure: the pairs are read from RB_SPECS, the orbs and Flow from the
   buttons the rail has just drawn, so a row and the dial it stands for can
   never print different numbers (rule 6). A row with a reading of its own is
   the same door its dial was (.kb[data-q], runQDrill); the Balance pair is
   pressed through its own host, #bal; Orientation was never a door and its
   rows are carriers a keyboard reaches. Desktop only (rule 157): the CSS
   shows #frows on the Field above 900 and the dials everywhere else. */
/* p is the whole percent, null where nothing is read; kind is which way it runs
   (stFace); sp is the figure the state reads where that is not p (an action) */
function frRow(o){
 var tag=o.q?'button':o.host?'button':'div';
 var lit=o.lit?' lit':'';
 var at=o.q?' type="button" class="kb fr-r'+lit+'" data-q="'+o.q+'"'+(o.fk?' data-fk="'+o.fk+'"':'')
  :o.host?' type="button" class="fr-r'+lit+'" data-host="'+o.host+'"':' class="fr-r'+lit+'" tabindex="0"';
 var read=o.p!=null, f=read&&!o.words?stFace('field:'+(o.gate?'gate:':'')+o.nm,o.sp!=null?o.sp:o.p,o.kind):null;
 var tip=((o.tip||'')+(read?' '+(o.said||'Reads '+o.p+'%.')+(f?(o.more||'')+' '+(ST_MEANS[o.gate||o.nm]||'')+f.move:''):'')).trim();
 return '<'+tag+at+' style="--c:'+o.c+'"'
  +(read?' data-pct="'+o.p+'"':'')
  +(tip?' data-tip-k="'+esc(o.nm)+'" data-tip="'+esc(tip)+'"':'')
  +' aria-label="'+esc(o.nm+(o.words?(read?', '+o.said:', not read'):', '+(f?f.s.nm+', '+o.p+'%':'not read')))+'">'
  +'<span class="fr-i" aria-hidden="true">'+o.ic+'</span><span class="fr-n">'+esc(o.nm)+'</span>'
  +(o.words&&read?'':'<span class="fr-v">'+(f?f.word+f.arrow+f.icon:PCT_DASH)+'</span>')+'</'+tag+'>';}
/* A PAIR. Balance and orientation are a lean and never a load, so each is one
   row of words. The coherence pair is two rows: CQ is a good thing and Shadow,
   what is left of the line, is a load. */
function frPair(k,host){
 var o=RB_SPECS[k]; if(!o)return '';
 var sd=rbPairSide(o), pc=function(P){return o.read?Math.round(Math.max(0,Math.min(100,+P.v||0))):0;};
 var door=function(P){return {c:P.c,q:P.q||(k==='lean'?'lean':''),fk:P.fk,host:P.q||k==='lean'?'':host};};
 if(k!=='coh'){
  var P=sd>0?o.R:o.L, x=door(P);
  x.words=true; x.ic=rbIcon(P.ic);
  x.nm=!o.read?(k==='bal'?'Balance':'Orientation'):sd?'Leaning '+P.nm.toLowerCase():'Even';
  x.p=o.read?pc(P):null; x.lit=!!o.read&&!!sd;
  x.said=o.L.nm+' '+pc(o.L)+'%, '+o.R.nm.toLowerCase()+' '+pc(o.R)+'%.';
  x.tip=[o.L,o.R].map(function(Q){return (rbSay(Q.nm)+(Q.note?' '+Q.note:'')).trim();}).join(' ');
  return frRow(x);}
 return [o.L,o.R].map(function(P){
  var x=door(P), v=pc(P);
  x.nm=P.nm; x.ic=rbIcon(P.ic); x.kind=P===o.R?'load':''; x.p=o.read?v:null;
  x.lit=!!o.read&&(P===o.L?sd<0:sd>0);
  x.tip=(rbSay(P.nm)+(P.note?' '+P.note:'')).trim();
  return frRow(x);}).join('');}
function frOrbs(id){
 var h=document.getElementById(id); if(!h)return '';
 return [].map.call(h.querySelectorAll('.rb-orb'),function(b){
  var off=b.classList.contains('off'), v=b.getAttribute('data-v')||'\u2013';
  var o={nm:(b.querySelector('.fb-nm')||{}).textContent||'',ic:(b.querySelector('.fb-gl')||{}).innerHTML||'',
   c:b.style.getPropertyValue('--c')||'var(--ink)',p:off?null:/[1-9]/.test(v)?parseInt(v,10):0,
   q:b.getAttribute('data-q')||'',fk:b.getAttribute('data-fk')||'',tip:b.getAttribute('data-tip')||''};
  if(id==='actbar')frGate(o);  /* a dial that is read and prints the dash holds a real zero */
  return frRow(o);}).join('');}
/* AN ACTION READS AGAINST ITS OWN PAIR, 31 December. The six figures are
   shares of one whole, so a person who only ever acts rightly holds about a
   third on each right action, and reading that off the nerve table would call
   all three blocked. The state is read off the action's share of itself and
   the one across from it (verpPair, engine/verp.js). The figure on the hover
   stays the share of all six, the one the drill prints. A pair never seen is
   not read; a side never seen in a pair that was is a real zero. */
function frGate(o){
 var g=VERP.filter(function(x){return x.nm===o.nm;})[0]; if(!g)return;
 var q=verpPair(g.k);
 /* fewer than three sightings of the two is one sentence, not a lean, so it is not read */
 if(q.n<3){o.p=null; if(q.n)o.tip=(o.tip||'')+' Read '+(q.n===1?'once':'twice')+' in your stories so far. It takes three to read it.'; return;}
 var other=VERP.filter(function(x){return x.k===q.vs;})[0].nm;
 o.gate=g.k; o.sp=q.pct; o.kind=g.side==='lower'?'bad':''; o.p=o.p||0;
 o.said=o.p?'Reads '+o.p+'%.':'None of your actions read this way.';
 o.more=' Set beside '+other+', it is '+q.pct+'% of the two.';}
function fieldRows(r){
 var d=document.getElementById('fdock'); if(!d)return;
 var h=document.getElementById('frows');
 if(!h){h=document.createElement('div'); h.id='frows'; d.insertBefore(h,d.firstChild);
  /* a swatch is a span, so Enter and Space press it the way they press a button */
  h.addEventListener('keydown',function(e){var t=e.target&&e.target.classList&&e.target.classList.contains('fr-sw')?e.target:null;
   if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();t.click();}});
  h.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-host]');
   if(t){var b=document.getElementById(t.getAttribute('data-host')); if(b)b.click();}});}
 var fl=document.querySelector('#keylo .rb-flow'), fv=fl?(fl.getAttribute('data-v')||''):'';
 var pass=r&&!r.unread?rbSeatPass(r.seats):[], nm=rbSeatNames();
 var sw=BANDS.map(function(b,i){var p=pass.length?pass[i]:0;
  return '<span class="kb fr-sw" role="button" data-q="flow" tabindex="0" style="--c:'+insFlowSw(b)+';--a:'+(0.25+0.75*p).toFixed(2)+';--s:'+(pass.length?(1-p):0).toFixed(3)+'"'+(pass.length?'':' data-unread="1"')
   +' data-tip-k="'+esc(nm[i])+'" data-tip="'+esc(pass.length?nm[i]+' lets '+fmtPct('flow',p*100)+' through.':'Not read yet.')+'"'
   +' aria-label="'+esc(nm[i])+'"></span>';}).join('');
 h.innerHTML='<div class="fr-s"><div class="fr-h">Balance</div>'+frPair('coh','')+frPair('lean','')+frPair('bal','bal')+'</div>'
  +'<div class="fr-s"><div class="fr-h">Energy</div>'+frOrbs('keytop')+'</div>'
  +'<div class="fr-s"><div class="fr-h">Action</div>'+frOrbs('actbar')+'</div>'
  +'<div class="fr-s fr-fl">'+(fl?frRow({nm:'Flow',ic:rbIcon('flow'),c:'#1B1714',q:fl.getAttribute('data-q')||'flow',fk:fl.getAttribute('data-fk')||'',
    p:fl.classList.contains('off')||(r&&r.unread)?null:/[1-9]/.test(fv)?parseInt(fv,10):0,tip:fl.getAttribute('data-tip')||''}).replace('kb fr-r','kb fr-r fr-flr'):'')
  +'<div class="fr-sws">'+sw+'</div></div>';}
