/* ============================================================
   THE RITUALS, ASKED FOR, ON SCREEN, 25 December. engine/ritsay.js has the
   words. This file has today's real list, the voice that reads it, the card
   "run today's ritual" puts up, and the walk through its steps.

   ONLY WHAT THE RITUAL HOLDS. The steps are the plans due today and the
   affirmation and challenge rows on today's week, the list the Ritual page
   draws. No step is added: a person with no affirmations on the week hears
   none. No gratitude step exists in a ritual at all.

   IT WRITES NOTHING. Hearing a practice is not doing it, and ritLog toggles,
   so a guess here could take a kept day off. A plan tied to a place opens the
   ordinary release, on its own yes, and that run marks the plan itself
   (ritRelDone).

   Nothing here starts on its own. NOTHING IS DRAWN ON THE CQ SCREEN, his
   ruling: no text ever pops up there, so rituals are spoken on it and the
   card is drawn on the Ritual page only.
   ============================================================ */
var RITSAY_GAP=1400, RITSAY_FRESH=600000;
/* today's rituals, timed first by the clock, then the rest in the saved order */
function ritsayItems(){
 var today=ritToday0(), out=[];
 ritPlans().forEach(function(p){
  if(!ritCovers(p,today))return;
  var e=ritEntryFor(p,today), steps=p.steps.map(ritPr).filter(Boolean)
   .filter(function(s){return s.k!=='refine'||rqOpen();});
  if(!steps.length)return;
  out.push({id:p.id, nm:ritName(p.steps)||'A ritual', at:p.at||'', when:p.when||'', part:ritsayPart(p.at,p.when),
   done:!!(e&&ritIsDone(e.x)), min:ritTm(p), rel:p.rel, kind:ritKindOf(p),
   steps:steps.map(function(s){return {k:s.k, nm:s.nm, min:steps.length===1?ritTm(p):s.min, say:ritsaySentences(s.nm+'. '+(s.how||s.d||''))};})});});
 ritSched().forEach(function(r){
  if(!ritSchedCovers(r,today))return;
  var nm, say=[], done, M=ritMore();
  if(r.kind==='aff'){nm='Affirmations'; say=((typeof affKeptLines==='function'&&affKeptLines())||[]).map(function(a){return a.line;});
   done=M.said.some(function(x){return x[0]===today;});}
  else{var c=ritSchedChal(r,{}); if(!c)return; nm=c.nm; say=ritsaySentences(c.nm+'. '+c.act); done=ritDayOn(M.did,today,c.id);}
  if(!say.length)return;
  out.push({nm:nm, at:r.at||'', when:'', part:ritsayPart(r.at,''), done:done, min:0, rel:null, kind:r.kind==='aff'?'aff':'act',
   steps:[{nm:nm, min:0, say:say}]});});
 return out.map(function(x,i){return {x:x,i:i};}).sort(function(a,b){
  var A=a.x.at||'99', B=b.x.at||'99'; return A<B?-1:A>B?1:a.i-b.i;}).map(function(o){return o.x;});}
function ritsayNone(){return ritPlans().length||ritSched().length?'Nothing is due today.':'You have no ritual yet.';}
/* WHAT ARE MY RITUALS */
function hubRitList(part){
 var items=ritsayItems(); if(!items.length)return ritsayNone();
 HUB.ritList={at:Date.now(), pid:CURP.id, part:part||''};
 var line=ritsayLine(items,part||'');
 /* then one offer to start what is left of that part of the day, 28 December */
 var left=ritsayPick(items,part||'').filter(function(x){return !x.done;});
 if(!left.length||ritsayCant()||HUB.rit||showOnly())return line;
 HUB.armed={at:Date.now(), kind:'ritrun', pid:CURP.id, items:left, nocard:true, heard:String(HUB.ask||'my rituals').trim()};
 return line+' Want to start?';}
function ritsaySaid(){var L=HUB.ritList; return !!(L&&CURP&&L.pid===CURP.id&&Date.now()-L.at<RITSAY_FRESH);}
function ritsayOn(){var P=HUB.rit; return !!(P&&CURP&&P.pid===CURP.id);}
/* a running release has the words to itself; its ready screen does not */
function ritsayHears(){return ritsayOn()&&!(typeof RUN!=='undefined'&&RUN.open&&!(RUN.qrReady&&!RUN.qrReady.going));}
function ritsayCant(){
 var why=typeof srcVoiceWhyNot==='function'?srcVoiceWhyNot():'';
 return why||(typeof stSrcSpeak!=='function'?'This device cannot play the voice.':'');}
