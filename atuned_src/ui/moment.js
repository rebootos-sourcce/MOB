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
   as it was. So does a card skipped or closed with no answer: the moment, notes
   and line are only for a person who said something moved. Where the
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
var MOM_END=4.2, MOM_LINE_AT=2.9;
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
/* the card closed, by the cross, by Done or after Skip, with no answer given:
   no flight. The flight says something moved, and nobody said so. The first
   cut played it silently on any close */
function momentClosed(){ momentStop(); MOM.ev=null; }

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
   recording draw exactly what a person sees. The circle never changes size.

   THE BEAT OF ONE PLACE, against its note at W (MOM_AT): a small gather
   inward (anticipation), the line snaps on the note and its halves curl back
   to their points, the point leaves a beat later on an arc (overlapping
   action), a heavier one later and slower (weight), with a thin smear of
   light behind it. Then one thing at a time: the picture lets go, and only
   then does the dark lift from the middle out and CQ's light comes back.
   Every curve is from MOTION (ui/component.js) */
var MOM_GATHER=0.28;
function momentFrame(x,d,places,size,t,still,badge){
 var cl=function(v){return v<0?0:v>1?1:v;};
 var E=MOTION.out, B=MOTION.breath, M=MOTION.move, I=MOTION['in'];
 var R=d.r, end=badge?MOM_END_BADGE:MOM_END;
 var inn=still?1:B(t/0.4);
 /* the dark lifts over the last 1.15 s, the middle first */
 var v=still?0:cl((t-(end-1.15))/1.15), dC=inn*(1-B(v/0.72)), dE=inn*(1-B((v-0.28)/0.72));
 x.clearRect(0,0,innerWidth,innerHeight);
 if(inn<=0||(dC<=0&&dE<=0))return;
 x.save(); x.translate(d.x,d.y);
 /* a gradient only while the middle and the edge differ: it costs more than
    a flat fill on a slow machine */
 var ink=function(a){return 'rgba(11,15,18,'+a.toFixed(3)+')';}, bg=ink(dE);
 if(dE-dC>0.01){bg=x.createRadialGradient(0,0,0,0,0,R); bg.addColorStop(0,ink(dC)); bg.addColorStop(0.45,ink((dC+dE)/2)); bg.addColorStop(1,ink(dE));}
 x.fillStyle=bg; x.beginPath(); x.arc(0,0,R,0,7); x.fill();
 x.globalAlpha=0.28*dE; x.strokeStyle='#8A949C'; x.lineWidth=1; x.beginPath(); x.arc(0,0,R*0.9,0,7); x.stroke();
 var n=places.length, group=function(i){return Math.floor(i*Math.min(3,n)/n);};
 var Rend=R*(1.25+0.45*size);
 /* where place i is when its flight is q of the way, 0 to 1: a curve out, not
    a spoke. Neighbouring groups turn opposite ways */
 var pos=function(i,q,pull){
  var p=places[i], side=group(i)%2?1:-1, r0=p.rad*R*(1-pull);
  var a0=p.ang, a1=p.ang-side*0.22, a2=p.ang+side*0.6, r1=r0+(Rend-r0)*0.42, m=1-q;
  return {x:m*m*r0*Math.cos(a0)+2*m*q*r1*Math.cos(a1)+q*q*Rend*Math.cos(a2),
          y:m*m*r0*Math.sin(a0)+2*m*q*r1*Math.sin(a1)+q*q*Rend*Math.sin(a2)};};
 var at=function(i){
  var p=places[i], W=MOM_AT[group(i)], heavy=cl(p.drop/3);
  var pull=still?0:0.15*B((t-(W-MOM_GATHER))/MOM_GATHER);
  var raw=still?0:cl((t-W-0.08-0.1*heavy)/(1.6+0.4*heavy)), go=M(raw), e=pos(i,go,pull);
  e.go=go; e.raw=raw; e.pull=pull; e.W=W; e.tense=pull/0.15;
  e.let_=still?0:E((t-W)/0.34);
  return e;};
 var P=[], i; for(i=0;i<n;i++)P.push(at(i));
 /* motion off with a saboteur gone: the one still is its picture */
 if(still&&badge)n=0;
 /* the shape: each line breaks in the middle on the first note either end
    hears, and both halves curl back to the point that keeps them */
 x.lineCap='round';
 for(i=0;i<n;i++){ var j=(i+1)%n; if(n<2||(n===2&&i===1))break;
  var a=P[i], b=P[j], W=Math.min(a.W,b.W), snap=still?0:E((t-W)/0.42), gone=still?0:B((t-W-0.14)/0.5);
  var mx=(a.x+b.x)/2, my=(a.y+b.y)/2, tense=Math.max(a.tense,b.tense);
  [[a,places[i],1],[b,places[j],-1]].forEach(function(h){
   var e=h[0], alpha=(1-gone)*inn;
   if(alpha<=0.01)return;
   var k=1-snap*0.9, ex=e.x+(mx-e.x)*k, ey=e.y+(my-e.y)*k;
   var dx=ex-e.x, dy=ey-e.y, bow=Math.sin(Math.PI*snap)*0.34*h[2];
   x.globalAlpha=alpha*(0.72+0.28*tense); x.strokeStyle=h[1].col; x.lineWidth=(1.4+2*size)*(1-0.22*tense)*(1-0.55*snap);
   x.beginPath(); x.moveTo(e.x,e.y); x.quadraticCurveTo(e.x+dx/2-dy*bow,e.y+dy/2+dx*bow,ex,ey); x.stroke();});
  /* the break itself: one short spark of light */
  var sp=still?0:(t-W)/0.24;
  if(sp>0&&sp<1){ x.globalAlpha=(1-I(sp))*0.8*inn; x.fillStyle='#fff'; x.beginPath(); x.arc(mx,my,R*(0.006+0.02*E(sp)),0,7); x.fill(); }}
 for(i=0;i<n;i++){ var p=places[i], e=P[i];
  var rad=R*(0.022+0.022*size)*(1-0.12*e.tense*(1-e.let_))*(1+0.5*Math.sin(Math.PI*e.let_))*(1-0.55*e.go), alpha=(1-I((e.go-0.62)/0.38))*inn;
  if(alpha<=0.01)continue;
  /* the smear: where it was a moment ago, thinner and fainter */
  if(e.go>0){ x.fillStyle=p.col; for(var k2=3;k2>0;k2--){ var q=M(e.raw-k2*0.035); if(q>=e.go)continue;
    var g0=pos(i,q,e.pull); x.globalAlpha=alpha*0.3/k2; x.beginPath(); x.arc(g0.x,g0.y,rad*(1-0.18*k2),0,7); x.fill(); }}
  var gl=x.createRadialGradient(e.x,e.y,0,e.x,e.y,rad*(3.4+2*Math.sin(Math.PI*e.let_)));
  gl.addColorStop(0,p.col); gl.addColorStop(1,'rgba(0,0,0,0)');
  x.globalAlpha=alpha*(0.55+0.3*e.tense*(1-e.let_)); x.fillStyle=gl; x.beginPath(); x.arc(e.x,e.y,rad*5.4,0,7); x.fill();
  x.globalAlpha=alpha; x.fillStyle=p.col; x.beginPath(); x.arc(e.x,e.y,rad,0,7); x.fill();
  x.globalAlpha=alpha*e.let_; x.fillStyle='#fff'; x.beginPath(); x.arc(e.x,e.y,rad*0.45,0,7); x.fill();}
 /* the gone saboteur's picture: a light gathers in the middle, then the
    picture opens out of it inside the same circle */
 if(badge){
  var g=still?0:(t-(MOM_BADGE_AT-0.45))/0.9;
  if(g>0&&g<1){ var rise=B(g/0.5), fall=B((g-0.5)/0.5), gr=R*(0.34-0.22*B(g/0.5)+0.3*fall);
   var lg=x.createRadialGradient(0,0,0,0,0,gr); lg.addColorStop(0,'rgba(236,232,222,0.5)'); lg.addColorStop(1,'rgba(236,232,222,0)');
   x.globalAlpha=rise*(1-fall)*dC; x.fillStyle=lg; x.beginPath(); x.arc(0,0,gr,0,7); x.fill(); }
  var open_=still?1:M((t-MOM_BADGE_AT)/0.8);
  var show=still?1:E((t-MOM_BADGE_AT)/0.55)*(1-B((t-(end-1.6))/0.75));
  if(open_>0&&show>0){
   /* the story is redrawn thirty times a second, as on the Achievements page,
      not on every screen refresh */
   var u=still?2.2:Math.floor(Math.min(2.2,Math.max(0,t-MOM_BADGE_AT))*30)/30;
   if(u!==badge.at){badge.at=u; BADGEART.frameFor(badge.id,badge.x,u);}
   x.globalAlpha=show; x.beginPath(); x.arc(0,0,R*(0.18+0.82*open_),0,7); x.clip();
   x.drawImage(badge.c,-R,-R,R*2,R*2);}}
 x.restore();}

