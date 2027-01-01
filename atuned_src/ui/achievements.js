/* ============================================================
   THE ACHIEVEMENTS PAGE, Compass and Achievements Phase 2, 6 December
   (board tasks ca-20 to ca-26).

   WHY IT EXISTS. Phase 0 and 1 put every target a person can work toward on
   the record: five levels a challenge with a kept receipt for each, the
   climb's seals, the marks ladder, what was taken on and paused. One read
   answers all of it, achievementsRead (engine/achieve.js). None of it had a
   page. His words, the night it landed: "get this software up online so I
   can review it, stop making things theory." This is the page.

   WHAT IS DRAWN, AND WHAT IS NOT.
     Every row achievementsRead answers, as a large ring icon, grouped by the
     seven bands from the Crown down, the order the climb's own rail reads.
     A station sits in the band its unlock number falls in, the rule
     clStations and the seals already use; a fetter at its seat in CHILD; a
     mark at the seat MARKS gives it; a seal at its own. A saboteur has no
     seat in any table (SABDEF carries none), so the saboteurs are one more
     group under the seven, and one the reading matches wears the colour of
     the seat its charge sits in (patSeat), the colour the Ritual page's
     tiles already give it. That is the team's pick, flagged on the board.

     Three states, read and never worked out here: available, active,
     earned. A challenge carries five level segments round its ring, lit by
     the kept level (chalLevelKept, so a day taken back never darkens one).
     Active is dimmed and not off; earned is fully lit. A mark or a seal has
     no levels, so it carries one whole ring.

     NO COUNT AGAINST A TOTAL, on the page or in a hover. No n of n, no share,
     no bar. A level is the segments a ring shows. The engine's own header
     says the same and tests/achievements.js holds the page to it.

     NO CAPTION LINES (27 November). The page prints a name under each icon
     and a band name over each group, and nothing about how a thing is drawn
     or counted. What an icon means is on its hover, tap and focus, and the
     whole of it is in the card a press opens in the rail.

   ONE CARD, ONE WRITER. A station opens the Compass's own card (clCard and
   clWire, ui/cone.js), so choosing it here or there is one press through
   one writer and lands one record. Any other challenge opens the card
   below, whose one action writes through chalEnrolSave and ritChalMark,
   the same two writers the station card uses.
   ============================================================ */
var ACH={sel:null, two:false};
/* the last one looked at, per profile, in the browser store like the tab a
   person left off on (source.tab): where a person is looking is the
   device's, never the record's (ca-26, his D10) */
var ACH_LAST_KEY='source.ach.last.';
/* a saboteur has no seat, so its group's mark is the saboteur glyph the
   Body map's pattern layer already draws (ui/map.js) */
var ACH_SAB_IC='M12 4 L19 18 H5 Z';
var ACH_KIND_WORD={station:'A teacher on the climb', saboteur:'A saboteur', fetter:'A fetter',
 mark:'A mark', seal:'A seal', cx:'A complex', hy:'A hyper complex', found:'A pattern you found', whole:'A pattern you integrated'};
/* a saboteur wears its own sign, SAB_SIGN in the Engine, the one the Insight panel draws. The triangle stays as the
   group's mark and the fallback for a name the table does not carry */
function achSabIc(nm){return sabSign(nm)||ACH_SAB_IC;}
var ACH_WHOLE='M12 .8a11.2 11.2 0 1 0 0 22.4 11.2 11.2 0 1 0 0-22.4';
var ACH_PAT_IC={sab:ACH_SAB_IC, cx:'M9 7a5 5 0 100 10 5 5 0 100-10 M15 7a5 5 0 100 10 5 5 0 100-10',
 hy:'M12 4a4 4 0 100 8 4 4 0 100-8 M8 11a4 4 0 100 8 4 4 0 100-8 M16 11a4 4 0 100 8 4 4 0 100-8'};
var ACH_STATE_WORD={available:'Not started', active:'Under way', earned:'Earned'};

/* today's coherence, the climb's own read, so a station is open or held on
   this page exactly when it is on the Compass */
function achCq(){return (typeof clCq==='function')?clCq():null;}
function achRows(){
 if(typeof achievementsRead!=='function'||typeof CURP==='undefined'||!CURP)return [];
 try{var R=achievementsRead(CURP,{cq:achCq(), now:Date.now()}); return R.concat(achStackRows(R));}catch(e){return [];}}
/* one row of the projection by id, or null. The Compass card reads what
   was taken on through this (clChalHtml), so both pages read one thing. */
function achOne(id){return achRows().filter(function(t){return t.id===id;})[0]||null;}

/* the band a row is drawn in, or null for a saboteur */
function achBandAt(q){
 for(var i=0;i<BANDS.length;i++){var bd=compassBandOf(BANDS[i]);
  if(q>=bd.lo&&(q<bd.hi||i===BANDS.length-1))return BANDS[i];}
 return BANDS[0];}
function achBandOf(t){
 if(t.kind==='station'){var k=t.id.slice(6); return achBandAt(POLE_UNLOCK[k]);}
 if(t.kind==='fetter'){var c=CHILD.filter(function(x){return 'ch:cf:'+x.nm===t.id;})[0]; return c?c.seat:null;}
 if(t.label==='stack')return t.seat;
 /* the seven together has no seat of its own: it stands at the top */
 if(t.id==='seal:all')return BANDS[BANDS.length-1];
 if(t.kind==='mark'||t.kind==='seal')return BANDS.indexOf(t.seat)>=0?t.seat:null;
 return null;}
/* the glyph a row wears: the pole's own mark, the fetter's, the mark's, the
   seat's ring for a seal, the saboteur glyph for a saboteur */