/* PLAY THEM: every step of the part asked for, read one after another */
function hubRitPlay(arg){
 var part=arg==='it'?HUB.ritList.part:arg, items=ritsayPick(ritsayItems(),part||'');
 if(!items.length)return ritsayNone();
 var why=ritsayCant(); if(why)return why;
 var q=[]; items.forEach(function(x){x.steps.forEach(function(s){q.push({say:s.say, hold:0, rel:null});});});
 ritsayStart(q,false);
 return 'Playing '+ritsayList(items.map(function(x){return x.nm;}))+'.';}
/* RUN TODAY'S: the card, what is coming, and a yes before anything starts */
function ritsaySession(part){
 if(showOnly())return hubExample();
 var all=ritsayPick(ritsayItems(),part||''), items=all.filter(function(x){return !x.done;});
 if(!all.length)return ritsayNone();
 if(!items.length)return 'Today\'s ritual is done.';
 var why=ritsayCant(); if(why)return why;
 var mins=items.reduce(function(a,x){return a+x.min;},0);
 HUB.rit=null;
 HUB.armed={at:Date.now(), kind:'ritrun', pid:CURP.id, items:items, nocard:true};
 ritsayCard(items,mins);
 var nm=relFirstName();
 return 'Coming up: '+ritsayList(items.map(function(x){return x.rel!=null?'the release':x.nm;}))+(mins?', about '+mins+' minutes':'')
  +'. '+REL_WELCOME[0]+' '+relGuided()[0]+' Say yes to begin.';}
function ritsayGo(a){
 var q=[];
 a.items.forEach(function(x,n){
  var lead=n?'Next, ':'First, ';
  if(x.rel!=null){q.push({say:[lead+'the release.','Say yes to open it.'], hold:0, rel:x.rel}); return;}
  x.steps.forEach(function(s,k){
   /* her one question, on the Refine talk; the walk waits for it */
   if(s.k==='refine'){q.push({say:[(n||k?'Next, ':'First, ')+s.nm+'.'], hold:0, rel:null, refine:x.id}); return;}
   q.push({say:[(n||k?'Next, ':'First, ')+s.nm+(s.min?', '+s.min+(s.min===1?' minute.':' minutes.'):'.')].concat(s.say.slice(x.kind==='aff'?0:1)),
    hold:s.min*60000, rel:null});});});
 q.push({say:['That is today\'s ritual.','Go on with your day.'], hold:0, rel:null});
 ritsayStart(q,true);
 return 'Starting.';}
function ritsayStart(q,session){
 if(HUB.rit)clearTimeout(HUB.rit.t);
 HUB.rit={pid:CURP.id, q:q, i:0, j:0, left:null, at:0, seq:0, air:false, paused:false, session:session, rel:false,
  talk:typeof ST_LISTEN!=='undefined'&&!!ST_LISTEN, t:0};
 ritsayNext(0);}
function ritsayNext(ms){var P=HUB.rit; if(!P)return; clearTimeout(P.t); P.t=setTimeout(ritsayTick,ms);}
function ritsayEnd(){
 var P=HUB.rit; if(P){clearTimeout(P.t); P.seq++;} HUB.rit=null;
 if(P&&P.i<P.q.length&&typeof mtRitStop==='function')mtRitStop(P.i,P.j,P.q.length);
 if(typeof document!=='undefined'){RITSAY_CARD=null; ritsayShow();}}
