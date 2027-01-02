/* ============================================================
   THE SECRET PANEL, 26 December. The owner: "it's like a secret panel that
   gets revealed when something special happens ... Not pops up, but just is
   revealed." "ultra clean ... ultra minimalist ... like you've just been
   handed this like secret mission." "the pinstripe should go all the way
   around. And should be gold."

   Hidden is nothing: no element, no focus stop, nothing read out. Then, on
   the Story page and only when it is quiet: SeaQ's ring takes a color, the
   chime, a beat, and the panel draws itself. Nobody presses to open it. It
   opens by itself once (p.secrets, engine/opened.js); after that the same
   waiting quest shows its ring, and a press on the ring brings it back.

   SeaQ never moves. The ring is drawn here, over the face, and not on its
   canvas, so it is there at every size: the canvas one sat inside a 400 pixel
   size test and was missing on a 1280 by 800 window.

   It takes the right side for something to do, in green: questWaiting
   (ui/questui.js) says what, and every answer is that thing's own writer. It
   takes the left side for something true about them, in gold: goldDue
   (engine/opened.js). Never both, and never a gold in a visit that had a
   green open.

   AND IT CAN BE ASKED FOR, his words: "maybe we add a little command if I
   talk to Ask CQ, like show me my secrets. The panel will open. And you can
   cycle through." Then what is waiting comes first and every one shown before
   follows, newest first, by two arrows, the two keys, or "next", "back" and
   "close" said to SeaQ. Asked for, it opens at once: no chime, no beat, no
   waiting for quiet, and it does not use up the day's one gold.
   ============================================================ */
var SX={after:'', ask:null, greened:false, goldKey:'', gold:null, id:null, m:null, pid:null, step:'', ring:null, ringKind:'', panel:null, from:null, T:[], poll:0, q:false, at:'', leaving:0};
var SX_NS='http://www.w3.org/2000/svg', SX_EASE='cubic-bezier(.45,0,.55,1)', SX_W=304, SX_TALL=400;
var SX_FLAG='M9.2 17.2V7.4l6.4 2.5-6.4 2.5';
/* green is the quest ring that was already shipped; gold is the app's --au */
var SX_TONE={green:{ring:'#2FB584', mark:'#2A7A5C'}, gold:{ring:'#8A6B24', mark:'#8A6B24'}};
if(typeof SRC_TAP_SKIP==='string')SRC_TAP_SKIP+=',.sxp,.sxr';

/* NOT BEFORE THEY HAVE DONE SOMETHING, AND NOT OVER A TALK. A walk of the live
   site on 27 December found "You unlocked" landing on SeaQ's first question,
   and on a phone right after sign up. So a panel that nobody asked for waits
   until one thing is finished (a story kept, a release, a ritual step), never
   in the visit that had the first cards, and never while an answer is being
   waited for. Waiting spends nothing: none is marked as seen here */
var SX_QUIET_MS=120000;
function sxDone(){
 var p=CURP; if(!p)return false;
 return !!(p.story&&p.story.entries&&p.story.entries.length)||rcptOf(p.id,false).length>0
  ||(p.rituals||[]).some(function(x){return ritIsDone(x);});}
function sxTalking(){
 try{
  if(HUB.story||HUB.set||HUB.draft||(HUB.armed&&hubStaged(HUB.armed)))return true;
  if(ST_LISTEN||ST_WANT_LISTEN||SRC_MODEL.pending||SRC_THR.awaiting)return true;
  if(typeof medNeed==='function'&&(medNeed()||medKeepWaits()))return true;
  if(typeof CQN!=='undefined'&&CQN.pend)return true;
 }catch(e){}
 return !!SX.saidAt&&Date.now()-SX.saidAt<SX_QUIET_MS;}
function sxCalm(){
 if(typeof tutOwed==='function'&&tutOwed()){SX.firstVisit=true; return false;}
 return !SX.firstVisit&&sxDone()&&!sxTalking();}
function sxStory(){return S.tab===TABREAL(TAB.STORY)&&!(typeof STV!=='undefined'&&STV&&STV.dash);}
function sxUp(){return !!SX.panel&&!SX.leaving;}
/* AN ANSWER IS NOT FOLLOWED BY THE NEXT ASK. After one, nothing more is put
   until they have released again or come back */
function sxMark(){var r=rcptOf(CURP.id,false).slice(-1)[0]; return CURP.id+'|'+(r?r.id:'');}
/* a gold one, as the panel says it */
function sxGoldSay(x){
 var tip=x.sub==='sab'?'Opens the '+x.nm+'.':x.sub==='badge'?'Opens your achievements.':'Opens that story in your journal.';
 return {id:x.id, k:'gold', tone:'gold', kicker:'About you', term:x.sub==='sab'?'saboteur':x.sub==='badge'?'mark':'story',
  title:'', said:x.sub==='words'?'\u201c'+x.quote+'\u201d':'', line:x.line, mark:'done', x:x,
  buttons:[{a:'show', t:'Show me', tip:tip, go:1}]};}
/* read again only when something it reads has moved: a saboteur's is real work */
function sxGold(){
 var p=CURP, seen=+devGet('achseen')||0;
 var key=[p.id, pracDay(Date.now()), seen, rcptOf(p.id,false).length, ((p.story&&p.story.entries)||[]).length,
  ((p.achieve&&p.achieve.marks)||[]).length, ((p.practice&&p.practice.evidence)||[]).length, secretList(p).length].join('|');
 if(SX.goldKey!==key){SX.goldKey=key; SX.gold=goldDue(p,Date.now(),{seen:seen});}
 return SX.gold?sxGoldSay(SX.gold):null;}
/* which of the two, if either. A gold that is up stays up for the visit; a
   green not yet told comes before a gold, and a green already told, only a
   ring by now, gives way to one */
