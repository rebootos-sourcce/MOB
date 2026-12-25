/* ============================================================
   THE RITUAL PAGE AS A CALENDAR, round QX, 3 October. His words, a long
   dictation, read as five asks (the report that carried this names which
   fragments were read as instructions and which were dictation):

     "the whole thing should look effectively like a calendar"
     "The ones on the left add a text description. And the success of what it
      leads to."
     "cards from my journal for my ritual that allow me to add them to my
      daily practice or bank them to my vault or dismiss"
     "I should see three. Daily affirmations. Three challenges. Three.
      Tuesday, Thursday, Saturday. Protocol runs in my ritual."
     "The center column. As my complete list of daily, weekly, monthly goals,
      and my success win in my accountability tracker that I can look at over
      a period of a year, broken up into a year, six months, three months, two
      months, one month, two weeks, one week. Five days, three days, one day."

   WHAT THIS FILE ADDS, and every read names where it comes from.

     the goals      one card, Goals, three views of one set. Today is the
                    Active list (ritActiveBody, unchanged), three affirmations
                    and three challenges. This week is a calendar week, Sunday
                    first since SV24, one row per active ritual, so a ritual set for
                    Tuesday, Thursday and Saturday is drawn on those three days
                    and nowhere else. This month is each ritual with where its
                    span ends, and the month's counts.
     affirmations   ritAffirm. The person's own avatar lines first, then one
                    line per pattern held, off AFFIRM (engine/data/affirm.js).
     challenges     ritChallenge. The heaviest saboteurs compute() reads, each
                    with its own intervention from SABDEF (engine/data/kb.js),
                    which is already a challenge in shape: "Make one direct
                    request for connection." Nothing new was written for them.
     success        Success over time, the span he named, ten of them, a year
                    down to a day. Every figure is a count of days or minutes
                    off the record (ritDaySegs, the month's own read), and the
                    days before a record starts are drawn blank and said to be
                    blank, never counted as missed.
     a suggestion   its own record with that practice (ritSugRec), what it is
                    for (ritSugToward), and two more answers: Save for later and
                    Dismiss, kept beside the record (ritMore).

   WHERE THE NEW THINGS ARE KEPT. Beside the record, under their own key, the
   posture ritual.js takes for plans and avatarui.js for its rules, because
   the boundary rebuilds a record from the fields it names and would drop
   anything else, and adding a field is schema v2, his call. It survives a
   reload and does not travel with an export, the same named cost the plans
   carry. A said affirmation or a done challenge is NOT a kept ritual day: it
   does not move the streak, the avatar's cycles or the thirty day loop,
   because those read CURP.rituals and nothing here writes there.

   WHAT "BANK TO MY VAULT" MEANS HERE, decided and said. Bank and Vault are
   already two words on the Story page with meanings of their own: the bank is
   every imprint held, the vault is what has been released. A suggestion is
   neither, so using either word for it would be one word for two concepts.
   His intent, keeping a suggestion without starting it, is Save for later,
   and what is saved sits under Saved for later in the same column.
   ============================================================ */

/* ---------------- beside the record ---------------- */
var RIT_MORE_KEY='atuned-ritual-more';
var RIT_MORE_CAP=4000;
/* THE CENTRE OPENED ON THE WEEK, round RB, behind a three way switch, and the
   switch is gone, SV16: the week is a card of its own at the top of the
   centre and is never one press away. Its state is RIT.wk, at ritWeekCalHtml
   below. */
RIT.span='1m';
RIT.sgGone=null;
function ritMoreAll(){
 if(typeof STORE==='undefined')return {};
 try{var o=JSON.parse(STORE.get(RIT_MORE_KEY)||'{}');
  return (o&&typeof o==='object'&&!Array.isArray(o))?o:{};}catch(e){return {};}}
/* anything that is not the shape the writers below put there is left out on
   the read, the boundary's posture, and a store that cannot be read is an
   empty one and never a reason to throw the page */
function ritMoreDev(){
 var out={save:[], gone:[], said:[], did:[]};
 if(!CURP||!CURP.id)return out;
 var e=ritMoreAll()[CURP.id];
 if(!e||typeof e!=='object')return out;
 var seen={};
 (Array.isArray(e.save)?e.save:[]).forEach(function(s){
  if(!s||typeof s!=='object'||typeof s.k!=='string')return;
  var p=ritPr(s.k); if(!p||p.tc)return;
  if(s.rel!=null&&(typeof s.rel!=='number'||!BY[s.rel]))return;
  if(s.b&&BANDS.indexOf(s.b)<0)return;
  if(typeof s.why!=='string'||s.why.length>240||typeof s.t!=='string'||pracDay(s.t)===null)return;
  var key=ritSugKey(s); if(seen[key])return; seen[key]=1;
  out.save.push({k:s.k, rel:(s.rel==null?null:s.rel), b:s.b||'', why:s.why, t:s.t});});
 (Array.isArray(e.gone)?e.gone:[]).forEach(function(g){
  if(typeof g==='string'&&g.length<=60&&/^[A-Za-z0-9_]+\|\d*$/.test(g)&&out.gone.indexOf(g)<0)out.gone.push(g);});
 ['said','did'].forEach(function(k){
  (Array.isArray(e[k])?e[k]:[]).forEach(function(x){
   if(Array.isArray(x)&&x.length===2&&typeof x[0]==='number'&&Math.floor(x[0])===x[0]
    &&typeof x[1]==='string'&&x[1].length<=80)out[k].push([x[0],x[1]]);});});
 return out;}
/* THE MARKS EVERY READER SEES: the device's, and a challenge's done days off
   the record. A challenge marked done is on the record since 5 December
   (engine/practice.js, "A CHALLENGE DONE IS ON THE RECORD"), because the
   Whole reads the record and a day kept only in this browser never moved it,
   AVF-02(d). Every reader of did (the tile, the pop-up, the week, If I miss,
   the month's count) reads this one merge, so none of them had to change and
   none can disagree with the Whole about a day. The writer below never
   writes the merge back: ritMoreWrite reads ritMoreDev, so a record day is
   never copied onto the device. The id here is the challenge's own, without
   the row's ch: prefix, the shape the device list always carried. */
function ritMore(){
 var out=ritMoreDev();
 if(!CURP||typeof chalRows!=='function')return out;
 ritChalAdopt();
 chalRows(CURP).forEach(function(r){var id=r.id.slice(3);
  r.did.forEach(function(d){if(!ritDayOn(out.did,d,id))out.did.push([d,id]);});});
 return out;}
/* a challenge's mark, as opposed to the week's law, which stays a device
   mark (ui/ritlaw.js) because it records a measurement already on the
   record and is no day of practice */
function ritChalId(id){return typeof id==='string'&&!!id&&!(typeof RIT_LAW_ID!=='undefined'&&RIT_LAW_ID.test(id));}
/* MOVED ONTO THE RECORD, ONCE, the ritAdopt posture (ui/ritual.js): a browser
   that holds challenge done days for this record from before 5 December
   moves them across, each through the boundary's own rule, the record is
   saved, and only once that save has landed are they taken off the device.
   A save that does not land leaves both where they were, so nothing is lost
   and the next read tries again. Only the person's own record. Guarded
   against itself, because pSave can redraw and a redraw reads ritMore. */
var RIT_CHAL_ADOPTING=false;
function ritChalAdopt(){
 if(RIT_CHAL_ADOPTING||!ritOwn()||typeof STORE==='undefined'||typeof STORE_BOUND==='undefined'||!STORE_BOUND)return false;
 var dev=ritMoreDev(), move=dev.did.filter(function(x){return ritChalId(x[1]);});
 if(!move.length)return false;
 RIT_CHAL_ADOPTING=true;
 try{
  var P=CURP.practice||(CURP.practice=practiceBlank()), was=P.chal, list=chalRows(CURP);
  move.forEach(function(x){
   var r=list.filter(function(y){return y.id==='ch:'+x[1];})[0];
   if(!(r&&r.did.indexOf(x[0])>=0))list=chalToggle(list,'ch:'+x[1],x[0]);});
  var e=[]; practicePlansCheck(e,'chal',list,PR_SCHED_CAP,practiceChalCheck);
  if(e.length)return false;
  P.chal=list;
  if(!pSave()){if(was===undefined)delete P.chal; else P.chal=was; return false;}
  var all=ritMoreAll(), cur=all[CURP.id];
  if(cur&&Array.isArray(cur.did)){cur.did=cur.did.filter(function(x){return !(Array.isArray(x)&&ritChalId(x[1]));});
   STORE.set(RIT_MORE_KEY,JSON.stringify(all));}
  return true;}
 catch(err){return false;}
 finally{RIT_CHAL_ADOPTING=false;}}
/* ONE WRITER for this key. It refuses a worked example by name, writes, and
   says so if the store would not take it: a control never claims a save it
   does not have. */
function ritMoreWrite(fn,msg){
 if(!ritOwn()){status(ritWhose()+' is a worked example, so nothing was saved to it.','fail');return false;}
 var ok=false;
 if(typeof STORE_BOUND!=='undefined'&&STORE_BOUND){
  try{var all=ritMoreAll(), cur=ritMoreDev(); fn(cur);
   ['said','did'].forEach(function(k){if(cur[k].length>RIT_MORE_CAP)cur[k]=cur[k].slice(-RIT_MORE_CAP);});
   all[CURP.id]=cur; STORE.set(RIT_MORE_KEY,JSON.stringify(all)); ok=true;}
  catch(err){ok=false;}}
 if(!ok){status('Could not save that. Nothing changed.','fail'); ritRender(); return false;}
 if(msg)status(msg);
 ritRender(); return true;}
function ritSugKey(x){return x.k+'|'+(x.rel==null?'':x.rel);}

/* ---------------- a suggestion's three answers ---------------- */
/* "waits in Rituals", round 9: the Saved shelf went with the old page, and a
   saved practice is a row in the left rail's Rituals now (rit9LeftHtml), so
   the line names where it actually waits */
function ritSugSave(i){
 var x=(RIT.sug||[])[i]; if(!x)return false;
 return ritMoreWrite(function(m){
  if(m.save.some(function(s){return ritSugKey(s)===ritSugKey(x);}))return;
  m.save.push({k:x.k, rel:x.rel, b:x.seats[0]||'', why:String(x.why[0]||'').slice(0,240), t:new Date().toISOString()});},
  'Saved. '+x.p.nm+' waits in Rituals until you add it.');}
function ritSugDrop(i){
 var x=(RIT.sug||[])[i]; if(!x)return false;
 var key=ritSugKey(x);
 var ok=ritMoreWrite(function(m){if(m.gone.indexOf(key)<0)m.gone.push(key);},null);
 if(ok){RIT.sgGone={key:key, nm:x.p.nm}; ritRender();}
 return ok;}
function ritSugBack(){
 var g=RIT.sgGone; if(!g)return false;
 var ok=ritMoreWrite(function(m){m.gone=m.gone.filter(function(k){return k!==g.key;});},'Put back.');
 if(ok){RIT.sgGone=null; ritRender();}
 return ok;}
