
/* ============================================================
   THE GLASS BAR. DK in TASKS.md, revised on DR, DV, DY and ED, and ported
   out of proto/glassbar into the build on EV, because every one of those
   rounds was reported done while being true of the prototype alone. The
   Field he opened still carried the depth row, the renditions switch in the
   centre pane and the readings along the stage's foot, and his words for it
   were "you still have those when I'm on field ... I don't know why you're
   not adding this shit."

   His words for the bar: "it's glass, like Apple glass, it floats over the
   design and it has all of the iconography for the field and it can turn
   everything on and off, and this would be consistent across all the tools,
   saboteurs, complexes, hyper complexes, turn them all on and off." And: "I
   don't want that secondary navigation."

   WHAT IT REPLACES. The four depth words in the sub bar (VIEWS in
   ui/wheel.js), the renditions' ten layer row (FLAYS in ui/rings.js), and
   the Wheel, Frames, Dial switch in the stage's left lane, which is three
   circles at the head of the right rail now.

   WHAT IT DOES NOT TOUCH. compute() and everything under engine/. Every
   saboteur, complex and domain is still read on every frame exactly as
   before. The bar decides what is DRAWN, never what is READ: the layer model
   is layVisible in ui/wheel.js, and the wheel and both renditions ask it.

   PORTED, NOT REBUILT. The prototype reached the wheel by reading drawWheel
   as text, splicing a guard into each layer block and evaluating it back.
   The guards are written into drawWheel itself here, and the prototype's
   own questions panel is not carried, because each of its options is either
   ruled or still his to rule, named in the report.

   Loads after ui/rings.js, whose FLAYS and FVIEWS it draws its marks from,
   and before ui/panels.js, so it reaches for nothing declared later at load.
   getElementById and not $, which is a const in panels.js.
   ============================================================ */

/* ---- the marks. The product's own wherever it already had one ----
   The renditions' row for eight of them and the rail's stack tabs for the
   four chain tiers. One concept, one mark, on every surface. */
function fbFlay(k){var f=FLAYS.filter(function(x){return x.k===k;})[0];return f?f.d:'';}
/* ADDRESSES GETS A NEW MARK, the one change to the product's own icons. Its
   renditions' mark, a hub with eight ticks, sat beside the wheel's hub with
   eight spokes and the laws' hub with seven, so three of the first nine
   icons in one row read as the same sun. The shell as the Field draws it is
   a ring cut into short segments, so that is the mark: twelve of them,
   against the domains' five long ones. */
const FB_IC_ADDR=frSegRing(12,8.2,13)+frCirc(12,12,1.6);
const FB_IC={zin:'M10.5 4.5a6 6 0 110 12 6 6 0 010-12M15 15l5 5M10.5 8v5M8 10.5h5',
 zout:'M10.5 4.5a6 6 0 110 12 6 6 0 010-12M15 15l5 5M8 10.5h5',
 zfit:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M9.5 12a2.5 2.5 0 105 0 2.5 2.5 0 00-5 0',
 layers:'M12 3.6l8.4 4.2-8.4 4.2-8.4-4.2zM3.6 12l8.4 4.2 8.4-4.2M3.6 16.2l8.4 4.2 8.4-4.2',
 depth:'M4 19.5h4.4v-4M8.4 15.5h4.2v-4M12.6 11.5h4.2v-4M16.8 7.5H21',
 /* THE BAR'S OWN FOLD MARK, and no longer the left column's. It was #lfold's
    panel drawn to the digit, on the reading that closing a thing into its
    corner is one concept. With the column shut on arrival and this control
    at the head of the row, GO in TASKS.md, the two identical marks stood 75
    pixels apart doing two different things, which is two concepts wearing
    one mark. So this one draws what it folds, the bar: a capsule, the
    column's square turned on its side, with the chevron that folds it. The
    chevron keeps lf-ch, so the sheet still turns it the way lfold's turns. */
 shut:'<rect x="2.6" y="6.6" width="18.8" height="10.8" rx="5.4"/>'
  +'<path class="lf-ch" d="M13.4 9.3L10.7 12l2.7 2.7"/>'};
/* THE FOUR DEPTHS' MARKS, moved here from ui/panels.js with the depth row
   that drew them. They are the depth menu's marks now. */
const VICON=[
 '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.6"/>',
 '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 5.2v2.6M7.2 15.4l2.2-1.3M16.8 15.4l-2.2-1.3"/>',
 '<circle cx="12" cy="12" r="9.4"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2.4"/>',
 '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6.4"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22"/>'];

/* ---- the layers, one word each, in the order the rings sit ----
   The keys are LAYADD's in ui/wheel.js, which is the model; this is only
   what each one is called and drawn as.

   TWO NAMES CHANGED, AND ONLY THE NAMES. GO in TASKS.md, both his and both
   settled in his own message. Seats: "These are assemblage points ... We
   don't want to use the word seats." Gates: "Gates doesn't say anything to
   me. That's technically what the Buddhists refer to as right action versus
   wrong action." The keys stay seats and gates, because a key is identity
   and is compared and stored; renaming it would be a migration for a word.

   What the bar says about each follows the name, so the bar never calls one
   thing two things. The rest of the product still says seat in about a
   hundred and twenty places, and whether that sweep goes product wide is his
   call, asked in the round's report rather than done here by default.
   Masks is not a switch here: he ruled the masks off every sub menu and
   onto the Body's figure, CH in TASKS.md, so the bar carries no Masks
   switch and bmDrawMasks in ui/map.js draws them.

   THE INNERMOST RING IS SUPER COMPLEXES, 23 October. It was Character, and
   he ruled that the rung where two hyper complexes join is the super
   complex and that Character is the whole of it, at the very top
   (DECISIONS.md, "The full stack, nerve to Character"). The Character page
   draws that whole, so it keeps the word and this switch gave it up. The
   key stays character: it is identity, compared by the gates, by lockFor
   and by the stylesheet's off-character rule, and never shown or stored,
   so renaming it would move nothing a person sees.

   LAWS AND ACTION ARE NAMED NOW, 22 October: one scheme for the three sets
   of laws, so Laws is the Laws of Moral Integrity and Action is the Laws of
   Action. Moral stays in the name on purpose, his 15 October correction in
   .claude/agents/emmy.md. The count in the tooltip is read off SI. */
