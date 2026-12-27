/* ============================================================
   A BADGE, UNLOCKED, 26 December. The owner, typed: "Let's go ahead and keep
   the animations and sounds for those two panels." When a badge is won the
   hidden panel (ui/secret.js) plays its symbol first and only then says what
   it was. Gold on the left for something let go, green on the right for
   something done. Everything about when it may be there is the hidden
   panel's own: one at a time, never over a voice or a release, never taller
   than SeaQ's circle.

   The motion is the one he approved, a pure function of the seconds since it
   opened: a seed falls with weight, winds up, snaps open past itself, throws
   sparks, dips, lifts, and the words are pulled up behind it. Motion off, it
   is drawn at its last moment and that is all.

   ONLY A BADGE WITH A PICTURE OPENS ONE, and only one won in the last few
   days (achUnlocks, engine/achieve.js). Shown once, and either answer is
   kept on the record (p.secrets, k 'ach').
   ============================================================ */
var UL={key:'', next:null, advFor:'', advAt:0, adv:null};
var UL_SOFT=.6;
var UL_INK={gold:'#8A6B24', green:'#2FB584'};
function ulPictured(id){return typeof BADGEART!=='undefined'&&BADGEART.has(id);}
/* what the panel says. A fetter let go is named by what comes in its place,
   the word the fetter table holds; the data holds none for a saboteur, so it
   keeps its own name. The line says only what the record shows */
function ulSay(t,side){
 var title=achName(t), line='';
 if(t.kind==='fetter'){var c=CHILD.filter(function(x){return x.nm===t.nm;})[0]; if(c&&c.opp)title=c.opp;}
 if(t.kind==='mark'){var m=MARKS.filter(function(x){return 'mark:'+x.k===t.id;})[0]; line=m?m.d:'';}
 else if(t.label==='challenge'){var at=chalAt(achRuleOf(CURP,t.id)); line=(t.kind==='fetter'?t.nm+' practice':'Its practice')+', done on '+at[at.length-1]+' days.';}
 else if(t.id==='seal:all')line='All seven seals are yours.';
 else if(t.kind==='seal')line='Every part of this seal is done.';
 else if(t.label==='stack')line='Every saboteur in this '+(t.kind==='cx'?'complex':'hyper complex')+' is earned.';
 else line='Your reading no longer shows it.';
 return {id:'ach:'+t.id, ach:t.id, k:'ach', tone:side, kicker:'You unlocked', term:'mark', title:title, line:line,
  buttons:[{a:'seeit', t:'See it', tip:'Opens it on your achievements.', go:1}, {a:'gone', t:'Dismiss', tip:'Closes this. The badge stays yours.'}]};}
/* A COMPASS ADVENTURE REACHED, the same panel: its picture, its name, See it
   or Dismiss. It waits behind any badge, and is kept on the record by its own
   name so it opens once */
function ulAdv(level){
 var a=typeof MED_ADV!=='undefined'?MED_ADV[level]:null; if(!a||!ulPictured(a.art))return null;
 return {id:'adv:'+level, ach:a.art, adv:level, k:'ach', tone:'green', kicker:'You unlocked', term:'mark', title:a.nm, line:'An adventure on your Compass.',
  buttons:[{a:'seeit', t:'See it', tip:'Opens it on your Compass.', go:1}, {a:'gone', t:'Dismiss', tip:'Closes this. It stays open on your Compass.'}]};}
function ulOpen(m){
 if(typeof pagePopQuiet==='function')pagePopQuiet();
 if(!m.adv){ulSee(m.ach); return;}
 setTab(TAB.COMPASS); render(); csAdventure(m.adv,0);
  /* on a phone this landed on the map with the card far below it */
  setTimeout(function(){var c=document.querySelector('.med-adv'); if(c&&innerWidth<=720)sxBring(c);},350);}
/* the oldest one not yet shown. Read again only when the record has moved:
   the reading behind a row is real work */
function ulNext(){
 var p=CURP; if(!p||!avOwn())return null;
 var marks=(p.achieve&&p.achieve.marks)||[], last=marks[marks.length-1]||{};
 var key=[p.id, pracDay(Date.now()), marks.length, last.k, last.at, secretList(p).length].join('|');
 if(UL.key!==key){
  UL.key=key; UL.next=null;
  achUnlocks(p,Date.now()).some(function(x){
   if(!ulPictured(x.t.id)||secretRow(p,'ach:'+x.t.id))return false;
   UL.next=ulSay(x.t,x.side); return true;});}
 return UL.next;}
