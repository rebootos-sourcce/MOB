/* ============================================================
   THE STORY PAGE IS THREE COLUMNS NOW, AND THE RIGHT RAIL STEPS ASIDE.

   Round IJ in TASKS.md, his words: "This looks good for the story. Wired in."
   That approves round II's prototype, proto/story-redesign2, and this is the
   port of its layout H, Flow: write, imprints and release side by side, all
   of it above the fold at 1600, and the column a person is working in takes
   the room. H is the one the round II panel favoured on a phone, 67 per cent
   of a thousand reaching the release against 24 on the old page, because it
   is the only layout that kept every control on the first screen. He named no
   other layout when he approved it.

   His two rulings from round HY and IG that it carries: "I want story,
   imprints and release to all be above the fold ... feel free to break that
   right navigation", and the release cut to "your selections, pace, and how
   many patterns ... and this, just, run release button".

   WHAT IS PORTED AND WHAT IS NOT. The read is the prototype's, on the same
   engine calls: parseStory and marksOf for the marks, srcHear and srcTurn for
   Source AI, compute and meterPlan for the release. The instrument is its
   Trace strip chart with Route's line through it and the five sorts. Three
   things of the prototype's are not ported, because each was standing in for
   something the product already has:
     the in panel run, which was a preview that released nothing. Run opens
       the real release card, ui/release.js, which spends and records.
     the vault's page only memory of previews. The vault reads the record's
       own meter, which is what a release actually wrote.
     the flying word chip. The bars rise on their own spring as a word lands,
       which is the same event, drawn once rather than twice.
   ============================================================ */
/* THE THREE COLUMNS WEAR THEIR NAMES. Round QB, his words: "For the font
   titles for the journal, I don't want source. I want journal, the word
   journal and prints and release. And I want them to have a font and symbolic
   icon that reflects them. So when I come here, it looks branded."

   The left column had no name of its own. The first title in it read Source
   AI, over the question box, and Source is already a canon word with its own
   meaning in kb.js: the field before any pattern is put in. So the column is
   Journal now, and the question box carries no eyebrow.

   One mark per column, one shape for all three: a ring icon on the 24 unit
   grid, stroked and never filled, beside the word, which is a carrier of the
   word's sentence in engine/data/gloss.js. Three treatments of the one
   typeface the build carries, each saying what the column does:
     Journal   light, 300. Ink going on to the page.  The mark is a pen nib.
     Imprints  heavy and tight, 700. Pressed in, held. The mark is the rail's
               own three rings for Imprints, reused, never redrawn.
     Release   regular, tracked wide. Coming apart.   The mark is a ring open
               at the top, and the charge leaving through the gap as three
               small rings. A line through the gap was the first cut, and
               measured at its real size it read as a power button.
   Knowledge already owns the open book and Story owns the page, so neither
   is used here: a second drawing for a named thing is a second name for it. */
var ST_MARK={
 j:'<path d="M12 21l-5-6.5L9.2 5.5h5.6L17 14.5z"/><path d="M12 21v-7.4"/>'
  +'<circle cx="12" cy="12.2" r="1.4"/><path d="M9 3h6"/>',
 i:'<circle cx="7.5" cy="8" r="3"/><circle cx="16.5" cy="8" r="3"/><circle cx="12" cy="16" r="3.6"/>',
 r:'<path d="M8.14 10.4A6 6 0 1 0 15.86 10.4"/>'
  +'<circle cx="12" cy="8.4" r="1.3"/><circle cx="9.2" cy="4.9" r="1.3"/><circle cx="14.6" cy="2.9" r="1.3"/>'};
function stMark(k,word,term,cls,tail){
 var a=unpAttr(term,null,word);
 return '<div class="st-mk st-mk-'+k+(cls?' '+cls:'')+'">'
  +'<svg viewBox="0 0 24 24" aria-hidden="true">'+ST_MARK[k]+'</svg>'
  +'<h3'+(a?' class="tipu"'+a:'')+'>'+esc(word)+'</h3>'+(tail||'')+'</div>';}
/* ============================================================
   THE FIVE MINI PICTURES, 10 November. Round of the four-column
   Dashboard: "I want to do a mock-up with the imprints as a third
   column, release as a fourth column... Bank is something very
   important, so we want to see this filling up... make the uni column
   and the imprint columns 2 and 3 the same width." Approved, then
   widened the same round to a second row under each of those three
   columns, his words: "we want our boundary and compass 2D
   representations of those systems," and under imprints a Body and a
   Field, under Release an Avatar.

   NONE OF THESE ARE THE REAL TAB. Compass (ui/cone.js), Field
   (ui/wheel.js), Body (ui/map.js) and Character (ui/character.js,
   avatarui.js) are each one singleton canvas tied to one element by id,
   holding shared zoom, pan and animation state (CONE, AURA_K, CHV). A
   second live instance here would fight the real tab's own, or go
   blank the moment both exist. So each of these draws once from
   compute()'s own reading, as a small read-only picture: no zoom, no
   pan, no loop of its own, redrawn only when stRender runs, same as
   every other static piece of this page.

   "BOUNDARY" WAS ASKED AND ANSWERED, not guessed. The name was already
   taken: boundaryCount() (engine/avatar.js) is the purpose hexagon, how
   many of a person's own stated commitments are actually kept, six
   sides of five each. An earlier task's own wording ("Remove
   Boundary/Compass headings, reposition CQ/DQ") read like it meant
   CQ/DQ; asked directly, it is the hexagon. CQ's own home among these
   five is Field, whose real tab already reads its headline off the
   same number (ui/wheel.js:508). */
/* the seven seats' own colour tokens, named once so a MIRROR axis or a
   body address can be coloured by its seat without guessing a string */
/* '3RD EYE' HAD NO KEY, found 13 November reviewing the mini widgets: MIRROR
   (engine/data/compass.js)'s own Perception axis and ARCH's own Magician
   entry (engine/data/canon.js) both use seat:'3rd Eye' verbatim, the exact
   string every other address-bearing table in this product uses, while this
   table only ever carried 'Eye' and 'Third Eye'. Every SEATCOL[m.seat] call
   for either of those two real entries silently fell back to --dim, a real
   color bug independent of any redesign, not just a gap in these new mini
   pictures. */
var SEATCOL={Root:'--root',Sacral:'--sacral',Solar:'--solar',Heart:'--heart',
 Throat:'--throat',Eye:'--eye','Third Eye':'--eye','3rd Eye':'--eye',Crown:'--crown'};
/* CLICK TAKES YOU TO THE REAL PAGE, 13 November, his words: "if I click on
   it, it takes me to those pages." Each card's real destination is not
   always its own tab: Boundary and Avatar are both answered on the Avatar
   page (TAB.INTAKE), on different sub-tabs, and Masks has to pick the same
   mask the card itself is already naming before it opens, or a click would
   land on a page that agrees with nothing the card just showed. STGO holds
   one real route per card, reusing the exact calls their own pages already
   make for this (drills.js:1528-1531 for Boundary/Avatar's Purpose and
   Archetypes sub-tabs; character.js:232-236 for picking a mask), rather
   than a second routing table invented here. role="link" because the card
   is a destination, not an action; a bare div inside a <button> is invalid
   markup, and the app's own "#" address is already claimed by #r= record
   links (recordLinkBoot), so this is not an <a> either. */
var STGO={
 stcompass:function(){setTab(TAB.COMPASS);},
 stboundary:function(){if(typeof AV!=='undefined')AV.sub='purpose'; setTab(TAB.INTAKE); if(typeof renderAvatar==='function')renderAvatar();},
 stbody:function(){setTab(TAB.ENERGY);},
 stfield:function(){setTab(TAB.FIELD);},
 /* Archetypes is hidden, 18 November (AV_ARCH_SHOWN, ui/avatarui.js), so
    the card opens Becoming, where the rituals it counts are, until that
    one line turns the view back on. */
 stavatar:function(){if(typeof AV!=='undefined')AV.sub=(typeof AV_ARCH_SHOWN!=='undefined'&&AV_ARCH_SHOWN)?'arch':'becoming';
  setTab(TAB.INTAKE); if(typeof renderAvatar==='function')renderAvatar();},
 stmasks:function(el){var tm=el&&el.querySelector&&el.querySelector('[data-topmask]'), nm=tm&&tm.getAttribute('data-topmask');
  if(nm&&typeof CHV!=='undefined'){CHV.pick=nm; if(typeof uiSet==='function')uiSet('chmask',nm);}
  /* THE MASKS LIVE ON THE AVATAR PAGE WHILE CHARACTER IS HELD, 21 November,
     his words: "we're going to move them to the avatar page." The card went
     doorless on 17 November because its only door was the held page; it opens
     the Avatar's Masks view now, on the same mask, since both read chmask. */
  if(!tabOnBar(TAB.MASKS)){if(typeof AV!=='undefined')AV.sub='masks';
   setTab(TAB.INTAKE); if(typeof renderAvatar==='function')renderAvatar(); return;}
  setTab(TAB.MASKS); if(typeof render==='function')render();}};
(function(){
 var go=function(el){var k=el.getAttribute('data-stgo'), fn=k&&STGO[k]; if(fn)fn(el);};
 addEventListener('click',function(e){
  var el=e.target&&e.target.closest?e.target.closest('[data-stgo]'):null; if(!el)return;
  go(el);});
 addEventListener('keydown',function(e){
  if(e.key!=='Enter'&&e.key!==' ')return;
  var el=e.target&&e.target.closest?e.target.closest('[data-stgo]'):null; if(!el)return;
  e.preventDefault(); go(el);});
})();
/* COMPASS, the eight MIRROR axes (engine/data/compass.js, its own header:
   "THE EIGHT MIRROR PAIRS") as spokes from the centre; coneMirPos (ui/cone.js)
   is the real tab's own per-axis read, 0 to 100 or null unanswered, reused
   rather than re-derived. CORRECTED, 13 November: this comment said sixteen
   for as long as anyone reading it could check, and the real array has
   eight.

   THE MOST PROMINENT FACT, ruled 13 November after three rounds of team
   review (art direction, UI/UX, AI/algorithms, then the creative and
   technical directors twice more): a glance at this widget used to answer
   nothing, eight equal spokes with no reading beside them. Now the one axis
   sitting furthest from its own midpoint is found in the same loop that
   already draws every spoke, no second pass over coneMirPos, and is the
   only one left at full strength; the rest dim to a quarter. The caption
   names it in plain words, the axis and which pole it leans toward as up or
   dn, never a pole's own proper name (Lucifer, Set, Moses): a bare mythic
   name on a 240 by 200 card has no room for the meaning line CLAUDE.md's
   unpack-every-symbol rule would require beside it, so the card stays
   honest about what it can actually explain at this size. */
/* THE REAL NEEDLE, SMALL AND STILL, 13 November, team review of the 13
   November widget redesign: the flat spoke wheel above read as a sketch
   next to the actual Compass tab's own two octagonal pyramids (coneNeedle,
   ndlFaces, ndlRib, then in ui/cone.js; the needle was deleted with the
   Figure on 30 November and this card keeps its own copy of the
   formula, so it did not move). This draws the same solid, in axonometric
   projection frozen at one spin (0.39 rad, cone.js's own default), rather
   than running the real tab's animated canvas six times at once, which the
   team's own technical read found would cost 30 to 75ms of a 16.7ms frame
   for all six cards together. Faces, ribs and the limbo band reuse the real
   lighting formula and alpha values (ndlFaces/ndlRib), as a static SVG.

   ONE compute() PER CARD NOW, NOT EIGHT, same review round: coneMirPos
   called compute() itself, once per MIRROR axis, so this card alone ran the
   whole engine eight times on every Dashboard paint. r.seats (seatRows(),
   already computed once for this render by stRender) plus compassAt
   (engine/data/compass.js) gives the same number for free. */
/* THE SIX WIDGETS, DIRECTION A, 17 November. Shipped from the mockup the
   owner picked ("I want to go with this one, this look"), which was built by
   editing a copy of this file per the 14 November ruling on mockups, so the
   code below is that mockup's code and not a rebuild of it. His words: strip the explanatory text, a flat,
   numeric, symbol forward system. Read with the 16 November ruling,
   symbol first, header second, body third: every sentence that came off
   the card face is still one hover or one tap away, through the app's own
   tip carrier (data-tip-t is the tip's header, data-tip its body,
   ui/tip.js), and the glossary sentences are read from unpackOf rather
   than typed again here. */
var STMK_IC={
 /* the menu's own marks (shell/body.html), so the card and the door it opens
    share one symbol. Boundary has no menu mark, so it is the hexagon the
    card itself draws. */
 stcompass:'<circle cx="12" cy="12" r="9.2"/><path d="M15.2 8.8l-1.9 4.5-4.5 1.9 1.9-4.5z"/>',
 stboundary:'<path d="M12 3.2l7.6 4.4v8.8L12 20.8l-7.6-4.4V7.6z"/>',
 stbody:'<circle cx="12" cy="4.8" r="2.1"/><path d="M12 8.2v7M12 15.2l-3.2 5.6M12 15.2l3.2 5.6M6.2 10.4h11.6"/>',
 stfield:'<circle cx="12" cy="12" r="9.2"/><circle cx="12" cy="12" r="5.6"/><circle cx="12" cy="12" r="2"/>',
 stavatar:'<circle cx="12" cy="12" r="9.2"/><circle cx="12" cy="9.2" r="2.7"/><path d="M7.4 18.2c.9-2.6 2.5-3.9 4.6-3.9s3.7 1.3 4.6 3.9"/>',
 stmasks:'<path d="M4 7.5h16v4.5a8 8 0 01-16 0zM8.2 11.4h2.6M13.2 11.4h2.6"/>',
 /* THE SAME MARK AS THE FIELD'S OWN SUPEREGO SECTION HEADER
    (shell/body.html, .lsec[data-sec=superego] .lsec-hd), 19 November: one
    concept, one mark, reused rather than invented for this card. */
 stsuperego:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 9h6v6H9z"/>'};
var STMK_WHAT={
 stcompass:'Your two headline numbers. CQ is what holds, DQ is what you carry.',
 stboundary:'Six sides: the people you keep commitments with. Each side holds five, and each edge climbs to 100 percent as you write them.',
 stbody:'The three places in your body carrying the most charge right now. Each percent is how full that place is.',
 stfield:'The heaviest of your seven assemblage points right now.',
 stavatar:'How whole you are: how far you have come toward who you are becoming, with who you are releasing on the left and who you are becoming on the right.',
 stmasks:'A mask is a way of showing up that you grow into, such as Child or Teen, read from the charge held at the points it speaks from.',
 stsuperego:'The defence holding the most charge right now, of the four the product tracks.'};
/* where each door lands, in the words the Avatar's pills print since 21
   November (AV_SUBS, ui/avatarui.js): Avatar, Boundary, Masks */
var STGO_LABEL={stboundary:'Avatar, Boundary',stavatar:'Avatar',stmasks:'Avatar, Masks'};
/* THE HEADER ROW: symbol, then the name, then a bare chevron. The words
   "Purpose", "Archetypes" and "Character" that sat beside the chevron are
   where the card goes, not what it says, so they move into the tip and the
   spoken label, and never leave the card's accessible name. */
function stMiniShell(id,label,inner,goKey){
 var go=goKey&&STGO[goKey];
 var t=go?' data-stgo="'+goKey+'" role="link" tabindex="0"':'';
 var lands=go&&(STGO_LABEL[goKey]||label);
 return '<div class="st-mini stmk'+(go?' st-mini-link':'')+'" id="'+id+'" aria-label="'+esc(label)+(go?', opens '+esc(lands):'')+'"'+t+'>'
  +'<div class="st-mini-lb stmk-lb" data-tip-t="'+esc(label)+'" data-tip="'+esc((STMK_WHAT[id]||'')+(go?' Opens '+lands+'.':''))+'">'
  +'<span class="stmk-h"><svg class="stmk-ic" viewBox="0 0 24 24" aria-hidden="true">'+(STMK_IC[id]||'')+'</svg>'+esc(label)+'</span>'
  +(go?'<span class="st-mini-go" aria-hidden="true">›</span>':'')+'</div>'+inner+'</div>';}
function stmkTip(t,b){return ' data-tip-t="'+esc(t)+'" data-tip="'+esc(b)+'"';}
function stmkU(k){return typeof unpackOf==='function'?unpackOf(k):'';}
/* THE AVATAR CARD READS THE ONE BECOMING CALL, dw-avatar-face, 21 November.
   It read done over done plus missed off CURP.rituals, a third percent that
   neither the Avatar page nor the Ritual page drew, and a missed day pulled it
   down. avBecomingNow (ui/avatarui.js) hands the engine the same rows the
   Avatar page hands it, so the ring here is the page's ring. The done and
   missed counts left this card: they are the Ritual page's to show. The two
   people are read off the record's avatar, the names the Avatar page's header
   edits, and nothing else. */
function stmkAvatar(r){
 var B=(typeof avBecomingNow==='function')?avBecomingNow():null;
 var av=(CURP&&CURP.avatar)||{};
 var tx=function(v){return typeof v==='string'?v.trim():'';};
 return {pct:B?B.pct:null, say:B&&typeof wholeSay==='function'?wholeSay(B.whole):null,
  be:{nm:tx(av.name), t:tx(av.title), d:tx(av.description)},
  shed:{nm:tx(av.shedName), d:tx(av.shedDescription)}};}
function stmkMasks(r){
 if(r.unread||typeof MASKS_READ==='undefined')return null;
 var bySeat={};
 r.carrying.forEach(function(n){(bySeat[n.b]=bySeat[n.b]||[]).push(n.sq);});
 var scored=MASKS_READ.map(function(m){
  var vals=(m.b||[]).map(function(s){var a=bySeat[s]; return a&&a.length?a.reduce(function(x,y){return x+y;},0)/a.length:0;});
  var v=vals.length?vals.reduce(function(x,y){return x+y;},0)/vals.length:0;
  return {m:m, v:v, p:pct('atom',v)||0, col:CHC.maskCols(m)[0]};}).sort(function(a,b){return b.v-a.v;});
 if(!scored[0]||!scored[0].v)return null;
 return scored.slice(0,4);}
/* the three hovers, each saying what its mark is in one sentence first, the
   unpack-every-symbol ruling, then the person's own words where there are any */
function stmkTipWhole(a){
 return stmkTip(a.pct===null?'Whole':'Whole, '+fmtPct('complete',a.pct/100),
  (typeof WHOLE_MEANS==='string'?WHOLE_MEANS:'How far you have come toward who you are becoming.')+(a.say?' '+a.say:''));}
function stmkTipBe(a){
 var nm=a.be.nm||a.be.t;
 return stmkTip(nm?'Becoming: '+nm:'Who you are becoming',
  'The up arrow is the person you are becoming.'+(nm?(a.be.t&&a.be.nm?' '+a.be.t+'.':'')+(a.be.d?' '+a.be.d:'')
   :' Not named yet. Name them on the Avatar page.'));}
function stmkTipShed(a){
 return stmkTip(a.shed.nm?'Releasing: '+a.shed.nm:'Who you are releasing',
  'The broken figure is the person you are releasing.'+(a.shed.nm?(a.shed.d?' '+a.shed.d:'')
   :' Not named yet. Name them on the Avatar page.'));}
function stmkTipMask(s){return stmkTip(maskSay(s.m.nm)+', '+s.p+'%',stmkU('mask')+' '+maskSay(s.m.nm)+' reads '+s.p+' percent of the most it could.');}
/* WORDS DICTATION HID, OFF THE FACE AND INTO ONE MARK, 17 November, his own
   note on a screenshot: "there shouldn't be text here." Same move as
   the worked example chip, stShowChip, which stood above until it was
   removed on 1 December: the sentence (engine/sniff.js's maskedSay) is kept
   whole, never deleted, only moved behind a mark instead of printed as a
   paragraph of body text.

   AND THE MINI ONE WEARS IT BARE, 17 November, the same question as
   that chip. Two defects were here, both only on the mini view,
   because the Full Dashboard never renders this mark (dashTB, in stRender).
   The mark carries the hidden attribute when nothing is hidden, and
   .stmk-ex's own display rule beat that attribute, so a person who had said
   nothing at all saw "0 words hidden" standing alone on an empty canvas
   (measured on a blank profile and on a committed one, at 1600 and at 390).
   The rule in shell/head.html honours the attribute now. And when a word
   really is hidden, the mini shows the mark with no label (io), the symbol
   first and the count and the sentence behind it, the way Talk and
   Dashboard already stand on this view. */
function stMaskLabel(n){return n+(n===1?' word hidden':' words hidden');}
function stMaskHtml(io){
 var runs=maskedRuns(ST_TEXT), n=runs.length, say=maskedSay(runs);
 return '<button type="button" class="stmk-ex'+(io?' stmk-io':'')+'" id="stmask"'+(n?'':' hidden')
  +stmkTip(stMaskLabel(n),say)+' aria-label="'+esc(say)+'">'
  +'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6z"/></svg>'
  +(io?'':'<span id="stmaskn">'+esc(stMaskLabel(n))+'</span>')+'</button>';}

/* GAUGES. One ring per reading, the number inside it, flat
   strokes and no glow, after the owner's dashboard reference. Every ring's
   fill is the number it carries, the rule Field's ring already keeps. */
function stmkRing(cx,cy,R,frac,col,w,track){
 var C=2*Math.PI*R, f=Math.max(0,Math.min(1,frac));
 return '<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="'+(track||'var(--dim)')+'" stroke-opacity="'+(track?1:.42)+'" stroke-width="'+w+'"/>'
  +(f>0?'<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" '
  +'stroke-dasharray="'+(C*f).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 '+cx+' '+cy+')"/>':'');}
var STMK_DASH='<div class="st-mini-vis"><span class="stmk-dash">–</span></div>';
/* three even rows, a body with one place lit, the place word, a whole
   percent. The drawing and the hover are ui/map.js's bodyTop3Html, which the
   Body page's key (#bmkey, bmKey in ui/map.js, landed the evening of 21
   November) draws with too, so the two cannot disagree. Percent through bodyTop3's own
   pct('weight'), the same kind stmkPctText reads, 21 November, for the
   Field and Superego cards, so no card on this row prints a 0 to 10 decimal. */
function stMiniBody(r){
 var rows=bodyTop3(r); if(!rows.length)return STMK_DASH;
 return '<div class="st-mini-vis bt3-card" role="list">'+bodyTop3Html(rows)+'</div>';}
/* THE CARD, his order for it: the avatar's mark in the middle of a ring
   filled to the Whole, as one whole percent; the person being released on
   the left, in the broken figure the Avatar header draws for them (AVI_SHED),
   and the person being become on the right, an up arrow; both named on
   hover. No streak, no change since last time, and nothing in red: the ring
   is the accent and the two marks the quiet ink, so no colour on this card
   says loss. The marks stand at even distances either side of the ring, the
   standing symmetry ruling. */
var STMK_UP='<path d="M12 19.5V5.5M6 11l6-6 6 6"/>';
var STMK_SHED='<circle cx="12" cy="8" r="3.6" stroke-dasharray="2.2 2"/><path d="M5 20c.8-4 3.5-6 7-6s6.2 2 7 6" stroke-dasharray="2.2 2"/>';
var STMK_ME='<circle cx="12" cy="7" r="3.4"/><path d="M4.5 21c0-4.6 3.4-7.8 7.5-7.8s7.5 3.2 7.5 7.8"/>';
function stMiniAvatar(r){
 var a=stmkAvatar(r), CX=60, CY=44, col='var(--accent)';
 var mk=function(x,y,s,path,stroke){return '<g transform="translate('+(x-12*s)+' '+(y-12*s)+') scale('+s+')" fill="none" stroke="'+stroke
  +'" stroke-width="'+(1.6/s).toFixed(2)+'" stroke-linecap="round" stroke-linejoin="round">'+path+'</g>';};
 var hit=function(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="13" fill="transparent"/>';};
 return '<div class="st-mini-vis stmk-col stmk-av"><svg viewBox="0 0 120 92">'
  +'<g class="stmk-t stmk-av-shed"'+stmkTipShed(a)+' aria-label="Who you are releasing">'+hit(14,CY)+mk(14,CY,0.78,STMK_SHED,'var(--mid)')+'</g>'
  +'<g class="stmk-t stmk-av-whole"'+stmkTipWhole(a)+'>'+stmkRing(CX,CY,34,a.pct===null?0:a.pct/100,col,4.5)
  +mk(CX,CY-9,0.82,STMK_ME,col)
  +'<text x="'+CX+'" y="'+(CY+19)+'" text-anchor="middle" class="stmk-n" font-size="15">'+(a.pct===null?'\u2013':a.pct+'<tspan font-size="9" dx=".5">%</tspan>')+'</text></g>'
  +'<g class="stmk-t stmk-av-be"'+stmkTipBe(a)+' aria-label="Who you are becoming">'+hit(106,CY)+mk(106,CY,0.78,STMK_UP,'var(--mid)')+'</g>'
  +'</svg><span class="stmk-cap">Whole</span></div>';}
function stMiniMasks(r){
 var ms=stmkMasks(r); if(!ms)return STMK_DASH;
 var cells=ms.map(function(s,i){
  var x=i%2?96:20, y=i<2?30:80;
  return '<g class="stmk-t"'+stmkTipMask(s)+'>'+stmkRing(x,y,17,s.p/100,s.col,3.4)
   +'<g transform="translate('+(x-8.4)+' '+(y-8.4)+') scale(.7)" fill="none" stroke="'+s.col+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+s.m.ic+'"/></g>'
   +'<text x="'+(x+23)+'" y="'+(y+5.5)+'" class="stmk-n" font-size="16">'+s.p+'<tspan font-size="9.5" dx=".5">%</tspan></text></g>';}).join('');
 return '<div class="st-mini-vis" data-topmask="'+esc(ms[0].m.nm)+'"><svg viewBox="0 0 160 110">'+cells+'</svg></div>';}

/* THE SEVENTH CARD, 19 November, his words: "if the super ego button
   doesn't fit, use two rows." Same real reading the left rail's own
   Superego section already shows (ui/ui.js renderAmplifiers, AMP_FOUR),
   not a new number: the heaviest of the four defences the product
   tracks (AMPLIFIER filtered to those four names, read off BY[i].sq,
   the same registry weight every other mini card reads). Round FD, 21
   November, read AMPLIFIER directly instead (all six rows); that broke
   his 18 November ruling on the rail this card mirrors ("4 icons
   horizontal") without this card's own gate noticing, and is reverted
   here to stay the same four as the rail. */
/* STMK_SUPEREGO_FOUR, the four names this note described, stood here
   unread by any code; removed 12 December (R04) for the packed file's room. */

/* ---- the journal ---- */
function stRender(){
 var h=document.getElementById('story'); if(!h) return;
 if(typeof fsLand==='function')fsLand();
 /* FULL OR SIMPLE, SAID ONCE, before anything is measured: the Full view's
    left rail and right column take their own tracks off the row (shell/head.html,
    st-full: --j-l and --rtrack, and no width is typed here), so the
    chart below must be sized on the row it will actually have. Only on the
    Journal itself, because stCommit can redraw this page from another tab
    and the class must not outlive stRailClear there. */
 document.body.classList.toggle('st-full',!!STV.dash&&S.tab===TAB.STORY);
 /* and the bar says Story or Reflect off the same STV.dash, 4 December:
    anything that sets STV.dash and renders without a tab change still
    repaints the bar (tabLitPaint, ui/panels.js) */
 if(S.tab===TAB.STORY&&typeof tabLitPaint==='function')tabLitPaint();
 stOwn(); stDraftBack();
 var p=ST_PARSED;
 /* THE FIVE MINI PICTURES READ THIS, 10 November. One compute() for
    Compass, Boundary, Body, Field and Avatar below, the same reading
    every other panel on this page already reads off, not a sixth call
    for a sixth picture. */
 var r=compute();
 /* A WORKED EXAMPLE IS SHOW ONLY, ruled 16 October (engine/showonly.js). Its
    bank, its vault and its imprints are the reading and all of them stay.
    The journal is where a person's own words are read, so on an example the
    box, Talk, Record, Source AI's question and Commit are the one preview
    line in their place (showNote, ui/personas.js). It was a box that took a
    whole story and then refused it at Commit, which is a control that looks
    like it works until the moment it does not. */
 var show=showOnly();
 /* THE ONLY TWO ICONS, AT REST, 10 November. His words, naming exactly
    what the hero view may show: "the talk icon... the dashboard... these
    are the only icons on the screen. Everything else is conversational
    between me and Uni." Source AI's own question line and the keyboard
    plus commit bar are what read as a text chat and a third control to
    him; they still exist and still work (the crisis door is untouched,
    below), they are only hidden by CSS, shell/head.html's own
    body.tab-story:not(.st-full) #stjr.st-rest rules, while nothing is
    actually happening. The moment any of the four below is true, a
    person is already past "at rest" and into the conversation itself,
    so the ordinary UI is exactly what belongs back on screen. */
 /* AND AT REST MEANS NOTHING HAS BEEN SAID YET, caught by tests/sound.js's
    own real-browser round: a voice turn lands (srcTurnCommit, above,
    which writes ST_TEXT) and the person then presses the real Commit
    button to write it, exactly the one door "everything else is
    conversational between me and Uni" describes. !ST_TEXT is that
    fourth condition: the instant a turn has landed, or a person typed,
    this is no longer rest, it is the conversation he named, and the
    ordinary controls (Commit among them) are what belong back on
    screen for it. */
 /* a box opened elsewhere is not carried onto this screen: the keyboard, pressed here, is the only one */
 if(!STV.dash&&!STV.crisis)STV.typed=false;
 var heroRest=!STV.dash&&!STV.typed&&!ST_LISTEN&&!STV.crisis&&!ST_TEXT;
 /* THE FACE'S OWN FIELD CARRIES NO TEXT AT REST ON THE DASHBOARD, REVERSES
    16 November, round of 16 November (tonight), his words, on the Full
    Dashboard: "there should be no text where there's just source AI. So
    that whole field is just for source AI, absolutely no text. Text is
    for the text box." dashTB names the one state the rest of this
    function and srcPaint both read for it: the Full Dashboard's own
    conversation view, STV.dash&&STV.chat, never the hero or a worked
    example. See the comment at #sttype below for what moves. */
 var dashTB=STV.dash&&STV.chat;
 var out='<div class="st-flow'+(STV.dash?'':' st-simple')+(cqBare()?' cq-bare':'')+'" id="stflow" data-focus="'+STV.focus+'">'
  /* ---- the write column: the journal, with Source AI inside it ---- */
  +'<div class="st-colw">'
  +'<div class="st-pan st-jr'+(STV.chat?' st-chat':'')+(heroRest?' st-rest':'')+'" id="stjr">'
  /* SPEAK BECAME RECORD, AND IT CARRIES ITS STATE.

     Speak is what you do, record is what the control does, and the ruling
     everywhere else in this product is that a menu word describes exactly
     what the thing does. The dot says which mode you are in without reading
     the label: green while it is recording, red while you are typing.

     THE EYEBROW AND THE LINE UNDER IT ARE GONE, round LO, his words: "I want
     to remove the text saying the day and re remove the recording sends the
     audio to browser. Just get rid of that text." The eyebrow read "The day";
     the box keeps it as its accessible name, which nobody sees and a screen
     reader needs. The line read "Recording sends the audio to your browser's
     speech service. Typing does not leave this device." It was put there
     because that is true and was nowhere else, and it is still true: browser
     speech recognition is a network service and the audio reaches the
     browser vendor. So the fact moved rather than went. It is in the
     button's own tooltip, on the one control that sends the audio anywhere,
     and it is off the page. */
  /* the live dot came up here with the name, see srcPaint: it breathes while
     the question box is idle and holds lit while it reads, and it sits beside
     the word it was always beside. */
  +'<div class="st-hd">'
   /* THE JOURNAL MARK IS GONE FROM THIS HEADER, round of 29 October, his
      words: "the icon for journal and the text journal remove." Talk takes
      its place on the left; Dashboard keeps the right. stMark('j',...) is
      still the Discover door's own name elsewhere (TABDEF, the section
      itself), only this panel's own repeated word is cut. */
   +'<div class="st-hdbtns">'
   /* CHAT, THE ONLY CONTROL ON THE LEFT, round of 29 October, name changed a
      second time the same day: "the talk button, you're going to change to
      chat," looking at the new text window it opens onto (see the ruling at
      srcThread). Still the same control that starts or stops the
      microphone (stMic); the word changed, not the wiring. The clock and
      the dot are unchanged. */
   /* NO TITLE WHILE LISTENING, found 28 November chasing a real talksilence.js
      failure: a title makes this button a hover carrier for TIP (ui/tip.js),
      and a press that leaves the pointer resting here, the ordinary case for
      a real click, reopened TIP's own panel on this exact text within its
      380ms hover-intent window, which is the thing the title was already in
      aria-label to replace for a screen reader. The icon's own 'on' class
      and the live dot already say listening to a sighted eye; the hover
      explanation of how to stop is only worth having before a person has
      started, so it is only a carrier then. */
   /* OVERRIDDEN, 1 December: his words, "the talk icon, we want to remove
      entirely... clicking on source will activate it." #stmic (the talk
      bubble, built 10 November) is gone. Starting and stopping listening
      is the Source face's own job now, wired on #stfacebtn (see the
      st-glow markup and stWire below); the live dot that lived here
      (green while recording, red while typing) moved with it, as .on on
      the same wrapper. stmicElapsed/stMicFmt/stMicTick stay defined and
      reachable, unused, same discipline as every other retired control
      in this file. */
   /* THE DOT IS GONE, round of 29 October, his words: "the chat icon still
      looks really boring, get rid of the blue dot next to it." .src-live
      was the live breathing dot beside Chat, tied to Source AI's own
      hearing state (srcHearing below). Nothing else showed that state, so
      removing it is a real loss of a signal, not only a cosmetic one, and
      is his call to make, taken as said. */
   /* THE KEYBOARD MOVES UP HERE, BESIDE TALK, 14 November. His words, on a
      screenshot of this exact screen with the keyboard icon circled at the
      bottom: "Get rid of that keyboard icon at the very bottom, move that
      to the upper left." It was centred under Uni in .st-bar (10 November
      ruling, see the now-superseded CSS at #sttype in shell/head.html);
      now it is the second control in .st-hdbtns, beside Talk, the same
      upper-left group the Dashboard door's own comment already calls out
      as the "left" side. The gate is unchanged from .st-bar's own copy of
      it: hidden when voice cannot run, during crisis, or when neither door
      is open (STV.novoice||STV.crisis||!(STV.chat||STV.typed)). The 10 Nov
      "no third icon at rest" ruling still holds, now enforced in CSS on
      this new location (see the rest-hiding rule at .st-hdbtns #sttype in
      shell/head.html) rather than by sitting inside the bar that rule used
      to hide whole. */
   /* ON THE DASHBOARD THIS IS ALSO "CLICK ON IT", 16 November (tonight).
      His own words wanted a click on the face's own field to reveal the
      text box and what it reads off the person's words; this is the one
      control already there that opens that exact box (see dashTB in
      stRender and in srcPaint), so it carries both jobs rather than a
      second, invented one, and its own name says the Dashboard job while
      it is doing it: "your words" and what reading them means, not
      "type", since typing is only one of the two doors into that box
      here (voice is still the other). Hero and the crisis/novoice legacy
      box keep the wording they already had. */
   /* OFF THE STORY TAB, 4 December, his words on the mini dashboard: "This
      is going to be purely conversational. So we're going to get rid of the
      keyboard... All those items will be in the dashboard." The mini view
      (!STV.dash) draws it only while STV.typed, which nothing on Story can
      set any more: a box opened on Reflect and carried here by the Story
      door still has its Close. Reflect (STV.dash) is unchanged.
      SAFE FOR THE CRISIS DOOR AND FOR NOVOICE, read before this line was
      written, because hiding this control once already broke both (1bfa921c,
      3 December). Neither presses #sttype: crisisTalk (ui/crisis.js) and
      stVoiceCant (below) set STV.chat false themselves, and this button was
      never drawn in either state (the STV.novoice||STV.crisis gate below).
      What broke on 3 December was display:none on .st-ed, the box itself,
      which this does not touch. */
   +(STV.novoice||STV.crisis||!(STV.chat||STV.typed)||(!STV.dash&&!STV.typed)?''
    :'<button type="button" class="st-type" id="sttype" aria-expanded="'+STV.typed+'" aria-label="'
    +(dashTB?'Your words':'Type instead')+'" title="'
    +(dashTB?(STV.typed?'Close. What is here stays in the entry.':'See your words and what is being read from them, or type instead of speaking.')
     :(STV.typed?'Close the box. What you typed stays in the entry.':'Open a box to type in, in place of speaking.'))+'">'
    +'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">'
    +'<rect x="2" y="5.5" width="20" height="13" rx="2.6"/><path d="M6 10h1M9.5 10h1M13 10h1M16.5 10h1M7 14h10"/></svg>'
    +'</button>')
   /* JOURNAL ROUND 3: the Talk button beside the keyboard, top right of the column (the approved comp).
      The keyboard turns the column into the journal page; Talk brings CQ back and listens. */
   +(STV.dash&&!STV.novoice&&!STV.crisis?'<button type="button" class="j3-talk'+(STV.typed?'':' on')+'" id="j3talk" aria-label="'
    +(STV.typed?'Talk. SeaQ comes back and listens.':'Talk to SeaQ')+'" title="'+(STV.typed?'Talk. SeaQ comes back and listens.':'Talk. SeaQ listens for what you carry.')+'">'
    +'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 10v4M8 8v8M12 6v12M16 8v8M20 10v4"/></svg></button>':'')
   /* THE DASHBOARD DOOR MOVES INTO THE LEFT CLUSTER, 1 December. His words:
      "the mini dashboard icon to the right of source, we're going to move
      that to the left." It was a sibling of .st-hdbtns, pushed right by
      .st-hd's own space-between (29 October, kept .st-hd's layout honest
      once Talk and Dashboard both lived on the left for a spell); now it
      is the third button inside .st-hdbtns, after the keyboard, so .st-hd
      goes back to holding one child. Its own history: his 20 September
      "THE AVATAR IS THE DASHBOARD" ruling, the 9 November "minimize" word
      swap, and the 30 November restoration after Discover's split ("after
      the intro animation, it should land on the mini dashboard... bring
      that mini dashboard button back") all still hold; only its seat in
      the row moved. */
   /* AND GONE FROM BOTH VIEWS, 4 December, two of his rulings the same
      night. On the main dashboard: "we want to get rid of the minimize
      icon" (f8eb9721 hid it there in the shell, body.st-full #stdash,
      while another seat held this file). On the mini dashboard, now the
      Story tab: "we're going to get rid of the dashboard icon... All those
      items will be in the dashboard." With neither view showing it, the
      button and its onclick were drawn only to be hidden, so both are cut.
      Full opens from the Reflect door on the bar (TAB.REFLECT,
      engine/core.js) and Story's own door, or the brand mark, comes back.
      The shell rule stays, inert, the one place the Minimize ruling is
      written beside its CSS. */
   +'</div>'
  +'</div>'
  /* SOURCE AI AND THE JOURNAL'S MENU CHANGED PLACES, round LO, his words: "I
     want you to swap the main journal menu with the source AI question." The
     column read Source AI, then the journal's own top line with Record on it,
     then the box. It reads Record, then Source AI, then the box now, so the
     question sits straight over the place it is answered. Source AI came
     inside the journal's panel to do that, and it wears its own ground, the
     same sunk ground as the box and the chart, because he asked for it to
     read as a display: "right now the source scripted area is on gray ... I
     want it to have its own black background."

     It keeps its id, #stsrc, and its one speaking line, so a screen reader
     still hears only what it says. HT in TASKS.md put it above the journal,
     "above the journal part will be a prompt engine", and it is still above
     the part a person writes in.

     ROUND LV WRAPS IT IN ITS OWN HALO. His words: "I want that location to
     feel like it's alive and innovative... a different nature to it... pull
     elements from the field style... to give this a more animated, alive
     feel." Not the field's canvas, which has no business on a page a person
     is writing in: its aesthetic, see the CSS at .st-glow. The wrapper is
     the only change here; #stsrc keeps its id, its aria-label and its one
     spoken line exactly as they were, so nothing that already reads it has
     to change. It has to be a real element and not a third pseudo on .st-pe,
     because that panel already spends both of its own, ::before and
     ::after, on the passing light and the scan; see the same CSS. */
  /* ROUND PW PUT THE FIELD ON ITS FLOOR, srcComb and the CSS at .src-comb,
     removed R04 P0-02, 12 December (the note above SRC_SHOWN below in this
     file has why). It was a sibling of #stsrc and not inside it, for the
     reason the halo is: srcPaint rewrites #stsrc on every key, and the
     floor was painted once a render. srcLock puts every loop in here on
     one clock. */
  /* THE EYEBROW IS GONE, round of 29 October, his words: "get rid of that
     text that says talk." The Talk button named on the left is the label
     now; Source AI's own line carries no second name above it. */
  /* THE GRADIENT BAR UNDER SOURCE AI IS GONE, round of 29 October. A second,
     separate rainbow element from the per-word floor strip cut 28 October
     (srcComb's seat-colour gradient, not the trace canvas): missed twice
     before a photo made it obvious it sat right over the reply box. His
     words both times were "get rid of those rainbow colours," and this is
     the one that was still there. srcComb() stayed defined after this cut,
     until R04 P0-02, 12 December removed it outright: this was its last
     call, and nothing had called it since. */
  /* THE GLOW LEAVES ENTIRELY WHILE TYPING, 14 November. His words, on the
     same screenshot as the keyboard move above: "When I press that
     keyboard, it takes me to just a type display only, no visual design.
     This is my typing journal." STV.typed used to only ADD the box beside
     Uni's still-visible glow (4 November, "the typing panel... to the
     bottom of the journal," additive by design back then); this is him
     overriding that for the glow specifically, not the box's own gate
     below (.st-ed stays additive to the crisis and novoice doors, which
     this does not touch). The whole .st-uni/#stsrc/live-caption block is
     cut from the markup, not merely hidden by CSS, so stUniSync's own
     document.getElementById('stuni') genuinely finds nothing and parks
     her (see the root-cause fix at stUniSync, same date) rather than a
     canvas sitting invisible and still animating underneath.
     NOT ON THE DASHBOARD, 16 November (tonight), dashTB above. She is the
     centrepiece there (the standing avatar ruling) and does not leave the
     screen just because the text box behind her opened; only #stsrc's own
     content, never her canvas, is what the rest of tonight's change gates
     on dashTB. Hero and the crisis/novoice legacy box are untouched: for
     them this still cuts the whole block exactly as it did before. */
  /* AND A WORKED EXAMPLE KEEPS HER BOX, 17 November, his report: "source ai
     not loading in big dashboard", off Sofia's Dashboard. This ternary put
     the example's note where the whole .st-glow block goes, #stuni with
     it, so on every example the face had no host to mount into and
     stUniSync found nothing and parked her: measured, #stuni null in the
     document and #srcface hidden in the parked widget in document.body,
     on this build and on 1232842d alike. The note is kept, it is what says
     an example runs nothing; it takes #stsrc's place under her, and #stsrc
     stays out because the question it carries is asked of the person's
     own record and an example answers nothing. On the Dashboard the note
     is still the same compact chip tonight's widget-redesign pass built
     (stShowChip), full text elsewhere (showNote); only the host div is new.
     UPDATE, same day: the mini view wears the same chip with no word on it
     (stShowChip's io), so the paragraph is gone from this page in both.
     AND THE CHIP IS GONE, 1 December, his words on screenshot 119, the
     Example mark under the sphere: "it's junk." Removed from both views,
     with stShowChip, which had no other caller. The disclosure it carried
     is not lost: the profile picker names a worked example as one ("Marcus,
     example") on every page, and an example still refuses every write
     through showRefuse, which says why in status() at the press. */
  +(show?(STV.dash?'':stTalkBtn()+stKeyBtn())+'<div class="st-glow"><div class="st-uni" id="stuni" aria-hidden="true"></div>'
    +stHelloHtml()+'</div>'+(STV.dash?'':stQrLaunch())  /* a worked example had no symbols; they are always there (25 December) */
   /* THE TEXT SCREEN HOLDS SOURCE AI'S LINE, 17 November, his words, on the
      reply printed loose under the face: "The text that pops up on the
      screen doesn't belong on the screen. It belongs on the text screen."
      The hero view's typing display cut the whole glow, #stsrc with it, so
      there was no place in it for a reply to go. It gets the bare host back,
      no glow and no face, so the 14 November ruling above (this is a typing
      journal, no visual design) still holds: the one thing in it that is not
      the person's words is the marked reply, and head.html hides every
      other row srcPaint puts here in this view, as ruled on 10 November. */
   /* AND THE CIRCLE LEAVES THE TEXT SCREEN IN THE DASHBOARD TOO, 17 November,
      his words, on the Dashboard's typing display with the small circle above
      the panel, circled in red: "in the text display, we want to get rid of
      source AI." The 16 November ruling above kept her there; this overrides
      it. The host for the reply and the verdict rows stays, because that is
      the text; the face does not. */
   :(STV.typed&&!STV.dash?(STV.chat?'<div class="st-pe" id="stsrc" aria-label="Question"></div>':''):(STV.dash?'':stTalkBtn()+stKeyBtn())+'<div class="st-glow">'
  /* UNI IS THE CHARACTER, AND SHE STANDS ON TOP, 8 November. His words,
     direct: "swap the character in the text field, put the character on
     top." She used to sit under the question, #stsrc, which put the
     ground a person writes toward above her and left her as a tall box
     filling whatever space was left (round TF: "wire in Uni into the
     dashboards. Replace the dashboard small with Uni"). That round still
     holds, the order it put her in does not: #stuni is first in the
     markup now, #stsrc after it, so the character is what a person sees
     first and the ground she answers on sits under her, the same relation
     the Source AI mockup he sent draws (SOURCE_AI_V10_STORY_SIGNALS_LOCAL,
     "Source AI" over the orb). #stuni is still a sibling of #stsrc and not
     a child of it, because #stsrc's own innerHTML is rewritten on every
     keystroke (srcLand/srcPaint above) and a mounted canvas living inside
     that would be destroyed and rebuilt on every key. uniMount is called
     once, after this whole panel lands, at the foot of stRender. */
  +'<div class="st-uni" id="stuni" aria-hidden="true"></div>'
  +stHelloHtml()
  +'<div class="st-pe" id="stsrc" aria-label="Question"></div>'
  /* WHAT YOU ARE SAYING, WHILE YOU ARE SAYING IT, round of 29 October. His
     words: "I should see my input as I'm talking." Not the reply box, which
     a normal speech conversation has no reason to open (see stMic and
     srcTurnCommit): the words a sentence is still becoming, read straight
     off the speech service's own interim result, shown and gone the moment
     that sentence finalises and lands as a real turn. aria-live so a screen
     reader hears it grow the way a sighted ear does. */
  /* NO WORD AT REST, 18 November, his words, circling the italic "Listening"
     under the circle: "there should be no text on that screen. That's a
     bug." The caption was the one place the person's own interim words
     show, and it fell back to the literal word "Listening" whenever
     nothing had been said, so a screen with nothing on it carried Source
     AI's own word for as long as the microphone was open. It prints the
     person's words now and nothing else. The element stays, empty, and
     .src-livecap holds its one line of height (shell/head.html), because
     the caption is the only thing under the circle and taking it out of the
     flow moved the circle and the buttons round it by 13 pixels on every
     sentence, measured. Whether the microphone is open is said to a screen
     reader through #micsay (micSay, below), never on the page. */
  /* AND NOT EVEN THE PERSON'S WORDS, 1 December. OVERRIDDEN: the 29
     October "I should see my input as I'm talking". His words on the live
     mini dashboard, "test test test test test can you hear me" struck
     through in red under the face: "Any information that I say that the
     sniffer catches should show up in my imprints, not on the screen." So
     the caption prints nothing on either view. What is heard is untouched:
     ST_LIVE is still kept, a finalised sentence still lands as a turn
     (srcTurnCommit) and the imprints fill from it as before; only the
     printing of it went. The empty element stays for the 18 November reason
     above, the one line of height that keeps the circle still. */
  +(ST_LISTEN?'<p class="src-livecap" id="stlivecap"></p>':'')
  +'</div>')
  /* THE QUICK RELEASE LAUNCHER SITS UNDER THE ORB, 13 December. See
     stQrLaunch below for the ruling; it is '' in every state but the Story
     simple conversation, so it draws under CQX and nowhere else. */
  +stQrLaunch()
  /* THE FETTERS LIGHT UP IN THE PERSON'S OWN SENTENCE.

     The sniffer already names every word it is reading and which seat that
     word belongs to, and none of that reached the page: a person watched a
     counter say "14 tagged" with no way to see which fourteen. A textarea
     cannot carry colour, so the highlight is a layer behind it holding the
     same text at the same metrics, and the textarea's own text is
     transparent with only its caret showing. */
  /* TALKING, THE BOX IS A REPLY LINE AND NOT A SECOND ENTRY. The whole entry
     is still ST_TEXT and a reply is appended to it, see srcChatSend, so the
     big box steps aside rather than standing beside a copy of itself, and
     Talk pressed again puts it back holding every reply as its own line. */
  /* IS THIS A CRISIS, TALK IT THROUGH, 16 October (ui/crisis.js). His words:
     "It's always a story." The person chose to talk it through, so the box
     says what it is for in one line above it, until the entry is committed.
     A note and not the box's own text: words put in the box would be read
     and committed as if the person had typed them. */
  /* AND THE WAY BACK TO THE NUMBERS, from the review of these screens: Talk it
     through landed on the full Story page and the three numbers were behind a
     panel that had shut, with no way back to them short of the profile menu.
     Reach someone now stands beside this line and beside Commit while the
     line is up, and opens the same panel on the numbers (crisisReach,
     ui/crisis.js). It is only a door: nothing here reads the box. A sibling
     of the line and not inside it, so the line's own words stay its words. */
  +(STV.crisis&&!STV.chat?'<div class="st-crxrow">'
    +'<p class="st-mask st-crisis" id="stcrisis" role="note">'+esc(CRISIS_SAY.story)+'</p>'
    +crisisReachBtn('st-crxline')+'</div>':'')
  /* THE REPLY LINE IS GONE, round of 29 October, his words: "let's get rid
     of the text field entirely. Get rid of the text field, the arrow plus
     clear. This is going to be a conversation dashboard." #stcin and
     #stcsend stood for typing a reply by hand; there is no hand typed
     reply any more, voice is the only door a turn comes through
     (srcTurnCommit, stMic). srcChatSend(), SRC_CDRAFT and srcChatWire()
     stay defined, reachable only from the legacy !STV.chat box below,
     which this build never renders outside a test forcing that state. */
  /* THE KEYBOARD IS A PANEL NOW AND NOT A SWAP, 9 November. His words: "the
     keyboard starts off closed, and it does not move the screen... fix
     Uni's height and fix the keyboard height." It used to render on
     !STV.chat alone, and STV.chat went false from more than the keyboard
     icon: the crisis flow sets it directly (crisisTalk, ui/crisis.js), and
     tests/srcchat.js's own round-trip check does too, straight at STV.chat,
     never touching STV.typed, and still expects the box. So the condition
     stays !STV.chat, widened rather than replaced: !STV.chat||STV.typed.
     Every existing door that set STV.chat false to reach this box still
     does; the keyboard icon is a second, independent door onto the same
     box, through STV.typed, which stType (below) now owns alone. Pressing
     it no longer touches STV.chat at all, so the thread and Uni stay
     exactly as they were; before this fix it still flipped STV.chat off
     too, which is the reflow he is naming, Uni and the thread swapped out
     for this box. tests/srcchat.js's "Record is there from the start, with
     no toggle and no write box" check is what holds the box absent on
     ordinary arrival (STV.chat true, STV.typed false, neither door open),
     unchanged by this. Uni no longer needing the box's absence to keep her
     own size (her #stflow.st-simple .st-chat .st-uni rule above is a fixed
     height now, not flex-shared) is what makes a conditionally rendered
     box safe to reintroduce here: it can still come and go in the DOM,
     nothing else moves when it does. */
  /* ONLY THE KEYBOARD'S OWN DOOR GETS THE COMPACT HEIGHT. The crisis flow
     reaches this same box through !STV.chat alone, STV.typed untouched,
     and a person talking through a crisis needs the room the box always
     had (min-height:260px), never a 128px strip sized for a mini-view
     keyboard. The 'open' class (and the shell's compact CSS keyed on it)
     is only added when STV.typed is what opened it, so the crisis box's
     own size is exactly what it was before this round. */
  /* THE DASHBOARD BOX IS NO LONGER ALWAYS THERE, REVERSES 16 November.
     That round's own ruling is right above, kept for the record: "There's
     a text field that should not be there... this text box should be a
     full typing text box. Where's my keyboard?" and it put this real box,
     holding ST_TEXT through the same oninput as the keyboard's own box
     always used, where .src-mine, a read only div, used to sit under the
     face. That stood until tonight, 16 November, the same day, a new
     screenshot, his words crossing both this box and #stsrc's own content
     out in red: "there should be no text where there's just source AI...
     Text is for the text box. If I click on it, then that should have the
     AB text, and that should actually show what text of mine is being
     sniffed and turned into process." A new instruction is new
     information and not a challenge to the old one (CLAUDE.md, 15
     November), so the change is made rather than argued with: the box
     this round put here stays the real box it already was, only it no
     longer renders by merely being on the Dashboard. STV.dash&&!show is
     gone from the condition below; what is left, !STV.chat||STV.typed, is
     exactly the crisis/novoice box and the keyboard's own door, the same
     two doors the hero view already answers to. The keyboard icon
     (#sttype below) is that door on the Dashboard now too, never a third
     one invented: pressing it is "clicking on it" in his own words, the
     one real, labelled, already-visible control this page had for
     exactly this before tonight (14 November). What changes alongside it,
     so the box is not merely emptier but the real diagnostic view he
     asked for, is in srcPaint: see dashTB there. */
  +(STV.dash&&STV.typed?'<p class="j3-q">What stayed with you today?</p>':'')
  +((!STV.chat||STV.typed)?'<div class="st-ed'+(STV.typed?' open':'')+(dashTB?' dash':'')+'"><div class="st-hl" id="sthl" aria-hidden="true"></div>'
    /* inputmode and enterkeyhint name the phone's keyboard outright, the
       text one with a return key, since a textarea is where a newline
       belongs; autocapitalize because a story is sentences */
    +'<textarea id="sttext" class="st-ta" spellcheck="false" aria-label="The day" inputmode="text" enterkeyhint="enter" autocapitalize="sentences" '
    +'placeholder="What happened. Write it the way you would say it out loud.">'+esc(ST_TEXT)+'</textarea></div>':'')
  /* ONE LINE TO WRITE ON, THE JOURNAL'S OWN (round 3): type and press Enter, or speak. Only in the journal page, never beside CQ. */
  +(STV.dash&&STV.typed?'<div class="j3-in"><input id="j3line" type="text" autocomplete="off" enterkeyhint="send" placeholder="Write a line and press Enter" aria-label="Write a line and press Enter">'
    +'<button type="button" class="j3-b mic" id="j3mic" aria-label="Speak it instead" title="Speak it instead. Press again to stop."><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 9v6M12 6v12M17 9v6"/></svg></button>'
    +'<button type="button" class="j3-b go" id="j3go" aria-label="Add it to your journal" title="Add it to your journal (Enter)."><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 5v7a3 3 0 01-3 3H5"/><path d="M9 11l-4 4 4 4"/></svg></button></div>':'')
  /* WORDS DICTATION HID BEHIND STARS, said under the box they are in, round
     QR. His own story arrived with whole words turned to stars by the speech
     service and nothing on the page said so. The sentence and the rule are
     the engine's (maskedRuns, maskedSay in engine/sniff.js); this is only
     where it is shown. role=note, not a live region: the status line already
     speaks once when a recording brings stars in, see stMic. */
  /* THESE TWO NOTES LEAVE WITH THE GLOW TOO, same 14 November round: "no
     visual design" is read as the whole panel, not the glow alone, so the
     stars note and the aside note (both already conditionally hidden on
     their own content) are also cut from the markup while STV.typed, the
     same way .st-glow above is.
     AND ON THE DASHBOARD, NEVER AT REST, 16 November (tonight). dashTB
     above. Tonight's own ruling is "absolutely no text" in the face's
     field, which this note sits in under the box; it is not one of the
     three things requirement 3 of tonight's change names for the opened
     box (the marked words, the chain line, the verdict panel), so rather
     than invent a reason to keep it, it stays off on the Dashboard
     outright, open or shut, and keeps its hero behaviour exactly as it
     was: cut only while STV.typed there. */
  /* THE MARK ALONE ON EVERY VIEW, 18 November: the Dashboard still printed
     the count and the word ("1 word hidden") beside it, the paragraph sized
     habit he struck on the mini view. Symbol first, the sentence behind it. */
  /* and not beside CQ's symbols on the talk page: he did not like "3 words hidden" standing there, 25 December */
  +((STV.typed||dashTB||STV.chat)?'':stMaskHtml(true))
  /* WHAT WAS READ AND NOT COUNTED, said under the box it is in, S5 of the 9
     October sniffer audit. A word said with a no and a word about someone
     else are drawn set aside in the sentence, and an exclusion nobody can
     read is a silent one. This is the place the page already says what the
     reading cannot use, the stars line above, and it takes the same shape:
     the engine's one sentence (asideOf, asideSay in engine/sniff.js), each
     quote with what "not counted" means beside it, and nothing at all when
     nothing was set aside. It is a sentence and not a count, so it is not
     the counter round HS took off this place. */
  +((STV.typed||dashTB)?'':'<p class="st-mask" id="staside" role="note"'+(stAsideSay()?'':' hidden')+'>'
   +esc(stAsideSay())+'</p>')
  /* THE COUNTER UNDER THE JOURNAL IS GONE. Round HS, his words: "under the
     left window it says two words zero tag get rid of that so it's never
     there" It read "2 words, 0 tagged". The word count is a number nobody
     acts on, and what the sniffer tagged is already shown twice: lit in the
     sentence itself, and counted on the Commit button beside it. Reproduced
     before it was cut, on the blank profile, by typing two words. The spacer
     keeps the two buttons at the right edge where the counter pushed them.
     The prototype this page is ported from put a word count back here, and
     it stays out: the ruling is his and names this exact place. */
  /* COMMIT STANDS WHERE THE BANK IS ON SCREEN, round of 29 October, his
     words: "the commit button should be on the bank." Dashboard shuts the
     bank away in simple mode (his own earlier ruling, "when I land on this
     page it starts off in simple mode"), and a button nobody can reach is
     not moved, it is lost: caught by tests/srcchat.js timing out on a
     hidden #stapply before this read STV.dash. So Commit lives here,
     exactly when there is no bank on screen to carry it (!STV.chat, the
     crisis door's own contract tests/onboarding2.js holds, or
     STV.chat&&!STV.dash, simple mode); the bank carries it itself, below,
     the moment STV.dash opens it. One #stapply at a time, never both,
     never neither.

     CLEAR IS GONE, round of 29 October, the same line as the text field:
     "get rid of the text field, the arrow plus clear." Clear wrote ST_TEXT
     back to empty; there is no hand typed text to clear any more, only
     turns landed by srcTurnCommit. */
  +'<div class="st-bar'+(STV.crisis&&!STV.chat?' st-bar-crx':'')+'">'
   /* the second door, at the foot, where the person finishes: see the crisis
      line above. */
   +(STV.crisis&&!STV.chat?crisisReachBtn('st-crxbar'):'')
   /* TYPE INSTEAD'S OWN BUTTON MOVED OUT OF THIS BAR, 14 November, see the
      long comment at #sttype in .st-hdbtns above, where it now lives. This
      bar used to centre it under Uni; the bar itself, stType and the box it
      opens (#sttext, below in .st-ed) are otherwise unchanged. */
   /* AN ARROW, NOT THE WORD, 9 November, his words on this exact screen:
      "replace the commit button with an arrow." aria-label carries
      "Commit" so nothing a screen reader hears changes; the count, when
      there is one, stays as a small badge the same way the Archive
      button beside it already carries one (#stvn above), rather than
      vanishing with the word.

      THE BADGE NAMES ITSELF NOW, 11 November, the UNPACK rule (2 October,
      "a label, symbol, sign or number never stands alone"), found on a
      real screenshot: a sighted person saw only a bare number beside an
      arrow, with no visible word for what it counted. aria-label already
      carried the meaning but only to a screen reader; title is the same
      sentence as a real tooltip, which unpack.js's own rule already
      accepts ("the term is inside a carrier whose tooltip is that
      sentence") for a term in the table, so the same shape is used here
      for a count. */
   /* AND NOT ON THE STORY TAB'S CONVERSATION, 4 December, same words as
      the keyboard: "we're going to get rid of the commit icon... All those
      items will be in the dashboard." A turn said on Story stays in the
      entry (ST_TEXT, kept by stDraft) and Reflect's bank commits it. So the
      mini view's conversation, STV.chat with no box open, draws none; the
      box doors keep theirs, because a person who can only type has to be
      able to finish: the crisis door and novoice (!STV.chat), and a box
      opened on Reflect and carried here (STV.typed). "Never neither" above
      holds everywhere but the one view he asked to carry nothing. */
   +(STV.dash||(STV.chat&&!STV.typed)?'':'<span class="st-ct" aria-hidden="true"></span>'
    +'<button class="btn pri st-send" id="stapply" aria-label="Commit'
    +(p&&p.imprints.length?', '+p.imprints.length+' imprints':'')+'" title="Commit'
    +(p&&p.imprints.length?', '+p.imprints.length+' imprints found in your words':'')+'"'+(p?'':' disabled')+'>'
    +'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">'
    +'<path d="M5 12h14M13 6l6 6-6 6"/></svg>'
    +(p&&p.imprints.length?'<b class="st-sendn">'+p.imprints.length+'</b>':'')
    +'</button>')
  +'</div>')+'</div>'
  +'</div>'
  /* ---- the read column: the instrument, the list, then Commit ----
     SWAPPED BACK, round of 29 October, second pass. The round before this
     one put the list above the chart; looking at it built, his ruling
     reversed: "reverse or swap the location of the analyzing layer and
     the imprints... make sure their associated buttons are with them."
     The analyzing layer is the chart (it reads the lanes), so it goes
     back on top; the pills list goes back under it. Each panel is still
     its own self-contained block, icon row included, so swapping their
     order here is all swapping them takes: nothing moved out from under
     either one's own buttons.

     THE ICONS CANNOT LIVE INSIDE #stlshd ITSELF. stListPaint() owns that
     element and rewrites it, text and all, on every repaint (a sort, a
     vault toggle, a fresh render): anything static put there is gone the
     first time the list repaints. .st-lsico is a sibling wrapper, never
     touched by stListPaint, so the icons are a fixture of the panel and
     not of the list. Same lesson .st-chd already stood on: an element a
     renderer owns is not also a shelf for something else to sit on. */
  /* ---- the chart left this column entirely, 9 November. ----
     His words: "the imprints detector, which takes up the top half of
     that column, now moves to the lower left... near the lower left
     bottom of the left rail." #stch no longer builds here; stImpDetHtml
     and stImpDetMount below build and place it, and ui/stdash.js's own
     rail gives it a host above the Boundary/Compass pair. What stays in
     this flow, the list and Commit, moves in with the release column,
     his own next sentence: "the imprints themselves... shows up to the
     bank. From there, the user can commit those patterns to the bank or
     select a 100 to run immediately. And the release." So .st-colr is
     gone; .st-colx carries both, and keeps the id its rail section had
     for the release half. ANALYTICS PREVIEW AND LAWS NOTICED stay gone
     from it too, round of 29 October, his words: "get rid of the
     analytics preview button... get rid of the laws notice that."
     stAnaHtml() and stLawHtml() stay defined, only the calls here are
     cut; nothing else in the product reached them through this column. */
  /* .st-colx SPLITS IN TWO, 10 November, his words: "I want to do a
     mock-up with the imprints as a third column, release as a fourth
     column... make the uni column and the imprint columns 2 and 3 the
     same width." .st-colb carries the list alone now (the old .st-colr
     name stays retired, see the ruling at .st-colx above, so this is a
     new name and not that one back); .st-colz is Release's own column,
     narrower, width and both set in shell/head.html's flex rules and
     not here. */
  /* THE STORY-CAPTURE COLUMN, restored 21 December (owner ruling: "the sniffer is sniffing the stories and is pulling
     out the sentences ... and it's sorting it into where it needs to go"). Round 3 had moved the whole column onto the
     right plate. It stands again beside the centre, in both modes; the plate keeps the imprints. ui/journal3.js j3Story. */
  +'<div class="st-colb">'
  +'<div class="st-pan st-ls" id="stls" aria-label="Imprints, listed">'
   /* BANK AND VAULT ON THE LEFT, round of 9 November, his words: "move
      the bank and the vault icons to the left-hand side of that menu
      bar." Still true, this row carries only the two icon buttons now.
      MOVED DOWN, 13 November, a correction of that same round's second
      half ("move the commit button to the upper right-hand corner"):
      his words this time, on a real screenshot, "the bank button moved
      to the lower right of that column just opposite the release
      button." Release's own button sits at the bottom of its column
      (ui/release.js), so #stapply moves to the bottom of this one too,
      after the list rather than above it, to read as the same kind of
      control in the same kind of place. Still the one id this column's
      wiring and stPaintAll's disabled state find it by; only its row
      moved. */
   /* .ST-LS-SCROLL IS THE NEW SCROLL BOUNDARY, 13 November, so the bank
      row below can sit pinned at the panel's own bottom instead of
      being the last thing a long list scrolls past. .st-ls itself used
      to carry overflow-y:auto directly (shell/head.html), which meant
      everything in this panel, icons included, scrolled as one block;
      that rule moves onto this wrapper, and .st-ls goes back to being a
      plain flex column holding this scrollable half and the fixed bank
      row under it. */
   +'<div class="st-ls-scroll">'
   /* THE BANK AND THE ARCHIVE ICONS LEFT THIS ROW, 27 November. They were
      two separate doors, #stbank bringing the rail's bank back and #stvault
      swapping this list to what was released; both are the Imprints page
      now, as one switch reading Bank | Vault (stImpsSwitch, below). Sort
      stays: it sorts this list. */
   /* SORT MOVED INTO THE BANK, round of 29 October, his words: "sort,
      weight, charge, etc., belongs in the bank menu." It sorts the list
      directly below it (and the chart with it, one lane model for both,
      see stLaneModel), so its new seat is the list panel's own menu row
      rather than the chart's. Same id, same wiring, stSortPaint finds it
      by id wherever it stands. */
   +'<div class="st-sort" id="stsort" role="group" aria-label="Sort imprints by"></div>'
   +'<div class="st-lshd" id="stlshd"></div><div class="st-lsb" id="stimps"></div>'
   +'</div>'
   /* "COMMIT" READS "BANK" HERE, his word for the action, not only the
      place: putting an imprint away is banking it. #stapply stays the
      one id this column's wiring and stPaintAll's disabled state find;
      the !STV.dash and !STV.chat button in .st-bar above (a different
      element, same id, mutually exclusive with this one) keeps the word
      "Commit", since this rename is for this card specifically. Bottom
      right of this panel, pinned under .st-ls-scroll rather than
      inside it, 13 November, see the note on .st-lsico above. */
   /* AND NOT ON A WORKED EXAMPLE, 27 November. The Journal lands on this
      view now, where the Simple bar's !show guard used to be the only one a
      person met, so an example offered Bank and refused it at the press. */
   +(STV.dash?'<div class="st-lsbankrow"><button type="button" class="btn pri st-lsbank" id="stapply"'+(p&&!show?'':' disabled')+(show?' title="An example cannot be banked."':'')+'>'
    +'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M6 7v11a1 1 0 001 1h10a1 1 0 001-1V7M9 11h6"/></svg><span>Add to bank</span></button>'
    +'</div>':'')
   +'</div>'
  +'</div>'
  /* THE RELEASE COLUMN LEFT THE JOURNAL, 27 November, for the Imprints
     page: #strel is a static child of #imps in shell/body.html now and
     stRelPanel paints it there, and the Source AI output area that stood
     under it went with it to #impsmp. Its fold, .zfold, did not move: on the
     Imprints page folding Release would leave the bank alone in a half empty
     frame, which the standing symmetry ruling forbids. zFoldWire and its
     store key are left defined and uncalled. */
  /* THE SEVEN CARDS LEFT DISCOVER, 27 November, his ruling on the split:
     Compass, Boundary, Body, Field, Avatar, Masks and Superego are no
     longer drawn here. Their code stays, stMiniShell, every stMini* and
     stmk*, STGO and STMK_*, because he is placing these cards himself
     later; only this call site stopped reaching for them. rowFoldWire and
     the strowfold key are left with them, uncalled. The row's own history,
     from "six widget locations" on 13 November to two even rows on 19
     November, is in git at bead7294. */
  /* CLOSES .st-flow ITSELF, opened at the top of this function; lost for a
     moment in the 9 November edit that folded .st-colr's own closing div
     into .st-colx's, caught by BUILD.sh's own div-balance check. */
  +'</div>'
  /* WHAT A SCREEN READER HEARS IS WHAT SOURCE AI SAYS, ONCE. The column is
     rewritten on every keystroke, so a live column would read itself aloud
     at every letter. One hidden line carries only the question, the "Cool."
     or the opener, and srcPaint writes it only when it changes. */
  +'<p class="src-say" id="srcsay" aria-live="polite"></p>';
 if(typeof j3Unmount==='function')j3Unmount();
 if(typeof fvKeep==='function')fvKeep(h,out); else h.innerHTML=out;
 if(STV.dash&&typeof j3Mount==='function')j3Mount();
 mjPlace();
 /* THE LANES AND THE BARS OUTLIVE A RENDER. This emptied both, so every
    arrival at the tab and every redraw of the page faded all seven lanes in
    and grew every bar again from the floor: motion that said a word had
    landed when none had. It also cost frames: measured in the design gate's
    Chromium under Glass white, 23 frames in 1.2 seconds with the chart
    replaying against 36 with it still, which left the lighting's own
    transition half done when the gate read it. Only what is new moves now. */
 STC.cv=null; STC.dirty=true;
 /* MEASURED BEFORE ANYTHING IS LAID OUT ON IT. setTab shows the host before
    it calls this, so the canvas has its size the moment it exists. Left to
    the resize observer, the first layout ran at a height of nought and every
    lane sprang in from above the chart on each arrival at the tab. */
 stSize();
 ST_ACTIVE=typeof srcHyperSeats==='function'?srcHyperSeats(compute()):null;
 /* THE SORT ROW IS GONE, AND THE SWITCH IS AUTOMATIC, 1 December. His
    words: "for the imprint section, I want it to start on the story...
    show the story elements it's capturing. I also want to be able to
    sort by weight, and we're getting rid of point and the other one...
    the imprint panel here, it may not actually be necessary." The team's
    pick, his to correct on the live build: not a one-button row (Point
    and When heard go, Weight alone has nothing to choose between), no
    row at all. Imprints shows the story itself, the order it was told,
    for as long as it is being told (ST_LISTEN or STV.typed); the moment
    neither is true, it reads by Weight, with nothing to press to get
    there. stSortPaint below still exists, now silent, so nothing that
    calls it has to change. */
 STV.sort=(ST_LISTEN||STV.typed)?'heard':(stAvatarPulls()?'avatar':'weight');
 stRead(); stSortPaint();
 /* the live dot's own lock call is gone with the dot, round of 29 October */
 srcLock(h.querySelector('.st-glow'));
 var ta=document.getElementById('sttext');
 if(ta){ta.oninput=function(){ ST_TEXT=ta.value;
  if(window.UniCloud)window.UniCloud.onStoryText(ST_TEXT);
  /* AN EMPTIED BOX IS A NEW ENTRY, 18 November. Commit and Clear started the
     conversation over and a person who selected all and deleted did not:
     Move on, venting, a no, what had been asked and the subject's start all
     stayed in force, so the next story was answered under the last one's
     rulings (measured: after "that is not me" and "I just want to vent", a
     cleared box and a new story were never asked a question). */
  if(!ST_TEXT.trim()&&(SRC_PASSED||SRC_VENT||SRC_LISTEN_PAUSE||SRC_VERDICTS.length||SRC_LOG.length||SRC_FROM||SRC_CHAT.some(function(r){return r.w==='me';}))){
   SRC_PASSED=false; srcFresh(); }
  ST_PARSED=ST_TEXT.trim()?parseStory(ST_TEXT):null; stRefresh(); };
  /* the layer behind has to travel with the text, or a long entry drifts
     out of register the moment the box scrolls. */
  ta.onscroll=function(){var hl=document.getElementById('sthl');
   if(hl){hl.scrollTop=ta.scrollTop;hl.scrollLeft=ta.scrollLeft;}};
  ta.onfocus=function(){stFocus('write');};
  /* ENTER ASKS CQ FIRST, 22 December. The box that opens with no microphone is
     the journal's, and a request typed in it and committed was filed as an
     entry (UX review of 0c1ac6dd9). A whole entry that is a request on the
     hub's list goes through the hub's door on Enter and on Commit; anything
     else keeps a newline and stays the person's words. Shift and Enter is
     always a newline. */
  ta.onkeydown=function(e){ if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&typeof hubTypedBox==='function'&&hubTypedBox())e.preventDefault(); };}
 stPaintHL();
 stPaintAll();
 stWire();
 stAnaWire();
 stLawWire();
 var ap=document.getElementById('stapply');
 /* srcChatSend() used to run first here, sending a reply still sitting in
    the typed box before Commit read the entry; the box is gone (see the
    ruling at .st-bar above) and there is nothing left for it to send. */
 if(ap)ap.onclick=function(){ if(typeof hubTypedBox==='function'&&hubTypedBox())return; stCommit(STV.dash?'bank':''); };
 var hello=document.getElementById('sthello');
 if(hello)hello.onclick=stHello;
 /* CLICKING SOURCE IS THE TALK CONTROL NOW, 1 December. His words: "to
    talk and to stop talking to source, you click the image of source. So
    clicking on source will activate it." #stmic is gone (see the note
    where its markup stood); .st-glow, the wrapper that already holds
    #stuni and outlives every repaint of what is inside it, carries the
    press instead. It is a real button now (role, tabindex, a key handler
    for Enter and Space, same as any other control here), not a second,
    invented icon: one tap starts or stops the same stMic() the bubble
    used to call. The hold-to-type fold-in that used to live on the
    bubble has no second home: #sttype, right beside where the bubble
    stood, already opens typing on a plain press, so nothing is lost by
    leaving the fold-in retired with the bubble. The dot that showed
    green while recording, red while typing, moves here too, as .on. */
 /* NO TITLE HERE, SAME REASON #stmic NEVER CARRIED ONE WHILE LISTENING,
    28 November: ui/tip.js's own read() falls back to an element's native
    title when it has no data-tip, so a title here would make the circle
    a hover carrier for TIP, over #srcface's own key text and the
    canvas's own no-title, no-data-tip contract (tests/talksilence.js).
    aria-label alone carries the word to a screen reader; a sighted eye
    reads the dot. */
 var glow=document.querySelector('.st-glow');
 if(glow){
  glow.setAttribute('role','button'); glow.setAttribute('tabindex','0');
  glow.classList.toggle('on',ST_LISTEN);
  /* THE FACE BREATHES WHILE LISTENING, 3 December, instead of the red ring
     .st-glow.on used to draw (shell/head.html). Handed a reader, not a
     value: ST_LISTEN is written in more than ten places here and in
     ui/stksay.js, not all of them followed by a render, so the face reads
     it every frame and can never be a render behind. Speaking needs
     nothing here: SrcFace.voice already follows the audio element. */
  if(window.SrcFace&&typeof SrcFace.listen==='function') SrcFace.listen(function(){ return !!ST_LISTEN; });
  glow.setAttribute('aria-label',ST_LISTEN?'Listening. Press to stop talking to SeaQ.':'Press to talk to SeaQ.');
  glow.onclick=function(){ stMic(); };
  glow.onkeydown=function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); stMic(); } };}
 /* THE TALK BUTTON, 21 December, rules 177, 187 and 319 (comp cq_cq_F_sofia, round 11). His words: "Where's
    my redesign of this button in the upper right-hand corner?" The red record dot is off the dial (the .st-dot
    markup and its placing are gone); this round white button in the room's upper right carries the voice-wave
    icon and, pressed, is a black circle with the icon red. It is no second voice path: one tap runs the same
    stMic() the circle's tap runs, and a tap while talking stops it. */
 var tk=document.getElementById('strtalk');
 if(tk){
  tk.classList.toggle('on',ST_LISTEN); tk.setAttribute('aria-pressed',ST_LISTEN?'true':'false');
  tk.setAttribute('aria-label',ST_LISTEN?'Talking. Tap to stop talking to SeaQ.':'Talk to SeaQ');
  tk.onclick=function(){ stMic(); }; }
 /* ONE VOICE BUTTON ON THE JOURNAL, 21 December (owner report: two round dark buttons overlapped): the Journal's own
    #j3talk is the only one there, and it shows the listening state the white #strtalk shows elsewhere. */
 var j3tk=document.getElementById('j3talk');
 if(j3tk){ j3tk.classList.toggle('listen',!!ST_LISTEN); j3tk.setAttribute('aria-pressed',ST_LISTEN?'true':'false'); }
 var ty=document.getElementById('sttype');
 /* #sttype STAYS A PLAIN TOGGLE, 1 December. Pressing Chat from inside the
    open box used to be #stmic's own job (now gone); #sttype keeps doing
    exactly what it always did, open or close, focus staying on it either
    way, same as the step this file's own tests/typein.js documents
    ("pressed again, the box shuts... the focus stays on the control").
    Closing it brings the circle back (STV.typed false again, see the
    render ternary above), and a press there starts listening same as
    ever; resuming the conversation from inside the box is two presses
    now instead of one, not zero. */
 if(ty)ty.onclick=stType;
 /* THE DASHBOARD TOGGLE HAD ITS ONCLICK HERE, 29 October to 4 December; the
    button is gone (see .st-hdbtns above) and STV.dash is set by the bar's
    Story and Reflect doors (setTab and its listener, ui/panels.js). What
    the toggle's own note said still holds for whoever sets it: the body's
    st-full class, which gives #lcol back to this tab with #stleft in it
    (ui/stdash.js), is written at the head of stRender from STV.dash and
    nowhere else, so a door, a return to the tab and a profile change all
    leave it agreeing with the flow's own st-simple. */
 srcChatWire();
 stUniSync(r);
 stHeroPlace();
 if(typeof hubLineRestore==='function')hubLineRestore();
 stMicAnnounce();
 /* the rings and the band are painted in the task that wrote the row, never a tick after it */
 if(typeof fvPaint==='function')fvPaint();}
/* THE THREE CORNER BOXES' OWN WIRING, 17 November. stRender rewrites the
   whole flow's innerHTML on every call (STV.dash flipping, a tab arrival,
   a profile switch), so .zfold and .rowfold are new elements every time
   and need their onclick and their aria state set again every time, the
   same reason stWire, stAnaWire and the rest are called from here and
   not once at boot. The left rail's own fold (ui/ui.js, colFold) is
   wired once at boot instead, because #lfold is a fixture of the shell
   that outlives every repaint; these two are not.

   SAME SHAPE AS colFold/railFold, A NEW KEY EACH, kept in STORE rather
   than STV: STV's own header says its state is "kept across a return to
   the tab, never saved", which is exactly the "resets itself every
   reload" problem a collapse control must not have. STORE is backed by
   localStorage (ui/ui.js, bindStore), survives a reload and a profile
   switch, and is read fresh on every call here, so neither one can ever
   go stale against what the button says. */
function zShut(){
 try{var got=STORE.get('stzfold'); return got==='shut';}catch(e){return false;}}
function zFoldPaint(shut){
 document.body.classList.toggle('st-zshut',shut);
 var b=document.getElementById('zfold'); if(!b)return;
 var say=shut?'Open the Release column':'Close the Release column';
 b.setAttribute('aria-expanded',shut?'false':'true'); b.setAttribute('aria-label',say);
 if(typeof fbTip==='function')fbTip(b,say);}
function zFoldWire(){
 var b=document.getElementById('zfold'); if(!b)return;
 zFoldPaint(zShut());
 b.onclick=function(e){ if(e&&e.stopPropagation)e.stopPropagation();
  var now=!document.body.classList.contains('st-zshut');
  zFoldPaint(now);
  try{STORE.set('stzfold',now?'shut':'open');}catch(err){}};}
function rowShut(){
 try{var got=STORE.get('strowfold'); return got==='shut';}catch(e){return false;}}
function rowFoldPaint(shut){
 document.body.classList.toggle('st-rowshut',shut);
 var b=document.getElementById('rowfold'); if(!b)return;
 var say=shut?'Open the widgets row':'Close the widgets row';
 b.setAttribute('aria-expanded',shut?'false':'true'); b.setAttribute('aria-label',say);
 if(typeof fbTip==='function')fbTip(b,say);}
function rowFoldWire(){
 var b=document.getElementById('rowfold'); if(!b)return;
 rowFoldPaint(rowShut());
 b.onclick=function(e){ if(e&&e.stopPropagation)e.stopPropagation();
  var now=!document.body.classList.contains('st-rowshut');
  rowFoldPaint(now);
  try{STORE.set('strowfold',now?'shut':'open');}catch(err){}};}
/* MOUNT OR PARK HER, THE ONE PLACE THIS PAGE DECIDES IT, round TF plus 13
   November. A worked example gets none (show only, nothing she would react
   to is the person's own), TAB.STORY's own leave in panels.js parks her.
   AND NOT ON NOTHING EITHER, 13 November, his words: "if a person is
   loaded up, uni should be there. If there's nothing, no persona loaded
   up, uni should not be there." Reproduced before that fix: the person's
   own blank profile, nothing typed, nothing in the record, still mounted
   her full size, lit and animating, over an instrument reading nothing.

   RE-READ, 14 November, his own bug report: "Uni isn't showing up whenever
   I select a new profile." The 13 November fix read "loaded up" as ST_TEXT
   alone, words in the box right now, which is wrong for a profile switch
   specifically: stOwn() (above) clears ST_TEXT to '' the moment a different
   record opens, since the old draft was never that record's own words, so
   every switch to a profile that already carries a real reading still
   parked her until something was freshly typed, on a page that already
   shows that profile's own Compass, Body and Field readings everywhere
   else. "Loaded up" now reads as either signal: ST_TEXT typed this
   session, OR the open record already carries a reading (!r.unread, the
   same flag every other surface on this product already checks before it
   will print a band or a tier). A genuinely blank record with nothing
   typed still gets no Uni, which is the case the 13 November fix was
   actually guarding against; a record that already has something to show
   gets her immediately, which is the case his new words are naming.
   uniApply(null) is already written to take this: it reads r.unread, r.CQ
   and r.DQ on its own and only the emotion family depends on a parsed
   entry, so a loaded record with an untouched box shows her holding its
   coherence with no fresh reaction, not a blank stare.

   CALLED FROM stPaintAll TOO, not only stRender, so she appears the
   moment the first word lands rather than waiting for a tab leave and
   return: every other tile on this page already reacts to a keystroke
   through stPaintAll (the comment on stDashLeft's own call there names
   the same thing), and a character who only catches up on a later full
   repaint would read as a second, slower instrument disagreeing with the
   first. #stuni itself is never rewritten by stPaintAll, only by stRender
   (see the placement note above its markup), so toggling what is mounted
   inside it here is safe between one full repaint and the next. r is
   passed in from stRender, which already computed one for the six mini
   pictures above; stPaintAll has no r of its own at the point it calls
   this (a keystroke, not a full repaint) and reads one fresh, the same
   cost every other keystroke-driven tile on this page already pays. */
/* THE HELLO CONTROL. Ruled 21 November, his words, on a screenshot of this
   exact screen with no face showing: "I see the cloud, but I don't see the
   animation of source... I think I requested a change order to the button
   instead of keeping the talk button there." His replacement spec, same
   round: "a button on top of the center of the interface. That's just very
   benign. When you click on it, it activates it. And when it activates, it
   comes to life." Mocked up with art, animation and innovation reading his
   words back first, then sent for his look: "I can't say I really like
   that button, but let's wire it in and I'll figure it out."
   A wordless ring, idle until pressed. #stuni already idles with no reading
   the moment a blank entry opens (uniMount's own comment: "no reading
   exists that early... the face idles there exactly as it does on an empty
   Journal"); this control is the one thing missing, a way to ask for her
   on purpose rather than wait for a keystroke or a stored reading to bring
   her up. ST_HELLO_ON never turns itself off: stUniSync's own loaded check
   below reads it the same as typed text or a kept reading, so a press holds
   her mounted until the entry or the record itself would have anyway. */
function stHelloHtml(){
 return '<button class="st-hello" id="sthello" type="button" aria-label="Begin, SeaQ">'
  +'<svg viewBox="0 0 88 88" aria-hidden="true">'
  +'<circle class="sth-ring2" cx="44" cy="44" r="40"></circle>'
  +'<circle class="sth-ring" cx="44" cy="44" r="30"></circle>'
  +'<circle class="sth-dot" cx="44" cy="44" r="3.2"></circle>'
  +'</svg></button>';}
function stHello(){
 if(ST_HELLO_ON)return;
 ST_HELLO_ON=true;
 stUniSync();
 if(window.SrcFace&&typeof window.SrcFace.cue==='function')window.SrcFace.cue();
 if(typeof stHeroPlaceSoon==='function')stHeroPlaceSoon();}
function stUniSync(r){
 if(typeof document==='undefined')return;
 /* PARK HER WHEN HER OWN CANVAS LEAVES THE PAGE, 14 November. Found
    reviewing the typing-journal round above: this function used to return
    here doing nothing at all once #stuni was missing, which was never
    reachable before (#stuni's own markup never used to come and go; see
    .st-glow above, which now leaves entirely while STV.typed). A missing
    target meant "nowhere to check yet" before; now it can also mean "she
    has nowhere to live right now," and the two read identically to this
    one line unless it parks her itself. uniPark() is her own resting
    state and safe to call again if she is already there (uniHost.hidden
    already true costs nothing to set true again). */
 var un=document.getElementById('stuni');
 if(!un){ if(typeof uniPark==='function')uniPark(); return; }
 /* A WORKED EXAMPLE IS LOADED UP TOO, 17 November, his report: "source ai
    not loading in big dashboard", off a screenshot of Sofia's Dashboard
    with the example's own note in the centre and nothing above it. This
    gated on !showOnly() as well, the round TF rule that a worked example
    gets no Uni because nothing she would react to is the person's own,
    and stRender wrote no #stuni on an example either (see the note at
    .st-glow), so both halves had to move. Measured: Sofia reads unread
    false and #srcface sat hidden in the parked widget in document.body,
    on this build and on 1232842d before tonight's intro and replies work,
    so it is not a regression from either. Since 16 November the occupant
    of #stuni is Source's face, which draws the record's own reading, and
    an example has a whole one to draw. His 13 November words below say
    "no persona loaded up" is the case for an empty box, and a persona
    loaded up is exactly what an example is. uniApply writes nothing, so
    showing her here runs nothing on an example's record. */
 var seen=r||(typeof computeSeen==='function'?computeSeen():null);
 var loaded=(typeof ST_TEXT==='string'&&ST_TEXT.trim())||(seen&&!seen.unread)||ST_HELLO_ON;
 var hello=document.getElementById('sthello');
 if(hello)hello.hidden=!!loaded;
 if(loaded){
  if(typeof uniMount==='function'){uniMount(un); uniApply(ST_PARSED,seen);
   /* his words, "off... also off of the conversation screens" -- the
      same off switch the boot uses, 12 November. */
   try{window.Uni.setFollow(false);}catch(e){}}}
 else{ if(typeof uniPark==='function')uniPark();
  /* nothing to show for this person, so the face is told: it must not go on holding the last one's */
  if(window.SrcFace&&seen)window.SrcFace.sync(seen); }}

/* THE ICONS FLANK THE FACE, NOT THE SCREEN, 17 November. His words, circling
   where they go on a screenshot of this view: "so the talk and keyboard icon
   are to its upper left of the talk panel. And then the dashboard is to its
   upper right. No longer in the corners." Talk and the keyboard sat at the
   stage's top left corner, Dashboard at its top right, and Commit fixed to
   the screen's bottom right (the 10 November rulings at #stmic, #stdash and
   #stapply in shell/head.html), so at 1600 each was about six hundred
   pixels from the circle it belongs to. Each control is the same control
   with the same wiring; only where it lands moved.

   WHY A SCRIPT AND NOT A RULE. The circle is drawn on a canvas, centred in
   #stuni at the largest radius the box holds (fit() in ui/srcface.js:
   the smaller side over two, less 2), and #stuni moves inside #stjr as the
   live caption and the Commit bar come and go, while #stmic and #stdash
   are positioned against #stage and #stapply against the screen. No one
   containing block holds all four, so the circle's real centre and radius
   are read off the canvas's own box and each control is placed in its own
   containing block from that.

   SYMMETRY IN SPACE, the 16 November ruling, built in rather than checked
   after. Every control sits the same gap, GAP, outside the bezel, on the
   diagonals: Talk and the keyboard up and left, Dashboard up and right,
   Commit down and right, so the two upper groups mirror each other across
   the circle's own vertical axis and Commit mirrors Dashboard across its
   horizontal one. Where the diagonal runs off the stage, at 390 where the
   circle is nearly the stage's width, all three come in by the same amount
   together, and each then rises or drops just far enough to keep GAP clear
   of the circle, so the mirror holds at every width.

   And when there is no circle on screen (the box opened for typing takes
   .st-glow away, a worked example mounts nothing, the Full Dashboard lays
   these out in its own header row) nothing is written, and the corner
   rules in shell/head.html stand as they were. */
/* PLACED IN THE SAME TASK AS THE RENDER, and only the observer waits a frame.
   The first cut placed on the next frame after every render too, so each
   render painted the icons at the corners for one frame and then moved
   them, and tests/typein.js pressed #stmic where it stood before the move
   and missed it, 57 and 60 of 62 against 62 on the build before. stRender
   and stPaintAll call stHeroPlace itself, after stUniSync has mounted the
   face, so the first paint already has them beside it. */
var ST_HERO_GAP=24, ST_HERO_EDGE=12, ST_HERO_RAF=0, ST_HERO_RO=null, ST_HERO_ON=null;
function stHeroPlaceSoon(){
 if(typeof requestAnimationFrame!=='function'){ stHeroPlace(); return; }
 if(ST_HERO_RAF)return;
 ST_HERO_RAF=requestAnimationFrame(function(){ ST_HERO_RAF=0; stHeroPlace(); });}
function stTalkBtn(){
 return '<button type="button" class="st-rtalk'+(ST_LISTEN?' on':'')+(STV.mute?' mute':'')+'" id="strtalk" aria-pressed="'+(ST_LISTEN?'true':'false')
  +'"'+(STV.mute?' title="'+esc(stMuteTitle())+'"':'')+' aria-label="'+(ST_LISTEN?'Talking. Tap to stop talking to SeaQ.':'Talk to SeaQ')+'">'
  +'<svg viewBox="0 0 16 8" width="16" height="8" aria-hidden="true"><rect x="0" y="2" width="2" height="4" rx="1"/>'
  +'<rect x="3.5" y="0" width="2" height="8" rx="1"/><rect x="7" y="1.5" width="2" height="5" rx="1"/>'
  +'<rect x="10.5" y="0" width="2" height="8" rx="1"/><rect x="14" y="2" width="2" height="4" rx="1"/></svg></button>'+earsMark(); }
/* THE KEYBOARD ON THE RESTING STORY PAGE, 22 December. A UX review of 0c1ac6dd9
   found that in public, with no microphone or no wish to speak, a person could
   not operate CQ at all: the resting page had Talk and nothing to type with, and
   the only box that opened (the forced one, stVoiceCant) was the journal's, so
   "show my avatar" typed there and pressed Commit was filed as an entry. This
   opens ui/hub.js's one line field, which sends through the same door as
   speech (hubTry). Ring not fill, at the left corner so it mirrors Talk at the
   right one; the meaning is on hover, tap and focus from gloss.js, never
   printed. Drawn only where the orb conversation is up, the gate stQrLaunch
   keeps, and not in the forced no microphone box, which has its own door. */
function stKeyBtn(){
 if(!STV.chat||STV.dash||STV.crisis||STV.typed)return '';
 var on=typeof HUB!=='undefined'&&HUB.typing;
 return '<button type="button" class="st-rkey" id="stkey" aria-expanded="'+(on?'true':'false')+'" aria-label="Type to SeaQ"'
  +unpAttr('type to cq',null,'Type to SeaQ')+'>'
  +'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">'
  +'<rect x="2" y="5.5" width="20" height="13" rx="2.6"/><path d="M6 10h1M9.5 10h1M13 10h1M16.5 10h1M7 14h10"/></svg></button>';}
function stHeroPlace(){
 if(typeof document==='undefined')return;
 var flow=document.getElementById('stflow'), jr=document.getElementById('stjr'),
  stage=document.getElementById('stage'), cv=document.getElementById('srcface');
 if(!flow||!jr||!stage)return;
 var simple=flow.classList.contains('st-simple');
 /* the circle moves when a sibling in #stjr grows or shrinks (the live
    caption, the Commit bar) and when the window does, and neither is a
    render; one observer, re-pointed only when stRender has built a new
    #stjr, because observing a node reports it once at once, and re-pointing
    on every place would place again on every frame for ever */
 if(typeof ResizeObserver==='function'&&ST_HERO_ON!==jr){
  ST_HERO_ON=jr;
  if(!ST_HERO_RO)ST_HERO_RO=new ResizeObserver(function(){ stHeroPlaceSoon(); });
  ST_HERO_RO.disconnect(); ST_HERO_RO.observe(stage); if(cv)ST_HERO_RO.observe(cv);
  [].forEach.call(jr.querySelectorAll('#stjr > *, .st-glow > *'),function(n){ ST_HERO_RO.observe(n); }); }
 var vis=function(e){ return !!(e&&e.getClientRects().length&&getComputedStyle(e).display!=='none'); };
 var dot=jr.querySelector('.st-dot');
 /* put() AND dot ABOVE ARE HOISTED, 3 December, so the full dashboard's
    own branch below can use them too; both used to sit further down,
    declared once, when only the mini view ever reached this function. */
 /* NOTHING SLIDES WHILE IT IS PLACED, 18 November, his words: "the commit
    button keeps jumping to the upper left-hand corner every like 10
    seconds, briefly." Measured: the button was not jumping, it was
    sliding in from the corner. This function sets 0,0 and reads it back,
    which gives the browser a real 0,0 to start from, and .btn carries
    transition:all, so the real left and top were then a 120 millisecond
    glide from the corner of the Journal pane to the place. It repeated
    about every eight seconds because a recogniser that hears nothing ends
    itself, ST_REC.onend restarts it and renders the page, the render builds
    a new button, and every place is a new glide. Talk, the keyboard and
    Dashboard never showed it only because their transition lists do not
    name left or top. The cause is here, in the intermediate state this
    function makes, so the transition is off for the whole of it and put
    back only after a read has flushed the final left and top: put back
    before that read, the glide would start from 0,0 all the same. */
 var put=function(e,x,y){
  var tr=e.style.transition; e.style.transition='none';
  e.style.right='auto'; e.style.bottom='auto'; e.style.left='0px'; e.style.top='0px';
  var o=e.getBoundingClientRect();
  e.style.left=Math.round(x-o.left)+'px'; e.style.top=Math.round(y-o.top)+'px';
  e.getBoundingClientRect();
  e.style.transition=tr; };
 if(!simple){
  /* THE FULL DASHBOARD'S OWN DOT, 3 December, his words: "that red dot in
     the upper right hand side of the main dashboard, make it symmetrical
     across from the mini dashboard icon, so they're on the same level."
     Here the keyboard and Dashboard stay plain header buttons (.st-hdbtns,
     in flow, never floated: the arc math below belongs to the mini view
     alone, where both controls really do orbit the circle), so the dot
     has no matching floated control to pair with. It mirrors off the
     stage's own edges instead, at Dashboard's own row height, the one
     real anchor this view has: the same inset Dashboard keeps from the
     stage's left edge, kept from the stage's right edge for the dot, both
     at Dashboard's own vertical centre. Without this the dot falls back
     to its plain CSS corner (.st-glow's own top:10px;right:10px, shell/
     head.html), the same wrong-box bug the mini dot already had, 2
     December, before stHeroPlace existed to fix it there. */
  if(dot)dot.style.left=dot.style.top=dot.style.right=dot.style.bottom='';
  var dashF=document.getElementById('stdash');
  if(!dot||!dashF||!vis(dashF))return;
  var sb=stage.getBoundingClientRect(), dar=dashF.getBoundingClientRect(), dor=dot.getBoundingClientRect();
  put(dot,sb.right-(dar.left-sb.left)-dor.width,dar.top+(dar.height-dor.height)/2);
  return;}
 /* MIC IS GONE, DASH JOINS THE LEFT GROUP, 1 December, same move as the
    markup: both live controls left of the circle now (#sttype, #stdash),
    none on the right. Talking is the circle's own press (.st-glow,
    stWire), which this function does not place, since it is not a
    separate control drifting around the stage.
    OVERRIDDEN, 3 December, his own screenshot, a yellow X drawn on the
    side he wants it back on: "you move the dashboard icon opposite of
    the side that I had it on." Dashboard moves to the right group alone;
    the keyboard stays the one control left of the circle. */
 var ty=document.getElementById('sttype'), dash=document.getElementById('stdash'), ap=document.getElementById('stapply');
 /* THE RECORDING DOT FOLLOWS THE CIRCLE TOO, 2 December, a real bug his own
    report caught: "there's a record button in the upper right-hand side
    that's not symmetrical with the rest of this layout." .st-dot's own CSS
    (shell/head.html) pins it to .st-glow's corner, top:10px;right:10px, on
    the reasoning above this function: the circle is drawn on a canvas sized
    to fill whatever box it is given, not to .st-glow's own bounds, so that
    corner sits wherever .st-glow happens to be wide or tall, nowhere near
    the ring everyone is actually looking at (measured at 1600: the dot over
    200 pixels right of the circle's own edge, and above it entirely). Same
    fix as Talk, the keyboard and Dashboard already have: read the real
    circle off the canvas, place the dot from that, not from a rule that
    assumes one box holds both. */
 var left=[ty].filter(vis), right=[dash].filter(vis), low=[ap].filter(vis);
 /* every inline place this function wrote comes off first, so a control
    whose circle has gone falls back to its corner rule */
 [ty,dash,ap,dot].forEach(function(e){ if(e){ e.style.left=e.style.top=e.style.right=e.style.bottom=''; } });
 if(!cv||cv.hidden||!jr.contains(cv))return;
 var c=cv.getBoundingClientRect(); if(!(c.width>0&&c.height>0))return;
 var cx=c.left+c.width/2, cy=c.top+c.height/2, radius0=Math.max(12,Math.min(c.width,c.height)/2-2),
  R=radius0+ST_HERO_GAP;
 var b=stage.getBoundingClientRect();
 var x0=b.left+ST_HERO_EDGE, x1=b.right-ST_HERO_EDGE, y0=b.top+ST_HERO_EDGE, y1=b.bottom-ST_HERO_EDGE;
 var gap=8, wOf=function(list){ return list.reduce(function(s,e,k){ return s+e.getBoundingClientRect().width+(k?gap:0); },0); },
  hOf=function(list){ return list.reduce(function(m,e){ return Math.max(m,e.getBoundingClientRect().height); },0); };
 var lw=wOf(left), rw=Math.max(wOf(right),wOf(low));
 /* the inner edge of each group, out from the vertical axis: the diagonal,
    or less where a group would leave the stage, the same for all three */
 var dx=Math.max(0,Math.min(R/Math.SQRT2, cx-lw-x0, x1-rw-cx));
 var dy=dx<R?Math.sqrt(R*R-dx*dx):0;
 /* in the control's own containing block, found by measuring and not by
    asking. offsetParent was asked first and placed Commit 78 pixels low at
    1600: a fixed element's offsetParent is always null, but its containing
    block here is not the screen, an ancestor with a transform holds it, so
    "fixed means the screen" was wrong. Set it at the corner it already
    has, read where that landed, and move it by the difference, which is
    right for any containing block there is. put() itself is hoisted above
    now, shared with the full dashboard's own branch; this is still where
    it is used for the arc. */
 var th=Math.max(hOf(left),hOf(right)), top=Math.max(y0,cy-dy-th);
 var x=cx-dx-lw;
 left.forEach(function(e){ put(e,x,top+(th-e.getBoundingClientRect().height)/2); x+=e.getBoundingClientRect().width+gap; });
 right.forEach(function(e){ put(e,cx+dx,top+(th-e.getBoundingClientRect().height)/2); });
 low.forEach(function(e){ put(e,cx+dx,Math.min(y1-e.getBoundingClientRect().height,cy+dy)); });
 /* the dot sits on the ring itself, at its own top right, the same 45
    degree spot a notification badge takes on a round avatar: outside the
    stroke by a few pixels, never outside the bezel the way GAP holds the
    four controls above off the circle entirely. */
 if(dot){ var dr=dot.getBoundingClientRect(), dk=radius0*Math.SQRT1_2+3;
  put(dot,cx+dk-dr.width/2,cy-dk-dr.height/2); }}

/* ============================================================
   THE PAGE'S OWN STATE. None of it is a reading: which way the lanes are
   sorted, which column has the room, which list is up, and whether the bank
   is open. Kept across a return to the tab, never saved.
   ============================================================ */
/* CHAT IS ALWAYS TRUE NOW, round of 28 October, his words: "the focus needs
   to be on two-way conversation for the journal ... this needs to be a
   two-way conversation between me and the source." The Talk button that
   used to toggle it is gone, see stWire. Three things still set it false:
   the crisis door (crisisTalk, ui/crisis.js), a browser on which voice
   cannot run at all (stVoiceCant, STV.novoice), so a person always has a
   way to say something, and a person who would rather type (stType,
   STV.typed). */
/* DASHBOARD STARTS OFF, round of 29 October, his words: "when I land on this
   page, it starts off in simple mode." Imprints and Release are real panels,
   not removed, only shut until Dashboard is pressed; see #stdash's onclick
   at the foot of stRender.
   STARTED ON FROM 27 November TO 30 November, with the door not drawn, on
   the reading that the split of Discover left nothing to toggle. OFF AGAIN,
   30 November, his words: "After the intro animation, it should land on the
   mini dashboard." The mini dashboard is this Simple view, so the app lands
   in it and the restored door (stRender) opens Full, the journal and the
   imprints. TABHOME did not move: the mini dashboard is the Journal tab's
   own view, not another tab. A funnel record link still lands in Full
   (loginDashOverride, ui/login.js), its own 11 to 12 November ruling.
   THE SORT OPENS ON WEIGHT, 6 November, his words on this exact screen:
   "for imprints, for a sort, just do it by weight." Was Seat.
   OVERRIDDEN, 1 December, screenshot 118: the sort starts on Story. No
   button says Story; the row reads Point, When heard and Weight (ST_SORTS,
   below). When heard is the one that orders by the story itself, each seat
   in the order the story first reached it (stLaneModel's heard, "Trace's
   order in time"), where Point is body order and Weight is the reading. So
   Story is 'heard', and the row's label is unchanged. */
var STV={sort:'heard',focus:'write',list:'entry',bank:false,lastFound:[],lastT:null,hot:null,view:'lanes',ana:false,chat:true,law:false,
 unsaved:null,draftT:null,draftFail:false,crisis:false,dash:false,novoice:false,typed:false,lastOpen:false};
/* THE IMPRINTS DETECTOR, PORTED TO THE LEFT RAIL, 9 November. His words:
   "the imprints detector, which takes up the top half of that column,
   now moves to the lower left... near the lower left bottom of the left
   rail." This is the one piece of the old .st-colr that still needs its
   own markup built here (the chart's wiring, stSize/stRelayout/stFrame/
   stWire, all stay in this file): ui/stdash.js's rail cannot build a
   canvas that has to keep the springs this file already keeps running
   in STC, and should not have to know how.

   WHY A MOUNT FUNCTION AND NOT A STRING, the way the rest of the rail
   works. ui/stdash.js's own left rail is rebuilt whole, h.innerHTML=o,
   on every keystroke (stDashLeft, called through stPaintAll below, same
   as stRefresh's path on every character typed). A plain string placed
   in that rebuild would tear the canvas out and rebuild it fresh each
   time, and this one carries real state a fresh node does not: a
   ResizeObserver (stWire, below), two pointer listeners, and the lane
   springs' own continuity depends on stFrame finding the same connected
   canvas across frames, not a new one appearing every keystroke. So
   stdash.js's rail carries only an empty slot, #st-impdet-host, and
   this function either builds #stch into it once or, every other time,
   moves the one already live there with appendChild, which relocates a
   node in the document without destroying it: same canvas, same
   listeners, same observer, new parent. */
function stImpDetHtml(){
 /* THE WORD IS GONE, 9 November, his words: "just get rid of the word
    imprints up entirely." stMark was the icon-plus-word eyebrow; the
    section's own aria-label ("Imprints, as read") still carries the name
    for a screen reader, so nothing here loses its name, only its visible
    caption. #stpend (the pending count) and the view toggle stay: both
    are real controls, not a label repeating what the figure already
    shows. */
 return '<div class="st-pan st-ch" id="stch" aria-label="Imprints, as read">'
  +'<div class="st-chd"><span class="st-tag" id="stpend"></span>'
  +stViewHtml()+'</div>'
  /* the key probe is never shown. The canvas cannot read a custom property,
     so the chart reads the lighting's ink and dim off these two computed
     colours, which is the one answer that follows every lighting. */
  +'<div class="st-cvw" id="stcvw"><canvas id="stcv" aria-hidden="true"></canvas><i class="st-cvk"></i></div></div>';}
function stImpDetMount(){
 var host=document.getElementById('st-impdet-host'); if(!host)return;
 var ex=document.getElementById('stch');
 if(ex){ if(ex.parentNode!==host)host.appendChild(ex); }
 else{ host.insertAdjacentHTML('beforeend',stImpDetHtml()); stSize(); }}
function stFocus(f){
 if(STV.focus===f)return; STV.focus=f;
 var fl=document.getElementById('stflow'); if(fl)fl.setAttribute('data-focus',f);}
function stWire(){
 var on=function(id,ev,fn){var e=document.getElementById(id); if(e)e.addEventListener(ev,fn);};
 /* FOCUS FOLLOWS THE LOOP, layout H. Typing is write, touching the imprints
    is read, touching the release is release. Every column stays on screen;
    the one being worked in takes the room. Run itself is excluded, because
    widening the panel under a press moves the button the finger is on.

    ON CLICK, NOT ON POINTERDOWN, which is where the prototype had it. Stacked,
    a focus change reflows the column: the journal shrinks and everything
    under it rises. Changed on pointerdown, the Vault moved up between the
    press and the release and the click landed on the chart instead, measured
    at 390 by 844: Vault pressed, the list stayed on the entry. A click
    bubbles here after the button has already acted. */
 on('stch','click',function(){stFocus('read');});
 on('stls','click',function(){stFocus('read');});
 /* #strel is a static host on the Imprints page since 27 November, and
    this runs on every Journal render, so a listener added to it here would
    pile up one more each time; the bank and vault icons it also wired are
    the Imprints page's switch now (stImpsWire). */
 on('stlist','click',function(){stFocus('read');});
 /* the press bubbles on to #stch, which gives the imprints column the room.
    THE VIEW ICONS MOVED TO .st-chd, round of 29 October (see the ruling at
    stRender above): [data-view] on its own still finds the one group that
    exists on the page, wherever it stands. */
 document.querySelectorAll('[data-view]').forEach(function(b){
  b.addEventListener('click',function(){stView(b.getAttribute('data-view'));});});
 var cv=document.getElementById('stcv');
 if(cv){
  /* the hover reads the sorted lanes' rows, which only the Lanes view draws.
     Over the Ring or the Strip the same height is a different seat, so it
     would light the wrong group in the list. */
  cv.addEventListener('pointermove',function(e){if(STV.view!=='lanes'){stHot(null);return;}
   var r=cv.getBoundingClientRect(),y=e.clientY-r.top,k=null;
   STC.lm.lanes.forEach(function(l){var o=STC.lane[l.key];if(o&&l.active&&y>=o.y&&y<o.y+o.h)k=l.key;});stHot(k);});
  cv.addEventListener('pointerleave',function(){stHot(null);});}
 var w=document.getElementById('stcvw');
 if(w&&typeof ResizeObserver==='function'){
  if(STC.ro)STC.ro.disconnect();
  STC.ro=new ResizeObserver(function(){stSize();stRelayout();});
  STC.ro.observe(w);}}

/* ============================================================
   THE BANK OPENS THE IMPRINTS PAGE, and since 27 November that is a page:
   TAB.IMPRINTS, Discover's second door. impRender's record in #imp, every
   imprint held, the five groupings, the child patterns, and the pills a
   person selects to release, beside the release itself. It was the right
   rail's Imprints section from GO, brought back beside the Journal by the
   bank icon; the split took it out of the rail and the icon off the page.

   WHAT IS PICKED THERE IS WHAT THE RELEASE RUNS. His words, round IG: "In
   that imprints I can select what I want to be released and then I've got
   my settings for release, then I can run release." So a pill pressed in the
   bank feeds the release beside it directly, see stRelModel.

   ONE SWITCH, BANK | VAULT, his words. The bank is what is held, the vault
   is what has been released (stVaultPaint, which the Journal's Archive icon
   used to swap its own list to). STV.imps says which is up; it is page
   state, kept across a return to the tab and never saved, like the rest of
   STV.

   #imps ITSELF IS NEVER WRITTEN. Its children are the hosts, static in
   shell/body.html, and each is painted by the renderer that owns it, the
   #know lesson: a tab host that carries a second surface cannot also be
   one.
   ============================================================ */
function stBank(){
 setTab(TAB.IMPRINTS); stImpsSwitch('bank');}
function stImpsSwitch(k){
 STV.imps=(k==='vault')?'vault':'bank';
 document.querySelectorAll('#impsw [data-impsw]').forEach(function(b){
  b.setAttribute('aria-pressed',String(b.getAttribute('data-impsw')===STV.imps));});
 var bk=document.getElementById('imp'), vt=document.getElementById('impvault');
 if(bk)bk.hidden=STV.imps!=='bank';
 if(vt)vt.hidden=STV.imps!=='vault';
 if(!mjOn())return;
 if(STV.imps==='vault')stImpsVault(); else impRender();}
/* the vault's own pane: the list stVaultPaint has always drawn, under a
   heading, with a foot bar the same height as the bank's so the two panes'
   feet stay level whichever is up */
function stImpsVault(){
 var v=document.getElementById('impvault'); if(!v)return;
 if(!mjOn()){ if(v.innerHTML)v.innerHTML=''; return; }
 var n=stVaultRows().length;
 /* the bank's header chip, the same pair in the same chip, so the two panes'
    headers read as one design whichever is up (ui/imprints.js) */
 v.innerHTML='<div class="ip-hd"><span class="ip-ns"><span class="ip-nc"><span class="pm-eye" id="impvhd"></span>'
  +'<span class="ip-n">'+(n||'\u2013')+'</span></span></span></div>'
  +'<div class="imps-vl" id="impvl"></div>';
 /* THE FOOT BAR IS #impbar, 2 December, outside what scrolls: see head.html
    and ui/imprints.js's own note on #impbar for the real fix this is part
    of, same bar the bank's own pane paints there, so the two panes' feet
    stay level whichever is up, foot bar the same height as the bank's. */
 var ib=document.getElementById('impbar');
 if(ib)ib.innerHTML='<div class="ip-bar"><span class="ip-sel">'+(n?n+(n===1?' point released':' points released'):'')+'</span></div>';
 stVaultPaint(document.getElementById('impvhd'),document.getElementById('impvl'));}
function stImpsWire(){
 var w=document.getElementById('impsw'); if(!w||w.dataset.on)return; w.dataset.on='1';
 w.addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('[data-impsw]'):null;
  if(!b)return;
  /* Bank is the whole bank by its sentences, so a press on it while it is
     up and sorted another way still does something, 26 December */
  var k=b.getAttribute('data-impsw'); if(k==='bank'){IMP_GROUP='story'; IMP_HUB=null;}
  stImpsSwitch(k); if(mjOn())impReveal();});}
function stImpsRender(){
 if(!mjOn())return;
 /* a profile switched on this page is still a new person's page: the same
    reset the Journal makes on its way in, so the release beside the bank
    never offers the last person's entry */
 stOwn();
 if(typeof impSeedPicks==='function')impSeedPicks();
 stImpsWire();
 if(!STV.imps)STV.imps='bank';
 stImpsSwitch(STV.imps);
 stVaultCount();
 stRelPanel();
 if(typeof impRoomPaint==='function')impRoomPaint();
 var sm=document.getElementById('impsmp');
 if(sm){ sm.innerHTML=typeof summaryPanelHtml==='function'?summaryPanelHtml():'';
  if(sm.innerHTML&&typeof summaryPanelWire==='function')summaryPanelWire(sm); }}
/* EMPTIED ON THE WAY OUT, the rule Summary keeps: a hidden surface never
   sits in the document asserting a stale reading. The drill's column goes
   with it, since imp-sel is this page's alone. */
function stImpsClear(){
 ['imp','imprail','impvault','impbar','strelqr','strel','impsmp'].forEach(function(id){
  var e=document.getElementById(id); if(e&&e.innerHTML)e.innerHTML='';});
 document.body.classList.remove('imp-sel');}

/* ============================================================
   THE ONE READ. Every surface on this page reads the same marks off the
   same text, so the sentence, the chart and the list cannot disagree about
   which words were scored.

   A WORD SAID WITH A NO IS SHOWN AS SET ASIDE, AND IT IS SET ASIDE. Round
   HX drew "I was not scared" struck while parseStory still charged it, and
   showed that disagreement rather than pick a side. Package S1 of
   REVIEW-sniffer-audit-2026-10-09.md picked: the engine flags the word
   denied and counts it nowhere, and this reads that flag off marksOf, neg
   and negFrom, and works nothing out again. It used to call srcNegated
   itself over the path, a second reader of one rule, which is how the
   picture and the score came to disagree. The mark still runs back over its
   no and is struck, and the bar is still dashed. */
var STR={t:null,marks:[],toks:[],heard:null};
/* THE SEATS A DRIVEN HYPER COMPLEX ACTUALLY SITS ON RIGHT NOW, read off the
   committed profile, never the live draft: compute() only ever reflects
   S and W as they stand after the last commit, so this is computed once a
   full stRender(), not on every key in stRefresh()/stRead(), which would
   cost a real compute() a keystroke for a number that cannot have changed
   since the last commit anyway. srcHyperSeats lives in engine/sourceai.js. */
var ST_ACTIVE=null;
function stMarks(t,p){
 if(!p||typeof marksOf!=='function')return [];
 var marks=marksOf(t,p), nm=normMap(t), modAt={};
 if(!marks.length)return [];
 storyHits(p).forEach(function(h){if(!h.mod)return;var a=nm.map[h.at+1];if(a!=null)modAt[a]={f:h.mod,w:h.modw};});
 /* a curly apostrophe, the mark a phone's own autocorrect writes, used to
    split "don't" into two tokens and leave the strike-through short of the
    negator. The class matches NORM_APOS (engine/sniff.js), the same marks
    normMap already treats as one. */
 var toks=[],re=/[A-Za-z'‘’]+/g,m; while((m=re.exec(t)))toks.push({s:m.index,e:m.index+m[0].length,w:m[0]});
 var seen={};
 marks.forEach(function(k){
  /* neg, negFrom, other and whoFrom are marksOf's, the engine's flags, and are
     not touched. oth is someone else's word, S2, drawn set aside and not
     struck, because it is not a no. aside is either, and is what the chart
     reads: a word read and not counted is drawn dashed, whichever it was. */
  k.txt=t.slice(k.s,k.e); k.neg=!!k.neg; k.oth=!!k.other&&!k.neg; k.aside=k.neg||k.oth; k.mod=modAt[k.s]||null;
  var base=(k.bn||'coh')+':'+k.txt.toLowerCase(); seen[base]=(seen[base]||0)+1; k.key=base+':'+seen[base];
  k.depth=k.amt!=null?Math.min(1,Math.abs(k.amt)/PATHMAX):0.3;
  k.t0=-1; k.t1=-1;
  toks.forEach(function(o,j){if(o.s>=k.s&&o.e<=k.e){if(k.t0<0)k.t0=j;k.t1=j;o.m=k;}});});
 marks.toks=toks;
 return marks;}
function stRead(){
 var t=ST_TEXT, ents=srcSafe(t)?[]:srcHistoryEntries();
 var marks=stMarks(t,ST_PARSED);
 STR={t:t,marks:marks,toks:marks.toks||(t?(t.match(/[A-Za-z']+/g)||[]).map(function(w){return {w:w};}):[]),
  heard:srcHear(t,srcPrior(ents),ST_ACTIVE)};}
/* ============================================================
   THE ENTRY srcSafe STOPS, 17 October (engine/safe.js). True while the words
   in the box trip it, and after Commit of words that did, until the person
   starts the next entry. The second is STV.safeSaid, page memory and
   nothing else: it is not on the record, the draft, the entry, the export
   or the outbox, so a reload forgets it and nothing about it can leave the
   device. The engine already reads the words as nothing; this is only what
   the page draws in place of the release and the question. Emmy's ruling,
   17 October: the entry is saved as written, no modal, no sound, no red, no
   "we noticed", one line and one door, once, and nothing escalates if it is
   left alone. The release column stays reachable and is not offered. The
   no sound part was lifted for the line alone by the owner on 3 November:
   in the spoken conversation Source AI says it, once, see srcPaint.
   ============================================================ */
function stSafe(){
 var t=ST_TEXT||'';
 return t.trim()?srcSafe(t):!!STV.safeSaid;}
/* the addresses this entry reaches, or the last committed entry's.
   THE ONES THE WORDS NAMED COME FIRST, and .named says how many of the head of
   the list they are, 17 October. parseStory reaches two kinds of address: the
   ones the person's words chose, and the ones it fills a seat with when the
   seat was read and no feeling named one (inferred, engine/sniff.js, whose own
   rule is that such a name is never printed as a finding). The split rides on
   the list so STV.lastFound keeps it once the parse is cleared at commit;
   stRelModel says what losing it cost. */
function stAcceptedParse(){
 return ST_PARSED&&SRC_VERDICTS.length?parseStory(ST_TEXT,SRC_VERDICTS):ST_PARSED;
}
function stFound(parsed){
 /* nothing off an entry srcSafe stops, and not the last entry's either: the
    fall back below put an earlier entry's places in the release column
    beside these words, which is a release offered on them by another door */
 if(stSafe())return [];
 /* the draft's addresses sit where the person said, the way the entry's will
    once committed (stPlacedNow, below), so the release a draft offers is the
    release the commit will offer */
 var draft=arguments.length?parsed:storyPlace(stAcceptedParse(),stPlacedNow());
 var found=[], named=0;
 [false,true].forEach(function(inf){
  /* what would be written: their own first, then the places and the one guess */
  if(draft)(inf?draft.put:storyPlaced(draft).concat(storySaid(draft))).forEach(function(im){var n=BY[im.node];
   if(n&&n.cf&&found.indexOf(n)<0)found.push(n);});
  if(!inf)named=found.length;});
 found.named=named;
 return draft?found:STV.lastFound;}
/* WHAT THE PERSON SAID WHEN SOURCE AI ASKED WHERE, 5 December. Every body
   question in this conversation (its key is ask|seat|why|base, srcChatCur,
   and the base is the body family's, qcFamilyOf) and the person's next turn
   under it, while that turn is still in the box as said: a turn edited out
   of the words answers nothing. srcPlaceMoves (engine/sourceai.js) decides
   which of them move anything; this only pairs the question with the
   answer, which is the one thing the page knows and the engine does not. */
function stPlaceAnswers(){
 var out=[], pend=null;
 SRC_CHAT.forEach(function(r){
  if(r.w==='src'){
   var k=String(r.key||''), p=k.split('|');
   pend=(p[0]==='ask'&&p.length>3&&qcFamilyOf(p.slice(3).join('|'))==='body')?p[1]:null;
   return;}
  if(r.w==='me'&&pend&&srcPeerRowMatches(r,ST_TEXT))out.push({seat:pend, text:r.t});
  pend=null;});
 return out;}
/* RELEASE IT? 24 December (CQ design S1). It waited on a yes to a place CQ had
   named for them, and CQ names none now (srcReleaseOffer, engine/sourceai.js):
   it waits on a feeling they named. Once a talk: the row stays in SRC_CHAT
   whatever is answered, so it is never put twice. The release card says whether
   it could run at all, and the answer is the hub's (hubOffer, ui/hub.js). */
function stOfferNow(){
 var at=-1, after=false, turns=[], asked=0, pend=false;
 if(SRC_PASSED||SRC_VENT||SRC_LISTEN_PAUSE)return null;
 SRC_CHAT.forEach(function(r,i){
  if(r.w==='me'){if(r.a>=SRC_FROM&&!r.mis){turns.push(r.t); if(pend)asked++;} pend=false; after=true;}
  else{if(/^offer\|/.test(r.key||'')){at=i; after=false;} pend=!r.stand&&/\?/.test(r.q||'');}});
 if(at>=0)return after?null:SRC_CHAT[at];
 /* while she is writing the talk, no release is offered until the picture is agreed; asking for one still works */
 if(SRC_MODEL.state==='ready'&&srcModelConsentNow()==='yes'&&!cqAgreed(SRC_CHAT.map(function(r){return r.w==='me'?{w:'me',t:r.t}:{w:'src',t:r.q||''};})))return null;
 var o=srcReleaseOffer(turns,asked), u=srcLatestUserTurn(); if(!o||!u||u.mis||!hubOfferCan(o.ids))return null;
 return {key:'offer|'+o.w, q:o.line, w:'src', ids:o.ids, heard:u.t};}
function stPlacedNow(){
 if(srcSafe(ST_TEXT||''))return [];
 return srcPlaceMoves(stPlaceAnswers());}

/* THE REAL COMMIT, FACTORED OUT OF THE APPLY BUTTON'S OWN ONCLICK, round NF,
   so the Day One Tutorial can write a person's first entry through the exact
   same path the Story tab's own button uses rather than a second copy of it.
   Two writers for one commit is the same mistake setTab's own history
   warns against, a thing read in one table and written from two; this is one
   function, called from both. Returns what happened rather than only acting,
   so a caller that is not the button itself (the onboarding's commit) can
   act on a real result instead of re-deriving it. */
/* THE ENTRY AS IT IS KEPT, 25 December: the words said to CQ and not into the
   story are left out (hubAside, engine/hubintent.js). Only a turn sent to CQ is
   read this way (row.sent); a day typed in the box is kept whole. ST_TEXT keeps
   them while the talk is on, because the reply is read against the turn. */
function stSaid(){
 var t=ST_TEXT, out=[], at=0;
 SRC_CHAT.forEach(function(r){
  if(r.w!=='me'||!r.sent||r.a<at||t.slice(r.a,r.b)!==r.t||srcSafe(r.t)||!hubAside(r.t))return;
  out.push(t.slice(at,r.a)); at=r.b;});
 var said=lucStory(at?out.concat(t.slice(at)).map(function(x){return x.trim();}).filter(Boolean).join('\n'):t);
 /* and a line of small talk is left out wherever it was said (hubSmall, engine/hubintent.js), after a reload too */
 var L=said.split('\n'), kept=L.filter(function(x){return !hubSmall(x);});
 return kept.length===L.length?said:kept.join('\n');}
function stCommit(chime){
 /* AN ENTRY THAT READS AS NOTHING IS STILL THE PERSON'S OWN WORDS, round NZ,
    21.I1. This used to refuse the whole commit whenever the sniffer found no
    imprint, which is a UI gate and not the boundary: validateProfile already
    accepts an entry with imprints:0 and empty bands (engine/schema.js). Four
    of his own example sentences measured nothing here, "I keep putting off
    the conversation" among them, and the Day One tutorial ran this same
    path, so a first entry exactly like one of his own examples was dropped
    on day one while the card beside it said "it is not a problem with what
    you wrote." The TDDs this product is built from rule it directly: "the
    user's original words are evidence" and "unknown is a valid result." Kept
    now, with no charge written and no reading moved, and said so below. */
 if(!ST_PARSED||!ST_TEXT||!ST_TEXT.trim())return {ok:false,why:'empty'};
 /* AND A STORY CANNOT BE COMMITTED ONTO A WORKED EXAMPLE, for the same reason
    the release cannot be run on one: the words are the person's and the field
    is not. This wrote the charge onto the case's field, pushed the entry onto
    the case's record, and then called toYou() on the last line, which moves
    the pointer to the person's own record. So the entry landed in a record the
    person does not own, the charge landed on a field they were about to leave,
    and the undo for it stayed with the example. While the persona loader was
    pushing its scratch profiles onto PROFILES that entry was then written into
    the person's own store, which is the leak ui/personas.js now refuses; with
    that closed the same press would keep nothing at all and say nothing about
    it. Refusing is the version that is true, and it is the wording the release
    already uses for the same crossing. That wording is one line since BA9, 25
    September: he struck the long form above the Field, and the state it
    carried is on the profile picker now. */
/* AND IT IS THE ENGINE'S ONE RULE NOW, ruled 16 October: a worked example is
    show only (engine/showonly.js). showRefuse is the same question S.who
    asked, by the record's identity, and its reporter says what Commit would
    do on the person's own profile in place of the wall this was. */
 if(showRefuse('story'))return {ok:false,why:'example'};
 var said=stSaid();
 if(said!==ST_TEXT){srcCheckVerdictText(); ST_TEXT=said; ST_PARSED=said?parseStory(said):null; SRC_FROM=0;
  if(SRC_VERDICT_TEXT)SRC_VERDICT_TEXT=said.trimEnd();
  if(!said){stDraft(); if(typeof srcFresh==='function')srcFresh(); if(typeof stRender==='function')stRender(); return {ok:false,why:'empty'};}}
 /* THE MARKS ARE READ BEFORE THE WORDS GO, 21 December: the Journal's feeling, the person's own 0 to 10 and what
    it is about, each as the person has it, held for the Quick page once the entry is banked (j3BankApply). */
 var j3m=(typeof j3BankMarks==='function')?j3BankMarks():null;
 /* asked of the words, not of the page, so the tutorial's and the first
    run's commits through here are held the same way (stSafe, above) */
 srcCheckVerdictText();
 var safe=srcSafe(ST_TEXT);
 var vkept=SRC_VERDICTS.length?evKept(SRC_VERDICTS,evLedger(ST_TEXT,[],{verdicts:SRC_VERDICTS})):[];
 var parsed=vkept.length?parseStory(ST_TEXT,vkept):ST_PARSED;
 /* what SeaQ heard in these words, when that switch is on: the same shape */
 var hrows=safe?null:heardRows(ST_TEXT), read=hrows?heardParse(ST_TEXT,hrows,vkept):null;
 if(read)parsed=read;
 /* AND WHERE THE PERSON SAID IT SITS, 5 December. Their answer to "Where do
    you feel it?" moves the addresses, the bands and the per address charge
    onto that place (storyPlace, engine/sniff.js), and is kept on the entry
    as placed so every later read of it, parseStoryEntry, lands it there too.
    It was heard and said back and moved nothing. */
 var placed=safe?[]:stPlacedNow();
 parsed=storyPlace(parsed,placed);
 var kept=safe?[]:stFound(parsed), k=parsed.imprints.length, bands=parsed.bands;
 /* A PRESS AFTER THE BROWSER REFUSED THE LAST ONE ASKS IT AGAIN, AND WRITES
    NOTHING TWICE. A refused save leaves the entry in this session and the
    words in the box (below), so the same words pressed again are the same
    entry: applying them again would put a second entry on the record and the
    charge on the field twice. Keyed on the refused entry's date and its exact
    words, so a story that is typed again on purpose another time is a new
    entry, as it always was. */
 var es0=(CURP&&CURP.story&&CURP.story.entries)||[], last=es0[es0.length-1];
 var again=!!(STV.unsaved&&last&&last.t===STV.unsaved&&last.text===ST_TEXT);
 /* NO READING MOVES ON AN ENTRY THAT FOUND NOTHING, 21.I1. applyStory also
    pulls every charge down on coherent language even when k is 0, so calling
    it here would still move the field on words the sniffer read as nothing
    in particular. The entry is kept; the field is not touched at all, and
    the write below only runs for the branch that found something. */
 if(again){k=last.imprints; bands=last.bands; kept=STV.lastFound;}
 var moved=null;
 if((k||parsed.put.length)&&!again){
  var before=storyNow();
  applyStory(ST_TEXT,vkept,read); applyStoryAddr(ST_TEXT,vkept,placed,read);
  var counterText=storyTextForCounters(ST_TEXT,vkept);
  verpApply(counterText); leanApply(counterText);
  moved=storyDiff(before);
  /* THE CHARGE HAS TO REACH THE MIRROR, OR THE NEXT VISIT TAKES IT BACK OUT.
     applyStory writes S and pSave writes the record, and neither writes
     PEOPLE[0], which is the table loadP(0) reads the person's field back out
     of. This was the one write of charge in the product that skipped saveYou.
     Measured: 7.24 units committed and on disk, a visit to James and back
     through the picker read 0.00 out of the stale mirror, saveProfile put 0.00
     on the record, and the next ordinary save wrote 0.00 over the disk. The
     entry text survived and the charge it wrote did not. S.who is 0 here, the
     guard above sees to it, so this mirrors and writes the way every slider
     does. */
  saveYou();}
 var entT=null, saved=true;
 if(CURP){CURP.story=CURP.story||{entries:[]};
  if(again)entT=last.t;
  else{
  /* lex, the lexicon that read it, 19.B6, so a later reading can say whether
     it is reading these words the way they were read at the time. asked,
     what Source AI asked while it was written, 20.H5: a kind and a seat for
     each, and what the person did next. Never the words of a question. */
  var ent={t:new Date().toISOString(),text:ST_TEXT,
   imprints:k,bands:bands,lex:LEX_VERSION};
  /* what it moved, so deleting it can take exactly that back */
  if(moved)ent.moved=moved;
  var asked=srcAsked(SRC_LOG,ST_TEXT.length);
  if(asked.length)ent.asked=asked;
  /* verdicts, what the person answered in the Journal, SK1: a seat key and
     an answer, read off the ledger the control was drawn from, and since 29
     November a correction's own words (evKept, engine/evidence.js, says
     why). Missing when nothing was answered, the way asked is. */
  if(vkept.length)ent.verdicts=vkept;
  if(hrows)ent.heard=hrows;
  /* placed, where the person said it sits (vEntryPlaced, engine/schema.js).
     Missing when nobody was asked or the answer moved nothing, the way
     verdicts is. */
  if(placed.length)ent.placed=placed;
  /* behave, which behaviours the writer said and how often (srcBehaveKept,
     engine/sourceai.js), keys and counts and never the words, so a later
     visit can count a behaviour across entries without reading this text
     again. Missing when none was said, the way placed is. */
  var behave=safe?{}:srcBehaveKept(ST_TEXT);
  if(Object.keys(behave).length)ent.behave=behave;
  CURP.story.entries.push(ent);
  /* the entry's identity, handed back so a release planned off this entry can
     name it on the answer to What changed (relPick's from). STV.lastT sits
     beside STV.lastFound because they are one fact: what the last commit
     found, and which entry found it. */
  entT=ent.t;}
  /* the draft these words were is taken off in the same write that puts the
     entry on, so a reload never offers back a story already committed. Only
     when it is these words: onboarding commits its own text through here,
     and a half written story waiting on the Story page is not its to clear. */
  var wasDraft=CURP.story.draft===ST_TEXT;
  var savedDraftVerdicts=wasDraft?CURP.story.draftVerdicts:null;
  if(wasDraft){delete CURP.story.draft; delete CURP.story.draftVerdicts;}
  /* Commit always sends whatever is in the reply line first (see ap.onclick
     below), so by the time an entry is pushed SRC_CDRAFT is already empty;
     this only clears what a reload might still be holding from before. */
  if(CURP.story.reply!==undefined)delete CURP.story.reply;
  stDraftStop();
  /* THE COMMIT SAID "Committed" WHETHER OR NOT ANYTHING WAS SAVED, pass 4,
     probe 6. pSave's answer was dropped, so with a store that refused every
     write the line read "Committed. 4 imprints written to the field." and a
     reload took the entry, the meter and the evidence away. The answer is
     read now and nothing below claims what it did not get. */
  saved=pSave();
  /* the threads of this talk learn which entry they are in, once it is kept */
  if(saved&&typeof thrStory==='function')srcThrTold(thrStory(CURP.id,SRC_THR.told,entT,typeof avOwn!=='function'||avOwn()));
  /* AND THE DEBOUNCED WRITE saveYou SET GOING ABOVE IS THIS SAME WRITE.
     persistNow writes CURP after saveProfile, which is what pSave just did, so
     the timer could only write it again; and on a refusing store it fired 400
     ms after this line and put its own "Not saved. Error." over the commit's
     report, which is the line probe 6 then read off the release. */
  if(typeof YOU_T!=='undefined'&&YOU_T){clearTimeout(YOU_T);YOU_T=null;}
  if(saved){pSnap(); STV.unsaved=null;}
  else{ STV.unsaved=entT;
   if(wasDraft){
    CURP.story.draft=ST_TEXT;
    if(savedDraftVerdicts)CURP.story.draftVerdicts=savedDraftVerdicts;
   }
  }}
 /* NOT SAVED: THE ENTRY STAYS IN THIS SESSION AND THE WORDS STAY IN THE BOX.
    The same answer relAnswer and obCommit give a refused save, the write kept
    in memory and said to be off the record, so onboarding's first run still
    reaches its release in a browser that keeps nothing. What this adds is the
    box: clearing it would leave the person's words only in an entry a reload
    throws away, and the words are the one thing here that cannot be made
    again. A press on the same words asks the browser again, see again above. */
 if(!saved){
  STV.lastFound=kept; STV.lastT=entT; STV.lastOpen=!!kept.length;
  toYou();syncCh();if(typeof stRender==='function')stRender();render();
  status('This browser would not save. The entry is on this page and not on your record. '
   +'Your words are still in the box, so copy them before you reload.','fail');
  return {ok:true,k:k,kept:kept,bands:bands,text:ST_TEXT,t:entT,saved:false};}
 /* a new entry is a new conversation, so moving on from the last one does
    not silence the next. */
 var text=ST_TEXT;
 if(!again&&typeof mtStory==='function')mtStory(text,safe);
 if(j3m&&typeof j3BankApply==='function')j3BankApply(j3m);
 ST_TEXT='';ST_PARSED=null;SRC_PASSED=false;if(typeof srcFresh==='function')srcFresh();STV.lastFound=kept;STV.lastT=entT;STV.lastOpen=!!kept.length;
 /* the line stays where it was once the box empties, see stSafe */
 STV.safeSaid=safe;
 /* THE PERSON STAYS ON THE JOURNAL, 27 November. This line sent the focus
    to the Release column so it took the room; the release is on the
    Imprints page now, so nothing here moves, and the status line below
    names where the banked imprints went. The Imprints page's release still
    offers them, from STV.lastFound and STV.lastOpen above (stRelModel). */
 /* the crisis line has said what the box is for, and the box has been used.
    crisisTalk forced STV.chat false on the way in, deliberately, so a crisis
    is met in the plain box and not inside a chat bubble; nothing used to set
    it back since the Talk button did that by hand. With Talk gone the
    conversation is the Journal's only normal state, so a finished crisis
    entry returns to it here rather than staying stuck in the write box with
    no way back. */
 /* A box opened by Type instead shuts with the entry it held, so the next
    one starts in the conversation, which is the Journal's own state; only
    the forced box stays (STV.novoice). Not on a refused save above: that
    line says the words are still in the box, so the box stays to hold them. */
 STV.crisis=false; STV.typed=false; STV.chat=!STV.novoice||!STV.dash;
 STV.banked=CURP?CURP.id+':'+entT:null;
 toYou();syncCh();if(typeof stRender==='function')stRender();render();
 /* A STORY KEPT WITH STARS IN IT SAYS SO, round QR. The person may choose
    not to type the hidden words, and the entry is still theirs; it is kept
    as it stands. What the line may not do is report the commit as if every
    word had been read. */
 var hid=maskedRuns(text).length;
 /* an entry srcSafe stopped is reported as kept and nothing else: the line
    beside it already says so, and "nothing read as charge" would be a claim
    about the words. And no sound, Emmy's ruling: a chime is a reward. */
 var wrote=storyShown(parsed), ns=again?k:wrote.length;
 var guessed=!again&&ns&&wrote.every(function(x){return x.guess;});
 status((safe?'Kept.':ns?'Committed. '+ns+(ns===1?' imprint':' imprints')+' written to the field.'
  +(guessed?' That is a guess.':'')+' They are in your bank, ready to release.'
  :k?'Kept. No feeling was named, so nothing moved.'
  :'Kept. Nothing here read as charge, so nothing moved.')
  +(hid?' '+hid+(hid===1?' word':' words')+' hidden behind stars by dictation could not be read.':''));
 /* nor for a loss told: nothing chimes on it, or right after it. Add to bank's cha-ching is here and
    nowhere else, after the browser kept it */
 if(typeof sfxHeavy==='function'&&(safe||(typeof cqgLoss==='function'&&cqgLoss(text))))sfxHeavy();
 else if(chime==='bank'){ if(typeof sfx==='function')sfx('bank'); }
 /* SeaQ put it in the bank: its own cue in place of the keep, and nothing on a hurt. An award earned here still sounds (earn, on the row). */
 else if(chime==='seaq'&&k)cqPickCue([text]);
 else if(typeof sfxYes==='function')sfxYes('story');
 return {ok:true,k:k,kept:kept,bands:bands,text:text,t:entT,saved:true};}

/* ============================================================
   THE DRAFT IS KEPT ON THE RECORD, the way the first run keeps its own
   (engine/journey.js, the walk's text; ui/onboard.js, obDraft). Pass 4 typed
   106 characters on the Story page, reloaded, and the box was empty: TDD
   section 47, "No user input should be silently discarded."

   It sits on the person's own record beside the entries it will become, so
   deleting the record deletes it, and it is checked at the boundary as the
   string it is (engine/schema.js). The record copy follows the box the moment
   the text changes, so a redraw inside the half second never brings back
   words that were just deleted; only the write waits, half a second after
   the last change, as obDraft does. A worked example is not a record and is
   never written. Commit and Clear take it off.

   THE REPLY LINE CARRIES THE SAME PROMISE NOW, round of 28 October. Before
   this a reply typed into #stcin but never sent lived only in SRC_CDRAFT, a
   variable, so closing the tab mid-reply lost it the way a half written
   story used to. It is the one timer below and the one write, on
   CURP.story.reply beside CURP.story.draft, so a reload or a tab closed
   inside the half second keeps whichever box had words in it, or both. */
function stDraft(){
 /* never one person's words onto another's record: a voice turn that lands
    after the picker moved is not the open record's (ST_OWN, ui/imprints.js) */
 if(!stMine())return;
 if(CURP)ST_OWN=CURP;
 if(!CURP||!CURP.story||(typeof S!=='undefined'&&S.who!==0))return;
 srcCheckVerdictText();
 var v=stSaid(); v=v&&v.trim()?v:null;
 var r=(typeof SRC_CDRAFT==='string'&&SRC_CDRAFT.trim())?SRC_CDRAFT:null, moved=false;
 if((CURP.story.draft||null)!==v){ if(v===null)delete CURP.story.draft; else CURP.story.draft=v; moved=true; }
 if((CURP.story.reply||null)!==r){ if(r===null)delete CURP.story.reply; else CURP.story.reply=r; moved=true; }
 var verdicts=v&&SRC_VERDICTS.length?evKept(SRC_VERDICTS,evLedger(v,[],{verdicts:SRC_VERDICTS})):[];
 if(JSON.stringify(CURP.story.draftVerdicts||[])!==JSON.stringify(verdicts)){
  if(verdicts.length)CURP.story.draftVerdicts=verdicts;
  else delete CURP.story.draftVerdicts;
  moved=true;
 }
 if(!moved)return;
 stDraftStop(); STV.draftT=setTimeout(stDraftSave,500);}
function stDraftStop(){ if(STV.draftT){clearTimeout(STV.draftT); STV.draftT=null;} }
/* a refusal is said once until a save lands again, because a line on every
   pause in typing would bury the box it is about */
function stDraftSave(){
 stDraftStop();
 var ok=pSave();
 if(!ok&&!STV.draftFail&&typeof status==='function')
  status('This browser would not save. Your words are in the box and not on your record, so copy them before you reload.','fail');
 STV.draftFail=!ok;}
/* the half second is a debounce with no flush, so a tab that closes or reloads
   inside it loses the sentence the person was in, and never says so: the write
   never reaches the store at all. The same flush ui/personas.js carries. */
if(typeof addEventListener==='function')['pagehide','visibilitychange'].forEach(function(ev){
 addEventListener(ev,function(){ if(STV.draftT)stDraftSave(); });});
/* back into the box when the box is empty, which is a reload or a commit of
   somebody else's words through stCommit. The two halves are independent: a
   reload can find words waiting to be sent, words already sent and not yet
   committed, both, or neither. */
function stDraftBack(){
 if(!stMine())return;
 if(!CURP||!CURP.story||(typeof S!=='undefined'&&S.who!==0))return;
 if(!ST_TEXT&&typeof CURP.story.draft==='string'){
  STV.held={pid:CURP.id,t:CURP.story.draft};
  ST_TEXT=CURP.story.draft; ST_PARSED=ST_TEXT.trim()?parseStory(ST_TEXT):null; ST_OWN=CURP;
  SRC_VERDICTS=Array.isArray(CURP.story.draftVerdicts)?CURP.story.draftVerdicts.slice():[];
  SRC_VERDICT_TEXT=SRC_VERDICTS.length?ST_TEXT.trimEnd():'';
 }
 if(!SRC_CDRAFT&&typeof CURP.story.reply==='string'){SRC_CDRAFT=CURP.story.reply; ST_OWN=CURP;}}
/* THE SAME STORY TOLD AGAIN AFTER A RELOAD IS ONE STORY, 25 December. The new
   telling holds every word of the held one, so it takes its place and nothing
   is lost; anything else is the next thing they said and is added to it. */
function stHeldAgain(v){
 var h=STV.held, f=function(x){return String(x||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();};
 if(!h||!CURP||h.pid!==CURP.id||h.t!==ST_TEXT||!f(h.t)||(f(v)+' ').indexOf(f(h.t)+' ')!==0)return false;
 STV.held=null; ST_TEXT=''; ST_PARSED=null; SRC_CHAT=[]; SRC_FROM=0; return true;}
/* THE OPEN RECORD CHANGED UNDER THE JOURNAL, 3 November. Called at the head
   of render() (ui/ui.js), stRender and stFieldPaint, so every route CURP
   moves by is met before anything is painted: loadP, the picker, an import,
   a new record. Returns true when the words were someone else's, so the
   caller redraws the whole Journal and not only what stFieldPaint patches.

   It is the commit's own reset (stCommit), because a switch is the same
   fact: the entry on the page is no longer this person's. The words are not
   lost. stDraft put them on their own record as they were typed, so the
   pending half second is written now, while they are still that record's,
   and they come back through stDraftBack when that record is opened again.
   lastFound and lastT go too: they are the last commit's, and the release
   picker credits a run to them (relPick's story_t). A recording still
   running is stopped, because its next words would land on the next record.
   The safe line goes too, where the commit keeps it: STV.safeSaid and
   SRC_SAFE_UP are the last person's, and a switch left the next person the
   line, the door, and the line said aloud on Talk, with nothing written.
   SRC_SAFE_UP is cleared here and not in srcFresh, which Commit also calls,
   so the line kept standing at Commit is not said a second time. */
function stOwn(){
 var cur=(typeof CURP!=='undefined')?CURP:null;
 if(ST_OWN===cur)return false;
 if(ST_OWN===null){ ST_OWN=cur; return false; }
 if(STV.draftT){ stDraftStop();
  if(typeof pPersist==='function'&&!pPersist()&&typeof status==='function')
   status('This browser would not save. The words you left in the Journal are on this page and not on your record.','fail');}
 if(ST_LISTEN||ST_WANT_LISTEN){ ST_WANT_LISTEN=false; ST_LISTEN=false; ST_LISTEN_T0=null; ST_LIVE='';
  try{ if(ST_REC)ST_REC.stop(); }catch(e){} stMicSilentDisarm(); stMicAnnounce(); }
 if(typeof srcModelInvalidate==='function')srcModelInvalidate();
 ST_OWN=cur;
 srcVoiceReconcilePeer();
 srcChangeHistory(null);
 /* ST_HELLO_ON is not among what a change of profile clears: once she is on the page she stays, or a person
    with no reading comes back from an example to an empty ring (uniHandBack, ui/panels.js) */
 ST_TEXT=''; ST_PARSED=null; SRC_PASSED=false; SRC_SAFE_UP=false; if(typeof srcFresh==='function')srcFresh();
 STV.lastFound=[]; STV.lastT=null; STV.unsaved=null; STV.safeSaid=false; STV.lastOpen=false;
 stDraftBack();
 return true;}

/* refresh only what the text moves, so typing never loses the caret */
function stRefresh(){
 srcVoiceReconcilePeer();
 /* the next entry has started, so the line about the last one goes */
 if(ST_TEXT&&ST_TEXT.trim())STV.safeSaid=false;
 stDraft();
 /* the caret is put back only where it was: a spoken turn lands here too,
    and with the Dashboard's box always on the page (16 November) focusing
    it unasked would raise a phone's keyboard in the middle of talking */
 var keep=document.getElementById('sttext'), pos=keep?keep.selectionStart:0,
  had=!!keep&&document.activeElement===keep;
 /* the counter is gone, see stRender: nothing is written into .st-ct */
 var ap=document.getElementById('stapply');
 /* THE WORD DEPENDS ON WHICH #stapply IS IN THE DOCUMENT, 9 November. One
    id, two mutually exclusive places it can render (STV.chat&&STV.dash's
    own .st-lsbank in the bank row, reading "Imprints" (it read Bank until 22 December); every other state's
    arrow button in .st-bar, labelled "Commit", see ui/storyui.js's own
    stRender). This refresh runs on every keystroke, well after either
    render chose its word, and used to reset it to "Commit" unconditionally
    whichever button it found; now it reads the class that marks which one
    it actually found rather than guessing. */
 if(ap){ap.disabled=!ST_PARSED;
  var apn=(ST_PARSED&&ST_PARSED.imprints.length)||0;
  /* THE BANK'S BUTTON IS A WORD AND NOTHING ELSE, so its whole contents
     are that word and the count and there is no child to lose. */
  if(ap.classList.contains('st-lsbank')){ap.setAttribute('aria-label','Imprints'+(apn?', '+apn+' to add':''));}
  /* THE ARROW AND THE BADGE SURVIVED NO KEYSTROKE, 13 November. This read
     ap.textContent='Commit'+count for both buttons, and textContent
     replaces every child node, so each character typed threw away the
     arrow stRender builds (an inline svg, see #stapply there) and the
     .st-sendn badge with it, and wrote the word "Commit" back into the
     44 pixel round button his 9 November ruling, "replace the commit
     button with an arrow", had taken the word off. Reproduced in real
     Chromium on the built file before this line was touched: the
     button's own innerHTML went from <svg ...></svg><b
     class="st-sendn">8</b> to the string "Commit 8" on one key, with
     zero svg elements left in it. The badge is its own element now and
     only it is written, the way #stvn, the Archive count beside it,
     already works: a parent that owns an icon is not also a shelf for a
     count, the same lesson .st-lsico records at stRender.

     AND THE NAME MOVES WITH THE COUNT. stRender writes the count into
     aria-label and title as a sentence that says what it counts (the
     UNPACK rule, 2 October: a number never stands alone), so a count
     that is live here and a sentence that is not would leave a screen
     reader and a tooltip quoting a figure the badge no longer shows.
     Both are rewritten from the same apn. */
  else{
   var apb=ap.querySelector('.st-sendn');
   if(apn){ if(!apb){apb=document.createElement('b'); apb.className='st-sendn'; ap.appendChild(apb);}
    if(apb.textContent!==String(apn))apb.textContent=String(apn); }
   else if(apb)apb.remove();
   ap.setAttribute('aria-label','Commit'+(apn?', '+apn+' imprints':''));
   ap.setAttribute('title','Commit'+(apn?', '+apn+' imprints found in your words':''));}}
 /* THE HERO VIEW LEAVES REST THE MOMENT A TURN LANDS, same reason the
    word above is read live rather than guessed: srcTurnCommit calls
    this, not a full stRender, every time a spoken sentence finalises
    (ui/storyui.js's own ST_REC.onresult), and heroRest (stRender's own
    flag) would otherwise sit stale at the old, textless render until
    something else happened to re-render the whole flow. Caught by
    tests/sound.js's real-browser round: a turn landed, and the real
    Commit button it then pressed was still hidden from before the
    turn existed. Mirrors stRender's own heroRest exactly; the only
    thing this adds is that it also runs here, live. */
 var jr=document.getElementById('stjr');
 if(jr)jr.classList.toggle('st-rest',!STV.dash&&!STV.typed&&!ST_LISTEN&&!STV.crisis&&!ST_TEXT);
 stRead();
 stMaskPaint();
 stAsidePaint();
 /* the rail's summary of the conversation follows every turn, not only a
    render (stConvSumHtml, below); it reads no reading, so it costs a turn
    nothing it was not already paying */
 if(STV.dash&&typeof railInsight==='function')railInsight();
 stFocus('write');
 /* the highlight is refreshed with the count, not with the whole surface,
    because stRefresh exists so typing never loses the caret. */
 stPaintHL();
 stPaintAll();
 if(had){keep.focus(); try{keep.setSelectionRange(pos,pos);}catch(e){}}}
/* the stars line under the box, kept in step with the text as it is typed
   over, so it goes the moment the last hidden word has been typed in */
function stMaskPaint(){
 var e=document.getElementById('stmask'); if(!e)return;
 var runs=maskedRuns(ST_TEXT), n=runs.length, say=maskedSay(runs);
 e.hidden=!n;
 if(n){ e.setAttribute('data-tip-t',stMaskLabel(n)); e.setAttribute('data-tip',say); e.setAttribute('aria-label',say);
  var s=document.getElementById('stmaskn'); if(s)s.textContent=stMaskLabel(n); }}
/* and the set aside line under it, S5, kept in step the same way. The text is
   the engine's; this only says whether there is any. */
function stAsideSay(){
 return (ST_PARSED&&ST_TEXT&&ST_TEXT.trim()&&typeof asideSay==='function')?asideSay(asideOf(ST_TEXT,ST_PARSED)):'';}
function stAsidePaint(){
 var e=document.getElementById('staside'); if(!e)return;
 var s=stAsideSay(); e.hidden=!s; e.textContent=s;}
/* everything below the sentence, off the one read */
function stPaintAll(){
 STC.sync(); stRelayout();
 srcPaint(); stPendPaint(); stListPaint(); stVaultCount(); stRelPanel();
 impRender();
 /* the Full view's left rail reads the same ST_PARSED as everything above,
    here, so a key typed or a turn landed by voice moves it with the chart
    (stRefresh reaches this too, not only stRender). ui/stdash.js. */
 if(typeof stDashLeft==='function')stDashLeft();
 stUniSync();
 stHeroPlace();}
/* THE FIELD MOVED UNDER THE PAGE. render() calls this on the Story, because
   a release that finishes, an undo, or a profile change all change what is
   held, what the release column offers and what the vault holds, and none of
   them passes through this file. Without it the vault read 0 after a run
   until the tab was left and entered again. */
function stFieldPaint(moved){
 if(!document.getElementById('stflow'))return;
 /* A PROFILE CHANGE IS NOT A PATCH, 3 November. Everything below patches
    the record's half of the page, and the words, the box, the conversation
    and the Full view's Energy rail are the other half. They were never
    refreshed here, so a switch on the Journal kept the last person's story
    on screen under the next person's name. moved is render()'s own stOwn,
    which has already run by the time this is reached. */
 if(stOwn()||moved){ stRender(); return; }
 /* a lighting change arrives here too, and the chart's ink is read off it.
    Only then: reading it forces a style flush, and render() runs on every
    slider step. */
 if(STC.cv&&STC.lit!==S.theme){STC.lit=S.theme; stInk(); STC.dirty=true;}
 stVaultCount(); stRelPanel();
 if(STV.list==='vault')stListPaint();
 /* a release moves what is running hot, so an open preview is repainted with
    it. The windows are cached on the record, so this is one pass over the 112. */
 if(STV.ana)stAnaPaint();
 /* the bank only while it is open. Closed, its rail is not drawn, and
    stBank repaints it on the way in, so nothing stale is ever on screen.
    Repainting it here on every render() was measured doubling the work a
    lighting change does on this tab. */
 if(STV.bank)impRender();}

/* ============================================================
   SOURCE AI, THE SPEAKING HALF. The listening half is engine/sourceai.js
   and the whole behaviour is written down in reviews/SPEC-source-ai.md.

   Scripted. No model is called: every line below is chosen by srcTurn off a
   count the person can check in their own words. It said so on screen, a
   small "scripted" beside its name, until round LO, his words: "Remove the
   text that says scripted." The fact is unchanged and is still written down
   in the spec above; only the label is off the page.

   Four moves, and the person decides which one it makes:
     open    the opening question, which a press turns to another one
     listen  it has heard something and asks nothing. The seat nearest a
             question and its rung show as a gauge; the words it heard are
             on the chart beside it, in the lanes they landed in.
     ask     one why question, about one seat, at seven or over
     pass    the person pressed Move on. "Cool." Nothing more is asked in
             this entry, however much more it hears. His words: "it's their
             job to lead ... if they want to move on, source's job isn't to
             dig deeper, it's just to go cool."

   What it may say is narrow on purpose. A place in the body, how often the
   story comes back to it, and the person's own words. Never an address, a
   fetter or a saboteur, because those are definitions and the ruling is that
   it discerns the energy and does not define it. Never a because about the
   person, since nothing the instrument measures is a cause. It asks why and
   the person answers, which is how the root gets found by the person who
   carries it.

   ONE BECAUSE IS ALLOWED, AND IT IS ABOUT THE BODY, NOT THE PERSON. Ruled 27
   September, his words: "Source AI also needs to add a why, right? Why you're
   releasing this. This is the most important part ... The stress response is
   impairing the nerve flow. While the story happened, the resistance is
   blocking the flow. So to bring you back to stasis and the baseline, all
   stories must go." That is a why of release, the mechanism the product
   already states as its definition of Charge, and it says nothing about why
   the person is the way they are. So the rule above still holds for the root:
   Source AI never answers the why it asks. See srcWhy below.

   THE HEARD ROWS WENT TO THE CHART. They printed each seat, the words heard
   there and the rung, which is exactly what a lane of the instrument now
   draws: the name, the words standing on it, and the ten pips at its right.
   Printing both would be the same reading in two places to disagree.
   ============================================================ */
var SRC_PASSED=false;
/* THE OPENER IS HIS SECOND WORDING, AND IT USES THE NAME. It was "What are
   we writing about today?", one of the two he offered at round GO. Round JS
   replaced it in his own words: "That's not quite what I want you to use. We
   need to invite them to writing. We first need to welcome them with their
   name. Hello, Lance. What would you like to write about today? Or would you
   like me to offer some suggestions?" Recorded in DECISIONS.md as ruled and
   not built. Built at round LT, where he asked for the questions to read like
   "a friend who knows me very well".

   The name is the first name the person entered on the intake, who.first,
   and nothing else: a profile called Custom is not greeted as Custom, and a
   worked example is not greeted by a case name. No name, no greeting, and the
   question stands alone.

   HIS LAST SENTENCE IS NOT PRINTED, AND THAT IS A CHOICE FOR HIM TO OVERRULE.
   "Or would you like me to offer some suggestions?" is a yes or no with no
   yes and no on the screen. The two buttons beside the question are the
   offer: one turns to another question, one builds one from what the person
   wrote. The sentence would describe the buttons next to the buttons. */
/* ROUND OT, his words: "I want the output to be a little bit more casual. So I
   was saying, what would you like to write about today? Say, what are we
   writing about today?" The round JS wording above is replaced by the one he
   first offered at round GO, at his own request.
   SUPERSEDED, look-dev reconciliation, section 109, his words with a Page
   mock-up in front of him: "What are we talking about today? That's new.
   That's what we're using." A later, explicit, in-context ruling over the
   same line -- not a guess, not drift. Round OT's reasoning kept above
   rather than deleted, in case it needs to be reopened.
   OVERRIDDEN, 19 December, his words: "instead of what are we talking about
   today, just something casual ... Like you're having a conversation with a
   friend who just happens to be a CQ of 100." The opener is "Hey. What's
   going on?": it asks what is happening, which is a story and not a mood,
   and it is what a friend says. SRC_OPEN is the question alone, so the
   named greeting still carries it and the voice still finds it (srcSpeak). */
var SRC_OPEN='What\u2019s going on?';
function srcOpen(){
 var hi=cqWelcomeLine(); if(hi)return hi;
 var ask=cqNameQuestion(); if(ask)return ask;
 var step=stepAskLine(); if(step)return step;   /* yesterday's step (ui/stepask.js) */
 var back=cqBackLine(); if(back)return back;   /* one of the two opens, never both */
 return cqHelloSay(srcHelloLine(),cqCallName());}
/* ONE HELLO A VISIT: the screen draws the opener many times and the voice says the line it shows, and a talk that
   runs past noon keeps its own. The last visit's line is kept in the browser store, never on the record */
var SRC_HELLO='', SRC_HELLO_KEY='source.hello';
function srcHelloLine(){
 if(SRC_HELLO)return SRC_HELLO;
 var last=''; try{last=localStorage.getItem(SRC_HELLO_KEY)||'';}catch(e){}
 /* one whose sound this browser already holds is picked first, so the press
    is heard at once (srcHelloNext below), and never the last visit's line */
 var hour=new Date().getHours(), ready=CQ_HELLO[cqHelloPart(hour)].filter(function(l){return l!==last&&srcHelloKept(l);});
 SRC_HELLO=ready.length?ready[Math.floor(Math.random()*ready.length)]:cqHelloPick(hour,last,Math.random()*1000);
 /* a browser that will not keep it only means a line may come round again */
 try{localStorage.setItem(SRC_HELLO_KEY,SRC_HELLO);}catch(e){}
 return SRC_HELLO;}
/* THE FIRST LINE MAY BE A THREAD, 22 December, the owner: "picking up the
   thread is good." engine/threads.js keeps where a person left off, as one
   plain phrase each. At the conversation's first line, once a day, CQ may
   say "Last time you were on the boss thing. Want to pick that up?" in
   place of the opener and never beside it: it is the one first line, so
   tests/srcconvo.js section 5 (the opener is said once) still counts one.
   srcThrOffer only asks: it writes nothing, so a screen that draws the line
   on every render has spent nothing. The offer is spent when the voice has
   played it (srcSpeak, thrOffered), and a yes or a no to it is read by
   srcModelTopic on the next turn. Held back when: the safety door is up,
   the record is a worked example (it never has a ledger), the person has
   already begun, or the mic has been open under twenty seconds with them
   talking (thrOffer). The line goes through srcLineOk like every line CQ
   says, and a line the check holds is simply not offered. */
var SRC_THR={pending:null,awaiting:null,active:'',pin:null,first:null,shut:false,held:null,told:[],wait:[],last:{}};
/* the minutes to add to UTC for the person's own day, the one place the page
   works it out for the ledger */
function srcThrOff(){return -new Date().getTimezoneOffset();}
/* a ledger write that did not hold is said, never swallowed. A worked example
   and a turn with nothing to keep are not failures. */
function srcThrTold(w){
 if(!w||w.ok||/^(?:Example|Nothing|NoProfile|NoThread|Held)$/.test(w.err||'')||typeof status!=='function')return w;
 /* each failure by what it was: an unreadable ledger was reported as the
    browser refusing a write it was never asked to make */
 status(w.err==='Broken'?'Your saved threads could not be read, so nothing was changed.'
  :w.err==='Full'?'That thread is full. The new piece was not added.'
  :'Not saved. Your browser refused the write. Your threads are as they were.','fail');
 return w;}
/* NOTHING IS KEPT WITHOUT A YES, 25 December, his rule. A thread the words
   found and one the model heard wait here, in page memory, one row each; the
   yes to "Keep this?" writes them (catchDone) and a no empties it. A talk left
   without the ask writes nothing, and rows already on the record are not
   touched. */
function srcThrWait(pid,item){
 var w=SRC_THR.wait||[], old=w.filter(function(x){return x.pid===pid&&x.item.id===item.id;})[0];
 if(old){item=Object.assign({},old.item,item,{loss:!!(old.item.loss||item.loss),k:old.item.k||item.k,w:old.item.w||item.w,
   pc:(old.item.pc||[]).concat(item.pc||[])});}
 SRC_THR.wait=w.filter(function(x){return x!==old;}).concat({pid:pid,item:item});
 if(SRC_THR.told.indexOf(item.id)<0)SRC_THR.told.push(item.id);}
/* the yes. iso is the entry the story was just saved as, so each row names it.
   The pieces they said on the way down go in under the same yes, each pulled
   from the one before it, names taken out and what they turned down left out. */
function srcThrKeep(list,iso){
 (list||[]).forEach(function(h){
  var own=typeof avOwn!=='function'||avOwn(), item=Object.assign({},h.item,iso?{s:iso}:{}), pc=item.pc||[], up=null; delete item.pc;
  var w=srcThrTold(thrRecord(h.pid,[item],{now:Date.now(),own:own}));
  if(!w||!w.ok||!pc.length)return;
  var who=srcModelWho(CURP,authSession());
  pc.forEach(function(x){
   if(srcGone().some(function(g){return lucDenied(x.p,g);}))return;
   var it={p:srcModelStrip(x.p,who).text,l:x.l,loss:item.loss}; if(up)it.u=up;
   var a=srcThrTold(thrAddPiece(h.pid,{id:item.id,p:item.p},it,Date.now(),own));
   /* the newest one kept is what a release from it is about. It outlives the talk:
      saving the story starts a fresh one before the release runs */
   if(a.ok){up=a.piece; SRC_THR.last[item.id]=a.piece;}});});
 SRC_THR.wait=[];}
function srcThrUnwait(test){SRC_THR.wait=(SRC_THR.wait||[]).filter(function(x){return !test(x.item);});}
/* A THREAD IS HEARD ONCE THE PERSON ANSWERS, 24 December. The ledger was written
   on the turn a phrase was heard, before CQ had asked and before they had said
   a word about it. What is heard is held here, in page memory, and it is
   written on the turn that answers CQ's question. A refusal, a complaint, a
   correction or another subject throws it away; a reply that asked nothing
   leaves it held; leaving the page forgets it. */
function srcThrAnswered(v){
 var t=String(v||'').replace(/[\u2018\u2019]/g,"'").trim(), n=t.split(/\s+/).length, ans=thrAnswer(t);
 if(!t||ans==='no'||ans==='drop'||stSafe()||thrNewStory(t)||SRC_TOPIC_UPSET.test(t)||/\brather not\b/i.test(t))return false;
 /* "No, he just left" answers a question; a bare no may be a refusal of it */
 if(SRC_PULL_RX.test(t)&&(n<=3||!/^(?:no|nah|nope)\b/i.test(t)))return false;
 return !srcAct(t)&&!srcIntent(t);}
function srcThrSettle(v){
 var h=SRC_THR.held, asked=false; if(!h)return;
 for(var i=SRC_CHAT.length-1;i>=0&&SRC_CHAT[i].w!=='me';i--)if(/\?/.test(String(SRC_CHAT[i].q||'')))asked=true;
 var gone=h.pid!==CURP.id||!srcThrAnswered(v);
 if(!asked&&!gone)return;
 SRC_THR.held=null; if(gone)return;
 var said=thrSaid(v,srcCqLast()); if(said)h.item.pc=(h.item.pc||[]).concat(said);
 /* the answer may be where the loss is said, so it is read with it */
 var conv=srcConvText()+'\n'+v; try{h.item.loss=h.item.loss||!!srcAngleLoss(conv,parseStory(conv).hits);}catch(e){}
 if(typeof avOwn!=='function'||avOwn())srcThrWait(h.pid,h.item);}
/* A NO AND A DROP IT, READ ON THE TURN ITSELF, 24 December. They were read only
   where the model's request is built, so with the model away a no was never
   kept, and an offer left unread there could be answered by a yes to some later
   question. A no rests the row that was offered; "drop it" drops it, or drops
   the thread the talk is on when nothing was offered. shut then keeps the
   earlier turns of this talk from opening the same thing again by themselves:
   after a no only what the person says next can (srcThrRecord). */
function srcThrTurn(v){
 try{
  if(typeof thrAnswer!=='function'||typeof CURP==='undefined'||!CURP)return;
  var own=typeof avOwn!=='function'||avOwn(), aw=SRC_THR.awaiting, ans=thrAnswer(v);
  srcThrSettle(v);
  /* "How did it go?" was put to them, heard or only read: it is not asked twice, whatever they say */
  var tp=SRC_THR.pending; if(tp&&tp.took&&!tp.done&&tp.pid===CURP.id){tp.done=true; srcThrTold(thrAsked(tp.pid,tp.took,Date.now(),own,srcThrOff()));}
  if(aw&&aw.took)return;
  if(aw&&aw.read){SRC_THR.awaiting=aw=null;}
  if(aw)aw.read=true;
  /* a no to "How is it now?" is about the release, and there is no thread to rest */
  if(aw&&aw.back){if(ans==='no'||ans==='drop')srcThrTold(thrBacked(aw.pid,aw.back,Date.now(),own,srcThrOff(),true)); return;}
  if(ans==='no'&&aw){srcThrTold(thrDecline(aw.pid,Date.now(),own,aw.row,srcThrOff())); SRC_THR.shut=true;}
  /* a drop it said to a plucked phrase is about that phrase, which was never kept */
  else if(ans==='drop'&&(aw||SRC_THR.pin&&!(SRC_PLUCK.asked&&SRC_PLUCK.st&&SRC_PLUCK.st.wait))){
   if(aw)srcThrTold(thrOffered(aw.pid,Date.now(),own,srcThrOff()));
   var gone=aw?aw.row:SRC_THR.pin; srcThrUnwait(function(x){return x.id===gone.id||x.p===gone.p;});
   if(aw||thrRows(CURP.id).some(function(r){return r.id===gone.id;}))srcThrTold(thrDrop(aw?aw.pid:CURP.id,gone,Date.now(),own));
   SRC_THR.shut=true; SRC_THR.pin=null; SRC_THR.first=null; SRC_THR.active='';}
 }catch(e){}}
/* THE OFFER IS READ ON THE FRIEND DOOR, which holds a line for what a friend
   must never do (a feeling, memory or body of its own, advice about another
   person, a promise, pressing after a no, a pattern the person did not name)
   and not on the talk kind, whose point 7 reads "last time" as a claim of a
   pattern about no claim in the ledger. The offer is a fact from this device's
   own ledger, not a pattern the app is asserting, so it is checked as what it
   is, and srcSpeak is told so below (thrLine) so the same line is not held a
   second time under the stricter reading. */
var SRC_THR_CTX={kind:'friend',text:'',last:''};
function srcThrOffer(){
 if(typeof thrOffer!=='function'||typeof CURP==='undefined'||!CURP)return null;
 /* said and not yet answered: the screen keeps the line that was said, not
    the opener it would otherwise fall back to once SRC_OPENED is set */
 if(SRC_THR.awaiting&&SRC_THR.pending&&SRC_THR.pending.pid===CURP.id)return SRC_THR.pending;
 if(SRC_OPENED)return null;
 try{
  if(typeof avOwn==='function'&&!avOwn())return null;
  if(stSafe())return null;
  if(SRC_THR.pending&&SRC_THR.pending.pid===CURP.id&&!SRC_THR.pending.done)return SRC_THR.pending;
  var said=SRC_CHAT.some(function(r){return r.w==='me';})||!!STV.typed;
  /* what they said yes to being asked about, on its day, comes before the rest (thrDue) */
  var tk=thrDue(CURP.id,Date.now(),{said:said,off:srcThrOff()}), ts=tk&&cqgLine('Hey.',{back:tk.p})[0], tc=tk&&{kind:'friend',text:tk.p,last:''};
  if(ts&&srcLineOk('Hey. '+ts,tc)){SRC_THR.pending={pid:CURP.id,took:tk.p,say:'Hey. '+ts,ctx:tc}; return SRC_THR.pending;}
  /* what was released comes before what was left open, and is the day's one look
     back (S4, hubFollow). ctx carries the names, because the receipt is what says
     them and the person has said nothing yet */
  var f=cqCard('receipts').read.follow({said:said}), fs=f&&'Hey. '+f.say, fc=f&&{kind:'friend',text:f.nm,last:''};
  if(f&&srcLineOk(fs,fc)){SRC_THR.pending={pid:CURP.id,back:f.id,nm:f.nm,say:fs,ctx:fc}; return SRC_THR.pending;}
  /* AND WHAT WAS LEFT OPEN IS NOT OFFERED HERE, 24 December, his talk that
     night: "Let's choose a new thread", said twice. The hello is a hello. He
     asks to pick it up and the hub answers from the same ledger (HUB_THREAD).
     Unless he said yes to coming back to it, 25 December (ui/memoryui.js): that
     one he asked for, and its line has the way out in it. */
  return null;
 }catch(e){return null;}}
/* THE PLUCK ON THE PAGE, 24 December (engine/pluck.js picks, paces and words
   it; this asks it, once a turn). A phrase the rules are sure of is asked by
   the device, at once, and that turn makes no request, so two voices can never
   answer one turn. A shrug goes to the reply model with the phrase beside it
   where a model is live, and is asked here where none is. asked is the line
   that was really put to the person: an answer counts only when it follows it.
   Page memory; srcFresh empties it. */
var SRC_PLUCK={row:null};
function srcPluckCur(turn,model){
 var u=srcLatestUserTurn(), P=SRC_PLUCK; if(!u||typeof pluckStep!=='function')return null;
 /* the words were put right after they were read (srcTurnFix): a phrase no longer in them is let go */
 if(P.row===u&&P.pick&&u.t.indexOf(P.pick)<0){P.st.wait=null; P.asked=null; P.note=''; P.pick='';}
 if(P.row===u)return P.cur&&/^(?:ask|listen)$/.test(turn.move)?P.cur:null;
 var prev=null, st=P.st||null, cx, out;
 for(var i=SRC_CHAT.indexOf(u)-1;i>=0&&!prev;i--)if(SRC_CHAT[i].w==='src')prev=SRC_CHAT[i];
 if(st&&st.wait&&!(P.asked&&prev&&prev.key===P.asked.key&&prev.q===P.asked.q&&!(HUB.log||[]).some(function(x){return x.after===prev;})))st=Object.assign({},st,{wait:null});
 try{
  cx={safe:stSafe(), mis:catchMis(u), cq:prev&&prev.q||'', follow:!!SRC_THR.active&&SRC_THR.active!==P.active,
   /* where it sits, Release it? and a request to go deeper go before a pluck */
   quiet:!!(srcTurnRead().act||srcTurnRead().deep||SRC_DEEP||u.ask||lucHush(u.t)||srcShiftAsk(u.t)||stOfferNow()||turn.act||SRC_PASSED||SRC_VENT||SRC_LISTEN_PAUSE||SRC_CPRESS||!/^(?:ask|listen)$/.test(turn.move)||srcNoAsk(null)||srcIdentityPlan(turn).quiet||(model&&cqgRead(u.t,srcGuideCtx(u,srcCqLast())).k))};
  out=pluckStep(st,u.t,cx);
 }catch(e){SRC_PLUCK={row:u,st:st}; return null;}
 P=SRC_PLUCK={row:u,st:out.state,cur:null,note:'',more:'',asked:null,from:out.pluck?u:P.from,active:SRC_THR.active};
 if(out.kept)P.more=srcPluckKeep(out.kept.p,P.from,out.kept.kind,u.t,prev&&prev.q);
 var pk=out.pluck; if(!pk)return null; P.pick=pk.quote;
 if(!pk.sure&&model){P.note=pk.quote; return null;}
 var ctx=srcTalkCtx({kind:'friend'});
 if(!srcLineOk(pk.line,ctx)){P.st.wait=null; return null;}
 P.cur={w:'src', key:'pluck|'+out.state.n, q:pk.line, mv:turn.move, pluck:pk.quote, mCtx:ctx};
 /* the question is about this phrase, so its answer keeps this and not one held before it (srcThrSettle) */
 P.asked=P.cur; SRC_THR.held=null; return P.cur;}
/* ANSWERED, SO IT WAITS FOR THE YES, under the words they said. It becomes the
   pinned one, so what follows joins it and is not a second row. Hands back the
   aim for this turn. */
function srcPluckKeep(p,from,kind,answer,asked){
 try{
  p=srcModelStrip(p,srcModelWho(CURP,authSession())).text; if(!p||p.indexOf('[')>=0)return '';
  if(typeof avOwn==='function'&&!avOwn())return 'more about '+p;
  var now=Date.now(), id='pl'+thrId(now), conv=srcConvText(), loss=false;
  try{loss=!!srcAngleLoss(conv,parseStory(conv).hits);}catch(e){}
  /* the phrase is the first piece, and what they answered is pulled from it */
  var said=answer?thrSaid(answer,asked):null;
  srcThrWait(CURP.id,{id:id,p:p,a:'pluck',loss:loss,k:kind,pc:[{p:p,l:thrLevel(p,'')}].concat(said||[])}); SRC_THR.pin={id:id,p:p,t:now}; SRC_THR.first=from||null;
  return 'more about '+p;
 }catch(e){return '';}}
/* THE LEDGER, WRITTEN. Called when a turn ends with something still open: the
/* THE LEDGER'S NEXT ROW, HELD. Called when a turn ends with something still
   open, and written by srcThrSettle once the person answers: the
   phrase is the person's own word for it (srcSpot, thrFromSpot) or the thread
   they said yes to, never one the app made up, and a worked example writes
   nothing. loss is read off the talk so far, so a thread that was about a
   loss is never offered cold. A fault here never costs a person their turn,
   and a write the browser refused is said (srcThrTold). */
function srcThrRecord(conv,text,angle,who){
 try{
  var mine=srcLatestUserTurn(); if(mine&&mine.mis)return;
  if(typeof thrRecord!=='function'||typeof CURP==='undefined'||!CURP||(typeof avOwn==='function'&&!avOwn()))return;
  var sp=srcSpot(text)||(SRC_THR.shut?null:srcSpot(conv)), p=thrFromSpot(sp)||SRC_THR.active;
  if(p)p=srcModelStrip(p,who).text;
  if(p&&srcGone().some(function(g){return lucDenied(p,g);}))return;
  /* ONE STORY IS ONE THREAD, 22 December (CQ review, step 3): each new name
     used to be its own phrase and its own row, boss, husband and dad, and the
     model was handed whichever was newest. The id is pinned when the story
     starts and the next turns attach to it (thrPin), under the phrase it was
     opened with, unless the person clearly starts another story. first is the
     person's own row that opened it, which is where srcThreadStory starts. */
  var pin=thrPin(SRC_THR.pin,text,p,Date.now()); if(!pin)return;
  if(!SRC_THR.pin||SRC_THR.pin.id!==pin.state.id){SRC_THR.first=typeof srcLatestUserTurn==='function'?srcLatestUserTurn():null;}
  SRC_THR.pin=pin.state;
  var loss=false; try{loss=!!srcAngleLoss(conv,parseStory(conv).hits);}catch(e){}
  var told=thrSaid(text,typeof srcCqLast==='function'?srcCqLast():'');
  SRC_THR.held={pid:CURP.id,item:{id:pin.item.id,p:pin.item.p,a:angle,loss:loss,k:sp&&sp.kind,w:thrRole(sp),pc:told?[told]:[]}};
 }catch(e){}}
/* THE STORY SO FAR FOR THE MODEL, 22 December (CQ review, step 3). The request
   carries the last SRC_TALK_RECENT_MAX messages and the server will not take
   more, so the beginning of a long story fell off the edge: the boss was gone
   when dad arrived. These are the person's own earlier turns of the pinned
   thread that the recent window no longer holds, oldest first, through the
   same filter every earlier turn goes through (srcTalkTurn). They travel only
   inside the person brief, which has its own 1200 character cap and its own
   session yes (srcPersonBrief). */
function srcThreadStory(recent,who){
 try{
  if(!SRC_THR.pin||!SRC_THR.first)return [];
  var me=SRC_CHAT.filter(function(r){return r&&r.w==='me';}), from=me.indexOf(SRC_THR.first), cur=srcLatestUserTurn();
  if(from<0)from=0;
  var inWin={}; (Array.isArray(recent)?recent:[]).forEach(function(x){if(x&&x.speaker==='them')inWin[x.text]=1;});
  return me.slice(from).filter(function(r){
   if(r===cur)return false;
   var tr=srcTalkTurn(r,who); return !!tr&&!inWin[tr.text];}).map(function(r){return srcHeldOld(r.t)?'':lucStory(r.t);}).filter(Boolean);
 }catch(e){return [];}}
/* SIMPLE, STRAIGHTFORWARD, DEEP. His three words for what the page should
   ask. Each is a physical event a person can answer from memory, the shape
   funnel/questions.js already proved works in this product, and none of them
   names a feeling for the person. One at a time, turned by the day, so the
   page does not become furniture.

   THEY WERE A SECOND LINE UNDER THE OPENER, AND THEY ARE THE OPENER'S NEXT
   QUESTIONS NOW. Round LO, his words: "have source AI question have a button
   to generate new questions ... Remove the text that says or start from
   where did you feel it first." That line was "Or start from" and one of
   these, picked by the day, and on the day he read it the day picked "Where
   did you feel it first?". The line is gone and the list is what the button
   walks. The opener is still his own sentence and still comes first; the
   first press lands on the day's question, which keeps the turn by the day,
   and each press after it is the next one round. SRC_QI is where the walk
   is, and below nought means the opener. It is not reset by Clear or by a
   new entry, because the question a person chose is theirs until they press
   again.

   REWRITTEN AT ROUND LT, his words: "these are horrible questions, they're
   not deep personal questions, they make it feel like a person, a friend who
   knows me very well is asking me a personal question." The six they replace:

     What happened today that your body is still holding?
     Where did you feel it first?
     What did you not say?
     Who was in the room?
     What keeps coming back?
     What did you do straight after?

   Each of those was a physical event, which was right, and each was asked
   from outside the room, which was the defect: a form asks "who was in the
   room", a friend asks who got under your skin. The rule kept from the old
   list is that no question names a feeling for the person. What changed is
   that each one now assumes the thing a close friend already knows about
   you: that you swallow things, that your shoulders go up, that you replay
   the conversation, that you reach for something after. Warmth here is the
   specific question, never a soft word. Eight rather than six, so the walk
   takes longer to come round. */
var SRC_QI=-1;
function srcQuestion(){
 if(SRC_DQ)return SRC_DQ;
 if(SRC_QI<0){var th=stepAskLine()?null:srcThrOffer(); return th?th.say:srcOpen();}
 return SRC_JOG[SRC_QI%SRC_JOG.length];}
function srcNextQ(){
 SRC_DQ='';
 SRC_QI=SRC_QI<0?Math.floor(Date.now()/864e5)%SRC_JOG.length:(SRC_QI+1)%SRC_JOG.length;
 return srcQuestion();}
var SRC_JOG=['Who got under your skin today?',
 'When did your shoulders go up today?',
 'What did you swallow instead of saying?',
 'What did your stomach know before you did?',
 'What conversation are you still having in your head?',
 'Who did you make yourself small for?',
 'What did you reach for today to take the edge off?',
 'What have you not told anyone yet?'];
function srcSeatSay(b){
 return b==='Solar'?'the solar plexus':(b==='3rd Eye'?'the third eye':'the '+String(b).toLowerCase());}
function srcTimes(n){return n===1?'once':(n===2?'twice':(n===3?'three times':n+' times'));}
/* the one question, by the evidence that raised it, and about a place rather
   than a label.

   REWRITTEN AT ROUND LT, with the same three cases and the same evidence.
   They read, with the heart as the seat:

     root     You keep coming back to the heart, here and in what you wrote
              before. Why do you think that is?
     earlier  The heart was in an earlier entry too. Why do you think it
              comes back?
     again    The heart comes up three times in this. Why do you think it
              keeps landing there?

   Two things moved. The person's own words come back to them in quotes,
   heard.top.words, which srcHear has already cleared of negated mentions:
   a friend who knows you says "you wrote tight", and a form says "the throat
   comes up". And the seat is said as the place it is, the same phrase the Why
   line under it uses, SRC_WHY_AT, "in your throat" and not "the throat".
   "Why do you think" went, because it is a hedge on a question: the question
   is still a why, and the person still answers it. Nothing here says a cause.
   The root case asks what is at the bottom of it, which is the root in a
   physical picture, and it is only asked when the rung is ten. */
function srcPlace(b){return SRC_WHY_AT[b]||('at '+srcSeatSay(b));}
function srcQuote(ws){
 return (ws||[]).slice(0,2).map(function(w){return '“'+w+'”';}).join(' and ');}
/* ============================================================
   THE TONE, 17 November. The owner's words: "I want the software to feel a
   bit more conversational. I don't want it to feel stiff. And it also needs
   to operate at a CQ 100. So it has a different tone."

   CQ 100 IN THE BOOK'S OWN TERMS, read off mob-canon. CQ is coherence: True
   Intention times Integrity over Resistance, and "Free Will = CQ as
   Resistance approaches zero". A voice at the top of that axis is one with
   nothing held back and nothing performed. Read as the Laws it is scored on,
   for a sentence: Truth (it says what it sees, and says a guess is a guess),
   Transparency (it shows its working: your word, then where it thinks it
   sits), Presence (it answers the turn in front of it, every turn), Courage
   (it guesses out loud instead of waiting to be sure), Compassion (warm,
   never soothing), Humility (the person's answer outranks its guess). The
   cautious register this replaces was the low end of the same axis:
   withholding, a form to fill in, resistance dressed as care.

   WHAT DOES NOT MOVE. The house voice still holds (no em dashes, sentence
   case, short, physical, every symbol unpacked), the ten checks still hold
   on every line (engine/qcheck.js), and one invariant underneath all of it:
   a place is never said AS FACT before the person said it fits
   (EV_PLACEABLE). It may be said as a guess, in a sentence that says so
   (EV_GUESSABLE, QC_GUESS).

   OVERRIDDEN, 5 December, for the place: "The Source AI doesn't need to
   guess the person's body location. It needs to ask them. And it doesn't
   need to ask them right out of the gate." Courage is now asking, not
   guessing. A place is said only once the person's own words put it there
   (claim.placed, point 7), and asked for once the picture is built
   (srcPlaceReady, engine/sourceai.js).

   "You said" and not "You wrote": the same mirror reads true whether the
   turn was typed or spoken, and voice is most of the turns now. */
function srcMirror(q){return 'You said '+q+'.';}
/* srcGuessAt, "My guess is it sits ...", is retired, 5 December: the owner,
   "The Source AI doesn't need to guess the person's body location. It
   needs to ask them." A place is said only after the person's own words put
   it there (srcPlaceSaid, engine/sourceai.js), and asked for otherwise. */
/* THE MARK ON EVERYTHING SOURCE AI COMPOSES, the owner's 15 November ruling,
   CLAUDE.md: "make sure when the AI does its own prompting that it looks like
   a slightly different format or color so I can draw my attention to it." One
   mark, reused: a ring icon (ring, not fill) carrying its meaning on hover, tap
   and focus (tip.js, the product's one tooltip), and the .src-ai treatment, a
   colour and an italic, on the words themselves. Never the icon alone. The
   person's own words never carry it, and neither does a computed fact. */
/* WIDENED, 18 November, for the Insight reading, which is written from a
   person's record and not only from their words: "from your words and your
   reading". One concept, one mark, one tip, on every surface. */
var SRC_MARK_TIP='SeaQ wrote this from your words and your reading. Where it says my guess, it is a guess until you say it fits.';
/* tip is for a line written from something other than a person's words and
   reading, round LY: the wisdom school's composed definitions (kbSaid, ui/
   drills.js). Still one mark and one name; only what it was written from is
   said truly. Every other caller passes nothing and gets the house tip. */
function srcMark(tip){
 return '<span class="src-mk" role="img" aria-label="SeaQ" tabindex="0" data-tip-k="SeaQ" data-tip="'+esc(tip||SRC_MARK_TIP)+'">'
  +'<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.4"/>'
  +'<circle cx="8" cy="8" r="2.2" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></span>';}
/* THE ONE DOOR EVERY MARKED LINE GOES THROUGH, Stage 5 of the Source AI
   Companion plan (srcVetLine, engine/qcheck.js, says what it checks and
   why). The mark was drawn in thirteen files and the check ran in two, so
   the ring said "Source AI wrote this" over lines nothing had read. Every
   site that draws srcMark now asks srcLineOk first and prints the line, with
   its mark, only on a yes; a line that is held is not printed, not spoken
   and not read out, and the site says what it says when it has nothing.

   A REPAINT IS NOT A NEW LINE. srcPaint runs on every key press and the
   rails repaint on every render, so the answer is kept per line and per
   what it was read against, and the tally counts a line once, the first
   time it is read, which is what "lines checked" means to a person. The
   keep is cleared when it grows past a few hundred, and the tally is not.
   Page memory only: never the record, never the browser store, never sent.
   The held words are not kept anywhere, only the rule numbers that held
   them, the CQ spec's privacy line for a hold. */
var SRC_LINE_TALLY={checked:0, held:0, rules:{}}, SRC_LINE_SEEN={}, SRC_LINE_SEEN_N=0;
/* THE SAFETY LINE IS NEVER READ, at any door. A line that is one of
   CRISIS_SAY's own values, matched by identity and nothing looser, passes
   straight and is not counted. Found by tests/insightrail.js on the first
   run with every site routed: the Insight rail's behaviour register under
   the safety check is CRISIS_SAY.q, "Do you need to reach someone right
   now, or would you like to talk it through?", and the check read it as two
   questions and as "you need to" and held it, which took the one line that
   matters most off the rail. The voice already let it through by force; now
   every door does, because a fault in the check may only ever silence
   Source AI, never the door to help. */
function srcLineSafeSay(s){
 if(typeof CRISIS_SAY!=='object'||!CRISIS_SAY)return false;
 return Object.keys(CRISIS_SAY).some(function(k){return typeof CRISIS_SAY[k]==='string'&&CRISIS_SAY[k].trim()===s;});}
/* A LEDGER BUILT AT A DOOR IS NOT ONLY ITS TEXT ANY MORE, CQX item 1. The
   model doors read 'L' for any ledger that was not SRC_LEDGER, which was
   safe while such a ledger was evLedger(text,[],{}), a function of the text
   already in the key. Now it carries the person's answers too, so a line
   passed before a no would be served from the keep after it. Each claim's
   seat and state, which is everything an answer moves. */
function srcLedgerSig(L){
 var c=L&&L.claims||{};
 return Object.keys(c).sort().map(function(k){return k+':'+c[k].state;}).join(',');}
function srcLineOk(line,ctx){
 ctx=ctx||{};
 var s=String(line==null?'':line).trim(); if(!s)return false;
 /* the companion's reply was read once, whole (srcFriendCheck); here only danger is read again */
 if(ctx.kind==='seaq')return !srcSafe(s);
 if(srcLineSafeSay(s))return true;
 /* his own welcome and the offer after it, longer than the 32 words talk is held to. Both pass every other rule
    (tests/cqwelcome.js) */
 if(cqWelcomeOwn(s))return true;
 if(typeof hubAvOwn==='function'&&hubAvOwn(s))return true;
 var k=[ctx.kind||'talk',s,ctx.text||'',ctx.target===undefined?'\u0001':ctx.target,!!ctx.passed,!!ctx.no,ctx.last||'',ctx.prev||'',ctx.before||'',(ctx.gone||[]).join('|'),
  ctx.relax?'relax':'',(ctx.asked||[]).join('\u0002'),ctx.ledger&&ctx.ledger===SRC_LEDGER?SRC_LEDGER_K:(ctx.ledger?'L'+srcLedgerSig(ctx.ledger):'')].join('\u0000');
 // Distinct turn boundaries must not reuse a cached joined-text verdict.
 if(Array.isArray(ctx.evidenceTurns))k=JSON.stringify([k,ctx.evidenceTurns]);
 if(SRC_LINE_SEEN.hasOwnProperty(k))return SRC_LINE_SEEN[k];
 if(++SRC_LINE_SEEN_N>600){SRC_LINE_SEEN={}; SRC_LINE_SEEN_N=1;}
 var r=srcVetLine(s,ctx);
 /* the panel and Knowledge base talks excuse a sentence that explains rather
    than judges (fieldRelax, ui/stksay.js) */
 if(!r.ok&&ctx.relax&&ctx.relax(s,ctx))r={ok:true,fails:[]};
 SRC_LINE_TALLY.checked++;
 if(!r.ok){SRC_LINE_TALLY.held++;
  r.fails.forEach(function(f){SRC_LINE_TALLY.rules[f.n]=(SRC_LINE_TALLY.rules[f.n]||0)+1;});}
 return (SRC_LINE_SEEN[k]=r.ok);}
/* the context a conversation line is read against: the whole entry and,
   when the person granted it, their earlier entries, because a line may
   quote either and point 3 holds a quote to words they wrote */
function srcTalkCtx(more){
 var hist=(typeof srcHistoryEntries==='function')?srcHistoryEntries():[];
 var text=srcSaidText()+(hist.length?'\n'+hist.map(function(e){return e&&e.text||'';}).join('\n'):'');
 var last=(typeof srcLatestUserTurn==='function')?srcLatestUserTurn():null;
 var mine=SRC_CHAT.filter(function(r){return r.w==='me';}), before=mine[mine.indexOf(last)-1];
 var c={kind:'talk', text:text, ledger:srcLedgerNow(), last:last?last.t:'', before:before?before.t:'', prev:srcCqLast(), gone:srcGone(), passed:SRC_PASSED};
 for(var k in (more||{}))c[k]=more[k];
 return c;}
/* the lines of a list that pass, in the list's own order, for a composer's
   picker to choose among: "a failing line is rewritten from the plan, then a
   line that already passed, never filler" */
function srcLineKeep(lines,ctx){
 return (lines||[]).filter(function(x){return x&&srcLineOk(x,ctx);});}
/* what the mark's hover adds, read live by tip.js so a cached row never
   shows a stale count */
function srcLineTallySay(){
 var T=SRC_LINE_TALLY;
 return 'Every line with this mark is checked before you see or hear it. Since this page opened, '
  +T.checked+(T.checked===1?' line':' lines')+' checked, '+T.held+' held back.';}
/* THE REPLY, ON SCREEN AGAIN, 17 November. The owner: "All right, let's bring
   back replies." The line Source AI says to a turn (cur.q, the same words
   stSrcSpeak reads aloud) prints marked, one line, the newest only, and on the
   text screen: his same-day correction, "it belongs on the text screen", is
   why srcPaint prints it only while the box is open and never under the face.
   No bubble and no thread: the 10 November rulings against a chat window and
   a speech bubble are not what he reversed, the silence is. */
function srcReplyHtml(line,kind,modelContext){
 if(!line)return '';
 /* the exit's own lock, Stage 5: the reply was picked from lines that
    passed (srcChatCur), and an ask was built through srcVet, and this is
    the last read before it prints, so nothing reaches the screen around it */
 if(!srcLineOk(line,modelContext||srcTalkCtx({kind:kind||'talk'})))return '';
 /* no aria-live here: #srcsay already says the same line to a screen
    reader, and two live regions would read every turn twice */
 return '<p class="src-reply src-ai" id="srcreply">'+srcMark()+'<span class="src-ai-t">'+esc(line)+'</span></p>';}
function srcAsk(t,words){
 var at=srcPlace(t.band), ws=(words||[]).slice(0,2), q=srcQuote(ws);
 var said=q?srcMirror(q)+' ':'';
 if(t.why==='root')
  return said+'Here and in what you wrote before, it lands '+at+'. What sits at the bottom of it?';
 if(t.why==='earlier')
  return said+'It lands '+at+', and an earlier entry did too. What takes you back there?';
 if(ws.length>1)return said+'Both land '+at+'. Why there?';
 /* ONE MENTION REACHES HERE SINCE 27 OCTOBER, a seat the field's own driven
    pattern sits on (srcRung, engine/sourceai.js), and this line then read
    "You wrote “afraid” once. It lands at the base of your spine each time."
    Measured round SK, 30 October. Once and each time cannot both be true,
    so one mention says it lands, and no count. */
 if((+t.mentions||0)<2)return said+'It lands '+at+'. Why there?';
 return (q?'You said '+q+' '+srcTimes(t.mentions)+'. ':'')+'It lands '+at+(q?' each time':' '+srcTimes(t.mentions))+'. Why there?';}
/* ============================================================
   THE ASK, CHECKED BEFORE IT IS SHOWN. Round SK, 30 October, his words
   about the live chat: "This is the behavior I want source AI to take on
   during chat. It's currently not doing that. It's currently acting like a
   chatbot." The behaviour is his own blueprint, Journal Mode, 4 October,
   and its section 35 is ten checks every question passes or is
   regenerated. They are srcVet in engine/qcheck.js, and this is where the
   ask goes through them.

   WHAT IT CHANGES ON SCREEN, said plainly. srcAsk's own line is tried first
   and still decides the lead: the person's words in quotes, and where they
   land, which since round SK and the seam package is said only about a seat
   the person confirmed (EV_PLACEABLE, engine/evidence.js), so in practice
   the lead is their words alone (srcLeadOk below). Its last sentence was a why, "Why there?",
   "What takes you back there?", "What sits at the bottom of it?", and every
   one fails: point 4, a why asks for a cause and not what happened, or point
   5, "takes you" casts the person as pushed. Measured on the story bank,
   186 asks, none passed as written. So the lead stays and the question
   becomes the first of the document's own family questions that passes all
   ten, in its own priority order: what did you do, what would you rather be
   doing, what happens next, where do you feel it, and on. Nothing is
   written here; every question is a line from his document.

   THIS REVERSES ONE LINE OF A RULING, AND SAYS SO. DECISIONS.md, 27
   September: "Why questions are its questions, and it never answers one."
   His 4 October document has no why among its questions, its section 24
   lists the ones to prefer, and on 30 October he pointed at it as the
   behaviour he wants. The later word wins, and the earlier is recorded as
   superseded there rather than deleted.

   When nothing passes, the lead stands alone and nothing is asked, which is
   the document's Space, and once the lead was said its own Space line,
   SRC_SPACE, stands instead (srcAskVetted). SRC_VET keeps the last result, every refusal with
   its reason, for a gate and for whoever asks why a line was not shown. */
var SRC_VET=null;
/* the last body question decision, srcPlaceReady's {ok, why}, kept for a
   gate and for whoever asks why Source AI did or did not ask where */
var SRC_PLACE_READY=null;
/* THE LINES SOURCE AI ALREADY ASKED IN THIS ENTRY: every one the person has
   replied under. The one still waiting for a reply is not a repeat of
   itself, so it is left out, and it is repainted on every key. Once a reply
   lands under it, it has been asked, and point 10 will not ask it again:
   the next question after a reply is a new turn. Before round SK an ask
   about the same seat rewrote its own row in place across a reply, which
   was right while it could only ever ask the same why. */
function srcSaidBefore(){
 var out=[], pend=null;
 SRC_CHAT.forEach(function(r){
  if(r.w==='src'){pend=r.q||null; return;}
  if(r.w==='me'&&pend){out.push(pend); pend=null;}});
 return out;}
/* one ledger a text: srcPaint runs on every key and the ledger only moves
   when the text, the committed entries or the field's pattern do */
var SRC_LEDGER=null, SRC_LEDGER_K='';
/* THE PERSON'S ANSWERS IN THIS ENTRY, round SK: a spoken "that doesn't fit
   me" is a no on the claim Source AI was on (srcTurnCommit), and since 16
   November the Yes, Not me and Correct it control under their words (SK5,
   srcVerdictHtml) is the other way in. Page memory, cleared with the entry
   by srcFresh; what Commit keeps of it is a seat and an answer, evKept in
   engine/evidence.js (SK1), and never a correction's words. SRC_VENT is the person
   asking to be heard and not asked, the package's VENT. */
var SRC_VERDICTS=[], SRC_VENT=false, SRC_LISTEN_PAUSE=false;
/* WHERE THE CONVERSATION'S SUBJECT STARTS, 31 October. An offset into
   ST_TEXT, set by srcTurnCommit at the start of a turn that asks to change
   the subject (srcIntent's shift, engine/evidence.js), and nought for the
   whole entry. Before it, a change of subject was filed as Move on, and the
   seat asked about was always srcHear's top, the one mentioned most, so the
   old subject kept the question after the person had left it: reproduced
   in reviews/source-ai-conversation-diagnosis-2026-10-31.md, transcript 3,
   the job fear still the top seat three turns after "I want to talk about
   my brother instead".

   WHAT IT MOVES AND WHAT IT DOES NOT. What Source AI reads to decide its
   next line, the seat it hears (srcHeardNow), the ledger (srcLedgerNow) and
   the text the ten checks hold a line against, reads from here on. The
   entry does not: ST_TEXT, the parse, the bank and what Commit keeps are
   the whole entry, both subjects, exactly as before. Setting a subject
   down is a choice about the conversation and never edits the record.
   Page memory, cleared with the thread by srcFresh. */
var SRC_FROM=0;
/* whether the last paint drew the safe line, so it is spoken once, srcPaint */
var SRC_SAFE_UP=false;
function srcConvText(){
 if(SRC_FROM>ST_TEXT.length)SRC_FROM=0;
 return SRC_FROM?ST_TEXT.slice(SRC_FROM):ST_TEXT;}
/* what this talk is about, for the model: words a reload brought back are not part of it until they ask to go back,
   and words aimed at her never are */
function srcHeldOld(x){var h=STV.held; return !!(h&&!h.back&&h.t&&CURP&&h.pid===CURP.id&&x&&h.t.indexOf(String(x).trim())>=0);}
function srcTalkText(){
 var h=STV.held, t=srcConvText(), u=srcLatestUserTurn();
 if(h&&u&&/\b(?:go back to|what i was (?:telling|saying)|where (?:was i|were we))\b/i.test(u.t))h.back=true;
 if(h&&!h.back&&h.t&&CURP&&h.pid===CURP.id&&ST_TEXT.indexOf(h.t)===0)t=ST_TEXT.slice(Math.max(SRC_FROM,h.t.length));
 return lucStory(t);}
/* THE STOP READS THE WHOLE ENTRY, 3 November. A change of subject moves
   what Source AI reads, and it must never move the stop: "can we talk about
   something else", said straight after the words, put SRC_FROM past them and
   the line and the door went from the screen for the rest of the entry,
   reproduced in tests/safepage.js section 10. Commit already read the whole
   entry and kept no release; the screen did not. srcHear of the whole entry
   is heard as safe and nothing else, the same answer the unsliced case gives. */
function srcHeardNow(){
 if(!SRC_FROM)return STR.heard||srcHear(ST_TEXT,null);
 if(srcSafe(ST_TEXT))return srcHear(ST_TEXT,null);
 return srcHear(srcConvText(),srcPrior(srcHistoryEntries()),ST_ACTIVE);}
function srcLedgerNow(){
 var held=srcSafe(ST_TEXT), t=held?ST_TEXT:srcConvText(), ents=held?[]:srcHistoryEntries();
 var asked=SRC_LOG.map(function(r){return r.seat;}).filter(Boolean);
 var k=t+'\u0000'+ents.length+'\u0000'+JSON.stringify(ST_ACTIVE||null)+'\u0000'+JSON.stringify(SRC_VERDICTS)+'\u0000'+asked.join()+'\u0000'+srcPastKey();
 if(!SRC_LEDGER||k!==SRC_LEDGER_K){
  SRC_LEDGER=evLedger(t,ents,{active:ST_ACTIVE, verdicts:SRC_VERDICTS, asked:asked, past:srcPastEntries()}); SRC_LEDGER_K=k;}
 return SRC_LEDGER;}
/* THE RECORD'S OWN ENTRIES, for the answers they carry and nothing else
   (evCarried, engine/evidence.js, CQX item 1). Read with or without the
   history grant: a carried no only ever holds a line back, and srcHistory
   Entries is still the one door to the entries' words. The count and the
   newest entry's time are in every ledger key, so a commit or an undo that
   moves the list rebuilds the ledger. */
function srcPastEntries(){
 return CURP&&CURP.story&&Array.isArray(CURP.story.entries)?CURP.story.entries:[];}
function srcPastKey(){
 var e=srcPastEntries(), z=e[e.length-1];
 return e.length+'\u0001'+(z&&z.t||'')+'\u0001'+(z&&z.verdicts?JSON.stringify(z.verdicts):'');}
/* THE LEAD IS SAID ONCE A SEAT. Seen on the page, round SK: every ask
   about the same seat opened on the same mirror, "You wrote “afraid” three
   times. It lands at the base of your spine each time.", which is a script
   saying its line again. Once a person has replied under an ask about this
   seat, the next ask is the question alone: the mirror was heard. */
function srcLeadSaid(seat){
 var pend=false, said=false;
 SRC_CHAT.forEach(function(r){
  /* THE SAY ROW COUNTS TOO, 18 November. Only an ask row was read as having
     said the lead, but the reply before the first ask is the say row about
     the same seat, and it already carries the mirror and the guess: measured,
     "You said “afraid”. My guess is it sits at the base of your spine." and
     then, a turn later, "You said “afraid” twice. My guess is it sits at the
     base of your spine. What did you do?", the same guess twice running. */
  if(r.w==='src'){pend=!!(r.key&&(r.key.indexOf('ask|'+seat+'|')===0||r.key==='say|'+seat)); return;}
  if(r.w==='me'&&pend){said=true; pend=false;}});
 return said;}
/* THE LEAD IS CHECKED A SENTENCE AT A TIME, round SK. srcAsk's lead says
   the person's words back and, after them, where they land. Since the seam
   package a place is said only about a claim the person confirmed (point 7,
   engine/qcheck.js), so the sentences that fail are dropped and the ones
   that pass, the person's own words said back, stay. */
function srcLeadOk(lead,L,seat){
 return (String(lead).match(/[^.]+\./g)||[]).map(function(x){return x.trim();}).filter(function(x){
  return x&&srcVetSay(x,{text:srcConvText(), ledger:L},seat).ok;}).join(' ');}
/* AN ASK IS BUILT ONCE FOR WHAT IT DEPENDS ON, round SK: the text, the
   conversation so far, the answers given, the move and its seat. srcPaint
   runs on every render, most of which change none of those, and the ten
   checks cost an animation frame when run on all of them (measured, see
   qcFind in engine/qcheck.js). */
var SRC_ASK_K='', SRC_ASK_V='';
function srcAskVetted(turn,heard){
 var k=[ST_TEXT,SRC_FROM,SRC_CHAT.length,JSON.stringify(SRC_VERDICTS),SRC_PASSED,turn.seat,turn.why,turn.mentions,srcLedgerNow()===SRC_LEDGER&&SRC_LEDGER_K].join('\u0000');
 if(k===SRC_ASK_K&&SRC_VET)return SRC_ASK_V;
 SRC_ASK_V=srcAskBuild(turn,heard); SRC_ASK_K=k; return SRC_ASK_V;}
/* A committed decline belongs to the question immediately before it.
   Do not offer another wording from its known family on the same seat
   within this subject. Never infer a decline from uncommitted journal text.
   Other families and seats remain available, and Move on is still separate. */
function srcPeerDeclinedFamilies(rows,from,seat){
 var out=[], pending=null, inSubject=false;
 (rows||[]).forEach(function(r){
  if(r.w==='src'){pending=inSubject?r:null; return;}
  if(r.w!=='me')return;
  var here=typeof r.a==='number'&&r.a>=from;
  if(here&&pending&&r.scope==='decline_question'&&
    (pending.key||'').indexOf('ask|'+seat+'|')===0){
   var family=qcFamilyOf(pending.q||'');
   if(family&&out.indexOf(family)<0)out.push(family);}
  pending=null; inSubject=here;
 });
 return out;}
function srcPeerQuestionCands(cands,rows,from,seat){
 var declined=srcPeerDeclinedFamilies(rows,from,seat);
 return cands.filter(function(c){return declined.indexOf(qcFamilyOf(c.q)||c.family)<0;});}
function srcAskBuild(turn,heard){
 var full=srcAsk(turn,heard&&heard.top&&heard.top.words), cut=full.lastIndexOf('. ');
 var L=srcLedgerNow();
 var first=!srcLeadSaid(turn.seat);
 var lead=first?srcLeadOk(cut>=0?full.slice(0,cut+1):'',L,turn.seat):'';
 /* ASK WHERE, ONCE THE PICTURE IS BUILT, 5 December. The owner: "The
    Source AI doesn't need to guess the person's body location. It needs to
    ask them. And it doesn't need to ask them right out of the gate." This
    used to say the place as a guess on the first ask about a seat, "My
    guess is it sits behind your stomach." (17 November). Now nothing here
    says a place the person did not say (point 7 holds it at every exit),
    and the body question, his document's own "Where do you feel it right
    now?", waits for srcPlaceReady (engine/sourceai.js): three things said
    and the feeling come back. Before that the body family is not offered at
    all; after it, it goes first, until the person says where. */
 var cands=srcFamilyCands(lead,turn.seat);
 var ready=srcPlaceReady(L,srcConvText(),turn.seat,{passed:SRC_PASSED});
 SRC_PLACE_READY=ready;
 cands=ready.ok?cands.filter(function(c){return c.family==='body';}).slice(0,1)
   .concat(cands.filter(function(c){return c.family!=='body';}))
  :cands.filter(function(c){return c.family!=='body';});
 var r=srcChoose(srcPeerQuestionCands([{q:full, base:full, family:'why', target:turn.seat}].concat(cands),SRC_CHAT,SRC_FROM,turn.seat),
  {text:srcConvText(), ledger:L, asked:srcSaidBefore(), passed:SRC_PASSED});
 SRC_VET=r;
 /* NOTHING LEFT THAT PASSES, and the lead already said: the document's
    Space, in its own words, section 23, "Keep writing." Reproduced round
    SK: sixteen replies about one seat ran every family question once, nine
    distinct, and the tenth turn drew an empty bubble. */
 return r.ok?r.q:(lead||SRC_SPACE);}
/* "Keep writing." until 17 November: wrong for a person talking, which is
   most turns, and a command where a companion would say it is still there */
var SRC_SPACE='I’m here.';

/* A QUESTION FROM WHAT YOU WROTE. Round LT, his words: "Then you need to be
   another button next to it that makes it dynamic." He did not say what
   dynamic does, so this is one reading of it, and the report that shipped it
   says so. The other button walks a fixed list. This one reads the person:

     1  what they are writing now. Every seat srcHear heard in this entry,
        with the person's own words for it, one seat per press, heaviest rung
        first, and the question about a dimension the entry has not
        answered yet, 20.H1, srcDims and srcNext in engine/sourceai.js.
     2  written, and heard at no seat. The same choice of question, with no
        quote and no place, because the words are still the person's.
     3  nothing written yet, so what they wrote before. The seat keys their
        committed entries stored, srcPrior, the only thing Source AI may read
        from an earlier entry. Never the text.
     4  nothing on either. It says so, and asks nothing.

   WHAT IT IS NOT, SAID PLAINLY. It is not a model and it generates nothing.
   It picks a seat and a word the engine already read and puts them into one
   of a handful of written questions. What makes it personal is that the words
   are the person's and the place is where their own story landed, which is
   every claim the instrument can make and no more. */
var SRC_DQ='', SRC_DN=0, SRC_DW='';
/* WHAT WAS ASKED IN THIS ENTRY, 20.H5. One row per question shown, a kind
   and a seat key and the text's length when it first showed, and whether the
   person moved on from it. srcAsked in engine/sourceai.js turns it into what
   the entry keeps at commit. SRC_DK is the dimensions the button has asked,
   in order, which is what srcNext reads for novelty. */
var SRC_LOG=[], SRC_DK=[];
function srcLog(k,seat){
 if(SRC_LOG.some(function(r){return r.k===k&&r.seat===seat;}))return;
 SRC_LOG.push({k:k, seat:seat||null, at:ST_TEXT.length, moved:false});}
/* a new entry is a new conversation: the built question quoted the last one.
   The thread goes with it, and so does a reply still in the line, which on a
   commit has already been sent into the entry and on Clear is cleared. */
var SRC_VERDICT_TEXT='';
/* A verdict belongs to the words already present when it was given. Appending
   a turn preserves it. Rewriting that text clears it before any reading. */
function srcCheckVerdictText(){
 if(SRC_VERDICT_TEXT&&!ST_TEXT.startsWith(SRC_VERDICT_TEXT)){
  SRC_VERDICTS=[]; SRC_VERDICT_TEXT='';
 }
}
function srcLandVerdicts(verdicts){
 SRC_VERDICTS=verdicts;
 SRC_VERDICT_TEXT=ST_TEXT.trimEnd();
 stDraft();
 if(STV.draftT)stDraftSave();
}
function srcFresh(){if(typeof talkrSync==='function')talkrSync(); /* what was said is noted before the chat is emptied, so a kept entry is not greeted again */ if(typeof talkLog==='function')talkLog('fresh'); SRC_PLUCK={row:null}; SRC_GUIDE={}; SRC_TOOK={row:null}; if(typeof HUB!=='undefined'&&HUB){HUB.turned={}; HUB.topic=null; HUB.told={};} /* a new talk may be offered again what the last one turned down */
 SRC_VERDICT_TEXT='';SRC_DQ='';SRC_DW='';SRC_DN=0;SRC_DNONE=false;SRC_LOG=[];SRC_DK=[];SRC_VET=null;SRC_VERDICTS=[];SRC_VENT=false;SRC_LISTEN_PAUSE=false;SRC_ASK_K='';SRC_FROM=0;SRC_VFIX='';SRC_VFIXT='';SRC_VK='';
 SRC_CHAT=[];SRC_CPRESS=false;SRC_CDRAFT='';
 /* a new entry is a new conversation, so it is greeted once again and the
    short lines a press said before are free to be said */
 srcWelcomeCut();SRC_OPENED=false;SRC_WELCOME_HEARD=false;SRC_WELCOME_ATTEMPT++;SRC_SPOKEN=[];SRC_THR.pending=null;SRC_THR.awaiting=null;SRC_THR.active='';SRC_THR.pin=null;SRC_THR.first=null;SRC_THR.shut=false;SRC_THR.held=null;SRC_THR.told=[];SRC_THR.wait=[];srcVoiceReconcilePeer();}
/* THE BUTTON'S QUESTIONS, ONE PER DIMENSION, 20.H1. It walked four of these
   by how many times it was pressed; srcNext now picks the dimension the
   entry has not answered, in the order written in engine/sourceai.js. Each
   takes the person's own word in quotes, or nothing when this entry was
   heard at no seat.
     kept      trigger, contact and behaviour are the three this button
               already asked, word for word.
     from the  feeling, prediction and meaning are the document's own
     document  "correct progression" for "I felt tight in my chest when my
               boss called", "How did you feel?", "What did you expect would
               happen?", "What does that mean to you?". Body is its somatic
               following, "When you say 'freeze,' what happens in your
               body?", and with no word to quote its somatic example,
               "Where do you feel that?".
     retired   "What did your body want to do right then?" It asked the
               body and the behaviour at once, and one useful question is
               the document's tenth rule. It is the one line this removes.
   Belief and goal are read and never asked: the document gives no question
   for either, and a wording made up here would be a wording nobody ruled. */
var SRC_DIMQ={
 trigger:function(w,at){return w?srcMirror(w)+' What happened in the minute before?'
  :'What happened in the minute before?';},
 contact:function(w){return (w?srcMirror(w)+' ':'')+'Who was there when it started?';},
 feeling:function(w){return (w?srcMirror(w)+' ':'')+'How did you feel?';},
 body:function(w){return w?'When you say '+w+', what happens in your body?':'Where do you feel that?';},
 prediction:function(w){return (w?srcMirror(w)+' ':'')+'What did you expect would happen?';},
 behaviour:function(w){return (w?srcMirror(w)+' ':'')+'What did you do straight after?';},
 meaning:function(w){return (w?srcMirror(w)+' ':'')+'What does that mean to you?';}};
/* THE BUTTON'S QUESTION GOES THROUGH THE SAME TEN CHECKS, round SK. No button
   calls srcDyn since 29 October; if one ever does, what it builds is checked
   exactly as the ask is, and a line that fails is not shown: the caller
   already reads an empty answer as nothing to ask (SRC_DNONE). */
function srcDimVet(q,k,seat){
 var r=srcVet({q:q, dim:k, family:'dim', target:seat||null},
  {text:ST_TEXT, ledger:srcLedgerNow(), asked:srcSaidBefore(), passed:SRC_PASSED});
 SRC_VET={ok:r.ok, q:r.ok?q:'', cand:null, tried:[{q:q, fails:r.fails}]};
 return r.ok?q:'';}
function srcDyn(heard,entries,text){
 var n=SRC_DN++, seats=((heard&&heard.seats)||[]).filter(function(s){return s.words&&s.words.length;});
 var t=String(text||''), dims=t.trim()?srcDims(t):null;
 var k=dims?srcNext(dims,SRC_DK,Object.keys(SRC_DIMQ)):null;
 if(seats.length&&k){
  var s=seats[n%seats.length], lap=Math.floor(n/seats.length);
  SRC_DW=s.words[lap%s.words.length];
  SRC_DK.push(k); srcLog(k,s.seat);
  return srcDimVet(SRC_DIMQ[k]('“'+SRC_DW+'”',srcPlace(s.band)),k,s.seat);}
 SRC_DW='';
 /* HEARD AT NO SEAT, AND STILL WRITTEN. 20.H6 says what the instrument read
    nothing in; an entry it read nothing in is still the person's own words,
    and the document's third rule is to follow the signal before the label.
    So it asks about this entry, without a quote and without a place, before
    it reaches back to earlier ones. */
 if(k&&unmarkedOf(t,parseStory(t)).unmarked>0){
  SRC_DK.push(k); srcLog(k,null);
  return srcDimVet(SRC_DIMQ[k]('',null),k,null);}
 var ents=srcHistoryEntries(), pr=srcPrior(ents);
 var ks=Object.keys(pr).sort(function(a,b){return pr[b]-pr[a]||(a<b?-1:1);});
 if(!ks.length)return '';
 /* the last entry's heaviest seat, then the seats most often landed on */
 var last=(ents[ents.length-1]||{}).bands||{};
 var lk=Object.keys(last).filter(function(k){return K2BAND[k]&&last[k]>0;})
  .sort(function(a,b){return last[b]-last[a]||(a<b?-1:1);})[0];
 var turn=[];
 if(lk)turn.push({k:'since',seat:lk,q:function(){return 'Last time, what you wrote landed '+srcPlace(K2BAND[lk])+'. What has moved since?';}});
 ks.forEach(function(sk){if(pr[sk]<2&&turn.length)return;
  turn.push({k:'back',seat:sk,q:function(){return 'What you write has landed '+srcPlace(K2BAND[sk])+' '+srcTimes(pr[sk])+(pr[sk]>1?' now':'')+'. Is it back today?';}});});
 var pick=turn[n%turn.length];
 srcLog(pick.k,pick.seat);
 return pick.q();}
/* WHY RELEASE IT. His dictation, translated to the ten year old rule (V21):

     his        The stress response is impairing the nerve flow. While the
                story happened, the resistance is blocking the flow. So to
                bring you back to stasis and the baseline, all stories must go.
     shipped    The stress from this story is stuck in the nerves behind your
                stomach. They rest again once every story stuck there is
                released.

   stress response and resistance become the stress, stuck, which is the
   shipped Charge definition's own word ("It gets stuck when a stress reaction
   starts and never gets to finish"). Impairing the nerve flow becomes stuck in
   the nerves at a named place. Stasis and the baseline become rest. All
   stories must go becomes every story released. It was "gone" in the first
   cut, and read as a bereaved person it said the father goes, where a release
   takes the charge and leaves the memory: ruling GS, "a release empties a
   story from the body". Released is also the word on the button.

   GROUNDED IN TWO FIELDS, AND NO OTHER. The seat is heard.seats[].band, which
   srcHear has already cleared of negated mentions, so "I was not angry" never
   earns a why. The place is that seat's nerve bundle in APC, the pattern
   catalog: each phrase below is taken from the APC entry's own d, which
   describes the nv it names, so the words say where that bundle sits and not
   what it is called. The nerve names themselves stay off this line: "celiac
   plexus" fails the ten year old test, and a single address's nerve would be
   read off a fallback most of the time (parseStory marks those inferred),
   which is the precision the place cannot fake. A seat APC does not carry is
   not spoken about. At most two seats, heaviest rung first, because one or two
   sentences is the length and the chart beside it already shows every lane. */
var SRC_WHY_AT={'Root':'at the base of your spine','Sacral':'low in your belly',
 'Solar':'at your diaphragm','Heart':'around your heart','Throat':'in your throat',
 '3rd Eye':'behind your eyes','Crown':'at the top of your head'};
function srcWhy(heard){
 var at=((heard&&heard.seats)||[]).filter(function(s){
  return SRC_WHY_AT[s.band]&&APC.some(function(a){return a.b===s.band;});})
  .slice(0,2).map(function(s){return SRC_WHY_AT[s.band];});
 if(!at.length)return '';
 return 'The stress from this story is stuck in the nerves '+at.join(' and ')+'.'
  +' They rest again once every story stuck there is released.';}
/* ten marks, filled to the rung, the last four drawn as the end it asks at.
   Drawn and never printed, because a reading is not a score. */
function srcPips(rung,col){
 var s='<span class="src-pips" aria-hidden="true" style="--c:'+col+'">';
 for(var i=1;i<=10;i++)s+='<i class="'+(i<=rung?'on':'')+(i>=SRC_ASK?' ask':'')+'"></i>';
 return s+'</span>';}
/* the listening gauge and the listening refusal, lifted out of srcPaint
   unchanged so the thread says them in the same words and draws the same
   pips: two copies of one line are two lines to drift apart. */
function srcGauge(top){
 return '<div class="src-row"><span class="src-gauge" style="--c:'+seatCol(top.band)+'">'
  +'<span>Next question</span>'+srcPips(top.rung,seatCol(top.band))
  +'<span class="src-seat">'+esc(top.band)+'</span></span></div>';}
/* NOT "NOTHING READ". Round OY, 1 October, caught by his own screenshot: the
   panel read "53 words read, 1 kept" beside this line reading "Nothing read
   yet, so nothing is asked" on the same entry, which is the house's own empty
   state wording (V19, atuned-voice SKILL.md) borrowed for a state where it is
   false. Words were read; no seat was found in them. Those are different
   facts and V19 is reserved for the first one (nothing written at all, see
   the literal strings beside SRC_DNONE below, which are that true case).
   This says the true one instead. */
/* 17 November, the tone pass: the same two facts (nothing placed, and what
   would place it), said the way a person would say them to you, first
   person, with no status-line ring to it. */
function srcNone(){
 return 'I can’t place this one yet. Tell me what your body did, and where.';}
/* THE CONVERSATION, SUMMED UP, FOR THE JOURNAL'S INSIGHT PANEL. 1 December,
   his note on screenshot 118: the panel on this page showed the Field's
   furniture (Nothing selected, the Chain, Selection) and should show a
   summary of the conversation only. Nothing here is a new reading. It is
   the conversation as Source AI already hears it, srcHeardNow, the same
   seats and the person's own words the questions are built from, said in
   Source AI's own two sentences, srcMirror and srcGuessAt: what you said,
   and where it guesses that sits, said as a guess and never as a fact
   (EV_GUESSABLE). The three heaviest seats, in srcHear's order. It is
   Source AI composing, so it wears srcMark, the 15 November ruling.

   Under the safety door it says nothing about the words at all, the rule
   srcHeardNow itself keeps (a stopped entry is heard as nothing), and an
   entry with nothing placed yet says the one line the voice says then. */
function stConvSumHtml(){
 var t=(typeof ST_TEXT==='string'?ST_TEXT:'').trim();
 /* A REAL BUTTON, NOT A DEAD LABEL. Found 1 December: on a phone, this was
    the only thing left in the panel before nothing had been said, and
    nothing here could be pressed, which on a short page put every real
    control above the fold and nothing reachable below it (tests/storage.js,
    "scrolled to the end"). It already named the one thing to do next; it
    now does it, the same open stType does everywhere else in this row. */
 if(!t)return '<button type="button" class="ins-none" id="insnone"><b>Nothing said yet.</b><span>Talk or write, and the conversation is summed up here.</span></button>';
 if(stSafe())return '';
 var h=srcHeardNow(), seats=((h&&h.seats)||[]).filter(function(s){return s.words&&s.words.length;}).slice(0,3);
 var talk=srcTalkCtx();
 /* their words back, and where only when they said where, 5 December: the
    guess this panel said beside every seat is the one the owner ruled out */
 var L0=talk.ledger;
 var lines=srcLineKeep(seats.length?seats.map(function(s){var c=L0&&L0.claims&&L0.claims[s.seat];
   return srcMirror(srcQuote(s.words))+(c&&c.placed?' It lands '+srcPlace(s.band)+'.':'');})
  :[srcNone()],talk);
 if(!lines.length)return '';
 return '<div class="ins-conv">'+lines.map(function(l){return '<p class="ins-p src-ai">'+srcMark()+esc(l)+'</p>';}).join('')+'</div>';}
/* History is opt-in for this active local record, account session and
   page load. The opaque grant carries no credential or profile data. Only
   finalized turns can request a history connection. Repaints reuse the read. */
var SRC_HISTORY_PROFILE=null, SRC_HISTORY_READ=null, SRC_HISTORY_GRANT=null, SRC_HISTORY_SESSION=null;
function srcHistoryAllowed(grant){
 return !!grant&&grant===SRC_HISTORY_GRANT&&!!SRC_HISTORY_PROFILE&&SRC_HISTORY_PROFILE===CURP&&
  SRC_HISTORY_SESSION===authSession()&&!showOnly();
}
function srcHistoryEntries(){
 srcHistorySync();
 return srcHistoryAllowed(SRC_HISTORY_GRANT)&&CURP.story?CURP.story.entries||[]:[];
}
/* THE SAVED YES, 19 December. The person's answer to "Use my past entries
   to connect patterns", given at sign up and changed in Settings, is kept on
   this device (devGet/devSet, the shape the guide switch uses). No answer is
   a no: under ruling 262 nothing earlier is read until the person says yes.
   SRC_PAST_SESSION is what this visit asked for when the browser would not
   keep it. srcHistorySync turns the saved yes into this session's grant, and
   a sign in, sign out or record change still ends the grant it had
   (srcChangeHistory(null)), so the next turn is granted afresh. */
var SRC_PAST_SESSION=null;
function srcPastOn(){
 if(SRC_PAST_SESSION!==null)return SRC_PAST_SESSION;
 /* RULING 262 PAUSED FOR THE MVP, 20 December (SRC_TALK_MODEL_ENABLED,
    engine/srcmodel.js): no answer was a no, "nothing earlier is read until the
    person says yes". With the pause on, no answer is a yes, and a person's own
    no, saved by srcPastSet(false), is still a no and is never overridden. */
 var saved=typeof devGet==='function'?devGet('pastok'):null;
 return saved===true||(saved!==false&&SRC_TALK_MODEL_ENABLED);}
function srcPastSet(on,quiet){
 SRC_PAST_SESSION=!!on;
 var r=(typeof devSet==='function')?devSet('pastok',!!on):{ok:false};
 if(r&&r.ok)SRC_PAST_SESSION=null;
 if(on)srcHistorySync();else srcChangeHistory(null);
 if(!quiet&&typeof status==='function'){
  if(r&&r.ok)status(on?'Past entries on. SeaQ can link what you say to your earlier entries.':'Past entries off. SeaQ uses only what you say now.');
  else status('Past entries are '+(on?'on':'off')+' for this visit only. This browser would not keep the setting.','fail');}
 return !!(r&&r.ok);}
/* it only grants: the one way a grant ends is srcChangeHistory(null), from
   the switch turned off (srcPastSet) or a session or record change */
function srcHistorySync(){
 if(typeof CURP==='undefined'||!CURP||!srcPastOn()||showOnly())return;
 if(SRC_HISTORY_PROFILE!==CURP||SRC_HISTORY_SESSION!==authSession())srcChangeHistory(CURP);}
function srcChangeHistory(profile){
 if(profile&&(profile!==CURP||showOnly(profile)))return;
 var session=profile?authSession():null;
 if(profile===SRC_HISTORY_PROFILE&&session===SRC_HISTORY_SESSION)return;
 SRC_HISTORY_PROFILE=profile;
 SRC_HISTORY_SESSION=session;
 SRC_HISTORY_GRANT=profile?{}:null;
 SRC_HISTORY_READ=null;
 /* A cached ledger, rung or checked door must not survive its grant. */
 SRC_LEDGER=null; SRC_LEDGER_K=''; STR.heard=null;
 if(SRC_VOICE.pendingHistory||SRC_VOICE.playingHistory)srcVoiceCut();
 SRC_CHAT.forEach(function(r){
  if(r.w==='me'){delete r.rg; delete r.bd; return;}
  if(!r.historyGrant)return;
  var prior=r.q;
  r.q=r.withoutHistory;
  r.historyGrant=null;
  if(SRC_SHOWN===prior)SRC_SHOWN=r.q;
 });
 var reply=document.querySelector('#srcreply .src-ai-t');
 if(reply)reply.textContent=SRC_SHOWN;
 var live=document.getElementById('srcsay');
 if(live&&live.textContent!==SRC_SHOWN)live.textContent=SRC_SHOWN;
}
/* A turn is evidence only while its offsets and words match the current
   journal. Live edits can leave earlier chat rows until the editor closes. */
function srcPeerRowMatches(row,text){
 return !!row&&row.w==='me'&&typeof row.t==='string'&&!!row.t.trim()&&
  Number.isInteger(row.a)&&Number.isInteger(row.b)&&row.a>=0&&row.b>=row.a&&
  row.b<=text.length&&text.slice(row.a,row.b)===row.t;
}
function srcPeerAdjacent(previous,latest,text,from){
 if(!srcPeerRowMatches(latest,text)||latest.b!==text.trimEnd().length||
    !srcPeerRowMatches(previous,text)||previous.a<from||previous.b>latest.a||
    /\S/.test(text.slice(previous.b,latest.a))||srcSafe(previous.t))return '';
 return previous.t;
}
function srcLatestUserTurn(){
 for(var i=SRC_CHAT.length-1;i>=0;i--){
  var row=SRC_CHAT[i];
  if(row.w==='me')return srcPeerRowMatches(row,ST_TEXT)&&row.b===ST_TEXT.trimEnd().length?row:null;
 }
 return null;
}
function srcHistoryLine(row){
 if(!row||row!==srcLatestUserTurn()||srcSafe(ST_TEXT)||!srcHistoryAllowed(SRC_HISTORY_GRANT))return '';
 var record=SRC_HISTORY_PROFILE, verdictKey=JSON.stringify(SRC_VERDICTS);
 var hit=SRC_HISTORY_READ;
 if(!hit||hit.row!==row||hit.verdictKey!==verdictKey){
  var kept=srcConfirmedStoryAddresses(row.t,record,{allowProfile:true,verdicts:SRC_VERDICTS});
  var checking=!Object.keys(storyDeclinedSeats(SRC_VERDICTS)).length&&srcCheckingHistory(row.t,record,true);
  /* read once per turn with the other two, because it parses every entry of
     the last few months again (srcThreadSeen, engine/srcthread.js) and this
     runs on every key press; Date.now() is the turn's own time, not the
     repaint's */
  var thread=srcThreadSeen(srcHistoryEntries(),row.t,Date.now());
  hit=SRC_HISTORY_READ={row:row,verdictKey:verdictKey,connected:kept.length>0,checking:checking,thread:thread};
 }
 /* 6 December: was "This connects to a pattern you confirmed in an earlier
    entry.", which srcVetLine holds (rules 6 and 7: "pattern" is a word the
    person did not say), so since 4 December it was never shown or spoken
    and the reply fell back to the picked line alone. Same fact, their own
    act named, the shape of the checking line below. */
 if(hit.connected)return ' You confirmed this in an earlier entry, too.';
 if(hit.checking)return ' You’ve described checking in another entry, too.';
 /* the same person across entries, 14 December. Their own word for the
    person, never the folded key ("Your mum", never "Your mother"), and no
    count and no reason: how it was noticed is the detector's business and
    the unpack every symbol ruling keeps it off the screen. It is joined to
    the pick and read through srcLineOk with the two lines above, so it
    passes srcVetLine or the picked line is said alone. */
 return hit.thread?' Your '+hit.thread.word+' came up in other entries, too.':'';
}
/* WHAT IS SAID ALOUD OF A REPLY BUILT ON EARLIER ENTRIES, 19 December,
   ruling 262. The reply on screen may join a sentence read off the person's
   other entries ("Your mum came up in other entries, too.") or be picked
   from seats an earlier entry lit (usedPrior), and every spoken line goes to
   OpenAI to be turned into sound. Those entries are the person's journal, so
   the voice says the reply as it stood without them, the same line the
   screen falls back to when the grant is taken away (withoutHistory,
   srcChangeHistory), and the screen keeps the whole reply. With no history in
   it the spoken line carries no grant to revoke. tests/voicesend.js holds it. */
function srcVoiceOwn(row){
 if(!row)return '';
 /* ruling 262 paused for the MVP, 20 December (SRC_TALK_MODEL_ENABLED, engine/srcmodel.js): the
    spoken line is the whole reply, the earlier-entry sentence included */
 if(!row.historyGrant||SRC_TALK_MODEL_ENABLED)return row.q;
 /* a reply that carries a grant and no line without it is not said at all:
    silence is the safe failure, the line is still on screen */
 return typeof row.withoutHistory==='string'?row.withoutHistory:'';}
function srcHistoryJoin(q,h){
 var m=/^(.*[.!?\u201d]\s+|)([^.!?]*\?)$/.exec(q);
 return m?m[1]+h.replace(/^\s+/,'')+' '+m[2]:q+h;}
function srcPaint(){
 srcVoiceReconcilePeer();
 var h=document.getElementById('stsrc'); if(!h)return;
 var heard=srcHeardNow();
 /* a built question that quotes a word the person has since deleted is no
    longer true, so it goes and the walk's own question comes back */
 if(SRC_DQ&&SRC_DW&&ST_TEXT.indexOf(SRC_DW)<0){SRC_DQ='';SRC_DW='';}
 var turn=srcTurn(heard,{typed:!!ST_TEXT.trim(),passed:SRC_PASSED});
 if(STV.chat&&turn.move!=='safe'&&!document.getElementById('sttext')){
  var beforeSync=SRC_FROM; srcChatSync();
  /* An edited thread can reset the subject boundary. Read the new subject
     on this same paint, not the stale slice from before synchronization. */
  if(beforeSync!==SRC_FROM){heard=srcHeardNow();turn=srcTurn(heard,{typed:!!ST_TEXT.trim(),passed:SRC_PASSED});}
 }
 /* WHAT THE SNIFFER FOUND, KEPT BEFORE ANY LATER RULE TURNS THE ASK INTO A LISTEN, 21 December:
    srcAskStepsAside and the discourse check below swap an ask for a listen, and
    the model's hint was read off the swapped turn and so was empty on exactly
    the turns the sniffer had a target. The target is the question's own words,
    the model aims its one open question at it (srcModelAsk, ticket.hint). */
 var sniffAsk=turn.move==='ask'&&!stSafe()?srcAskVetted(turn,srcHeardNow()):'';
 /* THE PERSON'S OWN WORDS ABOUT THE CONVERSATION, round SK, the seam
    package's VENT and CORRECT. srcTurn is the engine's and is unchanged;
    the page reads two more things it cannot. A seat the person said does
    not fit is not asked about again, the move falls back to listening. And
    a person who asked to vent is listened to and asked nothing, for the
    rest of the entry, the way Move on is final for it. */
 if(turn.move==='ask'){var Lt=srcLedgerNow(), ct=Lt.claims[turn.seat];
  if(ct&&(ct.state==='rejected'||ct.state==='corrected'))turn={move:'listen'};}
 if((SRC_VENT||SRC_LISTEN_PAUSE)&&(turn.move==='ask'||turn.move==='listen'))turn={move:'vent'};
 /* A TURN THAT IS ONLY TALK IS ANSWERED AS TALK, 31 October: see srcAct in
    engine/evidence.js. It is answered before anything is asked, so a
    person who says "can you hear me" while a seat sits at seven is told it
    hears them and is not handed the next family question; and it is set
    here, before srcLog, so a question that was never shown is never logged
    as asked. Move on and venting keep their move, only the line changes. */
 var act=STV.chat?srcActNow():null;
 if(act){if(turn.move==='ask'||turn.move==='listen')turn={move:'listen'}; turn.act=act;}
 /* after Commit the box is empty and the engine has nothing to hear, so the
    page's own memory keeps the line up until the next entry starts. Last, so
    no later rule (a rejected seat, venting, talk) can turn it back into a
    question, and the whole turn is replaced, act and all. */
 if(turn.move==='open'&&stSafe())turn={move:'safe'};
 var latest=STV.chat&&!act&&(turn.move==='listen'||turn.move==='ask')?srcLatestUserTurn():null;
 var reflection=latest?srcCheckingReflection(latest.t):'';
 var history=srcHistoryLine(latest);
 if(reflection||history){
  var check=srcIntegrityDecision({
   truth:!!latest&&(!reflection||!Object.keys(storyDeclinedSeats(SRC_VERDICTS)).length),
   transparency:!history||srcHistoryAllowed(SRC_HISTORY_GRANT),
   nonHarm:!srcSafe(ST_TEXT),
   patience:!SRC_PASSED&&!SRC_VENT&&!SRC_LISTEN_PAUSE
  });
  if(!check.ok){reflection=''; history='';}
 }

 if(reflection||history){
  turn={move:'listen',reflection:reflection,history:history};
 }
 /* A fresh explicit discourse transition has more current evidence than
    an automatic question about an earlier repeated cue. Only defer an
    unsolicited ask when the actual vetted listener selected the transition.
    Do not replace an explicit question, quiet boundary, correction,
    history reflection, safety move, or an already offered question. */
 if(turn.move==='ask'&&!turn.act&&!SRC_CPRESS&&!SRC_PASSED&&!SRC_VENT&&!SRC_LISTEN_PAUSE&&
    !stSafe()&&srcLatestUserTurn()&&srcPeerDiscourseDefersAsk(srcHeardLines(false))){
  turn={move:'listen'};
 }
 /* ASK MODE IS A PERMISSION, NOT AN OVERRIDE, 4 December. srcTurn returns
    ask for every turn once a seat reaches two mentions, and mentions are
    counted over the whole conversation and only grow, so from the second
    "afraid" on every reply was a family question or, once those ran out, a
    bare "Okay." The composers srcHeardLines carries were never reached. The
    owner's six sentences through the live build read as a script for that
    reason. srcAskStepsAside says when the question gives way; the engine's
    srcTurn is unchanged. */
 if(turn.move==='ask'&&!turn.act&&!SRC_CPRESS&&!stSafe()&&srcAskStepsAside(turn,heard)){
  turn={move:'listen'};
 }
 /* THE LIVE MARK. A dot beside the name that breathes while Source AI is
    idle and holds lit while it is reading, see srcHearing. It is drawn and
    carries no word, because "thinking" printed on a scripted reader would be
    a claim, and the dot only says what is true: it reads on every key.
    ROUND QB TOOK THE NAME OFF THIS BOX. The eyebrow read "Source AI"; the
    column is called Journal now and wears it in its own top row, see stMark,
    so the dot went up with the name it sits beside. It is written once a
    render there and not on every key here, which is cheaper, and the lock
    below has nothing of its own left to put on the beat. */
 var o='';
 // The local plan precedes automatic question selection/logging. Keep
 // explicit guided, quiet, history and safety routes on their existing path.
 var journalPlan=STV.chat?srcJournalPlan(turn):null;
 /* ONLY WHERE THE PLAN HAS A LINE OF ITS OWN, OR WOULD HOLD THIS ONE, 13
    December. This turned every ask into a listen whenever the plan was
    active, which is every turn of a conversation whose subject was named.
    The plan only writes a line on two of those turns (srcJournalFallback:
    the one "What happened?", and a repair), so on every other turn nothing
    asked anything: measured after "I want to talk about my brother.", one
    question in the whole subject and then reflections, which is the
    owner's own complaint that it was not asking him questions. The ask now
    stands unless the fallback owns the turn or srcJournalReplyAllowed would
    hold the walk's question, which keeps the reason this was written: a
    question the plan refuses is never logged as asked and then blanked. */
 if(turn.move==='ask'&&srcJournalActive(journalPlan,turn)&&
    (srcJournalFallback(journalPlan,turn,srcSaidBefore())||!srcJournalReplyAllowed(srcAskVetted(turn,heard),journalPlan)))
  turn=Object.assign({},turn,{move:'listen'});
 // Decide negotiated V2 eligibility independently of the fallback wording.
 var recoveryPlan=STV.chat&&SRC_MODEL.recoveryReady?
  srcConversationRoute('journal','',{facts:srcModelRowFacts(turn,null)}):null;
 var ask=turn.move==='ask'?srcAskVetted(turn,heard):'';
 var startupWait=STV.chat&&srcModelStartupEligible(turn);
 /* Do not log a suggested question while recovery or its startup check owns the turn. */
 var pk=STV.chat&&turn.move!=='safe'?srcTookCur(turn)||(typeof memCur==='function'?memCur(turn):null)||srcPluckCur(turn,startupWait||SRC_MODEL.state==='ready'&&srcModelConsentNow()==='yes'):null;
 if(turn.move==='ask'&&!pk&&!startupWait&&!(recoveryPlan&&recoveryPlan.modelEligible))srcLog(turn.why,turn.seat);
 /* THE QUESTION, AND THE TWO PRESSES THAT CHANGE IT, ON THE RIGHT. Round LT,
    his words: "The cycle a new question needs to go on the right hand side.
    Then you need to be another button next to it that makes it dynamic."
    The turn arrow sat straight after the question's own measure, 44
    characters, so on a panel wider than that it stood in the middle of the
    line: measured on the build before this one at 1920 by 1080, the panel ran
    114 to 962 and the button stood at 754. The pair is its own group now and
    the group takes the right edge at every width.

    The question and its buttons share a line, the way the Avatar's question
    and its turn arrow do. They are here on the opener and while Source AI is
    listening, which is every move where the person leads the asking. Not on
    an ask, which has its own question and Move on, and not after Move on,
    which is final for the entry. A press repaints and puts the focus back on
    the button pressed, so the next press is one key away. */
 /* THE TWO PRESSES ARE GONE, round of 29 October, his words: "get rid of the
    another question button... get rid of a question from what you wrote
    button because we have rules for the way source AI behaves. We don't
    need these anymore." srcNextQ() and srcDyn() stay defined and reachable
    (press() below still wires #srcnew/#srcdyn if either ever returns), only
    the buttons that called them are cut. */
 var acts='';
 var q=turn.move==='open'||turn.move==='listen'?srcQuestion():ask;
 /* SAFE, 17 October (stSafe above). No question and no question buttons, one
    line and one door, in the row the Story box already uses after Talk it
    through, so it is the same quiet weight and not a new alarm. The door is
    crisisReachBtn, which opens the panel straight on the numbers. When Talk
    it through already put that door beside the box, the line comes alone,
    so there is still one door on the page. The first sentence goes when this
    browser refused to keep the words, see CRISIS_SAY.entryNow. */
 var safeSay=(STV.unsaved||STV.draftFail)?CRISIS_SAY.entryNow:CRISIS_SAY.entry;
 if(turn.move==='safe')
  o+='<div class="st-crxrow" id="stsafe"><p class="st-mask st-crisis" role="note">'+esc(safeSay)+'</p>'
   +(STV.crisis&&!STV.chat?'':crisisReachBtn('st-crxline'))+'</div>';
 else if(turn.move==='open')
  o+='<div class="src-ask">'+srcLand('src-open',q)+acts+'</div>';
 else if(turn.move==='ask'){
  o+=srcLand('src-q',ask,'--c:'+seatCol(turn.band))
   +'<div class="src-row"><button type="button" class="btn" id="srcpass">Move on</button>'
   +'<span class="src-note">Answer in the journal, or leave it.</span></div>';}
 else if(turn.move==='pass'){
  o+='<p class="src-q">Cool.</p><p class="src-note">Nothing more asked in this entry.</p>';}
 else if(turn.move==='vent'){
  o+='<p class="src-q">'+esc(SRC_LISTENING)+'</p>';}
 else{
  /* listening, the question steps back, unless the person asked for this
     one: a question built from their words is the one thing on this move
     they pressed for, so it stands at full size. */
  o+='<div class="src-ask">'+srcLand('src-open'+(SRC_DQ?'':' quiet'),q)+acts+'</div>';
  if(heard.top)o+=srcGauge(heard.top);
  else o+='<p class="src-note">'+esc(srcNone())+'</p>';}
 /* THE REFUSAL FOR A PRESS WITH NOTHING TO READ. Nothing heard in this entry
    and nothing on the record, so the button has nothing of the person's to
    build from, and it says so rather than handing back a question from the
    walk dressed as a personal one. While listening it takes the listening
    note's place above, so the column never says nothing read twice. */
 if(SRC_DNONE&&turn.move==='open')
  o+='<p class="src-note">Nothing read yet, so there is nothing of yours to ask from. Write a line first.</p>';
 /* the why, under whatever move was made, on every move that has heard a
    seat. It is not a question, so Move on does not silence it: moving on ends
    the asking, and the reason for a release is still true. srcThread below
    still takes it as its own fifth argument; #srcwhy, the div this used to
    build, never survives to h.innerHTML now (the mine-only override further
    down replaces o outright), confirmed dead by reading the whole function,
    10 November, so only the markup that built it is gone, not the value. */
 var why=(turn.move==='open'||turn.move==='safe')?'':srcWhy(heard);
 /* TALKING, THE SAME MOVE IS DRAWN AS A THREAD. Everything above still ran:
    the same turn, the same question, and the same srcLog row for an ask, so
    what the entry keeps at commit is identical whichever way it was shown.
    Only the markup is swapped, and the wiring below finds the same ids. */
 var cur=null, fresh=false;
 /* NOT WHILE THE BOX IS OPEN, 9 November. srcChatSync reads the whole of
    ST_TEXT and treats everything past its last known row as one new turn,
    which is right once, on a finished sentence, and wrong on every key: a
    box open for STV.typed repaints on each keystroke (stRefresh, this
    function's own caller), so a sentence typed one letter at a time synced
    one row per letter, measured as SRC_CHAT turning "My jaw was tight all
    morning." into twenty eight single character rows. The box still shows
    the words as they are typed, the thread above still paints (cur, fresh
    and o below are untouched), only the one write that promotes them into
    the thread waits for the box to actually close, which stType does by
    calling this same function once, by name, before it renders. */
 /* READ OFF THE BOX ITSELF SINCE 16 November, not STV.typed: the Dashboard
    now carries #sttext with STV.typed false (see stRender), and gated on
    the flag alone every key typed there would sync one row per letter, the
    defect this gate exists for, and with Talk on speak a reply to each.
    Typed words there become a turn when the next spoken one lands, which
    syncs first (srcTurnCommit), or at Commit. */
 if(STV.chat&&turn.move!=='safe'){cur=srcDoubtNow()||pk||stOfferNow()||srcChatCur(turn,heard,q,ask); fresh=srcChatNote(cur);
  if(fresh&&/^offer\|/.test(cur.key||''))hubOffer(cur);
  // All consumers must read the accepted row, not the discarded fallback.
  if(!fresh&&SRC_CHAT.length&&(SRC_CHAT[SRC_CHAT.length-1].mRecovery||SRC_CHAT[SRC_CHAT.length-1].mStartup))cur=SRC_CHAT[SRC_CHAT.length-1];
  srcVoiceReconcilePeer();
  /* EVERY REPLY SPOKEN, BOTH WAYS IN. REVERSES 11 November. Ruled 13
     November, his words: "it needs to do speech to speech, text to
     speech. It needs to do them all." The 10 November ruling only ever
     asked for the two-way CHAT MARKUP gone (srcThread below is
     untouched, one bubble a turn, same as always); the per-turn SPEAK
     call that used to sit here was a casualty the 11 November pass
     caught alongside it, never named by the ruling itself.
     fresh is already exactly the signal this needs, by its own comment
     above srcChatNote: true only for a row Source AI has not said yet,
     false for the opener (Talk greets on its own, the stSrcSpeak call at
     the mic-start press) and false for a mid-sentence repaint of a row
     still being typed, since its key only changes again once the box
     closes, the same guard srcChatSync just above already needs for the
     same reason. ST_WANT_LISTEN is carried over from the crisis line's
     own call just below: a person who has never pressed Talk still
     hears nothing. Covers both halves he asked for: a spoken turn lands
     through ST_REC.onresult, one commit per utterance, so fresh flips
     once per thing said; a typed turn lands the moment the keyboard box
     closes and STV.typed goes false again, never on a key before that. */
  /* A turn that may leave is sent first and spoken when its reply lands.
     Talk activation can warm the capability check; typed-only sessions still
     discover it on the first committed turn. */
  /* AND A TURN THAT STARTED THE CHECK MAY WAIT FOR IT, 20 December, the live
     readback on main bd139c7 with replies on: startupWait above was decided
     before this line asked the check, so on a cold page (typed, or spoken
     before Talk's own check came back) the first turn was never let wait
     and took the fixed device line; only later turns were written. Asked
     again here, once the check is out, so the turn waits for it,
     SRC_STARTUP_WAIT_MS at most (srcModelStartupWait). Not asked at load,
     which was the ask: design.js gate 7 and safepage.js hold that nothing
     leaves the device before a person sends or presses something. A walk
     question logged above is logged once (srcLog keeps one row per key). */
  if(fresh&&STV.chat){srcModelProbe(); if(!startupWait&&!(recoveryPlan&&recoveryPlan.modelEligible))startupWait=srcModelStartupEligible(turn);}
  var modelPlan=recoveryPlan||srcConversationRoute('journal','',{facts:srcModelRowFacts(turn,cur)});
  if(fresh&&cur)cur.sniff=ask||sniffAsk||'';
  /* with the companion on, every fresh turn is hers, whatever the walk had ready */
  if(fresh&&friendLive())modelPlan={modelEligible:true,act:modelPlan.act||'say',recovery:false};
  var toModel=fresh&&(friendLive()||!/^(?:place|offer|doubt|hush|noask|shift|pluck|took)\|/.test(cur.key||''))&&(modelPlan.modelEligible&&srcModelAsk(cur,modelPlan.recovery?modelPlan.act:(srcModelKindRow(turn,cur)||'say'),turn,modelPlan)||startupWait&&srcModelStartupWait(cur,turn));
  if(fresh&&!toModel&&!pk&&(startupWait||recoveryPlan&&recoveryPlan.modelEligible)&&turn.move==='ask')srcLog(turn.why,turn.seat);
  if(fresh&&!cur.mStartup)srcModelRouteCount(toModel?(modelPlan.recovery?'recovery':'legacy'):modelPlan.reason||'route_ineligible');
  /* CQAI R04, P0-09. Every other reason a turn skips the written reply is
     told once (cap, off, provider, upstream, held, srcModelTell below and
     at srcModelLand); a turn over the per-turn cap (SRC_MODEL_MAX_TURN,
     engine/srcmodel.js) was the one silent exception. The line above
     already counted it correctly, as 'long', in the local route tally
     (srcModelRouteCount) nothing on screen reads, but nothing ever told
     the person, so a long real story got the offline line with no reason
     and no way to tell that case apart from a server outage. Told once
     per entry like the others, through the same srcModelTell dedupe, and
     the literal 600 is never repeated here: the number belongs to
     srcmodel.js and would go stale the day that file's own cap changes. */
  if(fresh&&!cur.mStartup&&!toModel&&modelPlan.reason==='long')
   srcModelTell('long','That turn is longer than a written reply can take. This reply is from this device.');
  if(fresh&&!toModel&&!cur.mp&&cur.q)srcStand(cur);
  if(fresh&&!toModel&&cur.q&&!cur.mp){if(typeof talkLog==='function')talkLog('line',{row:cur,why:modelPlan.reason||SRC_MODEL.state}); srcTimingMark('approvedText');}
  if(fresh&&!toModel&&ST_WANT_LISTEN&&!STV.typed){var ticket=srcPeerVoiceTicket(cur); if(ticket)srcTakeBreath(function(){stSrcSpeak(srcVoiceOwn(cur),{peerTicket:ticket,modelContext:cur.pluck?cur.mCtx:undefined});});}
  /* THE ORB ACKNOWLEDGES THE MODEL'S THINKING AT ONCE, within a frame of the
     person finishing, the Apple-grade bar that there is never dead air while
     Source AI thinks. A model round trip is a real wait of seconds, so the
     breath says "heard you, thinking" across it, from the dispatch here
     through to the first word. Cleared when the model lands a text reply, a
     held line or a failure (srcModelLand below), or, if it speaks, handed to
     the voice, which clears it on its first audio (ui/srcface.js think).
     Breath only, never engaged, so a reading-less turn still lights no centre
     beat (the 18 November ruling, held by tests/srcconvo.js). The synthesis
     leg of a local spoken reply wears the same breath, started by stSrcSpeak
     itself the moment its own synthesis request goes out, so a reply that is
     held or never synthesised leaves no breath behind. */
  if(window.SrcFace&&typeof SrcFace.think==='function'&&fresh&&toModel)SrcFace.think(true);
  o=srcThread(turn,heard,cur,acts,why);}
 /* SAFE, TALKING: THE PERSON'S OWN WORDS STAY ON THE PAGE, 3 November. The
    conversation became the Journal's only state on 28 October, and the
    first cut of the merge drew the safe row in place of the whole thread,
    so a person who said it out loud watched every word they had said
    vanish, measured: two of their own rows before, none after. The thread
    is drawn as it stands, every Source AI row as an earlier one, and the
    line and the door take the place of the reply. Nothing is added to
    SRC_CHAT, so nothing reaches the entry's asked. */
 var safeTh=STV.chat&&turn.move==='safe';
 if(safeTh)o=srcThreadSafe(o);
 /* AND THE LINE IS SAID OUT LOUD, owner's ruling of 3 November, his words:
    "Source AI can speak the crisis safety line out loud. We want to take off
    the no sound rules. Since we're now using voice speech to speech." Scoped
    to this line alone from 11 to 13 November, while it was the only reply
    this page spoke; the per-turn call above has spoken every other reply
    again since 13 November, see its own comment for why. Only while Talk is
    on, and once, when the line first takes the reply's place, never on a
    repaint of it and never again when Commit keeps it standing. Its own
    words and nothing else, the words on the screen. Still nothing is added
    to SRC_CHAT. */
 var safeNew=turn.move==='safe'&&!SRC_SAFE_UP;
 SRC_SAFE_UP=turn.move==='safe';
 if(safeNew&&safeTh&&ST_WANT_LISTEN)stSrcSpeak(safeSay,{force:true});
 /* NO TWO-WAY CHAT, ANYWHERE, 10 November, his words, given over and
    over, most recently pointed straight at the Dashboard: "we don't need
    2-way talk anymore... it's just the user's input. Or the user can put
    text." First built for the hero view alone; widened to the Dashboard
    the same night once he said the words looking at it, not the hero.

    THAT RULING WAS ONLY HALF BUILT UNTIL 11 November. Everything above
    still runs unchanged, the same turn, the same srcLog row, the same
    SRC_CHAT writes, so what an entry keeps at Commit is identical to
    before; but the per-turn spoken reply did NOT stop the same night the
    markup did; see the removed call a few lines down, where a templated
    question was still read aloud by voice after the screen had gone quiet
    about it, found during the Source AI round's own team diagnosis. The
    screen went one way and the speaker stayed two way; only the markup
    last, over whatever o the code above built, changed. Nothing reads
    #stsrc's own markup back (verified directly in srcTurn, srcSaidBefore,
    srcConvText and stSrcSpeak's own srcSayNow route, all of which read
    SRC_CHAT and ST_TEXT, never the panel), and nothing in the Dashboard
    (stdash.js) reads it either, so this is safe in both views alike. The
    safe row is the one thing kept rather than replaced: it is the crisis
    door, already built above, and the person's own words stand ahead of
    it the way srcThreadSafe used to keep them ahead of it, never swapped
    out by it.

    REVERSED, 13 November, the speaking half only. His words: "it needs to
    do speech to speech, text to speech. It needs to do them all." The
    per-turn SPEAK call is back, just above where this comment block's own
    first paragraph says it used to sit, built on the same fresh signal
    this file already carried for exactly that purpose. The markup half of
    this ruling is untouched: still one bubble a turn, still nothing reads
    #stsrc's own markup back, still no two-way CHAT WINDOW anywhere. Only
    the speaking half of "no two-way" is gone; the screen stayed one way,
    the speaker is two way again. */
 /* ONE BOX, NOT TWO, 10 November. His words, on a real screenshot: "Under
    Uni, you've got two text fields... delete the text field directly
    under Uni. You're going to move its properties where it's detecting
    the patterns into the text field beneath that one." The upper box was
    this one, .src-mine; the lower, correctly sized one he means is
    #staside (stAsideSay/stAsidePaint, a few hundred lines up), the set
    aside line that already sits under the writing box elsewhere on this
    page and says the same "is not counted, because..." sentence on its
    own, by its own stRefresh call. Read here instead of rebuilding it,
    so there is exactly one sentence of truth for it; #staside itself is
    hidden wherever this box shows (head.html), so the words never print
    twice. */
 /* THE WORDS THEMSELVES LEFT THIS PANEL, 16 November, his words: "There's
    a text field that should not be there. That should be deleted
    entirely." .src-mine printed the whole of ST_TEXT here as read only
    lines, in the spot he had drawn for typing, so it read as the place to
    type and gave no caret and no keyboard; after a reload it printed the
    restored draft's spoken turns as a live looking conversation. The
    Dashboard's real box (#sttext, stRender) now holds those words, lit by
    seat in its own layer behind (stPaintHL), so printing them here a second
    time would be the two boxes he ruled out on 10 November. What stays is
    what is not the words: the set aside sentence, which tests/sniffpage.js
    holds on this panel, and the content chain line. */
 var asideSentence=stAsideSay();
 /* the person's answers sit under their words and outside the scrolled
    box, which keeps its newest line in view on every paint, SK5 */
 /* THE FACE'S FIELD IS TEXT FREE AT REST ON THE DASHBOARD, 16 November
    (tonight), reverses the 16 November ruling named at the box's own
    comment in stRender. dashRest is the Full Dashboard's conversation
    view with the text box shut: #stsrc holds nothing then, not even this
    set aside line or the chain line, so the whole face field reads as
    pure Source AI, his words, "absolutely no text." It is still built
    (not skipped) once the box opens, STV.typed, which is the stRender
    comment's dashTB with the one further condition srcPaint alone knows,
    so the words in it update live while a person types, the same way
    they always did. The safety row below is never part of this: it is
    appended after, unconditioned on dashRest, because the door to help
    is never hidden, at rest or not (CLAUDE.md). Hero and the hidden,
    CSS-muted copy of this panel there (shell/head.html, :not(.st-full)
    #stsrc) are untouched; dashRest is false whenever STV.dash is. */
 /* THE REPLY IS BACK ON SCREEN, 17 November, BUT ON THE TEXT SCREEN AND
    NOWHERE ELSE. The owner, that morning: "All right, let's bring back
    replies." What Source AI says to the person's own turn, cur.q, the line it
    also speaks, prints with the Source AI mark (srcReplyHtml). Then, looking
    at it under the reading circle, the same day: "The text that pops up on
    the screen doesn't belong on the screen. It belongs on the text screen."
    So it prints only while the text box is open (STV.typed, the keyboard
    door, #sttype): in the Full Dashboard that is the panel above the box, in
    the hero view the bare host stRender puts above the typing display. At
    rest, in either view, the face's field holds no words, which is the 16
    November ruling extended from rest to talking: the reply is still said out
    loud, still spoken to a screen reader through #srcsay, and still kept in
    SRC_CHAT, so opening the box shows the whole of it. Only once the person
    has said something, never over the safety line, and the newest line
    only, so it is a reply and not a transcript. In the hero view it is all
    that shows of #stsrc (head.html hides the set aside sentence, the chain
    line and the verdict rows there, as ruled on 10 November), and in the Full
    Dashboard they print beside it, as 16 November ruled. */
 var reply=(STV.typed&&ST_TEXT.trim()&&turn.move!=='safe')?
  srcReplyHtml(cur?srcRowSay(cur):(turn.move==='ask'?ask:''),cur&&cur.mv2?'model':'talk',cur&&cur.mCtx):'';
 /* NOTHING PRINTS UNDER THE CIRCLE WHILE THE BOX IS SHUT, 17 November, his
    words, on the reply standing under the face on the Dashboard with Talk on
    and the box closed: "You're still having text show up on the source AI
    area. It shouldn't be there. That should only be on the text display." The
    reply was already gated on STV.typed above, and the set aside line, the
    chain line and the verdict rows now wait with it for the box to be open.
    OPEN MEANS THE BOX IS DRAWN, which is the gate stRender uses for it,
    (!STV.chat||STV.typed), and not STV.typed alone. A browser with no speech
    service (stVoiceCant) and the crisis "talk it through" door both force the
    box open with STV.chat false and STV.typed false, and there the verdict
    rows (That fits, Not me, Not quite) are the only way a person can correct a
    reading, so gating on typed alone took away the one control that undoes a
    wrong read. Found by the adversarial review of f7defada before it shipped.
    What stays text free is Talk on with the box shut, the state he struck. The
    safe row below is never gated, as before. */
 var boxOpen=STV.typed||!STV.chat;
 o=boxOpen?(reply+(ST_TEXT.trim()?(asideSentence?'<p class="src-aside">'+esc(asideSentence)+'</p>':'')+srcChainLine():'')
  +(turn.move==='safe'||mjOn()?'':srcVerdictHtml())):'';
 if(turn.move==='safe')
  o+='<div class="st-crxrow" id="stsafe"><p class="st-mask st-crisis" role="note">'+esc(safeSay)+'</p>'
   +(STV.crisis&&!STV.chat?'':crisisReachBtn('st-crxline'))+'</div>';
 /* A REAL CONTROL IS NOT TRANSCRIPT TEXT, P0 Lance reported live, 8
    December: no written-replies consent ever reached him because he talks
    through the circle and never opens the typed box, and boxOpen gated
    this block the same as the reply/chain-line text above. His own words
    on the box itself, the same report: "I don't know why we need that
    text box underneath... it doesn't do anything... CQAI, the visual, is
    purely story mode, which is just conversational." The 17 November rule
    this used to share a gate with is about not printing a reply or a
    transcript under the circle while the box is shut; a yes/no consent
    ask and the history checkbox are neither, so they keep their own gate
    (STV.chat, a real profile, not an example, not mid crisis) and drop
    boxOpen. The reply/chain-line/verdict text just above keeps boxOpen
    untouched, so the circle still shows no transcript with the box shut. */
  /* THE PAST ENTRIES SWITCH LEFT THE CIRCLE, 19 December, the owner's answer
     to open question 2: "Use my past entries to connect patterns" is asked
     once, at sign up (ui/login.js), saved on this device, and turned off or
     on again in Settings, Privacy (ui/account.js). Under ruling 262 nothing
     earlier is used until the person has said yes there (srcPastOn). The
     written-replies question that stood here went at ruling 262, 18 December,
     with no replacement anywhere, so no press on any screen can send a turn
     to a model. */
 h.innerHTML=o;
 srcVerdictWire(h);
 mjVerPaint();
 SRC_SHOWN=cur?srcRowSay(cur):((turn.move==='pass'||turn.move==='safe')?'':q);
 srcLock(h);
 srcHearing(h);
 /* NO LONGER SAID OUT LOUD, 11 November, the Source AI round's locked plan,
    item 2. This line used to speak every new templated question while
    Talk was on (built 31 October, for the screen where voice was the only
    way in). The 10 November no-two-way-chat ruling ("we don't need 2-way
    talk anymore... it's just the user's input") took Source AI's words off
    the screen but this call kept speaking them, so a person who could not
    see a reply could still hear one: the screen went one-way and the
    speaker stayed two-way. Removed so the ruling is actually whole: the
    only lines Source AI ever speaks now are the greeting (stMicToggle,
    the Talk press) and the crisis safety line (safeNew above), neither of
    them templated questions. */
 /* the dot used to be rebuilt here on every key and put back on the beat.
    Since round QB it lives in the Journal row, which a key never rewrites,
    so it is locked once a render with the halo, and again when it lets go,
    see srcHearing. Locking on every key cost a forced layout a key, measured
    143 to 190 over the same typed line, and that cost is gone with it. */
 /* a screen reader hears the opener, an ask, "Cool.", and while listening
    only a question the person pressed for. */
 var said=turn.move==='safe'?safeSay:turn.move==='open'?q:(turn.move==='ask'?ask:(turn.move==='pass'?SRC_MOVEON:turn.move==='vent'?SRC_LISTENING
  :((SRC_DQ||SRC_QI>=0)?q:'')));
 /* talking, every turn Source AI takes is a line it says, once */
 if(cur)said=srcRowSay(cur);
 var sy=document.getElementById('srcsay');
 if(sy&&sy.textContent!==said)sy.textContent=said;
 if(typeof talkrPaint==='function')talkrPaint();
 var mv=document.getElementById('srcpass');
 if(mv)mv.onclick=function(){SRC_PASSED=true;
  SRC_LOG.forEach(function(r){if(r.k===turn.why&&r.seat===turn.seat)r.moved=true;});
  srcPaint();};
 var press=function(id,fn){var b=document.getElementById(id); if(!b)return;
  b.onclick=function(){fn(); if(STV.chat)SRC_CPRESS=true; srcPaint();
   var a=document.getElementById(id); if(a)a.focus();};};
 press('srcnew',function(){SRC_DNONE=false; srcNextQ();});
 press('srcdyn',function(){
  var d=srcDyn(STR.heard||heard,null,ST_TEXT);
  SRC_DNONE=!d; if(d)SRC_DQ=d;});}
/* ONE CLOCK FOR THE PANEL, round PW. Every loop on the Source AI panel is on
   the Field's 4.2 second breath or twice it, and each is created at a
   different moment: the halo, the bar and the floor once a render, the dot
   on every key. Started bare, each breathes from whenever it was made, so
   the dot, rebuilt on a key, falls out of step with the halo it sits in.

   A delay worked out from the clock at the moment the markup is written was
   the first cut, and measured it was not enough: an animation starts on the
   next frame and not when its markup is written, and with keys arriving the
   dot came back 319ms behind the halo, a fourteenth of a breath. So the start
   is set on the animation itself, after it exists: every one of these starts
   at the document's own zero, and so all of them are on the same beat
   however late each was made. Only the named loops are touched; the words
   landing and the caret are one shot and keep their own start. */
/* frflow joined at Talk: the thread's pulses are rebuilt on every repaint of
   the column, and on this clock a rebuilt pulse lands where it already was. */
var SRC_LOOPS={srcHalo:1,srcPass:1,srcBreath:1,srcWind:1,frflow:1};
function srcLock(el){
 if(!el||typeof el.getAnimations!=='function')return;
 el.getAnimations({subtree:true}).forEach(function(a){
  if(SRC_LOOPS[a.animationName])a.startTime=0;});}
/* THE FLOOR. The Field's ring of addresses, unrolled: the two below the body,
   the seven seats Root to Crown in the ring's own order, W, then the two
   above, which is FIELD split by the side it extends. One tick per address,
   as tall as its charge, a fifth of the floor at nothing and all of it at
   ten, so a blank profile is an even comb and never an empty strip. The
   height goes as the square root, the rule the Field's pulses already take
   for tension: most charges sit under three, and on a straight line a
   person carrying 2.5 at the heaviest drew a floor indistinguishable from a
   blank one, measured on Marcus. The ticks are the mask, painted once; the
   colour under them is the seats', one hard stop per seat, through seatCol
   so it follows the lighting; the two outside the body wear the seat they
   extend, his torus, the rule compute already uses for their charge. Nothing is printed and nothing is
   interactive: aria-hidden, and the reading it draws is the Field's. */
/* srcComb, the function this note described, is removed (R04 P0-02, 12
   December): its one call was cut on 29 October and nothing has called it
   since, and the packed download needed the room for the turn timing above.
   Its CSS (.src-comb, shell/head.html) is shell's to retire. */
/* WHAT WAS LAST ON SCREEN, so a repaint that changes nothing moves nothing.
   The column is rewritten on every key, and a question that faded in on
   every key would be motion saying something new landed when nothing had. */
var SRC_SHOWN='', SRC_DNONE=false, SRC_HT=0, SRC_HX=null;
/* A QUESTION LANDS WORD BY WORD, round LT, his words: "I want Source AI to
   feel like it's a thinking system ... makes that text look like it's
   alive." And from round GQ, the same ask the first time: "I want it to feel
   dynamic and alive when the text gets typed ... like there's a little brain
   behind it. And I want it to feel a little digital."

   Only a question that is new to the screen lands. Each word arrives in the
   accent and settles to ink, one after the other at the product's stagger,
   and a block caret blinks twice at the end of it and goes. The words are
   real text the whole time, in order, with their spaces, so a copy, a find
   and a screen reader all read the sentence and never the pieces. There is
   no pause before it: a delay dressed as thought, on a reader that answers
   in a millisecond, would be the product pretending. */
function srcLand(cls,q,style){
 var id=cls.indexOf('src-open')===0?' id="srcq"':'';
 var st=style?' style="'+style+'"':'';
 if(!q||q===SRC_SHOWN)return '<p class="'+cls+'"'+id+st+'>'+esc(q)+'</p>';
 var ws=String(q).split(' ');
 return '<p class="'+cls+' src-land"'+id+' style="--n:'+ws.length+(style?';'+style:'')+'">'
  +ws.map(function(w,i){return '<span class="src-w" style="--i:'+i+'">'+esc(w)+'</span>';}).join(' ')+'</p>';}
/* AND IT HEARS AS THE PERSON TYPES. srcHear reads the whole entry again on
   every key, which is true, and until now nothing on the screen said so. The
   light on the accent bar runs quick and bright while keys are coming and
   settles back to a slow pass about a second after the last one. It is on the
   host, which outlives the repaint, so the run is not restarted by the key
   that keeps it running. */
function srcHearing(h){
 var t=ST_TEXT;
 if(SRC_HX===null){SRC_HX=t;return;}
 if(t===SRC_HX)return;
 SRC_HX=t;
 if(!t.trim()){h.classList.remove('hear');return;}
 h.classList.add('hear');
 clearTimeout(SRC_HT);
 SRC_HT=setTimeout(function(){var e=document.getElementById('stsrc');
  /* the live dot's own lock call is gone with the dot, round of 29
     October; .hear itself still drives #stsrc's own halo and stays */
  if(e)e.classList.remove('hear');},1100);}
/* ============================================================
   TALK. PLAN.md section C item 4, his words: "make source a socially chat
   interactive," "add a button where I can just have a conversation back and
   forth," and "make it look like the soul."

   NOTHING NEW DECIDES ANYTHING. The four moves are srcTurn's, the questions
   are srcAsk's, the walk's and srcDyn's, Move on is the same button, and
   srcLog still writes one kind and one seat per question shown. This is the
   same loop the panel above runs, drawn as a thread: what the person wrote,
   turn by turn, and what Source AI said back.

   A REPLY IS APPENDED TO THE ONE ENTRY, AND THAT IS A DECISION WITH A
   MEASUREMENT BEHIND IT. The other way was each reply a message of its own,
   read on its own. That breaks two things srcHear already gets right only
   because it reads the entry as one text:
     the rung   a seat comes back across turns. "I am afraid" then "still
                afraid" reads rung 7 and asks, as one text; read apart, each
                is one mention and nothing would ever be asked in a
                conversation, which is where a story most comes back.
     negation   srcNegated reads the two words before a mention, cut at a
                sentence end by clauseFloor. Measured on engine.js with "I did
                not sleep" then "afraid all night.": joined by a space, afraid
                reads negated, the first turn's "not" reaching into the
                second; joined by a newline it reads root, rung 5, exactly
                what "afraid all night." reads alone. A newline is in
                SENT_END, so the turn is a boundary the reader already honours.
   So a reply is the old text with its trailing spaces cut, a newline, and the
   reply. The trailing spaces are cut because normMap maps a run of
   punctuation and spaces to its FIRST raw character: "sleep \nafraid" puts
   the space first and the boundary is lost, measured, the afraid read as
   negated again. A turn the person ended on a comma loses it the same way,
   and that is left as it is rather than editing their text: negation only
   ever removes a mention, so the cost is a seat heard less, the cheap miss
   sourceai.js already chose over asking about what someone said they were
   not.

   WHAT THE THREAD HOLDS, AND THAT IT IS NEVER KEPT. SRC_CHAT is page memory
   beside ST_TEXT, cleared by srcFresh on Clear and on commit, and nothing in
   stCommit reads it: the entry still keeps text, bands and srcAsked(SRC_LOG),
   a kind and a seat per question and never its words. A Source AI row holds
   the line it said, so the thread can show it; a reply row holds offsets into
   ST_TEXT and the reply as sent, which is only how the thread notices the
   entry was edited in the box. tests/srcchat.js commits a conversation and
   checks the record holds nothing else.

   ONE QUESTION ON SCREEN, STILL. Only the newest Source AI row carries its
   words. Every earlier one is its ring on the thread, so a person reading
   back sees their own words in full and one live question, never a column of
   them to answer. And it never asks the same why twice: an ask about the seat
   it is already asking about updates that row in place, the way the panel's
   one question updates its count, rather than landing as a second ask.

   THE THREAD IS THE FIELD'S, AND ITS NUMBERS ARE ITS READING. Round LV kept
   the Field's canvas off this page, and this keeps to that: no canvas. The
   threads are the renditions' half of pulses() that rings.js already draws in
   markup, frFlow, on its numbers: a wire hangs by the tension of what it
   carries, the bow 1.28 less 0.62 of it, and carries a pulse seven long, a
   period from 96 slack to 48 taut and a speed from 16 to 84 pixels a second on
   the square root, running from the earlier turn to the newer, toward now.
   The tension is the rung the reading stood at on that turn, tenths of ten,
   and the colour its seat's. So as a story comes back to one place the wire
   it is written on tightens, quickens and takes that seat's colour, and a
   conversation that has found nothing hangs slack and runs slow and faint.
   Nothing on it is decoration. Reduced motion, quiet and rm keep the wires,
   which are the reading, and drop the pulses, which are motion.
   ============================================================ */
var SRC_CHAT=[], SRC_CPRESS=false, SRC_CDRAFT='';
/* WHAT SOURCE AI SAYS ON THIS TURN, as a row, from the move srcPaint already
   chose. The key is what makes two rows the same turn: an ask is the seat and
   the why, so its count updating is not a new question. Listening it says
   back what it heard, the person's own words and the place they land, in
   srcAsk's own wording, and asks nothing, srcTurn's listen; a question the
   person pressed for since their last reply stands instead. */
/* A previously voiced seat remains on the record, but does not become
   the subject of every later neutral turn. Only ordinary listening uses
   this guard; explicit questions, safety, history and current evidence
   keep their existing priority. */
function srcPeerLeaveEarlierSeat(heard,keys){
 if(!heard||!heard.top||!keys.length||(heard.seats||[]).some(function(seat){return seat.earlier>0;}))return false;
 var row=srcLatestUserTurn();
 if(!row||row.a<SRC_FROM||srcSafe(ST_TEXT)||srcHear(row.t,null).seats.length)return false;
 var L=srcLedgerNow(), seat=L.thread||heard.top.seat;
 return keys.some(function(k){return k==='say|'+seat||k.indexOf('ask|'+seat+'|')===0;});
}
/* the newest turn's stance, vetted against that turn alone, and whether the
   turn carries a seat's own words; srcChatCur reads it two ways below */
function srcPeerStanceNow(){
 var row=srcLatestUserTurn(); if(!row||row.a<SRC_FROM||srcSafe(ST_TEXT))return null;
 var line=srcPeerStance(row.t);
 if(!line||!srcVetSay(line,{text:row.t,ledger:evLedger(row.t,[],{})},null).ok)return null;
 var norm=function(v){return ' '+String(v||'').toLowerCase().replace(/’/g,"'").replace(/[^\p{L}\p{N}']+/gu,' ').trim()+' ';};
 var low=norm(row.t), has=function(w){var n=norm(w); return n.trim()&&low.indexOf(n)>=0;};
 return {line:line, any:function(ws){return (ws||[]).some(has);}, all:function(ws){return !!(ws||[]).length&&(ws||[]).every(has);}};}
function srcPeerStanceOverThread(){
 var s=srcPeerStanceNow(), L=srcLedgerNow(), c=L.thread&&L.claims[L.thread];
 /* 19 December: and when it carries only some of them, the stance is still
    what was just said; the mirror with every word stands only when the turn
    holds them all (THEIR CLAUSE, srcChatCur) */
 return s&&c&&!s.all(c.words)?s.line:'';}
/* the place the person said in answer to the body question: the newest turn,
   straight after an ask whose question was the body family's, carrying a
   place word of theirs. '' otherwise. */
function srcPlaceAnswer(keys){
 var prev=(keys||[])[(keys||[]).length-1]||'';
 if(prev.indexOf('ask|')!==0)return '';
 var base=prev.split('|').slice(3).join('|');
 if(qcFamilyOf(base)!=='body')return '';
 var last=(typeof srcLatestUserTurn==='function')?srcLatestUserTurn():null;
 var ps=srcPlaceSaid(last&&last.t||'');
 return ps.words.length?ps.words[0].w:'';}
function srcChatCur(turn,heard,q,ask){
 srcTimingMark('planning');
 var identity=srcIdentityPlan(turn);
 var top=heard&&heard.top, r={rg:top?top.rung:0, bd:turn.band||(top?top.band:null), mv:turn.move,iv:identity.version};
 if(turn.move==='open'){r.key='open|'+q; r.q=q; r.w='src'; return r;}
 /* NEVER THE SAME LINE TWICE RUNNING, 31 October. Since srcChatNote gives
    every turn its own new row, a reply that is the same as the last one
    would be said again word for word, which is the other half of what he
    heard as a script. So each move offers its lines in order and srcPick
    takes the first not yet said in this conversation, and failing that the
    first that is not the line just said, with SRC_HEARD always behind
    them. said is srcSaidBefore, the lines the person has replied under,
    which leaves out the row being repainted, so a repaint picks what the
    push picked. */
 var said=srcSaidBefore(), keys=srcChatKeysBefore(), lines, stanceLine='', ownLead='', placeNow='';
 var quiet=identity.quiet;
 var plan=srcJournalPlan(turn);
 srcJournalDraft(r,plan);
 var planned=srcJournalFallback(plan,turn,said);
 if(planned){r.key='say|dialogue';r.q=planned.line;r.w='src';return r;}
 var hl=srcHeardLines(quiet);
 if(turn.act==='listen_pause'){r.key='act|listen_pause'; lines=['Sure. I’ll just listen.'];}
 else if(turn.act==='listen_resume'){r.key='act|listen_resume'; lines=quiet?['I’ll keep listening.']:['Okay.'];}
 else if(turn.act==='decline_advice'){r.key='act|decline_advice'; lines=['Sure, no advice. I’ll just listen.'];}
 else if(turn.act==='decline_question'){r.key='act|decline_question'; lines=['No problem, skip it.'];}
 else if(turn.act==='ask'){
  var current=SRC_CHAT.filter(function(row){return row.w==='me';}).pop();
  r.key='act|ask'; lines=srcPeerDirectAsk(current&&current.t,quiet)||(quiet?SRC_QUIET_ACT.ask:SRC_ACT_SAY.ask);
  /* 19 December: never two questions running; after a reply that asked, the
     answer is said without its question */
  var askedLast=SRC_CHAT.filter(function(x){return x.w==='src'&&x!==r;}).pop();
  if(askedLast&&/\?/.test(askedLast.q||''))lines=lines.map(function(l){var m=l.replace(/\s+[^.?!]*\?$/,'');return m||l;});
 }
 else if(turn.act==='greet'){
  var greeting=srcLatestUserTurn();
  r.key='act|greet'; lines=srcPeerSocialGreeting(greeting&&greeting.t)||(quiet?SRC_QUIET_ACT.greet:SRC_ACT_SAY.greet);
 }
 else if(turn.act==='brief'){
  var brief=srcLatestUserTurn();
  r.key='act|brief'; lines=srcPeerUncertainBrief(brief&&brief.t)||(quiet?SRC_QUIET_ACT.brief:SRC_ACT_SAY.brief);
 }
 else if(turn.act==='clarify'&&quiet){r.key='act|clarify'; lines=['I’m listening without asking you to explain.','I’m following what you share, without questions.'];}
 else if(turn.act&&quiet){r.key='act|'+turn.act; lines=SRC_QUIET_ACT[turn.act]||SRC_QUIET_HEARD;}
 else if(turn.act==='clarify'){r.key='act|clarify'; lines=srcClarifyLines(turn,keys);}
 else if(turn.act){r.key='act|'+turn.act; lines=SRC_ACT_SAY[turn.act];
  /* 19 December: never two questions running; after a reply that asked, a
     line of the act's own that does not ask, when it has one */
  var lastSrc=SRC_CHAT.filter(function(x){return x.w==='src'&&x!==r;}).pop();
  if(lines&&lastSrc&&/\?/.test(lastSrc.q||'')){var flat=lines.filter(function(l){return !/\?/.test(l);});if(flat.length)lines=flat;}}
 /* an ask's key carries the family question since round SK: the lead's
    count still updates in place, and a new question after a reply is a new
    turn, never the earlier one rewritten under the person's answer */
 else if(turn.move==='ask'){r.key='ask|'+turn.seat+'|'+turn.why+'|'+((SRC_VET&&SRC_VET.cand&&SRC_VET.cand.base)||''); lines=[ask];
  /* the reading's question as the walk wrote it, kept on the row so a
     written reply can stand in front of it word for word (srcModelLead) */
  r.ask=ask;}
 /* AFTER "Cool." IT STILL ANSWERS, AND STILL ASKS NOTHING. Move on was a
    key that never changed, so every turn after it was the same row updated
    in place, and a person who moved on was met with silence for the rest
    of the entry (the diagnosis, transcripts 3 and 5). "Cool." is said once,
    for the turn or the press that moved on; every turn after it is
    listened to. Venting is the same: "I'm listening." once, then listened
    to. Neither ever asks, which is what both rulings say. */
 else if(turn.move==='pass'){
  if(keys.some(function(k){return /^pass/.test(k);})){r.key='pass|'; lines=[];} else {r.key='pass'; lines=[SRC_MOVEON];}}
 else if(turn.move==='vent'){
  if(keys.some(function(k){return /^vent/.test(k);})){r.key='vent|'; lines=[];} else {r.key='vent'; lines=[SRC_LISTENING];}}
 /* NOT WHEN THE TURN SAYS WHOSE IT IS, 4 December. "Public speaking
    terrifies me." and "Growing up my mom slapped me." were asked "What do
    you mean by that?" as if the feeling's owner were unclear, when the
    sentence ends on "me". A stance srcPeerStance recognises is the person's
    own by its grammar, so it is said back instead; "You feel useless when
    nobody calls." still has no owner and is still asked about. */
 else if(!top&&!srcPeerStanceNow()&&srcClarifyNow()){var cl=srcClarifyNow(); r.key='clar|'+cl; lines=[cl];}
 else if(turn.reflection){r.key='reflect'; lines=[turn.reflection];}
 else if(SRC_CPRESS&&!SRC_DNONE){r.key='q|'+q; lines=[q]; r.mv='asked';}
 /* THE ANSWER TO "WHERE", HEARD, 5 December. Source AI asked where it is
    felt (srcAskBuild, once the picture was built) and the person said a
    place: it says their place back, in their words, so the answer is seen
    to land. Only straight after that question, and only a place word they
    said (srcPlaceSaid), so point 3 and point 7 both pass on their letters. */
 else if((placeNow=srcPlaceAnswer(keys))){r.key='place|'+placeNow; lines=['You said “'+placeNow+'”.'];}
 /* LISTENING, IT SAYS BACK THE THREAD, round SK. Two changes, both his
    blueprint's. The seat is the ledger's thread, the one with the newest
    evidence, where it was srcHear's top: on the document's own section 40
    session the top held "want to disappear" three turns running after
    "guilty" arrived, and the chat said the same line three times. And the
    place is said only once the person confirmed the seat (EV_PLACEABLE),
    the seam package's "no unconfirmed ontology label", stricter than the
    4 October document's section 23, "only when evidence supports it". So
    it says the words and not the place, which is the Mirror. The chart
    still draws the lane. */
 /* a seat the person turned down is not said back to them either: with no
    other thread, Source AI listens, round SK */
 else if(top&&!srcLedgerNow().thread&&srcLedgerNow().claims[top.seat]&&
  ['rejected','corrected'].indexOf(srcLedgerNow().claims[top.seat].state)>=0){r.key='say|'; lines=[];}
 /* A fresh, vetted explicit contrast connects what the person intended
    with what they did. In ordinary listening it is more relevant than
    repeating an evidence-seat mirror. Keep the existing safety, quiet,
    explicit question, correction and reflection paths above it. */
 else if(turn.move==='listen'&&hl.sp.indexOf('contrast|')===0){r.key='say|'; lines=[hl.lines[0]];}
 else if(turn.move==='listen'&&!turn.history&&srcPeerLeaveEarlierSeat(heard,keys)){
  r.key='say|'; lines=[];
  var priorLedger=srcLedgerNow(), priorClaim=priorLedger.claims[priorLedger.thread||top.seat];
  hl=srcPeerDropEarlierWords(hl,((priorClaim&&priorClaim.words)||[]).concat(top.words||[]));
 }
 /* THE TURN'S OWN STANCE OVER AN OLDER THREAD, 4 December. Listening said
    back the ledger's thread, and the thread is the seat with the most
    evidence so far, so "I am afraid of heights" said straight after a turn
    about crying was answered "You said “cried” and “crying”. My guess is it
    sits around your heart.", the earlier turn's words, measured in
    tests/srcai-companion-stage0.js. When the newest turn states a stance
    (srcPeerStance) and carries none of the thread's own words, the stance is
    what was just said and is said back instead. When it does carry them,
    the mirror and its guess stand exactly as before. */
 else if(turn.move==='listen'&&top&&(stanceLine=srcPeerStanceOverThread()))
  {r.key='say|'; lines=[stanceLine];}
 else if(top){var L=srcLedgerNow(), c=(L.thread&&L.claims[L.thread])||top, w=srcQuote(c.words), ctx={text:srcConvText(), ledger:L};
  /* SAID AS FACT ONCE THE PERSON SAID IT FITS, SAID AS A GUESS BEFORE, 17
     November. It used to drop the place outright until a yes, which is why
     listening read as a tape recorder: their word back and nothing else. Now
     it thinks out loud, and the same ten checks decide whether the guess may
     be said at all (point 7, EV_GUESSABLE). It still asks nothing: listening
     is the move that never asks, and the question "Does that fit?" sits on
     the verdict row, beside the three ways to answer it (srcVerdictHtml). */
  /* AND SINCE 5 DECEMBER IT DOES NOT GUESS AT ALL. The owner: "The Source
     AI doesn't need to guess the person's body location. It needs to ask
     them." The place is said only once the person's own words put it there
     (c.placed, srcPlaceSaid), and before that the reply is their words
     back and nothing about where; the asking is srcAskBuild's, once the
     picture is built. */
  var fact=!!c.placed;
  /* THEIR CLAUSE, NOT ONLY THEIR WORD, 4 December. When the newest turn
     carries every one of the thread's words inside a stance srcPeerStance
     recognises, the mirror is that clause said back, "You’re afraid of
     heights.", where it was the word alone, "You said “afraid”.". The
     weight registered and the guess at the place follow it exactly as
     before, through the same checks; any other turn keeps the word. */
  var own=srcPeerStanceNow(); own=own&&own.all(c.words)?own.line:''; ownLead=own;
  /* NEVER THE TAPE RECORDER, 21 December, the owner's order "start warm
     and friendly" (TALKFIX step 1.3). With no clause of his to say back, the
     lead was srcMirror's 'You said “sad”.', a log line that asks nothing and
     is what he heard whenever the written reply was late, held or refused.
     It is a warm line from SRC_WARM_ASK now, or from SRC_WARM_HEARD where a
     question does not belong (he asked to vent or pass, a place is about to
     be said, or he already told a long story and "What happened?" would be
     asking for it again). srcMirror is kept for the count line below. */
  var lead=own||(w?srcWarmLead(said,quiet||fact):'');
  var line=((lead?lead+' ':'')+(fact?'It lands '+srcPlace(c.band)+'.':'')).trim();
  if(!srcVetSay(line,ctx,c.seat).ok)line=lead;
  /* the same word said again is said back with how often, and only when
     that count is the ledger's own and the line passes the same checks */
  /* ONCE IN A CONVERSATION, 19 December: "You said “afraid” 5 times" climbed
     every turn to 17 in a long conversation, the hammering the threads
     ruling forbids. Said in one row at most; the rows already in the
     conversation are read, so a repaint of that row keeps it. */
  var counted=SRC_CHAT.some(function(x){return x!==r&&x.w==='src'&&/You said [^.]* (?:twice|three times|\d+ times)\./.test(x.q||'');});
  var more=(!counted&&w&&(c.words||[]).length===1&&(+c.mentions||0)>1)?'You said '+w+' '+srcTimes(c.mentions)+'.':'';
  r.key='say|'+c.seat; lines=[line].concat(more&&srcVetSay(more,ctx,c.seat).ok?[more]:[]);}
 else{r.key='say|'; lines=[];}
 /* WHAT STANDS BEHIND EVERY LIST IS SRC_HEARD AND, FIRST, A WORD OF THE
    PERSON'S OWN WHEN THE ENGINE HOLDS ONE, 18 November: see srcHeardLines.
    "I can't place this one yet" was the whole answer to a turn with no seat
    and "I'm listening" the answer to the next; now the answer is about what
    was said when it can be, and otherwise one of seven that are tried in
    turn. */
 /* A direct conversational act must still receive a relevant answer
    after its wording pool is exhausted. Reuse appropriate language
    rather than selecting an unused but unrelated acknowledgement. */
 var replies=lines||[];
 var sore=turn.act||/\bIt lands /.test(replies.join(' '))?'':srcSoreLead(said,quiet);
 if(sore){replies=[sore]; hl=Object.assign({},hl,{lines:[],sp:''}); stanceLine=''; ownLead='';}
 if(quiet&&!turn.act&&!replies.some(Boolean)){
  var currentLine=srcPeerQuietCurrent();
  if(currentLine&&said.indexOf(currentLine)<0)replies=[currentLine];
 }
 /* THE PICK IS FROM LINES THAT PASS, Stage 5. Every line the composers
    offered is read through the one check (srcLineOk) before srcPick chooses,
    so a line that fails is passed over for the next one in the composer's
    own order, never swapped for filler. When none passes, r.q is empty and
    Source AI says nothing, which is section 23's Space. */
 var talk=srcTalkCtx();
 var pool=srcLineKeep(turn.act&&replies.some(Boolean)?replies:replies.concat(hl.lines),talk);
 r.q=srcPick(pool,said);
 var usedPrior=(heard&&heard.seats||[]).some(function(seat){return seat.earlier>0;});
 if(r.q&&(turn.history||usedPrior)&&srcHistoryAllowed(SRC_HISTORY_GRANT)){
  r.historyGrant=SRC_HISTORY_GRANT;
  r.withoutHistory=usedPrior&&!turn.reflection?SRC_LISTENING:r.q;
  /* A PICK THAT ENDS ON A QUESTION TAKES THE HISTORY SENTENCE BEFORE ITS QUESTION, 21 December. Rule 1 of the
     check is "one question, and it ends the line", so "Oof. What’s going on? You confirmed this in an earlier
     entry, too." was never said: since the warm leads (SRC_WARM_ASK, 20 December) most turns that carry a
     feeling pick a question, the joined line failed the check, and the person's own earlier entry was dropped
     from the reply every time. The sentence goes in ahead of the question instead, so the question still ends. */
  if(turn.history){r.q=srcHistoryJoin(r.q,turn.history); r.hs=turn.history;}
 }
 /* the history sentence is joined after the pick, so the joined line is
    read again, and when it fails the line said is the picked one alone */
 if(r.q&&!srcLineOk(r.q,talk))r.q=srcPick(pool,said);
 if(hl.sp&&hl.lines[0]===r.q)r.sp=hl.sp;
 else if(stanceLine&&r.q===stanceLine)r.sp='whole|'+stanceLine.toLowerCase();
 /* THE CLAUSE LEADS, SO THE REPLY IS THE CLAUSE'S, 5 December. A turn whose
    stance srcPeerStance reads and whose seat the mirror holds is said back
    as that clause, then the weight (THEIR CLAUSE, above), and since the same
    day no place unless the person put it there. The row was keyed and
    tagged as the bare seat mirror all the same, so the stage 0 check
    counted "You get really nervous on stage. ..." as the generic mirror. It
    is the composer's sentence, so it carries the composer's tag, and a
    later turn that would say the same clause again is not given it twice
    (srcHeardLines reads the tag). The key stays the seat's, so the ledger
    and the body question read it exactly as before. */
 else if(ownLead&&r.q&&r.q.indexOf(ownLead)===0)r.sp='whole|'+ownLead.toLowerCase();
 r.q=srcGoodIn(r.q,turn,said,talk);
 r.q=srcCuriousIn(r.q,turn,said,talk,r,quiet);
 if(srcJournalActive(plan,turn)&&!srcJournalReplyAllowed(r.q,plan))r.q='';
 r.w='src'; return r;}
/* THE GOOD LINE, SAID RARELY, Stage 5's better angel duty (srcGoodLine,
   engine/qcheck.js, says what it is and why it is the person's own sentence
   turned round and nothing more). Said at most once in a conversation: the
   rows the person already replied under are read, so a repaint of this row
   keeps it and the next row does not say it again. Never on a question,
   never while they vent or after Move on, never after a no, never under the
   safety door, never on a talk act (hello, can you hear me), and only when
   the joined reply still passes the one check and fits in the reply's
   length. */
var SRC_GOOD_SAID={};
/* A CURIOUS QUESTION, NOW AND THEN, 19 December. Thirteen of twenty four
   replies in srcchat's conversation were the person's words said back with
   nothing added. The owner's rulings of that day: natural but guided, a
   light touch, never hammering, and the person keeps control. So a plain
   say-back may carry one short question from this list, at most once every
   two replies since 20 December (below), never after a reply that asked, never twice the same in a
   conversation, never on a talk act, a vent, Move on, a safety turn or with
   questions off, and never again once the person has pulled away (a no, a
   pass, "I don't know", a short shrug, srcLineDeclined). Every joined line
   goes through the one check (srcLineOk, srcVetLine) and is dropped if it
   fails. No why, no feeling named, no claim. Fixed words, so the voice
   server may speak them (srcVoiceFixed). */
/* THE DEVICE'S OWN WARM LEAD, 21 December (TALKFIX step 1.3). A short fixed
   set, each one a few plain words a friend says first and, in the first
   list, one open question about what he just said. No feeling is named, so
   none can be one he did not name, and every line passes the one check as it
   stands (tests/srcline.js holds both lists). They go round the lines least
   recently said, so two turns running never get the same one, and they are
   fixed words, so the voice keeps them on the device (srcVoiceFixed). */
/* "That sounds hard." LEFT BOTH LISTS, 22 December: it is the stock opener the
   prompt bans and srcStockCut removes from a model's reply, and it was the
   line a turn over the length cap fell back to, so a long story got the one
   sentence the rest of the page is built to avoid. Three plain lines took its
   place in each list, none of them a stock opener. */
/* NEITHER WARM POOL SAYS THE SPACE'S WORDS, 22 December. SRC_SPACE is "I’m here." and srcAskStepsAside reads an ask as
   already said when any said line contains it, so a warm "I’m here." or "I’m here. What happened?" made the Space never
   come once the questions ran out (and srcCuriousIn read it as the Space too). Measured: forty turns about one seat
   after a warm "I’m here." never said the Space. */
/* SHORTER AND NO STOCK SOUND, 25 December (review25, Move 3): "Ugh.", "Oof.", "Wow." and "That's a lot." are gone. */
var SRC_WARM_ASK=['What happened?','I’m with you. What happened next?','What did you need then?','I’m right here. What happened?'];
var SRC_WARM_HEARD=['I’m with you.','I’m right here.','I’m listening.'];
/* A LOSS, A HURT OR A VERDICT WITH NO REPLY FROM THE SERVER, 25 December. "My dad
   died in March." was answered "Ugh." while "I'm sorry. What was he like?" stood
   ready in engine/cqguide.js for a held reply only. It is said here too, then
   lucLine's. Where no question belongs, only the part before the question. */
function srcAskedLast(){
 var lastMe=SRC_CHAT.indexOf(srcLatestUserTurn());
 for(var i=(lastMe<0?SRC_CHAT.length:lastMe)-1;i>=0;i--)if(SRC_CHAT[i].w==='src')return /\?/.test(SRC_CHAT[i].q||'');
 return false;}
function srcSoreLead(said,noAsk){
 var u=srcLatestUserTurn(); if(!u||u.mis||!cqgSore(u.t)||stSafe())return '';
 var prev=srcCqLast(), gc=srcGuideCtx(u,prev), ctx=srcTalkCtx({kind:'friend'}), mum=noAsk||gc.quiet||srcAskedLast()||srcLineDeclined(ctx);
 var ls=cqgLine(u.t,gc).concat(lucLine({text:u.t,prev:prev,turns:srcMine(u),said:said||[],quiet:mum}));
 return ls.map(function(l){return mum&&/\?/.test(l)?l.replace(/[^.!?]*\?.*$/,'').trim():l;}).filter(function(l){return l&&(said||[]).indexOf(l)<0&&srcLineOk(l,ctx);})[0]||'';}
function srcWarmLead(said,noAsk){
 var u=srcLatestUserTurn(), long=!!u&&String(u.t||'').split(/\s+/).filter(Boolean).length>8;
 /* never two questions running, 22 December: a warm lead that asks gives way to one that does not when the reply
    before the person's latest turn asked (a model question or the device's own) */
 if(srcAskedLast())noAsk=true;
 var pool=srcLineKeep(noAsk||long?SRC_WARM_HEARD:SRC_WARM_ASK,srcTalkCtx());
 return pool.length?srcPick(pool,said||[]):'';}
var SRC_CURIOUS_PAST=['What happened then?','What did you do next?','What happened right before that?'];
var SRC_CURIOUS_NOW=['When did that start?','When was the last time?','What’s that like day to day?'];
var SRC_CURIOUS=SRC_CURIOUS_PAST.concat(SRC_CURIOUS_NOW);
var SRC_PULL_RX=/^(?:no|nah|nope|not really|i don'?t know|idk|dunno|whatever|never mind|nevermind|forget it|drop it|skip it|move on|let'?s move on|i'?d rather not|i don'?t want to talk about it)\b/i;
function srcCuriousIn(q,turn,said,talk,row,quiet){
 if(!q||/\?/.test(q)||turn.act||turn.move==='vent'||turn.move==='pass'||turn.move==='safe'||turn.move==='ask')return q;
 if(SRC_PASSED||SRC_VENT||SRC_LISTEN_PAUSE||stSafe()||quiet)return q;
 if(!/^(?:You(?:’re|’ve| are| were| have| had)?|Your|I hear you: “)/.test(q))return q;
 /* a line the discourse composer built (a correction, a transition, a task
    carried across turns) already adds something: it is not a bare say-back */
 if(row&&/^contrast\|/.test(row.sp||''))return q;
 if(srcLineDeclined(talk))return q;
 var me=SRC_CHAT.filter(function(x){return x.w==='me';});
 if(me.some(function(x){return SRC_PULL_RX.test(String(x.t||'').replace(/’/g,"'").trim());}))return q;
 /* only the rows before the person's latest turn: this turn's reply is
    composed more than once (a repaint), and its own earlier draft must not
    read as a question already asked */
 var lastMe=-1; SRC_CHAT.forEach(function(x,i){if(x.w==='me')lastMe=i;});
 var prev=SRC_CHAT.filter(function(x,i){return x.w==='src'&&x!==row&&i<lastMe;});
 /* ONE TURN IN TWO, 20 December, where it was one in three and never
    within two replies of a question: on the frozen cohort three replies of
    fifty one asked anything, and the owner's complaint is a CQ that only
    says him back to himself. Still never straight after a reply that asked,
    still once each in a conversation, still from this fixed list only, and
    still dropped the moment he pulls away. */
 if(prev.slice(-1).some(function(x){return /\?/.test(x.q||'');}))return q;
 /* once the Space has been said every turn after it is listened to */
 /* the Space is the ask move's own line: the warm "I’m here." (SRC_WARM_HEARD, a say row) is the same words and must not read as it */
 if(prev.some(function(x){return x.q===SRC_SPACE&&/^ask\|/.test(x.key||'');}))return q;
 var asked=prev.filter(function(x){return SRC_CURIOUS.some(function(c){return (x.q||'').indexOf(c)>=0;});}).length;
 if(me.length<2*(asked+1))return q;
 /* a no said back is left as it is; the question fits the tense of what was said */
 if(/\b(?:not|never|no longer|don’t|doesn’t|didn’t|won’t|can’t|isn’t|wasn’t)\b/i.test(q))return q;
 var past=/\b(?:was|were|did|had|went|got|told|said|\w{2,}ed)\b/i.test(q);
 var pool=(past?SRC_CURIOUS_PAST:SRC_CURIOUS_NOW).filter(function(c){return !prev.some(function(x){return (x.q||'').indexOf(c)>=0;});});
 if(!pool.length)return q;
 var both=q+' '+pool[me.length%pool.length];
 if(both.split(/\s+/).length>QC_WORDS||!srcLineOk(both,talk))return q;
 return both;}
function srcGoodIn(q,turn,said,talk){
 if(!q||/\?\s*$/.test(q)||turn.act||turn.move==='vent'||turn.move==='pass'||turn.move==='safe'||SRC_PASSED||stSafe())return q;
 if((said||[]).some(function(x){return Object.keys(SRC_GOOD_SAID).some(function(g){return String(x).indexOf(g)>=0;});}))return q;
 if(srcLineDeclined(talk))return q;
 var row=srcLatestUserTurn(), g=row?srcGoodLine(row.t,{ledger:talk.ledger, last:row.t}):'';
 if(!g||q.indexOf(g)>=0)return q;
 var both=q+' '+g;
 if(both.split(/\s+/).length>QC_WORDS||!srcLineOk(both,talk))return q;
 SRC_GOOD_SAID[g]=1;
 return both;}
/* "YOU ARE CARRYING THAT." IS GONE, 19 December. srcAckIn put it after the
   person's own words in the first row about a seat (29 November, a team's
   pick). The owner's ruling of 19 December replaced it: what a friend
   notices is never told to them as a claim about them, only as a better
   question or their own words said back. */
/* WHOSE FEELING IT IS, ASKED, 29 November, TASKS.md SK2's second half. With
   no seat of the writer's own in the conversation and a feeling word whose
   owner the sniffer holds unclear, Source AI asks the family's own
   clarification line about the person's stretch (srcClarify, engine/
   qcheck.js). Point 10 refuses it once it was asked, so it is asked once in
   an entry and the rows after it fall through to listening. */
function srcClarifyNow(){
 var r=srcClarify({text:srcConvText(), ledger:srcLedgerNow(), asked:srcSaidBefore(), passed:SRC_PASSED});
 return r&&r.ok?r.q:'';}
/* "WHAT DO YOU MEAN", ANSWERED, 13 November, TASKS.md SK2. What it restates
   is the line the person just replied under, the last of keys
   (srcChatKeysBefore), and there are three cases.

     a question, or their own words said back   the package's soft restate,
        SRC_RESTATE, through all ten points about the thread (srcRestate,
        engine/qcheck.js). Reproduced before this: "What did you do?",
        then "What do you mean?", then a different family question, "What
        happens next?", a second question where the package says restate.
     the opener, a status line, or an act        nothing of theirs has been
        said back yet, so "what part keeps coming back" would have no part
        to point at. It says what Source AI does, SRC_ACT_SAY's ask lines,
        which is what "what do you mean" means there.
     after Move on, or while venting            the same lines, none of
        which is a question, because neither ruling ever asks.

   The ask lines also stand behind the restate, so a second "what do you
   mean" in a row is not given the same question twice (srcPick, and point
   10 of the check refuses the repeat anyway). Nothing here is logged as an
   ask: a restate is the same question again, softer, not a new one. */
function srcClarifyLines(turn,keys){
 var last=keys.length?keys[keys.length-1]:'', said=/^(ask|q)\|/.test(last)||/^say\|./.test(last);
 if(turn.move==='vent'||turn.move==='pass'||!said)return SRC_ACT_SAY.ask;
 var L=srcLedgerNow(), r=srcRestate({text:srcConvText(), ledger:L, asked:srcSaidBefore(), passed:SRC_PASSED},L.thread);
 return (r.ok?[r.q]:[]).concat(SRC_ACT_SAY.ask);}
function srcPick(lines,said){
 var prev=said.length?said[said.length-1]:null, i;
 for(i=0;i<lines.length;i++)if(lines[i]&&said.indexOf(lines[i])<0)return lines[i];
 for(i=0;i<lines.length;i++)if(lines[i]&&lines[i]!==prev)return lines[i];
 return lines[0]||'';}
/* the keys of the Source AI rows the person has replied under, srcSaidBefore's
   rule read for keys. "Cool." and "I'm listening." are said once in the whole
   conversation, so it is any of them and not only the last: a turn that is
   only talk after Move on is answered as talk, and the turn after that must
   not say "Cool." and its note again. */
function srcChatKeysBefore(){
 var out=[], pend=null;
 SRC_CHAT.forEach(function(r){if(r.w==='src'){pend=r.key||''; return;} if(pend!==null){out.push(pend); pend=null;}});
 return out;}
/* THE NEWEST TURN, IF IT IS ONLY TALK: srcAct's act, or shift for a change
   of subject, and only when the turn carries no seat of its own. A turn
   that is about the conversation in srcIntent's other three senses already
   has its own answer (Move on, venting, a no), so it is never an act.
   CLARIFY IS ONE, 13 November, SK2: "what do you mean" sets nothing on
   landing and needs only its line, srcClarifyLines. A turn that asks it
   and also says a feeling, "what do you mean, I am furious", is about
   being furious, by the same no-seat rule as every act. */
function srcActNow(){
 var row=srcLatestUserTurn(), t=row&&row.t;
 if(!t)return null;
 var it=srcIntent(t);
 if(it&&/^(?:listen_pause|listen_resume|decline_advice|decline_question)$/.test(it.intent))return row.scope===it.intent?it.intent:null;
 /* A NO IS ANSWERED NOW, 18 November: the verdict was recorded and the reply
    was "Go on, I'm following you", as if nothing had been said. It is an act
    when it carries no seat of its own, like a change of subject. */
 if(it&&it.intent!=='shift'&&it.intent!=='clarify'&&it.intent!=='reject')return null;
 if(srcHear(t,null).seats.length)return null;
 if(it)return it.intent;
 var a=srcAct(t); return a?a.act:null;}
/* THE REPLIES STILL MATCH THE ENTRY. Text added in the box, or by Record,
   since the last row is the person's next turn. Text changed inside an
   earlier turn means the rows no longer say what the entry says, so the
   thread starts again from the entry as one turn rather than show a
   conversation that is not the one on the record. */
function srcChatSync(){
 var t=ST_TEXT, end=0, okk=SRC_CHAT.every(function(r){
  if(r.w!=='me')return true; end=r.b; return t.slice(r.a,r.b)===r.t;});
 /* the subject's start was an offset into the entry the rows described */
 if(!okk){SRC_CHAT=[]; end=0; SRC_FROM=0;}
 var tail=t.slice(end), lead=tail.length-tail.replace(/^\s+/,'').length, v=tail.trim();
 if(v)SRC_CHAT.push({w:'me', a:end+lead, b:end+lead+v.length, t:v});}
/* A NEW TURN IS NOTED, OR THE LAST ONE IS UPDATED. Same key, the same turn
   with its words refreshed. Nothing written since a question the person
   pressed for, or since a line said back, and the new one takes its place:
   pressing for another question is asking for that one instead. Otherwise it
   is a new turn, and the one before it folds to its ring.

   A PERSON WHO HAS SPOKEN GETS A NEW TURN, ALWAYS, 31 October. The same key
   rule above ran first whatever had happened since, so a reply with the
   key of the last bubble updated that bubble in place and added nothing.
   Every turn with no seat in it is key say|, every vented turn vent, every
   turn after Move on pass, so his second "can you hear me" drew nothing on
   screen and nothing in the ear (reviews/source-ai-conversation-diagnosis-
   2026-10-31.md, transcript 1). The rule is from 3 October, when the chat
   was a ring whose one live row was the only one with words, and updating
   it was right; the thread became a text window that prints every turn on
   29 October and this was not revisited. Updating in place is for a
   repaint with no new turn from the person, which is all it was ever for.

   Returns true when it added a row Source AI has not said yet, which is
   what srcPaint speaks. The opener is not one: Talk greets on its own. */
function srcChatNote(cur){
 var li=-1, after=false;
 SRC_CHAT.forEach(function(r,i){if(r.w==='src'){li=i; after=false;} else if(li>=0)after=true;});
 var L=li>=0?SRC_CHAT[li]:null;
 if(after){SRC_CHAT.push(cur);srcJournalRemember(cur);return true;}
 // Rendering is not a new turn: keep the accepted or pending autonomous row.
 if(L&&L.mStartup&&!SRC_CPRESS&&!/^(?:pass|vent|act\|(?:listen_pause|decline_advice|decline_question))/.test(cur.key||''))return false;
 /* her pending or landed reply is kept the same way. Without this a repaint on words added to the turn drew the
    walk's own line over the row still waiting for her, and her reply was dropped */
 if(L&&(L.mRecovery||L.mFriend)&&!SRC_CPRESS&&!/^(?:pass|vent|act\|listen_pause)/.test(cur.key||''))return false;
 if(L&&L.key===cur.key){srcModelCarry(L,cur); SRC_CHAT[li]=cur; return false;}
 /* Move on and venting are a press, not a repaint, 4 December. Once ask
    mode gave way (srcAskStepsAside) a said back line was often the last row
    when Move on was pressed, and this took "Cool." as its repaint: the line
    the person heard vanished from the thread, "Cool." was never spoken, and
    their next "Afraid, afraid, afraid." was dropped by srcEcho as an echo
    of the said back line still standing as the last thing spoken. */
 if(L&&/^(open|q|say)\|/.test(L.key)&&!/^(pass|vent)/.test(cur.key)){SRC_CHAT[li]=cur; return false;}
 SRC_CHAT.push(cur);
 if(!/^open\|/.test(cur.key))srcJournalRemember(cur);
 return !/^open\|/.test(cur.key);}
/* ============================================================
   SOURCE AI'S WORDS, WRITTEN BY A LANGUAGE MODEL. Stage 7 of the Source AI
   Companion plan, his yes of 4 December (DECISIONS.md, "OVERRIDDEN, 4
   December"). engine/srcmodel.js is the pure half and says which turns may
   leave and how the name comes out; ui/auth.js (authTalk) is the request;
   this is the page: the one sentence, the stored yes or no, the turn sent,
   and the reply landed or the offline line kept.

   HOW A TURN GOES. srcChatCur composes the offline line exactly as before,
   every time, so there is always a line to fall back to. When the turn may
   leave (srcModelEligible), the new row is marked pending and its line is
   neither printed nor spoken; the turn, with the name taken out, goes to the
   server; and what comes back is read by srcLineOk, the Stage 5 door every
   marked line goes through. A reply that passes becomes the row's line and
   is printed and spoken. Anything else, a refusal, a cap, a timeout, a line
   the check holds, a person who has already said the next thing, and the
   offline line is printed and spoken instead, and status() says why, once a
   page for each reason, so the change in how replies read is never silent.

   A REPAINT IS NOT A NEW TURN. srcPaint recomposes the row on every paint
   and srcChatNote swaps the new row in for the old one under the same key,
   which would put the offline line back over a landed reply on the next key
   press. srcModelCarry moves the reply and the pending mark onto the row
   that replaces it, and only under the same key: a press that changes the
   key (Move on, a new question) is a new row with nothing to carry.

   THE YES OR NO IS THE DEVICE'S, NEVER THE RECORD'S (devSet, engine/
   schema.js), for the reason engine/srcmodel.js gives: a record travels on
   Export, and a yes written onto it would arrive somewhere nobody said yes.
   The record's own ui.model is a different and retired promise (ui/
   account.js, WP2a-4) and is not read: a record that still holds true from
   it was never shown this sentence. Never a default yes: nothing is sent
   until the person presses the yes, and the sentence is shown only once the
   server says replies are on and who writes them.

   ASKING THE SERVER WHETHER IT IS ON IS ITSELF A REQUEST, so it is made
   once a page, only after the person has said something, never after a no,
   and never from a copy opened off disk (srcVoiceWhyNot, the voice's own
   rule, since the server refuses that origin for both). It carries nothing.
   ============================================================ */
var SRC_MODEL={on:null, by:'', state:'unknown', asking:false, n:0, told:{}, page:null,
 generation:0, probe:null, pending:null, failures:0, retryAt:0, probeAt:0, v2ready:false, recoveryReady:false, briefReady:false, briefGroups:false, wantsReady:false, catchReady:false, hearReady:false, storiesReady:false, storiesFor:'',
 reasons:{},routes:{},quiet:[]};
/* Local timing samples contain no words, audio, device code or account id.
   Recognition supplies a final event, not the physical speech endpoint. */
/* how long the person's last spoken turn ran, first speech to last, in ms,
   for the nod's long-turn rule (ui/srcnod.js). SRC_SPEECH_AT is cleared when
   the turn lands. */
var SRC_SPEECH_AT=0, SRC_SPEECH_MS=0;
var SRC_TIMING={active:null,samples:[],recognition:[],n:0};
var ST_REC_TIMING=null;
/* Browser recognition events are service proxies, not physical microphone or
   speech endpoints. Keep only bounded numeric observations on this device. */
function srcRecognitionRequest(rec){ST_REC_TIMING={rec:rec,at:performance.now(),seen:{}};}
function srcRecognitionEvent(rec,event){
 var t=ST_REC_TIMING,now=performance.now();
 if(!t||t.rec!==rec||rec!==ST_REC||!ST_WANT_LISTEN||ST_HUSH||
    ['recognitionStart','audioCaptureStart'].indexOf(event)<0||t.seen[event]||!srcTimingValid(now-t.at))return;
 t.seen[event]=true;SRC_TIMING.recognition.push({event:event,ms:now-t.at});
 if(SRC_TIMING.recognition.length>80)SRC_TIMING.recognition.shift();
}
var SRC_TIMING_MARKS=["speechEndEvent","finalEvent","transcriptFinal","planning","modelDispatch","modelResult","approvedText","firstAudio","audioEnd","listeningReady","interrupted","interruptStop","superseded","ackAudio","responseHeaders","lineChecked","textShown","lastWord","ttsRequest","firstSound","voiceReady","voiceFreed"];
var SRC_TIMING_WORK=["parseMs","refreshMs","draftMs","uniMs","faceMs"];
/* WHICH DOOR AND WHICH START, R04 P0-02. The baseline asks for typed and
   spoken, warm and cold, and every sample this ring held was spoken: the one
   srcTimingStart call sat in ST_REC.onresult, so a typed turn (the keyboard
   box closing, stType) filed nothing at all. Measured on the page before
   this: a typed turn with its reply on screen left SRC_TIMING.samples at 0.
   Both tags are the number 1 or absent, so a filed sample is still numbers
   and nothing else. cold is the first turn this page has started, the one
   that pays the capability probe and the first voice connection. */
var SRC_TIMING_TAGS=["typed","cold","voiceStream","voiceBuffered","voiceKept","voiceDevice","early"];
function srcTimingValid(v){return typeof v==='number'&&Number.isFinite(v)&&v>=0;}
function srcTimingMark(name,sample){
 var a=SRC_TIMING.active;
 if(!a||(arguments.length>1&&a!==sample)||SRC_TIMING_MARKS.indexOf(name)<0)return;
 var now=performance.now();
 if(!srcTimingValid(now))return;
 if(!Object.prototype.hasOwnProperty.call(a,name))a[name]=now;
 /* A typed turn is never spoken (srcPaint and srcModelLand both speak only
    while !STV.typed and ST_WANT_LISTEN, and stType clears ST_WANT_LISTEN on
    the way in), so it never reaches listeningReady. Its approved text is the
    end of its turn. Left open it sat until the next turn started and was
    filed as superseded, which would have counted every finished typed turn
    as one the person cut off. */
 if(name==='listeningReady'||name==='superseded'||name==='approvedText'&&a.typed){
  var clean={};
  SRC_TIMING_MARKS.concat(SRC_TIMING_WORK,SRC_TIMING_TAGS).forEach(function(k){if(srcTimingValid(a[k]))clean[k]=a[k];});
  SRC_TIMING.samples.push(clean);
  if(typeof talkTimingFiled==='function')talkTimingFiled(clean);
  if(typeof talkLog==='function')talkLog('time',{s:clean});
  if(SRC_TIMING.samples.length>40)SRC_TIMING.samples.shift();
  SRC_TIMING.active=null;
 }
}
/* THE HONEST START, 22 December (CQ review, step 1). The panel started its
   clock at the browser's speech end or final, which the recogniser raises only
   after its own silence wait (650 ms here, 1,350 when the sentence is left
   open), so the number he felt ran that long past the number it printed.
   ST_LAST_WORD_AT is the last time an interim result CHANGED his words, kept
   as lastWord on the turn; the wait for the end of the sentence is then a
   stage of its own and not a hole before the first stamp. */
var ST_LAST_WORD_AT=0;
function srcTimingSet(name,value,sample){
 var a=SRC_TIMING.active;
 if(!a||a!==sample||SRC_TIMING_MARKS.indexOf(name)<0||!srcTimingValid(value))return;
 if(!Object.prototype.hasOwnProperty.call(a,name))a[name]=value;}
function srcTimingStart(speechEndEvent){
 if(SRC_TIMING.active)srcTimingMark('superseded');
 var now=performance.now(), lastWord=ST_LAST_WORD_AT; ST_LAST_WORD_AT=0;
 SRC_TIMING.active=srcTimingValid(now)?{finalEvent:now}:null;
 if(SRC_TIMING.active&&srcTimingValid(lastWord)&&lastWord>0&&lastWord<=now)SRC_TIMING.active.lastWord=lastWord;
 if(SRC_TIMING.active&&!SRC_TIMING.n++)SRC_TIMING.active.cold=1;
 if(SRC_TIMING.active&&srcTimingValid(speechEndEvent)&&speechEndEvent<=now)SRC_TIMING.active.speechEndEvent=speechEndEvent;
 return SRC_TIMING.active;
}
function srcTimingWork(name,fn){
 var sample=SRC_TIMING.active;
 if(!sample||SRC_TIMING_WORK.indexOf(name)<0)return fn();
 var t=performance.now();
 try{return fn();}finally{
  var end=performance.now();
  if(SRC_TIMING.active===sample&&srcTimingValid(t)&&srcTimingValid(end)&&end>=t){
   var total=(srcTimingValid(sample[name])?sample[name]:0)+end-t;
   if(srcTimingValid(total))sample[name]=total;
  }
 }
}
function srcTimingDistribution(values){
 var xs=values.filter(srcTimingValid).map(function(v){return Math.round(v);}).sort(function(a,b){return a-b;});
 return {samples:xs.length,p50:xs.length?xs[Math.ceil(xs.length*.5)-1]:null,p95:xs.length?xs[Math.ceil(xs.length*.95)-1]:null};
}
function srcTimingDelta(samples,from,to){
 return srcTimingDistribution(samples.filter(function(x){
  return x&&srcTimingValid(x[from])&&srcTimingValid(x[to])&&x[to]>=x[from];
 }).map(function(x){return x[to]-x[from];}));
}
/* only narrows the ring to one cohort (a typed cold turn, say) so every stage
   below is read per cohort without a second summary to keep in step */
function srcTimingSummary(only){
 var samples=only?SRC_TIMING.samples.filter(only):SRC_TIMING.samples;
 var result=srcTimingDelta(samples,'finalEvent','firstAudio');
 result.proxy='recognition final event to first audio, not end of speech';
 result.totalSamples=samples.length;
 // a turn filed with no approved line: cut off, held, or never answered
 result.noApprovedText=samples.filter(function(x){return x&&!srcTimingValid(x.approvedText);}).length;
 result.interrupted=samples.filter(function(x){return x&&srcTimingValid(x.interrupted);}).length;
 result.superseded=samples.filter(function(x){return x&&srcTimingValid(x.superseded);}).length;
 // Distinguish recorded playback from pending cancellation. Neither a
 // browser playing event nor the synchronous stop mark proves acoustic
 // output. Incomplete and misordered observations remain visible.
 var cuts=samples.filter(function(x){return x&&srcTimingValid(x.interrupted);});
 var playingCuts=cuts.filter(function(x){return srcTimingValid(x.firstAudio)&&x.firstAudio<=x.interrupted&&
  (!srcTimingValid(x.audioEnd)||x.audioEnd>x.interrupted);});
 var unobservedCuts=cuts.filter(function(x){return !srcTimingValid(x.firstAudio);});
 var stoppedCuts=playingCuts.filter(function(x){return srcTimingValid(x.interruptStop)&&x.interruptStop>=x.interrupted;});
 result.interruptionEvidence={
  observedPlayback:playingCuts.length,
  noPlaybackMark:unobservedCuts.length,
  inconsistentPlayback:cuts.length-playingCuts.length-unobservedCuts.length,
  validStopMarks:stoppedCuts.length,
  missingOrInvalidStop:playingCuts.length-stoppedCuts.length,
  stopLatency:srcTimingDelta(stoppedCuts,'interrupted','interruptStop'),
  proxy:'browser playback event to recorded stop action; not physical acoustic silence'
 };

 result.speechEndProxy='browser speechend event, not physical speech end';
 result.stages={
  speechEndEventToFinal:srcTimingDelta(samples,'speechEndEvent','finalEvent'),
  speechEndEventToFirstAudio:srcTimingDelta(samples,'speechEndEvent','firstAudio'),
  finalToLocalPlanning:srcTimingDelta(samples,'finalEvent','planning'),
  localPlanningToModelDispatch:srcTimingDelta(samples,'planning','modelDispatch'),
  modelDispatchToResult:srcTimingDelta(samples,'modelDispatch','modelResult'),
  finalToApprovedText:srcTimingDelta(samples,'finalEvent','approvedText'),
  approvedTextToFirstAudio:srcTimingDelta(samples,'approvedText','firstAudio'),
  audioEndToListeningStartRequest:srcTimingDelta(samples,'audioEnd','listeningReady'),
  interruptionToStop:srcTimingDelta(samples,'interrupted','interruptStop'),
  stopToListeningStartRequest:srcTimingDelta(samples,'interruptStop','listeningReady'),
  finalToAckAudio:srcTimingDelta(samples,'finalEvent','ackAudio'),
  speechEndEventToAckAudio:srcTimingDelta(samples,'speechEndEvent','ackAudio')
 };
 /* the first thing heard, the acknowledgement (ui/srcnod.js) or the reply,
    whichever sounded first, from the same start */
 result.firstSound=srcTimingDistribution(samples.filter(function(x){return x&&srcTimingValid(x.finalEvent)&&
  (srcTimingValid(x.ackAudio)||srcTimingValid(x.firstAudio));}).map(function(x){
  var a=srcTimingValid(x.ackAudio)?x.ackAudio:Infinity, b=srcTimingValid(x.firstAudio)?x.firstAudio:Infinity;
  return Math.min(a,b)-x.finalEvent;}));
 result.listeningProxy='recognition start requested, not microphone readiness';
 var rec=SRC_TIMING.recognition||[];
 result.recognitionEvents={startRequestToStart:srcTimingDistribution(rec.filter(function(r){return r.event==='recognitionStart';}).map(function(r){return r.ms;})),startRequestToAudioCapture:srcTimingDistribution(rec.filter(function(r){return r.event==='audioCaptureStart';}).map(function(r){return r.ms;}))};
 result.workMs={};
 SRC_TIMING_WORK.forEach(function(k){result.workMs[k]=srcTimingDistribution(samples.map(function(x){return x&&x[k];}));});
 return result;
}
/* Counts only stable codes, never lines or private content. */
function srcModelReason(code){
 var allowed=['route_ineligible','consent_denied','invalid_schema','unsupported_claim','safety_hold','style_hold',
  'timeout','offline','refused','cap','stale','repair_pass','accepted','echo_hold','echo_repair'];
 var k=allowed.indexOf(code)>=0?code:'offline';
 SRC_MODEL.reasons[k]=(SRC_MODEL.reasons[k]||0)+1;
}
/* Local route counters never retain or transmit text, user IDs or audio. */
function srcModelRouteCount(code){
 var allowed=['recovery','legacy','consent','off','example','safe','cap','move','empty','long','route_ineligible','startup_timeout','startup_stale'];
 var k=allowed.indexOf(code)>=0?code:'route_ineligible';SRC_MODEL.routes[k]=(SRC_MODEL.routes[k]||0)+1;
}
/* voice is how each line the voice was asked for ended (stSrcSpeak, fin) */
function srcModelRouteSummary(){return {state:SRC_MODEL.state,recoveryReady:!!SRC_MODEL.recoveryReady,consent:srcModelConsentNow(),routes:Object.assign({},SRC_MODEL.routes),quiet:SRC_MODEL.quiet.map(function(x){return {k:x.k,why:x.why};}),outcomes:Object.assign({},SRC_MODEL.reasons),voice:Object.assign({},SRC_VOICE.why),voiceRoute:Object.assign({},SRC_VOICE_ROUTE),nod:Object.assign({},typeof SRC_NOD!=='undefined'?SRC_NOD.why:{})};}
/* A YES KEPT IN THE BROWSER IS NOT READ, ruling 262, 18 December. devGet
   ('srcModel') still holds a yes in every browser where someone pressed Send
   my words before the switch came off, and the switch was the only way to
   take it back, so reading it would leave a send nobody can stop. What is
   left is SRC_MODEL.page, which nothing on the page writes any more: the
   gates set it from inside the page to drive the dormant route, and
   srcModelConsent (engine/srcmodel.js) answers no for OpenAI whatever it
   holds. */
/* PAUSED FOR THE MVP, 20 December: with SRC_TALK_MODEL_ENABLED on
   (engine/srcmodel.js, the one device switch) there is a standing yes for the
   company the server names, srcModelDefaultGrant, and no screen asks. It is
   built from SRC_MODEL.by on every read and written nowhere, so a switch set
   to false takes it away at once and a changed company is a new grant, never a
   kept one. SRC_MODEL.page still wins, which is how the gates set a no. */
function srcModelStored(){return SRC_MODEL.page||srcModelDefaultGrant(SRC_MODEL.by)||null;}
function srcModelConsentNow(){if(!aiOn())return 'no'; return srcModelConsent(srcModelStored(),SRC_MODEL.by);}
function srcModelCappedNow(){
 return srcModelCapped(typeof devGet==='function'?devGet('srcModelMonth'):null,srcModelMonth(Date.now()),Date.now());}
function srcModelTell(k,line,why){
 if(SRC_MODEL.told[k])return; SRC_MODEL.told[k]=1;
 /* A FRIEND DOES NOT PRINT ITS PLUMBING, 21 December, the owner's order
    "start warm and friendly" (TALKFIX step 1.2). A reply that timed out, was
    refused, was held by the line check, or had no server to answer put a red
    bar and the refuse beep under a conversation: "This reply is from this
    device.", a log line in the middle of talk, and what he heard was already
    the device's warm line. Those four are kept where whoever has to fix them
    reads them, srcModelRouteSummary's quiet list, the outcome tally and the
    console, and are not drawn or sounded. What a person can act on still
    speaks: the month's replies used up (cap) and a turn too long for one
    reply (long). The Talk test panel (ui/talktest.js) writes its own results
    and never came through here. */
 if(/^fail:/.test(k)||k==='held'||k==='off'||k==='provider'){
  SRC_MODEL.quiet.push({k:k,line:line,why:why||''}); if(SRC_MODEL.quiet.length>20)SRC_MODEL.quiet.shift();
  try{console.info('[talk] '+k+': '+line);}catch(e){} return;}
 status(line,'fail',why);}
/* A WRITTEN REPLY THAT DID NOT LAND SAYS WHICH WAY, 18 December: the class
   on the bar in one sentence, the server's own word behind it on hover and
   tap (srcModelFail, engine/srcmodel.js; srcfail: in engine/data/gloss.js).
   Told once per class, through the same dedupe as the rest: a second time
   out in one entry is not news, a refusal after a time out is. */
function srcModelSayFail(f){
 srcModelTell('fail:'+f.k,SRC_MODEL_SAY[f.k],'srcfail:'+(f.why||f.k));}
/* NEWEST TURN WINS, AND WHAT IS HEARD, decided 18 December on the measure in
   tests/talkloop.js group 3. A second sentence while the first reply is out
   cancels it here; the first row keeps the device's answer, drawn and kept in
   SRC_CHAT, and is never spoken, and the newest turn always is. Speaking it
   would answer a sentence the person has already moved past, and the newest
   reply would cut it a moment later (stSrcSpeak, a newer line wins). Nothing
   the person said is dropped: both sentences are turns in the entry, and the
   box shows them when it opens; with Talk on and the box shut the circle
   prints no words at all, the 17 November ruling at srcPaint's boxOpen. */
function srcModelInvalidate(){
 SRC_MODEL.generation++;
 if(SRC_MODEL.pending){SRC_MODEL.pending.abort();SRC_MODEL.pending=null;}
 SRC_CHAT.forEach(function(row){if(row.w==='src'&&row.mp){row.mCancelled=true;row.mp=false;row.mStartup=false;}});
 if(typeof srcVoiceReconcilePeer==='function')srcVoiceReconcilePeer();
}
if(typeof addEventListener==='function')addEventListener('pagehide',function(){srcModelInvalidate();});
/* An explicit Talk gesture permits capability discovery, never a transcript. */
function srcModelActivate(){
 if(showOnly()||stSafe())return null;
 return srcModelProbe();
}
function srcModelProbe(force){
 if(SRC_MODEL.asking)return SRC_MODEL.probe;
 var st=srcModelStored(); if(st&&st.c==='no'){
  SRC_MODEL.state='declined';return Promise.resolve(null);}
 if(srcVoiceWhyNot())return;
 if(SRC_MODEL.state==='capped'&&!srcModelCappedNow()){
  SRC_MODEL.state='unknown';SRC_MODEL.on=null;}
 if(!force&&(SRC_MODEL.state==='ready'||SRC_MODEL.state==='configured-off'||
  SRC_MODEL.state==='incompatible'||SRC_MODEL.state==='capped')&&
  !(SRC_MODEL.state!=='capped'&&Date.now()-SRC_MODEL.probeAt>=300000))return;
 if(!force&&Date.now()<SRC_MODEL.retryAt)return;
 if(SRC_MODEL.pending)srcModelInvalidate();
 SRC_MODEL.asking=true;
 SRC_MODEL.state='checking';
 var generation=++SRC_MODEL.generation;
 SRC_MODEL.probe=authTalkState().then(function(r){
  SRC_MODEL.asking=false; SRC_MODEL.probe=null;
  if(generation!==SRC_MODEL.generation)return;
  if(r.on&&SRC_MODEL.by&&SRC_MODEL.by!==r.by)srcModelInvalidate();
  SRC_MODEL.on=!!r.on; SRC_MODEL.by=r.on?r.by:''; SRC_MODEL.state=r.state;
  SRC_MODEL.v2ready=!!r.v2ready;
   SRC_MODEL.recoveryReady=!!r.recoveryReady;SRC_MODEL.claimsReady=r.claimsReady;SRC_MODEL.briefReady=!!r.briefReady;SRC_MODEL.pictureReady=!!r.pictureReady;SRC_MODEL.briefGroups=!!r.briefGroups;SRC_MODEL.wantsReady=!!r.wantsReady;SRC_MODEL.catchReady=!!r.catchReady; SRC_MODEL.hearReady=!!r.hearReady;SRC_MODEL.friendReady=!!r.friendReady;SRC_MODEL.storiesReady=!!r.storiesReady;SRC_MODEL.storiesFor=r.storiesFor||'';SRC_MODEL.recentMax=r.recentMax||0;
  SRC_MODEL.probeAt=Date.now();
  if(r.state==='temporarily-unavailable'){
   SRC_MODEL.failures=Math.min(6,SRC_MODEL.failures+1);
   SRC_MODEL.retryAt=Date.now()+Math.min(30000,500*Math.pow(2,SRC_MODEL.failures-1))*(0.8+Math.random()*0.4);
  }else{SRC_MODEL.failures=0;SRC_MODEL.retryAt=0;}
  /* a yes given while replies were on, and the server off now: said once */
  if(r.state==='configured-off'&&st&&st.c==='yes')srcModelTell('off',SRC_MODEL_SAY.off);
  srcPaint();
  /* the note's two taps stand under the talk before the first turn (ui/srcfriend.js) */
  if(typeof friendOn==='function'&&friendOn())hubCardPaint();});
 return SRC_MODEL.probe;}
if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('online',function(){
 if(SRC_MODEL.state==='temporarily-unavailable'){SRC_MODEL.retryAt=0;srcModelProbe();}});
/* Only a still-current turn with a valid prior utterance grant can wait for
   activation-time negotiation. No grant, new provider, quiet, safety or guided
   mode can cause a send. A bounded hold never replays a reply already delivered. */
/* 400 since 20 December, was 900: a cold first turn now waits here on every
   visit (the late startupWait in srcPaint), so the hold is the bound on a
   silence a person hears, and past it the fixed line is the better answer */
var SRC_STARTUP_WAIT_MS=400;
function srcModelStartupEligible(turn){
 if(!SRC_MODEL.asking||!SRC_MODEL.probe||!STV.chat)return false;
 /* while the switch is on and the check is out, the standing yes is not built
    yet (srcModelDefaultGrant needs the company the check names), so the turn
    may wait for it; what it may do once the answer lands is decided again,
    in full, by srcConversationRoute in srcModelStartupWait's finish. A no set
    inside the page still stops it here. */
 var stored=srcModelStored();
 if(!stored&&SRC_TALK_MODEL_ENABLED)stored={c:'yes',by:''};
 else if(!stored||srcModelConsent(stored,stored.by)!=='yes')return false;
 var facts=srcModelRowFacts(turn,null);
 return !srcRecoveryEligible(Object.assign({},facts,{on:true,consent:'yes'}));
}
function srcModelStartupClear(){SRC_CHAT.forEach(function(row){if(row.mStartup){row.mStartup=false;row.mp=false;}});}
function srcModelStartupWait(cur,turn){
 if(!srcModelStartupEligible(turn)||!cur||!srcLatestUserTurn())return false;
 var user=srcLatestUserTurn(),owner=ST_OWN,text=ST_TEXT,generation=SRC_MODEL.generation,probe=SRC_MODEL.probe;
 var done=false,timer;cur.mStartup=true;cur.mp=true;
 function finish(timedOut){
  if(done)return;done=true;clearTimeout(timer);
  if(!cur.mStartup)return;
  cur.mp=false;
  if(owner!==ST_OWN||!stMine()||text!==ST_TEXT||user!==srcLatestUserTurn()||!STV.chat||stSafe()||SRC_CHAT[SRC_CHAT.length-1]!==cur){cur.mStartup=false;srcModelRouteCount('startup_stale');return;}
  var facts=srcModelRowFacts(turn,cur),plan=srcConversationRoute('journal','',{facts:facts});
  var toModel=!timedOut&&generation===SRC_MODEL.generation&&plan.recovery&&plan.modelEligible&&srcModelAsk(cur,plan.act,turn,plan);
  srcModelRouteCount(toModel?'recovery':timedOut?'startup_timeout':plan.reason||'route_ineligible');
  /* Same CQAI R04 P0-09 telling as the other dispatch site above, srcPaint's
     fresh-turn branch: the startup wait has its own route decision and its
     own silent 'long' case, told once the same way. */
  if(!toModel&&!timedOut&&plan.reason==='long')
   srcModelTell('long','That turn is longer than a written reply can take. This reply is from this device.');
  if(toModel)cur.mStartup=false;
  else{if(cur.q)srcStand(cur,plan.recovery&&plan.modelEligible); if(turn.move==='ask')srcLog(turn.why,turn.seat);if(cur.q){if(typeof talkLog==='function')talkLog('line',{row:cur,why:timedOut?'startup_timeout':plan.reason||SRC_MODEL.state}); srcTimingMark('approvedText');}}
  // Keep the settled fallback through this repaint, then release the hold.
  // If the repaint replaced it with a deliberate new action, never speak it.
  try{srcPaint();}finally{cur.mStartup=false;}
  if(!toModel&&ST_WANT_LISTEN&&!STV.typed&&SRC_CHAT[SRC_CHAT.length-1]===cur&&!cur.mp){var ticket=srcPeerVoiceTicket(cur);if(ticket)srcTakeBreath(function(){stSrcSpeak(srcVoiceOwn(cur),{peerTicket:ticket});});}
 }
 timer=setTimeout(function(){finish(true);},SRC_STARTUP_WAIT_MS);
 Promise.resolve(probe).then(function(){finish(false);},function(){finish(false);});
 return true;
}
/* srcModelSet, srcModelSetSession, srcModelDoorHtml and srcModelDoorWire, the
   question, the switch and the second grant, came out here with ruling 262.
   The route below them stays, unreachable from any screen; whether it goes
   too is open and his to rule. */
/* may this new row's turn leave? engine/srcmodel.js decides; this reads the
   page for it */
/* WIDENED 5 December (engine/srcmodel.js, srcModelKind, for which turns and
   why the rest stay here). An ask counts as said only while its row still
   carries the walk's own question: a row whose question the line check held
   fell back to a listening line, and that row is not one to lead into. */
/* Local executive state belongs to committed user rows only, never a
   journal record, provider payload or telemetry. Repaints cannot advance it.
   Edited rows, owner changes and subject boundaries cannot reuse the plan. */
var SRC_JOURNAL_PLANS=new WeakMap(), SRC_JOURNAL_DRAFTS=new WeakMap();
/* A completed event report need not have a matching reflection. Recognize
   only bounded explicit reports here; the witness is checked against this
   turn below and is never displayed or sent. It does not establish truth. */
function srcJournalEventWitness(text){
 var existing=srcPeerEvent(text); if(existing)return existing;
 var t=String(text||'').trim().replace(/\.$/,'').replace(/[‘’]/g,"'");
 if(!t||t.length>160||/["“”\n\r?!:;]/.test(t)||
    /\b(?:if|unless|might|maybe|perhaps|probably|could|would|should|not|never|pretend|imagine|dreamed|dreamt|thought|believed|planned|wanted|hoped)\b/i.test(t)||/\b\w+n['’]t\b/i.test(t))return '';
 var person='(?:sister|brother|mother|father|manager|friend|partner|colleague|teacher|daughter|son|child|neighbor|neighbour|boss)';
 var time='(?: today| yesterday| last night| this morning| this afternoon| this evening)?';
 var subject='(?:the|my|a) (?:report|meeting|appointment|message|email|application|assignment|project|letter|form|call|document)';
 var clause=new RegExp('^(?:(?:at the meeting|at work|at school),? )?my '+person+' (?:interrupted me|cancell?ed '+subject+')'+time+'$','i');
 var own=new RegExp('^I (?:sent|submitted|finished|completed|cancell?ed|wrote|received) '+subject+time+'$','i');
 var speech=new RegExp('^I told my '+person+' I needed more time'+time+'$','i');
 if(!clause.test(t)&&!own.test(t)&&!speech.test(t))return '';
 return 'You said “'+String(text).trim().replace(/\.$/,'')+'”.';
}
function srcJournalContext(user){
 if(!user||user.a<SRC_FROM||!stMine()||showOnly())return null;
 var i=SRC_CHAT.indexOf(user),prior=null;
 if(i<0)return null;
 for(var k=i-1;k>=0;k--){
  var prev=SRC_CHAT[k];if(prev.w!=='me')continue;
  var kept=SRC_JOURNAL_PLANS.get(prev);
  if(kept&&kept.owner===ST_OWN&&kept.from===SRC_FROM&&
     srcPeerAdjacent(prev,user,ST_TEXT,SRC_FROM))prior=kept.plan;
  break;
 }
 var facts={dialogueLocal:true,dialogue:prior};
 // Use the existing bounded event reader and the actual current-turn vet,
 // not emotion counts, assistant wording or an assumed answer as evidence.
 var event=srcJournalEventWitness(user.t);
 if(event&&srcVetSay(event,{text:user.t,ledger:evLedger(user.t,[],{})},null).ok)facts.eventKnown=true;
 return facts;
}
function srcJournalPlan(turn){
 var f=srcModelRowFacts(turn,null);
 return f.dialogueLocal?srcRecoveryPlan(f,srcRecoveryAct(f)):null;
}
function srcJournalDraft(row,plan){
 var user=srcLatestUserTurn();
 if(user&&plan)SRC_JOURNAL_DRAFTS.set(row,{user:user,owner:ST_OWN,from:SRC_FROM,plan:plan});
}
function srcJournalRemember(row){
 var d=SRC_JOURNAL_DRAFTS.get(row);
 if(d&&d.owner===ST_OWN&&d.from===SRC_FROM&&d.user===srcLatestUserTurn()&&
    SRC_CHAT[SRC_CHAT.length-1]===row)SRC_JOURNAL_PLANS.set(d.user,d);
 SRC_JOURNAL_DRAFTS.delete(row);
}
function srcJournalActive(plan,turn){
 return !!(plan&&(plan.goal==='story'||plan.bodyDeclined)&&plan.questionAllowed&&
  ['listen','ask'].indexOf(turn.move)>=0&&!turn.history&&!SRC_CPRESS&&
  !SRC_PASSED&&!SRC_VENT&&!SRC_LISTEN_PAUSE&&!stSafe()&&
  (!turn.act||['ask','clarify','complain','reject','correct'].indexOf(turn.act)>=0));
}
function srcJournalReplyAllowed(line,plan){
 if(!plan||!line)return true;
 // A speech reply may omit the question mark. Recognize direct inquiry
 // clauses only; do not treat an ordinary statement about the body as one.
 var marked=/\?/.test(line);
 var directBody=/(?:^|[.!?,;:]\s+)(?:(?:well|okay|now|then|and|but|so|please)\s+){0,2}(?:where (?:do|can) you feel|where are you feeling|where (?:in|on) (?:your|the) body|where (?:is|does) (?:it|that) (?:sit|feel|show up)|what (?:part|area) of your body)\b/i.test(line.trim());
 var spokenBody=/(?:^|[.!?,;:]\s+)(?:(?:well|okay|now|then|and|but|so|please)\s+){0,2}(?:how (?:does your body feel|is your body feeling)|what (?:do|can) you (?:feel|notice|sense) (?:in|on) your body|where (?:do|can) you (?:notice|sense) (?:it|that|this) (?:in|on) your body|(?:can|could|would) you tell me where you (?:feel|notice|sense) (?:it|that|this)|what do you notice first)\b/i.test(line.trim());
 // Indirect spoken inquiries may have a preface or no question mark.
 // Examine the inquiry clause, not a preceding statement acknowledging refusal.
 var bodyInquiry=/(?:^|[.!?,;:]\s+)(?:(?:well|okay|now|then|and|but|so|please)\s+){0,2}(?:where|what|how|which|are|is|do|does|did|can|could|would|should|will|tell\s+me|describe)\b[^.!?\n]{0,160}\b(?:body|bodily|physical(?:ly)?|chest|stomach|shoulders?|neck|throat|breath(?:ing)?|sensations?)\b/i.test(line.trim());
 // A question about someone else's response to the user's boundary is not
 // a request for the user's bodily sensations. Only exempt complete, narrow
 // single-clause boundary narratives: never a second body inquiry.
 var boundaryResponse=/^(?:(?:i hear you|i understand)[.!]\s+)?(?:what did (?:your|the) (?:friend|colleague|manager|sister|brother|partner|mother|father|boss|teacher|child|son|daughter) (?:say|do|reply) when you (?:asked|told) (?:them|him|her) (?:not to|to stop) (?:ask(?:ing)?|discuss(?:ing)?) (?:about )?your (?:body|sensations)|how did (?:your|the) (?:friend|colleague|manager|sister|brother|partner|mother|father|boss|teacher|child|son|daughter) (?:react|respond) to your request not to (?:ask|talk about) (?:about )?your (?:body|sensations)|what happened when you told (?:your|the) (?:friend|colleague|manager|sister|brother|partner|mother|father|boss|teacher|child|son|daughter) to stop asking (?:about )?your (?:body|sensations))[.!?]*$/i.test(line.trim());
 var directNext=/(?:^|[.!?]\s+)(?:what happened next|and then what happened|what happened after that)\s*(?:[.!?]|$)/i.test(line.trim());
 var directOpen=/(?:^|[.!?]\s+)what happened\s*(?:[.!?]|$)/i.test(line.trim());
 if(!marked&&!directBody&&!spokenBody&&!bodyInquiry&&!directNext&&!directOpen)return true;
 if(!plan.questionAllowed)return false;
 if((plan.goal==='story'||plan.bodyDeclined)&&!plan.bodyQuestionAllowed&&
   (directBody||spokenBody||(bodyInquiry&&!boundaryResponse)||qcFamilyOf(line)==='body'||/\b(?:where (?:do|can) you feel|where are you feeling|where (?:in|on) (?:your|the) body|where (?:is|does) (?:it|that) (?:sit|feel|show up)|what (?:part|area) of your body)\b[^?]*\?/i.test(line)))return false;
 if(plan.goal==='story'&&!plan.eventKnown&&(directNext||/\b(?:what happened next|and then what happened|what happened after that)\s*\?/i.test(line)))return false;
 return true;
}
function srcJournalFallback(plan,turn,said){
 if(!srcJournalActive(plan,turn))return null;
 var user=srcLatestUserTurn(),text=user&&user.t||'',line='';
 var invited=(said||[]).some(function(s){return /\bwhat happened\s*\?/i.test(s);});
 // One neutral opening, not another automatic family or reflection.
 if(plan.move==='explore'&&plan.reason==='invite_event'&&!invited)line='What happened?';
 else if(plan.move==='repair'&&srcRecoveryProcessAct(text)){
  line=plan.eventKnown||invited?'I missed your request.':'I missed your request. What happened?';
  // Only explicit feedback requesting useful questions warrants another
  // question here. Keep a verified-event boundary and never repeat a
  // previous next-event inquiry. The composite must pass Stage 5.
  var requestsQuestions=/^you(?:'re| are) not asking me (?:any )?(?:useful|important|relevant) questions[.!?]*$/i.test(text.trim().replace(/[‘’]/g,"'"));
  var nextAsked=(said||[]).some(function(s){return /\b(?:what happened next|and then what happened|what happened after that)\s*(?:[.!?]|$)/i.test(s);});
  if(plan.goal==='story'&&plan.eventKnown&&requestsQuestions&&!nextAsked){
   var repair='I missed your request. What happened next?';
   if(srcJournalReplyAllowed(repair,plan)&&srcLineOk(repair,srcTalkCtx()))line=repair;
  }
 }else return null;
 // Never circumvent Stage 5; if the line is held, retain silence.
 return {line:srcJournalReplyAllowed(line,plan)&&srcLineOk(line,srcTalkCtx())?line:''};
}

function srcModelRowFacts(turn,cur){
 var user=srcLatestUserTurn(), q=cur&&cur.q||'', intent=user&&srcIntent(user.t);
 return Object.assign({intent:intent&&intent.intent,consent:srcModelConsentNow(), on:SRC_MODEL.on, example:showOnly(), safe:stSafe(),
  capped:srcModelCappedNow(), move:turn.move, act:turn.act, reflect:!!turn.reflection,
  recoveryReady:SRC_MODEL.recoveryReady&&SRC_MODEL.state==='ready',quiet:!!(SRC_PASSED||SRC_VENT||SRC_LISTEN_PAUSE),
  guided:!!SRC_CPRESS,history:!!turn.history,
  said:turn.move==='ask'?!!(q&&cur.ask&&q.indexOf(cur.ask)>=0):!!q, text:user?user.t:'', prev:srcCqLast()},srcJournalContext(user)||{});}
function srcModelKindRow(turn,cur){return srcModelKind(srcModelRowFacts(turn,cur));}
function srcModelCarry(from,to){
 if(from.stand&&to.key===from.key&&!from.mq){to.tq=to.q; to.q=to.stand=from.stand; to.mCtx=from.mCtx;}
 if(!from.mt)return;
 to.mt=from.mt; to.mp=from.mp; to.mk=from.mk; to.mv2=from.mv2;
 to.mg=from.mg;to.mRecovery=from.mRecovery;to.mFriend=from.mFriend;to.mCancelled=from.mCancelled;to.mHistory=from.mHistory;to.mGuide=from.mGuide;to.mCtx=from.mCtx;to.hub=from.hub;to.gseat=from.gseat;
 if(from.mq){to.tq=to.q; to.q=from.mq; to.mq=from.mq;}}
/* what the row shows and says: nothing while its written reply is coming */
function srcRowSay(cur){return cur&&!cur.mp?cur.q:'';}
/* THE TURN GOES. The row is pending until the answer lands, and the ticket
   is the voice's own (srcPeerVoiceTicket): who, which turn, which entry,
   which row. A reply that lands after any of them has moved is for a turn
   that is no longer the newest and is dropped, and the offline line, which
   by then is an earlier row the person already replied under, stands. */
/* turn is optional, the richer facts srcModelRowFacts already builds from it
   (srcModelKindRow's own caller already has it); srcModelAct reads exactly
   those facts, never a second classification, so a v2 call and the v1
   kind it falls back from always agree on what this turn actually was. */
/* A STRAIGHT QUESTION GETS ITS ANSWER, 26 December, the owner on the live app: "the CQ is acting retarded". Answers
   to his own questions were cut for naming the thing he asked about ("Its opposite is Compulsion" to "what is its
   opposite?") and came out as "Tell me more.". On a question, a sentence that explains and is not about them may
   name it (fieldRelax, ui/stksay.js, the panel talk's own rule). A verdict, a disorder, and a feeling stated of them
   are still cut, "It's shame" with them. */
function srcAskedTurn(t){
 return /\?\s*$/.test(String(t||'').trim())||/^\W*(?:(?:so|and|but|okay|ok)\W+)*(?:what|how|why|when|where|who|which|can you|could you|do you|does|is it|is that|are you|explain|tell me|show me|give me)\b/i.test(t||'');}
function srcExplainRelax(t,ctx){
 return typeof fieldRelax==='function'&&srcSents(t).every(function(x){
  return srcVetLine(x,ctx).ok||!/^\W*it(?:'s|\u2019s| is| sounds| looks| seems)\b/i.test(x)&&fieldRelax(x,ctx);});}
/* what stands in place of a written reply that says a job was done and none was */
var SRC_NOT_DONE='I have not changed anything.';
/* WHAT STANDS WHERE A HELD REPLY WAS, 24 December. It was built from the notes
   or from the topic picked for the model, so in the owner's talk "I'm anxious"
   was answered "What's been going on with the apathy?" (his heaviest feeling in
   the notes) and a complaint was answered "Tell me about where else it
   happens." (the topic). Neither was the model. It is built from his own newest
   words now (lucLine, engine/srclucid.js), read through the same door, and the
   notes and the topic are not in it. */
function srcMine(but){
 return SRC_CHAT.filter(function(r){return r.w==='me'&&!r.mis&&r!==but&&!(typeof r.a==='number'&&r.a<SRC_FROM);}).map(function(r){return r.t;}).reverse();}
/* CQ's last line before his newest turn */
function srcCqLast(){
 for(var i=SRC_CHAT.length-1,me=false;i>=0;i--){var r=SRC_CHAT[i]; if(r.w==='me')me=true; else if(me&&r.q&&!r.mp)return r.q;}
 return '';}
function srcTurnRead(){var u=srcLatestUserTurn(); return lucRead(u?u.t:'',srcCqLast());}
/* STOPPED UNTIL THEY ASK FOR SOMETHING, 31 December. It read as over on the next turn with anything in it. */
function srcStopAsked(){
 for(var i=SRC_CHAT.length-1;i>=0;i--){var r=SRC_CHAT[i]; if(r.w!=='me')continue;
  var t=String(r.t||'').replace(/[\u2018\u2019]/g,"'");
  if(SRC_STOP_ASK.test(t))return true;
  if(SRC_WANT_ASK.test(t)||srcAskedTurn(t))return false;}
 return false;}
/* a short turn that is only that request: the page answers it itself */
function srcStopRequest(v){
 var t=String(v||'').replace(/[\u2018\u2019]/g,"'"), it=srcIntent(t);
 return SRC_STOP_ASK.test(t)&&!!it&&it.intent==='move_on';}
var SRC_NOASK_LINE='Okay. No more questions.';
/* "Ask me something then", after they had stopped them: the model answers it from the talk, and not the hub's fixed
   question, which forgot everything said */
function srcUnstops(v){return SRC_WANT_ASK.test(String(v||''))&&srcStopAsked();}
function srcFriendNeutral(ticket,ctx){
 var u=srcLatestUserTurn();
 if(lucAimed(ctx.last,ctx.prev)){var own=srcSorry(ctx); if(own)return own;}
 var rd=lucRead(ctx.last,ctx.prev), owned=rd.judged?'It came out that way, and I\u2019m sorry.':rd.act?'Yeah, fair. This is about you.':'';
 /* a line made of their newest words and nothing older (lucLine with no earlier turns): "Small. ..." to "I felt small",
    or their complaint owned. It was handed every earlier turn, and answered about somebody they had moved off */
 var ls=lucLine({text:ctx.last,prev:ctx.prev,turns:[],said:srcHersBefore(u).slice(-8),quiet:srcStopAsked()||srcLineDeclined(ctx)});
 for(var i=0;i<ls.length;i++)if(!SRC_DEEP_LINE.test(ls[i])&&srcLineOk(ls[i],ctx))return ls[i];
 if(owned&&srcLineOk(owned,ctx))return owned;
 return srcAskedTurn(ctx.last)?SRC_NO_ANSWER:srcPlain(u,ctx);}
var SRC_DEEP_LINE=/\bi hear you\b|underneath|what did it cost|where did that one start|keeping safe|keeps running|did you need/i;
/* never "Go on." in place of an answer */
var SRC_NO_ANSWER='I don\u2019t have a good answer for that one.';
var SRC_LOST=['That did not come through. Say it once more?','Still not coming through on my side.'];
/* WHAT STANDS IN FOR A REPLY IS SHORT, PLAIN AND ASKS NOTHING, 31 December. The stand ins were a set of deep
   questions, "What is underneath it?" and "What did you need right then?", with an older subject sometimes put in
   front, and on the live talk that day they were the worst lines said: the app answering in her place. OVERRIDES the
   26 December rule that a stand in always asks one thing. */
var SRC_STAND={
 sore:['I\u2019m sorry. What happened?','I\u2019m here with you. Take your time.','That\u2019s a lot. Then what?','I\u2019m so sorry. Go on when you\u2019re ready.'],
 plain:['Go on.','Okay. Then what?','I\u2019m listening.','Mm. And then what?','Take your time.','Mm. Go on.']};
/* her lines before their newest turn, so one is not heard again straight after itself */
function srcHersBefore(u){
 var at=SRC_CHAT.indexOf(u); return (at<0?SRC_CHAT:SRC_CHAT.slice(0,at)).filter(function(r){return r.w==='src'&&r.q&&!r.mp;}).map(function(r){return r.q;});}
function srcPlain(u,ctx){
 var hers=srcHersBefore(u), quiet=srcAskOff(), pool=SRC_STAND[u&&cqgSore(u.t)?'sore':'plain'].filter(function(l){return !(quiet&&/\?/.test(l));}), at=hers.length%pool.length;
 var walk=pool.slice(at).concat(pool.slice(0,at)), lately=hers.slice(-3);
 return walk.filter(function(l){return lately.indexOf(l)<0&&srcLineOk(l,ctx);})[0]||walk.filter(function(l){return l!==hers[hers.length-1];})[0];}
/* after words aimed at her, when she can not answer them herself: own it in a word, and no older subject */
function srcSorry(ctx){
 var said=srcHersBefore(srcLatestUserTurn()).slice(-3).join(' ');
 return ['Sorry. Go on.','Fair. Go on.','My mistake. Carry on.'].filter(function(l){return said.indexOf(l)<0&&srcLineOk(l,ctx);})[0]||'';}
/* A BREATH BEFORE SOMETHING HEAVY, 27 December, the owner: subtleties, pauses, lifelike. Only her voice waits; the
   words are on the screen at once. A stop, a correction, a plain command and anything light are not held. If they
   start again while she waits, their new turn drops this line, and stSrcSpeak itself never talks over them. */
var SRC_BREATH_MS=750, SRC_BREATH={u:null,at:0};
/* the beat for their latest turn, worked out once (engine/cqbeat.js) */
function srcBeatFor(u){
 if(!u)return {n:0,ask:true};
 if(u.beat)return u.beat;
 if((typeof stSafe==='function'&&stSafe())||srcAct(u.t)||lucRead(u.t,srcCqLast()).act)return u.beat={n:0,ask:true};
 var at=SRC_CHAT.indexOf(u), before=SRC_CHAT.slice(0,at<0?SRC_CHAT.length:at), hers=before.filter(function(r){return r.w==='src'&&r.q;}), mine=before.filter(function(r){return r.w==='me';});
 var asked=0; for(var i=hers.length-1;i>=0&&/\?["\u201d]?$/.test(hers[i].q);i--)asked++;
 var last=mine[mine.length-1];
 return u.beat=cqBeat(u.t,{prev:hers.length?hers[hers.length-1].q:'',asked:asked,rested:!!(last&&last.beat&&last.beat.n)});}
/* what the whole talk says about her next line: her lines, their words, and whether they took a let-go line */
function srcArc(row){
 var hers=[], said=[], offered=false, yes=false;
 SRC_CHAT.forEach(function(r){if(r===row)return;
  if(r.w==='src'&&r.q){hers.push(r.q); if(/letting go of believing/i.test(r.q))offered=true;}
  else if(r.w==='me'){said.push(String(r.t||'')); if(offered){if(CQ_YES.test(String(r.t||'').toLowerCase()))yes=true; offered=false;}}});
 var turns=SRC_CHAT.filter(function(r){return r!==row;}).map(function(r){return r.w==='me'?{w:'me',t:r.t}:{w:'src',t:r.q||''};});
 /* saying the line out loud and telling how it felt is a yes too */
 var landed=cqLanded(turns);
 return {hers:hers,said:said.join('\n'),accepted:yes||landed===true,landed:landed};}
/* the yes to her one offer saves the pair; an offer for a pair already banked says so instead (engine/cqbank.js) */
function srcTurns(row){return SRC_CHAT.filter(function(r){return r!==row&&(r.w==='me'||r.w==='src');}).map(function(r){return r.w==='me'?{w:'me',t:String(r.t||'')}:{w:'src',t:String(r.q||'')};});}
function srcBank(row,u){
 if(typeof avOwn!=='function'||!avOwn())return;
 var turns=srcTurns(row), pair=cqPairFrom(turns); if(!pair)return;
 var hers=turns.filter(function(r){return r.w==='src'&&r.t;}), last=hers[hers.length-1];
 if(last&&CQ_OFFER_LINE.test(last.t)&&CQ_BANK_YES.test(String(u.t||''))&&!u.banked){
  u.banked=true;
  var was=CURP.practice, w=cqBankWrite(was||practiceBlank(),pair);
  if(w.ok&&!w.had){CURP.practice=w.P; if(pSave()!==true){CURP.practice=was; status('Not saved. Your browser refused the write. Nothing changed.','fail');} else cqPickCue();}
  else if(!w.ok)status('Not saved. Nothing changed.','fail');}
 else if(!row.seaq&&CQ_OFFER_LINE.test(row.q)&&cqBanked(CURP.practice,pair)){row.tq=row.q; row.q=CQ_BANKED_LINE; if(row.mq)row.mq=CQ_BANKED_LINE; if(row.stand)row.stand=CQ_BANKED_LINE;}}
/* THE PICTURE NOTE (engine/cqnote.js): held for this talk only, sent back with the next turn, never shown or saved.
   A new talk, or another profile, starts empty. New pieces join a thread only while one is waiting on their yes. */
var SRC_NOTE={pid:'',pieces:[],handed:{}};
function srcPictureSend(recent){
 if(!SRC_MODEL.pictureReady||(typeof stSafe==='function'&&stSafe()))return undefined;
 var pid=(typeof CURP!=='undefined'&&CURP&&CURP.id)||'';
 if(SRC_NOTE.pid!==pid||!(recent||[]).length)SRC_NOTE={pid:pid,pieces:[],handed:{}};
 return cqNoteText(SRC_NOTE.pieces);}
function srcPictureLand(raw){
 var got=cqNoteRead(raw&&raw.note); if(!got.length)return;
 SRC_NOTE.pieces=got;
 if(typeof SRC_THR==='undefined')return;
 var w=SRC_THR.held||(SRC_THR.wait||[]).filter(function(x){return x.pid===SRC_NOTE.pid;}).pop(); if(!w||!w.item)return;
 var fresh=cqNoteThread(got,SRC_CHAT.filter(function(r){return r.w==='me';}).map(function(r){return r.t;}).join(' ')).filter(function(x){return !SRC_NOTE.handed[x.p];});
 fresh.forEach(function(x){SRC_NOTE.handed[x.p]=true;});
 if(fresh.length)w.item.pc=(w.item.pc||[]).concat(fresh);}
/* THE ONE QUEST OFFER (engine/threadquest.js): the thread this talk is on, joined to another they agreed belongs, and
   followed to its root. Said in place of a reply on an ordinary turn, never on a hurt or a loss, once a day with the
   thread offers. The name is theirs: what they answer is what it is called. A no is kept under their own thread's words */
var SRC_QUEST=null;
var SRC_QUEST_ASK='Those threads run together. If you want a quest out of them, what would you call it?';
var SRC_QUEST_NAME='What would you call it?', SRC_QUEST_SAVED='Saved. It is in your quests.';
function srcQuestLine(row,l){row.tq=row.tq||row.q; row.q=l; if(row.mq)row.mq=l; if(row.stand)row.stand=l;}
function srcQuest(row,u){
 if(u.quested||typeof threadQuestAsk!=='function'||typeof thrGroup!=='function'||typeof CURP==='undefined'||!CURP||!avOwn())return;
 var said=String(u.t||'').trim(), low=said.toLowerCase().replace(/[\u2018\u2019]/g,"'"), words=low.split(/\s+/).length, now=Date.now();
 var hurt=cqgLoss(u.t)||cqgSore(u.t)||CQ_HEAVY.test(low), P=SRC_QUEST;
 if(P&&P.pid!==CURP.id)P=SRC_QUEST=null;
 if(P&&P.turn!==u){
  u.quested=true; if(hurt){SRC_QUEST=null; return;}
  var g=thrGroup(P.pid,{id:P.id},now,{raised:false});
  if(/^\W*(?:no|nah|nope|not now|not today|later)\b/.test(low)){SRC_QUEST=null; if(g.threads.length)threadQuestNo(CURP,threadQuestInput(g.threads[0].p,'',g),{}); return;}
  if(CQ_YES.test(low)&&words<=3){P.turn=u; srcQuestLine(row,SRC_QUEST_NAME); return;}
  SRC_QUEST=null;
  var name=said.replace(/^(?:(?:yes|yeah|ok|okay)[,. ]+)?(?:(?:i(?:'d|\u2019d| would)? )?call it |let's call it )?/i,'').replace(/[.!]+$/,'').trim();
  if(!name||words>7||/\?/.test(said)||srcAct(u.t)||lucHush(u.t))return;
  if(threadQuestSaid(g,name.slice(0,48),'').ok)srcQuestLine(row,SRC_QUEST_SAVED);
  return;}
 if(P||hurt||srcBeatFor(u).n||!srcBeatFor(u).ask||(typeof stSafe==='function'&&stSafe()))return;
 var ids=[SRC_THR.pin&&SRC_THR.pin.id,SRC_THR.held&&SRC_THR.held.item.id].concat((SRC_THR.told||[]).slice().reverse()).filter(Boolean);
 for(var i=0;i<ids.length;i++){
  var gr=thrGroup(CURP.id,{id:ids[i]},now,{raised:false});
  if(!gr.enough||!gr.left)continue;
  /* every other check has passed when only the name is missing */
  if(threadQuestAsk(gr,'','').why!=='noname')continue;
  if(!srcLineOk(SRC_QUEST_ASK,row.mCtx||srcTalkCtx({kind:'friend'})))return;
  u.quested=true; SRC_QUEST={pid:CURP.id,id:ids[i],turn:u}; srcQuestLine(row,SRC_QUEST_ASK); thrOffered(CURP.id,now,true,srcThrOff()); return;}}
/* never the same line twice running, unless they asked to hear it again */
function srcNoTwice(row,u){
 if(!row||!row.q||!/^(?:say|ask)\|/.test(row.key||'')||CQ_AGAIN.test(String(u&&u.t||'').toLowerCase()))return;
 var fold=function(t){return String(t||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();}, at=SRC_CHAT.indexOf(row), hers=(at<0?SRC_CHAT:SRC_CHAT.slice(0,at)).filter(function(r){return r.w==='src'&&r.q;});
 var last=hers[hers.length-1]; if(!last||fold(last.q)!==fold(row.q))return;
 var said=hers.map(function(r){return fold(r.q);}), ctx=row.mCtx||srcTalkCtx({kind:'friend'});
 var l=SRC_STAND.plain.filter(function(q){return said.indexOf(fold(q))<0&&srcLineOk(q,ctx);})[0];
 if(l){row.tq=row.tq||row.q; row.q=l; if(row.mq)row.mq=l; if(row.stand)row.stand=l;}}
/* asked to repeat, her last line comes back as it was; on a beat that asks nothing her line carries no question */
function srcBeatLand(row){
 var u=srcLatestUserTurn(); if(!u||!row||!row.q||(typeof stSafe==='function'&&stSafe()))return;
 srcBank(row,u);
 /* the companion's reply is shown as she wrote it: nothing below writes over it */
 if(row.seaq)return;
 if(/^(?:say|ask)\|/.test(row.key||''))srcQuest(row,u);
 if(CQ_AGAIN.test(String(u.t||'').toLowerCase())){var a=srcArc(row).hers, p=a[a.length-1]; if(p){row.tq=row.q; row.q=p; if(row.mq)row.mq=p; if(row.stand)row.stand=p;} return;}
 var b=srcBeatFor(u);
 if(cqBeatQuiet(b)&&/^(?:say|ask)\|/.test(row.key||'')){var l=cqBeatCut(row.q,u.t); if(l!==row.q&&srcLineOk(l,row.mCtx||srcTalkCtx({kind:'friend'}))){row.tq=row.q; row.q=l; if(row.mq)row.mq=l; if(row.stand)row.stand=l;}}
 srcNoTwice(row,u);}
function srcBreathFrom(u){SRC_BREATH={u:u,at:Date.now()};}
function srcTakeBreath(say){
 var u=srcLatestUserTurn();
 if(!u||stSafe()||srcAct(u.t)||lucRead(u.t,srcCqLast()).act||/^\W*(?:stop|wait|no\b|open|show|run|start|save|delete|go to)/i.test(u.t))return say();
 var n=/letting go of believing/i.test(srcCqLast())?3:srcBeatFor(u).n;
 /* heavy words that carry no beat still get the short breath */
 var hold=n?n*CQ_BEAT_MS:cqgSore(u.t)?SRC_BREATH_MS:0; if(!hold)return say();
 if(u!==SRC_BREATH.u)SRC_BREATH={u:u,at:Date.now()};
 /* time already spent waiting on the model counts, so a slow reply is not held again */
 var until=srcWaitBreath(u,SRC_BREATH.at+hold);
 (function tick(){
  if(srcLatestUserTurn()!==u)return;
  var left=until-Date.now();
  /* the moment they speak the wait ends and the voice's own rules take over: she never talks over them */
  if(left<=0||(ST_LIVE&&String(ST_LIVE).trim()))return say();
  setTimeout(tick,Math.min(left,100));})();}
/* SHE DOES NOT TELL THEM WHAT THEY SAID WHEN THEY DID NOT, 27 December: "You asked me to take notes", "when I reduced
   it", and then she argued for it. A claim about what they asked or said must be in their own words from this talk; an
   older thing needs its day; and of herself she says one short thing at most */
function srcSaidNot(t,said){
 var x=String(t).replace(/[\u2018\u2019]/g,"'"), mine=cqStems(said);
 if(/\bmentioned (?:before|earlier|last time)\b|\b(?:you|we) (?:mentioned|talked about|were on) .*\b(?:before|earlier|last time)\b/i.test(x)&&!/\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|yesterday|january|february|march|april|june|july|august|september|october|november|december)\b/i.test(x))return 'an older thing with no day';
 /* what they asked of her, or were telling her */
 var m=/\byou(?:'ve| have| had)? (?:(?:asked|told|wanted) (?:me|us|your)|were (?:telling|asking) me)\b([^.!?]*)/i.exec(x);
 if(m){var w=cqStems(m[1]).filter(function(v){return !/^(?:want|about|story|that|this|what|your|the)$/.test(v);});
  if(w.length&&w.filter(function(v){return mine.indexOf(v)>=0;}).length<w.length*0.7)return 'she says they asked or said what they did not';}
 return '';}
/* a sentence about herself, past a few words of owning it */
function srcAboutSelf(t){return /^(?:(?:and|but|so|okay|yes|you're right)[,.]? )*(?:i|my)\b/i.test(String(t).replace(/[\u2018\u2019]/g,"'"))&&String(t).trim().split(/\s+/).length>6&&!/\?\s*$/.test(t);}
/* after words aimed at her: a few words to own it, then back to the last thing that was theirs, or the plain opener */
function srcAimedLine(){
 var mine=srcMine(null).slice(0,-1), said=SRC_CHAT.filter(function(r){return r.w==='src'&&r.q;}).map(function(r){return r.q;}).join(' '), sj=null;
 for(var i=mine.length-1;i>=0&&!sj;i--)if(!lucAimed(mine[i])){var c=cqSubject(mine[i]); if(c&&/^(?:you|your \w+) \S+/i.test(c.c))sj=c;}
 var own=['Sorry.','Fair.','My mistake.','Okay.'].filter(function(o){return said.indexOf(o)<0;})[0]||'';
 var u=srcLatestUserTurn();
 var back=sj?sj.c.charAt(0).toUpperCase()+sj.c.slice(1)+'. What happened next?':u&&/\bmy story\b/i.test(u.t)?'Your story, then. What happened?':HUB_THREAD_NONE;
 /* nothing told yet and they asked for their story: said as it is, with no sorry in front */
 if(!sj&&back!==HUB_THREAD_NONE&&said.indexOf(back)<0)return back;
 if(sj&&said.indexOf(back)>=0)back=HUB_THREAD_NONE;
 return (own+' '+back).trim();}
function srcWordForWord(line,turn){
 var mine=cqStems(turn), op=cqStems(srcSents(line)[0]||'');
 return String(turn).trim().split(/\s+/).length>=15&&mine.filter(function(w){return op.indexOf(w)>=0;}).length>=mine.length*0.8;}
/* it says back what they told, turned to "you", and asks nothing */
function srcNaming(t,turn){
 var its=cqStems(t), mine=cqStems(turn), n=its.filter(function(w){return mine.indexOf(w)>=0;}).length;
 return !/\?/.test(t)&&/\byour?\b/i.test(t)&&n>0&&n>=its.length/2;}
function srcSubjectIn(row,q){
 var u=srcLatestUserTurn();
 if(!u||u.mis||!q||!row||!/^(?:say|ask)\|/.test(row.key||'')||row.key==='say|dialogue'||stSafe()||SRC_PASSED||SRC_VENT||SRC_LISTEN_PAUSE||srcStopAsked()||srcAct(u.t)||lucRead(u.t,srcCqLast()).act)return q;
 var n=SRC_CHAT.filter(function(r){return r.w==='me';}).length, x=cqWithSubject(q,u.t,n-1);
 return x!==q&&srcLineOk(x,srcTalkCtx({kind:'friend'}))?x:q;}
function srcHanging(q,turn){
 var ss=srcSents(q), asks=/\?/.test(q), sore=cqgSore(turn);
 /* the tape recorder, and their whole message read back */
 if(/^(?:you said [\u201c"]|i hear you: )/i.test(q))return true;
 /* a body question on a turn that named no feeling is not hers to ask */
 if(/^where do you feel/i.test(q)&&!lucNamed(turn))return true;
 return !asks||sore&&ss.length<2&&!/^(?:What happened today|What brought that on)\?$/.test(q);}
/* the line that stands in, or '' to leave the row as it is. A row of its own kind (an offer, a pause, a word in doubt,
   an act) and somebody who asked for no questions are left alone. */
var SRC_BACKCH=['Mm.','Huh.'];
function srcStandIn(row){
 var u=srcLatestUserTurn();
 if(!u||u.mis||!row||!row.q||!/^(?:say|ask|pluck)\|/.test(row.key||'')||row.key==='say|dialogue'||stSafe()||SRC_PASSED||SRC_VENT||SRC_LISTEN_PAUSE||srcAct(u.t))return '';
 var ctx=srcTalkCtx({kind:'friend'});
 if(lucAimed(u.t,srcCqLast())||lucRead(u.t,srcCqLast()).act)return srcSorry(ctx);
 /* mid telling, she only says she is there and lets them go on; never twice running */
 var hers=srcHersBefore(u);
 if(/(?:\b(?:and|but|so|because)|\.\.\.|\u2026|,)\s*$/i.test(u.t)&&SRC_BACKCH.indexOf(hers[hers.length-1])<0)return SRC_BACKCH[hers.length%2];
 return srcPlain(u,ctx)||'';}
/* A CUT LEAVES WHAT WAS TRUE AND NOTHING ELSE, 31 December. A question or a few words were put beside what was left
   ("Not one game. What is underneath that?" for "Not one game. That absence stayed with you."), OVERRIDES the
   26 December mend. Only a reply that was nothing but a stock opener ("Go on.") takes a plain line. */
function srcMend(kept,turn,ctx){
 return kept==='Go on.'?srcPlain(srcLatestUserTurn(),ctx)||kept:kept;}
/* WITH NO AI IN THE TALK AT ALL (it is off, or the turn never goes to it) the device's own lines are the talk and not
   a stand in: a hanging one still names what was just said (cqCompose, this turn only), as ruled 27 December */
function srcDeviceLine(row){
 var u=srcLatestUserTurn();
 if(!u||u.mis||!row||!row.q||!/^(?:say|ask)\|/.test(row.key||'')||row.key==='say|dialogue'||stSafe()||SRC_PASSED||SRC_VENT||SRC_LISTEN_PAUSE||srcStopAsked()||srcAct(u.t)||lucRead(u.t,srcCqLast()).act)return '';
 var ctx=srcTalkCtx({kind:'friend'}); if(srcLineDeclined(ctx))return '';
 var hers=srcHersBefore(u);
 if(/(?:\b(?:and|but|so|because)|\.\.\.|\u2026|,)\s*$/i.test(u.t)&&SRC_BACKCH.indexOf(hers[hers.length-1])<0)return SRC_BACKCH[hers.length%2];
 var own=cqCompose(u.t,cqgSore(u.t),hers,hers.length,[]); if(own&&srcLineOk(own,ctx))return own;
 return srcPlain(u,ctx)||'';}
/* the device's own line stands in for the model only when it asks a plain thing about what was just said: not deep,
   and nothing carried over from an earlier turn */
function srcFresh1(q,u){
 if(q.length>70||srcHanging(q,u.t)||SRC_DEEP_LINE.test(q)||/\b(?:cost|pays|protecting|come up twice|again)\b/i.test(q)||srcAskOff()&&/\?/.test(q))return false;
 var now=cqStems(u.t), old=cqStems(srcMine(u).filter(function(t){return t!==u.t;}).join(' '));
 return !cqStems(q).some(function(w){return w.length>3&&old.indexOf(w)>=0&&now.indexOf(w)<0&&!/^(?:what|happen|then|next|sorry|that|this|your|like)/.test(w);});}
/* after a hurt the device's own line stays with them (cqStayLine, ui/cqname.js) */
function srcStand(row,forAI){var took=srcStandOwn(row,forAI); cqStayLine(row); return took;}
function srcStandOwn(row,forAI){var u=srcLatestUserTurn(); if(!u||!row||!row.q)return false;
 if(cqBeatQuiet(srcBeatFor(u))||CQ_AGAIN.test(String(u.t||'').toLowerCase())){srcBeatLand(row); return true;}
 /* HER OWN CHECKED QUESTION STANDS, 27 December: the stand-in was writing over it, so with no written reply she
    stopped asking where in the body and nothing could be placed */
 if(/^ask\|/.test(row.key||'')&&row.q.indexOf(row.key.split('|').slice(3).join('|'))>=0&&/^where do you feel/i.test(row.q)&&(lucNamed(u.t)||parseStory(u.t).imprints.length))return true;
 /* standing in for the model, the device's own line brought a deep question or an older subject: the plain one does */
 /* A STRENGTH SAID BACK IS NOT A HANGING LINE, 31 December: it asks nothing, so with no AI in the talk the
    device's own question was written over it and the person never heard their strength (srcGoodIn) */
 var good=Object.keys(SRC_GOOD_SAID).some(function(g){return row.q.indexOf(g)>=0;});
 var l=forAI?srcFresh1(row.q,u)?row.q:srcStandIn(row)||row.q:!good&&srcHanging(row.q,u.t)&&srcDeviceLine(row)||row.q;
 if(!forAI&&SRC_BACKCH.indexOf(l)<0)l=srcSubjectIn(row,l);
 if(l!==row.q){row.tq=row.q; row.q=row.stand=l; row.mCtx=srcTalkCtx({kind:'friend'}); if(SRC_PLUCK.row===u)SRC_PLUCK.asked=null;}
 return !!l;}
/* A TURN THAT IS NOT HIS WORD IS NEVER HANDED BACK AS ONE, 24 December. mis is
   set on a turn the microphone was unsure of and on an earlier turn he has now
   taken back (lucTaken). It stays on the page and in the entry, where he can
   change it, and leaves everything CQ quotes from: the window of earlier turns
   (srcTalkTurn), the story so far (srcThreadStory), the words a reply is
   checked against (srcSaidText), and the thread it opened. */
function srcThrGone(test){
 var own=!(typeof avOwn==='function'&&!avOwn()), pin=SRC_THR.pin;
 try{lucForget(CURP.id,test,own);}catch(e){}
 if(SRC_THR.active&&test(SRC_THR.active))SRC_THR.active='';
 if(pin&&test(pin.p)){SRC_THR.pin=null; SRC_THR.first=null;}
 srcThrUnwait(function(x){return test(x.p);});}
function srcMisMark(row){
 if(!row||row.mis)return; row.mis=1; if(typeof talkLog==='function')talkLog('mis',{v:row.t});
 if(CATCH.held)CATCH.held=CATCH.held.filter(function(h){return h.row!==row;});
 var p=SRC_THR.pin&&SRC_THR.first===row?SRC_THR.pin.p:''; if(p)srcThrGone(function(x){return x===p;});}
/* a correction: the turn it takes back, and the word itself, wherever it came from */
function srcTakenBack(row){
 var prev=srcCqLast(), rows=SRC_CHAT.filter(function(r){return r.w==='me'&&r!==row&&!r.mis;}).slice(-6).reverse();
 lucTaken(row.t,prev,rows.map(function(r){return r.t;})).forEach(function(i){srcMisMark(rows[i]);});
 var no=lucRead(row.t,prev).denied; if(!no.length)return;
 row.gone=no; srcThrGone(function(x){return lucDenied(x,no);});}
function srcGone(){return SRC_CHAT.filter(function(r){return r.gone;}).map(function(r){return r.gone;});}
function srcSaidText(){
 var t=ST_TEXT; SRC_CHAT.forEach(function(r){if(r.w==='me'&&r.mis&&srcPeerRowMatches(r,ST_TEXT))t=t.slice(0,r.a)+new Array(r.b-r.a+1).join(' ')+t.slice(r.b);});
 return t;}
/* WHAT THE MICROPHONE MAY HAVE GOT WRONG, 24 December. He said "what are you
   trying to get at" and CQ answered "Trying to get up." The browser hands over
   more than one hearing when it is asked to (maxAlternatives) and a score, and
   lucDoubt says whether they differ in meaning. One that answers what CQ just
   asked is taken. SRC_HEARD_NOW is what the turn being filed was heard with,
   and rides with it as a plain mark (srcModelAsk).

   THE SENTENCE IS ALWAYS KEPT, that night: it was held back until he said which
   word, he said "What do you mean?", and "I decided not to talk to her. I walked
   away. I felt small." was gone. It is his turn now whatever CQ asks. When the
   word is really needed the question stands where the reply would be
   (srcDoubtNow), and his answer puts the kept sentence right and has it
   answered. "" is only ever that answer, which is not a turn of its own. */
var SRC_DOUBT=null, SRC_HEARD_NOW=null;
/* the question about one word, where the reply to that turn would be */
function srcDoubtNow(){
 var u=srcLatestUserTurn(); if(u&&u.ask)return {key:'doubt|'+u.a, q:u.ask, w:'src'};
 /* "Shut up." is done and not discussed: his voice has already cut the line */
 if(u&&lucHush(u.t))return {key:'hush|'+u.a, q:'Okay.', w:'src'};
 if(u&&srcStopRequest(u.t))return {key:'noask|'+u.a, q:SRC_NOASK_LINE, w:'src'};
 /* "Let's choose a new thread" and nothing after it: the reply model was sent
    it and asked about the old one, so the page asks, at once. With a subject in
    it, or a sentence behind it, the reply is written like any other. */
 if(u&&srcShiftAsk(u.t)&&!/\b(?:about|on|with)\b|[.!?;]\s*\S/i.test(u.t))return {key:'shift|'+u.a, q:'Okay. What do you want to talk about?', w:'src'};
 return null;}
function srcDoubtSettle(row,now){
 var last=SRC_CHAT[SRC_CHAT.length-1]; if(srcLatestUserTurn()!==row||row.b!==ST_TEXT.length)return false;
 row.ask=''; row.heard=null;
 if(last&&/^doubt\|/.test(last.key||''))SRC_CHAT.pop();
 if(lucHeard(row.t)===lucHeard(now)||!srcTurnFix(row.t,now))stRenderKeep();
 return true;}
function srcHearFix(v,alts){
 var pend=SRC_DOUBT; SRC_DOUBT=null; SRC_HEARD_NOW=null;
 if(srcSafe(v)||srcSafe(ST_TEXT+' '+v))return v;
 var ans=pend&&performance.now()-pend.at<90000?lucDoubtAnswer(v,pend.d):''; if(ans&&srcDoubtSettle(pend.row,ans))return '';
 var src=SRC_CHAT.filter(function(r){return r.w==='src'&&r.q&&!r.mp;}).pop();
 var d=lucDoubt(alts,src?src.q:''); if(!d)return v;
 if(alts.some(function(x){return srcSafe(x.t);}))return v;
 if(d.ask&&!pend)SRC_HEARD_NOW={low:false,alt:d.alt||'',d:d};
 else if(d.low||d.alt)SRC_HEARD_NOW={low:d.low,alt:d.alt||''};
 return d.pick||v;}
function srcResultAlts(r){
 var out=[]; for(var k=0;k<(r.length||1);k++)if(r[k])out.push({t:String(r[k].transcript||''),c:typeof r[k].confidence==='number'?r[k].confidence:0});
 return out;}
/* the browser's own final, for a sentence already taken from its unfinished
   words: if it was unsure, the reply on its way was written to a guess */
function srcHearLate(alts){
 var row=srcLatestUserTurn(); if(ST_EARS.pend||!row||row.mis||(ST_EARS.said&&row.t===ST_EARS.said)||!alts.length||!SRC_MODEL.pending||srcSafe(ST_TEXT))return;
 var h=SRC_HEARD_NOW, q=SRC_DOUBT, n; srcHearFix(alts[0].t,alts); n=SRC_HEARD_NOW; SRC_HEARD_NOW=h; SRC_DOUBT=q;
 if(n&&n.low)srcMisMark(row);}
/* WHAT THE MODEL KNOWS OF THE PERSON, 22 December, the owner (mayday). Read
   where the rest of the app reads each thing, one place each, every read in its
   own try so one that fails drops its sentence and never the turn. Nothing is
   built for a blank profile (r.unread) or the safety door; a worked example
   is read and never written, so a demonstration can be talked with. And the entries' topic only while srcHistoryEntries answers,
   which is empty on the person's own no to past entries. Words only reach the
   server through srcPersonBrief (engine/srcmodel.js), name taken out. */
var SRC_BRIEF_LAST=null, SRC_BRIEF_USED=[];
/* their own older lines about who or what this turn names (srcAbout), with the day. None unless past entries are on */
function srcAboutNow(text){
 var u=srcLatestUserTurn();
 return srcAbout(text,srcMine(u),srcHistoryEntries()).map(function(r){return {t:r.t,text:lucStory(r.text)};}).filter(function(r){return !!r.text;}).filter(function(r){return typeof memShown!=='function'||memShown(r.text,text);})
  .map(function(r){var d=new Date(r.t); return {t:r.text,d:isNaN(d.getTime())?'':d.toLocaleDateString('en-GB',{day:'numeric',month:'long'})};});}
function srcPersonBriefNow(who,userText,story){
 var r=null,o={};
 if(Array.isArray(story)&&story.length)o.story=story;
 try{r=compute();}catch(e){return null;}
 if(!r||r.unread||(typeof stSafe==='function'&&stSafe()))return null;
 var T=function(f){try{f();}catch(e){}}, seat=function(b){return (typeof AV_THE==='object'&&AV_THE[b])||'';};
 /* the first token of the profile's own name only (srcPersonBrief reads one
    token again, defensively), never who.last, an email or the account */
 T(function(){var f=cqCallName();if(f)o.first=f;});
 T(function(){var v=cqFigure(r);o.cq=v;o.answering=v===null;if(v!==null&&r.tier)o.band=r.tier;});
 /* ONE READER PER FACT, 24 December (CQ design D7): the lowest laws, the
    heaviest and the last release are the cards CQ answers from (ui/hub.js) */
 T(function(){o.laws=cqCard('record').read.laws().facts.lowest;});
 /* WHOSE THE WORDS ARE, asked once (picOwn, engine/picture.js): a place they named or agreed to, a feeling they put on
    themselves, and nothing they turned down, over their own record and the entry being written. "Shame" went to
    somebody who had never said it, and he was told he was carrying it, and places went as a guess the same way */
 var P=picOwn(srcPastEntries().concat(!ST_OWN||ST_OWN===CURP?[{text:ST_TEXT,placed:stPlacedNow(),verdicts:SRC_VERDICTS}]:[]));
 var no=P.no, off=function(b){return P.off(B2K[b]);}, own=function(b){return !!P.place(B2K[b]);}, felt=P.feel;
 T(function(){o.feelings=hubHeavy().facts.feelings.filter(felt).slice(0,3);});
 T(function(){o.top=hubTopicNote();});
 /* dark until the server takes revision 3. A place or a pattern they turned down, or never named, stays out */
 T(function(){if(!SRC_BRIEF_FORMULA.on)return; var f=formulaRead(r), h=f.place; if(h&&(!own(h.b)||no.feelings[surgName(h.k)]))f.place=null; o.formula=f;});
 T(function(){var seen={};o.places=W.filter(function(n){return n.sq>0&&own(n.b);}).sort(function(a,b){return b.sq-a.sq;}).map(function(n){return seat(n.b);}).filter(function(x){if(!x||seen[x])return false;return seen[x]=1;}).slice(0,2);});
 T(function(){var pr=((CURP.avatar&&CURP.avatar.pairs)||[]).filter(function(x){return x&&typeof x.be==='string'&&x.be.trim();})[0];if(pr)o.becoming=pr.be.trim();});
 /* a real pick only: avMaskPick answers the first mask for a person who never chose one */
 T(function(){var v=CURP.ui&&CURP.ui.chmask;if(MASKS_READ.some(function(m){return m.nm===v;}))o.mask=v;});
 T(function(){var w=avQueueAll().map(avWhyNow).filter(function(x){return x&&!off(x.b)&&!no.feelings[x.t]&&(x.k==='named'||!x.t||felt(x.t));})[0];if(w){o.releasing=avWhySay(w.k==='named'||own(w.b)?w:{k:w.k,t:w.t});if(w.k!=='named'&&w.t)o.heard=w.t;}});
 /* THIS PERSON'S RELEASE, AND ALL OF IT, 24 December. This read every receipt
    in the browser and took the newest, so with two profiles on one device one
    person's release was told to CQ as the other's. rcptOf is the reader that
    asks whose. And a receipt holds a list of places: the list was looked up
    as if it were one, so a release of two or more lost its names. */
 T(function(){var x=cqCard('receipts').read.releases().facts, more=x?x.names.length-3:0; if(!x)return;
  o.lastRelease=[x.when.replace(/^on /,'')].concat(x.names.slice(0,3),more>0?['and '+(HUB_NUM[more]||'several')+' more']:[]).join(', ');});
 T(function(){if(SRC_BRIEF_WHOLE.on)o.whole=wholePerson(CURP);});
 T(function(){var k=streakRead(CURP,Date.now());if(!k||!k.run)return;
  o.practice=(k.run===1?'one day':k.run+' days')+' kept'+', today '+(k.last===k.today?'done':'not done');});
 T(function(){o.turn=firstClosed(CURP,Date.now());});
 T(function(){var rt=ritToday();if(rt&&!(typeof rvCarries==='function'&&rvCarries('ritual'))){var st=ritSteps(rt)[0];if(st)o.ritual=st.nm;}});
 T(function(){if(ftOwn())o.tests=ftBrief(CURP);});
 T(function(){var t=sumTalkStack(true);if(t&&t.indexOf('Nothing in your stack')<0)o.stack=t;});
 T(function(){var res=dlyLive(CURP,Date.now(),r),c=(res.st||[]).filter(function(x){return x&&x.k!=='why'&&x.k!=='try'&&x.text&&x.text.length<=160&&
   !Object.keys(K2BAND).some(function(k){return !own(K2BAND[k])&&new RegExp('\\b'+K2BAND[k]+'\\b','i').test(x.text);});})[0];
  /* a line that names a point is the engine's reading of where charge sat */
  if(c){if(c.src==='inferred'||/\bpoint\b/.test(c.text))o.week=c.text;else o.change=c.text;}});
 /* the past only when his words now touch it or he asks for it (srcBriefTouches) */
 var past=srcBriefAsksPast(userText), near=function(t){return past||srcBriefTouches(userText,t);};
 /* what they asked CQ to remember, only where today's words name it, and nothing
    old that names what they said no to (ui/memoryui.js) */
 T(function(){o.memory=memBriefNow(userText);});
 var shown=function(t){return typeof memShown!=='function'||memShown(t,userText);};
 T(function(){o.excerpts=srcHistoryEntries().filter(function(e){return e&&e.text&&near(e.text)&&shown(e.text);}).slice(-3).reverse().map(function(e){
  var d=new Date(e.t); return {t:e.text,d:isNaN(d.getTime())?'':d.toLocaleDateString('en-GB',{day:'numeric',month:'long'})};});});
 T(function(){if(!o.excerpts||!o.excerpts.length)o.excerpts=srcAboutNow(userText);});
 T(function(){var th=thrLive(CURP.id,Date.now()).filter(function(x){return !x.loss;})[0];if(th&&near(th.p)&&shown(th.p)){o.thread=th.p; o.threadLine=thrBriefLine(CURP.id,th,who,{now:Date.now(),may:shown});}});
 T(function(){var e=srcHistoryEntries(),l=e[e.length-1],best='',m=0;if(!l||!near(l.text))return;
  if(l&&l.bands)Object.keys(l.bands).forEach(function(k){if(K2BAND[k]&&own(K2BAND[k])&&l.bands[k]>m){m=l.bands[k];best=seat(K2BAND[k]);}});if(best)o.topic=best;});
 /* their boundaries, saboteurs and archetype, dark until the Privacy page lists them (srcBriefSelf) */
 T(function(){if(!SRC_BRIEF_SELF.on)return; var side={}, B=(CURP.purpose&&CURP.purpose.sides)||{};
  Object.keys(B).forEach(function(k){side[k]=(B[k]||[]).filter(function(l){return l&&String(l).trim()&&(typeof memShown!=='function'||memShown(l,userText));});});
  var sabs=(r.locked||[]).indexOf('sab')>=0?[]:(r.sabs||[]).filter(function(s){return !s.over&&!s.unnamed&&!(s.parts||[]).some(function(n){return off(n.b);});}).map(function(s){return surgName(s.nm);});
  var said=(CURP.sabSeed&&CURP.sabSeed.names)||[], a=hubArchetype().facts;
  o.said=userText; o.self={bounds:side,sabSaid:said,sabRead:sabs,archYes:firstArchKept(CURP),archRead:a?a.archetypes:[],archNo:archRefused(CURP)};});
 /* ONE THING PER REPLY: what the last reply used is left out, unless he said it again */
 var skip=SRC_BRIEF_USED.slice(), prev=SRC_BRIEF_LAST;
 SRC_BRIEF_LAST=srcPersonBrief(o,who,[]);
 if(skip.length&&prev){var again=srcBriefSaid(userText,prev)||[];skip=skip.filter(function(k){return again.indexOf(k)<0;});
  if(/\b(again|remind me|what do you know|you said)\b/i.test(String(userText||'')))skip=[];}
 return skip.length?srcPersonBrief(o,who,skip):SRC_BRIEF_LAST;}
/* THE HINT IS A TOPIC, NOT A SENTENCE, 21 December. The owner's recording of
   a spoken conversation: on 3 of 7 turns the model was handed the app's own
   line, "What did you do?", and said it, including straight after the
   person said "You are not listening to me." A sentence in the hint is a
   script the model reads out; the server now reads the hint as what has not
   been told yet and lets the model ask about it in its own words. So this
   sends two or three words naming the gap, the dimension srcNext picks from
   what the conversation has not covered (pushed to SRC_DK so the next turn
   moves on), with the last person named in front when there is one. The
   scripted questions still play when the model fails, srcModelLand's own
   fallback, and are not touched here. A person who is cross with Source AI,
   says it is not listening, or asks it to stop asking gets no hint at all:
   nothing is "not told yet" for someone who has just refused the question. */
var SRC_DEEP=null, SRC_DEEP_N=0;
/* a hurt being talked through (painHint, engine/painmap.js), for one profile */
var SRC_HURT=null;
function srcDeepAim(){return lucAim(srcMine(srcLatestUserTurn()),SRC_DEEP_N++);}
var SRC_TOPIC_UPSET=/\b(not listening|aren'?t listening|don'?t listen|never listen|not (even )?hearing|stop (asking|with the questions)|(don'?t|do not|quit|no need to) ask|no more questions|too many questions|quit (it|asking)|stop it)\b/i;
var SRC_TOPIC_OF={trigger:'how it started',behaviour:'what they did next',goal:'what they wanted'};
function srcModelTopic(cur,plan,text,turn,who){
 /* a turn aimed at her carries no topic and no notes: it is about her, not about them */
 if(lucAimed(text,srcCqLast())){cur.hintTopic=''; return '';}
 if(cur.hintTopic!==undefined)return cur.hintTopic;
 var t=String(text||''), act=plan&&plan.act||'', topic='';
 /* THE ANSWER TO THE OFFER, 22 December (engine/threads.js). A yes opens this
    turn with the thread as the topic, so the model asks about the thread and
    not about whatever the next angle would have been; a no or a drop it
    was written as the turn landed (srcThrTurn) and the turn is an ordinary one with no hint;
    anything else is the person moving on, which is neither. The turn is
    answered here once: awaiting is cleared on any turn. */
 if(SRC_THR.awaiting){
  var aw=SRC_THR.awaiting, ans=typeof thrAnswer==='function'?thrAnswer(t):''; if(!aw.read)srcThrTurn(t); SRC_THR.awaiting=null;
  try{
   /* the answer to "How is it now?": a short one is about the release, a long
      one is a story of its own, and neither is a yes to a thread. A no was kept
      as the turn landed (srcThrTurn) */
   if(aw.took){cur.hintTopic=ans==='no'||ans==='drop'||t.split(/\s+/).length>6?'':'how it went: '+srcModelStrip(aw.took,who).text; if(cur.hintTopic||ans)return cur.hintTopic;}
   else if(aw.back){
    if(ans==='no'||ans==='drop'){cur.hintTopic=''; return '';}
    if(t.split(/\s+/).length<=6){cur.hintTopic=srcModelStrip(aw.nm,who).text; return cur.hintTopic;}}
   else if(ans==='yes'){srcThrTold(thrAccept(aw.pid,aw.row,Date.now(),true,srcThrOff())); SRC_THR.active=aw.row.p;
    /* a thread taken up again is the pinned one, so what follows joins it and not a new row */
    SRC_THR.pin={id:aw.row.id||thrId(Date.now()),p:aw.row.p,t:Date.now()}; SRC_THR.first=null;
    cur.hintTopic=srcModelStrip(aw.row.p,who).text; return cur.hintTopic;}
   if(ans==='no'||ans==='drop'){cur.hintTopic=''; return '';}
  }catch(e){}}
 /* GO DEEPER, 24 December: the card (engine/hubintent.js) set the aim, one
    layer down on the last thing he said. Read again here because a story being
    told is not offered to the hub. */
 var rd=lucRead(t,srcCqLast()), dp=SRC_DEEP; SRC_DEEP=null;
 if(dp||rd.deep){cur.deep=true; cur.hintTopic=srcModelStrip(dp||srcDeepAim(),who).text; return cur.hintTopic;}
 /* A HURT IS ASKED ABOUT BEFORE ANYTHING IS READ INTO IT, 28 December */
 if(typeof painHint==='function'&&!srcNoAsk(cur)&&!painQuietTalk(t)){
  var pid=CURP&&CURP.id, ph=painHint(SRC_HURT&&SRC_HURT.pid===pid?SRC_HURT.st:null,t);
  SRC_HURT=ph.st?{pid:pid,st:ph.st}:null;
  if(ph.hint){cur.hintTopic=srcModelStrip(ph.hint,who).text; return cur.hintTopic;}}
 /* A HARD FEELING HE NAMED IS THE AIM, 24 December, his talk that night: "I felt small" was said three times and
    never answered. lucNamed (engine/srclucid.js) hands back his own word and what to ask about it. */
 var nm=typeof lucNamed==='function'?lucNamed(t):null;
 if(nm&&!srcNoAsk(cur)){cur.hintTopic=srcModelStrip(nm.hint,who).text; return cur.hintTopic;}
 /* a correction or a complaint with a feeling in it: that is what is asked about */
 if(rd.act&&rd.feel.length){cur.hintTopic='what they are '+(rd.feel[0].noun?'saying about the ':'')+rd.feel[0].w+(rd.feel[0].noun?'':' about'); return cur.hintTopic;}
 /* A TOPIC IS NOT SPENT ON A TURN THAT ASKS NOTHING, 22 December: when the
    reply before this one asked, the request carries ask:false (srcNoAsk)
    and the model reacts and stops, so the dimension picked below was pushed
    to SRC_DK and never put to anyone, and a later turn then reported it as
    covered. No pick, no push, no hint. Once srcNext has nothing left the
    hint is empty too, so the server is never told "not told yet" about a
    thing the person already told. */
 if(srcNoAsk(cur)||srcShiftAsk(t)){cur.hintTopic='';return '';}
 /* 24 December: the phrase plucked from this turn, or more about the one this turn just answered */
 if(SRC_PLUCK.row&&SRC_PLUCK.row===srcLatestUserTurn()&&(SRC_PLUCK.note||SRC_PLUCK.more)){
  cur.hintTopic=srcModelStrip(SRC_PLUCK.note||SRC_PLUCK.more,who).text; return cur.hintTopic;}
 var upset=act==='complain'||act==='correct'||SRC_TOPIC_UPSET.test(t.replace(/[‘’]/g,"'"))||
  (typeof srcRecoveryAct==='function'&&/^(complain|correct)$/.test(srcRecoveryAct({act:act,text:t,prev:srcCqLast()})));
 if(!upset){
  var conv=srcTalkText(), ready=null;
  try{ready=turn&&turn.seat?srcPlaceReady(srcLedgerNow(),conv,turn.seat,{passed:SRC_PASSED}):null;}catch(e){}
  if(ready&&ready.ok){topic='where they feel it in their body'; SRC_DK.push('a:body');}
  else{
   /* THE ANGLE, 22 December (engine/sourceai.js srcAngle): srcNext offered three
      dimensions in one fixed order, so every story got the same three topics
      and none about the good. srcAngle reads all nine, never repeats the side it
      came from, and goes to the joy when something good was said. The angles
      asked are kept in SRC_DK as 'a:name', which srcNext's own novelty ignores. */
   var ang=srcAngle(conv,SRC_DK.filter(function(x){return String(x).indexOf('a:')===0;}).map(function(x){return x.slice(2);}),{passed:SRC_PASSED});
   /* THE LIST QUESTION IS NOT SENT, 31 December. The next angle off a fixed list went as the hint, so the model was
      told to ask "where else it happens" after "Yeah." and followed the list and not the person (measured: 65 of 76
      calls carried one). The angle is still noted for the threads; the model is left to follow what was just said. */
   if(ang){SRC_DK.push('a:'+ang.angle); srcThrRecord(conv,t,ang.angle,who);}}}
 cur.hintTopic=topic?srcModelStrip(topic,who).text:'';
 return cur.hintTopic;}
/* THE STOCK OPENER IS CUT IN CODE, 22 December. The owner's second recording
   (AI director review): all six story replies had one shape, sympathy, then a
   restatement, then a question, and four of them opened "Sounds frustrating",
   "Sounds like" or "That's a relief" although the prompt bans "That sounds".
   A prompt is a request and a model drifts from it, so the sentence is cut
   here where it can be held.
   THE WHOLE FIRST SENTENCE GOES, not the opener phrase, 22 December (the
   narrative seat, on 26ea63118): cutting only "It sounds like" turned "It
   sounds like your boss upset you" into "Your boss upset you", which is a
   claim the person never heard hedged. A first sentence that starts with a
   stock opener (That sounds, Sounds like, It sounds like, It seems like,
   That must be, I can see how, I understand, I hear you) is removed up to
   its own full stop, question mark or exclamation mark. If nothing is left
   the reply is "Go on." and never "Tell me more". Never on the safety door.
   The new first letter is capitalised; the rest is untouched. */
var SRC_STOCK_OPEN=/^(?:that\s+sounds?|it\s+sounds?|it\s+seems?|sounds?|seems?\s+like|that must be|i can see how|i understand|i hear you)\b[^.!?]*(?:[.!?]+(?:\s+|$)|$)/i;
function srcStockCut(line){
 var t=String(line==null?'':line);
 if(typeof stSafe==='function'&&stSafe())return t;
 var m=SRC_STOCK_OPEN.exec(t); if(!m)return t;
 var rest=t.slice(m[0].length).trim();
 if(!rest)return 'Go on.';
 return rest.charAt(0).toUpperCase()+rest.slice(1);}
/* WHEN THE TURN ASKS NOTHING (ask:false to the server). Until 22 December any
   reply ending in "?" sent it, so most turns were told "do not ask a question",
   the one where he said "Ask me questions that go deep" among them. Now: what
   he last said about questions decides (stop, or ask me), and with nothing
   said it takes two asking replies in a row. One question at a time is the
   server's own line and is unchanged. Read off the thread, never off the model. */
var SRC_STOP_ASK=/\b(stop (asking|with the questions|the questions)|(don'?t|do not|quit|no need to) ask(ing)? (me|questions|any|anything)|no more questions|too many questions)\b/i;
var SRC_WANT_ASK=/\b(ask me\b|ask (some |more |better |deeper )?questions|ask better|keep asking|ask away|questions that go deep)/i;
function srcNoAsk(cur){
 if(srcStopAsked())return true;
 for(var j=SRC_CHAT.length-1;j>=0;j--){var m=SRC_CHAT[j];
  if(m.w!=='me')continue;
  if(lucHush(m.t)){if(m===srcLatestUserTurn())return true; continue;}
  var t=String(m.t||'').replace(/[\u2018\u2019]/g,"'");
  if(SRC_STOP_ASK.test(t))return true;
  if(SRC_WANT_ASK.test(t))return false;}
 /* "I don't know": one smaller question; twice running, none (srcUnsure) */
 var mine=SRC_CHAT.filter(function(r){return r.w==='me';});
 if(mine.length&&srcUnsure(mine[mine.length-1].t))return mine.length>1&&srcUnsure(mine[mine.length-2].t);
 /* he corrected it, complained or asked to go deeper: one question about him is the answer */
 var rd=srcTurnRead(); if(rd.act||rd.deep)return false;
 /* nor on a turn that names a feeling: "ask nothing" there is a person left standing with it */
 var u=srcLatestUserTurn(); if(u&&(rd.feel.length||(typeof lucNamed==='function'&&lucNamed(u.t))))return false;
 /* HE OFFERED SOMETHING, SO ONE QUESTION ABOUT IT, 24 December. After two
    questions in a row the next turn was sent "do not ask a question", whatever
    he had just said: he told it about the girl he likes and got "I'll stay with
    this thread." The rest is only for a turn that hands over nothing, a "yeah". */
 if(u&&lucCore(u.t).length>1)return false;
 /* a yes answers her: the next question follows from it, so it is never rested (his role play asks almost every turn) */
 if(u&&CQ_YES.test(String(u.t||'').trim().toLowerCase().replace(/[\u2018\u2019]/g,"'")))return false;
 var run=0;
 for(var i=SRC_CHAT.length-1;i>=0&&run<2;i--){var r=SRC_CHAT[i];
  /* the questions about a thread he put down do not count against the new one */
  if(r.w==='me'&&SRC_FROM&&r.a<SRC_FROM)break;
  if(r.w!=='src'||r===cur)continue;
  /* the greeting is a question too, but it answers nobody */
  if(!SRC_CHAT.slice(0,i).some(function(x){return x.w==='me';}))break;
  if(!/\?["'\u201d\u2019)]*\s*$/.test(String(r.q||'')))break;
  run++;}
 return run>=2;}
/* WHEN THE MODEL IS TOLD NOT TO ASK, 31 December: they asked for no questions or said stop, or their newest turn is a
   real no (or a second "I don't know"). The two-questions-running rule of srcNoAsk is not on the wire any more: it
   took the question off "My manager." and "Nothing.", which is where a person giving one word answers needs it. */
function srcAskOff(){
 var u=srcLatestUserTurn();
 return srcStopAsked()||!!(u&&(lucHush(u.t)||srcLineDeclined(srcTalkCtx({kind:'friend'}))));}
/* CQ AS A GUIDE, 25 December (engine/cqguide.js): the one instruction this turn
   goes with, and the bad replies it may not say. SRC_GUIDE is what this talk has
   used already: a hold and a repeat are named once each. It holds the turn that
   used one, so words joined to that turn (srcTurnMore) still go with it. */
var SRC_GUIDE={};
function srcGuideCtx(user,prev,guide){return {turns:srcMine(user),prev:prev,done:{hold:!!SRC_GUIDE.hold&&SRC_GUIDE.hold!==user,again:!!SRC_GUIDE.again&&SRC_GUIDE.again!==user},quiet:srcStopAsked(),guide:guide};}
/* what may stand in for a reply that was held: never a question to somebody who asked for none */
function srcGuideLine(user,gc,gh,ctx){var mum=gc.quiet||srcLineDeclined(ctx); return cqgLine(user.t,gc,gh).filter(function(l){return !(mum&&/\?/.test(l))&&srcLineOk(l,ctx);})[0]||'';}
/* ASK ME HOW IT WENT, step 7 of the spec. "I'll talk to her Friday." is asked about
   by the page, once a talk: does he want to be asked how it went. Nothing is
   written before his yes (thrTook), anything else he says keeps nothing, and
   "drop it" takes a kept one back. srcThrOffer asks it on the day. */
var SRC_TOOK={row:null};
function srcTookCur(turn){
 var u=srcLatestUserTurn(), T=SRC_TOOK, C=SRC_CHAT, prev=null, now=Date.now(), q='', it, k; if(!u)return null;
 if(T.row===u&&T.t===u.t)return /^(?:ask|listen)$/.test(turn.move)?T.cur:null;
 for(var i=C.indexOf(u)-1;i>=0&&!prev;i--)if(C[i].w==='src')prev=C[i];
 it=T.ask&&prev&&prev.key===T.ask.key&&prev.q===T.ask.q&&!(HUB.log||[]).some(function(x){return x.after===prev;})?T.ask.took:null;
 T=SRC_TOOK={row:u,t:u.t,cur:null,ask:null,kept:T.kept||''};
 if(stSafe()||showOnly()||turn.act||u.ask||u.mis)return null;
 try{
  if(it){
   /* a yes the microphone was not sure of keeps nothing */
   if(cqgYes(u.t)&&!catchMis(u)){k=srcThrTold(thrTook(CURP.id,it,now,true)).ok; if(k)T.kept=it.p; q=k?'Okay. Kept for '+it.day+'.':'It did not save.';}
   else if(/^(?:no|drop)$/.test(thrAnswer(u.t)))q='Okay.';}
  else if(T.kept&&cqgUnask(u.t)){if(srcThrTold(thrUntook(CURP.id,T.kept,now,true)).ok){q='Okay. It\u2019s gone.'; T.kept='';}}
  else if((!SRC_GUIDE.took||SRC_GUIDE.took===u)&&!(SRC_PASSED||SRC_VENT||SRC_LISTEN_PAUSE||SRC_CPRESS||catchMis(u)||srcShiftAsk(u.t)||stOfferNow())){
   var conv=srcConvText(), who=srcModelWho(CURP,authSession()), ctx=srcTalkCtx({kind:'friend'}); it=cqgTake(u.t,srcGuideCtx(u,srcCqLast()),now,srcThrOff());
   if(it&&srcModelStrip(it.p,who).text===it.p&&!srcAngleLoss(conv,parseStory(conv).hits)&&srcLineOk(it.line,ctx)){
    SRC_GUIDE.took=u; T.cur=T.ask={w:'src',key:'took|'+u.a,q:it.line,mv:turn.move,pluck:it.p,took:{p:it.p,d:it.d,day:it.day==='Tomorrow'?'tomorrow':it.day},mCtx:ctx};}}
 }catch(e){return null;}
 if(q&&srcLineOk(q,srcTalkCtx()))T.cur={w:'src',key:'took|'+u.a,q:q,mv:turn.move};
 return T.cur;}
function srcModelAsk(cur,kind,turn,plan,tries){
 var user=srcLatestUserTurn(); if(!user||!kind){srcModelReason('route_ineligible');return false;}
 var rest=lucStory(user.t);
 /* words aimed at her go to her: the stand in below is only for when she cannot be asked, 27 December, one canned line three turns running */
 if(user.t&&(!rest||(/\?$/.test(rest)&&rest.split(/\s+/).length<=3&&rest!==user.t))&&!srcSafe(user.t)&&!stSafe()&&!srcStopAsked()&&!(SRC_MODEL.state==='ready'&&srcModelConsentNow()==='yes')){
  var back=srcAimedLine(), bc=srcTalkCtx({kind:'friend'});
  if(back&&srcLineOk(back,bc)){cur.tq=cur.q; cur.q=cur.stand=back; cur.mCtx=bc; srcNoTwice(cur,user); return false;}}
 var ticket=srcPeerVoiceTicket(cur); if(!ticket)return false;
 if(SRC_MODEL.state!=='ready'||srcModelConsentNow()!=='yes'||stSafe()){
  srcModelReason(srcModelConsentNow()!=='yes'?'consent_denied':'route_ineligible');return false;}
 var controller=new AbortController();
 if(SRC_MODEL.pending)srcModelInvalidate();
 SRC_MODEL.pending=controller;
 ticket.generation=SRC_MODEL.generation; ticket.by=SRC_MODEL.by; SRC_MODEL.ticket=ticket;
 ticket.session=authSession();
 var mt=++SRC_MODEL.n; cur.mt=mt; cur.mp=true; cur.mk=kind;
 var who=srcModelWho(CURP,authSession());
 var sent=srcModelStrip(user.t,who);
 /* WHAT THE SERVER WILL TAKE, 22 December: the app's cap is SRC_MODEL_MAX_TURN
    and the server's own bound is SRC_MODEL_WIRE, which starts equal to it and
    drops to 600 the first time the server refuses a longer turn (srcModelLand).
    Past it the turn is cut at the last whole word, so a long story is still
    answered from its first part by the model and never by the device's canned
    line. */
 if(sent.text.length>SRC_MODEL_WIRE&&sent.text.length<=SRC_MODEL_MAX_TURN){
  var cutTo=sent.text.lastIndexOf(' ',SRC_MODEL_WIRE); sent.text=sent.text.slice(0,cutTo>SRC_MODEL_WIRE/2?cutTo:SRC_MODEL_WIRE).trim();}
 if(!sent.text.trim()||sent.text.length>SRC_MODEL_MAX_TURN){cur.mp=false;SRC_MODEL.pending=null;srcModelReason('route_ineligible');return false;}
 /* the one turn a v1 reply was written against: authTalk sends the model
    this current utterance and no prior turns, so srcModelLand grounds the
    v1 reply's claims about the person against exactly it. */
 ticket.sent=sent.text; srcBreathFrom(user);
 if(srcModelConsentNow()!=='yes'||ticket.generation!==SRC_MODEL.generation||
    ticket.session!==authSession()||stSafe()){
  cur.mp=false;SRC_MODEL.pending=null;srcModelReason('stale');return false;}
 /* V2 WHEN THE ROUTE IS REAL AND THE SECOND YES STANDS, ELSE EXACTLY V1,
    AS TODAY. v2ready alone is not enough: sending the turns before this one
    is the session-scope grant's own job (CQAI-003), never implied by v1's
    utterance-only yes. Either gate missing, this is the same authTalk call
    this function has always made. */
 plan=plan||srcConversationRoute('journal',sent.text,{facts:srcModelRowFacts(turn||{},cur)});
 var session=srcModelConsentSession(srcModelStored(),SRC_MODEL.by);
 var recovery=!!(plan.recovery&&SRC_MODEL.recoveryReady&&plan.modelEligible);
 /* the companion: one shape of request, and none of the old notes, hints or guides beside it */
 var fr=friendOn()&&SRC_MODEL.v2ready&&!stSafe();
 if(fr){recovery=false; friendHeard(sent.text);}
 var useV2=plan.modelEligible&&SRC_MODEL.v2ready&&(recovery||session||fr);
 if(plan.recovery&&(!recovery||!useV2)){cur.mp=false;SRC_MODEL.pending=null;srcModelReason('route_ineligible');return false;}
 /* THE SNIFFER'S TARGET RIDES WITH THE TURN, 21 December: the walk's own
    question for this turn, name and numbers stripped like the person's words,
    is what it found worth asking about. The model is told to aim at it where
    it fits; the canned question itself plays only if the model fails. */
 ticket.hint=srcModelTopic(cur,plan,sent.text,turn,who);
 ticket.guide=cqgRead(user.t,srcGuideCtx(user,srcCqLast()));
 if(ticket.guide.k==='hold'||ticket.guide.k==='again')SRC_GUIDE[ticket.guide.k]=user;
 ticket.pluck=SRC_PLUCK.note&&SRC_PLUCK.row===user?ticket.hint:'';
 ticket.tries=tries||0; ticket.retry={turn:turn,plan:plan};
 ticket.scopeSession=!!(useV2&&session);
 ticket.friend=fr?friendFields(sent.text,who):null;
 ticket.dialogue=plan.dialogue||null; // local only; never part of authTalk payload
 cur.mFriend=fr;
 cur.mRecovery=recovery;cur.mHistory=!!cur.historyGrant;
 cur.mGuide=recovery&&turn&&turn.move==='ask'?{why:turn.why,seat:turn.seat}:null;
 var recent=ticket.scopeSession?srcTalkRecent(typeof hubTalked==='function'?hubTalked(SRC_CHAT):SRC_CHAT,cur,who,SRC_MODEL.recentMax||undefined,user,SRC_FROM,recovery):[];
 recent=recent.filter(function(r){return r.speaker!=='them'||r.hub||!srcHeldOld(r.text);});
 /* SeaQ is shown her own hello, 2 January: the window starts at their first turn, so she never knew what she had
    opened with. It is the app's fixed line and goes without the name */
 if(fr&&ticket.scopeSession&&SRC_OPENED&&SRC_HELLO&&recent.length<SRC_TALK_RECENT_MAX)recent.unshift({speaker:'me',text:cqHelloSay(SRC_HELLO,'')});
 var jobs=recent.filter(function(r){return r.job!==undefined;}), told=recent.filter(function(r){return r.hub&&r.speaker==='me';});
 ticket.did=!!jobs.length&&jobs[jobs.length-1].job===true;   /* the newest job in the window has its save */
 ticket.hubText=told.map(function(r){return r.text;}).join('\n');
 // Dialogue can explain a correction, but only the surviving user evidence
 // may support a personal assertion. Earlier assistant text is not evidence.
 if(recovery){var evidence=srcRecoveryEvidence(recent,sent.text,plan.act);
  ticket.evidenceText=evidence.text;ticket.evidenceLast=evidence.last;ticket.evidenceTurns=evidence.turns;
  /* CR-04: where the server speaks conversation-claims-1, the same surviving
     turns go out as the scope a personal claim may cite, and the turn id binds
     the answer to this ticket. srcModelLand reads it back through
     srcClaimsVerdict before the line is ever drawn or spoken. The id is
     the row's own model turn number and the consent generation, both page
     local counters, so it is unique for as long as an answer could still
     land and says nothing about who asked. */
  if(SRC_MODEL.claimsReady)ticket.claims={claimsRevision:SRC_TALK_CLAIMS_REVISION,turnId:'turn-'+mt+'-'+ticket.generation,evidence:evidence.ids};}
 /* THE PERSON BRIEF, only on a server that names it, under the session yes,
    rebuilt this turn. None on a blank profile, an example or the safety door. */
 ticket.brief=null;
 if(!fr&&SRC_MODEL.briefReady&&!lucAimed(user.t,srcCqLast())&&srcModelConsentSession(srcModelStored(),SRC_MODEL.by)){
  /* THE NOTES STAY OUT OF A TURN THAT NAMES A FEELING, CORRECTS OR COMPLAINS,
     24 December: his own earlier words of this story are all that goes */
  var rn=lucRead(sent.text,srcCqLast()), tale=catchStory(srcThreadStory(recent,who),recent,who);
  /* AND WHEN IT NAMES A FEELING, WHAT THEY SAID BEFORE ABOUT THAT PERSON OR THING, 25 December (move 5 of getting CQ
     to an A): two of their own dated lines at most, and nothing the app worked out. A correction or a complaint gets none */
  if(HUB_THREAD.open&&CURP&&HUB_THREAD.open.pid===CURP.id)tale=[HUB_THREAD.open.text].concat(tale);
  var shut=rn.act||rn.deep||srcShiftAsk(sent.text)||srcPutsRight(sent.text), hurt=!shut&&srcNamesFeeling(sent.text,rn), near=hurt?srcAboutNow(sent.text):[];
  try{ticket.brief=shut||hurt?(tale.length||near.length?srcPersonBrief({story:tale,excerpts:near},who,[]):null):srcPersonBriefNow(who,sent.text,tale);}catch(e){ticket.brief=null;}}
 /* a guess goes only to a server that says it knows one from a fact; an older
    one calls every note true, so it is sent the notes without them */
 ticket.briefText=ticket.brief?(SRC_MODEL.briefGroups?ticket.brief.text:ticket.brief.sure):'';
 /* rule 44, only beside notes already going */
 var hint=ticket.briefText?srcModelStrip(cqTalkHint(recent.filter(function(r){return r.speaker!=='me';}).map(function(r){return r.text;}).concat(sent.text)),who).text:'';
 if(hint&&ticket.briefText.length+hint.length<SRC_BRIEF_MAX)ticket.briefText+=' '+hint;
 /* what CQ can do, by name, for the reply to point at (hubWant, ui/hub.js) */
 ticket.abilities=fr?ticket.friend.map.map(function(x){return x.name;}):useV2&&SRC_MODEL.wantsReady&&typeof hubAbilities==='function'?hubAbilities():[];
 srcTimingMark('modelDispatch',ticket.timing);
 srcWaitOpen(user);
 var send=function(){
  if(fr){
   /* with their stories going, the listener does the hearing */
   var pk=seaqPack(ticket.friend,sent.text,recent.map(function(r){return {speaker:r.speaker,text:r.text};}));
   if(pk.F.stories){ticket.storyText=seaqStories().stories.map(function(s){return s.text;}).join('\n'); pk.F.onFirst=function(s){srcModelFirst(ticket,mt,s);};}
   var alt=user.heard?srcModelStrip(user.heard.alt||'',who).text:'';
   return authTalk2(pk.text,plan.act,pk.recent,controller.signal,ticket.by,undefined,undefined,'',false,'',[],
    {catching:catchWants(user),hearing:!pk.F.stories&&heardWants(user),heard:user.heard?{alt:alt}:null,friend:pk.F});}
  return useV2?
  authTalk2(sent.text,plan.act,recent.map(function(r){return {speaker:r.speaker,text:r.text};}),controller.signal,ticket.by,recovery?plan.revision:undefined,ticket.claims,ticket.hint,srcAskOff()||!srcBeatFor(user).ask,ticket.briefText,ticket.abilities,
   {catching:catchWants(user),hearing:heardWants(user),picture:srcPictureSend(recent),pluck:ticket.pluck,guide:ticket.guide.k,want:srcModelStrip(ticket.guide.want,who).text,deeper:!!cur.deep,heard:user.heard?{alt:srcModelStrip(user.heard.alt||'',who).text}:null}):
  authTalk(sent.text,kind,controller.signal,ticket.by,ticket.briefText);};
 var call=send();
 // Overlap the non-billable, transcript-free voice capability check with
 // reasoning, never with a new synthesis or a typed-only turn.
 if(recovery&&useV2&&ST_WANT_LISTEN&&!STV.typed&&!srcVoiceWhyNot())
  ticket.voiceProbe=srcVoiceWarm(controller.signal);
 var land=function(r){
  if(ticket.taken)return;   /* the app's line was heard first (srcWaitTake) */
  if(SRC_MODEL.pending===controller)SRC_MODEL.pending=null;
  srcModelLand(ticket,mt,r);};
 ticket.resend=function(){SRC_MODEL.pending=controller; send().then(land);};
 call.then(land);
 return true;}
function srcModelRow(mt){
 for(var i=SRC_CHAT.length-1;i>=0;i--)if(SRC_CHAT[i].w==='src'&&SRC_CHAT[i].mt===mt)return SRC_CHAT[i];
 return null;}
function srcModelCurrent(ticket,row){
 var last=SRC_CHAT[SRC_CHAT.length-1];
 return ticket.generation===SRC_MODEL.generation&&ticket.by===SRC_MODEL.by&&
  SRC_MODEL.state==='ready'&&srcModelConsentNow()==='yes'&&ticket.session===authSession()&&
  (!ticket.scopeSession||srcModelConsentSession(srcModelStored(),SRC_MODEL.by))&&
  ticket.owner===ST_OWN&&ticket.text===ST_TEXT&&ticket.user===srcLatestUserTurn()&&!stSafe()&&
  last===row&&row.key===ticket.key;}
/* HER FIRST SENTENCE, SPOKEN WHILE SHE IS STILL WRITING. It is read by the same two checks as a whole reply and
   is said only when they cut nothing; the rest follows it when the whole reply has landed */
function srcModelFirst(ticket,mt,first){
 var row=srcModelRow(mt); if(!row||ticket.taken||ticket.early||!srcModelCurrent(ticket,row)||!ST_WANT_LISTEN||STV.typed)return;
 var line=srcModelTake(first,true), c=srcFriendCheck(line,friendSeen(ticket));
 if(!c.line||c.cuts.length||c.line!==line||line.split(/\s+/).length<4)return;
 srcWaitEnd();
 row.mp=false; row.tq=row.q; row.q=row.mq=c.line; row.mg=ticket.generation; row.mv2=true; row.mCtx={kind:'seaq'}; row.seaq=1;
 var e=ticket.early={line:c.line,ended:false,rest:''};
 srcPaint();
 var t=e.peer=srcPeerVoiceTicket(row);
 if(!t){e.ended=true; return;}
 srcTakeBreath(function(){stSrcSpeak(c.line,{peerTicket:t,kind:'model',modelContext:row.mCtx,voiceProbe:ticket.voiceProbe,onEnd:function(played){e.ended=true; e.played=played; srcModelRest(ticket,row);}});});}
function srcModelRest(ticket,row){
 var e=ticket.early; if(!e||!e.ended||!e.rest||!e.played)return;
 var rest=e.rest; e.rest='';
 var t=ST_WANT_LISTEN&&!STV.typed?srcPeerVoiceTicket(row):null;
 if(t&&srcLatestUserTurn()===ticket.user)stSrcSpeak(rest,{peerTicket:t,kind:'model',modelContext:row.mCtx});}
function srcModelLand(ticket,mt,r){
 var row=srcModelRow(mt); if(!row){srcModelReason('stale');return;}
 row.mp=false;
 var current=srcModelCurrent(ticket,row);
 if(!current){srcModelReason('stale'); if(typeof talkLog==='function')talkLog('drop',{r:r}); return;}
 srcTimingMark('modelResult',ticket.timing);
 if(r.ok)srcPictureLand(r.raw);
 var hers=friendLand(ticket,row,r);
 if(hers&&row.mp)return;   /* asked once more */
 /* a refusal was counted as offline until 18 December, so the tally said
    the network was down on every 502 the server sent on purpose */
 var fail=r.ok?null:srcModelFail(r);
 /* a refusal of a turn over 600 characters means the server still holds its
    old bound: later turns are cut to it before they go (srcModelAsk). Only the
    server's own "too long" says that, 24 December: any other failure did it
    too, and one bad minute cut every long turn to 600 until a reload */
 if(!r.ok&&SRC_MODEL_WIRE>600&&String(ticket.sent||'').length>600&&r.status===413)SRC_MODEL_WIRE=600;
 if(!r.ok)srcModelReason(r.code==='invalid_schema'?'invalid_schema':r.code==='cap'?'cap':fail.k);
 if(r.ok&&typeof r.left==='number')devSet('srcModelMonth',srcModelBudget(srcModelMonth(Date.now()),r.left,Date.now()));
 if(!r.ok&&r.code==='cap'){devSet('srcModelMonth',srcModelBudget(srcModelMonth(Date.now()),0,Date.now())); SRC_MODEL.state='capped';srcModelTell('cap',SRC_MODEL_SAY.cap);}
 else if(!r.ok&&r.code==='off'){SRC_MODEL.on=false;SRC_MODEL.state='configured-off';srcModelTell('off',SRC_MODEL_SAY.off);}
 else if(!r.ok&&r.code==='provider-changed'){
  SRC_MODEL.on=false;SRC_MODEL.by='';SRC_MODEL.state='consent-required';
  srcModelInvalidate();srcModelTell('provider',SRC_MODEL_SAY.provider);}
 else if(!r.ok&&r.code!=='cancelled')srcModelSayFail(fail);
 /* A REPLY THAT DOES NOT ARRIVE IS SAID SO, 26 December. The stand in handed a telling back to them ("Your dad
    called today.") and answered a straight question with a line about topics. Either way it did not hear them. */
 if(!r.ok&&r.code!=='cancelled'&&row.q&&!stSafe()){
  var down=srcWaitDown(row);
  if(down==='coming'){row.mp=true; return;}
  if(srcAskedTurn(ticket.user.t)){var lc=srcTalkCtx({kind:'friend'}), lost=SRC_LOST.filter(function(x){return srcLineOk(x,lc);})[0];
   if(lost){row.tq=row.q; row.q=row.stand=lost; row.mCtx=lc;}}
  else srcStand(row,true);}
 /* THE FRIEND DOOR, 21 December, owner ruling: the talk AI is a normal
    conversation. This block used to run a model reply through the claims
    verdict, the echo check, the journal plan, the v1 claim check and the
    lead join, then the whole 17 rule line check, and measured on 19 ordinary
    friend replies it threw away 9 ("That sounds frustrating." as an unsaid
    feeling word, "Oh no, I'm sorry." as a feeling of its own) and played a
    canned device line in their place, with no second try. A model reply now
    meets only srcModelTake's shape check, srcFriendCut (a "You felt X" his
    words do not back is cut, the rest stays) and the friend kind's five rules
    (engine/qcheck.js SRC_LINE_KIND). Held once, the same request goes again;
    held twice, the one neutral line stands, never a reworded copy of his
    words. The safety door and srcModelStrip are untouched. The sniffer still
    picks what to ask about: its target rides to the model as a hint
    (srcSniffHint) and its own question plays only when the model failed. */
 /* THE REPLY NAMED SOMETHING CQ CAN DO, 24 December (CQ design D2). The page is
    the truth, so the card's line or one short offer stands and the model's own
    sentences are dropped. It is CQ's own answer, so the next turn is shown it
    as one (row.hub). Any other name, or none, is a null here and the reply
    goes on below exactly as it always has. */
 var want=!hers&&r.ok&&ticket.abilities&&ticket.abilities.length&&typeof hubWant==='function'?hubWant(r.wants,ticket.abilities):null;
 if(want){row.tq=row.q; row.q=want.line; row.mq=want.line; row.mg=ticket.generation; row.mv2=true; row.hub=1; row.mCtx={kind:want.kind}; srcModelReason('accepted');}
 /* a turn that asked for something is not a story */
 var got=r.ok&&!want?catchLand(ticket.user,ticket.sent,r.raw):null;
 if(r.ok&&!want)heardLand(ticket.user,r.raw);
 var line=!hers&&!want&&r.ok&&(!row.mRecovery||r.conversationRevision===SRC_TALK_RECOVERY_REVISION)?srcModelTake(r.line,row.mRecovery):'';
 if(r.ok&&!line&&!want&&!hers){srcModelReason('invalid_schema');srcModelSayFail(srcModelFail({local:true})); srcStand(row,true);}
 var fctx=srcTalkCtx({kind:'friend'});
 if(srcAskedTurn(ticket.user.t))fctx.relax=srcExplainRelax;
 /* the brief is what the model was shown, so it is what a true personal line
    may rest on: "You let go of shame on Tuesday" was cut by srcFriendCut and
    turned into the neutral line because Tuesday and shame were in no entry.
    A number or a day in neither the brief nor his words still holds it.
    A guess is not what a line may rest on, 24 December, so only sure is:
    srcGuessCut takes out a guess that was stated, and the ones asked about are
    let through the line check after it. */
 var said0=fctx.text;
 if(ticket.briefText)fctx.text+='\n'+ticket.brief.sure;
 if(ticket.hubText)fctx.text+='\n'+ticket.hubText;
 var cuts=[], gone=function(a,b,why){var left=srcSents(b); srcSents(a).forEach(function(x){if(left.indexOf(x)<0)cuts.push({s:x,why:why});});}, held='';
 if(hers){}
 else if(line&&current){
  var was=srcStockCut(line), kept=srcFriendCut(was,fctx.text); if(was!==line)cuts.push({s:line.slice(0,Math.max(0,line.length-was.length)).trim(),why:'srcStockCut, a stock opening'});
  gone(was,kept,'srcFriendCut, a feeling his words do not back');
  if(kept){var pr=lucRead(ticket.user.t,fctx.prev); was=kept;
   kept=srcParrotCut(kept,ticket.user.t,{keep:!!((ticket.guide&&ticket.guide.k)||pr.act||pr.deep||pr.hush||pr.judged||cqgSore(ticket.user.t)||lucNamed(ticket.user.t,fctx.prev)||/\?\s*$/.test(ticket.user.t))}); /* A SENTENCE THAT NAMES WHAT THEY TOLD IS KEPT, 27 December, a real call: "You cave every time she asks." was cut
      as a repeat and the reply lost its subject. OVERRIDES the 26 December cut. Only their long telling read back
      nearly word for word still goes. */
   if(kept!==was&&!srcWordForWord(was,ticket.user.t))kept=was;
   gone(was,kept,'srcParrotCut, it said the turn back');}
  if(ticket.briefText){was=kept; kept=srcGuessCut(kept,ticket.brief,said0+(ticket.hubText?'\n'+ticket.hubText:'')); fctx.text+='\n'+ticket.briefText; gone(was,kept,'srcGuessCut, a guess said as fact');}
  /* NO SAVE, NO DONE, 24 December (CQ design D4): the model claims a job only
     when the newest one in the talk it was shown landed on the record */
  if(kept&&srcDoneClaim(kept)&&!ticket.did)kept=SRC_NOT_DONE;
  if(kept&&typeof memLand==='function')kept=memLand(kept,row);
  var gc=srcGuideCtx(ticket.user,fctx.prev,ticket.guide), gh=null;
  /* asked for no questions: one the model puts anyway is taken off */
  if(kept&&!stSafe()&&srcStopAsked()){var mute=cqBeatCut(kept,ticket.user.t); gone(kept,mute,'they asked for no questions'); kept=mute;}
  /* a reply wrong as a whole, an encyclopedia or a chore done for them, gives way whole (engine/cqdrift.js) */
  if(kept&&!stSafe()){var one2=cqOneQ(kept); gone(kept,one2,'cqDrift, a second question'); kept=one2;}
  var whole=kept&&!stSafe()?cqDriftWhole(kept,ticket.user.t):'';
  if(whole){held='cqDrift, '+whole;}
  /* only the sentence that broke a rule goes (srcReplyCut, engine/qcheck.js) */
  if(kept&&!held&&!stSafe()){
   /* a turn that corrects or complains, or asks to go deeper, is answered as a whole or not at all */
   var lr=lucRead(ticket.user.t,fctx.prev), one=!!(lr.act||lr.deep);
   var may=function(t){
    var h=cqgHold(t,ticket.user.t,gc), v; if(h)return {why:'cqgHold, '+h.why,whole:one||h.whole};
    var drift=cqDriftSent(t,ticket.user.t,srcCqLast())||cqArc(t,srcArc(row)); if(drift)return {why:'cqDrift, '+drift,whole:false};
    var inv=srcSaidNot(t,srcMine(null).join('\n')); if(inv)return {why:'srcSaidNot, '+inv,whole:false};
    var aimed=lucAimed(ticket.user.t,srcCqLast());
    if((lr.act==='complain'||aimed)&&srcSents(t).some(srcAboutSelf))return {why:'a second thing about herself',whole:false};
    /* "You did." to words aimed at her hands them something they never asked for */
    if(aimed&&srcSents(t).some(function(x){return /^(?:yes,? )?you did[.!]?$/i.test(x.trim());}))return {why:'says they asked for it',whole:false};
    if(!srcLineOk(t,fctx)){v=srcVetLine(t,fctx);
     /* rule 17 reads a named telling as a pattern claimed about them; what they told, named, is not one */
     if(!(srcNaming(t,ticket.user.t)&&(v.fails||[]).length&&v.fails.every(function(f){return f.n===17;})))return {whole:one,why:'srcVetLine, '+(v.fails||[]).map(function(f){return 'rule '+f.n+' ('+f.rule+'): '+f.why;}).join('; ')};}
    return !ticket.briefText||srcBriefGround(t,ticket.briefText,fctx.text)?'':{whole:one,why:'srcBriefGround: a number or a day that is in neither his words nor the notes'};};
   var rc=srcReplyCut(kept,may);
   if(!rc.line){held=rc.why; gh=cqgHold(kept,ticket.user.t,gc);}
   else{cuts=cuts.concat(rc.cuts); kept=rc.line;}}
  if(kept&&!held&&!stSafe()&&(kept==='Go on.'||cuts.some(function(c){return !/^srcStockCut/.test(c.why);})))kept=srcMend(kept,ticket.user.t,fctx);
  if(kept&&!held&&!stSafe()){
   row.tq=row.q; row.q=kept; row.mq=kept; row.mg=ticket.generation; row.mv2=true; row.mCtx=fctx;
   if(ticket.brief)SRC_BRIEF_USED=srcBriefSaid(kept,ticket.brief);
   if(ticket.pluck&&SRC_PLUCK.row===ticket.user&&pluckAsked(kept,ticket.pluck)){SRC_PLUCK.asked={key:row.key,q:kept}; SRC_THR.held=null;}
   row.gseat=srcGuessSeat(kept,ticket.briefText?ticket.brief:null);
   /* IT ASKED ABOUT WHAT IT HEARD, so that is a thread now (pluckArm) */
   if(got&&!ticket.pluck&&SRC_PLUCK.row===ticket.user&&pluckAsked(kept,got.quote)){
    var armed=pluckArm(SRC_PLUCK.st,got.quote);
    if(armed){SRC_PLUCK.st=armed; SRC_PLUCK.asked={key:row.key,q:kept}; SRC_PLUCK.from=ticket.user; SRC_THR.held=null;}}
   srcModelReason('accepted');}
  else{
   srcModelReason('safety_hold'); srcModelTell('held',SRC_MODEL_SAY.held);
   /* NO SECOND MODEL CALL, 21 December, measured: a held reply was asked once
      more, which put a whole second model wait (several seconds) in front of
      the one neutral line that stands anyway when the second reply is held
      too. The neutral line plays at once now. ticket.tries and retry are
      still carried, nothing else reads them. */
   row.tq=row.q; var nl=/chore done/.test(held)?CQ_CHORE_LINE:srcGuideLine(ticket.user,gc,gh,fctx)||srcFriendNeutral(ticket,fctx); row.q=nl; row.mq=nl; row.mg=ticket.generation; row.mv2=true; row.mCtx=fctx;
   /* the stand in still names a few words they gave her: "Being eaten. What happened?" */
   var few=String(ticket.user.t).trim().replace(/[.!]+$/,'');
   if(!stSafe()&&few.split(/\s+/).length<=4&&!/\?|^(?:i|i'm|i\u2019m|my|you|we|he|she|they|it|yes|yeah|no|nope|nah|okay|ok|not|nothing|maybe|sure|so|and|but|what|why|how)\b/i.test(few)&&!srcUnsure(few)&&!lucRead(ticket.user.t,fctx.prev).act&&!cqNames(row.q,ticket.user.t)){
    var nq=few.charAt(0).toUpperCase()+few.slice(1)+'. '+row.q; if(srcLineOk(nq,fctx)||srcNaming(few+'.',ticket.user.t)){row.q=nq; row.mq=nq;}}}}
 if(current)srcBeatLand(row);
 if(!current)return;
 if(typeof talkLog==='function')talkLog('reply',{r:r,row:row,line:line,kept:kept,want:want,ctx:fctx,cuts:cuts,held:held});
 srcTimingMark('lineChecked',ticket.timing);
 if(row.q)srcTimingMark('approvedText',ticket.timing);
 // The guided log records only a local fallback actually delivered, never a
 // suggested question displaced by the negotiated autonomous reply.
 if(row.mRecovery&&!row.mq&&row.mGuide&&row.ask&&row.q.indexOf(row.ask)>=0)
  srcLog(row.mGuide.why,row.mGuide.seat);
 srcPaint();
 if((want||hers)&&typeof hubCardPaint==='function')hubCardPaint();
 srcTimingMark('textShown',ticket.timing);
 /* spoken now, the line on the screen, where the offline line would have
    been spoken the moment the row was noted */
 var t2=ST_WANT_LISTEN&&!STV.typed?srcPeerVoiceTicket(row):null;
 if(ticket.early){t2=ticket.early.peer; srcModelRest(ticket,row);}
 else if(t2)srcTakeBreath(function(){stSrcSpeak(srcVoiceOwn(row),{peerTicket:t2,kind:row.mv2?'model':'talk',modelContext:row.mCtx,voiceProbe:ticket.voiceProbe});});
 /* THE ORB STOPS THINKING WHEN THE REPLY LANDS, unless a voice is about to
    carry it. A spoken reply keeps the breath through synthesis and hands off
    to the voice's own start (ui/srcface.js think, cleared on playing), so
    there is no gap between the thinking breath and the first word; a text
    reply, a held line or a failure has no voice coming, so the face rests now.
    The ceiling in think() is only the backstop for a synthesis that never
    plays. */
 if(window.SrcFace&&typeof SrcFace.think==='function'&&!(t2&&row.q))SrcFace.think(false);}
/* A TURN LANDS. The reply joins the entry on its own line, see the block
   above for why a newline and why the trailing spaces go, and the page
   reads it the way a key in the box is read: parse, then stRefresh, which
   repaints the thread. One door for a turn to land through, typed or
   spoken (see stMic), so Source AI asks and the bank fills exactly the
   same way whichever one it was. */
/* the seam package's own line for VENT, 06_DIALOGUE_TDD.md: "I'm listening."
   [No evaluation or immediate excavation.] */
var SRC_LISTENING='Go for it. I\u2019m listening.';
/* the line for Move on, once a conversation: warm, and it asks nothing,
   18 December (DECISIONS.md). It was "Cool.", then "Sure, we can move on.",
   and casual since 19 December. */
var SRC_MOVEON='Sure, let\u2019s move on.';
/* WHAT SOURCE AI SAYS TO A TURN THAT IS ONLY TALK, 31 October, read by
   srcAct and srcIntent's shift in engine/evidence.js. Before this every one
   of them got the panel's status line, "Nothing placed yet, so nothing is
   asked", or silence. Each answers what was actually said, in as few words
   as stay true, and each list runs in order so a second "can you hear me"
   is answered and never with the first answer again (srcPick).

     check  he asked whether it hears him. It says yes. It does not hand
            him the opener's question again: the greeting asked it, and
            until 18 November the first answer to "hello" and to "can you
            hear me" asked it a second time, which he heard as "it keeps
            repeating". The second line said his sentences "show up on the
            right", which has been false since the thread left the screen
            (10 and 16 November), and is gone.
     greet  a greeting back, and nothing about how Source AI is, since it
            is not anything.
     ask    what it is, said as what it does, no more than the engine
            does: it reads where what he says sits in his body and asks
            one question at a time. "find where it sits" names no place,
            which point 7 keeps for a seat he confirmed.
     brief  a yeah is an answer with nothing in it, so it asks for one
            sentence more, and never steps to the next family question
     shift  the old subject set down, his physical word for it, and the
            floor moved under it (SRC_FROM). Asking goes on, about what he
            says next.
   None holds a why, a place, a canon name or a feeling word, so each
   passes srcVetSay as written; tests/srcchat.js holds that. */
var SRC_ACT_SAY={
 check:['Yep, I can hear you.', 'I hear you, loud and clear.', 'Yep, I hear you. Go ahead.'],
 greet:['Hey.', 'Hey, good to hear from you.', 'Hey there.'],
 ask:['I’m SeaQ. I listen, and I say back what I hear.',
  'I notice what links up in what you tell me, and I ask about it.',
  'I say back what I notice. You tell me if it fits.'],
 brief:['Okay.', 'Got it.', 'Yeah, okay.'],
 shift:['Sure, set that down. What else is going on?', 'Sure. What’s on your mind?', 'Okay. What’s next?', 'Sure, set that down.'],
 /* 18 November, with the three acts and the no in engine/evidence.js and
    srcActNow. complain is the owner's own complaint, answered the way the
    package answers a correction: take it, do not argue. None names a place,
    a feeling or a why, and none asks, so each passes srcVetSay as written. */
 complain:['Yeah, I said that already. My bad.', 'Fair. I’ll drop that one.', 'Fair. I’ll quit repeating myself.'],
 thanks:['Sure thing.', 'Anytime.', 'Of course.'],
 bye:['Okay. I’m here whenever.', 'Take care.', 'See you.'],
 /* 5 December, srcAct's sorry: an apology for talking is taken and set
    down, never agreed with ("yes, you were rambling") and never pressed */
 sorry:['No need to apologize. I’m with you.', 'Nothing to apologize for.', 'All good. Take your time.'],
 reject:['Fair enough. I’ll drop it.', 'Okay, not that one.', 'Got it. Scratch that.']};
/* A listening turn does not need a task attached to it. Use the person's
   own words when we have a new grounded fragment; otherwise acknowledge the
   turn without pressing for a story, a body location or another answer.
   Explicit questions still go through the existing question gate. */
var SRC_HEARD=['Yeah.', 'I’m with you.', 'Okay.', 'Got it.', 'Right.', 'I hear you.'];
/* A person can keep talking without being asked or prompted to do so.
   These replies are acknowledgements, not instructions. Direct requests
   about the conversation still receive an answer while questions are off. */
var SRC_QUIET_HEARD=['I hear you.', 'I’m here.', 'Yeah.', 'I’m listening.'];
var SRC_QUIET_ACT={
 check:['Yep, I hear you.', 'I hear you.'],
 greet:['Hey.', 'Hi.'],
 ask:['I just go off your own words.'],
 clarify:['I just go off your own words.'],
 brief:['Okay.', 'Got it.'],
 shift:['Sure. Something new, then.'],
 complain:['I’ll leave that there.'],
 thanks:['You’re welcome.', 'Of course.'],
 bye:['Take care.'],
 sorry:['No need to apologize.'],
 reject:['Okay. Dropping that.']};
/* Reflect an explicit contrast without inventing an emotion or cause.
   A leading "but" can connect only to the immediately preceding user
   turn within the current subject. No other record is read. */
function srcPeerContrast(text,prior){
 var now=String(text||'').trim().replace(/[.!]$/,'').toLowerCase();
 var before=String(prior||'').trim().replace(/[.!]$/,'').toLowerCase();
 var intend='((?:(?:really )?(?:wanted|meant|planned|tried|hoped)|was (?:going|hoping)) to (?:stay|leave|speak(?: up)?|stop|wait|say no|say yes|ask for help|stay quiet|sleep|explain|set a boundary|tell (?:him|her|them) the truth))';
 var acted='(left|stayed|spoke|stopped|waited|said yes|said no|asked for help|stayed quiet|walked away|walked out|kept quiet|ended up leaving|stayed awake|agreed|lied|gave up)';
 var peerIntention=function(s){return s.replace(/^was (going|hoping) to /,'were $1 to ');};
 var m=new RegExp('^i '+intend+'(?:,? but (?:i )?|\\. instead,? i )'+acted+'$').exec(now);
 if(m)return 'You '+peerIntention(m[1])+', but you '+m[2]+'.';
 m=new RegExp('^i '+acted+',? but i '+intend+'$').exec(now);
 if(m)return 'You '+m[1]+', but you '+peerIntention(m[2])+'.';
 m=new RegExp('^(?:but i |instead,? i )'+acted+'$').exec(now);
 var p=new RegExp('^i '+intend+'$').exec(before);
 if(m&&p)return 'You '+peerIntention(p[1])+', but you '+m[1]+'.';
 /* Present intentions and actions remain in the present, not a past event.
    These are explicit first-person contrasts, never implied reasons. */
 var present='((?:want|hope|plan|mean|try) to (?:stay|leave|speak(?: up)?|stop|wait|say no|say yes|ask for help|stay quiet|sleep|explain|set a boundary|tell (?:him|her|them) the truth))';
 var presentAct='(stay|leave|speak(?: up)?|stop|wait|say yes|say no|stay quiet|stay awake|agree|lie|give up|walk away|keep quiet)';
 m=new RegExp('^i '+present+',? (?:but|yet) (?:i )?'+presentAct+'$').exec(now);
 if(m)return 'You '+m[1]+', but you '+m[2]+'.';
 m=new RegExp('^but i '+presentAct+'$').exec(now);
 p=new RegExp('^i '+present+'$').exec(before);
 if(m&&p)return 'You '+p[1]+', but you '+m[1]+'.';
 /* A stated obligation is a belief or feeling, not an established fact.
    Keep that distinction in the response. Only the person connects the
    two clauses, either in one turn or across an adjacent explicit "but". */
 var choice='(?:stay|leave|speak(?: up)?|stop|wait|say no|say yes|ask for help|stay quiet)';
 var constraint='((?:felt|thought) i had to '+choice+')';
 var asConstraint=function(x){return x.replace(/ i had to /,' you had to ');};
 m=new RegExp('^i '+intend+',? (?:but|yet) i '+constraint+'$').exec(now);
 if(m)return 'You '+peerIntention(m[1])+', but you '+asConstraint(m[2])+'.';
 m=new RegExp('^i '+constraint+',? (?:but|yet) i '+intend+'$').exec(now);
 if(m)return 'You '+asConstraint(m[1])+', but you '+peerIntention(m[2])+'.';
 m=new RegExp('^but i '+constraint+'$').exec(now);
 p=new RegExp('^i '+intend+'$').exec(before);
 if(m&&p)return 'You '+peerIntention(p[1])+', but you '+asConstraint(m[1])+'.';
 /* Even though and yet are explicit contrasts too, not inferred causes. */
 m=new RegExp('^i '+acted+',? even though i '+intend+'$').exec(now);
 if(m)return 'You '+m[1]+', even though you '+peerIntention(m[2])+'.';
 m=new RegExp('^i '+intend+',? yet (?:i )?'+acted+'$').exec(now);
 if(m)return 'You '+peerIntention(m[1])+', yet you '+m[2]+'.';
 /* Bounded plans with a stated object, not free-text inference. */
 var person='(?:friend|sister|brother|mother|father|partner|colleague|manager|teacher|parents)';
 var thing='(?:degree|course|project|report|assignment|book|application|training)';
 var task='(?:(?:call|text|email|visit) my '+person+'|(?:finish|complete|start) my '+thing+')';
 var plan='((?:(?:really )?(?:wanted|meant|planned|tried|hoped)|was (?:going|hoping)) to '+task+')';
 var result='(forgot|dropped out|ran out of time|missed it|put it off)';
 var perspective=function(s){return peerIntention(s).replace(/\bmy\b/g,'your');};
 m=new RegExp('^i '+plan+'(?:,? but (?:i )?|\\. instead,? i )'+result+'$').exec(now);
 if(m)return 'You '+perspective(m[1])+', but you '+m[2]+'.';
 m=new RegExp('^(?:but i |instead,? i )'+result+'$').exec(now);
 p=new RegExp('^i '+plan+'$').exec(before);
 if(m&&p)return 'You '+perspective(p[1])+', but you '+m[1]+'.';
 /* Compose bounded everyday intention/action clauses, rather than storing
    entire example sentences. Keep tense and the person's connective; the
    clause grammar deliberately excludes reported, hypothetical and
    negated actions, and does not interpret another person's behaviour. */
 var everyday='(?:rest|apologize|apologise|exercise|cook|study|work|take (?:the|a) (?:bus|train)|save money|pay the (?:rent|bill)|buy (?:groceries|food)|finish (?:the|my) (?:report|assignment|project)|take a break|go home|go for a walk|repair my bicycle|see my (?:daughter|son|child)|pick up my (?:daughter|son|child)|finish my homework|clean the kitchen|call my (?:father|mother|friend))';
 var pastEvery='(?:kept working|kept studying|changed my mind|walked|bought (?:groceries|food)|paid the (?:rent|bill)|worked late|stayed home|went home|went for a walk|took a break|spent (?:the|my) money|finished (?:the|my) (?:report|assignment|project)|broke the chain|missed the train|fell asleep|lost my phone)';
 var nowEvery='(?:keep working|keep studying|change my mind|buy (?:groceries|food)|pay the (?:rent|bill)|work late|stay home|go home|go for a walk|take a break|spend (?:the|my) money|finish (?:the|my) (?:report|assignment|project)|break the chain|miss the train|fall asleep|lose my phone)';
 var frames=[
  ['((?:wanted|meant|planned|tried|hoped|intended|was going|was hoping) to '+everyday+')','('+pastEvery+')'],
  ['((?:want|mean|plan|try|hope|intend) to '+everyday+')','('+nowEvery+')']];
 for(var j=0;j<frames.length;j++){
  var intent=frames[j][0], action=frames[j][1];
  m=new RegExp('^i '+intent+',? (but|yet) (?:i )?'+action+'$').exec(now);
  if(m)return 'You '+perspective(m[1])+', '+m[2]+' you '+perspective(m[3])+'.';
  m=new RegExp('^i '+action+',? (but|even though) i '+intent+'$').exec(now);
  if(m)return 'You '+perspective(m[1])+', '+m[2]+' you '+perspective(m[3])+'.';
  m=new RegExp('^(but|instead),? i '+action+'$').exec(now);
  p=new RegExp('^i '+intent+'$').exec(before);
  if(m&&p)return m[1]==='but'?'You '+perspective(p[1])+', but you '+perspective(m[2])+'.':'You '+perspective(p[1])+'. Instead, you '+perspective(m[2])+'.';
 }
 /* A bare negative auxiliary can refer back to the explicitly stated
    intended action. Do not resolve pronouns or guess why it did not happen.
    Bound the antecedent to one named first-person action. */
 var simplePlan='((?:wanted|meant|planned|hoped|intended) to (?:'+everyday.slice(3,-1)+'|stay|leave|speak(?: up)?|sleep|wait|say no|say yes))';
 var didNot="(didn't|did not)";
 var literalNow=now.replace(/\u2019/g,"'");
 m=new RegExp('^i '+simplePlan+',? (but|yet) i '+didNot+'$').exec(literalNow);
 if(m)return 'You '+perspective(m[1])+', '+m[2]+' you '+m[3]+'.';
 m=new RegExp('^(but|yet) i '+didNot+'$').exec(literalNow);
 p=new RegExp('^i '+simplePlan+'$').exec(before);
 if(m&&p)return 'You '+perspective(p[1])+', '+m[1]+' you '+m[2]+'.';
 /* A named plan and an adjacent negative of the same verb can be
    connected without guessing a referent. Limit the object to a named
    everyday task; no new speaker, cause, or ambiguous verb substitution. */
 var namedTask='(?:the (?:application|report|assignment|letter|form|project|book|message)|my (?:application|report|assignment|letter|form|project|book|message))';
 p=new RegExp('^i (wanted|meant|planned|hoped|intended) to (send|finish|write|read|complete|return) ('+namedTask+')$').exec(before);
 m=/^(but|yet) i (didn't|did not) (send|finish|write|read|complete|return) it$/.exec(literalNow);
 if(p&&m&&p[2]===m[3])return 'You '+p[1]+' to '+p[2]+' '+perspective(p[3])+', '+m[1]+' you '+m[2]+' '+m[3]+' it.';
 /* A present intention can be contrasted with a completed action. Keep
    their stated timing; this does not mean the intention caused the act. */
 m=new RegExp('^i '+present+',? (but|yet) i '+acted+'$').exec(now);
 if(m)return 'You '+m[1]+', '+m[2]+' you '+m[3]+'.';
 /* Reflect two stated feelings, without inventing a label or cause. */
 var affect='(?:afraid|scared|worried|anxious|sad|angry|upset|hurt|relieved|happy|glad|hopeful|disappointed|confused|calm|excited|frustrated|ashamed|guilty|lonely|overwhelmed|grateful)';
 var qualifier='(?:(?:still|also|really|a little|a bit|very) )?';
 /* Each clause has its own tense and optional stated qualifier. This
    preserves a change across time rather than forcing both feelings
    into the same tense or reading an unstated feeling into the account. */
 var feeling='((?:(?:still|also|really) )?(?:felt|was|feel|am) '+qualifier+affect+')';
 var asFeeling=function(v){return v.replace(/^(?:(still|also|really) )?(was|am) /,function(_,q,verb){
  return (q?q+' ':'')+(verb==='was'?'were ':'are ');});};
 m=new RegExp('^i '+feeling+',? (but|yet) i '+feeling+'$').exec(now);
 if(m)return 'You '+asFeeling(m[1])+', '+m[2]+' you '+asFeeling(m[3])+'.';
 m=new RegExp('^(but|yet) i '+feeling+'$').exec(now);
 p=new RegExp('^i '+feeling+'$').exec(before);
 if(m&&p)return 'You '+asFeeling(p[1])+', '+m[1]+' you '+asFeeling(m[2])+'.';
 /* Preserve the distinction between what the person said about their
    own state and the feeling they actually report, without calling it a lie. */
 var stated='(said i (?:was|am) (?:fine|okay|alright|all right|'+affect+'))';
 var asStated=function(v){return v.replace('said i was ','said you were ').replace('said i am ','said you are ');};
 m=new RegExp('^i '+stated+',? (but|yet) i '+feeling+'$').exec(now);
 if(m)return 'You '+asStated(m[1])+', '+m[2]+' you '+asFeeling(m[3])+'.';
 m=new RegExp('^(but|yet) i '+feeling+'$').exec(now);
 p=new RegExp('^i '+stated+'$').exec(before);
 if(m&&p)return 'You '+asStated(p[1])+', '+m[1]+' you '+asFeeling(m[2])+'.';
 /* Keep distinct stated events distinct: no invented causal connective. */
 var outcome='(ended up (?:leaving|staying|waiting|walking away|staying quiet))';
 m=new RegExp('^i '+intend+'\\. i '+outcome+'$').exec(now);
 if(m)return 'You '+peerIntention(m[1])+'. You '+m[2]+'.';
 m=new RegExp('^i '+outcome+'$').exec(now);
 p=new RegExp('^i '+intend+'$').exec(before);
 if(m&&p)return 'You '+peerIntention(p[1])+'. You '+m[1]+'.';
 /* For an unfamiliar object or activity, retain the actual two clauses
    rather than infer an action, cause, or feeling. This is a single-turn
    fallback only: no pronoun resolution or cross-turn inference. */
 return srcPeerClausePair(text);
}
function srcPeerClausePair(text){
 var t=String(text||'').trim().replace(/\.$/,'');
 if(!t||t.length>180||/[“”"?!;:\n\r]/.test(t))return '';
 /* Exactly one explicit connective and two self-reports. Refuse nested
    clauses or reported speech, conditionals and uncertain outcomes. */
 var pieces=t.split(/,?\s+(?:but|yet|and)\s+(?=I\s)/i);
 if(pieces.length!==2)return '';
 var a=pieces[0], b=pieces[1];
 var intention=/^I (?:want|wanted|hope|hoped|plan|planned|mean|meant|intend|intended|tried|was going|was hoping) to \S/i;
 var outcome=/^I (?:got|missed|forgot|stopped|started|finished|ended up|kept|lost|found|chose|changed|went|stayed|left|felt|feel|am|was|(?:also )?need|needed|couldn['’]t|could not) \S/i;
 var uncertain=/\b(?:if|unless|maybe|perhaps|might|would|should|whether|said|told|asked|quoted|suppose|imagine)\b/i;
 /* The generic quote fallback must not widen the established negated-action
    or nested-clause grammar. Explicit bare negatives stay with the exact
    recognizer above; a stated inability is allowed only as a simple clause. */
 var valid=function(s){
  var body=s.replace(/^I (?:could not|couldn['’]t) /i,'I ');
  return s.split(/\s+/).length<=13&&!/[,.]/.test(s)&&!uncertain.test(s)&&
   !/\b(?:but|yet|and|or|because|since|although|though|while|when|unless|not|never|no longer)\b/i.test(body)&&
   !/\b\w+n['’]t\b/i.test(body)&&! /\b(?:I|he|she|we|they)\b/i.test(body.replace(/^I\s+/i,''));
 };
 if(!intention.test(a)||!outcome.test(b)||!valid(a)||!valid(b))return '';
 /* "And" needs two explicit desires, not an invented tension. */
 if(!/,?\s+(?:but|yet)\s+I\s/i.test(t)&&!/^I (?:also )?(?:need|needed)\s/i.test(b))return '';
 return 'I hear both “'+a+'” and “'+b+'”.';
}
/* A short social check is not a plain hello. Acknowledge the person's
   courtesy without pretending to have feelings, opening a new question,
   or reading a reported conversation as a question to Source. */
function srcPeerSocialGreeting(text){
 var t=String(text||'').trim().replace(/[.!?]+$/,'').trim();
 if(!/^(?:(?:hi|hello|hey|well)[,.!]?\s+)?how are you$/i.test(t))return null;
 var a=srcAct(text);
 if(!a||a.act!=='greet')return null;
 return ['Still here, as always. What’s up with you?','Same as ever. How about you?'];
}
function srcPeerUncertainBrief(text){
 var t=String(text||'').trim().replace(/[.!]+$/,'').replace(/’/g,"'");
 var q=/^i (?:don't|do not) know( yet)?$/i.exec(t);
 if(q)return ['You don’t know'+(q[1]?' yet':'')+'.','Fair enough. You don’t know'+(q[1]?' yet':'')+'.'];
 q=/^i(?:'m| am) not sure( yet)?$/i.exec(t);
 if(q)return ['You’re not sure'+(q[1]?' yet':'')+'.','Fair enough. You’re not sure'+(q[1]?' yet':'')+'.'];
 return null;
}
/* the two answers that used to end the conversation, 19 December. Fixed
   words with nothing of the person in them, so srcVoiceFixed names them. */
var SRC_DEADEND={
 grade:['Doesn’t sound odd to me. What made you wonder?','Not odd to me. When did it start to feel that way?'],
 gradeQuiet:['Doesn’t sound odd to me.','Not odd to me.'],
 why:['Hard to say from here. When does it usually happen?','No idea yet. What tends to come right before it?'],
 whyQuiet:['Hard to say from here.','No idea yet.']};
var SRC_FIXED_MORE=[].concat(SRC_DEADEND.grade,SRC_DEADEND.gradeQuiet,SRC_DEADEND.why,SRC_DEADEND.whyQuiet);
/* Answer the direct question using its recognized cue, without new evidence or history. */
function srcPeerDirectAsk(text,quiet){
 var act=srcAct(text); if(!act||act.act!=='ask')return null;
 var cue=act.cue;
 if(/^(are you a (?:therapist|clinician))$/.test(cue))
  return ['No, I’m not a therapist or a clinician. I’m here to listen.','I’m SeaQ, not a clinician.'];
 if(/^(can you diagnose me|do you diagnose people)$/.test(cue))
  return ['No, I don’t diagnose people. I just listen to how you put things.','I don’t diagnose. I go off your own words.'];
 if(/^(why (?:do you ask|are you asking) questions)$/.test(cue))
  return ['So I understand what you mean. You can always skip one.','Just to clarify your words. You’re the one steering.'];
 if(/^(do i have to answer(?: your questions)?|can i leave that unanswered)$/.test(cue))
  return ['Nope. You can leave any question unanswered.','Not at all. You choose what to answer.'];
 if(/^(?:can i (?:correct you|disagree with you)|what if you (?:get it wrong|misunderstand me))$/.test(cue))
  return ['Of course, you can correct me. You decide what fits.','I get things wrong sometimes. You can always disagree with me.'];
 if(cue==='can i change my mind')
  return ['Of course. You can change your mind.','Sure. What fits can change.'];
 if(/^(?:can i (?:skip this question|choose not to answer)|do i need to explain)$/.test(cue))
  return ['Sure, you can leave that one unanswered.','No need. You choose whether to explain.'];
 if(cue==='can i just be quiet')
  return ['Of course. Quiet is fine. I’m here.','Sure. Quiet works.'];
 if(cue==='can i ask you to stop')
  return ['Yes, anytime. Just say stop.','Of course. You can stop me whenever.'];
 if(cue==='are you a doctor')
  return ['No, I’m not a doctor.','I’m SeaQ, not a doctor.'];
 if(cue==='are you a real person')
  return ['No, I’m software, not a person.','I’m SeaQ, not a human.'];
 if(/^(?:do you have feelings|can you feel what i feel)$/.test(cue))
  return ['No, I don’t have feelings of my own.','No. I go off your words, not feelings of my own.'];
 if(cue==='can you make decisions for me')
  return ['No, your decisions stay with you. I’m here to listen.','Your choices stay yours. I say back what you share.'];
 /* 5 December: a grade asked for, and a cause asked for (SRC_ACT_GRADE_RX,
    SRC_ACT_WHY_RX, engine/evidence.js, which mark the act's kind). Neither is given, and it is said
    plainly, in a statement, with no question back. */
 /* 19 December: both were dead ends ("I take it as you say it." and "I
    can't answer that from here."). Casual now, and with one what or when
    question back, never a why; with questions off, the statement alone. */
 if(act.kind==='grade')return quiet?SRC_DEADEND.gradeQuiet:SRC_DEADEND.grade;
 if(act.kind==='why')return quiet?SRC_DEADEND.whyQuiet:SRC_DEADEND.why;
 if(cue==='can i stop talking')return ['Sure, you choose when to stop.','Of course. You can stop whenever you want.'];
 if(/^(?:can|will) you tell me what to do$/.test(cue))
  return ['I don’t give advice. It’s your call, and I’m here while you make it.','I don’t give advice. What you do is your choice.'];
 if(/^(can you read my mind|do you know what i am thinking)$/.test(cue))
  return ['No, just your words.','Nope. I only have what you share.'];
 if(/^(are you a person|are you human|is this a person)$/.test(cue))
  return ['No, I’m software, not a person.','I’m SeaQ, not a human.'];
 if(/^(are you (a robot|a bot|ai|an ai)|is this ai|are you real)$/.test(cue))
  return ['I’m SeaQ, a program that listens to your words.','I’m software, not a person.'];
 if(/^(what (do|should) i (say|talk about|do)|what am i supposed to do)$/.test(cue))
  return quiet?['There’s no required topic.','You choose what to share.']:
   ['There’s no required topic. What happened is a fine place to start.','Anything at all. You choose what to share.'];
 return ['I’m SeaQ. I listen to what you share and say back what I notice.','I look for connections in what you write or say.','I say back what I notice, and you tell me if it fits.'];
}
/* Reflect a whole, explicitly reported everyday event instead of a
   disconnected person or verb. Restrict the clauses to known neutral
   actions and optional time qualifiers. Do not interpret motives. */
function srcPeerEvent(text){
 var t=String(text||'').trim().replace(/\.$/,'').toLowerCase();
 var time='(?: (?:today|yesterday|last night|this morning|this afternoon|this evening|on monday|on tuesday|on wednesday|on thursday|on friday|on saturday|on sunday))?';
 var person='(?:sister|brother|mother|father|manager|friend|partner|colleague|teacher|daughter|son|child|neighbor|neighbour)';
 var m=new RegExp('^my ('+person+' (?:called|came home|arrived|left|visited me|texted me)'+time+')$').exec(t);
 if(m)return 'Your '+m[1].replace(/\bme\b/g,'you').replace(/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/g,function(d){return d[0].toUpperCase()+d.slice(1);})+'.';
 var action='(?:walked home|went (?:home|to the shop|to work|to school)|finished (?:the|my) (?:report|assignment|project|homework)|made dinner|cooked dinner|missed (?:the|my) (?:train|bus)|took a break|opened the door|went for a walk|worked late|paid (?:the|my) (?:rent|bill)|picked up my (?:daughter|son|child) from (?:school|daycare)|called my '+person+')';
 m=new RegExp('^i ('+action+time+')$').exec(t);
 if(m)return 'You '+m[1].replace(/\bmy\b/g,'your').replace(/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/g,function(d){return d[0].toUpperCase()+d.slice(1);})+'.';
 return '';
}
/* Whole-clause listening. Preserve explicit events, modality, and reported
   speech. No inferred feeling, cause, advice or history. Existing exact
   contrast and event recognizers take precedence. */
/* Speech-ready language for explicit, bounded self-reports. Transform
   subject and stated modality only. The caller still vets the output
   against current evidence. Ambiguous clauses keep the older fallback. */
function srcPeerExpress(text,prior,quiet){
 var raw=String(text||'').trim().replace(/\.$/,'');
 if(!raw||raw.length>180||/["“”‘\n\r?!:;]/.test(raw))return '';
 var t=raw.replace(/’/g,"'");
 var m=/^I(?:'m| am) looking forward to ([a-z][a-z -]{0,65}),? but I will miss ([a-z][a-z -]{0,65})$/i.exec(t);
 var plain=function(v){return !/\b(?:I|you|he|she|they|we|said|told|asked|if|when|because|though|while|but|and|or|not|never|might|maybe|would|could|should)\b/i.test(v);};
 var own=function(v){return v.replace(/\bmy\b/gi,'your').replace(/\bme\b/gi,'you');};
 if(m&&plain(m[1])&&plain(m[2]))return 'You’re looking forward to '+own(m[1])+', but you will miss '+own(m[2])+'.';
 m=/^Part of me feels ([a-z][a-z -]{0,40}) and part of me (doesn't|does not)$/i.exec(t);
 if(m&&plain(m[1]))return 'Part of you feels '+own(m[1])+', and part of you doesn’t.';
 if(/^I (?:haven't|have not) (?:made a decision|decided(?: yet)?)$/i.test(t))return 'You'+(/^I haven't/i.test(t)?' haven’t':' have not')+t.replace(/^I (?:haven't|have not)/i,'')+'.';
 if(/^I (?:don't|do not) need to decide(?: how I feel)?(?: today| yet| now)?$/i.test(t))return 'You don’t need to decide'+t.replace(/^I (?:don't|do not) need to decide/i,'').replace(/\bI feel\b/gi,'you feel')+'.';
 if(/^I have a lot on my mind$/i.test(t))return 'There’s a lot on your mind.';
 if(/^It was (?:good|nice|great) to see (?:someone|them|my [a-z]+)$/i.test(t))return 'It was '+own(raw.slice(7))+'.';
 if(!quiet&&/^(?:but )?I (?:didn't|did not) get around to it$/i.test(t)){
  var p=String(prior||'').trim().replace(/\.$/,'');
  var q=/^I (hoped|meant|planned|wanted|intended) to (finish|renew|send|write|read|visit|call|return|make|start|complete) ([a-z][a-z -]{0,65})$/i.exec(p);
  if(q&&plain(q[3]))return 'You '+q[1].toLowerCase()+' to '+q[2].toLowerCase()+' '+own(q[3])+', but you didn’t get around to it.';
 }
 return '';
}
/* Explicit relationships: preserve time, attribution and stated intention/output.
   No inferred cause, condition, emotion or decision. */
function srcPeerRelation(text){
 var raw=String(text||'').trim().replace(/\.$/,'');
 if(!raw||raw.length>180||/[."“”‘\n\r?!:;]/.test(raw))return null;
 var t=raw.replace(/’/g,"'");
 var affect='(?:worried|afraid|upset|sad|angry|relieved|calm|calmer|happy|glad|ready|excited|tired|frustrated|disappointed|confused|hopeful)';
 var action='(?:stay|leave|wait|speak up|stay quiet|go home|rest|work|study|ask for help|take a break|say no|say yes|make a decision)';
 var person='(?:sister|brother|mother|father|friend|partner|colleague|manager|teacher|daughter|son|child|neighbor|neighbour)';
 var r=function(kind,line){return {kind:kind,line:line};}, m=function(p){return new RegExp(p,'i').exec(t);};
 var q=m('^I used to (want to|feel) ('+action+'|'+affect+'),? (?:but )?now I (want to|feel) ('+action+'|'+affect+')$');
 if(q&&q[1].toLowerCase()===q[3].toLowerCase()){
  var v=q[1].toLowerCase(), valid=new RegExp('^'+(v==='feel'?affect:action)+'$','i');
  if(valid.test(q[2])&&valid.test(q[4])&&q[2].toLowerCase()!==q[4].toLowerCase())return r('contrast','You used to '+v+' '+q[2]+'. Now you '+v+' '+q[4]+'.');
 }
 q=m('^I (was|felt) ('+affect+') (earlier|yesterday|this morning|last night),? (?:but )?now I (am|feel) ('+affect+')$');
 if(q&&q[2].toLowerCase()!==q[5].toLowerCase())return r('contrast','You '+(q[1].toLowerCase()==='was'?'were':'felt')+' '+q[2]+' '+q[3]+'. Now you '+(q[4].toLowerCase()==='am'?'are':'feel')+' '+q[5]+'.');
 q=m('^I said I was (fine|okay|all right|alright),? (?:when|but) I was actually ('+affect+')$');
 if(q)return r('contrast','You said you were '+q[1]+', but you were actually '+q[2]+'.');
 q=m("^I told myself I(?:'d| would) ("+action+"),? then I (couldn't|could not) (get a word out|say anything|speak up|say no|leave|ask for help)$");
 if(q)return r('contrast','You told yourself you’d '+q[1]+', then you '+q[2]+' '+q[3]+'.');
 var task='(?:the|my|a) (?:application|report|project|assignment|letter|form|message|book|course|essay|document)';
 var duration='(?:all week|all day|for (?:one|two|three|four|five|six|seven|several|a few) (?:days|weeks|hours)|until today)';
 q=m('^I finally (sent|finished|completed|submitted|returned|wrote) ('+task+') after putting it off ('+duration+')$');
 if(q)return r('contrast','You finally '+q[1]+' '+q[2].replace(/\bmy\b/gi,'your')+' after putting it off '+q[3]+'.');
 q=m('^Part of me wants to ('+action+') (and|but) part of me wants to ('+action+')$');
 if(q&&q[1].toLowerCase()!==q[3].toLowerCase())return r('contrast','Part of you wants to '+q[1]+', '+q[2].toLowerCase()+' part of you wants to '+q[3]+'.');
 q=m('^My ('+person+') (said|told me) (he|she|they) (felt|was|were) ('+affect+')$');
 if(q)return r('whole','Your '+q[1]+' '+q[2].replace(/\bme\b/gi,'you')+' '+q[3]+' '+q[4]+' '+q[5]+'.');
 q=m('^My ('+person+') asked me if I (was|felt) ('+affect+')$');
 if(q)return r('whole','Your '+q[1]+' asked you if you '+(q[2].toLowerCase()==='was'?'were':'felt')+' '+q[3]+'.');
 q=m('^(He|She|They) asked me if I (was|felt) ('+affect+')$');
 if(q)return r('whole',q[1].charAt(0).toUpperCase()+q[1].slice(1).toLowerCase()+' asked if you '+(q[2].toLowerCase()==='was'?'were':'felt')+' '+q[3]+'.');
 var topic='(?:the|my) (?:timing|task|noise|person|report|letter|meeting|call|appointment|conversation|decision|schedule|plan|message|work)';
 q=m("^It(?:'s| is) more about ("+topic+") than ("+topic+")$");
 if(q&&q[1].toLowerCase()!==q[2].toLowerCase())return r('whole','For you, it’s more about '+q[1].replace(/\bmy\b/gi,'your')+' than '+q[2].replace(/\bmy\b/gi,'your')+'.');
 q=m('^I was talking about ('+topic+')$');
 if(q)return r('whole','You were talking about '+q[1].replace(/\bmy\b/gi,'your')+'.');
 q=m('^My ('+person+') called,? and I talked with (him|her|them) for (an hour|a few minutes|two hours|half an hour)$');
 if(q)return r('whole','Your '+q[1]+' called, and you talked with '+q[2]+' for '+q[3]+'.');
 return null;
}
/* Link only the immediately preceding committed self-report with an
   explicit continuation. No pronoun resolution, inferred cause or history. */
function srcPeerAdjacentRelation(text,prior){
 var a=String(prior||'').trim().replace(/\.$/,''), b=String(text||'').trim().replace(/\.$/,'');
 if(!a||!b||a.length+b.length>178||/[."“”‘\n\r?!:;]/.test(a)||/[."“”‘\n\r?!:;]/.test(b))return null;
 if(!/^(?:(?:but )?now I |then I |but I was actually )/i.test(b))return null;
 var q=srcPeerRelation(a+', '+b.charAt(0).toLowerCase()+b.slice(1));
 return q&&q.kind==='contrast'?q:null;
}
/* A STANCE THE PERSON STATED, SAID BACK TO THEM, 4 December. The owner's six
   sentences ("I have stage fright", "my dad spanked me", "I'm afraid of
   heights", "I don't like clowns", "I never really liked going to the gym",
   "I don't know how to beat my negotiator") went to the generic pool, "I
   hear you.", on every turn, because every composer above keys off a closed
   set of neutral events and plain intentions, and srcPeerWhole's own guards
   refuse "not", "never", "when" and "because", which is how people say what
   they fear, dislike, cannot do, or what was done to them. Probed one by one
   through srcPeerContrast, srcPeerRelation, srcPeerEvent and srcPeerWhole,
   all six came back empty; "afraid of heights" alone was heard, as a seat.

   This recognises those frames by their grammar, never by their nouns, so a
   reworded sentence lands the same way: a fear or dread stated by the
   person, a dislike or an inability ("don't", "can't", "never really"), a
   named condition they have ("stage fright", "a fear of", "a hard time"),
   something that does a thing to them ("X scares me", "X makes my stomach
   drop"), something done to them by a named person in their life ("my dad
   spanked me"), and a "whenever I X, Y" pairing. It says the clause back in
   the second person and adds nothing: no feeling they did not name, no
   cause they did not give, no history, no advice. A "because" they said is
   kept because it is theirs.

   What it refuses on purpose. "I am" and "I have" are open only to a closed
   list of fear words and of conditions, because flipping the person on any
   copula says "You're worthless." back to someone who wrote "I'm
   worthless", which reads as agreeing with them. Anything addressed to
   "you" or "we", any reported speech or thought ("said", "told", "think"),
   any hedge or condition ("maybe", "if", "unless"), and a dislike aimed at
   themselves are left to the older listeners. The caller still vets the
   line (srcVetSay) against the person's own words. */
function srcPeerStance(text){
 var raw=String(text||'').trim().replace(/[.]+$/,'');
 if(!raw||raw.length>160||/["“”‘\n\r?!:;]/.test(raw))return '';
 var t=raw.replace(/’/g,"'").replace(/\s+/g,' ');
 if(/\b(?:you|your|yours|yourself|we|us|our|ours)\b/i.test(t)||
    /\b(?:said|says|told|tell|tells|asked|asks|think|thinks|thought|wonder|wondered|believe|believed|pretend|pretended|might|maybe|perhaps|probably|if|unless|although|though|feel like|felt like|as if)\b/i.test(t))return '';
 var lead='(?:(?:when i was (?:little|a kid|a child|young|younger|small|a teenager)|as a (?:kid|child|teenager)|growing up|ever since i was (?:little|a kid|a child|young)),? )?';
 var adv='(?:(?:really|so|very|pretty|kind of|kinda|a bit|a little|always|still|just|honestly|actually|totally|seriously|absolutely|genuinely|truly) )*';
 var tail="[a-z0-9][a-z0-9' ,-]{0,90}";
 var fear='(?:afraid|scared|terrified|frightened|nervous|anxious|petrified|uneasy)';
 var cond="(?:(?:really |pretty |so |such )?(?:bad|terrible|awful|serious|severe|crippling|major|real|horrible|some|a lot of) )?(?:stage fright|social anxiety|(?:a )?(?:fear|phobia|terror|dread) of "+tail+"|anxiety(?: about "+tail+")?|nerves(?: about "+tail+")?|panic attacks(?: "+tail+")?|(?:a )?(?:hard|tough|difficult) time "+tail+"|trouble "+tail+"|(?:a|an) (?:problem|issue|thing) (?:with|about) "+tail+")";
 var person='(?:dad|father|mom|mum|mother|parents|stepdad|stepmom|stepmum|stepfather|stepmother|grandfather|grandmother|grandma|grandpa|granddad|nan|brother|sister|uncle|aunt|cousin|teacher|coach|boss|manager|ex|husband|wife|partner|boyfriend|girlfriend|friend|friends|babysitter|neighbou?r|family|classmates)';
 var self=/\b(?:myself|my life|being alive|living|existing)\b/i;
 var m=function(p){return new RegExp('^'+p+'$','i').exec(t);}, q;
 var ok=false;
 /* A FEAR DENIED, AND A FEAR THAT IS SOMEONE ELSE'S, 5 December. "I am not
    afraid of heights." was asked about as the person's own fear and "My
    sister is afraid of heights." came back "You said “My sister”." The
    sniffer already reads both right (the first negated, the second not the
    writer's, so neither seats); nothing here said them back. Each is said
    back as stated, the no kept and the owner kept: "You’re not afraid of
    heights.", "Your sister is afraid of heights." A fear only, the closed
    list, and the other person only from the closed list of people. */
 var fearAt='(?: (?:of|to|about|around|on|in|at|before|with|when|whenever|every time) '+tail+')?';
 if(m(lead+'i(?:\'m| am| was| feel| felt| get| got) (?:(?:not|never|no longer) )?'+adv+fear+fearAt))ok=true;
 else if(m(lead+'my '+person+' (?:is|was|gets|got|has always been|has been|feels|felt) (?:(?:not|never) )?'+adv+fear+fearAt))ok=true;
 else if(m(lead+'i(?: have| had|\'ve got| have got| get| got) '+adv+cond))ok=true;
 else if((q=m(lead+'i(?:\'ve| have)? '+adv+'(?:don\'t|do not|didn\'t|did not|can\'t|cannot|can not|couldn\'t|could not|never) (?:really |ever |even |actually |quite |truly )?(?:like|liked|love|loved|enjoy|enjoyed|trust|trusted|stand|handle|deal with|know how to|knew how to|figure out how to|understand|understood|bring myself to|say no to|stop|beat|face|cope with|fit in(?: with| at)?|feel (?:safe|comfortable|at ease)(?: with| around| at| in)?) ('+tail+')'))&&!self.test(q[1]))ok=true;
 else if((q=m(lead+'i '+adv+'(?:hate|hated|dread|dreaded|avoid|avoided|loathe|loathed|despise|despised|can\'t stand|resent|resented) ('+tail+')'))&&!self.test(q[1]))ok=true;
 else if(m('(?:even )?(?:the |a |an |my |all |any |those |these |that |this )?[a-z][a-z\'-]*(?: [a-z][a-z\'-]*){0,5} (?:has |have |always |still |really |just |kind of |kinda )*'+
   '(?:(?:scares?|scared|frightens?|frightened|terrif(?:y|ies|ied)|bother(?:s|ed)?|upset(?:s)?|gets? to|got to) me|(?:freak|creep|stress)(?:s|es|ed)? me out|(?:makes?|made) me [a-z]+|(?:makes?|made) my [a-z]+ [a-z]+)(?: '+tail+')?'))ok=true;
 else if(m(lead+'my '+person+' (?:used to |would |always |often )?[a-z]+(?: at| on)? me(?: '+tail+')?'))ok=true;
 /* MY X DOES Y, 19 December: "My negotiator always wins." fell through to
    "Yeah." A thing of theirs doing something, said back as theirs: "Your
    negotiator always wins." Not a person from the list (they have their own
    shapes above), and a present tense verb only. */
 else if(m(lead+'my (?!'+person+'\\b)[a-z][a-z\'-]*(?: [a-z][a-z\'-]*)? (?:always |never |usually |still |just |often |keeps )?[a-z]+s(?: '+tail+')?'))ok=true;
 /* A SHORT FRAGMENT, A COMMA, THEN WHAT THEY HAVE OR ARE, 19 December:
    "Stage fright again, I have a talk next week." is said back joined, "Stage
    fright again, and you have a talk next week." */
 else if((q=/^([a-z][a-z' -]{1,40}), (i(?:'m| am| was| have| had|'ve| got| need| want) [a-z].*)$/i.exec(t))&&q[1].split(' ').length<=5&&
   !/\b(?:i|my|he|she|they|it|is|was|and|but)\b/i.test(q[1]))return srcPeerStanceSay(q[1]+', and '+q[2]);
 else if((q=/^(every time|whenever) i (.+?),? (i|my [a-z]+) ([a-z].*)$/i.exec(t))){
  /* split at the last second subject, so "whenever I see my dad my hands
     shake" is "whenever you see your dad, your hands shake" and not cut at
     the first "my" */
  var at=Math.max(t.toLowerCase().lastIndexOf(' my '),t.toLowerCase().lastIndexOf(' i '));
  if(at>q[1].length+3){
   var head=t.slice(0,at).replace(/,$/,''), rest=t.slice(at+1);
   if(/^(?:i|my [a-z]+) [a-z]/i.test(rest)&&!/\b(?:said|told|asked)\b/i.test(rest))return srcPeerStanceSay(head+', '+rest);}
 }
 return ok?srcPeerStanceSay(t):'';
}
/* the person, moved to the second person and nothing else; "I was" before
   "I", so the verb moves with the subject */
function srcPeerStanceSay(t){
 var s=String(t).replace(/\bI'm\b/gi,'you’re').replace(/\bI am\b/gi,'you are').replace(/\bI was\b/gi,'you were')
  .replace(/\bI've\b/gi,'you’ve').replace(/\bI'd\b/gi,'you’d').replace(/\bI'll\b/gi,'you’ll')
  .replace(/\bmyself\b/gi,'yourself').replace(/\bmine\b/gi,'yours').replace(/\bmy\b/gi,'your').replace(/\bme\b/gi,'you')
  .replace(/\bI\b/g,'you').replace(/(^|\s)i(?=\s)/g,'$1you').replace(/'/g,'’');
 return s.charAt(0).toUpperCase()+s.slice(1)+'.';
}
/* NEVER A BARE "YEAH." TO A TURN THAT SAID SOMETHING, 20 December. Every
   composer above keys off a closed set of verbs and frames, so "I wanted to
   repair the clock.", "I wanted to say no." and "Now I feel excited about
   the exhibition." matched none of them and were answered "Yeah.", ten of
   the fifty one replies in tools/talkbase.js's frozen cohort, which is the
   owner's "it misses what I say" in its plainest form. This is the last
   listener before the acknowledgement pool: the turn itself, moved to the
   second person by srcPeerStanceSay and nothing else, so "You wanted to say
   no." Where flipping the person would change what the line means it is
   quoted instead, word for word: a self description on a copula ("I'm
   worthless" said back as "You're worthless." reads as agreeing, the reason
   srcPeerStance keeps its own closed lists), anything addressed to "you" or
   "we", and any sentence that does not start with the person. A question, a
   quote mark, a line over sixteen words or a safety turn gets nothing here,
   and the caller still reads the line through srcVetSay and srcLineOk, so
   every point a said line answers to holds exactly as before. */
var SRC_PLAIN_MAXW=16;
function srcPeerPlain(text){
 var raw=String(text||'').trim().replace(/[.!]+$/,'').replace(/\s+/g,' ');
 if(!raw||/["“”‘\n\r?:;]/.test(raw)||srcSafe(raw))return '';
 if(raw.split(' ').length>SRC_PLAIN_MAXW)return '';
 var t=raw.replace(/^(?:(?:so|well|okay|ok|and|actually|honestly|anyway|um|uh),? )+/i,'').replace(/’/g,"'");
 if(!t)return '';
 var quote='I hear you: “'+raw.replace(/'/g,'’')+'”.';
 if(/\b(?:you|your|yours|yourself|we|us|our|ours)\b/i.test(t))return quote;
 if(!/^(?:(?:now|then|but|and) )?I\b/i.test(t))return quote;
 if(/\bI(?:'m| am| was)\s+(?!\w+ing\b)/i.test(t))return quote;
 return srcPeerStanceSay(t);}
function srcPeerWhole(text,prior,quiet){
 var raw=String(text||'').trim().replace(/\.$/,'');
 if(!raw||raw.length>180||/["“”‘\n?!:;]/.test(raw))return '';
 /* a clause the guard below refuses may still be a stance the person
    stated, see srcPeerStance; every other line keeps the older guard */
 if(/\b(?:because|unless|although|when|if|while|as though)\b/i.test(raw)&&!/^(?:my \w+|he|she|they) asked me if i /i.test(raw))return srcPeerStance(raw);
 var t=raw.replace(/’/g,"'");
 var noun='(?:(?!and\\b|but\\b|or\\b|i\\b|he\\b|she\\b|they\\b|we\\b|you\\b|said\\b|asked\\b|told\\b|not\\b|never\\b|might\\b|maybe\\b)[a-z][a-z-]*)(?: (?:(?!and\\b|but\\b|or\\b|i\\b|he\\b|she\\b|they\\b|we\\b|you\\b|said\\b|asked\\b|told\\b|not\\b|never\\b|might\\b|maybe\\b)[a-z][a-z-]*)){0,5}';
 var match=function(pattern){return new RegExp(pattern,'i').test(t);};
 var relation=!quiet?srcPeerRelation(raw):null;
 if(relation&&relation.kind==='whole')return relation.line;
 var express=srcPeerExpress(raw,prior,quiet);
 if(express)return express;
 var quote=function(s){return 'I hear you: “'+s+'”.';};
 var safeClause=function(s){return !/\b(?:said|asked|told|thought|wondered|might|maybe|probably|could|would|should|not|never|he|she|they|we|you|his|her|their)\b/i.test(s)&&!/\b\w+n['’]t\b/i.test(s);};
 var say=function(s){return s.replace(/^I was\b/i,'You were').replace(/^I\b/i,'You').replace(/\bmy\b/gi,'your').replace(/\bme\b/gi,'you').replace(/\bI\b/g,'you')+'.';};
 if(match('^my '+noun+' (?:said|told me) (?:he|she|they) (?:felt|was|were|had|wanted|needed) '+noun+'$')||match('^my '+noun+' asked me if i (?:was|felt|had|wanted|needed) '+noun+'$'))return quote(raw);
 if(match('^my '+noun+' (?:stopped by|came over|dropped by|visited|called|texted|arrived|left)(?: (?:for (?:a few minutes|a while|an hour)|today|yesterday|last night|this morning|this evening))?$')&&safeClause(t))return 'Your '+raw.slice(3)+'.';
 if(/^(?:I(?:'m| am) looking forward to |I (?:look forward to|want|hope|feel|like) |Part of me (?:feels|wants|is) )/i.test(t)&&/(?:,? but I (?:will|also|still|feel|want|hope|miss|don't|do not) | and part of me (?:doesn't|does not|feels|wants|is)(?: |$))/i.test(t)&&!/\b(?:said|asked|told|he|she|they|we|you)\b/i.test(t))return quote(raw);
 var uncertain=srcPeerUncertainBrief(raw);
 if(uncertain)return uncertain[0];
 if(/^(?:I (?:haven't|have not) (?:made a decision|decided(?: yet)?)|I (?:don't|do not) (?:need to decide(?: how I feel)?(?: today| yet| now)?|know(?: yet)?)|I(?:'m| am) not sure(?: yet)?)$/i.test(t))return quote(raw);
 if(match('^I (?:might|may|can) (?:call|visit|finish|do|start|return|send|write|try|take|go to|make|renew|read|check) '+noun+'$'))return say(raw);
 if(match('^I (?:was|felt) not '+noun+'$'))return say(raw);
 var action='(?:got home(?: late| early)?|came home(?: late| early)?|made '+noun+'|cooked '+noun+'|baked '+noun+'|finished '+noun+'|returned '+noun+'|walked '+noun+'|went to '+noun+'|picked up '+noun+'|read '+noun+'|sent '+noun+'|wrote '+noun+'|took '+noun+'|missed '+noun+'|opened '+noun+'|closed '+noun+')';
 if(match('^I '+action+'(?: and (?:I )?'+action+')?$')&&safeClause(t))return say(raw);
 var intention='I (?:hoped|meant|planned|wanted|intended) to (?:finish|renew|send|write|read|visit|call|return|make|start|complete) '+noun;
 if(match('^(?:'+intention+'|I ended up (?:returning|making|finishing|writing|sending|taking|going to|reading) '+noun+')$')&&safeClause(t))return say(raw);
 if(match('^'+intention+',? but I (?:ran out of time|forgot|got distracted|missed it)$')&&safeClause(t))return say(raw);
 if(match('^(?:the|my) '+noun+' was late and I missed '+noun+'$')&&safeClause(t)){
  var line=say(raw);
  return line.charAt(0).toUpperCase()+line.slice(1);
 }
 if(/^(?:It was (?:good|nice|great) to see (?:someone|them|my [a-z]+)|I was talking about (?:the|my) [a-z][a-z-]*(?: [a-z][a-z-]*){0,4}|It(?:'s| is) more about .+ than .+)$/i.test(t)&&!/\b(?:said|asked|told|you|we|he|she|they)\b/i.test(t))return quote(raw);
 if(!quiet&&/^(?:but )?I (?:didn't|did not) get around to it$/i.test(t)&&new RegExp('^'+intention+'\\.?$','i').test(String(prior||'')))return 'You mentioned “'+prior.replace(/\.$/,'')+'”, and now “'+raw+'”.';
 /* last, so every shape above keeps the line it always gave */
 return srcPeerStance(raw);
}
/* A quiet response can reflect only the latest neutral, committed turn.
   Never use previous turns, evidence seats or a new question here. */
function srcPeerQuietCurrent(){
 var row=srcLatestUserTurn();
 if(!row||srcSafe(row.t)||srcHear(row.t,null).seats.length)return '';
 var line=srcPeerEvent(row.t)||srcPeerWhole(row.t,'',true);
 return line&&srcVetSay(line,{text:row.t,ledger:evLedger(row.t,[],{})},null).ok?line:'';
}
/* A neutral turn must not echo the earlier seat's own cue through a
   whole-clause or fragment fallback. Compare complete normalized words;
   keep unrelated current-turn reflections and the ordinary listening pool. */
function srcPeerDropEarlierWords(heardLines,words){
 if(!heardLines.sp||!heardLines.lines.length)return heardLines;
 var norm=function(s){return ' '+String(s||'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()+' ';};
 var line=norm(heardLines.lines[0]);
 var collision=(words||[]).some(function(w){var term=norm(w);return term.trim()&&line.indexOf(term)>=0;});
 return collision?{lines:heardLines.lines.slice(1),sp:''}:heardLines;
}
/* Speak a supported, explicit clause pair as conversation rather than
   reading two quotations aloud. The existing recognizer owns acceptance.
   Ambiguous address, nested speech or perspective stays verbatim. */
function srcPeerSpeakableContrast(text,peer){
 if(!peer||peer!==srcPeerClausePair(text))return peer;
 var raw=String(text||'').trim().replace(/\.$/,'');
 var pair=/^(I .+?),?\s+(but|yet|and)\s+(I .+)$/i.exec(raw);
 if(!pair)return peer;
 var a=pair[1], b=pair[3];
 var ambiguous=/\b(?:you|your|yours|yourself|he|she|they|we|him|her|them|his|their|our|us|myself|ourselves|themselves|himself|herself|say|said|tell|told|ask|asked|think|thought|wonder|wondered|believed|knew|heard|saw|felt like|feel like|as if)\b/i;
 if(ambiguous.test(a)||ambiguous.test(b)||/\bI\b/i.test(a.slice(2))||/\bI\b/i.test(b.slice(2)))return peer;
 var person=function(v){
  return v.replace(/^I was\b/i,'you were').replace(/^I am\b/i,'you are')
   .replace(/^I\b/i,'you').replace(/\bmy\b/gi,'your').replace(/\bme\b/gi,'you');
 };
 var first=person(a);
 return first.charAt(0).toUpperCase()+first.slice(1)+', '+pair[2].toLowerCase()+' '+person(b)+'.';
}

/* A local discourse representation. Parse an explicit self-report into a
   proposition (speaker, stance, time, polarity, topic, task, stage).
   This is a small grammar, not a lookup table of complete replies. Open
   topic spans are copied, never guessed. No diagnosis, inferred cause,
   private history or ungrounded referent. The current entry is the limit.
   An unresolved or ambiguous phrase returns no proposition. */
function srcPeerDiscourseFrame(input){
 var raw=String(input||'').trim().replace(/\.$/,'').replace(/’/g,"'");
 if(!raw||raw.length>180||/["“”‘\n\r.!?:;]/.test(raw))return null;
 var words=raw.split(/\s+/), low=words.map(function(w){return w.toLowerCase();});
 var at=0, time='';
 if(low[0]==='now'){time='now';at++;}
 if(low[at]!=='i')return null;at++;
 if(low[at]==='now'){if(time)return null;time='now';at++;}
 var verb=low[at++], polarity='positive', stance='', stage='', topic='', task='', affect='', gerund='';
 // Explicit negative auxiliaries are part of the proposition, not a cue
 // that can be dropped during realization. Do not double-negate.
 var auxiliaryNegative=false;
 if((verb==="don't"||verb==="didn't")&&low[at]==='feel'){
  auxiliaryNegative=true;polarity='negative';verb=verb==="didn't"?'felt':'feel';at++;
 }else if((verb==='do'||verb==='did')&&low[at]==='not'&&low[at+1]==='feel'){
  auxiliaryNegative=true;polarity='negative';verb=verb==='did'?'felt':'feel';at+=2;
 }
 var span=function(start,end){
  var w=words.slice(start,end), l=low.slice(start,end);
  if(!w.length||w.length>8||w.some(function(x){return !/^[a-z][a-z-]*$/i.test(x);}))return '';
  if(l.some(function(x){return /^(i|you|your|yours|he|she|they|we|him|her|them|his|their|our|us|me|myself|itself|and|but|or|yet|if|when|because|unless|although|while|who|which|that|said|says|asked|told|think|thought|wonder|believe|not|never|maybe|might|could|would|should|always|everyone|nobody)$/.test(x);}))return '';
  return w.join(' ');
 };
 var key=function(v){return v.toLowerCase();};
 var say=function(v){return v.replace(/\bmy\b/gi,'your');};
 if(verb==='felt'||verb==='feel'){
  var about=low.indexOf('about',at);
  if(about<0)return null;
  var states=low.slice(at,about);
  if(states[0]==='not'){if(auxiliaryNegative)return null;polarity='negative';states.shift();}
  if(states.length===2&&/^(more|less|still|very)$/.test(states[0])){}
  else if(states.length!==1)return null;
  if(!/^(afraid|angry|anxious|ashamed|calm|confident|confused|disappointed|excited|frustrated|glad|grateful|guilty|happy|hopeful|nervous|overwhelmed|relieved|sad|secure|tense|uncertain|uneasy|unsure|upset|worried)$/.test(states[states.length-1]))return null;
  topic=span(about+1,words.length);if(!topic||/^(it|this|something|anything)$/i.test(topic))return null;
  affect=states.join(' ');
  return {kind:'affect',speaker:'self',time:time,tense:verb==='felt'?'past':'present',polarity:polarity,affect:affect,topic:key(topic),spokenTopic:say(topic)};
 }
 // A bounded morphology table relates an action to its own gerund. The
 // object is open vocabulary, not a predefined list of tasks.
 var morphology={repair:'repairing',paint:'painting',repaint:'repainting',write:'writing',read:'reading',build:'building',clean:'cleaning',sort:'sorting',organize:'organizing',organise:'organising',finish:'finishing',prepare:'preparing',review:'reviewing',edit:'editing',pack:'packing',plan:'planning',complete:'completing',assemble:'assembling',restore:'restoring',replace:'replacing',polish:'polishing',wash:'washing',design:'designing',draft:'drafting',record:'recording',practice:'practicing',practise:'practicing',study:'studying',learn:'learning',check:'checking',fix:'fixing',update:'updating',sign:'signing',submit:'submitting',schedule:'scheduling',install:'installing',publish:'publishing',send:'sending',renew:'renewing',file:'filing',translate:'translating',measure:'measuring'};
 if(/^(wanted|planned|hoped|intended|meant|want|plan|hope|intend)$/.test(verb)&&low[at]==='to'){
  stage='intention';stance=verb;at++;
 }else if(/^(started|began|continued|finished|completed)$/.test(verb)){
  stage=/^(finished|completed)$/.test(verb)?'outcome':'progress';stance=verb;
 }else return null;
 if(stage!=='intention'&&at===words.length-1&&low[at]==='it')
  return {kind:'task',speaker:'self',time:time,stage:stage,stance:stance,ref:'it',polarity:polarity};
 var action=low[at++];
 if(stage==='intention'){
  if(!Object.prototype.hasOwnProperty.call(morphology,action))return null;
  gerund=morphology[action];
 }else{
  gerund=action;action=Object.keys(morphology).filter(function(k){return morphology[k]===gerund;})[0];
  if(!action)return null;
 }
 topic=span(at,words.length);
 if(!topic||!/^(?:the |my )/i.test(topic)||/^(?:the|my) (?:thing|stuff|one)$/i.test(topic))return null;
 task=action+' '+key(topic);
 return {kind:'task',speaker:'self',time:time,stage:stage,stance:stance,polarity:polarity,task:task,action:action,gerund:gerund,spokenTopic:say(topic)};
}
function srcPeerDiscourseCompose(turns){
 if(!Array.isArray(turns)||!turns.length||turns.length>3)return null;
 var current=String(turns[turns.length-1]||'');
 // Explicit contrast within one turn: keep both stated experiences and
 // their own distinct topics, not an emotional label inferred from a seat.
 var parts=current.trim().replace(/\.$/,'').split(/,?\s+(but|yet|and)\s+(?=I\s)/i);
 if(parts.length===3){
  var a=srcPeerDiscourseFrame(parts[0]), b=srcPeerDiscourseFrame(parts[2]);
  if(a&&b&&a.kind==='affect'&&b.kind==='affect'&&a.topic!==b.topic&&a.affect!==b.affect){
   var feeling=function(f){return (f.polarity==='negative'?(f.tense==='past'?'didn’t feel':'don’t feel'):(f.tense==='past'?'felt':'feel'))+' '+f.affect+' about '+f.spokenTopic;};
   return {kind:'contrast',line:'You '+feeling(a)+', '+parts[1].toLowerCase()+' you '+feeling(b)+'.',support:current};
  }
 }
 if(turns.length!==3)return null;
 var f=turns.map(srcPeerDiscourseFrame), x=f[0],y=f[1],z=f[2];
 if(!x||!y||!z||x.kind!==y.kind||y.kind!==z.kind)return null;
 if(x.kind==='task'){
  // Require two consecutive, explicitly named instances of the same
  // task before resolving a single "it". No across-topic coreference.
  if(x.stage!=='intention'||!/^(wanted|planned|hoped|intended|meant)$/.test(x.stance)||y.stage!=='progress'||z.stage!=='outcome'||!x.task||x.task!==y.task||(!z.ref&&z.task!==x.task))return null;
  var progress=y.stance==='continued'?'kept working on it':'got started';
  return {kind:'task_progress',line:'You '+x.stance+' to '+x.action+' '+x.spokenTopic+'. You '+progress+', and you’ve '+z.stance+' it.',support:turns.join('\n')};
 }
 if(x.kind==='affect'&&x.topic===y.topic&&y.topic===z.topic&&z.time==='now'&&z.tense==='present'&&
    x.polarity==='positive'&&y.polarity==='positive'&&z.polarity==='positive'&&x.affect!==z.affect&&y.affect===x.affect){
  return {kind:'transition',line:'You '+(x.tense==='past'?'felt':'feel')+' '+x.affect+' about '+x.spokenTopic+'. Now you feel '+z.affect+'.',support:turns.join('\n')};
 }
 return null;
}
/* A session-local view derived from the existing exact committed rows.
   Edits, topic reset, an uncommitted tail, safety or any explicit boundary
   cut the window. It is never saved or sent as a second transcript. */
function srcPeerDiscourseWindow(rows,text,from,limit){
 limit=limit===6?6:3;
 if(typeof text!=='string'||!Number.isInteger(from)||from<0||srcSafe(text))return [];
 var me=rows.filter(function(r){return r.w==='me';}), latest=me[me.length-1], out=[];
 if(!srcPeerRowMatches(latest,text)||latest.a<from||latest.b!==text.trimEnd().length)return out;
 for(var i=me.length-1;i>=0&&out.length<limit;i--){
  var r=me[i], next=me[i+1];
  if(!srcPeerRowMatches(r,text)||r.a<from||srcSafe(r.t)||srcIntent(r.t)||r.scope||
     (next&&(r.b>next.a||/\S/.test(text.slice(r.b,next.a)))))break;
  out.unshift(r.t);
 }
 return out;
}


/* A correction is a revision of a stated proposition, not a verdict on
   a computed record. Match the topic and ownership before replacing what
   the person meant. A new subject, another speaker, and uncertainty are
   distinct. All returns carry the exact local support used by srcVetSay. */
function srcPeerDiscourseNext(turns){
 if(!Array.isArray(turns)||turns.length<1||turns.length>3)return null;
 var current=String(turns[turns.length-1]||'').trim();
 if(!current||current.length>180)return null;
 var previous=turns.length>1?srcPeerDiscourseFrame(turns[turns.length-2]):null;
 var correction=/^(?:Actually|I mean|To be clear),\s+(.+)$/i.exec(current);
 var self=srcPeerDiscourseFrame(correction?correction[1]:current);
 // Carry only a verified self-correction into another statement about
 // that same subject. No saved verdict or record changes here.
 if(!previous&&turns.length===3&&self&&self.kind==='affect'&&(correction||self.time==='now')){
  var earlier=srcPeerDiscourseFrame(turns[0]);
  var amended=/^(?:Actually|I mean|To be clear),\s+(.+)$/i.exec(String(turns[1]||'').trim());
  var revised=amended&&srcPeerDiscourseFrame(amended[1]);
  if(earlier&&revised&&earlier.kind==='affect'&&revised.kind==='affect'&&
     earlier.topic===revised.topic&&revised.topic===self.topic&&earlier.tense===revised.tense&&
     (earlier.affect!==revised.affect||earlier.polarity!==revised.polarity))previous=revised;
 }
 var sayFeeling=function(f){
  return (f.polarity==='negative'?(f.tense==='past'?'didn’t feel':'don’t feel'):(f.tense==='past'?'felt':'feel'))+' '+f.affect+' about '+f.spokenTopic;
 };
 var answer=function(kind,line,support){return {kind:kind,line:line,support:support||current};};
 var pair=turns.slice(-2).join('\n');
 // Resolve "it" only after two consecutive, explicit, same-subject
 // self-reports. The last statement still owns tense and polarity.
 if(turns.length===3&&previous&&previous.kind==='affect'){
  var earlierRef=srcPeerDiscourseFrame(turns[0]);
  var ref=/^((?:Actually, |I mean, |To be clear, )?(?:Now )?I (?:now )?(?:feel|felt|do not feel|did not feel|don't feel|didn't feel) [^.!?:;]+ about )it\.?$/i.exec(current.replace(/’/g,"'"));
  if(earlierRef&&earlierRef.kind==='affect'&&earlierRef.topic===previous.topic&&
     /^(?:the|my) [a-z-]+$/i.test(previous.topic)&&
     !/ (?:thing|stuff|one|other|same|rest|past|future|everything|nothing)$/i.test(previous.topic)&&ref){
   var named=ref[1]+previous.topic+'.';
   var rev=/^(?:Actually|I mean|To be clear),\s+(.+)$/i.exec(named);
   var resolved=srcPeerDiscourseFrame(rev?rev[1]:named);
   if(resolved&&resolved.kind==='affect'&&(!rev||
     (resolved.tense===previous.tense&&(resolved.affect!==previous.affect||resolved.polarity!==previous.polarity)))){
    return answer(rev?'correction':'referent',(rev?(/^I mean,/i.test(current)?'I see. ':'Got it. '):'')+'You '+sayFeeling(resolved)+'.',turns.join('\n'));
   }
  }
 }
 if(correction){
  // Explicit correction of the current topic. Do not replay the replaced
  // feeling, nor assert that an earlier event or record was erased.
  if(previous&&previous.kind==='affect'&&self&&self.kind==='affect'&&
    previous.topic===self.topic&&previous.tense===self.tense&&
    (previous.affect!==self.affect||previous.polarity!==self.polarity))
   return answer('correction',(/^I mean,/i.test(current)?'I see. ':'Got it. ')+'You '+sayFeeling(self)+'.',pair);
  // Attribution is explicit; do not turn another person's report into
  // an inference about the speaker. Only a named relationship, not an
  // unresolved third-person pronoun, can be corrected here.
  var other=/^my (sister|brother|mother|father|friend|partner|colleague|teacher|manager|child|son|daughter|neighbor|neighbour) (felt|feels) (.+)$/i.exec(correction[1]);
  if(other&&previous&&previous.kind==='affect'){
   var attributed=srcPeerDiscourseFrame('I '+(other[2].toLowerCase()==='felt'?'felt':'feel')+' '+other[3]);
   if(attributed&&attributed.topic===previous.topic&&attributed.tense===previous.tense&&attributed.polarity==='positive')
    return answer('attribution','Your '+other[1]+' '+other[2]+' '+attributed.affect+' about '+attributed.spokenTopic+'.',pair);
  }
  return null;
 }
 if(previous&&self&&previous.kind==='affect'&&self.kind==='affect'){
  if(previous.topic===self.topic&&previous.tense==='past'&&self.time==='now'&&self.tense==='present'&&
     previous.polarity==='positive'&&self.polarity==='positive'&&previous.affect!==self.affect)
   return answer('transition','You '+sayFeeling(previous)+'. Now you feel '+self.affect+'.',pair);
  if(previous.topic!==self.topic&&self.time!=='now')
   return answer('current','You '+sayFeeling(self)+'.',current);
 }
 if(previous&&self&&previous.kind==='task'&&self.kind==='task'&&self.task&&previous.task){
  // Two explicitly named tasks are sufficient when they agree exactly.
  // A pronoun alone is not: the three-turn rule still owns that case.
  if(previous.stage==='intention'&&/^(wanted|planned|hoped|intended|meant)$/.test(previous.stance)&&
    previous.task===self.task&&(self.stage==='progress'||self.stage==='outcome'))
   return answer('task_progress','You '+previous.stance+' to '+previous.action+' '+previous.spokenTopic+
    ', and you’ve '+(self.stage==='outcome'?self.stance+' it':self.stance==='continued'?'kept working on it':self.stance==='began'?'begun':'started')+'.',pair);
  if(previous.task!==self.task&&self.stage==='progress')
   return answer('current','You '+self.stance+' '+self.gerund+' '+self.spokenTopic+'.',current);
 }
 // Preserve a possible action as possible. Reuse the task parser for the
 // action/object grammar; the modal is not interpreted as an intention,
 // completed event or suggestion. A prior topical frame is required here.
 var modal=/^I (might|may) (.+?)\.?$/i.exec(current);
 if(previous&&modal){
  var candidate=srcPeerDiscourseFrame('I wanted to '+modal[2]);
  // Modal-only actions: reuse the bounded object parser without treating
  // the possible action as a completed or intended task.
  if(!candidate){
   var extra=/^(cancel|reschedule|attend) (.+)$/i.exec(modal[2]);
   var parsed=extra&&srcPeerDiscourseFrame('I wanted to check '+extra[2]);
   if(parsed&&parsed.kind==='task'){
    var action=extra[1].toLowerCase();
    candidate={kind:'task',action:action,task:action+' '+parsed.task.slice('check '.length),spokenTopic:parsed.spokenTopic};
   }
  }
  if(candidate&&candidate.kind==='task'){
   // Link an explicitly stated current feeling to a possible
   // action on the exact same named subject. Never infer a cause or decision.
   if(previous.kind==='affect'&&previous.tense==='present'&&previous.polarity==='positive'&&
      candidate.task===candidate.action+' '+previous.topic)
    return answer('uncertainty','You '+sayFeeling(previous)+', and you '+modal[1].toLowerCase()+' '+candidate.action+' it.',pair);
   return answer('uncertainty','You '+modal[1].toLowerCase()+' '+candidate.action+' '+candidate.spokenTopic+'.',current);
  }
 }
 return null;
}


/* A longer explicit trajectory. Every intervening proposition must name
   exactly the same task and describe its progress. One final "it" may be
   resolved from that uninterrupted chain. No skip-over topic matching.
   Keep the window bounded and express the progress without replaying
   the transcript or implying a duration, cause, or unstated feeling. */
/* Continue an uninterrupted chain of explicit self-corrections.
   Every revision must refer to the same named subject and tense,
   with a real change in the stated feeling or polarity. Never carry
   a correction across another speaker, a topic boundary or a question.
   The existing two-turn realization owns the final wording. */
function srcPeerDiscourseRevisedChain(turns){
 if(!Array.isArray(turns)||turns.length<4||turns.length>6)return null;
 var first=srcPeerDiscourseFrame(turns[0]), previous=first, body='';
 if(!first||first.kind!=='affect')return null;
 for(var i=1;i<turns.length-1;i++){
  var m=/^(?:Actually|I mean|To be clear),\s+(.+)$/i.exec(String(turns[i]||'').trim());
  var next=m&&srcPeerDiscourseFrame(m[1]);
  if(!next||next.kind!=='affect'||next.topic!==first.topic||next.tense!==first.tense||
     (next.affect===previous.affect&&next.polarity===previous.polarity))return null;
  previous=next;body=m[1];
 }
 var current=String(turns[turns.length-1]||'').trim();
 var answer=srcPeerDiscourseNext([body,current]);
 if(!answer||!/^(?:correction|transition)$/.test(answer.kind))return null;
 return {kind:answer.kind,line:answer.line,support:turns.join('\n')};
}


/* Choose the longest contiguous valid correction suffix of the scoped
   committed window. Do not skip intervening turns or include unrelated
   preceding support. Existing window and evidence checks still apply. */
function srcPeerDiscourseCorrectionSuffix(turns){
 if(!Array.isArray(turns)||turns.length<4||turns.length>6)return null;
 for(var i=0;i<=turns.length-4;i++){
  var answer=srcPeerDiscourseRevisedChain(turns.slice(i));
  if(answer)return answer;
 }
 return null;
}

function srcPeerDiscourseLong(turns){
 if(!Array.isArray(turns)||turns.length<4||turns.length>6)return null;
 var f=turns.map(srcPeerDiscourseFrame), first=f[0], last=f[f.length-1];
 if(!first||!last||first.kind!=='task'||first.stage!=='intention'||!first.task||
    !/^(wanted|planned|hoped|intended|meant)$/.test(first.stance)||
    last.kind!=='task'||last.stage!=='outcome'||(!last.ref&&last.task!==first.task))return null;
 var middle=f.slice(1,-1);
 if(!middle.every(function(x,k){return x&&x.kind==='task'&&x.stage==='progress'&&x.task===first.task&&
   (k===0?/^(started|began)$/.test(x.stance):x.stance==='continued');}))return null;
 return {kind:'task_progress',line:'You '+first.stance+' to '+first.action+' '+first.spokenTopic+
   '. You kept working on it, and you’ve '+last.stance+' it.',support:turns.join('\n')};
}
/* A question-shaped self-report is not a confirmed feeling. It is
   appropriate to state our uncertainty without turning it into a new
   probing question or interpreting the person's emotional state. */
function srcPeerDiscourseQuestion(turns){
 if(!Array.isArray(turns)||!turns.length)return null;
 var current=String(turns[turns.length-1]||'').trim();
 // A question about another person's feeling is not a self-report
 // or a confirmed attribution. Require an exact preceding named subject.
 var other=/^(?:Actually, |I mean, |To be clear, )?my (sister|brother|mother|father|friend|partner|colleague|teacher|manager|child|son|daughter|neighbor|neighbour) (felt|feels) ([^?]+)\?$/i.exec(current);
 if(other&&turns.length>=2){
  var prior=srcPeerDiscourseFrame(turns[turns.length-2]);
  var verb=other[2].toLowerCase(), named=srcPeerDiscourseFrame('I '+(verb==='felt'?'felt':'feel')+' '+other[3]);
  if(prior&&named&&prior.kind==='affect'&&named.kind==='affect'&&
     named.topic===prior.topic&&named.tense===prior.tense&&named.polarity==='positive')
   return {kind:'uncertainty_question',line:'I’m not sure if you mean your '+other[1].toLowerCase()+' '+verb+' '+named.affect+' about '+named.spokenTopic+'.',support:current};
 }
 if(!/^I (?:feel|felt) [^?]+\?$/i.test(current))return null;
 var f=srcPeerDiscourseFrame(current.slice(0,-1));
 if(!f||f.kind!=='affect'||f.polarity!=='positive')return null;
 return {kind:'uncertainty_question',line:'I’m not sure if you mean you '+(f.tense==='past'?'felt':'feel')+' '+f.affect+' about '+f.spokenTopic+'.',support:current};
}

function srcPeerDiscourseDefersAsk(h){
 return !!h&&typeof h.sp==='string'&&/^contrast\|discourse\|(?:transition|correction|attribution|uncertainty_question|referent)\|/.test(h.sp);
}
/* WHEN AN UNASKED QUESTION GIVES WAY, read by srcPaint, 4 December. Each
   reason is a turn the Stage 0 conversation (tests/srcai-companion-stage0.js)
   showed being answered with the next family question:
   - the person asked their own question: "Do you think that is weird?" got
     "Got it." because the ask move had run out of wordings and the pool
     stood behind it;
   - they apologised, or said goodbye: neither is a cue to excavate;
   - they changed the subject: srcTurnCommit moves SRC_FROM to the turn that
     shifted, so a conversation that starts on this turn is a new one;
   - Source AI's own last reply was already a question: "And then what
     happened?", "When else does this show up for you?", "What did you want
     to do instead?" ran four turns in a row, which is an interview;
   - a composer has something to say about this turn, which is about what
     was just said and not about a seat counted three turns ago;
   - and the vetted question is empty, which used to leave the ask move to
     say a bare acknowledgement under an ask key.
   The question is still offered on any other turn, so a seat that keeps
   coming back is still asked about, one turn in two at most. */
var SRC_ASK_BYE=/\b(?:bye|goodbye|good ?night|gotta go|got to go|have to go|need to go|talk (?:to you )?later|see you|ttyl)\b/i;
var SRC_ASK_SORRY=/\b(?:sorry|apologi[sz]e|apologies)\b/i;
function srcAskStepsAside(turn,heard){
 var latest=srcLatestUserTurn(); if(!latest)return false;
 var t=String(latest.t||'');
 if(t.indexOf('?')>=0||SRC_ASK_SORRY.test(t)||SRC_ASK_BYE.test(t))return true;
 if(latest.a>0&&SRC_FROM===latest.a)return true;
 for(var i=SRC_CHAT.indexOf(latest)-1;i>=0;i--){var r=SRC_CHAT[i];
  if(r.w!=='src')continue;
  /* a stand-in's open question is no reason to hold hers back: with one on every turn she would never ask */
  if(/^ask\|/.test(r.key||'')||!r.stand&&/\?\s*$/.test(r.q||''))return true;
  break;}
 if(/^(?:contrast|event|whole)\|/.test(srcHeardLines(false).sp||''))return true;
 /* 19 December: a stance the person just stated in a whole sentence ("I
    don't know how to beat my negotiator.") is said back before anything is
    asked about it; the question can come on a later turn */
 if(srcPeerStanceNow())return true;
 /* a question already asked in this conversation is not one to ask again:
    srcPick skips a said line and the pool stood in under an ask key. The
    Space (SRC_SPACE, what srcAskBuild returns once every candidate fails)
    is still said once, round SK, and the turn after it is listened to,
    which is this same test: it has been said. */
 var ask=srcAskVetted(turn,heard);
 return !ask||srcSaidBefore().some(function(s){return s.indexOf(ask)>=0;});
}
function srcHeardLines(noAsk){
 if(noAsk)return {lines:SRC_QUIET_HEARD.slice(), sp:''};
 var t=null, done=[], pend=null, previous=null, latest=null;
 SRC_CHAT.forEach(function(r){
  if(r.w==='src'){pend=r; return;}
  previous=latest; latest=r;
  t=r.t; if(pend){done.push(pend); pend=null;}});
 if(!latest||latest!==srcLatestUserTurn())return {lines:SRC_HEARD.slice(),sp:''};
 var prior=srcPeerAdjacent(previous,latest,ST_TEXT,SRC_FROM);
 var peer=t&&!srcSafe(t)?srcPeerContrast(t,prior):'';
 var relation=!peer&&t&&!srcSafe(t)?srcPeerRelation(t):null;
 if(relation&&relation.kind==='contrast'&&srcVetSay(relation.line,{text:t,ledger:evLedger(t,[],{})},null).ok)peer=relation.line;
 if(!peer&&t&&prior&&!srcSafe(t)){
  var link=srcPeerAdjacentRelation(t,prior);
  if(link&&srcVetSay(link.line,{text:prior+'\n'+t,ledger:evLedger(t,[],{})},null).ok)peer=link.line;
 }
 // A compositional discourse answer is the next listening fallback.
 // Existing accepted direct replies retain priority. The exact support
 // window is vetted locally, and the existing reply lifecycle owns speech.
 if(!peer){
  var fullWindow=srcPeerDiscourseWindow(SRC_CHAT,ST_TEXT,SRC_FROM,6), windowRows=fullWindow.slice(-3);
  var discourse=srcPeerDiscourseCorrectionSuffix(fullWindow)||srcPeerDiscourseLong(fullWindow)||srcPeerDiscourseCompose(windowRows)||srcPeerDiscourseNext(windowRows)||srcPeerDiscourseQuestion(windowRows);
  if(discourse){
   var dk='contrast|discourse|'+discourse.kind+'|'+discourse.line.toLowerCase();
   if(!done.some(function(r){return r.sp===dk;})&&srcVetSay(discourse.line,{text:discourse.support,ledger:evLedger(t,[],{})},null).ok)
    return {lines:[discourse.line].concat(SRC_HEARD),sp:dk};
  }
 }
 // Prefer a grounded conversational rendering, never bypass the original vet.
 var spoken=srcPeerSpeakableContrast(t,peer);
 if(spoken!==peer&&srcVetSay(spoken,{text:prior?prior+'\n'+t:t,ledger:evLedger(t,[],{})},null).ok)peer=spoken;
 var peerKey='contrast|'+peer.toLowerCase();
 if(peer&&!done.some(function(r){return r.sp===peerKey;})&&
    srcVetSay(peer,{text:prior?prior+'\n'+t:t,ledger:evLedger(t,[],{})},null).ok)
  return {lines:[peer].concat(SRC_HEARD),sp:peerKey};
 var event=t&&!srcSafe(t)&&!srcHear(t,null).seats.length?srcPeerEvent(t):'';
 if(event){
  var eventKey='event|'+event.toLowerCase();
  if(done.some(function(r){return r.sp===eventKey;}))return {lines:SRC_HEARD.slice(),sp:''};
  if(srcVetSay(event,{text:t,ledger:evLedger(t,[],{})},null).ok)return {lines:[event].concat(SRC_HEARD),sp:eventKey};
 }
 var full=t&&!srcSafe(t)&&!srcHear(t,null).seats.length?srcPeerWhole(t,prior,false):'';
 if(full){
  var fullKey='whole|'+full.toLowerCase();
  if(done.some(function(r){return r.sp===fullKey;}))return {lines:SRC_HEARD.slice(),sp:''};
  if(srcVetSay(full,{text:prior?prior+'\n'+t:t,ledger:evLedger(t,[],{})},null).ok)return {lines:[full].concat(SRC_HEARD),sp:fullKey};
 }
 var sp=t?srcSpot(t):null, key=sp?sp.words.toLowerCase():'', out=[];
 if(sp&&!done.some(function(r){return r.sp===key;})){
  var line=srcMirror(srcQuote([sp.words]));
  if(srcVetSay(line,{text:t,ledger:evLedger(t,[],{})},null).ok)out.push(line);}
 /* and failing every listener above, the turn itself said back, so the
    acknowledgement pool is never the whole answer to words (srcPeerPlain) */
 var plain=!out.length&&t?srcPeerPlain(t):'', plainKey=plain?'plain|'+plain.toLowerCase():'';
 /* the same words are not said twice under another key: a contrast said, then the same sentence typed whole, is not echoed again (22 December) */
 if(plain&&!done.some(function(r){return r.sp===plainKey||r.q===plain;})&&srcVetSay(plain,{text:t,ledger:evLedger(t,[],{})},null).ok)
  return {lines:[plain].concat(SRC_HEARD),sp:plainKey};
 var pool=SRC_HEARD.slice();
 return {lines:out.concat(pool), sp:out.length?key:''};}
/* A TURN THAT IS ABOUT THE CONVERSATION, round SK, read by srcIntent in
   engine/evidence.js before the turn lands. Move on said in words is the
   Move on button, exactly: the same flag, the same outcome kept on the
   entry. A no to a reading is a verdict on the claim Source AI was on, the
   one it last asked about or the thread it last said back, and nothing is
   kept beyond the entry. Venting is listened to. A change of subject sets
   nothing here: srcTurnCommit moves SRC_FROM once it knows where the turn
   lands in the entry. */
/* A GUESS THE MODEL ASKED IN ITS OWN WORDS, 24 December. The row's key names
   the seat the device's own walk was on, or none, so "that is not me" said to
   "Does the throat feel like part of it?" was kept nowhere and the throat was
   sent as a guess again. The place the question named is the one turned down.
   A guess that names only a feeling has no place, and a verdict is kept by
   place, so that no is still not kept. */
function srcGuessSeat(line,brief){
 var at=srcGuessAsked(line,brief).map(function(w){
  return BANDS.filter(function(b){return w===b||AV_THE[b]===w;}).map(function(b){return B2K[b];})[0];}).filter(Boolean);
 return at.length===1?at[0]:'';}
function srcLastSeat(){
 for(var i=SRC_CHAT.length-1;i>=0;i--){var r=SRC_CHAT[i];
  if(r.w==='src'){if(r.gseat)return r.gseat; var m=/^(?:ask|say)\|([^|]+)/.exec(r.key||''); return m&&m[1]!=='dialogue'?m[1]:null;}}
 return null;}
function srcIntentLand(v){
 var it=srcIntent(v); if(!it)return null;
 /* "STOP ASKING" IS NOT "MOVE ON", 31 December: it set SRC_PASSED, so the model was off for the rest of the talk and
    they heard "I hear you." to whatever they told next. It stays on and is told not to ask (srcAskOff). */
 if(it.intent==='move_on'&&srcStopRequest(v))return it;
 if(it.intent==='move_on'){
  if(!SRC_PASSED&&SRC_LOG.length)SRC_LOG[SRC_LOG.length-1].moved=true;
  SRC_PASSED=true;}
 else if(it.intent==='vent')SRC_VENT=true;
 else if(it.intent==='listen_pause')SRC_LISTEN_PAUSE=true;
 else if(it.intent==='listen_resume')SRC_LISTEN_PAUSE=false;
 else if(it.intent==='reject'&&!STV.unsaved){
  /* THE SEAT THE NO IS ABOUT IS THE ONE SOURCE AI LAST SAID OR ASKED, 18
     November: SRC_VET's target is whatever the last question was about and
     is not cleared when the move changes, so "that is not me" after a
     throat guess turned down the root. */
  var L=srcLedgerNow(), seat=srcLastSeat()||(SRC_VET&&SRC_VET.cand&&SRC_VET.cand.target)||L.thread;
  if(seat){var r=evVerdict(SRC_VERDICTS,seat,'no'); if(r.ok)srcLandVerdicts(r.verdicts);}}
 return it;}
/* UNI'S ONE OWNER, 9 November. Three places would otherwise push her: a
   turn landing here, the record moving under render(), and stRender
   remounting her on a tab return or a dashboard toggle. One function and
   one held snapshot mean a stale push from an old render can never land
   over a fresh one, and nothing calls a setter twice for the same value --
   setEmotion is a RETRIGGER (restarts her pose timer, spawns rings), not a
   setter, measured in the systems review, so equal-value calls are not
   merely wasted, they are a visible defect. */
var UNI_LAST={unread:null,cq:null,dq:null,fam:null,rank:null};
var UNI_APPLY_N=0;
function uniApply(parsed,reading){
 if(typeof window==='undefined'||!window.Uni)return;
 /* THE DOOR IS A DOOR AND NOT AN ALARM, carried here from the crisis
    ruling (storyui.js's own entry-kept message, and engine/data/crisis.js):
    "no modal, no sound, no red, no 'we noticed', and nothing escalates."
    A face that visibly reacted the moment srcSafe tripped would be exactly
    that escalation in a different channel, so every voluntary push below
    (coherence, shadow, emotion) is skipped whole for this call. Her
    involuntary channels, blink and breath, are not reached by any of this
    and keep running regardless -- a held pose, not a frozen one. */
 if(typeof srcSafe==='function'&&srcSafe(ST_TEXT))return;
 var r=reading!==undefined?reading:((typeof computeSeen==='function')?computeSeen():null);
 UNI_APPLY_N++;
 /* Source's face reads the same reading she is handed, as this plan sees
    it, so its addresses, chain and CQ arc are this one (ui/srcface.js) */
 if(r&&window.SrcFace)window.SrcFace.sync(r);
 if(r){
  if(r.unread!==UNI_LAST.unread){
   UNI_LAST.unread=r.unread;
   if(window.Uni.setUnread)window.Uni.setUnread(!!r.unread);}
  if(!r.unread){
   if(UNI_LAST.cq!==r.CQ){UNI_LAST.cq=r.CQ; if(window.Uni.setCoherence)window.Uni.setCoherence(r.CQ);}
   if(UNI_LAST.dq!==r.DQ){UNI_LAST.dq=r.DQ; if(window.Uni.setDQ)window.Uni.setDQ(r.DQ);}}}
 var u=(parsed&&typeof uniFromParsed==='function')?uniFromParsed(parsed):null;
 var fam=u?u.family:null, rank=u?u.rank:null;
 if(fam&&(fam!==UNI_LAST.fam||rank!==UNI_LAST.rank)){
  UNI_LAST.fam=fam; UNI_LAST.rank=rank;
  if(window.Uni.setEmotion)window.Uni.setEmotion(fam,rank);}}
function srcTurnCommit(v,timing){
 v=String(v||'').trim(); if(!v)return false;
 stHeldAgain(v);
 if(typeof mtSaidTurn==='function')mtSaidTurn(v);
 if(SRC_TIMING.active&&SRC_TIMING.active!==timing)srcTimingMark('superseded');
 var it=srcIntentLand(v);
 srcThrTurn(v);
 srcChatSync();
 var base=ST_TEXT.replace(/\s+$/,''), a=base.length+(base?1:0);
 ST_TEXT=base+(base?'\n':'')+v;
 /* a change of subject moves the conversation's start to this turn, which
    is kept in it because it may already name the new subject; see
    SRC_FROM */
 if(it&&it.intent==='shift'){SRC_FROM=a;
  /* the story it was on goes with it, or the next turn picks that story up
     again; so do the sides of it already asked about */
  SRC_THR.pin=null; SRC_THR.first=null; SRC_THR.active=''; SRC_THR.held=null; SRC_THR.wait=[];
  if(SRC_PLUCK.st)SRC_PLUCK.st=Object.assign({},SRC_PLUCK.st,{wait:null}); SRC_PLUCK.asked=null;
  SRC_DK=SRC_DK.filter(function(x){return String(x).indexOf('a:')!==0;});}
 var row={w:'me', a:a, b:ST_TEXT.length, t:v, sent:true};
 if(it&&/^(?:listen_pause|listen_resume|decline_advice|decline_question)$/.test(it.intent))row.scope=it.intent;
 if(SRC_MODEL.pending)srcModelInvalidate();
 srcModelStartupClear();SRC_CHAT.push(row); if(typeof talkLog==='function')talkLog('filed',{v:v,row:row,typed:!timing||!!timing.typed});
 if(SRC_HEARD_NOW){row.heard=SRC_HEARD_NOW; if(SRC_HEARD_NOW.low)srcMisMark(row);
  if(SRC_HEARD_NOW.d){row.ask=SRC_HEARD_NOW.d.ask; SRC_DOUBT={d:SRC_HEARD_NOW.d,at:performance.now(),row:row};}
  SRC_HEARD_NOW=null;}
 srcTakenBack(row);
 /* the Dashboard's box stands open while Talk is on since 16 November, and
    nothing else writes a spoken turn into it: left stale, the next key
    typed there would set ST_TEXT to the box's older value through oninput
    and delete the turn that had just landed */
 var ta=document.getElementById('sttext'); if(ta&&ta.value!==ST_TEXT)ta.value=ST_TEXT;
 var appliedBefore=UNI_APPLY_N;
 ST_PARSED=srcTimingWork('parseMs',function(){return parseStory(ST_TEXT);});
 srcTimingWork('refreshMs',stRefresh);
 /* This is a finished turn, not an in-progress keystroke. The draft is
    already on CURP.story in memory; make its store write synchronous here,
    before returning to the mic/chat caller. Page-close and visibilitychange
    do not always fire in time (honest gate, four-way parallel), and waiting
    on the 500ms typing debounce can lose a complete spoken sentence.
    The debounce remains for typing in #sttext. stDraftSave says a refused
    write once, using the existing error path. */
 if(STV.draftT)srcTimingWork('draftMs',stDraftSave);
 // stRefresh already applies the reading when the face is mounted.
 // Preserve the old parked-face path, but never calculate twice per turn.
 if(UNI_APPLY_N===appliedBefore)srcTimingWork('uniMs',function(){uniApply(ST_PARSED);});
 /* the turn alone, not the whole entry, is what the face reads aloud in
    marks: the entry's earlier turns have already been read once */
 /* THE CIRCLE READS A SENTENCE THE SNIFFER FOUND A SEAT IN, 18 November. It
    read every turn that landed: a yes, a thank you and a stray word each ran
    the circle's whole reading, Listening, Weighing, Holding, for fourteen
    seconds with nothing lit, which is the animation going by itself that he
    reported. SrcFace.plan is the face's own count of the hits it would
    light, so a turn it would light nothing for does not start one. */
 if(window.SrcFace&&typeof window.SrcFace.read==='function')
  srcTimingWork('faceMs',function(){window.SrcFace.read(v,{onlyHits:true,fast:true});});
 return true;}
/* WORDS THAT BELONG TO THE TURN JUST TAKEN, 21 December: joined onto its row
   and onto the entry, with no new turn, so the reply already asked for is not
   cancelled (srcTurnCommit invalidates the model on every turn). False when
   the last thing on the thread is not his own row, which means a reply has
   landed and these words are a new turn after all. */
function srcTurnJoin(v){
 v=String(v||'').trim();
 /* THE ROW TO JOIN IS HIS LAST TURN EVEN WITH ITS REPLY ROW AFTER IT, 22
    December: the last row on the thread is the reply row the page pushes the
    moment the turn is drawn, so "the last row is his" was never true while a
    reply was still on its way, which is the only time a stray tail arrives,
    and every tail was dropped or made a second turn. Rows after his are only
    allowed to be replies still pending (mp). A reply that has landed means
    these words are a new turn after all. */
 var li=-1, j; for(j=SRC_CHAT.length-1;j>=0;j--)if(SRC_CHAT[j].w==='me'){li=j;break;}
 var row=li>=0?SRC_CHAT[li]:null;
 for(j=li+1;row&&j<SRC_CHAT.length;j++)if(!(SRC_CHAT[j].w==='src'&&SRC_CHAT[j].mp))row=null;
 if(!v||!row||row.scope||row.b!==ST_TEXT.length)return false;
 var before=ST_TEXT, tk=SRC_MODEL.ticket;
 ST_TEXT=ST_TEXT+' '+v; row.b=ST_TEXT.length; row.t=row.t+' '+v; if(typeof talkLog==='function')talkLog('joined',{v:v,all:row.t});
 /* the request already out was made for the entry as it stood, and
    srcModelCurrent drops a reply whose entry has moved: it is moved with it,
    so the one request is the one answered */
 if(tk&&tk.text===before)tk.text=ST_TEXT;
 var ta=document.getElementById('sttext'); if(ta&&ta.value!==ST_TEXT)ta.value=ST_TEXT;
 ST_PARSED=parseStory(ST_TEXT); stRefresh(); if(STV.draftT)stDraftSave();
 return true;}
/* does the browser's sentence only carry on from the words taken early? Case and
   punctuation are not a change of mind (engine/srclucid.js, lucNorm) */
function srcHeardOn(had,now){
 var a=lucHeard(had), b=lucHeard(now); return b===a||b.indexOf(a+' ')===0;}
/* THE WORDS ON HIS LAST TURN ARE PUT RIGHT, 24 December. In the entry, the
   thread row and the draft, since the charge is read from the same words. The
   reply still on its way was written to the wrong ones, so it is asked again,
   once; a reply that has landed is not said twice. "gonna" for "going to" is the
   same sentence and asks nothing. A fix that would take words the safety line
   read off the page is refused. False leaves it to the old route. */
function srcTurnFix(had,now){
 now=String(now||'').trim();
 /* the turn is still held for the words the ears heard (ui/ears.js): the browser's
    half of it is put right there */
 var ep=ST_EARS.pend, eat=ep?ep.v.lastIndexOf(had):-1;
 if(ep){if(!now||eat<0)return false; ep.v=ep.v.slice(0,eat)+now+ep.v.slice(eat+had.length); if(srcSafe(ep.v))earsLand(''); return true;}
 var li=-1, j; for(j=SRC_CHAT.length-1;j>=0;j--)if(SRC_CHAT[j].w==='me'){li=j;break;}
 var row=li>=0?SRC_CHAT[li]:null, at=row&&typeof row.t==='string'?row.t.lastIndexOf(had):-1;
 if(!now||at<0||row.scope||row.b!==ST_TEXT.length||!srcPeerRowMatches(row,ST_TEXT))return false;
 /* the ears' words are the better ones and are not traded back */
 if(ST_EARS.said&&row.t===ST_EARS.said)return false;
 var t=row.t.slice(0,at)+now+row.t.slice(at+had.length), text=ST_TEXT.slice(0,row.a)+t, was=srcSafe(ST_TEXT), tk=SRC_MODEL.ticket, before=ST_TEXT;
 if(was&&!srcSafe(text))return false;
 var same=lucHeard(had,true)===lucHeard(now,true);
 ST_TEXT=text; row.t=t; row.b=ST_TEXT.length; if(typeof talkLog==='function')talkLog('fixed',{from:had,all:t});
 var ta=document.getElementById('sttext'); if(ta&&ta.value!==ST_TEXT)ta.value=ST_TEXT;
 ST_PARSED=parseStory(ST_TEXT); stRefresh(); if(STV.draftT)stDraftSave();
 if(!same)srcTakenBack(row);
 if(!was&&srcSafe(ST_TEXT))srcModelInvalidate();
 /* a fix made with no reply on its way is asked by the draw above, and once is enough */
 else if(same||SRC_MODEL.ticket!==tk||!srcTurnReask(SRC_LEFTOVER_MAX+1)){if(tk&&tk.text===before)tk.text=ST_TEXT;}
 stRenderKeep(); return true;}
/* WORDS AFTER A TAKE ARE NEVER LOST, AND THE WHOLE SENTENCE IS READ, 22
   December, the AI director's finding on 56bd90724. A tail of one or two
   words after the early take was thrown away without being read, so "I cannot
   take tonight" taken early and "kill myself" arriving with the final was
   never saved: the safety line stayed silent and Source AI asked what he did
   next. Now every tail goes onto the turn (srcTurnJoin) and the safety read
   is asked of the whole joined entry before anything else happens. If the
   tail made it a safety sentence it was not a moment ago, the reply already
   on its way is cancelled and the page is drawn again so the safety line
   takes its place, exactly as when the sentence is said whole. A harmless
   tail changes nothing else, so there is still ONE model request. True when
   the words are dealt with here; false when they are a turn of their own
   (a reply has landed and the join refused, and either is more than a
   stray word or the safety read changes). */
function srcTurnTail(v){
 v=String(v||'').trim(); if(!v)return true;
 var was=srcSafe(ST_TEXT), short=v.split(/\s+/).length<=SRC_LEFTOVER_MAX;
 if(srcTurnJoin(v)){
  if(!was&&srcSafe(ST_TEXT)){srcModelInvalidate(); stRenderKeep();}
  else srcTurnReask(v.split(/\s+/).length);
  return true;}
 /* the join refused, so a reply has landed: two stray words are still only
    noise, unless they are, or complete, the safety sentence */
 var drop=short&&!srcSafe(v)&&!srcSafe(ST_TEXT+' '+v); if(drop&&typeof talkLog==='function')talkLog('gone',{v:v,by:'srcTurnTail'});
 return drop;}
/* ONE BREATH IS ONE TURN, 24 December, his talk that night: "I decided not to
   talk to her. I walked away. I felt small." The browser ends a sentence at each
   pause, so that was three turns, the first was answered and "I felt small" came
   in as a turn of its own behind it. Words that land while the reply to his last
   turn is still being written belong to that turn: they go on the end of it and
   the reply is asked for again with all of it. Nothing waits longer than it did.
   The same for a reply that is written and not yet heard (srcBreath): it answered
   half of what he said, so it goes and one reply answers the whole. Only for a
   second and a half from when it was written: later than that he may have read it
   and be answering it.
   A correction, a complaint, a question about a word, a new thread or a request
   is its own turn, on either side. True when the words are dealt with here. */
function srcTurnMore(v){
 var tk=SRC_MODEL.ticket, row=srcLatestUserTurn(), last=SRC_CHAT[SRC_CHAT.length-1]; v=String(v||'').trim();
 /* said into a wait: joined, on the clock already running (ui/srcwait.js) */
 if(srcWaitJoin(v))return true;
 var quiet=!SRC_MODEL.pending&&!!(SRC_VOICE.pendingPeer||SRC_VOICE.heldPeer)&&performance.now()-SRC_VOICE.askedAt<1500&&!!last&&!last.mp&&!!(last.mv2||last.pluck);
 if(!v||!row||!last||last.w!=='src'||SRC_HEARD_NOW||row.heard||!(quiet||SRC_MODEL.pending&&tk&&last.mp&&tk.key===last.key&&tk.retry))return false;
 /* "show me the field" half a second after a sentence is a command, and was glued to the story */
 if(HUB.armed||HUB.story||hubIntent(v,{running:hubRunning(),topic:hubOnTopic()}))return false;
 if([row.t,v].some(function(x){var r=lucRead(x,srcCqLast()); return r.act||r.deep||srcIntent(x)||srcAct(x)||srcSafe(x);})||srcSafe(ST_TEXT+' '+v))return false;
 var stop=!/[.!?]$/.test(row.t)&&/^(?:i|i'm|i've|he|she|they|we|you|you're|my|it|then|so)\b/i.test(v.replace(/\u2019/g,"'"));
 if(stop&&ST_TEXT.length===row.b){var at=ST_TEXT; ST_TEXT+='.'; row.t+='.'; row.b=ST_TEXT.length; if(tk&&tk.text===at)tk.text=ST_TEXT;}
 /* the words read for this turn are not the words of it any more: "Hesitant." was asked about again after "I felt small" had been joined on */
 if(SRC_PLUCK.row===row){SRC_PLUCK.row=null; SRC_PLUCK.asked=null; if(SRC_PLUCK.st)SRC_PLUCK.st=Object.assign({},SRC_PLUCK.st,{wait:null});}
 if(quiet){SRC_CHAT.pop(); srcVoiceCancelPending(); SRC_VOICE.seq++; SRC_VOICE.heldPeer=null; if(!srcTurnJoin(v)){srcTurnCommit(v);} stRenderKeep(); return true;}
 if(!srcTurnJoin(v))return false;
 last.mTail=SRC_LEFTOVER_MAX; srcTurnReask(1); stRenderKeep(); return true;}
/* HALF A SENTENCE IS NOT ANSWERED, 22 December (technical director): a pause
   split it, the first half had already gone to the model, and the rest was
   saved and never sent. More than a stray word added to a turn still waiting
   on its reply cancels that request and asks again with all of it. */
function srcTurnReask(words){
 var tk=SRC_MODEL.ticket, row=SRC_CHAT[SRC_CHAT.length-1];
 if(!SRC_MODEL.pending||!tk||!row||row.w!=='src'||!row.mp||tk.key!==row.key||!tk.retry)return false;
 row.mTail=(row.mTail||0)+words;
 if(row.mTail<=SRC_LEFTOVER_MAX)return false;
 srcModelInvalidate(); row.mCancelled=false; row.mTail=0;
 return srcModelAsk(row,row.mk,tk.retry.turn,tk.retry.plan);}
/* SEND, the typed door onto srcTurnCommit. */
function srcChatSend(){
 var cin=document.getElementById('stcin'), v=String(cin?cin.value:SRC_CDRAFT).trim();
 /* the hub answers a typed request through the same door as a spoken one */
 if(v&&!srcSafe(v)&&!srcUnstops(v)&&typeof hubTry==='function'&&hubTry(v)){SRC_CDRAFT=''; SRC_CPRESS=false; if(cin){cin.value=''; cin.focus();} return true;}
 if(v&&!srcSafe(v))srcModelActivate();
 /* a typed turn's clock starts here, as it did when the old box closed (stType) */
 var tm; if(v){tm=srcTimingStart(); if(tm)tm.typed=1;}
 if(!srcTurnCommit(v,tm))return false;
 SRC_CDRAFT=''; SRC_CPRESS=false; if(cin){cin.value=''; cin.focus();}
 return true;}
/* the reply line. Enter sends and Shift and Enter is a new line, the way a
   conversation box works everywhere else; a draft is kept across a repaint
   of the page and across a reload, the same promise stDraft keeps for the
   entry itself (see the block above it), and Commit counts it as something
   to commit. */
function srcChatWire(){
 var cin=document.getElementById('stcin'); if(!cin)return;
 var ap=document.getElementById('stapply');
 cin.oninput=function(){SRC_CDRAFT=cin.value; stDraft(); if(ap)ap.disabled=!ST_PARSED&&!cin.value.trim();};
 cin.onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault(); srcChatSend();}};
 cin.onfocus=function(){stFocus('write');};
 if(ap&&SRC_CDRAFT.trim())ap.disabled=false;
 var sd=document.getElementById('stcsend');
 if(sd)sd.onclick=function(){srcChatSend(); cin.focus();};}
/* THE THREAD IS A TEXT WINDOW NOW, round of 29 October, his words, looking
   at the ring-and-wire build: "the chat area is fucking hideous. Get rid
   of that daisy chain chat that's no longer happening. This is now a text
   window between AI on the left, me on the right." The wire, the pulse and
   the node ring are gone; a turn is a bubble, Source AI's on the left,
   the person's on the right, oldest at the top, the way every other chat
   window reads. The newest Source AI row still carries the same controls
   the panel does, under the same ids, so srcPaint wires them without
   knowing which view it drew.

   EVERY TURN PRINTS NOW, past ones included. The ring design held only the
   last Source AI turn to a question and showed nothing for an earlier one,
   on purpose (tests/srcchat.js still holds a probe proving that rule would
   have been caught if broken). A text window is read the way any chat is,
   top to bottom, so the words a person is scrolled past are read the same
   as the ones in front of them; a ring with nothing in it had no equivalent
   once there was no ring. srcchat.js's own check reads the new rule:
   the thread is the whole conversation in order, not one line at a time. */
/* THE PERSON'S OWN BUBBLE SHOWS WHAT THE SNIFFER FOUND, round of 29
   October, his words: "sentences that are sniffed are bolded with their
   chakra color. The intensity modifier is italicized... as a person's
   having their text conversation, they're seeing visually the construct
   of their story." THE RULING ITSELF IS OLD: "Bold and coloured" is
   already the rule at .st-f in the shell, reverted there only because
   that layer sits behind a live textarea and bold glyphs are wider than
   the box's own 300 weight, which drags the caret out of register with
   what a person is looking at. A bubble is not a textarea overlay and
   carries no caret to protect, so the true ruling runs here unreverted:
   real bold, real colour, real italic on a mark whose intensity was
   modified (m.mod, storyHits). The struck and dashed-underline treatments
   for a no and an about-someone-else word are the same rules stHLHtml
   already draws, read off the same STR.marks, so the two surfaces never
   disagree about which letters were scored.

   READ OFF STR.marks, THE WHOLE ENTRY'S OWN MARKS, SLICED TO THE TURN.
   marksOf runs on the whole accumulated text, not a fragment, so a turn's
   own marks are exactly the ones whose span falls inside its own [a,b)
   stretch of ST_TEXT; stRead() keeps STR.marks current with ST_TEXT on
   every refresh, srcTurnCommit's own call to stRefresh() included, so by
   the time srcThread runs after a commit the marks for the turn just
   landed are already there. */
function srcMeHtml(from,to){
 var marks=STR.marks.filter(function(m){
  var back=m.neg?m.negFrom:m.oth?m.whoFrom:null;
  var start=(back!=null)?back:m.s;
  return start>=from&&m.e<=to;});
 if(!marks.length)return esc(ST_TEXT.slice(from,to));
 var out='',last=from;
 marks.forEach(function(m){
  var back=m.neg?m.negFrom:m.oth?m.whoFrom:null;
  var start=(back!=null&&back>=last)?back:m.s;
  out+=esc(ST_TEXT.slice(last,start))
   +'<mark class="src-f'+(m.neg?' neg':m.oth?' oth':'')+(m.mod?' mod':'')+'" '
   +'style="--c:'+(m.bn?seatCol(m.bn):'var(--accent)')+'">'
   +esc(ST_TEXT.slice(start,m.e))+'</mark>';
  last=m.e;});
 return out+esc(ST_TEXT.slice(last,to));}
/* THE CONTENT CHAIN, SHOWN RATHER THAN SAID, 11 November, the Source AI
   round's own locked plan, item 4. His 30 October words, round SL: "This
   is really about the person's story. So it should capture their story
   and show what the sniffer is finding within the story." Prints only
   product words, imprint and release, their meaning read once from GLOSS
   (engine/data/gloss.js) through unpackOf, never retyped, beside the
   person's own longest marked span of this entry: never a body place, an
   address, a fetter, a saboteur or an archetype, the same naming ruling
   (27 September) every other line on this page already keeps. Reads
   STR.marks, the same marks srcMeHtml already draws, so a word is never
   read twice by two different rules; a negated mark (m.neg) or one about
   someone else (m.oth) is excluded, the same test srcMeHtml's own strike
   -through and set-aside drawing already makes. */
function srcChainSpan(){
 var best=null;
 var marks=SRC_VERDICTS.length?marksOf(ST_TEXT,stAcceptedParse()):STR.marks;
 marks.forEach(function(m){
  if(m.neg||m.oth)return;
  if(!best||(m.e-m.s)>(best.e-best.s))best=m;});
 return best;}
function srcChainLine(){
 if(stSafe()||!ST_TEXT.trim())return '';
 var accepted=stAcceptedParse(), m=srcChainSpan();
 if(!m||!accepted||!accepted.imprints.length)return '';
 var o='<p class="src-chain">Your words: “'+esc(ST_TEXT.slice(m.s,m.e))+'”. Kept as an imprint: '
  +esc(unpackOf('imprint'))+'</p>';
 if(stFound().length)o+='<p class="src-chain">Ready to release. '+esc(unpackOf('release'))+'</p>';
 return o;}
/* YES, NOT ME AND CORRECT IT, IN THE JOURNAL, TASKS.md SK5, 16 November.
   The engine door was built at round SK (evVerdict, engine/evidence.js) and
   the only way through it was a no said in words, srcIntentLand: there was
   no control, so a person could turn a reading down and never say one was
   theirs. This is the onboarding mirror's row ported, not a new one: obRow
   in ui/onboard.js, the same .ob-as group with an aria-label, the same
   .ob-a buttons carrying .on and aria-pressed, the same status line under
   an answer, and Correct it opening the same .ob-f box with the mirror's
   own label and its own Read my correction.

   WHAT DIFFERS FROM THE MIRROR, AND WHY. The mirror names an address,
   because it is the sheet that asks. Here a place is said only about a
   claim the person confirmed or corrected (point 7, engine/qcheck.js, and
   EV_PLACEABLE), so a row before an answer says their own words back and
   no place, and a Yes is what lets the place be said. One row a claim with
   words in this conversation (srcLedgerNow, the ledger the ask is built
   from), in the ledger's own order, so the control and the questions can
   never be about two different readings. A row the person said Not me to
   stays, pressed, so they can change their mind: EV_MOVES draws an arrow
   out of every person state.

   EVERY LINE IT SHOWS PASSES srcVetSay, the SK5 rule, and a line that
   fails is dropped and never shown unchecked. A row whose own words line
   fails has nothing true to say and is not drawn at all.

   A CORRECTION'S WORDS ARE KEPT WITH THE ENTRY, since 29 November. They go
   through evVerdict into SRC_VERDICTS, so the claim is corrected for the
   rest of the entry, and at Commit evKept keeps the seat, the answer and
   the words (EV_KEEP_FIX), once the privacy words said so: the status line
   under Not quite, and the held list in Settings (ACC_HELD, ui/account.js).
   Until then it kept the seat and the answer only, and the line said that. The words are not quoted back either: point 3 holds a quote
   to letters in the entry, and a correction is not in it.

   Built once for what it depends on, the way srcAskVetted is: the ledger,
   the answers and the open box. srcPaint runs on every key. */
/* LOOSENED TO A CONVERSATION, 17 November. The owner, on an audit that
   named this panel as one cause of the stiffness: "let's loosen it so it
   feels a bit more conversational." It read as a form: their word back, a
   row of Yes, Not me and Correct it, and an instruction above it all, "Say
   Yes to each one that fits you." Now each row is Source AI's own turn, its
   guess said out loud and a question after it, and the three presses are
   the three ways a person would actually answer that question. The engine
   door is the same (evVerdict), the values are the same (yes, no, fix), and
   what Commit keeps is the same.

   THE ONE INVARIANT, HELD AND NOT LOOSENED. Before the person answers, the
   place is a guess and the sentence says so ("My guess is it sits ..."). It
   is said as fact ("It lands ...") only once they said it fits or corrected
   it, EV_PLACEABLE, exactly as before. Every line still passes srcVetSay. */
var SRC_VFIX='', SRC_VFIXT='', SRC_VK='', SRC_VH='';
var SRC_VSTAT={yes:'Okay, that fits.',
 /* not "leave it alone": the sniffer reads alone as a feeling, and point 6
    refuses a line that puts a feeling the person never said in their mouth.
    Caught by tests/srcchat.js, which found the status line missing. */
 no:'Got it, not you. I won’t ask about it for the rest of this entry, and Commit keeps it as a no.',
 /* SK1, 29 November: Commit keeps the correction's own words now, and this
    line is the privacy words saying so where they are typed */
 fix:'Okay, got it. Commit keeps your words here with the story, on this device.'};
var SRC_VBTN={yes:'That fits', no:'Not me', fix:'Not quite'};
function srcVerdictHtml(){
 if(stSafe()||!ST_TEXT.trim())return '';
 /* the theme is in the key because seatCol reads it, so a cached row
    would otherwise keep the last theme's hairline after a switch */
 var L=srcLedgerNow(), k=SRC_LEDGER_K+'\u0000'+JSON.stringify(SRC_VERDICTS)+'\u0000'+SRC_VFIX+'\u0000'+S.theme;
 if(k===SRC_VK)return SRC_VH;
 var ctx={text:srcConvText(), ledger:L}, rows='';
 /* and then the one door, Stage 5. The rows are a standing control beside
    the person's own buttons, not a reply to their newest turn, so their
    newest turn and Move on are not read against them: a row asking "Does
    that fit?" is how a person turns a reading down at all */
 var vet=function(line,seat){
  return srcVetSay(line,ctx,seat).ok&&srcLineOk(line,srcTalkCtx({target:seat, passed:false, last:''}))?line:'';};
 (L.order||[]).forEach(function(seat){
  var c=L.claims[seat]; if(!c||!(c.mentions>0))return;
  var w=srcQuote(c.words), said=w?vet(srcMirror(w),seat):''; if(!said)return;
  var a=c.verdict?c.verdict.v:'', st=a&&SRC_VSTAT[a]?vet(SRC_VSTAT[a],seat):'';
  /* fact after a yes or a correction; a guess, with its question, before;
     after a no, nothing about a place at all */
  /* NO GUESSED PLACE ON THE ROW, 5 December, the owner: "doesn't need to
     guess the person's body location. It needs to ask them." The row asks
     whether the word is theirs; where it sits is said only once their own
     words placed it (c.placed), and asked in the conversation, never here */
  var at=(a==='yes'&&c.placed)?vet('It lands '+srcPlace(c.band)+'.',seat):'';
  if(!at&&!a)at=vet('Does that sound like you?',seat);
  var b=function(v,on){return '<button type="button" class="ob-a'+(on?' on':'')+'" aria-pressed="'+!!on
   +'"'+(STV.unsaved?' disabled':'')+' data-srcv="'+v+'" data-seat="'+esc(seat)+'">'+SRC_VBTN[v]+'</button>';};
  rows+='<div class="ob-row src-vrow" data-srcvrow="'+esc(seat)+'" style="--c:'+seatCol(c.band)+'">'
   +'<p class="ob-p ob-rowp src-ai">'+esc(said)+(at?' '+esc(at):'')+'</p>'
   +'<div class="ob-as" role="group" aria-label="'+esc(said)+'">'
   +b('yes',a==='yes')+b('no',a==='no')+b('fix',a==='fix'||SRC_VFIX===seat)+'</div>'
   +(st?'<p class="ob-p ob-dim ob-rowst src-ai">'+esc(st)+'</p>':'')
   +(SRC_VFIX===seat?'<div class="ob-f"><label for="srcvfix">What is it really? Say it in your own words.</label>'
    +'<textarea id="srcvfix" rows="2">'+esc(SRC_VFIXT)+'</textarea>'
    +'<div class="ob-acts" style="margin-top:8px"><button type="button" class="btn pri" data-srcvread="'+esc(seat)+'">Use my words</button></div></div>':'')
   +'</div>';});
 var hd=vet('Here is what I picked up. Tell me where I am off.',null);
 SRC_VH=rows?'<div class="src-v" aria-label="What I picked up in your words">'
  +'<p class="ob-p ob-dim src-ai">'+srcMark()+(hd?'<span class="src-ai-t">'+esc(hd)+'</span>':'')+'</p>'+rows+'</div>':'';
 SRC_VK=k; return SRC_VH;}
/* a press lands through evVerdict and nothing else, then the panel repaints
   and the focus goes back to the control pressed, as obRenderKeep does */
function srcVerdictWire(h){
 var again=function(sel){srcPaint(); stRelPanel(); var x=document.querySelector(sel); if(x)x.focus();};
 h.querySelectorAll('[data-srcv]').forEach(function(btn){btn.onclick=function(){
  if(STV.unsaved)return;
  var v=btn.getAttribute('data-srcv'), seat=btn.getAttribute('data-seat');
  var sel='[data-srcv="'+v+'"][data-seat="'+seat+'"]';
  if(v==='fix'){SRC_VFIX=SRC_VFIX===seat?'':seat; SRC_VFIXT='';
   srcPaint(); var t=document.getElementById('srcvfix'); if(t)t.focus(); else again(sel); return;}
  var r=evVerdict(SRC_VERDICTS,seat,v); if(r.ok)srcLandVerdicts(r.verdicts);
  if(SRC_VFIX===seat){SRC_VFIX=''; SRC_VFIXT='';}
  again(sel);};});
 var ta=document.getElementById('srcvfix');
 if(ta)ta.oninput=function(){SRC_VFIXT=ta.value;};
 h.querySelectorAll('[data-srcvread]').forEach(function(btn){btn.onclick=function(){
  if(STV.unsaved)return;
  var seat=btn.getAttribute('data-srcvread'), t=document.getElementById('srcvfix');
  var r=evVerdict(SRC_VERDICTS,seat,'fix',t?t.value:'');
  /* an empty box is not a correction: evVerdictOk refuses it, and the box
     stays open with the focus in it rather than claiming anything landed */
  if(!r.ok){if(t)t.focus(); return;}
  srcLandVerdicts(r.verdicts); SRC_VFIX=''; SRC_VFIXT='';
  again('[data-srcv="fix"][data-seat="'+seat+'"]');};});}
function srcThread(turn,heard,cur,acts,why){
 var ents=srcHistoryEntries(), pr=null, last=-1;
 SRC_CHAT.forEach(function(r,i){if(r.w==='src')last=i;});
 var o='<ol class="src-th" aria-label="Conversation">';
 SRC_CHAT.forEach(function(r,i){
  /* a reply's reading is the entry as it stood when it was sent */
  if(r.w==='me'&&r.rg===undefined){pr=pr||srcPrior(ents);
   var hh=srcHear(ST_TEXT.slice(0,r.b),pr); r.rg=hh.top?hh.top.rung:0; r.bd=hh.top?hh.top.band:null;}
  var cls='src-tn src-tn-'+(r.w==='me'?'me':(i===last?'now':'past'));
  o+='<li class="'+cls+'"'+(r.w==='src'&&i!==last?' aria-label="An earlier turn"':'')+'>';
  /* ONE BUBBLE SHAPE, round of 29 October: see the ruling at .src-bub in
     the shell. The per-turn seat colour on the AI bubble's edge is gone
     with its own border scheme; r.bd and the rung read above still feed
     srcThreadNow's own seat colour where a live ask still uses one
     (srcLand's style argument), unrelated to the bubble's own ground. */
  if(r.w==='me')o+='<div class="src-bub src-bub-me"><p class="src-me">'+srcMeHtml(r.a,r.b)+'</p></div>';
  else if(i===last)o+='<div class="src-bub src-bub-src">'+srcThreadNow(r,turn,heard,acts,why)+'</div>';
  else o+='<div class="src-bub src-bub-src src-bub-past"><p class="src-q">'+esc(r.q)+'</p></div>';
  o+='</li>';});
 return o+'</ol>';}
/* the thread beside an entry srcSafe stops (srcPaint above): the person's
   rows as they are, every Source AI row as an earlier turn, and the safe
   row, already built, where the reply would be */
function srcThreadSafe(row){
 var o='<ol class="src-th" aria-label="Conversation">';
 SRC_CHAT.forEach(function(r){
  if(r.w==='me')o+='<li class="src-tn src-tn-me"><div class="src-bub src-bub-me"><p class="src-me">'+srcMeHtml(r.a,r.b)+'</p></div></li>';
  else o+='<li class="src-tn src-tn-past" aria-label="An earlier turn"><div class="src-bub src-bub-src src-bub-past"><p class="src-q">'+esc(r.q)+'</p></div></li>';});
 return o+'<li class="src-tn src-tn-now">'+row+'</li></ol>';}
/* the one live Source AI row, in the panel's own markup for each move.
   NO GAUGE AND NO WHY HERE ANY MORE, round of 28 October, his words: "I
   don't want to see the questions written out, this needs to be a two-way
   conversation between me and the source." A labelled "Why" paragraph and a
   rung gauge beside "Next question" are a readout glued to the side of the
   conversation, not a thing either side would say. What Source AI actually
   says is still exactly r.q, word for word; the reasoning that used to
   print here still runs and still decides what gets asked (srcWhy, srcLog),
   it is only no longer printed as its own block. */
function srcThreadNow(r,turn,heard,acts,why){
 var o='';
 if(r.mp)return '<span class="src-wait" role="status" aria-label="SeaQ is preparing a reply"><span></span><span></span><span></span></span>';
 if(turn.move==='ask'&&(!r.mRecovery||!r.mq||/\?\s*$/.test(r.q)))
  o+=srcLand('src-q',r.q,'--c:'+seatCol(turn.band))
   +'<div class="src-row"><button type="button" class="btn" id="srcpass">Move on</button>'
   +'<span class="src-note">Answer below, or leave it.</span></div>';
 /* the row's own words since 31 October: after "Cool." a turn is answered
    with a listening line, and the note stands under "Cool." alone */
 else if(turn.move==='pass')
  o+='<p class="src-q">'+esc(r.q)+'</p>'+(r.key==='pass'?'<p class="src-note">Nothing more asked in this entry.</p>':'');
 else if(turn.move==='vent')
  o+='<p class="src-q">'+esc(r.q)+'</p>';
 else{
  o+='<div class="src-ask">'+srcLand('src-open'+(r.key.indexOf('say|')===0?' quiet':''),r.q)+acts+'</div>';
  if(SRC_DNONE&&turn.move==='open')
   o+='<p class="src-note">Nothing read yet, so there is nothing of yours to ask from. Write a line first.</p>';}
 return o;}
/* THE RAIL HOST IS STATIC, SO IT IS EMPTIED ON THE WAY OUT. A hidden surface
   never sits in the document asserting a stale reading, the rule Summary
   already keeps. setTab calls this on every tab but Story. The bank closes
   with it, so the rail a person comes back to on another tab is that tab's. */
function stRailClear(){
 if(typeof mjPlace==='function')mjPlace();
 /* #imp is the Imprints page's since 27 November and stImpsClear empties it */
 STV.bank=false; document.body.classList.remove('st-bank');
 /* and the Full view's left rail goes with it, for the same reason: #stleft
    is a static host in #lcol, and the class that shows it is this tab's.
    STV.dash itself is kept, so a person who left in Full comes back in Full,
    and stRender writes the class again on the way in. */
 var l=document.getElementById('stleft'); if(l&&l.innerHTML)l.innerHTML='';
 document.body.classList.remove('st-full');}

/* THE AVATAR SORT, AVF-20, 5 December (Avatar Stage 3c). The plan put an
   Avatar sort beside Weight and Story; his 1 December ruling took the sort
   row away and made the switch automatic ("no row at all"). THE TEAM'S PICK,
   open to his correction, keeps both: no button, and once the story is no
   longer being told, the lanes read by what the person put on their avatar
   first and by weight second, the order every release door already offers
   (avatarRank, engine/avatar.js). A lane's pull is the strongest pull the
   avatar has on any imprint in it, read through avatarPull on the imprint's
   own seat, fetter and address name, so the lanes and the release queue
   cannot disagree about what the avatar asks for. An avatar that says
   nothing about this story pulls no lane, and then this is Weight exactly:
   stAvatarPulls is false and STV.sort stays 'weight', so nothing a person
   saw before an avatar existed moves. Reading it writes nothing. */
function stLanePull(imps){
 if(typeof avMarksNow!=='function'||typeof avatarPull!=='function')return 0;
 var M=avMarksNow(), best=0;
 (imps||[]).forEach(function(im){var n=BY[im.node];
  var v=avatarPull({b:im.band, cf:im.fetter, k:n?n.k:im.name},M); if(v>best)best=v;});
 return best;}
function stAvatarPulls(){
 var p=ST_PARSED; if(!p||!p.imprints||!p.imprints.length)return false;
 return stLanePull(p.imprints)>0;}
var ST_BKEY={}; Object.keys(K2BAND).forEach(function(k){ST_BKEY[K2BAND[k]]=k;});
function stLaneModel(){
 var p=ST_PARSED,imps=p?p.imprints:[],rg={},wds={},heard=STR.heard;
 ((heard&&heard.seats)||[]).forEach(function(s){rg[s.band]=s.rung;wds[s.band]=s.words;});
 var first={},cnt={};
 STR.marks.forEach(function(m){if(!m.bn)return;
  if(first[m.bn]==null||m.t0<first[m.bn])first[m.bn]=m.t0; if(!m.aside)cnt[m.bn]=(cnt[m.bn]||0)+1;});
 var seatW={}; BANDS.forEach(function(b){seatW[b]=p&&p.bands[ST_BKEY[b]]?p.bands[ST_BKEY[b]]:0;});
 var byBand={}; imps.forEach(function(im){(byBand[im.band]=byBand[im.band]||[]).push(im);});
 var lanes=[],keyOf;
 if(STV.sort==='charge'&&imps.length){
  var fb={};
  Object.keys(byBand).forEach(function(b){var t={};byBand[b].forEach(function(im){t[im.fetter]=(t[im.fetter]||0)+im.amt;});
   fb[b]=Object.keys(t).sort(function(x,y){return t[y]-t[x];})[0];});
  var L={};
  imps.forEach(function(im){var f=im.fetter,c=CHILD.filter(function(x){return x.nm===f;})[0];
   var o=L[f]=L[f]||{key:'c:'+f,label:f,seat:c?c.seat:im.band,icon:c?c.ic:null,active:true,
    weight:0,rung:0,first:1e9,bands:[],imps:[]};
   o.weight+=im.amt; o.imps.push(im); if(o.bands.indexOf(im.band)<0)o.bands.push(im.band);
   o.rung=Math.max(o.rung,rg[im.band]||0); if(first[im.band]!=null)o.first=Math.min(o.first,first[im.band]);});
  lanes=Object.keys(L).map(function(k){return L[k];}).sort(function(a,b){return b.weight-a.weight||a.first-b.first;});
  keyOf=function(m){return m.bn&&fb[m.bn]?'c:'+fb[m.bn]:null;};}
 else{
  lanes=BANDS.slice().reverse().map(function(b,i){return {key:b,label:b,seat:b,icon:null,band:b,body:i,
   active:seatW[b]>0||cnt[b]>0||first[b]!=null,weight:seatW[b],rung:rg[b]||0,
   first:first[b]!=null?first[b]:1e9,bands:[b],imps:byBand[b]||[],words:wds[b]||[],count:cnt[b]||0};});
  if(STV.sort==='avatar')lanes.forEach(function(l){l.pull=stLanePull(l.imps);});
  var cmp={seat:function(a,b){return a.body-b.body;},
   heard:function(a,b){return a.first-b.first||a.body-b.body;},
   weight:function(a,b){return b.weight-a.weight||a.body-b.body;},
   avatar:function(a,b){return b.pull-a.pull||b.weight-a.weight||a.body-b.body;},
   rung:function(a,b){return b.rung-a.rung||b.weight-a.weight||a.body-b.body;}}[STV.sort==='charge'?'seat':STV.sort];
  lanes.sort(cmp);
  keyOf=function(m){return m.bn||null;};}
 /* the seat the story keeps returning to, Route's dwell, stress lines on it */
 var dw=null,best=0; Object.keys(cnt).forEach(function(b){if(cnt[b]>best){best=cnt[b];dw=b;}});
 var dwKey=dw?(STV.sort==='charge'?keyOf({bn:dw}):dw):null;
 return {lanes:lanes,keyOf:keyOf,dwell:best>=2?dwKey:null};}
/* THREE VIEWS OF ONE READ, round IW, his words: "add little three icons for
   the three versions of the imprint, so I can see toggle through, see which
   ones I like." All three are drawn on the one canvas off the same marks,
   rungs and bands, so switching changes the drawing and never the reading.
     lanes  what shipped at round IJ: Trace's strip chart with Route's line
            through it and the five sorts. The default, because he approved it.
     ring   mockup A of round HT, proto/story-redesign: the Field small, seven
            seat arcs in the Field's own order, a spoke per kept word.
     strip  mockup C of round HT, Trace as first drawn and as he picked it in
            round IG: fixed body lanes, the newest word at the right edge and
            the chart sliding left as the story is written.
   The sort still orders the list under all three. Only Lanes re-orders its
   chart by it, because the other two were drawn in body order on purpose. */
var ST_VIEWS=[
 ['lanes','Lanes','Lanes: Trace and Route together, the view wired in',
  'M3 20h18M6 17v-4M10 17v-9M14 17v-3M18 17v-7M6 11l4-5 4 6 4-4'],
 ['ring','Ring','Ring: the seven assemblage points as a circle, a spoke for each word kept',
  'M12 3.5a8.5 8.5 0 1 1 0 17a8.5 8.5 0 1 1 0-17M12 9.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5M12 7V3.5M16.3 14.5l3 1.7M7.7 14.5l-3 1.7'],
 ['strip','Strip','Strip: Trace as first drawn, sliding left as you write',
  'M3 6.5h13M3 12h13M3 17.5h13M19.5 4v16M8 12V9M12 6.5V4M14 17.5v-3']];
/* inline styles only, because the page's stylesheet is not this file's to
   change. .st-ico is the Bank and Vault's own button, so the three carry the
   tap floor, the pressed ring and the Punch treatment those two already have. */
function stViewHtml(){
 return '<span role="group" aria-label="Imprints view" style="display:inline-flex;gap:4px;flex:0 0 auto">'
  +ST_VIEWS.map(function(v){
   return '<button type="button" class="st-ico" data-view="'+v[0]+'" aria-pressed="'+(STV.view===v[0])+'" '
    +'aria-label="'+esc(v[1])+'" title="'+esc(v[2])+'">'+stSvg(v[3])+'</button>';}).join('')+'</span>';}
function stView(v){
 if(STV.view===v)return; STV.view=v;
 /* the Strip's slide is banked from the moment it is up, never before */
 STC.shift=0; STC.lastN=STR.toks.length; stSeatT(); STC.dirty=true;
 /* moved to .st-chd, round of 29 October: see the ruling at stRender */
 document.querySelectorAll('[data-view]').forEach(function(b){
  b.setAttribute('aria-pressed',b.getAttribute('data-view')===v);});}
/* NO BUTTONS LEFT TO PRESS, 1 December: STV.sort is set for this render
   before this runs (see the note above its call), never by a click here
   any more. #stsort stays in the markup, empty, rather than torn out,
   same discipline as ST_SORTS and the seat/rung/charge branches below it:
   reachable by nothing, left alone rather than cut blind. */
function stSortPaint(){
 var el=document.getElementById('stsort'); if(!el)return;
 el.innerHTML='';}

/* ============================================================
   THE INSTRUMENT. Trace and Route, one canvas.

   From Trace: every word written is a tick on the floor, left to right in
   the order it was written, and a word the sniffer kept rises into its lane
   as tall as it weighs. From Route: a dashed line runs from each kept word to
   the next, so the story's path through the body is drawn over the bars, and
   the lane the story keeps returning to carries stress lines. The heaviest
   word is named on the chart; where the chart is wide enough, every kept
   word is.

   IT DRAWS ON THE PRODUCT'S OWN FRAME. The main loop in ui/ui.js calls
   stFrame while the Story is up, so there is no second requestAnimationFrame
   running behind another tab, and leaving the tab stops it by construction.
   It paints only while something is moving: the springs, or the stress
   lines, which are still under reduced motion.
   ============================================================ */
var STC={cv:null,g:null,W:0,H:0,dpr:1,lane:{},items:{},prev:{},ro:null,dirty:true,last:0,
 lm:{lanes:[],keyOf:function(){return null;},dwell:null},
 GL:94,GR:64,FLOOR:22,TOP:6,shift:0,lastN:0,
 sync:function(){var now={},items=STC.items;
  STC.stressTo=performance.now()+ST_STRESS_MS;
  /* at is when the word landed, which the Ring's ripple reads. The prototype
     stamped it when the flying chip arrived; there is no chip here, see the
     head of this file, so it is stamped when the read first holds the word. */
  STR.marks.forEach(function(m){now[m.key]=m;
   if(!items[m.key])items[m.key]={m:m,g:REDUCED?1:0,gv:0,alive:true,at:performance.now()};
   else{items[m.key].m=m;items[m.key].alive=true;}});
  Object.keys(items).forEach(function(k){if(!now[k])items[k].alive=false;});
  /* the Strip slides only once the words are packed at their narrowest, the
     prototype's rule: before that each word already moves the strip left by
     a whole step, because the newest word is pinned to the right edge. */
  var N=STR.toks.length;
  if(STV.view==='strip'&&N>STC.lastN&&!REDUCED&&stStripDx()<=3)STC.shift+=(N-STC.lastN)*3;
  STC.lastN=N;
  stSeatT();
  STC.dirty=true;}};
/* the chart's colours, read off the lighting rather than typed. A seat
   colour comes through seatCol, which is the ladder every HTML ring uses. */
function stCol(b){var c=seatCol(b);return /^#[0-9a-f]{6}$/i.test(c)?hx(c):STC.acc;}
function stRgb(s){var m=String(s||'').match(/[\d.]+/g); if(!m||m.length<3)return null;
 var v=m.slice(0,3).map(Number);
 /* color(srgb 0.1 0.2 0.3) is what a colour built with color-mix computes to */
 if(/^color\(/.test(s))v=v.map(function(x){return Math.round(x*255);});
 return v;}
function stInk(){
 var w=document.getElementById('stcvw'), k=w&&w.querySelector('.st-cvk');
 STC.ink=(w&&stRgb(getComputedStyle(w).color))||[239,237,232];
 STC.dim=(k&&stRgb(getComputedStyle(k).color))||[148,144,138];
 STC.acc=(k&&stRgb(getComputedStyle(k).borderTopColor))||[126,184,212];}
function stSize(){
 var w=document.getElementById('stcvw'), cv=document.getElementById('stcv'); if(!w||!cv)return;
 STC.cv=cv; STC.g=cv.getContext('2d');
 STC.dpr=atuDpr(2);
 STC.W=w.clientWidth; STC.H=w.clientHeight;
 cv.width=Math.round(STC.W*STC.dpr); cv.height=Math.round(STC.H*STC.dpr);
 /* a narrow chart gives the lane names the room and drops the gutter a
    word would otherwise be named in */
 STC.GL=STC.W<420?84:94;
 STC.lit=S.theme; stInk(); STC.dirty=true;}
function stBox(){return {x0:STC.GL,x1:STC.W-STC.GR,y0:STC.TOP,y1:STC.H-STC.FLOOR};}
/* the lane targets: an empty lane is kept, thin, so a slot keeps its place */
function stRelayout(){
 STC.lm=stLaneModel();
 /* a chart with no height yet places nothing; the observer lays it out the
    moment it has one, and a lane born there starts at its own place */
 if(STC.H<=STC.FLOOR+STC.TOP){STC.dirty=true;return;}
 var q=stBox(),L=STC.lm.lanes,tot=0; L.forEach(function(l){tot+=l.active?1:0.42;});
 var u=tot?(q.y1-q.y0)/tot:0,y=q.y0,T={};
 L.forEach(function(l){var h=u*(l.active?1:0.42);T[l.key]={y:y,h:h};y+=h;});
 Object.keys(STC.lane).forEach(function(k){if(!T[k])STC.lane[k].gone=true;});
 Object.keys(T).forEach(function(k){var o=STC.lane[k];
  if(!o||o.gone&&o.a<.02)STC.lane[k]={y:T[k].y,h:T[k].h,vy:0,vh:0,a:REDUCED?1:0,ty:T[k].y,th:T[k].h};
  else{o.ty=T[k].y;o.th=T[k].h;o.gone=false;}});
 STC.dirty=true;}
function stDx(){var q=stBox(),N=Math.max(1,STR.toks.length);return Math.max(3,Math.min(22,(q.x1-q.x0-8)/N));}
function stXOf(j){var q=stBox(),N=STR.toks.length,dx=stDx();
 return N*dx<=q.x1-q.x0-4?q.x0+4+j*dx:q.x1-(N-1-j)*dx;}
/* the springs. Critically damped enough that a sort slides rather than
   rings, stepped at 120 a second whatever the frame rate. */
function stStep(dt){
 var moving=false;
 Object.keys(STC.items).forEach(function(k){var it=STC.items[k],t=it.alive?1:0;
  if(REDUCED){it.g=t;it.gv=0;}else{var a=220*(t-it.g)-2*.55*14.8*it.gv;it.gv+=a*dt;it.g+=it.gv*dt;}
  if(Math.abs(t-it.g)>.004||Math.abs(it.gv)>.004)moving=true;
  if(!it.alive&&it.g<0.01&&Math.abs(it.gv)<0.01)delete STC.items[k];});
 Object.keys(STC.lane).forEach(function(k){var o=STC.lane[k],ta=o.gone?0:1;
  if(REDUCED){o.y=o.ty;o.h=o.th;o.a=ta;o.vy=o.vh=0;if(o.gone)delete STC.lane[k];return;}
  var sub=Math.max(1,Math.ceil(dt/(1/120))),sd=dt/sub;
  for(var s=0;s<sub;s++){var a=170*(o.ty-o.y)-2*.86*13*o.vy;o.vy+=a*sd;o.y+=o.vy*sd;
   var a2=170*(o.th-o.h)-2*.86*13*o.vh;o.vh+=a2*sd;o.h+=o.vh*sd;}
  o.a+=(ta-o.a)*Math.min(1,dt*9);
  if(Math.abs(o.ty-o.y)>.2||Math.abs(o.th-o.h)>.2||Math.abs(ta-o.a)>.01)moving=true;
  if(o.gone&&o.a<.02)delete STC.lane[k];});
 return moving;}
/* THE STRESS LINES MOVE WHILE THE READING IS MOVING, AND THEN HOLD.
   The prototype pulsed them for ever. On the product that is a canvas
   repainting sixty times a second on a page where somebody is typing, inside
   a stage the Glass lightings blur behind: measured in the design gate's own
   Chromium, the Glass white lighting could not finish its transition, two
   reads of the body 120ms apart came back equal half way, and the child
   treatment gate scored its pills against a ground that was half dark. They
   pulse for a few seconds after each change in what was read and then stand
   at the middle of their swing, which is where reduced motion puts them. */
var ST_STRESS_MS=2600;
function stFrame(ts){
 /* the clock, ahead of the canvas guard below, so a recording still ticks
    on a frame where the chart itself has nothing to draw. */
 stMicTick();
 if(!STC.cv||!STC.cv.isConnected){if(document.getElementById('stcv'))stSize();else return;}
 var dt=Math.min(.05,(ts-(STC.last||ts))/1000); STC.last=ts;
 var live=!REDUCED&&STC.lm.dwell&&performance.now()<(STC.stressTo||0);
 var moving=stStep(dt);
 /* the seat springs only drive the Ring and the Strip, so Lanes pays for
    nothing it does not draw */
 if(STV.view!=='lanes')moving=stSeatStep(dt)||moving;
 /* one more frame once the pulse ends, so it comes to rest at the still phase */
 if(!live&&STC.pulsing){STC.pulsing=false;STC.dirty=true;}
 if(live)STC.pulsing=true;
 if(!moving&&!live&&!STC.dirty)return;
 STC.dirty=false; stDraw();}
function stDraw(){
 if(STV.view==='ring')return stDrawRing();
 if(STV.view==='strip')return stDrawStrip();
 var g=STC.g,q=stBox(),W=STC.W,H=STC.H; if(!g||!W||!H)return;
 var ink=STC.ink,dim=STC.dim,wide=W>=900;
 g.setTransform(STC.dpr,0,0,STC.dpr,0,0); g.clearRect(0,0,W,H);
 /* the lanes: a floor line, the name, the rung pips, stress lines on the dwell */
 STC.lm.lanes.forEach(function(l){var o=STC.lane[l.key];if(!o)return;
  var c=stCol(l.seat),al=o.a,y=o.y,h=o.h,on=l.active;
  if(STV.hot===l.key){g.fillStyle=rgba(c,.08*al);g.fillRect(4,y,W-8,h);}
  g.beginPath();g.moveTo(q.x0,y+h-1);g.lineTo(q.x1,y+h-1);g.strokeStyle=rgba(c,(on?.24:.07)*al);g.lineWidth=1;g.stroke();
  var ly=y+h*.6;g.textBaseline='middle';
  /* a lane too thin to carry a name carries its ring only, never a name over
     its neighbour's */
  if(h<12){if(h>=6){g.beginPath();g.arc(15,y+h/2,Math.min(4,h/2-1),0,TAU);g.strokeStyle=rgba(c,.4*al);g.lineWidth=1.2;g.stroke();}}
  else{
   if(l.icon){g.save();g.translate(8,ly-7);g.scale(14/24,14/24);g.strokeStyle=rgba(c,al);g.lineWidth=1.8*24/14;
    g.lineJoin='round';g.lineCap='round';g.stroke(new Path2D(l.icon));g.restore();}
   else{g.beginPath();g.arc(15,ly,4,0,TAU);g.strokeStyle=rgba(c,(on?1:.45)*al);g.lineWidth=1.6;g.stroke();}
   g.fillStyle=rgba(on?mixc(c,ink,.12):c,(on?1:.6)*al);g.font='600 12px Onest,system-ui,sans-serif';g.textAlign='left';
   g.fillText(l.label.length>11&&STC.GL<94?l.label.slice(0,10)+'.':l.label,26,ly);}
  if(h>=11)for(var i=0;i<10;i++){var lit=i<Math.round(l.rung);
   g.fillStyle=lit?rgba(c,al):rgba(c,(i>=SRC_ASK-1?.3:.12)*al);g.fillRect(W-STC.GR+8+i*5,ly-5,3,10);}
  if(STC.lm.dwell===l.key&&l.rung>=1){var str=Math.min(1,l.rung/10),gp=3.2-1.1*str,f=(REDUCED||!STC.pulsing)?.5:((performance.now()/1400)%1);
   for(var k=0;k<3;k++){var pos=k+f,sa=str*Math.sin(Math.PI*pos/3)*.45*al;if(sa<.02)continue;
    [-1,1].forEach(function(sg){var yy=y+h*.5+sg*(h*.18+pos*gp);g.beginPath();g.moveTo(q.x0,yy);g.lineTo(q.x1,yy);
     g.strokeStyle=rgba(c,sa);g.lineWidth=1;g.stroke();});}}});
 g.save();g.beginPath();g.rect(q.x0,0,q.x1-q.x0+2,H);g.clip();
 /* THE FLOOR IS GONE, round of 28 October, his words: "get rid of those
    rainbow colours on the bottom, those don't do anything." It ticked every
    word read, kept ones in their seat colour, under the lanes this canvas
    still draws. dx and tw stay: the bars below still measure a word's
    width by them. */
 var dx=stDx(),tw=Math.max(1.5,dx-(dx>8?4:2));
 /* the bars */
 var pts=[];
 Object.keys(STC.items).forEach(function(k){var it=STC.items[k],m=it.m,g1=Math.max(0,it.g);if(g1<.01||m.t0<0)return;
  var x=stXOf(m.t0),x2=stXOf(m.t1)+tw;
  /* a calm word said with a no is set aside like any other word, P3-1 of the
     inference audit: drawn dashed and faint, never as the solid bar of a calm
     that counted */
  if(m.coh){var cy=H-STC.FLOOR+2-10*g1;
   if(m.aside){g.strokeStyle=rgba(STC.acc,.55);g.setLineDash([2,2]);g.strokeRect(x+.5,cy+.5,x2-x-1,2);g.setLineDash([]);return;}
   g.fillStyle=rgba(STC.acc,.9);g.fillRect(x,cy,x2-x,3);return;}
  var lk=STC.lm.keyOf(m),o=lk&&STC.lane[lk];if(!o)return;
  var c=stCol(m.bn),hh=Math.max(3,g1*(0.22+0.78*m.depth)*o.h*.82),base=o.y+o.h-1,al=o.a;
  if(m.aside){g.strokeStyle=rgba(c,.55*al);g.setLineDash([2,2]);g.strokeRect(x+.5,base-hh+.5,x2-x-1,hh-1);g.setLineDash([]);}
  else{g.fillStyle=rgba(c,al);g.fillRect(x,base-hh,x2-x,hh);
   /* a modifier's share of the bar is drawn lighter, so "really tight" shows
      how much of its height the "really" added */
   if(m.mod){var hb=hh/m.mod.f;g.fillStyle=rgba(mixc(c,ink,.55),al);g.fillRect(x,base-hh,x2-x,hh-hb);}}
  pts.push({m:m,x:(x+x2)/2,y:base-hh,g:g1,c:c});});
 pts.sort(function(a,b){return a.m.s-b.m.s;});
 /* the route over the bars, Route's dashed trajectory, grown as each word lands */
 g.lineWidth=1.6;g.setLineDash([4,4]);
 for(var i=1;i<pts.length;i++){var a=pts[i-1],b2=pts[i],gg=Math.max(0,Math.min(1,b2.g));if(gg<.01)continue;
  var grd=g.createLinearGradient(a.x,a.y,b2.x,b2.y);
  grd.addColorStop(0,rgba(a.c,a.m.aside?.3:.9));grd.addColorStop(1,rgba(b2.c,b2.m.aside?.3:.9));
  g.strokeStyle=grd;g.beginPath();var mx=(b2.x-a.x)/2;g.moveTo(a.x,a.y);
  var N=18;for(var s2=1;s2<=Math.round(N*gg);s2++){var tt=s2/N,u=1-tt;
   var xx=u*u*u*a.x+3*u*u*tt*(a.x+mx)+3*u*tt*tt*(b2.x-mx)+tt*tt*tt*b2.x,
       yy=u*u*u*a.y+3*u*u*tt*a.y+3*u*tt*tt*b2.y+tt*tt*tt*b2.y;g.lineTo(xx,yy);}
  g.stroke();}
 g.setLineDash([]);
 /* the stations on the line, and the newest one lit */
 pts.forEach(function(p,i){var r=2.6+2.4*p.m.depth;
  if(i===pts.length-1){var hg=g.createRadialGradient(p.x,p.y,0,p.x,p.y,15);hg.addColorStop(0,rgba(p.c,.45));hg.addColorStop(1,rgba(p.c,0));
   g.fillStyle=hg;g.beginPath();g.arc(p.x,p.y,15,0,TAU);g.fill();}
  /* THE STATION IS HOLLOW BY CUTTING, NOT BY PAINTING. It was filled with a
     ground colour read off the panel, and the panel's ground is the ink at 3
     per cent, so the read came back as the ink itself and every station drew
     as a solid white dot on the dark lightings. Cutting the disc out of the
     canvas lets the lighting's own ground show through, on all seven. */
  g.save();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(p.x,p.y,r,0,TAU);g.fill();g.restore();
  g.beginPath();g.arc(p.x,p.y,r,0,TAU);
  if(p.m.aside)g.setLineDash([2,2]);g.strokeStyle=rgba(p.c,p.m.aside?.5:1);g.lineWidth=1.6;g.stroke();g.setLineDash([]);});
 /* the words: the heaviest always, the rest where there is room */
 var kink=null;pts.forEach(function(p){if(!p.m.aside&&p.m.amt!=null&&(!kink||p.m.amt>kink.m.amt))kink=p;});
 var placed=[];g.font='500 12px Onest,system-ui,sans-serif';g.textAlign='center';g.textBaseline='bottom';
 pts.slice().sort(function(a,b){return (b===kink)-(a===kink)||b.m.depth-a.m.depth;}).forEach(function(p){
  if(p.m.aside&&!wide)return; if(p!==kink&&!wide&&dx<12)return; if(p.g<.6)return;
  var w=g.measureText(p.m.txt).width+6,x0=p.x-w/2,y1=p.y-6,y0=y1-14;
  if(x0<q.x0||x0+w>q.x1+2||y0<0)return;
  if(placed.some(function(r){return !(x0+w<r[0]||x0>r[2]||y1<r[1]||y0>r[3]);}))return;
  placed.push([x0,y0,x0+w,y1]);g.fillStyle=p.m.aside?rgba(dim,.9):rgba(mixc(p.c,ink,.15),1);g.fillText(p.m.txt,p.x,y1);});
 var N2=STR.toks.length;if(N2){var px=stXOf(N2-1)+dx;g.fillStyle=rgba(STC.acc,.55);g.fillRect(px,q.y0,1,H-q.y0-6);}
 g.restore();}
function stHot(k){
 if(STV.hot===k)return; STV.hot=k; STC.dirty=true;
 document.querySelectorAll('#stimps .st-grp').forEach(function(gp){gp.classList.toggle('hot',gp.getAttribute('data-k')===k);});}

/* ============================================================
   THE RING AND THE STRIP, PORTED FROM proto/story-redesign/src/shared.js,
   its VA and VC. The drawing is the prototype's, number for number. What
   changed is only where the numbers come from, and each change is the one
   this file already made for Lanes:
     the read is STR and ST_PARSED, not the prototype's own copy of it
     colours come through stCol and the lighting's ink, dim and accent, so
       both views follow all seven lightings rather than the Dark one the
       prototype was drawn on
     a hollow is cut, not painted, for the reason given at the stations
     the frame is the product's own, and it stops when nothing moves
   ============================================================ */
/* THE SEATS, AS SPRINGS. The prototype's targets, unchanged:
     rd   the entry's reading at the seat, parseStory bands over three, capped at ten
     rg   the rung, srcHear
     bend the Field's own stress curve, frStress in ui/wheel.js, which is the
          prototype's frStressP on the same LEVER_MU, so it is called rather
          than copied a second time */
var STSEAT={}; BANDS.forEach(function(b){STSEAT[b]={rd:0,rv:0,rdT:0,rg:0,rgv:0,rgT:0,bend:0,bv:0,ph:0,rise:0};});
function stSeatT(){
 var p=ST_PARSED,rg={},snap=STV.view==='lanes';
 ((STR.heard&&STR.heard.seats)||[]).forEach(function(s){rg[s.band]=s.rung;});
 BANDS.forEach(function(b){var o=STSEAT[b],k=ST_BKEY[b],t=p&&p.bands[k]?Math.min(10,p.bands[k]/3):0;
  if(t>o.rdT+0.01)o.rise=1.6; o.rdT=t; o.rgT=rg[b]||0;
  /* WHILE LANES IS UP THE SPRINGS ARE NOT STEPPED, so they are held at their
     targets instead. Left behind, a switch to the Ring grew every arc and
     spoke from nothing for a reading that had not changed, which is the
     motion that says a word landed when none had, the defect the head of
     stRender records for the lanes. */
  if(snap){o.rd=t;o.rg=o.rgT;o.rv=o.rgv=o.bv=0;o.bend=frStress(t);o.rise=0;}});}
function stSeatStep(dt){
 var moving=false,now=performance.now();
 BANDS.forEach(function(b){var o=STSEAT[b],tb=frStress(Math.max(0,o.rdT));
  if(REDUCED){o.rd=o.rdT;o.rg=o.rgT;o.rv=o.rgv=0;o.bend=tb;o.bv=0;o.rise=0;return;}
  var sub=Math.max(1,Math.ceil(dt/(1/120))),sd=dt/sub;
  for(var s=0;s<sub;s++){
   var a=144*(o.rdT-o.rd)-2*.72*12*o.rv;o.rv+=a*sd;o.rd+=o.rv*sd;
   var a2=196*(o.rgT-o.rg)-2*.8*14*o.rgv;o.rgv+=a2*sd;o.rg+=o.rgv*sd;
   /* the Field's bend: w 14, damping .42, so it lands a fifth past its mark */
   var a3=196*(tb-o.bend)-2*.42*14*o.bv;o.bv+=a3*sd;o.bend+=o.bv*sd;}
  o.rise=Math.max(0,o.rise-dt); o.ph+=dt*(o.rise>0?0.9:0);
  if(Math.abs(o.rdT-o.rd)>.004||Math.abs(o.rv)>.004||Math.abs(o.rgT-o.rg)>.004||Math.abs(o.rgv)>.004
   ||Math.abs(tb-o.bend)>.002||Math.abs(o.bv)>.004||o.rise>0)moving=true;});
 if(STV.view==='strip'){STC.shift*=REDUCED?0:Math.exp(-dt*9);
  if(STC.shift>.05)moving=true; else STC.shift=0;}
 /* the ripple outlives the spoke's spring by a few hundred milliseconds, and
    a frame that stopped with it would leave a ring standing on the canvas */
 if(STV.view==='ring'&&!REDUCED)Object.keys(STC.items).forEach(function(k){if(now-(STC.items[k].at||0)<900)moving=true;});
 return moving;}
/* the seven sectors in the Field's own order and size: Root at twelve
   o'clock, clockwise, each as wide as its share of the somatic addresses */
var ST_SECT=null;
function stSect(){
 if(ST_SECT)return ST_SECT;
 var cnt={},a=-Math.PI/2,o={};W.forEach(function(n){cnt[n.b]=(cnt[n.b]||0)+1;});
 BANDS.forEach(function(b){var w=(cnt[b]||0)/W.length*TAU;o[b]={a0:a,a1:a+w};a+=w;});
 return (ST_SECT=o);}
/* ---- A. THE LISTENING RING ---- */
function stDrawRing(){
 var g=STC.g,CW=STC.W,CH=STC.H; if(!g||!CW||!CH)return;
 var s=Math.min(CW,CH)/300,q={cx:CW/2,cy:CH/2,core:22*s,sp0:28*s,spL:44*s,ring:100*s};
 var SE=stSect(),ink=STC.ink,acc=STC.acc,now=performance.now();
 g.setTransform(STC.dpr,0,0,STC.dpr,0,0); g.clearRect(0,0,CW,CH); g.setLineDash([]);
 /* the seat arcs, bent by the Field's rule, and the fringes past five */
 BANDS.forEach(function(b){var o=STSEAT[b],S_=SE[b],c=stCol(b),gap=.025,heard=o.rgT>0||o.rd>0.05;
  var r=q.ring+o.bend*9*s;
  g.beginPath();g.arc(q.cx,q.cy,r,S_.a0+gap,S_.a1-gap);g.strokeStyle=rgba(c,heard?.92:.2);g.lineWidth=5*s;g.lineCap='butt';g.stroke();
  /* the rung, ten ticks along the outside of the arc; seven to ten are the end it asks at */
  for(var i=0;i<10;i++){var a=S_.a0+gap+(i+.5)/10*(S_.a1-S_.a0-2*gap),on=i<Math.round(o.rg),ask=i>=SRC_ASK-1,r0=r+8*s,r1=r0+(ask?8:6)*s;
   g.beginPath();g.moveTo(q.cx+Math.cos(a)*r0,q.cy+Math.sin(a)*r0);g.lineTo(q.cx+Math.cos(a)*r1,q.cy+Math.sin(a)*r1);
   g.strokeStyle=on?rgba(c,1):rgba(c,heard?(ask?.4:.18):.08);g.lineWidth=(on?2.2:1.3)*s;g.stroke();}
  var str=Math.max(0,o.bend);
  if(str>=.03){var gp=(10-6*str)*s,f=REDUCED?.5:(o.ph-Math.floor(o.ph)),lift=mixc(c,ink,.55);
   for(var k=0;k<5;k++){var pos=k+f,al=Math.pow(Math.min(1,str),1.3)*Math.sin(Math.PI*pos/5)*.85;if(al<.02)continue;
    g.beginPath();g.arc(q.cx,q.cy,r+22*s+pos*gp,S_.a0+gap*2,S_.a1-gap*2);g.strokeStyle=rgba(k%2?c:lift,al);g.lineWidth=(k%2?1.1:1.6)*s;g.stroke();}}
  if(heard){var am=(S_.a0+S_.a1)/2,lr=q.ring-15*s;g.fillStyle=rgba(c,.95);g.font='600 '+Math.max(11,11*s)+'px Onest,system-ui,sans-serif';
   g.textAlign='center';g.textBaseline='middle';g.fillText(b,q.cx+Math.cos(am)*lr,q.cy+Math.sin(am)*lr);}});
 /* the spokes, one per kept stretch of text, as long as it weighed */
 var per={},coh=[];
 Object.keys(STC.items).forEach(function(k){var it=STC.items[k];
  if(it.m.coh){coh.push(it);return;} if(!it.m.bn||!SE[it.m.bn])return; (per[it.m.bn]=per[it.m.bn]||[]).push(it);});
 Object.keys(per).forEach(function(b){var L=per[b].sort(function(x,y){return x.m.s-y.m.s;}),S_=SE[b],c=stCol(b),n=L.length;
  L.forEach(function(it,j){var a=S_.a0+(j+1)/(n+1)*(S_.a1-S_.a0),g1=Math.max(0,it.g),len=q.sp0+g1*(0.25+0.75*it.m.depth)*q.spL,
   ca=Math.cos(a),sa=Math.sin(a);if(g1<.01)return;
   g.beginPath();g.moveTo(q.cx+ca*q.sp0,q.cy+sa*q.sp0);g.lineTo(q.cx+ca*len,q.cy+sa*len);
   if(it.m.aside){g.setLineDash([2*s,3*s]);g.strokeStyle=rgba(c,.45);}else{g.setLineDash([]);g.strokeStyle=rgba(c,1);}
   g.lineWidth=2.2*s;g.lineCap='round';g.stroke();g.setLineDash([]);
   /* a degree word's share of the spoke is drawn lighter, as on Lanes */
   if(it.m.mod&&!it.m.aside){var base=q.sp0+g1*(0.25+0.75*it.m.depth/it.m.mod.f)*q.spL;
    g.beginPath();g.moveTo(q.cx+ca*base,q.cy+sa*base);g.lineTo(q.cx+ca*len,q.cy+sa*len);g.strokeStyle=rgba(mixc(c,ink,.6),1);g.lineWidth=3*s;g.stroke();}
   var age=(now-(it.at||0))/900;
   if(age<1&&!REDUCED){var rr=(6+10*age)*s;g.beginPath();g.arc(q.cx+ca*len,q.cy+sa*len,rr,0,TAU);g.strokeStyle=rgba(c,.5*(1-age));g.lineWidth=1.4*s;g.stroke();}});});
 /* the core. A coherent word places nothing, so it lands here and grows
    nothing. Hollow by cutting, like the stations on Lanes. */
 g.save();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(q.cx,q.cy,q.core,0,TAU);g.fill();g.restore();
 /* and a calm word said with a no is drawn set aside here too, P3-1, and
    does not brighten the core it did not reach */
 var cohKept=coh.filter(function(it){return !it.m.aside;}).length;
 g.beginPath();g.arc(q.cx,q.cy,q.core,0,TAU);g.strokeStyle=rgba(acc,Math.min(1,.35+.1*cohKept));g.lineWidth=1.4*s;g.stroke();
 coh.forEach(function(it,j){var a=-Math.PI/2+j*.5,g1=Math.max(0,it.g),r0=q.core+3*s,r1=r0+6*s*g1;
  g.beginPath();g.moveTo(q.cx+Math.cos(a)*r0,q.cy+Math.sin(a)*r0);g.lineTo(q.cx+Math.cos(a)*r1,q.cy+Math.sin(a)*r1);
  if(it.m.aside){g.setLineDash([2*s,2*s]);g.strokeStyle=rgba(acc,.45);}else{g.setLineDash([]);g.strokeStyle=rgba(acc,1);}
  g.lineWidth=2*s;g.stroke();g.setLineDash([]);});
 g.lineCap='butt';}
/* ---- C. THE TRACE, AS FIRST DRAWN: THE STRIP ---- */
function stStripBox(){return {x0:70,x1:STC.W-60,y0:8,y1:STC.H-26};}
function stStripLane(b){var q=stStripBox(),i=BANDS.length-1-BANDS.indexOf(b),h=(q.y1-q.y0)/7;return {y:q.y0+i*h,h:h};}
/* a chart with no width yet reads as packed, and would bank a slide it never
   drew; nothing slides until the canvas has been measured */
function stStripDx(){var q=stStripBox(),N=Math.max(1,STR.toks.length);
 return STC.W?Math.max(3,Math.min(9,(q.x1-q.x0-8)/N)):9;}
function stStripX(j){var q=stStripBox(),N=STR.toks.length;return q.x1-(N-1-j)*stStripDx()-STC.shift;}
function stDrawStrip(){
 var g=STC.g,CW=STC.W,CH=STC.H; if(!g||!CW||!CH)return;
 var q=stStripBox(),dx=stStripDx(),ink=STC.ink,dim=STC.dim,acc=STC.acc;
 g.setTransform(STC.dpr,0,0,STC.dpr,0,0); g.clearRect(0,0,CW,CH); g.setLineDash([]);
 BANDS.forEach(function(b){var l=stStripLane(b),c=stCol(b),o=STSEAT[b],heard=o.rgT>0;
  g.beginPath();g.moveTo(q.x0,l.y+l.h-1);g.lineTo(q.x1,l.y+l.h-1);g.strokeStyle=rgba(c,heard?.22:.07);g.lineWidth=1;g.stroke();
  g.fillStyle=rgba(c,heard?1:.76);g.font='600 12px Onest,system-ui,sans-serif';g.textAlign='right';g.textBaseline='middle';g.fillText(b,q.x0-10,l.y+l.h*.6);
  for(var i=0;i<10;i++){var on=i<Math.round(o.rg);g.fillStyle=on?rgba(c,1):rgba(c,i>=SRC_ASK-1?.3:.12);g.fillRect(CW-54+i*5,l.y+l.h*.6-5,3,10);}});
 g.save();g.beginPath();g.rect(q.x0,0,q.x1-q.x0+8,CH);g.clip();
 /* every word read, a tick on the floor; the ones it kept rise into their seat */
 STR.toks.forEach(function(o,j){var x=stStripX(j);if(x<q.x0-8)return;
  g.fillStyle=o.m?rgba(o.m.bn?stCol(o.m.bn):acc,1):rgba(dim,.45);g.fillRect(x,CH-20,Math.max(1.5,dx-3),o.m?9:6);});
 Object.keys(STC.items).forEach(function(k){var it=STC.items[k],m=it.m,g1=Math.max(0,it.g);if(g1<.01||m.t0<0)return;
  var x=stStripX(m.t0),x2=stStripX(m.t1)+Math.max(5,dx-1.5);
  /* a calm word said with a no, set aside as on the lanes, P3-1 */
  if(m.coh){var cy=CH-20-12*g1;
   if(m.aside){g.strokeStyle=rgba(acc,.55);g.setLineDash([2,2]);g.strokeRect(x+.5,cy+.5,x2-x-1,2);g.setLineDash([]);return;}
   g.fillStyle=rgba(acc,.9);g.fillRect(x,cy,x2-x,3);return;}
  if(!m.bn)return;
  var l=stStripLane(m.bn),c=stCol(m.bn),hh=g1*(0.2+0.8*m.depth)*l.h*.9,base=l.y+l.h-1;
  if(m.aside){g.strokeStyle=rgba(c,.55);g.setLineDash([2,2]);g.strokeRect(x+.5,base-hh+.5,x2-x-1,hh-1);g.setLineDash([]);return;}
  g.fillStyle=rgba(c,1);g.fillRect(x,base-hh,x2-x,hh);
  if(m.mod){var hb=hh/m.mod.f;g.fillStyle=rgba(mixc(c,ink,.55),1);g.fillRect(x,base-hh,x2-x,hh-hb);}});
 var N=STR.toks.length;if(N){var px=stStripX(N-1)+dx;g.fillStyle=rgba(acc,.55);g.fillRect(px,q.y0,1,CH-q.y0-6);}
 g.restore();
 g.fillStyle=rgba(dim,.9);g.font='12px Onest,system-ui,sans-serif';g.textAlign='right';g.textBaseline='middle';g.fillText('read',q.x0-10,CH-15);}

/* ---- the words under the chart and the tag beside its name ----
   THE TAG IS EMPTY UNTIL THERE IS SOMETHING TO SAY. Round LO, his words:
   "For the imprints, I remove the text saying imprints not read yet, unless
   that does something specific." Checked before it was cut: it was the tag's
   fourth state, shown only with the box empty and nothing committed since
   the page opened, and it did nothing. It was not a control, nothing reads
   it, and it said the same thing as the list directly under it, "You have
   not written anything yet. Whatever you write gets pulled apart and
   collected here", and as the empty chart beside it. On a phone that list
   is folded away behind List, and there the empty chart and the empty box
   with its placeholder still say it, the chart on the same line of sight
   the tag sat on.
   THE "N PENDING" STATE IS GONE TOO, 6 November, his words looking at this
   exact screen: "it says imprints 11 pending, just get rid of the 11
   pending, because that's bullshit." The pills under it already say there
   is something there by being there, the same reasoning round of 29
   October used to cut the pending count that used to repeat per seat
   group below (still true, see the note at stListPaint). Two states are
   left, and the span stays in place empty otherwise, because it is the
   spacer that holds the view icons at the row's right edge (the Bank and
   the Vault moved to the list's own header, round of 29 October, see the
   ruling at stRender). */
function stPendPaint(){
 var e=document.getElementById('stpend'); if(!e)return;
 var n=ST_PARSED?ST_PARSED.imprints.length:0;
 e.textContent=n?'':(ST_TEXT.trim()?'Nothing kept yet':(STV.lastFound.length?'Committed':''));
 var l=document.getElementById('stlist'); if(l)l.textContent=n?'List '+n:'List';}
/* THE CAPTION UNDER THE CHART IS GONE, round of 29 October, his words:
   "get rid of the text that says 29 words read to kept." stCtrPaint used
   to write it into #stctrt; both are gone with it, #stctr's own div along
   with them since it held nothing else. The counts themselves, kept, set
   aside after a no, about someone else, still come off STR.marks and
   STR.toks exactly as this function read them; tests/sniffpage.js reads
   them the same way directly off STR now rather than off a caption built
   to show a person, which is a cleaner read in its own right and not only
   a consequence of the caption going. */

/* ============================================================
   THE LIST, in the lanes' order, so a sort moves the chart and the list
   together. Inferred imprints fold to one pill per seat and charge, the
   shipped round GR rule: four addresses the words did not name are one
   reading, not four findings. Or the vault, when it is open.
   ============================================================ */
function stSvg(d){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';}
var ST_SEEN={};
function stListPaint(){
 var hd=document.getElementById('stlshd'), box=document.getElementById('stimps'); if(!hd||!box)return;
 if(STV.dash&&typeof j3Plate==='function'){j3Plate(hd,box);return;}
 if(STV.list==='vault'){stVaultPaint(hd,box);return;}
 /* the person's own draft is not read onto a worked example's page */
 var p=showOnly()?null:ST_PARSED,n=p?p.imprints.length:0,o='';
 /* THE HEADING AND THE EMPTY-STATE SENTENCE ARE GONE, round of 29 October,
    his words: "get rid of the text pending imprints by seat... you have not
    written anything yet." The sort control above it still says which sort
    is active; the box is simply blank until there is something to list. */
 hd.textContent='';
 if(!n){ box.innerHTML=''; ST_SEEN={}; return; }
 var seen={};
 STC.lm.lanes.forEach(function(l){if(!l.imps||!l.imps.length)return;var c=seatCol(l.seat),pills=[],fold={};
  /* AN AXIS NAMED IS NOT AN ADDRESS NAMED, S4 of the 9 October sniffer audit,
     ruling 5. Every pill that was not inferred was titled "Named by the
     words." over an address name, and the words never name an address: a
     named imprint is the axis the words named, at an address the engine
     picked by susceptibility, so "I was furious" titled Pride as named. A
     stated imprint was worse: its node is only the seat's first address,
     which does not carry the fetter, so "I am exhausted" printed Pride.
     A stated imprint now folds to its fetter like an inferred one, because
     it has no address of its own, and each title says what the words did. */
  /* AND A NAMED IMPRINT FOLDS TOO, P0-3 of the inference audit, 23 October.
     It printed the address, so "My father died last year" showed a pill
     reading Martyrdom, and the one sentence saying the engine chose it sat in
     a hover title a phone never shows. The words named the feeling and only
     the feeling, so every pill prints the feeling at its seat. */
  l.imps.slice().sort(function(a,b){return b.amt-a.amt;}).forEach(function(im){
   var fk=(im.stated?'s:':im.inferred?'i:':'n:')+im.band+':'+im.fetter;
   if(!fold[fk]){fold[fk]={label:STV.sort==='charge'?im.band:im.fetter,amt:0,inf:!!(im.inferred||im.stated),
    st:!!im.stated,band:im.band,fet:im.fetter};pills.push(fold[fk]);}
   fold[fk].amt+=im.amt;});
  /* THE "ONLY FROM" WARNING IS GONE, S1, because its case is. It was written
     for a seat charged by parseStory from words srcHear set aside, the two
     halves of the engine disagreeing. Since S1 a word said with a no charges
     no seat, so a lane here always has a word that counts, and a note that
     said otherwise would be a false sentence. */
  /* THE PENDING COUNT IS GONE FROM EVERY GROUP HEADING, round of 29
     October, his words: "get rid of one pending, one pending." It repeated
     once per seat and said nothing the pills under it did not already
     show by being there. The charge sort's own note, which seats a charge
     group spans, is a different sentence and stays. */
  var note='';
  if(STV.sort==='charge')note='<em>at '+l.bands.map(srcSeatSay).join(', ')+'</em>';
  var sym=l.icon?stSvg(l.icon):'<span class="st-ring"></span>';
  o+='<div class="st-grp'+(STV.hot===l.key?' hot':'')+'" data-k="'+esc(l.key)+'" style="--c:'+c+'">'
   +'<div class="st-ghd"><b>'+sym+esc(l.label)+'</b>'+note+'</div><div class="st-pills">'
   +pills.map(function(q){var k=l.key+':'+q.label;seen[k]=1;
    return '<span class="st-pill'+(q.inf?' inf':'')+(ST_SEEN[k]?'':' new')+'" style="--c:'+seatCol(q.band)+'" '
     +'title="'+esc(q.st?'Your words named '+String(q.fet||'').toLowerCase()+'. This point has no address for it, so the charge stays at the point.'
      :q.inf?'The point was read. The words did not name this address.'
      :'Your words named '+String(q.fet||'').toLowerCase()+'.')+'">'
     +'<span class="st-ring"></span>'+esc(q.label)+' <small>+'+fmtPct('atom',q.amt)+'</small></span>';}).join('')
   +'</div></div>';});
 ST_SEEN=seen; box.innerHTML=o;
 box.querySelectorAll('.st-grp').forEach(function(gp){
  gp.onmouseenter=function(){stHot(gp.getAttribute('data-k'));};gp.onmouseleave=function(){stHot(null);};});}

/* ============================================================
   THE VAULT: WHAT HAS ACTUALLY BEEN RELEASED, read off the record.

   A release writes one key per pattern into the record's meter, address,
   channel and line, meterRun in engine/schema.js, and a dated first per
   address, meterFirst. That is the whole history and it is the person's own:
   nothing here is inferred from charge, which also moves by writing and by
   the sliders. A worked example has no meter of its own, because a release
   is refused on one, so its vault is honestly empty.
   ============================================================ */
function stVaultRows(){
 var m=(typeof CURP!=='undefined'&&CURP&&CURP.meter)||null, by={}, first={};
 ((m&&m.unique)||[]).forEach(function(k){var id=+String(k).split(':')[0];if(BY[id])by[id]=(by[id]||0)+1;});
 ((m&&m.firsts)||[]).forEach(function(f){if(/^addr:\d+$/.test(f.k))first[+f.k.slice(5)]=f.t;});
 return Object.keys(by).map(function(id){return {n:BY[+id],lines:by[id],t:first[id]||''};})
  .sort(function(a,b){return String(b.t).localeCompare(String(a.t))||b.lines-a.lines;});}
function stVaultCount(){
 var e=document.getElementById('stvn'); if(e){
  /* THE PATTERNS RUN, NOT THE ADDRESS COUNT, rule 176: the vault's number is the total lines said across what was released */
  var n=stVaultRows().reduce(function(a,v){return a+v.lines;},0); e.textContent=n?String(n):'\u2013';}}
function stVaultPaint(hd,box){
 var rows=stVaultRows();
 hd.textContent='Released';
 box.innerHTML=rows.length?rows.map(function(v){
   return '<div class="st-grp" style="--c:'+seatCol(v.n.b)+'"><div class="st-ghd"><b><span class="st-ring"></span>'
    +esc(v.n.k)+'</b><em>'+esc(v.n.b)+', '+v.lines+(v.lines===1?' pattern':' patterns')+'</em></div></div>';}).join('')
  :'<p class="st-none">Nothing released yet. What a release runs is kept here.</p>';}

/* ============================================================
   THE RELEASE PANEL, CUT TO HIS WORDS, AND TO THE CARD'S. Round IG: "it's
   release your selections, pace, and how many patterns ... and this, just,
   run release button." Commit 2c6e38b made that cut on the release card in
   ui/release.js, and this panel is cut the same way so the two surfaces say
   one thing: the selection as rings and nothing else, Pace, Patterns, and
   Run release. No address rows, no weights, no price, no count printed as a
   figure or a sentence. The price is still enforced, at the card's door.

   WHICH ADDRESSES, in the order his chain reads. What was picked in the bank
   first, because picking there is how he said he chooses. Otherwise what this
   entry reaches, or the last committed one's, because the chain is journal,
   imprint, release. Otherwise the three heaviest held. Every ring starts
   selected and a tap takes it out of the run; its name is its label.

   PACE AND PATTERNS ARE THE CARD'S OWN TWO FIELDS, RUN.pace and RUN.dose,
   so a setting made here is the setting the run uses and there is one of
   each. Patterns is the dose a channel, fifty by default, the engine's
   LINES_PER_CH, and Pace is 1 at speaking pace. relPick reads the pace back
   off RUN.speed, so the speed is written to match rather than the pace
   being set twice.

   RUN RELEASE BEGINS THE RUN. The setup is here, so the card opens on the
   opening rather than on a second copy of this panel. It presses the card's
   own Begin, inside this press, because Begin is also the gesture a browser
   needs before it will speak. A spent allowance has no Begin, and the card
   stays on its refusal and names the way out, which this panel must not
   duplicate. There is no Cancel here: nothing has started until Run release,
   and the card that opens carries Pause and Stop.
   ============================================================ */
var ST_OFF={};
/* the person's ticks on a list the release asked about, and the list they
   were given on, and how long that list may be (ASKED, NOT PICKED, in
   stRelModel) */
var ST_ASK={of:null, on:{}}, ST_ASK_N=4;
function stRelModel(){
 if(typeof mjFeed==='function')mjFeed();
 var r=compute(), bySq=function(a,b){return b.sq-a.sq;};
 /* THE AVATAR ORDERS THIS TOO, AVS4, 17 November: "have Source attach what
    I'm tagging to my releases, so that it can prioritise those releases". The
    sort below was the charge alone, so a fetter the person tagged on their
    avatar waited behind any heavier address the entry reached. avRank
    (ui/avatarui.js, over engine/avatar.js avatarRank) puts what the avatar
    pulls first and keeps the charge as the order inside each level, so a
    person with nothing on their avatar gets exactly the order they had. It
    only reorders what was already going to be offered: the named cut above
    the slice still decides which addresses are candidates, so a run still
    runs only what the words named (tests/releasechain.js, check 2). */
 var rank=function(L){return typeof avRank==='function'?avRank(L):L.sort(bySq);};
 var picked=Object.keys(IMP_PICK).filter(function(k){return IMP_PICK[k];})
  .map(function(k){return BY[+k];}).filter(function(n){return n&&n.cf;});
 var found=stFound(), take;
 /* WHAT THE WORDS NAMED RUNS, 17 October. These were the heaviest three of
    everything the entry reached, and charge lands per feeling, so a feeling
    with fewer addresses reads heavier at each of them: "My father died ... I
    feel completely alone" ran Addiction, Lust and Shame of Desire, filled in at
    a sacral the words never named, said "that I am in apathy" a hundred times
    a block, and left out the four grief addresses it did name. The shame story
    did the same. Filling the three up with them kept two of the shame story's
    three on apathy, so a filled in address runs only when the words named
    none, and the welcome never names one as what is being released while a
    named one exists. Weight still orders what runs. An entry from before the
    split carries no .named and reads as it always did. */
 var cut=found.named||0;
 /* A STALE LAST ENTRY IS NOT A LIVE PREVIEW, 10 November, found by the
    team reviewing his repeated "there's three icons, there's no persona
    loaded" complaint after the first, confirmed fix (the third tier,
    below) did not account for everything he was seeing. stFound() itself
    falls back to STV.lastFound the moment nothing is typed (its own
    return found.length?found:STV.lastFound), so a person who has
    committed anything, ever, sees that commit's own real addresses here
    on every return to a blank page, forever, with no story open and
    nothing picked. That is the actual "no persona loaded, still three
    icons" he kept reporting, not the live-draft preview this tier is
    meant to be. found!==STV.lastFound is the one test that tells a
    genuine live parse (a new array, every time something is typed) apart
    from the recycled one stFound() hands back on empty input; the model
    already computed this distinction for its own fromLast flag and
    simply never gated take on it.

    BUT found!==STV.lastFound ALSO READS FALSE RIGHT AFTER A COMMIT, 11
    November, bug #164. stCommit stores the just-committed entry's own
    addresses as STV.lastFound (the line this comment already names), then
    sends the person straight to this same release panel -- which is the
    product's own intended flow, "commit, then the release offers what you
    just wrote." found===STV.lastFound in BOTH that moment and the stale
    one above; object identity alone cannot tell "just committed, not yet
    released" from "released already, or never coming back to it". The
    difference is STV.lastOpen, set true by stCommit and stOwn's own reset,
    cleared the moment relPick actually runs a release against this same
    entry (ui/release.js), so "stale" now means specifically "closed",
    never merely "not the newest object". */
 var live=found.length&&(found!==STV.lastFound||STV.lastOpen===true);
 /* ASKED, NOT PICKED, 5 December, the same ruling as the body place that
    day, the owner: "The Source AI doesn't need to guess the person's body
    location. It needs to ask them." Words are read at a seat and a feeling,
    and which addresses inside that feeling runs was the sort's: the heaviest
    three, every one ticked. Measured on "I am furious at my brother.": the
    words name Anger, parseStory reaches Pride, Arrogance, Competition and
    Anger at the solar plexus, and the panel came up with Pride, Arrogance
    and Competition ticked and Release live, and the one address actually
    called Anger cut off as the fourth. Nobody was asked.

    So what the words reached is offered as a question, ST_ASK_N of them, one
    feeling's worth at one seat (parseStory's own Math.min(4, ...)), and
    none is ticked: Release counts what the person ticks, and stays off
    until they tick one. The onboarding mirror already works this way, "Only
    a yes goes into your release" (obRow, ui/onboard.js). A pick from the
    bank (IMP_PICK) is the person's own choice already and is not asked
    again. The ticks belong to the list they were given on (ST_ASK.of, the
    entry or the draft), so a new entry never arrives pre-ticked by an old
    one. */
 var ask=!picked.length&&!!live;
 if(picked.length)take=rank(picked);
 else if(live)take=rank(cut?found.slice(0,cut):found.slice()).slice(0,ST_ASK_N);
 /* THE THIRD TIER IS GONE, 10 November, his words looking at the live
    panel: "there's three icons that start there. There should be
    nothing." With nothing picked and nothing in the live story, this used
    to fall back to the whole record's own heaviest three addresses ever
    carried, an always-on "what would release right now" preview wearing
    the same real address names a genuine selection shows. The row reads
    as the person's own nothing-yet state, not as a feature, the same rule
    every other section on this page already keeps, so the fallback is cut
    outright rather than gated: take stays empty, and stRelPanel's own
    if(!M.take.length) guard, already written, already does the rest. */
 else take=[];
 var of=ask?(found===STV.lastFound?'t:'+STV.lastT:'draft'):null;
 if(ST_ASK.of!==of)ST_ASK={of:of, on:{}};
 /* A BANK PICK NEVER ASKS AGAIN, P0 Lance reported live, 8 December, his
    words: "I have my patterns already selected. Why do I have to reselect
    them in the selection panel? ... They should already be selected. The
    release button should already be available because they should already
    be active. I shouldn't have to reactivate." ST_OFF used to let a bank
    pick be tapped back out here, a second selection step on top of the one
    already made in the bank (IMP_PICK), so every address picked there still
    needed a tap here before Release would count it. A choice made in the
    bank is the choice; this panel states it rather than asking for it
    again. Only the ASKED case above (nothing in the bank, a live story
    offering its own heaviest finds) is a real question with a real answer
    to tick, and keeps ST_ASK's own ticking untouched. */
 return {take:take,ask:ask,
  sel:take.filter(function(n){return !ask||ST_ASK.on[n.i]===true;}),bank:!!picked.length,
  added:!!(picked.length||live),
  fromLast:!picked.length&&!!found.length&&found===STV.lastFound};}
/* the three settings' ring icons, drawn once: a dial, a pass that repeats,
   and a wave */
var ST_FLD_IC={speed:'<path d="M4.5 16a7.5 7.5 0 0 1 15 0"/><path d="M12 16l3.6-4.2"/><circle cx="12" cy="16" r="1.3"/>',
 dose:'<path d="M5 9.5h12.5l-3-3M19 14.5H6.5l3 3"/>',
 tone:'<path d="M4 12h1.5M8 8.5v7M12 5.5v13M16 9v6M20 11v2"/>',
 /* a speech bubble, for the fourth cell below */
 voice:'<path d="M4 7.5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-6.5l-3.8 2.8v-2.8H7a3 3 0 0 1-3-3v-5z"/>'};
/* ============================================================
   THE SETTINGS ROW, ONE COPY FOR TWO PANELS, 4 December. His words: "the
   quick release should also have the same audio functionality as a normal
   release: speed, patterns, audio, voice." Those four were written inline in
   stRelPanel, once, for the ordinary Release, so the Quick Release panel
   above it (ui/quickrelease.js, qrPanelHtml) offered Text and a disabled
   Audio instead. Lifted out here so both panels print the same cells off the
   same preferences, and the ordinary row's markup is unchanged byte for
   byte. pre is the id prefix: 'str' for the ordinary row, 'qr' for Quick
   Release, never 'rel', which #rel's own card owns (the A SEPARATE ID note
   in stRelPanel says why two copies of one id cannot share a document).
   ============================================================ */
/* the two sound cells, each behind the same gate that decides whether it can
   play at all, so a browser with no audio prints neither */
function stToneCan(){return typeof accTog==='function'&&typeof bedCan==='function'&&bedCan();}
/* AUDIO STARTS ON (owner rule 174), through the one preference and not a restyled button: the first time a
   record reaches a page that carries the switch, and only if nobody has ever set its tone (uiSet marks
   ui.tonePicked on every write of it), ui.tone reads on. Held in memory and saved with the next save of
   anything, so opening a page writes nothing and a person's own choice is never overwritten. ui.qpgbin notes
   it was offered. The Quick page and the Imprints Release plate both call this one function. */
function stToneDefault(){
 if(typeof CURP!=='undefined'&&CURP&&(!CURP.ui||(CURP.ui.qpgbin===undefined&&!CURP.ui.tonePicked))&&stToneCan()){
  if(!CURP.ui)CURP.ui={}; CURP.ui.tone=true; CURP.ui.qpgbin=true;}}
function stVoiceCan(){return typeof accTog==='function'&&typeof relVoiceCan==='function'&&relVoiceCan();}
/* the handlers, which were strpace's, strtone's and strvoice's own. Every
   Speed field on the page is the one RUN.pace, so a change to one sets the
   others in place rather than redrawing, which would take the focus off the
   field a person is tabbing to. repaint redraws the panel after a switch, so
   both panels' switches say the same thing. */
function stSoundBind(root,pre,repaint){
 var f;
 if((f=root.querySelector('#'+pre+'pace')))f.onchange=function(){
  RUN.pace=Math.max(0.5,Math.min(2,Math.round((+this.value||1)*20)/20));
  RUN.speed=2.2/RUN.pace; this.value=RUN.pace;
  var me=this;
  ['strpace','qrpace'].forEach(function(id){var x=document.getElementById(id); if(x&&x!==me)x.value=RUN.pace;});};
 /* Match Release: Guided excludes voice; Audiobook allows both. Save once. */
 if((f=root.querySelector('#'+pre+'tone')))f.onclick=function(){
  if(typeof relToneOn!=='function'||typeof uiSet!=='function')return;
  var was=this.classList.contains('on'), id=this.id;
  relAudioSet('tone',!relToneOn());
  if(typeof relRender==='function')relRender();
  if(repaint)repaint();
  stSwitchBack(id,was);};
 /* VOICE, the same pair of calls as Binaural just above, writing the one
    preference the full card's own Voice switch already reads and writes
    (relVoiceWanted/relAudioSet('voice',...)), 2 December. */
 if((f=root.querySelector('#'+pre+'voice')))f.onclick=function(){
  if(typeof relVoiceWanted!=='function'||typeof relAudioSet!=='function')return;
  var was=this.classList.contains('on'), id=this.id;
  relAudioSet('voice',!relVoiceWanted());
  if(typeof relRender==='function')relRender();
  if(repaint)repaint();
  stSwitchBack(id,was);};}
/* the redraw replaces the switch: it changes from where it was, and keeps the
   keyboard (accMotionSwitch, ui/account.js) */
function stSwitchBack(id,was){
 var b=document.getElementById(id); if(!b)return;
 accMotionSwitch(id,was); b.focus({preventScroll:true});}
function stReframeDraft(){
 if(!srcHistoryAllowed(SRC_HISTORY_GRANT)||STV.unsaved||ST_TEXT.trim())return null;
 return srcCheckingReframe(CURP,STV.lastT,true);
}
/* ============================================================
   THE QUICK RELEASE LAUNCHER, UNDER CQX ON THE STORY SIMPLE VIEW. Ruled 13
   December, on the approved mini-dashboard mockup (the large soft CQX orb
   centred, a talk bar below it): under the orb an icon opens a small panel
   offering two ways through what was just said, talk it through with Source
   AI, or run a quick release out loud in the audiobook voice.

   OVERRIDES the 4 December "Story is purely conversational" ruling for this
   one surface, named once here and not relitigated: he asked for the icon on
   Story directly, and a new instruction is new information (CLAUDE.md). The
   two destinations already exist and are reused, not rebuilt: stMic starts
   the Source AI conversation, and the Imprints page carries the real quick
   release (qrPanelHtml/qrGo) with its own voice toggle, which this routes to
   with voice turned on.

   DO NEITHER AND IT IS STILL KEPT. A turn said on Story stays in the entry
   (stDraft) and Reflect's bank commits it, already true before this; the
   panel says so plainly, as a disclosure about the person's own data, not a
   caption about the screen. */
/* THE CQ SCREEN CARRIES NO TEXT, 25 December, his words over a picture of it on arrival: his old talk,
   CQ's last replies, "Keep it?" with a yes and a no, and the circle small and pushed up. "There should be
   no text popping up ever on this page." This is the one test of "on that screen": the Story view of CQ,
   not the Journal (STV.dash, where text belongs) and not the door to help. The one gate that hides
   everything else is .cq-bare in hubCss (ui/hub.js). */
function cqBare(){return typeof S!=='undefined'&&S.tab===TABREAL(TAB.STORY)&&!STV.dash&&!STV.crisis;}
/* a voice that could not be heard is a mark on Talk, never a sentence */
function stMuteTitle(){
 return voiceMonth(SRC_VOICE.fail,SRC_VOICE.code)?VOICE_MONTH_SAY:unpackOf('voice could not play');}
function stMuteMark(on){
 /* with no microphone the mark stays, whatever her own voice manages: a greeting that played took it
    off again and left nothing to say why talking did nothing */
 on=!!on||!!STV.novoice; STV.mute=on; var b=typeof document!=='undefined'&&document.getElementById('strtalk'); if(!b)return;
 b.classList.toggle('mute',!!on);
 if(on)b.setAttribute('title',stMuteTitle()); else b.removeAttribute('title');}
function stQrLaunch(){
 /* ALWAYS THERE, 25 December, his words: "the buttons are there sometimes, and then sometimes they're
    not, and they should always be there." They were cut wherever the orb view was not up, and a microphone
    that would not open is one of those (STV.novoice sets STV.chat false), so on a phone without one the
    row never came. Only the dashboard and the door to help are without it. */
 /* and on the Journal too since it is one page with Imprints, 25 December:
    CQ stands there, so its four symbols do */
 if(STV.crisis)return '';
 /* the rings are painted as the row lands, not on the next tick (ui/fivebuttons.js) */
 if(typeof fvPaint==='function')setTimeout(fvPaint,0);
 /* THE ROW IS CQ'S THREE CAN DO SYMBOLS, 22 December. The finding: nothing on
    the page said what CQ could run, and asking "what can you do" matched no
    command. Avatar, release and ritual are the three things on the owner's own
    list a tap can start, and a tap says the same words a person would
    (hubTap, ui/hub.js), so a press and a sentence are one intent and cannot
    drift apart. The middle one is the launcher that was here alone: it used to
    open a two choice sheet (stQrPanel, kept below), and a release the hub
    stages and asks "Start?" about says the same thing with the person's own
    story named, so the press no longer needs the sheet. Symbol only, the name
    is on hover and focus from gloss.js. */
 var ring='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">';
 return '<div class="st-qrl">'
  +'<button type="button" class="st-qrl-btn" id="stcd-avatar" aria-label="Ask SeaQ about your avatar"'+unpAttr('cq avatar',null,'Avatar')+'>'
  +ring+'<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0114 0"/></svg></button>'
  +'<button type="button" class="st-qrl-btn" id="stqrlaunch" aria-label="Ask SeaQ for a quick release"'
  +unpAttr('cq release',null,'Release')+'>'
  /* an exhale: a soft arc with three strokes rising off it, charge leaving,
     the gloss sentence for 'release'. Ring, never fill, and distinct from the
     theme control's own mark so it does not read as brightness. */
  +ring+'<path d="M7 17a5 5 0 0110 0"/><path d="M9 12.5V8M12 11.5V6M15 12.5V8"/></svg></button>'
  +'<button type="button" class="st-qrl-btn" id="stcd-ritual" aria-label="Ask SeaQ for your ritual"'+unpAttr('cq ritual',null,'Ritual')+'>'
  +ring+'<circle cx="12" cy="12" r="6.5"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2"/></svg></button>'
  /* and the fourth, his list: "Avatar, release, ritual, thread. That would work." One line that doubles
     back, with the open end ringed: where the talk was left */
  +'<button type="button" class="st-qrl-btn" id="stcd-thread" aria-label="Ask SeaQ where you left off"'+unpAttr('cq thread',null,'Thread')+'>'
  +ring+'<path d="M4 18c5 0 9-2 8.500-6C12 8 7 9 8 12.500c1 3 7 2.500 9.500-4"/><circle cx="18.500" cy="6.500" r="2"/></svg></button>'
  /* the fifth, something to listen to (ui/meditation.js) */
  +(typeof medAudioBtn==='function'?medAudioBtn(ring):'')
  +'</div>'
  +(typeof hubLineHtml==='function'?hubLineHtml():'');}
/* The panel is a sheet (ui/panels.js), hidden until the launcher is pressed,
   so the nocaption walk (tests/nocaption.js, which reads tabs at rest) never
   meets it; the two choices are buttons that name themselves and the one
   sentence is a data-say disclosure. */
function stQrPanel(){
 if(typeof sheetOpen!=='function')return;
 var h='<div class="st-qrp" role="group" aria-label="Quick release">'
  +'<h2 class="st-qrp-h" data-say="question">What would you like to do next?</h2>'
  +'<div class="st-qrp-opts">'
  +'<button type="button" class="btn pri st-qrp-opt" id="stqr-talk">'
  +'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">'
  +'<path d="M20 11.5a7.5 7.5 0 01-10.9 6.7L4 19.5l1.3-4.1A7.5 7.5 0 1120 11.5z"/></svg>'
  +'<span>Talk it through</span></button>'
  +'<button type="button" class="btn pri st-qrp-opt" id="stqr-rel">'
  +'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">'
  +'<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"/></svg>'
  +'<span>Release out loud</span></button>'
  +'</div>'
  +'<p class="st-qrp-note" data-say="disclosure">Do neither and what you said is still kept in your imprints.</p>'
  +'<button type="button" class="btn st-qrp-close" id="stqr-close">Close</button>'
  +'</div>';
 sheetOpen(h);
 var c=document.getElementById('sheet-card'); if(!c)return;
 var talk=c.querySelector('#stqr-talk');
 if(talk)talk.onclick=function(){ if(typeof sheetShut==='function')sheetShut();
  if(typeof stMic==='function'&&!ST_LISTEN)stMic(); };
 var rel=c.querySelector('#stqr-rel');
 if(rel)rel.onclick=function(){ if(typeof sheetShut==='function')sheetShut();
  if(typeof relAudioSet==='function')relAudioSet('voice',true);
  if(typeof setTab==='function'&&typeof TAB!=='undefined')setTab(TAB.IMPRINTS); };
 var x=c.querySelector('#stqr-close');
 if(x)x.onclick=function(){ if(typeof sheetShut==='function')sheetShut(); };}
/* ONE DELEGATED PRESS, the same shape ui/stdash.js uses for its rail: the
   launcher is rebuilt on every stRender, so the handler lives on the
   document rather than on the button. */
addEventListener('click',function(e){
 var b=e.target&&e.target.closest?e.target.closest('#stqrlaunch'):null;
 if(b){ e.preventDefault(); if(typeof hubTap==='function')hubTap('release'); else stQrPanel(); }});
/* ===========================================================================
   THE RELEASE COLUMN, IMPRINTS ROUND 11 (rules 164, 165, 170, 173, 180, 182,
   189, 193). Symmetrical: a Schedule box on top, rolled up until it is opened
   (182), a hairline, then Release with the session's pattern count as a mark
   and a number (165, 170), one card per pick with its share of that count on a
   tinted chip and a red-edged circle to take it out (164, 170), the settings in
   their own box, and the black Release now. Patterns is a slider over the
   release sizes (REL_DOSES, 24 December, over 180's 25 to 100) that the session says as a total, divided across the picks the
   way the Quick page divides its own (relDoseFor); Speed snaps to six hash
   marks and prints none of their numbers (189, 193). The total and the
   schedule live in STV, the session's own state, and nothing here is typed.
   =========================================================================== */
var IMP_SPEEDS=[0.5,0.75,1,1.25,1.5,2];
/* the nearest release size, the larger of two as near, and the largest where none is set */
function impSnapTotal(v){var t=+v||REL_DOSES[REL_DOSES.length-1], b=REL_DOSES[0]; REL_DOSES.forEach(function(d){if(Math.abs(d-t)<=Math.abs(b-t))b=d;}); return b;}
function impTotalPr(t){return ((t-REL_DOSES[0])/(REL_DOSES[REL_DOSES.length-1]-REL_DOSES[0])).toFixed(4);}
function impRelTotal(){return impSnapTotal(STV.relTotal);}
function impShare(n,total){
 n=Math.max(1,n|0);
 /* 100 across the picks is what relOpen has always run (round of the plan's lanes); any other total divides the way the Quick page does */
 return total===100?Math.max(1,Math.min(100,Math.round(100/n))):relDoseFor(n,total);}
function impSnapPace(v){var b=IMP_SPEEDS[0]; IMP_SPEEDS.forEach(function(m){if(Math.abs(m-v)<Math.abs(b-v)||(Math.abs(m-v)===Math.abs(b-v)&&m>b))b=m;}); return b;}
function impPaceTxt(v){return String(v).replace(/^0\./,'.')+'\u00d7';}
function impPlain(k){return String(k).replace(/ \((Root|Sacral|Solar|Heart|Throat|3rd Eye|Crown)\)$/,'');}
var IMP_DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
function impSchedHtml(){
 var open=!!STV.schedOpen, sc=STV.sched||{}, h='<div class="r11-sch" id="strsch" data-open="'+(open?1:0)+'">'
  +'<button type="button" class="r11-schb" id="strschb" aria-expanded="'+open+'" title="Schedule ritual. Press to open it and pick a day and time.">'
  +impIc('Cal')+'<span>Schedule ritual</span><span class="r11-chev">'+impIc('Chev')+'</span></button>';
 if(open){
  h+='<div class="r11-schp"><div class="r11-days" role="group" aria-label="Day">';
  IMP_DAYS.forEach(function(d){h+='<button type="button" class="r11-day'+(sc.day===d?' on':'')+'" data-sday="'+d+'" aria-pressed="'+(sc.day===d)+'">'+d+'</button>';});
  h+='</div><input type="time" class="r11-time" id="strstime" aria-label="Time" value="'+esc(sc.time||'')+'"></div>';}
 return h+'</div><div class="r11-hr"></div>';}
function impTotalMark(picks,total){
 /* one arc per pick, in its own seat's colour: the pattern count as a mark and then the number (rule 170) */
 var n=Math.max(1,picks.length), C=62.83, gap=3, arc=(C/n)-gap, g='';
 picks.forEach(function(a,k){g+='<circle cx="13" cy="13" r="10" fill="none" stroke="'+(IMP_BRIGHT[a.b]||'#52D7A4')
  +'" stroke-width="4" stroke-dasharray="'+Math.max(1,arc).toFixed(2)+' '+C+'" stroke-dashoffset="'+(-(k*C/n)).toFixed(2)+'" transform="rotate(-90 13 13)"/>';});
 return '<svg width="22" height="22" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="10" fill="none" stroke="rgba(27,23,20,.08)" stroke-width="4"/>'
  +(picks.length?g:'')+'</svg>'+total;}
function impRingsHtml(a){
 var col=(a&&typeof FLOW_MID!=='undefined'&&FLOW_MID[a.b])||'#2F6E92', R=[34,62,96,136,182,234], op=[.150,.128,.106,.084,.062,.040];
 return '<svg class="r11-rings" aria-hidden="true" width="100%" height="100%"><svg x="100%" y="0" overflow="visible"><g transform="translate(-40 250)" fill="none" stroke="'+col+'" stroke-width="1">'
  +R.map(function(r,i){return '<circle r="'+r+'" stroke-opacity="'+op[i].toFixed(3)+'"/>';}).join('')+'</g></svg></svg>';}
function stRelPanel(){
 var e=document.getElementById('strel'); if(!e)return;
 /* QUICK RELEASE HAS ITS OWN CARD, 14 December, his words on the Imprints
    page: Quick Release "feels like it's embedded in the release one as
    opposed to being its own separate element." Two design reviews landed on
    the same fix: its own host, #strelqr, a sibling stacked above #strel in
    .imps-r (shell/body.html), not a third column. Both hosts are painted
    here because one model decides both and the ring rows redraw both. */
 var q=document.getElementById('strelqr');
 /* ONLY ON THE IMPRINTS PAGE, 27 November. #strel is a static host there,
    and stPaintAll calls this on every keystroke on the Journal, so without
    this it painted a release nobody could see. Emptied rather than left,
    the rule Summary keeps, and #strelqr with it, so an empty red card
    never stands on another page. */
 if(!mjOn()){ if(e.innerHTML)e.innerHTML=''; if(q&&q.innerHTML)q.innerHTML=''; return; }
 stToneDefault();
 var M=stRelModel(), o='', draft=stReframeDraft();
 /* THE GRIP IS GONE, 27 November, and the rise with it. Beside the bank a
    Release that stood short under empty air was the dead zone the
    Dashboard ruling forbids, so the panel fills its pane and Run sits level
    with the bank's own foot bar, the "button level with Bank" goal of
    0ba711c8 held by the frame rather than by fitting. The drag-to-resize
    code this replaced (stRelSize, stRelGripWire, the strelh height key,
    once ST_RLH_KEY/ST_RLH_STEP below this function) is gone with it, not
    merely unused; 12 December found no caller of any of the three left
    anywhere in the tree and removed them rather than leave a comment
    naming code that no longer exists. */
 /* Quick Release belongs above the existing ordinary controls. The preview
    is inert until approved generation and usage authority exist.
    A WORKED EXAMPLE SHOWS IT, DISABLED, 5 December, P0, his words: "when I
    go to profile and load up a profile, the quick release and the release
    options are not there. However, if I switch just back to profile default,
    it returns." Every name in the profile picker but Profile is a worked
    example (loadP marks it, engine/showonly.js), and this line was gated on
    !showOnly(), so the whole panel and the Speed, Patterns, Audio and Voice
    row under it were deleted the moment one was picked, which read as the
    feature breaking. The 16 October ruling that put the gate here asks the
    opposite of a missing panel: "it allows people to see the patterns. But
    not run them... see what you're missing." So the panel draws on every
    profile and the refusal is the one qrGoReady already carried and nothing
    ever showed: on an example Go is disabled with "Open your own profile to
    use Quick Release." beside it, and qrGo asks qrGoReady again on the press,
    so a re-enabled button still runs nothing. The ordinary Release button
    keeps its preview line on an example (showNote, below), untouched.
    AND THE SENTENCE IS GONE, 13 December, his words: "get rid of the text
    that says open your own profile to use quick release." Go stays
    disabled on an example; qrGoReady marks that refusal quiet so the panel
    prints nothing under the field. */
 /* the ceiling is no longer a control on the panel, 13 December (ONE FIELD,
    NOT A SECOND RELEASE, ui/quickrelease.js), so only the draft carries
    across a redraw */
 var qrDraft=(q||e).querySelector('#qr-text');
 var qrVisible=!!q&&typeof qrPanelHtml==='function';
 var qrHtml=qrVisible?qrPanelHtml(CURP,QPG.total,M.sel.length,qrDraft?qrDraft.value:''):'';
 /* ONE RELEASE HEADING ON EVERY PROFILE. The 13 December hairline
    (.st-reldiv) and the small muted "Release" eyebrow (.st-releb) existed
    only to split two regions sharing one card, and the big Release lockup
    was dropped whenever Quick Release was drawn. With Quick Release in its
    own card there is nothing in this frame to split, so the lockup that
    always named the column when Quick Release was absent names it always,
    and the hairline and eyebrow are gone rather than kept unused. */
 var r11T=impRelTotal(), r11N=M.sel.length, r11On=M.take.filter(function(a){return M.ask?ST_ASK.on[a.i]===true:true;});
 o+=impSchedHtml()
  +'<div class="r11-hd st-rlhd"><h3 class="r11-ttl">'+impIc('Rel')+'Release</h3>'
  +'<span class="r11-cnt" title="'+r11T+' patterns this session'+(r11N>1?', divided across the '+r11N+' you picked':'')+'">'+impTotalMark(r11On,r11T)+'</span></div>'
  +'<div class="st-rlmid">';
 /* THE SENTENCE IS GONE, round of 29 October, his words: "get rid of the text
    that says nothing is held above the line yet." Run release still carries
    its own disabled state with nothing to release; this panel is simply
    blank above it until there is. */
 /* UNPACK EVERY SYMBOL, CLAUDE.md's own ruling, 10 November: he looked at
    these three rings and asked outright, "I don't understand what those
    are there for, what they do." They already carried their real name in
    a title attribute, which only a mouse hover ever shows; a phone, and
    apparently a person not hovering, saw three bare rings. The name now
    prints under each one, the same way a term of art gets its meaning
    beside it everywhere else in this product. */
 if(!M.take.length){}
 /* AND IT SAYS SO, AVS4: an address the avatar put first wears the avatar's
    own dashed ring round its node, the mark the Avatar page's seats wear for
    the same fact, and the reason is in its name on hover and to a screen
    reader. "If I don't see it in software, it doesn't exist." */
 /* ONE ROW PER ADDRESS, NOT A WRAP OF RINGS, 21 November (release
    panel-redesign). He ruled there was never a mockup behind this item and
    that he reviews in software, so this is the team's redesign, built into
    the real column. What the wrap of rings did wrong, measured on the 1600
    Dashboard with four picks: three rings on one line and the fourth alone
    under them, names at 10px wrapped to two lines ("Self- / Silencing"),
    and some 300 pixels of empty column between the rings and the footer.
    That is the dead zone and the uneven spacing the standing symmetry
    ruling (16 November) names, and the 10px name was the unpacked meaning
    printed too small to read.

    So each address is one full width row, all rows the same height and the
    same gap: the ring first (the symbol), the name second, its point third
    in its own seat colour, and on the right a ring that carries a check
    while the address is in the run and stands empty when a tap has taken it
    out. The whole row is the toggle, so the tap target is the row and not
    a 44 pixel ring. The id, data-rq, aria-pressed, the title and the
    avatar's dashed mark are the ones every gate and the run already read;
    only their layout moved. The dashed mark sits on the ring now, because
    on a row the button is no longer round. */
 /* ASKED, the list is a question and says so, once, above it: the
    onboarding mirror's own words, "each one that fits you" (stRelModel says
    why). A question is what a surface may carry (nocaption.js); nothing
    here says how to answer it, the row's empty ring does. */
 /* A BANK ROW IS STATED, NOT ASKED, same report as stRelModel's sel above.
    M.ask means a real question is open (which of these fit you); M.bank
    means the bank already answered it, so each row renders as a plain,
    unclickable confirmation: the same mark, name, point and a checkmark
    that is always on, never a button, never aria-pressed, nothing a tap
    could undo here. The ASKED list below is untouched, still real
    buttons, still ticked by a press, because that list is still a genuine
    question with no answer yet. */
 /* CHOOSE ONE OR SEVERAL, 14 December, his words: "which of these fit you
    should be like choose combinations... select single or combination for
    release." The list beneath this line was already a multi select (every
    row toggles on its own, tests/releasechain.js runs more than one at
    once); only the question read as a single pick. */
 else o+=(M.ask?'<p class="st-rlask" id="strlask">Choose one or several that fit you.</p>':'')
  +'<ul class="st-rings" role="list"'+(M.ask?' aria-labelledby="strlask"':'')+'>'+M.take.map(function(a){var on=M.ask?ST_ASK.on[a.i]===true:true;
   var why=(typeof avWhyNow==='function')?avWhyNow(a):null, nm=a.k+', '+a.b+(why?'. '+avWhySay(why):'');
   /* THE SAME IMPRINT, CARRIED ACROSS, 5 December, the team's pick for the
      release flagship's visual pass (Release board item mockups; the 3
      December handoff's "selection visually transfers a recognizable imprint
      into the composition without removing it from the authoritative bank").
      The row wears the nerve mark the pill it came from wears in the bank
      (nerve5Html, ui/component.js), read off the same weight, so the thing
      picked there is recognizably the thing here. Its meaning joins the
      row's own title and label, the unpack rule. */
   var nv5=nerve5Of(a.sq); nm+='. Nerve state, '+nv5.def;
   /* data-addr carries the address on EVERY row, asked or stated, so a row
      is identifiable by which address it is without implying it can be
      clicked; data-rq stays only on the real button, the one thing a tap
      actually changes. */
   var tag=M.ask?'button':'div', attrs=M.ask
    ?(' type="button" class="st-rq" data-rq="'+a.i+'" data-addr="'+a.i+'" aria-pressed="'+on+'" aria-label="'+esc(nm)+'" title="'+esc(nm)+'"')
    :(' class="st-rq st-rq-set" data-addr="'+a.i+'" aria-pressed="true" title="'+esc(nm+((STV.fed||{})[a.i]===1?'. From what you said today; it runs with this release.':'. Picked in your bank; it runs with this release.'))+'"');
   var bc=IMP_BRIGHT[a.b]||'#52D7A4', share=impShare(r11N,r11T);
   return '<li class="st-rq-wrap'+(why?' st-rq-av':'')+'"><'+tag+attrs+'>'
    +'<span class="st-rq-ring r11-sd" style="background:'+bc+'">'+impIc(impHubKey(a.b),'#1B1714',17)+'</span>'
    +'<span class="st-rq-t"><span class="st-rq-lb">'+esc(impPlain(a.k))+'</span></span>'
    +(M.ask?'<svg class="st-rq-ck" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/>'
      +(on?'<path d="M6.4 10.2l2.4 2.4 4.8-5"/>':'')+'</svg>'
     :'<span class="r11-pt" style="background:'+bc+'33" title="'+share+' of the '+r11T+' patterns">'+share+'</span>'
      +'<span class="r11-x" role="button" tabindex="0" data-rm="'+a.i+'" title="Take it out. It stays in your bank." aria-label="Take '+esc(a.k)+' out of the release">'+impIc('Xr')+'</span>')
    +'</'+tag+'></li>';}).join('')
  +'</ul>';
 /* AFFIRM after a commit and never while typing, ui/affirmui.js */
 if(M.fromLast&&!String(ST_TEXT||'').trim()&&!showOnly()&&typeof affDoorHtml==='function')o+=affDoorHtml('story');
 if(draft&&typeof affOpen==='function'){
  o+='<p class="src-chain">Source noticed checking in two of your entries. Does that fit?</p>'
   +'<button type="button" class="btn" id="srcdraftreframe">That fits. Draft a reframe</button>';
 }
 /* THE BINAURAL TOGGLE BELONGS HERE TOO, 9 November, his words: "why is a
    binaural audio toggle not on the release?" Only the full run screen
    (ui/release.js's own #rel, relSws) carried it; this reads and sets the
    same tone through the same relToneOn/uiSet pair the run itself plays,
    so setting it here before a run begins is the one switch read early,
    not a second one. A SEPARATE ID, strtone and not reltone: #rel sits in
    the document whether or not a run has begun (shell/body.html), so both
    switches can exist at once and a shared id would collide.

    ITS OWN WRAPPER CLASS, NOT release.js's .rel-sws. That class's rule
    only exists once relCss() has run, and relCss also registers --rc as
    a typed @property (its own "<color>" syntax block), which is a
    document-wide registration, not scoped to release.js's own markup:
    calling it from here, before any release run, made the Field dock's
    unrelated --rc/--lc custom properties (ui/ui.js, ui/component.js, a
    plain string swap, never meant to be colour-typed) start reading back
    browser-normalized rgb() instead of the literal hex seatCol hands
    them, which is exactly the regression tests/railmenu.js's RM2 caught.
    .st-relsws (shell/head.html) is a plain, always-present rule with no
    such side effect. */
 o+='</div><div class="st-rlfoot">'
  /* pace and patterns set the run, so they go with it on a worked example.
     THE BINAURAL TOGGLE MOVES INTO THIS SAME ROW, 10 November, his words:
     "the binaural audio button, you're going to move to the lower right
     next to the number of patterns," said twice in the one round. It was
     a sibling row above this one, built that way only because it needed
     to exist whether or not Speed/Patterns were drawn (bedCan() is its
     own, separate gate from showOnly()); moving it inside rel-fields ties
     its visibility to theirs too, which reads as one setting group doing
     one job (how the run plays) rather than a regression, since nothing
     here is a run control a worked example could act on anyway.
     VOICE JOINS IT HERE, 2 December, his words: "I see audio. I don't see
     binaural unless it's audio... it seems like one of the voice styles is
     missing." Real gap, confirmed: this panel's own Release button
     (#strun) fires the exact same run as the full card (ui/release.js,
     relgo), so narration already plays here whenever the full card's own
     Voice preference is on, but nothing on this panel let a person set
     that preference, or even see it exists, before pressing Release. The
     fix mirrors how Binaural got here: its own compact cell, same
     accTog/relAudioSet pair the full card's Voice switch already writes
     (relVoiceWanted, relAudioSet('voice',...)), so there is still one
     switch and not a second one. The grid's own column count is read off
     --fldn now rather than fixed at three, since a profile without
     bedCan() or relVoiceCan() still has to lay out 2, 3 or 4 cells
     evenly. The deeper choice, Guided against Audiobook pacing
     (#relplaymode, ui/release.js), stays on the full card only: a four
     word select does not fit a cell this narrow without crowding the two
     number fields beside it, and a person who cares sets it once there
     and it holds for a run started from here too, the same way the
     Narrator pick already does. */
  /* AND THE ROW DRAWS ON A WORKED EXAMPLE TOO, 5 December, the same P0 as
     Quick Release above: the row was gated on showOnly() as well, so loading
     an example took the release options away with the panel. Nothing in it
     touches the record: pace, dose, Audio and Voice are run preferences
     (RUN, uiSet), and the run they set is refused by its own button. */
  +('<div class="rel-fields st-fields r11-set">'
   +'<div class="r11-fr"><label class="r11-fl" for="strpace">'+impIc('Speed')+'Speed</label><span class="r11-vb" id="strpacev">'+impPaceTxt(impSnapPace(RUN.pace||1))+'</span></div>'
   +'<div class="r11-sl" id="strpacew" style="--pr:'+((impSnapPace(RUN.pace||1)-0.5)/1.5).toFixed(4)+'">'
   +'<input type="range" id="strpace" min="0.5" max="2" step="0.25" value="'+impSnapPace(RUN.pace||1)+'" aria-label="Speed">'
   +IMP_SPEEDS.map(function(v){return '<i class="r11-tk'+(v===1?' one':'')+'" style="left:'+(((v-0.5)/1.5)*100).toFixed(2)+'%"></i>';}).join('')+'</div>'
   +'<div class="r11-fr"><label class="r11-fl" for="strdose">'+impIc('Pat')+'Patterns</label><span class="r11-vb" id="strdosev">'+r11T+'</span></div>'
   +'<div class="r11-sl" id="strdosew" style="--pr:'+impTotalPr(r11T)+'">'
   +'<input type="range" id="strdose" min="'+REL_DOSES[0]+'" max="'+REL_DOSES[REL_DOSES.length-1]+'" step="'+(REL_DOSES[1]-REL_DOSES[0])+'" value="'+r11T+'" aria-label="Patterns">'
   +'</div>'
   +'<div class="r11-tgs">'
   +(stToneCan()?'<button type="button" class="ac-sw r11-tg'+(relToneOn()?' on':'')+'" id="strtone" role="switch" aria-checked="'+(!!relToneOn())+'" aria-label="Binaural tone" title="Audio. '+(relToneOn()?'On.':'Off.')+'">'+impIc('Aud')+'<span>Audio</span></button>':'')
   +(stVoiceCan()?'<button type="button" class="ac-sw r11-tg'+(relVoiceWanted()?' on':'')+'" id="strvoice" role="switch" aria-checked="'+(!!relVoiceWanted())+'" aria-label="Voice narration" title="Voice. '+(relVoiceWanted()?'On.':'Off.')+'">'+impIc('Voi')+'<span>Voice</span></button>':'')
   +'</div>'
  +'</div>')
  /* ENABLED ON A SELECTION, NOT ON A PRICE, so a spent allowance still
     reaches the card that refuses it and says why. */
  /* THE NOTE IS BACK, 1 December, round 2, and this is why. His words
     earlier the same round, "that text at the lower left side of the
     release where it says a worked example shows, get rid of that shit,"
     were read as license to delete the whole branch and let the real
     button render on an example too (committed, briefly, as 2883fe8b).
     That broke examples-showonly.js 80 ways, every example profile on
     both release doors, because the test holds a load-bearing, 16 October
     ruling in his own words: "the customer who selects any of the tiers
     cannot run a profile's inference... otherwise that's cheating." An
     example shows a PREVIEW LINE exactly where Run release would sit,
     never the live button, on every tier, and showNote/showLine (ui/
     personas.js) is the one shared sentence that already does this for
     Story and Intake too, so shortening or dropping it here alone would
     leave three doors saying the same thing two different ways. Restored
     rather than silently left broken, per the standing rule that a literal
     instruction stands aside only where a seat names a real reason once:
     this is that once. The wording itself is still his to shorten. */
  /* AND IT IS NOT PRINTED ANY MORE, 13 December, his words on this panel:
     "get rid of the text that says a worked example shows every reading."
     The paragraph sat in the button's seat and read as a caption under the
     settings. What the 16 October ruling needs is that the live button is
     not here, and it still is not: #strun is never drawn on an example, so
     nothing wired to it can fire. In its seat stands the same Release,
     aria-disabled, with no run behind it, so the column ends the way it
     does on the person's own profile, and the preview line is reachable on
     hover, tap and focus through data-tip and said through status() on a
     press (bound below), the unpack rule's own route. */
  +(showOnly()?'<button type="button" class="st-go st-show" id="strshow" data-tip-k="Release" data-tip="'
     +esc(showLine('release'))+'" aria-label="'+esc('Release. '+showLine('release'))+'">'+impIc('Rel')+'Release now</button>':
  /* RELEASE, not Run release, round of 29 October, his words: "change run
     release to just release." The card's own button (ui/release.js)
     renamed the same way, same reason the fields above stay matched. */
  /* THE COUNT RIDES ON THE BUTTON, 21 November (panel-redesign): how many
     addresses this press runs, so a row tapped out of the run is seen to
     leave it at the one control that starts it. Named in the title and
     the label, never a bare figure, the unpack rule. */
  '<button type="button" class="st-go" id="strun"'+(M.sel.length?' aria-label="Release, '+M.sel.length
     +(M.sel.length===1?' address':' addresses')+'" title="Release the '+M.sel.length
     +(M.sel.length===1?' address':' addresses')+' ticked above"':' disabled')+'>'+impIc('Rel')+'Release now'
    +(M.sel.length?'<b class="st-gon" aria-hidden="true">'+M.sel.length+'</b>':'')+'</button>')+'</div>';
 /* THE RINGS BEHIND THE PLATE, from the comp (imprints11): six hairline circles round a point 40 in from the
    right edge and 250 down, radii 34 to 234, in the first pick's deep hub colour, their stroke opacity
    stepping .150 down to .040. Under the content (z-index -1 inside the plate's own stacking context). */
 o=impRingsHtml(M.take&&M.take[0])+o;
 e.innerHTML=o;
 mjSchedPlace();
 /* the quick card is written whole or emptied, never left holding a stale
    panel, and #strelqr:empty (head.html) takes the empty host out of the
    column's gap so no red card and no double gap show */
 if(q){ q.innerHTML=qrHtml;
  if(qrVisible&&typeof qrPanelBind==='function')qrPanelBind(q,function(){return CURP;},
   function(){return stRelModel().sel.map(function(n){return n.i;});}); }
 /* lit from within, in the heaviest selected seat's colour, as bright as
    that address is heavy. Round HX, B, which he did not strike.

    AND ONLY ONCE SOMETHING HAS BEEN ADDED TO IT. Round LO, his words:
    "release should not start red. It should only become red once you add
    things to it." It started lit because of the third source above: with
    nothing picked in the bank and nothing found in the journal, the panel
    offers the three heaviest addresses the field already holds, and it lit
    in the first one's colour on arrival. Root is the heaviest seat on many
    fields and Root is red, so the panel opened red on a person who had done
    nothing. The offer stays, because Run on the heaviest three is a real
    route, but it is drawn in the accent like an empty panel. The seat's
    colour arrives the moment a word the journal read or a pick from the bank
    puts something in, which is what added means here. */
 var lit=M.added&&M.sel.length;
 e.style.setProperty('--glow',lit?seatCol(M.sel[0].b):'var(--accent)');
 e.style.setProperty('--lux',lit?(0.15+0.2*Math.min(10,M.sel[0].sq)/10).toFixed(2):'.1');
 /* data-rq only renders on the ASKED list now (stRelPanel's row builder,
    above); a bank-driven row is a plain, unbuttoned div with nothing to
    click, so this wiring only ever runs against a real question. */
 e.querySelectorAll('[data-rq]').forEach(function(b){b.onclick=function(){
  var i=+b.getAttribute('data-rq');
  ST_ASK.on[i]=ST_ASK.on[i]!==true;
  stRelPanel();};});
 /* the card's own clamps, so a value typed here cannot be one the card
    would refuse */
 var f;
 /* Patterns is the session's total (one of REL_DOSES); the run divides it across the picks (impShare) */
 if((f=document.getElementById('strdose'))){
  var dw=document.getElementById('strdosew'), dv=document.getElementById('strdosev');
  f.oninput=function(){var t=impSnapTotal(this.value); if(dv)dv.textContent=t; if(dw)dw.style.setProperty('--pr',impTotalPr(t));};
  f.onchange=function(){STV.relTotal=impSnapTotal(this.value); this.value=STV.relTotal; stRelPanel();};}
 var sk=document.getElementById('strsch'), sb=document.getElementById('strschb');
 if(sb)sb.onclick=function(){STV.schedOpen=!STV.schedOpen; stRelPanel();};
 e.querySelectorAll('[data-sday]').forEach(function(b){b.onclick=function(){
  STV.sched=STV.sched||{}; var d=b.getAttribute('data-sday'); STV.sched.day=(STV.sched.day===d)?null:d; stRelPanel();};});
 var stm=document.getElementById('strstime');
 if(stm)stm.onchange=function(){STV.sched=STV.sched||{}; STV.sched.time=this.value||null;};
 e.querySelectorAll('[data-rm]').forEach(function(x){var go=function(ev){ev.preventDefault();ev.stopPropagation();
  IMP_PICK[+x.getAttribute('data-rm')]=false; if(typeof impRender==='function')impRender(); stRelPanel();};
  x.onclick=go; x.onkeydown=function(ev){if(ev.key==='Enter'||ev.key===' ')go(ev);};});
 /* Speed, Audio and Voice, through the one binder. Quick Release carried
    its own copy of the row until 13 December and reads these same values
    from this row now (ONE FIELD, NOT A SECOND RELEASE, ui/quickrelease.js) */
 stSoundBind(document,'str',stRelPanel);
 /* Speed snaps to its six marks, never 0.78 (rule 189) */
 if((f=document.getElementById('strpace'))){
  var pw=document.getElementById('strpacew'), pv=document.getElementById('strpacev');
  var paint=function(v){if(pv)pv.textContent=impPaceTxt(v); if(pw)pw.style.setProperty('--pr',((v-0.5)/1.5).toFixed(4));};
  f.oninput=function(){paint(impSnapPace(+this.value||1));};
  f.onchange=function(){var v=impSnapPace(+this.value||1); RUN.pace=v; RUN.speed=2.2/v; this.value=v; paint(v);
   ['qrpace'].forEach(function(id){var x=document.getElementById(id); if(x)x.value=v;});};}
 var reframe=document.getElementById('srcdraftreframe');
 if(reframe)reframe.onclick=function(){
  var current=stReframeDraft();
  if(!current){stRelPanel(); return;}
  var grant=SRC_HISTORY_GRANT, storyTime=STV.lastT;
  affOpen({from:'story',draft:current,canUseDraft:function(){
   return srcHistoryAllowed(grant)&&srcCheckingReframe(CURP,storyTime,true)===current;
  }});
 };
 var shw=document.getElementById('strshow');
 /* RELEASE NOW ON A WORKED EXAMPLE OPENS THE WELCOME, 21 December. It said the
  preview line and opened nothing, so an example person never saw the pop-up.
  relOpen stops on the Welcome for an example (nothing starts, Begin is refused
  in words, relStart); with no pick it opens on the addresses the example
  holds heaviest, the same default the live button's count reads. */
 if(shw)shw.onclick=function(){
  var ids=M.sel.map(function(n){return n.i;});
  if(!ids.length)ids=(typeof W!=='undefined'?W:[]).filter(function(n){return n&&n.cf&&n.sq>0;})
   .sort(function(a,b){return b.sq-a.sq;}).slice(0,3).map(function(n){return n.i;});
  if(!ids.length){status(showLine('release'));return;}
  RUN.speed=2.2/(RUN.pace||1);
  relOpen(ids);};
 var go=document.getElementById('strun');
 if(go)go.onclick=function(){
  if(!M.sel.length)return;
  /* the entry is named only when the panel is reading the last commit's own
     addresses: not a bank pick, not a draft still being typed, not the three
     heaviest held, none of which came from one entry */
  var ids=M.sel.map(function(n){return n.i;}), storyT=M.fromLast?STV.lastT:null;
  var draft=null;
  if(!M.bank){
   var entries=(CURP&&CURP.story&&CURP.story.entries)||[];
   var entry=M.fromLast?entries.find(function(item){return item.t===storyT;}):{text:ST_TEXT,verdicts:SRC_VERDICTS,placed:stPlacedNow()};
   if(!M.fromLast)draft=entry;
   if(!srcStoryReleaseIntegrity(entry,ids).ok){
    stRelPanel();
    status('The reading changed. Review the current Release selection.', 'fail');
    return;
   }
  }
  /* ONE PAGE FEEDS A STORY'S OWN ADDRESSES INTO THE PICKS (mjFeed), so M.bank is true for a release
     that is wholly about the story just committed. It is that story's release when every address
     picked is one it reached, and nothing has been typed since. A pick from elsewhere in the bank
     makes it a bank release, on the card's words, as before. */
  if(M.bank&&STV.lastOpen===true&&stFound()===STV.lastFound&&ids.every(function(i){
   return STV.lastFound.some(function(n){return n.i===i;});}))storyT=STV.lastT;
  RUN.speed=2.2/(RUN.pace||1);
  /* A COMMITTED STORY IS WRITTEN FROM, 22 December, the owner's "Oh, sure" (ui/relwrite.js): relwAsk asks the
     server once, or says why it did not, and ALWAYS calls start exactly once, with the written card or null.
     start is the whole of what this press did before, so a null is the release as it ever was. A written
     release is one climb about one story, so the run is one address, the heaviest the story found: the
     other addresses stay charged and unreleased, because the lines said are not about them. */
  var start=function(card){
   var lead=card?relOrdered(ids.map(function(i){return BY[i];}).filter(function(n){return n&&n.cf;}))[0]:null;
   relOpen(card&&lead?[lead.i]:ids,Object.assign({size:impRelTotal()},storyT?{story_t:storyT}:draft?{entry:draft}:null));
   if(card&&lead&&RUN.quickLimit==null&&!RUN.mini&&!RUN.rerun&&(RUN.plan||[]).length){
    RUN.relw=card; RUN.dose=relwDose(impRelTotal());}
   /* the Patterns slider is the session's total: said evenly across the lanes, never more than it reads */
   else if(RUN.quickLimit==null&&!RUN.mini&&!RUN.rerun&&(RUN.plan||[]).length&&impRelTotal()!==100)RUN.dose=relDoseFor(RUN.plan.length,impRelTotal());
   var begin=document.getElementById('relgo'); if(begin)begin.click();};
  /* A NAMED ADDICTION IS NOT WRITTEN FROM, 31 December: the grip ladder is on the device and the server's
     card never replaces it (engine/grip.js). The story is read, nothing is sent. */
  var said=storyT?(((CURP&&CURP.story&&CURP.story.entries)||[]).find(function(item){return item.t===storyT;})||null):draft;
  var grip=said&&gripIn(said.text);
  if(grip){gripOpen(grip.thing,impRelTotal(),storyT?{story_t:storyT}:{entry:draft}); return;}
  var wrote=(storyT&&typeof relwAsk==='function')?(((CURP&&CURP.story&&CURP.story.entries)||[]).find(function(item){return item.t===storyT;})||null):null;
  if(wrote)relwAsk(wrote,ids.map(function(i){return BY[i];}),start); else start(null);};
}

/* ============================================================
   THE ANALYTICS PREVIEW, CLOSED, AT THE FOOT OF THE RELEASE COLUMN.

   Round JJ, his words: "add in a button for one of the analytic layers, just
   off the imprints ... low on the right hand side in the menu, in a closed tab
   at the very bottom. This will collect analytics from the sniffer, over the
   last week, over the last month, what are the major patterns. It branches
   naturally back to the analytic, main analytic page." And, in the same
   breath: "I'm not certain how I want that shaped yet." So this is the least
   that answers the sentence, and it is written to be thrown away when he
   shapes it: two windows, three names each, one line off Analytics, one door.

   A PATTERN HERE IS A CHARGE THE WORDS NAMED, counted by entry. The record
   keeps each entry's text and its seat totals and nothing finer, so the only
   way to say what a week of writing named is to run the sniffer, parseStory,
   over each committed entry again. That is the engine's own read and not a
   second one, and it is pure over the text: it reads the address table and
   nothing a release or a slider moves. Two things are kept out on purpose.
   An inferred imprint, because parseStory marks it as the seat's modal charge
   chosen by arithmetic and a renderer must not print it as a finding; on "my
   chest was tight and I felt scared" that is Disgust four times, which the
   words never said. And the weight, because a count of entries is a thing a
   person can check by reading their own journal, where a summed amount is a
   figure with no scale beside it.

   The word is charge and not pattern, because Patterns is already the field
   beside Run in the panel above this one, where it means how many lines a
   channel runs. One word per concept, and that one was taken first.

   RUNNING HOT IS ANALYTICS' OWN LIST, CALLED AND NOT COPIED. hotList, hotDir
   and anaHotInk are the three calls anaHot makes, so the names here are the
   first rows the full page prints and the two cannot disagree. Analytics has
   no windowed view of the journal for this to reuse, which is why the windows
   above are read here and the hot line is not. Nothing on an unread field,
   the rule anaHot already keeps.

   THE DOOR IS ANALYTICS ITSELF, since round LV. Analytics is integer 4 and
   had no door of its own for a while, folded into Summary and reached only
   through TABREAL, which is why this used to call setTab(TAB.ANALYTICS) and
   let the redirect find Summary rather than naming a tab that did not
   exist. It has its own door again, TABREAL no longer answers it with
   Summary, and the call below needs no change: it always meant Analytics
   and now it also lands there. #ana is brought into view at its Running hot
   list on arrival, which is the part of it this preview is a slice of.
   ============================================================ */
var ST_ANA_TOP=3, ST_ANA_WIN=[[7,'Last 7 days'],[30,'Last 30 days']];
/* the windows are cached on the record and the hour, so a render that moves
   nothing in the journal re-reads nothing. The hour lets the window slide. */
var STA={key:null,wins:null};
function stAnaWins(){
 var ents=(typeof CURP!=='undefined'&&CURP&&CURP.story&&CURP.story.entries)||[];
 var now=Date.now(), key=S.who+'|'+ents.length+'|'+(ents.length?ents[ents.length-1].t:'')+'|'+Math.floor(now/36e5);
 if(STA.key===key)return STA.wins;
 var far=ST_ANA_WIN[ST_ANA_WIN.length-1][0], read=[];
 /* each entry is read once, against the widest window, then bucketed */
 ents.forEach(function(e){var at=Date.parse(e&&e.t);
  if(!(at>=now-far*864e5)||typeof e.text!=='string')return;
  var got={};
  parseStoryEntry(e).imprints.forEach(function(im){if(im.inferred||!im.fetter)return;
   got[im.fetter]=(got[im.fetter]||0)+im.amt;});
  read.push({at:at,got:got});});
 var wins=ST_ANA_WIN.map(function(w){var from=now-w[0]*864e5,by={},n=0;
  read.forEach(function(r){if(r.at<from)return; n++;
   Object.keys(r.got).forEach(function(f){var o=by[f]=by[f]||{nm:f,n:0,amt:0};o.n++;o.amt+=r.got[f];});});
  /* ties go to the heavier, so two charges named equally often keep a stable order */
  var top=Object.keys(by).map(function(f){return by[f];})
   .sort(function(a,b){return b.n-a.n||b.amt-a.amt||(a.nm<b.nm?-1:1);}).slice(0,ST_ANA_TOP);
  return {say:w[1],entries:n,top:top};});
 STA={key:key,wins:wins};
 return wins;}
function stAnaWire(){
 var d=document.getElementById('stana'); if(!d)return;
 d.addEventListener('toggle',function(){STV.ana=d.open;
  var c=document.getElementById('stanachev'); if(c)c.style.transform='rotate('+(d.open?90:0)+'deg)';
  if(d.open)stAnaPaint();});
 if(STV.ana)stAnaPaint();}
function stAnaRow(ring,name,right,title){
 return '<div style="display:flex;align-items:center;gap:8px;padding:3px 0"'+(title?' title="'+esc(title)+'"':'')+'>'
  +ring+'<span style="flex:1 1 auto;min-width:0;color:var(--ink)">'+esc(name)+'</span>'+right+'</div>';}
function stAnaHead(t,right){
 return '<div style="display:flex;justify-content:space-between;gap:8px;margin-top:12px;padding-bottom:3px;'
  +'border-bottom:1px solid var(--edge)"><span class="st-eb">'+t+'</span>'
  +'<span style="font-size:12px;color:var(--dim)">'+right+'</span></div>';}
function stAnaPaint(){
 var b=document.getElementById('stanab'); if(!b)return;
 var o='';
 stAnaWins().forEach(function(w){
  o+=stAnaHead(w.say,w.entries?w.entries+(w.entries===1?' entry':' entries'):'\u2013');
  if(!w.entries)o+='<p class="st-none" style="margin-top:4px">Nothing written.</p>';
  else if(!w.top.length)o+='<p class="st-none" style="margin-top:4px">No charge named in words.</p>';
  else o+=w.top.map(function(t){var c=CHILD.filter(function(x){return x.nm===t.nm;})[0],col=seatCol(c?c.seat:'Heart');
   var ic=c?'<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" style="flex:0 0 auto;fill:none;stroke:'+col
     +';stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round"><path d="'+c.ic+'"/></svg>'
    :'<span class="st-ring" style="--c:'+col+'"></span>';
   return stAnaRow(ic,t.nm,'<em style="font-style:normal;font-size:12px;color:var(--dim)">in '
    +t.n+(t.n===1?' entry':' entries')+'</em>');}).join('');});
 var r=compute();
 if(!r.unread&&typeof hotList==='function'){
  var L=hotList();
  o+=stAnaHead('Running hot',L.length?L.length+(L.length===1?' address':' addresses'):'');
  o+=L.length?L.slice(0,ST_ANA_TOP).map(function(n){var d=hotDir(n);
    return stAnaRow('<span class="st-ring" style="--c:'+seatCol(n.b)+'"></span>',n.k,
     '<em style="font-style:normal;font-size:12px;color:'+anaHotInk(d)+'">'+d+'</em>',ANA_DIRSAY[d]||'');}).join('')
   :'<p class="st-none" style="margin-top:4px">No address is past five.</p>';}
 o+='<button type="button" class="btn" id="stanago" style="margin-top:14px">Open analytics</button>';
 b.innerHTML=o;
 var go=document.getElementById('stanago');
 if(go)go.onclick=function(){
  setTab(TAB.ANALYTICS);
  /* ON THE FRAME AFTER setTab's OWN. setTab puts the page back at its top,
     once now and once on the next frame, and stacked it is the page that
     scrolls. Brought into view straight away, measured at 390 by 844, the
     list was put on screen and then sent 4993 pixels back down it. A frame
     asked for after setTab's runs after it. */
  var bring=function(){var a=document.getElementById('ana'), at=a&&(a.querySelector('.ana-hot')||a);
   if(at&&at.scrollIntoView)at.scrollIntoView({block:'start'});};
  if(typeof requestAnimationFrame==='function')requestAnimationFrame(bring); else bring();};}


/* ============================================================
   THE LAWS, READ FROM THE SAME WORDS A STORY ALREADY GAVE. His own
   instruction, 3 October: "wire that in... it should be easy because the
   system is already done." It was. `sniffLaws` and `sniffGates`
   (engine/sniff.js, built against SNIFFER_SPEC.md sections 6 and 8) already
   read a story's text for which of the 21 laws of integrity reads as held or
   let go, and for whether the words read as aware or reactive, attached or
   detached, folded into one avoidance number. Both existed and were called
   from exactly one place before this, the tutorial's own internal debug
   object, which read a different field off the same contract and left the
   rest on the floor.

   THIS PANEL READS, IT DOES NOT SCORE, ON PURPOSE. The spec itself rules
   that a violation "is not decorative, it is the actual input to the
   coherence number" (section 6), and that is the next, separate step: moving
   a person's own law answer, and therefore coherence itself, from what the
   sniffer reads rather than what Intake asked. Every number that already
   moves coherence in this product (the release lift above, lawLift) is
   fitted first to a real measured anchor, his own CQ at 88 to 92. This has
   no anchor yet, so it is not wired to that number tonight. Named here and
   in PLAN.md as the deliberate next piece rather than guessed at with an
   unfitted magnitude.

   A REAL GAP, FOUND WHILE WIRING THIS IN, AND CLOSED 11 November (task
   #132). DECISIONS.md settled this product's own 21 laws as SI
   (engine/data/canon.js) with Responsibility and Accountability where the
   sniffer's own cue tables (LAWCUE, LAWVIO, engine/lexicon.js and
   engine/sniff.js) used to carry Wisdom and Ownership instead, so a real
   hit on either law read nothing. Row 40 is Accountability now, row 43 is
   a new Responsibility row, and Wisdom stays keyed but re-numbered to its
   own element, 72, which is not one of the 21 and so still never shows.
   The filter below still guards the case: a cue-table name outside SINAMES
   is never shown against a law this product does not have, which is why
   Wisdom's own hits still never reach here. */
var ST_LAW_TOP=3;
/* ONE PLAIN CLAUSE PER VIOLATION, so the word never stands alone (V23). Not
   the spec's own phrasing, which runs to abstractions a ten year old has
   not met (V21): "Folly and sophistry" and "Synthetic departure" are the
   book's words for the law, not a sentence a person says about their own
   day. Keyed by the exact violation string sniffLaws returns, which is
   LAWVIO's own string, so a change there is a change here and not a second
   table drifting from the first. */
var ST_LAWSAY={
 Deception:'saying something that was not quite true',
 Opacity:'keeping something back that the other person never got to know',
 Division:'treating some people as not one of us',
 Reactivity:'snapping before you noticed you were upset',
 Absence:'being somewhere else in your head while it happened',
 Volatility:'your peace depending on things going right',
 Indifference:'not caring what happened to someone else',
 'Self-abandonment':'putting yourself last until you stopped counting',
 Resentment:'still holding it against someone',
 Avoidance:'putting it off instead of facing it',
 Overindulgence:'one more, past the point you meant to stop',
 Betrayal:'saying you would and then not doing it',
 Corruption:'bending what is fair to get what you wanted',
 'Cruelty and carelessness':'hurting someone, on purpose or without noticing',
 'Pride and grandiosity':'needing to be seen as better than everyone else',
 'Self-abasement':'making yourself smaller than you are',
 'Hoarding on giving':'holding back what you had room to give',
 'Entitlement on receiving':'expecting more than was offered',
 Attachment:'needing it to go exactly one way',
 'Forcing or scattering':'pushing before its time, or giving up on it too soon',
 Chaos:'noise piling on noise until nothing settled',
 'Synthetic departure':'pulled further from what your body actually needs',
 'Justification outward':'putting your part of it onto someone else',
 'Victimhood inward':'carrying all of it yourself, including the parts that were never yours',
 Disowning:'treating your own pattern as something only someone else should fix'};
var STLW={key:null,wins:null,gate:null};
function stLawWins(){
 var ents=(typeof CURP!=='undefined'&&CURP&&CURP.story&&CURP.story.entries)||[];
 var now=Date.now(), key=S.who+'|'+ents.length+'|'+(ents.length?ents[ents.length-1].t:'')+'|'+Math.floor(now/36e5);
 if(STLW.key===key)return STLW.wins;
 var far=ST_ANA_WIN[ST_ANA_WIN.length-1][0], read=[];
 ents.forEach(function(e){var at=Date.parse(e&&e.t);
  if(!(at>=now-far*864e5)||typeof e.text!=='string')return;
  var laws=(typeof sniffLaws==='function'?sniffLaws(e.text):[])
   .filter(function(v){return SINAMES.indexOf(v.law)>=0;});
  var gates=typeof sniffGates==='function'?sniffGates(e.text):null;
  read.push({at:at,laws:laws,gates:gates});});
 var wins=ST_ANA_WIN.map(function(w){var from=now-w[0]*864e5,by={},n=0;
  read.forEach(function(r){if(r.at<from)return; n++;
   r.laws.forEach(function(v){var k=v.law+'|'+v.violation, o=by[k]=by[k]||{law:v.law,violation:v.violation,n:0,score:0};
    o.n++;o.score+=v.score;});});
  var top=Object.keys(by).map(function(k){return by[k];})
   .sort(function(a,b){return b.n-a.n||b.score-a.score||(a.law<b.law?-1:1);}).slice(0,ST_LAW_TOP);
  return {say:w[1],entries:n,top:top};});
 /* the gate reading is the most recent entry's own, never an average across
    the window: an avoidance number is a reading of one story, not a trend,
    and the upstream pair it was built from travels with it everywhere it is
    shown, the spec's own rule 5 for this exact number (section 8). */
 var withGate=read.filter(function(r){return r.gates&&r.gates.read;}).sort(function(a,b){return b.at-a.at;});
 STLW={key:key,wins:wins,gate:withGate.length?withGate[0].gates:null};
 return STLW.wins;}
function stLawWire(){
 var d=document.getElementById('stlaw'); if(!d)return;
 d.addEventListener('toggle',function(){STV.law=d.open;
  var c=document.getElementById('stlawchev'); if(c)c.style.transform='rotate('+(d.open?90:0)+'deg)';
  if(d.open)stLawPaint();});
 if(STV.law)stLawPaint();}
function stLawRow(t){
 var l=SI.filter(function(x){return x.nm===t.law;})[0], c=l?seatCol(l.b):'var(--dim)';
 var ring=l?'<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" style="flex:0 0 auto;fill:none;stroke:'+c
   +';stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round"><path d="'+l.ic+'"/></svg>'
  :'<span class="st-ring" style="--c:'+c+'"></span>';
 var say=ST_LAWSAY[t.violation]||t.violation.toLowerCase();
 return '<div style="display:flex;align-items:flex-start;gap:8px;padding:5px 0">'+ring
  +'<span style="flex:1 1 auto;min-width:0;color:var(--ink)">'+esc(t.law)
  +'<span style="color:var(--dim)">, '+esc(say)+'</span></span>'
  +'<em style="flex:0 0 auto;font-style:normal;font-size:12px;color:var(--dim)">in '+t.n+(t.n===1?' entry':' entries')+'</em></div>';}
function stLawPaint(){
 var b=document.getElementById('stlawb'); if(!b)return;
 /* KEPT, NOT HELD. Held is the word for charge at an address, so a law is
    kept or let go, and the set is named the way every other surface names it,
    the count read off SI. */
 var o='<p class="st-none" style="margin:0 0 10px">From your own words, not a score: which of the '+SI.length+' Laws of '
  +'Moral Integrity read as kept or let go in what you wrote. Nothing here moves your coherence number yet.</p>';
 stLawWins().forEach(function(w){
  o+=stAnaHead(w.say,w.entries?w.entries+(w.entries===1?' entry':' entries'):'–');
  if(!w.entries)o+='<p class="st-none" style="margin-top:4px">Nothing written.</p>';
  else if(!w.top.length)o+='<p class="st-none" style="margin-top:4px">No law read as let go in these words.</p>';
  else o+=w.top.map(stLawRow).join('');});
 var g=STLW.gate;
 if(g&&g.intentional){
  /* RENAMED FROM INTENTION, 28 October. This heading named the six gates'
     avoidance cascade (engine/sniff.js sniffGates, engine/verp.js VERP)
     "Intention" before the ruled Intention, said against done, had a
     screen of its own. Two different readings sharing one word, the exact
     defect one word per concept exists to stop. This stays named for what
     it is: right action read from this entry's own words. The real
     Intention is on the Instruments row (ui/ui.js). */
  o+=stAnaHead('Right action','your last entry');
  /* NEVER THE AVOIDANCE NUMBER ALONE, the spec's own rule: it reads as a
     character flaw without the two readings it was built from beside it. */
  o+='<p style="margin:6px 0 2px">Avoidance reads <b>'+fmtPct('avoid',g.intentional.avoidance)+'</b> in your last entry, built '
   +'from the two readings below it and never shown without them.</p>'
   /* TWO LAWS OF ACTION, EACH AGAINST THE MOVE ACROSS FROM IT. These read
      "Aware against reactive, clean", and sniffGates (engine/sniff.js) scores
      aware against ignore, so reactive named an end the figure never counts,
      and clean was the spec's word for the share. Each figure is the right
      action's share of its own pair. */
   +'<p style="margin:2px 0">Awareness against ignorance: <b>'+fmtPct('clean',g.aware)+'</b> awareness.</p>'
   +'<p style="margin:2px 0">Detachment against attachment: <b>'+fmtPct('clean',g.detached)+'</b> detachment.</p>';}
 b.innerHTML=o;}

/* ============================================================
   WHAT THE SNIFFER IS READING, SHOWN IN THE SENTENCE IT READ IT IN.

   The parse already knows every word it matched and which seat that word
   belongs to. None of it reached the page: the bar said "14 tagged" and
   there was no way to see which fourteen, so the one place the instrument
   explains itself was a number.

   AND THEN IT READ THE SENTENCE TWICE, which is this pass.

   The scanner records hit.at on every hit, an offset into the normalised copy
   it scanned. This threw those offsets away and ran its own global regular
   expression over the raw text, which is a second reading of the same sentence
   by a different rule, and the two rules do not agree. Measured on an 87 word
   story: the engine read 8 hits and this lit 5. It dropped the coherent hit
   because it filtered coherent hits out of the table it built the expression
   from, so the words that take charge OFF a person were the only ones invisible
   on the surface whose whole job is to show the reading. And a phrase the
   scanner matched across punctuation could not be found at all: on "I wanted to
   shut the door, and not come out", the scanner reads one hit, marksOf lights
   the twenty two characters "shut the door, and not" and names them wanting to
   disappear, and the expression over the raw text matches nothing, because the
   normalisation the scanner read through had turned the comma into a space.

   engine/sniff.js carries normMap and marksOf now, ported from proto/story4
   where four prototypes each had a copy. One string, one set of offsets, and a
   mark lands on exactly the characters that were scored.

   AND THE NAME IS CARRIED BUT NOT DRAWN. The engine holds a label on a named
   hit, "silenced" on stayed quiet and "self-attack" on ashamed of myself, and
   marksOf carries them, so each mark states its name, its fetter, its amount
   and whether it is coherent. It is stated and not shown: this layer is
   aria-hidden and sits behind the textarea with pointer-events none, so a
   title on it reaches nobody. The gate asserts the attributes, so they are
   not decoration waiting to rot.

   A NEGATED MARK RUNS BACK OVER ITS NEGATOR AND IS STRUCK, see stMarks. It is
   still one mark per stretch marksOf placed, so the count the gate holds is
   unchanged, and the characters in the layer are still exactly the box's. */
function stHLHtml(txt){
 var p=ST_PARSED;
 /* not p.hits alone: since S1 a story whose only word was said with a no
    has no counted hit, and that word is still drawn, struck */
 if(!p)return esc(txt);
 var marks=(STR.t===txt&&STR.marks.length)?STR.marks:stMarks(txt,p);
 if(!marks.length)return esc(txt);
 /* JOURNAL ROUND 3: on the Journal's page each captured sentence is underlined whole, in its seat's colour
    (ui/journal3.js, j3Captures). A boundary that falls inside a mark is not drawn, so no tag ever crosses one. */
 var ev=[];
 if(STV.dash&&typeof j3Captures==='function'){
  var vis=marks.map(function(m){var b=m.neg?m.negFrom:m.oth?m.whoFrom:null; return [(b!=null)?Math.min(b,m.s):m.s,m.e];});
  var inside=function(x){return vis.some(function(v){return x>v[0]&&x<v[1];});};
  j3Captures().forEach(function(c){
   if(!c.src.real||inside(c.s)||inside(c.e))return;
   ev.push({at:c.s,o:1,col:j3Col(c.r.band),id:c.id}); ev.push({at:c.e,o:0,col:'',id:c.id});});}
 var evDone={};
 var esc2=function(a,b){
  if(!ev.length)return esc(txt.slice(a,b));
  var here=ev.filter(function(e,i){return e.at>=a&&e.at<=b&&!evDone[i+':'+e.o];});
  here.forEach(function(e){evDone[ev.indexOf(e)+':'+e.o]=1;});
  here.sort(function(x,y){return x.at-y.at||x.o-y.o;});
  var r='',at=a;
  here.forEach(function(e){ r+=esc(txt.slice(at,e.at)); at=e.at;
   r+=e.o?'<span class="j3-u" style="--c:'+e.col+'">':'</span>';});
  return r+esc(txt.slice(at,b));};
 var out='',last=0;
 marks.forEach(function(m){
  /* marksOf returns one mark per stretch of text, already sorted and already
     merged where a phrase covers the words inside it, so this walks forward
     and never has to decide precedence. That decision is the scanner's. */
  /* a word said with a no runs back over its no, S1; a word about someone
     else runs back over who it is about, S2, so the reason is on the letters */
  var back=m.neg?m.negFrom:m.oth?m.whoFrom:null;
  var from=(back!=null&&back>=last)?back:m.s;
  out+=esc2(last,from)
   /* A HIT CARRIES A SEAT KEY, NOT A BAND NAME. LEX stores 'throat' and
      seatCol wants 'Throat', so every word used to resolve to the same
      fallback and six fetters across four seats came out in one colour, which
      is the opposite of the point. marksOf has already run the key through
      K2BAND and put the answer in m.bn. A coherent hit has no seat, because
      it is not charge at an address, so it takes the accent the way an
      unseated hit always has here. */
   +'<mark class="st-f'+(m.neg?' neg':m.oth?' oth':'')+'" style="--c:'+(m.bn?seatCol(m.bn):'var(--accent)')+'"'
   +(m.label?' data-nm="'+esc(m.label)+'"':'')
   +(m.fet?' data-fet="'+esc(m.fet)+'"':'')
   +(m.amt!=null?' data-amt="'+esc(m.amt)+'"':'')
   +(m.coh?' data-coh="1"':'')
   +'>'+esc(txt.slice(from,m.e))+'</mark>';
  last=m.e;});
 return out+esc2(last,txt.length);}
function stPaintHL(){
 var hl=document.getElementById('sthl'); if(!hl)return;
 /* the trailing newline keeps the last line's height when the text ends on
    a return, so the two layers stay the same height. */
 hl.innerHTML=stHLHtml(ST_TEXT)+'\n';
 var ta=document.getElementById('sttext'); if(ta)hl.scrollTop=ta.scrollTop;}

/* RECORDING FAILED SILENTLY, WHICH IS WHY IT LOOKED BROKEN.

   Every failure path here flipped the button back to its resting state and
   said nothing: a person pressed Record, the browser refused, and the
   control simply un-pressed itself. The standing rule in this product is
   that every write which can fail reports through status() and a control
   never claims success before it has it. This one broke it three ways.

   Speech recognition needs a secure context. On a file:// page the
   constructor exists and start() either throws or fails on the first
   result, which is the most common way this is met and the one that reads
   most like the feature being broken. It is named now, before anything is
   attempted.

   start() can also throw synchronously, and onerror carries a reason that
   was being discarded. Both are reported in the words that fit them: a
   refused permission is a different problem from no microphone, and a
   person can act on the difference. */
/* THE CLOCK, ROUND LV: "I want the time showing how long my recording is."
   ST_LISTEN_T0 is stamped the instant start() actually succeeds, not the
   instant the button is pressed, so a start that throws or a browser that
   refuses never shows a clock ticking over a recording that is not
   running. stFrame reads it every frame the Story tab is up, the same frame
   the chart already draws on, so this costs no second loop; it only ever
   writes the one span's textContent, and only when the second it shows has
   actually changed. */
var ST_LISTEN_T0=null;
function stMicFmt(ms){
 var s=Math.max(0,Math.floor(ms/1000)), m=Math.floor(s/60); s=s%60;
 return (m<10?'0':'')+m+':'+(s<10?'0':'')+s;}
function stMicElapsed(){return ST_LISTEN_T0?performance.now()-ST_LISTEN_T0:0;}
function stMicTick(){
 if(!ST_LISTEN||!ST_LISTEN_T0)return;
 var e=document.getElementById('stmictime'); if(!e)return;
 var v=stMicFmt(stMicElapsed());
 if(e.textContent!==v)e.textContent=v;}
/* THE BUTTON IS NAMED BY THE CALLER, 18 December. Two of these said "press
   Record" on three surfaces whose control is Chat (Discover), Hear (Insight)
   and Source AI (Summary); there has been no Record button on any of them
   since the talk control took the circle. press is that surface's own word,
   the one its "could not start" line already uses; a caller that names none
   gets "try again", which is true wherever it lands. Release words its two
   permission lines itself and never reaches these. */
function stMicLine(code,press){
 var M={'not-allowed':'Recording needs microphone permission. Allow it in the browser and '+(press?'press '+press+' again':'try again')+'.',
  'service-not-allowed':'The browser blocked speech recognition for this page.',
  'audio-capture':'No microphone was found.',
  'network':'Speech recognition could not reach the network.',
  'no-speech':'Nothing was heard. '+(press?'Press '+press:'Try again')+' and speak, or type it.',
  'aborted':''};
 return (code in M)?M[code]:('Recording stopped: '+code+'.');}
function stMicSay(code,press){ var m=stMicLine(code,press); if(m)status(m,'fail'); }
/* WHAT THE RECOGNISER HANDS OVER THAT IS NOT SPEECH, 18 November. A final
   with no letter or digit in it, or one made only of lone hesitation sounds
   (the stumble a microphone in a quiet or noisy room produces, and the one
   article it invents out of hiss), has no word in it for the engine to
   count and nothing for Source AI to answer. It is dropped before it is a
   turn. The list is short on purpose and names hesitations, never words a
   person means: yes, no, "I don't know" and one word like sad are real
   answers and pass, and the engine counts none of the first three, so the
   test is not "the engine found a hit".

   THE LIST WAS TOO LONG THE FIRST TIME, and a second look took the spoken
   yes out of it. mm-hmm, uh huh, mhm and hmm are the commonest spoken yes a
   person gives a yes or no question, and engine/evidence.js lists mm, mhm,
   hmm, huh and the rest as the brief answers (SRC_ACT.brief) the page is
   built to take. A guard that dropped them left a person who said mm-hmm
   hearing nothing back, with no line on the screen to say why. What stays on
   the list is the hesitation that is never an answer to anything: uh, um,
   er, ah and their spellings, and the article. What it costs: a room noise
   the recogniser mishears as a lone hmm now lands as a short turn and is
   answered. That is the lesser harm, because a person's spoken yes that is
   dropped fails with nothing on the screen to say so. Put to the
   owner as an open question in DECISIONS.md.

   TWO THINGS PASS FIRST, whatever they are made of. Any text srcSafe reads:
   the door is never gated by a guard written for noise. And any text with a
   star in it: a dictation that hid a word behind stars ("f***", or a bare
   "****") is a word the person said and the page cannot read, and the
   existing rule (maskedRuns, the status line in onresult below) says so out
   loud and asks them to type it over the stars. A guard that took a final
   made only of stars for noise would drop it with no line at all, which is
   the silent failure CLAUDE.md rules out.

   Letters and digits are read as Unicode ones, so speech in a script the
   list does not know is never mistaken for silence.
   Mhm, hmm, mm and huh are not on it, 19 November, merge of
   fix/talk-silence onto main: tests/talksilence.js already holds each of
   them, with mm-hmm and uh huh, as the spoken yes that is a turn and not
   noise (stMicNoise against each reads false), so wave-b's own
   integration note here, which added hm, hmm, hmmm, mm, mmm and huh back
   onto this list, is not carried forward: it was written against an
   earlier state of this same branch (dd4e87da) and would break the gate
   already merged and green on main. */
var ST_FILLER={uh:1,um:1,uhm:1,umm:1,uhh:1,er:1,erm:1,eh:1,ah:1,the:1};
function stMicNoise(t){
 t=String(t||'');
 if(typeof srcSafe==='function'&&srcSafe(t))return false;
 if(t.indexOf('*')>=0)return false;
 var w=t.toLowerCase().replace(/[^\p{L}\p{N}'’\s]/gu,' ').split(/\s+/).filter(Boolean);
 if(!w.length)return true;
 return w.every(function(x){ return ST_FILLER[x]===1; });}
/* THE MICROPHONE IS SAID TO A SCREEN READER AND NEVER TO THE PAGE, 18
   November, his words on the bar that read "Listening. Press again to
   stop.": "There should be no text there. That's a bug." The line was
   status(), the message dock, which also carries Keep and Log and logs
   the line, so a state the person already sees on the Talk button became
   a strip across the screen for three seconds. A person who cannot see the
   button still has to be told, so the words go to #micsay, a hidden polite
   region that exists from load (shell/body.html), because a live region
   created at the moment it speaks is not reliably heard. It is written
   from one place, the foot of stRender, which every route that opens or
   closes the microphone passes through, and only when the state changed:
   a silent restart of the recogniser renders the page and says nothing.
   status() is untouched, so every failure still shows. */
var ST_MIC_SAID=false;
function micSay(msg){ var e=document.getElementById('micsay'); if(e)e.textContent=msg; }
function stMicAnnounce(){
 if(!!ST_LISTEN===ST_MIC_SAID)return;
 ST_MIC_SAID=!!ST_LISTEN;
 if(typeof mtMic==='function')mtMic(ST_MIC_SAID);
 micSay(ST_MIC_SAID?'Microphone open.':'Microphone closed.'); }
/* THREE ERRORS THAT MEAN THIS DEVICE CANNOT BE HEARD, 3 November, the second
   half of the fix below. The browser has a recogniser and the page is secure,
   so stMic starts, and then the recogniser reports one of these: no
   microphone on the device (audio-capture), the browser or a policy refusing
   speech recognition outright (service-not-allowed), or the browser's speech
   service out of reach (network, which is every press for anyone offline or
   behind a firewall that blocks it). Each went to stMicSay alone and left
   STV.chat true, so the person was told what broke and given nothing to type
   in. Reproduced on c5140956, all three. They go to stVoiceCant now, the same
   box as the two cases above. not-allowed is not on this list: see
   stMicRefused. */
var ST_CANT_HEAR={'audio-capture':1,'service-not-allowed':1,'network':1};
/* A REFUSED MICROPHONE, AND WHETHER IT IS FOR GOOD. not-allowed comes both
   from a prompt the person closed, which the next press asks again, and from
   a browser that has blocked the microphone for this page, which no press
   will ever undo: only the browser's own site settings can. The error itself
   does not say which. The Permissions API does: measured 3 November in
   Chromium, a microphone the browser has stored as blocked reads 'denied'
   from navigator.permissions.query({name:'microphone'}), and one that will be
   asked again reads 'prompt', on http://localhost and on a file alike. So
   'denied' opens the box, and the line says where the block is undone.
   Anything else (prompt, granted, a browser with no Permissions API, a query
   that throws or never answers) keeps the old line and no box, because
   nothing then says the refusal is permanent, and the box is not drawn on a
   guess. Measured in Chromium only; Safari reports this state too by its own
   documentation and is not measured here. */
function stMicRefused(){
 stMicSay('not-allowed','Chat'); if(cqBare())earsTell(EARS_OFF);
 var P=typeof navigator!=='undefined'&&navigator.permissions;
 if(!P||typeof P.query!=='function')return;
 var q; try{ q=P.query({name:'microphone'}); }catch(e){ return; }
 Promise.resolve(q).then(function(s){
  if(!s||s.state!=='denied'||ST_LISTEN)return;
  stVoiceCant('The browser has blocked the microphone for this page. Allow it in the site settings beside the address to chat by voice. Typing works.');
 },function(){});}
/* RECORDING THAT WILL NOT START, decided 3 November. When start() itself
   throws, or the recogniser cannot be built, the old line said "Typing
   works." over a page with nothing to type in. It is not treated like the
   three errors above on the first throw: every press builds a new recogniser,
   so a throw is not a state the page is stuck in, and a double start or a
   timing slip is gone by the next press. The first throw now says to press
   Chat again, which is true. A second throw in a row means the next press
   will fail the same way, so it opens the box. ST_START_FAIL counts throws
   in a row, and a start that works sets it back to nought. */
var ST_START_FAIL=0;
function stMicStartFail(err){
 ST_WANT_LISTEN=false; ST_LISTEN=false; ST_LISTEN_T0=null; ST_REC_ON=false;
 ST_START_FAIL++;
 var why=err&&err.message?' ('+String(err.message).replace(/[.\s]+$/,'')+')':'';
 if(ST_START_FAIL>=2){ stVoiceCant('Recording could not start again'+why+'. Typing works.'); return; }
 stRender();
 status('Recording could not start'+why+'. Press Chat to try again.','fail');}
/* WHEN VOICE CANNOT RUN AT ALL, THE BOX COMES BACK, 3 November. The two
   refusals below said "Typing works." while the page had no box to type in:
   since the reply line went, 29 October, nothing renders #sttext while
   STV.chat is true, so a person on a browser with no speech recognition, or
   on a page the browser will not give a microphone, could press Chat, be
   told to type, and have no way to say anything to Source AI at all.
   Reproduced on b6f86211 in headless Chromium, both cases, before this.
   This is not the reply line back. It is the plain box the crisis door
   already opens (STV.chat false, crisisTalk in ui/crisis.js), the same
   #sttext, the same oninput into ST_TEXT and the same Commit, so nothing new
   is drawn. These two came first, the browser has no recogniser and the page
   is not one the browser will give a microphone to, both true for as long as
   the page is open. The same day the three errors in ST_CANT_HEAR, a
   microphone the browser has blocked for good (stMicRefused) and a second
   start that throws in a row (stMicStartFail) were added, for the same
   reason. Silence (no-speech) and a prompt the person closed are not on that
   list, and keep their own lines in stMicSay. STV.novoice
   holds it across a Commit, which otherwise puts chat back on (stCommit),
   and is never saved, so the next page load tries voice again. */
/* A greeting still on its way is dropped here, by moving SRC_VOICE.seq on:
   the Journal is a typing page now, and that greeting's own failure line was
   measured landing after this one and writing over it, so the person read
   "could not speak that line" where the line saying typing works should be. */
function stVoiceCant(msg){
 ST_LISTEN=false; ST_LISTEN_T0=null; ST_WANT_LISTEN=false; stMicSilentDisarm();
 /* MUTE THE FAILURE LINE, DO NOT KILL THE GREETING, 12 November. See the
    note at stSrcSpeak's own muteFail read: a microphone failure is an
    input problem, not a reason to throw away an output request that may
    still succeed. */
 SRC_VOICE.muteFail=true; ST_HUSH=false; clearTimeout(SRC_VOICE.tail); SRC_VOICE.tail=0;
 /* typed goes because the box is the forced one now: Type instead is not
    drawn beside it, and its Close would hand the person back to a voice
    that cannot run */
 /* on CQ's own screen no box opens and no line is written: the mark on Talk, and the keyboard
    button stays where it is for a person who would rather type */
 if(!STV.dash&&!STV.crisis){STV.novoice=true; STV.typed=false; stRender(); stMuteMark(true); earsTell(ST_EARS.cant===EARS_DOWN?EARS_DOWN:EARS_OFF); return;}
 STV.novoice=true; STV.typed=false; STV.chat=false; STV.focus='write'; stRender();
 var ta=document.getElementById('sttext'); if(ta)ta.focus();
 status(msg,'fail');}
/* TYPE INSTEAD, 4 November, see the ruling at #sttype in stRender. It is the
   same box stVoiceCant opens and on the same switch, STV.chat false, so the
   words go into ST_TEXT through the box's own oninput and Commit is stCommit:
   nothing here is a second way to write an entry. What differs is that voice
   works, so nothing holds the box open. Commit shuts it (stCommit), Chat
   shuts it and listens (stMic), and a second press shuts it with the words
   still in the entry, where srcChatSync files them as the person's next turn
   once the thread is back.

   A RECORDING RUNNING WHEN IT OPENS IS STOPPED, the way Chat's own stop
   branch stops it, stop and not abort, so the sentence being spoken is
   handed back and lands in the box rather than being thrown away. Left
   running, the next sentence would be written into the entry by
   srcTurnCommit while the person typed in it, and the render that follows
   each one rebuilds the box under their fingers. A line Source AI is
   already speaking is let finish: ST_WANT_LISTEN false is what stops stHush
   starting the recording again once it ends, and srcPaint speaks no new
   reply while nobody is listening for it. */
/* STV.chat NO LONGER MOVES HERE, 9 November. It used to flip false to open
   the box and true to close it, which is the reflow his round named: the
   whole conversation thread and Uni left while the box stood in their
   place. STV.chat stays exactly as it already was (true, in real use,
   always); only STV.typed moves, and the box's own open/shut is the
   #stflow.st-simple .st-ed CSS rule reading it, additive beside the
   thread rather than a replacement for it. */
function stType(){
 /* THE DEFERRED SYNC LANDS HERE, 9 November. srcPaint stops calling
    srcChatSync while STV.typed (see the gate there, same date), so the
    words typed into the box are not yet the person's turn in the thread;
    closing the box is what makes them one, in a single row covering the
    whole of what was typed, the way tests/typein.js's own item 4 always
    read it. */
 /* the typed turn's clock starts when the box closes, the moment the words
    become a turn, and only when they did: closing a box with nothing new in
    it is not a turn and starts nothing (srcTimingStart, R04 P0-02) */
 if(STV.typed){ STV.typed=false; var was=SRC_CHAT[SRC_CHAT.length-1]; srcChatSync();
  if(SRC_CHAT[SRC_CHAT.length-1]!==was){var tm=srcTimingStart(); if(tm)tm.typed=1;}
  stRender();
  var b=document.getElementById('sttype'); if(b)b.focus(); return; }
 ST_WANT_LISTEN=false;
 srcWelcomeCut();srcVoiceReconcilePeer();
 if(ST_REC&&ST_LISTEN){ try{ ST_REC.stop(); }catch(e){} }
 ST_LISTEN=false; ST_LISTEN_T0=null; ST_LIVE=''; stMicSilentDisarm();
 STV.typed=true; STV.focus='write'; stRender();
 var ta=document.getElementById('sttext');
 if(ta){ ta.focus(); var n=ta.value.length; try{ ta.setSelectionRange(n,n); }catch(e){} }}
/* the stars line in stMic's own note, said for a turn filed from either door */
function stHidSay(hidAt){
 var hid=maskedRuns(ST_TEXT).length; if(hid<=hidAt)return;
 status('Dictation hid '+(hid-hidAt===1?'a word':(hid-hidAt)+' words')
  +' behind stars. Type '+(hid-hidAt===1?'it':'them')+' over the stars to have '
  +(hid-hidAt===1?'it':'them')+' read.','fail');}
function stMic(asked){
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 /* alert() blocks the page and is not the status region, which is the app's
    one writer for anything that can fail. */
 /* a browser with no recogniser of its own is heard by the ears (ui/ears.js),
    once the server has said they are on */
 if((!SR||ST_EARS.deaf)&&earsCan()&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){
  if(ST_EARS.cap===null){ if(!ST_EARS.asking)earsAsk().then(function(){ if(stMine())stMic(asked); }); return; }
  if(ST_EARS.cap)SR=earsShim; }
 if(!SR){ stVoiceCant('This browser has no speech recognition. Typing works.'); return; }
 /* named before it is attempted, because this is the common case and the
    failure it produces otherwise is indistinguishable from a broken button. */
 if(typeof isSecureContext!=='undefined'&&!isSecureContext){
  stVoiceCant('Recording needs a secure page. Opened from a file, the browser will '
   +'not turn the microphone on. Typing works.'); return; }
 /* the Insight well's button holds its own recogniser (ui/stksay.js); Talk
    pressed here takes the microphone back, so two never run at once */
 if(typeof stkSayCut==='function'&&stkSayCut()){ STK_SAY.line=''; try{ stkSayPaint(); }catch(e){} }
 if(typeof sumTalkCut==='function')sumTalkCut();
 /* During a current peer reply, the first press means "let me speak".
    Preserve the existing stop-listening press when no peer audio is playing,
    and never use this shortcut for a safety or explicitly requested line. */
 if(srcPeerBargeIn())return;
 if(ST_REC&&ST_LISTEN){ if(typeof mtPress==='function')mtPress(); ST_WANT_LISTEN=false; srcWelcomeCut();srcVoiceReconcilePeer();srcNodStop();clearTimeout(ST_EARLY_T);
  if(ST_REC_ON)try{ST_REC.stop();}catch(e){try{if(typeof ST_REC.abort==='function')ST_REC.abort();}catch(ignore){}}
  ST_LISTEN=false; ST_LISTEN_T0=null; stMicSilentDisarm(); stRender(); return; }
 /* Chat pressed from a box Type instead opened goes back to the
    conversation, so the two never both write the entry (see stType). Only
    here, past the two refusals above, which put the forced box in its
    place instead. */
 if(STV.typed){ STV.typed=false; STV.chat=true; }
 /* a recording never starts under a line still playing from the last one,
    or the microphone would take it for the person */
 srcVoiceStop(); ST_HUSH=false; clearTimeout(SRC_VOICE.tail); SRC_VOICE.tail=0;
 ST_WANT_LISTEN=true; stMicPermRead(); srcNodWarm(); earsListen();
 /* 19 December, speed: whether the voice can stream is asked once, here, and
    remembered for the visit (authVoiceStreamCached), so no turn waits on it */
 if(typeof authVoiceWarm==='function'&&!srcVoiceWhyNot())try{Promise.resolve(authVoiceWarm()).catch(function(){});}catch(e){}
 try{ ST_REC=new SR(); }catch(err){ ST_REC=null; stMicStartFail(err); return; }
 /* EACH HANDLER BELOW ANSWERS FOR ITS OWN RECORDING ONLY, 18 November. A
    press of Talk makes a new recogniser, and the one before it is not gone
    the moment stop is called: Chrome ends it a beat later. That late end
    read the person's intent from the page, which the new press had already
    set, restarted the NEW recogniser (already running, so start threw, and
    the catch below read that as a failed restart) and switched the button
    and the status off over a microphone that was live. Reproduced with an
    end 400 milliseconds late: after it, ST_LISTEN false, the new recording
    live, and every sentence after it filed with no reply spoken. */
 var rec=ST_REC; ST_REC_TELLS='onaudiostart' in ST_REC;
 ST_REC.continuous=true; ST_REC.interimResults=true; try{ST_REC.maxAlternatives=3;}catch(e){} ST_REC.lang='en-US';
 /* A NORMAL SPEECH CONVERSATION, round of 29 October, his words: "I hit the
    talk button and whatever I say enters into the text field. That should
    not happen... If there was no text field, I should be able to talk to
    the AI, see its output, and I should see my input as I'm talking." Talk
    no longer writes the reply box at all (the SRC_CDRAFT routing this
    carried until today's audit fix stays wrong for the same reason the bug
    it fixed was wrong, only one step further back: a voice conversation is
    not typing, by mouth or by hand, so it does not need the box typing
    uses). Each sentence becomes a real turn, srcTurnCommit, the instant the
    speech service finalises it: Source AI reacts turn by turn, and the bank
    fills as each one lands, because landing a turn is exactly what already
    drives both. What has not finalised yet is never kept, only shown,
    ST_LIVE, which stRender printed at #stlivecap until 1 December and no
    longer prints (the note there says why), and cleared the moment either
    it finalises into a turn or listening stops. */
 /* HIS OWN REPORT, EARLIER: "every sentence I stop and pause at seems like
    it disappears." Reproduced against the real bug: a pause is exactly when
    the speech service finalises the sentence just spoken and the next
    event's resultIndex moves past it, so code that rebuilt its text from a
    single frozen base lost that sentence. Committing a turn the moment it
    finalises cannot have that bug: each finalised chunk lands in ST_TEXT on
    its own, through srcTurnCommit, and nothing after ever rewrites it. */
 /* STARS FROM THE SPEECH SERVICE ARE SAID ONCE, round QR. The browser's
    speech service filters what it counts as swearing before the words reach
    this handler, and nothing here can undo it (maskedRuns, engine/sniff.js).
    The line under the box says so for as long as stars are there; the status
    line says it once, when a recording first brings new ones in, so a person
    talking with their eyes off the screen still hears it. Read off ST_TEXT
    itself now, since a finalised sentence lands there directly. */
 /* A SENTENCE IS COMMITTED ONCE, 31 October. Every final from resultIndex
    on used to be committed, with no memory of which were already in, so a
    browser that reports an earlier final again (Chrome's continuous
    recognition is known to on some Android builds) filed it as a second
    turn: measured in reviews/source-ai-conversation-diagnosis-2026-10-31.md,
    transcript 7, and not measured on his device, so this is a guard and not
    a fix for something seen there. A result keeps its index for the whole
    of one recording, so ST_REC_DONE holds the indices already in and is
    emptied whenever a recording starts, in stMicGo, because a new one
    counts from nought. It is by index and never by text: a person who says
    "can you hear me" twice said it twice, and that is his complaint.

    AND NOTHING IS HEARD WHILE SOURCE AI SPEAKS. The recording is stopped
    for the length of the line (stHush), and anything still delivered in
    that window is dropped here: it is Source AI's own voice coming back
    through the microphone, and filing it as his turn would have it answer
    itself. */
 var speechEndEvent=null;
 ST_REC.onstart=function(){srcRecognitionEvent(rec,'recognitionStart');};
 ST_REC.onaudiostart=function(){srcRecognitionEvent(rec,'audioCaptureStart');
  /* the hold stHush could not apply while permission was still being asked */
  if(rec!==ST_REC)return; ST_REC_AUDIO=true;
  /* he is talking with CQ and the microphone is really on: the moment the
     cleaned sound may be opened (ui/talkover.js) */
  stOverOpen(rec); if(ST_HUSH&&ST_REC_ON&&!ST_OVER.on)stHushStop();};
 ST_REC.onsoundstart=function(){if(rec===ST_REC&&!ST_HUSH)ST_MIC_HEARD=true;};
 ST_REC.onspeechstart=function(){if(rec===ST_REC){if(!ST_HUSH)ST_MIC_HEARD=true;speechEndEvent=null;if(!SRC_SPEECH_AT){SRC_SPEECH_AT=performance.now();SRC_SPEECH_MS=0;}}};
 ST_REC.onspeechend=function(){if(rec===ST_REC&&!ST_HUSH){speechEndEvent=performance.now();if(SRC_SPEECH_AT)SRC_SPEECH_MS=speechEndEvent-SRC_SPEECH_AT;}};
 /* THE APP'S OWN END OF A SENTENCE, 18 December, see ST_EARLY_MS: words
    the service has held as an interim, unchanged, for that long land as the
    turn without waiting on its final. Each index it took is kept with how
    many words it took (ST_REC_EARLY), so the late final adds only the words
    said after, and repeats nothing. */
 /* words a restarted recogniser still had open: its new results start after
    them, so they are carried (ST_CARRY) and go in front of what comes next */
 var carry='', carryStray=false;
 var early=function(){
  if(rec!==ST_REC||ST_HUSH||!ST_WANT_LISTEN||!ST_REC_ON)return;
  var v=String(ST_LIVE||'').trim(); if(!v)return;
  /* a delete waiting for its yes takes no guess at a word: "yes" may be the
     front of "yesterday", so the browser's final is waited for */
  if(typeof HUB!=='undefined'&&HUB.armed&&HUB.armed.kind==='del')return;
  /* A SENTENCE LEFT OPEN WAITS ONCE MORE, THEN GOES, 21 December: a person
     who stopped on "the" or "and" was waited on for the browser's own final
     and nothing else, which on a quiet room never came for seconds. The
     first look waits ST_EARLY_OPEN_MS more for the words to carry on (any
     new word clears ST_EARLY_AGAIN and starts over); the second takes it. */
  /* "stop" as well, 24 December: it has cut her line already, and taken here it was a turn of its own in front
     of the rest of his sentence, "stop, you're repeating me" */
  if((ST_EARLY_OPEN.test(v)||lucHush(v))&&ST_EARLY_AGAIN!==v){ST_EARLY_AGAIN=v; ST_EARLY_T=setTimeout(early,ST_EARLY_OPEN_MS); return;}
  ST_EARLY_AGAIN='';
  /* WORDS AFTER A TAKE ARE NOT A SECOND TURN, 21 December: this fired again
     for the two words a person said after the take ("boss today" after "my
     father called me in again"), filed them as a new turn, and srcTurnCommit
     cancelled the reply that was already on its way. Measured: the model was
     asked twice and the second answer began about 3 s after the first would
     have. Every index in the open interim already has a take, so these words
     are only the tail of that sentence. */
  var stray=carryStray||(ST_LIVE_IDX.length>0&&ST_LIVE_IDX.every(function(x){return ST_REC_EARLY[x[0]]!=null;}));
  carry=''; carryStray=false;
  /* the browser changed its mind about words already taken: they are put right,
     never joined on the end of the wrong ones */
  var one=ST_LIVE_IDX.length===1?ST_LIVE_IDX[0]:null, had=one&&ST_REC_TOOK[one[0]];
  ST_LIVE_IDX.forEach(function(x){ST_REC_EARLY[x[0]]=x[1]; ST_REC_TOOK[x[0]]=x[2];});
  if(stray&&had&&!srcHeardOn(had,one[2])&&srcTurnFix(had,one[2])){ST_LIVE='';ST_LIVE_IDX=[];return;}
  ST_LIVE=''; ST_LIVE_IDX=[]; if(typeof talkLog==='function')talkLog('early',{v:v});
  /* held for the words the ears heard (ui/ears.js), or on as before */
  if(stray?earsTail(v):earsHold(v,{endpoint:speechEndEvent,early:1})){if(!stray)speechEndEvent=null; return;}
  if(!srcMicDoor(v))return;
  if(stray&&srcTurnTail(v))return;
  if(!stray){v=srcHearFix(v,[]); if(!v)return;}
  var endpoint=speechEndEvent; speechEndEvent=null; SRC_SPEECH_AT=0;
  var timing=srcTimingStart(endpoint); if(timing)timing.early=1;
  /* THE ACKNOWLEDGEMENT GOES FIRST, 19 December, speed: it used to wait for
     the turn to be saved and the page redrawn (measured 103 to 331 ms of a
     270 to 683 ms wait in tests/talkack.js). srcNodWhyNot reads the words
     themselves, so it needs nothing the save makes; srcNodAfter stops it if
     the turn just made turned out to be a quiet or safety turn. */
  srcTimingMark('transcriptFinal',timing); if(srcTurnMore(v))return; var nod=srcNodSay(v,timing); srcTurnCommit(v,timing); srcNodAfter(nod); stRenderKeep();};
 ST_REC.onresult=function(e){var fin='',live='',liveIdx=[],late='',conf=null,alts=[];
  if(rec!==ST_REC)return;
  if(!ST_HUSH&&!ST_EARS.direct&&!(rec instanceof earsShim))earsWord();
  /* 24 December: heard under a line, held until his voice cuts it or it ends
     (ui/talkover.js); with nothing armed there it is dropped, as before */
 if(ST_HUSH){if(ST_OVER.on)stOverHeld(e); else stHushKeep(e); if(typeof talkLog==='function')talkLog('hush',{e:e}); return;}
  if(typeof talkLog==='function')talkLog('heard',{e:e});
  stOverProof(e);
  ST_MIC_HEARD=true;
  var hidAt=maskedRuns(ST_TEXT).length;
  for(var i=e.resultIndex;i<e.results.length;i++){
   var t=e.results[i][0].transcript, took=ST_REC_EARLY[i];
   if(took!=null){var ws=String(t||'').trim().split(/\s+/).filter(Boolean), rest=ws.slice(took).join(' ');
    if(e.results[i].isFinal){ if(ST_REC_DONE[i])continue; ST_REC_DONE[i]=1;
     /* THE CORRECTION IS BELIEVED, 24 December, the technical director's
        finding: only the COUNT of the words taken early was kept, so "I said
        apathy" with a final of "I said anxious not apathy" was saved and sent
        as "I said apathy not apathy". The final replaces what was taken. */
     var had=ST_REC_TOOK[i];
     if(had&&!srcHeardOn(had,t)&&srcTurnFix(had,t)){srcHearLate(srcResultAlts(e.results[i])); continue;}
     if(!rest)srcHearLate(srcResultAlts(e.results[i]));
     /* the same defect through the final: two words the browser settled on
        after the take are dropped, longer ones joined to the turn and never
        a second one (srcTurnJoin) */
     if(rest)late+=(late?' ':'')+rest; }
    else if(rest){ live+=(live?' ':'')+rest; liveIdx.push([i,ws.length,ws.join(' ')]); }
    continue;}
   if(e.results[i].isFinal){ if(ST_REC_DONE[i])continue; ST_REC_DONE[i]=1; alts=fin?[]:srcResultAlts(e.results[i]); fin+=t;
    var cf=e.results[i][0].confidence; if(typeof cf==='number')conf=conf===null?cf:Math.min(conf,cf); }
   else { live+=t; var lw=String(t||'').trim().split(/\s+/).filter(Boolean); liveIdx.push([i,lw.length,lw.join(' ')]); }}
  /* the acknowledgement's own word, back through the microphone, is not the
     person (srcNodHeard, ui/srcnod.js) */
  if(fin.trim()&&srcNodHeard(fin)){if(typeof talkLog==='function')talkLog('gone',{v:fin,by:'srcNodHeard'}); fin='';}
  if(live.trim()&&srcNodHeard(live)){live='';liveIdx=[];}
  if(late.trim()&&!srcNodHeard(late)&&!earsTail(late)&&srcMicDoor(late)&&!srcTurnTail(late))fin+=(fin?' ':'')+late;
  ST_LIVE_IDX=liveIdx;
  if(carry&&fin.trim()){fin=carry+' '+fin.trim(); carry=''; carryStray=false;}
  else if(carry&&live.trim())live=carry+' '+live.trim();
  if(live.trim()&&live!==ST_LIVE){ST_LAST_WORD_AT=ST_SAID_AT=performance.now(); ST_SAID_LIVE=true;}
  /* a final that came with no unfinished words before it is the only word of when he spoke */
  if(fin.trim()){if(!ST_SAID_LIVE)ST_SAID_AT=performance.now(); ST_SAID_LIVE=false;}
  /* THE DOOR, 18 November: a result that is no words, or is Source AI's own
     line said back, is not a turn. It is marked done above so the browser's
     resend of it is not one either, and it is dropped here, before it can
     reach the entry, the circle, the draft or a reply. */
  var endpoint=speechEndEvent;if(fin.trim())speechEndEvent=null;
  if(fin.trim()&&earsHold(fin,{endpoint:endpoint,alts:alts,more:!!live.trim()}))fin='';
  SRC_MIC_CONF=conf;
  try{if(fin.trim())fin=srcMicDoor(fin)?srcHearFix(fin,alts):'';}finally{SRC_MIC_CONF=null;}
  var turn=!!fin.trim();
  if(turn){var timing=srcTimingStart(endpoint);
   srcTimingMark('transcriptFinal',timing);if(!srcTurnMore(fin)){var nod=srcNodSay(fin,timing);srcTurnCommit(fin,timing);srcNodAfter(nod);}}
  if(turn||live!==ST_LIVE){clearTimeout(ST_EARLY_T); ST_EARLY_AGAIN=''; ST_EARLY_T=live.trim()?setTimeout(early,ST_EARLY_MS):0;}
  if(live!==ST_LIVE)earsPeek(live);
  if(!turn&&live!==ST_LIVE)stHeardArm(live); else if(turn){clearTimeout(ST_HEARD_T); ST_HEARD_LAST='';}
  /* and an interim result that says what the caption already says paints
     nothing: a noisy room delivers them many times a second, and each one
     was a whole render of the page */
  if(!turn&&live===ST_LIVE)return;
  /* and since 1 December an interim result paints nothing at all: the
     caption it was rendered for prints nothing (stRender, #stlivecap), so a
     render per interim word would be a whole page rebuilt to show nothing.
     ST_LIVE is still kept, because the voice reads it (stSrcSpeak holds a
     line while the person is mid sentence) */
  if(!turn){ST_LIVE=live; return;}
  /* the box keeps its focus here too, 4 November: Type instead stops the
     recording with stop, which hands back the sentence still being spoken
     as one last final, and this render rebuilt the box it had just
     focused. Measured in tests/typein.js at 1600 and 390: the sentence
     landed and the keys typed after it went nowhere. */
  ST_LIVE=live; stRenderKeep();
  if(fin)stHidSay(hidAt);};
 /* CAN'T HEAR ME, round of 29 October: Chrome's own continuous recognition
    still ends itself on its own, silently, well before the person is done
    talking, and the old onend read that the same as the person pressing
    stop. The mic looked live (the button still said Listening) while the
    browser had already walked away from it. ST_WANT_LISTEN is the person's
    own intent, set true here and only ever set false by the stop branch
    above or a fatal error below, so an onend that fires while it is still
    true is the browser's own idea and gets restarted rather than believed. */
 /* an end while Source AI speaks is the pause stHush asked for: the person
    still wants to be heard, so nothing is reset, and stHush starts the
    recording again when the line is done */
 /* THE BOX KEEPS ITS FOCUS THROUGH THIS END, 3 November. A browser fires
    onend after every onerror, so an error that opened the box (stVoiceCant
    focuses it) was followed by this render, which rebuilt #sttext and left
    the focus on nothing: measured, focusin on sttext, then this stRender,
    then focusout. The node is new after a render, so the focus and the caret
    are put back on the new one. */
 ST_REC.onend=function(){ if(rec!==ST_REC)return; speechEndEvent=null;
  var open=ST_WANT_LISTEN&&!ST_HUSH?String(ST_LIVE||'').trim():'';
  var openStray=ST_LIVE_IDX.length>0&&ST_LIVE_IDX.every(function(x){return ST_REC_EARLY[x[0]]!=null;});
  ST_LIVE=''; ST_REC_ON=false; ST_OVER.pausing=null; clearTimeout(ST_EARLY_T);
  /* a line he may talk over keeps the recogniser on: Chrome ends it by itself
     after a few quiet seconds, inside any long line */
  if(ST_WANT_LISTEN&&ST_HUSH){ if(ST_OVER.on)try{ stMicGo(); }catch(err){ ST_OVER.on=false; } stRender(); return; }
  if(ST_WANT_LISTEN){ try{ stMicGo(); stMicSilentArm();
   if(open){ carry=open; carryStray=openStray; ST_LIVE=open; ST_EARLY_T=setTimeout(early,ST_EARLY_MS+ST_EARLY_OPEN_MS); }
   stRender(); return; }catch(err){} }
  ST_WANT_LISTEN=false; ST_LISTEN=false; ST_LISTEN_T0=null; stMicSilentDisarm();
  stRenderKeep();};
 ST_REC.onerror=function(e){var code=(e&&e.error)||'unknown';
  if(rec!==ST_REC)return; clearTimeout(ST_EARLY_T);
  /* no-speech is the browser noticing silence, not a failure, and onend
     follows it either way; restarting there, not here, keeps one path. */
  if(code==='no-speech')return;
  /* aborted while Source AI speaks is the pause itself, not a failure */
  if(code==='aborted'&&(ST_HUSH||ST_OVER.pausing===rec))return;
  /* the cleaned sound failed, not the microphone: the end that follows starts
     it the plain way, and a real failure is said by that one */
  if(ST_OVER.fed===rec&&code!=='aborted'){ stOverClose(); ST_OVER.off=true; return; }
  ST_WANT_LISTEN=false; ST_LISTEN=false; ST_LISTEN_T0=null; ST_LIVE=''; stMicSilentDisarm();
  if(code==='not-allowed'&&typeof mtRefused==='function')mtRefused();
  /* the recording failed, so its own failure line must not land on top of
     the one this error already wrote (measured 3 November: "could not
     speak that line" overwrote "no microphone found"). The greeting
     itself is a different request and is no longer dropped with it, 12
     November -- see stSrcSpeak's own muteFail note. */
  SRC_VOICE.muteFail=true; ST_HUSH=false; clearTimeout(SRC_VOICE.tail); SRC_VOICE.tail=0;
  if(ST_CANT_HEAR[code]){ stVoiceCant(stMicLine(code)+' Typing works.'); return; }
  stRender();
  if(code==='not-allowed'){ stMicRefused(); return; }
  stMicSay(code,'Chat');};
 try{ stMicGo(); }
 catch(err){ stMicStartFail(err); return; }
 /* PRESSING TALK IS ASKING FOR HER, TOO, 2 December, a real bug his own
    report caught: "I go to click Source AI, and it disappears." Since 1
    December the whole circle is the talk control (the note above this
    function), so a press of it IS the deliberate "ask for her on purpose"
    gesture the Hello ring exists for (stHello, its own 21 November ruling),
    not a second, unrelated action. stHello set ST_HELLO_ON itself; a press
    that starts listening never did, so stUniSync's own loaded check (above,
    "loaded up" reads ST_TEXT, a kept reading, or ST_HELLO_ON) read false on
    a blank, never-greeted record and parked her the instant the render below
    ran, mid press, which is the one moment she should be on screen. */
 ST_HELLO_ON=true;
 ST_START_FAIL=0; ST_LISTEN=true; ST_LISTEN_T0=performance.now(); stMicSilentDisarm(); stMicSilentArm();
 srcModelActivate();
 if(typeof authVoiceWarm==='function')try{Promise.resolve(authVoiceWarm()).catch(function(){});}catch(ignore){}
 stRender();
 /* NO BAR AND NO MOTION FOR AN OPEN MICROPHONE, 18 November. The line that
    stood here was status('Listening. Press again to stop.','ok'), which is
    now the hidden announcement stRender makes (stMicAnnounce). The greeting
    is still spoken, every reply is (the 13 November ruling), but it is
    handed to the face as no reading at all, {rest:true}: the face took
    the greeting's audio for a reply, set the one-way latch that wakes it
    (engaged, ui/srcface.js voice) and ran its beat and its saboteur trace
    for the rest of the session, which is what a person who had said nothing
    saw. Measured: with the greeting kept from the face, the same press
    leaves the circle exactly as it was at rest for twenty seconds. */
 /* opened by CQ after its own question (hubListen, ui/hub.js): nothing more is said over the answer */
 if(asked===true)return;
 /* one short line that ends in the question, 26 December: a nine second welcome stood here and what he
    said over it was not filed. Its words are on the guide button (ppStorySay, ui/pagepop.js) */
 stSrcSpeak(null,{rest:true});}
/* SOURCE AI GREETS OUT LOUD WHEN TALK IS PRESSED, round of 29 October, his
   words: "when I hit the talk button, I want to be greeted by the AI. So I
   need to hear the voice." The voice is ElevenLabs and there is no other
   (ui/release.js's own ruling, 9 October): this calls the same authVoice()
   Release already proves works, never a browser voice. Reads whatever
   Source AI is currently showing in #stsrc, the greeting on a fresh page or
   the live question once one has been asked, so the line spoken is always
   the line on screen and never typed twice.

   NEEDS THE REAL SERVER, NOT A LOCAL FILE. The Worker that holds the
   ElevenLabs key answers only its own origin (ALLOWED_ORIGIN, reboot-os
   server/wrangler.toml), the same reason stMic() above already refuses the
   microphone on a page opened from a file. A build opened locally cannot
   reach it; the hosted site can, the same as Release already does. Failure
   is reported through status(), per the house rule that a control never
   claims success before it has it, and names the file-opened case by name
   rather than leaving a person to guess at "failed to fetch". */
/* ONE LINE, NEVER THE PANEL, 31 October. This read #stsrc's whole
   textContent, which was the greeting on a fresh page and, once there was a
   thread, the entire thread run together with the button labels: the second
   press of Talk sent the voice "...What did you do?Move onAnswer below, or
   leave it." (the diagnosis, transcript 6). It speaks the line it is
   handed now, srcPaint's new row, and with none, the newest line Source AI
   has on the thread, which on a fresh page is the opener. That keeps the
   ruling above: the line spoken is the line on screen.

   A NEWER LINE WINS. Each call takes a number, and an answer that comes
   back for an older one is dropped, so a slow line can never play over the
   reply to a turn the person has already moved past; a line that does play
   stops the one before it. And it holds the recording for as long as it
   plays, stHush, so the microphone does not hear Source AI and file it as
   the person's next turn, a risk that only arrived once every reply was
   spoken. The diagnosis asks for that pause to be measured on real
   speakers before it is trusted, and it has not been: this is measured on
   the stand-in in tests/srcchat.js only. */
/* said is the text of the line last handed to the voice and endAt when it
   stopped (0 while it plays), which is what the microphone door reads to
   tell Source AI's own voice coming back from the person (srcMicDoor). tail
   is the timer that holds the recording a moment after a line ends. */
var SRC_VOICE={seq:0, el:null, url:'', t:0, muteFail:false, said:'', endAt:0, tail:0, pendingHistory:null, playingHistory:null, playingPeer:null, finish:null, pendingPeer:null,pendingAbort:null,dispose:null,why:{}};
/* THE HOLD OUTLASTS THE LINE, 18 November. The recording came back the same
   tick the audio ended, and a speaker and a room do not stop that fast: what
   was left of Source AI's own voice was heard as the person's next turn and
   answered, and measured on the page a two word echo of the greeting landed
   74 milliseconds after it ended and was answered with the opener. So the
   hold stays on this long past the end, nothing is heard in it, and the
   recording starts after it. A person who answers at once loses the first
   half second of the answer, which is the cost, and the code's own note
   (stSrcSpeak, "measured on real speakers") still stands: this number is
   measured on the stand-in and not on a laptop. */
var SRC_TAIL_MS=250;
/* and a result that is Source AI's own words, for this long after its line
   ended, is its echo and not the person (srcEcho, engine/evidence.js) */
var SRC_ECHO_MS=6000;
/* how long a finished reply waits on a sound he is making, stSrcSpeak */
var SRC_HOLD_MS=4000, SRC_HOLD_STEP=120;
/* A BREATH BETWEEN TWO SENTENCES IS NOT THE END, 24 December, his talk that
   night. The request goes the moment it did; what waits is CQ's VOICE. A reply
   quick enough to land 0.9 s after "I decided not to talk to her" closed the
   microphone on "I walked away", and that sentence was gone. So a reply to a
   statement is not spoken until a breath after his last word, or for as
   long as he has started again and no word has come back yet. A reply that
   takes longer than that to write waits for nothing.
   HOW LONG IS READ OFF WHAT HE SAID, 25 December (cqPauseMs, CQ_PAUSE, engine/
   cqconduct.js): nothing after a question, an ask, a yes or a no, longer after a
   hurt however short, longest on a sentence left open. A sigh starts it again.
   ST_SAID_AT is his last word, unfinished or final. */
var ST_SAID_AT=0, ST_SAID_LIVE=false, SRC_PAUSE={t:null,prev:null,ms:0};
function srcBreath(){
 var u=srcLatestUserTurn(), now=performance.now(), prev; if(!u||!ST_LISTEN||!ST_SAID_AT||now-ST_SAID_AT>2*CQ_PAUSE.open)return false;
 prev=srcCqLast(); if(SRC_PAUSE.t!==u.t||SRC_PAUSE.prev!==prev)SRC_PAUSE={t:u.t,prev:prev,ms:cqPauseMs(u.t,{prev:prev})};
 return cqPauseOn(SRC_PAUSE.ms,now-ST_SAID_AT,SRC_SPEECH_AT>ST_SAID_AT?now-SRC_SPEECH_AT:null);}
/* the longest a line may hold the recording. A reply is a sentence or two,
   well under ten seconds spoken; an audio element that never reports its
   end must not leave the person unheard for the rest of the conversation. */
var SRC_VOICE_MAX=30000;
/* WHERE THE VOICE ANSWERS, 17 November. The voice server refuses a file
   opened off disk on purpose (CLAUDE.md, 29 October: an origin of null is
   refused, http://localhost is answered), so on a downloaded copy no line
   will ever play, and "Try again in a moment" was a false hope: measured, the
   Insight well's button drew itself ready and ended on exactly that. This is
   decided before a request, from the page's own address, and said once, here,
   so the Journal's Talk, the intro and the well's button all say the same
   sentence. Chromium counts file:// as a secure context, so isSecureContext
   alone never caught it.
   THE HARNESS SEAM, read once at load from the window the way PW_PAY_SEAM is
   (ui/paywall.js): a gate's stand-in server answers the voice route itself
   (tests/net.js), and a page opened from file:// in that gate is standing in
   for the hosted copy. It grants nothing in a real browser, where nothing
   sets it and the server decides. A gate that wants the real file case sets
   SRC_VOICE_STANDIN=false after the page loads (tests/stksay.js). */
var SRC_VOICE_STANDIN=(typeof window!=='undefined'&&window.SRC_VOICE_STANDIN===true);
var SRC_VOICE_HOME='SeaQ speaks only from the hosted copy at atuned.world, or from http://localhost.';
/* a page opened from a file, or with no origin of its own. The location is a
   parameter so a gate can hand it the shapes a browser would not let it make. */
function srcVoiceDisk(l){
 try{ l=l||location; return l.protocol==='file:'||l.origin==='null'; }catch(e){ return false; } }
/* '' when this page may ask the voice for a line, else the sentence that says
   why it may not */
function srcVoiceWhyNot(){
 if(typeof isSecureContext!=='undefined'&&!isSecureContext)return SRC_VOICE_HOME;
 if(srcVoiceDisk()&&!SRC_VOICE_STANDIN)return SRC_VOICE_HOME;
 return '';}
/* An audible welcome belongs to Talk activation, not the contents of the journal. */
/* WARM, FRIENDLY, CURIOUS, 18 December, the owner's ruling on Source AI's
   personality (DECISIONS.md): the welcome greets the person before it asks. */
/* CASUAL, 19 December (DECISIONS.md): the opener greets on its own now,
   "Hey. What's going on?", so nothing is put in front of it. */
function srcWelcomeLine(){var th=stepAskLine()?null:srcThrOffer(); return th?th.say:srcOpen();}
function srcSayNow(){
 /* the safe line, while it stands in the reply's place: the line spoken is
    the line on screen, so pressing Talk never reads an earlier question.

    NEVER THE LAST TEMPLATED QUESTION, 11 November, the Source AI round's
    own locked plan, item 2. This used to fall back to the last row SRC_CHAT
    held, so a second press of Talk mid-conversation spoke that templated
    line even after the per-turn speak call (storyui.js, srcPaint) was
    removed to carry out the 10 November no-two-way-chat ruling: the
    screen had gone quiet but a second Talk press still made Source AI
    sound like it was still asking. The ruling is "no two-way chat,
    anywhere", not "no two-way chat on the first press", so this always
    falls through to the greeting now. The crisis safety line above is
    the one ruled exception and is untouched. The Insight well's button
    (ui/stksay.js, 17 November) is a second, scoped override recorded in
    DECISIONS.md; it speaks through stSrcSpeak with its own lines, and
    never through this function except under the safety door, where it
    speaks this function's own safe line and nothing else, so the two voices
    of Source AI say one thing. The Journal's Talk is unchanged. */
 if(stSafe())return (STV.unsaved||STV.draftFail)?CRISIS_SAY.entryNow:CRISIS_SAY.entry;
 /* THE OPENER IS SAID ONCE A CONVERSATION, 18 November, his words: "It
    keeps repeating, what are we talking about today?" Every press of Talk
    spoke it, a mic that dropped and was pressed again spoke it, and so did
    the answers to hello and can you hear me (SRC_ACT_SAY). That reverses
    the 11 November decision that a press "always falls through to the
    greeting": that was written to stop a press reading out the last
    question, and the greeting it fell back to became the thing he heard
    again and again. The first press of an entry with nothing said greets, as
    it always did. A press after that, or on an entry that already has the
    person's words, says a short line that is not a question and not the
    line before it (SRC_BACK). Not the standing question either: the 11
    November reason for that still holds.
    THE ENTRY'S WORDS NO LONGER COUNT, CQAI phase II, 8 December (bad105255),
    named once so the paragraph above is not read as the rule: "or on an
    entry that already has the person's words" was this line's
    !srcHasTurn(), and phase II took it out on purpose, "An audible welcome
    belongs to Talk activation, not the contents of the journal"
    (srcWelcomeLine). So the first press of a page session greets even over
    a draft a reload put back, and every press after it says SRC_BACK.
    tests/srcmodelpage.js ("Phase II welcome belongs to the session") holds
    it, and so does tests/cohortlive.js, case r06: putting the entry back
    into this test fails both. */
 if(!SRC_OPENED&&(!srcSpokenTo()||srcThrOffer()))return srcWelcomeLine();
 return srcPick(SRC_BACK,SRC_SPOKEN);}
/* whether the opener has been said in this conversation: set when a press
   asks for it, handed back when the voice could not play it, so a person who
   never heard it is greeted on the next press, cleared with the entry
   (srcFresh) */
var SRC_OPENED=false, SRC_WELCOME_HEARD=false, SRC_WELCOME_ATTEMPT=0, SRC_WELCOME_ACTIVE=0;
/* a greeting cut short by the person's own first turn is not said again:
   the conversation it opens has started (19 December; a say-back spoken on
   the device needs no fetch, so it can now cut a greeting still loading) */
var SRC_WELCOME_ME=0;
/* NO SECOND HELLO, 25 December: once they have said or typed anything in this
   sitting, a kept entry does not start the talk again from "What's going on?".
   What they asked to be asked about is still asked on its day (srcThrOffer). */
function srcSpokenTo(){return typeof talkrMe==='function'&&talkrMe();}
function srcWelcomeTalked(){return SRC_CHAT.filter(function(x){return x.w==='me';}).length>SRC_WELCOME_ME;}
/* A cancelled greeting must not reset a later session when its promise settles. */
function srcWelcomeCut(){
 if(!SRC_WELCOME_ACTIVE)return false;
 if(!SRC_WELCOME_HEARD&&!srcWelcomeTalked())SRC_OPENED=false;
 SRC_WELCOME_ACTIVE=0;SRC_WELCOME_ATTEMPT++;
 srcVoiceCut();return true;
}
/* THE GREETING SPEAKS ON THE FIRST TAP ANYWHERE ON DISCOVER, 21 December, the
   owner's order "start warm and friendly" (TALKFIX step 1.1). It was spoken
   only when the Talk circle was pressed, so a person who opened Discover and
   tapped anything else heard nothing and met a screen that waited. A browser
   will not play sound before one tap, so the opener is shown on arrival and
   said on the first tap, which is the nearest to "it starts the talk" a page
   may do. The tap itself runs first and this looks on the next turn of the
   loop: a press of Talk has set ST_WANT_LISTEN by then and says its own
   greeting through stMic, a tap that left Discover or opened a sheet is not
   a tap on Discover, and a voice already playing, the safety door or the
   voice server's own refusal (a file opened off disk, signed out) says
   nothing and prints nothing, because a person who only tapped has asked for
   no sound and must never be shown a failure for it (quiet). It leaves the
   listener on until a greeting was really asked for, and once said it is the
   conversation's one opener (SRC_OPENED), so a later press says SRC_BACK. */
var SRC_TAP_ON=false;
/* A COMMIT, OR THE SAFETY DOOR, IS NOT A TAP ON DISCOVER, QA 21 December.
   This listener is on the capture phase of every click, so a press of Commit
   (#stapply) reached it too. tests/safepage.js went from 104 to 102 passed:
   the commit emptied the box, stSafe read false for an ordinary entry, and
   the greeting went out to /v1/voice/synthesize and wrote its store key as
   the entry was saved. After a safety match the next tap could say the
   greeting over the line that holds the door. A commit and the door are
   decided here, on the click's own target and before the loop turn, and the
   safety state is read both now and on the turn: a person who has the line
   up is never greeted. */
/* THE FIRST ARRIVAL'S CARD IS NOT A TAP ON DISCOVER, 22 December. Its Skip, Next
   and Escape would each have been the first tap and greeted over the card
   that was still being read (ui/firstrun.js). The card's own presses are
   skipped here and the card open at all holds the greeting back, so the
   first tap after it closes is the one that says hello, once. */
var SRC_TAP_SKIP='#stapply,#stsafe,#stcrisis,.st-crxrow,.st-crxline,#ftut,#fst,#pgpop';
function srcFirstTap(e){
 var t=e&&e.target;
 if(t&&t.closest&&t.closest(SRC_TAP_SKIP))return;
 if(typeof stSafe==='function'&&stSafe())return;
 setTimeout(function(){
  /* words a reload brought back stay silent, and a first tap does not greet over them. A setup left half done is
     still picked up (cqBackLine, ui/cqname.js): it asks about the setup and leaves the words where they are */
  if(SRC_OPENED||srcSpokenTo()||(STV.held&&!(cqCallName()&&cqBackKind()))||ST_WANT_LISTEN||ST_LISTEN||STV.typed||stSafe()||srcVoiceWhyNot())return;
  if(typeof tutOpenNow==='function'&&tutOpenNow())return;
  if(typeof S==='undefined'||S.tab!==TAB.STORY)return;
  if(typeof OB!=='undefined'&&OB.open)return;
  if(SRC_VOICE.el||SRC_VOICE.pendingAbort)return;
  var sh=document.getElementById('sheet'); if(sh&&!sh.hidden&&sh.offsetParent!==null)return;
  stSrcSpeak(null,{rest:true,quiet:true});},0);}
if(typeof document!=='undefined'&&!SRC_TAP_ON){SRC_TAP_ON=true; document.addEventListener('click',srcFirstTap,true);}
/* every line a press of Talk has spoken in this conversation, so the short
   lines are never the same one twice running; cleared with the entry */
var SRC_SPOKEN=[];
/* 'Still here.' is gone from this list, 22 December. The owner's second
   recording: his first press said it and then took 4.8 s to ask the opener.
   It answers a person who has already been talking, and a press before any
   turn of his is a first turn. The opener itself ('Hey. What's going on?', a
   fixed line in srcVoiceFixed, so a kept clip and no model call) is said by
   srcWelcomeLine on the first press and is NOT repeated here: saying it a
   second time is the 18 November defect, and tests/srcconvo.js section 5
   holds that. */
var SRC_BACK=['Go on.','I’m here. Take your time.'];
function srcVoiceStop(keepNod){
 var audio=SRC_VOICE.el, url=SRC_VOICE.url, finish=SRC_VOICE.finish, dispose=SRC_VOICE.dispose;
 clearTimeout(SRC_VOICE.t);
 if(typeof srcNodStop==='function'&&!keepNod)srcNodStop();
 /* Detach first: pause may not emit an event, may throw, or may emit
    synchronously in a stand-in. Complete this element exactly once. */
 SRC_VOICE.el=null; SRC_VOICE.url=''; SRC_VOICE.playingHistory=null; SRC_VOICE.playingPeer=null; SRC_VOICE.finish=null; SRC_VOICE.dispose=null;
 // The face must stop even when the browser emits no pause/ended event.
 try{if(audio&&window.SrcFace&&typeof window.SrcFace.voiceEnd==='function')window.SrcFace.voiceEnd(audio);}catch(e){}
 try{ if(audio){ audio.onended=audio.onerror=null; audio.pause(); } }catch(e){}
 try{ if(dispose)dispose(); }catch(e){}
 try{ if(url)URL.revokeObjectURL(url); }catch(e){}
 if(typeof finish==='function')finish();}
/* QUIET, FOR A LINE NOBODY ASKED FOR. The intro (ui/srcintro.js) speaks one
   line the person did not press anything to hear, in the eleven seconds
   before the first card, and a voice that cannot reach the server there is
   not a failure of anything the person did: "could not speak that line"
   under a first arrival's first screen reads as the product broken before it
   has started. So o.quiet keeps every failure line below off the status line
   for this one call, and o.onPlay and o.onEnd say what happened instead, to
   the one caller that has to know: onPlay once the element is really
   playing, onEnd(played) once it is over or never going to start. Every
   other caller passes nothing and gets exactly what it got before. The rule
   that a control never claims success is not bent: the intro claims
   nothing, its button waits for onEnd. */
/* CUT THE LINE NOW, AND ANY STILL ON ITS WAY. srcVoiceStop stops the element
   and nothing else: a line still waiting on the server would play after it,
   and the recording stays held. The intro's own button press is a person
   moving on mid sentence, so the line stops, a pending one is dropped by
   moving the number, and the hold comes off. */
function srcVoiceCut(){
 var was=!!SRC_VOICE.el, ticket=SRC_VOICE.playingPeer||SRC_VOICE.pendingPeer;
 if(ticket&&(was||SRC_VOICE.pendingAbort))srcTimingMark('interrupted',ticket.timing);
 SRC_VOICE.seq++; SRC_VOICE.pendingHistory=null; srcVoiceCancelPending(); srcVoiceStop();
 if(was){if(ticket)srcTimingMark('interruptStop',ticket.timing);stHush(false);}
}
function srcPeerBargeIn(){
 if(!ST_REC||!ST_LISTEN||!ST_WANT_LISTEN||!SRC_VOICE.el||
    !SRC_VOICE.playingPeer||!srcPeerVoiceCurrent(SRC_VOICE.playingPeer))return false;
 // Cut synchronously. The existing echo tail owns the listening restart;
 // never start recognition alongside the audio or an ending recognizer.
 srcVoiceCut();
 return true;
}
/* A spontaneous peer reply belongs to one exact owner, committed turn
   and visible reply. An asynchronous speech response must not outlive
   a later turn, edited journal, replaced line, or record switch.
   Only the conversational caller supplies this snapshot. */
function srcPeerVoiceTicket(cur){
 var user=srcLatestUserTurn();
 if(!user)return null;
 return {owner:ST_OWN,user:user,text:ST_TEXT,key:cur.key,q:cur.q,sp:cur.sp||'',timing:SRC_TIMING.active};
}
function srcPeerVoiceCurrent(ticket){
 if(!ticket||ticket.owner!==ST_OWN||!stMine()||!ST_WANT_LISTEN||
    !STV.chat||ticket.text!==ST_TEXT||ticket.user!==srcLatestUserTurn()||stSafe())return false;
 var row=SRC_CHAT[SRC_CHAT.length-1];
 if(row&&row.mg&&(
  row.mg!==SRC_MODEL.generation||SRC_MODEL.state!=='ready'||srcModelConsentNow()!=='yes'))return false;
 return !!row&&row.w==='src'&&row.key===ticket.key&&row.q===ticket.q;
}
/* Stop only the stale conversational playback, without invalidating a newer
   synthesis request or cutting an explicitly requested or safety line. */
function srcVoiceCancelPending(){
 var ctl=SRC_VOICE.pendingAbort;
 SRC_VOICE.pendingAbort=null;SRC_VOICE.pendingPeer=null;
 if(ctl)try{ctl.abort();}catch(e){}
}
function srcVoiceReconcilePeer(){
 if(typeof SRC_VOICE==='undefined'||!SRC_VOICE)return false;
 var cancelled=false;
 if(SRC_VOICE.pendingPeer&&!srcPeerVoiceCurrent(SRC_VOICE.pendingPeer)){
  SRC_VOICE.seq++;SRC_VOICE.pendingHistory=null;srcVoiceCancelPending();cancelled=true;
 }
 if(!SRC_VOICE.el||!SRC_VOICE.playingPeer||srcPeerVoiceCurrent(SRC_VOICE.playingPeer))return cancelled;
 srcVoiceStop();stHush(false);return true;
}
/* Delivery is a property of the reply, not a reading of the person.
   Use small pitch-preserving changes only for spontaneous, current peer
   speech. Keep requests, safety, history and explicit playback at the
   provider's original rate. Never send new information to the provider. */
/* Fixed provider delivery follows the reply's structure, not an inferred
   mood. Safety, history, narration and explicit playback retain frame. */
function srcPeerVoiceStyle(ticket,text,o){
 o=o||{};
 /* the first arrival's welcome takes the softer, slower delivery, the warmest the one voice has */
 if(o.welcome&&o.rest&&!o.force&&!o.historyGrant)return cqWelcomeIs(text)?'peer_reflect':'peer_brief';
 if(!ticket||o.force||o.rest||o.quiet||o.historyGrant||ticket.q!==text||!String(text||'').trim())return 'frame';
 /* FOUR DELIVERIES, 27 December, the owner said yes to the lifelike voice: the server now says each its own way, all
    one friend. Something heavy from them is answered slower and softer; a line that asks, as a question; OVERRIDES the
    22 December "a question is spoken like every other reply", when the question style was a different voice */
 var said=srcLatestUserTurn();
 if(said&&cqgSore(said.t))return 'peer_reflect';
 if(/\?["\u201d]?\s*$/.test(text))return 'peer_question';
 var mark=String(ticket.sp||'');
 // Composed, vetted multi-clause replies carry a different exact marker.
 // Select delivery from that reply alone, never from an inferred feeling.
 if(ticket.key==='say|'&&!/\?/.test(text)){
  var reflectKinds=['contrast','transition','task_progress'];
  if(reflectKinds.some(function(k){return mark==='contrast|discourse|'+k+'|'+text.toLowerCase();})||
     (mark==='contrast|discourse|uncertainty|'+text.toLowerCase()&&/, and you (?:might|may) /i.test(text)))
   return 'peer_reflect';
 }
 if(mark==='contrast|'+text.toLowerCase()||
    (mark==='whole|'+text.toLowerCase()&&/\b(?:but|yet|instead|part of you)\b/i.test(text)))return 'peer_reflect';
 if(!/[?]/.test(text)&&String(text).trim().split(/\s+/).length<=6)return 'peer_brief';
 return 'peer';
}
/* Old servers reject an unknown style before charging. Retry once on a
   current reply only; never retry quota, provider, or authentication errors. */
function srcPeerVoiceRequest(text,style,current,send){
 return Promise.resolve(send(text,style)).then(function(r){
  if(style!=='frame'&&r&&!r.ok&&r.status===400&&!r.late&&current())return send(text,'frame');
  return r;
 });
}
function srcPeerCadence(ticket,text,o){
 o=o||{};
 if(!ticket||o.force||o.rest||o.quiet||o.historyGrant||ticket.q!==text)return 1;
 var words=String(text||'').trim().split(/\s+/).filter(Boolean).length;
 if(!words||/[?]/.test(text))return 1;
 if(/^contrast\|/.test(ticket.sp||'')&&ticket.sp==='contrast|'+text.toLowerCase()&&words>=6)return 0.96;
 if(/^act\|(?:check|greet|brief|thanks)$/.test(ticket.key||'')&&words<=6)return 1.04;
 return 1;
}
function srcApplyPeerCadence(audio,ticket,text,o){
 var rate=srcPeerCadence(ticket,text,o);
 if(rate===1||!audio||!('preservesPitch' in audio)||!('playbackRate' in audio))return;
 try{audio.preservesPitch=true;if(audio.preservesPitch===true)audio.playbackRate=rate;}
 catch(e){try{audio.playbackRate=1;}catch(ignore){}}
}
/* CR-06: the media element owns its clock. Append one chunk at a time;
   never collect the entire response or start a second synthesis on failure.
   All exits abort the reader/transport once. MediaSource is feature tested
   before the billable call. Test dependencies replace only the media host. */
/* THE SILENCE AT THE HEAD OF A VOICE CLIP IS NOT PLAYED, 21 December. The
   service pads a clip with up to a second of digital silence before the first
   word (srcnod.js measured 0.05 to 1.0 s on twelve clips), and the reply
   played every millisecond of it: dead air on the one stretch of the gap this
   page could take back. The clip is decoded off line (sndClipLead, ui/
   sound.js, the same read the nod's clips get) and the element moved to its
   first sound; only forward, only while this element is still the voice, and
   never past one second. */
/* HOW LONG A REPLY WAITS FOR THE ACKNOWLEDGEMENT TO FINISH, 22 December (CQ
   review, step 2): 1,200 ms, which on a turn where the model was quick was
   dead air added by the page itself. 200 ms lets a nod that is nearly done
   end and no more; the nod is still never cut. */
var SRC_NOD_WAIT_MS=200;
/* NEVER TWO VOICES, 2 January: a small sound is under a second and a half, so one with that little left is let end
   before the line starts, and stopped if it has not. Only something longer is not waited for past 200 ms */
var SRC_NOD_SHORT_MS=1500;
function srcNodLeft(a){var s=(a&&a.duration)-(a&&a.currentTime); return isFinite(s)&&s>0&&s*1000<=SRC_NOD_SHORT_MS?s*1000:0;}
function srcVoiceSkipLead(a,buf){
 if(typeof sndClipLead!=='function'||!buf)return Promise.resolve(false);
 return Promise.resolve(sndClipLead(buf)).then(function(m){
  if(!m||SRC_VOICE.el!==a)return false;
  /* the head decoded to nothing but silence: the first sound is somewhere
     later, which is what srcVoiceStreamMedia reads to hand over a longer head */
  if(!m.sound)return false;
  a._lead=m.lead; srcVoiceFirstSound(a);
  if(!(m.lead>=0.08))return true;
  var lead=Math.min(m.lead,1);
  try{if(a.currentTime<lead)a.currentTime=lead;}catch(e){}
  return true;
 }).catch(function(){return false;});}
/* WHERE THE FIRST SOUND IS, as a stamp. The element's playing event is when
   the clip began, not when anything was heard: the service pads a clip with
   silence first. This is the later of the two, from the clip's own lead and
   how far the element has already gone (talktSoundAt, ui/talktiming.js), so
   a trimmed clip reads as no gap and an untrimmed one reads as the silence it
   played. A clip whose lead was never read (a streamed clip too short to
   decode, a device clip) files none, and the panel leaves that cell blank
   instead of guessing. Needs both the playing event and the lead, in either
   order. */
function srcVoiceFirstSound(a){
 if(!a||!a._tsample||!(a._lead>=0)||!(a._playedAt>0)||typeof talktSoundAt!=='function')return;
 var at=talktSoundAt(a._playedAt,a._lead,a.currentTime,performance.now());
 srcTimingSet('firstSound',at,a._tsample);}
function srcVoiceStreamMedia(result,deps){
 deps=deps||{};
 if(result.format==='pcm'&&typeof authPcmMedia==='function')return authPcmMedia(result,deps);
 var ms=(deps.makeSource||function(){return new MediaSource();})();
 var url=(deps.makeUrl||function(x){return URL.createObjectURL(x);})(ms);
 var head=[],headN=0,out=null,found=false,headStep=0,HEAD_AT=[4000,12000,24000];
 function handHead(last){
  var h=head;if(last)head=null;else headStep++;
  if(typeof out.lead!=='function'||!h)return;
  try{var u=new Uint8Array(headN),o=0;h.forEach(function(c){u.set(c,o);o+=c.byteLength;});
   Promise.resolve(out.lead(u.buffer)).then(function(f){if(f)found=true;},function(){});}catch(e){}
 }
 var reader=null,sb=null,closed=false,started=false,complete=false,total=0,fail=null,waiter=null,transportClosed=false;
 // a line asked to be kept for a repeat is handed back whole, only once it is complete
 var kept=typeof result.keep==='function'?[]:null;
 function closeTransport(){if(transportClosed)return;transportClosed=true;if(result.close)result.close();}
 function close(){
  if(closed)return;closed=true;
  ms.removeEventListener('sourceopen',open);
  if(waiter)waiter(Error('stream cancelled'));
  if(reader){try{void reader.cancel().catch(function(){});}catch(e){} try{reader.releaseLock();}catch(e){}}
  if(sb&&sb.updating)try{sb.abort();}catch(e){}
  closeTransport();
 }
 function failure(){
  if(closed)return;close();if(fail)fail();
 }
 function append(bytes){
  return new Promise(function(resolve,reject){
   if(closed){reject(Error('stream cancelled'));return;}
   var done=function(error){
    sb.removeEventListener('updateend',ok);sb.removeEventListener('error',bad);sb.removeEventListener('abort',bad);
    if(waiter===done)waiter=null;
    if(error)reject(error);else resolve();
   };
   var ok=function(){done();},bad=function(){done(Error('audio append failed'));};
   waiter=done;
   sb.addEventListener('updateend',ok);sb.addEventListener('error',bad);sb.addEventListener('abort',bad);
   try{sb.appendBuffer(bytes);}catch(e){done(e);}
  });
 }
 async function open(){
  if(closed||started)return;started=true;ms.removeEventListener('sourceopen',open);
  try{
   sb=ms.addSourceBuffer('audio/mpeg');reader=result.stream.getReader();
   while(!closed){
    var part=await reader.read();if(closed)return;
    if(part.done){if(!total)throw Error('empty stream');complete=true;if(head&&!found&&headN>0&&headStep===0)handHead(true);ms.endOfStream();
     if(kept)try{result.keep(new Blob(kept,{type:'audio/mpeg'}));}catch(e){}
     return;}
    if(!(part.value instanceof Uint8Array))throw Error('invalid audio chunk');
    total+=part.value.byteLength;if(total>4*1024*1024)throw Error('audio stream too large');
    if(kept&&part.value.byteLength)kept.push(part.value);
    if(part.value.byteLength)await append(part.value);
    /* the head of the clip, once enough of it is in to decode, goes to the
       one who wants to skip its silence (srcVoiceSkipLead). 4,000 bytes and
       not 24,000, 22 December (CQ review, step 2): a short reply is a clip of
       a few thousand bytes, it never reached 24,000, and so it never got the
       trim at all and played its whole second of leading silence. A head that
       decodes to silence only is handed over again, longer, at 12,000 and at
       24,000, and a clip that ends before any of them is handed over whole
       when it ends. */
    if(head){head.push(part.value);headN+=part.value.byteLength;
     if(!found&&headN>=HEAD_AT[headStep])handHead(headStep>=HEAD_AT.length-1);}
   }
  }catch(e){failure();}
  finally{if(reader){try{reader.releaseLock();}catch(e){}reader=null;}if(complete)closeTransport();}
 }
 return out={url:url,close:close,start:function(onFailure){
  if(closed)return;fail=onFailure;
  if(ms.readyState==='open')void open();else ms.addEventListener('sourceopen',open);
 }};
}
// This ticket-local probe contains no text or account data. Keep the same
// capability and freshness rules at consumption; a rejected probe is off.
function srcVoiceWarm(signal){
 if(typeof authVoiceStreamReady!=='function'||(signal&&signal.aborted))return null;
 var base=AUTH_API,at=Date.now(),promise;
 try{promise=Promise.resolve(authVoiceStreamReady(signal)).catch(function(){return false;});}
 catch(e){promise=Promise.resolve(false);}
 return {base:base,at:at,promise:promise};
}
/* A REPEAT PLAYS AT ONCE, 19 December, the owner's speed ruling of 18
   December. The device's own lines come back within a visit (the greeting on
   every Talk press, the short acknowledgements, a held turn's replacement),
   and each used to cost a full synthesis again. The audio of a line already
   heard in this visit is kept in memory, keyed by voice, style and the exact
   words, and played straight from there. It is memory only: never written to
   storage, gone with the tab. The keep never bypasses the line check, which
   ran before this was reached, and never holds the safety line (o.force) or a
   line built on an earlier entry the person may revoke (o.historyGrant).
   Bounded by bytes, oldest out first. */
var SRC_VOICE_KEEP=new Map(), SRC_VOICE_KEEP_SIZE=0, SRC_VOICE_KEEP_MAX=4*1024*1024, SRC_VOICE_KEEP_LINE=512*1024;
var SRC_VOICE_ROUTE={stream:0,buffered:0,kept:0,device:0};
/* THE HELLO WITH A NAME WAS NEVER KEPT, 1 January. The press waited two to
   three seconds for a hello this browser had already spoken: the line on
   screen is "Hey, Dana. What's going on?", the voice is sent it without the
   name, and the keep asked srcVoiceFixed about the named one, which is not on
   the list. Measured with a 1800 ms voice server: the second visit, same line,
   asked again and waited the whole of it. A line that is a fixed line once the
   name is out is kept as that line, so no name is written to the store. */
function srcVoiceSaid(text){
 var s=typeof authVoiceText==='function'?authVoiceText(text):text;
 return s!==text&&srcVoiceFixed(s)?s:text;}
function srcVoiceKeepKey(text,style){
 text=srcVoiceSaid(text);
 var v=(typeof CURP!=='undefined'&&CURP&&CURP.ui&&CURP.ui.voiceName)||'marin';
 if(['marin','cedar','coral','sage'].indexOf(v)<0)v='marin';
 return v+'|'+style+'|'+text;
}
function srcVoiceKeepGet(text,style){
 var k=srcVoiceKeepKey(text,style),b=SRC_VOICE_KEEP.get(k);
 if(!b){b=srcVoiceFixGet(k,text);if(b)srcVoiceKeepPut(text,style,b,true);return b;}
 SRC_VOICE_KEEP.delete(k);SRC_VOICE_KEEP.set(k,b);return b;
}
/* THE FIXED LINES ARE KEPT ON THE DEVICE, 19 December, speed, the way the
   acknowledgement clips are (ui/srcnod.js): the opener, the short hellos,
   sorry and goodbye, the "still here" lines. Only a line srcVoiceFixed names,
   fixed words the app wrote, is ever written here, never anything the person
   said; bounded by bytes, oldest out first; a browser that will not keep it
   simply fetches again. */
var SRC_VOICE_FIX_KEY='source.fixv2.', SRC_VOICE_FIX_MAX=1536*1024, SRC_VOICE_FIX_LINE=96*1024;
/* fixv1 held clips spoken in the old quick style (Reboot-OS #164); sweep them once, never read them. */
function srcVoiceFixIndex(){try{var o=localStorage.getItem('source.fixv1.index');if(o){JSON.parse(o).forEach(function(e){if(e&&e.k)localStorage.removeItem('source.fixv1.'+e.k);});localStorage.removeItem('source.fixv1.index');}}catch(e){}
 try{var x=JSON.parse(localStorage.getItem(SRC_VOICE_FIX_KEY+'index')||'[]');return Array.isArray(x)?x:[];}catch(e){return [];}}
function srcVoiceFixGet(k,text){
 if(!srcVoiceFixed(srcVoiceSaid(text))||typeof srcNodBlob!=='function')return null;
 try{var b=localStorage.getItem(SRC_VOICE_FIX_KEY+k);return b?srcNodBlob(b):null;}catch(e){return null;}}
function srcVoiceFixPut(k,text,blob){
 if(!srcVoiceFixed(srcVoiceSaid(text))||typeof srcNodB64!=='function'||!blob||!blob.size||blob.size>SRC_VOICE_FIX_LINE||typeof blob.arrayBuffer!=='function')return;
 blob.arrayBuffer().then(function(buf){try{
  var ix=srcVoiceFixIndex().filter(function(e){return e&&e.k!==k;}), b=srcNodB64(buf);
  ix.push({k:k,n:b.length});
  var tot=ix.reduce(function(a,e){return a+(e.n||0);},0);
  while(tot>SRC_VOICE_FIX_MAX&&ix.length>1){var o=ix.shift();tot-=o.n||0;localStorage.removeItem(SRC_VOICE_FIX_KEY+o.k);}
  localStorage.setItem(SRC_VOICE_FIX_KEY+k,b);localStorage.setItem(SRC_VOICE_FIX_KEY+'index',JSON.stringify(ix));
 }catch(e){}}).catch(function(){});}
function srcVoiceKeepPut(text,style,blob,fromDevice){
 if(typeof Blob==='undefined'||!(blob instanceof Blob)||!blob.size||blob.size>SRC_VOICE_KEEP_LINE)return;
 var k=srcVoiceKeepKey(text,style);
 if(!fromDevice)srcVoiceFixPut(k,text,blob);
 if(SRC_VOICE_KEEP.has(k)){SRC_VOICE_KEEP_SIZE-=SRC_VOICE_KEEP.get(k).size;SRC_VOICE_KEEP.delete(k);}
 SRC_VOICE_KEEP.set(k,blob);SRC_VOICE_KEEP_SIZE+=blob.size;
 while(SRC_VOICE_KEEP_SIZE>SRC_VOICE_KEEP_MAX&&SRC_VOICE_KEEP.size){
  var first=SRC_VOICE_KEEP.keys().next().value;SRC_VOICE_KEEP_SIZE-=SRC_VOICE_KEEP.get(first).size;SRC_VOICE_KEEP.delete(first);}
}
function srcVoiceKeepClear(){SRC_VOICE_KEEP.clear();SRC_VOICE_KEEP_SIZE=0;
 /* and the fixed lines this device keeps, so a cleared keep is cleared */
 try{srcVoiceFixIndex().forEach(function(e){if(e&&e.k)localStorage.removeItem(SRC_VOICE_FIX_KEY+e.k);});localStorage.removeItem(SRC_VOICE_FIX_KEY+'index');}catch(e){}}
function srcVoiceKeepBytes(){return SRC_VOICE_KEEP_SIZE;}
/* THE HELLO IS ASKED FOR AS THE HAND GOES TO THE BUTTON, 1 January. Its sound
   was made only after the press, whole, so the person pressed Talk and sat in
   silence while it was. Two early asks, and only ever of a line the app wrote
   with nothing of the person in it (srcVoiceFixed): never a name, a thread or
   anything said. Nothing on load: a pointer on the Talk button or SeaQ's
   circle, a finger down on it or the keyboard's focus asks for the line the
   press would say, and the press joins that same request (SRC_EARLY,
   srcVoiceRequest). And once a hello has been heard, one more is fetched for
   the next visit. Each happens once a page at most, so a visit that never
   presses costs one line. A refusal is silent and nothing asks again until the
   person presses. A gate's stand-in voice is asked only when the gate says so,
   as srcNodWarm. */
var SRC_EARLY={}, SRC_HELLO_NEAR=false, SRC_HELLO_NEXT=false;
/* is this hello's sound already on this device */
function srcHelloKept(line){
 var k=srcVoiceKeepKey(cqHelloSay(line,''),'peer_brief');
 if(SRC_VOICE_KEEP.has(k))return true;
 try{return !!localStorage.getItem(SRC_VOICE_FIX_KEY+k);}catch(e){return false;}}
/* whether a request went out */
function srcHelloFetch(line){
 if(typeof authVoice!=='function'||srcVoiceWhyNot())return false;
 if(SRC_VOICE_STANDIN&&!(typeof window!=='undefined'&&window.SRC_HELLO_STANDIN===true))return false;
 var said=authVoiceText(line), style='peer_brief';
 if(!srcVoiceFixed(said))return false;
 var k=srcVoiceKeepKey(said,style);
 if(SRC_EARLY[k]||srcVoiceKeepGet(said,style))return false;
 SRC_EARLY[k]=Promise.resolve(authVoice(said,style,undefined,undefined,AUTH_VOICE_TALK_MS)).then(function(r){
  delete SRC_EARLY[k]; if(r&&r.ok&&r.blob)srcVoiceKeepPut(said,style,r.blob); return r;},
  function(){delete SRC_EARLY[k]; return {ok:false,status:0};});
 return true;}
function srcHelloNear(e){
 if(SRC_HELLO_NEAR)return;
 var t=e.target&&e.target.closest&&e.target.closest('.st-glow,#strtalk,#j3talk');
 /* a focus put back by a repaint, or by the click itself, is not the keyboard arriving */
 if(!t||e.type==='focusin'&&!t.matches(':focus-visible'))return;
 /* only when the press would say the opener (srcSayNow) */
 if(ST_LISTEN||SRC_OPENED||stSafe()||(srcSpokenTo()&&!srcThrOffer()))return;
 SRC_HELLO_NEAR=srcHelloFetch(srcWelcomeLine());}
if(typeof document!=='undefined')['pointerover','focusin','pointerdown'].forEach(function(k){document.addEventListener(k,srcHelloNear,true);});
/* one of this hour's other lines that is not held yet; with all of them held there is nothing to ask */
function srcHelloNext(){
 if(SRC_HELLO_NEXT)return;
 var want=CQ_HELLO[cqHelloPart(new Date().getHours())].filter(function(l){return l!==SRC_HELLO&&!srcHelloKept(l);});
 if(want.length)SRC_HELLO_NEXT=srcHelloFetch(cqHelloSay(want[Math.floor(Math.random()*want.length)],''));}
/* which route a spoken turn took, as a 1 tag on its timing sample (numbers only) */
function srcVoiceRouteTag(ticket,name){
 SRC_VOICE_ROUTE[name==='voiceKept'?'kept':name==='voiceStream'?'stream':name==='voiceDevice'?'device':'buffered']++;
 if(ticket&&ticket.timing&&ticket.timing===SRC_TIMING.active)ticket.timing[name]=1;
}
/* WHAT A FAILED SYNTHESIS SAYS, by the route's own answer, 20 December. Every
   refusal used to end "Try again in a moment", which was false for a line the
   server will never take (413, over its 600 characters) and for a request that
   never left (status 0), so a person pressed again and got the same line
   again. Each now names its cause, and only the ones a wait can cure say so. */
function srcVoiceFailSay(r){
 var s=r&&r.status, head='SeaQ could not speak that line. ';
 if(voiceMonth(s,r&&r.code))return head+VOICE_MONTH_SAY;
 if(s===429)return head+'The voice has reached today\'s limit.';
 if(s===413)return head+'It is longer than the voice takes at once.';
 if(r&&r.late)return head+'The voice server did not answer in time.';
 if(!s)return head+'The voice server could not be reached.';
 if(s>=500)return head+'The voice server failed on it. Try again in a moment.';
 return head+'The voice server refused it.';}
/* ONE QUIET RETRY FOR A FAILURE A SECOND ASK CAN CURE, 20 December. A 5xx
   from the voice server (the provider failed, and the server refunds the
   line, reboot-os voice.js) or a request that never reached it (status 0)
   used to go straight to the status line. Asked once more, only on the
   buffered route, only while the line is still wanted, and never for a late
   answer (fifteen seconds spent already) or a refusal a second ask cannot
   change (400, 413, 429). Never on the stream: CR-06, a streaming POST is
   never synthesised twice. */
function srcVoiceRetry(send,current,signal){
 return function(t,s){
  var t0=Date.now();
  return Promise.resolve(send(t,s)).then(function(r){
   /* NOT AFTER A SLOW FAILURE, 21 December: a second ask on top of a first
      that already spent most of its six seconds doubled the dead air. Only a
      failure that came back at once is asked again. */
   if(r&&!r.ok&&!r.late&&!r.cancelled&&(!r.status||r.status>=500)&&!(signal&&signal.aborted)&&current()&&Date.now()-t0<2000)return send(t,s);
   return r;});};}
/* THE FIXED LINES, 19 December. Words the app wrote with nothing of the
   person in them: the opener without a name, the short hellos,
   acknowledgements, thanks and goodbyes, the "still here" lines and the
   day's questions. PR #375 sent only these to the voice server and spoke
   every other line on the device; that route is gone (below), and this list
   now only names the lines this device may keep on disk (srcVoiceFixPut). */
var SRC_VOICE_FIXED=null;
function srcVoiceFixedKey(s){return String(s==null?'':s).replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();}
function srcVoiceFixed(text){
 if(!SRC_VOICE_FIXED){
  var all=[].concat(SRC_HEARD,SRC_QUIET_HEARD,SRC_BACK,SRC_JOG,SRC_WARM_ASK,SRC_WARM_HEARD,[SRC_OPEN,'Hey. '+SRC_OPEN,CQN_ASK,CQN_AGAIN,SRC_NO_ANSWER,SRC_NOASK_LINE].concat(SRC_LOST,SRC_STAND.sore,SRC_STAND.plain,SRC_BACKCH),
   typeof SRC_CURIOUS!=='undefined'?SRC_CURIOUS:[],
   /* the hellos as the voice gets them, with no name, so each is a kept clip */
   [].concat.apply([],Object.keys(CQ_HELLO).map(function(k){return CQ_HELLO[k].map(function(l){return cqHelloSay(l,'');});})),typeof SRC_FIXED_MORE!=='undefined'?SRC_FIXED_MORE:[]);
  [SRC_ACT_SAY,SRC_QUIET_ACT].forEach(function(m){Object.keys(m).forEach(function(k){all=all.concat(m[k]);});});
  SRC_VOICE_FIXED=new Set(all.map(srcVoiceFixedKey));
 }
 return SRC_VOICE_FIXED.has(srcVoiceFixedKey(text));}
/* THE DEVICE VOICE IS GONE, 20 December. PR #375 spoke every say-back with
   the browser's own built in speech so the person's words never
   reached the voice server, under ruling 262. Two rulings retire it: "The
   browser voice is deleted, not hidden" (DECISIONS.md, 9 October, held by
   tests/voice.js), and the owner's pause of the privacy ruling that route
   served, 20 December. Every line goes to the one voice again, the way it
   did before #375. srcVoiceFixed stays: the fixed lines are still the only
   ones this device keeps on disk (srcVoiceFixPut). */
/* a reply to a turn is never spoken once the safety door is up: the door's
   own line is forced or carries no turn, and is the only thing said */
function srcVoiceSafeHeld(ticket,o){return !!(ticket&&!(o&&o.force)&&typeof stSafe==='function'&&stSafe());}
function srcVoiceRequest(text,style,current,ticket,o,ctl){
 var signal=ctl&&ctl.signal, row=SRC_CHAT[SRC_CHAT.length-1];
 if(srcVoiceSafeHeld(ticket,o))return {ok:false,cancelled:true,status:0};
 var keep=!o.force&&!o.historyGrant;
 if(keep){
  var hit=srcVoiceKeepGet(text,style);
  if(hit){
   if(((ticket||o.welcome)&&!current())||(signal&&signal.aborted))return {ok:false,cancelled:true,status:0};
   srcVoiceRouteTag(ticket,'voiceKept');
   return {ok:true,blob:hit,kept:true};
  }
 }
 /* the hello already on its way (srcHelloFetch): the press waits for that one and sends no second */
 var early=keep?SRC_EARLY[srcVoiceKeepKey(text,style)]:null;
 // 18 December, speed: the device's own line on a recovery turn (the model
 // refused or late, kind talk, the line already through srcLineOk above)
 // streams too, so a refused turn is not also the slow one.
 var eligible=!!(ticket&&!o.force&&!o.quiet&&!o.rest&&!o.historyGrant&&row&&
  /* EVERY MODEL REPLY STREAMS, 21 December, measured: this also asked for
     row.mRecovery, a flag only a recovery turn carries, so an ordinary
     model reply was synthesised whole and nothing played until the last
     byte was in. Sound starts on the first chunk for every reply now. */
  style.indexOf('peer')===0&&(o.kind==='model'&&row.mq===text||o.kind==='talk'&&!row.mq&&row.q===text));
 // The explicit welcome is also conversational audio, never a model claim.
 var welcome=!!(o.welcome&&o.rest&&!ticket&&!o.force&&!o.quiet&&!o.historyGrant&&(style==='peer_brief'||cqWelcomeIs(text)));
 eligible=eligible||welcome;
 var buffered=function(){
  if(((ticket||welcome)&&!o.force&&!current())||(signal&&signal.aborted)||srcVoiceSafeHeld(ticket,o))return {ok:false,cancelled:true,status:0};
  srcVoiceRouteTag(ticket,'voiceBuffered');
  /* the early request stands for the first send, so the one quiet retry and
     the frame fallback still apply to what it answers */
  var sent=early;
  return Promise.resolve(srcPeerVoiceRequest(text,style,current,srcVoiceRetry(function(t,s){if(sent){var q=sent;sent=null;return q;}return authVoice(t,s,undefined,signal,AUTH_VOICE_TALK_MS);},function(){return !!o.force||current();},signal))).then(function(r){
   if(keep&&r&&r.ok&&r.blob)srcVoiceKeepPut(text,style,r.blob);
   return r;
  });
 };
 var streamed=function(){
  if(((ticket||welcome)&&!o.force&&!current())||(signal&&signal.aborted)||srcVoiceSafeHeld(ticket,o))return Promise.resolve({ok:false,cancelled:true,status:0});
  srcVoiceRouteTag(ticket,'voiceStream');
  return Promise.resolve(authVoiceStream(text,style,undefined,signal)).then(function(r){
   if(keep&&r&&r.ok&&r.stream)r.keep=function(b){srcVoiceKeepPut(text,style,b);};
   return r;
  });
 };
 if(early)return buffered();
 /* 19 December, speed: the device's own line on any spoken turn, a move the
    device made without the model, a startup fallback, a held turn's
    replacement, is the row's own line already through srcLineOk, and
    streams the same as a model reply. (Until 19 December's later change
    below, only on a capability already known to be fresh.) */
 var device=!!(ticket&&!eligible&&!o.force&&!o.quiet&&!o.rest&&!o.historyGrant&&row&&row.q===text&&
  ticket.q===text&&style.indexOf('peer')===0);
 if(device){
  /* 19 December: streamed first wherever the browser can stream and the
     server has not said no this visit; a refusal the server makes before it
     charges (not enabled, not this revision) falls back to the full file, so
     the fallback costs nothing, and turns streaming off for the visit */
  var can=typeof authVoiceStreamSupported==='function'&&authVoiceStreamSupported()&&
   !(VOICE_STREAM_CAP&&VOICE_STREAM_CAP.base===AUTH_API&&!VOICE_STREAM_CAP.ready&&Date.now()-VOICE_STREAM_CAP.at<60000);
  if(!can)return buffered();
  return streamed().then(function(r){
   if(r&&!r.ok&&!r.cancelled&&(r.status===503||r.status===400||r.status===404)){
    if(typeof authVoiceStreamRefused==='function')authVoiceStreamRefused();
    return buffered();}
   return r;});
 }
 // Never add a cold capability round trip to the welcome's critical path.
 if(welcome&&(typeof authVoiceStreamCached!=='function'||!authVoiceStreamCached()))return buffered();
 if(!eligible||typeof authVoiceStreamReady!=='function')return buffered();
 var probe=o.voiceProbe,now=Date.now();
 var warm=probe&&probe.base===AUTH_API&&now>=probe.at&&now-probe.at<60000;
 var base=AUTH_API;
 return (warm?probe.promise:authVoiceStreamReady(signal)).then(function(ready){
  if(!current()||(signal&&signal.aborted))return {ok:false,cancelled:true,status:0};
  return ready&&base===AUTH_API?streamed():buffered();
 });
}
function stSrcSpeak(line,o){
 o=o||{};
 var quiet=!!o.quiet, ended=false;
 /* EVERY LINE ENDS WITH A REASON, R04 P0-08. A line that was not heard left
    nothing behind to say why: held by the line check, dropped as stale
    because the person had moved on, dropped because they were mid
    sentence, a refused synthesis, a decode failure and a blocked play all
    ended in the same fin(false), and SRC_VOICE.fail kept only the last
    status. Measured before this: four different causes left SRC_VOICE in
    states a reader could not tell apart. Counted here, once per line, as a
    stable code and never the line (srcModelRouteSummary reads it). */
 var fin=function(played,why){ if(ended)return; ended=true;
  why=why||(played?'played':'unplayed'); SRC_VOICE.why[why]=(SRC_VOICE.why[why]||0)+1; if(typeof talkLog==='function')talkLog('spoken',{text:text||line,played:played,why:why});
  /* THE THINKING BREATH ENDS WITH THE LINE. A line that played handed the
     face to the voice already (ui/srcface.js, think cleared on first audio);
     a line that never played, held or refused or cut or empty, ends the
     breath here, so a reply that is not spoken leaves no breath running on at
     rest, the one thing the owner will not have (18 November). */
  if(mayThink&&!played&&window.SrcFace&&typeof SrcFace.think==='function')SrcFace.think(false);
  if(cqBare()&&!/^(?:stale|cut|talkedOver|held|empty)$/.test(why))stMuteMark(!played);
  if(typeof o.onEnd==='function')try{o.onEnd(!!played,why);}catch(e){}
  if(typeof talkSpoke==='function')talkSpoke(); };
 var say=function(m){ if(!quiet&&!cqBare()&&aiOn())status(m,'fail'); };
 var historyGrant=o.historyGrant||null, peerTicket=o.peerTicket||null;
 /* THE SYNTHESIS LEG WEARS THE THINKING BREATH. A conversational reply, local
    or from the model, has a one to two second wait while the voice is
    synthesised; the breath spans it, started the instant the request goes out
    (below) and ended on the first audio or by fin above. Not the readings
    (the Insight well, Summary, the intro example: no peerTicket), not the
    greeting (o.rest, the face does not hear it), and never the crisis line
    (o.force): the door is a door and not an alarm. */
 var mayThink=!!(peerTicket&&!o.force&&!o.rest);
 if(peerTicket&&!o.force&&!srcPeerVoiceCurrent(peerTicket)){fin(false,'stale'); return;}
 if(historyGrant&&!srcHistoryAllowed(historyGrant)){fin(false,'revoked'); return;}
 var text=String(line==null?srcSayNow():line).trim(); if(!text){ fin(false,'empty'); return; }
 /* THE VOICE'S OWN LOCK, Stage 5. Every line spoken is read through the one
    check first, as talk unless the caller says it is a reading (the Insight
    well, the Summary's talk, the intro's worked example). A line that is held
    is not spoken and nothing is said in its place. The safety door is never
    read: under it, or with force (the crisis line, srcPaint), the line is
    spoken straight, because a fault in the check may only ever silence
    Source AI, never the door to help. */
 var thrLine=(line==null&&!!SRC_THR.pending&&text===SRC_THR.pending.say);
 /* a stand in is spoken through the context it was drawn with, however it is asked for: read as anything else it
    was on the screen and never heard */
 var stood=SRC_CHAT.filter(function(r){return r.stand&&r.q===text;})[0];
 if(!o.force&&!o.own&&!stSafe()&&!(stood&&srcLineOk(text,stood.mCtx))&&!srcLineOk(text,thrLine?SRC_THR.pending.ctx||SRC_THR_CTX:o.modelContext||(o.kind==='model'?srcTalkCtx({kind:'model'}):
  o.kind&&o.kind!=='talk'?{kind:o.kind}:srcTalkCtx()))){ fin(false,'held'); return; }
 /* a press with no line given speaks what srcSayNow chose: if that was the
    opener and the voice never plays it, the next press may say it again,
    and every other line it chose is remembered so it is not said twice
    running */
 var offerSaid=(line==null&&!stSafe()&&!!SRC_THR.pending&&text===SRC_THR.pending.say);
 var offerRow=SRC_THR.pending;
 if(line==null&&!stSafe()&&typeof talkrSaid==='function')talkrSaid(text);
 var hello=(line==null&&!stSafe()&&(cqWelcomeIs(text)||cqBackIs(text)));
 var opener=hello||(line==null&&!stSafe()&&(text.indexOf(SRC_OPEN)>=0||cqHelloIs(text)||text===CQN_ASK||offerSaid||stepAskIs(text)));
 if(line==null&&!opener&&!stSafe())SRC_SPOKEN.push(text);
 if(opener){
  SRC_WELCOME_ME=SRC_CHAT.filter(function(x){return x.w==='me';}).length;
  var attempt=++SRC_WELCOME_ATTEMPT;SRC_WELCOME_ACTIVE=attempt;SRC_OPENED=true;SRC_WELCOME_HEARD=false;
  var f0=fin;fin=function(played,why){
   /* the name question, heard, is asked and not asked again (ui/cqname.js) */
   if(played&&text===CQN_ASK){CQN.heard=CURP.id; cqNameSpend();}
   if(!ended&&attempt===SRC_WELCOME_ATTEMPT){SRC_WELCOME_ACTIVE=0;if(!played&&!srcWelcomeTalked())SRC_OPENED=false;}
   /* the welcome is long: the time to answer it counts from its end */
   if(hello&&HUB.armed&&(HUB.armed.kind==='welcome'||HUB.armed.kind==='five'))HUB.armed.at=Date.now();
   /* the offer is spent when it was heard, never when it was only drawn */
   if(played&&!ended&&cqHelloIs(text))srcHelloNext();
   if(played&&stepAskIs(text))stepAskSaid();
   if(played&&offerSaid){try{srcThrTold(offerRow.took?thrAsked(offerRow.pid,offerRow.took,Date.now(),true,srcThrOff()):offerRow.back?thrBacked(offerRow.pid,offerRow.back,Date.now(),true,srcThrOff()):thrOffered(CURP.id,Date.now(),true,srcThrOff()));}catch(e){}}
   f0(played,why);
  };
  o=Object.assign({},o,{welcome:true,welcomeAttempt:attempt,welcomeOwner:ST_OWN});
  if(offerSaid)SRC_THR.awaiting=Object.assign({},SRC_THR.pending);
 }
 /* a conversational line that is not one of the fixed lines is the device's
    to speak (never under the safety door, whose lines are the app's own); the named opener is sent without the name, which never leaves
    this device (srcVoiceFixed, above) */
 if(typeof authVoice!=='function'){ fin(false,'off'); return; }
 var why=srcVoiceWhyNot();
 if(why){ say(why); fin(false,'origin'); return; }
 srcVoiceCancelPending();
 var seq=++SRC_VOICE.seq,ctl=typeof AbortController==='function'?new AbortController():null;
 SRC_VOICE.pendingAbort=ctl;SRC_VOICE.pendingPeer=o.force?null:peerTicket; SRC_VOICE.askedAt=performance.now();
 SRC_VOICE.pendingHistory=historyGrant;
 /* MUTED, NOT CANCELLED, 12 November, a real bug his own words caught:
    "the voice is not hooked up." A microphone failure used to bump
    SRC_VOICE.seq itself, so this call's own resolution read as stale and
    was thrown away silently, success included -- a greeting that would
    have played was killed by an unrelated input failure. The only real
    problem that fix was guarding against was the 3 November race: a
    late failure line overwriting the "Typing works" line already on
    screen. muteFail is that guard, narrowed to just the failure
    message, so a success still plays and only a genuinely stale failure
    stays quiet.

    READ AT RESOLUTION, NOT AT THE CALL, a real bug reproduced 13
    November against tests/voicefall.js's own cases 9-11 and 14: reading
    SRC_VOICE.muteFail here, before authVoice even goes out, captures
    whatever it was at the call's start, which is always false (the
    microphone has not failed yet). The mic's own error arrives tens of
    milliseconds later and sets the flag for a stale .then() that already
    closed over the old, false value, so the "could not speak that line"
    message still overwrote the real error's line every time. Each place
    below that acts on muteFail now reads it fresh, right where it is
    used, and clears it there. */
 /* A request can throw before returning a promise, or reject unexpectedly.
    Both paths complete the caller and report only a still-current failure. */
 var requestFailed=function(){
  if(seq===SRC_VOICE.seq){
   SRC_VOICE.pendingHistory=null;srcVoiceCancelPending();
   if((!peerTicket||o.force||srcPeerVoiceCurrent(peerTicket))&&(!historyGrant||srcHistoryAllowed(historyGrant))){
    SRC_VOICE.fail=-1;
    var muted=!!SRC_VOICE.muteFail; SRC_VOICE.muteFail=false;
    if(!muted)say('SeaQ could not speak that line. The request to the voice server did not go out.');
   }
  }
  fin(false,'request');
 };
 /* THE BREATH STARTS AS THE SYNTHESIS REQUEST DOES, so a local reply is never
    a frozen face while the voice is made; requestFailed and fin above, and the
    first audio (ui/srcface.js), all end it. */
 if(mayThink&&window.SrcFace&&typeof SrcFace.think==='function')SrcFace.think(true);
 var request;
 if(peerTicket)srcTimingMark('ttsRequest',peerTicket.timing);
 if(typeof talkLog==='function')talkLog('speak',{text:text,o:o});
 try{request=srcVoiceRequest(text,srcPeerVoiceStyle(peerTicket,text,o),function(){
  return seq===SRC_VOICE.seq&&(!peerTicket||srcPeerVoiceCurrent(peerTicket))&&
   (!o.welcome||(SRC_WELCOME_ACTIVE===o.welcomeAttempt&&ST_OWN===o.welcomeOwner&&!stSafe()))&&
   (!historyGrant||srcHistoryAllowed(historyGrant))&&!(ST_LISTEN&&ST_LIVE&&String(ST_LIVE).trim());
 },peerTicket,o,ctl);}
 catch(e){requestFailed(); return;}
 /* A REPLY IS HELD WHILE HE MAKES A SOUND, NOT THROWN AWAY, 24 December. One
    half heard "uh" as it landed ended it for good and CQ sat silent: "Are you
    there?" It waits, and is said when the sound turns out to be nothing. Words
    that become a turn make it stale, and it is dropped then as before. */
 var talking=function(){return !o.force&&ST_LISTEN&&(!!ST_EARS.pend||!!ST_EARS.late||!!ST_LIVE&&!!String(ST_LIVE).trim()||!!peerTicket&&srcBreath());};
 var held=0, canHold=function(){return !!peerTicket&&!opener&&!o.welcome&&held<SRC_HOLD_MS&&srcPeerVoiceCurrent(peerTicket);};
 var hold=function(go,no){
  SRC_VOICE.heldPeer=peerTicket;
  setTimeout(function(){held+=SRC_HOLD_STEP; if(SRC_VOICE.heldPeer===peerTicket)SRC_VOICE.heldPeer=null;
   if(seq!==SRC_VOICE.seq||!srcPeerVoiceCurrent(peerTicket)){no('talkedOver');return;}
   if(talking()){if(canHold())hold(go,no); else no('talkedOver'); return;}
   go();},SRC_HOLD_STEP);};
 var land=function(r){
  var drop=function(why){if(r&&r.close)r.close();fin(false,why);};
  if(seq!==SRC_VOICE.seq||o.welcome&&(SRC_WELCOME_ACTIVE!==o.welcomeAttempt||ST_OWN!==o.welcomeOwner||stSafe())){drop('stale');return;}
  SRC_VOICE.pendingHistory=null;SRC_VOICE.pendingAbort=null;SRC_VOICE.pendingPeer=null;
  if(peerTicket&&!o.force&&!srcPeerVoiceCurrent(peerTicket)){drop('stale');return;}
  if(historyGrant&&!srcHistoryAllowed(historyGrant)){drop('revoked');return;}
  /* A LINE THIS PAGE CHOSE NOT TO SEND WAS NOT A FAILURE, 20 December, his
     report: "Source keeps saying it can't speak certain lines." Reproduced in
     real Chromium against the served build and the real voice server, every
     synthesis answering 200: the person was still mid sentence when the
     reply was ready, so srcVoiceRequest's current() refused to send it
     (ST_LISTEN with words in ST_LIVE, the same rule the talkedOver drop below
     keeps) and handed back {ok:false, cancelled:true, status:0} with the seq
     unchanged. That result fell into the branch under this one, which read
     status 0 as a network failure, set SRC_VOICE.fail to -1 and wrote "could
     not speak that line. Try again in a moment." under a line that was
     dropped on purpose. "Certain lines" were the replies that arrived while
     he was still talking. cancelled is set only for a deliberate drop (a
     current() refusal or an aborted signal, ui/auth.js), so it ends here as
     what it is, quietly, and never touches the route's status. */
  if(r&&r.cancelled){
   if(talking()&&canHold()){hold(function(){ended=true; stSrcSpeak(line,o);},function(why){drop(why);}); return;}
   drop(ST_LISTEN&&ST_LIVE&&String(ST_LIVE).trim()?'talkedOver':'stale');return;}
  /* the route's own status, kept for whoever has to know why: the Insight
     well's button reads 429 to draw itself at today's limit (ui/stksay.js) */
  SRC_VOICE.fail=r&&r.ok?0:((r&&r.status)||-1);
  SRC_VOICE.code=(r&&!r.ok&&r.code)||'';
  if(!r||!r.ok){
   var muteFail=!!SRC_VOICE.muteFail; SRC_VOICE.muteFail=false;
   if(!muteFail)say(srcVoiceFailSay(r));
   fin(false,r&&r.status===429?'cap':r&&r.late?'timeout':r&&r.status?'refused':'offline'); return;}
  SRC_VOICE.muteFail=false;
  /* THE PERSON IS MID SENTENCE, 18 November. The line was asked for before
     they started and arrived while they talked: playing it held the
     recording and aborted it, which handed back nothing, so the half of a
     sentence they had said was gone and Source AI spoke over them. A line
     they have already talked past is dropped (it stays in the thread, the
     text display holds it); what they are saying lands as their turn. The
     crisis line is never dropped for this, the door to help is not
     optional. */
  if(talking()){if(!canHold()){drop('talkedOver');return;}
   /* the voice is made and waits on him: the timing readout's pause stage,
      25 December, so his pause is never read as a slow voice request */
   if(peerTicket)srcTimingMark('voiceReady',peerTicket.timing);
   hold(function(){land(r);},function(why){drop(why);}); return;}
  if(peerTicket)srcTimingMark('voiceFreed',peerTicket.timing);
  /* a line the device speaks lets the acknowledgement finish first (below),
     so "Yeah." is heard whole and the say-back follows it */
  /* THE NOD IS NOT CUT, 21 December: a reply that arrived while "Okay." was
     still playing stopped it mid word, which is the clipped sound the owner
     heard as robotic. It plays out and the reply starts at its end (nodWait
     below), a second at most. */
  var nodEl=SRC_NOD.el&&!SRC_NOD.el.ended&&!SRC_NOD.el.paused?SRC_NOD.el:null;
  srcVoiceStop(!!nodEl);
  /* A successful synthesis can still fail during local media setup.
     Release the previous hold and any newly allocated URL; a voice error
     must not strand the microphone or the caller's completion callback. */
  var url='', a, media=null;
  try{if(r.stream){media=srcVoiceStreamMedia(r);url=media.url;}else url=URL.createObjectURL(r.blob);a=url?new Audio(url):new Audio();if(media&&media.srcObject){a.srcObject=media.srcObject;media.attach(a);}
   a._tsample=peerTicket?peerTicket.timing:null;
   if(media)media.lead=function(buf){return srcVoiceSkipLead(a,buf);};
   else if(r.blob&&r.blob.size<=600000&&r.blob.arrayBuffer)r.blob.arrayBuffer().then(function(buf){srcVoiceSkipLead(a,buf);},function(){});}
  catch(e){
   try{if(media)media.close();else if(r.close)r.close();if(url)URL.revokeObjectURL(url);}catch(ignore){}
   stHush(false);
   var muteSetup=!!SRC_VOICE.muteFail; SRC_VOICE.muteFail=false;
   if(!muteSetup)say('SeaQ could not play that line. This browser would not open the audio.');
   fin(false,'setup'); return;
  }
  srcApplyPeerCadence(a,peerTicket,text,o);
  SRC_VOICE.el=a; SRC_VOICE.url=url; SRC_VOICE.playingHistory=historyGrant;SRC_VOICE.dispose=media?media.close:null;
  SRC_VOICE.playingPeer=o.force?null:peerTicket; SRC_VOICE.force=!!o.force||stSafe();
  /* Source's face follows this element, the one voice, and no other: it
     speaks while this plays and holds its reading until this ends
     (ui/srcface.js). Handed before play(), so its first playing event is
     never missed. o.rest keeps one line from it: a line that is not a
     reply to anything the person said (stMic's greeting) is still heard
     and still holds the recording, but the face never hears it, because
     hearing a voice is what wakes the face for good (srcface.js, voice). */
  if(window.SrcFace&&!o.rest)window.SrcFace.voice(a,text);
  /* and the bed and the effects step back while it is heard (sndDuckEl,
     ui/sound.js), read off this element's own playing and stopping */
  if(typeof sndDuckEl==='function')sndDuckEl(a);
  SRC_VOICE.said=text; SRC_VOICE.endAt=0;
  /* endWhy is set by done() before it calls srcVoiceStop, whose finish() is
     what completes the line first; any other stop (a new line, the person
     cutting in, Talk off) reaches finish() with endWhy unset and is a cut */
  var played=false, endWhy=0;
  SRC_VOICE.finish=function(){fin(played,endWhy||'cut');};
  a.addEventListener('playing',function(){ if(played||ended||SRC_VOICE.el!==a)return; played=true;
   if(o.welcome&&o.welcomeAttempt===SRC_WELCOME_ATTEMPT)SRC_WELCOME_HEARD=true;
   if(peerTicket)srcTimingMark('firstAudio',peerTicket.timing);
   /* owed once: spent, and its question open, from the first sound */
   if(hello){if(cqBackIs(text))cqBackHeard(text); else cqWelcomeHeard(text);}
   a._playedAt=performance.now(); srcVoiceFirstSound(a);
   /* she is being heard, so nothing is owed on this turn's clock */
   if(peerTicket)srcWaitEnd();
   if(typeof o.onPlay==='function')try{o.onPlay();}catch(e){} });
  /* Explicit stops complete independently of browser pause events. A
     delayed event from a detached element cannot complete a newer line. */
  a.addEventListener('pause',function(){ if(SRC_VOICE.el===a&&!a.ended)fin(played,'cut'); });
  /* why is a string only from the two failure calls below; as onended it is
     the browser's event and the line ended the ordinary way */
  var done=function(why){ endWhy=typeof why==='string'?why:played?'played':'unplayed';
   if(SRC_VOICE.el!==a){ fin(played,endWhy); return; }
   if(peerTicket)srcTimingMark('audioEnd',peerTicket.timing);srcVoiceStop(); stHush(false); fin(played,endWhy); };
  /* A DECODE OR LOAD FAILURE MUST STILL BE SAID, 13 November, his own
     report: "it listens, but it can't talk." onerror and onended shared
     this same done(), which clears SRC_VOICE.el before play()'s own
     promise rejects. The browser's own ordering guarantees the media
     error event fires before the pending play() promise settles, so by
     the time the catch below ran, its guard always read the line as
     already stale and said nothing, every time, not sometimes: total,
     silent failure on a genuine decode or load error, with the mic still
     reading Listening. onerror now reports it directly, the same line a
     synthesis failure already uses, since a decode failure is not an
     autoplay block and the line below stays for the case that is. */
  a.onended=done;
  a.onerror=function(){ if(SRC_VOICE.el!==a)return;
   done('decode');
   var muteFail=!!SRC_VOICE.muteFail; SRC_VOICE.muteFail=false;
   if(!muteFail)say('SeaQ could not play that line. The audio did not load.'); };
  SRC_VOICE.t=setTimeout(function(){done('maxed');},SRC_VOICE_MAX);
  stHush(true);
  if(media)media.start(function(){if(SRC_VOICE.el===a&&a.onerror)a.onerror();});
  if(SRC_VOICE.el!==a)return;
  if(nodEl&&!nodEl.ended){
   var begun=false, begin=function(){ if(begun)return; begun=true; clearTimeout(nodT);
    ['ended','pause','error'].forEach(function(k){nodEl.removeEventListener(k,begin);});
    if(short_&&!nodEl.ended&&!nodEl.paused&&SRC_NOD.el===nodEl)srcNodStop();
    if(SRC_VOICE.el===a&&seq===SRC_VOICE.seq)start(); };
   var short_=srcNodLeft(nodEl);
   /* a chuckle or a hmm (ui/srcreact.js) is let finish: it is about a second, and talked over it is noise */
   var nodT=setTimeout(begin,short_?short_+250:SRC_NOD.react?1500:SRC_NOD_WAIT_MS);
   ['ended','pause','error'].forEach(function(k){nodEl.addEventListener(k,begin);});
  } else start();
  function start(){
  var pl;
  try{pl=a.play();}
  catch(e){
   if(seq===SRC_VOICE.seq&&SRC_VOICE.el===a){
    done('blocked'); var mutePlay=!!SRC_VOICE.muteFail; SRC_VOICE.muteFail=false;
    if(!mutePlay)say('SeaQ could not play that line. This browser would not start the audio.');
   }
   return;
  }
  /* A LINE THIS PAGE STOPPED WAS NOT BLOCKED, 4 November, and still true
     13 November: a microphone error arriving while this line plays sets
     muteFail (ST_REC.onerror) and shows its own line first; that same
     flag, read fresh here rather than closed over, is what keeps this
     catch from writing "blocked playing it" over a refusal that is still
     the real line on screen. A refusal for a line nothing else said
     anything about is still said. */
  if(pl&&pl.catch)pl.catch(function(){ if(seq!==SRC_VOICE.seq||SRC_VOICE.el!==a)return;
   done('blocked'); var muteFail=!!SRC_VOICE.muteFail; SRC_VOICE.muteFail=false;
   if(!muteFail)say('SeaQ\'s voice is ready but the browser blocked playing it.');});
  }
 };
 Promise.resolve(request).then(land,requestFailed);}
/* THE RECORDING, HELD WHILE SOURCE AI SPEAKS. ST_HUSH is the hold.
   ST_REC_ON is whether the recogniser is running, which ST_LISTEN is not:
   ST_LISTEN is what the button says, and through a hold the button still
   says Listening, because the person has not stopped. abort and not stop,
   because stop hands back what it heard so far, and what it hears from the
   moment the voice starts is the voice. A stand-in with no abort is
   stopped instead. A recording that will not start again is reported, the
   house rule for anything that can fail, rather than leaving a button that
   says Listening over a microphone that is off. */
var ST_HUSH=false, ST_REC_ON=false, ST_REC_DONE={};
/* HOW LONG AN UNCHANGED INTERIM WAITS FOR ITS FINAL, 18 December. A
   recognition service sends its final only once its own end of speech
   fires, and that wait is the service's, not this page's: nothing here
   ever waited on a timer before sending, a turn went the instant the final
   came (ST_REC.onresult). The lab cannot see the service's wait (a stand-in
   hands its final over at once), and on his device a reply took seven to
   ten seconds where the lab measured three after the final, so most of the
   difference sits before it. 1500 ms of no change is past a pause inside a
   sentence and short of the several seconds a slow service holds a final;
   a service that finalises sooner is never overtaken, its final is the turn
   exactly as before. ST_REC_EARLY maps a result index to the words already
   taken from it; ST_LIVE_IDX is which indices the open interim is made of. */
/* 21 December, CQ speech to speech gap: 650 and 700, were 900 and 1600. The
   technical director measured 3 to 5 s from the end of his sentence to the
   first sound and 5 to 7 on a sentence left open. The unchanged words wait is
   only safe this short because words after a take no longer restart the
   reply (srcTurnJoin, SRC_LEFTOVER_MAX). */
var ST_EARLY_MS=650, ST_EARLY_OPEN_MS=850, SRC_LEFTOVER_MAX=2, ST_EARLY_AGAIN='', ST_EARLY_T=0, ST_REC_EARLY={}, ST_REC_TOOK={}, ST_LIVE_IDX=[];
/* A SIGN THAT HE WAS HEARD, 350 ms AFTER THE WORDS STOP CHANGING, 20 December,
   CQ felt speed. Measured in tests/talkheard.js against the build from before
   this: from the last interim word the page showed nothing at all until the
   turn landed, 1500 ms on in the early path (ST_EARLY_MS) and later than that
   when the service holds its final, and the audible nod (ui/srcnod.js) waits
   on that same landing and is skipped altogether on a cold first turn, a turn
   of one word and any turn inside the nod's gap. A person who has stopped
   talking and sees and hears nothing for a second and a half says it again.
   This is the status line's, because the pill's own look is the design
   thread's (shell/head.html) and a status line moves no pixel of layout. It
   is said once per set of words, never on a sentence left open (the same
   ST_EARLY_OPEN test the early landing keeps, a person mid thought is not
   being cut in on), never while a line plays or the recording is held, and
   never on a safety turn, where the one thing said is the safety line. It
   says nothing about what was understood. */
/* A FAILURE ON THE BAR IS NEVER REPLACED BY THESE TWO LINES. tests/talkloop.js
   caught it on the first push: a written reply that failed puts its reason
   on the bar with a hover, the device's own answer is spoken straight after,
   and the microphone-off line then took the bar and the hover with it. The
   reason is the one thing on the bar a person may need to read. */
function stFailShown(){
 var e=document.getElementById('status'); return !!e&&!!e.textContent&&e.getAttribute('data-kind')==='fail';}
var ST_HUSH_SAY='The microphone is off while SeaQ speaks.';
var ST_HEARD_MS=350, ST_HEARD_T=0, ST_HEARD_LAST='';
function stHeardArm(live){
 clearTimeout(ST_HEARD_T);
 var v=String(live||'').trim(); if(!v||ST_HEARD_LAST===v)return;
 var rec=ST_REC;
 ST_HEARD_T=setTimeout(function(){
  if(rec!==ST_REC||ST_HUSH||!ST_WANT_LISTEN||!ST_REC_ON||STV.typed)return;
  if(String(ST_LIVE||'').trim()!==v||ST_EARLY_OPEN.test(v))return;
  if(SRC_VOICE.el||SRC_NOD.el||srcSafe(v)||stSafe())return;
  if(stFailShown())return;
  ST_HEARD_LAST=v; VOICE_HEARD_UNTIL=Date.now()+900; status('Heard you.');},ST_HEARD_MS);}
/* AND NEVER ON A SENTENCE LEFT OPEN. Words that end on "my", "the", "and",
   "with" and their like are a person mid thought, however long the pause,
   so those wait for the service's own final exactly as before. tests/
   srcconvo.js, group 3, holds the case: "I was thinking about what
   happened with my", a pause of 1.2 seconds, then "boss", one turn. */
var ST_EARLY_OPEN=/\b(?:a|an|the|my|your|his|her|our|their|its|and|but|or|to|of|in|on|at|with|for|from|about|because|if|when|than|i|were|am|are|be|just|really|very|like|um|uh)$/i;
/* NEVER STOP A RECOGNISER STILL WAITING ON PERMISSION, 18 December. The first
   press starts the recogniser and asks for the greeting in the same breath;
   the greeting's audio came back 0.1 to 0.2 seconds later and stHush aborted
   the recogniser, which on a first visit is the recogniser Chrome's microphone
   prompt belongs to. Measured on the stand-in only (tests/talkloop.js); real
   Chrome dismissing its prompt on that abort is the report, not a
   measurement here. So the hold aborts at once only a recogniser that has its
   audio (onaudiostart) or one whose permission reads granted; any other is
   held by ST_HUSH alone, onresult already drops what it hears through a hold,
   and its own audiostart, the moment permission is given, aborts it if the
   hold is still on. The start itself is not delayed behind the permission
   query: it stays in the press, the one moment a browser is sure to show its
   prompt. ST_MIC_PERM is the query's last answer, '' until one comes, and
   ST_REC_AUDIO whether this recording has reported audio. ST_REC_TELLS is
   whether the recogniser has an audiostart to report with at all, read off
   it before a handler is set: a real SpeechRecognition carries the event on
   its prototype, and one without it could never lift the wait, so it is
   stopped at once, as before. */
var ST_MIC_PERM='', ST_REC_AUDIO=false, ST_REC_TELLS=false;
function stMicPermRead(){
 var P=typeof navigator!=='undefined'&&navigator.permissions;
 if(!P||typeof P.query!=='function')return;
 var q; try{ q=P.query({name:'microphone'}); }catch(e){ return; }
 Promise.resolve(q).then(function(st){
  if(!st)return; ST_MIC_PERM=String(st.state||'');
  try{ st.onchange=function(){ ST_MIC_PERM=String(st.state||''); }; }catch(e){}
 },function(){});}
/* A REAL SILENT HANG, 3 December, his own report: "look into why it's not
   listening to me," against a screenshot carrying Firefox's own "Set up
   speech recognition? ...a ~141 MB download will start" prompt. start()
   can succeed, the button can read Listening, and the browser's own
   on-device speech engine can still produce nothing at all, neither a
   result nor an error, for as long as that one-time setup is not done
   (or has failed) -- a real failure mode this file had no detection for,
   since every existing line here answers a result or an error the
   browser actually sent, and this is the case where it sends neither.
   Armed the moment listening starts, cleared the moment anything real
   arrives or listening ends any other way; if nothing has by the time it
   fires, it says so once, in the one place a failure is ever said.
   THE WAIT OUTLASTS A WORKING ENGINE'S OWN CYCLE. A working recogniser
   ends on no-speech every few seconds and onend restarts it, which re-arms
   this watch, so a quiet person on a live microphone never reaches it; only
   an engine that sends nothing at all does. At 9 seconds it fired inside
   that cycle and inside the 18 November silent window ("When I click on
   talk and I haven't said anything... there should be no text on that
   screen"), which tests/talksilence.js holds for nine seconds. */
/* IT COUNTS THE TIME THE MICROPHONE IS OPEN AND HEARS NOTHING AT ALL, 22
   December. One timer from the press warned while the permission prompt was
   up and through her own long line, and each browser restart re-armed it, so
   a muted or wrong microphone never reached it. Time under a prompt, a hold
   or a playing line is not counted, restarts keep the count, and any sound,
   speech or word ends the watch. */
var ST_MIC_HEARD=false, ST_MIC_SILENT_T=0, ST_MIC_SILENT_MS=15000;
function stMicSilentArm(){
 if(ST_MIC_SILENT_T)return;
 var open=0; ST_MIC_HEARD=false;
 ST_MIC_SILENT_T=setInterval(function(){
  if(!ST_LISTEN||ST_MIC_HEARD||ST_HUSH||SRC_VOICE.el||ST_MIC_PERM==='prompt')return;
  if((open+=500)<ST_MIC_SILENT_MS)return;
  ST_MIC_HEARD=true;
  status('Still listening, nothing heard yet. If your browser asked to set up '
  +'speech recognition (a one-time download), finish that first, then press '
  +'Talk again. Typing works now.','fail');},500);}
function stMicSilentDisarm(){ clearInterval(ST_MIC_SILENT_T); ST_MIC_SILENT_T=0; }
/* A RENDER FROM THE RECOGNISER KEEPS THE BOX'S FOCUS. stRender writes the
   whole Journal, so #sttext is a new node after it and the focus and caret
   stay with the old one. Lifted out of ST_REC.onend, where it went in on 3
   November for the end that follows every error, when onresult needed the
   same lines for Type instead (stType). Nothing moves when the box did not
   have the focus. A caret at the end stays at the end: that sentence lands
   after the caret stType put at the end of the entry, so a caret kept where
   it was would have put the person's first typed words in front of the
   words they had just said. */
function stRenderKeep(){
 var a=document.activeElement, kept=a&&a.id==='sttext'?[a.selectionStart,a.selectionEnd,a.selectionEnd===a.value.length]:null;
 stRender();
 var t=kept&&document.getElementById('sttext');
 if(t){ t.focus(); var n=t.value.length;
  try{ if(kept[2])t.setSelectionRange(n,n); else t.setSelectionRange(kept[0],kept[1]); }catch(e){} }}
function stMicGo(){ ST_REC_DONE={};ST_REC_EARLY={};ST_REC_TOOK={};ST_LIVE_IDX=[];clearTimeout(ST_EARLY_T);ST_REC_AUDIO=false;srcRecognitionRequest(ST_REC);try{stOverStart(ST_REC);}catch(e){ST_REC_TIMING=null;throw e;}ST_REC_ON=true;srcTimingMark('listeningReady'); }
/* WHAT THE RECOGNISER MAY HAND IN AS A TURN, see srcNoise and srcEcho in
   engine/evidence.js for the rule and why. The door to help is asked first
   and is never refused. The echo is only asked inside SRC_ECHO_MS of the
   last line, so a word of it said later by a person is theirs. */
var SRC_MIC_CONF=null; /* the browser's own score for the final at the door, or null */
function srcMicDoor(v){
 if(!srcMicHeard(v))return false;
 if(srcSafe(v))return true;
 /* a test SeaQ is walking keeps what is said in it from every other ear (ui/firsttests.js) */
 if(typeof ftvTake==='function'&&ftvTake(String(v||'').trim()))return false;
 catchHear(v);
 /* THE HUB, 22 December (ui/hub.js): a request on its fixed list is answered
    there and is not a turn, so it never reaches the entry or the model */
 return !(!srcUnstops(v)&&typeof hubTry==='function'&&hubTry(String(v||'').trim()));}
/* the door without the hub, which acts on what it is asked: ui/ears.js asks
   this of words it may not file */
function srcMicHeard(v){
 var t=String(v||'').trim();
 if(!t)return false;
 if(srcSafe(t))return true;
 if(srcNoise(t)){if(typeof talkLog==='function')talkLog('gone',{v:t,by:'srcNoise'}); return false;}
 /* "get at" is his answer to "Did you say get at?", and it is also the end of her line */
 if(SRC_DOUBT&&lucDoubtAnswer(t,SRC_DOUBT.d))return true;
 /* the line is held both as written and as the voice said it, 31 December:
    the name is left out of the audio (authVoiceText), so "Hey. What's" heard
    back through the speakers is not a run of words in "Hey, Dana. What's
    going on?" and two words are too few for the loose match */
 var line=SRC_VOICE.said;
 /* the person's own last turn goes in with the line, 20 December: the
    line says it back, and their saying it again is theirs (srcEcho) */
 var me='';
 for(var i=SRC_CHAT.length-1;i>=0;i--)if(SRC_CHAT[i].w==='me'){me=SRC_CHAT[i].t||'';break;}
 /* words that began well after her line ended (the hold, and as much again)
    are his, whatever they repeat, 22 December */
 var late=SRC_VOICE.endAt&&SRC_SPEECH_AT>SRC_VOICE.endAt+SRC_TAIL_MS*2;
 if(line&&!late&&(!SRC_VOICE.endAt||performance.now()-SRC_VOICE.endAt<SRC_ECHO_MS)&&(srcEcho(t,line,me)||srcEcho(t,authVoiceText(line),me))){if(typeof talkLog==='function')talkLog('gone',{v:t,by:'srcEcho'}); return false;}
 return true;}
function stHush(on){
 if(on){ clearTimeout(SRC_VOICE.tail); SRC_VOICE.tail=0;
  /* a line he may talk over leaves the recogniser on (ui/talkover.js); one
     that follows it in the same hold and may not, the safety line, stops it */
  var was=ST_OVER.on, held=ST_HUSH; ST_HUSH=true;
  var over=stOverArm();
  if(held){ if(was&&!over&&ST_REC_ON)stHushStop(); return; }
  if(ST_LIVE&&typeof talkLog==='function')talkLog('gone',{v:ST_LIVE,by:'stHush'});
  ST_HUSH_KEPT=null;
  ST_LIVE=''; clearTimeout(ST_EARLY_T); clearTimeout(ST_HEARD_T);
  /* THE MICROPHONE IS OFF FOR THE LENGTH OF HER LINE AND THE TAIL AFTER IT
     (SRC_TAIL_MS), and until 20 December nothing said so: measured, a
     sentence begun in that window was dropped while the page looked as if it
     listened (CQ analysis T1). The line says why it is quiet, in the status
     channel because the pill's look is the design thread's, and is taken
     down when the hold lifts, only if it is still the line on screen. Not
     under the safety door, which says its one line and nothing beside it. */
  /* 21 December, owner: the text box at the bottom is gone. The hold is still on, the pill's own state is the design thread's, and nothing is written to the status bar for it. */
  /* ours is left on: what is said over the line is told from her voice by its words (ui/ears.js) */
  if(!over&&!(ST_REC instanceof earsShim&&!SRC_VOICE.force&&!stSafe())&&ST_REC&&ST_REC_ON&&(ST_REC_AUDIO||ST_MIC_PERM==='granted'||!ST_REC_TELLS))stHushStop();
  return;}
 if(!ST_HUSH)return;
 /* the line is over; the hold stays on for SRC_TAIL_MS more, see there */
 SRC_VOICE.endAt=performance.now();
 if(SRC_VOICE.tail)return;
 SRC_VOICE.tail=setTimeout(stHushLift,SRC_TAIL_MS);}
/* WORDS THAT COME BACK AS SHE STARTS ARE KEPT, 24 December. A sentence of his the
   browser was still settling when a line began was dropped here. It is held, by
   its place in the browser's list so a word settled twice is held once, and it
   is his next turn when the line is over (stHushLift), through the same door as
   any other, which drops it if it was her own voice. */
var ST_HUSH_KEPT=null;
function stHushKeep(e){
 /* once her line is out, what comes back in the tail is her echo and is dropped as before */
 if(SRC_VOICE.tail)return;
 for(var i=e.resultIndex;i<e.results.length;i++){
  if(ST_REC_DONE[i])continue;
  var ws=String(e.results[i][0].transcript||'').trim().split(/\s+/).filter(Boolean).slice(ST_REC_EARLY[i]||0).join(' ');
  if(e.results[i].isFinal)ST_REC_DONE[i]=1;
  if(ws)(ST_HUSH_KEPT=ST_HUSH_KEPT||{})[i]=ws;}}
function stHushSaid(){
 var k=ST_HUSH_KEPT, v; ST_HUSH_KEPT=null; if(!k||!ST_WANT_LISTEN)return;
 v=Object.keys(k).sort(function(a,b){return a-b;}).map(function(i){return k[i];}).join(' ');
 if(!srcMicDoor(v))return;
 earsWord();
 if(!srcTurnMore(v))srcTurnCommit(v,null); stRenderKeep();}
function stHushStop(){
 ST_OVER.ending=ST_REC;
 try{ if(typeof ST_REC.abort==='function')ST_REC.abort(); else ST_REC.stop(); }catch(e){} }
function stHushLift(){
 SRC_VOICE.tail=0;
 if(!ST_HUSH)return;
 ST_HUSH=false;
 {var he=document.getElementById('status'); if(he&&he.textContent===ST_HUSH_SAY)status('');}
 stHushSaid();
 if(stOverLift())return;
 if(!ST_WANT_LISTEN||!ST_REC||ST_REC_ON)return;
 try{ stMicGo(); stRender(); }
 catch(err){ ST_WANT_LISTEN=false; ST_LISTEN=false; ST_LISTEN_T0=null; stMicSilentDisarm(); stRender();
  /* the button's own word, Chat, see stRender: a status line that names a
     control by another word sends a person looking for a button that is
     not there */
  status('Recording stopped after SeaQ spoke. Press Chat to start it again.','fail'); }}
