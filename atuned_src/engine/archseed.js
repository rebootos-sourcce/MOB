
/* ============================================================
   THE ARCHETYPE SELF REPORT. Ruled 11 November, his words, verbatim:
   "The 12 archetypes do feed the existing system. It helps identify
   where a person is leaning and the strength that they align to that.
   It's self-reporting of their archetypes, and then as they input their
   story over time, the reality of those numbers adjust." (DECISIONS.md,
   "The 12 archetypes, self-reported then adjusted by the story.")

   NOT A SECOND TABLE. affinity() (core.js:574) already turns a blueprint
   pick into a per-archetype strength; the only thing it ever read before
   this file existed was S.arcs, up to four hand-picked archetype indices,
   weighted by the order they were picked in (buildSoul(), core.js:566).
   A twelve-item self-report is the same shape at higher resolution: a
   strength per archetype instead of a short, ordered pick list. This file
   first turned the twelve into the ranked S.arcs list alone and left
   affinity() to run its domain overlap on the top four, which is not the
   same shape at higher resolution, it is the low resolution shape: the
   strengths were thrown away and a Sage self-reported at .1 came back at
   .61. It still writes the ranked list, the same list panels.js writes by
   hand (panels.js:831-838), so pi, si, the wheel and every caller that
   reads S.arcs see a pick of the usual width. And the twelve strengths go
   into working state through archSelfLoad below, and affinity() (core.js)
   returns them as its starting value while that pick is still the seed's.
   No second table and no second score: the one function every surface
   already reads returns the self report.

   WHAT MOVES AFTER THAT. archExpr()
   (archexpr.js) is the figure the ruling describes moving: "you may start
   off at 100%. And over time, watch it diminish... as you go through your
   recipes, watch it rise." It reads seatField(), which moves only as a
   story lands charge at an archetype's own body seat. Once this file has
   seeded S.arcs, archExpr() for every one of the twelve runs exactly as it
   would for a hand-picked profile, and the story adjusts it the same way
   it already adjusts a hand pick's. There is no separate re-weighting
   formula to invent here; the ruling's "the reality of those numbers
   adjust" is archExpr() reading seatField(), already shipped 16 October.
   That is this file's first author's reading, and it left affinity()
   itself still, calling the story term open. It was not open: the 11
   November ruling quoted above names the story as what moves "those
   numbers", and the TA9 board item waiting on it was stale. So affinity()
   (core.js) now multiplies each self-reported strength by archExpr() of the
   same archetype, the only per-archetype story signal the engine has. The
   16 October ruling keeps the blueprint's soul map still, and it still is:
   the term applies only while the self report answers.

   WRITES ONLY ONCE, THE SAME DISCIPLINE AS seedApply (engine/seed.js). A
   self-report answered honestly and then overwritten by a later screen's
   default would be the clamped-9999 failure CLAUDE.md names under "never
   lie about a failure": seeding twice from an untouched blueprint re-seeds
   (so retaking the quiz still works), but a seed never overwrites a
   blueprint the person has since picked by hand in panels.js. */

/* THE TWELVE STATEMENTS, 25 December. Only the web quiz asked them, so a person
   who started in the app had no primary two and the page could only send them
   back to the website. They are the quiz's own words (QARCH, funnel/quiz.html),
   in ARCH's order, answered nought to ten as the quiz answers them, so the same
   person gets the same two from either door. tests/quest.js holds the two
   lists together. */
var ARCH_ASK=[
 "When something threatens what I'm protecting, I move on it first and sort out the cost afterward.",
 "Before I act, I stop long enough to work out what's actually true.",
 "When a rule was never mine to begin with, I push back on it openly.",
 "I'll put my own plans down to help someone else carry theirs.",
 "When something's missing, I build it out of whatever's actually on hand.",
 "I'd rather change the conditions around a problem than fight the problem directly.",
 "When there's no order yet, I'm the one who sets it so people can move together.",
 "I keep going past the point where the path everyone else used ran out.",
 "I move toward the person and say what I actually feel, instead of circling it.",
 "In a heavy room, I'm usually the one who lets the pressure out.",
 "I stay with the group and work to keep it in one piece, even when it's easier to peel off.",
 "I take what someone tells me at face value, exactly as they said it."];

/* twelve self-reported strengths, 0 (not me at all) to 1 (this is
   exactly me), in ARCH's own order (canon.js:435) -- the same order the
   quiz presents them, so no second index table is needed to translate
   a questionnaire answer into this array. */
function archSelfValid(vals){
 return Array.isArray(vals)&&vals.length===ARCH.length
  &&vals.every(function(v){return typeof v==='number'&&isFinite(v)&&v>=0&&v<=1;});}

/* EMPTY MEANS THE BLUEPRINT'S ARCHETYPE PICK IS STILL UNTOUCHED: either
   still exactly the schema's own default ([0,1], schema.js:27), or still
   exactly what an earlier self-report seed itself wrote. The same
   "untouched since written" test seedEmpty (seed.js) uses for charge, read
   here on the ordered pick list instead -- so a second answer of the same
   quiz re-seeds instead of stacking, and a hand pick the person has since
   made in panels.js is never clobbered. */
