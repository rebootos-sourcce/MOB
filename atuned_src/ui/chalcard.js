/* ============================================================
   THE CHALLENGE, WHERE A PERSON ALREADY IS. 1 January 2027, owner ruling:
   a person who never opens the Compass still meets the challenge they took,
   on the Story page, with the day's one press. And on the press that takes
   one: "it needs to be something like accept challenge. Once you accept,
   and underneath it, it's the rituals and the releases ... you get to
   schedule the date and time. Or queue it."

   NOTHING HERE IS A NEW WRITER AND NOTHING IS A NEW SAVED SHAPE. Accepting
   is chalEnrolSave. A day and time is ritSchedSet, the challenge's row on
   the week. Its ritual is a plan through ritStartPlan or ritPlanOnce, with
   the held place on it as rel, which is what ties a release to a ritual
   already. The day's press is ritChalMark. QUEUED is an accepted challenge
   with no row on the week: the record holds no queue and no order.
   ============================================================ */
function chalKeyOf(id){return String(id).replace(/^ch:st:/,'');}
/* the law names a door counts for. Two laws can share one door, and then one
   record and one press count for both, which every surface says */
function chalNamesOf(id){return compassLawsOf(chalKeyOf(id));}
function chalNameOf(id){var n=chalNamesOf(id); return n.length?n.join(' and '):climbNameOf(chalKeyOf(id));}
function chalSwingAt(id){for(var i=0;i<SWINGS.length;i++)if(swingDoor(SWINGS[i])===id)return i; return -1;}
function chalAskOf(id){
 var i=chalSwingAt(id); if(i>=0)return SWINGS[i].ask;
 var R=recipeOf(chalKeyOf(id)); return (R&&R.line)||'';}
function chalSeatOf(id){var n=chalNamesOf(id)[0]; for(var j=0;j<SI.length;j++)if(SI[j].nm===n)return SI[j].b; return '';}
/* the places this challenge answers */
function chalPlacesOf(id){
 var i=chalSwingAt(id); if(i>=0)return SWINGS[i].c;
 var p=null; try{p=compassPoleOf(chalKeyOf(id));}catch(e){}
 return p&&p.dn?csTies(p.dn):[];}
/* THE ADDRESS A HELD PLACE RELEASES FROM: the heaviest address carrying
   charge on the place's own fetters (INFERNO_FET), over the places the
   person still holds and their plan may see (csHeld). Null when none. */
function chalHeldNode(places){
 var held=csHeld(), best=null, bw=0;
 places.forEach(function(L){
  if(held[L]===undefined||!INFERNO_FET[L-1])return;
  var cfs=INFERNO_FET[L-1].parts.map(function(x){return String(x[0]).toLowerCase();});
  NODES.forEach(function(n){
   if(cfs.indexOf(String(n.cf).toLowerCase())<0)return;
   var w=(S.charge[n.cf]||0)+(S.addr[n.i]||0);
   if(isFinite(w)&&w>bw){bw=w; best=n.i;}});});
 return best;}
/* where one accepted challenge stands today. Null when it is not accepted */
function chalStateOf(id){
 var e=achEnrolOf(CURP,id); if(!e||(e.st!=='on'&&e.st!=='paused'))return null;
 var today=ritToday0(), row=chalRows(CURP).filter(function(x){return x.id===id;})[0];
 var done=!!(row&&row.did.indexOf(today)>=0), sc=ritSchedOf(id), due=!!(sc&&ritSchedCovers(sc,today)), next=null;
 if(sc)for(var d=today+1;d<=today+7;d++)if(ritSchedCovers(sc,d)){next=d; break;}
 return {st:e.st, done:done, due:due, sched:sc, next:next, queued:!due&&!done&&next===null,
  kept:row?row.did.length:0};}
/* every accepted challenge on the record, the ones due today first */
function chalAccepted(){
 var L=(CURP&&CURP.achieve&&CURP.achieve.enrol)||[];
 return L.filter(function(x){return x&&/^ch:st:/.test(x.id)&&(x.st==='on'||x.st==='paused');})
  .map(function(x){return x.id;})
  .sort(function(a,b){var A=chalStateOf(a), B=chalStateOf(b); return (B.due-B.done)-(A.due-A.done);});}
