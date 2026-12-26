/* ============================================================
   THE LADDER. What you have done, and what it has cost you to do it.

   Ruled: badges, achievements and a score. The last word is the hard one,
   because this product has a standing ruling that a reading is never a score
   and that a count is never printed against a total. Both hold here and
   neither is in the way, because a reading and a record are different things.

   The reading is what is true of you now, and it is not an achievement, has no
   maximum, and is nobody's business to score. The record is what you did: how
   many days in a row you practised, how much ground you have opened, which
   marks you have earned. Those are counts of events that happened, and a count
   of what happened is honest. What is still refused is the shape "3 of 14",
   because that turns a record into a completion bar and invites a person to
   finish their own nervous system. Earned marks are shown. The next one is
   named with what it takes. The ones beyond it are not enumerated.

   Everything here is a pure function of a profile. No dates from the host: the
   caller passes the moment, so a test can hold time still and a streak cannot
   quietly break because a gate ran at midnight.
   ============================================================ */

/* a day key in the local frame of whoever recorded it, because a streak is
   counted in days a person lived and not in UTC. Derived from the stored
   timestamp rather than stored beside it, so an old record still counts. */
var DAY_MS=86400000;
function pracDay(t){
 var d=new Date(t); if(isNaN(d))return null;
 return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/DAY_MS);}

/* every distinct day a ritual was actually DONE, newest first. 21.J2: this
   used to count any entry at all, so pressing Start wrote a done:false entry
   for today (ui/ritual.js ritWake) and the streak counted a day nothing had
   been done on yet. done===undefined means an older entry predating the
   field, read as done, same reading ritIsDone (ui/ritual.js) gives it; only
   done===false is excluded. */
/* A DAY THAT HAS NOT HAPPENED IS NOT A DAY PRACTISED. Seven entries dated 30
   to 36 days ahead read Streak 7, live, and earned First run, Seven days and
   Sixty minutes, measured on f7188cba, from a device clock set ahead or an
   imported record. markDays below already refused them and this did not, so
   the shelf showed three marks it could not date. TDD v3 10.2 gives the rule:
   a day no more than one day after now counts, the slack the Daily Summary
   allows a person who flew west and back. Ignored and never refused, because
   refusing at the boundary would set the whole record aside over one clock
   error. Every count of days and minutes in this file asks this one test. */
function pracSoon(d,today){return d!==null&&(today===null||d<=today+1);}
function pracDays(p,now){return pracDaysAt(p,pracDay(now||Date.now()));}
/* the same list against a day key rather than a moment, for a mark test that
   is handed the streak and not the moment */
/* A KEPT CHALLENGE DAY IS A DAY PRACTISED, 19 December, the site audit. The
   Ritual page marks a challenge done onto the record (practice.chal, one day
   key per day kept, ritChalMark) and the Streak read rituals alone, so a
   person who kept their challenge every day for a month read Streak 0. The
   days are already day keys in the same local frame, so they join the list
   as they are, through the same not-in-the-future test. chalRows reads them
   through the boundary's own rule, the same read chalPoints makes. */
function pracDaysAt(p,today){
 var seen={}, out=[];
 var put=function(k){if(!pracSoon(k,today)||seen[k])return; seen[k]=1; out.push(k);};
 ((p&&p.rituals)||[]).forEach(function(x){
  if(x&&x.done===false)return;
  put(pracDay(x&&x.t));});
 chalRows(p).forEach(function(r){r.did.forEach(put);});
 /* and a morning finished is one, 25 December: the run wrote its own day (engine/morning.js), whether or not a ritual was set for it */
 mornRows(p).forEach(function(f){put(pracDay(f.t));});
 return out.sort(function(a,b){return b-a;});}

/* THE STREAK, AND NOTHING COMES OFF IT. The owner, twice: "Points never go
   down. You just don't get points for the day, or for that particular thing
   that you didn't do", and on 18 November the positive side is counted "with
   no points and no penalty for a miss".

   IT USED TO HALVE, 25 December. Bible 1133 had one grace day and then took
   half of what stood for a longer gap, so ten days kept read 5 after three
   days away. That was the one figure on the record that fell for a missed day,
   and both rulings above are later than it. A missed day now adds nothing and
   takes nothing: the streak is every day practised, it only rises, and today
   is never asked for. live still says whether the last one was today or
   yesterday, and best is still the longest row with no gap in it.

   Nothing new is stored. It is the same day list read under a different rule,
   so a record that had been halved reads its whole count on the next open. */
/* WHAT THE STREAK IS, said once and read by every surface that prints one,
   so the Compass and the Accountability column cannot explain it two ways.
   It said "a ritual on the record", and since 21.J2 only a ritual marked
   done is a day. */
var STREAK_MEANS='Streak counts every day with a ritual or a challenge marked done, or a morning finished. '
 +'A missed day takes nothing off.';
function streakRead(p,now){
 var days=pracDays(p,now), today=pracDay(now||Date.now());
 if(!days.length||today===null)return {run:0, live:false, last:null, best:0, days:0, today:today};
 var best=1,cur=1; for(var j=1;j<days.length;j++){
  if(days[j]===days[j-1]-1){cur++; if(cur>best)best=cur;} else cur=1;}
 var gap=today-days[0];
 return {run:days.length, live:gap<=1, last:days[0], best:best, days:days.length, gap:gap, today:today};}

/* GROUND COUNTED LINES, AND CALLED THEM ADDRESSES. p.meter.unique holds one
   entry per line ever opened, address:channel:line (HEAVY_KEY, schema.js), so
   opening one address across its left and right channels at fifty lines each
   already wrote a hundred entries. ledgerRead read that array's own length as
   "ground", and the two Ground marks below promise "ten distinct addresses"
   and "fifty, close to half your addresses" on the strength of it, so a
   person could earn "fifty addresses opened" from one address barely touched
   twice over. The engine test that stood over this wrote ['a','b','c'] by
   hand, three bare letters with no channel or line on them, so it never
   exercised the shape real keys actually have and passed on a fixture that
   could not have shown the bug. Counted here by the address each key names,
   not by how many keys there are. */
function meterGroundCount(m){
 var seen={},n=0;
 ((m&&m.unique)||[]).forEach(function(k){
  var a=String(k).split(':')[0];
  if(a&&!seen[a]){seen[a]=1;n++;}});
 return n;}
/* THE LEDGER. Four quantities, each a count of something that happened.

   minutes is what the person put in. lines is what was spoken, repeats
   included, and ground is the unique addresses opened, which is the one the
   tier ladder charges for. clear is how many addresses are held at the far
   pole right now, and it is the only one of the four that can go down, which
   is correct: it is a state and not a tally. */