const FB_LAYERS=[
 {k:'addresses',g:'carry',nm:'Addresses',ic:FB_IC_ADDR,
  tip:'Your 108 addresses, plus 4 field anchors above and below the body. Each mark is the charge held at one place.'},
 /* SEATS, SHADOW AND STORIES ARE OFF THE BAR, 3 November, his own red marks
    on the Field screenshot: three of the glass bar's own circles individually
    X'd, not the bar itself. Matched to his marks by percent, not by guess:
    the Assemblage points circle read 37%, the same figure the reading panel's
    own "Heaviest: Sacral 37%" prints; Decoherence read 27%, at the Root's
    colour, DQ's own seat; Stories read a dash, the same as a carry with
    nothing traced. All three stay real underneath: 'seats' is still in
    LAYADD (ui/wheel.js), still drawn at Patterns and deeper, still reached
    from the depth ladder and the four presets; 'shadow' still tints the
    wash and DQ is still read on the rail, in Summary, Character, Analytics
    and the drills; 'stories' still draws once a depth reaches it. Only this
    bar's own single-layer switch for each of the three is gone, because
    that circle is what he marked. */
 {k:'laws',g:'carry',nm:'Laws of Moral Integrity',ic:fbFlay('laws'),
  tip:'The '+SI.length+' Laws of Moral Integrity, each set at its assemblage point. Their sum is the number at the centre.'},
 {k:'gates',g:'carry',nm:'Laws of Action',ic:fbFlay('gates'),
  tip:'The Laws of Action round the core, each move of right action set across from the wrong action it stands against.'},
 /* FETTER, THE ONE TIER MISSING FROM THIS BAR, added 2 November. It
    classifies addresses (CHILD, 'carry' above), but engine/trace.js is
    explicit that a saboteur IS "a configuration of fetters at specific
    intensities" (engine/data/canon.js, sabFetters): it is the floor the
    'run' group above it actually runs on, not a second thing you carry. So
    it joins 'run', first, ahead of the saboteurs it is the floor under,
    matching where ui/wheel.js now puts it in LAYADD. Child emotions is the
    name the stack rail (railStack, ui/ui.js) and the drill (runFetterDrill,
    ui/drills.js) already use for this tier; the bar says the same word, one
    concept one mark, one concept one name. */
 {k:'fetters',g:'run',nm:'Child emotions',ic:CHAINGLYPH.fet,
  tip:'The nine child emotions. Each saboteur is a configuration of these at a given intensity: the floor the chain above it runs on.'},
 {k:'saboteurs',g:'run',nm:'Saboteurs',ic:CHAINGLYPH.sab,
  tip:'A saboteur is a named habit that runs on the charge held at several addresses at once.'},
 {k:'complexes',g:'run',nm:'Complexes',ic:CHAINGLYPH.cx,
  tip:'Where saboteurs join. Each complex is built from the saboteurs outside it.'},
 {k:'hyper',g:'run',nm:'Hyper complexes',ic:CHAINGLYPH.hy,
  tip:'Where complexes join, one ring further in.'},
 {k:'character',g:'run',nm:'Super complexes',ic:CHAINGLYPH.sup,
  tip:'Where two hyper complexes join, the innermost ring.'},
 {k:'archetypes',g:'run',nm:'Archetypes',ic:fbFlay('archetypes'),
  tip:'The twelve archetypes, each set at the assemblage point it runs through.'},
 {k:'domains',g:'before',nm:'Domains',ic:fbFlay('domains'),
  tip:'The nineteen blueprint domains: what you were born with, before any of it.'},
 /* MASKS, ON THE LAYER ROW ONLY, 21 December: FB_OFFBAR keeps it off the
    glass bar, so the bar's circles are the ones he has already ruled on.
    The word, the mark and the words of meaning are the Body's own
    (BMOVL.masks, ui/map.js) and this row's, so one concept keeps one mark. */
 {k:'masks',g:'before',nm:'Masks',ic:'M4 7.5h16v4.5a8 8 0 01-16 0zM8.2 11.4h2.6M13.2 11.4h2.6',
  tip:'A mask is a way of showing up that you grow into, such as Child or Teen. Each arc is one mask at its weight.'}];
var FB_BYK={}; FB_LAYERS.forEach(function(l){FB_BYK[l.k]=l;});
/* three clusters, kept apart by space alone. The names are for the folded
   panel and for a screen reader; the full row shows no words. */
const FB_GROUPS=[{k:'carry',nm:'What you carry'},{k:'run',nm:'What runs on it'},{k:'before',nm:'What was there before'}];

/* ON A PHONE THE FIRST TAP WOULD EXPLAIN AND THE SECOND WOULD ACT. That is the
   product's tooltip rule for every data-tip carrier on a coarse pointer, and
   it is right for a row that navigates. It is wrong for a toggle: the press is
   cheap, it undoes itself, and what it does is visible at once. So on a phone
   the bar carries no tooltip, every circle in the folded panel wears its
   name, and the panel's own line says what the last press did. */
var FB_COARSE=false;try{FB_COARSE=matchMedia('(pointer: coarse)').matches;}catch(e){}
function fbTip(b,t){if(FB_COARSE)b.removeAttribute('data-tip');else b.setAttribute('data-tip',t);}
function fbSvg(ic){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+glyphPath(ic)+'</svg>';}

/* ============================================================
   ONE OBJECT: a circle, the mark inside it, a ring round the rim carrying a
   real number off this person's reading, and that number in a small pill
   riding the lower right. Ruled on DR: "I'm not a fan of the pills as much
   as I used to be, they take up a lot of real estate. I want ... a circle and
   the icon inside of it, and the percent complete ring around it are the
   primary features, and then there's a pill to the lower right hand side with
   the percent or whatever the value is."
   ============================================================ */
