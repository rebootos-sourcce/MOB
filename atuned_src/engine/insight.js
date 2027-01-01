/* ============================================================
   THE INSIGHT READING. 18 November, the owner's words, on the right rail:
   "Whatever I select, it should give me source AI's reading of the cascade
   of that information, how it flows through me, and what the appropriate
   actions are." And: "The insight panel will always show 3 paragraphs with
   dots for more information that you can select and click through."

   WHAT THIS IS. One pure function, insightRead(sel, r, g, o). It takes what
   was selected, the reading compute() made, the trace graph when there is
   one, and a few facts only the host knows (is the safety check on, which
   addresses have already been released, how the avatar ranks them), and it
   returns four registers, one a page (THE FOUR REGISTERS, below; until 20
   November it was three paragraphs a page). No language model: every clause is a
   fixed template plus a named record field or a computed figure, and a slot
   with no data is dropped or said as one short gap sentence. It is never
   filled by invention. 17 November, his words: "the insight panel is source
   ai's translation of whats selected."

   THE SEGMENT SHAPE IS THE POINT. A paragraph is a list of segments, and a
   segment is {t, text, src, kind, speak}, plus fig (the percents it prints,
   each with the registry kind and the value they were read from) and q (the
   words it quotes). src is a list of dotted paths that insightResolve can
   walk back to the field the clause came from. That is what the CQ 10 law
   monitor needs in order to check a Source AI sentence, and it is the seam an
   audio button can speak from, character for character: the screen and the
   voice render from one list, and nobody ever runs a pattern over HTML.

     kind   model  the product's own map, true by construction
            mine   a fact read off this person's record
            quote  the person's own words (none are quoted yet: every
                   imprint the sniffer places is inferred, and an inferred
                   imprint is never quoted at an address)
            book   a library line, quoted, its source on hover
            offer  an action the product can actually run
            gap    what is missing, said once and short
     speak  false on any segment holding a percent or a body place, the same
            line the voice branch already holds

   WHAT IT MAY NEVER SAY. A percent is fmtPct of the field it names and never
   a decimal. A body place is the map's, never claimed as the person's. A
   graph edge is a registration and never a cause. An offer says is
   available, you can or if you want, and never should, must, need to or
   have to. No identity sentence: a pattern is something you run. No word of
   the clinical register (HCXCARD sub, impact and behavior are never printed).
   When the safety check holds, the third paragraph is the safety line and
   nothing else is offered.

   leaves() and patFam() moved here from ui/component.js unchanged, because
   the composer needs them and the engine may not read a renderer. The names
   did not change, so every caller still finds them.
   ============================================================ */

/* every address a pattern is built on, once each */
function leaves(o){if(!o||!o.parts)return o?[o]:[];
 var a=[],sn={};(function dig(x){if(x.parts)x.parts.forEach(dig);
  else if(!sn[x.i]){sn[x.i]=1;a.push(x);}})(o);return a;}
/* THE SEAT A PATTERN'S CHARGE SITS IN, 27 November. His words on the live
   rail: "the insight panel has red, but there's nothing in it that's red."
   The rail coloured a pattern by its first address, (leaves(o)[0]).b, and the
   first address is the lowest numbered one, which is a Root address whenever
   the pattern touches Root at all, because the Root addresses are numbered
   first. So a pattern drew Root's red when Root held a sliver of it (Gordon's
   Micromanager + Solar Striker: one Root address, eight Solar, painted red),
   or none of it (an overshot pattern carries no held charge at its addresses
   and still painted red). The same first-is-dominant default the face's
   centre glow had (ui/srcface.js, DOM=-1). This answers the seat carrying the
   most charge over the pattern's own addresses, summed by seat, and null when
   none of them carries any: a pattern with no charge has no seat colour to
   claim, and the caller draws it neutral, never Root. */
function patSeat(o){
 var by={},best=null,bv=0;
 /* a field anchor counts at the seat it extends (FIELD_SEAT, core.js), 11
    December, so a field cluster is coloured at the crown or the root */
 leaves(o).forEach(function(n){var v=+n.sq||0, b=n&&(FIELD_SEAT[n.b]||n.b); if(b&&v>0)by[b]=(by[b]||0)+v;});
 BANDS.forEach(function(b){if((by[b]||0)>bv){bv=by[b];best=b;}});
 return best;}
/* THE FAMILY A PATTERN BELONGS TO, AND ITS RECORD. 4 November, his live
   reaction to the pattern drill: the words must come "from the records", and
   "built from 5 held addresses" is "a big no". A saboteur and a complex name
   their family in hcx, a hyper complex is its family; the record is HCX_LIB's
   d, the line that already prints on every hover of a hyper complex. An
   overshoot family has no row there, and its sentence is the one compute()
   gives the same family (engine/compute.js, FAMS), read the same way here
   off FAM_POLE so the two cannot word it differently. */
function patFam(o){
 var nm=!o?'':o.kind==='hy'?o.nm:(o.hcx||''); if(!nm)return null;
 var h=HCX_LIB.filter(function(x){return x.nm===nm;})[0];
 if(h)return {nm:nm,d:h.d};
 var base=Object.keys(FAM_POLE).filter(function(k){return FAM_POLE[k]===nm;})[0];
 return base?{nm:nm,d:'the fix for '+base.toLowerCase()+', done past the point where it helps'}:null;}

/* ---------- the words ---------- */
var INS_WORD={sab:'saboteur',cx:'complex',hy:'hyper complex',sup:'super complex'};
var INS_CAP={sab:'Saboteur',cx:'Complex',hy:'Hyper complex',sup:'Super complex',fet:'Child emotion',
 addr:'Address',dom:'Blueprint domain',arch:'Archetype',mask:'Mask',law:'Law',seat:'Point',core:'Core',
 path:'Compass',bal:'Balance',atom:'Imprint',gates:'Gates',pole:'Pole'};
var INS_LIST={sab:'sabs',cx:'cxs',hy:'hys',sup:'sups'};
var INS_UP={sab:'cx',cx:'hy',hy:'sup'};
/* THE FOUR REGISTERS, one a page. OVERRIDDEN, 20 November, his words on this
   rail: "I want to be able to cycle through the depth of the insight... from
   what it is and how it works down to the behavior, down to the mechanic...
   not compressed insight on one page." 18 November's "always show 3
   paragraphs" put all of it on one page under Where it sits, How it runs and
   What to do, and the dots paged sideways into the next record. The dots now
   page down through one selection, in his order, and the run-in header of
   each page is the register's name, a label and never data. The first three
   are the three paragraphs that were already written, the fourth is the
   chain they used to fold into the first: what it is built from and what it
   feeds. */
var INS_HEAD=['What it is.','How it works.','The behaviour.','The mechanic.','The inversion.'];
var INS_REG=['what','how','behaviour','mechanic','inversion'];
var INS_REG_NAME=['What it is','How it works','The behaviour','The mechanic','The inversion'];
/* A CHILD EMOTION READS IN HIS THREE SECTIONS, rule 304, 21 December: "start with the positive and the
   negative... describe what it is, what lives at that address, and how both poles work." Same keys, so the
   pager, the voice and the conversation need nothing new; a fet names two of them its own way. */
var INS_FET_NAME={what:'What it is',how:'What lives at this address',inversion:'How both poles work'};
/* THE LAYERS, 25 December, OVERRIDING the 20 November order for a pattern and an address. His words: "you basically just
   said 2 sentences that I have no fucking clues what you're talking about... a humanness and a connectedness and kind of a
   peeling back the onion layers... The person needs to be able to see themselves, not through the celestial lens... They
   need to understand how the fundamentals operate through them. And as they unpeel, we start to show them more of the
   bigger picture." Five layers here and a sixth, the birth sky, on the Avatar page, most human first:

     behaviour  In your day              what they wrote, then what the habit does in a day, no name and no term
     how        How it works in you      what it gives for a moment, what it costs, the feeling under it
     what       Its name                 the name, for something they have just seen
     inversion  The other side           what is there when it lets go
     mechanic   The bigger picture       every part and every path, the terms and the figures

   The register keys did not move, so the pager, the voice and the conversation still find each by its key. A law, a point,
   a domain and the rest are the wide lens themselves and keep what, how, behaviour, mechanic, inversion. */
var INS_LAYER=[2,1,0,4,3];
var INS_LAYER_NAME=['Its name','How it works in you','In your day','The bigger picture','The other side'];
function insLayered(sel){return !!sel&&(!!INS_LIST[sel.kind]||sel.kind==='addr');}
function insRegNameFor(sel,j){var k=INS_REG[j];return insLayered(sel)?INS_LAYER_NAME[j]:sel&&sel.kind==='fet'&&INS_FET_NAME[k]?INS_FET_NAME[k]:INS_REG_NAME[j];}
function insHeadFor(sel,j){return insRegNameFor(sel,j)+'.';}
var INS_BODYWORD=/\b(plexus|nerves?|ganglion|branches)\b/i;
/* the register ceilings. A page holds one register now, so 210 is no longer a
   sum across three: each ceiling keeps one register to a screen at 390, and
   the chain that moved out of the first is the fourth's own 70.

   A FIFTH REGISTER, THE INVERSION, 4 December. The owner's brief of that day
   (docs/briefs/insight-panel-v2-2026-12-04.md, R07, R26): "Preserve the four;
   add a fifth dedicated Inversion/Reclamation page." What it says is only
   what the engine already reads as an opposite: a child emotion's opp, a
   saboteur card's a and op, a hyper complex card's inverseName and
   inverseDefinition, and the opposite's installed percent. It speaks of
   capacity a release may make room for, as potential and never a promise,
   and never as a stand in for care. A selection with no opposite on file
   gets one honest line saying so. The name is the team's pick, flagged in
   DECISIONS.md. Its ceiling is 90, the longest, because a card's own
   sentence is quoted whole, and a register that still runs past the screen
   continues on the next page (ui/insightui.js), it is never cut. */
/* THE BEHAVIOUR CEILING ROSE FROM 60 TO 70, 6 December, the owner's
   executive handshake R03 (TECHNICAL_DESIGN.md section 1): the behaviour
   register was a release offer and a step, and an offer fits in 60 words.
   It now carries what the pattern can look like in a day, read off the
   card's own lived behaviour line, and the offer follows it as one short
   line, so it takes the same room what and how already had. The fifth
   stays 90 for the reason above. */
var INS_MAX=[70,70,70,70,90];
var INS_BAN=/\b(should|must|need to|needs to|have to|has to)\b/i;
/* what a person sees on hover over a book line: where it came from, in words */
var INS_SRC_WORDS={SABDEF:'the saboteur record',SABCARD:'the saboteur card',HCX_LIB:'the hyper complex record',
 HCXCARD:'the hyper complex card',CHILD:'the child emotion table',AFFIRM:'the affirmation table',
 CHALLENGE:'the daily challenge table',DOMDEF:'the domain record',APC:'the point record',HARM:'the law record',
 ARCH:'the archetype record',MASKS:'the mask record',NODES:'the address table',FAM_POLE:'the family table',
 CRISIS_SAY:'the safety line',ACT_ADDR:'the act table',ACT_CHILD:'the act table',ACT_SAB:'the act table',
 ACT_CX:'the act table',ACT_HYPER:'the act table',DESCENT:'the way down record',VERP:'the Laws of Action record',TIER_BY:'the coherence word record'};

/* ---------- small helpers ---------- */
function insArt(w){return /^[aeiou]/i.test(w)?'an':'a';}
function insCap1(s){s=String(s||'');return s.charAt(0).toUpperCase()+s.slice(1);}
function insLow1(s){s=String(s||'');return s.charAt(0).toLowerCase()+s.slice(1);}
function insWords(s){var t=String(s||'').trim();return t?t.split(/\s+/).length:0;}
function insSeat(b){return b==='3rd Eye'?'3rd eye':String(b||'').toLowerCase();}
/* WHERE A CHILD EMOTION SITS, as a phrase that carries its own preposition. The
   table names six of them as places ('Cardiac plexus') and three as regions or
   a direction ('Below the heart', 'Prefrontal and dermis'), and 'at the below
   the heart' came out of a reading, found by looking at it. A direction stands
   alone, and a pair of regions says what it is a region of. */
function insAtPlace(a){
 var s=String(a||'').toLowerCase();
 if(/^(below|above|behind|under|beside)\b/.test(s))return s;
 return 'at the '+s.replace(/^(prefrontal|sacral) and /,'$1 region and ');}
/* WHERE AN ADDRESS SITS. A somatic address is seated at a named real
   structure (a nerve or plexus below the neck, mostly brain tissue in the
   head, nodes.js header) and says so. The four field anchors have none (their nerve is null) and sit
   above or below the body, which a scan of every reading found as 'at the
   null'. */
function insNodeAt(n){
 if(n&&n.n)return 'at the '+String(n.n).toLowerCase();
 return /below/i.test(String(n&&n.b))?'below the body':'above the body';}
function insBase(o){return traceSummaryBase(o.nm);}
function insFirst(s){var t=String(s||'').trim(), m=/^(.*?[.!?])(\s|$)/.exec(t);return m?m[1]:t;}
function insFind(r,kind,nm){return (r[INS_LIST[kind]]||[]).filter(function(x){return x.nm===nm;})[0]||null;}
/* HOW SEVERAL ADDRESSES WORK TOGETHER, 5 December, TASKS.md SI3: "press
   several and it tells you about each, and then how they work through you
   together", whose own note says the engine already builds this, since
   compute() pairs saboteurs into complexes, complexes into hyper complexes
   and those into super complexes. Nothing asked it. The Imprints page read
   only the newest pill pressed, so two pills from one saboteur read as two
   unrelated addresses, one after the other, and the pattern they make
   together was never named.

   So this asks the reading the one question: of the patterns it already
   built, which one holds the most of these addresses, at least two. Most
   held first, because a complex that holds all three picks says more about
   the three than a saboteur that holds two of them. Then the lowest rung,
   because a saboteur that holds both picks is the nearest true answer and
   the super complex above it holds them only by holding everything. Then
   the heavier, the order the reading itself ranks by. Null when no pattern
   holds two: a selection the reading never joined is not joined here,
   which is the rule the Chain keeps (it never claims a relationship
   compute() did not build). */
var INS_RUNG=['sab','cx','hy','sup'];
function insTogether(r,ids){
 if(!r||r.unread)return null;
 var want={}, n=0;
 (ids||[]).forEach(function(i){if(BY[i]&&!want[i]){want[i]=1;n++;}});
 if(n<2)return null;
 var best=null;
 INS_RUNG.forEach(function(kind,rung){
  (r[INS_LIST[kind]]||[]).forEach(function(p){
   var held=leaves(p).filter(function(x){return want[x.i];}).map(function(x){return x.i;});
   if(held.length<2)return;
   var c={kind:kind,nm:p.nm,ids:held,rung:rung,w:+p.w||0};
   if(!best||c.ids.length>best.ids.length
    ||(c.ids.length===best.ids.length&&(c.rung<best.rung||(c.rung===best.rung&&c.w>best.w))))best=c;});});
 return best?{kind:best.kind,nm:best.nm,ids:best.ids}:null;}
function insUp(o,r){
 var up=INS_UP[o.kind]; if(!up)return null;
 return (r[INS_LIST[up]]||[]).filter(function(p){
  return (p.parts||[]).some(function(c){return c.kind===o.kind&&c.nm===o.nm;});})[0]||null;}
/* the heaviest first, ties kept in the order the reading gave them */
function insByW(list){return (list||[]).map(function(x,j){return {x:x,j:j};})
 .sort(function(a,b){return (b.x.w-a.x.w)||(a.j-b.j);}).map(function(z){return z.x;});}
function insBySq(list){return (list||[]).map(function(x,j){return {x:x,j:j};})
 .sort(function(a,b){return ((+b.x.sq||0)-(+a.x.sq||0))||(a.j-b.j);}).map(function(z){return z.x;});}
/* the child emotions a selection runs on, heaviest held first */
function insFets(o){
 var seen={}; leaves(o).forEach(function(n){if(n.cf)seen[n.cf]=1;});
 return CHILD.filter(function(c){return seen[c.nm];})
  .sort(function(a,b){return (S.charge[b.nm]||0)-(S.charge[a.nm]||0);});}
/* a list said in words: a, b and c */
function insAnd(a){
 if(a.length<2)return a.join('');
 return a.slice(0,-1).join(', ')+' and '+a[a.length-1];}
/* insAtPct, the name with its percent, went on 6 December with the last
   sentence that printed a figure inside a name list (R03, insTech) */
function insHeld(kind,v){return fmtPct(kind,v)!==PCT_DASH;}
/* the segment, one clause. fig lists the percents it prints, each as
   [registry kind, value], so a test can read the figure back off its field */
/* TECH, 6 December, the owner's executive handshake R03, its measurement
   placement decision: "no model-generated weight/charge/CQ/installed
   percentage in narrative text outside Mechanics". Until that day a reading
   led with "Control Freak is a saboteur, at 82%" and "It runs on Anger held
   at 82%", so the person was read a meter and not a meaning, and the voice,
   which never says a percent, said almost nothing of the mechanic at all:
   measured on Lance 15, the spoken lead for a saboteur was "Each step is a
   registration the reading made, not a cause." and nothing else, because
   every sentence that named a part carried a figure. A figure now rides in
   its own segment, tech, on the mechanic page only, and the sentence that
   names the same parts is written without it so it can be spoken. tech is
   never spoken and sits outside the register's word ceiling (insPack): it
   is a technical display, and a register too long for one screen continues
   on the next one (ui/insightui.js, insPaginate), it is never cut.
   HUSH is a segment that holds the person's own words. It is never spoken,
   because the voice is a server off the device and a journal is the one
   thing the privacy ruling keeps on it (DECISIONS.md, Privacy and the
   snippet). */
function insSeg(text,src,kind,x){
 x=x||{};
 /* SeaQ says what a pattern does and never an illness name (engine/illsay.js); quoted words are insOk's */
 if(!x.q&&kind!=='quote')text=illPlain(text);
 var g={t:'text',text:text,src:(src instanceof Array)?src:[src],kind:kind||'model',
  speak:!(/%/.test(text)||x.place||x.tech||x.hush)};
 if(x.fig)g.fig=x.fig;
 if(x.q)g.q=x.q;
 if(x.plain)g.plain=true;
 if(x.tech)g.tech=true;
 return g;}
/* a book line, quoted, with the exact quoted words kept apart for the check */
function insBook(lead,q,src,tail,place){
 /* a line that already ends on a stop takes no second one */
 if(tail==='.'&&/[.!?]$/.test(q))tail='';
 return insSeg(lead+'“'+q+'”'+(tail||''),src,'book',{q:q,place:!!place});}
/* a record line said straight, with no quotation marks and no "the record says": the card's own words are already written to
   the person. q keeps them exact for the check and plain says the marks are left off on purpose. */
function insPlain(lead,q,src,x){return insSeg(lead+q,src,'book',Object.assign({q:q,plain:true},x||{}));}
/* A CARD'S DAY IN THREE: what happens, what it gives for a moment, what it costs, and the question it ends on. Every card is
   written in that order (engine/data/sabcard.js), so each is a cut of the card's own words and nothing is added. The two
   cards with no "For a moment" give what happens and what it costs. */
function insScene(key){
 var c=key?SABCARD[key]:null; if(!c||typeof c.h!=='string'||!c.h)return null;
 var at=c.h.indexOf('Reflection:'), t=(at<0?c.h:c.h.slice(0,at)).trim(), ask=at<0?'':c.h.slice(at+11).trim();
 /* one question at a time: the cards that ask two are cut at the join */
 ask=ask.replace(/,? (?:and|or) (?:what|how|when|where|which|do|does|are|is)\b[\s\S]*$/,'').replace(/\?$/,'');
 var g=t.indexOf('For a moment'), k=g<0?t.length:t.indexOf(' Then ',g);
 if(g>0)return {day:t.slice(0,g).trim(),gives:t.slice(g,k<0?t.length:k).trim(),costs:k<0?'':t.slice(k).trim(),ask:ask};
 var m=/^([\s\S]*[.!?])\s+([^.!?]*[.!?])$/.exec(t);
 return {day:m?m[1]:t,gives:'',costs:m?m[2]:'',ask:ask};}
