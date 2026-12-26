/* ============================================================
   THE PRESS DIAL, owner approval on the prototype: "That fan out. Excellent."

   Press a body part and its points open on one dial, centred on the figure's
   midline at that part's height, in two mirrored wings. One arc per chakra,
   Root inmost. Points sit 22 degrees apart, seven pairs to a wing, then a
   second arc. The heaviest pair of each chakra is level; the one left over in
   an odd count sits on the midline below. Limb diamonds keep their own side.
   Nothing is typed here: the parts are BMG.reg, the points BMG.places drawn
   where bmAt puts them, the diamonds limbPoints where bmLimbAt puts them, the
   charges and colours the map's own. No number is printed.

   The motion is one spring per point, stepped inside bmFrame's own loop. A
   still body (bmCalm, or the system's reduced motion) moves nothing.
   ============================================================ */
var BodyDial={open:null,hover:null,live:{},dirty:false,cv:null,veil:{},pill:null,
 R0:86,STEP:32,TH:22,PER:7,NR:7,DIM:.54,HUBW:150,
 ORDER:['Root','Sacral','Solar','Heart','Throat','3rd Eye','Crown'],SLOT:[0,1,-1,2,-2,3,-3],
 OUT:{s:620,d:33},IN:{s:1150,d:66}};
function bmDialStill(){return bmCalm()||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);}
function bmDialOn(){return !!(BM.bar&&BMG&&BM.W&&!bmAimZoomed());}
function bmDialRegs(key){return BMG.reg.filter(function(r){return r.grp===key;});}

/* ---------- the one layout rule ---------- */
function bmDialGeo(key){
 var v=key.indexOf('back:')===0?1:0;
 return [key,BM.W,BM.H,BM.face,bmOne()?1:0,BM.pan[bmPv(v)].cam.z.toFixed(3),BM.pan[bmPv(v)].cam.x.toFixed(2),
  BM.pan[bmPv(v)].cam.y.toFixed(2),BMCH.sig,BM.whoI].join('|');}
