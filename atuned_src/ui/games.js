
/* ============================================================
   GAMES. Two, and both are the instrument at practice speed
   rather than a diversion bolted on the side.

   THE LETTING GO RUN. Twenty four cards face down, a pole, and
   a clock. Turn a card, say the line at that address, turn it
   back. The clock is the point: the practice is two or three
   minutes and a person who has never timed it does not believe
   that.

   The lines are the owner's, out of the pattern catalog. Where
   the dealt address sits on an axis with a printed card, the run
   speaks that card's sentence and its paired embodied truth.
   Where it does not, it speaks the strict 3C syntax at the
   address. Nothing here writes a sentence the catalog does not.

   The pole is masculine or feminine, which the printed cards
   label right channel sympathetic and left channel
   parasympathetic. Both must clear, so a card is not done until
   it has been run through both.

   THE MATCH. Eight pairs of fetter marks face down. Match a
   pair and the fetter opens: what it is, how it runs through
   you, what the coherent opposite is, and how many of your own
   addresses it is running right now.

   Both deal from the engine. Neither invents a pattern.
   ============================================================ */
var GAME=null;

/* ---- the letting go run ---- */
var LG={cards:[], pole:'m', turned:0, t0:0, tick:null, open:null, done:false};
const LG_N=24;

function lgPool(){
 var r=compute(), held=r.loaded.slice();
 /* a person with a light field still gets a full deck, drawn from the
    heaviest addresses they have rather than from nothing. */
 if(held.length<LG_N){
  var rest=W.filter(function(n){return held.indexOf(n)<0;})
   .sort(function(a,b){return b.sq-a.sq;});
  held=held.concat(rest.slice(0,LG_N-held.length));}
 return held.slice(0,LG_N);}

function lgStart(){
 var pool=lgPool().slice();
 for(var i=pool.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=pool[i];pool[i]=pool[j];pool[j]=t;}
 /* m and f are tracked apart, because the bilateral note says both clear */
 LG.cards=pool.map(function(n){return {n:n, face:false, m:false, f:false};});
 LG.pole='m'; LG.turned=0; LG.open=null; LG.done=false; LG.t0=Date.now();
 if(LG.tick)clearInterval(LG.tick);
 LG.tick=setInterval(function(){var e=document.getElementById('lgclock');
  if(e)e.textContent=lgClock(); else {clearInterval(LG.tick);LG.tick=null;}},250);
 gmRender();}

function lgClock(){
 if(!LG.t0)return '0:00';
 var s=Math.floor((Date.now()-LG.t0)/1000);
 return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}

function lgStop(){ if(LG.tick){clearInterval(LG.tick);LG.tick=null;} }

/* a card is clear when every side it actually has has been run. a bilateral
   statement has one side, a printed card has two. */
function lgSplit(c){return lgLine(c.n).split;}
function lgDone(c){return lgSplit(c)?(c.m&&c.f):(c.m||c.f);}
function lgCount(){var n=0;LG.cards.forEach(function(c){if(lgDone(c))n++;});return n;}
function lgTurn(i){
 var c=LG.cards[i]; if(!c)return;
 if(c[LG.pole]||lgDone(c))return; /* already run on this side */
 if(LG.open===i){ /* second press puts it down and marks this side clear */
  c.face=false; c[LG.pole]=true; LG.open=null; LG.turned=lgCount();
  if(LG.turned>=LG.cards.length){LG.done=true; lgStop();}
  gmRender(); return;}
 if(LG.open!==null){LG.cards[LG.open].face=false;}
 c.face=true; LG.open=i; gmRender();}

/* the line for a dealt address. The builder is the engine's addrLine now,
   shared with the release, so the games and the release cannot drift onto two
   different channel lists again. The position is the address itself, cycled
   so one axis does not repeat across a deal.
   KEPT ON THE PRINTED LINES, 1 December. addrLine now runs the generator past
   a card's printed lines, and n.i reached it at every address past the fifth,
   so a deal would have been mostly Source AI's lines under a source line that
   names the card. The cycle is now taken here, over the printed depth, which
   is exactly what addrLine did with n.i before; an axes card is depth 0 and
   stays on its one statement. Read at c3Top since 13 December, when his lines
   moved to the top of the side so a release climbs into them. The axis
   goes in with the depth since the arc, because on Fear and Anger the top
   is the peak at 25 and not 45, and c3Top(d) alone dealt generated fall
   lines under the card's name. */
function lgLine(n){
 var d=typeof cardDepth==='function'?cardDepth(n.cf,LG.pole):0;
 return addrLine(n,LG.pole,d?c3Top(d,n.cf)+n.i%d:c3Top(1,n.cf)); }
/* a line off a card Source AI composed (the Surprise card, engine/data/
   cards.js) wears the one mark and the src-ai treatment, the 15 November
   ruling, never the icon alone */