function ledgerRead(p,now){
 /* MINUTES PRACTISED WAS MINUTES PLANNED, and it was the one label in the
    product claiming what the data did not carry. Select the twenty minute scan,
    press save, close the tab, and the ledger read twenty minutes practised.

    A saved ritual is a plan. A ritual marked done is a thing that happened.
    They are now two counts and they are named differently. An entry saved
    before this existed carries no done key at all, and is read as practised
    rather than discarded, because a person's history is not ours to delete over
    a schema change. Only entries written from here on can be planned and not
    yet done. */
 /* and an entry dated past tomorrow is not practised (pracSoon, above): it
    earned First run and Sixty minutes off a day that had not come. It still
    counts as planned, which is all a day ahead can be. */
 var mins=0, plan=0, doneN=0, today=pracDay(now||Date.now());
 ((p&&p.rituals)||[]).forEach(function(x){
  var m=(x&&+x.min)||0; plan+=m;
  var done=(x&&x.done!==undefined)?!!x.done:true;
  if(done&&pracSoon(pracDay(x&&x.t),today)){mins+=m; doneN++;}});
 var m=(p&&p.meter)||{};
 var clear=0, carry=0;
 ((p&&p.axes)&&CHILD.forEach(function(c){
  var a=p.axes[c.nm]||{}; if((a.opp||0)>=4)clear++; if((a.held||0)>=4)carry++;}));
 return {minutes:mins, planned:plan, done:doneN,
  rituals:((p&&p.rituals)||[]).length,
  lines:+m.lines||0, ground:meterGroundCount(m),
  clear:clear, carry:carry, snaps:((p&&p.history)||[]).length};}

/* ============================================================
   INTENTION, THE GAP BETWEEN WHAT WAS SAID AND WHAT WAS DONE. Ruled 25
   September: "You either did the thing you said you were gonna do or you
   didn't, and the reason why is going to be, there's a story in there from
   the SQ somewhere in the body." And: "you can have an emotion without an
   intention." So no charge is read into this number at all. It is the
   rituals a person committed to in the window, against the ones marked done.

   WHAT IS PORTED AND WHAT IS NOT. The number is the fitted model's own
   (cq-unified.md B.1): 100 times did over said, null when nothing was said,
   over the last seven days, which is the desktop's window. The reason half
   is not: the ruling ties each broken commitment to the address it was made
   for so the story stored there is the why, and a saved ritual carries a
   seat (band) and no address. Adding one is a schema change and SOURCE
   compatibility makes that the owner's call, so broken commitments are
   returned with their seat only and nothing here claims an address. Whether
   awareness scales this or sits beside it in words is his open question 4,
   so nothing scales it. It is not yet on any surface: the product's
   existing "intention" readout is It, the band mean of the laws, and putting
   a second number under the same word before he names one is the defect
   one word per concept exists to stop.

   An entry with no done key was saved before done existed. ledgerRead reads
   it as practised, which is right for minutes on a record, but here it would
   claim a commitment kept that nobody recorded either way, so it is left out
   of both counts. The caller passes the moment, as everywhere in this file. */
var INTENT_DAYS=7;
function intentionRead(p,now){
 var today=pracDay(now||Date.now()), said=0, did=0, broken=[];
 ((p&&p.rituals)||[]).forEach(function(x){
  if(!x||x.done===undefined)return;
  var d=pracDay(x.t); if(d===null||today===null)return;
  if(today-d<0||today-d>=INTENT_DAYS)return;
  said++;
  if(x.done)did++; else broken.push({t:x.t, band:x.band||''});});
 return {said:said, did:did, days:INTENT_DAYS,
  pct:said?100*did/said:null, broken:broken};}

/* WHO THE PERSON SAYS THEY WANT TO BECOME, which is their intention, ruled
   25 December: rituals kept is kept word and not this. The avatar's own
   sentence, or the name where no sentence was given, the same two fields and
   order the Avatar page prints under "Who you want to become". Null when
   neither holds a word: nothing said is not an intention of nothing. */
function becomingRead(p){
 var av=(p&&p.avatar)||{};
 return String(av.description||'').trim()||String(av.name||'').trim()||null;}

/* THE MARKS.

   Each is a named thing, so each has an icon and a family, and the family has
   a colour that means what it means everywhere else: the seat. Three families,
   and they are the three things a person actually does here.

   Practice is what you kept up, and it sits at the root, because keeping up is
   the base everything else stands on. Ground is what you opened, at the throat,
   because opening ground is the act of saying the thing. Structure is what
   changed in the field, at the heart.

   A mark's test takes the ledger, the streak and the profile and returns true
   or false. Nothing in a test reaches outside those three. */
/* THE PRACTICE MARKS ARE THE TDD'S SLICE 0, round QS, 3 October.
   ATUNED-points-achievements-unlocks-TDD-v3.md section 3 measured four of
   these wrong and section 9.3 gives each its corrected test:
     first   counted every entry, so pressing Start and never finishing earned
             First run. It reads a ritual marked done (l.done), 21.J2's half.
     week, month, season
             read best, the strict row, so twice a week for ninety days earned
             none of them (LD3, measured). They read days practised (s.days,
             pracDays, which already skips a set-and-not-done entry), and the
             copy no longer says "in a row", because a mark that demands a row
             shames a gap (TDD 10.4, DESIGN-ladder anti design 1).
   And two of the TDD's new practice marks land with them, each a count of
   something that happened and read off the record alone:
     tracks  one ritual marked done in every track PRACTICE carries, read at
             run time so a track added later is counted without an edit here.
     back    a gap of BACK_GAP days or more between two days practised. Coming
             back is the act a streak punishes, so it is the one this names.
   Nothing new is stored. A mark's date is derived by markDays below, off the
   same record, the way the TDD's own drawer dates one (9.1). */
var BACK_GAP=14;
function pracTracks(p,today){
 var by={}, seen={};
 ((typeof PRACTICE!=='undefined'&&PRACTICE)||[]).forEach(function(x){if(x&&x.track)by[x.k]=x.track;});
 ((p&&p.rituals)||[]).forEach(function(x){
  if(!x||x.done===false||!Array.isArray(x.steps))return;
  if(today!==undefined&&!pracSoon(pracDay(x.t),today))return;
  x.steps.forEach(function(k){if(by[k])seen[by[k]]=1;});});
 var all={}; Object.keys(by).forEach(function(k){all[by[k]]=1;});
 return {done:Object.keys(seen).length, all:Object.keys(all).length};}
function pracBack(days){
 for(var i=1;i<days.length;i++)if(days[i-1]-days[i]>=BACK_GAP)return true;
 return false;}
/* the axes with a value on the record, for Nine axes */
function axesValued(p){
 var n=0, ax=(p&&p.axes)||{};
 CHILD.forEach(function(c){
  var a=ax[c.nm]||{}, said=(typeof ixGet==='function')?ixGet(p,'axes',c.nm):null;
  if(said!==null||(+a.held||0)>AXIS_BLANK||(+a.opp||0)>0)n++;});
 return n;}
