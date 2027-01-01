/* ============================================================
   MEDITATIVE JOURNEYS, the page, 26 December, under Play. His words: "Place
   this under play", "it needs to be frictionless, so please don't add any
   like third tier nonsense text. Keep it symbolic ... a visual system. Keep
   it very clean", and of the four drawn screens: "run with these screens.
   These are fine. Let's get these blocked in." A screen carries a name and at
   most one short thing; what a symbol means is on hover, tap and focus.

   Five views in one host, #jrny: home (ready journeys), play (the player and
   the made journey ready to play), ask (tell SeaQ), make (make your own),
   att (attention training). The left column (#medrail) holds the two doors
   and the person's own list; the Insight panel says the one line (medInsight).
   ============================================================ */
var MEDV={view:'home', fam:'day', len:0, cur:null, ask:null, make:null, care:null, more:false, rec:undefined,
 att:{scene:'nature', level:2, duration:360, beatMode:'off', hz:10}};
var MED_I={
 plus:'<path d="M12 5v14M5 12h14"/>', day:'<path d="M5 17a7 7 0 0 1 14 0M3 20h18M12 4v3M5 8l2 2M19 8l-2 2"/>',
 life:'<path d="M12 21v-9M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 12c0-4 3-6 7-6 0 4-3 6-7 6z"/>',
 phones:'<path d="M5 15v-2a7 7 0 0114 0v2"/><rect x="3.25" y="14" width="3.5" height="5.5" rx="1.5"/><rect x="17.25" y="14" width="3.5" height="5.5" rx="1.5"/>',
 journeys:'<path d="M5 18c0-6 7-3 7-6s7 0 7-6"/><circle cx="5" cy="20" r="1.8"/><circle cx="19" cy="4" r="1.8"/>',
 att:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="3.5" r="1.4"/><circle cx="12" cy="20.5" r="1.4"/><circle cx="3.5" cy="12" r="1.4"/><circle cx="20.5" cy="12" r="1.4"/>',
 rest:'<path d="M3 7c7 0 7 10 18 10"/>', rise:'<path d="M3 18c6 0 7-12 11-12s4 6 7 7"/>',
 own:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
 focus:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4" class="f"/>',
 switch:'<circle cx="5.5" cy="16" r="3"/><circle cx="18.5" cy="16" r="3" class="f"/><path d="M6 9.5c3-5 9-5 12 0M18 5v4.8h-4.6"/>',
 expand:'<circle cx="12" cy="12" r="2.2" class="f"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="10"/>',
 arrive:'<path d="M12 5v11M7 12l5 5 5-5M5 20h14"/>', ease:'<path d="M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0"/>',
 drift:'<path d="M20 15a8.5 8.5 0 1 1-9-11 7 7 0 0 0 9 11z"/>', stay:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2" class="f"/>',
 deepen:'<path d="M7 7l5 5 5-5M7 13l5 5 5-5"/>', close:'<path d="M5 14h14M8 18h8M10 10h4"/>',
 ground:'<path d="M12 4v10M6 18h12M9 21h6"/>', build:'<path d="M7 13l5-5 5 5M7 19l5-5 5 5"/>', climb:'<path d="M4 18l6-6 4 3 6-8M15 7h5v5"/>',
 peak:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 hold:'<circle cx="12" cy="12" r="8"/><path d="M9 12h6"/>', settle:'<path d="M7 5l5 5 5-5M5 15h14M8 19h8"/>',
 together:'<circle cx="12" cy="7.5" r="4"/><circle cx="12" cy="16.5" r="4"/><circle cx="7.5" cy="12" r="4"/><circle cx="16.5" cy="12" r="4"/>',
 phones:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
 spk:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
 round:'<ellipse cx="12" cy="13" rx="10" ry="5"/><circle cx="12" cy="9.5" r="2.6"/><circle cx="21" cy="11" r="1.6" class="f"/>',
 pause:'<path d="M9 7v10M15 7v10"/>', play:'<path d="M8 5.5l11 6.5-11 6.5z" class="f"/>', stop:'<rect x="7" y="7" width="10" height="10" rx="1.5" class="f"/>',
 care:'<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4.5M12 17.2v.1"/>', back:'<path d="M15 5l-7 7 7 7"/>', go:'<path d="M5 12h13M13 6l6 6-6 6"/>',
 save:'<path d="M6 4h12v16l-6-4-6 4z"/>', saved:'<path d="M6 4h12v16l-6-4-6 4z" class="f"/>', flag:'<path d="M6 21V4h11l-2.500 4 2.500 4H6"/>', ritual:'<path d="M5 6h14v13H5zM8 4v4M16 4v4M5 10h14M12 12v5M9.500 14.500h5"/>', bin:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
 none:'<circle cx="12" cy="12" r="8"/><path d="M6.5 17.5l11-11"/>',
 street:'<path d="M7 21L10 3M17 21L14 3M12 6v2M12 11v3M12 17v3"/>', nature:'<path d="M5 19C5 9 11 5 20 4c0 10-6 15-12 14M5 20c3-6 6-8 10-10"/>', interior:'<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
 bird:'<path d="M3 9c4 0 6 2 9 6 3-4 5-6 9-6-2 0-5-2-9 3C8 7 5 9 3 9z"/>', water:'<path d="M12 3.5c3.6 4.6 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2.4-6.4 6-11z"/>',
 wind:'<path d="M3 9h11a2.5 2.5 0 1 0-2.5-2.5M3 13h15a2.5 2.5 0 1 1-2.5 2.5M3 17h6"/>',
 frog:'<circle cx="7.5" cy="8" r="2.5"/><circle cx="16.5" cy="8" r="2.5"/><path d="M4 14c0-3 4-4.5 8-4.5s8 1.5 8 4.5-4 5-8 5-8-2-8-5zM9 15c2 1 4 1 6 0"/>',
 insect:'<ellipse cx="12" cy="13" rx="4" ry="6"/><path d="M10 7L8 4M14 7l2-3M8 11H4M16 11h4M8 15l-4 2M16 15l4 2"/>',
 owl:'<path d="M5 4l3 2.5h8L19 4v11a7 6 0 0 1-14 0z"/><circle cx="9" cy="11" r="1.8"/><circle cx="15" cy="11" r="1.8"/><path d="M12 14v2"/>',
 rain:'<path d="M7 14a4 4 0 1 1 1-7.9 5.5 5.5 0 0 1 10.5 2A3 3 0 0 1 17 14M8 17l-1 3M12.5 17l-1 3M17 17l-1 3"/>',
 dog:'<path d="M5 9l3-5 3 3h4l4 4v3l-4 1v5h-3v-4H9v4H6v-8z"/>', hammer:'<path d="M4 8l5-4 6 1-3 3 8 10-3 2-8-10-2 2z"/>',
 car:'<path d="M4 16v-4l2-5h12l2 5v4zM7 16v3M17 16v3M4 12h16"/>', bell:'<path d="M6 17c1-2 1-4 1-7a5 5 0 0 1 10 0c0 3 0 5 1 7zM10 20h4"/>',
 steps:'<ellipse cx="8" cy="8" rx="2.5" ry="4"/><ellipse cx="16" cy="14" rx="2.5" ry="4"/><path d="M7 15h2M15 21h2"/>',
 wood:'<path d="M4 18L20 6M9 14l-1-5M14 11l5 1"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 fan:'<circle cx="12" cy="12" r="1.8"/><path d="M12 10c-1-7 6-7 4-2M14 12c7-1 7 6 2 4M12 14c1 7-6 7-4 2M10 12c-7 1-7-6-2-4"/>',
 keys:'<circle cx="8" cy="9" r="4.5"/><path d="M11.5 12l8 8M16 16.5l3-3"/>', knock:'<path d="M6 21V3h12v18M14 12h.1M20 8l2-2M20 13h3"/>'};
var MED_SOUND_I={dog:'dog',hammer:'hammer',car:'car',bird:'bird',wind:'wind',bell:'bell',steps:'steps',rain:'rain',water:'water',frog:'frog',insect:'insect',owl:'owl',wood:'wood',clock:'clock',fan:'fan',keys:'keys',knock:'knock'};
/* a wave that quickens with the beat, and a moon for the night sound */
var MED_W={sleep:'<path d="M4 12c2-5 6-5 8 0s6 5 8 0"/>',drift:'<path d="M4 12c1.3-5 4-5 5.3 0s4 5 5.4 0 4-5 5.3 0"/>',
 calm:'<path d="M3 13l2.2-4 2.3 7 2.2-7 2.3 7 2.2-7 2.3 7 2.2-5 1.3 2"/>',focus:'<path d="M3 12l1.5-5 2 10 2-10 2 10 2-10 2 10 2-10 2 10 1.5-5"/>',
 spark:'<path d="M3 10v4M6 8v8M9 5v14M12 7v10M15 5v14M18 8v8M21 10v4"/>'};
var MED_MOON='<path d="M19 14.5A8 8 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>';
function medLayerMark(k){return k==='insect'?MED_MOON:MED_I[k||'none'];}
var MED_PHASES=[['focus','Focus'],['switch','Switch'],['expand','Expand']];
var MED_AT=[['heavy','Heavy','rest'],['restless','Restless','drift'],['stuck','Stuck','hold'],['ready','Ready','rise']];

