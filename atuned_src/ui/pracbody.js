/* ============================================================
   THE CLIENT'S BODY, the hero of the practitioner page, 25 December. The
   approved wireframe puts the real Body page drawing in the centre: the dark
   stage, front and back, the points filling with charge, the limb points, the
   seven pills down the middle, the wells and the flow.

   THE BODY PAGE'S OWN RENDERER DRAWS IT (ui/map.js, ui/bodyseats.js). Nothing
   here draws a point. BM is one state with one canvas and one loop, and it
   already moves between hosts (bmUse: the Body, the Masks door, the Avatar),
   so this is one more host, #prbody, with its own view: Nodes and Flow on,
   no overlay rail, no part buttons, no zoom.

   THE CLIENT'S NUMBERS ARE BORROWED FOR ONE CALL AND PUT BACK. The renderer
   reads charge off the shared address nodes, which are the signed in person's.
   pracBodyBorrow writes the client's values on, draws, and restores inside the
   same synchronous call, so no other page ever reads them. The same holds for
   what is held on the Body page (PMPICK, S.pin): a pick made there is not the
   client's.

   ON PAPER, the owner: "I like the practitioner clients with the white
   background. Use our new body stuff... Should be the same system." The
   renderer paints for a dark stage in literal colours, so this mount's own
   canvases turn each colour into its paper one as it is set (pbInk). Nothing
   in the renderer changes and the Body page's canvases are never touched.

   THE PRESS DIAL OPENS HERE TOO (ui/bodydial.js). The renderer's own presses
   write to the Body page's Selection, so the well is inert and this file
   answers: a part fans out, pointing names a point, and pressing a point on
   the dial opens the practitioner's own drill.
   ============================================================ */
var PB=null, PB_HOST=null, PB_EX={};
var PB_KEYS=['sq','jq','pole','open','held','rep'];
function pbNodes(){return W.concat(FIELD);}
function pbTake(){return pbNodes().map(function(n){return [n].concat(PB_KEYS.map(function(k){return n[k];}));});}
function pbPut(list){list.forEach(function(x){for(var i=0;i<PB_KEYS.length;i++)x[0][PB_KEYS[i]]=x[i+1];});}

/* a worked example is read in full by the engine, under its own state */
function pbReadExample(p){
 if(!PB_EX[p.nm])pracWith(p,function(r){PB_EX[p.nm]={nodes:pbTake(), r:r};});
 return PB_EX[p.nm];}
/* a real client is read off what their device shared and nothing else: each
   address's charge. The seven pills are the engine's own arithmetic over those
   charges (seatRows). No saboteur, complex or mask is drawn, because none was
   shared. The ground's tint takes their number where they have one. */
function pbReadLive(carry,sum){
 var was=pbTake(), base=compute(), by={}, out;
 carry.forEach(function(x){by[x.i]=x.sq;});
 pbNodes().forEach(function(n){var q=by[n.i]||0; n.sq=q; n.held=q; n.jq=0; n.pole=0; n.rep=0; n.open=clamp(1-q/10,0,1);});
 out={nodes:pbTake(), r:Object.assign({},base,{unread:false, CQ:(sum&&typeof sum.cq==='number')?sum.cq:50,
  seats:seatRows(), DQ:0, sabs:[], cxs:[], hys:[], sups:[], maskRing:[], loaded:[], carrying:[], heaviest:null})};
 pbPut(was);
 return out;}

function pracBodyBorrow(fn){
 if(!PB||PB.busy)return fn();
 var was=pbTake(), pick=PMPICK, pin=S.pin, hot=BMHOTSEAT;
 PB.busy=true; pbPut(PB.nodes); PMPICK=null; S.pin=null; BMHOTSEAT=null;
 try{return fn();}
 finally{pbPut(was); PMPICK=pick; S.pin=pin; BMHOTSEAT=hot; PB.busy=false;}}

/* the renderer's loop asks for itself by name, so one wrapper covers every
   frame drawn into this host and leaves every other host as it was */
var PB_FRAME=bmFrame;
bmFrame=function(now){
 if(PB&&BM.host&&BM.host===PB_HOST)return pracBodyBorrow(function(){PB_FRAME(now);});
 return PB_FRAME(now);};

/* ---------------- the paper palette ---------------- */
var PB_INKS={}, PB_SEATS=null;
function pbLum(c){var f=function(v){v/=255; return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);};
 return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2]);}