function achIcon(t){
 /* the Compass gives Jesus one radiant at both seats, one figure one drawing.
    These are two badges, so the Crown's wears its own, here only */
 /* three badges drew one heart: two cups for Temperance, a drop for Sad */
 if(t.id==='ch:st:DE')return 'M4 5h8v3a4 4 0 01-8 0z M12 15h8v3a4 4 0 01-8 0z M14 6q4 1 3 6';
 if(t.id==='ch:cf:Sad')return 'M12 3s6 7 6 11.5a6 6 0 01-12 0C6 10 12 3 12 3z';
 if(t.id==='ch:st:RE')return 'M5 12a7 7 0 0112-5 M17 3v4h-4 M19 12a7 7 0 01-12 5 M7 21v-4h4';
 if(t.kind==='station'){var p=compassPoleOf(t.id.slice(6)); return p?(p.ic||icOf(p.up)||''):'';}
 if(t.kind==='fetter'){var c=CHILD.filter(function(x){return 'ch:cf:'+x.nm===t.id;})[0]; return c?c.ic:'';}
 if(t.kind==='mark'){var m=MARKS.filter(function(x){return 'mark:'+x.k===t.id;})[0]; return m?m.ic:'';}
 if(t.kind==='saboteur')return achSabIc(t.nm);
 /* a pattern's two awards: its own drawing, and Integrated is that drawing
    closed inside a second circle */
 if(t.label==='pattern'){var g=t.fam==='sab'?achSabIc(t.nm):(ACH_PAT_IC[t.fam]||'');
  return t.kind==='whole'?g+' '+ACH_WHOLE:g;}
 return '';}
/* a saboteur's name as a person reads it: SABDEF's keys are lower case.
   The card says "The Judge", the Ritual page's word; under an icon, where
   thirty three of them stand in one grid, the article is dropped so the
   name is the thing a person reads. */
function achName(t,bare){
 if(t.kind==='saboteur'){var n=String(t.nm).replace(/\b\w/g,function(c){return c.toUpperCase();});
  return bare?n:'The '+n;}
 return t.nm;}

/* THE PATTERNS THE READING MATCHES, ca-25, read off the weights the reading
   already computed (r.sabs, w) and never re-weighed. A named saboteur is its
   SABDEF row; an inferred one is the fetter its agent noun names, the route
   the Ritual page's challenge tiles take (ritChallenge, ui/ritcal.js). */
function achMatches(){
 var out={};
 try{var r=compute(); if(!r||r.unread)return out;
  (r.sabs||[]).forEach(function(s){
   var key=(typeof ritSabKey==='function')?ritSabKey(s.nm):'', id=null;
   if(typeof SABDEF!=='undefined'&&SABDEF[key])id=xwSabId(key);
   else{var f=(typeof ritInferFetter==='function')?ritInferFetter(s.nm):null; if(f&&CHALLENGE[f])id=xwFetterId(f);}
   if(!id)return;
   var w=+s.w||0;
   if(!out[id]||w>out[id].w)out[id]={w:w, b:(typeof patSeat==='function')?patSeat(s):null};});}
 catch(e){}
 return out;}
/* ONE RECOMMENDED TARGET: the heaviest match not yet earned, and a tie
   falls to the stable id, so the same reading always points at the same
   one. TEAM PICK, flagged: there is no cascade tie-break until an approved
   graph edge exists, and none is invented here. */
function achPick(rows,M){
 var best=null;
 rows.forEach(function(t){var m=M[t.id]; if(!m||t.state==='earned')return;
  if(!best||m.w>best.w||(m.w===best.w&&t.id<best.id))best={id:t.id, w:m.w};});
 return best?best.id:null;}

/* THE RING. Five segments for a challenge, one whole ring for a mark or a
   seal, round the glyph. A segment is an equal share of the circle, one
   for each milestone, less an even gap, from the top, clockwise, so level one is always the first
   segment past twelve o'clock. */
var ACH_R=31, ACH_GAP=9;
function achArc(i){
 var step=360/CHAL_LEVELS, a0=-90+i*step+ACH_GAP/2, a1=-90+(i+1)*step-ACH_GAP/2, rad=Math.PI/180;
 var p=function(a){return (32+ACH_R*Math.cos(a*rad)).toFixed(2)+' '+(32+ACH_R*Math.sin(a*rad)).toFixed(2);};
 return 'M'+p(a0)+' A'+ACH_R+' '+ACH_R+' 0 '+(step-ACH_GAP>180?1:0)+' 1 '+p(a1);}
function achRing(t){
 var five=t.label==='challenge', lv=five?(t.level||0):0, h='';
 if(five)for(var i=0;i<CHAL_LEVELS;i++)h+='<path class="ach-seg'+(i<lv?' on':'')+'" d="'+achArc(i)+'"/>';
 /* a drawn picture carries its own thin ring, so only a challenge's levels go round it */
 else if(!BADGEART.has(t.id))h='<circle class="ach-rg'+(t.state==='earned'?' on':'')+'" cx="32" cy="32" r="'+ACH_R+'"/>';
 return '<svg class="ach-ring" viewBox="0 0 64 64" aria-hidden="true">'+h+'</svg>';}
/* what an icon says on hover, tap and focus: its name, its kind, where it
   stands. Never a count against a total. */
function achTip(t){
 var s=ACH_KIND_WORD[t.kind]+'. '+ACH_STATE_WORD[t.state];
 if(t.label==='challenge'&&t.level)s+=', level '+t.level;
 if(t.sub==='paused')s+=', paused';
 if(achShowParts(t))s+='. '+achSealParts(CURP,t.id).map(function(x,i){return ACH_PART_WORD[i]+' '+(x==='all'?'done':x==='some'?'partly done':'not done');}).join(', ');
 if(t.sub==='held')s+=', held open by the highest coherence you have reached';
 if(t.kind==='station'&&t.open===false)s+=', opens at coherence '+POLE_UNLOCK[t.id.slice(6)];
 return s+'.';}
