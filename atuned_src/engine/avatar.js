/* ============================================================
   THE AVATAR, THE PURPOSE MAP AND THE BOUNDARY.

   The becoming half. Release empties an address and replace fills
   it, and neither says what the person is filling it toward.

   Ported from the original Atuned build, not rebuilt. The owner's
   own sentence governs it: "one side is who the person is at their
   best, the other is who they are not. The app never rules on
   whether an attribute is a real edge or a saboteur wearing a
   virtue. That depends on where they are in their growth, and it
   is the thing they revise upward as they climb."

   Host free. The resolver and the seat weights come in as
   arguments, so nothing here reaches for a document or a store.
   ============================================================ */
const AV_MONTH=30*24*3600*1000;
/* ============================================================
   THE BECOMING SLICES S1 AND S2, round RB. ATUNED-becoming-system-TDD.md,
   audited in BECOMING-AUDIT.md, whose section 11 orders the build. His words
   at round RB: "The avatar page has a new TDD. It doesn't look like it was
   ever updated or touched." It had not been: none of S1 to S4 was built.

   S1. What the Avatar page writes now travels with the record. The archetype
   ratings (arch), the weight each pair was written against (load0) and the
   tags a person put on or took off (tags) lived under their own key in the
   browser beside the record, so an export dropped them and another device
   never saw them (R08). They are fields of the avatar now. The daily rule
   stays beside the record until S7 makes it a ritual step, as the audit says.
   movedAt says when the old key was read across, once, so a person who then
   takes every rating off does not have them read back in on the next paint.

   S2. Identity and bookkeeping the document's section 6.2 asks for: a name,
   a title and a description the person writes; a version that moves only when
   the person says they revised it; a status, draft, active or archived, which
   is a declared fact (R06: evolving and integrated are readings and are never
   stored); and an id on every pair, so a weight is kept against the pair and
   not against its words, which changed meaning every time a word was fixed.

   All additive inside schema version 2, the house's own precedent for the
   practice objects and the bank of days: an older record has none of these
   and is filled from this blank.
   ============================================================ */
const AV_STATUS=['draft','active','archived'];
/* the caps on what a person writes, one place, read by the boundary and the
   surface alike so the field and the refusal agree about the number */
/* WHO IS BEING RELEASED HAS A NAME TOO, AVS3, 17 November. His words, 20
   September: "Who is the person I'm releasing, right side, who's the person
   I'm becoming. And you should be able to edit that and modify it." The
   becoming half had a name, a title and a sentence since round RB; the
   releasing half had per seat lines and nothing that said who they add up to,
   so the left of his left and right had no person on it. shedName and
   shedDescription are that person, capped the same as the becoming name and
   sentence so the two sides of the page refuse at the same length. */
const AV_CAP={name:60, title:80, description:280, tag:60, tags:60, shedName:60, shedDescription:280, sub:140, subs:12};
/* WARRIOR, CREATOR, LEADER, 1 January 2027: what a person keeps, takes off and writes for each (avmSheet, ui/avmenu.js).
   off is the kit's own lines they took off, by name; the other four are their own words */
const AV_SUB_K=['Warrior','Creator','Leader'], AV_SUB_F=['be','rel','goals','sets'], AV_SUB_OFF=['gift','truth','shadow','belief'];
function avatarBlank(){
 return {built:false, at:null, reviewedAt:null, pairs:[],
  name:'', title:'', description:'', version:1, status:'draft',
  shedName:'', shedDescription:'',
  arch:{}, load0:{}, tags:{}, subs:{}, movedAt:null};}
/* the status a record carries, or for one written before there was a status,
   the one its own built flag already said */
function avatarStatus(av){
 if(av&&AV_STATUS.indexOf(av.status)>=0)return av.status;
 return (av&&av.built)?'active':'draft';}
/* A PAIR'S ID. A pair written before ids existed is given one that is the same
   on every load, read off its own words and seat, so the weight kept against
   it does not move to a new key each time the record is opened. Two pairs
   with the same words take the next free suffix, in order. */
function avatarHash(t){
 var h=2166136261; t=String(t);
 for(var i=0;i<t.length;i++){h^=t.charCodeAt(i); h=Math.imul(h,16777619);}
 return (h>>>0).toString(36);}
function avatarPairId(pr,taken){
 var base='p'+avatarHash((pr.be||'')+'\n'+(pr.notbe||'')+'\n'+(pr.seat||'')), id=base, n=1;
 while(taken&&taken[id]){n++; id=base+'x'+n;}
 return id;}
const AV_ID=/^[a-z0-9]{1,24}$/;
/* every pair carries an id after this, and no two share one */
function avatarEnsureIds(av){
 if(!av||!Array.isArray(av.pairs))return av;
 var taken={};
 av.pairs.forEach(function(pr){if(pr&&typeof pr.id==='string'&&AV_ID.test(pr.id)&&!taken[pr.id])taken[pr.id]=1;
  else if(pr)pr.id=null;});
 av.pairs.forEach(function(pr){if(pr&&!pr.id){pr.id=avatarPairId(pr,taken); taken[pr.id]=1;}});
 return av;}
