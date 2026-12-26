/* ============================================================
   CQ CARRIES THE FIRST TURN, 25 December (the first session, lane 4). The
   owner: "What is their first achievement as a full core loop experience?"

   WHY THIS EXISTS. The card in ui/firstturn.js names the next step and a
   person had to press it. Somebody talking to CQ heard "What changed?", gave an
   answer, and was left there: CQ knew the ritual, the release and the avatar
   and never said which one came next, so the one voice in the product stopped
   carrying them at the first join.

   IT DECIDES NOTHING AND WRITES NOTHING. The step is firstNext
   (engine/firstturn.js), asked again at the yes. The yes opens the flow that
   already asks before it saves: the release at its own Start?, the act at the
   ritual setup's Add it?, and the act itself through the Ritual page's own
   press (fsDid). A no is one word and costs nothing.

   ONE QUESTION AT A TIME. CQ says a step when its card is up, and holds it back
   while another question is waiting. "What changed?" is the usual one, so its
   answer carries the step behind it (fhAfter, called by hubHeardChanged).

   THE FIRST SCREEN'S CARD IS NOT SPOKEN. Nobody has touched the page yet, and
   CQ's hello belongs to the first tap.

   AFTER THE THIRD, CQ SAYS IT IS DONE AND STOPS. No more is asked, because the
   turn is closed. Two things may ride behind that line and each has one name:
   fhOffer is the one place a side quest is offered (what is due is the quest
   engine's own answer, and today only the quest page draws it), so the card the
   owner is designing for new things has one function to replace.

   THE TWO OFFERED BACK, once the avatar has been set up in the talk: the
   sentences they agreed with in the quiz, and do they fit. The answer is the
   Achievements page's own (achFit, ui/achievements.js), so it is asked in one
   place or the other and never in both.
   ============================================================ */
var FH={arm:null, did:null};
var FH_SAY={story:'Tell me one true story. Something that happened.',
 release:'Your story is kept. Want to release it?',
 act:'Want to pick one small thing the new you would do?',
 do:'Do it now. Say I did it when it\u2019s done.',
 closed:'That\u2019s one time around. You can stop here.'};
