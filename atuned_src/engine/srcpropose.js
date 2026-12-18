/* ============================================================
   THE TRACE PROPOSAL, READ ONLY. CQX build queue item 6, 18 December
   (WHATS-RUNNING.md, "CQX master research document (R009)").

   WHAT HE ASKED FOR. DECISIONS.md, "CQX at full discernment", question 4,
   answered on the call: the engine may name a candidate pattern to the
   person as a question, "is that it, yes or no", so the two of them can
   triangulate. The same entry names the path: evidence.js already carries a
   candidate, confirmed, rejected flow for exactly this shape, so Source AI's
   speech is wired to that flow rather than to a second one.

   WHAT THIS IS. One pure reader, srcTraceProposal. It takes the evidence
   ledger for the entry being written (evLedger) and the record's trace graph
   read with the reading handed in (traceFromRecord(p, intents, reading)), and
   returns the one saboteur the graph places at the seat the person is talking
   about now, wearing an evidence state. A caller can read it. Nothing in it
   can write.

   WHAT IT NEVER TOUCHES, and why that is the whole item. The review's top
   risk was a rejected guess coming back through the live model, and the
   standing rule since October is that the model writes Source AI's sentences
   and never CQ, DQ or a saboteur result (DECISIONS.md, "The team's answer,
   same day"). So this reads two plain objects it is handed and returns a
   third. It calls no traceApply, adds no node or edge, sets no law, moves no
   charge and keeps nothing on the record. tests/cqx.js holds the graph, the
   ledger and compute()'s figures byte for byte across a call, and refuses a
   writer by name in this file's source.

   WHY THE SEAT, AND WHY THE SABOTEUR. The ledger's claims are seats (K2BAND
   keys) and the graph's addresses carry the seat they sit at, so the seat is
   the one join both already hold; nothing here maps a word to an address a
   second time. The saboteur is the first rung over an address (TRACE_CHAIN),
   the nearest the reading comes to the person's own words. A complex or a
   hyper-complex is a pattern of patterns, and offering one before the person
   has answered about the rung under it would be naming from the definition
   down, which is the opposite of his "behavior, not definitions".

   THE ORDER, BEHAVIOUR FIRST. Among the saboteurs with a part at that seat,
   one whose part address a committed story of the person's own already
   supports comes first, because their words reached it; then the reading's
   own weight; then the name, so the answer is a property of the record and
   never of key order.

   WHEN THERE IS NOTHING TO OFFER, IT SAYS WHY. No live thread, a thread the
   person turned down (rejected and corrected never become the thread,
   evThread), an earlier entry's no carried onto this one (evCarried, CQX item
   1, which sets the claim's state, so the switch on that item's scope is
   honoured here without a second copy of it), a graph read with no reading,
   or no saboteur at that seat. Each is a held row with a reason, never a
   silent null.

   THE PERSON'S ANSWER ABOUT THE PATTERN. o.verdicts is page memory, [{key, v}]
   in the order given, the same four answers and the same arrows (EV_VERDICT,
   EV_MOVES) a seat's claim takes, so a pattern moves candidate to confirmed,
   rejected, corrected or unknown by the person's word only. A no, a
   correction or an unsure holds that pattern for the rest of the list, and
   the next saboteur at the same seat may be offered, which is the
   triangulation he described. o.asked is the keys already put to the person:
   an asked pattern with no answer is not offered again, the same "never
   pressed twice" point 16 of srcVetLine already keeps.

   WHAT IS NOT BUILT, said rather than papered over. No sentence is composed
   here. Point 17 of srcVetLine (engine/qcheck.js) still holds any line that
   names a saboteur the person has not named, and the spec for the question
   form that replaces it is open in DECISIONS.md. Until that lands a caller can
   read a proposal and no line may yet say it. Nothing stores a pattern
   verdict either: a stored answer is a new persisted field, and the review
   ruled schema changes additive and named, so that is the next pass's call.

   THE ENGINE MAY NOT TOUCH THE HOST, and this file does not.
   ============================================================ */
