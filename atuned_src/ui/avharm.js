/* ============================================================
   HARMONICS, IN FULL. AVF-16, AVF-17 and AVF-18, Stage 3b of the Avatar
   build, 5 December. Stage 3a (AVF-14) gave the signature its first screen,
   the composite in whole hertz and the seven seat tones, and said in its own
   comment what it left: "The number, the delta from the last milestone, the
   glyph and the timeline are AVF-16, Stage 3b, and are not here." This file
   is that, plus the Play press (AVF-17) and Source AI's milestone lines and
   one door forward (AVF-18). avHarmHTML moved here from ui/avatarui.js with
   it, so the Harmonics view has one file and avatarui.js only routes to it.

   NOTHING HERE STORES A SECOND HISTORY. The frames are avatarTimeline's
   readings (engine/avatar.js), each replayed off its own row's sc through
   ahsOf (engine/harmonic.js), plus the reading on the screen now. A row
   written before the signature existed has no sc and is not a frame, the
   same not-recorded rule the engine keeps, and nothing back fills it.

   PAGE MEMORY ONLY: which frame is shown, whether a sound is playing, and
   which door a person said Not now to. None of it reaches the record or the
   browser store, so a reload opens on Now with the door back, which is what
   "it does not come back that session" means and no more.
   ============================================================ */
var AVH={at:null, fr:[], tl:[], seq:0, on:false, ac:null, master:null, voices:[], end:0, no:{}, who:''};

/* ---------------- the frames ----------------
   One frame a saved reading that carries a signature, in the timeline's own
   order, then Now. When the latest saved row already is the reading on the
   screen, which is the usual case because snapshot() writes a row at every
   commit and release, that row IS Now and is not drawn twice. Otherwise Now
   is its own stop, and its move from the last row is held to the same two
   guards avatarTimeline keeps for rows: the same algorithm and the same CQ
   arithmetic, and one hertz or more at display resolution. */
function avhFrames(st){
 var p=CURP||null, tl=(p&&typeof avatarTimeline==='function')?avatarTimeline(p,Date.now()):[];
 var H=(p&&p.history)||[], out=[];
 tl.forEach(function(x){
  if(x.type!=='reading'||x.hz==null)return;
  var row=H.filter(function(h){return h&&h.t===x.id;})[0], s=row?ahsOf(row.sc):null;
  if(s)out.push({t:x.t, m:row.m, sig:s, hz:s.hz, dHz:x.dHz, now:false});});
 var sc=(st&&st.r&&!st.r.unread)?ahsSc(st.r):null, now=sc?ahsOf(sc):null;
 if(now){
  var last=out[out.length-1];
  if(last&&last.sig.fp===now.fp&&last.m===CQ_MODEL)last.now=true;
  else{
   var d=null;
   if(last&&last.sig.alg===now.alg&&last.m===CQ_MODEL){
    var dd=Math.round((now.hz-last.hz)*100)/100; if(Math.abs(Math.round(dd))>=1)d=dd;}
   out.push({t:null, m:CQ_MODEL, sig:now, hz:now.hz, dHz:d, now:true});}}
 return {fr:out, tl:tl};}
/* the frame on the screen: the one picked on the strip, or the last */
function avhIdx(){
 var n=AVH.fr.length; if(!n)return -1;
 return (AVH.at===null||AVH.at<0||AVH.at>=n)?n-1:AVH.at;}
function avhPast(){var i=avhIdx(); return i>=0&&!AVH.fr[i].now;}
/* when a frame was, in the record page's own words for a date (recWhen,
   ui/record.js), so a milestone reads the same here as it does there */
function avhWhenNm(f){
 if(!f)return '';
 if(f.now)return 'Now';
 return (typeof recWhen==='function')?recWhen(f.t):String(f.t).slice(0,16).replace('T',' ');}
function avhWhenSay(f){return f.now?'now':'on '+avhWhenNm(f);}
/* the timeline items between a frame and the one before it, readings left
   out because those are the frames themselves */
function avhBetween(i){
 if(i<1)return [];
 var a=Date.parse(AVH.fr[i-1].t), f=AVH.fr[i], b=f.t?Date.parse(f.t):Infinity;
 return AVH.tl.filter(function(x){var t=Date.parse(x.t); return x.type!=='reading'&&t>a&&t<=b;});}

/* ---------------- the stage, rewound ----------------
   AVF-35, 10 December: a past stop on the strip rewound the number and
   nothing beside it, so the Point section in the left rail went on
   printing today's charge under a signature from November.

   WHAT A ROW CAN REWIND IS WHAT IT KEPT, and a row keeps seven clear
   shares (sc, snapshot in engine/schema.js) and nothing per address. A
   point's clear share is seatRows' open, one less its weight
   (engine/compute.js), so the weight at each of the seven comes back off
   the row exactly, to the three places the row rounds it to: the Point
   section's Charge, and the size of each of the seven points on the figure
   (avFigPts), both read r.seats[].weight and nothing else of the reading.
   What a row never kept is not rebuilt: the stories under a mask, which
   address is held, a seat's cleared share. Those are taken off the
   synthetic reading and its areas, so a renderer reading one finds nothing
   rather than finding today's value standing in for November's, and the
   Point section prints its dash for them.

   A NEW, NARROW OBJECT AND NEVER A COPY OF r. A copy would carry every
   live field the row did not keep, and a renderer reading one of those
   would draw today under a past date with nothing to say so. Nothing here
   writes: not W, not S, not CURP, not the live r, which the caller still
   holds and gets back the moment the strip is on Now. */
