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
/* the seven seats on solid cards, white words on each. The Compass's rail and
   its roads read this one table, so a seat is one colour on both */
var CHAL_SEAT={'Root':'#C8362F','Sacral':'#B4580C','Solar':'#856500','Heart':'#0A7C54','Throat':'#0A739B','3rd Eye':'#4058C4','Crown':'#7C3FBB'};
/* ---------------- levels ---------------- */
function chalKeptLevels(id){return Math.min(chalAt(achRuleOf(CURP,id)).length,chalLevelKept(CURP,id));}
/* the level a person is on: the next one not kept, the top one after that */
function chalNext(id){return Math.min(chalAt(achRuleOf(CURP,id)).length,chalKeptLevels(id)+1);}
/* days kept toward level lv, and the days it takes. Never below nothing */
function chalDaysIn(id,lv){
 var at=chalAt(achRuleOf(CURP,id)), lo=lv>1?at[lv-2]:0, of=at[lv-1]-lo;
 var row=chalRows(CURP).filter(function(x){return x.id===id;})[0], n=row?row.did.length:0;
 return {of:of, n:lv<=chalKeptLevels(id)?of:Math.max(0,Math.min(of,n-lo))};}
/* THE RING IS THE DAYS KEPT FOR ONE LEVEL, owner ruling 1 January 2027: no
   tick anywhere. From the top, clockwise, on a faint full track while it is in
   progress; whole when the level is kept. One function, for the five pictures
   on the Compass and for the stop on its map */
function chalRing(g,x,y,r,w,frac,col,track){
 /* gold when it closes, white while it grows. A gradient at 145 degrees, the
    same in both looks */
 if(frac>=1&&!col){var dx=Math.sin(145*Math.PI/180), dy=-Math.cos(145*Math.PI/180), h=(r+w/2)*(Math.abs(dx)+Math.abs(dy));
  col=g.createLinearGradient(x-dx*h,y-dy*h,x+dx*h,y+dy*h);
  col.addColorStop(0,'#FFF0B8'); col.addColorStop(.5,'#F6C94C'); col.addColorStop(1,'#D99A1C');}
 g.save(); g.lineWidth=w; g.lineCap=frac<1?'round':'butt';
 if(track&&frac<1){g.beginPath(); g.arc(x,y,r,0,Math.PI*2); g.strokeStyle=track; g.stroke();}
 if(frac>0){g.beginPath(); g.arc(x,y,r,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,frac)); g.strokeStyle=col; g.stroke();}
 g.restore();}
var CHALR={};
/* white: the arc in the instant it meets itself, before it warms */
function chalRingImg(d,frac,white){
 var k=d+':'+frac+(white?'w':''); if(CHALR[k])return CHALR[k];
 var c=document.createElement('canvas'), s=3, g=c.getContext('2d');
 c.width=c.height=d*s; g.scale(s,s); chalRing(g,d/2,d/2,d/2-1.5,2.5,frac,frac<1||white?'white':null,'rgba(255,255,255,.38)');
 return (CHALR[k]=c.toDataURL());}
/* the days of the level a person is on, as a share. Nothing before a start */
function chalLevelShare(id){
 var at=chalAt(achRuleOf(CURP,id)), kept=chalKeptLevels(id), e=achEnrolOf(CURP,id);
 if(kept>=at.length)return null;
 var d=chalDaysIn(id,kept+1), on=!!(e&&(e.st==='on'||e.st==='paused'));
 return on||d.n>0?{lv:kept+1, n:d.n, of:d.of, frac:d.n/d.of}:null;}
/* THE ONE MOMENT A LEVEL COMPLETES: the arc meets itself and then the picture
   lights, in under a second. Only where it happens in front of the person,
   and never under reduced motion */
var CHALJ={id:null, lv:0, t0:0, from:0};
function chalJustStart(id,lv,from){
 if(typeof rbStill==='function'&&rbStill())return;
 CHALJ={id:id, lv:lv, t0:performance.now(), from:from}; requestAnimationFrame(chalJustStep);}