/* a seal under way wears its three parts as three dots, so which are done is
   read without a press. Filled is done, half is done on some of its turn */
var ACH_PART_WORD=['Release','Ritual','Affirm'];
function achShowParts(t){return t.kind==='seal'&&t.id!=='seal:all'&&t.state==='active';}
function achPartsHtml(t){
 return achShowParts(t)?'<span class="ach-3" aria-hidden="true">'+achSealParts(CURP,t.id).map(function(x){return '<i data-p="'+x+'"></i>';}).join('')+'</span>':'';}
function achIcHtml(t,col,o){
 var nm=achName(t,true), tip=achTip(t), seal=t.kind==='seal';
 var cls='ach-ic'+(t.sub?' '+t.sub:'')+(o.match?' match':'')+(o.pulse?' pulse':'')+(ACH.sel===t.id?' sel':'');
 return '<button type="button" class="'+cls+'" data-id="'+esc(t.id)+'" data-kind="'+t.kind+'" data-state="'+t.state+'"'
  +' style="--c:'+col+'" aria-label="'+esc(nm+'. '+tip)+'" data-tip-k="'+esc(nm)+'" data-tip="'+esc(tip)+'">'
  +'<span class="ach-orb">'+achRing(t)
  /* a target with a drawn picture shows its newest earned window in place of
     the glyph (ui/badgeart.js); one without keeps what it showed */
  +(BADGEART.has(t.id)?'<canvas class="ach-pic" data-badge="'+esc(t.id)+'" data-lv="'+(t.level||0)+'" data-st="'+achPicState(t)+'"'+(t.id==='seal:all'?' data-c="'+achSealFlags().join('')+'"':'')+' data-d="60" aria-hidden="true"></canvas>'
   :'<svg class="ach-gl" viewBox="0 0 24 24" aria-hidden="true">'
    +(seal?cnSeatMark(BANDS.indexOf(t.seat)):'<path d="'+esc(achIcon(t))+'"/>')+'</svg>')+'</span>'
  +achPartsHtml(t)
  +'<span class="ach-nm" data-say="name">'+esc(nm)+'</span></button>';}
/* the order inside a band: the challenges first, by where they open, then
   the seal, then the marks in the ladder's own order */
var ACH_KIND_ORDER={station:0, fetter:1, seal:2, mark:3, saboteur:4, cx:4.5, hy:4.8, found:5, whole:5};
/* ---------- the banners, 25 December ----------
   His words: "I just want to see 2 side by side... Or maybe even 3 side by
   side", then "3 side by side." Every challenge with a picture is a banner at
   the top, this many across and one on a phone, and has no second circle in
   its seat row below. */
var ACH_BANNER_COLS=3;
/* how a single is drawn: earned, begun, or not yet */
function achPicState(t){return t.state==='earned'?'lit':t.state==='active'?'next':'later';}
/* which of the seven seals read as earned, Root first */
function achSealFlags(){var R=achRows(); return BANDS.map(function(b){return R.some(function(t){return t.id==='seal:'+b&&t.state==='earned';})?1:0;});}
/* ONE PLAIN LINE ON EVERY OPENED BADGE, what it is and how it is earned, said
   from what the engine checks. He was not sure what the seals were */
function achList(a){return a.length>1?a.slice(0,-1).join(', ')+' and '+a[a.length-1]:String(a[0]||'');}
function achHowLine(t){
 if(t.id==='seal:all')return 'Seven seals. Earn all seven seals.';
 if(t.kind==='seal'){var of=((xwOf(t.id)||{gate:{}}).gate.of||[]).map(function(s){return climbNameOf(s.slice(6));});
  return t.nm+'. Finish '+(of.length===1?'this challenge':'these '+['','','two','three','four','five'][of.length]+' challenges')+' on the Compass: '+achList(of)+'.';}
 if(t.label==='challenge'){var at=chalAt(achRuleOf(CURP,t.id));
  if(t.kind==='station')return achName(t)+', a challenge. A light comes at '+achList(at)+' days you did it, not in a row.';
  return achName(t)+', a '+t.kind+'. Earned when you have done its challenge on '+at[at.length-1]+' days, not in a row.';}
 if(t.kind==='mark'){var m=MARKS.filter(function(x){return 'mark:'+x.k===t.id;})[0]; return m?m.nm+'. '+m.to:'';}
 if(t.label==='stack')return t.nm+', a '+(t.kind==='cx'?'complex':'hyper complex')+'. Earned when every saboteur in it is earned.';
 return '';}
function achHowHtml(t){var s=achHowLine(t); return s?'<p class="cl-p ach-how">'+esc(s)+'</p>':'';}
/* what stands under a seal's line. A finished one is a tick: twelve times
   "done" said nothing. The parts are listed only where one is missing */
var ACH_TICK='<svg class="ach-tick" viewBox="0 0 16 16" role="img" aria-label="Done"><path d="M3 8.5l3.2 3.2L13 4.5"/></svg>';
function achSealList(t){
 var of=(xwOf(t.id)||{gate:{}}).gate.of||[], rows;
 var li=function(nm,done,rest){return '<li'+(done?' data-done="1"':'')+'><b>'+esc(nm)+'</b>'+(done?ACH_TICK:': '+esc(rest))+'</li>';};
 if(t.id==='seal:all'){var f=achSealFlags(); rows=BANDS.map(function(b,i){return li(b+' seal',f[i],'not yet');});}
 else{var S_=achSeals(CURP); rows=of.map(function(sid){var k=sid.slice(6), d=S_[k]||{}, third=compassLawsOf(k).length?'Affirm':'Hold it';
   var parts=[['rel','Release'],['rit','Ritual'],['aff',third]];
   return li(climbNameOf(k),parts.every(function(p){return d[p[0]];}),parts.map(function(p){return p[1]+(d[p[0]]?' done':' not done');}).join(', '));});}
 return '<ul class="cl-ul ach-parts">'+rows.join('')+'</ul>';}
