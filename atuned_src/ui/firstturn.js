/* ============================================================
   WHAT COMES NEXT, IN THE FIRST TURN OF THE LOOP, 24 December.

   WHAT IT IS. One card among the cards that open (ui/revealcards.js), there
   when the save that earned a first achievement has landed: the next step, why
   it opened, the achievement it came from as a press, and one press that takes
   the person there. Choosing the small act earns nothing and still moves a
   person on, so that card is the act's own name with the press that marks it
   done. It was a card of its own floating over the page until 25 December, when
   the owner asked for one panel on the right for whatever opens.

   IT DECIDES NOTHING. What was earned arrives from the save
   (achTold, engine/achieve.js), what is next is firstNext
   (engine/firstturn.js), and both are asked again at the press, so a card
   left on the screen can never send a person to a step they have done since.

   AND IT IS THE FIRST THING SAID ON THE FIRST SCREEN. A new person landed on a
   black circle and five unnamed marks with nothing said about what to do (the
   walk of the live site, 24 December). While nothing at all has been done, the
   Story page has the same card with the one thing to do on it, once a visit,
   after the tutorial's own card has gone, and takes it down the moment they
   start to talk or type.

   IT WAITS ITS TURN. A release, the sign in door, the first card, a pop-up,
   a sheet and CQ's own voice or question each hold it back, and it is drawn
   when they are gone. Two moments that land while it waits (CQ keeps a story
   and starts its release on one yes) are one card, with the one next step. It
   is never modal, never takes the focus, and closes on Not now and on Escape.

   WHAT IT NEVER DOES. Nothing on a worked example. Nothing over an entry the
   safety door held: the achievement is on the record and is not cheered.
   Nothing on a save that failed, because the save never tells it. Nothing for
   a person whose first turn closed before today.

   NOT UNDER DEV_SKIP unless the address carries turn=1, the tutorial's posture
   (tour=1, ui/firstrun.js): the gates that measure other pages are not
   measuring this card.

   fsGo IS THE ONE WAY TO A STEP, for the lanes that come after: the signal
   test hands over with fsGo('story'), the observer test with
   fsGo('release'), and CQ says a step and then calls it.
   ============================================================ */
/* up is whether the card is there, show the achievements it is about */
var FS={up:false, show:[], at:0, pid:null, got:[], step:null, wait:false, t:0, since:0, act:null, hello:false, greeted:{}};
/* how long CQ's own open question holds the card back. What changed, asked as a
   release closes, does not: it is only spoken, and a person who cannot hear it
   would be left on the bare circle the card is there to end. Nor does CQ's own
   offer of a step: the card IS that step, and it held the next one back. */
var FS_CQ_MS=20000;
/* what each step is called, what it is about, and its press. The act's own
   name and words come off the ritual, so do has none of its own. */
var FS_STEP={
 story:{nm:'Tell another story', kind:'Story', about:'Say what happened, in your own words.', go:'Tell it'},
 release:{nm:'Your first release', kind:'Release', about:'It says the patterns in your story one line at a time, so you can let them go.', go:'Release it'},
 act:{nm:'Pick one small act', kind:'Ritual', about:'One small thing to do today.', go:'Pick one'},
 closed:{nm:'Your avatar', kind:'Avatar', about:'Your release and your act both show on it.', go:'See it'}};
/* the press that hands over from a page that is not the card (ui/firsttests.js) */
var FS_SAY={story:'Tell a story', release:'Release it'};
var FS_WHY={told:'You told your first story', released:'You finished your first release', first:'You did your first act'};
function fsOff(){
 return typeof DEV_SKIP!=='undefined'&&DEV_SKIP&&!/(?:^|[?&])turn=1(?:&|$)/.test(location.search||'');}
function fsMine(){return typeof CURP!=='undefined'&&!!CURP&&!(typeof showOnly==='function'&&showOnly());}
/* the newest entry is one the safety door held */
function fsHeld(p){
 var e=((p.story&&p.story.entries)||[]).slice(-1)[0];
 return !!(e&&typeof srcSafe==='function'&&srcSafe(e.text));}
/* THE SAVE'S CALL. keys are the receipts it dated today, most often none. The
   cards are asked for again on every landed save, first or not, because a quest
   or a release opens on one too, and on nothing earlier. */
function fsEarned(p,keys){
 if(typeof rvSoon==='function')rvSoon();
 if(fsOff()||p!==CURP||!fsMine())return;
 var got=FIRST_MARKS.filter(function(k){return keys.indexOf('mark:'+k)>=0;});
 /* WHERE THIS PERSON WAS BEFORE THIS SAVE. A profile just opened is read and
    not announced: an act chosen last week is not news on today's first save */
 var was=FS.pid===p.id?FS.step:undefined, r=firstRead(p,Date.now()), k=r.next?r.next.k:null;
 if(FS.pid!==p.id){fsClose(); FS.got=[]; FS.wait=false;}
 FS.pid=p.id; FS.step=k;
 if(!got.length&&!(k==='do'&&was==='act'))return;
 if(fsHeld(p)){FS.got=[]; FS.wait=false; fsClose(); return;}
 FS.hello=false;
 got.forEach(function(x){if(FS.got.indexOf(x)<0)FS.got.push(x);});
 if(FS.up)fsClose(true);
 FS.wait=true; FS.since=Date.now(); fsTick();}