function chalJustStep(){
 var t=performance.now()-CHALJ.t0, b=document.querySelector('#clrail .cs-r.open [data-lv="'+CHALJ.lv+'"]');
 if(!CHALJ.id)return;
 /* the white arc meets itself, the ring warms to gold, the picture lights */
 if(b){var ring=b.querySelector('.cs-ring'), gold=b.querySelector('.cs-gold'), lit=b.querySelector('.cs-lit'), d=b.offsetWidth+8;
  var ease=function(a,n){return Math.max(0,Math.min(1,(t-a)/n));};
  if(ring)ring.src=chalRingImg(d,CHALJ.from+(1-CHALJ.from)*ease(0,400),true);
  if(gold)gold.style.opacity=ease(400,250);
  if(lit)lit.style.opacity=ease(550,350);}
 if(t<900)requestAnimationFrame(chalJustStep); else CHALJ.id=null;}
function chalPipsHtml(id,lv){
 var d=chalDaysIn(id,lv), h='';
 for(var i=0;i<d.of;i++)h+='<i'+(i<d.n?' class="f"':'')+'></i>';
 return '<div class="ctc-pips" role="img" tabindex="0" aria-label="'+d.n+' of '+d.of+' days kept" data-tip-k="Days kept" data-tip="Not in a row. A missed day costs nothing.">'+h+'</div>';}
function chalWhenLine(sc){
 var on=sc.on?sc.on.map(function(w){return RIT_WDN[w];}).join(', '):'Every day';
 return on+(sc.at?', '+sc.at:'');}
function chalIc(d,n){return '<svg width="'+(n||20)+'" height="'+(n||20)+'" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';}
var CHAL_IC={flag:'<path d="M6 21V4h11l-2.5 4 2.5 4H6"/>', rit:'<path d="M20 11a8 8 0 00-14-4.5L4 9M4 4v5h5M4 13a8 8 0 0014 4.5l2-2.5M20 20v-5h-5"/>',
 rel:'<path d="M12 20V8M6.5 13L12 7.5 17.5 13M5 4h14"/>', go:'<path d="M9 5l7 7-7 7"/>', tick:'<path d="M5 12.5l4.5 4.5L19 7.5"/>'};
/* ---------------- day and time, or the queue ---------------- */
var CHALP={id:null, days:null, at:'', sheet:false};
function chalPickOpen(id,sheet){
 var sc=ritSchedOf(id);
 CHALP.id=id; CHALP.sheet=!!sheet; CHALP.at=(sc&&sc.at)||'';
 CHALP.days=[0,1,2,3,4,5,6].map(function(w){return !(sc&&sc.on)||sc.on.indexOf(w)>=0;});
 chalCss(); if(sheet)chalSheetPaint(); chalRedraw(); return true;}
function chalPickHtml(id){
 var h='<div class="ctc-when"><div class="ctc-q">When?</div><div class="ctc-days" role="group" aria-label="Days">';
 for(var w=0;w<7;w++)h+='<button type="button" class="ctc-day" data-cta="day" data-d="'+w+'" aria-pressed="'+!!CHALP.days[w]+'" aria-label="'+RIT_WDF[w]+'">'+RIT_WDF[w].charAt(0)+'</button>';
 return h+'</div><input type="time" class="ctc-time" aria-label="Time, or leave empty for any time" value="'+esc(CHALP.at)+'">'
  +'<button type="button" class="ctc-b go" data-cta="sched" data-id="'+esc(id)+'">'+chalIc('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',18)+'Schedule</button>'
  +'<button type="button" class="ctc-b sec" data-cta="queue" data-id="'+esc(id)+'">Add to queue</button></div>';}
/* the sheet, for the pages that have no room for the card */
function chalSheetPaint(){
 sheetOpen('<div class="rv-sh ctc-sheet" data-chal="'+esc(CHALP.id)+'">'+chalNamesHtml(CHALP.id)+chalPickHtml(CHALP.id)+'</div>');
 var c=document.getElementById('sheet-card');
 if(c){c.onchange=null; c.onclick=function(ev){var b=ev.target.closest&&ev.target.closest('[data-cta]'); if(b&&c.contains(b))chalAct(b);};}}
