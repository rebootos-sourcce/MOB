
/* ============================================================
   SOURCE PROFILE SCHEMA v1 · the cross-compatibility contract.
   Every number in the app derives from this and nothing else.
   Versioned so a v2 can migrate rather than break.
   ============================================================ */
/* v2 adds gates. The VERP mix is a cost multiplier of 0.60 to 1.35 on every
   held pattern, and in v1 it was never written down, so a reload silently
   moved every CQ in the app. A v1 profile still loads: gates absent reads as
   zeroes, which is exactly what no story evidence means. Saving upgrades it.
   This touches the cross-compatibility contract with SOURCE, so the bump is
   flagged for his ruling in REVIEW-source.md. */
var SCHEMA_V=2, PKEY='source.profiles';
/* WHAT AN AXIS HOLDS BEFORE ANYTHING IS ENTERED, and the one place it is
   said. blankProfile wrote 0 here while loadProfile filled a missing axis
   with 3 and seed.js measured the seed against 3, so one quantity had two
   answers and a third reader trusting the wrong one. Measured at e9ca1ae:
   read() of a profile with axes:{} gave unread false, 107 addresses
   carrying and DQ 13.6, from charge nobody entered, where the boundary
   (validateProfile, which starts from blankProfile) fills the same gap
   with 0. Every reader of the blank reads this. */
const AXIS_BLANK=0;
function blankProfile(name){
 var p={v:SCHEMA_V, id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),
  name:name||'New profile', created:new Date().toISOString(), updated:null,
  /* from says this soul was filled in and not picked (SOUL_FROM, below) */
  soul:{doms:[0], arcs:[0,1], roots:[], from:'default'},  /* the invariant */
  axes:{},                                          /* nine poled child fetters */
  /* THE NAMED-ADDRESS LAYER, engine/sniff.js's applyStoryAddr, 26 October.
     Additive: an older record has none, which is a record no story ever
     named a specific place in, not a broken one, and no SCHEMA_V bump,
     same standing as p.practice below. Keyed by NODES[].i, the address's
     own number; empty until a story names one. */
  addr:{},
  /* who. name, sex at birth, and the birth moment. Nothing derived is
     stored: the energetics are pure functions of these three strings, so a
     sixth system still costs nothing. timeUnknown is explicit, because an
     unknown birth time changes what can be read and must not be guessed. */
  /* sealed is the stamp from the moment the person pressed save on their own
     identity. Ruled: once it is in, the block rolls up and an edit control is
     what reopens it, because a birth moment does not change and a form left
     open invites somebody to fiddle with the one input that cannot be wrong. */
  who:{first:'', middle:'', last:'', sex:'', sealed:'',
   born:{date:'', time:'', place:'', zone:'', timeUnknown:false}},
  /* PER PROFILE INTERFACE PREFERENCES. quiet is the reduced motion switch the
     phone spec asked for and nothing had built; model is the consent to let a
     story with nothing identifying attached refine the reading, and it is off
     until a person turns it on, because it is a use of their own words. tone
     is the seat tone under a release, and it is off until a person turns it on
     for the same reason in a different organ: it is a sound in their ears.
     voice is the spoken release, and it is ON, the one sound that is: a
     protocol built to be heard that opened silent was the defect recorded at
     TASKS RF10, "pressing begin played nothing". The panel names the voice
     and where it runs before it says a word, and one switch turns it off.
     buzz is the vibration under the release's marks, off like the tone.
     restoff is the person turning off the five minute rest after a release
     (ui/release.js relRestOn, 5 December): the stored fact is the off, the
     way sfxoff is, so every record before it keeps the rest.
     practitioner is round LL's mode, and it is off: it puts a Practitioner
     section in the bar, and a door a person never asked for is a door they
     have to work out how to get rid of. sfx is the interface's own sounds,
     ui/sound.js, and sfxoff is the person turning them off: round OJ, his
     ruling "sound on by default", so the stored fact is the OFF, which a
     profile written before the ruling cannot have set by accident (the old
     sfx:false was the blank's own default and not a choice, so it is
     ignored and kept only so an older record still validates). studio is the
     retired second switch for the ElevenLabs voice. ElevenLabs is now THE
     voice (9 October, no fallback to a browser voice), so the one switch is
     voice above, and studio is kept only so a record written before the
     ruling still validates; nothing reads it. */
  ui:{quiet:false, model:false, tone:false, voice:true, voiceName:'marin', releaseMode:'guided', harmonic:false, audioV2:true, toneVolume:1, voiceVolume:1, buzz:false, restoff:false, practitioner:false, sfx:false, sfxoff:false, onboarded:false, tutorialSeen:false, paidWelcomed:false, studio:false},
  /* what the person said their type is, and what it wrote. null until stated. */
  seed:null,
  /* THE METER. One pattern is one release line delivered: one channel over
     one address. A six channel sweep over one address is six.

     Lines counts every line ever spoken, repeats included, because a person
     may rerun anything as often as they like and that is free. Unique holds
     the keys of the lines run at least once, and that is what the tier
     ladder buys: a tier is not how much you may speak, it is how much new
     ground you may open. It lives on the record and is never derived,
     because a derived count moves when the model moves and then the tier
     gate disagrees with the app about what was run. */
  meter:{lines:0, unique:[], firsts:[], first:null, last:null,
   /* the moment the unique count reached the gift's size, stamped once by
      meterRun. It is a fact about the work, like first and last, and it is
      what the free tier's weeks are counted from (planWeeks, engine/plan.js),
      because nothing in a one file build is there to start a week. */
   giftAt:null,
   /* RELLINES AND TRUTHLINES, round LY. His words: "total number of
      patterns released, total number of patterns installed, over the
      history." lines already counts every line ever spoken, release and
      reframe together; these two split it by channel, the same split
      relCounts already reads for one session. Neither is derived from
      lines at read time, the same reasoning lines itself gives for not
      being derived: a rule that moved would move a number that already
      told somebody what they did. */
   relLines:0, truthLines:0,
   /* HEAVY, round OG. The line keys a person marked heavy while they were
      said, a sorted list with no repeats, and every key in it is also a key
      in unique, because a line that was never opened cannot have been heavy.
      A fact about a line and not about a run, so it is stored here and not
      in RUN.heavy, which is keyed by plan index and pass and is gone when the
      card closes. The rerun reads it (meterRerunOrder). Nothing that prices a
      run reads it: the allowance counts unique and never this. */
   heavy:[],
   /* QUICK RELEASE'S RECEIPTS, 4 December. Quick Release spends from this same
      unique list through meterRun, so a line opened by either route is open
      and a second saying is a repeat, never a second spend. What the key
      check cannot see is the same run settled twice with different keys
      computed the second time (a retried press, a save that failed and a
      retry after it), which looks like fresh ground. So qrSettle keeps the
      run's id here and refuses a run it already holds. runs is the last
      QR_RUNS_MAX receipts, oldest dropped first, {id, at, keys} with keys the
      new ground that run opened; lines is the running total of that ground.
      Nothing here prices a run: the allowance still counts unique. */
   qr:{runs:[],lines:0}},
  /* THE PLAN. Written by the record store from the processor's own state and
     never by the app, because a record a person can edit must not be able to
     grant itself a tier. Everything here is either the processor's word for
     something or a number the processor sent, so a record round trips without
     translation, and translation is where access bugs live.

     There is no customer id, no subscription id, no email and no key. The app
     does not need any of them to answer what somebody may open, and holding an
     identifier it does not need is how a promise about a name gets broken. */
  /* base is null and not 0: null says no host has opened a period yet, and
     planAllowance reads that as the end of the gift. A literal 0 here was read
     as a period opened at nothing, charged the gift against the first free
     week, and read nought left for good. */
  /* ends is the day a stopped plan stops, null for one that renews. Stopping
     on the payment page keeps the status active to the end of the paid month,
     so without it a record read as if nothing had been pressed (ui/auth.js
     authPlanTake says it, planFromServer in engine/plan.js writes it). */
  plan:{tier:'free', status:'', granted:0, carried:0, base:null, since:null, until:null, ends:null},
  /* THE BECOMING HALF. Who you are becoming, what that is for, and what is
     yours to protect. Six values in on the purpose map and nothing derived is
     stored, because a derived value that is also stored is one that can
     drift. */
  avatar:avatarBlank(), purpose:purposeBlank(),
  laws:{}, intake:{answers:{}, done:[], startedAt:null, completedAt:null,
   /* the three blocks stacked under the 63, engine/intakemore.js. Evidence and
      read by no sum. Additive: an older record has none and is filled from this
      blank, with no SCHEMA_V bump. */
   more:ixBlank(), reads:[], rounds:[null,null,null]},
  /* THE RELEASES SINCE EACH LAW WAS ANSWERED, by law: n patterns of new ground
     at the law's seat, counted against the answer on. CQ reads a law as its
     answer lifted by these (engine/compute.js, LIFT_R). Kept beside the answer
     and never written into it, because iqApply rewrites every answered law
     from the raw answers on every read, and a lift stored in p.laws would be
     wiped by opening the Intake. Empty on every record until a release runs. */
  work:{},
  gates:{verp:{aware:0,detach:0,intent:0,ignore:0,attach:0,averse:0},
         lean:{benign:0,malignant:0}},   /* the cost multiplier, v2 */
  story:{entries:[]}, rituals:[], history:[],
  /* THE PRACTICE OBJECTS, engine/practice.js. Additive: an older record has
     none and is filled from this blank, and no SCHEMA_V bump, which is the
     owner's call. p.rituals above is the Ritual tab's day log and is a
     different thing; see PRACTICE-AUDIT.md for why both exist for now. */
  practice:practiceBlank()};
 /* held was 3 on every axis, and this is the profile a new person gets. The
    laws beside it are correctly null, meaning not yet measured, and the charge
    was not given the same honesty. Nobody entered a 3. Zero is the only value
    that is true of a person who has said nothing. */
 CHILD.forEach(function(c){p.axes[c.nm]={held:AXIS_BLANK,opp:0};});
 SI.forEach(function(l){p.laws[l.nm]=null;});        /* null = not yet measured */
 /* the trace graph's stored half, engine/trace.js. Only what cannot be
    derived from the record lives here; everything else is read off it. */
 p.trace=traceNew();
 /* the bank of frozen days, engine/daily.js. Additive: an older record has
    none and is filled from this blank, and no SCHEMA_V bump, which is the
    owner's call. Named here AND at the boundary below, because a key the
    boundary does not name is deleted on the next load. */
 p.summaries=dlyBlank();
 /* what CQ was told it may remember, engine/memory.js. Additive: an older record
    has none and is filled from this blank, and no SCHEMA_V bump. */
 p.memory=memBlank();
 return p;}
/* THE NAMES THIS PRODUCT GIVES A RECORD, WHICH ARE NEVER A PERSON'S. A
   profile's name does two jobs: it labels the record in the list and the
   status line ("Loaded Web reading from the link"), and once a person types
   their own into Settings it is what Summary's plate and the rail's card call
   them, by its first word. The readers knew one label, You, so every other
   name the product writes was printed as a person's: a funnel arrival was
   greeted as "Web" in the largest type on the first screen the 9 October
   ruling lands them on (reviews/funnel-golden-path-2026-10-31.md, F3), and
   a nameless paste would have been greeted as "Imported".
   Each is written here or in a caller and nowhere else:
     You          the default record, engine/profiles.js and ui/personas.js
     New profile  blankProfile above, called with no name
     Imported     validateProfile, a pasted record that carries no name
     unnamed      engine/read.js and pImport's restore, a record that is
                  only ever read and never shown
     Your reading funnel/quiz.html, the record the quiz hands to the app
     Web reading  the same, before 26 December
   The label stays the record's, because the list and the status line need a
   word for it. ownName is how a surface asks whether the person gave one:
   the name as typed, or the empty string. Compared without case, because the
   plate compared after capName and "you" typed by hand meant the same. */
var REC_NAMES=['You','New profile','Imported','unnamed','Web reading','Your reading'];
function ownName(nm){
 var s=String(nm==null?'':nm).trim(), k=s.toLowerCase();
 return REC_NAMES.some(function(x){return x.toLowerCase()===k;})?'':s;}
/* WHICH LAWS ARE SITTING ON THE SEED, AND WHAT THEY WERE SEEDED WITH.
   LAW_DEFAULT is the seed itself and it moved to engine/core.js, which is the
   module that first uses it: this one named the number and core.js printed a
   literal 6 beside a comment about it, and ui/personas.js then named two more
   numbers for the same quantity. One declaration, at the first use. */
var LAW_UNSET={}, LAW_SEED={};
/* WHETHER A SOUL WAS PICKED, the nerve to celestial audit's third gap, 31
   October. Every record is born with Knowledge, under the Architect root, and
   Warrior and Sage (blankProfile above), and loadProfile and validateProfile
   fill the same three into a record that has none. The domain is not a label:
   suscAll reads it, so that soul takes Apathy and Shock at 1.3 times at every
   address carrying them. Nothing on the record said whether a person chose it,
   so somebody who never opened the domain picker read exactly like somebody
   who picked Knowledge. The laws had this problem and solved it with the
   unset marks above; the soul's arrays cannot be null, so it carries its mark
   as soul.from instead.

     'default'   filled in. Nobody has moved it since.
     'picked'    it has moved off what the record held, so somebody chose it.
     absent      a record from before this mark, which is unknown and is never
                 read as either. No SCHEMA_V bump: v1 and v2 records load as
                 they did, and an older build drops the key and reads the soul.

   It is decided at the save, the way a seeded law is (saveProfile), so no
   control has to remember to set it: a soul that differs from the one the
   record held was moved by a person, by undo, or by a worked example loading
   its own. The cost is the law's: a person who opens the picker and leaves
   exactly Knowledge, Warrior and Sage stays default, which understates a
   choice where the old record invented one for everybody. Nothing reads the
   mark yet; what a defaulted soul should do to the weighting is the owner's. */
var SOUL_FROM=['default','picked'];
/* the soul as loadProfile puts it into S, so the save compares like with like */
function soulAsLoaded(s){
 s=(s&&typeof s==='object')?s:{};
 return {doms:(s.doms||[0]).slice(), arcs:(s.arcs||[0,1]).slice(), roots:(s.roots||[]).slice()};}
/* DOMS AND ARCS ARE STORED BY TABLE INDEX, and nothing before this resolved
   one back by name. A record saved under one DOMAINS or ARCH order and
   loaded under a reordered one would silently point at a different domain
   or archetype, validate clean, and never tell anyone. CODE_ARCH already
   gates ARCH's own order and names at build time (codes.js); this is the
   runtime half of the same rule, and it now covers DOMAINS too, which had
   no gate and no runtime defence at all.
   soul.domNm/arcNm are names saved alongside the index, old records have
   neither, and this is the only place that reads them: a present name is
   matched against the live table first, the stored index is read only when
   the name is absent or no longer exists. An old record with no name array
   loads exactly as it always did. */
function soulByName(idx,nm,table){
 idx=idx.slice();
 if(!Array.isArray(nm)||!nm.length)return idx;
 return idx.map(function(i,k){
  var want=nm[k];
  if(want==null)return i;
  if(table[i]&&table[i].nm===want)return i;
  var found=-1;
  table.forEach(function(t,ti){if(found<0&&t.nm===want)found=ti;});
  return found>=0?found:i;});}
/* WHAT A LAW WAS CALLED BEFORE, current name to old. Expression and
   Discernment were the twenty one until the owner ruled that Justice and
   Humility are. A law is keyed by name in every saved profile, so an old name
   is carried across rather than dropped. It lived inside loadProfile and is
   out here because the history rows now carry laws by name too, and a table
   of renames kept in two places is two answers that drift: the next rename
   written into one and not the other would refuse every older row at the
   boundary. Expression is a whole separate law axis in the codex and keeps its
   own name there. */
var LAW_WAS={Justice:'Expression', Humility:'Discernment'};
/* WHICH LAW A STORED KEY NAMES, the current name for a current name or an old
   one, and null for anything else. 24 October, systems audit SG-01.

   The table above was carried across in loadProfile and nowhere else, and no
   record reached loadProfile with the old key still on it: validateProfile
   read the laws and the work by their current names only, pStore keeps what
   validateProfile hands back, and the next save wrote the shorter record over
   the disk. Measured on 23 October, a record holding Expression 9 and
   Discernment 2 read Justice 9 and Humility 2 and CQ 77.6 loaded straight, and
   both as never answered and CQ 72.4 through the boundary, with ok true, no
   error, and neither answer on the disk after one boot and one save. The
   boundary reads the laws and the work through this now, the way the history
   rows below already read lawNow, so one door keeps one rule. */
function lawNameOf(k){
 if(SINAMES.indexOf(k)>=0)return k;
 var cur=Object.keys(LAW_WAS).filter(function(nm){return LAW_WAS[nm]===k;});
 return cur.length?cur[0]:null;}
/* AND THE RECORD THEY CAME FROM, as the object. The release lift reads the work
   of the record the laws in S were loaded from and of no other (lawWork,
   engine/compute.js). It was CURP, and the front door loads a profile into S
   without making it CURP, so read() of a profile carrying work dropped its lift.
   Set wherever S.rec is set, which is here and loadP. */
var LAW_REC=null;
function loadProfile(p){
 if(!p.who)p.who={first:'',middle:'',last:'',sex:'',born:{date:'',time:'',place:'',zone:'',timeUnknown:false}};
 if(!p.who.born)p.who.born={date:'',time:'',place:'',zone:'',timeUnknown:false};
 if(!p.meter)p.meter={lines:0,unique:[],first:null,last:null,giftAt:null};
 if(!Array.isArray(p.meter.unique))p.meter.unique=[];
 if(p.meter.giftAt===undefined)p.meter.giftAt=null;
 /* an older record has no split, which is not a record round LY started
    counting for yet, so it opens at nought rather than at undefined */
 if(typeof p.meter.relLines!=='number')p.meter.relLines=0;
 if(typeof p.meter.truthLines!=='number')p.meter.truthLines=0;
 /* an older record has no heavy marks, which is a record that never marked
    one and not a broken one, so it opens with an empty list */
 if(!Array.isArray(p.meter.heavy))p.meter.heavy=[];
 /* and no Quick Release receipts, which is a record that never ran one */
 qrMeterFill(p.meter);
 /* an older record has no plan, which is a free record and not a broken one */
 if(!p.plan)p.plan={tier:'free',status:'',granted:0,carried:0,base:null,since:null,until:null,ends:null};
 /* a missing baseline is filled as missing. A 0 already on disk is left as
    written and read through the gift floor in planAllowance. */
 if(p.plan.base===undefined)p.plan.base=null;
 /* and a record saved before ends existed renews, which is what it said */
 if(p.plan.ends===undefined)p.plan.ends=null;
 if(!p.avatar)p.avatar=avatarBlank();
 if(!Array.isArray(p.avatar.pairs))p.avatar.pairs=[];
 avatarFill(p.avatar);
 if(!p.purpose)p.purpose=purposeBlank();
 /* a record from before the release lift has done no work since its answers,
    which is exactly what an empty map says */
 if(!p.work||typeof p.work!=='object'||Array.isArray(p.work))p.work={};
 /* a record from before the practice objects has none, which is a record
    nobody has built a practice on yet */
 if(!p.practice||typeof p.practice!=='object'||Array.isArray(p.practice))p.practice=practiceBlank();
 /* and a record from before the daily summary has no bank of days, which is a
    record that has never opened one */
 if(!p.summaries||typeof p.summaries!=='object'||Array.isArray(p.summaries))p.summaries=dlyBlank();
 /* nor anything it was asked to remember */
 if(!p.memory||typeof p.memory!=='object'||!Array.isArray(p.memory.kept))p.memory=memBlank();
 /* soul was the one field this did not fill, and it is the one the next line
    reads without a guard. Six fields were defended and the seventh took the
    boot down. */
 if(!p.soul)p.soul={doms:[0],arcs:[0,1],roots:[],from:'default'};
 /* and a record from before the archetype and axis blocks has no answers to
    them, which is a record that was never asked */
 ixFill(p);
 S.doms=soulByName((p.soul.doms||[0]).slice(),p.soul.domNm,DOMAINS);
 S.arcs=soulByName((p.soul.arcs||[0,1]).slice(),p.soul.arcNm,ARCH);
 S.roots=(p.soul.roots||[]).slice(); buildSoul();
 /* and the self report that seeded the pick, or none, every load, so a
    record without one never reads the last record's (core.js, S.archSelf) */
 S.archSelf=archSelfLoad(p,p.id||null);
 /* a missing axis is an axis nobody entered, so it opens at the blank and
    not at the 3 this used to type, which read a record with axes:{} as a
    person carrying on all nine (AXIS_BLANK, above) */
 CHILD.forEach(function(c){var a=p.axes[c.nm]||{};
  S.charge[c.nm]=a.held!=null?a.held:AXIS_BLANK; S.replace[c.nm]=a.opp||0;});
 /* a record from before this layer has none, which is a record no story
    ever named a specific address in, not a broken one */
 S.addr=Object.assign({},p.addr||{});
 /* an old name's score is carried across rather than dropped back to the
    default a person never entered (LAW_WAS, above) */
 var LAWWAS=LAW_WAS;
 SI.forEach(function(l){
  var v=p.laws[l.nm];
  if(v==null&&LAWWAS[l.nm]!=null&&p.laws[LAWWAS[l.nm]]!=null){
   v=p.laws[LAWWAS[l.nm]]; p.laws[l.nm]=v; delete p.laws[LAWWAS[l.nm]];}
  /* remembered, so saveProfile can tell a default apart from a reading */
  LAW_UNSET[l.nm]=(v==null);
  S.law[l.nm]=(v!=null)?v:LAW_DEFAULT;
  LAW_SEED[l.nm]=S.law[l.nm];});
 gatesLoad(p);   /* absent on a v1 profile, which reads as no story evidence */
 suscAll();      /* so a story applied before compute() lands on this profile */
 /* WHICH RECORD THE WORKING STATE CAME FROM, keyed by the record's id.

    S.who names a PERSONA, and every one of the person's own records is S.who
    0, so S.who cannot tell two of their own records apart. The Intake's
    switcher repoints CURP and loads the other record's field into S, S.who
    stays 0, and saveYou then writes whatever S holds into PEOPLE[0], which is
    the table the person's own record is read back from. Measured on a clean
    page: 2.20 units of held charge in PEOPLE[0] before, 63.00 after one
    saveYou taken while a second own record was loaded, and 63.00 still there
    after loadP(0), so the first record's field was gone for good.

    Same class as the undo leak closed at 88181e6 and the same answer, which
    engine/undo.js argued at length before it was removed: key the thing to the record it came from
    rather than repointing anything, because two attempts at repointing are
    already recorded as worse than the bug. */
 S.rec=p.id||null;
 LAW_REC=p;
 return p;}
