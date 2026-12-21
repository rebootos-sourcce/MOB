/* ============================================================
   THE CHARACTER FIELD. What the Character page reads off the engine, and
   the arithmetic that turns it into a shape, kept here so it can be tested
   without a browser and so the renderer holds drawing and nothing else.

   Rounds ON to OW in TASKS.md. The owner picked Orbit and asked for a torus
   round it "based off the health of your body", the point cloud tied to "the
   CQ and the stories, because it's the masks", and a trace "so we can see
   where we're leaking energy". Three questions came out of that and each has
   a function here.

   WHAT ARE THE POINTS ROUND THE BODY. "What do the points around the body
   represent?" In the Orbit mockup they represented nothing, which he caught.
   Each one is an address: addrField() is the 112, 108 somatic at a plexus or a
   nerve and 4 field anchors, each with the charge compute() left on it. The
   renderer places them, because where a point sits is a drawing decision and
   no engine number depends on it.

   WHAT BENDS THE TORUS. seatField() is the mean charge of each seat's
   addresses over ten and the seat's own integrity, bandIg, which already
   exists and is not re-derived. charSeatState() turns those seven pairs and
   the coherence into what the torus does at that seat: pinch, pull, bulge,
   slow, stutter, rays, and which seats are leaking.

   WHAT LIGHTS IT. Coherence, CQ over a hundred, fills the seats from the root
   up (charLit), and the page opens dim and grows to the real level over about
   two seconds (charGrow). At no coherence the figure is a dim silhouette and
   not black: "near black, not totally black. They're giving off very little
   light."

   THESE READ n.sq AS THE LAST compute() LEFT IT. Nothing here calls compute()
   and nothing here writes a charge. A caller that has not computed reads zero
   at every address, which is the honest answer for a profile nobody has read.

   THE ENGINE MAY NOT TOUCH THE HOST and this file does not. It sits after
   engine/export.js on purpose: export.js assigns module.exports whole, and
   this file adds its own names to what it left rather than editing a list
   other seats are appending to.
   ============================================================ */

/* WHERE DISTORTION BEGINS. A seat reads open at or below CHAR_SEAT_LO and
   closed at or above CHAR_SEAT_FULL, mean charge over ten, smoothly between.

   The mockup had them at .08 and .42 and that was wrong for the real field:
   measured over the fifteen reference people, a seat mean of .08 to .15 is
   what an ordinary, mildly loaded person carries (Marcus sits at .09 to .13 in
   all seven), and at .08 every one of them got a waist at every seat, so the
   default view was a bell. Moved to .18 and .52 so a person has to carry a
   moderate load before the field narrows. Measured at the move, closedness sh
   per seat, root first: Sofia, Marcus, Angela, Rosa, Wren and Abraham read 0
   at all seven; Derek is .62 at the Solar and .24 to .26 at two more and
   nothing else; James .58 at the Sacral and .46 at the Heart; Ana .98 to 1 at
   three seats; Tomas and Gordon, whose seats sit at .38 to .69, are closed at
   nearly every one. */
var CHAR_SEAT_LO=.18, CHAR_SEAT_FULL=.52;
/* the seconds the page takes to come up from the dim floor to the person's
   real level, the owner's "start dim and then grow lit" */
var CHAR_GROW_S=2.1;

function charSmooth(a,b,v){var t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);}

/* A name as a person reads it. The table has "Doubt Of God" and "Self-Exclusion"
   and the nerves are "Celiac Plexus", title case all the way down, which in a
   hover reads as shouting. Sentence case, with the proper nouns kept: God, the
   field anchors and a seat named in brackets. An address key of the shape
   Root_08_Unnamed, which address 8 carried until it was named Entitlement
   (Root) on 29 November, reads "Unnamed, Root 08" and never as the key. No
   row carries that shape today; the branch stays so a future unnamed row is
   never shown its storage key. */
var CHAR_PROPER={God:1,Sol:1,Star:1,Gaia:1,Earth:1,Stellar:1,Gateway:1,Solar:1,Heart:1,Root:1};
function charAddrName(k){
 k=String(k==null?'':k);
 var u=/^(\w+)_(\d+)_Unnamed$/.exec(k);
 if(u)return 'Unnamed, '+u[1]+' '+u[2];
 return k.replace(/_/g,' ').split(' ').map(function(w,i){
  var bare=w.replace(/[()]/g,'');
  if(CHAR_PROPER[bare])return w;
  return i===0?w.charAt(0).toUpperCase()+w.slice(1).toLowerCase():w.toLowerCase();}).join(' ');}

/* THE 112, in address order, each with the charge the last compute() wrote.
   seat is the band the address sits in, and for the four field anchors the
   seat they extend: the two above the head take the Crown and the two below
   the feet take the Root, which is the ruling of 25 September that compute()
   already applies to their sq. field and above say which they are, because an
   anchor is drawn as a ring on the axis and not as a point round the body.
   channel is the charge channel the address takes (n.c) and pattern the child
   pattern it belongs to (n.cf), either of which is null for the address that
   carries none. sq is 0 to 10. */
