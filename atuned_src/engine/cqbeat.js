/* ============================================================
   WHEN TO TAKE A BEAT, 27 December, the owner: a quiet pause that means something. A scale and not one gap:
   0 for light or practical talk, 1 when something true lands, 2 when it is heavy or new to them, 3 for a loss, the
   thing under everything, and right before a let-go line. After 3 she asks nothing. Only her voice waits: the words are on the screen, the mic is open, and time the model already
   took counts toward the beats and is never added on top. Pure. No document, nothing sent, nothing kept.
   ============================================================ */
/* THE ONE SETTING, to be tuned by ear */
var CQ_BEAT_MS=1000;
var CQ_UNDER_ALL=/\bi(?:'m| am| was)? (?:just )?(?:never |not )(?:good )?enough\b|\bi(?:'m| am) (?:worthless|unlovable|a burden|a failure|nothing|too much|broken)\b|\b(?:nobody|no one) (?:ever )?(?:really )?(?:saw|sees|wanted|wants|loved|loves|chose|chooses) me\b/;
var CQ_BEING=/^(?:(?:just|maybe|honestly|i guess|i think)[, ]+)?(?:(?:not )?being \w+(?: \w+)?|feeling (?:small|invisible|alone|left out|unwanted|unseen)|(?:not )?(?:seen|heard|wanted|chosen|enough)|alone|invisible|abandoned|rejected|left out|unwanted|unloved|left behind)$/;
var CQ_HEAVY=/\b(?:ashamed|scared|terrified|humiliated|heartbroken|hopeless|crying|hate myself)\b/;
var CQ_LETGO=/letting go of believing/i;
var CQ_PRACTICAL=/^\W*(?:can|could|would|will|do|does|did|is|are|what|why|how|when|where|who|which|show|open|run|start|save|delete|go to|stop|wait|tell me|help me|ask me|say|repeat|hi\b|hello|hey\b|thanks|thank you|bye)\b|\?\s*$/;
var CQ_AGAIN=/^\W*(?:(?:can|could) you )?(?:please )?(?:say (?:it|that) again|repeat(?: (?:it|that|the question))?|sorry what|what was that|pardon)(?: please)?\W*$/;
var CQ_YES=/^\W*(?:yes|yeah|yep|that's it|that is it|exactly|true|i am|i do)\b/;
function cqBeatFold(t){return String(t==null?'':t).replace(/[\u2018\u2019]/g,"'").toLowerCase().trim();}
/* o: {prev: her last line, asked: how many of her lines in a row asked, rested: the turn before was a beat}
   -> {n: 0..3, ask: whether a question may follow, why}. Only a loss or the thing under everything (3 beats), a body
   still moving and an unfinished list take the question away: she asks one short one on every other turn. */
function cqBeat(turn,o){
 o=o||{};
 var t=cqBeatFold(turn), bare=t.replace(/[.!,\u2026]+$/,'').trim(), prev=cqBeatFold(o.prev), none={n:0,ask:true,why:''};
 var at=function(n,ask,why){return {n:n,ask:ask,why:why};};
 /* they are part way through: she waits */
 if(/\b(?:i'm not done|not finished|there's more|hold on)\b|:\s*$/.test(t))return {n:1,ask:false,why:'not done yet'};
 /* a complaint about her is answered, never rested on */
 if(!t||CQ_PRACTICAL.test(t)||/\byou(?:'re| are| keep| never| always| do)?\b[^.!?]*\b(?:questions?|asking|ask|listening)\b/.test(t))return none;
 if(typeof cqgLoss==='function'&&cqgLoss(turn))return at(3,false,'a loss');
 if(CQ_UNDER_ALL.test(t))return at(3,false,'the thing under it');
 if(CQ_LETGO.test(prev)&&CQ_YES.test(bare))return at(2,true,'a yes to a let-go line');
 if(CQ_BEING.test(bare))return at(2,true,'something true, in a few words');
 /* something is moving in them: no question until they speak */
 if(/\b(?:something(?:'s| is) (?:moving|shifting|happening|coming up) in my|my \w+ is (?:moving|shifting|shaking|tingling|buzzing))\b/.test(t))return at(2,false,'moving in the body');
 var words=bare.split(/\s+/).length, sore=CQ_HEAVY.test(t)||typeof cqgSore==='function'&&cqgSore(turn);
 if(sore&&words<=8)return at(2,true,'heavy');
 if(typeof cqgGlad==='function'&&cqgGlad(turn))return none;
 if(/(?:\u2026|\.\.\.)$|^(?:i don't know|i dunno)\W*$/.test(String(turn).trim().toLowerCase().replace(/[\u2018\u2019]/g,"'")))return at(1,true,'trailing off');
 /* a light one does not follow a beat: not two in a row unless they stay quiet or heavy, above */
 if(o.rested)return none;
 if(sore)return at(1,true,'heavy, still telling');
 if(/\bmy (?:mum|mom|dad|mother|father|parents)\b/.test(t)&&/\b(?:never|always|used to|would|wanted|said|left|shouted|miss)\b/.test(t))return at(1,true,'about a parent');
 if((o.asked||0)>=3)return at(1,true,'three questions in a row');
 return none;}
/* a question that carries the guess in it: they are to name it, not nod to it */
var CQ_LEADING=/\b(?:that includes|in particular|i(?:'m| am) guessing|i bet|wouldn't you say|isn't it (?:your|really)|would that be your|is (?:it|that) because of your)\b/;
function cqLeading(t){var x=cqBeatFold(t); return /\?\W*$/.test(x)&&CQ_LEADING.test(x);}
/* where a question already written is taken off: only while their body is moving or their list is unfinished. After a
   loss she is told not to ask (ask:false), and one gentle question that still comes is left: the held exam checks ask for it */
function cqBeatQuiet(b){return !!b&&(b.why==='moving in the body'||b.why==='not done yet');}
/* what stands on a beat that asks nothing: their few words back, else a few plain ones */
function cqBeatLine(turn){
 var b=cqBeatFold(turn).replace(/^(?:(?:just|maybe|honestly|i guess|i think)[, ]+)/,'').replace(/[.!,\u2026]+$/,'').trim();
 if(CQ_BEING.test(b)&&!/\b(?:i|my|me)\b/.test(b))return b.charAt(0).toUpperCase()+b.slice(1)+'.';
 return 'Take your time.';}
/* the reply on a beat that asks nothing: its questions go, and what is left stands whole */
function cqBeatCut(line,turn){
 var ss=String(line==null?'':line).match(/[^.!?]+[.!?]*["\u201d]?\s*/g)||[];
 var keep=ss.filter(function(x){return !/\?["\u201d]?\s*$/.test(x);}).map(function(x){return x.trim();}).filter(Boolean).join(' ');
 return keep||cqBeatLine(turn);}
/* WHAT ONLY THE WHOLE TALK CAN CATCH. o: {hers: her lines before this one, said: all their words,
   accepted: they said yes to a let-go line}. Returns why the line is held, or ''. */
var CQ_BODY=/\b(chest|throat|stomach|gut|belly|jaw|shoulders?|neck|back|hips?|heart|head|legs?|hands?|solar plexus)\b/g;
var CQ_OFFER=/\bcreate a protocol\b|\bmake (?:this|that) a release\b/;
var CQ_NOLAND=/^\W*(?:nothing|no\b|nope|not really|not sure|not much|meh|i don't know|i dunno|flat|weird|it doesn't)/;
/* rules 25 and 43: has the picture been agreed? Her check ("is that it", "is it off", "a thread missing") answered
   yes, or a line they tried and said how it felt. turns: [{w:'me'|'src', t}] */
var CQ_PICTURE_ASK=/\bis that it\b|\bis it off\b|\bis (?:a|that a) thread missing\b|\bor is a thread missing\b/;
function cqAgreed(turns){
 var asked=false, yes=false;
 (turns||[]).forEach(function(r){var t=cqBeatFold(r.t);
  if(r.w==='src')asked=CQ_PICTURE_ASK.test(t);
  else{if(asked&&(CQ_YES.test(t)||/^\W*(?:not off|that's right|right|correct)\b/.test(t)))yes=true; asked=false;}});
 return yes||cqLanded(turns)===true;}
/* did the line land: true or false once they answered "How does it feel?", null before that. turns: [{w:'me'|'src', t}] */
function cqLanded(turns){
 var asked=false, out=null;
 (turns||[]).forEach(function(r){var t=cqBeatFold(r.t);
  if(r.w==='src'){if(/\bhow does (?:it|that) feel\b/.test(t))asked=true; else if(/letting go of believing/.test(t))out=null;}
  else if(asked){out=!CQ_NOLAND.test(t)||/\b(?:lighter|relief|relieved)\b/.test(t); asked=false;}});
 return out;}
var CQ_HERO=/\byou(?:'re| are) (?:the |a |an )?(hero|victim|martyr|rescuer|pleaser|perfectionist)\b/;
function cqArc(line,o){
 o=o||{};
 var x=cqBeatFold(line), said=cqBeatFold(o.said), hers=(o.hers||[]).map(cqBeatFold), m;
 if(CQ_LETGO.test(x)&&hers.filter(function(h){return CQ_LETGO.test(h);}).length>=2)return 'a third let-go line';
 if(/\bi know that i am\b|\bwhat would you do instead\b/.test(x)&&!o.accepted)return 'the opposite before their yes';
 if((m=CQ_HERO.exec(x))&&said.indexOf(m[1])<0)return 'a label they have not said';
 /* they try the line out loud before anything is offered, and only a line that landed is offered */
 if(CQ_OFFER.test(x)&&o.landed!==true)return o.landed===false?'an offer for a line that did not land':'an offer before they tried it';
 if(CQ_OFFER.test(x)&&hers.some(function(h){return CQ_OFFER.test(h);}))return 'a second offer';
 /* rule 43: she says what she sees only after three tellings. It counts their turns, not whether they say the same thing */
 if(/\bhere(?:'|\u2019)?s what i see\b/.test(x)&&String(o.said||'').split('\n').filter(function(t){return t.trim().split(/\s+/).length>2;}).length<3)return 'a read before three tellings';
 var places=x.match(CQ_BODY)||[];
 /* "back" is a place only as theirs or hers: coming back is not one */
 for(var i=0;i<places.length;i++){var p=places[i];
  if((p==='back'||p==='head'||p==='heart'||p==='hand'||p==='hands')&&!new RegExp('\\b(?:'+(p==='head'?'your':'your|the')+') '+p+'\\b(?! of)').test(x))continue;
  if(said.indexOf(p.replace(/s$/,''))<0)return 'a body place they did not name';}
 var w=/\b(?:authentic (?:nature|self)|unconditioned)\b/.exec(x); if(w&&said.indexOf(w[0])<0)return 'her own goal words';
 return '';}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{cqBeat:cqBeat,cqBeatLine:cqBeatLine,cqBeatCut:cqBeatCut,cqBeatQuiet:cqBeatQuiet,cqLeading:cqLeading,cqArc:cqArc,cqLanded:cqLanded,cqAgreed:cqAgreed,CQ_BEAT_MS:CQ_BEAT_MS,CQ_AGAIN:CQ_AGAIN,CQ_YES:CQ_YES});