/* the level reached can move with no row written, so it is asked again after a
   while and not keyed like the badges, and not on every paint: it is a reading */
function ulAdvNext(){
 var p=CURP; if(!p||!avOwn()||typeof MED_ADV==='undefined')return null;
 /* one panel a day, and this one is last in line: nothing walks in behind a
    badge or a quest they have just answered */
 var day=pracDay(Date.now());
 if(secretList(p).some(function(r){return pracDay(r.t)===day;}))return null;
 if(UL.advFor!==p.id||Date.now()-UL.advAt>20000){
  UL.advFor=p.id; UL.advAt=Date.now(); UL.adv=null;
  /* the nine are climbed 9 down to 1, so the one reached first is told first */
  Object.keys(MED_ADV).sort(function(x,y){return y-x;}).some(function(c){
   if(secretRow(p,'adv:'+c)||!medFound(+c,medBestEx()))return false;
   UL.adv=ulAdv(+c); return !!UL.adv;});}
 return UL.adv&&!secretRow(p,UL.adv.id)?UL.adv:null;}
/* one they have already seen, asked for again */
function ulPast(r){
 if(r.id.indexOf('adv:')===0){var v=ulAdv(+r.id.slice(4)); if(v){v.still=true; if(r.a)v.day=r.a; v.buttons=v.buttons.slice(0,1);} return v;}
 var id=r.id.slice(4), t=achOne(id); if(!t||!ulPictured(id))return null;
 var m=ulSay(t,/^(saboteur|fetter|whole|found|cx|hy)$/.test(t.kind)?'gold':'green');
 m.still=true; if(r.a)m.day=r.a; m.buttons=m.buttons.slice(0,1);
 return m;}
/* will this award, by the key the sound keeps, be heard in a panel instead.
   Not while a release or the first run is showing it themselves */
function ulTakes(k){
 if((typeof RUN!=='undefined'&&RUN&&RUN.open)||FS.up||FS.wait)return false;
 var lv=/^lv:(\d):(.+)$/.exec(k);
 if(lv)return +lv[1]>=chalLevels(achRuleOf(CURP,lv[2]))&&ulPictured(lv[2]);
 return ulPictured(/^whole:/.test(k)?k:'mark:'+k);}
/* marks another moment has already shown them */
function ulSeen(keys){
 if(!CURP||!avOwn()||!keys||!keys.length)return;
 var n=0;
 keys.forEach(function(k){
  var id='ach:mark:'+k; if(!ulPictured('mark:'+k)||secretRow(CURP,id))return;
  secretShow(CURP,{id:id, k:'ach', n:'', l:''}); secretAnswer(CURP,id); n++;});
 if(n)pSave();}
function ulSee(id){
 ACH.sel=id; achLastSet(id);
 setTab(TAB.ACHIEVE); render();
 var b=document.querySelector("#ach .sel");
 if(b){b.scrollIntoView({block:'center'}); if(b.focus)b.focus({preventScroll:true});}}
