/* ============================================================
   THE AVATAR'S LEFT MENU, 1 January 2027, off the page he approved
   (docs/avatar_2027/AVATAR.html, UX2.md). Four tiles, then Energy, Auric and
   Vital, which no tile hides, then one bar. Under the bar is what the lit tile
   holds: the person's points and parts, their boundary, their quests, or their
   laws.

   BECOMING OR RELEASING, ALWAYS ONE OF THEM (AV.way). The lit half runs down
   into the card, and the same two states set the center (avLook) and Insight.

   EVERY PRESS IS ONE WORD. A control carries data-ava="word|a|b" and AVM_DO
   holds what the word does. The page is drawn again after it and focus goes
   back to the same control.

   A WORKED EXAMPLE CHANGES ON THE SCREEN ONLY: its tags, terms and traits are
   copied into AV_TRY for the visit and the record is never touched.
   ============================================================ */
var AVM_SUBS=[
 {k:'Warrior', a:'Warrior', g:'practice', ic:'<path fill="#1B1714" d="M12 1.6L21 4.9V11.4C21 16.9 17.4 20.7 12 22.9C6.6 20.7 3 16.9 3 11.4V4.9Z"/><path fill="none" style="stroke:var(--sc)" stroke-width="1.7" d="M1.5 17.6L9.6 7.6L13 12.3L15.2 9.8L22.5 18"/>'},
 {k:'Creator', a:'Creator', g:'challenge', ic:'<path fill="#1B1714" d="M1.5 21.5C5.5 19.5 5.2 3.2 14.4 3.2C19 3.2 22.3 6.6 22.3 10.8C22.3 14.3 19.8 16.7 16.9 16.7C14.3 16.7 12.5 15 12.5 12.7C12.5 10.8 13.8 9.5 15.5 9.5C16.7 9.5 17.6 10.2 17.9 11.2C17.3 10.9 16.6 10.9 16 11.2C15.3 11.6 15 12.3 15.2 13C15.4 13.9 16.2 14.3 17.1 14.2C18.6 14 19.5 12.7 19.5 11C19.5 8.3 17.4 6.2 14.6 6.2C10.3 6.2 9.6 10.3 10.4 14C11.2 17.6 15 20.3 22.3 19.9V21.5Z"/>'},
 {k:'Leader', a:'Ruler', g:'challenge', ic:'<path fill="#1B1714" d="M4.8 17C1.9 13.2 1.6 8.8 4.6 4.8C4.9 7.4 6.1 8.9 7.9 10C7.4 6.2 9 3.2 12.9 1C12.3 4.4 16.6 5.9 16.1 10C17.9 8.9 19.1 7.4 19.4 4.8C22.4 8.8 22.1 13.2 19.2 17C17 15.8 14.6 15.2 12 15.2S7 15.8 4.8 17Z"/><path fill="#1B1714" d="M4.8 19.2C7 18 9.4 17.4 12 17.4S17 18 19.2 19.2V22C17 20.8 14.6 20.2 12 20.2S7 20.8 4.8 22Z"/>'}];
/* the two symbols: three channels rising from one root, and a tight coil running out to the ground */
var AVM_BE='M16 29V9.5M16 29C9 25 5 19.5 5 11.5M16 29C23 25 27 19.5 27 11.5M16 24C12.5 20 10.8 16 10.8 11M16 24C19.5 20 21.2 16 21.2 11';
var AVM_REL=(function(){var s='',i,t,a,r;
 for(i=0;i<=90;i++){t=i/90; a=-Math.PI/2+t*Math.PI*4.5; r=1.2+t*9; s+=(i?'L':'M')+(16+r*Math.cos(a)).toFixed(1)+' '+(13+r*Math.sin(a)).toFixed(1);}
 return s+'C26.2 22 24 29 4 29';})();
var AVM_IC={
 man:'<circle cx="12" cy="7" r="3.6"/><path d="M4.5 21c0-4.6 3.4-7.8 7.5-7.8s7.5 3.2 7.5 7.8"/>',
 purpose:'<circle cx="12" cy="12" r="9.2"/><path d="M12 6.4l4.9 2.8v5.6L12 17.6l-4.9-2.8V9.2z"/>',
 quest:'<circle cx="12" cy="12" r="9.2"/><path d="M9.6 17V7.4h6l-1.5 2.5 1.5 2.5h-6"/>',
 questions:'<path d="M20.2 12a8.2 8.2 0 1 1-2.4-5.8"/><circle cx="12" cy="12" r="1.2"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>', plus:'<path d="M12 4v16M4 12h16"/>', back:'<path d="M15 5l-7 7 7 7"/>',
 talk:'<path d="M20 11.5a7.5 7.5 0 0 1-11 6.6L4.5 19.5 6 15.3A7.5 7.5 0 1 1 20 11.5z"/>',
 star:'<path d="M12 3l2.6 5.7 6.2.7-4.6 4.2 1.3 6.1L12 16.6 6.5 19.7l1.3-6.1L3.2 9.4l6.2-.7z"/>', tick:'<path d="M4.5 12.5l5 5L19.5 7"/>'};