function addrField(){
 return NODES.map(function(n){
  var fld=String(n.b).indexOf('Field')===0, above=n.b==='Field-Above';
  return {i:n.i, name:charAddrName(n.k), key:n.k, seat:fld?(above?'Crown':'Root'):n.b,
   plexus:n.n?charAddrName(n.n):'', channel:n.c||null, pattern:n.cf||null,
   sq:clamp(+n.sq||0,0,10), field:fld, above:above};});}

/* THE SEVEN SEATS, root first. mean is the mean sq of the seat's somatic
   addresses over ten, so 0 to 1, and the four anchors are not in it: they are
   the seat's own mean restated and counting them would weigh the Crown and the
   Root twice. ig is the seat's own integrity over ten, bandIg(seat)/10, the
   mean of the laws that sit at it. n is how many somatic addresses it holds. */
function seatField(){
 return BANDS.map(function(b,k){
  var g=NODES.filter(function(n){return n.b===b;});
  var s=g.reduce(function(a,n){return a+(+n.sq||0);},0);
  return {seat:b, idx:k, n:g.length, mean:g.length?s/g.length/10:0, ig:clamp(bandIg(b)/10,0,1)};});}

/* HOW LIT A THING AT SEAT POSITION k IS AT COHERENCE c, c being CQ over a
   hundred. Coherence fills the seats from the root up, so a person at 31
   percent has the lower seats lit and the upper ones still dark, and the front
   of the light is a gradient and not an edge. k runs 0, the root, to 6, the
   crown, and may be fractional: a point between two seats is lit between
   their two answers. */
function charLit(k,c){var X=clamp(c,0,1)*8.6-1.0;return Math.pow(charSmooth(-.7,.9,X-k),1.4);}

/* THE OPENING. 0 at the first frame and 1 from CHAR_GROW_S seconds on, with
   an ease at both ends so the light climbs and settles and is not a ramp. The
   drawn coherence is the real one times this, so a person at 31 percent opens
   at the dim floor and arrives at 31, and a person at nothing opens dim and
   stays dim. */
function charGrow(t){return charSmooth(0,CHAR_GROW_S,t);}

/* THE WORDS FOR A COHERENCE, in the order he gave them: "compressed is no
   light, 100 percent coherence is full spectrum". */
function charCohWord(c){return c<.2?'compressed':c<.8?'partial':'full spectrum';}

/* WHAT EACH SEAT DOES TO THE TORUS, from its mean charge and its integrity at
   coherence c. means and igs are the seven numbers seatField() gives, root
   first, passed in rather than read so the renderer can hand it the eased
   charges it is drawing this frame and not the ones the engine holds.

     sh      how closed the seat is, 0 open to 1 closed, smooth between the two
             thresholds above
     lit     charLit at the seat
     open    lit, less what the shadow takes: how bright and wide the field is
     pinch   the radius pulled in toward the body, a waist
     bulge   an open, whole seat swells outward: low shadow, lit, and the seat's
             own integrity, so a seat that has not been answered for does not
             swell on the strength of a good guess
     pull    a half loaded seat drags the loop sideways, most where sh is .5
     slow    the flow's speed there, a real bottleneck
     stut    how much the flow stutters in held steps
     ray     the length of the short rays off the wall
     lk      how much the seat is losing, and more at low coherence because a
             field that is not lit cannot hold what it has

   leaks is the seats with lk over .12, the heaviest first, at most three: a
   leak is a closed seat, and the page names at most three so the trace has a
   short list to walk. out may be a state this returned before and is reused
   in place, because the page asks every frame. */
function charSeatState(means,igs,c,out){
 var o=out||{sh:[],lit:[],open:[],pinch:[],bulge:[],pull:[],slow:[],stut:[],ray:[],lk:[],leaks:[]};
 c=clamp(c,0,1);
 for(var k=0;k<7;k++){
  /* NAMED DEFECT, FIXED 12 DEC. An unanswered seat (igs[k] null) defaulted
     to ig=1, full integrity, which this very function's own comment above
     says should not happen: "a seat that has not been answered for does
     not swell on the strength of a good guess." Defaults to 0 now, the
     same floor tests/torusaura.js's own independent reference model
     (specTorus) already used for exactly this reason. tests/torusaura.js's
     CS probe (reported, not gated) names the before/after; nothing in
     tests/engine.js gated the old value (checked: every existing assertion
     here passes a real numeric igs array, never a null element). */
  var sh=charSmooth(CHAR_SEAT_LO,CHAR_SEAT_FULL,means[k]||0), lit=charLit(k,c), ig=clamp(igs&&igs[k]!=null?igs[k]:0,0,1);
  o.sh[k]=sh; o.lit[k]=lit; o.open[k]=lit*(1-.85*sh);
  o.pinch[k]=.3*Math.pow(sh,1.1);
  o.bulge[k]=.13*Math.pow(1-sh,1.4)*lit*(.35+.65*ig);
  o.pull[k]=4*sh*(1-sh)*.12;
  o.slow[k]=1-.72*Math.pow(sh,1.1);
  o.stut[k]=charSmooth(.35,.85,sh);
  o.ray[k]=.03+.14*o.open[k];
  o.lk[k]=sh*(.55+.45*(1-c));}
 o.leaks=[0,1,2,3,4,5,6].filter(function(k){return o.lk[k]>.12;})
  .sort(function(a,b){return o.lk[b]-o.lk[a]||a-b;}).slice(0,3);
 return o;}

