/* ============================================================
   THE MORNING, THE HALF WITH NO SCREEN, 25 December.

   WHAT IT IS. A release a person can do before getting up: a few whole
   places off their own record, sized to 3, 5, 10 or 20 minutes, each one let
   go on both sides and then ending on its new truth. The plan is docs/design/
   ritual/MORNING-AUDIO-AND-ACHIEVEMENTS-20261225.md.

   IT IS NOT A SECOND RELEASE. The run is the ordinary one (ui/release.js):
   its lines, its walker, its meter, its save. This file answers only the
   three things that run did not know: which places today, how many times each
   line fits in the minutes chosen, and whether a morning was finished.

   A PLACE IS WHOLE OR IT IS NOT IN THE RUN. Four keys, both releases and both
   truths, new or already open and never some of each, so stopping between two
   places is always a clean stop and nothing is opened by halves.

   NEW ONES ARE RATIONED AND REPEATS ARE FREE. A month's patterns spent in the
   first week would leave three weeks of nothing new, so what is left is
   divided by the days until more arrive and only whole places inside that
   share are opened. When there is nothing open to repeat yet, which is
   everybody's first morning, the share gives way to what the run has room
   for, because the choice is that or no run at all.

   A FINISHED MORNING IS A DATED FIRST, one a day (MORN_KEY and the day), on
   the list the record already keeps (meter.firsts). So the count only ever
   rises, a missed day is nothing anywhere, and a record holding one still
   opens on a tab from before this file. It pays no point.

   Pure and host free; the caller passes the moment and says how long a line
   takes.
   ============================================================ */
var MORN_KEY='morning:';
var MORN_MIN=[3,5,10,20], MORN_MIN_DEF=5;
/* the fewest times a line is said at a place before a longer morning takes
   another place, and the most: a card holds fifty lines a side */
var MORN_LEAST=5, MORN_MOST=LINES_PER_CH;
/* a period that names no end, the gift's or a plan with no date, is a month */
var MORN_DAYS=30;
var MORN_CHANS=['Llimit','Rlimit','Ltruth','Rtruth'];
function mornMin(v){return MORN_MIN.indexOf(v)>=0?v:MORN_MIN_DEF;}
/* the whole places a day may open and still have some on the last day */
function mornShare(p,now){
 var b=meterBudget(p,now), t=b.allow&&b.allow.renews?Date.parse(b.allow.renews):NaN;
 var days=isNaN(t)?MORN_DAYS:Math.max(1,Math.ceil((t-(now||Date.now()))/86400000));
 return Math.floor(b.left/days/MORN_CHANS.length);}
/* one address as the run would say it: its four keys already open, or four
   new ones, or null when neither is whole */
function mornPlace(p,i,w){
 var old=meterRerunPlan(p,[i],MORN_CHANS,MORN_CHANS.length);
 if(old.length===MORN_CHANS.length)return {i:i, w:w, isNew:false, keys:old};
 var fresh=meterPlanWhole(p,[i],MORN_CHANS,MORN_CHANS.length);
 return fresh.length===MORN_CHANS.length?{i:i, w:w, isNew:true, keys:fresh}:null;}
/* TODAY'S PLACES. o: held [{i,w}] every address with weight, ritual [i] the
   ones today's ritual carries, done {i:1} released today, now. n is how many
   at most. Ritual places first, which the person
   asked for, then new ones inside the share, then repeats,
   those with a line marked heavy ahead, then new ones past the share while the
   run is still short. Said heaviest first, so a person who stops early has
   done the one that mattered. */
function mornPlaces(p,o,n){
 var now=o.now||Date.now(), left=Math.floor(meterBudget(p,now).left/MORN_CHANS.length), share=Math.min(left,mornShare(p,now));
 var rit={}, hvy={}, by=function(a,b){return b.w-a.w||a.i-b.i;};
 (o.ritual||[]).forEach(function(i){rit[i]=1;});
 ((p&&p.meter&&p.meter.heavy)||[]).forEach(function(k){hvy[String(k).split(':')[0]]=1;});
 var all=(o.held||[]).filter(function(x){return !(o.done&&o.done[x.i]);}).map(function(x){return mornPlace(p,x.i,x.w);}).filter(Boolean).sort(by);
 n=Math.min(n,Math.floor(RUN_MAX/MORN_CHANS.length));
 var out=[], opened=0, take=function(list,cap){
  list.forEach(function(x){
   if(out.length>=n||out.indexOf(x)>=0||(x.isNew&&opened>=cap))return;
   if(x.isNew)opened++; out.push(x);});};
 take(all.filter(function(x){return rit[x.i];}),left);
 take(all.filter(function(x){return x.isNew;}),share);
 take(all.filter(function(x){return !x.isNew&&hvy[x.i];}),share);
 take(all.filter(function(x){return !x.isNew;}),share);
 take(all.filter(function(x){return x.isNew;}),left);
 return out.sort(by);}
/* THE DAY'S RUN for a length. secs is the seconds the lines have, the opening
   and the close already taken off, and secAt(key,pass) is one line's, both the
   caller's. The most places that each keep MORN_LEAST lines, and time over
   adds lines. null when the record has nothing to run. */
function mornPlan(p,o,secs,secAt){
 for(var n=Math.floor(RUN_MAX/MORN_CHANS.length);n>=1;n--){
  var L=mornPlaces(p,o,n); if(!L.length)return null;
  n=L.length;
  var keys=L.reduce(function(a,x){return a.concat(x.keys);},[]), dose=0, sum=0;
  while(dose<MORN_MOST){
   var add=keys.reduce(function(s,k){return s+secAt(k,dose);},0);
   if(sum+add>secs)break;
   sum+=add; dose++;}
  if(dose>=MORN_LEAST||n===1)return {places:L, keys:keys, dose:Math.max(1,dose), secs:sum,
   fresh:L.filter(function(x){return x.isNew;}).length, again:L.filter(function(x){return !x.isNew;}).length};}
 return null;}
/* the mornings finished, as the record dates them */
function mornRows(p){return ((p&&p.meter&&p.meter.firsts)||[]).filter(function(f){return f&&typeof f.k==='string'&&f.k.indexOf(MORN_KEY)===0;});}
function mornDays(p){return mornRows(p).length;}
function mornDone(p,now){var k=MORN_KEY+pracDay(now||Date.now()); return mornRows(p).some(function(f){return f.k===k;});}
/* written by the run that finished, inside its one save (relCoolDown) */
function mornMark(p,now){now=now||Date.now(); return meterFirst(p,MORN_KEY+pracDay(now),'morning',new Date(now).toISOString());}
/* ASKED FOR IN WORDS (the plug, engine/cqplug.js). A read, because it only puts
   the screen up and Begin is still a press. "Read my morning" stays the day's
   summary (HUB_MORNING, engine/hubintent.js). */
cqPlug({id:'morning',asks:[{name:'mornrun',kind:'read',
 words:[/^(?:please )?(?:start|begin|do|open|run|play) (?:me )?my morning(?: release)?(?: (?:now|please))?$/]}]});
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{
 MORN_KEY:MORN_KEY, MORN_MIN:MORN_MIN, MORN_LEAST:MORN_LEAST, mornMin:mornMin, mornShare:mornShare, mornPlace:mornPlace, mornPlaces:mornPlaces,
 mornPlan:mornPlan, mornRows:mornRows, mornDays:mornDays, mornDone:mornDone, mornMark:mornMark});