var AVM_LAY={
 torus:['#0181A4','<path stroke="#0181A4" stroke-width="1.3" d="M11 16C2 14 2 4 11 2M11 16C20 14 20 4 11 2M11 16C6 13 6 5 11 2M11 16C16 13 16 5 11 2"/>'],
 aura:['#8C62C2','<path stroke="#8C62C2" stroke-opacity=".35" stroke-width="6" d="M6 17V10a5 5 0 0 1 10 0v7"/><path stroke="#8C62C2" stroke-width="1.5" d="M6 17V10a5 5 0 0 1 10 0v7"/>'],
 kund:['var(--tw-ink,#1B1714)','<path stroke="#2EA0D6" stroke-width="1.8" d="M11 1C5 4 17 7 11 9S5 14 11 17"/><path stroke="#E06A1C" stroke-width="1.8" d="M11 1c6 3-6 6 0 8s6 5 0 8"/>']};
var AVM_SIDES={alone:AVM_IC.man, partner:AV_IC.love,
 friends:'<circle cx="8.5" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M2.8 19c0-3 2.5-5 5.7-5s5.7 2 5.7 5M15 14c3.6-.2 6.2 1.8 6.2 5"/>',
 family:'<path d="M3.5 11.5L12 4l8.5 7.5M6 10v9.5h12V10"/>', coworkers:'<path d="M4 8.5h16V19H4zM9 8.5V5.5h6v3"/>',
 community:'<circle cx="12" cy="5.5" r="2.5"/><circle cx="5.5" cy="17" r="2.5"/><circle cx="18.5" cy="17" r="2.5"/><path d="M10.7 7.7L6.8 14.8M13.3 7.7l3.9 7.1M8 17h8"/>'};
/* the three grounds: day for Becoming, night for Releasing, plain under the other tiles. Insight wears the same one */
var AVM_TONE={
 day:{f:'#D6EBF4',m:'#0B4F6C',r:'rgba(11,79,108,.18)',p:'#FFFFFF',t:'#1B1714',b:'#FFFFFF',on:'#FFFFFF'},
 night:{f:'#2A2938',m:'#CFC8F2',r:'rgba(207,200,242,.18)',p:'rgba(207,200,242,.13)',t:'#F3F1FA',b:'#1B1A26',on:'#1B1A26'},
 plain:{f:'#EDF1F3',m:'#1B1714',r:'rgba(27,23,20,.13)',p:'#FFFFFF',t:'#1B1714',b:'#FFFFFF',on:'#FFFFFF'}};
/* each seat's ink on a light ground, root first */
var AVM_DK=['#9B4B47','#8E6231','#7E6C29','#2A7A5C','#2C6F88','#4C5F9E','#6E5490'];

function avmMode(){return avMode()==='iq'?'refine':AV.sub==='purpose'?'purpose':AV.sub==='quest'?'quest':AV.sub==='refine'?'refine':'avatar';}
function avmUp(){return AV.way!=='rel';}
function avmTone(){return avmMode()!=='avatar'?'plain':avmUp()?'day':'night';}
function avmVars(){var t=AVM_TONE[avmTone()]; return Object.keys(t).map(function(k){return '--a'+k+':'+t[k];}).join(';');}
function avmSv(p,w,sw,x){return '<svg class="avr-ln" viewBox="0 0 24 24" width="'+w+'" height="'+w+'" stroke-width="'+(sw||1.8)+'" aria-hidden="true"'+(x?' '+x:'')+'>'+p+'</svg>';}
function avmBtn(cls,act,h,x){return '<button type="button" class="'+cls+'" data-ava="'+esc(act)+'"'+(x?' '+x:'')+'>'+h+'</button>';}
function avmTip(t,s){return s?' data-tip-t="'+esc(t)+'" data-tip="'+esc(s)+'"':'';}
function avmX(act,w){return avmBtn('avr-x',act,avmSv(AVM_IC.x,12,2.4),'aria-label="Remove '+esc(w)+'"');}
/* a point's disc, filled from the bottom like a level */
/* the sign on a color is one ink in both skins, since the color under it is (#15110F, which the dark skin does not turn) */
function avmDisc(k,lv,w,ground){
 var c=PAL_FIELD[BANDS[k]], n=avmTone()==='night', y=34-32*Math.max(0,Math.min(1,+lv||0)), id='avd'+k+'w'+w;
 var gl=function(col,s){return '<g class="avr-ln" style="stroke:'+col+';stroke-width:'+s+'" transform="translate(9.6 9.6) scale(.7)">'+AV_IC[AV_OF[BANDS[k]].k]+'</g>';};
 return '<svg class="avr-disc" viewBox="0 0 36 36" width="'+w+'" height="'+w+'" aria-hidden="true"><clipPath id="'+id+'"><rect y="'+y.toFixed(1)+'" width="36" height="36"/></clipPath>'
  +'<circle cx="18" cy="18" r="16" fill="'+ground+'"/><circle cx="18" cy="18" r="16" fill="'+c+'" clip-path="url(#'+id+')"/>'
  +'<circle cx="18" cy="18" r="16" fill="none" stroke="'+(n?c:AVM_DK[k])+'" stroke-width="1.5"/>'+(n?gl('#1B1A26',5.4)+gl('#FFFFFF',2.3):gl('#15110F',2.3))+'</svg>';}