/* THE TORUS FIELD, ON LANCE'S PHYSICS. Ruled 11 December, his words given to
   the systems director and not reargued here: the spine is an antenna, its
   base at the feet negative and the top of the head positive; energy climbs
   the spine, exits at the crown and comes back round the outside to the feet,
   and that return loop is the torus; where the body and the spine are blocked
   sets its shape and how far it reaches; how continuous the flow is from feet
   to crown sets its velocity and its turbulence, which a person feels as
   decoherent. Intensity is radiated, "I know this for photons", so it falls
   off as the inverse square.

   This supersedes what charSeatState gives the torus's shape and motion
   (pinch, bulge, pull, slow, stut), which were curves fitted by eye to a
   mockup. charSeatState keeps every output and its gates while nothing reads
   them, so the retirement can be a named diff later and not a silent one;
   sh, lit, open, ray, lk and leaks are coherence lighting and leaks, not part
   of this ruling, and stay where they are.

   THE SEAT HEIGHTS LIVE HERE NOW. The formula needs them and the engine can
   hold only one table, so CHAR_SEAT_Y takes the values the torus was already
   bent at, ui/chcloud.js's private SEATGY, and the drawn shape stays where it
   was. Figure units, head near -1 and feet near 1, root first. The renderer
   had three tables under three names for three things; the other two (SEATY,
   address placement, and SEATYS, lighting by height) are not this.

   THE POLES. The feet pole at .97, "feet about 0.97" in the figure, the base of
   the spine. The crown pole at -1.22, the top of chcloud.js's YSET, just above
   the head: where the flow exits. */
var CHAR_SEAT_Y=[.42,-.12,-.30,-.50,-.72,-.90,-1.10];
var CHAR_POLE_FEET=.97, CHAR_POLE_CROWN=-1.22;
/* TORUS_BLOCK is the .85 open already uses: a closed seat still passes 15
   percent, so passage never reaches zero and the series sum below never
   divides by it. TORUS_IG0 is the old bulge's integrity floor. TORUS_EPS
   softens the inverse square: a literal 1/d^2 is infinite at each of nine
   point sources and pinches the torus to a point between every pair, which a
   continuous conductor does not radiate; at .10, about half a seat spacing,
   it is indistinguishable from 1/d^2 beyond two of itself and the field
   between two seats never steps. TORUS_RHO is where the shape is read, the
   body's half width: measured at .6, the torus's own scale, seven sources
   over 1.5 units read as one and every roster person's shape sat between .89
   and 1.06, which says nothing. TORUS_REACH_FLOOR is a rendering guard and
   not physics: tEff already shrinks the torus to .55 at no coherence, and
   without a floor reach and coherence compound below the renderer's .3 clamp
   (Tomas). TORUS_V_FLOOR and TORUS_PULL are the old slow floor and pull
   scale. */
var TORUS_BLOCK=.85, TORUS_IG0=.35, TORUS_EPS=.10, TORUS_RHO=.25;
var TORUS_REACH_FLOOR=.6, TORUS_V_FLOOR=.28, TORUS_PULL=.12;

/* INTENSITY at height y, rho off the axis, from nine sources: the seven seats
   at strength s[k] and the two poles each carrying the chain's current G. A
   scalar, every source positive: polarity decides which way the flow runs
   (the renderer's loop already climbs one side and falls the other) and the
   inverse square decides how strong it is, so no signed field is solved. */
function torusIntensity(y,rho,s,G){
 var e2=TORUS_EPS*TORUS_EPS+rho*rho, I=0, d;
 for(var k=0;k<7;k++){d=y-CHAR_SEAT_Y[k];I+=s[k]/(d*d+e2);}
 d=y-CHAR_POLE_FEET;I+=G/(d*d+e2);
 d=y-CHAR_POLE_CROWN;I+=G/(d*d+e2);
 return I;}
/* SHAPE at height y: this chain against one carrying the same total spread
   evenly. If a source's strength changes by f the distance at which any
   intensity is reached changes by sqrt(f), so the radius goes as the square
   root of the ratio. 1 everywhere for an evenly loaded chain, however heavy. */
function torusShapeAt(y,s,bar,G){
 return Math.sqrt(torusIntensity(y,TORUS_RHO,s,G)/torusIntensity(y,TORUS_RHO,bar,G));}
/* the radius multiplier the renderer asks for per height row, in place of the
   old 1 + bulge - pinch. st is what torusField returned. */
function torusRadiusAt(st,y){return clamp(torusShapeAt(y,st.s,st.bar,st.G)*st.reachEff,.3,1.4);}

