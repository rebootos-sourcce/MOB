/* ============================================================
   THE PERCENT. One formula and one table for every score, weight and measure
   a person reads, so that "6.2" becomes "62%" by one rule everywhere and not
   by forty renderers each deciding their own scale.

   Ruled 16 October, his words: "Instead of 0.0, site wide, we need to convert
   those numbers into percent. I think it's a more natural language for people
   to understand. So we need to create a framework and a formula and to make
   sure that all of our elements are percent-based. If it says 6.2, then we
   should change that to percent. If it's 112 patterns, just leave it alone.
   Or, sorry, chakras, leave it alone." The supersessions are recorded in
   DECISIONS.md under that date.

   THE RULE IS THE RING. The percent printed for a quantity is the fill of the
   ring or bar drawn for that same quantity, so what is read and what is drawn
   cannot disagree. The fieldbar pills already draw p:r.SQm*10, a weight on
   nought to ten filling a ring of a hundred, and that is this formula with
   lo 0 and hi 10. Where a surface draws one fill and prints another figure
   today, the inventory names it (HANDOFF-2026-10-15/PERCENT-INVENTORY-
   2026-10-16.md) and phase 2 moves the print onto the fill.

     pct(kind, value) = clamp(round(100 * (value - lo) / (hi - lo)), 0, 100)

   WHY lo AND hi LIVE HERE AND NOT AT THE CALLER. A caller that writes its own
   *10 or *100 is a caller that can pick the wrong one, and the build already
   carries that defect: release.js stores a logged weight on nought to a
   hundred ("weights are 0 to 100 here") and its ring then multiplies it by
   ten again, so every logged address above ten draws a full ring. A kind
   names its range once, cites where the engine bounds it, and every surface
   asks the kind.

   EVERY ENTRY CITES ITS RANGE. src is the file the bound is written in and
   find is a fragment of that bound, copied exactly. tests/engine.js reads the
   cited file and fails when the fragment is gone, so a change to a clamp
   anywhere in the engine fails this table by name instead of leaving it
   quietly wrong. The line in each comment is the line on 16 October at main
   f403588, given so a reader can go straight there; the gate holds the
   fragment and not the line, because other seats edit those files and a line
   number in a gate is a number typed into a gate.

   A QUANTITY WITH NO TRUE MAXIMUM carries cap:true. Its hi is the 99th
   percentile observed over the whole worked example roster (PEOPLE, every one
   of them), never below the largest value the engine can prove for one entry,
   and the entry says so. Every cap is the owner's to rule on and is listed in
   HANDOFF-2026-10-15/PERCENT-FRAMEWORK-2026-10-16.md.

   WHAT NEVER COMES HERE. A count of things: the 112 addresses, patterns,
   stories, days, minutes, answers, laws, the nine axes, the seats and their
   names, tier numbers, prices, version numbers, dates, ids, coordinates and
   geometry. A count is not a share of anything and never gets a percent.
   Neither does a factor (the gate multiplier, susceptibility, the zoom), which
   can stand above one and is not the fill of anything.

   THE ENGINE MAY NOT TOUCH THE HOST, and this file does not. It sits at the
   end of the data, ahead of the first module of arithmetic, so anything in
   the engine or the renderers may ask it at load. It reads nothing else in
   the engine, so its place depends on nothing above it.
   ============================================================ */

/* the dash every surface already prints for "nothing here", ui/component.js
   cr(): a figure that rounds to nought is the dash, round J13, his words: "the
   hardest carrying zero percent. I don't want that." */
var PCT_DASH='–';