/* the feeling holding the most charge at a point, or nothing when nothing is held there */
function avmPct(v){return String(Math.round((+v||0)*100+1e-9));}
function avmFeel(b,r){
 if(r.unread)return null;
 var w={}, top=null;
 W.forEach(function(n){if(n.b===b&&n.cf&&n.sq>0)w[n.cf]=(w[n.cf]||0)+n.sq;});
 Object.keys(w).forEach(function(f){if(top===null||w[f]>w[top])top=f;});
 return top;}
function avmFeelIc(f,w,sw,x){var c=CHILD.filter(function(z){return z.nm===f;})[0]; return c?avmSv('<path d="'+c.ic+'"/>',w,sw,x):'';}

/* ---------------- the card under each tile ---------------- */
function avmAvatar(st){
 var u=avmUp(), r=st.r, pick=AV.subav, end='</div>';
 var mk=function(b,s,w){return '<svg class="avr-ln" viewBox="0 0 32 32" width="'+s+'" height="'+s+'" stroke-width="'+w+'" aria-hidden="true"><path pathLength="1" d="'+(b?AVM_BE:AVM_REL)+'"/>'+(b?'<circle cx="16" cy="4.6" r="2.7" fill="currentColor" stroke="none"/>':'')+'</svg>';};
 var h='<div class="avr-sw '+(u?'avr-be':'avr-rel')+'" role="group" aria-label="Becoming or Releasing">'
  +avmBtn('avr-half'+(u?' avr-on':''),'way|be',mk(1,u?44:28,u?2.3:2)+'<span>Becoming</span>','data-avway="be" aria-pressed="'+u+'"')
  +avmBtn('avr-half'+(u?'':' avr-on'),'way|rel',mk(0,u?26:42,u?2:2.3)+'<span>Releasing</span>','data-avway="rel" aria-pressed="'+!u+'"')+'</div>'
  +'<div class="avr-card"><div class="avr-three" role="group" aria-label="Warrior, Creator and Leader">'
  +AVM_SUBS.map(function(s){var c=PAL_FIELD[avArchByName(s.a).b];
   return avmBtn('avr-sub'+(pick===s.k?' avr-on':''),'sub|'+s.k,'<svg viewBox="0 0 24 24" width="38" height="38" aria-hidden="true">'+s.ic+'</svg><span>'+s.k+'</span>',
    'data-avsubav="'+s.k+'" aria-pressed="'+(pick===s.k)+'" style="background:'+c+';--sc:'+c+'"');}).join('')+'</div>';
 if(pick)return h+avmSheet(st,pick)+end;
 var add=BANDS.indexOf(AV.add)>=0?AV.add:null;
 h+='<div class="avr-rows avr-seats">';
 if(!add){
  var on=!!AV.whole, all=on?AV_AREAS.map(function(A){return avmTags(st,A.b).map(function(t){return avmChip(A.b,t);}).join('');}).join(''):'';
  h+='<div class="avr-g'+(on?' avr-open':'')+'">'+avmBtn('avr-r','whole',avmSv(AVM_IC.man,30,1.7)+'<span class="avr-n">Whole</span><span></span>','data-avrow="whole" aria-expanded="'+on+'"'+(on?' aria-current="true"':''))
   +(all||(on&&avmKept(u))?'<div class="avr-bd">'+avmKept(u)+(all?'<div class="avr-tags">'+all+'</div>':'')+'</div>':'')+'</div>';}
 AV_AREAS.slice().sort(function(a,b){return BANDS.indexOf(b.b)-BANDS.indexOf(a.b);}).forEach(function(A){
  if(add&&add!==A.b)return;
  var k=BANDS.indexOf(A.b), o=!AV.whole&&st.seat===A.b, s=r.unread?null:r.seats[k], lv=s?(u?s.ig:s.weight):0, f=u?null:avmFeel(A.b,r), tail='';
  /* what a press shows, already on the row: this point's own number. No reading, no number */
  if(u){if(s)tail='<b class="avr-no">'+avmPct(s.ig)+'</b>';}
  else if(!o&&f)tail=esc(f)+avmFeelIc(f,22,2.1,'style="color:'+PAL_FIELD[A.b]+'"');
  h+='<div class="avr-g'+(o?' avr-open':'')+'">'+avmBtn('avr-r','pt|'+A.k,avmDisc(k,lv,34,u?'#FFFFFF':'#1B1A26')+'<span class="avr-n">'+esc(A.nm)+'</span><span class="avr-e">'+tail+'</span>',
    'data-avrow="'+esc(A.b)+'" aria-expanded="'+o+'"'+(o?' aria-current="true"':'')+avmTip(A.nm,unpackOf('avatar point '+A.nm.toLowerCase())))+(o?'<div class="avr-bd">'+avmTagBody(st,A.b)+'</div>':'')+'</div>';});
 return h+'</div>'+end;}
/* who they want to become, or what holds them back, in the words they gave CQ. Under Whole, and only once it is said */
function avmKept(u){
 var av=(CURP&&CURP.avatar)||{}, t=function(v){return String(v||'').trim();};
 var s=u?t(av.description)||t(av.name):t(av.shedDescription)||t(av.shedName);
 return s?'<p class="avr-kept" data-avw="'+(u?'be':'shed')+'">'+esc(s)+'</p>':'';}

