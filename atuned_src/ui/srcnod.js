/* ============================================================
   THE FIRST SOUND IS LOCAL, 18 December. His ruling: Source AI must feel
   near instant, "as instantaneous as" a chat assistant, and on his own
   device a reply came seven to ten seconds after he stopped. Measured live
   that day (tools/talkvoice.js, 20 turns): the model alone is 1.7 to 2.0
   seconds and first sound 3.2 seconds typical after the speech service's
   final, so no tuning of the reply reaches the target. This is the other
   half: the moment a spoken turn lands, Source AI says one short word it
   already holds, and the real reply follows.

   WHAT IS SAID. The casual acknowledgements, SRC_HEARD in ui/storyui.js,
   in the voice the person chose, never the same one twice running. They
   were a set of their own here ("Okay.", "I see.", "I'm with you.") until
   the casual ruling of 19 December gave SRC_HEARD the plain lines a friend
   says, and two sets of acknowledgements is two voices for one move: this
   is now that list, by reference, so a line changed there is changed here.
   "Mm-hm." was tried first and is not here: the voice service returned a
   clip with nothing in it (loudest sample -54 dB, measured), so a line is
   kept only once its own audio is checked to carry sound (sndClipLead,
   ui/sound.js). Every line still passes srcLineOk at the moment it would
   be said, the same door every spoken line passes.

   WHERE THE AUDIO COMES FROM. The voice route, once per device and voice,
   after Talk is pressed and never on a turn's own path; kept in this
   browser (SRC_NOD_KEY) so later visits fetch nothing. Not embedded in the
   file: the packed download sits a few kilobytes under the owner's
   2,000,000 byte ruling, and a clip per line per voice would cross it.
   The visit's kept voice lines (SRC_VOICE_KEEP, ui/storyui.js, 19 December)
   are the same audio under the same key, voice, peer_brief and the exact
   words, because a device reply that is one of these lines is asked for in
   that style: so a clip already kept is not fetched again, and every clip
   held here is put in the keep, and the reply "Got it." plays with no
   request either. The keep is memory and goes on sign out; this browser's
   copy is fixed words, never a person's own, so it may stay. Not the browser's
   own speech: the voice is the only voice, and a second, different voice
   saying "Okay" ahead of the real one is the canned sound this must not
   have. The service pads a clip with up to a second of silence before the
   word (measured 0.05 to 1.0 s on the twelve clips), so each is played from
   its first sound, read once off its own samples.

   WHEN IT IS NOT SAID. A safety turn (the safety line is the first and only
   thing spoken), venting or listen only, Move on, an intent or a greeting
   that has its own short answer, a turn of fewer than three words, a typed
   turn, Talk off or pressed off, Source AI already speaking, a line said in
   the last few seconds, a copy that may not reach the voice, a record that
   is not this person's. Nothing is printed: it is a sound and not a line in
   the thread, so no caption is added anywhere.

   IT DOES NOT CLOSE THE MICROPHONE. A full line holds the recording
   (stHush), which aborts it and starts it again. For a word this short that
   would cost a restart and make the person unheard for a second, in a
   pause where they may simply carry on. So the recording stays open and
   what it hears of this word is dropped by its words (srcNodHeard), only
   while it plays and SRC_NOD_ECHO_MS after.
   ============================================================ */
var SRC_NOD_LINES=SRC_HEARD;
/* ack1 held three clips by position, so a list that changed under it would
   have played "Got it." for "I see."; ack2 carries each clip's own words */
var SRC_NOD_KEY='source.ack3.';
var SRC_NOD_ECHO_MS=1500;
/* no second acknowledgement inside this long after one: two turns in quick
   succession are one moment, and "Okay. Got it." is chatter */
/* 20000, was 4000, 21 December: at 4 s a clip played on nearly every turn of a
   spoken conversation and was followed by the reply's own wait, so the owner
   heard "Okay." then dead air, every time. Now one nod, then none for twenty
   seconds, so it marks a long silence and not every turn. It never starts while the
   reply is speaking, srcNodWhyNot's 'busy'. */
var SRC_NOD_GAP_MS=20000;
var SRC_NOD={voice:'', clips:null, loading:0, el:null, said:'', wait:0, at:0, endAt:0, last:-1, log:[], why:{}};
function srcNodVoice(){
 var v=(typeof CURP!=='undefined'&&CURP&&CURP.ui&&CURP.ui.voiceName)||'marin';
 return ['marin','cedar','coral','sage'].indexOf(v)>=0?v:'marin';}
