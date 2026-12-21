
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
 impaired:chainRing(12,12,NV5R)+'M4.8 12h4.8',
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
function seatCol(b){
 var P = PAL_LIGHT;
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
 flow:[["M2.71 6.93L3.06 6.81L3.37 6.64L3.67 6.47L3.97 6.32L4.28 6.18L4.58 6.07L4.88 5.99L5.17 5.95L5.44 5.95L5.70 5.99L5.93 6.07L6.15 6.16L6.37 6.29L6.60 6.43L6.83 6.59L7.07 6.77L7.31 6.96L7.56 7.17L7.81 7.38L8.07 7.61L8.35 7.84L8.63 8.07L8.93 8.30L9.24 8.53L9.58 8.75L9.95 8.96L10.35 9.14L10.79 9.29L11.26 9.38L11.75 9.41L12.24 9.36L12.71 9.25L13.14 9.08L13.53 8.88L13.89 8.66L14.22 8.43L14.53 8.20L14.83 7.96L15.11 7.73L15.39 7.50L15.66 7.27L15.93 7.05L16.19 6.83L16.46 6.64L16.73 6.46L17.00 6.30L17.27 6.16L17.54 6.06L17.80 5.99L18.06 5.96L18.30 5.97L18.55 5.99L18.81 6.05L19.07 6.12L19.34 6.22L19.63 6.34L19.92 6.48L20.22 6.63L20.52 6.78L20.85 6.93L21.23 7.01L21.33 7.06L21.43 7.06L21.53 7.03L21.61 6.97L21.66 6.87L21.66 6.77L21.63 6.67L21.57 6.59L21.40 6.23L21.17 5.94L20.91 5.67L20.63 5.41L20.33 5.17L20.00 4.94L19.63 4.75L19.23 4.59L18.80 4.48L18.35 4.44L17.89 4.47L17.45 4.57L17.04 4.72L16.66 4.90L16.31 5.10L15.98 5.31L15.67 5.53L15.37 5.75L15.08 5.97L14.79 6.18L14.51 6.39L14.24 6.60L13.96 6.80L13.68 6.97L13.40 7.13L13.13 7.26L12.85 7.36L12.59 7.41L12.34 7.43L12.11 7.41L11.89 7.37L11.69 7.30L11.48 7.21L11.26 7.10L11.03 6.97L10.80 6.82L10.55 6.65L10.29 6.46L10.03 6.26L9.76 6.06L9.48 5.85L9.19 5.63L8.88 5.42L8.56 5.20L8.22 5.00L7.86 4.80L7.47 4.63L7.05 4.49L6.59 4.40L6.12 4.37L5.65 4.41L5.21 4.52L4.79 4.68L4.42 4.88L4.08 5.10L3.77 5.33L3.47 5.58L3.20 5.83L2.94 6.09L2.69 6.35L2.49 6.67L2.45 6.72L2.43 6.78L2.44 6.85L2.47 6.91L2.52 6.95L2.58 6.97L2.65 6.96Z",1],["M2.71 12.14L3.06 12.01L3.37 11.84L3.67 11.67L3.97 11.51L4.27 11.37L4.57 11.26L4.87 11.17L5.16 11.12L5.43 11.11L5.69 11.14L5.94 11.21L6.17 11.30L6.40 11.42L6.63 11.56L6.87 11.72L7.12 11.89L7.36 12.09L7.61 12.30L7.86 12.51L8.12 12.74L8.39 12.97L8.67 13.21L8.96 13.45L9.27 13.68L9.60 13.91L9.97 14.12L10.36 14.32L10.79 14.48L11.26 14.58L11.75 14.62L12.24 14.58L12.72 14.48L13.15 14.32L13.55 14.12L13.91 13.90L14.25 13.68L14.56 13.44L14.86 13.21L15.14 12.97L15.43 12.75L15.70 12.52L15.96 12.30L16.23 12.08L16.49 11.88L16.76 11.70L17.03 11.54L17.29 11.41L17.56 11.31L17.82 11.24L18.06 11.20L18.30 11.20L18.55 11.22L18.80 11.27L19.06 11.34L19.34 11.43L19.63 11.54L19.92 11.68L20.22 11.82L20.53 11.97L20.86 12.12L21.24 12.20L21.33 12.24L21.43 12.25L21.52 12.22L21.60 12.16L21.64 12.07L21.65 11.97L21.62 11.88L21.56 11.80L21.39 11.44L21.16 11.15L20.90 10.88L20.63 10.62L20.33 10.37L20.00 10.14L19.64 9.93L19.24 9.77L18.80 9.65L18.35 9.61L17.88 9.63L17.44 9.73L17.02 9.87L16.64 10.05L16.28 10.25L15.95 10.46L15.63 10.68L15.33 10.90L15.04 11.12L14.75 11.33L14.47 11.55L14.20 11.76L13.92 11.95L13.65 12.13L13.38 12.29L13.10 12.42L12.84 12.52L12.58 12.58L12.33 12.61L12.11 12.60L11.89 12.56L11.69 12.50L11.48 12.42L11.25 12.32L11.02 12.20L10.77 12.05L10.52 11.89L10.25 11.71L9.98 11.52L9.71 11.32L9.42 11.11L9.13 10.90L8.83 10.69L8.51 10.47L8.17 10.27L7.82 10.08L7.43 9.90L7.02 9.76L6.58 9.66L6.12 9.63L5.65 9.66L5.21 9.76L4.80 9.91L4.43 10.10L4.09 10.31L3.77 10.54L3.48 10.78L3.20 11.03L2.94 11.28L2.69 11.55L2.49 11.86L2.45 11.91L2.42 11.98L2.43 12.05L2.46 12.11L2.51 12.15L2.58 12.18L2.65 12.17Z",0.78],["M2.70 17.33L3.05 17.20L3.36 17.03L3.66 16.86L3.96 16.70L4.26 16.56L4.57 16.45L4.87 16.36L5.16 16.32L5.44 16.32L5.70 16.36L5.94 16.43L6.16 16.53L6.38 16.66L6.61 16.80L6.84 16.97L7.08 17.15L7.32 17.35L7.56 17.56L7.81 17.78L8.07 18.01L8.33 18.25L8.61 18.49L8.91 18.72L9.22 18.96L9.56 19.18L9.93 19.40L10.33 19.59L10.77 19.74L11.25 19.84L11.75 19.86L12.25 19.82L12.72 19.70L13.16 19.53L13.55 19.32L13.91 19.10L14.24 18.87L14.55 18.63L14.84 18.39L15.12 18.15L15.40 17.92L15.67 17.69L15.93 17.46L16.20 17.24L16.46 17.04L16.73 16.86L17.00 16.69L17.27 16.55L17.54 16.45L17.80 16.38L18.05 16.34L18.31 16.34L18.56 16.37L18.82 16.42L19.08 16.49L19.36 16.59L19.64 16.72L19.93 16.85L20.23 17.01L20.54 17.16L20.86 17.31L21.24 17.40L21.33 17.44L21.43 17.45L21.52 17.42L21.60 17.36L21.64 17.27L21.65 17.17L21.62 17.08L21.56 17.00L21.39 16.65L21.15 16.36L20.89 16.10L20.62 15.84L20.31 15.60L19.98 15.37L19.62 15.18L19.22 15.02L18.79 14.91L18.35 14.87L17.89 14.89L17.45 14.99L17.04 15.13L16.67 15.30L16.31 15.50L15.98 15.71L15.67 15.92L15.36 16.14L15.07 16.36L14.78 16.57L14.50 16.78L14.22 16.98L13.94 17.17L13.66 17.35L13.38 17.50L13.11 17.62L12.83 17.72L12.57 17.77L12.33 17.78L12.11 17.76L11.90 17.71L11.70 17.64L11.50 17.56L11.28 17.45L11.06 17.33L10.82 17.18L10.57 17.02L10.31 16.84L10.04 16.65L9.77 16.44L9.48 16.24L9.19 16.03L8.88 15.82L8.56 15.61L8.21 15.41L7.85 15.22L7.46 15.06L7.04 14.92L6.59 14.83L6.12 14.80L5.65 14.85L5.21 14.95L4.80 15.11L4.43 15.31L4.09 15.52L3.78 15.75L3.49 15.99L3.21 16.24L2.95 16.50L2.70 16.76L2.50 17.07L2.46 17.12L2.44 17.18L2.44 17.25L2.47 17.30L2.52 17.34L2.58 17.36L2.65 17.36Z",0.52]],
 shadow:[["M2.21 10.67L2.29 11.08L2.45 11.41L2.62 11.72L2.81 12.03L3.67 12.46L4.38 11.71L4.53 11.36L4.66 11.03L4.78 10.70L4.91 10.37L5.03 10.04L5.14 9.71L5.25 9.37L5.36 9.04L5.46 8.70L5.57 8.36L5.66 8.03L5.11 8.24L3.98 8.29L4.14 8.55L4.32 8.85L4.50 9.15L4.68 9.45L4.91 9.82L6.35 10.16L7.02 9.37L7.13 9.04L7.24 8.70L7.34 8.37L7.45 8.03L7.56 7.69L7.66 7.36L7.76 7.02L7.85 6.70L7.03 6.98L6.47 6.76L6.62 7.08L6.77 7.40L6.93 7.72L7.09 8.04L7.26 8.35L7.43 8.66L7.62 8.97L7.83 9.27L8.15 9.52L8.21 9.61L8.29 9.67L8.39 9.70L8.49 9.68L8.58 9.63L8.64 9.55L8.66 9.45L8.65 9.35L8.73 8.94L8.70 8.58L8.65 8.22L8.59 7.87L8.52 7.52L8.44 7.18L8.36 6.83L8.27 6.49L8.18 6.15L7.39 5.27L6.33 6.11L6.18 6.45L6.04 6.78L5.91 7.10L5.78 7.43L5.64 7.76L5.51 8.08L5.38 8.41L5.25 8.74L5.69 8.61L6.79 8.54L6.66 8.30L6.49 7.99L6.31 7.68L6.14 7.38L5.94 7.03L4.47 6.61L3.73 7.50L3.65 7.84L3.56 8.19L3.48 8.53L3.41 8.87L3.34 9.22L3.27 9.56L3.20 9.91L3.14 10.26L3.08 10.61L3.03 10.96L2.99 11.29L3.50 11.14L3.89 11.05L3.60 10.84L3.30 10.63L2.99 10.44L2.59 10.33L2.51 10.27L2.41 10.24L2.31 10.26L2.23 10.31L2.17 10.39L2.14 10.49L2.16 10.59Z",1],["M9.36 7.45L9.22 7.86L9.21 8.23L9.22 8.60L9.24 8.96L9.27 9.33L9.30 9.68L9.34 10.04L9.39 10.40L9.45 10.75L9.51 11.10L9.58 11.45L9.66 11.87L10.81 12.79L11.68 12.08L11.93 11.82L12.17 11.56L12.36 11.31L11.50 11.54L11.02 11.16L11.12 11.51L11.22 11.85L11.32 12.19L11.43 12.53L11.53 12.87L11.64 13.21L11.75 13.55L11.86 13.89L11.98 14.23L12.10 14.57L12.22 14.90L12.46 15.54L13.65 15.46L13.99 15.09L14.17 14.78L14.33 14.46L14.49 14.13L14.56 13.73L14.59 13.66L14.60 13.58L14.57 13.51L14.52 13.45L14.45 13.42L14.37 13.41L14.30 13.44L14.24 13.49L13.88 13.66L13.60 13.90L13.34 14.14L13.08 14.40L12.99 14.59L13.86 14.52L13.93 14.47L13.87 14.11L13.81 13.76L13.75 13.41L13.69 13.06L13.62 12.71L13.55 12.36L13.48 12.01L13.41 11.66L13.33 11.31L13.26 10.96L13.18 10.61L12.52 9.55L11.22 10.15L10.93 10.43L10.69 10.69L10.46 10.96L10.85 10.78L11.77 11.16L11.67 10.89L11.55 10.55L11.43 10.22L11.30 9.88L11.16 9.55L11.02 9.22L10.87 8.89L10.71 8.56L10.54 8.24L10.36 7.92L10.16 7.61L9.84 7.32L9.80 7.23L9.73 7.17L9.63 7.14L9.53 7.15L9.45 7.19L9.38 7.26L9.35 7.36Z",0.78],["M15.79 17.65L16.10 17.40L16.32 17.10L16.52 16.81L16.72 16.50L16.91 16.20L17.10 15.89L17.29 15.58L17.04 15.61L16.07 15.63L16.16 15.90L16.27 16.24L16.40 16.58L16.52 16.91L16.65 17.25L16.78 17.58L17.21 18.31L18.89 17.77L19.12 17.29L19.23 16.95L19.33 16.61L19.43 16.27L19.54 15.93L19.63 15.58L19.73 15.24L19.83 14.90L19.92 14.55L20.00 14.23L19.25 14.58L18.56 14.58L18.79 14.85L19.02 15.13L19.25 15.40L19.76 15.90L21.13 15.40L21.37 14.87L21.44 14.51L21.50 14.16L21.57 13.81L21.63 13.46L21.69 13.10L21.75 12.75L21.80 12.39L21.84 12.04L21.88 11.68L21.91 11.32L21.92 10.95L21.83 10.56L21.83 10.47L21.80 10.38L21.74 10.31L21.66 10.27L21.57 10.27L21.48 10.30L21.41 10.36L21.37 10.44L21.11 10.74L20.94 11.07L20.79 11.40L20.65 11.73L20.52 12.07L20.39 12.40L20.27 12.74L20.15 13.08L20.04 13.42L19.92 13.76L19.81 14.10L19.71 14.44L19.77 14.60L20.84 14.20L20.91 14.13L20.71 13.84L20.51 13.55L20.30 13.25L19.18 12.68L18.21 13.63L18.08 13.99L17.96 14.33L17.85 14.67L17.74 15.01L17.63 15.35L17.53 15.69L17.42 16.03L17.32 16.37L17.22 16.72L17.24 16.93L18.68 16.58L18.82 16.66L18.66 16.34L18.49 16.03L18.32 15.71L18.15 15.40L17.98 15.08L17.77 14.70L16.51 14.31L15.97 14.99L15.86 15.33L15.75 15.67L15.65 16.02L15.56 16.37L15.47 16.72L15.40 17.08L15.41 17.48L15.39 17.56L15.40 17.64L15.45 17.71L15.51 17.76L15.59 17.78L15.68 17.76L15.75 17.72Z",1],["M3.00 19.74L3.35 19.85L3.71 19.90L4.06 19.94L4.41 19.98L4.76 20.01L5.12 20.04L5.47 20.06L5.82 20.09L6.18 20.11L6.53 20.13L6.88 20.14L7.24 20.16L7.59 20.17L7.94 20.19L8.29 20.20L8.65 20.21L9.00 20.21L9.35 20.22L9.71 20.22L10.06 20.23L10.41 20.23L10.76 20.23L11.12 20.23L11.47 20.22L11.82 20.22L12.18 20.22L12.53 20.21L12.88 20.21L13.24 20.20L13.59 20.20L13.94 20.19L14.29 20.18L14.65 20.18L15.00 20.17L15.35 20.16L15.71 20.15L16.06 20.14L16.41 20.13L16.76 20.12L17.12 20.11L17.47 20.09L17.82 20.08L18.18 20.06L18.53 20.04L18.88 20.02L19.24 20.00L19.59 19.97L19.94 19.94L20.29 19.90L20.65 19.85L21.00 19.74L21.06 19.73L21.10 19.70L21.13 19.66L21.14 19.60L21.13 19.54L21.10 19.50L21.06 19.47L21.00 19.46L20.65 19.35L20.29 19.30L19.94 19.26L19.59 19.23L19.24 19.20L18.88 19.18L18.53 19.16L18.18 19.14L17.82 19.12L17.47 19.11L17.12 19.09L16.76 19.08L16.41 19.07L16.06 19.06L15.71 19.05L15.35 19.04L15.00 19.03L14.65 19.02L14.29 19.02L13.94 19.01L13.59 19.00L13.24 19.00L12.88 18.99L12.53 18.99L12.18 18.98L11.82 18.98L11.47 18.98L11.12 18.97L10.76 18.97L10.41 18.97L10.06 18.97L9.71 18.98L9.35 18.98L9.00 18.99L8.65 18.99L8.29 19.00L7.94 19.01L7.59 19.03L7.24 19.04L6.88 19.06L6.53 19.07L6.18 19.09L5.82 19.11L5.47 19.14L5.12 19.16L4.76 19.19L4.41 19.22L4.06 19.26L3.71 19.30L3.35 19.35L3.00 19.46L2.95 19.47L2.90 19.50L2.87 19.55L2.86 19.60L2.87 19.65L2.90 19.70L2.95 19.73Z",0.52]],
 halo:[["M20.93 9.37L20.72 9.65L20.58 9.88L20.42 10.11L20.24 10.32L20.02 10.51L19.77 10.70L19.49 10.85L19.20 10.97L18.90 11.08L18.59 11.18L18.28 11.28L17.96 11.36L17.64 11.44L17.32 11.51L16.99 11.58L16.67 11.64L16.34 11.69L16.01 11.74L15.68 11.79L15.35 11.83L15.02 11.87L14.68 11.90L14.35 11.93L14.02 11.96L13.68 11.98L13.35 12.00L13.01 12.01L12.67 12.02L12.33 12.03L12.00 12.03L11.67 12.03L11.33 12.02L10.99 12.01L10.65 11.99L10.32 11.97L9.98 11.95L9.65 11.92L9.32 11.88L8.99 11.85L8.66 11.80L8.33 11.75L8.00 11.69L7.67 11.63L7.35 11.56L7.03 11.49L6.72 11.40L6.40 11.32L6.10 11.22L5.79 11.12L5.50 11.01L5.20 10.89L4.92 10.77L4.66 10.63L4.40 10.49L4.15 10.33L3.92 10.18L3.72 10.02L3.52 9.84L3.34 9.64L3.10 9.37L3.06 9.25L2.98 9.17L2.88 9.11L2.77 9.10L2.65 9.14L2.57 9.22L2.51 9.32L2.50 9.43L2.34 9.86L2.39 10.34L2.54 10.78L2.76 11.18L3.03 11.53L3.33 11.84L3.63 12.11L3.97 12.37L4.31 12.59L4.65 12.79L5.00 12.97L5.35 13.13L5.71 13.28L6.07 13.42L6.44 13.55L6.80 13.66L7.17 13.76L7.54 13.85L7.90 13.94L8.28 14.01L8.64 14.08L9.02 14.14L9.39 14.20L9.76 14.24L10.13 14.28L10.51 14.31L10.88 14.33L11.25 14.35L11.62 14.36L12.00 14.37L12.38 14.36L12.75 14.35L13.12 14.33L13.49 14.31L13.87 14.27L14.24 14.23L14.61 14.18L14.98 14.12L15.35 14.06L15.72 13.98L16.09 13.90L16.45 13.80L16.82 13.70L17.18 13.58L17.54 13.45L17.89 13.31L18.24 13.16L18.59 12.99L18.93 12.81L19.27 12.61L19.59 12.40L19.91 12.16L20.22 11.90L20.50 11.62L20.80 11.35L21.08 11.05L21.33 10.69L21.51 10.29L21.60 9.85L21.47 9.43L21.46 9.33L21.41 9.23L21.33 9.16L21.23 9.13L21.13 9.14L21.03 9.19L20.96 9.27Z",1],["M3.01 9.19L3.21 8.91L3.37 8.66L3.56 8.43L3.78 8.21L4.03 8.00L4.30 7.82L4.59 7.68L4.89 7.54L5.19 7.41L5.50 7.30L5.82 7.19L6.14 7.09L6.46 7.01L6.79 6.92L7.12 6.85L7.45 6.78L7.78 6.73L8.11 6.67L8.45 6.62L8.79 6.58L9.12 6.55L9.46 6.51L9.80 6.49L10.14 6.47L10.47 6.45L10.81 6.45L11.15 6.44L11.49 6.44L11.83 6.44L12.17 6.45L12.51 6.47L12.85 6.48L13.18 6.51L13.52 6.53L13.85 6.56L14.19 6.59L14.52 6.63L14.86 6.68L15.19 6.72L15.52 6.78L15.85 6.83L16.18 6.89L16.51 6.96L16.83 7.03L17.16 7.10L17.48 7.19L17.79 7.28L18.10 7.38L18.42 7.48L18.72 7.59L19.01 7.72L19.30 7.85L19.58 7.99L19.85 8.15L20.10 8.32L20.34 8.51L20.55 8.71L20.75 8.93L20.98 9.19L21.01 9.26L21.08 9.32L21.15 9.34L21.23 9.33L21.31 9.30L21.36 9.24L21.38 9.16L21.38 9.08L21.42 8.67L21.30 8.26L21.10 7.88L20.86 7.55L20.60 7.25L20.31 6.98L19.99 6.73L19.67 6.52L19.35 6.31L19.01 6.13L18.67 5.96L18.32 5.81L17.98 5.67L17.62 5.54L17.27 5.43L16.91 5.32L16.55 5.23L16.19 5.14L15.83 5.07L15.47 5.00L15.11 4.94L14.74 4.89L14.38 4.85L14.01 4.81L13.65 4.79L13.28 4.77L12.91 4.75L12.55 4.75L12.18 4.75L11.82 4.76L11.45 4.78L11.09 4.80L10.72 4.83L10.36 4.86L10.00 4.91L9.63 4.95L9.27 5.01L8.91 5.07L8.55 5.14L8.20 5.22L7.84 5.30L7.48 5.39L7.13 5.49L6.78 5.60L6.43 5.72L6.08 5.85L5.74 5.99L5.40 6.15L5.07 6.31L4.74 6.49L4.42 6.69L4.11 6.91L3.82 7.15L3.53 7.40L3.25 7.67L2.99 7.96L2.78 8.30L2.62 8.68L2.64 9.08L2.63 9.16L2.66 9.23L2.70 9.28L2.77 9.32L2.85 9.32L2.92 9.30L2.97 9.25Z",0.78],["M8.35 18.79L8.63 19.13L8.93 19.34L9.23 19.52L9.55 19.70L9.88 19.85L10.22 19.99L10.59 20.10L10.97 20.18L11.37 20.23L11.79 20.24L12.21 20.21L12.61 20.14L13.00 20.05L13.37 19.94L13.73 19.82L14.08 19.68L14.41 19.54L14.73 19.40L15.05 19.24L15.36 19.07L15.64 18.77L15.71 18.74L15.75 18.69L15.78 18.63L15.77 18.56L15.74 18.49L15.69 18.45L15.63 18.42L15.56 18.43L15.16 18.30L14.79 18.31L14.43 18.35L14.07 18.40L13.73 18.46L13.39 18.51L13.07 18.55L12.75 18.58L12.44 18.59L12.15 18.58L11.86 18.55L11.57 18.50L11.28 18.45L10.97 18.39L10.65 18.34L10.32 18.29L9.97 18.25L9.61 18.22L9.24 18.21L8.86 18.24L8.45 18.41L8.37 18.40L8.30 18.43L8.24 18.48L8.21 18.55L8.20 18.63L8.23 18.70L8.28 18.76Z",0.52]],
 awareness:[["M2.42 17.23L2.78 17.33L3.14 17.42L3.50 17.50L3.86 17.55L4.22 17.57L4.57 17.57L4.93 17.57L5.29 17.57L5.64 17.57L6.00 17.57L6.35 17.56L6.71 17.55L7.06 17.54L7.42 17.53L7.77 17.51L8.13 17.49L8.48 17.47L8.83 17.45L9.18 17.43L9.54 17.41L9.89 17.38L10.24 17.36L10.60 17.34L10.95 17.32L11.30 17.30L11.65 17.29L12.00 17.27L12.36 17.25L12.71 17.23L13.06 17.21L13.41 17.19L13.77 17.18L14.12 17.16L14.47 17.14L14.83 17.13L15.18 17.11L15.54 17.10L15.89 17.08L16.25 17.07L16.60 17.05L16.96 17.03L17.32 17.02L17.67 17.00L18.03 16.98L18.38 16.96L18.74 16.94L19.10 16.92L19.45 16.89L19.81 16.87L20.17 16.84L20.52 16.81L20.88 16.78L21.24 16.75L21.60 16.71L21.68 16.70L21.75 16.65L21.80 16.59L21.81 16.50L21.80 16.42L21.75 16.35L21.69 16.30L21.60 16.29L21.25 16.24L20.90 16.19L20.54 16.14L20.19 16.09L19.83 16.04L19.48 16.00L19.12 15.95L18.77 15.91L18.42 15.87L18.06 15.83L17.71 15.79L17.35 15.75L17.00 15.71L16.64 15.68L16.28 15.64L15.93 15.61L15.57 15.58L15.22 15.55L14.86 15.52L14.50 15.49L14.14 15.46L13.79 15.44L13.43 15.41L13.07 15.39L12.71 15.37L12.35 15.35L11.99 15.33L11.63 15.32L11.28 15.31L10.92 15.30L10.56 15.30L10.20 15.29L9.84 15.29L9.48 15.28L9.12 15.28L8.76 15.27L8.41 15.27L8.05 15.28L7.69 15.29L7.33 15.30L6.98 15.31L6.62 15.33L6.27 15.35L5.91 15.37L5.56 15.39L5.20 15.42L4.85 15.45L4.49 15.48L4.14 15.50L3.78 15.55L3.43 15.63L3.08 15.73L2.73 15.85L2.38 15.97L2.14 16.03L1.94 16.17L1.81 16.38L1.77 16.62L1.83 16.86L1.97 17.06L2.18 17.19Z",1],["M6.56 16.43L6.67 16.10L6.79 15.80L6.91 15.52L7.01 15.25L7.08 14.95L7.16 14.67L7.25 14.40L7.37 14.12L7.48 13.85L7.62 13.59L7.78 13.33L7.93 13.08L8.12 12.84L8.31 12.60L8.51 12.37L8.73 12.16L8.99 12.00L9.25 11.85L9.53 11.71L9.81 11.59L10.09 11.50L10.38 11.40L10.67 11.32L10.96 11.27L11.26 11.22L11.55 11.20L11.84 11.19L12.16 11.19L12.45 11.21L12.73 11.26L13.04 11.31L13.32 11.38L13.60 11.48L13.88 11.58L14.15 11.70L14.40 11.84L14.66 11.99L14.90 12.15L15.13 12.33L15.36 12.53L15.56 12.73L15.76 12.95L15.95 13.18L16.11 13.41L16.27 13.66L16.41 13.91L16.53 14.16L16.66 14.43L16.83 14.68L16.99 14.93L17.14 15.21L17.30 15.48L17.44 15.77L17.57 16.09L17.69 16.42L17.73 16.62L17.85 16.78L18.02 16.88L18.22 16.91L18.42 16.87L18.58 16.75L18.68 16.58L18.71 16.38L18.80 16.01L18.87 15.62L18.92 15.20L18.92 14.79L18.90 14.38L18.85 13.95L18.75 13.54L18.59 13.17L18.38 12.79L18.15 12.44L17.91 12.11L17.65 11.78L17.37 11.47L17.07 11.18L16.76 10.91L16.43 10.66L16.09 10.42L15.73 10.20L15.38 10.01L15.00 9.83L14.61 9.67L14.23 9.54L13.83 9.43L13.42 9.34L13.03 9.28L12.62 9.23L12.20 9.22L11.80 9.22L11.39 9.25L10.97 9.31L10.58 9.38L10.18 9.49L9.79 9.62L9.42 9.76L9.04 9.93L8.69 10.13L8.35 10.33L8.01 10.57L7.70 10.83L7.38 11.06L7.05 11.31L6.76 11.59L6.47 11.88L6.20 12.19L5.96 12.51L5.72 12.85L5.51 13.22L5.34 13.58L5.17 13.96L5.03 14.36L4.92 14.75L4.87 15.17L4.90 15.59L4.96 15.99L5.04 16.37L5.09 16.66L5.24 16.91L5.48 17.09L5.77 17.16L6.06 17.11L6.31 16.96L6.49 16.72Z",0.78],["M11.23 4.00L11.15 4.33L11.09 4.65L11.08 4.97L11.11 5.30L11.14 5.62L11.16 5.95L11.17 6.27L11.20 6.60L11.26 6.91L11.43 7.17L11.69 7.34L12.00 7.40L12.31 7.34L12.57 7.17L12.74 6.91L12.80 6.60L12.83 6.27L12.84 5.95L12.86 5.62L12.89 5.30L12.92 4.97L12.91 4.65L12.85 4.33L12.77 4.00L12.71 3.70L12.55 3.45L12.30 3.29L12.00 3.23L11.70 3.29L11.45 3.45L11.29 3.70Z",0.52],["M4.78 7.75L4.90 8.02L5.04 8.27L5.22 8.49L5.43 8.68L5.64 8.87L5.85 9.07L6.04 9.28L6.25 9.47L6.52 9.67L6.85 9.76L7.18 9.72L7.47 9.55L7.67 9.28L7.76 8.95L7.72 8.62L7.55 8.33L7.38 8.10L7.20 7.88L7.03 7.65L6.87 7.42L6.70 7.18L6.51 6.98L6.28 6.80L6.02 6.65L5.77 6.45L5.45 6.37L5.13 6.41L4.85 6.58L4.65 6.83L4.57 7.15L4.61 7.47Z",0.52],["M18.15 6.80L17.91 6.97L17.70 7.16L17.50 7.37L17.33 7.59L17.16 7.82L16.98 8.04L16.80 8.26L16.63 8.49L16.51 8.70L16.48 8.94L16.54 9.17L16.69 9.37L16.90 9.49L17.14 9.52L17.37 9.46L17.57 9.31L17.77 9.11L17.97 8.91L18.16 8.71L18.37 8.51L18.57 8.31L18.75 8.09L18.91 7.85L19.05 7.60L19.17 7.40L19.20 7.16L19.14 6.94L19.00 6.75L18.80 6.63L18.56 6.60L18.34 6.66Z",0.52]],
 will:[["M12.29 20.60L12.36 20.24L12.43 19.89L12.50 19.53L12.57 19.18L12.64 18.82L12.70 18.47L12.77 18.11L12.83 17.76L12.89 17.40L12.94 17.04L12.99 16.69L13.04 16.33L13.09 15.98L13.13 15.62L13.17 15.27L13.21 14.91L13.24 14.56L13.27 14.20L13.29 13.84L13.31 13.49L13.33 13.13L13.35 12.78L13.36 12.42L13.37 12.07L13.37 11.71L13.37 11.36L13.39 11.00L13.40 10.64L13.41 10.29L13.43 9.93L13.44 9.58L13.45 9.22L13.46 8.87L13.46 8.51L13.47 8.16L13.47 7.80L13.47 7.44L13.46 7.09L13.46 6.73L13.45 6.38L13.44 6.02L13.38 5.67L13.27 5.31L13.11 4.96L12.92 4.60L12.85 4.25L12.65 3.95L12.35 3.75L12.00 3.68L11.65 3.75L11.35 3.95L11.15 4.25L11.08 4.60L10.89 4.96L10.73 5.31L10.62 5.67L10.56 6.02L10.55 6.38L10.54 6.73L10.54 7.09L10.53 7.44L10.53 7.80L10.53 8.16L10.54 8.51L10.54 8.87L10.55 9.22L10.56 9.58L10.57 9.93L10.59 10.29L10.60 10.64L10.61 11.00L10.63 11.36L10.63 11.71L10.63 12.07L10.64 12.42L10.65 12.78L10.67 13.13L10.69 13.49L10.71 13.84L10.73 14.20L10.76 14.56L10.79 14.91L10.83 15.27L10.87 15.62L10.91 15.98L10.96 16.33L11.01 16.69L11.06 17.04L11.11 17.40L11.17 17.76L11.23 18.11L11.30 18.47L11.36 18.82L11.43 19.18L11.50 19.53L11.57 19.89L11.64 20.24L11.71 20.60L11.74 20.71L11.80 20.80L11.89 20.86L12.00 20.89L12.11 20.86L12.20 20.80L12.26 20.71Z",1],["M7.94 8.92L8.31 8.77L8.61 8.54L8.89 8.29L9.16 8.04L9.41 7.77L9.65 7.51L9.89 7.24L10.11 6.97L10.34 6.70L10.55 6.43L10.76 6.17L10.96 5.92L11.17 5.67L11.35 5.44L11.53 5.23L11.75 5.12L11.93 5.12L12.00 5.20L12.01 5.29L12.10 5.37L12.26 5.48L12.45 5.64L12.65 5.83L12.87 6.06L13.08 6.30L13.30 6.54L13.52 6.80L13.74 7.07L13.97 7.33L14.20 7.60L14.45 7.87L14.70 8.14L14.97 8.39L15.26 8.64L15.57 8.86L16.00 8.97L16.08 9.04L16.18 9.07L16.28 9.05L16.37 9.00L16.44 8.92L16.47 8.82L16.45 8.72L16.40 8.63L16.37 8.20L16.24 7.87L16.10 7.55L15.96 7.24L15.80 6.93L15.64 6.61L15.48 6.30L15.30 5.98L15.12 5.67L14.93 5.35L14.72 5.03L14.50 4.72L14.26 4.40L13.98 4.08L13.64 3.76L13.22 3.47L12.68 3.24L12.00 3.20L11.37 3.41L10.92 3.71L10.56 4.02L10.22 4.28L9.92 4.56L9.67 4.86L9.44 5.16L9.22 5.46L9.02 5.77L8.84 6.08L8.66 6.39L8.50 6.71L8.34 7.02L8.18 7.34L8.03 7.66L7.89 7.97L7.75 8.30L7.66 8.68L7.62 8.74L7.61 8.81L7.63 8.89L7.68 8.94L7.74 8.98L7.81 8.99L7.89 8.97Z",0.78],["M5.41 21.63L5.77 21.79L6.13 21.93L6.49 22.01L6.84 22.03L7.20 22.05L7.56 22.06L7.91 22.07L8.27 22.08L8.63 22.08L8.98 22.07L9.34 22.06L9.70 22.04L10.05 22.01L10.41 21.98L10.77 21.95L11.12 21.93L11.48 21.91L11.84 21.88L12.19 21.85L12.55 21.81L12.91 21.78L13.26 21.74L13.62 21.70L13.97 21.67L14.33 21.63L14.69 21.59L15.04 21.55L15.40 21.50L15.76 21.46L16.11 21.41L16.47 21.36L16.82 21.31L17.18 21.26L17.54 21.20L17.89 21.14L18.25 21.08L18.60 21.01L18.68 20.99L18.75 20.95L18.80 20.88L18.81 20.80L18.79 20.72L18.75 20.65L18.68 20.60L18.60 20.59L18.24 20.53L17.88 20.48L17.52 20.43L17.17 20.39L16.81 20.34L16.45 20.30L16.09 20.26L15.74 20.23L15.38 20.19L15.02 20.16L14.66 20.13L14.31 20.10L13.95 20.07L13.59 20.05L13.24 20.02L12.88 19.99L12.52 19.97L12.16 19.95L11.81 19.93L11.45 19.91L11.09 19.90L10.74 19.88L10.38 19.86L10.02 19.85L9.66 19.83L9.31 19.83L8.95 19.82L8.59 19.83L8.24 19.84L7.88 19.85L7.52 19.87L7.17 19.90L6.81 19.92L6.45 19.96L6.10 20.05L5.74 20.20L5.39 20.37L5.15 20.42L4.95 20.56L4.81 20.77L4.77 21.01L4.82 21.25L4.96 21.45L5.17 21.59Z",0.52]]};