/* the distinct days a story was committed on, by pracDay, and none past
   tomorrow (pracSoon), so a story and a ritual count a day the same way */
function storyDays(p,today){
 var seen={}, n=0;
 ((p&&p.story&&p.story.entries)||[]).forEach(function(e){
  var k=pracDay(e&&e.t); if(!pracSoon(k,today)||seen[k])return; seen[k]=1; n++;});
 return n;}
/* ============================================================
   EMBODIMENT, AVF-09, 5 December. The handshake of 3 December: "Achievements
   require behavioral evidence plus corresponding release or CQ movement,
   tied to the same pattern/address/law," and "planned does not equal
   completed does not equal demonstrated." So a point is embodied only when
   two things on the record meet at it:

     a behavioural row in practice.evidence that the person confirmed at the
     point: type behavioral, source user, its own words or a one tap "I did
     it", and nothing a system proposed and the person has not said yes to;
     and at least one fresh meter.unique key at that point since then, a line
     of ground released there after the person said they did the thing.

   It never reads CQ. Release alone is the Ground family's and practice alone
   is the Practice family's; only the two together at one point is this one.
   Coherence is not a mark here.

   SINCE THEN, WITHOUT A CLOCK ON THE KEYS. meter.unique holds line keys and no
   dates, so "since" is kept the one way the record can hold it: the writer
   puts the count of keys already open at that point on the evidence as its
   before, and the point is embodied once the count now is higher. A key is
   never removed except by undo, which takes the ground back and so takes the
   mark back with it, which is right.

   THE POINT IS CARRIED BY pattern_id. Evidence names an address, addr:N, and
   an address knows its seat. The writer names the point's first somatic
   address in node order, so one point is always one id; a behavioural row
   at any other address of the point counts for it the same, because the
   address's seat is the point. A fetter has no point and never counts.
   ============================================================ */
var EMB_METRIC='behavior_at_point';
/* how many line keys are open at a point, off meter.unique alone */
function embodyKeys(p,seat){
 var n=0;
 ((p&&p.meter&&p.meter.unique)||[]).forEach(function(k){
  var node=BY[+String(k).split(':')[0]]; if(node&&node.b===seat)n++;});
 return n;}
function embodyAddr(seat){
 var g=W.filter(function(n){return n.b===seat;}).map(function(n){return n.i;}).sort(function(a,b){return a-b;});
 return g.length?g[0]:null;}
/* the points embodied now, in BANDS order, each with the behavioural row
   that opened it. A row that was proposed and never confirmed is not the
   person's word and is skipped. */
function embodyRead(p){
 var ev=(p&&p.practice&&p.practice.evidence)||[], by={};
 ev.forEach(function(e){
  if(!e||e.type!=='behavioral'||e.source!=='user')return;
  if(e.src!=='known'&&e.src!=='user_confirmed')return;
  var m=/^addr:(\d{1,4})$/.exec(e.pattern_id||''), node=m&&BY[+m[1]];
  if(!node||BANDS.indexOf(node.b)<0)return;
  if(typeof e.before!=='number'||!isFinite(e.before))return;
  if(embodyKeys(p,node.b)>e.before&&!by[node.b])by[node.b]=e.id;});
 var seats=BANDS.filter(function(b){return !!by[b];});
 return {n:seats.length, seats:seats, by:by};}
/* THE BEHAVIOUR WRITER, one tap. Through practiceDo and nothing else, so the
   row crosses the same boundary every practice write does and a refusal
   leaves the record as it was. The words are optional: a tap with none
   counts in full. Refused on a worked example. Answers {ok, P, id} for the
   caller to put on the record and save, or {ok:false, err}. */
function embodyDid(p,seat,o,now){
 o=o||{};
 if(!p)return {ok:false, err:'no record'};
 if(typeof showRefuse==='function'&&showRefuse('practice',p))return {ok:false, err:'example'};
 var a=embodyAddr(seat);
 if(a===null)return {ok:false, err:'that is not one of the seven points'};
 var t=(typeof now==='string'&&!isNaN(Date.parse(now)))?now:new Date().toISOString();
 var args={source:'user', type:'behavioral', dimension:'effect', timestamp:t, pattern_id:'addr:'+a,
  metric:EMB_METRIC, before:embodyKeys(p,seat), confidence:null,
  story_t:(typeof o.story_t==='string'&&!isNaN(Date.parse(o.story_t)))?o.story_t:null};
 var words=typeof o.notes==='string'?o.notes.replace(/\s+/g,' ').trim():'';
 if(words)args.notes=words.slice(0,2000);
 var r=practiceDo(p.practice,'evidence_record',args,t);
 return r.ok?{ok:true, P:r.P, id:r.id}:{ok:false, err:r.errs.join('; ')};}
/* the earliest stamp in a list of dated rows, or null when none is dated */
function markFirstAt(rows){
 var t=null;
 (rows||[]).forEach(function(x){var v=Date.parse(x&&x.t); if(!isNaN(v)&&(t===null||v<t))t=v;});
 return t;}
/* the side quests finished, each as the day it closed */
function markQuestDone(p,kind){
 return questRuns(p).filter(function(r){var d=questRunDef(r); return !!d&&d.kind===kind&&questState(r).status==='completed';})
  .map(function(r){return {t:questState(r).endedAt};});}
/* a release run from the Field, as the dated first the run writes (ui/release.js) */
var FIELD_FIRST='from:field';
/* THE SEVEN CENTRES A RELEASE HAS OPENED, off the same ground the points and
   First release read: each open line names its address and the address its
   seat. at is the day the last of the seven was first opened, and null on an
   older record that cannot say. */
function centresAt(p){
 var m=(p&&p.meter)||{}, open={}, when={};
 (m.unique||[]).forEach(function(k){var n=BY[+String(k).split(':')[0]]; if(n)open[n.b]=1;});
 (m.firsts||[]).forEach(function(f){
  var a=f&&/^addr:(\d+)$/.exec(f.k), n=a&&BY[+a[1]], t=n?Date.parse(f.t):NaN;
  if(!isNaN(t)&&(when[n.b]===undefined||t<when[n.b]))when[n.b]=t;});
 var all=BANDS.every(function(b){return open[b];}), dated=BANDS.every(function(b){return when[b]!==undefined;});
 return {all:all, at:all&&dated?Math.max.apply(null,BANDS.map(function(b){return when[b];})):null};}
