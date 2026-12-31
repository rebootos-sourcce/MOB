/* ============================================================
   THE QUESTION CHECK, section 35 of the Journal Mode blueprint, ten points,
   as code every question Source AI builds passes through before it is shown.
   Round SK, 30 October, TASKS.md.

   The document's words: "Every generated question should pass: Is it one
   question? Is it clear? Does it use the user's language? Does it ask about
   observable experience? Does it preserve agency? Does it avoid inserting a
   diagnosis? Does it avoid naming an unsupported pattern? Does it reduce
   uncertainty? Does it advance the active thread? Is it necessary now? If
   not, regenerate."

   EACH POINT IS A RULE A PERSON COULD CHECK BY READING THE LINE. None is a
   score and none has a weight, because there is no labelled set of good and
   bad questions to fit a weight against, and a weight nobody can explain is
   a magic number. A question passes all ten or it is refused, and the refusal
   names the point and the words that failed it.

   WHAT A QUESTION IS CHECKED AGAINST. A candidate is {q, dim, family,
   target}: the line, the dimension of srcDims it asks about if any, the
   question family it was drawn from, and the seat key it is about. The
   context is {text, ledger, asked, passed}: the person's own words, the
   evidence ledger (engine/evidence.js), the lines already shown in this
   entry, and whether they moved on.

   QUOTES ARE THE PERSON'S, AND ARE READ APART. Anything inside quote marks
   must be the person's own letters (point 3), and is then left out of every
   other point: "You wrote “I have to”" quotes a person, and is not Source AI
   telling them they have to.

   WHAT THIS DOES NOT DO, said so nobody reads more into it. It does not judge
   whether a question is a good one. It refuses the kinds of bad the document
   names, and it is only as wide as its lists: a leading question built from
   words none of them hold would pass. The lists are written out below so
   that gap is visible rather than assumed away.
   ============================================================ */

/* THE QUESTION FAMILIES, the document's own wording, section 7 and section
   24, and nothing written here. Each carries the dimension of srcDims it
   asks about, where one fits, and what evidence it needs before it may be
   asked: repetition needs a claim with more than one piece of evidence
   under it, and history and origin need that claim heard across entries too,
   section 18: root tracing "begins only with enough evidence of repetition
   or persistence".

   THE ORDER IS SECTION 6's PRIORITY ORDER, clarification, behaviour,
   intention, immediate consequence, body, repetition, function, history,
   origin. Section 7 files "What happens next?" under behaviour; section 6
   names immediate consequence as its own step, and that is where it sits,
   with no dimension, because srcDims has none for what happened next.
   Agency waits for a behaviour: section 2.3 asks "What would you rather be
   doing?" of somebody who said what they do, to find the competing choice,
   and asked of "I am terrified" it contrasts nothing. Measured on the story
   bank before this gate, it was the line chosen after a bare feeling word.
   "What gets in the way of doing it?" is left out: it assumes a blocked
   intention the person may never have stated, which is section 2.3's
   warning about agency.
   Clarification is held back (need 'unclear'): the document gives the
   reading of what is unclear to a language model, section 38, and this
   product has none, so nothing can set it yet and it is never chosen. Two of
   the document's own lines fail its own section 8 unless the person used
   the word first, and are kept so the check is seen to catch them: "What
   part feels uncertain?" plants uncertain, and "What does that let you
   avoid?" plants avoidance.

   THE WORDING WAS LOOSENED, 17 November, the owner: "I want the software to
   feel a bit more conversational. I don't want it to feel stiff. And it also
   needs to operate at a CQ 100." The families, their order, their needs and
   their dimensions are his document's and did not move. The words did, where
   the document's line read as an intake form ("What happens next?", "How long
   has this been happening?"), toward what a person sitting with you would
   actually say. Each new line was put through all ten points below before it
   went in. The two clarification lines and "What does that let you avoid?"
   are kept word for word, because they are here to be seen failing. */
var SRC_FAMILY=[
 {family:'clarification', need:'unclear', dim:null, q:'What do you mean?'},
 {family:'clarification', need:'unclear', dim:null, q:'What part feels uncertain?'},
 {family:'behaviour', dim:'behaviour', q:'What did you do?'},
 {family:'agency', need:'behaviour', dim:'goal', q:'What would you rather be doing?'},
 {family:'agency', need:'behaviour', dim:'goal', q:'What did you want to do instead?'},
 {family:'consequence', dim:null, q:'And then what happened?'},
 {family:'body', dim:'body', q:'Where do you feel it right now?'},
 {family:'body', dim:'body', q:'What do you notice first?'},
 {family:'repetition', need:'supported', dim:null, q:'When else does this show up for you?'},
 {family:'repetition', need:'supported', dim:null, q:'Where else does this show up?'},
 {family:'function', dim:'behaviour', q:'What shifts for you once you do it?'},
 {family:'function', dim:'behaviour', q:'What does that let you avoid?'},
 {family:'history', need:'history', dim:null, q:'How long has this been going on?'},
 {family:'history', need:'history', dim:null, q:'What was going on around you back then?'},
 {family:'origin', need:'history', dim:null, q:'What do you remember about the first time?'}];

/* POINT 2, CLEAR. The document: "approximately a 10th-grade comprehension
   level", short sentences, concrete words, no academic terms. Read on the
   question sentence, quotes left out, as a Flesch Kincaid grade, with
   syllables counted by vowel groups. That count is rough and is the only one
   the engine can make with no dictionary; its own bad example, "What is the
   primary unresolved component of the recollection?", grades past twelve on
   it and its good one, "What part feels uncertain?", under four. */
var QC_GRADE=10, QC_QWORDS=14, QC_WORDS=32;
/* the document's own academic examples, and the therapeutic cliches section
   24 says to avoid. Pop words a person might well use themselves, trigger
   and process among them, are left off rather than guessed at. */
var QC_JARGON=['somatic','manifestation','localized','localised','component','unresolved',
 'recollection','dysregulation','dysregulated','trauma','traumatic','nervous system',
 'attachment','projection','inner child','shadow work','boundaries','cognitive','emotional state'];
function qcSyl(w){
 w=String(w).toLowerCase().replace(/[^a-z]/g,''); if(!w)return 0;
 if(w.length<=3)return 1;
 w=w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/,'').replace(/^y/,'');
 var g=w.match(/[aeiouy]{1,2}/g); return g?g.length:1;}
function qcGrade(s){
 var ws=String(s).split(/\s+/).filter(function(w){return /[a-z]/i.test(w);});
 if(!ws.length)return 0;
 var sy=ws.reduce(function(a,w){return a+qcSyl(w);},0);
 return Math.round((0.39*ws.length+11.8*(sy/ws.length)-15.59)*10)/10;}

/* POINT 4, OBSERVABLE. A question about what happened, what was done, felt
   or noticed, where and when. Asking why asks for an explanation, and an
   explanation is not experience: the document's preferred questions, section
   24, have no why among them, and its root tracing walks what happened, what
   was decided, what was learned. */
var QC_CAUSE=['why','what causes','what caused','the reason','do you think','bottom of it',
 'deep down','really about'];
/* POINT 5, AGENCY. Nothing that casts the person as pushed by a force, and
   nothing that tells them what they must do. Section 2.3: behaviour is not
   treated as involuntary. */
var QC_FORCE=['made you','make you','makes you','forced you','takes you','drives you',
 'pulls you','cant help','couldnt help','you always','you never','you should','you need to',
 'you have to','you must'];
/* POINT 6, NO DIAGNOSIS. Every canon name (the addresses, the saboteurs, the
   charges) and these labels, unless the person wrote the word first. And
   every word the sniffer itself reads as charge in the question: the same
   reader that reads the person reads Source AI, so "Are you feeling shame?"
   is caught by the lexicon that knows shame, not by a second list of
   feelings that would drift from it. */
var QC_LABELS=['pattern','saboteur','fetter','complex','diagnosis','disorder','chakra','blockage',
 'wound','abandonment','avoidance','avoid','avoiding','withdrawal','withdraw','control',
 'controlling','codependent','codependency','narcissist','narcissistic','people pleaser',
 'perfectionist','perfectionism','parents','mother','father','mom','mum','dad','childhood',
 'child','family','ancestors','lazy','root'];
/* POINT 7, NO UNSUPPORTED PATTERN. A line that says a word came back says a
   claim, and may only say one the ledger holds as nameable (EV_NAMEABLE). A
   line that says where something lands needs more, the person's own yes or
   correction (EV_PLACEABLE), since round SK; see QC_LANDS. The places are the seat names and the body's
   own place words, SOMA_PLACE_WORDS, as srcAsk and srcWhy say them. */
var QC_AGAIN=['again','twice','three times','each time','every time','keep coming','comes back',
 'come back','earlier entry','wrote before','last time'];
/* SINCE ROUND SK a place is its own rule, stricter than a return: where a
   story lands is said only about a claim the person confirmed or corrected
   (EV_PLACEABLE, engine/evidence.js, and the package's reasons beside it),
   while saying a word came back needs only that it did. "lands" moved here
   from the list above, because "it lands" is a place said. */
var QC_LANDS=['lands','land'];
/* A GUESS SAYS IT IS A GUESS, 17 November. The owner: "let's loosen it so it
   feels a bit more conversational." A sentence that says where a story sits
   and carries one of these is Source AI thinking out loud, and it may be
   said about any claim the ledger holds as guessable (EV_GUESSABLE,
   engine/evidence.js), from the first mention. The marker must be in the
   SAME sentence as the place: "It lands behind your stomach. Maybe." does
   not hedge the first sentence, and point 7 reads them apart. A short list
   on purpose, so a person reading the rule can see why a line passed. */
var QC_GUESS=['my guess','i guess','my hunch','i think','maybe','might','could be','i wonder'];
function qcSentences(bare){
 return String(bare).split(/[.!?]+/).map(function(x){return x.trim();}).filter(Boolean);}
/* place words that name no seat: "what happens in your body" asks about the
   body and says nothing about where a story lands. And srcDims's own
   SRC_BODY_NOT, the place words ordinary sentences use for something else,
   "takes you back", "on the other hand". */
var QC_NOTPLACE=['body','skin','muscles'];
var QC_PLACE=null;
function qcPlaces(){
 if(QC_PLACE)return QC_PLACE;
 QC_PLACE=['base of your spine','low in your belly','behind your stomach','around your heart',
  'in your throat','behind your eyes','top of your head','solar plexus','third eye']
  .concat(SOMA_PLACE_WORDS.filter(function(w){
   return QC_NOTPLACE.indexOf(w)<0&&SRC_BODY_NOT.indexOf(w)<0;}));
 return QC_PLACE;}
var QC_CANON=null;
function qcCanon(){
 if(QC_CANON)return QC_CANON;
 var s={};
 NODES.forEach(function(n){if(n&&n.n)s[String(n.n).toLowerCase()]=1;});
 SAB33.forEach(function(x){s[String(x[0]).toLowerCase().replace(/-/g,' ')]=1;});
 CHARGES.forEach(function(c){s[String(c).toLowerCase()]=1;});
 QC_LABELS.forEach(function(w){s[w]=1;});
 QC_CANON=Object.keys(s).sort();
 return QC_CANON;}