/* a new pair's id, minted at the moment of writing, never reused */
function avatarNewId(now,rnd){
 return 'n'+Math.floor(now||Date.now()).toString(36)+Math.floor((rnd==null?Math.random():rnd)*1679616).toString(36);}
/* THE MONTHLY REVIEW, ANSWERED. avatarDue says a month has passed; this is
   the person's answer. Still true moves the review date and nothing else.
   Revised moves the version, because the version counts the times the person
   said who they are becoming has changed, and nothing else may move it. */
function avatarReview(av,revised,now){
 if(!av)return av;
 av.reviewedAt=new Date(now||Date.now()).toISOString();
 if(revised)av.version=Math.max(1,(+av.version||1))+1;
 /* answering the look on an avatar that was complete starts its month again */
 if(av.status==='archived')av.status='active';
 return av;}
/* THE THIRD ANSWER, AVF-22, 5 December (Avatar Stage 3c). The plan's words:
   when the month closes the Avatar offers continue, adjust or complete, with
   no auto-renew. Still true and I changed it were continue and adjust since
   round RB; complete had no writer, so the only way to stop the monthly look
   was to keep answering it for ever, which is the auto-renew the plan rules
   out. Complete sets the status the record has always carried a word for,
   archived (AV_STATUS), and stamps the day; avatarDue is then false and the
   look never comes due on its own again. Nothing is deleted: the pairs, the
   names and every day on the record stay, the Whole still counts what was
   done, and Start again (avatarReview above) puts it back to active with a
   fresh month. The on screen word is Complete, never archived. */
function avatarComplete(av,now){
 if(!av||!av.built)return av;
 av.status='archived';
 av.reviewedAt=new Date(now||Date.now()).toISOString();
 return av;}
function avatarDone(av){return !!(av&&av.built&&av.status==='archived');}
/* the side key's entry for one profile, read across into the avatar, once.
   keyOf maps the old text key of a pair to the pair, because the side key
   kept weights against the pair's words. What is read across is only what the
   avatar does not already hold, so a record that was written by a newer
   build wins over the browser's older copy. Returns how many were moved. */
function avatarMoveSide(av,e,keyOf,now){
 if(!av||av.movedAt)return 0;
 var n=0;
 if(e&&typeof e==='object'){
  if(e.arch&&typeof e.arch==='object')Object.keys(e.arch).forEach(function(k){
   var v=e.arch[k]; if(av.arch[k]===undefined&&[1,2,3,4,5].indexOf(v)>=0){av.arch[k]=v; n++;}});
  if(e.load0&&typeof e.load0==='object')Object.keys(e.load0).forEach(function(k){
   var v=e.load0[k], pr=keyOf?keyOf(k):null;
   if(pr&&pr.id&&av.load0[pr.id]===undefined&&typeof v==='number'&&v>=0&&v<=10){av.load0[pr.id]=v; n++;}});
  if(e.tags&&typeof e.tags==='object')Object.keys(e.tags).forEach(function(b){
   var t=e.tags[b]; if(!t||typeof t!=='object'||av.tags[b])return;
   var keep=function(a){return (Array.isArray(a)?a:[]).filter(function(w){
    return typeof w==='string'&&w.length>0&&w.length<=AV_CAP.tag;}).slice(0,AV_CAP.tags);};
   av.tags[b]={add:keep(t.add), off:keep(t.off)}; n++;});}
 av.movedAt=new Date(now||Date.now()).toISOString();
 return n;}
/* A PAIR IS WRITTEN AS A PAIR. The left side is a value and a value has no
   address. The right side is a sentence about a bad day, and a sentence about
   a bad day parses. That is why neither half is written alone. */
function avatarValid(pair){
 return !!(pair&&typeof pair.be==='string'&&pair.be.trim()
  &&typeof pair.notbe==='string'&&pair.notbe.trim());}
function avatarDue(av,now){
 if(!av||!av.built||avatarDone(av))return false;
 var last=av.reviewedAt||av.at||0;
 return ((now||Date.now())-new Date(last).getTime())>=AV_MONTH;}
function avatarDaysLeft(av,now){
 if(!av||!av.built||avatarDone(av))return null;
 var last=new Date(av.reviewedAt||av.at||(now||Date.now())).getTime();
 return Math.max(0,Math.ceil((AV_MONTH-((now||Date.now())-last))/86400000));}
/* THE GAP. The right side goes to the resolver, the resolver returns a seat,
   the seat has live imprints and the imprints have weight. The distance
   between who somebody is and who they are becoming is not a mood, it is a
   number at an address. seatLoad and seatIg are handed in so this stays pure. */
function avatarGap(pair,seat,seatLoad,seatIg){
 if(!avatarValid(pair)||!seat)return null;
 var clear=(seatLoad<=0);
 return {seat:seat, load:seatLoad, ig:seatIg, clear:clear,
  at:mirrorAt(seatLoad,seatIg)};}
/* completion read from work done rather than from work declared */
function avatarProgress(rows){
 var list=rows||[];
 if(!list.length)return null;
 var done=list.filter(function(r){return r.gap&&r.gap.clear;}).length;
 return {done:done, total:list.length,
  pct:Math.round(100*done/Math.max(1,list.length))};}