/* a complex's saboteurs, each ticked once earned */
function achStackList(t){
 var R=achRows();
 return '<div class="cl-sec">Its saboteurs</div><ul class="cl-ul ach-parts">'+t.parts.map(function(id){
  var s=R.filter(function(x){return x.id===id;})[0]; if(!s)return '';
  var won=s.state==='earned';
  return '<li'+(won?' data-done="1"':'')+'><b>'+esc(achName(s,true))+'</b>'+(won?ACH_TICK:': not yet')+'</li>';}).join('')+'</ul>';}
function achIsBanner(t){return t.kind==='station'&&BADGEART.has(t.id);}
/* when level L of a target was earned: an ISO stamp, or null for a level the
   record held before receipts were dated */
function achLvAt(id,L){
 var m=((CURP&&CURP.achieve&&CURP.achieve.marks)||[]).filter(function(x){return x.k==='lv:'+L+':'+id;})[0];
 return m?m.at:null;}
/* the level this browser has already shown arriving. A device with no memory
   plays only a newest level that was earned by a press; old ones never play.
   It is view state, so it lives in the browser store and never the record */
function achSeen(id,lv){
 var k='source.badge:'+CURP.id+':'+id, v=null;
 try{v=STORE.get(k);}catch(e){}
 var seen=(typeof v==='string'&&/^[0-5]$/.test(v))?+v:(lv&&achLvAt(id,lv)?lv-1:lv);
 try{STORE.set(k,String(lv));}catch(e){}
 return seen;}
function achStageTip(t){
 var lv=Math.min(CHAL_LEVELS,t.level||0), at=chalAt(achRuleOf(CURP,t.id)), when=lv?achLvAt(t.id,lv):null;
 var s=lv?'Level '+lv+'.':'Not started.';
 if(when)s+=' Earned '+achDate(Date.parse(when))+'.';
 if(lv<at.length)s+=' Level '+(lv+1)+' at '+at[lv]+' kept days.';
 return s;}
function achBanCss(){
 if(document.getElementById('achbncss'))return;
 var s=document.createElement('style'); s.id='achbncss';
 /* flex and not a grid, so a last row that is not full sits in the middle */
 s.textContent='.ach-bans{display:flex;flex-wrap:wrap;justify-content:center;gap:20px;margin:0 0 24px}'
  +'.ach-ban{flex:0 0 calc((100% - '+((ACH_BANNER_COLS-1)*20)+'px)/'+ACH_BANNER_COLS+');min-width:0;display:flex;flex-direction:column;align-items:stretch;gap:8px;padding:0;border:0;background:none;font:inherit;color:var(--ink);cursor:pointer}'
  +'.ach-stw{display:block;border:1px solid var(--line);border-radius:var(--r);overflow:hidden;background:#0B0F12;aspect-ratio:1600/560}'
  +'.ach-ban.match .ach-stw{border-color:var(--c)}'
  +'.ach-ban.pulse .ach-stw{box-shadow:0 0 0 2px var(--c)}'
  +'.ach-ban.sel .ach-stw{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent)}'
  /* the press belongs to the button. The canvas is kept and moved into each
     new markup, so as a target it stayed in the page after the rewrite, read
     as a press outside the card, and closed the card it had just opened */
  +'.bdg-c{display:block;width:100%;height:auto;pointer-events:none}'
  +'.ach-stn{display:block;font-weight:600;text-align:center;padding:2px 0 6px}'
  +'.ach-pic{position:absolute;left:50%;top:50%;width:60px;height:60px;margin:-30px 0 0 -30px;border-radius:50%}'
  +'.ach-3{display:flex;gap:4px;justify-content:center}.ach-3 i{width:6px;height:6px;border-radius:3px;border:1px solid var(--c)}'
  +'.ach-3 i[data-p="all"]{background:var(--c)}.ach-3 i[data-p="some"]{background:linear-gradient(90deg,var(--c) 50%,transparent 50%)}'
  +'.ach-ic[data-state="earned"] .ach-pic{box-shadow:0 0 7px color-mix(in srgb,var(--c) 55%,transparent)}'
  +'.ach-tick{display:inline-block;width:14px;height:14px;margin-left:6px;vertical-align:-2px;fill:none;stroke:var(--accent);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}'
  +'.ach-big{display:flex;justify-content:center;margin:8px 0}.bdg-card{display:block;width:100%;max-width:320px;height:auto;aspect-ratio:1;border-radius:var(--r)}'
  +'@media (max-width:600px){.ach-ban{flex-basis:100%}}';
 document.head.appendChild(s);}
/* in the order the pictures are listed. The match and pulse marks the circles
   carried come with them, or the reading's one recommendation would vanish */
function achBanHtml(rows,M,pick){
 var list=[];
 BADGEART.ids().forEach(function(id){var t=rows.filter(function(r){return r.id===id&&achIsBanner(r);})[0]; if(t)list.push(t);});
 /* theirs first */
 list.sort(function(a,b){return (b.state==='earned')-(a.state==='earned');});
 if(!list.length)return '';
 achBanCss();
 return '<div class="ach-bans">'+list.map(function(t){
  var nm=BADGEART.name(t.id), tip=achStageTip(t), col=t.seat?seatCol(t.seat):'var(--mid)';
  return '<button type="button" class="ach-ban'+(M[t.id]?' match':'')+(pick===t.id?' pulse':'')+(ACH.sel===t.id?' sel':'')+'"'
   +' data-id="'+esc(t.id)+'" data-state="'+t.state+'" style="--c:'+col+'" aria-label="'+esc(nm+'. '+achTip(t)+' '+tip)+'"'
   +' data-tip-k="'+esc(nm)+'" data-tip="'+esc(tip)+'"><span class="ach-stw"></span>'
   +'<span class="ach-stn" data-say="name">'+esc(nm)+'</span></button>';}).join('')+'</div>';}