function ritSugAll(){
 return ritMoreWrite(function(m){m.gone=[];},'Every dismissed practice is back on the list.');}
/* a saved one starts the way a suggestion does, through ritStartPlan, and
   leaves the shelf only once the plan is written */
function ritSavedStart(i){
 var s=ritMore().save[i]; if(!s)return false;
 var p=ritPr(s.k), q={steps:[s.k], band:s.b, track:p.track, days:7, tags:s.b?[s.b]:[]};
 var ok;
 if(s.rel!=null&&BY[s.rel]){q.rel=s.rel;
  ok=ritStartPlan(q,'Set. '+p.nm+' each day for a week, for '+String(BY[s.rel].k).toLowerCase()+'.');}
 else ok=ritStartPlan(q,'Started. '+p.nm+' each day for a week.');
 if(ok)ritMoreWrite(function(m){m.save=m.save.filter(function(x){return ritSugKey(x)!==ritSugKey(s);});},null);
 return ok;}
function ritSavedDrop(i){
 var s=ritMore().save[i]; if(!s)return false;
 return ritMoreWrite(function(m){m.save=m.save.filter(function(x){return ritSugKey(x)!==ritSugKey(s);});},
  'Removed from Saved.');}

/* ---------------- what a suggestion has done for you ----------------
   "The success of what it leads to." Searched for anything that measures how
   well a practice works: there is no such number anywhere in the engine, for
   any person or for anyone. The practice domain (engine/practice.js) has
   Outcome records and nothing writes them. So a success rate would be made
   up, and it is not printed. What does exist is the person's OWN record with
   the practice, and for a release schedule, what they said after releasing
   at that place. Both are read here and nothing else is. */
function ritSugRec(x,now){
 var days={}, runs=0, last=null;
 ((CURP&&CURP.rituals)||[]).forEach(function(e){
  if(!e||!Array.isArray(e.steps)||e.steps.indexOf(x.k)<0||!ritIsDone(e))return;
  var d=pracDay(e.t); if(d!==null)days[d]=1;});
 ritPlans().forEach(function(p){if(p.steps.indexOf(x.k)<0)return; runs++;
  if(!last||ritStart0(p)>ritStart0(last))last=p;});
 var then=null;
 if(last){var h=ritSnapBefore(last.from); if(h&&typeof h.loaded==='number')then=h.loaded;}
 var said={};
 if(x.rel!=null&&typeof releaseVerifyAt==='function')
  releaseVerifyAt((CURP&&CURP.practice)||null,x.rel).forEach(function(a){said[a.value]=(said[a.value]||0)+1;});
 return {kept:Object.keys(days).length, runs:runs, then:then, now:now, said:said};}
/* ONE STATE, ONE WORD, 18 November. A practice that was started and never
   kept read "Not tried yet" on its chip, because the chip asks only whether a
   day was kept, while this list printed "Kept on 0 days" under it, because it
   asked whether it was ever run. Both were true to their own test and the
   card contradicted itself. The three states are named once, here, and the
   chip reads the same function (ritSugRecWord), so they cannot drift again:
   never run is Not tried yet, run and never kept is Not kept yet, and only a
   kept day is a count. */
function ritSugRecWord(R){return R.kept?'Kept '+acctDays(R.kept):R.runs?'Not kept yet':'Not tried yet';}
function ritSugRecSays(x,R){
 var out=[];
 if(!R.kept&&!R.runs)out.push('Not tried yet, so your record says nothing about what it does for you.');
 else if(!R.kept)out.push('Not kept yet. You started it '+(R.runs>1?R.runs+' times':'once')+' and have not marked a day done.');
 else{out.push('Kept on '+acctDays(R.kept)+(R.runs>1?', across '+R.runs+' runs.':'.'));
  if(R.then!==null)out.push('Held places: '+R.then+' when you last started it, '+R.now+' now. The two moved together; that does not say this practice moved them.');}
 var ks=Object.keys(R.said);
 if(ks.length)out.push('After releasing at '+String(BY[x.rel].k).toLowerCase()+' you said: '
  +ks.map(function(k){return (RV_SAY[k]||k)+(R.said[k]>1?', '+R.said[k]+' times':', once');}).join('; ')+'.');
 return out;}
/* what it is for: the coherent opposite of the pattern at the place the card
   is for, CHILD's own opp. A word from the canon, not a measurement. */
function ritSugToward(x){
 var b=x.seats[0]||'', n=(x.rel!=null&&BY[x.rel])?BY[x.rel]:null;
 if(!n&&b)n=ritHeld().filter(function(h){return h.b===b&&h.cf;}).sort(function(a,c){return c.sq-a.sq;})[0]||null;
 var cf=n&&n.cf?CHILD.filter(function(c){return c.nm===n.cf;})[0]:null;
 if(!cf)return null;
 return {opp:cf.opp, nm:cf.nm, k:n.k, b:n.b};}
function ritCfWord(nm){return nm==='Sad'?'sadness':String(nm||'').toLowerCase();}

/* ---------------- the saved shelf ----------------
   NAMED SAVED, SV16. The card's press became Save on his word ("Instead of
   saying save for later, just do save"), and a shelf still called Saved for
   later under a press called Save says one act in two wordings. Everything on
   a shelf of things not started is for later, so the two words carried
   nothing. Ruled by the narrative director, 5 November. */
function ritSavedHtml(){
 var m=ritMore(); if(!m.save.length)return '';
 return '<div class="rv-sec rv-saved"><div class="rv-hd"><span class="rv-h">Saved</span></div>'
  +'<p class="rv-mean">Suggestions you kept without starting. Add one when you are ready; it runs each day for a week.</p>'
  +'<ul class="rv-svl">'+m.save.map(function(s,i){var p=ritPr(s.k), col=s.b?seatCol(s.b):'var(--accent)';
   return '<li class="rv-sv1" style="--c:'+col+'"><span class="rv-svt"><span class="rv-sgn">'+esc(p.nm)+'</span>'
    +'<span class="rv-sgm">'+p.min+' min'+(s.rel!=null&&BY[s.rel]?', for '+esc(String(BY[s.rel].k).toLowerCase()):'')+'</span></span>'
    +'<span class="rv-sva"><button type="button" class="btn" data-act="sv-rm" data-i="'+i+'" aria-label="Remove '+esc(p.nm)+' from Saved">Remove</button>'
    +'<button type="button" class="btn pri" data-act="sv-add" data-i="'+i+'" aria-label="Add '+esc(p.nm)+' to practice">Add</button></span></li>';}).join('')
  +'</ul></div>';}

/* ---------------- the day's affirmations and challenges ---------------- */
function ritHash(s){var h=0; s=String(s); for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0; return (h>>>0).toString(36);}
/* AN AVATAR LINE, SAID AS I AM, SV24. His ruling: "Affirmations are I am
   statements." The two lines he pointed at, "Someone who stays steady in the
   middle of it" and "Someone who picks a way and walks it", are Ana's own
   avatar lines (RITEX_AV, engine/ritex.js), the answer to who she wants to
   become, and all 29 of that table's lines open the same way, as a person
   writing their own avatar would. The line is right where it is asked for,
   and on the Ongoing goal card ("Your avatar wants to be"), so it is not
   rewritten at its source. Here, where it is said as an affirmation, a line
   that names who to be is said as being it: "I am " in front of their words,
   and nothing of theirs changes. Only a line that opens on who, Someone,
   Somebody, A or An, a person or the one, takes it, because any other
   opening would not read as a sentence after I am; those, and a line that
   already opens on I, are quoted as written. The said record stays keyed by
   the line as written (ritHash(be)), so a tick from before this survives. */
var RIT_IAM_RX=/^(someone|somebody|a|an|the one|the person|the kind of person)\b/i;
function ritIAm(be){
 be=String(be||'').trim();
 if(!RIT_IAM_RX.test(be))return null;
 return 'I am '+be.charAt(0).toLowerCase()+be.slice(1);}
function ritAffirm(st){
 /* a kept set from the generator (ui/affirmui.js) is the person's choice, up to seven, and replaces the automatic three */
 var kept=(typeof affKeptLines==='function')?affKeptLines():null; if(kept&&kept.length)return kept;
 var out=[], seen={}, cfs={};
 var pairs=(CURP&&CURP.avatar&&CURP.avatar.pairs)||[];
 for(var i=pairs.length-1;i>=0&&out.length<3;i--){
  var pr=pairs[i]; if(!pr||!pr.be)continue;
  var be=String(pr.be).trim().replace(/^"+|"+$/g,''); if(!be||seen[be])continue; seen[be]=1;
  var b=(pr.seat&&BANDS.indexOf(pr.seat)>=0)?pr.seat:((typeof readSeat==='function')?readSeat(pr.notbe||''):null);
  var iam=ritIAm(be);
  out.push({id:'av:'+ritHash(be), line:iam||be, b:b||'', own:!iam});}
 /* NO LINE UNDER AN AFFIRMATION, 4 November. Every card carried a second
    line saying where it came from: "Toward equanimity. You hold pride at the
    solar plexus, and it runs on anger.", or "Your own avatar line, at the
    heart.", or "Nothing is read yet, so this starts toward" a quality "near
    the ground." He struck it in red on the live page, on every card. It was one
    template, ritAffHtml printing a.from, so the field went from all three
    sources here and the slot went from the card. The seat still colours the
    ring, which is where the card says where it sits. */
 ritHeld().forEach(function(n){
  if(out.length>=3||!n.cf||cfs[n.cf]||!AFFIRM[n.cf])return; cfs[n.cf]=1;
  if(!CHILD.some(function(f){return f.nm===n.cf;}))return;
  out.push({id:'ax:'+n.cf, line:AFFIRM[n.cf], b:n.b});});
 AFFIRM_START.forEach(function(cf){
  if(out.length>=3||cfs[cf])return; cfs[cf]=1;
  var c=CHILD.filter(function(f){return f.nm===cf;})[0]; if(!c)return;
  out.push({id:'ax:'+cf, line:AFFIRM[cf], b:c.seat});});
 return out;}
function ritSabKey(nm){return String(nm||'').replace(/\s+overshot$/i,'').toLowerCase().replace(/-/g,' ').trim();}
/* the fetter an inferred saboteur runs on, read off its own addresses since 25
   December: its name says what it does and no longer carries the emotion */
function ritInferFetter(nm){
 var b=String(nm||'').replace(/\s+overshot$/i,'').trim(), s=ALL_SAB.filter(function(x){return x.unnamed&&x.nm===b;})[0];
 var n=s&&BY[s.nids[0]]; return (n&&n.cf)||null;}
/* THREE, IN THIS ORDER, and each one says where it came from. The heaviest
   saboteurs the reading names, with SABDEF's own intervention; then an
   inferred one, with the fetter's challenge from CHALLENGE; then, if fewer
   than three run, a place held at four or more, by its fetter. One per
   fetter, so two Mourners are not two copies of one act.

   RETIRED AS THE PAGE'S CHALLENGES, 19 December, round 9 (ruling 278). The
   executive handshake, item 2: the three challenges come "from Compass, not
   saboteur names". The saboteur reading is kept, renamed, because it is the
   only place SABDEF's interventions are read for a person, and a record that
   scheduled one of these still carries its id; nothing on the page draws it. */