/* ---------------- boundary ---------------- */
function avmPurpose(){
 var pu=avmPur(), h='<div class="avr-card"><div class="avr-rows">';
 var inp=function(mx,say){return '<input class="avr-in" data-avain="1" maxlength="'+mx+'" placeholder="Type it, then press Enter" aria-label="'+esc(say)+'">';};
 [['soul','Higher purpose'],['ego','Ego\u2019s purpose']].forEach(function(z){
  var v=[0,1,2].map(function(i){return String((pu[z[0]]&&pu[z[0]][i])||'').trim();});
  h+='<div class="avr-sec"><h4>'+z[1]+'</h4><div class="avr-tags">'+v.map(function(w,i){return w?'<span class="avr-tg">'+esc(w)+avmX('purx|'+z[0]+'|'+i,w)+'</span>':'';}).join('')
   +(AV.add===z[0]?inp(PUR_VAL_MAX-1,z[1]):v.some(function(w){return !w;})?avmBtn('avr-ad','add|'+z[0],avmSv(AVM_IC.plus,13,2.6)+'Add','aria-label="Add to '+z[1]+'"'):'')+'</div></div>';});
 h+=AVP_ORDER.map(function(k){var on=AV.open.b===k, L=((pu.sides&&pu.sides[k])||[]).filter(function(x){return x&&String(x).trim();});
  return '<div class="avr-g'+(on?' avr-open':'')+'">'+avmBtn('avr-r','side|'+k,avmSv(AVM_SIDES[k],26,1.7)+'<span class="avr-n">'+esc(avpNm(k))+'</span><span>'+(!on&&L.length?'<i class="avr-dot" role="img" aria-label="Terms are set"></i>':'')+'</span>',
    'data-avside="'+k+'" aria-expanded="'+on+'"'+avmTip(avpNm(k),PUR_SIDE_SAY[k].say.charAt(0).toUpperCase()+PUR_SIDE_SAY[k].say.slice(1)+'.'))
   +(on?'<div class="avr-bd avr-its">'+L.map(function(t,i){return '<div class="avr-it avr-dim"><span>'+esc(t)+'</span>'+avmX('sidex|'+k+'|'+i,t)+'</div>';}).join('')
     +(AV.add===k?inp(PUR_LINE_MAX-1,avpNm(k)+', a term'):L.length<PUR_PER_SIDE?avmBtn('avr-ad','add|'+k,avmSv(AVM_IC.plus,13,2.6)+'Add a term'):'')+'</div>':'')+'</div>';}).join('');
 return h+'</div></div>';}

/* ---------------- quests: ui/questui.js draws the card, and this lays it in a row ---------------- */
function avmQuest(){
 questCss(); questMine();
 var h='<div class="avr-card"><div class="avr-rows qst">', own=avOwn();
 var row=function(k,nm,ic,right,body,card){var on=AV.open.q===k;
  return '<div class="avr-g'+(on?' avr-open':'')+'">'+avmBtn('avr-r','q|'+k,avmSv(ic,26,1.7)+'<span class="avr-n">'+esc(nm)+'</span><span class="avr-e">'+(on&&!card?'':esc(right||''))+'</span>','data-avq1="'+k+'" aria-expanded="'+on+'"')
   +(on?'<div class="avr-bd avr-qb'+(card?' qst-c':'')+'"'+(card?' data-qcard="'+card+'"':'')+'>'+body+'</div>':'')+'</div>';};
 [['main','Main quest'],['side','Side quests']].forEach(function(z){
  h+='<div class="avr-sec"><h4>'+z[1]+'</h4>';
  if(own){
   var t=document.createElement('div'); t.innerHTML=questCardHTML(z[0]);
   var a=t.querySelector('.qst-h'), n=a&&a.querySelector('.qst-n'), T=t.querySelector('.qst-t'), right=n?n.textContent:'';
   if(a)a.remove(); if(T)T.remove();
   h+=T?row(z[0],T.textContent,z[0]==='main'?AVM_IC.star:AVM_IC.tick,right,t.innerHTML,z[0]):'<div class="avr-qb qst-c" data-qcard="'+z[0]+'">'+t.innerHTML+'</div>';}
  else h+=questList(z[0]).slice(0,z[0]==='main'?1:2).map(function(d,i){
   return row(z[0]+(i||''),d.title,z[0]==='main'?AVM_IC.star:AVM_IC.tick,d.days+(d.days===1?' day':' days'),'<p>'+esc(d.intention)+'</p>','');}).join('');
  h+='</div>';});
 var sv=own?questSavedHTML():'';
 if(sv)h+='<div class="avr-sec avr-qb">'+sv+'</div>';
 return h+'<div class="avr-sec"><h4>Archetypes</h4><div id="qstrail"></div></div></div></div>';}