function chalNextSay(d){return RIT_WDN[ritWd(d)]+' '+ritDateOf(d).getDate();}
/* the one press, and the one line a person reads beside it. attr names the
   host's own press: data-cta here, and the Compass wires its own */
function chalTodayHtml(id,cls){
 var s=chalStateOf(id); if(!s)return '';
 var b=function(act,lab,k){return '<button type="button" class="'+cls+(k?' '+k:'')+'" data-cta="'+act+'" data-id="'+esc(id)+'">'+lab+'</button>';};
 if(s.st==='paused')return b('resume','Resume');
 if(s.due||s.done)return '<button type="button" class="'+cls+(s.done?' done':'')+'" data-cta="did" data-id="'+esc(id)+'" aria-pressed="'+s.done+'">'
  +'<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/>'
  +(s.done?'<path d="M7.5 12.4l3 3 6-6.4"/>':'')+'</svg>Done today</button>';
 return '<span class="ctc-st" data-say="value">'+(s.queued?'Queued':'Next '+chalNextSay(s.next))+'</span>'
  +b('pick',s.queued?'Pick a day':'Change days','sec');}
/* the names a door counts for, each its own mark, and said when there are two */
function chalNamesHtml(id){
 var n=chalNamesOf(id); if(!n.length)n=[chalNameOf(id)];
 var col=seatCol(chalSeatOf(id));
 return '<div class="ctc-nms">'+n.map(function(x){return '<span class="ctc-nm" style="--c:'+col+'">'+unp(x)+'</span>';}).join('')+'</div>'
  +(n.length>1?'<div class="ctc-both">One press counts for both</div>':'');}
/* the Compass panels' own copy of the press and of Pick a day */
function chalPanelWire(host,again){
 [].forEach.call(host.querySelectorAll('[data-cta]'),function(b){b.onclick=function(){
  var a=b.getAttribute('data-cta'), id=b.getAttribute('data-id');
  if(a==='pick'){chalPickOpen(id); return;}
  if(a==='did'&&ritChalMark(chalKeyOf(id)))again();
  if(a==='resume'&&chalEnrolSave(id,'resume'))again();};});}
/* ---------------- accept ---------------- */
function chalAccept(id){
 if(!ritOwn()){status(ritWhose()+' is a worked example, so nothing was saved to it.','fail'); return false;}
 if(chalMarkRefusal(CURP,id,{cq:achCqNow()})==='locked'){status(ritChalShut(chalKeyOf(id))+'. Nothing was added.','fail'); return false;}
 var e=achEnrolOf(CURP,id);
 if(!(e&&e.st==='on')&&!chalEnrolSave(id,e&&e.st==='paused'?'resume':'enrol'))return false;
 chalSoon();
 return chalPickOpen(id);}
var CHALP={id:null, W:null};
function chalPickHtml(){
 var id=CHALP.id, col=seatCol(chalSeatOf(id));
 var body='<div class="ctc-sheet">'+chalNamesHtml(id)+'<p class="rv-pp">'+esc(chalAskOf(id))+'</p>'
  +ritRecurHtml(CHALP.W,{a:'data-ct', id:'ct-', col:'var(--c)'})+'</div>';
 var acts='<button type="button" class="btn pri" data-ct="add">Add to my week</button>'
  +'<button type="button" class="btn" data-ct="queue">Queue</button>';
 return '<div class="rv-sh rv-pop" style="--c:'+col+'"><div class="rv-shh"><span class="rv-sht"><span class="sh-h plain">Challenge accepted</span></span></div>'
  +body+'<div class="sh-act rv-sha">'+acts+'</div></div>';}
/* the app's own When band (ui/ritbank.js) in the app's own sheet */
function chalPickOpen(id){
 var sc=ritSchedOf(id);
 CHALP.id=id; CHALP.W=ritWhen0(sc?{on:sc.on, at:sc.at, days:sc.days}:{days:0});
 ritCalCss(); ritBankCss(); chalCss(); sheetOpen(chalPickHtml()); chalPickWire(); return true;}
