/* ============================================================
   THE SAME PERSON, ACROSS ENTRIES, 14 December. The owner asked for Source
   AI to notice when one person in someone's life ("my brother") comes up
   with real feeling across several entries, not only inside the one being
   written. Nothing read that before this: srcHistoryLine (ui/storyui.js)
   could say a confirmed seat or a checking act was in an earlier entry, and
   sniffWho could tell a feeling was about the brother, but no reader held a
   person from one entry to the next.

   NOTHING STORED, the rule originWhole (engine/sniff.js) follows. Every
   call reads each entry's own text again through parseStory and wordsOf,
   the readers the draft already runs, and keeps nothing. That is also why
   the quiet period below is recomputed rather than logged: the asked log
   looked like the place for it and is not. srcAsked keeps only SRC_KINDS
   and a seat that is a K2BAND key, and validateProfile refuses any other
   kind or seat by name (engine/schema.js, the asked block), so a row
   {k:'thread', seat:'brother'} would be dropped at commit and, written any
   other way, would make the person's own record refuse to import.

   WHAT COUNTS AS A MENTION, all in one sentence (wordsOf's c, the unit
   clauseFloor cuts on):
     my or our, then a LEXKIN word or a SRC_DIM_CUE.contact word, through
       whoPerson, so a pronoun is never a subject, and the two word kin
       ("best friend") is read before its last word alone
     no SRC_NEG word straight before the my, srcNegated with its floor, so
       "it was not my brother, I was angry at work" names nobody
     a feeling the writer owns: parseStory's hits, which already hold out a
       word said with a no (denied) and a word about someone else (others,
       h.who), so "my brother was furious" is the brother's and not counted

   WHAT IS LEFT OUT ON PURPOSE.
     An entry srcSafe stops, the rule srcPrior and srcBehaveSeen follow.
     GRIEF, A SCOPE CUT AND NOT AN OVERSIGHT. Any LEXKIN_FRAMES frame for the
       subject ("my dad passed", "lost my mum", "miss my dad") takes that
       subject out of that entry altogether. A person who died coming up
       again is a different and heavier thing than a living one, and saying
       "your dad came up in other entries" to someone grieving him is not a
       line this first increment should risk. Open for the owner's call.
     "ex" and any other role neither LEXKIN nor SRC_DIM_CUE.contact names.
       Those two lists are the product's people; a third list here would be
       a second answer to "who is a person" that drifts from the first.

   WHEN IT FIRES, all of:
     the current text has the subject with feeling
     at least SRC_THREAD_MIN other entries have it, on at least
       SRC_THREAD_MIN different calendar days, the writer's own local day
     every one of those within SRC_THREAD_WINDOW of now
     no entry in the SRC_THREAD_QUIET before now would itself have fired
       for the same subject, which is the quiet period read off the record
       rather than written to it. "Would have fired" is the honest reading
       of what a recompute can know: an entry written with past entries
       switched off counts as fired too, which can only make this quieter.
   One subject per call, the one the current text says with the most
   feeling words; a tie goes to the one written first.

   Returns null, or {key, word, n, days}: key the folded subject (mum, mom
   and mother are one person, 'mother'), word the person's own word for it
   in the current text, lower case, n the entries that carried it and days
   how many calendar days they fall on. The key is the detector's and is
   never said; a caller says word. */
var SRC_THREAD_MIN=2, SRC_THREAD_DAY=864e5;
var SRC_THREAD_WINDOW=30*SRC_THREAD_DAY, SRC_THREAD_QUIET=14*SRC_THREAD_DAY;
/* how far back the quiet period's own recompute looks. Whether an entry
   fired depends on whether one before it did, which is a chain with no
   floor of its own; past this an entry is taken as not having fired, so a
   call parses at most this many days of entries and not the whole record. */
var SRC_THREAD_LOOK=90*SRC_THREAD_DAY;
/* one person, several spellings. Only the words LEXKIN carries twice. */
var SRC_THREAD_FOLD={mum:'mother', mom:'mother', grandma:'grandmother', nan:'grandmother',
 gran:'grandmother', grandpa:'grandfather', dad:'father', fiancee:'fiance'};
function srcThreadKey(w){return SRC_THREAD_FOLD.hasOwnProperty(w)?SRC_THREAD_FOLD[w]:w;}
/* every subject the text says with feeling: {key:{word, n, at}}, n the
   feeling words in the sentences that name it, at the first place it is
   named, which breaks a tie */