function avhFrameR(sig){
 if(!sig||!Array.isArray(sig.comps))return null;
 var seats=[];
 sig.comps.forEach(function(c){
  var b=PMBANDS.filter(function(x){return x.k===c.k;})[0];
  if(b&&typeof c.sc==='number')seats.push({seat:b.b, weight:Math.round((1-c.sc)*1000)/1000, open:c.sc});});
 return seats.length===sig.comps.length?{seats:seats, unread:false, past:true}:null;}
/* the state the page draws, at the frame the strip shows: st itself on
   Now, on any other view, and for a reading nobody has made */
function avhStage(st){
 if(typeof AV==='undefined'||AV.sub!=='harm'||!st||!st.r||st.r.unread||!avhPast())return st;
 var f=AVH.fr[avhIdx()], r=avhFrameR(f.sig); if(!r)return st;
 var o={}, k; for(k in st)o[k]=st[k];
 o.areas={}; for(k in st.areas){var a={}, j; for(j in st.areas[k])a[j]=st.areas[k][j]; a.held=null; a.pct=null; o.areas[k]=a;}
 o.r=r; o.past=f;
 return o;}
/* THE STAGE ON THIS VIEW, AVF-35, 11 December. The seam above rewound the
   Point section only, because the figure and the mask hero were drawn on
   Becoming alone: avRing makes the one .avh-figslot avFigMount looks for,
   and this view drew none, so tests/avharm.js had to ask avFigPts directly
   at a past frame because nothing on the page drew it. This is the same
   two halves avHero stands, the lens on the left and the masks on the
   right, and both are fed the frame the strip shows: avFigMount reads the
   seven points through avhStage, and avMaskStage is handed avhStage's
   narrow reading, which says past and nothing per mask, so the hero draws
   its not-recorded grid and a dash rather than today's stories under a
   November date. No ring and no satellites here: a satellite says story
   written and held, which a row never kept, and its press picks a seat for
   the Becoming view this one is not. The lens is the figure alone. */
function avhStageHTML(st){
 if(!AV_FIG_SHOWN||!st)return '';
 var at=avhStage(st);
 return '<div class="avs-stage avhm-stage'+(at.past?' avhm-was':'')+'" style="--c:'+seatCol(st.seat)+';--av-disc:'+avDisc()+'">'
  +'<div class="avs-half avs-fighalf"><div class="avhm-lens"><div class="avh-figslot"></div></div></div>'
  +'<div class="avs-half">'+avMaskStage(at)+'</div></div>';}

/* ---------------- the glyph ----------------
   AVF-16: "The persistent glyph is shape only, with no number: a one-stroke
   Lissajous from the two strongest components, ratio capped at 7, drawn as
   a ring, and a dotted ring when there is nothing to draw." It is the
   Harmonics pill's own glyph, which is the page's centre axis in the header,
   between the person being released and the person becoming, and it is
   always the reading now, whichever frame the strip shows below it.

   THE RATIO is the nearest p over q to the two tones' own ratio with both
   at most AVH_GLYPH_CAP, reduced. The seven anchors run 396 to 963 Hz, so it
   is never above 963/396, and the two strongest landing on one tone cannot
   happen because each point has its own.

   THE PHASE IS NOT A ROUND FRACTION OF PI, on purpose. x=sin(pt+phi) and
   y=sin(qt) folds into an open arc traced twice whenever phi is a multiple
   of pi over 2q, which drew 2:1 as a parabola on the first cut, a line and
   not a ring. AVH_GLYPH_PHI sits between those, so every ratio closes; a
   1:1 keeps a quarter turn and is a circle. */
var AVH_GLYPH_CAP=7, AVH_GLYPH_PHI=1.1, AVH_GLYPH_R=5.4, AVH_GLYPH_N=120;
var AVH_RING='<circle cx="12" cy="12" r="9.2"/>', AVH_DOTS='<circle cx="12" cy="12" r="9.2" stroke-dasharray="1.6 2.4"/>';
function avhRatio(r){
 var best=[1,1], err=Infinity;
 for(var q=1;q<=AVH_GLYPH_CAP;q++)for(var p=1;p<=AVH_GLYPH_CAP;p++){
  var e=Math.abs(p/q-r); if(e<err-1e-12){err=e; best=[p,q];}}
 var g=function(a,b){return b?g(b,a%b):a;}, k=g(best[0],best[1]);
 return [best[0]/k,best[1]/k];}