function achRender(){
 var host=document.getElementById('ach'); if(!host)return;
 if(typeof S==='undefined'||S.tab!==TAB.ACHIEVE){host.innerHTML=''; return;}
 /* a card closed by its own Back or by Escape goes through rdClose, which
    repaints this page: the selection goes with the card */
 var rd=document.getElementById('rdrill');
 if(!rd||rd.style.display==='none'||!rd.innerHTML)ACH.sel=null;
 var rows=achRows(), M=achMatches(), pick=ACH.sel?null:achPick(rows,M);
 var by={}, sab=[], won=[], pat={found:[], whole:[]};
 rows.forEach(function(t,i){t._i=i; var b=achBandOf(t);
  if(achIsBanner(t))return;
  /* what they have earned stands at the top and not in its seat below */
  if(t.label!=='pattern'&&t.state==='earned'){won.push(t); return;}
  if(t.label==='pattern')pat[t.kind].push(t); else if(b){(by[b]=by[b]||[]).push(t);} else sab.push(t);});
 var sort=function(a,b){return ACH_KIND_ORDER[a.kind]-ACH_KIND_ORDER[b.kind]
  ||(a.kind==='station'?POLE_UNLOCK[a.id.slice(6)]-POLE_UNLOCK[b.id.slice(6)]:0)||a._i-b._i;};
 /* the plate is dark in both looks, so a seat's header mark wears the seat colour lifted for a dark ground
    (PAL_TWIN): Snow's deep Crown violet read 1.82 to 1 on it, 26 December (tests/darktwin.js) */
 var grp=function(attr,nm,mark,col,list,hm){
  return '<section class="ach-band" '+attr+' style="--c:'+col+'">'
   +'<div class="ach-hd"><svg class="ach-hm" viewBox="0 0 24 24" aria-hidden="true"'+(hm?' style="color:'+hm+'"':'')+'>'+mark+'</svg>'
   +'<span class="ach-hn">'+esc(nm)+'</span></div>'
   +'<div class="ach-grid">'+list.join('')+'</div></section>';};
 var bans=achBanHtml(rows,M,pick);
 /* EARNED COMES FIRST, 26 December. Finished quests sat under the whole badge
    grid and a person's own three marks two or three screens down, under ones
    they had not earned */
 var h='<div class="ach">'+achWonHtml();
 if(won.length)h+=grp('data-grp="earned"','Earned','<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2"/>','var(--accent)',won.map(function(t){
  var b=achBandOf(t), m=M[t.id];
  return achIcHtml(t,b?seatCol(b):'var(--mid)',{match:!!m, pulse:pick===t.id});}));
 h+=bans+achTwoHtml();
 /* what they have found in themselves, and what they have taken back in:
    drawn only when there is one, above the targets */
 [['found','Found'],['whole','Integrated']].forEach(function(g){
  if(pat[g[0]].length)h+=grp('data-grp="'+g[0]+'"',g[1],'<circle cx="12" cy="12" r="8"/>','var(--accent)',pat[g[0]].map(function(t){
   return achIcHtml(t,'var(--accent)',{});}));});
 BANDS.slice().reverse().forEach(function(b){
  var col=seatCol(b), L=(by[b]||[]).sort(sort);
  h+=grp('data-band="'+esc(b)+'"',b,cnSeatMark(BANDS.indexOf(b)),col,L.map(function(t){
   var m=M[t.id];
   return achIcHtml(t,col,{match:!!m, pulse:pick===t.id});}),PAL_TWIN[b]);});
 if(sab.length)h+=grp('data-grp="sab"','Saboteurs','<path d="'+ACH_SAB_IC+'"/>','var(--mid)',sab.sort(sort).map(function(t){
  var m=M[t.id], col=m&&m.b?seatCol(m.b):'var(--mid)';
  return achIcHtml(t,col,{match:!!m, pulse:pick===t.id});}));
 host.innerHTML=h+'</div>';
 host.querySelectorAll('.ach-ban').forEach(function(btn){
  var id=btn.getAttribute('data-id'), t=rows.filter(function(r){return r.id===id;})[0];
  var lv=Math.min(CHAL_LEVELS,t.level||0);
  BADGEART.banner(btn.querySelector('.ach-stw'),CURP.id+':'+id,id,lv,achSeen(id,lv));
  /* the card opens as it did from the name; a finished one also plays where
     it is, and a press on the one playing ends it */
  btn.onclick=function(){
   if(BADGEART.playing()===id){BADGEART.end(); return;}
   achPress(id); if(lv>=5)BADGEART.play(id);};});
 host.querySelectorAll('.ach-pic').forEach(function(c){var f=c.getAttribute('data-c'); c.setAttribute('data-key',CURP.id+':'); BADGEART.tile(c,c.getAttribute('data-badge'),+c.getAttribute('data-lv'),c.getAttribute('data-st'),f?f.split('').map(Number):null);});
 host.querySelectorAll('.ach-ic').forEach(function(btn){
  /* a pressed single takes its one turn in the card, when it is earned */
  btn.onclick=function(){achPress(btn.getAttribute('data-id')); BADGEART.play('card');};});
 host.querySelectorAll('[data-fit]').forEach(function(btn){
  btn.onclick=function(){achFit(btn.getAttribute('data-fit')==='yes');};});
 host.querySelectorAll('[data-won]').forEach(function(btn){
  btn.onclick=function(){achWonPress(btn.getAttribute('data-won'));};});}

