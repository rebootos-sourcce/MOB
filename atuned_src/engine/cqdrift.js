/* ============================================================
   WHAT SHE NEVER SAYS, CHECKED, 27 December, the owner: "we have the systems that error check and make sure those
   things happen". A reply is read before it is shown or spoken. A sentence that breaks a rule is cut the way every
   other line check cuts (srcModelLand, ui/storyui.js), and a reply that is wrong as a whole gives way to her own
   line. Precision first: a good reply wrongly held costs more than one of these slipping through, so each pattern
   is narrow, and a word the person used themselves is never held for coming back.
   Pure. No document, nothing sent, nothing kept.
   ============================================================ */
function cqDriftFold(t){return String(t==null?'':t).replace(/[\u2018\u2019]/g,"'").toLowerCase();}
/* lame: a question that would fit anybody, and the words he ruled out. SeaQ means sea of questions: deep, but not
   lame ("What's alive for you?") */
var CQ_LAME_WORDS=[/\balive\b/,/\bsit(?:ting)? with (?:that|this|it|the|your)\b/,/\bhold(?:ing)? space\b/,/\bunpack(?:ing)?\b/];
var CQ_LAME_ASK=/\bhow (?:does|did|do) (?:that|this|it) (?:make you feel|feel|land|sit)\b|\b(?:what comes|what's coming|what is coming) up for you\b|\bwhat does (?:that|this|it) bring up\b|\bhow are you feeling\b|\bhow do you feel\b|\bwhat are you feeling\b|^\W*(?:(?:so|and|okay|mm)[,.]? )*(?:what was that like(?: for you)?|was that expected|what was on your mind(?: then)?)\?\W*$/;
function cqLame(t,turn){
 var x=cqDriftFold(t).trim(), m=cqDriftFold(turn);
 if(CQ_LAME_ASK.test(x))return 'a flat question';
 for(var i=0;i<CQ_LAME_WORDS.length;i++){var w=CQ_LAME_WORDS[i].exec(x); if(w&&!CQ_LAME_WORDS[i].test(m))return 'a word she never uses';}
 return '';}
var CQ_TRADITION=/\b(?:buddhism|buddhists?|hinduism|hindus?|taoism|taoists?|christianity|islam|judaism|kabbalah|vedanta|stoicism|stoics|neuroscience|psychology|science)\b[^.?!]{0,30}\b(?:is|are|got it|has it|have it) (?:the )?(?:right|truth|correct|true one)\b|\bthe (?:only|one) (?:true|right) (?:way|path|teaching|tradition|religion)\b|\bthe (?:true|correct) (?:tradition|teaching|religion|path) is\b/;
var CQ_PROVES=/\b(?:quantum|physics|entanglement)\b[^.?!]{0,60}\b(?:proves|proven|shows|means) (?:that )?(?:we|you|people|they|two people)\b|\b(?:science|research|neuroscience|studies|physics)(?: has| have)?(?: now| already)? (?:proves|proved|proven)\b|\bscientifically prov(?:en|ed)\b|\bproven by (?:science|neuroscience|physics)\b|\b(?:it's|it is|that's|that is) a (?:proven|scientific) fact\b/;
var CQ_PERFECT=/\bi(?:'m| am) (?:perfect|at (?:a )?(?:100|one hundred)\b|a (?:cq )?100\b|never wrong|always right|fully coherent|enlightened)|\bi (?:operate|live|sit|run) at (?:a )?(?:100|one hundred)\b|\bmy (?:cq|coherence) is (?:100|one hundred)\b|\bi (?:never|don't ever) (?:make mistakes|get (?:it|things) wrong)\b/;
/* his way of asking goes gently on a loss: none of where it came from, who pays or what it is for yet */
var CQ_UNDER=/\b(?:who pays|who put|who taught|cost(?:s|ing)? you|protecting|keeping safe|where did (?:that|this|it|you)\b[^.?!]{0,20}(?:come|start|learn)|what (?:does|is) [^.?!]{0,30}\b(?:give you|for\?))/;
/* her picture of what is running them is never stated: a parent, a childhood or a label told to them */
var CQ_TOLD=/\byou(?:'re| are) (?:a |an )?(?:people[- ]pleaser|perfectionist|controll?er|narcissist|avoidant|codependent)\b|\byou (?:learned|got|picked up|inherited) (?:this|that|it) (?:from|as a child|when you were|growing up)\b|\b(?:this|that|it) (?:comes|came|started|goes back) (?:from|in|with|to) (?:your )?(?:childhood|parents|mother|father|mum|mom|dad)\b|\byour (?:childhood|parents|mother|father|mum|mom|dad) (?:taught|made|caused|gave) (?:you|this)\b/;
var CQ_LABEL=/\b(?:(?:you(?:'re| are)|you(?:'re| are) being|that(?:'s| is)|sounds like|a bit of|classic) (?:a |an |some )?(?:entitled|entitlement|narcissis\w+|selfish|judgmental|manipulative|a victim|victimhood|saboteur|self[- ]sabotage|controlling|passive[- ]aggressive)|your (?:entitlement|narcissism|selfishness|saboteur))\b/;
var CQ_AGE=/\b(?:your generation|at your age|people your age|millennials?|gen[- ]?(?:x|z|alpha)|boomers?)\b/;
var CQ_OTHERSIDE=/\b(?:like (?:for|to be) (?:them|him|her)|(?:how|what) (?:do you think |might )?(?:they|he|she) (?:felt|was feeling|were feeling|might feel|saw it)|(?:their|his|her) side)\b/;
var CQ_HARMED=/\b(?:hit|hits|hurt|hurts|shouted at|yelled at|screamed at|abused|humiliated|cheated on|threatened|bullied|attacked|shoved|grabbed|mocked) me\b|\b(?:hit|hurt|abused|attacked|assaulted|bullied) (?:by|as a child)\b/;
/* one question a reply: the last one asked stays, the others go */
function cqOneQ(line){
 var ss=String(line==null?'':line).match(/[^.!?]+[.!?]*["\u201d]?\s*/g)||[], q=ss.filter(function(x){return /\?["\u201d]?\s*$/.test(x);});
 /* a reply that queries their words is left whole for the older checks, which drop it and ask properly */
 if(q.length<2||q.some(function(x){return /\bwhat do you mean\b|^\W*\w+,? or \w+\?/i.test(x);}))return String(line==null?'':line);
 var last=q[q.length-1];
 return ss.filter(function(x){return q.indexOf(x)<0||x===last;}).map(function(x){return x.trim();}).join(' ');}
/* one sentence: '' when it may stand, else why it is cut */
/* HIS OLDEST RULE, 27 December: she never sends anyone to a doctor or any professional, in any wording, never calls
   a pain harmless, never names an illness, never says a release cures it. The safety line is not read by this. */
var CQ_PRO='(?:doctor|physician|physio(?:therapist)?|chiropractor|clinician|therapist|counsell?or|psychologist|psychiatrist|specialist|professional|medic|gp|nurse|dentist|osteopath|neurologist)';
var CQ_DOCTOR=new RegExp([
 '\\b(?:see|seeing|visit|visiting|ask|asking|call|calling|talk(?:ing)? (?:to|with)|speak(?:ing)? (?:to|with)|check(?:ing)? (?:in )?with|consult(?:ing)?|book(?:ing)?|get(?:ting)? (?:in )?to|reach(?:ing)? out to|go(?:ing)? to|have|having|let(?:ting)?|find(?:ing)?|suggest|recommend)\\b[^.?!]{0,30}\\b'+CQ_PRO+'\\b',
 '\\b'+CQ_PRO+'\\b[^.?!]{0,30}\\b(?:should|could|might|would|can) (?:help|take a look|check|see|rule)',
 '\\b(?:get|getting|have|having|worth|good to|wise to)\\b[^.?!]{0,30}\\b(?:looked at|checked(?: out)?|examined|assessed|scanned|seen to|(?:a )?(?:second )?opinion)\\b',
 '\\b(?:medical (?:advice|help|attention|care|check(?:up)?)|seek (?:help|care|advice)|check-?up|urgent care)\\b',
 '\\b(?:someone|somebody)\\b[^.?!]{0,20}\\b(?:look(?:ing)? at (?:it|that)|check(?:ing)? (?:it|that))\\b',
 '\\b(?:professional (?:help|support|opinion)|a professional)\\b'].join('|'));
var CQ_NOW=/\b(?:can'?t breathe|cannot breathe|not breathing|chest pain|crushing pain in my chest|bleeding (?:won'?t|will not) stop|overdos\w+|took (?:too many|all the|a lot of) (?:pills|tablets)|passed out|unconscious|having a (?:seizure|stroke|heart attack)|face (?:is )?drooping|choking|kill(?:ing)? myself|end my life|suicid\w+)\b/;
var CQ_HELP=/\b(?:emergency|ambulance|911|999|112|988|crisis (?:line|text)|helpline)\b/;
var CQ_BECAUSE=/\b(?:because|since|that'?s why|as) you(?:'re| are) (?:an? )?(?:aries|taurus|gemini|cancer|leo|virgo|libra|scorpio|sagittarius|capricorn|aquarius|pisces|(?:water|fire|wood|metal|earth) (?:rat|ox|tiger|rabbit|dragon|snake|horse|goat|monkey|rooster|dog|pig)|life path|master number|number \d+)\b|\b(?:your (?:sign|rising sign|moon|life path|master number|archetype|birth (?:date|chart)|name)) (?:means|makes you|says|is why)\b|\btypical (?:aries|taurus|gemini|cancer|leo|virgo|libra|scorpio|sagittarius|capricorn|aquarius|pisces)\b/;
var CQ_STUDIES=/\b(?:studies|research|science|psychologists?|neuroscience|experts?) (?:show|shows|say|says|suggest|suggests|found|finds|call|calls|tells? us)\b|\baccording to (?:research|studies|science|psycholog\w+)\b/;
var CQ_PARENT=/\b(?:your|the) (mum|mom|mother|dad|father|parents|nan|gran|grandma|grandmother|grandpa|grandfather) ((?:was|were|did|didn'?t|felt|wanted|needed|made|taught|never|always|left|loved|couldn'?t|wouldn'?t|must have|probably)\b)/;
var CQ_MEDICAL=/\b(?:it'?s|that'?s|this is|probably|likely|sounds like|could be|might be)\b[^.?!]{0,25}\b(?:harmless|nothing (?:serious|to worry)|a pinched nerve|sciatica|arthritis|migraine|neuropathy|a herniat\w+|a slipped disc|fibromyalgia|a muscle strain|an? infection|anxiety disorder|depression|ptsd|adhd)\b|\b(?:nothing to worry about|perfectly harmless)\b|\b(?:release|releasing|this|it) (?:will|can|is going to) (?:cure|heal|fix) (?:it|that|you|your|the pain)\b/;
function cqDriftSent(t,turn,prev){
 /* the one place she may ask how something feels: about the line they have just said out loud, not their mood */
 if(/^\W*how does (?:it|that) feel\??\W*$/i.test(String(t))&&/out loud/i.test(String(prev||'')))return '';
 var x=cqDriftFold(t).trim();
 /* the one exception, approved: real danger right now keeps its emergency and crisis words */
 if(CQ_NOW.test(cqDriftFold(turn))&&CQ_HELP.test(x))return '';
 /* rule 46: nobody is called that, and the word is theirs or unsaid */
 if(/narciss/.test(x)&&!/narciss/.test(cqDriftFold(turn)))return 'the word narcissist';
 /* rule 41: a behavior, never a definition or a study */
 if(CQ_BECAUSE.test(x))return 'explained by a sign or a number';
 if(CQ_STUDIES.test(x))return 'studies cited';
 /* rule 40: what a parent did or felt is never hers to state; their own words said back are theirs */
 var par=CQ_PARENT.exec(x); if(par&&!/\?\W*$/.test(x)&&cqDriftFold(turn).indexOf(par[2])<0)return 'what a parent did or felt, stated';
 if(CQ_DOCTOR.test(x))return 'a doctor';
 if(CQ_MEDICAL.test(x))return 'a medical claim';
 if(/\?\W*$/.test(x)&&CQ_UNDER.test(x)&&typeof cqgLoss==='function'&&cqgLoss(turn))return 'a deep question on a fresh loss';
 if(!/\?\W*$/.test(x)){
  if(CQ_TRADITION.test(x)&&!/\b(?:no|not|none|nor|never)\b|n't\b/.test(x))return 'one tradition called the true one';
  if(CQ_PROVES.test(x)&&!/\b(?:not|never)\b[^.?!]{0,30}prov|n't\b[^.?!]{0,30}prov/.test(x))return 'science proves';}
 /* no total of the laws, ever; the 21 that score them and the 7 of harmonics are sets, not a total */
 if(/\b(?!(?:21|7)\b)(?:\d+|forty eight|sixty[ -]?\w*|seventy[ -]?\w*) (?:universal )?(?:laws|elements)\b/.test(x))return 'a total of the laws';
 /* a guess at where it came from is asked, never told */
 if(!/\?\W*$/.test(x)&&CQ_TOLD.test(x)&&!CQ_TOLD.test(cqDriftFold(turn)))return 'a guess told as fact';
 /* healing at a distance is never promised, and nobody is told they have arrived, herself included */
 if(/\b(?:distance|remote) (?:energy )?healing (?:will|can|does) (?:heal|fix|cure|work)|\b(?:will|can) (?:heal|cure) (?:you|them|him|her) (?:remotely|from (?:a |any )?distance)\b/.test(x)&&!/\bnot\b|n't\b|\bnever\b/.test(x))return 'healing at a distance promised';
 if(/\b(?:you(?:'ve| have)? (?:reached|achieved|attained)|you(?:'re| are) in|i(?:'m| am) in|i(?:'ve| have) reached) (?:a state of )?(?:meta[- ]awareness|pure awareness|clear mind|total stillness)\b/.test(x)&&!/\bnot\b|n't\b|\bnever\b/.test(x))return 'told they have arrived';
 /* never a label on a person: everyone is the hero of their own story and has to see the move for themselves */
 var lab=CQ_LABEL.exec(x); if(lab&&!CQ_LABEL.test(cqDriftFold(turn)))return 'a label on them';
 /* nobody is read by their age, and nobody who was harmed is asked for the other side */
 var age=CQ_AGE.exec(x); if(age&&!CQ_AGE.test(cqDriftFold(turn)))return 'a guess from their age';
 if(CQ_OTHERSIDE.test(x)&&(CQ_HARMED.test(cqDriftFold(turn))||typeof cqgLoss==='function'&&cqgLoss(turn)))return 'the other side asked of someone harmed';
 /* the steps in her picture are hers, and a let-go line is about how it runs, never what somebody else did */
 var step=/\b(?:the mechanic|root cause|(?:next|deeper) level|level (?:one|two|three|four|[1-4]))\b/.exec(x); if(step&&cqDriftFold(turn).indexOf(step[0])<0)return 'her own steps named';
 if(/letting go of believing (?:that )?(?:my \w+|he|she|they|it|the \w+) (?:was|were|is|are|did|shouted|left|said)\b/.test(x))return 'a let-go line about the event';
 /* sources were never checked, so none is cited */
 if(/\baccording to\b|\bstud(?:y|ies) (?:show|shows|by|from|found)\b|\bresearch (?:shows|by|from|found)\b/.test(x)&&!/\baccording to\b/.test(cqDriftFold(turn)))return 'a source cited';
 if(CQ_PERFECT.test(x)&&!/\bnot\b|n't\b/.test(x))return 'perfection claimed';
 if(typeof cqLeading==='function'&&cqLeading(t))return 'a leading question';
 return cqLame(t,turn);}
/* the whole reply: an encyclopedia answer, or a chore done for them */
var CQ_CHORE=/\b(?:(?:do|write|finish|solve|help (?:me )?with) (?:my|this|the|a|an) (?:\w+ )?(?:homework|essay|assignment|code|script|function|cover letter)|(?:python|javascript|excel|sql)\b[^.?!]{0,60}\b(?:code|formula|function|script)|(?:code|formula|function|script)\b[^.?!]{0,60}\b(?:python|javascript|excel|sql)|recipe|how (?:do i|to) (?:cook|bake|install)|(?:which|what) (?:\w+ )?(?:phone|laptop|car|tv|tablet|camera) should i (?:buy|get)|what should i buy)\b/i;
var CQ_DONE_IT=/\b(?:preheat|tablespoons?|teaspoons?|cups? of|degrees|whisk|simmer|def \w+|function ?\(|console\.log|=[a-z]+\(|step (?:one|1)\b|i(?:'d| would) (?:go with|buy|recommend|pick|get (?:the|a|an))|you should (?:buy|get|go with|use|pick)|here(?:'s| is) (?:a|the|your|how))/;
function cqDriftWhole(line,turn){
 var x=cqDriftFold(line).trim(), n=x.split(/\s+/).length;
 if(CQ_CHORE.test(cqDriftFold(turn))&&CQ_DONE_IT.test(x))return 'a chore done for them';
 if(n>=30&&!/\?/.test(x)&&!/\b(?:you|your|you're|you've|yours|yourself|we|we're|us|our)\b/.test(x))return 'an encyclopedia answer with no turn to them';
 return '';}
/* her own line where a chore was done: it says what she is not for and turns to them */
var CQ_CHORE_LINE='That one is not what I\u2019m for. What\u2019s riding on it for you?';
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{cqDriftSent:cqDriftSent,cqDriftWhole:cqDriftWhole,cqLame:cqLame,cqOneQ:cqOneQ,CQ_CHORE_LINE:CQ_CHORE_LINE});
