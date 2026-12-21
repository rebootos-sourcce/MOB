/* ============================================================
   THE AVATAR STAGE'S AURA BANDS. Avatar round 3, 21 December, AU1. One
   namespaced module, AVSF, and nothing global but that name.

   THE OWNER'S RULINGS (326 and 327): the auric field is bands that follow the
   body's silhouette, and each band is its seat's share of openness: o = 1 -
   resistance, p = o / sum(o), thickness T x p, T = 12 x the aura's level, taken
   from bandStack (engine/charfield.js) through stageRead. The weakest seat is
   innermost, against the body. No minimum width. A seat with no data has no
   band, and a profile nobody has read has no aura. Sofia's seven come out near
   equal, and that is drawn as it is. A dark seat (her Crown) keeps its full
   share and is drawn dim, lit being charLit. The stage stays the Snow #21272A.

   WHAT IT DRAWS ON. The figure is the Body map's outline in the stage (#stage
   svg.bm-ps), a closed path, so the bands are cut from that very path, placed
   by its own screen matrix, edge to edge at any stage size. T is in the
   comp's own figure (496 high); UNIT turns it into the stage figure's path
   units. A canvas under the figure (#iq), pointer events off, called from
   envStagePaint (ui/envfx.js), which every paint and resize already goes
   through. The old one-ring aura (.avf-aura) is hidden while bands draw, so
   there is one aura. Colours are PAL_FIELD, solid, tuned by alpha on the stage.

   AVSF.bands is pure and is what the gate holds. AVSF.last is what the last
   paint used.
   ============================================================ */
var AVSF=(function(){
 var UNIT=95.87/496, ORDER=['Root','Sacral','Solar','Heart','Throat','3rd Eye','Crown'];
 var K={cv:null, key:'', last:null};
 /* the edges, inner to outer, in the stage figure's path units: bandStack's
    own thickness t (the comp's units) times UNIT, touching from the body out */
 function bands(stack){
  var cum=0, out=[];
  (stack&&stack.insideOut||[]).forEach(function(e){var t=e.t*UNIT; out.push({k:e.k, share:e.share, c0:cum, c:cum+t, t:t}); cum+=t;});
  return out;}
 function hex(h,a){var n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')';}
 function stage(){return document.getElementById('stage');}
 function on(){
  return typeof S!=='undefined'&&typeof TAB!=='undefined'&&S.tab===TAB.INTAKE&&document.body.classList.contains('avrender');}
 function hideOld(h){var o=document.querySelector('#stage .avf-aura'); if(o)o.style.display=h?'none':'';}
 function off(){
  hideOld(false);
  if(K.cv&&K.cv.parentNode)K.cv.parentNode.removeChild(K.cv);
  K.cv=null; K.key=''; K.last=null;}
 function mount(st){
  if(K.cv&&K.cv.parentNode===st)return K.cv;
  var cv=document.createElement('canvas'); cv.id='avsf'; cv.setAttribute('aria-hidden','true');
  cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:4;pointer-events:none';
  var iq=document.getElementById('iq'); st.insertBefore(cv,iq&&iq.parentNode===st?iq:st.firstChild);
  return K.cv=cv;}
 function paint(r){
  var st=stage(); if(!st||!on()||(typeof avLayOn==='function'&&!avLayOn('aura'))){off();return;}
  var path=st.querySelector('svg.bm-ps .pm-vec path'), m=path&&path.getScreenCTM&&path.getScreenCTM();
  if(!path||!m||!path.getClientRects().length){
   /* the figure is written a moment after the page's own paint: ask again once */
   if(!K.retry){K.retry=1; requestAnimationFrame(function(){K.retry=0; paint(r);});}
   return;}
  var rd; try{rd=stageRead(r||computeSeen());}catch(e){rd=null;}
  var cv=mount(st), sr=st.getBoundingClientRect(), dpr=Math.min(2,window.devicePixelRatio||1);
  var w=Math.round(sr.width*dpr), h=Math.round(sr.height*dpr);
  if(!rd||!rd.bands.insideOut.length){ hideOld(false);
   if(K.key!=='none'){cv.width=w; cv.height=h; K.key='none'; K.last={edges:[],scale:m.a,dpr:dpr};}
   return;}
  var d=path.getAttribute('d'), key=[w,h,m.a.toFixed(4),m.e.toFixed(1)-sr.left,m.f.toFixed(1)-sr.top,rd.aura.level.toFixed(5),
   rd.bands.insideOut.map(function(e){return e.k+':'+e.t.toFixed(5);}).join(),rd.lit.map(function(v){return v.toFixed(4);}).join(),d.length].join('|');
  if(key===K.key)return; K.key=key;
  if(cv.width!==w||cv.height!==h){cv.width=w; cv.height=h;}
  var X=cv.getContext('2d'); X.setTransform(1,0,0,1,0,0); X.clearRect(0,0,w,h);
  var sil=new Path2D(), px=m.a*dpr;
  sil.addPath(new Path2D(d),new DOMMatrix([m.a*dpr,m.b*dpr,m.c*dpr,m.d*dpr,(m.e-sr.left)*dpr,(m.f-sr.top)*dpr]));
  hideOld(true);
  var edges=bands(rd.bands), O=document.createElement('canvas'); O.width=w; O.height=h;
  var Q=O.getContext('2d');
  edges.forEach(function(e){
   Q.setTransform(1,0,0,1,0,0); Q.clearRect(0,0,w,h); Q.lineJoin='round';
   Q.globalCompositeOperation='source-over'; Q.lineWidth=e.c*2*px; Q.strokeStyle=hex(PAL_FIELD[ORDER[e.k]],1); Q.stroke(sil);
   Q.globalCompositeOperation='destination-out'; Q.lineWidth=e.c0*2*px; Q.stroke(sil); Q.fillStyle='#000'; Q.fill(sil);
   Q.globalCompositeOperation='source-over';
   X.save(); X.globalAlpha=.34+.62*rd.lit[e.k]; if('filter' in X)X.filter='blur('+(.7*dpr)+'px)'; X.drawImage(O,0,0); X.restore();});
  K.last={edges:edges, scale:m.a, dpr:dpr, unit:UNIT, T:rd.bands.T, level:rd.aura.level, shares:rd.bands.shares.share.slice(), lit:rd.lit.slice()};}
 return {UNIT:UNIT, ORDER:ORDER, bands:bands, paint:paint, off:off, get last(){return K.last;}, get canvas(){return K.cv;}};
})();
