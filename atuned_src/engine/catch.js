/* ============================================================
   THE MODEL READS THE LINE AND THIS CHECKS IT, 24 December. The owner was
   asked "Can the AI model read each line you say to CQ to spot a painful
   story, with you agreeing before anything is kept?" and answered "Let the
   model read" (DECISIONS.md). The word matcher (engine/sniff.js) caught 15 of
   105 fresh heavy lines: "She introduced everybody except me" has no word in
   it to find. The reply model already gets the words, so its reply may name
   one heavy thing in them. {quote, feeling, kind}.

   THE MODEL IS NEVER TAKEN AT ITS WORD. A catch stands only when the quote is
   in the turn letter for letter and not cut to say the opposite, the turn was
   heard well, the safety reading did not fire on it, and the feeling is one of
   the nine or none. What a turn means is the model's to read: the word lists
   that second guessed it (a question, a request, a correction, good news, a
   feeling that differs from the one named) went on 25 December, the owner:
   "It should be going off meaning and intention, not explicit words." Every
   refusal has a name, so a caller can count them and say nothing.

   WHOSE FEELING IT IS. said is the feeling the person named, and is theirs.
   guess is the model's alone, and is never told to them as a fact, never put
   on the record and never sent back as a note about them. Where the matcher
   read the turn too: the same feeling strengthens it (both), and a different
   one leaves no guess at all.

   WHAT IT CANNOT SEE. "My grandad turned ninety and danced", copied out word
   for word and called heavy, passes. No rule here knows that is a happy line,
   and the person's own yes is what stops it.

   Nothing is kept here. Pure. No browser. tools/cqexam.js holds it on
   tests/fixtures/cqcatch.json.
   ============================================================ */
var CATCH_REVISION='talk-catch-1', CATCH_MAX=200;
var CATCH_KINDS=['happened','belief','person','saying'];
/* two of the app's own nine that people use for each other. The person's word wins */
var CATCH_NEAR={Fear:'Anticipation',Anticipation:'Fear'};
var CATCH_NOT="(?:not|never|no|nobody|no one|nothing|without|hardly|barely|isn't|wasn't|aren't|weren't|don't|doesn't|didn't|won't|wouldn't|can't|cannot|couldn't|ain't|haven't|hasn't|hadn't|shouldn't)";
/* one character for one character, so a place in here is the same place in the words */
function catchLow(t){return String(t==null?'':t).replace(/[\u2018\u2019\u02bc]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/\s/g,' ').replace(/[A-Z]/g,function(c){return c.toLowerCase();});}
/* the quote as the person's own characters, or ''. A name the app took out
   before sending comes back as a word in brackets, and stands for one word
   of theirs, so what is handed on is still what they said. */