/* ============================================================
   WHOLE, 18 November. His words: "we're going to use the word whole", and
   "when a ritual is marked done, it should move the slider." The spec is
   whole-math/SPEC.md, merged from four seats' papers.

   Measured before this was written, three Avatar percents disagreed: the
   drill read avatarProgress above (clear pairs only), the Avatar page read
   avClosure (ui/avatarui.js), which falls when a story lands charge and reads
   100 off a seat that never carried any, and the Dashboard card drew done over
   done plus missed, so a missed day pulled it down under a hover that said
   "loss". A ritual marked done moved none of them. And his belief that the
   engine had no math for the positive side was only partly true: a reframe
   line is already kept in meter.unique and already lifts the laws, but no
   Avatar percent read it.

   So the Whole counts ACTS and never state. Three, each read off the record:
     released   distinct release lines opened, keys whose channel ends in limit
     reframed   distinct reframe lines opened, keys whose channel ends in truth
     practised  distinct days a ritual was marked done, wholeDays below
   A state (the charge, a seat's load, S.replace) falls when a new story lands,
   which would teach a person that writing more lowers their number and run
   the loop backwards. The Field already shows the state.

   It never falls for a miss: a done:false entry adds nothing and subtracts
   nothing. It returns to an earlier value only when the record itself goes
   back: a press taken back, a ritual deleted, a release run undone (undo
   restores meter.unique), or a change of timezone that folds two local day
   keys into one in pracDay. That is the record and not a penalty, and it is
   why the hover may not say the Whole only goes up: the first draft did. Nothing derived is stored, so there is no high water mark to
   drift from the record. Affirmations get no part of their own: an
   affirmation is a step in a ritual, and the day that ritual is marked done
   is the act. A generated line is not an act.

   A measure of what was done, never a reward. No points, no levels, nothing
   unlocked by it, his 15 November rulings.

   Read at call time, never at load: W is core.js, LINES_PER_CH is schema.js
   and pracDay and pracSoon are ladder.js, and schema.js and ladder.js load
   AFTER this file in MANIFEST. Nothing at the top level of this file may
   touch them, or the const throws in its dead zone and takes every later
   module with it. WHOLE_R_LINE reads only its own two constants for that
   reason.
   ============================================================ */
/* stated weights, his to change. Release and reframe are one act in two
   halves (relWrite: "the second half is not optional"), so they are equal.
   Practise is self report, so it carries the smallest share and is capped. */
const WHOLE_W={released:0.35, reframed:0.35, practised:0.30};
/* the avatar's own review month, read off AV_MONTH rather than typed a second
   time, so a ritual day is exactly one point of the Whole for thirty days */
const WHOLE_DAYS=Math.round(AV_MONTH/86400000);
/* THE ANCHOR, and which part of it is his. The 15,000 is his own figure,
   quoted at compute.js beside LIFT_R: "I had about 15,000 patterns for my
   CQ. My CQ is about between 88 and 92." He gave no share closed. The share
   is compute.js's fitted reading of his words under its own assumed start of
   50, "five is the average", so a law went from 5 to about 9 of 10, and it
   is derived here from those three numbers rather than typed as 0.8, because
   0.8 typed was cited as his and is not. The unit differs too: compute.js
   spreads the 15,000 per seat, both halves together (about 2,143 keys a
   seat), and this file applies it per half across the whole body, then
   normalises to the ground in wholeOf, so his 15,000 reads about 89 percent
   of each half here and not 80. One person, one assumed start. */
const WHOLE_OWNER_LINES=15000, WHOLE_OWNER_CLOSED=(9-5)/(10-5);
/* what one line closes, derived and never typed. His 15,000 is halved because
   meterPlan walks release and reframe in turn, so half of them were each */
const WHOLE_R_LINE=1-Math.pow(1-WHOLE_OWNER_CLOSED,1/(WHOLE_OWNER_LINES/2));
/* the one hover text, said once, so no surface explains it a second way. The
   first draft said "one percent a day for your first thirty days" and "It
   only goes up", and both were false: the first thirty days MARKED DONE count
   whenever they fall, and a press taken back or a run undone lowers it. What
   moved it is wholeSay's job, read off the counts, because a fixed sentence
   cannot say that. */
const WHOLE_MEANS='Whole counts what you have done: each pattern you release, '
 +'each reframe you put in its place, and each day you mark a ritual done, '
 +'one percent a day for thirty days of practice. A missed day takes nothing away.';
/* the lines there are in one half, release or reframe: both sides of every
   carrying address, LINES_PER_CH each. Counted at run time so an address
   added to the map grows the ground without anyone retyping it. */
function wholeGround(){
 return W.filter(function(n){return n.cf;}).length*LINES_PER_CH*2;}
/* A KEY THE METER COULD HAVE WRITTEN. The count and the ground must be drawn
   from one set of keys. The first cut counted any string whose channel ended
   in limit or truth, and validateProfile keeps any short string in
   meter.unique, so a pasted record carrying 'x:limit:0..10699' and
   'x:truth:0..10699' read 70 percent with no act, and '999:Llimit:0',
   '3:Llimit:5000', '3:Llimit', '3:Xtruth:0' and '8:Llimit:0' (8 is the one
   address in W with no cf) each counted. So a key counts only in meterKey's
   own shape, with no leading zero that would let '03' or '00' count a line
   twice, at an address wholeGround counts, on a line inside LINES_PER_CH.
   Returns 'limit', 'truth' or null. */
