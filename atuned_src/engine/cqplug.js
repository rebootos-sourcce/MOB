/* ============================================================
   THE PLUG, 22 December: a page hands CQ one card and CQ reads the cards
   (TOPLEVEL-SYSTEMS.md, piece 1). read() calls the page's own functions.

   ONE LIST OF ABILITIES, 24 December (CQ design D1). A new ability was wired
   twice, a pattern in hubintent.js and a branch in hubTry, so the two could
   disagree and CQ could never reach every page. A card now carries all of it:

     { id,
       asks: [ { name, kind: 'read' or 'job', words, also } ],
       read: { name: function(arg, ask) -> { say, facts, kind } or the line },
       job:  { name: { find, preview, run, back, no } } }

   words is a list of patterns, or a function(turn, raw, ctx) that answers an
   object ({arg}, and what else the ask carries), null when it is not this
   ask, or false when it is a sentence ABOUT the thing ("quick release is
   broken"), which ends the walk so no later card can take it either.
   also marks a read that may ride behind a quick release in one breath.
   say is the line, facts the same values as data, kind how the line is vetted.
   A job's preview names the thing and asks, run is the page's own writer and
   is reached only by the yes to that question, back puts it back, no is what
   is said when it is turned down. A step a page does not have is left out.
   A read or a move changes no record.

   THE ORDER IS THE ORDER THE CARDS WERE FIRST PLUGGED, and it is load
   bearing (engine/hubintent.js says why). A card may be plugged in two
   halves, its words in the engine and its hands in ui/, and the second half
   joins the first where it stands. No browser. hostfree.py holds it.
   ============================================================ */
var CQ_PLUGS={};
function cqPlug(card){
 if(!card||!card.id)return card;
 var c=CQ_PLUGS[card.id]=CQ_PLUGS[card.id]||{id:card.id,asks:[],read:{},job:{}};
 Object.keys(card).forEach(function(k){
  if(k==='asks')c.asks=c.asks.concat(card.asks);
  else if(k==='read'||k==='job')Object.keys(card[k]).forEach(function(n){c[k][n]=card[k][n];});
  else c[k]=card[k];});
 return c;}
function cqCard(id){return CQ_PLUGS[id]||null;}
/* the first card whose words fit, as {intent, arg}, or null */
function cqMatch(t,raw,ctx){
 for(var id in CQ_PLUGS)for(var i=0,A=CQ_PLUGS[id].asks;i<A.length;i++){
  var w=A[i].words, hit=typeof w==='function'?w(t,raw,ctx||{}):w.some(function(r){return r.test(t);})?{arg:''}:null;
  if(hit===false)return null;
  if(hit)return Object.assign({intent:A[i].name},hit);}
 return null;}
/* an ask by its name, with the card it is on, and a job by its name */
function cqAsk(name){
 for(var id in CQ_PLUGS)for(var i=0,A=CQ_PLUGS[id].asks;i<A.length;i++)if(A[i].name===name)return {card:CQ_PLUGS[id],ask:A[i]};
 return null;}
function cqJob(name){
 for(var id in CQ_PLUGS)if(CQ_PLUGS[id].job[name])return CQ_PLUGS[id].job[name];
 return null;}
/* RUN WHAT MATCHED: a read answers, a job names the thing and asks. It never
   reaches run: only the yes to that question does (hubAnswer, ui/hub.js). */
function cqRun(it){
 var a=cqAsk(it.intent), j=a&&a.card.job[it.intent], f=a&&(a.ask.kind==='job'?j&&j.preview:a.card.read[it.intent]);
 var r=f?f(it.arg,it):'';
 return r&&typeof r==='object'?r:{say:r||''};}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{cqPlug:cqPlug,cqCard:cqCard,cqAsk:cqAsk});