/* THE TORUS, from the seven seat means and integrities, root first.

     sh      how closed, the same smooth step charSeatState uses
     g       passage, the share of the flow the seat lets through
     s       what the seat radiates: what passes it, scaled by its integrity
     G       the chain's series conductance, the harmonic mean of g. Breaks in
             an antenna are conductors in series and resistances add. A
             running minimum cannot tell one block from six; a product reads
             seven seats at .9 as half blocked (.48); the harmonic mean of
             seven .9s is .9 and one seat at .15 still pulls it to .55
     V       the flow's speed, the same at every height: in series the
             current is the same everywhere, so a block anywhere slows the
             whole loop. Not multiplied into Vitality, which already
             subtracts the shadow weight and would count it twice
     turb    the total variation of passage from the open earth, through the
             seven, out to the open field above. Steps, not load: an evenly
             half loaded chain is slow and smooth, one that alternates is the
             most turbulent, and a closed end meets an open pole and counts.
             Four full steps, two hard blocks with clear between, is 1
     tl      the step into and out of seat k, its local turbulence
     pull    the sideways drag, where the step is: sources on the axis pull
             nothing sideways, so any lateral distortion is turbulence
     reach   overall size from total emitted power against a fully open
             chain, 0 to 1; reachEff the same above the rendering floor
     shape   torusShapeAt at each seat's own height
     bar     the even chain shape is measured against, kept so the renderer
             can ask torusRadiusAt per row without recomputing it

   igs[k] null reads as 0 and radiates at the .35 floor. charSeatState reads
   it as 1, against its own comment; that is reported and left alone here,
   because a gate asserts it. out is reused in place, the page asks every
   frame. */
function torusField(means,igs,out){
 var o=out||{sh:[],g:[],s:[],tl:[],pull:[],shape:[],bar:[],G:0,V:0,turb:0,reach:0,reachEff:0};
 var inv=0, sum=0, k;
 for(k=0;k<7;k++){
  var sh=charSmooth(CHAR_SEAT_LO,CHAR_SEAT_FULL,means[k]||0), ig=igs&&igs[k]!=null?clamp(igs[k],0,1):0;
  o.sh[k]=sh; o.g[k]=1-TORUS_BLOCK*sh;
  o.s[k]=o.g[k]*(TORUS_IG0+(1-TORUS_IG0)*ig);
  inv+=1/o.g[k]; sum+=o.s[k];}
 o.G=7/inv;
 o.V=TORUS_V_FLOOR+(1-TORUS_V_FLOOR)*o.G;
 var tv=0, prev=1;
 for(k=0;k<7;k++){tv+=Math.abs(o.g[k]-prev);prev=o.g[k];}
 tv+=Math.abs(1-prev);
 o.turb=clamp(tv/(4*TORUS_BLOCK),0,1);
 for(k=0;k<7;k++){
  var a=k?o.g[k-1]:1, b=k<6?o.g[k+1]:1;
  o.tl[k]=clamp((Math.abs(o.g[k]-a)+Math.abs(b-o.g[k]))/(2*TORUS_BLOCK),0,1);
  o.pull[k]=TORUS_PULL*o.tl[k];}
 o.reach=Math.sqrt((sum+2*o.G)/9);
 o.reachEff=TORUS_REACH_FLOOR+(1-TORUS_REACH_FLOOR)*o.reach;
 for(k=0;k<7;k++)o.bar[k]=sum/7;
 for(k=0;k<7;k++)o.shape[k]=torusShapeAt(CHAR_SEAT_Y[k],o.s,o.bar,o.G);
 return o;}

/* THE AURIC FIELD. Ruled 22 October: the total of the energy body is the
   biofield, how it shows outward is the auric field, driven by how open or
   closed each chakra is, and the canon's own words for it are "the torus
   field in expression". This was already computed, under no name, every
   time the Character page drew its torus. No new arithmetic: it is
   charSeatState read with compute()'s own honest seatRows() rather than
   bandIg, so a seat nobody has answered for does not swell the field on a
   guess either. r is a compute() result.

   THAT LAST SENTENCE IS NOT WHAT THE CODE DOES, and it is left as found on
   purpose. seatRows() gives ig null for a seat with no answered law and
   charSeatState reads null as 1, the full swell. No reference person shows
   it, every one has every law set; a partly answered profile will. Fixing it
   changes a gated behaviour of charSeatState and is its own ruling, raised
   11 December and not folded into the aura below.

   aura IS THE EXPRESSION, ADDED 11 December and beside biofield, not in its
   place: the ruling names two things, the total and how it shows outward, and
   the drawn aura reads biofield and seats[k].open today. Lance's physics: not
   inverse square, a few inches and no further, the dominant energy dominates
   rather than an even blend, and it is expressed at the top.

     level     a power mean of the seven opens, AURA_P 4. A power mean lies
               between the plain mean and the maximum and leans to the
               maximum, which is what "dominated by" says: one open seat with
               six closed is 7^-1/4, .61 of a full aura. A softmax was tried on
               the roster and saturated, Ana at CQ 37 read .95 on her root alone
     dominant  the seat with the largest open, weighted crown-ward x1 at the
               root to x1.5 at the crown, so the crown takes any seat it is
               within a third of and never one clearly stronger. Ties go to the
               lower seat. null when nothing is open
     weights   what the colour should blend by, the weighted opens to the
               fourth over their sum; the crown weight is in here and never in
               level, so it cannot inflate how strong the aura reads
     share     the dominant seat's weight: how completely it owns the field
     reach     AURA_R, in figure units, past which auraAt is exactly zero
     top0      the strength at the feet as a share of the strength at the
               crown */