/* ---------------- refine CQ: the questions, the two tests, and each point's laws ---------------- */
function avmRefine(st){
 var own=avOwn(), h='<div class="avr-card">';
 if(own)h+='<div class="avr-three" role="group" aria-label="Refine CQ">'
  +avmBtn('avr-go'+(rqMode()?' avr-on':''),'talk',avmSv(AVM_IC.talk,26,1.7)+'<span>Questions</span>','data-avtalk="1" aria-pressed="'+rqMode()+'"'+avmTip('Questions','SeaQ asks, you answer. Each one sharpens your CQ.'))
  +ftRailHTML()+'</div>';
 h+='<div class="avr-rows">'+AV_AREAS.slice().sort(function(a,b){return BANDS.indexOf(b.b)-BANDS.indexOf(a.b);}).map(function(A){
  var k=BANDS.indexOf(A.b), on=AV.open.r===A.b, s=st.r.unread?null:st.r.seats[k];
  return '<div class="avr-g'+(on?' avr-open':'')+'">'+avmBtn('avr-r','law|'+A.b,avmDisc(k,s?s.ig:0,34,'#FFFFFF')+'<span class="avr-n">'+esc(A.nm)+'</span><span></span>','data-avlaws="'+esc(A.b)+'" aria-expanded="'+on+'"')
   +(on?'<div class="avr-bd">'+SI.filter(function(l){return l.b===A.b;}).map(function(l){
     var rd=!st.r.unread&&lawIn(l.nm), v=Math.max(0,Math.min(10,+S.law[l.nm]||0));
     return '<div class="avr-law"><span'+unpAttr(l.nm)+'>'+esc(l.nm)+'</span><i role="img" aria-label="'+esc(l.nm)+(rd?', '+v.toFixed(1)+' of 10':', not read yet')+'">'+(rd?'<b style="width:'+(v*10).toFixed(1)+'%;background:'+PAL_FIELD[A.b]+'"></b>':'')+'</i></div>';}).join('')+'</div>':'')+'</div>';}).join('');
 return h+'</div></div>';}

/* what stands open in each card the first time it is seen: the first side with a term on it, the main quest, the heart's laws */
function avmOpens(){
 var o=AV.open=AV.open||{}; if(o.set)return; o.set=true; o.q='main'; o.r='Heart';
 var s=avmPur().sides||{}; o.b=AVP_ORDER.filter(function(k){return (s[k]||[]).some(function(x){return x&&String(x).trim();});})[0]||null;}

/* ---------------- the whole menu ---------------- */
function avmHTML(st){
 var m=avmMode(), tile=function(k,nm,tip){
  return avmBtn('avr-tile'+(m===(k==='questions'?'refine':k)?' avr-on':''),'tile|'+k,avmSv(AVM_IC[k==='avatar'?'man':k],22,1.7)+'<span>'+nm+'</span>',
   'data-avtile="'+k+'" aria-pressed="'+(m===(k==='questions'?'refine':k))+'"'+(k==='questions'&&document.body.classList.contains('avq-wait')||k==='quest'&&questWaiting()?' data-avq="wait"':'')+(k==='quest'&&questWaiting()?' aria-label="Quest. A quest is waiting."':'')+avmTip(nm,tip));};
 return '<div class="avr-tiles" role="group" aria-label="Avatar">'+tile('avatar','Avatar','Your seven points, and who you are becoming.')+tile('purpose','Boundary','What is yours to protect, side by side.')
   +tile('quest','Quest',questWaiting()?'A quest is waiting for your answer.':unpackOf('quest'))+tile('questions','Refine CQ','Questions that refine your coherence.')+'</div>'
  +'<div class="avr-lays" role="group" aria-label="Layers">'+AV_LAYERS.map(function(L){var on=avLayOn(L.k);
   return avmBtn('avr-lay'+(on?' avr-on':''),'lay|'+L.k,'<svg class="avr-ln" viewBox="0 0 22 18" width="22" height="18" aria-hidden="true">'+AVM_LAY[L.k][1]+'</svg><span>'+esc(L.nm)+'</span>',
    'data-avlay="'+L.k+'" aria-pressed="'+on+'" style="--l:'+AVM_LAY[L.k][0]+'"'+avmTip(L.nm,unpackOf(L.term)));}).join('')+'</div>'
  +'<div class="avr-bar" role="separator"></div><div class="avr-low avr-'+m+'" style="'+avmVars()+'">'
  +(m==='purpose'?avmPurpose():m==='quest'?avmQuest():m==='refine'?avmRefine(st):avmAvatar(st))+'</div>';}