function fbOrb(o){
 var b=document.createElement('button'); b.type='button'; b.className='fb-b';
 if(o.k)b.setAttribute('data-fb',o.k);
 b.setAttribute('aria-label',o.nm);
 if(!FB_COARSE)b.setAttribute('data-tip-t',o.nm); fbTip(b,o.tip||'');
 b.innerHTML='<span class="fb-orb"><svg class="fb-arc" viewBox="0 0 40 40" aria-hidden="true">'
  +'<circle class="trk" cx="20" cy="20" r="18"/>'
  +'<circle class="val" cx="20" cy="20" r="18" pathLength="100" stroke-dasharray="0 100"/></svg>'
  +'<span class="fb-gl">'+fbSvg(o.ic)+'</span>'
  +(o.val?'<span class="fb-v"></span>':'')+'</span>'
  +(o.label?'<span class="fb-nm">'+esc(o.nm)+'</span>':'');
 return b;}

/* ---- what each ring carries. Real numbers, read off compute() ----
   Where the product already prints a number for the thing, the ring prints
   the same number, so one concept keeps one figure across the Field: SQ, CQ
   and DQ are the readings' own, and the four chain tiers carry the rail's
   own running counts. Where the product had no number, Domains, Stories and
   Gates, the one chosen is said in the tooltip, and what to call each is
   still his question, DV in TASKS.md. */
/* A READING IS NOT A SCORE, his standing ruling: three of these said "of 10",
   which makes a weight a mark out of ten. They say "at a weight of" now, the
   pattern ui/summary.js already ships. GO, found on the Assemblage Points
   line while it was being renamed. */
var FB_VALS={};
function fbReach(list,carry){
 if(!carry.length)return 0;
 var s={}; list.forEach(function(o){leaves(o).forEach(function(x){s[x.i]=1;});});
 return carry.filter(function(n){return s[n.i];}).length/carry.length*100;}
function fbValues(r){
 var V={}, dash='–', carry=W.filter(function(n){return n.sq>=4;});
 /* EVERY PILL PRINTS ITS RING, 17 October, percent phase 2. Each figure on
    this bar goes through the registry (engine/pct.js): the ring fills
    pct(kind, value) and the pill prints fmtPct(kind, value), so the arc and
    the number are one reading. Before this the two weights filled SQm*10 and
    printed round(SQm), so a segment depth of 4.4 drew 44 and read 4, the
    disagreement the inventory names (PERCENT-INVENTORY-2026-10-16.md,
    ui/fieldbar.js:188 and :191). CQ and DQ printed bare under round PQ; the 16
    October ruling supersedes it for both, his words: "Instead of 0.0, site
    wide, we need to convert those numbers into percent." Nought is the dash,
    so a pill never prints 0% beside a tooltip that says nothing carries. */
 var P=function(k,x){return {p:pct(k,x)||0,v:fmtPct(k,x)};};
 /* V.seats, V.shadow and V.stories went with their circles, 3 November:
    computing a reading nothing on the bar prints any more is the exact
    thing rule 2 warns against, defined with no caller left to read it.
    dk (the heaviest assemblage point) and the atom-index trace share stay
    gone with them; r.darkV and atomIndex() are still read wherever the
    product shows them for real, Summary, Character, Analytics, the rail. */
 var sqm=P('weight',r.SQm), cq=P('cq',r.CQ);
 V.addresses={p:sqm.p,v:sqm.v,c:seatCol(r.darkB),
  m:sqm.v!==dash?'Ring and number: segment depth, SQ, at '+sqm.v+'. How deep the held charge sits.'
   :'Ring and number: segment depth, SQ. Nothing is carrying yet.'};
 V.laws={p:cq.p,v:cq.v,c:seatCol('Crown'),
  m:'Ring and number: CQ, the Laws of Moral Integrity added up.'};
 var G=verpRead(), hi=G.filter(function(g){return g.side==='higher';}).reduce(function(a,g){return a+g.pct;},0),
  anyG=G.some(function(g){return g.pct>0;});
 V.gates={p:anyG?pct('gate',hi):0,v:anyG?fmtPct('gate',hi):dash,c:seatCol('Heart'),
  m:anyG?'Ring and number: right action, its share of every Law of Action read in your stories.'
   :'Nothing read yet, so none of your stories has run through the Laws of Action.'};
 /* THE FETTER RING READS THE MEAN HELD ACROSS THE NINE, the same real
    S.charge the stack rail's own 'Child emotions' tab already prints
    (railStack, ui/ui.js) and runFetterDrill already drills into. Its colour
    is the heaviest one's own seat, the same pattern addresses above already
    takes off r.darkB: the ring paints the axis actually pulling hardest. */
 var fetHi=CHILD.reduce(function(a,c){return (S.charge[c.nm]||0)>(S.charge[a.nm]||0)?c:a;},CHILD[0]);
 var fetMean=CHILD.reduce(function(a,c){return a+(S.charge[c.nm]||0);},0)/CHILD.length;
 var fm=P('charge',fetMean);
 V.fetters={p:fm.p,v:fm.v,c:seatCol(fetHi.seat),
  m:fm.v!==dash?'Ring and number: the mean charge held across the nine child emotions, heaviest at '+fetHi.nm+'.'
   :'Ring and number: the mean charge held across the nine child emotions. Nothing is held yet.'};
 [['saboteurs',r.sabs,(r.sabs[0]&&patSeat(r.sabs[0]))||r.darkB],
  ['complexes',r.cxs,'Solar'],['hyper',r.hys,'Sacral'],['character',r.sups,'Root']].forEach(function(t){
  var p=fbReach(t[1],carry);
  V[t[0]]={p:p,v:String(t[1].length),c:seatCol(t[2]),
   m:'Number: how many are running, as the rail counts them.'
    +(carry.length?' Ring: the share of your carrying addresses they are built on, '+fmtPct('portion',p/100)+'.':'')};});
 /* THE FIRST ARCHETYPE, HOW FULLY IT IS EXPRESSED. Ruled 16 October, his
    words: "the archetypes themselves should be 100%. The limiting beliefs are
    going to drag it down." The orb printed the first archetype's share of all
    twelve, the soul map's lean, which no story or release ever moved. affinity
    still names which archetype is first; the figure is archExpr
    (engine/archexpr.js), ring and number both. */
 var aff=(r.aff||[]).map(function(v,i){return {i:i,v:v};}).sort(function(a,b){return b.v-a.v;});
 var top=aff[0]||{i:0,v:0}, A=ARCH[top.i]||{}, ax=archExpr(top.i);
 V.archetypes={p:pct('archetype',ax)||0,v:fmtPct('archetype',ax),c:seatCol(A.b||'Heart'),
  m:'Ring and number: '+(A.nm||'the first archetype')+', the first archetype, and how fully it is expressed. Charge held at its point pulls it down; a release lifts it.'};
 /* the root's colour off the one ladder every other surface reads, rootPlain,
    and not ROOTCOL, which is the Dark values on every lighting */
 var dm=DOMAIN.reduce(function(a,v){return a+v;},0)/DOMAIN.length*100, d0=DOMAINS[S.doms[0]];
 V.domains={p:pct('domain',dm/100)||0,v:fmtPct('domain',dm/100),c:(d0&&rootPlain(d0.r))||'var(--gold)',
  m:'Ring and number: how far across the nineteen domains your blueprint reaches.'};
 /* NOTHING READ, NOTHING PRINTED. The rail's own rule: the ring draws empty
    and the pill carries a dash, because a figure beside "not read yet" is
    the contradiction the words exist to prevent. */
 if(r.unread)Object.keys(V).forEach(function(k){V[k]={p:0,v:dash,c:V[k].c,m:'Nothing read yet.'};});
 Object.keys(V).forEach(function(k){V[k].p=Math.max(0,Math.min(100,+V[k].p||0));});
 return V;}

