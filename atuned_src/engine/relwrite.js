/* ============================================================
   THE WRITTEN RELEASE, the engine half. 22 December. The owner was asked "May a
   model on our server write the release from a person's story? That sends the
   story off the device, which the Privacy page has to say", and answered "Oh,
   sure." This extends the 21 December ruling that paused 262 (the model may not
   be handed the person's data): a story sent to be released is now a thing that
   leaves, once, on a press of Release, and DECISIONS.md carries it.

   WHY IT EXISTS. The engine's cards fill one sentence shape (a feeling, "in my"
   a body place, "when" a trigger), so one address says 50 lines and then the same
   50 again, and ticking the four survival addresses made 1,600 lines against the
   owner's own 200. A release written from the story is one climb of 50 lines a
   channel, four channels, about THIS story. The server writes it and holds it to
   the ladder gate (Reboot-OS atuned/server/src/release-ladder.js); this file is
   the page's side of that contract and is pure: no host, no network, no check
   that needs a document. The check on each line (srcLineOk) is the page's and
   lives in ui/relwrite.js beside the words it composes.

   NOTHING HERE WRITES TO THE RECORD. A written release is a card for one story
   held for the session; the person's own entry text is never read back into it
   or written over.
   ============================================================ */
var RELW_N=50;
/* the four channels the player walks (CHAN, ui/release.js), and where the server
   put each: the left channel is the thought side, the right is what is done */
var RELW_CHAN={Llimit:['release','left'],Rlimit:['release','right'],Ltruth:['reframe','left'],Rtruth:['reframe','right']};
var RELW_CHANS=['Llimit','Rlimit','Ltruth','Rtruth'];
/* the server's own ceiling on a story (Reboot-OS release-writer.js, RELEASE_MAX_STORY). A longer one is
   refused here by name and never cut, because a cut story is a release about words the person did not leave. */
var RELW_MAX_STORY=6000;
var RELW_MAX_LINE=600;

/* THE REQUEST BODY, and only these four keys: the server refuses any other. seats are the body bands
   the picked addresses sit in and fetters are the card axes they carry, both read off the nodes the
   person picked, deduplicated, in the order picked. No name, no birth detail and nothing from the
   record rides with the story. {ok:true, body} or {ok:false, why}. */
function relwBody(title,story,nodes){
 var s=String(story==null?'':story).trim();
 if(!s)return {ok:false,why:'empty'};
 if(typeof srcSafe==='function'&&srcSafe(s))return {ok:false,why:'held'};
 if(s.length>RELW_MAX_STORY)return {ok:false,why:'long'};
 var seats=[], fetters=[];
 (nodes||[]).forEach(function(n){
  if(!n)return;
  if(typeof n.b==='string'&&n.b&&seats.indexOf(n.b)<0)seats.push(n.b);
  if(typeof n.cf==='string'&&n.cf&&fetters.indexOf(n.cf)<0)fetters.push(n.cf);});
 return {ok:true,body:{title:typeof srcSafe==='function'&&srcSafe(String(title||''))?'':String(title==null?'':title).trim().slice(0,200),story:s,seats:seats.slice(0,12),fetters:fetters.slice(0,10)}};}

/* WHICH OF THE FIFTY a pass says. A dose of 50 or more says every rung in order. A smaller dose takes
   evenly spaced rungs and ends on the fiftieth, the long synthesis, so a short run still lands
   where the whole climb lands (RELEASE-REVIEW.md, the fix, point 2). p is the pass, from 0. */
function relwRung(p,dose){
 var d=Math.max(1,Math.floor(+dose)||1), q=Math.max(0,Math.floor(+p)||0);
 if(d>=RELW_N)return Math.min(q,RELW_N-1);
 return Math.max(0,Math.min(RELW_N-1,Math.round(Math.min(q+1,d)*RELW_N/d)-1));}
/* the dose a Patterns total asks for on a written run: the total is the release's lines and the reframe
   mirrors it, so 100 is 50 on each of the four channels and a smaller total is a smaller dose a channel */
function relwDose(total){
 var t=Math.round(+total); if(!isFinite(t)||t<=0)t=100;
 return Math.max(1,Math.min(RELW_N,Math.round(t/2)));}

/* a line as the server may send it, to what follows the stem. The instruction says never to write the
   stem inside a line, and a model that does anyway is not held for it: the stem is taken off, because
   the screen adds its own and a doubled "that I am that I am" is never drawn. */
function relwTail(s){
 var t=String(s==null?'':s).replace(/\s+/g,' ').trim();
 t=t.replace(/^(?:i know\s+)?that i am\s+/i,'').replace(/^i know\s+/i,'');
 t=t.replace(/[.!;:,\s]+$/,'').trim();
 return t;}
/* a line the product never draws: empty, past a screen, or carrying a dash the house rules out */
function relwBadLine(t){return !t||t.length>RELW_MAX_LINE||/[\u2013\u2014]/.test(t);}

/* THE SERVER'S ANSWER, read. The reply is trusted for nothing: every channel must be a list of fifty
   strings or the whole card is refused, because a card of forty would put the climb out of step with
   the mirror. A line that is empty, too long or carries a dash is not refused with the card: it is
   marked null, which the player answers from the engine's own card at that rung (ui/relwrite.js), and
   counted in held so the person is told. {ok:true, card} or {ok:false, why}. */
function relwRead(j){
 if(!j||typeof j!=='object'||!j.release||!j.reframe)return {ok:false,why:'shape'};
 var lines={}, held=0, bad=false;
 RELW_CHANS.forEach(function(c){
  var from=RELW_CHAN[c], side=j[from[0]]&&j[from[0]][from[1]];
  if(!Array.isArray(side)||side.length!==RELW_N||side.some(function(x){return typeof x!=='string';})){bad=true;return;}
  lines[c]=side.map(function(x){var t=relwTail(x); if(relwBadLine(t)){held++;return null;} return t;});});
 if(bad)return {ok:false,why:'shape'};
 var s=(j.sections&&typeof j.sections==='object')?j.sections:{}, sec={};
 Object.keys(s).forEach(function(k){
  var v=s[k];
  if(typeof v==='string'&&v.length<=2000)sec[k]=v;
  else if(k==='map'&&v&&typeof v==='object'){var m={}; Object.keys(v).forEach(function(z){if(typeof v[z]==='string'&&v[z].length<=400)m[z]=v[z];}); sec[k]=m;}});
 return {ok:true,card:{v:1,lines:lines,held:held,sections:sec}};}
/* how many of the card's lines are the writer's own and standing */
function relwCount(card){
 var n=0; if(!card||!card.lines)return 0;
 RELW_CHANS.forEach(function(c){(card.lines[c]||[]).forEach(function(x){if(x)n++;});});
 return n;}
