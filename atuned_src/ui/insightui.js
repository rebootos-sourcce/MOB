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
 return null;}
/* what the engine is told that only the host knows */
function insCtx(){
 var rel={};
 try{((CURP&&CURP.meter&&CURP.meter.unique)||[]).forEach(function(k){rel[String(k).split(':')[0]]=true;});}catch(e){}
 var from='default';
 try{from=(CURP&&CURP.soul&&CURP.soul.from)||'default';}catch(e){}
 return {safe:(typeof stSafe==='function')&&!!stSafe(), released:rel,
  rank:(typeof avRank==='function')?avRank:null, soulFrom:from};}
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
 var r=computeSeen(), x=insightCanRelease(sel,r);
 if(!x.ok){var say=insWhySay(x.why); if(say)status(say,'warn'); return false;}
 IMP_PICK={}; x.ids.forEach(function(i){IMP_PICK[i]=1;});
 setTab(TAB.IMPRINTS); render();
 if(typeof stRelPanel==='function')stRelPanel();
 return true;}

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
/* NOTHING SELECTED IS A MARK, NOT TWO PRINTED SENTENCES, Imprints pass, 4
   December. On the Imprints page the rail said "Nothing selected. Pick an
   address, a pattern or a row below to read it here." in the Insight display
   and the same two sentences again in Selection under it, so the first thing
   the rail offered a person was four lines about itself. The display holds an
   empty halo now (GL_HALO, ui/component.js: a ring with nothing in it), and
   the two sentences are its tooltip, reached on hover, tap and focus. It is
   still the empty state, declared as one (data-say), and it still has no
   press: outside the Journal, whose own #insnone button opens typing
   (stConvSumHtml, ui/storyui.js), this block was never a control, and making
   it one now would be behaviour nobody asked for. */