/* ---- the hosts, which are in the markup so the bar cannot vanish with a
   failed script, and the pieces built into them once ---- */
var FB=null, FB_PANEL=null, FB_MENU=null, FB_FOLD=null, FB_SAY=null, FB_ZOOM=null, FB_VIEW=null, FB_TOG=null;
/* TWO CIRCLES CAME OFF THE BAR, SV18, 5 November. His words on the live Field,
   over a screenshot with Assemblage points (54%) circled and Stories (12%)
   crossed out: "There's a couple icons I want to remove." The switch comes
   off the bar and off the folded panel, which is the same three clusters;
   the layer does not. Both stay as the depth presets set them, every one on
   from Blueprint, so the seven seats and the story threads still draw, and
   the Depth menu still turns them off and on with the rest of a preset. The
   key, the tooltip and FB_BYK all stay, so a press anywhere else that names
   the layer still has its words. Whether he also wants the two drawn off
   the picture is not in his words, and is asked on the round's report. */
const FB_OFFBAR={seats:1,stories:1,masks:1};
function fbCluster(g,label){
 var c=document.createElement('div'); c.className='fb-grp';
 c.setAttribute('role','group'); c.setAttribute('aria-label',g.nm);
 FB_LAYERS.filter(function(l){return l.g===g.k&&!FB_OFFBAR[l.k];}).forEach(function(l){
  var b=fbOrb({k:l.k,nm:l.nm,ic:l.ic,tip:l.tip,label:label,val:true});
  b.addEventListener('click',function(){fbToggle(l.k);});
  c.appendChild(b);});
 return c;}
/* A PINNED THING WHOSE LAYER HAS GONE OFF IS LET GO, or the rest of the web
   would stay dimmed around something no longer drawn */
const FB_PINK={node:'addresses',seat:'seats',law:'laws',gate:'gates',atom:'stories',fet:'fetters',
 sab:'saboteurs',cx:'complexes',hy:'hyper',sup:'character',arch:'archetypes',dom:'domains',mk:'masks'};
function fbUnpin(){var p=S.pin;if(!p)return;
 var k=FB_PINK[p.kind]||(p.sq!==undefined&&p.b?'addresses':null);
 if(k&&!layerOn(k))S.pin=null;}
/* a press is a person's change, so it moves: layGesture in ui/wheel.js */
function fbToggle(k){layGesture(); layToggle(k); fbUnpin(); fbSay(k); render();}
function fbSay(k){if(!FB_SAY)return;var l=FB_BYK[k],v=FB_VALS[k],on=layerOn(k);
 var wait=on&&k==='stories'&&FVIEW==='wheel'&&atomA()<=0;
 FB_SAY.innerHTML='<b>'+esc(l.nm)+(on?' on.':' off.')+'</b> '+esc(l.tip)
  +(wait?' They draw once you scroll in on the ring.':'')+(v?' '+esc(v.m):'');}

