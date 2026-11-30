/* ============================================================
   YOUR PATTERNS. The trace graph on a screen, F23 in the pass 3 funnel spec:
   "P18a loopRead (confirmed patterns, practice history, misses, declines)
   and P18b, one Next. Its home is the Field's side column, where the app
   opens; Summary's pinned card is the same component."

   ONE COMPONENT, ONE HOME NOW. loopHtml writes the whole block. The Field's
   right column carried it as a folding section, #loopside, from F23 until 14
   November, when the owner struck it: "I'm not quite certain what that does
   or what it's for." That home is gone (loopPaint with it); Summary keeps
   its own named zone, #sumloop, through sumLoopSlot, which this never
   touched.

   A SEPARATE, NAMED BLOCK ON SUMMARY. Another seat builds the Daily Summary
   into the same page through sumDaySlot and sumDayHtml in ui/summary.js. This
   touches neither. Summary calls sumLoopSlot once, on a line of its own, and
   everything else lives in this file.

   WHAT IT READS. engine/loop.js, loopRead, and nothing else. No renderer
   walks the graph. The read is cached against a fingerprint of the parts of
   the record the graph is built from, because render() runs on every slider
   move and the graph parses every story entry.

   SILENT ON AN UNREAD FIELD, like every surface that prints a reading.
   NO DAY COUNT. Nothing here prints how many days anything has run.
   EVERY TERM CARRIES ITS MEANING, from engine/data/gloss.js, through unp().
   ============================================================ */
var LP={memo:null, sig:'', all:false, open:{}, wired:false};

/* WHICH RECORD A ROW'S OPEN STATE BELONGS TO, 16 October. LP.open was one
   map keyed by pattern alone, and the toggle that fires when a first row is
   drawn open wrote into it, so every record opened its first row on every
   other record that carries the same pattern. Measured on 4c6185d: after
   Sofia, Diane, Marcus, Angela and Derek, James opened Pride as well as his
   own first row, and Summary printed his unanswered line twice. Keyed by the
   record now, the way the undo stack and S.rec already are; a worked example
   has no id and is keyed by its place in the roster. */
function lpWho(){
 var p=(typeof CURP!=='undefined')?CURP:null;
 return p&&p.id?'r:'+p.id:'w:'+((typeof S!=='undefined'&&S.who!=null)?S.who:'');}
function lpOpen(w){return LP.open[w]||(LP.open[w]={});}

/* the parts of the record traceFromRecord reads, and nothing else */
function loopSig(p){
 if(!p)return '';
 try{
  var es=(p.story&&p.story.entries)||[];
  /* The mirror Yes and the Journal verdict are part of the graph's answer,
     even when the story's text, date and lexicon have not changed. */
  return JSON.stringify([p.id||null, es.map(function(e){return e?[e.t,e.text,e.lex,e.imprints,e.ob,e.verdicts]:null;}),
   (p.meter&&p.meter.unique)||[], (p.rituals||[]).map(function(x){return x?[x.t,x.done,x.band,x.track,x.steps,x.min]:null;}),
   p.practice||null, p.trace||null, p.soul||null, p.archSeed||null]);}
 catch(e){return String(Math.random());}}
/* AND THE READING IT IS HANDED, through the plan's lock, so the graph under the
   loop read carries the chain this plan may see (readSeenOf, ui/lock.js; the
   nerve to celestial audit's first gap, 31 October). Part of the key, because
   it is now one of the things the graph reads. */
function loopOf(p){
 var rd=null; try{rd=readSeenOf(p);}catch(e){rd=null;}
 var s=loopSig(p)+'|'+readSeenSig(rd);
 if(LP.memo&&s===LP.sig)return LP.memo;
 var L=null; try{L=loopRead(p,rd);}catch(e){L=null;}
 LP.memo=L; LP.sig=s; return L;}

/* a count. A zero is a dash, and the label is one word that carries its
   meaning on itself. */
function lpFig(term,label,n){
 return '<div class="lp-f"><span class="lp-fl">'+unp(term,label)+'</span>'
  +'<b class="lp-fv">'+(n?String(n):'–')+'</b></div>';}
function lpPlural(n,one,many){return n+' '+(n===1?one:many);}

/* THE WHY CHAIN for one pattern: each step on the record from what was
   written to what was done about it, in that order, and only the steps the
   record holds, except the answer, which always says where it stands. */
