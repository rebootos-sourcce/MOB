/* ============================================================
   THE INFO RAIL, ONE ON EVERY PAGE. 29 November, the owner's words, when
   asked which info rail he meant: "The information rail is the right hand
   rail the very top is the area for source AI to communicate with the user
   and for the user to see information on the patterns and how they work
   through them from parent to child regardless of the section of the app
   that they're in so the wisdom School or knowledge base real will still be
   information based maybe the knowledge base rails different the knowledge
   base real we can widen another 400 pixels 200 pixels and use that space
   for our text and videos the right practitioner rail will give information
   on that particular user".

   WHAT THE RAIL ALREADY WAS, MEASURED BEFORE THIS WAS BUILT, on the build at
   13d9e575, a loaded record, 1600 wide: the Insight section (railInsight and
   railStack, ui/insightui.js) painted on every render, and the page showed
   it on Field, Body, Compass, Avatar (Becoming), Summary, Intake, Analytics
   and Games. It was not on the Journal, Imprints or Ritual (no section, or
   no column at all), and Clients showed Selection alone. Those three now
   show it (shell/head.html, "THE INFO RAIL IS ON EVERY PAGE"), and Clients
   carries the client's own section instead (pracRail, ui/practitioner.js).
   The Wisdom school keeps its own rail, which is his "maybe the knowledge
   base rail's different" (kbtRail, ui/kbtable.js). On Ritual the section
   stands under the page's own tracker rather than above it, the one place
   it is not at the top: his round SW ruling keeps that tracker above the
   fold, and measured there was 58 pixels of room (shell/head.html says it).

   THIS FILE ADDS TWO THINGS AT THE TOP OF THAT SECTION, and builds neither
   a second time:

   SOURCE AI'S DOOR. #sumhello, the Summary's Talk to Source AI control,
   which takes the person to the Journal and presses its own hello (stHello,
   ui/storyui.js). It was shown on the Summary only; it is shown on every
   page with the rail now, and stepped aside on the Journal, which is the
   conversation itself. The rail is too narrow to hold her face and
   microphone, the reason the 21 November note gives for not building a
   second conversation here, and that reason still holds. The press is
   delegated here, once, so a copy of the control on another rail (the
   Wisdom school's) works the same with no second wiring.

   THE CHAIN. One line, parent above child: the domain, archetype and mask
   in one row of symbols (irChip, below says why), then super complex, hyper
   complex, complex, saboteur and the address. Read off
   the graph every trace surface reads (tsCurrentGraph, the same
   traceFromRecord chGraph builds the Character page's trace card from,
   through the plan's lock), walked with tsChainLine, the single path form
   of tsChainUp (ui/tracesummaryui.js), so the rungs are the same real
   'supports' edges and never a second chain. It starts at the selection's
   heaviest address, or at the heaviest pattern's when nothing is selected,
   and where a rung has more than one parent it keeps the heaviest of those
   on the selection's lineage (stkLineage), else the heaviest in the reading.
   A pattern rung presses the way its bar in the stack does; an address
   opens its card. Every kind word carries its meaning from the glossary on
   hover, tap and focus, and nothing is printed under a rung.

   PARTS AND MARKS, 4 December, slice B of the owner's brief (R17 to R20,
   docs/briefs/insight-panel-v2-2026-12-04.md). Above the Chain stands a
   second list, the Parts: the patterns or addresses registered directly
   under the one selected (insKids, engine/insight.js, read off the reading's
   own parts and never inferred), five a screen with its place and total
   when there are more. A press on a part, or on a rung, refocuses the
   reading on it and keeps the way back (insExplore, ui/insightui.js). Every
   row also carries a mark for release, a separate control that changes
   nothing a person is reading: it is a ring with a tick inside when set, so
   it never rides on colour, and a row that holds nothing to release says so
   on its ring and cannot be marked. Release hands Imprints the marked set
   when there is one and the selection when there is not.
   ============================================================ */

