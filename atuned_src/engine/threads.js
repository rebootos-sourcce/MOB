/* ============================================================
   THE THREADS LEDGER, 22 December. The owner, on CQ remembering where a
   person left off: "picking up the thread is good." The hub spec (docs/
   cq-hub/FINAL-CQ-HUB-SPEC.md section 2, Memory) and the curiosity
   addendum (section 4, Threads) are the source.

   A thread is ONE SHORT PLAIN PHRASE the person said, or CQ named and the
   person said yes to ("the boss thing"), with when it was opened, the angle
   last used on it, and whether it was left open. It lives in the browser
   store under source.profiles.threads, one object keyed by profile id, and
   not on the record: the record's shape does not move, no schema bump, and a
   record exported or sent to a practitioner carries none of it. It leaves
   the device in exactly one way, as one line of the person brief ("Open
   thread: the boss thing", engine/srcmodel.js), which is rebuilt every turn
   and name-stripped like every other part of it.

   WHY A PHRASE AND NOT A QUOTE. The ledger is the person's memory of where
   they were, not a copy of what they said. A sentence from a story can
   carry a name, a place, a number, and a thing they only told a machine
   because it was theirs; a phrase of three or four plain words cannot. So a
   row refuses a digit run, an at sign and anything past 48 characters, and
   the page strips a name from the phrase before it is ever offered here.

   THE RULES THE OWNER WOULD NOT WANT BROKEN, each one held by tests/threads.js:
     twelve rows at most, three kept from any one turn, newest first, one row
     per phrase whatever its case; a row that is finished or dropped is gone
     after thirty days and an unfinished one stays (27 December); one offer a
     day, and an offer that was only asked about is not spent until it is
     said (thrOffered); a no rests THAT ONE THREAD for seven days and "drop it"
     drops that one until the person raises it (24 December, it used to quiet
     every thread); two stories about one person are two rows; never a thread
     about a loss unless the person raised it; and never in the first twenty
     seconds of a mic open if the person has started talking, because the
     person who opens their mouth first has something to say and a question
     about last week talks over it. The offer is one question. It replaces
     the conversation's first line and never adds a second opener, which
     tests/srcconvo.js section 5 still holds.
   THREADS GO DOWN TO THE ROOT, 27 December, his words: "to get to the base,
   get to the root". A row may also hold pieces, each pulled from another, and
   the ledger holds the links a person agreed or refused between two rows.
   Same store, no second one; a row with no pieces is exactly the old row.

   A WORKED EXAMPLE NEVER WRITES. The caller says whether the record is the
   person's own (o.own), as thrRecord, thrDecline and thrOffered all take it:
   a demonstration is read and never marked, the same ruling as avOwn.

   The store is the bound one (bindStore), so this file names no browser, and
   every write is read back before it claims success, the way devSet does: a
   store that swallows a write is a refusal here, never a quiet "saved".
   No browser. hostfree.py holds it.
   ============================================================ */
var THR_KEY=PKEY+'.threads';
var THR_MAX=12, THR_TURN=3, THR_DAYS=30, THR_NO_DAYS=7, THR_MIC_MS=20000, THR_PHRASE=48;
/* an offer is not made again until the person's own next day AND this long
   after the last one, so five to midnight and five past are one evening */
var THR_GAP_MS=6*36e5;
/* the whole ledger: {by:{pid:{rows:[{p,t,a,open,loss,id,n,d,k,w,s}], offered:'yyyy-mm-dd'|'', at:ms,
   back, backNo}}}. back is the last release a later day asked about, backNo
   when they said no to that (thrBack).
   offered is the PERSON'S OWN date the last offer was said, at the moment it
   was said. n is when they said not now to that row, d when they said drop
   it; both are dates and not states, because whether a row is quiet is worked
   out (thrQuiet): a row said again after its n or d is a row they raised.
   k is how it was said and w the role it was about, each one word off a closed
   list, and s the time stamp of the journal entry it was told in, which is that
   entry's identity. A release names the same stamp on its receipt, so whether a
   thread has been released is read off the receipts and never kept here.
   took is [{p,d}]: a thing they said they would do, with its day, and only after
   their yes to being asked how it went (thrTook).
   Anything that is not that shape reads as empty rather than trusted. A list
   from before 24 December has no `at` and one `no` for the whole profile, and
   thrState reads both: nothing is rewritten until the next write. */
function thrReadAll(){
 var t='';
 try{
  t=STORE.get(THR_KEY); var o=t?JSON.parse(t):null;
  if(o&&typeof o==='object'&&!Array.isArray(o)&&o.by&&typeof o.by==='object'&&!Array.isArray(o.by))return o;
 }catch(e){}
 /* bad is something stored that is not a ledger. It read as empty, and the next
    write then put an empty ledger over it: one stray character and every thread
    on the device was gone without a word. It reads as empty and refuses. */
 return t?{by:{},bad:true}:{by:{}};}
function thrWriteAll(all){
 if(!STORE_BOUND)return {ok:false,err:'NoStore'};
 if(all.bad)return {ok:false,err:'Broken'};
 var txt=JSON.stringify(all);
 try{
  STORE.set(THR_KEY,txt);
  if(STORE.get(THR_KEY)!==txt)return {ok:false,err:'NotKept'};
 }catch(e){return {ok:false,err:(e&&e.name)||'error'};}
 return {ok:true};}
function thrMs(now){var n=typeof now==='number'?now:Date.parse(now); return isFinite(n)?n:Date.now();}
function thrState(all,pid){
 var s=all.by[pid];
 if(!s||typeof s!=='object'||Array.isArray(s))s={rows:[],offered:'',no:0};
 if(!Array.isArray(s.rows))s.rows=[];
 s.rows=s.rows.filter(function(r){return r&&typeof r.p==='string'&&r.p&&isFinite(r.t);});
 s.rows.forEach(thrPieces);
 if(s.ln!==undefined)thrPrune(s);
 /* the old no was about whichever row was on offer when it was said, which
    was the newest one that was not a loss. It rests that row and no other. */
 if(s.no){
  var was=s.rows.filter(function(r){return r.t<=s.no&&!r.loss&&r.open!==false;})[0];
  if(was&&!(was.n>s.no))was.n=s.no;
  s.no=0;}
 return s;}
/* IS THIS ROW QUIET. Resting for seven days after a not now, or dropped with
   no end; and neither once the person has said it again since. */