function lpChain(x){
 var st=[];
 if(x.stories)st.push(['Written',lpPlural(x.stories,'entry','entries')+', '
  /* 'from the seat' is the meaning table's key and stays, because a key is
     identity; what a person reads is passed as the label, since a bare
     unp(key) prints the key itself and printed the retired word (18
     November, "Change seat and chakra to just point"). */
  +(x.named?unp('from your words'):unp('from the seat','from the point'))]);
 var op=[];
 if(x.lines)op.push(x.lines+' '+unp('release line',x.lines===1?'release line':'release lines'));
 if(x.truths)op.push(x.truths+' '+unp('truth line',x.truths===1?'truth line':'truth lines'));
 st.push(['Opened',op.length?op.join(', '):'nothing opened here yet']);
 if(x.protocols.length)st.push(['Practice',lpPlural(x.protocols.length,'practice aims','practices aim')+' here'
  +(x.practised?', '+unp('practised','practised')+' '+lpPlural(x.practised,'time','times'):'')]);
 if(x.evFor||x.evAgainst)st.push(['Evidence',unp('evidence',x.evFor+' for')+', '+x.evAgainst+' against']);
 /* WHAT YOU SAID CHANGED after each release here, the answers counted in the
    order the question offers them, in the question's own words (RV_SAY). A
    step of its own and never folded into Evidence above: an answer is what
    the person said, and Evidence counts what bears for or against. */
 if(x.said&&x.said.n){
  var said=RV_ANSWERS.filter(function(k){return x.said.by[k];}).map(function(k){
   return '"'+RV_SAY[k]+'" after '+lpPlural(x.said.by[k],'release','releases');});
  if(said.length)st.push(['After','Asked what changed, you said '+said.join(', ')+'.']);}
 /* WHICH QUESTION EACH LINE ANSWERS, pass 4. This step read "Answer: Not
    answered yet" directly under "After: You said I see it differently", so a
    person who had just answered was told they had not. Two questions: what
    changed after a release, above, and whether this pattern is theirs, here,
    which is the yes the state beside the name counts. Each line now names its
    own, in the glossary's words for confirmed and unanswered. */
 st.push(['Yours',x.state==='confirmed'
  ?(x.by==='protocol'?'You chose a practice to work on this pattern.':'You said yes, this pattern is yours.')
  :'You have not said yes or no to this pattern yet.']);
 return '<ol class="lp-chain" aria-label="Why chain">'+st.map(function(s){
  return '<li><span class="lp-cl">'+s[0]+'</span><span class="lp-cv">'+s[1]+'</span></li>';}).join('')+'</ol>';}

function lpRow(x,i){
 var w=lpWho(), was=lpOpen(w)[x.key];
 var open=was!==undefined?was:i===0;
 var seat=x.seat?unp(String(x.seat).toLowerCase(),x.seat+' point','seat'):'';
 return '<details class="lp-p" data-lpk="'+esc(x.key)+'" data-lpw="'+esc(w)+'"'+(open?' open':'')+'>'
  +'<summary><span class="lp-pn"><b>'+esc(x.name)+'</b>'+(seat?'<em>'+seat+'</em>':'')+'</span>'
  +'<span class="lp-st lp-'+x.state+'">'+(x.state==='confirmed'?'Confirmed':'Unanswered')+'</span></summary>'
  +lpChain(x)+lpSignalHtml(x)+'</details>';}

/* A marker is a navigable view of the existing source, not a second truth.
   Candidate/inferred status stays explicit; no marker mutates metrics. */
function lpSignalHtml(x){
 var src=Array.isArray(x.signalSources)?x.signalSources:[];
 if(!src.length)return '';
 var nerve=x.nerve?'<p class="lp-signal-node">Nerve address '+esc(String(x.address||x.id))+': '+esc(x.nerve)+'. '+(x.toneHz!==null&&x.toneHz!==undefined?'Configured seat-tone reference: '+esc(String(x.toneHz))+' Hz ('+esc(x.toneSource||'FLOWSEAT')+'); this is a sound-healing reference, not a measured physiological frequency.':'No canonical tone reference is mapped for this address.')+'</p>':'';
 return '<details class="lp-signal"><summary>Signal marker · '+src.length+' source'+(src.length===1?'':'s')+'</summary>'
  +'<p class="lp-signal-note">Candidate signal-to-fetter association. This is an interpretation of source text, not proof of causation. Raw sensory and emotional components are not yet separately represented in this record.</p>'
  +'<p class="lp-signal-qualium"><b>Qualium orientation of distortion:</b> not yet captured for this association. It is not inferred from the node descriptor or inward/outward charge grouping.</p>'
  +nerve+'<ol class="lp-signal-sources">'+src.map(function(s){
   return '<li><span class="lp-signal-state">'+(s.status==='confirmed'?'User confirmed':'Inferred candidate')+'</span>'
    +(s.at?'<time datetime="'+esc(s.at)+'">'+esc(s.at)+'</time>':'')
    +'<blockquote>'+esc(s.text||'(source text unavailable)')+'</blockquote></li>';
  }).join('')+'</ol></details>';}

