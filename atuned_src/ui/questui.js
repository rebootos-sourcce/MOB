/* ============================================================
   QUESTS ON THE AVATAR PAGE. 24 December.

   The engine half is engine/quest.js, and every fact and every write here is
   asked of it: this file draws what it answers and presses what it offers.
   The owner, the same day: "Just get the logic and the system set up, and
   we'll figure out what the content is later on." The rows are real
   since 25 December (engine/data/quests.js) and no sample is drawn here.

   A VIEW OF THE AVATAR, LIKE BOUNDARY. One button on the figure's stage opens
   it, the Avatar tile is the way back. The centre holds the main quest and
   the side quest beside it at one size, and the left rail holds the twelve
   archetypes where the seven points stood. ui/avatarui.js calls this file in
   four places and holds none of it.

   THE LEVEL IS THE PERSON'S. It is picked here, any time, on a quest that is
   running or paused, and nothing on this page comments on the choice.
   ============================================================ */
var QST={who:null, ask:null, lv:{}, sel:0, why:null, open:null, again:false, saved:null};
var QST_IC={
 quest:'<circle cx="12" cy="12" r="9.2"/><path d="M9.2 17.2V7.4l6.4 2.5-6.4 2.5"/>',
 side:'<circle cx="12" cy="12" r="9.2"/><path d="M12 17V11.6M12 11.6L8.2 7.8M12 11.6l3.8-3.8"/>',
 release:'<path d="M12 4v10.5M7.8 10.6L12 14.8l4.2-4.2M6 19h12"/>',
 reframe:'<path d="M5 9.4h12.2M13.6 5.8l3.6 3.6M19 14.6H6.8M10.4 18.2l-3.6-3.6"/>',
 practice:'<circle cx="12" cy="6.6" r="2.4"/><path d="M5 18.4c2.2-4 4.4-6 7-6s4.8 2 7 6z"/>',
 challenge:'<path d="M4.6 18.4L10 8.6l3.2 5.2 2.2-3.2 4 7.8z"/>',
 saved:'<path d="M7 4.5h10v15l-5-4-5 4z"/>'};
var QST_KIND={release:'Release',reframe:'Reframe',practice:'Practice',challenge:'Challenge'};
/* Its own sheet, put in once, as the Avatar's is (avCss). head.html is held by
   another seat tonight. Every size is a token or the rail's own figure. */
var QST_CSS=[
 'html body.tab-intake #iq:has(.qst) #avbody,html body.tab-intake #iq:has(.qst) #avbody>.av{min-height:100%;flex:1 1 auto;display:flex;flex-direction:column}',
 'html body.snow.tab-intake .stage:has(#avbody .qst){background-color:var(--panel)}',
 '.qst{flex:1 1 auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;padding:24px;align-items:stretch;box-sizing:border-box}',
 '.qst-c{display:flex;flex-direction:column;gap:20px;min-width:0;padding:24px;border-radius:var(--r);background:var(--panel-2);box-shadow:inset 0 0 0 1px var(--edge);box-sizing:border-box}',
 '.qst-h{display:flex;align-items:center;gap:12px;min-height:44px;font-size:15px;line-height:20px;font-weight:500;color:var(--ink)}',
 '.qst-h>svg{width:32px;height:32px;flex:none}',
 '.qst svg,.qst-rail svg,.qst-door svg{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}',
 '.qst-n{margin-left:auto;font-weight:400;font-size:14px}',
 '.qst-t{margin:0;font-size:20px;line-height:28px;font-weight:500;color:var(--ink);text-wrap:balance}',
 '.qst-p{margin:0;font-size:15px;line-height:22px;color:var(--ink)}',
 '.qst-ch{display:flex;flex-wrap:wrap;gap:8px}',
 '.qst-ch>span{display:inline-flex;align-items:center;gap:8px;min-height:32px;padding:0 14px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--edge);font-size:14px;color:var(--ink)}',
 '.qst-ch svg{width:16px;height:16px}',
 '.qst .seg button{flex:1 1 0;justify-content:center;font-size:14px}',
 '.qst-l{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}',
 '.qst-l>li{display:grid;grid-template-columns:24px minmax(0,1fr) auto;align-items:center;gap:14px;min-height:60px;padding:8px 0;box-sizing:border-box;border-top:1px solid var(--edge);font-size:15px;line-height:22px;color:var(--ink)}',
 '.qst-l>li:last-child{border-bottom:1px solid var(--edge)}',
 '.qst-l>li>svg{width:24px;height:24px}',
 '.qst-k{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:none;color:var(--ink);cursor:pointer}',
 '.qst-k svg{width:28px;height:28px}',
 '.qst-k:hover{background:var(--sunk)}',
 '.qst-k:focus-visible,.qst-ar:focus-visible,.qst-door:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
 '.qst-b{display:flex;flex-wrap:wrap;align-items:center;gap:12px}',
 '.qst-b .btn{min-height:44px;padding:0 20px}',
 '.qst-saved{grid-column:1/-1;align-self:start}',
 '.qst-sv{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}',
 '.qst-sv>li{display:flex;flex-direction:column;gap:8px}',
 '.qst-svn{min-height:44px;padding:0 16px;border:0;border-radius:var(--r);background:none;box-shadow:inset 0 0 0 1px var(--edge);color:var(--ink);font:500 15px/22px var(--sans,inherit);text-align:left;cursor:pointer}',
 '.qst-svn:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
 '.qst-b>.qst-p{flex:1 1 100%}',
 '.qst-f{margin-top:auto}',
 '.qst-w{display:flex;flex-direction:column}',
 '.qst-w .qst-l .btn{min-height:44px;padding:0 16px}',
 '.qst-door{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:4;display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0 20px;border:0;border-radius:999px;background:var(--panel);color:var(--ink);box-shadow:inset 0 0 0 1px var(--edge);font:500 14px/20px var(--sans,inherit);cursor:pointer}',
 '.qst-door svg{width:22px;height:22px}',
 /* Refine CQ takes the stage for its talk and draws no door (renderAvatar) */
 '.qst-door.qst-wait{box-shadow:0 0 0 2px #2FB584}',
 'html body.tab-intake #avrail[data-avmode="quest"] .avr-lays,html body.tab-intake #avrail[data-avmode="quest"] .avr-seats,html body.tab-intake #avrail[data-avmode="quest"] :is(.avr-grp,.avr-brs){display:none!important}',
 '.qst-rail{flex:1 1 auto;min-height:0;overflow-y:auto;display:flex;flex-direction:column;border-top:1px solid rgba(27,23,20,.10)}',
 '.qst-rail>.qst-p{padding:16px 0}',
 '.qst-as{display:flex;flex-direction:column;gap:16px;padding:16px 0;font-size:15px;line-height:22px;color:#1B1714}',
 '.qst-as p{margin:0}.qst-as input{width:100%;height:44px;margin:0;accent-color:var(--accent);cursor:pointer}',
 '.qst-as .qst-e{display:flex;justify-content:space-between;font-size:13px;line-height:20px}',
 '.qst-rail>.btn{align-self:flex-start;min-height:44px;padding:0 20px;margin:0 0 16px}.qst-as .btn{min-height:44px;padding:0 20px}',
 '.qst-ag{flex:1 0 auto;display:flex;flex-direction:column;justify-content:center;border-bottom:1px solid rgba(27,23,20,.10)}',
 '.qst-ag:last-child{border-bottom:0}',
 '.qst-ar{display:grid;grid-template-columns:30px minmax(0,1fr) auto 16px;align-items:center;column-gap:14px;width:100%;min-height:48px;padding:0;border:0;background:none;color:#1B1714;font:500 13px/18px var(--sans,inherit);text-align:left;cursor:pointer}',
 '.qst-ar>i{display:flex;align-items:center;justify-content:center;width:30px;height:30px;box-sizing:border-box;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(27,23,20,.20)}',
 '.qst-ar.qst-two>i{box-shadow:inset 0 0 0 2.2px var(--accent)}',
 '.qst-ar svg{width:16px;height:16px}',
 '.qst-ar em{font-style:normal;font-weight:400}',
 '.qst-ab{display:flex;flex-direction:column;gap:12px;padding:4px 0 16px 44px;font-size:13px;line-height:20px;color:#1B1714}',
 '.qst-ab p{margin:0}.qst-ab b{display:block;font-weight:500}',
 '@media (max-width:900px){.qst{grid-template-columns:minmax(0,1fr);padding:16px;gap:16px}.qst-c{padding:16px}.qst-door{bottom:8px}}'
].join('\n');
function questCss(){
 if(document.getElementById('qst-css'))return;
 var s=document.createElement('style'); s.id='qst-css'; s.textContent=QST_CSS; document.head.appendChild(s);}