/* ITS RITUAL FIRST AND THE WEEK ROW LAST, so the line a person reads at the
   end is the one about the day they picked. The door's first ritual, and its
   second from level 3. One whose every step waits at this charge is not
   added, and the line says so. */
function chalRitualOf(id,lv){
 var k=chalKeyOf(id), R=recipeOf(k); if(!R||!R.rituals||!R.rituals.length)return null;
 var D=CHAL_DOORS[k], j=lv>=3?1:0, nm=D&&D.rit[j];
 return R.rituals.filter(function(r){return r.nm===nm;})[0]||R.rituals[j]||R.rituals[0];}
/* why this one, for a door whose lines are written. None means no line and no space */
function chalWhy(id,f,lv){var D=CHAL_DOORS[chalKeyOf(id)]; return D&&D[f]?D[f][lv-1]:'';}
function chalPickSave(id){
 var on=[]; CHALP.days.forEach(function(y,w){if(y)on.push(w);});
 var W={on:on.length===7?null:on, at:CHALP.at, rep:0};
 if(!ritAtCheck(W))return false;
 var today=ritToday0(), S=ritWhenSpan(W,today), x=chalRitualOf(id,chalNext(id)), waits=false;
 if(x){
  var st=recipeSteps(x,ritFor(compute()).tier);
  if(!st.steps.length)waits=true;
  else if(!ritTcxActive(st.steps,today)){
   var q={steps:st.steps, band:chalSeatOf(id), at:W.at||null, days:S.days, on:W.on, fromDay:S.from, join:true}, rel=chalHeldNode(chalPlacesOf(id));
   if(rel!==null)q.rel=rel;
   if(!ritStartPlan(q,'Added.'))return false;}}
 return ritSchedSet(id,'chal',W,null,'Added to your week'+(waits?'. Its ritual waits until your charge drops':''));}
/* ---------------- the release ----------------
   A real release on the heaviest address of the place this challenge answers.
   It is offered and never needed, and it ticks no seal: a seal is a person's
   own press (clSeal). */
function chalRelease(places){
 var n=chalHeldNode(places);
 if(n===null){status('Nothing is held for this right now.'); return false;}
 sheetShut(); relOpen([n]); return true;}
function chalActCard(tag,cls,ic,word,name,when,why,slot,attrs){
 return '<'+tag+(tag==='button'?' type="button"':'')+' class="ctc-c '+cls+'"'+(attrs||'')+'>'+chalIc(ic)
  +'<span class="ctc-t"><b>'+word+': '+esc(name)+'</b>'+(when?'<span>'+esc(when)+'</span>':'')+(why?'<span class="ctc-why" data-slot="'+slot+'">'+esc(why)+'</span>':'')+'</span>'
  +(tag==='button'?chalIc(CHAL_IC.go,16):'')+'</'+tag+'>';}
/* ---------------- the three cards ----------------
   Purple is the challenge, green its ritual, red its release, each with its
   icon and its word. One shape on the Story page and on the Compass. Only the
   level a person is on carries Accept; any other can be read. */