var FH_NEXT=/^(?:so |okay |ok )?(?:what is next(?: for me)?|what now|what (?:do|should|can) i do (?:now|next|first)|what do i do|where do i (?:start|begin)|what is (?:the|my) next step)(?: now)?$/;
var FH_DID=/^(?:yes )?(?:i did it|i've done it|i have done it|i just did it|it is done|did it)(?: now)?$/;
function fhMine(){return fsMine()&&!(typeof stSafe==='function'&&stSafe());}
/* the step to say. A story that reads as nothing has nothing to release, and
   the card already knows that (fsStep) */
function fhStep(){return fhMine()?fsStep():null;}
/* the line for a step, with its question waiting. The act names itself. */
function fhLine(k){
 var line=FH_SAY[k]||''; if(!line)return '';
 if(k==='closed')return line+fhOffer();
 HUB.armed=FH.arm={at:Date.now(),kind:'first',pid:CURP.id,k:k};
 if(k==='do'){var p=fsPlan(); FH.did=p&&{id:p.id,at:Date.now()};}
 return line;}
/* THE ONE PLACE A SIDE QUEST IS OFFERED IN THE FIRST SESSION. Nothing due is
   nothing said. It is on the Avatar page whether it is answered here or not. */
function fhOffer(){
 /* a main quest has its own offer, after this session's card (questWaiting) */
 var x=typeof questWaiting==='function'&&questWaiting(); if(!x||(x.def&&x.def.kind==='main'))return '';
 HUB.armed=FH.arm={at:Date.now(),kind:'first',pid:CURP.id,k:'quest'};
 return ' Something opened. It\u2019s a side quest. Want to see it?';}
/* CALLED AS THE CARD OPENS (fsOpen). Kept in the talk and spoken, and never put
   on the status line, because the card beside it already says the step. */
function fhCard(){
 if(!fhMine()||(HUB.armed&&hubStaged(HUB.armed))||HUB.set||HUB.story)return false;
 var line=fhLine(fhStep()); if(!line)return false;
 if(!srcLineOk(line,{kind:'reading'})){HUB.armed=FH.arm=null; return false;}
 if(typeof talkrHub==='function')talkrHub('',line);
 hubNote(line); stSrcSpeak(line,{kind:'reading',quiet:true});
 return true;}
/* the card was answered by hand, so the same question is not left waiting: a
   yes said later to something else had been taken for this one */
function fhDrop(){FH.arm=null; if(HUB.armed&&HUB.armed.kind==='first')HUB.armed=null;}
/* what follows an answer to "What changed?". Only inside the first turn: a
   person who closed it long ago is told what moved and no more. */
function fhAfter(){
 if(!fhMine()||firstClosed(CURP,Date.now()))return '';
 var line=fhLine(fhStep()); return line?' '+line:'';}
/* the story just kept, at the smallest size, with CQ's own Start? behind it.
   The entry is handed over so the receipt names it (hubTie finds it only by a
   word of the person's, and nobody said one here). */
function fhRelease(){
 var e=((CURP.story&&CURP.story.entries)||[]).slice(-1)[0], t=fsText(), ids=qpgIds(t), b=meterBudget(CURP);
 if(!b.allow||!(b.left>0))return 'No patterns left in your allowance. Nothing has started.';
 if(!ids.length)return 'Nothing on your record is open to release yet.';
 return hubStage({kind:'count',pid:CURP.id,ids:ids,text:t,hint:'',audio:false,story:e?{t:e.t}:null,thr:'',nm:(e&&hubStoryNm(e.text))||hubFeels(ids)},CQ_SIZES[0]);}
/* one act, today. The setup in the talk asks which one and shows it before it
   is added; the day is answered already, so nobody is asked for a week. */
function fhAct(){
 var D=hubSetNow(); if(D.k===undefined&&D.on===undefined)HUB.rit={pid:CURP.id,D:{on:[ritWd(ritToday0())],at:''}};
 return hubSetRit('');}
function fhRun(a){
 var k=a.k==='quest'?'quest':fhStep(); FH.arm=null; HUB.did=undefined;
 if(FS.up)fsClose();
 if(k==='quest')return cqRun({intent:'questshow'}).say;
 if(k==='story')return cqRun({intent:'story',arg:''}).say||FH_SAY.story;
 if(k==='release')return fhRelease();
 if(k==='act')return fhAct();
 if(k==='do')return fhDone();
 return FH_SAY.closed;}
/* I DID IT. The person's own word that it is done, for the act CQ just named. */
function fhDone(){
 var p=fsPlan(); FH.did=null; if(!p)return 'You have no ritual yet.';
 HUB.did=false;
 if(FS.up)fsClose();
 fsDid(p.id);
 var e=ritEntryFor(p,ritToday0()); if(!(e&&ritIsDone(e.x)))return 'That didn\u2019t save. Nothing changed.';
 HUB.did=true; return 'Done. It\u2019s on your record.';}
cqPlug({id:'first',
 asks:[{name:'firstnext',kind:'read',words:function(t){return FH_NEXT.test(t)&&fhStep()&&firstNext(CURP,Date.now())?{arg:''}:null;}},
  {name:'firstdid',kind:'job',words:function(t){var n=FH_DID.test(t)&&fhMine()&&firstNext(CURP,Date.now()); return n&&n.k==='do'?{arg:''}:null;}},
  /* "later" is a no to this question only, while it is the last thing asked */
  {name:'firstlater',kind:'read',words:function(t){return FH.arm&&Date.now()-FH.arm.at<HUB_ARM_MS&&HUBS_STOP.test(t)?{arg:''}:null;}}],
 read:{firstnext:function(){return fhLine(fhStep());},
  firstlater:function(){return fhNo();}},
 job:{first:{run:fhRun,no:fhNo,staged:function(a){return fhMine()&&(a.k==='quest'?!!questWaiting():fhStep()===a.k);}},
  firstdid:{preview:function(){
    var p=fsPlan(); if(!p)return 'You have no ritual yet.';
    if(FH.did&&FH.did.id===p.id&&Date.now()-FH.did.at<HUB_SET_MS)return fhDone();
    HUB.armed={at:Date.now(),kind:'firstdid',pid:CURP.id};
    return 'You did '+ritName(p.steps)+' today?';},
   run:fhDone,no:'Okay. Nothing changed.',staged:function(){return fhMine()&&fhStep()==='do';}}}});
/* the sentences they agreed with, with the one question about them waiting */
function fhArch(){
 if(!fhMine())return '';
 var L=firstArchs(CURP), one=L.length===1; if(!L.length)return '';
 HUB.armed={at:Date.now(),kind:'archfit',pid:CURP.id};
 return ' You agreed with '+(one?'this: ':'these: ')+L.map(function(x){return '\u201c'+x.said.replace(/\.$/,'')+'\u201d';}).join(' And ')+'. '+(one?'Does it':'Do they')+' fit?';}
function fhArchSay(yes){
 var nm=firstArchs(CURP).map(function(x){return x.nm;}); HUB.did=achFit(yes);
 if(S.tab!==TABREAL(TAB.ACHIEVE))achClear();   /* its page is not open, so it is not left drawn */
 return !HUB.did?'That didn\u2019t save. Nothing changed.':yes?'Kept. That\u2019s '+nm.map(function(x){return 'the '+x;}).join(' and ')+'.':'Okay. Those names are off your pages.';}
cqPlug({id:'first',job:{archfit:{run:function(){return fhArchSay(true);},no:function(){return fhArchSay(false);},staged:function(){return fhMine()&&firstArchs(CURP).length>0;}}}});
function fhNo(){FH.arm=null; if(FS.up)fsClose(); return 'Okay. It\u2019s here when you want it.';}