/* A DAY FOR EACH OF THE NINE FEELINGS, 25 December, for a person no named habit runs in, and for a good thing that has run
   past the point where it helps. day is what holding it can look like, costs is what it takes, ask is a question left with
   the person, and side is a day with the opposite there, and long is the opposite with too much of it. Always offered, never said as a fact about them, and
   never a place in the body: a person says where, SeaQ asks. */
var INS_FEEL={
 Fear:{day:'You check the door, the message, the plan, and then you check it again. You are ready for trouble on a quiet afternoon.',
  costs:'Being ready all the time is tiring, and a quiet day never gets to feel quiet.',
  ask:'What would you do with the next hour if nothing was about to go wrong?',
  side:'You check once, and then you sit down. The quiet afternoon gets to be quiet.',
  long:'You keep things safe, and the new thing waits one more week.'},
 Anger:{day:'Something is not right and you feel it before you say it. The words come out harder than you meant, or they stay in and go round all evening.',
  costs:'The thing you wanted changed is still there, and now you are tired too.',
  ask:'What did you want that you have not said plainly?',
  side:'You say the thing plainly the first time, and the evening is yours again.',
  long:'A thing that needed a firm word gets a quiet one.'},
 Shame:{day:'You go back over a thing you said and hear it worse each time. You go quiet, or you apologise before anybody asks.',
  costs:'People see less of you, and the part you hid never gets to be liked.',
  ask:'Who already knows this about you and stayed?',
  side:'You get a thing wrong, you put it right, and you stay at the table.',
  long:'You know what you are worth, and it gets harder to hear where you were wrong.'},
 Disgust:{day:'A thing is off and you cannot get past it. You clean it, correct it or step back from it.',
  costs:'The list of things you can be near gets shorter.',
  ask:'What could stay exactly as it is today?',
  side:'The thing stays a little off, and you stay near it anyway.',
  long:'You let a thing be, and then you let too much be.'},
 Apathy:{day:'The day is full and none of it interests you. You say later, and you go through the steps.',
  costs:'Things you used to like go by, and you do not reach for them.',
  ask:'What small thing could still catch your interest?',
  side:'One small thing catches your interest, and you follow it for ten minutes.',
  long:'You look for the next bright thing, and the dull job stays undone.'},
 Shock:{day:'Something landed before you were ready. You carry on, and part of you is still back there.',
  costs:'Small surprises land like big ones.',
  ask:'What happened that never got to be over?',
  side:'What happened is behind you, and you can feel the floor under your feet.',
  long:'Nothing seems to move you, and people stop bringing you their news.'},
 Sad:{day:'You miss something, and ordinary things bring it back. A song, an empty chair, a certain time of day.',
  costs:'You get through the day, and there is less of you left for what is in it.',
  ask:'Who could sit with you for ten minutes without fixing it?',
  side:'The song comes on, you miss them, and you sing it anyway.',
  long:'You find the bright side before anybody has finished telling you the sad one.'},
 Surprise:{day:'The phone rings and you jump. When a plan changes, you need a moment longer than other people do.',
  costs:'You keep a little back, in case there is more coming.',
  ask:'What change would you want to be told about early?',
  side:'The phone rings, and you pick it up.',
  long:'You are ready for everything, and nothing gets to delight you.'},
 Anticipation:{day:'You are already in next week. You run the talk before it happens, and then you run it again.',
  costs:'The meal in front of you goes by without you.',
  ask:'What is in front of you right now that needs nothing from you?',
  side:'Next week stays in next week, and you taste the meal.',
  long:'You are fully here today, and nobody has planned next month.'}};
/* a paragraph, packed to its ceiling. Each clause carries a priority, 0 is
   always kept, and clauses join in priority order until the ceiling is
   reached, then print in the order they were written. Nothing is cut in the
   middle of a clause. */
function insPack(h,clauses,max){
 var list=clauses.filter(function(c){return c&&c.s&&c.s.text;})
  .map(function(c,i){return {s:c.s,p:c.p||0,i:i};});
 var used=insWords(h), keep={};
 list.slice().sort(function(a,b){return (a.p-b.p)||(a.i-b.i);}).forEach(function(c){
  /* a technical figure is kept and not counted (insSeg, TECH), and so is a
     full scope list (insScopeSeg): every registered part and path is named
     however many there are, and a list that long must not crowd out the
     sentences that say what it means */
  if(c.s.tech||c.s.scope){keep[c.i]=1;return;}
  var w=insWords(c.s.text);
  if(c.p===0||used+w<=max){keep[c.i]=1;used+=w;}});
 return {h:h,segs:list.filter(function(c){return keep[c.i];}).map(function(c){return c.s;})};}
function insClause(s,p){return {s:s,p:p};}
/* a record line may not carry a word an offer is banned from using, so the
   clause is left out and the reading says less rather than something else */
function insOk(t){return t&&!illFind(t).length&&!INS_BAN.test(String(t))&&!/\u2014/.test(String(t));}

/* THE RELEASE THE READING MAY OFFER, one answer for the pill, the run glyph
   on a stack bar, and the third paragraph, so the three can never disagree.
   Never on an overshot pattern (ui/release.js: the opposite pushed past where
   it helps, so a release has nothing to work), never where no address holds
   charge, never on Entitlement (no child emotion is mapped to it, so
   relPick drops it), and the host adds the safety check and the plan lock.
   o.rank orders the addresses the way the release door will, o.released is
   the set of addresses already opened. */
function insightRelease(sel,r,o){
 o=o||{};
 var base={ok:false,ids:[],first:null,why:'none'}, list=[], opp='';
 if(!sel||!r||r.unread){base.why='unread';return base;}
 if(INS_LIST[sel.kind]){
  var p=insFind(r,sel.kind,sel.nm); if(!p){base.why='gone';return base;}
  if(p.over){base.why='over';return base;}
  list=leaves(p);}
 else if(sel.kind==='fet'){list=W.filter(function(n){return n.cf===sel.nm;});}
 else if(sel.kind==='addr'){var n0=BY[sel.i]; list=n0?[n0]:[];}
 else{base.why='kind';return base;}
 list=list.filter(function(n){return n.cf&&n.sq>=1;});
 if(!list.length){base.why='quiet';return base;}
 var rel=o.released||{};
 var ranked=(typeof o.rank==='function')?o.rank(list):insBySq(list);
 var fresh=ranked.filter(function(n){return !rel[n.i];});
 var first=(fresh[0]||ranked[0]);
 var c=CHILD.filter(function(x){return x.nm===first.cf;})[0];
 opp=c?c.opp:'';
 return {ok:true,ids:ranked.map(function(n){return n.i;}),first:{i:first.i,k:first.k,sq:first.sq,cf:first.cf,opp:opp,fresh:fresh.length>0},why:''};}

/* ============================================================
   THE MARKED SET AND THE PARTS, 4 December, slice B of the owner's brief
   (docs/briefs/insight-panel-v2-2026-12-04.md, R17 to R20).

   A person explores a pattern's parts by refocusing the reading on one, and
   separately marks any number of patterns and addresses for release without
   moving the reading. These are the pure halves of both:

   insMarkKey / insMarkSel   the one stable id a mark is kept under, and back.
                             It is insSelKey's own form: 'sab:Name', 'addr:12'.
   insKids                   the patterns and addresses registered directly
                             under a pattern, read off the reading's own
                             parts (compute() registers them) and never
                             inferred: the heaviest first. An address has none.
   insightReleaseSet         the addresses a marked set would release, each
                             one through insightRelease, the same resolver the
                             single selection uses, and each address once: a
                             parent and a child marked together never count an
                             address twice. A marked thing that cannot release
                             is named and left out, never silently dropped.
   ============================================================ */
function insMarkKey(sel){return insSelKey(sel);}
function insMarkSel(key){
 var t=String(key||''), m=/^addr:(\d+)$/.exec(t);
 if(m)return {kind:'addr',i:+m[1]};
 var at=t.indexOf(':'); if(at<1)return null;
 var k=t.slice(0,at); if(!INS_LIST[k])return null;
 return {kind:k,nm:t.slice(at+1)};}
/* a marked thing is live while the reading still has it */
function insMarkLive(sel,r){
 if(!sel||!r||r.unread)return false;
 if(sel.kind==='addr')return !!BY[sel.i];
 return !!insFind(r,sel.kind,sel.nm);}
function insKids(sel,r){
 if(!sel||!r||r.unread||!INS_LIST[sel.kind])return [];
 var o=insFind(r,sel.kind,sel.nm); if(!o||!(o.parts||[]).length)return [];
 var pats=[], addrs=[], seen={};
 o.parts.forEach(function(p){
  if(p&&p.kind&&INS_LIST[p.kind]){var k=insSelKey({kind:p.kind,nm:p.nm}); if(!seen[k]){seen[k]=1;pats.push(p);}}
  else if(p&&p.i!==undefined&&BY[p.i]){var k2='addr:'+p.i; if(!seen[k2]){seen[k2]=1;addrs.push(BY[p.i]);}}});
 var out=[];
 insByW(pats).forEach(function(p){out.push({kind:p.kind,nm:p.nm,key:insSelKey({kind:p.kind,nm:p.nm}),label:p.nm,word:INS_WORD[p.kind]});});
 insBySq(addrs).forEach(function(n){out.push({kind:'addr',i:n.i,key:'addr:'+n.i,label:n.k,word:'address'});});
 return out;}
function insightReleaseSet(sels,r,o){
 o=o||{};
 var base={ok:false,ids:[],first:null,why:'none',skipped:[],per:[]};
 if(!r||r.unread){base.why='unread';return base;}
 var seen={}, ids=[], per=[], skipped=[];
 (sels||[]).forEach(function(sel){
  var x=insightRelease(sel,r,o);
  if(!x.ok){skipped.push({key:insSelKey(sel),why:x.why});return;}
  per.push({key:insSelKey(sel),n:x.ids.length});
  x.ids.forEach(function(i){if(!seen[i]){seen[i]=1;ids.push(i);}});});
 base.skipped=skipped; base.per=per;
 if(!ids.length){base.why=skipped.length?skipped[0].why:'none';return base;}
 var list=ids.map(function(i){return BY[i];}).filter(Boolean);
 var ranked=(typeof o.rank==='function')?o.rank(list):insBySq(list);
 var rel=o.released||{}, fresh=ranked.filter(function(n){return !rel[n.i];}), first=(fresh[0]||ranked[0]);
 var c=CHILD.filter(function(x){return x.nm===first.cf;})[0];
 base.ok=true; base.why=''; base.ids=ranked.map(function(n){return n.i;});
 base.first={i:first.i,k:first.k,sq:first.sq,cf:first.cf,opp:c?c.opp:'',fresh:fresh.length>0};
 return base;}

/* ---------- the trace graph, read for the entries that land ---------- */
/* the distinct journal entries whose imprints land at any of these addresses,
   never edges: one entry that reaches three addresses is one entry */
function insStories(g,ids){
 if(!g||typeof traceIsGraph!=='function'||!traceIsGraph(g))return null;
 var any=false, seen={};
 (g.nodes||[]).forEach(function(n){if(n.type==='story')any=true;});
 ids.forEach(function(i){
  traceNeighbors(g,traceKey('pattern',i),'supports').forEach(function(e){
   if(e.dir==='in'&&/^story:/.test(e.key))seen[e.key]=1;});});
 return {any:any,n:Object.keys(seen).length};}

/* ---------- resolving a src path back to its field ---------- */
var INS_ARR={HCX_LIB:'nm',CHILD:'nm',NODES:'i',DOMAINS:'nm',ARCH:'nm',MASKS:'nm',SI:'nm',APC:'b',HARM:'t',VERP:'k',MIRROR:'k',DEEP_PSYCHE:'id'};
/* A PERSON'S OWN WORDS RESOLVE TO THE INDEX THEY WERE QUOTED FROM, 6
   December: story:<entry id>@<address> walks o.evidence (insightEvidence)
   to that entry's marked words at that address, and nothing else. With no
   index, or one read from another record, it does not resolve, so a quote
   whose source is not on hand reads as broken rather than as true. */
function insightResolve(path,r,o){
 var t=String(path||'');
 if(/^(model|gap):/.test(t))return true;
 /* a rung above the chain, named the way the conversation names it
    (insightNodeSource), resolves to the table the climb was read through:
    the reading's mask ring, ARCH, DOMAINS; the character is the climb's
    end and carries nothing of its own */
 var tm=/^trace:(mask|arch|dom|character):(.+)$/.exec(t);
 if(tm){
  if(tm[1]==='character')return tm[2]==='whole'?true:undefined;
  var tl=tm[1]==='mask'?((r&&r.maskRing)||[]):tm[1]==='arch'?ARCH:DOMAINS;
  return tl.filter(function(x){return x&&x.nm===tm[2];})[0];}
 var sm=/^story:(.+)@(\d+)$/.exec(t);
 if(sm){
  var ev=o&&o.evidence;
  if(!ev||!ev.by||!r||!insRecOf(r,o)||ev.rec!==insRecOf(r,o))return undefined;
  var row=(ev.by[sm[2]]||[]).filter(function(x){return x&&x.id===sm[1];})[0];
  return row&&row.words&&row.words.length?(row.line?row.line+' ':'')+row.words.join(' '):undefined;}
 var tok=t.split('.'), root=tok.shift(), cur;
 var T={S:S,SABDEF:SABDEF,SABCARD:SABCARD,HCXCARD:HCXCARD,SAB_OPP:SAB_OPP,DOMDEF:DOMDEF,AFFIRM:AFFIRM,CHALLENGE:CHALLENGE,
  FAM_POLE:FAM_POLE,CRISIS_SAY:CRISIS_SAY,HCX_LIB:HCX_LIB,CHILD:CHILD,NODES:NODES,DOMAINS:DOMAINS,ARCH:ARCH,INS_FEEL:INS_FEEL,
  MASKS:MASKS,SI:SI,APC:APC,HARM:HARM,VERP:VERP,MIRROR:MIRROR,TIER_BY:TIER_BY,r:r,
  ACT_ADDR:ACT_ADDR,ACT_CHILD:ACT_CHILD,ACT_SAB:ACT_SAB,ACT_CX:ACT_CX,ACT_HYPER:ACT_HYPER,DESCENT:DESCENT,
  DEEP_PSYCHE:(typeof DEEP_PSYCHE!=='undefined')?DEEP_PSYCHE:undefined};
 if(!(root in T))return undefined;
 cur=T[root];
 for(var i=0;i<tok.length;i++){
  var k=tok[i]; if(cur===undefined||cur===null)return undefined;
  if(root==='r'&&i===0){var m=/^(sabs|cxs|hys|sups):(.*)$/.exec(k);
   if(m){cur=(cur[m[1]]||[]).filter(function(x){return x.nm===m[2];})[0];
    /* the named super complex is a rung of its own on the graph and is kept
       on the reading as r.psychopathy, not in r.sups (trace.js, TRACE_NAMED) */
    if(!cur&&m[1]==='sups'&&r&&r.psychopathy&&r.psychopathy.named===m[2])cur=r.psychopathy;
    continue;}}
  if(cur instanceof Array){
   var f=INS_ARR[root]||'nm';
   cur=cur.filter(function(x){return String(x[f])===k||String(x.nm)===k;})[0];}
  else cur=cur[k];}
 return cur;}

/* ============================================================
   ONE SELECTION, THREE PARAGRAPHS
   ============================================================ */
function insFig(kind,v){return [kind,v];}

/* ============================================================
   THE THREE MAIN READERS, REWRITTEN, 6 December. The owner's executive
   handshake R03 (Insight and Summary intelligence repair), on the reading
   these produced: it read "a pattern record back to the person" where it
   should read "the person through the pattern". Measured on Lance 15 before
   the change: What it is opened "Control Freak is a saboteur, at 82%", How
   it works was "It runs on Anger held at 82% and Fear held at 76%" and a
   count of journal entries, The behaviour was a release offer and a step
   from the card, and The mechanic named the top three parts and one parent,
   so a saboteur registered in two complexes was read as feeding one.

   WHAT EACH REGISTER CARRIES NOW, every clause still a fixed template over a
   named record field, a computed fact or the person's own words, and a slot
   with nothing behind it dropped or said as one short gap line:

     what       the record's own definition and line, in the person's words
                where they wrote something the reading links here
     how        the moment it starts in (SABDEF.t), the feelings it runs on,
                each part in its own words, and the patterns it sits inside
     behaviour  what it can look like in a day, the card's lived behaviour
                line (SABCARD.h) or the distorted reading of the addresses
                it holds (NODES.d), and then the offer, one short line
     mechanic   every part and every registered path above it, from the
                shared scope (insightScope), each figure in a technical
                segment (insSeg, TECH) and the same parts named without
                figures so the voice can say why
     inversion  unchanged in source, its installed percent moved to mechanic

   THE PERSON'S WORDS are the words the lexicon marked in their own entry,
   at the same point and feeling as an address this selection holds, never a
   paraphrase and never a sentence: insightEvidence builds them on the host's
   side from the record, and insEvFor keeps only the ones at this
   selection's own addresses and only for the record they were read from.
   An inferred link says so and a confirmed one says the person said yes.
   They are never spoken (insSeg, HUSH).

   HCXCARD's behavior, impact and sub stay unprinted, the clinical register
   rule at the top of this file. No new field was invented to fill a slot.
   ============================================================ */

/* the first n sentences of a record line, cut as a prefix, so a quotation
   is always a substring of its source */
function insLead(s,n){
 var t=String(s||'').trim(), re=/[.!?](?=\s|$)/g, m, end=0, k=0;
 while(k<n&&(m=re.exec(t))){end=m.index+1;k++;}
 return end?t.slice(0,end):t;}
var INS_MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
/* the date of an entry, the person's own, read in UTC so the engine gives one
   answer wherever it runs */
function insDay(t){var d=new Date(t); if(!t||isNaN(d.getTime()))return ''; return d.getUTCDate()+' '+INS_MON[d.getUTCMonth()];}

/* THE PERSON'S OWN WORDS AT THESE ADDRESSES. o.evidence is insightEvidence's
   index, built by the host from the loaded record. It is used only when it
   was read from the same record as r: a profile switched under a stale index
   gives nothing here, never another person's words. One row per entry, a
   confirmed entry first and then the newest, so the one quoted is the one
   most the person's own. An entry with no marked word is not quoted, because
   there is nothing of theirs to quote. */
/* WHICH RECORD A READING IS OF. A held reading carries its own stamp
   (engine/read.js, readHeld). The rail reads computeSeen(), compute() of the
   field loaded, which cannot say, so the host passes o.rec, S.rec, the same
   binding readHeld asks: the field in S is that record's only while S.rec
   names it. The reading's own stamp wins where it has one. */
function insRecOf(r,o){
 if(r&&typeof r.rec==='string'&&r.rec)return r.rec;
 return (o&&typeof o.rec==='string'&&o.rec)?o.rec:'';}
function insEvFor(o,r,ids){
 var ev=o&&o.evidence, rec=insRecOf(r,o);
 if(!ev||!ev.by||!rec||ev.rec!==rec)return [];
 var by={}, out=[];
 (ids||[]).forEach(function(i){(ev.by[i]||[]).forEach(function(x){
  if(!x||typeof x.id!=='string')return;
  var s=by[x.id]; if(!s){s=by[x.id]={id:x.id,t:x.t||null,words:[],status:'inferred',addrs:[],line:'',at:+i}; out.push(s);}
  if(!s.line&&typeof x.line==='string'&&x.line){s.line=x.line; s.at=+i;}
  if(x.status==='confirmed')s.status='confirmed';
  if(s.addrs.indexOf(+i)<0)s.addrs.push(+i);
  (x.words||[]).forEach(function(w){if(typeof w==='string'&&insOk(w)&&s.words.indexOf(w)<0)s.words.push(w);});});});
 return out.filter(function(s){return s.words.length;}).sort(function(a,b){
  return ((b.status==='confirmed')-(a.status==='confirmed'))||String(b.t||'').localeCompare(String(a.t||''))||a.id.localeCompare(b.id);});}