function wholeKeyHalf(k,at){
 var m=/^(0|[1-9]\d*):[LR](limit|truth):(0|[1-9]\d*)$/.exec(k);
 if(!m||!at[m[1]]||+m[3]>=LINES_PER_CH)return null;
 return m[2];}
/* THE DAYS THE WHOLE COUNTS. pracDaysAt's rule (done:false is not a day, one
   key per local day, nothing past tomorrow by pracSoon) and one more: a press
   stamped more than a day after the day it marks does not count here.
   ritMarkOn accepts a past day pressed today, so without this a month of the
   Whole could be bought in one sitting. The streak keeps its own rule and
   still counts those days; this filter is the Whole's alone. done true, or
   absent on an entry older than the field, has no stamp and counts. The skip
   comes before the day is marked seen, so a late press cannot hide an honest
   entry for the same day. */
function wholeDays(p,now){
 var today=pracDay(now||Date.now()), seen={}, out=[];
 ((p&&p.rituals)||[]).forEach(function(x){
  if(!x||x.done===false)return;
  var k=pracDay(x.t); if(!pracSoon(k,today)||seen[k])return;
  if(typeof x.done==='string'){var dk=pracDay(x.done); if(dk!==null&&dk-k>1)return;}
  seen[k]=1; out.push(k);});
 /* A CHALLENGE MARKED DONE IS A DAY OF PRACTICE, AVF-02(d), fixed 5
    December. Its days lived only in the browser until today, so this list
    never saw them and a challenge done never moved the Whole (practice.js,
    "A CHALLENGE DONE IS ON THE RECORD", has the probe). Read through chalRows
    so a row the boundary would refuse counts nothing, under the same
    pracSoon rule, and folded into seen so a ritual and a challenge on one day
    are still one day: the Whole counts days practised, not presses. The
    writer only ever marks today, so the late press rule above has nothing to
    filter here. */
 if(typeof chalRows==='function')chalRows(p).forEach(function(r){
  r.did.forEach(function(k){
   if(!pracSoon(k,today)||seen[k])return;
   seen[k]=1; out.push(k);});});
 return out.sort(function(a,b){return b-a;});}
/* release and reframe on the owner's own curve, normalised to the ground there
   is, so every line in a half opened reads exactly one and a line opened twice
   counts once. Distinct keys and not relLines or truthLines, because those
   rise on a rerun and a rerun is not a new act. */
function wholeSat(n){return 1-Math.pow(1-WHOLE_R_LINE,n);}
function wholeOf(p,now){
 var uq=(p&&p.meter&&Array.isArray(p.meter.unique))?p.meter.unique:[];
 var seen={}, R=0, I=0, at={};
 W.forEach(function(n){if(n.cf)at[n.i]=1;});
 uq.forEach(function(k){
  if(typeof k!=='string'||seen[k])return; seen[k]=1;
  var half=wholeKeyHalf(k,at);
  if(half==='limit')R++; else if(half==='truth')I++;});
 var D=wholeDays(p,now).length, G=wholeGround(), n={R:R, I:I, D:D, G:G};
 /* nothing done is unread and prints the dash. Never a 0, because a 0 says it
    was read and came to nothing, and a default is not a reading. */
 if(!(R+I+D))return {pct:null, v:null, parts:null, n:n, reason:'unread'};
 var top=wholeSat(G);
 var parts={released:Math.min(1,wholeSat(R)/top), reframed:Math.min(1,wholeSat(I)/top),
  practised:Math.min(1,D/WHOLE_DAYS)};
 var v=WHOLE_W.released*parts.released+WHOLE_W.reframed*parts.reframed
  +WHOLE_W.practised*parts.practised;
 /* rules on the printed figure, never on an input. A real act shows at least
    1, because fmtPct prints a nought as the dash and the dash would say
    nothing happened. And 100 is printed only when everything is done, so a
    v of 0.996 shows 99 and never claims the top it has not reached. */
 var pct=v===1?100:Math.min(99,Math.max(1,Math.round(100*v)));
 return {pct:pct, v:v, parts:parts, n:n, reason:'read'};}
/* WHAT MOVED IT, as the counts behind the figure. WHOLE_MEANS says what the
   Whole is and cannot say what this person did, and one release run moves
   the figure by a few hundredths of a point, so without the counts the
   release half cannot be seen moving on the hover. Takes wholeOf's result,
   so a surface reads one call and prints two strings from it. Unread is
   null, never a line of noughts, and only the halves with an act are named. */
function wholeSay(w){
 if(!w||!w.n||w.reason!=='read')return null;
 var u=function(c,one,many){return c+' '+(c===1?one:many);};
 var bits=[];
 if(w.n.R)bits.push('released '+u(w.n.R,'line','lines'));
 if(w.n.I)bits.push('reframed '+u(w.n.I,'line','lines'));
 if(w.n.D)bits.push('practiced '+u(w.n.D,'day','days'));
 if(!bits.length)return null;
 var s=bits.join(', ');
 return s.charAt(0).toUpperCase()+s.slice(1)+'.';}