function chalPickWire(){
 var c=document.getElementById('sheet-card'); if(!c)return;
 var redraw=function(key){c.innerHTML=chalPickHtml(); chalPickWire();
  var f=key&&c.querySelector(key); if(f)f.focus();};
 var at=document.getElementById('ct-at');
 if(at)at.oninput=at.onchange=function(){CHALP.W.at=at.value.trim();};
 c.onchange=function(ev){var s=ev.target; if(!s||s.tagName!=='SELECT')return;
  var a=s.getAttribute('data-ct'); if(a!=='rc-rep'&&a!=='rc-for')return;
  ritRecurAct(CHALP.W,a,s.value); redraw('[data-ct="'+a+'"]');};
 c.onclick=function(ev){
  var b=ev.target.closest&&ev.target.closest('button[data-ct]'); if(!b||!c.contains(b))return;
  var a=b.getAttribute('data-ct');
  if(a==='queue'){sheetShut(); status('Queued.'); chalSoon(); return;}
  if(a==='add'){if(chalPickSave(CHALP.id,CHALP.W)){sheetShut(); chalSoon();} return;}
  var d=b.getAttribute('data-d'), v=b.getAttribute('data-v');
  if(ritRecurAct(CHALP.W,a,a==='rc-d'?d:v))
   redraw('[data-ct="'+a+'"]'+(d!=null?'[data-d="'+d+'"]':v!=null?'[data-v="'+v+'"]':''));};}
/* ITS RITUAL FIRST AND THE WEEK ROW LAST, so the line a person reads at the
   end is the one about the day they picked. A ritual whose every step waits
   at this charge is not added, and the line says so. */
function chalPickSave(id,W){
 if(!ritAtCheck(W))return false;
 var today=ritToday0(), S=ritWhenSpan(W,today), R=recipeOf(chalKeyOf(id));
 var x=R&&R.rituals&&R.rituals[0], waits=false;
 if(x){
  var st=recipeSteps(x,ritFor(compute()).tier);
  if(!st.steps.length)waits=true;
  else {
   var q={steps:st.steps, band:chalSeatOf(id), at:W.at||null}, rel=chalHeldNode(chalPlacesOf(id));
   if(rel!==null)q.rel=rel;
   var running=ritTcxActive(st.steps,today);
   if(!running){
    if(W.rep===1){if(!ritPlanOnce(q,S.list,'Added.'))return false;}
    else {q.days=S.days; q.on=W.on; q.fromDay=S.from; q.join=true;
     if(!ritStartPlan(q,'Added.'))return false;}}}}
 return ritSchedSet(id,'chal',W,null,'Added to your week'+(waits?'. Its ritual waits until your charge drops':''));}
/* ---------------- the card on the Story page ---------------- */
/* the one offered when nothing is accepted: the person's swing, only when a
   place of it is held, and only when it may be taken today. Nothing starts
   without a yes, and Not now puts it away for the visit */
function chalOffer(){
 if(!ritOwn())return null;
 var held=csHeld(), i=0;
 for(;i<SWINGS.length;i++)if(SWINGS[i].c.some(function(n){return held[n]!==undefined;}))break;
 if(i===SWINGS.length)return null;
 var id=swingDoor(SWINGS[i]);
 if((CONE.notnow||{})[i])return null;
 return chalMarkRefusal(CURP,id,{cq:achCqNow()})==='off'?{id:id, i:i}:null;}
function chalCardHtml(){
 if(!ritOwn())return '';
 var ids=chalAccepted(), h='';
 ids.forEach(function(id){
  h+='<div class="ctc-one" data-chal="'+esc(id)+'">'+chalNamesHtml(id)+'<p class="ctc-ask">'+esc(chalAskOf(id))+'</p>'
   +'<div class="ctc-acts">'+chalTodayHtml(id,'ctc-b')+'</div></div>';});
 if(!ids.length){
  var o=chalOffer(); if(!o)return '';
  h='<div class="ctc-one" data-chal="'+esc(o.id)+'">'+chalNamesHtml(o.id)+'<p class="ctc-ask">'+esc(chalAskOf(o.id))+'</p>'
   +'<div class="ctc-acts"><button type="button" class="ctc-b" data-cta="accept" data-id="'+esc(o.id)+'">Accept challenge</button>'
   +'<button type="button" class="ctc-b sec" data-cta="notnow" data-i="'+o.i+'">Not now</button></div></div>';}
 return '<div class="ctc-hd">'+unp('Challenge')+'</div>'+h;}