/* the card steps aside and comes back on the same curves, a short rise under
   it on the way in. Motion off: it is simply gone, and simply there */
function momentCard(card,back,quick){
 card.style.visibility=back?'':'hidden'; card.style.opacity=back?'':'0';
 if(rbStill()||!card.animate)return;
 var here={visibility:'visible',opacity:1,translate:'0 0'};
 if(back)card.animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:quick?220:420,easing:MOTION.css.out});
 else card.animate([here,{visibility:'visible',opacity:0,translate:'0 8px'}],{duration:220,easing:MOTION.css['in']});}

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

/* done is the moment ending by itself; anything else is a press or a new one,
   and the card comes back quickly */
function momentStop(done){
 var r=MOM.run; if(!r)return; MOM.run=null;
 cancelAnimationFrame(r.raf); clearTimeout(r.say); clearTimeout(r.end);
 document.removeEventListener('pointerdown',momentStop,true); document.removeEventListener('keydown',momentStop,true);
 r.cv.remove();
 /* the card comes back, on the badge this release earned if it earned one */
 if(r.card){ momentCard(r.card,true,done!==true);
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
 if(card)momentCard(card,false);
 var still=rbStill(), places=momentPlaces(ev), size=momentSize(ev), badge=momentBadge(ev), t0=performance.now();
 var end=badge?MOM_END_BADGE:MOM_END;
 var r={cv:cv, raf:0, say:0, end:0, id:ev.id, moved:moved, card:card||null, badge:badge&&badge.id}; MOM.run=r;
 var tick=function(now){
  if(MOM.run!==r)return;
  var t=Math.max(0,(now-t0)/1000);
  if(t>=end){momentStop(true); return;}
  momentFrame(x,momentDisc(),places,size,t,false,badge);
  r.raf=requestAnimationFrame(tick);};
 /* motion off: one still, and no flying point */
 if(still){momentFrame(x,momentDisc(),places,size,0,true,badge); r.end=setTimeout(function(){momentStop(true);},end*1000);}
 else r.raf=requestAnimationFrame(tick);
 document.addEventListener('pointerdown',momentStop,true); document.addEventListener('keydown',momentStop,true);
 if(moved){momentSound(); r.say=setTimeout(function(){momentSay(ev);},(badge?MOM_LINE_BADGE:MOM_LINE_AT)*1000);}}
