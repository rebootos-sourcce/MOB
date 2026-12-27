/* ============================================================
   REACTIONS, 27 December. The owner said yes to the hmm and the chuckle in
   her own speaking voice, and then to the sound design: a soft suspended
   chord while she thinks, her voice for the laugh and the quip.

   THE VOICE HALF is four short lines in the chosen voice, fetched and kept
   the way the acknowledgements are (ui/srcnod.js), and said in the nod's
   place: a chuckle or a quip only after a turn that was plainly light or
   joking, "Hmm." only on a weighty line that is not a painful one. THE TONE
   HALF is one chord while a reply is slow (sfx 'think', ui/sound.js), or the
   step up that waits where they are weighing a choice (sfx 'weigh'). It stops
   the moment she speaks or they do. The face's own thinking state is its sign
   on screen.

   NEVER on a first telling, a loss, a hurt, a feeling just named, a
   complaint, a no or a safety turn, for either half (srcReactBarred). At
   most one turn in four carries either one. A clip that came back silent or
   failed is left out and nothing is said about it.
   ============================================================ */
var SRC_REACT_KINDS={
 laugh:{line:'Heh.', style:'peer_laugh'},
 quip:{line:'Oh, that\u2019s good.', style:'peer_brief'},
 ponder:{line:'Hmm.', style:'peer_reflect'}};
