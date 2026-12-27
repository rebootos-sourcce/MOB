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
function cqSubject(text){
 var t=String(text||'').replace(/[\u2018\u2019]/g,"'").replace(/["\u201c\u201d]/g,'');
 if(!t.trim()||t.length>600)return null;
 t=t.replace(/(?:,\s*)?\b(?:um+|uh+|erm|sort of|kind of|basically|literally)\b,?/gi,'').replace(/(^|,)\s*(?:you know|i mean)\b,?/gi,'$1').replace(/,\s*like,\s*/gi,' ').replace(/\b(?:just|really|totally|fucking) /gi,'').replace(/\b(\w+)( \1\b)+/gi,'$1').replace(/\.{2,}|\s-+\s|\u2014/g,', ').replace(/\s+/g,' ');
 var parts=t.split(/(?:[.!?;,]+|\b(?:and then|but|because|so|and)\b(?= (?:i|i'm|i've|my|he|she|they|the|we)\b))/i), i;
 for(i=0;i<parts.length;i++){
  var c=parts[i].trim().replace(CQS_LEAD,'').trim();
  if(!/^(?:I|I'm|I've|My|He|She|They|The|His|Her|Mum|Mom|Dad|People|Everyone|Nobody|Every time|Whenever)\b/i.test(c)&&!/^[A-Z][a-z]+ (?:[a-z]+ed|said|told|is|was|keeps|left|got|took)\b/.test(c))continue;
  if(/\b(?:you|your|we|we're|we've|us|our)\b|\?/i.test(c))continue;
  if(/\b(?:don't know|do not know|not sure|i think|i wonder|i suppose|never ?mind|talk about|want to (?:talk|discuss|tell|say|ask|know)|to discuss|asking me|this app|cq|seaq|kill|suicide|die|died|dead)\b/i.test(c))continue;
  if(/^(?:i'?m|i am) (?:fine|good|okay|ok|alright|here|back|done|listening|ready)\b/i.test(c)||/^i (?:see|mean|know|guess|suppose|agree|disagree|hear)\b/i.test(c)||/^(?:that|it)\b/i.test(c))continue;
  c=c.replace(/ (?:and|but|or|so|because|then|like|though|anyway|or something|and stuff|and everything)$/i,'').replace(/ (?:today|yesterday|again today)$/i,'');
  var n=c.split(' ').length;
  if(n>11){var cut=c.replace(/^(.{12,}?) (?:when|after|before|while|which|who|in front of|even though)\b.*$/i,'$1'); c=cut; n=c.split(' ').length;}
  if(n<3||n>11)continue;
  if(/\b(?:the|a|an|to|of|and|with|my|at|on|for|in|i|is|was|so|that|this|it|very|not|have|had|been|be|about|from|just|get|got)$/i.test(c))continue;
  /* a verdict on themselves is never said back */
  if(/\b(?:idiot|stupid|dumb|failure|worthless|useless|loser|pathetic|broken|burden|crazy|awful person|bad (?:person|mum|mom|dad|friend)|not (?:good )?enough|hate myself|i'?m nothing)\b/i.test(c)||typeof cqgVerdict==='function'&&cqgVerdict(c))continue;
  if(!cqStems(c).length||/\b(?:that|it|this) (?:happened|happens)$/i.test(c))continue;
  var low=c.replace(/^(?:My|He|She|They|The|His|Her|People|Everyone|Nobody|Every|Whenever)\b/i,function(w){return w.toLowerCase();}).replace(/\bI(?=\b)/g,'i').replace(/\bMy\b/g,'my').replace(/\bmine\b/g,'yours');
  var you=lucYou(low).replace(/\byou\u2019re not\b/g,'you\u2019re not');
  if(/\b(?:i|me|my)\b/i.test(you))continue;
  return {c:you, past:CQS_PAST.test(c), pattern:/\b(?:always|every time|every single time|keep|keeps|never|over and over|all the time)\b/i.test(c)};}
 return null;}
/* the line with its subject in it. n turns the form, so no two turns sound alike; a pattern is said and checked */
function cqWithSubject(line,turn,n){
 var s=cqSubject(turn); if(!s||!line||cqNames(line,turn))return line;
 var C=s.c.charAt(0).toUpperCase()+s.c.slice(1), ss=String(line).match(/[^.!?]+[.!?]*["\u201d]?/g)||[line];
 ss=ss.map(function(x){return x.trim();}).filter(Boolean);
 var q=/\?["\u201d]?$/.test(ss[ss.length-1])?ss.pop():'', lead=ss.join(' ');
 if(s.pattern)return ((/\bsorry\b/i.test(lead)?'I\u2019m sorry. ':'')+'Did I hear that right? '+C+'.').trim();
 /* "that" and "it" in the question now have the sentence before them to point at */
 var k=(n||0)%3, mid=k===1?'So '+s.c+'.':C+'.';
 if(k===2&&s.past&&/^what was that like(?: for you)?\?$/i.test(q)){mid='';q='What was it like when '+s.c+'?';}
 return [lead,mid,q].filter(Boolean).join(' ');}