var AURA_P=4, AURA_CROWN_B=.5;
/* AURA_R: the figure runs head top -0.99 to feet 0.97, so at about 170 cm one
   unit is about 34 in, and "a few inches", 3 to 4, is .10. The body's half
   width in chcloud.js's RBW, .20 to .28, reads as 7 to 9.5 in at that scale,
   which is a real shoulder, so the reading holds. The Avatar's aura is an SVG
   ellipse in its own 100 unit box and has to map this into that scale itself.
   AURA_TOP0: the feet carry half the crown's aura, the reading of "expressed
   at the top, kind of dominating the field" as one colour for the field,
   stronger upward. The other reading, the dominant colour only at the top and
   each height showing its own seat, is not this; it is the team's pick. */
var AURA_R=.10, AURA_TOP0=.5;
function auricField(r){
 var rows=r.seats, means=rows.map(function(s){return s.weight;}),
  igs=rows.map(function(s){return s.ig;});
 var st=charSeatState(means,igs,clamp(r.CQ/100,0,1));
 var seats=rows.map(function(s,k){
  return {seat:s.seat, open:st.open[k], closed:st.sh[k], leak:st.lk[k]};});
 var sp=0, hp=[], hs=0, dom=0, hd=-1;
 for(var k=0;k<7;k++){
  var op=st.open[k], h=op*(1+AURA_CROWN_B*k/6);
  sp+=Math.pow(op,AURA_P); hp[k]=Math.pow(h,AURA_P); hs+=hp[k];
  if(h>hd){hd=h;dom=k;}}
 var w=hp.map(function(x){return hs>0?x/hs:0;});
 return {seats:seats, leaks:st.leaks.map(function(k){return rows[k].seat;}),
  /* biofield: the plain mean of how open the seven seats are, 0 to 1. "the
     total energy body added up into one field" read as one number on this
     scale, not a literal sum of seven fractions to a ceiling of seven. */
  biofield:seats.reduce(function(a,s){return a+s.open;},0)/seats.length,
  aura:{level:Math.pow(sp/7,1/AURA_P), dominant:hs>0?rows[dom].seat:null, share:hs>0?w[dom]:0,
   weights:w, reach:AURA_R, top0:AURA_TOP0}};}

/* THE AURA AT A POINT. delta is the distance from the body's surface in
   figure units, which only the renderer knows, and y the height. The kernel
   (1-u^2)^2 is 1 at the skin, eases out, and is exactly 0 at AURA_R with zero
   slope, so there is no drawn edge and nothing past the reach: no tail, which
   is what "not inverse square" rules out. It rises from AURA_TOP0 at the feet
   pole to full at the head top. a is auricField(r).aura. */
function auraAt(a,delta,y){
 if(!a||!(delta<AURA_R))return 0;
 var u=Math.max(0,delta)/AURA_R, q=1-u*u; q*=q;
 var t=clamp((CHAR_POLE_FEET-y)/(CHAR_POLE_FEET+.99),0,1);
 return a.level*q*(AURA_TOP0+(1-AURA_TOP0)*t);}

/* THE CHORD. The board's chord-of-function task
   (boards/main/modules/harmonic-unification) is the one read API a surface
   asks instead of calling these one by one, so no second surface re-derives a
   torus with its own constants. It held the torus and the aura alone until
   12 December, when the amplitude and the tone it left to that task landed
   beside them. Derived from a compute() result every time and never stored.
   Unread is null, as the auric wire already treats it. The per-height
   functions (torusRadiusAt, auraAt, charOscAt) stay free functions the
   renderer calls against .torus and .aura, because they need geometry a
   reading lacks.

     torus  torusField of the seven seat weights and integrities, unchanged
     aura   auricField(r).aura, unchanged
     mode   the register the tones are read in, CHORD_MODE
     addr   the 112 in NODES order, {i, key, b, sq, amp, hz}: sq the charge
            this reading left, 0 to 10, amp the address's power, 0 to 1, and
            hz its own register tone, or null if it has none
     hz     the composite: the power weighted mean tone of all 112, to a
            hundredth of a hertz, or null when no address has any power
     sabs, cxs, hys, sups
            one entry per live instance on r, in r's own order,
            {kind, nm, key, ids, amp, hz}: ids its leaf addresses once each,
            ascending, amp their mean power and hz their power weighted mean
            tone, null when no leaf has power. key is sonifyPatternKey, the
            identity the hum already uses, because a display name alone is
            not unique

   POWER IS THE CLEAR SHARE SQUARED, ahsOf's own rule taken down from the seat
   to the address: clear is 1 less sq/10, which is seatRows' open read one
   address at a time, so the seven means of these powers' roots are exactly
   the seven shares the signature is built on. Not n.open: that adds the
   installed pole and reaches 1.18, and ahsOf's input never carried the pole.
   A loaded address sounds quiet and a released one at its whole level.

   THE CHARGE IS r.SQ, the array compute() returns in NODES order, and not the
   live n.sq, so the chord is of the reading it was handed even when compute()
   has run again since. A hand built r without it reads the live field.

   THE TONES ARE THE REGISTER'S, one per address, all 112, ruled by the owner
   (releaseRegister, engine/data/practice.js), asked through sonifyRegister as
   the signature asks it. No table is invented here. They are constants of the
   figure, so they are read once into CHORD_HZ and never per frame.

   A MEAN TONE IS A READING, NOT A CARRIER. sonifyScope rules that a pattern
   hums its leaves' distinct tones and never an average; that governs what
   sounds. This is a centroid, the number the signature's hz already is, and
   nothing here plays it.

   READ ONLY, ONE WAY. Nothing here writes into r, a node, CQ, DQ, SQ, the
   pull, intention or expression, and nothing calls compute(). */