/* THE DOOR WEARS THE LENS, rule 303, 21 December. His words: "create an icon for it that looks like our CQ
   main story design... That way it's not taking up so much horizontal space. That'll get the user used to
   that design." The face is the button's ink; on it the lens's own marks (ui/srcface.js): a faint track, the
   seven major law marks, one seat ring, the core, and the gold CQ arc from the top at the reading's own
   figure under the lens's own gate, so the two can never disagree. No reading, no arc. No figure is printed. */
var SEAQ_TICKS='M12 5.4L12 4M17.16 7.88L18.25 7.01M18.43 13.47L19.8 13.78M14.86 17.95L15.47 19.21M9.14 17.95L8.53 19.21M5.57 13.47L4.2 13.78M6.84 7.88L5.75 7.01';
function seaqCQ(){
 try{var r=computeSeen(); return (r&&!r.unread&&r.measured>0&&isFinite(r.CQ))?Math.max(0,Math.min(100,+r.CQ)):null;}
 catch(e){return null;}}
function seaqIcon(cq){
 if(cq===undefined)cq=seaqCQ();
 var arc='';
 if(cq!=null&&cq>0.1){
  var a=(-90+3.6*cq)*Math.PI/180;
  arc='<circle class="cqi-arc" cx="12" cy="12" r="10.2" pathLength="100" stroke-dasharray="'+cq.toFixed(2)+' 100" transform="rotate(-90 12 12)"/>'
   +'<circle class="cqi-hd" cx="'+(12+10.2*Math.cos(a)).toFixed(2)+'" cy="'+(12+10.2*Math.sin(a)).toFixed(2)+'" r="1.5"/>';}
 return '<svg class="cqi" viewBox="0 0 24 24" aria-hidden="true" focusable="false" data-cq="'+(cq==null?'':cq.toFixed(2))+'">'
  +'<circle class="cqi-tr" cx="12" cy="12" r="10.2"/><path class="cqi-tk" d="'+SEAQ_TICKS+'"/>'
  +'<circle class="cqi-rg" cx="12" cy="12" r="4.2"/><circle class="cqi-co" cx="12" cy="12" r="1.25"/>'+arc+'</svg>';}
/* every copy of the door, repainted only when the figure moved */
function seaqIconPaint(){
 var cq=seaqCQ(), k=cq==null?'':cq.toFixed(2);
 document.querySelectorAll('.sum-hello').forEach(function(b){
  var s=b.querySelector('svg.cqi'); if(s&&s.getAttribute('data-cq')===k)return;
  if(s)s.outerHTML=seaqIcon(cq); else b.insertAdjacentHTML('afterbegin',seaqIcon(cq));});}
var IR_KIND={saboteur:'sab',complex:'cx',hyper_complex:'hy',super_complex:'sup'};
var IR_WORD={pattern:'address',saboteur:'saboteur',complex:'complex',hyper_complex:'hyper complex',
 super_complex:'super complex',mask:'mask',archetype:'archetype',domain:'domain',character:'character'};
/* the block's own mark: three links, one above the other, ring not fill */
var IR_CHAINGLYPH=chainRing(12,5,2.6)+chainRing(12,12,2.6)+chainRing(12,19,2.6)+'M12 7.6v1.8M12 14.6v1.8';

/* where the line starts: an address number, or -1 */
function irChainFrom(sel,r){
 var top=function(list){return list.slice().sort(function(a,b){return (b.sq||0)-(a.sq||0)||a.i-b.i;})[0]||null;};
 if(sel&&sel.kind==='addr'&&BY[sel.i])return sel.i;
 if(sel&&INS_LIST[sel.kind]){var o=insFind(r,sel.kind,sel.nm), n=o?top(leaves(o)):null; if(n)return n.i;}
 if(sel&&sel.kind==='fet'){var f=top(NODES.filter(function(x){return x&&x.cf===sel.nm&&(x.sq||0)>0;})); if(f)return f.i;}
 var h=insByW(r.sabs||[])[0], hn=h?top(leaves(h)):null;
 return hn?hn.i:-1;}