function bmDialLayout(key){
 var B=BodyDial, was=B.live[key], geo=bmDialGeo(key);
 if(was&&was.geo===geo)return was;
 var regs=bmDialRegs(key), v=regs[0].v, pi=bmPv(v), P=BM.pan[pi], world=50+bmVX(v);
 var mid=bmW2S(world,0,pi)[0];
 var py=regs.reduce(function(a,r){return a+bmW2S(world,(r.box[1]+r.box[3])/2,pi)[1];},0)/regs.length;
 var inPart=function(x,y){return regs.some(function(r){var b=r.box;return x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3];});};
 var screen=function(p){var at=bmAt(p,v);return bmW2S(at[0]+bmVX(v),at[1],pi);};
 var items=[];
 bmRegIds(regs).forEach(function(id){
  var n=BY[id], col=bmVivid(bmSeatC(n.b));
  var src=BMG.places.filter(function(p){return bmSolidOn(p,v)&&p.ids.indexOf(id)>=0&&inPart(bmPlaceX(p,v),p.y);}).map(screen);
  items.push({uid:'a'+id,kind:'dot',id:id,name:n.k,b:n.b,sq:n.sq||0,c:col,e:bmLift(col,.36),side:null,src:src,ord:id});});
 limbPoints().forEach(function(q,qi){
  if((q.face==='back'?1:0)!==v||!inPart(v?100-q.x:q.x,q.y))return;
  var w=bmLimbLoad(q), n=w.ch>0?BY[w.id]:null, col=n?bmVivid(bmSeatC(n.b)):BMC.ink, s=bmLimbAt(q,v);
  items.push({uid:'l'+qi,kind:'dia',limb:q,name:q.lab,b:n?n.b:null,sq:w.ch,c:col,e:col,side:s[0]<mid?0:1,src:[s],ord:1000+qi});});
 var rings=[], ring=0;
 B.ORDER.concat([null]).forEach(function(band){
  var list=items.filter(function(i){return i.b===band;}).sort(function(a,z){return z.sq-a.sq||a.ord-z.ord;});
  if(!list.length)return;
  var pairs=[], dots=list.filter(function(i){return i.side===null;}), dia=list.filter(function(i){return i.side!==null;});
  var right=dia.filter(function(i){return i.side===1;});
  dia.filter(function(i){return i.side===0;}).forEach(function(l){
   var at=-1; right.some(function(q,j){if(q.name===l.name){at=j;return true;}return false;});
   pairs.push([l,at<0?null:right.splice(at,1)[0]]);});
  right.forEach(function(r){pairs.push([null,r]);});
  var last=dots.length%2?dots.pop():null;
  for(var k=0;k<dots.length;k+=2)pairs.push([dots[k],dots[k+1]]);
  pairs.sort(function(a,z){return (z[0]||z[1]).sq-(a[0]||a[1]).sq;});
  var n=Math.max(1,Math.ceil(pairs.length/B.PER));
  pairs.forEach(function(pr,k){pr.forEach(function(i,s){
   if(!i)return;
   i.wing=s; i.ring=ring+Math.floor(k/B.PER); i.step=B.SLOT[k%B.PER]; i.R=B.R0+B.STEP*i.ring;
   var t=i.step*B.TH*Math.PI/180; i.dx=(s?1:-1)*i.R*Math.cos(t); i.dy=-i.R*Math.sin(t);});});
  if(last){last.wing=2; last.ring=ring+n-1; last.step=-4; last.R=B.R0+B.STEP*last.ring; last.dx=0; last.dy=last.R;}
  for(var j=0;j<n;j++)rings.push({R:B.R0+B.STEP*(ring+j),c:list[0].c,ring:ring+j});
  ring+=n;});
 /* the room the dial may take: its own figure's panel, never the seats' column, never off the stage */
 var L=P.x0+2, R=P.x0+P.w-2, top=7, bot=BM.H-5;
 if(bmTwin()){var half=bmPillW()/2+2; if(v)L=Math.max(L,BM.W/2+half); else R=Math.min(R,BM.W/2-half);}
 var lo=0, hi=0, wide=0;
 items.forEach(function(i){lo=Math.min(lo,i.dy);hi=Math.max(hi,i.dy);wide=Math.max(wide,Math.abs(i.dx));});
 var edge=B.NR+5, s=1;
 if(items.length)s=Math.min(1,(Math.min(mid-L,R-mid)-edge)/wide,(bot-top-2*edge)/(hi-lo));
 var cy=py;
 if(items.length)cy=Math.min(Math.max(py,top+edge-lo*s),bot-edge-hi*s);
 var old={}; if(was)was.items.forEach(function(i){old[i.uid]=i;});
 items.forEach(function(i){
  i.dx*=s; i.dy*=s; i.R*=s; i.x=mid+i.dx; i.y=cy+i.dy;
  var near=i.wing===2?[]:i.src.filter(function(q){return (q[0]<mid)===(i.wing===0);});
  i.from=(near.length?near:i.src)[0]||[mid,py];
  /* polar about the hub, so a point swings out on an arc and never on a straight line */
  var fx=i.from[0]-mid, fy=i.from[1]-cy; i.r0=Math.hypot(fx,fy); i.a1=Math.atan2(i.dy,i.dx);
  i.a0=i.r0<16?i.a1:Math.atan2(fy,fx);
  var da=i.a0-i.a1; while(da>Math.PI)da-=2*Math.PI; while(da<-Math.PI)da+=2*Math.PI;
  i.da=Math.max(-1.25,Math.min(1.25,da));
  /* overlap: the level pair leads, the rest of the wing follows, outer arcs a beat later */
  i.delay=Math.abs(i.step)*.011+i.ring*.013;
  var o=old[i.uid]; i.k=o?o.k:0; i.v=o?o.v:0; i.g=o?o.g:0; i.gv=o?o.gv:0; i.px=i.x; i.py=i.y;});
 rings.forEach(function(r){r.R*=s;});
 var D={key:key,geo:geo,v:v,nm:bmNm(regs[0].nm),regs:regs,items:items,rings:rings,cx:mid,cy:cy,s:s,
  dim:was?was.dim:0,dv:was?was.dv:0,clock:was?was.clock:0};
 B.live[key]=D; return D;}

