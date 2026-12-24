
/* ============================================================
   ENERGETICS. Pure functions of date, time and place, and as of
   this pass they are functions of the actual sky rather than of
   the calendar.

   What changed and why it had to. geneKey was the day of the
   month times three, which could only ever produce 31 of the 64
   gates and left 33 unreachable by anyone alive. hdOf was the
   birth hour plus the life path modulo five. moonSign never read
   the birth time. risingSign never read the birthplace, so the
   same clock reading in Quito and Reykjavik returned the same
   ascendant, and they are not the same.

   All four now run off astro.js. One of them, the Human Design
   type, is not computed at all any more, because computing it
   honestly needs the whole bodygraph and emitting a plausible
   guess was the worse of the two failures.
   ============================================================ */
/* ZSIGN is ordered from Aquarius, the astro module counts from Aries.
   ZI maps a longitude index onto this table rather than reordering a
   table other code indexes by position. */
const ZI=[2,3,4,5,6,7,8,9,10,11,0,1];

/* A reading at every instant the record allows, or null when they do not
   all agree. Without a span there is one instant and it is read as before.
   Two ends are the whole check and not a sample: the sun and the moon only
   ever move forward, the design sun follows the birth sun, and the ascendant
   climbs outside the polar circles. Something moving forward that ends in
   the bin it started in either never left it or went nearly all the way
   round, and the widest span, an untimed day at an unknown offset, is fifty
   hours, which carries the moon about thirty degrees and not three hundred.
   The ascendant turns a full circle a day, so risingSign keeps its span
   short itself. f must return something === comparable, a sign index or a
   gate and line, never a fresh object. */
function atSpan(b,f){
 if(!b.span)return f(b.jd);
 var a=f(b.span[0]);
 return a===f(b.span[1])?a:null;}

/* The sun by longitude, so a birth on a cusp lands on the right side of
   it. The old calendar cutoffs drift about a day across the leap cycle,
   which is exactly where a cusp birth sits. And for the same reason a
   timed birth with no time zone and no located place has no sun sign on a
   cusp day: the day is known, the side of the cusp is not. That is null,
   and measured over four years of unlocated births at four clock times it
   was 217 of 5840, one in 27. An untimed birth is the same on the 3 days in
   100 the sun changes sign inside its day, so a bare date reads null there. */
function sunSign(d,bt){
 var b=birthJD(bt||{d:d});
 if(b){var i=atSpan(b,function(jd){return signOf(sunLon(jd));});
  if(i===null)return null;
  var z=ZSIGN[ZI[i]]; return {nm:z[2], el:z[3], mode:z[4]};}
 /* a date that is not a day has no sun. This fell through the calendar
    loop to Capricorn and printed it as settled. */
 var ymd=bornYMD(d); if(!ymd)return null;
 var m=ymd[1], day=ymd[2];
 for(var j=0;j<ZSIGN.length;j++){
  var a=ZSIGN[j], c=ZSIGN[(j+1)%12];
  if((m===a[0]&&day>=a[1])||(m===c[0]&&day<c[1]))
   return {nm:a[2], el:a[3], mode:a[4]};}
 return null;}

/* The moon moves about thirteen degrees a day, so the birth time is not
   a refinement here, it is most of the answer. Without one the record is
   its whole day, and the moon is null on the 44 days in 100 it changes
   sign inside it, where it used to be read at noon and printed as settled.
   A time with no located place is a day wide window, and the moon crosses
   half a sign in it, so it is null when the window straddles a cusp rather
   than whichever side Greenwich happened to put it on. On the same 5840
   births as the sun above that was 2777, close to half. */
function moonSign(bt){
 /* no readable birth is no moon. This returned ZSIGN[0], an Aquarius moon
    for a record that had no date in it. */
 var b=birthJD(bt); if(!b)return null;
 var i=atSpan(b,function(jd){return signOf(moonLon(jd));});
 return i===null?null:ZSIGN[ZI[i]];}

/* The ascendant needs a place. Without one this returns null and the
   product says so, because a rising sign invented from a sunrise that
   was never checked is the kind of claim this instrument does not make. */
