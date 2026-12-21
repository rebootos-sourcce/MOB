/* ============================================================
   THE POUR, the header's liquid and its motion. The approved comp is
   lookdev's flat round 11 prototype (nav10.js, "Pour: 1 Slide the row") and
   its static header, round 14 (R14.html). Desktop only, rule 157.

   WHAT IS DRAWN. One svg behind the two rows of buttons: the menu's track,
   and, inside a goo filter (blur 5.5, alpha 22x - 10, the comp's own), three
   shapes in the sky colour. The lit section's pill (32 tall, y 17), the lit
   tab's pill (32 tall, y 59; track y 13, rows 6 apart, 13 to the hairline, rule 297) and the neck between them, a short vertical
   drop from the section's centre to the tab's. The buttons above it are
   transparent and carry only the words, so the lit look is the liquid and
   nothing else. The row slides under the section until the lit tab's
   centre is the section's centre, which is how the comp draws every page.

   WHAT MOVES. The comp's own numbers, ported from nav10.js and proto.js:
   SECTION change, in ms, the old row drains (0 to 120, ease-in), its pill
   shrinks into the neck (0 to 90) and the neck draws up (30 to 150); the
   section pill travels (60 to 380, leading edge) with its trailing edge 60
   behind (120 to 440) and flattens 4 px at its fastest; at 150 the new row
   is there and slides in 28 px from the side it came (150 to 470, ease-out);
   its words fade up 220 each, 30 apart from 200; the neck falls (380 to
   560, ease-in) and the tab's pill lands (480 to 700, one overshoot); the
   section's word lights at 220. TAB change, the row turns under a pill that
   stays put: a 4 px nudge the other way (0 to 120), then the slide (60 to
   420), the pill's width following, 3 px squash; the word lights at 160.
   Curves: move (.4,0,.2,1), out (.22,1,.36,1), in (.4,0,1,1), land
   (.34,1.56,.64,1). Reduced motion: no flow, every change lands at once.

   WHO CALLS IT. secPaint and tabLitPaint (ui/panels.js) call sync after the
   pressed states are written, secPaint calls pre before it rewrites
   data-sec so the old row can be held for the drain. Resize and the fonts
   arriving call relayout from here. Nothing else may move the lit pills.
   ============================================================ */