/* ---------------- the motion ---------------- */
function ulPanel(m,g,host,under){
 var gold=m.tone==='gold', ink=UL_INK[m.tone], W=SX_W, at=sxSpot(g,gold,under);
 /* quiet is drawn at its last moment and silent: a new quest's event has already
    moved and sounded (ui/questmoment.js) */
 var H=Math.min(SX_TALL,at.cap), c=W/2, q=16, id=m.ach, single=BADGEART.single(id), still=m.still||m.quiet||rbStill();
 /* laid out for a 400 tall panel. A shorter one gives up badge, not type */
 /* a new quest's card carries a picture, a title and two presses, so it is as
    tall as those and even above and below */
 var less=m.quiet?0:Math.max(0,SX_TALL-H);
 var end=Math.max(.34,(152-less)/232), lifted=18+116*end, wordsAt=Math.round(36+232*end), mid=H/2;
 if(m.quiet)H=Math.min(H,wordsAt+140);
 var P=sxH('section','sxp sxp-ul'+(gold?' au':'')+(m.quiet?' quiet-q':''));
 P.setAttribute('aria-label',(m.kicker?m.kicker+', ':'')+m.title); if(!m.quiet)P.setAttribute('aria-live','polite'); host.appendChild(P);
 P.style.height=H+'px';
 if(!under){P.style.left=Math.round(at.x)+'px'; P.style.top=Math.round(Math.max(at.least,Math.min(g.h-H-8,g.y-H/2)))+'px';}
 var s=sxEl('svg',{'class':'sxp-draw',width:W,height:H,'aria-hidden':'true'},P), x1=W-.5, y1=H-.5;
 var rim=['M'+c+' .5H'+(x1-q)+'Q'+x1+' .5 '+x1+' '+(.5+q)+'V'+(y1-q)+'Q'+x1+' '+y1+' '+(x1-q)+' '+y1+'H'+c,
  'M'+c+' .5H'+(.5+q)+'Q.5 .5 .5 '+(.5+q)+'V'+(y1-q)+'Q.5 '+y1+' '+(.5+q)+' '+y1+'H'+c].map(function(d){
   var p=sxEl('path',{d:d,pathLength:1,stroke:'rgba(138,107,36,.3)','stroke-width':1},s); p.style.strokeDasharray='1 1.2'; return p;});
 var fx=sxH('canvas','sxp-fx'); fx.width=W*2; fx.height=H*2; fx.style.cssText='width:'+W+'px;height:'+H+'px'; fx.setAttribute('aria-hidden','true'); P.appendChild(fx);
 var F=fx.getContext('2d');
 var cv=sxH('canvas','sxp-badge'); cv.width=cv.height=520;
 cv.style.left=(c-116)+'px'; cv.setAttribute('aria-hidden','true'); P.appendChild(cv);
 var X=cv.getContext('2d'), flags=id.indexOf('seal:')===0?achSealFlags():null;
 var words=sxH('div','sxp-ulw'); words.style.top=wordsAt+'px'; P.appendChild(words);
 var ws=[['p','sxp-k',m.kicker],['h3','sxp-h',m.title],['p','sxp-l',m.line]].map(function(d){var e=sxH(d[0],d[1],d[2]); e.setAttribute('data-say','value'); if(d[2])words.appendChild(e); return e;});
 var btns=sxH('div','sxp-btns'); P.appendChild(btns);
 var bs=m.buttons.map(function(d){
  var b=sxH('button',d.go?'sxp-pill go':'sxp-no',d.t); b.type='button'; b.setAttribute('data-sx',d.a); b.setAttribute('data-tip',d.tip);
  b.addEventListener('click',function(){if(m.still){sxGone(false); ulOpen(m);} else sxAnswer(d.a);}); btns.appendChild(b); return b;});
 if(m.day){var dy=sxH('p','sxp-day',new Date(m.day).toLocaleDateString('en-US',{month:'long',day:'numeric'})); dy.setAttribute('data-say','value'); btns.appendChild(dy);}
 if(SX.ask&&SX.ask.L.length>1)sxNav(P);
 var cl=function(x){return x<0?0:x>1?1:x;}, io=function(x){x=cl(x); return x*x*x*(x*(6*x-15)+10);}, inn=function(x){x=cl(x); return x*x;}, out=function(x){return 1-Math.pow(1-cl(x),4);};
 var seg=function(t,a,b){return cl((t-a)/(b-a));}, mix=function(a,b,k){return a+(b-a)*k;};
 /* a damped spring from 0 to 1: overshoots, comes back under, rests */
 var sp=function(t,w,z){return t<=0?0:1-Math.exp(-z*w*t)*(Math.cos(w*Math.sqrt(1-z*z)*t)+z/Math.sqrt(1-z*z)*Math.sin(w*Math.sqrt(1-z*z)*t));};
 var T={rim:.45, drop:1.05, hit:1.40, top:1.78, wind:1.86, snap:2.42, lift:4.72, go:4.98, end:7};
 var rnd=function(n){var v=Math.sin(n*127.1+31.7)*43758.5; return v-Math.floor(v);};
 var sparks=[0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(function(i){return {a:(i/14)*6.283+rnd(i)*.35, v:150+110*rnd(i+9), d:.02*rnd(i+4), r:1.5+1.5*rnd(i+2), l:.75+.5*rnd(i+7), c:i%3?ink:'#D9B45A'};});
 var floor=Math.min(H-24,mid+64), drawn=false;
 var dot=function(px,py,r,col){F.fillStyle=col; F.beginPath(); F.arc(px,py,r,0,7); F.fill();};
 function seek(t){
  rim.forEach(function(p){p.style.strokeDashoffset=1-io(seg(t,T.rim,T.rim+.95));});
  F.setTransform(2,0,0,2,0,0); F.clearRect(0,0,W,H);
  /* the seed: falls with weight, flattens on the ground, springs up, hangs */
  if(t>T.drop&&t<T.snap+.02){var y,sx=1,sy=1,r=7,k;
   if(t<T.hit){k=seg(t,T.drop,T.hit); y=mix(4,floor,inn(k)); sy=1+.75*inn(k); sx=1/Math.sqrt(sy);}
   else if(t<T.hit+.07){k=seg(t,T.hit,T.hit+.07); y=floor+3; sy=mix(.42,.5,k); sx=1/Math.sqrt(sy)*1.12;}
   else if(t<T.top){k=seg(t,T.hit+.07,T.top); y=mix(floor,mid,1-(1-k)*(1-k)); sy=1+.5*(1-k)*(k>.02?1:0); sx=1/Math.sqrt(sy);}
   /* the wind up: sinks, draws in tight, everything near leans to it */
   else{k=seg(t,T.wind,T.snap-.03); var e=io(k); y=mid+11*e; r=7*mix(1,.5,e); sy=mix(1,.8,e); sx=mix(1,1.15,e);
    for(var i=0;i<9;i++){var kk=cl((k-rnd(i)*.35)/.6); if(kk>0&&kk<1){var e2=kk*kk*kk, a=i*.698+1.1*e2, R=mix(92,6,e2); F.globalAlpha=.75*Math.sin(Math.PI*kk); dot(c+Math.cos(a)*R,y+Math.sin(a)*R,1.6,i%2?ink:'#D9B45A');}}
    F.globalAlpha=1;}
   if(t<T.hit+.5&&t>=T.hit){var h0=seg(t,T.hit,T.hit+.5); F.globalAlpha=.35*(1-h0); F.strokeStyle=ink; F.lineWidth=1; F.beginPath(); F.ellipse(c,floor+7,8+34*out(h0),2+4*out(h0),0,0,7); F.stroke(); F.globalAlpha=1;}
   F.save(); F.translate(c,y); F.scale(sx,sy); var gl=F.createRadialGradient(0,0,0,0,0,r*3.4); gl.addColorStop(0,ink+'66'); gl.addColorStop(1,ink+'00'); dot(0,0,r*3.4,gl); dot(0,0,r,ink); F.restore();}
  /* the snap: open past itself, back under, rest */
  var u=t-T.snap; cv.style.opacity=u>=0?1:0;
  if(u>=0){
   var S0=.03+.97*sp(u,15.5,.42), dS=(sp(u+.012,15.5,.42)-sp(u-.012,15.5,.42))/.024;
   var st=Math.max(-.09,Math.min(.15,dS*.017)), py=mid+11*(1-sp(u,10,.5)), z=1+.018*io(seg(t,T.snap+.9,T.lift));
   /* lifting away: a dip down first, then up and past, then rest */
   var dip=io(seg(t,T.lift,T.go))*(1-io(seg(t,T.go,T.go+.16))); py+=11*dip; st-=.032*dip;
   var mv=t<T.go?0:sp(t-T.go,12.5,.62), vel=t<T.go?0:(sp(t-T.go+.012,12.5,.62)-sp(t-T.go-.012,12.5,.62))/.024;
   py+=(lifted-mid)*mv; z*=mix(1,end,Math.min(1.03,mv)); st+=Math.max(-.05,Math.min(.075,vel*.011));
   /* the owner, 26 December, motion and sound approved: "dial back the squash and
      stretch a little bit ... on the main object. Not the little ball." At most
      9 percent long and 6 wide, from 15 and 9. The overshoot and the seed stay */
   st*=UL_SOFT;
   cv.style.transform='scale('+(S0*z*(1-st*.8))+','+(S0*z*(1+st))+')'; cv.style.top=py-116+'px';
   /* the picture's own story, and then it holds */
   if(!drawn){var bt=Math.min(2.2,Math.max(0,u-.1));
    if(single)BADGEART.frameFor(id,X,bt,flags); else BADGEART.face(id,X);
    drawn=!single||bt>=2.2;}
   sparks.forEach(function(p){var v=u-.03-p.d; if(v<=0||v>p.l)return; var k=v/p.l, R=60+p.v*(1-Math.exp(-3.4*v))/2.2; F.globalAlpha=(1-k*k)*.9; dot(c+Math.cos(p.a)*R,mid+Math.sin(p.a)*R+70*v*v,p.r*(1-.5*k),p.c);});
   var h=seg(t,T.snap+.05,T.snap+.75); if(h>0&&h<1){F.globalAlpha=.5*(1-h)*(1-h); F.strokeStyle=ink; F.lineWidth=1.5*(1-h)+.3; F.beginPath(); F.arc(c,mid,112+36*out(h),0,7); F.stroke();}
   F.globalAlpha=1;}
  /* the words are pulled up in its wake, each a beat behind, and settle a touch past */
  ws.concat(bs).forEach(function(e,i){
   var d=t-(T.go+.13+[0,.07,.16,.34,.42][i]), k=sp(d,11,.68), full=e.classList.contains('sxp-k')||e.classList.contains('sxp-no')?.74:1;
   e.style.visibility=d>0?'visible':'hidden'; e.style.opacity=full*io(cl(d/.22));
   e.style.transform='translateY('+(d<=0?26:26*(1-k))+'px)';});
  /* the card feels it: a breath in before, a push out on the snap */
  var br=io(seg(t,T.wind,T.snap)), ps=u>0?Math.exp(-7*u)*Math.sin(18*u)*.012:0;
  P.style.transform=t>=T.end?'':'scale('+(u<0?1-.009*br:1+ps-.009*Math.exp(-14*u))+')';}
 var ring=function(){return sfx(gold?'ungold':'ungreen');};
 if(still){seek(T.end); if(!m.still&&!m.quiet&&!rbStill())ring();}
 else{
  seek(0);
  var t0=0, heard=false;
  var step=function(now){
   if(!P.isConnected||SX_STOP===P)return;
   var t=(now-t0)/1000;
   /* on the frame the seed lands, so the sound and the picture are one */
   if(!heard&&t>=T.hit){heard=true; if(t<T.snap)ring();}
   seek(Math.min(T.end,t));
   if(t<T.end)requestAnimationFrame(step);};
  var go=function(){t0=performance.now(); requestAnimationFrame(step);};
  /* on a phone it is under the circle and often under the fold. The motion
     waits until it is on the screen, so it is never played to nobody */
  if(under&&window.IntersectionObserver){
   var io_=new IntersectionObserver(function(es){if(es.some(function(e){return e.intersectionRatio>=.6;})){io_.disconnect(); go();}},{threshold:.6});
   io_.observe(P);}
  else go();}
 /* motion off is silent motion, not silence: the sound switch is its own */
 if(still&&!m.still&&!m.quiet&&rbStill())ring();
 return {el:P, H:H, under:under, seek:seek, leave:function(){
  if(rbStill()){P.remove(); return 0;}
  P.style.pointerEvents='none'; SX_STOP=P;
  P.animate([{opacity:1},{opacity:0}],{duration:500,easing:SX_EASE,fill:'forwards'});
  setTimeout(function(){P.remove();},520); return 520;}};}
var SX_STOP=null;
if(typeof document!=='undefined'){
 var ulCss=document.createElement('style'); ulCss.id='ul-css';
 ulCss.textContent=[
  '.sxp.sxp-ul,.sxp.sxp-ul.au{display:block;padding:0}',
  '.sxp-ul .sxp-fx{position:absolute;left:0;top:0;pointer-events:none}',
  '.sxp-ul .sxp-badge{position:absolute;width:232px;height:232px;border-radius:50%;pointer-events:none;transform-origin:50% 50%;will-change:transform}',
  '.sxp-ulw{position:absolute;left:16px;right:16px;display:flex;flex-direction:column;align-items:center}',
  '.sxp-ul .sxp-btns{position:absolute;left:20px;right:20px;bottom:8px;width:auto;gap:6px}',
  '.sxp-ul .sxp-nav{top:12px}',
  '.sxp-ul.quiet-q .sxp-btns{bottom:4px}'
 ].join('\n');
 document.head.appendChild(ulCss);}