function pbHue(c){var hi=Math.max(c[0],c[1],c[2]), lo=Math.min(c[0],c[1],c[2]), d=hi-lo||1;
 var h=hi===c[0]?(c[1]-c[2])/d:hi===c[1]?2+(c[2]-c[0])/d:4+(c[0]-c[1])/d; return (h*60+360)%360;}
/* the page's own seat tones, each darkened only until it reads on white */
function pbSeats(){
 if(PB_SEATS)return PB_SEATS;
 var el=document.createElement('i'); document.body.appendChild(el);
 PB_SEATS=BANDS.map(function(b){
  el.style.color=''; el.style.color=seatCol(b);
  var m=getComputedStyle(el).color.match(/[\d.]+/g), c=m?m.slice(0,3).map(Number):bmSeatC(b);
  while((1.05/(pbLum(c)+.05))<3.4)c=c.map(function(v){return v*.92;});
  return {h:pbHue(bmSeatC(b)), c:c.map(Math.round)};});
 el.remove(); return PB_SEATS;}
function pbParse(s){
 if(s.charAt(0)==='#'){var h=s.slice(1); if(h.length===3)h=h.replace(/./g,'$&$&');
  return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16),1];}
 var m=s.match(/^rgba?\(([^)]*)\)/); if(!m)return null;
 var p=m[1].split(',').map(parseFloat); return [p[0],p[1],p[2],p.length>3?p[3]:1];}
/* a dark ground or pit turns white, the man a faint grey, white ink dark ink,
   and a seat's colour the page's deep tone of it. halo is a gradient stop: a
   coloured light is thinned, since on paper it would sit on the marks */
function pbInk(s,halo){
 var key=(halo?'h':'')+s, got=PB_INKS[key]; if(got!==undefined)return got;
 var c=pbParse(s), out=s;
 if(c){
  var hi=Math.max(c[0],c[1],c[2]), lo=Math.min(c[0],c[1],c[2]), a=c[3], to=null;
  if(hi===0){to=[60,64,70]; a=a*.09;}
  else if(hi<48)to=[255,255,255];
  else if(hi-lo<28){to=[38,40,44]; if(a>=.4)a=Math.max(a,.58);}
  else{var h=pbHue(c), best=null;
   pbSeats().forEach(function(x){var d=Math.abs(x.h-h); d=Math.min(d,360-d); if(!best||d<best[0])best=[d,x.c];});
   to=best[1]; if(halo)a=a*.3;}
  out='rgba('+to[0]+','+to[1]+','+to[2]+','+(+a.toFixed(3))+')';}
 return (PB_INKS[key]=out);}
/* one canvas of this mount, told to paint on paper */
function pbPaper(g){
 if(!g||g.pbPaper)return; g.pbPaper=true;
 var P=CanvasRenderingContext2D.prototype;
 ['fillStyle','strokeStyle','globalCompositeOperation'].forEach(function(k){
  var d=Object.getOwnPropertyDescriptor(P,k);
  Object.defineProperty(g,k,{configurable:true, get:function(){return d.get.call(this);},
   set:function(v){
    if(k==='globalCompositeOperation')v=(v==='screen'||v==='lighter')?'source-over':v;
    else if(typeof v==='string')v=pbInk(v);
    d.set.call(this,v);}});});
 ['createRadialGradient','createLinearGradient'].forEach(function(k){
  g[k]=function(){var G=P[k].apply(this,arguments), add=G.addColorStop;
   G.addColorStop=function(at,col){add.call(G,at,pbInk(col,true));}; return G;};});}
/* the look can change under a figure that is kept: the pens go back to their own ink */
function pbUnpaper(g){
 if(!g||!g.pbPaper)return; g.pbPaper=false;
 ['fillStyle','strokeStyle','globalCompositeOperation','createRadialGradient','createLinearGradient'].forEach(function(k){delete g[k];});}
/* the dial's dimming of the rest of the figure is its own cached canvas: on
   paper it washes toward white */
var PB_VEIL=bmDialVeil;
bmDialVeil=function(D){
 var cv=PB_VEIL(D);
 if(PB&&PB.paper&&BM.host===PB_HOST&&!cv.pbPaper){
  var g=cv.getContext('2d'); g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation='source-in';
  g.fillStyle='#FFFFFF'; g.fillRect(0,0,cv.width,cv.height); cv.pbPaper=true;}
 return cv;};