var CHORD_MODE='harmonic', CHORD_HZ=null;
/* harmonic and not linear for the reason ahsOf gives for its seats: the
   signature must not move when the person's release setting does, so the
   reading fixes one register rather than following the setting */
function chordHz(){
 if(CHORD_HZ)return CHORD_HZ;
 var out={};
 NODES.forEach(function(n){var reg=sonifyRegister({kind:'address',id:n.i},CHORD_MODE);
  out[n.i]=reg&&typeof reg.hz==='number'&&isFinite(reg.hz)?reg.hz:null;});
 CHORD_HZ=out; return out;}
/* the power weighted mean tone of a set of addresses, and their mean power.
   by is the address table keyed by id. An address with no tone adds no
   weight, so it cannot drag a mean toward a number it does not have. */
function chordMean(ids,by){
 var w=0, f=0, a=0;
 ids.forEach(function(i){var x=by[i]; if(!x)return; a+=x.amp;
  if(x.hz==null)return; w+=x.amp; f+=x.amp*x.hz;});
 return {amp:ids.length?a/ids.length:0, hz:w>0?Math.round(f/w*100)/100:null};}
function chordOf(r){
 if(!r||r.unread)return null;
 var hz=chordHz(), sq=Array.isArray(r.SQ)&&r.SQ.length===NODES.length?r.SQ:null, by={};
 var addr=NODES.map(function(n,j){
  var v=clamp(+(sq?sq[j]:n.sq)||0,0,10), c=1-v/10;
  return by[n.i]={i:n.i, key:n.k, b:n.b, sq:v, amp:c*c, hz:hz[n.i]};});
 var rung=function(list){return (list||[]).map(function(o){
  var ids=sonifyPatternIds(o), m=chordMean(ids,by);
  return {kind:o.kind, nm:o.nm, key:sonifyPatternKey(o), ids:ids, amp:m.amp, hz:m.hz};});};
 return {torus:torusField(r.seats.map(function(s){return s.weight;}),r.seats.map(function(s){return s.ig;})),
  aura:auricField(r).aura, mode:CHORD_MODE, addr:addr,
  hz:chordMean(addr.map(function(x){return x.i;}),by).hz,
  sabs:rung(r.sabs), cxs:rung(r.cxs), hys:rung(r.hys), sups:rung(r.sups)};}

/* THE AURA BANDS, rules 326 and 327. Each seat's band is its share of openness:
   o = 1 - resistance, p = o / sum(o), thickness = T x p, T = BAND_T_PER_LEVEL x
   the aura's level. Seven seats normalised together, never seven separate
   rings. The weakest seat, the least open, is innermost against the body; ties
   run the lower seat outside. No minimum width: a thin share is drawn as thin
   as it is, and a seat with no share draws nothing. A seat with no data (res
   null, NaN or not a number) has no band and is never read as 0: the shares are
   over the seats that are known. Nothing open at all is no aura. Sofia comes
   out near equal, 13.8 to 14.6 percent each, and that is the true answer for
   a person whose seats all carry little: it ships as it is.

   res is seven numbers, root first, resistance 0 to 1 (seatRows()[k].weight,
   or null where the seat's integrity is unmeasured). level is
   auricField(r).aura.level. These are pure, read nothing and write nothing,
   and are additive: aura.weights and aura.level are as they were. T is in the
   units of the approved comp's own figure (496 high); the drawing scales it to
   its figure. */
var BAND_MODEL=1, BAND_T_PER_LEVEL=12;
function bandShares(res){
 var open=[], known=[], sum=0, unk=0, k, v;
 for(k=0;k<7;k++){
  v=res?res[k]:null;
  if(typeof v!=='number'||!isFinite(v)){open[k]=null; known[k]=false; unk++; continue;}
  v=clamp(v,0,1); open[k]=1-v; known[k]=true; sum+=open[k];}
 return {open:open, known:known, unknown:unk, complete:unk===0, sum:sum, none:!(sum>0),
  share:open.map(function(o){return o===null?null:(sum>0?o/sum:0);})};}
function bandStack(res,level){
 var s=bandShares(res), T=BAND_T_PER_LEVEL*clamp(+level||0,0,1);
 if(s.none)return {shares:s, T:T, insideOut:[], paintOrder:[]};
 var idx=[0,1,2,3,4,5,6].filter(function(k){return s.known[k]&&s.share[k]>0;})
  .sort(function(a,b){return s.open[a]-s.open[b]||b-a;});
 var io=idx.map(function(k){return {k:k, share:s.share[k], t:T*s.share[k]};});
 return {shares:s, T:T, insideOut:io, paintOrder:io.slice().reverse()};}