function saveProfile(p){
 /* THE SOUL KEEPS ITS MARK, and a soul that moved off what the record held is
    marked picked (SOUL_FROM, above). Absent stays absent while nothing moves. */
 var soulWas=p.soul, soulNow={doms:S.doms.slice(),arcs:S.arcs.slice(),roots:S.roots.slice()};
 var soulMark=(soulWas&&SOUL_FROM.indexOf(soulWas.from)>=0)?soulWas.from:null;
 if(JSON.stringify(soulAsLoaded(soulWas))!==JSON.stringify(soulNow))soulMark='picked';
 if(soulMark)soulNow.from=soulMark;
 /* names, written after the picked/default mark is decided so this never
    changes what that comparison sees (soulAsLoaded's shape is unchanged). */
 soulNow.domNm=S.doms.map(function(i){return (DOMAINS[i]&&DOMAINS[i].nm)||null;});
 soulNow.arcNm=S.arcs.map(function(i){return (ARCH[i]&&ARCH[i].nm)||null;});
 p.soul=soulNow;
 CHILD.forEach(function(c){p.axes[c.nm]={held:S.charge[c.nm],opp:S.replace[c.nm]||0};});
 p.addr=Object.assign({},S.addr);
 /* A LAW NOBODY MEASURED MUST NOT COME BACK MEASURED.

    null in p.laws means not yet measured, and every surface that asks whether
    a person has been read at all counts the non null ones. loadProfile fills
    the working state with 6 for an unmeasured law, because the arithmetic
    downstream needs a number. This line then wrote the whole of S.law back,
    and S.law is never null, so the first save of a blank profile turned all
    twenty one nulls into twenty one sixes.

    Measured: a fresh profile with nothing entered reported 21 of 21 laws
    measured, so unread was false for somebody who had typed nothing, and the
    guards that exist precisely to stop the product reading a stranger off its
    own defaults were all reading false. The bug was invisible because 6 is
    also a plausible score.

    So a law that arrived unmeasured is only written once it holds something
    other than the default it was given. The one case this cannot see is a
    person deliberately setting an unmeasured law to exactly 6, which stays
    unmeasured. That is the honest cost of not having a separate touched flag
    on the control, and it is the right way round: failing to record a 6
    understates what was measured, where the old behaviour invented twenty one
    measurements nobody made. The intake writes p.laws directly and is
    unaffected. */
 SI.forEach(function(l){
  if(S.law[l.nm]==null)return;
  /* Compared against the value this law was SEEDED with, not against a single
     literal. Three callers seeded an unmeasured law and none of them agreed:
     this module said 6, the persona loader said 6.5 and its own fallback said
     5.5. Testing one literal wrote the other two straight through, which is
     the bug wearing a different number. They all read LAW_DEFAULT now, and
     this still compares against the seed rather than against that constant,
     because what is being asked is "has anybody moved this since it was given
     a placeholder" and only the seed the law actually got can answer it. A
     stated type writes real values onto these through seedApply, so the seed
     is not always the default even now. */
  if(LAW_UNSET[l.nm]&&S.law[l.nm]===LAW_SEED[l.nm])return;
  p.laws[l.nm]=S.law[l.nm]; LAW_UNSET[l.nm]=false;});
 gatesSave(p);
 /* THE GIFT'S COUNTER MOVES IN THE SAME WRITE AS THE METER, F13. Every save
    comes through here, the release's included, so the stored counter is never
    a save behind the ground it counts (journeyGiftSync, engine/journey.js). */
 if(p.journey&&p.journey.gift)journeyGiftSync(p);
 p.updated=new Date().toISOString(); p.v=SCHEMA_V;
 return p;}
/* a snapshot is what Analytics plots. derived only, never inputs.

   m IS WHICH ARITHMETIC WROTE THE ROW. cq and dq changed meaning on 25
   September: cq was It*Ig/Rz and is now the laws over 210, dq was an
   uncapped sum over the addresses at 4 or more and is now the 112 over 1120.
   A row written before that carries no m, reads back as 0, and a surface
   comparing two rows must not report the change of formula as a move in the
   person. tier is null while CQ is still filling.

   A ROW STAMPED 3 IS REFUSED. Model 3 put Integrity times Intention divided
   by Resistance inside CQ, was live on this branch on 22 October, and was
   reverted the same day. validateProfile reads m as 0 to CQ_MODEL, so a row
   stamped 3 is refused at the boundary by name, and the record carrying it
   with it, because import is all or nothing. No committed build ever carried
   model 3, so only a local build of this branch could have written one.

   ch IS THE SUPER COMPLEX COUNT, r.sups. The key is from when that rung was
   called character, which the owner retired for it on 23 October. It stays
   ch, because it is on every history row a record already holds and a key
   is identity; only the label a person reads beside it moved.

   ig IS INTEGRITY, r.Ig, 0 to 10, and it is what Summary's "Integrity over
   time" graph plots. Until 5 November no row carried it and seriesRead read
   jq in its place, which is the overshoot of installed opposites past 6: a
   person with every law at 10 was drawn at nothing, and one with every law
   at 2 who overshot their opposites was drawn at 44%. jq stays on the row
   under its own name; ig is the second key beside it, not a rename. */
/* ex AND pull BESIDE cq, 25 December, the formula. A row keeps the total and
   not the 112 values, so what got through on a day can never be worked out
   afterwards. said and did are kept word, the rituals of the week ending at
   the row's own moment; a percentage is theirs to derive and no intention
   figure is stored. becomingSet is only whether the person had said who they
   want to become, never the words. One moment stamps the row and computes it. */
function snapshot(p){
 var now=Date.now(), r=compute(now);
 return {t:new Date(now).toISOString(), m:CQ_MODEL, cq:Math.round(r.CQ*10)/10,
  dq:Math.round(r.DQ*100)/100,
  ex:Math.round(r.EX*10)/10, pull:Math.round(r.PULL*10000)/10000,
  said:r.said, did:r.did, becomingSet:r.becoming!==null,
  sq:Math.round(r.SQm*100)/100, pole:Math.round(r.poleMean*100)/100,
  jq:Math.round(r.JQ*100)/100, ig:Math.round(r.Ig*100)/100, rad:Math.round(r.radiance*1000)/1000,
  loaded:r.loaded.length, sab:r.sabs.length, cx:r.cxs.length, hy:r.hys.length, ch:r.sups.length,
  dark:r.darkB, tier:r.tier, arch:(ARCH[r.pi]||{}).nm||'', lawNow:snapLaws(), sc:ahsSc(r)};}
/* ============================================================
   THE TWENTY ONE, ON EVERY ROW. Ruled 26 September, answering BW Q2:
   "keeping track of the laws over time is excellent, and being able to show
   a graph to show how far you've come." A row carried cq, which is the laws
   summed over 210, and not the laws themselves, so no row could say which law
   moved. This is the twenty one as that same cq read them.

   WHAT IS WRITTEN IS lawNow, NOT THE ANSWER, AND THE KEY IS NAMED FOR IT.
   p.laws is the answers, an input, and a second meaning under that same name
   is a bug that has not happened yet. A law as CQ reads it is the answer
   lifted by the releases at its seat since (engine/compute.js, LIFT_R),
   and the lift is the whole of what a release does to a law. Writing the bare
   answer would draw every release as a flat line, which is the opposite of
   what the graph is for. So the row reconciles with itself: the laws that are
   not null, summed, over 210, times 100, is the row's own cq to within the
   rounding of both. The gate asserts it on every row it writes.

   A LAW NOT YET ANSWERED IS null, the meaning p.laws already gives it, and CQ
   counts it as nothing (lawIn). Writing the six it is seeded with would put a
   reading on the graph that nobody gave.

   THREE PLACES. At a law of 9 one pattern lifts it by under a thousandth and
   four patterns at its seat, which is what a run spread over the body tends
   to leave at each one, by about three thousandths. At two places most runs
   would draw as no move at all. Three costs at most twenty one bytes a row
   over two.

   A ROW WITH NO lawNow KEY WAS WRITTEN BEFORE THIS EXISTED. That is not the same
   as a row whose laws are all null, which is a record read before anything was
   answered, and a reader must keep the two apart (lawSeries, below). Nothing
   back fills an older row: its laws were never recorded and cannot be
   recovered from its cq, which is twenty one numbers folded into one.

   No version bump. The row gains a key, an older row still loads exactly as it
   did, and the record's v stays where it is. An older build reading a newer
   record drops this key on its way in, because the boundary rebuilds each row
   from a whitelist, and loses it at its next save. That is a loss, not a
   break, and it is the same for every field ever added to a row. */
function snapLaws(){
 var o={};
 SINAMES.forEach(function(nm){
  o[nm]=lawIn(nm)?Math.round(lawNow(nm)*1000)/1000:null;});
 return o;}
/* ONE LAW OVER TIME, off the record and nothing else. Rows written before the
   laws were recorded are counted and skipped rather than drawn as a gap or a
   zero, and the count is on the result so a graph can say where its record of
   each law begins. A name that is not one of the twenty one returns null: a
   series for a law that does not exist is not an empty series. An old name is
   read as the law it became. m is carried on every point, because a row
   written under one arithmetic compared with one written under another is a
   change of formula and not a move in the person (CQ_MODEL). */
function lawSeries(p,nm){
 if(SINAMES.indexOf(nm)<0)return null;
 var H=(p&&p.history)||[], pts=[], before=0, unread=0;
 for(var i=0;i<H.length;i++){
  var s=H[i];
  if(!s||!s.lawNow||typeof s.lawNow!=='object'){before++; continue;}
  var v=s.lawNow[nm];
  if(v===undefined&&LAW_WAS[nm]!==undefined)v=s.lawNow[LAW_WAS[nm]];
  if(typeof v!=='number'){unread++; continue;}
  pts.push({t:s.t, v:v, m:s.m});}
 return {law:nm, pts:pts, n:pts.length, of:H.length, before:before, unread:unread,
  first:pts.length?pts[0].v:null, last:pts.length?pts[pts.length-1].v:null,
  /* a direction is only a claim when there are two ends to compare */
  dir:pts.length>1?(pts[pts.length-1].v>pts[0].v?'up'
   :(pts[pts.length-1].v<pts[0].v?'down':'level')):null};}
var PROFILES=[], CURP=null;
/* The engine does not know what a browser is. The host binds a store. With none
   bound the profiles last as long as the process, which is what a headless run
   wants. ui/ui.js binds localStorage. */
/* The default store is a no-op whose set() never throws, so a browser that
   blocks storage left SAVE_OK true and the app reported "Saved." while nothing
   was written. That is the lie this file already forbids. A store has to be
   bound before a save can be claimed. */
var STORE={get:function(){return null;}, set:function(){}}, STORE_BOUND=false;
/* a host binds its own. exported, because module.exports captures the value of
   STORE and not the binding, so an outside caller cannot assign to it. */
/* a new store is a new disk, so the base the two tab merge reads (STORE_SEEN)
   is forgotten: bytes another store held are not this one's history */
function bindStore(get,set,remove){ STORE={get:get,set:set,remove:remove}; STORE_BOUND=true; STORE_SEEN=null; STORE_SEEN_SET=false; STORE_PAST=[]; return STORE; }
/* A DEVICE SETTING IS THE BROWSER'S, NOT THE PERSON'S RECORD.

   The sound switch was written onto the profile with uiSet, which saves the
   profile, so turning sound off while a worked example was open answered
   "Nothing saved on a worked example." The owner hit it on 2 October: "When I
   turn sound effects off, it says nothing saved on worked example. So that's
   a bug." Whether this machine makes a noise is a fact about the machine. It
   has nothing to do with whose record is loaded, a worked example has no
   record to write, and a person on three profiles would have had to turn it
   off three times.

   So it lives under a key of its own in the same bound store, in one small
   object, and never on a profile. It goes through bindStore like everything
   else here, so the engine still never names a browser, and a host that bound
   nothing gets a refusal and not a pretended write. devSet reports what
   happened and the host decides the words, the same split pPersist keeps. A
   key never written reads as null, which is the host's cue to fall back to
   whatever it did before the setting existed. */
var DEVKEY=PKEY+'.device';
function devRead(){
 try{ var t=STORE.get(DEVKEY), o=t?JSON.parse(t):{};
  return (o&&typeof o==='object'&&!Array.isArray(o))?o:{};
 }catch(e){ return {}; }}
function devGet(k){
 var o=devRead(); return Object.prototype.hasOwnProperty.call(o,k)?o[k]:null; }
/* read back after the write, because a store that swallows a write and says
   nothing is the failure this file refuses everywhere else */
function devSet(k,v){
 if(!STORE_BOUND)return {ok:false, err:'NoStore'};
 var o=devRead(); o[k]=v;
 try{ var txt=JSON.stringify(o); STORE.set(DEVKEY,txt);
  if(STORE.get(DEVKEY)!==txt)return {ok:false, err:'NotKept'};
  return {ok:true, err:null};
 }catch(e){ return {ok:false, err:(e&&e.name)||'error'}; }}
/* EVERYTHING THAT COMES OFF THE DISK GOES THROUGH THE BOUNDARY.

   This was the last route into the product that did not, and it was filed as a
   gap this morning and left. What it cost: a profile written by an earlier
   build has no `soul`, loadProfile reads `p.soul.doms` on line 88 without a
   guard, and the throw takes the boot down with it. Measured on a profile in
   the shape an earlier build saved: the centre canvas came back 0 by 0 and the
   console carried "Cannot read properties of undefined (reading 'doms')".
   That is the owner's report of the centre not rendering, and it only ever
   reproduced for somebody who had used the product before.

   validateProfile is exactly the right instrument for it and always was: a
   missing field is an older profile and is filled from the blank, which is the
   standing rule. A record it refuses is kept rather than dropped, because a
   person's own data is not ours to discard in silence, and the caller is told
   so it can say something true.

   A profile store is the one place a refusal must not be fatal: one bad record
   must not take the other nine with it. */
var STORE_REFUSED=[], STORE_KEPT=[];
/* AN UNREADABLE STORE IS NOT AN EMPTY ONE, AND IT WAS TOLD APART FROM ONE BY
   NOTHING.

   A parse failure and a value that is not a list both returned [], which is
   exactly what a first visit returns, so the boot read a truncated store as
   "no profile yet", called pNew, and pNew's own write replaced the key.
   Measured on a real record cut to 60 percent of its bytes: 954 bytes on disk
   before the boot, a blank "You" of 1562 bytes after it, nothing on the status
   line and no copy of the old bytes anywhere. The same for a store holding
   {"v":2}. That is the whole record, gone during the boot and before a single
   save, on a failure a person cannot see and did not cause.

   So the bytes are set aside under a key of their own before anything can
   write, verbatim, and read back to prove they landed. The key carries the
   time, so a second failure on another day never lands on the first one's
   copy. If the set aside does not land, which is likely exactly when the cut
   was a full store, pPersist refuses every write over the key for the session:
   the only copy of a person's record is not ours to overwrite, and a refused
   save reports itself where a silent one did not. The engine reports, and the
   host decides the words (storeUnread, below). */
var STORE_UNREAD=null;
function storeSetAside(txt,why){
 var key=PKEY+'.unreadable.'+Date.now().toString(36), kept=false;
 try{ STORE.set(key,txt); kept=(STORE.get(key)===txt); }catch(e){}
 STORE_UNREAD={why:why, bytes:txt.length, key:kept?key:null};
 return [];}
function pStore(){
 var raw, txt=STORE.get(PKEY);
 STORE_UNREAD=null; STORE_REFUSED=[]; STORE_KEPT=[];
 /* the bytes this tab now knows, the base pPersist merges a meter against */
 storeSeen(txt,true);
 try{ raw=JSON.parse(txt||'[]'); }catch(e){ return storeSetAside(String(txt),'it does not parse'); }
 if(!Array.isArray(raw)) return storeSetAside(String(txt),'it is not a list of profiles');
 var out=[];
 for(var i=0;i<raw.length;i++){
  var v=validateProfile(raw[i],{stored:true});
  if(v.ok){ out.push(v.profile); }
  else {
   STORE_REFUSED.push({i:i, name:(raw[i]&&raw[i].name)||'unnamed',
    errs:(v.errs||[]).slice(0,3)});
   /* KEPT MEANS KEPT ON THE DISK, NOT KEPT IN MEMORY.

      The comment here said a refused record is kept rather than dropped, and
      that was a lie by omission: it was held in PROFILES' place for the
      session and then erased by the next pPersist, which writes the whole
      validated array back over the key. Measured: two records on disk, one
      refused, one pSave, disk holds one.

      The raw bytes are held verbatim and written back beside the good ones, so
      a record this version cannot read survives for a version that can. It is
      never loaded and never shown. It is simply not destroyed. */
   STORE_KEPT.push(raw[i]); }}
 return out;}
/* what the boundary would not take, for a host that wants to say so */
function storeRefused(){ return STORE_REFUSED.slice(); }
/* and the store it could not read at all: null when it read, otherwise why,
   how many bytes, and the key the copy is under, null if the copy failed. */
function storeUnread(){ return STORE_UNREAD?Object.assign({},STORE_UNREAD):null; }
/* The empty catch here meant a save that failed on quota or blocked storage
   told nobody, and the intake button said "Saved" regardless. The engine still
   does not render anything: it reports, and the UI decides what to show. */
var SAVE_OK=true, SAVE_ERR=null;
/* what this tab last read from or wrote to the key. Unset until the store is
   first read, so a tab that never read has no base to merge against. */
var STORE_SEEN=null, STORE_SEEN_SET=false;
/* why the last join was refused, in words, or null (storeJoin, engine/join.js) */
var JOIN_WHY=null;
function pPersist(){
 if(!STORE_BOUND){ SAVE_OK=false; SAVE_ERR='NoStore'; return false; }
 /* the one copy of a store nobody could read is still under the key */
 if(STORE_UNREAD&&!STORE_UNREAD.key){ SAVE_OK=false; SAVE_ERR='UnreadableStore'; return false; }
 /* the records the boundary would not read go back untouched, at the end, so
    a save never costs a person data this version happens not to understand. */
 var all, payload, prior;
 /* Read old durable bytes before attempting a replacement. This lets the
    engine restore the prior snapshot if an adapter writes corrupt bytes and
    then returns without throwing. */
 try{ prior=STORE.get(PKEY); }
 catch(e){ SAVE_OK=false; SAVE_ERR=(e&&e.name)||'ReadBeforeWrite'; return false; }
 /* ANOTHER TAB WROTE SINCE THIS ONE LAST READ OR WROTE, so what it holds is
    joined in before this write replaces it (storeJoin, engine/join.js). It was
    the meter alone until 24 December, and a story, a ritual day and every
    challenge day the other tab had kept went with the write. Only then: when
    the disk still holds what this tab last saw there is nobody else's work to
    keep, and a single tab saves exactly what it saved before. A join that
    cannot be made safely is a save that did not happen, and says so. */
 var joined=null, seenWas=STORE_SEEN; JOIN_WHY=null;
 if(STORE_SEEN_SET&&prior!==STORE_SEEN&&prior!==null&&prior!==undefined){
  joined=storeJoin(prior,STORE_SEEN);
  if(!joined.ok){ SAVE_OK=false; SAVE_ERR='OtherTab'; JOIN_WHY=joined.why;
   if(JOIN_HOST)try{JOIN_HOST({refused:joined.why});}catch(e){}
   return false; }
  STORE_SEEN=prior;}
 /* POINTS SETTLE ON EVERY DURABLE WRITE (engine/progress.js), for the record
    in hand only, and never on a worked example. A settle that cannot apply
    leaves the receipts as they were and the save goes on, because a point
    must never cost a person their write; pointsRead still counts what is
    due. A write that fails puts the receipts back, so memory never holds a
    point the disk was not given. */
 var pgOwn=null, pgHad, pgNew;
 if(typeof CURP!=='undefined'&&CURP&&PROFILES.indexOf(CURP)>=0&&typeof progressSettle==='function'
  &&!(typeof showOnly==='function'&&showOnly(CURP))){
  try{
   var pgAdd=progressSettle(CURP,Date.now());
   if(pgAdd.credits.length){
    var pgNext=progressApply(CURP,pgAdd);
    if(pgNext.ok){pgOwn=CURP; pgHad=CURP.progress; pgNew=pgAdd.credits; CURP.progress=pgNext.progress;}}
  }catch(e){}
 }
 /* AND THE OTHER TAB'S ROWS GO BACK OUT WITH THEM. A refused write that left
    them in memory, or left this tab believing it had seen them, had the next
    save read them as rows this tab took off. */
 var pgBack=function(){if(pgOwn){if(pgHad===undefined)delete pgOwn.progress; else pgOwn.progress=pgHad;}
  if(joined){joined.back(); STORE_SEEN=seenWas;}};
 all=PROFILES.concat(STORE_KEPT); payload=JSON.stringify(all);
 var restoreValue=(prior===null||prior===undefined)?'[]':prior;
 function restorePrior(){
  try{
   var current=STORE.get(PKEY);
   if(prior===null||prior===undefined){
    if(current===null||current===undefined)return true;
    if(typeof STORE.remove!=='function'){ SAVE_ERR='RollbackUnavailable'; return false; }
    STORE.remove(PKEY);
    current=STORE.get(PKEY);
    if(current!==null&&current!==undefined){ SAVE_ERR='RollbackMismatch'; return false; }
    return true;
   }
   if(current===prior)return true;
   STORE.set(PKEY,restoreValue);
   if(STORE.get(PKEY)!==restoreValue){ SAVE_ERR='RollbackMismatch'; return false; }
   return true;
  }catch(e){ SAVE_ERR='RollbackFailed'; return false; }
 }
 try{
  STORE.set(PKEY,payload);
  /* A silent ignore is failure. A non-throwing but corrupt write is also
     failure and must not replace the prior durable profile. */
  if(STORE.get(PKEY)!==payload){
   SAVE_OK=false; SAVE_ERR='ReadbackMismatch';
   restorePrior(); pgBack();
   return false;
  }
  SAVE_OK=true; SAVE_ERR=null;
  if(joined)storeSeen(prior,true); storeSeen(payload);
  /* counted only once the write is on the disk, and in its own guard: a count
     that throws must not turn a save that landed into one that failed */
  if(joined&&joined.moved&&JOIN_HOST)try{JOIN_HOST({saved:true});}catch(e){}
  if(pgOwn&&typeof ACT_HOST==='function')try{
   var pgStep=progressSteps(pgHad&&pgHad.credits,pgNew,Date.now());
   if(pgStep.length)ACT_HOST(pgStep);}catch(e){}
 }catch(e){
  SAVE_OK=false; SAVE_ERR=(e&&e.name)||'error';
  /* set() can mutate storage before an adapter throws, or readback itself can
     fail after the write. Restore only if the durable bytes actually changed. */
  restorePrior(); pgBack();
 }
 return SAVE_OK; }
function saveState(){ return {ok:SAVE_OK, err:SAVE_ERR}; }
function pNew(name){ var p=blankProfile(name); PROFILES.push(p); CURP=p; pPersist(); profMark(p); return p; }
/* A SAVE REPORTS WHETHER IT SAVED. This returned CURP, an object, so every
   caller testing it got true whatever the disk did, and accDelete's guard
   `if(!pSave())` could never fire: a delete that failed to write said
   "Deleted from this browser" and left the record where it was. That is the
   one write in the product where a false claim is worst. */
/* AND A SAVE ONTO SOMETHING THAT IS NOT IN THE RECORD LIST CANNOT LAND, SO IT
   SAYS SO RATHER THAN REPORTING THE WRITE IT DID NOT MAKE.

   pPersist writes PROFILES. A profile outside that array is never written, and
   this returned pPersist's answer regardless, so the caller was told the disk
   had taken a record that was never offered to it. That was invisible while the
   persona loader pushed its scratch profiles onto PROFILES, because then
   everything was in the list: the price of that was a demo persona landing in
   the person's own store, which is the leak ui/personas.js now refuses. Fixing
   the leak is what makes this path reachable, so the report comes with it. The
   host decides what to say; this only reports what happened. */
/* THE WEEK'S ROW RIDES IN THE SAME WRITE, 4 December (tlCapture, engine/
   capture.js). Every save that lands writes the current week's value per
   address, so the Timeline has real weeks from the day it shipped and none
   invented before it. Written after the record is known to be a record and
   taken back on a refusal, the way pSnap takes its history row back, so a
   week never lands on the disk with a save the person was told failed. */
function pSave(){ if(!CURP)return false; saveProfile(CURP);
 if(PROFILES.indexOf(CURP)<0){ SAVE_OK=false; SAVE_ERR='NotARecord'; return false; }
 var tl0=tlHold(CURP); tlTry(CURP,tl0);
 /* and the receipts due, in this same single write (engine/achieve.js,
    ca-10), put back with the week if the write is refused */
 var ac0=(typeof achHold==='function')?achHold(CURP):undefined;
 if(typeof achTry==='function')achTry(CURP,Date.now(),{cq:achCqNow()});
 if(!pPersist()){ tlBack(CURP,tl0); if(typeof achBack==='function')achBack(CURP,ac0); return false; }
 if(typeof achTold==='function')achTold(CURP,ac0);
 return true; }