/* THE FIRST SCREEN, asked by every paint of the Story page (stRender) */
function fsLand(){
 /* this page writes its host whole, so the cards standing in it are put back */
 if(typeof rvSoon==='function')rvSoon();
 if(fsOff()||!fsMine()||FS.wait||FS.up||FS.greeted[CURP.id]||S.tab!==TABREAL(TAB.STORY)||fsTalking())return;
 var d=firstRead(CURP,Date.now()).done;
 if(d.discover||d.play||d.flow||d.embody)return;
 if(FS.pid!==CURP.id){FS.pid=CURP.id; FS.step='story'; FS.got=[];}
 FS.hello=true; FS.wait=true; FS.greeted[CURP.id]=true; fsTick();}
/* they have started, so nothing needs to tell them to */
function fsTalking(){
 return !!(String(ST_TEXT||'').trim()||ST_LISTEN||ST_WANT_LISTEN||HUB.typing||SRC_CHAT.some(function(r){return r&&r.w==='me';}));}
function fsHush(){FS.hello=false; FS.wait=false; fsClose();}
function fsBusy(){
 try{
  if(typeof isBooted==='function'&&!isBooted())return true;
  if(typeof LOGIN!=='undefined'&&LOGIN.open)return true;
  if(typeof OB!=='undefined'&&OB.open)return true;
  if(typeof RUN!=='undefined'&&RUN.open)return true;
  /* no award card over a loss, the safety line or an open microphone: the
     card is a celebration, and the sound was already held on these */
  if(typeof sfxYesHeld==='function'&&!FS.up&&sfxYesHeld())return true;
  if(FTU.open)return true; /* the signal or the observer test is up (ui/firsttests.js) */
  if(typeof RIT9!=='undefined'&&RIT9.pop)return true;
  if(typeof tutOpenNow==='function'&&(tutOpenNow()||(FS.hello&&TUT.armed)))return true;
  if(typeof stSafe==='function'&&stSafe())return true;
  var sh=document.getElementById('sheet'); if(sh&&!sh.hidden&&sh.offsetParent!==null)return true;
  if(!FS.up&&typeof SRC_VOICE!=='undefined'&&SRC_VOICE.el)return true;
  if(!FS.up&&typeof HUB!=='undefined'&&HUB.armed&&HUB.armed.kind!=='changed'&&HUB.armed.kind!=='first'&&Date.now()-HUB.armed.at<FS_CQ_MS)return true;
 }catch(e){return true;}
 return false;}
/* one timer, running only while a card is owed or up */
function fsTick(){
 clearTimeout(FS.t);
 if(!FS.wait&&!FS.up)return;
 if(!fsMine()||CURP.id!==FS.pid){FS.wait=false; FS.got=[]; fsClose(); return;}
 if(FS.hello&&(fsTalking()||(FS.up&&S.tab!==TABREAL(TAB.STORY)))){fsHush(); return;}
 var busy=fsBusy()||(FS.hello&&S.tab!==TABREAL(TAB.STORY));
 if(FS.wait&&!busy){FS.wait=false; fsOpen();}
 /* once there it is part of the page and stays while they do something else.
    What it says is read again each time, so it never names a step done since */
 else if(FS.up)rvSoon();
 clearTimeout(FS.t); if(FS.wait||FS.up)FS.t=setTimeout(fsTick,400);}
function fsPlan(){
 var n=firstNext(CURP,Date.now());
 return n&&n.plan?ritPlans().filter(function(x){return x.id===n.plan;})[0]||null:null;}
/* what the release step can work on: the newest story's words, and the
   addresses they reach or the heaviest this record holds. None when the
   words read as nothing and nothing is held, and then the step is said as the
   one a person can take, another story. */
function fsText(){
 var e=((CURP.story&&CURP.story.entries)||[]).slice(-1)[0];
 return (e&&qrStoryWords(e.text))||'release';}
function fsStep(){
 var n=firstNext(CURP,Date.now()), k=n?n.k:'closed';
 return k==='release'&&!qpgIds(fsText()).length?'story':k;}
/* what the achievements on this card were for, as one sentence about them */
function fsWhy(ms){
 var L=ms.map(function(m){return FS_WHY[m.k];}).filter(Boolean);
 return L.length?L.map(function(x,i){return i?x.replace(/^You /,''):x;}).join(' and ')+'.':'You picked it for today.';}
/* THE CARD, for the cards that open to draw, or null when there is none. Read
   at every paint, so it is never older than the record. */