/* ============================================================
   THE BECOMING READ, ONE CALL FOR BOTH SURFACES, 21 November
   (dw-avatar-helper). Measured on this tip before it was written: the
   Avatar page drew wholeOf through avState().overall, the Ritual page's
   card read the same avState, and the Discover dashboard's Avatar card
   drew neither. Its ring was done over done plus missed (stmkAvatar,
   ui/storyui.js), so on Diane the page read the dash while the card drew
   a ring three quarters full, and a missed day pulled the card down,
   which wholeOf's own header names as the defect it was built to end.

   So both surfaces read this, and it reads two things:

     pct    the one percent, wholeOf's and nothing else. His 18 November
            ruling made the Whole the Avatar's percent and the 21 November
            build wired it; this hands it on and adds no second figure,
            because a second figure under the same word is the disagreement
            this function exists to end.
     areas  each point's own share, the pair closure avClosure reads
            (ui/avatarui.js), with two kinds of pair LEFT OUT rather than
            counted. A pair with no saved starting weight read 0 there, a
            nothing done that nothing measured. A pair written at a point
            that was already clear read 1, a hundred for a point that never
            carried anything, which is the other half of the defect wholeOf's
            header names ("reads 100 off a seat that never carried any").
            Both are counted in left, so a surface can say what it left out
            instead of hiding it in a mean.

   rows are avRows' shape, {pair:{id,seat}, gap:{seat,load,clear}}, and
   load0 the record's starting weights by pair id, handed in the way
   avatarGap is handed its weights. Host free: no store, no page.
   ============================================================ */
function avatarBecoming(p,rows,load0,now){
 var w=wholeOf(p,now), L=(load0&&typeof load0==='object')?load0:{};
 var by={}, left={nostart:0, clear:0}, used=0;
 (rows||[]).forEach(function(x){
  if(!x||!x.gap||!x.pair)return;
  if(x.gap.clear){left.clear++; return;}
  var s=L[x.pair.id];
  if(typeof s!=='number'||!(s>0)){left.nostart++; return;}
  var c=Math.max(0,Math.min(1,1-x.gap.load/s)), b=x.pair.seat||x.gap.seat;
  (by[b]=by[b]||[]).push(c); used++;});
 var areas={};
 Object.keys(by).forEach(function(b){
  var a=by[b]; areas[b]={pct:a.reduce(function(t,v){return t+v;},0)/a.length, n:a.length};});
 return {pct:w.reason==='read'?w.pct:null, whole:w, areas:areas, used:used, left:left};}

/* ============================================================
   THE POTENTIAL, avatar-potential-slider, 21 November. What the person's
   held charge would read with a share of it released: the slider under the
   Avatar page, stops 0 to 100 in tens, springing back to today when let go.

   WHAT IS BANKED IS THE ENGINE'S OWN LIST, never a second one. compute()
   pushes an address onto loaded at sq 4 and up (engine/compute.js), the line
   every surface counts held at, and the release can only run an address
   with a channel (cf), which is relBankN's list in ui/release.js, the
   Imprints page's Held figure. The UI hands those in; this reads nothing.

   A share of the charge, every banked address scaled by the same fraction,
   because that is what releasing a share of the bank means and it is the
   only reading that needs no order: at 100 every banked address reads 0 and
   none is still held, at 0 the reading is today's to the decimal. It is a
   preview and writes nothing, so there is no record for it to disagree with.
   ============================================================ */
const AV_POT_STOPS=[0,10,20,30,40,50,60,70,80,90,100];
function avatarPotential(banked,share){
 var k=Math.max(0,Math.min(100,+share||0)), f=1-k/100, sq={}, held={};
 (banked||[]).forEach(function(n){
  if(!n||!n.cf||!(n.sq>=4))return;
  var v=n.sq*f; sq[n.i]=v;
  if(v>=4)held[n.b]=(held[n.b]||0)+1;});
 return {share:k, sq:sq, held:held,
  heldN:Object.keys(held).reduce(function(t,b){return t+held[b];},0)};}

/* ============================================================
   THE TAG IS AN INSTRUCTION TO THE QUEUE, AVS4, 17 November. His words, 20
   September: "Adding in data so that I can tag and have Source attach what
   I'm tagging to my releases, so that it can prioritise those releases, so I
   can become that person quicker."

   Measured before this was written: the Avatar page stored tags per seat
   (av.tags) and pairs per seat (av.pairs[].seat), and nothing anywhere read
   either of them to order a release. The page's own queueFor sorted by
   charge alone and the Discover release took the three heaviest of what an
   entry named. A tag changed which stories a chip found and nothing else, so
   it was the label he said it must not be.

   So the order every release door offers is now the avatar's first and the
   charge's second. What the person put on their avatar pulls an address
   forward, strongest first:

     named   an address tagged by its own name at its own seat, the most
             specific thing a person can say
     here    a child fetter tagged, or heard in a release line, at the seat it
             was written at, and the address carries that fetter there
     there   the same fetter, at an address on any other seat, because a
             release of that fetter anywhere is the same work; and the fetter
             heard in the sentence that says who is being released, which
             belongs to no one seat
     seat    nothing tagged matches, but the address sits at a seat the person
             has written a release line for

   Inside a level the heavier address goes first, which is the order before
   this, so an avatar with nothing on it orders exactly as before. A tag the
   person took off stops pulling: a found fetter is taken off only when both
   it and its replacement state are off, because either chip still showing is
   still the person's instruction.

   A replacement state pulls the fetter it replaces. Joy is what a Sad release
   is released toward, so tagging Joy at the heart pulls the heart's Sad.

   Host free. parse is parseStory and seatOf the seat resolver, handed in the
   way avatarGap is handed its weights, so this reads no store and no page.
   ============================================================ */