/* the timeline as it stood, for a refused write to put back. Rows are
   replaced whole by tlCapture and never written into, so the list's copy is
   the whole of it; undefined is a record that had none, and stays without. */
function tlHold(p){ return Array.isArray(p.timeline)?p.timeline.slice():undefined; }
function tlBack(p,held){ if(held===undefined)delete p.timeline; else p.timeline=held; }
/* AND A WEEK THAT CANNOT BE READ NEVER COSTS THE SAVE IT RIDES IN. The row
   is a reading of the field, compute() writes it, and a throw there would
   otherwise take the person's own write down with it. The week is put back
   as it was and the save goes on; the next save reads the week again. */
function tlTry(p,held){ try{ return tlCapture(p); }catch(e){ tlBack(p,held); return null; } }
/* checked before the push, so a history nobody can read does not grow */
/* AND A REFUSED WRITE TAKES ITS ROW BACK OUT. The row was pushed and left in
   memory when pPersist failed, so the next save that did land wrote it to disk
   with a timestamp from a moment the person was told nothing was saved, and a
   second press after a refusal wrote two. pSaveSnap below already rolled its
   staged row back; this is the same truncation. */
function pSnap(){ if(!CURP)return false;
 if(PROFILES.indexOf(CURP)<0){ SAVE_OK=false; SAVE_ERR='NotARecord'; return false; }
 var n=CURP.history.length;
 CURP.history.push(snapshot(CURP));
 if(!pPersist()){ CURP.history.length=n; return false; }
 return true; }
/* COMMIT A RECORD AND ITS SNAPSHOT IN ONE STORE WRITE. A finished release
   changes the working state and then snapshots it. Calling pSave followed
   by pSnap wrote twice: the first write could land while the second failed,
   leaving a release without its history row. Save the current engine state,
   stage one snapshot, and write once. If storage refuses, remove the staged
   row so a later retry cannot silently save a phantom duplicate. */
function pSaveSnap(){
 if(!CURP)return false;
 var history=null, n=null, tl0=null, ac0=null, acHeld=false;
 try{
  saveProfile(CURP);
  if(PROFILES.indexOf(CURP)<0){ SAVE_OK=false; SAVE_ERR='NotARecord'; return false; }
  history=Array.isArray(CURP.history)?CURP.history:(CURP.history=[]);
  n=history.length;
  var row=snapshot(CURP);
  history.push(row);
  /* and the week's row, pSave's reason, in this same single write */
  tl0=tlHold(CURP); tlTry(CURP,tl0);
  /* and the receipts due, pSave's reason (engine/achieve.js, ca-10) */
  if(typeof achTry==='function'){ ac0=achHold(CURP); acHeld=true; achTry(CURP,Date.now(),{cq:achCqNow()}); }
  if(!pPersist()){ history.length=n; tlBack(CURP,tl0); tl0=null;
   if(acHeld){ achBack(CURP,ac0); acHeld=false; } return false; }
  if(acHeld)achTold(CURP,ac0);
  return true;
 }catch(e){
  if(history&&n!==null)history.length=n;
  if(tl0!==null)tlBack(CURP,tl0);
  if(acHeld)achBack(CURP,ac0);
  SAVE_OK=false; SAVE_ERR=(e&&e.name)||'error';
  return false;
 }
}
/* NOT OFF A WORKED EXAMPLE. An example's scratch record carries the tier four
   plan loadP stamps on it, and pImport still takes a tier a record declares
   (J11 in PLAN.md, held open by tests/plan-selfgrant.js), so Export on an
   example and Load on the person's own was two presses from a free profile
   to a tier four one: the cheat the 16 October ruling names, by another door.
   Refused by the one rule (engine/showonly.js), and null is what a caller
   reads as nothing to copy. */
function pExport(){ if(showRefuse('export'))return null;
 var o=CURP?saveProfile(CURP):null, rc=o&&typeof rcptOf==='function'?rcptOf(CURP.id,true):[];
 /* and its releases, which are kept beside the record (engine/capture.js) and
    were left behind. A build older than this one passes over the key. */
 return JSON.stringify(rc.length?Object.assign({},o,{receipts:rc}):o,null,1); }
/* ============================================================
   THE BOUNDARY. Everything above this line trusts its input
   because the app wrote it. Everything a person can paste in
   does not get that. loadProfile accepted a charge of 9999 and
   pImport pushed a malformed profile onto PROFILES and moved
   CURP onto it before loadProfile could throw, so a bad paste
   left the app holding it with no way back.

   A missing field is an older profile and is filled from the
   blank. A field of the wrong type or out of range is corruption
   or an attack, and it is refused by name. Nothing is silently
   clamped, because a clamped 9999 reads as a 10 a person never
   entered, and this file already forbids lying about what
   happened.
   ============================================================ */
var NUM=function(v){return typeof v==='number'&&isFinite(v);};
function vRange(errs,path,v,lo,hi){
 if(v===undefined||v===null)return null;
 if(!NUM(v)){errs.push(path+' is not a number');return null;}
 if(v<lo||v>hi){errs.push(path+' is '+v+', outside '+lo+' to '+hi);return null;}
 return v;}
/* ============================================================
   THE TWO NESTED BAGS. Both escaped the boundary above.

   plan refuses customer, subscription, email, key, secret and token by name.
   rituals was accepted on one condition, that each entry is an object, so a
   ritual arrived with no errors at all carrying a track that is not a track,
   a seat that is not a seat, a step naming no practice, a negative length, a
   five thousand character when where the surface caps at forty, a hundred
   thousand character note, and the keys secret and email: refused by name one
   level up and passed silently one level down. story.entries was a bare
   slice, and three surfaces call .slice and .length on entry.text.

   A CLOSED KEY SET RATHER THAN A SECOND DENY LIST. OB_NEVER in outbox.js
   names about forty things that may never leave the device, and it is the
   wrong table to import here: it is about what goes out rather than what
   comes in, and it names date, key, type, story and answers, which are
   legitimate field names elsewhere in this same profile. OB_KEYS is the
   posture worth copying instead, and a closed set refuses what nobody thought
   of rather than only what somebody did, including the field whoever adds one
   six months from now forgets to declare. The gate then asserts that every
   name on OB_NEVER is refused inside both bags, so the deny list still
   protects them and there is no second copy of it to drift.
   ============================================================ */
function vKeys(errs,path,x,allow){
 Object.keys(x).forEach(function(k){
  if(allow.indexOf(k)<0)errs.push(path+' may not carry '+k);});}
function vDate(errs,path,t){
 if(typeof t!=='string'||isNaN(new Date(t).getTime())){
  errs.push(path+' is not a date'); return null;}
 return t;}
/* A CEILING IS REFUSED AND NEVER TRUNCATED, which is obValidate's rule and is
   the same reason: a silently cut sentence reads back to the person as
   something they never said. */
function vStr(errs,path,s,cap){
 if(typeof s!=='string'){errs.push(path+' is not a string'); return null;}
 if(cap&&s.length>cap){
  errs.push(path+' is '+s.length+' characters and the cap is '+cap); return null;}
 return s;}
/* WHAT A RITUAL MAY CARRY. t, track, band, steps and min are the original
   five. when, where and done were added later, so an older entry has none of
   the three and they are filled rather than required. */
var RIT_KEYS=['t','track','band','steps','min','when','where','done'];
/* The when and where cap, and ui/ritual.js writes this into the two inputs
   rather than repeating 40, because the boundary and the surface have to agree
   about it and the two places in this repository that used the number 6 had to
   agree and did not. */
var RIT_PLAN_MAX=40;
/* The tracks, the steps and the longest ritual there is, read off the practice
   library rather than typed here. A practice added to that table is accepted
   by the boundary the moment it exists, and a step naming nothing is refused
   without anybody having to remember this file. The minutes ceiling is the
   whole library summed, which is every practice picked once and is the longest
   ritual the builder can produce. */
var RIT_TRACK={}, RIT_STEP={}, RIT_MIN_MAX=0;
PRACTICE.forEach(function(pr){
 RIT_TRACK[pr.track]=1; RIT_STEP[pr.k]=1; RIT_MIN_MAX+=pr.min;});

/* ============================================================
   THE SHAPE AND THE TARGET OF A GENERATED RITUAL.

   His design for the ring: "it tells you how many you're actually supposed to
   do in the session. So if it's four things, you'll have four dashes. If you've
   got ten, then you'll have ten dashes."

   The ring is built and the generator was not feeding it. Measured by the seat
   that built it: 50 of the 52 rows the engine's queue generates carried a
   target of one, so every ring in the panel was a single dash, and the counts
   that make the idea visible existed only in the nine rows the owner wrote
   himself. A parameter that does not vary is a parameter nobody can read.

   A target of one was not a reading, it was a literal typed at each of four
   push sites. So the three shapes are told apart HERE, off the tables, and a
   target is returned only for the shape that is a count.

   WHICH FIELD, NAMED, because a derivation nobody can check is a magic number
   with a better story:

     A PRACTICE IS A WINDOW AND ITS PARAMETER IS `PRACTICE[].min`. The practice
     library carries exactly two numbers per row, min and tier. tier is a
     difficulty and min is a duration, and neither is a count of anything a
     person does twice. So a practice has no count, and a thing with no count is
     not a count shape: it is a span with an edge, held or crossed once, which
     is the window. The minutes are what it costs and the window already takes
     one dash on that page, so nothing here invents a number and the parameter
     line gets a real field instead of a literal.

     A RELEASE IS A COUNT AND ITS TARGET IS THE NUMBER OF LINES THERE ARE TO
     SPEAK. Where the axis has one of the owner's printed production cards the
     target is `cardDepth`, the paired lines that card actually carries on a
     side: five for Anger, Sad and Anticipation, which is five statements in the
     session and five dashes. Where it does not, the 3C generator is what
     supplies the lines, and its escalation curve is five bands of ten in
     `C3_BAND`, one band being the nervous system pacing the spec calls non
     negotiable. So the session is one band, and the target is that band's own
     size read off `lo` and `hi`. Ten.

     THE TWO SIDES OF A CARD ARE READ AT THEIR FLOOR. cardDepth takes a pole and
     the masculine and feminine sides carry five each on all three cards today,
     so the two agree and nothing is being chosen. The floor is taken rather
     than either side by name, so if a card is ever written with an uneven pair
     the target is the number of lines the thinner side can actually give.

     AND IF THE BANDS EVER STOP AGREEING, THIS REFUSES. A run opens at the band
     the charge puts it in and the generator does not know which, which is only
     safe while every band is the same size. C3_BAND_N is null the moment they
     differ, and a null target draws as unknown rather than as ten.

     A STANCE HAS NONE UNTIL THE DAY SUPPLIES ONE. A law with no practice
     against it is practised when a moment asks for it, so before the day has
     tested it there is no number, and one dash would be a claim.

   WHAT IS STILL HIS. Whether a release session is one band of ten or the whole
   channel of fifty, and whether a sitting is honestly a window and therefore
   marked held or broken rather than counted. Both are named in the report and
   neither is decided here.

   NOTHING RECOGNISED IS REFUSED BY NAME. An argument naming no practice, no
   axis and no law returns a null shape and says so, rather than defaulting to a
   count of one, which is the defect this exists to remove.
   ============================================================ */
var RIT_SHAPES=['count','window','stance'];
/* the size of one band of the escalation curve, off C3_BAND rather than typed,
   and null if the five ever stop agreeing. */
var C3_BAND_N=(function(){
 var seen={};
 C3_BAND.forEach(function(b){seen[b.hi-b.lo+1]=1;});
 var k=Object.keys(seen);
 return k.length===1?+k[0]:null;})();
function ritTarget(o){
 var q=o||{};
 if(q.practice){
  var pr=null;
  PRACTICE.forEach(function(x){if(x.k===q.practice)pr=x;});
  if(!pr)return {shape:null, target:null, src:null,
   because:'no practice in the library is keyed '+q.practice};
  return {shape:'window', target:null, minutes:pr.min, what:pr.nm,
   unit:null, period:null, src:'PRACTICE[].min',
   because:pr.nm+' is '+pr.min+' minutes and the library carries no count for '
    +'it, so it is one span held or crossed and not a number of things'};}
 if(q.axis){
  /* THE NODE TABLE'S CHARGE COLUMN IS NOT THE NINE AXES, which a release row
     hands straight in. Measured on NODES: 12 rows carry Sadness, 13 Resentment
     and 12 Joy, and none of those three is one of the nine. CHG2FET is the
     engine's own map from the charge vocabulary to the axis, keyed lowercase,
     and it answers Sadness with Sad. It has no answer for Joy, which is not one
     of the nine at all, or for Resentment, which the sniffer rules a composite
     of Anger and Apathy: two axes means two cards and there is no single count,
     so both are refused by name below rather than rounded to the nearer axis. */
  var ax=CHARGES.indexOf(q.axis)>=0?q.axis
   :(CHG2FET[String(q.axis).toLowerCase()]||null);
  if(!ax)return {shape:null, target:null, src:null,
   because:q.axis+' is in the node table\'s charge column and is not one of the '
    +'nine axes, and nothing maps it to one, so there is no card and no count'};
  var m=cardDepth(ax,'m'), f=cardDepth(ax,'f');
  var printed=Math.min(m,f);
  if(printed>0)return {shape:'count', target:printed, unit:'lines',
   period:'a run', axis:ax, src:'cardDepth('+ax+')',
   because:'the printed card for '+ax+' carries '+printed
    +' paired lines on a side, and the session is every line on it'};
  return {shape:'count', target:C3_BAND_N, unit:'lines', period:'a run', axis:ax,
   src:C3_BAND_N===null?null:'C3_BAND[].lo and .hi',
   because:C3_BAND_N===null
    ?'the escalation bands are no longer one size, so which band a run opens '
     +'at decides the count and nothing here knows it'
    :ax+' has no printed card, so the lines come off the generator, whose '
     +'curve is five bands of '+C3_BAND_N+' and whose session is one band'};}
 if(q.law&&SINAMES.indexOf(q.law)>=0)
  return {shape:'stance', target:null, law:q.law, unit:null, period:null,
   src:'SI',
   because:q.law+' is a law and not a practice, so the day decides when it is '
    +'tested and how often, and there is no count until it has'};
 return {shape:null, target:null, src:null,
  because:'nothing here names a practice, one of the nine axes or one of the '
   +'twenty one laws, so there is no shape to read and no target to give'};}
function vRitual(errs,i,x){
 var path='rituals['+i+']';
 if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(path+' is not an object'); return null;}
 vKeys(errs,path,x,RIT_KEYS);
 var q={};
 /* THE DAY IS REQUIRED AND IS NEVER INVENTED. pracDay reads t and the streak
    is counted in the days it returns, so filling a missing t from now would
    hand somebody a day they did not practise, which is the 9999 that reads as
    a 10 wearing a different hat. Every ritual the app has ever written carries
    t, so requiring it cannot refuse an older profile. */
 var t=vDate(errs,path+'.t',x.t);
 if(t!==null)q.t=t;
 /* A TRACK OR A SEAT NOBODY RECORDED IS LEFT EMPTY RATHER THAN NAMED, the way
    an unmeasured law is left null. Defaulting to Body and Root would write a
    diagnosis nothing measured. Nothing reads either one back off a saved
    ritual yet, so empty costs nothing here and a default would cost the
    truth. */
 /* '' IS THE EMPTY THIS FUNCTION ITSELF WRITES, so it must read back. Found
    round OG: a ritual with no track or seat passed once, came out as '' and
    the next pass refused its own output, so pStore loaded no profile and the
    person's profile vanished at boot. Empty is read as nobody recorded it. */
 q.track='';
 if(x.track!==undefined&&x.track!==''){
  if(RIT_TRACK[x.track])q.track=x.track;
  else errs.push(path+'.track is not a track in the practice library: '+x.track);}
 q.band='';
 if(x.band!==undefined&&x.band!==''){
  if(BANDS.indexOf(x.band)>=0)q.band=x.band;
  else errs.push(path+'.band is not a point: '+x.band);}
 /* A STEP NAMES A PRACTICE OR IT NAMES NOTHING, and ritSteps drops what it
    cannot find, so an unnamed step reads on the surface as a ritual with fewer
    steps than it was saved with. A list longer than the library is not a
    ritual either: the builder writes one entry per practice picked, so the
    count of practices is the most a ritual can hold, and that bound is also
    what stops one valid key arriving a hundred thousand times. */
 q.steps=[];
 if(x.steps!==undefined){
  if(!Array.isArray(x.steps))errs.push(path+'.steps is not a list');
  else if(x.steps.length>PRACTICE.length)
   errs.push(path+'.steps holds '+x.steps.length+', which is more than the '
    +PRACTICE.length+' practices there are');
  else x.steps.forEach(function(k,j){
   if(RIT_STEP[k])q.steps.push(k);
   else errs.push(path+'.steps['+j+'] names no practice: '+k);});}
 /* the length, in minutes, and a negative one was the finding. Not floored:
    every minute in the library is whole, so a fraction can only come from a
    hand written file and rounding it would be a silent edit. */
 q.min=0;
 var mn=vRange(errs,path+'.min',x.min,0,RIT_MIN_MAX);
 if(mn!==null)q.min=mn;
 ['when','where'].forEach(function(f){
  q[f]='';
  if(x[f]===undefined)return;
  var s=vStr(errs,path+'.'+f,x[f],RIT_PLAN_MAX);
  if(s!==null)q[f]=s;});
 /* DONE IS NOT FILLED, AND THAT IS DELIBERATE. ledgerRead reads an entry with
    no done key at all as practised, because minutes planned and minutes
    practised were one number until they were split and a person's history is
    not ours to delete over a schema change. Writing done:false here would move
    every older ritual out of the practised column on the way through the
    boundary. It is a boolean from the builder and a stamp from the control
    that marks the day done, so both are taken and nothing else is. */
 if(x.done!==undefined){
  if(typeof x.done==='boolean')q.done=x.done;
  else{
   var d=vDate(errs,path+'.done',x.done);
   if(d!==null)q.done=d;}}
 return q;}
/* WHAT A STORY ENTRY MAY CARRY. The same four since the first build, and two
   optional ones since round OB: lex, the lexicon version that read it
   (19.B6, LEX_VERSION in engine/sniff.js), and asked, what Source AI asked
   about it (20.H5, srcAsked in engine/sourceai.js). And a third since round
   QB: ob, what the person answered on the onboarding sheet that committed it
   (vEntryOb, below).

   ob WAS WRITTEN BEFORE IT WAS DECLARED HERE, and that cost every person who
   finished onboarding their whole profile on the next visit: obCommit put ob
   on the entry, this list did not name it, and the boot refused the record,
   "story.entries[0] may not carry ob". The closed set did its job, which is
   to refuse what nobody declared. The defect was a writer that shipped
   without a rule here, so the rule now sits beside the list it extends.
   reread, 18 December, is declared here before any host writes it for that
   reason (vEntryReread, below; lexSweep, engine/relex.js). */
var ENT_KEYS=['t','text','imprints','bands','lex','asked','ob','verdicts','placed','behave','reread','moved','heard'];
/* WHAT THE COMMIT MOVED, 22 December (storyDiff, engine/sniff.js): c by
   feeling, a by address, v and l by gate tally, each a signed amount. Missing
   is an entry from before it was kept, and stays missing. */
function vEntryMoved(errs,path,x){
 if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(path+' is not an object'); return null;}
 var bad=errs.length, out={};
 vKeys(errs,path,x,['c','a','v','l']);
 var known={c:function(k){return CHARGES.indexOf(k)>=0;}, a:function(k){return !!BY[k];},
  v:function(k){return Object.prototype.hasOwnProperty.call(VERPMIX,k);},
  l:function(k){return Object.prototype.hasOwnProperty.call(LEANMIX,k);}};
 Object.keys(known).forEach(function(g){
  if(x[g]===undefined)return;
  if(!x[g]||typeof x[g]!=='object'||Array.isArray(x[g])){errs.push(path+'.'+g+' is not an object'); return;}
  var o={};
  Object.keys(x[g]).forEach(function(k){
   if(!known[g](k)){errs.push(path+'.'+g+' may not carry '+k); return;}
   var v=vRange(errs,path+'.'+g+'.'+k,x[g][k],-1e6,1e6);
   if(v!==null)o[k]=v;});
  out[g]=o;});
 return errs.length>bad?null:out;}
/* WHAT ONBOARDING WRITES, read off obCommit in ui/onboard.js and nowhere else:

     pick    which of OB_STARTS the person picked, by position, or null
     feel    which of OB_FEELS, by position, -1 for Not sure, or null
     place   which of OB_PLACES, by position, -1 for Not sure, or null
     yes     the node ids they said yes to on the mirror
     no      the node ids they said no to
     fixes   their corrections, word for word, only when there were any

   The three lists are engine data (engine/data/onboarding.js) so a position
   is checked against the list it points into, and a position past the end is
   refused by name rather than read as the last one. pick has no Not sure on
   the sheet, so -1 is refused there and taken for the other two.

   yes and no are node ids, refused by name when no node carries the id, when
   one repeats, or when the same id is both. OB.ans holds one answer per id,
   so the writer cannot produce either, and a record that carries one did not
   come from it.

   MISSING IS NOT ANSWERED. An entry from before onboarding wrote ob, or one
   the Story tab committed, has no ob and keeps none: filling one would claim
   the person was shown a mirror they never saw, the same lie the lex stamp
   refuses above. Inside an ob that is present, a missing pick, feel or place
   is null and a missing yes or no is empty, so a field added to ob later
   does not refuse the ones written before it. fixes is taken as text is: a
   string, and no length is invented, for the reason the text has none. */
var ENT_OB_KEYS=['pick','feel','place','yes','no','fixes'];
function vEntryOb(errs,path,x){
 if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(path+' is not an object'); return null;}
 var bad=errs.length;
 vKeys(errs,path,x,ENT_OB_KEYS);
 var q={pick:null, feel:null, place:null, yes:[], no:[]};
 [['pick',OB_STARTS,false],['feel',OB_FEELS,true],['place',OB_PLACES,true]].forEach(function(f){
  var v=x[f[0]];
  if(v===undefined||v===null)return;
  if(typeof v!=='number'||v!==Math.floor(v)||(v<0&&!(f[2]&&v===-1))||v>=f[1].length){
   errs.push(path+'.'+f[0]+' is not a position in its list of '+f[1].length
    +(f[2]?' or -1 for Not sure':'')+': '+v);
   return;}
  q[f[0]]=v;});
 var seen={};
 ['yes','no'].forEach(function(f){
  var v=x[f];
  if(v===undefined)return;
  if(!Array.isArray(v)){errs.push(path+'.'+f+' is not a list'); return;}
  v.forEach(function(i,j){
   var ip=path+'.'+f+'['+j+']';
   if(typeof i!=='number'||!BY[i]){errs.push(ip+' names no node: '+i); return;}
   if(seen[i]){errs.push(ip+(seen[i]===f?' repeats ':' is also a '+seen[i]+': ')+i); return;}
   seen[i]=f; q[f].push(i);});});
 if(x.fixes!==undefined){
  if(!Array.isArray(x.fixes))errs.push(path+'.fixes is not a list');
  else{
   var fx=[];
   x.fixes.forEach(function(s,j){
    var v=vStr(errs,path+'.fixes['+j+']',s);
    if(v!==null)fx.push(v);});
   q.fixes=fx;}}
 return errs.length>bad?null:q;}
/* WHAT THE PERSON ANSWERED IN THE JOURNAL, TASKS.md SK1, 16 November. The
   writer is evKept in engine/evidence.js and nothing else, read off it:

     seat   a seat key, the sniffer's own (K2BAND), the seat the answer is about
     v      yes, no, fix or unsure, the four the ledger takes (EV_VERDICT)
     fix    a correction's own words, the shape ob.fixes uses: a string, and
            no length invented. Taken since 29 November, when EV_KEEP_FIX
            was turned on after the privacy words said these words are kept
            a second time; refused by name on any build where it is off, and
            on any answer but fix

   Every other rule is vEntryOb's. Missing is an older entry, or one nothing
   was answered about, and stays missing: filling it would claim the person
   was asked. A seat repeated is refused by name, because the writer keeps
   one row a seat, so a record carrying two did not come from it. */