(function(){
 FB=document.getElementById('fbar'); if(!FB)return;
 /* the layers, three clusters, the full row */
 var full=document.createElement('div'); full.className='fb-full';
 FB_GROUPS.forEach(function(g){full.appendChild(fbCluster(g,false));});
 FB.appendChild(full);
 /* the folded form: one circle that opens the same three clusters as a panel.
    The full row folds when it does not fit rather than scrolling sideways
    with its end cut off, which was the depth row's defect at 390: Blueprint
    sat past the edge with nothing saying it was there. */
 var fold=document.createElement('div'); fold.className='fb-grp fb-foldp';
 FB_FOLD=fbOrb({k:'fold',nm:'Layers',ic:FB_IC.layers,tip:'Every layer on the Field, each one on or off.'});
 FB_FOLD.setAttribute('aria-expanded','false'); FB_FOLD.setAttribute('aria-controls','fbpanel');
 FB_FOLD.addEventListener('click',function(e){e.stopPropagation();fbOpenPanel(FB_PANEL.hidden);});
 fold.appendChild(FB_FOLD); FB.appendChild(fold);
 /* the ladder, as four presets behind one circle */
 var dp=document.createElement('div'); dp.className='fb-grp';
 var db=fbOrb({k:'depth',nm:'Depth',ic:FB_IC.depth,
  tip:'Four starting sets, each one the last plus a layer: Charge, Patterns, Chains, Blueprint.'});
 db.setAttribute('aria-haspopup','menu'); db.setAttribute('aria-expanded','false');
 db.addEventListener('click',function(e){e.stopPropagation();fbOpenMenu(FB_MENU.hidden);});
 dp.appendChild(db); FB.appendChild(dp);
 /* THE BAR CLOSES. GB in TASKS.md, his words: "with our overlay nav, I want
    a button so I can minimize it and open it up, the tools menu, upper left
    hand side." The left column's fold, colFold in ui/ui.js, is the pattern:
    one control that is the only thing left when it is shut, the same mark,
    the same two words, and the state kept in the store as a convenience.

    IT SITS UNDER THE BAR AND NOT AT THE HEAD OF IT, because the head of it
    has no room. At 1600 the stage is 920 across, the switch in the upper
    right takes 158 of it with its gap, and the full row is 712 against 734
    available, measured: 22 pixels spare, and a circle at the tap floor with
    the bar's gap is 56. At the head of the row it folded the bar at 1600,
    which is the one thing EZ moved zoom out of the bar to prevent. So it
    takes the free corner under the first circle while the bar is open, the
    way lfold takes the corner a section header leaves free, and shut it is
    the bar's first and only circle, where the tools were.

    AND NOW IT IS THE HEAD OF THE ROW, open or shut, GO in TASKS.md: "the
    first left, upper left icon. Expand, close." First in the markup as well
    as on the screen, so the arrow keys and a screen reader meet it where the
    eye does. The room is the left column's, which starts shut now; the
    measurements are in the sheet beside .fb-tog. */
 FB_TOG=fbOrb({nm:'Close the tools',ic:FB_IC.shut,
  tip:'Folds the bar into this one circle. Every layer stays as it was set.'});
 FB_TOG.classList.add('fb-tog'); FB_TOG.setAttribute('aria-controls','fbar');
 FB_TOG.setAttribute('aria-expanded','true');
 FB.insertBefore(FB_TOG,FB.firstChild);
 /* ZOOM, ON EVERY PICTURE. His words, for Frames: "I want to be able to zoom
    in and out, and then hit the F key and have it reframe." The wheel already
    zoomed by scroll and reframed on F with no control you could see; the
    same three sit at the end of the bar for all three pictures, and the
    reframe circle's ring and pill carry how far in you are. */
 /* AND THEY LEFT THE BAR FOR #fzoom, EZ in TASKS.md, so that the bar and the
    Wheel, Frames and Dial overlay can both hold the top of the stage without
    the bar folding at 1600. Same three circles, same glass, same keys; only
    the host moved, and #fzoom carries the group's role and name itself. */
 FB_ZOOM=document.getElementById('fzoom');
 var end=document.createElement('div'); end.className='fb-grp';
 /* ZOOM IN AND ZOOM OUT CAME OFF, SV18, 5 November. His words, with both
    struck through in red and the third left alone: "Turn off the zoom in,
    zoom out. Just keep frame." The third is Reframe, the one this file
    names for his own "hit the F key and have it reframe", so frame is this
    circle and not the Frames picture, whose switch he struck the same day.
    Only the two circles go. Scroll and pinch still zoom, which is what makes
    Reframe worth keeping: it is the way back, and its pill still says how
    far in you are. The two entries are kept, commented, so putting them
    back is two lines. */
 [/* ['zout','Zoom out',FB_IC.zout,'Move out. Or press minus.',function(){fieldZoomBy(1/1.25);}],
     ['zin','Zoom in',FB_IC.zin,'Move in. Or press plus. Scrolling on the picture does the same, and a drag moves it.',function(){fieldZoomBy(1.25);}], */
  ['zfit','Reframe',FB_IC.zfit,'Back to the whole picture. Scrolling on the picture moves in, and a drag moves it. Or press F.',function(){fieldReframe();}]].forEach(function(z){
  var b=fbOrb({k:z[0],nm:z[1],ic:z[2],tip:z[3],val:z[0]==='zfit'});
  b.addEventListener('click',function(e){e.stopPropagation();z[4]();});
  end.appendChild(b);});
 (FB_ZOOM||FB).appendChild(end);
 /* arrow keys walk the bar, the way a toolbar should */
 FB.addEventListener('keydown',function(e){
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  var all=[].slice.call(FB.querySelectorAll('.fb-b')).filter(function(b){return b.offsetParent;});
  var i=all.indexOf(document.activeElement); if(i<0)return;
  all[(i+(e.key==='ArrowRight'?1:all.length-1))%all.length].focus(); e.preventDefault();});

 FB_PANEL=document.getElementById('fbpanel');
 if(FB_PANEL){
  FB_GROUPS.forEach(function(g){
   var h=document.createElement('div'); h.className='fb-ph'; h.textContent=g.nm; FB_PANEL.appendChild(h);
   FB_PANEL.appendChild(fbCluster(g,true));});
  FB_SAY=document.createElement('p'); FB_SAY.className='fb-say'; FB_SAY.setAttribute('role','status');
  FB_SAY.setAttribute('aria-live','polite');
  FB_SAY.textContent='Each one on or off. What is off is still read, only not drawn.';
  FB_PANEL.appendChild(FB_SAY);
  var done=document.createElement('button'); done.type='button'; done.className='fb-done'; done.textContent='Done';
  done.addEventListener('click',function(){fbOpenPanel(false);});
  FB_PANEL.appendChild(done);
  FB_PANEL.addEventListener('click',function(e){e.stopPropagation();});}

 FB_MENU=document.getElementById('fbmenu');
 if(FB_MENU)VIEWS.forEach(function(v,i){
  var m=document.createElement('button'); m.type='button'; m.className='fb-mi'; m.setAttribute('role','menuitemradio');
  m.setAttribute('data-preset',i);
  m.innerHTML='<span class="fb-ic">'+fbSvg(VICON[i])+'</span><span class="fb-mt"><b>'+esc(v.nm)+'</b><span>'+esc(v.tip)+'</span></span>';
  m.addEventListener('click',function(e){e.stopPropagation();layGesture();layPick(i);S.pin=null;fbOpenMenu(false);render();});
  FB_MENU.appendChild(m);});

 /* WHEEL, FRAMES, DIAL, icon only. Ruled in two steps, DR then DY: "it's
    taking up too much real estate being on the centre pane ... I don't need
    the text, just make it the icon," and then "move that to the secondary
    nav on the right hand side." It stood in the right rail on that reading,
    and EZ is him looking straight at it there and asking where it was, "On
    my right hand side overlay ... opposite of the overlay items that you
    have on the upper left." So it is the overlay in the stage's upper right
    now, the glass bar's mirror. A rendition has no reading, so it carries no
    pill, and its ring is whole when it is the one up. fviewPaint in
    ui/rings.js marks which. */
 var sw=FB_VIEW=document.getElementById('fview');
 if(sw)FVIEWS.forEach(function(f){
  var b=fbOrb({nm:f.nm,ic:f.ic,tip:f.tip});
  b.setAttribute('data-fview',f.k); b.setAttribute('aria-pressed',f.k===FVIEW);
  b.addEventListener('click',function(){fviewSet(f.k);});
  sw.appendChild(b);});

 document.addEventListener('click',function(){fbOpenPanel(false);fbOpenMenu(false);});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){fbOpenPanel(false);fbOpenMenu(false);}});
 addEventListener('scroll',function(){if(FB_MENU&&!FB_MENU.hidden)fbOpenMenu(false);
  if(FB_PANEL&&!FB_PANEL.hidden&&!FB_PANEL.classList.contains('sheet'))fbOpenPanel(false);},true);
 addEventListener('resize',function(){FB_FIT=-1;fbFit();fbOpenPanel(false);fbOpenMenu(false);});})();