function srcNodRead(v){
 try{localStorage.removeItem('source.ack1.'+v);localStorage.removeItem('source.ack2.'+v);}catch(e){}
 try{var o=JSON.parse(localStorage.getItem(SRC_NOD_KEY+v)||'null');
  if(o&&Array.isArray(o.c)&&o.c.length===SRC_NOD_LINES.length&&
   o.c.every(function(x,i){return !x||x.t===SRC_NOD_LINES[i];}))return o.c;}catch(e){}
 return null;}
/* a clip into the visit's keep, only while it is still the voice it was made in */
function srcNodKeep(v,line,blob){
 if(srcNodVoice()===v&&typeof srcVoiceKeepPut==='function')try{srcVoiceKeepPut(line,'peer_brief',blob);}catch(e){}}
function srcNodB64(buf){var u=new Uint8Array(buf),s='';for(var i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s);}
function srcNodBlob(b64){var s=atob(b64),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Blob([u],{type:'audio/mpeg'});}
/* the clips for this voice made into ready elements, each parked at its
   first sound, so a turn only has to press play */
function srcNodMountOne(v,i,x){
 if(!x||!x.b)return null;
 var blob, a; try{blob=srcNodBlob(x.b); a=new Audio(URL.createObjectURL(blob));}catch(e){return null;}
 srcNodKeep(v,SRC_NOD_LINES[i],blob);
 a.preload='auto';
 if(typeof sndDuckEl==='function')try{sndDuckEl(a);}catch(e){}
 var park=function(){try{a.currentTime=x.l||0;}catch(e){}};
 if(a.readyState>=1)park(); else a.addEventListener('loadedmetadata',park,{once:true});
 try{a.load();}catch(e){}
 return {a:a,l:x.l||0};}
function srcNodMount(v,c){
 SRC_NOD.voice=v; SRC_NOD.clips=c.map(function(x,i){return srcNodMountOne(v,i,x);});}
/* Talk was pressed: have the clips for this voice ready before the first
   turn. From this browser when it holds them, else from the voice route,
   one line at a time and after the greeting's own request, and only a clip
   that carries sound is kept. */
function srcNodWarm(){
 var v=srcNodVoice();
 if(typeof srcReactWarm==='function')srcReactWarm();
 if(typeof srcMmWarm==='function')srcMmWarm();
 if(SRC_NOD.voice===v&&SRC_NOD.clips&&SRC_NOD.clips.some(Boolean))return;
 var held=srcNodRead(v); if(held){srcNodMount(v,held);return;}
 if(SRC_NOD.loading||typeof authVoice!=='function'||srcVoiceWhyNot())return;
 /* A GATE'S STAND-IN VOICE IS NOT ASKED FOR CLIPS unless the gate says so
    (window.SRC_NOD_STANDIN, read the way SRC_VOICE_STANDIN is): every gate
    that counts what is asked of the voice after a press would count these
    three, which are not a reply to anything. tests/talkack.js sets it. */
 if(SRC_VOICE_STANDIN&&!(typeof window!=='undefined'&&window.SRC_NOD_STANDIN===true))return;
 /* 19 December, speed: all six asked for at once, a moment after the
    greeting's own request, and each mounted the moment it arrives, so the
    first turn on a new device can already have one. Used to be one at a
    time after 1.2 s, with none used until all six were in. */
 var mine=++SRC_NOD.loading, N=SRC_NOD_LINES.length, got=[], left=N;
 for(var g=0;g<N;g++)got.push(null);
 SRC_NOD.voice=v; SRC_NOD.clips=got.slice();
 var one=function(i){
  var line=SRC_NOD_LINES[i];
  var kept=srcNodVoice()===v&&typeof srcVoiceKeepGet==='function'?srcVoiceKeepGet(line,'peer_brief'):null;
  Promise.resolve(kept?{ok:true,blob:kept}:authVoice(line,'peer_brief',v)).then(function(r){
   if(!r||!r.ok||!r.blob)return null;
   return r.blob.arrayBuffer().then(function(buf){
    return Promise.resolve(typeof sndClipLead==='function'?sndClipLead(buf.slice(0)):null).then(function(m){
     return m&&m.sound?{t:line,b:srcNodB64(buf),l:m.lead}:null;});});
  }).catch(function(){return null;}).then(function(x){
   if(mine!==SRC_NOD.loading)return;
   got[i]=x||null;
   if(x&&srcNodVoice()===v&&SRC_NOD.voice===v&&SRC_NOD.clips)SRC_NOD.clips[i]=srcNodMountOne(v,i,x);
   if(--left>0)return;
   SRC_NOD.loading=0;
   if(got.some(Boolean))try{localStorage.setItem(SRC_NOD_KEY+v,JSON.stringify({c:got}));}catch(e){}});};
 setTimeout(function(){if(mine!==SRC_NOD.loading)return;for(var i=0;i<N;i++)one(i);},300);}