var ENT_VERDICT_KEYS=['seat','v','fix'];
function vEntryVerdicts(errs,path,x){
 if(!Array.isArray(x)){errs.push(path+' is not a list'); return null;}
 if(x.length>evKeptMax()){errs.push(path+' holds '+x.length+', which is more than the '
  +evKeptMax()+' points there are'); return null;}
 var bad=errs.length, out=[], seen={};
 x.forEach(function(r,j){
  var rp=path+'['+j+']';
  if(!r||typeof r!=='object'||Array.isArray(r)){errs.push(rp+' is not an object'); return;}
  var b0=errs.length;
  vKeys(errs,rp,r,ENT_VERDICT_KEYS);
  if(!K2BAND[r.seat])errs.push(rp+'.seat names no point: '+r.seat);
  else if(seen[r.seat])errs.push(rp+' repeats '+r.seat);
  if(!EV_VERDICT.hasOwnProperty(r.v))errs.push(rp+'.v is not an answer: '+r.v);
  var q={seat:r.seat, v:r.v};
  if(r.fix!==undefined){
   if(!EV_KEEP_FIX)errs.push(rp+'.fix is a correction\'s own words, which this build does not keep');
   else if(r.v!=='fix')errs.push(rp+'.fix belongs only to a correction, not to '+r.v);
   else{var f=vStr(errs,rp+'.fix',r.fix); if(f!==null)q.fix=f;}}
  if(errs.length>b0)return;
  seen[r.seat]=1; out.push(q);});
 return errs.length>bad?null:out;}
/* WHERE THE PERSON SAID IT SITS, 5 December. The writer is srcPlaceMoves in
   engine/sourceai.js and nothing else, read off it:

     seat   the sniffer's seat key the body question was about (K2BAND)
     at     the seat key the person's place word sits at, never seat itself,
            because the writer keeps no row for an answer that moves nothing
     w      their place word, a string, as typed or said

   w is not checked against today's place table. The table is the lexicon's
   and moves with it (lex, above, is the stamp for that), so a word seated
   when the entry was written and not seated by a later build is still what
   the person said; refusing it would refuse the record for a change the
   person never made. storyPlace reads seat and at, and w only to carry it.

   Every other rule is vEntryVerdicts'. Missing is an older entry, or one
   where nobody was asked or the answer moved nothing, and stays missing:
   filling it would claim the person said where. A seat repeated is refused
   by name, because the writer keeps one row a seat. */
var ENT_PLACED_KEYS=['seat','at','w'];
function vEntryPlaced(errs,path,x){
 if(!Array.isArray(x)){errs.push(path+' is not a list'); return null;}
 var max=Object.keys(K2BAND).length;
 if(x.length>max){errs.push(path+' holds '+x.length+', which is more than the '+max+' points there are'); return null;}
 var bad=errs.length, out=[], seen={};
 x.forEach(function(r,j){
  var rp=path+'['+j+']';
  if(!r||typeof r!=='object'||Array.isArray(r)){errs.push(rp+' is not an object'); return;}
  var b0=errs.length;
  vKeys(errs,rp,r,ENT_PLACED_KEYS);
  if(!K2BAND[r.seat])errs.push(rp+'.seat names no point: '+r.seat);
  else if(seen[r.seat])errs.push(rp+' repeats '+r.seat);
  if(!K2BAND[r.at])errs.push(rp+'.at names no point: '+r.at);
  /* at may be the seat itself since 22 December: a place CQ named and the person agreed to moves nothing and is
    kept for their release lines (storyPlaces). */
  var w=vStr(errs,rp+'.w',r.w);
  if(w!==null&&!w.trim())errs.push(rp+'.w is empty');
  if(errs.length>b0)return;
  seen[r.seat]=1; out.push({seat:r.seat, at:r.at, w:w});});
 return errs.length>bad?null:out;}
/* WHICH BEHAVIOURS THE ENTRY SAID, 5 December. The writer is srcBehaveKept
   in engine/sourceai.js and nothing else, read off it: an object keyed by a
   behaviour kind from SRC_BEHAVE_ORDER, each value the number of times the
   writer said it as their own. A kind the reader does not know is refused by
   name, never dropped, for the reason bands refuses a seat that does not
   exist: srcBehaveSeen would count weight under a behaviour no card can
   answer. A count is a whole number from one, because the writer keeps no
   row for a behaviour it did not find, and a fraction or a 9999 is refused
   by name rather than rounded or clamped into a count the person never
   wrote. No cue and no words are taken: the field carries keys and counts
   only, which is the narrow reading of DESIGN-sniffer.md question 12.
   Missing is an older entry, or one that said no behaviour, and stays
   missing: filling it from the text would be the earlier entry read again. */
function vEntryBehave(errs,path,x){
 if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(path+' is not an object'); return null;}
 var bad=errs.length, out={};
 Object.keys(x).forEach(function(k){
  if(SRC_BEHAVE_ORDER.indexOf(k)<0){errs.push(path+' names no behaviour: '+k); return;}
  var v=x[k];
  if(!NUM(v)||v!==Math.floor(v)||v<1||v>1e6){errs.push(path+'.'+k+' is not a count from 1: '+v); return;}
  out[k]=v;});
 return errs.length>bad?null:out;}
/* WHAT SEAQ HEARD (engine/heard.js): names and a seat, never words. */
var ENT_HEARD_KEYS=['feeling','habit','seat','whose','sure'];
function vEntryHeard(errs,path,x){
 if(!Array.isArray(x)||x.length>HEARD_MAX){errs.push(path+' is not a list of at most '+HEARD_MAX); return null;}
 var bad=errs.length, out=[];
 x.forEach(function(r,j){
  var rp=path+'['+j+']';
  if(!r||typeof r!=='object'||Array.isArray(r)){errs.push(rp+' is not an object'); return;}
  var b0=errs.length; vKeys(errs,rp,r,ENT_HEARD_KEYS);
  var feels=Object.keys(HEARD_FEELINGS).map(function(k){return HEARD_FEELINGS[k];});
  if(r.feeling!==''&&feels.indexOf(r.feeling)<0)errs.push(rp+'.feeling names no feeling: '+r.feeling);
  if(r.habit!==''&&heardHabit(r.habit)!==r.habit)errs.push(rp+'.habit names no habit: '+r.habit);
  if(r.seat!==''&&!K2BAND[r.seat])errs.push(rp+'.seat names no point: '+r.seat);
  if(HEARD_WHOSE.indexOf(r.whose)<0)errs.push(rp+'.whose is not known: '+r.whose);
  if(typeof r.sure!=='boolean')errs.push(rp+'.sure is not true or false');
  if(errs.length===b0)out.push({feeling:r.feeling,habit:r.habit,seat:r.seat,whose:r.whose,sure:r.sure});});
 return errs.length>bad?null:out;}
function vEntry(errs,i,x){
 var path='story.entries['+i+']';
 if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(path+' is not an object'); return null;}
 vKeys(errs,path,x,ENT_KEYS);
 var q={};
 var t=vDate(errs,path+'.t',x.t);
 if(t!==null)q.t=t;
 /* NO LENGTH IS INVENTED FOR THE TEXT. The story box enforces no cap on
    purpose: it is the one field in the product a person is asked to fill with
    prose, so there is no surface number to check against and guessing one here
    would refuse an entry somebody wrote. What is checked is that it is a
    string, because Imprints and Analytics both call .slice and .length on it
    with no guard, so one imported number in place of a text threw the surface
    rather than the import. An entry is its text and no writer has ever omitted
    it, so a missing one is corruption rather than an older record. */
 var tx=vStr(errs,path+'.text',x.text);
 if(tx!==null)q.text=tx;
 /* the count the entry's last reading found, printed beside the date. The
    boundary never recomputes it. Since 18 December it is not only what the
    commit found: lexSweep (engine/relex.js) reads an entry again when the
    lexicon has moved and replaces this and bands in place, on the owner's
    ruling, and keeps what the commit found in reread.was, so what the person
    was told at the time is still on the record. */
 q.imprints=0;
 var im=vRange(errs,path+'.imprints',x.imprints,0,1e6);
 if(im!==null)q.imprints=im;
 /* bands is keyed by the sniffer's own seat keys, so a key that is not one of
    them is refused by name rather than dropped. Analytics reads it as
    e.bands[B2K[seat]] and Imprints maps every key through K2BAND, so a key
    neither table holds is weight sitting at a seat that does not exist. */
 q.bands={};
 if(x.bands!==undefined){
  if(!x.bands||typeof x.bands!=='object'||Array.isArray(x.bands))
   errs.push(path+'.bands is not an object');
  else Object.keys(x.bands).forEach(function(k){
   if(!K2BAND[k]){errs.push(path+'.bands names no point: '+k); return;}
   var v=vRange(errs,path+'.bands.'+k,x.bands[k],0,1e6);
   if(v!==null)q.bands[k]=v;});}
 /* THE LEXICON THAT READ IT, 19.B6. Missing is an entry from before the stamp
    and stays missing: filling it with today's version would claim today's
    lexicon read words it never saw, which is the lie the stamp exists to
    prevent. Present, it is the form lexVersion writes or it is refused by
    name. An older version is not an error; that is what it is for. */
 if(x.lex!==undefined){
  if(typeof x.lex!=='string'||!LEXV_RE.test(x.lex))
   errs.push(path+'.lex is not a lexicon version: '+x.lex);
  else q.lex=x.lex;}
 /* WHAT SOURCE AI ASKED, 20.H5. A question kind and a seat key, and the one
    outcome the page saw. Never text, and a row carrying anything else is
    refused rather than stripped, so a field nobody declared cannot ride in
    on a known one. Missing is an older entry, or one nothing was asked
    about, and reads as nothing asked. */
 if(x.asked!==undefined){
  if(!Array.isArray(x.asked))errs.push(path+'.asked is not a list');
  else if(x.asked.length>srcAskedMax())
   errs.push(path+'.asked holds '+x.asked.length+', which is more than the '
    +srcAskedMax()+' kinds and points there are');
  else{
   var ak=[];
   x.asked.forEach(function(r,j){
    var ap=path+'.asked['+j+']';
    if(!r||typeof r!=='object'||Array.isArray(r)){errs.push(ap+' is not an object');return;}
    var bad=0;
    Object.keys(r).forEach(function(k){
     if(['k','seat','a'].indexOf(k)<0){errs.push(ap+' may not carry '+k);bad++;}});
    if(SRC_KINDS.indexOf(r.k)<0){errs.push(ap+'.k is not a question kind: '+r.k);bad++;}
    if(r.seat!==null&&!K2BAND[r.seat]){errs.push(ap+'.seat names no point: '+r.seat);bad++;}
    if(SRC_OUTCOMES.indexOf(r.a)<0){errs.push(ap+'.a is not an outcome: '+r.a);bad++;}
    if(!bad)ak.push({k:r.k, seat:r.seat, a:r.a});});
   q.asked=ak;}}
 /* WHAT THE ONBOARDING SHEET WAS TOLD, round QB. Missing stays missing:
    vEntryOb above says why. */
 if(x.ob!==undefined){
  var ob=vEntryOb(errs,path+'.ob',x.ob);
  if(ob)q.ob=ob;}
 /* WHAT THE PERSON ANSWERED IN THE JOURNAL, SK1. Missing stays missing:
    vEntryVerdicts above says why. */
 if(x.verdicts!==undefined){
  var vd=vEntryVerdicts(errs,path+'.verdicts',x.verdicts);
  if(vd)q.verdicts=vd;}
 /* WHERE THE PERSON SAID IT SITS, 5 December. Missing stays missing:
    vEntryPlaced above says why. */
 if(x.placed!==undefined){
  var pl=vEntryPlaced(errs,path+'.placed',x.placed);
  if(pl)q.placed=pl;}
 /* WHICH BEHAVIOURS IT SAID, 5 December. Missing stays missing:
    vEntryBehave above says why. */
 if(x.heard!==undefined){
  var hd=vEntryHeard(errs,path+'.heard',x.heard);
  if(hd)q.heard=hd;}
 if(x.behave!==undefined){
  var bh=vEntryBehave(errs,path+'.behave',x.behave);
  if(bh)q.behave=bh;}
 /* READ AGAIN UNDER A NEWER LEXICON, 18 December. Missing stays missing:
    vEntryReread says why. */
 if(x.reread!==undefined){
  var rr=vEntryReread(errs,path+'.reread',x.reread,x.lex);
  if(rr)q.reread=rr;}
 if(x.moved!==undefined){
  var mv=vEntryMoved(errs,path+'.moved',x.moved);
  if(mv)q.moved=mv;}
 return q;}
/* THE RE-READ, written by lexSweep (engine/relex.js) and by nothing else: at,
   when it was last read again; n, how many times; was, the reading the commit
   made, {lex, imprints, bands}, lex null for an entry from before the stamp.
   Missing is an entry never read again, which is most of them, and reads as
   that. A key it does not name is refused by name, and so is a re-read with
   no lex beside it, because a re-read always stamps the lexicon that made it:
   an entry claiming the one without the other is not one this product wrote. */
var REREAD_KEYS=['at','n','was'], REREAD_WAS_KEYS=['lex','imprints','bands'];
function vEntryReread(errs,path,x,lex){
 if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(path+' is not an object'); return null;}
 var bad=errs.length, out={};
 vKeys(errs,path,x,REREAD_KEYS);
 if(typeof lex!=='string')errs.push(path+' is present with no lex on the entry');
 var at=vDate(errs,path+'.at',x.at); if(at!==null)out.at=at;
 if(!NUM(x.n)||x.n!==Math.floor(x.n)||x.n<1||x.n>1e6)errs.push(path+'.n is not a count from 1: '+x.n);
 else out.n=x.n;
 var w=x.was;
 if(!w||typeof w!=='object'||Array.isArray(w))errs.push(path+'.was is not an object');
 else{
  vKeys(errs,path+'.was',w,REREAD_WAS_KEYS);
  var o={};
  if(w.lex===null)o.lex=null;
  else if(typeof w.lex!=='string'||!LEXV_RE.test(w.lex))errs.push(path+'.was.lex is not a lexicon version: '+w.lex);
  else o.lex=w.lex;
  var im=vRange(errs,path+'.was.imprints',w.imprints,0,1e6); if(im!==null)o.imprints=im;
  o.bands={};
  if(!w.bands||typeof w.bands!=='object'||Array.isArray(w.bands))errs.push(path+'.was.bands is not an object');
  else Object.keys(w.bands).forEach(function(k){
   if(!K2BAND[k]){errs.push(path+'.was.bands names no point: '+k); return;}
   var v=vRange(errs,path+'.was.bands.'+k,w.bands[k],0,1e6);
   if(v!==null)o.bands[k]=v;});
  out.was=o;}
 return errs.length>bad?null:out;}
/* AN OLDER AVATAR GAINS WHAT THE BLANK CARRIES, round RB, and nothing it
   already holds is touched. Called where a record is filled, so a profile in
   memory from before this build reads like a new one. */
function avatarFill(av){
 if(!av)return av;
 var b=avatarBlank(), st=avatarStatus(av);
 Object.keys(b).forEach(function(k){if(av[k]===undefined)av[k]=b[k];});
 av.status=st;
 ['arch','load0','tags','subs'].forEach(function(k){
  if(!av[k]||typeof av[k]!=='object'||Array.isArray(av[k]))av[k]={};});
 if(AV_STATUS.indexOf(av.status)<0)av.status=avatarStatus(av);
 return avatarEnsureIds(av);}
/* ctx is optional. ctx.stored says the record is this device's own, read back
   at boot or reopened from the list, and not an import: the summaries and the
   journey then keep a date the device clock wrote ahead of today rather than
   refusing the whole record over it (dlyValidate and journeyValidate say why).
   Every other rule holds the same either way. */