/* THE TORUS FROM THE SAME SEAT STATE, Avatar R14 item TR1. The aura bands and
   the torus are generated from the one reading: the seat power that already
   shapes the torus (torusField's s[k] = g x (.35 + .65 x ig)) sets how far the
   return wall of the loop swings out at that seat, R14's (.90 + .10 x power), and
   the seat's share of openness (bandShares) sets how bright its tracers burn,
   R14's (.14 + .48 x share). A separate function, so torusField and its
   formulas are as they were. A seat with no share (no data) has no tracer
   (null), never 0.5 and never 0. There is no left and right in the data, so
   nothing here is lopsided. tor is torusField's result, sh is bandShares'. */
function torusSeatMod(tor,sh){
 var ret=[], tr=[], k, p, s;
 for(k=0;k<7;k++){
  p=tor&&typeof tor.s[k]==='number'?clamp(tor.s[k],0,1):null;
  ret[k]=p===null?1:.90+.10*p;
  s=sh&&sh.share?sh.share[k]:null;
  tr[k]=typeof s==='number'&&isFinite(s)?.14+.48*s:null;}
 return {ret:ret, tracer:tr};}

/* THE STAGE READ. The Avatar's centre stage asks one function for everything it
   draws, and this is it: chordOf, auricField, torusField (through chordOf),
   charLit and addrField, folded into one object and nothing else. Added 21
   December for BUILD_PLAN step 6 of the Avatar round 3. No arithmetic of its
   own and no constant: every field is one of those five answered for r, so a
   surface that draws from it can only disagree with the engine by dropping a
   field. Derived from a compute() result every time and never stored. Unread
   is null. Reads, never writes: compute() and CQ are not touched.

     cq        r.CQ, 0 to 100, with answered and of from cqSuff: a stage that
               must not show a number before all the laws are in asks answered
     lit[k]    charLit(k, CQ/100), seat k root first: how lit the seat is, which
               is also charSeatState's open for the seven
     open[k]   auricField(r).seats[k].open, the seat's own openness, which the
               aura's band colour strength reads
     weights   the aura's share per seat, auricField(r).aura.weights, summing
               to 1 (all zero when nothing is open); NOT a seat's charge
     aura      auricField(r).aura, whole
     torus     torusField of the seven seat weights and integrities
     hz        ahsOf(ahsSc(r)).hz rounded, the Hz the right panel prints, null
               without a signature. chordHz is chordOf(r).hz, the power
               weighted mean of the 112 tones, a different number on purpose
     bands     bandStack(resistance per seat, aura.level): the rule 326 aura bands,
               a seat with no measured integrity left out
     addr      addrField(), the 112 in address order, and nodes its length */
function stageRead(r){
 if(!r||r.unread)return null;
 var ch=chordOf(r), af=auricField(r), c=clamp((+r.CQ||0)/100,0,1), su=cqSuff(r),
  sc=ahsSc(r), ah=sc?ahsOf(sc):null, ad=addrField(), lit=[], open=[], k;
 for(k=0;k<7;k++){lit[k]=charLit(k,c); open[k]=af.seats[k].open;}
 var res=r.seats.map(function(x){return x.ig===null||x.ig===undefined?null:x.weight;});
 return {cq:+r.CQ, answered:su.answered, of:su.of, lit:lit, open:open,
  bands:bandStack(res,af.aura.level),
  weights:af.aura.weights, aura:ch.aura, torus:ch.torus, chord:ch,
  hz:ah&&typeof ah.hz==='number'?Math.round(ah.hz):null, chordHz:ch.hz,
  addr:ad, nodes:ad.length};}

/* THE TORUS OSCILLATES, AND VITALITY SETS HOW. Round PE: "its oscillation, a
   breathing of radius and a slow wave along its height, has an amplitude and a
   rate driven directly by the Vitality reading", the one the left menu prints,
   r.X in compute(): what is left after apathy and the shadow weight, 0 to 1,
   and the shadow weight is the seven seats' own charge, so it rises as the
   seats clear. Higher vitality is a stronger, quicker oscillation and low
   vitality is a weak, flat one.

   THE MAPPING, ALL OF IT, so nothing in the renderer chooses a number:

     amp    the fraction of its radius the torus swings by, .004 at no vitality
            and .086 at full: a flat tube against a visible breath. Linear in
            vitality, so a reading half way up swings half way up.
     rate   cycles a second, .06 at none (one breath in seventeen seconds, a
            held still) to .32 at full (one in a little over three).
     wave   the share of the swing that is the wave along the height, and the
            rest is the breath of the whole radius at once: .45. Both ride the
            one phase, which the caller accumulates from rate so that a rate
            that eases never makes the picture jump.
     length the wavelength of the wave along the height, in figure units, 1.7:
            a bit more than one wave between the feet and the head, so the
            tube reads as a slow swell travelling up it and never as a ripple.

   charOscAt returns the multiplier on the radius at height y, y being figure
   units with the head near -1 and the feet near 1, at the given phase in
   cycles. It is 1 plus the swing, so it never goes negative: the largest swing
   there is is .086.

   THE WAVE RAN THE WRONG WAY UNTIL 11 DECEMBER. It was sin(phase - y/len):
   with the head at negative y the crest sits at y = len*(phase - 1/4), so as
   the phase grew the crest moved toward positive y, down to the feet. Lance:
   the flow goes up the spine and exits at the crown. It is phase + y/len now
   and the crest climbs. Every surface that draws the torus shows the change.

   az AND turb ARE OPTIONAL, and a caller that passes three arguments gets the
   shape above exactly. az is the azimuth round the body's axis, in radians:
   the wave's phase advances one turn per wavelength, so the swell climbs as a
   helix instead of the whole ring swelling at once. turb is torusField's
   turbulence, 0 to 1: two sines at golden ratio rates so the pattern never
   settles into a beat, deterministic so the engine stays pure and the gate
   reproducible, exactly zero for a clear chain, and at most half the
   oscillation's own amplitude, so the worst swing is 1.5 x .086 of the
   radius, inside the renderer's .3 to 1.4 clamp. */
