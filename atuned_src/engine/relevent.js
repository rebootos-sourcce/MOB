/* ============================================================
   ONE SAVED RELEASE, ONE ACCOUNT OF WHAT IT CHANGED. 26 December, slice 3 of
   the release moment. A release ended in a card of words while the pages that
   could have shown it each read the record their own way, and the plan's rule
   is that nothing is shown that did not change. So the moment is told once,
   here, and everything that plays it reads this and nothing else.

   IT DETECTS NOTHING. pre and post are the two readings compute() already
   made either side of the write, and log is the run's own row per address
   (relCoolDown, ui/release.js). CQ is not read, weighed or carried.

   AN OVERSHOOT IS NOT GONE. A pattern also stops forming when a feeling
   climbs past its range, so one that answers as over afterwards is heavier.
   ============================================================ */
function relEvShift(a,b){
 var seen=function(list,over){var m={}; (list||[]).forEach(function(x){if(x&&!!x.over===over&&!(x.nm in m))m[x.nm]=x.w;}); return m;};
 var was=seen(a,false), is=seen(b,false), past=seen(b,true), r={gone:[], lighter:[], heavier:[], new:[]};
 Object.keys(was).forEach(function(nm){
  if(nm in past)r.heavier.push({nm:nm, from:was[nm], to:past[nm]});
  else if(!(nm in is))r.gone.push(nm);
  else if(is[nm]<was[nm])r.lighter.push({nm:nm, from:was[nm], to:is[nm]});
  else if(is[nm]>was[nm])r.heavier.push({nm:nm, from:was[nm], to:is[nm]});});
 Object.keys(is).forEach(function(nm){if(!(nm in was))r.new.push(nm);});
 return r;}
/* o: {id, pre, post, log:[{node, sq0, sq1}], aimed:[names the run reached]} */
function relEventRead(o){
 var pre=o.pre||{}, post=o.post||{}, places=[], left=0;
 (o.log||[]).forEach(function(x){
  if(!(x.sq1<x.sq0))return;
  places.push({i:x.node, from:x.sq0, to:x.sq1}); left+=x.sq0-x.sq1;});
 return {id:o.id||null, places:places, left:Math.round(left*100)/100,
  sab:relEvShift(pre.sabs,post.sabs), cx:relEvShift(pre.cxs,post.cxs), hy:relEvShift(pre.hys,post.hys),
  aimed:(o.aimed||[]).slice()};}