function avhGlyph(sig){
 if(!sig||!Array.isArray(sig.comps))return AVH_DOTS;
 var C=sig.comps.slice().sort(function(x,y){return y.p-x.p;});
 if(C.length<2||!(C[0].p>0))return AVH_DOTS;
 /* one point sounding alone has no second tone to beat against: a circle */
 if(!(C[1].p>0))return AVH_RING+'<circle cx="12" cy="12" r="'+AVH_GLYPH_R+'"/>';
 var hi=Math.max(C[0].hz,C[1].hz), lo=Math.min(C[0].hz,C[1].hz), pq=avhRatio(hi/lo);
 var ph=pq[0]===pq[1]?Math.PI/2:AVH_GLYPH_PHI, d='';
 for(var i=0;i<=AVH_GLYPH_N;i++){
  var t=i/AVH_GLYPH_N*2*Math.PI;
  d+=(i?'L':'M')+(12+AVH_GLYPH_R*Math.sin(pq[0]*t+ph)).toFixed(2)+' '+(12+AVH_GLYPH_R*Math.sin(pq[1]*t)).toFixed(2);}
 return AVH_RING+'<path d="'+d+'Z"/>';}
/* the reading now, for the pill: the header is drawn before the view */
function avhGlyphNow(st){
 var sc=(st&&st.r&&!st.r.unread&&typeof ahsSc==='function')?ahsSc(st.r):null;
 return avhGlyph(sc?ahsOf(sc):null);}

/* ---------------- the next door ----------------
   AVF-18: "The next action is one door: avatarRank's top eligible item, or
   the ritual due today." The top eligible item is the first of the page's
   own release order (st.first, avQueueAll, which is avatarRank over every
   address the avatar pulls that still holds charge), so this door and the
   Release first card can never name two different things. The ritual is
   second: a release is the act this page is built around, and a ritual due
   today is still offered when nothing is held. Which comes first when both
   are there is the team's pick.

   NOT NOW WRITES NOTHING. The key goes into page memory and the door is not
   offered again for that item until the page is reloaded. */
function avhRitDue(){
 try{
  if(typeof ritPlans!=='function'||typeof pracDay!=='function')return null;
  var today=pracDay(Date.now()), R=(CURP&&CURP.rituals)||[];
  return ritPlans().filter(function(p){
   if(!ritActive(p,today)||!ritDue(p,today))return false;
   var k=ritKey(p.steps);
   return !R.some(function(x){return x&&Array.isArray(x.steps)&&ritKey(x.steps)===k&&pracDay(x.t)===today&&ritIsDone(x);});})[0]||null;
 }catch(e){return null;}}
function avhNext(st){
 if(typeof showOnly==='function'&&showOnly())return null;
 var n=st&&st.first&&st.first[0];
 if(n){var k='rel:'+n.i; if(!AVH.no[k])return {k:k, nm:'Release '+avTagNm(n.k), c:seatCol(n.b), i:n.i};}
 var p=avhRitDue();
 if(p){var k2='rit:'+ritKey(p.steps)+':'+pracDay(Date.now());
  if(!AVH.no[k2])return {k:k2, nm:'Today\'s ritual', c:(typeof ritCol==='function'?ritCol(p):'var(--accent)'), rit:true};}
 return null;}