/* ---------- opening and closing ---------- */
function bmDialTouched(){BodyDial.dirty=true;BM.dirty=true;}
function bmDialOpen(key){
 var B=BodyDial;
 if(!bmDialOn()||!bmDialRegs(key).length)return;
 if(B.open&&B.live[B.open])B.live[B.open].clock=0;
 delete B.veil[key];
 var D=bmDialLayout(key);
 delete B.live[key]; B.live[key]=D;          /* newest is drawn last */
 B.open=key; B.hover=null; D.clock=0;
 D.items.forEach(function(i){if(i.k<.05)i.v=-2.2;});   /* a small gather toward the body before it goes */
 if(BM.tipOn)bmTip(null); BM.tipKey='';
 bmDialSeats(); bmDialTouched();}
function bmDialClose(){
 var B=BodyDial; if(!B.open)return;
 if(B.live[B.open])B.live[B.open].clock=0;
 B.open=null; B.hover=null; bmDialSeats(); bmDialTouched();}
function bmDialReset(){
 var B=BodyDial; B.open=null; B.hover=null; B.live={}; B.veil={}; B.pill=null; bmDialSeats(); bmDialTouched();}
/* with one figure up the seven seats stand on its midline, under the dial, so they step out while it is open */
function bmDialSeats(){
 var k=BM.well&&BM.well.querySelector('#bmseatp'); if(!k)return;
 k.style.visibility=(BodyDial.open&&!bmTwin())?'hidden':'';}
/* a part's button in the rail */
function bmDialRail(pt,vn){
 var key=vn+':'+(vn==='back'?pt.b:pt.f);
 if(BodyDial.open===key)bmDialClose(); else bmDialOpen(key);}

/* ---------- pressing and pointing ---------- */
/* the part under a page point, with a few pixels of forgiveness round the outline */
function bmDialRegAt(sx,sy){
 var pk=bmPick(sx,sy); if(pk.reg)return pk.reg;
 for(var d=4;d<=12;d+=4)for(var a=0;a<8;a++){
  var q=bmPick(sx+d*Math.cos(a*Math.PI/4),sy+d*Math.sin(a*Math.PI/4)); if(q.reg)return q.reg;}
 return null;}
function bmDialHit(sx,sy,touch){
 var D=BodyDial.open&&BodyDial.live[BodyDial.open]; if(!D)return null;
 var best=null, bd=touch?16:12.5;
 D.items.forEach(function(i){if(i.k<.6)return;var d=Math.hypot(i.x-sx,i.y-sy);if(d<=bd){bd=d;best=i;}});
 return best;}
/* true when the dial has the pointer, so nothing under its veil answers a hover */
function bmDialMove(p,e){
 var B=BodyDial; if(!B.open)return false;
 var i=bmDialHit(p[0],p[1],e.pointerType!=='mouse'), h=i?i.uid:null;
 BM.sv.style.cursor=i||bmDialRegAt(p[0],p[1])?'pointer':'';
 BM.hoverReg=BM.hoverPlace=BM.hoverNpath=BM.hoverMask=BM.hoverMaskSab=BM.hoverHub=BM.hoverLimb=null;
 if(BM.tipKey){BM.tipKey='';bmTip(null);}
 if(e.pointerType==='mouse'&&h!==B.hover){B.hover=h;bmDialTouched();}
 return true;}
