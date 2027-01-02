/* ============================================================
   FIVE STARTER DAYS. One short ritual a day for a new person. Which day it is comes off the rituals already on
   the record, so there is no new field to save, migrate or lose: a day is done when its ritual was marked done,
   and the next one waits for the next calendar day, because five pressed in one sitting is a list and not
   five days.
   ============================================================ */
const STARTER_KEYS=['s_land','s_count','s_spot','s_putdown','s_pick'];
/* today is the app's day number (pracDay). after: the fifth was done before yesterday, so the card has had
   its say and leaves */
function starterRead(p,today){
 var on={};
 ((p&&p.rituals)||[]).forEach(function(x){
  if(!x||x.done===false)return;
  var d=pracDay(x.t);
  (x.steps||[]).forEach(function(k){ if(STARTER_KEYS.indexOf(k)>=0&&(on[k]===undefined||d<on[k]))on[k]=d; });});
 var done=STARTER_KEYS.filter(function(k){return on[k]!==undefined;});
 var last=done.length?Math.max.apply(null,done.map(function(k){return on[k];})):null;
 var k=STARTER_KEYS.filter(function(x){return on[x]===undefined;})[0]||null;
 return {done:done, k:k, day:k?STARTER_KEYS.indexOf(k)+1:STARTER_KEYS.length,
  wait:!!k&&last===today, finished:!k, after:!k&&last<today-1};}
/* who is offered it: anybody who has started, and a new person (ritNewcomer) who has not */
function starterShows(p,today){
 var r=starterRead(p,today);
 return !r.after&&(r.done.length>0||ritNewcomer(p));}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{STARTER_KEYS:STARTER_KEYS,starterRead:starterRead,starterShows:starterShows});