function sxWant(){
 /* nothing walks in while a new quest's picture plays or its window stands */
 if((typeof QSM!=='undefined'&&QSM)||(typeof QSW!=='undefined'&&QSW))return null;
 /* THE FIRST DOOR, 28 December: a ring and no panel, on the first visit too,
    because it is the thing they just earned (ui/firsttests.js) */
 if(sxStory()&&questCalm()&&typeof ftDoorDue==='function'&&ftDoorDue())return {id:'door:signal', k:'door', tone:'green'};
 /* one already up, or already told and only a ring, stays; a new one waits for
    the calm above */
 if(!sxStory()||!questCalm()||(!sxUp()&&SX.step!=='seen'&&!sxCalm()))return null;
 /* a badge just won comes first, one at a time, and stays until answered */
 if(SX.id&&SX.m&&SX.m.k==='ach'){var r=secretRow(CURP,SX.id); if(!r||!r.a)return SX.m;}
 if(!sxUp()){var u=ulNext(); if(u)return u;}
 if(SX.id&&SX.m&&SX.m.tone==='gold')return goldOf(CURP,SX.id)?SX.m:null;
 var g=sxNow();
 if(g&&!secretSeen(CURP,g.id))return g;
 return (!SX.greened&&sxGold())||g||ulAdvNext();}
/* what is waiting to be done, as the panel says it, or null */
function sxNow(){
 var x=questRingDue(); return x&&sxStory()&&SX.after!==sxMark()?sxGreenSay(x):null;}
function sxGreenSay(x){
 var d=x.def, main=d.kind==='main', law=x.red?SI.filter(function(l){return l.nm===x.red;})[0]:null;
 return {id:'q:'+d.id, k:main?'main':'side', tone:'green', kicker:main?'Main quest':'Side quest', term:main?'quest':'side quest',
  title:d.title, line:x.pick?questSabLine(x.pick):String(d.intention).split(/(?<=\.)\s/)[0],
  mark:main?'days':law?'law':x.pick&&x.pick.left===1?'gap':'flag', ic:law?law.ic:'', days:d.days, x:x, quest:true,
  /* THE FOUR ANSWERS, the owner, 26 December: accept it, save it, add it to
     the ritual queue, "Or delete it". Closing the panel is still not now */
  buttons:[{a:'take', t:'Start', ic:'M8 5.5l10 6.5-10 6.5z', tip:x.pick&&x.pick.bite?'Opens the release on your own places.':'It starts today.', go:1},
   {a:'save', t:'Save', ic:'M7 4.5h10v15l-5-4-5 4z', tip:'Keeps it on your quest page.'},
   {a:'ritual', t:'Add to ritual', ic:'M19 12a7 7 0 1 1-2.1-5M17 3.5V7h-3.5', tip:'A week of rituals, each day.'},
   {a:'delete', t:'Delete', ic:'M5 7h14M9.5 7V5h5v2M7 7l1 12h8l1-12', tip:'It is not offered again.'}]};}

/* ---------------- asked for ----------------
   One row the record kept, as a panel. A green row has its own title and line;
   a gold one of their words is read off the story again, so a story they
   deleted is quoted nowhere and its row is passed over. */
function sxPast(r){
 if(r.k==='ach')return ulPast(r);
 var gold=r.k==='gold', x=gold?goldOf(CURP,r.id):null;
 if(gold&&!x){
  var sub=r.id.slice(0,r.id.indexOf(':')); if(sub==='words')return null;
  x={id:r.id, sub:sub, nm:r.n, line:r.l};}
 var m=gold?sxGoldSay(x):{id:r.id, k:r.k, tone:'green', kicker:r.k==='main'?'Main quest':'Side quest',
  term:r.k==='main'?'quest':'side quest', title:r.n, line:r.l, mark:'flag', days:0};
 /* an answered one shows its day where the buttons were; a quest no longer
    waiting has nothing left to press either */
 if(r.a||!gold){m.buttons=[]; m.day=r.a||r.t;}
 return m;}
/* what is waiting first, then every earlier one they have truly been shown */
function sxAll(){
 var L=[], has={}, add=function(m){if(m&&!has[m.id]){has[m.id]=1; L.push(m);}};
 add(ulNext());
 var q=questRingDue(); if(q)add(sxGreenSay(q));
 var seen=+devGet('achseen')||0, au=goldDue(CURP,Date.now(),{seen:seen}); if(au)add(sxGoldSay(au));
 var R=secretList(CURP).slice().sort(function(a,b){return a.t<b.t?1:a.t>b.t?-1:0;});
 R.forEach(function(r){if(r.k==='gold'&&!r.a&&goldOf(CURP,r.id))add(sxGoldSay(goldOf(CURP,r.id)));});
 R.forEach(function(r){add(sxPast(r));});
 return L;}
/* THEIR QUESTS, the one waiting first, then every one on the record that is
   under way, paused, saved or done. A deleted or refused one is not theirs.
   One already on the record carries its day, so showing it writes no row
   (sxShown) and it has no buttons: its own are on the quest page. */
function sxQuests(side){
 var L=[], has={}, add=function(m){if(m&&!has[m.id]&&(!side||m.k===side)){has[m.id]=1; L.push(m);}};
 var q=questRingDue(); if(q)add(sxGreenSay(q));
 var R=questRuns(CURP).map(function(r){return {r:r, d:questRunDef(r), s:questState(r)};}).filter(function(x){return x.d&&questShows(x.d);});
 ['active','paused','accepted','completed'].forEach(function(st){R.forEach(function(x){
  if(x.s.status!==st)return;
  var d=x.d, main=d.kind==='main';
  add({id:'q:'+d.id, k:main?'main':'side', tone:'green', kicker:main?'Main quest':'Side quest', term:main?'quest':'side quest',
   title:d.title, line:String(d.intention).split(/(?<=\.)\s/)[0], mark:'flag', days:d.days, buttons:[],
   day:x.s.endedAt||x.s.acceptedAt||x.s.offeredAt||new Date().toISOString()});});});
 return L;}
/* none is said in one line with the page offered, and the yes is the same ask
   the talk model's offer arms (ui/hub.js, 'ask') */