function validateProfile(o,ctx){
 var errs=[], stored=!!(ctx&&ctx.stored);
 if(!o||typeof o!=='object'||Array.isArray(o))return {ok:false, errs:['not an object']};
 if(!NUM(o.v)||o.v<1||o.v>SCHEMA_V)errs.push('schema version '+o.v+' is not 1 to '+SCHEMA_V);
 var p=blankProfile(typeof o.name==='string'?o.name:'Imported');
 p.v=NUM(o.v)?o.v:SCHEMA_V;
 if(typeof o.id==='string')p.id=o.id;
 if(typeof o.created==='string')p.created=o.created;
 if(typeof o.updated==='string')p.updated=o.updated;
 /* the nine axes. A KEY THE BOUNDARY DOES NOT NAME IS REFUSED BY NAME, 24
    October, systems audit SG-09, here and in the laws, the work and the gates
    below. Each of them read only the keys it knew and dropped the rest with ok
    true: a record carrying Sadness, the spelling the codes table maps to Sad,
    loaded with Sad at the blank and nothing said. No build has written any
    other axis or any other key inside one, so this refuses only a file this
    product did not write. */
 if(o.axes&&typeof o.axes==='object'){
  Object.keys(o.axes).forEach(function(k){
   if(!CHILD.some(function(c){return c.nm===k;})){errs.push('axes may not carry '+k);return;}
   var a0=o.axes[k];
   if(a0&&typeof a0==='object')Object.keys(a0).forEach(function(f){
    if(f!=='held'&&f!=='opp')errs.push('axes.'+k+' may not carry '+f);});});
  CHILD.forEach(function(c){
  var a=o.axes[c.nm]; if(!a||typeof a!=='object')return;
  var h=vRange(errs,'axes.'+c.nm+'.held',a.held,0,10);
  var q=vRange(errs,'axes.'+c.nm+'.opp',a.opp,0,10);
  if(h!==null)p.axes[c.nm].held=h;
  if(q!==null)p.axes[c.nm].opp=q;});}
 /* THE NAMED-ADDRESS LAYER, 26 October. Keyed by NODES[].i, the address
    itself; a key that names no node is refused by name, the same
    boundary the trace graph already holds its own node references to
    (BY[i], above). */
 if(o.addr&&typeof o.addr==='object'&&!Array.isArray(o.addr)){
  Object.keys(o.addr).forEach(function(k){
   var i=+k;
   if(!Number.isFinite(i)||!BY[i]){errs.push('addr may not carry '+k);return;}
   var v=vRange(errs,'addr.'+k,o.addr[k],0,10);
   if(v!==null)p.addr[k]=v;});}
 /* the 21 laws. null is a law not yet measured and is not an error.
    AN OLD NAME IS READ AS THE LAW IT BECAME (lawNameOf, above), only where the
    record does not carry the current name at all, so the current name wins
    where both are carried, the rule the history rows keep. It is refused under
    the name it was stored under, like any other value. Any other key is
    refused by name. */
 if(o.laws&&typeof o.laws==='object'){
  Object.keys(o.laws).forEach(function(k){if(lawNameOf(k)===null)errs.push('laws may not carry '+k);});
  SI.forEach(function(l){
  if(o.laws[l.nm]===undefined||o.laws[l.nm]===null)return;
  var v=vRange(errs,'laws.'+l.nm,o.laws[l.nm],0,10);
  if(v!==null)p.laws[l.nm]=v;});
  SI.forEach(function(l){
   var was=LAW_WAS[l.nm];
   if(was===undefined||o.laws[l.nm]!==undefined||o.laws[was]===undefined||o.laws[was]===null)return;
   var v=vRange(errs,'laws.'+was,o.laws[was],0,10);
   if(v!==null)p.laws[l.nm]=v;});}
 /* the soul. indexes into fixed tables, so an index outside them is refused. */
 if(o.soul&&typeof o.soul==='object'){
  if(Array.isArray(o.soul.doms))p.soul.doms=o.soul.doms.filter(function(d){
   var v=vRange(errs,'soul.doms',d,0,DOMAINS.length-1);return v!==null;});
  if(Array.isArray(o.soul.arcs))p.soul.arcs=o.soul.arcs.filter(function(a){
   var v=vRange(errs,'soul.arcs',a,0,ARCH.length-1);return v!==null;});
  /* the name carried beside each index, read back by loadProfile's
     soulByName. Not required, never refuses the import on its own: an
     absent or unmatched name just leaves the index above as the answer,
     same as a record saved before this existed. */
  if(Array.isArray(o.soul.domNm))p.soul.domNm=o.soul.domNm.filter(function(n){return n===null||typeof n==='string';});
  if(Array.isArray(o.soul.arcNm))p.soul.arcNm=o.soul.arcNm.filter(function(n){return n===null||typeof n==='string';});
  /* A ROOT IS ONE OF THE FOUR, by name, 24 October, SG-09. Any string was
     kept, and buildSoul matches a root against DOMAINS by name, so a root it
     does not know weighted nothing and said nothing. The picker in
     ui/panels.js only ever writes one of ROOTD. */
  if(Array.isArray(o.soul.roots))p.soul.roots=o.soul.roots.filter(function(r){
   if(typeof r==='string'&&ROOTD.indexOf(r)>=0)return true;
   errs.push('soul.roots holds '+(typeof r==='string'?r:'a '+typeof r)+', which is not one of '+ROOTD.join(', '));
   return false;});
  if(!p.soul.doms.length)p.soul.doms=[0];
  if(!p.soul.arcs.length)p.soul.arcs=[0,1];
  /* THE MARK (SOUL_FROM, above). The blank this starts from says default,
     which is true only of a record that carried no soul, so a soul with no
     mark is read as unknown and never as filled. One of the two words, or
     refused by name. */
  if(o.soul.from===undefined)delete p.soul.from;
  else if(SOUL_FROM.indexOf(o.soul.from)<0)
   errs.push('soul.from is '+JSON.stringify(o.soul.from)+', which is not one of '+SOUL_FROM.join(', '));
  else p.soul.from=o.soul.from;}
 /* THE ARCHETYPE SELF REPORT goes with the soul it seeded. It was not named
    here, so the quiz's twelve strengths came off every record at this line
    with ok true and only the ranked pick they wrote survived (archSeedValid,
    engine/archseed.js, has the measurement). Null or absent is a record the
    quiz never seeded. */
 if(o.archSeed!==undefined&&o.archSeed!==null){
  var ase=archSeedValid(o.archSeed);
  if(ase.length)ase.forEach(function(e){errs.push(e);});
  else p.archSeed={at:typeof o.archSeed.at==='string'?o.archSeed.at:new Date().toISOString(),
   vals:o.archSeed.vals.slice(), order:o.archSeed.order.slice()};
  if(!ase.length&&o.archSeed.said)p.archSeed.said={yes:o.archSeed.said.yes, at:o.archSeed.said.at};}
 /* THE SABOTEUR SELF REPORT, the same gap TASKS.md's TA9 work found on
    its own fork, archSeed: not named here, so the quiz's twenty
    self-reported saboteurs wrote real charge onto the nine axes above
    (which this boundary already carries) but the record of what seeded
    it, which sabSeedShare and a retake's sabSeedEmpty both read against,
    was dropped on every import with ok true. sabSeedShare then always
    read 0 after a quiz-link arrival, and retaking the quiz looked like a
    first-ever answer rather than a re-seed. Null or absent is a record
    the quiz never seeded, not an error. */
 if(o.sabSeed!==undefined&&o.sabSeed!==null){
  var sse=sabSeedValid(o.sabSeed);
  if(sse.length)sse.forEach(function(e){errs.push(e);});
  else p.sabSeed={at:typeof o.sabSeed.at==='string'?o.sabSeed.at:new Date().toISOString(),
   names:o.sabSeed.names.slice(), axes:Object.assign({},o.sabSeed.axes)};}
 /* gate evidence. counts of sentences, so any non negative integer. A key
    beside the two bags, or inside one, that this build does not count is
    refused by name, SG-09: canon.json spells the third gate Intentional, and a
    count under that name was dropped. verp.js is the one writer, and it writes
    exactly these. */
 if(o.gates&&typeof o.gates==='object'){
  var gOwn=function(bag,k){return Object.prototype.hasOwnProperty.call(bag,k);};
  Object.keys(o.gates).forEach(function(k){if(k!=='verp'&&k!=='lean')errs.push('gates may not carry '+k);});
  if(o.gates.verp&&typeof o.gates.verp==='object')Object.keys(o.gates.verp).forEach(function(k){
   if(!gOwn(p.gates.verp,k))errs.push('gates.verp may not carry '+k);});
  if(o.gates.lean&&typeof o.gates.lean==='object')Object.keys(o.gates.lean).forEach(function(k){
   if(!gOwn(p.gates.lean,k))errs.push('gates.lean may not carry '+k);});
  if(o.gates.verp&&typeof o.gates.verp==='object')Object.keys(p.gates.verp).forEach(function(k){
   var v=vRange(errs,'gates.verp.'+k,o.gates.verp[k],0,1e6); if(v!==null)p.gates.verp[k]=v;});
  if(o.gates.lean&&typeof o.gates.lean==='object')['benign','malignant'].forEach(function(k){
   var v=vRange(errs,'gates.lean.'+k,o.gates.lean[k],0,1e6); if(v!==null)p.gates.lean[k]=v;});}
 /* the 63 answers */
 if(o.intake&&typeof o.intake==='object'){
  if(o.intake.answers&&typeof o.intake.answers==='object')Object.keys(o.intake.answers).forEach(function(k){
   var i=+k; if(!NUM(i)||i<0||i>62||i%1!==0){errs.push('intake answer key '+k+' is not 0 to 62');return;}
   if(o.intake.answers[k]===null)return;
   var v=vRange(errs,'intake.answers.'+k,o.intake.answers[k],0,10);
   if(v!==null)p.intake.answers[i]=v;});
  if(Array.isArray(o.intake.done))p.intake.done=o.intake.done.slice();
  if(typeof o.intake.startedAt==='string')p.intake.startedAt=o.intake.startedAt;
  if(typeof o.intake.completedAt==='string')p.intake.completedAt=o.intake.completedAt;
  /* THE THREE BLOCKS UNDER THE 63, through their own boundary into the same
     errs. Missing is an older record and keeps the blank. */
  p.intake.more=ixValidate(errs,o.intake.more,'intake.more');
  /* QUIZ V3 ROUND 1, the reader (engine/intakemore.js). Missing is an older
     record and keeps the blank; nothing writes these yet. */
  p.intake.reads=ixValidateReads(errs,o.intake.reads,'intake.reads');
  p.intake.rounds=ixValidateRounds(errs,o.intake.rounds,'intake.rounds');
  /* THE VIEWS COME FROM THE READINGS, never the other way (engine/quizresult.js):
     answers, the two round bags and p.laws are derived again on every load, so
     a quiz record never has to carry a second truth that could disagree. */
  if(p.intake.reads.length)qzViews(p);}
 /* who. strings only, and never trusted into the document by this file. */
 if(o.who&&typeof o.who==='object'){
  ['first','middle','last','sex','sealed'].forEach(function(k){
   if(typeof o.who[k]==='string')p.who[k]=o.who[k].slice(0,200);});
  if(o.who.born&&typeof o.who.born==='object'){
   /* zone is the IANA time zone name, ruled 26 September. A string like the
      others and not checked against the zone list here: whether a name can
      be read is a property of the runtime reading it, and an unreadable one
      reads unresolved rather than being refused on the way in. */
   ['date','time','place','zone'].forEach(function(k){
    if(typeof o.who.born[k]==='string')p.who.born[k]=o.who.born[k].slice(0,200);});
   /* DATE AND TIME HAVE A SHAPE, AND ONE THAT IS NOT IT IS REFUSED BY NAME.
      These two were copied as any string, so a record link carrying markup
      in the date ran it in the page, and a date of 2001-02-30 or 14/07/1988
      was read as a sky for some other day or for none. The date and time
      fields in Intake can only write these shapes or the empty string, so
      this refuses nothing the app wrote. bornYMD and bornHM are in
      engine/astro.js, the same checks birthJD reads by. */
   var bd=o.who.born.date, bh=o.who.born.time;
   if(typeof bd==='string'&&bd!==''&&!bornYMD(bd))
    errs.push('who.born.date is not a real calendar day in year-month-day form');
   if(typeof bh==='string'&&bh!==''&&!bornHM(bh))
    errs.push('who.born.time is not a clock time between 00:00 and 23:59');
   p.who.born.timeUnknown=!!o.who.born.timeUnknown;}}
 /* ui preferences. booleans only, and an older profile without them is filled
    from the blank rather than refused. */
 if(o.ui&&typeof o.ui==='object'){
  /* a key missing from this list is dropped on every load, so the switch
     would read on for one session and off after a reload with nothing said */
  ['quiet','model','tone','voice','harmonic','buzz','restoff','practitioner','sfx','sfxoff','onboarded','tutorialSeen','paidWelcomed','studio','qpgbin','tonePicked','music'].forEach(function(k){
   if(o.ui[k]!==undefined)p.ui[k]=!!o.ui[k];});
  if(['marin','cedar','coral','sage'].indexOf(o.ui.voiceName)>=0)p.ui.voiceName=o.ui.voiceName;
  if(o.ui.releaseMode==='listen'||o.ui.releaseMode==='guided')p.ui.releaseMode=o.ui.releaseMode;
  /* the seats that go first in a release, said yes to from a practitioner and
     cleared by the person (ui/praccircle.js): up to four of the seven, none twice */
  if(o.ui.relSeats!==undefined){
   var rs=o.ui.relSeats;
   if(Array.isArray(rs)&&rs.length<=4&&rs.every(function(b,i){return BANDS.indexOf(b)>=0&&rs.indexOf(b)===i;}))p.ui.relSeats=rs.slice();
   else errs.push('ui.relSeats is not a list of up to four of the seven points');}
  ['toneVolume','voiceVolume'].forEach(function(k){
   if(typeof o.ui[k]==='number'&&Number.isFinite(o.ui[k]))p.ui[k]=Math.max(0,Math.min(1,o.ui[k]));});
  /* Legacy Guided dual flags meant tone only. Never implicitly enable narration. */
  if(o.ui.audioV2!==true&&p.ui.releaseMode!=='listen'&&p.ui.tone)p.ui.voice=false;
  p.ui.audioV2=true;
  /* THE ONE TEXT PREFERENCE, the Character page's last open mask, written by
     uiSet('chmask') from ui/character.js, ui/drills.js and ui/storyui.js. The
     list above is booleans only and never named it, so it was written to disk
     on every pick and dropped on every load, and the page opened on Child
     again after each reload: the exact failure the comment on that list
     describes. It is a mask's name or it is refused by name. The roster is
     MASKS and not MASKS_READ because ui/drills.js writes from MASKS; a hidden
     mask is still a real one, and chLast in ui/character.js already opens the
     first readable mask when the one kept is not shown. */
  if(o.ui.chmask!==undefined&&o.ui.chmask!==null){
   if(typeof o.ui.chmask==='string'&&MASKS.some(function(m){return m.nm===o.ui.chmask;}))
    p.ui.chmask=o.ui.chmask;
   else errs.push('ui.chmask is not a mask: '+JSON.stringify(o.ui.chmask).slice(0,40));}}
 /* the seed is a stated type, so it is one of sixteen or it is nothing. */
 if(o.seed&&typeof o.seed==='object'){
  if(!seedValid(o.seed.type))errs.push('seed type '+o.seed.type+' is not one of the sixteen');
  else{p.seed={type:String(o.seed.type).toUpperCase(),
   at:typeof o.seed.at==='string'?o.seed.at:new Date().toISOString(), axes:{}};
   CHARGES.forEach(function(c){
    var v=vRange(errs,'seed.axes.'+c,o.seed.axes?o.seed.axes[c]:3,0,10);
    p.seed.axes[c]=v===null?3:v;});}}
 /* logs. the text inside an entry is the person's own and is never edited,
    but the bag it arrives in is checked like everything else. The shape around
    it was the whole of what this line used to check. */
 if(o.story&&typeof o.story==='object'){
  if(Array.isArray(o.story.entries))p.story.entries=o.story.entries
   .map(function(x,i){return vEntry(errs,i,x);}).filter(Boolean);
  else if(o.story.entries!==undefined)errs.push('story.entries is not a list');
  /* THE STORY PAGE'S DRAFT, the words typed and not yet committed. Only
     entries crossed here, so a draft written to the record was dropped on the
     next load and a reload emptied the box (pass 4). The person's own text,
     checked as a string and never capped, for the reason vEntry gives; an
     empty one is no draft. Missing is an older record and has none. */
  if(o.story.draft!==undefined&&o.story.draft!==null){
   var sd=vStr(errs,'story.draft',o.story.draft);
   if(sd!==null&&sd.trim())p.story.draft=sd;}
  if(o.story.draftVerdicts!==undefined){
   var dv=vEntryVerdicts(errs,'story.draftVerdicts',o.story.draftVerdicts);
   if(dv&&dv.length){
    if(!p.story.draft)errs.push('story.draftVerdicts requires a draft');
    else p.story.draftVerdicts=dv;
   }
  }
  /* THE REPLY LINE'S OWN DRAFT, round of 28 October: a reply typed and not
     yet sent, held the same way the entry's own draft is. Same rule, same
     reason: only a string, never capped, missing or empty is no draft. */
  if(o.story.reply!==undefined&&o.story.reply!==null){
   var sr=vStr(errs,'story.reply',o.story.reply);
   if(sr!==null&&sr.trim())p.story.reply=sr;}}
 else if(o.story!==undefined&&o.story!==null)errs.push('story is not an object');
 if(o.meter&&typeof o.meter==='object'){
  /* A FIELD THE METER DOES NOT NAME IS REFUSED BY NAME, 4 December, the
     Release flagship's statement ledger (engine/relstate.js, METER_FIELDS).
     This block copied the fields it knew and dropped the rest with ok true,
     so meter.said and meter.heavyOf would have been lost on their first
     import with nothing said, the defect SG-09 closed for the axes. */
  meterFieldsWhy(o.meter).forEach(function(e){errs.push(e);});
  var mp=vRange(errs,'meter.lines',o.meter.lines,0,1e9);
  if(mp!==null)p.meter.lines=Math.floor(mp);
  /* the split, round LY. Missing is an older record and reads as the blank's
     own nought, already on p from blankProfile, not an error. */
  var mrl=vRange(errs,'meter.relLines',o.meter.relLines,0,1e9);
  if(mrl!==null)p.meter.relLines=Math.floor(mrl);
  var mtl=vRange(errs,'meter.truthLines',o.meter.truthLines,0,1e9);
  if(mtl!==null)p.meter.truthLines=Math.floor(mtl);
  /* REFUSED BY NAME, NO LONGER FILTERED, 4 December. A stray entry was
     dropped without a word, which shrank the count a tier is priced on and
     said ok. Refused here is only what no build could have written: a key
     that is not a string, an empty one, or one of 64 characters or more. The
     key's grammar is not checked, on purpose: records from before the three
     part key (address:channel, see THE KEY below) and every fixture that
     seeds the allowance with made up keys hold other shapes, and a grammar
     refusal here would refuse a person's whole record at boot. */
  if(Array.isArray(o.meter.unique)){
   var ubad=0, ufirst=-1;
   o.meter.unique.forEach(function(k,i){if(typeof k!=='string'||!k||k.length>=64){ubad++; if(ufirst<0)ufirst=i;}});
   if(ubad)errs.push('meter.unique holds '+ubad+' '+(ubad===1?'entry':'entries')+' that '+(ubad===1?'is':'are')
    +' not a line key, the first at meter.unique['+ufirst+']');
   else p.meter.unique=o.meter.unique.slice();}
  else if(o.meter.unique!==undefined)errs.push('meter.unique is not a list');
  /* the positions said, before heavy, which may mark one (engine/relstate.js) */
  meterSaidCheck(errs,p,o.meter);
  if(typeof o.meter.first==='string')p.meter.first=o.meter.first;
  if(typeof o.meter.last==='string')p.meter.last=o.meter.last;
  /* when the gift ran out. Absent or null is an older record, or one still
     inside the gift. Anything else must be a date, because the free weeks are
     counted from it, and a value that is not one is refused by name rather
     than read as no date, which would quietly hand back a week. */
  if(typeof o.meter.giftAt==='string'&&!isNaN(new Date(o.meter.giftAt).getTime()))
   p.meter.giftAt=o.meter.giftAt;
  else if(o.meter.giftAt!==undefined&&o.meter.giftAt!==null)
   errs.push('meter.giftAt is not a date');
  /* The dated firsts were written by meterFirst, returned by meterRead, and
     dropped here, so every one of them was lost through an import. They are
     the only achievement shape this product allows, which made the boundary
     the one place that could quietly delete a person's whole record of it.
     Validated like everything else: typed, bounded, and refused by name. */
  if(Array.isArray(o.meter.firsts)){
   p.meter.firsts=o.meter.firsts.filter(function(f){
    return f&&typeof f==='object'
     &&typeof f.k==='string'&&f.k.length>0&&f.k.length<64
     &&typeof f.t==='string'&&!isNaN(new Date(f.t).getTime())
     &&(f.nm===undefined||(typeof f.nm==='string'&&f.nm.length<120));})
    .map(function(f){return {k:f.k,t:f.t,nm:typeof f.nm==='string'?f.nm:f.k};});
   if(p.meter.firsts.length!==o.meter.firsts.length)
    errs.push('meter.firsts held '+(o.meter.firsts.length-p.meter.firsts.length)
     +' entries that are not a dated first');}
  else if(o.meter.firsts!==undefined)errs.push('meter.firsts is not a list');
  /* THE HEAVY MARKS, round OG, refused by name and never filtered. unique just
     above drops a stray entry without a word, which is the wrong shape for a
     mark that changes what a rerun says: a heavy key dropped here would be a
     line the person marked that the next rerun quietly leaves out. Each key
     must be a line key that this record has opened (meterHeavyWhy), and a key
     listed twice is refused, since the list is a set and a doubled entry is
     a file that was edited by hand or written by something else. Order is not
     meaning, so a list in any order loads sorted. Absent is an older record
     and keeps the blank's empty list. */
  if(o.meter.heavy!==undefined){
   if(!Array.isArray(o.meter.heavy))errs.push('meter.heavy is not a list');
   else {
    var hvSeen={}, hvKeep=[];
    o.meter.heavy.forEach(function(k,i){
     var why=meterHeavyWhy(p,k);
     if(why){errs.push('meter.heavy['+i+'] '+why+(typeof k==='string'?': '+k.slice(0,40):''));return;}
     if(hvSeen[k]){errs.push('meter.heavy lists '+k+' twice');return;}
     hvSeen[k]=1; hvKeep.push(k);});
    p.meter.heavy=meterHeavySort(hvKeep);}}
  /* the Quick Release receipts, after unique, because lines is bounded by it */
  qrMeterCheck(errs,p,o.meter.qr);}
 /* THE RELEASES SINCE EACH LAW WAS ANSWERED. Read after the meter, because the
    meter is what bounds them: a count is patterns of new ground at the law's
    seat, every one of them is a key in meter.unique, and a new answer only ever
    lowers it. So a count above the keys the record holds at that seat is not
    an older record and not a rounding, it is a law lifted by work nobody did,
    and it is refused by name rather than clamped to what the meter allows. */
 if(o.work&&typeof o.work==='object'&&!Array.isArray(o.work)){
  var seatKeys={};
  p.meter.unique.forEach(function(k){var n=BY[+String(k).split(':')[0]];
   if(n&&n.b)seatKeys[n.b]=(seatKeys[n.b]||0)+1;});
  /* keyed by law, so it reads an old name the way the laws above do and
     refuses any other key by name, and every refusal names the key the record
     stored. A field inside an entry other than its count and the answer it was
     counted on is refused by name too: compute.js writes exactly those two. */
  Object.keys(o.work).forEach(function(k){
   if(lawNameOf(k)===null){errs.push('work may not carry '+k);return;}
   var w0=o.work[k];
   if(w0&&typeof w0==='object'&&!Array.isArray(w0))Object.keys(w0).forEach(function(f){
    if(f!=='n'&&f!=='on')errs.push('work.'+k+' may not carry '+f);});});
  SI.forEach(function(l){
   var was=LAW_WAS[l.nm], key=(o.work[l.nm]===undefined&&was!==undefined&&o.work[was]!==undefined)?was:l.nm;
   var w=o.work[key]; if(w===undefined||w===null)return;
   if(typeof w!=='object'||Array.isArray(w)){errs.push('work.'+key+' is not an object');return;}
   var n=vRange(errs,'work.'+key+'.n',w.n,0,1e6);
   var on=vRange(errs,'work.'+key+'.on',w.on,0,10);
   if(n===null||on===null){
    if(w.n===undefined||w.on===undefined)errs.push('work.'+key+' is not a count and the answer it was counted on');
    return;}
   if(n%1!==0){errs.push('work.'+key+'.n is '+n+', not a whole number of patterns');return;}
   if(n>(seatKeys[l.b]||0)){errs.push('work.'+key+'.n is '+n+', more than the '
    +(seatKeys[l.b]||0)+' patterns this record has opened at the '+l.b);return;}
   p.work[l.nm]={n:n,on:on};});}
 else if(o.work!==undefined&&o.work!==null)errs.push('work is not an object');
 /* THE PLAN, refused by name and never clamped. A tier this build does not
    know is refused rather than rounded down to free, because silently
    downgrading somebody who paid is the same class of error as silently
    upgrading somebody who did not, and only one of them gets reported. A
    status this build does not know is kept as written and read as pending by
    planState, which grants nothing: an unknown state must not open a door. */
 /* what the secret panels have shown (engine/opened.js). Absent is a record
    that has been shown nothing. A row that is not one is refused by name. */
 if(o.secrets!==undefined){
  var day=function(v){return typeof v==='string'&&!isNaN(new Date(v).getTime());};
  if(Array.isArray(o.secrets)&&o.secrets.length<=SECRET_MAX&&o.secrets.every(function(r){
    return !!r&&typeof r.id==='string'&&r.id.length<=80&&SECRET_KINDS.indexOf(r.k)>=0&&day(r.t)
     &&typeof r.n==='string'&&r.n.length<=120&&typeof r.l==='string'&&r.l.length<=240&&(r.a===undefined||day(r.a))&&(r.w===undefined||day(r.w));}))
   p.secrets=o.secrets.map(function(r){var x={id:r.id,k:r.k,t:r.t,n:r.n,l:r.l}; if(r.a)x.a=r.a; if(r.asked===true)x.asked=true; if(r.w)x.w=r.w; return x;});
  else errs.push('secrets is not a list of what was shown');}
 /* the pain map (engine/painmap.js): only what a yes kept. Absent is none */
 if(o.painmap!==undefined){
  if(Array.isArray(o.painmap)&&o.painmap.length<=400&&o.painmap.every(painSpotOk))
   p.painmap=o.painmap.map(function(r){var x={id:r.id,t:r.t,reg:r.reg,face:r.face,side:r.side,nm:r.nm,feel:r.feel,said:r.said}; if(r.quiet)x.quiet=true; return x;});
  else errs.push('painmap is not a list of pain spots');}
 if(o.plan&&typeof o.plan==='object'){
  if(typeof o.plan.tier==='string'){
   if(PLAN_BY[o.plan.tier])p.plan.tier=o.plan.tier;
   else errs.push('plan.tier is not a tier this build knows: '+o.plan.tier);}
  else if(o.plan.tier!==undefined)errs.push('plan.tier is not a string');
  if(typeof o.plan.status==='string'&&o.plan.status.length<32)p.plan.status=o.plan.status;
  else if(o.plan.status!==undefined)errs.push('plan.status is not a short string');
  var gr=vRange(errs,'plan.granted',o.plan.granted,0,1e6);
  if(gr!==null)p.plan.granted=Math.floor(gr);
  var ca=vRange(errs,'plan.carried',o.plan.carried,0,1e6);
  if(ca!==null)p.plan.carried=Math.floor(ca);
  /* the unique count when the current period opened. spend is per period and
     a lifetime count cannot answer it. */
  var ba=vRange(errs,'plan.base',o.plan.base,0,1e7);
  if(ba!==null)p.plan.base=Math.floor(ba);
  ['since','until','ends'].forEach(function(f){
   if(o.plan[f]===null||o.plan[f]===undefined)return;
   if(typeof o.plan[f]==='string'&&!isNaN(new Date(o.plan[f]).getTime()))p.plan[f]=o.plan[f];
   else errs.push('plan.'+f+' is not a date');});
  /* and nothing else comes across. a record carrying a customer id or a key
     is carrying something this product refused to hold. */
  ['customer','subscription','email','key','secret','token'].forEach(function(f){
   if(o.plan[f]!==undefined)errs.push('plan.'+f+' is not held by this product');});}
 else if(o.plan!==undefined)errs.push('plan is not an object');
 /* THE AVATAR. A pair is written as a pair and half a pair is refused rather
    than half kept, because the left side alone has no address and the right
    side alone has no direction. The text is the person's own and is only
    bounded, never edited. */
 if(o.avatar&&typeof o.avatar==='object'){
  p.avatar.built=!!o.avatar.built;
  ['at','reviewedAt'].forEach(function(f){
   if(o.avatar[f]===null||o.avatar[f]===undefined)return;
   if(typeof o.avatar[f]==='string'&&!isNaN(new Date(o.avatar[f]).getTime()))
    p.avatar[f]=o.avatar[f];
   else errs.push('avatar.'+f+' is not a date');});
  if(Array.isArray(o.avatar.pairs)){
   p.avatar.pairs=o.avatar.pairs.filter(function(x){
    return x&&typeof x==='object'
     &&typeof x.be==='string'&&x.be.length>0&&x.be.length<200
     &&typeof x.notbe==='string'&&x.notbe.length>0&&x.notbe.length<200;})
    /* THE SEAT A PAIR WAS WRITTEN AT, round JP, and the one field this round
       adds to the record. He asked for the avatar to be written root to crown,
       one story per seat, and the seat a person wrote at is a fact the sniffer
       cannot recover: "my throat is tight at the board" written at the root is
       the root's story that happens to land at the throat. Without it here the
       boundary rebuilt every pair as be and notbe and the seat was gone on the
       next load, so every tick on the wheel would have moved to wherever the
       sniffer heard the words. Optional, because every pair written before
       this round has none and is still placed by the sniffer as it always was.
       A seat that is not one of the seven is refused by name rather than
       dropped, because a story quietly moved off its seat is a story the
       person thinks they wrote somewhere else. */
    .map(function(x){var q={be:x.be, notbe:x.notbe};
     if(x.seat!==undefined&&x.seat!==null){
      if(BANDS.indexOf(x.seat)>=0)q.seat=x.seat;
      else errs.push('avatar.pairs point '+JSON.stringify(x.seat)+' is not a point');}
     /* THE PAIR'S ID, round RB, S2. Kept when it is one; refused by name when
        it is something else, because a weight kept against a pair is found by
        it. Missing is an older pair and is given one below. */
     if(x.id!==undefined&&x.id!==null){
      if(typeof x.id==='string'&&AV_ID.test(x.id))q.id=x.id;
      else errs.push('avatar.pairs id '+JSON.stringify(x.id)+' is not a pair id');}
     return q;});
   if(p.avatar.pairs.length!==o.avatar.pairs.length)
    errs.push('avatar.pairs held '+(o.avatar.pairs.length-p.avatar.pairs.length)
     +' entries that are not a written pair');
   var seenId={};
   p.avatar.pairs.forEach(function(q){if(!q.id)return;
    if(seenId[q.id])errs.push('avatar.pairs id '+q.id+' is on two pairs');
    seenId[q.id]=1;});}
  else if(o.avatar.pairs!==undefined)errs.push('avatar.pairs is not a list');
  avatarEnsureIds(p.avatar);
  /* WHO THE AVATAR IS, round RB, S2: three things the person writes, a
     version and a status. Text is bounded and never edited; a wrong type or a
     length past the cap is refused by name, never cut. */
  /* and who is being released, AVS3, 17 November, under the same rule */
  ['name','title','description','shedName','shedDescription'].forEach(function(f){
   var v=o.avatar[f]; if(v===undefined||v===null)return;
   if(typeof v!=='string')errs.push('avatar.'+f+' is not text');
   else if(v.length>AV_CAP[f])errs.push('avatar.'+f+' is '+v.length+' characters, and the most is '+AV_CAP[f]);
   else p.avatar[f]=v;});
  if(o.avatar.version!==undefined&&o.avatar.version!==null){
   if(NUM(o.avatar.version)&&o.avatar.version>=1&&Math.floor(o.avatar.version)===o.avatar.version)p.avatar.version=o.avatar.version;
   else errs.push('avatar.version '+JSON.stringify(o.avatar.version)+' is not a whole number from 1');}
  if(o.avatar.status!==undefined&&o.avatar.status!==null){
   if(AV_STATUS.indexOf(o.avatar.status)>=0)p.avatar.status=o.avatar.status;
   else errs.push('avatar.status '+JSON.stringify(o.avatar.status)+' is not one of '+AV_STATUS.join(', '));}
  else p.avatar.status=p.avatar.built?'active':'draft';
  if(o.avatar.movedAt!==undefined&&o.avatar.movedAt!==null){
   if(typeof o.avatar.movedAt==='string'&&!isNaN(new Date(o.avatar.movedAt).getTime()))p.avatar.movedAt=o.avatar.movedAt;
   else errs.push('avatar.movedAt is not a date');}
  /* WHAT THE AVATAR PAGE WRITES, round RB, S1, on the record at last. Each is
     the shape ui/avatarui.js writes and nothing else: a rating is one to five
     on an archetype that exists; a starting weight is nought to ten against a
     pair on this record; a tag list is per seat. Anything else is refused by
     name, which is the boundary's rule, and the read on the page stays as
     strict as it was beside the record. */
  var obj=function(v){return v&&typeof v==='object'&&!Array.isArray(v);};
  if(o.avatar.arch!==undefined&&o.avatar.arch!==null){
   if(!obj(o.avatar.arch))errs.push('avatar.arch is not an object');
   else Object.keys(o.avatar.arch).forEach(function(k){var v=o.avatar.arch[k];
    if(!ARCH.some(function(a){return a.nm===k;}))errs.push('avatar.arch names '+JSON.stringify(k)+', which is not an archetype');
    else if([1,2,3,4,5].indexOf(v)<0)errs.push('avatar.arch.'+k+' is '+JSON.stringify(v)+', not one to five');
    else p.avatar.arch[k]=v;});}
  if(o.avatar.load0!==undefined&&o.avatar.load0!==null){
   if(!obj(o.avatar.load0))errs.push('avatar.load0 is not an object');
   else Object.keys(o.avatar.load0).forEach(function(k){var v=o.avatar.load0[k];
    if(!p.avatar.pairs.some(function(q){return q.id===k;}))errs.push('avatar.load0 names pair '+JSON.stringify(k)+', which is not on this record');
    else if(!NUM(v)||v<0||v>10)errs.push('avatar.load0.'+k+' is '+JSON.stringify(v)+', not nought to ten');
    else p.avatar.load0[k]=v;});}
  if(o.avatar.tags!==undefined&&o.avatar.tags!==null){
   if(!obj(o.avatar.tags))errs.push('avatar.tags is not an object');
   else Object.keys(o.avatar.tags).forEach(function(b){var t=o.avatar.tags[b];
    if(BANDS.indexOf(b)<0){errs.push('avatar.tags names '+JSON.stringify(b)+', which is not a point'); return;}
    if(!obj(t)){errs.push('avatar.tags.'+b+' is not an object'); return;}
    var q={add:[],off:[]}, bad=false;
    ['add','off'].forEach(function(f){var a=t[f]; if(a===undefined)return;
     if(!Array.isArray(a)||a.length>AV_CAP.tags||a.some(function(w){return typeof w!=='string'||!w.length||w.length>AV_CAP.tag;})){
      errs.push('avatar.tags.'+b+'.'+f+' is not a list of words'); bad=true; return;}
     /* a tag is often an address name: a renamed one is read by its new name */
     q[f]=a.map(addrNow).filter(function(w,i,l){return l.indexOf(w)===i;});});
    if(!bad)p.avatar.tags[b]=q;});}
  if(o.avatar.subs!==undefined&&o.avatar.subs!==null){
   if(!obj(o.avatar.subs))errs.push('avatar.subs is not an object');
   else Object.keys(o.avatar.subs).forEach(function(k){var t=o.avatar.subs[k], q={}, bad=false;
    if(AV_SUB_K.indexOf(k)<0){errs.push('avatar.subs names '+JSON.stringify(k)+', which is not Warrior, Creator or Leader'); return;}
    if(!obj(t)){errs.push('avatar.subs.'+k+' is not an object'); return;}
    AV_SUB_F.concat('off').forEach(function(f){var a=t[f]; if(a===undefined){q[f]=[]; return;}
     if(!Array.isArray(a)||a.length>AV_CAP.subs||a.some(function(w){return f==='off'?AV_SUB_OFF.indexOf(w)<0:typeof w!=='string'||!w.trim()||w.length>AV_CAP.sub;})){
      errs.push('avatar.subs.'+k+'.'+f+' is not a list of lines'); bad=true; return;}
     q[f]=a.slice();});
    if(!bad)p.avatar.subs[k]=q;});}}
 /* NULL IS MISSING, NOT WRONG. The rule is that a missing field is an older
    profile and is filled from the blank, and only a field of the wrong type or
    out of range is refused by name. These two tested `!==undefined`, so a
    record carrying avatar:null, which is exactly what an earlier build wrote,
    was refused and the person's whole profile with it. loadProfile has always
    treated a null avatar as an older record and filled it. The boundary now
    agrees with it. */
 else if(o.avatar!==undefined&&o.avatar!==null)errs.push('avatar is not an object');
 /* THE PURPOSE MAP. Three and three, and six sides of five. A seventh value
    or a sixth commitment on one side is refused rather than dropped, because
    a boundary quietly truncated is a boundary a person thinks they set. */
 if(o.purpose&&typeof o.purpose==='object'){
  ['soul','ego'].forEach(function(f){
   if(o.purpose[f]===undefined)return;
   if(!Array.isArray(o.purpose[f])||o.purpose[f].length>3){
    errs.push('purpose.'+f+' is not three values'); return;}
   /* REFUSED BY NAME, round RB, S3. This replaced an over long value with an
      empty string and said nothing (BECOMING-AUDIT.md R10). */
   p.purpose[f]=o.purpose[f].map(function(x,i){
    /* an unwritten corner is empty, however an older build wrote it */
    if(x===null||x===undefined)return '';
    var why=purposeRefuse(x,PUR_VAL_MAX);
    if(why){errs.push('purpose.'+f+'['+i+'] '+why); return '';}
    return x;});
   while(p.purpose[f].length<3)p.purpose[f].push('');});
  if(o.purpose.sides&&typeof o.purpose.sides==='object'){
   PUR_SIDES.forEach(function(sd){
    var a=o.purpose.sides[sd];
    if(a===undefined)return;
    if(!Array.isArray(a)){errs.push('purpose.sides.'+sd+' is not a list'); return;}
    if(a.length>PUR_PER_SIDE){
     errs.push('purpose.sides.'+sd+' holds '+a.length+', which is more than '+PUR_PER_SIDE);
     return;}
    /* and a commitment the same way: an empty one is a slot nobody wrote
       and is left out, a wrong one is refused by name rather than dropped */
    p.purpose.sides[sd]=a.filter(function(x,i){
     if(x==='')return false;
     var why=purposeRefuse(x,PUR_LINE_MAX);
     if(why){errs.push('purpose.sides.'+sd+'['+i+'] '+why); return false;}
     return true;});});}
  else if(o.purpose.sides!==undefined)errs.push('purpose.sides is not an object');}
 else if(o.purpose!==undefined&&o.purpose!==null)errs.push('purpose is not an object');
 if(Array.isArray(o.rituals))p.rituals=o.rituals
  .map(function(x,i){return vRitual(errs,i,x);}).filter(Boolean);
 else if(o.rituals!==undefined&&o.rituals!==null)errs.push('rituals is not a list');
 /* THE PRACTICE OBJECTS, through their own boundary (practiceValidate,
    engine/practice.js), into the same errs, so one bad practice refuses the
    whole record and pImport stays atomic. Missing or null is an older
    record and keeps the blank. */
 if(o.practice!==undefined&&o.practice!==null)p.practice=practiceValidate(errs,o.practice,'practice');
 /* A snapshot is strictly typed numbers and the record calls toFixed on them,
    so "the person's own text" does not apply here. An unchecked history
    crashed the record view on the first render after an import. */
 if(Array.isArray(o.history))p.history=o.history.map(function(x,i){
  if(!x||typeof x!=='object'){errs.push('history entry '+i+' is not an object');return null;}
  var q={t:typeof x.t==='string'?x.t:new Date().toISOString(),
   dark:typeof x.dark==='string'?x.dark:'Heart',
   /* null is a row written while CQ was still filling, and it stays null:
      defaulting it to the floor band would put the lowest word on the scale
      on somebody who had only not finished the intake. */
   /* THE FLOOR BAND WAS RENAMED, 16 October, Collapsed to Contracted (canon.js
      TIERDEF). A row keeps the word and not a lookup, so a row an older build
      wrote still said Collapsed: the record would print the word he ruled out,
      and ui/record.js would report "the tier read collapsed and now reads
      contracted", a move between two names for one band. Renamed here, where
      every row is rebuilt, so the old word never reaches a renderer. It is
      the same band under its new name, not a value clamped into range. */
   tier:x.tier==='Collapsed'?'Contracted'
    :(typeof x.tier==='string'||x.tier===null)?x.tier:'Contracted',
   arch:typeof x.arch==='string'?x.arch:''};
  [['m',0,CQ_MODEL],['cq',0,100],['dq',0,1e4],['sq',0,10],['pole',0,10],['jq',0,10],['rad',0,10],
   ['loaded',0,1e4],['sab',0,1e4],['cx',0,1e4],['hy',0,1e4],['ch',0,1e4]].forEach(function(f){
   var v=vRange(errs,'history['+i+'].'+f[0],x[f[0]],f[1],f[2]);
   q[f[0]]=v===null?0:v;});
  /* INTEGRITY ON THE ROW (snapshot's ig). Not in the list above, because
     that list fills an absent field with 0, and an absent ig is a row
     written before integrity was recorded: filled, it would be drawn on the
     integrity graph as integrity of nothing. Absent or null stays absent.
     Present, it is 0 to 10 and refused by name otherwise, never clamped. */
  if(x.ig!==undefined&&x.ig!==null){
   var igv=vRange(errs,'history['+i+'].ig',x.ig,0,10);
   if(igv!==null)q.ig=igv;}
  /* WHAT GOT THROUGH AND KEPT WORD (snapshot), in the same posture: absent
     or null is a row from before and stays absent. said is a whole count and
     did is never more than it. */
  [['ex',100],['pull',1]].forEach(function(f){
   if(x[f[0]]===undefined||x[f[0]]===null)return;
   var v=vRange(errs,'history['+i+'].'+f[0],x[f[0]],0,f[1]);
   if(v!==null)q[f[0]]=v;});
  [['said',1e4],['did',null]].forEach(function(f){
   if(x[f[0]]===undefined||x[f[0]]===null)return;
   var at='history['+i+'].'+f[0], hi=f[1]===null?(q.said||0):f[1];
   var v=vRange(errs,at,x[f[0]],0,hi);
   if(v===null)return;
   if(v!==Math.floor(v))errs.push(at+' is '+v+', not a whole number');
   else q[f[0]]=v;});
  if(x.becomingSet!==undefined&&x.becomingSet!==null){
   if(typeof x.becomingSet==='boolean')q.becomingSet=x.becomingSet;
   else errs.push('history['+i+'].becomingSet is not true or false');}
  /* THE TWENTY ONE ON THE ROW (snapLaws). This whitelist is why the field
     needed a line here and not only in snapshot(): every row is rebuilt from
     it, so a key snapshot() writes and this does not name survives until the
     next read off the disk and is then gone, which verp.js measured for the
     lean and declined to ship for exactly that reason.

     Absent or null is a row from before the laws were recorded and stays
     absent, never filled: twenty one nulls would say "read, and nothing
     answered", which is a different claim about that day. Present, it is a
     closed key set, the posture the two nested bags above take. A key that is
     not one of the twenty one is refused by name, an old name is read as the
     law it became, and a value is 0 to 10 or null and is refused by name
     otherwise, never clamped. */
  if(x.lawNow!==undefined&&x.lawNow!==null){
   var lp='history['+i+'].lawNow';
   if(typeof x.lawNow!=='object'||Array.isArray(x.lawNow))errs.push(lp+' is not an object');
   else{
    /* no prototype: on a plain object WAS.constructor is Object itself, so a
       key of "constructor" or "toString" read as an old law name and was kept
       under the function's text as its key. pImport took it and the next boot
       loaded it back. A key that names no law is refused by name. */
    var WAS=Object.create(null); Object.keys(LAW_WAS).forEach(function(k){WAS[LAW_WAS[k]]=k;});
    var lw={};
    Object.keys(x.lawNow).forEach(function(k){
     var nm=SINAMES.indexOf(k)>=0?k:(WAS[k]||null);
     if(!nm){errs.push(lp+' may not carry '+k); return;}
     /* the current name wins over an old one naming the same law */
     if(nm!==k&&x.lawNow[nm]!==undefined)return;
     if(x.lawNow[k]===null){lw[nm]=null; return;}
     var v=vRange(errs,lp+'.'+k,x.lawNow[k],0,10);
     if(v!==null)lw[nm]=v;});
    q.lawNow=lw;}}
  /* THE SEVEN CLEAR SHARES ON THE ROW, AVF-07 (ahsSc, engine/harmonic.js),
     named here for the reason the twenty one above are: a key this list does
     not name is gone at the next read off the disk. Absent is a row written
     before the signature existed and stays absent, never filled. null is a
     row written while the reading was unread, which ahsSc answers with null,
     and stays null. Present, it is exactly seven numbers from 0 to 1 in
     FLOWSEAT order, refused by name otherwise and never clamped. */
  if(x.sc!==undefined){
   var sp='history['+i+'].sc';
   if(x.sc===null)q.sc=null;
   else if(!Array.isArray(x.sc)||x.sc.length!==FLOWSEAT.length)errs.push(sp+' is not seven clear shares');
   else{
    var scv=[];
    x.sc.forEach(function(v,j){
     if(v===null||v===undefined){errs.push(sp+'['+j+'] is not a number'); scv.push(null); return;}
     scv.push(vRange(errs,sp+'['+j+']',v,0,1));});
    if(scv.every(function(v){return v!==null;}))q.sc=scv;}}
  return q;}).filter(Boolean);
 /* A SIGN IN IS THE BROWSER'S AND NEVER THE RECORD'S. The brief that wired
    sign in, 30 September, asked for the bearer token to be added here as a
    profile field, and it would have leaked on the first press of Export: that
    control copies this whole record to the clipboard, and a record is a file
    a person hands to somebody else. One browser also holds several profiles
    and one session, so a token stored on one of them signs in whichever
    profile happens to be open. ui/auth.js holds it under its own key, beside
    the profiles and never inside one. This refuses it by name at the top
    level the way plan refuses it one level down, so a pasted record carrying
    somebody's session says so rather than being dropped with nothing said,
    and nothing that writes a profile can put one back without this failing. */
 ['token','session','password','email'].forEach(function(f){
  if(o[f]!==undefined)errs.push(f+' is not held by this product');});
 /* THE TRACE GRAPH'S STORED HALF, engine/trace.js. Missing or null is an
    older record and reads as the blank's empty layer. Anything else goes
    through validateTrace, which uses the live graph's own rule table, and
    each refusal is named under trace. rather than dropped. */
 if(o.trace!==undefined&&o.trace!==null){
  var tv=validateTrace(o.trace);
  if(tv.ok)p.trace=tv.trace;
  else tv.errs.forEach(function(e){errs.push('trace.'+e);});}
 /* THE BANK OF FROZEN DAYS, through its own boundary (dlyValidate,
    engine/daily.js), into the same errs, so one bad day refuses the whole
    record and pImport stays atomic. Missing or null is an older record and
    keeps the blank. The name is handed in for the one rule about it. */
 if(o.summaries!==undefined&&o.summaries!==null)
  p.summaries=dlyValidate(errs,o.summaries,'summaries',{names:dlyNamesOf(p), stored:stored});
 /* what CQ was told it may remember, through its own boundary (memValidate) */
 if(o.memory!==undefined&&o.memory!==null)p.memory=memValidate(errs,o.memory);
 /* THE JOURNEY, F13, through its own boundary (journeyValidate, engine/journey.js),
    into the same errs, so one bad log line or one bad walk refuses the whole
    record and pImport stays atomic. It is not in the blank: a record that never
    walked the first run carries none and gains none here, so every such record
    reads back exactly as it went in. */
 if(o.journey!==undefined&&o.journey!==null)
  p.journey=journeyValidate(errs,o.journey,'journey',{stored:stored});
 /* THE STATEMENT LEDGER'S MARKS, meter.heavyOf (engine/relstate.js), read
    here and not inside the meter block because it is bounded by heavy, which
    that block has finished writing by now. */
 if(o.meter&&typeof o.meter==='object')meterLedgerCheck(errs,p,o.meter);
 /* KEPT JOURNEYS, through their own boundary (medValidate, engine/
    meditation.js), for the reason the hit log below has one: a key this
    function does not copy is dropped with ok true. */
 if(o.journeys!==undefined&&o.journeys!==null)p.journeys=medValidate(errs,o.journeys);
 /* THE RELEASE HIT LOG, through its own boundary (relHitValidate, engine/
    relhit.js), the same way and for the same reason as the journey. Without
    this line the key was not refused, it was dropped: validateProfile builds
    from the blank and copies what it names, so every hit a person marked
    vanished at the next boot's read of the store and the card said it was
    kept. Not in the blank, so a record that never ran a release reads back
    exactly as it went in. */
 if(o.relhit!==undefined&&o.relhit!==null)
  p.relhit=relHitValidate(errs,o.relhit,'relhit',{stored:stored});
 /* THE RECEIPTS, through their own boundary (achValidate, engine/
    achieve.js, ca-10), for the hit log's reason: a key not named here is
    dropped at the next boot, and a dropped receipt is a mark gone dark,
    which his D04 rules out. Not in the blank, so an older record reads back
    exactly as it went in. A score under any of its names is refused there. */
 if(o.achieve!==undefined&&o.achieve!==null)
  p.achieve=achValidate(errs,o.achieve,'achieve');
 /* THE TIMELINE'S WEEKS, through their own boundary (tlValidate, engine/
    capture.js), for the reason the hit log above gives: a key this function
    does not name is dropped, and pStore runs every stored record through here
    at boot, so without this line every week a save wrote would be gone at the
    next reload. Not in the blank, so a record saved before the Timeline
    existed reads back exactly as it went in, with no weeks, which is true. */
 if(o.timeline!==undefined&&o.timeline!==null)
  p.timeline=tlValidate(errs,o.timeline,'timeline');
 /* THE POINTS, receipts through their own boundary (progressValidate,
    engine/progress.js), for the timeline's reason: a key not named here is
    dropped at the next boot, and a dropped receipt is a point taken back,
    which is ruled out. Not in the blank, so a record from before points
    reads back exactly as it went in, and its first save writes them. */
 if(o.progress!==undefined&&o.progress!==null)
  p.progress=progressValidate(errs,o.progress,'progress');
 return errs.length?{ok:false, errs:errs}:{ok:true, profile:p};}

