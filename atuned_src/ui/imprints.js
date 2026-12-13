
/* ============================================================
   STORY. Type or speak. Every keystroke runs the sniffer. Imprints
   gather as they are found and nothing touches the field until you
   commit.
   ============================================================ */
var ST_TEXT='', ST_PARSED=null, ST_REC=null, ST_LISTEN=false, ST_LIVE='', ST_WANT_LISTEN=false, ST_HELLO_ON=false;
/* THE WORDS BELONG TO A RECORD, 3 November. ST_TEXT and ST_PARSED are one
   page's variables and CURP moves under them: the picker, an import, a new
   record. Before this nothing said whose words they were, so a profile
   change on the Journal left one person's story, its Energy rail and its
   pending imprints on screen under the next person's name. ST_OWN is the
   record the words were written on. null is unclaimed, a page that has not
   written yet, and is taken by the record open when it first writes.
   stOwn in ui/storyui.js moves it, and every reader asks stMine first. */
var ST_OWN=null;
function stMine(){ return !ST_OWN||typeof CURP==='undefined'||ST_OWN===CURP; }
/* TRIED STORY AS THE DEFAULT AND REVERTED, same round, 3 December. His
   words: "my options in my imprint being recorded, like the sentences,
   it's not displaying." The sentences DO draw, correctly, under the
   Story door (ents.slice().reverse()... below); Point was only ever a
   different cut of the same held set, never missing them. Making Story
   the opening door broke a real, tested guarantee this page otherwise
   keeps everywhere else: the panel marks exactly what the engine found
   (tests/functional.js, Gordon's child patterns, 9 found and 3 shown).
   Story is not a full cut of `live` the way Point, Charge, Saboteur,
   Expression and Child emotions are; it is a recency window, the last 6
   entries only, by construction (ents.slice().reverse().slice(0,6)). An
   address held from entry 7 or earlier is real and counted everywhere
   else on this page and silently absent only here. That is the wrong
   trade for a default. Point stays the door this page opens on; Story
   is a real, named, one-press-away button beside it (IMP_GROUPS below),
   same as it always was. */
var IMP_GROUP='band', IMP_PICK={};
var IMP_GROUPS=[['band','Point'],['charge','Charge'],['sab','Saboteur'],
                ['story','Story'],['expr','Expression'],['child','Child emotions']];
function impLive(){
 return W.filter(function(n){return n.sq>=4||n.pole>=4;}).sort(function(a,b){return b.sq-a.sq;});}
/* pending imprints the sniffer has found but that are not committed yet.
   they draw as ghosts, so you can see where the text is about to land. */
function impGhosts(){
 if(!ST_PARSED||!stMine())return [];
 var out={},seen={},order=[];
 ST_PARSED.imprints.forEach(function(im){
  if(seen[im.node])return; seen[im.node]=1;
  var n=BY[im.node]; if(!n)return;
  if(n.sq>=4)return;                 /* already live, not a ghost */
  /* A STATED FETTER AT A SEAT WITH NO ADDRESS FOR IT lands on the seat's
     first address as a carrier, and the address name is not what the words
     said. "I am exhausted" printed Pride. It is labelled like an inferred
     ghost, by what was read, and the title says the fetter was named. */
  var off=!!im.stated&&n.cf!==im.fetter;
  /* ONE PILL PER SEAT AND FETTER WHEN NOTHING NAMED THE ADDRESS, round GR.
     An inferred ghost prints the fetter and not the address, so the fallback's
     four addresses printed four identical pills, "Anger +1.7" four times, and
     read as four findings. They are one reading: the seat, the fetter, and the
     amount that lands on it, which is their sum. A named ghost keeps one pill
     per address, because each of those carries its own name. */
  /* AND A NAMED GHOST FOLDS THE SAME WAY, P0-3 of the inference audit, 23
     October. It kept one pill per address under the address's own name, so a
     sentence that named grief printed Martyrdom. The words named the feeling
     and the engine picked the addresses, so a named ghost is one pill for
     its seat and feeling too, and says the feeling. */
  var key='f|'+n.b+'|'+im.fetter;
  if(out[key]){out[key].amt=Math.round((out[key].amt+im.amt)*10)/10; out[key].n++; return;}
  /* inferred carries through, because the chip is the first place a person
     reads what the instrument thinks their sentence was about. */
  out[key]={node:n,amt:im.amt,inferred:!!im.inferred||off,fet:im.fetter||null,
   stated:off,named:!im.inferred&&!off,n:1};
  order.push(key);});
 return order.map(function(k){return out[k];});}