/* ---- THE OVERLAYS ARRIVE WITH THE WHEEL. EZ in TASKS.md: "I want to be able
   to see the animations on these." The circles on the stage were simply
   there when the Field opened, while the wheel under them assembled seat by
   seat. Each one now rises into place and its ring draws round to its value,
   left to right along the bar, then the switch, then zoom, on the stage's own
   step, and all of it inside the wheel's ENTER_TOTAL.

   Once a session, on enterStart's ruling: "as a one time event." The class
   comes off when the last one lands, because a keyframe restarts whenever
   its element comes back from display:none, and leaving it on would replay
   the whole entrance on every return to the Field. Reduced motion never adds
   it; the sheet's own reduced motion rule would stop it anyway. ---- */
var FB_ENTERED=false;
const FB_ENTER_STEP=34;
function fbEnter(){
 if(FB_ENTERED||REDUCED)return; FB_ENTERED=true;
 var hosts=[FB,FB_VIEW,FB_ZOOM].filter(function(h){return h&&h.offsetParent;}), n=0;
 hosts.forEach(function(h){
  [].slice.call(h.querySelectorAll('.fb-b')).filter(function(b){return b.offsetParent;})
   .forEach(function(b){b.style.setProperty('--i',n++);});
  /* held at their first frame while the boot sheet is up, component.js */
  h.classList.add('fb-enter'); h.classList.toggle('fb-hold',!isBooted());});
 afterBoot(function(){
  hosts.forEach(function(h){h.classList.remove('fb-hold');});
  setTimeout(function(){hosts.forEach(function(h){h.classList.remove('fb-enter');});},
   n*FB_ENTER_STEP+ENTER_SPAN+120);});}

/* ---- THE LAYER ROW, the left column's, 18 December. Rule 118, his words:
   "We need our buttons that turn on fetters, saboteurs, complexes,
   hypercomplexes... or supercomplexes, and masks. I want to see those
   buttons on the left side." Rule 119 puts them under Energetics as one row,
   and rule 141 makes them black and white, inverting when pressed.

   ONE CONCEPT, ONE NAME, ONE MARK: each is the bar's own layer, FB_BYK, with
   its own word, mark and words of meaning, and a press is fbToggle, the
   bar's own, so the row and the bar can never disagree about what is on.
   Pressed means the layer is drawn. A rung the plan cannot see is locked
   exactly as the bar's circle is (ui/lock.js).

   MASKS WAS HELD INERT UNDER RULE 131 AND IS LIVE NOW, 21 December. His
   words then: "keep the mask button there for now", because no Masks layer
   existed on the Field. He reads an inert last button as a bug: "no masks
   drawn on the field, nothing in the Insight panel". The wheel draws the
   masks ring again (ui/wheel.js, lay('masks')), so it is a layer like the
   other five and a press is fbToggle. data-lb and not data-fb, because
   every gate that reaches for the bar's circles by [data-fb] must still
   find the bar's. ---- */
const LB_KEYS=['fetters','saboteurs','complexes','hyper','character','masks'];
var LB_ROW=null;
function lbButton(k,l){
 var b=document.createElement('button'); b.type='button'; b.className='lb';
 b.setAttribute('data-lb',k); b.setAttribute('aria-label',l.nm);
 b.setAttribute('data-tip-t',l.nm); b.setAttribute('data-tip',l.tip);
 /* the comp's own traced mark (RAIL_ART lb_*): filled when the layer is on, the same outline in a hairline when
    it is off, the two crossfaded as the approved Field's layer row does (rule 284) */
 b.innerHTML=RAIL_ART['lb_'+k]?lbArt(k):fbSvg(l.ic); return b;}
function lbArt(k){
 var a=RAIL_ART['lb_'+k];
 return '<svg class="lg on" viewBox="0 0 24 24" aria-hidden="true">'+railArt('lb_'+k)+'</svg>'
  +'<svg class="lg off" viewBox="0 0 24 24" aria-hidden="true">'+a.map(function(l){
   return '<path d="'+l[0]+'" fill="none" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/>';}).join('')+'</svg>';}
(function(){
 var en=document.querySelector('#lpanel > .lsec[data-sec="energetics"]'); if(!en)return;
 LB_ROW=document.createElement('div'); LB_ROW.className='lb-row'; LB_ROW.id='lbrow';
 LB_ROW.setAttribute('role','group'); LB_ROW.setAttribute('aria-label','Field layers');
 LB_KEYS.forEach(function(k){var l=FB_BYK[k]; if(!l)return;
  var b=lbButton(k,l); b.setAttribute('aria-pressed','true');
  b.addEventListener('click',function(){fbToggle(k);});
  LB_ROW.appendChild(b);});
 en.parentNode.insertBefore(LB_ROW,en.nextSibling);})();
function lbPaint(on){
 if(!LB_ROW)return;
 LB_ROW.querySelectorAll('[data-lb]').forEach(function(b){
  var k=b.getAttribute('data-lb');
  b.setAttribute('aria-pressed',String(!!on[k]));
  var lg=lockFor(k); if(lg)lockApply(b,lg,{corner:true}); else lockClear(b);});}