function archSeedEmpty(p){
 if(!p||!p.soul)return false;
 var arcs=(p.soul.arcs||[]).slice();
 var isDefault=arcs.length===2&&arcs[0]===0&&arcs[1]===1;
 var seed=p.archSeed&&p.archSeed.order;
 var isSeed=!!seed&&seed.length===arcs.length&&seed.every(function(v,i){return v===arcs[i];});
 return isDefault||isSeed;}

/* Writes the self-report onto a profile's blueprint. Ranks the twelve
   strengths strongest first and keeps the top four, the same width
   panels.js already allows a hand pick to reach (S.arcs.splice at
   panels.js:833, capped nowhere below four by that screen's own shift-
   click rule) -- a self-report is not granted a wider pick than a person
   clicking tiles gets. Only the ORDER moves affinity()/pi/si; the raw
   twelve strengths are kept on archSeed so a results screen can still
   show "how strongly you leaned," which the ranked S.arcs alone cannot. */
function archSeedApply(p,vals){
 if(!p||!p.soul||!archSelfValid(vals))return null;
 /* show only on a worked example, engine/showonly.js */
 if(showRefuse('intake',p))return null;
 if(!archSeedEmpty(p))return null;
 var order=vals.map(function(v,i){return i;})
  .sort(function(a,b){return vals[b]-vals[a];})
  .slice(0,4);
 p.soul.arcs=order;
 /* the names saved beside the pick win over its indices when the record loads
    (soulByName, engine/schema.js), so a record that already carries them kept
    its old pick and the self report moved nothing. The names follow the pick. */
 if(Array.isArray(p.soul.arcNm))p.soul.arcNm=order.map(function(i){return (ARCH[i]&&ARCH[i].nm)||null;});
 p.archSeed={at:new Date().toISOString(), vals:vals.slice(), order:order.slice()};
 return p.archSeed;}

/* "not said" puts the pick back to the schema default, the same shape
   seedClear (seed.js) puts charge back to the blank -- and only while
   the pick is still exactly what the seed itself wrote, so a hand pick
   the person made since is the person's and stays. A worked example is
   show only and is not written. */
function archSeedClear(p){
 if(!p||(typeof showOnly==='function'&&showOnly(p)))return p;
 if(p.archSeed&&p.soul&&archSeedEmpty(p)){p.soul.arcs=[0,1];
  if(Array.isArray(p.soul.arcNm))p.soul.arcNm=[0,1].map(function(i){return (ARCH[i]&&ARCH[i].nm)||null;});}
 if(p)p.archSeed=null;
 return p;}

/* HOW MUCH OF THE PRIMARY/SECONDARY PICK IS STILL THE SELF REPORT.
   Mirrors seedShare's own measured-not-countdown shape, but the thing
   being measured here is a short ordered list, not nine continuous
   charges, so there is no partial distance to travel: a hand pick in
   panels.js replaces the whole ordered list in one click (panels.js:
   834-835), never nudges one slot of it. 1 means the blueprint arcs are
   still exactly the seed's own order; 0 means the person has since
   picked by hand and the seed is now only a record of where they
   started. Written as a function and not a bare flag so a caller never
   has to know that the shape is all-or-nothing rather than a ramp. */
function archSeedShare(p){
 if(!p||!p.archSeed||!p.soul)return 0;
 var now=(p.soul.arcs||[]).slice(), seed=p.archSeed.order||[];
 if(now.length!==seed.length)return 0;
 for(var i=0;i<seed.length;i++)if(now[i]!==seed[i])return 0;
 return 1;}

/* THE SELF REPORT INTO WORKING STATE, for affinity() (core.js). rec is the
   record the soul in S now belongs to: loadProfile passes the record's own
   id, and traceWithSoul (trace.js) passes S.rec, because it borrows S for p's
   soul without moving rec and p's self report is the one that goes with that
   soul for the length of the borrow. A copy, so a later edit to the record
   cannot reach into S without a load, the same as S.arcs. */
function archSelfLoad(p,rec){
 var a=p&&p.archSeed;
 if(!a||!archSelfValid(a.vals)||!Array.isArray(a.order))return null;
 return {rec:rec==null?null:rec, vals:a.vals.slice(), order:a.order.slice(), no:archRefused(p)};}

/* THE PERSON'S OWN YES OR NO, 25 December. The answers single out up to two
   archetypes and nothing ever asked whether they fit (24 December, the
   Achievements card: offer the two back for a yes). said is that answer, kept
   beside the answers it is about, so a new quiz is a new archSeed and is asked
   again. A no takes nothing off the twelve strengths and moves no figure: it
   only stops a surface from calling the two this person's. */
function archRefused(p){var a=p&&p.archSeed; return !!(a&&a.said&&a.said.yes===false);}
function archSay(p,yes,now){
 if(!p||!p.archSeed||typeof yes!=='boolean')return null;
 if(typeof showRefuse==='function'&&showRefuse('intake',p))return null;
 p.archSeed.said={yes:yes, at:new Date(now||Date.now()).toISOString()};
 return p.archSeed.said;}

