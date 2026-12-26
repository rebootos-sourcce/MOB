/* ============================================================
   THE MOMENT A RELEASE LANDS, 26 December, moment B of the plan. "Telling is
   met quietly, letting go is met fully." One release ended on a card of words
   while the record had changed, so the change is shown once, on the disc the
   person is looking at: only the released places lit, three falling notes
   with a place letting go on each, the shape opening and leaving, one line
   from CQ, then quiet.

   WHAT IT MAY SHOW. Only what relEventRead (engine/relevent.js) says changed,
   and no number: the vault has no picture yet, so the light leaves the disc.
   "Heavier" gets no flight at all. Notes and the line only when the person
   said something moved; any other answer and a skip get the true flight and
   silence. Nothing here writes a word on the Story page, takes a press, or
   holds a button: the canvas lets the pointer through and any press ends it.
   ============================================================ */
var MOM={ev:null, said:null, run:null, n:0, last:null, claim:null};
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
var MOM_END=4, MOM_LINE_AT=3.4;
relOnSaved(function(ev){MOM.ev=ev; MOM.said=null;});

/* the card's answer. A moment ago the person was told nothing but the
   question, so the card goes and the disc answers */
function momentSaid(k){
 if(!MOM.ev)return;
 /* an answered run's one line is the moment's to say or to keep: the release
    cheer spoke first as the card closed, over a heavier answer too */
 MOM.claim=MOM.ev.id;
 if(k==='heavier'){MOM.ev=null; return;}
 MOM.said=k; var id=MOM.ev.id;
 setTimeout(function(){
  if(MOM.ev&&MOM.ev.id===id&&RUN.open&&RUN.phase==='done')relClose();},300);}
/* the card is gone, by the line above or by the person's own Done */
function momentClosed(){
 var ev=MOM.ev; MOM.ev=null;
 if(!ev||!ev.places.length)return;
 var moved=!!MOM_MOVED[MOM.said];
 /* after the close has repainted the page under it */
 setTimeout(function(){momentPlay(ev,moved);},0);}

/* the disc on show, or the middle of the stage where the page has none */
function momentDisc(){
 var f=document.getElementById('srcface'), q=f&&f.getBoundingClientRect();
 if(q&&q.width>80&&q.bottom>0&&q.top<innerHeight)return {x:q.left+q.width/2, y:q.top+q.height/2, r:Math.min(q.width,q.height)/2};
 var s=document.querySelector('.mid>.stage'), b=s?s.getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight};
 var top=Math.max(0,b.top), h=Math.min(innerHeight,b.top+b.height)-top;
 return {x:b.left+b.width/2, y:top+Math.max(h,240)/2, r:Math.max(100,Math.min(b.width,Math.max(h,240),520)*0.36)};}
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
   recording draw exactly what a person sees */
function momentFrame(x,d,places,size,t,still){
 var ease=function(v){v=Math.max(0,Math.min(1,v)); return v*v*(3-2*v);};
 var R=d.r, dim=ease(t/0.35)*(1-ease((t-2.7)/(MOM_END-2.7)));
 x.clearRect(d.x-R*2.2,d.y-R*2.2,R*4.4,R*4.4);
 if(dim<=0)return;
 x.save(); x.translate(d.x,d.y);
 x.globalAlpha=0.94*dim; x.fillStyle='#0B0F12'; x.beginPath(); x.arc(0,0,R*1.02,0,7); x.fill();
 x.globalAlpha=0.28*dim; x.strokeStyle='#8A949C'; x.lineWidth=1; x.beginPath(); x.arc(0,0,R*0.9,0,7); x.stroke();
 var n=places.length, group=function(i){return Math.floor(i*Math.min(3,n)/n);};
 var at=function(i){var p=places[i], g=group(i), go=still?(t>1.2?1:0):ease((t-MOM_AT[g]-0.25)/1.7);
  var r0=p.rad*R, r=r0+go*(R*(1.25+0.45*size)-r0), a=p.ang+go*0.35*(g%2?1:-1);
  return {x:Math.cos(a)*r, y:Math.sin(a)*r, go:go, let_:still?(t>1.2?1:0):ease((t-MOM_AT[g])/0.3)};};
 var P=[], i; for(i=0;i<n;i++)P.push(at(i));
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
 cancelAnimationFrame(r.raf); clearTimeout(r.say);
 document.removeEventListener('pointerdown',momentStop,true); document.removeEventListener('keydown',momentStop,true);
 r.cv.remove();}
function momentPlay(ev,moved){
 momentStop();
 var cv=document.createElement('canvas'), dpr=Math.min(2,window.devicePixelRatio||1);
 cv.id='moment'; cv.setAttribute('aria-hidden','true');
 cv.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:60';
 cv.width=Math.round(innerWidth*dpr); cv.height=Math.round(innerHeight*dpr);
 var x=cv.getContext('2d'); if(!x)return;
 x.scale(dpr,dpr); document.body.appendChild(cv);
 var still=rbStill(), d=momentDisc(), places=momentPlaces(ev), size=momentSize(ev), t0=performance.now();
 var r={cv:cv, raf:0, say:0, id:ev.id, moved:moved}; MOM.run=r;
 var tick=function(now){
  if(MOM.run!==r)return;
  var t=Math.max(0,(now-t0)/1000);
  if(t>=MOM_END){momentStop(); return;}
  /* motion off: the places lit, then the rest frame, and nothing between */
  momentFrame(x,d,places,size,still?(t<1.2?0.39:Math.max(1.21,t)):t,still);
  r.raf=requestAnimationFrame(tick);};
 r.raf=requestAnimationFrame(tick);
 document.addEventListener('pointerdown',momentStop,true); document.addEventListener('keydown',momentStop,true);
 if(moved){momentSound(); r.say=setTimeout(function(){momentSay(ev);},MOM_LINE_AT*1000);}}
