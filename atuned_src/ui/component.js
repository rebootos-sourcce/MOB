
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
   right across, and crossed out. Four of the five are the shapes the Insight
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
 blocked:chainRing(12,12,NV5R)+'M6.9 6.9l10.2 10.2M17.1 6.9L6.9 17.1'};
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
/* THE RAIL'S TRACED ART, from the approved Field comp (flat_flat_r14_field, round 14, rule 284: one to one).
   Flow, Shadow (the comp's DQ mark), Positive, and the Energy Awareness and Will marks were drawn by hand
   here and differed from the comp. These are the comp's own path data, unchanged, one entry a tone layer
   (dark, middle, light), each drawn in the row's own colour (currentColor), the lighter layers a step
   fainter. A hairline brush trace is already thin, so it is filled and never stroked a second time.
   Every surface that carries one of these five marks reads it from here (railArt), so the set stays one
   family: the Field rail, the Body overview's Flow key, the Avatar dials, the plans page's Shadow. */
var RAIL_ART={
 lb_fetters:[["M14.21 5.38L14.48 5.58L14.72 5.79L14.93 6.00L15.12 6.23L15.31 6.47L15.48 6.70L15.62 6.95L15.81 7.17L15.97 7.39L16.11 7.63L16.26 7.88L16.38 8.12L16.49 8.38L16.60 8.65L16.68 8.90L16.75 9.18L16.82 9.46L16.86 9.73L16.89 10.01L16.91 10.30L16.91 10.57L16.89 10.87L16.87 11.15L16.82 11.43L16.76 11.72L16.69 12.00L16.60 12.27L16.49 12.55L16.37 12.81L16.24 13.07L16.08 13.33L15.92 13.58L15.74 13.81L15.53 14.05L15.33 14.27L15.09 14.44L14.82 14.61L14.56 14.74L14.29 14.86L14.00 14.97L13.72 15.06L13.43 15.13L13.13 15.19L12.85 15.24L12.56 15.26L12.26 15.27L11.97 15.27L11.68 15.24L11.38 15.21L11.10 15.15L10.82 15.08L10.54 15.00L10.27 14.91L10.00 14.79L9.74 14.67L9.49 14.53L9.25 14.37L9.01 14.21L8.79 14.03L8.57 13.83L8.36 13.64L8.17 13.43L7.98 13.19L7.81 12.96L7.66 12.73L7.51 12.46L7.38 12.21L7.27 11.95L7.17 11.66L7.08 11.39L7.01 11.11L6.96 10.81L6.92 10.53L6.90 10.24L6.89 9.93L6.90 9.64L6.93 9.35L6.98 9.05L7.03 8.76L7.11 8.48L7.21 8.19L7.31 7.91L7.44 7.64L7.59 7.37L7.74 7.11L7.91 6.86L8.10 6.61L8.30 6.38L8.52 6.16L8.75 5.96L9.01 5.80L9.29 5.66L9.57 5.54L9.84 5.43L10.13 5.31L10.41 5.20L10.70 5.12L10.99 5.04L11.29 4.97L11.59 4.93L11.90 4.89L12.20 4.86L12.51 4.86L12.83 4.86L13.14 4.88L13.45 4.92L13.77 4.97L14.11 5.03L14.31 5.06L14.51 5.01L14.67 4.89L14.77 4.72L14.80 4.52L14.75 4.32L14.63 4.16L14.46 4.05L14.13 3.89L13.78 3.73L13.41 3.59L13.03 3.49L12.66 3.41L12.26 3.35L11.86 3.33L11.47 3.32L11.07 3.34L10.67 3.40L10.28 3.47L9.89 3.58L9.51 3.71L9.14 3.86L8.78 4.05L8.46 4.28L8.14 4.51L7.83 4.77L7.52 5.01L7.22 5.26L6.92 5.54L6.65 5.83L6.39 6.13L6.15 6.45L5.94 6.79L5.73 7.13L5.55 7.50L5.40 7.86L5.25 8.25L5.14 8.64L5.05 9.03L4.97 9.43L4.93 9.85L4.91 10.24L4.91 10.66L4.94 11.07L4.99 11.47L5.06 11.88L5.17 12.28L5.29 12.66L5.44 13.06L5.61 13.44L5.80 13.79L6.01 14.16L6.25 14.50L6.50 14.82L6.77 15.14L7.07 15.43L7.37 15.70L7.70 15.97L8.04 16.20L8.39 16.42L8.76 16.62L9.14 16.79L9.52 16.94L9.92 17.06L10.32 17.16L10.72 17.24L11.14 17.30L11.54 17.32L11.95 17.33L12.37 17.30L12.77 17.26L13.18 17.19L13.58 17.09L13.96 16.98L14.35 16.84L14.72 16.67L15.07 16.49L15.43 16.29L15.76 16.05L16.08 15.82L16.40 15.57L16.72 15.32L17.02 15.07L17.32 14.79L17.60 14.48L17.85 14.18L18.10 13.84L18.32 13.49L18.51 13.14L18.70 12.76L18.86 12.38L18.99 11.99L19.10 11.58L19.19 11.17L19.25 10.76L19.28 10.34L19.29 9.92L19.28 9.50L19.23 9.07L19.16 8.66L19.07 8.25L18.95 7.84L18.80 7.45L18.64 7.06L18.44 6.68L18.23 6.32L17.99 5.97L17.73 5.63L17.46 5.32L17.12 5.05L16.77 4.81L16.42 4.60L16.05 4.39L15.67 4.23L15.30 4.08L14.95 3.96L14.65 3.88L14.34 3.91L14.07 4.06L13.87 4.30L13.78 4.60L13.82 4.91L13.97 5.18Z",1],["M5.00 20.92L5.35 20.94L5.70 20.96L6.05 20.97L6.40 20.99L6.75 21.00L7.10 21.01L7.45 21.02L7.80 21.03L8.15 21.04L8.50 21.05L8.85 21.06L9.20 21.06L9.55 21.06L9.90 21.06L10.25 21.06L10.60 21.06L10.95 21.05L11.30 21.05L11.65 21.04L12.00 21.03L12.35 21.03L12.70 21.02L13.05 21.02L13.40 21.01L13.75 21.01L14.10 21.00L14.45 21.00L14.80 20.99L15.15 20.99L15.50 20.99L15.85 20.98L16.20 20.98L16.55 20.98L16.90 20.98L17.25 20.97L17.60 20.97L17.95 20.97L18.30 20.96L18.65 20.96L19.00 20.95L19.29 20.89L19.53 20.73L19.69 20.49L19.75 20.20L19.69 19.91L19.53 19.67L19.29 19.51L19.00 19.45L18.65 19.44L18.30 19.44L17.95 19.43L17.60 19.43L17.25 19.43L16.90 19.42L16.55 19.42L16.20 19.42L15.85 19.42L15.50 19.41L15.15 19.41L14.80 19.41L14.45 19.40L14.10 19.40L13.75 19.39L13.40 19.39L13.05 19.38L12.70 19.38L12.35 19.37L12.00 19.37L11.65 19.36L11.30 19.35L10.95 19.35L10.60 19.34L10.25 19.34L9.90 19.34L9.55 19.34L9.20 19.34L8.85 19.34L8.50 19.35L8.15 19.36L7.80 19.37L7.45 19.38L7.10 19.39L6.75 19.40L6.40 19.41L6.05 19.43L5.70 19.44L5.35 19.46L5.00 19.48L4.72 19.53L4.49 19.69L4.33 19.92L4.28 20.20L4.33 20.48L4.49 20.71L4.72 20.87Z",1]],
 lb_saboteurs:[["M10.41 7.46L10.70 7.65L10.94 7.84L11.17 8.04L11.37 8.26L11.55 8.48L11.72 8.74L11.91 8.93L12.08 9.13L12.26 9.36L12.41 9.58L12.55 9.81L12.68 10.05L12.80 10.31L12.90 10.56L12.99 10.81L13.06 11.08L13.12 11.36L13.17 11.62L13.19 11.90L13.20 12.19L13.21 12.46L13.19 12.73L13.15 13.02L13.10 13.30L13.04 13.57L12.95 13.84L12.84 14.12L12.73 14.39L12.60 14.64L12.44 14.90L12.27 15.14L12.10 15.38L11.90 15.60L11.67 15.80L11.41 15.96L11.15 16.09L10.87 16.21L10.59 16.32L10.32 16.41L10.03 16.47L9.74 16.53L9.45 16.56L9.16 16.58L8.87 16.58L8.58 16.56L8.30 16.53L8.02 16.47L7.73 16.41L7.46 16.33L7.20 16.23L6.94 16.11L6.67 15.98L6.43 15.84L6.20 15.68L5.97 15.51L5.75 15.32L5.55 15.13L5.36 14.92L5.17 14.69L5.01 14.46L4.86 14.23L4.72 13.97L4.59 13.71L4.49 13.45L4.40 13.18L4.32 12.89L4.26 12.61L4.22 12.33L4.20 12.04L4.19 11.74L4.20 11.46L4.23 11.17L4.28 10.87L4.34 10.59L4.43 10.31L4.53 10.03L4.65 9.75L4.78 9.48L4.93 9.23L5.11 8.97L5.29 8.73L5.48 8.51L5.70 8.29L5.95 8.10L6.21 7.96L6.48 7.83L6.76 7.69L7.03 7.57L7.31 7.47L7.60 7.37L7.90 7.29L8.19 7.22L8.48 7.17L8.80 7.13L9.10 7.10L9.41 7.10L9.73 7.11L10.05 7.13L10.39 7.17L10.59 7.18L10.78 7.12L10.93 6.99L11.02 6.81L11.04 6.61L10.98 6.42L10.85 6.27L10.67 6.18L10.33 6.03L9.96 5.90L9.58 5.80L9.19 5.72L8.79 5.68L8.40 5.66L7.99 5.67L7.58 5.72L7.19 5.80L6.80 5.90L6.41 6.03L6.04 6.20L5.69 6.38L5.35 6.61L5.04 6.87L4.73 7.12L4.42 7.37L4.11 7.64L3.83 7.94L3.58 8.25L3.33 8.57L3.11 8.92L2.91 9.28L2.74 9.64L2.58 10.03L2.46 10.43L2.36 10.82L2.28 11.23L2.23 11.65L2.21 12.06L2.21 12.47L2.24 12.89L2.31 13.31L2.39 13.71L2.50 14.11L2.64 14.52L2.81 14.90L2.99 15.27L3.20 15.64L3.45 15.99L3.70 16.31L3.98 16.63L4.29 16.93L4.61 17.20L4.93 17.45L5.29 17.69L5.67 17.90L6.04 18.08L6.43 18.24L6.83 18.37L7.24 18.47L7.64 18.55L8.07 18.60L8.49 18.62L8.90 18.61L9.31 18.58L9.73 18.52L10.14 18.43L10.53 18.32L10.92 18.18L11.31 18.01L11.67 17.83L12.02 17.62L12.36 17.38L12.67 17.13L12.99 16.89L13.32 16.64L13.63 16.36L13.92 16.07L14.18 15.76L14.44 15.42L14.67 15.07L14.87 14.71L15.06 14.33L15.22 13.93L15.34 13.53L15.45 13.13L15.53 12.70L15.58 12.27L15.59 11.85L15.59 11.42L15.55 10.98L15.48 10.56L15.38 10.15L15.26 9.73L15.10 9.32L14.92 8.94L14.72 8.56L14.48 8.18L14.23 7.84L13.96 7.52L13.65 7.20L13.32 6.91L12.95 6.71L12.57 6.51L12.17 6.34L11.78 6.21L11.39 6.10L11.02 6.01L10.72 5.95L10.41 6.01L10.16 6.18L9.99 6.44L9.93 6.74L9.99 7.04L10.16 7.29Z",1],["M18.47 15.86L18.16 16.00L17.85 16.10L17.54 16.18L17.25 16.27L16.97 16.36L16.68 16.45L16.40 16.51L16.12 16.54L15.82 16.57L15.53 16.59L15.25 16.57L14.96 16.55L14.67 16.51L14.40 16.45L14.14 16.37L13.86 16.28L13.60 16.18L13.35 16.06L13.11 15.92L12.86 15.77L12.64 15.62L12.43 15.45L12.22 15.26L12.02 15.06L11.84 14.86L11.67 14.65L11.50 14.41L11.35 14.18L11.22 13.95L11.10 13.69L10.99 13.43L10.90 13.18L10.83 12.91L10.77 12.63L10.72 12.35L10.69 12.08L10.68 11.79L10.68 11.50L10.70 11.22L10.74 10.94L10.80 10.65L10.87 10.37L10.96 10.10L11.07 9.83L11.20 9.56L11.33 9.30L11.45 9.02L11.59 8.74L11.74 8.46L11.91 8.18L12.11 7.93L12.34 7.69L12.59 7.45L12.69 7.35L12.74 7.23L12.75 7.09L12.70 6.96L12.60 6.86L12.48 6.81L12.34 6.80L12.21 6.85L11.87 6.99L11.53 7.16L11.18 7.34L10.84 7.54L10.50 7.76L10.19 8.01L9.88 8.29L9.64 8.62L9.43 8.96L9.23 9.32L9.05 9.69L8.90 10.08L8.77 10.46L8.67 10.87L8.59 11.29L8.54 11.69L8.52 12.10L8.52 12.53L8.56 12.95L8.61 13.36L8.70 13.78L8.82 14.19L8.96 14.58L9.12 14.96L9.31 15.35L9.53 15.72L9.77 16.05L10.03 16.39L10.33 16.71L10.63 17.00L10.95 17.27L11.29 17.52L11.66 17.75L12.02 17.95L12.40 18.13L12.80 18.28L13.20 18.40L13.60 18.50L14.02 18.57L14.44 18.61L14.85 18.63L15.26 18.62L15.68 18.58L16.09 18.51L16.48 18.43L16.88 18.31L17.27 18.17L17.63 18.01L18.00 17.83L18.33 17.59L18.62 17.30L18.89 17.01L19.13 16.72L19.27 16.56L19.34 16.36L19.33 16.15L19.23 15.96L19.07 15.82L18.87 15.75L18.66 15.76Z",1],["M12.80 7.53L13.14 7.47L13.47 7.44L13.79 7.43L14.08 7.38L14.38 7.34L14.68 7.32L14.98 7.31L15.26 7.33L15.57 7.35L15.86 7.39L16.14 7.45L16.42 7.53L16.71 7.62L16.98 7.72L17.23 7.84L17.50 7.98L17.75 8.13L17.99 8.29L18.22 8.47L18.45 8.67L18.66 8.87L18.84 9.08L19.03 9.32L19.20 9.57L19.35 9.81L19.48 10.07L19.60 10.35L19.70 10.63L19.78 10.91L19.84 11.20L19.89 11.50L19.92 11.79L19.93 12.08L19.92 12.39L19.89 12.69L19.85 12.98L19.78 13.27L19.69 13.57L19.60 13.85L19.49 14.12L19.40 14.42L19.31 14.73L19.20 15.03L19.07 15.33L18.91 15.63L18.72 15.93L18.65 16.04L18.63 16.16L18.65 16.28L18.72 16.39L18.82 16.46L18.94 16.48L19.07 16.46L19.17 16.39L19.49 16.19L19.81 15.98L20.12 15.73L20.42 15.46L20.69 15.16L20.94 14.85L21.12 14.48L21.28 14.10L21.40 13.72L21.51 13.33L21.59 12.93L21.64 12.53L21.66 12.13L21.67 11.72L21.64 11.30L21.58 10.91L21.51 10.51L21.41 10.11L21.28 9.72L21.13 9.34L20.96 8.97L20.76 8.60L20.54 8.26L20.30 7.93L20.04 7.61L19.75 7.31L19.46 7.03L19.14 6.77L18.80 6.52L18.45 6.31L18.09 6.11L17.71 5.94L17.32 5.80L16.93 5.68L16.53 5.59L16.12 5.52L15.71 5.49L15.31 5.48L14.89 5.50L14.48 5.56L14.09 5.64L13.69 5.74L13.30 5.87L12.96 6.10L12.64 6.34L12.35 6.58L12.18 6.70L12.08 6.88L12.05 7.08L12.10 7.28L12.22 7.45L12.40 7.55L12.60 7.58Z",1]],
 lb_complexes:[["M10.68 12.12L10.40 11.93L10.17 11.74L9.96 11.53L9.77 11.31L9.61 11.06L9.42 10.87L9.24 10.65L9.08 10.44L8.94 10.21L8.81 9.97L8.70 9.72L8.61 9.46L8.53 9.20L8.47 8.93L8.42 8.66L8.40 8.39L8.39 8.12L8.40 7.84L8.44 7.56L8.49 7.28L8.57 7.01L8.66 6.74L8.77 6.47L8.90 6.21L9.05 5.97L9.22 5.73L9.42 5.50L9.63 5.29L9.89 5.14L10.16 5.01L10.43 4.89L10.71 4.80L10.99 4.73L11.28 4.69L11.56 4.66L11.85 4.65L12.14 4.66L12.43 4.69L12.71 4.75L12.98 4.82L13.25 4.91L13.51 5.02L13.76 5.15L14.00 5.30L14.23 5.46L14.45 5.64L14.66 5.84L14.85 6.04L15.02 6.26L15.18 6.50L15.32 6.74L15.44 7.00L15.55 7.27L15.63 7.54L15.70 7.82L15.75 8.10L15.77 8.39L15.77 8.67L15.75 8.96L15.71 9.25L15.65 9.54L15.57 9.82L15.46 10.10L15.34 10.37L15.20 10.63L15.03 10.87L14.85 11.11L14.64 11.33L14.42 11.54L14.15 11.69L13.89 11.84L13.62 11.97L13.35 12.09L13.07 12.19L12.78 12.28L12.48 12.35L12.18 12.40L11.87 12.44L11.56 12.45L11.24 12.45L10.90 12.43L10.74 12.43L10.58 12.49L10.46 12.60L10.40 12.75L10.39 12.92L10.45 13.07L10.57 13.19L10.72 13.25L11.07 13.39L11.45 13.49L11.83 13.55L12.23 13.58L12.63 13.58L13.02 13.54L13.42 13.46L13.81 13.35L14.19 13.20L14.54 13.02L14.88 12.80L15.19 12.54L15.51 12.30L15.81 12.03L16.09 11.75L16.35 11.43L16.59 11.10L16.79 10.75L16.97 10.38L17.12 10.00L17.25 9.61L17.34 9.21L17.40 8.80L17.43 8.38L17.42 7.96L17.38 7.55L17.31 7.14L17.21 6.74L17.07 6.34L16.91 5.96L16.71 5.59L16.49 5.23L16.23 4.89L15.95 4.58L15.65 4.28L15.33 4.02L14.98 3.78L14.62 3.57L14.24 3.38L13.85 3.23L13.45 3.11L13.03 3.03L12.62 2.97L12.20 2.95L11.79 2.97L11.38 3.01L10.97 3.09L10.57 3.20L10.18 3.34L9.81 3.52L9.45 3.72L9.12 3.94L8.80 4.19L8.47 4.43L8.16 4.69L7.86 4.98L7.58 5.29L7.33 5.62L7.11 5.97L6.91 6.34L6.75 6.73L6.61 7.13L6.51 7.54L6.44 7.96L6.40 8.39L6.41 8.82L6.44 9.25L6.52 9.67L6.62 10.09L6.76 10.49L6.94 10.89L7.14 11.26L7.38 11.63L7.65 11.97L7.94 12.29L8.25 12.58L8.63 12.78L9.01 12.97L9.40 13.12L9.80 13.24L10.18 13.33L10.43 13.38L10.68 13.33L10.89 13.19L11.03 12.97L11.08 12.72L11.03 12.47L10.89 12.26Z",1],["M12.33 15.47L12.21 15.77L12.09 16.05L11.96 16.32L11.81 16.58L11.64 16.82L11.49 17.07L11.33 17.32L11.15 17.56L10.95 17.78L10.72 17.96L10.45 18.11L10.18 18.24L9.90 18.34L9.62 18.43L9.33 18.49L9.05 18.53L8.76 18.54L8.48 18.54L8.19 18.52L7.91 18.47L7.63 18.41L7.36 18.33L7.09 18.23L6.84 18.11L6.60 17.97L6.37 17.82L6.15 17.65L5.94 17.47L5.74 17.27L5.56 17.06L5.39 16.84L5.24 16.60L5.11 16.36L4.99 16.11L4.89 15.85L4.81 15.58L4.75 15.30L4.71 15.02L4.69 14.74L4.69 14.45L4.71 14.17L4.75 13.89L4.81 13.60L4.89 13.32L5.00 13.05L5.12 12.78L5.27 12.52L5.43 12.27L5.61 12.04L5.82 11.82L6.05 11.62L6.31 11.48L6.59 11.35L6.87 11.24L7.15 11.16L7.44 11.09L7.73 11.06L8.01 11.04L8.30 11.05L8.59 11.07L8.88 11.12L9.15 11.18L9.42 11.27L9.69 11.37L9.94 11.49L10.17 11.63L10.41 11.78L10.63 11.95L10.83 12.13L11.02 12.34L11.23 12.53L11.43 12.73L11.62 12.94L11.79 13.16L11.96 13.41L12.11 13.67L12.25 13.94L12.37 14.23L12.46 14.53L12.54 14.85L12.58 15.18L12.61 15.34L12.69 15.47L12.81 15.56L12.97 15.60L13.12 15.58L13.25 15.50L13.34 15.37L13.38 15.22L13.46 14.85L13.51 14.46L13.53 14.06L13.52 13.66L13.48 13.26L13.40 12.85L13.29 12.45L13.14 12.05L12.96 11.67L12.73 11.31L12.48 10.97L12.16 10.68L11.84 10.41L11.49 10.17L11.12 9.95L10.73 9.77L10.33 9.62L9.93 9.50L9.52 9.42L9.10 9.37L8.68 9.35L8.27 9.36L7.86 9.41L7.45 9.49L7.05 9.60L6.66 9.75L6.29 9.92L5.94 10.12L5.60 10.34L5.28 10.58L4.97 10.83L4.66 11.09L4.36 11.37L4.09 11.67L3.85 12.00L3.63 12.35L3.44 12.71L3.27 13.09L3.13 13.48L3.03 13.88L2.95 14.30L2.92 14.71L2.91 15.13L2.94 15.55L3.00 15.97L3.10 16.38L3.22 16.78L3.38 17.18L3.57 17.56L3.80 17.92L4.05 18.27L4.33 18.59L4.63 18.89L4.95 19.16L5.29 19.41L5.66 19.63L6.04 19.81L6.44 19.97L6.84 20.09L7.25 20.18L7.67 20.24L8.09 20.26L8.50 20.25L8.92 20.21L9.33 20.13L9.73 20.02L10.12 19.89L10.49 19.72L10.85 19.52L11.19 19.30L11.51 19.06L11.83 18.81L12.15 18.56L12.45 18.27L12.72 17.97L12.97 17.64L13.14 17.27L13.29 16.89L13.41 16.50L13.49 16.11L13.53 15.73L13.54 15.49L13.45 15.27L13.28 15.09L13.06 15.00L12.82 14.99L12.60 15.08L12.42 15.24Z",1],["M12.04 12.77L12.25 12.51L12.46 12.28L12.68 12.06L12.91 11.86L13.16 11.69L13.42 11.53L13.69 11.40L13.97 11.29L14.25 11.21L14.54 11.14L14.83 11.10L15.12 11.08L15.40 11.08L15.69 11.10L15.97 11.14L16.24 11.20L16.51 11.28L16.77 11.38L17.02 11.50L17.26 11.63L17.49 11.78L17.71 11.94L17.92 12.12L18.11 12.30L18.29 12.50L18.46 12.71L18.61 12.94L18.75 13.17L18.87 13.42L18.98 13.67L19.07 13.93L19.14 14.19L19.20 14.46L19.23 14.73L19.25 15.01L19.24 15.30L19.22 15.58L19.17 15.86L19.11 16.14L19.02 16.42L18.92 16.69L18.79 16.95L18.63 17.21L18.46 17.45L18.27 17.69L18.06 17.91L17.81 18.07L17.54 18.22L17.27 18.33L16.99 18.43L16.70 18.51L16.41 18.56L16.11 18.60L15.82 18.61L15.53 18.60L15.24 18.57L14.96 18.52L14.68 18.44L14.41 18.35L14.14 18.24L13.89 18.11L13.65 17.96L13.41 17.79L13.19 17.61L12.99 17.42L12.81 17.21L12.63 16.99L12.48 16.75L12.34 16.51L12.22 16.25L12.09 15.99L11.97 15.73L11.86 15.46L11.77 15.18L11.70 14.89L11.65 14.59L11.63 14.28L11.62 13.96L11.64 13.65L11.68 13.32L11.76 12.99L11.79 12.86L11.76 12.72L11.69 12.60L11.57 12.52L11.43 12.50L11.29 12.52L11.18 12.60L11.10 12.72L10.91 13.04L10.73 13.38L10.58 13.75L10.46 14.13L10.37 14.52L10.30 14.92L10.28 15.33L10.28 15.74L10.33 16.16L10.41 16.57L10.53 16.98L10.72 17.35L10.93 17.72L11.16 18.06L11.43 18.39L11.72 18.70L12.03 18.98L12.37 19.23L12.72 19.46L13.09 19.66L13.47 19.83L13.86 19.96L14.26 20.07L14.67 20.15L15.09 20.18L15.50 20.19L15.91 20.17L16.32 20.11L16.72 20.02L17.11 19.91L17.49 19.76L17.86 19.59L18.21 19.38L18.54 19.15L18.85 18.90L19.17 18.66L19.48 18.40L19.76 18.11L20.03 17.80L20.27 17.47L20.49 17.11L20.68 16.74L20.84 16.35L20.97 15.96L21.06 15.55L21.13 15.13L21.16 14.71L21.16 14.28L21.12 13.85L21.04 13.42L20.94 13.01L20.79 12.61L20.62 12.21L20.41 11.83L20.18 11.47L19.91 11.13L19.61 10.81L19.29 10.52L18.95 10.26L18.58 10.03L18.21 9.83L17.81 9.66L17.41 9.52L17.00 9.41L16.57 9.34L16.15 9.31L15.73 9.31L15.31 9.34L14.90 9.41L14.50 9.50L14.10 9.63L13.72 9.78L13.35 9.97L13.00 10.19L12.68 10.42L12.37 10.68L12.08 10.96L11.81 11.25L11.57 11.56L11.36 11.89L11.19 12.23L11.12 12.41L11.12 12.61L11.20 12.79L11.34 12.93L11.53 13.00L11.73 13.00L11.91 12.92Z",1]],
 lb_hyper:[["M7.69 11.57L7.43 11.37L7.23 11.16L7.05 10.94L6.91 10.70L6.74 10.51L6.58 10.31L6.44 10.10L6.32 9.87L6.22 9.64L6.13 9.40L6.07 9.16L6.02 8.91L5.99 8.66L5.99 8.39L6.01 8.13L6.05 7.87L6.11 7.61L6.20 7.35L6.31 7.10L6.44 6.85L6.60 6.62L6.78 6.40L7.01 6.23L7.27 6.11L7.53 6.01L7.80 5.93L8.07 5.88L8.35 5.85L8.62 5.85L8.89 5.87L9.16 5.91L9.42 5.98L9.67 6.07L9.91 6.18L10.14 6.31L10.36 6.46L10.57 6.63L10.76 6.81L10.93 7.02L11.09 7.23L11.23 7.47L11.34 7.71L11.44 7.96L11.50 8.22L11.55 8.49L11.57 8.76L11.57 9.04L11.54 9.31L11.49 9.59L11.41 9.85L11.31 10.12L11.18 10.37L11.02 10.62L10.85 10.85L10.65 11.06L10.40 11.21L10.15 11.35L9.89 11.47L9.62 11.59L9.35 11.68L9.07 11.76L8.77 11.81L8.47 11.85L8.17 11.87L7.83 11.86L7.67 11.86L7.51 11.92L7.40 12.04L7.33 12.19L7.33 12.35L7.39 12.50L7.50 12.62L7.65 12.69L8.01 12.83L8.40 12.93L8.80 12.98L9.22 12.99L9.63 12.94L10.03 12.86L10.42 12.72L10.80 12.54L11.15 12.31L11.46 12.04L11.79 11.78L12.09 11.49L12.35 11.16L12.59 10.81L12.79 10.44L12.96 10.05L13.09 9.65L13.17 9.23L13.22 8.80L13.23 8.37L13.19 7.94L13.11 7.51L12.98 7.09L12.82 6.68L12.61 6.30L12.37 5.93L12.09 5.59L11.78 5.28L11.45 5.01L11.08 4.76L10.70 4.56L10.29 4.39L9.87 4.27L9.44 4.19L9.00 4.15L8.57 4.16L8.14 4.21L7.72 4.31L7.32 4.44L6.93 4.61L6.56 4.82L6.21 5.06L5.88 5.32L5.54 5.58L5.23 5.87L4.95 6.19L4.70 6.54L4.48 6.92L4.30 7.32L4.16 7.74L4.06 8.17L4.01 8.62L4.00 9.06L4.05 9.51L4.13 9.96L4.27 10.39L4.45 10.80L4.67 11.20L4.93 11.56L5.23 11.90L5.56 12.21L5.96 12.41L6.37 12.58L6.79 12.71L7.18 12.78L7.43 12.83L7.68 12.79L7.90 12.64L8.04 12.43L8.09 12.18L8.04 11.93L7.90 11.72Z",1],["M18.23 9.74L18.06 10.01L17.89 10.25L17.71 10.47L17.50 10.67L17.32 10.89L17.12 11.10L16.87 11.23L16.60 11.34L16.34 11.42L16.06 11.48L15.79 11.51L15.52 11.52L15.25 11.51L14.99 11.47L14.73 11.41L14.48 11.33L14.24 11.22L14.00 11.10L13.78 10.96L13.58 10.81L13.38 10.63L13.21 10.45L13.05 10.24L12.90 10.03L12.78 9.80L12.67 9.55L12.59 9.30L12.52 9.04L12.48 8.78L12.47 8.51L12.47 8.23L12.51 7.96L12.56 7.69L12.65 7.43L12.76 7.16L12.89 6.91L13.05 6.67L13.24 6.45L13.45 6.25L13.71 6.11L13.98 5.99L14.25 5.91L14.53 5.85L14.81 5.82L15.08 5.82L15.36 5.84L15.63 5.89L15.89 5.96L16.14 6.05L16.38 6.16L16.61 6.29L16.83 6.44L17.03 6.61L17.21 6.79L17.38 6.98L17.51 7.19L17.68 7.39L17.85 7.61L18.00 7.83L18.14 8.08L18.26 8.34L18.36 8.63L18.44 8.93L18.49 9.24L18.49 9.58L18.49 9.73L18.54 9.87L18.65 9.98L18.79 10.04L18.94 10.04L19.09 9.99L19.20 9.88L19.26 9.74L19.41 9.39L19.54 9.00L19.63 8.59L19.68 8.17L19.68 7.74L19.64 7.31L19.55 6.88L19.40 6.46L19.21 6.05L18.92 5.70L18.61 5.38L18.27 5.08L17.91 4.83L17.52 4.61L17.12 4.44L16.70 4.30L16.27 4.21L15.83 4.17L15.40 4.16L14.97 4.20L14.55 4.28L14.14 4.41L13.74 4.57L13.37 4.76L13.02 4.99L12.70 5.25L12.37 5.50L12.06 5.77L11.77 6.08L11.51 6.41L11.29 6.77L11.09 7.15L10.94 7.55L10.83 7.97L10.75 8.40L10.73 8.83L10.74 9.27L10.80 9.70L10.90 10.13L11.04 10.55L11.22 10.95L11.45 11.33L11.71 11.69L12.01 12.02L12.35 12.32L12.71 12.58L13.09 12.81L13.49 12.99L13.91 13.13L14.34 13.23L14.78 13.28L15.22 13.29L15.65 13.25L16.08 13.17L16.50 13.05L16.90 12.89L17.27 12.69L17.63 12.45L17.95 12.19L18.29 11.94L18.61 11.66L18.85 11.32L19.05 10.95L19.22 10.57L19.32 10.20L19.37 9.97L19.32 9.74L19.20 9.55L19.01 9.42L18.78 9.38L18.55 9.42L18.36 9.54Z",1],["M5.73 14.25L5.90 13.97L6.07 13.73L6.25 13.50L6.46 13.30L6.64 13.07L6.85 12.87L7.11 12.73L7.38 12.62L7.65 12.53L7.93 12.48L8.20 12.45L8.47 12.45L8.75 12.47L9.01 12.51L9.27 12.58L9.52 12.67L9.76 12.78L9.99 12.90L10.21 13.05L10.41 13.21L10.59 13.39L10.76 13.58L10.91 13.78L11.05 14.00L11.17 14.23L11.27 14.46L11.35 14.71L11.41 14.96L11.45 15.22L11.47 15.49L11.46 15.76L11.44 16.02L11.38 16.29L11.30 16.55L11.20 16.81L11.07 17.06L10.92 17.30L10.74 17.53L10.53 17.73L10.28 17.87L10.01 17.99L9.74 18.07L9.47 18.13L9.19 18.17L8.91 18.18L8.64 18.16L8.37 18.12L8.11 18.06L7.85 17.98L7.60 17.87L7.37 17.74L7.15 17.60L6.94 17.43L6.75 17.26L6.58 17.06L6.43 16.84L6.26 16.64L6.09 16.42L5.94 16.18L5.80 15.93L5.69 15.66L5.59 15.37L5.52 15.07L5.49 14.76L5.49 14.42L5.49 14.28L5.44 14.14L5.34 14.04L5.20 13.98L5.06 13.98L4.93 14.03L4.82 14.13L4.76 14.26L4.62 14.62L4.50 15.00L4.41 15.40L4.37 15.82L4.37 16.24L4.42 16.67L4.51 17.10L4.65 17.51L4.85 17.91L5.12 18.26L5.43 18.58L5.76 18.88L6.12 19.13L6.50 19.35L6.90 19.53L7.31 19.67L7.74 19.77L8.17 19.82L8.60 19.83L9.03 19.80L9.45 19.72L9.87 19.61L10.26 19.45L10.64 19.26L10.99 19.03L11.32 18.77L11.65 18.53L11.97 18.25L12.26 17.95L12.53 17.62L12.76 17.26L12.96 16.87L13.12 16.46L13.24 16.04L13.31 15.61L13.34 15.17L13.33 14.73L13.27 14.28L13.16 13.85L13.01 13.43L12.82 13.03L12.59 12.64L12.32 12.28L12.01 11.95L11.67 11.66L11.30 11.40L10.91 11.19L10.51 11.01L10.08 10.88L9.65 10.79L9.22 10.74L8.78 10.74L8.35 10.78L7.92 10.86L7.51 10.99L7.12 11.15L6.75 11.35L6.40 11.58L6.08 11.85L5.74 12.10L5.43 12.37L5.19 12.71L4.99 13.07L4.82 13.45L4.72 13.82L4.67 14.03L4.71 14.24L4.83 14.42L5.01 14.54L5.22 14.59L5.43 14.55L5.61 14.43Z",1],["M16.32 12.41L16.58 12.61L16.79 12.82L16.96 13.04L17.11 13.28L17.28 13.47L17.44 13.68L17.58 13.89L17.70 14.12L17.80 14.35L17.89 14.59L17.95 14.84L17.99 15.09L18.02 15.35L18.02 15.61L18.00 15.87L17.96 16.13L17.89 16.39L17.80 16.65L17.69 16.90L17.55 17.14L17.40 17.38L17.22 17.59L16.98 17.76L16.73 17.88L16.46 17.98L16.20 18.05L15.92 18.10L15.65 18.13L15.38 18.13L15.11 18.11L14.84 18.06L14.59 18.00L14.34 17.91L14.10 17.80L13.87 17.67L13.65 17.52L13.44 17.36L13.25 17.17L13.08 16.97L12.92 16.76L12.78 16.53L12.67 16.29L12.57 16.04L12.50 15.78L12.45 15.51L12.43 15.24L12.43 14.96L12.45 14.69L12.50 14.41L12.58 14.14L12.68 13.88L12.81 13.62L12.96 13.37L13.14 13.14L13.34 12.93L13.59 12.78L13.84 12.64L14.10 12.51L14.37 12.40L14.65 12.30L14.93 12.23L15.23 12.17L15.53 12.14L15.84 12.12L16.17 12.13L16.33 12.13L16.48 12.07L16.60 11.96L16.66 11.81L16.66 11.65L16.60 11.50L16.49 11.39L16.34 11.32L15.99 11.18L15.60 11.09L15.20 11.04L14.79 11.03L14.38 11.07L13.97 11.16L13.58 11.30L13.21 11.48L12.86 11.70L12.55 11.97L12.22 12.23L11.92 12.52L11.66 12.84L11.42 13.19L11.22 13.56L11.05 13.95L10.92 14.36L10.83 14.77L10.78 15.20L10.77 15.63L10.81 16.07L10.89 16.50L11.01 16.92L11.17 17.32L11.38 17.71L11.62 18.08L11.89 18.42L12.20 18.73L12.54 19.01L12.91 19.26L13.29 19.46L13.70 19.63L14.13 19.76L14.56 19.84L14.99 19.87L15.43 19.86L15.86 19.81L16.28 19.71L16.69 19.58L17.08 19.40L17.45 19.19L17.79 18.95L18.13 18.69L18.46 18.43L18.77 18.13L19.06 17.81L19.31 17.46L19.52 17.08L19.70 16.68L19.84 16.26L19.93 15.83L19.98 15.38L19.98 14.94L19.94 14.49L19.85 14.05L19.71 13.62L19.53 13.21L19.31 12.82L19.05 12.45L18.75 12.12L18.43 11.81L18.02 11.61L17.61 11.44L17.20 11.31L16.81 11.23L16.57 11.18L16.33 11.23L16.12 11.37L15.98 11.57L15.93 11.82L15.97 12.06L16.11 12.27Z",1]],
 lb_character:[["M15.47 5.93L15.74 6.15L15.97 6.36L16.19 6.59L16.40 6.81L16.59 7.06L16.78 7.30L16.95 7.55L17.11 7.81L17.26 8.07L17.43 8.31L17.59 8.56L17.73 8.82L17.87 9.08L18.00 9.35L18.11 9.62L18.21 9.89L18.30 10.17L18.38 10.46L18.45 10.75L18.51 11.04L18.55 11.33L18.58 11.63L18.60 11.92L18.61 12.22L18.61 12.52L18.58 12.82L18.56 13.12L18.51 13.41L18.46 13.71L18.39 14.00L18.31 14.29L18.21 14.58L18.11 14.87L17.99 15.14L17.86 15.42L17.71 15.69L17.56 15.96L17.39 16.21L17.21 16.47L17.02 16.71L16.82 16.95L16.60 17.18L16.38 17.40L16.13 17.58L15.87 17.75L15.60 17.91L15.32 18.05L15.04 18.18L14.75 18.30L14.46 18.40L14.16 18.49L13.87 18.57L13.56 18.63L13.26 18.68L12.96 18.72L12.65 18.75L12.35 18.76L12.04 18.76L11.74 18.74L11.44 18.72L11.14 18.67L10.84 18.63L10.54 18.56L10.25 18.48L9.96 18.39L9.68 18.29L9.40 18.17L9.12 18.05L8.86 17.91L8.59 17.77L8.34 17.60L8.09 17.43L7.85 17.25L7.62 17.06L7.40 16.86L7.18 16.65L6.98 16.43L6.77 16.20L6.59 15.96L6.41 15.72L6.25 15.46L6.09 15.20L5.95 14.94L5.82 14.66L5.70 14.38L5.59 14.10L5.50 13.81L5.41 13.52L5.34 13.22L5.29 12.92L5.24 12.62L5.21 12.32L5.19 12.01L5.19 11.70L5.20 11.40L5.23 11.09L5.26 10.78L5.32 10.48L5.37 10.18L5.46 9.88L5.54 9.58L5.65 9.29L5.76 9.00L5.90 8.72L6.04 8.44L6.20 8.17L6.36 7.90L6.55 7.65L6.73 7.39L6.94 7.15L7.15 6.92L7.38 6.70L7.61 6.48L7.87 6.30L8.14 6.14L8.42 5.99L8.71 5.85L9.00 5.73L9.29 5.63L9.59 5.52L9.88 5.42L10.18 5.33L10.48 5.25L10.78 5.18L11.09 5.13L11.40 5.08L11.71 5.05L12.02 5.02L12.34 5.02L12.66 5.01L12.97 5.03L13.29 5.05L13.61 5.09L13.93 5.14L14.24 5.21L14.56 5.28L14.87 5.37L15.21 5.47L15.41 5.52L15.61 5.48L15.78 5.37L15.90 5.20L15.95 5.00L15.91 4.80L15.80 4.62L15.63 4.51L15.32 4.33L14.99 4.15L14.64 3.99L14.29 3.85L13.92 3.73L13.56 3.62L13.18 3.53L12.80 3.46L12.42 3.42L12.03 3.38L11.64 3.38L11.25 3.39L10.86 3.42L10.48 3.47L10.09 3.54L9.71 3.63L9.34 3.74L8.97 3.87L8.61 4.02L8.27 4.21L7.93 4.40L7.61 4.61L7.29 4.84L6.98 5.07L6.68 5.32L6.38 5.55L6.08 5.80L5.81 6.07L5.53 6.34L5.28 6.63L5.02 6.93L4.80 7.24L4.57 7.56L4.38 7.90L4.18 8.24L4.01 8.59L3.85 8.95L3.72 9.31L3.59 9.68L3.49 10.06L3.39 10.45L3.32 10.84L3.27 11.22L3.23 11.62L3.21 12.01L3.22 12.41L3.23 12.80L3.27 13.20L3.32 13.59L3.40 13.98L3.49 14.37L3.59 14.76L3.72 15.13L3.86 15.51L4.02 15.87L4.20 16.23L4.40 16.58L4.60 16.92L4.83 17.25L5.07 17.57L5.33 17.87L5.59 18.17L5.88 18.45L6.17 18.73L6.48 18.98L6.80 19.23L7.13 19.45L7.47 19.66L7.82 19.85L8.18 20.04L8.55 20.19L8.92 20.34L9.30 20.46L9.69 20.57L10.08 20.66L10.47 20.73L10.87 20.78L11.26 20.82L11.66 20.83L12.06 20.83L12.46 20.81L12.85 20.77L13.24 20.71L13.63 20.64L14.02 20.54L14.39 20.43L14.77 20.30L15.13 20.15L15.49 19.99L15.84 19.81L16.18 19.62L16.51 19.41L16.83 19.19L17.14 18.95L17.45 18.71L17.75 18.47L18.06 18.22L18.34 17.96L18.63 17.68L18.89 17.39L19.15 17.09L19.38 16.77L19.61 16.44L19.81 16.10L20.01 15.76L20.18 15.40L20.35 15.03L20.49 14.66L20.62 14.28L20.72 13.89L20.82 13.50L20.88 13.10L20.94 12.70L20.97 12.30L20.99 11.90L20.98 11.49L20.96 11.09L20.91 10.68L20.85 10.28L20.77 9.88L20.67 9.49L20.55 9.10L20.41 8.72L20.26 8.34L20.09 7.98L19.90 7.61L19.69 7.27L19.47 6.93L19.22 6.60L18.94 6.30L18.64 6.03L18.34 5.77L18.02 5.53L17.69 5.29L17.35 5.09L17.01 4.89L16.66 4.72L16.33 4.56L16.04 4.45L15.73 4.46L15.44 4.58L15.22 4.81L15.11 5.10L15.11 5.42L15.24 5.71Z",1],["M10.52 14.64L10.29 14.40L10.12 14.17L9.97 13.93L9.86 13.68L9.71 13.46L9.58 13.24L9.46 13.01L9.37 12.76L9.29 12.51L9.24 12.25L9.21 11.99L9.20 11.72L9.22 11.45L9.26 11.18L9.33 10.91L9.42 10.65L9.54 10.39L9.68 10.15L9.84 9.91L10.03 9.69L10.26 9.52L10.52 9.39L10.79 9.29L11.06 9.22L11.34 9.17L11.62 9.15L11.89 9.15L12.17 9.18L12.43 9.23L12.69 9.30L12.94 9.40L13.18 9.51L13.40 9.65L13.61 9.80L13.81 9.97L13.99 10.15L14.16 10.35L14.31 10.56L14.44 10.79L14.55 11.02L14.65 11.27L14.72 11.52L14.77 11.78L14.80 12.05L14.80 12.32L14.78 12.59L14.74 12.86L14.67 13.13L14.57 13.39L14.45 13.65L14.31 13.89L14.14 14.13L13.95 14.35L13.71 14.51L13.45 14.64L13.17 14.72L12.91 14.82L12.64 14.91L12.36 14.98L12.07 15.03L11.78 15.06L11.48 15.07L11.18 15.06L10.87 15.02L10.54 14.95L10.38 14.92L10.23 14.95L10.09 15.03L10.00 15.17L9.97 15.32L10.00 15.48L10.09 15.61L10.22 15.70L10.54 15.91L10.90 16.09L11.29 16.22L11.69 16.32L12.11 16.36L12.52 16.36L12.94 16.32L13.35 16.22L13.75 16.07L14.11 15.85L14.45 15.60L14.78 15.34L15.11 15.08L15.41 14.79L15.69 14.47L15.93 14.12L16.14 13.75L16.32 13.35L16.45 12.94L16.55 12.52L16.60 12.08L16.60 11.64L16.56 11.20L16.48 10.76L16.35 10.33L16.18 9.92L15.97 9.53L15.72 9.16L15.43 8.82L15.11 8.51L14.76 8.23L14.38 7.99L13.98 7.80L13.57 7.64L13.14 7.53L12.70 7.46L12.27 7.44L11.83 7.46L11.40 7.52L10.99 7.63L10.58 7.77L10.20 7.95L9.83 8.17L9.50 8.42L9.17 8.68L8.84 8.95L8.54 9.24L8.27 9.57L8.03 9.92L7.82 10.30L7.65 10.70L7.52 11.11L7.44 11.54L7.39 11.98L7.39 12.42L7.44 12.86L7.53 13.30L7.67 13.72L7.84 14.13L8.06 14.52L8.32 14.89L8.67 15.17L9.04 15.41L9.42 15.62L9.78 15.77L10.03 15.87L10.29 15.86L10.53 15.76L10.72 15.57L10.81 15.33L10.81 15.06L10.70 14.82Z",1]],
 lb_masks:[["M4.96 12.00L5.00 11.65L5.05 11.30L5.09 10.94L5.13 10.59L5.17 10.24L5.21 9.89L5.26 9.54L5.30 9.19L5.34 8.83L5.34 8.48L5.35 8.13L5.20 8.11L4.68 8.51L4.72 8.69L5.08 8.69L5.43 8.69L5.78 8.70L6.13 8.70L6.48 8.70L6.84 8.71L7.19 8.71L7.54 8.71L7.89 8.71L8.24 8.72L8.59 8.72L8.95 8.72L9.30 8.72L9.65 8.72L10.00 8.72L10.35 8.72L10.71 8.72L11.06 8.72L11.41 8.72L11.76 8.72L12.11 8.72L12.46 8.72L12.82 8.72L13.17 8.72L13.52 8.71L13.87 8.71L14.22 8.71L14.57 8.71L14.93 8.70L15.28 8.70L15.63 8.70L15.98 8.69L16.33 8.69L16.69 8.69L17.04 8.68L17.39 8.68L17.74 8.67L18.09 8.67L18.44 8.66L18.80 8.66L19.15 8.66L19.42 8.67L18.84 8.37L18.69 8.00L18.69 8.35L18.70 8.71L18.70 9.06L18.71 9.41L18.71 9.76L18.72 10.11L18.73 10.47L18.73 10.82L18.74 11.17L18.74 11.52L18.75 11.86L18.75 12.19L18.75 12.50L18.73 12.81L18.71 13.11L18.67 13.42L18.62 13.72L18.54 14.02L18.47 14.32L18.37 14.62L18.27 14.91L18.14 15.19L18.01 15.48L17.86 15.75L17.70 16.03L17.52 16.29L17.34 16.55L17.14 16.79L16.93 17.04L16.71 17.26L16.48 17.49L16.23 17.68L15.96 17.85L15.68 18.01L15.40 18.16L15.11 18.29L14.82 18.41L14.52 18.51L14.22 18.60L13.91 18.68L13.61 18.75L13.30 18.80L12.99 18.83L12.68 18.85L12.36 18.86L12.06 18.86L11.75 18.83L11.44 18.80L11.14 18.75L10.83 18.70L10.54 18.62L10.24 18.54L9.96 18.43L9.67 18.33L9.40 18.20L9.12 18.07L8.86 17.92L8.60 17.76L8.35 17.59L8.11 17.41L7.88 17.22L7.66 17.02L7.43 16.82L7.20 16.62L6.99 16.42L6.77 16.20L6.57 15.98L6.37 15.74L6.18 15.50L6.00 15.25L5.82 14.99L5.66 14.72L5.51 14.45L5.37 14.17L5.23 13.88L5.12 13.58L5.01 13.28L4.92 12.96L4.83 12.65L4.77 12.33L4.71 11.98L4.67 11.78L4.55 11.62L4.38 11.52L4.18 11.49L3.98 11.53L3.82 11.65L3.72 11.82L3.69 12.02L3.66 12.38L3.63 12.76L3.64 13.14L3.65 13.52L3.69 13.91L3.74 14.29L3.82 14.67L3.90 15.06L4.02 15.43L4.14 15.81L4.30 16.17L4.46 16.53L4.65 16.89L4.85 17.23L5.07 17.56L5.31 17.88L5.57 18.20L5.85 18.49L6.14 18.77L6.46 19.01L6.79 19.25L7.13 19.46L7.47 19.67L7.83 19.85L8.19 20.02L8.56 20.17L8.94 20.31L9.32 20.42L9.71 20.53L10.10 20.60L10.49 20.67L10.89 20.71L11.28 20.74L11.68 20.74L12.07 20.74L12.47 20.70L12.85 20.66L13.24 20.60L13.63 20.52L14.01 20.42L14.38 20.31L14.75 20.17L15.10 20.03L15.46 19.86L15.80 19.68L16.14 19.49L16.46 19.28L16.78 19.06L17.08 18.83L17.38 18.59L17.68 18.35L17.98 18.10L18.26 17.84L18.53 17.56L18.79 17.27L19.04 16.97L19.26 16.66L19.49 16.34L19.69 16.00L19.88 15.66L20.05 15.30L20.21 14.95L20.35 14.58L20.48 14.20L20.58 13.82L20.67 13.44L20.74 13.04L20.80 12.65L20.83 12.26L20.85 11.89L20.86 11.52L20.86 11.17L20.87 10.82L20.87 10.47L20.88 10.11L20.89 9.76L20.89 9.41L20.90 9.06L20.90 8.71L20.91 8.35L20.91 8.00L20.76 6.93L19.58 6.53L19.15 6.54L18.80 6.54L18.44 6.54L18.09 6.53L17.74 6.53L17.39 6.52L17.04 6.52L16.69 6.51L16.33 6.51L15.98 6.51L15.63 6.50L15.28 6.50L14.93 6.50L14.57 6.49L14.22 6.49L13.87 6.49L13.52 6.49L13.17 6.48L12.82 6.48L12.46 6.48L12.11 6.48L11.76 6.48L11.41 6.48L11.06 6.48L10.71 6.48L10.35 6.48L10.00 6.48L9.65 6.48L9.30 6.48L8.95 6.48L8.59 6.48L8.24 6.48L7.89 6.49L7.54 6.49L7.19 6.49L6.84 6.49L6.48 6.50L6.13 6.50L5.78 6.50L5.43 6.51L5.08 6.51L4.72 6.51L4.06 6.69L3.20 7.45L3.05 8.13L3.06 8.48L3.06 8.83L3.10 9.19L3.14 9.54L3.19 9.89L3.23 10.24L3.27 10.59L3.31 10.94L3.35 11.30L3.40 11.65L3.44 12.00L3.49 12.29L3.66 12.54L3.91 12.71L4.20 12.76L4.49 12.71L4.74 12.54L4.91 12.29Z",1],["M8.20 12.12L8.52 12.20L8.85 12.25L9.18 12.26L9.50 12.23L9.82 12.21L10.15 12.19L10.48 12.17L10.80 12.15L11.09 12.09L11.33 11.93L11.49 11.69L11.55 11.40L11.49 11.11L11.33 10.87L11.09 10.71L10.80 10.65L10.48 10.63L10.15 10.61L9.82 10.59L9.50 10.57L9.18 10.54L8.85 10.55L8.52 10.60L8.20 10.68L7.92 10.73L7.69 10.89L7.53 11.12L7.48 11.40L7.53 11.68L7.69 11.91L7.92 12.07Z",1],["M13.20 12.12L13.52 12.20L13.85 12.25L14.18 12.26L14.50 12.23L14.82 12.21L15.15 12.19L15.48 12.17L15.80 12.15L16.09 12.09L16.33 11.93L16.49 11.69L16.55 11.40L16.49 11.11L16.33 10.87L16.09 10.71L15.80 10.65L15.48 10.63L15.15 10.61L14.82 10.59L14.50 10.57L14.18 10.54L13.85 10.55L13.52 10.60L13.20 10.68L12.92 10.73L12.69 10.89L12.53 11.12L12.48 11.40L12.53 11.68L12.69 11.91L12.92 12.07Z",1]],
 cq:[["M2.57 12.12L2.82 11.86L3.08 11.61L3.33 11.36L3.58 11.10L3.83 10.85L4.08 10.60L4.32 10.36L4.57 10.12L4.82 9.88L5.06 9.65L5.30 9.43L5.54 9.22L5.78 9.02L6.03 8.85L6.30 8.74L6.56 8.67L6.80 8.65L7.02 8.67L7.20 8.73L7.36 8.81L7.52 8.90L7.68 9.00L7.86 9.13L8.05 9.29L8.24 9.47L8.43 9.67L8.63 9.89L8.83 10.12L9.03 10.35L9.24 10.60L9.44 10.86L9.64 11.12L9.85 11.38L10.06 11.65L10.28 11.92L10.56 12.14L10.90 12.33L11.28 12.50L11.52 12.74L11.84 12.87L12.19 12.86L12.50 12.72L12.74 12.48L12.87 12.16L12.86 11.81L12.72 11.50L12.69 11.08L12.63 10.69L12.50 10.34L12.31 10.03L12.10 9.73L11.88 9.42L11.66 9.12L11.42 8.82L11.17 8.53L10.90 8.23L10.62 7.95L10.31 7.66L9.98 7.39L9.61 7.13L9.21 6.90L8.77 6.70L8.27 6.53L7.75 6.46L7.20 6.47L6.68 6.59L6.20 6.78L5.79 7.02L5.43 7.29L5.11 7.57L4.80 7.84L4.51 8.11L4.25 8.40L4.00 8.69L3.78 9.00L3.57 9.30L3.38 9.62L3.19 9.94L3.02 10.26L2.85 10.58L2.69 10.90L2.53 11.23L2.38 11.55L2.23 11.88L2.20 11.96L2.19 12.04L2.22 12.11L2.28 12.17L2.36 12.20L2.44 12.21L2.51 12.18Z",1],["M11.30 12.49L11.33 12.90L11.38 13.30L11.49 13.67L11.66 13.99L11.86 14.30L12.06 14.62L12.27 14.93L12.50 15.24L12.75 15.55L13.01 15.84L13.30 16.14L13.61 16.42L13.96 16.69L14.34 16.94L14.75 17.16L15.21 17.35L15.71 17.50L16.25 17.56L16.80 17.53L17.32 17.39L17.79 17.19L18.20 16.94L18.55 16.67L18.86 16.39L19.16 16.11L19.45 15.84L19.71 15.56L19.96 15.27L20.18 14.97L20.40 14.67L20.60 14.36L20.79 14.05L20.97 13.73L21.14 13.42L21.31 13.10L21.47 12.77L21.62 12.45L21.78 12.12L21.81 12.05L21.81 11.96L21.78 11.88L21.72 11.82L21.65 11.79L21.56 11.79L21.48 11.82L21.42 11.88L21.17 12.13L20.92 12.39L20.67 12.65L20.43 12.90L20.19 13.16L19.94 13.41L19.70 13.66L19.46 13.91L19.22 14.15L18.98 14.38L18.74 14.61L18.49 14.82L18.25 15.02L18.00 15.19L17.72 15.30L17.45 15.36L17.21 15.38L16.98 15.34L16.80 15.27L16.64 15.17L16.49 15.07L16.34 14.95L16.18 14.80L16.00 14.63L15.83 14.45L15.64 14.25L15.45 14.03L15.25 13.81L15.05 13.57L14.84 13.33L14.63 13.09L14.41 12.84L14.19 12.59L13.97 12.33L13.73 12.07L13.43 11.86L13.08 11.68L12.70 11.51L12.46 11.28L12.15 11.16L11.82 11.17L11.51 11.30L11.28 11.54L11.16 11.85L11.17 12.18Z",0.78],["M3.00 19.74L3.35 19.85L3.71 19.90L4.06 19.94L4.41 19.98L4.76 20.01L5.12 20.04L5.47 20.06L5.82 20.09L6.18 20.11L6.53 20.13L6.88 20.14L7.24 20.16L7.59 20.17L7.94 20.19L8.29 20.20L8.65 20.21L9.00 20.21L9.35 20.22L9.71 20.22L10.06 20.23L10.41 20.23L10.76 20.23L11.12 20.23L11.47 20.22L11.82 20.22L12.18 20.22L12.53 20.21L12.88 20.21L13.24 20.20L13.59 20.20L13.94 20.19L14.29 20.18L14.65 20.18L15.00 20.17L15.35 20.16L15.71 20.15L16.06 20.14L16.41 20.13L16.76 20.12L17.12 20.11L17.47 20.09L17.82 20.08L18.18 20.06L18.53 20.04L18.88 20.02L19.24 20.00L19.59 19.97L19.94 19.94L20.29 19.90L20.65 19.85L21.00 19.74L21.06 19.73L21.10 19.70L21.13 19.66L21.14 19.60L21.13 19.54L21.10 19.50L21.06 19.47L21.00 19.46L20.65 19.35L20.29 19.30L19.94 19.26L19.59 19.23L19.24 19.20L18.88 19.18L18.53 19.16L18.18 19.14L17.82 19.12L17.47 19.11L17.12 19.09L16.76 19.08L16.41 19.07L16.06 19.06L15.71 19.05L15.35 19.04L15.00 19.03L14.65 19.02L14.29 19.02L13.94 19.01L13.59 19.00L13.24 19.00L12.88 18.99L12.53 18.99L12.18 18.98L11.82 18.98L11.47 18.98L11.12 18.97L10.76 18.97L10.41 18.97L10.06 18.97L9.71 18.98L9.35 18.98L9.00 18.99L8.65 18.99L8.29 19.00L7.94 19.01L7.59 19.03L7.24 19.04L6.88 19.06L6.53 19.07L6.18 19.09L5.82 19.11L5.47 19.14L5.12 19.16L4.76 19.19L4.41 19.22L4.06 19.26L3.71 19.30L3.35 19.35L3.00 19.46L2.95 19.47L2.90 19.50L2.87 19.55L2.86 19.60L2.87 19.65L2.90 19.70L2.95 19.73Z",0.52]],
 negative:[["M12.25 21.60L12.31 21.25L12.36 20.90L12.42 20.55L12.47 20.20L12.53 19.85L12.58 19.50L12.63 19.15L12.68 18.80L12.73 18.45L12.77 18.10L12.82 17.75L12.86 17.40L12.90 17.05L12.94 16.70L12.97 16.35L13.00 16.00L13.03 15.65L13.06 15.30L13.09 14.95L13.11 14.60L13.13 14.25L13.15 13.90L13.17 13.55L13.18 13.20L13.19 12.85L13.21 12.50L13.21 12.15L13.22 11.80L13.22 11.45L13.22 11.10L13.23 10.75L13.24 10.40L13.25 10.05L13.26 9.70L13.27 9.35L13.28 9.00L13.29 8.65L13.30 8.30L13.30 7.95L13.31 7.60L13.31 7.25L13.31 6.90L13.31 6.55L13.30 6.20L13.30 5.85L13.29 5.50L13.29 5.15L13.26 4.80L13.20 4.45L13.09 4.10L12.96 3.75L12.82 3.40L12.76 3.09L12.58 2.82L12.31 2.64L12.00 2.58L11.69 2.64L11.42 2.82L11.24 3.09L11.18 3.40L11.04 3.75L10.91 4.10L10.80 4.45L10.74 4.80L10.71 5.15L10.71 5.50L10.70 5.85L10.70 6.20L10.69 6.55L10.69 6.90L10.69 7.25L10.69 7.60L10.70 7.95L10.70 8.30L10.71 8.65L10.72 9.00L10.73 9.35L10.74 9.70L10.75 10.05L10.76 10.40L10.77 10.75L10.78 11.10L10.78 11.45L10.78 11.80L10.79 12.15L10.79 12.50L10.81 12.85L10.82 13.20L10.83 13.55L10.85 13.90L10.87 14.25L10.89 14.60L10.91 14.95L10.94 15.30L10.97 15.65L11.00 16.00L11.03 16.35L11.06 16.70L11.10 17.05L11.14 17.40L11.18 17.75L11.23 18.10L11.27 18.45L11.32 18.80L11.37 19.15L11.42 19.50L11.47 19.85L11.53 20.20L11.58 20.55L11.64 20.90L11.69 21.25L11.75 21.60L11.76 21.70L11.82 21.78L11.90 21.84L12.00 21.85L12.10 21.84L12.18 21.78L12.24 21.70Z",1],["M5.56 3.61L5.41 3.96L5.34 4.29L5.27 4.62L5.20 4.96L5.12 5.30L5.05 5.64L4.98 6.00L4.92 6.37L4.87 6.75L4.83 7.14L4.83 7.56L4.86 8.00L4.95 8.45L5.10 8.91L5.34 9.34L5.62 9.72L5.91 10.04L6.20 10.32L6.51 10.58L6.83 10.83L7.15 11.05L7.48 11.26L7.81 11.46L8.16 11.64L8.50 11.81L8.85 11.96L9.22 12.11L9.58 12.24L9.96 12.35L10.35 12.45L10.75 12.53L11.15 12.58L11.56 12.61L12.00 12.60L12.43 12.55L12.84 12.47L13.23 12.38L13.61 12.27L13.98 12.14L14.33 12.00L14.68 11.85L15.03 11.69L15.37 11.52L15.69 11.34L16.02 11.15L16.33 10.94L16.64 10.73L16.95 10.50L17.24 10.25L17.54 10.01L17.83 9.76L18.13 9.48L18.42 9.17L18.68 8.80L18.88 8.39L19.01 7.97L19.08 7.55L19.11 7.14L19.11 6.75L19.07 6.37L19.03 6.00L18.97 5.64L18.90 5.30L18.83 4.95L18.75 4.62L18.68 4.29L18.59 3.96L18.45 3.61L18.43 3.52L18.38 3.43L18.30 3.38L18.21 3.35L18.12 3.37L18.03 3.42L17.98 3.50L17.95 3.59L17.78 3.94L17.70 4.31L17.66 4.68L17.63 5.05L17.62 5.40L17.61 5.75L17.61 6.10L17.60 6.43L17.59 6.75L17.57 7.06L17.54 7.35L17.49 7.62L17.43 7.87L17.36 8.11L17.25 8.33L17.09 8.55L16.90 8.78L16.67 8.99L16.42 9.19L16.15 9.36L15.87 9.52L15.58 9.67L15.29 9.82L14.99 9.95L14.69 10.08L14.39 10.19L14.08 10.30L13.77 10.39L13.46 10.47L13.16 10.53L12.86 10.58L12.56 10.61L12.27 10.62L12.00 10.60L11.74 10.55L11.46 10.50L11.17 10.43L10.88 10.35L10.60 10.26L10.31 10.15L10.01 10.04L9.73 9.92L9.45 9.79L9.16 9.65L8.88 9.51L8.61 9.36L8.34 9.19L8.08 9.03L7.83 8.86L7.59 8.68L7.36 8.50L7.16 8.32L6.99 8.16L6.86 7.99L6.74 7.81L6.64 7.59L6.55 7.34L6.48 7.06L6.44 6.75L6.40 6.43L6.38 6.10L6.37 5.75L6.36 5.40L6.34 5.05L6.32 4.68L6.28 4.31L6.21 3.94L6.04 3.59L6.02 3.50L5.96 3.42L5.88 3.37L5.79 3.36L5.70 3.38L5.62 3.44L5.57 3.52Z",0.78],["M9.20 18.32L9.55 18.36L9.90 18.40L10.25 18.43L10.60 18.45L10.95 18.46L11.30 18.46L11.65 18.45L12.00 18.43L12.35 18.42L12.70 18.41L13.05 18.39L13.40 18.39L13.75 18.38L14.10 18.37L14.45 18.36L14.80 18.35L15.09 18.29L15.33 18.13L15.49 17.89L15.55 17.60L15.49 17.31L15.33 17.07L15.09 16.91L14.80 16.85L14.45 16.84L14.10 16.83L13.75 16.82L13.40 16.81L13.05 16.81L12.70 16.79L12.35 16.78L12.00 16.77L11.65 16.75L11.30 16.74L10.95 16.74L10.60 16.75L10.25 16.77L9.90 16.80L9.55 16.84L9.20 16.88L8.92 16.93L8.69 17.09L8.53 17.32L8.48 17.60L8.53 17.88L8.69 18.11L8.92 18.27Z",0.52]],
 masc:[["M10.35 9.95L10.65 10.09L10.91 10.25L11.15 10.42L11.36 10.61L11.55 10.80L11.74 11.03L11.95 11.19L12.14 11.35L12.32 11.54L12.50 11.73L12.66 11.93L12.80 12.13L12.94 12.35L13.07 12.58L13.18 12.80L13.28 13.03L13.37 13.27L13.44 13.53L13.51 13.77L13.56 14.02L13.59 14.28L13.61 14.55L13.62 14.81L13.61 15.06L13.58 15.34L13.53 15.61L13.48 15.87L13.41 16.12L13.31 16.39L13.20 16.65L13.09 16.89L12.95 17.13L12.78 17.37L12.60 17.60L12.42 17.82L12.19 17.99L11.93 18.14L11.67 18.26L11.41 18.36L11.14 18.45L10.86 18.52L10.59 18.58L10.32 18.61L10.04 18.63L9.75 18.64L9.49 18.62L9.22 18.59L8.94 18.54L8.67 18.48L8.42 18.40L8.17 18.31L7.91 18.20L7.67 18.07L7.44 17.94L7.22 17.79L7.00 17.62L6.79 17.45L6.61 17.27L6.43 17.06L6.25 16.85L6.10 16.63L5.96 16.41L5.83 16.17L5.72 15.91L5.62 15.66L5.54 15.41L5.47 15.14L5.42 14.86L5.38 14.60L5.36 14.33L5.37 14.05L5.39 13.76L5.41 13.49L5.46 13.23L5.54 12.95L5.63 12.67L5.72 12.41L5.84 12.16L5.99 11.90L6.14 11.66L6.30 11.43L6.48 11.20L6.70 10.99L6.90 10.78L7.14 10.63L7.40 10.48L7.66 10.33L7.92 10.20L8.18 10.09L8.47 9.98L8.76 9.88L9.04 9.80L9.34 9.74L9.64 9.69L9.96 9.65L10.30 9.62L10.52 9.60L10.72 9.49L10.86 9.32L10.92 9.11L10.90 8.89L10.79 8.69L10.62 8.55L10.41 8.48L10.04 8.39L9.66 8.32L9.26 8.28L8.86 8.28L8.45 8.31L8.06 8.37L7.66 8.45L7.27 8.58L6.89 8.74L6.53 8.91L6.17 9.12L5.84 9.37L5.50 9.60L5.19 9.86L4.88 10.14L4.59 10.45L4.33 10.77L4.10 11.10L3.87 11.46L3.67 11.84L3.50 12.22L3.36 12.61L3.23 13.02L3.14 13.44L3.08 13.86L3.05 14.27L3.03 14.71L3.06 15.14L3.11 15.56L3.19 15.98L3.29 16.40L3.43 16.82L3.59 17.21L3.78 17.59L4.00 17.98L4.24 18.33L4.50 18.67L4.79 18.99L5.10 19.30L5.43 19.58L5.77 19.84L6.14 20.08L6.52 20.29L6.91 20.47L7.30 20.62L7.72 20.75L8.15 20.85L8.57 20.92L8.99 20.96L9.42 20.97L9.86 20.95L10.27 20.90L10.69 20.83L11.11 20.73L11.51 20.59L11.89 20.44L12.27 20.26L12.64 20.05L12.99 19.81L13.31 19.57L13.64 19.31L13.99 19.06L14.30 18.79L14.60 18.50L14.89 18.19L15.16 17.85L15.40 17.50L15.62 17.14L15.82 16.75L15.99 16.34L16.13 15.93L16.24 15.52L16.33 15.08L16.38 14.63L16.40 14.20L16.39 13.76L16.35 13.31L16.28 12.87L16.17 12.44L16.04 12.02L15.88 11.59L15.68 11.19L15.46 10.81L15.21 10.44L14.93 10.08L14.63 9.75L14.32 9.45L13.98 9.16L13.61 8.89L13.24 8.66L12.82 8.52L12.39 8.40L11.95 8.31L11.53 8.26L11.12 8.23L10.73 8.22L10.38 8.21L10.06 8.33L9.81 8.57L9.67 8.89L9.67 9.24L9.79 9.56L10.03 9.81Z",1],["M13.72 10.52L14.02 10.31L14.32 10.11L14.63 9.90L14.93 9.69L15.22 9.48L15.52 9.27L15.81 9.05L16.09 8.83L16.37 8.60L16.65 8.37L16.92 8.14L17.19 7.90L17.45 7.65L17.71 7.40L17.97 7.15L18.23 6.91L18.49 6.66L18.76 6.42L19.02 6.17L19.28 5.92L19.53 5.67L19.78 5.41L20.03 5.15L20.27 4.89L20.45 4.55L20.57 4.17L20.69 4.00L20.73 3.80L20.69 3.60L20.57 3.43L20.40 3.31L20.20 3.27L20.00 3.31L19.83 3.43L19.45 3.55L19.11 3.73L18.85 3.97L18.59 4.22L18.33 4.47L18.08 4.72L17.83 4.98L17.58 5.24L17.34 5.51L17.09 5.77L16.85 6.03L16.60 6.29L16.35 6.55L16.10 6.81L15.86 7.08L15.63 7.35L15.40 7.63L15.17 7.91L14.95 8.19L14.73 8.48L14.52 8.78L14.31 9.07L14.10 9.37L13.89 9.68L13.69 9.98L13.48 10.28L13.45 10.34L13.44 10.40L13.45 10.46L13.48 10.52L13.54 10.55L13.60 10.56L13.66 10.55Z",0.78],["M15.00 4.02L15.36 4.26L15.72 4.38L16.08 4.47L16.43 4.55L16.79 4.61L17.15 4.67L17.51 4.71L17.87 4.75L18.23 4.78L18.59 4.80L18.94 4.81L19.30 4.81L19.66 4.81L19.68 4.84L19.13 4.33L19.15 4.34L19.17 4.70L19.19 5.06L19.21 5.41L19.24 5.77L19.26 6.13L19.30 6.49L19.34 6.85L19.38 7.21L19.43 7.57L19.50 7.92L19.58 8.28L19.70 8.64L19.95 9.00L19.97 9.10L20.02 9.18L20.10 9.23L20.20 9.25L20.30 9.23L20.38 9.18L20.43 9.10L20.45 9.00L20.70 8.64L20.82 8.28L20.90 7.92L20.97 7.57L21.02 7.21L21.06 6.85L21.10 6.49L21.14 6.13L21.16 5.77L21.19 5.41L21.21 5.06L21.23 4.70L21.25 4.34L21.27 3.62L20.37 2.76L19.66 2.79L19.30 2.79L18.94 2.79L18.59 2.80L18.23 2.82L17.87 2.85L17.51 2.89L17.15 2.93L16.79 2.99L16.43 3.05L16.08 3.13L15.72 3.22L15.36 3.34L15.00 3.58L14.91 3.59L14.84 3.64L14.79 3.71L14.78 3.80L14.79 3.89L14.84 3.96L14.91 4.01Z",0.52]],
 fem:[["M10.44 13.21L10.16 13.02L9.93 12.82L9.72 12.61L9.53 12.40L9.36 12.17L9.21 11.91L9.04 11.73L8.88 11.54L8.71 11.32L8.56 11.10L8.43 10.89L8.31 10.66L8.19 10.41L8.09 10.17L8.01 9.93L7.94 9.67L7.88 9.41L7.83 9.16L7.81 8.90L7.79 8.62L7.79 8.36L7.80 8.10L7.83 7.82L7.88 7.55L7.93 7.29L8.01 7.03L8.11 6.76L8.21 6.50L8.33 6.25L8.48 6.00L8.64 5.76L8.81 5.53L8.99 5.31L9.22 5.11L9.47 4.96L9.72 4.84L9.99 4.72L10.27 4.62L10.53 4.54L10.81 4.48L11.10 4.43L11.38 4.40L11.65 4.39L11.93 4.39L12.22 4.41L12.48 4.44L12.75 4.50L13.03 4.56L13.29 4.64L13.54 4.74L13.79 4.85L14.04 4.98L14.27 5.11L14.49 5.26L14.72 5.44L14.93 5.61L15.12 5.80L15.30 6.00L15.48 6.22L15.64 6.43L15.78 6.66L15.92 6.91L16.04 7.16L16.15 7.40L16.23 7.66L16.31 7.94L16.37 8.21L16.41 8.48L16.43 8.76L16.44 9.05L16.44 9.32L16.41 9.60L16.36 9.89L16.31 10.17L16.23 10.44L16.13 10.71L16.02 10.98L15.90 11.24L15.76 11.49L15.59 11.74L15.41 11.98L15.23 12.20L15.02 12.41L14.78 12.60L14.52 12.73L14.25 12.85L13.98 12.98L13.72 13.10L13.45 13.20L13.17 13.30L12.88 13.38L12.60 13.45L12.31 13.50L12.00 13.55L11.70 13.58L11.40 13.60L11.09 13.59L10.77 13.58L10.43 13.55L10.20 13.53L9.98 13.61L9.80 13.76L9.69 13.97L9.68 14.20L9.75 14.42L9.90 14.60L10.11 14.70L10.45 14.86L10.82 15.00L11.20 15.11L11.61 15.19L12.01 15.24L12.41 15.26L12.83 15.26L13.24 15.21L13.64 15.14L14.04 15.04L14.44 14.90L14.82 14.73L15.18 14.54L15.52 14.30L15.84 14.03L16.16 13.78L16.47 13.53L16.79 13.25L17.07 12.95L17.33 12.64L17.59 12.30L17.82 11.95L18.02 11.59L18.20 11.21L18.37 10.82L18.50 10.41L18.60 10.01L18.68 9.59L18.73 9.16L18.75 8.74L18.75 8.32L18.73 7.89L18.66 7.46L18.58 7.05L18.47 6.63L18.32 6.22L18.15 5.82L17.97 5.45L17.75 5.06L17.50 4.70L17.24 4.37L16.95 4.04L16.64 3.73L16.31 3.45L15.97 3.20L15.60 2.95L15.22 2.74L14.84 2.56L14.44 2.40L14.02 2.26L13.60 2.16L13.19 2.08L12.75 2.03L12.31 2.01L11.90 2.02L11.47 2.05L11.04 2.12L10.63 2.21L10.23 2.32L9.83 2.47L9.43 2.65L9.07 2.84L8.71 3.05L8.36 3.30L8.04 3.56L7.71 3.80L7.38 4.06L7.05 4.34L6.76 4.64L6.49 4.95L6.22 5.29L5.98 5.65L5.77 6.02L5.57 6.41L5.41 6.82L5.27 7.23L5.16 7.64L5.08 8.08L5.03 8.52L5.01 8.95L5.01 9.40L5.05 9.85L5.12 10.28L5.22 10.70L5.34 11.14L5.51 11.56L5.69 11.96L5.90 12.35L6.14 12.73L6.41 13.09L6.69 13.42L7.00 13.75L7.34 14.04L7.74 14.24L8.13 14.43L8.54 14.60L8.95 14.73L9.35 14.83L9.73 14.91L10.08 14.98L10.44 14.91L10.73 14.71L10.93 14.41L11.00 14.06L10.93 13.71L10.73 13.41Z",1],["M11.32 14.60L11.03 14.95L10.88 15.30L10.84 15.66L10.81 16.01L10.79 16.36L10.80 16.71L10.83 17.07L10.87 17.42L10.91 17.77L10.94 18.12L10.99 18.48L11.05 18.83L11.11 19.18L11.17 19.53L11.24 19.89L11.31 20.24L11.38 20.59L11.47 20.94L11.56 21.30L11.66 21.65L11.77 22.00L11.79 22.09L11.84 22.16L11.91 22.21L12.00 22.23L12.09 22.21L12.16 22.16L12.21 22.09L12.23 22.00L12.34 21.65L12.44 21.30L12.53 20.94L12.62 20.59L12.69 20.24L12.76 19.89L12.83 19.53L12.89 19.18L12.95 18.83L13.01 18.48L13.06 18.12L13.09 17.77L13.13 17.42L13.17 17.07L13.20 16.71L13.21 16.36L13.19 16.01L13.16 15.66L13.12 15.30L12.97 14.95L12.68 14.60L12.63 14.34L12.48 14.12L12.26 13.97L12.00 13.92L11.74 13.97L11.52 14.12L11.37 14.34Z",0.78],["M8.20 18.62L8.56 18.91L8.92 19.05L9.29 19.16L9.65 19.24L10.01 19.31L10.37 19.36L10.73 19.39L11.10 19.41L11.46 19.41L11.82 19.41L12.18 19.39L12.54 19.37L12.90 19.35L13.27 19.32L13.63 19.28L13.99 19.24L14.35 19.19L14.71 19.13L15.08 19.04L15.44 18.92L15.80 18.63L15.89 18.62L15.96 18.56L16.02 18.49L16.03 18.40L16.02 18.31L15.96 18.24L15.89 18.18L15.80 18.17L15.44 17.88L15.08 17.76L14.71 17.67L14.35 17.61L13.99 17.56L13.63 17.52L13.27 17.48L12.90 17.45L12.54 17.43L12.18 17.41L11.82 17.39L11.46 17.39L11.10 17.39L10.73 17.41L10.37 17.44L10.01 17.49L9.65 17.56L9.29 17.64L8.92 17.75L8.56 17.89L8.20 18.18L8.11 18.19L8.04 18.24L7.99 18.31L7.98 18.40L7.99 18.49L8.04 18.56L8.11 18.61Z",0.52]],
 vitality:[["M12.41 2.47L12.12 2.69L11.87 2.95L11.64 3.21L11.40 3.47L11.17 3.73L10.94 4.00L10.71 4.27L10.49 4.54L10.26 4.81L10.04 5.08L9.81 5.36L9.59 5.63L9.37 5.91L9.15 6.19L8.93 6.47L8.71 6.75L8.50 7.04L8.29 7.33L8.08 7.63L7.87 7.93L7.68 8.22L7.49 8.51L7.29 8.80L7.10 9.09L6.90 9.39L6.70 9.69L6.51 10.00L6.31 10.31L6.12 10.63L5.93 10.96L5.75 11.30L5.57 11.66L5.41 12.03L5.26 12.41L5.13 12.82L5.03 13.23L4.96 13.64L4.91 14.04L4.88 14.44L4.87 14.85L4.88 15.25L4.91 15.65L4.95 16.06L5.02 16.46L5.10 16.86L5.20 17.27L5.33 17.67L5.49 18.07L5.67 18.47L5.88 18.86L6.13 19.23L6.39 19.57L6.67 19.89L6.96 20.19L7.25 20.47L7.55 20.73L7.86 20.98L8.18 21.22L8.51 21.45L8.86 21.66L9.21 21.86L9.58 22.04L9.97 22.21L10.39 22.35L10.83 22.46L11.31 22.52L11.82 22.51L12.31 22.43L12.75 22.30L13.16 22.15L13.55 21.97L13.90 21.77L14.24 21.57L14.57 21.35L14.88 21.12L15.19 20.89L15.48 20.64L15.78 20.40L16.07 20.16L16.36 19.90L16.63 19.62L16.90 19.33L17.17 19.01L17.41 18.67L17.62 18.32L17.80 17.96L17.95 17.59L18.08 17.22L18.19 16.84L18.28 16.46L18.36 16.09L18.42 15.71L18.46 15.33L18.49 14.94L18.50 14.56L18.50 14.17L18.48 13.77L18.43 13.35L18.34 12.93L18.20 12.52L18.02 12.13L17.81 11.78L17.59 11.46L17.36 11.16L17.12 10.88L16.88 10.61L16.65 10.36L16.41 10.11L16.17 9.87L15.87 9.65L15.79 9.55L15.68 9.50L15.56 9.49L15.45 9.53L15.35 9.61L15.30 9.72L15.29 9.84L15.33 9.95L15.37 10.35L15.51 10.70L15.66 11.03L15.83 11.35L15.99 11.66L16.15 11.96L16.30 12.25L16.43 12.53L16.54 12.81L16.63 13.07L16.69 13.33L16.74 13.59L16.75 13.88L16.75 14.18L16.74 14.49L16.71 14.81L16.67 15.12L16.62 15.44L16.56 15.75L16.50 16.06L16.42 16.36L16.33 16.66L16.24 16.95L16.13 17.24L16.01 17.51L15.89 17.77L15.75 18.02L15.59 18.26L15.40 18.50L15.19 18.73L14.97 18.96L14.73 19.18L14.50 19.39L14.23 19.57L13.96 19.73L13.68 19.88L13.40 20.02L13.11 20.13L12.83 20.23L12.56 20.29L12.29 20.32L12.05 20.32L11.84 20.28L11.65 20.22L11.44 20.13L11.21 20.03L10.98 19.92L10.73 19.78L10.48 19.63L10.24 19.47L10.00 19.30L9.76 19.12L9.53 18.92L9.30 18.72L9.08 18.51L8.87 18.30L8.68 18.09L8.50 17.87L8.34 17.66L8.20 17.45L8.07 17.22L7.95 16.99L7.84 16.74L7.74 16.48L7.66 16.20L7.58 15.92L7.52 15.64L7.46 15.35L7.42 15.05L7.39 14.76L7.37 14.46L7.36 14.16L7.36 13.86L7.37 13.57L7.39 13.29L7.43 13.02L7.49 12.73L7.57 12.44L7.67 12.15L7.78 11.86L7.91 11.56L8.05 11.26L8.19 10.96L8.35 10.66L8.51 10.36L8.68 10.06L8.85 9.75L9.02 9.44L9.19 9.13L9.36 8.82L9.52 8.52L9.68 8.22L9.85 7.92L10.02 7.62L10.19 7.33L10.37 7.03L10.55 6.73L10.73 6.43L10.91 6.13L11.09 5.84L11.28 5.54L11.46 5.24L11.64 4.94L11.82 4.63L12.00 4.33L12.18 4.03L12.36 3.72L12.52 3.41L12.68 3.09L12.79 2.73L12.82 2.65L12.83 2.56L12.79 2.48L12.73 2.41L12.65 2.38L12.56 2.37L12.48 2.41Z",1],["M12.37 18.86L12.30 18.46L12.10 18.12L11.89 17.82L11.69 17.54L11.50 17.27L11.35 17.02L11.24 16.80L11.17 16.60L11.14 16.42L11.14 16.20L11.20 15.93L11.28 15.63L11.39 15.33L11.51 15.03L11.64 14.73L11.78 14.43L11.92 14.14L12.07 13.86L12.22 13.60L12.35 13.36L12.36 13.33L12.05 13.52L11.91 13.54L12.03 13.71L12.17 13.94L12.31 14.21L12.45 14.49L12.58 14.78L12.70 15.07L12.82 15.36L12.92 15.64L13.01 15.88L13.06 16.11L13.08 16.37L13.06 16.66L13.00 16.97L12.91 17.30L12.81 17.63L12.70 17.98L12.62 18.35L12.63 18.74L12.62 18.81L12.64 18.87L12.68 18.93L12.74 18.97L12.81 18.98L12.87 18.96L12.93 18.92L12.97 18.86L13.23 18.60L13.43 18.31L13.63 18.03L13.83 17.72L14.03 17.40L14.22 17.06L14.40 16.67L14.53 16.24L14.60 15.77L14.58 15.31L14.52 14.91L14.43 14.52L14.33 14.14L14.21 13.77L14.07 13.40L13.90 13.03L13.69 12.66L13.40 12.25L12.75 11.79L11.79 11.99L11.29 12.44L11.01 12.77L10.78 13.11L10.59 13.45L10.43 13.79L10.27 14.14L10.13 14.49L10.01 14.85L9.89 15.21L9.79 15.60L9.71 16.02L9.67 16.50L9.75 17.01L9.96 17.46L10.23 17.83L10.52 18.13L10.81 18.38L11.10 18.60L11.39 18.80L11.67 18.99L12.03 19.14L12.09 19.19L12.17 19.22L12.26 19.21L12.34 19.17L12.39 19.11L12.42 19.03L12.41 18.94Z",0.78],["M18.83 4.78L18.72 4.99L18.55 5.17L18.33 5.29L18.09 5.35L17.84 5.36L17.60 5.31L17.38 5.22L17.17 5.09L17.00 4.92L16.86 4.73L16.76 4.50L16.73 4.26L16.77 4.02L16.88 3.81L17.05 3.63L17.27 3.51L17.51 3.45L17.76 3.44L18.00 3.49L18.22 3.58L18.43 3.71L18.60 3.88L18.74 4.07L18.84 4.30L18.87 4.54Z",0.52]],
 rad:[["M13.32 8.24L13.59 8.44L13.80 8.65L13.99 8.86L14.16 9.08L14.30 9.31L14.43 9.53L14.59 9.71L14.74 9.92L14.88 10.13L15.01 10.34L15.12 10.55L15.21 10.77L15.30 11.01L15.37 11.25L15.43 11.49L15.47 11.74L15.50 11.98L15.52 12.23L15.51 12.49L15.49 12.75L15.46 13.01L15.41 13.26L15.35 13.51L15.26 13.76L15.15 14.01L15.03 14.26L14.89 14.49L14.74 14.72L14.57 14.94L14.36 15.13L14.11 15.27L13.86 15.39L13.60 15.49L13.34 15.56L13.08 15.62L12.80 15.67L12.53 15.70L12.26 15.71L12.00 15.70L11.75 15.67L11.48 15.63L11.22 15.57L10.97 15.50L10.73 15.41L10.50 15.30L10.27 15.18L10.04 15.04L9.83 14.89L9.62 14.73L9.43 14.56L9.26 14.38L9.09 14.17L8.94 13.96L8.80 13.74L8.67 13.51L8.56 13.28L8.47 13.03L8.39 12.78L8.33 12.52L8.29 12.25L8.26 11.99L8.25 11.73L8.26 11.45L8.29 11.18L8.34 10.91L8.41 10.64L8.49 10.38L8.59 10.13L8.72 9.87L8.86 9.63L9.02 9.39L9.20 9.17L9.38 8.96L9.61 8.78L9.87 8.65L10.14 8.53L10.41 8.45L10.66 8.35L10.92 8.27L11.19 8.19L11.47 8.13L11.75 8.07L12.03 8.03L12.31 8.01L12.60 8.00L12.90 8.01L13.20 8.03L13.51 8.06L13.84 8.12L14.07 8.17L14.30 8.12L14.50 7.99L14.64 7.79L14.68 7.56L14.64 7.33L14.50 7.13L14.30 6.99L13.99 6.79L13.63 6.60L13.25 6.44L12.86 6.32L12.46 6.22L12.04 6.17L11.62 6.15L11.20 6.17L10.78 6.23L10.37 6.31L9.97 6.45L9.57 6.62L9.22 6.85L8.88 7.09L8.56 7.35L8.24 7.61L7.91 7.87L7.60 8.16L7.33 8.47L7.07 8.80L6.83 9.14L6.61 9.51L6.43 9.90L6.27 10.30L6.15 10.71L6.05 11.12L5.98 11.55L5.94 11.98L5.94 12.42L5.98 12.85L6.04 13.28L6.13 13.70L6.25 14.13L6.41 14.54L6.60 14.94L6.82 15.32L7.06 15.68L7.33 16.03L7.63 16.36L7.96 16.67L8.30 16.94L8.66 17.19L9.04 17.41L9.43 17.61L9.85 17.77L10.27 17.90L10.70 18.00L11.13 18.06L11.56 18.10L12.01 18.10L12.45 18.06L12.87 17.99L13.29 17.89L13.70 17.77L14.10 17.61L14.49 17.41L14.86 17.19L15.20 16.95L15.53 16.69L15.87 16.45L16.21 16.19L16.53 15.90L16.83 15.59L17.10 15.25L17.35 14.90L17.58 14.53L17.78 14.13L17.95 13.71L18.08 13.29L18.18 12.86L18.25 12.42L18.29 11.97L18.29 11.51L18.26 11.06L18.19 10.62L18.08 10.18L17.94 9.75L17.77 9.32L17.56 8.91L17.32 8.53L17.06 8.17L16.77 7.82L16.45 7.50L16.06 7.24L15.66 7.03L15.25 6.86L14.83 6.73L14.41 6.62L14.03 6.55L13.68 6.48L13.32 6.55L13.03 6.75L12.83 7.04L12.76 7.40L12.83 7.75L13.03 8.04Z",1],["M13.23 12.45L13.10 12.71L12.89 12.92L12.63 13.06L12.34 13.14L12.05 13.14L11.76 13.08L11.49 12.97L11.25 12.82L11.04 12.62L10.88 12.39L10.77 12.12L10.73 11.84L10.77 11.55L10.90 11.29L11.11 11.08L11.37 10.94L11.66 10.86L11.95 10.86L12.24 10.92L12.51 11.03L12.75 11.18L12.96 11.38L13.12 11.61L13.23 11.88L13.27 12.16Z",0.78],["M12.71 4.30L12.78 4.01L12.83 3.72L12.84 3.44L12.81 3.15L12.79 2.86L12.77 2.58L12.76 2.29L12.73 2.00L12.68 1.72L12.52 1.48L12.28 1.32L12.00 1.27L11.72 1.32L11.48 1.48L11.32 1.72L11.27 2.00L11.24 2.29L11.23 2.58L11.21 2.86L11.19 3.15L11.16 3.44L11.17 3.72L11.22 4.01L11.29 4.30L11.35 4.57L11.50 4.80L11.73 4.95L12.00 5.01L12.27 4.95L12.50 4.80L12.65 4.57Z",0.52],["M17.82 6.93L18.07 6.77L18.29 6.59L18.50 6.39L18.69 6.18L18.88 5.96L19.07 5.75L19.27 5.54L19.46 5.32L19.58 5.14L19.62 4.93L19.58 4.72L19.46 4.54L19.28 4.42L19.07 4.38L18.86 4.42L18.68 4.54L18.46 4.73L18.25 4.93L18.04 5.12L17.82 5.31L17.61 5.50L17.41 5.71L17.23 5.93L17.07 6.18L16.95 6.35L16.91 6.56L16.95 6.76L17.07 6.93L17.24 7.05L17.44 7.09L17.65 7.05Z",0.52],["M19.70 12.66L19.99 12.73L20.27 12.78L20.56 12.78L20.85 12.76L21.14 12.74L21.43 12.72L21.71 12.71L22.00 12.69L22.26 12.63L22.49 12.49L22.63 12.26L22.69 12.00L22.63 11.74L22.49 11.51L22.26 11.37L22.00 11.31L21.71 11.29L21.43 11.28L21.14 11.26L20.85 11.24L20.56 11.22L20.27 11.22L19.99 11.27L19.70 11.34L19.45 11.39L19.23 11.53L19.09 11.75L19.04 12.00L19.09 12.25L19.23 12.47L19.45 12.61Z",0.52],["M16.91 17.98L17.05 18.24L17.22 18.48L17.42 18.69L17.64 18.88L17.86 19.06L18.08 19.25L18.29 19.44L18.51 19.63L18.77 19.80L19.07 19.86L19.37 19.80L19.63 19.63L19.80 19.37L19.86 19.07L19.80 18.77L19.63 18.51L19.44 18.29L19.25 18.08L19.06 17.86L18.88 17.64L18.69 17.42L18.48 17.22L18.24 17.05L17.98 16.91L17.74 16.74L17.44 16.69L17.15 16.74L16.91 16.91L16.74 17.15L16.69 17.44L16.74 17.74Z",0.52],["M11.29 19.70L11.22 19.99L11.17 20.27L11.16 20.56L11.19 20.85L11.21 21.14L11.23 21.43L11.24 21.71L11.27 22.00L11.32 22.28L11.48 22.52L11.72 22.68L12.00 22.73L12.28 22.68L12.52 22.52L12.68 22.28L12.73 22.00L12.76 21.71L12.77 21.43L12.79 21.14L12.81 20.85L12.84 20.56L12.83 20.27L12.78 19.99L12.71 19.70L12.65 19.43L12.50 19.20L12.27 19.05L12.00 18.99L11.73 19.05L11.50 19.20L11.35 19.43Z",0.52],["M6.18 17.07L5.93 17.23L5.71 17.41L5.50 17.61L5.31 17.82L5.12 18.04L4.93 18.25L4.73 18.46L4.54 18.68L4.42 18.86L4.38 19.07L4.42 19.28L4.54 19.46L4.72 19.58L4.93 19.62L5.14 19.58L5.32 19.46L5.54 19.27L5.75 19.07L5.96 18.88L6.18 18.69L6.39 18.50L6.59 18.29L6.77 18.07L6.93 17.82L7.05 17.65L7.09 17.44L7.05 17.24L6.93 17.07L6.76 16.95L6.56 16.91L6.35 16.95Z",0.52],["M4.30 11.34L4.01 11.27L3.72 11.22L3.44 11.22L3.15 11.24L2.86 11.26L2.58 11.28L2.29 11.29L2.00 11.31L1.74 11.37L1.51 11.51L1.37 11.74L1.31 12.00L1.37 12.26L1.51 12.49L1.74 12.63L2.00 12.69L2.29 12.71L2.58 12.72L2.86 12.74L3.15 12.76L3.44 12.78L3.72 12.78L4.01 12.73L4.30 12.66L4.55 12.61L4.77 12.47L4.91 12.25L4.96 12.00L4.91 11.75L4.77 11.53L4.55 11.39Z",0.52],["M7.09 6.02L6.95 5.76L6.78 5.52L6.58 5.31L6.36 5.12L6.14 4.94L5.92 4.75L5.71 4.56L5.49 4.37L5.23 4.20L4.93 4.14L4.63 4.20L4.37 4.37L4.20 4.63L4.14 4.93L4.20 5.23L4.37 5.49L4.56 5.71L4.75 5.92L4.94 6.14L5.12 6.36L5.31 6.58L5.52 6.78L5.76 6.95L6.02 7.09L6.26 7.26L6.56 7.31L6.85 7.26L7.09 7.09L7.26 6.85L7.31 6.56L7.26 6.26Z",0.52]],
 aware:[["M2.36 12.34L2.70 12.17L2.99 11.95L3.26 11.71L3.53 11.47L3.78 11.22L4.04 10.97L4.28 10.72L4.53 10.47L4.77 10.22L5.01 9.96L5.25 9.71L5.49 9.46L5.73 9.22L5.96 8.97L6.20 8.74L6.43 8.51L6.67 8.28L6.91 8.06L7.14 7.85L7.39 7.68L7.67 7.53L7.95 7.38L8.23 7.25L8.52 7.13L8.81 7.02L9.10 6.93L9.40 6.85L9.70 6.78L10.00 6.72L10.30 6.67L10.60 6.63L10.91 6.60L11.22 6.58L11.53 6.57L11.84 6.57L12.16 6.57L12.47 6.59L12.78 6.62L13.08 6.65L13.39 6.70L13.68 6.76L13.98 6.83L14.27 6.90L14.55 7.00L14.84 7.10L15.11 7.21L15.38 7.33L15.65 7.47L15.92 7.61L16.18 7.76L16.43 7.93L16.67 8.10L16.90 8.28L17.14 8.48L17.38 8.69L17.62 8.91L17.85 9.14L18.09 9.38L18.33 9.62L18.57 9.86L18.81 10.11L19.05 10.36L19.30 10.61L19.55 10.86L19.80 11.11L20.06 11.35L20.32 11.59L20.60 11.83L20.88 12.06L21.18 12.27L21.57 12.41L21.66 12.48L21.78 12.51L21.90 12.50L22.01 12.43L22.08 12.34L22.11 12.22L22.10 12.10L22.03 11.99L21.95 11.60L21.79 11.28L21.63 10.97L21.45 10.67L21.27 10.37L21.09 10.07L20.90 9.77L20.71 9.47L20.51 9.17L20.31 8.88L20.10 8.58L19.89 8.29L19.67 8.00L19.44 7.71L19.21 7.42L18.96 7.13L18.70 6.85L18.42 6.57L18.12 6.30L17.80 6.04L17.47 5.80L17.14 5.58L16.80 5.38L16.44 5.19L16.07 5.01L15.70 4.86L15.32 4.72L14.94 4.60L14.55 4.50L14.16 4.41L13.76 4.35L13.37 4.29L12.98 4.26L12.58 4.24L12.19 4.23L11.81 4.24L11.42 4.26L11.03 4.30L10.64 4.35L10.25 4.42L9.86 4.50L9.48 4.61L9.10 4.73L8.73 4.87L8.36 5.02L8.01 5.20L7.66 5.39L7.32 5.59L7.00 5.81L6.68 6.04L6.38 6.29L6.08 6.54L5.78 6.79L5.50 7.05L5.24 7.32L4.98 7.59L4.74 7.87L4.51 8.16L4.29 8.44L4.07 8.73L3.87 9.02L3.66 9.31L3.46 9.61L3.27 9.90L3.08 10.20L2.89 10.50L2.70 10.79L2.52 11.09L2.34 11.39L2.16 11.70L2.04 12.06L1.99 12.13L1.98 12.21L2.00 12.30L2.06 12.36L2.13 12.41L2.21 12.42L2.30 12.40Z",1],["M21.69 12.09L21.37 12.28L21.09 12.50L20.82 12.73L20.55 12.97L20.29 13.22L20.04 13.46L19.78 13.71L19.53 13.96L19.28 14.20L19.03 14.45L18.78 14.69L18.53 14.94L18.28 15.17L18.03 15.41L17.78 15.63L17.52 15.85L17.26 16.06L16.98 16.24L16.70 16.40L16.40 16.56L16.10 16.70L15.80 16.84L15.49 16.96L15.18 17.07L14.87 17.17L14.56 17.26L14.24 17.34L13.92 17.40L13.60 17.45L13.28 17.49L12.96 17.52L12.64 17.54L12.32 17.54L12.00 17.53L11.68 17.51L11.36 17.48L11.05 17.44L10.74 17.38L10.43 17.32L10.12 17.24L9.81 17.16L9.51 17.06L9.21 16.96L8.91 16.84L8.62 16.72L8.32 16.59L8.04 16.45L7.75 16.29L7.47 16.14L7.21 15.98L6.95 15.80L6.69 15.61L6.42 15.41L6.17 15.20L5.91 14.98L5.65 14.76L5.39 14.53L5.13 14.30L4.88 14.06L4.61 13.82L4.35 13.59L4.09 13.35L3.82 13.11L3.55 12.88L3.27 12.64L2.99 12.42L2.69 12.21L2.35 12.05L2.28 12.01L2.20 11.99L2.12 12.01L2.05 12.05L2.01 12.12L1.99 12.20L2.01 12.28L2.05 12.35L2.20 12.69L2.40 12.99L2.61 13.28L2.81 13.56L3.02 13.85L3.23 14.13L3.44 14.42L3.66 14.70L3.88 14.98L4.10 15.27L4.33 15.55L4.56 15.83L4.81 16.10L5.06 16.38L5.32 16.65L5.59 16.91L5.88 17.16L6.18 17.41L6.50 17.64L6.83 17.86L7.16 18.05L7.50 18.24L7.85 18.41L8.20 18.57L8.56 18.71L8.93 18.84L9.30 18.95L9.68 19.05L10.06 19.13L10.45 19.19L10.83 19.24L11.22 19.26L11.61 19.28L12.00 19.27L12.39 19.25L12.77 19.21L13.16 19.15L13.54 19.08L13.91 18.99L14.28 18.89L14.65 18.77L15.01 18.64L15.36 18.50L15.71 18.34L16.04 18.17L16.38 17.99L16.70 17.80L17.02 17.60L17.33 17.38L17.63 17.15L17.92 16.90L18.20 16.67L18.48 16.42L18.75 16.17L19.01 15.91L19.25 15.65L19.50 15.38L19.73 15.11L19.97 14.84L20.20 14.57L20.42 14.29L20.64 14.02L20.87 13.74L21.08 13.46L21.30 13.19L21.52 12.91L21.73 12.63L21.91 12.31L21.94 12.26L21.95 12.20L21.94 12.14L21.91 12.09L21.86 12.06L21.80 12.05L21.74 12.06Z",0.78],["M11.97 8.92L12.29 9.01L12.57 9.13L12.82 9.28L13.05 9.46L13.28 9.59L13.50 9.75L13.70 9.92L13.88 10.11L14.05 10.32L14.19 10.53L14.32 10.76L14.43 11.00L14.52 11.25L14.59 11.50L14.63 11.77L14.65 12.04L14.65 12.31L14.62 12.58L14.57 12.85L14.49 13.12L14.38 13.38L14.24 13.64L14.08 13.88L13.89 14.11L13.66 14.29L13.40 14.42L13.13 14.53L12.85 14.61L12.57 14.67L12.28 14.70L12.00 14.70L11.72 14.67L11.44 14.61L11.18 14.53L10.91 14.43L10.67 14.30L10.43 14.15L10.22 13.98L10.02 13.78L9.84 13.57L9.68 13.35L9.54 13.10L9.42 12.85L9.33 12.59L9.27 12.32L9.23 12.04L9.22 11.76L9.24 11.47L9.28 11.19L9.34 10.92L9.44 10.65L9.57 10.38L9.72 10.13L9.89 9.89L10.07 9.65L10.29 9.44L10.54 9.28L10.81 9.13L11.09 9.00L11.38 8.89L11.69 8.80L12.02 8.73L12.15 8.70L12.25 8.62L12.32 8.51L12.33 8.38L12.30 8.25L12.22 8.15L12.11 8.08L11.98 8.07L11.61 8.03L11.21 8.06L10.82 8.13L10.43 8.24L10.06 8.40L9.71 8.61L9.37 8.84L9.04 9.09L8.75 9.39L8.50 9.72L8.28 10.07L8.09 10.45L7.95 10.85L7.85 11.27L7.80 11.69L7.78 12.11L7.82 12.54L7.89 12.96L8.01 13.38L8.18 13.78L8.39 14.15L8.63 14.51L8.91 14.83L9.22 15.13L9.57 15.40L9.94 15.62L10.33 15.80L10.73 15.94L11.15 16.04L11.57 16.10L12.00 16.10L12.43 16.06L12.84 15.98L13.24 15.86L13.63 15.69L13.99 15.49L14.33 15.25L14.66 15.00L14.99 14.74L15.29 14.44L15.56 14.12L15.79 13.76L15.99 13.38L16.15 12.97L16.27 12.55L16.33 12.12L16.35 11.68L16.33 11.24L16.25 10.80L16.13 10.37L15.96 9.96L15.74 9.57L15.48 9.20L15.19 8.87L14.86 8.57L14.50 8.31L14.11 8.09L13.71 7.92L13.27 7.84L12.84 7.82L12.42 7.83L12.03 7.88L11.83 7.91L11.65 8.01L11.53 8.17L11.48 8.37L11.51 8.57L11.61 8.75L11.77 8.87Z",0.52],["M13.72 12.53L13.54 12.89L13.25 13.19L12.89 13.39L12.48 13.49L12.07 13.49L11.67 13.41L11.29 13.26L10.95 13.04L10.66 12.77L10.43 12.45L10.27 12.07L10.22 11.67L10.28 11.27L10.46 10.91L10.75 10.61L11.11 10.41L11.52 10.31L11.93 10.31L12.33 10.39L12.71 10.54L13.05 10.76L13.34 11.03L13.57 11.35L13.73 11.73L13.78 12.13Z",1]],
 detach:[["M9.41 7.93L9.08 7.71L8.77 7.57L8.45 7.44L8.12 7.31L7.76 7.20L7.38 7.11L6.98 7.05L6.53 7.04L6.08 7.10L5.62 7.24L5.20 7.45L4.83 7.68L4.51 7.90L4.20 8.14L3.88 8.35L3.57 8.59L3.27 8.83L2.98 9.09L2.70 9.36L2.43 9.65L2.16 9.96L1.90 10.30L1.64 10.68L1.40 11.13L1.21 11.69L1.15 12.32L1.26 12.92L1.45 13.41L1.69 13.83L1.94 14.19L2.21 14.52L2.49 14.83L2.77 15.11L3.06 15.38L3.36 15.64L3.68 15.89L4.00 16.12L4.34 16.34L4.69 16.54L5.10 16.74L5.57 16.89L6.07 16.96L6.54 16.96L6.97 16.91L7.38 16.82L7.75 16.72L8.10 16.62L8.44 16.51L8.77 16.40L9.08 16.28L9.41 16.07L9.51 16.04L9.60 15.98L9.65 15.89L9.67 15.79L9.64 15.69L9.58 15.60L9.49 15.55L9.39 15.53L9.01 15.35L8.63 15.31L8.26 15.30L7.90 15.30L7.56 15.30L7.23 15.28L6.93 15.25L6.67 15.19L6.44 15.09L6.25 14.98L6.08 14.85L5.89 14.68L5.66 14.49L5.43 14.29L5.21 14.07L4.99 13.85L4.78 13.63L4.58 13.40L4.39 13.16L4.21 12.93L4.05 12.69L3.92 12.47L3.81 12.27L3.74 12.12L3.68 12.03L3.63 11.96L3.60 11.84L3.63 11.64L3.71 11.40L3.84 11.15L4.00 10.90L4.17 10.65L4.37 10.40L4.57 10.16L4.78 9.92L5.00 9.69L5.23 9.46L5.49 9.27L5.74 9.09L5.98 8.96L6.20 8.89L6.43 8.85L6.67 8.82L6.93 8.80L7.22 8.79L7.55 8.78L7.89 8.77L8.25 8.76L8.63 8.73L9.01 8.66L9.39 8.47L9.49 8.45L9.58 8.40L9.64 8.31L9.67 8.21L9.65 8.11L9.60 8.02L9.51 7.96Z",1],["M14.61 8.46L14.99 8.63L15.37 8.67L15.74 8.68L16.10 8.67L16.44 8.67L16.77 8.69L17.07 8.72L17.34 8.79L17.57 8.88L17.76 9.00L17.93 9.13L18.12 9.30L18.35 9.50L18.57 9.71L18.79 9.93L19.00 10.15L19.20 10.39L19.40 10.62L19.59 10.86L19.76 11.10L19.91 11.33L20.04 11.55L20.14 11.75L20.21 11.90L20.26 11.98L20.32 12.03L20.36 12.15L20.34 12.35L20.26 12.58L20.13 12.83L19.98 13.08L19.81 13.33L19.62 13.59L19.42 13.83L19.21 14.08L18.99 14.31L18.77 14.54L18.52 14.74L18.26 14.91L18.02 15.05L17.80 15.13L17.58 15.17L17.34 15.21L17.07 15.23L16.77 15.24L16.45 15.25L16.11 15.26L15.75 15.27L15.37 15.30L14.99 15.36L14.61 15.54L14.51 15.56L14.43 15.61L14.37 15.69L14.34 15.79L14.36 15.89L14.41 15.97L14.49 16.03L14.59 16.06L14.92 16.27L15.23 16.41L15.55 16.54L15.89 16.66L16.24 16.77L16.62 16.86L17.02 16.93L17.46 16.94L17.92 16.88L18.37 16.74L18.80 16.54L19.16 16.31L19.49 16.09L19.80 15.86L20.12 15.65L20.43 15.42L20.74 15.18L21.03 14.92L21.32 14.65L21.60 14.37L21.87 14.06L22.14 13.72L22.40 13.34L22.64 12.88L22.84 12.32L22.90 11.67L22.79 11.07L22.59 10.57L22.35 10.15L22.09 9.78L21.82 9.45L21.54 9.15L21.25 8.87L20.95 8.60L20.64 8.35L20.33 8.11L20.00 7.88L19.66 7.67L19.30 7.47L18.89 7.28L18.42 7.13L17.93 7.07L17.46 7.07L17.03 7.12L16.63 7.21L16.25 7.30L15.90 7.41L15.56 7.52L15.24 7.62L14.92 7.74L14.59 7.94L14.49 7.97L14.41 8.03L14.36 8.11L14.34 8.21L14.37 8.31L14.43 8.39L14.51 8.44Z",0.78],["M11.23 3.20L11.15 3.58L11.09 3.95L11.08 4.33L11.11 4.70L11.14 5.08L11.16 5.45L11.17 5.83L11.20 6.20L11.26 6.51L11.43 6.77L11.69 6.94L12.00 7.00L12.31 6.94L12.57 6.77L12.74 6.51L12.80 6.20L12.83 5.83L12.84 5.45L12.86 5.08L12.89 4.70L12.92 4.33L12.91 3.95L12.85 3.58L12.77 3.20L12.71 2.90L12.55 2.65L12.30 2.49L12.00 2.43L11.70 2.49L11.45 2.65L11.29 2.90Z",0.52],["M11.23 17.80L11.15 18.18L11.09 18.55L11.08 18.93L11.11 19.30L11.14 19.68L11.16 20.05L11.17 20.43L11.20 20.80L11.26 21.11L11.43 21.37L11.69 21.54L12.00 21.60L12.31 21.54L12.57 21.37L12.74 21.11L12.80 20.80L12.83 20.43L12.84 20.05L12.86 19.68L12.89 19.30L12.92 18.93L12.91 18.55L12.85 18.18L12.77 17.80L12.71 17.50L12.55 17.25L12.30 17.09L12.00 17.03L11.70 17.09L11.45 17.25L11.29 17.50Z",0.52]],
 intent:[["M15.83 11.58L15.89 11.92L15.93 12.23L15.95 12.53L15.95 12.84L15.95 13.14L15.92 13.43L15.86 13.73L15.86 14.01L15.84 14.31L15.81 14.60L15.76 14.88L15.69 15.17L15.62 15.45L15.52 15.73L15.42 16.01L15.30 16.28L15.16 16.55L15.02 16.81L14.86 17.06L14.68 17.31L14.50 17.54L14.29 17.77L14.09 17.99L13.85 18.18L13.59 18.34L13.32 18.48L13.04 18.61L12.77 18.73L12.49 18.82L12.19 18.91L11.91 18.98L11.61 19.03L11.32 19.07L11.03 19.09L10.73 19.10L10.44 19.10L10.15 19.07L9.86 19.05L9.58 18.99L9.29 18.93L9.01 18.86L8.74 18.77L8.46 18.67L8.21 18.56L7.94 18.42L7.69 18.29L7.46 18.14L7.21 17.97L6.98 17.80L6.76 17.61L6.55 17.42L6.36 17.22L6.16 16.99L5.98 16.77L5.81 16.53L5.65 16.29L5.51 16.05L5.38 15.78L5.26 15.52L5.15 15.24L5.06 14.96L4.98 14.69L4.92 14.39L4.86 14.11L4.83 13.82L4.81 13.51L4.81 13.22L4.82 12.91L4.84 12.62L4.89 12.33L4.95 12.03L5.02 11.74L5.12 11.44L5.22 11.16L5.34 10.88L5.48 10.60L5.62 10.34L5.79 10.08L5.97 9.82L6.16 9.59L6.38 9.35L6.59 9.13L6.83 8.93L7.09 8.76L7.36 8.61L7.65 8.47L7.93 8.35L8.22 8.26L8.52 8.16L8.81 8.10L9.12 8.04L9.41 8.00L9.71 7.98L10.02 7.97L10.31 7.98L10.62 8.01L10.91 8.04L11.19 8.10L11.49 8.19L11.77 8.25L12.05 8.32L12.34 8.40L12.61 8.50L12.90 8.60L13.17 8.71L13.44 8.85L13.71 8.98L13.97 9.14L14.24 9.31L14.49 9.48L14.73 9.67L14.97 9.88L15.20 10.10L15.43 10.33L15.65 10.59L15.80 10.75L16.00 10.83L16.21 10.84L16.41 10.76L16.56 10.61L16.65 10.42L16.66 10.20L16.58 10.01L16.43 9.67L16.26 9.33L16.06 8.99L15.84 8.67L15.61 8.35L15.34 8.05L15.08 7.77L14.78 7.49L14.47 7.25L14.14 7.01L13.79 6.80L13.44 6.61L13.07 6.43L12.69 6.29L12.30 6.17L11.90 6.08L11.50 6.05L11.09 6.01L10.68 6.02L10.29 6.03L9.88 6.07L9.49 6.13L9.10 6.20L8.71 6.31L8.33 6.43L7.96 6.57L7.60 6.73L7.25 6.91L6.91 7.11L6.58 7.32L6.26 7.55L5.96 7.79L5.65 8.03L5.35 8.28L5.07 8.54L4.78 8.82L4.53 9.11L4.28 9.42L4.05 9.74L3.85 10.07L3.64 10.42L3.47 10.78L3.31 11.14L3.17 11.52L3.06 11.89L2.96 12.29L2.88 12.69L2.83 13.08L2.80 13.49L2.79 13.89L2.79 14.29L2.83 14.70L2.89 15.10L2.96 15.51L3.06 15.90L3.18 16.29L3.33 16.68L3.49 17.04L3.67 17.42L3.88 17.77L4.10 18.12L4.35 18.45L4.60 18.76L4.88 19.08L5.19 19.36L5.49 19.63L5.82 19.89L6.15 20.12L6.51 20.34L6.88 20.53L7.25 20.70L7.64 20.86L8.02 20.98L8.42 21.10L8.83 21.18L9.23 21.24L9.64 21.28L10.05 21.30L10.46 21.30L10.87 21.26L11.27 21.22L11.67 21.14L12.07 21.04L12.45 20.93L12.84 20.79L13.20 20.63L13.57 20.45L13.91 20.25L14.25 20.04L14.57 19.80L14.88 19.56L15.20 19.32L15.51 19.07L15.80 18.81L16.10 18.52L16.36 18.23L16.62 17.92L16.86 17.59L17.07 17.25L17.27 16.90L17.45 16.54L17.61 16.17L17.75 15.78L17.87 15.40L17.97 14.99L18.04 14.59L18.09 14.19L18.12 13.77L18.06 13.37L18.01 12.96L17.91 12.56L17.81 12.18L17.68 11.79L17.53 11.43L17.37 11.10L17.22 10.82L16.97 10.63L16.67 10.54L16.36 10.57L16.08 10.73L15.89 10.97L15.80 11.27Z",0.78],["M10.36 11.72L10.66 11.85L10.88 12.02L11.06 12.19L11.24 12.33L11.40 12.48L11.55 12.65L11.67 12.82L11.77 13.02L11.85 13.22L11.91 13.43L11.95 13.66L11.96 13.89L11.94 14.12L11.89 14.37L11.80 14.60L11.68 14.83L11.51 15.04L11.28 15.16L11.03 15.24L10.78 15.29L10.52 15.30L10.28 15.28L10.04 15.23L9.81 15.14L9.60 15.03L9.40 14.90L9.22 14.73L9.07 14.55L8.94 14.35L8.84 14.13L8.77 13.90L8.73 13.66L8.72 13.41L8.74 13.17L8.80 12.92L8.89 12.68L9.03 12.46L9.16 12.22L9.36 12.02L9.59 11.87L9.84 11.74L10.11 11.63L10.43 11.53L10.55 11.50L10.65 11.42L10.72 11.30L10.73 11.17L10.70 11.05L10.62 10.95L10.50 10.88L10.37 10.87L9.99 10.83L9.58 10.87L9.17 10.98L8.80 11.18L8.44 11.41L8.08 11.67L7.81 12.02L7.59 12.40L7.42 12.82L7.31 13.26L7.28 13.71L7.31 14.17L7.42 14.62L7.59 15.04L7.83 15.44L8.12 15.80L8.47 16.10L8.86 16.35L9.28 16.54L9.72 16.65L10.17 16.71L10.63 16.68L11.07 16.59L11.48 16.44L11.87 16.22L12.22 15.95L12.57 15.70L12.90 15.39L13.18 15.03L13.40 14.62L13.56 14.18L13.64 13.72L13.65 13.24L13.59 12.77L13.44 12.31L13.23 11.88L12.94 11.48L12.60 11.15L12.21 10.87L11.78 10.66L11.30 10.59L10.84 10.61L10.44 10.68L10.24 10.70L10.06 10.80L9.93 10.96L9.88 11.16L9.90 11.36L10.00 11.54L10.16 11.67Z",0.52],["M21.06 2.66L20.77 2.87L20.48 3.08L20.20 3.29L19.91 3.50L19.62 3.71L19.33 3.92L19.05 4.13L18.77 4.35L18.49 4.57L18.21 4.79L17.94 5.01L17.67 5.23L17.40 5.46L17.13 5.69L16.86 5.92L16.60 6.16L16.34 6.40L16.08 6.64L15.83 6.88L15.57 7.12L15.32 7.37L15.07 7.61L14.81 7.85L14.56 8.09L14.30 8.33L14.05 8.58L13.79 8.82L13.54 9.06L13.29 9.31L13.04 9.56L12.80 9.81L12.55 10.06L12.31 10.32L12.07 10.57L11.87 10.87L11.70 11.21L11.56 11.56L11.43 11.76L11.38 12.00L11.43 12.24L11.56 12.44L11.76 12.57L12.00 12.62L12.24 12.57L12.44 12.44L12.79 12.30L13.13 12.13L13.43 11.93L13.68 11.69L13.94 11.45L14.19 11.20L14.44 10.96L14.69 10.71L14.94 10.46L15.18 10.21L15.42 9.95L15.67 9.70L15.91 9.44L16.15 9.19L16.39 8.93L16.63 8.68L16.88 8.43L17.12 8.17L17.36 7.92L17.60 7.66L17.84 7.40L18.08 7.14L18.31 6.87L18.54 6.60L18.77 6.33L18.99 6.06L19.21 5.79L19.43 5.51L19.65 5.23L19.87 4.95L20.08 4.67L20.29 4.38L20.50 4.09L20.71 3.80L20.92 3.52L21.13 3.23L21.34 2.94L21.38 2.87L21.39 2.80L21.38 2.73L21.34 2.66L21.27 2.62L21.20 2.61L21.13 2.62Z",1],["M15.40 11.81L15.04 11.56L14.68 11.44L14.33 11.35L13.97 11.27L13.61 11.22L13.25 11.18L12.89 11.16L12.54 11.16L12.47 11.14L12.88 11.53L12.86 11.46L12.84 11.11L12.81 10.75L12.77 10.39L12.72 10.03L12.67 9.67L12.59 9.32L12.47 8.96L12.21 8.60L12.19 8.52L12.15 8.45L12.08 8.41L12.00 8.39L11.92 8.41L11.85 8.45L11.81 8.52L11.79 8.60L11.53 8.96L11.41 9.32L11.33 9.67L11.28 10.03L11.23 10.39L11.19 10.75L11.16 11.11L11.14 11.46L11.12 12.12L11.89 12.86L12.54 12.84L12.89 12.84L13.25 12.82L13.61 12.78L13.97 12.73L14.33 12.65L14.68 12.56L15.04 12.44L15.40 12.19L15.47 12.17L15.53 12.13L15.57 12.07L15.59 12.00L15.57 11.93L15.53 11.87L15.47 11.83Z",1]],
 ignore:[["M2.02 9.99L2.16 10.35L2.35 10.65L2.56 10.94L2.76 11.23L2.97 11.51L3.18 11.80L3.40 12.08L3.62 12.36L3.85 12.64L4.08 12.92L4.31 13.19L4.56 13.47L4.81 13.74L5.08 14.00L5.35 14.26L5.64 14.52L5.95 14.77L6.28 15.00L6.60 15.21L6.94 15.41L7.27 15.60L7.62 15.77L7.97 15.93L8.34 16.08L8.70 16.21L9.07 16.33L9.45 16.44L9.84 16.52L10.22 16.60L10.62 16.65L11.01 16.69L11.41 16.71L11.80 16.71L12.20 16.69L12.59 16.65L12.98 16.60L13.37 16.53L13.75 16.45L14.12 16.35L14.49 16.23L14.86 16.11L15.21 15.97L15.56 15.82L15.91 15.65L16.24 15.48L16.57 15.30L16.90 15.11L17.21 14.90L17.52 14.69L17.83 14.45L18.12 14.21L18.41 13.97L18.69 13.73L18.96 13.48L19.22 13.23L19.47 12.97L19.72 12.71L19.96 12.45L20.20 12.18L20.43 11.91L20.66 11.64L20.88 11.37L21.11 11.10L21.33 10.82L21.54 10.55L21.75 10.26L21.93 9.94L21.97 9.88L21.99 9.81L21.97 9.73L21.94 9.67L21.88 9.63L21.81 9.61L21.73 9.63L21.67 9.66L21.33 9.82L21.03 10.02L20.75 10.24L20.47 10.47L20.20 10.70L19.93 10.93L19.67 11.16L19.41 11.40L19.15 11.63L18.89 11.87L18.63 12.10L18.38 12.33L18.12 12.55L17.86 12.77L17.60 12.99L17.34 13.19L17.06 13.36L16.78 13.52L16.49 13.67L16.19 13.81L15.89 13.95L15.59 14.08L15.28 14.19L14.97 14.30L14.66 14.39L14.35 14.47L14.03 14.54L13.72 14.60L13.41 14.65L13.09 14.68L12.78 14.70L12.47 14.71L12.15 14.70L11.85 14.69L11.54 14.66L11.23 14.61L10.93 14.56L10.62 14.50L10.32 14.42L10.02 14.34L9.72 14.25L9.43 14.15L9.13 14.03L8.84 13.92L8.55 13.79L8.26 13.65L7.98 13.51L7.69 13.36L7.42 13.21L7.16 13.05L6.90 12.88L6.64 12.69L6.38 12.50L6.11 12.30L5.85 12.09L5.58 11.88L5.32 11.66L5.05 11.44L4.78 11.22L4.50 11.00L4.23 10.77L3.95 10.55L3.66 10.34L3.37 10.12L3.07 9.92L2.75 9.73L2.38 9.61L2.29 9.56L2.19 9.54L2.09 9.57L2.01 9.62L1.96 9.71L1.94 9.81L1.97 9.91Z",1],["M11.44 16.40L11.06 16.78L11.00 17.16L11.02 17.53L11.10 17.91L11.19 18.29L11.31 18.67L11.44 19.04L11.61 19.42L11.81 19.80L11.83 19.87L11.87 19.93L11.93 19.97L12.00 19.99L12.07 19.97L12.13 19.93L12.17 19.87L12.19 19.80L12.39 19.42L12.56 19.04L12.69 18.67L12.81 18.29L12.90 17.91L12.98 17.53L13.00 17.16L12.94 16.78L12.56 16.40L12.52 16.18L12.40 16.00L12.22 15.88L12.00 15.84L11.78 15.88L11.60 16.00L11.48 16.18Z",0.78],["M6.18 13.96L5.72 14.11L5.50 14.40L5.34 14.72L5.22 15.06L5.11 15.41L5.02 15.77L4.94 16.14L4.89 16.52L4.86 16.92L4.84 16.98L4.85 17.04L4.87 17.10L4.92 17.14L4.98 17.16L5.04 17.15L5.10 17.13L5.14 17.08L5.47 16.86L5.77 16.61L6.04 16.36L6.31 16.10L6.55 15.82L6.79 15.55L6.98 15.25L7.12 14.91L7.02 14.44L7.08 14.26L7.06 14.07L6.98 13.91L6.84 13.78L6.66 13.72L6.47 13.74L6.31 13.82Z",0.52],["M16.87 14.50L16.70 15.01L16.82 15.36L17.02 15.65L17.27 15.92L17.53 16.19L17.82 16.44L18.12 16.67L18.45 16.90L18.82 17.10L18.88 17.16L18.95 17.20L19.03 17.20L19.10 17.18L19.16 17.12L19.20 17.05L19.20 16.97L19.18 16.90L19.19 16.48L19.16 16.08L19.11 15.70L19.04 15.32L18.95 14.96L18.85 14.61L18.69 14.29L18.46 14.01L17.93 13.90L17.77 13.72L17.56 13.62L17.32 13.60L17.10 13.67L16.92 13.83L16.82 14.04L16.80 14.28Z",0.52]],
 attach:[["M8.63 7.48L8.30 7.41L7.99 7.32L7.67 7.22L7.34 7.11L6.99 7.01L6.61 6.92L6.21 6.85L5.78 6.86L5.32 6.91L4.84 7.05L4.39 7.27L4.00 7.54L3.66 7.81L3.34 8.06L3.03 8.30L2.73 8.56L2.45 8.83L2.18 9.11L1.91 9.41L1.66 9.73L1.42 10.06L1.19 10.42L0.97 10.82L0.78 11.27L0.64 11.80L0.60 12.38L0.68 12.92L0.83 13.39L1.01 13.81L1.22 14.19L1.45 14.56L1.70 14.90L1.97 15.22L2.25 15.53L2.54 15.82L2.86 16.10L3.20 16.37L3.57 16.61L3.99 16.84L4.47 17.01L4.97 17.11L5.43 17.14L5.87 17.14L6.28 17.12L6.67 17.08L7.05 17.04L7.42 16.98L7.78 16.93L8.13 16.88L8.47 16.84L8.80 16.81L9.11 16.79L9.41 16.80L9.71 16.82L10.02 16.85L10.35 16.88L10.69 16.93L11.04 16.97L11.40 17.01L11.79 17.03L12.19 17.04L12.62 17.01L13.08 16.92L13.54 16.74L13.97 16.46L14.34 16.15L14.69 15.86L14.98 15.55L15.24 15.23L15.46 14.89L15.66 14.53L15.84 14.17L15.99 13.80L16.13 13.41L16.24 13.01L16.33 12.59L16.39 12.15L16.40 11.69L16.36 11.25L16.28 10.83L16.18 10.42L16.05 10.03L15.90 9.64L15.73 9.27L15.53 8.89L15.30 8.53L15.04 8.17L14.73 7.83L14.36 7.51L13.91 7.23L13.40 7.05L12.92 6.95L12.48 6.91L12.06 6.88L11.66 6.91L11.27 6.95L10.89 7.01L10.53 7.08L10.17 7.15L9.81 7.23L9.46 7.31L9.12 7.39L8.79 7.46L8.45 7.52L8.08 7.61L7.69 7.74L7.32 7.90L7.00 8.06L6.68 8.18L6.53 8.26L6.42 8.39L6.37 8.55L6.38 8.72L6.46 8.87L6.59 8.98L6.75 9.03L6.92 9.02L7.28 8.95L7.62 8.88L7.93 8.86L8.24 8.87L8.57 8.89L8.93 8.90L9.30 8.89L9.66 8.88L10.01 8.87L10.36 8.86L10.70 8.86L11.04 8.87L11.36 8.88L11.68 8.90L11.99 8.94L12.27 8.95L12.53 9.00L12.73 9.08L12.88 9.16L13.00 9.27L13.17 9.42L13.33 9.60L13.50 9.80L13.65 10.03L13.80 10.27L13.93 10.53L14.05 10.79L14.16 11.06L14.25 11.34L14.32 11.60L14.37 11.86L14.41 12.11L14.41 12.37L14.39 12.65L14.35 12.93L14.28 13.22L14.19 13.51L14.09 13.79L13.97 14.07L13.84 14.34L13.69 14.59L13.54 14.83L13.39 15.04L13.20 15.16L12.99 15.17L12.77 15.16L12.53 15.14L12.25 15.11L11.95 15.08L11.63 15.03L11.30 14.98L10.95 14.92L10.59 14.87L10.22 14.83L9.82 14.81L9.42 14.80L9.01 14.83L8.63 14.86L8.25 14.90L7.89 14.94L7.54 14.98L7.20 15.01L6.87 15.03L6.54 15.04L6.23 15.04L5.94 15.01L5.67 14.97L5.44 14.90L5.25 14.81L5.09 14.70L4.91 14.56L4.70 14.40L4.50 14.21L4.30 14.02L4.10 13.80L3.91 13.58L3.73 13.36L3.57 13.13L3.42 12.89L3.29 12.66L3.18 12.44L3.10 12.25L3.04 12.10L2.98 11.97L2.96 11.80L2.98 11.59L3.05 11.34L3.16 11.09L3.29 10.82L3.45 10.56L3.63 10.31L3.81 10.06L4.01 9.82L4.22 9.58L4.43 9.36L4.67 9.17L4.91 9.04L5.14 8.97L5.35 8.96L5.57 8.97L5.81 8.99L6.09 9.01L6.39 9.00L6.71 9.00L7.06 9.00L7.42 9.00L7.80 8.99L8.19 8.96L8.57 8.92L8.85 8.88L9.09 8.73L9.26 8.50L9.32 8.23L9.28 7.95L9.13 7.71L8.90 7.54Z",1],["M13.59 16.03L13.94 16.21L14.27 16.31L14.61 16.40L14.95 16.49L15.29 16.58L15.64 16.66L16.00 16.72L16.37 16.78L16.75 16.82L17.15 16.84L17.55 16.82L17.97 16.77L18.38 16.67L18.79 16.51L19.17 16.32L19.51 16.12L19.84 15.91L20.15 15.68L20.46 15.45L20.77 15.23L21.07 15.00L21.37 14.75L21.65 14.48L21.93 14.21L22.20 13.91L22.47 13.60L22.73 13.25L22.97 12.84L23.18 12.35L23.30 11.78L23.27 11.22L23.15 10.71L22.97 10.27L22.76 9.88L22.52 9.51L22.27 9.17L22.00 8.86L21.71 8.56L21.41 8.28L21.09 8.02L20.75 7.77L20.38 7.55L19.98 7.35L19.52 7.19L19.04 7.10L18.59 7.08L18.16 7.10L17.76 7.15L17.38 7.21L17.01 7.29L16.65 7.37L16.29 7.45L15.95 7.54L15.61 7.63L15.27 7.72L14.94 7.81L14.59 7.98L14.51 8.00L14.44 8.05L14.39 8.12L14.38 8.21L14.40 8.29L14.45 8.36L14.52 8.41L14.61 8.42L14.97 8.57L15.35 8.61L15.71 8.63L16.08 8.64L16.44 8.64L16.79 8.64L17.14 8.65L17.47 8.67L17.80 8.70L18.10 8.74L18.38 8.81L18.63 8.91L18.83 9.02L19.02 9.16L19.22 9.32L19.43 9.51L19.64 9.71L19.85 9.92L20.05 10.15L20.24 10.37L20.42 10.61L20.59 10.84L20.73 11.07L20.86 11.30L20.96 11.51L21.04 11.68L21.11 11.82L21.16 11.95L21.16 12.14L21.10 12.37L20.99 12.63L20.85 12.89L20.68 13.15L20.48 13.40L20.28 13.65L20.06 13.90L19.83 14.13L19.59 14.35L19.33 14.55L19.06 14.73L18.79 14.90L18.52 15.04L18.25 15.15L17.99 15.22L17.71 15.27L17.42 15.30L17.12 15.32L16.80 15.33L16.47 15.33L16.14 15.33L15.79 15.32L15.44 15.32L15.08 15.32L14.72 15.33L14.35 15.35L13.97 15.41L13.61 15.57L13.52 15.58L13.44 15.63L13.39 15.71L13.37 15.79L13.38 15.88L13.43 15.96L13.51 16.01Z",0.78],["M14.61 8.02L14.27 7.83L13.94 7.72L13.61 7.61L13.27 7.50L12.93 7.41L12.56 7.32L12.19 7.25L11.78 7.21L11.36 7.22L10.91 7.31L10.46 7.51L10.08 7.81L9.70 8.07L9.38 8.36L9.12 8.68L8.88 9.01L8.68 9.36L8.50 9.71L8.35 10.08L8.22 10.46L8.11 10.84L8.03 11.24L7.97 11.66L7.95 12.12L8.01 12.59L8.13 13.03L8.31 13.43L8.51 13.78L8.73 14.10L8.96 14.40L9.19 14.68L9.42 14.95L9.65 15.21L9.89 15.47L10.21 15.69L10.26 15.75L10.33 15.79L10.41 15.81L10.49 15.79L10.55 15.74L10.59 15.67L10.61 15.59L10.59 15.51L10.60 15.10L10.50 14.73L10.38 14.38L10.24 14.05L10.11 13.72L9.98 13.41L9.87 13.11L9.78 12.82L9.71 12.55L9.67 12.31L9.65 12.07L9.67 11.82L9.71 11.54L9.78 11.25L9.86 10.96L9.95 10.66L10.06 10.37L10.17 10.08L10.29 9.80L10.42 9.53L10.56 9.27L10.70 9.02L10.84 8.81L11.06 8.72L11.27 8.68L11.51 8.65L11.79 8.63L12.10 8.62L12.42 8.61L12.76 8.61L13.12 8.62L13.48 8.61L13.85 8.59L14.22 8.54L14.59 8.38L14.66 8.37L14.72 8.33L14.76 8.28L14.78 8.21L14.77 8.14L14.73 8.08L14.68 8.04Z",0.52]],
 averse:[["M11.97 11.80L12.30 11.88L12.58 11.99L12.85 12.13L13.11 12.28L13.34 12.46L13.58 12.59L13.81 12.74L14.02 12.91L14.22 13.09L14.41 13.28L14.59 13.49L14.75 13.71L14.89 13.93L15.01 14.17L15.12 14.41L15.22 14.67L15.29 14.93L15.35 15.19L15.39 15.46L15.41 15.74L15.41 16.01L15.39 16.29L15.35 16.57L15.28 16.85L15.20 17.12L15.10 17.39L14.97 17.65L14.82 17.90L14.65 18.14L14.46 18.37L14.24 18.58L13.98 18.73L13.71 18.86L13.43 18.97L13.15 19.05L12.87 19.12L12.58 19.16L12.29 19.18L12.00 19.18L11.72 19.15L11.43 19.11L11.15 19.04L10.88 18.95L10.62 18.84L10.37 18.71L10.12 18.57L9.89 18.40L9.67 18.22L9.47 18.03L9.28 17.82L9.11 17.59L8.96 17.36L8.82 17.11L8.71 16.85L8.61 16.58L8.54 16.31L8.48 16.03L8.45 15.74L8.44 15.46L8.45 15.17L8.48 14.88L8.54 14.60L8.62 14.31L8.72 14.04L8.83 13.77L8.97 13.51L9.14 13.27L9.32 13.03L9.50 12.78L9.72 12.56L9.97 12.38L10.23 12.22L10.50 12.07L10.78 11.94L11.07 11.83L11.37 11.73L11.68 11.66L12.02 11.59L12.17 11.56L12.29 11.46L12.37 11.33L12.39 11.18L12.36 11.03L12.26 10.91L12.13 10.83L11.98 10.81L11.61 10.78L11.22 10.79L10.82 10.83L10.44 10.92L10.06 11.04L9.69 11.20L9.34 11.39L9.00 11.61L8.67 11.84L8.34 12.08L8.05 12.37L7.79 12.69L7.55 13.03L7.34 13.39L7.16 13.77L7.01 14.16L6.90 14.56L6.82 14.97L6.77 15.39L6.76 15.81L6.79 16.23L6.85 16.65L6.94 17.06L7.07 17.47L7.23 17.86L7.42 18.24L7.65 18.61L7.90 18.95L8.19 19.26L8.50 19.56L8.83 19.82L9.18 20.06L9.55 20.27L9.93 20.45L10.33 20.59L10.74 20.70L11.16 20.78L11.58 20.82L12.00 20.82L12.42 20.79L12.83 20.72L13.24 20.62L13.63 20.49L14.01 20.32L14.38 20.13L14.72 19.90L15.05 19.65L15.37 19.41L15.69 19.15L15.99 18.86L16.27 18.55L16.52 18.21L16.75 17.85L16.94 17.47L17.10 17.08L17.23 16.67L17.32 16.25L17.38 15.82L17.40 15.38L17.38 14.95L17.32 14.51L17.23 14.09L17.10 13.67L16.93 13.26L16.73 12.87L16.49 12.49L16.23 12.15L15.93 11.82L15.61 11.53L15.26 11.26L14.89 11.03L14.51 10.82L14.11 10.66L13.68 10.58L13.25 10.53L12.83 10.52L12.41 10.55L12.03 10.60L11.79 10.63L11.59 10.75L11.45 10.94L11.40 11.17L11.43 11.41L11.55 11.61L11.74 11.75Z",0.78],["M13.38 16.10L13.23 16.39L13.00 16.63L12.71 16.79L12.39 16.87L12.05 16.87L11.73 16.81L11.43 16.69L11.16 16.52L10.93 16.30L10.74 16.04L10.62 15.74L10.57 15.42L10.62 15.10L10.77 14.81L11.00 14.57L11.29 14.41L11.61 14.33L11.95 14.33L12.27 14.39L12.57 14.51L12.84 14.68L13.07 14.90L13.26 15.16L13.38 15.46L13.43 15.78Z",0.52],["M3.45 20.60L3.48 20.25L3.51 19.90L3.53 19.54L3.54 19.18L3.55 18.82L3.55 18.47L3.55 18.11L3.54 17.76L3.53 17.41L3.53 17.06L3.52 16.71L3.51 16.36L3.51 16.01L3.51 15.67L3.51 15.33L3.51 14.99L3.53 14.65L3.55 14.32L3.57 13.98L3.61 13.66L3.65 13.34L3.70 13.03L3.77 12.72L3.84 12.42L3.94 12.13L4.04 11.84L4.16 11.57L4.30 11.29L4.47 11.02L4.64 10.75L4.83 10.48L5.03 10.22L5.24 9.96L5.45 9.70L5.67 9.46L5.89 9.21L6.12 8.96L6.36 8.72L6.59 8.49L6.84 8.26L7.09 8.03L7.33 7.81L7.59 7.59L7.85 7.38L8.12 7.18L8.39 6.99L8.67 6.82L8.95 6.64L9.23 6.48L9.53 6.33L9.81 6.19L10.10 6.07L10.39 5.95L10.69 5.87L10.97 5.79L11.26 5.74L11.53 5.71L11.79 5.72L12.03 5.74L12.26 5.80L12.51 5.87L12.75 5.95L13.01 6.05L13.27 6.17L13.53 6.29L13.80 6.43L14.07 6.58L14.33 6.74L14.59 6.91L14.84 7.09L15.11 7.28L15.36 7.48L15.61 7.68L15.86 7.88L16.10 8.10L16.34 8.32L16.58 8.54L16.82 8.77L17.04 8.99L17.26 9.23L17.49 9.47L17.70 9.71L17.92 9.96L18.12 10.20L18.32 10.45L18.51 10.70L18.69 10.96L18.87 11.21L19.03 11.46L19.18 11.69L19.30 11.93L19.41 12.16L19.51 12.40L19.59 12.66L19.66 12.92L19.72 13.20L19.77 13.48L19.80 13.78L19.83 14.09L19.84 14.40L19.84 14.72L19.84 15.04L19.82 15.37L19.81 15.70L19.78 16.04L19.76 16.39L19.74 16.73L19.73 17.09L19.72 17.44L19.73 17.81L19.74 18.17L19.77 18.54L19.80 18.91L19.85 19.29L19.91 19.66L19.98 20.01L20.05 20.33L20.23 20.59L20.50 20.76L20.81 20.82L21.13 20.75L21.39 20.57L21.56 20.30L21.62 19.99L21.68 19.64L21.74 19.31L21.81 18.99L21.87 18.66L21.94 18.33L22.01 17.99L22.08 17.66L22.14 17.32L22.20 16.97L22.25 16.62L22.29 16.27L22.32 15.91L22.36 15.54L22.39 15.17L22.41 14.80L22.43 14.42L22.44 14.03L22.43 13.63L22.42 13.23L22.38 12.82L22.32 12.41L22.24 11.98L22.14 11.57L22.00 11.14L21.83 10.74L21.64 10.34L21.42 9.98L21.21 9.64L20.98 9.32L20.75 9.01L20.51 8.71L20.27 8.41L20.01 8.13L19.77 7.85L19.50 7.57L19.24 7.31L18.97 7.04L18.69 6.78L18.42 6.53L18.13 6.28L17.85 6.05L17.56 5.80L17.25 5.58L16.95 5.35L16.63 5.13L16.32 4.93L15.99 4.72L15.65 4.52L15.31 4.33L14.95 4.15L14.59 3.98L14.21 3.83L13.82 3.70L13.41 3.59L12.97 3.51L12.53 3.47L12.06 3.47L11.60 3.53L11.17 3.62L10.75 3.75L10.37 3.89L10.00 4.05L9.64 4.22L9.30 4.41L8.96 4.60L8.64 4.81L8.33 5.01L8.02 5.23L7.72 5.45L7.43 5.68L7.15 5.91L6.86 6.14L6.57 6.38L6.30 6.61L6.02 6.86L5.76 7.11L5.49 7.36L5.23 7.62L4.98 7.89L4.74 8.16L4.50 8.43L4.26 8.72L4.03 9.01L3.81 9.30L3.59 9.60L3.38 9.91L3.18 10.23L2.99 10.56L2.81 10.91L2.64 11.28L2.51 11.65L2.39 12.03L2.32 12.41L2.25 12.79L2.21 13.17L2.19 13.55L2.18 13.92L2.19 14.29L2.21 14.66L2.23 15.02L2.27 15.39L2.31 15.74L2.36 16.10L2.41 16.45L2.46 16.80L2.51 17.15L2.57 17.50L2.63 17.84L2.68 18.19L2.73 18.53L2.78 18.87L2.83 19.22L2.87 19.56L2.90 19.90L2.93 20.25L2.95 20.60L2.96 20.69L3.02 20.78L3.10 20.83L3.20 20.85L3.29 20.84L3.38 20.78L3.43 20.70Z",1],["M18.24 17.54L18.26 18.00L18.39 18.36L18.55 18.71L18.72 19.04L18.91 19.35L19.11 19.66L19.32 19.95L19.55 20.23L19.79 20.51L20.59 21.02L21.47 20.43L21.74 20.10L21.95 19.80L22.16 19.50L22.36 19.20L22.55 18.89L22.74 18.58L22.91 18.26L23.07 17.92L23.13 17.50L23.16 17.44L23.16 17.38L23.14 17.32L23.10 17.27L23.04 17.24L22.98 17.24L22.92 17.26L22.87 17.30L22.48 17.45L22.19 17.68L21.92 17.93L21.66 18.19L21.40 18.45L21.16 18.72L20.91 18.99L20.67 19.26L20.50 19.50L20.92 19.29L21.26 19.25L21.02 18.97L20.78 18.70L20.52 18.45L20.25 18.20L19.97 17.97L19.67 17.74L19.35 17.54L19.01 17.35L18.56 17.26L18.50 17.21L18.42 17.19L18.33 17.20L18.26 17.24L18.21 17.30L18.19 17.38L18.20 17.47Z",1]],
 flow:[["M2.71 6.93L3.06 6.81L3.37 6.64L3.67 6.47L3.97 6.32L4.28 6.18L4.58 6.07L4.88 5.99L5.17 5.95L5.44 5.95L5.70 5.99L5.93 6.07L6.15 6.16L6.37 6.29L6.60 6.43L6.83 6.59L7.07 6.77L7.31 6.96L7.56 7.17L7.81 7.38L8.07 7.61L8.35 7.84L8.63 8.07L8.93 8.30L9.24 8.53L9.58 8.75L9.95 8.96L10.35 9.14L10.79 9.29L11.26 9.38L11.75 9.41L12.24 9.36L12.71 9.25L13.14 9.08L13.53 8.88L13.89 8.66L14.22 8.43L14.53 8.20L14.83 7.96L15.11 7.73L15.39 7.50L15.66 7.27L15.93 7.05L16.19 6.83L16.46 6.64L16.73 6.46L17.00 6.30L17.27 6.16L17.54 6.06L17.80 5.99L18.06 5.96L18.30 5.97L18.55 5.99L18.81 6.05L19.07 6.12L19.34 6.22L19.63 6.34L19.92 6.48L20.22 6.63L20.52 6.78L20.85 6.93L21.23 7.01L21.33 7.06L21.43 7.06L21.53 7.03L21.61 6.97L21.66 6.87L21.66 6.77L21.63 6.67L21.57 6.59L21.40 6.23L21.17 5.94L20.91 5.67L20.63 5.41L20.33 5.17L20.00 4.94L19.63 4.75L19.23 4.59L18.80 4.48L18.35 4.44L17.89 4.47L17.45 4.57L17.04 4.72L16.66 4.90L16.31 5.10L15.98 5.31L15.67 5.53L15.37 5.75L15.08 5.97L14.79 6.18L14.51 6.39L14.24 6.60L13.96 6.80L13.68 6.97L13.40 7.13L13.13 7.26L12.85 7.36L12.59 7.41L12.34 7.43L12.11 7.41L11.89 7.37L11.69 7.30L11.48 7.21L11.26 7.10L11.03 6.97L10.80 6.82L10.55 6.65L10.29 6.46L10.03 6.26L9.76 6.06L9.48 5.85L9.19 5.63L8.88 5.42L8.56 5.20L8.22 5.00L7.86 4.80L7.47 4.63L7.05 4.49L6.59 4.40L6.12 4.37L5.65 4.41L5.21 4.52L4.79 4.68L4.42 4.88L4.08 5.10L3.77 5.33L3.47 5.58L3.20 5.83L2.94 6.09L2.69 6.35L2.49 6.67L2.45 6.72L2.43 6.78L2.44 6.85L2.47 6.91L2.52 6.95L2.58 6.97L2.65 6.96Z",1],["M2.71 12.14L3.06 12.01L3.37 11.84L3.67 11.67L3.97 11.51L4.27 11.37L4.57 11.26L4.87 11.17L5.16 11.12L5.43 11.11L5.69 11.14L5.94 11.21L6.17 11.30L6.40 11.42L6.63 11.56L6.87 11.72L7.12 11.89L7.36 12.09L7.61 12.30L7.86 12.51L8.12 12.74L8.39 12.97L8.67 13.21L8.96 13.45L9.27 13.68L9.60 13.91L9.97 14.12L10.36 14.32L10.79 14.48L11.26 14.58L11.75 14.62L12.24 14.58L12.72 14.48L13.15 14.32L13.55 14.12L13.91 13.90L14.25 13.68L14.56 13.44L14.86 13.21L15.14 12.97L15.43 12.75L15.70 12.52L15.96 12.30L16.23 12.08L16.49 11.88L16.76 11.70L17.03 11.54L17.29 11.41L17.56 11.31L17.82 11.24L18.06 11.20L18.30 11.20L18.55 11.22L18.80 11.27L19.06 11.34L19.34 11.43L19.63 11.54L19.92 11.68L20.22 11.82L20.53 11.97L20.86 12.12L21.24 12.20L21.33 12.24L21.43 12.25L21.52 12.22L21.60 12.16L21.64 12.07L21.65 11.97L21.62 11.88L21.56 11.80L21.39 11.44L21.16 11.15L20.90 10.88L20.63 10.62L20.33 10.37L20.00 10.14L19.64 9.93L19.24 9.77L18.80 9.65L18.35 9.61L17.88 9.63L17.44 9.73L17.02 9.87L16.64 10.05L16.28 10.25L15.95 10.46L15.63 10.68L15.33 10.90L15.04 11.12L14.75 11.33L14.47 11.55L14.20 11.76L13.92 11.95L13.65 12.13L13.38 12.29L13.10 12.42L12.84 12.52L12.58 12.58L12.33 12.61L12.11 12.60L11.89 12.56L11.69 12.50L11.48 12.42L11.25 12.32L11.02 12.20L10.77 12.05L10.52 11.89L10.25 11.71L9.98 11.52L9.71 11.32L9.42 11.11L9.13 10.90L8.83 10.69L8.51 10.47L8.17 10.27L7.82 10.08L7.43 9.90L7.02 9.76L6.58 9.66L6.12 9.63L5.65 9.66L5.21 9.76L4.80 9.91L4.43 10.10L4.09 10.31L3.77 10.54L3.48 10.78L3.20 11.03L2.94 11.28L2.69 11.55L2.49 11.86L2.45 11.91L2.42 11.98L2.43 12.05L2.46 12.11L2.51 12.15L2.58 12.18L2.65 12.17Z",0.78],["M2.70 17.33L3.05 17.20L3.36 17.03L3.66 16.86L3.96 16.70L4.26 16.56L4.57 16.45L4.87 16.36L5.16 16.32L5.44 16.32L5.70 16.36L5.94 16.43L6.16 16.53L6.38 16.66L6.61 16.80L6.84 16.97L7.08 17.15L7.32 17.35L7.56 17.56L7.81 17.78L8.07 18.01L8.33 18.25L8.61 18.49L8.91 18.72L9.22 18.96L9.56 19.18L9.93 19.40L10.33 19.59L10.77 19.74L11.25 19.84L11.75 19.86L12.25 19.82L12.72 19.70L13.16 19.53L13.55 19.32L13.91 19.10L14.24 18.87L14.55 18.63L14.84 18.39L15.12 18.15L15.40 17.92L15.67 17.69L15.93 17.46L16.20 17.24L16.46 17.04L16.73 16.86L17.00 16.69L17.27 16.55L17.54 16.45L17.80 16.38L18.05 16.34L18.31 16.34L18.56 16.37L18.82 16.42L19.08 16.49L19.36 16.59L19.64 16.72L19.93 16.85L20.23 17.01L20.54 17.16L20.86 17.31L21.24 17.40L21.33 17.44L21.43 17.45L21.52 17.42L21.60 17.36L21.64 17.27L21.65 17.17L21.62 17.08L21.56 17.00L21.39 16.65L21.15 16.36L20.89 16.10L20.62 15.84L20.31 15.60L19.98 15.37L19.62 15.18L19.22 15.02L18.79 14.91L18.35 14.87L17.89 14.89L17.45 14.99L17.04 15.13L16.67 15.30L16.31 15.50L15.98 15.71L15.67 15.92L15.36 16.14L15.07 16.36L14.78 16.57L14.50 16.78L14.22 16.98L13.94 17.17L13.66 17.35L13.38 17.50L13.11 17.62L12.83 17.72L12.57 17.77L12.33 17.78L12.11 17.76L11.90 17.71L11.70 17.64L11.50 17.56L11.28 17.45L11.06 17.33L10.82 17.18L10.57 17.02L10.31 16.84L10.04 16.65L9.77 16.44L9.48 16.24L9.19 16.03L8.88 15.82L8.56 15.61L8.21 15.41L7.85 15.22L7.46 15.06L7.04 14.92L6.59 14.83L6.12 14.80L5.65 14.85L5.21 14.95L4.80 15.11L4.43 15.31L4.09 15.52L3.78 15.75L3.49 15.99L3.21 16.24L2.95 16.50L2.70 16.76L2.50 17.07L2.46 17.12L2.44 17.18L2.44 17.25L2.47 17.30L2.52 17.34L2.58 17.36L2.65 17.36Z",0.52]],
 shadow:[["M2.21 10.67L2.29 11.08L2.45 11.41L2.62 11.72L2.81 12.03L3.67 12.46L4.38 11.71L4.53 11.36L4.66 11.03L4.78 10.70L4.91 10.37L5.03 10.04L5.14 9.71L5.25 9.37L5.36 9.04L5.46 8.70L5.57 8.36L5.66 8.03L5.11 8.24L3.98 8.29L4.14 8.55L4.32 8.85L4.50 9.15L4.68 9.45L4.91 9.82L6.35 10.16L7.02 9.37L7.13 9.04L7.24 8.70L7.34 8.37L7.45 8.03L7.56 7.69L7.66 7.36L7.76 7.02L7.85 6.70L7.03 6.98L6.47 6.76L6.62 7.08L6.77 7.40L6.93 7.72L7.09 8.04L7.26 8.35L7.43 8.66L7.62 8.97L7.83 9.27L8.15 9.52L8.21 9.61L8.29 9.67L8.39 9.70L8.49 9.68L8.58 9.63L8.64 9.55L8.66 9.45L8.65 9.35L8.73 8.94L8.70 8.58L8.65 8.22L8.59 7.87L8.52 7.52L8.44 7.18L8.36 6.83L8.27 6.49L8.18 6.15L7.39 5.27L6.33 6.11L6.18 6.45L6.04 6.78L5.91 7.10L5.78 7.43L5.64 7.76L5.51 8.08L5.38 8.41L5.25 8.74L5.69 8.61L6.79 8.54L6.66 8.30L6.49 7.99L6.31 7.68L6.14 7.38L5.94 7.03L4.47 6.61L3.73 7.50L3.65 7.84L3.56 8.19L3.48 8.53L3.41 8.87L3.34 9.22L3.27 9.56L3.20 9.91L3.14 10.26L3.08 10.61L3.03 10.96L2.99 11.29L3.50 11.14L3.89 11.05L3.60 10.84L3.30 10.63L2.99 10.44L2.59 10.33L2.51 10.27L2.41 10.24L2.31 10.26L2.23 10.31L2.17 10.39L2.14 10.49L2.16 10.59Z",1],["M9.36 7.45L9.22 7.86L9.21 8.23L9.22 8.60L9.24 8.96L9.27 9.33L9.30 9.68L9.34 10.04L9.39 10.40L9.45 10.75L9.51 11.10L9.58 11.45L9.66 11.87L10.81 12.79L11.68 12.08L11.93 11.82L12.17 11.56L12.36 11.31L11.50 11.54L11.02 11.16L11.12 11.51L11.22 11.85L11.32 12.19L11.43 12.53L11.53 12.87L11.64 13.21L11.75 13.55L11.86 13.89L11.98 14.23L12.10 14.57L12.22 14.90L12.46 15.54L13.65 15.46L13.99 15.09L14.17 14.78L14.33 14.46L14.49 14.13L14.56 13.73L14.59 13.66L14.60 13.58L14.57 13.51L14.52 13.45L14.45 13.42L14.37 13.41L14.30 13.44L14.24 13.49L13.88 13.66L13.60 13.90L13.34 14.14L13.08 14.40L12.99 14.59L13.86 14.52L13.93 14.47L13.87 14.11L13.81 13.76L13.75 13.41L13.69 13.06L13.62 12.71L13.55 12.36L13.48 12.01L13.41 11.66L13.33 11.31L13.26 10.96L13.18 10.61L12.52 9.55L11.22 10.15L10.93 10.43L10.69 10.69L10.46 10.96L10.85 10.78L11.77 11.16L11.67 10.89L11.55 10.55L11.43 10.22L11.30 9.88L11.16 9.55L11.02 9.22L10.87 8.89L10.71 8.56L10.54 8.24L10.36 7.92L10.16 7.61L9.84 7.32L9.80 7.23L9.73 7.17L9.63 7.14L9.53 7.15L9.45 7.19L9.38 7.26L9.35 7.36Z",0.78],["M15.79 17.65L16.10 17.40L16.32 17.10L16.52 16.81L16.72 16.50L16.91 16.20L17.10 15.89L17.29 15.58L17.04 15.61L16.07 15.63L16.16 15.90L16.27 16.24L16.40 16.58L16.52 16.91L16.65 17.25L16.78 17.58L17.21 18.31L18.89 17.77L19.12 17.29L19.23 16.95L19.33 16.61L19.43 16.27L19.54 15.93L19.63 15.58L19.73 15.24L19.83 14.90L19.92 14.55L20.00 14.23L19.25 14.58L18.56 14.58L18.79 14.85L19.02 15.13L19.25 15.40L19.76 15.90L21.13 15.40L21.37 14.87L21.44 14.51L21.50 14.16L21.57 13.81L21.63 13.46L21.69 13.10L21.75 12.75L21.80 12.39L21.84 12.04L21.88 11.68L21.91 11.32L21.92 10.95L21.83 10.56L21.83 10.47L21.80 10.38L21.74 10.31L21.66 10.27L21.57 10.27L21.48 10.30L21.41 10.36L21.37 10.44L21.11 10.74L20.94 11.07L20.79 11.40L20.65 11.73L20.52 12.07L20.39 12.40L20.27 12.74L20.15 13.08L20.04 13.42L19.92 13.76L19.81 14.10L19.71 14.44L19.77 14.60L20.84 14.20L20.91 14.13L20.71 13.84L20.51 13.55L20.30 13.25L19.18 12.68L18.21 13.63L18.08 13.99L17.96 14.33L17.85 14.67L17.74 15.01L17.63 15.35L17.53 15.69L17.42 16.03L17.32 16.37L17.22 16.72L17.24 16.93L18.68 16.58L18.82 16.66L18.66 16.34L18.49 16.03L18.32 15.71L18.15 15.40L17.98 15.08L17.77 14.70L16.51 14.31L15.97 14.99L15.86 15.33L15.75 15.67L15.65 16.02L15.56 16.37L15.47 16.72L15.40 17.08L15.41 17.48L15.39 17.56L15.40 17.64L15.45 17.71L15.51 17.76L15.59 17.78L15.68 17.76L15.75 17.72Z",1],["M3.00 19.74L3.35 19.85L3.71 19.90L4.06 19.94L4.41 19.98L4.76 20.01L5.12 20.04L5.47 20.06L5.82 20.09L6.18 20.11L6.53 20.13L6.88 20.14L7.24 20.16L7.59 20.17L7.94 20.19L8.29 20.20L8.65 20.21L9.00 20.21L9.35 20.22L9.71 20.22L10.06 20.23L10.41 20.23L10.76 20.23L11.12 20.23L11.47 20.22L11.82 20.22L12.18 20.22L12.53 20.21L12.88 20.21L13.24 20.20L13.59 20.20L13.94 20.19L14.29 20.18L14.65 20.18L15.00 20.17L15.35 20.16L15.71 20.15L16.06 20.14L16.41 20.13L16.76 20.12L17.12 20.11L17.47 20.09L17.82 20.08L18.18 20.06L18.53 20.04L18.88 20.02L19.24 20.00L19.59 19.97L19.94 19.94L20.29 19.90L20.65 19.85L21.00 19.74L21.06 19.73L21.10 19.70L21.13 19.66L21.14 19.60L21.13 19.54L21.10 19.50L21.06 19.47L21.00 19.46L20.65 19.35L20.29 19.30L19.94 19.26L19.59 19.23L19.24 19.20L18.88 19.18L18.53 19.16L18.18 19.14L17.82 19.12L17.47 19.11L17.12 19.09L16.76 19.08L16.41 19.07L16.06 19.06L15.71 19.05L15.35 19.04L15.00 19.03L14.65 19.02L14.29 19.02L13.94 19.01L13.59 19.00L13.24 19.00L12.88 18.99L12.53 18.99L12.18 18.98L11.82 18.98L11.47 18.98L11.12 18.97L10.76 18.97L10.41 18.97L10.06 18.97L9.71 18.98L9.35 18.98L9.00 18.99L8.65 18.99L8.29 19.00L7.94 19.01L7.59 19.03L7.24 19.04L6.88 19.06L6.53 19.07L6.18 19.09L5.82 19.11L5.47 19.14L5.12 19.16L4.76 19.19L4.41 19.22L4.06 19.26L3.71 19.30L3.35 19.35L3.00 19.46L2.95 19.47L2.90 19.50L2.87 19.55L2.86 19.60L2.87 19.65L2.90 19.70L2.95 19.73Z",0.52]],
 halo:[["M20.93 9.37L20.72 9.65L20.58 9.88L20.42 10.11L20.24 10.32L20.02 10.51L19.77 10.70L19.49 10.85L19.20 10.97L18.90 11.08L18.59 11.18L18.28 11.28L17.96 11.36L17.64 11.44L17.32 11.51L16.99 11.58L16.67 11.64L16.34 11.69L16.01 11.74L15.68 11.79L15.35 11.83L15.02 11.87L14.68 11.90L14.35 11.93L14.02 11.96L13.68 11.98L13.35 12.00L13.01 12.01L12.67 12.02L12.33 12.03L12.00 12.03L11.67 12.03L11.33 12.02L10.99 12.01L10.65 11.99L10.32 11.97L9.98 11.95L9.65 11.92L9.32 11.88L8.99 11.85L8.66 11.80L8.33 11.75L8.00 11.69L7.67 11.63L7.35 11.56L7.03 11.49L6.72 11.40L6.40 11.32L6.10 11.22L5.79 11.12L5.50 11.01L5.20 10.89L4.92 10.77L4.66 10.63L4.40 10.49L4.15 10.33L3.92 10.18L3.72 10.02L3.52 9.84L3.34 9.64L3.10 9.37L3.06 9.25L2.98 9.17L2.88 9.11L2.77 9.10L2.65 9.14L2.57 9.22L2.51 9.32L2.50 9.43L2.34 9.86L2.39 10.34L2.54 10.78L2.76 11.18L3.03 11.53L3.33 11.84L3.63 12.11L3.97 12.37L4.31 12.59L4.65 12.79L5.00 12.97L5.35 13.13L5.71 13.28L6.07 13.42L6.44 13.55L6.80 13.66L7.17 13.76L7.54 13.85L7.90 13.94L8.28 14.01L8.64 14.08L9.02 14.14L9.39 14.20L9.76 14.24L10.13 14.28L10.51 14.31L10.88 14.33L11.25 14.35L11.62 14.36L12.00 14.37L12.38 14.36L12.75 14.35L13.12 14.33L13.49 14.31L13.87 14.27L14.24 14.23L14.61 14.18L14.98 14.12L15.35 14.06L15.72 13.98L16.09 13.90L16.45 13.80L16.82 13.70L17.18 13.58L17.54 13.45L17.89 13.31L18.24 13.16L18.59 12.99L18.93 12.81L19.27 12.61L19.59 12.40L19.91 12.16L20.22 11.90L20.50 11.62L20.80 11.35L21.08 11.05L21.33 10.69L21.51 10.29L21.60 9.85L21.47 9.43L21.46 9.33L21.41 9.23L21.33 9.16L21.23 9.13L21.13 9.14L21.03 9.19L20.96 9.27Z",1],["M3.01 9.19L3.21 8.91L3.37 8.66L3.56 8.43L3.78 8.21L4.03 8.00L4.30 7.82L4.59 7.68L4.89 7.54L5.19 7.41L5.50 7.30L5.82 7.19L6.14 7.09L6.46 7.01L6.79 6.92L7.12 6.85L7.45 6.78L7.78 6.73L8.11 6.67L8.45 6.62L8.79 6.58L9.12 6.55L9.46 6.51L9.80 6.49L10.14 6.47L10.47 6.45L10.81 6.45L11.15 6.44L11.49 6.44L11.83 6.44L12.17 6.45L12.51 6.47L12.85 6.48L13.18 6.51L13.52 6.53L13.85 6.56L14.19 6.59L14.52 6.63L14.86 6.68L15.19 6.72L15.52 6.78L15.85 6.83L16.18 6.89L16.51 6.96L16.83 7.03L17.16 7.10L17.48 7.19L17.79 7.28L18.10 7.38L18.42 7.48L18.72 7.59L19.01 7.72L19.30 7.85L19.58 7.99L19.85 8.15L20.10 8.32L20.34 8.51L20.55 8.71L20.75 8.93L20.98 9.19L21.01 9.26L21.08 9.32L21.15 9.34L21.23 9.33L21.31 9.30L21.36 9.24L21.38 9.16L21.38 9.08L21.42 8.67L21.30 8.26L21.10 7.88L20.86 7.55L20.60 7.25L20.31 6.98L19.99 6.73L19.67 6.52L19.35 6.31L19.01 6.13L18.67 5.96L18.32 5.81L17.98 5.67L17.62 5.54L17.27 5.43L16.91 5.32L16.55 5.23L16.19 5.14L15.83 5.07L15.47 5.00L15.11 4.94L14.74 4.89L14.38 4.85L14.01 4.81L13.65 4.79L13.28 4.77L12.91 4.75L12.55 4.75L12.18 4.75L11.82 4.76L11.45 4.78L11.09 4.80L10.72 4.83L10.36 4.86L10.00 4.91L9.63 4.95L9.27 5.01L8.91 5.07L8.55 5.14L8.20 5.22L7.84 5.30L7.48 5.39L7.13 5.49L6.78 5.60L6.43 5.72L6.08 5.85L5.74 5.99L5.40 6.15L5.07 6.31L4.74 6.49L4.42 6.69L4.11 6.91L3.82 7.15L3.53 7.40L3.25 7.67L2.99 7.96L2.78 8.30L2.62 8.68L2.64 9.08L2.63 9.16L2.66 9.23L2.70 9.28L2.77 9.32L2.85 9.32L2.92 9.30L2.97 9.25Z",0.78],["M8.35 18.79L8.63 19.13L8.93 19.34L9.23 19.52L9.55 19.70L9.88 19.85L10.22 19.99L10.59 20.10L10.97 20.18L11.37 20.23L11.79 20.24L12.21 20.21L12.61 20.14L13.00 20.05L13.37 19.94L13.73 19.82L14.08 19.68L14.41 19.54L14.73 19.40L15.05 19.24L15.36 19.07L15.64 18.77L15.71 18.74L15.75 18.69L15.78 18.63L15.77 18.56L15.74 18.49L15.69 18.45L15.63 18.42L15.56 18.43L15.16 18.30L14.79 18.31L14.43 18.35L14.07 18.40L13.73 18.46L13.39 18.51L13.07 18.55L12.75 18.58L12.44 18.59L12.15 18.58L11.86 18.55L11.57 18.50L11.28 18.45L10.97 18.39L10.65 18.34L10.32 18.29L9.97 18.25L9.61 18.22L9.24 18.21L8.86 18.24L8.45 18.41L8.37 18.40L8.30 18.43L8.24 18.48L8.21 18.55L8.20 18.63L8.23 18.70L8.28 18.76Z",0.52]],
 awareness:[["M2.42 17.23L2.78 17.33L3.14 17.42L3.50 17.50L3.86 17.55L4.22 17.57L4.57 17.57L4.93 17.57L5.29 17.57L5.64 17.57L6.00 17.57L6.35 17.56L6.71 17.55L7.06 17.54L7.42 17.53L7.77 17.51L8.13 17.49L8.48 17.47L8.83 17.45L9.18 17.43L9.54 17.41L9.89 17.38L10.24 17.36L10.60 17.34L10.95 17.32L11.30 17.30L11.65 17.29L12.00 17.27L12.36 17.25L12.71 17.23L13.06 17.21L13.41 17.19L13.77 17.18L14.12 17.16L14.47 17.14L14.83 17.13L15.18 17.11L15.54 17.10L15.89 17.08L16.25 17.07L16.60 17.05L16.96 17.03L17.32 17.02L17.67 17.00L18.03 16.98L18.38 16.96L18.74 16.94L19.10 16.92L19.45 16.89L19.81 16.87L20.17 16.84L20.52 16.81L20.88 16.78L21.24 16.75L21.60 16.71L21.68 16.70L21.75 16.65L21.80 16.59L21.81 16.50L21.80 16.42L21.75 16.35L21.69 16.30L21.60 16.29L21.25 16.24L20.90 16.19L20.54 16.14L20.19 16.09L19.83 16.04L19.48 16.00L19.12 15.95L18.77 15.91L18.42 15.87L18.06 15.83L17.71 15.79L17.35 15.75L17.00 15.71L16.64 15.68L16.28 15.64L15.93 15.61L15.57 15.58L15.22 15.55L14.86 15.52L14.50 15.49L14.14 15.46L13.79 15.44L13.43 15.41L13.07 15.39L12.71 15.37L12.35 15.35L11.99 15.33L11.63 15.32L11.28 15.31L10.92 15.30L10.56 15.30L10.20 15.29L9.84 15.29L9.48 15.28L9.12 15.28L8.76 15.27L8.41 15.27L8.05 15.28L7.69 15.29L7.33 15.30L6.98 15.31L6.62 15.33L6.27 15.35L5.91 15.37L5.56 15.39L5.20 15.42L4.85 15.45L4.49 15.48L4.14 15.50L3.78 15.55L3.43 15.63L3.08 15.73L2.73 15.85L2.38 15.97L2.14 16.03L1.94 16.17L1.81 16.38L1.77 16.62L1.83 16.86L1.97 17.06L2.18 17.19Z",1],["M6.56 16.43L6.67 16.10L6.79 15.80L6.91 15.52L7.01 15.25L7.08 14.95L7.16 14.67L7.25 14.40L7.37 14.12L7.48 13.85L7.62 13.59L7.78 13.33L7.93 13.08L8.12 12.84L8.31 12.60L8.51 12.37L8.73 12.16L8.99 12.00L9.25 11.85L9.53 11.71L9.81 11.59L10.09 11.50L10.38 11.40L10.67 11.32L10.96 11.27L11.26 11.22L11.55 11.20L11.84 11.19L12.16 11.19L12.45 11.21L12.73 11.26L13.04 11.31L13.32 11.38L13.60 11.48L13.88 11.58L14.15 11.70L14.40 11.84L14.66 11.99L14.90 12.15L15.13 12.33L15.36 12.53L15.56 12.73L15.76 12.95L15.95 13.18L16.11 13.41L16.27 13.66L16.41 13.91L16.53 14.16L16.66 14.43L16.83 14.68L16.99 14.93L17.14 15.21L17.30 15.48L17.44 15.77L17.57 16.09L17.69 16.42L17.73 16.62L17.85 16.78L18.02 16.88L18.22 16.91L18.42 16.87L18.58 16.75L18.68 16.58L18.71 16.38L18.80 16.01L18.87 15.62L18.92 15.20L18.92 14.79L18.90 14.38L18.85 13.95L18.75 13.54L18.59 13.17L18.38 12.79L18.15 12.44L17.91 12.11L17.65 11.78L17.37 11.47L17.07 11.18L16.76 10.91L16.43 10.66L16.09 10.42L15.73 10.20L15.38 10.01L15.00 9.83L14.61 9.67L14.23 9.54L13.83 9.43L13.42 9.34L13.03 9.28L12.62 9.23L12.20 9.22L11.80 9.22L11.39 9.25L10.97 9.31L10.58 9.38L10.18 9.49L9.79 9.62L9.42 9.76L9.04 9.93L8.69 10.13L8.35 10.33L8.01 10.57L7.70 10.83L7.38 11.06L7.05 11.31L6.76 11.59L6.47 11.88L6.20 12.19L5.96 12.51L5.72 12.85L5.51 13.22L5.34 13.58L5.17 13.96L5.03 14.36L4.92 14.75L4.87 15.17L4.90 15.59L4.96 15.99L5.04 16.37L5.09 16.66L5.24 16.91L5.48 17.09L5.77 17.16L6.06 17.11L6.31 16.96L6.49 16.72Z",0.78],["M11.23 4.00L11.15 4.33L11.09 4.65L11.08 4.97L11.11 5.30L11.14 5.62L11.16 5.95L11.17 6.27L11.20 6.60L11.26 6.91L11.43 7.17L11.69 7.34L12.00 7.40L12.31 7.34L12.57 7.17L12.74 6.91L12.80 6.60L12.83 6.27L12.84 5.95L12.86 5.62L12.89 5.30L12.92 4.97L12.91 4.65L12.85 4.33L12.77 4.00L12.71 3.70L12.55 3.45L12.30 3.29L12.00 3.23L11.70 3.29L11.45 3.45L11.29 3.70Z",0.52],["M4.78 7.75L4.90 8.02L5.04 8.27L5.22 8.49L5.43 8.68L5.64 8.87L5.85 9.07L6.04 9.28L6.25 9.47L6.52 9.67L6.85 9.76L7.18 9.72L7.47 9.55L7.67 9.28L7.76 8.95L7.72 8.62L7.55 8.33L7.38 8.10L7.20 7.88L7.03 7.65L6.87 7.42L6.70 7.18L6.51 6.98L6.28 6.80L6.02 6.65L5.77 6.45L5.45 6.37L5.13 6.41L4.85 6.58L4.65 6.83L4.57 7.15L4.61 7.47Z",0.52],["M18.15 6.80L17.91 6.97L17.70 7.16L17.50 7.37L17.33 7.59L17.16 7.82L16.98 8.04L16.80 8.26L16.63 8.49L16.51 8.70L16.48 8.94L16.54 9.17L16.69 9.37L16.90 9.49L17.14 9.52L17.37 9.46L17.57 9.31L17.77 9.11L17.97 8.91L18.16 8.71L18.37 8.51L18.57 8.31L18.75 8.09L18.91 7.85L19.05 7.60L19.17 7.40L19.20 7.16L19.14 6.94L19.00 6.75L18.80 6.63L18.56 6.60L18.34 6.66Z",0.52]],
 will:[["M12.29 20.60L12.36 20.24L12.43 19.89L12.50 19.53L12.57 19.18L12.64 18.82L12.70 18.47L12.77 18.11L12.83 17.76L12.89 17.40L12.94 17.04L12.99 16.69L13.04 16.33L13.09 15.98L13.13 15.62L13.17 15.27L13.21 14.91L13.24 14.56L13.27 14.20L13.29 13.84L13.31 13.49L13.33 13.13L13.35 12.78L13.36 12.42L13.37 12.07L13.37 11.71L13.37 11.36L13.39 11.00L13.40 10.64L13.41 10.29L13.43 9.93L13.44 9.58L13.45 9.22L13.46 8.87L13.46 8.51L13.47 8.16L13.47 7.80L13.47 7.44L13.46 7.09L13.46 6.73L13.45 6.38L13.44 6.02L13.38 5.67L13.27 5.31L13.11 4.96L12.92 4.60L12.85 4.25L12.65 3.95L12.35 3.75L12.00 3.68L11.65 3.75L11.35 3.95L11.15 4.25L11.08 4.60L10.89 4.96L10.73 5.31L10.62 5.67L10.56 6.02L10.55 6.38L10.54 6.73L10.54 7.09L10.53 7.44L10.53 7.80L10.53 8.16L10.54 8.51L10.54 8.87L10.55 9.22L10.56 9.58L10.57 9.93L10.59 10.29L10.60 10.64L10.61 11.00L10.63 11.36L10.63 11.71L10.63 12.07L10.64 12.42L10.65 12.78L10.67 13.13L10.69 13.49L10.71 13.84L10.73 14.20L10.76 14.56L10.79 14.91L10.83 15.27L10.87 15.62L10.91 15.98L10.96 16.33L11.01 16.69L11.06 17.04L11.11 17.40L11.17 17.76L11.23 18.11L11.30 18.47L11.36 18.82L11.43 19.18L11.50 19.53L11.57 19.89L11.64 20.24L11.71 20.60L11.74 20.71L11.80 20.80L11.89 20.86L12.00 20.89L12.11 20.86L12.20 20.80L12.26 20.71Z",1],["M7.94 8.92L8.31 8.77L8.61 8.54L8.89 8.29L9.16 8.04L9.41 7.77L9.65 7.51L9.89 7.24L10.11 6.97L10.34 6.70L10.55 6.43L10.76 6.17L10.96 5.92L11.17 5.67L11.35 5.44L11.53 5.23L11.75 5.12L11.93 5.12L12.00 5.20L12.01 5.29L12.10 5.37L12.26 5.48L12.45 5.64L12.65 5.83L12.87 6.06L13.08 6.30L13.30 6.54L13.52 6.80L13.74 7.07L13.97 7.33L14.20 7.60L14.45 7.87L14.70 8.14L14.97 8.39L15.26 8.64L15.57 8.86L16.00 8.97L16.08 9.04L16.18 9.07L16.28 9.05L16.37 9.00L16.44 8.92L16.47 8.82L16.45 8.72L16.40 8.63L16.37 8.20L16.24 7.87L16.10 7.55L15.96 7.24L15.80 6.93L15.64 6.61L15.48 6.30L15.30 5.98L15.12 5.67L14.93 5.35L14.72 5.03L14.50 4.72L14.26 4.40L13.98 4.08L13.64 3.76L13.22 3.47L12.68 3.24L12.00 3.20L11.37 3.41L10.92 3.71L10.56 4.02L10.22 4.28L9.92 4.56L9.67 4.86L9.44 5.16L9.22 5.46L9.02 5.77L8.84 6.08L8.66 6.39L8.50 6.71L8.34 7.02L8.18 7.34L8.03 7.66L7.89 7.97L7.75 8.30L7.66 8.68L7.62 8.74L7.61 8.81L7.63 8.89L7.68 8.94L7.74 8.98L7.81 8.99L7.89 8.97Z",0.78],["M5.41 21.63L5.77 21.79L6.13 21.93L6.49 22.01L6.84 22.03L7.20 22.05L7.56 22.06L7.91 22.07L8.27 22.08L8.63 22.08L8.98 22.07L9.34 22.06L9.70 22.04L10.05 22.01L10.41 21.98L10.77 21.95L11.12 21.93L11.48 21.91L11.84 21.88L12.19 21.85L12.55 21.81L12.91 21.78L13.26 21.74L13.62 21.70L13.97 21.67L14.33 21.63L14.69 21.59L15.04 21.55L15.40 21.50L15.76 21.46L16.11 21.41L16.47 21.36L16.82 21.31L17.18 21.26L17.54 21.20L17.89 21.14L18.25 21.08L18.60 21.01L18.68 20.99L18.75 20.95L18.80 20.88L18.81 20.80L18.79 20.72L18.75 20.65L18.68 20.60L18.60 20.59L18.24 20.53L17.88 20.48L17.52 20.43L17.17 20.39L16.81 20.34L16.45 20.30L16.09 20.26L15.74 20.23L15.38 20.19L15.02 20.16L14.66 20.13L14.31 20.10L13.95 20.07L13.59 20.05L13.24 20.02L12.88 19.99L12.52 19.97L12.16 19.95L11.81 19.93L11.45 19.91L11.09 19.90L10.74 19.88L10.38 19.86L10.02 19.85L9.66 19.83L9.31 19.83L8.95 19.82L8.59 19.83L8.24 19.84L7.88 19.85L7.52 19.87L7.17 19.90L6.81 19.92L6.45 19.96L6.10 20.05L5.74 20.20L5.39 20.37L5.15 20.42L4.95 20.56L4.81 20.77L4.77 21.01L4.82 21.25L4.96 21.45L5.17 21.59Z",0.52]]};