var PCT_KIND={
 /* ---------- already on nought to a hundred ---------- */
 /* compute.js:172, the 21 laws summed over 210. Each law is at most 10
    (schema.js:1047 and lawLift, compute.js:151), so 100 is every law at 10. */
 cq:        {lo:0, hi:100, src:'engine/compute.js', find:'),0)/210*100;}',
             say:'coherence, the 21 laws summed over 210'},
 /* compute.js:408, all 112 addresses summed over 1120, each sq at most 10 */
 dq:        {lo:0, hi:100, src:'engine/compute.js', find:'const DQ=SQ.reduce((a,v)=>a+v,0)/1120*100;',
             say:'decoherence, the shadow on all 112 against the most they could hold'},
 /* compute.js, 27 October, CQ's own complement: the 21 laws read on their
    shadow side, 100-CQ by construction. Not the same quantity as dq above:
    dq is what the 112 addresses measure is actually carried, lawsq is only
    what the law answers imply alone. Null while CQ is still filling, same
    guard as tier, so a partial intake never reads a false shadow. */
 lawsq:     {lo:0, hi:100, src:'engine/compute.js', find:'const lawSQ=complete?clamp(100-CQ,0,100):null;',
             say:'the shadow the law answers alone imply, CQ\'s own complement'},
 /* compute.js:448, CQ times what the pull leaves, PULL nought to one. The
    headroom exHeadroom returns, compute.js:585, is a gap on this same scale,
    so it asks this kind too: three points of expression is 3%. */
 expression:{lo:0, hi:100, src:'engine/compute.js', find:'const EX=CQ*(1-PULL);',
             say:'expression, and the headroom a release still has in it'},
 /* compute.js:622, clamped to 8.3 and 99. It is already a percent of a
    hundred, so lo stays 0: the floor is the fit's own, not the scale's. */
 accuracy:  {lo:0, hi:100, src:'engine/compute.js', find:'pct=clamp(pct*(1-deg*0.10),8.3,99);',
             say:'identification, how much of the person the instrument has measured'},
 /* data/compass.js:484, where a person sits on a compass axis */
 axis:      {lo:0, hi:100, src:'engine/data/compass.js', find:'return Math.round(clamp(clear*0.62+honest*0.38,0,1)*100);}',
             say:'the position on a compass axis'},
 /* core.js sab33Detect, how closely the feelings fit a saboteur's defined
    ranges: the ramp's confidence, nought to one (sabConfidence clamps it,
    data/canon.js), as a percent. It was the staircase's fit until P1-6 of
    the inference audit, 23 October. */
 match:     {lo:0, hi:100, src:'engine/core.js', find:'var score=Math.round(conf*100);',
             say:'a saboteur match'},
 /* verp.js:357, the share of the story that ran through one gate */
 gate:      {lo:0, hi:100, src:'engine/verp.js', find:'pct: sh?Math.round(sh[v.k]*100):0',
             say:'the share of the story through one gate'},
 /* verp.js:496, the benign and malignant shares of the orientation bar */
 lean:      {lo:0, hi:100, src:'engine/verp.js', find:'var fieldMal=Math.max(0,Math.min(100,(r&&r.malig)||0));',
             say:'the benign or malignant share'},
 /* ui/ritual.js:1087, the days kept against the days due */
 kept:      {lo:0, hi:100, src:'ui/ritual.js', find:'pct:100*kept/due',
             say:'the days a ritual was kept against the days it was due'},
 /* engine/sniff.js sniffGates, the avoidance cascade: 14.5 of 100 with both
    upstream gates clean and rising 28.7 for each one distorted (GATE_BASE,
    GATE_STEP). The object itself carries of:100, so this kind does too.
    Guard 5 there is structural: never shown without the two upstream
    readings beside it, because the number alone reads as a character flaw.
    Added with the ui/storyui.js sweep of percent phase 3, which hand rolled
    the figure with the word "per cent" and no dash for a reading never read. */
 avoid:     {lo:0, hi:100, src:'engine/sniff.js', find:'avoidance:Math.round((GATE_BASE+GATE_STEP*dist)*10)/10,',
             say:'the avoidance cascade, read only with its upstream pair'},
 /* engine/compute.js accuracy(), the held and installed evidence feeding
    the fit (eff=held+inst*0.35 through 1-e^(-eff/ACC_K)), pre-rounded like
    a gate's share. Added with the ui/personas.js sweep of percent phase 3,
    which hand rolled 'signal '+a.signal+'%' with no dash for a field with
    none of it yet. */
 signal:    {lo:0, hi:100, src:'engine/compute.js', find:'signal:Math.round(sig*100)};}',
             say:'the held and installed evidence feeding the accuracy fit'},

 /* ---------- nought to ten ---------- */
 /* schema.js:1047, the boundary refuses a law outside 0 to 10 by name */
 law:       {lo:0, hi:10, src:'engine/schema.js', find:"vRange(errs,'laws.'+l.nm,o.laws[l.nm],0,10)",
             say:'one law'},
 /* schema.js:1040, the charge held on one of the nine axes */
 charge:    {lo:0, hi:10, src:'engine/schema.js', find:"vRange(errs,'axes.'+c.nm+'.held',a.held,0,10)",
             say:'the charge on one axis'},
 /* schema.js:1041 on the axis, and compute.js:293 at one address */
 installed: {lo:0, hi:10, src:'engine/schema.js', find:"vRange(errs,'axes.'+c.nm+'.opp',a.opp,0,10)",
             say:'an opposite installed'},
 /* compute.js, the charge held at one address before the opposite. base
    folds in S.addr, the named-address layer added 26 October, before the
    susceptibility and relief scaling; the clamp and its bound are the
    same line they always were. */
 held:      {lo:0, hi:10, src:'engine/compute.js', find:'n.held = n.cf?clamp(base*n.susc*(1-relief*0.42),0,10):0;',
             say:'the charge held at one address'},
 /* compute.js:295, sq, what is left at one address after the opposite. A mean
    of sq stays on the same scale, so SQm (compute.js:318), the heaviest seat
    darkV, a mask's load (compute.js:378) and a seat's mean all ask this kind.
    It is the fieldbar's p:r.SQm*10, which is where the ruling started. */
 weight:    {lo:0, hi:10, src:'engine/compute.js', find:'n.sq   = clamp(n.held - n.rep*0.86,0,10);',
             say:'the weight at an address, or a mean of it'},
 /* a saboteur is a mean of sq or of its rated levels capped at 10 (core.js:430),
    a complex and a hyper the mean of their parts (compute.js:362 and 369), and
    the body map clamps the same w at 10 (ui/map.js:2036) */
 chain:     {lo:0, hi:10, src:'engine/core.js', find:'w:Math.min(10, parts.reduce(',
             say:'the weight of a saboteur, complex, hyper complex or super complex'},
 /* compute.js:296, and poleMean is the mean of it over the somatic set */
 pole:      {lo:0, hi:10, src:'engine/compute.js', find:'n.pole = clamp(n.rep - n.held,0,10);',
             say:'how far the opposite outweighs the charge'},
 /* compute.js:300, and JQ is the mean of it over the somatic set */
 overshoot: {lo:0, hi:10, src:'engine/compute.js', find:'n.jq   = clamp(n.rep - 6,0,4)/4*10;',
             say:'an opposite pushed past the point where it helps'},
 /* compute.js:381 */
 distortion:{lo:0, hi:10, src:'engine/compute.js', find:'sups.length*2.4,0,10);',
             say:'how much what is running bends what is meant'},
 /* compute.js:390 */
 integrity: {lo:0, hi:10, src:'engine/compute.js', find:'- JQ*0.42,0,10);',
             say:'integrity, the laws lifted by the poles and pulled down by overshoot'},
 /* compute.js:391. RENAMED FROM intention, 28 October: the word intention is
    the ruled reading below now, what a person said against what they did,
    and this kept it as well, which is the exact defect one word per concept
    exists to stop. This is a law mean read seat by seat, nothing a person
    committed to or carried out. */
 lawseat:   {lo:0, hi:10, src:'engine/compute.js', find:'- JQ*0.30,0,10);',
             say:'the same laws read point by point, up the body'},
 /* ladder.js, intentionRead. Ruled 25 September, "you either did the thing
    you said you were gonna do or you didn't", said against done over the
    last seven days, no charge read into it. Wired in 28 October: the
    function existed, tested, and had never been put on a screen. Profile
    dependent, so it is not in tests/engine.js's roster scan the way a pure
    compute() figure is, the same exemption accuracy already carries; its
    own coverage is tests/engine.js's and tests/daily.js's intentionRead
    checks, and the fmtPct example below. */
 intention: {lo:0, hi:100, src:'engine/ladder.js', find:'pct:said?100*did/said:null',
             say:'what a person said they would do against what they did, the last seven days'},
 /* expression.js:8, exprFill: ig*(1-load*1.25), clamped 0 to 10 like every
    other seat figure. Not the kind "expression" above, which is EX, the one
    aggregate the whole field reads at a glance; this is the one channel
    exprRead() walks at a time, each with its own fill and its own leak (10
    minus this). Added with the ui/imprints.js sweep of percent phase 3,
    which had reused "integrity" here on a coincidence of range alone: the
    same 0 to 10, a different formula, a citation naming JQ for a value
    that was never JQ's. */
 exprfill:  {lo:0, hi:10, src:'engine/expression.js', find:'return clamp(ig*(1-load*1.25),0,10);}',
             say:'how open this one expression channel is'},
 /* intake.js:55, the widest gap between a law's three answers, each 0 to 10
    at the boundary (schema.js:1069) */
 spread:    {lo:0, hi:10, src:'engine/intake.js', find:'var spread=Math.max.apply(null,v)-Math.min.apply(null,v);',
             say:'how far apart a law\'s three answers sit'},
 /* sniff.js:906, what one entry puts at one address: the seat's total is
    capped at 10 and split across up to four addresses */
 atom:      {lo:0, hi:10, src:'engine/sniff.js', find:'var total=Math.min(10,byBand[k]/3)',
             say:'what one entry put at one address'},
 /* THE ONE CAP. The weight several entries put at one address added up
    (ui/drills.js "entries that landed here put N in all") and a merged pill
    (ui/imprints.js:34) are sums, and a sum over entries has no ceiling.
    Measured on 16 October over all sixteen of PEOPLE: two carry a story that
    lands, eight imprints, the 99th percentile of the sum at an address 2.2 and
    of a merged pill 8.8. Both sit under what one entry can already put at one
    seat, 10 (sniff.js:906), and a cap below a value the engine can produce from
    a single entry would print 100% on an ordinary entry. So hi is 10, the
    larger of the two, and the roster cannot see more because each person in it
    carries one story. His to rule. */
 atomsum:   {lo:0, hi:10, cap:true, p99:{address:2.2, pill:8.8, n:16},
             src:'engine/sniff.js', find:'var total=Math.min(10,byBand[k]/3)',
             say:'what several entries put at one address, added up'},

 /* ---------- nought to one ---------- */
 /* compute.js:510 to 513, each clamped to 0 and 1, radiance their length
    over the root of three */
 vitality:  {lo:0, hi:1, src:'engine/compute.js', find:'const X=clamp((1-S.charge.Apathy/10)*.3+open*.7,0,1);',
             say:'vitality'},
 /* narrows under shadow since 17 December, his ruling: DQ scales down
    whatever It and dist would otherwise give it */
 awareness: {lo:0, hi:1, src:'engine/compute.js', find:'const Y=clamp(((It/10)*.6+(1-dist/10)*.4)*open,0,1);',
             say:'awareness'},
 will:      {lo:0, hi:1, src:'engine/compute.js', find:'const Z=clamp((Ig/10)*(1-SQm/10),0,1);',
             say:'will'},
 radiance:  {lo:0, hi:1, src:'engine/compute.js', find:'const radiance=Math.sqrt(X*X+Y*Y+Z*Z)/Math.sqrt(3);',
             say:'radiance, vitality, awareness and will together'},
 /* the mean of the three above, as the Energy drill prints it. This cited
    ui/summary.js's glance strip until 12 December, when that strip went with
    no caller left and the drill became the one place the mean is taken. */
 energy:    {lo:0, hi:1, src:'ui/drills.js', find:'var mean=(r.X+r.Y+r.Z)/3;',
             say:'energy, the mean of vitality, awareness and will'},
 /* compute.js:280, the bell normalised by its own top, so 10 pulls 1, and
    PULL is the mean of it over the 112 (compute.js:447) */
 pull:      {lo:0, hi:1, src:'engine/compute.js', find:'function leverPull(w){return leverPhi((w-LEVER_MU)/LEVER_SD)/LEVER_TOP;}',
             say:'how hard the shadow drags'},
 /* ui/map.js:202, a seat's held charge over its addresses, out of ten */
 seatload:  {lo:0, hi:1, src:'ui/map.js', find:'var load=hot.reduce(function(a,n){return a+n.sq;},0)/Math.max(1,seg.length)/10;',
             say:'the load a point carries'},
 /* ui/map.js:203, what a seat passes on */
 pass:      {lo:0, hi:1, src:'ui/map.js', find:'pass:Math.max(0,1-load*1.35)',
             say:'what one point passes on'},
 /* ui/map.js:206, the product of the seven passes, root to crown */
 flow:      {lo:0, hi:1, src:'ui/map.js', find:'function flSpeed(){var s=1;flSeats().slice().reverse().forEach(function(x){s*=x.pass;});return s;}',
             say:'flow, what gets from the root to the crown'},
 /* AN ARCHETYPE IS HOW FULLY IT IS EXPRESSED, ruled 16 October: 100% with
    nothing held, dragged by the charge at its seat, lifted by release.
    engine/archexpr.js, one minus the seat's mean weight over ten, and each sq
    is clamped to 0 and 10 at engine/compute.js:295. This replaced two kinds.
    affinity (engine/core.js:403, an archetype against the strongest) and share
    (ui/summary.js:438, a share of all twelve) were both the soul map's lean,
    printed three ways for one archetype, and neither moves with a story or a
    release. affinity still orders first and second; it prints now too, as
    archshare below, since the 21 November decision put both readings on the
    same screen. A quiz self report is the one route where a story moves this
    one, through the same seat figure (engine/core.js, affinity). */
 archetype: {lo:0, hi:1, src:'engine/archexpr.js', find:'return s?clamp(1-s.mean,0,1):null;}',
             say:'how fully an archetype is expressed, dragged by the charge at its point'},
 /* THE OTHER HALF OF THE SAME 21 November DECISION, HIS OWN WORDS: "add an
    option for both ways, 100% meaning the whole and a percent based off of
    the individual item." archetype above is the individual item; this is
    the whole, affinity (engine/core.js) read a second way, each archetype's
    share of what all twelve add up to rather than of the strongest one,
    so the twelve numbers sum to 1 and read like a real competition's
    results. engine/archexpr.js's affinityShare is the one place that sum is
    taken; nothing here repeats it. */
 archshare: {lo:0, hi:1, src:'engine/archexpr.js', find:'return sum>0?a.map(function(v){return v/sum;}):a.map(function(){return 1/a.length;});}',
             say:'an archetype\'s share of all twelve, against each other rather than against the strongest one'},
 /* core.js:394, each domain against the strongest. The floor of .08 is drawn
    (the petal never vanishes), so lo stays 0 and the floor reads 8%. */
 domain:    {lo:0, hi:1, src:'engine/core.js', find:'DOMAIN=DOMAIN.map(v=>.08+.92*v/mx);',
             say:'a blueprint domain against the strongest'},
 /* data/compass.js:655 and 634, two shares of the chain's weight */
 shape:     {lo:0, hi:1, src:'engine/data/compass.js', find:'function outwardShare(stack){',
             say:'shape, the share of what is running that points at other people'},
 control:   {lo:0, hi:1, src:'engine/data/compass.js', find:'function organisedShare(stack){',
             say:'control, the share of what is running that is organised'},
 /* a count over its own total, which several surfaces already print as a
    share: the seat's addresses carrying in Knowledge (ui/knowledge.js:212),
    the carrying addresses a story reached on the glass bar (ui/fieldbar.js).
    The range is the definition, nought of them to all of them. */
 portion:   {lo:0, hi:1, src:'ui/knowledge.js', find:'Math.round(lit/all.length*100)',
             say:'how many of a set, against the whole set'},
 /* ui/analytics.js anaTmShare, A3: one square's amount over what every
    square in its box adds up to, for the masks, the nine axes and the seven
    points. Not portion above, which is a count of members: this divides the
    amounts themselves, so a mask twice as heavy is twice the share. Named
    boxshare and not share, because share was the soul map's own retired
    kind and tests/engine.js holds that it stays retired. */
 boxshare:  {lo:0, hi:1, src:'ui/analytics.js', find:'var tot=out.reduce(function(a,it){return a+Math.max(0,it.v||0);},0);',
             say:'one item\'s share of everything in its box added up'},
 /* charfield.js:60, how closed a seat reads on the Character page, a smooth
    step clamped to nought and one */
 closed:    {lo:0, hi:1, src:'engine/charfield.js', find:'function charSmooth(a,b,v){var t=clamp((v-a)/(b-a),0,1);',
             say:'how closed a point is, the shadow at that point'},
 /* charfield.js:160, closedness times a share, so never above it */
 leak:      {lo:0, hi:1, src:'engine/charfield.js', find:'o.lk[k]=sh*(.55+.45*(1-c));',
             say:'how much a point leaks'},
 /* engine/avatar.js wholeOf, the Avatar's one percent, 18 November: "we're
    going to use the word whole." Already a whole number 1 to 100 or null,
    so it rides on nought to a hundred and null prints the dash. WIRED IN,
    21 November: avState().overall (ui/avatarui.js) used to be complete's
    own mean below instead, which never read CURP.rituals at all, so a
    ritual marked done could not move the hero's own percent; confirmed
    broken, then fixed, in tests/avatarwhole.js. overall is wholeOf's pct
    now, divided back to complete's own nought-to-one range so every
    existing caller (avArc's fraction, ritstage.js's own *100) still reads
    it unchanged. complete below is the mean that is left, one row or one
    area's own closure, never the hero's own figure again. */
 whole:     {lo:0, hi:100, src:'engine/avatar.js', find:'var pct=v===1?100:Math.min(99,Math.max(1,Math.round(100*v)));',
             say:'how much of who you are becoming you have built'},
 /* the mean of one area's own rows' closures, AV_AREAS' own per-seat badge;
    not the hero's own circle, which is whole above. MOVED, 21 November
    (dw-avatar-helper): the mean is avatarBecoming's now, in engine/avatar.js,
    the one call the Avatar page and the Discover card both read, and its
    bound is the clamp on each pair's closure, cited here, so a mean of
    clamped values cannot leave nought to one either. */
 complete:  {lo:0, hi:1, src:'engine/avatar.js', find:'var c=Math.max(0,Math.min(1,1-x.gap.load/s)), b=x.pair.seat||x.gap.seat;',
             say:'one point\'s own mean closure, not the avatar\'s whole figure'},
 /* engine/seed.js seedShare, how much of what the nine axes carry is still
    the stated four letter type, against how far the person has moved it
    since. Added with the ui/intakeui.js sweep of percent phase 3: it hand
    rolled Math.round(share*100)+'%' with no dash for a share of nothing,
    which this kind now carries like every other. */
 seedshare: {lo:0, hi:1, src:'engine/seed.js', find:'return Math.round(seeded/(seeded+moved)*100)/100;}',
             say:'how much of the field is still the stated seed'},
 /* engine/sniff.js sniffGates' side(), aware.clean and detached.clean: each
    0 to 1, the right action's share of its own upstream pair, aware against
    ignore and detached against attach. Added with the ui/storyui.js sweep
    of percent phase 3. */
 clean:     {lo:0, hi:1, src:'engine/sniff.js', find:'return {clean:n?u/n:null, distortion:n?d/n:null, n:n, read:n>0};}',
             say:'the right action\'s share of its own upstream pair'},
 /* engine/compute.js accuracy(), the mean fill across the ten expression
    axes (exprRead, engine/expression.js), which widens the fit's spread
    when it is low. Added with the ui/personas.js sweep of percent phase 3. */
 exq:       {lo:0, hi:1, src:'engine/compute.js', find:'var exq=clamp(E.reduce(function(a,x){return a+x.fill;},0)/E.length/10,0,1);',
             say:'the mean fill across the ten expression axes'}};