var CHAR_OSC_AMP0=.004, CHAR_OSC_AMP1=.086, CHAR_OSC_RATE0=.06, CHAR_OSC_RATE1=.32;
var CHAR_OSC_WAVE=.45, CHAR_OSC_LEN=1.7;
function charOscillation(vit){
 var v=clamp(+vit||0,0,1);
 return {amp:CHAR_OSC_AMP0+(CHAR_OSC_AMP1-CHAR_OSC_AMP0)*v,
  rate:CHAR_OSC_RATE0+(CHAR_OSC_RATE1-CHAR_OSC_RATE0)*v,
  wave:CHAR_OSC_WAVE, len:CHAR_OSC_LEN};}
function charOscAt(o,y,phase,az,turb){
 var br=Math.sin(phase*Math.PI*2), wv=Math.sin((phase+y/o.len)*Math.PI*2-(az==null?0:az));
 var t=clamp(+turb||0,0,1), jit=0;
 if(t>0)jit=t*.5*Math.sin(2*Math.PI*(phase*2.618+y*2.3))*Math.sin(2*Math.PI*(phase*1.618-y*3.7));
 return 1+o.amp*((1-o.wave)*br+o.wave*wv+jit);}

/* THE HEAT MAP, the body coloured by how much charge it carries. seatMean is
   the seven seat means over ten root first (seatField), and k is a seat
   position, 0 the root to 6 the crown, which may be fractional: the answer
   between two seats is a straight line between theirs, so the heat is smooth
   across the body and never steps at a seat boundary. charHeatT turns a mean
   charge into the 0 to 1 the ramp is read at, full heat at a seat mean of .6
   because the heaviest seat in the roster, Tomas's root, sits at .69, and a
   ramp that tops out at 1 would read the whole roster as lukewarm. */
var CHAR_HEAT_FULL=.6;
function charSeatMean(means,k){
 k=clamp(k,0,6);var i=Math.min(5,k|0),f=k-i;
 return (means[i]||0)*(1-f)+(means[i+1]||0)*f;}
function charHeatT(v){return clamp((+v||0)/CHAR_HEAT_FULL,0,1);}

/* The names above are added to what export.js left, and only in node. In a
   browser there is no module and every one of these is already a global. */
if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{addrField:addrField, seatField:seatField, charAddrName:charAddrName,
  charLit:charLit, charGrow:charGrow, charCohWord:charCohWord, charSeatState:charSeatState,
  /* auricField was left off this list while it had no caller, so no gate
     could reach it either. It has one since 11 December, the drawn aura. */
  auricField:auricField,
  charOscillation:charOscillation, charOscAt:charOscAt, charSeatMean:charSeatMean, charHeatT:charHeatT,
  CHAR_OSC_AMP0:CHAR_OSC_AMP0, CHAR_OSC_AMP1:CHAR_OSC_AMP1, CHAR_OSC_RATE0:CHAR_OSC_RATE0, CHAR_OSC_RATE1:CHAR_OSC_RATE1,
  CHAR_HEAT_FULL:CHAR_HEAT_FULL,
  CHAR_SEAT_LO:CHAR_SEAT_LO, CHAR_SEAT_FULL:CHAR_SEAT_FULL, CHAR_GROW_S:CHAR_GROW_S});
 /* the 11 December physics, in its own block so the list above, which the
    auric wire branch is also appending auricField to, merges without a
    conflict. auricField is named here too, for the gate; the two assigns
    write the same function. */
 Object.assign(module.exports,{torusField:torusField, torusIntensity:torusIntensity, torusShapeAt:torusShapeAt,
  torusRadiusAt:torusRadiusAt, torusSeatMod:torusSeatMod, auricField:auricField, auraAt:auraAt, chordOf:chordOf,
  CHAR_SEAT_Y:CHAR_SEAT_Y, CHAR_POLE_FEET:CHAR_POLE_FEET, CHAR_POLE_CROWN:CHAR_POLE_CROWN,
  TORUS_BLOCK:TORUS_BLOCK, TORUS_IG0:TORUS_IG0, TORUS_EPS:TORUS_EPS, TORUS_RHO:TORUS_RHO,
  TORUS_REACH_FLOOR:TORUS_REACH_FLOOR, TORUS_V_FLOOR:TORUS_V_FLOOR, TORUS_PULL:TORUS_PULL,
  AURA_P:AURA_P, AURA_CROWN_B:AURA_CROWN_B, AURA_R:AURA_R, AURA_TOP0:AURA_TOP0});
 /* the chord's amplitude and tone half, 12 December, its own block for the
    same reason the block above has one */
 Object.assign(module.exports,{chordHz:chordHz, chordMean:chordMean, CHORD_MODE:CHORD_MODE});}