/* THE EVIDENCE INDEX, built from a record handed in, 6 December (R03). The
   engine may not touch the host, so the host calls this with the loaded
   profile and passes the result as o.evidence. Per address, one row per
   entry that reaches it:

     id      the entry's key on the trace graph (traceStoryIds), so a quote
             and a graph edge name the same entry
     t       the entry's own time
     words   the person's own letters that the lexicon marked at the same
             point as the address, and the same feeling where the mark names
             one, lower case, three at most. Never a sentence and never the
             story: a word the person wrote, cut out of what they wrote
     status  confirmed where the entry's own ob.yes holds the address, the
             mirror card's Yes, which is the graph's user_confirmed;
             inferred otherwise

   WHAT IS LEFT OUT, each for a reason already ruled. An entry srcSafe holds
   (engine/safe.js) is never read. A point the person answered not me or
   corrected on that entry is dropped twice over: parseStory takes the
   verdicts and storyVerdictHits removes the hits, and storyDeclinedSeats
   removes a Yes at that point, the same rule traceFromRecord's yesOf keeps.
   A word said with a no, about somebody else, or as a question is not the
   person's claim about themselves and is not used. The index is plain data
   and never leaves the device from here: no caller sends it anywhere, and
   the reading marks every segment holding it as never spoken. */
/* THEIR OWN SENTENCE, 25 December: the first layer opens on what the person said, so the sentence holding the marked word is
   kept beside it, whole, or not at all. Only plain writing (letters, figures and ordinary stops), three to twenty six words,
   and never one the safety check holds. It is drawn on this device and never spoken or sent, as the word already was. */