/* ---------------- the view ---------------- */
var AVH_PLAY='<path d="M9 7.2v9.6l7.6-4.8z"/>', AVH_STOP='<rect x="8" y="8" width="8" height="8" rx="1.2"/>';
var AVH_INFO='<circle cx="12" cy="12" r="9.2"/><path d="M12 11v5.4"/><circle cx="12" cy="7.8" r=".6"/>';
function avHarmHTML(st){
 var F=avhFrames(st); AVH.fr=F.fr; AVH.tl=F.tl;
 var i=avhIdx();
 /* THE BLANK STATE MIRRORS BECOMING'S, 11 December, the 6 December review:
    nothing read put one line of type on an empty page, where Becoming on the
    same profile shows the figure with its points dotted and the mask's grid
    unfilled, the shape a reading will fill. So the stage stands here too,
    unread, and the card carries the glyph's own dotted ring, the one the pill
    already wears for a reading nobody has made, over the line. */
 if(i<0)return avhStageHTML(st)+'<section class="av-card avhm avhm-none" aria-label="Harmonics">'
  +avSvg(AVH_DOTS,'avhm-g0')+'<p class="avr-none" data-say="empty">Answer the questions or write a story, and your harmonic signature shows here.</p></section>';
 var f=AVH.fr[i], sig=f.sig, past=!f.now;
 var tot=sig.comps.reduce(function(a,c){return a+c.p;},0)||1;
 var rows=sig.comps.map(function(c){
  var b=PMBANDS.filter(function(x){return x.k===c.k;})[0]; if(!b)return '';
  return '<li class="avhm-r" style="--c:'+seatCol(b.b)+';--w:'+(c.p/tot*100).toFixed(1)+'%">'
   +'<svg viewBox="0 0 24 24" aria-hidden="true">'+(SEATGLYPH[b.b]||SEATGLYPH._)+'</svg>'
   +'<span class="avhm-nm">'+esc(b.nm)+'</span><span class="avhm-bar" aria-hidden="true"></span>'
   +'<span class="avhm-hz"'+unpAttr('seat tone',null,b.nm)+'>'+Math.round(c.hz)+' Hz</span></li>';}).join('');
 /* the move, in --mid ink, signed, no arrow and no green or red: a lower
    number is not a worse person, it is a sound centred lower */
 var dl=(typeof f.dHz==='number')?'<p class="avhm-d" data-say="value">'
  +'<span'+unpAttr('previous milestone',null,'Different from your previous milestone')+'>Different from your previous milestone</span>'
  +'<b>'+(f.dHz>0?'+':'−')+Math.abs(Math.round(f.dHz))+' Hz</b></p>':'';
 var can=!avhWhy(true), lab=AVH.on?'Stop':'Play';
 var play='<div class="avhm-play">'
  +'<button type="button" class="btn avhm-pb" data-avhplay aria-pressed="'+AVH.on+'"'
  +(can?unpAttr('harmonic play',null,lab):' aria-disabled="true" data-tip-k="Play" data-tip="'+esc(AVH_WHY[avhWhy(true)]||'')+'"')+'>'
  +avSvg(AVH.on?AVH_STOP:AVH_PLAY,'avhm-pi')+'<span>'+lab+'</span></button>'
  +'<span class="avhm-when" data-say="value">'+esc(avhWhenNm(f))+'</span>'
  +(past?'<button type="button" class="btn avhm-now" data-avhnow>Now</button>':'')+'</div>';
 var n=AVH.fr.length, tl='';
 if(n>=2){
  tl='<div class="avhm-tl" role="slider" tabindex="0" data-avhtl aria-label="Harmonic timeline" aria-valuemin="0" aria-valuemax="'+(n-1)
   +'" aria-valuenow="'+i+'" aria-valuetext="'+esc(avhWhenNm(f)+', '+Math.round(f.hz)+' Hz')+'"'
   +unpAttr('harmonic timeline',null,'Harmonic timeline')+'><span class="avhm-tr" aria-hidden="true"></span>'
   +AVH.fr.map(function(x,j){return '<span class="avhm-st'+(j===i?' on':'')+(x.now?' now':'')+'" style="left:'+(j/(n-1)*100).toFixed(2)+'%" aria-hidden="true"></span>';}).join('')
   +'</div>';}
 return avhStageHTML(st)+'<section class="av-card avhm'+(past?' avhm-past':'')+'" aria-label="Harmonics">'
  +'<div class="avhm-top"><span class="avhm-n" data-say="value">'+Math.round(sig.hz)+'</span><span class="avhm-u">'+unp('seat tone','Hz')+'</span>'
  +'<button type="button" class="avhm-info" data-avhinfo aria-label="What the harmonic signature is">'+avSvg(AVH_INFO)+'</button></div>'
  +dl+play+tl
  +'<ul class="avhm-list">'+rows+'</ul>'
  +avhSayHTML(i)+avhNextHTML(st)+'</section>';}
/* SOURCE AI'S LINES, AVF-18, through the one door: each line is drawn only
   if srcLineOk passes it, as a reading with nothing said, and it wears the
   mark and .src-ai together, never the mark alone, the 15 November rule.
   data-avhcite is what the line was read off, by identity. */
function avhSayHTML(i){
 if(typeof ahsSay!=='function'||typeof srcLineOk!=='function')return '';
 var f=AVH.fr[i], a=i>0?AVH.fr[i-1]:null;
 var bf={sig:f.sig, hz:f.hz, now:f.now, t:f.t, when:avhWhenSay(f)};
 var af=a?{sig:a.sig, hz:a.hz, now:false, t:a.t, when:avhWhenSay(a)}:null;
 var S=ahsSay(af,bf,f.dHz,avhBetween(i)), ctx={kind:'reading', text:'', ledger:null, target:null};
 var L=[].concat(S.observed,S.inferred,S.unknown).filter(function(o){return srcLineOk(o.line,ctx);});
 if(!L.length)return '';
 var mk=(typeof srcMark==='function')?srcMark('Source AI read these lines off your saved readings. They say what moved, never why.'):'';
 return '<div class="avhm-ai" aria-label="Source AI"><div class="avai-hd">'+mk+'<b>Source AI</b></div>'
  +L.map(function(o){return '<p class="avhm-ln src-ai" data-say="reading" role="button" tabindex="0" data-avhcite="'+esc(o.cite.join(' '))+'">'+esc(o.line)+'</p>';}).join('')+'</div>';}
function avhNextHTML(st){
 var d=avhNext(st); if(!d)return '';
 return '<div class="avhm-next" style="--c:'+d.c+'">'
  +'<button type="button" class="btn pri avhm-go" data-avhnext="'+esc(d.k)+'">'+esc(d.nm)+'</button>'
  +'<button type="button" class="btn" data-avhno="'+esc(d.k)+'">Not now</button></div>';}

/* the drill behind the info ring: what the number is, what goes into it,
   its unit and which version of the arithmetic made it. A drill the person
   opened, so its sentences are allowed here and nowhere on the surface. */
/* ON THE AVATAR IT IS THE POINT SECTION'S, ported 6 December from branch
   avatar-finish-6dec (5b296bcb). rdShell writes into Selection, which this
   tab hides, so this card opened into a 0 by 0 box from the day it shipped.
   avDrill (ui/avatarui.js) puts it on the Point section, in the left rail
   since the same day, and that rail opens on this tab. Anywhere else it is
   still rdShell's. */