function loopHtml(r,where){
 if(!r||r.unread)return '';
 var p=(typeof CURP!=='undefined')?CURP:null;
 var L=loopOf(p); if(!L)return '';
 /* two halves: the counts, the one Next and what was turned down or not
    done on one side, and the patterns with their chains on the other. On
    the rail and on a phone the halves stack; on Summary they stand side by
    side, so the list is not squeezed into four narrow columns. */
 var a='<div class="lp-figs">'+lpFig('confirmed','Confirmed',L.confirmed)+lpFig('unanswered','Unanswered',L.unanswered)
  +lpFig('declined','Declined',L.declined.length)+lpFig('practised','Practised',L.practice.events)+'</div>';
 var b='';
 if(!L.patterns.length){
  b+='<p class="lp-note">Nothing read yet, so no '+unp('pattern')+' is traced. Write what happened and each '
   +'pattern lands here with the words that placed it.</p>';}
 else{
  /* THE ONE NEXT, because it is the one thing on the block a person can
     press, and it names the pattern it acts on */
  if(L.next)a+='<div class="lp-next"><span class="lp-cl">Next</span>'
   +'<span class="lp-nx">'+esc(L.next.name)+' came '+unp('from your words')+' and has no line opened yet.</span>'
   +'<button type="button" class="btn lp-go" data-lprel="'+L.next.address+'">Run a release</button></div>';
  var show=LP.all?L.patterns:L.patterns.slice(0,LOOP_SHOW);
  b+='<div class="lp-list">'+show.map(lpRow).join('')+'</div>';
  if(L.more)b+='<button type="button" class="btn lp-all" data-lpall="1" aria-expanded="'+(LP.all?'true':'false')+'">'
   +(LP.all?'Show the first '+LOOP_SHOW:'Show all '+L.patterns.length)+'</button>';}
 if(L.declined.length)a+='<div class="lp-dec"><span class="lp-cl">'+unp('declined','Declined')+'</span><ul>'
  +L.declined.map(function(d){
   var what=d.patterns.length?d.patterns.join(', '):'no named pattern';
   return '<li>A '+esc(d.cls||'')+' practice for '+esc(what)+'. '
    +(d.why?esc(d.why):'No reason was recorded.')+'</li>';}).join('')+'</ul></div>';
 if(L.misses.length)a+='<div class="lp-dec"><span class="lp-cl">'+unp('not done','Not done')+'</span><ul>'
  +L.misses.map(function(m){
   return '<li>A ritual came due '+lpPlural(m.run,'time','times in a row')+' and was not marked done. '
    +'Change when it runs or how long it takes.</li>';}).join('')+'</ul></div>';
 return '<div class="lp lp-'+(where||'rail')+'"><div class="lp-a">'+a+'</div><div class="lp-b">'+b+'</div></div>';}

/* SUMMARY'S ZONE. One call from sumFull, on a line of its own. The heading
   is written here with the zone classes Summary already styles, so nothing in
   ui/summary.js has to learn this block's icon. */
var LP_IC='<circle cx="6" cy="6" r="2.6"/><circle cx="18" cy="12" r="2.6"/><circle cx="6" cy="18" r="2.6"/>'
 +'<path d="M8.4 7.2l7.2 3.6M15.6 13.2l-7.2 3.6"/>';
/* Local recorded-goal evidence, on explicit selection only. The engine owns
   all attribution, time windows and classification. No provider, new score,
   persistent selection, automatic goal choice or write. */
function lpGoalHtml(p){
 var goals=p&&p.practice&&p.practice.goals;
 if(!Array.isArray(goals)||!goals.length)return '';
 var options=goals.filter(function(g){return g&&typeof g.id==='string'&&typeof g.title==='string';});
 if(!options.length)return '';
 return '<details class="lp-goal" data-lpgoalwho="'+esc(lpWho())+'"><summary>Recorded goal evidence</summary>'
  +'<label for="lpgoalsel">Choose a recorded goal</label> <select id="lpgoalsel" data-lpgoalsel><option value="">Choose a goal</option>'
  +options.map(function(g){return '<option value="'+esc(g.id)+'">'+esc(g.title)+'</option>';}).join('')+'</select>'
  +' <button type="button" class="btn" data-lpgoalread>Read evidence</button>'
  +'<div class="lp-note" data-lpgoalout aria-live="polite"></div></details>';}