/* ---- the floats, anchored under their circle inside the stage's width ---- */
function fbPhone(){return innerWidth<=720;}
function fbPlace(el,anchor){
 var st=document.getElementById('stage').getBoundingClientRect(), a=anchor.getBoundingClientRect();
 el.style.top=(a.bottom+10)+'px'; el.style.left='0px'; el.style.maxWidth=(st.width-24)+'px';
 var w=el.offsetWidth, left=Math.max(st.left+12,Math.min(a.left,st.right-w-12));
 el.style.left=left+'px';}
/* ON A PHONE THE PANEL IS A SHEET ALONG THE FOOT, AND THE PICTURE IS BROUGHT UP
   ABOVE IT. Dropped under its circle it covered the whole ring at 390, so a
   press changed a picture nobody could see, which is a dead control with
   extra steps. */
function fbRingUp(){var pic=document.getElementById(FVIEW==='wheel'?'cv':'frend');if(!pic)return;
 var r=pic.getBoundingClientRect(), room=innerHeight-FB_PANEL.offsetHeight-16;
 if(r.top>=8&&r.bottom<=room)return;
 var by=r.top-Math.max(8,(room-r.height)/2);
 var sc=document.scrollingElement, b=document.body;
 if(b.scrollHeight>b.clientHeight+2&&/(auto|scroll)/.test(getComputedStyle(b).overflowY))b.scrollBy(0,by);
 else sc.scrollBy(0,by);}
function fbOpenPanel(on){if(!FB_PANEL||!FB_FOLD)return;
 if(on)fbOpenMenu(false);
 FB_PANEL.hidden=!on; FB_PANEL.classList.toggle('sheet',on&&fbPhone());
 FB_FOLD.setAttribute('aria-expanded',String(on));
 if(on){if(fbPhone()){FB_PANEL.style.top='';FB_PANEL.style.left='';FB_PANEL.style.maxWidth='';fbRingUp();}
  else fbPlace(FB_PANEL,FB_FOLD);}}
function fbOpenMenu(on){if(!FB_MENU||!FB)return;
 if(on)fbOpenPanel(false);
 FB_MENU.hidden=!on;
 var db=FB.querySelector('[data-fb=depth]'); if(!db)return;
 db.setAttribute('aria-expanded',String(on));
 if(on)fbPlace(FB_MENU,db);}

/* ---- the bar shut and open, colFold's shape in ui/ui.js. A store that
   cannot be read opens the bar, which is the state nobody has to find their
   way back from. Called at boot as a step, because the store is bound in
   ui/ui.js, which loads after this file. ---- */
function fbShutPaint(shut){
 if(!FB||!FB_TOG)return;
 FB.classList.toggle('shut',shut);
 var say=shut?'Open the tools':'Close the tools';
 FB_TOG.setAttribute('aria-expanded',shut?'false':'true');
 FB_TOG.setAttribute('aria-label',say);
 if(!FB_COARSE)FB_TOG.setAttribute('data-tip-t',say);
 fbTip(FB_TOG,shut?'Opens the bar again, every layer as you left it.'
  :'Folds the bar into this one circle. Every layer stays as it was set.');}
/* IT STARTS SHUT, EVERY TIME, SV18, 5 November. His words on the live Field:
   "I want that top middle, the top menu in the center field left to start
   closed," and before them, "I've asked multiple times for this screen to be
   changed." The bar opened unless the store said shut, so it opened for
   everybody who had never pressed it, and a store holding open from one
   press on another day would have reopened it for him over this change. So
   the store is not read and not written: the bar opens shut on every visit,
   and a press holds for as long as the page is open. The key is left in the
   store where a browser already has it, unread. */
function fbShutWire(){
 if(!FB||!FB_TOG)return;
 var shut=true;
 fbShutPaint(shut);
 FB_TOG.onclick=function(e){e.stopPropagation();
  var now=!FB.classList.contains('shut');
  /* a panel or menu left open under a circle that has just gone would float
     under nothing */
  if(now){fbOpenPanel(false);fbOpenMenu(false);}
  fbShutPaint(now);
  /* open again, the row is measured afresh: fbFit skips a shut bar, so the
     width it last cached may be from before a resize */
  if(!now){FB_FIT=-1;fbFit();}};}

/* ---- the full row or the folded one, measured only when the width moves,
   because measuring means taking the fold off for a frame ---- */
var FB_FIT=-1;
function fbFit(){
 if(!FB)return;
 /* ONLY A BAR THAT IS ON SCREEN IS MEASURED. The first render at boot runs
    before setTab puts the Field's class on the body, so the bar was
    display:none, measured nothing, fitted, and cached that width: at 390 the
    full row then ran off the edge for the rest of the session. */
 if(!FB.offsetParent)return;
 /* NOR ONE THAT IS SHUT. Shut, the row is display:none, scrollWidth reads
    the one circle left, and the width was cached as fitting: opened again at
    1440 the full row would have run under the switch until the next resize. */
 if(FB.classList.contains('shut'))return;
 /* AND THE UPPER RIGHT IS THE SWITCH'S, EZ. The bar fits in what is left
    beside it, with one bar gap between, or it folds; measured off the switch
    itself, because its width is the sheet's to decide. */
 var st=document.getElementById('stage'), vw=FB_VIEW&&FB_VIEW.offsetParent?FB_VIEW.offsetWidth+12:0,
  avail=st?st.clientWidth-28-vw:0;
 if(avail<=0||avail===FB_FIT)return;
 FB_FIT=avail;
 FB.classList.remove('folded');
 var fold=FB.scrollWidth>avail;
 FB.classList.toggle('folded',fold);
 if(!fold)fbOpenPanel(false);}

/* ---- read, then paint. render() hands over the reading it just took ---- */
function fbRead(r){
 try{FB_VALS=fbValues(r);}catch(e){FB_VALS={};}
 fbFit(); fbPaint();}