function lgAi(L){return !!(L&&L.ai)&&typeof srcMark==='function';}
function lgMk(L){return lgAi(L)?srcMark(AXC_AI_TIP):'';}
/* a composed line through the one door as a card, Stage 5; a printed line
   from the book is not Source AI's and is not read */
function lgSays(L,t){return !lgAi(L)||srcLineOk(t,{kind:'card'});}

/* ---- the match ---- */
var MT={cards:[], open:[], found:0, lock:false, pick:null};
const MT_PAIRS=8;

function mtStart(){
 var fs=CHILD.slice(0,MT_PAIRS), deck=[];
 fs.forEach(function(c,i){deck.push({c:c,id:i},{c:c,id:i});});
 for(var i=deck.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=deck[i];deck[i]=deck[j];deck[j]=t;}
 MT.cards=deck.map(function(d){return {c:d.c, id:d.id, face:false, done:false};});
 MT.open=[]; MT.found=0; MT.lock=false; MT.pick=null;
 gmRender();}

function mtTurn(i){
 if(MT.lock)return;
 var c=MT.cards[i]; if(!c||c.done||c.face)return;
 c.face=true; MT.open.push(i);
 if(MT.open.length<2){gmRender();return;}
 var a=MT.cards[MT.open[0]], b=MT.cards[MT.open[1]];
 if(a.id===b.id){
  a.done=b.done=true; MT.found++; MT.open=[]; MT.pick=a.c;
  gmRender(); return;}
 MT.lock=true; gmRender();
 setTimeout(function(){a.face=b.face=false; MT.open=[]; MT.lock=false; gmRender();},700);}

/* what a matched pair is worth: the fetter, how it runs, the opposite, and
   how much of the person's own field it is actually running. */
function mtBlock(c){
 if(!c)return '<p class="gm-p">Match a pair to open it.</p>';
 var at=W.filter(function(n){return n.cf===c.nm;});
 var live=at.filter(function(n){return n.sq>=4;});
 var held=S.charge[c.nm]||0, inst=S.replace[c.nm]||0;
 return '<div class="gm-open"><div class="pm-eye">'+esc(c.seat)+'</div>'
  +'<div class="gm-on">'+esc(c.nm)+'</div>'
  +'<div class="gm-oo">toward '+esc(c.opp)+'</div>'
  +'<p class="gm-p">It sits at the '+esc(c.addr).toLowerCase()+', at '+esc(c.loc)+'.</p>'
  +'<p class="gm-p">It runs <b>'+at.length+'</b> address'+(at.length===1?'':'es')+'. '
  +(live.length?'<b>'+live.length+'</b> of them are carrying in your field right now.'
    :'None of them are carrying in your field right now.')+'</p>'
  +'<p class="gm-p">Held <b>'+fmtPct('charge',held)+'</b>. '+esc(c.opp)+' installed <b>'+fmtPct('installed',inst)+'</b>. '
  +'A release empties the story held here, and the opposite fills its place.</p>'
  +(live.length?'<button class="btn" data-gmimp="'+esc(c.nm)+'">See the '+live.length+' running you</button>':'')
  +'</div>';}

/* A TAP TARGET OF ITS OWN FOR THE RULES, 27 November, addendum to CO-33. The
   Deal button's own tooltip carries the rules, which a mouse reaches on hover
   and a keyboard reaches on focus, but a touch carrier that is also a button
   only opens on a press and hold (ui/tip.js, pressArm), so the one single
   gesture a phone actually uses, a tap, never showed them. A ring icon beside
   Deal gives touch its own plain tap: the button's onclick calls TIP.show
   directly, the same route ui/lock.js already uses for a definition a press
   has to reach at once rather than after a hold. Deal itself keeps its single
   tap for dealing; this is a second control and not a second way to do the
   first one. */
/* data-gmrules, not a class: every class this build emits needs a CSS rule
   (tests/design.js, CSS coverage) and this button borrows .vt's rule rather
   than adding its own, so its hook is the attribute, the same convention the
   rest of this file already wires its controls by (data-gm, data-lgc,
   data-lg, data-mt, data-gmimp). */
function gmRulesBtn(label,text){
 return '<button type="button" class="vt" data-gmrules aria-label="Rules" '
  +'data-tip-t="'+esc(label)+'" data-tip="'+esc(text)+'">'
  +'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/>'
  +'<path d="M12 10.3v5.3M12 7.1v.01"/></svg></button>';}
function gmWireRules(host){
 host.querySelectorAll('[data-gmrules]').forEach(function(b){
  b.onclick=function(){if(typeof TIP!=='undefined')TIP.show(b);};});}