/* THE TWO, OFFERED BACK FOR A YES, 25 December (primaryTwo, engine/quest.js).
   The quiz's twelve answers single out up to two archetypes, every page called
   them this person's, and nobody had asked. It is asked here, once, at the top,
   beside what the person is working toward. A tie names nobody and a record
   with no answers has nothing to ask, so neither draws anything. Not an award
   and not a level: no points, no ring, no figure.

   A yes leaves the two standing under their own heading. A no takes the names
   off every page (archMine, primaryTwo) and this band goes with them. Both
   answers stay on the screen until the person leaves the page, so a press that
   slipped can be put right, and a new quiz asks again. */
function achTwoCss(){
 if(document.getElementById('achtwocss'))return;
 var s=document.createElement('style'); s.id='achtwocss';
 s.textContent='.ach-tw{display:flex;flex-wrap:wrap;align-items:center;gap:16px 28px;padding:6px 0}'
  +'.ach-tws{display:flex;gap:16px}'
  +'.ach-tw1{display:flex;flex-direction:column;align-items:center;gap:8px;min-width:88px;padding:6px 4px;border:0;border-radius:var(--rs);background:none;font:inherit;cursor:help}'
  +'.ach-tw1 svg{width:44px;height:44px;fill:none;stroke:var(--accent);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}'
  +'.ach-tw1 span{font-size:13px;color:var(--ink)}'
  +'.ach-twq{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px}.ach-twq p{margin:0;font-size:15px;color:var(--ink)}'
  +'.ach-twb{display:flex;gap:12px}.ach-twb .btn{min-width:72px;min-height:44px}'
  +'.ach-twb .btn[aria-pressed="true"]{border-color:var(--accent);color:var(--ink);box-shadow:inset 0 0 0 1px var(--accent)}';
 document.head.appendChild(s);}
function achTwoHtml(){
 if(!(typeof ritOwn==='function'&&ritOwn())||!CURP.archSeed)return '';
 var T=primaryTwo(CURP,true), said=CURP.archSeed.said||null, one=T.two.length===1;
 if(T.from!=='quiz'||!T.two.length||(said&&!said.yes&&!ACH.two))return '';
 achTwoCss();
 var ask=!said||ACH.two, b=function(k,w,on){
  return '<button type="button" class="btn" data-fit="'+k+'" aria-pressed="'+(said?said.yes===on:false)+'">'+w+'</button>';};
 return '<section class="ach-band ach-two" data-two="1" style="--c:var(--accent)">'
  +'<div class="ach-hd"><svg class="ach-hm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/></svg>'
  +'<span class="ach-hn">'+(one?'Your archetype':'Your archetypes')+'</span></div>'
  +'<div class="ach-tw"><div class="ach-tws">'+T.two.map(function(x){var A=avArchByName(x.nm);
    return '<button type="button" class="ach-tw1" data-tip-k="'+esc(x.nm)+'" data-tip="'+esc(unpackOf(x.nm,'archetype')||x.nm)+'">'
     +(A?avArchIc(A):'')+'<span data-say="name">'+esc(x.nm)+'</span></button>';}).join('')+'</div>'
  +(ask?'<div class="ach-twq"><p id="achfitq">'+(one?'Does this one fit you?':'Do these two fit you?')+'</p>'
    +'<div class="ach-twb" role="group" aria-labelledby="achfitq">'+b('yes','Yes',true)+b('no','No',false)+'</div></div>':'')
  +'</div></section>';}
/* the one writer of that answer: nothing is said to be kept before it is, and a
   save that failed leaves the record as it was */
function achFit(yes){
 var p=CURP, was=p&&p.archSeed?p.archSeed.said:undefined;
 if(!(typeof ritOwn==='function'&&ritOwn())||!archSay(p,yes))return false;
 var ok=false; try{ok=pSave()!==false;}catch(e){}
 if(!ok){if(was===undefined)delete p.archSeed.said; else p.archSeed.said=was;
  status('That did not save. Nothing changed.','fail'); return false;}
 S.archSelf=archSelfLoad(p,p.id||null); ACH.two=true;
 status(yes?'Kept. They are yours.':'Taken off. Your answers are kept.');
 if(typeof render==='function')render();
 achRender();
 var f=document.querySelector('#ach [data-fit="'+(yes?'yes':'no')+'"]'); if(f)f.focus();
 return true;}
/* A FINISHED QUEST, BESIDE ITS ARCHETYPE (questArchWon, engine/quest.js).
   A ring round the archetype's own mark, filled once the person has said it
   showed up in their life. Drawn only when there is one: no empty slots. */
function achDate(t){return new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});}
function achWonRows(){return (CURP&&typeof questArchWon==='function')?questArchWon(CURP):[];}
function achWonCss(){
 achTwoCss();
 if(document.getElementById('achwoncss'))return;
 var s=document.createElement('style'); s.id='achwoncss';
 s.textContent='.ach-won .ach-tw1{cursor:pointer}'
  +'.ach-wr{display:flex;align-items:center;justify-content:center;width:72px;height:72px;border:1.5px solid var(--accent);border-radius:50%}'
  +'.ach-tw1[data-lived="1"] .ach-wr{background:color-mix(in srgb,var(--accent) 24%,transparent)}';
 document.head.appendChild(s);}
function achWonIc(nm){var A=avArchByName(nm); return A?avArchIc(A):'';}
function achWonHtml(){
 var W=achWonRows(); if(!W.length)return '';
 achWonCss();
 return '<section class="ach-band ach-won" style="--c:var(--accent)">'
  +'<div class="ach-hd"><svg class="ach-hm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v18 M6 4h12l-3 4 3 4H6"/></svg>'
  +'<span class="ach-hn">Quests finished</span></div><div class="ach-tws" style="flex-wrap:wrap">'
  +W.map(function(x){
   var tip='Finished: '+x.quests.map(function(q){return q.title;}).join(', ')+'.'+(x.lived?' You said it showed up in your life.':'');
   return '<button type="button" class="ach-tw1" data-won="'+x.a+'" data-lived="'+(x.lived?1:0)+'" aria-label="'+esc(x.nm+'. '+tip)+'" data-tip-k="'+esc(x.nm)+'" data-tip="'+esc(tip)+'">'
    +'<span class="ach-wr">'+achWonIc(x.nm)+'</span><span data-say="name">'+esc(x.nm)+'</span></button>';}).join('')
  +'</div></section>';}