function painOf(n,bandLoad){
 return Math.min(10,Math.round((bandLoad[n.b]||0)*0.9+n.sq*0.3));}
/* THE SENTENCES A PERSON SAID, PER COMMITTED ENTRY, 13 December. His words,
   live on the Journal: capture the actual sentence, not the pills, so he can
   see how and why the scan picks up certain negative registers, with the child
   emotion or the adjective marked in the sentence. storySay (engine/sniff.js)
   is the one reader: it quotes the clause each counted register sits in and
   points at the word, off the same marksOf every pill and Insight quote reads,
   so the sentence and the pill can never name different words. A committed
   entry never changes, so its sentences are worked out once and kept, rather
   than reparsed on every keystroke while the Story door is open. Keyed by the
   entry text, since that is what the parse reads and what the quote shows. */
var IMP_SAY={};
function impEntrySay(e){
 if(!e||typeof e.text!=='string'||!e.text)return [];
 var k=e.text; if(IMP_SAY[k])return IMP_SAY[k];
 var out=[];
 try{ var ps=storyPlace(parseStory(e.text,e.verdicts),e.placed);
  if(ps)out=storySay(e.text,ps)||[]; }catch(err){out=[];}
 IMP_SAY[k]=out; return out;}
/* one sentence, the person's own letters, with every counted register wrapped
   in its seat's colour and its feeling named on hover. The words are the
   person's, not composed by Source AI, so nothing here wears the Source AI
   mark: it is a plain quote, data-say="reading" on the line that carries it. */
function impSayHtml(r){
 var t=r.text, out='', pos=0;
 r.marks.forEach(function(m){
  var s=m.s-r.s, e=m.e-r.s;
  if(s<pos||e>t.length)return;
  out+=esc(t.slice(pos,s));
  var feel=m.fet||m.charge||'';
  if(feel)feel=feel.charAt(0).toUpperCase()+feel.slice(1);
  var seat=m.seat?String(m.seat).toLowerCase():'';
  var tip=(feel?feel+', read':'Read')+(seat?' at the '+seat:'')+'.';
  out+='<mark class="ip-reg" style="--c:'+(m.band?seatCol(m.band):'var(--gold)')+'" '
   +'title="'+esc(tip)+'">'+esc(t.slice(s,e))+'</mark>';
  pos=e;});
 out+=esc(t.slice(pos));
 return out;}
/* one engine pass, then one index. the original called compute() once per pill. */
function impIndex(){
 /* the reading a person on this plan may see (ui/lock.js): feeds below counts
    saboteurs, and a count of them is a reading of them */
 var r=computeSeen(), feeds={}, bandLoad={};
 BANDS.forEach(function(b){var seg=W.filter(function(n){return n.b===b;});
  bandLoad[b]=seg.reduce(function(a,n){return a+n.sq;},0)/Math.max(1,seg.length);});
 r.sabs.forEach(function(s){leaves(s).forEach(function(n){feeds[n.i]=(feeds[n.i]||0)+1;});});
 /* the child patterns come off the same reading as everything else in here,
    so the Child figure is a subset of the Held figure by construction and
    the two cannot disagree. childFound reads r.loaded, which is the line the
    Held figure is filtered at. */
 return {r:r,feeds:feeds,bandLoad:bandLoad,kid:childFound(r)};}