/* ---- the shell ---- */
function gmRender(){
 var host=document.getElementById('games'); if(!host)return;
 /* GAMES BORROWED THE CODEX'S HEADER AND THE CODEX'S HEADER CHANGED.
    kb-hd and kb-tabs were the stacked title block and the wrapping chip row.
    The codex now runs one baseline and a strip that scrolls, so those two
    rules went with the card, and the CSS coverage gate caught this surface
    still emitting them. Games keeps the shape it wants under its own gm-
    prefix rather than depending on another surface's internals. */
 var h='<div class="kb-top"><div class="gm-hd"><div class="pm-eye">Games</div>'
  +'<h2 class="kb-h plain">The instrument at practice speed</h2></div>'
  /* HS sweep: "Both deal from your own field. Neither invents a pattern." sat
     under the heading describing the two games before either was opened. */
  +'<div class="gm-tabs" role="tablist">'
  +'<button type="button" role="tab" class="kb-t'+(GAME==='lg'?' on':'')+'" data-gm="lg" '
   +'aria-selected="'+(GAME==='lg')+'">The letting go run</button>'
  +'<button type="button" role="tab" class="kb-t'+(GAME==='mt'?' on':'')+'" data-gm="mt" '
   +'aria-selected="'+(GAME==='mt')+'">The match</button>'
  +'</div></div>';

 if(GAME==='lg'){
  if(!LG.cards.length){
   /* THE RULES ARE THE DEAL BUTTON'S TOOLTIP, 27 November, CO-33. Four lines
      stood above it: how many cards, what to do with one, that the clock runs,
      the six channels a line runs, and the body scan that precedes reading.
      All of it is what to do with the screen, printed without anyone asking,
      the caption he struck as junk on every page. The game is still taught
      from the same words, one hover or one focus away, and the six channels
      are read off C3_VERB so the list is never typed a second time. The
      earlier HS sweep kept these lines "because nothing else teaches it"; a
      tooltip on the one control that starts the game is something else.
      gmRulesBtn, added the same day as an addendum, gives a touch reader a
      plain tap for the same sentence: see its own comment above gmRender. */
   var lgRules='Twenty four cards, face down, dealt from what you are carrying. Turn one, say the line and the truth under it, turn it back. The clock runs while you do it. Each line runs every channel at once: '
     +C3_VERB.join(', ').replace(/, ([^,]*)$/,' and $1')+'. '+CARD_OPEN;
   h+='<div class="gm-intro"><div style="display:flex;align-items:center;gap:8px">'
    +'<button class="btn pri" id="lggo" data-tip-t="The letting go run" data-tip="'+esc(lgRules)+'">Deal twenty four</button>'
    +gmRulesBtn('The letting go run',lgRules)+'</div></div>';}
  else{
   h+='<div class="gm-bar"><div class="gm-chan"><span class="pm-eye">Pole</span>'
    +'<div class="gm-chips">'+C3_POLE.map(function(p){
      return '<button type="button" class="gm-chip'+(LG.pole===p.k?' on':'')+'" data-lgc="'+p.k+'">'
       +esc(p.nm)+'<em>'+esc(p.ch.toLowerCase())+'</em></button>';}).join('')+'</div></div>'
    +'<div class="gm-meter"><span class="gm-clock" id="lgclock">'+lgClock()+'</span>'
    +'<span class="gm-of">'+LG.turned+' of '+LG.cards.length+' cleared</span></div></div>';
   if(LG.open!==null){
    var n=LG.cards[LG.open].n, L=lgLine(n);
    var pl=C3_POLE.filter(function(p){return p.k===LG.pole;})[0];
    /* "field" for a null n filed 99 and 108 outside the body once both took
       null on 12 December (nodes.js); only an anchor's seat says Field */
    h+='<div class="gm-say"><div class="pm-eye">'+esc(n.b)+(n.n?', '+esc(n.n):/^Field/.test(n.b)?', field':'')+'</div>'
     +(L.track&&lgSays(L,L.track)?'<p class="gm-track'+(lgAi(L)?' src-ai':'')+'">'+lgMk(L)+esc(L.track)+'</p>':'')
     +(lgSays(L,L.rel)?'<p class="gm-line'+(lgAi(L)?' src-ai':'')+'">'+lgMk(L)+esc(L.rel)+'</p>':'')
     +(lgSays(L,L.tru)?'<p class="gm-line tru'+(lgAi(L)?' src-ai':'')+'">'+lgMk(L)+esc(L.tru)+'</p>':'')
     +'<div class="gm-src">'+esc(L.src)+'. '
     +(L.split?esc(pl.ch)+', '+esc(pl.ans)+'.':'Bilateral, both channels at once.')+'</div>'
     +'<p class="gm-p">Say both, feel where they land, then put the card down.</p></div>';}
   h+='<div class="gm-grid">'+LG.cards.map(function(c,i){
     var did=c[LG.pole], both=lgDone(c), sp=lgSplit(c);
     return '<button type="button" class="gm-card'+(c.face?' face':'')+(both?' done':'')
      +(did&&!both?' half':'')+'" '
      +'data-lg="'+i+'" style="--c:'+seatCol(c.n.b)+'" aria-label="'+(c.face?esc(c.n.k):'Face down card')+'">'
      +(both?'<span class="gm-tick">'+(sp?'both':'clear')+'</span>'
        :c.face?'<span class="gm-cn">'+esc(c.n.k)+'</span><span class="gm-cb">'+esc(c.n.b)+'</span>'
        :did?'<span class="gm-tick">'+(LG.pole==='m'?'right':'left')+'</span>'
        :'<span class="gm-back"></span>')+'</button>';}).join('')+'</div>';
   if(LG.done)h+='<div class="gm-done"><div class="pm-eye">Run complete</div>'
    /* NOTHING WAS CLEARED. The practice run writes nothing to the record; the
       sentence after this one says so, and "cleared" said the opposite first. */
    +'<p class="gm-p">Twenty four addresses run in <b>'
    +lgClock()+'</b>. Deal again, or open the release to commit it.</p></div>';
   h+='<div class="gm-note"><div class="pm-eye">Both sides</div><p class="gm-p">'
    +esc(C3_BILATERAL)+'</p></div>';
   h+='<div class="gm-shut"><p class="gm-p">'+esc(CARD_SHUT)+'</p></div>'
    +'<div class="gm-act"><button class="btn" id="lggo">Deal again</button></div>';}}

 if(GAME==='mt'){
  if(!MT.cards.length){
   /* the same cut as the letting go run above: the rules are the button's
      tooltip, and gmRulesBtn gives a touch reader the same plain tap */
   var mtRules='Eight pairs of child emotion marks, face down. Match a pair and it opens: what it is, how it runs through you, and what the coherent opposite is.';
   h+='<div class="gm-intro"><div style="display:flex;align-items:center;gap:8px">'
    +'<button class="btn pri" id="mtgo" data-tip-t="The match" data-tip="'+esc(mtRules)+'">Deal the marks</button>'
    +gmRulesBtn('The match',mtRules)+'</div></div>';}
  else{
   h+='<div class="gm-bar"><div class="gm-of">'+MT.found+' of '+MT_PAIRS+' matched</div></div>'
    +'<div class="gm-grid mt">'+MT.cards.map(function(c,i){
      return '<button type="button" class="gm-card mt'+(c.face||c.done?' face':'')+(c.done?' done':'')+'" '
       +'data-mt="'+i+'" style="--c:'+seatCol(c.c.seat)+'" '
       +'aria-label="'+((c.face||c.done)?esc(c.c.nm):'Face down card')+'">'
       +((c.face||c.done)
         ? '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="'+c.c.ic+'"/></svg>'
         : '<span class="gm-back"></span>')+'</button>';}).join('')+'</div>'
    +mtBlock(MT.pick)
    +(MT.found>=MT_PAIRS?'<div class="gm-done"><div class="pm-eye">All eight matched</div>'
      +'<p class="gm-p">The nine axes hold every feeling this instrument reads. The ninth, '
      +esc(CHILD[8].nm)+', is not in this deck.</p></div>':'')
    +'<div class="gm-act"><button class="btn" id="mtgo">Deal again</button></div>';}}

 /* "Phase two... Not built." was a roadmap line printed to the person under
    the game, a promise of a thing that does not exist. It is in TASKS.md,
    where a plan belongs. */

 host.innerHTML=h;
 gmWireRules(host);
 host.querySelectorAll('[data-gm]').forEach(function(el){el.onclick=function(){
  GAME=el.getAttribute('data-gm'); lgStop(); gmRender();};});
 host.querySelectorAll('[data-lgc]').forEach(function(el){el.onclick=function(){
  LG.pole=el.getAttribute('data-lgc'); LG.open=null;
  LG.cards.forEach(function(c){c.face=false;});
  LG.turned=lgCount(); gmRender();};});
 host.querySelectorAll('[data-lg]').forEach(function(el){el.onclick=function(){
  lgTurn(+el.getAttribute('data-lg'));};});
 host.querySelectorAll('[data-mt]').forEach(function(el){el.onclick=function(){
  mtTurn(+el.getAttribute('data-mt'));};});
 host.querySelectorAll('[data-gmimp]').forEach(function(el){el.onclick=function(){
  var nm=el.getAttribute('data-gmimp');
  IMP_PICK={};
  W.forEach(function(n){if(n.cf===nm&&n.sq>=4)IMP_PICK[n.i]=1;});
  setTab(TAB.STORY); render();};});
 var b=document.getElementById('lggo'); if(b)b.onclick=lgStart;
 b=document.getElementById('mtgo'); if(b)b.onclick=mtStart;}