function achWonPress(a){
 var x=achWonRows().filter(function(w){return w.a===a;})[0]; if(!x||typeof rdShell!=='function')return;
 ACH.sel='won:'+a;
 rdShell('<div class="cl-card ach-card"><div class="cl-hd"><span class="cl-hic" style="color:var(--accent)">'+achWonIc(x.nm)+'</span>'
  +'<div><div class="sh-h plain">'+esc(x.nm)+'</div></div></div><div class="cl-sec">What earned it</div><ul class="cl-ul ach-why">'
  +x.quests.map(function(q){return '<li><b>'+esc(q.title)+'</b>, '+esc(achDate(q.at))+', '+q.kept+' kept days'
   +(q.lived?'. It showed up in your life.':'')+'</li>';}).join('')+'</ul></div>');
 achRender();}
/* leaving the page empties it, the rule Summary and Analytics keep: a
   hidden surface never holds a stale reading */
function achClear(){
 /* leaving is the end of this opening: the next one plays its finished badges again */
 BADGEART.forget();
 var h=document.getElementById('ach'); if(h)h.innerHTML=''; ACH.sel=null; ACH.two=false;
 BADGEART.release();}

/* ---------- the last one looked at, ca-26 ---------- */
function achLastGet(){
 try{if(typeof STORE_BOUND==='undefined'||!STORE_BOUND||!CURP||!CURP.id)return null;
  var v=STORE.get(ACH_LAST_KEY+CURP.id); return typeof v==='string'&&v?v:null;}catch(e){return null;}}
function achLastSet(id){
 try{if(typeof STORE_BOUND==='undefined'||!STORE_BOUND||!CURP||!CURP.id)return;
  STORE.set(ACH_LAST_KEY+CURP.id,id);}catch(e){}}
/* on arrival: the last one comes back if it is still a target, and a
   stored id that names nothing any more is forgotten without a word, the
   way tabRead forgets a tab that no longer exists */
function achEnter(){
 var id=achLastGet();
 /* ONE DRAW AND NOT TWO: with a badge remembered, the page was built here and
    then built again by opening its card, which draws the page itself */
 if(id&&achOne(id)){achPress(id); return;}
 if(id)try{STORE.set(ACH_LAST_KEY+CURP.id,'');}catch(e){}
 achRender();}

/* ---------- the card, ca-22 ---------- */
function achPress(id){
 var t=achOne(id); if(!t)return;
 ACH.sel=id; achLastSet(id);
 var again=function(){achPress(id);};
 if(t.kind==='station'){
  var k=id.slice(6);
  if(typeof rdShell==='function')rdShell(clCard(k,achWhyHtml(t)));
  clWire(k,again);}
 else{
  if(typeof rdShell==='function')rdShell(achCardHtml(t));
  achWire(t,again);
  var big=document.querySelector('#rdrill .ach-big');
  if(big)BADGEART.card(big,CURP.id+':'+id,id,t.state==='earned',id==='seal:all'?achSealFlags():null);}
 achRender();}
/* what earned it, read back off the record (achWhy, ca-10): every receipt
   this target holds, dated where the record can say, and whether the days
   or the state it was written for are still there. A receipt stays when
   its evidence goes, and says so. */
function achWhyHtml(t){
 var keys=[];
 if(t.label==='challenge')for(var l=1;l<=CHAL_LEVELS;l++)keys.push('lv:'+l+':'+t.id);
 else if(t.kind==='mark'||t.label==='pattern')keys.push(t.id);
 var now=Date.now(), rows=[];
 keys.forEach(function(k){var w=achWhy(CURP,k,now); if(!w.receipt)return;
  var on=w.rows.filter(function(x){return x.status==='present';}).length, gone=w.rows.filter(function(x){return x.status==='removed';}).length;
  var when=w.receipt.at?new Date(w.receipt.at).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'}):'before receipts were kept';
  var what=achWhyName(k);
  rows.push('<li><b>'+esc(what)+'</b>, '+esc(when)
   +(gone&&!on?'. What earned it has come off the record since; it stays earned.':'')+'</li>');});
 if(!rows.length&&t.state==='earned')return t.kind==='station'?achHowHtml(t):'';
 return (t.kind==='station'?achHowHtml(t):'')+'<div class="cl-sec">What earned it</div>'
  +(rows.length?'<ul class="cl-ul ach-why">'+rows.join('')+'</ul>'
   :'<p class="cl-note ach-why">Nothing earned on this one yet.</p>');}
function achWhyName(k){
 var p=k.split(':');
 if(p[0]==='lv')return 'Level '+p[1];
 if(p[0]==='found')return 'Found';
 if(p[0]==='whole')return 'Integrated';
 if(p[0]==='seal'){var W={rel:'Release',rit:'Ritual',aff:'Affirm'}; return climbNameOf(p[1])+', '+(W[p[2]]||p[2]);}
 if(p[0]==='mark'){var m=MARKS.filter(function(x){return x.k===p[1];})[0]; return m?m.nm:p[1];}
 return k;}
/* TWO CARDS THAT READ AS ONE, 26 December. The engine holds both, so both
   stay and each says how it is not the other. The team's words */
var ACH_UNLIKE={'pleaser':['Not the People Pleaser','The Pleaser earns a welcome by doing things for people: helping, rescuing, flattering. The People Pleaser changes what you say and want so that nobody disapproves.'],
 'people pleaser':['Not the Pleaser','The People Pleaser changes what you say and want so that nobody disapproves. The Pleaser earns a welcome by doing things for people: helping, rescuing, flattering.']};
