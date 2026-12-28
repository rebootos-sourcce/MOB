/* ============================================================
   WHAT A KEPT STORY IS CALLED, 24 December. The owner: "it needs to be
   sniffing for all the negative impressions... Without judgment. It's just
   capturing the stories so they can serve those stories up as a release."

   A story was named by the addresses its words reached, and an address is
   often named for a flaw, so "My wife's having an affair" was handed back as
   "deceit, lying and excuse", which reads as a charge against the person who
   told it. Measured over a labelled set, 90 of 115 catches came back that
   way. So a story is called by the person's own words, the phrase it opened
   with, and beside it the feeling word they said. The addresses stay as what
   the release works on inside. They stop being the title.

   NOTHING HERE IS WRITTEN FOR THEM. storyOpen answers a run of characters
   that is in the text exactly as typed, cut and never reworded, and an empty
   string when there is nothing fit to say: a safety entry, a number, an at
   sign. The caller then names the story by its day.
   No browser. hostfree.py holds it.
   ============================================================ */
var STN_MAX=48;
/* the small words a mouth starts on, which are not the story. The second list
   goes only with its comma: "No one cares" without its first word says the
   opposite */
var STN_LEAD=/^(?:(?:so|um|uh|er|ok|okay|hey|hi|hello|yeah|and|but|anyway|cq|seaq)(?=[\s,]|$)[\s,]*|(?:well|yes|no|like|listen|look|right|you know|i mean)\s*,\s*)/i;
/* a cut never ends on a word that is waiting for the next one */
var STN_TAIL=/[\s,;:-]+(?:and|or|but|so|because|that|which|who|when|while|if|in|on|at|of|to|the|a|an|my|his|her|their|our|your|with|for|from|by|as|was|is|are|were|i|he|she|they|we|it|not|just|very|really|like|even|how|until|before|than|about|won't|don't|i'd|i've|i'm)$/i;
function stnCut(s){
 if(s.length<=STN_MAX)return s;
 /* one character past the cap, so a phrase that ends exactly on it is kept whole */
 var c=s.slice(0,STN_MAX+1), at=-1, m, rx=/,\s|;\s|\s(?=(?:and|because|but|so|when|while|which)\s)/gi;
 while((m=rx.exec(c)))if(m.index>=16)at=m.index;
 if(at<0)at=c.lastIndexOf(' ');
 c=c.slice(0,at>0?at:STN_MAX);
 for(var i=0;i<6&&STN_TAIL.test(c);i++)c=c.replace(STN_TAIL,'');
 return c.replace(/[\s,;:-]+$/,'');}
/* the sentences a story could be called by, in the order they were said */
function stnSentences(text){
 return String(text==null?'':text).split(/[.!?\u2026\r\n\u2028\u2029]+/).map(function(s){
  s=s.replace(/["\u201c\u201d<>]/g,'').replace(/\s+/g,' ').trim();
  for(var i=0,was='';i<4&&s!==was;i++){was=s; s=s.replace(STN_LEAD,'');}
  return s;}).filter(function(s){return /[a-z]/i.test(s)&&!/\d{3,}|@/.test(s);});}
/* THE PHRASE IT OPENED WITH. "I had a long day" said before the story is not
   the story, so the first sentence with a person, a deed or any weight in it
   is taken first, then the first of three words or more. */
function storyOpen(text){
 if(srcSafe(String(text==null?'':text)))return '';
 var L=stnSentences(text);
 var one=L.filter(function(s){return srcSpot(s)||parseStory(s).hits.length;})[0]
  ||L.filter(function(s){return s.split(' ').length>=3;})[0]||L[0]||'';
 return stnCut(one);}
/* THE STORY, HANDED BACK, 25 December: his own sentences, whole and in the
   order he said them. Three at most, the opening and the two with the most in
   them, so it is heard and not recited. A question he asked is not his story. */
var STN_BACK=3, STN_BACK_WORDS=45;
function storyBack(text){
 var t=String(text==null?'':text); if(srcSafe(t))return '';
 var L=(t.match(/[^.!?\r\n]+[.!?]*/g)||[]).map(function(s){return s.replace(/["\u201c\u201d<>]/g,'').replace(/\s+/g,' ').trim();})
  .filter(function(s){return /[a-z]/i.test(s)&&!/\?$/.test(s);});
 var top=L.map(function(s,i){return {i:i,n:parseStory(s).hits.length*2+(srcSpot(s)?1:0)};}).slice(1)
  .sort(function(a,b){return b.n-a.n||a.i-b.i;}).slice(0,STN_BACK-1).map(function(x){return x.i;});
 var w=0, out=L.filter(function(s,i){return i===0||top.indexOf(i)>=0;}).filter(function(s,i){w+=s.split(' ').length; return i===0||w<=STN_BACK_WORDS;});
 if(!out.length)return '';
 var a=out[0].split(' '); if(a.length>STN_BACK_WORDS)out[0]=a.slice(0,STN_BACK_WORDS).join(' ');
 return out.map(function(s){return /[.!]$/.test(s)?s:s+'.';}).join(' ');}
/* THE FEELING THEY SAID, in their word. A word counts only when it names a
   feeling itself (it states one, or the adjective table does), never the
   feeling guessed for a place the words reached, and a word said with a no is
   already out of hits. A correction they typed is what they agreed to, so it
   goes first. */
function storyFelt(text,verdicts){
 var t=String(text==null?'':text); if(srcSafe(t))return '';
 var fix=(verdicts||[]).filter(function(v){return v&&v.v==='fix'&&typeof v.fix==='string'&&v.fix.trim()&&v.fix.length<=24&&!srcSafe(v.fix);})[0];
 if(fix)return fix.fix.trim().toLowerCase().replace(/["\u201c\u201d<>.!?]/g,'');
 var open=' '+normMap(storyOpen(t)).s.trim()+' ', h=parseStory(t).hits.filter(function(x){return (x.fet||x.charge)&&typeof x.t==='string'&&x.t.trim();});
 /* a feeling already inside the phrase is not said twice */
 if(h.some(function(x){return open.indexOf(' '+x.t.trim()+' ')>=0;}))return '';
 return h.length?h[0].t.trim():'';}
/* the feeling of an address as a noun, for a release nobody named a story for */
function storyFeelNoun(cf){return cf==='Sad'?'sadness':String(cf||'').toLowerCase();}
/* THE SHORT NAME, "the boss thing" (engine/threads.js). It stands in for the
   person's own words wherever a line goes to the model, because a sentence
   from an earlier entry leaves the device only on the grant for it. */
function storyThing(text){
 var t=String(text==null?'':text);
 return srcSafe(t)?'':thrClean(thrFromSpot(srcSpot(t)));}
/* A STORY HAS BEEN RELEASED when a receipt names it. Read off the ledger every
   time and stored nowhere. A run that was ended early leaves the story in,
   because part of it was not reached. */
function storyReleased(entry,receipts){
 return !!entry&&(receipts||[]).some(function(r){return r&&!r.undone&&!r.halted&&r.entry===entry.t;});}
if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{STN_MAX:STN_MAX,storyOpen:storyOpen,storyBack:storyBack,storyFelt:storyFelt,storyFeelNoun:storyFeelNoun,storyThing:storyThing,storyReleased:storyReleased});}
