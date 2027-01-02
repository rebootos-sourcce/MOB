/* ============================================================
   THE WRITTEN RELEASE, the page half. 22 December. The owner, asked "May a model
   on our server write the release from a person's story? That sends the story off
   the device, which the Privacy page has to say": "Oh, sure." The engine half
   (engine/relwrite.js) reads the server's answer; this half asks, checks every
   line it will draw, and answers the player.

   WHAT THE PRESS OF RELEASE DOES NOW, from a committed story, in this order and
   never otherwise:
     a worked example           never asks. The card's words, said so.
     a card already written     for this story this session: reused, nothing sent.
     signed out                 never asks. The card's words, said so.
     signed in                  one request: the story, the seats and the fetters.
   and on any failure (no network, a late answer, the day's cap, a refusal from the
   server's own ladder check) the release runs from the engine's cards exactly as
   it did before this file existed, with a status() line that says so. A release
   that does not start because the writer was away would be the one way this
   feature could make the product worse than it was.

   THE PERSON'S WORDS ARE NEVER TOUCHED. The written release is a card held in
   RELW_BY for the session, keyed by the story's time. It is not written to the
   record, not to the browser store (a delete of a profile would strand a person's
   personal text there) and never over the entry. It is gone with the tab.

   EVERY LINE GOES THROUGH THE DOOR. A line SeaQ wrote is drawn with the mark and
   draws only if srcLineOk passes it as a card (ui/release.js relRow, the same
   call), so each line is checked here once, in both of the shapes it is said in,
   the head with the six channels in front of it and the pass that follows. A line
   the check holds is not shown and not spoken: the player says the engine's own
   card at that rung in its place, and the person is told how many were held, never
   silently. The server may not hand the player a longer reframe than the engine's
   own tables allow (relRefTail takes eight words), but only for these lines, which
   are composed here and never go through relRefTail: the engine's tables keep their
   limit untouched.
   ============================================================ */
var RELW_BY={};
var RELW_BUSY=false, RELW_TICK=null;
var RELW_TIP='SeaQ wrote this line from your story. It passed the same check as every line SeaQ says, and your own words are never changed.';
function relwHeadText(truth,tail){return (truth?REL_KNOW:C3_STEM)+tail+'.';}
function relwPassText(truth,tail){return (truth?REF_ENTRY[0]:REL_ENTRY[0])+tail+'.';}

/* THE LINE THE PLAYER SAYS AT A STEP, or null when the engine's own card should. Called first by relStepAt.
   The queue of a written run is one address, so the address is not matched: the ladder belongs to the
   story (RUN.storyT), not to a pattern. A held rung is null in the card and the engine's card answers it
   at that same rung, so the climb never has a hole in it. */
function relwStep(at,pass){
 var g=gripStep(at,pass); if(g)return g;
 var card=(typeof RUN!=='undefined'&&RUN)?RUN.relw:null;
 if(!card||!at||!at.n||!at.ch||RUN.storyT!==card.t)return null;
 var arr=card.lines[at.ch[0]+at.ch[2]]; if(!arr)return null;
 var truth=at.ch[2]==='truth', j=relwRung(pass,RUN.dose), tail=arr[j];
 if(!tail){
  var e={n:at.n,ch:at.ch,line:j,key:at.key}, h=relHead(e);
  return pass>0?{kind:'pass',text:relShort(e,1,h.text),truth:h.truth,at:at,ai:!!h.ai,aitip:h.aitip}
   :{kind:'head',text:h.text,truth:h.truth,at:at,src:h.src,ai:!!h.ai,aitip:h.aitip};}
 return {kind:pass>0?'pass':'head',text:pass>0?relwPassText(truth,tail):relwHeadText(truth,tail),
  truth:truth,at:at,src:'SeaQ, from your story',ai:true,aitip:RELW_TIP};}

/* every line through the door, in the two shapes it is said in; held lines become null. Returns how many
   were held in all, the server's own bad lines (engine/relwrite.js) counted with them. */
function relwVet(card){
 var held=0;
 RELW_CHANS.forEach(function(c){
  var truth=/truth$/.test(c);
  card.lines[c]=card.lines[c].map(function(t){
   if(!t){held++;return null;}
   if(srcLineOk(relwHeadText(truth,t),{kind:'card'})&&srcLineOk(relwPassText(truth,t),{kind:'card'}))return t;
   held++;return null;});});
 card.held=held;
 return held;}

/* what the status bar says when the card's words are used instead, by the word the failure came back as */
function relwWhy(code){
 var tail=' This one uses the card words.';
 if(code==='signedout')return 'Sign in to have your release written.'+tail;
 if(code==='cap')return 'Today\u2019s written releases are used.'+tail;
 if(code==='example')return 'A worked example uses the card words.';
 if(code==='long')return 'This story is too long to write from.'+tail;
 if(code==='invalid')return 'The written release did not pass its checks.'+tail;
 if(code==='net'||code==='timeout')return 'The writer did not answer.'+tail;
 return 'The release could not be written.'+tail;}