var NavPour=(function(){
 var NS='http://www.w3.org/2000/svg';
 /* THE HEADER'S VERTICAL, rule 297: P above the track = P under row 2 (--f-hp in shell/head.html).
    track P..P+40, section pill P+4..P+36, 6 between the track and row 2, row-2 pill P+46..P+78. */
 var TY=13, PY=TY+4, CT=TY+46, CC=CT+16, N0=PY+26, N1=CC-10, NK=(N1-N0)/32;
 var MQ=window.matchMedia?matchMedia('(min-width:1181px)'):{matches:false};
 var RM=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
 var top=null,bar=null,sbar=null,svg=null,el={},ghost=null;
 var on=false,anim=null,rowOff=0,cur=null,looping=false;
 function bez(x1,y1,x2,y2){
  function B(a,b,u){return 3*a*u*(1-u)*(1-u)+3*b*u*u*(1-u)+u*u*u;}
  return function(t){
   if(t<=0)return 0; if(t>=1)return 1;
   var lo=0,hi=1,u=t;
   for(var i=0;i<26;i++){u=(lo+hi)/2; if(B(x1,x2,u)<t)lo=u; else hi=u;}
   return B(y1,y2,u);};}
 var E={move:bez(.4,0,.2,1),out:bez(.22,1,.36,1),inn:bez(.4,0,1,1),land:bez(.34,1.56,.64,1),
  lin:function(t){return Math.max(0,Math.min(1,t));}};
 function seg(e,t0,t1,f){return f(Math.max(0,Math.min(1,(e-t0)/(t1-t0))));}
 function lerp(a,b,u){return a+(b-a)*u;}
 function cl01(v){return Math.max(0,Math.min(1,v));}
 function now(){return performance.now();}
 function vis(b){return b.offsetParent!==null;}

 /* ---- the drawing ---- */
 function build(){
  top=document.querySelector('.top'); bar=$('tabbar'); sbar=$('secbar');
  if(!top||!bar||!sbar)return false;
  svg=document.createElementNS(NS,'svg');
  svg.setAttribute('class','navgoo-svg'); svg.setAttribute('aria-hidden','true'); svg.setAttribute('focusable','false');
  svg.innerHTML='<defs><filter id="navgooF" x="-20%" y="-50%" width="140%" height="200%">'
   +'<feGaussianBlur in="SourceGraphic" stdDeviation="5.5" result="b"/>'
   +'<feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"/></filter></defs>'
   +'<rect class="ng-track" x="0" y="'+TY+'" width="0" height="40" rx="20"/>'
   +'<g filter="url(#navgooF)">'
   +'<rect class="ng-pill" x="0" y="'+PY+'" width="0" height="32" rx="16"/>'
   +'<ellipse class="ng-fa" cx="0" cy="'+(PY+30)+'" rx="0" ry="0"/><path class="ng-shelf" d=""/>'
   +'<path class="ng-spine" d="" fill="none" stroke-width="12" stroke-linecap="round"/>'
   +'<ellipse class="ng-fb" cx="0" cy="'+(CT+2)+'" rx="0" ry="0"/><circle class="ng-drop" cx="0" cy="'+(CT-6)+'" r="0"/>'
   +'<rect class="ng-chip" x="0" y="'+CT+'" width="0" height="32" rx="16"/></g>';
  top.insertBefore(svg,top.firstChild);
  ['track','pill','fa','shelf','spine','fb','drop','chip'].forEach(function(k){el[k]=svg.querySelector('.ng-'+k);});
  return true;}
 function drawNeck(a,b,n){
  if(n<=0.001){el.fa.setAttribute('rx',0);el.fa.setAttribute('ry',0);el.fb.setAttribute('rx',0);el.fb.setAttribute('ry',0);
   el.shelf.setAttribute('d','');el.spine.setAttribute('d','');el.drop.setAttribute('r',0);return;}
  var uA=cl01(n/.25),uS=cl01((n-.15)/.7),uB=cl01((n-.8)/.2);
  function B3(u){var v=1-u,d=Math.min(18,Math.abs(b-a)*.5+8);
   var p1=N0+d*1.25*NK,p2=N1-d*1.25*NK;
   return [v*v*v*a+3*v*v*u*a+3*v*u*u*b+u*u*u*b, v*v*v*N0+3*v*v*u*p1+3*v*u*u*p2+u*u*u*N1];}
  var L=[],R=[],M=[],K=36,tip=B3(uS);
  for(var i=0;i<=K;i++){
   var u=uS*i/K,q=B3(u),q2=B3(Math.min(1,u+.004)),q1=B3(Math.max(0,u-.004));
   var tx=q2[0]-q1[0],ty=q2[1]-q1[1],tl=Math.hypot(tx,ty)||1,nx=-ty/tl,ny=tx/tl;
   var th=12+10*(Math.pow(1-u,2.5)*uA+Math.pow(u,2.5)*uB);
   L.push((q[0]+nx*th/2).toFixed(2)+' '+(q[1]+ny*th/2).toFixed(2));
   R.unshift((q[0]-nx*th/2).toFixed(2)+' '+(q[1]-ny*th/2).toFixed(2));
   M.push(q[0].toFixed(2)+' '+q[1].toFixed(2));}
  el.shelf.setAttribute('d',uS>0?'M'+L.join('L')+'L'+R.join('L')+'Z':'');
  el.spine.setAttribute('d',uS>0?'M'+M.join('L'):'');
  var ra=(9*Math.sqrt(uA)).toFixed(2),rb=(8*uB).toFixed(2);
  el.fa.setAttribute('cx',a.toFixed(2));el.fa.setAttribute('rx',ra);el.fa.setAttribute('ry',ra);
  el.fb.setAttribute('cx',b.toFixed(2));el.fb.setAttribute('rx',rb);el.fb.setAttribute('ry',rb);
  if(n<.999&&uS>0){el.drop.setAttribute('cx',tip[0].toFixed(2));el.drop.setAttribute('cy',tip[1].toFixed(2));
   el.drop.setAttribute('r',(8+2.5*Math.sin(Math.PI*uS)-3*uB).toFixed(2));}
  else el.drop.setAttribute('r',0);}
 /* one frame. P: px,pw,ph the section pill; n the neck's drawn length; k the
    tab pill's opening; cl,cr its edges; ch its height; b where the neck lands */
 function draw(P){
  if(!(P.pw>0)){el.pill.setAttribute('width',0);el.chip.setAttribute('width',0);drawNeck(0,0,0);return;}
  var py=PY+(32-P.ph)/2;
  el.pill.setAttribute('x',P.px.toFixed(2));el.pill.setAttribute('width',P.pw.toFixed(2));
  el.pill.setAttribute('y',py.toFixed(2));el.pill.setAttribute('height',P.ph.toFixed(2));el.pill.setAttribute('rx',(P.ph/2).toFixed(2));
  var a=P.c!=null?P.c:P.px+P.pw/2,b=P.b!=null?P.b:a;
  var chipOn=P.k>0.001&&P.cr>P.cl;
  if(P.rest&&chipOn){b=a;
   /* at rest the neck is the comp's static one: 18 wide, y 39 to 65 */
   drawNeck(a,b,0);
   el.shelf.setAttribute('d','M'+(a-9)+' '+(PY+22)+'L'+(a+9)+' '+(PY+22)+'L'+(a+9)+' '+(CT+6)+'L'+(a-9)+' '+(CT+6)+'Z');
  }else drawNeck(a,b,chipOn?P.n:0);
  if(chipOn){
   var cc=(P.cl+P.cr)/2,cw=18+(P.cr-P.cl-18)*P.k,ch=Math.min(P.ch,18+(P.ch-18)*Math.min(1,P.k*1.15));
   el.chip.setAttribute('x',(cc-cw/2).toFixed(2));el.chip.setAttribute('width',Math.max(0,cw).toFixed(2));
   el.chip.setAttribute('y',(CC-ch/2).toFixed(2));el.chip.setAttribute('height',ch.toFixed(2));el.chip.setAttribute('rx',(ch/2).toFixed(2));
  }else el.chip.setAttribute('width',0);}

 /* ---- what is lit, and where ---- */
 function rel(e){var r=e.getBoundingClientRect(),t=top.getBoundingClientRect();return {x:r.left-t.left,w:r.width};}
 function litSec(){return [].filter.call(sbar.querySelectorAll('.secb[aria-pressed="true"]'),vis)[0]||null;}
 function litTab(){return [].filter.call(bar.querySelectorAll('.tabtop[aria-pressed="true"]'),vis)[0]||null;}
 function rowTabs(){return [].filter.call(bar.querySelectorAll('.tabtop'),vis);}
 function setRow(o){rowOff=o;bar.style.transform=o?'translateX('+o.toFixed(2)+'px)':'';}
 function track(){var r=rel(sbar);el.track.setAttribute('x',r.x.toFixed(2));el.track.setAttribute('width',r.w.toFixed(2));}
 /* the destination as measured now: section pill, tab pill, the row's offset */
 function measure(){
  var s=litSec(),t=litTab(),G={sec:null,tab:null,px:0,pw:0,has:false,cl:0,cr:0,row:0,secEl:s,tabEl:t};
  if(!s)return G;
  var sr=rel(s);G.sec=s.getAttribute('data-sec');G.px=sr.x;G.pw=sr.w;
  if(t){var tr=rel(t),base=tr.x-rowOff,pc=sr.x+sr.w/2;
   G.has=true;G.tab=t.getAttribute('data-tabk');G.row=pc-(base+tr.w/2);
   G.cl=pc-tr.w/2;G.cr=pc+tr.w/2;}
  return G;}
 function restPose(G){return {px:G.px,pw:G.pw,ph:32,n:G.has?1:0,k:G.has?1:0,cl:G.cl,cr:G.cr,ch:32,rest:true};}
 function lit(G){
  [].forEach.call(top.querySelectorAll('.navon'),function(x){x.classList.remove('navon');});
  if(G.secEl)G.secEl.classList.add('navon');
  if(G.tabEl)G.tabEl.classList.add('navon');}
 function litSecOnly(G){
  [].forEach.call(sbar.querySelectorAll('.navon'),function(x){x.classList.remove('navon');});
  if(G.secEl)G.secEl.classList.add('navon');}
 function litTabOnly(G){
  [].forEach.call(bar.querySelectorAll('.navon'),function(x){x.classList.remove('navon');});
  if(G.tabEl)G.tabEl.classList.add('navon');}
 function clearTabs(){
  bar.style.opacity='';
  /* every tab, hidden ones too: a section left mid-pour keeps no faded label (QA, 20 December) */
  [].forEach.call(bar.querySelectorAll('.tabtop'),function(b){b.style.opacity='';b.style.transform='';});}
 function killGhost(){if(ghost&&ghost.parentNode)ghost.parentNode.removeChild(ghost);ghost=null;}
 function settle(G){
  anim=null;killGhost();clearTabs();setRow(G.row);track();draw(restPose(G));lit(G);cur=G;}

 /* ---- the frames ---- */
 function labels(e,t0){
  rowTabs().forEach(function(b,i){
   var v=seg(e,t0+30*i,t0+30*i+220,E.out);
   b.style.opacity=v.toFixed(3);b.style.transform='translateY('+(-4*(1-v)).toFixed(2)+'px)';});}
 function secFrame(e,a){
  var A=a.A,B=a.B,right=a.dir>0;
  var u=seg(e,60,380,E.move),ul=seg(e,120,440,E.move);
  var L0=A.px,R0=A.px+A.pw,L1=B.px,R1=B.px+B.pw;
  var px=lerp(L0,L1,right?ul:u),pr=lerp(R0,R1,right?u:ul);
  var ph=32-4*Math.sin(Math.PI*seg(e,60,440,E.lin));
  var o={px:px,pw:pr-px,ph:ph,ch:32};
  if(e<150){
   if(ghost)ghost.style.opacity=(1-seg(e,0,120,E.inn)).toFixed(3);
   o.n=A.has?1-seg(e,30,150,E.inn):0;o.k=A.has?1-seg(e,0,90,E.inn):0;o.cl=A.cl;o.cr=A.cr;
   draw(o);return;}
  if(!a.swapped){a.swapped=true;killGhost();bar.style.opacity='';
   rowTabs().forEach(function(b){b.style.opacity=0;});}
  setRow(lerp(B.row+28*a.dir,B.row,seg(e,150,470,E.out)));
  labels(e,200);
  if(e>=220&&!a.lit){a.lit=true;litSecOnly(B);}
  if(!B.has){o.n=0;o.k=0;o.cl=0;o.cr=0;draw(o);return;}
  o.n=seg(e,380,560,E.inn);o.k=seg(e,480,700,E.land);o.cl=B.cl;o.cr=B.cr;
  draw(o);}
 function tabFrame(e,a){
  var A=a.A,B=a.B,sq=32-3*Math.sin(Math.PI*seg(e,0,420,E.lin));
  var dir=B.row>A.row?1:-1,ant=-4*dir*Math.sin(Math.PI*seg(e,0,120,E.lin))*(1-seg(e,60,120,E.lin));
  var u=seg(e,60,420,E.move);
  setRow(lerp(A.row,B.row,u)+ant);
  var w=lerp(A.cr-A.cl,B.cr-B.cl,u),cx=B.px+B.pw/2;
  draw({px:B.px,pw:B.pw,ph:32,n:1,k:1,cl:cx-w/2,cr:cx+w/2,ch:sq});
  if(e>=160&&!a.lit){a.lit=true;litTabOnly(B);}}
 function frame(){
  if(!anim)return false;
  var e=now()-anim.t0;
  if(anim.kind==='sec')secFrame(e,anim);else tabFrame(e,anim);
  if(e>=anim.end){settle(anim.B);return false;}
  return true;}
 function loop(){
  if(looping)return; looping=true;
  (function f(){if(document.hidden){looping=false;if(anim)settle(anim.B);return;}
   if(frame())requestAnimationFrame(f);else looping=false;})();}

 /* ---- the entries ---- */
 function makeGhost(){
  killGhost();
  var t=top.getBoundingClientRect(),r=bar.getBoundingClientRect(),g=document.createElement('div');
  g.className='navghost';g.setAttribute('aria-hidden','true');
  [].forEach.call(bar.querySelectorAll('.tabgrp'),function(grp){
   if(getComputedStyle(grp).display==='none'&&!grp.querySelector('.tabtop'))return;
   var vb=[].filter.call(grp.querySelectorAll('.tabtop'),vis);
   if(!vb.length)return;
   vb.forEach(function(b){var c=b.cloneNode(true);c.removeAttribute('id');c.setAttribute('tabindex','-1');
    c.removeAttribute('title');g.appendChild(c);});});
  g.style.left=(r.left-t.left)+'px';g.style.top=(r.top-t.top)+'px';
  top.appendChild(g);ghost=g;}
 /* called by secPaint before it rewrites data-sec, with the section it is about to light */
 function pre(){
  if(!on||!cur||anim||RM.matches)return;
  if(cur.sec&&cur.has)makeGhost();}
 /* NOTHING MOVED, NOTHING MEASURED, 20 December. tabLitPaint runs on every
    Story render, a spoken turn included, and measure() reads the header's
    geometry, which forces the whole page to lay out at the moment the
    acknowledgement is due (talkack, CI 312 and 320 ms against 300). When the
    lit section and tab are the same elements, still pressed, at rest, there
    is nothing to draw: attributes only, no layout read. */
 function same(){
  if(anim||ghost||!cur||!cur.secEl||!cur.tabEl||bar.style.opacity!=='')return false;
  return cur.secEl.isConnected&&cur.tabEl.isConnected
   &&cur.secEl.getAttribute('aria-pressed')==='true'&&cur.tabEl.getAttribute('aria-pressed')==='true'
   &&top.getAttribute('data-sec')===cur.sec&&cur.tabEl.getAttribute('data-tabk')===cur.tab;}
 function sync(){
  if(!on)return;
  if(same())return;
  if(anim){var d=anim.B;settle(d);}
  var B=measure();
  if(!cur){settle(B);return;}
  var A=cur;
  if(B.sec===A.sec&&B.tab===A.tab){killGhost();bar.style.opacity='';return;}
  if(RM.matches||!B.sec||!A.sec){settle(B);return;}
  if(B.sec===A.sec){
   if(!B.has||!A.has){settle(B);return;}
   anim={kind:'tab',t0:now(),A:A,B:B,end:440,lit:false};
   cur=B;killGhost();loop();return;}
  var dir=(B.px+B.pw/2)>=(A.px+A.pw/2)?1:-1;
  anim={kind:'sec',t0:now(),A:A,B:B,dir:dir,end:820+30*Math.max(0,rowTabs().length-1),swapped:false,lit:false};
  cur=B;
  bar.style.opacity=0;setRow(B.row+28*dir);track();
  if(!A.has&&ghost)killGhost();
  frame();loop();}
 function relayout(){
  if(!on||anim)return;
  settle(measure());}
 function activate(){
  var want=MQ.matches&&!!top;
  if(want===on)return;
  on=want;top.classList.toggle('navgoo',on);
  if(on){cur=null;settle(measure());}
  else{anim=null;killGhost();clearTabs();setRow(0);draw({px:0,pw:0,ph:0,n:0,k:0,cl:0,cr:0,ch:0,rest:true});[].forEach.call(top.querySelectorAll('.navon'),function(x){x.classList.remove('navon');});}}
 function init(){
  if(!build())return;
  if(MQ.addEventListener)MQ.addEventListener('change',activate);
  addEventListener('resize',relayout);
  /* THE RING IS FOR THE KEYBOARD. A press never shows it, however the focus got there */
  addEventListener('keydown',function(e){if(e.key==='Tab'||e.key.indexOf('Arrow')===0||e.key==='Enter'||e.key===' ')top.classList.add('navkbd');},true);
  addEventListener('pointerdown',function(){top.classList.remove('navkbd');},true);
  /* the row is measured, so whatever moves it (a longer name in the pill, a late font) lays it out again */
  if(window.ResizeObserver){var ro=new ResizeObserver(function(){if(!anim)relayout();});ro.observe(sbar);ro.observe(bar);}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(relayout);
  activate();}
 init();
 return {pre:pre,sync:sync,relayout:relayout,state:function(){return {on:on,anim:!!anim,row:rowOff,sec:cur&&cur.sec,tab:cur&&cur.tab};}};
}());