function pbName(pl){return pracUniq(pl.ids.map(function(i){var n=BY[i]; return n.n||n.k;})).join(' and ');}
/* what is under a point of the figure, in the renderer's own words */
function pracBodyAt(e){
 if(!PB_HOST||BM.host!==PB_HOST||!BM.sv)return null;
 var r=BM.sv.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top;
 return pracBodyBorrow(function(){
  var pk=bmPick(x,y), out={x:x, y:y, nm:'', place:pk.place||null, reg:pk.reg||null};
  if(pk.place)out.nm=pbName(pk.place);
  else if(pk.limb)out.nm=bmLimbTip(pk.limb).t;
  return out;});}
function pbWire(host){
 host.onpointermove=function(e){
  var a=pracBodyAt(e); if(!a)return;
  /* with the dial open it has the pointer and writes the name at its hub */
  if(BodyDial.open){pracBodyBorrow(function(){bmDialMove([a.x,a.y],e);});
   host.style.cursor=BM.sv.style.cursor; return;}
  BM.hoverPlace=a.place; BM.hoverView=0; BM.dirty=true; host.style.cursor=a.reg?'pointer':'';
  bmTip(a.nm?{t:a.nm, b:'', x:a.x, y:a.y}:null);};
 host.onpointerleave=function(){if(BM.host===host){BM.hoverPlace=null; BM.dirty=true;} bmTip(null);};
 host.onclick=function(e){
  var a=pracBodyAt(e); if(!a)return;
  var open=pracBodyBorrow(function(){
   var hit=bmDialHit(a.x,a.y,e.pointerType==='touch');
   if(hit){BodyDial.hover=hit.uid; bmDialTouched(); return hit.kind==='dot'?hit.id:null;}
   var reg=bmDialRegAt(a.x,a.y);
   if(!reg||BodyDial.open===reg.grp)bmDialClose(); else{bmTip(null); bmDialOpen(reg.grp);}
   return null;});
  if(open!=null)pracOpen('addr:'+open);};}

/* d is the centre's own data: an example row, or a live client's carry list */
function pracBodyMount(chost,d,reduced){
 var slot=chost.querySelector('#prbody'); if(!slot){pracBodyDrop(); return;}
 var who=slot.getAttribute('data-who');
 if(PB_HOST&&PB_HOST!==slot&&PB_HOST.getAttribute('data-who')===who){slot.parentNode.replaceChild(PB_HOST,slot);}
 else{pracBodyDrop(); bmDialReset(); PB_HOST=slot; pbWire(PB_HOST);}
 if(typeof S==='undefined'||S.tab!==TAB.PRACTITIONER)return;
 PB=d.ex?pbReadExample(d.ex):pbReadLive(d.carry,d.sum);
 var face=reduced?PRAC_FACE:'front', turned=BM.host===PB_HOST&&BM.face!==face;
 BMVIEW.prbody={on:{addr:1,flow:1,masks:0,sab:0,cx:0,hy:0,sup:0,heat:0,npath:0,nadi:0,mer:0},
  bar:true, one:!!reduced, face:face, say:'Body, front and back'};
 pracBodyBorrow(function(){bmRender(PB.r,PB_HOST);});
 if(turned){BM.face=face; BM.one=!!reduced; BM.W=0; BM.stillKey=''; BM.dirty=true;}
 if(!BM.well)return;
 BM.well.setAttribute('inert','');
 PB.paper=!!bmGround(PB_HOST); PB_HOST.classList.toggle('pr-paper',PB.paper);
 /* the dial's canvas is made here, so it is on paper from its first stroke */
 var dial=BM.well.querySelector('#bmdial');
 if(!dial){dial=document.createElement('canvas'); dial.id='bmdial'; dial.setAttribute('aria-hidden','true');
  dial.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:4';
  BM.well.appendChild(dial);}
 if(PB.paper){pbPaper(BM.ctx); pbPaper(BM.sctx); pbPaper(dial.getContext('2d')); BM.stillKey=''; BM.dirty=true;}
 else if(BM.ctx&&BM.ctx.pbPaper){pbUnpaper(BM.ctx); pbUnpaper(BM.sctx); pbUnpaper(dial.getContext('2d')); BodyDial.veil={}; BM.stillKey=''; BM.dirty=true;}}
/* the renderer is handed back clean: its own views, no host */
function pracBodyDrop(){
 if(PB_HOST){
  if(BM.host===PB_HOST){bmDialReset(); bmTip(null); PB_HOST.innerHTML=''; BM.host=null; BM.view=null;
   BM.ov.on=BMVIEW.emap.on; BM.bar=true; BM.one=false; BM.cv=null; BM.sv=null; BM.well=null;
   BM.hoverPlace=BM.hoverReg=null; BM.focK=null; BM.focA=0; BM.seatHtml=null;}}
 PB=null; PB_HOST=null;}