var MARKS=[
 /* practice */
 {k:'first', fam:'Practice', b:'Root', nm:'First run',
  to:'Mark one ritual done.',
  d:'You marked one ritual done. The instrument is no longer a thing you are reading about.',
  ic:'M12 21V6 M7 11l5-5 5 5',
  t:function(l){return l.done>=1;}},
 {k:'days3', draft:true, fam:'Practice', b:'Root', nm:'Three days',
  to:'Practice on three days. They do not need to be in a row.',
  d:'Three days of practice on the record.',
  ic:'M4 6h16v14H4z M4 11h16 M8 3v4 M16 3v4 M8 15h8',
  t:function(l,s){return s.days>=3;}},
 {k:'rit5', draft:true, fam:'Practice', b:'Root', nm:'Five rituals',
  to:'Mark five rituals done.',
  d:'Five rituals marked done.',
  ic:'M12 3a9 9 0 100 18 9 9 0 100-18 M8 12l3 3 5-6',
  t:function(l){return l.done>=5;}},
 {k:'rit10', draft:true, fam:'Practice', b:'Root', nm:'Ten rituals',
  to:'Mark ten rituals done.',
  d:'Ten rituals marked done.',
  ic:'M12 3a9 9 0 100 18 9 9 0 100-18 M9 8v8 M15 8v8',
  t:function(l){return l.done>=10;}},
 {k:'rit25', draft:true, fam:'Practice', b:'Root', nm:'Twenty five rituals',
  to:'Mark twenty five rituals done.',
  d:'Twenty five rituals marked done.',
  ic:'M12 3a9 9 0 100 18 9 9 0 100-18 M8 8h8v8H8z',
  t:function(l){return l.done>=25;}},
 {k:'rit50', draft:true, fam:'Practice', b:'Root', nm:'Fifty rituals',
  to:'Mark fifty rituals done.',
  d:'Fifty rituals marked done.',
  ic:'M12 3a9 9 0 100 18 9 9 0 100-18 M12 7l5 9H7z',
  t:function(l){return l.done>=50;}},
 {k:'rit100', draft:true, fam:'Practice', b:'Root', nm:'One hundred rituals',
  to:'Mark one hundred rituals done.',
  d:'One hundred rituals marked done.',
  ic:'M12 3a9 9 0 100 18 9 9 0 100-18 M12 7v10 M7 12h10',
  t:function(l){return l.done>=100;}},
 {k:'week', fam:'Practice', b:'Root', nm:'Seven days',
  to:'Practice on seven days. They do not need to be in a row.',
  d:'Seven days of practice on the record. This is where it stops being a decision each morning.',
  ic:'M4 6h16v14H4z M4 11h16 M8 3v4 M16 3v4',
  t:function(l,s){return s.days>=7;}},
 {k:'days14', draft:true, fam:'Practice', b:'Root', nm:'Fourteen days',
  to:'Practice on fourteen days. They do not need to be in a row.',
  d:'Fourteen days of practice on the record.',
  ic:'M4 6h16v14H4z M4 11h16 M8 3v4 M16 3v4 M8 15h8 M8 18h8',
  t:function(l,s){return s.days>=14;}},
 {k:'month', fam:'Practice', b:'Root', nm:'Thirty days',
  to:'Practice on thirty days. They do not need to be in a row.',
  d:'Thirty days of practice on the record. The nervous system has had long enough to believe you.',
  ic:'M4 6h16v14H4z M4 11h16 M8 3v4 M16 3v4 M9 15l2 2 4-4',
  t:function(l,s){return s.days>=30;}},
 {k:'days60', draft:true, fam:'Practice', b:'Root', nm:'Sixty days',
  to:'Practice on sixty days. They do not need to be in a row.',
  d:'Sixty days of practice on the record.',
  ic:'M4 6h16v14H4z M4 11h16 M8 3v4 M16 3v4 M9 14l6 5 M15 14l-6 5',
  t:function(l,s){return s.days>=60;}},
 {k:'season', fam:'Practice', b:'Root', nm:'Ninety days',
  to:'Practice on ninety days. They do not need to be in a row.',
  d:'Ninety days of practice on the record. Nothing about this is a beginner number.',
  ic:'M12 3a9 9 0 109 9 M12 3v9h9 M12 12l5 5',
  t:function(l,s){return s.days>=90;}},
 {k:'hour', fam:'Practice', b:'Root', nm:'Sixty minutes',
  to:'Put sixty minutes of practice on the record, spread any way you like.',
  d:'An hour of practice on the record, however it was spread.',
  ic:'M12 3a9 9 0 100 18 9 9 0 100-18 M12 7v5l4 2',
  t:function(l){return l.minutes>=60;}},
 {k:'tracks', fam:'Practice', b:'Root', nm:'Every track run',
  to:'Mark a ritual done in every track the practice library carries.',
  d:'A ritual marked done in every track the practice library carries.',
  ic:'M12 3v18 M3 12h18 M6 6l12 12',
  t:function(l,s,p){var t=pracTracks(p,s.today); return t.all>0&&t.done>=t.all;}},
 {k:'back', fam:'Practice', b:'Root', nm:'Came back',
  /* NO to LINE, SO IT IS NEVER THE NEXT MARK. What it takes is two weeks
     away, and a goal that asks for an absence names one, which DESIGN-ladder
     anti design 5 rules out. It is earned on the way back and named then. */
  to:null,
  d:'Two weeks or more away, then a day of practice. Coming back is the practice too.',
  ic:'M9 5L4 10l5 5 M4 10h10a5 5 0 010 10h-4',
  t:function(l,s,p){return pracBack(pracDaysAt(p,s.today));}},
 /* ground */
 /* THE FIRST RELEASE, 24 December. Finishing one was the biggest thing a new
    person did and nothing named it: the nearest marks were Ten addresses and
    First clearing. A DRAFT NAME, draft:true, because naming is the owner's
    (FIRST-SESSION, lane 1); the key is identity and stays when he renames it.
    It reads the ground a release opened, the record address.first is paid off
    (engine/progress.js), so a run stopped early counts for the lines it said:
    the record keeps no mark of a run that was cut short, and the person was
    told to stop whenever they like. */
 {k:'released', draft:true, fam:'Ground', b:'Throat', nm:'First release',
  to:'Run one release. Stop whenever you like.',
  d:'You ran your first release, at your own pace.',
  ic:'M7 17a5 5 0 0110 0 M9 12.5V8 M12 11.5V6 M15 12.5V8',
  on:function(p){return markFirstAt(((p&&p.meter&&p.meter.firsts)||[]).filter(function(f){return f&&/^addr:/.test(f.k);}));},
  t:function(l){return l.ground>=1;}},
 /* A FETTER RELEASED IS ONE ADDRESS OF IT FINISHED IN A RELEASE, his ladder
    of 1 to 100 (26 December). That is the count the address marks already
    read, so it is one ladder and not two: 1, 10 and 50 stood, and 5, 25 and
    100 are the team's pick of the rungs between, names drafts */
 {k:'five', draft:true, fam:'Ground', b:'Throat', nm:'Five addresses',
  to:'Open five different addresses with a release.',
  d:'Five different addresses opened by release.',
  ic:'M12 5v14 M5 12h14 M6 6h2 M16 6h2 M6 18h2 M16 18h2',
  t:function(l){return l.ground>=5;}},
 {k:'ten', fam:'Ground', b:'Throat', nm:'Ten addresses',
  to:'Open ten different addresses with a release. An address is one exact place in your body.',
  d:'Ten distinct addresses opened. Not ten runs. Ten places.',
  ic:'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z',
  t:function(l){return l.ground>=10;}},
 {k:'quarter', draft:true, fam:'Ground', b:'Throat', nm:'Twenty five addresses',
  to:'Open twenty five different addresses with a release.',
  d:'Twenty five different addresses opened by release.',
  ic:'M3 3h18v18H3z M3 12h18 M12 3v18',
  t:function(l){return l.ground>=25;}},
 {k:'fifty', fam:'Ground', b:'Throat', nm:'Fifty addresses',
  to:'Open fifty different addresses with a release.',
  d:'Fifty. Close to half your addresses have been opened at least once.',
  ic:'M3 12h18 M3 7h18 M3 17h18 M7 3v18 M17 3v18',
  t:function(l){return l.ground>=50;}},
 {k:'hundred', draft:true, fam:'Ground', b:'Throat', nm:'One hundred addresses',
  to:'Open one hundred different addresses with a release.',
  d:'One hundred different addresses opened by release. Nearly the whole body.',
  ic:'M12 2a10 10 0 100 20 10 10 0 100-20 M12 6a6 6 0 100 12 6 6 0 100-12 M12 10a2 2 0 100 4 2 2 0 100-4',
  t:function(l){return l.ground>=100;}},
 /* A FINISHED SIDE QUEST LEFT NO MARK ANYWHERE, 26 December. A main quest
    rings its archetypes; a side quest closed and the page said nothing. It
    completes only when its pattern stops forming, so the mark is the
    engine's own word for it. Draft name */
 /* and a main quest had only its archetypes' rings, with no badge to open */
 {k:'mainquest', draft:true, fam:'Ground', b:'Throat', nm:'First main quest',
  to:'Finish one main quest.',
  d:'You finished a main quest.',
  ic:'M3 20l7-11 4 6 3-4 4 9z M17 11V3 M17 3h5l-2 2.5 2 2.5h-5',
  on:function(p){return markFirstAt(markQuestDone(p,'main'));},
  t:function(l,s,p){return markQuestDone(p,'main').length>0;}},
 {k:'sidequest', draft:true, fam:'Ground', b:'Throat', nm:'First side quest',
  to:'Finish one side quest.',
  d:'You finished a side quest.',
  ic:'M6 21V4 M6 5h11l-3 4 3 4H6 M14 18l2 2 4-4',
  on:function(p){return markFirstAt(markQuestDone(p,'side'));},
  t:function(l,s,p){return markQuestDone(p,'side').length>0;}},
 /* HOW THE BODY AND THE FIELD COUNT, 25 December. He asked on 24 December how
    those two pages feed achievements, and nothing did. The Body page's is a
    release at every one of its seven centres, wherever it was started. The
    Field's is a release a person started there and ran. Neither is ever given
    for opening a page or looking at one, and neither pays a point: the places
    a release opens already do (engine/progress.js). DRAFT NAMES, his to give. */
 {k:'centres', draft:true, fam:'Ground', b:'Throat', nm:'All seven centers',
  to:'Release at least once at each of the seven centers, root to crown.',
  d:'You have released at least once at each of the seven centers, root to crown.',
  ic:'M12 2.5v1 M12 5.7v1 M12 8.9v1 M12 12a1.6 1.6 0 100 3.2 1.6 1.6 0 000-3.2 M12 17.3v1 M12 20.5v1 M7 4a13 13 0 000 16 M17 4a13 13 0 010 16',
  on:function(p){return centresAt(p).at;},
  t:function(l,s,p){return centresAt(p).all;}},
 {k:'field', draft:true, fam:'Ground', b:'Throat', nm:'From the Field',
  to:'Pick a point on the Field and run its release. Stop whenever you like.',
  d:'You picked a point on the Field and ran its release.',
  ic:'M12 3a9 9 0 100 18 9 9 0 100-18 M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7 M18.4 5.6l2.6-2.6',
  on:function(p){return markFirstAt(((p&&p.meter&&p.meter.firsts)||[]).filter(function(f){return f&&f.k===FIELD_FIRST;}));},
  t:function(l,s,p){return ((p&&p.meter&&p.meter.firsts)||[]).some(function(f){return f&&f.k===FIELD_FIRST;});}},
 /* ONE MORNING FINISHED, 25 December (engine/morning.js). A DRAFT NAME, his to
    give. It reads the dated mornings the run writes when it ends, so a run
    stopped early or a save refused is never one. With the releases and not the
    practices, because a morning is one and is dated off its own row. */
 {k:'morning', draft:true, fam:'Ground', b:'Throat', nm:'First morning',
  to:'Finish one morning on the Ritual page. Three minutes is enough.',
  d:'You finished your first morning, start to end.',
  ic:'M3 18h18 M7 18a5 5 0 0110 0 M12 6v3 M5 10.5l1.8 1.8 M19 10.5l-1.8 1.8',
  on:function(p){return markFirstAt(mornRows(p));},
  t:function(l,s,p){return mornDays(p)>=1;}},
 {k:'told', fam:'Ground', b:'Throat', nm:'First story',
  to:'Write one story of something that happened, in your own words.',
  d:'You told it something true and let it read the charge out of that.',
  ic:'M4 5h16v11H8l-4 4z',
  /* on is the moment it happened, when the record holds it (achMarkSource,
     engine/achieve.js), so the receipt carries that day and never a guess */
  on:function(p){return markFirstAt((p&&p.story&&p.story.entries)||[]);},
  t:function(l,s,p){return !!(p&&p.story&&(p.story.entries||[]).length);}},
 {k:'kept', fam:'Ground', b:'Throat', nm:'Ten stories',
  to:'Write a story on ten different days.',
  d:'Stories on ten different days. The field is being read from your own words and not from a form.',
  ic:'M4 5h16v11H8l-4 4z M8 9h8 M8 12h5',
  /* TEN ENTRIES WAS TEN MINUTES OF TYPING. Ten entries committed in one
     minute earned "Ten told", measured on f7188cba, which is volume in one
     sitting and not ten stories told over a life. Ten distinct days with an
     entry, TDD v3 9.3 and LD4, the day counted by the rule the streak uses. */
  t:function(l,s,p){return storyDays(p,s.today)>=10;}},
 {k:'told30', draft:true, fam:'Ground', b:'Throat', nm:'Thirty stories',
  to:'Write a story on thirty different days.',
  d:'Stories on thirty different days.',
  ic:'M4 5h16v11H8l-4 4z M8 9h8 M8 12h8 M16 9v3',
  t:function(l,s,p){return storyDays(p,s.today)>=30;}},
 {k:'told50', draft:true, fam:'Ground', b:'Throat', nm:'Fifty stories',
  to:'Write a story on fifty different days.',
  d:'Stories on fifty different days.',
  ic:'M4 5h16v11H8l-4 4z M8 9l4 3 4-3',
  t:function(l,s,p){return storyDays(p,s.today)>=50;}},
 {k:'told100', draft:true, fam:'Ground', b:'Throat', nm:'One hundred stories',
  to:'Write a story on one hundred different days.',
  d:'Stories on one hundred different days.',
  ic:'M4 5h16v11H8l-4 4z M12 7v7 M8 10.5h8',
  t:function(l,s,p){return storyDays(p,s.today)>=100;}},
 /* structure */
 {k:'nine', fam:'Structure', b:'Heart', nm:'Nine axes',
  to:'Answer the question for each of the nine axes in the intake. An axis is a feeling and its opposite.',
  d:'Each of the nine axes, a feeling and its opposite, has a value on your record. None is left empty.',
  ic:'M5 5h14v14H5z M5 10h14 M5 15h14 M10 5v14 M15 5v14',
  /* THE TEST COUNTED AXES AT FOUR OR MORE, ON EITHER SIDE. clear+carry>=9 let
     one axis count twice and never saw a value under four, so nine axes
     entered at 2 did not earn it and five at 5 on both sides with four at 2
     did, measured on f7188cba, under words that said every one of the nine
     had a value. It reads what the words say now (TDD v3 9.3, LD4): an axis
     has a value when the person answered its intake question, which records
     an answer of 0 as an answer, or when it carries charge or an opposite
     off the blank (AXIS_BLANK), from a story, a seed or a release. The words
     say "on your record" and not "you entered", because a story puts charge
     on an axis the person never set by hand. */
  t:function(l,s,p){return axesValued(p)>=CHILD.length;}},
 {k:'laws', fam:'Structure', b:'Heart', nm:'Laws measured',
  to:'Answer every question in the intake.',
  d:'The intake is complete, so integrity is measured rather than assumed.',
  ic:'M12 4v4 M4 8h16 M4 8l-2 5h4z M20 8l-2 5h4z',
  t:function(l,s,p){return !!(p&&p.intake&&p.intake.completedAt);}},
 {k:'stated', fam:'Structure', b:'Heart', nm:'Blueprint stated',
  to:'Name your four letter type.',
  d:'You named your type, and the field carries that until you move it.',
  ic:'M4 20V8l8-5 8 5v12 M9 20v-7h6v7',
  t:function(l,s,p){return !!(p&&p.seed);}},
 {k:'aimed', fam:'Structure', b:'Heart', nm:'Purpose set',
  to:'Place your six values on the Avatar page.',
  d:'Six values placed. The compass has something to point at.',
  ic:'M12 3a9 9 0 100 18 9 9 0 100-18 M12 8l3 8-3-2-3 2z',
  t:function(l,s,p){return !!(p&&p.purpose&&purposeReady&&purposeReady(p.purpose));}},
 {k:'turned', fam:'Structure', b:'Heart', nm:'First clearing',
  /* THESE TWO COUNT AXES AND SAID ADDRESSES. ledgerRead's clear is a count
     over CHILD, the nine axes, and an address is one of the 112 places on
     the body map, so "An address that was carrying" and "Five addresses
     holding the opposite" named a unit neither test reads. The Compass
     ledger row over the same count was corrected to axes for this reason and
     these were not (fact map L10). One word per concept: the count is axes,
     and installed is the ledger's own word for an opposite at four or more.
     The keys do not change, because a key is identity. */
  to:'Install the opposite on one of the nine axes. Each release builds it up.',
  d:'One of the nine axes has its opposite installed. An axis is a feeling and its opposite.',
  ic:'M4 12a8 8 0 1116 0 8 8 0 01-16 0 M8 12l3 3 5-6',
  t:function(l){return l.clear>=1;}},
 {k:'seat', fam:'Structure', b:'Heart', nm:'Five clear',
  to:'Install the opposite on five axes.',
  d:'Five axes have their opposite installed. That is structure, not a good day.',
  ic:'M4 12a8 8 0 1116 0 8 8 0 01-16 0 M12 4v16 M4 12h16',
  t:function(l){return l.clear>=5;}},
 /* the record itself */
 {k:'watched', fam:'Structure', b:'Heart', nm:'Ten snapshots',
  to:'Keep ten readings on file. Each story and each release saves one.',
  d:'Ten readings on file, so the movement is yours to see and not to recall.',
  ic:'M3 17l5-6 4 4 3-4 6 6 M3 5h18v14H3z',
  t:function(l){return l.snaps>=10;}},
 /* embodiment, AVF-09: embodyRead above says what counts. Seated at the
    Crown, the team's pick: embody is the last of the loop's four and the
    Crown the last of the seven the Avatar walks. */
 {k:'body1', fam:'Embodiment', b:'Crown', nm:'First point embodied',
  to:'Do the thing you are becoming at one of your points, tap I did it, then release there.',
  d:'At one point you did what you are becoming, said so, and released ground there after.',
  ic:'M12 3a3 3 0 100 6 3 3 0 100-6 M12 9v7 M8 21l4-5 4 5 M7 12h10',
  t:function(l,s,p){return embodyRead(p).n>=1;}},
 {k:'body3', fam:'Embodiment', b:'Crown', nm:'Three points embodied',
  to:'Do the same at three different points.',
  d:'Three points where you did it, said so, and released ground there after.',
  ic:'M12 3a3 3 0 100 6 3 3 0 100-6 M12 9v7 M8 21l4-5 4 5 M4 13h3 M17 13h3',
  t:function(l,s,p){return embodyRead(p).n>=3;}},
 {k:'body7', fam:'Embodiment', b:'Crown', nm:'Every point embodied',
  to:'Do the same at all seven points, root to crown.',
  d:'All seven points, root to crown: you did it, said so, and released ground there after.',
  ic:'M12 2v20 M8 5h8 M7 8h10 M8 11h8 M7 14h10 M8 17h8 M9 20h6',
  t:function(l,s,p){return embodyRead(p).n>=BANDS.length;}}];

