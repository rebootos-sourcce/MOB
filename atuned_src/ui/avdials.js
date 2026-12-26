/* ============================================================
   THE ENERGY DIALS, 21 November (energy-dials-wired-21nov). Vitality,
   Awareness, Will and Radiance as four radial dials in the Avatar page's
   top left corner, the cell avHero kept empty once the question moved to
   the Source AI corner (avSides, "The first slot is kept, empty"). That
   corner was the one dead zone on the page: the Source AI card stood top
   right with nothing level with it on the left, which is the asymmetric
   dead space his Dashboard ruling of 14 November names. Energy now mirrors
   Source AI across the ring, both cards the height of the taller, and the
   release and embody boxes sit level under them as before.

   Approved twice before it was wired: the look is round 3 of the dials
   mockup (the figure rides the tip of the arc, the icon and the word sit
   inside the ring, no line under the tile), the motion is Study 1, Breath.
   His three notes on top, his words:

   1. "Make their speeds a little variable so they're not all going at the
      same time, so they feel like they have a little bit of identity of
      their own." Each dial breathes on its own period, AVD_PERIOD below.
   2. "I want that gradient to get more vibrant towards the end." The last
      stretch of the arc gains saturation, not only light, avdShade.
   3. "These should fit on two, and they should fit perfectly to the left
      and right column." Two rows of two, head.html ".avd-grid". The review
      strip of rest, hovered and pressed in the mockup was for review only
      and is not here.

   Every figure is the registry's: the arc fills pct(kind) and the pill
   prints fmtPct(kind) at rest, the same two calls the rail's bars make
   (ui/ui.js, #keylo), so the dial and the bar can never print different
   numbers for one reading.

   A PRESS DOES NOT OPEN THE READING HERE, though the rail's bar does. The
   bar's press is the delegated .kb[data-q] handler in ui/ui.js, which paints
   the drill into Selection, and Selection is hidden on this page: Become
   stands in its place (head.html, tests/dashavatar.js "Become shows and
   Selection does not"). Wired the same way, the dial was measured opening a
   drill nobody could see, a button that does nothing. So a press here is
   Study 1's held inhale and nothing else, and the meaning is the one
   tooltip's, on hover, tap and focus, the "unpack every symbol" rule.
   ============================================================ */
/* word, field on the reading, icon, pct kind, colour. The three take their
   element's colour, round OT: "Vitality to me is energy. Energy is yellow.
   Awareness is Indigo will is blue." Radiance is drawn in light, the ink
   warmed by Solar, the r1 review's reading of round RZ, as the rail draws it. */
var AVD_K=[
 ['Vitality','X','vitality','vitality',function(){return seatCol('Solar');}],
 ['Awareness','Y','awareness','awareness',function(){return seatCol('3rd Eye');}],
 ['Will','Z','will','will',function(){return seatCol('Throat');}],
 ['Radiance','radiance','rad','radiance',function(){return avdMix(avdTok('--ink','#EFEDE8'),seatCol('Solar'),.14);}]];
/* the live dials, one record per press of renderAvatar, and the key of the
   last reading whose fill was played, so a repaint that changes nothing
   (a click elsewhere on the page, a drill opening) lands on the end state
   and breathes, instead of replaying the fill on every render */
var AVD={dials:[], raf:0, last:0, played:null, io:null, vis:false, wait:false};

/* ---------------- colour ---------------- */
/* a token read off the live sheet, so the four lightings and Punch carry the
   arc: seatCol already answers per lighting, and the dark end of the arc is
   mixed toward the page's own ground, not toward a fixed black */