function avhInfo(){
 var i=avhIdx(); if(i<0)return;
 var f=AVH.fr[i], onAv=typeof avDrill==='function'&&typeof S!=='undefined'&&S.tab===TAB.INTAKE;
 if(!onAv&&typeof rdShell!=='function')return;
 var h='<div class="pm-eye">Harmonic signature</div>'
  +'<p class="ad-p avin-p">'+unpSay('harmonic signature')+'</p>'
  +'<p class="ad-p avin-p"><b>Inputs.</b> The clear share at each of the seven points, Crown first. A point fully released counts whole and a loaded one counts less.</p>'
  +'<p class="ad-p avin-p"><b>Units.</b> Hertz. Each point\'s note comes from its point tone, and the number is the average of the seven notes, each weighted by its clear share squared.</p>'
  +'<p class="ad-p avin-p"><b>Version.</b> Algorithm '+f.sig.alg+', fingerprint '+esc(f.sig.short)+'. Two people can share a fingerprint, so it never names anyone.</p>'
  +'<p class="ad-p avin-p"><b>Shown.</b> '+esc(avhWhenNm(f))+', '+Math.round(f.hz)+' Hz.</p>';
 if(onAv)avDrill('milestone',h); else rdShell(h);}
/* A READING, the drill behind one of Source AI's lines, AVF-S3a, ported 11
   December from the 6 December branch (5b296bcb), which wrote it against the
   pill layout and stopped. The line again, wearing the mark and src-ai
   together, and each thing it was read off by name and date, off the line's
   own cite, so a person can see it was made from their record and nothing
   else. A cite nobody can name is shown as what it is rather than dropped. */
var AVH_TL_NM={first:'A first release', mark:'A mark', evidence:'Practice', outcome:'An outcome',
 log:'A practice entry', review:'Your monthly look'};
function avhItemWhen(t){return (typeof recWhen==='function')?recWhen(t):String(t).slice(0,16).replace('T',' ');}
function avhCiteNm(c){
 if(c==='now')return ['Your reading now',''];
 var m=/^([a-z]+):(.*)$/.exec(c);
 if(m&&AVH_TL_NM[m[1]]){var x=AVH.tl.filter(function(y){return y.type===m[1]&&String(y.id)===m[2];})[0];
  return [AVH_TL_NM[m[1]], x?avhItemWhen(x.t):''];}
 if(!isNaN(Date.parse(c)))return ['A saved reading', avhItemWhen(c)];
 return [c,''];}
function avhLineDrill(el){
 if(typeof avDrill!=='function'||!el)return;
 var line=el.textContent, cites=String(el.getAttribute('data-avhcite')||'').split(' ').filter(Boolean);
 if(typeof srcLineOk==='function'&&!srcLineOk(line,{kind:'reading', text:'', ledger:null, target:null}))return;
 var mk=(typeof srcMark==='function')?srcMark('Source AI read this line off your saved readings. It says what moved, never why.'):'';
 avDrill('reading','<div class="avai-hd">'+mk+'<b>Source AI</b></div>'
  +'<p class="avin-p src-ai">'+esc(line)+'</p>'
  +'<p class="avin-h">Read from</p>'
  +(cites.length?'<ul class="avin-list">'+cites.map(function(c){var n=avhCiteNm(c);
    return '<li><span>'+esc(n[0])+'</span><i>'+esc(n[1])+'</i></li>';}).join('')+'</ul>'
   :'<p class="avin-p">Nothing on the record. That is what the line says.</p>'));}

/* ---------------- the strip ----------------
   Scrubbing writes nothing and is silent: it stops a sound that is
   playing, because a sound of one frame under the number of another is a
   lie, and it says nothing through status, because moving along a line is
   not news. */
function avhAt(j){
 var n=AVH.fr.length; if(n<1)return;
 j=Math.max(0,Math.min(n-1,j));
 if(j===avhIdx())return;
 avhStop('scrub');
 AVH.at=(j===n-1)?null:j;
 renderAvatar();
 var tl=document.querySelector('#avbody [data-avhtl]'); if(tl)tl.focus();}
/* a frame other than now is shown: every control that would write says so
   and does nothing. Caught on the way down, before the control's own
   handler, so no writer needs to know this page has a past. */
/* a mask's sign is here since AVF-35, and picking one writes CURP.ui
   (uiSet), so it waits for Now like every other writer */
/* and the two names are the right rail's since 11 December, guarded there
   by avhGuard on each rail host avBind is run on */
var AVH_WRITES='[data-avhnext],[data-avmask],.avi button,.avi input,.avi textarea,.avi-ed button';
function avhGuard(host){
 if(host.__avhGuard)return; host.__avhGuard=true;
 host.addEventListener('click',function(e){
  if(AV.sub!=='harm'||!avhPast())return;
  var el=e.target&&e.target.closest&&e.target.closest(AVH_WRITES); if(!el)return;
  e.preventDefault(); e.stopPropagation();
  status('Showing '+avhWhenNm(AVH.fr[avhIdx()])+'. Press Now to make changes.');},true);}
