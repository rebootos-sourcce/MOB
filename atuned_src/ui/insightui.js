/* ============================================================
   THE INSIGHT RAIL, THE SCREEN HALF. 18 November, the owner's words on this
   rail: "The insight panel at the very top should say insight. Whatever I
   select, it should give me source AI's reading of the cascade of that
   information, how it flows through me, and what the appropriate actions
   are. And then underneath that, it lists the stack from superego down, which
   I can run protocols against... When I click on the icons for saboteur,
   complex, hypercomplex, supercomplex, there's too much text in there. This
   should just be the bars... The insight panel will always show 3 paragraphs
   with dots for more information that you can select and click through that
   panel. I don't think the nested complex or super complex, hyper complex,
   etc. on that right rail is the way to go. Let's unnest them."

   What lives here since 30 November (THE DISPLAY, below, says why each part
   moved): railInsight writes the reading, what is selected on one line and
   its four registers in a fixed screen; the pager that pages them, drawn
   under Release at the Chain's foot; and the one door from the rail to a
   release, the Imprints picker. The stack this paragraph used to name,
   railStack and its six levels, is cut. The words come from
   engine/insight.js (insightRead), which returns segments the screen and the
   voice both render from, so the two cannot drift.

   ONE SELECTION DRIVES IT. A pattern is S.pin, as it always was. Every other
   door that opens a card in the Selection section (an address, a child
   emotion, a domain, a law, a seat, a mask, an archetype, the core and the
   rest) says what it opened with insDoor just before it calls rdShell, and
   rdShell takes it. A card that never said anything leaves the selection
   empty, so the reading can never name a thing the Selection section is not
   showing, and never says nothing is selected while a card stands open.

   WHAT THIS REPLACES, each one named once, on his 18 November words. The
   five tabs and their long text (4 November's nested cascade, 14 November's
   "icons, not full words, on one horizontal row", 16 November's square
   buttons, 14 November's press-an-icon-to-make-a-selection). The tab's
   Built from, Feeds and Reading well (insightSay). The Blueprint domain card
   at the top of the rail.
   ============================================================ */
/* THE DISPLAY, 30 November. His words on the Body page, which made this a
   real build after three rounds of a mockup (Readout, round 2, approved with
   "wire in this one"): "The insight panel itself needs to be a fixed size.
   It's like a display... Anything outside of that, like the superego or the
   chain, that shows up underneath that." What that moved, each named once:

   THE READING IS ONE SCROLL IN A FIXED SCREEN. #insight sits in #insdisp
   (shell/body.html), whose height is the display's and never the words':
   600 on a 1000 tall desktop and 506 on a phone, clamp(504px,60vh,600px) in
   shell/head.html, his "increase it by another... like 20%. So you can show
   more text." The four registers stand one under the other inside it, each
   headed by Source AI's mark and its own name, the one being read lit and
   the rest dimmed. One register at a time in a 600 pixel screen left the
   short ones, What it is first, a few lines over empty glass, which is the
   dead space the Dashboard ruling forbids. Every register has its own
   heading now, so a paragraph no longer opens on a bold label.

   THE HEADER IS ONE LINE. His words, round 2: "they're stacked... I want
   everything to fit on one line." Ring, name, percent. The kind (super
   complex, saboteur) is carried by the ring: its symbol already, and now its
   meaning from the glossary on hover, tap and focus, printed on the Chain
   row underneath it in any case. The name holds one line from 16 down to a
   14 pixel floor (insFit), and a name too long for that breaks once,
   balanced (a name of two patterns joined by a plus can take a third line
   in the 1600 rail), and is never cut: the old ellipsis cut "Predatory / Grandiosity"
   mid word on a phone.

   NO STACK. His words: "anything that is beneath a summary panel, like where
   it says justification, entitlement, etc., we're going to cut that out."
   The Superego bars, the five pattern levels, the child emotions under them
   and Pick several went with it. The press that chooses what to release is
   the Imprints page's own picker now (insRelOpen, below), so a second
   picker in the rail would be the same choice in two places. stkLineage
   stays: the Chain reads it to keep a rung on the selection's own line.

   RELEASE OPENS THE PICKER. Pressing Release here called insRunGo, which ran
   relPick and relBegin straight off the rail, so a person was in the
   protocol before seeing what it would release, and could not take one
   address out. It fills IMP_PICK with this selection's addresses and opens
   Imprints, where the bank shows them picked and the release beside it runs
   exactly what is picked (stRelModel, ui/storyui.js).

   THE PAGER GOES LEFT AND RIGHT. His words, approving the display: "instead
   of the arrows going up and down, which is odd, have it go left and right,
   which is the way people read." Under Release, at the foot of the Chain
   (railChain, ui/inforail.js): back, one ring a register on a line, forward.
   The arrow keys and a sideways swipe on the reading already paged left and
   right, so the control now points the way the hand already moves. It
   replaces two controls the mockup carried, a pair of up and down chevrons
   inside the display and a strip of four glyphs under Release, both paging
   the same four registers: two controls that set one thing is the defect
   the 27 November ruling names. */
var INS_SEL=null, INS_PENDING=null, INS_PAGE=0, INS_KEY='', INS_OUT=null;
/* THE LATERAL PAGE, 4 December. INS_PAGE is still the register (0 to 4, what
   the voice and the pager's rings count). INS_SUB is the screen inside it, 0
   unless a register's words run past the fixed screen and continue on the
   next. INS_SUBS says how many parts each register took at this width, and
   INS_FLAT lists every screen in order, which is what back and forward walk;
   since 13 December a screen can hold several registers (THE CASCADE,
   below), so INS_SCRS says which parts each screen holds. INS_FKEY is the
   last focus the harmonic hook was told. */
var INS_SUB=0, INS_SUBS=[], INS_FLAT=[], INS_FKEY=null, INS_FTAB=null;
/* which registers of this selection have been on screen, so the pager can
   draw a read one apart from one still ahead. In memory only, and keyed by
   the selection, so a new selection starts unread. */
var INS_SEEN={};
var INS_RUNGLYPH='<circle cx="12" cy="12" r="8.2"/><path d="M10.2 8.6l5 3.4-5 3.4z"/>';
var INS_ADDRGLYPH=chainRing(12,12,6.5)+'M12 3v3M12 18v3M3 12h3M18 12h3';
var INS_PLAINGLYPH=chainRing(12,12,6.5);
var INS_BACK='<path d="M14.5 6.5L9 12l5.5 5.5"/>', INS_FWD='<path d="M9.5 6.5L15 12l-5.5 5.5"/>';

/* ---------- the selection ---------- */
/* a door says what it is about to open. rdShell takes it, once. */
function insDoor(kind,nm,i){
 INS_PENDING={kind:kind};
 if(nm!==undefined&&nm!==null)INS_PENDING.nm=nm;
 if(i!==undefined&&i!==null)INS_PENDING.i=i;}
function insTake(){INS_SEL=INS_PENDING; INS_PENDING=null;}
function insClear(){INS_SEL=null; INS_PENDING=null;}
function insSelNow(){
 if(INS_SEL)return INS_SEL;
 if(typeof S!=='undefined'&&S.pin&&S.pin.kind&&INS_LIST[S.pin.kind])return {kind:S.pin.kind,nm:S.pin.nm};
 return insDefaultSel();}
/* THE FIELD AND THE BODY LAND ON A READING, round 15, the owner's review of
   the live site: the Insight said "Nothing selected" beside a person's own
   Chain. The approved comps (Field and Body, round 14) open on the Chain's
   lead: the heaviest saboteur, the rung the Chain itself starts from when
   nothing is picked (irChainFrom, ui/inforail.js), read in full. Only on
   those two pages, and only when the reading holds a rung to read: the
   heaviest saboteur, else the heaviest complex, hyper complex or super
   complex. Nothing here is invented: it is the same heaviest-first order the
   Chain uses (insByW), off the record as this plan may see it. A person who
   picks anything else, or clears the pick, is never overridden: the default
   only stands where there is no pick at all. */
function insDefaultSel(){
 try{
  if(typeof S==='undefined'||typeof TAB==='undefined'||(S.tab!==TAB.FIELD&&S.tab!==TAB.ENERGY))return null;
  /* a Selection card that is open (a Body region, a drill) is a pick the Insight does not read:
     the card leads there (the 5 December ruling, tests/insightrail.js ORDER), so no default */
  var nn=document.getElementById('rdrill-none'); if(nn&&nn.style.display==='none')return null;
  var r=computeSeen(); if(!r||r.unread)return null;
  var ks=['sab','cx','hy','sup'];
  for(var i=0;i<ks.length;i++){var o=insByW(r[INS_LIST[ks[i]]]||[])[0]; if(o&&typeof o.nm==='string')return {kind:ks[i],nm:o.nm};}
 }catch(e){}
 return null;}
/* what the engine is told that only the host knows */
/* THE PERSON'S OWN WORDS, for the reading, 6 December (R03). insightEvidence
   (engine/insight.js) reads them off the loaded record; this only decides
   when it may and keeps the answer while nothing it depends on has moved.
   It may only while S.rec names CURP, the binding readHeld asks, so a
   worked example or a profile switched mid read hands the reading nothing.
   The key holds each entry's time, length, verdicts, Yes answers and place
   answers, so a correction or a rejection reads fresh on the next render
   and a stale interpretation is never repeated. The index stays in memory
   on this page and is never stored or sent. */
var INS_EV={key:'',ev:null};
function insEvidenceNow(){
 try{
  var p=(typeof CURP!=='undefined')?CURP:null;
  if(!p||typeof p.id!=='string'||!p.id||S.rec!==p.id||typeof insightEvidence!=='function')return null;
  if(typeof showOnly==='function'&&showOnly(p))return null;
  var ents=(p.story&&Array.isArray(p.story.entries))?p.story.entries:[];
  var key=JSON.stringify([p.id,ents.map(function(e){return e?[e.t,String(e.text||'').length,(e.verdicts||[]).length,
   JSON.stringify(e.verdicts||[]),(e.ob&&e.ob.yes||[]).join(','),(e.placed||[]).length]:0;})]);
  if(INS_EV.key!==key){INS_EV.key=key; INS_EV.ev=insightEvidence(p);}
  return INS_EV.ev;
 }catch(e){return null;}}
function insCtx(){
 var rel={};
 try{((CURP&&CURP.meter&&CURP.meter.unique)||[]).forEach(function(k){rel[String(k).split(':')[0]]=true;});}catch(e){}
 var from='default';
 try{from=(CURP&&CURP.soul&&CURP.soul.from)||'default';}catch(e){}
 return {safe:(typeof stSafe==='function')&&!!stSafe(), released:rel,
  rank:(typeof avRank==='function')?avRank:null, soulFrom:from,
  rec:(typeof S!=='undefined'&&typeof S.rec==='string')?S.rec:'', evidence:insEvidenceNow()};}
function insGraph(){
 try{return (typeof tsCurrentGraph==='function')?tsCurrentGraph():null;}catch(e){return null;}}
/* ONE ANSWER, FOR THE PILL, THE RUN GLYPH ON A BAR AND THE THIRD PARAGRAPH.
   insightRelease says whether there is anything to open and where it starts.
   The host adds the one thing only it can see: the safety check, which hides
   every offer and never the safety door itself. */
function insightCanRelease(sel,r,ctx){
 ctx=ctx||insCtx();
 var x=insightRelease(sel,r,ctx);
 if(x.ok&&ctx.safe)return {ok:false,ids:[],first:null,why:'safe'};
 return x;}
function insWhySay(why){
 return why==='over'?'This is the opposite pushed past where it helps. A release has nothing to work here.'
  :why==='quiet'?'Nothing here holds charge yet, so there is nothing to release.'
  :why==='safe'?'':'A release cannot run here.';}