/* the one parent a rung keeps */
function irPick(r,L,g){
 /* THE HEAVIEST ON THE LINE, NOT THE FIRST, 13 December. This returned the
    first parent on the lineage, and the graph lists parents by name, so on
    an address, where every saboteur that runs on it is on its lineage, the
    Chain climbed through whichever came first in the alphabet. Measured on
    Lance 15 with Addiction picked: the reading above it said "Hyper-Achiever
    and Escapist and others run on it" and the Chain climbed through Enabler,
    the lightest of the five, so the two halves of the panel named different
    patterns for the same press. The lineage still narrows the choice; the
    weight decides inside it, the rule the paragraph at the top of this file
    already stated, and a tie goes to the one the reading lists first, which
    is insByW's own tie rule (engine/insight.js): Hyper-Achiever and Escapist
    both hold 72 on that record, and the reading names Hyper-Achiever. */
 var heaviest=function(list){var best=null, bw=-1, bj=Infinity;
  list.forEach(function(pt){var k=IR_KIND[pt.type], o=k?insFind(r,k,pt.id):null; if(!o)return;
   var j=(r[INS_LIST[k]]||[]).indexOf(o);
   if(o.w>bw||(o.w===bw&&j<bj)){bw=o.w; bj=j; best=pt;}});
  return best;};
 return function(ps){
  if(L){var on=ps.filter(function(pt){var k=IR_KIND[pt.type]; return k&&L[k+':'+pt.id];});
   if(on.length)return heaviest(on)||on[0];}
  var best=heaviest(ps);
  if(best)return best;
  /* above the patterns nothing carries a weight (a mask, an archetype), so
     the rung keeps the first that climbs on, and the line stops only where
     the graph does: measured on Lance 15, the first mask, Adult, had no
     parent while another mask led on to the archetype, domain and character */
  for(var j=0;j<ps.length;j++){var up=traceSummary(g,ps[j].key); if(up.ok&&(up.parents||[]).length)return ps[j];}
  return null;};}
var IR_TYPE={sab:'saboteur',cx:'complex',hy:'hyper_complex',sup:'super_complex'};
var IR_CTX=null, IR_PP={key:'',pg:0}, IR_PER=5;
var IR_MKRING=chainRing(12,12,8), IR_MKTICK='M8.4 12.3l2.5 2.5 4.7-5.2';
/* THE MARK FOR RELEASE on one row: a 44 pixel ring, a tick inside when set.
   A row that holds nothing to release draws the ring dashed and says why. */
function irMarkHtml(mkSel,label,r){
 if(!mkSel)return '';
 var key=insSelKey(mkSel), on=!!INS_MARK[key], x=insightRelease(mkSel,r,IR_CTX||insCtx());
 if(!x.ok&&!on)
  return '<span class="ich-mk off" tabindex="0" role="img" aria-label="'+esc('Nothing to release at '+label)+'" data-tip-k="Mark for release"'
   +' data-tip="'+esc(insWhySay(x.why)||'Nothing here to release.')+'">'+svgI('<path d="'+IR_MKRING+'"/>')+'</span>';
 return '<button type="button" class="ich-mk'+(on?' on':'')+'" data-mk="'+esc(key)+'" aria-pressed="'+(on?'true':'false')+'"'
  +' aria-label="'+esc((on?'Marked for release, ':'Mark for release, ')+label)+'" data-tip-k="Mark for release" data-tip="'+esc(unpackOf('mark for release'))+'">'
  +svgI('<path d="'+IR_MKRING+'"/>'+(on?'<path d="'+IR_MKTICK+'"/>':''))+'</button>';}