/* every press, from the card on the Story page */
function chalAct(b){
 var a=b.getAttribute('data-cta'), id=b.getAttribute('data-id');
 if(a==='notnow'){(CONE.notnow||(CONE.notnow={}))[+b.getAttribute('data-i')]=1;}
 else if(a==='accept'){chalAccept(id); return;}
 else if(a==='pick'){chalPickOpen(id); return;}
 else if(a==='resume'){chalEnrolSave(id,'resume');}
 else if(a==='did'){ritChalMark(chalKeyOf(id));}
 chalPaint();}
function chalSoon(){Promise.resolve().then(chalPaint);}
var CHALC={html:null};
/* THE CARD STANDS ON THE STAGE, NOT IN THE PANEL QUEUE. ui/secret.js opens
   one panel a day; this is not one of them and waits behind nothing but a
   safety line. Repainted only when what it says has changed, so a press keeps
   the keyboard where it was */
function chalPaint(){
 if(typeof document==='undefined'||typeof isBooted!=='function'||!isBooted())return;
 var stage=document.querySelector('.mid>.stage'); if(!stage)return;
 var el=document.getElementById('chalcard');
 var on=S.tab===TABREAL(TAB.STORY)&&!STV.dash&&!document.querySelector('#stsafe,.st-crisis');
 var html=on&&CURP?chalCardHtml():'';
 if(!html){if(el)el.remove(); CHALC.html=null; document.body.classList.remove('has-chal'); return;}
 chalCss();
 if(!el){el=document.createElement('section'); el.id='chalcard'; el.setAttribute('aria-label','Challenge');
  el.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-cta]'); if(b)chalAct(b);});
  CHALC.html=null;}
 if(el.parentNode!==stage)stage.appendChild(el);
 document.body.classList.add('has-chal');
 if(html===CHALC.html)return;
 var f=el.contains(document.activeElement)?document.activeElement.getAttribute('data-cta'):null;
 el.innerHTML=html; CHALC.html=html;
 if(f){var n=el.querySelector('[data-cta="'+f+'"]'); if(n)n.focus();}}
function chalCss(){
 if(document.getElementById('chalcss'))return;
 var s=document.createElement('style'); s.id='chalcss';
 s.textContent=[
  '#chalcard{position:absolute;left:24px;top:104px;width:min(280px,27%);max-height:calc(100% - 200px);overflow-y:auto;z-index:6;box-sizing:border-box;',
  ' background:var(--bg);color:var(--ink);border:1px solid var(--edge);border-radius:18px;padding:18px;display:flex;flex-direction:column;gap:14px;font-size:15px;line-height:1.45}',
  '#chalcard .ctc-hd{font-size:13px;font-weight:600;color:var(--mid)}',
  '#chalcard .ctc-one{display:flex;flex-direction:column;gap:10px}',
  '#chalcard .ctc-one+.ctc-one{border-top:1px solid var(--edge);padding-top:14px}',
  '.ctc-nms{display:flex;flex-wrap:wrap;gap:8px}',
  '.ctc-nm{display:inline-flex;align-items:center;gap:7px;font-weight:650;font-size:16px}',
  '.ctc-nm:before{content:"";width:12px;height:12px;border-radius:50%;border:3px solid var(--c);box-sizing:border-box}',
  '.ctc-both{font-size:12px;color:var(--mid)}',
  '#chalcard .ctc-ask{margin:0}',
  '#chalcard .ctc-acts{display:flex;flex-wrap:wrap;align-items:center;gap:8px}',
  '#chalcard .ctc-st{color:var(--mid);font-size:13px;margin-right:4px}',
  '#chalcard .ctc-b{min-height:44px;padding:0 18px;border-radius:22px;border:1px solid var(--accent);background:var(--accent);color:var(--on-accent);',
  ' font:inherit;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:8px}',
  '#chalcard .ctc-b.sec,#chalcard .ctc-b.done{background:transparent;color:var(--ink);border-color:var(--edge-2)}',
  '@media (max-width:1000px){#chalcard{position:static;width:auto;max-width:420px;max-height:none;margin:16px auto;align-self:center;flex:none}}'
 ].join('\n');
 document.head.appendChild(s);}
if(typeof document!=='undefined')setInterval(chalPaint,600);
