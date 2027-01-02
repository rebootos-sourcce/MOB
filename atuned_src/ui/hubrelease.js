/* ============================================================
   A RELEASE, HEARD. 28 December, the owner's words, approved for the alpha.

   The first bare press of release says what it is, once, and asks for the
   story. A person with nothing on record is asked for the story too, so
   nobody is told there is nothing open. What they say goes on their story
   the way the Journal's own line does, then SeaQ names it, asks how long and
   starts on a yes (hubQuick, ui/hub.js). Before the yes it says where to
   be; after the run it closes, and after what changed it offers another.

   THE SAFETY CHECK IS NOT HERE AND IS NOT TOUCHED. A safety sentence never
   reaches the hub (srcMicDoor), and is asked again below before a word of it
   is taken as a story. "Once" is kept in this browser, never the record.
   ============================================================ */
var HUB_REL_HELLO='This is a quick release, the heart of At\u00fcned. It comes at a stuck pattern three ways: your own story, sound tuned to where you hold it, and short lines you say back. The lines are built to wake up how you believe, think, feel and act around it, then help your mind digest it. We call that neuroharmonics.';
var HUB_REL_ASK='What\'s the story we\'re releasing?';
var HUB_REL_HELLO_KEY='source.releasehello';
var HUB_REL_PLACE='This is a release. Find a comfortable place and move your awareness inside your body. It\'s neurosomatic, so feel what happens. Say yes when you\'re ready.';
var HUB_REL_DONE='Congratulations, you released these patterns. This is really big. Take a deep breath.';
var HUB_REL_SIT='We\'re going to sit here for 2 to 5 minutes and let the stress response keep running through us.';
var HUB_REL_MORE='Have a great day, or run another session. Run another?';
var HUB_REL_SKIP=/^skip(?: (?:it|that|this|the (?:intro|explanation)))?$/;
var HUB_REL_AGAIN=/^(?:yes )?(?:(?:run|do|start) )?(?:another|one more)(?: (?:one|release|session))?$/;
/* true the first time for this profile. A store that will not hold the mark explains again */
function hrFirst(){
 try{var o=JSON.parse(STORE.get(HUB_REL_HELLO_KEY)||'{}'); if(!o||typeof o!=='object')o={};
  if(o[CURP.id])return false; o[CURP.id]=1; STORE.set(HUB_REL_HELLO_KEY,JSON.stringify(o));}catch(e){}
 return true;}
/* nothing this release could work on, and not because it was all done today */
function hrBare(){return !qpgIds('release').length&&!Object.keys(relDayRead()).length;}
function hrAsk(x,line){return hubSetAsk(Object.assign({k:'rel',step:'story'},x),line||hubLn('rel_ask'));}
/* what a bare ask for a release is answered with before anything is picked, or '' */
function hrOpening(audio,n){
 /* two asks in one breath are answered together, and the explanation is not folded into one */
 if(showOnly()||hubOpenTalk()||HUB.two)return '';
 var b=meterBudget(CURP); if(!b.allow||!(b.left>0))return '';
 if(hrFirst())return hrAsk({audio:!!audio,n:n,hello:true},HUB_REL_HELLO+' '+HUB_REL_ASK);
 return hrBare()?hrAsk({audio:!!audio,n:n}):'';}
/* one turn while the story question is waiting, or the offer of another. True when it was taken */
function hrTake(v,armed){
 var t=hubNorm(v);
 if(armed&&armed.kind==='again'&&hubStaged(armed)&&HUB_REL_AGAIN.test(t)){hubAnswer('confirm',armed); return true;}
 var q=HUB.set; if(armed||!q||q.k!=='rel')return false;
 HUB.set=null;
 if(q.pid!==CURP.id||Date.now()-q.at>HUB_SET_MS||(typeof srcSafe==='function'&&srcSafe(v)))return false;
 var say=function(line){hubSay(line); return true;};
 if(HUB_REL_SKIP.test(t))return say(q.hello&&!hrBare()?hubQuick('',q.audio,q.n,null,true):hrAsk({audio:q.audio,n:q.n}));
 if(HUB_NO.test(t)||HUBS_STOP.test(t))return say('Okay. It\'s here when you want it.');
 if(HUB_YES.test(t))return say(hrAsk(q,'Tell me what happened.'));
 if(HUBS_AGAIN.test(t))return say(hrAsk(q,q.line));
 if(hubIntent(v,{running:hubRunning()}))return false;
 if(HUBS_ASK.test(t))return hubSetOff(q,false,'ask');
 if(hubSmall(v))return say(hrAsk(q));
 var story=(q.told?q.told+' ':'')+String(v).trim(), found=qrFoundFromText(story).length, tries=q.tries||0;
 if(!found&&(tries<2||!qpgIds(story).length))
  return say(hrAsk({audio:q.audio,n:q.n,told:story,tries:tries+1},tries?'What was the feeling in it, fear, anger or something else?':hubSetFit([hubSetPhrase(story)?hubSetQt(hubSetPhrase(story),'your story')+'. '+hubLn('rel_feel'):'',hubLn('rel_feel')])));
 /* NOT PUT ON THE STORY YET. A line added there is a turn of the talk and gets a reply of its own over
    this one, so it is held for the yes, which keeps it (hubStarted, ui/hub.js). A no keeps nothing. */
 var line=hubQuick(story,q.audio,q.n), a=HUB.armed;
 /* a story may come in more than one breath: what follows is added while how long is waiting */
 if(a&&a.kind==='count'){a.story={open:true,words:story}; a.telling=true; if(!a.heard)a.heard=String(v).trim();
  /* named back by the phrase it opened with and the feeling said, as any story is */
  var nm=hubStoryNm(story,true); if(nm){a.nm=hubStoryNm(story); line='That\'s '+nm+'. '+hubHowLong();}}
 return say(line);}
/* more of the same story, said while "How long?" is waiting */
function hrMore(v,armed){
 if(!armed||!armed.telling||String(v).trim().split(/\s+/).length<4||(typeof srcSafe==='function'&&srcSafe(v)))return false;
 armed.story.words+=' '+String(v).trim();
 armed.at=Date.now(); armed.text=qrStoryWords(armed.story.words)||armed.text; HUB.armed=armed; return true;}
/* what follows the answer to what changed: the close, and the offer of one more */
function hrOffer(){
 HUB.armed={at:Date.now(),kind:'again',pid:CURP.id};
 return ' '+HUB_REL_MORE;}
/* the last run's card is still up: it is closed for the next one */
/* the yes to what SeaQ named: now how long. A no asks what instead (hubQuick, ui/hub.js) */
cqPlug({id:'release',job:{relwhat:{staged:function(){return true;},
 run:function(a){HUB.armed=Object.assign({},a,{kind:'count',at:Date.now()}); return 'Okay. '+hubHowLong();},
 no:function(a){return hrAsk({audio:a.audio},'Okay. '+hubLn('rel_ask'));}}}});
cqPlug({id:'release',job:{again:{run:function(){if(hubRunning())relClose(); return hrAsk({});},no:'Okay. Have a great day.',staged:function(){return true;}}}});