function irRung(type,id,label,r,selKey,kid){
 var word=IR_WORD[type]||type, k=IR_KIND[type], o=k?insFind(r,k,id):null, n=null;
 var col='var(--accent)', glyph=INS_PLAINGLYPH, press='';
 if(type==='pattern'){n=BY[+id]; if(n){col=seatCol(n.b); glyph=INS_ADDRGLYPH; press=' data-irad="'+n.i+'"';}}
 else if(k){glyph=CHAINGLYPH[k]; if(o){col=insColFor({kind:k,nm:o.nm},r);
  press=' data-irsk="'+k+'" data-irsi="'+(r[INS_LIST[k]]||[]).indexOf(o)+'"';}}
 else if(type==='mask')col=insColFor({kind:'mask',nm:id},r);
 else if(type==='archetype')col=insColFor({kind:'arch',nm:id},r);
 var on=(k&&selKey===k+':'+id)||(type==='pattern'&&selKey==='addr:'+id);
 var nm='<span class="ich-nm">'+esc(label)+'</span>';
 /* THE ROW'S OWN PERCENT, requirement 3 of the 5 December unify brief. His
    words, confirming the Chain's structure: "Chain. Yeah, I think you got
    it," then asking each row carry real information, not name and kind word
    alone. The simplest real fact already resolved for every row is its own
    charge, so this reuses the exact field and the exact format the main
    reading already prints beside the same two shapes: a pattern (saboteur,
    complex, hyper complex, super complex) is 'o' here, its own weight is
    o.w, fmtPct('chain', o.w) (engine/insight.js, e.g. insSab). An address is
    'n' (BY[+id]) here, its own weight is n.sq, fmtPct('weight', n.sq)
    (engine/insight.js, ui/character.js, ui/analytics.js, the same pair).
    A mask, an archetype, a domain and the character rung carry no weight of
    their own in this graph (irPick's own comment says why), so they print no
    percent rather than a guessed one. */
 var pctTxt=type==='pattern'?(n?fmtPct('weight',n.sq):''):(o?fmtPct('chain',o.w):'');
 /* THE LEVEL'S TONE, ON ITS HOVER, 18 December: "a tone for every stack
    level", the team's pick on the no blockers ruling. A press plays it
    (irTonePlay, below) and the hertz is reached where every other meaning
    is, on hover, tap and focus, never printed on the rung. */
 var tn=press?irToneOf(type==='pattern'?(n?{kind:'addr',i:n.i}:null):(o?{kind:k,nm:o.nm}:null),r):null;
 var tt=tn?' data-tip-k="'+esc(label)+'" data-tip="'+esc('Tone '+Math.round(tn.hz)+' Hz. '+unpackOf('tone'))+'"':'';
 return '<li class="ich-r'+(on?' sel':'')+(kid?' ich-kid':'')+'" style="--c:'+col+'">'
  +'<span class="ich-g" aria-hidden="true">'+svgI('<path d="'+glyph+'"/>')+'</span>'
  +(press?'<button type="button" class="ich-b"'+press+tt+' aria-label="'+esc(label+', '+word+(tn?', tone '+Math.round(tn.hz)+' hertz':''))+'">'+nm+'</button>'
   :'<span class="ich-b ich-st">'+nm+'</span>')
  +(pctTxt?'<span class="ich-pc">'+esc(pctTxt)+'</span>':'')
  +(/^\d+%$/.test(pctTxt)&&typeof nerve5Html==='function'?'<span class="ich-nv">'+nerve5Html(parseInt(pctTxt,10)/10)+'<span>'+esc(nerve5Of(parseInt(pctTxt,10)/10).nm)+'</span></span>':'')
  +'<span class="ich-k"'+unpAttr(word,null,word.charAt(0).toUpperCase()+word.slice(1))+'>'+esc(word)+'</span>'
  +irMarkHtml(type==='pattern'?(BY[+id]?{kind:'addr',i:+id}:null):(k&&o?{kind:k,nm:o.nm}:null),label,r)+'</li>';}
/* the tone a rung sounds, in the register the release plays (sonifyMode),
   or null; levelTone is the engine's and decides everything */
function irToneOf(sel,r){
 if(!sel||typeof levelTone!=='function')return null;
 try{return levelTone(r,sel,typeof sonifyMode==='function'?sonifyMode():'linear');}catch(e){return null;}}
/* A PRESS ON A RUNG PLAYS ITS TONE, through the one press sound every address
   and seat already makes (sfx 'field', ui/sound.js), so the switch, Quiet, a
   release in progress and the first press rule all hold without a line here.
   The notes carry their share of the level's charge, so the loudest is the
   one holding the most. Enter and Space on the button are the same press. */