/* a release on the figure. True when it has been answered here */
function bmDialUp(e,p,drag){
 if(!BM.bar)return false;
 var B=BodyDial, i=bmDialHit(p[0],p[1],e.pointerType!=='mouse');
 if(i){
  B.hover=i.uid; i.gv=-9; bmDialTouched();   /* a press dips, then springs up */
  /* an address does what its row does anywhere: its tone, then its own answer */
  if(i.kind==='dot'){
   bmSonPress(e,sonifyRegister({kind:'address',id:i.id},sonifyMode()));
   if(typeof ANA_PICK!=='undefined')ANA_PICK=null;
   S.pin=null; runNodeDrill(BY[i.id]);}
  return true;}
 if(!bmDialOn())return false;
 var pk=bmPick(p[0],p[1]);
 if(drag.seat||pk.hub||(!pk.place&&(pk.sab||drag.mask))){bmDialClose();return false;}
 var reg=bmDialRegAt(p[0],p[1]);
 if(!reg){bmDialClose();return false;}
 if(pk.place||pk.nerve)bmSonPress(e,bmSonReading(pk,null));
 if(B.open===reg.grp){bmDialClose();bmOpenReg(reg,true);}
 else{bmDialOpen(reg.grp);bmOpenKey(reg.key,false);}
 return true;}
addEventListener('keydown',function(e){if(e.key==='Escape')bmDialClose();});

/* ---------- motion ---------- */
/* one step, from bmFrame. True while a frame needs drawing */
function bmDialStep(dt){
 var B=BodyDial, keys=Object.keys(B.live);
 if(!keys.length)return false;
 if(!BM.bar){bmDialReset();return true;}
 /* a figure opened into a region, or turned away, takes its dial down at once */
 var gone=bmAimZoomed()||(B.open&&bmOne()&&(B.open.indexOf('back:')===0)!==(BM.face==='back'));
 if(gone){bmDialReset();return true;}
 keys.forEach(function(key){
  if(key===B.open){var g=bmDialGeo(key);if(g!==B.live[key].geo){bmDialLayout(key);B.dirty=true;}}});
 var still=bmDialStill(), busy=false;
 keys.forEach(function(key){
  var D=B.live[key], on=key===B.open, to=on?1:0;
  if(still){
   if(D.dim!==to){busy=true;D.dim=to;}
   D.items.forEach(function(i){var gt=on&&i.uid===B.hover?1:0;if(i.k!==to||i.g!==gt)busy=true;i.k=to;i.v=0;i.g=gt;i.gv=0;});}
  else{
   for(var left=dt;left>0;left-=.004){
    var h=Math.min(left,.004); D.clock+=h;
    var q=on?900:700; D.dv+=(q*(to-D.dim)-2*Math.sqrt(q)*D.dv)*h; D.dim+=D.dv*h;
    if(Math.abs(to-D.dim)>.003)busy=true; else{D.dim=to;D.dv=0;}
    D.items.forEach(function(i){
     var sp=on?B.OUT:B.IN;
     if(D.clock>=i.delay*(on?1:.5)){i.v+=(sp.s*(to-i.k)-sp.d*i.v)*h;i.k+=i.v*h;if(!on&&i.k<0){i.k=0;i.v=0;}}
     if(Math.abs(to-i.k)>.0015||Math.abs(i.v)>.02)busy=true; else{i.k=to;i.v=0;}
     var gt=on&&i.uid===B.hover?1:0; i.gv+=(1500*(gt-i.g)-46*i.gv)*h; i.g+=i.gv*h;
     if(Math.abs(gt-i.g)>.004||Math.abs(i.gv)>.05)busy=true; else{i.g=gt;i.gv=0;}});}}
  if(!on&&D.dim===0&&D.items.every(function(i){return i.k===0;})){delete B.live[key];delete B.veil[key];busy=true;}});
 if(busy)B.dirty=true;
 return B.dirty;}