/* The place is the table's exact city or, for a named zone, the zone's
   representative point, which zonePoint marks approx. A timed record only
   carries a span here when the clocks changed at that hour, and it was
   read at the first offset and printed: an hour is half a sign of
   ascendant. It goes through atSpan like every other reading now. Two hours
   is the ceiling because that keeps the check complete: measured at 66.5
   degrees, the steepest a zone point reaches, two hours move the ascendant
   at most 193 degrees, and it has to be under 330 for two ends to decide.
   The widest real case past that is Samoa skipping 30 December 2011, a
   whole day that never happened, and a day turns the ascendant right round. */
function risingSign(bt){
 var b=birthJD(bt);
 if(!b||!b.place||!b.timed)return null;
 if(b.span&&(b.span[1]-b.span[0])*24>2)return null;
 var P=b.place, i=atSpan(b,function(jd){return signOf(ascendant(jd,P.lat,P.lon));});
 return i===null?null:ZSIGN[ZI[i]];}
function lifePath(d){
 /* a date that is not a day has no path. '14/07/1988' summed a slash and
    printed Path NaN. */
 if(!bornYMD(d))return null;
 var v=d.replace(/-/g,'').split('').reduce(function(a,c){return a+ +c;},0);
 while(v>9&&v!==11&&v!==22&&v!==33)
  v=String(v).split('').reduce(function(a,c){return a+ +c;},0);
 return v;}
/* A WHOLE AGE FROM A BIRTH DATE, counted on the calendar: the years since,
   less one if the birthday has not come round yet in that year. now is a
   'YYYY-MM-DD' or a Date, and today when it is left out. Null for a date
   that is not a day, or a birth after now. */
function bornAge(d,now){
 var b=bornYMD(d); if(!b)return null;
 var n;
 if(typeof now==='string'){n=bornYMD(now); if(!n)return null;}
 else{var t=now instanceof Date?now:new Date(); n=[t.getFullYear(),t.getMonth()+1,t.getDate()];}
 var a=n[0]-b[0]-((n[1]<b[1]||(n[1]===b[1]&&n[2]<b[2]))?1:0);
 return a>=0?a:null;}
/* THE AGE A WORKED EXAMPLE SHOWS IS READ OFF ITS BIRTH, 18 November. Each
   row typed an age beside a birth date in the table below it, and the
   calendar walked past two of them: Wren was typed 66 and born 1959-04-17,
   so 67 on the day it was checked, and Abraham 74 against 1951-06-29, so 75.
   Tomas, typed 58 and born 1967-11-22, was four days from joining them. A
   typed number the calendar grows past is the defect CLAUDE.md records nine
   times over. The typed age is kept only for a row with no birth. */
function exampleAge(p,now){
 if(!p)return null;
 var bt=(typeof BIRTH!=='undefined')?BIRTH[p.nm]:null;
 var a=bt?bornAge(bt.d,now):null;
 return a!==null?a:(typeof p.age==='number'?p.age:null);}
/* A WORKED EXAMPLE'S BIRTH AND NAME, IN THE RECORD'S OWN SHAPE, 18 November.
   BIRTH and FULLNAME are keyed by the example's name and the record was built
   blank beside them, so the rail read Sofia's sky off the table while the
   Avatar's own birth fields, which read the record, sat empty under the same
   name: two truths about one person. loadP writes this onto the scratch
   record when it first builds it, so every reader sees the one birth. The
   table marks an untimed birth by an empty t and the record by timeUnknown,
   and this is the one place the two shapes meet. Null for a name with no
   birth, which is the person's own You. */
function exampleWho(nm){
 var bt=(typeof BIRTH!=='undefined')?BIRTH[nm]:null; if(!bt)return null;
 var fn=((typeof FULLNAME!=='undefined'&&FULLNAME[nm])||'').split(' ').filter(Boolean);
 return {first:fn.length?fn[0]:'', middle:fn.length>2?fn.slice(1,-1).join(' '):'', last:fn.length>1?fn[fn.length-1]:'',
  born:{date:bt.d, time:bt.t||'', place:bt.p||'', zone:bt.z||'', timeUnknown:!bt.t}};}
