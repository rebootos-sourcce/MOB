/* ============================================================
   WHAT HE JUST SAID, READ BEFORE CQ ANSWERS. 24 December, off the owner's
   recorded talk ("It needs to be fixed"). He said "I'm anxious" and CQ asked
   about apathy; he asked how it lost the thread and got two sentences about
   CQ; he asked for a deeper question and was asked what he meant.

     lucRead      one turn: the feeling he named, the words he took back,
                  whether he is correcting CQ, complaining, or asking to go
                  deeper
     lucHold      why a written reply to that turn may not be said, or ''
     lucLine      what is said instead: his own word and one question
     lucDoubt     two hearings of one sentence, and whether they differ in
                  meaning

   No model. Every list is short and typed, because a held reply costs one
   plain question and a wrong one costs the conversation. A miss falls through
   to what CQ did before. No browser. hostfree.py holds it.
   ============================================================ */
/* one row a feeling: the words that describe a person, then the names of it */
var LUC_FEEL=[
 ['anxious nervous worried worrying uneasy panicked panicking stressed','anxiety worry panic stress'],
 ['afraid scared terrified frightened fearful','fear terror'],['anticipating','anticipation'],
 ['angry furious mad pissed enraged annoyed irritated','anger rage fury irritation'],['frustrated','frustration'],
 ['sad unhappy heartbroken depressed miserable','sadness misery depression'],['grieving','grief'],
 ['ashamed embarrassed humiliated','shame embarrassment humiliation'],['guilty','guilt'],['disgusted','disgust'],
 ['apathetic numb','apathy numbness'],['lonely','loneliness'],['jealous envious','jealousy envy'],['resentful','resentment'],
 ['hopeless','hopelessness despair'],['helpless powerless','helplessness'],['overwhelmed','overwhelm'],
 ['happy joyful','joy happiness'],['excited','excitement'],['proud','pride'],['relieved','relief']], LUC_WORD=null;
function lucFam(w){
 if(!LUC_WORD){LUC_WORD={}; LUC_FEEL.forEach(function(r,i){r.forEach(function(s,k){s.split(' ').forEach(function(x){LUC_WORD[x]={f:i,noun:k===1};});});});}
 return LUC_WORD.hasOwnProperty(w)?LUC_WORD[w]:null;}