function catchFind(turn,quote){
 var low=catchLow(turn), q=catchLow(quote).trim().replace(/^["'\s]+|["'\s.,;:!?\u2026]+$/g,''), W="[a-z0-9\\u00c0-\\u024f]";
 if(!low||!q||q.length>CATCH_MAX||q.split(/\s+/).length<2)return null;
 var esc=function(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s+');};
 var src=q.split(/\[(?:name|email|number|id|account)[^\]]*\]/).map(esc).join('\\S+');
 if(/\[/.test(q.replace(/\[(?:name|email|number|id|account)[^\]]*\]/g,'')))return null;
 var m; try{m=new RegExp('(^|[^a-z0-9\\u00c0-\\u024f])('+src+')(?!'+W+')').exec(low);}catch(e){return null;}
 if(!m)return null;
 var at=m.index+m[1].length, end=at+m[2].length;
 return {at:at,end:end,quote:String(turn).slice(at,end)};}
/* the feelings the person named as theirs: a word on the matcher's own list of
   feeling words, said the way a feeling is said, "I'm so angry", "I felt
   ashamed". "I hate asking for help" and "my mind went blank" name none. */
var CATCH_FELT=/\b(?:i(?:'m| am| was| feel| felt| got| get|'ve been| have been| still feel)|made me|makes me|making me|left me|feeling)(?: (?:feel|just|so|really|very|too|still|completely|absolutely|totally|a bit|a little|kind of|pretty|that|and|more|quite|always|constantly|utterly|fucking|bloody))*\s*$/;
function catchSaid(turn){
 var out=[], low=catchLow(turn), nm=normMap(String(turn==null?'':turn));
 (parseStory(turn).hits||[]).forEach(function(h){
  var f=h&&h.charge&&CHG2FET[h.charge]; if(!f||out.indexOf(f)>=0)return;
  var at=nm.map[h.at]; if(typeof at!=='number')return;
  /* and the second of two, "angry and ashamed" */
  var bef=low.slice(0,at).replace(/\b([a-z]+),? and\s*$/,''), aft=low.slice(at);
  if(CATCH_FELT.test(bef)&&!/^(?:sick|tired) (?:of|and)\b/.test(aft))out.push(f);});
 return out;}
/* and the ones they said it was not: "I'm not angry" */
function catchDenied(turn){
 var out=[], re=new RegExp("\\b"+CATCH_NOT+"\\s+(?:(?:even|really|that|so|at all|feeling|feel|been|being|a bit)\\s+)*([a-z]+)",'g'), low=catchLow(turn), m;
 while((m=re.exec(low)))catchSaid("I'm "+m[1]).forEach(function(f){if(out.indexOf(f)<0)out.push(f);});
 return out;}
/* ONE CATCH. raw is the server's field, o is {turn, sent, mis, safe, example}.
   {ok:true, quote, kind, said, guess, both} or {ok:false, why}. */
function catchTake(raw,o){
 o=o||{}; var no=function(why){return {ok:false,why:why};}, turn=String(o.turn==null?'':o.turn);
 if(!raw||typeof raw!=='object'||typeof raw.quote!=='string'||CATCH_KINDS.indexOf(raw.kind)<0||typeof raw.feeling!=='string')return no('shape');
 var fk=raw.feeling.toLowerCase(), key=fk==='none'?'':({fear:'Fear',anger:'Anger',shame:'Shame',disgust:'Disgust',surprise:'Surprise',sad:'Sad',apathy:'Apathy',shock:'Shock',anticipation:'Anticipation'})[fk];
 if(key===undefined)return no('feeling');
 if(o.example)return no('example');
 if(o.safe||srcSafe(turn))return no('safe');
 if(o.mis)return no('misheard');
 var hit=catchFind(turn,raw.quote); if(!hit)return no('quote');
 /* cut so that it says the opposite: "good enough for her" out of "not good enough for her" */
 if(new RegExp("\\b"+CATCH_NOT+"(?:\\s+[a-z']+){0,1}\\s*$").test(catchLow(turn).slice(0,hit.at).split(/[.!?;,\n]/).pop()))return no('cut');
 /* their word for the feeling beats the model's, and one they said no to is dropped */
 var said=catchSaid(turn), word='';
 if(key&&said.length)word=said.indexOf(key)>=0?key:said.indexOf(CATCH_NEAR[key])>=0?CATCH_NEAR[key]:said[0];
 else if(said.length===1)word=said[0];
 if(key&&!word&&catchDenied(turn).indexOf(key)>=0)key='';
 var read=parseStory(turn).imprints||[], same=read.some(function(x){return x.fetter===key;});
 return {ok:true,quote:hit.quote,kind:raw.kind,said:word,guess:word||!key||read.length&&!same?'':key,both:!!(key&&same)};}
/* THEY HAVE FINISHED, by what they say and nothing else: a turn that is only
   a goodbye, a thank you or a that's it. Anything after it is still a story,
   so "anyway, my dad rang" is never one. */
var CATCH_END=/^(?:(?:ok|okay|right|well|so|yeah|yep|anyway|cool|alright|all right|great|thanks|thank you|cheers|cq|seaq)[, ]*)*(?:anyway|that's (?:it|all|everything|about it|the whole thing|the story)(?: really)?|thanks(?: (?:for listening|a lot|cq))?|thank you(?: for listening)?|cheers|bye|goodbye|see you|good ?night|talk (?:soon|later)|i(?:'ve| have) got to go|i gotta go|i(?:'d| had) better go|that helps?|that helped)(?: (?:cq|seaq|then|now|for now|really|so much))*$/;
function catchClosing(v){return CATCH_END.test(catchLow(v).replace(/[.!\u2026]+/g,',').replace(/[, ]+$/,'').replace(/\s+/g,' ').trim());}
if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{CATCH_REVISION:CATCH_REVISION,CATCH_KINDS:CATCH_KINDS,CATCH_MAX:CATCH_MAX,catchFind:catchFind,catchSaid:catchSaid,catchDenied:catchDenied,catchTake:catchTake,catchClosing:catchClosing});}