function avhBind(host,st){
 avhGuard(host);
 var q=function(s){return host.querySelector(s);};
 var pb=q('[data-avhplay]');
 if(pb)pb.onclick=function(){
  if(AVH.on){avhStop('stop'); return;}
  var f=AVH.fr[avhIdx()]; if(!f)return;
  avhPlay(f);};
 var nw=q('[data-avhnow]'); if(nw)nw.onclick=function(){avhAt(AVH.fr.length-1);};
 var inf=q('[data-avhinfo]'); if(inf)inf.onclick=avhInfo;
 /* a line is a press that opens what it was read from (avhLineDrill), by
    keyboard too, since it is a paragraph and not a button by nature */
 host.querySelectorAll('[data-avhcite]').forEach(function(ln){
  ln.onclick=function(){avhLineDrill(ln);};
  ln.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault(); avhLineDrill(ln);}};});
 var tl=q('[data-avhtl]');
 if(tl){
  tl.onkeydown=function(e){
   var i=avhIdx(), k=e.key, to=k==='ArrowLeft'||k==='ArrowDown'?i-1:k==='ArrowRight'||k==='ArrowUp'?i+1
    :k==='Home'?0:k==='End'?AVH.fr.length-1:null;
   if(to===null)return;
   e.preventDefault(); avhAt(to);};
  /* a press anywhere on the strip takes the nearest stop, so the target is
     the whole 44 pixel strip and not a dot */
  tl.onclick=function(e){
   var r=tl.getBoundingClientRect(), n=AVH.fr.length; if(!r.width||n<2)return;
   avhAt(Math.round(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*(n-1)));};}
 var go=q('[data-avhnext]');
 if(go)go.onclick=function(){
  var d=avhNext(st); if(!d||d.k!==go.dataset.avhnext)return;
  avhStop('release');
  if(d.rit){if(typeof setTab==='function')setTab(TAB.RITUAL); return;}
  if(typeof relPick==='function'){relPick([d.i]); avWatch(null);}};
 var no=q('[data-avhno]');
 if(no)no.onclick=function(){AVH.no[no.dataset.avhno]=1; renderAvatar();};}

/* ============================================================
   PLAY, AVF-17. "Uses the existing sound host, ui/sound.js. Play is the
   only thing that starts sound."

   ONE CONTEXT, OWN GAIN. The shared BED_AC through sfxCtx, the way every
   sound here opens it, and out through sndOut, the stage Source AI's
   speech ducks, so the duck reaches this too. Its own master gain carries
   the person's tone volume (relAudioVolume('toneVolume')), so the release's
   volume setting is the one volume for every tone.

   THE LEVEL, ahsVoices (engine/harmonic.js), so tests/engine.js holds it
   without a browser. Each of the seven voices is a sine at its seat tone
   with an amplitude of the square root of its power, which is its clear
   share, and the seven are scaled together so their sum peaks at AVH_CEIL. Summed
   amplitude is the worst case of seven sines in phase, so the mix can
   never pass the ceiling. 0.06 is under SFX_CEIL's 0.16 and over the
   Insight hum's 0.02: a sound a person asked for, quieter than any mark.
   A first value for the sound seat to tune by ear, which cannot be done in
   a headless browser.

   BOUNDED. It ends on its own after AVH_MAX_S seconds. Explicit Play keeps
   going while the browser tab is hidden, so nothing here listens for
   visibility; it is the in-app tab, a pill, a profile, a scrub, Stop and
   the end that take it down, each on the same short curve to zero, and
   nothing brings it back but another press.

   A LATE START NEVER PLAYS. A context asleep wakes on a promise, and a Stop
   or a scrub can land before it does. AVH.seq moves on every play and every
   stop, and a wake that arrives for a seq that has moved is dropped, the
   pattern speakStudio keeps with STUDIO.seq.

   IT REFUSES, through status, while a release runs or a voice speaks, and
   while Quiet is on. The interface sound switch does not silence it: that
   switch is for the sounds a press makes on its way past, and Play is the
   sound itself, asked for by name. That reading of the switch is the
   team's pick. While it plays, the Insight hum stands aside
   (insHarmGate, ui/insharm.js), so two sounds of one field never overlap.
   ============================================================ */
var AVH_CEIL=0.06, AVH_MAX_S=20, AVH_IN=0.35, AVH_OUT=0.08;
/* the arpeggio's step, AVF-38: 90 ms, a sixteenth at about 167 a minute.
   Under 60 the seven smear back into one onset, and over 120 the last voice
   starts after tests/avharm.js's own 700 ms look at a press, so a person
   pressing Play and hearing nothing for most of a second would read it as
   broken. Seven voices take 540 ms to arrive, inside the first rise. */
var AVH_STEP=0.09;
var AVH_WHY={quiet:'Play is silent while Quiet is on.', release:'Play waits until the release ends.',
 voice:'Play waits until Source AI stops speaking.', 'no audio':'This browser gave Play no audio.',
 none:'Answer the questions or write a story, and there is a signature to play.'};
function avhLive(){return AVH.voices.length>0;}
/* why Play may not start, or ''. paint is true for the button's own state,
   which never reads a voice as a reason, because a voice that is speaking
   now may be done by the time the person presses */