/* ---------------- what is there to draw ---------------- */
/* a selection is one person's: another record starts these over */
function questMine(){
 var id=(typeof CURP!=='undefined'&&CURP&&CURP.id)||null;
 if(QST.who!==id)QST={who:id, ask:null, lv:{}, sel:0, why:null, open:null, again:false, saved:null, found:null};}
/* nothing is put to anybody while the door to help is open */
function questCalm(){return !(typeof stSafe==='function'&&stSafe());}
/* the offer waiting to be asked, or null: the main quest after a first
   release, or the side quest a completion brought. The main one waits while
   the first session's card is up or owed, so two next steps are never asked
   at once. */
/* who said "not now" to the main quest since the page was opened: no quest is
   put to them again in this visit, the side one comes next time */
var QST_RESTED={};
function questRestMain(x){
 QST_RESTED[CURP.id]=true;
 if(typeof mtAdd==='function')mtAdd('quest.answer',4);
 if(questRest(CURP,{id:'q:'+x.def.id, k:x.def.kind, n:x.def.title, l:String(x.def.intention).split(/(?<=\.)\s/)[0]}))pSave();}
function questWaiting(){
 var x=avOwn()&&questCalm()?questNow(CURP):null;
 if(x&&(x.pick||x.red)&&QST_RESTED[CURP.id])return null;
 return x&&x.def.kind==='main'&&typeof FS!=='undefined'&&(FS.up||FS.wait)?null:x;}
/* the run a card is about: the one under way or paused, else the last finished */
function questCardRun(kind){
 var L=questRuns(CURP).map(function(r){return {r:r, d:questRunDef(r), s:questState(r)};})
  .filter(function(x){return x.d&&x.d.kind===kind&&questShows(x.d);});
 /* one saved for later is not on a card: it is in the Saved list under them */
 var live=['active','paused'].map(function(s){return L.filter(function(x){return x.s.status===s;})[0];}).filter(Boolean)[0];
 return live||L.filter(function(x){return x.s.status==='completed';}).slice(-1)[0]||null;}
function questRdNow(){try{return (typeof readSeenOf==='function')?readSeenOf(CURP):null;}catch(e){return null;}}

/* ---------------- pieces ---------------- */
function questTip(k,t){return ' data-tip-t="'+esc(k)+'" data-tip="'+esc(t)+'"';}
function questChips(arch,pats){
 var h=arch.map(function(a){var A=avArchByName(a.nm);
  return '<span'+unpAttr(a.nm,'archetype')+'>'+(A?avArchIc(A):'')+esc(a.nm)+'</span>';})
 .concat(pats.map(function(x){var s=typeof SABDEF==='object'&&SABDEF[x.nm.toLowerCase()];
  return '<span tabindex="0"'+questTip(x.nm,s?s.d:'A pattern this quest works on.')+'>'+esc(x.nm)+'</span>';}));
 return h.length?'<div class="qst-ch">'+h.join('')+'</div>':'';}
/* the level picker: one ring's worth of buttons and what the picked one asks */
function questLevels(d,at,run){
 var L=d.levels.filter(function(x){return x.n===at;})[0]||d.levels[0];
 return '<div class="qst-w" style="gap:12px"><div class="seg" role="group" aria-label="Level">'+d.levels.map(function(x){
   return '<button type="button" data-qlv="'+x.n+'" data-qk="'+d.kind+'"'+(run?' data-qrun="'+esc(run)+'"':'')+' aria-pressed="'+(x.n===L.n)+'"'
    +questTip('Level '+x.n,x.time+' minutes a day. '+x.practices.length+(x.practices.length===1?' thing':' things')+' to do each day. '+unpackOf('level','quest'))+'>Level '+x.n+'</button>';}).join('')+'</div>'
  +'<p class="qst-p" data-say="value">'+L.time+' minutes a day. '+esc(L.how)+'.</p></div>';}
function questHead(kind,right){
 var nm=kind==='main'?'Quest':'Side quest';
 return '<div class="qst-h">'+avSvg(QST_IC[kind==='main'?'quest':'side'])+unp(nm)+(right?'<span class="qst-n" data-say="value">'+right+'</span>':'')+'</div>';}
function questBtn(act,nm,run,pri,tip,arg){
 return '<button type="button" class="btn'+(pri?' pri':'')+'" data-qact="'+act+'"'+(run?' data-qrun="'+esc(run)+'"':'')+(arg!==undefined?' data-qarg="'+esc(String(arg))+'"':'')
  +(tip?questTip(nm,tip):'')+'>'+nm+'</button>';}