function impPill(n,maxW,IX,ghost,inferred){
 /* three states. held carries SQ. installed carries the coherent opposite and
    is not load, so it reads as a pole and not as a zero. pending is what the
    sniffer has found and nothing has committed. */
 var installed=(!ghost && n.sq<4 && n.pole>=4);
 var c=installed?seatCol('Heart'):seatCol(n.b);
 /* An installed node scales by its pole, which can exceed the held
    maximum when nothing is held, so the ratio is clamped. Unclamped it
    produced a 34px pill for a profile with poles of 7 and no held SQ. */
 /* ONE PILL SIZE, 5 December, the release flagship's imprint signals (the 3
    December handoff's D15 and D16, Release board item imprint-signals). The
    pill used to grow with its weight relative to the heaviest on the page,
    13 to 17px type and 6 to 11px padding, so size said "heavier than the
    others here" and nothing said how much this address holds. A pill now
    keeps one size and its identity, and its weight is read in two places
    that do say how much: the nerve mark at its left (nerve5Of, five rungs,
    his 3 December ruling) and the density of the pill itself, --d, the held
    weight over 10 and not over the page's heaviest, so the same address
    reads the same whatever else is in the bank. Less weight is a thinner
    wash and a fainter edge, the more open form D16 asks for; head.html's
    .ip says how the two child-pattern bands stay apart under it. A ghost
    has not landed, so it carries no mark and no density of its own: the
    handoff's own rule, never show a projected change as committed. */
 var dens=ghost?0:Math.max(0,Math.min(1,(+n.sq||0)/10));
 var nv=ghost?null:nerve5Of(n.sq);
 var opp=(CHILD.filter(function(x){return x.nm===n.cf;})[0]||{}).opp||'';
 var on=!!IMP_PICK[n.i], hot=n.sq>=9;
 var val=ghost?('+'+fmtPct('atom',ghost)):(installed?('\u2713 '+fmtPct('pole',n.pole)):fmtPct('weight',n.sq));
 /* V21. This read "Shame, toward Worth · Root · SQ 5.4 · pain 3 · feeds 2":
    a variable name and two bare counts. Each figure now says what it counts.
    feeds is the saboteurs the address is part of, from impIndex. */
 var fed=IX.feeds[n.i]||0;
 var title=n.k+(opp?', toward '+opp:'')+', '+n.b.toLowerCase()+' point. '
  +(ghost?'Waiting to land: '+fmtPct('atom',ghost)+'.'
    :(installed?opp+' installed at '+fmtPct('pole',n.pole)+'.'
      :'Charge left '+fmtPct('weight',n.sq)+', pain '+painOf(n,IX.bandLoad)
       /* the saboteur count is a reading of saboteurs, which a plan below
          tier one cannot see: "part of 0 saboteurs" would be a false statement
          about somebody who is part of several */
       +(lockSees('sab')&&fed?', part of '+fed+' saboteur'+(fed===1?'':'s'):'')+'.'));
 /* WHAT THE SENTENCE NAMED, OR WHAT THE SEAT IS. Never the address name on an
    inferred hit. The scan reads a seat and an intensity out of a sentence, and
    when the words name no child emotion the address is chosen by a fallback:
    the seat's modal emotion, sorted by susceptibility, first four. Printing the
    address name there told a person who had been cut out of a deal that they
    were carrying Deceit and Lying, and a person whose father had died that
    they were carrying Martyrdom. The charge is real and the seat is real. The
    name was arithmetic wearing a character judgement.

    So an inferred chip says the fetter and the seat, which is what was
    actually read, and the title says plainly that the address is not named. */
 /* THE CHILD PATTERN CARRIES THE SEAT'S OWN COLOUR, HARDER. Ruled: a more
    intense colour of the chakra colour rather than a new colour, so the
    palette and the body map keep saying the same thing. Intensity is the only
    channel that moves, and it is the seat colour's share of the fill, which
    is why one rule answers all seven lightings: every seat colour is darker
    than the two paper grounds and lighter than the five others, so raising
    its share darkens on paper and lifts on the dark ones without a second
    rule anywhere.

    A ghost is not one. childFound reads what is committed, and a pending
    imprint has not landed, so calling it a child pattern would promise
    something the field does not hold yet. */
 var kid=(!ghost&&IX.kid&&IX.kid.at[n.i])||null;
 /* an inferred ghost arrives as its record from impGhosts, which carries the
    fetter the reading gave, how many addresses were folded into the one pill,
    and whether the words named a fetter this seat has no address for. */
 var gx=(ghost&&inferred&&typeof inferred==='object')?inferred:null;
 var fl=(gx&&gx.fet)||n.cf||n.b, seat=String(n.b).toLowerCase();
 var lbl=(ghost&&inferred)?fl:n.k;
 var ttl=(ghost&&inferred)
   ? ((gx&&gx.named)
     ? fl+' at the '+seat+'. Your words named '+String(fl).toLowerCase()+'.'
     : (gx&&gx.stated)
     ? fl+' at the '+seat+'. Your words named '+String(fl).toLowerCase()
       +' and this point has no address for it, so the charge lands on the point.'
     : fl+' at the '+seat
       +'. Your words named the point, not the address, so this is where the '
       +'charge lands and not what it is called.')
     +((gx&&gx.n>1)?' The amount is the sum across '+gx.n+' addresses.':'')
   : title;
 if(kid)ttl=kid.ax+' sits here. '+ttl;
 /* the mark's meaning rides the pill's own title, the unpack rule: one
    sentence on hover and tap, never a line printed beside it */
 if(nv)ttl+=' Nerve state, '+nv.def;
 /* LIT BECAUSE IT IS CONNECTED, 5 December, the handoff's D17 (Release board
    item connected-field-repaint). rl is the names of the picked addresses
    this one shares a computed saboteur with (impRelated, below), never a
    guess: no pattern, no light. A picked pill is .on and stays the gold
    ring; a connected one is .conn, a dashed ring in the same gold, so
    selected and related never read as the same thing. */
 var rl=(!on&&!ghost&&IX.rel&&IX.rel[n.i])||null;
 if(rl)ttl+=' Shares a pattern with '+rl.join(' and ')+', which you picked.';
 return '<button class="ip'+(on?' on':'')+(rl?' conn':'')+(hot?' hot':'')+(ghost?' ghost':'')
  +(ghost&&inferred&&!(gx&&gx.named)?' infer':'')
  +(kid?' kid':'')
  +(installed?' inst':'')+'" data-imp="'+n.i+'" '
  +(nv?'data-nv="'+nv.k+'" ':'')
  /* the feeling an inferred ghost prints, so a pick reads that and not the
     address (impFocus, below) */
  +((ghost&&inferred)?'data-fet="'+esc(fl)+'" ':'')
  +'style="--c:'+c+';--d:'+dens.toFixed(2)+'" '
  +'title="'+esc(ttl)+'">'+(nv?nerve5Html(n.sq):'')+esc(lbl)+'<b>'+val+'</b></button>';}