/* WHAT IS EARNED, AND WHAT IS NEXT. Never how many of how many.

   next is one mark: the nearest unearned one in the family the person is
   already furthest into, because the useful next thing is the one adjacent to
   what they are doing. Everything past it is deliberately not returned, so no
   caller can render a checklist of a person's unfinished self. */
/* THE NEXT MARK WAS PRINTED IN THE PAST TENSE. Both surfaces that name it,
   the Compass and the Ritual page's Ongoing goal, printed its d line, which is
   written for a mark already held: a blank record read "First run. You marked
   one ritual done." and one done ritual read "Seven days. Seven days of
   practice on the record." Measured on f7188cba. A mark carries two lines
   now: d, what it means once held, and to, what it takes, and the next mark
   is printed with to. A mark with no to is never offered as the next one. */
function ladderRead(p,now){
 var l=ledgerRead(p,now), s=streakRead(p,now), got=[], left=[];
 MARKS.forEach(function(m){
  var ok=false; try{ok=!!m.t(l,s,p);}catch(e){ok=false;}
  /* A MARK EARNED STAYS EARNED, 6 December (ca-15, engine/achieve.js). A
     state mark was read off the record each time and went dark when its
     axis fell back; the save that finds a mark true now writes its receipt,
     and a receipt counts as earned whatever the test reads today. */
  if(!ok&&typeof achHas==='function'&&achHas(p,'mark:'+m.k))ok=true;
  (ok?got:left).push(m);});
 var by={}; got.forEach(function(m){by[m.fam]=(by[m.fam]||0)+1;});
 var lead=null, best=-1;
 left.forEach(function(m){if(!m.to)return; var n=by[m.fam]||0; if(n>best){best=n; lead=m;}});
 return {earned:got, next:lead, ledger:l, streak:s};}