/* THE CARD FOR A TARGET THAT IS NOT A STATION: what it is, its opposite
   where the data has one, what to do, its levels, what earned it, and one
   action. Text here is in a drill the person opened, which is where a
   meaning may be printed (the 27 November ruling). */
function achCardHtml(t){
 var col=achColOf(t), nm=achName(t), ic=t.kind==='seal'?cnSeatMark(BANDS.indexOf(achBandOf(t))):'<path d="'+esc(achIcon(t))+'"/>';
 var pictured=BADGEART.has(t.id);
 var H='<div class="cl-hd">'+(pictured?'':'<span class="cl-hic" style="color:'+col+'"><svg viewBox="0 0 24 24">'+ic+'</svg></span>')
  +'<div><div class="sh-h plain">'+esc(nm)+'</div><div class="cl-sub">'+esc(ACH_KIND_WORD[t.kind]+'. '+ACH_STATE_WORD[t.state]+(t.level?', level '+t.level:'')+(t.sub==='paused'?', paused':'')+'.')+'</div></div></div>';
 if(pictured)H+='<div class="ach-big" data-card="'+esc(t.id)+'"></div>';
 H+=achHowHtml(t);
 var sec=function(h,body){return body?'<div class="cl-sec">'+esc(h)+'</div><p class="cl-p">'+esc(body)+'</p>':'';};
 var b='';
 if(t.kind==='saboteur'){var D=SABDEF[t.nm]||{};
  var un=ACH_UNLIKE[String(t.nm).toLowerCase()];
  b+=sec('What it is',D.d)+(un?sec(un[0],un[1]):'')+sec('What it says',D.q)+sec('When it runs',D.t)+sec('The practice',D.i);}
 else if(t.kind==='fetter'){var c=CHILD.filter(function(x){return x.nm===t.nm;})[0]||{}, C=CHALLENGE[t.nm]||{};
  var rn=achFetterReleased(CURP,t.nm);
  b+=sec('Released so far',rn?rn+(rn===1?' address':' addresses')+' of this one, by release.':'')+sec('Its opposite',c.opp)+sec('Where it sits',c.addr?c.addr+', '+c.loc:'')+sec('When it runs',C.when)+sec('The practice',C.act);}
 else if(t.kind==='mark'){var m=MARKS.filter(function(x){return 'mark:'+x.k===t.id;})[0]||{};
  if(t.state==='earned')b+=sec('What it means',m.d);}
 else if(t.kind==='found')b+=sec('What it means','You found this in your own record. Seeing it is the first half.');
 else if(t.kind==='whole')b+=sec('What it means','You released through it, and your reading no longer shows it.');
 else if(t.kind==='seal')b+=achSealList(t);
 else if(t.label==='stack')b+=(t.kind==='hy'?sec('What it is',(HCX_LIB.filter(function(h){return h.nm===t.nm;})[0]||{}).d):'')+achStackList(t);
 if(t.label==='challenge'){
  if(typeof ritWeekCss==='function')ritWeekCss();
  b+='<div class="cl-sec">Levels</div><div class="cl-mks">'+ritLevelHtml(t.id.slice(3),col)+'</div>';}
 /* a seal's list, and a complex's, already says what has been done */
 if(t.kind!=='seal'&&t.label!=='stack')b+=achWhyHtml(t);
 var a=achActHtml(t);
 return '<div class="cl-card ach-card">'+H+b+(a?'<div class="cl-mks">'+a+'</div>':'')+'</div>';}
function achColOf(t){
 var b=achBandOf(t); if(b)return seatCol(b);
 var m=achMatches()[t.id]; return m&&m.b?seatCol(m.b):'var(--mid)';}
/* ONE ACTION, by where the target stands: choose it, mark today, resume
   it, or, for a mark not yet earned, go to today's ritual, which is where
   every mark is earned. A worked example offers none, since nothing can be
   written to it. A challenge past its fifth level with no recipe in the
   data is offered nothing rather than an invented keep-going. */
function achActHtml(t){
 var own=typeof ritOwn==='function'&&ritOwn();
 if(t.label==='challenge'){
  if(!own)return '';
  if(t.taken==='on'){
   var row=chalRows(CURP).filter(function(x){return x.id===t.id;})[0], today=ritToday0(), did=!!(row&&row.did.indexOf(today)>=0);
   return '<button type="button" class="btn pri cl-mk" data-acdo="1" aria-pressed="'+(did?'true':'false')+'">'+(did?'Done today':'Mark today done')+'</button>';}
  if(t.taken==='paused')return '<button type="button" class="btn pri cl-mk" data-acen="resume">Resume</button>';
  if(t.level>=CHAL_LEVELS)return '';
  return '<button type="button" class="btn pri cl-mk" data-acen="enrol">Take it on</button>';}
 if(t.kind==='seal')return '<button type="button" class="btn cl-mk" data-acgo="cmp">Open the Compass</button>';
 if(t.label==='stack')return '';
 if(t.state!=='earned')return '<button type="button" class="btn cl-mk" data-acgo="rit">Today\'s ritual</button>';
 return '';}
function achWire(t,again){
 var b=document.getElementById('rdrill'); if(!b)return;
 b.querySelectorAll('[data-acen]').forEach(function(x){
  x.onclick=function(){if(chalEnrolSave(t.id,x.getAttribute('data-acen')))again();};});
 b.querySelectorAll('[data-acdo]').forEach(function(x){
  x.onclick=function(){if(ritChalMark(t.id.slice(3)))again();};});
 b.querySelectorAll('[data-acgo]').forEach(function(x){
  x.onclick=function(){var g=x.getAttribute('data-acgo');
   if(g==='cmp'){setTab(TAB.COMPASS);} else setTab(TAB.RITUAL);};});}