/* THE ONE DOOR FROM THE RAIL TO A RELEASE, 30 November: the Imprints picker,
   with this selection's addresses already picked. It replaces insRunGo, which
   from 20 November went straight into the protocol ("I should be able to
   click run release, and they take me to the release protocol") on the
   grounds that the rail was where the choosing happened, through Pick
   several and its dose. That picker went with the stack, so a press here was
   a run nobody had chosen the contents of. The Imprints page is where the
   choosing is now: its bank shows each address picked, a person can take
   one out, and the release beside it runs exactly what is picked
   (stRelModel, ui/storyui.js), which is the full screen protocol it always
   was. The refusals are the same ones, in the same words, through
   insightCanRelease, so the safety check still hides the offer here. Every
   earlier pick is cleared first: picks left from another pattern would run
   with this one under its name. */
function insRelOpen(sel){
 var r=computeSeen(), x=insReleasePlan(sel,r);
 if(!x.ok){var say=insWhySay(x.why); if(say)status(say,'warn'); return false;}
 IMP_PICK={}; x.ids.forEach(function(i){IMP_PICK[i]=1;});
 setTab(TAB.IMPRINTS); render();
 if(typeof stRelPanel==='function')stRelPanel();
 /* a marked thing that holds nothing to release is named and left out, never dropped in silence */
 if(x.set&&x.skipped&&x.skipped.length)status(x.skipped.length===1?'One marked pattern holds nothing to release and was left out.'
  :x.skipped.length+' marked patterns hold nothing to release and were left out.','warn');
 return true;}
/* ============================================================
   THE MARKED SET, 4 December, slice B of the owner's brief (R19, R20). A
   person marks patterns and addresses for release without moving the
   reading: a mark changes the Chain and Parts rows and nothing else, so it
   never changes the focus, the page, the voice or the sound, and never calls
   insHarmFollow. The set is page memory, in this tab only: it is not the
   record, it is not saved, and a new profile empties it. Release hands
   Imprints ONLY the marked set when there is one, and the focused subject
   when there is none (the 30 November behaviour), each address once
   (insightReleaseSet, engine/insight.js).
   ============================================================ */
var INS_MARK={}, INS_MARKP=null;
function insMarkedSels(r){
 if(typeof CURP!=='undefined'&&INS_MARKP!==CURP){INS_MARK={}; INS_HIST=[]; INS_MARKP=CURP;}
 var out=[];
 Object.keys(INS_MARK).forEach(function(k){
  var sel=insMarkSel(k);
  if(sel&&insMarkLive(sel,r))out.push(sel); else delete INS_MARK[k];});
 return out;}
/* what a press on Release would hand to Imprints: the marked set if any,
   otherwise the focused subject. The host's safety check hides both. */
function insReleasePlan(sel,r){
 var ctx=insCtx(), marks=insMarkedSels(r);
 if(marks.length){
  var x=insightReleaseSet(marks,r,ctx); x.set=true; x.marked=marks.length;
  if(x.ok&&ctx.safe){x.ok=false; x.ids=[]; x.first=null; x.why='safe';}
  return x;}
 var y=sel?insightCanRelease(sel,r,ctx):{ok:false,ids:[],first:null,why:'none'};
 y.marked=0; return y;}