/* Atomic. Nothing is pushed and CURP is not moved until the profile has
   validated and loaded. A failure leaves the app exactly as it was, and
   says what was wrong rather than returning a bare null. */
/* Counting is an engine job because the tier gate will read it, and the tier
   gate must not be able to disagree with the app about what was run. */
/* ============================================================
   THE KEY. Ruled: one pattern is one THOUGHT LINE, and the line
   targets the address by way of the channel.

   So the key is three parts and the order of them is the ruling
   read backwards: which thought, down which channel, at which
   address. The address is what is hit, the channel is how it is
   reached, and the line is the thought that does it.

   It was two parts, address and channel, which made every one of
   the fifty thoughts on a channel the same key. All two hundred
   statements on a card collapsed into four, the whole product held
   four hundred and twenty eight units of new ground, and tier one
   at four hundred a month finished it in five weeks. The ruling
   had already been written down and the code had taken half of it.

   A thought line, not a spoken one. Reading it in thought spends
   it. Nothing in this product requires a person to say anything
   out loud, and the count must not imply that it does.
   ============================================================ */
const LINES_PER_CH=50;          /* the printed card, a hundred each way, split */
function meterKey(nodeId,chan,line){
 return String(nodeId)+':'+String(chan)+(line==null?'':':'+String(line));}
/* THE NEXT UNOPENED LINE at an address down a channel. Read off the keys
   already held rather than stored, because a stored cursor and a stored key
   list are two answers to one question and they drift. */
function meterNext(p,nodeId,chan){
 var have={}; ((p&&p.meter&&p.meter.unique)||[]).forEach(function(k){have[k]=1;});
 for(var i=0;i<LINES_PER_CH;i++)
  if(!have[meterKey(nodeId,chan,i)])return i;
 return -1;}                    /* that channel at that address is fully open */
/* A RUN, as a list of keys. Walks the queue address by address and channel by
   channel, taking the next unopened line each time, and stops at the cap. New
   ground first, because that is what a tier buys and what a person came for. */
function meterPlan(p,nodeIds,chans,cap){
 var out=[], seen={};
 var lim=cap>0?cap:25;
 /* A RUN COSTS THE MINIMUM. Ruled.

    This took passes until it reached the cap, so the cap was a fill target and
    not a ceiling: every run cost twenty five whatever was selected, and one
    address cost the same as eight. Against a free grant of ten unique patterns
    that is nought runs a week, which this file's own comment downstream
    already noticed and described as the arithmetic rather than as a bug.

    One pass. The run is the addresses picked crossed with the channels, which
    is the fewest lines that covers the selection, and it is allowed to contain
    repeats. The cap still truncates a wide selection, which is what a ceiling
    is for. Opening more ground is done by running again, and a rerun of ground
    already open costs nothing, because planAllowance charges the unique count
    and not the line count. */
 for(var pass=0;pass<1&&out.length<lim;pass++){
  for(var a=0;a<(nodeIds||[]).length&&out.length<lim;a++){
   for(var c=0;c<(chans||[]).length&&out.length<lim;c++){
    var id=nodeIds[a], ch=chans[c];
    var n=meterNext(p,id,ch);
    /* skip forward past anything this plan has already taken */
    while(n>=0&&seen[meterKey(id,ch,n)])n++;
    if(n<0||n>=LINES_PER_CH)continue;
    var k=meterKey(id,ch,n); seen[k]=1; out.push(k);}}}
 return out;}