function questSteps(L,run,live){
 return '<ul class="qst-l">'+L.map(function(x){
  var k=x.k, nm=QST_KIND[k]||'Practice', b='';
  if(live)b=k==='release'
   ?(x.done?'<span class="qst-k" role="img" aria-label="Done today">'+ritTickHtml(true,'currentColor')+'</span>'
    :questPickIs(questRunDef(questRun(CURP,run)))?questBtn('qgo','Run now',run,true,'Opens the release at its places. Nothing starts until you press Begin.')
    :questBtn('release','Release',run,false,'Opens Quick release. A release you finish counts for today.'))
   :'<button type="button" class="qst-k" data-qact="did" data-qrun="'+esc(run)+'" data-qarg="'+esc(x.id)+'" aria-pressed="'+!!x.done+'" aria-label="'+esc((x.done?'Done today. ':'Mark done. ')+x.say)+'"'
     +questTip(x.done?'Done today':'Mark done',x.done?'This one is on your record for today.':'Press it when you have done it.')+'>'+ritTickHtml(!!x.done,'currentColor')+'</button>';
  return '<li>'+avSvg(QST_IC[k]||QST_IC.practice)+'<span'+questTip(nm,unpackOf(k,'quest'))+' tabindex="0">'+esc(x.say)+'</span>'+b+'</li>';}).join('')+'</ul>';}

/* ---------------- a card for each state ---------------- */
/* a quest nobody has answered yet: what it is, how big, and two answers */
function questOfferHTML(d,kind,ask){
 var at=QST.lv[d.id]||d.levels[0].n, L=d.levels.filter(function(x){return x.n===at;})[0]||d.levels[0];
 var more=kind==='main'?questList('main'):[];
 return questHead(kind,d.days+(d.days===1?' day':' days'))
  +(more.length>1?'<div class="seg" role="group" aria-label="Quests">'+more.map(function(x,i){
    return '<button type="button" data-qsel="'+i+'" aria-pressed="'+(x.id===d.id)+'">'+esc(x.title)+'</button>';}).join('')+'</div>':'')
  +'<h3 class="qst-t">'+esc(d.title)+'</h3><p class="qst-p" data-say="reading">'+esc(d.intention)+'</p>'
  +(questLawIs(d)?'':questChips(d.arch.map(function(a){return {nm:questArchNm(a)};}),d.pats.map(questPat).filter(Boolean)))
  +questLevels(d,L.n)+questSteps(L.practices)
  +'<div class="qst-b qst-f">'+(ask?'<p class="qst-p" data-say="question">'+ask+'</p>':'')
  +questBtn('take',ask?'Yes':'Take it','',true,'',d.id)+questBtn('turn',ask?'No':'Not now','',false,'Saying no costs nothing.',d.id)+'</div>';}
/* SAVED, 26 December. The owner: "the user can accept it or save it, or like
   add it to the ritual queue." "Or delete it." A list of names with no ring,
   and one opens only when it is pressed */
function questSavedRuns(){
 return avOwn()?questRuns(CURP).map(function(r){return {r:r, d:questRunDef(r), s:questState(r)};})
  .filter(function(x){return x.d&&questShows(x.d)&&x.s.status==='accepted';}):[];}
function questSavedHTML(){
 var L=questSavedRuns(); if(!L.length)return '';
 return '<article class="qst-c qst-saved" data-qcard="saved"><div class="qst-h">'+avSvg(QST_IC.saved)+unp('Saved')+'</div><ul class="qst-sv">'
  +L.map(function(x){
   var id=x.r.id, on=QST.saved===id;
   return '<li><button type="button" class="qst-svn" data-qact="saved" data-qrun="'+esc(id)+'" data-qarg="'+esc(id)+'" aria-expanded="'+on+'">'+esc(x.d.title)+'</button>'
    /* a threads quest opens whole, and its rituals are already listed on it */
    +(on&&threadQuestIs(x.d)?threadQuestHTML(x,x.d.kind,true):'')
    +(on?'<div class="qst-b">'+questBtn('sstart','Start',id,true,'It starts today.',id)+(threadQuestIs(x.d)?'':questBtn('sritual','Add to ritual',id,false,'A week of rituals, each day.',id))
      +questBtn('sdelete','Delete',id,false,'It is not offered again.',id)+'</div>':'')+'</li>';}).join('')+'</ul></article>';}
/* one that was taken: today's part, the level, and the person's own switches */
function questRunHTML(x,kind){
 if(threadQuestIs(questRunDef(x.r)))return threadQuestHTML(x,kind);
 var t=questRead(CURP,x.r), id=x.r.id, st=x.s.status, live=st==='active', done=st==='completed', h;
 var mine=questPickIs(questRunDef(x.r)), law=questLawIs(questRunDef(x.r)), far=mine?questPickFar(x.r):'', waits=st==='accepted';
 h=questHead(kind,done?'Finished':mine?(far||(waits?'Saved for later':live?'On':'Paused')):live?'Day '+t.n+' of '+t.m:waits?'Saved for later':'Paused');
 h+='<h3 class="qst-t">'+esc(t.title)+'</h3><p class="qst-p" data-say="reading">'+esc(t.intention)+'</p>'+(law?'':questChips(t.arch,t.pats));
 if(!done&&!mine&&!law)h+=questLevels(questRunDef(x.r),t.level,id);
 if(t.waiting&&!done)h+='<div class="qst-w">'+questSteps(questWaitSteps(id))+'<div class="qst-b" style="padding-top:12px"><p class="qst-p" data-say="question">Change your quest to this?</p>'
  +questBtn('plan','Yes',id,true,'',1)+questBtn('plan','No',id,false,'',0)+'</div></div>';
 else if(live||(mine&&waits))h+=questSteps(t.practices,id,true);
 h+=questWhyHTML(x,t);
 /* IS IT LIVED, asked of the person and answered by nobody else. Asked once
    something is on the record for it to be about. */
 var land=t.embodiment==='confirmed'?'<p class="qst-p" data-say="reading">It landed.</p>'
  :(t.kept||done)?'<p class="qst-p" data-say="question"'+questTip('Did it land?',unpackOf('landed','quest'))+' tabindex="0">Did it land?</p>'+questBtn('landed','Yes',id,false,'',1)+questBtn('landed','Not yet',id,false,'',0):'';
 h+='<div class="qst-w qst-f" style="gap:16px">'+(land?'<div class="qst-b">'+land+'</div>':'')+'<div class="qst-b">'
  +(done?(kind==='main'?questBtn('again','Choose a quest','',true):questFindBtn())
   :(live&&t.kept>=t.need&&(!mine||far==='Closed')?questBtn('finish','Finish',id,true):'')+(live?questBtn('pause','Pause',id):waits?'':questBtn('resume','Resume',id,true))+questBtn('stop','Stop',id))
  +(law?'':questBtn('why','Why this one',id))+'</div></div>';
 return h;}
/* the plan CQ put to them, in the words the yes would write */
function questWaitSteps(id){
 var st=questState(questRun(CURP,id)), P=CURP.practice;
 var pr=st.proposal&&P.protocols.filter(function(x){return x.id===questPlanId(id)&&x.version===st.proposal.ver;})[0];
 return pr?pr.steps.map(function(s){return {k:questStepKind(s.type), say:s.instruction};}):[];}