function insOwnLine(text,s,e){
 var t=String(text), a=s, b=e;
 while(a>0&&!/[.!?\n]/.test(t.charAt(a-1)))a--;
 while(b<t.length&&!/[.!?\n]/.test(t.charAt(b)))b++;
 var q=t.slice(a,Math.min(t.length,b+1)).trim(), n=insWords(q);
 if(n<3||n>26||!/^[A-Za-z0-9 ,.!?'\u2019;:()-]+$/.test(q)||/--/.test(q)||(typeof srcSafe==='function'&&srcSafe(q)))return '';
 return q;}
function insightEvidence(p){
 var out={rec:(p&&typeof p.id==='string')?p.id:'',by:{}};
 var ents=(p&&p.story&&Array.isArray(p.story.entries))?p.story.entries:[];
 if(!out.rec||!ents.length)return out;
 var ids=(typeof traceStoryIds==='function')?traceStoryIds(p):[];
 ents.forEach(function(e,k){
  if(!e||typeof e.text!=='string'||!e.text)return;
  if(typeof srcSafe==='function'&&srcSafe(e.text))return;
  var ps; try{ps=storyPlace(parseStory(e.text,e.verdicts),e.placed);}catch(err){return;}
  if(!ps)return;
  var marks; try{marks=marksOf(e.text,ps);}catch(err){marks=[];}
  var declined=storyDeclinedSeats(e.verdicts), at={};
  storyPlaced(ps).forEach(function(im){if(im&&BY[im.node]&&!at[im.node])at[im.node]={band:im.band,fet:im.fetter};});
  ((e.ob&&Array.isArray(e.ob.yes))?e.ob.yes:[]).forEach(function(a){
   if(typeof a!=='number'||!BY[a]||declined[B2K[BY[a].b]])return;
   (at[a]=at[a]||{band:BY[a].b,fet:BY[a].cf}).yes=true;});
  Object.keys(at).forEach(function(i){
   var x=at[i], words=[], line='';
   marks.forEach(function(m){
    if(!m||m.neg||m.other||m.coh||m.question||m.guess||m.bn!==x.band||(m.fet&&m.fet!==x.fet))return;
    var w=String(e.text.slice(m.s,m.e)).trim().toLowerCase();
    if(/^[a-z][a-z' -]{1,38}$/.test(w)&&words.indexOf(w)<0&&words.length<3)words.push(w);
    if(!line)line=insOwnLine(e.text,m.s,m.e);});
   if(!words.length&&!x.yes)return;
   (out.by[i]=out.by[i]||[]).push({id:ids[k]||('entry#'+k),t:(typeof e.t==='string')?e.t:null,words:words,line:line,status:x.yes?'confirmed':'inferred'});});});
 return out;}
/* one entry, quoted, then whose link it is. The quote resolves through
   insightResolve's story: path to the words it came from. */
function insEvQuote(s){
 var w=s.line||s.words[0], day=insDay(s.t);
 return insSeg((day?'On '+day+' you wrote: “':'You wrote: “')+w+'”'+(/[.!?]$/.test(w)?'':'.'),['story:'+s.id+'@'+(s.line?s.at:s.addrs[0])],'quote',{q:w,hush:true});}
function insEvWhose(s){
 return s.status==='confirmed'
  ?insSeg('You said yes to this place for that entry.',['model:confirmed'],'model',{hush:true})
  :insSeg('Linking it to this is a guess, until you say it fits.',['model:inferred'],'model',{hush:true});}
function insEvClauses(ev,p){
 if(!ev||!ev.length)return [];
 return [insClause(insEvQuote(ev[0]),p),insClause(insEvWhose(ev[0]),p+1)];}
/* EACH PAGE USES THE EVIDENCE FOR ITS OWN QUESTION. The first cut quoted
   the same entry, in the same words, on what, how and behaviour, which read
   as one line said three times. In your day quotes it and says whose link it
   is. The bigger picture says where the word landed, by the address's name, using
   a second entry where there is one.
   Every one of these is silent, the line about whose link it is included:
   said aloud without the quote beside it, it pointed at words the voice
   never said, and an entry's date is the person's too. */
function insEvHow(ev,self){
 if(!ev||!ev.length)return [];
 var s=ev[1]||ev[0], n=BY[s.addrs[0]], day=insDay(s.t), w=s.words[0];
 if(!n)return [];
 return [insClause(insSeg('The word you wrote'+(day?' on '+day:'')+', “'+w+'”, landed '+(self?'here':'at '+n.k+', one of the places it holds')+'.',
  ['story:'+s.id+'@'+s.addrs[0],'NODES.'+n.i+'.k'],'quote',{q:w,hush:true}),1),insClause(insEvWhose(s),2)];}
/* the model's own picture, said once on the behaviour page when nothing of
   the person's is linked here, so a model line is never read as a memory */
function insModelOnly(){return insSeg('This is a picture, not your own days yet.',['gap:evidence'],'gap');}

/* the figures of a register, one technical segment, the figure beside each
   name exactly as fmtPct gives it, and nothing that rounds to the dash */
function insTech(items){
 items=(items||[]).filter(function(x){return x&&insHeld(x.kind,x.v);});
 if(!items.length)return null;
 return insSeg('Read off your record: '+items.map(function(x){return x.nm+' '+fmtPct(x.kind,x.v);}).join(', ')+'.',
  items.map(function(x){return x.src;}),'mine',{tech:true,fig:items.map(function(x){return insFig(x.kind,x.v);})});}
/* a named structure clause lists every registered part or path: it is never
   cut by the ceiling, so it is kept and marked, and a page too long for one
   screen continues on the next (insPaginate) */
function insScopeSeg(text,src,kind){var s=insSeg(text,src,kind||'mine'); s.scope=true; return s;}

/* THE PATTERNS ABOVE A SELECTION, every registered path, read off the shared
   scope, grouped by rung and said once: "the complex A and the complex B,
   then the hyper complex C". A saboteur in two complexes names both. */
var INS_WORDS={sab:'saboteurs',cx:'complexes',hy:'hyper complexes',sup:'super complexes'};
/* THE CLIMB ABOVE THE CHAIN, 6 December, the owner's direction on R03: the
   lineage a reading names walks the real graph to its top. The rungs and
   their order are trace.js's own (TRACE_ABOVE, traceAboveRead, his settled
   order in DECISIONS.md, "The full stack, nerve to Character"): super
   complex, the masks worn over its addresses' points, the archetype seated
   under a mask, the domain ARCHDOM points it at, and the character. Nothing
   here decides a rung: they arrive in the scope only off a same-record trace
   graph (insReadCtx), and a climb that stops in the graph stops here too. */
var INS_UPPER=['mask','arch','dom','character'];
var INS_UPPER_WORD={mask:['mask','masks'],arch:['archetype','archetypes'],dom:['domain','domains']};
function insUpAll(sc){return sc&&sc.ok?sc.ancestors.filter(function(n){return n&&(INS_LIST[n.kind]||INS_UPPER.indexOf(n.kind)>=0);}):[];}
function insUpNext(sc){
 if(!sc||!sc.ok||!sc.root)return [];
 var want={}; sc.edges.forEach(function(e){if(e.child===sc.root.key)want[e.parent]=1;});
 return insUpAll(sc).filter(function(n){return want[n.key];});}
function insGroupSay(list){
 var out=[];
 INS_RUNG.concat(INS_UPPER).forEach(function(k){
  var g=list.filter(function(n){return n.kind===k;}); if(!g.length)return;
  if(k==='character'){out.push('your character, the whole of what sits below it'); return;}
  var w=INS_LIST[k]?(g.length===1?INS_WORD[k]:INS_WORDS[k]):INS_UPPER_WORD[k][g.length===1?0:1];
  var nms=illNames(g.map(function(n){return traceSummaryBase(n.nm);}));
  out.push('the '+w+' '+insAnd(nms));});
 return out.join(', then ');}
/* THE DEPTH RECORD FOR AN ARCHETYPE ON THE CLIMB. DEEP_PSYCHE
   (engine/data/deep_psyche.js) is the deep psychological registry, reviewed
   four passes deep, and its archetype rows carry a description. Joined by
   the exact name only, and through ARCHDOM's own alias where ARCH names an
   archetype another way (Rebel, which the registry calls Outlaw), never by a
   near miss: the same rule canonrec.js keeps. Every archetype row there is
   marked provisional or its taxonomy unresolved, so the sentence says the
   record is still under review and never reads it as settled canon. A
   domain row is not joined: the registry's domain names and DOMAINS differ
   and its own status says the match between them is still open. */
function insDepthArch(nm){
 if(typeof DEEP_PSYCHE==='undefined'||!DEEP_PSYCHE||!Array.isArray(DEEP_PSYCHE.records))return null;
 var d=(typeof archDomainOf==='function')?archDomainOf(nm):null, alias=(d&&d.upstream)||nm;
 var rec=DEEP_PSYCHE.records.filter(function(x){return x&&x.kind==='archetype'&&(x.name===nm||x.name===alias);})[0];
 if(!rec||typeof rec.description!=='string')return null;
 var q=insLead(rec.description,1); if(!q||!insOk(q))return null;
 return insBook('The depth record for '+nm+', still under review, reads: ',q,['DEEP_PSYCHE.records.'+rec.id+'.description'],'');}
function insChainTech(list,r){
 return list.map(function(u){var x=insFind(r,u.kind,u.nm);
  return x?{nm:insBase(x),kind:'chain',v:x.w,src:'r.'+INS_LIST[u.kind]+':'+u.nm+'.w'}:null;}).filter(Boolean);}
function insPartsOf(o){return insByW((o.parts||[]).filter(function(p){return p&&INS_LIST[p.kind];}));}

function insP1Pattern(o,r,ev){
 var base=insBase(o), over=!!o.over, cl=[], key=KB_KEY(base), sel={kind:o.kind};
 var path='r.'+INS_LIST[o.kind]+':'+o.nm, fam=patFam(o);
 /* THE NAME COMES THIRD, for something the person has just seen */
 cl.push(insClause(insSeg('The name for this is '+base+'.',[path],'mine'),0));
 if(o.kind==='sab'&&o.unnamed)
  cl.push(insClause(insSeg('This name is ours. It is taken from what these patterns do together.',
   [path+'.unnamed'],'mine'),1));
 if(over){
  cl.push(insClause(insSeg('It is a good thing pushed past where it helps.',['FAM_POLE'],'model'),0));
  if(fam&&insOk(fam.d))cl.push(insClause(insSeg('Its family line: '+fam.d+'.',['FAM_POLE'],'model'),1));}
 else if(o.kind==='sab'){
  /* its line, what it says inside; then the record's first sentence and the moment it starts in */
  var def=SABDEF[key];
  if(def&&def.q&&insOk(def.q))cl.push(insClause(insBook('Inside, it sounds like this: ',def.q,['SABDEF.'+key+'.q'],'.'),0));
  if(def&&def.t&&insOk(def.t))cl.push(insClause(insBook('It starts here: ',def.t,['SABDEF.'+key+'.t'],''),1));
  if(!def&&fam&&insOk(fam.d))cl.push(insClause(insSeg('It belongs to the '+fam.nm+' family: '+fam.d+'.',['HCX_LIB.'+fam.nm+'.d'],'book'),0));}
 else{
  var parts=insPartsOf(o);
  if(o.kind==='hy'&&fam&&insOk(fam.d))cl.push(insClause(insBook('Its line: ',fam.d,['HCX_LIB.'+fam.nm+'.d'],'.'),0));
  if(parts.length)cl.push(insClause(insSeg('It is '+insAnd(parts.map(insBase))+' running together'
   +(o.kind==='sup'?', the widest pattern the reading builds.':'.'),
   parts.map(function(p){return 'r.'+INS_LIST[p.kind]+':'+p.nm;}),'mine'),o.kind==='hy'?2:0));
  /* each part in its own words, the line its heaviest saboteur runs */
  parts.forEach(function(p,j){
   var hs=insHeavySab(p), d=hs&&!hs.over?SABDEF[KB_KEY(insBase(hs))]:null;
   if(d&&d.q&&insOk(d.q))cl.push(insClause(insBook('Inside, '+insBase(p)+' sounds like this: ',d.q,['SABDEF.'+KB_KEY(insBase(hs))+'.q'],'.'),j?3:1));});
  if(o.kind==='cx'&&fam&&insOk(fam.d))cl.push(insClause(insSeg('It belongs to the '+fam.nm+' family: '+fam.d+'.',['HCX_LIB.'+fam.nm+'.d'],'book'),2));
  if(o.kind==='sup')parts.forEach(function(p,j){var f=patFam(p);
   if(f&&insOk(f.d))cl.push(insClause(insSeg(insBase(p)+': '+f.d+'.',['HCX_LIB.'+f.nm+'.d'],'book'),j?2:1));});}
 return insPack(insHeadFor(sel,0),cl,INS_MAX[0]);}

/* THE MECHANIC OF A PATTERN: every part it is built from and every
   registered path above it, from the shared scope, never the top three and
   never the first parent alone. The names are said plain so the voice can
   say them; the figures ride in one technical segment. A super complex is
   the top of the chain compute() builds, and the trace graph carries the
   climb above it, the masks worn over points that hold its addresses
   (engine/trace.js, traceAboveRead), so that one step is read off the graph
   when there is one, and never guessed without. */
function insP4Pattern(o,r,g,sc,ev){
 var cl=[], tech=[{nm:insBase(o),kind:'chain',v:o.w,src:'r.'+INS_LIST[o.kind]+':'+o.nm+'.w'}], built=false;
 if(o.kind==='sab'){
  var lv=insBySq(leaves(o));
  if(lv.length){built=true;
   cl.push(insClause(insScopeSeg('It is built on '+(lv.length===1?'one address, ':lv.length+' addresses: ')+insAnd(lv.map(function(n){return n.k;}))+'.',
    lv.map(function(n){return 'NODES.'+n.i+'.k';})),0));
   lv.forEach(function(n){tech.push({nm:n.k,kind:'weight',v:n.sq,src:'NODES.'+n.i+'.k'});});
   cl.push(insClause(insSeg('The map draws '+lv[0].k+' '+insNodeAt(lv[0])+', in the '+insSeat(lv[0].b)+' point.',
    ['NODES.'+lv[0].i+'.n','NODES.'+lv[0].i+'.b'],'model',{place:true}),3));}}
 else{
  var parts=insPartsOf(o);
  if(parts.length){built=true;
   cl.push(insClause(insScopeSeg('It is built from '+insAnd(parts.map(function(p){return 'the '+INS_WORD[p.kind]+' '+insBase(p);}))+'.',
    parts.map(function(p){return 'r.'+INS_LIST[p.kind]+':'+p.nm+'.w';})),0));
   parts.forEach(function(p){tech.push({nm:insBase(p),kind:'chain',v:p.w,src:'r.'+INS_LIST[p.kind]+':'+p.nm+'.w'});});
   var deep=sc&&sc.ok?sc.descendants:[], cnt=[];
   INS_RUNG.concat(['addr']).forEach(function(k){
    var n=deep.filter(function(x){return x.kind===k;}).length-(parts.length&&parts[0].kind===k?parts.length:0);
    if(n>0)cnt.push(n+' '+(k==='addr'?(n===1?'address':'addresses'):(n===1?INS_WORD[k]:INS_WORDS[k])));});
   if(cnt.length)cl.push(insClause(insScopeSeg('Through them it reaches '+insAnd(cnt)+'.',['model:scope'],'model'),0));}}
 /* EVERY REGISTERED PATH ABOVE IT */
 var up=insUpAll(sc), chainUp=up.filter(function(u){return INS_LIST[u.kind];}), upper=up.filter(function(u){return !INS_LIST[u.kind];});
 if(o.kind==='sup'){
  /* a super complex is the top of the chain; above it, the masks off the
     graph, and then the rest of the climb */
  var worn=upper.filter(function(u){return u.kind==='mask';}).map(function(u){return u.nm;}).sort();
  if(!worn.length)worn=insAbove(g,traceKey('super_complex',o.nm),'mask');
  if(worn.length)cl.push(insClause(insSeg('Nothing in the chain sits above it. It feeds the '+insAnd(worn)
   +(worn.length===1?' mask, worn':' masks, worn')+' over points that hold its addresses.',['model:trace'],'mine'),0));
  else cl.push(insClause(insSeg('Nothing sits above it.',['model:top'],'model'),0));
  var past=upper.filter(function(u){return u.kind!=='mask';});
  if(past.length)cl.push(insClause(insScopeSeg('Above the mask it climbs to '+insGroupSay(past)+'.',past.map(insightNodeSource)),0));}
 else if(up.length)cl.push(insClause(insScopeSeg('It feeds '+insGroupSay(up)+'.',up.map(insightNodeSource)),0));
 else
  cl.push(insClause(insSeg('Nothing above it is joined to it yet.',['model:top'],'model'),0));
 insChainTech(chainUp,r).forEach(function(x){tech.push(x);});
 upper.filter(function(u){return u.kind==='mask';}).forEach(function(u){
  var m=(r.maskRing||[]).filter(function(x){return x.nm===u.nm;})[0];
  /* the name a person reads, AVF-40 (maskSay, engine/codes.js); the source
     path keeps the row's own nm, its identity */
  if(m)tech.push({nm:maskSay(m.nm)+' load',kind:'weight',v:m.w,src:'r.maskRing.'+m.nm+'.w'});});
 upper.filter(function(u){return u.kind==='arch';}).forEach(function(u,j){
  var dq=insDepthArch(u.nm); if(dq)cl.push(insClause(dq,2+j));});
 /* WHY, IN WORDS: how its weight is read, the arithmetic compute() runs, said
    so a person can follow it and the voice can say it */
 /* only a chain rung counts a part's weight again: compute() builds a
    complex from its saboteurs' weights and so on up, while a mask's load is
    the average charge at its points and counts no pattern. So the clause is
    asked of the chain above it, never of the climb past the super complex */
 if(built)cl.push(insClause(insSeg(o.kind==='sab'
  ?'Its weight is read from the charge held at those addresses'+(chainUp.length?', and each pattern above it counts that charge again.':'.')
  :'Its weight is read from its parts'+(chainUp.length?', and each pattern above it counts it again.':'.'),['model:weigh'],'model'),0));
 cl.push(insClause(insSeg('Each step is a link the reading made, not a cause.',['model:trace'],'model'),0));
 /* THE ENTRIES THAT LAND UNDER IT, a count, and so technical: what the
    person wrote is quoted on the first three pages, not counted there */
 insStoriesSeg(g,leaves(o).map(function(n){return n.i;}),' at addresses under it.').forEach(function(c){cl.push(c);});
 /* the record's own definition, in the record's terms, stands with the terms */
 var df=o.kind==='sab'&&!o.over?SABDEF[KB_KEY(insBase(o))]:null;
 if(df&&df.d&&insOk(insLead(df.d,1)))cl.push(insClause(insBook('The record defines it: ',insLead(df.d,1),['SABDEF.'+KB_KEY(insBase(o))+'.d'],''),1));
 insEvHow(ev).forEach(function(c){cl.push(c);});
 var ts=insTech(tech); if(ts)cl.push(insClause(ts,0));
 return insPack(insHeadFor({kind:o.kind},3),cl,INS_MAX[3]);}
/* THE ENTRIES THAT LAND, counted off the trace graph: a count is provenance,
   so it is a technical segment on the mechanic page, kept whole, never
   spoken, and never a stand in for what the person wrote. The words are the
   ones these pages always used, so a reader of the old count finds it. */
function insStoriesSeg(g,ids,where){
 var st=insStories(g,ids); if(!st||!st.any)return [];
 return [insClause(st.n>0?insSeg((st.n===1?'One entry in your journal lands':st.n+' entries in your journal land')+where,['model:stories'],'mine',{tech:true})
  :insSeg('No entry in your journal is linked to it yet. The reading did not pick one up.',['gap:stories'],'gap',{tech:true}),0)];}
/* the names one step above a node on the trace graph, of one type, sorted.
   Empty with no graph or no such node, so the reading says what the chain
   says and never borrows what a graph would have said. */
function insAbove(g,key,type){
 if(!g||!key||typeof traceIsGraph!=='function'||!traceIsGraph(g))return [];
 return traceNeighbors(g,key,'supports').filter(function(e){return e.dir==='out';})
  .map(function(e){return traceSplit(e.key);}).filter(function(s){return s.type===type;})
  .map(function(s){return String(s.id);}).sort();}

/* the heaviest saboteur under a pattern: a complex, a hyper complex and a super
   complex have no sentence of their own, and what they run is what their
   heaviest saboteur runs */
function insHeavySab(o){
 if(o.kind==='sab')return o;
 var best=null;
 (function dig(x){(x.parts||[]).forEach(function(c){
  if(c.kind==='sab'){if(!best||c.w>best.w)best=c;}else dig(c);});})(o);
 return best;}
/* insPole, the higher pole printed on the how page, went on 6 December: the
   pole is the pattern's other side, and the inversion page already reads it
   off the same card fields (SABCARD.op, HCXCARD.inverseName) */
/* HOW A PATTERN WORKS: the moment it starts in, the feelings it runs on,
   each part in its own words, and the patterns it sits directly inside. The
   charge figures that stood here are on the mechanic page. */
/* a feeling inside a sentence takes its noun: sadness and happiness, where the record's names are Sad and Happy */
function insNoun(nm){return nm==='Sad'?'sadness':nm==='Happy'?'happiness':insLow1(nm);}
/* the feelings a pattern runs on, said as what the person told it */
function insUnderMost(o){
 var c=insFets(o).filter(function(x){return (S.charge[x.nm]||0)>0&&INS_FEEL[x.nm];}).sort(function(a,b){return S.charge[b.nm]-S.charge[a.nm];})[0];
 return c?c.nm:'';}
function insUnder(o){
 var fets=insFets(o).filter(function(c){return (S.charge[c.nm]||0)>0;}).slice(0,3);
 return fets.length?insSeg('Underneath, it runs on '+insAnd(fets.map(function(c){return insNoun(c.nm);}))+', read off what you have told SeaQ.',
  fets.map(function(c){return 'S.charge.'+c.nm;}),'mine')
  :insSeg('Nothing you have told SeaQ puts a feeling under it yet.',['gap:charge'],'gap');}
function insP2Pattern(o,r,g,sc,ev){
 var cl=[], hs=insHeavySab(o), key=hs&&!hs.over?KB_KEY(insBase(hs)):'', sn=o.over?null:insScene(key);
 if(o.over)cl.push(insClause(insSeg('It started as something that helps, and it kept going past the point where it did.',['FAM_POLE'],'model'),0));
 if(sn&&sn.gives&&insOk(sn.gives))cl.push(insClause(insPlain('',sn.gives,['SABCARD.'+key+'.h']),0));
 if(sn&&sn.costs&&insOk(sn.costs))cl.push(insClause(insPlain('',sn.costs,['SABCARD.'+key+'.h']),0));
 if(!sn&&!o.over){var cf=insUnderMost(o); if(cf)cl.push(insClause(insPlain('',INS_FEEL[cf].costs,['INS_FEEL.'+cf+'.costs']),0));}
 /* the one line that gives way when a long card fills the paragraph past its ceiling */
 cl.push(insClause(insUnder(o),1));
 if(o.kind!=='sab'&&insPartsOf(o).length>1)
  cl.push(insClause(insSeg('More than one habit runs at the same time here, and this is the loudest of them.',['model:parts'],'model'),1));
 return insPack(insHeadFor({kind:o.kind},1),cl,INS_MAX[1]);}

/* IN YOUR DAY, THE FIRST LAYER. What the person wrote, whole, and whose link it is. Then the day the card describes, in the
   card's own words, offered as something they may know and never as a fact about them. No name, no term, no place and no
   figure stands on it: those wait for the layer that carries them. */
var INS_KNOW='You may know this one. ';
/* a good thing run long: what there is a lot of, off the person's own figures, and the day it can make */
function insLongClauses(c){
 var F=c&&INS_FEEL[c.nm]; if(!F)return [];
 return [insClause(insSeg('You have a lot of '+insNoun(c.opp)+' now where '+insNoun(c.nm)+' was.',['S.replace.'+c.nm,'CHILD.'+c.nm+'.opp'],'mine'),0),
  insClause(insPlain('Even a good thing can run past the point where it helps. ',F.long,['INS_FEEL.'+c.nm+'.long']),0)];}
function insFetMost(){
 return CHILD.map(function(c,j){return {c:c,j:j,v:S.charge[c.nm]||0};}).filter(function(x){return x.v>0;})
  .sort(function(a,b){return (b.v-a.v)||(a.j-b.j);}).map(function(x){return x.c;})[0]||null;}
function insAskSeg(key,q){return insSeg(q+'?',['SABCARD.'+key+'.h'],'book',{q:q,plain:true});}
/* cf is the feeling to fall back on where the habit has no card, so a person still sees a day and not a gap */
function insDayClauses(key,ev,cf){
 var cl=[], sn=insScene(key), F=!sn&&cf?INS_FEEL[cf]:null;
 if(F)sn={day:F.day,ask:F.ask,src:'INS_FEEL.'+cf};
 /* their sentence and whose link it is always stand, and the card's day gives up its last sentences to make the room */
 var room=INS_MAX[2]-8, day=sn&&sn.day||'';
 insEvClauses(ev,0).forEach(function(c){cl.push(insClause(c.s,0)); room-=insWords(c.s.text);});
 if(cl.length)for(var n=9;n>0;n--){day=insLead(sn&&sn.day||'',n); if(insWords(day)<=room-5)break;}
 if(day&&insOk(day))cl.push(insClause(insPlain(INS_KNOW,day,[F?sn.src+'.day':'SABCARD.'+key+'.h']),0));
 else cl.push(insClause(insSeg('The record has no picture yet of how this looks in a day.',['gap:behaviour'],'gap'),0));
 /* the question closes the paragraph, so the caller puts it last */
 if(sn&&sn.ask&&insOk(sn.ask))cl.ask=insClause(F?insPlain('',sn.ask,[sn.src+'.ask']):insAskSeg(key,sn.ask),3);
 return cl;}
function insP3Pattern(o,r,rel,safe,ev){
 if(safe)return insSafeP3(o);
 var cl=[];
 if(o.over||rel.why==='over')
  {insLongClauses(insFets(o).filter(function(c){return (S.replace[c.nm]||0)>0;})[0]).forEach(function(c){cl.push(c);});
   cl.push(insClause(insSeg('There is nothing to release here, because it is a good thing with too much of it.',['model:over'],'model'),0));}
 else{
  var hs=insHeavySab(o);
  cl=insDayClauses(hs&&!hs.over?KB_KEY(insBase(hs)):'',ev,insUnderMost(o));
  if(!ev||!ev.length)cl.push(insClause(insModelOnly(),1));}
 if(rel.ok)cl.push(insClause(insSeg('A release is available for it.',['NODES.'+rel.first.i+'.k'],'offer'),1));
 else if(rel.why!=='over')
  cl.push(insClause(insSeg('Nothing under it holds charge yet, so a release has nothing to open.',['gap:release'],'gap'),2));
 cl.push(insClause(insSeg('Leaving it costs nothing. It is here next time.',['model:door'],'model'),1));
 if(cl.ask)cl.push(cl.ask);
 return insPack(insHeadFor({kind:o.kind},2),cl,INS_MAX[2]);}

function insSafeP3(sel){
 return {h:insHeadFor(sel,2),segs:[insSeg(CRISIS_SAY.q,['CRISIS_SAY.q'],'model')]};}

/* ---------- a child emotion ---------- */
function insFetSabs(r,nm){
 return insByW((r.sabs||[]).filter(function(s){return leaves(s).some(function(n){return n.cf===nm;});}));}
function insFetHeld(c){return insBySq(W.filter(function(n){return n.cf===c.nm&&n.sq>=1;}));}
/* the book's own entry for this pair, only where its title names the same two poles (so it can never
   contradict the title), quoted from its first sentence in as many whole sentences as fit the register */
function insFetBook(c,room){
 var t=c.nm+' \u00b7 '+c.opp, h=null;
 /* a sentence naming an illness ends the quotation before it (engine/illsay.js) */
 for(var i=0;i<HARM.length;i++)if(HARM[i].a==='emotion'&&HARM[i].t===t&&HARM[i].d&&insOk(illPlain(HARM[i].d)))h=HARM[i];
 if(!h)return null;
 for(var n=12;n>0;n--){var q=insLead(h.d,n); if(insWords(q)<=room&&insOk(q))return {t:t,d:q};}
 return null;}
function insP1Fet(c,r,ev){
 var cl=[], ax=c.opp+' and '+c.nm+' are two ends of the same feeling.';
 /* the day it makes first, then the pair, then the record's own entry (25 December: a person before a term) */
 var dy=insPlain('It can look like this. ',INS_FEEL[c.nm].day,['INS_FEEL.'+c.nm+'.day']); cl.push(insClause(dy,0));
 var bk=insFetBook(c,INS_MAX[0]-insWords(insHeadFor({kind:'fet'},0)+' '+dy.text+' '+ax+' The record says:'));
 var axis=insClause(insSeg(ax,['CHILD.'+c.nm+'.opp'],'model'),0);
 if(bk){cl.push(axis); /* silent always: every entry of the book's names a body place (a plexus, a nerve, the shoulder girdle), and a place is read, never said */
  cl.push(insClause(insBook('The record says: ',bk.d,['HARM.'+bk.t+'.d'],'.',true),0));}
 else{cl.push(insClause(insSeg(c.nm+' is one of the '+CHILD.length+' first feelings your habits run on.',['CHILD.'+c.nm+'.nm'],'model'),0)); cl.push(axis);}
 insEvClauses(ev,1).forEach(function(x){cl.push(x);});
 return insPack(insHeadFor({kind:'fet'},0),cl,INS_MAX[0]);}
/* WHAT LIVES AT A CHILD EMOTION'S ADDRESS: where the map points it, where it is held, and every pattern that
   runs on it, named whole as a scope segment the ceiling never cuts */
function insP2Fet(c,r,g,ev){
 var cl=[], lv=insFetHeld(c), sabs=insFetSabs(r,c.nm);
 cl.push(insClause(insSeg('The map draws it '+insAtPlace(c.addr)+', in the '+insSeat(c.seat)+' point.',
  ['CHILD.'+c.nm+'.addr','CHILD.'+c.nm+'.seat'],'model',{place:true}),0));
 if(lv.length)cl.push(insClause(insSeg('It is held most at '+insAnd(lv.slice(0,3).map(function(n){return n.k;}))+'.',
  lv.slice(0,3).map(function(n){return 'NODES.'+n.i+'.k';}),'mine'),0));
 else cl.push(insClause(insSeg('No address carrying it holds charge yet.',['gap:charge'],'gap'),0));
 if(sabs.length)cl.push(insClause(insScopeSeg((sabs.length===1?'The pattern that runs on it: ':'The patterns that run on it: ')
  +insAnd(sabs.map(function(s){return insBase(s);}))+'.',sabs.map(function(s){return 'r.sabs:'+s.nm+'.w';})),0));
 else cl.push(insClause(insSeg('No saboteur runs on it yet.',['gap:sabs'],'gap'),0));
 insEvHow(ev).forEach(function(x){cl.push(x);});
 return insPack(insHeadFor({kind:'fet'},1),cl,INS_MAX[1]);}

/* ---------- an address ---------- */
function insSabsAt(r,i){
 return insByW((r.sabs||[]).filter(function(s){return leaves(s).some(function(n){return n.i===i;});}));}
function insP1Addr(n,r,ev){
 var cl=[];
 cl.push(insClause(insSeg('The name for this is '+n.k+'. '+(n.n?'The map draws it ':'It is an anchor outside the body, ')+insNodeAt(n)+', in the '+insSeat(n.b)+' point'
  +(insHeld('weight',n.sq)?'.':'. It has nothing left after the opposite.'),
  ['NODES.'+n.i+'.k','NODES.'+n.i+'.n','NODES.'+n.i+'.b'],'mine',{place:true}),0));
 return insPack(insHeadFor({kind:'addr'},0),cl,INS_MAX[0]);}
/* THE MECHANIC OF AN ADDRESS: what it belongs to, every registered path
   above it, the point it feeds, and its figures in the technical segment;
   the point's pass is seatRows' own (engine/compute.js), the figure the
   Analytics point card prints off flSeats' same arithmetic. */
function insP4Addr(n,r,g,sc,ev){
 var cl=[], tech=[{nm:n.k,kind:'weight',v:n.sq,src:'NODES.'+n.i+'.k'}];
 if(n.cf){
  var same=W.filter(function(x){return x.cf===n.cf;}).length;
  cl.push(insClause(insSeg('It is one of the '+same+' addresses that carry '+n.cf+'.',['NODES.'+n.i+'.cf'],'model'),1));
  tech.push({nm:n.cf,kind:'charge',v:S.charge[n.cf]||0,src:'S.charge.'+n.cf});}
 var sabs=insSabsAt(r,n.i);
 if(sabs.length){cl.push(insClause(insScopeSeg('Running on it: '+insAnd(sabs.map(function(s){return insBase(s);}))+'.',
  sabs.map(function(s){return 'r.sabs:'+s.nm+'.w';})),0));
  sabs.forEach(function(s){tech.push({nm:insBase(s),kind:'chain',v:s.w,src:'r.sabs:'+s.nm+'.w'});});}
 else cl.push(insClause(insSeg('No saboteur runs on it yet.',['gap:sabs'],'gap'),0));
 var up=insUpAll(sc).filter(function(u){return u.kind!=='sab';});
 if(up.length){cl.push(insClause(insScopeSeg('Above them it feeds '+insGroupSay(up)+'.',up.map(insightNodeSource)),0));
  insChainTech(up,r).forEach(function(x){tech.push(x);});}
 if(sabs.length)cl.push(insClause(insSeg('Charge held here is counted in each pattern that runs on it.',['model:weigh'],'model'),1));
 cl.push(insClause(insSeg('It feeds the '+insSeat(n.b)+' point.',['NODES.'+n.i+'.b'],'model',{place:true}),2));
 cl.push(insClause(insSeg('Each step is a link the reading made, not a cause.',['model:trace'],'model'),0));
 var ts=insTech(tech); if(ts)cl.push(insClause(ts,0));
 insEvHow(ev,true).forEach(function(x){cl.push(x);});
 insStoriesSeg(g,[n.i],' here.').forEach(function(x){cl.push(x);});
 var row=insSeatRow(r,n.b);
 if(row)cl.push(insClause(insSeg('The '+insSeat(n.b)+' point passes '+fmtPct('pass',row.pass)+' of what reaches it.',
  ['NODES.'+n.i+'.b','r.seats'],'mine',{fig:[insFig('pass',row.pass)],tech:true}),0));
 return insPack(insHeadFor({kind:'addr'},3),cl,INS_MAX[3]);}
function insP2Addr(n,r,g,ev){
 var cl=[];
 if(n.cf)cl.push(insClause(insSeg('The feeling under it is '+insNoun(n.cf)+'.',['NODES.'+n.i+'.cf'],'mine'),0));
 else cl.push(insClause(insSeg('No feeling is mapped to it yet, so nothing is held or installed here.',['gap:fetter'],'gap'),0));
 if(n.a&&n.d&&insOk(n.a)&&insOk(n.d))
  cl.push(insClause(insSeg('When it is clear, it works as '+insLow1(n.a)+'. When it is held tight, it turns into '+insLow1(n.d)+'.',['NODES.'+n.i+'.a','NODES.'+n.i+'.d'],'book'),0));
 return insPack(insHeadFor({kind:'addr'},1),cl,INS_MAX[1]);}
function insP3Addr(n,r,rel,safe,ev){
 if(safe)return insSafeP3({kind:'addr'});
 var cl=[], hs=insSabsAt(r,n.i).filter(function(x){return !x.over&&insScene(KB_KEY(insBase(x)));})[0];
 /* the day of the heaviest habit that runs on this place, or of the feeling under it where none does */
 if(hs||n.cf)cl=insDayClauses(hs?KB_KEY(insBase(hs)):'',ev,n.cf);
 else if(n.d&&insOk(n.d))cl.push(insClause(insSeg('In a day it can show up as '+insLow1(n.d)+'.',['NODES.'+n.i+'.d'],'book'),0));
 if((!ev||!ev.length)&&(hs||n.d))cl.push(insClause(insModelOnly(),1));
 if(rel.ok)cl.push(insClause(insSeg('A release is available for it.',['NODES.'+rel.first.i+'.k'],'offer'),1));
 else if(!n.cf)cl.push(insClause(insSeg('No feeling is mapped here yet, so a release cannot run here.',['gap:fetter'],'gap'),0));
 else cl.push(insClause(insSeg('It holds too little to open a release.',['gap:release'],'gap'),0));
 cl.push(insClause(insSeg('Leaving it costs nothing. It is here next time.',['model:door'],'model'),1));
 if(cl.ask)cl.push(cl.ask);
 return insPack(insHeadFor({kind:'addr'},2),cl,INS_MAX[2]);}
/* ---------- a blueprint domain ---------- */
function insParasDom(d,o,g){
 /* four domains are a different key in DOMDEF, the book's own name for them */
 var key=KB_KEY(d.nm), alt=(typeof KB_RENAME!=='undefined')?KB_RENAME[key]:null;
 if(!DOMDEF[key]&&alt&&DOMDEF[KB_KEY(alt)])key=KB_KEY(alt);
 var def=DOMDEF[key]||{};
 var cl1=[insClause(insSeg(d.nm+' is a blueprint domain'+(d.r?', in the '+d.r+' cluster':'')+'.',['DOMAINS.'+d.nm+'.nm'],'model'),0)];
 var pick=o.soulFrom==='default'?'It is the default. You have not picked one yet.':(o.soulFrom==='picked'?'You picked it.':'');
 if(pick)cl1.push(insClause(insSeg(pick,['model:soul'],'mine'),1));
 if(def.c&&insOk(insFirst(def.c)))cl1.push(insClause(insBook('Read clear: ',insFirst(def.c),['DOMDEF.'+key+'.c'],''),1));
 /* HOW IT RUNS WAS ONE GAP LINE FOR EVERY DOMAIN, round ana-treemap: "Nothing
    in your entries is linked to a domain yet", on every record, while the
    Selection card beside it (ui/analytics.js anaDomCard) already counted the
    addresses the domain owns and how many of them are held. The slot rule is
    that card's own, moved here unchanged, so the two can never disagree about
    which addresses a domain owns. No domain percent is printed: compute()
    never measures one, and the rail's headline already leaves it blank for
    that reason. The gap line stays, last and lowest, because it is still true. */
 var di=DOMAINS.indexOf(d), own=insBySq(W.filter(function(n){return Math.min(18,Math.floor(n.slot/(108/19)))===di;}));
 var cl2=[];
 if(di>=0&&own.length){
  var heldN=own.filter(function(n){return n.sq>=4;}).length;
  cl2.push(insClause(insSeg('It owns '+own.length+' address'+(own.length===1?'':'es')+', and '
   +(heldN?heldN+' of them '+(heldN===1?'is':'are')+' held.':'none of them is held.'),['DOMAINS.'+d.nm+'.nm','model:slot'],'mine'),0));
  var topD=own.filter(function(n){return insHeld('weight',n.sq);}).slice(0,3);
  if(topD.length)cl2.push(insClause(insSeg('The heaviest '+(topD.length===1?'is ':'are ')+insAnd(topD.map(function(n){return n.k;}))+'.',
   topD.map(function(n){return 'NODES.'+n.i+'.k';}),'mine'),1));}
 cl2.push(insClause(insSeg('Nothing in your entries is linked to a domain yet. The engine reads it from your blueprint.',['gap:domain'],'gap'),2));
 var cl3=[];
 if(def.x&&insOk(def.x))cl3.push(insClause(insBook('Read distorted: ',insFirst(def.x),['DOMDEF.'+key+'.x'],''),1));
 cl3.push(insClause(insSeg('A release works at an address, so pick a pattern or an address to start one.',['model:release'],'model'),0));
 cl3.push(insClause(insSeg('Leaving it costs nothing. It is here next time.',['model:door'],'model'),0));
 /* THE MECHANIC. Built from the same slot rule as the second register, and
    fed upward only where the trace graph climbs (engine/trace.js, domain
    to character). No domain figure, for the reason above. */
 var cl4=[insClause(insSeg('It is built from the '+own.length+' address'+(own.length===1?'':'es')+' whose place on the wheel falls in its share.',
  ['DOMAINS.'+d.nm+'.nm','model:slot'],'model'),0)];
 cl4.push(insClause(insAbove(g,traceKey('domain',d.nm),'character').length
  ?insSeg('It feeds your character, the whole of what sits below it.',['model:trace'],'mine')
  :insSeg('It is a selection out of your blueprint and not a measurement, so no figure is computed up from it.',['model:soul'],'model'),0));
 /* the weights of the addresses it owns, the technical segment (R03) */
 var tdm=insTech(own.filter(function(n){return insHeld('weight',n.sq);}).slice(0,3).map(function(n){return {nm:n.k,kind:'weight',v:n.sq,src:'NODES.'+n.i+'.k'};}));
 if(tdm)cl4.push(insClause(tdm,0));
 return [insPack(INS_HEAD[0],cl1,INS_MAX[0]),insPack(INS_HEAD[1],cl2,INS_MAX[1]),insPack(INS_HEAD[2],cl3,INS_MAX[2]),insPack(INS_HEAD[3],cl4,INS_MAX[3])];}

/* ---------- an archetype and a mask ----------
   THESE READ "Source AI has no longer reading of it so far" UNDER A CARD
   THAT HAD THE NUMBERS, round ana-treemap. A press on an Analytics cell now
   opens the Insight rail beside the Selection card (anaDrill calls insDoor),
   and the two sat side by side: the card printing how fully the archetype is
   expressed, its primary saboteur and whether that saboteur runs, and the
   rail printing one gap line. Every figure below is one the card already
   prints off the same record (anaArchCard, anaMaskCard in ui/analytics.js):
   archExpr, ARCH18's saboteur column, r.maskRing's average and the addresses
   at the mask's points. Nothing new is measured here, only said.

   NO RELEASE IS OFFERED for either. A release works at an address and
   insightRelease answers neither kind (tests/insightread.js holds that), so
   the third paragraph names where a release would start and offers nothing. */
function insParasArch(sel,r,o){
 var ai=-1; ARCH.forEach(function(a,i){if(a.nm===sel.nm)ai=i;});
 if(ai<0)return insParasOther(sel,o);
 var a=ARCH[ai], ex=archExpr(ai), lead=ai===r.pi, cl1=[], cl2=[], cl3=[];
 cl1.push(insClause(insSeg(a.nm+' is an archetype, one way the soul shows itself.',['ARCH.'+a.nm+'.nm'],'model'),0));
 cl1.push(insClause(insSeg(lead?'It is your primary, how the soul expresses.'
  :ARCH[r.pi]?'It is not your primary. '+ARCH[r.pi].nm+' is.':ARCH_TIED,['r.pi'],'mine'),0));
 var ln=insLineFor(sel);
 if(ln&&insOk(ln.t))cl1.push(insClause(insBook('The record says: ',ln.t,[ln.src],''),1));
 /* ARCH names it Rebel and the eighteen name it Outlaw, the card's own join */
 var a18=(typeof ARCH18!=='undefined')?ARCH18.filter(function(x){return x[0]===a.nm||(a.nm==='Rebel'&&x[0]==='Outlaw');})[0]:null;
 var sab=a18?a18[1]:'', run=sab?(r.sabs||[]).filter(function(s){return s.nm===sab;})[0]:null;
 cl2.push(insClause(insSeg('Charge held at its point pulls it down, and a release lifts it. The archetype itself does not change.',
  ['model:archexpr'],'model'),1));
 if(sab){
  var seats=sabSeats(sab);
  cl2.push(insClause(insSeg('Its primary saboteur is '+sab
   +(seats.length?', with addresses at the '+insAnd(seats.map(insSeat))+(seats.length===1?' point':' points'):'')+'.',
   ['model:arch18'],'model',{place:true}),0));
  if(run)cl2.push(insClause(insSeg(sab+' is running now, and it pulls this archetype down.',['r.sabs:'+run.nm+'.w'],'mine'),0));
  else cl2.push(insClause(insSeg(sab+' is not running now.',['model:arch18'],'mine'),0));}
 cl3.push(insClause(insSeg(run?'A release works at an address, so open '+sab+' to start one on what bends this.'
  :'A release works at an address, so pick a pattern or an address to start one.',['model:release'],'model'),0));
 cl3.push(insClause(insSeg('Leaving it costs nothing. It is here next time.',['model:door'],'model'),0));
 /* THE MECHANIC: archExpr's input, and ARCHDOM's row, the table the trace
    graph climbs from an archetype to a domain by (archDomainOf) */
 var cl4=[insClause(insSeg('It is built from how fully it is expressed: charge held at the '+insSeat(a.b)+' point pulls it down.',
  ['ARCH.'+a.nm+'.b','model:archexpr'],'model',{place:true}),0)];
 var ad=(typeof archDomainOf==='function')?archDomainOf(a.nm):null;
 cl4.push(insClause(ad&&ad.nm
  ?insSeg('It points at the '+ad.nm+' domain, by the archetype to domain table, which is the same for everybody.',['model:archdom'],'model')
  :insSeg('The archetype to domain table does not join it to a domain yet.',['gap:archdom'],'gap'),1));
 var tar=insTech([{nm:a.nm+' expressed',kind:'archetype',v:ex,src:'r.aff'}].concat(run?[{nm:insBase(run),kind:'chain',v:run.w,src:'r.sabs:'+run.nm+'.w'}]:[]));
 if(tar)cl4.push(insClause(tar,0));
 return [insPack(INS_HEAD[0],cl1,INS_MAX[0]),insPack(INS_HEAD[1],cl2,INS_MAX[1]),insPack(INS_HEAD[2],cl3,INS_MAX[2]),insPack(INS_HEAD[3],cl4,INS_MAX[3])];}
function insParasMask(sel,r,o){
 var m=(r.maskRing||[]).filter(function(x){return x.nm===sel.nm;})[0];
 if(!m)return insParasOther(sel,o);
 var sb=m.bands||[], cl1=[], cl2=[], cl3=[];
 var all=insBySq(W.filter(function(n){return sb.indexOf(n.b)>=0;})), held=all.filter(function(n){return n.sq>=4;});
 cl1.push(insClause(insSeg(maskSay(m.nm)+' is a mask, speaking from the '+insAnd(sb.map(insSeat))+(sb.length===1?' point':' points')
  +(insHeld('weight',m.w)?', and charge is held under it.':', with no load on it yet.'),
  ['r.maskRing.'+m.nm+'.w'],'mine',{place:true}),0));
 cl1.push(insClause(insSeg('The load is the average charge left across every address at those points.',['model:mask'],'model'),1));
 var ln=insLineFor(sel);
 if(ln&&insOk(ln.t))cl1.push(insClause(insBook('The record says: ',ln.t,[ln.src],''),2));
 cl2.push(insClause(insSeg(all.length+' address'+(all.length===1?' sits':'es sit')+' under it, and '
  +(held.length?held.length+' of them '+(held.length===1?'is':'are')+' held.':'none of them is held.'),['model:mask'],'mine'),0));
 var top=all.filter(function(n){return insHeld('weight',n.sq);}).slice(0,3);
 if(top.length)cl2.push(insClause(insSeg('The heaviest '+(top.length===1?'is ':'are ')+insAnd(top.map(function(n){return n.k;}))+'.',
  top.map(function(n){return 'NODES.'+n.i+'.k';}),'mine'),1));
 cl3.push(insClause(insSeg(top.length?'A release works at an address, so open '+top[0].k+' to start one under this mask.'
  :'A release works at an address, so pick a pattern or an address to start one.',
  top.length?['model:release','NODES.'+top[0].i+'.k']:['model:release'],'model',top.length?{place:true}:{}),0));
 cl3.push(insClause(insSeg('Leaving it costs nothing. It is here next time.',['model:door'],'model'),0));
 /* THE MECHANIC: the load's own inputs, and the one step up the trace graph
    takes from a mask, to the first or second archetype seated under it
    (engine/trace.js, traceAboveRead), read off the same r.pi and r.si */
 var cl4=[insClause(insSeg('It is built from the '+all.length+' address'+(all.length===1?'':'es')+' at its points. Its load is their average charge.',
  ['model:mask'],'model'),0)];
 var under=[r.pi,r.si].map(function(x){return ARCH[x];}).filter(function(a,j,l){return a&&sb.indexOf(a.b)>=0&&l.indexOf(a)===j;});
 cl4.push(insClause(under.length
  ?insSeg('It is worn over the point of '+insAnd(under.map(function(a){return a.nm;}))+', '+(under.length===1?'an archetype':'archetypes')+' your reading leads with.',['r.pi','r.si'],'mine')
  :insSeg('Neither archetype your reading leads with is seated under it.',['r.pi','r.si'],'mine'),1));
 var tmk=insTech([{nm:maskSay(m.nm)+' load',kind:'weight',v:m.w,src:'r.maskRing.'+m.nm+'.w'}].concat(top.map(function(n){return {nm:n.k,kind:'weight',v:n.sq,src:'NODES.'+n.i+'.k'};})));
 if(tmk)cl4.push(insClause(tmk,0));
 return [insPack(INS_HEAD[0],cl1,INS_MAX[0]),insPack(INS_HEAD[1],cl2,INS_MAX[1]),insPack(INS_HEAD[2],cl3,INS_MAX[2]),insPack(INS_HEAD[3],cl4,INS_MAX[3])];}

/* ---------- the other kinds: a short reading, honest about the rest ---------- */
function insLineFor(sel){
 /* the one line the drill for this kind already quotes, with where it came from */
 if(sel.kind==='law'){
  var h=HARM.filter(function(x){return x.a==='spirit'&&x.t===sel.nm;})[0];
  if(h&&h.d)return {t:insFirst(h.d),src:'HARM.'+sel.nm+'.d'};}
 else if(sel.kind==='arch'){
  var a=ARCH.filter(function(x){return x.nm===sel.nm;})[0];
  if(a&&a.d)return {t:a.d,src:'ARCH.'+sel.nm+'.d',v:a.v};}
 else if(sel.kind==='mask'){
  var m=MASKS.filter(function(x){return x.nm===sel.nm;})[0];
  if(m&&m.v)return {t:m.v,src:'MASKS.'+sel.nm+'.v'};}
 else if(sel.kind==='seat'){
  var s=APC.filter(function(x){return x.b===sel.nm;})[0];
  if(s&&s.d)return {t:insFirst(s.d),src:'APC.'+sel.nm+'.d'};}
 return null;}
/* THE NOUN A SENTENCE TAKES FOR A KIND, where it is not the headline's word.
   INS_CAP is the identity line's label and one of them is a plural, Gates,
   the key the Laws of Action kept, so the sentence built from it read
   "Awareness is a gates." A sentence takes the singular, and the article is
   picked against that. */
var INS_ONE={gates:'Law of Action',seat:'point',path:'compass',bal:'balance',atom:'imprint'};
function insKindNoun(kind){
 var w=INS_ONE[kind]||(INS_CAP[kind]||'Selection').toLowerCase();
 return insArt(w)+' '+w;}
function insParasOther(sel,o){
 var nm=sel.nm||'';
 var lead=sel.kind==='core'?'The core is the center of the wheel.':(nm?insCap1(nm)+' is '+insKindNoun(sel.kind)+'.':insCap1(insKindNoun(sel.kind).replace(/^an? /,''))+' is selected.');
 var cl1=[insClause(insSeg(lead,['model:'+sel.kind],'model'),0)];
 var ln=insLineFor(sel);
 if(ln&&insOk(ln.t)){
  cl1.push(insClause(insBook('The record says: ',ln.t,[ln.src],'',sel.kind==='seat'),1));}
 var cl2=[insClause(insSeg('Nothing in your entries is linked to this yet. SeaQ has no longer reading of it so far.',['gap:'+sel.kind],'gap'),0)];
 var cl3=[insClause(insRouteTo(null),0),insClause(insDoorSeg(),0)];
 var cl4=[insClause(insSeg('SeaQ has no reading yet of what this one is built from.',['gap:'+sel.kind],'gap'),0)];
 return insFour(cl1,cl2,cl3,cl4);}

/* ---------- the shared pieces of the readers below ---------- */
function insFour(c1,c2,c3,c4){
 return [insPack(INS_HEAD[0],c1,INS_MAX[0]),insPack(INS_HEAD[1],c2,INS_MAX[1]),
  insPack(INS_HEAD[2],c3,INS_MAX[2]),insPack(INS_HEAD[3],c4,INS_MAX[3])];}
function insDoorSeg(){return insSeg('Leaving it costs nothing. It is here next time.',['model:door'],'model');}
/* a seat's row off the reading, seatRows (engine/compute.js): its pass is the
   one the Analytics point card prints, flSeats' arithmetic ported there */
function insSeatRow(r,b){return (r.seats||[]).filter(function(s){return s.seat===b;})[0]||null;}
/* whether a law was entered, lawIn's own answer, and its word, the thresholds
   the law card prints (lawDrillHtml) and the point card's rows (anaSeatCard),
   so the three readers of one law can never word it two ways */
function insLawRead(nm){return (typeof lawIn!=='function')||lawIn(nm);}
function insLawWord(v){return v<4?'shut':v>=7?'open':'working';}
function insLowLaw(){
 var L=SI.filter(function(l){return insLawRead(l.nm);});
 return L.map(function(l,j){return {l:l,j:j};}).sort(function(a,b){return ((S.law[a.l.nm]||0)-(S.law[b.l.nm]||0))||(a.j-b.j);})
  .map(function(z){return z.l;})[0]||null;}
/* WHERE A RELEASE WOULD START: the heaviest address at a point, or anywhere,
   that a release can actually open, insightRelease's own filter (a child
   emotion mapped, at least 1 held). None of these kinds offers a release
   itself, as the archetype and mask readers already do not, so the third
   register names the address and the door it is opened by. */
function insHeavyAt(b){return insBySq(W.filter(function(n){return (!b||n.b===b)&&n.cf&&n.sq>=1;}))[0]||null;}
function insRouteTo(n,where){
 return n?insSeg('A release works at an address, so open '+n.k+' to start one '+where+'.',['model:release','NODES.'+n.i+'.k'],'model',{place:true})
  :insSeg('A release works at an address, so pick a pattern or an address to start one.',['model:release'],'model');}
function insTopHeld(list){return list.filter(function(n){return insHeld('weight',n.sq);}).slice(0,3);}
function insHeaviestSeg(top){
 return insSeg('The heaviest '+(top.length===1?'is ':'are ')+insAnd(top.map(function(n){return n.k;}))+'.',
  top.map(function(n){return 'NODES.'+n.i+'.k';}),'mine');}
/* the same addresses' weights, for the mechanic's technical segment */
function insHeaviestTech(top,more){
 return insTech((more||[]).concat(top.map(function(n){return {nm:n.k,kind:'weight',v:n.sq,src:'NODES.'+n.i+'.k'};})));}
function insHeldSeg(all,held,lead,src){
 return insSeg(lead+(held.length?held.length+' of its '+all.length+' address'+(all.length===1?' is':'es '+(held.length===1?'is':'are'))+' held.'
  :'none of its '+all.length+' address'+(all.length===1?'':'es')+' is held.'),src,'mine',{place:true});}

/* ---------- a law and a point ----------
   THESE FELL THROUGH TO insParasOther, which gave both the same gap line for
   the second register and the same "pick a pattern" for the third, while the
   law card and the point card beside them (lawDrillHtml in ui/drills.js,
   anaLawCard and anaSeatCard in ui/analytics.js) already printed the law's
   state, its point and how much is held there, and the point's pass, its
   held addresses and its laws. Every figure and word below is one those cards
   already print off the same record, through the same helpers, so the rail and
   the cards cannot disagree. A law the person has not answered sits at the
   seed, and the card prints no figure for it (round J13), so neither does
   this, nor the headline. */
function insParasLaw(sel,r,o){
 var l=SI.filter(function(x){return x.nm===sel.nm;})[0]; if(!l)return insParasOther(sel,o);
 var nm=l.nm, bn=l.b, read=insLawRead(nm), v=S.law[nm];
 var all=insBySq(W.filter(function(n){return n.b===bn;})), held=all.filter(function(n){return n.sq>=SEAT_LOADED;});
 var cl1=[insClause(insSeg(nm+' is a Law of Moral Integrity, seated at the '+insSeat(bn)+' point.',['SI.'+nm+'.b'],'model',{place:true}),0)];
 cl1.push(insClause(read?insSeg('On your answers it is '+insLawWord(v)+'.',['S.law.'+nm],'mine')
  :insSeg('It is not answered yet.',['gap:law'],'gap'),0));
 var ln=insLineFor(sel);
 if(ln&&insOk(ln.t))cl1.push(insClause(insBook('The record says: ',ln.t,[ln.src],''),1));
 var cl2=[];
 if(read)cl2.push(insClause(insSeg(v<4?'This law is shut. A shut law lets more charge stay held at its point.'
  :v>=7?'This law is open. It is one of the things carrying your coherence.'
  :'It is working but not strong. It holds in some places and slips in others.',['S.law.'+nm],'mine'),0));
 else cl2.push(insClause(insSeg('Nothing is answered for it yet, so how it runs is not read.',['gap:law'],'gap'),0));
 cl2.push(insClause(insHeldSeg(all,held,'At its point, ',['SI.'+nm+'.b','model:slot']),0));
 var top=insTopHeld(held);
 if(top.length)cl2.push(insClause(insHeaviestSeg(top),1));
 var side=SI.filter(function(x){return x.b===bn&&x.nm!==nm;});
 if(side.length)cl2.push(insClause(insSeg('Seated beside it: '+insAnd(side.map(function(x){
  return x.nm+' '+(insLawRead(x.nm)?insLawWord(S.law[x.nm]):'not read yet');}))+'.',side.map(function(x){return 'SI.'+x.nm+'.nm';}),'mine'),2));
 var cl3=[insClause(insRouteTo(insHeavyAt(bn),'at this law’s point'),0),insClause(insDoorSeg(),0)];
 var cl4=[insClause(insSeg('It is built from your answers to its questions, each read from nothing to ten.',['model:law'],'model'),0),
  insClause(insSeg('It feeds your coherence: CQ is the '+SI.length+' laws added together, and this is one of them.',['model:cq'],'model'),0),
  insClause(insSeg('It also sets the relief at the '+insSeat(bn)+' point, so a shut law lets more charge stay held there.',['SI.'+nm+'.b','model:relief'],'model',{place:true}),1)];
 var tlw=insHeaviestTech(top,read?[{nm:nm,kind:'law',v:v,src:'S.law.'+nm}]:[]); if(tlw)cl4.push(insClause(tlw,0));
 return insFour(cl1,cl2,cl3,cl4);}
function insParasSeat(sel,r,o){
 var bn=sel.nm, ap=APC.filter(function(x){return x.b===bn;})[0], row=insSeatRow(r,bn);
 if(!ap||!row)return insParasOther(sel,o);
 var all=insBySq(W.filter(function(n){return n.b===bn;})), held=all.filter(function(n){return n.sq>=SEAT_LOADED;});
 var laws=SI.filter(function(x){return x.b===bn;});
 var cl1=[insClause(insSeg('The '+insSeat(bn)+' point is one of the '+BANDS.length+' assemblage points.',['APC.'+bn+'.b'],'model',{place:true}),0),
  insClause(insSeg('Signal passes through it on the way up the column.',['model:flow'],'model'),0)];
 var ln=insLineFor(sel);
 if(ln&&insOk(ln.t))cl1.push(insClause(insBook('The record says: ',ln.t,[ln.src],'',true),1));
 var cl2=[insClause(insHeldSeg(all,held,'Here, ',['APC.'+bn+'.b','model:slot']),0)];
 var top=insTopHeld(held);
 if(top.length)cl2.push(insClause(insHeaviestSeg(top),1));
 if(laws.length)cl2.push(insClause(insSeg((laws.length===1?'The law seated here: ':'The laws seated here: ')+insAnd(laws.map(function(x){
  return x.nm+' '+(insLawRead(x.nm)?insLawWord(S.law[x.nm]):'not read yet');}))+'.',laws.map(function(x){return 'SI.'+x.nm+'.nm';}),'mine'),1));
 var cl3=[insClause(insRouteTo(insHeavyAt(bn),'at this point'),0),insClause(insDoorSeg(),0)];
 var cl4=[insClause(insSeg('It is built from its '+all.length+' addresses: the charge they hold sets how much it passes.',['model:pass'],'model'),0),
  insClause(insSeg('It feeds Flow. The points pass signal in series, root upward, so what it does not pass, no point above it receives.',['model:flow'],'model'),0),
  insClause(insSeg(row.held?'It holds enough now to close the column here.':'It is not holding enough to close the column.',['r.seats'],'mine'),1)];
 if(laws.length)cl4.push(insClause(insSeg('The laws seated here feed it too: a shut law lets more charge stay held at it.',['model:relief'],'model'),2));
 cl4.push(insClause(insSeg('It passes '+fmtPct('pass',row.pass)+' of what reaches it.',['r.seats'],'mine',{fig:[insFig('pass',row.pass)],tech:true}),0));
 var tst=insHeaviestTech(top); if(tst)cl4.push(insClause(tst,0));
 return insFour(cl1,cl2,cl3,cl4);}

/* ---------- the six kinds with no reader of their own ----------
   The core, the Compass, Balance, an imprint, a Law of Action and a cone of
   the poles all read insParasOther's gap lines, beside a drill that printed
   the real figures (runCoreDrill, runCompassDrill, runBalDrill, runAtomDrill,
   runGatesDrill and runPoleDrill in ui/drills.js). Each reader below says what
   its drill already says, off the same engine reads: compute()'s CQ, EX, PULL,
   tier and balance, TIER_BY, verpRead and VERP_VS, MIRROR through compassAt,
   and the address an imprint landed on. The third register routes to a real
   release the same way the archetype and mask readers do. */
function insParasCore(r){
 var low=insLowLaw(), cl1=[], cl2=[];
 cl1.push(insClause(insSeg('The core is your coherence, CQ'+(r.tier?', and it reads '+r.tier+'.':'.'),['r.CQ','r.tier'],'mine'),0));
 var td=r.tier&&TIER_BY[r.tier]?TIER_BY[r.tier].def:'';
 if(td&&insOk(td))cl1.push(insClause(insBook('The record says: ',td,['TIER_BY.'+r.tier+'.def'],''),1));
 if(!r.complete)cl1.push(insClause(insSeg('Some of the laws are still to answer, and each counts nothing until it is.',['r.answered'],'mine'),0));
 var pl=fmtPct('pull',r.PULL);
 cl2.push(insClause(insSeg('Expression is your coherence times what the shadow leaves'+(pl!==PCT_DASH?', and the shadow is taking some of it':'')+'.',
  ['r.EX','r.PULL'],'mine'),0));
 if(low)cl2.push(insClause(insSeg('Your lowest law is '+low.nm+', seated at the '+insSeat(low.b)+' point.',
  ['S.law.'+low.nm,'SI.'+low.nm+'.b'],'mine',{place:true}),0));
 cl2.push(insClause(insSeg('Coherence is the alignment between what arrives, the way you read it, the intention behind it and the action that follows.',['model:core'],'model'),1));
 var cl3=[insClause(insRouteTo(low?insHeavyAt(low.b):insHeavyAt(),low?'at that law’s point':'where the most is held'),0),insClause(insDoorSeg(),0)];
 var cl4=[insClause(insSeg('It is built from the '+SI.length+' laws, each read from nothing to ten, added together.',['model:cq'],'model'),0),
  insClause(insSeg('The shadow does not touch it. It pulls on expression instead.',['model:pull'],'model'),0),
  insClause(insSeg('It feeds the word your reading carries and the place the compass marks.',['model:tier'],'model'),1)];
 var tco=insTech([{nm:'CQ',kind:'cq',v:r.CQ,src:'r.CQ'},{nm:'expression',kind:'expression',v:r.EX,src:'r.EX'},{nm:'shadow',kind:'pull',v:r.PULL,src:'r.PULL'}]
  .concat(low?[{nm:low.nm,kind:'law',v:S.law[low.nm],src:'S.law.'+low.nm}]:[]));
 if(tco)cl4.push(insClause(tco,0));
 if(!r.complete)cl4.push(insClause(insSeg((SI.length-(r.answered||0))+((SI.length-(r.answered||0))===1?' law is':' laws are')+' still to answer, out of '+SI.length+' laws.',['r.answered'],'mine',{tech:true}),0));
 return insFour(cl1,cl2,cl3,cl4);}
/* the axes the Compass and the cones read, each where compassAt places it,
   the unanswered ones left out the way the mirror drill prints them unread */
function insAxes(r){
 return MIRROR.map(function(m){return {m:m,pos:compassAt(insSeatRow(r,m.seat))};});}
function insParasPath(r){
 var cq=Math.max(0,Math.min(100,r.CQ)), cl1=[], cl2=[];
 cl1.push(insClause(insSeg('The compass places your coherence on a line from the base to the crown.',['r.CQ'],'mine'),0));
 if(r.tier)cl1.push(insClause(insSeg('The word there is '+r.tier+'.',['r.tier'],'mine'),0));
 cl2.push(insClause(insSeg('Above the middle line your energy builds more than it costs. Below it, it costs more than it builds.',['model:median'],'model'),0));
 var mid=r.complete&&cq>=MEDIAN_LO&&cq<=MEDIAN_HI;
 if(mid)cl2.push(insClause(insSeg('It sits in the middle range, where the reading crosses the line both ways.',['r.CQ','model:median'],'mine'),1));
 var ax=insAxes(r).filter(function(x){return x.pos!=null;}).sort(function(a,b){return a.pos-b.pos;}), lo=ax[0];
 if(lo)cl2.push(insClause(insSeg('Your lowest axis is '+lo.m.q+', between '+lo.m.dn+' and '+lo.m.up+', and it sits nearer '+(lo.pos<50?lo.m.dn:lo.m.up)+'.',
  ['MIRROR.'+lo.m.k+'.q','r.seats'],'mine'),1));
 var cl3=[insClause(insRouteTo(lo?insHeavyAt(lo.m.seat):insHeavyAt(),lo?'on that axis’s point':'where the most is held'),0),insClause(insDoorSeg(),0)];
 var cl4=[insClause(insSeg('It is built from your coherence alone: the marker is CQ, and how far it drifts is the range it moves in.',['model:compass'],'model'),0),
  insClause(insSeg('Each axis is read from what is held at its point and the integrity measured there, never asked.',['model:axis'],'model'),1)];
 cl4.push(insClause(insSeg('Coherence '+fmtPct('cq',cq)+' on a line from nothing at the base to '+fmtPct('cq',100)+' at the crown, the middle line at '+fmtPct('cq',MEDIAN)
  +(mid?', the middle range '+fmtPct('cq',MEDIAN_LO)+' to '+fmtPct('cq',MEDIAN_HI):'')+'.',['r.CQ','model:median'],'mine',
  {tech:true,fig:[insFig('cq',cq),insFig('cq',100),insFig('cq',MEDIAN)].concat(mid?[insFig('cq',MEDIAN_LO),insFig('cq',MEDIAN_HI)]:[])}),0));
 var tpa=lo?insTech([{nm:lo.m.q,kind:'axis',v:lo.pos,src:'MIRROR.'+lo.m.k+'.q'}]):null; if(tpa)cl4.push(insClause(tpa,0));
 return insFour(cl1,cl2,cl3,cl4);}
function insParasBal(r){
 var b=r.balance||{}, cl1=[], cl2=[];
 var heavy=function(list){return list.filter(function(c){return (S.charge[c]||0)>0;})
  .map(function(c,j){return {c:c,j:j};}).sort(function(x,y){return ((S.charge[y.c]||0)-(S.charge[x.c]||0))||(x.j-y.j);}).map(function(z){return z.c;})[0]||null;};
 cl1.push(insClause(insSeg('Balance is which way your field discharges, outward or inward.',['model:balance'],'model'),0));
 cl1.push(insClause(b.read?insSeg(b.lean===0?'It is even.':'It leans '+(b.lean>0?'outward':'inward')+'.',['r.balance'],'mine')
  :insSeg('Neither side holds enough yet, so no direction is named.',['gap:balance'],'gap'),0));
 cl2.push(insClause(insSeg('The '+(OUTWARD.length+INWARD.length)+' axes split by the direction the body takes under them. '+OUTWARD.length+' discharge outward and '
  +INWARD.length+' withdraw inward, so the means are what compare.',['model:balance'],'model'),1));
 var ho=heavy(OUTWARD), hi=heavy(INWARD), bits=[];
 if(ho)bits.push('outward is '+ho);
 if(hi)bits.push((ho?'inward ':'inward is ')+hi);
 if(bits.length)cl2.push(insClause(insSeg('The heaviest '+bits.join(', and ')+'.',[ho,hi].filter(Boolean).map(function(c){return 'S.charge.'+c;}),'mine'),1));
 var lean=b.read&&b.lean!==0?(b.lean>0?ho:hi):heavy(OUTWARD.concat(INWARD));
 var can=lean&&insightRelease({kind:'fet',nm:lean},r,{}).ok;
 var cl3=[insClause(can?insSeg('A release works at an address, so open '+lean+' to start one '+(b.read&&b.lean!==0?'on the side it leans.':'on the heaviest charge.'),
  ['model:release','CHILD.'+lean+'.nm'],'model'):insRouteTo(null),0),insClause(insDoorSeg(),0)];
 var cl4=[insClause(insSeg('It is built from the same charges every child emotion holds, split by direction.',['model:balance'],'model'),0),
  insClause(insSeg('It names a direction and is never added into coherence, which is the laws alone.',['model:cq'],'model'),0)];
 var tba=insTech((b.read?[{nm:'outward mean',kind:'charge',v:b.outMean,src:'r.balance'},{nm:'inward mean',kind:'charge',v:b.inMean,src:'r.balance'}]:[])
  .concat([ho,hi].filter(Boolean).map(function(c){return {nm:c,kind:'charge',v:S.charge[c],src:'S.charge.'+c};})));
 if(tba)cl4.push(insClause(tba,0));
 return insFour(cl1,cl2,cl3,cl4);}
/* AN IMPRINT is one entry's charge at one address. The drill knows which, and
   says so with insDoor's third argument now; the entry's own words stay in
   the drill, quoted whole, because the composer quotes nothing a person
   wrote (the header above). */
function insParasAtom(sel,r,o){
 var n=sel.i!=null?BY[sel.i]:null; if(!n)return insParasOther(sel,o);
 var cl1=[], cl2=[];
 cl1.push(insClause(insSeg('This imprint is charge one of your journal entries placed at '+n.k+'.',['NODES.'+n.i+'.k'],'mine'),0));
 cl1.push(insClause(insSeg('The map draws '+n.k+' '+insNodeAt(n)+(n.cf?', in the '+insSeat(n.b)+' point.':'.'),['NODES.'+n.i+'.n','NODES.'+n.i+'.b'],'model',{place:true}),1));
 cl1.push(insClause(insSeg('The reading placed it from your words, so it is inferred, not something you named.',['model:imprint'],'model'),2));
 cl2.push(insClause(insHeld('weight',n.sq)?insSeg(n.k+' still holds charge, from this entry and any others that reach it.',['NODES.'+n.i+'.k'],'mine',{place:true})
  :insSeg('Nothing is left held at '+n.k+' after the opposite.',['NODES.'+n.i+'.k'],'mine',{place:true}),0));
 if(n.cf)cl2.push(insClause(insSeg('It carries '+n.cf+'.',['S.charge.'+n.cf],'mine'),1));
 var cl3=[insClause(n.cf&&n.sq>=1?insRouteTo(n,'there'):insSeg('This address holds too little to open a release.',['gap:release'],'gap'),0),insClause(insDoorSeg(),0)];
 var sabs=insSabsAt(r,n.i).slice(0,3);
 var cl4=[insClause(insSeg('It is built from one entry in your journal, read word by word.',['model:imprint'],'model'),0),
  insClause(insSeg('It feeds the weight at '+n.k+(n.cf?' and the charge on '+n.cf:'')+'.',['NODES.'+n.i+'.k'],'model',{place:true}),0)];
 if(sabs.length)cl4.push(insClause(insSeg('Running on that address: '+insAnd(sabs.map(function(s){return insBase(s);}))+'.',
  sabs.map(function(s){return 'r.sabs:'+s.nm+'.w';}),'mine'),1));
 cl4.push(insClause(insSeg('Each step is a link the reading made, not a cause.',['model:trace'],'model'),3));
 var tat=insTech([{nm:n.k,kind:'weight',v:n.sq,src:'NODES.'+n.i+'.k'}].concat(n.cf?[{nm:n.cf,kind:'charge',v:S.charge[n.cf]||0,src:'S.charge.'+n.cf}]:[])
  .concat(sabs.map(function(s){return {nm:insBase(s),kind:'chain',v:s.w,src:'r.sabs:'+s.nm+'.w'};})));
 if(tat)cl4.push(insClause(tat,0));
 return insFour(cl1,cl2,cl3,cl4);}
/* A LAW OF ACTION. The drill opens it by key and the tests by name, so both
   find it. "Nothing read yet" only when nothing was, the drill's own rule. */
function insGate(nm){return verpRead().filter(function(x){return x.k===nm||x.nm===nm;})[0]||null;}
function insParasGates(sel,r,o){
 var v=insGate(sel.nm); if(!v)return insParasOther(sel,o);
 var V=verpRead(), evid=V.some(function(x){return x.n>0;}), up=v.side==='higher';
 var vs=V.filter(function(x){return x.k===VERP_VS[v.k];})[0], cl1=[], cl2=[];
 cl1.push(insClause(insSeg(v.nm+' is '+insKindNoun('gates')+', a move of '+(up?'right':'wrong')+' action.',['VERP.'+v.k+'.side'],'model'),0));
 cl1.push(insClause(v.n?insSeg('Sentences of yours have run through it in your stories.',['model:verp'],'mine')
  :insSeg(evid?'No sentence of yours has run through it yet.':'Nothing read yet, so no sentence of yours has run through it.',['gap:verp'],'gap'),0));
 if(insOk(v.d))cl2.push(insClause(insBook('What it sounds like: ',v.d,['VERP.'+v.k+'.d'],'.'),0));
 cl2.push(insClause(insSeg(up?'It lets the feeling pass without sticking.':'It makes the feeling stick in your body as charge.',['VERP.'+v.k+'.side'],'model'),0));
 if(vs)cl2.push(insClause(insSeg(vs.nm+' stands across from it.',['VERP.'+vs.k+'.nm'],'mine'),1));
 var cl3=[insClause(insRouteTo(insHeavyAt(),'where the most is held'),0),insClause(insDoorSeg(),0)];
 var cl4=[insClause(insSeg('It is built from the sentences in your stories that match its cues'+(v.n?', '+v.n+' so far':'')+'.',['model:verp'],'mine'),0),
  insClause(insSeg('It feeds one share of the '+V.length+' Laws of Action. Nothing you are shown is multiplied by it, and coherence is the laws alone.',['model:verp'],'model'),0)];
 var tga=insTech((v.n?[{nm:v.nm+' share',kind:'gate',v:v.pct,src:'model:verp'}]:[]).concat(vs&&vs.n?[{nm:vs.nm+' share',kind:'gate',v:vs.pct,src:'VERP.'+vs.k+'.nm'}]:[]));
 if(tga)cl4.push(insClause(tga,0));
 return insFour(cl1,cl2,cl3,cl4);}
function insParasPole(sel,r){
 var up=!/downward/i.test(sel.nm||''), ax=insAxes(r), on=ax.filter(function(x){return x.pos!=null;}), cl1=[], cl2=[];
 cl1.push(insClause(insSeg(up?'The upward cone is the '+MIRROR.length+' qualities at full expression.'
  :'The downward cone is the same '+MIRROR.length+' qualities at full inversion.',['model:pole'],'model'),0));
 cl1.push(insClause(insSeg('They are behaviours, not entities, and coordinates, not a summit.',['model:pole'],'model'),1));
 var byPos=on.slice().sort(function(a,b){return a.pos-b.pos;}), near=up?byPos[byPos.length-1]:byPos[0], far=up?byPos[0]:byPos[byPos.length-1];
 if(near){
  cl2.push(insClause(insSeg('You sit nearest full '+(up?'expression':'inversion')+' on '+near.m.q+', toward '+(up?near.m.up:near.m.dn)+'.',
   ['MIRROR.'+near.m.k+'.q','r.seats'],'mine'),0));
  if(far&&far!==near)cl2.push(insClause(insSeg('And furthest on '+far.m.q+'.',['MIRROR.'+far.m.k+'.q','r.seats'],'mine'),1));}
 else cl2.push(insClause(insSeg('No axis is answered yet, so nothing places you on one.',['gap:axis'],'gap'),0));
 var open=ax.length-on.length;
 if(near&&open)cl2.push(insClause(insSeg(open+(open===1?' axis is':' axes are')+' not answered yet.',['gap:axis'],'gap'),2));
 var lo=byPos[0];
 var cl3=[insClause(insRouteTo(lo?insHeavyAt(lo.m.seat):insHeavyAt(),lo?'on the point of your lowest axis':'where the most is held'),0),insClause(insDoorSeg(),0)];
 var cl4=[insClause(insSeg('It is built from each axis’s point: the charge held there and the integrity of the laws seated there place you on it.',['model:axis'],'model'),0),
  insClause(insSeg('It is read rather than asked, and it is not a verdict.',['model:axis'],'model'),0)];
 var tpo=near?insTech([{nm:near.m.q,kind:'axis',v:near.pos,src:'MIRROR.'+near.m.k+'.q'}].concat(far&&far!==near?[{nm:far.m.q,kind:'axis',v:far.pos,src:'MIRROR.'+far.m.k+'.q'}]:[])):null;
 if(tpo)cl4.push(insClause(tpo,0));
 return insFour(cl1,cl2,cl3,cl4);}

/* ============================================================
   THE PAGES. One per register, in his order: what it is, how it works, the
   behaviour, the mechanic. The dots page down through one selection and
   never change it. Until 20 November they paged sideways, into the
   selection's parts and its parent (insPageSels, gone with that): those
   records are named now, with their percents, in the fourth register, and
   each is one press away in the stack below, which is where a selection is
   changed.

   WITH THE SAFETY CHECK ON, the behaviour register is the safety line alone
   and it is the first page, so the line is never behind a dot.
   ============================================================ */
function insTitle(sel,r){
 if(INS_LIST[sel.kind]){var p=insFind(r,sel.kind,sel.nm);return p?insBase(p):sel.nm;}
 if(sel.kind==='addr'||(sel.kind==='atom'&&sel.i!=null)){var n=BY[sel.i];return n?n.k:'';}
 if(sel.kind==='gates'){var v=insGate(sel.nm);if(v)return v.nm;}
 return sel.nm||INS_CAP[sel.kind]||'';}
/* an imprint is keyed by its address, so a second imprint opened is a new
   selection and starts on its first page */
function insSelKey(sel){return sel?sel.kind+':'+(sel.kind==='addr'||(sel.kind==='atom'&&sel.i!=null)?sel.i:(sel.nm||'')):'';}
/* ============================================================
   THE INVERSION, the fifth register, 4 December. Built only from records the
   engine already carries as an opposite (INS_MAX says which). It is a
   reading of what sits on the other side of a pattern, as capacity that may
   be reclaimed, and says so with may and never with will. INS_INV_BAN is the
   list of promises it may not make, and tests/insightread.js holds every
   page of every selection against it.
   ============================================================ */
var INS_INV_BAN=/\b(guarantee[sd]?|ensure[sd]?|promise[sd]?|cure[sd]?|heal(s|ed)?|fix(es|ed)?|always|certainly|definitely|will|prove[sn]?)\b/i;
var INS_INV_ROOM='How much room it makes, and whether it fills, is not known ahead. A release sits beside care and does not stand in for it.';
function insInvGap(why,kind){
 return [insClause(insSeg(why,['gap:inversion'],'gap'),0)];}
/* one child emotion's opposite. Its installed percent stood here until 6
   December and moved to the mechanic page's technical segment; a child emotion
   has no mechanic page since rule 304, so no page of it prints the percent:
   R03 rules it out of the inversion's prose. Addresses and patterns still read this. */
function insInvFetSeg(c,first){
 return insClause(insSeg(c.opp+' is the opposite of '+c.nm+'.',['CHILD.'+c.nm+'.opp'],'mine'),first?0:1);}
/* THE ONE THING TO DO INSTEAD (engine/acts.js), beside every opposite this register names */
/* an act the check on a SeaQ line would hold is left to the drill, where it stands as the table's own */
function insActInto(cl,a){if(a&&insOk(a.t)&&!INS_INV_BAN.test(a.t)&&srcVetLine('Do this instead: '+a.t,{kind:'reading'}).ok)cl.push(insClause(insSeg('Do this instead: '+a.t,[a.src],'model'),1));}
/* the release clause, only where a release is on offer and the safety check is off */
function insInvRoom(lead,rel,safe){
 if(safe||!rel||!rel.ok)return [];
 return [insClause(insSeg(lead+' '+INS_INV_ROOM,['model:release'],'model'),1)];}
/* HOW BOTH POLES WORK, a child emotion's fifth register, positive first. Installed is the glossary's own
   definition: how much of each opposite feeling is in place where its feeling was. The three with two forms
   say the form you want first, in CHILD_VAL's own words (it passes, it holds). */
function insPolesFet(c,rel,safe){
 var cl=[], v=S.charge[c.nm]||0, p=S.replace[c.nm]||0;
 cl.push(insClause(insSeg('Installed, '+c.opp+' is in place where '+c.nm+' sat.',['CHILD.'+c.nm+'.opp','model:installed'],'model'),0));
 if(c.sub&&c.sub.length){
  c.sub.filter(function(f){return f.val==='wanted';}).concat(c.sub.filter(function(f){return f.val!=='wanted';})).forEach(function(f){
   var t=f.nm+(f.val==='wanted'?' is the form you want: it passes. ':' is the form that holds. ')+f.d;
   cl.push(insClause(insSeg(t,['CHILD.'+c.nm+'.sub.'+f.nm+'.d'],'model',{place:INS_BODYWORD.test(t)}),0));});}
 else cl.push(insClause(insSeg('Held, '+c.nm+' builds charge at its address.',['CHILD.'+c.nm+'.nm','model:held'],'model'),0));
 var lean=(v-p)*5>0?'It leans toward being held: more is held than installed.'
  :((v-p)*5<0?'It leans toward '+c.opp+': more is installed than held.':'Held and installed sit level.');
 if(v>0||p>0)cl.push(insClause(insSeg(lean,['S.charge.'+c.nm,'S.replace.'+c.nm],'mine'),0));
 insInvRoom('Where '+c.nm+' is held, a release may make room for '+insLow1(c.opp)+'.',rel,safe).forEach(function(x){cl.push(x);});
 return cl;}
function insInvFet(c,rel,safe){
 var cl=[insInvFetSeg(c,true)];
 if(safe)cl.push(insClause(insSeg(c.nm+' and '+insLow1(c.opp)+' are two ends of the same feeling.',['CHILD.'+c.nm+'.opp'],'model'),1));
 insInvRoom('Where '+c.nm+' is held, a release may make room for '+insLow1(c.opp)+'.',rel,safe).forEach(function(x){cl.push(x);});
 return cl;}
function insInvAddr(n,rel,safe){
 var c=n.cf?CHILD.filter(function(x){return x.nm===n.cf;})[0]:null;
 if(!c)return insInvGap('No child emotion is mapped to this address yet, so no opposite is on file for it.');
 var cl=[insClause(insSeg('This address carries '+c.nm+'.',['NODES.'+n.i+'.cf'],'mine'),0)];
 insInvFet(c,rel,safe).forEach(function(x){cl.push(x);});
 insActInto(cl,actOfAddr(n));
 return cl;}
function insInvPattern(o,r,rel,safe){
 if(o.over)return insInvGap('This is already the opposite, pushed past where it helps. No further opposite is on file for it.');
 var cl=[], base=insBase(o), key=KB_KEY(base), card, def, words;
 if(o.kind==='hy'){
  var h=HCXCARD[key];
  if(h&&h.inverseName&&insOk(h.inverseName))
   cl.push(insClause(insSeg('Its opposite mode is '+h.inverseName+'.',['HCXCARD.'+key+'.inverseName'],'book'),0));
  if(h&&h.inverseDefinition&&insOk(h.inverseDefinition)&&!INS_INV_BAN.test(h.inverseDefinition))
   cl.push(insClause(insBook('The record says: ',h.inverseDefinition,['HCXCARD.'+key+'.inverseDefinition'],''),1));}
 else{
  var hs=insHeavySab(o), sb=hs&&!hs.over?hs:null, sk=sb?KB_KEY(insBase(sb)):'';
  card=sk?SABCARD[sk]:null;
  var lead=o.kind==='sab'?'':'Its loudest part, '+(sb?insBase(sb):'')+', ';
  if(card&&card.op&&insOk(card.op)){
   words=String(card.op).split(/,\s*/).map(insLow1);
   cl.push(insClause(insSeg((lead?lead+'opens toward ':'It opens toward ')+insAnd(words)+'.',['SABCARD.'+sk+'.op'],'book'),0));}
  if(card&&card.a&&insOk(card.a)&&!INS_INV_BAN.test(card.a))
   cl.unshift(insClause(insPlain('',card.a,['SABCARD.'+sk+'.a']),0));}
 /* one of the sixteen has its own opposite (SAB_OPP), said in place of the
    feelings'; every other pattern says the child emotions it runs on, the
    heaviest held first */
 var own=o.kind==='sab'?sabOpp(base):'';
 if(own)cl.push(insClause(insSeg('The opposite of '+base+' is '+own+'.',['SAB_OPP.'+base],'mine'),0));
 else insFets(o).slice(0,2).forEach(function(c,i){cl.push(insInvFetSeg(c,!cl.length&&i===0));});
 if(!cl.length)return insInvGap('No opposite is on file for this pattern yet.');
 insActInto(cl,actOfPattern(o));
 insInvRoom('Where it is held, a release may make room for what sits on the other side.',rel,safe).forEach(function(x){cl.push(x);});
 return cl;}
/* the fifth register, for any selection: the opposite on file, or one honest
   line saying there is none and what is missing. Where the person wrote a
   word the reading links here, the opposite is set in that moment, once,
   with the person's word quoted and nothing added to it: what the other
   side would look like there is theirs to find, and no record says it. */
function insInvAt(c,ev){
 if(!c||!ev||!ev.length)return [];
 var s=ev[0], day=insDay(s.t), w=s.words[0];
 return [insClause(insSeg('Where you wrote “'+w+'”'+(day?' on '+day:'')+', the other side of '+c.nm+' is '+insLow1(c.opp)+'.',
  ['story:'+s.id+'@'+s.addrs[0],'CHILD.'+c.nm+'.opp'],'quote',{q:w,hush:true}),2)];}
function insInversion(sel,r,rel,safe,ev){
 var cl, at=null;
 if(INS_LIST[sel.kind]){var p=insFind(r,sel.kind,sel.nm); cl=p?insInvPattern(p,r,rel,safe):insInvGap('No opposite is on file for this pattern yet.');
  if(p&&!p.over){var f0=insFets(p)[0]; if(f0&&ev&&ev.length){var hit=ev.filter(function(s){return s.addrs.some(function(i){return BY[i]&&BY[i].cf===f0.nm;});});
   at=hit.length?insInvAt(f0,hit):null;}}}
 else if(sel.kind==='fet'){
  var c=CHILD.filter(function(x){return x.nm===sel.nm;})[0];
  cl=c?insPolesFet(c,rel,safe):insInvGap('No opposite is on file for this child emotion yet.');
  if(c)insActInto(cl,actOfChild(c.nm));
  at=insInvAt(c,ev);}
 else if(sel.kind==='addr'||(sel.kind==='atom'&&sel.i!=null)){
  var n=BY[sel.i]; cl=n?insInvAddr(n,rel,safe):insInvGap('No opposite is on file for this address yet.');
  if(n&&n.cf)at=insInvAt(CHILD.filter(function(x){return x.nm===n.cf;})[0],ev);}
 else cl=insInvGap(insCap1(insKindNoun(sel.kind))+' has no opposite on file, so there is nothing to show here yet.');
 /* a gap stays one line: a word of the person's is set beside an opposite,
    never beside the absence of one */
 if(at&&at.length&&!cl.every(function(x){return x.s.kind==='gap';}))at.forEach(function(x){cl.push(x);});
 return insPack(insHeadFor(sel,4),cl,INS_MAX[4]);}
/* WHAT ONE READING IS READ FROM, worked out once and handed to every
   register, 6 December (R03): the shared scope, every registered path above
   and below the selection (insightScope), and the person's own words at the
   selection's own addresses (insEvFor). Never an ancestor's addresses: a
   word written about a part of a complex is not a word about the complex's
   other parts. */
function insOwnIds(sel,r){
 if(INS_LIST[sel.kind]){var p=insFind(r,sel.kind,sel.nm); return p?leaves(p).map(function(n){return n.i;}):[];}
 if(sel.kind==='fet')return W.filter(function(n){return n.cf===sel.nm;}).map(function(n){return n.i;});
 if(sel.kind==='addr'&&BY[sel.i])return [sel.i];
 return [];}
function insReadCtx(sel,r,o,g){
 var sc=insightScope(sel,r,W), rec=insRecOf(r,o);
 /* the climb above the chain, off the record's own trace graph, read by
    insightTraceScope, the reader the conversation already uses, so the two
    can never name a different lineage. Only for the record the reading is
    of (insRecOf), and never sideways: that reader walks up and down from
    the selection alone */
 if(g&&rec&&typeof insightTraceScope==='function'){
  var up=insightTraceScope(sel,Object.assign({},r,{rec:rec}),g,{graphRecord:rec,upper:true,addresses:W},sc.ok?sc:null);
  if(up&&up.cascade)sc=Object.assign({},up.cascade,{coverage:sc.coverage||{complete:false,why:'read off the trace graph'},graph:true});}
 return {sc:sc,ev:insEvFor(o,r,insOwnIds(sel,r))};}
/* the four registers each reader writes, and the fifth appended here, so no
   reader had to learn there are five */
function insParas(sel,r,g,o,k){
 k=k||insReadCtx(sel,r,o||{},g);
 var ps=insParas4(sel,r,g,o,k); if(!ps)return null;
 var rel=insightRelease(sel,r,o||{});
 ps.push(insInversion(sel,r,rel,!!(o&&o.safe),(o&&o.safe)?[]:k.ev));
 return ps;}
function insParas4(sel,r,g,o,k){
 o=o||{}; k=k||insReadCtx(sel,r,o,g);
 var safe=!!o.safe, rel=insightRelease(sel,r,o), ps, ev=k.ev, sc=k.sc;
 if(INS_LIST[sel.kind]){
  var p=insFind(r,sel.kind,sel.nm); if(!p)return null;
  return [insP1Pattern(p,r,ev),insP2Pattern(p,r,g,sc,ev),insP3Pattern(p,r,rel,safe,ev),insP4Pattern(p,r,g,sc,ev)];}
 if(sel.kind==='fet'){
  var c=CHILD.filter(function(x){return x.nm===sel.nm;})[0]; if(!c)return null;
  return [insP1Fet(c,r,ev),insP2Fet(c,r,g,ev),insSafeP3(sel),null];}
 if(sel.kind==='addr'){
  var n=BY[sel.i]; if(!n)return null;
  return [insP1Addr(n,r,ev),insP2Addr(n,r,g,ev),insP3Addr(n,r,rel,safe,ev),insP4Addr(n,r,g,sc,ev)];}
 if(sel.kind==='dom'){
  var d=DOMAINS.filter(function(x){return x.nm===sel.nm;})[0]; if(!d)return null;
  ps=insParasDom(d,o,g);}
 else{
  var K={arch:insParasArch,mask:insParasMask,law:insParasLaw,seat:insParasSeat,gates:insParasGates,atom:insParasAtom};
  ps=K[sel.kind]?K[sel.kind](sel,r,o)
   :sel.kind==='core'?insParasCore(r):sel.kind==='path'?insParasPath(r):sel.kind==='bal'?insParasBal(r)
   :sel.kind==='pole'?insParasPole(sel,r):insParasOther(sel,o);}
 if(safe)ps[2]=insSafeP3(sel);
 return ps;}
/* THE ONE ENTRY. sel is {kind, nm} or {kind:'addr', i}. Returns
   {ok, id, pages, rel, safe}, or {ok:false, why} when nothing can be read:
   an unread record, a pattern that is no longer running. */
function insightRead(sel,r,g,o){
 o=o||{};
 if(!sel||!r)return {ok:false,why:'none'};
 if(r.unread)return {ok:false,why:'unread'};
 var k=insReadCtx(sel,r,o,g);
 var paras=insParas(sel,r,g,o,k);
 if(!paras)return {ok:false,why:'gone'};
 var obj=INS_LIST[sel.kind]?insFind(r,sel.kind,sel.nm):null;
 var kindWord=INS_CAP[sel.kind]||'Selection';
 if(obj&&obj.over)kindWord=kindWord+', overshot';
 var fig='';
 if(obj)fig=fmtPct('chain',obj.w);
 else if(sel.kind==='addr'&&BY[sel.i])fig=fmtPct('weight',BY[sel.i].sq);
 else if(sel.kind==='fet')fig=fmtPct('charge',S.charge[sel.nm]||0);
 /* an unanswered law sits at the seed, and its card prints no figure for it */
 else if(sel.kind==='law'&&S.law&&S.law[sel.nm]!==undefined&&insLawRead(sel.nm))fig=fmtPct('law',S.law[sel.nm]);
 /* MASK AND ARCHETYPE HAD NO FIGURE HERE, round <ana-squarified-treemap>: the
    headline carried a figure for a pattern, an address, a fetter and a law,
    and nothing for the two kinds a squarified cell can now open straight into
    Insight on. Both numbers already exist and are already printed elsewhere
    on this same record (ui/analytics.js's anaField call for Masks read
    fmtPct('weight',m.w) off r.maskRing, and for Archetypes read
    fmtPct('archetype',archExpr(i))); this only lets the rail's own headline
    read the same figure instead of staying blank. A domain gets none here on
    purpose: engine/compute.js never measures a domain's charge, a domain is
    a selection out of the blueprint, and anaField's own comment for Domains
    said so by name ("a domain, which is a selection and not a measurement,
    prints none"). Inventing a domain percent here would be exactly the
    fabricated figure this file's own validateProfile boundary exists to
    refuse elsewhere. */
 else if(sel.kind==='mask'){
  var mk=(r.maskRing||[]).filter(function(x){return x.nm===sel.nm;})[0];
  if(mk)fig=fmtPct('weight',mk.w);}
 else if(sel.kind==='arch'){
  var ai=-1; ARCH.forEach(function(a,i){if(a.nm===sel.nm)ai=i;});
  if(ai>=0)fig=fmtPct('archetype',archExpr(ai));}
 var title=insTitle(sel,r);
 var c0=sel.kind==='fet'?CHILD.filter(function(x){return x.nm===sel.nm;})[0]:null;
 var order=insLayered(sel)?INS_LAYER.slice():o.safe?[2,0,1,3,4]:[0,1,2,3,4];
 if(sel.kind==='fet')order=o.safe?[2,0,1,4]:[0,1,4];
 var pages=order.map(function(j,i){
  return {key:insSelKey(sel)+'#'+INS_REG[j],sel:sel,title:title,reg:INS_REG[j],name:insRegNameFor(sel,j),paras:[paras[j]],
   aria:'Page '+(i+1)+' of '+order.length+', '+insRegNameFor(sel,j)+', '+title,
   tip:'Page '+(i+1)+': '+insRegNameFor(sel,j)+' of '+title};});
 /* SCOPE AND MODE, 6 December (R03). scope is the shared structural index
    the reading was composed from, identities and edges only, so a consumer
    or a test can see every registered part and path the prose summarised
    and check that none was dropped. mode says what the reading stands on:
    the person's own words and the energetics, the energetics alone, or a
    kind with no personal layer at all. The legacy keys are unchanged. */
 var quoted=paras.some(function(p){return p&&p.segs.some(function(s){return s.kind==='quote';});});
 var mode=quoted?'personal-and-energetic':(insOwnIds(sel,r).length?'energetic-only':'canon-only');
 return {ok:true,safe:!!o.safe,id:{key:insSelKey(sel),title:title,kindWord:kindWord,from:sel.kind==='sab'?sabFrom(sel.nm):'',fig:fig,
  over:!!(obj&&obj.over),pair:c0?[c0.opp,c0.nm]:null},pages:pages,rel:insightRelease(sel,r,o),scope:k.sc,mode:mode};}
/* THE WHOLE PERSON, FOR THE AVATAR PAGE'S FIRST TWO LAYERS, 25 December. The page opened on "Born under a Pisces sun with
   Aquarius rising. What is running now is Weaver through Explorer", and his answer was "you basically just said 2 sentences
   that I have no fucking clues what you're talking about". It opens on this now: what the person wrote, the day of their
   loudest habit, what it gives and costs, and a question. No name stands here. sel is the pattern the words are about, for
   the layer that names it. Three ways in, the first that has something: a habit with a card, a feeling held, a good thing
   run long. {ok:false} when there is none of them, and nothing is made up. Pure, and never spoken where it quotes. */
function insightWhole(r,o){
 if(!r||r.unread)return {ok:false,why:'unread'};
 if(o&&o.safe)return {ok:false,why:'safe'};
 var hs=insByW((r.sabs||[]).filter(function(x){return !x.over&&insScene(KB_KEY(insBase(x)));}))[0]||null;
 var segs=function(a){return a.filter(Boolean).map(function(c){return c.s||c;});};
 if(hs){
  var key=KB_KEY(insBase(hs)), sn=insScene(key), src=['SABCARD.'+key+'.h'], sel={kind:'sab',nm:hs.nm};
  return {ok:true,from:'habit',sel:sel,name:insBase(hs),
   you:segs(insDayClauses(key,insEvFor(o||{},r,insOwnIds(sel,r)))),
   works:segs([sn.gives&&insPlain('',sn.gives,src),sn.costs&&insPlain('',sn.costs,src),insUnder(hs)]),
   ask:segs([sn.ask&&insAskSeg(key,sn.ask)]), side:segs([SABCARD[key].a&&insPlain('',SABCARD[key].a,['SABCARD.'+key+'.a'])])};}
 var h=insFetMost(), L=CHILD.filter(function(c){return (S.replace[c.nm]||0)>0;})
  .sort(function(a,b){return (S.replace[b.nm]||0)-(S.replace[a.nm]||0);})[0]||null;
 if(!h&&!L)return {ok:false,why:'nothing'};
 var long=!!L&&(!h||(S.replace[L.nm]||0)>(S.charge[h.nm]||0)), c=long?L:h, F=INS_FEEL[c.nm], at='INS_FEEL.'+c.nm+'.', fs={kind:'fet',nm:c.nm};
 return {ok:true,from:long?'long':'feeling',sel:fs,name:long?c.opp:c.nm,
  you:segs((h?insEvClauses(insEvFor(o||{},r,insOwnIds(fs,r)),0):[]).concat(long?insLongClauses(L):[insPlain(INS_KNOW,F.day,[at+'day'])])),
  works:segs(long&&h?[insSeg('There is still some '+insNoun(h.nm)+' as well.',['S.charge.'+h.nm],'mine'),insPlain('It can look like this. ',INS_FEEL[h.nm].day,['INS_FEEL.'+h.nm+'.day']),insPlain('',INS_FEEL[h.nm].costs,['INS_FEEL.'+h.nm+'.costs'])]
   :[insPlain('',F.costs,[at+'costs'])]),
  ask:segs([insPlain('',INS_FEEL[(h||c).nm].ask,['INS_FEEL.'+(h||c).nm+'.ask'])]),
  side:segs([insSeg('The other end of '+insNoun(c.nm)+' is '+insNoun(c.opp)+'.',['CHILD.'+c.nm+'.opp'],'mine'),insPlain('It can look like this. ',F.side,[at+'side'])])};}
/* the words of one paragraph or page, plain, for the voice and for the tests.
   speakOnly keeps the segments the voice may say. */
function insightText(paras,speakOnly){
 return paras.map(function(p){
  return p.h+' '+p.segs.filter(function(s){return !speakOnly||s.speak;}).map(function(s){return s.text;}).join(' ');}).join(' ');}

/* Read-only structural index for contextual Insight conversation. Unlike the
   display's top-three summary, this keeps every registered edge below the
   chosen pattern and every parent path above it. It never expands an
   ancestor's unrelated children. Identity only: no story, raw record, body
   place, figure, provider payload or action. The host must establish record
   access and current selection before calling; this is not authorization.
   Other selection types and evidence retrieval are separate host adapters. */
function insightPatternCascade(sel,r,o){
 if(!sel||!r||r.unread)return {ok:false,why:'unread'};
 if(!o||o.safe!==false)return {ok:false,why:'unavailable'};
 return insCascade(sel,r,o.addresses);
}
/* THE STRUCTURE ALONE, 6 December (R03), split out of insightPatternCascade
   so the reading can be composed from the same index the conversation reads
   without passing safe:false to get past a guard that is the conversation's.
   The reading's mechanic named the chain with the safety check on before
   this and still does; the conversation still refuses with it on, at its
   own door. Unchanged in what it walks. It also says what it could not
   use: invalid counts parts that were not a pattern of a lower rung or an
   address, and locked names the kinds the plan hides, so coverage is never
   claimed as complete when it was not. */
function insCascade(sel,r,addrs){
 if(!sel||!r||r.unread)return {ok:false,why:'unread'};
 var kinds=['sab','cx','hy','sup'], invalid=0;
 var address=sel.kind==='addr'&&Number.isInteger(sel.i)&&Array.isArray(addrs)&&addrs.some(function(n){return n&&n.i===sel.i;});
 if(!address&&(kinds.indexOf(sel.kind)<0||typeof sel.nm!=='string'))return {ok:false,why:'unsupported'};
 var locked=Array.isArray(r.locked)?r.locked:[];
 var nodes=new Map(), down=new Map(), up=new Map(), visited=new Set();
 function identity(x){
  if(!x||typeof x!=='object')return null;
  if(kinds.indexOf(x.kind)>=0&&locked.indexOf(x.kind)<0&&typeof x.nm==='string'&&x.nm)
   return {key:x.kind+':'+x.nm,kind:x.kind,nm:x.nm};
  if(!x.parts&&Number.isInteger(x.i)&&x.i>=0)
   return {key:'addr:'+x.i,kind:'addr',i:x.i};
  return null;
 }
 function link(a,b){
  if(a===b)return;
  if(!down.has(a))down.set(a,new Set());
  if(!up.has(b))up.set(b,new Set());
  down.get(a).add(b); up.get(b).add(a);
 }
 function scan(x){
  var n=identity(x);if(!n)return;
  if(!nodes.has(n.key))nodes.set(n.key,n);
  if(visited.has(x))return;
  visited.add(x);
  if(n.kind==='addr'||!Array.isArray(x.parts))return;
  x.parts.forEach(function(c){
   var d=identity(c);if(!d){invalid++;return;}
   // Only real downward pattern rungs or an address leaf.
   if(d.kind!=='addr'&&kinds.indexOf(d.kind)>=kinds.indexOf(n.kind)){invalid++;return;}
   if(!nodes.has(d.key))nodes.set(d.key,d);
   link(n.key,d.key);scan(c);
  });
 }
 kinds.forEach(function(k){(Array.isArray(r[INS_LIST[k]])?r[INS_LIST[k]]:[]).forEach(scan);});
 var root=address?'addr:'+sel.i:sel.kind+':'+sel.nm;
 if(address&&!nodes.has(root))nodes.set(root,{key:root,kind:'addr',i:sel.i});
 if(!address&&(!insFind(r,sel.kind,sel.nm)||!nodes.has(root)))return {ok:false,why:'gone'};
 function walk(index,reverse){
  var seen=new Set([root]),queue=[root],edges=[];
  for(var i=0;i<queue.length;i++){
   var a=queue[i];
   (index.get(a)||[]).forEach(function(b){
    edges.push(reverse?{parent:b,child:a}:{parent:a,child:b});
    if(!seen.has(b)){seen.add(b);queue.push(b);}
   });
  }
  return {nodes:queue.slice(1).map(function(k){return nodes.get(k);}),edges:edges};
 }
 var below=walk(down,false),above=walk(up,true);
 return {ok:true,root:nodes.get(root),descendants:below.nodes,ancestors:above.nodes,
  edges:above.edges.concat(below.edges),coverage:{locked:locked.filter(function(k){return kinds.indexOf(k)>=0;}),invalid:invalid,
   complete:invalid===0&&!locked.some(function(k){return kinds.indexOf(k)>=0;})}};
}
/* ONE SCOPE FOR THE READING AND THE CONVERSATION, 6 December (R03). A
   pattern or an address is its own cascade; a child emotion is the union of
   the cascades of its own addresses, never the addresses of anything above
   them, which is what insightConversationContext built inline until today.
   Any other kind has no registered hierarchy here and says so, rather than
   borrowing one. Pure: identities and edges, no figure, no story. */
function insightScope(sel,r,addrs){
 if(!sel||!r||r.unread)return {ok:false,why:'unread'};
 if(sel.kind==='fet'&&Array.isArray(addrs)){
  var leaves=addrs.filter(function(n){return n&&n.cf===sel.nm&&Number.isInteger(n.i);});
  var root={key:insSelKey(sel),kind:'fet',nm:sel.nm}, ancestors=new Map(), descendants=new Map(), edges=new Map(), invalid=0, locked=[];
  leaves.forEach(function(n){
   var x=insCascade({kind:'addr',i:n.i},r,addrs);
   if(!x.ok)return;
   descendants.set(x.root.key,x.root);
   x.ancestors.forEach(function(a){ancestors.set(a.key,a);});
   x.edges.forEach(function(a){edges.set(JSON.stringify([a.parent,a.child]),a);});
   invalid=Math.max(invalid,x.coverage.invalid); locked=x.coverage.locked;
  });
  return {ok:true,root:root,ancestors:Array.from(ancestors.values()),descendants:Array.from(descendants.values()),edges:Array.from(edges.values()),
   coverage:{locked:locked,invalid:invalid,complete:invalid===0&&!locked.length}};
 }
 var x=insCascade(sel,r,addrs);
 return x.ok||x.why!=='unsupported'?x:{ok:false,why:'unsupported',coverage:{complete:false,why:'no registered hierarchy for this kind'}};
}

/* The conversation reads only the selected record and its registered paths.
   Address leaves use the loaded canonical address table, never a guessed
   node. A child emotion joins only paths from its own addresses. Other
   selections keep the existing four Insight registers, without inventing
   a hierarchy. The host supplies its current plan-filtered reading. */

/* Read the already-derived trace hierarchy, never a second model. Only a
   same-record graph supplied by the authorized host is eligible. Copy
   identities and registered supports edges, not attributes or raw records.
   A selected root walks up and down independently; never sideways through
   an ancestor's other children. Fetter unions start at its own addresses. */
function insightTraceScope(sel,r,g,o,base){
 if(!g||!Array.isArray(g.nodes)||!Array.isArray(g.edges)||!r.rec||o.graphRecord!==r.rec)return null;
 var types=['pattern','saboteur','complex','hyper_complex','super_complex','mask','archetype','domain','character'];
 var kinds=['addr','sab','cx','hy','sup','mask','arch','dom','character'];
 var locked=Array.isArray(r.locked)?r.locked:[], upper=o.upper===true&&locked.indexOf('mask')<0;
 var addresses=new Set((o.addresses||[]).filter(function(n){return n&&Number.isInteger(n.i);}).map(function(n){return n.i;}));
 var ids=new Map(), nodes=new Map(), up=new Map(), down=new Map(), edges=new Map();
 g.nodes.forEach(function(n){
  if(!n||typeof n.id!=='string')return;
  var i=types.indexOf(n.type), k=kinds[i], x;
  if(i<0||locked.indexOf(k)>=0||i>=5&&!upper)return;
  if(i===0){
   if(n.src!=='known'||!/^(0|[1-9][0-9]*)$/.test(n.id)||!addresses.has(+n.id))return;
   x={key:'addr:'+n.id,kind:'addr',i:+n.id};
  }else{
   if(n.src!=='inferred'||!n.id)return;
   if(i<5&&!insFind(r,k,n.id)&&!(k==='sup'&&r.psychopathy&&r.psychopathy.named===n.id))return;
   if(k==='mask'&&!(r.maskRing||[]).some(function(m){return m.nm===n.id;}))return;
   if(k==='character'&&n.id!==r.rec)return;
   x={key:k+':'+(k==='character'?'whole':n.id),kind:k,nm:k==='character'?'Character':n.id};
  }
  ids.set(n.type+':'+n.id,x);nodes.set(x.key,x);
 });
 g.edges.forEach(function(e){
  if(!e||e.edge!=='supports'||e.src!=='inferred'||e.derived!==true)return;
  var child=ids.get(e.from),parent=ids.get(e.to);
  if(!child||!parent||kinds.indexOf(parent.kind)!==kinds.indexOf(child.kind)+1)return;
  var key=parent.key+'\u0000'+child.key;
  if(edges.has(key))return;
  var link={parent:parent.key,child:child.key};
  edges.set(key,link);
  if(!up.has(child.key))up.set(child.key,[]);
  if(!down.has(parent.key))down.set(parent.key,[]);
  up.get(child.key).push(link);down.get(parent.key).push(link);
 });
 var root=base&&base.root?base.root.key:insSelKey(sel);
 var roots=sel.kind==='fet'&&base?base.descendants.map(function(n){return n.key;}):[root];
 function walk(index,reverse){
  var seen=new Set(roots), queue=roots.slice(), links=new Map(), found=new Map();
  for(var j=0;j<queue.length;j++)(index.get(queue[j])||[]).forEach(function(e){
   var next=reverse?e.parent:e.child;
   links.set(e.parent+'\u0000'+e.child,e);
   if(!seen.has(next)){seen.add(next);queue.push(next);found.set(next,nodes.get(next));}
  });
  return {found:found,links:links};
 }
 var above=walk(up,true),below=walk(down,false);
 var c=base?{ok:true,root:base.root,ancestors:base.ancestors.slice(),descendants:base.descendants.slice(),edges:base.edges.slice()}:null;
 if(!c&&nodes.has(root))c={ok:true,root:nodes.get(root),ancestors:[],descendants:[],edges:[]};
 if(!c)return null;
 function union(list,map){var have=new Set(list.map(function(x){return x.key;}));map.forEach(function(n,k){if(!have.has(k)){have.add(k);list.push(n);}});}
 union(c.ancestors,above.found);union(c.descendants,below.found);
 var have=new Set(c.edges.map(function(e){return e.parent+'\u0000'+e.child;}));
 [above.links,below.links].forEach(function(m){m.forEach(function(e,k){if(!have.has(k)){have.add(k);c.edges.push(e);}});});
 /* Count only this selection's own address supports, not the addresses of
    its ancestors. Keep story IDs local; no dates, quotations or text in
    context. Inferred and confirmed are independent sets, possibly overlapping. */
 var own=new Set([c.root].concat(c.descendants).filter(function(n){return n.kind==='addr';}).map(function(n){return 'pattern:'+n.i;}));
 var storyKeys=new Set(g.nodes.filter(function(n){return n&&n.type==='story'&&n.src==='known'&&typeof n.id==='string';}).map(function(n){return 'story:'+n.id;}));
 var inferred=new Set(), confirmed=new Set();
 g.edges.forEach(function(e){
  if(!e||e.derived!==true||e.edge!=='supports'||!own.has(e.to)||!storyKeys.has(e.from))return;
  if(e.src==='inferred')inferred.add(e.from);
  if(e.src==='user_confirmed')confirmed.add(e.from);
 });
 return {cascade:c,provenance:own.size?{inferred:inferred.size,confirmed:confirmed.size,total:new Set(Array.from(inferred).concat(Array.from(confirmed))).size}:null};
}
function insightQuestionKey(t){return String(t).toLowerCase().replace(/[^a-z0-9' ]+/g,' ').replace(/ +/g,' ').trim();}
function insightNodeSource(n){
 if(n.kind==='addr')return 'NODES.'+n.i+'.k';
 return INS_LIST[n.kind]?'r.'+INS_LIST[n.kind]+':'+n.nm:'trace:'+n.key;
}
function insightRelatedAnswer(ctx,q){
 var c=ctx.cascade;
 if(!c)return null;
 var m=/^(?:how does (.+) relate to (?:it|this)|what is the link (?:to|with) (.+)|is (.+) (?:part of|above|below|related to) (?:it|this))$/.exec(q);
 if(!m)return null;
 var name=m[1]||m[2]||m[3], matches=[];
 ['ancestors','descendants'].forEach(function(dir){c[dir].forEach(function(n){
  if(typeof n.nm==='string'&&insightQuestionKey(n.nm)===name)matches.push({n:n,dir:dir});
 });});
 if(matches.length!==1)return null;
 var x=matches[0], label=x.n.nm.replace(/ [+\/] /g,' with ');
 if(illFind(label).length)label=illPlain(label);
 return {kind:'relation',keys:[x.n.key],segments:[
  {text:label+' sits '+(x.dir==='ancestors'?'above':'below')+' this selection in the reading.',kind:'mine',src:[insightNodeSource(x.n)]},
  {text:'That is a registered link, not a cause.',kind:'model',src:['model:trace']}
 ]};
}

function insightConversationContext(sel,r,g,o){
 if(!sel||!r||r.unread||!o||o.safe!==false)return null;
 var read=insightRead(sel,r,g,o);
 if(!read||!read.ok||read.safe)return null;
 /* the shared scope (insightScope), the one the reading itself was built
    from, so the two can never name a different hierarchy */
 var cascade=insightScope(sel,r,o.addresses);
 var pages=read.pages.map(function(p){
  var segments=[];
  (p.paras||[]).forEach(function(pa){(pa.segs||[]).forEach(function(s){
   if(s&&s.speak===true&&typeof s.text==='string'&&s.text&&s.kind!=='quote'&&s.kind!=='offer'
       &&Array.isArray(s.src)&&s.src.length&&!/%/.test(s.text))
    segments.push({text:s.text,kind:s.kind,src:s.src.slice()});
  });});
  return {reg:p.reg,segments:segments};
 });
 var scoped=insightTraceScope(sel,r,g,o,cascade.ok?cascade:null);
 return {key:read.id.key,title:read.id.title,pages:pages,cascade:scoped?scoped.cascade:(cascade.ok?cascade:null),provenance:scoped?scoped.provenance:null};
}
/* A bounded question vocabulary, not a second conversation engine or a
   generative claim. No arbitrary utterance or private record leaves this
   function. Exact known registers and registered chain relations only. */
function insightConversationAnswer(ctx,text){
 if(!ctx||typeof text!=='string')return null;
 var q=insightQuestionKey(text);
 if(!q||q.length>240)return null;
 var c=ctx.cascade, reg='';
 if(/^(?:what (?:evidence|supports this|supports it)|what is the evidence|where (?:does (?:it|this) come from|did this come from)|how do you know)$/.test(q)&&ctx.provenance){
  var p=ctx.provenance;
  return {kind:'provenance',segments:[{text:p.total?'The reading links '+p.total+' journal '+(p.total===1?'entry':'entries')+' to the addresses in this selection.':'No journal entry is linked to these addresses in this reading.',kind:'mine',src:['trace:story-support-count']},
   {text:'The reading inferred links from '+p.inferred+' '+(p.inferred===1?'entry':'entries')+'. You confirmed links from '+p.confirmed+' '+(p.confirmed===1?'entry':'entries')+'. Those groups can overlap.',kind:'mine',src:['trace:story-support-provenance']},
   {text:'A link is not proof of a cause.',kind:'model',src:['model:trace']}]};
 }
 var related=insightRelatedAnswer(ctx,q);if(related)return related;
 var direct={
  'what is it':'what','what is this':'what','what does it mean':'what','what does this mean':'what','explain this':'what',
  'how does it work':'how','how does this work':'how','how does it work through me':'how','how does this work through me':'how',
  'what does it do':'how','what does this do':'how','what can i do about it':'behaviour','what can i do about this':'behaviour',
  'how is it built':'mechanic','how is this built':'mechanic','what is the mechanism':'mechanic',
  /* the fifth register had no question that reached it, 6 December (R03,
     A22): the same bounded vocabulary, one more exact set of words */
  'what is the opposite':'inversion','what is the other side':'inversion','what is on the other side':'inversion',
  'what could i move toward':'inversion','what is the inversion':'inversion',
  'how does it look':'behaviour','how might i recognise it':'behaviour','how might i recognize it':'behaviour'
 };
 reg=Object.prototype.hasOwnProperty.call(direct,q)?direct[q]:'';
 if(reg){
  var page=ctx.pages.filter(function(p){return p.reg===reg;})[0];
  return page&&page.segments.length?{segments:page.segments.slice(),kind:'register'}:null;
 }
 var direction=/^(?:what (?:does (?:it|this) feed(?: into)?|sits above (?:it|this))|(?:what|which) (?:are )?(?:the |its )?(?:parents|ancestors)|(?:show|tell) me (?:the |its )?(?:parents|ancestors))$/.test(q)?'ancestors':
  /^(?:what (?:is (?:it|this) (?:made|built) (?:of|from)|sits (?:under|below) (?:it|this))|(?:what|which) (?:are )?(?:the |its )?(?:children|descendants)|(?:show|tell) me (?:the |its )?(?:children|descendants))$/.test(q)?'descendants':'';
 if(!c||!direction)return null;
 var nodes=c[direction], names=nodes.filter(function(n){return typeof n.nm==='string';}), addresses=nodes.filter(function(n){return n.kind==='addr';});
 var labels=names.map(function(n){var nm=n.nm.replace(/ [+\/] /g,' with '); return illFind(nm).length?illPlain(nm).replace(/^./,function(c){return c.toLowerCase();}):nm;});
 var segments=[];
 if(labels.length)segments.push({text:(direction==='ancestors'?'The reading links it upward to ':'The reading links it downward to ')+labels.join(', ')+'.',kind:'mine',src:names.map(function(n){return insightNodeSource(n);})});
 if(addresses.length)segments.push({text:'The reading includes '+addresses.length+' '+(addresses.length===1?'address.':'addresses.'),kind:'model',src:addresses.map(function(n){return 'NODES.'+n.i+'.k';})});
 if(!segments.length)segments.push({text:'No '+(direction==='ancestors'?'higher pattern':'lower part')+' is visible in this reading.',kind:'gap',src:['gap:visible-chain']});
 else segments.push({text:'These are links in the reading, not causes.',kind:'model',src:['model:trace']});
 return {kind:'relation',segments:segments,keys:nodes.map(function(n){return n.key;})};
}
