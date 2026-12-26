/* ============================================================
   THE MOMENT A RELEASE LANDS, 26 December, moment B of the plan. "Telling is
   met quietly, letting go is met fully." One release ended on a card of words
   while the record had changed, so the change is shown once, on the disc the
   person is looking at: only the released places lit, three falling notes
   with a place letting go on each, the shape opening and leaving, one line
   from CQ, then quiet. Then the card comes back: the first cut closed it on
   the answer and lost the badge and the left and right results with it.

   WHAT IT MAY SHOW. Only what relEventRead (engine/relevent.js) says changed,
   and no number: the vault has no picture yet, so the light leaves the disc.
   "Nothing changed", "Heavier" and "Not sure" get no moment and keep the card
   as it was. Notes and the line only when the person said something moved; a
   card closed with no answer gets the true flight and silence. Where the
   engine says an aimed saboteur is gone, whole and not only lighter, its own
   finished badge picture opens in the circle before CQ speaks. Nothing here
   writes a word on the Story page, takes a press, or
   holds a button: the canvas lets the pointer through and any press ends it.
   ============================================================ */
var MOM={ev:null, run:null, n:0, last:null, own:null};
/* the answers that say something moved (RV_ANSWERS, engine/practice.js) */
var MOM_MOVED={feel_different:1, see_differently:1, something_moved:1};
/* the three falling notes. The last one is the find's note. Their own row,
   not SFX: they are one phrase on one clock with the picture */
var MOM_AT=[0.4,0.62,0.84];
var MOM_NOTES={k:'letgo', parts:[587,440,294].map(function(f,i){
  return {w:'sine', f:f, p2:2.76, g2:0.08, at:MOM_AT[i]*1000, a:8, r:i<2?520:2200, pk:i<2?0.085:0.11, lp:2400};})
 .concat([{w:'noise', bp:2600, q:1.6, at:MOM_AT[2]*1000, a:1, r:14, pk:0.04}])};
/* the disc is handed back as the last light goes: it sat black and empty for
   two seconds in the first recording. CQ's line lands on the person's own disc */
var MOM_END=4, MOM_LINE_AT=2.9;
/* with a gone saboteur: its picture opens as the lights go, turns once, and
   CQ speaks to the finished picture */
var MOM_BADGE_AT=2.5, MOM_END_BADGE=7.6, MOM_LINE_BADGE=4.9;
/* a saved release's one line is the moment's to say or to keep: the release
   cheer spoke it as the rest ended, ahead of the question and over a heavier
   answer too, and the moment then held its own line as the second in a minute */
relOnSaved(function(ev){MOM.ev=ev; MOM.own=ev.id;});

/* the card's answer. The card stands aside, the disc answers, and the card
   comes back with what was on it */
function momentSaid(k){
 var ev=MOM.ev; if(!ev)return;
 MOM.ev=null;
 if(!MOM_MOVED[k]||!ev.places.length)return;
 setTimeout(function(){
  if(RUN.open&&RUN.phase==='done')momentPlay(ev,true,document.getElementById('rel'));},300);}
/* the card closed with no answer given */
function momentClosed(){
 momentStop();
 var ev=MOM.ev; MOM.ev=null;
 if(!ev||!ev.places.length)return;
 /* after the close has repainted the page under it */
 setTimeout(function(){momentPlay(ev,false);},0);}

/* CQ's own circle: its size and its place, so that only what is inside changes.
   The first cut took half the canvas, which holds the rim as well, and the
   plain disc stood wider than CQ's. Where the page has no disc, the middle of
   the stage */
function momentDisc(){
 var f=document.getElementById('srcface'), q=f&&f.getBoundingClientRect();
 if(q&&q.width>80&&q.bottom>0&&q.top<innerHeight){
  var m=window.SrcFace&&SrcFace.rim();
  return {x:q.left+q.width/2, y:q.top+q.height/2, r:m&&m.rf>20&&m.w?m.rf*q.width/m.w:Math.min(q.width,q.height)/2};}
 var s=document.querySelector('.mid>.stage'), b=s?s.getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight};
 var top=Math.max(0,b.top), h=Math.min(innerHeight,b.top+b.height)-top;
 return {x:b.left+b.width/2, y:top+Math.max(h,240)/2, r:Math.max(100,Math.min(b.width,Math.max(h,240),520)*0.36)};}
/* the finished picture of an aimed saboteur the engine says is gone, or none.
   Lighter is not gone and gets no picture */
function momentBadge(ev){
 var ids=ev.aimed.filter(function(nm){return ev.sab.gone.indexOf(nm)>=0;})
  .map(function(nm){return xwSabId(KB_KEY(nm));}).filter(function(id){return BADGEART.has(id);});
 if(!ids.length)return null;
 var c=document.createElement('canvas'); c.width=c.height=Math.min(640,Math.round(momentDisc().r*2*Math.min(2,window.devicePixelRatio||1)));
 return {id:ids[0], c:c, x:c.getContext('2d'), at:-1};}