function relwBusy(on){
 RELW_BUSY=!!on;
 var b=document.getElementById('strun');
 if(b){b.disabled=!!on; if(on)b.setAttribute('aria-busy','true'); else b.removeAttribute('aria-busy');}
 if(RELW_TICK){clearInterval(RELW_TICK);RELW_TICK=null;}
 if(on){status('Writing your release'); RELW_TICK=setInterval(function(){status('Writing your release');},4000);}}

/* ASK, for a committed story. then(card) is called exactly once with the written card, or null for the
   engine's own; it is never called twice and never skipped, so the press always ends in a release. nodes
   are the addresses picked, entry is the committed story. */
function relwAsk(entry,nodes,then){
 var t=entry&&entry.t;
 var done=function(card,say){then(card); if(say)status(say);};
 if(RELW_BUSY)return;
 if(typeof showOnly==='function'&&showOnly())return done(null,relwWhy('example'));
 if(!t||typeof entry.text!=='string')return done(null,'');
 if(RELW_BY[t])return done(RELW_BY[t],'');
 if(!aiOn())return done(null,'');
 if(typeof authSession!=='function'||!authSession())return done(null,relwWhy('signedout'));
 var b=relwBody('',entry.text,nodes);
 if(!b.ok)return done(null,b.why==='long'?relwWhy('long'):'');
 relwBusy(true);
 authReleaseWrite(b.body).then(function(r){
  relwBusy(false);
  if(!r.ok)return done(null,relwWhy(r.code));
  var rd=relwRead(r.body);
  if(!rd.ok)return done(null,relwWhy('invalid'));
  var card=rd.card; card.t=t;
  var held=relwVet(card);
  if(!relwCount(card))return done(null,'Every written line was held by the check. This one uses the card words.');
  RELW_BY[t]=card;
  done(card,held?held+' written '+(held===1?'line was':'lines were')+' held by the check. The card\u2019s own words stand in.':'');});}

/* ============================================================
   LETTING GO OF THE GRIP, the page half. 31 December (engine/grip.js).
   ============================================================ */
function gripRun(){return (typeof RUN!=='undefined'&&RUN&&RUN.relw&&RUN.relw.grip)?RUN.relw:null;}
/* what a release calls an address. In a grip release the person is never shown
   the word Addiction over their own name: it is Letting go of the grip */
function relName(n){return gripRun()&&n&&n.i===GRIP_NODE?GRIP_NAME:String((n&&n.k)||'');}
/* the results read the run's own log, whose name stays the catalog's for the ledgers: only what is drawn changes */
function relLogName(x){return gripRun()&&x.node===GRIP_NODE?GRIP_NAME:addrNow(x.name);}
/* THE LINE AT A STEP OF THE ADDICTION ADDRESS, in any release, after a written
   card that has the story (that one is not a named grip, or it would not have
   been written). A release of other things that carries this address names no
   thing, so the ladder says "it". No run survives a reload to need the thing
   again: relResume presses End on it and draws nothing. */
var GRIP_PLAIN=null;
function gripStep(at,pass){
 if(!at||!at.n||!at.ch||at.n.i!==GRIP_NODE)return null;
 var card=gripRun();
 if(!card&&RUN.relw&&RUN.storyT===RUN.relw.t)return null;
 if(!card){if(!GRIP_PLAIN){GRIP_PLAIN=gripCard('it'); relwVet(GRIP_PLAIN);} card=GRIP_PLAIN;}
 var truth=at.ch[2]==='truth', tail=card.lines[at.ch[0]+at.ch[2]][gripRung(pass,RUN.dose,at.ch[0])];
 if(!tail)return null;
 return {kind:pass>0?'pass':'head',text:pass>0?relwPassText(truth,tail):relwHeadText(truth,tail),
  truth:truth,at:at,src:GRIP_NAME,ai:false};}
/* BOTH DOORS OPEN THIS, on the Addiction address alone, on the welcome, where
   Begin is the person's yes. total is the door's Patterns figure, which is the
   release lines: half a side, the reframe mirrors it, and never under five a
   side so all five words are said. from is relPick's own (story_t or entry). */
function gripOpen(thing,total,from){
 var size=REL_DOSES.indexOf(total)>=0?total:REL_DOSES[REL_DOSES.length-1];
 relPick([GRIP_NODE],Object.assign({size:size},from||{}));
 if(!RUN.open)return false;
 var card=gripCard(thing); relwVet(card); RUN.relw=card;
 if(!(RUN.plan||[]).length){relRender(); return true;}
 RUN.dose=Math.max(GRIP_FLOOR,relwDose(size));
 if(typeof showOnly==='function'&&showOnly()){
  RUN.phase='welcome';RUN.line=0;RUN.idx=0;RUN.pass=0;RUN.halted=false;RUN.paused=false;
  relRender();return true;}
 relBegin();
 return true;}