function chalBlockHtml(id,lv,law,offer,why){
 var k=chalKeyOf(id), next=chalNext(id), kept=chalKeptLevels(id), s=chalStateOf(id), mine=lv===next;
 var picking=mine&&CHALP.id===id&&!CHALP.sheet;
 var b=function(act,lab,cls,more){return '<button type="button" class="ctc-b'+(cls?' '+cls:'')+'" data-cta="'+act+'" data-id="'+esc(id)+'"'+(more||'')+'>'+lab+'</button>';};
 var body='', under='';
 if(lv<=kept)body=chalPipsHtml(id,lv)+'<div class="ctc-st">'+chalIc(CHAL_IC.tick,16)+'Kept</div>';
 else if(mine&&s&&!picking)body=chalPipsHtml(id,lv);
 if(!mine)under=b('mine','Go to my level','go');
 else if(picking)under='';
 else if(!s){
  var lock=ritOwn()&&chalMarkRefusal(CURP,id,{cq:achCqNow()})==='locked';
  under=!ritOwn()?'':lock?'<div class="ctc-st">'+esc(ritChalShut(k))+'</div>'
   :b('accept','Accept challenge','go')+(offer!=null?b('notnow','Not now','quiet',' data-i="'+offer+'"'):'');}
 else if(s.st==='paused')under=b('resume','Resume','go');
 else if(s.due||s.done)under=b('did',chalIc('<circle cx="12" cy="12" r="9.5"/>'+(s.done?'<path d="M7.5 12.4l3 3 6-6.4"/>':''))+'Done today',s.done?'go done':'go',' aria-pressed="'+s.done+'"');
 else under='<div class="ctc-st">'+(s.queued?'Queued':'Next '+chalNextSay(s.next))+'</div>'+b('pick',s.queued?'Pick a day':'Change days','go');
 var h='<div class="ctc-c ctc-ch"><div class="ctc-k">'+chalIc(CHAL_IC.flag,18)+'<span>Challenge</span><span class="ctc-lv">Level '+lv+'</span></div>'
  +'<p class="ctc-act">'+esc(chalActOf(k,lv,law))+'</p>'+(why&&chalWhy(id,'why',lv)?'<p class="ctc-why" data-slot="why-act">'+esc(chalWhy(id,'why',lv))+'</p>':'')+body+under+'</div>';
 if(picking)return h+chalPickHtml(id);
 var x=chalRitualOf(id,lv), sc=mine&&s?s.sched:null, p=null; try{p=compassPoleOf(k);}catch(e){}
 h+='<div class="ctc-with">'+(sc?'Your plan':'Comes with')+'</div>';
 if(x)h+=chalActCard(sc?'button':'div','ctc-rit',CHAL_IC.rit,'Ritual',x.nm,sc?chalWhenLine(sc):'',why?chalWhy(id,'ritWhy',lv):'','why-ritual',sc?' data-cta="rit"':'');
 var places=chalPlacesOf(id);
 if(places.length)h+=chalActCard('button','ctc-rel',CHAL_IC.rel,'Release',(p&&p.dn)||'What you hold','',why?chalWhy(id,'relWhy',lv):'','why-release',' data-cta="release" data-id="'+esc(id)+'" data-places="'+places.join(',')+'"');
 return h;}
/* the names a door counts for, each its own mark, and said when there are two */
function chalNamesHtml(id){
 var n=chalNamesOf(id); if(!n.length)n=[chalNameOf(id)];
 var col=seatCol(chalSeatOf(id));
 return '<div class="ctc-nms">'+n.map(function(x){return '<span class="ctc-nm" style="--c:'+col+'">'+unp(x)+'</span>';}).join('')+'</div>'
  +(n.length>1?'<div class="ctc-both">One press counts for both</div>':'');}
/* the one press for a page with its own card (Achievements, the board's drill) */
function chalTodayHtml(id,cls){
 var s=chalStateOf(id); if(!s)return '';
 var b=function(act,lab,more){return '<button type="button" class="'+cls+'" data-cta="'+act+'" data-id="'+esc(id)+'"'+(more||'')+'>'+lab+'</button>';};
 if(s.st==='paused')return b('resume','Resume');
 if(s.due||s.done)return b('did','Done today',' aria-pressed="'+s.done+'"');
 return b('pick',s.queued?'Pick a day':'Change days',' data-sheet="1"');}
function chalPanelWire(host,again){
 [].forEach.call(host.querySelectorAll('[data-cta]'),function(b){b.onclick=function(){chalAct(b); if(again)again();};});}