/* WHY, a drill they opened: the reasons the record holds and the days it has.
   With no reason on the record it says that and gives none. */
function questWhyHTML(x,t){
 if(QST.why!==x.r.id)return '';
 var W=questWhy(CURP,x.r.id,questRdNow()), seen={}, L=[];
 t.arch.concat(t.pats).forEach(function(a){
  var r=W.filter(function(w){return w.id===a.id;});
  L.push('<li><span></span><span>'+esc(a.nm)+'. '+esc(r.length?r.map(questReason).filter(function(s){return seen[a.id+s]?false:(seen[a.id+s]=1);}).join(' '):'Nothing on your record points here yet.')+'</span>'
   +questBtn('notme','Not me',x.r.id,false,'Takes '+a.nm+' off this quest. It is never put back.',a.id)+'</li>');});
 if(!L.length)L.push('<li><span></span><span>Nothing on your record points here yet.</span></li>');
 return '<div class="qst-w" data-say="reading"><ul class="qst-l">'+L.join('')+'</ul>'
  +'<p class="qst-p" style="padding-top:12px">'+(t.kept?t.kept+(t.kept===1?' day':' days')+' kept.':'No day kept yet.')+'</p></div>';}
function questReason(w){
 if(w.from==='answers')return 'Your answers put it in your first two.';
 if(w.kind==='archetype')return w.holds+' is running on your record, and it holds this back.';
 var n=(w.stories||[]).length;
 return n?'It is in '+(n===1?'a story':n+' stories')+' you wrote.':'It is running on your record.';}
function questNoneHTML(kind){
 var has=questList(kind).length, main=kind==='main';
 return questHead(kind)+'<p class="qst-p" data-say="empty">'+(!has?'Nothing here yet.':main?'No quest on. Choose one to start.'
   :'Nothing here yet. '+(questRuns(CURP).some(function(r){var d=questRunDef(r);
    return d&&d.kind==='main'&&questState(r).acceptedAt;})?'One comes after a release.':'Take the main quest first.'))+'</p>'
  +(main&&has?'<div class="qst-b qst-f">'+questBtn('again','Choose a quest','',true)+'</div>':'')
  +(main?'':'<div class="qst-b qst-f">'+questFindBtn()+'</div>');}
/* WHEN THE WRITTEN ONES RUN OUT, the side card was a sentence and nothing to
   press: SeaQ could make a quest from their own patterns, and only if they
   happened to say "what should I work on". The press asks that for them. */
function questFindBtn(){return questBtn('find','Find me one','',true,'Picks a side quest from your own patterns.');}
function questCardHTML(kind){
 if(!avOwn())return questHead(kind)+'<p class="qst-p" data-say="refusal">A worked example. Open your own profile to take a quest.</p>';
 var x=questCardRun(kind), due=questWaiting();
 if(due&&due.def.kind===kind)return questOfferHTML(due.def,kind,'Do you wish to take it?');
 if(kind==='side'&&QST.found&&(!x||x.s.status==='completed'))return questOfferHTML(QST.found.def,'side','');
 if(x&&!(x.s.status==='completed'&&QST.again&&kind==='main'))return questRunHTML(x,kind);
 if(kind==='main'&&questSavedRuns().some(function(s){return s.d.kind==='main';}))return questHead(kind)+'<p class="qst-p" data-say="empty">Your quest is saved below.</p>';
 var L=kind==='main'?questList('main'):[], d=L[QST.sel]||L[0];
 return d&&(QST.again||!questRuns(CURP).some(function(r){var q=questRunDef(r); return q&&q.kind==='main';}))?questOfferHTML(d,'main',''):questNoneHTML(kind);}
function questHTML(){
 questCss(); questMine();
 return '<section class="qst" aria-label="Quests"><article class="qst-c" data-qcard="main">'+questCardHTML('main')+'</article>'
  +'<article class="qst-c" data-qcard="side">'+questCardHTML('side')+'</article>'+questSavedHTML()+'</section>';}
/* the way in, on the figure's stage, with a ring while an offer waits */
function questDoorHTML(){
 questCss(); questMine();
 var w=!!questWaiting();
 return '<button type="button" class="qst-door'+(w?' qst-wait':'')+'" data-qact="open"'+questTip('Quest',w?'A quest is waiting for your answer.':unpackOf('quest'))
  +' aria-label="'+(w?'Quest. A quest is waiting.':'Quest')+'">'+avSvg(QST_IC.quest)+'Quest</button>';}

/* ---------------- the twelve ----------------
   All twelve are present and none carries a meter. The two their own answers
   put first stand first and wear a closed ring; a tie or no answers names
   nobody (primaryTwo, engine/quest.js). */
/* ASKED HERE TOO, 25 December. The page told a person who had never seen the
   quiz to go to the website for their two. The twelve statements are asked one
   at a time in the same place the answer will stand, nought to ten between
   Never and Always as the quiz asks them. Nothing is written until the last
   one, and Next waits for the answer to be moved, so a bar left where it
   started is never taken as an answer. */
function questAskOn(){return avOwn()&&questCalm()&&!primaryTwo(CURP).from&&archSeedEmpty(CURP);}
function questAskHTML(){
 var i=QST.ask.length, d=QST.val;
 return '<div class="qst-as"><p class="qst-n" style="margin:0">'+(i+1)+' of '+ARCH_ASK.length+'</p><p id="qst-asq" aria-live="polite">'+esc(ARCH_ASK[i])+'</p>'
  +'<div><input type="range" id="qst-asr" min="0" max="10" step="1" value="'+(d===null?5:d)+'" aria-labelledby="qst-asq" aria-valuetext="'+(d===null?'Not answered':String(d))+'">'
  +'<div class="qst-e"><span>Never</span><span>Sometimes</span><span>Always</span></div></div>'
  +'<div class="qst-b"><button type="button" class="btn" data-qask="'+(i?'back':'stop')+'">'+(i?'Back':'Not now')+'</button>'
  +'<button type="button" class="btn pri" data-qask="next"'+(d===null?' disabled':'')+'>'+(i<ARCH_ASK.length-1?'Next':'Finish')+'</button></div></div>';}
function questAskGo(k){
 if(k==='start'){QST.ask=[]; QST.val=null;}
 else if(k==='stop')QST.ask=null;
 else if(k==='back')QST.val=QST.ask.pop();
 else if(QST.val===null)return;
 else{QST.ask.push(QST.val); QST.val=null; if(QST.ask.length===ARCH_ASK.length&&!questAskKeep()){QST.val=QST.ask.pop();}}
 questRail();
 var f=document.querySelector(QST.ask?'#qst-asr':'#qstrail button'); if(f)f.focus({preventScroll:true});}
/* the one write, through the quiz's own writer. A save that fails puts the
   record back as it was, and the twelfth question is still up to press again. */