function lpGoalLines(p,id,asOf){
 if(!p||!p.practice||typeof practiceLongitudinalRead!=='function'||!id)return [];
 var v=practiceLongitudinalRead(p.practice,id,asOf);
 if(!v||!v.ok)return [];
 return ['Recorded evidence only, through '+v.asOf.slice(0,10)+'. Windows overlap; do not add them.']
  .concat(v.windows.map(function(w){
   var f=w.fidelity,d=w.dimensions;
   return 'Previous '+w.days+' days: '+f.completed+' recorded completed, '+f.missed+' recorded missed; '
    +d.internal.length+' internal, '+d.behavioral.length+' behavioral, '+d.contextual.length+' contextual, '+d.outcome.length+' outcome evidence rows; '
    +w.negativeEvidence.length+' negative evidence rows, '+w.verificationEvidenceRefs.length+' release verification rows, '
    +w.reportedOutcomes.length+' reported outcomes; '
    +w.changeSignals.length+' recorded direction signals, '+w.contextSignals.length+' comparable-context signals, '
    +w.replacementSignals.length+' paired replacement candidates. Integration and causation not assessed.';
  }));}
function lpGoalClick(b){
 var h=b.closest('[data-lpgoalwho]');
 if(!h||!h.isConnected||h.getAttribute('data-lpgoalwho')!==lpWho())return;
 var s=h.querySelector('[data-lpgoalsel]'), out=h.querySelector('[data-lpgoalout]');
 if(!s||!out)return;
 out.textContent='';
 var p=(typeof CURP!=='undefined')?CURP:null, lines=[];
 try{lines=lpGoalLines(p,s.value,new Date().toISOString());}catch(e){lines=[];}
 if(!lines.length)lines=['No readable goal evidence selected.'];
 lines.forEach(function(line){var row=document.createElement('p');row.textContent=line;out.appendChild(row);});
}

function sumLoopSlot(r){
 var body=loopHtml(r,'sum'); if(!body)return '';
 return '<section id="sumloop" class="sg-z sg-loop" data-slot="loop" data-grp="loop" aria-labelledby="sg-h-loop">'
  +'<h2 class="sg-zh" id="sg-h-loop"><svg class="sg-ic" viewBox="0 0 24 24" aria-hidden="true">'+LP_IC+'</svg>'
  +'<span>Your patterns</span></h2>'+body+lpGoalHtml((typeof CURP!=='undefined')?CURP:null)+'</section>';}

/* THE FIELD'S SIDE COLUMN CAME OFF, 14 November, his words: "I'm not quite
   certain what that does or what it's for." loopPaint painted #loopside, the
   rail's own copy of this block, and #loopside's whole section (body.html,
   data-sec="loop") came off with it. Summary's own zone is a different
   component, sumLoopSlot above, read through sumRender, so it is untouched:
   one component kept two homes and this is the one that is gone. */

function loopRepaint(){
 if(document.body.classList.contains('tab-summary')&&typeof sumRender==='function')sumRender();}

/* WIRED ONCE, on the document, so both homes answer the same way and neither
   host's own click handler has to know this block exists. */
function loopWire(){
 if(LP.wired)return; LP.wired=true;
 document.addEventListener('toggle',function(ev){var d=ev.target;
  /* the record is read off the row, never off CURP at the time the event
     arrives, because the toggle is queued and the record may have moved */
  if(d&&d.getAttribute&&d.getAttribute('data-lpk'))
   lpOpen(d.getAttribute('data-lpw')||lpWho())[d.getAttribute('data-lpk')]=d.open;},true);
 document.addEventListener('change',function(ev){
  var s=ev.target&&ev.target.closest?ev.target.closest('[data-lpgoalsel]'):null;
  if(s){var h=s.closest('[data-lpgoalwho]'),out=h&&h.querySelector('[data-lpgoalout]');if(out)out.textContent='';}
 });
 document.addEventListener('click',function(ev){
  var b=ev.target&&ev.target.closest?ev.target.closest('[data-lprel],[data-lpall],[data-lpgoalread]'):null;
  if(!b)return;
  if(b.hasAttribute('data-lpgoalread')){lpGoalClick(b);return;}
  if(b.hasAttribute('data-lpall')){LP.all=!LP.all; loopRepaint(); return;}
  var n=+b.getAttribute('data-lprel');
  if(!isNaN(n)&&typeof relPick==='function')relPick([n]);});}
/* CALLED HERE NOW, 14 November. loopWire used to be called from loopPaint,
   the Field rail's own painter, which left with that rail: nothing called
   it after, so Summary's Next and Show all pressed and did nothing, found
   by tests/loopui.js after the rail came off. Wired once at load instead,
   the way ui/sound.js wires atmWire the same way: idempotent on LP.wired,
   on the document, so it serves Summary's zone whether or not the Field's
   rail still exists. */
loopWire();