/* ---------------- accept ---------------- */
function chalAccept(id,sheet){
 if(!ritOwn()){status(ritWhose()+' is a worked example, so nothing was saved to it.','fail'); return false;}
 if(chalMarkRefusal(CURP,id,{cq:achCqNow()})==='locked'){status(ritChalShut(chalKeyOf(id))+'. Nothing was added.','fail'); return false;}
 var e=achEnrolOf(CURP,id);
 if(!(e&&e.st==='on')&&!chalEnrolSave(id,e&&e.st==='paused'?'resume':'enrol'))return false;
 return chalPickOpen(id,sheet);}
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
 var one=function(id,offer){return '<div class="ctc-one" data-chal="'+esc(id)+'">'+chalNamesHtml(id)+chalBlockHtml(id,chalNext(id),'',offer)+'</div>';};
 ids.forEach(function(id){h+=one(id);});
 if(!ids.length){var o=chalOffer(); if(!o)return ''; h=one(o.id,o.i);}
 return h;}
/* every press on a challenge card, wherever it stands */
function chalAct(b){
 var a=b.getAttribute('data-cta'), id=b.getAttribute('data-id');
 if(a==='day'){var w=+b.getAttribute('data-d');
  if(CHALP.days[w]&&CHALP.days.filter(Boolean).length===1)return;
  CHALP.days[w]=!CHALP.days[w]; if(CHALP.sheet)chalSheetPaint(); chalRedraw(b); return;}
 if(a==='sched'){if(!chalPickSave(id))return; chalPickShut();}
 else if(a==='queue'){chalPickShut(); status('Queued.');}
 else if(a==='accept'){chalAccept(id); return;}
 else if(a==='pick'){chalPickOpen(id,!!b.getAttribute('data-sheet')); return;}
 else if(a==='notnow'){(CONE.notnow||(CONE.notnow={}))[+b.getAttribute('data-i')]=1;}
 else if(a==='resume'){chalEnrolSave(id,'resume');}
 else if(a==='did'){var was=chalKeptLevels(id), sh=chalLevelShare(id); ritChalMark(id.slice(3));
  var now=chalKeptLevels(id); if(now>was)chalJustStart(id,now,sh?sh.frac:0);}
 else if(a==='mine'){CONE.csLv=chalNext(id);}
 else if(a==='pause'){chalEnrolSave(id,'pause');}
 else if(a==='rit'){setTab(TAB.RITUAL); return;}
 else if(a==='release'){chalRelease(b.getAttribute('data-places').split(',').map(Number)); return;}
 chalRedraw(b);}
function chalPickShut(){if(CHALP.sheet)sheetShut(); CHALP.id=null; CHALP.sheet=false;}
/* both surfaces read the record again, and the keyboard stays where it was */
function chalRedraw(b){
 var key=b?'[data-cta="'+b.getAttribute('data-cta')+'"]'+(b.getAttribute('data-d')!==null?'[data-d="'+b.getAttribute('data-d')+'"]':''):'';
 var host=b&&b.closest&&b.closest('#chalcard,#insight,#sheet-card');
 if(typeof S!=='undefined'&&S.tab===TABREAL(TAB.COMPASS)){clRender(); csPaint();}
 chalPaint();
 var f=key&&host&&document.getElementById(host.id)&&document.getElementById(host.id).querySelector(key); if(f)f.focus({preventScroll:true});}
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
 if(!html){if(el)el.remove(); CHALC.html=null; return;}
 chalCss();
 if(!el){el=document.createElement('section'); el.id='chalcard'; el.setAttribute('aria-label','Challenge');
  el.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-cta]'); if(b)chalAct(b);});
  CHALC.html=null;}
 if(el.parentNode!==stage)stage.appendChild(el);
 if(html===CHALC.html)return;
 el.innerHTML=html; CHALC.html=html;}
if(typeof document!=='undefined'){
 document.addEventListener('input',function(e){if(e.target&&e.target.classList&&e.target.classList.contains('ctc-time'))CHALP.at=e.target.value;});
 setInterval(chalPaint,600);}