function questAskKeep(){
 var p=CURP, was={s:p.archSeed, a:(p.soul.arcs||[]).slice(), n:p.soul.arcNm}, ok=false;
 if(!archSeedApply(p,QST.ask.map(function(v){return v/10;}))){status('Nothing changed. The two you picked by hand stay.','fail'); QST.ask=null; return true;}
 S.arcs=p.soul.arcs.slice();
 try{ok=pSave()!==false;}catch(e){}
 if(!ok){p.archSeed=was.s; p.soul.arcs=was.a; S.arcs=was.a.slice(); if(was.n===undefined)delete p.soul.arcNm; else p.soul.arcNm=was.n;
  status('That did not save. Nothing changed.','fail'); return false;}
 S.archSelf=archSelfLoad(p,p.id||null); QST.ask=null; status('Saved.'); return true;}
function questArchHTML(){
 if(QST.ask&&questAskOn())return questAskHTML();
 QST.ask=null;
 var own=avOwn(), two=own?primaryTwo(CURP):{from:null,two:[],tied:[]}, first=two.two.map(function(x){return x.nm;});
 var rows=first.concat(ARCH.map(function(a){return a.nm;}).filter(function(n){return first.indexOf(n)<0;}));
 var say=!own?'A worked example has no answers of its own.':!two.from?'Not read yet.'
  :two.tied.length&&!first.length?'Nothing stands out yet. Your top answers are level.':'';
 return (say?'<p class="qst-p" data-say="empty">'+say+'</p>':'')+(questAskOn()?'<button type="button" class="btn pri" data-qask="start">Answer twelve questions</button>':'')+rows.map(function(nm){
  var t=two.two.filter(function(x){return x.nm===nm;})[0], A=avArchByName(nm), on=QST.open===nm;
  return '<div class="qst-ag"><button type="button" class="qst-ar'+(t?' qst-two':'')+'" data-qarch="'+esc(nm)+'" aria-expanded="'+on+'"'
   +questTip(nm,(t?questTwoSay(t)+' ':'')+unpackOf(nm,'archetype'))+'><i>'+(A?avArchIc(A):'')+'</i><span>'+esc(nm)+'</span><em>'+(t?'Primary':'')+'</em>'+avSvg(AV_CHEV)+'</button>'
   +(on?questArchBody(nm,t):'')+'</div>';}).join('');}
function questTwoSay(t){
 var at=primaryTwo(CURP).two.map(function(x){return x.nm;}).indexOf(t.nm)?'second.':'first.';
 return (t.from==='quiz'?'Your own answers put it ':'Your own rating put it ')+at;}
function questArchBody(nm,t){
 var h=[], K=archKit(nm), H=avOwn()?archetypeHeldBy(CURP,nm,questRdNow()).held:[];
 if(t)h.push('<p>'+esc(questTwoSay(t))+'</p>');
 if(H.length)h.push('<p><b>Held back by</b>'+esc(H.map(function(x){return x.nm;}).join(', '))+'</p>');
 var A=ARCH.filter(function(x){return x.nm===nm;})[0]; if(A&&A.d)h.push('<p>The '+esc(nm)+' '+esc(A.d.charAt(0).toLowerCase()+A.d.slice(1))+'</p>');
 if(K)[['purpose','Purpose'],['gift','Gift'],['shadow','Shadow'],['belief','Belief'],['truth','Truth'],['practice','Practice'],['challenge','Challenge']].forEach(function(f){
  if(K[f[0]])h.push('<p><b>'+f[1]+'</b>'+esc(K[f[0]])+'</p>');});
 return '<div class="qst-ab" data-say="reading">'+(h.join('')||'<p>Nothing here yet.</p>')+'</div>';}
/* the rail's own block, there only while the quest view is (avRailMode) */
function questRail(){
 var el=document.getElementById('avrail'); if(!el)return;
 var old=document.getElementById('qstrail');
 if(el.getAttribute('data-avmode')!=='quest'){if(old)old.parentNode.removeChild(old); return;}
 questCss(); questMine();
 if(!old){old=document.createElement('div'); old.className='qst-rail'; old.id='qstrail'; el.appendChild(old);
  old.addEventListener('input',function(e){
   if(e.target.id!=='qst-asr')return;
   QST.val=+e.target.value; e.target.setAttribute('aria-valuetext',String(QST.val)); old.querySelector('[data-qask="next"]').disabled=false;});
  old.addEventListener('click',function(e){
   var k=e.target.closest&&e.target.closest('[data-qask]'); if(k){questAskGo(k.dataset.qask); return;}
   var b=e.target.closest&&e.target.closest('[data-qarch]'); if(!b)return;
   var nm=b.dataset.qarch; QST.open=QST.open===nm?null:nm; questRail();
   var f=old.querySelector('[data-qarch="'+nm+'"]'); if(f)f.focus();});}
 old.innerHTML=questArchHTML();}

/* ---------------- the one writer ----------------
   Every press lands here. Nothing says it is saved before the save has
   landed, and one that did not leaves the record as it was (questKeep). */
function questSave(make,said,yes){
 if(!avOwn()){status('A worked example. Nothing here is saved.','fail'); return false;}
 var r=make(CURP), k=questKeep(CURP,r);
 if(k.saved){if(said)status(said); if(yes&&typeof sfxYes==='function')sfxYes(yes[0],yes[1]); return true;}
 if(k.same)return true;
 status(r.ok?'That did not save. Nothing changed.':'Nothing changed. '+String(k.err).charAt(0).toUpperCase()+String(k.err).slice(1)+'.','fail'); return false;}
