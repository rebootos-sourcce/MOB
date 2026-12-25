/* ============================================================
   THE PLUCK, 24 December. The owner: "CQ is called SEAQ. It's a sea, an
   ocean of questions. So the threads is really about plucking on something
   that it hears in someone's register, negative register, and going, 'Hey,
   well, what is that? Let's follow this.' In an inquisitive way." And, 19
   December: "We don't hammer a person with threads."

   Reads one turn and answers with at most one phrase out of it, letter for
   letter, and the one question asked about it. Rules, no score. Three kinds,
   in this order:

     hard   what a person says against themselves or as fixed fact:
            "nothing I do counts", "I always mess it up", "nobody listens to
            me", "that's just how I am"
     past   what they said and stepped past: "his usual thing", "same as
            always", "you know how it is", "it is what it is"
            and a feeling they name about themselves: "felt small", "rejected",
            "hesitating", and the doubt with no name, "don't know if I could
            talk to her" (24 December, the owner: "You should automatically
            know that it was a thread to pull on... Any negative impression.").
            Read by lucNamed and asked by lucLine (engine/srclucid.js), so one
            feeling has one reader and one voice. It goes first
            and is filed as hard
     register  25 December, the owner: "it should be going off meaning." The
            shape of a line that can be read more than one way: should, held
            back, stopped, two minds, keeps coming back, putting off. The
            device is never sure of one, so where a model is live it gets the
            phrase and does the asking. The words only add; they gate nothing
            the model hears
     shrug  a shrug beside a person: "whatever", "it's fine", "I'm just tired"

   PRECISION BEFORE RECALL. A wrong pluck asks a person about something they
   did not mean, in their own voice; a missed one costs nothing, because the
   turn goes to the reply model exactly as before. So every pattern is closed:
   what follows the phrase must be on a short list (PLUCK_AFTER) or the phrase
   is left alone, and "nobody cares if", "I never say no to" and "I'm used to
   it being quiet" are not read. What this cannot see: a hard line in words no
   list here holds, sarcasm, and whose voice a line is in when the turn does
   not say.

   NOTHING IS KEPT WHEN IT IS ASKED. pluckStep hands back kept only on the
   turn that answers, and the page gives that to thrRecord. The state is page
   memory, made here and held by the caller. Pure. No browser.
   tests/pluck.js holds all of it on tests/fixtures/pluckexam.json.
   ============================================================ */