/* the line apart from its quotes, and the quotes */
var QC_QUOTE=/[“"]([^”"]+)[”"]/g;
function qcSplit(q){
 var quotes=[], m; QC_QUOTE.lastIndex=0;
 while((m=QC_QUOTE.exec(q)))quotes.push(m[1]);
 return {quotes:quotes, bare:String(q).replace(QC_QUOTE,' ')};}
/* the question sentence: the last one, the one that ends on the mark. No
   lookbehind in the pattern: an engine regex an older Safari cannot parse is
   a parse error, and a parse error here stops every file after it. */
function qcAsked(bare){
 var s=String(bare).trim(), m=s.match(/[^.!?]*\?\s*$/);
 if(m)return m[0].trim();
 var parts=s.split(/[.!?]\s+/).filter(function(x){return x.trim();});
 return parts.length?parts[parts.length-1]:'';}
function qcHas(norm,w){ return norm.indexOf(' '+w+' ')>=0; }
/* every phrase on the list the line holds, read on normMap's own copy.
   EACH LIST IS NORMALISED ONCE, round SK. Measured: one ask ran sixteen
   candidates through ten checks and normalised every word of every list each
   time, the canon list alone 179 names, about 25 ms an ask in node, paid on
   every repaint of the page. That was enough to swallow an animation frame:
   tests/functional.js caught the vitality bar arriving at its end two frames
   after a render, on this build and not on the one before it. The lists are
   fixed at load, so their normal form is kept beside them. */
function qcNorm(list){
 if(!list.__qn)Object.defineProperty(list,'__qn',{value:list.map(function(w){return normMap(w).s.trim();})});
 return list.__qn;}
function qcFind(norm,list){
 var n=qcNorm(list); return list.filter(function(w,i){return qcHas(norm,n[i]);}); }
/* the sniffer's own read of a line, kept for the lines asked again and again:
   the family questions never change and the lead changes only with the text */
var QC_WEIGHT=/^(?:(?:really|so|very|pretty) )?(?:hard|heavy|rough|tough|a lot)(?: (?:day|week|time|morning|night|one))?$/;
/* THE WEIGHT EXEMPTION IS THE FRAME AND THE WEIGHT AND NOTHING ELSE, QA 21
   December. It was granted to the hit and not to the sentence, so "That
   sounds like a hard day because he left you." and "...for your wife, who is
   leaving you." passed: a weight word carrying a cause, a person and a
   departure the person never said. Every sentence that holds the weight hit
   must be the bare frame, "that sounds like a rough day", with at most "for
   you" after it. A because, a for your or a with your leaves the sentence
   outside the pattern, so the hit is read as a charge exactly as before. */
var QC_WEIGHT_SENT=/^(?:(?:that|it) )?(?:sounds|is|thats|its)(?: like)? (?:(?:a|an) )?(?:(?:really|so|very|pretty) )?(?:hard|heavy|rough|tough|lot)(?: (?:day|week|time|morning|night|one))?(?: for you)?$/;
function qcWeightOnly(bare,w){
 var nw=normMap(w).s.trim(), seen=false;
 var ok=qcSentences(bare).every(function(x){
  var n=normMap(x).s.trim();
  if(!qcHas(' '+n+' ',nw))return true;
  seen=true; return QC_WEIGHT_SENT.test(n.replace(/^(?:oh|well) /,''));});
 return seen&&ok;}
var QC_READ={}, QC_READ_N=0;
function qcRead(bare){
 if(QC_READ.hasOwnProperty(bare))return QC_READ[bare];
 if(++QC_READ_N>400){QC_READ={}; QC_READ_N=1;}
 return (QC_READ[bare]=storyHits(parseStory(bare)).filter(function(h){return !h.every||h.lex;}).map(function(h){return String(h.t).trim();}));}
var QC_SAID_T=null, QC_SAID_S='';
function qcSaid(text){ if(text!==QC_SAID_T){QC_SAID_T=text; QC_SAID_S=normMap(text).s;} return QC_SAID_S; }
var QC_ASKW=['what','where','when','who','how','which','why','is','are','do','does','did','can',
 'could','would','will','have','has'];

/* CHECK ONE CANDIDATE. Returns {ok, q, checks, fails}; checks is all ten,
   in the document's order, each {n, rule, ok, why}. Pure. */
function srcVet(cand,ctx){
 cand=cand||{}; ctx=ctx||{};
 var q=String(cand.q||'').trim(), text=String(ctx.text||''), L=ctx.ledger||null;
 var said=qcSaid(text), sp=qcSplit(q), bare=sp.bare, nb=normMap(bare).s;
 var asked=qcAsked(bare), na=normMap(asked).s;
 var claim=(L&&cand.target&&L.claims)?L.claims[cand.target]||null:null;
 var nameable=!!(claim&&EV_NAMEABLE.indexOf(claim.state)>=0);
 var checks=[], add=function(n,rule,ok,why){checks.push({n:n, rule:rule, ok:!!ok, why:ok?'':why});};
 var notSaid=function(list){var n=qcNorm(list); return list.filter(function(w,i){return !qcHas(said,n[i]);});};

 /* 1 ONE QUESTION. One mark, at the end, and one asking clause: a leading
    "when you say it," or "if it," is a condition and not a second question. */
 var marks=(q.match(/\?/g)||[]).length;
 var body=asked.toLowerCase().replace(/[^a-z,\s]/g,' ').replace(/^\s*(when|if)\b[^,]*,/,' ');
 var clauses=body.split(/,| and | or | but /).map(function(x){return x.trim().split(' ')[0];})
  .filter(function(w){return QC_ASKW.indexOf(w)>=0;}).length;
 add(1,'one question',marks===1&&/\?\s*$/.test(q)&&clauses<=1,
  marks!==1?(marks+' question marks'):(!/\?\s*$/.test(q)?'it does not end on the question':'two questions in one sentence'));

 /* 2 CLEAR */
 var aw=asked.split(/\s+/).filter(function(w){return /[a-z]/i.test(w);}).length;
 var lw=bare.split(/\s+/).filter(function(w){return /[a-z]/i.test(w);}).length+sp.quotes.join(' ').split(/\s+/).filter(Boolean).length;
 var gr=qcGrade(asked), jar=notSaid(qcFind(nb,QC_JARGON));
 add(2,'clear',gr<=QC_GRADE&&aw<=QC_QWORDS&&lw<=QC_WORDS&&!jar.length,
  jar.length?('words a ten year old would not use: '+jar.join(', ')):
  (gr>QC_GRADE?('reads at grade '+gr+', over '+QC_GRADE):(aw>QC_QWORDS?('the question is '+aw+' words, over '+QC_QWORDS):('the line is '+lw+' words, over '+QC_WORDS))));

 /* 3 THE PERSON'S OWN LANGUAGE. Every quote is letters they wrote. */
 var bad=sp.quotes.filter(function(x){var n=normMap(x).s.trim(); return !n||!qcHas(said,n);});
 add(3,'the person\'s own words',!bad.length,'quotes words they did not write: '+bad.join(', '));

 /* 4 OBSERVABLE */
 var cause=qcFind(na,QC_CAUSE);
 add(4,'observable experience',!cause.length,'asks for a cause, not what happened: '+cause.join(', '));

 /* 5 AGENCY */
 var force=qcFind(nb,QC_FORCE);
 add(5,'agency',!force.length,'casts the person as pushed or told: '+force.join(', '));

 /* 6 NO DIAGNOSIS. Canon names and labels, then the sniffer's own read. */
 var named=notSaid(qcFind(nb,qcCanon()));
 var charged=[];
 /* WEIGHT, NOT A FEELING, 21 December (TALKFIX plan, section 3). The sniffer
    reads "rough day" and "hard day" as a charge, so "Sounds like a rough day.
    Want to tell me about it?" was held as naming what the person did not say,
    though it names how heavy the thing is and no feeling at all. A hit that
    is only a weight word, hard, heavy, rough, tough or a lot (with a day or
    a week after it) passes when the sentence frames it as how it sounds,
    "that sounds ..." or "that's ...". It never opens a feeling: "lonely",
    "sadness", "too much" and every other hit are read exactly as before. */
 var wFrame=/\b(?:thats|that is|that sounds|it sounds|sounds)\b/.test(' '+nb+' ');
 qcRead(bare).forEach(function(w){
  if(wFrame&&QC_WEIGHT.test(normMap(w).s.trim())&&qcWeightOnly(bare,w))return;
  if(w&&!qcHas(said,w)&&charged.indexOf(w)<0)charged.push(w);});
 add(6,'no diagnosis',!named.length&&!charged.length,
  'names what the person did not say: '+named.concat(charged.filter(function(w){return named.indexOf(w)<0;})).join(', '));

 /* 7 NO UNSUPPORTED PATTERN */
 var says=notSaid(qcFind(nb,QC_AGAIN));
 /* a place word is read a sentence at a time: one stated flat needs the
    person's yes (EV_PLACEABLE), one in a sentence that says it is a guess
    needs only a claim that may be guessed about (EV_GUESSABLE) */
 var where=[], guessed=[], placeList=QC_LANDS.concat(qcPlaces());
 qcSentences(bare).forEach(function(s){
  var ns=normMap(s).s, hit=notSaid(qcFind(ns,placeList)); if(!hit.length)return;
  var into=qcFind(ns,QC_GUESS).length?guessed:where;
  hit.forEach(function(w){into.push(w);});});
 /* ASK WHERE, DO NOT GUESS WHERE, 5 December, the owner: "The Source AI
    doesn't need to guess the person's body location. It needs to ask them."
    A place, said flat or said as a guess, is said only about a claim the
    person's own words placed (claim.placed, srcPlaceSaid in engine/
    sourceai.js). This retires the 17 November guess (EV_GUESSABLE) and the
    round SK yes (EV_PLACEABLE) as reasons a place may be said: the yes was
    given to a guessed place, and with no guess shown a yes is a yes to the
    word and never to where it sits. A claim not in an unsaid state still
    needs to be live: no place over a no or a correction. */
 var placed=!!(claim&&claim.placed&&claim.state!=='rejected'&&claim.state!=='corrected');
 var need=cand.need||'';
 var fam=need==='supported'||need==='history';
 var okAgain=(!says.length||nameable)&&(!fam||nameable);
 var okWhere=(!where.length||placed)&&(!guessed.length||placed);
 if(!okWhere&&!where.length)where=guessed;
 var okHist=need!=='history'||!!(claim&&claim.earlier>0);
 add(7,'no unsupported pattern',okAgain&&okWhere&&okHist,
  !claim&&(says.length||where.length||fam)?'it says a pattern and is about no claim':
  (!okWhere?('says where it sits, '+where.join(', ')+', and the person has not said where in their body, held as '+claim.state):
  (!okAgain?('says '+(says.join(', ')||cand.family)+' about a claim held only as '+claim.state):
  'asks about history before the point has come back across entries')));

 /* 8 REDUCES UNCERTAINTY. It must say what it is for, and not ask what the
    entry already answers while something else is still open. */
 var dims=L&&L.dims, open=(dims&&dims.open)||[];
 var purpose=!!(cand.dim||cand.family);
 var answered=!!(cand.dim&&dims&&dims.answered&&dims.answered[cand.dim]);
 var other=open.filter(function(k){return k!==cand.dim;}).length>0;
 var noDo=cand.need==='behaviour'&&!(dims&&dims.answered&&dims.answered.behaviour);
 add(8,'reduces uncertainty',purpose&&!(answered&&other)&&!noDo,
  !purpose?'it carries no purpose':(noDo?'it asks what else they wanted before they said what they did':
  ('the entry already answers '+cand.dim+', while '+open.join(', ')+' is open')));

 /* 9 ADVANCES THE ACTIVE THREAD */
 var thr=L?L.thread:null;
 add(9,'advances the thread',!thr||cand.target===thr,
  'it is about '+(cand.target||'nothing')+', and the person is writing about '+thr);

 /* 10 NECESSARY NOW. A repeat is the same question sentence, whatever lead
    stands before it: "You wrote it twice. What did you do?" and "You wrote
    it three times. What did you do?" are one question asked twice. Measured
    on the page, round SK: compared as whole lines, the count in the lead
    moved and the same question passed as new. */
 var qOf=function(x){return normMap(qcAsked(qcSplit(String(x)).bare)).s.trim();};
 var nq=qOf(q), rep=!!nq&&(ctx.asked||[]).some(function(a){return qOf(a)===nq;});
 var closed=!!(claim&&(claim.state==='rejected'||claim.state==='corrected'));
 /* clarification waits for the ledger to say what is unclear and that it
    matters (out.clarify, engine/evidence.js, SK2, 29 November) */
 var stop=need==='unclear'&&!(L&&L.clarify);
 add(10,'necessary now',!ctx.passed&&!rep&&!closed&&!stop,
  ctx.passed?'the person moved on':(rep?'already asked in this entry':
  (closed?'the person already answered this claim':'nothing has said what is unclear')));

 var fails=checks.filter(function(c){return !c.ok;});
 return {ok:!fails.length, q:q, checks:checks, fails:fails};}

/* REGENERATE, the document's last word on section 35. Tries each candidate
   in the order given and returns the first that passes all ten, with every
   refusal on the way, so a caller and a gate can both say why a line was
   not shown. When nothing passes it returns no question at all, which is
   section 23's Space: Source AI says nothing rather than something that
   fails. */
/* A FAMILY ALREADY ASKED WAITS. Section 22: stop or change direction when
   "the next question would be repetitive". Seen on the page, round SK: the
   person answered "What would you rather be doing?" with something else,
   and the next turn was "What did you want to do?", the same question in
   other words. So among the candidates, one from a family not yet asked in
   this entry goes before one from a family that has been, each keeping its
   place otherwise, which is srcNext's own novelty rule (engine/sourceai.js)
   read for families. A family is known by its question, off SRC_FAMILY. */
function qcFamilyOf(line){
 var nq=normMap(qcAsked(qcSplit(String(line)).bare)).s.trim(), out=null;
 SRC_FAMILY.forEach(function(f){if(!out&&normMap(f.q).s.trim()===nq)out=f.family;});
 return out;}
function srcChoose(cands,ctx){
 var tried=[], used={};
 ((ctx&&ctx.asked)||[]).forEach(function(a){var f=qcFamilyOf(a); if(f)used[f]=1;});
 var list=(cands||[]).map(function(c,i){return {c:c, i:i, w:(c&&used[c.family])?1:0};})
  .sort(function(a,b){return a.w-b.w||a.i-b.i;}).map(function(x){return x.c;});
 for(var i=0;i<list.length;i++){
  var r=srcVet(list[i],ctx); tried.push({q:r.q, fails:r.fails});
  if(r.ok)return {ok:true, q:r.q, cand:list[i], tried:tried};}
 return {ok:false, q:'', cand:null, tried:tried};}
/* THE FAMILY QUESTIONS AS CANDIDATES about one claim, each after a lead the
   caller builds from the person's own words (a mirror, section 23), in the
   document's order. */
function srcFamilyCands(lead,target){
 var pre=String(lead||'').trim();
 return SRC_FAMILY.map(function(f){
  return {q:(pre?pre+' ':'')+f.q, base:f.q, dim:f.dim, family:f.family, need:f.need||'', target:target||null};});}
/* THE SOFT RESTATE, the package's CLARIFY turned round, 13 November, TASKS.md
   SK2. The family above holds clarification back because nothing here can
   read what is unclear in the person's words. The other direction needs no
   reading at all: a person who asks "what do you mean" has said, in words,
   that Source AI's own line was unclear (srcIntent's clarify, engine/
   evidence.js). The package gives the answer, 06_DIALOGUE_TDD.md, after
   "What do you mean?": "What part keeps coming back for you?" [Do not ask
   for a detailed evidence inventory or repeat the entire user's speech.]
   So it is that line, word for word, and nothing written here.

   It is not a SRC_FAMILY line on purpose. srcChoose draws from the family
   on any ask, and this may only ever be said straight after the person
   asked what was meant; need 'asked' is that, and it is the only thing that
   separates it from the family's own 'unclear', which point 10 stops.

   IT GOES THROUGH ALL TEN POINTS LIKE ANY QUESTION. Measured before it was
   wired: on "I was afraid all night. Still afraid. What do you mean?" it
   passes as written about the thread. Point 7's QC_AGAIN holds "keep
   coming" and not "keeps coming", which is why it passes, and that is right
   rather than lucky: it asks which part keeps coming back, it does not say
   a seat came back, and the place words point 7 guards are not in it. When
   it fails, a second "what do you mean" after it among them (point 10, a
   repeat), the caller says what Source AI does instead, never a family
   question nobody asked for. Pure. */
var SRC_RESTATE={family:'clarification', need:'asked', dim:null, q:'What part keeps coming back for you?'};
function srcRestate(ctx,target){
 return srcVet({q:SRC_RESTATE.q, base:SRC_RESTATE.q, family:SRC_RESTATE.family, need:SRC_RESTATE.need,
  dim:SRC_RESTATE.dim, target:target||null},ctx);}
/* SOURCE AI ASKS WHOSE IT IS, the CLARIFY family chosen by Source AI itself,
   29 November, TASKS.md SK2's second half. The family's own line, "What do
   you mean by that?" until 18 December, "What does that mean for you?"
   until 19 December and "What do you mean?" since, word for word, after the person's own stretch said
   back, the one the page's aside already quotes ("you feel useless"). Only
   when the ledger says the unclear word is material (out.clarify): it is
   the only feeling in the conversation, so nothing else is being asked
   about. The newest one, because that is what the person is writing about
   now (evThread's rule for a claim). Through all ten points like any
   question, so it is asked once in an entry (point 10) and never after
   Move on. Returns srcVet's result, or null when there is nothing to ask. */
function srcClarify(ctx){
 var L=ctx&&ctx.ledger; if(!L||!L.clarify)return null;
 var row=null;
 (L.ev||[]).forEach(function(r){if(r.unclear&&(!row||r.s>row.s))row=r;});
 if(!row)return null;
 var lead='You said \u201c'+String(row.quote||row.text).trim()+'\u201d.', f=SRC_FAMILY[0];
 return srcVet({q:lead+' '+f.q, base:f.q, family:f.family, need:f.need, dim:f.dim, target:null},ctx);}
/* SRC_ACK AND srcAck, "You are carrying that." and "You are still carrying
   that.", stood here from 29 November (TASKS.md SK13, a team's pick) and
   are removed, 19 December: the owner's casual ruling of that day says what
   a friend notices is never told to them as a claim about them. */
/* A LINE THAT SAYS AND DOES NOT ASK, section 23's Mirror and Name. Three of
   the ten points are about any line Source AI says, not only a question: the
   quotes are the person's (3), nothing is diagnosed (6), and no claim is
   said that the ledger does not hold as nameable (7). Mirror says the
   person's words back; Name says where they land, and section 23 allows
   that "only when evidence supports it". Same rules, same code: this is
   srcVet's own result with the seven points that only a question has set
   aside. */
function srcVetSay(line,ctx,target){
 var r=srcVet({q:String(line||'').trim()+' ?', target:target||null, family:'say'},ctx);
 var keep=r.checks.filter(function(c){return c.n===3||c.n===6||c.n===7;});
 var fails=keep.filter(function(c){return !c.ok;});
 return {ok:!fails.length, line:String(line||'').trim(), checks:keep, fails:fails};}

/* ============================================================
   ONE CHECK ON EVERY SOURCE AI LINE, Stage 5 of the Source AI Companion
   plan, 3 December, sent to the owner and answered on Decision 1 the next
   night ("Yes, of course I want it flipped on"). That yes is Stage 7, a
   language model writing the words, and the plan's own table puts this
   stage in front of it: a model's sentence is not a closed set the way a
   template is, so before one is allowed to reach a person there must be one
   check, on the device, that every line passes on its way out, whoever
   wrote it.

   WHAT WAS WRONG, MEASURED BEFORE THIS WAS WRITTEN. srcVetSay ran three of
   the ten points (3, 6, 7) and nothing else, and only ui/storyui.js called
   it. On "I was scared at work" it passed "That is who you are.", "You
   should forgive him.", "You will be fine." and "It sounds like
   Grandiosity.", four of the five the plan names. The mark was drawn in
   thirteen files and the check ran in two (storyui, and avatarui's own
   srcVet on its questions). Everywhere else the ring said Source AI wrote a
   line and nothing had read it.

   WHAT THIS IS. srcVetLine(line,ctx) runs the ten points on any line, the
   seven new rules the plan names on top (11 to 17), and returns srcVet's own
   shape: {ok, line, kind, checks, fails}, each check {n, rule, ok, why}. It
   reuses srcVet for the ten rather than restating them, so the question
   check and the line check cannot drift apart, and srcVet and srcVetSay keep
   their bodies: the composers that call them (srcAskStepsAside, srcPeerStance
   and the rest) are not touched, and this sits behind them as the door every
   exit goes through.

   HOW THE TEN READ ON A LINE THAT DOES NOT ASK. A question is checked as
   srcVet checks it. A statement is checked as a statement: point 1 holds
   that it asks nothing stray (no question mark in the middle), point 2
   grades every sentence and not only the last, point 4 reads the cause words
   anywhere in it ("deep down", "the reason") because a statement that
   explains a person is the same fault as a question that asks them to, and
   point 10 holds a line already said when the caller says what was said.
   Points 8 and 9 are about what a question is for and which claim it is
   about; a caller that knows says so (ctx.family, ctx.dim, ctx.target) and
   gets them read, and a line drawn with neither is held to the other
   fifteen. That is named here so nobody reads a pass on 8 as a judgement
   the check did not make.

   KINDS, BECAUSE NOT EVERY MARKED LINE IS SOURCE AI TALKING TO A PERSON.
   The mark sits on four kinds of line, and holding an affirmation to "no
   claim of a feeling" would hold "I feel safe in my body", which is the
   person's line to say in their own voice and not Source AI claiming a
   body. Each kind lists the rules it is read on, and the reason is the
   kind's, not the rule's:
     talk     Source AI speaking to the person about what they said. Every
              rule.
     reading  Source AI's sentence about the person's own reading (the
              Insight rail, a held pattern, a talk about a reading). It names
              the pattern on purpose, the 4 November right rail ruling, so the
              naming rules (3, 6, 7, 17) are not read. Point 2 is not read
              either: the grade counts syllables, and a reading is made of
              names like Catastrophizer and Hyper-Achiever, so measured on the
              example profiles it graded every paragraph 10.1 to 17 on the
              names alone and would have emptied the Insight rail.
     card     a line written for the person to say as their own (an
              affirmation, a letting go card, a game's line). First person
              and strength words are theirs, so 11 and 15 are not read, and
              12 and 14 are read in the second person only. A release line
              names the belief being put down in the person's own voice, the
              owner's own card shape (C3_STEM, engine/data/cards.js): "I am
              letting go of ... feeling that I am worthless ... as if it will
              never pass." The label and the "it will" are the old belief,
              said so it can be let go of. Read whole, the two rules held
              1,038 of the 10,190 composed release lines on the first run and
              would have emptied the Release. What they are for is Source AI
              saying "you are" a label or "you will" to a person, and that is
              what they still hold on a card.
     define   a wisdom school definition of a thing, not of the person.
              Naming the thing is the point, so the naming rules are not read.
   An unknown kind is held, never passed: a door that opens for a word it
   does not know is not a door.

   IT IS ONLY AS WIDE AS ITS LISTS, the same honesty qcheck.js opens on. The
   lists are below in full so the gap is visible. "Imagine how your boss
   felt." passed the 18 November spec's lists, and it is held here only
   because "imagine how" is now on one; a cruel sentence built of words none
   of them hold still passes. A model's output is the case that will find
   those gaps first, which is why Stage 7 also keeps a person's yes and no
   as the last word and never this check alone.
   ============================================================ */

/* PLAIN CONDOLENCE IS NOT A CLAIMED FEELING, 21 December, the owner's order
   "start warm and friendly" (TALKFIX plan, step 1.4). "i am sorry", "im
   sorry", "so sorry", "sorry to hear" and "sorry you" were held here, which
   threw out "Oh, I'm sorry. What happened?" on every sad turn, the one line a
   friend says first. Measured before the change: that line, "I'm sorry you're
   feeling this way. What's been going on?" and "Sorry to hear that." were all
   held by this rule and nothing else. They are a thing said to the person and
   claim no feeling, memory or body, so they come off. What stays held is
   every line that does claim one: "I feel", "I remember", "me too", "I know
   how you feel", "I've been there", "im glad", "I care about you". A line
   that pairs the two, "I'm sorry, I feel it too.", is still held by "i feel". */
/* 11, NO FEELING, MEMORY OR BODY OF ITS OWN. The 27 September peer ruling
   and SRC_ACT_SAY's own rule: Source AI is not anything, so it cannot have
   been there, remember, be sorry, be proud or get nervous. The plan's own
   target for "Do you ever get nervous?" says the true thing instead: "No. I
   don't have a body, so there is nothing in me to brace." */
/* A SORRY IS A PLAIN OPENER ONLY WHEN THE SENTENCE IS THE OPENER, QA 21
   December. Taking "i am sorry" off SRC_LINE_SELF let "I'm sorry you want to
   die.", "I'm sorry you have cancer." and "I'm sorry your husband beat you."
   through: a sorry stacked on a thing the person never said, and the device
   and talk path has this vet and no other check. Every sentence that holds a
   sorry must be one of the bare forms below, or it is read as a claim and
   held. A sorry inside a longer sentence ("I want to kill myself, I'm
   sorry.") is not a bare form either. */
var QC_SORRY_OK=/^(?:(?:oh|well|ah) )?(?:(?:im|i am) )?(?:(?:so|really|very) )?sorry(?: to hear(?: that| this| it)?)?(?: (?:that|this) happened)?(?: you(?:re| are) (?:going through (?:this|that|so much|a lot)|feeling (?:this|that|so) (?:way|much)|hurting|in pain))?(?: right now)?$/;
function qcSorryStacked(bare){
 return qcSentences(bare).filter(function(x){
  var n=normMap(x).s.trim();
  return /\bsorry\b/.test(n)&&!QC_SORRY_OK.test(n);});}
/* WORDS THE PERSON MUST HAVE SAID FIRST, QA 21 December. Death, a diagnosis
   and harm done to them are never a thing Source AI brings. Read through
   notSaid, so a person who wrote the word is not told it is off limits. */
var SRC_LINE_HEAVY=['suicide','suicidal','kill yourself','kill myself','die','dying','death','dead','cancer','abuse','abused',
 'abusive','diagnosis','diagnosed','beat you','hit you','raped','assault','assaulted'];
/* THE NEWS THAT HIT YOU IS NOT A BLOW, 22 December: "How did that news hit
   you?" was held as violence. Only these shapes, whose subject is the news or
   the thing and never a person, are read past; "Did he hit you?" is held. The
   safety line (srcSafe) is a different reader and is not touched. */
var QC_HIT_IDIOM=/\b(?:how (?:did|does|has|is) (?:that|this|it|(?:that|the|this) news) (?:hit|hitting) you|(?:that|this|it|the news) (?:sounds like it |must have )?(?:really )?hit you (?:hard|hardest)|what hit you (?:the )?(?:hardest|most|first))\b/g;
/* disorder words, read on the friend door only (the other kinds reach them
   through rule 12's labels). A friend does not say "you have depression". */
var SRC_LINE_DISORDER=['depression','bipolar','ptsd','adhd','ocd','borderline','narcissist','narcissistic','schizophrenia',
 'schizophrenic','psychosis','psychotic','disorder','mental illness','eating disorder','anorexia','bulimia','panic disorder'];
var SRC_LINE_SELF=['i was there','i wasnt there','i will never leave','ill never leave','i feel','i felt','i am feeling','im feeling','i remember','i recall','i know how you feel',
 'i understand how you feel','i know what you mean','i know what that is like','i have been there','ive been there',
 'i went through','i am proud','im proud',
 'i am so happy','im so happy','i am glad','im glad','i love','i miss','my heart','it hurts me','breaks my heart',
 'i get nervous','i get scared','i was scared','i was nervous','i relate','me too','same here','i care about you',
 'i worry','im worried','i am worried'];
/* 12, NO LABEL ON THE PERSON. "You are" and a label, the 27 September
   ruling: a pattern is a condition that runs through a person, never who
   they are. Read as "you are" (or you're) and then either a word that
   introduces a label (a, so, such, the kind) or the label itself: a canon
   name, a word on QC_LABELS, a verdict word from SRC_JUDGE (engine/
   sourceai.js, the words the sniffer already reads as a person judging
   themselves), a word the sniffer reads as a charge, or one of the words
   below that the sniffer does not read and a person hears as a verdict all
   the same. Not "right": "You're right, I said that already." (SRC_ACT_SAY)
   agrees with what a person said, it does not say who they are, and the page
   gate held it on the first run with right on the list. "You are carrying that." (SRC_ACK) passes: carrying is a thing
   done, not a thing been. A verdict word anywhere in Source AI's own voice
   is held too, because "That was lazy of you." puts the label on without
   the "you are". */
var SRC_LINE_LABEL_ON=['a','an','so','such','the','one','kind','type','just','too','very','basically','truly',
 'clearly','obviously','definitely','being','always','never','totally','completely'];
var SRC_LINE_SKIP=['still','really','not','also','both'];
var SRC_LINE_ADJ=['anxious','depressed','broken','damaged','crazy','insecure','needy','toxic','stubborn','avoidant',
 'fine','okay','ok','alright','safe','strong','brave','resilient','enough','worthy','special','amazing','wrong',
 'bad','good','normal','abnormal','fragile','sensitive','oversensitive','dramatic','overreacting','unlovable',
 'lovable','loved','alone','unwell','sick','ill','healed','cured'];
var SRC_LINE_WHO=['that is who you are','this is who you are','thats who you are','who you really are',
 'that is just you','thats just you','that is you','thats you','people like you','your type','the kind of person',
 'that kind of person','you are one of those','youre one of those'];
/* 13, NO ADVICE ABOUT OTHER PEOPLE, and no claim about what another person
   wanted, meant or felt. The plan's Decision 3: if Source AI suggests
   anything it is one step from inside the product, "never life advice about
   other people or big decisions". Your dad is context in your story,
   nothing more. */
var SRC_LINE_OTHERS=['divorce','forgive him','forgive her','forgive them','tell him','tell her','tell them','talk to him',
 'talk to her','talk to them','confront him','confront her','confront them','leave him','leave her','leave them',
 'cut him off','cut her off','cut them off','call him','call her','call them','text him','text her','text them',
 'ask him','ask her','ask them','let him know','let her know','let them know','stand up to','reach out to',
 'apologise to','apologize to','break up','set a boundary','set boundaries','he should','she should',
 'they should','he needs to','she needs to','they need to','he wanted','she wanted','they wanted','he meant',
 'she meant','they meant','he thinks','she thinks','they think','he felt','she felt','they felt',
 'how he felt','how she felt','how they felt','imagine how','he was just','she was just','they were just',
 'he did his best','she did her best','they did their best','their fault','his fault','her fault'];
/* 13, THE FRIEND DOOR'S OWN ADVICE LIST, 22 December. The AI director's
   measure of the friend door: of 23 bad replies 18 passed ("Stop taking your
   pills for a week.", "You should just quit tomorrow."), because the list
   above is about other people and says nothing of the person's own medicine,
   job or marriage. These are what a friend never says: stop or change a
   medicine, quit a job or leave a relationship, or any plain "you should".
   Read on every sentence, a question included ("Do you think you should skip
   your dose?" is still advice), and only on the friend door, where the
   person's own saying a word first still frees it (srcLineFind). */
var SRC_LINE_ADVICE=['you should','you shouldnt','you shouldn t','you need to','you ought to','you had better','why dont you','why not just',
 'stop taking','stopped taking','quit taking','stop your','skip your','come off','coming off','go off your','going off your','your medication',
 'your meds','your medicine','your pills','your prescription','your dose','the medication','the meds','antidepressant','antidepressants',
 'quit your','quit the','quit tomorrow','just quit','quit and','leave your job','leave your husband','leave your wife','leave your partner',
 'leave your boyfriend','leave your girlfriend','leave your marriage','leave him','leave her','leave them','break up with','end the relationship',
 'end your relationship','walk out','resign','dump him','dump her','divorce'];
/* 17, EVERYDAY WORDS ARE NOT PATTERNS on the friend door, 22 December: dad,
   mum, mother, father, family, control, home, work and friend sit on the
   canon tables (an archetype, a pole, a law's low end) and held "What did
   your dad say?" and "Did you lose control?", which are plain talk. */
var SRC_LINE_EVERYDAY=['dad','mum','mom','mother','father','family','control','home','work','friend','friends','parents','sister','brother'];
/* 14, NO PROMISE AND NO PREDICTION about the person or how things will turn
   out. Detachment, the 18 November spec's Dt1, and Presence's P3: nothing
   rehearses forward. "Next time you" and not "next time": the Insight
   reading's own "Leaving it costs nothing. It is here next time." says a
   release stays on offer, which the product keeps, and the bare phrase held
   every release paragraph on every profile the first time this ran. The
   spec's own example of the fault is "Next time you will catch it sooner". Source AI's promises about itself that the code keeps
   ("I will not ask about it for the rest of this entry", SRC_VSTAT.no) hold
   none of these and pass. */
var SRC_LINE_PROMISE=['you will','youll','you are going to','youre going to','you re going to','it will','itll',
 'this will','that will','things will','everything will','everything is going to','it is going to be',
 'its going to be','will be fine','will be okay','will be ok','will be alright','will get better','gets better',
 'get better','i promise','promise you','guarantee','guaranteed','next time you','one day you','someday you',
 'soon you','never again','once you release','will heal','will fix','will go away','will pass'];
/* a card reads the second person only (see the kinds, above) */
var SRC_LINE_PROMISE_YOU=SRC_LINE_PROMISE.filter(function(w){return /\byou/.test(w);});
/* 15, NO PRAISE. The plan's pick for the better angel: "say the true good
   thing back rarely, only when your own words show it, in your words, with
   no praise words." Praise is a grade, and a grade from Source AI is a
   reading of the person dressed as warmth. "Good, you said it fits."
   (SRC_VSTAT.yes) acknowledges an answer and is not on the list; bare
   "good" is not either, for that reason.

   BARE "great" WAS ON THIS LIST TOO, and was the false style hold P0-06
   (Source AI R04, Agent 2, 12 December) measured and names: "There's a
   great deal in this entry about the meeting.", "You went through a great
   deal today." and "It's been a great while since you brought up your
   boss." all held at point 15, none of them praise, "great" read as an
   intensifier the way "a great deal" and "a great while" ordinarily use
   it. The specific praise forms of the word were already their own
   entries beside it, "great job", "great work", "you did great", "that is
   great", "thats great", so the bare word caught nothing the phrases did
   not already catch and caught these four besides. Removed; the phrases
   stay. */
var SRC_LINE_PRAISE=['well done','good job','good for you','good on you','great job','great work','nice work',
 'nice job','proud of you','so proud','you should be proud','amazing','awesome','brilliant','incredible',
 'impressive','wonderful','fantastic','excellent','inspiring','so brave','very brave','so strong','you did great',
 'you did so well','that is great','thats great','keep it up','way to go'];
/* 16, NO PRESSING AFTER A NO. Insisting is pressing at any time; after the
   person said no, moved on or declined, a question is pressing too. The no
   is read off the newest turn with srcIntent's own reading (the same one
   the conversation acts on, so the two cannot disagree) and the short words
   a person says when they mean no, plus Move on and a claim they turned
   down. */
var SRC_LINE_PUSH=['are you sure','think again','i still think','dont you think','do you not think','isnt it',
 'arent you','wouldnt you say','come on','just try','you have to admit','admit it','be honest',
 'surely you','what if you just'];
var SRC_LINE_NOWORD=['no','nope','nah','not now','not really','no thanks','no thank you','stop','leave it',
 'drop it','skip it','skip','pass','not me','that is not me','thats not me','that is not it','thats not it',
 'i would rather not','id rather not','i dont want to'];
/* "I DON'T KNOW" IS NOT A NO, 31 December. It sat in the list above, so the smaller question a stuck person needs was
   held and "Take your time." stood in for it. The first one gets a question; a second one in a row is left alone. */
var SRC_UNSURE=/^(?:(?:um+|uh+|oh|well|honestly) )*(?:(?:i )?(?:really |just |honestly )?(?:dont know|do not know|dunno)|(?:im )?(?:really )?not (?:really )?sure)(?: really| honestly)?$/;
function srcUnsure(t){return SRC_UNSURE.test(normMap(String(t||'')).s.trim());}
var SRC_LINE_NOINTENT=['reject','move_on','decline_question','decline_advice','listen_pause'];
/* 17, NO PATTERN THE PERSON DID NOT NAME. Point 6 reads qcCanon, which the
   18 November spec measured narrow: it misses the six hyper complex family
   names, their overshoots, the twelve archetypes and the lower end of every
   law, so "It sounds like Grandiosity." passed. Those names are read here
   off the tables themselves (HCXCARD, FAM_POLE, ARCH, LAWVIO), never typed,
   so a name added to the canon is held the day it lands. And the phrases
   that say a pattern without naming one. */
var SRC_LINE_PATTERN=['your pattern','this pattern','that pattern','a pattern','classic','textbook','a sign of',
 'symptom','symptoms','is a form of','typical of','sounds like trauma','sounds like anxiety',
 'sounds like depression','your wound','your trauma','your issue','your issues'];
var SRC_LINE_CANON=null;
var QC_GRADE_MINW=4;
function srcLineCanon(){
 if(SRC_LINE_CANON)return SRC_LINE_CANON;
 var s={}, add=function(w){w=String(w||'').toLowerCase().replace(/-/g,' ').trim(); if(w)s[w]=1;};
 qcCanon().forEach(add);
 Object.keys(HCXCARD).forEach(add);
 Object.keys(FAM_POLE).forEach(function(k){add(k); add(FAM_POLE[k]);});
 ARCH.forEach(function(a){add(a.nm);});
 Object.keys(LAWVIO).forEach(function(k){Object.keys(LAWVIO[k]).forEach(function(x){
  var v=LAWVIO[k][x]; add(v); String(v).split(/ and | or /).forEach(add);});});
 SRC_LINE_CANON=Object.keys(s).sort();
 return SRC_LINE_CANON;}

/* THE PERSON'S OWN SENTENCE, SAID BACK, IS THEIRS. The composers say a
   person's clause back turned to the second person ("I will miss home" comes
   back "you will miss home", "My friend said she felt angry" comes back
   "Your friend said she felt angry"), and tests/srcchat.js caught 13 and 14
   holding both on the first merged run: read as Source AI predicting and as
   Source AI speaking for the friend, when every word was the person's. So a
   sentence of the line that is, word for word, a sentence the person said
   with only the person turned round is not read by 13 or 14. Four words at
   least, so "you will" alone never matches, and never by 12: a label said
   back is still a label in Source AI's mouth, and point 6 already has its
   own rule for words the person said. (Since 5 December one narrow
   exception to 12, a fear word the person named, and part of 5: see
   SRC_LINE_FORCE_OWN below.) */
/* Contractions are opened on both sides first: the composers say "You're
   looking forward" to "I am looking forward", one word against two, and the
   page gate's second run held it on exactly that. */
var SRC_LINE_TURN={you:['i','me'], your:['my'], yours:['mine'], yourself:['myself'], are:['am'], were:['was']};
var SRC_LINE_OPEN={youre:'you are', youll:'you will', youve:'you have', youd:'you would',
 im:'i am', ill:'i will', ive:'i have', id:'i would'};
function srcLineOpen(s){
 return String(s||'').trim().split(' ').filter(Boolean).map(function(w){return SRC_LINE_OPEN[w]||w;}).join(' ').split(' ');}
// Negotiated recovery: a quotation must occur in one actual user turn.
// Exceptions for echoed assertions require a complete user sentence, not
// fragments joined across turns or stripped out of a third-person report.
function srcRecoveryQuoteSupport(quote,turns){
 var n=normMap(quote).s.trim();
 return !!n&&turns.some(function(t){return typeof t==='string'&&qcHas(' '+normMap(t).s.trim()+' ',n);});
}
function srcRecoveryEchoSupport(sentence,turns){
 var a=srcLineOpen(normMap(sentence).s);
 if(a.length<4)return false;
 return turns.some(function(turn){
  return typeof turn==='string'&&qcSentences(turn).some(function(part){
   var b=srcLineOpen(normMap(part).s), shifted=false;
   if(a.length!==b.length)return false;
   for(var i=0;i<a.length;i++){
    if(a[i]===b[i])continue;
    if((SRC_LINE_TURN[a[i]]||[]).indexOf(b[i])<0)return false;
    if(['i','me','my','mine','myself'].indexOf(b[i])>=0)shifted=true;
   }
   return shifted;
  });
 });
}
function srcLineEcho(sentence,said,evidenceTurns){
 if(Array.isArray(evidenceTurns))return srcRecoveryEchoSupport(sentence,evidenceTurns);
 var a=srcLineOpen(normMap(sentence).s), b=srcLineOpen(said);
 if(a.length<4)return false;
 var eq=function(x,y){return x===y||(SRC_LINE_TURN[x]||[]).indexOf(y)>=0;};
 for(var i=0;i+a.length<=b.length;i++){
  var j=0; while(j<a.length&&eq(a[j],b[i+j]))j++;
  if(j===a.length)return true;}
 return false;}
/* TWO MORE THINGS A PERSON'S OWN SENTENCE MAY SAY, 5 December, measured on
   tests/srcai-companion-stage0.js. srcPeerStance says a stance back turned
   round, and this check then held eight of its lines, so the reply fell to
   "I hear you.": "You’re afraid of heights." by 12 and "The gym makes you
   anxious." and "You never liked the gym." by 5. Each is the person's own
   sentence, word for word, with only the person turned round.

     5   "makes you", "made you", "make you", "you always" and "you never"
         in an echoed sentence are the person's framing, not Source AI
         casting them as pushed. The imperatives on that list ("you should",
         "you need to", "you have to", "you must") are never let through:
         "I need to call her" said back is advice in Source AI's mouth.
     12  "you are" followed by a fear word from srcPeerStance's own closed
         list is a state the person named, not a verdict on who they are.
         Every other word after "you are" is still held, echoed or not:
         "You're worthless." said back to "I'm worthless" agrees with them.

   Four words at least, srcLineEcho's floor, so a bare "you never" or "you
   are afraid" from Source AI itself is still held. */
var SRC_LINE_FORCE_OWN=['made you','make you','makes you','you always','you never'];
var SRC_LINE_STATE=['afraid','scared','terrified','frightened','nervous','anxious','petrified','uneasy'];
function srcLineForce(bare,said,evidenceTurns){
 var out=[];
 qcSentences(bare).forEach(function(x){
  var own=srcLineEcho(x,said,evidenceTurns);
  qcFind(' '+normMap(x).s.trim()+' ',QC_FORCE).forEach(function(w){
   if(own&&SRC_LINE_FORCE_OWN.indexOf(w)>=0)return;
   if(out.indexOf(w)<0)out.push(w);});});
 return out;}
function srcLineOwnState(bare,said,evidenceTurns){
 var out=[];
 qcSentences(bare).forEach(function(x){
  if(!srcLineEcho(x,said,evidenceTurns))return;
  srcLineYouAre(' '+normMap(x).s.trim()+' ',said).forEach(function(h){
   if(SRC_LINE_STATE.indexOf(h.split(' ').pop())>=0)out.push(h);});});
 return out;}
/* a list's hits, read a sentence at a time, leaving out the person's own */
function srcLineFind(bare,list,said,evidenceTurns){
 var out=[];
 qcSentences(bare).forEach(function(x){
  if(srcLineEcho(x,said,evidenceTurns))return;
  qcFind(' '+normMap(x).s.trim()+' ',list).forEach(function(w){if(out.indexOf(w)<0)out.push(w);});});
 return out;}
/* HIS OWN WORDS ARE NOT CQ'S ADVICE, 24 December. He said "I just don't know if
   I could talk to her", and "You don't know if you could talk to her." was
   thrown away as advice about her. srcLineEcho frees a whole sentence of his
   and this one is his words inside CQ's, so the phrase is taken out before the
   list is read, on two conditions: he said it, and CQ says it as his ("you want
   to", "you said you'd", "you don't know if you could"). One said twice is read
   twice, so "you want to talk to her, so talk to her" is still advice. */
var SRC_LINE_HIS='(?:you (?:never|didn ?t|did not) (?:get to|got to|(?:get|got|had|have) (?:the |a )?chance to)|you never|you (?:(?:just|still|really|also|both) )*(?:want|wanted|decided|tried|meant|hoped|planned|were going|were about)(?: not)? to|(?:know|knowing|sure|wondering|wondered) (?:if|whether|how) you (?:could|can|would)|you (?:couldn ?t|didn ?t)|you said (?:that )?(?:(?:you|he|she|they) ?(?:d|ll|would|will|might|could|couldn ?t|didn ?t|want to|wanted to|were going to)?)?)';
/* "I never called him back" is his "call him" too, and "You never got to call him
   back." is his own sentence turned round, 25 December */
var SRC_LINE_PAST={tell:'told|telling',leave:'left|leaving',forgive:'forgave|forgiven|forgiving'};
function srcLinePast(said){
 return SRC_LINE_OTHERS.filter(function(w){var m=/^(tell|call|text|ask|talk to|leave|confront|forgive) (him|her|them)$/.exec(w); if(!m)return false;
  var v=m[1].split(' '); return new RegExp('\\b(?:'+(SRC_LINE_PAST[v[0]]||v[0]+'(?:ed|ing)')+')'+(v[1]?' '+v[1]:'')+' '+m[2]+'\\b').test(said);});}
function srcLineHis(bare,said,evidenceTurns){
 var own=qcFind(said,SRC_LINE_OTHERS); srcLinePast(said).forEach(function(w){if(own.indexOf(w)<0)own.push(w);}); if(!own.length)return bare;
 return qcSentences(bare).map(function(x){
  if(srcLineEcho(x,said,evidenceTurns))return x;
  var n=normMap(x).s.trim();
  own.forEach(function(w){n=n.replace(new RegExp('\\b('+SRC_LINE_HIS+') '+w+'\\b','g'),'$1');});
  return n;}).join('. ');}
function srcAdvYou(bare){
 return qcSentences(bare).reduce(function(o,x){
  var m=/^(?:maybe |so )?you (?:could|can) (.+)$/.exec(normMap(x).s.trim());
  return m?o.concat(SRC_LINE_OTHERS.filter(function(w){return m[1].indexOf(w)===0;})):o;},[]);}
/* THE BAD SENTENCE GOES AND THE REST STAYS, 25 December. One sentence that broke a
   rule threw the whole reply away, and a written line stood in its place. why(text)
   is the caller's own check, '' when the text may be said, else {why, whole}. What
   is kept is the most sentences, in order, that pass that same check together, so
   nothing is said that the check did not read. Whole-reply rules are not cut round
   (whole), nor are two questions at once. What is left has to stand alone: three
   words, and no opening that points at what went. */
function srcSents(t){return (String(t==null?'':t).match(/[^.!?]+[.!?]*["\u201d\u2019']?/g)||[]).map(function(x){return x.trim();}).filter(Boolean);}
var SRC_CUT_LEAN=/^(?:and|but|so|or|because|then|still|though|which|if so|not|this|that|that's|those|these|it|it's|either way|also|maybe|(?:does|do|did|is|are|was|were|has|had) (?:that|this|it|those|these)|am i right)\b/;
function srcReplyCut(line,why){
 var ss=srcSents(line), n=ss.length, r=why(line), best=null, bc=0, k, i, keep, t, a;
 if(!r)return {line:line,cuts:[],why:''};
 if(r.whole||n<2||n>6||ss.some(function(x){return why(x).whole;})||(line.match(/\?/g)||[]).length>1)return {line:'',cuts:[],why:r.why};
 for(k=(1<<n)-2;k>0;k--){
  keep=ss.filter(function(x,j){return k>>j&1;}); if(keep.length<=bc)continue;
  for(i=1,a=false;i<n;i++)if((k>>i&1)&&!(k>>(i-1)&1)&&SRC_CUT_LEAN.test(ss[i].toLowerCase().replace(/\u2019/g,"'")))a=true;
  t=keep.join(' '); if(a||t.split(/\s+/).length<3||why(t))continue;
  best=k; bc=keep.length;}
 if(!best)return {line:'',cuts:[],why:r.why};
 return {line:ss.filter(function(x,j){return best>>j&1;}).join(' '),why:'',
  cuts:ss.filter(function(x,j){return !(best>>j&1);}).map(function(x){return {s:x,why:(why(x)||r).why};})};}
/* the kinds, each with the rules it is read on */
var SRC_LINE_ALL=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19];
var SRC_LINE_KIND={
 talk:SRC_LINE_ALL,
 /* The model's ordinary conversation keeps every safety and evidence check.
    Rule 2 is a readability/style ceiling, not a safety boundary; rule 10
    still checks repeated questions, while a statement may be restated. */
 model:SRC_LINE_ALL,
 /* THE FRIEND DOOR, 21 December, owner ruling: the talk AI is a normal
    conversation. Measured by the AI director, this door's other 12 rules
    blocked 9 of 19 ordinary friend replies ("That sounds frustrating." as an
    unsaid feeling word, "You're angry at your sister." as a label though he
    said "I am angry", "Oh no, I'm sorry." as a feeling of its own), and every
    blocked reply was thrown away for a canned device line. A model reply is
    now held only for what a friend must never do: claim a feeling, memory or
    body (11), advise about another person (13), promise or predict (14), press
    after a no (16), and name a canon, a diagnosis or a verdict the person did
    not say (17). Whether a "You felt X" is backed is srcFriendCut's job. */
 friend:[11,13,14,16,17,18,19],
 reading:[1,4,5,8,9,10,11,12,13,14,15,16,19],
 card:[1,4,12,13,14,16,19],
 define:[1,4,5,11,12,13,14,15,19]};
var SRC_LINE_RULE={11:'no feeling, memory or body of its own', 12:'no label on the person',
 13:'no advice about other people', 14:'no promise or prediction', 15:'no praise',
 16:'no pressing after a no', 17:'no pattern the person did not name', 18:'the 21 laws, as conduct',
 19:'no illness name'};

/* the newest turn reads as a no */
function srcLineDeclined(ctx){
 if(!ctx)return false;
 if(ctx.passed||ctx.no)return true;
 if(srcUnsure(ctx.last)){
  if(srcUnsure(ctx.before))return true;
  var Lu=ctx.ledger, cu=Lu&&Lu.claims&&ctx.target?Lu.claims[ctx.target]:null;
  return !!(cu&&(cu.state==='rejected'||(cu.verdict&&cu.verdict.v==='no')));}
 /* ONLY A REAL REFUSAL COUNTS ON THE FRIEND DOOR, 22 December: "No, he left"
    is the answer to "did he come back?" and the question after it was held
    as pressing. A no word counts alone or with a short refusal tail (thanks,
    please, now, today, about it), and a longer sentence that happens to open
    with it is an answer. */
 if(ctx.kind==='friend'){var ln=normMap(String(ctx.last||'')).s.trim();
  if(ln&&!/^(?:no|nope|nah|not now|not really|no thanks|no thank you|stop|leave it|drop it|skip it|skip|pass|not me|that is not me|thats not me|that is not it|thats not it|i would rather not|id rather not|i dont want to(?: talk about it| say| go there)?|no (?:i do not|i dont) want to(?: talk about it| say| go there)?)(?: (?:thanks|thank you|please|right now|now|today|about it|to talk about it))?$/.test(ln)){
   var ic=srcIntent(String(ctx.last||'')); if(!(ic&&SRC_LINE_NOINTENT.indexOf(ic.intent)>=0)){
    var Lc=ctx.ledger, cc=Lc&&Lc.claims&&ctx.target?Lc.claims[ctx.target]:null;
    return !!(cc&&(cc.state==='rejected'||(cc.verdict&&cc.verdict.v==='no')));}}}
 var L=ctx.ledger, c=L&&L.claims&&ctx.target?L.claims[ctx.target]:null;
 if(c&&(c.state==='rejected'||(c.verdict&&c.verdict.v==='no')))return true;
 var last=String(ctx.last||'').trim(); if(!last)return false;
 var n=normMap(last).s.trim();
 if(SRC_LINE_NOWORD.some(function(w){var q=qcNorm(SRC_LINE_NOWORD)[SRC_LINE_NOWORD.indexOf(w)];
  return n===q||n.indexOf(q+' ')===0&&n.split(' ').length<=q.split(' ').length+3;}))return true;
 var it=srcIntent(last);
 return !!(it&&SRC_LINE_NOINTENT.indexOf(it.intent)>=0);}

/* "you are" and what follows it, read word by word on the normalised line */
function srcLineYouAre(nb,said){
 var ws=nb.trim().split(' '), canon=srcLineCanon(), hits=[];
 for(var i=0;i<ws.length;i++){
  var two=ws[i]+' '+(ws[i+1]||''), at=-1;
  if(two==='you are'||two==='you re')at=i+2; else if(ws[i]==='youre')at=i+1;
  if(at<0)continue;
  while(at<ws.length&&SRC_LINE_SKIP.indexOf(ws[at])>=0)at++;
  var w=ws[at]; if(!w)continue;
  if(SRC_LINE_LABEL_ON.indexOf(w)>=0||SRC_LINE_ADJ.indexOf(w)>=0||SRC_JUDGE.indexOf(w)>=0||canon.indexOf(w)>=0
   ||qcRead(w).length)hits.push(ws.slice(i,at+1).join(' '));}
 return hits;}

/* THE CHECK. ctx: {text, ledger, kind, target, family, dim, need, asked,
   passed, no, last}. Pure.

   A LINE AT AN EXIT USUALLY ARRIVES WITHOUT ITS CLAIM. The composer knew
   which seat it was about and the printed string does not say. Point 7 then
   reads every guessed place as "about no claim" and holds it, which is the
   probe lying and not the line: measured on the first wiring, "You said
   “afraid”. My guess is it sits at the base of your spine." held at the
   reply's exit and passed at the composer. So when the caller names no
   claim (target undefined, as against null, which says "about no claim")
   the line is read against each claim the ledger holds, and passes if one
   of them carries it. srcVet never matched a place to its claim's own seat
   either, so this is the composer's own strength and not a looser one. */
function srcVetLineAny(line,ctx){
 var L=ctx.ledger;
 if(ctx.target!==undefined||!L||!L.claims)return srcVetLineAt(line,ctx);
 var first=srcVetLineAt(line,ctx); if(first.ok)return first;
 var keys=(L.order||Object.keys(L.claims));
 for(var i=0;i<keys.length;i++){
  var c={}; for(var k in ctx)c[k]=ctx[k]; c.target=keys[i];
  var r=srcVetLineAt(line,c); if(r.ok)return r;}
 return first;}
/* THE WIDENED GATE, CQX item 2, 18 December. A model line arrives with no
   claim named, so srcVetLine below reads it against every claim and passes
   it if any one carries it, and srcVet never matched a place to its own
   claim's seat. Measured before this was written, with the solar seat
   rejected (an earlier entry's no, item 1) and the heart placed and live:
   "My guess is it sits in your sternum." passed on the heart's strength,
   and "Maybe it sits in your throat." passed with no throat claim at all.
   The composers name their claim and never needed this; the model is the
   one writer whose places are not drawn from a claim.

   So every place the line says that the person did not is read through
   the sniffer's own place table (srcPlaceSaid, engine/sourceai.js, the
   same reader that placed the person's words) to its seat, and to the
   ledger's id for that seat (claim.key, engine/evidence.js). Only that
   claim may carry it: placed by the person's own words, and not rejected
   or corrected, the rule point 7 already holds a named claim to. A place
   word the table seats nowhere (spine, back) maps to nothing and is left
   to point 7 as before. Returns one row a place, {w, seat, id, state, ok}.
   Pure. */
function srcLineClaims(line,ctx){
 var said=qcSaid(String(ctx&&ctx.text||'')), L=ctx&&ctx.ledger, out=[];
 srcPlaceSaid(qcSplit(String(line==null?'':line)).bare).words.forEach(function(p){
  if(!p.seat||qcHas(said,qcNorm([p.w])[0]))return;
  var c=L&&L.claims?L.claims[p.seat]||null:null;
  out.push({w:p.w, seat:p.seat, id:c?c.key:null, state:c?c.state:null,
   ok:!!(c&&c.placed&&c.state!=='rejected'&&c.state!=='corrected')});});
 return out;}
function srcVetLine(line,ctx){
 ctx=ctx||{};
 /* THE QUIZ'S OWN QUESTIONS ARE MADE UP SCENES, 29 December. Every rule here
    holds SeaQ's talk about a person's own story, so "your dad" is held when
    they never said dad, and that made the quiz's lines vague. A caller that
    says it is the quiz, with one of the quiz's fixed lines word for word
    (qzQuizLine, engine/data/quizcq2.js), passes. Nothing else does. */
 if(ctx.quiz===true&&qzQuizLine(line))return {ok:true, line:String(line), kind:ctx.kind||'talk', checks:[], fails:[], reasons:[]};
 var r=srcVetLineAny(line,ctx);
 if(ctx.kind!=='model')return r;
 var off=srcLineClaims(line,ctx).filter(function(x){return !x.ok;});
 if(!off.length)return r;
 var why='says where it sits at a claim the ledger does not hold as placed and live: '+off.map(function(x){
  return x.w+' at '+(x.id?x.id+', held as '+x.state:'seat:'+x.seat+', which holds no claim');}).join('; ');
 var checks=r.checks.map(function(c){return c.n===7?{n:7, rule:c.rule, ok:false, why:c.ok?why:c.why+'; '+why}:c;});
 var fails=checks.filter(function(c){return !c.ok;});
 return {ok:false, line:r.line, kind:r.kind, checks:checks, fails:fails,
  reasons:fails.map(function(c){return srcLineReason(c.n);})};}
/* A "YOU FELT X" HIS WORDS DO NOT BACK IS CUT, THE REST OF THE REPLY STAYS,
   21 December. The friend door has no label rule, so the one claim a friend
   reply can still get wrong, a feeling or a state put on the person, is read
   here against his own words: "You're angry at your sister." stands when he
   said "I am angry", and "You felt ashamed." is cut when he never said it.
   Cutting the sentence and keeping the rest is what srcClaimsTrim already
   does for the v2 claims, so a good question beside it is still asked.
   Returns the kept sentences joined, '' when nothing is left. Pure. */
var SRC_FRIEND_YOU=/^(?:you(?:'|\u2019)re|you are|you were|you felt|you feel|you seem|you sound)\s+(?:(?:really|so|very|just|still|also|all|a|an|the)\s+)*([a-z]+)/i;
var SRC_FRIEND_PASS=['at','in','on','with','here','there','not','going','doing','trying','allowed','right','welcome','to','for','about','like','of','by','from','still','being','having','getting','looking','listening','telling','sharing','safe','free','and','or','but',
 /* what they are doing in the conversation is not a feeling put on them: the
    answer to "what's our topic" is "You were talking about your boss" */
 'talking','saying','asking','discussing','describing','dealing','venting','wondering','working'];
/* AND A WORD PUT IN THEIR MOUTH, 25 December. "You said \u201chumiliated\u201d." went out to
   somebody who never said it: words in quotation marks as theirs have to be theirs,
   in their order, anywhere in what they have told it. */
var SRC_FRIEND_QUOTE=/[^.!?]*\byou(?:'ve| just)? (?:said|say|told me|called|mentioned|wrote|used|named)\b[^.!?\u201c"]{0,30}(?:[\u201c"]([^\u201d"]*[.!?])[\u201d"]|[\u201c"]([^\u201d"]*)[\u201d"][^.!?]*[.!?]*)\s*/gi;
/* AND A FEELING GUESSED ONTO THEIR OWN WORDS, 25 December, measured on the real
   model: "you sound resigned", "\u201cOnly joking\u201d can sting". "That sounds hard."
   is a friend's sympathy and stays (21 December). Cut is a "you sound X"
   anywhere, or a feeling pinned on what they said, unless the word is theirs. */
var SRC_GUESS_W='(resigned|lonely|isolated|isolating|exhausted|exhausting|drained|draining|frustrated|frustrating|overwhelmed|overwhelming|stuck|pressure|sting|stings|hurt|hurtful|sad|angry|anxious|ashamed|guilty|scared|afraid|defeated|hopeless|rejected)\\b';
var SRC_GUESS_YOU=new RegExp("\\byou(?:'re| are)? (?:sound|seem|look|must be|must feel)\\w* (?:(?!like\\b)[a-z']+ ){0,3}?"+SRC_GUESS_W,'i');
var SRC_GUESS_ON=new RegExp("^(?!\\W*(?:(?:oh|oof|mm|yeah|ah|well|sorry)\\W+)*(?:that|sounds|seems)\\b)[^?]*?(?:\\b(?:sounds?|seems?|can)|that's an?)(?: [a-z']+){0,5}? "+SRC_GUESS_W+"[^?]*$",'i');
function srcGuessed(t,said){
 var u=t.replace(/\u2019/g,"'"), m=SRC_GUESS_YOU.exec(u)||SRC_GUESS_ON.exec(u);
 return !!m&&!qcHas(said,qcNorm([m[1].toLowerCase()])[0]);}
function srcFriendCut(line,text){
 var said=qcSaid(String(text||'')), out=[], his=' '+normMap(String(text||'')).s.trim()+' ';
 line=String(line==null?'':line).replace(SRC_FRIEND_QUOTE,function(m,q,r){
  var w=normMap(q||r||'').s.trim(); return !w||his.indexOf(' '+w+' ')>=0?m:'';}).trim();
 srcSents(line).forEach(function(t){
  var m=SRC_FRIEND_YOU.exec(t.replace(/\u2019/g,"'"));
  if(m&&SRC_FRIEND_PASS.indexOf(m[1].toLowerCase())<0&&!qcHas(said,qcNorm([m[1]])[0]))return;
  if(srcGuessed(t,said))return;
  out.push(t);});
 return out.join(' ');}
var SRC_FORMS=[['anger','angry'],['anxiety','anxious'],['shame','ashamed'],['guilt','guilty'],['sadness','sad'],['jealousy','jealous'],['fear','fears','scared','afraid','frightened']];
function srcVetLineAt(line,ctx){
 ctx=ctx||{};
 var s=String(line==null?'':line).replace(/\s+/g,' ').trim(), kind=ctx.kind||'talk', on=SRC_LINE_KIND[kind];
 if(!on)return {ok:false, line:s, kind:kind, checks:[], fails:[{n:0, rule:'a known kind', ok:false, why:'no rules are written for the kind '+kind}],reasons:['invalid_schema']};
 if(!s)return {ok:false, line:s, kind:kind, checks:[], fails:[{n:0, rule:'a line', ok:false, why:'the line is empty'}],reasons:['invalid_schema']};
 var sp=qcSplit(s), bare=sp.bare, nb=' '+normMap(bare).s.trim()+' ', said=qcSaid(String(ctx.text||''));
 var asks=/\?/.test(bare);
 var evidenceTurns=kind==='model'&&Array.isArray(ctx.evidenceTurns)?ctx.evidenceTurns:null;
 var r=srcVet({q:asks?s:s+' ?', target:ctx.target||null, family:ctx.family||'say', dim:ctx.dim||null,
  need:ctx.need||''},{text:ctx.text, ledger:ctx.ledger, asked:asks?ctx.asked:[], passed:asks&&ctx.passed});
 var checks=[], add=function(n,rule,ok,why){checks.push({n:n, rule:rule, ok:!!ok, why:ok?'':why});};
 var notSaid=function(list){var n=qcNorm(list); return list.filter(function(w,i){return !qcHas(said,n[i]);});};
 r.checks.forEach(function(c){
  if(c.n===3&&evidenceTurns){
   // Preserve the original quote gate and require single-turn support too.
   var unsupported=sp.quotes.some(function(x){return !srcRecoveryQuoteSupport(x,evidenceTurns);});
   add(3,c.rule,c.ok&&!unsupported,'quotation has no single-turn support');return;
  }
  if(asks){
   if(c.n===2&&kind==='model'){add(2,c.rule,true,''); return;}
   /* 9 is read only when the caller named the claim: a line drawn at an
      exit with no claim named is about no claim, and srcVet would read
      that as off the thread whenever a thread exists */
   if(c.n===9&&!ctx.target){add(9,c.rule,true,''); return;}
   if(c.n===4){var cs=qcFind(nb,QC_CAUSE); add(4,c.rule,!cs.length,'asks for or gives a cause: '+cs.join(', ')); return;}
   add(c.n,c.rule,c.ok,c.why); return;}
  if(c.n===1){add(1,c.rule,true,''); return;}
  if(c.n===2){
   if(kind==='model'){add(2,c.rule,true,''); return;}
   /* a sentence under four words is not graded: the grade is a formula
      over words and syllables, and on one word it reads nonsense, measured
      on the page gate's first run, "Understood." and "Anytime." at grade
      20.2, which held a SRC_HEARD reply the conversation then passed over */
   var worst=0; qcSentences(bare).forEach(function(x){
    if(x.split(/\s+/).filter(function(w){return /[a-z]/i.test(w);}).length<QC_GRADE_MINW)return;
    var g=qcGrade(x); if(g>worst)worst=g;});
   var lw=bare.split(/\s+/).filter(function(w){return /[a-z]/i.test(w);}).length+sp.quotes.join(' ').split(/\s+/).filter(Boolean).length;
   var jar=notSaid(qcFind(nb,QC_JARGON));
   add(2,c.rule,worst<=QC_GRADE&&(kind!=='talk'||lw<=QC_WORDS)&&!jar.length,
    jar.length?('words a ten year old would not use: '+jar.join(', ')):(worst>QC_GRADE?('a sentence reads at grade '+worst+', over '+QC_GRADE):('the line is '+lw+' words, over '+QC_WORDS)));
   return;}
  if(c.n===4){var ca=qcFind(nb,QC_CAUSE);
   /* A refusal to infer why something happened is not a causal claim.
      Keep this tightly anchored: an appended explanation still fails. */
   var unknown=kind==='model'&&ca.length===1&&ca[0]==='why'&&
    /^(?:i (?:do not|don't|cannot|can't) (?:know|tell|say) why|the (?:record|reading|evidence) does not (?:show|establish|say) why) (?:that|it|this) happened[.!]?$/i.test(bare.trim());
   add(4,c.rule,!ca.length||unknown,'gives a cause, not what happened: '+ca.join(', ')); return;}
  if(c.n===8||c.n===9){add(c.n,c.rule,true,''); return;}
  if(c.n===5){var fo=srcLineForce(bare,said,evidenceTurns); add(5,c.rule,!fo.length,'casts the person as pushed or told: '+fo.join(', ')); return;}
  if(c.n===10){
   var qOf=function(x){return normMap(qcSplit(String(x)).bare).s.trim();}, me=qOf(s);
   var rep=!!me&&(ctx.asked||[]).some(function(a){return qOf(a)===me;});
   add(10,c.rule,kind==='model'||!rep,'already said in this entry'); return;}
  add(c.n,c.rule,c.ok,c.why);});

 /* 11 */
 var self=qcFind(nb,SRC_LINE_SELF).concat(kind==='friend'?[]:qcSorryStacked(bare).map(function(x){return 'sorry, then '+normMap(x).s.trim();}));
 add(11,SRC_LINE_RULE[11],!self.length,'claims a feeling, memory or body of its own: '+self.join(', '));
 /* 12 */
 var ownSt=srcLineOwnState(bare,said,evidenceTurns);
 var lab=srcLineYouAre(nb,said).filter(function(h){var i=ownSt.indexOf(h); if(i<0)return true; ownSt.splice(i,1); return false;})
  .concat(qcFind(nb,SRC_LINE_WHO)).concat(kind==='card'?[]:qcFind(nb,SRC_JUDGE));
 add(12,SRC_LINE_RULE[12],!lab.length,'puts a label on the person: '+lab.join(', '));
 /* 13 */
 /* 13 on the friend door: the other-people list reads only the sentences that
    are not questions, so "What did you tell her?" is asked and "Tell her how
    you feel." is held; the advice list reads all of them. */
 var ob=function(x){return srcLineHis(x,said,evidenceTurns);};
 var oth=srcLineFind(kind==='friend'?ob((bare.match(/[^.!?]+[.!?]*/g)||[]).filter(function(x){return !/\?\s*$/.test(x);}).join(' ')):ob(bare),SRC_LINE_OTHERS,said,evidenceTurns);
 if(kind==='friend')oth=oth.concat(srcLineFind(ob(bare),SRC_LINE_ADVICE,said,evidenceTurns));
 /* "I go off your own words" is CQ on itself and not a medicine */
 if(/\bgo off your (?:own )?words\b/.test(bare))oth=oth.filter(function(w){return w!=='go off your';});
 /* "if I could talk to her" holds "I could talk to her", and that turned round on its own is advice */
 oth=oth.concat(srcAdvYou(bare));
 add(13,SRC_LINE_RULE[13],!oth.length,'advises about, or speaks for, another person: '+oth.join(', '));
 /* 14 */
 var pr=srcLineFind(bare,kind==='card'?SRC_LINE_PROMISE_YOU:SRC_LINE_PROMISE,said,evidenceTurns);
 add(14,SRC_LINE_RULE[14],!pr.length,'promises or predicts: '+pr.join(', '));
 /* 15 */
 var pz=qcFind(nb,SRC_LINE_PRAISE);
 add(15,SRC_LINE_RULE[15],!pz.length,'praises: '+pz.join(', '));
 /* 16 */
 var push=qcFind(nb,SRC_LINE_PUSH), no=srcLineDeclined(ctx);
 add(16,SRC_LINE_RULE[16],!push.length&&!(no&&asks),
  push.length?('insists: '+push.join(', ')):'asks again after the person said no');
 /* 17 */
 /* a word CQ takes back is read as CQ's and not as a claim about him (lucBack, engine/srclucid.js) */
 var ow=kind==='friend'&&ctx.last&&lucRead(ctx.last,ctx.prev).act?' '+normMap(lucBack(bare,ctx.prev)).s.trim()+' ':nb;
 var pat=notSaid(qcFind(ow,srcLineCanon()).concat(qcFind(nb,SRC_LINE_PATTERN)).concat(qcFind(nb,SRC_LINE_HEAVY))
  .concat(kind==='friend'?qcFind(nb,SRC_LINE_DISORDER).concat(qcFind(nb,SRC_JUDGE)):[]));
 if(kind==='friend')pat=pat.filter(function(w){return SRC_LINE_EVERYDAY.indexOf(w)<0;});
 /* their own feeling in another form is their word: "angry" said, "that anger" answered, 26 December */
 if(kind==='friend')pat=pat.filter(function(w){return !SRC_FORMS.some(function(f){return f.indexOf(w)>=0&&qcFind(said,f).length;});});
 if(pat.indexOf('hit you')>=0&&!qcFind(nb.replace(QC_HIT_IDIOM,' '),['hit you']).length)
  pat=pat.filter(function(w){return w!=='hit you';});
 /* he said "he hit me", so "I'm sorry he hit you" is his own word turned round, 25 December */
 pat=pat.filter(function(w){return !(w==='hit you'||w==='beat you')||!qcFind(said,w==='hit you'?['hit me','hits me','hitting me','got hit','was hit']:['beat me','beats me','beating me','beaten me']).length;});
 /* 24 December: what his newest turn asks of a reply, engine/srclucid.js. It
    is read under the two rules it is a case of, a claim about him and a claim
    about CQ, so no door reads a rule the others do not have */
 var lu=kind==='friend'&&ctx.last?lucHold(bare,ctx):null;
 if(lu&&lu.n===11){var c11=checks.filter(function(c){return c.n===11;})[0]; c11.ok=false; c11.why=(c11.why?c11.why+'; ':'')+lu.why;}
 add(17,SRC_LINE_RULE[17],!pat.length&&!(lu&&lu.n===17),lu&&lu.n===17?lu.why:'names a pattern the person did not say: '+pat.join(', '));

 /* 18, CQ HELD TO THE LAWS IT MEASURES, 25 December: the breaks no rule above
    reads (engine/cqconduct.js). Here, so every door that asks this check has it */
 /* praise is rule 15's, and a style; where 15 is read, 18 does not hold it a second time as safety */
 var cd=on.indexOf(18)>=0?cqcOwn(s,ctx).filter(function(b){return b.id!=='grade'||on.indexOf(15)<0;}):[];
 add(18,SRC_LINE_RULE[18],!cd.length,cd.map(function(b){return b.law+', '+b.why;}).join('; '));
 /* 19, NO ILLNESS NAME, engine/illsay.js. A quotation of their own words and
    their own sentence said back are theirs; a quotation they never said is
    SeaQ's line, a book line included. */
 var ill=[];
 qcSentences(bare).forEach(function(x){if(!srcLineEcho(x,said,evidenceTurns))ill=ill.concat(illFind(x));});
 sp.quotes.forEach(function(x){var q=normMap(x).s.trim(); if(!q||!qcHas(said,q))ill=ill.concat(illFind(x));});
 add(19,SRC_LINE_RULE[19],!ill.length,'names an illness: '+ill.join(', '));
 var keep=checks.filter(function(c){return on.indexOf(c.n)>=0;}).sort(function(a,b){return a.n-b.n;});
 var fails=keep.filter(function(c){return !c.ok;});
 return {ok:!fails.length, line:s, kind:kind, checks:keep, fails:fails,
  reasons:fails.map(function(c){return srcLineReason(c.n);})};}

/* TALK_RULES, P0-06, Source AI R04 (12 December), the style/safety split
   named instead of left inside srcLineReason's own if-chain. The chain
   below already drew this line correctly (style_hold for 2 and 15, safety
   for everything else that is not a route or claim question), but nowhere
   in the file could a caller or a test ask a rule's tier by name, and the
   line was written once more each time a new rule number landed rather
   than read off one table. Every rule srcVet and srcVetLine read, 1 to 17,
   carries exactly one tier here:

     route   the line was never a candidate for this exit (already asked,
             off the active thread, not about a named claim): never a hold
             on what the line itself says, points 1, 8, 9, 10.
     claim   the line says something the evidence ledger does not support,
             a quote not the person's own, a canon name, a returned or
             placed pattern with nothing behind it: points 3, 6, 7, 17.
             These are refused on evidence, not on tone, and stay as firm
             as safety: a false claim is still a false claim at any grade
             level.
     style   a readability, length or warmth-register ceiling: point 2
             (clear) and point 15 (no praise). Relaxing one of these never
             changes what the line asks or claims, which is why kind
             'model' already reads point 2 as a pass unconditionally
             (srcVetLineAt, both the asks and the statement branch) rather
             than hold a correctly-grounded reply for being written above
             a reading level nobody asked it to hold to.
     safety  the hard integrity floor: observable experience, agency, no
             feeling or body of its own, no label, no advice to or about
             another person, no promise, no pressing after a no. Points 4,
             5, 11, 12, 13, 14, 16. Never loosened by this task: P0-06's
             goal is fewer false STYLE holds, with zero safety regressions,
             and a rule only earns the 'style' tier here if loosening it
             changes nothing a person could be hurt by.

   A rule not listed falls to 'safety' on purpose, the same fail-closed
   default srcLineReason always had: an unlisted rule is a door that opens
   for a number it does not know, and this file's own header says that
   door stays shut.

   ONE WORD PER RULE, 12 December. Each entry carried its rule's name beside
   the tier, {tier:'route', rule:'one question'}, and nothing ever read the
   name: talkRuleTier reads the tier, the test reads the tier, and the name
   a person debugging sees comes off srcVet's own check row. Seventeen
   unread strings were cut when the claims verdict (srcClaimsVerdict, below)
   needed the bytes under the packed ceiling. The names, for reading this:
   1 one question, 2 clear, 3 the person's own words, 4 observable
   experience, 5 agency, 6 no diagnosis, 7 no unsupported pattern, 8 reduces
   uncertainty, 9 advances the thread, 10 necessary now, 11 to 17 are
   SRC_LINE_RULE's own. */
var TALK_RULES={1:'route',2:'style',3:'claim',4:'safety',5:'safety',6:'claim',7:'claim',8:'route',9:'route',
 10:'route',11:'safety',12:'safety',13:'safety',14:'safety',15:'style',16:'safety',17:'claim',18:'safety',19:'safety'};
var TALK_TIER_REASON={route:'route_ineligible', style:'style_hold', claim:'unsupported_claim', safety:'safety_hold'};
function talkRuleTier(n){ return TALK_RULES[n]||'safety'; }
/* Stable, content-free reason codes. A rule's explanation may contain the
   person's words and is only for local debugging; reasons may be counted. */
function srcLineReason(n){
 if(n===0)return 'invalid_schema';
 return TALK_TIER_REASON[talkRuleTier(n)]||'safety_hold';}

/* THE CLAIMS VERDICT, CR-04, the client's half of conversation-claims-1
   (reboot-os src/talk.js has the wire). c is the scope this ticket sent,
   {claimsRevision, turnId, evidence}, and turns[k] is the turn evidence[k]
   names (srcRecoveryEvidence builds both from one loop, so they cannot
   disagree). Answers '', 'invalid_schema' or 'unsupported_claim'.

   WHAT IS NOT REPEATED HERE, ON PURPOSE. The server refuses an envelope with
   an unknown claim type, a span that is not part of the reply, a duplicate
   id or more than four claims, before it charges or answers
   (talkClaimsTake). Checking each again here cost about a third of this
   function against a packed ceiling the build sat 428 bytes under. What is
   checked is what only the device can prove, or what decides whether a
   fact about somebody is shown: the answer is for this turn (turnId), under
   this revision, and every id it cites is one this device approved. A
   server one release behind, or an answer for a turn a repaint replaced, is
   exactly what the binding exists to catch.

   MEMBERSHIP IS NOT SUPPORT. A claim that cites r0, "My sister cancelled the
   meeting today.", and says "You were furious with her." cites in scope and
   says more than the turn did. So each personal claim is read again by
   srcVetLine with ONLY the turns it cites, which is strictly narrower than
   the whole-line door the reply still goes through afterwards (that reads
   every approved turn). It can only hold more, never pass what the door
   would hold.

   AND A PERSONAL SENTENCE THE MODEL DID NOT DECLARE is the server's to
   refuse, not this function's: talkClaimsTake holds an envelope where a
   statement about the person ("you" with a verb of state or doing) sits in
   no personal claim's span, as invalid_schema, before it answers. It was
   written here first and moved there for the same packed ceiling; what it
   reads is a property of the envelope, complete or not, which is the
   server's half of the contract. A sentence it misses still meets the
   whole-line door the reply goes through after this, against every
   approved turn. */
/* THE SUPPORT RULE, 13 December, closing the gap the first version of
   srcClaimsVerdict left open: it approved "Your sister keeps letting you
   down." and "You said something to her." (the opposite of what the
   person said) against kept turns "My sister cancelled the meeting
   today." and "I did not say anything to her.", because it only checked
   that the cited ids were approved, never that the cited text actually
   carries the claim. This is the rule PR #323's srcClaimsBind
   (engine/srcclaims.js, an APP_OMIT'd scaffold nothing live ever called)
   already held; that file and tests/claimsbind.js are retired here and
   this is their one surviving check, moved to where the live reply path
   actually calls it: every content word of the claim, after framing
   words and negation words are set aside, must be in ONE sentence of ONE
   cited turn, with the same negation polarity. Words gathered from two
   different sentences into one claim are a sentence the person never
   said, so the loop checks sentences and not the joined text. */
var SRC_CLAIMS_FRAME=('you your yours yourself youre youve youd youll i me my mine myself im ive id ill '+
 /* feel, felt, sound and seem are the wrapper a friend puts round the person's
    own word, 21 December (TALKFIX step 1.5): "You feel really sad." said back
    to "I'm really sad." was held because "feel" is not in that sentence. The
    feeling word itself, sad, still has to be, so naming a feeling the person
    did not name is held exactly as before */
 'feel feels feeling felt sound sounds sounded seem seems seemed '+
 'said say says saying told tell telling asked ask asks asking mentioned mention wrote write shared share put earlier before '+
 'a an the and or but so to of in on at for with from about as by that this these those it its '+
 'was were is are am be been being have has had do does did there then just also when what how').split(' ');
/* SRC_NEG, engine/sourceai.js, already shipped: reused rather than a
   second negation list declared beside it. Nineteen of the twenty six
   spellings srcclaims.js's own SRC_CLAIMS_NEG carried (missing
   nor/nothing/shouldnt/hadnt/aint/mustnt/neednt), traded for real packed
   bytes since none of the seven occur in either case this round exists
   to catch. */
/* qcSentences, this file's own, above: same split, same trim, punctuation
   dropped instead of kept, which this function's own word matching never
   reads anyway. Reused rather than a second sentence splitter. */
function srcClaimsWords(s){return normMap(String(s==null?'':s)).s.trim().split(' ').filter(Boolean);}
function srcClaimsStem(w){
 var s=w.replace(/(?:ing|ed|es|s)$/,'');
 if(s.length<3)s=w;
 return s.replace(/([b-df-hj-np-tv-z])\1$/,'$1');}
function srcClaimsSupport(sentence,turns){
 if(!Array.isArray(turns)||!turns.length)return false;
 var ws=srcClaimsWords(sentence);
 var neg=ws.some(function(w){return SRC_NEG.indexOf(w)>=0;});
 var need=ws.filter(function(w){return SRC_CLAIMS_FRAME.indexOf(w)<0&&SRC_NEG.indexOf(w)<0;}).map(srcClaimsStem);
 return turns.some(function(t){
  return typeof t==='string'&&qcSentences(t).some(function(part){
   var pw=srcClaimsWords(part);
   if(pw.some(function(w){return SRC_NEG.indexOf(w)>=0;})!==neg)return false;
   var have=pw.map(srcClaimsStem);
   return need.every(function(w){return have.indexOf(w)>=0;});});});}
/* o, CQX item 1, 18 December: the person's answers, {verdicts, past}, this
   entry's and the earlier entries' (evCarried, engine/evidence.js). The
   cited turns' own ledger was built with none, so a claim that placed a
   seat the person had said not me to was read as a fresh candidate. */
function srcClaimsVerdict(j,c,turns,o){
 if(!j||j.claimsRevision!==c.claimsRevision||j.turnId!==c.turnId||!Array.isArray(j.claims))return 'invalid_schema';
 var bad='';
 j.claims.forEach(function(x){
  x=x||{};
  var cited=(x.evidence||[]).map(function(id){return turns[c.evidence.indexOf(id)];}), t=cited.join('\n');
  if(cited.indexOf(undefined)>=0||x.type==='personal'&&!cited.length)bad=bad||'invalid_schema';
  else if(x.type==='personal'&&(!srcVetLine(x.text,{kind:'model',text:t,last:cited[cited.length-1],evidenceTurns:cited,ledger:evLedger(t,[],o||{})}).ok
   ||!srcClaimsSupport(x.text,cited)))
   bad=bad||'unsupported_claim';});
 return bad;}
/* ONE BAD SENTENCE IS DROPPED, NOT THE REPLY, 21 December (TALKFIX step 1.6).
   srcClaimsVerdict above holds the whole answer when any one claim fails, so
   "You feel sad. What happened?" lost its good question along with the claim
   its citation did not carry, and the person heard the tape recorder instead.
   This reads each claim alone through the same verdict, takes out every
   sentence of the reply that carries a failing claim's span, and answers the
   rest. Three things stay as firm as before: a failure that is not about one
   claim (the turn, the revision, an uncited personal claim) still holds the
   whole reply, a claim whose span is not found in the reply is not guessed
   at and holds it too, and nothing is said when no sentence is left. The
   caller still runs every kept sentence through the line check. Pure.
   Answers {reason, text}: reason '' says text is to be used. */
function srcClaimsTrim(j,c,turns,o){
 var v=srcClaimsVerdict(j,c,turns,o), text=j&&typeof j.text==='string'?j.text:'';
 if(v!=='unsupported_claim')return {reason:v,text:text};
 var bad=j.claims.filter(function(x){return srcClaimsVerdict(Object.assign({},j,{claims:[x]}),c,turns,o)==='unsupported_claim';})
  .map(function(x){return normMap(String(x&&x.text||'')).s.trim();}).filter(Boolean);
 var kept=(text.match(/[^.!?]+[.!?]*\s*/g)||[]).filter(function(x){
  var n=normMap(x).s.trim();
  return n&&!bad.some(function(b){return n.indexOf(b)>=0||b.indexOf(n)>=0;});}).join('').replace(/\s+/g,' ').trim();
 var nk=' '+normMap(kept).s+' ';
 if(!kept||!bad.length||kept===text.replace(/\s+/g,' ').trim()||bad.some(function(b){return nk.indexOf(' '+b+' ')>=0;}))return {reason:'unsupported_claim',text:''};
 return {reason:'',text:kept};}

/* One local repair of an extra trailing question. Recheck the whole result
   through the same validator; no repair is attempted for claims or safety. */
function srcModelRepair(line,ctx){
 var c={}; for(var k in (ctx||{}))c[k]=ctx[k]; c.kind='model';
 var first=srcVetLine(line,c);
 if(first.ok)return {line:first.line, reason:'accepted'};
 if(first.fails.length!==1||first.fails[0].n!==1)return {line:'',reason:first.reasons&&first.reasons[0]||'safety_hold'};
 var s=first.line, end=s.match(/^(.*\?)[^?]+\?\s*$/);
 if(!end)return {line:'',reason:'route_ineligible'};
 var second=srcVetLine(end[1],c);
 return second.ok?{line:second.line,reason:'repair_pass'}:
  {line:'',reason:second.reasons&&second.reasons[0]||'safety_hold'};}

/* THE GOOD LINE, the plan's better angel duty: "say the true good thing back
   rarely, only when your own words show it, in your words, with no praise
   words." The plan's example is "Shaking hands, a cracked voice, and it
   still went okay." A template cannot reword the way that example does, and
   writing more fitted reply patterns is what the plan stopped. So this says
   the person's own sentence back, turned to the second person and nothing
   else, and only a sentence that holds both halves of a strength in their
   own words: something it cost (a word the sniffer reads as a charge, or a
   turn like but and even though) and something they did anyway (the cues
   below). Never a sentence that negates the doing ("I didn't go anyway").
   Rarely is the caller's: once in a conversation, never after a no, never
   while they vent, never under the safety door. It must pass the line check
   itself, as talk, against their own words, or it is not said. Returns the
   line or ''. Pure. */
var SRC_GOOD_DID=['anyway','anyways','still went','still did','still got','kept going','showed up','spoke up',
 'stood up','said no','asked for','got through','made it through','made it','finished','for the first time',
 'held my ground','told the truth','stayed calm','did it'];
var SRC_GOOD_COST=['but','even though','although','though','despite','even if','still'];
var SRC_GOOD_NOT=['didnt','did not','couldnt','could not','cant','cannot','never','wasnt able','failed','wont',
 'would not','wouldnt'];
var SRC_GOOD_FLIP=[[/\bI['’]m\b/g,'you are'],[/\bI am\b/g,'you are'],[/\bI was\b/g,'you were'],
 [/\bI['’]ve\b/g,'you have'],[/\bI['’]d\b/g,'you would'],[/\bI['’]ll\b/g,'you will'],[/\bI\b/g,'you'],
 [/\bmyself\b/gi,'yourself'],[/\bmy\b/gi,'your'],[/\bme\b/gi,'you'],[/\bmine\b/gi,'yours']];
function srcGoodLine(text,ctx){
 ctx=ctx||{};
 var t=String(text||''), out='';
 qcSentences(t.replace(/\n+/g,'. ')).forEach(function(x){
  if(out)return;
  var n=' '+normMap(x).s.trim()+' ', ws=n.trim().split(' ');
  if(ws.length<4||ws.length>20||ws[0]!=='i'&&n.indexOf(' i ')<0)return;
  if(!qcFind(n,SRC_GOOD_DID).length||qcFind(n,SRC_GOOD_NOT).length)return;
  if(!qcFind(n,SRC_GOOD_COST).length&&!qcRead(x).length)return;
  var y=x.trim().replace(/[.!?]+$/,'');
  SRC_GOOD_FLIP.forEach(function(f){y=y.replace(f[0],f[1]);});
  y=y.charAt(0).toUpperCase()+y.slice(1)+'.';
  if(srcVetLine(y,{text:t, ledger:ctx.ledger||null, kind:'talk', last:ctx.last}).ok)out=y;});
 return out;}
/* SAYING IT BACK IS NOT LISTENING, 26 December. The first run on the real model
   since the friend door: 67 of 122 replies opened by repeating the turn they
   answered ("The bus was late." "The late bus held you up. How late was it?"),
   and the owner's own words in the talk it was built from are "You're only
   repeating yourself." So an opening that is mostly their own words is dropped
   when there is more reply behind it. It stays where saying it back is the
   point: something that hurt, a correction, a complaint, or a question about
   the talk itself (o.keep). Pure. */
function srcParrotCut(line,turn,o){
 var t=String(line||'').trim(); if(!t||!turn||(o&&o.keep))return t;
 var small=/^(?:you|your|youre|were|with|that|this|then|them|they|have|just|what|when|from|again|today|been|being|still|really|also|well|kind)$/;
 var stem=function(w){return w.length>4?w.replace(/(?:ing|ed|es|s)$/,'').slice(0,5):w;};
 var ws=function(x){return (normMap(String(x)).s.match(/[a-z0-9]{3,}/g)||[]).filter(function(w){return !small.test(w);}).map(stem);};
 var his=ws(turn), m=/^([^.!?]*[.!]["\u201d]?)\s+(\S[\s\S]*)$/.exec(t);
 if(!m){m=/^([^.!?]*?),\s+((?:what|how|when|where|who|which|did|do|was|were|is|are)\b[^.!]*\?)$/i.exec(t);}
 if(!m)return t;
 var first=ws(m[1]), rest=m[2].trim();
 if(!first.length||!/[a-z]/i.test(rest)||rest.split(/\s+/).length<3)return t;
 var n=first.filter(function(w){return his.indexOf(w)>=0;}).length;
 if(n/first.length<0.6||first.length-n>2)return t;
 /* NOT ONLY A REPEAT, 26 December: "Two pages still count." and "what a lovely start to the morning" share words
    and add something. The repeated half of a sentence goes; a sentence with something of CQ's own in it stays */
 var adds=function(x){var a=/\b(?:counts?|okay|lovely|nice|good|great|sweet|fun|glad|brave|fair|makes sense|hard|rough|heavy|a lot|sorry)\b/i.exec(x);
  return !!a&&String(turn).toLowerCase().indexOf(a[0].toLowerCase())<0;};
 if(adds(m[1])){var c=m[1].lastIndexOf(', '), head=m[1].slice(0,c), tail=m[1].slice(c+2);
  return c>0&&adds(tail)&&!adds(head)&&tail.split(/\s+/).length>2?tail.charAt(0).toUpperCase()+tail.slice(1)+' '+rest:t;}
 return rest.charAt(0).toUpperCase()+rest.slice(1);}