function insMarkToggle(key){
 if(INS_MARK[key])delete INS_MARK[key]; else INS_MARK[key]=1;
 /* the Chain and Parts only: the reading is not rebuilt, so nothing in it moves */
 if(typeof railChain==='function')railChain(computeSeen());
 var b=document.querySelector('[data-mk="'+key.replace(/["\\]/g,'\\$&')+'"]'); if(b&&b.focus)b.focus();}
/* ============================================================
   EXPLORE AND BACK, 4 December (R17, R18). Pressing a part, or a rung of the
   Chain, refocuses the reading on it through the same doors the Chain always
   used; the subject it left, and the screen it was on, are kept so Back can
   return to them. Back through subjects is a different control from the
   pager's back through screens. The trail is page memory, never the record.
   A subject chosen any other way starts a new trail, and clearing the focus
   ends it.
   ============================================================ */
var INS_HIST=[], INS_GO=0;
function insFocusSel(sel){
 var r=computeSeen();
 if(sel.kind==='addr'){var n=BY[sel.i]; if(!n)return false; S.pin=null; runNodeDrill(n); return true;}
 var o=insFind(r,sel.kind,sel.nm); if(!o)return false;
 S.pin=o; runDrill(S.pin); render(); return true;}
function insExplore(sel){
 /* only a subject Back can put down again is kept: a pattern or an address */
 var cur=insSelNow(), from=cur&&(INS_LIST[cur.kind]||cur.kind==='addr')?{sel:{kind:cur.kind,nm:cur.nm,i:cur.i},page:INS_PAGE,sub:INS_SUB}:null;
 var same=!!from&&insSelKey(from.sel)===insSelKey(sel);
 if(from&&!same)INS_HIST.push(from);
 INS_GO=1; var ok=false; try{ok=insFocusSel(sel);}finally{INS_GO=0;}
 if(!ok&&from&&!same)INS_HIST.pop();
 return ok;}
function insBack(){
 var e=INS_HIST.pop(); if(!e)return false;
 INS_GO=1; var ok=false; try{ok=insFocusSel(e.sel);}finally{INS_GO=0;}
 if(!ok){status('That one is not in this reading any more.','warn'); insRefresh(); return false;}
 /* its screen, if it is still there at this width */
 if(INS_OUT&&e.page<INS_OUT.pages.length)insSync(e.page,e.sub<(INS_SUBS[e.page]||1)?e.sub:0);
 return true;}
function insBackHtml(r){
 if(!INS_HIST.length)return '';
 var e=INS_HIST[INS_HIST.length-1], nm=insTitle(e.sel,r)||'the last subject';
 return '<button type="button" class="ins-bk" aria-label="'+esc('Back to '+nm)+'" data-tip-k="Back" data-tip="'+esc('Back to '+nm+', on the screen you left it.')+'">'
  +svgI(INS_BACK)+'<span class="ins-bkn">'+esc(nm)+'</span></button>';}

/* ---------- what a selection looks like ---------- */
function insGlyphFor(sel){
 if(INS_LIST[sel.kind])return CHAINGLYPH[sel.kind];
 if(sel.kind==='fet')return CHAINGLYPH.fet;
 if(sel.kind==='addr')return INS_ADDRGLYPH;
 return INS_PLAINGLYPH;}
function insColFor(sel,r){
 try{
  /* the seat its charge sits in, patSeat in engine/insight.js, and never its
     first address, which drew Root's red on patterns Root barely held */
  if(INS_LIST[sel.kind]){var o=insFind(r,sel.kind,sel.nm), ob=patSeat(o); return ob?seatCol(ob):'var(--accent)';}
  if(sel.kind==='seat')return seatCol(sel.nm);
  if(sel.kind==='fet'){var c=CHILD.filter(function(x){return x.nm===sel.nm;})[0]; return c?seatCol(c.seat):'var(--accent)';}
  if(sel.kind==='addr'){var n=BY[sel.i]; return n?seatCol(n.b):'var(--accent)';}
  /* a mask or an archetype takes its own seat's colour, the same lookup
     ui/analytics.js already uses to colour its own cell, round
     <ana-squarified-treemap>: the one number is now the same colour in both
     places, so a hover receipt between the two reads as the same thing lit
     twice and not two things that happen to agree */
  if(sel.kind==='mask'){var m=MASKS.filter(function(x){return x.nm===sel.nm;})[0]; return m?seatCol((m.b||['Heart'])[0]):'var(--accent)';}
  if(sel.kind==='arch'){var a=ARCH.filter(function(x){return x.nm===sel.nm;})[0]; return a?seatCol(a.b):'var(--accent)';}
 }catch(e){}
 return 'var(--accent)';}
/* WHAT A BOOK LINE SAYS ON HOVER: where it came from, in words */
function insFrom(sg){
 var root=String((sg.src&&sg.src[0])||'').split('.')[0];
 return 'From '+(INS_SRC_WORDS[root]||'the record')+'.';}
function insSegHtml(sg){
 if(sg.q){
  var q='“'+sg.q+'”', at=sg.text.indexOf(q);
  if(at>=0)return esc(sg.text.slice(0,at))
   +'<span class="ins-q" data-tip-k="From the record" data-tip="'+esc(insFrom(sg))+'">'+esc(q)+'</span>'
   +esc(sg.text.slice(at+q.length));}
 return esc(sg.text);}
/* A READING PARAGRAPH THROUGH THE ONE DOOR, Stage 5, as a reading: it names
   the selected pattern on purpose (the 4 November right rail ruling), and is
   held to every other rule. The words read are the words drawn, its own
   heading and segments, so what passed is what shows. */
function insParaOk(p){
 if(!p)return false;
 /* a paragraph carrying the safety line is the door to help, never gated
    (srcLineSafeSay, ui/storyui.js) */
 if((p.segs||[]).some(function(sg){return typeof srcLineSafeSay==='function'&&srcLineSafeSay(String(sg.text||'').trim());}))return true;
 var t=[p.h].concat((p.segs||[]).map(function(sg){return sg.text;})).filter(Boolean).join(' ');
 return typeof srcLineOk==='function'&&srcLineOk(t,{kind:'reading'});}
function insParaHtml(p){
 return '<p class="ins-p src-ai"><b>'+esc(p.h)+'</b> '
  +p.segs.map(insSegHtml).join(' ')+'</p>';}
/* OVERRIDDEN, 4 December, same day, by the owner's brief (R13, R31): the empty
   halo and its tooltip of "Nothing selected" that the Imprints pass drew here
   (a ring with nothing in it, GL_HALO, its two sentences on hover) is replaced
   by the wave below. The halo's reasoning stands, the mark carries the empty
   state and the sentences are reached on hover, tap and focus, and so does the
   declaration of an empty state (data-say). What changed is the words: they
   said "Nothing selected" beside a Selection card that could stand open, and
   the brief rules that contradiction out. */
/* THE IDLE PANEL IS EMPTY, 5 December, OVERRIDING the wave of 4 December
   (brief R13, R31) that stood here as insNoneHtml. His words: "The waveform
   design is terrible... That waveform becomes a button, a harmonic button the
   user can play just to the left of the source AI button. Remove it from
   where it is right now." So nothing picked draws nothing here, the display
   folds away (.ins-disp:has(#insight:empty)), and the first thing under the
   header is the Selection card when the page has one open (the Body page's
   region was under a 64 pixel band and the whole Chain), or the Chain when
   it has none. The halo's and the wave's rule still holds by construction:
   an empty Insight claims no selection, because it says nothing at all. The
   button is #insharm (shell/body.html, ui/insharm.js). */
/* WHERE THE INSIGHT AUDIO BUTTON ATTACHES. The unmerged branch (50c53a04)
   adds a button that speaks one paragraph and opens its release. This is the
   one slot it goes in, called with what is on screen, and it draws nothing
   until that branch lands, so the rail never shows a button that cannot run.
   Whatever it speaks is the segment list in INS_OUT, speak:true segments only,
   one request a paragraph. */
function insightAudioSlot(out,r){
 /* Deliberately empty. The branch's stkSayBtn(o,r) takes a pattern and reads
    the old well, so calling it here with a reading would speak the wrong thing
    the day both land. The integrator replaces this one line with a button built
    from out.pages[INS_PAGE].paras: speak:true segments only, in the order they
    stand, one request a paragraph (the voice server refuses more than 600
    characters at once), the safety line first and never behind the button, and
    the word release only opening the picker (insRelOpen), never starting a
    run. stkSayHold keys on INS_KEY, the selection, since STACK_TAB is gone. */
 return '';}

/* ---------- the display ---------- */
function insRegName(pg){return pg.name||INS_REG_NAME[INS_REG.indexOf(pg.reg)]||pg.reg;}
/* THE FIRST REGISTER CARRIES WHAT THE SELECTION IS MADE OF. The sentence is
   moved, not written: it is the engine's own "It joins ..." segment, taken
   off the mechanic page, so What it is never stands as one line in a 600
   pixel screen. A copy, because insightRead's pages are also what the voice
   reads, and the move is the screen's. */
function insPagesOf(out){
 var pages=out.pages.map(function(pg){return {reg:pg.reg,name:pg.name,aria:pg.aria,tip:pg.tip,
  paras:pg.paras.map(function(p){return {h:p.h,segs:p.segs.slice()};})};});
 var w=pages.filter(function(p){return p.reg==='what';})[0], m=pages.filter(function(p){return p.reg==='mechanic';})[0];
 if(w&&m&&w.paras[0])m.paras.forEach(function(p){
  for(var i=0;i<p.segs.length;i++)if(/^It joins /.test(p.segs[i].text)){w.paras[0].segs.push(p.segs[i]); p.segs.splice(i,1); break;}});
 return pages;}
/* A SCREEN OF A REGISTER: Source AI's mark and the register's name, then its
   words. The page's own heading replaces the bold label each paragraph opened
   on, which said the same name a second time. A register that continues
   repeats the mark and name and says which part it is to a screen reader;
   the sighted reader has the pager's pips. */
function insRegTip(pg){
 var g=pg.reg==='inversion'?unpackOf('the inversion'):'';
 return pg.tip+'.'+(g?' '+g:'');}
function insSecHtml(pg,reg,sub,subs,inner){
 var nm=insRegName(pg);
 return '<section class="ins-pg" data-pg="'+reg+'" data-sub="'+sub+'" data-reg="'+esc(pg.reg||'')+'"'
  +(subs>1?' aria-label="'+esc(nm+', part '+(sub+1)+' of '+subs)+'"':'')+'>'
  +'<div class="ins-rg">'+srcMark()+'<span class="ins-rn" tabindex="0" data-tip-k="'+esc(nm)+'" data-tip="'+esc(insRegTip(pg))+'">'+esc(nm)+'</span></div>'
  +'<p class="ins-p src-ai">'+inner+'</p></section>';}
/* the clauses of a page, every paragraph's, in order: the unit a screen is
   filled with, and never cut inside */
function insAtoms(pg){
 /* a paragraph the one door refuses (Stage 5, insParaOk) is not drawn, here as everywhere */
 var a=[]; pg.paras.forEach(function(p){if(!insParaOk({segs:p.segs}))return; p.segs.forEach(function(sg){a.push({html:insSegHtml(sg),text:sg.text});});});
 return a;}
/* THE CASCADE, 13 December, OVERRIDING the one register a screen that 4
   December's track built (the brief's R07, "five dedicated lateral pages").
   The owner, on the Imprints page with Addiction picked: "That text is not
   the text that's supposed to be displayed there in the insight panel. The
   insight panel should be showing a cascade of insightful information from
   the top of the selection down to the bottom." Measured before this, Tomas,
   1600 by 1000: the reading had all five registers, but the 600 pixel screen
   showed What it is alone, three lines over 430 pixels of empty glass, and
   the pager that pages to the other four sat at y 1456 under a six rung
   Chain, below the fold. So a person saw one short definition and no sign
   anything followed, which is the dead space 30 November had already fixed
   by standing the registers one under another, and which the track put back.

   The registers now pour into the screens in order, top down, each under its
   own mark and name, as many on a screen as fit, so the first screen reads
   what it is, how it works through you and what it does, which is also his
   18 November "the insight panel will always show 3 paragraphs". A register
   that reaches the foot of a screen continues at the top of the next. R08
   still holds exactly: nothing scrolls, nothing shrinks, nothing is cut, and
   the next screen is reached sideways by the same pager. The register being
   read is lit and the others on its screen sit back, 30 November's rule.

   Each .ins-pg is still one part of one register, {reg, sub}, so the voice,
   the rings and Back keep counting registers. What changed is that a screen,
   .ins-scr, can hold several parts: INS_SCRS lists each screen's parts in
   order, INS_FLAT is one entry a screen (its first part), and back and
   forward walk screens. */
var INS_SCRS=[];
function insScrHtml(pages){
 return '<div class="ins-scr">'+pages.map(function(pg,i){
  return insSecHtml(pg,i,0,1,insAtoms(pg).map(function(x){return x.html;}).join(' '));}).join('')+'</div>';}
function insPagesHtml(pages){return '<div class="ins-pgs">'+insScrHtml(pages)+'</div>';}
/* THE FLAT LIST OF SCREENS, and the screen a part is on */
function insFlatten(){
 /* not fitted yet (a hidden rail): the track is the one screen insPagesHtml
    built, every register on it, until the next render fits it */
 if(!INS_SCRS.length&&INS_OUT)INS_SCRS=[INS_OUT.pages.map(function(pg,i){return {reg:i,sub:0};})];
 INS_FLAT=INS_SCRS.map(function(s,k){return {reg:s[0].reg,sub:s[0].sub,scr:k};});}
function insFlatAt(reg,sub){
 for(var k=0;k<INS_SCRS.length;k++)for(var j=0;j<INS_SCRS[k].length;j++)
  if(INS_SCRS[k][j].reg===reg&&INS_SCRS[k][j].sub===sub)return k;
 return 0;}
/* A SCREEN IS FILLED A CLAUSE AT A TIME, never scrolls, never shrinks and is
   never cut (the owner's brief, R08: "Vertical scrolling: Replace with lateral
   pagination, no vertical scroll in the Insight experience."). Measured on
   the screen as it is drawn: a screen is the height of the display, so its
   content running past it is exactly "does not fit". A register's heading
   never stands alone at the foot of a screen: if not one clause of it fits
   under its heading, the whole register starts the next screen. A single
   clause taller than a whole screen, which no record holds at any width
   measured, is split at a word so the rule holds even then. A hidden rail
   measures nothing and is fitted on its next render. */
function insWordParts(text,fits){
 var w=String(text).split(/\s+/), out=[], i=0;
 while(i<w.length){
  var lo=1, hi=w.length-i, best=1;
  while(lo<=hi){var mid=(lo+hi)>>1; if(fits(esc(w.slice(i,i+mid).join(' ')))){best=mid; lo=mid+1;} else hi=mid-1;}
  out.push(esc(w.slice(i,i+best).join(' '))); i+=best;}
 return out;}
function insPaginate(){
 var rd=document.getElementById('insrd'); if(!rd||!INS_OUT)return false;
 var tr=rd.querySelector('.ins-pgs'); if(!tr||!rd.clientWidth||!rd.clientHeight)return false;
 tr.innerHTML='';
 var scrs=[], subs=[], scr=null, list=null;
 var next=function(){scr=document.createElement('div'); scr.className='ins-scr'; tr.appendChild(scr); list=[]; scrs.push(list);};
 var over=function(){return scr.scrollHeight>scr.clientHeight+1;};
 var open=function(pg,i,sub){
  scr.insertAdjacentHTML('beforeend',insSecHtml(pg,i,sub,1,'')); list.push({reg:i,sub:sub});
  return scr.lastElementChild.querySelector('.ins-p');};
 next();
 /* A SCREEN WITH NO ROOM MEASURES NOTHING, like a hidden rail. A screen
    shorter than one heading and one line (a display folded or collapsed
    mid layout) would fit no clause at all, and every word would be split
    onto a screen of its own: measured, that sat at boot for as long as it
    liked. It keeps the unfitted track and the next render fits it. */
 if(scr.clientHeight<72){tr.innerHTML=insScrHtml(INS_OUT.pages); return false;}
 INS_OUT.pages.forEach(function(pg,i){
  var atoms=insAtoms(pg), sub=0, have=0, p=open(pg,i,0);
  /* a heading that does not fit even with nothing under it starts a screen */
  if(over()&&list.length>1){scr.removeChild(scr.lastElementChild); list.pop(); next(); p=open(pg,i,0);}
  /* how many of the clauses from a on fit under what this part already
     holds: all of them in one measure when they do, which is the common
     case, else a binary search, so a screen costs a handful of layouts and
     never one a clause. The first cut measured one a clause and took up to
     two seconds a selection on the full document. */
  var take=function(a){
   var was=p.innerHTML, pre=was?was+' ':'', fits=function(k){p.innerHTML=pre+atoms.slice(a,a+k).map(function(x){return x.html;}).join(' '); return !over();};
   var lo=0, hi=atoms.length-a;
   if(!fits(hi)){hi--; while(lo<hi){var mid=(lo+hi+1)>>1; if(fits(mid))lo=mid; else hi=mid-1;}} else lo=hi;
   p.innerHTML=lo?pre+atoms.slice(a,a+lo).map(function(x){return x.html;}).join(' '):was;
   return lo;};
  var a=0;
  while(a<atoms.length){
   var k=take(a); a+=k; have+=k;
   if(a>=atoms.length)break;
   if(have||list.length>1){
    /* nothing of this register on this screen yet: it starts the next one
       whole; otherwise it continues there as its next part */
    if(!have){scr.removeChild(scr.lastElementChild); list.pop(); next(); p=open(pg,i,sub);}
    else{sub++; next(); p=open(pg,i,sub); have=0;}
    continue;}
   /* alone on a fresh screen and not one clause fits: split it at a word */
   var parts=insWordParts(atoms[a].text,function(h){p.innerHTML=h; return !over();});
   p.innerHTML=parts.shift(); have=1; a++;
   parts.forEach(function(x){sub++; next(); p=open(pg,i,sub); p.innerHTML=x;});}
  subs[i]=sub+1;});
 /* a register that took several parts says which part each is, to a screen
    reader; the sighted reader has the pager's pips */
 tr.querySelectorAll('.ins-pg').forEach(function(sec){
  var i=+sec.getAttribute('data-pg'), n=subs[i]||1;
  if(n>1)sec.setAttribute('aria-label',insRegName(INS_OUT.pages[i])+', part '+(+sec.getAttribute('data-sub')+1)+' of '+n);});
 INS_SUBS=subs; INS_SCRS=scrs; insFlatten();
 if(INS_PAGE>=subs.length)INS_PAGE=0;
 if(INS_SUB>=(subs[INS_PAGE]||1))INS_SUB=0;
 return true;}
/* the track slid to the screen the current part is on, or set there with no
   slide (a new build of the track is not a movement). Quiet and reduced
   motion never slide either, in the stylesheet, so the screen simply
   changes. The screen is what is shown; the part is what is lit on it. */
function insTrack(slide){
 var tr=document.querySelector('#insrd .ins-pgs'); if(!tr)return;
 var fp=insFlatAt(INS_PAGE,INS_SUB);
 if(!slide)tr.classList.add('ins-nt');
 tr.style.setProperty('--fp',fp);
 tr.querySelectorAll('.ins-scr').forEach(function(s,k){if(k===fp)s.setAttribute('data-on','1'); else s.removeAttribute('data-on');});
 tr.querySelectorAll('.ins-pg').forEach(function(sec){
  var on=+sec.getAttribute('data-pg')===INS_PAGE&&+sec.getAttribute('data-sub')===INS_SUB;
  if(on)sec.setAttribute('data-on','1'); else sec.removeAttribute('data-on');});
 if(!slide){void tr.offsetWidth; tr.classList.remove('ins-nt');}}
/* THE HEADER, ONE LINE: the ring, the name, the percent. The kind rides on
   the ring, a 44 pixel target round a 24 pixel ring, with the glossary's
   meaning on hover, tap and focus. An overshot pattern says what overshot
   means after what its kind means. */
function insIdHtml(sel,r,out,srcAttr){
 var col=insColFor(sel,r), kw=out.id.kindWord||'';
 var fig=out.id.fig&&out.id.fig!==PCT_DASH?'<span class="ins-fg">'+esc(out.id.fig)+'</span>':'';
 var say='';
 try{say=unpackOf(kw.split(',')[0].toLowerCase())||''; if(/overshot/i.test(kw)){var o2=unpackOf('overshot'); if(o2)say+=' '+o2;}}catch(e){}
 return (kw?'<div class="ins-kl" style="--c:'+col+'"'+(say?' tabindex="0" data-tip-k="'+esc(kw)+'" data-tip="'+esc(say)+'"':'')+'>'+svgI('<path d="'+insGlyphFor(sel)+'"/>')+'<span>'+esc(kw)+'</span>'+(out.id.from?'<b class="ins-from'+(out.id.from.charAt(0)==='P'?' pi':'')+'">'+esc(out.id.from)+'</b>':'')+'</div>':'')
  +'<div class="ins-id" style="--c:'+col+'">'
  +'<span class="ins-rk" tabindex="0" role="img" aria-label="'+esc(kw)+'"'+(say?' data-tip-k="'+esc(kw)+'" data-tip="'+esc(say)+'"':'')+'>'
  +'<span class="ins-ring" aria-hidden="true">'+svgI('<path d="'+insGlyphFor(sel)+'"/>')+'</span></span>'
  +'<span class="ins-idt"'+srcAttr+' style="--lc:'+col+'">'+(out.id.pair
   ?'<span class="ins-nm ins-pair"><span class="ins-pole">'+esc(out.id.pair[0])+'</span><span class="ins-sep" aria-hidden="true">\u00a0\u00b7 </span><span class="ins-pole">'+esc(out.id.pair[1])+'</span></span>'
   :'<span class="ins-nm">'+esc(out.id.title)+'</span>')+'</span>'+fig+'</div>';}
/* the name holds one line from 16 down to the 14 pixel floor, then breaks
   once, balanced. Measured on a rail that is drawn: a hidden rail measures
   nothing, and the next render, which every tab change is, fits it then. */
function insFit(){
 var el=document.querySelector('#insight .ins-nm'); if(!el||!el.clientWidth)return;
 el.classList.remove('ins-wrap');
 for(var z=16;z>=14;z-=0.5){el.style.fontSize=z+'px'; if(el.scrollWidth<=el.clientWidth+0.5)return;}
 el.style.fontSize='14px'; el.classList.add('ins-wrap');}

/* BOTH CHARGES, 22 December, owner: "the insight panel needs to have both charges... showing the opposites on both sides
   at the same time", positive first, "because ... that's too psychologically heavy for people". A saboteur ARCH18 pairs
   with an archetype draws the two side by side, from a press on either, the archetype open, and a tap swaps the detail; Parts and Chain stand
   under it as before. THE PAIR RULE: the ARCH18 rows naming this saboteur whose archetype ARCH holds (Outlaw is Rebel);
   two or more, the higher archExpr, a tie to the earlier row. An
   archetype press takes its own row, and pairs only when that saboteur is running. No row, the safety check on, or a text missing: the reading
   as before. The pair's seat (colour) is ARCH18's. THE LEAN weighs the pair: saboteur weight over saboteur weight plus
   archetype expression, both engine figures, no number drawn, and no bar when either is missing. */
/* THE PAIR'S MARKS, 25 December. Owner: "where it says Warrior Micromanager, we want to use the symbolic icons with the
   monochromatic colors ... Right now these are all gold, which is not what we're doing." One drawing each for the twelve
   archetypes and the ten saboteurs they pair with, in the rail's own way (RAIL_ART): one hue in three tones, a light body, a
   middle weight, a deep line. Each is the act and not a portrait: [light fill, middle fill, deep line], a 24 box */
var PAIR_ART={
/* the shield that is already moving forward */
Warrior:['M12 2.8l7.6 2.7v5.8c0 4.8-3.2 8-7.6 9.9-4.4-1.9-7.6-5.1-7.6-9.9V5.5z','M12 2.8l7.6 2.7v5.8c0 4.8-3.2 8-7.6 9.9z','M12 2.8l7.6 2.7v5.8c0 4.8-3.2 8-7.6 9.9-4.4-1.9-7.6-5.1-7.6-9.9V5.5zM8.3 13.4L12 9.7l3.7 3.7'],
/* the open book, read before anything is done */
Sage:['M12 6.4C9.8 4.9 6.8 4.3 3 4.6v13.6c3.8-.3 6.8.3 9 1.8z','M12 6.4c2.2-1.5 5.2-2.1 9-1.8v13.6c-3.8-.3-6.8.3-9 1.8z','M12 6.4C9.8 4.9 6.8 4.3 3 4.6v13.6c3.8-.3 6.8.3 9 1.8 2.2-1.5 5.2-2.1 9-1.8V4.6c-3.8-.3-6.8.3-9 1.8zM12 6.4V20'],
/* the whole, broken along a line of their own */
Rebel:['M10.6 2.6a8.2 8.2 0 0 0 0 16.4z','M13.4 5a8.2 8.2 0 0 1 0 16.4z','M10.6 2.6a8.2 8.2 0 0 0 0 16.4zM13.4 5a8.2 8.2 0 0 1 0 16.4z'],
/* the heart, held in a hand */
Caregiver:['M12 14.6C8 12 5.9 9.9 5.9 7.3A3.3 3.3 0 0 1 12 5.7a3.3 3.3 0 0 1 6.1 1.6c0 2.6-2.1 4.7-6.1 7.3z','M12 5.7a3.3 3.3 0 0 1 6.1 1.6c0 2.6-2.1 4.7-6.1 7.3z','M12 14.6C8 12 5.9 9.9 5.9 7.3A3.3 3.3 0 0 1 12 5.7a3.3 3.3 0 0 1 6.1 1.6c0 2.6-2.1 4.7-6.1 7.3zM3 12.6c.6 5 4.3 8.2 9 8.2s8.4-3.2 9-8.2'],
/* the thing being built, its last face going on */
Creator:['M12 1.8l7.6 4.1L12 10 4.4 5.9z','M4.4 10.2l7.6 4.1v7.9l-7.6-4.1z','M12 1.8l7.6 4.1L12 10 4.4 5.9zM4.4 10.2l7.6 4.1v7.9l-7.6-4.1zM19.6 10.2L12 14.3v7.9l7.6-4.1z'],
/* move one, and the rest go */
Magician:['M12.4 19.6L17.9 7.2L15.2 6L9.7 18.4zM21 19.6L21 6L18 6L18 19.6z','M5.2 19.6L15 10.2L12.9 8L3.1 17.4z','M5.2 19.6L15 10.2L12.9 8L3.1 17.4zM12.4 19.6L17.9 7.2L15.2 6L9.7 18.4zM21 19.6L21 6L18 6L18 19.6zM2 22h20'],
/* the crown, with its weight in the band */
Ruler:['M3 7l4.6 4L12 4l4.4 7L21 7l-1.7 9.4H4.7z','M4.7 16.4h14.6v3.8H4.7z','M3 7l4.6 4L12 4l4.4 7L21 7l-1.7 9.4H4.7zM4.7 16.4h14.6v3.8H4.7z'],
/* the needle, past the ring */
Explorer:['M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2','M16.6 7.4l-2.7 6.5-3.8-3.8z','M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2M16.6 7.4l-2.7 6.5-6.5 2.7 2.7-6.5z'],
/* two, leaning into one */
Lover:['M12 20.6C6.3 16.9 3 13.6 3 9.4a4.7 4.7 0 0 1 9-2z','M12 7.4a4.7 4.7 0 0 1 9 2c0 4.2-3.3 7.5-9 11.2z','M12 20.6C6.3 16.9 3 13.6 3 9.4a4.7 4.7 0 0 1 9-2 4.7 4.7 0 0 1 9 2c0 4.2-3.3 7.5-9 11.2zM12 7.4v13.2'],
/* the cap and its bells */
Jester:['M5 16.4c.3-4.4-.2-6.6-1.9-8.4 3.3-1.2 5.7.4 6.7 3.3.1-2.6.8-4.6 2.2-6.2 1.4 1.6 2.1 3.6 2.2 6.2 1-2.9 3.4-4.5 6.7-3.3-1.7 1.8-2.2 4-1.9 8.4z','M5 16.4c4.4 2 9.6 2 14 0v3.4c-4.4 2-9.6 2-14 0zM2.6 8.1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3M12 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3M21.4 8.1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3','M5 16.4c.3-4.4-.2-6.6-1.9-8.4 3.3-1.2 5.7.4 6.7 3.3.1-2.6.8-4.6 2.2-6.2 1.4 1.6 2.1 3.6 2.2 6.2 1-2.9 3.4-4.5 6.7-3.3-1.7 1.8-2.2 4-1.9 8.4M5 16.4c4.4 2 9.6 2 14 0v3.4c-4.4 2-9.6 2-14 0zM2.6 8.1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3M12 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3M21.4 8.1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3'],
/* one of the room */
Everyman:['M5.6 7.6a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5M18.4 7.6a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5M1.6 19.4c0-3 1.6-4.8 4-4.8s4 1.8 4 4.8zM14.4 19.4c0-3 1.6-4.8 4-4.8s4 1.8 4 4.8z','M12 4a3.3 3.3 0 1 0 0 6.6A3.3 3.3 0 1 0 12 4M6.6 19.4c0-4 2.2-6.4 5.4-6.4s5.4 2.4 5.4 6.4z','M12 4a3.3 3.3 0 1 0 0 6.6A3.3 3.3 0 1 0 12 4M6.6 19.4c0-4 2.2-6.4 5.4-6.4s5.4 2.4 5.4 6.4z'],
/* the first light of a clean day */
Innocent:['M5.6 17a6.4 6.4 0 0 1 12.8 0z','M12 10.6a6.4 6.4 0 0 1 6.4 6.4H12z','M5.6 17a6.4 6.4 0 0 1 12.8 0M2 17h20M6 20.4h12M12 3.4v3.4M4.6 7l2.3 2.3M19.4 7l-2.3 2.3'],
/* every square of it, and the one being checked again */
micromanager:['M3.6 3.6h16.8v16.8H3.6z','M9.2 9.2h5.6v5.6H9.2z','M3.6 3.6h16.8v16.8H3.6zM3.6 9.2h16.8M3.6 14.8h16.8M9.2 3.6v16.8M14.8 3.6v16.8'],
/* the smile, with a side in shadow */
pleaser:['M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2','M12 3.4a8.6 8.6 0 0 1 0 17.2z','M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2M7.8 13.6c1 2 2.5 3 4.2 3s3.2-1 4.2-3M9 9.4v.6M15 9.4v.6'],
/* the rule laid along it */
stickler:['M2.4 7.4h19.2v9.2H2.4z','M2.4 13.6h19.2v3H2.4z','M2.4 7.4h19.2v9.2H2.4zM6.2 7.4v2.8M9.1 7.4v4.2M12 7.4v2.8M14.9 7.4v4.2M17.8 7.4v2.8'],
/* the head as a machine */
'hyper rational':['M5.8 5.8h12.4v12.4H5.8z','M9.4 9.4h5.2v5.2H9.4z','M5.8 5.8h12.4v12.4H5.8zM9.4 2.6v3.2M14.6 2.6v3.2M9.4 18.2v3.2M14.6 18.2v3.2M2.6 9.4h3.2M2.6 14.6h3.2M18.2 9.4h3.2M18.2 14.6h3.2'],
/* the way round the thing, never through it */
avoider:['M12 11.4a3.9 3.9 0 1 0 0 7.8 3.9 3.9 0 1 0 0-7.8','M12 11.4a3.9 3.9 0 0 1 0 7.8z','M2.4 17.6c2.4 0 2.6-2 2.8-4.4C5.6 8.4 8.2 5.4 12 5.4s6.4 3 6.8 7.8l.2 2.6M15.8 13.4l3.3 3.2 2.8-3.7'],
/* the sweep that never stops */
'hyper vigilant':['M12 3.2a8.8 8.8 0 1 0 0 17.6 8.8 8.8 0 1 0 0-17.6','M12 12L10 3.4a8.8 8.8 0 0 1 8.6 2.8z','M12 3.2a8.8 8.8 0 1 0 0 17.6 8.8 8.8 0 1 0 0-17.6M12 12l6.6-5.8M7.4 12a4.6 4.6 0 0 0 9.2 0M7.2 7.4v.1'],
/* the same weather, again */
victim:['M7 14.6a4.1 4.1 0 0 1-.3-8.2 5.4 5.4 0 0 1 10.2-.9 4.6 4.6 0 0 1 .3 9.1z','M16.9 5.5a4.6 4.6 0 0 1 .3 9.1H11c3.6-1.6 5.8-4.8 5.9-9.1z','M7 14.6a4.1 4.1 0 0 1-.3-8.2 5.4 5.4 0 0 1 10.2-.9 4.6 4.6 0 0 1 .3 9.1zM8.2 17.8l-1.2 3M12.6 17.8l-1.2 3M17 17.8l-1.2 3'],
/* each hop shorter than the last */
restless:['M2.4 18.6C2.8 11 4.6 6.6 6.8 6.6s4 4.4 4.4 12z','M11.2 18.6c.3-5 1.6-8 3.3-8s3 3 3.3 8z','M2.4 18.6C2.8 11 4.6 6.6 6.8 6.6s4 4.4 4.4 12c.3-5 1.6-8 3.3-8s3 3 3.3 8c.2-3 .9-4.6 1.9-4.6.8 0 1.4 1 1.7 2.8'],
/* the gavel, already down */
judge:['M11.2 3.2l7 7-4.4 4.4-7-7z','M14.7 6.7l3.5 3.5-4.4 4.4-3.5-3.5z','M11.2 3.2l7 7-4.4 4.4-7-7zM9.6 11.8l-6.4 6.4M12.6 20.4h8.6'],
/* the stair with one more on top */
'hyper achiever':['M2.8 20.4v-4.6h4.8v-4.6h4.8V6.6h4.8v13.8z','M12.4 6.6h4.8v13.8h-4.8z','M2.8 20.4v-4.6h4.8v-4.6h4.8V6.6h4.8v13.8zM20.6 8.2V2.8M18.4 4.8l2.2-2.2 2.2 2.2'],
/* the rest of the saboteurs, and the sixteen names that are ours */
/* a trade: one goes over, one comes back */
'negotiator':['M3 5.4h11.4v5.4H3z','M9.6 13.2H21v5.4H9.6z','M3 5.4h11.4v5.4H3zM9.6 13.2H21v5.4H9.6zM17.6 8.1h3.6M19.4 6.3l1.9 1.8-1.9 1.8M6.4 15.9H2.8M4.6 14.1l-1.9 1.8 1.9 1.8'],
/* the cut stone, still being cut */
'perfectionist':['M7 4h10l4 5.4L12 21 3 9.4z','M12 9.4h9L12 21z','M7 4h10l4 5.4L12 21 3 9.4zM3 9.4h18M12 21L8.4 9.4 10.4 4M12 21l3.6-11.6L13.6 4'],
/* what comes in, sent off at an angle */
'deflector':['M4.4 4.2c4.6 0 8 3.4 8 7.8s-3.4 7.8-8 7.8z','M4.4 4.2c4.6 0 8 3.4 8 7.8h-8z','M4.4 4.2c4.6 0 8 3.4 8 7.8s-3.4 7.8-8 7.8zM21 4.4l-6.8 6L21 14.6M17.4 14.9l3.7-.2-.6-3.6'],
/* the horn, turned up */
'dramatizer':['M4 9.4h4.4L15 4.6v14.8l-6.6-4.8H4z','M4 9.4h4.4v5.2H4z','M4 9.4h4.4L15 4.6v14.8l-6.6-4.8H4zM8.4 9.4v5.2M18.2 9a4.2 4.2 0 0 1 0 6M20.4 6.4a7.8 7.8 0 0 1 0 11.2'],
/* the same thought, round again */
'worrywart':['M12 3.2a8.8 8.8 0 1 0 0 17.6 8.8 8.8 0 1 0 0-17.6','M12 7.6a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 1 0 0-8.8','M12 12a2 2 0 0 1 4 0 4 4 0 0 1-8 0 6 6 0 0 1 12 0 8 8 0 0 1-15 3.9'],
/* one house, the door closed */
'loner':['M4 20.4V9.8L12 3.6l8 6.2v10.6z','M9.6 20.4v-6.6h4.8v6.6z','M4 20.4V9.8L12 3.6l8 6.2v10.6zM9.6 20.4v-6.6h4.8v6.6'],
/* one shape, taking another's edge */
'people pleaser':['M8 6.4a5.6 5.6 0 1 0 0 11.2 5.6 5.6 0 1 0 0-11.2','M16 6.4a5.6 5.6 0 1 0 0 11.2 5.6 5.6 0 1 0 0-11.2','M8 6.4a5.6 5.6 0 1 0 0 11.2 5.6 5.6 0 1 0 0-11.2M16 6.4a5.6 5.6 0 1 0 0 11.2 5.6 5.6 0 1 0 0-11.2M12 8.1v7.8'],
/* the glass, held up to it */
'skeptic':['M10.4 3.4a7 7 0 1 0 0 14 7 7 0 1 0 0-14','M10.4 3.4a7 7 0 0 1 0 14z','M10.4 3.4a7 7 0 1 0 0 14 7 7 0 1 0 0-14M15.4 15.4L21 21M8.6 8.8a1.9 1.9 0 1 1 2.6 1.8c-.6.2-.8.6-.8 1.3M10.4 13.9v.1'],
/* the moon, and one star not reached */
'dreamer':['M17.4 15.4A8 8 0 0 1 9 4.2a8.4 8.4 0 1 0 10.6 10.2 8 8 0 0 1-2.2 1z','M9 4.2a8.4 8.4 0 0 0 1.6 16.4A10 10 0 0 1 9 4.2z','M17.4 15.4A8 8 0 0 1 9 4.2a8.4 8.4 0 1 0 10.6 10.2 8 8 0 0 1-2.2 1zM17.6 3.6v4.2M15.5 5.7h4.2'],
/* the sand, going by itself */
'procrastinator':['M7 3.6h10c0 4.6-4 5.8-4 8.4s4 3.8 4 8.4H7c0-4.6 4-5.8 4-8.4S7 8.2 7 3.6z','M8.4 20.4c.4-2.6 1.8-3.8 3.6-5 1.8 1.2 3.2 2.4 3.6 5z','M7 3.6h10c0 4.6-4 5.8-4 8.4s4 3.8 4 8.4H7c0-4.6 4-5.8 4-8.4S7 8.2 7 3.6zM5.6 3.6h12.8M5.6 20.4h12.8'],
/* the mask that is their own face */
'imposter':['M3.6 6.8c3-1.6 5.6-1.6 8.4.2 2.8-1.8 5.4-1.8 8.4-.2v4.8c0 3.6-1.8 5.6-4.4 5.6-2 0-3-1.2-4-3-1 1.8-2 3-4 3-2.6 0-4.4-2-4.4-5.6z','M12 7c2.8-1.8 5.4-1.8 8.4-.2v4.8c0 3.6-1.8 5.6-4.4 5.6-2 0-3-1.2-4-3z','M3.6 6.8c3-1.6 5.6-1.6 8.4.2 2.8-1.8 5.4-1.8 8.4-.2v4.8c0 3.6-1.8 5.6-4.4 5.6-2 0-3-1.2-4-3-1 1.8-2 3-4 3-2.6 0-4.4-2-4.4-5.6zM6.8 10.8h2.6M14.6 10.8h2.6'],
/* the burst, before the word */
'aggressor':['M12 2.6l2.5 6 6.4-1.4-3.8 5.2 3.8 5.2-6.4-1.2L12 22l-2.5-5.6-6.4 1.2 3.8-5.2-3.8-5.2 6.4 1.4z','M12 9.4a3 3 0 1 0 0 6 3 3 0 1 0 0-6','M12 2.6l2.5 6 6.4-1.4-3.8 5.2 3.8 5.2-6.4-1.2L12 22l-2.5-5.6-6.4 1.2 3.8-5.2-3.8-5.2 6.4 1.4z'],
/* the load, and the one under it */
'martyr':['M3.6 3.6h16.8v5.6H3.6z','M3.6 6.8h16.8v2.4H3.6z','M3.6 3.6h16.8v5.6H3.6zM12 10.6a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 1 0 0-4.4M6.8 20.6c0-2.8 2-4.4 5.2-4.4s5.2 1.6 5.2 4.4z'],
/* the dark glasses, indoors */
'cynic':['M3.4 9.2h7.4v3.2a3.7 3.7 0 0 1-7.4 0z','M13.2 9.2h7.4v3.2a3.7 3.7 0 0 1-7.4 0z','M3.4 9.2h7.4v3.2a3.7 3.7 0 0 1-7.4 0zM13.2 9.2h7.4v3.2a3.7 3.7 0 0 1-7.4 0zM10.8 10h2.4M8.4 18.8c2-1 4.8-1.2 7.2.2'],
/* the bar, the strings, the thing that moves */
'manipulator':['M12 13.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 1 0 0-7.2','M4.4 3.6h15.2v3H4.4z','M4.4 3.6h15.2v3H4.4zM12 13.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 1 0 0-7.2M6.6 6.6l3 7.8M17.4 6.6l-3 7.8M12 6.6v6.8'],
/* the maze with no other way in */
'overthinker':['M3.6 3.6h16.8v16.8H3.6z','M10 10h4v4h-4z','M3.6 20.4V3.6h16.8v16.8H7V7h10v10h-7v-7h4v4'],
/* out, and the door left open */
'escapist':['M3.6 3.6h9.6v16.8H3.6z','M3.6 3.6l6 2.6v16l-6-1.8z','M13.2 8V3.6H3.6v16.8h9.6V16M3.6 3.6l6 2.6v16l-6-1.8M13 12h8M18 9l3 3-3 3'],
/* the zero, struck through */
'nihilist':['M12 3.8a8.2 8.2 0 1 0 0 16.4 8.2 8.2 0 1 0 0-16.4','M6.2 17.8A8.2 8.2 0 0 1 17.8 6.2z','M12 3.8a8.2 8.2 0 1 0 0 16.4 8.2 8.2 0 1 0 0-16.4M4.4 19.6L19.6 4.4'],
/* two leaves, no frost yet */
'innocent':['M12 13C7 13 4.4 10 4.4 5 9.4 5 12 8 12 13z','M12 15.4c0-4 2.4-6.6 7.4-6.6 0 4.4-2.8 6.6-7.4 6.6z','M12 13C7 13 4.4 10 4.4 5 9.4 5 12 8 12 13zM12 15.4c0-4 2.4-6.6 7.4-6.6 0 4.4-2.8 6.6-7.4 6.6zM12 13v7.6M7.6 20.6h8.8'],
/* the line, already going down */
'pessimist':['M3 5l5.6 6.6 4-3.6L21 17v3.4H3z','M12.6 8L21 17v3.4h-8.4z','M3 5l5.6 6.6 4-3.6L21 17M21 11.8V17h-5.2M3 20.4h18'],
/* the warning, over nothing yet */
'catastrophizer':['M12 3.2l9.4 16.6H2.6z','M12 3.2l9.4 16.6H12z','M12 3.2l9.4 16.6H2.6zM12.8 8.4l-2.4 4h3.2l-2.4 4'],
/* two that hold each other in place */
'enabler':['M3 5.6h7.4v12.8H3z','M13.6 5.6H21v12.8h-7.4z','M3 5.6h7.4v12.8H3zM13.6 5.6H21v12.8h-7.4zM6.7 12h10.6M8.6 9.8L6.5 12l2.1 2.2M15.4 9.8l2.1 2.2-2.1 2.2'],
/* locked, and the key kept */
'control freak':['M5 10.6h14v9.8H5z','M5 15.4h14v5H5z','M5 10.6h14v9.8H5zM8 10.6V7.8a4 4 0 0 1 8 0v2.8M12 14v2.8'],
/* the flame others come to */
'seducer':['M12 2.8c4 4 6.4 6.8 6.4 11a6.4 6.4 0 0 1-12.8 0c0-2.6 1-4.4 2.6-6 .4 1.6 1 2.4 2 3 .4-3 1-5.4 1.8-8z','M12 20.2a3.4 3.4 0 0 1-3.4-3.4c0-2 1.6-3 3.4-5.2 1.8 2.2 3.4 3.2 3.4 5.2a3.4 3.4 0 0 1-3.4 3.4z','M12 2.8c4 4 6.4 6.8 6.4 11a6.4 6.4 0 0 1-12.8 0c0-2.6 1-4.4 2.6-6 .4 1.6 1 2.4 2 3 .4-3 1-5.4 1.8-8z'],
/* theirs, measured from yours */
'rival':['M3 11.6h7v8.8H3z','M14 5.6h7v14.8h-7z','M3 11.6h7v8.8H3zM14 5.6h7v14.8h-7zM4.6 8.2l4-4.6M5.6 3.6h3.2v3.2'],
/* the top step */
'one upper':['M3 13.6h5.6v6.8H3zM15.4 10.8H21v9.6h-5.6z','M8.6 6h6.8v14.4H8.6z','M3 13.6h5.6v6.8H3zM8.6 6h6.8v14.4H8.6zM15.4 10.8H21v9.6h-5.6zM12 9.4v4.2'],
/* the heart, with the line down it */
'heartbroken':['M12 20.4C6.4 16.8 3.2 13.6 3.2 9.6a4.6 4.6 0 0 1 8.8-2l-2 4 3.6 2.6z','M12 7.6a4.6 4.6 0 0 1 8.8 2c0 4-3.2 7.2-8.8 10.8l1.6-6.2L10 11.6z','M12 20.4C6.4 16.8 3.2 13.6 3.2 9.6a4.6 4.6 0 0 1 8.8-2 4.6 4.6 0 0 1 8.8 2c0 4-3.2 7.2-8.8 10.8zM12 7.6l-2 4 3.6 2.6-1.6 6.2'],
/* the piece that holds the two up */
'indispensable':['M5 4.4h3.4v16H5zM15.6 4.4H19v16h-3.4z','M8.4 9.6h7.2v4.4H8.4z','M5 4.4h3.4v16H5zM15.6 4.4H19v16h-3.4zM8.4 9.6h7.2v4.4H8.4z'],
/* said, with a bend in it */
'spin doctor':['M3.4 4.2h17.2v11.6h-8.2L7.8 20v-4.2H3.4z','M12 4.2h8.6v11.6H12z','M3.4 4.2h17.2v11.6h-8.2L7.8 20v-4.2H3.4zM7 11.6c1.6-3.6 3.4-3.6 5 0s3.4 0 5-3.2'],
/* aimed straight up */
'god wrestler':['M6 13.4h12l-1.6 7H7.6z','M12 13.4h6l-1.6 7H12z','M6 13.4h12l-1.6 7H7.6zM12 13.4V3.2M8.4 6.8L12 3.2l3.6 3.6M4 4.4l1.6 2M20 4.4l-1.6 2'],
/* the needle, with no north */
'lost soul':['M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2','M12 7.4l2.6 4.6L12 16.6 9.4 12z','M20.4 10A8.6 8.6 0 0 0 10 3.6M3.6 14A8.6 8.6 0 0 0 14 20.4M12 7.4l2.6 4.6L12 16.6 9.4 12z'],
/* the wheel, and no one's hands */
'hijacked':['M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2','M12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 1 0 0-5.6','M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2M12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 1 0 0-5.6M12 14.8v5.8M9.4 11l-5.6-2M14.6 11l5.6-2'],
/* the bill nobody has seen */
'entitled':['M6 3.2h12v17.6l-2.4-1.6-2.4 1.6h-2.4l-2.4-1.6L6 20.8z','M6 13h12v7.8l-2.4-1.6-2.4 1.6h-2.4l-2.4-1.6L6 20.8z','M6 3.2h12v17.6l-2.4-1.6-2.4 1.6h-2.4l-2.4-1.6L6 20.8zM9 7.4h6M9 11h6M9 15h3'],
/* one point, and nothing round it */
'fixated':['M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2','M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 1 0 0-9.2','M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 1 0 0-9.2M12 12v.1M12 1.8v3.6M12 18.6v3.6M1.8 12h3.6M18.6 12h3.6'],
/* every end of it, open */
'raw nerve':['M12 7.8a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 1 0 0-8.4','M12 7.8a4.2 4.2 0 0 1 0 8.4z','M12 7.8a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 1 0 0-8.4M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2M19.1 4.9l-2.2 2.2M7.1 16.9l-2.2 2.2'],
/* the ring, thrown to someone else */
'rescuer':['M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2','M12 3.4a8.6 8.6 0 0 1 6.1 2.5L14.5 9.5A3.6 3.6 0 0 0 12 8.4zM12 20.6a8.6 8.6 0 0 1-6.1-2.5l3.6-3.6a3.6 3.6 0 0 0 2.5 1.1z','M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2M12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 1 0 0-7.2M5.9 5.9l3.6 3.6M18.1 5.9l-3.6 3.6M5.9 18.1l3.6-3.6M18.1 18.1l-3.6-3.6'],
/* the glass, and where it got to */
'never enough':['M5.4 4h13.2l-1.8 16.4H7.2z','M6.6 15h10.8l-.6 5.4H7.2z','M5.4 4h13.2l-1.8 16.4H7.2zM6.6 15h10.8M8.6 8h2.6M8.9 11.4h1.8'],
/* the balloon, and a string to no hand */
'untethered':['M12 2.8a6 6 0 0 1 6 6c0 3.8-3 6.2-6 7.8-3-1.6-6-4-6-7.8a6 6 0 0 1 6-6z','M12 2.8a6 6 0 0 1 6 6c0 3.8-3 6.2-6 7.8z','M12 2.8a6 6 0 0 1 6 6c0 3.8-3 6.2-6 7.8-3-1.6-6-4-6-7.8a6 6 0 0 1 6-6zM12 16.6c-1.6 1.4 1.6 2.2 0 4.8'],
/* the roots, clear of the ground */
'uprooted':['M12 2.8c3.6 1.8 5.4 4.2 5.4 6.8A5.4 5.4 0 0 1 12 15a5.4 5.4 0 0 1-5.4-5.4c0-2.6 1.8-5 5.4-6.8z','M12 2.8c3.6 1.8 5.4 4.2 5.4 6.8A5.4 5.4 0 0 1 12 15z','M12 2.8c3.6 1.8 5.4 4.2 5.4 6.8A5.4 5.4 0 0 1 12 15a5.4 5.4 0 0 1-5.4-5.4c0-2.6 1.8-5 5.4-6.8zM12 9v9M12 18l-3.4 3.2M12 18l3.4 3.2M3 18h3.4M17.6 18H21']};
/* the colour of the side that is open is its own: an archetype's seat (ARCH), a saboteur's the seat its weight sits in
   (insColFor), never one gold for both. insHzFamily (ui/insharm.js) gives the three tones of that one hue */
function insPairCol(p,side){return (side==='neg'?insColFor({kind:'sab',nm:p.sab},computeSeen()):seatCol(ARCH[p.i].b))||seatCol(p.seat);}
function insPairInk(box,side){
 var c=insPairCol(INS_PAIR,side), f=insHzFamily(c)||[c,c,c]; if(!box)return;
 [['--c',c],['--cd',f[0]],['--cm',f[1]],['--cl',f[2]]].forEach(function(v){box.style.setProperty(v[0],v[1]);}); insHzTint(null,c);}
function insPairMark(p,side){
 var a=PAIR_ART[side==='neg'?p.key:p.nm]; if(!a)return '';
 return '<svg class="ins2-art" viewBox="0 0 24 24" aria-hidden="true"><path d="'+a[0]+'"/><path d="'+a[1]+'"/><path d="'+a[2]+'"/></svg>';}
var INS_SIDE='pos';
function insPairOf(sel,r,ctx){
 if(!sel||(sel.kind!=='sab'&&sel.kind!=='arch')||(ctx&&ctx.safe)||!r)return null;
 var arch=sel.kind==='arch', best=null;
 ARCH18.forEach(function(row){
  var nm=row[0]==='Outlaw'?'Rebel':row[0], key=KB_KEY(row[1]);
  if(arch?nm!==sel.nm:key!==KB_KEY(sel.nm))return;
  var o=arch?(r.sabs||[]).filter(function(x){return KB_KEY(x.nm)===key;})[0]:insFind(r,'sab',sel.nm); if(!o)return;
  var i=ARCH.map(function(a){return a.nm;}).indexOf(nm); if(i<0)return;
  var ex=archExpr(i);
  if(!best||(typeof ex==='number'&&!(best.ex>=ex)))best={i:i,nm:nm,key:key,sab:o.nm,w:o.w,seat:row[2],ex:ex};});
 if(!best)return insSoloOf(sel,r);
 if(!SEAQ_SAY.arch[best.nm]||!SEAQ_SAY.sab[best.key])return null;
 best.own=insPairOwn(best.sab,r);
 var w=typeof best.w==='number'?best.w/10:NaN;
 best.lean=isFinite(w)&&typeof best.ex==='number'&&isFinite(best.ex)&&w+best.ex>0?w/(w+best.ex):null;
 return best;}
/* ONE ON ITS OWN, 25 December: a saboteur no archetype pairs with, a good thing run long, or an archetype whose saboteur is not
   running, in the same panel and the same voice, with no tabs and no lean because there is no other side to turn to. Before this
   it read "This is a picture, not your own days yet. A release is available for it. Leaving it costs nothing." */
function insSoloOf(sel,r){
 if(sel.kind==='arch'){var i=ARCH.map(function(a){return a.nm;}).indexOf(sel.nm);
  return i>=0&&SEAQ_SAY.arch[sel.nm]?{solo:'pos',i:i,nm:sel.nm,seat:ARCH[i].b,own:'',lean:null}:null;}
 var o=insFind(r,'sab',sel.nm); if(!o)return null;
 var key=KB_KEY(insBase(o)), f=o.over?insFets(o).filter(function(c){return (S.replace[c.nm]||0)>0;})[0]:null;
 var say=o.over?f&&SEAQ_SAY.long[f.nm]:SEAQ_SAY.sab[key]; if(!say)return null;
 return {solo:'neg',sab:o.nm,label:insBase(o),kd:o.over?'Saboteur, overshot':'Saboteur',key:key,say:say,own:insPairOwn(o.nm,r),lean:null};}
function insPairSide(p){return p.solo||INS_SIDE;}
/* the person's own entry, where one is linked to this saboteur, on the page and never in the voice */
function insPairOwn(nm,r){
 var ev=insEvFor(insCtx(),r,insOwnIds({kind:'sab',nm:nm},r)); return ev&&ev.length?insEvQuote(ev[0]).text:'';}
/* the open side's words, the lead first, the question last: what the panel draws is what the voice says (ui/stksay.js) */
function insPairWords(p,side){return (side==='neg'?p.say||SEAQ_SAY.sab[p.key]:SEAQ_SAY.arch[p.nm]).slice();}
function insPairText(p,side){
 var w=insPairWords(p,side);
 return (side==='neg'&&p.own?'<p class="ins2-own">'+esc(p.own)+'</p>':'')
  +w.map(function(t,i){return '<p'+(i===0?' class="ins2-lead"':i===w.length-1?' class="ins2-ask"':'')+'>'+esc(t)+'</p>';}).join('');}
/* the one that is open: its mark, its name, and for a saboteur whose name it is */
function insPairHead(p,side){
 var neg=side==='neg', nm=neg?p.label||p.sab:p.nm, from=neg?sabFrom(nm):'';
 return insPairMark(p,side)+'<span class="ins2-nm">'+(p.solo?'<small class="ins2-kd">'+(neg?p.kd:'Archetype')+'</small>':'')+esc(nm)+'</span>'
  +(from?'<b class="ins-from'+(from.charAt(0)==='P'?' pi':'')+'">'+esc(from)+'</b>':'');}
/* the open side as one page of the voice's own shape, or null where the panel pages a reading */
function insPairPages(sel,r){
 var p=insPairOf(sel,r,insCtx()); if(!p)return null;
 return [{reg:'pair',paras:[{h:'',segs:[{text:insPairWords(p,insPairSide(p)).join(' '),speak:true}]}]}];}
var INS_PAIR=null;
function insPairHtml(p){
 INS_PAIR=p;
 /* TABS, 25 December, owner: "where it says like Warrior and Micromanager also in the Insight panel? That feels like it's a lot ...
    what if those were tabs? One was an archetype tab, one was a saboteur tab." One name on the panel at a time */
 var btn=function(side,kind){
  return '<button type="button" class="ins2-tab ins2-'+side+'" data-side="'+side+'" aria-pressed="'+(INS_SIDE===side)+'" aria-controls="ins2txt">'+kind+'</button>';};
 var bar='';
 if(p.lean!==null){
  var m=p.lean*100, toward=m>50?p.sab:m<50?p.nm:'';
  bar='<div class="ins2-lean" role="img" aria-label="'+esc(toward?'Leans toward '+toward:'Even between '+p.nm+' and '+p.sab)+'"><i class="ins2-trk"></i>'
   +'<i class="ins2-fill" style="left:'+Math.min(50,m)+'%;width:'+Math.abs(m-50)+'%"></i><i class="ins2-mid"></i><i class="ins2-mk" style="left:'+m+'%"></i></div>';}
 var sd=insPairSide(p), c=insPairCol(p,sd), f=insHzFamily(c)||[c,c,c];
 return '<div class="ins2" style="--c:'+c+';--cd:'+f[0]+';--cm:'+f[1]+';--cl:'+f[2]+'">'+(p.solo?'':'<div class="ins2-pair">'
  +btn('pos','Archetype')+btn('neg','Saboteur')+'</div>')+bar
  +'<div class="ins2-hd">'+insPairHead(p,sd)+'</div>'
  +'<div class="ins2-txt" id="ins2txt" aria-live="polite">'+insPairText(p,sd)+'</div></div>';}
function insPairOpen(side){
 var box=document.querySelector('#insight .ins2'); if(!box||!INS_PAIR||side===INS_SIDE)return;
 INS_SIDE=side; insPairInk(box,side);
 box.querySelectorAll('button[data-side]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-side')===side));});
 var t=box.querySelector('.ins2-txt'); t.innerHTML=insPairText(INS_PAIR,side); box.querySelector('.ins2-hd').innerHTML=insPairHead(INS_PAIR,side);
 t.classList.remove('ins2-in'); void t.offsetWidth; t.classList.add('ins2-in');}
