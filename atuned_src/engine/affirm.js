/* ============================================================
   THE ONE SHORT WARM LINE, 25 December. The owner: "when someone does
   something positive, CQ should kind of affirm that. Like, good job, you're
   moving closer." A finished act was saved and heard as a chime and nothing
   said it mattered. The question that was proposed in its place, asking
   whether that was who they want to become, is dead and is not asked.

   The words only. What counts as finished, when to stay quiet and the voice
   are ui/affirm.js. No line names a score: no number moves because of this.
   No browser. hostfree.py holds it.
   ============================================================ */
var AFF_LINES=[
 'Good job. You\u2019re moving closer to who you want to become.',
 'Nice work. That one\u2019s done.',
 'You did it. One step closer to who you want to become.',
 'That\u2019s kept. Good on you.',
 'Good. You showed up for this one.',
 'Yes. That\u2019s another one behind you.',
 'You followed through. That\u2019s how you get there.',
 'Look at that, finished. Good job.',
 'Solid work. You\u2019re getting closer.',
 'That took showing up, and you did.'];
/* a claim that a promise was made. Only a planned ritual kept has one behind
   it: nothing else records that the person said they would (25 December) */
var AFF_WORD=[
 'You kept your word to yourself. Good.',
 'Well done. You said you would, and you did.'];
/* with who they said they want to become, in their own words */
var AFF_OWN=[
 'Good job. You\u2019re moving closer to what you wrote: {w}.',
 'Nice. One step closer to what you wrote: {w}.',
 'Well done. You wrote, {w}. This is you doing it.'];
/* one line, never the one just said. Their words join the pool only when they
   are short enough to sit inside one breath */
function affPick(last,words,rand,promised){
 var w=String(words||'').trim().replace(/[.!?\s]+$/,'');
 var pool=AFF_LINES.concat(promised?AFF_WORD:[],w&&w.length<=60&&w.indexOf('\n')<0?AFF_OWN.map(function(l){return l.replace('{w}',function(){return w;});}):[])
  .filter(function(l){return l!==last;});
 return pool[Math.floor(rand()*pool.length)%pool.length];}

if(typeof module!=='undefined')module.exports=Object.assign(module.exports||{},{AFF_LINES:AFF_LINES,AFF_OWN:AFF_OWN,AFF_WORD:AFF_WORD,affPick:affPick});
