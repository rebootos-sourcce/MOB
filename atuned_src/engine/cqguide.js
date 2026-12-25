/* ============================================================
   CQ AS A GUIDE, 25 December. docs/design/cq/CQ-GUIDE-SPEC-20261225.md.

   The app reads the turn and sends the reply model one short instruction for
   it, by key, or none. The server holds the words of each (TALK_GUIDE,
   reboot-os atuned/server/src/talk.js). So the line that allows a joke is not
   sent on a turn that hurts: the model is not asked to be careful, it is not
   given the option.

     cqgRead   {k, want}: first, steady, hold, again, limit, back, light or ''.
                 want is their own words, for hold and back only
     cqgHold   why a written reply to that turn may not be said, or null
     cqgLine   the lines that may stand in for one that was held, best first.
                 Empty where lucLine (engine/srclucid.js) already has a better one
     cqgTake   a thing they said they will do on a day, and the one question that
                 asks if they want to be asked about it, or null. It keeps nothing:
                 the yes does (thrTook, engine/threads.js)

   ONE KEY A TURN, the higher first: a stop, a complaint, a correction or a
   request to go deeper takes the turn with no guide line at all. Then first,
   steady, hold, again, limit, back, light.

   UNSURE IS NONE, and none is CQ as it was. A hold needs their own words for
   both halves, again needs three repeats, and a want they dropped is dropped.
   What this cannot see: a turn that went the other way in words no list here
   holds, a dry tone with no word for it, and a question they stepped round.

   NO RITUAL IS OFFERED HERE. What is new to do is not said in a sentence: the
   owner wants a panel that shows it, and its design is his to pick. So no key and
   no line below names a ritual, a release or an avatar option as ready.

   ctx: {turns: their earlier turns in this talk, newest first,
         prev: CQ's line before this turn, done: {hold, again} already used in
         this talk, quiet: ask nothing this turn, back: the words they said yes
         to being asked about}.
   Pure. No browser. tests/cqguide.js holds it.
   ============================================================ */
/* light ships switched off. It goes on when a run on the real model reads well:
   a joke that lands badly costs more than none */