var SRC_REACT_KEY='source.react1.', SRC_REACT_EVERY=4, SRC_REACT_SLOW_MS=3500, SRC_REACT_DAY=864e5;
var SRC_REACT={turn:0, last:-99, kind:'', voice:'', clips:{}, loading:false, wait:0, slow:0, watch:0, chord:null, why:{}};
var SRC_REACT_JOKE=/\b(?:just kidding|only joking|i'm joking|i am joking|pun intended|no pun)\b/,
    SRC_REACT_LAUGH=/\b(?:ha(?:ha)+|lol|lmao|hilarious|so funny|so silly|cracked (?:me|us) up|cracked up|(?:we|i) (?:all |both |just )?laughed|(?:couldn't|could not) stop laughing)\b/,
    SRC_REACT_CONSIDER=/\b(?:should i|trying to decide|have to decide|need to decide|deciding (?:whether|if|between)|what (?:do|would) you (?:think|do))\b/,
    SRC_REACT_PONDER=/\b(?:i(?:'ve| have) been thinking|i keep wondering|i(?:'ve| have) been wondering|i wonder (?:if|whether|why))\b/;
/* what they said before this turn, newest first */
function srcReactBefore(){
 return SRC_CHAT.filter(function(r){return r.w==='me';}).map(function(r){return String(r.t||'');}).reverse();}
/* '' when this turn may carry a reaction at all, else why not. t is the turn
   and before is what they said ahead of it. */
function srcReactBarred(t,before){
 t=String(t||''); var n=lucNorm(t), prev=srcCqLast();
 if(srcSafe(t)||stSafe())return 'safe';
 if(SRC_VENT||SRC_LISTEN_PAUSE||SRC_PASSED)return 'quiet';
 if(!before.length||CQG_FIRST.test(n))return 'first';
 var rd=lucRead(t,prev);
 if(rd.act||rd.judged||rd.hush||rd.deep||SRC_TOPIC_UPSET.test(t))return 'complaint';
 if(/^\W*(?:no|nope|nah)\b/i.test(t)||SRC_PULL_RX.test(t)||/^(?:no|drop)$/.test(thrAnswer(t)))return 'no';
 if([t].concat(before.slice(0,3)).some(function(x){return cqcHurts(x)||cqgSore(x);})||lucNamed(t,prev))return 'hurt';
 if(srcIntent(t)||srcAct(t))return 'act';
 if(cqPauseMs(t)===CQ_PAUSE.open)return 'open';
 return '';}
/* which voice reaction the words ask for, or '' */
function srcReactKind(t){
 var n=lucNorm(t);
 if(CQG_SOUR.test(n))return '';
 if(SRC_REACT_JOKE.test(n))return 'quip';
 if(SRC_REACT_LAUGH.test(n))return 'laugh';
 if(SRC_REACT_CONSIDER.test(n))return 'consider';
 if(SRC_REACT_PONDER.test(n))return 'ponder';
 return '';}
function srcReactDue(){return SRC_REACT.turn-SRC_REACT.last>=SRC_REACT_EVERY;}
function srcReactCount(why){SRC_REACT.why[why]=(SRC_REACT.why[why]||0)+1;}
/* ---- the clips ---- */
function srcReactRead(v){
 try{var o=JSON.parse(localStorage.getItem(SRC_REACT_KEY+v)||'null'); if(o&&typeof o==='object')return o;}catch(e){}
 return {};}
function srcReactMount(x){
 try{var a=new Audio(URL.createObjectURL(srcNodBlob(x.b)));}catch(e){return null;}
 a.preload='auto';
 if(typeof sndDuckEl==='function')try{sndDuckEl(a);}catch(e){}
 var park=function(){try{a.currentTime=x.l||0;}catch(e){}};
 if(a.readyState>=1)park(); else a.addEventListener('loadedmetadata',park,{once:true});
 try{a.load();}catch(e){}
 return {a:a,l:x.l||0};}
/* one line from the voice route. A server that does not know a style refuses
   it uncharged, and the line is asked for in the light one instead */
function srcReactFetch(k,v){
 var x=SRC_REACT_KINDS[k];
 return Promise.resolve(authVoice(x.line,x.style,v)).then(function(r){
  if(r&&!r.ok&&r.status===400&&x.style!=='peer_brief')return Promise.resolve(authVoice(x.line,'peer_brief',v)).then(function(q){return {r:q,s:'peer_brief'};});
  return {r:r,s:x.style};}).then(function(o){
  if(!o.r||!o.r.ok||!o.r.blob)return null;
  return o.r.blob.arrayBuffer().then(function(buf){
   return Promise.resolve(typeof sndClipLead==='function'?sndClipLead(buf.slice(0)):null).then(function(m){
    return m&&m.sound?{t:x.line,b:srcNodB64(buf),l:m.lead,s:o.s,at:Date.now()}:null;});});
 }).catch(function(){return null;});}
function srcReactWarm(){
 var v=srcNodVoice();
 if(SRC_REACT.voice!==v){SRC_REACT.voice=v; SRC_REACT.clips={};}
 if(SRC_REACT.loading||typeof authVoice!=='function'||srcVoiceWhyNot())return;
 /* a gate's stand-in voice is asked only when the gate says so, as srcNodWarm */
 if(SRC_VOICE_STANDIN&&!(typeof window!=='undefined'&&window.SRC_REACT_STANDIN===true))return;
 var held=srcReactRead(v), want=[];
 Object.keys(SRC_REACT_KINDS).forEach(function(k){
  var h=held[k], x=SRC_REACT_KINDS[k], ok=h&&h.b&&h.t===x.line;
  if(ok&&!SRC_REACT.clips[k])SRC_REACT.clips[k]=srcReactMount(h);
  /* a stand-in style is asked again a day later, for the day the server has the real one */
  if(!ok||h.s!==x.style&&Date.now()-h.at>SRC_REACT_DAY)want.push(k);});
 if(!want.length)return;
 SRC_REACT.loading=true;
 setTimeout(function(){
  Promise.all(want.map(function(k){return srcReactFetch(k,v).then(function(c){
   if(!c||srcNodVoice()!==v)return;
   held[k]=c; SRC_REACT.clips[k]=srcReactMount(c);});})).then(function(){
   SRC_REACT.loading=false;
   try{localStorage.setItem(SRC_REACT_KEY+v,JSON.stringify(held));}catch(e){}},function(){SRC_REACT.loading=false;});},600);}
/* ---- saying one ---- */
function srcReactPlay(k){
 var clip=SRC_REACT.clips[k], line=SRC_REACT_KINDS[k].line;
 if(!clip||SRC_REACT.voice!==srcNodVoice()){srcReactCount('cold'); return false;}
 if(SRC_VOICE.el||ST_HUSH||SRC_NOD.el){srcReactCount('busy'); return false;}
 var ctx=srcTalkCtx();
 if(!srcLineOk(line,ctx)||cqgHold(line,ctx.last,{turns:srcReactBefore()})){srcReactCount('held'); return false;}
 var a=clip.a;
 SRC_NOD.said=line; SRC_NOD.at=performance.now(); SRC_NOD.endAt=0; SRC_NOD.el=a; SRC_NOD.react=true;
 a.onended=function(){if(SRC_NOD.el===a){SRC_NOD.el=null;SRC_NOD.endAt=performance.now();}
  try{a.currentTime=clip.l;}catch(e){}};
 try{a.currentTime=clip.l;}catch(e){}
 var p; try{p=a.play();}catch(e){srcNodStop(); return false;}
 if(p&&p.catch)p.catch(function(){if(SRC_NOD.el===a)srcNodStop();});
 SRC_REACT.last=SRC_REACT.turn; srcReactCount(k); if(typeof talkLog==='function')talkLog('nod',{v:line});
 return true;}
/* ---- the chord while a reply is slow ---- */
function srcReactHush(){
 clearTimeout(SRC_REACT.slow); clearInterval(SRC_REACT.watch); SRC_REACT.slow=SRC_REACT.watch=0;
 var e=SRC_REACT.chord; SRC_REACT.chord=null;
 if(e)sfxBloomLet(e,0.08);}
function srcReactMoved(said){
 return ST_SAID_AT!==said||SRC_SPEECH_AT>said||!!String(ST_LIVE||'').trim()||!ST_WANT_LISTEN||stSafe()||SRC_VENT||SRC_LISTEN_PAUSE;}
function srcReactSlow(said){
 SRC_REACT.slow=0;
 if(srcReactMoved(said)||!srcReactDue()||SRC_VOICE.el||SRC_NOD.el||!(SRC_MODEL.pending||SRC_VOICE.pendingAbort))return false;
 var tone=SRC_REACT.kind==='consider'?'weigh':'think';
 if(sfx(tone)!==tone)return false;
 SRC_REACT.last=SRC_REACT.turn; SRC_REACT.chord=SFX_BLOOM_LIVE[SFX_BLOOM_LIVE.length-1]||null; srcReactCount(tone);
 var n=0;
 SRC_REACT.watch=setInterval(function(){if(++n>30||SRC_VOICE.el||SRC_NOD.el||srcReactMoved(said))srcReactHush();},100);
 return true;}
/* every spoken turn, from srcNodSay. true when a reaction takes the nod's place */
function srcReactTurn(v){
 SRC_REACT.turn++; srcReactHush(); clearTimeout(SRC_REACT.wait);
 var t=String(v||'').trim(), said=ST_SAID_AT;
 if(!ST_WANT_LISTEN||!ST_LISTEN||STV.typed||!STV.chat||!stMine())return false;
 var why=srcReactBarred(t,srcReactBefore());
 if(why){srcReactCount(why); return false;}
 SRC_REACT.slow=setTimeout(function(){srcReactSlow(said);},SRC_REACT_SLOW_MS);
 var k=SRC_REACT.kind=srcReactKind(t);
 /* a choice being weighed has no line of hers: its sound is the tone, on a slow reply */
 if(!SRC_REACT_KINDS[k]||!srcReactDue()||!SRC_REACT.clips[k])return false;
 /* it waits out the pause like the nod does, and words that come first end it */
 SRC_REACT.wait=setTimeout(function(){
  if(srcReactMoved(said)||SRC_VOICE.heldPeer)return srcReactCount('spoke');
  srcReactPlay(k);},Math.max(0,cqPauseMs(t)-(said?performance.now()-said:0)));
 return true;}