function railArt(k){
 var a=RAIL_ART[k]; if(!a)return '';
 return a.map(function(l){return '<path d="'+l[0]+'" fill="currentColor" stroke="none"'+(l[1]<1?' fill-opacity="'+l[1]+'"':'')+'/>';}).join('');}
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
 var r=a.getBoundingClientRect(), x=Math.max(0,Math.min(innerWidth-44,r.right-22)), y=Math.max(0,Math.min(innerHeight-44,r.top-22));
 /* held inside a corner of the window it lay over the middle of the control
    itself, which on a phone is the profile button, so the person who pressed
    their profile got the mark. It goes to the other corner of the control. */
 if(x<r.left+r.width/2&&y+44>r.top+r.height/2)x=Math.max(0,Math.min(x,r.left-22));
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
  if(hover&&e.tagName==='BUTTON'){ if(s)e.title=VOICE_SAY[s];
   else if(e.classList.contains('mute'))e.title=unpackOf('voice could not play');  /* the mark keeps its meaning */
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
function frRow(o){
 var tag=o.q?'button':o.host?'button':'div';
 var lit=o.lit?' lit':'';
 var at=o.q?' type="button" class="kb fr-r'+lit+'" data-q="'+o.q+'"'+(o.fk?' data-fk="'+o.fk+'"':'')
  :o.host?' type="button" class="fr-r'+lit+'" data-host="'+o.host+'"':' class="fr-r'+lit+'" tabindex="0"';
 return '<'+tag+at+' style="--c:'+o.c+';--w:'+(+o.w||0).toFixed(1)+'%"'
  +(o.tip?' data-tip-k="'+esc(o.nm)+'" data-tip="'+esc(o.tip)+'"':'')
  +' aria-label="'+esc(o.nm+', '+(o.v==='\u2013'?'not read':o.v))+'">'
  +'<span class="fr-i" aria-hidden="true">'+o.ic+'</span><span class="fr-n">'+esc(o.nm)+'</span>'
  +'<span class="fr-b" aria-hidden="true"><i></i></span><span class="fr-v">'+esc(o.v)+'</span></'+tag+'>';}
function frPair(k,host){
 var o=RB_SPECS[k]; if(!o)return '';
 /* the pole a pair leans to is set in the ink, as the approved Field sets CQ, Positive and
    Feminine; rbPairSide is the one the pair bar lights, so the two never disagree */
 var sd=rbPairSide(o);
 return [o.L,o.R].map(function(P){
  var v=o.read?Math.max(0,Math.min(100,+P.v||0)):0, rv=o.read&&Math.round(v)>0?rbVal(P,P.v):'\u2013';
  return frRow({nm:P.nm,ic:rbIcon(P.ic),c:P.c,w:o.read?v:0,v:rv,q:P.q||(k==='lean'?'lean':''),fk:P.fk,host:P.q||k==='lean'?'':host,
   lit:!!o.read&&(P===o.L?sd<0:sd>0),
   tip:(rbSay(P.nm)+(P.note?' '+P.note:'')).trim()});}).join('');}
function frOrbs(id){
 var h=document.getElementById(id); if(!h)return '';
 return [].map.call(h.querySelectorAll('.rb-orb'),function(b){
  var off=b.classList.contains('off'), v=b.getAttribute('data-v')||'\u2013';
  return frRow({nm:(b.querySelector('.fb-nm')||{}).textContent||'',ic:(b.querySelector('.fb-gl')||{}).innerHTML||'',
   c:b.style.getPropertyValue('--c')||'var(--ink)',w:off?0:+b.getAttribute('data-w')||0,v:off||!/[1-9]/.test(v)?'\u2013':v,
   q:b.getAttribute('data-q')||'',fk:b.getAttribute('data-fk')||'',tip:b.getAttribute('data-tip')||''});}).join('');}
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
  +'<div class="fr-s fr-fl">'+(fl?'<button type="button" class="kb fr-r fr-flr" data-q="'+(fl.getAttribute('data-q')||'flow')+'"'
    +(fl.getAttribute('data-fk')?' data-fk="'+fl.getAttribute('data-fk')+'"':'')
    +(fl.getAttribute('data-tip')?' data-tip-k="Flow" data-tip="'+esc(fl.getAttribute('data-tip'))+'"':'')
    +' aria-label="'+esc('Flow, '+(/[1-9]/.test(fv)?fv:'not read'))+'"><span class="fr-i" aria-hidden="true">'+rbIcon('flow')+'</span>'
    +'<span class="fr-n">Flow</span><span class="fr-v">'+esc(/[0-9]/.test(fv)&&!(r&&r.unread)?fv:'\u2013')+'</span></button>':'')
  +'<div class="fr-sws">'+sw+'</div></div>';}