function avdTok(k,dflt){
 var v=''; try{v=getComputedStyle(document.body).getPropertyValue(k).trim();}catch(e){}
 return /^#[0-9a-f]{6}$/i.test(v)?v:dflt;}
function avdHex(h){h=String(h||'').replace('#','');
 if(h.length===3)h=h.replace(/(.)/g,'$1$1');
 return /^[0-9a-f]{6}$/i.test(h)?[0,2,4].map(function(i){return parseInt(h.substr(i,2),16);}):null;}
function avdMix(a,b,t){var x=avdHex(a), y=avdHex(b); if(!x||!y)return a;
 return '#'+x.map(function(v,i){var n=Math.round(v+(y[i]-v)*t).toString(16);return n.length<2?'0'+n:n;}).join('');}

/* ---------------- geometry ---------------- */
/* the 270 degree track, radius 48 in a 120 box, starting at 135 degrees,
   round 3's own numbers */
var AVD_R=48, AVD_C=2*Math.PI*AVD_R, AVD_L=AVD_C*.75;

/* ---------------- the breath ---------------- */
/* EACH DIAL ITS OWN BREATH, his note 1. Study 1 ran all four on one period,
   Vitality's, the rate engine/charfield.js charOscillation gives the Field's
   torus (Diane's 24 is 8.17 seconds a breath), and staggered only where each
   began, so the four still marched in step. Now:

   Vitality keeps the torus's period exactly, so the dial and the Field still
   breathe as one.

   The other three are scaled off it by their own reading, through the same
   charOscillation: (Vitality's rate over the dial's own rate) to the power
   .3. A higher reading breathes a little faster, which is what the torus
   already does with Vitality, and the power keeps it "a little": Diane's
   Awareness of 64 runs 0.83 of Vitality's period, where the bare rate would
   run it at 0.54, nearly twice as fast, which reads as a different animal and
   not a different temperament.

   A small fixed signature on top, AVD_ID, because a period read off the
   reading alone puts two equal readings in lockstep for ever, and a roster
   profile with two dials at one figure is not rare. 3.5 to 6 percent apart is
   enough that any two drift a whole breath out of phase inside a few
   minutes, and too little to notice as a rate of its own. */
var AVD_ID=[1,1.035,.965,1.06];


/* ---------------- markup ---------------- */
var AVD_UID=0;
/* the figure and its percent sign, the sign set smaller as round 3 sets it.
   The unread dash has no sign. */
function avdNum(t){t=String(t);return /%$/.test(t)?t.slice(0,-1)+'<small>%</small>':esc(t);}

function avdSetS(el,k,v){var c=el._avs||(el._avs={});if(c[k]===v)return;c[k]=v;el.style[k]=v;}
function AvDial(el,v,txt,P){var s=this;s.el=el;s.val=v;s.txt=txt;s.P=P;s.f=0;
 s.m=el.querySelector('[data-avdm]');s.glow=el.querySelector('.avd-glow');
 s.tw=el.querySelector('.avd-tw');s.pill=el.querySelector('.avd-v');
 s.fill=null;s.down=false;s.sigh=0;s.t0=0;s.lastArc=-1;s.lastNum=null;}
/* writes, each skipped when nothing moved */
AvDial.prototype.arc=function(f){f=Math.max(0,f);
 var q=f>0?Math.round((f*AVD_L+AVD_C/60)*20)/20:0; if(q===this.lastArc)return; this.lastArc=q;
 this.m.setAttribute('stroke-dasharray',q.toFixed(2)+' '+AVD_C.toFixed(2));};
AvDial.prototype.tip=function(f){var a=(270*Math.max(0,f)).toFixed(2);
 avdSetS(this.tw,'transform','rotate('+a+'deg)');
 avdSetS(this.pill,'transform','translate(-50%,-50%) rotate(-'+a+'deg)');};
/* the figure never prints past the reading, even when the arc overshoots,
   and at rest it is fmtPct's own text, so it is the registry's figure */
AvDial.prototype.num=function(f,rest){
 var t=rest?this.txt:(f<=0?PCT_DASH:Math.round(Math.min(f,this.val)*100)+'%');
 if(t===this.lastNum)return; this.lastNum=t; this.pill.innerHTML=avdNum(t);};
AvDial.prototype.end=function(){this.f=this.val;this.fill=null;this.sigh=0;
 this.arc(this.val);this.tip(this.val);this.num(this.val,true);
 avdSetS(this.glow,'opacity','0.550');avdSetS(this.glow,'transform','none');};