document.addEventListener('click',function(e){
 var b=e.target&&e.target.closest&&e.target.closest('#insight .ins2 button[data-side]');
 if(b)insPairOpen(b.getAttribute('data-side'));});

function railInsight(r){
 var host=document.getElementById('insight'); if(!host)return;
 /* Revoke the old voice session before the rail paints a new selection. */
 if(typeof fieldSayHold==='function')fieldSayHold();
 /* the talk ring's words follow the page it is on (ui/stksay.js) */
 if(typeof fieldSayHelloPaint==='function')fieldSayHelloPaint();
 if(typeof seaqIconPaint==='function')seaqIconPaint();
 var slot=document.getElementById('insaudio');
 /* ON THE JOURNAL THE PANEL SUMS UP THE CONVERSATION, and only that, 1
    December (stConvSumHtml, ui/storyui.js, has his words). No selection is
    read here, so nothing here says Nothing selected, and the Chain under it
    stands down too (railChain, ui/inforail.js) */
 if(typeof TAB!=='undefined'&&S.tab===TAB.STORY&&typeof stConvSumHtml==='function'){
  INS_OUT=null; INS_KEY=''; host.innerHTML=stConvSumHtml(); if(slot)slot.innerHTML='';
  /* no focus is read here, but a profile switched on the Journal still
     changes whose field the hum plays (insHarmReread, ui/insharm.js) */
  if(typeof insHarmReread==='function'&&typeof INSH!=='undefined'&&INSH.seen)insHarmReread(r||computeSeen());
  var none=document.getElementById('insnone'); if(none)none.onclick=stType; return;}
 /* ON THE COMPASS THE PANEL IS THE STATION, the approved comp (round 3): the
    Field's plate with the selected station in it, painted by csPaint
    (ui/cone.js), which also tells the hum which seat it stands at. It gives
    the panel back, false, while a card the board opened is the reading. */
 if(typeof TAB!=='undefined'&&S.tab===TAB.COMPASS&&typeof csPaint==='function'&&csPaint(r)){
  INS_OUT=null; INS_KEY=''; if(slot)slot.innerHTML=''; return;}
 /* ON THE AVATAR'S BECOMING VIEW THE PANEL IS SOURCE AI'S QUESTION, AVF-S3a,
    11 December, the Journal's pattern above: the corner that stood in the
    middle of the work row moved here, and avAiPaint (ui/avatarui.js) owns
    what it writes. Every other Avatar view reads a selection as before. */
 if(typeof TAB!=='undefined'&&S.tab===TAB.INTAKE&&typeof avAiPaint==='function'&&avAiPaint()){
  INS_OUT=null; INS_KEY=''; if(slot)slot.innerHTML=''; return;}
 r=r||computeSeen();
 INS_OUT=null;
 /* a record nobody has read says nothing here: the doors are the one thing
    that speaks (#start), and a zero nobody entered is not a reading */
 if(r.unread){INS_KEY=''; INS_HIST=[]; insFollow(null,r); host.innerHTML=''; if(slot)slot.innerHTML=''; return;}
 var sel=insSelNow();
 /* a selection that was put down and picked up again is a new selection, so it
    starts on its first page: the key is forgotten whenever nothing is read */
 if(!sel){INS_KEY=''; INS_HIST=[]; insFollow(null,r); host.innerHTML=''; if(slot)slot.innerHTML=''; return;}
 var ctx=insCtx();
 var out=insightRead(sel,r,insGraph(),ctx);
 if(!out.ok){INS_KEY=''; INS_HIST=[]; insFollow(null,r); host.innerHTML=''; if(slot)slot.innerHTML=''; return;}
 if(out.id.key!==INS_KEY){INS_SIDE='pos'; INS_KEY=out.id.key; INS_PAGE=0; INS_SUB=0; if(!INS_GO)INS_HIST=[];}
 if(INS_PAGE>=out.pages.length)INS_PAGE=0;
 var pages=insPagesOf(out); out.pages=pages; INS_OUT=out;
 insFollow(sel,r);
 (INS_SEEN[INS_KEY]=INS_SEEN[INS_KEY]||{})[INS_PAGE]=1;
 /* THE RECEIPT. A mask or an archetype reached here from its own cell on the
    squarified treemap, round <ana-squarified-treemap>, his words on Mockup
    C: "receipts" cross-linking the reading back to the cell it is about.
    data-src carries the same key format the treemap cell wears
    (data-lens + ':' + data-nm), so ui/analytics.js's hover/focus delegate
    can light the two together without this file knowing a treemap exists.
    Harmless on every other kind of selection: the key is simply never
    matched there. */
 var srcKey=(sel.kind==='mask'||sel.kind==='dom'||sel.kind==='arch')?sel.kind+':'+sel.nm:'';
 var srcAttr=srcKey?' data-src="'+esc(srcKey)+'"':'';
 /* a paired saboteur draws both charges and no paged reading, so no screens and no pager */
 var pair=insPairOf(sel,r,ctx);
 if(pair){
  /* the same selection repainted keeps the side the person opened; a new one has INS_SIDE reset above */
  var held=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#insight .ins2 button[data-side]');
  held=held&&held.getAttribute('data-side');
  host.innerHTML=insBackHtml(r)+insPairHtml(pair);
  /* one on its own has no tabs to hand the cursor back to */
  var back=held&&host.querySelector('.ins2 button[data-side="'+held+'"]'); if(back)back.focus({preventScroll:true});
  INS_SUBS=[]; INS_SCRS=[]; INS_FLAT=[]; insPagerPut();
  if(slot)slot.innerHTML=insightAudioSlot(out,r); return;}
 host.innerHTML=insBackHtml(r)+insIdHtml(sel,r,out,srcAttr)
  +'<div class="ins-rd" id="insrd" tabindex="0" role="group" aria-roledescription="carousel"'
   +' aria-label="Source AI\'s reading of '+esc(out.id.title)+'">'+insPagesHtml(pages)+'</div><div class="ins-pgw" id="inspgw"></div>';
 /* fit the registers to the screen, then set the track where the reader is,
    with no slide: a render is not a movement */
 /* the name is fitted first: a name that breaks onto a second line takes
    eight pixels from the screen under it, and screens filled before that
    ran past their foot by exactly that much (measured on Angela, Crown
    Mourner overshot plus Heart Mourner overshot, 518 in a 510 screen) */
 insFit(); INS_SUBS=[]; INS_SCRS=[]; insFlatten(); insPaginate(); insTrack(false); insPagerPut();
 if(slot)slot.innerHTML=insightAudioSlot(out,r);}