/* every object from the state, one writer */
function fbPaint(){
 if(!FB)return;
 var on=layChosen(), rc=layReached(), wheel=FVIEW==='wheel', atomsOut=atomA()<=0;
 lbPaint(on);
 /* THE GLASS TAKES THE TONE OF WHAT IT LIES ON, NOT OF THE THEME'S NAME.
    Under Snow the panels are light and the stage keeps the ruled #101010, so
    glass made of the panel colour was a grey slab on a black field, measured
    on the prototype's lighting sweep. stageLight() is the one reading of
    that ground, the one the wheel's domain ring and the renditions use. */
 var lt=stageLight();
 /* and the coherence corner, which lies on the same ground under the switch
    since round IT and is made of the same glass, and accuracy in the corner
    opposite zoom since round LR, for the same reason */
 [FB,FB_PANEL,FB_MENU,FB_ZOOM,FB_VIEW,document.getElementById('railtop'),
  document.getElementById('acc')]
  .forEach(function(x){if(x)x.classList.toggle('fb-lt',lt);});
 document.body.classList.toggle('noshadow',!layerOn('shadow'));
 var eye=document.getElementById('fieye'); if(eye)eye.setAttribute('aria-pressed',layerOn('shadow')?'true':'false');
 [FB,FB_PANEL].forEach(function(host){if(!host)return;
  host.querySelectorAll('[data-fb]').forEach(function(b){
   var k=b.getAttribute('data-fb'), l=FB_BYK[k]; if(!l)return;
   var isOn=!!on[k], z=!isOn&&!!rc[k], V=FB_VALS[k];
   b.setAttribute('aria-pressed',String(isOn));
   b.classList.toggle('on',isOn); b.classList.toggle('zoomed',z);
   if(V){b.querySelector('.fb-orb').style.setProperty('--c',V.c);
    b.querySelector('.val').setAttribute('stroke-dasharray',V.p.toFixed(1)+' 100');
    var pv=b.querySelector('.fb-v'); if(pv)pv.textContent=V.v;}
   /* Stories on the wheel are drawn out along each address, past the ring,
      and only once it has been brought close. On, and waiting for that, is
      said on the circle, not hidden. */
   var wait=isOn&&k==='stories'&&wheel&&atomsOut;
   b.classList.toggle('wait',wait);
   fbTip(b,l.tip+(V?' '+V.m:'')+(wait?' On. They draw once you scroll in on the ring.':'')
    +(z?' Brought in by zoom. Zoom out and it goes again.':''));
   /* THE FOUR RUNGS OF THE CHAIN ARE THE TIER'S, ruled 1 October. A layer
      above the plan is greyed, padlocked and aria-disabled, and its ring and
      pill go blank (ui/lock.js carries the rule for both), so the bar never
      reads a number for a thing the person cannot see. After fbTip and not
      before, because fbTip writes data-tip and a phone's bar removes it, and
      the lock's description has to be the last word on both. lockFor answers
      null for every layer that is not a rung, which unlocks any orb that was
      locked a paint ago. */
   var lg=lockFor(k); if(lg)lockApply(b,lg,{at:'.fb-orb',corner:true}); else lockClear(b);});});
 var zf=(FB_ZOOM||FB).querySelector('[data-fb=zfit]');
 if(zf){var zn=fieldZoom(),zp=(zn.s-1)/(zn.max-1)*100;
  zf.querySelector('.val').setAttribute('stroke-dasharray',Math.max(0,Math.min(100,zp)).toFixed(1)+' 100');
  zf.querySelector('.fb-v').textContent=zn.s.toFixed(1)+'×';
  zf.classList.toggle('on',zn.s>1.001);}
 var cur=LAYSET?-1:(S.view|0);
 if(FB_MENU)FB_MENU.querySelectorAll('[data-preset]').forEach(function(m){
  m.setAttribute('aria-checked',String(+m.getAttribute('data-preset')===cur));
  /* A PRESET THAT INCLUDES A LOCKED RUNG IS PARTLY LOCKED, and still works: it
     draws what the plan can see. It carries the padlock and a description of
     what it leaves out and where to unlock it, and it is not aria-disabled,
     because pressing it does something. layVisible is what keeps the locked
     rung off the picture. */
  var pi=+m.getAttribute('data-preset'), hid=Object.keys(layPreset(pi)).map(lockFor)
   .filter(function(g){return g&&!lockSees(g);}), sayP=lockPartSay(hid);
  m.classList.toggle('lk-part',!!sayP);
  var bt=m.querySelector('.fb-mt b'), mk=bt&&bt.querySelector('.lk-mk');
  if(sayP){
   if(bt&&!mk)bt.insertAdjacentHTML('beforeend',lockMarkHtml());
   m.setAttribute('data-tip',sayP); m.setAttribute('data-tip-go',LOCK_GO);
   m.setAttribute('data-tip-t',VIEWS[pi].nm);
   /* what it leaves out, so See tiers can open the paywall at the tier that
      opens all of it (lockWant, ui/lock.js) */
   m.setAttribute('data-lock-keys',hid.join(' '));}
  else{if(mk)mk.parentNode.removeChild(mk);
   m.removeAttribute('data-tip'); m.removeAttribute('data-tip-go'); m.removeAttribute('data-tip-t');
   m.removeAttribute('data-lock-keys');}});
 /* THE RING IS HOW DEEP THE PICTURE GOES, NOT WHETHER IT IS A PRESET. GO in
    TASKS.md, his words: "And depth. It should already start at full depth."
    It did, and does: S.view opens on 3, Blueprint, every layer on, measured on
    a fresh load at 1600 and at 390. What he saw was this ring. It read 100 on
    a preset and 0 on anything else, so the first press on any one layer,
    Seats in his case, emptied it, and full depth with one layer off read as
    no depth at all. It carries the deepest layer still drawn now, a quarter
    per depth, and only the glass says whether the set is one of the four. */
 var db=FB.querySelector('[data-fb=depth]');
 if(db){var reach=layNeeds(on);
  db.classList.toggle('on',cur>=0);
  db.querySelector('.val').setAttribute('stroke-dasharray',((reach+1)/VIEWS.length*100).toFixed(1)+' 100');
  fbTip(db,'Four starting sets, each one the last plus a layer. '
   +(cur>=0?'This is '+VIEWS[cur].nm+'.':'What is on now is your own set, drawn as deep as '+VIEWS[reach].nm+'.'));}}