/* WHEN A PRACTICE MARK BECAME TRUE, round QS. The TDD dates every mark with
   the moment it first became true (9.1) and stores it; storing is a schema
   change and the schema is the owner's call (CLAUDE.md, Schema v2), so this
   derives the date instead, off the same record the test reads. It walks the
   practised days oldest first and returns the day key on which each earned
   practice mark's line was crossed. Only the practice family is dated: every
   one of its tests is a count of days or minutes that only rises, so the day
   it crossed is a fact of the record. A state mark (First clearing) can fall
   and rise again, and a date for it would be a guess, so it is left undated.

   An entry deleted later moves a date, which is right: the date says which
   day on the record now carries the mark, and the record is the person's. */
function markDays(p,now){
 var L=ladderRead(p,now), want={}, out={};
 L.earned.forEach(function(m){if(m.fam==='Practice')want[m.k]=1;});
 var today=pracDay(now||Date.now()), by={}, tr={}, all={};
 ((typeof PRACTICE!=='undefined'&&PRACTICE)||[]).forEach(function(x){if(x&&x.track){tr[x.k]=x.track; all[x.track]=1;}});
 var nAll=Object.keys(all).length;
 ((p&&p.rituals)||[]).forEach(function(x){
  if(!x||x.done===false)return;
  var d=pracDay(x.t); if(d===null||(today!==null&&d>today+1))return;
  var e=by[d]=by[d]||{min:0, tracks:{}, n:0};
  e.n++;
  e.min+=(+x.min)||0;
  (Array.isArray(x.steps)?x.steps:[]).forEach(function(k){if(tr[k])e.tracks[tr[k]]=1;});});
 var days=Object.keys(by).map(Number).sort(function(a,b){return a-b;});
 var n=0, mins=0, seen={}, last=null, rows=0;
 var at=function(k,d){if(want[k]&&out[k]===undefined)out[k]=d;};
 days.forEach(function(d){
  n++; mins+=by[d].min; rows+=by[d].n;
  [3,14,60].forEach(function(x){if(n>=x)at('days'+x,d);});
  [5,10,25,50,100].forEach(function(x){if(rows>=x)at('rit'+x,d);});
  Object.keys(by[d].tracks).forEach(function(t){seen[t]=1;});
  at('first',d);
  if(n>=7)at('week',d); if(n>=30)at('month',d); if(n>=90)at('season',d);
  if(mins>=60)at('hour',d);
  if(nAll&&Object.keys(seen).length>=nAll)at('tracks',d);
  if(last!==null&&d-last>=BACK_GAP)at('back',d);
  last=d;});
 return out;}