/* ONE DOOR FOR A WORKED EXAMPLE'S SCRATCH RECORD, 18 November. Two places
   build it, whichever runs first: loadP (ui/personas.js) when the example is
   picked, and pracRead (ui/practitioner.js) when the Clients page draws its
   ten. loadP seeded the birth, the name, the intake answers and the purpose;
   pracRead seeded the intake answers alone. Each only builds a record when
   none exists, so on a page where Clients was opened first loadP found
   pracRead's record and skipped its own seeding, and every client's Avatar
   read an empty birth while the rail, which reads BIRTH by name, printed the
   chart. QA found it on Sofia: #wdate '' beside 1985-03-14. Both doors call
   this now, so the record is the same whichever is opened first.
   The purpose is the same rule as S.addr in loadP: an example's own data
   lives on its own PEOPLE row or defaults to the blank's, which once meant
   every example showed the signed-in account's own purpose under a
   stranger's name. Copied only when the record is first built, so an edit
   made while looking at an example is never clobbered by a second visit.
   The person's own You (p.you) gets no birth or name: it has none. */
function exampleRecord(p){
 var pr=blankProfile(p.nm);
 if(p.intakeAnswers)pr.intake.answers=Object.assign({},p.intakeAnswers);
 if(p.purpose)pr.purpose=JSON.parse(JSON.stringify(p.purpose));
 var ew=p.you?null:exampleWho(p.nm);
 if(ew){pr.who.first=ew.first; pr.who.middle=ew.middle; pr.who.last=ew.last;
  pr.who.born=ew.born;}
 return pr;}
function masterNumber(bt){var lp=lifePath(bt.d);return (lp===11||lp===22||lp===33)?lp:null;}
function chineseElement(y){ return CELEM[y%10]; }
/* The Chinese year turns at Li Chun, when the sun reaches 315 degrees,
   which falls on the 3rd to the 5th of February. Using the Gregorian
   first of January hands the wrong animal to everyone born in the first
   five weeks of a year, which is about a tenth of all births. */
function chineseYear(bt){
 /* no day, no year: this returned NaN and the panel printed undefined */
 if(!bornYMD(bt.d))return null;
 var y=+bt.d.split('-')[0], b=birthJD(bt);
 if(!b)return y;
 var lc=julianDay(y,2,4,0), guard=0;
 while(guard++<8){                     /* solve for the sun at 315 */
  var diff=((sunLon(lc)-315+540)%360)-180;
  if(Math.abs(diff)<1e-4)break;
  lc-=diff/0.9856474;}
 /* THE YEAR GOES THROUGH atSpan LIKE EVERY OTHER READING, 18 November. It
    compared the noon guess with Li Chun and ignored the window, so an untimed
    birth on the Li Chun day was handed an animal the hour decides:
    2023-02-04 in London with no time read Rabbit, where 01:00 that day is
    Tiger and 04:00 is Rabbit. Null when the two ends of the window fall
    either side of Li Chun, which the panel prints as needing a birth time. */
 return atSpan(b,function(jd){return jd<lc ? y-1 : y;});}
/* Human Design. The personality gate is the sun at birth and the design
   gate is the sun 88 degrees of arc earlier, and both of those are real
   and computed here.

   The TYPE is not. A type falls out of which centres are defined, which
   needs all thirteen bodies at both moments, and this module has the sun
   and the moon. So type reads unresolved and the product says the word
   rather than printing one of five that happens to sound right. The old
   code returned a type for everybody and four of its thirty combinations
   cannot occur in the real system. */
/* A gate and line as one number, so atSpan can compare the two ends of a
   window with ===. Gate numbers are unique on the wheel, so this is too. */