function lucNorm(t){return String(t==null?'':t).toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/["\u201c\u201d]/g,'');}
function lucWords(t){return lucNorm(t).replace(/[^a-z0-9' ]+/g,' ').split(/\s+/).filter(Boolean);}
/* the feelings in a turn: whose, and whether he turned it down ("not apathy").
   "My boss was angry" is about the boss: the nearest person before the word decides. */
function lucFeel(text){
 var out=[];
 lucNorm(text).split(/[.!?;,]+|\bbut\b/).forEach(function(part){
  var ws=lucWords(part);
  ws.forEach(function(w,i){
   var f=lucFam(w); if(!f)return;
   var other=false, no=ws.slice(Math.max(0,i-4),i).some(function(x){return /^(?:not|never|no|isn't|wasn't|don't|didn't|ain't)$/.test(x);}), self=ws.length<=3&&!ws.some(function(x){return /^(?:is|was|are|were|you|he|she|they)$/.test(x);});
   for(var j=i-1;j>=0;j--){
    if(/^(?:i|i'm|im|i've|me|myself)$/.test(ws[j])||(ws[j]==='my'&&j===i-1)){self=true;break;}
    if(/^(?:he|she|they|you|it|who|his|her|their|your|my|he's|she's|they're|you're)$/.test(ws[j])){self=false; other=/^(?:he|she|they|who|his|her|their|he's|she's|they're)$/.test(ws[j])||(ws[j]==='your'&&j<i-1); break;}}
   out.push({w:w,f:f.f,noun:f.noun,no:no,self:self,other:other});});});
 return out;}
var LUC_LEAD=/^(?:(?:wow|no|nope|hey|great|good|ok|okay|yeah|yes|well|um|uh|oh|god|god damn it|goddamn it|damn it|damn|wait|hold on|look|listen|but|and|so|cq|sorry|please|actually)\b[, ]*)+/;
var LUC_SMALL=/^(?:a|an|the|um|uh|oh|well|like|just|so|and|to|it|it's|is|that|that's|i|i'm|am|was|of|in|on|at|my|me|you|your|you're|for|with|be|been|are|were|do|did|right|now|really|this|them|they|he|she|him|her|his|or|had|have)$/;
function lucCore(t){return lucWords(t).filter(function(w){return !LUC_SMALL.test(w);});}
var LUC_HOW=/^(?:(?:can you |please )?(?:tell me|explain) )?(?:(?:how|why) (?:do|did|could|would|can|are) (?:you|cq) (?:keep |even |just )?(?:lose|losing|lost)|how you (?:lost|lose)) (?:a|the|your|my) (?:thread|track|place|point)\b|^(?:how|why) did you (?:(?:get|hear) (?:that|it|me|my words?) wrong|miss (?:that|it)|forget(?: (?:that|it|what i said|already))?$|(?:bring|make) (?:that|it) up|jump\b|say (?:that|it)$|change the subject)/;
var LUC_COMPLAIN=/^you (?:should never|should not|shouldn't|just|keep|always|already) (?:lose|lost|losing|forget|forgot|forgetting) (?:a|the|your|my|what)\b|^you(?:'re not| are not| aren't| don't) (?:making|make) (?:any )?sense\b|^you(?:'re| are) (?:so |being |just |fucking |really )*(?:stupid|dumb|useless|way off|not helping)\b|\bthis is about me\b(?! and)|\bnot about you\b|\b(?:stick|stay) with (?:my|me)\b.*\b(?:conversation|story|words)\b/;
/* HE IS UNHAPPY WITH CQ, 24 December, his talk that night: eight turns said so
   and all eight were read as ordinary talk, so the model was never told that
   the turn was about them. Each is about CQ and to CQ, read on a clause of its
   own, so a boss who judged him and "you should know I was adopted" are stories. */
var LUC_JUDGED=/^(?:(?:yikes|ouch|whoa|so|and|but)[, ]+)*(?:(?:did|are|were) you (?:just |really |seriously )?(?:judg(?:e|ing)) me\b|(?:are|did) you (?:just )?(?:call|calling) me\b|you(?:'re| are| were|)? (?:just |so |being )*(?:judg(?:ed|ing) me|judgy|judgmental|judgemental)\b|(?:stop|quit|don't) judg(?:e|ing) me\b|that(?:'s| is| was| sounded| felt)(?: so| really| pretty)? (?:judgy|judgmental|judgemental)\b)/;
var LUC_AT_CQ=/^(?:because |and |so |well )*(?:(?:you should|shouldn't you|aren't you supposed to|you're supposed to|you need to) (?:be asking|ask|have asked|be listening|listen to|have listened to) (?:me|questions|a question)\b|you should (?:automatically|already) (?:know|have known)\b|your intelligence should\b|you (?:don't|do not) (?:need|have) to (?:tell|announce|say|explain)(?: to)?(?: me)? what you(?:'re| are) (?:going to do|gonna do|doing|about to do)\b|you just need to (?:stay|stick) with (?:the|my|that|this) (?:thread|story)\b|you(?:'re| are) just going to say\b|why (?:is it (?:that )?(?:you(?:'re| are) not|you (?:don't|didn't|won't|aren't))|aren't you|are you not|didn't you|don't you|won't you) (?:even |just )?(?:lead|leading|pull|pulling|ask|asking|listen|listening|hear|hearing|follow|following)\b|(?:are you (?:even )?listening|did you (?:even )?(?:hear|listen to) (?:me|what i (?:just )?said)|you(?:'re not| are not| were not| did not| weren't| aren't| didn't| don't) (?:even )?(?:listen|listening|hear|hearing)(?: to)?(?: me| what i)?)\b|(?:please )?pay attention(?: to (?:me|what i(?:'m| am)? ?(?:said|say|saying)?))?$)/;
/* "I said I felt small": he is telling it again because it was missed. His word
   is what goes back to him. */
var LUC_AGAIN=/^i (?:just |already )?(?:said|told you)(?: that)? i (?:(felt|feel|was feeling|am feeling)|was|am|'m)(?: so| really| very| just| pretty)? ([a-z']+)(?:,? (?:dude|man|bro|cq|again|already|okay|ok))*$/;
var LUC_DEEP=/^(?:(?:i (?:just )?(?:need|want|would like)|i'd like|give me|ask me|ask|can you ask(?: me)?|can i (?:have|get)|do you have|got|let's have) (?:for )?(?:a |an |some |something |one )?)?(?:much |way |even )?(?:(?:deeper|better|harder) questions?|(?:something )?deeper)(?: (?:from you|than that|than this|please|now|about (?:that|this|it)))*$|^(?:(?:can|could) (?:you|we) |let's |i (?:want|need) to |let us )?(?:(?:go|dig|get|look) (?:a (?:little |bit )+)?(?:deeper|further|into (?:it|that|this))|dig (?:right )?in)(?: (?:on|into|with) (?:that|this|it))?(?: (?:please|now|than that))*$/;
/* prev is CQ's line before this turn, when there is one: "I didn't say I was
   tired" is a correction when CQ just said tired, and a story when it did not */
function lucRead(text,prev){
 var out={act:'',how:false,deep:false,said:'',judged:false,hush:false,denied:[],feel:[]}, t=lucNorm(text).trim();
 if(!t||/^'/.test(t)||/\b(?:said|told|asked) me (?:that |to )/.test(t))return out;
 if(lucHush(t)){out.hush=true; out.act='complain'; return out;}
 (t.match(/[^.!?;]+[.!?;]*/g)||[]).forEach(function(c,ci,all){
  c=c.replace(/[.!?;]+$/,'').trim().replace(LUC_LEAD,'').trim(); if(!c)return;
  var m;
  if(LUC_JUDGED.test(c)){out.judged=true; out.act=out.act||'complain'; return;}
  if((m=LUC_AGAIN.exec(c.replace(/^i said i'm /,'i said i am ')))&&(m[1]||lucFam(m[2]))&&!/^(?:like|that|as|the|a)$/.test(m[2])){out.act='correct'; out.said=m[2]; return;}
  if(c.split(/,\s*(?:or|and|but|because) /).some(function(x){return LUC_AT_CQ.test(x);})){if(!out.act)out.act='complain'; return;}
  if((m=/^i (?:didn't|did not|never|don't think i) (?:say|said)\b ?(.*)$/.exec(c))){
   var tail=m[1].replace(/ (?:right now|now|today|at all)$/,'').replace(/^that (?=\w)/,''), core=lucCore(tail), p=prev==null?null:lucWords(prev);
   if(/^(?:that|it|this)?$/.test(tail)||(!/^(?:anything|nothing|much|a word|goodbye|sorry|to |it to )/.test(tail)&&(/^(?:it's|it is|i'm|i am)\b/.test(tail)||(p?core.some(function(w){return p.indexOf(w)>=0;}):/^(?:i|it|my|the)\b/.test(tail))))){
    out.act='correct'; out.denied=out.denied.concat(core);}
   return;}
  if(c.split(' ').length<=12&&(m=/^i (?:said|meant) (.+?),? (?:and )?not (.+)$/.exec(c))){
   out.act='correct'; out.said=lucTrim(m[1]); out.denied=out.denied.concat(lucCore(m[2])); return;}
  if(c.split(' ').length<=12&&(m=/^not (.+?), i (?:said|meant) (.+)$/.exec(c))){
   out.act='correct'; out.said=lucTrim(m[2]); out.denied=out.denied.concat(lucCore(m[1])); return;}
  if(/^you (?:got|heard|have) (?:that|it|me|my words?) (?:all )?wrong\b|^you misheard\b/.test(c)){out.act='correct'; return;}
  if(LUC_HOW.test(c)){out.how=true; if(!out.act)out.act='complain'; return;}
  if(LUC_COMPLAIN.test(c)){if(!out.act)out.act='complain'; return;}
  if(LUC_DEEP.test(c))out.deep=true;});
 var fs=lucFeel(text), no={}; fs.forEach(function(x){if(x.no||out.denied.indexOf(x.w)>=0)no[x.f]=1;});
 out.off=no; out.feel=fs.filter(function(x){return x.self&&!no[x.f];}); out.all=fs;
 return out;}
function lucTrim(s){return String(s||'').replace(/[,.!? ]+$/,'').trim();}
/* a word he took back, or two of them side by side, said again by CQ */
function lucDenied(line,denied){
 if(!denied||!denied.length)return false;
 var ws=lucCore(line);
 if(denied.length===1)return ws.indexOf(denied[0])>=0;
 for(var i=0;i+1<denied.length;i++){var k=ws.indexOf(denied[i]); while(k>=0){if(ws[k+1]===denied[i+1])return true; k=ws.indexOf(denied[i],k+1);}}
 return false;}
/* ONE SENTENCE ABOUT CQ AT MOST. Read on every reply for what is plainly an
   account of its own failure, and on every first person sentence when he has
   just corrected it or complained: that turn is about him. */
var LUC_LOST=/\bi (?:(?:have|had|just|must have) )*(?:lost|lose|dropped) (?:the|my|your|our) (?:thread|track|place)\b/;
var LUC_SELF=/\bi (?:(?:have|had|just|kept|keep) )*(?:lost|jumped|pulled|misread|misheard|mixed|made|got|getting|making|dropped|brought|should have|shouldn't have|assumed)\b|\bmy (?:mistake|bad|fault)\b/;
var LUC_VOW=/\bi(?:'ll| will| won't| promise)\b/;
function lucSelf(line,fix){
 var ss=(lucNorm(String(line).replace(/["\u201c][^"\u201d]*["\u201d]/g,' ')).match(/[^.!?]+/g)||[]);
 if(ss.some(function(x){return LUC_LOST.test(x)||(fix&&LUC_VOW.test(x));}))return true;
 return ss.filter(function(x){return LUC_SELF.test(x)||(fix&&/\b(?:i|i'm|i've|i'd|my)\b/.test(x));}).length>1;}
/* WORDS HE NEVER SAID. "You were talking about getting angry at the beavers":
   a sentence that tells him what he said is held when under half of what it
   puts in his mouth is anywhere in his own words. Stems of four letters, so
   "worked" stands on "working". */
function lucPut(line,text){
 var own={}; lucWords(text).forEach(function(w){own[w.slice(0,4)]=1;});
 return (lucNorm(line).match(/[^.!?]+[.!?]*/g)||[]).some(function(x){
  if(/\?\s*$/.test(x))return false;
  var m=/\byou (?:were (?:just )?(?:talking|telling me|saying|speaking)|(?:just )?(?:said|mentioned|told me|brought up))\b(?: about| that)?(.*)$/.exec(x); if(!m)return false;
  var ws=lucCore(m[1]).filter(function(w){return w.length>2&&!/^(?:about|something|earlier|before|here|there|when|what|then|get|getting|got|going)$/.test(w);});
  return ws.length>0&&ws.filter(function(w){return own[w.slice(0,4)];}).length*2<ws.length;});}
/* the feelings he has put on himself in his own words, by family, never one read
   out of a story: the only ones that go to the model as his (srcPersonBriefNow) */
function lucOwnFeels(texts){
 var out={}; (texts||[]).forEach(function(t){lucFeel(t).forEach(function(x){if(x.no)delete out[x.f]; else if(x.self)out[x.f]=1;});}); return out;}
/* CQ MAY TAKE BACK A WORD IT SAID, 24 December. "I guessed shame, and that was
   wrong" was held because he had never said shame, which was the point of it. A
   sentence that owns a word out of CQ's own last line is set aside before the
   two reads below. It has to own it: "you are carrying shame" again does not. */
var LUC_OWN=/\b(?:i (?:just )?(?:guessed|said|made|put|called|shouldn't have|should not have|got)\b|my (?:word|guess|mistake)\b|you (?:never|didn't|did not) sa(?:y|id)\b|i take (?:it|that) back|i take back\b|i(?:'m| am) sorry\b|^sorry\b)/;
function lucBack(line,prev){
 var was=lucWords(prev); if(!was.length)return line;
 return (String(line).match(/[^.!?]+[.!?]*/g)||[]).filter(function(x){
  var n=lucNorm(x).trim(); if(!LUC_OWN.test(n)||/\?\s*$/.test(n)||/\byou(?:'re| are| were| feel| felt| carry| seem| sound)\b/.test(n))return true;
  return !lucFeel(x).length||!lucFeel(x).every(function(f){return was.some(function(w){return w===f.w||(lucFam(w)||{}).f===f.f;});});}).join(' ');}
/* ctx: {last, prev, text}. Pure. Answers {n, why} or null: 17 is a claim about
   him nothing backs, 11 is CQ talking about itself (SRC_LINE_RULE). */
function lucHold(line,ctx){
 var rd=lucRead(ctx.last,ctx.prev), have={}, off=[], said=rd.act?lucBack(line,ctx.prev):line;
 (rd.all||[]).forEach(function(x){if(!rd.off[x.f])have[x.f]=1;});
 /* a feeling put on somebody else, "He sounds proud of you", is not a claim about him */
 lucFeel(said).forEach(function(x){if(x.other)return; if((rd.off||{})[x.f]||(rd.feel.length&&!have[x.f]))off.push(x.w);});
 if(off.length)return {n:17,why:'names a feeling he did not: '+off.join(', ')};
 /* and what he took back earlier in this talk stays taken back, unless he says it himself */
 if((ctx.gone||[]).some(function(g){return !lucDenied(ctx.last,g)&&lucDenied(said,g);}))return {n:17,why:'brings back what he took back'};
 if(rd.act&&lucDenied(said,rd.denied))return {n:17,why:'says again what he said he did not say'};
 /* and a place on his body he has not named, asked or told (srcPlaceGuess, engine/sourceai.js) */
 var at=srcPlaceGuess(line,ctx.text||ctx.last); if(at.length)return {n:17,why:'names a place he did not: '+at.join(', ')};
 if(ctx.text&&lucPut(line,ctx.text))return {n:17,why:'puts words in his mouth'};
 if(lucSelf(line,!!rd.act))return {n:11,why:'more than one sentence about itself'};
 if(rd.deep&&(!/\?/.test(line)||/\bwhat do you mean\b|\bcan you (?:say more|explain|clarify)\b/i.test(line)))return {n:11,why:'asks what he meant when he asked to go deeper'};
 return null;}
/* THE LAYERS, IN HIS ORDER: what it meant to him, what he wanted, what it cost
   him, the first time. ask is said, hint is what the model is aimed at. */
var LUC_LAYER=[{ask:'What did that mean to you?',hint:'what it meant to them'},{ask:'What did you want instead?',hint:'what they wanted'},
 {ask:'What did it cost you?',hint:'what it cost them'},{ask:'When was the first time?',hint:'the first time it happened'}];
/* the last thing HE told it: his newest statement, never a question, a
   correction, a complaint or a request, as one short clause of his own words */
function lucLast(turns){
 for(var i=0;i<(turns||[]).length;i++){
  var t=String(turns[i]||'').replace(/\s+/g,' ').trim(), r=lucRead(t); if(r.act||r.deep||!t)continue;
  var ss=(t.match(/[^.!?]+[.!?]*/g)||[]).filter(function(x){return !/\?\s*$/.test(x)&&!/^\s*(?:what|how|why|when|where|who|can|could|do|does|did|is|are|tell|show|open|ask|hey|hello|hi|thanks|thank)\b/i.test(x)&&(lucCore(x).length>1||lucFeel(x).some(function(f){return f.self&&!f.no;}));});
  if(!ss.length)continue;
  var c=ss[ss.length-1].replace(/[.!?\s]+$/,'').trim();
  if(c.split(' ').length>14){var ps=c.split(/,\s+|\s+(?:because|and then|but)\s+/).filter(function(x){return x.split(' ').length>=3;}); c=ps[ps.length-1]||c;}
  return {t:t,c:c.split(' ').length>14?'':c,feel:r.feel};}
 return null;}
function lucCap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
function lucFeelAsks(x){
 var w=x.w;
 return x.noun?['What is the '+w+' about?','When did the '+w+' start?','What were you doing when the '+w+' came?']:
  ['What are you '+w+' about?','When did you start feeling '+w+'?','What were you doing when you got '+w+'?'];}
/* THE LINE THAT STANDS IN FOR A HELD REPLY, never a stock one. o: {text, prev,
   turns (his earlier turns, newest first), said (CQ's lines), quiet (he asked
   for no questions)}. Answers lines to try, best first.

   WARM, AND ONE BREATH: "Oh, anxious. Got it. What are you anxious about?" and
   never "Anxious. Go on." (the owner on 20 December: "a bit stern"). His words
   are handed back at most one turn in four; between those the question alone
   shows it heard. A correction always gets his word back, that is the repair. */
function lucLine(o){
 var rd=lucRead(o.text,o.prev), all=(o.said||[]), said=all.join('\n'), echo=all.slice(-3).some(function(l){return /[\u201c"]|^(?:oh, )?[a-z]+\. /i.test(l);});
 var fresh=function(a){var b=a.filter(function(q){return said.indexOf(q)<0;}); return b.length?b:a;}, with_=function(l,a){return a.map(function(q){return (l?l+' ':'')+q;});};
 var x=rd.feel[rd.feel.length-1], own=lucLast(o.turns), lead='', back=x?x.w:rd.said;
 if(rd.act==='correct')lead=back?'Oh, '+back+'. Got it.':'Oh, okay, you didn\u2019t say that.';
 else if(rd.judged)lead='It came out that way, and I\u2019m sorry.';
 else if(rd.how)lead='Sorry, I got ahead of you.';
 else if(rd.act)lead='Yeah, fair. This is about you.';
 if(rd.hush)return ['Okay.'];
 if(srcShiftAsk(o.text))return ['Okay. What do you want to talk about?'];
 if(o.quiet)return [lead||(x&&!echo?lucCap(x.w)+'. I hear you.':'I hear you.')];
 if(x)return with_(lead||(echo?'':lucCap(x.w)+'.'),fresh(lucFeelAsks(x)));
 if(rd.said)return [lead+' What happened?'];
 /* he has just been told something about himself: hand him back the floor, and none of it */
 if(rd.judged)return with_(lead,fresh(['What were you about to say?','What do you want to stay on?']));
 var here=rd.act||rd.deep?null:lucLast([o.text]), src=here||own;
 if(!lead&&!rd.deep&&!here)lead='I don\u2019t know that one.';
 if(!src)return rd.act?[lead+' What do you want to talk about?']:rd.deep?['What matters most to you about today?']:[];
 if(rd.act&&src.feel.length&&!src.feel.some(function(f){return rd.off[f.f];}))return with_(lead,fresh(lucFeelAsks(src.feel[src.feel.length-1])));
 var q=fresh((here?['What happened next?','What was that like?']:[]).concat(LUC_LAYER.map(function(l){return l.ask;})));
 /* an earlier thing has to be named or "that" means nothing; the thing he said a second ago does not */
 if(echo&&!here&&rd.act)q=fresh(['What matters most in it for you?','What do you want to stay on?','What happened after that?']);
 else if(src.c&&(!here||!echo))q=with_('You said \u201c'+src.c+'.\u201d',q);
 return with_(lead,q);}
/* the aim of a deeper turn: n is how many layers he has been taken down so far */
function lucAim(turns,n){
 var own=lucLast(turns), l=LUC_LAYER[(n||0)%LUC_LAYER.length];
 return l.hint+(own&&own.c?', about this, in their own words: '+own.c:'');}

/* TWO HEARINGS OF ONE SENTENCE. alts is [{t, c}], the browser's own list, best
   first, c its score or 0 when it gave none. A score of 0 says nothing and is
   never read as a low one. asked is CQ's last line: the hearing that uses its
   words is the one that answers it. */
var LUC_LOW=0.5, LUC_CLOSE=0.15, LUC_SHAKY=0.75;
function lucDiff(a,b){
 var A=lucWords(a), B=lucWords(b), i=0; while(i<A.length&&i<B.length&&A[i]===B[i])i++;
 var x=A.length, y=B.length; while(x>i&&y>i&&A[x-1]===B[y-1]){x--;y--;}
 var p=A.slice(i,x), q=B.slice(i,y), flat=function(w){return w.join('').replace(/'/g,'').replace(/(?:ing|ed|es|s)$/,'');};
 var fill=function(w){return w.filter(function(z){return !/^(?:a|an|the|um|uh|oh|well|like|just|so|and)$/.test(z);});};
 if(flat(fill(p))===flat(fill(q)))return null;
 var pre=i>0&&(p.length<=1&&q.length<=1)&&(p.concat(q).some(function(z){return z.length<=3;})||!p.length||!q.length)?[A[i-1]]:[];
 return {a:pre.concat(p).join(' '),b:pre.concat(q).join(' '),aw:p,bw:q};}
/* A WORD IS ASKED ABOUT ONLY WHEN THE SENTENCE NEEDS IT, 24 December, his talk
   that night. "I felt small" was answered "I, or it?" and "Shut up." was
   answered "Shut, or set?". A small word is never asked about: he can put a
   wrong "he" right, and a lost sentence costs more. Nor is one asked about on a
   turn that is a complaint or tells CQ to stop, by either hearing. Nor when the
   rest of the sentence holds up without it: a feeling, or two words that carry
   something. LUC_THIN are the words that hold nothing up by themselves. */
var LUC_LITTLE=/^(?:i|i'm|i've|i'd|i'll|im|me|my|mine|you|you're|your|he|he's|him|his|she|she's|her|hers|it|it's|its|we|we're|us|our|they|they're|them|their|a|an|the|any|some|this|that|that's|these|those|and|or|so|but|is|was|are|were|am|be|been|to|of|um|uh|oh|well|just|like)$/;
var LUC_THIN=/^(?:what|when|where|who|how|why|which|try|trying|tried|get|getting|got|go|going|goes|went|gone|say|saying|said|do|does|doing|did|done|know|think|want|mean|make|makes|made|making|put|take|took|come|came|thing|things|can|can't|could|couldn't|would|wouldn't|will|won't|don't|didn't|not|no|yes|up|at|out|off|down|back|if|then|about|there|here|again|always|never|because)$/;
var LUC_HUSH=/^(?:(?:please|just|oh|god|cq) )*(?:shut (?:the (?:fuck|hell) )?(?:up|it)|be quiet|quiet|hush|stop|stop it|stop talking|enough)(?: (?:now|please|cq))*$/;
function lucHush(t){return LUC_HUSH.test(lucWords(t).join(' '));}
function lucStands(t,ws){
 if(lucFeel(t).some(function(f){return ws.indexOf(f.w)<0;}))return true;
 var left=lucWords(t); ws.forEach(function(w){var k=left.lastIndexOf(w); if(k>=0)left.splice(k,1);});
 return left.filter(function(w){return !LUC_LITTLE.test(w)&&!LUC_SMALL.test(w)&&!LUC_THIN.test(w);}).length>1;}
function lucDoubt(alts,asked){
 var m=alts&&alts[0]; if(!m||!String(m.t||'').trim())return null;
 if(alts.some(function(x){return lucHush(x.t)||!!lucRead(x.t).act;}))return null;
 var c=typeof m.c==='number'?m.c:0, low=c>0&&c<LUC_LOW, ask=lucWords(asked), hit=function(ws){return ws.some(function(w){return ask.indexOf(w)>=0;});};
 for(var i=1;i<alts.length;i++){
  var o=alts[i], oc=typeof o.c==='number'?o.c:0; if(!String(o.t||'').trim())continue;
  if(!(low||(c>0&&(oc>0?c-oc<=LUC_CLOSE:c<LUC_SHAKY))))continue;
  var d=lucDiff(m.t,o.t); if(!d)continue;
  /* two hearings that part only on a small word agree on the sentence */
  if(d.aw.concat(d.bw).every(function(w){return LUC_LITTLE.test(w);})){low=false; continue;}
  var ha=hit(d.aw), hb=hit(d.bw);
  if(ha&&!hb)return {low:low,alt:low?o.t:''};
  if(hb&&!ha)return {low:low,pick:o.t,alt:low?m.t:''};
  var q=('Did you say '+d.b+'?').replace(/\bi\b/g,'I');
  return {low:low,alt:o.t,ask:d.a&&d.b&&q.split(' ').length<=5&&!lucStands(m.t,d.aw)&&!lucStands(o.t,d.bw)?q:'',a:d.a,b:d.b,aw:d.aw,bw:d.bw,ta:m.t,tb:o.t};}
 return low?{low:true,alt:''}:null;}
/* his answer to "Did you say get at?": the sentence it settles, or ''. The same
   words come off his answer and off what it is held to: the "I" was taken off
   his and left on the sentence, so the sentence said again whole settled nothing. */
function lucDoubtAnswer(text,d){
 var say=lucWords(text).join(' '), cut=function(s){return lucWords(s).filter(function(w){return !/^(?:um|uh|the|i|said|meant|it's|was|yeah|no|yes)$/.test(w);}).join(' ');}, t=cut(text); if(!say||!d)return '';
 if(/^(?:yes|yeah|yep|yup|right|i did|that's right|correct|exactly)(?: (?:i did|that's right|yes))?$/.test(say))return d.tb;
 if(/^(?:no|nope|nah|i didn't|no i didn't)$/.test(say))return d.ta;
 if(!t)return '';
 var is=function(p,ws,full){return [p,ws.join(' '),full].some(function(x){return cut(x)===t;});};
 if(is(d.a,d.aw,d.ta)||/^first(?: one)?$/.test(t))return d.ta;
 if(is(d.b,d.bw,d.tb)||/^(?:second|last|other)(?: one)?$/.test(t))return d.tb;
 return '';}
/* two hearings of one sentence, side by side: case and punctuation aside, and with
   loose, the ways one phrase is written */
function lucHeard(t,loose){
 var v=String(t||'').toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
 if(loose)v=v.replace(/\bgonna\b/g,'going to').replace(/\bwanna\b/g,'want to').replace(/\bgotta\b/g,'got to').replace(/\bkinda\b/g,'kind of').replace(/\bcannot\b/g,"can't").replace(/\bcan not\b/g,"can't")
  .replace(/n't\b/g,' not').replace(/\bca not\b/g,'can not').replace(/'m\b/g,' am').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/\b(it|that|what|he|she|there|who)'s\b/g,'$1 is');
 return v;}
/* THE PHRASE HE CORRECTED IS THROWN AWAY: a thread that carries it goes from the
   ledger (engine/threads.js), so it is never picked up or offered again */
function lucForget(pid,test,own){
 return thrTouch(pid,{own:own},function(s){s.rows=(s.rows||[]).filter(function(r){return !test(r.p);});});}
/* which of his earlier turns a correction takes back: the one that holds the
   words he now says he did not say, or the last one when he says CQ has it wrong */
function lucTaken(text,prev,turns){
 var rd=lucRead(text,prev), out=[]; if(rd.act!=='correct'&&!/^\W*(?:no[, ]+)?(?:i meant\b|actually,? i (?:meant|said)\b|that(?:'s| is) not what i (?:said|meant)\b)/i.test(lucNorm(text)))return out;
 if(rd.denied.length)(turns||[]).forEach(function(t,i){if(lucDenied(t,rd.denied))out.push(i);});
 else if((turns||[]).length&&!rd.said)out.push(0);
 return out;}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{lucRead:lucRead,lucFeel:lucFeel,lucHold:lucHold,lucLine:lucLine,lucLast:lucLast,lucAim:lucAim,lucDoubt:lucDoubt,lucDoubtAnswer:lucDoubtAnswer,lucTaken:lucTaken,lucHush:lucHush,lucOwnFeels:lucOwnFeels,lucForget:lucForget,lucHeard:lucHeard,lucDenied:lucDenied,LUC_LAYER:LUC_LAYER});