function srcNodStop(){
 clearTimeout(SRC_NOD.wait); SRC_NOD.wait=0;
 var a=SRC_NOD.el; SRC_NOD.el=null;
 if(a){SRC_NOD.endAt=performance.now();try{a.onended=null;a.pause();}catch(e){}}}
/* whether what the recogniser handed in is this word coming back through
   the microphone: every word of it is one of the line's, while the line
   plays and a moment after. A person's own sentence carries words of its own
   and is never this. */
function srcNodHeard(t){
 if(!SRC_NOD.said)return false;
 if(!SRC_NOD.el&&!(SRC_NOD.endAt&&performance.now()-SRC_NOD.endAt<SRC_NOD_ECHO_MS))return false;
 var a=normMap(String(t||'')).s.trim(), b=' '+normMap(SRC_NOD.said).s.trim()+' ';
 if(!a)return false;
 return a.split(' ').every(function(w){return b.indexOf(' '+w+' ')>=0;});}
/* '' when an acknowledgement may be said for this spoken turn, else why
   not, as a stable code. Read after the turn has landed, so venting, Move
   on and the safety door already reflect it. */
/* ONLY AFTER A LONG TURN, 22 December. One turn in three (21 December) was
   still a beat on a schedule, and the owner's second recording heard a canned
   "Okay." after short answers where a person says nothing. A nod now marks a
   long stretch of telling: speech over 8 seconds or over 25 words. Never right
   after he asked a question, where the next sound he expects is the answer. */
function srcNodAskedQ(t){
 return /[?]/.test(t)||/^(?:what|why|how|when|where|who|whom|whose|which|can|could|do|does|did|will|would|should|shall|may|might|isn't|aren't|don't|doesn't|have|has|am|are|is)\b/i.test(String(t||'').trim());}
var SRC_NOD_LONG_MS=8000, SRC_NOD_LONG_WORDS=25;
function srcNodTurnOk(t,ms){
 if(srcNodAskedQ(t))return false;
 var w=String(t||'').trim().split(/\s+/).filter(Boolean).length;
 if(ms===undefined)ms=SRC_SPEECH_MS;
 return w>SRC_NOD_LONG_WORDS||ms>SRC_NOD_LONG_MS;}
function srcNodWhyNot(v){
 var t=String(v||'').trim();
 if(srcSafe(t)||stSafe())return 'safe';
 if(!ST_WANT_LISTEN||!ST_LISTEN||STV.typed||!STV.chat||!stMine())return 'off';
 if(SRC_VENT||SRC_LISTEN_PAUSE||SRC_PASSED)return 'quiet';
 if(srcIntent(t)||srcAct(t))return 'act';
 /* 25 December, seen on the page: "I hear you." over a sentence left on "and
    then", and "Okay." to a dying father. Neither is a turn to mark: the ring is
    the sign there (cqPauseMs, cqcHurts, engine/cqconduct.js) */
 if(cqPauseMs(t)===CQ_PAUSE.open)return 'open';
 if(cqcHurts(t))return 'hurt';
 /* 19 December: two words is a turn worth a nod (greetings and the like are
    'act' above, with their own short answer); one word is not */
 if(normMap(t).s.trim().split(' ').filter(Boolean).length<2)return 'short';
 if(SRC_VOICE.el||ST_HUSH||SRC_NOD.el)return 'busy';
 if(SRC_NOD.at&&performance.now()-SRC_NOD.at<SRC_NOD_GAP_MS)return 'recent';
 if(!srcNodTurnOk(t))return srcNodAskedQ(t)?'question':'turn';
 if(srcVoiceWhyNot()||typeof authVoice!=='function')return 'origin';
 if(!SRC_NOD.clips||SRC_NOD.voice!==srcNodVoice())return 'cold';
 return '';}
/* the line for this turn: never the last one said, and of the others the
   one said longest ago, so a conversation does not settle into one word.
   With six lines and the last two left out, rotating by turn number alone
   measured "Okay.", "I hear you." and back again for six turns running.
   AND NOT THE REPLY'S OWN WORD. Since the lines are SRC_HEARD, a device
   reply can be one of them, and "Okay." then "Okay." is a stammer. The
   reply is either on the thread already (a device move lands with the
   turn) or will be srcPick's choice from SRC_HEARD, the first line not yet
   said in this conversation, so both are left out while anything else is
   left. */