function sxQuestsAsk(side){
 if(!CURP||!avOwn())return {say:'This is a worked example. It has no quest.'};
 var L=sxQuests(side);
 if(!L.length){
  HUB.armed={at:Date.now(), kind:'ask', pid:CURP.id, ids:[], heard:'quest page', net:{name:'choose-a-quest', intent:'questshow', arg:''}};
  return {say:'You don\u2019t have a '+(side?side+' ':'')+'quest yet. Want to see your quest page?'};}
 return sxPut(L);}
/* "Show me my secrets", said or typed from any page */
function sxAsk(){
 var none='You don\u2019t have any yet. They show up when something happens.';
 if(!CURP||!avOwn())return {say:none};
 var L=sxAll(); if(!L.length)return {say:none};
 return sxPut(L);}
/* the list they asked for, beside SeaQ where they are */
function sxPut(L){
 if(!sxStory()){if(typeof STV!=='undefined'&&STV)STV.dash=false; setTab(TAB.STORY);}
 else if(typeof STV!=='undefined'&&STV&&STV.dash){STV.dash=false; render();}
 sxDrop();
 SX.ask={pid:CURP.id, L:L, i:0};
 sxSoon();
 return {say:L[0].line};}
/* the one showing is put up at once, on its own side, in its own color */
function sxShowing(){
 var m=SX.ask.L[SX.ask.i], g=sxGeo(); if(!g)return false;
 if(SX.panel){SX.panel.el.remove(); SX.panel=null; document.body.classList.remove('sx-under');}
 var first=!SX.ring, other=SX.m&&SX.m.tone!==m.tone;
 SX.id=m.id; SX.m=m; SX.pid=CURP.id; SX.step='open';
 if(other&&SX.ring){SX.ring.el.remove(); SX.ring=null;}
 if(!SX.ring)SX.ring=sxRing(g,m.tone,!first);
 sxOpen(); if(!first)sxStill();
 SX.at=[g.x,g.y,g.e1,g.w,g.h].map(Math.round).join();
 return true;}
function sxTurn(by){
 var a=SX.ask; if(!a||a.L.length<2||!sxUp())return;
 var had=document.activeElement&&document.activeElement.getAttribute&&document.activeElement.getAttribute('data-sxgo');
 a.i=(a.i+by+a.L.length)%a.L.length;
 sxShowing();
 if(had){var b=document.querySelector('.sxp [data-sxgo="'+had+'"]'); if(b)b.focus();}}
/* "next", "back", "close", only while the panel they asked for is up. "start",
   "save", "add it to my ritual" and "delete it", only while a quest is */