/* THE BOUNDARY'S CHECK, for validateProfile (schema.js). The seed rode the
   quiz's #r= link and validateProfile, which builds its result from the
   blank and copies only the fields it names, did not name it: measured, a
   record carrying archSeed came out of the boundary ok true with archSeed
   undefined, so every quiz arrival lost its twelve strengths at pImport and
   kept only the ranked list. That is the SG-09 failure the axes check in
   schema.js records, one level up. So it is named, and a malformed one is
   refused by name and never repaired: an order that is not up to four
   distinct archetypes, or strengths that archSelfValid refuses. Returns the
   list of what is wrong, empty when it is sound. */
function archSeedValid(a){
 var errs=[];
 if(!a||typeof a!=='object'||Array.isArray(a))return ['archSeed is not an object'];
 if(!archSelfValid(a.vals))errs.push('archSeed.vals is not '+ARCH.length+' strengths from 0 to 1');
 var o=a.order;
 if(!Array.isArray(o)||o.length<1||o.length>4
  ||!o.every(function(v,i){return Number.isInteger(v)&&v>=0&&v<ARCH.length&&o.indexOf(v)===i;}))
  errs.push('archSeed.order is not one to four distinct archetypes');
 if(a.at!==undefined&&typeof a.at!=='string')errs.push('archSeed.at is not a date');
 if(a.said!==undefined&&a.said!==null&&(typeof a.said!=='object'||typeof a.said.yes!=='boolean'||isNaN(Date.parse(a.said.at))))
  errs.push('archSeed.said is not a yes or a no with its date');
 return errs;}

/* WHAT THE TWELVE ANSWERS SINGLE OUT, 24 December. The order is a sort, and a
   sort puts equal answers in ARCH's order, so twelve blanks came out as
   Warrior, then Sage, and CQ said "Your first archetype is Warrior" as if the
   person had told it. A place is held only by a strength above every one after
   it, and the list stops at the first tie: a tie at the top names nobody, a
   tie under a clear first leaves the first standing alone. Up to four, the
   width the seed writes. */
function archLead(vals){
 var o=vals.map(function(v,i){return i;}).sort(function(a,b){return vals[b]-vals[a];}), n=0;
 while(n<4&&vals[o[n]]>0&&vals[o[n]]-vals[o[n+1]]>1e-9)n++;
 return o.slice(0,n);}
/* is the pick in S still the one the self report wrote (affinity, core.js) */
function archSelfOn(){
 var A=S.archSelf;
 return !!A&&A.rec===S.rec&&A.order.length===S.arcs.length&&A.order.every(function(v,i){return v===S.arcs[i];});}
/* THE ARCHETYPES A SURFACE MAY CALL THIS PERSON'S. A hand pick is all of what
   was picked. A self report is what it singles out and no more, read off the
   answers and not off the order, so a record saved before this goes quiet too. */
function archMine(){return archSelfOn()?(S.archSelf.no?[]:archLead(S.archSelf.vals)):(S.arcs||[]).slice();}
/* A HAND PICK STARTS FROM WHAT IS SHOWN. The order still holds the tied ones a
   sort put in it, and a press beside them would have carried them in. */
function archPickFrom(){if(archSelfOn())S.arcs=archMine();}
/* answered, and nothing singled out: the one case with a sentence of its own */
function archTied(){return archSelfOn()&&!S.archSelf.no&&!archMine().length&&S.archSelf.vals.some(function(v){return v>0;});}
var ARCH_TIED='Your answers do not single out one archetype.';
/* A DEFAULT IS NOT A CHOICE, ON THE PAGE TOO, 25 December. Every record is
   born under Architect with Warrior and Sage (blankProfile), and a person who
   made an account straight from the quiz read "What is running now is
   Architect, through Warrior" about a choice nobody had made and no answer
   had given. CQ was told this on 24 December (sumStackRead, ui/sumtalk.js);
   the Summary, its rail and the Avatar page still printed it. Each half is
   asked alone: dom is a domain that moved off the blank's, arc is archetypes
   rated, self reported or moved off the blank's two. A worked example's
   stack was written for it. */
function stackSet(){
 var ex=typeof showOnly==='function'&&showOnly();
 return {dom:ex||String(S.doms||[])!=='0',
  arc:ex||archSelfOn()||!!(typeof CURP!=='undefined'&&CURP&&CURP.archSeed)||String(S.arcs||[])!=='0,1'};}

if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{ARCH_ASK:ARCH_ASK, archLead:archLead, archMine:archMine, archPickFrom:archPickFrom, archTied:archTied, ARCH_TIED:ARCH_TIED, archSelfValid:archSelfValid, archSeedEmpty:archSeedEmpty,
  archSeedApply:archSeedApply, archSeedClear:archSeedClear, archSeedShare:archSeedShare,
  archSay:archSay, archRefused:archRefused, archSelfLoad:archSelfLoad, stackSet:stackSet, archSeedValid:archSeedValid});}