/* solid fills, the same three in both looks, white words on each */
function chalCss(){
 if(document.getElementById('chalcss'))return;
 var s=document.createElement('style'); s.id='chalcss';
 s.textContent=[
  '#chalcard{position:absolute;left:24px;top:104px;width:min(300px,28%);max-height:calc(100% - 190px);overflow-y:auto;z-index:6;box-sizing:border-box;',
  ' color:var(--ink);display:flex;flex-direction:column;gap:12px;scrollbar-width:thin}',
  '.ctc-one{display:flex;flex-direction:column;gap:8px;flex:none}',
  '.ctc-nms{display:flex;flex-wrap:wrap;gap:8px}',
  '.ctc-nm{display:inline-flex;align-items:center;gap:7px;font-weight:650;font-size:16px}',
  '.ctc-nm:before{content:"";width:12px;height:12px;border-radius:50%;border:3px solid var(--c);box-sizing:border-box}',
  '.ctc-both,.ctc-with,#insight .ctc-both{font-size:12px;color:var(--mid);font-weight:600}',
  '.ctc-with{margin-top:4px}',
  '.ctc-c{border-radius:16px;box-sizing:border-box;color:white}',
  '.ctc-ch{background:#6A35B5;padding:14px 16px 16px;display:flex;flex-direction:column;gap:10px}',
  '.ctc-k{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600}.ctc-lv{margin-left:auto}',
  '.ctc-act{margin:0;font-size:18px;line-height:24px;font-weight:650;text-wrap:pretty;color:white}',
  '.ctc-why{font-size:13px;line-height:18px;font-weight:450;text-wrap:pretty;color:white}p.ctc-why{margin:0;border-top:1px solid rgba(255,255,255,.4);padding-top:10px}.ctc-t .ctc-why{margin-top:3px}',
  '.ctc-pips{display:flex;gap:3px}.ctc-pips i{flex:1;height:14px;border-radius:4px;background:#45207F}.ctc-pips i.f{background:white}',
  '.ctc-st{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:600}',
  '.ctc-rit{background:#00794F}.ctc-rel{background:#C8322F}',
  '.ctc-rit,.ctc-rel{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:9px 14px;border:0;font:inherit;text-align:left;flex:none}',
  'button.ctc-c{cursor:pointer}.ctc-c svg{flex:none}',
  '.ctc-t{display:flex;flex-direction:column;flex:1;min-width:0;line-height:18px}.ctc-t b{font-size:14px}.ctc-t span{font-size:13px}',
  '.ctc-b{min-height:44px;padding:0 18px;border-radius:22px;border:1px solid var(--edge-2);background:transparent;color:var(--ink);',
  ' font:inherit;font-size:15px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box}',
  '.ctc-ch .ctc-b{border-color:white;color:white}.ctc-ch .ctc-b.go{background:white;color:indigo;border-color:white}',
  '.ctc-ch .ctc-b.quiet{border-color:rgba(255,255,255,.6);font-weight:500}',
  '.ctc-when{background:var(--bg);color:var(--ink);border:1px solid var(--edge-2);border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:10px;flex:none}',
  '.ctc-q{font-size:15px;font-weight:650}',
  '.ctc-days{display:flex;gap:2px}.ctc-day{flex:1;min-width:0;height:44px;padding:0;border-radius:10px;border:1px solid var(--edge-2);background:transparent;color:var(--ink);font:inherit;font-size:13px;font-weight:700;cursor:pointer}',
  '.ctc-day[aria-pressed="true"]{background:#6A35B5;border-color:#6A35B5;color:white;text-decoration:underline;text-underline-offset:4px}',
  '.ctc-time{height:44px;border-radius:12px;border:1px solid var(--edge-2);background:transparent;color:var(--ink);font:inherit;font-size:15px;padding:0 12px;width:100%;box-sizing:border-box}',
  '.ctc-when .ctc-b.go{background:#6A35B5;border-color:#6A35B5;color:white}',
  '.ctc-sheet{display:flex;flex-direction:column;gap:12px}',
  '.ctc-b:focus-visible,.ctc-day:focus-visible,button.ctc-c:focus-visible{outline:3px solid var(--accent);outline-offset:2px}',
  '@media (max-width:1000px){#chalcard{position:static;width:auto;max-width:420px;max-height:none;overflow:visible;margin:16px auto;align-self:center;flex:none}}'
 ].join('\n');
 document.head.appendChild(s);}