/* A RUN OPENS WHOLE ADDRESSES, 17 October, the allowance review of five seats.
   meterPlan above cuts key by key, so a cap that lands inside an address keeps
   part of it: measured on main, three left against eight picked planned
   2:Llimit:0, 2:Rlimit:0 and 2:Ltruth:0, the right reframe missing, and the
   main Release button's twenty five keys covered six addresses and one key at
   a seventh. RUN_MIN's own comment says why that is wrong: "a run has to cover
   the address on both sides and both tracks to be a release at all".

   So this takes an address whole or not at all. Whole is every channel that
   still has an unopened line, which is four on new ground and fewer where a
   channel is already fully open. The addresses that fit are chosen heaviest
   first, by wts when the caller has weights and by the caller's own order when
   it does not, and the plan is written in the caller's order so the release
   card still finds each address in one block. An address that does not fit is
   left out; a lighter one that does still goes in, because the room is the
   person's and leaving it empty saves them nothing.

   A cap of nought plans nothing. meterPlan reads nought as no cap and falls
   back to twenty five, which tests/engine.js records as the reason the release
   panel refuses above it; this one cannot be called into that.

   meterPlan is untouched: the worked examples' histories are replayed through
   it (engine/exdepth.js) and the protocol plan is asserted equal to it
   (tests/practice.js), and neither is a run a person starts from the card. */
function meterPlanWhole(p,nodeIds,chans,cap,wts){
 var lim=(cap>0&&isFinite(cap))?Math.floor(cap):0;
 if(!lim)return [];
 var blocks=[], seenId={};
 (nodeIds||[]).forEach(function(id,a){
  if(seenId[id])return; seenId[id]=1;
  /* A RELEASE AND ITS REFRAME STAY PAIRED, 4 December, the Release
     flagship (R2.5). End records only the keys reached, so a run stopped
     after the release lines at line n and before the reframe holds Llimit:n
     and not Ltruth:n. meterNext then answered n+1 for the release and n for
     the reframe, and the next run said release line n+1 against reframe line
     n: two sentences the card prints on different rows, paired as if they
     were one. Measured on main before this: Llimit:1 planned with Ltruth:0.
     So where a reframe lags its release on the same side, that side's
     release is left out of this run and the reframe it was waiting for is
     said: release n in the run that stopped, reframe n in this one, the
     card's own pair across the stop. The first cut planned release n again
     beside it, free because it is open, and Quick Release's own checks
     caught what that cost: a repeat counted against the room, so three
     patterns left could no longer finish a three line reframe, and a plan
     whose keys had all been opened since it was shown read as unchanged.
     This way every key planned is new ground, as it always was. Derived from
     unique every time and never stored, for the reason meterNext gives. Only
     when both halves of a side are in chans: a caller planning one half has
     nothing to pair.
     REVERSED, 13 December, the owner over a live Quick Release: "It does not
     go to the prompt. It does not go to the release left or release right
     ... It starts with 'I know' which is the wrong mechanic." Leaving the
     release out made the next run open on "Reframe, I know" with no release
     at that address at all, every time a run had ended between the halves.
     So the release always goes in, at its own next line, and the reframe is
     moved up to say that same line: the pair holds, the run opens on the
     release, and every key is still new ground. The reframe the stopped run
     never reached is passed over and comes back only once the release side
     is fully open, when meterNext's own lowest gap is what is left. */
  var at={}, have={};
  ((p&&p.meter&&p.meter.unique)||[]).forEach(function(k){have[k]=1;});
  (chans||[]).forEach(function(ch){at[ch]=meterNext(p,id,ch);});
  (chans||[]).forEach(function(ch){
   var rl=/truth$/.test(ch)?ch.replace(/truth$/,'limit'):null;
   if(rl&&rl in at&&at[rl]>=0&&at[ch]>=0&&at[ch]<at[rl]&&!have[meterKey(id,ch,at[rl])])at[ch]=at[rl];});
  var keys=[];
  (chans||[]).forEach(function(ch){
   if(at[ch]>=0)keys.push(meterKey(id,ch,at[ch]));});
  var w=(wts&&isFinite(+wts[a]))?+wts[a]:0;
  if(keys.length)blocks.push({a:a,w:w,keys:keys});});
 var room=lim, take={};
 blocks.slice().sort(function(x,y){return (y.w-x.w)||(x.a-y.a);}).forEach(function(b){
  if(b.keys.length<=room){take[b.a]=1; room-=b.keys.length;}});
 var out=[];
 blocks.forEach(function(b){if(take[b.a])out.push.apply(out,b.keys);});
 return out;}
/* ============================================================
   THE RERUN, 22.K17. DECISIONS.md rules it four times: "Anything
   already opened may be rerun without limit and without cost,
   forever." Nothing planned it. meterPlan above walks unopened lines
   only and skips a channel with none left, so measured on one record
   one address released four times planned lines 0, 1, 2 and 3 and
   spent four patterns each time, 100 to 96 to 92 to 88, and an
   address with every line open planned nothing at all. The free
   rerun the plan sheet promised was a counting quirk in meterRun,
   which skips a repeated key, reached by no planner.

   So it is a second planner and a second writer, and neither one
   touches the first. It is a deliberate act, which DECISIONS.md also
   rules ("a rerun is a deliberate act rather than something that
   happens while somebody thinks they are opening something"), so
   meterPlan still never re-offers an open line and the release panel
   only builds this plan when the person picks it.
   ============================================================ */
/* THE LINE A RERUN SAYS, which is the highest open line down that channel
   at that address, or -1 when nothing there is open. meterNext opens the
   lowest unopened line, so the highest open one is the newest, which is
   what the last run there said. Line 0 again was the other candidate and it
   says the same first line of the card forever, because the cursor is read
   and never stored and so cannot walk a rerun forward. A line marked heavy
   was the third, and the engine has nothing to read it from: RUN.heavy in
   ui/release.js is keyed by plan index and pass and is gone when the card
   closes. Read off the keys held, for the reason meterNext is. */
function meterLast(p,nodeId,chan){
 var have={}; ((p&&p.meter&&p.meter.unique)||[]).forEach(function(k){have[k]=1;});
 for(var i=LINES_PER_CH-1;i>=0;i--)
  if(have[meterKey(nodeId,chan,i)])return i;
 return -1;}
/* A RERUN, as a list of keys, the same shape as a run: the addresses picked
   crossed with the channels, one line each, address by address so the
   release card's relSpan still finds every address in one block. A channel
   with nothing open is left out, never filled with new ground. The cap is
   RUN_MAX and only RUN_MAX: the allowance is not read here, because nothing
   here is charged. */
function meterRerunPlan(p,nodeIds,chans,cap){
 var out=[], lim=cap>0?cap:RUN_MAX;
 for(var a=0;a<(nodeIds||[]).length&&out.length<lim;a++)
  for(var c=0;c<(chans||[]).length&&out.length<lim;c++){
   var n=meterLast(p,nodeIds[a],chans[c]);
   if(n>=0)out.push(meterKey(nodeIds[a],chans[c],n));}
 return out;}
/* RECORDING A RERUN, which never spends. meterRun pushes every key it has not
   seen onto meter.unique, and the allowance is that list's length, so the
   rerun does not go through it at all: a rerun that reached meterRun would
   cost nothing only for as long as every key in it happened to be open. This
   checks each key against what is open and refuses the rest by name, so a
   rerun plan gone stale between being shown and being run, after an undo,
   opens nothing and is not counted. Lines spoken and the last run move,
   because they were spoken and it was a run. */
function meterRerun(p,keys){
 var list=(keys||[]).filter(function(k){return typeof k==='string'&&k;});
 var m=(p&&p.meter)||null, have={}, said=[], refused=[];
 ((m&&Array.isArray(m.unique)&&m.unique)||[]).forEach(function(k){have[k]=1;});
 list.forEach(function(k){(have[k]?said:refused).push(k);});
 if(m&&said.length){
  /* THE FREE WEEKS MUST NOT MOVE. A record that ran the gift out before the
     giftAt stamp existed counts its weeks from meter.last, which this is
     about to move, so the stamp is written first off the value already read,
     the way meterRun writes it. Without it a rerun would restart that count
     and take weeks of allowance from somebody for using the free route. */
  var now=new Date().toISOString();
  if(!m.giftAt&&(m.unique||[]).length>=GIFT_N)m.giftAt=meterGiftAt(p)||now;
  m.lines=(+m.lines||0)+said.length; m.last=now;
  if(!m.first)m.first=now;}
 return {added:0, repeated:said.length, fresh:[], refused:refused, rerun:true};}
/* WHAT A RUN IS ALLOWED TO COST, WHICH IS NOT THE SAME AS WHAT IT CAPS AT.

   The release panel printed "16 patterns of the 0 you have left" and then ran
   all sixteen. Measured on the shipped build against a free record with the
   gift spent and base at 100: relLeft() 0, plan 16, unique 110 before the run
   and 126 after, and relLeft() still 0 afterwards because the subtraction
   clamps at nought. So the overspend was invisible before, during and after,
   and the one panel in this product that quotes a price was quoting a false
   one directly under the paid tiers.

   The allowance is a second ceiling and belongs where the first one is.
   meterPlan already truncates a wide selection at the cap, one pattern per
   line, and every line it returns is new ground, so a cap of what is left
   spends exactly what is left and the printed number is the price. That is a
   shorter run rather than a refused one, which matters: a person who picked
   eight addresses with three patterns left gets three, not nothing.

   Refusing is left to the door, and only when the cap is nought. A run already
   under way is never interrupted, because relCoolDown commits the plan it was
   shown, and that plan is now already inside the allowance. */
/* WHEN THE FREE WEEKS COUNT FROM. The stamp meterRun writes when the gift runs
   out. A record that ran the gift out before the stamp existed has none, and
   for that record the last run is used: its allowance read nought from the
   moment the gift was spent, so its last run is the run that spent it, and
   the weeks it was owed since are counted from there. meterRun stamps that
   same value on the next run, before it moves last, so the count never
   restarts. */
function meterGiftAt(p){
 var m=(p&&p.meter)||null; if(!m)return null;
 if(m.giftAt)return m.giftAt;
 return ((m.unique||[]).length>=GIFT_N&&m.last)?m.last:null;}
function meterBudget(p,now){
 var m=(p&&p.meter)||null;
 var a=(typeof planAllowance==='function')
   ? planAllowance((p&&p.plan)||null,((m&&m.unique)||[]).length,meterGiftAt(p),now) : null;
 var left=(a&&a.left!=null)?Math.max(0,Math.floor(a.left)):0;
 return {left:left, cap:Math.min(RUN_MAX,left), allow:a};}
/* `at`, optional, is the moment the run happened, an ISO string. Missing is
   now, which is every live run. A worked example's history is replayed
   through this same writer (engine/exdepth.js) and passes the day each run
   happened, so its dated first and last are the history's and not the
   moment the page was opened. Added on the end, so every caller that passes
   two arguments reads exactly as it did. */
function meterRun(p,keys,at){
 if(!p)return null;
 /* show only on a worked example, engine/showonly.js */
 if(showRefuse('release',p))return null;
 if(!p.meter)p.meter={lines:0,unique:[],first:null,last:null,giftAt:null};
 if(!Array.isArray(p.meter.unique))p.meter.unique=[];
 if(p.meter.giftAt===undefined)p.meter.giftAt=null;
 if(typeof p.meter.relLines!=='number')p.meter.relLines=0;
 if(typeof p.meter.truthLines!=='number')p.meter.truthLines=0;
 /* an older record has no plan, which is a free record and not a broken one */
 if(!p.plan)p.plan={tier:'free',status:'',granted:0,carried:0,base:null,since:null,until:null,ends:null};
 if(p.plan.base===undefined)p.plan.base=null;
 /* and a record saved before ends existed renews, which is what it said */
 if(p.plan.ends===undefined)p.plan.ends=null;
 if(!p.avatar)p.avatar=avatarBlank();
 if(!Array.isArray(p.avatar.pairs))p.avatar.pairs=[];
 avatarFill(p.avatar);
 if(!p.purpose)p.purpose=purposeBlank();
 var list=(keys||[]).filter(function(k){return typeof k==='string'&&k;});
 if(!list.length)return {added:0,repeated:0,fresh:[]};
 var have={},added=0,repeated=0,fresh=[];
 /* whether the gift was already spent before this run, read before the push */
 var spentBefore=p.meter.unique.length>=GIFT_N;
 p.meter.unique.forEach(function(k){have[k]=1;});
 list.forEach(function(k){ if(have[k]){repeated++;} else {have[k]=1;p.meter.unique.push(k);fresh.push(k);added++;} });
 var now=(typeof at==='string'&&!isNaN(Date.parse(at)))?at:new Date().toISOString();
 /* the gift runs out once, and this is where it is seen to. If it ran out in
    this run, it ran out now. If it ran out before the stamp existed, the date
    it has been read at is kept, read through meterGiftAt before last moves,
    so the count of weeks never restarts. */
 if(!p.meter.giftAt&&p.meter.unique.length>=GIFT_N)
  p.meter.giftAt=(spentBefore&&meterGiftAt(p))||now;
 if(!p.meter.first)p.meter.first=now;
 p.meter.lines+=list.length; p.meter.last=now;
 /* fresh is the new ground by key, which is what the release lift counts:
    the address in each key names the seat whose laws it lifts. */
 return {added:added, repeated:repeated, fresh:fresh};}

/* ============================================================
   QUICK RELEASE'S RECEIPTS, 4 December. The field is described where the
   blank declares it (meter.qr). These three keep it: the fill an older
   record takes, the boundary a pasted one crosses, and the one writer.
   ============================================================ */
const QR_RUNS_MAX=200;
/* loadProfile trusts its input, so this only supplies what an older record
   never had. It never repairs a wrong one: that is the boundary's job, and a
   repaired receipt list is one a retried run could settle past. */
function qrMeterFill(m){
 if(!m)return m;
 if(!m.qr||typeof m.qr!=='object'||Array.isArray(m.qr))m.qr={runs:[],lines:0};
 if(!Array.isArray(m.qr.runs))m.qr.runs=[];
 if(typeof m.qr.lines!=='number')m.qr.lines=0;
 return m;}
/* why one receipt is not a receipt, or null. A row is exactly id, at and keys,
   because qrSettle writes exactly those three. */
function qrRunWhy(r,seen){
 if(!r||typeof r!=='object'||Array.isArray(r))return 'is not an object';
 var extra=Object.keys(r).filter(function(k){return k!=='id'&&k!=='at'&&k!=='keys';});
 if(extra.length)return 'may not carry '+extra[0];
 if(typeof r.id!=='string'||!r.id||r.id.length>128||r.id!==r.id.trim())return 'has no run id';
 if(seen[r.id])return 'repeats a run id';
 if(typeof r.at!=='string'||isNaN(new Date(r.at).getTime()))return 'is not dated';
 if(!Number.isSafeInteger(r.keys)||r.keys<0||r.keys>RUN_MAX)return 'keys is not a whole number from 0 to '+RUN_MAX;
 return null;}
/* REFUSED BY NAME AND NEVER FILTERED, the rule meter.heavy keeps. unique
   drops a stray key without a word, and that shape would be wrong here: a
   receipt dropped at the boundary is a run qrSettle no longer recognises,
   so the same run could be settled again after an export and a load. A
   whole number of lines that is more than the record has opened, or fewer
   than its own receipts add to, is a file edited by hand, refused by name
   rather than clamped. Missing is an older record and keeps the blank. */
function qrMeterCheck(errs,p,v){
 if(v===undefined)return;
 if(!v||typeof v!=='object'||Array.isArray(v)){errs.push('meter.qr is not an object');return;}
 var n0=errs.length, runs=[], lines=0, sum=0;
 Object.keys(v).forEach(function(k){if(k!=='runs'&&k!=='lines')errs.push('meter.qr may not carry '+k);});
 if(v.runs!==undefined){
  if(!Array.isArray(v.runs))errs.push('meter.qr.runs is not a list');
  else{
   if(v.runs.length>QR_RUNS_MAX)errs.push('meter.qr.runs holds '+v.runs.length+' receipts, over '+QR_RUNS_MAX);
   var seen={}, bad=0, first='';
   v.runs.forEach(function(r,i){
    var why=qrRunWhy(r,seen);
    if(why){if(!bad)first='meter.qr.runs['+i+'] '+why;bad++;return;}
    seen[r.id]=1; sum+=r.keys; runs.push({id:r.id,at:r.at,keys:r.keys});});
   if(bad)errs.push('meter.qr.runs held '+bad+' bad '+(bad===1?'row':'rows')+', the first: '+first);}}
 if(v.lines!==undefined){
  var ln=vRange(errs,'meter.qr.lines',v.lines,0,1e9);
  if(ln!==null&&!Number.isSafeInteger(ln))errs.push('meter.qr.lines is '+ln+', not a whole number of lines');
  else if(ln!==null)lines=ln;}
 if(errs.length===n0){
  if(lines<sum)errs.push('meter.qr.lines is '+lines+', fewer than the '+sum+' its own receipts opened');
  else if(lines>p.meter.unique.length)errs.push('meter.qr.lines is '+lines+', more than the '+p.meter.unique.length+' lines this record has opened');}
 if(errs.length===n0)p.meter.qr={runs:runs,lines:lines};}
/* THE ONE WRITER OF A QUICK RELEASE SPEND. The run id is checked first and a
   run already held writes nothing, then the keys go through meterRun, the
   one writer of unique, so a line either route already opened is a repeat
   and is never spent twice. The receipt records the new ground the run
   actually opened, read off meterRun's own answer and never off the plan.
   It is called only after the rule and safety reviewer approved the run and
   the walk was acknowledged, so a refused run never reaches it. Nothing is
   saved here: the caller saves once, with the rest of the release
   (pSaveSnap), and restores the record if that save is refused. */
function qrSettle(p,runId,keys){
 if(!p)return {settled:false,dup:false,why:'no record'};
 if(typeof runId!=='string'||!runId||runId.length>128||runId!==runId.trim())
  return {settled:false,dup:false,why:'no run id'};
 /* a run spends at most RUN_MAX and never nothing: a run that reached no
    line is released by its caller and has no receipt to keep */
 if(!Array.isArray(keys)||!keys.length||keys.length>RUN_MAX||
    keys.some(function(k){return typeof k!=='string'||!k;}))
  return {settled:false,dup:false,why:'not a run of line keys'};
 if(p.meter){qrMeterFill(p.meter);
  if(p.meter.qr.runs.some(function(r){return r&&r.id===runId;}))return {settled:false,dup:true};}
 var r=meterRun(p,keys);
 /* refused on a worked example (engine/showonly.js), and nothing was written */
 if(!r)return {settled:false,dup:false,why:'refused'};
 qrMeterFill(p.meter);
 var q=p.meter.qr;
 q.runs.push({id:runId,at:p.meter.last||new Date().toISOString(),keys:r.added});
 while(q.runs.length>QR_RUNS_MAX)q.runs.shift();
 q.lines+=r.added;
 return {settled:true,dup:false,added:r.added,repeated:r.repeated,fresh:r.fresh};}

/* ============================================================
   TWO TABS, ONE METER, 4 December. pPersist writes the whole record list,
   so of two tabs open on one record the one that saved last overwrote the
   other's spend: the lines it opened came back unopened and the allowance
   rose by what was already used. Regular Release has had this since the
   meter existed; Quick Release would have inherited it.

   meterMerge(mine, theirs, base) is the meter both tabs' work implies.
   base is what this tab last saw on disk, so the merge is three way: what
   either tab changed since base is kept, and what neither changed stays. A
   counter is theirs plus what this tab moved it by since base, which is
   exact where keeping the larger of the two, the first design, reads 10+3
   and 10+5 as 15 where the work was 18. A set keeps a key either tab added
   and drops a key either tab removed, because since main's 4a784cab undo
   takes a release's credit back, meter and all: a plain union put an undone
   release's lines back from the disk the moment the other tab had written.
   A date neither tab moved stays, one tab moved is that tab's, and both
   moved takes the earlier first and giftAt and the later last. With no base
   it falls back to the union and the larger, which never loses a spend.
   Every field read off theirs is typed here, because theirs is bytes off
   disk that no boundary has crossed in this tab. Pure: it reads its
   arguments and writes neither.
   ============================================================ */
function meterMerge(a,b,base){
 a=(a&&typeof a==='object')?a:{}; b=(b&&typeof b==='object')?b:{};
 var o=JSON.parse(JSON.stringify(a)), z=(base&&typeof base==='object')?base:null;
 var str=function(k){return typeof k==='string'&&k.length>0&&k.length<64;};
 var num=function(v){return typeof v==='number'&&isFinite(v)&&v>=0?v:0;};
 var list=function(v){return Array.isArray(v)?v:[];};
 function count(get){
  var x=num(get(a)), y=num(get(b));
  if(!z)return Math.max(x,y);
  return Math.max(0,y+x-num(get(z)));}
 /* the three way set rule on items keyed by id: mine first in my order, then
    theirs. Kept when both hold it, or one holds it and base did not. */
 function merge3(ma,mb,mz,id){
  var A={}, B={}, Z=null, out=[], seen={};
  ma.forEach(function(x){var k=id(x);if(k!==null)A[k]=1;});
  mb.forEach(function(x){var k=id(x);if(k!==null)B[k]=1;});
  if(z){Z={}; mz.forEach(function(x){var k=id(x);if(k!==null)Z[k]=1;});}
  function keep(k){return !Z||(A[k]&&B[k])||(A[k]&&!Z[k])||(B[k]&&!Z[k]);}
  ma.concat(mb).forEach(function(x){var k=id(x);if(k===null||seen[k]||!keep(k))return;seen[k]=1;out.push(x);});
  return out;}
 var uni=merge3(list(a.unique),list(b.unique),list(z&&z.unique),function(k){return str(k)?k:null;});
 var have={}; uni.forEach(function(k){have[k]=1;});
 o.unique=uni;
 o.lines=count(function(m){return m.lines;});
 o.relLines=count(function(m){return m.relLines;});
 o.truthLines=count(function(m){return m.truthLines;});
 o.heavy=meterHeavySort(merge3(list(a.heavy),list(b.heavy),list(z&&z.heavy),function(k){return str(k)&&have[k]?k:null;}));
 var firstOk=function(f){return f&&str(f.k)&&typeof f.t==='string'&&!isNaN(Date.parse(f.t))?f.k:null;};
 var fs=merge3(list(a.firsts),list(b.firsts),list(z&&z.firsts),firstOk), fk={};
 list(a.firsts).concat(list(b.firsts)).forEach(function(f){
  if(firstOk(f)===null)return;
  if(!fk[f.k]||Date.parse(f.t)<Date.parse(fk[f.k].t))fk[f.k]={k:f.k,t:f.t,nm:typeof f.nm==='string'?f.nm:f.k};});
 o.firsts=fs.map(function(f){return fk[f.k];}).sort(function(x,y){return Date.parse(x.t)-Date.parse(y.t);});
 function when(v){return typeof v==='string'&&!isNaN(Date.parse(v))?v:null;}
 function pick(x,y,early){x=when(x);y=when(y);return !x?y:!y?x:((Date.parse(x)<=Date.parse(y))===early?x:y);}
 function date(k,early){
  var x=when(a[k]), y=when(b[k]);
  if(z){var w=when(z[k]); if(x===w)return y; if(y===w)return x;}
  return pick(x,y,early);}
 o.first=date('first',true); o.last=date('last',false); o.giftAt=date('giftAt',true);
 var qa=(a.qr&&typeof a.qr==='object')?a.qr:{}, qb=(b.qr&&typeof b.qr==='object')?b.qr:{},
  qz=(z&&z.qr&&typeof z.qr==='object')?z.qr:{}, chk={};
 var runId=function(r){return r&&typeof r.id==='string'&&!qrRunWhy(r,{})?r.id:null;};
 var runs=merge3(list(qa.runs),list(qb.runs),list(qz.runs),runId).filter(function(r){
  if(chk[r.id])return false; chk[r.id]=1; return true;}).map(function(r){return {id:r.id,at:r.at,keys:r.keys};});
 runs.sort(function(x,y){return Date.parse(x.at)-Date.parse(y.at);});
 o.qr={runs:runs.slice(Math.max(0,runs.length-QR_RUNS_MAX)),
  lines:Math.min(uni.length,count(function(m){return m.qr&&m.qr.lines;}))};
 return o;}