/* THE HOOK THE SOUND BUILT ON, 4 December. insHarmFollow(sel,r) is told when
   the focused selection changes, and when it clears (sel null: idle), and at
   no other time: not on a page, a continuation screen, a mark for release or
   any render that leaves the focus where it was. The first call after a load
   is the first idle or the first selection. The Journal does not call, since
   it reads no selection there and leaves the focus where it stands. Whoever
   implements it owns it; this file only says when. */
function insFollow(sel,r){
 var k=sel?insSelKey(sel):'';
 /* A TAB CHANGE IS ITS OWN BOUNDARY, 7 December, his words: "if I click off
    the field page to the body page, the audio should stop... and pick up on
    the body page." Before this, a tab change with the same focus key (the
    common case: nothing picked on either page, or the same pattern picked
    on both) fell into the branch below and only re-read the reading in
    place, so two different pages of the same person's same field crossfade
    silently into no audible change at all -- correct for "the reading did
    not move," wrong for "I left the page." So the tab is checked first and
    stop-and-restart, never a crossfade, on whichever branch follows: a hard
    insHarmQuiet() first, since the old page's voices belong to a page that
    is gone, then the normal follow/reread onto the new page's own reading. */
 var tab=typeof S!=='undefined'?S.tab:null, tabChanged=INS_FTAB!==null&&tab!==INS_FTAB;
 INS_FTAB=tab;
 if(tabChanged&&typeof insHarmQuiet==='function')insHarmQuiet();
 /* the focus stayed but the reading under it may not have: a profile switch
    with nothing picked keeps k at '' (insHarmReread, ui/insharm.js) */
 if(k===INS_FKEY&&!tabChanged){if(typeof insHarmReread==='function')insHarmReread(r); return;}
 INS_FKEY=k;
 if(typeof insHarmFollow==='function')insHarmFollow(sel,r);
 /* THE FIELD ECHO, EXPERIMENT ONLY (R28, R35, 4 December brief): told on the
    same change and at no other time, the same rule as the sound hook just
    above. ui/map.js owns what it draws with it; this file only says when. */
 if(typeof insFieldEchoFollow==='function')insFieldEchoFollow(sel,r);}