function ritChallengeSab(st){
 var out=[], seen={}, fet={};
 var sabs=(st.r.sabs||[]).slice().sort(function(a,b){return (b.w||0)-(a.w||0);});
 sabs.forEach(function(s){
  if(out.length>=3)return;
  /* the seat its charge sits in, patSeat, never its first listed address:
     this one is printed as a place ("at the crown"), so it is a claim */
  var b=patSeat(s)||'';
  var k=ritSabKey(s.nm), D=(typeof SABDEF!=='undefined')?SABDEF[k]:null;
  if(D){if(seen[k])return; seen[k]=1;
   out.push({id:'sab:'+k.replace(/\s+/g,'_'), nm:'The '+String(s.nm).replace(/\s+overshot$/i,''), act:D.i, when:D.t,
    who:'the voice that says "'+String(D.q).split(' / ')[0]+'"', b:b}); return;}
  var f=ritInferFetter(s.nm); if(!f||!CHALLENGE[f]||fet[f])return; fet[f]=1;
  var nm=String(s.nm).replace(/\s+overshot$/i,'');
  out.push({id:'cf:'+f, nm:'The '+nm, act:CHALLENGE[f].act, when:CHALLENGE[f].when,
   who:'a pattern the reading finds and does not name, running on '+ritCfWord(f)+(b?' at '+ritThe(b):''), b:b});});
 ritHeld().forEach(function(n){
  if(out.length>=3||!n.cf||fet[n.cf]||!CHALLENGE[n.cf])return; fet[n.cf]=1;
  out.push({id:'cf:'+n.cf, nm:ritCap(String(n.k).toLowerCase())+' at '+ritThe(n.b), act:CHALLENGE[n.cf].act, when:CHALLENGE[n.cf].when,
   who:'a place you hold, running on '+ritCfWord(n.cf), b:n.b});});
 return out;}
/* THE PAGE'S THREE CHALLENGES ARE THE COMPASS'S, round 9, his three cards:
   Expert communication on Truth at the throat, Self-love on Forgiveness and
   Compassion of others on Compassion, both at the heart, each in its own flat
   colour (RIT9_CHAL, ui/rit9.js). The id is the Compass station's
   (xwStationId without its ch: prefix, the shape every caller here already
   prepends ch: to), so a day marked here is a day on the same challenge the
   Compass card counts, through the same row in the record. The act is the
   station's recipe line, the seat the one xwOf gives, the law its own name. A
   station the build does not carry is left out rather than drawn empty. */
function ritChallenge(st){
 var out=[];
 (typeof RIT9_CHAL!=='undefined'?RIT9_CHAL:[]).forEach(function(c){
  var x=(typeof xwOf==='function')?xwOf(xwStationId(c.k)):null, R=(typeof recipeOf==='function')?recipeOf(c.k):null;
  if(!x||!R)return;
  out.push({id:'st:'+c.k, nm:c.nm, law:x.nm, col:c.col, act:ritCap(String(R.line||'').replace(/\.?$/,'.')), when:'',
   who:'the law of '+String(x.nm).toLowerCase(), b:x.seat||''});});
 return out;}
function ritDayOn(list,d,id){return list.some(function(x){return x[0]===d&&x[1]===id;});}
/* today only. A said line is a moment, and a record a person can backdate at
   will is not a record. Pressed again it comes off. */
function ritDayMark(kind,id){
 if(!id)return false;
 if(kind==='did'&&ritChalId(id))return ritChalMark(id);
 var today=ritToday0(), m0=ritMore(), on=ritDayOn(m0[kind],today,id);
 var ok=ritMoreWrite(function(m){
  if(on)m[kind]=m[kind].filter(function(x){return !(x[0]===today&&x[1]===id);});
  else m[kind].push([today,id]);},
  on?'Taken off.':(kind==='said'?'Said. Marked for today.':'Done. Marked for today.'));
 if(ok&&!on&&typeof sfxYes==='function')sfxYes('ritual',kind+':'+id);
 return ok;}
/* what the writer says for each refusal chalMarkRefusal can give. A station
   that is shut names the coherence it opens at, the Compass card's own words
   for it ("Opens at coherence"). */
function ritChalShut(id){
 var at=(typeof compassUnlockOf==='function')?compassUnlockOf(String(id).replace(/^st:/,'')):null;
 return at===null?'Not open yet':'Opens at coherence '+at;}
var RIT_CHAL_REFUSED={
 paused:function(){return 'Paused, so no day was marked. Resume it first.';},
 done:function(){return 'Completed, so no day was marked. Take it on again first.';},
 locked:function(id){return ritChalShut(id)+', so no day was marked.';},
 off:function(){return 'Not taken on, so no day was marked. Take it on first.';}};
/* A CHALLENGE DONE, ON THE RECORD. Today only, the rule ritDayMark keeps,
   pressed again it comes off. The ritSchedWrite posture: a worked example is
   refused by name, the record is saved, and a save that did not land puts
   the list back and says so. What the press climbed is said from the record
   after the save, never before it: a level is one point of coherence, ruled 3
   December, so the line names the level and the point, and a day past the
   fifth level is a day done that climbs nothing. */
function ritChalMark(id){
 if(!ritOwn()){status(ritWhose()+' is a worked example, so nothing was saved to it.','fail');return false;}
 /* a challenge taken on and then paused or completed takes no new day
    (ca-13, engine/achieve.js); its days and levels stay as they are. A
    Compass station also takes none until it is open and taken on, 19
    December: the Ritual page's three challenges are stations, and this is
    the writer both pages mark through, so the engine's one refusal is read
    here with today's coherence, the read the Compass card opens by. */
 var cq0=(typeof achCqNow==='function')?achCqNow():null;
 var why=(typeof chalMarkRefusal==='function')?chalMarkRefusal(CURP,'ch:'+id,{cq:cq0}):null;
 if(why){status(RIT_CHAL_REFUSED[why]?RIT_CHAL_REFUSED[why](id):'No day was marked.','fail'); return false;}
 var today=ritToday0(), rid='ch:'+id, P=CURP.practice||(CURP.practice=practiceBlank()), was=P.chal;
 var rowOf=function(){return chalRows(CURP).filter(function(r){return r.id===rid;})[0]||null;};
 var r0=rowOf(), on=!!(r0&&r0.did.indexOf(today)>=0), lv0=chalLevel(r0), ok=false;
 try{var list=chalToggle(chalRows(CURP),rid,today), e=[];
  practicePlansCheck(e,'chal',list,PR_SCHED_CAP,practiceChalCheck);
  if(!e.length){P.chal=list; ok=!!pSave();}}
 catch(err){ok=false;}
 if(!ok){if(was===undefined)delete P.chal; else P.chal=was; try{pSave();}catch(e2){}
  status('Not saved. Your browser refused the write. Nothing changed.','fail'); ritRender(); return false;}
 /* THE POINT IS NAMED ONLY WHEN THE FIGURE MOVED, 19 December, the site
    audit. A level climbed said "Coherence up 1 point" every time, and the
    point lands across the answered laws only while they have room
    (chalLift, engine/compute.js): a record with no law answered, laws already
    at ten, or a level a replaced rule already paid (chalPoints) climbs and
    the CQ a person sees stays where it was. So the figure is read before
    and after, rounded the way it is printed, and the line names what it
    actually did. */
 var lv=chalLevel(rowOf()), cq1=(typeof achCqNow==='function')?achCqNow():null;
 var up=(cq0!==null&&cq1!==null)?Math.round(cq1)-Math.round(cq0):0;
 status(on?'Taken off.':lv>lv0?'Done. Level '+lv+' of '+CHAL_LEVELS+'.'+(up>0?' Coherence up '+up+' point'+(up>1?'s':'')+'.':''):'Done. Marked for today.');
 /* the fifth level closing is the challenge finished, the richer hit */
 if(!on&&typeof sfxYes==='function')sfxYes(lv>lv0&&lv===CHAL_LEVELS?'challenge':'ritual',rid);
 if(!on)questNamed('challenge',rid+'@'+today);
 ritRender(); return true;}
/* the five levels a challenge climbs, as rings: one closed for each level,
   in the challenge's own colour, with the level named for a screen reader
   and its meaning on hover and tap (gloss.js, Level). A ring once closed
   stays closed (ca-11): it reads the level's receipt through chalLevelKept,
   so a day taken back takes its coherence point and never the ring. */
function ritLevelHtml(id,col){
 var r=(typeof chalRows==='function'&&CURP)?chalRows(CURP).filter(function(x){return x.id==='ch:'+id;})[0]:null;
 var lv=(typeof chalLevelKept==='function'&&CURP)?chalLevelKept(CURP,'ch:'+id):chalLevel(r), dots='';
 for(var i=0;i<CHAL_LEVELS;i++)dots+='<circle cx="'+(6+i*12)+'" cy="6" r="4" class="rv-lvd'+(i<lv?' rv-lvon':'')+'"'+(i<lv?' style="stroke:'+col+'"':'')+'/>';
 return '<span class="rv-lv" role="img" aria-label="Level '+lv+' of '+CHAL_LEVELS+'"'
  +(typeof unpAttr==='function'?unpAttr('Level','challenge'):'')+'>'
  +'<svg viewBox="0 0 60 12" aria-hidden="true">'+dots+'</svg></span>';}
function ritTickHtml(on,col){
 return '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="14" class="rv-track" style="stroke-width:4"/>'
  +(on?'<circle cx="20" cy="20" r="14" class="rv-s rv-s-done" style="stroke:'+col+';stroke-width:4"/><path d="M13 20l5 5 9-10" class="rv-tick" style="stroke:'+col+'"/>':'')
  +'</svg>';}
/* THE TODAY LIST'S AFFIRMATIONS AND CHALLENGES ARE GONE, 21 November, with
   the Today card (ritStageHtml). Each line's said ring is in the affirmations'
   pop-up and each challenge's did ring is on its tile in the top row and in
   its pop-up (ui/ritbank.js, ui/ritweek.js), the same ritDayMark press. The
   clock that opened a pop-up's When is the tile's name now, and If I miss is
   offered on the tile. ritAffHtml, ritChalHtml, ritSetBtn and
   ritMissOfferHtml had no other caller and went with it. */