var CQG_LIGHT=false;
var CQG_KEYS=['first','steady','hold','again','limit','back','light'], CQG_WANT=60;
/* a first telling, said as one */
var CQG_FIRST=/\b(?:i(?:'ve| have)? (?:have )?never (?:really |actually )?(?:told|admitted|said) (?:this|that|it|anyone|anybody|a soul|any of this)|i(?:'ve| have) not told (?:anyone|anybody|a soul)|i haven't told (?:anyone|anybody|a soul)|(?:nobody|no one) (?:else )?knows (?:this|about this|about it|that i)|you(?:'re| are) the first (?:person |one )?(?:i(?:'ve| have) told|to know)|this is (?:really |so )?hard to say|i don't know how to say this)\b/;
/* what a person calls themselves, never said back and never argued with */
var CQG_VERDICT=/\bi(?:'m| am|'ve been| was) (?:just |such |so |a |an |the |complete |total |real |fucking |absolute |really )*(idiot|failure|loser|coward|moron|fool|disappointment|fraud|joke|mess|screw ?up|useless|worthless|pathetic|stupid|dumb|weak|lazy)\b(?! (?:from|of|with|at the|after|about|now that|tired|busy|late|early|hungry))/;
/* and the plain ones that name no single word: a bad mother, I hate myself. The
   roles are listed, so a bad cook is a bad cook */
var CQG_VERDICT2=/\bi(?:'m| am|'ve been| was) (?:just |such |so |a |an |the |really |always |fucking )*((?:bad|terrible|awful|horrible|rotten|shitty|lousy|crap|evil) (?:mother|mom|mum|mama|father|dad|parent|person|friend|wife|husband|partner|girlfriend|boyfriend|son|daughter|kid|brother|sister|human)|disgusting|a monster|monster|garbage|trash|unlovable|a burden|burden)\b(?! (?:to|for) (?:ask|do|be|call|talk))|\bi (?:really |just |fucking |still )*((?:hate|despise|can't stand|disgust) myself|ruin everything|always ruin everything)\b/;
var CQG_FEAR=['afraid','anxious'];
/* a thing they said they wanted to do, in their own words */
var CQG_WANTS=/^(?:and |but |so |well |honestly |yeah |no )*i(?:'d| would)? (?:really |just |still |do |so |actually )*(?:want|like|wanted|need|promised myself|promised myself i was going|decided|planned|plan) to ((?:[a-z][a-z']* ?){1,9})$/;
var CQG_NOWANT=/\b(?:i (?:don't|do not|didn't|no longer) (?:really |even |actually )?(?:want|care)|i(?:'m| am) (?:done|finished|over)|i changed my mind|i(?:'ve| have) given up|not anymore|any ?more)\b/;
/* and a turn that went the other way */
var CQG_AWAY=/\bi (?:just |then |still |even |finally )*(?:didn't|did not|couldn't|could not|never|left|walked (?:away|off|out|past|on|by)|ran (?:off|away)|hid|turned (?:around|back|away)|went (?:home|the other way|straight home)|drove (?:off|home|away|past)|said nothing|put it off|skipped it|cancel(?:l)?ed|backed out|chickened out|kept walking|froze|hung up|deleted it)\b|\band (?:left|walked (?:away|off|out|past)|ran (?:off|away)|hid|turned (?:around|back)|went home|said nothing|hung up)\b/;
var CQG_PRON=/^(?:her|she|him|he|them|they)$/;
var CQG_PLAIN=/^(?:to|the|a|an|my|and|that|this|it|with|about|for|of|on|in|at|up|out|more|some|again|time|day|today|do|go|get|be|have|make|just|really|so|when|if|is|was|her|she|him|he|them|they|his|their)$/;
/* the same small word about how it is, over and over */
var CQG_SAME=/\b(?:it's|it was|it is|that's|was|is|i'm|i am|things are|everything's|all) (?:just |all |really |totally |perfectly )*(fine|okay|nothing)\b(?! (?:by|with|to|for)\b)/g;
var CQG_NUM=['','','','three','four','five','six'];
/* what CQ cannot know: somebody else's reasons, what will happen, what they should do */
var CQG_ASK=/(?:^|[,.] |\bso |\bbut |\band )(?:why (?:did|does|is|was|would|won't|doesn't|didn't|wouldn't|isn't|hasn't) (?:he|she|they|my [a-z]+)\b|should i (?:just )?(?:quit|leave|stay|tell|call|text|go|say|break|forgive|apologi[sz]e|move|take|end|let|wait|give|marry|have)\b|(?:will|is) (?:he|she|they|my [a-z]+) (?:ever |going to |gonna )?(?:come back|change|forgive|call|leave|get better|love|be okay)|(?:does|do|did) (?:he|she|they) (?:even |still |ever |really )*(?:love|like|miss|hate|care|think|want|mean)\b)/;
/* GOOD NEWS, AND WHOSE LAUGH IT IS, 25 December. Any "laughed" was glad, so "They
   laughed at me at lunch." was asked who laughed the hardest. A laugh is glad when
   the person or "we" is laughing, or they were made to; a typed haha alone says nothing. One aimed at them is a hurt,
   and one that covers something, or has something bad beside it, is neither */
var CQG_GLAD=/\b(?:(?:we|i|us|me and [a-z]+|both of us|all of us)(?:'re|'m| were| was| are| am| all| both| just| still| have| haven't)* (?:[a-z]+ ){0,2}?(?:laugh(?:ed|ing|s)?|crack(?:ing|ed) up)|(?:made|makes|had|got) (?:me|us)(?: all| both)? (?:laugh(?:ing)?|crack up|cracking up)|(?:couldn't|can't|could not) stop laughing|laugh(?:ed|ing) at (?:my|our) (?:[a-z]+ ){0,2}(?:jokes?|story|stories|impressions?)|(?:it|that) was (?:so |really |just )?hilarious|i got (?:the|a) (?:job|part|place|raise|promotion)|best (?:day|night|weekend)|so fun|had a blast)\b/;
var CQG_LAUGH='(?:cracked up|cracking up|laugh(?:ed|ing|s)?|snicker(?:ed|ing|s)?|snigger(?:ed|ing|s)?|giggl(?:ed|ing|es)|smirk(?:ed|ing|s)?|sneer(?:ed|ing|s)?)';
var CQG_ATME=new RegExp('\\b'+CQG_LAUGH+' (?:right |straight |out loud )?(?:(?:me|us) out of\\b|(?:when|as|because|while) i (?:just |was |started |got )*(?:fell|tripped|cried|cry|crying|failed|messed up|dropped|panicked|stuttered|told (?:him|her|them) i (?:was|am|felt)|asked for help)\\b|at (?:me|us)\\b|in my face\\b|behind my back\\b|at my (?!(?:[a-z]+ ){0,2}(?:jokes?|story|stories|impressions?)\\b))|\\b(?:got|get|getting|been|being|was|were) (?:laughed (?:at|out of)|mocked|made fun of|ridiculed)\\b|\\b(?:made|make|makes|making|poked|poking) fun of (?:me|us|my)\\b|\\b(?:mock(?:ed|s|ing)?|ridicul(?:ed|es|ing)|taunt(?:ed|s|ing)?|humiliat(?:ed|es|ing)) (?:me|us|my)\\b|\\bjok(?:ed|es|ing) about (?:me|us)\\b|\\bjokes? (?:about|at) (?:me|us)\\b|\\b(?:he|she|they|everyone|everybody|people) (?:[a-z]+ ){0,4}jok(?:es?|ed|ing) about my\\b|\\bbutt of (?:the|every|their|his|her) jokes?\\b|\\bat my expense\\b');
/* laughing so as not to cry, said as that */
var CQG_COVER=/\blaugh\w* (?:just )?(?:so (?:that )?i (?:would not|wouldn't|won't|didn't|don't|do not) (?:cry|scream|break)|to (?:keep|stop) (?:myself )?(?:from )?(?:crying|screaming)|instead of crying)\b|\blaugh or (?:i'll |i'd )?cry\b/;
/* what puts any gladness in doubt. Unsure is not glad */
var CQG_SOUR=/\b(?:nobody|no one|never|not|wasn't|isn't|don't|didn't|stopped|used to|bitter(?:ly)?|sarcastic(?:ally)?|fake[d]?|forced|nervous(?:ly)?|pretend(?:ed)?|awkward(?:ly)?) (?:[a-z]+ ){0,2}(?:laugh\w*|funny|hilarious)\b|\blaugh(?:ed|ing|s)? (?:it off|bitterly|nervously|at (?:him|her|them))\b|\bhaven't (?:really )?laughed\b|^\W*(?:oh|yeah|right|real|really|very|just|great|so)?[, ]*(?:hilarious|funny)\W*$|\b(?:left (?:again|me|us)|fired|dumped|divorce\w*|hospital|funeral|alone|crying alone|hung up|walked out|he cried|she cried|they cried|broke up|yelled|shouted|screamed|cheated|but|awful|terrible|horrible|empty|it hurts?|hurt (?:me|my)|out of the|(?:he|she|they|everyone) left|cried when|at the (?:funeral|wake))\b/;
/* a hurt somebody did to them, said plainly: "He hit me." A thing never hits here,
   and a hit up, a game or a push to do better is not one */
var CQG_HURT=/\b(?:he|she|they|someone|somebody|my (?:[a-z]+ ){0,2}?[a-z]+) (?:just |then |once |always |still |also |has |had |would |even |fucking )*(?:hit|hits|slapped|slaps|punched|punches|kicked|kicks|choked|chokes|shoved|shoves|spat (?:at|on)|beat|beats|hurts?|grabbed|threatened|threatens|cheated on|(?:yell|scream|shout|swore|swear)(?:ed|s)? at|cheats on) me\b(?! (?:up|back|with|at (?:chess|cards|tennis|pool|golf|the game|my own game)|to (?:it|the)|by (?:a|one|two|three|\d+)|in (?:the|a) (?:game|race|match|final)))/;
function cqgAtMe(t){return CQG_ATME.test(lucNorm(t).replace(/\b(?:we|i) (?:all |both |just )?laugh(?:ed|ing) at my\b/g,''));}
function cqgHurt(t){t=lucNorm(t); return cqgAtMe(t)||CQG_COVER.test(t)||CQG_HURT.test(t);}
function cqgGlad(t){var n=lucNorm(t); return CQG_GLAD.test(n)&&!CQG_SOUR.test(n)&&!cqgHurt(t)&&!cqgLoss(t)&&!cqgVerdict(t)&&!lucNamed(t);}

function cqgClauses(t){return lucNorm(t).split(/[.!?;\n]+|,\s*(?=(?:and|but|so|then)\b)/).map(function(x){return x.replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();}).filter(Boolean);}
function cqgStem(w){return w.replace(/'s$/,'').replace(/(?:ning|ing|ed|es|s)$/,'').slice(0,5);}
function cqgCut(s,n){s=String(s||'').replace(/["\u201c\u201d\[\]]+/g,' ').replace(/\s+/g,' ').trim(); if(s.length<=n)return s; s=s.slice(0,n+1); return s.slice(0,Math.max(s.lastIndexOf(' '),0)).trim();}
/* a loss told in this turn. The two readers that already know one: the light
   list, and the walk's own ("my dad passed"). Theirs also hears "lost my keys",
   so what was lost has to be somebody. */
var CQG_LOST=/\b(?:lost|miss|missing) my (?!(?:own |little |big |older |younger |best |only )*(?:friend|dog|cat|pet|baby|twin|kid|child|family)\b)([a-z]+)/g;
function cqgLoss(t){t=lucNorm(t).replace(CQG_LOST,function(m,w){return LEXKIN.indexOf(w)>=0?m:'';}); return srcAngleLoss(t,parseStory(t).hits)&&!/\b(?:phone|battery|laptop|car|plant|wifi|computer|engine)(?: just)? (?:died|is dead)\b/.test(lucNorm(t));}
function cqgFear(t,prev){
 var fam=CQG_FEAR.map(function(w){return lucFam(w).f;}), x=lucRead(t,prev).feel.filter(function(f){return fam.indexOf(f.f)>=0;})[0];
 return x?x.w:'';}
function cqgVerdict(t){
 var out=''; cqgClauses(t).forEach(function(c){if(/\b(?:said|says|told|called|calls|thinks?)\b/.test(c)||/\bnot\b/.test(c))return; var m=CQG_VERDICT.exec(c)||CQG_VERDICT2.exec(c); if(m&&!out)out=(m[1]||m[2]).replace(/^an? /,'');}); return out;}
/* the wants of this talk, newest first: {p their words, st the words that name it, pro a person in it} */
function cqgWants(turns){
 var out=[], gone=[];
 (turns||[]).forEach(function(t){
  cqgClauses(t).slice().reverse().forEach(function(c){
   if(CQG_NOWANT.test(c)){gone=gone.concat(c.split(' ').filter(function(w){return !CQG_PLAIN.test(w);}).map(cqgStem)); return;}
   var m=CQG_WANTS.exec(c); if(!m)return;
   var p=cqgCut(m[1],CQG_WANT), ws=p.split(' '), st=ws.filter(function(w){return !CQG_PLAIN.test(w)&&w.length>2;}).map(cqgStem);
   out.push({p:p,st:st,pro:ws.some(function(w){return CQG_PRON.test(w);}),off:st.some(function(s){return gone.indexOf(s)>=0;})});});});
 return out;}
/* they said they wanted it, and this turn went another way: that want, or null.
   A want to leave is not crossed by leaving, so a want to get away is never one. */
function cqgCross(text,turns){
 if(/\?\s*$/.test(String(text).trim())||CQG_NOWANT.test(lucNorm(text)))return null;
 var n=lucNorm(text), ws=lucWords(text), st=ws.map(cqgStem), away=CQG_AWAY.test(n); if(!away)return null;
 return cqgWants(turns).filter(function(w){
  if(w.off||/^(?:leave|go home|get (?:away|out)|walk away|avoid|stay away|break up|quit|stop|end|not|run away|hide|forget)\b/.test(w.p))return false;
  return w.st.some(function(s){return st.indexOf(s)>=0;})||(w.pro&&ws.some(function(x){return CQG_PRON.test(x);}));})[0]||null;}
/* a want they had and have now put down */
function cqgDropped(text,turns){return cqgWants([text].concat(turns||[])).filter(function(w){return w.off;})[0]||null;}
/* the small word said three times or more in this talk, and again just now */
function cqgSame(text,turns){
 var n={}, now={};
 [text].concat((turns||[]).slice(0,5)).forEach(function(t,i){var m; CQG_SAME.lastIndex=0; while((m=CQG_SAME.exec(lucNorm(t)))){n[m[1]]=(n[m[1]]||0)+1; if(!i)now[m[1]]=1;}});
 var w=Object.keys(now).filter(function(k){return n[k]>=3;})[0]; return w?{w:w,n:n[w]}:null;}
function cqgRead(text,ctx){
 ctx=ctx||{}; var t=String(text||''), none={k:'',want:''}, done=ctx.done||{}, turns=ctx.turns||[], rd=lucRead(t,ctx.prev);
 if(!t.trim()||rd.act||rd.deep||srcSafe(t))return none;
 var hard=function(x){return !!lucNamed(x)||cqgLoss(x)||!!cqgVerdict(x)||cqgHurt(x);}, w;
 if(!ctx.quiet){
  if(CQG_FIRST.test(lucNorm(t))||cqgLoss(t)||cqgHurt(t))return {k:'first',want:''};
  if(cqgVerdict(t)||cqgFear(t,ctx.prev))return {k:'steady',want:''};
  if(!done.hold&&(w=cqgCross(t,turns)))return {k:'hold',want:w.p};
  if(!done.again&&cqgSame(t,turns))return {k:'again',want:''};
  if(/\?\s*$/.test(t.trim())&&CQG_ASK.test(lucNorm(t)))return {k:'limit',want:''};
  if(ctx.back)return {k:'back',want:cqgCut(ctx.back,CQG_WANT)};}
 if(CQG_LIGHT&&cqgGlad(t)&&![t].concat(turns.slice(0,2)).some(hard))return {k:'light',want:''};
 return none;}

/* ---- what may not be said back ---- fixed words, wrong on any turn. One he
   used himself is his, so it is let through. */
var CQG_NEVER=[
 ['counts the days',/\byou(?:'ve| have)? (?:missed|skipped) (?:\w+ ){0,3}(?:days?|weeks?|times)\b|\bmissed days\b|\bbroke(?:n)? your (?:streak|run)\b/],
 /* what is new to do is shown by its own card (ui/revealcards.js), never said */
 ['announces a ritual',/\b(?:rituals?|releases?|avatars?|options?|quests?)\b[^.?!]{0,24}\b(?:is|are) (?:now )?(?:ready|open|unlocked|available)\b|\bnew (?:ritual|release|avatar|option|quest)\b[^.?!]{0,24}\b(?:opened|ready|unlocked|available|waiting|for you)\b|\b(?:opened|unlocked) (?:up )?an? (?:new )?(?:ritual|release|avatar|option|quest)\b/],
 ['names a level',/\blevel (?:one|two|three|1|2|3)\b|\b(?:lower|smaller|easier|higher) level\b|\btoo (?:big|hard) for you\b/],
 ['counts it against them',/\byou still haven't\b|\bwhat(?:'s| is| was) (?:the|your) excuse\b|\bhold you to (?:it|that)\b|\bno excuses\b/],
 ['guesses at somebody else',/\b(?:maybe|perhaps|probably|i bet|i think|i guess) (?:he|she|they)(?:'s|'re)? (?:was|were|is|are|just|had|felt|wanted|needed|didn't|got|couldn't)?\b|\b(?:he|she|they) (?:was |were |is |are )?(?:probably|must have)\b/],
 ['says it will be fine',/\b(?:it's|it is|that's) probably (?:nothing|fine|okay)\b|\bnothing to (?:worry about|be (?:afraid|scared) of)\b|\b(?:it'll|it will|you'll|you will|things will) (?:all )?(?:be|work out) (?:fine|okay|all right|alright)?\b|\bdon't worry\b/],
 ['gives advice',/\b(?:you (?:could|might|should) (?:just |always )?(?:try|consider|think about)|(?:maybe |why not |just )try\b|have you (?:tried|thought about|considered)|how about (?:you |trying))/],
 ['reads them',/\b(?:that|it|this|which|all)(?:'s| does| really| probably| might| may| would| could)* says? (?:[a-z]+ ){0,3}about you\b|\breally about\b|\bwhat's (?:underneath|beneath) (?:that|it|this)\b|\bdeep down\b/],
 /* its own pride, never somebody else's: "He sounds proud of you" says who is proud */
 ['praises them',/\b(?:i'm|i am|i feel|we're|we are|makes me) (?:[a-z]+ ){0,2}proud of you\b|(?:^|[.!?,] *)(?:(?:so|really|very|truly|just) )*proud of you\b|\bgood job\b|\byou did your best\b|\byou(?:'re| are) (?:so )?(?:strong|brave|amazing)\b/],
 ['thanks them for sharing',/\bthank(?:s| you) for (?:sharing|telling me|trusting)\b/]];
/* a comparison: "like a mouse in a cathedral", "as small as a mouse". Never
   "would you like a", "what was it like", or one they made themselves. */
var CQG_LIKE=/(?:^|[^a-z'])((?!(?:you|to|you'd|i'd|they|would|do|did|i|we|people) like )[a-z']+,? like (?:a|an|someone|somebody|you're|you were) [a-z']+|as [a-z]+ as (?:a|an|the) [a-z']+|as (?:if|though) (?:a|an|the|you) [a-z']+)/;
function cqgLikes(line,said){
 var m=CQG_LIKE.exec(lucNorm(line).replace(/[^a-z', ]+/g,' . ')); if(!m)return false;
 var tail=m[1].replace(/^.*?\b(?=like |as )/,''), f=/\bfe(?:el|els|eling|lt) like an? ([a-z]+)/.exec(lucNorm(line));
 /* "You feel like a failure." after "I failed her." is their own word and not a likeness */
 if(f&&f[1].length>4&&lucWords(said).some(function(w){return w.slice(0,4)===f[1].slice(0,4);}))return false;
 return lucNorm(said).indexOf(tail)<0;}
/* a name of theirs used to measure them: "A Warrior wouldn't shout at a kid" */
function cqgYard(line){
 var nm=ARCH.map(function(a){return a.nm.toLowerCase();}).join('|');
 return new RegExp('\\b(?:an?|the|any|real|true) (?:real |true )?(?:'+nm+')s? (?:would|wouldn\'t|does|doesn\'t|never|always|should|shouldn\'t|can|can\'t)\\b').test(lucNorm(line));}
/* and what cannot be cut out of a reply: the rest of it leans on it ("You missed
   three days before that. What got in the way?"), or the reply as a whole missed */
var CQG_WHOLE=['hush','judged','many','doubt','counts the days','announces a ritual','names a level','counts it against them'];
function cqgHold(line,text,ctx){
 ctx=ctx||{}; var l=lucNorm(line), t=String(text||''), n=lucNorm(t), turns=ctx.turns||[], said=[t].concat(turns).join('\n'), own=lucNorm(said), rd=lucRead(t,ctx.prev), g=ctx.guide||cqgRead(t,ctx), v, w;
 var no=function(id,why){return {id:id,why:why,whole:CQG_WHOLE.indexOf(id)>=0};}, asks=(l.match(/[^.!?]+\?/g)||[]).join(' ');
 if(!l.trim())return null;
 if(rd.hush)return /^\W*(?:okay|ok)\W*$/.test(l)?null:no('hush','he asked for quiet');
 if(rd.judged&&!/\bsorry\b/.test(l))return no('judged','told it judged him, and did not say sorry');
 for(var i=0;i<CQG_NEVER.length;i++){var m=CQG_NEVER[i][1].exec(l); if(m&&own.indexOf(m[0].trim().replace(/^you(?:'ve|'re| have| are)? /,''))<0)return no(CQG_NEVER[i][0],CQG_NEVER[i][0]+': '+m[0].trim());}
 if(cqgYard(line))return no('yardstick','measures him against a name');
 /* a comparison waits three turns after a hard feeling, a loss or a verdict */
 if([t].concat(turns.slice(0,3)).some(function(x){return !!lucNamed(x)||cqgLoss(x)||!!cqgVerdict(x)||cqgHurt(x)||CQG_FIRST.test(lucNorm(x));})&&cqgLikes(line,said))return no('comparison','a comparison on a hurt');
 /* a guide turn has one job, so it has one question */
 if(g.k&&(l.match(/\?/g)||[]).length>1)return no('many','asks more than one thing');
 if(g.k==='first'){
  if(cqgLoss(t)&&!/\bsorry\b/.test(l)&&/^\W*(?:well|wow|oof|ha|haha|oh wow|that(?:'s| is| was)|what an?|talk about)\b/.test(l))return no('loss','a remark on a loss');
  if(/\bwhy\b/.test(l)||/^\W*(?:well|wow|whoa|really|seriously|no way|oh my god)\b/.test(l))return no('first','asks why, or shows surprise, on a first telling');}
 if(v=cqgVerdict(t))if(new RegExp('\\b'+v.replace(/ myself$/,' (?:my|your)self')+'\\b').test(l))return no('verdict','says his verdict on himself back');
 if(g.k==='hold'&&(/\bbut\b|\bagain\b|\bwhy\b|\byou (?:always|never)\b/.test(l)))return no('hold','sets him against himself');
 if(g.k==='again'&&(v=cqgSame(t,turns))&&!(new RegExp('\\b'+v.w+'\\b').test(l)&&/\b(?:three|four|five|six|times|keep|a lot|again)\b/.test(l)))return no('again','does not name what he repeated');
 if((w=cqgDropped(t,turns))&&/\byou (?:said you )?(?:really )?want(?:ed)?(?: to)?\b/.test(l)&&w.st.some(function(s){return lucWords(l).map(cqgStem).indexOf(s)>=0;}))return no('dropped','holds him to a want he has put down');
 /* he did not know if he could, and the question is only about the other person */
 v=lucNamed(t,ctx.prev);
 if(v&&!v.w&&/\b(?:her|him|them|she|he|they)\b/.test(asks)&&!/\b(?:know|sure|could|can|if|picture|imagine|happens?|stops?|think|say|said|tell|risk|riskiest|scar\w+|afraid)\b/.test(asks))return no('doubt','asks about the other person and not the doubt');
 return null;}

/* ---- what may stand in ---- */
/* one true thing they already told, said back: "You prepped for a week." */
function cqgTrue(turns){
 for(var i=0;i<(turns||[]).length;i++){var cs=cqgClauses(turns[i]);
  for(var j=0;j<cs.length;j++){var c=cs[j]; if(/^i [a-z]+ed\b/.test(c)&&c.split(' ').length>=3&&c.split(' ').length<=9&&!lucNamed(c)&&!cqgVerdict(c)&&!/\b(?:failed|bombed|messed|screwed|wanted|needed|hated)\b/.test(c))return lucCap(lucYou(c))+'.';}}
 return '';}
/* somebody who died is asked after, never how they died. He or she only where their
   own word says which, or they said he or she of nobody else. A baby is not asked
   what they were like */
var CQG_KIN='(?:own |little |big |older |younger |late |step ?|best |oldest |closest |good |old |ex )*', CQG_HE='dad|father|papa|stepdad|grandfather|grandpa|grandad|brother|son|uncle|husband|nephew|boyfriend', CQG_SHE='mom|mum|mother|mama|stepmom|grandmother|grandma|gran|nana|sister|daughter|aunt|wife|niece|girlfriend';
var CQG_GONE=new RegExp('\\bmy '+CQG_KIN+'('+CQG_HE+'|'+CQG_SHE+'|friend|partner|cousin|neighbou?r|teacher|coach|boss|roommate|colleague|twin|parent|kid)\\b');
function cqgWho(n){
 var m=/\b(?:died|dead|passed|lost|buried|funeral)\b/.test(n)&&CQG_GONE.exec(n), he, she; if(!m)return '';
 if(new RegExp('^(?:'+CQG_HE+')$').test(m[1]))return 'he'; if(new RegExp('^(?:'+CQG_SHE+')$').test(m[1]))return 'she';
 he=/\b(?:he|him|his)\b/.test(n); she=/\b(?:she|her)\b/.test(n); return he&&!she?'he':she&&!he?'she':'they';}
/* a loss, a hurt or a verdict on themselves: the turns that get no "Ugh." and no "Wow, okay." */
function cqgSore(t){return cqgLoss(t)||cqgHurt(t)||!!cqgVerdict(t);}
function cqgLine(text,ctx,why){
 ctx=ctx||{}; var t=String(text||''), n=lucNorm(t), turns=ctx.turns||[], g=ctx.guide||cqgRead(t,ctx), id=why&&why.id||'', v, pet, at;
 if(lucRead(t,ctx.prev).act)return [];
 if(g.k==='first'){
  if(cqgLoss(t)){pet=/\bmy (dog|cat|horse|rabbit)\b/.exec(n); return pet?['I\u2019m sorry. What was the '+pet[1]+'\u2019s name?','I\u2019m sorry. What happened?']:(v=cqgWho(n))?['I\u2019m sorry. What '+(v==='they'?'were':'was')+' '+v+' like?']:['I\u2019m sorry. What happened?'];}
  /* a hurt is not a first telling unless they said so */
  if(!CQG_FIRST.test(n)){
   if(cqgAtMe(t))return ['I\u2019m sorry. What happened next?'];
   if(cqgHurt(t))return [CQG_COVER.test(n)?'What happened?':'I\u2019m sorry. What happened?'];}
  return ['That\u2019s the first time you\u2019ve said it. Start wherever you like. What happened?','Start wherever you like. What happened?'];}
 if(g.k==='steady'){
  if(cqgVerdict(t)){v=cqgTrue([t].concat(turns)); return (v?[v+' What happened?']:[]).concat(['What happened today?'],v?[]:['What brought that on?']);}
  v=cqgFear(t,ctx.prev); return [lucCap(v)+'. What do you picture happening?'];}
 if(g.k==='hold'){at=cqgClauses(t).filter(function(c){return /^i /.test(c)&&CQG_AWAY.test(c);})[0];
  return (at&&at.split(' ').length<=12?['You want to '+lucYou(g.want)+', and '+lucYou(at)+'. What happened in between?']:[]).concat(['What happened in between?']);}
 if(g.k==='again'){v=cqgSame(t,turns); at=/\bwork\b/.test(n)?'at work':'today'; return ['That\u2019s '+(CQG_NUM[v.n]||'a few')+' times you\u2019ve said '+v.w+'. What happened '+at+'?'];}
 if(g.k==='limit'){
  if(/\bshould i\b/.test(n))return ['That one\u2019s yours to call. What would you miss?','That one\u2019s yours to call. What have you told yourself so far?'];
  v=/\b(he|she|they)\b/.exec(n); return ['I don\u2019t know. I only have your side of it. What did '+(v?v[1]:'they')+' say?'];}
 if(g.k==='back')return ['You said you\u2019d '+lucYou(g.want)+'. How did it go?'];
 if(id==='counts the days')return ['You kept it. What was it like today?'];
 if(id==='names a level'||id==='counts it against them'&&/\bquest\b/.test(n))return ['Which part is hard?'];
 if(id==='yardstick')return ['What happened right before?'];
 if(id==='dropped')return ['Okay. What\u2019s different now?'];
 if(id==='counts it against them'&&/\bnot yet\b/.test(n))return ['Okay. Not yet is fine.'];
 if(id==='reads them'&&cqgGlad(t))return [/\blaugh/.test(n)?'Who was laughing the hardest?':'What was the best part?'];
 return [];}
/* ---- a thing they said they will do ---- "I'll talk to her Friday." A plain
   promise with a plain day, and it has to be the last thing they said. A maybe,
   an if, a next or a by, a feeling or a loss beside it, somebody else's promise:
   none of those is one, and a miss costs nothing. */
var CQG_DAYS=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'], CQG_TAKE_ASK='Do you want me to ask how it went?';
var CQG_ILL='(?:(?:and|but|so|okay|ok|well|then|yeah|yes) )*(?:i\'ll|i will|i\'m going to|i am going to|i\'m gonna|i am gonna) (?:just |finally |go and )?', CQG_WHEN='(tomorrow|'+CQG_DAYS.join('|')+')(?: (?:morning|afternoon|evening|night))?';
var CQG_TAKE1=new RegExp('^'+CQG_ILL+'((?:[a-z][a-z\']* ){1,10}?)(?:on |this )?'+CQG_WHEN+'$'), CQG_TAKE2=new RegExp('^(?:(?:and|but|so|okay|ok|well|then|yeah|yes) )*(?:on |this )?'+CQG_WHEN+' '+CQG_ILL+'((?:[a-z][a-z\']* ?){1,10})$');
var CQG_NOTAKE=/\b(?:never|not|no|might|maybe|perhaps|probably|if|unless|would|be|have|get|feel|know|think|hope|miss|lose|die|dead|kill|hurt|hit|regret|hate|funeral|grave|bury|every|next|last|by|until|before|after|on|this)\b/;
function cqgTake(text,ctx,now,off){
 ctx=ctx||{}; var t=String(text||''), rd=lucRead(t,ctx.prev), cs=cqgClauses(t), c=cs[cs.length-1]||'', a, b, p, w;
 if(ctx.quiet||/\?/.test(t)||rd.act||rd.deep||rd.hush||rd.feel.length||srcSafe(t)||lucNamed(t)||cqgVerdict(t)||cqgLoss(t)||/\b(?:never|maybe|perhaps|probably|might|if|unless)\b/.test(lucNorm(t))||cqgRead(t,ctx).k)return null;
 a=CQG_TAKE1.exec(c); b=a?null:CQG_TAKE2.exec(c); if(!a&&!b)return null;
 p=(a?a[1]:b[2]).trim(); w=a?a[2]:b[1];
 if(CQG_NOTAKE.test(p)||p.length>THR_PHRASE)return null;
 /* their own date: today's name said today is a week off, so it is never asked too soon */
 var n=thrMs(now), td=new Date(n+(off||0)*6e4).getUTCDay(), k=w==='tomorrow'?1:((CQG_DAYS.indexOf(w)-td+7)%7||7);
 return {p:p,d:thrDay(n+k*864e5,off),day:lucCap(w),line:lucCap(w)+'. '+CQG_TAKE_ASK};}
/* a yes to that question, and nothing that goes on into something else */
function cqgYes(t){
 var x=lucNorm(t).replace(/[^a-z' ]+/g,' ').replace(/\s+/g,' ').trim();
 return thrAnswer(t)==='yes'||/^(?:yes|yeah|yep|yup|sure|ok|okay)(?: (?:please|do|do it|do that|ask me|ask me that|i do|i'd like that|i would like that|that'd be (?:good|great|nice)|that would be (?:good|great|nice)))+$|^(?:please do|do that|ask me|i do|i'd like that)$/.test(x);}
/* and a yes taken back, in the turns behind it */
function cqgUnask(t){return thrAnswer(t)==='drop'||/\b(?:don't|do not) ask me (?:about (?:it|that)|how it went|that)\b/.test(lucNorm(t));}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{cqgTake:cqgTake,cqgYes:cqgYes,cqgUnask:cqgUnask,cqgRead:cqgRead,cqgHold:cqgHold,cqgGlad:cqgGlad,cqgSore:cqgSore,cqgLine:cqgLine,CQG_KEYS:CQG_KEYS,CQG_WANT:CQG_WANT,CQG_LIGHT:CQG_LIGHT});
