/* ============================================================
   THE STORY IS READ AGAIN WHEN THE LEXICON MOVES, QUIETLY. Ruled 18
   December, his words recorded in DECISIONS.md under "The sniffer re-reads
   old stories as it improves, quietly": as the sniffer improves, an old
   story is read again off the words already kept, and whatever the new read
   finds replaces the old one in place, with nothing shown to the person.

   WHAT IS CACHED ON AN ENTRY, AND WHAT IS NOT. Every writer of a story entry
   (stCommit in ui/storyui.js, the avatar door in ui/avatarui.js, the built
   history in engine/exdepth.js) stores two things the sniffer derived at the
   time, imprints, a count, and bands, the weight at each seat, and stamps
   the entry with lex, the lexicon that read it (LEX_VERSION, engine/sniff.js).
   Everything else that reads a story reads the words fresh through
   parseStoryEntry: the trace graph, the wheel, originWhole, the daily
   grounding, Source AI's address reads. So the only readings that go stale
   are those two fields, and this is the one door that refreshes them.

   WHAT THIS DOES NOT TOUCH, on purpose, and it is the line between a cache
   and a history:
     the field. The charge a story wrote was written once, at commit, by
       applyStory, and releases have moved it since. Re-reading the words
       does not write charge again, so CQ, DQ and every snapshot row in
       history are exactly what they were before and after. Whether newly
       found charge should ever reach the field is the owner's call and is
       not made here.
     the person's own words and answers: text, verdicts, placed, ob, asked,
       behave. They are inputs to the read (parseStoryEntry honours
       verdicts and placed), never outputs of it.
     the sealed days (summaries.days, engine/daily.js), which carry their
       own lex and are written once and never again.
     an entry the safety check holds (srcSafe), which the trace graph
       already refuses to read, and an entry with no text to read.

   THE STAMP STAYS HONEST. A re-read entry carries lex at today's version,
   because today's lexicon produced the numbers it now holds, and reread, the
   record that it moved: at, when it was last read again; n, how many times;
   and was, the reading as it was first committed (lex, imprints, bands),
   written the first time and kept on every later one. was is history, the
   reading under a lexicon that no longer exists and cannot be derived
   again, not a second copy of anything current. A trend read that crosses
   reread.at, or compares an entry with a sealed day, can therefore say
   which lexicon produced each number instead of averaging two measurements
   as one, which is the defect the 17 December audit found in the trend
   code.

   PURE OVER THE RECORD. The input is never mutated: the answer carries a new
   record whose story and entries list are new, an entry that moved is a new
   object, and an entry that did not is the same object. The parse is made
   under the record's own soul (traceWithSoul, engine/trace.js), so whichever
   profile S holds cannot change which addresses a fallback lands on, and S
   is put back as it was. A parse that throws leaves that entry exactly as it
   was and is named in unread. The host decides when this runs and commits
   the answer through its own save, which reports through status().
   ============================================================ */
function lexBehind(e){ return !!e&&typeof e==='object'&&e.lex!==LEX_VERSION; }
/* WHICH ENTRIES A SWEEP WOULD READ, AND WHY THE REST ARE LEFT. The cheap
   check a host runs on every open: no parse, a stamp compare and the safety
   check per entry. due is what the sweep would read, newest first; held and
   unread are behind and will stay behind, because stamping them would claim
   today's lexicon read words it never read, the lie vEntry refuses. So a
   host asks due, never lexBehind, to know whether there is work, and goes
   quiet once due is empty. */
function lexDue(p){
 var out={due:[], held:[], unread:[], current:0};
 var ents=(p&&p.story&&Array.isArray(p.story.entries))?p.story.entries:[];
 ents.forEach(function(e,i){
  if(!lexBehind(e)){ if(e&&typeof e==='object')out.current++; return; }
  if(typeof e.text!=='string'||!e.text.trim()){out.unread.push({i:i, why:'no_text'}); return;}
  if(srcSafe(e.text)){out.held.push(i); return;}
  out.due.push(i);});
 /* newest first, the team's pick: the day's composition (engine/daily.js)
    and Source AI's seat history read the recent entries first */
 out.due.reverse();
 return out;}
/* max, optional, how many entries this call reads at most. One entry costs a
   few milliseconds on a phone and a year of them is seconds (tools/
   sweepcost.js), so a host that spreads the work hands a small max and calls
   again while left is above nought. Missing reads every due entry. */
function lexSweep(p,now,max){
 var out={ok:false, profile:p, changed:[], same:[], held:[], unread:[], current:0, left:0, lex:LEX_VERSION};
 if(!p||typeof p!=='object'||Array.isArray(p)){out.why='no_record'; return out;}
 if(typeof showOnly==='function'&&showOnly(p)){out.why='show_only'; return out;}
 if(max!==undefined&&!(max===Math.floor(max)&&max>=1)){out.why='max is not a count from 1: '+max; return out;}
 var at=(typeof now==='string'&&!isNaN(new Date(now).getTime()))?now:new Date().toISOString();
 var ents=(p.story&&Array.isArray(p.story.entries))?p.story.entries:[];
 var d=lexDue(p), todo=max===undefined?d.due:d.due.slice(0,max);
 out.held=d.held; out.unread=d.unread; out.current=d.current; out.left=d.due.length-todo.length;
 out.ok=true;
 if(!todo.length)return out;
 var reads=traceWithSoul(p,function(){
  return todo.map(function(i){
   try{ var r=parseStoryEntry(ents[i]); return {imprints:r.imprints.length, bands:Object.assign({},r.bands)}; }
   catch(err){ return {err:(err&&err.message)||'error'}; }});});
 var next=ents.slice();
 todo.forEach(function(i,j){
  var e=ents[i], r=reads[j];
  if(r.err){out.unread.push({i:i, why:'parse: '+r.err}); return;}
  var was=(e.reread&&e.reread.was)?e.reread.was
   :{lex:(typeof e.lex==='string')?e.lex:null, imprints:(typeof e.imprints==='number')?e.imprints:0,
     bands:Object.assign({},e.bands||{})};
  var moved=r.imprints!==e.imprints||lexBandsKey(r.bands)!==lexBandsKey(e.bands||{});
  var x=Object.assign({},e,{imprints:r.imprints, bands:r.bands, lex:LEX_VERSION,
   reread:{at:at, n:((e.reread&&e.reread.n)||0)+1, was:was}});
  next[i]=x;
  (moved?out.changed:out.same).push(i);});
 /* a parse that threw stays due, so left counts it again */
 out.left+=todo.length-out.changed.length-out.same.length;
 out.changed.sort(function(a,b){return a-b;}); out.same.sort(function(a,b){return a-b;});
 if(!out.changed.length&&!out.same.length)return out;
 out.profile=Object.assign({},p,{story:Object.assign({},p.story,{entries:next})});
 return out;}
/* bands compared by value, keys sorted, a zero weight the same as a missing one */
function lexBandsKey(b){
 return Object.keys(b||{}).filter(function(k){return +b[k]>0;}).sort()
  .map(function(k){return k+':'+b[k];}).join(',');}

if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{lexSweep:lexSweep, lexDue:lexDue, lexBehind:lexBehind, lexBandsKey:lexBandsKey});}
