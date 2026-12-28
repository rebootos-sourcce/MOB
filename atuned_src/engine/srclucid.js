/* ============================================================
   WHAT HE JUST SAID, READ BEFORE CQ ANSWERS. 24 December, off the owner's
   recorded talk ("It needs to be fixed"). He said "I'm anxious" and CQ asked
   about apathy; he asked how it lost the thread and got two sentences about
   CQ; he asked for a deeper question and was asked what he meant.

     lucRead      one turn: the feeling he named, the words he took back,
                  whether he is correcting CQ, complaining, or asking to go
                  deeper
     lucNamed     the hard feeling he named in this turn, and the aim it gives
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
/* WHAT HE CALLS IT, 24 December, his own words that night: "You should automatically
   know that it was a thread to pull on... Any negative impression." and "Hesitant
   is a negative impression." These are words a person says about themselves that
   also mean ordinary things (a small flat, a stupid phone), so each is read only
   where the sentence says it of a person: how is f after a feel word alone ("I
   felt small", never "when I was small"), b after a feel word or a form of be,
   get or being. The words on one row are one feeling in its own forms and
   nothing else, because CQ never trades his word for a different one. v marks a
   verdict, which CQ never says back flat: "You said you were stupid". No body
   place hangs off any of them. */
var LUC_HURT=[
 ['f','small'],['f','tiny'],['b','rejected|rejection'],['b','hesitant|hesitating|hesitation|hesitated|hesitate'],['b','unwanted'],['b','hurt'],
 ['bv','stupid'],['bv','dumb'],['bv','foolish'],['bv','like a fool'],['bv','like an idiot'],['bv','pathetic'],['bv','useless'],['bv','worthless'],['bv','weak'],
 ['bv','like a failure'],['bv','like a loser'],['bv','like a coward'],['bv','like a joke'],['bv','inadequate'],['bv','inferior'],['bv','not good enough|not enough'],
 ['b','invisible'],['b','ignored'],['b','unseen'],['b','unheard'],['b','dismissed'],['b','excluded'],['b','left out'],['b','overlooked'],['b','brushed off'],['b','pushed away'],
 ['b','let down'],['b','unloved'],['b','abandoned'],['b','betrayed'],['b','judged'],['b','criticized|criticised'],['b','mocked'],['b','belittled'],['b','disrespected'],['b','unappreciated'],
 ['b','intimidated'],['b','insecure'],['f','awkward'],['b','out of place'],['f','uncomfortable'],['f','exposed'],['f','used'],['f','lost'],['f','stuck'],['f','trapped'],['f','empty'],
 ['f','broken'],['f','alone'],['b','disappointed'],['b','discouraged'],['b','defeated'],['b','upset'],['b','unsure'],
 ['b','mortified'],['b','devastated'],['b','gutted'],['b','crushed'],['bv','like nothing'],['bv','like dirt|like garbage|like trash']], LUC_HURTN=100, LUC_HURTI=null;