/* ---------------- the week ----------------
   THE CENTRE IS A WEEK, SV16, 5 November. His words, over an annotated
   screenshot of the live page: "I'm at the center panel to look at, like a
   calendar. A weekly calendar. All 7 days. I can cycle through. Underneath
   it, every day shows me which rituals I need to do."

   Round RB had already opened the Goals card on This week, and he still did
   not read it as a calendar. The reason was its shape and not its place: it
   was a row per ritual and a square per day, which is a tracker's grid, and
   on a calendar the thing a person looks at is the day. So the day is the
   column now, Sunday first since SV24, and under each date are the rituals that day
   carries, by name, in their seat's colour, done, set or missed. The switch
   between Today, This week and This month went with the grid: a week one
   press away behind a Today is the arrangement he said does not look like a
   calendar.

   ONE READ FOR A DAY. What a day carries is ritDaySegs, the read the Record's
   month already draws one column over, so the two calendars on this page
   cannot disagree about a day. It is the record first and then every plan
   that covered the day, so a ritual that has ended or was stopped still
   shows on the days it ran: a past week is a record, not a list of what is
   running now.

   THE ARROWS. RIT.wk is weeks from this one, and it is page state, never
   kept: leaving Flow puts it back to this week (ritRender), because a person
   who comes back to the page is asking what is due now. */
RIT.wk=0;
/* how far ahead the forward arrow goes. Every span the builder offers ends
   within two weeks except No end, which runs for ever, so a week past that
   only repeats the one before it. Back goes to the week the record starts:
   before it every day is empty for a reason no week can show. */
var RIT_WK_AHEAD=4;
var RIT_DAY_SAY={done:'Done', plan:'Planned for today', ahead:'Planned', miss:'Missed'};
/* the date of a day key, at local noon, so the number printed is the day the
   person lived and not the one UTC is on */
function ritDateOf(d){var off=new Date().getTimezoneOffset()*60000; return new Date(d*DAY_MS+off+12*3600000);}
/* the furthest week back, as a negative count of weeks from this one */
function ritWkMin(st){
 var rs=ritRecordStart(st); if(rs===null||rs>st.today)return 0;
 return -Math.round(((st.today-ritWc(st.today))-(rs-ritWc(rs)))/7);}
/* one day's rituals, once each: the record can hold the same steps twice on a
   day, and a calendar names a ritual once on the day it carries it */
function ritWeekDay(d,st){
 var seen={}, out=[];
 ritDaySegs(d,st.plans,st.today).forEach(function(s){var k=s.nm+'|'+s.st;
  if(seen[k])return; seen[k]=1; out.push(s);});
 /* and the affirmations and challenges set on a day, 20 November, from their
    own rows (ritSchedSegs, ui/ritbank.js), after the rituals */
 out=(typeof ritSchedSegs==='function')?out.concat(ritSchedSegs(d,st)):out;
 /* IN KIND ORDER AND THE KIND'S COLOUR, 21 November (ui/ritweek.js, the
    one place). Every reader of a day goes through here, so the week, a day's
    list, a block's pop-up and a drag all index the same list. */
 return (typeof ritWeekBlocks==='function')?ritWeekBlocks(out,d,st):out;}
function ritWeekCalHtml(st){
 var today=st.today, lo=ritWkMin(st);
 RIT.wk=Math.max(lo,Math.min(RIT_WK_AHEAD,RIT.wk|0));
 /* the week opens on its Sunday, ritWc (ui/ritual.js), SV24 */
 var sun=today-ritWc(today)+7*RIT.wk, first=ritDateOf(sun), last=ritDateOf(sun+6);
 var fmt=function(dt){return dt.toLocaleDateString('en-GB',{day:'numeric',month:'short'});};
 var range=fmt(first)+' to '+fmt(last);
 var nav='<div class="rv-wkn">'
  +'<button type="button" class="rv-ib" data-act="wk" data-d="-1" aria-label="Week before"'+(RIT.wk<=lo?' disabled':'')+'>'+ritIc('back')+'</button>'
  +'<span class="rv-wkr" aria-live="polite">'+esc(range)+'</span>'
  +'<button type="button" class="rv-ib" data-act="wk" data-d="1" aria-label="Week after"'+(RIT.wk>=RIT_WK_AHEAD?' disabled':'')+'>'+ritIc('fwd')+'</button>'
  /* a person who has cycled away gets one press back to now. It is drawn only
     while away, so on this week it is not a control that does nothing. */
  +(RIT.wk?'<button type="button" class="btn rv-wk0" data-act="wk" data-d="0">This week</button>':'')+'</div>';
 /* THE WEEK HOLDS TODAY or it does not, and only a week that holds it sets
    the other six back: on a week cycled away no day is the one to look at */
 var hasNow=today>=sun&&today<=sun+6;
 var days='<ol class="rv-wkg'+(hasNow?' rv-wkg-now':'')+'" aria-label="'+esc(range)+'">'+[0,1,2,3,4,5,6].map(function(i){
  var d=sun+i, dt=ritDateOf(d), segs=ritWeekDay(d,st);
  /* MORE THAN THREE IS TWO AND A +N, never four squeezed into three slots:
     a day can carry rituals, and each is its own sash, so a heavy day would
     otherwise grow its cell and the grid would stop being a grid */
  var show=segs.length>RIT_SASH_MAX?segs.slice(0,RIT_SASH_MAX-1):segs, rest=segs.slice(show.length);
  var list=segs.length?'<ul class="rv-wdl">'+show.map(function(s,k){return '<li>'+ritSashHtml(s,d,k)+'</li>';}).join('')
    +(rest.length?'<li>'+ritSashMoreHtml(rest,d)+'</li>':'')+'</ul>'
   /* a day with nothing on it is the house dash, COPY.md Value, and never a
      sentence: seven Nothing on this day lines would be the week's loudest
      text on the emptiest week */
   :'<span class="rv-wd0" aria-label="Nothing set">–</span>';
  /* THE DAY ITSELF IS A PRESS, SV19, his words: "If I select a day of the
     week, I don't [get what I expect]." Measured on main before this: a sash
     opened its ritual's sheet and a heavy day's +N opened the day's list, but
     the weekday and the date, the part a person reads as the day, were a span
     and did nothing, and an empty day was a dash with nothing behind it. So
     the head of every column is a button that opens that day in the sheet,
     the same ritDayOpen the +N uses: every ritual on it, each opening its own
     sheet, or Nothing set. It writes nothing, so it repaints nothing. */
  var dnm=dt.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
  /* the day key on the column is the drop target's identity, ui/ritbank.js */
  return '<li class="rv-wd1'+(d===today?' rv-now':'')+(d<today?' rv-past':'')+'" data-d="'+d+'">'
   +'<button type="button" class="rv-wdh" data-act="wday" data-d="'+d+'"'+(d===today?' aria-current="date"':'')
   +' aria-label="'+esc(dnm+(segs.length?', '+segs.length+(segs.length===1?' ritual':' rituals'):', nothing set'))+'">'
   +'<span>'+RIT_WDN[RIT_WCOL[i]]+'</span><b>'+dt.getDate()+'</b></button>'+list+'</li>';}).join('')+'</ol>';
 return '<section class="rv-sec rv-week"><div class="rv-hd"><span class="rv-h">Week</span>'+nav+'</div>'
  +(typeof ritKindKeyHtml==='function'?ritKindKeyHtml():'')+days
  /* NOTHING ACTIVE AND THE BUILDER FOLDED SHUT: the New ritual press the
     Today list carried for that one case lives here now, under the week it
     fills. shell/head.html shows rv-addx only while the left column is shut. */
  +(st.act.length?'':'<div class="rv-acts rv-addx"><button type="button" class="btn pri" data-act="add">'+ritIc('plus')+'New ritual</button></div>')
  /* Planned, the word the Record and the thirty days beside it use for the
     same state: the grid this replaced said Set, a second word for one thing
     on one page */
  /* NO KEY UNDER THE WEEK, 18 November, his words: "everything beneath
     that, where it says done, planned, missed ... that can go away". Each
     sash already says its state on its press (RIT_DAY_SAY, the tooltip and
     the accessible name), so the key was the same three words a second time.
     The key under Success over time stays: its hatch has no press to say it. */
  +'</section>';}

/* ---------------- a sash ----------------
   THE DAY'S RITUALS ARE SASHES, SV17, 5 November. He looked at the week this
   file drew for SV16 and said it does not look like a calendar, that there is
   too much text, and that nothing leads the eye. The cause was the chip: a
   ritual's full name at 12 pixels, wrapping to five lines in a column ninety
   pixels wide, so every day was a different height and the grid was a wall
   of words. Its padding was 5 by 6, so as a press it also sat under the 44
   pixel floor (atuned-ux, measured floors), which is the other half of why
   it read as text and not as a control.

   So a ritual on a day is one 44 pixel button, filled in its seat colour
   (ritCol, the colour every other drawing of the ritual already wears), with
   the seat's own mark from SEATGLYPH inside it and no word on it. Its name and
   its state are the accessible name and the tooltip, RIT_DAY_SAY's word for
   the state, so the unpack rule is met in the same place without a sentence
   on the screen. A ritual with no seat draws no mark: a generic one would be
   a second name for nothing. The three states are the three the chip had,
   kept by class: done filled, planned outlined on a faint tint, missed
   dashed. The press opens the ritual in the sheet, ritSashSheet below.

   THE CELL IS FIXED. Three sashes and two gaps is the height of every day,
   empty or full, which is what makes seven cells read as a week. */
var RIT_SASH_MAX=3;
/* the state word where the day is already named, a sheet's heading or its
   line: today's is Planned and not Planned for today said under Today */
function ritSashWord(s){return s.st==='plan'?'Planned':RIT_DAY_SAY[s.st];}
/* a block from a schedule row carries its seat itself: it has no plan or
   record entry for ritSeat to read */
function ritSashSeat(s){return s.sc?s.b:ritSeat(s.p||s.x);}
function ritSashGlyph(b){
 return b&&SEATGLYPH[b]?'<svg viewBox="0 0 24 24" aria-hidden="true">'+SEATGLYPH[b]+'</svg>':'';}
function ritSashHtml(s,d,k){
 var at=s.at||(s.p&&s.p.at)||(s.sc&&s.sc.at)||'', K=(typeof ritKind==='function')?ritKind(s.kind):null;
 var say=s.nm+', '+(K?K.nm.toLowerCase()+', ':'')+RIT_DAY_SAY[s.st]+(at?', at '+at:'');
 /* A BLOCK AND NOT A SASH, 21 November, his words: "the actions ... as
    blocks under the days of the week, sorted by the action color or type."
    SV17's 44 pixel height and its three states stay; the fill is the kind's
    colour, the kind's mark leads, the name follows on one line (it hides
    under a narrow column, the container rule in ritWeekCss), and the seat's
    mark moves to the right edge, small, so where in the body is still on it.
    The kind and the state are on the press, the unpack rule. */
 return '<button type="button" class="rv-wch rv-blk rv-wch-'+s.st+'" data-act="wsash" data-d="'+d+'" data-i="'+k+'" data-nm="'+esc(s.nm)+'"'
  +(s.kind?' data-kind="'+s.kind+'"':'')
  +' style="--c:'+s.col+'" aria-label="'+esc(say)+'" data-tip-t="'+esc(s.nm)+'" data-tip="'+esc((K?K.nm+'. ':'')+RIT_DAY_SAY[s.st]+(at?', at '+at:'')+'.')+'">'
  +(K?ritKindIc(s.kind):'')+'<span class="rv-bn">'+esc(s.nm)+'</span>'
  +(s.st==='done'?'<svg viewBox="0 0 24 24" class="rv-bs" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>':
   (function(b){return b&&SEATGLYPH[b]?'<svg viewBox="0 0 24 24" class="rv-bs" aria-hidden="true">'+SEATGLYPH[b]+'</svg>':'';})(ritSashSeat(s)))
  +'</button>';}