/* THE FORMULA. Null for anything that is not a number, so a caller can tell
   "nothing to read" from "read, and it is nought" and never prints a zero over
   a value that was never there. An unknown kind throws by name, because a
   misspelt kind returning a plausible figure is the silent failure this table
   exists to end. */
function pct(kind,value){
 var K=PCT_KIND[kind];
 if(!K)throw new Error('pct: there is no kind '+JSON.stringify(kind)+' in PCT_KIND');
 if(value===null||value===undefined||value===''||typeof value==='boolean')return null;
 var v=+value;
 if(!isFinite(v))return null;
 var p=Math.round(100*(v-K.lo)/(K.hi-K.lo));
 return p<0?0:(p>100?100:p);}

/* WHAT A PERSON READS. '62%', a plain sign, a whole number, no space. A figure
   that rounds to nothing is the dash and never '0%': "the hardest carrying zero
   percent" is the sentence he struck, and a 0% beside the words "not read yet"
   is the same defect. opts.unread is the reading's own r.unread, which wins
   over any value, because a default is not a reading. */
function fmtPct(kind,value,opts){
 var o=opts||{};
 var p=pct(kind,value);
 if(o.unread||p===null||p===0)return PCT_DASH;
 return p+'%';}

/* ============================================================
   EVERY PERCENT ITS OWN HUE, MS23, 17 November. His words: "VGA, and every
   percent a different hue." The reason, recorded beside the ruling in
   TASKS.md: a per cent that maps to its own hue turns a column of figures
   into a picture that can be read at a glance.

   VGA IS READ AS THE ERA'S OWN COLOUR DEPTH, NOT AS PIXEL ART. The VGA card's
   palette was written through a DAC that held six bits a channel, sixty four
   levels of red, green and blue. So every hue here is quantised to those
   sixty four levels, which is the one thing that makes a colour a VGA colour
   rather than a colour in that style, and it is checkable: tests/engine.js
   holds every channel to a multiple of the DAC's own step.

   ONE HUE A PERCENT, 101 OF THEM. The hue walks 3 degrees a percent from a
   cool blue at nothing, through violet and the warm half, to a teal at a
   hundred, so a percent is never the same hue as its neighbour and never
   wraps round onto nothing's own blue. It says which figure, not whether it
   is good: a decoherence and a coherence at the same percent wear the same
   hue, because the colour is the number and the label is the meaning.

   MUTED, BY THE STANDING RULING ON THE PALETTE, AND AS MUTED AS THE DAC
   ALLOWS. Saturation 48 percent, a pastel at lightness 66 on the dark
   lightings and a deep tone at 32 on the two light ones (light true). Not
   lower, and this was measured rather than chosen: at 42 percent the DAC's
   sixty four levels cannot tell a hue from the one three degrees beside it,
   and the 101 percents came out as 84 colours, which tests/engine.js caught
   on the first run. At 48 the dark tone is 101 colours as it stands and
   every one holds 4.69 to 1 on the darkest panel; the light tone holds 4.59
   to 1 on white.

   RAISED TO THE FLOOR ON THE GROUND IT IS PRINTED ON, 25 December. The figures
   above were held against white; the rail they sit on is a plate, and there
   the light tone fell to 3.78 to 1 and the dark tone, on the twin's panel, to
   4.20. The dark tone is lightness 68 now, 4.62 at its worst. The light tone is
   lightness 26 at saturation 62, 4.55 at its worst: the same spread between
   the strongest and the weakest channel as before (32 of 100 against 31), so
   no louder, only deeper, and still 101 colours. tests/darktwin.js measures it.

   THE 101 ARE A PALETTE, WRITTEN ONCE, the way a VGA program loaded its DAC.
   On the light tone 64 of them land on a neighbour's colour after the
   quantise, so a percent that does steps its hue forward half a degree at a
   time, never past its own three degree slot, until the DAC gives a colour
   no lower percent holds. The order of hues is kept, nothing is borrowed
   from the next percent, and the table is the same on every load.

   A percent the formatter would print as a dash has no hue, null, and the
   caller keeps its ink.
   ============================================================ */