function _gl(lon){var g=gateOf(lon); return g.gate*10+g.line;}
function hdOf(b){
 var j=birthJD(b);
 if(!j)return {type:null, authority:null, unresolved:'no birth date'};
 var typeWhy='type and authority need the full bodygraph, which is not built';
 /* A line is under one degree of sun and an unlocated day moves the sun
    just over one, so the two ends of the window never share a line and an
    unlocated birth gets no gate here at all. That is measured, not
    assumed, and it is why these come back null rather than a gate with a
    line quietly dropped. An untimed birth is the same case for the same
    reason: its day moves the sun at least 0.95 degrees, so the line is
    never settled, and a gate with the line printed was a line nobody read.
    Located and timed, span is null and this is the old reading exactly. */
 if(atSpan(j,function(jd){return _gl(sunLon(jd));})===null
  ||atSpan(j,function(jd){return _gl(sunLon(designJD(jd)));})===null)
  return {type:null, authority:null, unresolved:typeWhy,
   personality:null, design:null, profile:null};
 var pers=gateOf(sunLon(j.jd)), des=gateOf(sunLon(designJD(j.jd)));
 return {type:null, authority:null, unresolved:typeWhy,
  personality:pers, design:des,
  profile:pers.line+'/'+des.line};}

/* A gene key is the gate the sun occupied, on the I Ching wheel, which
   is a real position and not the day of the month. Line is the sixth of
   the gate it fell in. It is the personality sun, so an unlocated birth
   loses it for the reason given inside hdOf. */
function geneKey(b){
 var j=birthJD(b);
 if(!j)return {gate:null, line:null, unresolved:'no birth date'};
 if(atSpan(j,function(jd){return _gl(sunLon(jd));})===null)
  return {gate:null, line:null,
   unresolved:j.timed?'needs a time zone the instrument can read':'needs a birth time'};
 var g=gateOf(sunLon(j.jd));
 return {gate:g.gate, line:g.line, lon:g.lon};}
function spiritual(name){
 var bt=BIRTH[name]; if(!bt) return null;
 return spiritualOf(bt);}
/* A PROFILE'S OWN BIRTH, IN THE SHAPE spiritualOf READS. Intake saves
   {date,time,place,zone,timeUnknown} to who.born and spiritualOf reads
   {d,t,p,z}, and the translation between them was written out by hand three
   times in the UI (renderSpirit, renderRootSum, sumBirth) and not at all at
   the one call that needed it, converge, so the convergence never ran for a
   real person. One translation, here, so a fourth reader cannot get a fifth
   shape. A time the person said they do not know is no time, whatever the
   field still holds. Null for no date, because no date is no birth. */
function bornAsBirth(p){
 var bn=p&&p.who&&p.who.born;
 if(!bn||!bn.date)return null;
 return {d:bn.date, t:(bn.timeUnknown?'':(bn.time||'')), p:bn.place||'', z:bn.zone||''};}
/* split out so a live person's own intake can be read the same way a
   reference case is, rather than only through the BIRTH table. */
function spiritualOf(bt){
 if(!bt||!bt.d)return null;
 /* A DATE THAT IS NOT A DAY IS NO BIRTH. The boundary refuses one on the
    way in, and this holds for a record stored before it did: the panel
    shows what it shows for no date, and never a sky, a year and a path read
    off three different guesses at what the digits meant. */
 if(!bornYMD(bt.d))return null;
 /* the sun and the moon are null for an unlocated birth whose window
    crosses a cusp, and every field hung off them is null with them, so a
    root or a mode is never derived from a sign that was not read. */
 var sun=sunSign(bt.d,bt)||{nm:null,el:null,mode:null}, mn=moonSign(bt)||[];
 var rs=risingSign(bt), cy=chineseYear(bt), b=birthJD(bt);
 return {sun:sun.nm, sunEl:sun.el, sunMode:sun.mode, moon:mn[2]||null, moonEl:mn[3]||null,
  /* null rather than a guess. the reading prints what is missing. */
  rising:rs?rs[2]:null, risingEl:rs?rs[3]:null,
  /* where the horizon came from: 'place' is a city the table names, 'zone'
     is the time zone's representative point and is nearer than nothing but
     not the birthplace. Carried so a surface can tell the two apart. */
  risingFrom:rs?(b.place.approx?'zone':'place'):null,
  /* this was !rs and a time string, which said a birthplace was missing for
     a zone that had given a horizon and was refused on a clock change */
  needsPlace:!rs&&!!(b&&b.timed&&!b.place), needsTime:!(b&&b.timed),
  /* a span on a timed record means its offset was not known, and what
     settles it is a time zone, so that is what the reading asks for. An
     untimed record's span is its day, and a zone does not settle that. */
  needsZone:!!(b&&b.timed&&b.span&&!b.zone),
  /* null when the window straddles Li Chun (chineseYear above): null%12 is
     0, which would have printed Monkey for a year nobody read */
  chinese:cy===null?null:CHINESE[((cy%12)+12)%12], celem:cy===null?null:chineseElement(((cy%10)+10)%10), cyear:cy,
  lp:lifePath(bt.d), master:masterNumber(bt), hd:hdOf(bt), gk:geneKey(bt), birth:bt,
  root:sun.el?ELEM2ROOT[sun.el]:null, mode:sun.mode?MODE2NOTE[sun.mode]:null,
  lpMean:LPMEAN[lifePath(bt.d)]||''};}