function medSvg(p,c){return '<svg class="med-i'+(c?' '+c:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';}
function medSeatSvg(s){return medSvg(SEATGLYPH[BANDS[s]]||SEATGLYPH._);}
/* one button: an id of what it does, what it means for hover, tap and focus
   (the glossary, or a name read off a table), and its mark */
/* A hover says what a thing is, once. With no sentence in the glossary and
   the name already printed under the symbol, it says nothing: "Wind" over
   "Wind" sat on top of the minutes. */
function medBtn(act,arg,meaning,inner,cls,pressed,tip){
 var nm=meaning.replace(/^med /,''); nm=nm.charAt(0).toUpperCase()+nm.slice(1);
 return '<button type="button" class="med-b'+(cls?' '+cls:'')+'" data-med="'+act+'"'+(arg===null?'':' data-arg="'+esc(arg)+'"')
  +(pressed===undefined?'':' aria-pressed="'+!!pressed+'"')+medTip(nm,tip||unpackOf(meaning),inner)+' aria-label="'+esc(nm)+'">'+inner+'</button>';}
function medTip(nm,says,inner){
 if(!says&&inner.indexOf('<em>'+nm+'</em>')>=0)return '';
 return ' data-tip-k="'+esc(nm)+'" data-tip="'+esc(says||nm)+'"';}
function medHost(){return document.getElementById('jrny');}
function medLenNow(){if(!MEDV.len){var v=typeof devGet==='function'?devGet('medlen'):null; MEDV.len=medLen(v);} return MEDV.len;}
function medLenSet(n){MEDV.len=medLen(n); devSet('medlen',MEDV.len);}
/* the length: one small control that grows with the minutes, one press,
   remembered next time */
function medLenRow(now){
 return '<div class="med-len" role="group" aria-label="Minutes">'+MED_LENS.map(function(m,i){
  return '<button type="button" class="med-ln" data-med="len" data-arg="'+m+'" aria-pressed="'+(m===now)+'" aria-label="'+m+' minutes" style="--d:'+(44+i*6)+'px;--f:'+(14+i)+'px">'+m+'</button>';}).join('')+'</div>';}

/* ---- the journey in hand ---- */
/* a saved or made journey as the planner reads it, its places put in the
   order of the person's weights today */
function medSpecOf(j){
 if(!j)return null;
 if(j.ready||j.guided)return j;
 var order=medOrderNow(), s={nm:j.nm, art:j.art, q:j.q, arc:j.arc, layer:j.layer||'', music:j.music||'', beat:j.beat||0, saved:j.id||'', made:j.from?'said':'own', ref:j};
 if(j.seats&&j.seats.length)s.places=medMine(order,j.seats);
 return s;}
function medReady(id){var d=medDef(id); return {id:d.id, nm:d.nm, q:d.q, art:d.art, arc:d.arc, layer:devGet('medlayer')||'', ready:true};}
function medSaved(){return (typeof CURP!=='undefined'&&CURP&&CURP.journeys)||[];}

/* ---- a journey as a ritual step. jr on the plan is its key: a ready one's
   id, adv4, or a saved one's id ---- */
function medJrList(){
 var out=MED_JOURNEYS.map(function(d){return [d.id,d.nm];});
 var best=medBestEx();
 Object.keys(MED_ADV).forEach(function(c){if(medFound(+c,best))out.push(['adv'+c,MED_ADV[c].nm]);});
 medSaved().forEach(function(j){out.push([j.id,j.nm]);});
 return out;}
/* the best coherence on record; the name is older than the 1 January change and five tests hold it */
function medBestEx(){
 var best=0; try{best=computeSeen().CQ||0;}catch(e){}
 ((typeof CURP!=='undefined'&&CURP&&CURP.history)||[]).forEach(function(h){if(h&&h.cq>best)best=h.cq;});
 return best;}
function medJrName(k){var x=medJrList().filter(function(a){return a[0]===k;})[0]; return x?x[1]:'';}
function medJrOf(spec){
 if(!spec)return '';
 if(spec.adv)return 'adv'+spec.adv;
 if(spec.ready&&spec.id)return spec.id;
 return spec.saved||'';}
function medJrSpec(k){
 var a=/^adv(\d)$/.exec(k);
 if(a)return MED_ADV[+a[1]]?{adv:+a[1],conf:0,nm:MED_ADV[a[1]].nm,q:MED_ADV[a[1]].q,art:MED_ADV[a[1]].art,layer:'',ready:true}:null;
 if(medDef(k))return medReady(k);
 var j=medSaved().filter(function(x){return x.id===k;})[0]; return j?medSpecOf(j):null;}
/* pressed on the ritual: the same player, holding which ritual asked, at the
   minutes the ritual carries */
function medFromRitual(id){
 var p=ritPlans().filter(function(x){return x.id===id;})[0]; if(!p||!p.jr)return;
 var spec=medJrSpec(p.jr);
 if(!spec){status('That journey is no longer saved. Edit the ritual and pick another.','fail'); return;}
 spec.rit=p.id;
 var len=medLen(p.tm);
 setTab(TAB.JOURNEY); medLenSet(len); if(spec.adv)MEDV.advLen=len;
 MEDV.cur=spec; MEDV.view='play'; medRender(); medPlay();}
/* from the player: the ritual's own New pop-up, filled in */
function medToRitual(){
 var spec=MEDV.cur, k=medJrOf(spec); if(!k)return;
 var len=spec.adv?medAdvLen():medLenNow();
 medStop(); setTab(TAB.RITUAL); render();
 rit9PopOpen({kind:rit9KindOfStep('listen'), nm:ritPr('listen').nm, tm:String(len), jr:k});}

/* ---- the art: the achievement picture, finished and still ---- */
var MED_ART={};
function medArtPaint(){
 var h=medHost(); if(!h)return;
 var list=[].slice.call(h.querySelectorAll('canvas[data-medart]'));
 (function next(){
  var c=list.shift(); if(!c)return;
  if(c.isConnected&&typeof BADGEART!=='undefined'){
   var id=c.getAttribute('data-medart'), w=c.width, k=id+':'+w, src=MED_ART[k];
   /* a kept copy is looked at first: a lost one drew a black box for the
      rest of the visit (ui/artkeep.js) */
   if(!src||artBlank(src)){src=document.createElement('canvas'); src.width=w; src.height=c.height; BADGEART.still(id,src);
    if(artBlank(src))delete MED_ART[k]; else MED_ART[k]=src;}
   var x=c.getContext('2d'); x.clearRect(0,0,w,c.height); x.drawImage(src,0,0);}
  /* UNDER THE BOOT SHEET THEY ARE ALL PAINTED AT ONCE. One a frame keeps a
     press quick, and on the way in it showed the page with black boxes that
     filled one by one, again on every reload */
  if(!list.length)return;
  if(document.body.classList.contains('booted'))requestAnimationFrame(next); else next();})();}
function medArt(id,w){return '<canvas class="med-art" data-medart="'+esc(id)+'" width="'+w+'" height="'+Math.round(w*.35)+'" aria-hidden="true"></canvas>';}

/* ---- the arc: one smooth line, a mark where each chapter starts ---- */
function medPts(plan){
 var n=plan.ch.length, p=plan.ch.map(function(c,i){return [i*100/n,100-(c.y*100)];});
 p.push([100,100-plan.ch[n-1].y*70]); return p;}
function medSeg(a,b,u){var m=(a[0]+b[0])/2, v=1-u;
 return [v*v*v*a[0]+3*v*v*u*m+3*v*u*u*m+u*u*u*b[0], v*v*v*a[1]+3*v*v*u*a[1]+3*v*u*u*b[1]+u*u*u*b[1]];}
function medPath(p,to,u){
 var d='M'+p[0][0]+' '+p[0][1];
 for(var i=0;i<p.length-1&&i<=to;i++){
  var a=p[i], b=p[i+1], m=(a[0]+b[0])/2;
  if(i<to){d+=' C'+m+' '+a[1]+' '+m+' '+b[1]+' '+b[0]+' '+b[1];continue;}
  for(var k=1;k<=16;k++){var q=medSeg(a,b,u*k/16); d+=' L'+q[0].toFixed(2)+' '+q[1].toFixed(2);}}
 return d;}
function medArcHtml(plan){
 var p=medPts(plan);
 var marks=plan.ch.map(function(c,i){
  var place=c.k==='place', nm=place?BANDS[c.seat]:c.nm;
  var mark=place?medSeatSvg(c.seat):medSvg(MED_I[c.k]||MED_I.stay);
  return '<span class="med-nd'+(place?' med-seat':'')+'" data-i="'+i+'" tabindex="0" role="img" aria-label="'+esc(nm)+'" data-tip-k="'+esc(nm)+'" data-tip="'+esc(medMins(c.t1-c.t0))+'" style="left:'+p[i][0]+'%;top:'+p[i][1]+'%'+(place?';--c:'+seatCol(BANDS[c.seat]):'')+'">'+mark+'</span>';}).join('');
 var e=p[p.length-1];
 return '<div class="med-arc"><div class="med-arcin"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="med-line" d="'+medPath(p,p.length-2,1)+'"/><path class="med-done" id="meddone" d=""/></svg>'
  +marks+'<span class="med-end" style="left:'+e[0]+'%;top:'+e[1]+'%"></span><span class="med-dot" id="meddot" hidden></span><span class="med-left" id="medleft" aria-label="Time left"></span></div></div>';}
/* quiet, at the end of the line: minutes and seconds still to come */
function medClock(s){s=Math.max(0,Math.ceil(s)); return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
function medMins(s){var m=Math.round(s/30)/2; return m+(m===1?' minute':' minutes');}
function medProgress(){
 var fill=document.getElementById('advfill');
 if(fill&&MEDP.on&&MEDP.spec&&MEDP.spec.adv)fill.style.width=(100*medPos()/MEDP.plan.sec).toFixed(1)+'%';
 var h=medHost(); if(!h||(MEDV.view!=='play'&&MEDV.view!=='make')||!MEDP.on||MEDP.spec!==MEDV.cur)return;
 var dot=h.querySelector('#meddot'), done=h.querySelector('#meddone'); if(!dot||!done)return;
 var t=medPos(), i=medAtChapter(MEDP.plan,t), c=MEDP.plan.ch[i], p=medPts(MEDP.plan), u=Math.max(0,Math.min(1,(t-c.t0)/(c.t1-c.t0))), q=medSeg(p[i],p[i+1],u);
 dot.hidden=false; dot.style.left=q[0]+'%'; dot.style.top=q[1]+'%';
 var left=h.querySelector('#medleft'); if(left)left.textContent=medClock(MEDP.plan.sec-t);
 done.setAttribute('d',medPath(p,i,u));
 var sub=h.querySelector('#medsub'), nm=c.k==='place'?BANDS[c.seat]:c.nm; if(sub&&sub.textContent!==nm)sub.textContent=nm;
 h.querySelectorAll('.med-nd').forEach(function(n){n.classList.toggle('now',+n.getAttribute('data-i')===i);});}

/* ---- the views ---- */
function medCard(d){
 return '<button type="button" class="med-card" data-med="ready" data-arg="'+d.id+'">'+medArt(d.art,MEDV.artW)
  +'<span class="med-lab"><b>'+esc(d.nm)+'</b><span>'+esc(d.q)+'</span>'+medSvg(MED_I[d.arc],'med-arcg')+'</span></button>';}
function medFace(){
 var s=document.querySelector('#sumhello svg');
 return '<span class="med-face" aria-hidden="true">'+(s?s.outerHTML:medSvg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>'))+'</span>';}
function medSeg2(){
 return '<div class="med-seg" role="group" aria-label="Meditative journeys">'
  +'<button type="button" data-med="door" data-arg="home" aria-pressed="'+(MEDV.view!=='att')+'">'+medSvg(MED_I.journeys)+'<span>Journeys</span></button>'
  +'<button type="button" data-med="door" data-arg="att" aria-pressed="'+(MEDV.view==='att')+'">'+medSvg(MED_I.att)+'<span>Attention</span></button></div>';}
function medHomeHtml(){
 MEDV.artW=window.innerWidth<=720?360:686;
 var k=MEDV.fam==='life'?'life':'day', yours=medSaved();
 var fam=function(v,nm,ic){return '<button type="button" data-med="fam" data-arg="'+v+'" aria-pressed="'+(k===v)+'">'+medSvg(MED_I[ic])+'<span>'+nm+'</span></button>';};
 return '<div class="med-light">'+medSeg2()
  +'<div class="med-scroll"><div class="med-ways"><button type="button" class="med-mk" data-med="ask">'+medFace()+'<b>Tell SeaQ</b></button>'
  +'<button type="button" class="med-mk med-own" data-med="own">'+medSvg(MED_I.plus)+'<b>Make my own</b></button></div>'
  +(yours.length?'<div class="med-yours-ph">'+yours.map(function(j){return '<button type="button" data-med="saved" data-arg="'+esc(j.id)+'">'+medSvg(MED_I[j.arc])+'<span>'+esc(j.nm)+'</span></button>';}).join('')+'</div>':'')
  +'<div class="med-fam" role="group" aria-label="Ready made">'+fam('day','Your day','day')+fam('life','Your life','life')+'</div>'
  +'<div class="med-grid">'+MED_JOURNEYS.filter(function(d){return d.fam===k;}).map(medCard).join('')+'</div>'
  +(MED_GUIDED.length?'<h2 class="med-h">Guided</h2><div class="med-grid">'+MED_GUIDED.map(function(g){
     return '<button type="button" class="med-card" data-med="guided" data-arg="'+esc(g.id)+'">'+medArt(g.art,MEDV.artW)+'<span class="med-lab"><b>'+esc(g.nm)+'</b><span>'+esc(g.who||'')+'</span>'+medSvg(MED_I[g.arc||'rest'],'med-arcg')+'</span></button>';}).join('')+'</div>':'')
  +'</div>'+medLenRow(medLenNow())+'</div>';}
function medLayerNow(spec){var x=MED_LAYERS[0]; MED_LAYERS.forEach(function(l){if(l.k===(spec.layer||''))x=l;}); return x;}
function medControlsHtml(){
 var spec=MEDV.cur, on=MEDP.on&&MEDP.spec===spec, lay=medLayerNow(spec), spk=medSpk();
 var big=on&&!MEDP.paused?medBtn('pause',null,'med pause',medSvg(MED_I.pause),'med-big'):medBtn(on?'resume':'start',null,'med play',medSvg(MED_I.play),'med-big');
 return medBtn('round',null,'med 8d',medSvg(MED_I.round),'med-rd',medRound()&&!spk)
  +medBtn('phones',null,'med headphones',medSvg(MED_I.phones),'med-rd',!spk)
  +big
  /* stop stands beside pause, where the hand already is */
  +(on?medBtn('stop',null,'med stop',medSvg(MED_I.stop),'med-rd'):'')
  +medBtn('speakers',null,'med speakers',medSvg(MED_I.spk),'med-rd',spk)
  +medBtn('layer',null,lay.nm,medSvg(medLayerMark(lay.k)),'med-rd',!!lay.k,'A recording laid under it. Press for the next one.');}
function medPlayHtml(){
 var spec=MEDV.cur, on=MEDP.on&&MEDP.spec===spec, plan=on?MEDP.plan:medPlan(spec,medLenNow(),medOrderNow());
 var made=spec.made==='said';
 var sub=on?'':(spec.q?(made?srcMark('SeaQ made this from your words and your reading.'):'')+esc(spec.q):'');
 var kept=spec.saved&&medSaved().some(function(j){return j.id===spec.saved;});
 return '<div class="med-dark med-playv">'
  +medBtn('door','home','med back',medSvg(MED_I.back),'med-corner med-tl')
  +(spec.ref?medBtn(kept?'drop':'save',null,kept?'med remove':'med save',medSvg(kept?MED_I.bin:MED_I.save),'med-corner med-tr'):'')
  +(medJrOf(spec)&&!spec.rit?medBtn('toritual',null,'med ritual',medSvg(MED_I.ritual),'med-corner med-bl'):'')
  +'<div class="med-banner">'+medArt(spec.art,window.innerWidth<=720?688:1280)+'</div>'
  +'<div class="med-title"><b>'+esc(spec.nm)+'</b><span id="medsub">'+sub+'</span></div>'
  +medArcHtml(plan)
  +(on?'':medLenRow(medLenNow()))
  +'<div class="med-ctl" id="medctl">'+medControlsHtml()+'</div>'
  +medBtn('care',null,'med care',medSvg(MED_I.care),'med-corner med-br')+'</div>';}
function medCareHtml(){
 return '<div class="med-care" role="alertdialog" aria-label="Before you play"><div>'+medSvg(MED_I.care,'med-warn')
  +'<p>'+esc(unpackOf('med care'))+'</p><button type="button" class="med-ok" data-med="careok">OK</button></div></div>';}
function medKeepHtml(){
 return '<div class="med-care" role="alertdialog" aria-label="Keep this one?"><div>'+medSvg(MED_I.save,'med-warn')
  +'<p>Keep this one?</p><button type="button" class="med-ok" data-med="keepyes">Keep</button><button type="button" class="med-ok" data-med="keepno">No</button></div></div>';}
function medAskHtml(){
 var a=MEDV.ask, q, body;
 var need=medtellNext(a.ans,a.whole);
 if(need==='id'){
  q='What is going on?';
  body='<div class="med-chips">'+MED_JOURNEYS.map(function(d){return '<button type="button" data-med="ansid" data-arg="'+d.id+'">'+esc(d.nm)+'</button>';}).join('')+'</div>'
   +'<form class="med-say" id="medsay"><input id="medsaid" type="text" autocomplete="off" aria-label="Say it in your words" maxlength="300">'
   +'<button type="submit" class="med-b med-rd" aria-label="Send">'+medSvg(MED_I.go)+'</button></form>';}
 else if(need==='at'){
  q='Where are you with it?';
  body='<div class="med-chips">'+MED_AT.map(function(x){return '<button type="button" data-med="ansat" data-arg="'+x[0]+'">'+esc(x[1])+'</button>';}).join('')+'</div>';}
 else { q='How long?'; body=medLenRow(0); }
 return '<div class="med-dark med-askv">'+medBtn('door','home','med back',medSvg(MED_I.back),'med-corner med-tl')
  +'<div class="med-askbox">'+medFace()+'<p class="med-q" aria-live="polite">'+q+'</p>'+body+'</div></div>';}
function medAskNext(){
 var a=MEDV.ask;
 var need=medtellNext(a.ans,a.whole);
 if(!need){
  medLenSet(a.ans.len);
  MEDV.cur=medToldSpec(a.ans); MEDV.view='play'; MEDV.ask=null;
  /* told, then heard: it plays */
  medPlay(); medSay(MEDV.cur.nm+'.'); medRender(); return;}
 a.need=need;
 medSay({id:'What is going on?',at:'Where are you with it?',len:'How long?'}[need]);
 medRender();}
function medAskStart(){
 MEDV.view='ask'; MEDV.ask={ans:{}}; MEDV.cur=null; medRender(); medSay('What is going on?');}
function medMakeSpec(){
 var m=MEDV.make, beat=0; MED_BEATS.forEach(function(b){if(b.k===m.purpose)beat=b.hz;});
 var ref={from:'',nm:'Made by you',art:m.arc==='rise'?'ch:st:FL':'ch:st:NA',q:'',arc:m.arc,seats:m.seats.slice(),beat:beat,music:m.music,layer:m.layer};
 return medSpecOf(ref);}
/* HIS SCREEN FIVE: the arc on top, the seven places in their own colors, the
   five beats, the sounds, the arc and the minutes, then keep, play, ears */
function medMakeHtml(){
 var m=MEDV.make, on=MEDP.on&&MEDP.spec===MEDV.cur, max=MED_PLACES_AT[medLenNow()], spk=medSpk();
 var pick=function(act,arg,meaning,mark,nm,sel){return medBtn(act,arg,meaning,'<i>'+medSvg(mark)+'</i><em>'+nm+'</em>','med-orbp',sel);};
 var seats=BANDS.map(function(b,i){return medBtn('mseat',i,b,medSeatSvg(i),'med-pick med-seat',m.seats.indexOf(i)>=0).replace('<button ','<button style="--c:'+seatCol(b)+'" ');}).join('');
 var beats=MED_BEATS.map(function(b){return pick('mbeat',b.k,'med beat '+b.k,MED_W[b.k],b.nm,m.purpose===b.k);}).join('');
 var sounds=['rain','water','wind','insect'].map(function(k){var l=MED_LAYERS.filter(function(x){return x.k===k;})[0]; return pick('mlayer',k,l.nm,medLayerMark(k),l.nm,m.layer===k);}).join('')
  +pick('mmusic',m.music==='lofi'?'pad':'lofi','med lofi','<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5" class="f"/>','Lo-fi',m.music==='lofi');
 var arcs=['rest','rise'].map(function(a){return medBtn('marc',a,'med '+a,medSvg(MED_I[a])+'<em>'+(a==='rest'?'Rest':'Rise')+'</em>','med-pick med-word',m.arc===a);}).join('');
 var row=function(nm,inner,cls){return '<div class="med-mrow'+(cls?' '+cls:'')+'" role="group" aria-label="'+nm+'">'+inner+'</div>';};
 return '<div class="med-dark med-makev">'+medSeg2()
  +medArcHtml(on?MEDP.plan:medPlan(MEDV.cur,medLenNow(),medOrderNow()))
  +'<div class="med-mbox">'+row('Places, up to '+max,seats,'med-seats')+row('Purpose',beats,'med-five')+row('Sound',sounds,'med-five')
  +'<div class="med-mrow med-arclen">'+row('Arc',arcs)+medLenRow(medLenNow())+'</div></div>'
  +'<div class="med-ctl" id="medctl">'+medBtn('msave',null,'med save',medSvg(MED_I.save),'med-rd')
  +(on&&!MEDP.paused?medBtn('pause',null,'med pause',medSvg(MED_I.pause),'med-big'):medBtn(on?'resume':'start',null,'med play',medSvg(MED_I.play),'med-big'))
  +(on?medBtn('stop',null,'med stop',medSvg(MED_I.stop),'med-rd'):'')
  +medBtn(spk?'phones':'speakers',null,spk?'med speakers':'med headphones',medSvg(spk?MED_I.spk:MED_I.phones),'med-rd',!spk)+'</div>'
  +medBtn('care',null,'med care',medSvg(MED_I.care),'med-corner med-br')+'</div>';}
/* the person changed something while making: rebuild, and if it is sounding
   it changes under their ear from the same second */
function medMakeChange(){
 var was=MEDV.cur, on=MEDP.on&&MEDP.spec===was;
 MEDV.cur=medMakeSpec();
 if(on){var at=medPos(); MEDP.spec=MEDV.cur; MEDP.plan=medPlan(MEDV.cur,medLenNow(),medOrderNow()); MEDP.ch=-1;
  if(!MEDP.paused){medBuild(Math.min(at,MEDP.plan.sec-5)); medLayerLoad();} else MEDP.pos=Math.min(at,MEDP.plan.sec-5);}
 medRender();}

/* ---- a Compass adventure's card, in the Compass's panel ---- */
/* five minutes unless a person picks longer, and the pick is the card's own,
   so it does not move the length the journeys remember */
function medAdvLen(){return medLen(MEDV.advLen||5);}
function medAdvSpec(level,conf){var a=MED_ADV[level];
 if(MEDV.cur&&MEDV.cur.adv===level){MEDV.cur.conf=conf; delete MEDV.cur.rit; return MEDV.cur;}
 return {adv:level,conf:conf,nm:a.nm,q:a.q,art:a.art,layer:'',ready:true};}
function medAdvHtml(level){
 var a=MED_ADV[level], on=MEDP.on&&MEDP.spec&&MEDP.spec.adv===level, chord=medChord(level), top=chord.length?chord[0].w:0;
 /* one bar an address, low tone to high, as tall as its weight */
 var bars=chord.slice().sort(function(x,y){return x.hz-y.hz;}).map(function(v){
  return '<i style="height:'+Math.round(36+36*(top>0?v.w/top:.5))+'px'+(top>0&&v.w===top?';opacity:1':'')+'"></i>';}).join('');
 var big=on&&!MEDP.paused?medBtn('pause',null,'med pause',medSvg(MED_I.pause),'med-big'):medBtn(on?'resume':'advplay',null,'med play',medSvg(MED_I.play),'med-big');
 var care=MEDV.care?'<div class="med-advcare" role="alertdialog" aria-label="Before you play"><p>'+esc(unpackOf('med care'))+'</p><button type="button" class="med-ok" data-med="careok">OK</button></div>':'';
 return '<div class="cp med-adv"><div class="cp-ey"><span>Circle '+level+'</span></div><div class="cp-nm">'+esc(a.nm)+'</div>'
  +'<canvas class="med-advart" data-advart="'+a.art+'" width="480" height="168" aria-hidden="true"></canvas><p class="med-advq">'+esc(a.q)+'</p>'
  +'<div class="med-bars" role="img" aria-label="The notes of this level" style="--c:'+seatCol(BANDS[a.seat])+'">'+bars+'</div>'
  +(on?'<div class="med-advline" aria-hidden="true"><b id="advfill"></b></div>':medLenRow(medAdvLen()))
  +(care||'<div class="med-ctl">'+big+(on?medBtn('stop',null,'med stop',medSvg(MED_I.stop),'med-rd'):'')+medBtn('toritual',null,'med ritual',medSvg(MED_I.ritual),'med-rd')+medBtn('care',null,'med care',medSvg(MED_I.care),'med-rd')+'</div>')+(care?'':medQuestRow(level))+'</div>';}
function medAdvPaint(){
 var c=document.querySelector('#insight canvas[data-advart]'); if(!c||typeof BADGEART==='undefined')return;
 BADGEART.still(c.getAttribute('data-advart'),c); medProgress();}

/* ---- the Audio journey button, fifth under SeaQ's circle ---- */
/* HIS DRAWING OF 26 DECEMBER: she asks what you would like and the five
   choices stand beside her circle, under it on a phone, each a symbol with its
   name. They exist only after the press, are laid over the page so the circle
   never moves, and go on a second press, Escape, or leaving the page. */
var MED_AUDIO=[['day','Your day','day'],['life','Your life','life'],['own','Make my own','plus'],['att','Attention training','att'],['saved','Saved','save']];
function medAudioBtn(ring){
 return '<button type="button" class="st-qrl-btn" id="stcd-audio" aria-label="Ask SeaQ for something to listen to" aria-expanded="'+!!document.getElementById('staj')+'"'+unpAttr('cq audio',null,'Audio journey')+'>'
  +ring+'<g data-aj>'+(MEDP.on?MED_I.stop:MED_I.phones)+'</g></svg></button>';}
function medAudioShut(){
 var p=document.getElementById('staj'); if(p)p.remove();
 document.body.classList.remove('aj-open');
 var b=document.getElementById('stcd-audio'); if(b)b.setAttribute('aria-expanded','false');}
function medAudioPlace(){
 var p=document.getElementById('staj'), b=document.getElementById('stcd-audio'); if(!p)return;
 if(!b){medAudioShut(); return;}
 var face=(document.getElementById('srcface')||document.getElementById('stuni')||b).getBoundingClientRect();
 if(window.innerWidth<=720){
  var row=b.parentElement.getBoundingClientRect();
  p.style.width=''; p.style.left='0px'; p.style.top=Math.round(Math.min(row.bottom+12,window.innerHeight-p.getBoundingClientRect().height-70))+'px'; return;}
 /* CENTRED IN THE ROOM BETWEEN HER OUTER RING AND THE FRAME, the owner: even
    space, nothing pressed against a neighbor. The column was pushed out until
    it touched the frame's right edge. The ring is as wide as the face box is
    tall, and the frame is the stage */
 var ring=face.left+face.width/2+Math.min(face.width,face.height)/2;
 var edge=(document.getElementById('stage')||document.body).getBoundingClientRect().right;
 var w=Math.round(Math.min(320,edge-ring-48));
 p.style.width=w+'px';
 p.style.left=Math.round(ring+(edge-ring-w)/2)+'px';
 p.style.top=Math.round(Math.max(90,face.top+face.height/2-p.getBoundingClientRect().height/2))+'px';}
function medAudioToggle(){
 if(document.getElementById('staj')){medAudioShut(); return;}
 var b=document.getElementById('stcd-audio'); if(!b)return;
 var p=document.createElement('div'); p.id='staj'; p.setAttribute('role','group'); p.setAttribute('aria-label','What would you like to listen to');
 p.innerHTML=MED_AUDIO.map(function(a){return '<button type="button" data-aj="'+a[0]+'"><i>'+medSvg(MED_I[a[2]])+'</i><span>'+a[1]+'</span></button>';}).join('');
 /* one thing beside her at a time: whatever card or panel is there, or comes
    while the choices are open, is put away until they shut (head.html) */
 document.body.classList.add('aj-open');
 document.body.appendChild(p); b.setAttribute('aria-expanded','true'); medAudioPlace();
 medSay('What would you like to listen to?');}
function medAudioGo(k){
 medAudioShut(); setTab(TAB.JOURNEY);
 if(k==='own')MED_ACT.own();
 else if(k==='att')MED_ACT.door('att');
 else{ if(k==='day'||k==='life')MEDV.fam=k; MEDV.view='home'; medRender();
  if(k==='saved'&&!medSaved().length)status('Nothing saved yet.');}}
if(typeof document!=='undefined'){
 document.addEventListener('click',function(e){
  var t=e.target&&e.target.closest?e.target:null; if(!t)return;
  if(t.closest('#stcd-audio')){e.preventDefault(); if(MEDP.on){medStopAsked(); medRender();}
   /* never played or saved, the press asks first (ui/fivebuttons.js) */
   else if(document.getElementById('staj')||!(typeof fvPress==='function'&&fvPress('audio')))medAudioToggle(); return;}
  /* her other buttons open their own thing, so the choices go first */
  if(t.closest('.st-qrl-btn,#strtalk,#stkey'))medAudioShut();
  var c=t.closest('#staj [data-aj]'); if(c)medAudioGo(c.getAttribute('data-aj'));});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')medAudioShut();});
 window.addEventListener('resize',medAudioPlace);}

/* ---- an adventure as a side quest: play it to the end on three days ---- */
function medQuestDef(level){
 var a=MED_ADV[level], two=primaryTwo(CURP).two[0];
 return {id:'QA.adv'+level, v:1, kind:'side', from:'generated', title:a.nm, intention:'Play it to the end on three days.',
  arch:[questArch(two?two.nm:ARCH[0].nm)], pats:[], days:21,
  levels:[{n:1, time:5, how:'Listen to the end', practices:[{k:'practice', practice:'listen', say:'Play '+a.nm+' to the end.'}]}],
  evidence:{days:3}, after:{on:'ritual'}};}
/* the newest run of it, and where that stands; '' when there is none open */
function medQuestAt(level){
 var L=questRuns(CURP).filter(function(r){return r.q==='QA.adv'+level;}), run=L.length?L[L.length-1]:null;
 var st=run?questState(run).status:'';
 if(st==='declined'||st==='cancelled'){st=''; run=null;}
 return {run:run, st:st};}
function medQuestDo(how){
 var level=typeof CONE!=='undefined'&&CONE.adv; if(!level||!avOwn())return;
 var x=medQuestAt(level), by={by:'person'}, r;
 if(how==='delete'){if(!x.run)return; r=x.st==='offered'?questDecline(CURP,x.run.id,{by:'person', gone:true}):questCancel(CURP,x.run.id,{by:'person', gone:true});}
 else if(x.run&&x.st==='accepted'){
  if(how!=='start')return;
  if(questActive(CURP,'side').length){status('Another side quest is on. This one waits as saved.'); return;}
  r=questStart(CURP,x.run.id,by);}
 else if(!x.run)r=questTake(CURP,medQuestDef(level),1,{from:'rule', by:'person', start:how==='start'&&!questActive(CURP,'side').length});
 else return;
 if(!questKeep(CURP,r).ok){status('That did not save. Nothing changed.','fail'); return;}
 var now=medQuestAt(level).st;
 status(how==='delete'?'Deleted.':now==='active'?'Your side quest is on.':how==='start'?'Another side quest is on. This one waits as saved.':'Saved. It is on your quest page.');
 questPaint(); medRender();}
/* a real end counts the day, once; the quest store keeps one a day */
function medQuestKept(level){
 if(!avOwn())return;
 var q=medQuestAt(level); if(q.st!=='active')return;
 var t=questRead(CURP,q.run), x=t&&t.practices[0]; if(!x||x.done)return;
 if(!questKeep(CURP,questPress(CURP,q.run.id,x.id,{by:'person'})).ok){status('That did not save. Your side quest did not take the day.','fail'); return;}
 questPaint(); medRender();}
function medQuestRow(level){
 if(!avOwn())return '';
 var x=medQuestAt(level), on=x.st==='active'||x.st==='paused'||x.st==='completed';
 var n=x.run?Math.min(3,questDays(CURP,x.run).length):0, dots='';
 for(var i=0;i<3;i++)dots+='<i'+(i<n?' class="on"':'')+'></i>';
 return '<div class="med-ctl med-advq3" role="group" aria-label="Side quest">'
  +(on?'<span class="med-days" tabindex="0" aria-label="'+n+' of 3 days" data-tip="'+esc(unpackOf('med quest days'))+'">'+dots+'</span>':medBtn('qstart',null,'med quest start',medSvg(MED_I.flag),'med-rd'))
  +(x.run?(x.st==='completed'?'':medBtn('qdelete',null,'med quest delete',medSvg(MED_I.bin),'med-rd')):medBtn('qsave',null,'med quest save',medSvg(MED_I.save),'med-rd'))
  +'</div>';}

/* ---- asked for by name, by voice or typed (engine/medsay.js) ---- */
var MED_SAID=0;
function medHears(){return MEDP.on||(typeof MEDT!=='undefined'&&MEDT.on);}
/* a group's name only means a group just after she has listed them */
function medAsked(){return Date.now()-MED_SAID<60000;}
function medRemember(spec){var k=medJrOf(spec)||(spec.plain?'plain:'+spec.layer:''); if(k)devSet('medlast',k);}
function medPlain(k){
 var l=MED_LAYERS.filter(function(x){return x.k===k;})[0];
 return {nm:l.nm, q:'', art:'ch:st:NA', arc:'rest', layer:k, music:'', beat:0, plain:true, ready:true};}
/* everything there is to play, as [what it may be called, its name, key] */
function medNames(){
 var out=[];
 /* theirs first, so "my money journey" is the one they made */
 medSaved().forEach(function(j){out.push([String(j.nm).toLowerCase(),j.nm,j.id]);});
 MED_JOURNEYS.forEach(function(d){out.push([d.nm.toLowerCase(),d.nm,d.id]); if(d.id!==d.nm.toLowerCase())out.push([d.id,d.nm,d.id]);});
 MED_LAYERS.forEach(function(l){if(l.k){out.push([l.nm.toLowerCase(),l.nm,'plain:'+l.k]); if(l.k!==l.nm.toLowerCase())out.push([l.k,l.nm,'plain:'+l.k]);}});
 var best=medBestEx();
 Object.keys(MED_ADV).forEach(function(c){if(medFound(+c,best))out.push([MED_ADV[c].nm.toLowerCase(),MED_ADV[c].nm,'adv'+c]);});
 out.push(['birds','Birds','plain:bird'],['owls','Owl','plain:owl'],['something calm','Calm','calm'],['something relaxing','Calm','calm'],['something for sleep','Sleep','sleep'],['attention training','Attention training','att'],['attention','Attention training','att']);
 return out;}
function medNear(a,b){
 var i,j,prev=[],cur;
 for(j=0;j<=b.length;j++)prev[j]=j;
 for(i=1;i<=a.length;i++){cur=[i]; for(j=1;j<=b.length;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1)); prev=cur;}
 return prev[b.length];}
function medQuick(id,len){
 MED_TELL={ans:{id:id,len:len}, need:'', at:Date.now(), quick:true};
 if(MEDP.on)medStop();
 return medTellGo();}
function medSayPlay(arg){
 var at=String(arg).split('|'), name=at[0].replace(/^my /,''), min=+at[1]||0;
 if(name==='sleepscape'||name==='any')return medQuick(name==='any'?'':'sleep',min);
 var all=medNames(), hit=null;
 if(/^(?:last one|last journey|last sound|last)$/.test(name)){
  var k=devGet('medlast'); hit=all.filter(function(x){return x[2]===k;})[0];
  if(!hit)return 'You have not played one yet. Say what sounds do I have.';}
 else{
  hit=all.filter(function(x){return x[0]===name;})[0];
  if(!hit){
   var part=all.filter(function(x){return x[0].indexOf(name)>=0;}), names=part.map(function(x){return x[1];}).filter(function(n,i,a){return a.indexOf(n)===i;});
   if(names.length===1)hit=part[0];
   else if(names.length>1)return names.slice(0,2).join(' or ')+'?';
   else{
    var near=all.slice().sort(function(a,b){return medNear(name,a[0])-medNear(name,b[0]);}).map(function(x){return x[1];}).filter(function(n,i,a){return a.indexOf(n)===i;});
    return 'I do not have '+name+'. The nearest are '+near[0]+' and '+near[1]+'.';}}}
 if(min)medLenSet(min);
 else if(MED_JOURNEYS.some(function(d){return d.id===hit[2]&&(name===d.id||name===d.nm.toLowerCase());}))return medQuick(hit[2],0);
 if(hit[2]==='att'){setTab(TAB.JOURNEY); MED_ACT.door('att'); return 'Attention training. Press play when you are ready.';}
 var spec=hit[2].indexOf('plain:')===0?medPlain(hit[2].slice(6)):medJrSpec(hit[2]);
 if(!spec)return 'That one is no longer saved.';
 spec.voice=true; MEDV.cur=spec; MEDV.view='play';
 /* the care note is read before the first play ever, and it is on the player */
 if(!devGet('medcare')){setTab(TAB.JOURNEY); MEDV.cur=spec; MEDV.view='play'; medRender(); medPlay(); return hit[1]+'. Read the note first.';}
 if(!medStart(spec,spec.adv?medAdvLen():medLenNow()))return 'This browser would not open sound.';
 medRender(); return hit[1]+'.';}
function medSayList(){
 var g=['Your day','your life','attention training','nature sounds','saved'], best=medBestEx();
 if(Object.keys(MED_ADV).some(function(c){return medFound(+c,best);}))g.push('Compass adventures');
 MED_SAID=Date.now();
 /* the same choices as symbols beside her circle, for a press */
 if(S.tab===TABREAL(TAB.STORY)&&!document.getElementById('staj'))medAudioToggle();
 return g.slice(0,-1).join(', ')+' and '+g[g.length-1]+'. Which one?';}
function medSayGroup(k){
 MED_SAID=Date.now();
 var few=function(a){return a.slice(0,3).join(', ')+(a.length>3?' and more':'');};
 var L;
 if(k==='your day'||k==='your life'){var f=k==='your day'?'day':'life'; L=MED_JOURNEYS.filter(function(d){return d.fam===f;}).map(function(d){return d.nm;});}
 else if(k==='nature sounds'||k==='nature')L=MED_LAYERS.filter(function(l){return l.k;}).map(function(l){return l.nm;});
 else if(k==='saved'){L=medSaved().map(function(j){return j.nm;}); if(!L.length)return 'Nothing is saved yet.';}
 else if(k==='attention training')return medSayPlay('attention training|0');
 else{var best=medBestEx(); L=Object.keys(MED_ADV).filter(function(c){return medFound(+c,best);}).map(function(c){return MED_ADV[c].nm;}); if(!L.length)return 'You have not found one yet.';}
 return few(L)+'. Say play and a name.';}
function medSayCtl(k){
 if(typeof MEDT!=='undefined'&&MEDT.on){ if(k==='stop'){medAttStop(); medRender(); return 'Stopped.';} if(k==='pause'||k==='resume'){medAttPause(); return '';} }
 if(!MEDP.on)return 'Nothing is playing.';
 if(k==='stop'){var was=MEDP.spec; medStop(); var ask=medOfferKeep(was); medRender(); return ask?'Stopped. '+ask:'Stopped.';}
 if(k==='pause'){medPause(); return 'Paused.';}
 if(k==='resume'){medResume(); return '';}
 MEDP.vol=Math.max(.25,Math.min(1.6,(MEDP.vol||1)*(k==='louder'?1.4:1/1.4)));
 if(MEDP.knob)MEDP.knob.gain.setTargetAtTime(MEDP.vol,MEDP.knob.context.currentTime,.1);
 return k==='louder'?'Louder.':'Softer.';}
cqPlug({id:'medsound',read:{medtell:medSayTell, medans:medSayAns, medkeep:medSayKeep, medlist:medSayList, medgroup:medSayGroup, medplay:medSayPlay, medctl:medSayCtl}});
/* ---- what she was told to make ---- */
var MED_TELL=null, MED_KEEPQ=null, MED_WAIT_MS=90000;
function medNeed(){
 if(MED_TELL&&Date.now()-MED_TELL.at>MED_WAIT_MS)MED_TELL=null;
 return MED_TELL?MED_TELL.need:'';}
/* asked for by name: which one, then how long, and nothing else */
var MEDQUICK_Q={id:'Which one: Sleep, Calm, Anxious or Grief?',len:'For how long: five, ten, fifteen or twenty minutes?'};
function medTellGo(){
 var a=MED_TELL.ans, need=MED_TELL.quick?(!a.id?'id':!a.len?'len':''):medtellNext(a,MED_TELL.whole);
 if(MED_TELL.quick&&need){MED_TELL.need=need; MED_TELL.at=Date.now(); return MEDQUICK_Q[need];}
 if(need){MED_TELL.need=need; MED_TELL.at=Date.now(); return MEDTELL_Q[need];}
 var quick=MED_TELL.quick; MED_TELL=null;
 var spec=quick?medJrSpec(a.id):medToldSpec(a); if(!spec)return 'That one is no longer saved.'; medLenSet(a.len); spec.voice=true; MEDV.cur=spec; MEDV.view='play';
 var said=spec.nm+', '+medLen(a.len)+' minutes.';
 /* the care note is read before the first play ever, and it is on the player */
 if(!devGet('medcare')){setTab(TAB.JOURNEY); MEDV.cur=spec; MEDV.view='play'; medRender(); medPlay(); return said+' Read the note first.';}
 if(!medStart(spec,medLenNow()))return 'This browser would not open sound.';
 medRender(); return said;}
function medToldSpec(a){
 var m=medMade(a,medOrderNow()), layer=a.layer||'';
 var spec=medSpecOf({from:m.from,nm:m.nm,art:m.art,q:m.q,arc:m.arc,seats:m.seats,layer:layer});
 /* offered once, when it ends or they stop it, and never in the middle */
 spec.offer=true; return spec;}
function medSayTell(arg){
 MED_TELL={ans:{}, need:'', at:Date.now(), whole:false};
 var got=JSON.parse(arg); Object.keys(got).forEach(function(k){if(got[k])MED_TELL.ans[k]=got[k];});
 MED_TELL.whole=!!(MED_TELL.ans.id&&MED_TELL.ans.len);
 if(MEDP.on)medStop();
 return medTellGo();}
function medSayAns(arg){
 if(!MED_TELL)return '';
 var got=JSON.parse(arg); if(got.cancel){MED_TELL=null; return 'Okay. Nothing has started.';}
 Object.keys(got).forEach(function(k){if(got[k])MED_TELL.ans[k]=got[k];});
 return medTellGo();}
/* THE ONE OFFER TO KEEP IT. Answers the line she says, or '' when there is
   nothing to ask */
function medOfferKeep(spec){
 if(!spec||!spec.offer||spec.saved||!CURP||PROFILES.indexOf(CURP)<0)return '';
 spec.offer=false; MED_KEEPQ={spec:spec, at:Date.now()};
 /* her page hears the answer; its own player shows the two buttons */
 if(S.tab===TAB.JOURNEY)MEDV.keepq=true;
 return 'Keep this one?';}
function medKeepWaits(){return !!(MED_KEEPQ&&Date.now()-MED_KEEPQ.at<MED_WAIT_MS);}
function medSayKeep(yes){
 var q=MED_KEEPQ; MED_KEEPQ=null; MEDV.keepq=false;
 if(!q||!yes)return 'Okay, not kept.';
 MEDV.cur=q.spec; medKeep(); return q.spec.saved?'Saved.':'That did not save.';}
/* they stopped it, or it reached its end */
function medOfferSay(spec){
 var line=medOfferKeep(spec); if(!line)return;
 if(S.tab===TABREAL(TAB.STORY))hubSay(line,'talk'); else medRender();}
function medStopAsked(){var spec=MEDP.on&&MEDP.spec; medStop(); medOfferSay(spec);}

/* while one plays, her fifth button is its stop */
function medAudioMark(){
 var b=document.getElementById('stcd-audio'); if(!b)return;
 var on=MEDP.on, p=b.querySelector('g[data-aj]'); if(p)p.innerHTML=on?MED_I.stop:MED_I.phones;
 b.setAttribute('aria-label',on?'Stop the sound':'Ask SeaQ for something to listen to');}

/* ---- attention training ---- */
function medAttSources(){
 if(MEDT.on&&MEDT.session)return MEDT.session.sources.map(function(x){return x.name;});
 var a=MEDV.att; return MED_PLACE_SOUNDS[a.scene].slice(0,MED_LEVELS[a.level].n);}
function medAttHtml(){
 var a=MEDV.att, on=MEDT.on, names=medAttSources(), n=names.length;
 var ang=on&&MEDT.session?MEDT.session.sources.map(function(x){return x.angle;}):names.map(function(x,i){return i*2*Math.PI/n;});
 var phases=MED_PHASES.map(function(p){
  return '<div class="med-ph" data-ph="'+p[0]+'" tabindex="0" data-tip-k="'+p[1]+'" data-tip="'+esc(unpackOf('med '+p[0]))+'"><span class="med-ring"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36"/><circle class="med-arcfill" cx="40" cy="40" r="36" pathLength="100" stroke-dasharray="0 100"/></svg>'+medSvg(MED_I[p[0]])+'</span><b>'+p[1]+'</b></div>';}).join('');
 var snd=names.map(function(nm,i){
  var x=50+40*Math.sin(ang[i]), y=50-40*Math.cos(ang[i]);
  return '<button type="button" class="med-snd" data-med="hear" data-arg="'+nm+'" data-a="'+ang[i]+'" aria-label="'+esc(MED_SOUND_NM[nm])+'" data-tip-k="'+esc(MED_SOUND_NM[nm])+'" data-tip="'+esc(unpackOf('med hear'))+'" style="left:'+x+'%;top:'+y+'%">'+medSvg(MED_I[MED_SOUND_I[nm]])+'</button>';}).join('');
 var row=function(nm,list){return '<div class="med-arow" role="group" aria-label="'+nm+'">'+list+'</div>';};
 var opt=function(k,v,label,inner,cur){return medBtn('att'+k,v,label,inner,'med-pick med-word',cur===v);};
 var more=MEDV.more?'<div class="med-more" role="dialog" aria-label="Training settings">'
   +row('Length',opt('dur',90,'90 seconds','<em>90 s</em>',a.duration)+opt('dur',360,'6 minutes','<em>6</em>',a.duration)+opt('dur',720,'12 minutes','<em>12</em>',a.duration))
   +row('Beat',['off','during','before','plain'].map(function(k){return opt('beat',k,'med beat '+k,'<em>'+{off:'Off',during:'During',before:'Before',plain:'Plain'}[k]+'</em>',a.beatMode);}).join(''))
   +row('Speed',[6,10,16].map(function(h){return opt('hz',h,h+' a second','<em>'+h+'</em>',a.hz);}).join(''))
   +row('Voice and ears',medBtn('attvoice',null,'med voice',medSvg('<path d="M12 4v16M8 8v8M16 8v8M4 11v2M20 11v2"/>'),'med-pick',devGet('medquiet')!==true)
      +medBtn('attcheck',null,'med stereo check',medSvg('<path d="M4 12h5M15 12h5M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),'med-pick'))
   +'<a class="med-cred" href="sound/credits.txt" target="_blank" rel="noopener">Recordings</a></div>':'';
 var spk=medSpk();
 return '<div class="med-dark med-attv">'+medSeg2()
  +'<div class="med-picks">'+row('Place',['street','nature','interior'].map(function(k){return medBtn('attscene',k,{street:'Street',nature:'Nature',interior:'Indoors'}[k],medSvg(MED_I[k]),'med-pick',a.scene===k);}).join(''))
  +row('Sounds',[1,2,3].map(function(l){return opt('level',l,MED_LEVELS[l].n+' sounds','<em>'+MED_LEVELS[l].n+'</em>',a.level);}).join(''))+'</div>'
  +'<div class="med-phs">'+phases+'</div>'
  +'<div class="med-room"><div class="med-circle"><svg class="med-head" viewBox="0 0 100 100" aria-hidden="true"><circle class="med-orb" cx="50" cy="50" r="40"/><line id="medray" x1="50" y1="42" x2="50" y2="17"/><circle cx="50" cy="50" r="8"/><path d="M42 48q-2.6 2 0 4M58 48q2.6 2 0 4M48.2 42.2L50 39.6l1.8 2.6"/></svg>'+snd+'</div></div>'
  +'<p class="med-now" id="mednow" aria-live="polite"></p>'
  +'<div class="med-ctl" id="medctl">'+medBtn('phones',null,'med headphones',medSvg(MED_I.phones),'med-rd',!spk)
  +(on&&!MEDT.paused?medBtn('attpause',null,'med pause',medSvg(MED_I.pause),'med-big'):medBtn(on?'attresume':'attstart',null,'med play',medSvg(MED_I.play),'med-big'))
  +(on?medBtn('attstop',null,'med stop',medSvg(MED_I.stop),'med-rd'):'')
  +medBtn('speakers',null,'med speakers',medSvg(MED_I.spk),'med-rd',spk)+'</div>'
  +more+medBtn('attmore',null,'med settings',medSvg(MED_I.own),'med-corner med-bl',MEDV.more)
  +medBtn('care',null,'med care',medSvg(MED_I.care),'med-corner med-br')+'</div>';}
function medPaintAttArc(){
 var h=medHost(); if(!h||MEDV.view!=='att'||!MEDT.on||!MEDT.session)return;
 var d=MEDT.session.duration, p0=MEDT.session.total-d, el=MEDT.el-p0, ends=[0,d*5/12,d*10/12,d];
 MED_PHASES.forEach(function(p,i){var f=Math.max(0,Math.min(1,(el-ends[i])/(ends[i+1]-ends[i])));
  var c=h.querySelector('.med-ph[data-ph="'+p[0]+'"] .med-arcfill'); if(c)c.setAttribute('stroke-dasharray',(f*100).toFixed(1)+' 100');});}
/* which sound is asked for now: lit, a dotted line to it, and its name under
   the circle, clear of the buttons */
function medPaintAttState(){
 var h=medHost(); if(!h||MEDV.view!=='att')return;
 var ph=MEDT.on?MEDT.phase:'focus';
 h.querySelectorAll('.med-ph').forEach(function(e){e.classList.toggle('now',e.getAttribute('data-ph')===ph);});
 var ray=h.querySelector('#medray'), a=null;
 h.querySelectorAll('.med-snd').forEach(function(b){var hit=MEDT.on&&(ph==='expand'||b.getAttribute('data-arg')===MEDT.target); b.classList.toggle('now',hit); if(hit&&ph!=='expand')a=+b.getAttribute('data-a');});
 if(ray){ray.style.display=a===null?'none':''; if(a!==null)ray.setAttribute('transform','rotate('+(a*180/Math.PI)+' 50 50)');}
 document.querySelectorAll('.med-irow[data-snd]').forEach(function(r){r.classList.toggle('now',MEDT.on&&r.getAttribute('data-snd')===MEDT.target);});
 var now=h.querySelector('#mednow'); if(now)now.textContent=!MEDT.on?'':(MEDT.loading?'Loading':(MEDT.target?MED_SOUND_NM[MEDT.target]:(MEDT.phase==='expand'?'All together':'')));}
function medPaintAtt(){ if(MEDV.view==='att')medRender(); }

/* ---- the column, the panel, the render ---- */
function medRail(){
 var r=document.getElementById('medrail'); if(!r)return;
 var door=function(v,nm,ic){var on=v==='att'?MEDV.view==='att':MEDV.view!=='att';
  return '<button type="button" class="med-door" data-med="door" data-arg="'+v+'" aria-pressed="'+on+'">'+medSvg(MED_I[ic])+'<span>'+nm+'</span></button>';};
 var row=function(act,arg,mark,nm,on){return '<button type="button" class="med-row" data-med="'+act+'" data-arg="'+esc(arg)+'" aria-pressed="'+!!on+'"><i>'+medSvg(mark)+'</i><span>'+esc(nm)+'</span></button>';};
 var h='<div class="med-doors">'+door('home','Journeys','journeys')+door('att','Attention','att')+'</div>';
 if(MEDV.view==='att'){
  var a=MEDV.att;
  h+='<h3>Place</h3>'+['street','nature','interior'].map(function(k){return row('attscene',k,MED_I[k],{street:'Street',nature:'Nature',interior:'Indoors'}[k],a.scene===k);}).join('')
   +'<h3>Sounds</h3>'+[1,2,3].map(function(l){return row('attlevel',l,'<circle cx="12" cy="12" r="'+(l*3)+'"/>',MED_LEVELS[l].n+' sounds',a.level===l);}).join('');
 }else if(medSaved().length){
  h+='<h3>Saved</h3>'+medSaved().map(function(j){return row('saved',j.id,MED_I[j.arc]||MED_I.rest,j.nm,MEDV.cur&&MEDV.cur.saved===j.id);}).join('');}
 r.innerHTML=h;}
/* the Insight panel on this page, called by railInsight */
function medInsight(host){
 var head=function(t){return '<h3 class="med-rh">'+t+'</h3>';};
 var line=function(s,tip){return srcLineOk(s,{kind:'reading'})?'<p class="med-said src-ai">'+srcMark(tip)+'<span class="src-ai-t">'+esc(s)+'</span></p>':'';};
 var rows=function(list){return list.map(function(x){return '<div class="med-irow" data-snd="'+esc(x[3]||'')+'"><i'+(x[2]?' style="--c:'+x[2]+'"':'')+'>'+medSvg(x[0])+'</i><span>'+esc(x[1])+'</span></div>';}).join('');};
 var r=null; try{r=computeSeen();}catch(e){}
 var order=medOrder(r), top=BANDS[order[0]].toLowerCase(), read=r&&!r.unread;
 var html='';
 if(MEDV.view==='att'){
  html=head('Sounds')+rows(medAttSources().map(function(n){return [MED_I[MED_SOUND_I[n]],MED_SOUND_NM[n],'',n];}));
 }else if(MEDV.view==='make'&&read){
  var seats=MEDV.make?MEDV.make.picked:[], ns=seats.map(function(s){return BANDS[s].toLowerCase()+(s===2?' plexus':'');});
  var said=ns.length>1?ns.slice(0,-1).join(', ')+' and '+ns[ns.length-1]:ns[0];
  if(said)html=head('Picked for you')+line('Your '+said+(ns.length>1?' hold the most, so they start picked.':' holds the most, so it starts picked.'),'SeaQ read this off your own reading.');
 }else if(MEDV.view==='play'&&MEDV.cur){
  var on=MEDP.on&&MEDP.spec===MEDV.cur, plan=on?MEDP.plan:medPlan(MEDV.cur,medLenNow(),order);
  if(!on&&plan.places&&MEDV.cur.made==='said'&&read)
   html=head('Why these')+line('Your '+BANDS[plan.places[0]].toLowerCase()+' holds the most for this, so it starts there.','SeaQ read this off your own reading.');
  else{var seen=[]; plan.ch.forEach(function(c){c.notes.forEach(function(s){if(seen.indexOf(s)<0)seen.push(s);});});
   html=head('Your notes')+rows(seen.map(function(s){return [SEATGLYPH[BANDS[s]],BANDS[s],seatCol(BANDS[s])];}));}
 }else if(read){
  html=head('For today')+line('Your '+top+' holds the most today. Calm is a good place to start.','SeaQ read this off your own reading.');}
 host.innerHTML='<div class="med-ins">'+html+'</div>';}
function medRender(){
 if(typeof rvSoon==='function')rvSoon();
 /* an adventure plays from its card in the Compass's panel */
 if(S.tab===TAB.COMPASS){if(typeof CONE!=='undefined'&&CONE.adv&&typeof csPaint==='function')csPaint(); return;}
 var h=medHost(); if(!h||S.tab!==TAB.JOURNEY)return;
 if(MEDV.view==='make'&&!MEDV.make)MEDV.view='home';
 if(MEDV.view==='play'&&!MEDV.cur)MEDV.view='home';
 var sc=h.querySelector('.med-scroll'), y=sc?sc.scrollTop:0;
 var v=MEDV.view;
 /* A new view starts at its top. On a phone the body is the scroller, so a
    person who had scrolled the list met Attention with its own top bar
    already off the screen. */
 var was=h.getAttribute('data-view'); h.setAttribute('data-view',v);
 if(was&&was!==v)document.body.scrollTop=document.documentElement.scrollTop=0;
 h.innerHTML=(v==='play'?medPlayHtml():v==='ask'?medAskHtml():v==='make'?medMakeHtml():v==='att'?medAttHtml():medHomeHtml())+(MEDV.care?medCareHtml():MEDV.keepq?medKeepHtml():'');
 sc=h.querySelector('.med-scroll'); if(sc)sc.scrollTop=y;
 medRail();
 if(typeof railInsight==='function')railInsight();
 medArtPaint(); medProgress();
 if(v==='att'){medPaintAttState(); medPaintAttArc();}
 var said=h.querySelector('#medsay');
 if(said)said.onsubmit=function(e){e.preventDefault(); var t=h.querySelector('#medsaid').value.trim(); if(!t)return;
  var got=medHear(t), a=MEDV.ask.ans; got.layer=medtellLayer(t.toLowerCase()); if(!got.id)got.id='calm'; for(var k in got)if(got[k]&&!a[k])a[k]=got[k]; if(got.len&&a.id)MEDV.ask.whole=true; medAskNext();};
 var ok=h.querySelector('.med-ok'); if(ok)ok.focus();}
function medPaintControls(){ medRender(); }
function medEnded(spec){ medOfferSay(spec); medRender(); if(spec&&spec.rit)ritJourneyDone(spec.rit); if(spec&&spec.adv)medQuestKept(spec.adv); }
/* called by setTab on the way in, and on the way out */
function medEnter(){
 var cur=typeof CURP!=='undefined'?CURP:null;
 if(MEDV.rec!==cur){MEDV.rec=cur; MEDV.view='home'; MEDV.cur=null; MEDV.ask=null; MEDV.make=null;}
 /* one is still playing: its own player, not the home page */
 if(MEDP.on&&MEDP.spec&&!MEDP.spec.adv){MEDV.cur=MEDP.spec; MEDV.view='play';}
 MEDV.care=null; MEDV.keepq=false; medRender();}
/* A JOURNEY PLAYS ON WHEN THE PAGE CHANGES; the training is watched, so it
   ends. 27 December: a person looking something up lost twenty minutes */
function medLeave(){ medAttStop(); var h=medHost(); if(h)h.innerHTML=''; var r=document.getElementById('medrail'); if(r)r.innerHTML='';
 if(MEDV.view!=='att')MEDV.view='home'; MEDV.cur=null; MEDV.ask=null; MEDV.make=null; MEDV.care=null; MEDV.more=false;}

/* THE STOP THAT FOLLOWS. Shown only while something plays and no stop for it
   is on the screen, so there is never a sound with no way to end it */
function medFloat(){
 var b=document.getElementById('medfloat'), show=MEDP.on;
 if(show){
  var at=document.querySelectorAll('#jrny [data-med=stop],#insight [data-med=stop],[aria-label="Stop the sound"]:not(#medfloat)');
  show=![].some.call(at,function(e){return e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';});}
 /* the page is given room at its end while it shows (head.html, body.medfl) */
 document.body.classList.toggle('medfl',!!show);
 if(!show){if(b)b.remove(); return;}
 if(b){medFloatPlace(b); return;}
 b=document.createElement('button'); b.id='medfloat'; b.type='button';
 b.setAttribute('aria-label','Stop the sound'); b.title='Stop the sound';
 b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
 b.onclick=function(){medStopAsked(); medFloat();};
 document.body.appendChild(b); medFloatPlace(b,true);}
/* EVEN SPACE FROM BOTH EDGES, AND NEVER OVER A BUTTON. Its own place is 16
   from the right and 16 above the page bar. Where a button rests under that
   place it takes the next clear one above. Read only once the page holds
   still, so it does not hop while a finger is moving the page */
var MEDF={t:0,y:0};
function medFloatPlace(b,now){
 var y=document.body.scrollTop||document.documentElement.scrollTop||0, still=y===MEDF.y; MEDF.y=y;
 if(!now&&(!still||Date.now()-MEDF.t<400))return;
 MEDF.t=Date.now();
 var bar=document.getElementById('secbar'), base=16;
 if(bar&&getComputedStyle(bar).position==='fixed'){var r=bar.getBoundingClientRect(); if(r.height&&r.top>innerHeight/2)base=innerHeight-r.top+16;}
 var x1=innerWidth-64, at=base;
 function over(low){
  var top=innerHeight-low-48;
  for(var i=0;i<=2;i++)for(var j=0;j<=2;j++){
   var el=document.elementsFromPoint(x1+1+i*23,top+1+j*23).filter(function(e){return e!==b&&!b.contains(e);})[0];
   if(el&&el.closest('button,a[href],input,select,textarea,summary,[role=button],[data-med],[data-a]'))return true;}
  return false;}
 for(var k=0;k<8&&base+k*56<innerHeight/2;k++)if(!over(base+k*56)){at=base+k*56; break;}
 b.style.bottom=at+'px';}

/* THE CARE NOTE, once before the first play, and on the warning sign after */
function medCare(then){
 if(devGet('medcare')===true){then();return;}
 MEDV.care=then; medRender();}
function medPlay(){
 var spec=MEDV.cur; if(!spec)return;
 medCare(function(){ if(medStart(spec,spec.adv?medAdvLen():medLenNow())&&spec.guided)medGuided(spec.guided); medRender(); });}
/* a guided one is the same journey with a spoken track laid over it */
function medGuided(g){
 if(g.lines){g.lines.forEach(function(l){medSay(l);}); return;}
 if(g.file){var spec=MEDP.spec, ac=MEDP.ac; medClip(ac,g.file).then(function(b){ if(MEDP.spec!==spec||!MEDP.on)return;
   medSpoken(MEDP.g,b); },function(){status('The spoken track did not load, so this plays without it.','fail');});}}
/* keep it, or take it off the record. Additive, and never a point or a streak */
function medKeep(){
 var spec=MEDV.cur; if(!spec||!spec.ref||!CURP)return;
 if(PROFILES.indexOf(CURP)<0){status('Nothing saved on a worked example.','fail'); return;}
 var j=spec.ref, id='j'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
 var one={id:id,nm:String(j.nm).slice(0,60),from:j.from||'',art:j.art,q:j.q||'',arc:j.arc,seats:(j.seats||[]).slice(),beat:j.beat||0,music:j.music||'',layer:j.layer||'',len:medLenNow(),made:new Date().toISOString()};
 var was=CURP.journeys||[]; CURP.journeys=was.concat([one]).slice(-24);
 if(!pSave()){CURP.journeys=was; status('This browser would not save, so this one is not kept.','fail'); return;}
 spec.saved=id; spec.ref=one; status('Saved.'); medRender();}
function medDrop(){
 var spec=MEDV.cur; if(!spec||!spec.saved||!CURP)return;
 if(PROFILES.indexOf(CURP)<0){status('Nothing saved on a worked example.','fail'); return;}
 var was=CURP.journeys||[]; CURP.journeys=was.filter(function(j){return j.id!==spec.saved;});
 if(!pSave()){CURP.journeys=was; status('This browser would not save, so it is still kept.','fail'); return;}
 spec.saved=''; status('Removed.'); medRender();}

var MED_ACT={
 qstart:function(){medQuestDo('start');}, qsave:function(){medQuestDo('save');}, qdelete:function(){medQuestDo('delete');},
 toritual:function(){if(typeof CONE!=='undefined'&&S.tab===TAB.COMPASS&&CONE.adv)MEDV.cur=medAdvSpec(CONE.adv,CONE.advConf); medToRitual();},
 fam:function(v){MEDV.fam=v; medRender();},
 door:function(v){ if(MEDP.on&&v!==MEDV.view)medStop(); if(MEDT.on&&v!=='att')medAttStop(); MEDV.view=v; MEDV.cur=null; MEDV.ask=null; MEDV.make=null; MEDV.more=false; medRender();},
 ready:function(id){MEDV.cur=medReady(id); MEDV.view='play'; medRender(); medPlay();},
 guided:function(id){var g=MED_GUIDED.filter(function(x){return x.id===id;})[0]; if(!g)return; MEDV.cur={nm:g.nm,q:g.who||'',art:g.art,arc:g.arc||'rest',layer:'',guided:g}; MEDV.view='play'; medRender(); medPlay();},
 saved:function(id){var j=medSaved().filter(function(x){return x.id===id;})[0]; if(!j)return; medStop(); medLenSet(j.len); MEDV.cur=medSpecOf(j); MEDV.view='play'; medRender();},
 len:function(n){n=+n; if(S.tab===TAB.COMPASS){MEDV.advLen=n; medRender(); return;} if(MEDV.view==='ask'){MEDV.ask.ans.len=n; medAskNext(); return;} medLenSet(n); if(MEDV.view==='make'){medMakeChange();return;} medRender();},
 start:function(){medPlay();},
 advplay:function(){if(typeof CONE==='undefined'||!CONE.adv)return; MEDV.cur=medAdvSpec(CONE.adv,CONE.advConf); medPlay();},
 pause:function(){medPause();},
 resume:function(){medResume();},
 stop:function(){medStopAsked(); medRender();},
 phones:function(){medSpkSet(false); medRender();},
 speakers:function(){medSpkSet(true); medRender();},
 round:function(){ if(medSpk()){status('8D is for headphones. Speakers play plain stereo.');return;} medRoundSet(!medRound()); medRender();},
 layer:function(){var i=0, spec=MEDV.cur; MED_LAYERS.forEach(function(l,k){if(l.k===(spec.layer||''))i=k;}); var l=MED_LAYERS[(i+1)%MED_LAYERS.length];
  spec.layer=l.k; devSet('medlayer',l.k); status(l.nm+'.'); if(MEDP.on&&MEDP.spec===spec){medRebuild(); medLayerLoad();} medRender();},
 care:function(){status(unpackOf('med care'));},
 careok:function(){var then=MEDV.care; MEDV.care=null; devSet('medcare',true); if(then)then(); medRender();},
 ask:function(){medStop(); medAskStart();},
 ansid:function(id){MEDV.ask.ans.id=id; medAskNext();},
 ansat:function(at){MEDV.ask.ans.at=at; medAskNext();},
 own:function(){medStop(); var o=medOrderNow().slice(0,MED_PLACES_AT[medLenNow()]); MEDV.make={seats:o.slice(),picked:o,purpose:'calm',music:'lofi',layer:'',arc:'rest'}; MEDV.view='make'; MEDV.cur=medMakeSpec(); medRender();},
 mseat:function(s){s=+s; var m=MEDV.make, i=m.seats.indexOf(s), max=MED_PLACES_AT[medLenNow()];
  if(i>=0){if(m.seats.length>1)m.seats.splice(i,1);} else {m.seats.push(s); while(m.seats.length>max)m.seats.shift();} medMakeChange();},
 mbeat:function(k){MEDV.make.purpose=k; medMakeChange();},
 mmusic:function(k){MEDV.make.music=k; medMakeChange();},
 mlayer:function(k){MEDV.make.layer=MEDV.make.layer===k?'':k; medMakeChange();},
 marc:function(k){MEDV.make.arc=k; medMakeChange();},
 keepyes:function(){medSayKeep('yes'); medRender();}, keepno:function(){medSayKeep(''); medRender();},
 msave:function(){medKeep();},
 save:function(){medKeep();},
 drop:function(){medDrop();},
 attscene:function(k){MEDV.att.scene=k; medAttChange();},
 attlevel:function(k){MEDV.att.level=+k; medAttChange();},
 attdur:function(k){MEDV.att.duration=+k; medAttChange();},
 attbeat:function(k){MEDV.att.beatMode=k; medAttChange();},
 atthz:function(k){MEDV.att.hz=+k; medAttChange();},
 attvoice:function(){var q=devGet('medquiet')!==true; devSet('medquiet',q); if(q){try{speakStop();}catch(e){}} medRender();},
 attcheck:function(){if(MEDT.on){status('Stop the training to run the check.');return;} if(MEDATT.check())status('Left, then right.');},
 attmore:function(){MEDV.more=!MEDV.more; medRender();},
 attstart:function(){medCare(function(){MEDV.more=false; medAttStart(Object.assign({},MEDV.att)); medRender();});},
 attpause:function(){medAttPause();},
 attresume:function(){medAttResume();},
 attstop:function(){medAttStop(); medRender();},
 hear:function(n){if(!MEDT.on)MEDATT.preview(n);}};
/* a change of place, count, length or beat ends the session it would not fit */
function medAttChange(){ if(MEDT.on)medAttStop(); medRender();}
document.addEventListener('click',function(e){
 var b=e.target&&e.target.closest&&e.target.closest('#jrny [data-med],#medrail [data-med],#insight [data-med]');
 if(!b)return; var f=MED_ACT[b.getAttribute('data-med')]; if(!f)return;
 if(typeof sfx==='function'&&!medLive())sfx('tap');
 f(b.getAttribute('data-arg'));});