var LUC_ADV=/^(?:so|really|very|just|pretty|kind|sort|of|a|bit|little|quite|too|still|all|completely|totally|always|honestly|even|more|like|extremely|super|kinda|suddenly|again|being)$/;
var LUC_FELT=/^(?:feel|felt|feeling|feels)$/, LUC_BE=/^(?:am|i'm|im|was|be|being|been|got|get|getting|were|are|you're|is|he's|she's|they're)$/;
var LUC_NOTME=/^(?:he|she|they|it|who|his|her|their|him|them|he's|she's|they're|it's|that|this|which|there|everything|something|nothing|we|people|everyone|someone|somebody|nobody)$/;
var LUC_GOOD=/^(?:happy|joyful|joy|happiness|excited|excitement|proud|pride|relieved|relief|anticipating|anticipation)$/;
/* each of them in one clause: {w, f, at, n, self, vb, v, bare} */
function lucHurts(ws){
 var out=[];
 if(!LUC_HURTI){LUC_HURTI={}; LUC_HURT.forEach(function(r,i){r[1].split('|').forEach(function(x){var k=x.split(' '); (LUC_HURTI[k[0]]=LUC_HURTI[k[0]]||[]).push({k:k,f:LUC_HURTN+i,how:r[0]});});});}
 for(var i=0;i<ws.length;i++)(LUC_HURTI.hasOwnProperty(ws[i])?LUC_HURTI[ws[i]]:[]).forEach(function(h){
  if(h.k.some(function(x,n){return ws[i+n]!==x;}))return;
  var w=h.k.join(' '), n=h.k.length, aft=ws[i+n]||'', j=i-1, x={w:w,f:h.f,noun:/ion$/.test(w),no:false,other:false,self:false,v:h.how.length>1,vb:'',bare:false,at:i,n:n};
  if(w==='hurt'&&/^(?:my|his|her|their|the|in|on|at|playing|myself|him|them|you)$/.test(aft)&&!(aft==='my'&&ws[i+2]==='feelings'))return;
  if(w==='like nothing'&&aft&&!/^(?:to|and|again|when|because|in)$/.test(aft))return;
  if(w==='used'&&aft==='to'||/^(?:stupid|dumb)$/.test(w)&&/^(?:tired|busy|drunk|late|early|hungry|hot|cold|expensive|long)$/.test(aft))return;
  /* what somebody else called him is theirs: "my mother told me I was weak" */
  if(/\b(?:told|tells|telling|called|calls) me (?:that )?(?:i|i'm|a|so|how)\b|\b(?:he|she|they) (?:said|says|thinks|thought) (?:that )?(?:i|i'm)\b/.test(ws.slice(0,i).join(' '))&&!LUC_FELT.test(ws[i-1])&&!LUC_FELT.test(ws[i-2]||''))return;
  /* the word on its own, or the word being talked about: "Hesitant is a negative impression", "I said hesitant" */
  if(w==='hesitated'||w==='hesitate')x.vb=w;
  else if(w==='hurt'&&/^(?:that|it|this)$/.test(ws[i-1]==='really'||ws[i-1]==='just'?ws[i-2]:ws[i-1])&&(!aft||aft==='me'&&!ws[i+2])&&i<=2){x.self=true; x.vb='hurt'; out.push(x); return;}
  else{
   for(;;){
    while(j>=0&&LUC_ADV.test(ws[j])&&!(ws[j]==='being'))j--;
    if(j>0&&/^(?:and|or)$/.test(ws[j])&&(lucFam(ws[j-1])||LUC_HURTI.hasOwnProperty(ws[j-1])||/^(?:out|down|off|away|loved)$/.test(ws[j-1])))j-=/^(?:out|down|off|away)$/.test(ws[j-1])?3:2; else break;}
   if(j<0){if(aft&&!/^(?:is|was|by|and|because|again|i)$/.test(aft))return; x.self=x.bare=true; out.push(x); return;}
   if(ws[j]==='said'&&/^i$/.test(ws[j-1]||'')){x.self=x.bare=true; out.push(x); return;}
   if(x.noun){if(!/^(?:the|my|of|a|that|this)$/.test(ws[j]))return; x.bare=true;}
   else if(!LUC_FELT.test(ws[j])&&!(w==='hesitating'&&/^(?:kept|keep|started)$/.test(ws[j]))&&!(h.how.charAt(0)==='b'&&LUC_BE.test(ws[j])))return;
   if(w==='hurt'&&/^(?:got|get|getting)$/.test(ws[j]))return;
   x.vb=ws[j];}
  if(/^i'?m$/.test(x.vb))x.self=true;
  else if(!/^(?:you're|he's|she's|they're)$/.test(x.vb)){
   var s=x.vb===w?i-1:j-1;
   while(s>=0&&/^(?:just|really|always|never|still|then|even|also|kind|of|sort|and|or|to|not|don't|didn't|ever|have|had|been|have)$/.test(ws[s]))s--;
   if(s<0){if(x.noun||x.vb==='being'||x.vb==='feeling'||x.vb==='getting'||x.vb==='felt'||x.noun)x.self=true; else return;}
   /* "the room felt small", "my flat feels small": the thing before the word is what it is said of */
   else if(!/^(?:i|i've|i'd|me|you|you've|myself)$/.test(ws[s])&&!/ing$/.test(x.vb)&&!x.noun&&(LUC_NOTME.test(ws[s])||/^(?:the|my|a|an|his|her|their|our|your|this|that|its)$/.test(ws[s-1]||'')))return;
   else for(;s>=0;s--){
    if(/^(?:i|i'm|im|i've|i'd|me|myself)$/.test(ws[s])||(ws[s]==='my'&&s===i-1)){x.self=true; break;}
    if(/^(?:you|you're|you've|your)$/.test(ws[s]))break;
    if(LUC_NOTME.test(ws[s])&&!(ws[s]==='that'||ws[s]==='it'||ws[s]==='this'))return;}
   if(s<0&&x.noun)x.self=true; else if(s<0&&!x.self&&!/ing$/.test(x.vb))return;}
  else if(x.vb!=="you're")return;
  if(x.vb==='feel'&&ws[j-1]==='me'&&ws[j-2]==='made'){x.made=true;}
  x.no=ws.slice(Math.max(0,i-4),i).some(function(z){return /^(?:not|never|no|isn't|wasn't|don't|didn't|ain't)$/.test(z);});
  out.push(x);});
 return out.filter(function(x){return !out.some(function(y){return y!==x&&y.n>x.n&&y.at<=x.at&&y.at+y.n>=x.at+x.n;});});}
function lucNorm(t){return String(t==null?'':t).toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/["\u201c\u201d]/g,'');}
function lucWords(t){return lucNorm(t).replace(/[^a-z0-9' ]+/g,' ').split(/\s+/).filter(Boolean);}
/* the feelings in a turn: whose, and whether he turned it down ("not apathy").
   "My boss was angry" is about the boss: the nearest person before the word decides. */
function lucFeel(text){
 var out=[];
 lucNorm(text).split(/[.!?;,]+|\bbut\b/).forEach(function(part){
  var ws=lucWords(part), here=[];
  ws.forEach(function(w,i){
   var f=lucFam(w); if(!f)return;
   var other=false, no=ws.slice(Math.max(0,i-4),i).some(function(x){return /^(?:not|never|no|isn't|wasn't|don't|didn't|ain't)$/.test(x);}), self=ws.length<=3&&!ws.some(function(x){return /^(?:is|was|are|were|you|he|she|they)$/.test(x);});
   for(var j=i-1;j>=0;j--){
    if(/^(?:i|i'm|im|i've|me|myself)$/.test(ws[j])||(ws[j]==='my'&&j===i-1)){self=true;break;}
    if(/^(?:he|she|they|you|it|who|his|her|their|your|my|he's|she's|they're|you're)$/.test(ws[j])){self=false; other=/^(?:he|she|they|who|his|her|their|he's|she's|they're)$/.test(ws[j])||(ws[j]==='your'&&j<i-1); break;}}
   here.push({w:w,f:f.f,noun:f.noun,no:no,self:self,other:other,at:i,n:1});});
  out=out.concat(here.concat(lucHurts(ws)).sort(function(a,b){return a.at-b.at;}));});
 return out;}
var LUC_LEAD=/^(?:(?:wow|no|nope|hey|great|good|ok|okay|yeah|yes|well|um|uh|oh|god|god damn it|goddamn it|damn it|damn|wait|hold on|look|listen|but|and|so|cq|seaq|sorry|please|actually)\b[, ]*)+/;
var LUC_SMALL=/^(?:a|an|the|um|uh|oh|well|like|just|so|and|to|it|it's|is|that|that's|i|i'm|am|was|of|in|on|at|my|me|you|your|you're|for|with|be|been|are|were|do|did|right|now|really|this|them|they|he|she|him|her|his|or|had|have)$/;
function lucCore(t){return lucWords(t).filter(function(w){return !LUC_SMALL.test(w);});}
var LUC_HOW=/^(?:(?:can you |please )?(?:tell me|explain) )?(?:(?:how|why) (?:do|did|could|would|can|are) (?:you|cq|seaq) (?:keep |even |just )?(?:lose|losing|lost)|how you (?:lost|lose)) (?:a|the|your|my) (?:thread|track|place|point)\b|^(?:how|why) did you (?:(?:get|hear) (?:that|it|me|my words?) wrong|miss (?:that|it)|forget(?: (?:that|it|what i said|already))?$|(?:bring|make) (?:that|it) up|jump\b|say (?:that|it)$|change the subject)/;
var LUC_COMPLAIN=/^you (?:should never|should not|shouldn't|just|keep|always|already) (?:lose|lost|losing|forget|forgot|forgetting) (?:a|the|your|my|what)\b|^you(?:'re not| are not| aren't| don't) (?:making|make) (?:any )?sense\b|^you(?:'re| are) (?:so |being |just |fucking |really )*(?:stupid|dumb|useless|way off|not helping)\b|^you(?:'re not| are not| aren't) (?:getting|understanding) (?:it|me|this|that)$|^you (?:don't|do not) (?:get|understand) me$|^you (?:just |completely |totally )?missed (?:the|my) point$|^you keep asking (?:me )?(?:the )?same (?:thing|question)s?(?: again| over and over)?$|^stop repeating (?:yourself|that|it)$|^i (?:just|already) told you(?: that| this)?$|\bthis is about me\b(?! and)|\bnot about you\b|\b(?:stick|stay) with (?:my|me)\b.*\b(?:conversation|story|words)\b/;
/* HE IS UNHAPPY WITH CQ, 24 December, his talk that night: eight turns said so
   and all eight were read as ordinary talk, so the model was never told that
   the turn was about them. Each is about CQ and to CQ, read on a clause of its
   own, so a boss who judged him and "you should know I was adopted" are stories. */
var LUC_JUDGED=/^(?:(?:yikes|ouch|whoa|so|and|but)[, ]+)*(?:(?:did|are|were) you (?:just |really |seriously )?(?:judg(?:e|ing)) me\b|(?:are|did) you (?:just )?(?:call|calling) me\b|you just called me\b|you(?:'re| are| were|)? (?:just |so |being )*(?:judg(?:ed|ing) me|judgy|judgmental|judgemental)\b|(?:stop|quit|don't) judg(?:e|ing) me\b|that(?:'s| is| was| sounded| felt)(?: so| really| pretty)? (?:judgy|judgmental|judgemental)\b)/;
var LUC_AT_CQ=/^(?:because |and |so |well )*(?:(?:you should|shouldn't you|aren't you supposed to|you're supposed to|you need to) (?:be asking|ask|have asked|be listening|listen to|have listened to) (?:me|questions|a question)\b|you should (?:automatically|already) (?:know|have known)\b|your intelligence should\b|you (?:don't|do not) (?:need|have) to (?:tell|announce|say|explain)(?: to)?(?: me)? what you(?:'re| are) (?:going to do|gonna do|doing|about to do)\b|you just need to (?:stay|stick) with (?:the|my|that|this) (?:thread|story)\b|you(?:'re| are) just going to say\b|why (?:is it (?:that )?(?:you(?:'re| are) not|you (?:don't|didn't|won't|aren't))|aren't you|are you not|didn't you|don't you|won't you) (?:even |just )?(?:lead|leading|pull|pulling|ask|asking|listen|listening|hear|hearing|follow|following)\b|(?:are you (?:even )?(?:listening|hearing me)|did you (?:even )?(?:hear|listen to) (?:me|what i (?:just )?said)|you(?:'re not| are not| were not| did not| weren't| aren't| didn't| don't) (?:even )?(?:listen|listening|hear|hearing)(?: to)?(?: me| what i)?)\b|(?:please )?pay attention(?: to (?:me|what i(?:'m| am)? ?(?:said|say|saying)?))?$)/;
/* "I said I felt small": he is telling it again because it was missed. His word
   is what goes back to him. */
var LUC_AGAIN=/^i (?:just |already )?(?:said|told you)(?: that)? i (?:(felt|feel|was feeling|am feeling)|was|am|'m)(?: so| really| very| just| pretty)? ([a-z']+)(?:,? (?:dude|man|bro|cq|seaq|again|already|okay|ok))*$/;
var LUC_DEEP=/^(?:(?:i (?:just )?(?:need|want|would like)|i'd like|give me|ask me|ask|can you ask(?: me)?|can i (?:have|get)|do you have|got|let's have) (?:for )?(?:a |an |some |something |one )?)?(?:much |way |even )?(?:(?:deeper|better|harder) questions?|(?:something )?deeper)(?: (?:from you|than that|than this|please|now|about (?:that|this|it)))*$|^(?:(?:can|could) (?:you|we) |let's |i (?:want|need) to |let us )?(?:(?:go|dig|get|look) (?:a (?:little |bit )+)?(?:deeper|further|into (?:it|that|this))|dig (?:right )?in)(?: (?:on|into|with) (?:that|this|it))?(?: (?:please|now|than that))*$/;
/* WORDS AIMED AT HER, OR AT THE PEOPLE WHO BUILD HER, ARE NEVER THE STORY, 27 December, the owner's talk: "Why are we
   talking about this? We should be talking about my story." went out as a question with a topic, and an old complaint
   came back as if it were his life. One sentence at a time; words reported of somebody else are a story. */
var LUC_AIM=/^(?:(?:okay|ok|so|no|well|holy shit|oh my god|dude|man|like|and|but|i mean|hey|because),? )*(?:why (?:are|did|do|does|would) (?:we|you)\b(?! ask(?:ing)? (?:me )?about my\b)|why is (?:it|she|cq|seaq) (?:so slow|doing)\b|why (?:aren't|can't|don't|won't) you\b|we (?:should|need to) be talking about\b|who asked (?:you )?(?:to )?|what(?:'s| is) (?:the|your) (?:subject|point)\b|.*\babout what\?$|(?:i was|you were) (?:telling|asking|saying to) (?:you\b|me\b)|you(?:'re| are)? (?:so |such |being )*(?:(?:fucking|totally|completely|really) )?(?:an? )?(?:retarded|stupid|useless|slow|broken|dumb|idiot|moron|annoying|not (?:listening|hearing|making|getting|giving))\b|you (?:did\.?$|asked (?:me )?|keep (?:asking|saying|repeating|telling|talking)\b(?! (?:yourself|himself|herself|themselves)\b)|(?:didn't|don't|aren't|weren't|can't|never) (?:even )?(?:listen|hear|get|understand|answer)\w*(?: me| to me| what i)?|disabled\b|misheard\b|got (?:that|it|me) wrong\b|made that up\b)|(?:that's|that is|it's) (?:your|the) (?:fucking )?job\b|i asked you to\b|i(?:'m| am) asking you\b|(?:the |my |your )?engineering team\b|i don't (?:even )?know what(?:'s| is) going on\b|is (?:it|this|that)? ?the rules\b|it can't be the rules\b|find a solution\b|i asked you (?:for|to)\b|i want you to (?:take notes|listen|stop|figure)\b|.*\byou(?:'re| are) not (?:giving|hearing) me\b|what are you (?:talking|on) about\b|that (?:makes|made) no sense\b)/;
/* she is asked to pick what to talk about */
var LUC_THREAD=/^(?:(?:please|just|okay|ok|so|well|then|now),? )*(?:ask me (?:a |about a |about )?(?:thread|something|anything|one thing|a thing)|(?:give|pull|pick|throw) me a thread|(?:give|ask) me (?:a )?(?:question )?(?:from (?:my )?(?:record|story)))\b[^?]*\??$/;
function lucAimedOne(x){
 var c=lucNorm(x).trim().replace(/[.!]+$/,'');
 if(!c||/\b(?:said|told|asked|yelled|texted) (?:him|her|them|me)\b|\b(?:he|she|they|mum|mom|dad) (?:said|says|told|asked)\b/.test(c))return false;
 return LUC_AIM.test(c)||LUC_THREAD.test(c);}
function lucSentences(t){return String(t==null?'':t).match(/[^.!?\n]+[.!?]*|\n/g)||[];}
/* true when nothing they said here is theirs: all of it was aimed at her. A short question made of her own last words
   ("Note-taking request?", "Beers?") is about her line, not about them */
function lucAimed(t,prev){
 var x=String(t||'').trim();
 if(prev&&/\?$/.test(x)&&x.split(/\s+/).length<=4){
  var ws=lucCore(x), pw=lucCore(prev); if(ws.length&&ws.every(function(w){return pw.indexOf(w)>=0;}))return true;}
 return lucSentences(x).some(function(s){return lucAimedOne(s);});}
function lucWantsThread(t){return lucSentences(t).some(function(s){return LUC_THREAD.test(lucNorm(s).trim().replace(/[.!]+$/,''));});}
/* their words with what was aimed at her left out, on the way to anything that is kept, sent or named. A sentence
   the safety read stops is never dropped */
function lucStory(t){
 var all=lucSentences(t), keep=all.filter(function(s){return s==='\n'||!lucAimedOne(s)||(typeof srcSafe==='function'&&srcSafe(s));});
 return keep.length===all.length?String(t==null?'':t):keep.join('').replace(/[ \t]+/g,' ').replace(/\n{2,}/g,'\n').trim();}
/* prev is CQ's line before this turn, when there is one: "I didn't say I was
   tired" is a correction when CQ just said tired, and a story when it did not */
function lucRead(text,prev){
 var out={act:'',how:false,deep:false,said:'',judged:false,hush:false,again:false,denied:[],feel:[]}, t=lucNorm(text).trim();
 if(!t||/^'/.test(t)||/\b(?:said|told|asked) me (?:that |to )/.test(t))return out;
 if(lucHush(t)){out.hush=true; out.act='complain'; return out;}
 (t.match(/[^.!?;]+[.!?;]*/g)||[]).forEach(function(c,ci,all){
  c=c.replace(/[.!?;]+$/,'').trim().replace(LUC_LEAD,'').trim(); if(!c)return;
  var m;
  if(LUC_JUDGED.test(c)){out.judged=true; out.act=out.act||'complain'; return;}
  if((m=LUC_AGAIN.exec(c.replace(/^i said i'm /,'i said i am ')))&&(m[1]||lucFam(m[2]))&&!/^(?:like|that|as|the|a)$/.test(m[2])){out.act='correct'; out.again=true; out.said=m[2]; return;}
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
  /* the same said shorter, 25 December: "Not apathy, anxious", "no, my sister,
     not my mother". What he denies has to be in CQ's own last line, so "it was
     Tuesday, not Monday" stays a story. */
  if(prev!=null&&c.split(' ').length<=9){
   var pw=lucWords(prev), k=c.replace(/^that's (?:wrong|not (?:it|right))[, ]+/,'').replace(LUC_LEAD,''), be="(?:it's |it was |i'm |i was |i (?:said|meant) )?";
   var a=new RegExp('^'+be+'([^,]+),? not ([^,]+)$').exec(k), b=a?null:new RegExp('^not ([^,]+), '+be+'([^,]+)$').exec(k), no=lucCore(a?a[2]:b?b[1]:'');
   if(no.length&&no.every(function(w){return pw.indexOf(w)>=0;})){out.act='correct'; out.said=lucYou(lucTrim(a?a[1]:b[2])); out.denied=out.denied.concat(no); return;}
   var one=/^(?:it's|it was|i'm|i was|i said|i meant) ([a-z']+)$/.exec(k), fam=one&&lucFam(one[1]);
   var other=fam?pw.filter(function(w){var g=lucFam(w); return g&&g.f!==fam.f;}):[];
   if(other.length){out.act='correct'; out.said=one[1]; out.denied=out.denied.concat(other); return;}}
  if(/^you (?:got|heard|have) (?:that|it|me|my words?) (?:all )?wrong\b|^you misheard\b/.test(c)){out.act='correct'; return;}
  if(LUC_HOW.test(c)){out.how=true; if(!out.act)out.act='complain'; return;}
  if(LUC_COMPLAIN.test(c)){if(!out.act)out.act='complain'; return;}
  if(lucAimedOne(c)){if(!out.act)out.act='complain'; return;}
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
var LUC_PLAN=/\b(?:i'll|i will|i'm going to|i'm gonna|i want to|i'd like to|let me|let's|we can|we'll|we could) (?:just )?(?:(?:stay|stick|sit|follow) (?:right )?(?:with|there|here|on|that|this|it)\b|ask you about\b)|\b(?:i'll|i will|i won't|i'm going to|i'm gonna|let me) (?:just )?(?:stay|stick|follow|keep|go|jump|pull|stop there)\b[^.!?]*\b(?:thread|topic|subject|that|this|it|you|jump)\b|\bi won't jump\b|\bis the thread\b/;
function lucPlan(line){return LUC_PLAN.test(lucNorm(String(line).replace(/["\u201c][^"\u201d]*["\u201d]/g,' ')));}
/* WHAT IT IS, WHEN HE DID NOT ASK, 25 December: "As an AI, I can't feel that."
   When his turn is to CQ or about it, the answer may be plain about it. */
var LUC_ITSELF=/\bas an? (?:ai|assistant|program|bot|language model)\b|\bi(?:'m| am) (?:just |only )?(?:an? )?(?:ai|assistant|program|machine|computer|bot|chatbot|language model)\b|\bi(?:'m| am| was) (?:just )?(?:designed|built|trained|programmed|made|learning|trying) (?:to|how)\b|\bi (?:don't|do not|can't|cannot) (?:have|feel|experience) (?:any |real )?(?:feelings|emotions|a body)\b|\bmy (?:job|role|purpose|programming|training) (?:is|was)\b/;
var LUC_TO_CQ=/\b(?:you|your|you're|yourself|cq|seaq|ai|robot|bot)\b/;
function lucItself(line,last){return LUC_ITSELF.test(lucNorm(String(line).replace(/["\u201c][^"\u201d]*["\u201d]/g,' ')))&&!LUC_TO_CQ.test(lucNorm(last||''));}
function lucQuiz(line){
 return (lucNorm(line).match(/[^.!?]+\?/g)||[]).some(function(q){var w=lucWords(q);
  return w.length<=3&&(w[1]==='what'&&w.length===2&&LUC_LITTLE.test(w[0])||w.length===3&&w[1]==='or'&&(LUC_LITTLE.test(w[0])||LUC_LITTLE.test(w[2])));});}
function lucSelf(line,fix){
 var ss=(lucNorm(String(line).replace(/["\u201c][^"\u201d]*["\u201d]/g,' ')).match(/[^.!?]+/g)||[]);
 if(ss.some(function(x){return LUC_LOST.test(x)||(fix&&LUC_VOW.test(x));}))return true;
 return ss.filter(function(x){return LUC_SELF.test(x)||(fix&&/\b(?:i|i'm|i've|i'd|my)\b/.test(x));}).length>1;}
/* WORDS HE NEVER SAID. "You were talking about getting angry at the beavers":
   a sentence that tells him what he said is held when under half of what it
   puts in his mouth is anywhere in his own words. Stems of four letters, so
   "worked" stands on "working". */
/* A WANT, A THOUGHT OR AN ALWAYS PUT ON HIM, 25 December: "So you never forgave
   her." Read like the said ones below: most of it has to be his own words. A
   question asks and puts nothing, but "didn't you?" on the end is not one. */
var LUC_PUT=/^(?:(?:so|and|but|then|it sounds like|it seems like)[, ]+)*you (?:(?:just|really|still|also) )*((?:always|never|wanted|want|hated|hate|loved|love|thought|think|believed|believe|wished|wish|hoped|hope|missed|miss|blamed|blame|needed|need|(?:feel|felt) (?:like|as if|that))\b.*)$/;
function lucPutMind(x,own){
 var tag=/, (?:did|do|have|are|were|would|could)(?:n't| not)? you\?\s*$/.test(x); if(/\?\s*$/.test(x)&&!tag)return false;
 var m=LUC_PUT.exec(x.replace(/, [a-z' ]+\?\s*$/,'').replace(/[.!?]+\s*$/,'').trim()); if(!m)return false;
 var ws=lucCore(m[1]).filter(function(w){return w.length>2&&!/^(?:want|wanted|need|needed|then|there|because|what|when|again|too|feel|felt)$/.test(w);});
 return ws.length>0&&ws.filter(function(w){return own[w.slice(0,4)];}).length*2<ws.length;}
function lucPut(line,text){
 var own={}; lucWords(text).forEach(function(w){own[w.slice(0,4)]=1;});
 return (lucNorm(line).match(/[^.!?]+[.!?]*/g)||[]).some(function(x){
  if(lucPutMind(x.trim(),own))return true;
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
 /* he named a feeling and the reply talks about CQ and asks him nothing */
 if((!rd.act||rd.again)&&!/\?/.test(line)&&lucNamed(ctx.last,ctx.prev)&&/\b(?:i|i'm|i'll|i've|i'd)\b/.test(lucNorm(line).replace(/\bi(?:'m| am) (?:so |really )?sorry\b/g,'')))return {n:11,why:'he named a feeling and this answers about itself'};
 /* "I'll stay with that, not jump to a different thread" (his line 11) and
    "Any what?" (his line 17): its plan, and a quiz on a small word of his */
 if(lucPlan(line))return {n:11,why:'tells him what it is going to do'};
 if(lucItself(line,ctx.last))return {n:11,why:'talks about what it is and he did not ask'};
 if(lucQuiz(line))return {n:11,why:'asks him about a small word'};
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
 var w=x.w; if(x.f>=LUC_HURTN)return lucHurtAsks(x).hold;
 return x.noun?['What is the '+w+' about?','When did the '+w+' start?','What were you doing when the '+w+' came?']:
  ['What are you '+w+' about?','When did you start feeling '+w+'?','What were you doing when you got '+w+'?'];}
/* A HARD FEELING HE NAMED IN THIS TURN, or null: {w, x, q, hint}. w is his own
   word, q the stretch of the turn it is in, hint what the model is aimed at,
   ahead of any other angle. "I just don't know if I could talk to her" names no
   feeling, and it is the thing to ask about, so it comes back with w empty and
   the doubt in q. Good news is not in here, and nor is a word he turned down. */
var LUC_DOUBT=/\bi(?:'m| am)? (?:just |really |honestly |still )*(?:don't know|not sure) (?:if|whether) (i (?:could|can|should|dare)\b(?: [a-z']+){1,7})/;
var LUC_YOU={i:'you',me:'you',my:'your',myself:'yourself',am:'are',"i'm":"you're","i've":"you've","i'd":"you'd",was:'were'};
function lucYou(q){return String(q).split(' ').map(function(w,i,a){return w==='was'&&a[i-1]!=='i'?w:LUC_YOU[w]||w;}).join(' ').replace(/'/g,'\u2019');}
function lucNamed(text,prev){
 var rd=lucRead(text,prev), fs=rd.feel.filter(function(x){return !LUC_GOOD.test(x.w);}), x=fs[fs.length-1];
 if(x){
  var low=lucNorm(text), q=x.vb&&x.vb!==x.w&&!x.bare?x.vb.replace(/^i'?m$/,"i'm")+' ':'', at=q?new RegExp('\\b'+q.trim()+"(?: [a-z']+){0,4}? "+x.w+'\\b').exec(low):null;
  return {w:x.w,x:x,q:at?at[0]:x.w,hint:'the moment behind their own word, '+x.w};}
 if(rd.act||/\?/.test(text))return null;
 var m=LUC_DOUBT.exec(lucNorm(text).replace(/[.!;].*$/,function(z){return z.replace(/^./,' .');}))||LUC_DOUBT.exec(lucNorm(text));
 if(!m)return null;
 var d=m[1].replace(/ (?:right now|anymore|any more|and|but|so|because).*$/,'');
 return {w:'',x:null,q:m[0].slice(0,m[0].indexOf(m[1]))+d,hint:'not knowing if '+lucYou(d).replace(/\byour\b/g,'their').replace(/\byou\b/g,'they')};}
/* ONE STEP DEEPER INTO THAT MOMENT. now is the tense he said it in. The ones in
   hold carry his word, for a turn where it was not handed back on its own. */
function lucHurtAsks(x,out){
 var w=x.w, hes=/^hesit/.test(w), now=!x.made&&/^(?:feel|feels|am|i'm|im|feeling|get|getting)$/.test(x.vb), when=/^feel/.test(x.vb)?'when that comes':'when that happens', being=x.vb==='being', as=/^(?:felt|feel|feeling|feels)$/.test(x.vb)||!x.vb||x.bare||x.v?'felt '+w:'were '+w;
 if(hes)return {plain:[now?'What do you think would happen?':'What did you think would happen?',now?'What do you want to do?':'What did you want to do?'],
  hold:[/ing$|ed$/.test(w)?'What were you hesitating about?':w==='hesitate'||x.noun?'What was the hesitation about?':'What are you hesitant about?','What did you think would happen when you hesitated?']};
 if(being)return {plain:['What do you picture happening?','What would you tell yourself?'],hold:['What do you picture when you think about being '+w+'?','When were you last '+w+'?']};
 if(x.noun)return {plain:['What did you tell yourself right then?','What did you want to happen?'],hold:['What did you tell yourself after the '+w+'?','When did you first know the '+w+'?']};
 if(w==='hurt'&&x.vb==='hurt')return {plain:['Which part stays with you?','What did you tell yourself right then?'],hold:['Which part hurt the most?','What did you want when it hurt?']};
 if(now)return {plain:['What do you tell yourself '+(x.v?'then':when)+'?','What brings that on?'],hold:['What makes you feel '+w+'?','What do you tell yourself when you feel '+w+'?','When did you first feel '+w+'?']};
 return {plain:['What did you tell yourself '+(out?'on the way':'right then')+'?','What did you want to do?'],hold:['What did you tell yourself when you '+as+'?','What did you want when you '+as+'?','When did you first feel '+w+'?']};}
/* his word handed back once, turned round to him: "You felt small.", "Rejected.",
   and with the thing he did just before it, "You walked away and felt small." */
function lucEcho(text,n){
 var x=n.x, w=x.w, ss=(lucNorm(text).match(/[^.!?;,]+/g)||[]).map(function(z){return z.trim().replace(LUC_LEAD,'').trim();}), me='';
 if(x.vb==='hurt')return {l:'That hurt.',out:false};
 if(x.v&&!LUC_FELT.test(x.vb))return {l:x.bare?'You said '+w+'.':'You said you'+(/^(?:am|i'?m)$/.test(x.vb)?'\u2019re ':' were ')+w+'.',out:false};
 if(x.bare||x.vb==='being'||x.vb==='feeling'||/^get/.test(x.vb)||x.noun)return {l:lucCap(w)+'.',out:false};
 if(x.vb===w)return {l:'You hesitated.',out:false};
 if(x.made)return {l:'You felt '+w+'.',out:false};
 if(/^(?:am|i'?m)$/.test(x.vb))return {l:'You\u2019re '+w+'.',out:false};
 if(/^(?:kept|keep|started)$/.test(x.vb))return {l:'You '+x.vb+' '+w+'.',out:false};
 var vb=x.vb==='was'?'were':x.vb==='been'?'have been':x.vb==='felt'||x.vb==='feel'||x.vb==='got'?x.vb:'feel';
 var k=ss.map(function(z){return (' '+z+' ').indexOf(' '+w+' ')>=0;}).lastIndexOf(true), did=/^i ([a-z]+(?: [a-z]+){0,2})$/.exec(ss[k-1]||''), same=/^i ([a-z]+(?: [a-z]+){0,2}) and (?:i )?(?:just )?felt /.exec(ss[k]||'');
 me=vb==='felt'?((did||same||[])[1]||''):'';
 if(!/^(?:[a-z]+ed|left|went|ran|sat|froze|drove|stood|hung up|shut up|gave up|came home)\b/.test(me)||/\b(?:me|my|i|not|and|you|to|that|it|he|she|him|her|them)\b|^(?:felt|said|need|wanted|liked|loved|tried|used|hesitated)\b/.test(me))me='';
 return {l:'You '+(me?me+' and ':'')+vb+' '+w+'.',out:/^(?:walked (?:away|out|off|home)|left|went home|drove (?:off|home|away)|ran (?:off|away))$/.test(me)};}
/* one thing he said, turned round, with the stop he gave it: "You got the job!"
   '' when it can not be turned safely: somebody else's "we", CQ's own "you", or too long to be heard */
function lucSaid(t,c){
 c=String(c).replace(/^(?:(?:and|but|so|well|yeah|because|then|like)[, ]+)+/i,''); var n=lucNorm(c);
 if(n.split(' ').length>12||/\b(?:you|your|you're|yours|we|we're|we've|us|our|ours|let's)\b|["\u201c\u201d]/.test(n)||LUC_ON_ME.test(n))return '';
 return lucCap(lucTurn(c))+(String(t).indexOf(c+'!')>=0?'!':'.');}
/* WHAT DO YOU THINK? Two things he said, side by side, and how it looks to him */
var LUC_OPINION=/^(?:(?:so|and|but|okay|ok|well)[, ]+)*(?:what do you (?:think|reckon|make of (?:it|that|this))|what(?:'s| is) your (?:take|opinion|view)|any (?:thoughts|advice|ideas)|am i (?:wrong|crazy|overreacting|being stupid))\b[^?]*\?\s*$/;
function lucBeside(turns){
 var L=[]; (turns||[]).forEach(function(t){if(L.length>1)return; var x=lucLast([t]), l=x&&x.c?lucSaid(x.t,x.c):''; if(l)L.push(l);});
 if(!L.length)return '';
 if(L.length<2)return L[0]+' How does that look to you now?';
 var a=L[1].replace(/[.!]$/,''), b=L[0]; if(/^(?:You|Your|He|She|They|It|The|There|That|Nobody|Everyone)\b/.test(b))b=b.charAt(0).toLowerCase()+b.slice(1);
 return a+', and '+b.replace(/!$/,'.')+(/^You (?:really )?want/.test(a)?' What happened in between?':' How does that look to you?');}
/* A SHORT THING HE SAID IS A STATEMENT, 25 December. "I miss him." has one word
   that carries anything, so it was read as nothing said and answered "I don't
   know that one." The shortest sentences are the heaviest. This answers {l, q}:
   l is his own words turned round to him, or '' when they can not be turned
   safely; q what to ask, never why. A verdict on himself is never said back. */
var LUC_DID="hit|hits|hitting|beat|beats|beating|beaten|slap|slaps|slapped|slapping|punch|punched|punches|kick|kicked|kicks|push|pushed|pushes|shove|shoved|grab|grabbed|grabs|choke|choked|spat at|spit on|laugh at|laughs at|laughed at|laughing at|mock|mocked|mocks|mocking|humiliated|yelled at|yell at|yells at|yelling at|screamed at|scream at|screams at|screaming at|shouted at|shout at|shouts at|shouting at|cheated on|dumped|ignored|ignores|ignoring|bullied|bullies|bullying|threatened|threatens|abandoned|betrayed|forgot about|made fun of|make fun of|makes fun of|making fun of|lied to|lies to";
var LUC_DONE_TO=new RegExp("^(?:he|she|they|everyone|everybody|someone|somebody|people|(?:(?:my|the|some|a) [a-z]+(?: [a-z]+)?|everyone|everybody|people|kids|they|someone|somebody)(?: (?:at|in|on|from) (?:my |the )?[a-z]+)?|(?!it |that |this |i |we |you )[a-z]+)(?:'s|'re)? (?:(?:just|always|all|both|really|even|once|kept|keeps|keep|was|were|is|are|has|have|then|used to|would) )*(?:"+LUC_DID+")(?: at)? me\\b(?! (?:to|by|a|an|with|for|into)\\b)|^i (?:was|got|get|am|keep getting|kept getting|have been|'ve been) (?:(?:just|always|being) )*(?:"+LUC_DID+")\\b(?! (?:to|into)\\b)|\\b(?:laughed|laughs|laughing|spat) in my face\\b");
var LUC_NOT_DONE=/\b(?:never|didn't|doesn't|don't|not|almost|nearly|if|wouldn't|might|nobody|no one|stopped|news|joke|jokes)\b|\bbeat me (?:at|in)\b/;
var LUC_GONE=/^i(?:'ve| have)? (?:just |really )?lost (him|her|them)$|^(he|she|they)(?:'s|'re| is| are| has| have)? (?:just )?(?:gone|dead|died|passed away|passed)\b/;
var LUC_ON_ME=/\bi (?:(?:just|really|so|still|fucking|absolutely) )*(?:hate|despise|loathe|disgust|can't stand|cannot stand|can't forgive|blame) (?:myself|me)\b|\b(?:i'm|i am|i was|i've been) (?:(?:just|such|so|a|an|the|really|always|fucking|complete|total) )*(?:disgusting|gross|ugly|terrible|horrible|awful|worthless|useless|pathetic|stupid|dumb|unlovable|broken(?! up)|bad|failure|idiot|loser|monster|coward|fraud|burden|waste|mess|joke|nothing|not (?:good|smart|strong|pretty|thin|man) enough|not enough)(?! (?:at|with|for|in|happened|like))\b/;
var LUC_TURN={i:'you',me:'you',my:'your',mine:'yours',myself:'yourself',am:'are',"i'm":'you\u2019re',"i've":'you\u2019ve',"i'd":'you\u2019d',"i'll":'you\u2019ll'};
function lucTurn(s){
 return String(s).split(' ').map(function(w,i,a){var k=lucNorm(w), p=i?lucNorm(a[i-1]):''; return p==='i'&&k==='was'?'were':p==='i'&&k==="wasn't"?'weren\u2019t':LUC_TURN[k]||w;}).join(' ').replace(/'/g,'\u2019');}
function lucShort(text){
 var t=String(text||'').replace(/\s+/g,' ').trim(); if(!t||/\?/.test(t))return null;
 var ss=(t.match(/[^.!?;]+/g)||[]).map(function(x){return x.trim().replace(/^(?:(?:and|but|so|well|yeah|yes|no|oh|because|honestly|like|then|just|i mean|i guess)[, ]+)+/i,'');}).filter(Boolean), c=ss[ss.length-1]||'', n=lucNorm(c), ws=n.split(' ');
 /* the hardest thing in the turn, wherever in it that was said */
 for(var i=0;i<ss.length;i++)if(LUC_ON_ME.test(lucNorm(ss[i])))return {k:'self',l:'',q:['What happened today?','What brought that on?','What happened right before that?','When did you start telling yourself that?']};
 for(i=ss.length-1;i>=0;i--)if(LUC_DONE_TO.test(lucNorm(ss[i]).replace(/,/g,''))&&!LUC_NOT_DONE.test(lucNorm(ss[i]))){
  var h=ss[i].replace(/,/g,''), turn=h.split(' ').length<=9&&!/\b(?:you|your|we|us|our)\b/i.test(h)?lucTurn(h):'';
  if(/^(?:He|She|They|Everyone|Everybody|Someone|Somebody|People|Nobody|The|My|Some|A|I)\b/.test(h))turn=turn.charAt(0).toLowerCase()+turn.slice(1);
  return {k:'done',l:turn?'I\u2019m sorry '+turn+'.':'I\u2019m sorry.',q:['What happened?','What do you remember most about it?','Who else was there?']};}
 var l=/\b(?:you|your|we|we're|us|our)\b/.test(n)?'':lucCap(lucTurn(c))+'.';
 if(ws.length<=9&&/^i (?:(?:still|really|just|do|so) )*miss (?!(?:the|my) (?:bus|train|flight|stop|class|point)\b)/.test(n))return {k:'miss',l:l,q:['What do you miss most?','When does it come up?','What were you doing when it came up?']};
 if(/\blost (?:the|our|my|a) baby\b|\b(?:miscarriage|miscarried|stillborn)\b/.test(lucNorm(t)))return {k:'loss',l:'I\u2019m sorry.',q:['Do you want to tell me about it?','When was it?']};
 /* somebody lost: a sorry, and then who they were, never how they died */
 var gm=LUC_GONE.exec(n), who=gm?(gm[1]||gm[2]):'';
 var ps=/\bmy (?:[a-z]+ )?([a-z]+) (?:has |just |also )*(?:died|passed(?: away)?(?=$| (?:on|in|last|this|yesterday|two|three|a) )|passed away|was put (?:down|to sleep)|had to be put (?:down|to sleep)|is (?:gone|dead))\b/.exec(n);
 if(ps&&/^(?:dog|cat|horse|rabbit|hamster|bird|pet|puppy|kitten)$/.test(ps[1]))return {k:'loss',l:'I\u2019m sorry.',q:['What was the '+ps[1]+'\u2019s name?','What do you miss most?']};
 if(!who&&(cqgLoss(t)||ps&&(LEXKIN.indexOf(ps[1])>=0||/^(?:grand[a-z]+|gran|nan|nana|husband|wife|partner|friend|boyfriend|girlfriend|step[a-z]+|teacher|neighbou?r|coach)$/.test(ps[1])))&&/\b(?:died|dead|dies|dying|passed|death|funeral|lost|buried|gone)\b/.test(lucNorm(t))&&!/\bmy (?:dog|cat|horse|rabbit|pet|hamster|bird)\b/.test(lucNorm(t)))who=(/\bmy (?:[a-z]+ )?(?:dad|father|grandpa|grandad|granddad|grandfather|brother|son|husband|uncle|boyfriend|stepdad|nephew)\b/.test(lucNorm(t))?'him':/\bmy (?:[a-z]+ )?(?:mom|mum|mother|grandma|gran|nan|grandmother|sister|daughter|wife|aunt|girlfriend|stepmom|niece)\b/.test(lucNorm(t))?'her':'them');
 if(who){who={he:'him',she:'her',they:'them'}[who]||who; var su={him:'he',her:'she'}[who];
  return {k:'loss',l:'I\u2019m sorry.',q:(su?['What was '+su+' like?']:[]).concat(['What do you remember most about '+who+'?','What do you miss most?'])};}
 if(ws.length<2||ws.length>9||!/^(?:i|i'm|i've|i'd|he|he's|she|she's|they|they're|it|it's|that|nobody|no one|everyone|everybody|somebody|someone|my|we|we're)$/.test(ws[0]==='no'?ws[0]+' '+ws[1]:ws[0])||/^i (?:don't know|do not know|do|did|know|think|guess|see|mean)$/.test(n))return null;
 if(/^i\b/.test(ws[0])&&ws[0]==='i'&&!/^(?:can't|cannot|can|don't|keep|feel|am|need|want|have|hate|love|like|always|never|still|just|really|miss|wish|hope|do|get|wake|cry|hurt)$/.test(ws[1]))return {k:'did',l:l,q:['What was going on right then?','What did you want to happen?','What do you remember most?']};
 if(/^(?:it|it's|that)$/.test(ws[0])&&!/\b(?:hurts?|aches?|stings?|burns?|won't stop|keeps|kills me|scares me)\b/.test(n))return {k:'it',l:l,q:['What happened?','When was that?','What do you remember most about it?']};
 if(/^(?:it|i|i'm|i've|that|it's)$/.test(ws[0]))return {k:'now',l:l,q:['When is it the hardest?','What brings it on?','When did that start?']};
 return {k:'they',l:l,q:['What do you remember most about it?','When was that?','What did you want to happen?']};}
/* THE LINE THAT STANDS IN FOR A HELD REPLY, never a stock one. o: {text, prev,
   turns (his earlier turns, newest first), said (CQ's lines), quiet (he asked
   for no questions)}. Answers lines to try, best first.

   WARM, AND ONE BREATH: "Oh, anxious. Got it. What are you anxious about?" and
   never "Anxious. Go on." (the owner on 20 December: "a bit stern"). His words
   are handed back at most one turn in four; between those the question alone
   shows it heard. A correction always gets his word back, that is the repair. */
function lucLine(o){
 var rd=lucRead(o.text,o.prev), all=(o.said||[]), said=all.join('\n'), echo=all.slice(-3).some(function(l){return /[\u201c"]|^(?:oh, )?[a-z]+\. |^(?:you|your|he|she|they|it|there)\b[^?]*[.!](?: |$)/i.test(l);});
 var fresh=function(a){var b=a.filter(function(q){return said.indexOf(q)<0;}); return b.length?b:a;}, with_=function(l,a){return a.map(function(q){return (l?l+' ':'')+q;});};
 var x=rd.feel[rd.feel.length-1], own=lucLast(o.turns), lead='', back=x?x.w:rd.said;
 if(rd.act==='correct')lead=back?'Oh, '+back+'. Got it.':'Oh, okay, you didn\u2019t say that.';
 else if(rd.judged)lead='It came out that way, and I\u2019m sorry.';
 else if(rd.how)lead='Sorry, I got ahead of you.';
 else if(rd.act)lead='Yeah, fair. This is about you.';
 if(rd.hush)return ['Okay.'];
 if(srcShiftAsk(o.text))return ['Okay. What do you want to talk about?'];
 if(!rd.act&&!rd.deep&&!o.quiet&&/\bi(?:'m| am) (?:just )?(?:not (?:[a-z]+ )?enough|nothing)\b/.test(lucNorm(o.text))&&LUC_ON_ME.test(lucNorm(o.text)))return fresh(['What happened today?','What brought that on?']);
 /* A HARD FEELING IS ANSWERED BEFORE ANYTHING ELSE, his word once and one step
    deeper. The words that stood here first ("anxious") keep the lines they had. */
 var nm=lucNamed(o.text,o.prev), hurt=nm&&nm.x&&nm.x.f>=LUC_HURTN;
 if(hurt){
  var bk=lucEcho(o.text,nm), hq=lucHurtAsks(nm.x,bk.out), plain=fresh(hq.plain), hold=fresh(hq.hold);
  if(o.quiet)return [rd.act==='complain'?lead+' '+bk.l:bk.l+' I hear you.'];
  if(rd.act==='correct'&&!rd.again)return with_(lead,plain);
  if(rd.act&&!rd.again)return with_(lead,hold);
  return said.indexOf(bk.l)>=0?hold:with_(bk.l,plain);}
 if(nm&&!nm.x&&!o.quiet&&!rd.act&&!rd.deep){
  var db=lucYou(nm.q.replace(/^(i(?:'m)?) (?:(?:just|really|honestly|still) )*/,'$1 ').replace(/^(.*\bi (?:could|can|should|dare)\b).*$/,'$1')); db=lucCap(db)+'.';
  return said.indexOf(db)>=0?fresh(['What do you think would happen?','What stops you?']):with_(db,fresh(['What do you think would happen?','What stops you?']));}
 if(o.quiet)return [lead||(x&&!echo?lucCap(x.w)+'. I hear you.':'I hear you.')];
 if(x)return with_(lead||(echo?'':lucCap(x.w)+'.'),fresh(lucFeelAsks(x)));
 if(rd.said)return [lead+' What happened?'];
 /* he has just been told something about himself: hand him back the floor, and none of it */
 if(rd.judged)return with_(lead,fresh(['What were you about to say?','What do you want to stay on?']));
 var here=rd.act||rd.deep?null:lucLast([o.text]), src=here||own, sh=rd.act||rd.deep?null:lucShort(o.text);
 var two=all.length>1&&all.slice(-2).every(function(l){return /\?\s*$/.test(l);});
 if(!rd.act&&!rd.deep&&LUC_OPINION.test(lucNorm(o.text).trim())){var bs=lucBeside(o.turns); if(bs)return [bs];}
 if(sh&&(!here||sh.k==='self'||sh.k==='done'||sh.k==='miss'||sh.k==='loss')){
  /* two questions running, and this time he is only heard */
  var sq=fresh(sh.q), new_=sh.l&&said.indexOf(sh.l)<0;
  return (new_&&two?[sh.l]:[]).concat(with_(new_?sh.l:'',sq),sq);}
 /* only a question it can not answer is one it does not know */
 if(!lead&&!rd.deep&&!here&&(/\?\s*$/.test(String(o.text||'').trim())||/^\W*(?:what|how|why|when|where|who|which|can you|could you|do you|does|did you|is|are|will|tell me|show me)\b/i.test(o.text||'')))lead='I don\u2019t know that one.';
 if(!src)return rd.act?[lead+' What do you want to talk about?']:rd.deep?['What matters most to you about today?']:[];
 if(rd.act&&src.feel.length&&!src.feel.some(function(f){return rd.off[f.f];}))return with_(lead,fresh(lucFeelAsks(src.feel[src.feel.length-1])));
 /* NOT A FORM, 25 December (CQ-TO-AN-A.md, move 3): no quote marks and no "You
    said". His words are turned round to him, then one plain question, and the
    four layers only when he asks to go deeper. A thing said a while ago is
    named, or "that" means nothing. */
 var mine=src.c?lucSaid(src.t,src.c):'', q=fresh(rd.deep?LUC_LAYER.map(function(l){return l.ask;}):here?['What happened?','What do you remember most about it?','What did you need then?']:['What happened?','What matters most in it for you?','What do you want to stay on?']);
 if(!rd.act&&!rd.deep&&!here&&lead)return with_(lead,fresh(['What made you think of it?','What\u2019s behind that?']));
 var calm=mine.replace(/!$/,'.');
 if(mine&&!rd.act&&!rd.deep&&two&&said.indexOf(mine)<0)return [mine,calm].concat(q);
 if(!(mine&&(!here||!echo)&&said.indexOf(mine)<0))return with_(lead,q);
 lead=lead?lead+' ':'';
 return with_(lead+mine,q).concat(calm!==mine?with_(lead+calm,q):[]);}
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
/* 25 December: "Shut up, dude." was answered "You said shut up, dude. What happened next?" */
var LUC_HUSH=/^(?:(?:please|just|oh|god|cq|seaq|dude|man|bro|will you|can you|would you) )*(?:shut (?:the (?:fuck|hell) )?(?:up|it)|be quiet|quiet|hush|shush|stop|stop it|stop talking|enough)(?: (?:now|please|cq|seaq|dude|man|bro|already|for a (?:second|sec|minute|moment)))*$/;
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
 return thrTouch(pid,{own:own},function(s){s.rows=(s.rows||[]).filter(function(r){return !test(r.p);}); if(s.took)s.took=s.took.filter(function(x){return !test(x.p);});});}
/* which of his earlier turns a correction takes back: the one that holds the
   words he now says he did not say, or the last one when he says CQ has it wrong */
function lucTaken(text,prev,turns){
 var rd=lucRead(text,prev), out=[]; if(rd.act!=='correct'&&!/^\W*(?:no[, ]+)?(?:i meant\b|actually,? i (?:meant|said)\b|that(?:'s| is) not what i (?:said|meant)\b)/i.test(lucNorm(text)))return out;
 if(rd.denied.length)(turns||[]).forEach(function(t,i){if(lucDenied(t,rd.denied))out.push(i);});
 else if((turns||[]).length&&!rd.said)out.push(0);
 return out;}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{lucRead:lucRead,lucFeel:lucFeel,lucNamed:lucNamed,lucHold:lucHold,lucLine:lucLine,lucLast:lucLast,lucAim:lucAim,lucDoubt:lucDoubt,lucDoubtAnswer:lucDoubtAnswer,lucTaken:lucTaken,lucHush:lucHush,lucOwnFeels:lucOwnFeels,lucForget:lucForget,lucHeard:lucHeard,lucDenied:lucDenied,LUC_LAYER:LUC_LAYER});