function insNoneHtml(){
 return '<div class="ins-none ins-nil" data-say="empty" tabindex="0" role="img" aria-label="Nothing selected"'
  +' data-tip-k="Nothing selected" data-tip="Pick an address, a pattern or a row below to read it here.">'
  +'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+GL_HALO+'"/></svg></div>';}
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
function insRegName(pg){return INS_REG_NAME[INS_REG.indexOf(pg.reg)]||pg.reg;}
/* THE FIRST REGISTER CARRIES WHAT THE SELECTION IS MADE OF. The sentence is
   moved, not written: it is the engine's own "It joins ..." segment, taken
   off the mechanic page, so What it is never stands as one line in a 600
   pixel screen. A copy, because insightRead's pages are also what the voice
   reads, and the move is the screen's. */
function insPagesOf(out){
 var pages=out.pages.map(function(pg){return {reg:pg.reg,aria:pg.aria,tip:pg.tip,
  paras:pg.paras.map(function(p){return {h:p.h,segs:p.segs.slice()};})};});
 var w=pages.filter(function(p){return p.reg==='what';})[0], m=pages.filter(function(p){return p.reg==='mechanic';})[0];
 if(w&&m&&w.paras[0])m.paras.forEach(function(p){
  for(var i=0;i<p.segs.length;i++)if(/^It joins /.test(p.segs[i].text)){w.paras[0].segs.push(p.segs[i]); p.segs.splice(i,1); break;}});
 return pages;}
/* a register: Source AI's mark and the register's name, then its words. The
   page's own heading replaces the bold label each paragraph opened on, which
   said the same name a second time. */
function insPagesHtml(pages){
 return '<div class="ins-pgs">'+pages.map(function(pg,i){
  var nm=insRegName(pg);
  return '<section class="ins-pg" data-pg="'+i+'" data-reg="'+esc(pg.reg||'')+'"'+(i===INS_PAGE?' data-on="1"':'')+'>'
   +'<div class="ins-rg">'+srcMark()+'<span class="ins-rn" tabindex="0" data-tip-k="'+esc(nm)+'" data-tip="'+esc(pg.tip+'.')+'">'+esc(nm)+'</span></div>'
   +pg.paras.map(function(p){return insParaOk({segs:p.segs})?'<p class="ins-p src-ai">'+p.segs.map(insSegHtml).join(' ')+'</p>':'';}).join('')
   +'</section>';}).join('')+'</div>';}
/* THE HEADER, ONE LINE: the ring, the name, the percent. The kind rides on
   the ring, a 44 pixel target round a 24 pixel ring, with the glossary's
   meaning on hover, tap and focus. An overshot pattern says what overshot
   means after what its kind means. */
function insIdHtml(sel,r,out,srcAttr){
 var col=insColFor(sel,r), kw=out.id.kindWord||'';
 var fig=out.id.fig&&out.id.fig!==PCT_DASH?'<span class="ins-fg">'+esc(out.id.fig)+'</span>':'';
 var say='';
 try{say=unpackOf(kw.split(',')[0].toLowerCase())||''; if(/overshot/i.test(kw)){var o2=unpackOf('overshot'); if(o2)say+=' '+o2;}}catch(e){}
 return '<div class="ins-id" style="--c:'+col+'">'
  +'<span class="ins-rk" tabindex="0" role="img" aria-label="'+esc(kw)+'"'+(say?' data-tip-k="'+esc(kw)+'" data-tip="'+esc(say)+'"':'')+'>'
  +'<span class="ins-ring" aria-hidden="true">'+svgI('<path d="'+insGlyphFor(sel)+'"/>')+'</span></span>'
  +'<span class="ins-idt"'+srcAttr+' style="--lc:'+col+'"><span class="ins-nm">'+esc(out.id.title)+'</span></span>'+fig+'</div>';}
/* the name holds one line from 16 down to the 14 pixel floor, then breaks
   once, balanced. Measured on a rail that is drawn: a hidden rail measures
   nothing, and the next render, which every tab change is, fits it then. */
function insFit(){
 var el=document.querySelector('#insight .ins-nm'); if(!el||!el.clientWidth)return;
 el.classList.remove('ins-wrap');
 for(var z=16;z>=14;z-=0.5){el.style.fontSize=z+'px'; if(el.scrollWidth<=el.clientWidth+0.5)return;}
 el.style.fontSize='14px'; el.classList.add('ins-wrap');}
/* the screen says there is more below its edge by drawing it, a fade at the
   foot, and stops saying so at the end */
function insMore(){
 var rd=document.getElementById('insrd'), ins=document.getElementById('insight'); if(!rd||!ins)return;
 ins.classList.toggle('more',rd.scrollHeight-rd.clientHeight-rd.scrollTop>4);}
/* A RENDER REBUILDS THE SCREEN, and render runs on every press anywhere, so
   the place a person had read down to is kept for the same selection */
var INS_TOP={key:'',top:0};
function insKeep(){var rd=document.getElementById('insrd'); if(rd&&INS_TOP.key===INS_KEY&&INS_TOP.top)rd.scrollTop=INS_TOP.top;}

function railInsight(r){
 var host=document.getElementById('insight'); if(!host)return;
 /* Revoke the old voice session before the rail paints a new selection. */
 if(typeof fieldSayHold==='function')fieldSayHold();
 /* the talk ring's words follow the page it is on (ui/stksay.js) */
 if(typeof fieldSayHelloPaint==='function')fieldSayHelloPaint();
 var slot=document.getElementById('insaudio');
 /* ON THE JOURNAL THE PANEL SUMS UP THE CONVERSATION, and only that, 1
    December (stConvSumHtml, ui/storyui.js, has his words). No selection is
    read here, so nothing here says Nothing selected, and the Chain under it
    stands down too (railChain, ui/inforail.js) */
 if(typeof TAB!=='undefined'&&S.tab===TAB.STORY&&typeof stConvSumHtml==='function'){
  INS_OUT=null; INS_KEY=''; host.innerHTML=stConvSumHtml(); if(slot)slot.innerHTML='';
  var none=document.getElementById('insnone'); if(none)none.onclick=stType; return;}
 r=r||computeSeen();
 INS_OUT=null;
 /* a record nobody has read says nothing here: the doors are the one thing
    that speaks (#start), and a zero nobody entered is not a reading */
 if(r.unread){INS_KEY=''; host.innerHTML=''; if(slot)slot.innerHTML=''; return;}
 var sel=insSelNow();
 /* a selection that was put down and picked up again is a new selection, so it
    starts on its first page: the key is forgotten whenever nothing is read */
 if(!sel){INS_KEY=''; host.innerHTML=insNoneHtml(); if(slot)slot.innerHTML=''; return;}
 var ctx=insCtx();
 var out=insightRead(sel,r,insGraph(),ctx);
 if(!out.ok){INS_KEY=''; host.innerHTML=insNoneHtml(); if(slot)slot.innerHTML=''; return;}
 if(out.id.key!==INS_KEY){INS_KEY=out.id.key; INS_PAGE=0;}
 if(INS_PAGE>=out.pages.length)INS_PAGE=0;
 var pages=insPagesOf(out); out.pages=pages; INS_OUT=out;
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
 host.innerHTML=insIdHtml(sel,r,out,srcAttr)
  +'<div class="ins-rd" id="insrd" tabindex="0" role="group" aria-roledescription="carousel"'
   +' aria-label="Source AI\'s reading of '+esc(out.id.title)+'">'+insPagesHtml(pages)+'</div>';
 insKeep(); insFit(); insMore();
 if(slot)slot.innerHTML=insightAudioSlot(out,r);}

/* ---------- the pager, under Release at the foot of the Chain ---------- */
/* back, one ring a register on one line, forward. Each ring is a 44 pixel
   target and names its register on hover, tap and focus; a ring already read
   is drawn in the accent's tint and the one on screen in the accent, wider,
   and none is ever filled. Drawn by railChain (ui/inforail.js), painted here,
   so paging never rebuilds the Chain. */
function insPagerHtml(){
 var out=INS_OUT; if(!out||out.pages.length<2)return '';
 return '<div class="ins-pager" role="group" aria-label="Pages of this reading">'
  +'<button type="button" class="ins-pb" data-dir="-1">'+svgI(INS_BACK)+'</button>'
  +'<div class="ins-trk">'+out.pages.map(function(pg,i){var nm=insRegName(pg);
    return '<button type="button" class="ins-dot" data-pg="'+i+'" aria-label="'+esc(pg.aria)+'"'
     +' data-tip-k="'+esc(nm)+'" data-tip="'+esc(pg.tip+'.')+'"><i></i></button>';}).join('')+'</div>'
  +'<button type="button" class="ins-pb" data-dir="1">'+svgI(INS_FWD)+'</button></div>';}
function insPagerPaint(){
 var pg=document.querySelector('.ins-pager'); if(!pg||!INS_OUT)return;
 var L=INS_OUT.pages.length, n=INS_PAGE, seen=INS_SEEN[INS_KEY]||{};
 pg.querySelectorAll('.ins-pb').forEach(function(b){
  var d=+b.getAttribute('data-dir'), to=n+d, word=d<0?'Back':'Forward';
  if(to<0||to>=L){b.setAttribute('aria-disabled','true'); b.removeAttribute('data-go');
   b.setAttribute('aria-label',word+', none'); b.setAttribute('data-tip-k',word); b.setAttribute('data-tip','This is the '+(d<0?'first':'last')+' page.'); return;}
  var nm=insRegName(INS_OUT.pages[to]);
  b.removeAttribute('aria-disabled'); b.setAttribute('data-go',to);
  b.setAttribute('aria-label',word+', '+nm); b.setAttribute('data-tip-k',word); b.setAttribute('data-tip',INS_OUT.pages[to].tip+'.');});
 pg.querySelectorAll('.ins-dot').forEach(function(d){var i=+d.getAttribute('data-pg');
  if(i===n)d.setAttribute('aria-current','true'); else d.removeAttribute('aria-current');
  d.classList.toggle('seen',!!seen[i]&&i!==n);});}
/* the register on screen, lit, and the pager told. Nothing is rebuilt. */
function insSync(n){
 INS_PAGE=n; (INS_SEEN[INS_KEY]=INS_SEEN[INS_KEY]||{})[n]=1;
 document.querySelectorAll('#insight .ins-pg').forEach(function(p){
  if(+p.getAttribute('data-pg')===n)p.setAttribute('data-on','1'); else p.removeAttribute('data-on');});
 insPagerPaint();}
/* A PAGE PRESS SCROLLS THE SCREEN TO THAT REGISTER, and the scroll it causes
   is the press's and not the reader's, so it never relights a register on
   its way. It is ignored until it arrives, at the register or at the end of
   the screen, whichever is nearer, and not for a fixed time: measured on a
   short last pair, a press on the third register could not lift it to the
   top, the screen stopped at its end, and a guard that ran out on a clock
   then read that end as the fourth register and lit the wrong one. */
var INS_JUMP={t:0,top:0};
function insPage(n){
 if(!INS_OUT)return;
 n=Math.max(0,Math.min(INS_OUT.pages.length-1,n));
 var rd=document.getElementById('insrd'), sec=rd&&rd.querySelector('.ins-pg[data-pg="'+n+'"]');
 if(sec){var to=Math.max(0,Math.min(sec.offsetTop,rd.scrollHeight-rd.clientHeight));
  INS_TOP.key=INS_KEY; INS_TOP.top=to;
  if(Math.abs(rd.scrollTop-to)>2){INS_JUMP={t:Date.now(),top:to};
   var still=matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('rm');
   rd.scrollTo({top:to,behavior:still?'auto':'smooth'});}}
 insSync(n);}
/* reading down the screen by hand moves the lit register with the eye, and
   the end of the screen is the last register even when it is too short to
   reach the top */
document.addEventListener('scroll',function(e){
 if(!e.target||e.target.id!=='insrd')return;
 var rd=e.target; INS_TOP.key=INS_KEY; INS_TOP.top=rd.scrollTop; insMore();
 if(INS_JUMP.t){if(Math.abs(rd.scrollTop-INS_JUMP.top)<=2||Date.now()-INS_JUMP.t>1500)INS_JUMP.t=0; return;}
 if(!INS_OUT)return;
 var n=0, end=rd.scrollTop+rd.clientHeight>=rd.scrollHeight-4;
 rd.querySelectorAll('.ins-pg').forEach(function(p){if(p.offsetTop<=rd.scrollTop+48)n=+p.getAttribute('data-pg');});
 if(end)n=INS_OUT.pages.length-1;
 if(n!==INS_PAGE)insSync(n);},true);
addEventListener('resize',function(){insFit(); insMore();});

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
   THE PRESSES. One delegated handler, because the rail is rebuilt on every
   render and a listener a row is a leak with a name.
   ============================================================ */
function insRefresh(){
 var r=computeSeen(); railInsight(r); if(typeof railChain==='function')railChain(r);
 if(typeof rbPairs==='function')rbPairs();}
document.addEventListener('click',function(e){
 var t=e.target; if(!t||!t.closest)return;
 var dot=t.closest('.ins-dot[data-pg]');
 if(dot){insPage(+dot.getAttribute('data-pg')); return;}
 var pb=t.closest('.ins-pb');
 if(pb){if(pb.hasAttribute('data-go'))insPage(+pb.getAttribute('data-go')); return;}
 if(t.closest('#bRel')){insRelOpen(insSelNow()); return;}},false);
/* arrow keys page the reading when it has the focus */
document.addEventListener('keydown',function(e){
 var rd=e.target&&e.target.closest?e.target.closest('#insrd'):null;
 if(!rd||!INS_OUT)return;
 if(e.key==='ArrowRight'){e.preventDefault(); insPage(INS_PAGE+1);}
 else if(e.key==='ArrowLeft'){e.preventDefault(); insPage(INS_PAGE-1);}});
/* a swipe across the reading pages it, the main gesture on a phone */
(function(){
 var X=null, Y=null;
 document.addEventListener('pointerdown',function(e){
  var rd=e.target&&e.target.closest?e.target.closest('#insrd'):null;
  if(!rd){X=null; return;} X=e.clientX; Y=e.clientY;},true);
 document.addEventListener('pointerup',function(e){
  if(X===null||!INS_OUT)return;
  var dx=e.clientX-X, dy=e.clientY-Y; X=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>2*Math.abs(dy))insPage(INS_PAGE+(dx<0?1:-1));},true);
 document.addEventListener('pointercancel',function(){X=null;},true);})();