/* ---------- the pager, under Release at the foot of the Chain ---------- */
/* back, one ring a register on one line, forward. Each ring is a 44 pixel
   target and names its register on hover, tap and focus; a ring already read
   is drawn in the accent's tint and the one on screen in the accent, wider,
   and none is ever filled. Drawn by railChain (ui/inforail.js), painted here,
   so paging never rebuilds the Chain. */
/* A DOT SAYS WHAT ITS SCREEN HOLDS: each register on it by name, with its
   part when it runs over more than one screen, and on hover each one's own
   meaning from the glossary, as the register rings did. */
function insScrWords(k){
 var seen={}, nm=[], tip=[]; (INS_SCRS[k]||[]).forEach(function(p){if(seen[p.reg])return; seen[p.reg]=1;
  var pg=INS_OUT.pages[p.reg], pw=insPartWord(p.reg,p.sub);
  nm.push(insRegName(pg)+(pw?', '+pw:'')); tip.push(insRegTip(pg)+(pw?' '+insCap1(pw)+'.':''));});
 return {nm:nm.join(', '),tip:tip.join(' ')};}
function insPagerPut(){
 var w=document.getElementById('inspgw'); if(!w)return;
 w.innerHTML=insPagerHtml(); insPagerPaint();}
function insPagerHtml(){
 var out=INS_OUT; if(!out||INS_FLAT.length<2)return '';
 return '<div class="ins-pager" role="group" aria-label="Pages of this reading">'
  +'<button type="button" class="ins-pb" data-dir="-1">'+svgI(INS_BACK)+'</button>'
  +'<div class="ins-trk">'+INS_FLAT.map(function(t,k){var w=insScrWords(k);
    return '<button type="button" class="ins-dot" data-fp="'+k+'" aria-label="'+esc('Page '+(k+1)+' of '+INS_FLAT.length+', '+w.nm)+'"'
     +' data-tip-k="'+esc(w.nm)+'" data-tip="'+esc(w.tip)+'"><i></i></button>';}).join('')+'</div>'
  +'<button type="button" class="ins-pb" data-dir="1">'+svgI(INS_FWD)+'</button></div>';}