/* the rest of a heavy day, one sash that names how many and opens the day's
   list. It carries what it holds for a screen reader, and for the gate, which
   reads a day's rituals off the sashes and has to see these too. */
function ritSashMoreHtml(rest,d){
 var say=rest.map(function(s){return s.nm+', '+RIT_DAY_SAY[s.st];});
 return '<button type="button" class="rv-wch rv-wmore" data-act="wday" data-d="'+d+'"'
  +' data-more="'+esc(rest.map(function(s){return s.nm+'|'+s.st;}).join(';'))+'"'
  +' aria-label="'+esc(rest.length+' more: '+say.join('; '))+'" data-tip-t="'+rest.length+' more" data-tip="'+esc(say.join('. ')+'.')+'">'
  +'+'+rest.length+'</button>';}

/* ---------------- the sheet a sash opens ----------------
   What Due today carried and the tile's line carried, in one place one press
   away, through the product's one sheet (sheetOpen, ui/panels.js) and not a
   second modal. Top to bottom: the ritual's mark and name, with the day and
   its state; the two pole bar, only for a ritual aimed at a real pattern;
   the days kept, as a count, and the days left; each step, what it is and how it is done; then
   Done, Edit and Delete.

   THE BAR IS DRAWN ONLY WHEN THERE IS A REAL OPPOSITE. A release schedule
   carries rel, an address in BY, and that address's cf names the CHILD
   pattern it releases: Anger against Equanimity, read off the person's own
   field by fetBar (ui/component.js), the bar the Insight cascade draws. A
   ritual started from the builder has a seat and no pattern, so it has no
   second pole, and a bar invented for it would be a reading nobody took.
   There is no weekly average bar either, for the same reason: nothing in the
   engine computes a week's pattern.

   THE PLAN BEHIND A SASH. A sash drawn from the record carries the entry and
   not the plan, so the plan is found by its steps, the key the record and
   the plans already share (ritKey). An entry whose plan was deleted has no
   plan, and its sheet offers Delete on the entry and nothing that needs one. */
function ritSashPlan(s,d,st){
 if(s.p)return s.p;
 var k=ritKey(s.x&&s.x.steps), all=st.plans.filter(function(p){return ritKey(p.steps)===k;});
 return all.filter(function(p){return ritCovers(p,d);})[0]||all[0]||null;}
function ritFetIndex(p){
 var n=(p&&p.rel!=null&&BY[p.rel])?BY[p.rel]:null; if(!n||!n.cf)return -1;
 return CHILD.map(function(c){return c.nm;}).indexOf(n.cf);}
function ritSashSheet(s,d,st){
 var today=st.today, p=ritSashPlan(s,d,st), b=ritSashSeat(s), col=s.col;
 var steps=ritSteps({steps:p?p.steps:(s.x&&s.x.steps)});
 var out='<div class="rv-sh" style="--c:'+col+'">'
  +'<div class="rv-shh"><span class="rv-shg">'+ritSashGlyph(b)+'</span>'
  +'<span class="rv-sht"><span class="sh-h plain">'+esc(s.nm)+'</span>'
  /* and the time it is set for, when it has one, 20 November (ui/ritbank.js) */
  +'<span class="rv-shs">'+esc(ritDayName(d,today)+', '+ritSashWord(s).toLowerCase()+(p&&p.at?', at '+p.at:''))+'</span></span></div>';
 var ci=ritFetIndex(p);
 if(ci>=0)out+='<div class="rv-shb">'+fetBar(ci,'rvsh-'+ci)+'</div>';
 if(p){var P=ritPct(p,today);
  /* the days kept and, for a ritual with an end, the days left, the one
     count against a span the house allows because it says how much is left
     (CO-05's ruling). Kept of set would be a mark out of seven. */
  var kept=P?P.kept:ritRunRead(p,today).kept;
  out+='<p class="rv-shk">Kept '+acctDays(kept)+(p.days&&ritActive(p,today)?'<span>'+esc(ritLeft(p,today))+'</span>':'')+'</p>';}
 /* WHAT IT IS FOR, which the Today list's row said on its second line until
    21 November ("for anger, toward Discernment"): a release schedule names
    the place it is for, and a Compass ritual the teacher it is toward */
 if(p){var fr=[p.rel!=null&&BY[p.rel]?'For '+String(BY[p.rel].k).toLowerCase():'',
   p.tc&&typeof becomingOf==='function'&&becomingOf(p.tc)?'Toward '+becomingOf(p.tc).who:''].filter(Boolean);
  if(fr.length)out+='<p class="rv-pp rv-shfor">'+esc(fr.join(', '))+'</p>';}
 out+=steps.map(function(x){
  return '<div class="rv-step"><b>'+esc(x.nm)+' <small>'+x.min+' min</small></b>'
   +(x.d?'<p class="rv-shd">'+esc(x.d)+'</p>':'')+'<p>'+esc(x.how)+'</p></div>';}).join('');
 /* Done is ritLog's press, which takes today and yesterday and nothing
    older, so the ring is offered on those two days and not on a day it would
    refuse. Edit is for a ritual still running, which is what the builder
    edits. */
 var acts='';
 if(p&&(d===today||d===today-1)&&ritCovers(p,d)){
  var e=ritEntryFor(p,d), on=!!(e&&ritIsDone(e.x));
  acts+='<button type="button" class="btn rv-shdone'+(on?' rv-on':'')+'" data-sh="log" data-id="'+p.id+'" data-d="'+d+'" aria-pressed="'+on+'" aria-label="'
   +esc(on?'Done '+ritDayName(d,today).toLowerCase()+'. Press to take it off':'Mark '+s.nm+' done '+ritDayName(d,today).toLowerCase())+'">'
   +ritRingHtml(p,on,col)+'Done</button>';}
 /* Timer, Release now and Stop, which the Today list's row carried until 21
    November (ritRunActs, ui/ritbank.js). After Done and not ahead of it: the
    sheet puts the keyboard on its first press, and Done is the press this
    pop-up is opened for. */
 acts+=ritRunActs(p,today);
 if(p&&ritActive(p,today))acts+='<button type="button" class="btn" data-sh="edit" data-id="'+p.id+'">'+ritIc('edit')+'Edit</button>';
 if(p)acts+='<button type="button" class="btn" data-sh="del-plan" data-id="'+p.id+'">Delete</button>';
 else if(s.x)acts+='<button type="button" class="btn" data-sh="del-entry" data-i="'+s.i+'">Delete</button>';
 acts+='<button type="button" class="btn rv-shx" data-sh="close">Close</button>';
 return out+'<div class="sh-act rv-sha">'+acts+'</div></div>';}
/* a heavy day's list: every ritual on it, each a row that opens its own sheet */
function ritDaySheet(d,st){
 var segs=ritWeekDay(d,st);
 return '<div class="rv-sh"><div class="rv-shh"><span class="rv-sht"><span class="sh-h plain">'+esc(ritDayName(d,st.today))+'</span></span></div>'
  +(segs.length?'':'<p class="rv-empty">Nothing set.</p>')
  +'<ul class="rv-shl">'+segs.map(function(s,k){
   return '<li><button type="button" class="rv-shr" data-sh="sash" data-d="'+d+'" data-i="'+k+'" style="--c:'+s.col+'">'
    +'<span class="rv-wch rv-wch-'+s.st+'" aria-hidden="true">'+ritSashGlyph(ritSashSeat(s))+'</span>'
    +'<span class="rv-shrn">'+esc(s.nm)+'</span><span class="rv-shs">'+esc(ritSashWord(s))+'</span></button></li>';}).join('')+'</ul>'
  +'<div class="sh-act rv-sha"><button type="button" class="btn rv-shx" data-sh="close">Close</button></div></div>';}
function ritSashOpen(d,i){
 var st=ritRead(), s=ritWeekDay(d,st)[i]; if(!s||typeof sheetOpen!=='function')return false;
 /* an affirmation or challenge block opens its own pop-up, ui/ritbank.js */
 if(s.sc)return ritBankOpen(s.sc.kind==='aff'?{t:'aff'}:{t:'chal', id:s.sc.id});
 /* through the bank's one opener, 21 November, so the block's pop-up has
    RIT.pop like every other and its Timer and Stop reach ritBankAct */
 return ritBankOpen({t:'blk', d:d, nm:s.nm});}
function ritDayOpen(d){
 if(typeof sheetOpen!=='function')return false;
 ritCalCss(); sheetOpen(ritDaySheet(d,ritRead())); ritSheetWire(); return true;}
/* a press in the sheet does its one thing through the page's own writers and
   then redraws the sheet from a fresh read, so the ring a person pressed
   shows what the record now holds. A sash is found again by its name: a
   planned day that is marked done becomes a record entry and moves to the
   front of the day, so its place in the list is not its identity. */
function ritSheetWire(){
 var c=document.getElementById('sheet-card'); if(!c)return;
 c.onclick=function(ev){
  var b=ev.target.closest&&ev.target.closest('[data-sh]'); if(!b||!c.contains(b)||b.disabled)return;
  var a=b.getAttribute('data-sh'), id=b.getAttribute('data-id'), d=+b.getAttribute('data-d');
  switch(a){
   case 'log': {var nm=(c.querySelector('.rv-sht .sh-h')||{}).textContent||'';
    ritLog(id,d);
    var st=ritRead(), segs=ritWeekDay(d,st), k=-1;
    segs.forEach(function(s,j){if(k<0&&s.nm===nm)k=j;});
    if(k>=0){c.innerHTML=ritSashSheet(segs[k],d,st); var f=c.querySelector('[data-sh="log"]'); if(f)f.focus();}
    return;}
   case 'edit': sheetShut(); ritEditOpen(id); return;
   case 'del-plan': sheetShut(); RIT.goneAt='record'; ritDelPlan(id); return;
   case 'del-entry': sheetShut(); RIT.goneAt='record'; ritDelEntry(+b.getAttribute('data-i')); return;
   case 'sash': ritSashOpen(d,+b.getAttribute('data-i')); return;
   case 'close': sheetShut(); RIT.pop=null; return;
   /* everything the bank's pop-up carries, ui/ritbank.js */
   default: if(typeof ritBankAct==='function')ritBankAct(a,b);}};}