function railArt(k){
 var a=RAIL_ART[k]; if(!a)return '';
 return a.map(function(l){return '<path d="'+l[0]+'" fill="currentColor" stroke="none"'+(l[1]<1?' fill-opacity="'+l[1]+'"':'')+'/>';}).join('');}
var RB_IC={cq:'<path d="M3 9c3-3.5 6 3.5 9 0s6 3.5 9 0M3 15c3-3.5 6 3.5 9 0s6 3.5 9 0"/>',
 dq:'<path d="M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17M4.2 14.2h15.6"/>',
 /* the sun, redrawn 5 December with the Field rail's other three: the
    cardinal rays long and the diagonals short, so it reads as light and
    not as a gear when it is drawn at the rail's larger size */
 rad:'<circle cx="12" cy="12" r="4"/><path d="M18.6 12h3.6M16.67 16.67l1.69 1.69M12 18.6v3.6M7.33 16.67l-1.69 1.69'
  +'M5.4 12H1.8M7.33 7.33L5.64 5.64M12 5.4V1.8M16.67 7.33l1.69-1.69"/>',
 /* THE SELF-READ SHADOW, 30 October, from the r1 mockup the owner picked
    (mockups/dual-readings). CQ's other half, so the ring is split where CQ
    ends and the shadow side is hatched. Ring, never fill. */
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
function rbPair(k,o){
 RB_SPECS[k]=o;
 var L=o.L, R=o.R, read=!!o.read, sd=rbPairSide(o);
 var lv=read?clamp(+L.v||0,0,100):50, x=100-lv;
 function pole(P,side){
  var lit=read&&sd===(side==='l'?-1:1);
  return '<span class="rb2-p '+side+(lit?' lit':'')+'" style="--pc:'+P.c+'">'
   +(side==='l'?rbIcon(P.ic)+'<span class="rb2-n">'+esc(P.nm)+'</span>':'<span class="rb2-n">'+esc(P.nm)+'</span>'+rbIcon(P.ic))+'</span>';}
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
const rgba=(c,a)=>'rgba('+c[0]+','+c[1]+','+c[2]+','+(+a).toFixed(3)+')';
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
function bc(b){
 const P = LIGHT() ? PAL_LIGHT : PAL_FIELD;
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

   THE MESSAGE DOCK, 2 October. A message printed in a line under the secondary
   navigation, which the owner had already asked to move: "it popped that up in
   a command line just underneath this secondary navigation, which I asked
   earlier to move command output errors down to a bottom navigation. Have it
   spit out that information to a log, and maybe have that only show for three
   seconds unless the person presses a button to keep it up longer." So every
   message, a confirmation or a failure, shows in the dock at the bottom for
   three seconds and fades, unless Keep is pressed or the words are tapped. A
   failure used to hold on screen until something replaced it, which was the
   rule that a refusal must not vanish. It still must not, and it does not:
   every message is in MSG_LOG, the last fifty of this session, behind the Log
   button and the profile menu, and a failure raises the red count on Log until
   the log has been opened. The failure is reported twice, in the dock and in
   the log, and swallowed by neither.

   #status is still the one region with role=status, so a screen reader hears
   the message when it is written whether or not anyone is looking at the dock,
   and the text sits in it until the fade has finished. */
var _stT=null, _stF=null, MSG_LOG=[], MSG_MAX=50, MSG_SHOW_MS=3000, MSG_FADE_MS=260,
 MSG_KEPT=false, MSG_UNSEEN=0;
function msgPaint(){
 var d=document.getElementById('msgdock'), k=document.getElementById('msgkeep'),
  b=document.getElementById('msgbadge');
 if(d){ d.classList.add('on'); d.classList.remove('out'); }
 if(k){ k.setAttribute('aria-pressed',String(MSG_KEPT)); k.textContent=MSG_KEPT?'Dismiss':'Keep'; }
 if(b){ b.hidden=!MSG_UNSEEN; b.textContent=MSG_UNSEEN>9?'9+':String(MSG_UNSEEN); }}
function msgTip(e,tip){
 if(tip){ e.setAttribute('data-tip',tip); e.setAttribute('data-tip-k','Why'); e.tabIndex=0; }
 else{ e.removeAttribute('data-tip'); e.removeAttribute('data-tip-k'); e.removeAttribute('tabindex'); }}
function msgHide(){
 clearTimeout(_stT); clearTimeout(_stF); MSG_KEPT=false;
 var d=document.getElementById('msgdock'), e=document.getElementById('status');
 if(e){ e.textContent=''; e.removeAttribute('data-kind'); msgTip(e,''); }
 if(d){ d.classList.remove('on'); d.classList.remove('out'); }}
/* three seconds on screen, then the fade, then the words are cleared, unless
   the person has taken hold of it. Keep is per message: a new message replaces
   the kept one and starts its own three seconds, because a kept message that
   silently held back every later one would be the failure this file forbids. */
function msgArm(){
 clearTimeout(_stT); clearTimeout(_stF);
 if(MSG_KEPT)return;
 _stT=setTimeout(function(){
  var d=document.getElementById('msgdock'); if(d)d.classList.add('out');
  _stF=setTimeout(msgHide,MSG_FADE_MS);},MSG_SHOW_MS);}
function msgKeep(){
 var d=document.getElementById('msgdock'); if(!d||!d.classList.contains('on'))return;
 MSG_KEPT=!MSG_KEPT;
 if(!MSG_KEPT){ msgHide(); return; }
 clearTimeout(_stT); clearTimeout(_stF); msgPaint();}
/* why is optional, a term in the meaning table (engine/data/gloss.js, through
   unpackOf), and it is the bar's hover and tap: the detail behind a failure a
   person may want and is never made to read, 18 December, first for the
   written reply's reason (srcModelSayFail, ui/storyui.js). Every call clears
   it, so a hover never outlives the message it explained. */
function status(msg,kind,why){
 var e=document.getElementById('status'); if(!e)return;
 clearTimeout(_stT); clearTimeout(_stF); MSG_KEPT=false;
 e.textContent=msg||'';
 var tip=msg&&why&&typeof unpackOf==='function'?unpackOf(why):'';
 msgTip(e,tip);
 /* every refusal the product writes is heard here, once, and not at each of
    its call sites. ui/sound.js: off until turned on */
 if(kind==='fail'&&typeof sfx==='function')sfx('refuse');
 if(kind)e.setAttribute('data-kind',kind); else e.removeAttribute('data-kind');
 if(!msg){ msgHide(); return; }
 MSG_LOG.push({t:Date.now(), msg:String(msg), kind:kind||'', tip:tip});
 if(MSG_LOG.length>MSG_MAX)MSG_LOG.shift();
 if(kind==='fail')MSG_UNSEEN++;
 msgPaint(); msgArm();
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
 MSG_UNSEEN=0; msgPaint();
 /* the dock steps aside while the log is up, and the log's own list holds
    the message that was in it */
 var d=document.getElementById('msgdock'); if(d)d.classList.remove('on');
 clearTimeout(_stT); clearTimeout(_stF);
 var e=document.getElementById('status'); if(e){ e.textContent=''; e.removeAttribute('data-kind'); msgTip(e,''); }
 l.hidden=false; msgLogDraw();
 var x=document.getElementById('msglogx'); if(x)x.focus();}
function msgLogShut(){
 var l=document.getElementById('msglog'); if(!l)return;
 l.hidden=true; l.innerHTML='';
 var b=document.getElementById('msglogbtn'); if(b&&b.offsetParent)b.focus();}
/* wired once. The words are a button for a pointer, because Keep is a small
   target and the owner said a tap on the message is enough. */
(function(){
 var k=document.getElementById('msgkeep'), b=document.getElementById('msglogbtn'),
  e=document.getElementById('status');
 if(k)k.addEventListener('click',msgKeep);
 if(e)e.addEventListener('click',function(){ if(!MSG_KEPT)msgKeep(); });
 if(b)b.addEventListener('click',msgLogOpen);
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
addEventListener('resize',function(){layout();render();});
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
  layout();render();}).observe(cv);}   /* the canvas, not the stage: the stage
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
 g.rotate(rot);g.font=(w||400)+' '+size+"px Onest, system-ui, sans-serif";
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
 g.save();g.font=(w||400)+' '+size+"px Onest, system-ui, sans-serif";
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
 g.font=(w||400)+' '+size+'px '+(fam||'Onest, system-ui, sans-serif');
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
 ['ages','Go year by year',
  'Three to eighteen. For anyone who cannot think of anything they identify with.'],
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
 if(k==='avatar'){runAvatarDrill();return;}});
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
 if(!h){h=document.createElement('div'); h.id='frows'; h.className='fr'; d.insertBefore(h,d.firstChild);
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