/* THE POSITION, SAID HONESTLY. A register that took more than one screen at
   this width draws a pip a screen under its ring, the one on screen wider;
   a register on one screen draws none. The pips are rings too. The same
   position is on the ring's hover and tap, and on a screen reader's label
   for back and forward, so nothing rides on the drawing alone. */
function insPartWord(reg,sub){
 var n=INS_SUBS[reg]||1; return n>1?'part '+(sub+1)+' of '+n:'';}
function insPagerPaint(){
 var pg=document.querySelector('.ins-pager'); if(!pg||!INS_OUT)return;
 var L=INS_FLAT.length, f=insFlatAt(INS_PAGE,INS_SUB), n=INS_PAGE, seen=INS_SEEN[INS_KEY]||{};
 pg.querySelectorAll('.ins-pb').forEach(function(b){
  var d=+b.getAttribute('data-dir'), to=f+d, word=d<0?'Back':'Forward';
  if(to<0||to>=L){b.setAttribute('aria-disabled','true'); b.removeAttribute('data-go');
   b.setAttribute('aria-label',word+', none'); b.setAttribute('data-tip-k',word); b.setAttribute('data-tip','This is the '+(d<0?'first':'last')+' page.'); return;}
  var t=INS_FLAT[to], nm=insRegName(INS_OUT.pages[t.reg]), part=insPartWord(t.reg,t.sub);
  b.removeAttribute('aria-disabled'); b.setAttribute('data-go',to);
  b.setAttribute('aria-label',word+', '+nm+(part?', '+part:'')); b.setAttribute('data-tip-k',word);
  b.setAttribute('data-tip',INS_OUT.pages[t.reg].tip+'.'+(part?' '+insCap1(part)+'.':''));});
 pg.querySelectorAll('.ins-dot').forEach(function(d){var k=+d.getAttribute('data-fp');
  if(k===f)d.setAttribute('aria-current','true'); else d.removeAttribute('aria-current');});}
