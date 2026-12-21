/* ============================================================
   THE AVATAR STAGE'S AURA BANDS. Round 3 of the Avatar, 21 December, BUILD_PLAN
   step 7. One namespaced module, AVSF, and nothing global but that name.

   THE OWNER'S RULING (the ChatGPT design session, accepted): the auric field is
   bands that follow the body's silhouette, about half the radiance it had and
   tightened to the body, "each band's thickness is its percent of total
   weight". So a seat's band is as thick as that seat's share of the aura, which
   is auricField(r).aura.weights through stageRead (engine/charfield.js), the
   engine's own answer and not a number made here. The weakest seat sits
   innermost, against the body, and the strongest outermost. A seat with no
   share draws no band at all (Sofia's Crown is dark and has none). The bands
   together are one fixed budget deep, BUDGET figure units, times the aura's
   level, so a stronger aura is wider and a weaker one is thinner, and the
   shares are always the shares: the thicknesses sum to BUDGET x level.

   WEIGHT HERE IS THE SEAT'S SHARE OF THE AURA, aura.weights, and not a seat's
   charge (seatRows weight). They are different numbers and must not be mixed.

   WHAT IT DRAWS ON. The figure on the stage is the Body map's outline, an SVG
   path in the stage (#stage svg.bm-ps), so the bands are cut from that very
   path, placed by its own screen matrix: whatever size the stage is, the band
   is the figure's, edge to edge. A canvas under the figure (#iq), pointer
   events off. Called from envStagePaint (ui/envfx.js), which every paint of the
   page and every resize already goes through, so there is no loop of its own,
   nothing runs while the page is still, and off the Avatar it removes itself.
   Colours are PAL_FIELD, the product's seat set on the dark stage.

   AVSF.bands is pure and is what the gate holds: it takes the aura and returns
   the edges, inner to outer, in figure units. AVSF.last is what the last paint
   used, for the gate to read against the pixels.
   ============================================================ */
var AVSF=(function(){
 var BUDGET=5.3125, ORDER=['Root','Sacral','Solar','Heart','Throat','3rd Eye','Crown'];
 var K={cv:null, key:'', last:null};
 /* the edges, inner to outer. a is auricField(r).aura, or the stage read's own
    weights and level. Thickness of seat k = weights[k] x BUDGET x level. A seat
    with nothing is left out. Weakest first, ties to the lower seat, so the
    order is the same every paint. */
 function bands(weights,level,budget){
  var B=budget==null?BUDGET:budget, lv=Math.max(0,Math.min(1,+level||0)), w=weights||[], seats=[], cum=0, out=[], k;
  for(k=0;k<7;k++)if(+w[k]>0)seats.push(k);
  seats.sort(function(a,b){return w[a]-w[b]||a-b;});
  seats.forEach(function(s){var t=w[s]*B*lv; out.push({k:s, c0:cum, c:cum+t, t:t}); cum+=t;});
  return out;}
 function hex(h,a){var n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')';}
 function stage(){return document.getElementById('stage');}
 function on(){
  return typeof S!=='undefined'&&typeof TAB!=='undefined'&&S.tab===TAB.INTAKE&&document.body.classList.contains('avrender');}
 function off(){
  if(K.cv&&K.cv.parentNode)K.cv.parentNode.removeChild(K.cv);
  K.cv=null; K.key=''; K.last=null;}
 function mount(st){
  if(K.cv&&K.cv.parentNode===st)return K.cv;
  var cv=document.createElement('canvas'); cv.id='avsf'; cv.setAttribute('aria-hidden','true');
  cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:4;pointer-events:none';
  var iq=document.getElementById('iq'); st.insertBefore(cv,iq&&iq.parentNode===st?iq:st.firstChild);
  return K.cv=cv;}
 function paint(r){
  var st=stage(); if(!st||!on()){off();return;}
  var path=st.querySelector('svg.bm-ps .pm-vec path'), m=path&&path.getScreenCTM&&path.getScreenCTM();
  if(!path||!m||!path.getClientRects().length){
   /* the figure is written a moment after the page's own paint: ask again once */
   if(!K.retry){K.retry=1; requestAnimationFrame(function(){K.retry=0; paint(r);});}
   return;}
  var rd; try{rd=stageRead(r||computeSeen());}catch(e){rd=null;}
  var cv=mount(st), sr=st.getBoundingClientRect(), dpr=Math.min(2,window.devicePixelRatio||1);
  var w=Math.round(sr.width*dpr), h=Math.round(sr.height*dpr);
  if(!rd||!(rd.aura.level>0)){
   if(K.key!=='none'){cv.width=w; cv.height=h; K.key='none'; K.last={edges:[],scale:m.a,dpr:dpr};}
   return;}
  var d=path.getAttribute('d'), key=[w,h,m.a.toFixed(4),m.e.toFixed(1)-sr.left,m.f.toFixed(1)-sr.top,rd.aura.level.toFixed(5),
   rd.weights.map(function(v){return v.toFixed(5);}).join(),rd.open.map(function(v){return v.toFixed(4);}).join(),d.length].join('|');
  if(key===K.key)return; K.key=key;
  if(cv.width!==w||cv.height!==h){cv.width=w; cv.height=h;}
  var X=cv.getContext('2d'); X.setTransform(1,0,0,1,0,0); X.clearRect(0,0,w,h);
  var sil=new Path2D(), px=m.a*dpr;
  sil.addPath(new Path2D(d),new DOMMatrix([m.a*dpr,m.b*dpr,m.c*dpr,m.d*dpr,(m.e-sr.left)*dpr,(m.f-sr.top)*dpr]));
  var edges=bands(rd.weights,rd.aura.level), O=document.createElement('canvas'); O.width=w; O.height=h;
  var Q=O.getContext('2d');
  edges.forEach(function(e){
   Q.setTransform(1,0,0,1,0,0); Q.clearRect(0,0,w,h); Q.lineJoin='round';
   Q.globalCompositeOperation='source-over'; Q.lineWidth=e.c*2*px; Q.strokeStyle=hex(PAL_FIELD[ORDER[e.k]],1); Q.stroke(sil);
   Q.globalCompositeOperation='destination-out'; Q.lineWidth=e.c0*2*px; Q.stroke(sil); Q.fillStyle='#000'; Q.fill(sil);
   Q.globalCompositeOperation='source-over';
   X.save(); X.globalAlpha=.30+.22*rd.open[e.k]; if('filter' in X)X.filter='blur('+(.7*dpr)+'px)'; X.drawImage(O,0,0); X.restore();});
  K.last={edges:edges, scale:m.a, dpr:dpr, budget:BUDGET, level:rd.aura.level, weights:rd.weights.slice(), open:rd.open.slice()};}
 return {BUDGET:BUDGET, ORDER:ORDER, bands:bands, paint:paint, off:off, get last(){return K.last;}, get canvas(){return K.cv;}};
})();