function srcThreadIn(text){
 var t=String(text||''), out={};
 if(!t.trim()||srcSafe(t))return out;
 var nm=normMap(t), ws=wordsOf(t,nm), byAt={}, feel={}, grief={};
 ws.forEach(function(w,i){byAt[w.at]=i;});
 LEXKIN.forEach(function(kw){Object.keys(LEXKIN_FRAMES).forEach(function(h){
  LEXKIN_FRAMES[h].forEach(function(f){
   if(nm.s.indexOf(' '+f.replace('K',kw)+' ')>=0)grief[srcThreadKey(kw)]=1;});});});
 /* parseStory lists a word once for its seat and once for its charge, so a
    feeling is counted by where it sits, once */
 (parseStory(t).hits||[]).forEach(function(h){
  var i=byAt[h.at]; if(i===undefined)return;
  var c=ws[i].c; (feel[c]=feel[c]||{})[h.at]=1;});
 for(var i=0;i<ws.length-1;i++){
  if(ws[i].w!=='my'&&ws[i].w!=='our')continue;
  var c=ws[i].c, a=ws[i+1], b=ws[i+2], word=null;
  if(a.c!==c)continue;
  if(b&&b.c===c&&LEXKIN.indexOf(a.w+' '+b.w)>=0)word=a.w+' '+b.w;
  else if(whoPerson(a.w))word=a.w;
  if(!word)continue;
  var key=srcThreadKey(word), n=Object.keys(feel[c]||{}).length;
  if(!n||grief[key]||srcNegated(nm.s,ws[i].at,clauseFloor(t,nm,ws[i].at)))continue;
  var o=out[key]||(out[key]={word:word, n:0, at:ws[i].at, cs:{}});
  if(!o.cs[c]){o.cs[c]=1; o.n+=n;}}
 Object.keys(out).forEach(function(k){delete out[k].cs;});
 return out;}
function srcThreadDayOf(ms){var d=new Date(ms); return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();}
/* whether `key` has enough behind it at `at`: SRC_THREAD_MIN rows of
   `rows` (each {ms, seen}) before at and within the window, on as many
   days. Returns {n, days} or null. */
function srcThreadEnough(rows,key,at){
 var n=0, days={};
 rows.forEach(function(r){
  if(r.ms>=at||at-r.ms>SRC_THREAD_WINDOW||!r.seen[key])return;
  n++; days[srcThreadDayOf(r.ms)]=1;});
 var d=Object.keys(days).length;
 return n>=SRC_THREAD_MIN&&d>=SRC_THREAD_MIN?{n:n, days:d}:null;}
function srcThreadSeen(entries,curText,now){
 now=+now;
 var cur=srcThreadIn(curText), keys=Object.keys(cur);
 if(!keys.length||!isFinite(now))return null;
 var same=String(curText||'').trim(), rows=[];
 (entries||[]).forEach(function(e){
  if(!e||typeof e.text!=='string'||!e.text.trim()||e.text.trim()===same)return;
  var ms=Date.parse(e.t);
  if(!isFinite(ms)||ms>now||now-ms>SRC_THREAD_LOOK)return;
  rows.push({ms:ms, seen:srcThreadIn(e.text)});});
 rows.sort(function(a,b){return a.ms-b.ms;});
 /* which entries would have fired, oldest first, so each one's own quiet
    period reads the ones before it */
 var fired=rows.map(function(){return {};});
 rows.forEach(function(r,i){
  Object.keys(r.seen).forEach(function(k){
   var quiet=rows.some(function(q,j){return j<i&&fired[j][k]&&r.ms-q.ms<SRC_THREAD_QUIET;});
   if(!quiet&&srcThreadEnough(rows.slice(0,i),k,r.ms))fired[i][k]=1;});});
 var best=null;
 keys.forEach(function(k){
  if(rows.some(function(q,j){return fired[j][k]&&now-q.ms<SRC_THREAD_QUIET;}))return;
  var got=srcThreadEnough(rows,k,now+1); if(!got)return;
  var c=cur[k];
  if(!best||c.n>best.c.n||(c.n===best.c.n&&c.at<best.c.at))best={k:k, c:c, got:got};});
 return best?{key:best.k, word:best.c.word, n:best.got.n, days:best.got.days}:null;}