/* where each released place stands: its seat's ring, Root outermost as on the
   wheel, and an angle of its own. Heaviest drops first */
function momentPlaces(ev){
 return ev.places.slice().sort(function(a,b){return (b.from-b.to)-(a.from-a.to);}).slice(0,12).map(function(p){
  var n=BY[p.i]||{}, k=Math.max(0,BANDS.indexOf(n.b));
  return {i:p.i, ang:(p.i*137.508)%360*Math.PI/180, rad:0.66-k*0.07, col:PAL_TWIN[n.b]||'#E8E4DA', drop:p.from-p.to, from:p.from};})
  .sort(function(a,b){return a.ang-b.ang;});}
/* how big this one is, 0 to 1, by what truly left */
function momentSize(ev){return Math.max(0.15,Math.min(1,ev.left/6));}

/* one frame, t seconds in. Pure over its arguments, so the gate and a
   recording draw exactly what a person sees. The circle never changes size */
function momentFrame(x,d,places,size,t,still,badge){
 var ease=function(v){v=Math.max(0,Math.min(1,v)); return v*v*(3-2*v);};
 var R=d.r, end=badge?MOM_END_BADGE:MOM_END;
 var dim=still?1:ease(t/0.35)*(1-ease((t-(end-1.3))/1.3));
 x.clearRect(0,0,innerWidth,innerHeight);
 if(dim<=0)return;
 x.save(); x.translate(d.x,d.y);
 x.globalAlpha=dim; x.fillStyle='#0B0F12'; x.beginPath(); x.arc(0,0,R,0,7); x.fill();
 x.globalAlpha=0.28*dim; x.strokeStyle='#8A949C'; x.lineWidth=1; x.beginPath(); x.arc(0,0,R*0.9,0,7); x.stroke();
 var n=places.length, group=function(i){return Math.floor(i*Math.min(3,n)/n);};
 var at=function(i){var p=places[i], g=group(i), go=still?0:ease((t-MOM_AT[g]-0.25)/1.7);
  var r0=p.rad*R, r=r0+go*(R*(1.25+0.45*size)-r0), a=p.ang+go*0.35*(g%2?1:-1);
  return {x:Math.cos(a)*r, y:Math.sin(a)*r, go:go, let_:still?0:ease((t-MOM_AT[g])/0.3)};};
 var P=[], i; for(i=0;i<n;i++)P.push(at(i));
 /* motion off with a saboteur gone: the one still is its picture */
 if(still&&badge)n=0;
 /* the shape: each side opens in the middle as its place lets go, and the
    halves leave with their ends */
 x.lineCap='round';
 for(i=0;i<n;i++){ var j=(i+1)%n; if(n<2||(n===2&&i===1))break;
  var a=P[i], b=P[j], open=Math.max(a.let_,b.let_), mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
  [[a,places[i]],[b,places[j]]].forEach(function(h){
   var e=h[0], k=1-open*0.92, alpha=(1-e.go)*dim;
   if(alpha<=0.01)return;
   x.globalAlpha=alpha*0.85; x.strokeStyle=h[1].col; x.lineWidth=1.4+2*size*(1-open*0.6);
   x.beginPath(); x.moveTo(e.x,e.y); x.lineTo(e.x+(mx-e.x)*k,e.y+(my-e.y)*k); x.stroke();});}
 for(i=0;i<n;i++){ var p=places[i], e=P[i];
  var rad=R*(0.022+0.022*size)*(1+0.5*Math.sin(Math.PI*e.let_))*(1-0.55*e.go), alpha=(1-ease((e.go-0.7)/0.3))*dim;
  if(alpha<=0.01)continue;
  var gl=x.createRadialGradient(e.x,e.y,0,e.x,e.y,rad*(3.4+2*Math.sin(Math.PI*e.let_)));
  gl.addColorStop(0,p.col); gl.addColorStop(1,'rgba(0,0,0,0)');
  x.globalAlpha=alpha*0.55; x.fillStyle=gl; x.beginPath(); x.arc(e.x,e.y,rad*5.4,0,7); x.fill();
  x.globalAlpha=alpha; x.fillStyle=p.col; x.beginPath(); x.arc(e.x,e.y,rad,0,7); x.fill();
  x.globalAlpha=alpha*e.let_; x.fillStyle='#fff'; x.beginPath(); x.arc(e.x,e.y,rad*0.45,0,7); x.fill();}
 /* the gone saboteur's picture opens from the middle of the same circle */
 var open_=badge?(still?1:ease((t-MOM_BADGE_AT)/0.6)):0;
 if(open_>0){
  var u=still?2.2:Math.min(2.2,Math.max(0,t-MOM_BADGE_AT));
  if(u!==badge.at){badge.at=u; BADGEART.frameFor(badge.id,badge.x,u);}
  x.globalAlpha=dim; x.beginPath(); x.arc(0,0,R*open_,0,7); x.clip();
  x.drawImage(badge.c,-R,-R,R*2,R*2);}
 x.restore();}