/* ---------- drawing ---------- */
/* the part that stays lit: the stage darkened, less so where the body and the part's own boxes are */
function bmDialVeil(D){
 var B=BodyDial, have=B.veil[D.key];
 if(have&&have.geo===D.geo)return have.cv;
 var o=document.createElement('canvas'); o.width=BM.cv.width; o.height=BM.cv.height;
 var g=o.getContext('2d'), v=D.v, P=BM.pan[bmPv(v)], c=P.cam;
 g.fillStyle='rgb(8,10,14)'; g.fillRect(0,0,o.width,o.height);
 g.setTransform(BM.dpr*c.z,0,0,BM.dpr*c.z,BM.dpr*(P.cx-c.x*c.z),BM.dpr*(BM.H/2-c.y*c.z));
 g.save(); g.clip(BMG.body[v]); g.beginPath();
 D.regs.forEach(function(r){var b=r.box;g.rect(b[0]+bmVX(v),b[1],b[2]-b[0],b[3]-b[1]);});
 g.globalCompositeOperation='destination-out'; g.fillStyle='rgba(0,0,0,'+(1-112/255)+')'; g.fill(); g.restore();
 B.veil[D.key]={geo:D.geo,cv:o}; return o;}
function bmDialMark(g,i,r){
 var held=i.sq>=.3, lv=Math.min(1,i.sq/10);
 var circ=function(rad,stroke,w,fill){g.beginPath();g.arc(0,0,rad,0,BMTAU);if(fill){g.fillStyle=fill;g.fill();}
  if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke();}};
 if(i.kind==='dot'){
  circ(r+2.6,null,0,'rgba(6,8,12,.94)');
  if(held){var a0=Math.asin(1-2*lv);g.beginPath();g.arc(0,0,r,a0,Math.PI-a0);g.closePath();g.fillStyle=bmRgba(i.c,1);g.fill();}
  circ(r,held?bmRgba(i.e,.95):bmRgba(BMC.ink,.58),1.5);
 }else{
  var d=r*1.18, path=function(k){g.beginPath();g.moveTo(0,-k);g.lineTo(k,0);g.lineTo(0,k);g.lineTo(-k,0);g.closePath();};
  path(d+3); g.fillStyle='rgba(6,8,12,.94)'; g.fill(); path(d);
  if(held){g.save();g.clip();g.fillStyle=bmRgba(i.c,1);g.fillRect(-d,d-2*d*lv,2*d,2*d*lv);g.restore();path(d);}
  g.strokeStyle=held?bmRgba(i.c,1):bmRgba(BMC.ink,.46); g.lineWidth=1.3; g.stroke();}}
/* the one name sits at the hub, inside the first ring, so it can never cover a point */
function bmDialName(g,D,text,c){
 var B=BodyDial, max=D.items.length?Math.min(B.HUBW,Math.max(96,2*B.R0*D.s*.87)):B.HUBW;
 g.font='600 13px Onest,system-ui,sans-serif';
 var wid=function(s){return g.measureText(s).width;}, lines=[text];
 if(wid(text)+22>max){
  var w=text.split(' '), best=null;
  for(var k=1;k<w.length;k++){var l=[w.slice(0,k).join(' '),w.slice(k).join(' ')], m=Math.max(wid(l[0]),wid(l[1]));
   if(!best||m<best[0])best=[m,l];}
  if(best)lines=best[1];}
 var wd=Math.min(max,Math.max.apply(null,lines.map(wid))+22), h=12+16*lines.length, x=D.cx, y=D.cy;
 if(!D.items.length)x=Math.max(wd/2+4,Math.min(BM.W-wd/2-4,x));
 B.pill={x:x-wd/2,y:y-h/2,w:wd,h:h,text:text};
 g.beginPath(); g.roundRect(x-wd/2,y-h/2,wd,h,14); g.fillStyle='rgba(10,12,17,.96)'; g.fill();
 g.strokeStyle=bmRgba(c,.8); g.lineWidth=1; g.stroke();
 g.fillStyle='#fff'; g.textBaseline='middle'; g.textAlign='center';
 lines.forEach(function(s,k){g.fillText(s,x,y-h/2+14.5+16*k,wd-12);});}
/* k is 0 on the body, 1 on the dial, past 1 while it overshoots; the point stretches along the way it is going and
   squashes as it lands, the same volume throughout */