/* ============================================================
   RERUN V2, round OG. His words: "rerunning is a line you marked heavy. And
   it would go back into that kind of where it would sit in that bell curve."
   And of the release itself: "there's a structural flow to the release. We
   start with the least tense words, the most tense words, and then the
   decompression words, from the least intense to the most intense."

   WHAT THE CODE CAN SAY ABOUT WHERE A LINE SITS, AND ONLY THAT. The one rank
   of tension a line carries is its number on the fifty. The card is an
   escalation, "five bands of ten" (C3_BAND in engine/data/cards.js), meterNext
   opens the lowest unopened number first, and a key is address, channel and
   that number. So a line's place on the curve is its line number, ascending,
   and nothing is invented here: no rating per line exists and none is added.
   This paragraph said the printed card's five lines came round and round, so
   the words at line 7 were the words at line 2. Since 1 December they are
   not: past the printed lines relLine reads the generator in engine/data/
   cards.js, which builds line n in band c3Band(n+1), so the words do climb
   with the number. What this function reads is still the number alone and
   no rating per line. The hertz per seat (FLOWSEAT) is a tone and
   the lever's bell (compute.js) is over an address's weight, and neither is
   an intensity per line, so neither is read here. The questions this leaves
   are in DECISIONS.md under round OG.

   THE ORDER, so a heavy line goes back and nothing is appended. Address by
   address in the order the addresses were picked, which keeps the release's
   address major run and relSpan's one block per address. Inside an address,
   the channels in the order the caller names them, which is left release,
   right release, left reframe, right reframe: release first and reframe
   after, the book's order. Inside a channel the lines ascend, least tense
   first. With nothing marked heavy that is exactly what meterRerunPlan
   returned, one line a channel, so a record that never marked a line reruns
   as it always has.

   NEVER NEW GROUND AND NEVER A PRICE. A heavy mark is a fact about a key
   already in unique, so the plan can only hold lines that are open, and
   meterRerun still refuses any key that is not. Nothing here writes unique,
   lines, first or last, so the allowance does not move.
   ============================================================ */
var HEAVY_KEY=/^(\d+):([LR](?:limit|truth)):(\d+)$/;
/* WHY A KEY CANNOT BE HEAVY, or null when it can. The one test, read by the
   writer and by the boundary, so a mark the app would refuse is a mark an
   import refuses in the same words. */
function meterHeavyWhy(p,k){
 if(typeof k!=='string')return 'is not a string';
 var m=HEAVY_KEY.exec(k);
 if(!m||+m[3]>=LINES_PER_CH)
  return 'is not a line key, address:channel:line with the line under '+LINES_PER_CH;
 var open=(p&&p.meter&&Array.isArray(p.meter.unique))?p.meter.unique:[];
 /* OR SAID, 4 December. A mark is on the sentence that was heard, and a
    pass says positions down the card that were never a head line, so they
    are in the said ledger (meterSaidHas, engine/relstate.js) and not in
    unique. Before this, a mark on pass 7 could only be kept as the head line
    of its block, whose words it never was. Still nothing that was never
    opened or said, so a mark cannot invent ground. */
 if(open.indexOf(k)<0&&!(typeof meterSaidHas==='function'&&meterSaidHas(p,k)))
  return 'is not a line this record has opened or said';
 return null;}
/* the stored order: address, then channel, then line as a number. Called on
   keys that already passed meterHeavyWhy, because it parses them. */
function meterHeavySort(list){
 function part(k){var m=HEAVY_KEY.exec(k); return [+m[1],m[2],+m[3]];}
 return list.slice().sort(function(a,b){
  var x=part(a), y=part(b);
  return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1]?1:0)||x[2]-y[2];});}
/* MARK LINES HEAVY ON THE RECORD. Refuses by name any key that is not a line
   this record has opened and reports every refusal with its reason, so the
   caller can say so. It touches meter.heavy and nothing else, so it can never
   cost anything. Marking a line that is already heavy is not an error and is
   reported as already. */
function meterHeavy(p,keys){
 var out={marked:[], already:[], refused:[]}, m=(p&&p.meter)||null;
 var held=(m&&Array.isArray(m.heavy))?m.heavy:[], have={};
 held.forEach(function(k){have[k]=1;});
 (keys||[]).forEach(function(k){
  var why=m?meterHeavyWhy(p,k):'has no record to be marked on';
  if(why){out.refused.push({key:k, why:why}); return;}
  if(have[k]){out.already.push(k); return;}
  have[k]=1; out.marked.push(k);});
 if(out.marked.length)m.heavy=meterHeavySort(held.concat(out.marked));
 return out;}
/* TAKE A MARK OFF. Nothing in the app calls it yet: a mark is made while a line
   is said and there is no ruling on how one is withdrawn. It is here so that
   when there is, the record has a writer that keeps the list sorted and unique
   rather than a screen splicing the array by hand. */
function meterHeavyClear(p,keys){
 var out={cleared:[], absent:[]}, m=(p&&p.meter)||null;
 var held=(m&&Array.isArray(m.heavy))?m.heavy:[], drop={};
 (keys||[]).forEach(function(k){
  if(held.indexOf(k)>=0&&!drop[k]){drop[k]=1; out.cleared.push(k);} else out.absent.push(k);});
 if(out.cleared.length)m.heavy=held.filter(function(k){return !drop[k];});
 return out;}
/* THE RERUN, WITH THE HEAVY LINES PUT BACK. meterRerunPlan is the opened line
   rule and is called unchanged for the base, so the cap and the addresses it
   reaches are exactly what they were: an address the cap cut off stays cut off
   and a heavy line never pulls one in. The heavy lines of the addresses it did
   reach are then added in the room under the cap, address by address and
   channel by channel, lowest line first, so what the cap drops is the most
   tense heavy line of the last address and never a channel's own last line,
   which would leave a release with no reframe. The whole is then put in order.
   A heavy key no longer open, which a hand edited store could hold, is
   skipped here as meterRerun would refuse it. */
function meterRerunOrder(p,nodeIds,chans,cap){
 var lim=cap>0?cap:RUN_MAX;
 var take={}, base=meterRerunPlan(p,nodeIds,chans,lim), reached={};
 base.forEach(function(k){take[k]=1; reached[k.split(':')[0]]=1;});
 var heavy={}, open={}, room=lim-base.length;
 ((p&&p.meter&&p.meter.unique)||[]).forEach(function(k){open[k]=1;});
 ((p&&p.meter&&Array.isArray(p.meter.heavy)&&p.meter.heavy)||[]).forEach(function(k){
  if(open[k]&&HEAVY_KEY.test(k))heavy[k]=1;});
 var ids=[], seenId={};
 (nodeIds||[]).forEach(function(id){id=String(id); if(!seenId[id]){seenId[id]=1; ids.push(id);}});
 ids.forEach(function(id){ if(!reached[id])return;
  (chans||[]).forEach(function(ch){
   for(var i=0;i<LINES_PER_CH&&room>0;i++){
    var k=meterKey(id,ch,i);
    if(heavy[k]&&!take[k]){take[k]=1; room--;}}});});
 /* THE DECOMPRESSION HALF RUNS DOWN, round OK. His words, on the order of
    the reframe lines: "I never thought about cycling it back down to one.
    Let's try it." The release channels run line 1 up to 50, least tense to
    most tense, and the reframe channels (the ones ending in truth) run 50
    back down to 1, so a run leaves the way it came in. */
 var out=[];
 ids.forEach(function(id){ if(!reached[id])return;
  (chans||[]).forEach(function(ch){
   var down=/truth$/.test(ch);
   for(var j=0;j<LINES_PER_CH;j++){
    var i=down?LINES_PER_CH-1-j:j, k=meterKey(id,ch,i);
    if(take[k])out.push(k);}});});
 return out;}

/* ============================================================
   THE HORIZON, AND WHY THE LADDER IS NOT A FIXED COUNT.

   The owner's ruling, and it overturns what this file said before.
   A person does not have to clear a fixed number. They have to
   clear THEIR OWN, and their own is a function of how long they
   have been alive to accumulate it.

   The anchor is his: fifteen thousand by the age of fifty. That is
   three hundred a year, and three thousand a decade, not the two
   thousand a decade he estimated out loud. The arithmetic is stated
   here rather than rounded to the estimate, because every marker in
   the product derives from it.

   Three thresholds were named with distances attached: breaking
   duality around five hundred, the beginning of nirvana around ten
   thousand, ascension around fifteen thousand. Against a total of
   fifteen thousand those are exact thirtieths, one, twenty and
   thirty, and the three thresholds already in the book fall on
   thirtieths too, five, seven and nine. So the ladder is a fraction
   of a person's own load and always was. The absolute counts were
   one man's numbers at one man's age.

   A twenty year old does not reach ascension at fifteen thousand.
   They reach it at six. The distance is the same distance: all of
   what they are carrying.

   The swing is ten percent because how hard somebody identifies
   with a thing is not knowable from a birth date. PAT_GEN is the
   place a generational rate goes, on the owner's observation that
   younger people are more identified, which is a real effect and
   not yet a number. It multiplies the yearly rate and is one until
   he sets it, so the model has the seam without inventing the
   figure.

   It was called PAT_COHORT for half a day. A cohort is now a group
   of people a practitioner teaches together, which is a different
   object entirely and is the one a person will say out loud. One
   word per concept, so the birth band is a generation and the
   classroom keeps the word cohort.
   ============================================================ */
const PAT_PER_YEAR=300, PAT_SWING=0.10, PAT_GEN=1;
/* The ladder, from SOURCE OS v27.3 Sprint J, which the owner had already
   designed. Six fixed distances on one ruler.

   Two things were reconciled against that document. It names 3,500
   Integration where the engine had Christ consciousness; the owner's own
   document wins. And its counts are of total releases, which include
   repeats, where the meter counts unique ground opened. Unique is the
   harder number and the one a tier sells, so the thresholds are held
   against it and the difference is stated rather than quietly rescaled.

   A marker is a distance, never a trophy and never a gate. Nothing in the
   product unlocks at one, because a marker that unlocks something is a
   marker for sale, and unique ground is exactly what money buys. */
const MARKERS=[
 {nm:'Entry',                at:1,     of:'the first address opened'},
 {nm:'Breaking duality',     frac:1/30,  of:'your own load'},
 {nm:'The Still Mind',       frac:5/30,  of:'your own load'},
 {nm:'The Open Heart',       frac:7/30,  of:'your own load'},
 {nm:'Clear Perception',     frac:9/30,  of:'your own load'},
 {nm:'Beginning of Nirvana', frac:20/30, of:'your own load'},
 {nm:'Ascension',            frac:1,     of:'your own load'}];
/* A marker resolves against the person in front of it. Entry is the one
   absolute, because a first address is a first address at any age. The rest
   are fractions and need a total, so a record with no birth date is read
   against the reference scale rather than refused: the owner's own, fifty
   years, fifteen thousand. The read says which of the two it used, because a
   distance computed from somebody else's age is a different claim and the
   surface has to be able to say so. */
const PAT_REF_AGE=50;
function markersFor(est){
 var total=est||Math.round(PAT_REF_AGE*PAT_PER_YEAR*PAT_GEN);
 return MARKERS.map(function(k){
  return {nm:k.nm, of:k.of,
   at:(k.at!=null)?k.at:Math.max(1,Math.round(total*k.frac))};});}
function ageAt(dateStr,now){
 if(!dateStr)return null;
 var b=new Date(dateStr+'T00:00:00Z'); if(isNaN(b.getTime()))return null;
 var t=now?new Date(now):new Date();
 var a=(t-b)/(365.2425*24*3600*1000);
 return a>0&&a<130?a:null;}
function meterRead(p,now){
 var m=(p&&p.meter)||{lines:0,unique:[],first:null,last:null};
 var uniq=(m.unique||[]).length;
 var age=ageAt(p&&p.who&&p.who.born?p.who.born.date:null,now);
 var est=age===null?null:Math.round(age*PAT_PER_YEAR*PAT_GEN);
 var mk=markersFor(est);
 /* OPENED IS ADDRESSES, AND THE RULER IS PATTERNS. unique is one entry per
    line ever opened, address:channel:line, so one address across both limit
    channels at thirty lines each is 60 of them. Three surfaces printed that
    as "Opened 60 addresses", "Ground opened 60" and "440 new addresses
    away", beside a Compass ledger reading "Opened 1 address" off the same
    record, measured on f7188cba. ladder.js fixed this for the marks with
    meterGroundCount and the fix never reached here. ground is that count,
    and every "Opened" figure reads it.

    The markers keep counting unique, and that is not the bug. Their ruler
    is a lifetime load, fifteen thousand at the reference age, and the body
    has 112 addresses of which a release reaches fewer, so a marker counted
    in addresses could never be reached past Entry. The owner's thresholds
    were counts of releases, which is lines: patterns, the word the gift
    already uses for this same count ("patterns left of the 100 you were
    given"). So the distance is said in patterns, which is what it measures. */
 var ground=(typeof meterGroundCount==='function')?meterGroundCount(m):null;
 return {lines:m.lines, unique:uniq, ground:ground, first:m.first, last:m.last,
  /* the gift is 100 of new ground, ruled. reruns never spend it. */
  giftLeft:Math.max(0,GIFT_N-uniq), inGift:uniq<GIFT_N,
  age:age===null?null:Math.round(age*10)/10,
  estimate:est,
  estimateLow:est===null?null:Math.round(est*(1-PAT_SWING)),
  estimateHigh:est===null?null:Math.round(est*(1+PAT_SWING)),
  cleared:est?Math.min(1,uniq/est):null,
  /* the ladder, resolved against this person rather than against a table */
  scaled:est!==null,
  markers:mk.map(function(k){return {nm:k.nm, at:k.at, of:k.of,
   reached:uniq>=k.at, left:Math.max(0,k.at-uniq)};}),
  /* the next one only, because six distances at once is a to do list and
     one distance is a direction. null when they are all behind you. */
  next:(function(){for(var i=0;i<mk.length;i++)
   if(uniq<mk[i].at)return {nm:mk[i].nm, at:mk[i].at,
    left:mk[i].at-uniq}; return null;})(),
  /* a dated first cannot be taken away and claims no causation, which is
     why it is the only achievement shape this product allows. */
  firsts:(p&&p.meter&&p.meter.firsts)||[]};}

/* Record a dated first. meterRun already knows the moment ground is new
   and nothing read it. These are facts about the work, never statements
   about the person: the ladder says an address was opened on a date, it
   does not say what that made someone. */
function meterFirst(p,key,label,at){
 if(!p||!key)return null;
 /* show only on a worked example, engine/showonly.js */
 if(showRefuse('release',p))return null;
 if(!p.meter)p.meter={lines:0,unique:[],first:null,last:null};
 if(!Array.isArray(p.meter.firsts))p.meter.firsts=[];
 for(var i=0;i<p.meter.firsts.length;i++)
  if(p.meter.firsts[i].k===key)return null;      /* a first happens once */
 /* `at` is meterRun's: the moment of the run, missing for a live one */
 var f={k:key, t:(typeof at==='string'&&!isNaN(Date.parse(at)))?at:new Date().toISOString(), nm:label||key};
 p.meter.firsts.push(f);
 return f;}

/* WHICH PROFILE IS OPEN, so a reload finds it again rather than falling back
   to PROFILES[0], the gap the record link's own build surfaced (round QZ): a
   load that landed and then vanished on the next visit. Every function that
   moves CURP to a real profile calls this, the one place that writes the
   device-side pointer, rather than each copying the same try/catch. Best
   effort, same as every other devSet convenience: a failed write costs the
   PROFILES[0] fallback, never data. */
function profMark(p){ try{ if(p&&p.id)devSet('open',p.id); }catch(e){} }

var IMPORT_ERR=null, IMPORT_COPY=false;
/* keepId is for a caller that means to REPLACE the held record with the same
   id and removes the older one itself straight after, which is the account
   sync (ui/auth.js profileSyncImport). Every other caller leaves it out. */
function pImport(txt,keepId){
 IMPORT_ERR=null; IMPORT_COPY=false;
 /* NOTHING IS LOADED WHILE A WORKED EXAMPLE IS OPEN. This pushed the new
    record and pointed CURP at it, and left S.who naming the example, so the
    person's own record then read as somebody else's to every control that
    asks S.who: their first commit on it was refused. The ruling of 16 October
    makes an example show only (engine/showonly.js), so the import is refused
    by the same one rule, before anything is parsed, and says how to get past
    it. Nothing is pushed and CURP does not move. */
 if(showRefuse('import')){
  IMPORT_ERR=['a worked example is open. Open your own profile first, then load it']; return null; }
 var o; try{ o=JSON.parse(txt); }catch(e){ IMPORT_ERR=['not valid JSON']; return null; }
 var v=validateProfile(o);
 if(!v.ok){ IMPORT_ERR=v.errs; return null; }
 var rc=o.receipts===undefined||o.receipts===null?[]:o.receipts;
 if(typeof rcptCheck==='function'){var rx=rcptCheck(rc,o.id); if(rx.length){ IMPORT_ERR=rx; return null; }}
 /* A BACKUP IS A RECORD OF WORK, NOT PROOF OF PAYMENT. J11: a pasted
    plan:{tier:'four',status:'active'} used to open every paid sight layer.
    A JSON file, URL fragment and sync snapshot are all user-editable; even
    a syntactically valid plan in them cannot carry billing authority.
    Start from the engine's canonical free plan. A legitimate signed-in
    subscription is applied separately by ui/auth.js from /v1/me, and
    offline imports remain free until the server can verify them.
    This is a client display boundary, not a substitute for server gates. */
 v.profile.plan=blankProfile('Imported').plan;
 /* A RECORD THAT REACHED THIS BOUNDARY IS NEVER A BLANK FIRST RUN. The
    onboarding tour exists for a person with nothing read yet; the quiz
    link, a pasted record and a restored file all carry a real story
    already, so the tour that asks "what brought you here" has nothing
    left to ask. Without this, ui.onboarded stays false on every one of
    these three routes, since none of them is obClose, the only other
    place that sets it, and the next sign in reopens the tour on a person
    who already answered it, outside this app, on the funnel. */
 v.profile.ui.onboarded=true;
 /* A RECORD WHOSE ID IS ALREADY HELD COMES IN AS A SEPARATE COPY. A saved
    file loaded back while the original is still on the device, or the same
    quiz link opened twice, carries an id this list already holds, and it was
    pushed as it came. Every verb keyed by id (profFind, profOpen, profDelete,
    the open pointer, the undo history) reaches only the first match, so the
    copy could never be opened, and deleting the copy deleted the original
    and the newer work on it, for good. So the copy gets a fresh id by the
    blankProfile recipe and keeps its name and everything else, nothing held
    is overwritten, and importCopied() says so for the host to tell the
    person. */
 if(!keepId&&PROFILES.some(function(q){ return q&&q.id===v.profile.id; })){
  var fid; do{ fid='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
  while(PROFILES.some(function(q){ return q&&q.id===fid; }));
  v.profile.id=fid; IMPORT_COPY=true; }
 var keepP=PROFILES.slice(), keepC=CURP;
 /* with no current profile there is nothing to restore to, so the rollback
    loads a blank rather than leaving the engine holding the rejected one. */
 var back=function(){ PROFILES=keepP; CURP=keepC; loadProfile(keepC||blankProfile('unnamed')); };
 try{ loadProfile(v.profile); }
 catch(e){ back(); IMPORT_ERR=['could not load: '+((e&&e.message)||'error')]; return null; }
 /* the releases first, because they are the half that can be put back whole */
 var took=rc.length?rcptTake(rc,v.profile.id):{ok:true};
 if(!took.ok){ back(); IMPORT_ERR=['could not save its releases: '+took.err]; return null; }
 PROFILES.push(v.profile); CURP=v.profile;
 if(!pPersist()){ back(); IMPORT_ERR=['could not save: '+(SAVE_ERR||'error')];
  if(took.put)try{ STORE.set(RCPT_KEY,took.was); }catch(e){}
  return null; }
 profMark(v.profile);
 return v.profile;}
function importError(){ return IMPORT_ERR; }
/* true when the last load that landed was given a fresh id because its own
   was already held, so the host can say it came in as a separate copy */
function importCopied(){ return IMPORT_COPY; }
/* A HOST THAT STOPPED A RECORD BEFORE IT REACHED THE BOUNDARY SAYS WHY HERE.
   The record link below is unpacked by the host, because the inflate is a
   browser stream and the engine never names its host. When that step fails
   there is no text for pImport to refuse, and a second channel for the reason
   would be a second set of failure words. So the reason goes where pImport's
   own go, and importError() stays the one place a refusal is read. It sets the
   reason and nothing else: nothing is pushed and CURP does not move. */
function importRefuse(why){ IMPORT_ERR=[String(why||'it was refused')]; return null; }

/* ============================================================
   THE RECORD IN A LINK, round QZ.

   The web reading reached the app as a file a person saved and then loaded,
   which is two steps and a folder to find between them. The address of the
   app can carry it instead, after the # mark. That part of an address is
   called the fragment, and a browser never sends it to any server: it stays
   on the device, in the page that reads it. So the record goes from the quiz
   page to the app page with nothing fetched and nothing sent, which is the
   product's standing posture.

   This is the wire format and nothing else, named once so the page that
   writes a link and the page that reads one cannot drift apart. The bytes are
   gzip, made and unmade by the host, because CompressionStream is a browser
   object. The text is base64url, the variant of base64 whose alphabet needs
   no escaping in an address. And it opens with a format version and a dot,
   because a link saved in somebody's notes today is a record written six
   months ago the day it is opened, and a later format has to be told apart
   from this one rather than misread as it.

   linkUnwrap refuses by name through importError(), the same channel and the
   same shape as pImport: null, and the reason beside it. It never decides
   whether the record is good. That is validateProfile's alone, and the text
   this produces goes through pImport like a paste does.
   ============================================================ */
var LINK_V='1';
/* a reading from the quiz is about a kilobyte here. This is a ceiling far
   above any record a link was built to carry, so a pasted wall of text is
   refused before anything is decoded or inflated. */
var LINK_MAX=65536;
var B64U='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function linkWrap(bytes){
 var out='', i, n=bytes.length, a, b, c;
 for(i=0;i+2<n;i+=3){
  a=bytes[i]; b=bytes[i+1]; c=bytes[i+2];
  out+=B64U[a>>2]+B64U[((a&3)<<4)|(b>>4)]+B64U[((b&15)<<2)|(c>>6)]+B64U[c&63];}
 if(n-i===1){ a=bytes[i]; out+=B64U[a>>2]+B64U[(a&3)<<4]; }
 else if(n-i===2){ a=bytes[i]; b=bytes[i+1];
  out+=B64U[a>>2]+B64U[((a&3)<<4)|(b>>4)]+B64U[(b&15)<<2]; }
 return LINK_V+'.'+out;}
function linkUnwrap(s){
 IMPORT_ERR=null;
 if(typeof s!=='string'||!s)return importRefuse('the link carries nothing after r=');
 if(s.length>LINK_MAX)return importRefuse('the link is longer than any record link this app makes');
 var dot=s.indexOf('.');
 if(dot<1)return importRefuse('the link is not in a form this app reads');
 var ver=s.slice(0,dot), t=s.slice(dot+1);
 if(ver!==LINK_V)return importRefuse('the link was made in format '+ver.slice(0,8)
  +', and this app reads format '+LINK_V);
 if(!t)return importRefuse('the link carries nothing after r=');
 if(!/^[A-Za-z0-9_-]+$/.test(t))return importRefuse('the link carries characters '
  +'a record link never has, so it is damaged');
 /* one character over a whole group of four is not a byte. It is a link
    that was cut, and saying so is more use than saying it would not decode. */
 if(t.length%4===1)return importRefuse('the link is cut short');
 var out=new Uint8Array(Math.floor(t.length*3/4)), o=0, acc=0, bits=0;
 for(var i=0;i<t.length;i++){
  acc=(acc<<6)|B64U.indexOf(t[i]); bits+=6;
  if(bits>=8){ bits-=8; out[o++]=(acc>>bits)&255; }}
 return out;}