/* THE BIRTH CHART SUGGESTS, AND THE PERSON CONFIRMS. TASKS.md SM1, picked 21
   November from the three options the audit named: the middle one. A mirror
   that moves nothing was what was built, and feeding the chart straight into
   the numbers would mean unlocking a table that already failed its own check.
   So this suggests a first archetype and a domain, and writes nothing. Only the
   person's own press writes one, through the same path as pressing that
   archetype or domain in the rail (ui/personas.js, bsWire).

   Each suggestion reads a table this file already compares against:
     archetype  LP2ARCH, the life path's archetype, the same row converge()
                checks against the first archetype
     domain     the domain that archetype points at (ARCHDOM, archDomainOf,
                engine/archdom.js), and only when that domain sits under the
                root the birth element reads (ELEM2ROOT). When the two
                disagree, nothing is suggested and the reason says so, which
                is converge()'s own rule: where the systems disagree the
                instrument says so and does not pick a winner.
   held says the suggestion is already the person's own pick, so a surface
   shows it as theirs and offers nothing. sp is spiritualOf's reading, soul
   is {doms, arcs}. Pure: nothing here reads or writes S. */
function birthSuggest(sp,soul){
 if(!sp||!sp.lp)return null;
 var doms=(soul&&Array.isArray(soul.doms))?soul.doms:[], arcs=(soul&&Array.isArray(soul.arcs))?soul.arcs:[];
 var out={arch:null, dom:null, open:[]};
 var an=LP2ARCH[sp.lp]||null, ai=-1;
 ARCH.forEach(function(a,i){if(a.nm===an)ai=i;});
 if(ai<0){out.open.push('life path '+sp.lp+' has no archetype on the table'); return out;}
 out.arch={i:ai, nm:an, from:'life path '+sp.lp+' reads '+an, held:arcs[0]===ai};
 if(!sp.root){out.open.push('the domain, which needs the birth element, and that needs '
  +(sp.needsTime?'a birth time':sp.needsZone?'a birth time zone':'a time the clocks did not change at')); return out;}
 var d=typeof archDomainOf==='function'?archDomainOf(an):null;
 if(!d||!d.nm){out.open.push('the domain, because the archetype to domain table does not resolve '+an); return out;}
 if(d.root!==sp.root){
  out.open.push('the domain: '+an+' points at '+d.nm+', under '+d.root+', and the birth element '+sp.sunEl+' reads '+sp.root+', so the two disagree and neither is picked');
  return out;}
 var di=-1; DOMAINS.forEach(function(x,i){if(x.nm===d.nm)di=i;});
 if(di<0){out.open.push('the domain '+d.nm+' is not one of the '+DOMAINS.length); return out;}
 out.dom={i:di, nm:d.nm, root:d.root, from:'the birth element '+sp.sunEl+' reads '+sp.root+', and '+an+' points at '+d.nm+', which sits under it', held:doms[0]===di};
 return out;}