var PLUCK_EVERY=4, PLUCK_FROM=3, PLUCK_FOLLOW=3, PLUCK_WORDS=9;
/* what may stand straight after a phrase: the end, a mark, or one of these */
var PLUCK_AFTER=/^(?:\s*$|\s*[.,;:!\u2014\u2026]|\s+(?:and|but|so|because|cause|cos|then|like|when|or|anyway|again|lately|now|these days|at all|in that|in this|in there|in the|at work|at home|here|there|with (?:him|her|them)|honestly|really|you know|i|i'm|he|he's|she|she's|they|they're|we|it's|my|whatever|though|even|either|too|today|tonight|right)\b)/;
var PLUCK_SELF="(?:useless|worthless|pathetic|stupid|an idiot|a failure|a mess|a joke|a fraud|the problem|unlovable|a disappointment|a let ?down|not enough|not (?:good|smart|clever|strong|pretty) enough(?: for (?:(?:that|this) [a-z]+|that|this|him|her|them|it|anyone|people))?)";
var PLUCK_WHO='(?:him|her|them|me|you|anyone|people|my [a-z]+)';
/* [pattern, form, open]. open lets the phrase run on to the end of its clause,
   up to PLUCK_WORDS words, for the few that need what comes after them */
var PLUCK_HARD=[
 [/\bnothing i(?:'ve)? (?:ever )?(?:do|did|done|say|said|try|make) (?:ever )?(?:counts?|matters?|works?|helps?|sticks?|(?:is|was)(?: ever)? (?:good )?enough|goes right|gets noticed|makes a difference|changes anything)\b/,'since'],
 [/\bnothing (?:good )?ever (?:works out|goes right|goes my way|happens)(?: (?:for|to) me)?\b/,'last'],
 [/\b(?:things like that|good things|nice things|things) (?:never work out for|never happen to|don't happen to|don't work out for) (?:people like )?me\b/,'last'],
 [new RegExp("\\b(?:it's|it is) never (?:good )?enough(?: for "+PLUCK_WHO+")?\\b"),'since'],
 [new RegExp("\\bi'm (?:just |so |such )?(?:just )?"+PLUCK_SELF+"\\b"),'said'],
 [/\bi'm (?:such )?a (?:terrible|bad|awful|rubbish|useless|lousy) (?:person|mother|mum|mom|father|dad|parent|wife|husband|partner|friend|son|daughter|sister|brother)\b/,'said'],
 [/\bi'm the kind of person who (?:ruins|breaks|messes up|spoils|wrecks) (?:it|things|everything)\b/,'said'],
 [/\beverything i (?:touch|do) (?:goes wrong|falls apart|breaks|turns to (?:shit|crap|dust))\b/,'last'],
 [/\bnothing(?:'s| is) ever going to change\b/,'said'],
 [/\bif i don't do it (?:nobody|no one) will\b/,'last'],
 [/\b(?:people|men|women|everyone) always (?:leaves?|goes?|let me down|lets me down)\b/,'last'],
 [/\bi'm (?:just )?too much(?: for (?:him|her|them|people|everyone|anyone))?\b/,'said'],
 [/\bi (?:don't|do not) (?:matter|count)(?: to (?:him|her|them|anyone|my [a-z]+))?\b/,'said'],
 [/\bi (?:can't|cannot|can never|never) (?:ever )?(?:do|get) (?:anything|a thing|one thing) right\b/,'said'],
 [/\bi (?:always )?get it wrong(?: every (?:single )?time)?\b/,'last',0,/^i get it wrong$/],
 [/\b(?:it's|it is|it was|that's) all my fault\b/,'fault'],
 [/\bit's always (?:me|my fault)\b/,'last',1],
 [/\bi'm always the one (?:who|that)\b/,'last',1],
 [/\bi always end up (?:alone|on my own|by myself|last)\b/,'last'],
 [/\bi always end up [a-z]+ing\b/,'last',1],
 [/\bi (?:just )?always (?:(?:mess|screw|fuck) (?:it |things |everything |this )?up|ruin (?:it|things|everything)|say the wrong thing|pick the wrong (?:one|person|people|man|men|guy|guys)|come last|let (?:people|everyone|him|her|them) down|give in|back down|freeze(?: up)?|choke|blow it|fail|lose|push people away|get left (?:out|behind)|feel (?:left out|invisible|stupid|small))\b/,'last'],
 [/\bi (?:just )?never (?:finish (?:anything|things|stuff)|say anything|speak up|stick (?:at|to|with) anything|get (?:a say|a turn|asked|picked|chosen|what i want)|win|fit in(?: anywhere)?|belong anywhere|measure up|do enough|come first|put myself first|stand up for myself|ask for (?:help|anything)|know what to say|learn)\b/,'last'],
 [/\b(?:nobody|no one|no-one) (?:(?:ever|even|really|actually) )*(?:listens to me|listens|cares|cares about me|cares what i (?:think|want|say)|asks me(?: (?:what|how) i [a-z]+)?|notices me|notices|sees me|helps me|helps|believes me|likes me|gets me|understands me|understands|calls me|takes me seriously|respects me|has my back)\b/,'who'],
 [/\b(?:that's|that is|it's) just (?:how|who|the way) i(?:'m| am)\b/,'am'],
 [/\bi've always been (?:like (?:this|that)|this way|that way|the (?:quiet|difficult|weird|odd|stupid|lazy|fat|bad) one)\b/,'am'],
 [/\bi'm just (?:like that|built that way|made that way)\b/,'am']];
var PLUCK_PAST=[
 [/\b(?:his|her|their) usual (?:thing|self|act|routine|stuff|nonsense|crap|trick|tricks|game|performance|bit|way)\b/,'thing'],
 [/\b(?:that|the) thing (?:that )?(?:he|she|they) (?:always )?(?:does|do)\b/,'thing'],
 [/\b(?:the )?same (?:as (?:always|ever|usual)|old (?:story|thing|stuff|crap|nonsense)|(?:thing|story|fight|argument) every time)\b/,'same'],
 [/\byou know what (?:he|she)'s like\b/,'know'],
 [/\byou know how (?:it is|it goes|it gets|(?:he|she) (?:is|gets)|they (?:are|get))\b/,'know'],
 [/\bit is what it is\b/,'is'],
 [/\bthe usual\b/,'same'],
 [/\bi'm used to it(?: by now)?\b/,'usedto']];
var PLUCK_REG=[
 [/\bi (?:should|ought to) (?:be|have) (?:(?!over at\b)(?:[a-z]+ )?)?(?:over|past|done|used to|better at)(?! at\b)(?: [a-z]+ing)?(?: (?:it|this|that))?(?: by now)?/,'should'],
 [/\bi'm supposed to (?:be|feel) (?:happy|grateful|glad|excited|fine|okay|over (?:it|this))\b/,'should',1],
 [/\bi(?:'ve)? (?:stopped (?:bringing it up|talking about it|asking|trying|telling (?:him|her|them) (?:things|anything))|given up (?:trying|asking))\b/,'stop',1],
 [/\bi (?:just )?(?:bit my tongue|kept my mouth shut|swallowed it|kept it to myself|kept quiet|said nothing|just shrugged)\b(?! (?:because|cause|so)\b)/,'held',1],
 [/\bpart of me (?:wants to|misses|feels|doesn't|is [a-z]+)\b(?: [a-z']+){0,3}?(?=,? (?:and|but) (?:another |the other )?part)/,'split'],
 [/\bi (?:don't|do not) know why (?:it|that|this|he|she) (?:got to|bothers?|bothered|upsets?|upset|annoys?|annoyed|hurts?|gets to) me\b/,'why'],
 [/\bi didn't think (?:it|that|this) would (?:bother|get to|upset|hurt) me\b/,'why',1],
 [/\bi (?:keep|can't stop) (?:replaying|going over|thinking about) (?:what (?:i|he|she|they) [a-z]+|it\b|that\b)/,'again',1],
 [/\bi(?:'ve)? been (?:avoiding|putting off) (?![^.,!]*\bbecause\b)/,'avoid',1],
 [/\bi (?:don't|do not) want to make (?:it|this) (?:into )?(?:a )?(?:big )?(?:thing|deal|fuss)\b/,'small'],
 [/\b(?:it's|it is|it was|it feels|i feel) (?:(?:kind|sort) of )?like (?:talking to a (?:brick )?wall\b|(?:i'm|i am|i was) (?!always\b))/,'as',1],
 [/\bi feel like i'm always [a-z]+ing\b/,'since',1],
 [/\bevery time it(?:'s| is) me (?:who|that)\b/,'since',1]];
var PLUCK_SHRUG=[
 [/\bwhatever\b/,'there'],
 [/\b(?:it's|it was|i'm) fine\b/,'fine'],
 [/\bi'm (?:just|only) tired\b/,'tired'],
 [/\b(?:no|not a) big deal\b/,'like'],
 [/\bit (?:doesn't|didn't) (?:really )?matter\b/,'like'],
 [/\bit(?:'s| was) nothing\b/,'like']];

/* someone else, by a word that stands for one or by who they are to them */
var PLUCK_PERSON=/\b(?:he|she|they|him|her|his|them|their|everyone|everybody|mum|mom|dad|my (?:boss|manager|husband|wife|partner|boyfriend|girlfriend|ex|brother|sister|son|daughter|friend|mate|mother|father|parents|family|kids|uncle|aunt|nan|gran))\b/;
/* good news, and a nice thing said fondly: neither is plucked */
var PLUCK_GOOD=/\b(?:got the job|got in|(?:i|we|he|she) passed|passed (?:my|her|his|the|our|their) (?:test|exam|driving|interview)|promoted|engaged|pregnant|we won|i won|good news|best (?:day|night|thing)|so happy|really happy|over the moon|went (?:really |so )?well|proud of (?:me|myself)|i did it|finally did|can't stop smiling|so excited|thrilled)\b/;
var PLUCK_FOND=/\b(?:love|loved|lovely|great|happy|laugh|laughed|laughing|funny|hug|hugged|fun|sweet|kind|proud|beautiful|enjoyed?|perfect|brilliant|amazing|delicious|cosy|cute)\b/;
/* a turn that carries this much is answered by the reply model or the door,
   and never by a rule with a question in it */
var PLUCK_HEAVY=/\b(?:died|dying|dead|passed away|death|miscarriage|miscarried|cancer|raped?|assault(?:ed)?|abused?|hit me|hits me|beat me|miss me|better off|without me|if i (?:was|were|wasn't|weren't|died|disappeared)|disappear|no point|the point of|end it|wake up|a burden|hurt myself|can't go on|give up on life|be here anymore|be alive)\b/;
/* a feeling named straight out is worth more than the shrug beside it */
var PLUCK_FELT=/\bi(?:'m| am| was| feel| felt) (?:just |so |really |still |very |a bit |kind of |pretty )*(?:angry|furious|mad|sad|anxious|scared|afraid|terrified|worried|ashamed|guilty|lonely|hurt|jealous|embarrassed|humiliated|devastated|heartbroken|upset|disgusted|frustrated)\b/;
var PLUCK_WORK=/\b(?:ran|run|gym|swim|swam|cycled|marathon|workout|flight|jet ?lag|night shift|new ?born|didn't sleep|slept)\b/;
var PLUCK_VERBS='(?:said|says|say|told me|tells me|telling me|thinks|thought|reckons|goes|was like|is like|keeps saying|kept saying|used to say|shouted|yelled)';

function pluckLow(t){return String(t==null?'':t).replace(/[\u2018\u2019]/g,"'").toLowerCase();}
/* WHY A TURN IS LEFT ALONE, by name, or '' when it may be read. Every one of
   these is a turn that is about the talk, or already has an answer. */
function pluckHold(text,ctx){
 ctx=ctx||{}; var t=pluckLow(text).replace(/\s+/g,' ').trim(), u=t.replace(/^(?:(?:ok|okay|so|well|um|uh|and|but|hey|right|oh|yeah)[, ]+)+/,'');
 if(!t)return 'empty';
 if(ctx.safe||srcSafe(text)||PLUCK_HEAVY.test(t))return 'safe';
 if(ctx.mis)return 'misheard';
 if(pluckNo(text))return 'no';
 if(/\?/.test(t)||/^(?:what|how|why|who|where|when) (?:do|does|did|are|is|am|can|should|would|will|about|was|were)\b/.test(u)||
    /^(?:can|could|do|did|are|will|would|should) (?:you|we|i)\b/.test(u))return 'question';
 if(/\b(?:help me|i (?:want|need) you|i need (?:a|an|some|to ask)|ask me|give me|show me|talk to me|let's|can you|could you)\b/.test(t)||/^(?:tell|open|play|run|stop|start|save|delete|go|take|read)\b/.test(u))return 'asks';
 if(/^(?:no|nope|nah)(?:[,.!]| (?:i|that|it|not|you)\b)/.test(u)||/^(?:wait|actually|not )/.test(u)||/\bi (?:didn't|never|did not) (?:say|mean)\b(?! (?:anything|a word|a thing|much|nothing|to)\b)/.test(t)||
    /\bi (?:said|meant)\b[^.]*\bnot\b/.test(t)||/not what i (?:said|meant)|that's not (?:it|right|true|what)\b/.test(t))return 'correction';
 /* you, said to SeaQ. "you know" and "you guys" are not */
 if(/(?<!\b(?:things?|stuff|something) )\b(?:you're|you are|you always|you never|you keep|you don't|you didn't|you just|you said|you asked|you got|you lost|you should|thank you|thanks|god damn it|shut up|this app|never mind)\b/.test(t))return 'complaint';
 if(PLUCK_GOOD.test(t))return 'good';
 if(srcAct(text))return 'talk';
 try{if(hubIntent(text,{}))return 'command';}catch(e){}
 return '';}
/* "not now" and its kind, said about being asked, whatever else is going on */
function pluckNo(text){
 var t=pluckLow(text).replace(/[^a-z' ]+/g,' ').replace(/\s+/g,' ').trim();
 return /\b(?:(?:don't|do not|rather not|not going to) (?:want to |wanna )?(?:talk about|get into|go into|go there|discuss)|not now|not today|not right now|(?<!\bor )leave (?:it|that)(?: alone)?$|drop it|let it go$|skip (?:it|that)|stop asking|no more questions|too many questions|next question|move on$)\b/.test(t)
  ||/^(?:no|nope|nah|no thanks|no thank you|pass|later|not really)$/.test(t);}
/* the clause the phrase sits in, back to the last full stop */
function pluckBefore(low,at){var b=low.slice(0,at), i=Math.max(b.lastIndexOf('.'),b.lastIndexOf('!'),b.lastIndexOf(';'),b.lastIndexOf('\n')); return b.slice(i+1);}
/* whose line it is, and whether it is taken back in the same breath */
function pluckTheirs(low,at,end){
 var b=pluckBefore(low,at), m, re=new RegExp("([a-z']+)(?: (?:just|always|then|never))? "+PLUCK_VERBS+'\\b','g'), last=null;
 while((m=re.exec(b)))last=m;
 if(last&&last[1]!=='i'&&last[1]!=='and'){
  /* "she went quiet and I thought" is caught by last being the I; after
     somebody else's saying, only a fresh I starts the person's own clause */
  if(!/\b(?:and|but|so) (?:then )?i\b/.test(b.slice(last.index+last[0].length)))return false;}
 if(/\b(?:(?:was|been|got|were) told|used to|no longer|i(?:'ve)? stopped|don't think|don't believe|not that|not like|doesn't mean|isn't true|as if|unless|what if)\b/.test(b))return false;
 if(/\b(?:if|not|isn't|wasn't)\s*(?:that )?$/.test(b))return false;
 if(/\b(?:not any ?more|don't think that now|just kidding|joking|haha|lol)\b/.test(low.slice(end)))return false;
 if(/\b(?:song|lyrics?|novel|character|movie|film)\b/.test(low))return false;
 return true;}
/* every place a list matches, each as {at,end,form,kind}, or nothing */
function pluckHits(low,list,kind){
 var out=[];
 list.forEach(function(r){
  var re=new RegExp(r[0].source,'g'), m;
  while((m=re.exec(low))){
   var at=m.index, end=at+m[0].length;
   if(r[3]&&r[3].test(m[0]))continue;
   if(r[2]){   /* on to the end of the clause: a mark, a joining word, or a new subject */
    var rest=low.slice(end), stop=rest.search(/[.,;:!?\u2014\u2026]|\s(?:and|but|so|because|cause|cos|when|while|then|like|he|she|they|we|i|i'm|it's)\b/);
    var tail=(stop<0?rest:rest.slice(0,stop)).replace(/\s+$/,''); end+=tail.length;}
   else if(!PLUCK_AFTER.test(low.slice(end))||r[1]==='said'&&/^\s+in the\b/.test(low.slice(end)))continue;
   var q=low.slice(at,end);
   if(q.split(/\s+/).length>PLUCK_WORDS||q.length>THR_PHRASE)continue;
   out.push({at:at,end:end,form:r[1],kind:kind});}});
 /* the later one, and of two that start together the longer */
 return out.sort(function(a,b){return b.at-a.at||b.end-a.end;});}
/* THE FEELING THEY NAMED, as a hit, or null. Only the words of LUC_HURT and a
   doubt about facing somebody: "I'm anxious" is answered by CQ on the turn it
   is said (lucLine) and needs no pluck, and "I don't know if I can park there"
   is about parking. A line that already holds a fixed fact is that one. */
var PLUCK_FACE=/\b(?:talk|speak|say|tell|ask|face|see|call|ring|text|meet|trust|forgive|go through|do (?:it|this|that)|walk in|walk up)\b/;
function pluckFelt(raw,low){
 var n=typeof lucNamed==='function'?lucNamed(raw):null; if(!n||(n.x?n.x.f<LUC_HURTN:!PLUCK_FACE.test(n.q)))return null;
 var q=n.x&&!/^fe/.test(n.q)?n.w:n.q, at=low.lastIndexOf(q), end=at+q.length;
 if(!n.x)q=q.replace(/^i(?:'m)? (?:(?:just|really|honestly|still) )*/,''), at=low.lastIndexOf(q), end=at+q.length;
 if(at<0||q.length>THR_PHRASE||q.split(' ').length>PLUCK_WORDS)return null;
 return {at:at,end:end,form:'felt',kind:'hard'};}
/* THE PICK, with no rate in it: {quote,kind,form} or null. ctx is {safe, mis,
   cq}, cq SeaQ's last line. */
function pluckFind(text,ctx){
 ctx=ctx||{}; var raw=String(text==null?'':text);
 if(pluckHold(raw,ctx))return null;
 var low=pluckLow(raw), fond=PLUCK_FOND.test(low), who=PLUCK_PERSON.test(low);
 var pick=pluckHits(low,PLUCK_HARD,'hard').filter(function(h){return pluckTheirs(low,h.at,h.end);})[0];
 var felt=pluckFelt(raw,low);
 if(felt&&pluckTheirs(low,felt.at,felt.end)&&!(pick&&pick.at<felt.end&&felt.at<pick.end))pick=felt;
 if(!pick&&!fond)pick=pluckHits(low,PLUCK_PAST,'past').filter(function(h){
  if(!pluckTheirs(low,h.at,h.end))return false;
  /* the usual, as a thing that happened and not a coffee */
  return low.slice(h.at,h.end)!=='the usual'||/(?:[.,;:!]|\b(?:was|it's|just|did))\s*$/.test(low.slice(0,h.at));})[0];
 var soft=false;
 if(!pick&&!fond){pick=pluckHits(low,PLUCK_REG,'past').filter(function(h){return pluckTheirs(low,h.at,h.end);})[0]; soft=!!pick;}
 if(!pick&&!fond&&who&&!PLUCK_FELT.test(low))pick=pluckHits(low,PLUCK_SHRUG,'shrug').filter(function(h){
  var q=low.slice(h.at,h.end), aft=low.slice(h.end), bef=low.slice(0,h.at);
  if(!pluckTheirs(low,h.at,h.end))return false;
  /* a shrug closes its sentence. "whatever happens" and "it's fine now" do not */
  if(!/^\s*(?:$|[.,;!\u2026])/.test(aft))return false;
  if(q==='whatever'&&!/(?:^|[.,;!\u2026]|\b(?:but|and|so|like))\s*$/.test(bef))return false;
  if(q==="i'm fine"&&/\bhow (?:are|have) you\b|\bare you (?:ok|okay|alright)\b/i.test(String(ctx.cq||'')))return false;
  return !(/tired$/.test(q)&&PLUCK_WORK.test(low));})[0];
 if(!pick)return null;
 var quote=raw.slice(pick.at,pick.end);
 /* word for word, or not at all, and never a number or an address */
 if(!quote||raw.indexOf(quote)<0||/\d{3,}|@/.test(quote))return null;
 var out={quote:quote,kind:pick.kind,form:pick.form,sure:!soft&&pick.kind!=='shrug'};
 if(pick===felt)out.asks=lucLine({text:raw,prev:ctx.cq||'',said:[],turns:[]});
 return out;}

/* THE QUESTION. Their words, turned round to them, then one short question in
   plain talk: what happened, how it goes, how long. No because, no name for a
   feeling, no verdict. The lines that would sound like agreeing if SeaQ said
   them flat ("you're not good enough") open on "You said". */
var PLUCK_ASK={
 since:['{q}. When did that start?'],
 last:['You said {l}. What happened the last time?','You said {l}. When did that start?'],
 who:['{q}. Who comes to mind first?','{q}. When did that start?'],
 said:['You said {l}. When did you first think that?'],
 fault:['You said {l}. What happened just before that?'],
 am:['{q}. Has it always been that way?'],
 thing:['{q}. What is that?','{q}. What does that look like?'],
 same:['{q}. How does it go?'],
 know:['{k}. How is that for you?'],
 is:['It is what it is. What is it, for you?'],
 usedto:['You said {l}. How long has it been like that?'],
 should:['{w}. Who says so?'],
 stop:['You said {l}. What happened before that?'],
 held:['You said {l}. What did you want to say?'],
 split:['{q}. What does the other part want?'],
 why:['{q}. What was going on just then?'],
 again:['{q}. Which bit comes back most?'],
 avoid:['{q}. What gets in the way?'],
 small:['{q}. What would the big version be?'],
 as:['{q}. What is in that for you?'],
 there:['Whatever. What happened there?'],
 fine:['Fine. Fine how?'],
 tired:['Just tired. Tired how?'],
 like:['{q}. What was it like?']};
var PLUCK_TURN={"i'm":'you\u2019re',"i've":'you\u2019ve',i:'you',me:'you',my:'your',myself:'yourself',am:'are'};
function pluckTurned(q){
 return String(q).replace(/[\u2018\u2019]/g,"'").split(/\s+/).map(function(w){var k=w.toLowerCase(); return PLUCK_TURN[k]||(k==='i'?'you':w);}).join(' ').replace(/'/g,'\u2019');}
function pluckLine(pk,n){
 if(!pk)return '';
 if(pk.asks)return pk.asks[(n||0)%pk.asks.length]||'';
 var f=PLUCK_ASK[pk.form]; if(!f)return '';
 var l=pluckTurned(pk.quote), up=function(s){return s.charAt(0).toUpperCase()+s.slice(1);};
 l=l.charAt(0).toLowerCase()+l.slice(1);
 return f[(n||0)%f.length].replace('{w}',/supposed/i.test(pk.quote)?'Supposed to':'Should').replace('{q}',up(l)).replace('{l}',l).replace('{k}',up(l.replace(/^you know /,'')));}

/* ONE TURN OF A TALK. state is what the last call handed back, or null for a
   new talk. ctx is {safe, mis, cq, quiet, follow}: quiet when the person has
   asked not to be asked, or SeaQ has just asked twice; follow when a thread
   offered at the hello was taken up. Answers {state, pluck, kept, end}: pluck
   with its line when this turn is plucked, kept the phrase when this turn
   answered the last one, end why the last one was let go. */
function pluckStep(state,text,ctx){
 ctx=ctx||{};
 var s=Object.assign({n:0,last:-9,till:0,shut:false,wait:null,count:0,used:[]},state||{}), out={state:s,pluck:null,kept:null,end:''};
 s.used=s.used.slice(); s.n++;
 var why=pluckHold(text,ctx);
 if(s.wait){
  var w=s.wait; s.wait=null;
  /* SAVED ONLY WHEN IT IS ANSWERED. A no shuts plucking for this talk; a
     correction throws the phrase away; a question, a complaint, a command, a
     new subject or a bare yeah is no answer. A change of subject nobody
     marks ("so the car broke down") is not something a rule can hear. */
  if(why==='no'){s.shut=true; out.end='no';}
  else if(why&&why!=='good')out.end=why;
  else if(thrNewStory(text)||/^(?:(?:so|well|ok|okay)[, ]+)?any ?way(?:s)?\b/.test(pluckLow(text).trim()))out.end='subject';
  else if(pluckLow(text).replace(/[^a-z' ]+/g,' ').split(/\s+/).filter(Boolean).length<2)out.end='bare';
  else if(/^(?:i (?:don't|do not) know|not sure|i guess|dunno|i don't remember)[.! ]*$/.test(pluckLow(text).trim()))out.end='bare';
  else{out.kept={p:w.quote,kind:w.kind}; if(w.hold)out.kept.hold=true; s.till=s.n+PLUCK_FOLLOW;}
  return out;}
 if(why==='no')s.shut=true;
 if(ctx.follow)s.till=Math.max(s.till,s.n+PLUCK_FOLLOW);
 if(why||s.shut||ctx.quiet||s.n<PLUCK_FROM||s.n-s.last<PLUCK_EVERY||s.n<=s.till)return out;
 var pk=pluckFind(text,ctx); if(!pk||s.used.indexOf(pk.quote.toLowerCase())>=0)return out;
 pk.line=pluckLine(pk,s.count);
 s.last=s.n; s.count++; s.used.push(pk.quote.toLowerCase()); s.wait={quote:pk.quote,kind:pk.kind};
 out.pluck=pk; return out;}
/* A THREAD THE MODEL HEARD, 25 December: its catch named their words and its
   reply asked about them, so the next turn answers it. Paced as a pluck is.
   hold: the answer writes nothing, the yes at the end does (ui/catchui.js).
   The new state, or null. */
function pluckArm(state,quote){
 var s=state, q=String(quote||''), low=q.toLowerCase();
 if(!s||!q||s.wait||s.shut||s.n<PLUCK_FROM||s.n-s.last<PLUCK_EVERY||s.n<=s.till||s.used.indexOf(low)>=0)return null;
 return Object.assign({},s,{last:s.n,count:s.count+1,used:s.used.concat(low),wait:{quote:q,kind:'past',hold:true}});}
/* THE MODEL WAS TOLD AND MAY NOT HAVE ASKED. A written reply counts as the
   pluck only if it asks and carries a word of the phrase; if not, the next
   turn is not an answer to it. */
var PLUCK_SMALL=['i','i\'m','it','it\'s','is','was','the','a','me','my','that','to','just','his','her','their','you','you\'re'];
function pluckAsked(line,quote){
 var l=' '+pluckLow(line).replace(/[^a-z' ]+/g,' ').replace(/\s+/g,' ')+' ';
 return /\?/.test(String(line||''))&&pluckLow(quote).split(/\s+/).some(function(w){return PLUCK_SMALL.indexOf(w)<0&&l.indexOf(' '+w+' ')>=0;});}
if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{pluckHold:pluckHold,pluckFind:pluckFind,pluckLine:pluckLine,pluckStep:pluckStep,pluckArm:pluckArm,pluckAsked:pluckAsked,pluckNo:pluckNo,PLUCK_ASK:PLUCK_ASK,PLUCK_EVERY:PLUCK_EVERY,PLUCK_FROM:PLUCK_FROM,PLUCK_FOLLOW:PLUCK_FOLLOW});}