var QST_ME={by:'person'};
var QST_DO={
 open:function(){avSub('quest'); return null;},
 again:function(){QST.again=true;},
 why:function(id){QST.why=QST.why===id?null:id;},
 release:function(run){questRelease(run); return null;},
 qgo:function(id){questPickGo(id); return null;},
 find:function(){
  var m=questPickMine(CURP,Date.now()), x=questPick(CURP,{resting:m.started.concat(m.gone), sabOnly:true});
  if(!x.ok||!x.nm){status('Nothing to pick yet. A story or a release gives it something to read.'); return null;}
  QST.found={def:questPickDef(CURP,x.nm)};},
 take:function(run,q){
  /* a saboteur's quest is made for the person and is in no table, so the offer carries it */
  var due=questWaiting(), f=QST.found&&QST.found.def.id===q?QST.found.def:null, d=due&&due.def.id===q?due.def:f||questDef(q), side=d.kind==='side';
  if(questSave(function(p){return questTake(p,d.from==='generated'?d:q,QST.lv[q]||d.levels[0].n,side?{by:'person',from:'rule',after:due&&due.after}:QST_ME);},'It is on. Day 1 is today.')){QST.again=false; QST.found=null;}},
 turn:function(run,q){
  var due=questWaiting(), f=QST.found&&QST.found.def.id===q?QST.found.def:null, d=due&&due.def.id===q?due.def:f||questDef(q), side=d.kind==='side';
  if(questSave(function(p){return questTurnDown(p,d.from==='generated'?d:q,side?{by:'person',from:'rule',after:due&&due.after}:QST_ME);},'Turned down. It costs you nothing.')){QST.again=false; QST.found=null;}},
 did:function(id,step){questSave(function(p){return questPress(p,id,step,QST_ME);},'Done for today.',['ritual','q:'+id+':'+step]);},
 pause:function(id){questSave(function(p){return questPause(p,id,QST_ME);},'Paused. The days you kept stay.');},
 resume:function(id){questSave(function(p){return questResume(p,id,QST_ME);},'It is on again.');},
 stop:function(id){questSave(function(p){return questCancel(p,id,QST_ME);},'Stopped. The days you kept stay on your record.');},
 finish:function(id){questSave(function(p){return questComplete(p,id,QST_ME);},'Finished.',['challenge','q:'+id]);},
 plan:function(id,yes){questSave(function(p){return questAnswer(p,id,yes==='1',QST_ME);},yes==='1'?'Changed.':'Left as it was.');},
 landed:function(id,yes){var on=yes==='1';
  if(!questSave(function(p){return confirmEmbodiment(p,id,on,QST_ME);},on?'It landed.':''))return;
  if(!on)status('Not yet.');
  else if(typeof sfxYes==='function')sfxYes('ritual','landed:'+id);},
 notme:function(id,code){questSave(function(p){return questCorrect(p,id,code,QST_ME);},'Taken off this quest.');},
 saved:function(id){QST.saved=QST.saved===id?null:id;},
 /* a threads quest: the piece's words go into Quick release, and a finished
    release of them trims that piece (questNamed) */
 tqgo:function(run,phrase){
  if(typeof pagePopQuiet==='function')pagePopQuiet(); qpgDraft(phrase); setTab(TAB.QUICK); render(); return null;},
 tqedit:function(id,at){QST.edit={run:id,at:+at}; setTimeout(function(){var i=document.getElementById('qtq-in'); if(i)i.focus();},0);},
 tqsave:function(id,at){
  var i=document.getElementById('qtq-in'), v=i?i.value.trim():''; if(!v){QST.edit=null; return;}
  var row=threadQuestCard(CURP,questRun(CURP,id)).rows.filter(function(r){return r.at===+at;})[0];
  if(!questSave(function(p){return threadQuestReword(p,id,+at,v);},'Changed.'))return;
  QST.edit=null;
  /* and on the thread itself, where the ledger can hold it */
  if(row&&typeof thrReframe==='function')thrReframe(CURP.id,{id:row.tid},row.i,v,'yes',true);},
 sstart:function(id){
  if(questPickIs(questRunDef(questRun(CURP,id)))){questPickGo(id); return;}
  questSave(function(p){return questStart(p,id,QST_ME);},'It is on. Day 1 is today.');},
 sritual:function(id){
  var d=questRunDef(questRun(CURP,id)), q=questRitualQ({def:d, pick:questPickIs(d)?questPickRead(CURP,questPickNm(d)):null, red:questLawIs(d)?questLawNm(d):null});
  if(q)ritStartPlan(q,'Added to your ritual, each day for a week.'); else status('Your ritual did not change.','fail');},
 sdelete:function(id){questSave(function(p){return questCancel(p,id,{by:'person', gone:true});},'Deleted.');}};
function questSetLv(id,n){
 return questSave(function(p){return questSetLevel(p,id,n,QST_ME);},'Level '+n+'.');}
function questPaint(){
 /* the card in the right panel is this same offer, so it is asked again too */
 if(typeof rvSoon==='function')rvSoon();
 if(S.tab===TAB.INTAKE&&(AV.sub==='quest'||avHome()))renderAvatar('centre');}
/* the presses, one listener on the page's own host */
function questBind(host){
 if(host._qst)return; host._qst=1;
 host.addEventListener('keydown',function(e){
  if(e.target.id!=='qtq-in')return;
  var b=e.target.parentNode.querySelector('[data-qact=tqsave]');
  if(e.key==='Enter'){e.preventDefault(); b.click();}
  else if(e.key==='Escape'){QST.edit=null; questPaint();}});
 host.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-qact],[data-qlv],[data-qsel]'); if(!b)return;
  var d=b.dataset, at, card=b.closest('[data-qcard]'), kind=card?card.dataset.qcard:'main';
  if(d.qsel!==undefined){QST.sel=+d.qsel; at='[data-qsel="'+d.qsel+'"]';}
  else if(d.qlv){
   at='[data-qlv="'+d.qlv+'"]';
   if(d.qrun)questSetLv(d.qrun,+d.qlv);
   else{var x=kind==='side'?(questWaiting()||{}).def:questList('main')[QST.sel]||questList('main')[0]; if(x)QST.lv[x.id]=+d.qlv;}}
  else{at='[data-qact="'+d.qact+'"]'+(d.qarg?'[data-qarg="'+d.qarg+'"]':''); if(QST_DO[d.qact](d.qrun,d.qarg)===null)return;}
  questPaint();
  var c=document.querySelector('[data-qcard="'+kind+'"]'), f=c&&(c.querySelector(at)||c.querySelector('button')); if(f)f.focus({preventScroll:true});});}

/* ---------------- a day, kept by what they did ----------------
   A release, a ritual or a challenge finished anywhere in the app is named by
   the quest that is under way. Called by each of those writers after its own
   save has landed, so a quest never points at something that did not happen.
   The record it names is the only one there is: nothing is counted twice and
   no point is paid here. */
function questNamed(kind,id){
 if(!avOwn()||id===undefined||id===null)return;
 /* a release of a thread piece's own words trims that piece. Quick release
    still holds the words that were run when it calls this */
 if(kind==='release'&&typeof qpgDraft==='function'&&threadQuestReleased(CURP,qpgDraft()).failed)
  status('That release is on your record. The thread did not save.','fail');
 ['main','side'].forEach(function(k){
  var run=questActive(CURP,k)[0]; if(!run)return;
  var r=questDid(CURP,run.id,{kind:kind,id:id},{by:'rule'});
  if(r.ok&&!questKeep(CURP,r).ok)status('That is on your record. Your quest did not take the day.','fail');});
 if(questWaiting())questPaint();
 /* and the ritual's own row, which read "On, Run now" after the release that closed it, until the page was left */
 if(typeof ritTab==='function'&&ritTab())ritRender();}

/* ---------------- "I see something here" ----------------
   One pick, one question, and nothing saved until it is answered
   (engine/questpick.js). The yes card is not drawn: no text on the CQ screen. */