function irTonePlay(sel){
 var t=irToneOf(sel,computeSeen()); if(!t||typeof sfx!=='function')return false;
 return sfx('field',false,{key:t.key, members:t.carriers.map(function(c){return {hz:c.hz, w:c.w};})});}
/* the Chain's heading, its glyph, its name and its meaning on hover and tap */
function irChainHd(){
 var tip=unpackOf('chain');
 return '<div class="stk-lh ich-h" tabindex="0" role="heading" aria-level="3" data-tip-k="Chain" data-tip="'+esc(tip)+'"'
  +' aria-label="'+esc('Chain. '+tip)+'">'+svgI('<path d="'+IR_CHAINGLYPH+'"/>')+'<b>Chain</b></div>';}
/* THE PARTS, under a heading of their own. Five a screen: its place and the
   total are drawn when there are more, and the two arrows step it. A page of
   the list changes the list only, never the reading. */
function irPartsHd(sel,total){
 var tip=unpackOf('parts');
 return '<div class="stk-lh ich-h ich-ph" tabindex="0" role="heading" aria-level="3" data-tip-k="Parts" data-tip="'+esc(tip)+'"'
  +' aria-label="'+esc('Parts. '+tip)+'">'+svgI('<path d="'+IR_CHAINGLYPH+'"/>')+'<b>Parts</b></div>';}
function irPartsHtml(r){
 var sel=insSelNow(); if(!sel||!INS_OUT)return '';
 /* the Field's and the Body's lead reading (insDefaultSel) is the comp's: the address stands in the Chain and there is no
    separate Parts list; a reading the person picked keeps its Parts */
 if(!INS_SEL&&!(S.pin&&S.pin.kind&&INS_LIST[S.pin.kind])&&insDefaultSel())return '';
 var kids=insKids(sel,r); if(!kids.length)return '';
 var key=insSelKey(sel); if(IR_PP.key!==key){IR_PP.key=key; IR_PP.pg=0;}
 var pages=Math.ceil(kids.length/IR_PER); if(IR_PP.pg>=pages)IR_PP.pg=pages-1; if(IR_PP.pg<0)IR_PP.pg=0;
 var at=IR_PP.pg*IR_PER, show=kids.slice(at,at+IR_PER);
 var rows=show.map(function(k){
  return irRung(k.kind==='addr'?'pattern':IR_TYPE[k.kind],k.kind==='addr'?k.i:k.nm,k.label,r,'',true);}).join('');
 var pp='';
 if(pages>1){
  var arrow=function(d,svg){var to=IR_PP.pg+d, off=to<0||to>=pages, word=d<0?'Back':'Forward';
   return '<button type="button" class="ich-ppb" data-pp="'+d+'"'+(off?' aria-disabled="true"':'')+' aria-label="'+esc(word+(off?', none':', parts '+(to*IR_PER+1)+' to '+Math.min(kids.length,(to+1)*IR_PER)))+'"'
    +' data-tip-k="'+word+'" data-tip="'+esc(off?'This is the '+(d<0?'first':'last')+' page of the parts.':'Parts '+(to*IR_PER+1)+' to '+Math.min(kids.length,(to+1)*IR_PER)+' of '+kids.length+'.')+'">'+svgI(svg)+'</button>';};
  pp='<div class="ich-pp" role="group" aria-label="Pages of the parts">'+arrow(-1,INS_BACK)
   +'<span class="ich-ppn" role="status" tabindex="0" data-tip-k="Parts" data-tip="'+esc('Parts '+(at+1)+' to '+(at+show.length)+' of '+kids.length+'.')+'"'
   +' aria-label="'+esc('Parts '+(at+1)+' to '+(at+show.length)+' of '+kids.length)+'">'+(IR_PP.pg+1)+' of '+pages+'</span>'+arrow(1,INS_FWD)+'</div>';}
 return irPartsHd(sel,kids.length)+'<ol class="ich ich-parts" aria-label="'+esc('Parts, '+kids.length+' in all')+'">'+rows+'</ol>'+pp;}