const PCT_HUE0=220, PCT_HUE_STEP=3, PCT_DAC=63;
/* one colour through the DAC: each channel to the nearest of sixty four
   levels, then out to the eight bit value a screen is handed, by the card's
   own scale */
function pctDac(deg,s,l){
 var h=(((deg%360)+360)%360)/360, q=l<0.5?l*(1+s):l+s-l*s, a=2*l-q;
 var ch=function(t){t=t<0?t+1:(t>1?t-1:t);
  return t<1/6?a+(q-a)*6*t:t<1/2?q:t<2/3?a+(q-a)*(2/3-t)*6:a;};
 return '#'+[ch(h+1/3),ch(h),ch(h-1/3)].map(function(v){
  var c=Math.round(Math.round(v*PCT_DAC)*255/PCT_DAC);
  return ('0'+c.toString(16)).slice(-2);}).join('');}
function pctPalette(l,s){
 var out=[], seen={};
 for(var p=0;p<=100;p++){
  var h=PCT_HUE0+p*PCT_HUE_STEP, c=pctDac(h,s,l);
  for(var k=1;seen[c]&&k*0.5<PCT_HUE_STEP;k++)c=pctDac(h+k*0.5,s,l);
  seen[c]=1; out.push(c);}
 return out;}
const PCT_VGA={dark:pctPalette(0.68,0.48), light:pctPalette(0.26,0.62)};
function pctHue(p,light){
 if(p===null||p===undefined||p===''||typeof p==='boolean'||!isFinite(+p))return null;
 p=Math.round(+p); p=p<0?0:(p>100?100:p);
 return (light?PCT_VGA.light:PCT_VGA.dark)[p];}

/* A CHANGE IS SAID AS BEFORE AND AFTER. "CQ moved from 58% to 61% since last
   session", never "up 3", which is a delta in a unit the person cannot see.
   moved is false when the two print the same, so a move too small to show is
   said as no move rather than as "from 58% to 58%". Null when either end has
   nothing to read. */
function pctMove(kind,before,after,opts){
 var o=opts||{};
 var a=pct(kind,before), b=pct(kind,after);
 if(o.unread||a===null||b===null)return null;
 return {from:a?a+'%':PCT_DASH, to:b?b+'%':PCT_DASH, a:a, b:b, moved:a!==b, up:b>a};}