function thrDropped(r){return !!r.d&&r.t<=r.d;}
function thrResting(r,n){return !!r.n&&r.t<=r.n&&n-r.n<THR_NO_DAYS*864e5;}
function thrQuiet(r,n){return thrDropped(r)||thrResting(r,n);}
/* THE ONE ROW A CALLER MEANS. A row is its id. Its phrase finds it only when
   it has no id (a row from before ids) or was given one late (thrEnsureId),
   because two boss stories are both "the boss thing". A bare phrase means the
   newest row under it. */
function thrFind(s,ref){
 var id=ref&&typeof ref==='object'?ref.id:'', p=String(ref&&typeof ref==='object'?ref.p:ref||'').toLowerCase();
 return s.rows.filter(function(r){return id?r.id===id:r.p.toLowerCase()===p&&(typeof ref!=='object'||!r.id||!!r.late);})[0]||null;}
/* a row is live for thirty days from the last time it was said, and an
   UNFINISHED one for as long as it is unfinished (27 December): a thread a
   person is half way down was deleted on day thirty one, which is losing track
   of the one thing this is for. Unfinished is open, or holding pieces, and not
   dropped. */
function thrFresh(r,now){return now-r.t<=THR_DAYS*864e5||(!thrDropped(r)&&(r.open!==false||!!r.pc));}
/* the phrase as kept: spaces folded, edge punctuation off, cut at a word. Empty
   means it is not a thread: a digit run (a phone number, an id), an at sign,
   or nothing. */