function questPickAsk(){
 var mine=CURP?questPickMine(CURP):{started:[],resting:[]};
 var x=questPick(CURP,mine), say=questPickSay(x);
 if(x.ok&&x.nm&&questCalm())HUB.armed={at:Date.now(), kind:'qpick', pid:CURP.id, nm:x.nm, nocard:true,
  ids:x.bite?x.bite.ids.slice():[], w0:x.w};
 return say;}
function questPickHeard(v){
 var t=hubNorm(v)||'';
 if(/^(?:(?:yes|yeah|sure|ok|okay) )?(?:later|not now|not yet|save it|save it for later|for later)$/.test(t))return 'later';
 if(/^(?:(?:yes|yeah|sure|ok|okay) )?(?:now|right now|do it now|lets do it|let's do it)(?: please)?$/.test(t)||HUB_YES.test(t))return 'now';
 return HUB_NO.test(t)?'no':null;}
/* save the quest if it is not on the record, and say which it was */
function questPickKeep(a,start){
 var run=questPickOpen(CURP,a.nm);
 if(run){
  var st=questState(run).status;
  if(!start||st==='active')return {ok:true, had:true, waits:false};
  var r=st==='paused'?questResume(CURP,run.id,QST_ME):questStart(CURP,run.id,QST_ME);
  return r.ok?{ok:questKeep(CURP,r).ok, had:true}:{ok:true, had:true, waits:true};}
 var y=questPickYes(CURP,a.nm,{start:start, w0:a.w0}), k=questKeep(CURP,y);
 if(k.ok)questPaint();
 return {ok:k.ok, waits:y.waits};}
function questPickNow(a){
 if(!CURP||CURP.id!==a.pid)return 'Nothing changed.';
 /* with nothing left to run, a plain yes can only be a yes to later */
 if(!a.ids.length)return questPickLater(a);
 var k=questPickKeep(a,true); if(!k.ok)return 'That didn\'t save. Nothing changed.';
 relOpen(a.ids);
 return k.waits?'You have a side quest on, so this one is saved for later. Here is the release.':'Here it is. Press Begin when you\'re ready.';}
function questPickLater(a){
 if(!CURP||CURP.id!==a.pid)return 'Nothing changed.';
 var k=questPickKeep(a,false); if(!k.ok)return 'That didn\'t save. Nothing changed.';
 return k.had?'It\'s already in your rituals.':'Saved in your rituals. Run it when you\'re ready.';}
/* A NO RESTS IT A WEEK, and nothing more is said about it. One already taken
   on stays where it is: they only said not now. */
function questPickNo(a){
 if(!CURP||CURP.id!==a.pid||questPickOpen(CURP,a.nm))return 'Okay.';
 var k=questKeep(CURP,questTurnDown(CURP,questPickDef(CURP,a.nm),{from:'cq', by:'person'}));
 return k.ok?'Okay.':'That didn\'t save. Nothing changed.';}
/* THE THREE ANSWERS TO A SABOTEUR'S QUEST, for the card and for SeaQ's ring:
   now takes it and opens the release on its own places, later saves it to
   the rituals, no rests it. The writers are the spoken pick's own. */
function questSabAnswer(due,how){
 var x=due.pick, a={pid:CURP.id, nm:x.nm, w0:x.w, ids:x.bite?x.bite.ids.slice():[]};
 var said=how==='now'?questPickNow(a):how==='later'?questPickLater(a):questPickNo(a);
 questPaint(); return said;}
/* ---------------- a red light, and the four answers ---------------- */
/* the lights SeaQ's circle draws red (engine/redlight.js): their own record
   only, and nothing at all while the door to help is open */
function lightsShown(){
 try{return typeof CURP!=='undefined'&&CURP&&avOwn()&&questCalm()?lightsRed(CURP):[];}catch(e){return [];}}
/* what a quest puts in the ritual queue: the practice the seat calls for, the
   law's own seat or the place a saboteur's release goes to. A ritual holds
   library practices, so the quest's own sentence is not one of them */
function questRitualQ(due){
 var r=compute(), seat='', rel=null;
 if(due.red){var law=SI.filter(function(l){return l.nm===due.red;})[0]; seat=law?law.b:'';}
 else if(due.pick&&due.pick.bite){var n=BY[due.pick.bite.ids[0]]; if(n){seat=n.b; rel=n.i;}}
 var c=ritFor(seat?{darkB:seat, DQ:r.DQ}:r); if(!c.called)return null;
 return {steps:[c.called.k], band:seat||(r.unread?'':c.band), track:c.called.track, days:7, rel:rel, join:true};}
/* START, SAVE, ADD TO RITUAL, DELETE, for a quest nobody has answered yet: one
   writer for the panel, SeaQ's ring and the card. Nothing is said to be done
   until its save has landed */
function questRight(due,how){
 var no={ok:false, said:'That did not save. Nothing changed.'};
 if(!avOwn())return {ok:false, said:'A worked example. Nothing here is saved.'};
 var d=due.def, x=due.pick, q=d.from==='generated'?d:d.id;
 var o={from:x?'cq':'rule', by:'person', after:due.after};
 if(how==='delete'){
  if(!questKeep(CURP,questTurnDown(CURP,q,Object.assign({gone:true},o))).ok)return no;
  questPaint(); return {ok:true, said:'Deleted.'};}
 if(how==='ritual'){
  var plan=questRitualQ(due);
  if(!plan||!ritStartPlan(plan,'Added to your ritual.'))return {ok:false, said:'That did not save. Your ritual did not change.'};}
 var y=questTake(CURP,q,QST.lv[d.id]||d.levels[0].n,Object.assign({start:how==='take', w0:x?x.w:undefined},o));
 if(typeof mtQuestHow==='function')mtQuestHow(how);
 var kept=questKeep(CURP,y).ok;
 if(typeof mtQuestHow==='function')mtQuestHow(null);
 if(!kept)return how==='ritual'?{ok:false, said:'It is in your ritual. The quest did not save.'}:no;
 questPaint();
 if(how==='ritual')return {ok:true, said:'Added to your ritual, each day for a week.'};
 if(how==='save')return {ok:true, said:'Saved. It is on your quest page.'};
 if(x&&x.bite){relOpen(x.bite.ids); return {ok:true, said:'Here it is. Press Begin when you\'re ready.', opened:true};}
 return {ok:true, said:'It is on. Day 1 is today.'};}
/* RUN NOW, from the quests page or the ritual: the places are read fresh */
/* A QUEST'S RELEASE OPENS ON ITS OWN PATTERN, 26 December. It landed on an
   empty Quick release asking what was troubling them, with the quest gone
   from view. A picked quest has its own writer; a written one opens on its
   first pattern that is forming. Nothing forming, the empty one as before.
   Either way nothing starts before Begin */
function questRelease(id){
 var run=questRun(CURP,id), d=questRunDef(run);
 if(d&&questPickIs(d)){questPickGo(id); return;}
 var t=run&&questRead(CURP,run), ids=null;
 ((t&&t.pats)||[]).some(function(q){
  if(q.kind==='address'){ids=[+String(q.id).replace(/\D/g,'')]; return !!BY[ids[0]]||(ids=null);}
  var x=q.kind==='saboteur'&&questPickRead(CURP,q.nm);
  if(x&&x.bite&&x.bite.ids.length){ids=x.bite.ids.slice(); return true;}
  return false;});
 if(ids)relOpen(ids); else{if(typeof pagePopQuiet==='function')pagePopQuiet(); setTab(TAB.QUICK);}}
function questPickGo(id){
 var run=questRun(CURP,id), d=questRunDef(run); if(!questPickIs(d))return;
 var nm=questPickNm(d), x=questPickRead(CURP,nm);
 if(!x){status('Your '+nm+' is not forming now. There is nothing to run.'); return;}
 if(!x.bite){status('You have no patterns left this week.','fail'); return;}
 if(!questPickKeep({pid:CURP.id, nm:nm, w0:x.w},true).ok){status('That did not save. Nothing changed.','fail'); return;}
 relOpen(x.bite.ids);}
/* how far along, for a card or a row: a percent only where one is true */
function questPickFar(run){
 var d=questRunDef(run); if(!questPickIs(d))return '';
 if(questPickClosed(CURP,run))return 'Closed';
 var x=questPickRead(CURP,questPickNm(d));
 return x&&x.pct!==null?x.pct+'% done':'';}

/* ---------------- CQ's half ----------------
   The words are in engine/hubintent.js. A read says what questToday holds and
   no more. A job names what it would do and asks, and only the yes writes.
   CQ never moves a level by itself: the number is the person's own words. */
function questArm(kind,line,o){
 HUB.armed=Object.assign({at:Date.now(),kind:kind,pid:CURP.id},o||{}); return {say:line,kind:'card'};}
/* the quest a question named is still under way, and the door to help is shut */
function questStaged(a){return questCalm()&&['active','paused'].indexOf(questState(questRun(CURP,a.run)).status)>=0;}
function questHubJob(name,ask,make,said,from){
 return {preview:function(arg){
   if(!avOwn())return 'This is a worked example. It has no quest.';
   var x=questCardRun('main'); if(!x||from.indexOf(x.s.status)<0)return x&&x.s.status==='paused'&&name==='questpause'?'Your quest is paused already.':x&&x.s.status==='active'&&name==='questresume'?'Your quest is on already.':'You have no quest on.';
   var d=questRunDef(x.r), n=+arg||0;
   if(name==='questlevel'){
    if(!d.levels.some(function(l){return l.n===n;}))return 'Which level feels right, '+d.levels.map(function(l){return l.n;}).join(', ').replace(/, (\d+)$/,' or $1')+'?';
    if(x.s.level===n)return 'It is at level '+n+' already.';}
   return questArm(name,ask(d,n),{run:x.r.id,n:n});},
  run:function(a){
   HUB.did=false;
   if(!CURP||CURP.id!==a.pid)return 'Nothing changed.';
   var k=questKeep(CURP,make(CURP,a)); if(!k.ok)return 'That didn\'t save. Nothing changed.';
   HUB.did=true; questPaint(); return said(a);},
  staged:questStaged, no:'Okay. Nothing changed.'};}
cqPlug({id:'quest',
 brief:function(){return avOwn()?questBrief(CURP):null;},
 read:{
  workon:questPickAsk,
  quest:function(){
   if(!avOwn())return 'This is a worked example. It has no quest.';
   var t=questToday(CURP), x=questCardRun('main');
   if(!t)return x&&x.s.status==='paused'?'Your quest is paused.':'You have no quest on. You can choose one on your Avatar page.';
   var left=t.practices.filter(function(s){return !s.done;});
   return {say:'It is '+t.title+'. Day '+t.n+' of '+t.m+'. '+(left.length?'Today: '+(left[0].k==='release'&&threadQuestIs(questRunDef(x.r))?'let go of '+left[0].say:left[0].say):'Today is done.'), facts:questBrief(CURP)};},
  questwhy:function(){
   var x=avOwn()&&questCardRun('main'); if(!x)return 'You\u2019re not on a quest right now.';
   var w=questWhy(CURP,x.r.id,questRdNow())[0];
   return w?w.nm+'. '+questReason(w):'Nothing on your record points to it yet.';},
  questshow:function(){
   if(typeof pagePopQuiet==='function')pagePopQuiet(); setTab(TAB.INTAKE); if(AV.sub!=='quest')avSub('quest');
   return questWaiting()?'Here it is. Do you wish to take it?':'Here is your quest page.';}},
 job:{
  qpick:{run:questPickNow, staged:function(){return questCalm();}, no:questPickNo},
  questpause:questHubJob('questpause',function(){return 'Pause your quest?';},function(p,a){return questPause(p,a.run,QST_ME);},function(){return 'Paused. The days you kept stay.';},['active']),
  questresume:questHubJob('questresume',function(){return 'Start your quest again?';},function(p,a){return questResume(p,a.run,QST_ME);},function(){return 'It is on again.';},['paused']),
  /* a practice they ask CQ to add: CQ proposes, their yes answers it, and it is one save */
  questadd:{preview:function(arg){
    if(!avOwn())return 'This is a worked example. It has no quest.';
    var t=questToday(CURP), say=String(arg||'').trim().slice(0,120); if(!t)return 'You\u2019re not on a quest right now.';
    if(!say)return 'Add what?';
    return questArm('questadd','Add \u201c'+say+'\u201d to your quest?',{run:t.run,say:say.charAt(0).toUpperCase()+say.slice(1)+'.'});},
   run:function(a){
    HUB.did=false;
    var t=CURP&&CURP.id===a.pid?questToday(CURP):null; if(!t||t.run!==a.run)return 'Nothing changed.';
    var L=t.practices.map(function(x){var o={k:x.k,say:x.say}; if(x.practice)o.practice=x.practice; return o;}).concat([{k:'practice',say:a.say}]);
    var r=questAgree(CURP,a.run,{practices:L},QST_ME), k=questKeep(CURP,r);
    if(!k.ok)return r.ok?'That didn\'t save. Nothing changed.':'Your quest can not take that. Nothing changed.';
    HUB.did=true; questPaint(); return 'It is in your quest.';},
   staged:questStaged, no:'Okay. Nothing changed.'},
  queststop:questHubJob('queststop',function(){return 'Stop your quest?';},function(p,a){return questCancel(p,a.run,QST_ME);},function(){return 'Stopped. The days you kept stay on your record.';},['active','paused']),
  questlevel:questHubJob('questlevel',function(d,n){return 'Set your quest to level '+n+'?';},function(p,a){return questSetLevel(p,a.run,a.n,QST_ME);},function(a){return 'It is at level '+a.n+'.';},['active','paused'])}});