function avhWhy(paint){
 try{
  if(avhIdx()<0)return 'none';
  var u=(CURP&&CURP.ui)||{};
  if(u.quiet)return 'quiet';
  if(typeof bedCan==='function'&&!bedCan())return 'no audio';
  if(paint)return '';
  if((typeof sfxRoomHeld==='function'&&sfxRoomHeld())||(typeof BED!=='undefined'&&BED))return 'release';
  if(typeof sndDucked==='function'&&sndDucked())return 'voice';
  if(typeof STUDIO!=='undefined'&&STUDIO&&STUDIO.el&&!STUDIO.el.paused&&!STUDIO.el.ended)return 'voice';
 }catch(e){}
 return '';}
function avhRamp(p,ac,v,tau){
 var t=ac.currentTime;
 try{ if(typeof p.cancelAndHoldAtTime==='function')p.cancelAndHoldAtTime(t); else p.cancelScheduledValues(t);
  p.setTargetAtTime(v,t,tau); }catch(e){}}
function avhPlay(f){
 var w=avhWhy(false);
 if(w){status(AVH_WHY[w]); return false;}
 avhStop('again');
 var ac=(typeof sfxCtx==='function')?sfxCtx():null;
 if(!ac){status(AVH_WHY['no audio']); return false;}
 var seq=++AVH.seq, sig=f.sig;
 var go=function(){if(seq===AVH.seq)avhStart(ac,sig);};
 AVH.on=true; avhPaintBtn();
 if(ac.state==='running')go();
 else{try{var r=ac.resume(); if(r&&typeof r.then==='function')r.then(go,function(){}); else go();}catch(e){go();}}
 return true;}
function avhStart(ac,sig){
 try{
  if(AVH.ac!==ac||!AVH.master){
   var m=ac.createGain(); m.gain.value=1; m.connect(sndOut(ac)); AVH.ac=ac; AVH.master=m;}
  if(typeof relAudioVolume==='function'){var v=relAudioVolume('toneVolume'); if(Number.isFinite(v))avhRamp(AVH.master.gain,ac,Math.max(0,Math.min(1,v)),0.03);}
  var V=ahsVoices(sig,AVH_CEIL);
  if(!V.length){avhStop('empty'); return;}
  /* ARPEGGIATED, NOT HELD, AVF-38, 10 December. All seven started on one
     currentTime, and the sound director's critical band (ERB) measurement
     found that onset genuinely rough at several common readings: seven
     sines landing in one instant inside each other's bands is heard as a
     beat, not a chord. Each voice now starts AVH_STEP after the one under
     it, lowest first, and its own rise starts at its own start, so the
     signature is laid in from Root up. The seat anchors fall from Crown to
     Root (FLOWSEAT, Crown first), so pitch order and seat order from the
     root are one order here; rising was picked over falling because a
     signature built up from its lowest note reads as an arpeggio and one
     poured in from the top reads as a fall. A silent point is no voice
     (ahsVoices), so the steps close up over the voices that sound and
     never leave a gap. The levels, the ceiling and the bound are untouched,
     and so is avhStop: it ramps from currentTime, which cancels a rise not
     yet begun at the zero it holds, and a stop scheduled before a voice's
     start means that voice never sounds at all. */
  var t=ac.currentTime;
  var up=V.map(function(v,i){return i;}).sort(function(a,b){return V[a].hz-V[b].hz||a-b;}), at={};
  up.forEach(function(i,j){at[i]=t+j*AVH_STEP;});
  AVH.voices=V.map(function(v,i){
   var o=ac.createOscillator(), g=ac.createGain(), t0=at[i];
   o.type='sine'; o.frequency.setValueAtTime(v.hz,t); g.gain.setValueAtTime(0,t);
   o.connect(g); g.connect(AVH.master); o.start(t0);
   g.gain.setTargetAtTime(v.amp,t0,AVH_IN);
   return {hz:v.hz, lv:v.amp, o:o, g:g, at:t0-t};});
  clearTimeout(AVH.end); AVH.end=setTimeout(function(){avhStop('end');},AVH_MAX_S*1000);
 }catch(e){avhStop('fail'); status(AVH_WHY['no audio']);}}
/* down on a short curve and stopped after it has passed eight time
   constants, so a stop never clicks. Answers whether anything was going. */
function avhStop(why){
 var was=AVH.on||AVH.voices.length>0;
 AVH.seq++; clearTimeout(AVH.end); AVH.end=0;
 var ac=AVH.ac;
 if(ac)AVH.voices.forEach(function(v){
  avhRamp(v.g.gain,ac,0,AVH_OUT);
  try{v.o.stop(ac.currentTime+AVH_OUT*8);}catch(e){}
  v.o.onended=function(){try{v.g.disconnect();}catch(e){}};});
 AVH.voices=[]; AVH.on=false; AVH.why=why||'';
 if(was){avhPaintBtn(); if(typeof sfxNapLater==='function')sfxNapLater(AVH_OUT*8*1000+1500);}
 return was;}
/* the button only, in place, so a sound starting or ending never repaints
   the page under a person's finger */