/* WHAT A PICK IS CONNECTED TO, read off the reading this render already took
   (impIndex's r), so the lights are the engine's relations and nothing new:
   two addresses are connected when one computed saboteur holds both, the
   same leaves() the Saboteur grouping prints. Only an address pick counts.
   An inferred ghost is a feeling the words named and not an address (impPill
   says why), so it lights nothing. And only on a plan that may see
   saboteurs: a connection IS a saboteur reading, and lighting it below that
   tier would tell a person what the lock withholds. Returns, per connected
   address, the names of the picks it is connected to. */
function impRelated(IX){
 var out={};
 if(!lockSees('sab')||!IX||!IX.r||!IX.r.sabs)return out;
 var picks=Object.keys(IMP_PICK).filter(function(k){
  return IMP_PICK[k]&&BY[k]&&(!IMP_FSEL[k]||IMP_FSEL[k].kind==='addr');}).map(Number);
 if(!picks.length)return out;
 IX.r.sabs.forEach(function(s){
  var ids=leaves(s).map(function(n){return n.i;});
  picks.forEach(function(p){
   if(ids.indexOf(p)<0)return;
   ids.forEach(function(i){
    if(i===p||IMP_PICK[i])return;
    var a=out[i]||(out[i]=[]);
    if(a.indexOf(BY[p].k)<0)a.push(BY[p].k);});});});
 return out;}