const AV_PULL={named:4, here:3, there:2, seat:1};
function avatarMarks(av,parse,seatOf){
 var M={seat:{}, fet:{}, any:{}, named:{}};
 if(!av||typeof av!=='object')return M;
 var tags=(av.tags&&typeof av.tags==='object')?av.tags:{};
 var opp={}, rep={};
 CHILD.forEach(function(c){opp[c.nm]=c.opp; rep[c.opp]=c.nm;});
 var isOff=function(b,w){var t=tags[b]; return !!(t&&Array.isArray(t.off)&&t.off.indexOf(w)>=0);};
 var put=function(b,f){(M.fet[b]=M.fet[b]||{})[f]=1; if(!M.any[f])M.any[f]=b;};
 /* the heard fetters are weighed per seat across every pair written there and
    the two heaviest kept, which is what the page's own tag row shows as found,
    so the queue and the chips cannot disagree about what was heard */
 var heard={};
 (Array.isArray(av.pairs)?av.pairs:[]).forEach(function(pr){
  if(!avatarValid(pr))return;
  var b=pr.seat||(typeof seatOf==='function'?seatOf(pr.notbe):null); if(!b)return;
  M.seat[b]=1;
  if(typeof parse!=='function')return;
  var w=heard[b]=heard[b]||{};
  (((parse(pr.notbe)||{}).imprints)||[]).forEach(function(im){if(im.fetter)w[im.fetter]=(w[im.fetter]||0)+(+im.amt||0);});});
 Object.keys(heard).forEach(function(b){var w=heard[b];
  Object.keys(w).sort(function(x,y){return w[y]-w[x];}).slice(0,2).forEach(function(f){
   if(isOff(b,f)&&isOff(b,opp[f]))return;
   put(b,f);});});
 Object.keys(tags).forEach(function(b){var t=tags[b];
  ((t&&Array.isArray(t.add))?t.add:[]).forEach(function(w){
   if(typeof w!=='string'||!w)return;
   if(opp[w]!==undefined)put(b,w);
   else if(rep[w]!==undefined)put(b,rep[w]);
   else (M.named[b]=M.named[b]||{})[w]=1;});});
 /* the person being released, AVS3, read the way a release line is read but
    tied to no seat, so it pulls at the third level and never claims a seat */
 var shed=[av.shedName,av.shedDescription].filter(function(s){return typeof s==='string'&&s.trim();}).join('. ');
 if(shed&&typeof parse==='function'){var sw={};
  (((parse(shed)||{}).imprints)||[]).forEach(function(im){if(im.fetter)sw[im.fetter]=(sw[im.fetter]||0)+(+im.amt||0);});
  Object.keys(sw).sort(function(x,y){return sw[y]-sw[x];}).slice(0,2).forEach(function(f){if(!M.any[f])M.any[f]='';});}
 return M;}
/* how hard one address is pulled, 0 when the avatar says nothing about it */
function avatarPull(n,M){
 if(!n||!M)return 0;
 /* a kept story is pulled as hard as the address in it that is pulled hardest */
 if(n.story)return n.nodes.reduce(function(a,x){return Math.max(a,avatarPull(x,M));},0);
 if(M.named[n.b]&&M.named[n.b][n.k])return AV_PULL.named;
 if(n.cf&&M.fet[n.b]&&M.fet[n.b][n.cf])return AV_PULL.here;
 if(n.cf&&M.any[n.cf]!==undefined)return AV_PULL.there;
 if(M.seat[n.b])return AV_PULL.seat;
 return 0;}
/* THE SORTING RULE. A copy, the avatar's pull first, the charge second, and
   the order handed in last, so two addresses the avatar and the charge cannot
   tell apart keep the order they came in. */
function avatarRank(list,M){
 return (list||[]).map(function(n,j){return {n:n, j:j, p:avatarPull(n,M)};})
  .sort(function(a,b){return (b.p-a.p)||((+b.n.sq||0)-(+a.n.sq||0))||(a.j-b.j);})
  .map(function(x){return x.n;});}
/* why an address is where it is, for the words a surface puts beside it: the
   level, and the tag or fetter and seat that put it there. null when the
   avatar says nothing about it. */
function avatarWhy(n,M){
 var p=avatarPull(n,M); if(!p)return null;
 if(p===AV_PULL.named)return {k:'named', t:n.k, b:n.b};
 if(p===AV_PULL.here)return {k:'here', t:n.cf, b:n.b};
 if(p===AV_PULL.there)return {k:'there', t:n.cf, b:M.any[n.cf]||null};
 return {k:'seat', t:null, b:n.b};}