/* one look: whose turn it is to make a sound, and what comes next */
function ritsayTick(){
 var P=HUB.rit; if(!P)return;
 if(!ritsayOn()||(typeof stSafe==='function'&&stSafe())){ritsayEnd(); return;}
 if(P.paused||P.air)return;
 /* Talk turned off is a person who wants quiet */
 if(P.talk&&!ST_LISTEN){P.paused=true; return;}
 /* a release on the screen has the voice; the walk goes on when it closes */
 if(typeof RUN!=='undefined'&&RUN.open){if(P.rel==='asked')P.rel='open'; ritsayNext(1000); return;}
 if(P.rel==='open'){P.rel=false; P.i++; P.j=0;}
 if(typeof SRC_VOICE!=='undefined'&&(SRC_VOICE.el||SRC_VOICE.pendingAbort)||typeof ST_LIVE!=='undefined'&&String(ST_LIVE||'').trim()){ritsayNext(400); return;}
 var s=P.q[P.i];
 if(!s){ritsayEnd(); return;}
 if(P.j<s.say.length){ritsaySpeak(s.say[P.j]); return;}
 if(s.refine){
  if(!P.ref){
   /* one microphone: hers passes to the question, and the walk no longer reads
      a quiet talk as a person who wants quiet */
   var talk=P.talk; if(talk){P.talk=false; if(ST_LISTEN)stMic();}
   if(rqRitual(s.refine,talk)){P.ref=true; ritsayNext(1500); return;}}
  else if(rqAsking(s.refine)){ritsayNext(700); return;}
  P.ref=false; P.i++; P.j=0; ritsayNext(RITSAY_GAP); return;}
 if(s.rel!=null){
  /* the yes to this opens the ordinary release on that place; no says skip */
  if(!P.rel){P.rel='asked'; var r=hubQuick('',true,undefined,[s.rel],true); hubSay(typeof r==='string'?r:r&&r.say); hubCardPaint();}
  ritsayNext(1000); return;}
 if(s.hold){
  if(P.left===null){P.left=s.hold; P.at=Date.now();}
  var now=Date.now(); P.left-=now-P.at; P.at=now;
  if(P.left>0){ritsayNext(Math.min(1000,P.left)); return;}}
 P.i++; P.j=0; P.left=null; ritsayNext(RITSAY_GAP);}
function ritsaySpeak(line){
 var P=HUB.rit, seq=++P.seq; P.air=true;
 var done=function(played,why){
  if(HUB.rit!==P||seq!==P.seq)return;
  P.air=false;
   if(played){P.j++; ritsayNext(RITSAY_GAP); return;}
  P.paused=true;
  if(!/^(?:cut|stale|talkedOver)$/.test(why||''))status('The voice stopped. Say resume to carry on.','fail');};
 /* own: these are the app's written practice words, the ones the Ritual page
    prints, and not a sentence CQ composed. The line check held six of the 204
    for telling a person what to do, which left holes in the middle of a
    practice (tests/ritplay.js) */
 stSrcSpeak(line,{own:true,quiet:true,onEnd:done});}
function ritsayHush(){
 var P=HUB.rit; if(!P)return; P.seq++; P.air=false; clearTimeout(P.t);
 if(typeof srcVoiceCut==='function')srcVoiceCut();}
/* STOP, PAUSE, RESUME, SKIP, by voice */
function hubRitCtl(k){
 var P=HUB.rit;
 if(k==='stop'){ritsayHush(); ritsayEnd(); HUB.armed=null;
  if(typeof RUN!=='undefined'&&RUN.open&&RUN.qrReady&&!RUN.qrReady.going)relClose();
  return 'Stopped.';}
 if(k==='pause'){ritsayHush(); if(P.left!==null)P.left-=Date.now()-P.at; P.paused=true; return 'Paused.';}
 if(k==='skip'){ritsayHush(); HUB.armed=null; P.rel=false; P.ref=false; P.i++; P.j=0; P.left=null; P.paused=false; ritsayNext(RITSAY_GAP); return 'Skipped.';}
 P.paused=false; P.talk=typeof ST_LISTEN!=='undefined'&&!!ST_LISTEN; P.at=Date.now(); ritsayNext(RITSAY_GAP);
 return 'Carrying on.';}
/* THE CARD: each step, its time of day, its minutes, and the total. A step
   with no length of its own says so and is not counted */
function ritsayCard(items,mins){
 if(typeof document==='undefined')return;
 RITSAY_CARD={items:items, mins:mins, pid:CURP.id, shut:false};
 clearInterval(RITSAY_T); RITSAY_T=setInterval(ritsayShow,500); ritsayShow();}
/* up while the person is on the Ritual page and the session still stands, down
   everywhere else */