/* drawn whole on every paint. What is being typed, the scroll and the focus come through it */
function avmPaint(st){
 var el=document.getElementById('avrail'); if(!el)return;
 avmOpens();
 var a=document.activeElement, inp=a&&el.contains(a)&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.type!=='range'&&!AV.addDone?a:null, was=inp?{v:inp.value,s:inp.selectionStart,e:inp.selectionEnd}:null;
 var at=a&&el.contains(a)&&a.dataset?a.dataset.ava||'':'', sc=el.querySelector('.avr-rows,.avr-sheet'), y=sc?sc.scrollTop:0, m=avmMode(), same=AV.menuAt===m+AV.subav;
 AV.addDone=false; AV.menuAt=m+AV.subav;
 el.innerHTML=avmHTML(st); el.setAttribute('data-avmode',avMode());
 if(AV.turn){el.setAttribute('data-avturn',AV.way||'be'); AV.turn=false; clearTimeout(AV.turnT); AV.turnT=setTimeout(function(){el.removeAttribute('data-avturn');},440);}
 if(!el._w){el._w=1; el.addEventListener('click',avmClick); el.addEventListener('input',avmInput); el.addEventListener('keydown',avmKey); questBind(el);}
 AV_LAYERS.forEach(function(L){var b=el.querySelector('[data-avlay="'+L.k+'"]'); if(b)lockApply(b,L.k,{corner:true});});
 if(m==='quest')questRail();
 sc=el.querySelector('.avr-rows,.avr-sheet'); if(sc&&same)sc.scrollTop=y;
 var f=el.querySelector('.avr-in'), b=at&&Array.prototype.filter.call(el.querySelectorAll('[data-ava]'),function(n){return n.dataset.ava===at;})[0];
 if(f&&(AV.addNew||was)){f.focus({preventScroll:!AV.addNew}); if(was&&!AV.addNew){f.value=was.v; f.setSelectionRange(was.s,was.e);}}
 else if(b)b.focus({preventScroll:true});
 else if(at||was){b=el.querySelector('.avr-open>.avr-r,.avr-half.avr-on,.avr-tile.avr-on'); if(b)b.focus({preventScroll:true});}
 AV.addNew=false;}

/* ---------------- the presses ---------------- */
function avmHome(){AV.sub='becoming'; AV.face='story'; AV.drill=null; AV.qall=false; AV.add=null; AV.addQ='';}
var AVM_DO={
 tile:function(k){
  /* the Avatar tile is the way home: from another tile it keeps the point they were on, and pressed again it goes to Whole */
  if(k==='avatar'){var in_=avmMode()==='avatar'; avmHome(); if(in_){AV.whole=true; AV.seat=null; AV.subav=null;} return;}
  /* from every question, the same tile goes back to the talk */
  if(k==='questions'&&avQallOn()){AV.qall=false; rqArm(); return;}
  avmHome(); AV.sub=k==='questions'?'refine':k;
  /* the ring says a quest waits, so the press lands on the one that asks */
  var due=k==='quest'?questWaiting():null; if(due)AV.open.q=due.def.kind;},
 lay:function(k,_,b){
  if(b.getAttribute('aria-disabled')==='true')return false;
  var ov=Object.assign({},avFigOv()); ov[k]=!avLayOn(k); avFigSave(ov);},
 way:function(w){if((AV.way||'be')!==w){AV.way=w; AV.turn=true;} AV.add=null; AV.addQ='';},
 whole:function(){AV.whole=true; AV.seat=null; AV.subav=null; AV.add=null;},
 pt:function(k){AV.subav=null; AV.add=null; AV.addQ=''; avPickSeat(k); return false;},
 /* one of the three, pressed again, gives the points back */
 sub:function(k){AV.subav=AV.subav===k?null:k; AV.add=null; AV.addQ=''; if(AV.subav===null){AV.whole=true; AV.seat=null;}},
 talk:function(){AV.sub='becoming'; AV.drill=null; if(rqMode()&&!AV.qall){AV.face='story'; AV.sub='refine'; return;} AV.face='iq'; rqArm();},
 law:function(b){AV.sub='refine'; AV.face='story'; AV.open.r=AV.open.r===b?null:b;},
 q:function(k){AV.open.q=AV.open.q===k?null:k;},
 side:function(k){AV.open.b=AV.open.b===k?null:k; AV.add=null;},
 add:function(k){AV.add=AV.add===k?null:k; AV.addQ=''; AV.addNew=AV.add!==null;},
 purx:function(k,i){avmPurPut(k,+i,'');},
 sidex:function(k,i){avmPurPut(k,+i,'');}};
function avmClick(e){
 var t=e.target&&e.target.closest?e.target.closest('[data-avtest]'):null;
 /* left half way it opens where it was left, and finished it starts over (ftPick) */
 if(t){ftOpen(t.getAttribute('data-avtest')); return;}
 t=e.target&&e.target.closest?e.target.closest('[data-ava]'):null; if(!t)return;
 var p=t.dataset.ava.split('|'); if(!AVM_DO[p[0]])return;
 if(AVM_DO[p[0]](p[1],p[2],t)===false)return;
 renderAvatar();}
function avmKey(e){
 if(!e.target.classList||!e.target.classList.contains('avr-in'))return;
 if(e.key==='Escape'){e.preventDefault(); AV.addDone=true; AV.add=null; AV.addQ=''; renderAvatar(); return;}
 var v=e.target.value.replace(/\s+/g,' ').trim(); if(e.key!=='Enter'||!e.target.dataset.avain)return;
 e.preventDefault(); if(!v)return;
 if(avmKeep(AV.add,v)){AV.addDone=true; AV.add=null; renderAvatar();}}