var SX_WORD=/^(?:(?:ok|okay|please|now) )*(next|back|close|close it|go back)(?: one)?(?: please)?$/;
function sxWord(v){
 if(!sxUp())return '';
 var t=String(v).toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[^a-z' ]+/g,' ').replace(/ +/g,' ').trim();
 var w=SX.ask&&SX_WORD.exec(t);
 if(w)return w[1];
 return SX.m&&SX.m.quest&&SX.m.buttons.length?questSaid(t):'';}
function sxHeard(v){
 /* a word said over the picture goes straight to the window */
 if(typeof QSM!=='undefined'&&QSM&&QSM.cv)questMomentSkip();
 var w=sxWord(v); if(!w)return false;
 if(w==='next')sxTurn(1); else if(/^close/.test(w))sxGone(false); else if(/back$/.test(w))sxTurn(-1);
 /* by voice a delete is asked first; a yes or a no is the hub's own */
 else if(w==='delete'){HUB.armed={at:Date.now(), kind:'sxdel', pid:CURP.id, nocard:true, id:SX.m.id}; hubSay('Delete '+SX.m.title+'?');}
 else hubSay(sxAnswer(w));
 return true;}
function sxNav(P){
 var n=sxH('div','sxp-nav');
 [[-1,'back','Back','M14.5 6l-6 6 6 6'],[1,'next','Next','M9.5 6l6 6-6 6']].forEach(function(d){
  var b=sxH('button','sxp-go'); b.type='button'; b.setAttribute('data-sxgo',d[1]); b.setAttribute('aria-label',d[2]); b.setAttribute('data-tip',d[2]);
  var s=sxEl('svg',{viewBox:'0 0 24 24',width:20,height:20,fill:'none',stroke:'currentColor','stroke-width':1.5,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'},b);
  sxEl('path',{d:d[3]},s);
  b.addEventListener('click',function(){sxTurn(d[0]);}); n.appendChild(b);});
 P.appendChild(n);}
cqPlug({id:'secrets',
 /* the ways it is said, and the way a microphone writes it down (secret's).
    Each is the whole turn, so "I keep my secrets from my wife" stays a story */
 /* net, 31 December: loose words had no name for the talk model to pick. It
    takes the last of the server's places (CQ_NET_MAX, engine/cqplug.js);
    tests/secretpanel.js fails when one more would be dropped */
 asks:[{name:'secrets',kind:'read',net:'my-secrets',words:[
   /^(?:(?:show|open|bring up|pull up|read|tell)(?: me)?(?: up)? )?my secret(?:s|'s)(?: (?:please|now))?$/,
   /^(?:show|open|bring up|pull up)(?: me)?(?: up)?(?: (?:the|my))? secret(?:s|'s|(?:'s|s)? panels?)(?: (?:please|now))?$/,
   /^what (?:are|is) my secret(?:s|'s)(?: (?:please|now))?$/,
   /^what secret(?:s|'s) (?:do i have|have i got)(?: (?:please|now))?$/,
   /^(?:(?:are there|do i have|have i got|got) )?any (?:new )?secret(?:s|'s)(?: for me)?(?: (?:please|now))?$/,
   /* one secret, the way the first door is asked for */
   /^(?:(?:show|open|give|read|tell)(?: me)?(?: up)?|what is|what's) (?:my|the) (?:first |new )?secret(?: door)?(?: (?:please|now))?$/]}],
 /* the first secret door comes before any panel while it waits (ui/firsttests.js) */
 read:{secrets:function(){var d=typeof ftDoorOpen==='function'&&ftDoorOpen(false); return d?{say:d}:sxAsk();}},
 job:{sxdel:{run:function(a){
    return CURP&&CURP.id===a.pid&&sxUp()&&SX.m.id===a.id?sxAnswer('delete'):'Nothing changed.';},
   staged:function(){return sxUp();}, no:'Okay. Nothing changed.'}}});

cqPlug({id:'quest',read:{quests:sxQuestsAsk}});

/* QUIET. It never arrives over a voice, a microphone, a release, a person
   typing, a loss or the safety line, another card, or anything laid over the
   page: the point the face stands on has to be the page's own. */
function sxQuiet(){
 if(document.visibilityState==='hidden')return false;
 if(sfxYesHeld()||sfxRoomHeld()||rvBusy()||sfxFirstRun()||!questCalm())return false;
 if((typeof RUN!=='undefined'&&RUN&&RUN.open)||FS.wait||RV.cards.length)return false;
 var f=window.SrcFace&&SrcFace.state(); if(f&&(f.speaking||f.thinking))return false;
 var e=((CURP.story&&CURP.story.entries)||[]).slice(-1)[0];
 if(e&&Date.now()-e.t<600000&&srcAngleLoss(e.text,parseStory(e.text).hits))return false;
 var g=sxGeo(), at=g&&document.elementFromPoint(g.cx,g.cy);
 return !!at&&!!at.closest('.mid>.stage');}
/* where the face is, in the stage's own pixels (cx, cy are the window's) */
function sxGeo(){
 var cv=document.getElementById('srcface'), st=document.querySelector('.mid>.stage');
 if(!cv||!st||!cv.offsetWidth||!window.SrcFace)return null;
 var b=cv.getBoundingClientRect(), s=st.getBoundingClientRect(), r=SrcFace.rim(), cx=b.left+b.width/2, cy=b.top+b.height/2;
 if(!(r.rf>20))return null;
 var q=typeof seaqRingAt==='function'?seaqRingAt():null, e1=q?q.mid:r.on?r.r1:r.rf+8;
 return {st:st, rf:r.rf, cx:cx, cy:cy, x:cx-s.left-st.clientLeft, y:cy-s.top-st.clientTop, e1:e1, out:r.on?Math.min(b.width,b.height)/2:e1+4, flat:q?q.k:0,
  w:st.clientWidth, h:st.clientHeight, compact:innerHeight<860};}

/* ---------------- drawing ---------------- */
function sxEl(tag,at,host){var e=document.createElementNS(SX_NS,tag); for(var k in at)e.setAttribute(k,at[k]); if(host)host.appendChild(e); return e;}
function sxH(tag,cls,text){var e=document.createElement(tag); if(cls)e.className=cls; if(text!=null)e.textContent=text; return e;}
function sxArc(x,y,r,a0,a1){
 var pt=function(a){var t=(a-90)*Math.PI/180; return (x+r*Math.cos(t)).toFixed(2)+' '+(y+r*Math.sin(t)).toFixed(2);};
 return 'M'+pt(a0)+'A'+r+' '+r+' 0 '+(a1-a0>180?1:0)+' 1 '+pt(a1);}
/* one set of animations, run forward to arrive and backward to leave */
function sxLine(){
 var A=[];
 return {add:function(e,kf,d,t){if(rbStill())return; var a=e.animate(kf,{delay:d,duration:t,easing:SX_EASE,fill:'both'}); A.push(a);},
  back:function(total,ms){A.forEach(function(a){a.currentTime=total; a.playbackRate=-total/ms; a.play();});}};}
/* the only clue: her own dial ring takes a color. Green is one line, gold is
   two fine lines, so they are told apart without the color. */
function sxRing(g,tone,quiet,door){
 var T=SX_TONE[tone], s=sxEl('svg',{'class':'sxr',width:1,height:1},g.st), grp=sxEl('g',{},s);
 var w=Math.max(3,3*Math.min(1.25,(g.e1/1.0242)/276));
 /* inside the white flat of SeaQ's ring, which is 6 pixels wide at the size it was drawn (ui/seaqring.js) */
 (g.flat?(tone==='gold'?[[-1.2,1.1],[1.2,1.1]]:[[0,Math.max(2,3*Math.min(1.25,g.flat))]]):tone==='gold'?[[0,1.5],[5,1.5]]:[[0,w]]).forEach(function(l){sxEl('circle',{cx:g.x,cy:g.y,r:g.e1+l[0],stroke:T.ring,'stroke-width':l[1]},grp);});
 var hit=sxEl('circle',{'class':'sxr-hit',cx:g.x,cy:g.y,r:g.e1+6,tabindex:0,role:'button','aria-label':door||(tone==='gold'?'SeaQ noticed something about you':'Something you could do')},s);
 sxCut(s,g,[grp,hit]);
 hit.addEventListener('click',sxPress);
 hit.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault(); sxPress();}});
 var tl=sxLine(); if(!quiet)tl.add(grp,[{opacity:0},{opacity:1}],0,door?400:1600);
 /* the door's ring is drawn round from the top, once */
 if(door&&!quiet){var c=grp.firstChild; c.setAttribute('pathLength','1'); c.setAttribute('transform','rotate(-90 '+g.x+' '+g.y+')'); c.style.strokeDasharray='1 1';
  tl.add(c,[{strokeDashoffset:1},{strokeDashoffset:0}],0,1600);}
 return {el:s, dim:function(){
  if(rbStill()){s.remove(); return;}
  grp.animate([{opacity:1},{opacity:0}],{duration:900,easing:SX_EASE,fill:'forwards'});
  setTimeout(function(){s.remove();},920);}};}
/* THE RING RAN OVER THE KEYBOARD AND VOICE BUTTONS on a short phone, and a
   press on either went to the ring. Its own layer ties with the page's, so a
   z-index on the buttons cannot lift them: the ring is cut away round them */
var SX_CUT=0;
function sxCut(s,g,els){
 var s0=g.st.getBoundingClientRect(), holes='';
 ['stkey','strtalk'].forEach(function(id){
  var k=document.getElementById(id), b=k&&k.getBoundingClientRect(); if(!b||!b.width)return;
  var r=b.width/2+2, x=b.left+b.width/2-s0.left-g.st.clientLeft, y=b.top+b.height/2-s0.top-g.st.clientTop;
  holes+='M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+-2*r+' 0z';});
 if(!holes)return;
 var id='sxr-cut'+(++SX_CUT), c=sxEl('clipPath',{id:id,clipPathUnits:'userSpaceOnUse'},s);
 sxEl('path',{'clip-rule':'evenodd',d:'M-4000 -4000h8000v8000h-8000z'+holes},c);
 els.forEach(function(e){e.setAttribute('clip-path','url(#'+id+')');});}
/* the panel, drawn: the pinstripe from the top middle, the mark, the words */
/* where it stands across. It moves in toward the face to get out from under
   the round button in that corner; only where there is no room for that does
   it go below the button, and then it has that much less of the circle */
function sxSpot(g,gold,under){
 var W=SX_W, x=0, least=8, s0=g.st.getBoundingClientRect(), cap=Math.floor(2*g.rf);
 if(!under){
  x=(gold?(g.x-g.out)/2:(g.x+g.out+g.w)/2)-W/2;
  var k=document.getElementById(gold?'stkey':'strtalk'), b=k&&k.getBoundingClientRect();
  if(b&&b.width&&b.left-s0.left<x+W+8&&b.right-s0.left>x-8){
   var nx=gold?b.right-s0.left+8:b.left-s0.left-8-W;
   if(gold?nx+W<=g.x-g.out:nx>=g.x+g.out)x=nx;
   else{least=b.bottom-s0.top+8; cap=Math.min(cap,Math.floor(g.y+g.rf-least));}}}
 return {x:x, least:least, cap:cap};}
function sxPanel(m,g,host,under){
 if(m.k==='ach')return ulPanel(m,g,host,under);
 var gold=m.tone==='gold', T=SX_TONE[m.tone];
 var P=sxH('section','sxp'+(g.compact?' compact':'')+(gold?' au':''));
 P.setAttribute('aria-label',m.kicker); P.setAttribute('aria-live','polite'); host.appendChild(P);
 var spot=sxH('div','sxp-spot'), words=sxH('div','sxp-words'), btns=sxH('div','sxp-btns'), ink=[];
 spot.setAttribute('data-tip-t',m.kicker); spot.setAttribute('data-tip',unpackOf(m.term));
 var add=function(tag,cls,text,say){var e=sxH(tag,cls,text); e.setAttribute('data-say',say); words.appendChild(e); ink.push(e); return e;};
 if(m.kicker&&!gold&&!m.quest)add('p','sxp-k',m.kicker,'value');
 if(m.title)add('h3','sxp-h',m.title,'value');
 if(m.said)add('p','sxp-q',m.said,'value');
 /* ONE LINE OF TEXT on a quest: what kind it is and why are on its mark */
 if(m.quest){spot.setAttribute('data-tip',m.line); spot.setAttribute('tabindex','0'); spot.setAttribute('role','img'); spot.setAttribute('aria-label',m.kicker+'. '+m.line); btns.className+=' four';}
 else if(m.line)add('p',gold?'sxp-said':'sxp-l',m.line,'reading');
 var bs=m.buttons.map(function(d){
  var b=sxH('button',m.quest?'sxp-a'+(d.go?' go':''):d.go?'sxp-pill go':'sxp-no',m.quest?'':d.t); b.type='button'; b.setAttribute('data-sx',d.a);
  if(m.quest){var s=sxEl('svg',{viewBox:'0 0 24 24',width:18,height:18,fill:'none',stroke:'currentColor','stroke-width':1.5,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'},b);
   sxEl('path',{d:d.ic},s); b.appendChild(sxH('span','',d.t));}
  if(d.tip)b.setAttribute('data-tip',d.tip); b.addEventListener('click',function(){sxAnswer(d.a);}); btns.appendChild(b); return b;});
 if(m.day){var dy=sxH('p','sxp-day',new Date(m.day).toLocaleDateString('en-US',{month:'long',day:'numeric'})); dy.setAttribute('data-say','value'); btns.appendChild(dy); ink.push(dy);}
 P.append(spot,words,btns);
 if(SX.ask&&SX.ask.L.length>1)sxNav(P);
 var W=SX_W, at=sxSpot(g,gold,under), x=at.x, least=at.least, cap=at.cap;
 /* NEVER TALLER THAN SEAQ'S OWN BLACK CIRCLE, 26 December. The owner: "the
    secret panels don't make their height any taller than 'CQ'." It was a
    typed 444 against a circle of 416, and 521 with the arrows under the
    buttons. The circle is read off the face, so it follows the window and the
    zoom. Only when the words would not fit does it close up: a smaller mark,
    then the two pills side by side, then no mark. No word is cut and no type
    shrinks. Gold, and one being turned through, hold one height so nothing
    under the finger moves */
 ['snug','row','bare'].some(function(c){if(P.offsetHeight<=cap)return true; P.classList.add(c); return false;});
 if((gold||SX.ask)&&P.offsetHeight<=Math.min(cap,SX_TALL))P.style.height=Math.min(cap,SX_TALL)+'px';
 var H=P.offsetHeight;
 if(!under){
  P.style.left=Math.round(x)+'px';
  P.style.top=Math.round(Math.max(least,Math.min(g.h-H-8,g.y-H/2)))+'px';}
 var s=sxEl('svg',{'class':'sxp-draw',width:W,height:H,'aria-hidden':'true'},P), tl=sxLine();
 var path=function(d,color,w,tf){var p=sxEl('path',{d:d,pathLength:1,stroke:color,'stroke-width':w},s); if(tf)p.setAttribute('transform',tf); p.style.strokeDasharray='1 1.2'; return p;};
 var draw=function(p,d,t){tl.add(p,[{strokeDashoffset:1,opacity:0},{opacity:1,offset:.04},{strokeDashoffset:0,opacity:1}],d,t);};
 var fade=function(e,d,t){tl.add(e,[{opacity:0},{opacity:1}],d,t);};
 /* the pinstripe: one gold hairline all the way round, at 30 percent */
 var q=16, x1=W-.5, y1=H-.5, c=W/2;
 var rim=path('M'+c+' .5H'+(x1-q)+'Q'+x1+' .5 '+x1+' '+(.5+q)+'V'+(y1-q)+'Q'+x1+' '+y1+' '+(x1-q)+' '+y1+'H'+(.5+q)+'Q.5 '+y1+' .5 '+(y1-q)+'V'+(.5+q)+'Q.5 .5 '+(.5+q)+' .5H'+c,'rgba(138,107,36,.3)',1);
 rim.setAttribute('class','sxp-rim'); draw(rim,0,900);
 var size=spot.offsetWidth||40, rr=size/2-1, cy=spot.offsetTop+size/2, gs=size*.82, k=gs/24;
 var tf='translate('+(c-gs/2)+' '+(cy-gs/2)+') scale('+k+')';
 if(m.mark==='done'){ /* closed ring and the app's own done mark: it happened */
  draw(path(sxArc(c,cy,rr,0,359.9),T.mark,1.5),160,640);
  draw(path('M5 12.5l4.5 4.5L19 7.5',T.mark,1.5/k,tf),300,380);}
 else{
  /* one gap, and only when one release is left */
  if(m.mark==='gap'){draw(path(sxArc(c,cy,rr,30,330),T.mark,1.5),160,640); fade(path(sxArc(c,cy,rr,-28,28),'rgba(138,107,36,.18)',1),700,300);}
  else if(m.mark==='days'){for(var i=0;i<m.days;i++){var a=i*2*Math.PI/m.days, co=Math.sin(a), si=-Math.cos(a);
     draw(path('M'+(c+co*(rr-6)).toFixed(2)+' '+(cy+si*(rr-6)).toFixed(2)+'L'+(c+co*rr).toFixed(2)+' '+(cy+si*rr).toFixed(2),T.mark,1.5),160+i*18,200);}}
  else draw(path(sxArc(c,cy,rr,0,359.9),T.mark,1),160,640);
  /* a red light's quest wears its law's own mark */
  draw(path(m.mark==='law'?m.ic:SX_FLAG,T.mark,1.5/k,tf),300,380);}
 ink.forEach(function(e,i){fade(e,440+i*80,300);});
 bs.forEach(function(b,i){fade(b,660+i*50,300-i*40);});
 return {el:P, H:H, under:under, leave:function(){
  if(rbStill()){P.remove(); return 0;}
  P.style.pointerEvents='none'; tl.back(1000,700); setTimeout(function(){P.remove();},720); return 720;}};}

/* ---------------- when ---------------- */
function sxWait(ms,f){var t=setTimeout(f,ms); SX.T.push(t); return t;}
/* everything off the page at once: another page, another person, another thing */
function sxDrop(){
 SX.T.forEach(clearTimeout); SX.T=[];
 if(SX.ring)SX.ring.el.remove(); if(SX.panel)SX.panel.el.remove();
 sxBack();
 SX.ring=SX.panel=null; SX.ask=null; SX.id=SX.m=null; SX.step=''; SX.at=''; SX.leaving=0;
 document.body.classList.remove('sx-under');}
/* where the panel goes: its side of the face, or under it when there is no room */
function sxUnder(g,left){return rvPhone()||(left?g.x-g.out:g.w-g.x-g.out)<SX_W+16||g.h<384;}
/* ON A PHONE THE PANEL STOOD UNDER THE FOLD: the ring lit and there was
   nothing but white under her buttons, and nobody knows to scroll for a thing
   they have not seen. The page eases down to it once, until the whole of it
   and both its answers are above the page bar, and goes back when it goes.
   The body is what scrolls there, not the window */
function sxBring(el){
 var b=document.body, bar=document.getElementById('secbar');
 var foot=bar&&getComputedStyle(bar).position==='fixed'?bar.getBoundingClientRect().top:innerHeight;
 var short_=function(){return el.getBoundingClientRect().bottom-(foot-12);}, need=short_();
 if(need<=0)return;
 b.scrollTo({top:b.scrollTop+need, behavior:rbStill()?'auto':'smooth'});
 /* an eased scroll can be dropped part way by a repaint under it, measured as
    one run in three stopping after three pixels: looked at once, and finished */
 setTimeout(function(){if(el.isConnected&&short_()>1)b.scrollTop+=short_();},900);}
function sxBack(){
 var y=SX.from; SX.from=null;
 if(y!=null&&sxStory())document.body.scrollTo({top:y, behavior:rbStill()?'auto':'smooth'});}
function sxOpen(){
 var g=sxGeo(); if(!g||!SX.m||sxUp())return;
 /* under the face on a phone: at the foot of the stage, because the Story page
    shows nothing inside itself that it does not name (head.html, cq-bare) */
 var under=sxUnder(g,SX.m.tone==='gold'), host=g.st;
 if(under){host=sxH('div','sx-host'); g.st.appendChild(host); document.body.classList.add('sx-under');}
 if(SX.panel){SX.panel.el.remove();}
 SX.leaving=0; SX.panel=sxPanel(SX.m,g,host,under); SX.step='open';
 if(under){var q=SX.panel, gone=q.leave; q.el=host; q.leave=function(){var ms=gone(); setTimeout(function(){host.remove(); if(!sxUp())sxBack();},ms); return ms;};
  if(SX.from==null)SX.from=document.body.scrollTop; sxBring(host);}
 if(SX.m.tone==='green'&&SX.m.k!=='ach'&&!SX.ask)SX.greened=true;
 sxShown(SX.m);
 rvSoon();}
function sxShown(m){
 /* one with a day on it is already on the record */
 if(!avOwn()||m.day||!secretShow(CURP,{id:m.id, k:m.k, n:m.title||m.x.nm||'', l:m.line, asked:!!SX.ask}))return;
 /* a browser that would not keep it opens it again after a reload, and pSave
    has already said so */
 pSave();}
/* the chime, once, then a beat, then the panel. Each step looks again, so a
   voice that started in between holds it */
function sxSound(){
 if(!sxQuiet()){SX.step='held'; return;}
 sfx('secret'); SX.step='beat'; sxWait(800,function(){if(sxQuiet())sxOpen(); else SX.step='chimed';});}
function sxSoon(){
 if(SX.q)return; SX.q=true;
 Promise.resolve().then(function(){SX.q=false; sxPaint();});}
function sxPaint(){
 if(typeof isBooted!=='function'||!isBooted())return;
 /* a badge they have looked at is not news */
 if(CURP&&S.tab===TABREAL(TAB.ACHIEVE))devSet('achseen',Date.now());
 var pid=CURP&&CURP.id;
 clearTimeout(SX.poll);
 if(SX.id&&(SX.pid!==pid||!sxStory()||(SX.ring&&!SX.ring.el.isConnected)))sxDrop();
 if(SX.ask){
  if(SX.ask.pid!==pid||!sxStory()){sxDrop(); return;}
  var ag=sxGeo(), now=ag&&[ag.x,ag.y,ag.e1,ag.w,ag.h].map(Math.round).join();
  /* first time up, or the face moved */
  if(ag&&(!SX.panel||now!==SX.at)){if(SX.panel&&SX.ring){SX.ring.el.remove(); SX.ring=null;} sxShowing();}
  SX.poll=setTimeout(sxPaint,500); return;}
 var m=sxStory()&&avOwn()?sxWant():null;
 /* answered here or somewhere else: what is left of it goes back */
 if(SX.id&&!SX.leaving&&(!m||m.id!==SX.id)){sxGone(true); return;}
 if(SX.leaving||!m){return;}
 SX.id=m.id; SX.m=m; SX.pid=pid; SX.step=SX.step||'wait';
 var g=sxGeo();
 if(g){
  /* the face moved: the ring and the panel go with it */
  var at=[g.x,g.y,g.e1,g.w,g.h].map(Math.round).join();
  if(SX.at&&SX.at!==at&&SX.ring){SX.ring.el.remove(); SX.ring=sxRing(g,m.tone,true); if(SX.panel&&!SX.panel.under){SX.panel.el.remove(); SX.panel=null; sxOpen(); sxStill();}}
  SX.at=at;
  if(SX.step==='wait'&&m.k==='door'){
   /* the ring draws itself round her. The chime waits for quiet; the ring does
      not, or a person with the microphone on would never see it */
   var f=window.SrcFace&&SrcFace.state();
   if(!sfxFirstRun()&&!rvBusy()&&!(f&&(f.speaking||f.thinking))&&STK_SAY.phase==='idle'){
    SX.ring=sxRing(g,m.tone,false,'Your first secret. Press to open it.'); SX.step='seen'; if(sxQuiet())sfx('secret');}}
  else if(SX.step==='wait'){
   /* a badge has no chime before it: its own two sounds are inside its motion */
   if(m.k==='ach'){if(sxQuiet()){SX.ring=sxRing(g,m.tone); sxOpen();}}
   else if(secretSeen(CURP,m.id)){SX.ring=sxRing(g,m.tone); SX.step='seen';}
   else if(sxQuiet()){SX.ring=sxRing(g,m.tone); SX.step='lit'; sxWait(1600,sxSound);}}
  else if(SX.step==='held'&&sxQuiet())sxSound();
  else if(SX.step==='chimed'&&sxQuiet())sxOpen();}
 SX.poll=setTimeout(sxPaint,500);}
/* a panel drawn again where the face moved is simply there */
function sxStill(){if(SX.panel)SX.panel.el.getAnimations({subtree:true}).forEach(function(a){a.finish();});}
/* the panel goes back the way it came; the ring goes too once nothing waits */
function sxGone(all){
 var p=SX.panel, r=SX.ring, ms=0;
 SX.T.forEach(clearTimeout); SX.T=[];
 /* closing a badge's panel, by Escape or the ring, is Dismiss */
 if(!SX.ask&&!all&&p&&SX.m&&SX.m.k==='ach'){if(secretAnswer(CURP,SX.m.id))pSave(); all=true;}
 /* closing what they asked for takes the ring with it; what still waits draws
    its own again */
 if(SX.ask){all=true; SX.ask=null;}
 if(p){if(p.el.contains(document.activeElement))document.activeElement.blur(); ms=p.leave(); SX.panel=null;}
 if(!all){SX.step='seen'; rvSoon(); return;}
 SX.leaving=1; SX.id=null;
 setTimeout(function(){if(r)r.dim(); if(SX.ring===r){SX.ring=null; SX.m=null; SX.step=''; SX.at=''; SX.leaving=0; document.body.classList.remove('sx-under');} rvSoon();},ms);}
function sxPress(){
 if(SX.m&&SX.m.k==='door'){ftDoorOpen(true); return;}
 if(SX.panel){sxGone(false); return;}
 if(SX.m){SX.T.forEach(clearTimeout); SX.T=[]; sxOpen(); SX.poll=setTimeout(sxPaint,500);}}
/* each answer is the thing's own, so it is the same answer wherever it is
   given, and the panel goes only once it has saved */
function sxAnswer(a){
 var m=SX.m; if(!m||!SX.panel)return 'Nothing changed.';
 if(m.k==='ach'){
  if(secretAnswer(CURP,m.id))pSave();
  SX.after=sxMark(); sxGone(true);
  if(a==='seeit')ulOpen(m);
  return;}
 if(a==='show'){
  var x=m.x;
  if(secretAnswer(CURP,m.id))pSave();
  sxGone(true);
  rvTo(x.sub==='sab'?{go:'sab', a:x.nm}:x.sub==='badge'?{go:'ach'}:{go:'story', a:x.t});
  return;}
 var r=questRight(m.x,a);
 /* a release opens over the page and says itself */
 if(!r.opened)status(r.said,r.ok?undefined:'fail');
 if(!r.ok)return r.said;
 if(secretAnswer(CURP,m.id))pSave();
 SX.after=sxMark();
 questPaint(); questRingPaint(); sxGone(true);
 return r.said;}

if(typeof addEventListener==='function'){
 addEventListener('keydown',function(e){
  if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&SX.ask&&sxUp()&&!e.defaultPrevented&&!e.altKey&&!e.ctrlKey&&!e.metaKey){
   var f=document.activeElement;
   if(!f||f===document.body||f.closest('.sxp,.sxr')){e.preventDefault(); sxTurn(e.key==='ArrowRight'?1:-1);}
   return;}
  if(e.key!=='Escape'||e.defaultPrevented||!sxUp())return;
  var a=document.activeElement;
  if(a&&a!==document.body&&!a.closest('.sxp,.sxr'))return;
  e.preventDefault(); sxGone(false);});
 addEventListener('visibilitychange',sxSoon);}
if(typeof atuResize==='function')atuResize(sxSoon);

/* ---------------- the look ----------------
   No fill, no shadow, no blue. */
if(typeof document!=='undefined'){
 var sxCss=document.createElement('style'); sxCss.id='sx-css';
 sxCss.textContent=[
  '.sxp{position:absolute;z-index:6;box-sizing:border-box;width:304px;padding:20px 20px 8px;display:flex;flex-direction:column;align-items:center;text-align:center;color:var(--ink,#1B1714)}',
  '.sxp *{box-sizing:border-box}',
  '.sxp svg.sxp-draw,svg.sxr{position:absolute;left:0;top:0;overflow:visible;fill:none;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}',
  'svg.sxr{z-index:5}',
  '.sxr-hit{cursor:pointer;pointer-events:stroke;fill:none;stroke:transparent;stroke-width:44;outline:none}',
  '.sxr-hit:focus-visible{stroke:var(--ink,#1B1714);stroke-opacity:.14;stroke-width:12}',
  '.sxp p,.sxp h3{margin:0;text-wrap:balance}',
  '.sxp-spot{width:56px;height:56px;flex:none}',
  '.sxp-words{width:100%;margin:12px 0;display:flex;flex-direction:column;align-items:center;justify-content:center;flex:1 0 auto}',
  '.sxp .sxp-k{font-size:13px;line-height:18px;font-weight:450;opacity:.74;margin-bottom:4px}',
  '.sxp .sxp-h{font-size:22px;line-height:28px;font-weight:500;letter-spacing:-.005em}',
  '.sxp .sxp-l{font-size:15px;line-height:22px;margin-top:6px;color:color-mix(in srgb,currentColor 74%,transparent)}',
  '.sxp .sxp-said,.sxp .sxp-q{font-size:20px;line-height:28px;font-weight:450}',
  '.sxp .sxp-q{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere}',
  '.sxp-btns{width:100%;display:flex;flex-direction:column;align-items:center;gap:6px;flex:none}',
  '.sxp button{display:block;font:inherit;font-size:15px;line-height:20px;font-weight:500;color:inherit;background:none;cursor:pointer;margin:0;padding:0;flex:none}',
  '.sxp button:focus-visible{outline:2px solid currentColor;outline-offset:2px}',
  '.sxp .sxp-pill{width:100%;height:44px;border-radius:22px;border:1px solid color-mix(in srgb,currentColor 16%,transparent)}',
  '.sxp .sxp-pill.go{border-color:currentColor}',
  '.sxp .sxp-no{height:44px;min-width:96px;border:0;font-weight:450;font-size:14px;opacity:.74}',
  /* "Not now" and a date are bare words in a 44 pixel row, so the row is the
     space under them; a pill that ends the panel needs that space itself */
  '.sxp.au{padding-bottom:20px}',
  /* two by two, every one a finger high, so the four stand even */
  '.sxp .sxp-btns.four{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding-bottom:12px}',
  '.sxp .sxp-a{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:44px;border-radius:22px;border:1px solid color-mix(in srgb,currentColor 16%,transparent);white-space:nowrap;font-size:14px}',
  '.sxp .sxp-a.go{border-color:currentColor}',
  '.sxp .sxp-a svg{flex:none}',
  '.sxp.snug .sxp-btns.four{padding-bottom:8px}',
  '.sxp.compact .sxp-spot{width:48px;height:48px}',
  '.sxp .sxp-day{font-size:13px;line-height:44px;font-weight:450;opacity:.74}',
  '.sxp.snug{padding-top:12px;padding-bottom:4px}.sxp.au.snug{padding-bottom:12px}',
  '.sxp.snug .sxp-spot{width:40px;height:40px}.sxp.snug .sxp-words{margin:6px 0}',
  '.sxp.row .sxp-btns{flex-direction:row;flex-wrap:wrap;justify-content:center;column-gap:8px;row-gap:0}',
  '.sxp.row .sxp-pill{width:auto;flex:1 1 0}.sxp.row .sxp-no{flex:0 0 100%}',
  '.sxp.bare .sxp-spot{display:none}',
  /* the two arrows stand either side of the mark, so they cost no height */
  '.sxp-nav{position:absolute;left:12px;right:12px;top:26px;display:flex;justify-content:space-between;pointer-events:none}',
  '.sxp.compact .sxp-nav{top:22px}.sxp.snug .sxp-nav{top:10px}',
  '.sxp .sxp-go{width:44px;height:44px;border:0;border-radius:22px;display:flex;align-items:center;justify-content:center;opacity:.74;pointer-events:auto}',
  '.sx-host{display:flex;justify-content:center;flex:none;order:99;width:100%;margin:8px 0 16px}.sx-host .sxp{position:relative}',
  'body.sx-under .mid>.stage{height:auto!important}'
 ].join('\n');
 document.head.appendChild(sxCss);}