var RITSAY_CARD=null, RITSAY_T=0;
function ritsayShow(){
 var K=RITSAY_CARD, c=document.getElementById('ritsess');
 var live=!!(K&&CURP&&K.pid===CURP.id&&(HUB.rit||HUB.armed&&HUB.armed.kind==='ritrun'&&hubStaged(HUB.armed)));
 if(!live){clearInterval(RITSAY_T); RITSAY_CARD=null;}
 if(!live||S.tab!==TABREAL(TAB.RITUAL)){if(c)c.remove(); return;}
 if(c)return;
 var rail=document.getElementById('flowrail'); if(!rail)return;
 var items=K.items, mins=K.mins;
 ritsayCss();
 c=document.createElement('section'); c.id='ritsess'; c.setAttribute('aria-label','Today\'s ritual');
 c.innerHTML='<header><h2>Today\'s ritual</h2><span class="rs-tot">'+(mins?mins+' min':'No set length')+'</span>'
  +'<button type="button" id="ritsessx" aria-label="Close and stop">'+ritIc('x')+'</button></header><ol>'
  +items.map(function(x){return '<li style="--c:'+ritKindCol(x.kind)+'">'+ritKindIc(x.kind,'rs-ic')+'<span>'+esc(x.nm)+'<small>'
    +esc((x.at?ritsayClock(x.at):x.when||'No time set')+' · '+(x.min?x.min+' min':'no set length'))+'</small></span></li>';}).join('')+'</ol>';
 /* seated at the top of the right panel, never over it: the panel's own card
    moves down and comes back when this closes. It floated and hid half of
    it */
 rail.insertBefore(c,rail.firstChild);
 /* on a phone the panel is under the page, so bring the card up */
 var b=c.getBoundingClientRect(); if(b.top>innerHeight-120||b.bottom<0)c.scrollIntoView({block:'start'});
 c.querySelector('#ritsessx').onclick=function(){ritsayHush(); ritsayEnd(); HUB.armed=null;};}
function ritsayCss(){
 if(typeof document==='undefined'||document.getElementById('ritsess-css'))return;
 var st=document.createElement('style'); st.id='ritsess-css';
 st.textContent=[
  /* the ground, edge and ink of the Accountability card under it (rit9Css), in both looks */
  '#ritsess{flex:0 0 auto;box-sizing:border-box;width:100%;margin:0 0 18px;padding:20px 24px;border-radius:20px;background:linear-gradient(180deg,#EEF1F2,#DDE6EA);box-shadow:inset 0 0 0 1.5px #B0C8D6;color:#1B1714}',
  '#ritsess header{display:flex;align-items:center;gap:12px}','#ritsess h2{flex:1;margin:0;font-size:16px}',
  '#ritsessx{width:var(--tap);height:var(--tap);display:inline-flex;align-items:center;justify-content:center;border-radius:50%;border:1px solid #D3CFCA;background:transparent;color:inherit;cursor:pointer}',
  '#ritsessx svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.5}',
  '#ritsess ol{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:12px}','#ritsess li{display:flex;gap:12px;align-items:center}',
  '#ritsess small{display:block;font-size:12px;color:#5C554E}','#ritsess .rs-ic{flex:0 0 24px;width:24px;height:24px;fill:none;stroke:var(--c,#6F675F);stroke-width:1.5}',
 ].join('\n');
 document.head.appendChild(st);}
cqPlug({id:'ritual',read:{ritlist:hubRitList, ritplay:hubRitPlay, ritctl:hubRitCtl,
 /* "run" puts the session up; every other way of asking is answered as before,
    and a press of the ritual symbol always is */
 ritual:function(arg,it){
  var t=hubNorm(HUB.ask), some=ritPlans().length+ritSched().length;
  /* "what are my rituals today" is all of them, by name. With none at all the
     older answer stands, because it offers one */
  if(some&&ritsayFits(HUB_RITLIST,t))return hubRitList(ritsayAsked(t));
  if(!HUB.pressing&&ritsayFits(HUB_RITRUN,t)&&some)return ritsaySession(ritsayAsked(t));
  return hubSetRitual(arg,it);}},
 job:{ritrun:{run:ritsayGo, staged:function(){return true;}, no:function(){ritsayEnd(); if(typeof mtAdd==='function')mtAdd('rit.stop',0); return 'Okay. Nothing has started.';}}}});