function fsCard(){
 FS.act=null;
 if(!FS.up||!fsMine()||CURP.id!==FS.pid)return null;
 var mark=function(m,tip){return {ic:m.ic, nm:m.nm, t:'Achievement', tip:tip, go:'ach'};};
 var at={at:FS.at, no:'Not now'};
 /* the first screen: First story is what it leads to, so the mark says how it
    is earned. The keyboard stays in sight for a person who would rather type */
 if(FS.hello){var f=MARKS.filter(function(m){return m.k==='told';})[0];
  return Object.assign(at,{step:'story', nm:'Tell your first story', kind:'Story', term:'story', ic:RV_IC.story, c:RV_COL.story,
   about:FS_STEP.story.about, why:'You have not told one yet.', to:[mark(f,f.to)], go:'Talk'});}
 var ms=MARKS.filter(function(m){return FS.show.indexOf(m.k)>=0;}).sort(function(a,b){return FIRST_MARKS.indexOf(a.k)-FIRST_MARKS.indexOf(b.k);});
 var k=fsStep(), plan=k==='do'&&fsPlan(), pr=plan&&ritPr(plan.steps[0]), to=ms.map(function(m){return mark(m,m.d);}), o=FS_STEP[k];
 if(ms.length){
  /* what the record holds, by the points engine's own count, with its unit */
  var n=pointsRead(CURP,Date.now()).n; if(n)to.push({ic:RV_IC.points, nm:n+(n===1?' point':' points'), t:'Points', tip:unpackOf('points'), go:'points'});}
 if(pr){FS.act=plan.id; o={nm:ritName(plan.steps), kind:'Ritual', about:pr.d||pr.how||pr.nm, go:'I did it'};}
 if(!o)return null;
 var kind=o.kind.toLowerCase();
 return Object.assign(at,{step:k, nm:o.nm, kind:o.kind, term:kind, ic:RV_IC[kind], c:RV_COL[kind], about:o.about, why:fsWhy(ms), to:to, go:o.go,
  v:k==='release'?qpgMin(CQ_SIZES[0])+' min':''});}
function fsOpen(){
 fsClose(true);
 var won=FS.got.slice();
 FS.up=true; FS.show=FS.got; FS.got=[]; FS.at=Date.now();
 if(!fsCard()){FS.up=false; return false;}
 if(typeof ulSeen==='function')ulSeen(won);
 FS.owed=won.length?won:null;   /* what this card names is heard once, with it (rvReveal) */
 if(!FS.hello)fhCard();   /* and CQ says it (ui/hubfirst.js) */
 rvSoon(); clearTimeout(FS.t); FS.t=setTimeout(fsTick,400); return true;}
function fsClose(keep){
 if(!FS.up)return false;
 FS.up=false; FS.show=[]; if(!keep)clearTimeout(FS.t);
 rvSoon(); return true;}
function fsPress(){
 if(!fsMine()||CURP.id!==FS.pid){fsClose(); return;}
 var act=FS.act, hello=FS.hello, k=fsStep(); FS.hello=false; fsClose(); fhDrop();
 if(hello){var t=document.getElementById('strtalk'); if(t)t.click(); return;}
 if(act){fsDid(act); return;}
 fsGo(k);}
/* I DID IT, through the Ritual page's own press (ritLog), which is what marks
   the day, pays the point and earns First run. ritLog is a toggle, so it is
   never asked about a day already done. */
function fsDid(id){
 var p=ritPlans().filter(function(x){return x.id===id;})[0]; if(!p)return false;
 var e=ritEntryFor(p,ritToday0());
 if(!(e&&ritIsDone(e.x)))ritLog(id);
 return true;}
/* THE FIRST ACT IS EVERY DAY, 26 December. It opened with only today's weekday
   ticked, so the day after was empty and it came back a week later. All seven
   are ticked and the person takes off the ones they do not want. */
var FS_DAYS=[0,1,2,3,4,5,6];
/* THE ONE WAY TO A STEP. story, release, act, do, or closed for the avatar.
   Each opens the page's own door and writes nothing itself. */
function fsGo(k){
 if(!fsMine())return false;
 if(k==='story'){setTab(TAB.STORY); var t=document.getElementById('strtalk')||document.getElementById('stkey'); if(t)t.focus({preventScroll:true}); return true;}
 if(k==='release'){var w=fsText(); qpgRun(w,null,null,CQ_SIZES[0]); return !!RUN.open;}
 if(k==='act'){setTab(TAB.RITUAL); rit9PopOpen({on:FS_DAYS.slice()}); return true;}   /* every day, so there is a tomorrow */
 if(k==='do'){setTab(TAB.RITUAL); FS.got=[]; FS.hello=false; return fsPlan()?(FS.pid=CURP.id,fsOpen()):true;}
 if(k==='closed'){setTab(TAB.INTAKE); avThenOpen(); return true;}   /* then and now, ui/avthen.js */
 return false;}
/* THE SAVE GETS ITS HOST, and the profile open at boot is read once, so an act
   chosen in this visit is told apart from one chosen before it */
if(typeof bindEarned==='function')bindEarned(fsEarned);
function fsBoot(){if(!fsMine()||fsOff()||FS.pid)return; FS.pid=CURP.id; var n=firstNext(CURP,Date.now()); FS.step=n?n.k:null;}
if(typeof addEventListener==='function')addEventListener('load',function(){setTimeout(fsBoot,0);});