/* ---------------- today ----------------
   THE TODAY CARD IS GONE, 21 November, his words, 18 November: "everything
   beneath that, where it says done, planned, missed, the rituals, the
   affirmations, that can go away." Removed in the same commit that put every
   control it carried somewhere else, so none is left with no route:
     Done                 the block's pop-up (ritSashSheet), today and yesterday
     Timer, Stop          the block's pop-up, and the Called for pop-up of a
                          practice already running (ritRunActs, ui/ritbank.js)
     Release now          the block's pop-up, for a release schedule held at four
     Edit                 the block's pop-up, as it already was
     said and did ticks   the affirmations' and a challenge's pop-up, and the
                          challenge's tile
     Move up              dropped, named once: order inside a day is by kind
   ritActiveBody, ritRowsHtml, ritPctHtml, ritRowSeats and ritMove went with it
   (ui/ritual.js). */

/* ---------------- success over time ----------------
   His ten spans, in his order. A month is a calendar month back from today,
   so three months is the same date three months ago; a week and the days are
   counted in days. Today is in every span. */
var RIT_RANGES=[{k:'1y',nm:'1 year',m:12},{k:'6m',nm:'6 months',m:6},{k:'3m',nm:'3 months',m:3},
 {k:'2m',nm:'2 months',m:2},{k:'1m',nm:'1 month',m:1},{k:'2w',nm:'2 weeks',d:14},{k:'1w',nm:'1 week',d:7},
 {k:'5d',nm:'5 days',d:5},{k:'3d',nm:'3 days',d:3},{k:'1d',nm:'1 day',d:1}];
function ritRange(k){for(var i=0;i<RIT_RANGES.length;i++)if(RIT_RANGES[i].k===k)return RIT_RANGES[i]; return RIT_RANGES[4];}
function ritRangeStart(R,today){
 if(R.d)return today-R.d+1;
 var t=ritDateOf(today); return pracDay(new Date(t.getFullYear(),t.getMonth()-R.m,t.getDate(),12))+1;}
/* the first day anything was on the practice record: an entry, or a plan's
   start. Null when there is nothing. */
function ritRecordStart(st){
 var m=null;
 ((CURP&&CURP.rituals)||[]).forEach(function(x){var d=x&&pracDay(x.t); if(d!==null&&d!==undefined&&(m===null||d<m))m=d;});
 st.plans.forEach(function(p){var d=ritStart0(p); if(d!==null&&(m===null||d<m))m=d;});
 return m;}
function ritSpanRead(st,R){
 var today=st.today, t0=ritRangeStart(R,today), rs=ritRecordStart(st), M=ritMore(), days=[];
 var kept=0, missed=0, seat={};
 for(var d=t0;d<=today;d++){
  var X={d:d, pre:(rs===null||d<rs), done:[], miss:[], plan:[]}, seen={};
  if(!X.pre)ritDaySegs(d,st.plans,today).forEach(function(s){
   var k=s.st+'|'+s.nm; if(seen[k])return; seen[k]=1;
   if(s.st==='done'){X.done.push(s); var b=s.x&&s.x.band; if(b)(seat[b]=seat[b]||{})[d]=1; else (seat['']=seat['']||{})[d]=1;}
   else if(s.st==='miss')X.miss.push(s); else if(s.st==='plan')X.plan.push(s);});
  X.st=X.pre?'pre':X.done.length?'done':X.plan.length?'plan':X.miss.length?'miss':'none';
  if(X.st==='done')kept++; if(X.st==='miss')missed++;
  days.push(X);}
 /* the span's minutes and marks went with the figures row, 18 November:
    the strip carries Practised and Marks, and a figure computed here for no
    reader is the drawing nothing reads that the same pass deleted */
 var said={}; M.said.forEach(function(x){if(x[0]>=t0&&x[0]<=today)said[x[0]]=1;});
 /* the law of the week is marked done in this same log (ritLawMark, ui/
    ritlaw.js) and is not a challenge, so it is left out of the count that
    prints "Challenges done" */
 var did=M.did.filter(function(x){return x[0]>=t0&&x[0]<=today&&!RIT_LAW_ID.test(x[1]);}).length;
 var h=ritSnapBefore(new Date(ritDateOf(t0).getTime()-12*3600000).toISOString());
 var bars=BANDS.slice().reverse().concat(['']).filter(function(b){return seat[b];})
  .map(function(b){return {b:b, n:Object.keys(seat[b]).length};});
 return {R:R, t0:t0, today:today, n:today-t0+1, rs:rs, days:days, kept:kept, missed:missed,
  said:Object.keys(said).length, did:did, then:(h&&typeof h.loaded==='number')?h.loaded:null, now:(st.r.loaded||[]).length, bars:bars};}
function ritSpanCell(X,today,small){
 var c=(X.done[0]||X.plan[0]||X.miss[0]||{}).col||'var(--accent)', bg='';
 if(X.done.length>1){var w=100/X.done.length;
  bg=';background:linear-gradient(90deg,'+X.done.map(function(s,k){return s.col+' '+(k*w).toFixed(1)+'% '+((k+1)*w).toFixed(1)+'%';}).join(',')+')';}
 var nm=function(a){return a.map(function(s){return s.nm;}).join(', ');};
 var said=X.pre?'Before your record starts.':([X.done.length?'Done: '+nm(X.done)+'.':'', X.plan.length?'Set: '+nm(X.plan)+'.':'',
  X.miss.length?'Missed: '+nm(X.miss)+'.':''].filter(Boolean).join(' ')||'Nothing was set for this day.');
 var day=ritDayName(X.d,today);
 return {c:c, bg:bg, tip:small?'':rvTip(day,said)+' aria-label="'+esc(day+'. '+said)+'"'};}
function ritSpanGrid(S){
 var today=S.today, wide=S.n>62, pad=ritWc(S.t0), out='';
 if(!wide){
  out='<div class="rv-scal" role="group" aria-label="'+esc(S.R.nm)+', a day to a square">'
   +RIT_WCOL.map(function(w){return '<span class="rv-scw" aria-hidden="true">'+RIT_WD[w]+'</span>';}).join('');
  S.days.forEach(function(X,i){var k=pad+i, Q=ritSpanCell(X,today,S.n>31), dt=ritDateOf(X.d);
   out+='<span class="rv-sc rv-sc-'+X.st+(X.d===today?' rv-now':'')+'" style="grid-row:'+(Math.floor(k/7)+2)+';grid-column:'+(k%7+1)
    +';--c:'+Q.c+Q.bg+'"'+(S.n>31?' aria-hidden="true"':Q.tip)+'><b>'+(dt.getDate()===1?dt.toLocaleDateString('en-GB',{month:'short'})+' ':'')+dt.getDate()+'</b></span>';});
  return out+'</div>';}
 /* a year is weeks as columns, Sunday at the top (SV24), the way a wall planner
    folds a year onto one sheet. One picture and not 365 presses: the
    figures beside it are the read, and the grid is described once. */
 var cols=Math.floor((pad+S.n-1)/7)+1, mon='', lastM=-1;
 for(var w=0;w<cols;w++){var d=S.t0-pad+w*7, dt=ritDateOf(Math.max(d,S.t0));
  if(dt.getMonth()!==lastM){lastM=dt.getMonth(); mon+='<span class="rv-sym" style="grid-column:'+(w+2)+'">'+dt.toLocaleDateString('en-GB',{month:'short'})+'</span>';}}
 out='<div class="rv-syr" role="img" style="--cols:'+cols+'" aria-label="'+esc(S.R.nm+': '+acctDays(S.kept)+' kept and '+S.missed+' missed, a square a day, a column a week.')+'">'+mon
  +['','M','','W','','F',''].map(function(w,i){return '<span class="rv-syw" style="grid-row:'+(i+2)+'">'+w+'</span>';}).join('');
 S.days.forEach(function(X,i){var k=pad+i, Q=ritSpanCell(X,today,true);
  out+='<i class="rv-sc rv-sc-'+X.st+(X.d===today?' rv-now':'')+'" style="grid-column:'+(Math.floor(k/7)+2)+';grid-row:'+(k%7+2)+';--c:'+Q.c+Q.bg+'"></i>';});
 return out+'</div>';}
/* SUCCESS OVER TIME, IN THE RIGHT RAIL, 21 November, approved: moved under
   Accountability and merged with the thirty days of cubes, so the rail holds
   one picture of the record and not two. The ten spans are his, in his order,
   and in a compact rail they are one dropdown, one choice, not ten pills. One
   month draws the cubes, the existing grid with the marks pinned on the days
   that earned them, and its figures are read over the same thirty days the
   cubes and the strip's Missed count, so the three cannot disagree by a day.
   Every other span draws its own grid. The chain from story to work went to
   the Goal's pop-up (ui/ritbank.js, ritPopGoal). */
function ritSuccessHtml(st){
 var R0=ritRange(RIT.span), cube=R0.k==='1m', R=cube?{k:R0.k, nm:R0.nm, d:ACCT_LOOP}:R0, S=ritSpanRead(st,R);
 var sel='<label class="rv-spsel" data-tip-t="Span" data-tip="How far back to look, from a year down to today. One month is the last thirty days.">'
  +'<select data-act="rng" aria-label="Span">'+RIT_RANGES.map(function(x){
   return '<option value="'+x.k+'"'+(x.k===R0.k?' selected':'')+'>'+esc(x.nm)+'</option>';}).join('')+'</select>'+ritIc('down','rv-ic')+'</label>';
 /* THE HONEST PART. A span that reaches back before the record does not
    pretend the record was empty there: those days are drawn hatched and never
    counted as missed, which is the arithmetic in ritSpanRead. */
 /* AN EMPTY STATE SAYS WHAT IS MISSING AND STOPS. It went on to say "This fills
    in, a day at a time, as you keep rituals", which is how the page behaves and
    not a fact about the person, the caption he struck as junk on 27 November,
    CO-33. */
 var note=S.rs===null?'<p class="rv-sparse" data-say="empty">Nothing on your record yet.</p>':'';
 /* THE AFFIRMATIONS AND HELD PLACES LINES ARE GONE, round SW, his words on
    the right rail: "on the right-hand side there's a bunch of text I want
    to get rid of." Both were plain prose over this card's own picture (a
    count of days said and done, and a held-charge figure the rail already
    shows nowhere else, since the Held strip went in an earlier round), the
    third tier text the unpack rule and his own standing ruling on text over
    symbol keep landing on. S.said, S.did, S.then and S.now still come back
    from ritSpanRead (ui/ritcal.js), and are still real reads and not
    invented, but nothing on this card prints them any more. */
 var top=Math.max.apply(null,S.bars.map(function(x){return x.n;}).concat([1]));
 /* KEPT BY POINT IS SHUT AT REST, round SW. His own measure for the right
    rail, "I want everything in that right rail above the fold": this list
    grows one row a point a span's ever kept at, up to the whole seven, and
    rendered open by default it was the one part of the cuts below that could
    still push Avatar past the foot of the rail on a profile with several
    points kept (RW14, measured, not assumed: a rail that scrolls on its own
    at this width is not the same as nothing pushed out of sight). A summary
    and a hover, the fallback this round's own brief named rather than
    loosening the number: the count is always on the row, so the first
    useful fact (how many points, at a glance) is not behind the press,
    and the per point break down is, open or shut carried the house's own
    toggle, rv-more-t, the Rituals and History presses already use. */
 var barsOpen=!!RIT.barsOpen;
 var bars=!S.bars.length?'':'<div class="rv-ana1">'
  +'<button type="button" class="rit-more rv-more-t" data-act="bars" aria-expanded="'+barsOpen+'" aria-controls="rv-barsp"'
  +' data-tip-t="Kept by point" data-tip="Which point on the body each kept day sat at, over '+esc(R.nm.toLowerCase())+'.">'
  +'<span>Kept by point, '+S.bars.length+(S.bars.length===1?' point':' points')+'</span>'+ritIc('down')+'</button>'
  +(barsOpen?'<ul class="rv-sbars" id="rv-barsp">'+S.bars.map(function(x){
   return '<li style="--c:'+(x.b?seatCol(x.b):'var(--dim)')+'"><span class="rv-sbn">'+esc(x.b?ritTagNm(x.b):'No point')+'</span>'
    +'<span class="rv-sbt"><i style="width:'+(100*x.n/top).toFixed(1)+'%"></i></span><span class="rv-sbv">'+acctDays(x.n)+'</span></li>';}).join('')+'</ul>':'')+'</div>';
 var grid=cube?acctCubesHtml(st):ritSpanGrid(S)
  +'<div class="rv-key" aria-hidden="true"><span><i class="rv-k-cube"></i>Kept</span><span><i class="rv-k-cmiss"></i>Missed</span>'
  +'<span><i class="rv-k-pre"></i>Before your record</span></div>';
 return '<section class="rv-sec rv-c rv-c-ana rv-loopw"><div class="rv-hd"><span class="rv-h">Success over time</span>'+sel+'</div>'
  +'<p class="rv-mean">What you kept, over the span you pick. A solid square is a day you kept a ritual, in the colour of its point; an outline is planned; dashed is missed. A mark on a day is one you earned that day. Every figure is a count of days, never a grade.</p>'
  +note+grid+bars+'</section>';}