/* ============================================================
   COHERENCE OVER TIME. The series behind the graph.

   Every snapshot already carries an ISO stamp and a coherence, so the record
   is a time series and nothing on any surface was drawing it. Ruled: the span
   buttons become a graph, and the graph opens Summary.

   AN EMPTY SPAN SAYS EMPTY. A graph drawn from one point is a flat line, and a
   flat line is a claim: nothing changed. One reading is not a flat line, it is
   one reading, and the read says which so the renderer can say so too.
   ============================================================ */
var SPANS=[{k:'day',nm:'Day',d:1},{k:'week',nm:'Week',d:7},
 {k:'month',nm:'Month',d:30},{k:'quarter',nm:'Quarter',d:90},
 {k:'year',nm:'Year',d:365},{k:'five',nm:'Five years',d:1826}];
function spanOf(k){for(var i=0;i<SPANS.length;i++)if(SPANS[i].k===k)return SPANS[i];
 return SPANS[3];}
function seriesRead(p,spanKey,now){
 var sp=spanOf(spanKey), t1=(now===undefined?Date.now():now);
 var t0=t1-sp.d*86400000;
 var hist=(p&&p.history)||[];
 var pts=[];
 for(var i=0;i<hist.length;i++){
  var s=hist[i];
  if(!s||typeof s.cq!=='number')continue;
  var ms=Date.parse(s.t);
  if(!(ms>=t0&&ms<=t1))continue;
  /* ig is the row's integrity, snapshot()'s ig, and never jq, the overshoot
     figure, which it read until 5 November and which runs roughly opposite.
     A row from before ig was recorded reads null, and sumIg leaves it out. */
  pts.push({ms:ms, cq:s.cq, ig:(typeof s.ig==='number'?s.ig:null)});}
 pts.sort(function(a,b){return a.ms-b.ms;});
 /* WHAT THE SPAN CAN AND CANNOT SAY. Nothing at all is one state, one reading
    is a second, and two or more is a line. They read differently and a caller
    that cannot tell them apart will draw a flat line for a single point. */
 var st = !pts.length ? 'none' : (pts.length===1 ? 'one' : 'line');
 var lo=null, hi=null, first=null, last=null;
 if(pts.length){
  lo=hi=pts[0].cq; first=pts[0].cq; last=pts[pts.length-1].cq;
  for(var j=0;j<pts.length;j++){
   if(pts[j].cq<lo)lo=pts[j].cq;
   if(pts[j].cq>hi)hi=pts[j].cq;}}
 return {span:sp, state:st, pts:pts, n:pts.length,
  lo:lo, hi:hi, first:first, last:last,
  /* direction is only a claim when there are two ends to compare */
  dir: st==='line' ? (last>first?'up':(last<first?'down':'level')) : null,
  t0:t0, t1:t1};}