/* ============================================================
   THE PURPOSE MAP. Two overlapping triangles, and the overlap is
   the boundary.

   The owner's model. "Meaning is the end point of expression. At
   the end of expression, meaning creates purpose." The direction
   runs one way and purpose is what is left standing at the end of
   it, so a person may not type any of the three readings.

   Upward: the higher purpose, the soul's, three universal values.
   Downward: the earthly purpose, the ego's, three with a body
   attached. Each centre is the sum of its three corners. The line
   between the two centres is how a person makes money and how they
   find fulfilment doing it.

   Six values in. Nothing else is stored, because a derived value
   that is also stored is a value that can drift.
   ============================================================ */
const PUR_SIDES=['partner','family','friends','community','coworkers','alone'];
const PUR_PER_SIDE=5;
/* THE CAPS, said once, round RB, S3. A value is a word or two and stays under
   120 characters; a commitment is one sentence and stays under 200. The
   boundary used to replace an over long value with an empty string and say
   nothing (R10), which is a value the person thinks they wrote and the record
   does not hold. It refuses by name now, and the field on the page stops at
   the same number, so the refusal is never met by typing. */
const PUR_VAL_MAX=120, PUR_LINE_MAX=200;
/* THE SIX SIDES, IN HIS WORDS, round RB, S3. The stored keys are his ruling
   (DECISIONS.md, the purpose map) and are identity, so they never rename. The
   document's names, Self, Relationship and Work, are not used: "alone" and
   "self" are not the same idea, and choosing between them is his (Q4). Each
   label carries its plain meaning beside it, round PO, unpack every symbol. */
const PUR_SIDE_SAY={
 partner:{nm:'Partner',say:'the person you share a life with'},
 family:{nm:'Family',say:'the people you were born or married into'},
 friends:{nm:'Friends',say:'the people you chose'},
 community:{nm:'Community',say:'the groups you belong to'},
 coworkers:{nm:'Coworkers',say:'the people you work with or for'},
 alone:{nm:'Alone',say:'you, with nobody else there'}};
/* what is wrong with one value or one commitment, or null when nothing is.
   The surface and the boundary both ask it, so they refuse the same thing. */
function purposeRefuse(text,max){
 if(typeof text!=='string')return 'is not text';
 if(text.length>=max)return 'is '+text.length+' characters, and the most is '+(max-1);
 return null;}
const PUR_SOUL='Universal. Freedom, free will, knowledge, wisdom, that register.';
const PUR_EGO='With a body attached. Health, fitness, financial stability, wealth, family.';
function purposeBlank(){
 var sides={}; PUR_SIDES.forEach(function(s){sides[s]=[];});
 return {soul:['','',''], ego:['','',''], sides:sides};}
function purposeReady(p){
 if(!p)return false;
 var f=function(a){return (a||[]).filter(function(x){return x&&String(x).trim();}).length===3;};
 return f(p.soul)&&f(p.ego);}
/* THE CENTRE IS THE SUM OF THE CORNERS and is never entered. With three words
   and no measurement behind them, the only honest centre is the three said
   together, so the product returns them rather than inventing a fourth. */
function purposeCentre(three){
 var a=(three||[]).filter(function(x){return x&&String(x).trim();});
 return a.length===3?a.join(', '):null;}
function purposeRead(p){
 if(!purposeReady(p))return null;
 return {higher:purposeCentre(p.soul), earthly:purposeCentre(p.ego),
  /* what the relation between the two centres answers, ruled */
  between:'Where those two meet is how you make money and how you find fulfilment doing it.'};}
/* THE HEXAGON IS THE BOUNDARY. Six sides, five commitments each, thirty in
   all. Inside is yours to protect and outside is choice. Thirty is not a lot
   to ask: this is the instrument, not an onboarding form, and a mirror half
   described shows half a person. */
function boundaryCount(p){
 if(!p||!p.sides)return {filled:0, of:PUR_SIDES.length*PUR_PER_SIDE, thin:PUR_SIDES.slice()};
 var n=0, thin=[];
 PUR_SIDES.forEach(function(s){
  var a=(p.sides[s]||[]).filter(function(x){return x&&String(x).trim();});
  n+=Math.min(a.length,PUR_PER_SIDE);
  if(a.length<PUR_PER_SIDE)thin.push(s);});
 return {filled:n, of:PUR_SIDES.length*PUR_PER_SIDE, thin:thin};}
/* which side an imprint landed on, so the journal can say WHY the charge
   landed rather than only where. null when the entry names nobody. */
function boundaryCross(text){
 var t=String(text||'').toLowerCase();
 var MAP={partner:/\b(wife|husband|partner|girlfriend|boyfriend|spouse|marriage)\b/,
  family:/\b(mum|mom|mother|dad|father|parent|brother|sister|son|daughter|family)\b/,
  friends:/\b(friend|mate|friends)\b/,
  community:/\b(neighbour|neighbor|church|team|club|community|group)\b/,
  coworkers:/\b(boss|manager|colleague|coworker|co-worker|client|work)\b/,
  alone:/\b(myself|alone|on my own|by myself)\b/};
 for(var i=0;i<PUR_SIDES.length;i++)
  if(MAP[PUR_SIDES[i]].test(t))return PUR_SIDES[i];
 return null;}