/* the screen shown, lit, slid to, and the pager told. Nothing is rebuilt.
   slide is false for a build of the track, true for a press. */
function insSync(n,sub){
 INS_PAGE=n; INS_SUB=sub||0; (INS_SEEN[INS_KEY]=INS_SEEN[INS_KEY]||{})[n]=1;
 insTrack(true); insPagerPaint();}
/* A PAGE PRESS GOES TO THE REGISTER'S FIRST SCREEN. The voice, the rings and
   the arrow keys of a register all come through here; back and forward step
   the flat list of screens (insGo) so a continuation is reached by the same
   control and never by a scroll. */
function insPage(n){
 if(!INS_OUT)return;
 insSync(Math.max(0,Math.min(INS_OUT.pages.length-1,n)),0);}
function insGo(fp){
 if(!INS_OUT||!INS_FLAT.length)return;
 var t=INS_FLAT[Math.max(0,Math.min(INS_FLAT.length-1,fp))]; insSync(t.reg,t.sub);}
function insLat(d){insGo(insFlatAt(INS_PAGE,INS_SUB)+d);}
/* a new width or height is a new screen, so the registers are fitted again and
   the reader is kept where they were, if that screen still exists */
function insRefit(){
 var tr=document.querySelector('#insrd .ins-pgs'); if(!tr||!INS_OUT)return;
 var reg=INS_PAGE, sub=INS_SUB;
 tr.outerHTML=insPagesHtml(INS_OUT.pages);
 INS_SUBS=[]; INS_SCRS=[]; insFlatten(); insPaginate();
 INS_PAGE=reg; INS_SUB=sub; if(INS_PAGE>=INS_OUT.pages.length)INS_PAGE=0; if(INS_SUB>=(INS_SUBS[INS_PAGE]||1))INS_SUB=0;
 insTrack(false); insPagerPut();}
var INS_RZ=0;
addEventListener('resize',function(){
 insFit();
 if(!INS_OUT)return;
 clearTimeout(INS_RZ); INS_RZ=setTimeout(insRefit,150);});

/* ============================================================
   THE STACK, UNNESTED
   ============================================================ */
/* the lineage of the selection: itself, everything above it, everything below
   it and the child emotions under it. null when nothing in the stack is
   selected, so nothing is dimmed and nothing wears the selected look. */
function stkLineage(sel,r){
 if(!sel)return null;
 var L={};
 if(INS_LIST[sel.kind]){
  var o=insFind(r,sel.kind,sel.nm); if(!o)return null;
  L[o.kind+':'+o.nm]=1;
  var up=o; while((up=insUp(up,r)))L[up.kind+':'+up.nm]=1;
  (function down(x){(x.parts||[]).forEach(function(c){L[c.kind+':'+c.nm]=1; down(c);});})(o);
  insFets(o).forEach(function(c){L['fet:'+c.nm]=1;});
  return L;}
 if(sel.kind==='fet'){
  L['fet:'+sel.nm]=1;
  (r.sabs||[]).forEach(function(s){if(leaves(s).some(function(n){return n.cf===sel.nm;}))L['sab:'+s.nm]=1;});
  return L;}
 if(sel.kind==='addr'){
  var n=BY[sel.i]; if(!n)return null;
  if(n.cf)L['fet:'+n.cf]=1;
  L['amp:'+n.i]=1;
  (r.sabs||[]).forEach(function(s){if(leaves(s).some(function(m){return m.i===n.i;}))L['sab:'+s.nm]=1;});
  return L;}
 return null;}
/* ============================================================
   THE FIELD ECHO, EXPERIMENT ONLY, 4 December (R28, R35 of the owner's
   Insight Panel brief, docs/briefs/insight-panel-v2-2026-12-04.md): a faint
   ring on every bead the Field tab's own default view draws (ui/wheel.js,
   the view fviewOn() leaves off, which is what the Field tab opens on) that
   stands in the Insight panel's own current lineage, exactly what
   stkLineage already resolves for the Chain above: the thing itself, its
   ancestors, its descendants and its fetters. Reused rather than invented,
   so the echo never shows a relationship the Chain itself would not also
   show. FIELD_ECHO is that same lineage map, 'kind:nm' keys, the same
   format wheel.js's own beads carry as o.kind and o.nm.
   Told from insFollow, exactly when insHarmFollow is: never on a page
   turn, a mark for release, or a render that leaves the focus where it
   stood. Off by default; ?fecho=1 (ui/ui.js) turns it on. DRAW_SIG is
   wheel.js's own redraw cache key; clearing it is the one safe way to tell
   a file loaded earlier in MANIFEST to draw again without this file
   reaching into its draw loop. The alternate Field sub-view, ringsDraw in
   ui/rings.js, is not wired: a named limit, not a silent gap. */
var FIELD_ECHO=null;
function insFieldEchoFollow(sel,r){
 FIELD_ECHO=sel?stkLineage(sel,r):null;
 if(typeof DRAW_SIG!=='undefined')DRAW_SIG=null;}
function fechoOn(){try{return document.body.classList.contains('fecho');}catch(e){return false;}}

/* ============================================================
   THE PRESSES. One delegated handler, because the rail is rebuilt on every
   render and a listener a row is a leak with a name.
   ============================================================ */
function insRefresh(){
 var r=computeSeen(); railInsight(r); if(typeof railChain==='function')railChain(r);
 if(typeof rbPairs==='function')rbPairs();}
document.addEventListener('click',function(e){
 var t=e.target; if(!t||!t.closest)return;
 var bk=t.closest('.ins-bk'); if(bk){insBack(); return;}
 var mk=t.closest('.ich-mk[data-mk]'); if(mk){insMarkToggle(mk.getAttribute('data-mk')); return;}
 var dfp=t.closest('.ins-dot[data-fp]');
 if(dfp){insGo(+dfp.getAttribute('data-fp')); return;}
 var dot=t.closest('.ins-dot[data-pg]');
 if(dot){insPage(+dot.getAttribute('data-pg')); return;}
 var pb=t.closest('.ins-pb');
 if(pb){if(pb.hasAttribute('data-go'))insGo(+pb.getAttribute('data-go')); return;}
 if(t.closest('#bRel')){insRelOpen(insSelNow()); return;}},false);
/* arrow keys page the reading when it has the focus */
document.addEventListener('keydown',function(e){
 var rd=e.target&&e.target.closest?e.target.closest('#insrd'):null;
 if(!rd||!INS_OUT)return;
 if(e.key==='ArrowRight'){e.preventDefault(); insLat(1);}
 else if(e.key==='ArrowLeft'){e.preventDefault(); insLat(-1);}});
/* a swipe across the reading pages it, the main gesture on a phone */
(function(){
 var X=null, Y=null;
 document.addEventListener('pointerdown',function(e){
  var rd=e.target&&e.target.closest?e.target.closest('#insrd'):null;
  if(!rd){X=null; return;} X=e.clientX; Y=e.clientY;},true);
 document.addEventListener('pointerup',function(e){
  if(X===null||!INS_OUT)return;
  var dx=e.clientX-X, dy=e.clientY-Y; X=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>2*Math.abs(dy))insLat(dx<0?1:-1);},true);
 document.addEventListener('pointercancel',function(){X=null;},true);})();