/* ---------------- a worked example changes on the screen only ---------------- */
var AV_TRY={};
function avmTry(){
 var id=(CURP&&CURP.id)||'x';
 return AV_TRY[id]=AV_TRY[id]||{did:{}, subs:JSON.parse(JSON.stringify(AV_SAY_SUBS[PEOPLE[S.who]&&PEOPLE[S.who].nm]||{})), tags:JSON.parse(JSON.stringify((CURP&&CURP.avatar&&CURP.avatar.tags)||{})), pur:JSON.parse(JSON.stringify((CURP&&CURP.purpose)||purposeBlank()))};}
function avmPur(){return avOwn()?(CURP.purpose||purposeBlank()):avmTry().pur;}
/* one value or one term written, or taken off with ''. i is its place, -1 the first that is free */
function avmPurPut(k,i,v){
 var val=k==='soul'||k==='ego', max=val?PUR_VAL_MAX:PUR_LINE_MAX, why=purposeRefuse(v,max);
 if(!val&&AVP_ORDER.indexOf(k)<0)return false;
 if(why){status('Not saved. That '+(val?'value':'term')+' '+why+'.','fail'); return false;}
 var own=avOwn(), pu=avmPur(), was=JSON.stringify(pu), ready=purposeReady(pu);
 if(val){var L=[0,1,2].map(function(n){return String((pu[k]&&pu[k][n])||'');}); if(i<0)i=L.findIndex(function(x){return !x.trim();}); if(i<0)return false; L[i]=v; pu[k]=L;}
 else{pu.sides=pu.sides||purposeBlank().sides; var M=(pu.sides[k]||[]).filter(function(x){return x&&String(x).trim();});
  if(v)M.push(v); else M.splice(i,1); pu.sides[k]=M.slice(0,PUR_PER_SIDE);}
 if(!own){status('A worked example. Nothing here is saved.'); return true;}
 CURP.purpose=pu; pSave();
 if(!saveState().ok){CURP.purpose=JSON.parse(was); status('Not saved. Storage is full or blocked, so this would not survive a reload.','fail'); return false;}
 status(!ready&&purposeReady(pu)?'Saved. All six are in.':'Saved.'); return true;}

/* ============================================================
   TAGS. One tag has two ends: Anger when it is being released is Calm when it
   is being become (CHILD's own pairs), so adding or taking off either end moves
   both. A named pattern such as Hubris has no other end and shows under
   Releasing only. avTagSet (ui/avatarui.js) is the one writer.
   ============================================================ */
function avmTags(st,b){
 var u=avmUp(), seen={}, out=[];
 avTagsOf(st,b).forEach(function(t){
  var f=(avLexOf(b,t.t)||{}).f||null, id=f||t.t; if(seen[id]||(u&&!f))return;
  seen[id]=1; out.push({id:id, w:u?avmOpp(f):f||avTagNm(t.t)});});
 return out;}
function avmOpp(f){var c=CHILD.filter(function(x){return x.nm===f;})[0]; return c?c.opp:f;}
/* every stored word that is one of this tag's two ends */
function avmEnds(st,b,id){return avTagsOf(st,b).filter(function(t){return t.t===id||(avLexOf(b,t.t)||{}).f===id;}).map(function(t){return t.t;});}
function avmChip(b,t){
 var n=!avmUp(), c=PAL_FIELD[b];
 return '<span class="avr-tg" style="--cf:'+c+(n?'2E':'40')+';--cs:'+(n?c:AVM_DK[BANDS.indexOf(b)])+'">'+esc(t.w)+avmX('tagx|'+b+'|'+t.id,t.w)+'</span>';}
function avmSug(b,w,act){return avmBtn('avr-sg',act,avmSv(AVM_IC.plus,13,2.6)+esc(w),'style="--cs:'+(avmUp()?AVM_DK[BANDS.indexOf(b)]:PAL_FIELD[b])+'"');}
/* the words that can still be put on here, as the person's side of the switch says them */
function avmWords(st,b){
 var u=avmUp(), have={}, seen={}, q=(AV.addQ||'').toLowerCase();
 avmTags(st,b).forEach(function(t){have[t.id]=1;});
 return avLex(b).map(function(l){return {id:l.f||l.t, w:u?(l.f?avmOpp(l.f):null):l.f||avTagNm(l.t)};})
  .filter(function(x){if(!x.w||have[x.id]||seen[x.w]||x.w.toLowerCase().indexOf(q)<0)return false; return (seen[x.w]=1);});}
function avmPickHTML(st,b){
 var L=avmWords(st,b); return L.length?L.map(function(x){return avmSug(b,x.w,'tag|'+b+'|'+x.id);}).join(''):'<span class="avr-nil">No match</span>';}
function avmTagBody(st,b){
 if(AV.add===b)return '<div class="avr-tags"><input class="avr-in" data-avfind="1" placeholder="Find a word" aria-label="Find a word" value="'+esc(AV.addQ||'')+'"><div class="avr-pick">'+avmPickHTML(st,b)+'</div>'
  +avmBtn('avr-ad','add|'+b,'Done')+'</div>';
 var T=avmTags(st,b), f=avmFeel(b,st.r), sug=f&&!T.some(function(t){return t.id===f;});
 return '<div class="avr-tags">'+T.map(function(t){return avmChip(b,t);}).join('')+(sug?avmSug(b,avmUp()?avmOpp(f):f,'tag|'+b+'|'+f):'')
  +avmBtn('avr-ad','add|'+b,avmSv(AVM_IC.plus,13,2.6)+'Add','aria-label="Add a tag at '+esc(AV_THE[b])+'"')+'</div>';}
