/* ============================================================
   THE SIDE QUEST ON THE COMPASS, 2 January 2027. His words: "When I click on
   the side quest under the compass, right now the functionality is that it
   takes me to my avatar side quest panel ... I don't want that functionality."
   The press stays on the Compass and the quest opens in the right panel,
   shaped like a challenge: its name, one thing to do, why it helps, and the
   one button for the state it is in. Every press is the quest's own writer
   (ui/questui.js), so the record is the one the Avatar page reads.
   ============================================================ */
function csQuestKey(){return S.who+'|'+clId();}
function csQuestOpen(){
 var bd=document.getElementById('rdrill'); if(bd&&bd.innerHTML&&bd.style.display!=='none'&&typeof rdClose==='function')rdClose();
 if(typeof TIP!=='undefined'&&TIP.hide)TIP.hide();
 csAdvOff(); CONE.circle=null; CONE.qk=csQuestKey(); CONE.csPressed=true; clRender(); if(typeof rvSoon==='function')rvSoon();
 if(typeof insRefresh==='function')insRefresh();
 var ins=document.getElementById('insight'); if(ins&&innerWidth<900)ins.scrollIntoView({block:'start'});}
/* what there is to show: the one under way, then a paused or saved one, then the one being offered */
function csQuestNow(){
 var runs=questRuns(CURP).map(function(r){return {r:r, d:questRunDef(r), s:questState(r).status};})
  .filter(function(x){return x.d&&x.d.kind==='side'&&questShows(x.d);});
 var run=['active','paused','accepted'].map(function(st){return runs.filter(function(x){return x.s===st;})[0];}).filter(Boolean)[0];
 if(run){
  var t=questRead(CURP,run.r), L=t.practices.length?t.practices:questLevelOf(run.d,t.level).practices;
  var step=L.filter(function(x){return !x.done&&x.k!=='release';})[0]||L.filter(function(x){return !x.done;})[0];
  return {st:run.s, id:run.r.id, d:run.d, t:t, step:step||L[L.length-1], left:!!step};}
 questMine();
 var due=questWaiting(), d=due&&due.def.kind==='side'?due.def:QST.found?QST.found.def:null;
 return d?{st:'offered', id:d.id, d:d, step:d.levels[0].practices[0]}:null;}
/* is there anything to pick: the press is drawn only where it would find one */
function csQuestCan(){var m=questPickMine(CURP,Date.now()), x=questPick(CURP,{resting:m.started.concat(m.gone), sabOnly:true}); return !!(x.ok&&x.nm);}
function csQuestHtml(){
 var ic=function(x){return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+x+'</svg>';};
 var shell=function(ey,nm,body){
  return '<div class="cp cp-lvl cp-q"><div class="cp-hd"><div class="cp-ey"><span>'+esc(ey)+'</span></div><div class="cp-nm">'+esc(nm)+'</div></div><div class="cp-sc" id="cpsc">'+body+'</div></div>';};
 var b=function(a,nm,tip,cls){return '<button type="button" class="ctc-b '+(cls||'go')+'" data-cqa="'+a+'"'+(tip?' data-tip-k="'+esc(nm)+'" data-tip="'+esc(tip)+'"':'')+'>'+nm+'</button>';};
 var card=function(day,say,why,btn){
  return '<div class="ctc-c ctc-ch"><div class="ctc-k">'+ic(QST_IC.side)+'<span>Side quest</span>'+(day?'<span class="ctc-lv" data-say="value">'+esc(day)+'</span>':'')+'</div>'
   +(say?'<p class="ctc-act" data-say="reading">'+esc(say)+'</p>':'')+(why?'<p class="ctc-why" data-slot="why-act">'+esc(why)+'</p>':'')+btn+'</div>';};
 if(!avOwn())return shell('Side quest','A worked example','<p class="cp-note">'+esc(ritWhose())+' is a worked example, so it has no side quest.</p>');
 var q=questCalm()?csQuestNow():null;
 if(!q){var found=questCalm()&&csQuestCan();
  return shell('Side quest','No side quest yet',found?card('','','',b('find','Find me one','Picks one from your own patterns.'))
   :'<p class="cp-note" data-say="empty">A side quest comes from your stories and releases.</p>');}
 var why=q.d.intention, say=q.step&&q.step.say;
 if(q.st==='offered')return shell('Offered to you',q.d.title,card(q.d.days+' days',say,why,b('take','Accept','It starts today.')));
 var day=q.st==='accepted'?'':'Day '+q.t.n+' of '+q.t.m;
 if(q.st==='accepted')return shell('Saved for later',q.d.title,card(day,say,why,b('start','Accept','It starts today.')));
 if(q.st==='paused')return shell('Paused',q.d.title,card(day,say,why,b('resume','Resume','It is on again.')));
 if(!q.left)return shell('Done today',q.d.title,card(day,say,why,b('pause','Pause','The days you kept stay.','quiet')));
 return shell('On',q.d.title,card(day,say,why,q.step.k==='release'
  ?b('release','Release','Opens the release. Nothing starts until you press Begin.')
  :b('did','Done today','Press it when you have done it.')));}
function csQuestWire(host){
 [].forEach.call(host.querySelectorAll('[data-cqa]'),function(el){el.onclick=function(){
  var a=el.getAttribute('data-cqa'), q=avOwn()?csQuestNow():null; questMine();
  if(a==='find')QST_DO.find();
  else if(!q)return;
  else if(a==='take')QST_DO.take('',q.id);
  else if(a==='start')QST_DO.sstart(q.id);
  else if(a==='did')QST_DO.did(q.id,q.step.id);
  else if(a==='pause')QST_DO.pause(q.id);
  else if(a==='resume')QST_DO.resume(q.id);
  else if(a==='release'){questRelease(q.id); return;}
  clRender(); csPaint();
  var n=host.querySelector('[data-cqa]'); if(n)n.focus({preventScroll:true});};});}