function irChainHtml(r){
 IR_CTX=insCtx();
 var g=insGraph(); if(!g)return '';
 var sel=insSelNow(), i0=irChainFrom(sel,r);
 /* NO LINE, BECAUSE THE PLAN LOCKS IT, 30 November. With nothing selected
    the line starts from the heaviest saboteur, and on a plan that cannot see
    saboteurs the locked reading has none, so this returned nothing and the
    rail said nothing about the chain at all: the stack's locked levels had
    said it until the stack was cut. Measured by tests/locks.js on a free
    record, the Chain empty at both widths. The heading and the lock's panel
    stand instead. */
 if(i0<0){var lk=typeof lockSees==='function'?['sab','cx','hy','sup'].filter(function(k){return !lockSees(k);})[0]:'';
  return lk&&typeof lockPanelHtml==='function'?irChainHd()+lockPanelHtml(lk,{brief:true}):'';}
 var L=stkLineage(sel,r), selKey=sel?(sel.kind==='addr'?'addr:'+sel.i:sel.kind+':'+sel.nm):'';
 var line=tsChainLine(g,'pattern:'+i0,irPick(r,L,g));
 var rungs=[irRung('pattern',i0,BY[i0].k,r,selKey)], above=[], locked='';
 for(var j=0;j<line.length;j++){
  var pt=line[j].pt, k=IR_KIND[pt.type];
  /* a level the plan cannot see ends the line there, and the chain never
     prints what it hides. It says so where it stops: the stack greyed that
     level and named the tier until 30 November, and with the stack cut the
     line would simply have ended, which reads as nothing running above it.
     The lock's own brief panel stands at the top of the line instead, the
     same one the stack drew (lockPanelHtml, ui/lock.js). */
  if(k&&typeof lockSees==='function'&&!lockSees(k)){locked=k; break;}
  var label=(pt.card&&pt.card.label!=null)?String(pt.card.label):String(pt.id);
  if(IR_ABOVE.indexOf(pt.type)>=0)above.push(irChip(pt.type,label,r));
  else if(pt.type!=='character')rungs.push(irRung(pt.type,pt.id,label,r,selKey));}
 return irChainHd()
  +(locked&&typeof lockPanelHtml==='function'?lockPanelHtml(locked,{brief:true}):'')
  +'<ol class="ich" aria-label="Chain, parent first">'
  +(above.length?'<li class="ich-r ich-up">'+above.reverse().join('')+'</li>':'')
  +rungs.reverse().join('')+'</ol>';}
/* ABOVE THE PATTERNS, ONE ROW OF SYMBOLS. The domain, the archetype and the
   mask are each one name and press nowhere, so they stand side by side in
   one row, parent at the left, the symbol and the name, the kind on hover
   and tap: symbol first, his 16 November ruling. Nine rows a tap tall put
   the stack 867 pixels under the reading, measured, past the 800 the
   Insight gate holds so the stack stays a short scroll away; this row, and
   leaving out the character rung, which is you on every chain and says
   nothing a line can tell apart, bring it back under. */
var IR_ABOVE=['domain','archetype','mask'];
function irChip(type,label,r){
 var word=IR_WORD[type], col=type==='mask'?insColFor({kind:'mask',nm:label},r)
  :type==='archetype'?insColFor({kind:'arch',nm:label},r):'var(--accent)';
 return '<span class="ich-c" style="--c:'+col+'"'+(unpAttr(word,null,label+', '+word)||' tabindex="0"')
  +' aria-label="'+esc(label+', '+word)+'"><span class="ich-g" aria-hidden="true">'+svgI('<path d="'+INS_PLAINGLYPH+'"/>')+'</span>'
  +'<span class="ich-nm">'+esc(label)+'</span></span>';}