function srcNodPick(){
 var c=SRC_NOD.clips||[], ids=[], avoid=[];
 try{var row=SRC_CHAT[SRC_CHAT.length-1]; if(row&&row.w==='src')avoid.push(row.q);
  avoid.push(srcPick(SRC_HEARD,srcSaidBefore()));}catch(e){}
 for(var k=0;k<SRC_NOD_LINES.length;k++)if(c[k]&&k!==SRC_NOD.last)ids.push(k);
 var clear=ids.filter(function(k){return avoid.indexOf(SRC_NOD_LINES[k])<0;});
 if(clear.length)ids=clear;
 if(!ids.length)return -1;
 var age=function(k){return SRC_NOD.log.lastIndexOf(SRC_NOD_LINES[k]);};
 var least=Math.min.apply(null,ids.map(age));
 ids=ids.filter(function(k){return age(k)===least;});
 return ids[(SRC_TIMING.n+SRC_NOD.log.length)%ids.length];}
/* the turn just made turned quiet, or became a safety turn: the nod that
   went out ahead of it (speed, 19 December) stops */
function srcNodAfter(played){
 if(typeof srcReactHush==='function'&&(SRC_VENT||SRC_LISTEN_PAUSE||SRC_PASSED||stSafe())){clearTimeout(SRC_REACT.wait); srcReactHush(); if(SRC_NOD.react)srcNodStop();}
 if(played&&(SRC_VENT||SRC_LISTEN_PAUSE||SRC_PASSED||stSafe()))srcNodStop();}
/* AND IT WAITS OUT THE PAUSE LIKE EVERY OTHER SOUND CQ MAKES, 25 December: it
   played 846 ms after the last word of a long telling. Words or a sound that
   come first end the wait, and nothing is said. */
function srcNodSay(v,timing){
 clearTimeout(SRC_NOD.wait);
 /* with the companion on nothing is marked at the end of a turn: the only small sound is the wait's (ui/srcwait.js) */
 if(typeof friendLive==='function'&&friendLive())return false;
 if(typeof srcReactTurn==='function'&&srcReactTurn(v))return true;
 var why=srcNodWhyNot(v), said=ST_SAID_AT, ms=cqPauseMs(v)-(said?performance.now()-said:0);
 if(why||ms<=0)return srcNodPlay(v,timing);
 clearTimeout(SRC_NOD.wait);
 SRC_NOD.wait=setTimeout(function(){
  SRC_NOD.wait=0;
  if(ST_SAID_AT!==said||SRC_SPEECH_AT>said||String(ST_LIVE||'').trim()){SRC_NOD.why.spoke=(SRC_NOD.why.spoke||0)+1; return;}
  /* the reply is written and only waited for the pause: it is the first sound */
  if(SRC_VOICE.heldPeer||SRC_VOICE.el){SRC_NOD.why.busy=(SRC_NOD.why.busy||0)+1; return;}
  srcNodPlay(v,timing);},ms);
 return true;}
function srcNodPlay(v,timing){
 var why=srcNodWhyNot(v), k=why?-1:srcNodPick();
 if(!why&&k<0)why='cold';
 var line=k>=0?SRC_NOD_LINES[k]:'';
 if(!why&&!srcLineOk(line,srcTalkCtx()))why='held';
 if(why){SRC_NOD.why[why]=(SRC_NOD.why[why]||0)+1;return false;}
 var clip=SRC_NOD.clips[k], a=clip.a;
 SRC_NOD.last=k; SRC_NOD.react=false; SRC_NOD.said=line; SRC_NOD.at=performance.now(); SRC_NOD.endAt=0; SRC_NOD.el=a;
 SRC_NOD.log.push(line); if(SRC_NOD.log.length>40)SRC_NOD.log.shift();
 SRC_NOD.why.played=(SRC_NOD.why.played||0)+1; if(typeof talkLog==='function')talkLog('nod',{v:line});
 a.onended=function(){if(SRC_NOD.el===a){SRC_NOD.el=null;SRC_NOD.endAt=performance.now();}
  try{a.currentTime=clip.l;}catch(e){}};
 a.addEventListener('playing',function(){if(SRC_NOD.el===a)srcTimingMark('ackAudio',timing);},{once:true});
 try{if(Math.abs(a.currentTime-clip.l)>0.02)a.currentTime=clip.l;}catch(e){}
 var p; try{p=a.play();}catch(e){srcNodStop();return false;}
 if(p&&p.catch)p.catch(function(){if(SRC_NOD.el===a)srcNodStop();});
 return true;}