function bmDialToken(g,D,i){
 var c=Math.max(0,Math.min(1,i.k)), rr=i.r0+(i.R-i.r0)*i.k, a=i.a1+i.da*(1-c)*(1-c);
 var x=D.cx+rr*Math.cos(a), y=D.cy+rr*Math.sin(a), sp=Math.max(-.16,Math.min(.3,i.v*.022));
 i.px=x; i.py=y;
 var r=(2.8+(BodyDial.NR-2.8)*c)*(1+.24*i.g);
 g.save(); g.translate(x,y); g.rotate(a); g.scale(1+sp,1/(1+sp)); g.rotate(-a); bmDialMark(g,i,r); g.restore();}
function bmDialDraw(){
 var B=BodyDial, well=BM.well; if(!well)return;
 var cv=B.cv;
 if(!cv||cv.parentNode!==well){
  if(!Object.keys(B.live).length)return;
  cv=well.querySelector('#bmdial');
  if(!cv){cv=document.createElement('canvas'); cv.id='bmdial'; cv.setAttribute('aria-hidden','true');
   cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:4';
   well.appendChild(cv);}
  B.cv=cv; B.dirty=true;}
 if(cv.width!==BM.cv.width||cv.height!==BM.cv.height){cv.width=BM.cv.width;cv.height=BM.cv.height;B.dirty=true;}
 if(!B.dirty)return; B.dirty=false;
 var g=cv.getContext('2d'); g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,cv.width,cv.height); B.pill=null;
 var list=Object.keys(B.live).map(function(k){return B.live[k];});
 list.forEach(function(D){
  if(D.dim<.004)return;
  g.save(); g.setTransform(BM.dpr,0,0,BM.dpr,0,0); g.beginPath(); g.roundRect(0,0,BM.W,BM.H,14); g.clip();
  g.setTransform(1,0,0,1,0,0); g.globalAlpha=B.DIM*Math.min(1,D.dim); g.drawImage(bmDialVeil(D),0,0); g.restore();});
 g.setTransform(BM.dpr,0,0,BM.dpr,0,0);
 list.forEach(function(D){
  var cur=D.key===B.open;
  if(!D.items.length){if(D.dim>.02){g.globalAlpha=Math.min(1,D.dim);bmDialName(g,D,D.nm+' \u00b7 no points',BMC.ink);g.globalAlpha=1;}return;}
  /* the arc is drawn by its own points: it reaches as far as they have opened */
  D.rings.forEach(function(r){[0,1].forEach(function(s){
   var on=D.items.filter(function(i){return i.ring===r.ring&&i.wing===s;}); if(!on.length)return;
   var k=on.reduce(function(m,i){return m+i.k;},0)/on.length, u=Math.max(0,Math.min(1,(k-.55)/.45)); if(u<=0)return;
   var steps=on.map(function(i){return i.step;});
   var hi=(Math.max.apply(null,steps)*B.TH+7)*u, lo=(Math.min.apply(null,steps)*B.TH-7)*u, rad=function(d){return d*Math.PI/180;};
   g.beginPath(); if(s)g.arc(D.cx,D.cy,r.R,rad(-hi),rad(-lo)); else g.arc(D.cx,D.cy,r.R,rad(180+lo),rad(180+hi));
   g.strokeStyle=bmRgba(r.c,.36*u); g.lineWidth=1; g.stroke();});});
  var top=null;
  D.items.forEach(function(i){if(!cur&&i.k<.02)return;if(cur&&i.uid===B.hover){top=i;return;}bmDialToken(g,D,i);});
  if(top){
   bmDialToken(g,D,top); var b=Math.max(0,top.g);
   g.beginPath(); g.arc(top.px,top.py,(B.NR+5.4)*(.7+.3*b),0,BMTAU); g.strokeStyle='rgba(255,255,255,'+Math.min(1,b)+')';
   g.lineWidth=1.4; g.stroke();
   g.save(); g.translate(D.cx,D.cy); var z=.9+.1*b; g.scale(z,z); g.translate(-D.cx,-D.cy); g.globalAlpha=Math.min(1,b*1.3);
   bmDialName(g,D,top.name,top.e); g.restore();}});}