function impRender(){
 var host=document.getElementById('imp'); if(!host)return;
 /* ONLY ON THE IMPRINTS PAGE, 27 November. #imp is a static host there and
    the Journal's stPaintAll calls this on every keystroke, so without this
    it drew the whole record behind a page nobody could see. Emptied rather
    than left, the rule Summary keeps. */
 if(typeof TAB!=='undefined'&&S.tab!==TAB.IMPRINTS){ if(host.innerHTML)host.innerHTML=''; return; }
 var live=impLive(), ghosts=impGhosts(), IX=impIndex();
 /* the connections are read off this render's own reading, so the lights and
    the pills come from one committed state and a release that moves a
    saboteur moves its lights in the same paint (impRelated) */
 IX.rel=impRelated(IX);
 /* and the seat a pick sits in is lit with it, the "chakra" of D17: the
    Point heading of every seat that holds a pick */
 var litSeat={}; Object.keys(IMP_PICK).forEach(function(k){if(IMP_PICK[k]&&BY[k])litSeat[BY[k].b]=1;});
 var maxW=live.length?live[0].sq:1;
 var total=live.reduce(function(a,n){return a+n.sq;},0);
 /* THE SWITCH'S OWN TOTAL, 1 December, his words: "somewhere in this menu
    I should see the total number of patterns in my bank, and I should see
    the total number of patterns in my vault." Vault already carried #stvn
    beside its name; Bank carried nothing beside its own. Read the same way
    as the Held figure below, off this same live list, so the two can never
    disagree. Set here and not in a separate reader so one render is the one
    writer, same discipline as stVaultCount is its own. */
 var bn=document.getElementById('stbn');
 if(bn){var heldAll=live.filter(function(n){return n.sq>=4;}).length; bn.textContent=heldAll?String(heldAll):'–';}
 /* THE PANEL WAS COUNTING THE CURE AS THE DISEASE.

    `impLive` returns everything at or above the line on EITHER side: sq is
    charge held, pole is the coherent opposite installed, and a release
    produces the second. So the heading counted both and called the sum
    imprints. Measured on the shipping build: Sofia holds nothing and the
    panel read "Imprints, 49". Angela 33. On James, address 31 carries a pole
    of 4.16, so Need For Approval appeared on a page where nothing had been
    entered, which is exactly what the owner reported and what I wrongly put
    down to a persona still being selected. The seat rows already said it out
    loud and contradicted themselves in the same line: nothing held, 14
    installed.

    The two are counted apart now. Held is the imprint. Installed is what the
    work put there, and the product already has a word for it on the Summary
    rail. A number that counts a person's progress as their load is worse than
    no number. */
 var held=live.filter(function(n){return n.sq>=4;});
 var filled=live.length-held.length;
 /* AND THE LABEL IS ONE WORD, which the new voice gate caught in this very
    string within minutes of landing. "Held, 8, filled in 13" is three counts
    wearing a label's clothes, and a comma means a second part where a name
    has one. So the label is Held, the figure rides beside it, and the other
    two counts are their own figures rather than a clause. */
 /* AND THE PANEL SAID NOTHING ABOUT WHICH OF THEM ARE CHILDREN, which is the
    one distinction the owner has called special. It is its own figure, its
    label is the name this concept already carries everywhere else it shows
    (fieldbar.js's own fetters key, stdash.js, knowledge.js), not a shortened
    one coined for this row alone, and it is absent rather than zero when
    nothing is found: off a blank profile nothing lights because nothing has
    been found, and a figure reading nought is a claim about a person who
    has not written anything yet. */
 var kids=(IX.kid&&IX.kid.found)||[];
 /* EACH LABEL AND ITS FIGURE ARE ONE CHIP, and the chips one group, 4
    December: as loose siblings in a space-between row the figures drifted
    away from their words (head.html, .ip-nc, has the measurement). */
 function chip(l,n){return '<span class="ip-nc"><span class="pm-eye">'+l+'</span><span class="ip-n">'+n+'</span></span>';}
 var h='<div class="ip-hd"><span class="ip-ns">'+chip('Held',held.length||'\u2013')
  +(filled?chip('Filled in',filled):'')
  +(kids.length?chip('Child emotions',kids.length):'')
  +(ghosts.length?chip('Pending',ghosts.length):'')
  +'</span><div class="ip-ctl">';
 IMP_GROUPS.forEach(function(gp){
  h+='<button class="ip-g'+(IMP_GROUP===gp[0]?' on':'')+'" data-ig="'+gp[0]+'">'+gp[1]+'</button>';});
 /* THE FULL WIDTH TOGGLE WENT WITH THE MOVE. It hid the journal and spread
    the imprints across the stage, and the imprints are in the right rail
    since GO, so it would have hidden the journal and widened Source AI. */
 h+='</div></div>';
 if(!live.length&&!ghosts.length){
  /* "Nothing held. Write in the box and it gathers here." is the product
     talking to itself. A person says: I have not written anything yet. */
  /* AND IT SAID SO TO A PERSON WHO HAD JUST WRITTEN. This branch asked what is
     live, which is an address at 4 or over on either side, and never asked
     whether anything had been written. applyStory lands 0.35 of what it reads,
     so a first sixty word story on a blank record usually leaves every address
     under 4, and the panel answered the commit with "You have not written
     anything yet". A false empty state, in the minute after the first commit.

     The record is the witness: every commit pushes onto CURP.story.entries.
     The line says what is true whatever happened since. Undo takes the charge
     back and leaves the entry, so "your story sits below the line" would be
     false after an undo, and "nothing reaches the line" is true either way. */
  var wrote=((CURP&&CURP.story&&CURP.story.entries)||[]).length;
  h+=wrote
   ? '<div class="ip-none">You have committed '+wrote+(wrote===1?' story':' stories')
     +' and nothing reaches the line yet. An address shows here once it does.</div>'
   : '<div class="ip-none">You have not written anything yet. '
     +'Whatever you write gets pulled apart and collected here.</div>';
  host.innerHTML=h;
  /* THE FOOT BAR IS #impbar NOW, 2 December, not part of what scrolls here;
     see head.html's own note on #impbar for why. It still stands on an
     empty bank, so the pane's foot stays level with Run across the page
     whatever the bank holds. */
  var ib=document.getElementById('impbar');
  if(ib)ib.innerHTML='<div class="ip-bar"><span class="ip-sel"></span><button class="btn" id="impinfo" disabled>Detail</button></div>';
  impWire(); return;}
 function cloud(list,gl,gi){var s='<div class="ip-cloud">';
  list.forEach(function(n){s+=impPill(n,maxW,IX,gl?gl[n.i]:0,gi&&gi[n.i]);});return s+'</div>';}
 if(IMP_GROUP==='band'){
  BANDS.forEach(function(b){
   var seg=live.filter(function(n){return n.b===b;});
   var gs=ghosts.filter(function(x){return x.node.b===b;});
   if(!seg.length&&!gs.length)return;
   var heldN=seg.filter(function(n){return n.sq>=4;});
   var instN=seg.filter(function(n){return n.sq<4&&n.pole>=4;});
   /* TWO BUCKETS IN ONE ROW, which is the design: the seat name on the left
      is a label and the reading on the right is a value. The row carried the
      capital on every word straight into the value, so "nothing held, 15
      installed" was printed back as "Nothing Held, 15 Installed", a reading
      wearing a title. Every em in this renderer is a value, so every em opts
      out and the seat name keeps the rule. */
   /* THE SUMMED CHARGE IS GONE FROM THIS ROW. Round HS, his words: "you've
      got five field 25.48 or something like that installed what is that"
      It was "5 held, 26.4, 8 installed" on Derek's sacral: a count, then the
      charge of all five added together with no unit, then a second count, so
      the eye ran the sum into the count after it and read one number that
      does not exist. A sum of charge across addresses is not a quantity a
      person carries anywhere else in the product, and every pill below the
      row already prints its own charge. Reproduced on Derek, Sofia, James and
      Lance before it was cut. */
   h+='<div class="ip-bh'+(litSeat[b]?' lit':'')+'" style="--c:'+seatCol(b)+'">'+b+'<em class="plain">'
    +(heldN.length?heldN.length+' held':'nothing held')
    +(instN.length?', '+instN.length+' installed':'')
    +(gs.length?', '+gs.length+' pending':'')+'</em></div>';
   /* two maps, because ghost is passed as the amount and is a number. The
      inferred flag rides beside it rather than being smuggled onto a float. */
   var gl={},gi={};gs.forEach(function(x){gl[x.node.i]=x.amt;gi[x.node.i]=x;});
   h+=cloud(seg.concat(gs.map(function(x){return x.node;})),gl,gi);});
 } else if(IMP_GROUP==='charge'){
  CHILD.forEach(function(c){
   var seg=live.filter(function(n){return n.cf===c.nm;});
   if(!seg.length)return;
   h+='<div class="ip-bh" style="--c:'+seatCol(c.seat)+'">'+c.nm+' toward '+c.opp
    +'<em class="plain">held '+fmtPct('charge',S.charge[c.nm]||0)+', opposite '+fmtPct('installed',S.replace[c.nm]||0)
    +'</em></div>'+cloud(seg);});
 } else if(IMP_GROUP==='sab'){
  if(!lockSees('sab')) h+=lockPanelHtml('sab');
  else if(!IX.r.sabs.length) h+='<div class="ip-none">Nothing is compounding yet.</div>';
  IX.r.sabs.slice(0,10).forEach(function(s){
   var lv=leaves(s).filter(function(n){return n.sq>=4;});
   if(!lv.length)return;
   h+='<div class="ip-bh" style="--c:'+(s.over?'var(--alarm)':seatCol(lv[0].b))+'">'+esc(s.nm)
    +'<em class="plain">'+(s.score?fmtPct('match',s.score)+' match, ':'')+'weight '+fmtPct('chain',s.w)+'</em></div>'+cloud(lv);});
 } else if(IMP_GROUP==='story'){
  /* grouped by the entry that put the weight there */
  var ents=((CURP&&CURP.story&&CURP.story.entries)||[]);
  if(!ents.length) h+='<div class="ip-none">No committed entries yet. Commit one and its imprints group here.</div>';
  ents.slice().reverse().slice(0,6).forEach(function(e,i){
   var bandsIn=Object.keys(e.bands||{}).map(function(k){return K2BAND[k];}).filter(Boolean);
   var seg=live.filter(function(n){return bandsIn.indexOf(n.b)>=0;});
   /* THE SENTENCES HE SAID, WITH THE REGISTER MARKED IN THEM, 13 December,
      replacing the one truncated 130 character snippet this row used to
      show. impEntrySay quotes the clause each counted register sits in and
      impSayHtml wraps the word the scan read in its seat colour, so the row
      shows the mapping from his words to the pills below it and not a flat
      excerpt. An entry whose words crossed nothing to count keeps the plain
      excerpt, because there is no register in it to mark. */
   var says=impEntrySay(e);
   var saysHtml=says.length
    ? '<div class="ip-says">'+says.map(function(r){
       return '<p class="ip-say" data-say="reading">'+impSayHtml(r)+'</p>';}).join('')+'</div>'
    : '<div class="ad-q" data-say="reading">'+esc(e.text.slice(0,130))+(e.text.length>130?'…':'')+'</div>';
   h+='<div class="ip-bh" style="--c:var(--gold)">Entry '+(ents.length-i)
    +'<em class="plain">'+new Date(e.t).toLocaleDateString()+', '+e.imprints+' imprints</em></div>'
    +saysHtml
    +cloud(seg.slice(0,12));});
 } else if(IMP_GROUP==='child'){
  /* AND IT SAYS WHERE THE CHILD SITS, in the seat's own terms and not in a
     second vocabulary: the axis, the seat it is held at, the address inside
     that seat, and what the address is carrying. MOVED INTO ITS OWN TAB, 1
     December, his words: it used to sit above all five other groupings
     because it is true of all of them; he asked for it to stand on its own
     instead, the same door every other grouping already gets. The seats are
     counted off the rows rather than stated, which is the rule this
     repository has been bitten by nine times for breaking. */
  if(!kids.length) h+='<div class="ip-none">No child emotion has crossed its own line yet.</div>';
  else{
   var kseats={}; kids.forEach(function(k){kseats[k.seat]=1;});
   var ksn=Object.keys(kseats).length;
   h+='<div class="ip-bh ip-kh">Child emotions<em class="plain">across '
    +ksn+(ksn===1?' point':' points')+'</em></div>';
   kids.forEach(function(k){
    h+='<div class="ip-kr" style="--c:'+seatCol(k.seat)+'">'
     +'<span class="ip-kn">'+esc(k.ax)+'</span>'
     +'<span class="ip-ka">at the '+esc(String(k.seat).toLowerCase())+', '
     +esc(k.at.k)+'</span><b>'+fmtPct('weight',k.at.sq)+'</b></div>';});}
 } else {
  /* expression. what is unfilled leaks the named shadow. */
  exprRead().sort(function(a,b){return a.fill-b.fill;}).forEach(function(e){
   var seg=live.filter(function(n){return n.b===e.b;});
   h+='<div class="ip-bh" style="--c:'+seatCol(e.b)+'">'+e.nm
    +'<em class="plain">fill '+fmtPct('exprfill',e.fill)+', leaks '+e.sh+'</em></div>'
    +(seg.length?cloud(seg):'<div class="ip-none" style="padding:6px 0">nothing held at the '
      +e.b.toLowerCase()+'</div>');});}
 var picked=Object.keys(IMP_PICK).filter(function(k){return IMP_PICK[k];});
 /* HS sweep: "click a pill to select" told a person how to use the panel.
    The pills are buttons and the two controls beside this are disabled until
    one is pressed, so the empty half of this slot says nothing. */
 host.innerHTML=h;
 /* THE BAR IS #impbar NOW, 2 December, a real fix and not a padding guess
    (head.html has the full account): a footer that both scrolls with its
    list and stays pinned to that list's own floor overlaps whatever real
    content the list's own last pixel reaches, for any list only a little
    taller than its pane, no scroll amount fixes it, reproduced at 1280 by
    600 against tests/collide.js. #impbar is a plain sibling of #imp and
    #impvault, outside what scrolls, so the bar's screen position is fixed
    and never shares a pixel with a pill. RELEASE LEFT THIS BAR, 27
    November: on the Imprints page the release stands beside the bank with
    its own Run, which runs exactly what is picked here (stRelModel), so a
    second Release button one pane over was the same job twice. impWire
    still binds #imprun if it is ever drawn. */
 var ib=document.getElementById('impbar');
 if(ib)ib.innerHTML='<div class="ip-bar"><span class="ip-sel">'
  +(picked.length?picked.length+' selected':'')+'</span>'
  +'<button class="btn" id="impinfo"'+(picked.length===1?'':' disabled')+'>Detail</button></div>';
 impWire();
 /* the Saboteur grouping is the chain's first rung, so its button is the plan's */
 lockApply(host.querySelector('[data-ig="sab"]'),'sab');}