AVM_DO.tag=function(b,id){AV.add=null; AV.addQ=''; avTagSet(b,avmUp()&&avmOpp(id)!==id?avmOpp(id):id,true,avState()); return false;};
AVM_DO.tagx=function(b,id){var st=avState(); avTagSet(b,avmEnds(st,b,id),false,st); return false;};
/* the word list narrows as they type, and nothing else on the page is drawn again */
function avmInput(e){
 if(!e.target.dataset||!e.target.dataset.avfind)return;
 AV.addQ=e.target.value; var p=e.target.parentNode.querySelector('.avr-pick'); if(p&&BANDS.indexOf(AV.add)>=0)p.innerHTML=avmPickHTML(avState(),AV.add);}

/* ============================================================
   WARRIOR, CREATOR, LEADER. What that part does and its traits are the
   archetype's own kit (archKit, the same for everyone), and a person keeps or
   takes off each line. What they write themselves, a trait, a goal, a thing that
   sets it off, is theirs, on the record under avatar.subs.
   ============================================================ */
function avmSubs(k){
 var s=(avOwn()?(CURP.avatar&&CURP.avatar.subs)||{}:avmTry().subs)[k];
 return Object.assign({off:[],be:[],rel:[],goals:[],sets:[]},s||{});}
/* their first goal, and until they have one the suggested one that stands on the left */
function avmGoal(k){var s=AVM_SUBS.filter(function(x){return x.k===k;})[0], K=archKit(s.a); return avmSubs(k).goals[0]||(K&&K[s.g])||'';}
function avmSheet(st,k){
 var s=AVM_SUBS.filter(function(x){return x.k===k;})[0], K=archKit(s.a), S0=avmSubs(k), u=avmUp(), z=u?'be':'rel', g=u?'goals':'sets';
 var it=function(t,act){return '<div class="avr-it"><span>'+esc(t)+'</span>'+avmX(act,t)+'</div>';};
 var da=function(t,act){return avmBtn('avr-it avr-dash',act,avmSv(AVM_IC.plus,13,2.6)+'<span>'+esc(t)+'</span>');};
 var inp=function(w,say){return '<input class="avr-in" data-avain="1" maxlength="'+AV_CAP.sub+'" placeholder="Type it, then press Enter" aria-label="'+say+'">';};
 var kit=K?(u?[['gift',K.gift],['truth','\u201c'+K.truth+'\u201d']]:[['shadow',K.shadow],['belief','\u201c'+K.belief+'\u201d']]):[];
 var add=function(w,nm){return AV.add===w?inp(w,nm):S0[w].length<AV_CAP.subs?avmBtn('avr-ad','add|'+w,avmSv(AVM_IC.plus,13,2.6)+nm):'';};
 return '<div class="avr-sheet">'+avmBtn('avr-bk','whole',avmSv(AVM_IC.back,18,2.2)+'All points')+(K?'<h3>'+esc(K.purpose)+'</h3>':'')+'<h4>Traits</h4>'
  +kit.map(function(t){return S0.off.indexOf(t[0])<0?it(t[1],'kit|'+k+'|'+t[0]):da(t[1],'kit|'+k+'|'+t[0]);}).join('')
  +S0[z].map(function(t,i){return it(t,'own|'+z+'|'+i);}).join('')+add(z,'Add a trait')
  +'<h4>'+(u?'Goals':'What sets it off')+'</h4>'+S0[g].map(function(t,i){return it(t,'own|'+g+'|'+i);}).join('')
  +(u&&K&&S0.goals.indexOf(K[s.g])<0?da(K[s.g],'kgoal|'+k):'')+add(g,u?'Add a goal':'Add one')+'</div>';}
/* the one writer: fn changes a copy, and what is kept is the record's or the example's own for this visit */
function avmSubPut(k,fn){
 var v=JSON.parse(JSON.stringify(avmSubs(k))); fn(v);
 if(!avOwn()){avmTry().subs[k]=v; status('A worked example. Nothing here is saved.'); return true;}
 return avRecWrite(function(av){av.subs=av.subs&&typeof av.subs==='object'?av.subs:{}; av.subs[k]=v;},'Saved.');}
AVM_DO.kit=function(k,t){avmSubPut(k,function(v){var i=v.off.indexOf(t); if(i<0)v.off.push(t); else v.off.splice(i,1);});};
AVM_DO.own=function(w,i){avmSubPut(AV.subav,function(v){v[w].splice(+i,1);});};
AVM_DO.kgoal=function(k){var s=AVM_SUBS.filter(function(x){return x.k===k;})[0]; avmSubPut(k,function(v){v.goals.push(archKit(s.a)[s.g]);});};
/* a line typed and entered: into the part of the record its box stands in */
function avmKeep(at,v){
 return ['be','rel','goals','sets'].indexOf(at)<0?avmPurPut(at,-1,v):avmSubPut(AV.subav,function(x){if(x[at].indexOf(v)<0&&x[at].length<AV_CAP.subs)x[at].push(v);});}
