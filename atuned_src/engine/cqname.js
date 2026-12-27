/* ============================================================
   WHAT SHOULD I CALL YOU. The owner, 22 December: "The AI should know my
   fucking name ... just say your name because it is a friendly"
   (DECISIONS.md). CQ was given the first name that day and nothing in the
   app asked anybody for one. This reads the answer. ui/cqname.js asks.

   IT KEEPS A NAME ONLY WHEN IT IS PLAINLY ONE. "I'm Lance" and "I'm tired"
   are the same shape, so a list of the words people answer with is refused
   outright, and whatever is left that does not look like a name (no capital,
   an ending like -ed or -ing, a word that is also a name, like Hope) is
   said back and asked about, never kept on its own. A wrong refusal costs
   one question. A wrong name is said to them every day.

   cqNameRead(words, asked) answers {name, sure}, {no:true} or null. asked
   is true while the question is waiting; without it only "call me X" and
   "my name is X" are read.
   ============================================================ */
var CQNAME_STOP=(
 'a about actually afraid again all alone already alright also am amazing an and angry annoyed anxious any anyone anything are around as ashamed asking at awake awful away '
+'back bad be because bed been before being best better big bit blah blank bored boring both broken burnt busy but bye '
+'call calm can cannot cant chill clear cold come confused cool could crap crazy cross cry '
+'dad dead dear depends did do doing done dont down drained dunno '
+'each early easy eight either else empty enough even ever everyone everything exam exhausted '
+'fab fair family far fat fear feel feeling fine first five flat four free friend frustrated fuck fucked fucking full fun funny furious '
+'getting glad go going gone good goodbye got grand great grief gross grumpy guess guilty '
+'had happy has hate have he headache hell hello help her here hers hey hi him his home honestly hot how hungry hurt hurting '
+'i if ill im in is it its ive '
+'job joking just '
+'keen kidding kind knackered know '
+'last later leave left less let life like little lol lonely long look lost lot love low lucky '
+'mad man mate maybe me mean meh mess mine mm mmm mom money more morning most much mum my myself '
+'nah name neither nervous never new next nice night nine no nobody none nope normal not nothing now numb '
+'odd of off ok okay old on one only open or other ouch our out over overwhelmed own '
+'pain panic pardon pass peaceful people perfect please pretty proud '
+'question quick quiet quit '
+'rather ready real really relaxed rest right rough rubbish '
+'sad safe said same say scared school see seven shattered she shit shut sick silly single six skip sleep sleepy slow so some someone something sometimes soon sore sorry start still stop story strange stressed struggling stuck stupid sure '
+'tea ten tense terrible than thank thanks that the their them then there these they thing think this those three through tired to today together told tomorrow tonight too two '
+'ugh uncertain under unsure up upset us useless '
+'very '
+'wait want was we weird well were what whatever when where which who why will with without wonderful work worried worse worst would wow wrong '
+'hmm hm um uh yay yeah year yep yes yesterday yet you your yours '
+'boss wife husband partner kid kids baby son daughter brother sister doctor nurse teacher student sir madam miss mister nobody stranger human person '
+'male female woman guy girl boy later anytime whenever maybe idiot loser crazy maniac captain king queen god '
+'taxi cab car phone email text call avatar release ritual journal dashboard body field compass mind heart').split(' ');
/* also a name, so never kept without asking unless they said "call me" */
var CQNAME_WORDS=('hope will may june april grace joy faith mark bill art rich sunny summer autumn rose lily ivy sage sky river rain hunter chase drew frank earnest ernest patience harmony melody angel star major justice honey candy precious').split(' ');
var CQNAME_SUFFIX=/(?:ed|ing|ness|ly|tion|ful|less|ous|ive|able|ible|ment|ish|est)$/;
var CQNAME_NO=/^(?:no+|nah|nope|skip(?: it| that| this)?|pass|no thanks?|no thank you|not now|not today|not really|i(?: would|'d|d)? rather not(?: say)?|rather not(?: say)?|i(?: do not| don't| dont) want to(?: say)?|(?:it )?(?:does not|doesn't|doesnt) matter|none of your business|never ?mind|nothing)$/i;
var CQNAME_EXPLICIT=/^(?:(?:please|just|you (?:can|may)(?: just)?|can you|could you|i(?: would|'d|d) like (?:it if )?you(?: to)?) )?(?:call me|my name(?:'s| is)|the name(?:'s| is)) (.+)$/i;
var CQNAME_ASKED=/^(?:(i'?m|i am|it'?s|it is|this is)(?: just| called)? |(?:name'?s|they call me|everyone calls me|people call me|i go by|go by|just(?: say)?|you can(?: just)? say) )(.+)$/i;
function cqNameCap(w){return w.charAt(0).toUpperCase()+w.slice(1);}
function cqNameRead(words,asked){
 var t=String(words==null?'':words).replace(/[\u2018\u2019]/g,"'").replace(/\s+/g,' ').trim()
  .replace(/[.!?,;:]+$/,'').replace(/^(?:(?:um+|uh+|er+|oh|hey|hi|hiya|hello|well|so|sure|yeah|yes)\b[,.!]? )+/i,'')
  .replace(/^(?:hey|hi|hello)[,.!]? /i,'').trim();
 if(!t||t.length>60)return null;
 /* a question is not a name, 27 December: "Beers?" was kept as one */
 if(/\?\s*["']?$/.test(String(words).trim())&&!/^(?:call me|my name)/i.test(t))return null;
 if(asked&&CQNAME_NO.test(t.replace(/,/g,'')))return {no:true};
 var x=CQNAME_EXPLICIT.exec(t), explicit=!!x, frame='';
 if(!x&&!asked)return null;
 var rest=x?x[1]:t;
 if(!x){var a=CQNAME_ASKED.exec(t); if(a){frame=a[1]?'im':'told'; rest=a[2];}}
 rest=rest.replace(/,? (?:please|thanks|thank you|from now on|instead|is (?:fine|good|great)|will do|then|i guess|i think)$/i,'').trim();
 var w=rest.split(' ');
 if(w.length>2)return null;
 for(var i=0;i<w.length;i++){
  if(!/^[A-Za-z\u00C0-\u024F][A-Za-z\u00C0-\u024F'\-]{0,19}$/.test(w[i])||w[i].length<2)return null;
  var lw=w[i].toLowerCase();
  /* Will and May are words and names: capitalised, they are asked about */
  if(CQNAME_STOP.indexOf(lw.replace(/'/g,''))>=0&&!(CQNAME_WORDS.indexOf(lw)>=0&&w[i].charAt(0)!==lw.charAt(0)))return null;}
 /* how they are is not what they are called, 26 December: "Hesitant." and "Small." were kept as names */
 if(!explicit&&CQNAME_WORDS.indexOf(w[0].toLowerCase())<0&&((typeof lucNamed==='function'&&lucNamed(rest))||(typeof parseStory==='function'&&parseStory(rest).hits.length)))return null;
 var cap=w.every(function(s){return s.charAt(0)!==s.charAt(0).toLowerCase();}), low=w[0].toLowerCase();
 var suffix=CQNAME_SUFFIX.test(low);
 if(w.length>1&&!cap)return null;
 /* "i'm knackered" is a state and is not even asked about */
 if(frame==='im'&&suffix&&!cap)return null;
 var sure=explicit?(cap||!suffix):(cap&&!suffix&&CQNAME_WORDS.indexOf(low)<0&&w.length<3);
 return {name:cqNameCap(w[0]),sure:sure};}
if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{cqNameRead:cqNameRead});}