/* A PICK IS A SELECTION, 5 December. The owner, live, on this page: "when I
   select a pattern in my imprint, nothing shows up in my insight." The
   Insight reading follows one selection (ONE SELECTION DRIVES IT,
   ui/insightui.js), and a door joins it only by saying what it opened,
   insDoor then insTake. Every door on the Field, the Body and Summary says
   it on the way into rdShell. A pill here never did: on 30 November it
   became the release picker's own press (IMP_PICK, run by stRelModel), and
   on 4 December the empty Selection section stepped aside on this page
   with the card only behind Detail. Between the two, the press that a
   person reads as choosing something changed the release beside it and
   told the reading nothing, so Insight stayed empty however many pills
   were lit, and only Detail, the one press that goes through rdShell,
   ever filled it. Measured on Lance 15 and Sofia at 1600 before this:
   INS_SEL null and #insight empty after every pick and unpick.

   So a pick says itself the way the Summary panel's Source AI press does
   (ui/summarypanel.js), without opening a card, because the 4 December
   ruling keeps Selection away until Detail. The newest pick is read. A
   pick taken out hands the reading back to the newest one still lit, or
   puts it down, but never while a Detail card stands open, since that card
   and the reading are about the same address and the card is still up. A
   new pick while a card is open closes the card first, so the two never
   name different things. An inferred ghost is read as the feeling the words
   named, never as its address, for the reason impPill gives: that name was
   arithmetic and not what was said. */