/* one line from CQ, said aloud. Never the same twice running, and none when
   CQ has just cheered this release already */
function momentLine(ev){
 var named=ev.aimed.filter(function(nm){return ev.sab.gone.indexOf(nm)>=0;})[0], gone=!!named;
 if(!named)named=ev.aimed.filter(function(nm){return ev.sab.lighter.some(function(s){return s.nm===nm;});})[0];
 var N=named?named.replace(/(^| )\w/g,function(c){return c.toUpperCase();}):'';
 var set=gone?['Your '+N+' has stopped forming. You did that.','The '+N+' isn\u2019t forming now. That was your work.']
  :named?['Your '+N+' is lighter. You did that.','There\u2019s less of the '+N+' now. You did that.']
  :['That came off. You did that.','That\u2019s less to carry. You did that.'];
 var s=set[MOM.n%set.length]; if(s===MOM.last)s=set[(MOM.n+1)%set.length];
 MOM.n++; MOM.last=s; return s;}
function momentSay(ev){
 if(typeof affHard==='function'&&affHard())return;
 if(Date.now()-CHEER.at<CHEER_GAP)return;
 var line=momentLine(ev); CHEER.at=Date.now();
 if(!relVoiceWanted()||srcVoiceWhyNot()){affShow(line); return;}
 stSrcSpeak(line,{own:true, quiet:true, onEnd:function(played){if(!played)affShow(line);}});}

/* the three notes: the person's sound switch and quiet rule, and a loss, an
   open microphone or a voice already speaking leaves the light alone */
function momentSound(){
 if(sfxWhy(true)||sfxYesHeld())return false;
 var ac=sfxCtx(); if(!ac)return false;
 try{var end=sfxRender(ac,sndOut(ac),MOM_NOTES,ac.currentTime+0.005); sfxNapLater(Math.max(0,end-ac.currentTime)*1000+20000); return true;}
 catch(e){return false;}}

function momentStop(){
 var r=MOM.run; if(!r)return; MOM.run=null;
 cancelAnimationFrame(r.raf); clearTimeout(r.say); clearTimeout(r.end);
 document.removeEventListener('pointerdown',momentStop,true); document.removeEventListener('keydown',momentStop,true);
 r.cv.remove();
 /* the card comes back, on the badge this release earned if it earned one */
 if(r.card){ r.card.style.visibility=''; r.card.style.opacity='';
  var m=r.card.querySelector('.rel-mark'); if(m)m.scrollIntoView({block:'nearest'});}}
function momentPlay(ev,moved,card){
 momentStop();
 var cv=document.createElement('canvas'), dpr=Math.min(2,window.devicePixelRatio||1);
 cv.id='moment'; cv.setAttribute('aria-hidden','true');
 cv.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:60';
 cv.width=Math.round(innerWidth*dpr); cv.height=Math.round(innerHeight*dpr);
 var x=cv.getContext('2d'); if(!x)return;
 x.scale(dpr,dpr); document.body.appendChild(cv);
 /* both: the card's title sets itself visible and showed through the hiding */
 if(card){card.style.visibility='hidden'; card.style.opacity='0';}
 var still=rbStill(), places=momentPlaces(ev), size=momentSize(ev), badge=momentBadge(ev), t0=performance.now();
 var end=badge?MOM_END_BADGE:MOM_END;
 var r={cv:cv, raf:0, say:0, end:0, id:ev.id, moved:moved, card:card||null, badge:badge&&badge.id}; MOM.run=r;
 var tick=function(now){
  if(MOM.run!==r)return;
  var t=Math.max(0,(now-t0)/1000);
  if(t>=end){momentStop(); return;}
  momentFrame(x,momentDisc(),places,size,t,false,badge);
  r.raf=requestAnimationFrame(tick);};
 /* motion off: one still, and no flying point */
 if(still){momentFrame(x,momentDisc(),places,size,0,true,badge); r.end=setTimeout(momentStop,end*1000);}
 else r.raf=requestAnimationFrame(tick);
 document.addEventListener('pointerdown',momentStop,true); document.addEventListener('keydown',momentStop,true);
 if(moved){momentSound(); r.say=setTimeout(function(){momentSay(ev);},(badge?MOM_LINE_BADGE:MOM_LINE_AT)*1000);}}