var SRC_PROPOSE_RUNG='saboteur';
function srcTraceProposal(ledger,graph,o){
 o=o||{};
 var out={proposal:null, held:[], seat:null, why:null};
 if(!ledger||typeof ledger!=='object'||!ledger.claims){out.why='there is no ledger to read'; return out;}
 var seat=ledger.thread;
 if(!seat){out.why='nothing in this entry is a live thread'; return out;}
 out.seat=seat;
 var claim=ledger.claims[seat];
 if(!claim||EV_PERSON.indexOf(claim.state)>=0&&claim.state!=='confirmed'){
  out.why='the person has answered this seat, and only a yes leaves it open to a pattern';
  return out;}
 if(!traceIsGraph(graph)){out.why='there is no graph to read'; return out;}
 var band=K2BAND[seat];
 /* the addresses at the seat, and which of them a committed story supports */
 var at={}, told={};
 graph.nodes.forEach(function(n){
  if(n&&n.type==='pattern'&&/^[0-9]+$/.test(String(n.id))&&n.seat===band)at['pattern:'+n.id]=1;});
 graph.edges.forEach(function(e){
  if(e&&e.edge==='supports'&&String(e.from).indexOf('story:')===0&&at[e.to])told[e.to]=1;});
 /* the rungs those addresses are parts of */
 var rung={};
 graph.edges.forEach(function(e){
  if(!e||e.edge!=='supports'||!at[e.from])return;
  var s=traceSplit(e.to); if(s.type!==SRC_PROPOSE_RUNG)return;
  var r=rung[e.to]=rung[e.to]||{key:e.to, type:s.type, id:s.id, via:[], told:false, w:null};
  if(r.via.indexOf(e.from)<0)r.via.push(e.from);
  if(told[e.from])r.told=true;});
 graph.nodes.forEach(function(n){var k=n&&traceKey(n.type,n.id);
  if(k&&rung[k])rung[k].w=typeof n.w==='number'&&isFinite(n.w)?n.w:null;});
 var list=Object.keys(rung).map(function(k){return rung[k];});
 if(!list.length){
  out.why=graph.nodes.some(function(n){return n&&n.type===SRC_PROPOSE_RUNG;})
   ?'no '+SRC_PROPOSE_RUNG+' in the reading has a part at the '+band
   :'the graph was read with no reading, so it holds no '+SRC_PROPOSE_RUNG;
  return out;}
 list.sort(function(a,b){
  return (b.told-a.told)||((b.w||0)-(a.w||0))||(a.key<b.key?-1:a.key>b.key?1:0);});
 /* the person's answers about a pattern, last one wins, by the arrows */
 var state={};
 (Array.isArray(o.verdicts)?o.verdicts:[]).forEach(function(v){
  if(!v||!rung[v.key]||!EV_VERDICT.hasOwnProperty(v.v))return;
  var from=state[v.key]||'candidate', to=EV_VERDICT[v.v];
  if(from===to||evCan(from,to))state[v.key]=to;});
 var asked=Array.isArray(o.asked)?o.asked:[];
 list.forEach(function(r){
  var st=state[r.key]||'candidate';
  if(out.proposal)return;
  if(st==='rejected'||st==='corrected'||st==='unknown'){
   out.held.push({key:r.key, state:st, why:evWhy({},st)}); return;}
  if(st==='candidate'&&asked.indexOf(r.key)>=0){
   out.held.push({key:r.key, state:st, why:'already asked in this entry, and never pressed twice'}); return;}
  out.proposal={key:r.key, type:r.type, id:r.id, seat:seat, band:band, state:st,
   trace:evTraceSrc(st), ask:st==='candidate', via:r.via.slice().sort(),
   evidence:(claim.ev||[]).slice(), told:r.told, w:r.w,
   why:r.told?'a story of yours already reached this '+SRC_PROPOSE_RUNG+' at the '+band
    :'the reading places this '+SRC_PROPOSE_RUNG+' at the '+band+', where this entry is'};});
 if(!out.proposal)out.why='every '+SRC_PROPOSE_RUNG+' at the '+band+' is answered or already asked';
 return out;}