/* ============================================================
   THE DERIVED TIMELINE, AVF-08, 5 December. avatarTimeline(p) stores
   nothing. It reads what the record already holds and sorts it, so there is
   no second history to drift from the first, and "previous" is whatever
   came before in the sort.

   Each item is {type, id, t}, a reference and never a copy:
     reading    a history row, by its t. It also carries hz, its harmonic
                composite off the row's own sc (ahsOf, engine/harmonic.js),
                and dHz, the signed difference from the previous reading
                that has one, "different from your previous milestone".
     first      a dated first in meter.firsts, by its k
     mark       a ladder mark, by its k, on the day markDays dates it
     evidence   a piece of practice evidence, by its id
     outcome    a practice outcome, by its id
     log        a practice log entry, by its seq
     review     the avatar's review, closed on its reviewedAt (AV_MONTH)
   Nothing carries a profile id: the items belong to the record they were
   read off, and an id written on them would join them to somebody.

   THE DELTA'S TWO GUARDS. It is computed only between two rows that share
   AHS_ALG and the row's m, because a change of algorithm or of CQ's
   arithmetic is a change of formula and not a move in the person (the rule
   lawSeries keeps). And it is null when it rounds to under one hertz, the
   display resolution, so a rounding wobble is never printed as a change.
   A row with no sc was written before the signature existed: hz is null and
   nothing is back filled.

   Corrections follow the record: undo a release and its row is gone from
   history, so it is gone from here. avatarTimelineRef answers what an item
   points at now, or "no longer on the record" when nothing does. Pure: the
   moment comes in, so a test holds time still.
   ============================================================ */
const AVT_GONE='no longer on the record';
function avatarTimeline(p,now){
 if(!p||typeof p!=='object')return [];
 var out=[], when=function(t){return typeof t==='string'&&!isNaN(Date.parse(t));};
 ((p.history)||[]).forEach(function(h){if(h&&when(h.t))out.push({type:'reading', id:h.t, t:h.t, row:h});});
 ((p.meter&&p.meter.firsts)||[]).forEach(function(f){if(f&&f.k&&when(f.t))out.push({type:'first', id:f.k, t:f.t});});
 var md=(typeof markDays==='function')?markDays(p,now):{};
 Object.keys(md).forEach(function(k){out.push({type:'mark', id:k, t:new Date(md[k]*86400000).toISOString()});});
 var P=p.practice||{};
 (P.evidence||[]).forEach(function(e){if(e&&e.id&&when(e.timestamp))out.push({type:'evidence', id:e.id, t:e.timestamp});});
 (P.outcomes||[]).forEach(function(o){if(o&&o.id&&when(o.timestamp))out.push({type:'outcome', id:o.id, t:o.timestamp});});
 (P.log||[]).forEach(function(l){if(l&&typeof l.seq==='number'&&when(l.at))out.push({type:'log', id:String(l.seq), t:l.at});});
 var av=p.avatar;
 if(av&&when(av.reviewedAt))out.push({type:'review', id:av.reviewedAt, t:av.reviewedAt});
 var ORD={reading:0, first:1, mark:2, evidence:3, outcome:4, log:5, review:6};
 out.sort(function(a,b){return Date.parse(a.t)-Date.parse(b.t)||ORD[a.type]-ORD[b.type]||(a.id<b.id?-1:a.id>b.id?1:0);});
 var prev=null;
 out.forEach(function(x){
  if(x.type!=='reading')return;
  var h=x.row, s=(typeof ahsOf==='function'&&Array.isArray(h.sc))?ahsOf(h.sc):null;
  delete x.row;
  x.hz=s?s.hz:null; x.dHz=null;
  if(!s)return;
  if(prev&&prev.alg===s.alg&&prev.m===h.m){
   var d=Math.round((s.hz-prev.hz)*100)/100;
   if(Math.abs(Math.round(d))>=1)x.dHz=d;}
  prev={alg:s.alg, m:h.m, hz:s.hz};});
 return out;}
/* WHAT AN ITEM POINTS AT NOW, read off the record at the moment of asking */
function avatarTimelineRef(p,x){
 var gone={gone:true, say:AVT_GONE};
 if(!p||!x)return gone;
 var P=p.practice||{}, hit=null;
 if(x.type==='reading')hit=((p.history)||[]).filter(function(h){return h&&h.t===x.id;})[0];
 else if(x.type==='first')hit=((p.meter&&p.meter.firsts)||[]).filter(function(f){return f&&f.k===x.id;})[0];
 else if(x.type==='mark')hit=(typeof MARKS!=='undefined'?MARKS:[]).filter(function(m){return m.k===x.id;})[0];
 else if(x.type==='evidence')hit=(P.evidence||[]).filter(function(e){return e&&e.id===x.id;})[0];
 else if(x.type==='outcome')hit=(P.outcomes||[]).filter(function(o){return o&&o.id===x.id;})[0];
 else if(x.type==='log')hit=(P.log||[]).filter(function(l){return l&&String(l.seq)===x.id;})[0];
 else if(x.type==='review')hit=(p.avatar&&p.avatar.reviewedAt===x.id)?p.avatar:null;
 return hit?{gone:false, ref:hit}:gone;}
