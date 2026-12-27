/* A REPLY NAMES ITS SUBJECT, 27 December. The owner: "right now the words are there. It's abstract. It has no
   subject in the response... took care of what?" One short piece of what they told, turned to "you", taken from
   their own words only. Nothing clean to take is null and the line stays plain: never a broken sentence. */
var CQS_SMALL=/^(?:a|an|the|i|i'm|i've|i'd|me|my|mine|you|you're|your|he|she|they|it|it's|we|his|her|their|them|him|that|that's|this|these|those|is|are|was|were|be|been|am|do|does|did|have|has|had|not|no|yes|and|or|but|so|because|if|then|than|when|what|who|how|why|where|which|to|of|in|on|at|for|with|from|about|up|out|over|into|by|as|one|some|any|all|more|very|too|just|like|really|there|here|now|today|thing|things|something|anything|happen|happened|happens|feel|feels|felt|feeling|okay|ok|well|yeah|got|get|can|could|would|will|should|again|still|even|also|don't|didn't|can't|won't)$/;
function cqStems(t){
 return String(t||'').toLowerCase().replace(/\u2019/g,"'").replace(/[^a-z' ]+/g,' ').split(' ').filter(function(w){return w&&!CQS_SMALL.test(w);})
  .map(function(w){return w.replace(/'s$/,'').replace(/(?:ing|ed|es|s)$/,'').replace(/([b-df-hj-np-tv-z])\1$/,'$1');});}
/* does the reply name what they told: one word of substance of theirs, said in it */
function cqNames(reply,turn){
 var mine=cqStems(turn);
 return cqStems(reply).some(function(w){return mine.indexOf(w)>=0;});}
var CQS_LEAD=/^(?:(?:and|but|so|well|yeah|yes|no|okay|ok|oh|um+|uh+|er|erm|anyway|anyways|then|also|today|yesterday|tonight|this morning|last night|i mean|you know|i guess|like|basically|honestly|actually|and then|plus|see|look|listen|man|god)\b[ ,]*)+/i;
var CQS_PAST=/\b(?:was|were|did|had|got|went|said|told|took|left|made|gave|came|felt|saw|put|sat|shut|ran|spoke|broke|forgot|lost|found|kept|sent|met|woke|ate|drove|held|quit|began|heard|yelled|[a-z]{2,}[^e\s]ed)\b/i;
function cqSubject(text){return typeof lucStory==='function'?cqSubjectRead(lucStory(text)):cqSubjectRead(text);}
function cqSubjectRead(text){
 var t=String(text||'').replace(/[\u2018\u2019]/g,"'").replace(/["\u201c\u201d]/g,'');
 if(!t.trim()||t.length>600)return null;
 t=t.replace(/(?:,\s*)?\b(?:um+|uh+|erm|sort of|kind of|basically|literally)\b,?/gi,'').replace(/(^|,)\s*(?:you know|i mean)\b,?/gi,'$1').replace(/,\s*like,\s*/gi,' ').replace(/\b(?:just|really|totally|fucking) /gi,'').replace(/\b(\w+)( \1\b)+/gi,'$1').replace(/\.{2,}|\s-+\s|\u2014/g,', ').replace(/\s+/g,' ');
 var parts=t.split(/(?:[.!?;,]+|\b(?:and then|but|because|so|and)\b(?= (?:i|i'm|i've|my|he|she|they|the|we)\b))/i), i;
 /* THE POINT, NOT THE FIRST CLAUSE: what they did or did not do after "and I" or "but I" is usually it */
 var after=/\b(?:and|but)\s+(?:then\s+)?(?=i\b)/i.exec(t);
 if(after&&!/\b(?:every time|whenever)\b/i.test(t))parts=t.slice(after.index+after[0].length).split(/[.!?;,]+/).concat(parts);
 for(i=0;i<parts.length;i++){
  var c=parts[i].trim().replace(CQS_LEAD,'').trim();
  if(!/^(?:I|I'm|I've|My|He|She|They|The|His|Her|Mum|Mom|Dad|People|Everyone|Nobody|Every time|Whenever)\b/i.test(c)&&!/^[A-Z][a-z]+ (?:[a-z]+ed|said|told|is|was|keeps|left|got|took)\b/.test(c))continue;
  if(/\b(?:you|your|we|we're|we've|us|our)\b|\?/i.test(c))continue;
  if(/\b(?:don't know|do not know|not sure|i think|i wonder|i suppose|never ?mind|talk about|want to (?:talk|discuss|tell|say|ask|know)|to discuss|asking me|this app|cq|seaq|kill|suicide|die|died|dead)\b/i.test(c))continue;
  if(/^(?:i'?m|i am) (?:fine|good|okay|ok|alright|here|back|done|listening|ready)\b/i.test(c)||/^i (?:see|mean|know|guess|suppose|agree|disagree|hear)\b/i.test(c)||/^(?:that|it)\b/i.test(c))continue;
  c=c.replace(/ (?:after|before|like) (?:that|this)$/i,'').replace(/ (?:and|but|or|so|because|then|like|though|anyway|or something|and stuff|and everything)$/i,'').replace(/ (?:today|yesterday|again today)$/i,'');
  var n=c.split(' ').length;
  if(n>11){var cut=c.replace(/^(.{12,}?) (?:when|after|before|while|which|who|in front of|even though)\b.*$/i,'$1'); c=cut; n=c.split(' ').length;}
  if(n<3||n>11)continue;
  if(/\b(?:the|a|an|to|of|and|with|my|at|on|for|in|i|is|was|so|that|this|it|very|not|have|had|been|be|about|from|just|get|got)$/i.test(c))continue;
  /* a verdict on themselves is never said back */
  if(/\b(?:idiot|stupid|dumb|failure|worthless|useless|loser|pathetic|broken|burden|crazy|awful person|bad (?:person|mum|mom|dad|friend)|not (?:good )?enough|hate myself|i'?m nothing)\b/i.test(c)||typeof cqgVerdict==='function'&&cqgVerdict(c))continue;
  if(!cqStems(c).length||/\b(?:that|it|this) (?:happened|happens)$/i.test(c))continue;
  c=c.replace(/^((?:every time|whenever)\b.+?)\s+(?=(?:I|I'm|I've|my)\b)/i,'$1, ');
  var low=c.replace(/^(?:My|He|She|They|The|His|Her|People|Everyone|Nobody|Every|Whenever)\b/i,function(w){return w.toLowerCase();}).replace(/\bI(?=\b)/g,'i').replace(/\bMy\b/g,'my').replace(/\bmine\b/g,'yours');
  var you=lucYou(low).replace(/\byou\u2019re not\b/g,'you\u2019re not');
  if(/\b(?:i|me|my)\b/i.test(you))continue;
  return {c:you, n:t.replace(CQS_LEAD,'').trim().split(' ').length, past:CQS_PAST.test(c), pattern:/\b(?:always|every time|whenever|every single time|keep|keeps|never|over and over|all the time)\b/i.test(c)};}
 return null;}
/* ONE SHORT PIECE, NEVER THE WHOLE TURN. The tail that only places it goes (when, where, how long); where nothing
   can go, "you" goes ("Skipped the gym."), or the thing it was about stands alone ("Your birthday."). */
var CQS_TAIL=/\s+(?:last night|this morning|this afternoon|this week|today|yesterday|tonight|again|twice|once more|all (?:week|day|morning|night)|for (?:a|an|\w+) (?:year|week|month|day|hour)s?|on (?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)|in front of \w+|at (?:dinner|lunch|work|midnight|night)|in (?:the )?(?:car|meetings|the meeting)|on the way to \w+|without asking)$/i;
/* {p: the piece} */
function cqPiece(s){
 var c=s.c, m;
 if(s.pattern)return {p:c};
 m=/^(.+?) (?:when|because|while|after|before|even though) .+$/i.exec(c); if(m&&m[1].split(' ').length>=4)c=m[1];
 while(CQS_TAIL.test(c)&&c.replace(CQS_TAIL,'').split(' ').length>=2)c=c.replace(CQS_TAIL,'');
 /* already a part of what they told */
 if(c.split(' ').length<s.n-1&&c.split(' ').length<=9)return {p:c};
 if(/^you(?:\u2019re|\u2019ve)? /i.test(c)){
  if(c===s.c)c=c.replace(/^you(?:\u2019re|\u2019ve)? (?:finally )?/i,'');
  return {p:c.split(' ').length>9?c.split(' ').slice(0,8).join(' ').replace(/ (?:the|a|an|to|of|and|with|your|at|on|for|in)$/i,''):c};}
 if(c!==s.c&&c.split(' ').length<=9)return {p:c};
 /* someone else's act: who and the thing it was about, never the whole of it */
 var who=/^((?:your|the) (?!\w+ing\b)\w+) /i.exec(c), what=/ ((?:your|the|a|an) (?!lot\b|bit\b|way\b)\w+)(?= |$)/i.exec(c);
 if(what)return {p:who&&who[1]!==what[1]?who[1]+' and '+what[1]:what[1]};
 if(who)return {p:who[1]};
 if(/^(?:he|she|they) /i.test(c)&&c.split(' ').length>4)return {p:c.replace(/^\w+ /,'')};
 return {p:''};}
/* the openers and questions turn with what they told, and none runs twice together */
var CQS_SAY={
 sore:{o:['I\u2019m sorry.','Oh\u2026 that\u2019s hard.','Ouch.','That\u2019s a rough one.'],q:['How are you holding up?','What stays with you most?','What was the worst part?','What do you wish had happened?','Where does it leave you?']},
 other:{o:['Oh.','Hm.','Huh.'],q:['How did that land with you?','What did you do next?','What did you want to say?','How did you take it?','Was that expected?']},
 miss:{o:['Ah.','Oh.','Mm.'],q:['What got in the way?','What did you try?','What happens now?','What would have helped?','How much does it matter to you?']},
 own:{o:['Okay.','Right.','Mm.'],q:['What was going on just before?','How was it afterwards?','What made today the day?','What happened next?','What was on your mind then?','How do you feel about it now?']}};
function cqFirst(x){return String(x||'').split(/(?<=[.?!])\s/)[0];}
/* a whole reply that names it: said is the talk's earlier lines, newest last; n turns "often no opener" */
/* said: the talk's earlier replies; earlier: what they said before in THIS talk and nothing else */
function cqCompose(turn,sore,said,n,earlier){
 var s=cqSubject(turn); if(!s)return '';
 var p=cqPiece(s).p, P=p.charAt(0).toUpperCase()+p.slice(1), prev=(said&&said[said.length-1])||'', all=(said||[]).join('\n');
 if(!p)return '';
 /* SHE CAN BRING ONE THING BACK, from this talk only and once: the same person again, or the same thing again,
    checked and never declared */
 var mine=cqStems(s.c), rep=(earlier||[]).some(function(t){var o=cqSubject(t); return !!o&&mine.length>1&&mine.filter(function(w){return cqStems(o.c).indexOf(w)>=0;}).length>=Math.max(2,mine.length-1);});
 if(rep&&!s.pattern&&all.indexOf('Is that a pattern?')<0)return 'That\u2019s come up twice now\u2026 '+P+'. Is that a pattern?';
 var who=/^your (\w+)\b/i.exec(s.c), back=who&&(earlier||[]).some(function(t){return new RegExp('\\bmy '+who[1]+'\\b','i').test(t);})&&all.indexOf('That\u2019s your '+who[1]+' again.')<0?'That\u2019s your '+who[1]+' again.':'';
 if(s.pattern){var f=['Did I hear that right? '+P+'.',P+'. Have I got that right?','So this keeps happening: '+p+'. Is that right?'];
  return f.filter(function(x){return all.indexOf(x.slice(0,14))<0;})[0]||f[(n||0)%f.length];}
 var k=sore?'sore':/^you(?:\u2019ve)? (?:\w+ )?(?:didn\u2019t|couldn\u2019t|can\u2019t|haven\u2019t|won\u2019t|never|missed|failed|forgot)\b/i.test(s.c)?'miss':/^you\b/i.test(s.c)?'own':'other', S=CQS_SAY[k];
 /* each turn starts the list somewhere else, so first turns do not all ask the same thing */
 var at=String(turn).length%S.q.length, Q=S.q.slice(at).concat(S.q.slice(0,at));
 var q=Q.filter(function(x){return all.indexOf(x)<0;}); q=(q.length?q:Q.filter(function(x){return prev.indexOf(x)<0;}))[0];
 var o=sore||(n||0)%3===2?S.o.filter(function(x){return cqFirst(prev)!==x&&all.indexOf(x)<0;})[0]||'':'';
 if(back)return back+' '+P+'. '+q;
 /* heavy: the thing said, then a breath */
 return [o,P+(sore?'\u2026':'.'),q].filter(Boolean).join(' ');}
/* a release named by what they stopped doing, from their own story: "saying yes to everything"; '' when it can not
   be said cleanly, and the feelings the receipt reached are named instead */
var CQS_ING={say:'saying',put:'putting',take:'taking',give:'giving',let:'letting',do:'doing',avoid:'avoiding',check:'checking',apologise:'apologising',apologize:'apologizing',skip:'skipping',work:'working',carry:'carrying',cave:'caving',hide:'hiding',snap:'snapping',shout:'shouting',drink:'drinking',eat:'eating',agree:'agreeing',pretend:'pretending',blame:'blaming',chase:'chasing',worry:'worrying'};
function cqLetGo(text){
 var parts=String(text||'').split(/[.!?;,]+|\b(?:and|but|because)\b/i), i;
 for(i=0;i<parts.length;i++){
  var s=cqSubject(parts[i]); if(!s)continue;
  var m=/^you (?:always |never |just |keep )?([a-z]+)( .+)?$/i.exec(s.c), v=m&&m[1].toLowerCase(); if(!m)continue;
  var ing=/ing$/.test(v)&&/\bkeep /i.test(s.c)?v:CQS_ING[v];
  if(ing)return ing+(m[2]||'').replace(/ when .+$/i,'');}
 return '';}
/* a line that is kept gets the piece put before it */
function cqWithSubject(line,turn,n){
 var s=cqSubject(turn); if(!s||!line||cqNames(line,turn))return line;
 var p=cqPiece(s).p; if(!p)return line;
 var P=p.charAt(0).toUpperCase()+p.slice(1), ss=String(line).match(/[^.!?]+[.!?]*["\u201d]?/g)||[line];
 ss=ss.map(function(x){return x.trim();}).filter(Boolean);
 var q=/\?["\u201d]?$/.test(ss[ss.length-1])?ss.pop():'', lead=ss.join(' ');
 if(s.pattern)return ((/\bsorry\b/i.test(lead)?'I\u2019m sorry. ':'')+'Did I hear that right? '+P+'.').trim();
 return [lead,P+'.',q].filter(Boolean).join(' ');}