/* ============================================================
   THE REMINDER, accounts-push, 19 November. An in-app pop-up and not a phone
   push, which was already ruled: a push reaches a closed app, needs a service
   worker and a server that knows a device, and this file has neither. So it
   can only speak while the app is open, and it reads only what the device
   already holds: the days a ritual was marked done, through pracDays, the
   same list the streak counts.

   WHAT TRIGGERS IT WAS OPEN, AND IS DEFAULTED HERE, not ruled: a missed day,
   not a set time. A set time needs a clock a person sets and somewhere on the
   record to keep it, which is a schema change and his call. A missed day
   needs nothing new: a whole day ended with no ritual marked done. gap is
   streakRead's own, today less the last day practised, so 1 is yesterday,
   which is not missed yet, because a streak does not break at midnight
   either. 2 or more is a full day gone by. If he picks a set time this is the
   one function that changes.

   A person who has never marked a ritual done is never reminded: nothing was
   missed, and a reminder to someone who has not started is a nag about a
   habit they never took on. shown is the day key it was last shown on, so it
   speaks once a day at most. The caller passes the moment, as everywhere in
   this file. */
var REMIND_GAP=2;
function remindDue(p,now,shown){
 var s=streakRead(p,now);
 if(!s.days||s.today===null||s.last===null)return null;
 if(s.gap<REMIND_GAP)return null;
 if(shown===s.today)return null;
 return {last:s.last, gap:s.gap, today:s.today};}

/* ============================================================
   ALWAYS KEEP THE HIGHER NUMBER, accounts-badges, 19 November.

   The defect, in ui/auth.js authProfileSync as it stands, switched off: a
   remote profile whose updated stamp is newer replaces the local one whole,
   through profileSyncImport. A badge here is not stored, it is read off the
   record (ladderRead), so a phone that last synced a week ago, then had one
   story typed into it, carries the newer stamp and the shorter ritual list,
   and the pull would take a laptop's Thirty days and Sixty minutes back to
   whatever the phone held. Nobody erased a badge. The record it was read off
   was replaced, silently, which is worse.

   The fix keeps the two tallies a badge counts that are tallies of acts:
     rituals       every entry on either side, one copy of each. An entry is
                   the same entry when its day stamp, length and steps agree;
                   where one side has it marked done and the other does not,
                   done is kept, because done is the higher number.
     meter         unique, the ground opened, is the union of both lists, and
                   lines is the larger of the two counts.
   Both can only go up under this, so no practice or ground mark that either
   side had earned from them is lost. The price is named: an entry deleted on
   one device comes back from the other. Under "only ever up" that is correct.

   WHAT IT DOES NOT MERGE, and why. Stories, readings, the intake and the axes
   feed marks too (First story, Ten stories, Ten snapshots, Laws measured, Nine
   axes, the clearings), but those are the record itself and not a tally of
   acts, and which side wins a conflict over them is the record sync rule he
   has not picked yet (newest wins, biggest wins, or ask). So this does not
   decide it. Any mark the stored side holds that the kept profile would not
   is returned in lost, by key, and the caller must not adopt kept while lost
   is not empty. That is the safeguard: a lower incoming record never
   silently overwrites a higher one. It is held instead, and said.

   Pure: neither argument is changed, kept is a copy. Sync went on 21
   November (PROFILE_SYNC_ENABLED, ui/auth.js), behind the person's own yes,
   and every pull reads this first; tests/engine.js 27e holds it, and
   syncAtRisk below covers the stories and snapshots it cannot. */
function ladderRitKey(x){
 return String(x&&x.t)+'|'+((x&&+x.min)||0)+'|'+((x&&Array.isArray(x.steps))?x.steps.join(','):'');}
/* an entry with no done key predates the field and ledgerRead reads it as
   practised, so it ranks with done; only done===false ranks below */
function ladderRitDone(x){return !!x&&x.done!==false;}
function ladderKeep(had,came,now){
 var h=(had&&typeof had==='object')?had:{}, kept;
 /* ONE JOIN FOR TABS AND FOR DEVICES, 24 December (recJoin, engine/join.js).
    This carried the rituals, the ground and the receipts and nothing else, so
    a pull still took off every challenge day, plan and point the incoming
    copy lacked. There is no base here, so a row either side holds is kept.

    The stories and the snapshots stay the incoming copy's: two devices' axes
    do not add without a base, so a story carried over would be words with no
    weight. syncAtRisk below counts them and the caller holds the pull. */
 if(came&&typeof came==='object'&&typeof h.id==='string'&&h.id===came.id){
  kept=recJoin(h,came,null);
  ['story','history'].forEach(function(k){if(came[k]===undefined)delete kept[k]; else kept[k]=jnCopy(came[k]);});
 }else{
  /* another id is another record, opened beside this one and not over it, so
     only the tallies of acts cross, as they always have */
  kept=jnCopy(came||{});
  ['rituals','meter','achieve'].forEach(function(k){
   var v=jnVal(jnCopy(h[k]),kept[k],undefined,JN_TREE.kids[k],{base:false, late:'theirs'});
   if(v!==undefined)kept[k]=jnCopy(v);});}
 var was={}, lost=[];
 ladderRead(had,now).earned.forEach(function(m){was[m.k]=1;});
 var got={}; ladderRead(kept,now).earned.forEach(function(m){got[m.k]=1;});
 Object.keys(was).forEach(function(k){if(!got[k])lost.push(k);});
 return {kept:kept, lost:lost};}

/* ============================================================
   WHAT A PULL WOULD ERASE THAT NO MARK COUNTS, 21 November, the day sync
   went on. ladderKeep above holds a pull whose incoming record would cost a
   mark, and that was the only guard. It is not enough: a laptop with three
   stories and a phone with two different ones both hold First story, so lost
   came back empty and the phone's record replaced the laptop's whole, and
   the laptop's three stories went with it, silently. A story is the record,
   not a tally, so it cannot be unioned the way a ritual is (its charge is
   already applied to the axes it was read into, and two sets of axes do not
   add). What can be done is to see it and say it.

   So this counts the entries the first side holds that the second does not:
   stories, by their stamp and their words, and snapshots, by their stamp,
   because those are the two things a person wrote or saved that only ever
   accumulate. A copy is matched once, so two identical entries on one side
   are two. The caller does not adopt the second side while either count is
   above nought, and says what it found, the rule ladderKeep's lost carries.
   Pure, and neither side is changed. */
function syncAtRisk(had,came){
 var lack=function(a,b,k){
  var seen={};
  (Array.isArray(b)?b:[]).forEach(function(e){var x=k(e); seen[x]=(seen[x]||0)+1;});
  var n=0;
  (Array.isArray(a)?a:[]).forEach(function(e){var x=k(e); if(seen[x])seen[x]--; else n++;});
  return n;};
 var said=function(e){return String(e&&e.t)+'|'+String(e&&e.text);};
 var at=function(e){return String(e&&e.t);};
 var st=function(p){return (p&&p.story&&p.story.entries)||[];};
 var hi=function(p){return (p&&p.history)||[];};
 return {stories:lack(st(had),st(came),said), snaps:lack(hi(had),hi(came),at)};}
function syncAtRiskAny(r){return !!r&&(r.stories>0||r.snaps>0);}