/* RELEASE AT THE FOOT OF THE CHAIN, AND THE PAGER UNDER IT, 30 November (THE
   DISPLAY, ui/insightui.js). Release stood inside the reading, under its
   dots, mid panel; it is the last thing the Chain leads to now, the address
   the chain climbs from, joined to the address rung by the Chain's own line.
   It is drawn only where the reading would offer one (insightCanRelease, so
   the safety check and a pattern with nothing to work still draw none), and
   it opens the Imprints picker (insRelOpen), not a run. */
function irFootHtml(r,chained){
 var sel=INS_OUT?insSelNow():null, plan=insReleasePlan(sel,r), n=plan.marked||0;
 var btn='';
 if(plan.ok)
  btn='<div class="ins-rel ir-rel'+(chained?' ir-tied':'')+'"><button type="button" class="btn" id="bRel" data-tip-k="Release"'
   +(n?' aria-label="'+esc('Release, '+n+' marked')+'"':'')
   +' data-tip="'+(n?'Opens Imprints with every place in the marked patterns picked.':'Opens Imprints with every place this holds picked.')+'">'
   +svgI(INS_RUNGLYPH)+'Release'+(n?'<span class="ir-n" aria-hidden="true">'+n+'</span>':'')+'</button>'
   +(n?'<button type="button" class="ir-clr" data-mkclear="1" aria-label="Clear the marks" data-tip-k="Clear marks" data-tip="Takes every mark off. The reading stays where it is.">'
    +svgI('<path d="'+IR_MKRING+'"/><path d="M9.6 9.6l4.8 4.8M14.4 9.6l-4.8 4.8"/>')+'</button>':'')+'</div>';
 return btn;}
function railChain(r){
 var host=document.getElementById('inspath'); if(!host)return;
 r=r||computeSeen();
 /* the Journal's panel is the conversation's summary alone (railInsight) */
 if(r.unread||S.tab===TAB.STORY){host.innerHTML=''; return;}
 IR_CTX=null; var h=''; try{h=irChainHtml(r);}catch(e){h='';}
 var ph=''; try{ph=irPartsHtml(r);}catch(e){ph='';}
 host.innerHTML=ph+h+irFootHtml(r,!!h); insPagerPaint();}

/* the presses, delegated once: the rail is rebuilt on every render */
document.addEventListener('click',function(e){
 var t=e.target; if(!t||!t.closest)return;
 /* The shared Insight ring talks in place. The separate Wisdom ring keeps
    its existing route; the practitioner rail is not this rail. */
 var hello=t.closest('.sum-hello');
 if(hello){
  if(typeof fieldSayIsRailButton==='function'&&fieldSayIsRailButton(hello)&&typeof fieldSayPress==='function'){fieldSayPress(); return;}
  setTab(TAB.STORY); if(typeof stHello==='function')stHello(); return;}
 var pp=t.closest('[data-pp]');
 if(pp){if(pp.getAttribute('aria-disabled')!=='true'){IR_PP.pg+=+pp.getAttribute('data-pp'); railChain(computeSeen());
   var again=document.querySelector('.ich-ppb[data-pp="'+pp.getAttribute('data-pp')+'"]'); if(again&&again.getAttribute('aria-disabled')!=='true')again.focus();} return;}
 if(t.closest('[data-mkclear]')){INS_MARK={}; railChain(computeSeen()); return;}
 var ad=t.closest('[data-irad]');
 if(ad){var n=BY[+ad.getAttribute('data-irad')]; if(n){if(e.isTrusted!==false)irTonePlay({kind:'addr',i:n.i}); insExplore({kind:'addr',i:n.i});} return;}
 var sk=t.closest('[data-irsk]');
 if(sk){
  var rs=computeSeen(), po=(rs[INS_LIST[sk.getAttribute('data-irsk')]]||[])[+sk.getAttribute('data-irsi')];
  if(po&&e.isTrusted!==false)irTonePlay({kind:po.kind,nm:po.nm});
  if(po){var same=S.pin&&S.pin.nm===po.nm&&S.pin.kind===po.kind;
   if(same){S.pin=null; runDrill(S.pin); render();} else insExplore({kind:po.kind,nm:po.nm});}}},false);