/* CONVERGENCE. where independent systems agree, that is the signal.
   where they disagree the instrument says so rather than picking a winner.
   sp is a reading the caller already holds. Every Summary caller held the
   person's own reading off their Intake and then asked this for a name, which
   only the BIRTH table of reference cases answers, so for anybody real it
   returned null and the comparison never printed however much birth they
   typed. A reading passed in is used as it is; without one, the name lookup
   is the default it always was, and a name nobody owns is still null. */
function converge(name,r,sp){
 var e=sp||spiritual(name); if(!e) return null;
 var agree=[],differ=[],open=[];
 /* AN UNREAD SUN IS A GAP, NOT A DIFFERENCE. Only a reference case reached
    this while it took a name, and every one of them has a time and a place.
    A person's own birth can be a date alone on a day the sun changed sign,
    and then sunSign is null and the element and the mode with it. Compared
    as they stood, null never equals a root, so the reading said "birth
    element points null" and counted it against them. What settles the day
    is what the reading asks for, chosen the way renderSpirit chooses it. */
 var sunWhy=e.needsTime?'a birth time':e.needsZone?'a birth time zone':'a time the clocks did not change at';
 var rootNow=(DOMAINS[S.doms[0]]||{}).r||'';
 if(!e.root) open.push('the birth element, which needs '+sunWhy);
 else if(e.root===rootNow) agree.push('birth element '+e.sunEl+' and your root domain both read '+e.root);
 else differ.push('birth element points '+e.root+', your domain runs '+rootNow);
 var archNow=(ARCH[r.pi]||{}).nm||'';
 if(LP2ARCH[e.lp]===archNow) agree.push('life path '+e.lp+' and your first archetype both read '+archNow);
 else if(archNow) differ.push('life path '+e.lp+' reads '+(LP2ARCH[e.lp]||'unmapped')+', you run '+archNow);
 else open.push('your first archetype, because your answers do not single one out');
 var initiating=(e.sunMode==='cardinal');
 /* benign is null while CQ is still filling. A missing direction is a gap,
    for the reason given below for the design type, and scoring it as the
    field contracting made an unanswered intake read as disagreement. */
 var fieldOpen=(r.benign===null||r.benign===undefined);
 if(!e.sunMode) open.push('the birth mode, which needs '+sunWhy);
 else if(!fieldOpen){
  if(initiating===!!r.benign) agree.push('birth mode '+e.sunMode+' matches your energy, which is '
    +(r.benign?'expanding':'contracting'));
  else differ.push('birth mode '+e.sunMode+' against your energy, which is '+(r.benign?'expanding':'contracting'));}
 /* The fourth comparison used to read a Human Design type that was the
    birth hour modulo five. Now that the type is honestly unresolved
    there is nothing to compare, so it goes in a third bucket. A gap is
    not a disagreement, and scoring it as one made an absent input look
    like evidence against the person. */
 if(e.hd.unresolved)open.push('Human Design type, which needs the full bodygraph');
 if(!e.rising)open.push('the ascendant, which needs '+(e.needsTime?'a birth time':'a birthplace'));
 /* the design gate is real and independent of the field, so it can be
    compared: a design line of 1 or 4 is an inward profile. */
 if(fieldOpen)open.push('the direction of your energy, which needs all '+SI.length+' laws answered');
 else if(e.hd.design){
  var inward=(e.hd.design.line===1||e.hd.design.line===4);
  if(inward===!r.benign)agree.push('design line '+e.hd.design.line+' and your energy, which is '
    +(r.benign?'expanding':'contracting')+', point the same way');
  else differ.push('design line '+e.hd.design.line+' against your energy, which is '
    +(r.benign?'expanding':'contracting'));}
 /* an untimed day can straddle a line of the design gate, and then there is
    no line. It dropped out of the count without a word, which is the same
    absent input going unsaid, so it is named with what would settle it. */
 else open.push('the design line, which needs '+sunWhy);
 var n=agree.length+differ.length;
 return {e:e, agree:agree, differ:differ, open:open,
  /* reported as a fraction, because three of four and seventy five
     percent are the same number and only one of them says how few
     comparisons it rests on. */
  of:n, score:n?Math.round(agree.length/n*100):null};}