function ritCalCss(){
 if(document.getElementById('ritcal-css'))return;
 var st=document.createElement('style'); st.id='ritcal-css';
 st.textContent=[
  /* the goals */
  '.rv-goals>.rv-hd{flex-wrap:wrap}',
  '.rv-goals .rv-seg{margin:0}',
  '.rv-gblk{margin:14px 0 0;padding-top:12px;border-top:1px solid color-mix(in srgb,var(--k) 22%,var(--edge))}',
  '.rv-gblk:first-of-type{margin-top:4px}',
  '.rv-gh{display:flex;flex-direction:column;gap:2px;margin:0 0 8px}',
  '.rv-gt{font-size:14.5px;font-weight:600;color:var(--ink)}',
  '.rv-afl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}',
  '.rv-af1{display:flex;align-items:center;gap:6px;border-radius:12px;background:color-mix(in srgb,var(--c) 6%,var(--panel-2));',
  ' border:1px solid color-mix(in srgb,var(--c) 26%,var(--edge));box-shadow:inset 3px 0 0 var(--c)}',
  '.rv-af1.rv-on{border-color:color-mix(in srgb,var(--c) 60%,transparent)}',
  '.rv-aft{display:flex;flex-direction:column;gap:3px;flex:1 1 auto;min-width:0;padding:9px 12px 9px 2px}',
  '.rv-afq{font-size:15.5px;line-height:1.45;color:var(--ink)}',
  '.rv-chn{font-size:14px;font-weight:600;color:var(--c)}',
  '.rv-chn small{font-weight:var(--w-text);color:var(--mid);font-size:13px}',
  '.rv-ch1 .rv-afq{font-size:15px}',
  /* THE WEEK, SV16. Seven day columns, and each day is a column a person reads
     down: the weekday and the date, then that day's rituals. Under 640 of
     stage, a phone, seven named columns are seventy pixels each and a ritual's
     name would wrap to one word a line, so each day becomes a row instead, the
     date at the left and its rituals beside it: the same seven days, read down
     the page instead of across it. */
  '.rv-week{--k:var(--sec-flow);border-color:color-mix(in srgb,var(--k) 38%,transparent);background:color-mix(in srgb,var(--k) 6%,var(--panel))}',
  '.rv-week>.rv-hd{flex-wrap:wrap}',
  '.rv-wkn{display:flex;align-items:center;gap:4px;flex-wrap:wrap}',
  '.rv-wkr{min-width:9.5em;text-align:center;font-size:14px;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums}',
  '.rv-wk0{min-height:44px;margin-left:4px}',
  '.rv-wkg{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}',
  /* THE CELL IS FIXED, SV17: the date, then a body three sashes tall whether
     the day carries none, one or three, so seven cells are one grid */
  /* THE DAY TAG IS INVERTED, SV24, his words: "Days of the week ... they're
     not legible, make those tags at the very top stand out, same with the
     date" and "instead of it being a lighter gray background, for each day
     of the week, invert the color." Measured before this on Ana at 1600: the
     cell was a one percent white wash over the card, about rgb(31,42,49), the
     weekday --dim at 12 pixels, near 4.4 to 1 against it and under the 4.5
     floor the --dim token itself was raised to meet, and the date --mid. So
     the grey wash leaves the cell, and the head of each column becomes a
     solid tag in --ink with --bg type, the same two tokens the page's text
     and ground already are, the other way round: about 17 to 1 in Dark, and
     the light themes invert themselves with no second rule. */
  '.rv-wd1{display:grid;grid-template-rows:auto calc(3 * 44px + 2 * 6px);gap:6px;min-width:0;padding:6px 5px 8px;border-radius:10px;',
  ' background:none}',
  '.rv-wd1.rv-past{background:none;box-shadow:none}',
  /* today is ringed the way a wall calendar rings a day, round RB's rule for
     the grid this replaces, and its date sits in the accent chip */
  '.rv-wd1.rv-now{box-shadow:inset 0 0 0 1.5px var(--accent);background:color-mix(in srgb,var(--accent) 7%,transparent)}',
  '.rv-wdh{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;width:100%;min-height:44px;padding:4px 0;',
  ' border:0;border-radius:8px;background:var(--ink);font:inherit;font-size:13px;font-weight:600;color:var(--bg);cursor:pointer}',
  '.rv-wdh:hover{background:color-mix(in srgb,var(--ink) 84%,var(--bg))}',
  '.rv-wdh:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
  '.rv-wdh b{font-size:15px;font-weight:700;color:var(--bg);font-variant-numeric:tabular-nums}',
  /* today keeps its two marks: the accent ring round the column, and now the
     whole tag in the accent, where before only the date sat in an accent
     chip. A chip inside a solid tag would be a fill on a fill. */
  '.rv-wd1.rv-now .rv-wdh,.rv-wd1.rv-now .rv-wdh b{background:var(--accent);color:var(--on-accent)}',
  '.rv-wd1.rv-now .rv-wdh:hover{background:color-mix(in srgb,var(--accent) 84%,var(--bg))}',
  '.rv-wd1.rv-now .rv-wdh:hover b{background:none}',
  '.rv-wdl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;min-width:0}',
  '.rv-wdl>li{display:block;min-width:0}',
  /* the stagger, 6 pixels a sash, so three on a day read as a stack laid
     down and not as three rows of a table. Desktop only: under 640 a day is
     a row and the sashes sit side by side, where a step would mean nothing. */
  '.rv-wdl>li:nth-child(2){--o:6px} .rv-wdl>li:nth-child(3){--o:12px}',
  /* A SASH. 44 by 44 at the least, the tap floor; done is filled in its seat
     colour, planned is the faint tint outlined in it, missed is the dashed
     edge the Record and the thirty days use for a miss, so the three read the
     same on every calendar here. The dash is a border and not an outline, so
     the keyboard ring has the outline to itself. */
  '.rv-wch{box-sizing:border-box;display:grid;place-items:center;width:calc(100% - var(--o,0px));min-width:44px;height:44px;min-height:44px;',
  ' margin:0 0 0 var(--o,0px);padding:0;border:0;border-radius:9px;font:inherit;cursor:pointer;color:var(--c);',
  ' background:color-mix(in srgb,var(--c) 12%,transparent);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--c) 70%,transparent);',
  ' transition:opacity var(--t-micro) var(--ease-out),transform var(--t-micro) var(--ease-out)}',
  '.rv-wch svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
  '.rv-wch-done{background:var(--c);color:rgba(0,0,0,.78);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.28),inset 0 -3px 0 rgba(0,0,0,.28)}',
  '.rv-wch-miss{background:none;box-shadow:none;border:1.5px dashed var(--dim);color:var(--dim)}',
  '.rv-wmore{background:color-mix(in srgb,var(--edge-2) 18%,transparent);box-shadow:inset 0 0 0 1.5px var(--edge-2);color:var(--ink);font-size:14px;font-weight:600;font-variant-numeric:tabular-nums}',
  'button.rv-wch:hover{transform:translateY(-1px)}',
  'button.rv-wch:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
  /* THE EYE LANDS ON TODAY, SV17. On the week that holds today every other
     day's sashes sit back, so the one column at full strength is the one a
     person came to press; a hover or a focus brings any of them forward. On a
     week cycled away nothing is today and nothing sits back. */
  '.rv-wkg-now .rv-wd1:not(.rv-now) .rv-wch{opacity:.5}',
  '.rv-wkg-now .rv-wd1:not(.rv-now) .rv-wch:hover,.rv-wkg-now .rv-wd1:not(.rv-now) .rv-wch:focus-visible{opacity:1}',
  '.rv-wd0{align-self:center;justify-self:center;color:var(--dim);font-size:14px}',
  '@container (max-width:639px){.rv .rv-wkg{grid-template-columns:minmax(0,1fr);gap:5px}',
  /* a row is one sash tall and padded. Today's date chip, which was drawn a
     size smaller here because at 26 it made today's row three pixels taller
     than the other six, went with SV24: the whole tag is today's mark now,
     the same size as the other six. */
  ' .rv .rv-wd1{box-sizing:border-box;height:56px;grid-template-rows:none;grid-template-columns:44px minmax(0,1fr);align-items:center;gap:10px;padding:6px 10px}',
  ' .rv .rv-wdh{flex-direction:column}',
  ' .rv .rv-wdl{flex-direction:row;height:44px}',
  ' .rv .rv-wdl>li{flex:1 1 0;max-width:120px;--o:0px}',
  ' .rv .rv-wd0{justify-self:start;margin:0}}',
  /* the sheet a sash opens, inside the product's one sheet */
  '.rv-sh{display:flex;flex-direction:column;gap:12px;text-align:left}',
  '.rv-shh{display:flex;align-items:center;gap:12px}',
  '.rv-shg{flex:0 0 44px;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;color:var(--c);',
  ' background:color-mix(in srgb,var(--c) 16%,transparent);box-shadow:inset 0 0 0 1.5px var(--c)}',
  '.rv-shg svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
  '.rv-shg:empty{display:none}',
  '.rv-sht{display:flex;flex-direction:column;gap:2px;min-width:0}',
  '.rv-sht .sh-h{margin:0}',
  '.rv-shs{font-size:13px;color:var(--mid)}',
  /* the bar's own layout lives under .fdock in shell/head.html and does not
     reach a sheet, so the same frame and its tap floor are given here */
  '.rv-shb .rb2{position:relative;display:block;width:100%;min-width:0;min-height:var(--tap);padding:6px 2px 8px;white-space:nowrap;text-align:left}',
  '.rv-shk{display:flex;flex-wrap:wrap;gap:4px 12px;margin:0;font-size:14.5px;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums}',
  '.rv-shk span{font-weight:var(--w-text);color:var(--mid)}',
  '.rv-sh .rv-step{margin:0}',
  '.rv-sh .rv-step b{display:block;font-size:14.5px;color:var(--ink)}',
  '.rv-sh .rv-step b small{font-weight:var(--w-text);color:var(--mid)}',
  '.rv-sh .rv-step p{margin:4px 0 0;font-size:14px;line-height:1.5;color:var(--mid)}',
  '.rv-sh .rv-step p.rv-shd{color:var(--ink)}',
  '.rv-sha{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 0}',
  '.rv-sha .btn{min-height:44px;display:inline-flex;align-items:center;gap:6px}',
  '.rv-shdone svg{width:28px;height:28px;margin-left:-4px}',
  '.rv-shx{margin-left:auto}',
  '.rv-shl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}',
  '.rv-shr{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:4px 10px 4px 4px;border:1px solid var(--edge);border-radius:12px;',
  ' background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer}',
  '.rv-shr:hover{border-color:var(--accent)}',
  '.rv-shr:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
  '.rv-shr .rv-wch{flex:0 0 44px;width:44px;cursor:inherit}',
  '.rv-shrn{flex:1 1 auto;min-width:0;font-size:15px}',
  /* More practices keeps its one label; the chevron turns when it is open */
  '.rv-more-t{display:flex;align-items:center;justify-content:space-between;gap:8px}',
  '.rv-more-t .rv-ic{transition:transform var(--t-micro) var(--ease-out)}',
  '.rv-more-t[aria-expanded="true"] .rv-ic{transform:rotate(180deg)}',
  /* success over time */
  '.rv-rg{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}',
  '.rv-rgb{min-height:44px;padding:0 12px;border-radius:999px;border:1px solid var(--edge-2);background:none;color:var(--mid);font:inherit;font-size:13.5px;cursor:pointer;white-space:nowrap}',
  '.rv-rgb:hover{color:var(--ink);border-color:var(--k)}',
  '.rv-rgb.rv-on{background:var(--k);border-color:var(--k);color:var(--on-accent);font-weight:600}',
  '.rv-rgb:focus-visible,.rv-sc:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
  '.rv-c-ana .rv-fig{--k:var(--sec-discover)}',
  '.rv-sfigs{margin:0 0 10px}',
  '.rv-sparse{margin:0 0 10px;padding:8px 12px;border-radius:10px;font-size:13.5px;line-height:1.5;color:var(--ink);',
  ' background:color-mix(in srgb,var(--edge-2) 16%,transparent);border-left:3px solid var(--edge-2)}',
  '.rv-scal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;max-width:460px;margin:0 0 6px}',
  '.rv-scw{grid-row:1;text-align:center;font-size:12px;color:var(--dim)}',
  '.rv-sc{position:relative;display:block;aspect-ratio:1/1;border-radius:7px;background:color-mix(in srgb,var(--edge-2) 26%,transparent);font-style:normal}',
  '.rv-sc b{position:absolute;left:5px;top:3px;font-size:12px;font-weight:600;color:var(--mid);font-variant-numeric:tabular-nums;white-space:nowrap}',
  '.rv-sc-done{background:var(--c);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.28),inset 0 -4px 0 rgba(0,0,0,.30)}',
  '.rv-sc-done b{color:rgba(0,0,0,.66)}',
  '.rv-sc-plan{background:color-mix(in srgb,var(--c) 12%,transparent);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--c) 70%,transparent)}',
  '.rv-sc-miss{background:none;outline:1.5px dashed var(--dim);outline-offset:-1.5px}',
  '.rv-sc-pre{background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--edge-2) 30%,transparent) 0 2px,transparent 2px 6px)}',
  '.rv-sc-pre b{color:var(--dim)}',
  '.rv-scal .rv-sc{cursor:help}',
  '.rv-scal .rv-sc[aria-hidden]{cursor:default}',
  '.rv-sc.rv-now{box-shadow:0 0 0 2px var(--ink)}',
  /* a square is at most 16 pixels: three months is fourteen columns, and at
     a full fraction each its squares were 46 pixels, a wall of colour rather
     than a planner page. A year at 1600 still fills the card. */
  '.rv-syr{display:grid;grid-template-columns:14px repeat(var(--cols),minmax(0,16px));grid-auto-rows:auto;gap:2px;margin:0 0 6px}',
  '.rv-syr .rv-sc{border-radius:2px}',
  '.rv-syr .rv-sc-miss{outline-width:1px;outline-offset:-1px}',
  '.rv-syr .rv-sc.rv-now{box-shadow:0 0 0 1.5px var(--ink)}',
  '.rv-sym{grid-row:1;font-size:12px;color:var(--dim);white-space:nowrap;overflow:visible}',
  '.rv-syw{grid-column:1;font-size:12px;line-height:1;color:var(--dim);align-self:center}',
  /* the left column: what it is, what it is for, your record, three answers */
  '.rv-sgd{margin:4px 0 0;font-size:13.5px;line-height:1.45;color:var(--ink)}',
  '.rv-sgo{display:flex;flex-wrap:wrap;gap:6px;margin:7px 0 0}',
  '.rv-sgc{display:inline-flex;align-items:center;gap:6px;min-height:28px;padding:2px 10px 2px 8px;border-radius:999px;font-size:12.5px;color:var(--ink);',
  ' background:color-mix(in srgb,var(--c) 12%,transparent);border:1px solid color-mix(in srgb,var(--c) 35%,transparent);cursor:help}',
  '.rv-sgc svg{width:13px;height:13px;fill:none;stroke:var(--c);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;flex:0 0 auto}',
  '.rv-sgc.rv-sgc0{background:none;border-style:dashed;color:var(--mid)}',
  '.rv-sgc:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
  /* the quiet text press, Bring back dismissed at the foot of Called for.
     The card's own Add and Dismiss are ui/ritbank.js's since D-4 */
  '.rv-sgq{background:none;border-color:transparent;color:var(--mid)}',
  '.rv-sgq:hover{color:var(--ink)}',
  '.rv-sgfoot{display:flex;justify-content:flex-end;margin-top:8px}',
  '.rv-saved{--k:var(--accent)}',
  '.rv-svl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}',
  '.rv-sv1{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;border-radius:12px;',
  ' background:color-mix(in srgb,var(--c) 8%,var(--panel-2));border:1px solid color-mix(in srgb,var(--c) 35%,var(--edge))}',
  '.rv-svt{display:flex;flex-direction:column;min-width:0}',
  '.rv-sva{display:flex;gap:6px}',
  /* the thirty days, as a calendar: weekday letters, the date in each cube,
     and the rest of this week ahead */
  '.rv-cbw{grid-row:1;text-align:center;font-size:12px;color:var(--dim)}',
  '.rv-cbd{position:absolute;left:5px;top:3px;font-size:12px;font-weight:600;font-style:normal;color:var(--mid);font-variant-numeric:tabular-nums;pointer-events:none}',
  '.rv-cb-done .rv-cbd{color:rgba(0,0,0,.66)}',
  '.rv-cb-ahead{background:none;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--edge-2) 55%,transparent)}',
  '.rv-cb-ahead.rv-cb-set{background:color-mix(in srgb,var(--c) 10%,transparent);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--c) 60%,transparent)}',
  '.rv-cbp{aspect-ratio:1/1}',
  /* ---- FLAT COLOUR ON EVERY CARD, SV19 ----
     His words: "I asked for more flat color on the cards." SV16 made the
     Called for cards one opaque fill of their seat with nothing outlined, the
     Punch lighting's idiom, and this carries the same treatment to every card
     and row on the page that still had the older three: an outline in the
     card's colour, a five percent wash, and an inset stripe or a bevel. Each
     is now one opaque fill of its colour into the panel and no edge. Opaque
     on purpose, as SV16 recorded, so the still layer behind the stage does
     not show through and make a gradient of the card. State grammar is kept,
     because it is information and not decoration: planned is still an
     outline and missed is still dashed, on the week, the cubes and the key.
     Last in the last sheet the page injects (ritCss, ritStageCss, then this),
     so it wins at equal weight without an important. */
  '.rv .rv-sec,.rvr .rv-sec{border-color:transparent;background:color-mix(in srgb,var(--k) 9%,var(--panel))}',
  '.rv-c-ana .rv-fig,.rv-fig{border-color:transparent;background:color-mix(in srgb,var(--k) 14%,var(--panel))}',
  '.rv-item,.rv-af1,.rv-kp1,.rv-hc,.rv-sv1{border-color:transparent;box-shadow:none;background:color-mix(in srgb,var(--c) 13%,var(--panel-2))}',
  '.rv-item.rv-done,.rv-af1.rv-on{border-color:transparent;background:color-mix(in srgb,var(--c) 24%,var(--panel-2))}',
  '.rv-why,.rv-nxm{border-color:transparent;background:color-mix(in srgb,var(--c) 14%,var(--panel))}',
  '.rv-nxi{border:0;background:color-mix(in srgb,var(--c) 22%,var(--panel))}',
  '.rv-cb-done,.rv-wch-done,.rv-sc-done{box-shadow:none}',
  '.rv-key .rv-k-cube{box-shadow:none}',
  '.rv-wd1.rv-past{box-shadow:none;background:none}',
  '.rv-gone{background:color-mix(in srgb,var(--accent) 12%,var(--panel-2))}',
  /* History, the right menu's one press, SV19: the More practices press's own
     look, a full width row with its chevron, and its panel under it.
     A BUTTON, SV24, his words: "For the history make it a button." It was
     one, a button element, and it did not look like one: rit-more draws no
     fill, a dashed edge and --dim type, and on this page a dashed edge is
     how a missed day is drawn, so it read as an empty slot with a word in it.
     It now wears .btn's own surface (shell/head.html): --panel-2, a solid
     --edge, --ink type, the pill, and --sunk under a hover. No new look is
     made for it. It keeps its width and its chevron, which carries open and
     shut. Practices in the builder keeps the dashed row, because he asked
     this of History only. */
  /* THE PRESS ITSELF MOVED TO THE RAIL'S HEAD, round SW (acs-hist,
     shell/head.html), so .rv-histt is gone: nothing in this file draws that
     button any more. What is left of it here is only the open panel's own
     spacing, which the press still controls by id (#rvhist, aria-controls,
     ui/ritual.js). */
  '.rv-histp>.rv-sec:last-child{margin-bottom:0}'
 ].join('\n');
 document.head.appendChild(st);}