function thrClean(p){
 p=String(p==null?'':p).replace(/\s+/g,' ').replace(/^[\s"'\u2018\u2019\u201c\u201d.,;:!?-]+|[\s"'\u2018\u2019\u201c\u201d.,;:!?-]+$/g,'');
 if(!p||/\d{3,}|@/.test(p))return '';
 if(p.length>THR_PHRASE){var c=p.slice(0,THR_PHRASE), i=c.lastIndexOf(' '); p=(i>8?c.slice(0,i):c).replace(/[\s,;:.]+$/,'');}
 return p;}
/* A THREAD OUT OF WHAT SRCSPOT FOUND, so the page has one place that says how
   a caught word becomes a phrase. A person ("my boss") becomes "the boss
   thing"; a thing they did ("I froze") becomes "the part where you froze".
   Anything else is no thread, because a phrase the app made up from nothing
   would be CQ naming something the person never said. */
function thrFromSpot(sp){
 if(!sp||!sp.words)return '';
 var w=String(sp.words).toLowerCase().replace(/[^a-z' ]+/g,' ').replace(/\s+/g,' ').trim();
 if(sp.kind==='who'){
  w=w.replace(/^(?:my|his|her|their|our|your)\s+/,'');
  return w?'the '+w+' thing':'';}
 if(sp.kind==='did'){
  w=w.replace(/^i\s+(?:just\s+|then\s+)?/,'');
  return w?'the part where you '+w:'';}
 return '';}
/* HOW IT WAS SAID, a closed list: who and did are srcSpot's, hard, past and
   shrug are the pluck's (engine/pluck.js). The role is one of the words
   srcSpot listens for, so a name can never be one. */
var THR_HOW=['who','did','hard','past','shrug'];
function thrRole(sp){
 var w=String(sp&&sp.kind==='who'&&sp.words||'').toLowerCase().trim().split(/\s+/).pop();
 return SRC_SPOT_WHO.indexOf(w)>=0?w:'';}
/* what a row may take of k, w and s, and the names of the ones refused. The
   thread is still kept: one bad field is not a reason to forget where a person
   was, and the caller is told which. */
function thrExtra(it,left){
 var o={};
 if(it.k!=null&&it.k!==''){if(THR_HOW.indexOf(it.k)>=0)o.k=it.k; else left.push('k');}
 if(it.w!=null&&it.w!==''){if(SRC_SPOT_WHO.indexOf(it.w)>=0)o.w=it.w; else left.push('w');}
 if(it.s!=null&&it.s!==''){if(capIso(it.s))o.s=it.s; else left.push('s');}
 return o;}
/* THE WRITE. items is [{p,a,loss,k,w,s}], newest first as the caller sees them. Rows
   past three in one turn are dropped, a phrase already in the ledger moves to
   the front with the new angle and the new time, expired rows go, and the
   whole is cut to twelve. o.own false is a worked example: nothing is
   written and the answer says why. */
function thrRecord(pid,items,o){
 o=o||{};
 if(!pid)return {ok:false,err:'NoProfile'};
 if(o.own===false||o.own===0)return {ok:false,err:'Example'};
 var now=thrMs(o.now), all=thrReadAll(), s=thrState(all,pid), take=[], seen={}, gone=[], left=[];
 (Array.isArray(items)?items:[]).forEach(function(it){
  if(take.length>=THR_TURN||!it)return;
  var id=typeof it.id==='string'?it.id.replace(/[^a-z0-9]/gi,'').slice(0,24):'';
  /* A PINNED ITEM IS FOUND BY ITS ID FIRST, then by phrase (a row written
     before ids existed), and is MERGED over the row it found. Rewriting the
     row from the item alone dropped every field the item did not carry, which
     is what the descent's level, answers and knot would have been, and its
     phrase moved with the newest name said: boss, husband and dad were three
     rows. The pinned row keeps the phrase the story was opened with. */
  var found=null;
  if(id)s.rows.forEach(function(r){if(!found&&r.id===id)found=r;});
  var p=thrClean(found&&id?found.p:it.p), k=p.toLowerCase(); if(!p||seen[k])return;
  /* A SECOND STORY ABOUT THE SAME PERSON IS A SECOND ROW, 24 December. The
     phrase was the key, so a new "the boss thing" wiped the last one. An item
     with an id joins a row with no id only while that could be the same
     telling (THR_PIN_MS); an item with none is only a phrase said again, and
     freshens the newest row under it. */
  if(!found)s.rows.forEach(function(r){if(!found&&r.p.toLowerCase()===k&&(!id||(!r.id&&now-r.t<=THR_PIN_MS)))found=r;});
  seen[k]=1; if(found)gone.push(found);
  var row=Object.assign({},found||{},{p:p,t:now,a:String(it.a||(id&&found&&found.a)||'').slice(0,16),open:it.open!==false,loss:!!it.loss||!!(found&&found.loss)});
  if(id)row.id=id;
  /* how a story was opened and who it was about are said once, at its start */
  var ex=thrExtra(it,left);
  if(!row.k){if(ex.k)row.k=ex.k; if(ex.w)row.w=ex.w;}
  if(ex.s)row.s=ex.s;
  take.push(row);});
 if(!take.length)return {ok:false,err:'Nothing'};
 /* the only row that goes is the one just rewritten, and a loss flag once set
    stays set, so saying the phrase again cannot make a loss offerable */
 var kept=s.rows.filter(function(r){return thrFresh(r,now)&&gone.indexOf(r)<0;});
 s.rows.forEach(function(r){var k=r.p.toLowerCase(); if(seen[k]&&r.loss)take.forEach(function(x){if(x.p.toLowerCase()===k)x.loss=true;});});
 s.rows=thrCut(take.concat(kept),take);
 thrPrune(s);
 all.by[pid]=s;
 var w=thrWriteAll(all); return w.ok?{ok:true,kept:s.rows.length,left:left}:w;}
/* ONE STORY IS ONE THREAD, 22 December (CQ review, step 3). The ledger took a
   phrase from whoever was named in the turn, so a story that went boss, then
   husband, then dad became three threads, and each later offer picked up one
   third of it. The id is pinned when the story starts and every later turn
   attaches to it, under the phrase the story was opened with, unless the
   person clearly starts another: they say so (thrNewStory) or leave it alone
   for THR_PIN_MS. state is {id,p,t} or null and lives in page memory only.
   Answers {state,item} or null when there is no thread to speak of: nothing
   pinned and no phrase caught. Pure: the caller hands it to thrRecord. */
var THR_PIN_MS=45*60*1000;
var THR_NEW=/\b(?:something else|another (?:story|thing|topic)|(?:a )?different (?:story|thing|topic|one|subject)|new topic|unrelated|on another note|switching gears|change of subject|changing the subject|separate (?:thing|story))\b/;
function thrNewStory(text){
 var t=String(text==null?'':text).toLowerCase().replace(/[\u2018\u2019]/g,"'");
 if(srcShiftAsk(text))return true;
 /* only in the first few words: "something else made me angry" said deep
    inside a sentence about the same person is not a change of story */
 var m=THR_NEW.exec(t.split(/\s+/).slice(0,10).join(' '));
 if(!m)return false;
 /* what comes before the marker: nothing or a word or two ("ok, so", "Different
    thing."), or an ask to change ("can I tell you about"), and never a clause
    of the story itself ("it was a different story at work") */
 var pre=t.slice(0,m.index).replace(/[^a-z' ]+/g,' ').split(/\s+/).filter(Boolean);
 if(/\bsomething else (?:made|was|is|came|happened|got)\b/.test(t))return false;
 return pre.length<=2||(pre.length<=6&&pre.indexOf('about')>=0);}
function thrId(now){return 't'+Math.floor(thrMs(now)).toString(36);}
function thrPin(state,text,phrase,now){
 var n=thrMs(now), ph=thrClean(phrase), live=state&&state.id&&state.p&&n-state.t<=THR_PIN_MS&&!thrNewStory(text);
 if(live)return {state:{id:state.id,p:state.p,t:n},item:{id:state.id,p:state.p}};
 if(!ph)return null;
 var st={id:thrId(n),p:ph,t:n};
 return {state:st,item:{id:st.id,p:ph}};}
/* the live rows, newest first, a resting one included and a dropped one not.
   Never writes. */
function thrLive(pid,now){
 if(!pid)return [];
 var n=thrMs(now), s=thrState(thrReadAll(),pid);
 return s.rows.filter(function(r){return thrFresh(r,n)&&r.open!==false&&!thrDropped(r);});}
/* THE PERSON'S OWN DATE. off is the minutes to ADD to UTC: Oakland in winter is
   -480. It was subtracted here until 24 December, and thrOffered wrote the UTC
   date beside it, so from 8 in the morning to 4 in the afternoon in Oakland the
   two never matched and an offer just said was offered again. */
function thrDay(now,off){return new Date(now+(off||0)*6e4).toISOString().slice(0,10);}
/* HAS TODAY'S OFFER BEEN SAID. The date must have moved on, not merely
   changed, so flying west does not buy a second one. A stamp more than a day
   ahead of the clock is a clock that was wrong and is not believed. A list from
   before the stamp holds a UTC date and no hour, so it is quiet until every
   zone is past it. */
function thrSpent(s,n,off){
 if(!s.offered)return false;
 if(!s.at){var d=Date.parse(s.offered+'T00:00:00Z'); return isFinite(d)&&n>=d-864e5&&n<d+2*864e5;}
 if(s.at>n+864e5)return false;
 return n-s.at<THR_GAP_MS||thrDay(n,off)<=s.offered;}
/* THE OFFER. One row or null, and the line CQ says. ctx is {said, micMs,
   raised, off}: said is whether the person has begun to talk or type, micMs
   how long the mic has been open, raised whether the person themselves
   brought a loss thread up, off the minutes to add to UTC for the person's
   own day. A quiet row is passed over, and so is any older row whose
   phrase is the same as a quiet one or a loss, because the question would be
   the same words they just turned down. Asking is free: nothing here writes, so a screen that draws the
   line twice has not spent it. thrOffered spends it, when it is said. */
function thrOffer(pid,now,ctx){
 ctx=ctx||{};
 if(!pid)return null;
 var n=thrMs(now), s=thrState(thrReadAll(),pid);
 if(thrSpent(s,n,ctx.off))return null;
 if(ctx.said&&(typeof ctx.micMs!=='number'||ctx.micMs<THR_MIC_MS))return null;
 var shut=function(r){return s.rows.some(function(x){
  return x.p.toLowerCase()===r.p.toLowerCase()&&((x.loss&&!ctx.raised)||(thrDropped(x)&&r.t<=x.d)||(thrResting(x,n)&&r.t<=x.n));});};
 var rows=s.rows.filter(function(r){return thrFresh(r,n)&&r.open!==false&&!thrComplete(r)&&!shut(r);});
 if(!rows.length)return null;
 return {row:rows[0], line:'Last time you were on '+rows[0].p+'. Want to pick that up?'};}
/* every row, a dropped and a resting one included, and whether today's one offer
   has been said: engine/memory.js asks both. Neither writes. */
function thrRows(pid){return pid?thrState(thrReadAll(),pid).rows:[];}
function thrDaySpent(pid,now,off){return !pid||thrSpent(thrState(thrReadAll(),pid),thrMs(now),off);}
/* a small write to the profile's own state, refused on a worked example */
function thrTouch(pid,o,f){
 o=o||{};
 if(!pid)return {ok:false,err:'NoProfile'};
 if(o.own===false||o.own===0)return {ok:false,err:'Example'};
 var all=thrReadAll(), s=thrState(all,pid); f(s); thrPrune(s); all.by[pid]=s; return thrWriteAll(all);}
/* the day is spent. Every answer spends it too: a person who talks over the
   offer to say no has had it, whether or not the voice finished. */
function thrSpend(s,n,off){s.offered=thrDay(n,off); s.at=n; if(s.took)s.took=thrTooks(s,n);}
function thrOffered(pid,now,own,off){var n=thrMs(now); return thrTouch(pid,{own:own},function(s){thrSpend(s,n,off);});}
/* NOT NOW, for one row. thrRest is the rest alone, for a caller that is not
   answering an offer; thrDecline is a no to the offer. With no row named it is
   the one that was on offer. {ok:true,row:false} is a row that is not there. */
function thrMark(pid,ref,now,own,key,also){
 var n=thrMs(now), hit=false;
 var w=thrTouch(pid,{own:own},function(s){
  var r=ref?thrFind(s,ref):s.rows.filter(function(x){return thrFresh(x,n)&&x.open!==false&&!x.loss&&!thrQuiet(x,n);})[0];
  if(r){r[key]=Math.max(n,r.t); hit=true;}
  if(also)also(s,n);});
 return w.ok?{ok:true,row:hit}:w;}
function thrRest(pid,ref,now,own){return ref?thrMark(pid,ref,now,own,'n'):{ok:false,err:'Nothing'};}
function thrDecline(pid,now,own,ref,off){return thrMark(pid,ref,now,own,'n',function(s,n){thrSpend(s,n,off);});}
/* DROP IT, for one row, with no end date. Only the person can pick it up. */
function thrDrop(pid,ref,now,own){return ref?thrMark(pid,ref,now,own,'d'):{ok:false,err:'Nothing'};}
/* THE STORY A THREAD WAS TOLD IN, written when that story is kept and not
   before: ids are the rows this talk opened, iso the entry's own stamp. */
function thrStory(pid,ids,iso,own){
 if(!Array.isArray(ids)||!ids.length)return {ok:false,err:'Nothing'};
 if(!capIso(iso))return {ok:false,err:'NotADate'};
 var n=0,w=thrTouch(pid,{own:own},function(s){s.rows.forEach(function(r){if(r.id&&ids.indexOf(r.id)>=0){r.s=iso; n++;}});});
 return w.ok?{ok:true,rows:n}:w;}
/* a yes: the row is said again, so it is the freshest and keeps its angle. It
   spends the day and no more: a person who said yes today may be offered the
   next thread tomorrow. */
function thrAccept(pid,ref,now,own,off){
 var n=thrMs(now);
 return thrTouch(pid,{own:own},function(s){
  var r=thrFind(s,ref);
  if(r){r.t=n; r.open=true; delete r.n; delete r.d;}
  thrSpend(s,n,off);
  s.rows.sort(function(a,b){return b.t-a.t;});});}
/* A FINISHED RELEASE CLOSES ITS THREAD, 24 December (CQ design S3). Not the
   seven days a not now buys (thrRest): the thing was let go, so it is not
   offered and is never the answer to "what were we on", even when nothing else
   is open. Talking about it again opens it (thrRecord). */
function thrClose(pid,ref,now,own){
 var hit=false; if(!ref)return {ok:false,err:'Nothing'};
 var w=thrTouch(pid,{own:own},function(s){var r=thrFind(s,ref); if(r){r.open=false; hit=true;}});
 return w.ok?{ok:true,row:hit}:w;}
/* THE LATER DAY'S QUESTION, 24 December (CQ design S4): "Last time you released
   X. How is it now?" May it be asked of this receipt. Once per receipt, never
   on the day of the release (o.day and o.today are the person's own dates), not
   past the thirty days a thread lives, not within a week of a no to it, and it
   spends the day's one offer, so no thread is offered beside it. Asking is
   free; thrBacked spends it when the line was heard, and no is a no to it. */
function thrBack(pid,rc,now,o){
 o=o||{};
 if(!pid||!rc||!rc.id||rc.pid!==pid||rc.undone||rc.halted||o.said||!o.day||!o.today||o.day>=o.today)return false;
 var n=thrMs(now), s=thrState(thrReadAll(),pid);
 return n-Date.parse(rc.t)<=THR_DAYS*864e5&&s.back!==rc.id&&!thrSpent(s,n,o.off)&&!(s.backNo&&n-s.backNo<THR_NO_DAYS*864e5);}
function thrBacked(pid,id,now,own,off,no){var n=thrMs(now); return thrTouch(pid,{own:own},function(s){s.back=id; if(no)s.backNo=n; thrSpend(s,n,off);});}
/* ASK ME HOW IT WENT, 25 December (CQ-GUIDE-SPEC, step 7; engine/cqguide.js hears
   it). Nothing is kept without a yes, and the caller writes only on one. It is
   asked once, at the first open on or after its day, inside a week, and then it
   is gone: asked, taken back or too late, the words leave the browser. It is the
   day's one offer. thrTooks is what is still in its week. */
var THR_TOOK_DAYS=7, THR_TOOK_MAX=6;
function thrTooks(s,n){return (Array.isArray(s.took)?s.took:[]).filter(function(x){return x&&typeof x.p==='string'&&x.p&&isFinite(Date.parse(x.d))&&n-Date.parse(x.d)<(THR_TOOK_DAYS+2)*864e5;});}
function thrTookNot(s,p,n){p=String(p||'').toLowerCase(); return thrTooks(s,n).filter(function(x){return x.p.toLowerCase()!==p;});}
function thrTook(pid,it,now,own){
 var n=thrMs(now), p=thrClean(it&&it.p), d=String(it&&it.d||'');
 if(!p||!/^\d{4}-\d\d-\d\d$/.test(d)||!isFinite(Date.parse(d)))return {ok:false,err:'Nothing'};
 return thrTouch(pid,{own:own},function(s){s.took=[{p:p,d:d}].concat(thrTookNot(s,p,n)).slice(0,THR_TOOK_MAX);});}
/* the one to ask about now, the oldest first, or null. Asking is free, as an offer is */
function thrDue(pid,now,ctx){
 ctx=ctx||{}; if(!pid||ctx.said)return null;
 var n=thrMs(now), s=thrState(thrReadAll(),pid), t=thrDay(n,ctx.off); if(thrSpent(s,n,ctx.off))return null;
 return thrTooks(s,n).filter(function(x){return x.d<=t&&Date.parse(t)-Date.parse(x.d)<=THR_TOOK_DAYS*864e5;}).sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:0;})[0]||null;}
function thrUntook(pid,p,now,own){var n=thrMs(now); return thrTouch(pid,{own:own},function(s){s.took=thrTookNot(s,p,n);});}
function thrAsked(pid,p,now,own,off){var n=thrMs(now); return thrTouch(pid,{own:own},function(s){s.took=thrTookNot(s,p,n); thrSpend(s,n,off);});}
/* A YES, A NO AND A DROP IT TO THE OFFER. Strict, and short: a long turn is a story that
   happens to start with the word, and a story is never an answer. */
var THR_YES=/^(?:yes|yeah|yep|yup|sure|ok|okay|please|yes please|sure thing|go on|let us|let us do that|go ahead|that would be good|that would be great|sounds good|absolutely|of course|why not|i guess so|(?:(?:yes|yeah|yep|sure|ok|okay) )(?:sure|go ahead|go on|why not|sounds good|let us(?: go| do (?:that|it))?))$/;
var THR_NO=/^(?:(?:no|nah|nope) )?(?:not tonight|not yet|not now|not right now|leave it|forget it|skip it|i(?:'d| would) rather not|i (?:don't|do not) feel like it|not in the mood)$|^no something else$|^(?:no|nope|nah|not now|not today|no thanks|no thank you|not really|later|maybe later|not right now|another time)$/;
var THR_DROP=/^(?:no )?(?:please )?(?:just )?drop (?:it|that|this|that one|this one)(?: please)?$/;
function thrAnswer(text){
 var t=String(text==null?'':text).toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/\blet's\b/g,'let us').replace(/[^a-z' ]+/g,' ').replace(/\s+/g,' ').trim();
 if(!t||t.split(' ').length>5)return '';
 return THR_DROP.test(t)?'drop':THR_YES.test(t)?'yes':THR_NO.test(t)?'no':'';}
/* A PROFILE DELETED TAKES ITS THREADS WITH IT, the same obligation rcptForget
   meets for receipts (engine/capture.js): a person who deletes a profile is
   not leaving where they were behind under another key. */
function thrForget(pid){
 if(!STORE_BOUND||!pid)return {ok:false,err:'NoStore'};
 var all=thrReadAll();
 /* one that cannot be read cannot be split by profile, and a deleted profile's
    words may not stay in it, so the whole of it goes */
 if(all.bad){var c=thrWriteAll({by:{}}); return c.ok?{ok:true,gone:0}:c;}
 if(!all.by[pid])return {ok:true,gone:0};
 var gone=thrState(all,pid).rows.length; delete all.by[pid];
 var w=thrWriteAll(all); return w.ok?{ok:true,gone:gone}:w;}
/* WHAT WERE WE ON. Answered from the ledger, and a person who asks is told
   even a loss thread, because they raised it. Only the newest is named, so
   the answer is a sentence and not a list, and one they said not now to is
   named only when nothing else is open. now2 is the phrase the talk is on and
   has not written yet, held in page memory by the caller: what they are talking
   about this minute comes before anything from another day. */
function thrWhere(pid,now,now2){
 /* "Start there whenever you like" read a label back and asked nothing, 31 December: every line here asks */
 if(now2)return {row:null,line:'We were on '+now2+'. What\u2019s happened with it since?'};
 var n=thrMs(now), rows=thrLive(pid,n), up=rows.filter(function(r){return !thrResting(r,n);});
 if(up.length)rows=up;
 /* an unreadable ledger read as empty, and "nothing is open" was then a claim
    about threads nobody had looked at */
 if(!rows.length)return {row:null,line:thrReadAll().bad?'I couldn\u2019t read your saved threads.':'Nothing is open right now.'};
 return {row:rows[0],line:'We were on '+rows[0].p+'. What\u2019s happened with it since?'};}
/* ============================================================
   PIECES AND LINKS, 27 December. "As she pulls on the thread and the threads
   get longer, she sees not only the length but what they're connected to...
   when a person acknowledges or releases, then she can start trimming."

   A row may carry pc, its pieces: {i, p, l, u, t, s, o, loss}. i is its number
   inside the thread and is never used twice, p the person's own short phrase,
   l the level (1 story, 2 behavior, 3 what it protects, 4 the program, 5 the
   opposite), u the piece it was pulled from (0 for none), s open, seen or
   released, and o the opposite of that one piece, the reframe, kept only on
   their yes. A level 5 piece is an opposite too: it is what is kept in the old
   piece's place, so it is never released, never counted as left and never the
   root. A piece's lasting name is the thread's id and its i.

   The profile's state may carry ln: [{a,b,y,w,o}], two thread ids, y 1 for a
   yes and 0 for a no, w why it was suggested (who, feel, belief) and o on
   what. A suggestion is worked out and never stored: only an answer is, so a
   guess can never be read back as a fact.

   Length, depth, what is left and whether it is complete are worked out and
   never stored.

   SIZE. Twelve threads, twenty four pieces in one, forty eight characters a
   phrase, one link to a pair. A full thread refuses a new piece and says so,
   because dropping an old one in silence is the loss this was built against.
   ============================================================ */
var THR_PIECES=24, THR_LEVELS=5, THR_ROOT_L=4, THR_LINE_MAX=240;
var THR_STATES=['open','seen','released'], THR_WHY=['who','feel','belief'];
/* what is stored is checked on the way in, as a row is. A parent must be a
   piece already passed, so there can be no loop to walk round for ever. */
function thrPieces(r){
 if(r.pc===undefined)return;
 var have={};
 r.pc=(Array.isArray(r.pc)?r.pc:[]).filter(function(x){
  if(!x||!(x.i>0)||x.i%1||have[x.i]||typeof x.p!=='string'||!thrClean(x.p)||!isFinite(x.t)||
     !(x.l>=1&&x.l<=THR_LEVELS)||x.l%1||THR_STATES.indexOf(x.s)<0)return false;
  x.p=thrClean(x.p); if(!have[x.u])x.u=0;
  if(x.o!==undefined&&(typeof x.o!=='string'||!(x.o=thrClean(x.o))))delete x.o;
  return (have[x.i]=true);}).slice(0,THR_PIECES);
 if(!r.pc.length)delete r.pc;}
/* a link lives only while both its threads do. Run after every write, because
   Remove in Settings filters rows by phrase and knows nothing of links. */
function thrPrune(s){
 if(s.ln===undefined)return;
 var has={}, seen={}; s.rows.forEach(function(r){if(r.id)has[r.id]=true;});
 s.ln=(Array.isArray(s.ln)?s.ln:[]).filter(function(l){
  if(!l||l.a===l.b||!has[l.a]||!has[l.b]||(l.y!==0&&l.y!==1))return false;
  var k=thrPair(l.a,l.b); if(seen[k])return false; return (seen[k]=true);});
 if(!s.ln.length)delete s.ln;}
function thrPair(a,b){return a<b?a+' '+b:b+' '+a;}
/* WHICH ROW GOES WHEN THERE ARE TOO MANY. It was the oldest, which was right
   while everything left on day thirty one. Unfinished threads stay now, so the
   oldest is often the one followed furthest: a dropped one goes first, then a
   finished one, then one never pulled on, and only then the oldest with pieces.
   keep is what this write is writing, which never goes. */
function thrCut(rows,keep){
 var rank=function(r){return thrDropped(r)?0:r.open===false||thrComplete(r)?1:r.pc?3:2;};
 while(rows.length>THR_MAX){
  var out=null;
  rows.forEach(function(r){if(keep.indexOf(r)<0&&(!out||rank(r)<rank(out)||(rank(r)===rank(out)&&r.t<=out.t)))out=r;});
  if(!out)break;
  rows.splice(rows.indexOf(out),1);}
 return rows;}
/* a row from before ids gets one the first time it is pulled on or linked, and
   keeps it. late says the caller may still name it by its phrase. */
function thrEnsureId(s,r){
 if(r.id)return r.id;
 var id='o'+Math.floor(r.t).toString(36);
 while(s.rows.some(function(x){return x.id===id;}))id+='x';
 r.id=id; r.late=1; return id;}
function thrPieceOf(r,i){return (r&&r.pc||[]).filter(function(x){return x.i===i;})[0]||null;}
/* the pieces that are there to be let go: every one but an opposite. Counting a
   level 5 as left meant a thread could only finish by releasing the very thing
   the person took up instead. */
function thrOld(r){return (r.pc||[]).filter(function(x){return x.l<THR_LEVELS;});}
function thrLeft(r){return thrOld(r).filter(function(x){return x.s!=='released';}).length;}
/* every one of them let go, the root with them. A row with no pieces is never
   complete: thrClose shuts it, which is a different thing. */
function thrComplete(r){return !!thrOld(r).length&&!thrLeft(r);}
/* THE ROOT SO FAR is the deepest piece that can be let go: by level, then by
   how far it was pulled, then the newest */
function thrRoot(r){
 var far=function(x){var n=0; while(x.u&&(x=thrPieceOf(r,x.u)))n++; return n;};
 return thrOld(r).sort(function(a,b){return b.l-a.l||far(b)-far(a)||b.i-a.i;})[0]||null;}
/* one write to one thread. f answers what to add to the result, or a string
   for a refusal, and a refusal writes nothing. */
function thrEdit(pid,ref,own,f){
 if(!pid)return {ok:false,err:'NoProfile'};
 if(own===false||own===0)return {ok:false,err:'Example'};
 if(!ref)return {ok:false,err:'Nothing'};
 var all=thrReadAll(), s=thrState(all,pid), r=thrFind(s,ref);
 if(!r)return {ok:false,err:all.bad?'Broken':'NoThread'};
 var out=f(r,s); if(typeof out==='string')return {ok:false,err:out};
 thrPrune(s); all.by[pid]=s;
 var w=thrWriteAll(all); return w.ok?Object.assign({ok:true,id:r.id||''},out):w;}
/* THE PIECE, inside a write. it is {p,l,u,loss}. u left out means it was pulled
   from the root so far, and l left out is one below its parent. The same words
   still on the thread are that piece said again, not a second one; words that
   were released and are back are a new piece. The person said it, so the thread
   is open and fresh again. */
function thrPut(s,r,it,n){
 var p=thrClean(it&&it.p);
 /* a name the app took out comes back in brackets, which is not their words */
 if(!p||p.indexOf('[')>=0)return 'Nothing';
 if(srcSafe(p))return 'Held';
 var pc=r.pc||[], up=it.u===undefined||it.u===null?(thrRoot(r)||{i:0}).i:it.u, par=thrPieceOf(r,up);
 if(up&&!par)return 'NoParent';
 var l=it.l===undefined||it.l===null?Math.min(THR_ROOT_L,par?par.l+1:1):it.l;
 if(!(l>=1&&l<=THR_LEVELS)||l%1)return 'BadLevel';
 var x=pc.filter(function(y){return y.s!=='released'&&y.p.toLowerCase()===p.toLowerCase();})[0], same=!!x;
 if(!x){
  if(pc.length>=THR_PIECES)return 'Full';
  x={i:pc.reduce(function(m,y){return Math.max(m,y.i);},0)+1,p:p,l:l,u:up,t:n,s:'open'};
  r.pc=pc.concat(x);}
 if(it.loss){x.loss=true; r.loss=true;}
 thrEnsureId(s,r); r.t=n; r.open=true; delete r.n; delete r.d;
 return {piece:x.i,same:same};}
/* A PIECE OUT OF A TURN, or null. Their own words: the whole turn when it is
   short, else the phrase the pluck would take (pluckFind). A long turn is never
   cut at the forty eighth character, which keeps half a sentence they did not
   mean. asked is the question the turn answered. The level is read by rule and
   is never 5: a belief in their words is the program, a question about what it
   protects makes it that, something they did is behavior, the rest is story. */
function thrLevel(p,asked){
 var d=srcDims(p).answered||{};
 return d.belief?THR_ROOT_L:/\bprotect|keeping safe|keeps? you safe/i.test(String(asked||''))?3:d.behaviour?2:1;}
function thrSaid(text,asked){
 var t=String(text==null?'':text).replace(/\s+/g,' ').trim().replace(/^(?:(?:ok|okay|so|well|um|uh|and|but|yeah|yes|no|because)\b[,. ]*)+/i,'');
 if(!t||thrAnswer(t)||pluckHold(t,{}))return null;
 if(t.length>THR_PHRASE){var k=pluckFind(t,{}); t=k?k.quote:'';}
 t=thrClean(t);
 return t.split(' ').length<3?null:{p:t,l:thrLevel(t,asked)};}
/* pulled and answered, so it is kept: the caller calls this only once the
   person has answered, the rule a thread itself is kept by */
function thrAddPiece(pid,ref,it,now,own){var n=thrMs(now); return thrEdit(pid,ref,own,function(r,s){return thrPut(s,r,it,n);});}
/* TALKED ABOUT AGAIN. it is the new piece, on the same thread, or nothing to
   only open it. The released pieces stay released. */
function thrReopen(pid,ref,it,now,own){
 var n=thrMs(now);
 return thrEdit(pid,ref,own,function(r,s){
  if(it)return thrPut(s,r,it,n);
  r.t=n; r.open=true; delete r.n; delete r.d; return {};});}
/* they agree it is theirs. Still there, lighter. A released one stays released. */
function thrSee(pid,ref,i,own){
 return thrEdit(pid,ref,own,function(r){
  var x=thrPieceOf(r,i); if(!x)return 'NoPiece';
  if(x.s==='open')x.s='seen';
  return {state:x.s};});}
/* A FINISHED RELEASE TRIMS THE PIECE IT WAS ABOUT, and only that piece: a
   piece above it is not trimmed for them. The last one shuts the thread. */
function thrTrim(pid,ref,i,own){
 return thrEdit(pid,ref,own,function(r){
  var x=thrPieceOf(r,i); if(!x)return 'NoPiece';
  if(x.l===THR_LEVELS)return 'Opposite';
  x.s='released';
  var done=thrComplete(r); if(done)r.open=false;
  return {complete:done,left:thrLeft(r)};});}
/* WHAT A FINISHED RELEASE CALLS. A thread with no pieces closes as it always
   did (thrClose). One with pieces loses the piece named and no other, and with
   none named it loses nothing: closing it would call the root released when
   it was not. */
function thrFinish(pid,ref,i,now,own){
 var r=ref?thrFind(thrState(thrReadAll(),pid),ref):null;
 if(!r||!r.pc)return thrClose(pid,ref,now,own);
 var x=thrPieceOf(r,i), trim=!!x&&x.l<THR_LEVELS;
 var w=trim?thrTrim(pid,ref,i,own):{ok:true};
 /* and one with more on it rests, as after a not now: without this the thing
    just let go was the next thing offered, and the answer to "what were we on" */
 if(w.ok&&!w.complete){var z=thrRest(pid,ref,now,own); if(!z.ok)return z;}
 return w.ok?Object.assign(w,{row:true,trimmed:trim}):w;}
/* THE OPPOSITE OF A PIECE, the reframe, kept on their yes and on nothing else.
   said is what they answered; "not entirely" is not a yes. */
function thrReframe(pid,ref,i,phrase,said,own){
 if(thrAnswer(said)!=='yes')return {ok:false,err:'NoYes'};
 var p=thrClean(phrase);
 if(!p||p.indexOf('[')>=0)return {ok:false,err:'Nothing'};
 if(srcSafe(p))return {ok:false,err:'Held'};
 return thrEdit(pid,ref,own,function(r){
  var x=thrPieceOf(r,i); if(!x)return 'NoPiece';
  x.o=p; return {};});}
/* THE WHOLE THREAD GOES, its pieces and every link to it, the refused too */
function thrRemove(pid,ref,now,own){
 var hit=false; if(!ref)return {ok:false,err:'Nothing'};
 var w=thrTouch(pid,{own:own},function(s){var r=thrFind(s,ref); if(r){s.rows.splice(s.rows.indexOf(r),1); hit=true;}});
 return w.ok?{ok:true,row:hit}:w;}
/* the measures, worked out. links counts the agreed ones only. */
function thrSize(s,r){
 var root=thrRoot(r);
 return {id:r.id||'', p:r.p, length:(r.pc||[]).length, depth:root?root.l:0, root:root?root.i:0, left:thrLeft(r),
  links:(s.ln||[]).filter(function(l){return l.y===1&&(l.a===r.id||l.b===r.id);}).length, complete:thrComplete(r)};}
function thrMeasure(pid,ref){
 var s=thrState(thrReadAll(),pid), r=pid&&ref?thrFind(s,ref):null;
 return r?thrSize(s,r):null;}
/* a thread that may be named at all: there, not dropped, and not about a loss
   unless the person raised it */
function thrShown(r,n,ctx){return thrFresh(r,n)&&!thrDropped(r)&&(!r.loss||!!(ctx&&ctx.raised));}
/* WHAT TWO THREADS COULD SHARE, only what the engine already catches: a person
   by the role word it listens for (srcSpot's list, mum and mom one mother), a
   feeling the person owned (lucOwnFeels), and a belief, which is a piece at the
   program level or one the reading hears as a belief (srcDims), in the same
   words. */
var THR_SAME={mum:'mother',mom:'mother',dad:'father',friends:'friend',neighbor:'neighbour',coworker:'colleague'};
function thrMarks(r){
 var out={who:[],feel:[],belief:[]}, words=[r.p].concat((r.pc||[]).map(function(x){return x.p;}));
 var add=function(k,v){if(v&&out[k].indexOf(v)<0)out[k].push(v);};
 words.concat(r.w||'').join(' ').toLowerCase().split(/[^a-z]+/).forEach(function(w){if(SRC_SPOT_WHO.indexOf(w)>=0)add('who',THR_SAME[w]||w);});
 Object.keys(lucOwnFeels(words)).forEach(function(f){add('feel',LUC_FEEL[f]?LUC_FEEL[f][0].split(' ')[0]:'');});
 (r.pc||[]).forEach(function(x){if(x.l===THR_ROOT_L||srcDims(x.p).answered.belief)add('belief',lucCore(x.p).join(' '));});
 return out;}
/* THE SUGGESTIONS, newest threads first, one to a pair, never a pair already
   answered either way. A guess: nothing here writes, and no measure, group or
   brief line reads it. */
function thrLinkSuggest(pid,now,ctx){
 if(!pid)return [];
 var n=thrMs(now), s=thrState(thrReadAll(),pid), done={}, out=[];
 (s.ln||[]).forEach(function(l){done[thrPair(l.a,l.b)]=true;});
 var rows=s.rows.filter(function(r){return thrShown(r,n,ctx)&&!thrResting(r,n)&&r.open!==false&&!thrComplete(r);});
 var marks=rows.map(thrMarks);
 rows.forEach(function(a,i){rows.slice(i+1).forEach(function(b,k){
  if(a.id&&b.id&&done[thrPair(a.id,b.id)])return;
  var hit=null;
  ['belief','who','feel'].forEach(function(why){
   var on=marks[i][why].filter(function(v){return marks[i+1+k][why].indexOf(v)>=0;})[0];
   if(!hit&&on)hit={a:{id:a.id,p:a.p},b:{id:b.id,p:b.p},why:why,on:on};});
  if(hit)out.push(hit);});});
 return out;}
/* the one to ask about, inside the day's one offer. Asking is free, as an offer
   is: thrOffered spends the day once it is said. */
function thrLinkOffer(pid,now,ctx){
 ctx=ctx||{}; if(!pid||ctx.said||thrSpent(thrState(thrReadAll(),pid),thrMs(now),ctx.off))return null;
 return thrLinkSuggest(pid,now,ctx)[0]||null;}
/* THEIR ANSWER, kept. link is what was offered. A no is never written over by a
   yes; a yes can be taken back. Either spends the day. */
function thrLinkSet(pid,link,y,now,own,off){
 var n=thrMs(now), err='';
 if(!link||!link.a||!link.b||THR_WHY.indexOf(link.why)<0)return {ok:false,err:'Nothing'};
 var w=thrTouch(pid,{own:own},function(s){
  var a=thrFind(s,link.a), b=thrFind(s,link.b);
  if(!a||!b||a===b){err='NoThread'; return;}
  var ia=thrEnsureId(s,a), ib=thrEnsureId(s,b), k=thrPair(ia,ib), ln=s.ln||[];
  var was=ln.filter(function(l){return thrPair(l.a,l.b)===k;})[0];
  if(was&&was.y===0){if(y)err='Refused'; return;}
  s.ln=ln.filter(function(l){return l!==was;}).concat({a:ia,b:ib,y:y,w:link.why,o:String(link.on||'').slice(0,THR_PHRASE)});
  thrSpend(s,n,off);});
 if(err)return {ok:false,err:err};
 return w.ok?{ok:true,link:y?'yes':'no'}:w;}
function thrLinkAccept(pid,link,now,own,off){return thrLinkSet(pid,link,1,now,own,off);}
function thrLinkRefuse(pid,link,now,own,off){return thrLinkSet(pid,link,0,now,own,off);}
/* from their words: anything that is not a plain yes or no leaves it a guess */
function thrLinkAnswer(pid,link,said,now,own,off){
 var a=thrAnswer(said);
 return a==='yes'?thrLinkSet(pid,link,1,now,own,off):a?thrLinkSet(pid,link,0,now,own,off):{ok:true,link:''};}
/* THREADS THEY AGREED BELONG TOGETHER, the one this starts at first, and whether
   there is enough of a structure to make something of: two or more, at least
   one followed to its root, which is a piece at the program level or below it.
   left is the pieces still to release across them. A piece's id is its number
   in that thread. Nothing here offers anything. */
function thrGroup(pid,ref,now,ctx){
 var n=thrMs(now), s=thrState(thrReadAll(),pid), r=pid&&ref?thrFind(s,ref):null, got=[];
 var may=function(x){return !!x&&got.indexOf(x)<0&&thrShown(x,n,ctx);};
 if(may(r))got.push(r);
 for(var i=0;i<got.length;i++){
  var id=got[i].id;
  if(id)(s.ln||[]).forEach(function(l){
   if(l.y!==1||(l.a!==id&&l.b!==id))return;
   var other=thrFind(s,{id:l.a===id?l.b:l.a});
   if(may(other))got.push(other);});}
 var list=got.map(function(x){
  return Object.assign(thrSize(s,x),{pieces:(x.pc||[]).map(function(y){return {id:y.i,p:y.p,l:y.l,u:y.u,s:y.s,o:y.o||''};})});});
 return {threads:list, ids:list.map(function(x){return x.id;}),
  enough:list.length>=2&&list.some(function(x){return x.depth>=THR_ROOT_L;}),
  left:list.reduce(function(a,x){return a+x.left;},0)};}
/* ONE THREAD AS A LINE FOR THE PERSON BRIEF: how deep, how much is left, its
   pieces from the story down, and the threads they agreed it touches. Names are
   taken out here by the brief's own strip (srcModelStrip), a held phrase never
   goes, a dropped thread and a loss they did not raise are ''. At most
   THR_LINE_MAX characters; when it will not fit, the shallow pieces go first,
   because the root is what it is for, and then the links. o.may is the page's
   own test of a phrase they asked not to have raised. */
function thrBriefLine(pid,ref,who,o){
 var n=thrMs(o&&o.now), s=thrState(thrReadAll(),pid), r=pid&&ref?thrFind(s,ref):null;
 if(!r||!thrShown(r,n,o))return '';
 var cl=function(t){return srcSafe(t)||(o&&o.may&&!o.may(t))?'':srcModelStrip(t,who).text.replace(/\s+/g,' ').trim().slice(0,THR_PHRASE);};
 var nm=cl(r.p); if(!nm)return '';
 var size=thrSize(s,r);
 var pc=(r.pc||[]).slice().sort(function(a,b){return a.l-b.l||a.i-b.i;}).map(function(x){
  var t=cl(x.p); return t?t+(x.s==='released'?' (released)':''):'';}).filter(Boolean);
 var touch=[];
 (s.ln||[]).forEach(function(l){
  if(l.y!==1||(l.a!==r.id&&l.b!==r.id))return;
  var x=thrFind(s,{id:l.a===r.id?l.b:l.a}), t=x&&thrShown(x,n,o)?cl(x.p):'';
  if(t)touch.push(t+' (same '+(l.w==='who'?'person':l.w==='feel'?'feeling':'belief')+')');});
 var say=function(){
  return 'Open thread: '+nm+(size.length?', depth '+size.depth+' of '+THR_ROOT_L+', '+size.left+' left':'')+'.'
   +(pc.length?' Pieces, story first: '+pc.join('; ')+'.':'')
   +(touch.length?' Joined to: '+touch.join('; ')+'.':'');};
 while(say().length>THR_LINE_MAX&&pc.length>1)pc.shift();
 while(say().length>THR_LINE_MAX&&touch.length)touch.pop();
 if(say().length>THR_LINE_MAX)pc=[];
 return say().slice(0,THR_LINE_MAX);}
if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{thrAddPiece:thrAddPiece,thrReopen:thrReopen,thrSee:thrSee,thrTrim:thrTrim,thrFinish:thrFinish,thrReframe:thrReframe,
  thrRemove:thrRemove,thrMeasure:thrMeasure,thrLinkSuggest:thrLinkSuggest,thrLinkOffer:thrLinkOffer,thrLinkAccept:thrLinkAccept,thrLinkRefuse:thrLinkRefuse,
  thrLinkAnswer:thrLinkAnswer,thrGroup:thrGroup,thrSaid:thrSaid,thrLevel:thrLevel,thrBriefLine:thrBriefLine,THR_PIECES:THR_PIECES,THR_LINE_MAX:THR_LINE_MAX});
 Object.assign(module.exports,{thrRows:thrRows,thrDaySpent:thrDaySpent,thrTook:thrTook,thrDue:thrDue,thrUntook:thrUntook,thrAsked:thrAsked,THR_KEY:THR_KEY,THR_MAX:THR_MAX,thrRecord:thrRecord,thrLive:thrLive,thrOffer:thrOffer,thrOffered:thrOffered,
  thrDecline:thrDecline,thrRest:thrRest,thrDrop:thrDrop,thrResting:thrResting,thrStory:thrStory,thrRole:thrRole,thrAccept:thrAccept,thrAnswer:thrAnswer,thrForget:thrForget,thrWhere:thrWhere,thrFromSpot:thrFromSpot,thrClean:thrClean,thrPin:thrPin,thrClose:thrClose,thrBack:thrBack,thrBacked:thrBacked,thrNewStory:thrNewStory,THR_PIN_MS:THR_PIN_MS});}