var IMP_ORDER=[], IMP_FSEL={}, IMP_TOG=null;
/* SEVERAL PICKS ARE READ TOGETHER, 5 December, TASKS.md SI3. Each pill still
   reads itself as it is pressed, which is the "tells you about each". Once two
   or more lit addresses sit in one pattern the reading already built, the
   reading moves to that pattern (insTogether, engine/insight.js), which is
   the "how they work through you together", computed and not written. Only
   addresses join: an inferred ghost is read as a feeling, for the reason
   impPill gives, so it is not counted toward a pattern of addresses. IMP_TOG
   remembers that the reading on screen is this joined one, so taking a pill
   out reads the rest again instead of leaving a pattern up that no longer
   holds what is lit. */
function impTogether(){
 if(typeof insTogether!=='function'||typeof compute!=='function')return null;
 var ids=IMP_ORDER.filter(function(k){return IMP_PICK[k]&&IMP_FSEL[k]&&IMP_FSEL[k].kind==='addr';});
 return ids.length>=2?insTogether(compute(),ids):null;}
function impFocus(id,on,fet){
 if(typeof insDoor!=='function'||!BY[id])return;
 var dr=document.getElementById('rdrill'), open=!!dr&&dr.style.display!=='none';
 IMP_ORDER=IMP_ORDER.filter(function(k){return k!==id&&IMP_PICK[k];});
 var tog;
 if(on){
  var sel=fet?(CHILD.some(function(c){return c.nm===fet;})?{kind:'fet',nm:fet}:null):{kind:'addr',i:id};
  if(!sel)return;
  if(open&&typeof rdClose==='function')rdClose();
  IMP_ORDER.push(id); IMP_FSEL[id]=sel;
  tog=impTogether(); IMP_TOG=tog?insSelKey(tog):null;
  if(tog){insDoor(tog.kind,tog.nm); insTake();}
  else {insDoor(sel.kind,sel.nm,sel.i); insTake();}}
 else{
  var was=IMP_FSEL[id]; delete IMP_FSEL[id];
  var mine=!!INS_SEL&&typeof insSelKey==='function'&&(insSelKey(INS_SEL)===IMP_TOG||(was&&insSelKey(INS_SEL)===insSelKey(was)));
  if(open||!was||!mine)return;
  tog=impTogether(); IMP_TOG=tog?insSelKey(tog):null;
  var back=tog?{kind:tog.kind,nm:tog.nm}:null;
  for(var j=IMP_ORDER.length-1;j>=0&&!back;j--)back=IMP_FSEL[IMP_ORDER[j]]||null;
  if(back){insDoor(back.kind,back.nm,back.i); insTake();} else insClear();}
 if(typeof insRefresh==='function')insRefresh();}
function impWire(){
 document.querySelectorAll('[data-ig]').forEach(function(el){el.onclick=function(){
  IMP_GROUP=el.dataset.ig; impRender();};});
 document.querySelectorAll('[data-imp]').forEach(function(el){el.onclick=function(){
  var id=+el.dataset.imp; IMP_PICK[id]=!IMP_PICK[id];
  impFocus(id,!!IMP_PICK[id],el.getAttribute('data-fet'));
  impRender();
  /* what is picked here is what the Story's release column runs, round IG:
     "In that imprints I can select what I want to be released". stRelPanel
     loads after this file and runs at click time. */
  if(typeof stRelPanel==='function')stRelPanel();};});
 var rb=document.getElementById('imprun');
 if(rb)rb.onclick=function(){
  var ids=Object.keys(IMP_PICK).filter(function(k){return IMP_PICK[k];}).map(Number);
  if(ids.length)relPick(ids);};
 var ib=document.getElementById('impinfo');
 if(ib)ib.onclick=function(){
  var id=+Object.keys(IMP_PICK).filter(function(k){return IMP_PICK[k];})[0];
  var n=BY[id]; if(n)runNodeDrill(n);};}