function avhPaintBtn(){
 var b=document.querySelector('#avbody [data-avhplay]'); if(!b)return;
 var lab=AVH.on?'Stop':'Play';
 b.setAttribute('aria-pressed',AVH.on?'true':'false');
 b.innerHTML=avSvg(AVH.on?AVH_STOP:AVH_PLAY,'avhm-pi')+'<span>'+lab+'</span>';
 b.setAttribute('data-tip-k',lab);}
/* what is sounding, read off the oscillators, for the gate */
function avhState(){
 var ac=AVH.ac;
 return {on:AVH.on, voices:AVH.voices.length, hz:AVH.voices.map(function(v){return v.o.frequency.value;}),
  lv:AVH.voices.map(function(v){return v.lv;}), sum:AVH.voices.reduce(function(a,v){return a+v.lv;},0),
  gain:AVH.voices.map(function(v){return v.g.gain.value;}), at:AVH.voices.map(function(v){return v.at;}), step:AVH_STEP,
  ctx:ac?ac.state:'none', why:AVH.why||'', seq:AVH.seq,
  shared:!!ac&&typeof BED_AC!=='undefined'&&ac===BED_AC, ceil:AVH_CEIL, max:AVH_MAX_S};}

/* ---------------- the look ---------------- */
AV_CSS+='\n'+[
 /* the lens on this view, AVF-35: the hero's own size, so the two halves are
    one weight, and the Becoming lens's own edge */
 '.avhm-lens{position:relative;width:100%;max-width:min(100%,max(260px,calc(100vh - 390px)));aspect-ratio:1/1}',
 '.avhm-lens .avh-figslot{position:absolute;inset:0;border-radius:50%;overflow:hidden;box-shadow:inset 0 0 0 1px var(--edge-2)}',
 /* a past frame said so with a dashed stage edge until the stage lost its
    edge, 11 December; the figure greying (.avf.was, below) and the mask's
    not-recorded grid say it now */
 '.avf.was .avf-bm{opacity:.3;filter:grayscale(1)}',
 '.avf.was .avf-ov,.avf.was .avf-aura{visibility:hidden}',
 '.avhm-g0{display:block;width:64px;height:64px;margin:0 auto;fill:none;stroke:var(--dim);stroke-width:1.2}',
 '.avhm-top{position:relative}',
 '.avhm-info{position:absolute;right:0;top:50%;transform:translateY(-50%);width:var(--tap);height:var(--tap);display:inline-flex;align-items:center;justify-content:center;border:0;background:none;color:var(--dim);cursor:pointer;border-radius:50%}',
 '.avhm-info:hover,.avhm-info:focus-visible{color:var(--ink)}',
 '.avhm-info svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round}',
 '.avhm-d{margin:-8px 0 0;display:flex;justify-content:center;align-items:baseline;gap:8px;font-size:14px;color:var(--mid)}',
 '.avhm-d b{font-weight:600;color:var(--mid);font-variant-numeric:tabular-nums}',
 '.avhm-play{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap}',
 '.avhm-pb,.avhm-now{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:var(--tap);min-width:var(--tap)}',
 '.avhm-pb[aria-disabled="true"]{opacity:.5;cursor:default}',
 '.avhm-pi{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linejoin:round}',
 '.avhm-when{font-size:14px;color:var(--mid);font-variant-numeric:tabular-nums}',
 /* the strip: the whole 44 pixels take a press, the dots are rings, the one
    shown is filled with the ground and ringed in ink, Now is solid edged */
 '.avhm-tl{position:relative;height:var(--tap);margin:0 12px;cursor:pointer;outline-offset:4px}',
 '.avhm-tr{position:absolute;left:0;right:0;top:50%;height:1px;background:var(--edge-2)}',
 '.avhm-st{position:absolute;top:50%;width:10px;height:10px;margin:-6px 0 0 -6px;border-radius:50%;border:1px dashed var(--dim);background:var(--panel)}',
 '.avhm-st.now{border-style:solid;border-color:var(--mid)}',
 '.avhm-st.on{width:14px;height:14px;margin:-8px 0 0 -8px;border:1.5px solid var(--ink)}',
 /* a past frame looks past: a dashed edge and the number in --mid */
 '.avhm-past{border-style:dashed}',
 '.avhm-past .avhm-n{color:var(--mid)}',
 /* and the Point section read at that frame wears the same past (avhStage) */
 '#avinsp.avin-was .avin-v{border-style:dashed}',
 '#avinsp.avin-was .avin-n{color:var(--mid)}',
 '.avhm-ai{display:flex;flex-direction:column;gap:8px;padding-top:4px;border-top:1px solid var(--edge-2)}',
 '.avhm-ai .avai-hd{display:flex;align-items:center;gap:8px;padding-top:12px}',
 '.avhm-ln{margin:0;font-size:15px;line-height:1.5}',
 '.avhm-ln[data-avhcite]{min-height:44px;display:flex;align-items:center;cursor:pointer;border-radius:8px}',
 '.avhm-ln[data-avhcite]:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
 '.avhm-next{display:flex;justify-content:center;gap:12px;flex-wrap:wrap}',
 '.avhm-go{min-height:var(--tap)}',
 'body.punch .avhm-st{border-color:transparent;background:var(--dim)}',
 'body.punch .avhm-st.on{background:var(--ink)}'].join('\n');
