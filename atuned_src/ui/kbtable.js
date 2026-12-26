/* ============================================================
   THE KNOWLEDGE BASE, round 6, as approved (rules 249, 273, 284).

   Built one to one to the comp (kb6_law and kb6_formula, 1440 by 900):
     left   a rail, 300 wide, every law stacked in ONE column. At the top the
            coherence formula drawn as a formula, then Coherence, then
            Meta-Awareness, then the sections (Nature, Human Nature, Moral
            Integrity, Expression, the nine architectures, the instruments).
            Pressing a section unfurls its laws, chained by one line, and
            folds the one that was open.
     centre the white card: the selected item's own text.
     right  Videos, and only beside a law whose film exists (KBX_FILM below).
            A press opens the film's pop-up in the Release pop-up's design.

   WHAT IS NOT HERE, ON PURPOSE. The person's percent and "In you" are left
   off (rule 7: he did not ask for them on a reference page), and so is the
   old tile grid that laid laws side by side (his 20 December words: "on the
   knowledge base, the left rail, everything is supposed to be stacked. In
   order"). The seat browser, the decks and the search field went with it.

   EVERY WORD IS THE ENGINE'S. The lead is HARM's d (engine/data/kb.js), the
   opposite and the practice are LAWREC's opp and co (engine/data/lawrec.js),
   the order is HARM's own order, and the marks are the comp's art by law
   code (ui/kbicons.js). Nothing is typed here that a law's record already
   says.
   ============================================================ */
/* the six families in the order HARM first meets them, each with the colour
   the comp draws its dot in. The name is HARM_AX's with "Laws of" taken off,
   which is how the comp prints them. */
var KBX_FAM=[['nature','#8C63C2'],['human','#AA6821'],['spirit','#0281A4'],
 ['express','#0281A4'],['emotion','#00885C'],['measure','#5773C6']];
/* what is selected: a law's code, or 'cq' for the formula. And which family
   is unfurled, or null. The page opens on the formula with Nature open, as
   the comp does. */
var KBX={sel:'cq', open:'nature'};
/* THE FILMS THE PAGE CAN PLAY, by what is selected: a law's code, or 'cq'. Empty until the
   first one is made ready, and that is the whole switch: one row here and the tile, the plate
   and the player are back for that law. Until 25 December the tile was drawn for every law and
   opened a large empty player marked VIDEO TBD, which told a tester the page was unfinished.
   HARM_FILM (engine/data/kb.js) is not this list: those are files in his Drive folder, which
   a browser cannot play on this page. */
var KBX_FILM={};
function kbxFilm(){return Object.prototype.hasOwnProperty.call(KBX_FILM,KBX.sel)?KBX_FILM[KBX.sel]:'';}
/* the frame's own blue, the comp's hover and focus colour */
var KBX_BLUE='#2F6E92';
function kbxFamName(a){return String(HARM_AX[a]||a).replace(/^Laws of /,'');}
function kbxFamCol(a){for(var i=0;i<KBX_FAM.length;i++)if(KBX_FAM[i][0]===a)return KBX_FAM[i][1];return KBX_BLUE;}
function kbxLaw(c){for(var i=0;i<HARM.length;i++)if(HARM[i].c===c)return HARM[i];return null;}
/* the two laws named Coherence: E74 is the instrument, E76 the frame's. The
   page says which. */
function kbxName(e){return e.c==='E74'?'Coherence, the instrument':e.t;}
/* the two at the top of the rail, in the comp's order: Coherence (E76), then
   Meta-Awareness (E75). Read by family 'meta', never by position. */
function kbxTop(){
 var m=HARM.filter(function(e){return e.a==='meta';});
 return m.sort(function(a,b){return a.c==='E76'?-1:b.c==='E76'?1:0;});}
function kbxOf(a){return HARM.filter(function(e){return e.a===a;});}
/* a sentence ends in a full stop; the records hold some without */
function kbxEnd(t){t=String(t||'').trim(); return /[.!?]$/.test(t)?t:t+'.';}
/* the next one, in the rail's own order: the formula, Coherence, Meta-Awareness, then
   each section's laws top to bottom. Only the very last hands back to the formula. */
function kbxOrder(){
 var o=['cq'], seen={cq:1};
 var add=function(e){if(!seen[e.c]){seen[e.c]=1; o.push(e.c);}};
 kbxTop().forEach(add);
 KBX_FAM.forEach(function(f){kbxOf(f[0]).forEach(add);});
 HARM.forEach(add);
 return o;}
function kbxNextOf(c){
 var o=kbxOrder(), i=o.indexOf(c);
 return (i<0||i+1>=o.length)?'cq':o[i+1];}
function kbxNextName(c){
 var n=kbxNextOf(c);
 return n==='cq'?'The coherence formula':kbxName(kbxLaw(n));}
/* the mark, from the comp's art by code; 16 on a rail row, 48 on the page */
function kbxMark(c,px){
 var p=(typeof KBX_IC!=='undefined')&&KBX_IC[c];
 if(!p)return '';
 return '<svg class="gl" width="'+px+'" height="'+px+'" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';}
/* the tooltip a row and its mark carry: the name, then what the law says. */
function kbxTipAttr(e){
 return ' data-tip-side="right" data-tip-k="'+esc(kbxName(e))+'" data-tip="'+esc(e.d||'')+'"';}

/* ---------- the left rail ---------- */
function kbxRow(e){
 return '<div class="kbx-r1'+(KBX.sel===e.c?' on':'')+'" data-kbx="'+e.c+'" role="button" tabindex="0"'
  +' aria-pressed="'+(KBX.sel===e.c)+'"'+kbxTipAttr(e)+'>'
  +'<span class="kbx-d">'+kbxMark(e.c,16)+'</span>'
  +'<span class="kbx-n">'+esc(kbxName(e))+'</span></div>';}
/* THE FORMULA THE PAGE DRAWS IS THE BOOK'S, NOT THE ENGINE'S, 20 December, the
   coherence audit. The fraction on this page (integrity times intention over
   resistance) is the book's chapter 6 shape, and the two hovers that said
   "Coherence is intention times integrity, over resistance" stated it as what
   the product computes, which it does not: CQ is the 21 laws, each 0 to 10,
   added up and shown against the most they could total, and nothing divides
   it (engine/compute.js cqSum, DECISIONS.md). The drawing stays and says whose
   it is; the sentence says what is computed. One string, so the button and the
   pop-up cannot disagree. */
var KBX_BOOKSAY='Your CQ is your '+SI.length+' laws added up. The whole fraction runs as what gets through to what you do.';
function kbxFormulaBtn(){
 return '<div class="kbx-f'+(KBX.sel==='cq'?' on':'')+'" data-kbx="cq" role="button" tabindex="0"'
  +' aria-pressed="'+(KBX.sel==='cq')+'" data-tip-side="right" data-tip-k="The coherence formula"'
  +' data-tip="'+KBX_BOOKSAY+'">'
  +'<span class="kbx-eq">Coherence =<span class="kbx-fr"><span>Integrity \u00d7 Intention</span><span>Resistance</span></span></span></div>';}
function kbxSection(a){
 var rows=kbxOf(a), open=KBX.open===a, n=rows.length;
 return '<div class="kbx-s'+(open?' open':'')+'" data-kbxs="'+a+'">'
  +'<div class="kbx-sh" role="button" tabindex="0" aria-expanded="'+open+'" data-tip-side="right" data-tip-k="'+esc(kbxFamName(a))+'"'
  +' data-tip="'+n+' laws. '+(open?'Press to fold them.':'Press to open them.')+'">'
  +'<b style="background:'+kbxFamCol(a)+'"></b><span>'+esc(kbxFamName(a))+'</span>'
  +'<svg class="kbx-cv" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></div>'
  +'<div class="kbx-sb"><div class="kbx-sbi"><div class="kbx-g"><div class="kbx-c2">'
  +(n>1?'<i class="kbx-ch" style="height:calc('+(n-1)+'*var(--kbr,28px))"></i>':'')
  +rows.map(kbxRow).join('')+'</div></div></div></div></div>';}
function kbxRail(){
 return '<div class="kbx-lh"><span class="kbx-lt">Knowledge base</span></div><div class="kbx-hr kbx-hr1"></div>'
  +kbxFormulaBtn()
  +'<div class="kbx-top">'+kbxTop().map(kbxRow).join('')+'</div><div class="kbx-hr"></div>'
  +KBX_FAM.map(function(f){return kbxSection(f[0]);}).join('');}

/* ---------- the centre ---------- */
function kbxLawPage(e){
 var r=(typeof lawRecOf==='function')?lawRecOf(e.c):null, col=kbxFamCol(e.a);
 var blk=function(lb,t){return t?'<div class="kbx-pr"><div class="kbx-lb">'+lb+'</div><p>'+esc(kbxEnd(t))+'</p></div>':'';};
 return '<div class="kbx-p'+(e.a==='nature'?' kbx-drawn':'')+'">'
  +'<div class="kbx-ey"><b style="background:'+(e.a==='meta'?KBX_BLUE:col)+'"></b>'+esc(e.a==='meta'?'The frame':kbxFamName(e.a))+'</div>'
  +'<div class="kbx-hd"><span class="kbx-ic"'+kbxTipAttr(e)+'>'+kbxMark(e.c,48)+'</span><h1>'+esc(kbxName(e))+'</h1></div>'
  +(typeof laws13Html==='function'?laws13Html(e):'')
  +'<p class="kbx-ld">'+esc(e.d||'')+'</p>'
  /* ON THE NINE ARCHITECTURES opp IS THE FEELING ITSELF, held: the page
     headed "Shame · Worth" read "Opposite: Shame / Collapse", which names the
     entry as its own opposite. A law's opp is what goes against the law, and
     keeps the word. */
  +blk(e.a==='emotion'?'When it is held':'Opposite',r&&r.opp)+blk('Practice',r&&r.co)+'</div>';}
/* the formula's page: the lead, the picture, the three terms, the closing line */
function kbxTerm(nm,col,say){
 return '<div tabindex="0" data-tip-k="'+nm+'" data-tip="'+esc(say)+'"><div class="kbx-nm"><b style="background:'+col+'"></b>'+nm+'</div></div>';}
function kbxFormulaPage(){
 var nL=SI.length, nA=(typeof NODES!=='undefined')?NODES.length:112;
 return '<div class="kbx-fp">'
  +'<h1>The coherence formula</h1>'
  +'<p class="kbx-df"><b>Coherence</b> is the body, mind, spirit and soul moving as one field of energy, human nature in step with nature. When intention, integrity and action align without resistance, the system self-organizes into flow.</p>'
  +'<div class="kbx-hero" role="img" aria-label="Coherence, drawn as the body, mind, spirit and soul in one field, as the book sets it: intention times integrity, over resistance">'+KBX_HERO+'</div>'
  /* the sums and what each term means are one press away, never printed (ruled 27 November) */
  +'<div class="kbx-tm">'
  +kbxTerm('Intention','#00885C','Who you want to become, in your own words. The app also counts your kept word, rituals done \u2215 rituals said over seven days.')
  +kbxTerm('Integrity','#0281A4','How well you keep the universal laws. \u03a3 L, 1\u2026'+nL+', \u2215 '+(nL*10)+' \u00d7 100. Each release lifts a law, L = 10 \u2212 (10 \u2212 a)(1 \u2212 '+LIFT_R+') to the power n.')
  +kbxTerm('Resistance','#D14743','The charge held at the addresses of the body, pushing back against the signal. \u03a3 pull(s) \u2215 '+nA+'. Release brings it down.')
  +'</div>'
  +'<div class="kbx-cl"><b>The universal laws</b> are what integrity is measured against: each law is one thing integrity asks of you. Keep them and integrity rises, and coherence with it.</div>'
  +'</div>';}
/* with no film there is no plate, so the two controls it carried, SeaQ and Next, stand on the card */
function kbxCentre(){
 var pg=KBX.sel==='cq'?kbxFormulaPage():kbxLawPage(kbxLaw(KBX.sel));
 return kbxFilm()?pg:kbxSeaQ()+pg+kbxNext();}

/* ---------- the right plate: Videos ---------- */
function kbxSeaQ(){
 /* the one Source AI door every rail carries (.sum-hello, answered by
    ui/inforail.js): the lens icon, rule 303, the same face as the Field's. */
 if(typeof seaqIcon!=='function')return '';
 return '<button type="button" class="sum-hello kbx-seaq" aria-label="SeaQ" data-tip-k="SeaQ"'
  +' data-tip="Talk with SeaQ about this.">'+seaqIcon()+'</button>';}
function kbxPlayGlyph(px){
 return '<svg width="'+px+'" height="'+px+'" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';}
function kbxName2(){return KBX.sel==='cq'?'The coherence formula':kbxName(kbxLaw(KBX.sel));}
function kbxNext(){
 var nx=kbxNextName(KBX.sel);
 return '<div class="kbx-nx" role="button" tabindex="0" data-kbxnext="'+kbxNextOf(KBX.sel)+'"'
  +' data-tip-k="Next" data-tip="Opens '+esc(KBX.sel!=='cq'&&kbxNextOf(KBX.sel)==='cq'?'the coherence formula':nx)+'.">Next: '+esc(nx)+'<span>\u2192</span></div>';}
function kbxRight(){
 if(!kbxFilm())return '';
 var nm=kbxName2();
 return '<div class="kbx-vh"><span class="kbx-vt">Videos</span>'+kbxSeaQ()+'</div>'
  +'<div class="kbx-vc" role="button" tabindex="0" id="kbxplay" data-tip-k="Play the film"'
  +' data-tip="Opens the film of '+esc(nm)+'.">'
  +'<div class="kbx-vtile"><div class="kbx-pl">'+kbxPlayGlyph(22)+'</div></div>'
  +'<div class="kbx-vn">'+esc(nm)+'</div><div class="kbx-vs">'+(KBX.sel==='cq'?'The film':'The film of this law')+'</div></div>'
  +kbxNext();}

/* ---------- the pop-up: the film's place, in the Release pop-up's design ---------- */
function kbxPopHtml(){
 var nm=kbxName2(), e=KBX.sel==='cq'?null:kbxLaw(KBX.sel);
 var say=e?(e.d||''):KBX_BOOKSAY;
 return '<div class="kbx-scrim" id="kbxscrim"></div>'
  +'<div class="kbx-pop" id="kbxpop" role="dialog" aria-modal="true" aria-label="'+esc(nm)+', the film">'
  +'<div class="kbx-ptt">'+esc(nm)+'</div>'
  +'<div class="kbx-x" id="kbxclose" role="button" tabindex="0" aria-label="Close" data-tip-k="Close" data-tip="Close. The page waits where it is.">'
  +'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg></div>'
  +'<video class="kbx-vd" controls playsinline preload="none" src="'+esc(kbxFilm())+'" aria-label="The film of '+esc(nm)+'"></video>'
  +'<p class="kbx-pp">'+esc(say)+'</p></div>';}
/* the pop-up lives on the body, not in the page: #know carries a transform, which would
   make "fixed" mean "inside the stage" and leave the header undimmed. It is placed from
   the three plates' own rectangles: over the centre card, never past it, so the Videos
   plate stays clear on its right, and level with the band. */
var KBX_POPW=798, KBX_POPOB=null;
function kbxPopPlace(){
 var pop=document.getElementById('kbxpop'), c=document.getElementById('kbxc'), r=document.getElementById('kbxr');
 if(!pop||!c)return;
 var cb=c.getBoundingClientRect(), rb=r?r.getBoundingClientRect():null;
 /* a phone has no plate to stay clear of: the pop-up takes the window, 12 in on each side */
 if(innerWidth<=900){var g=12; pop.style.left=g+'px'; pop.style.top=g+'px'; pop.style.width=(innerWidth-2*g)+'px'; pop.style.height=(innerHeight-2*g)+'px'; return;}
 var w=KBX_POPW, left=cb.left+(cb.width-w)/2;
 if(cb.width<w)left=cb.right-w;
 if(rb&&left+w>rb.left-16)left=rb.left-16-w;
 pop.style.left=Math.round(left)+'px'; pop.style.top=Math.round(cb.top)+'px';
 pop.style.width=w+'px'; pop.style.height=Math.round(cb.height)+'px';}
function kbxPopOpen(){
 var host=document.getElementById('kbx'); if(!host||!kbxFilm())return;
 kbxPopClose();
 var d=document.createElement('div'); d.id='kbxpopw'; d.innerHTML=kbxPopHtml(); document.body.appendChild(d);
 kbxPopPlace();
 d.addEventListener('keydown',function(e){
  if(e.key==='Escape'){e.stopPropagation(); kbxPopClose(); return;}
  if(e.key!=='Enter'&&e.key!==' ')return;
  var t=e.target&&e.target.closest?e.target.closest('[role=button]'):null;
  if(t){e.preventDefault(); t.click();}});
 if(typeof TIP!=='undefined'&&TIP.hide)TIP.hide();
 var c=document.getElementById('kbxclose'); if(c)try{c.focus({preventScroll:true});}catch(e){c.focus();}
 var sc=document.getElementById('kbxscrim'); if(sc)sc.onclick=kbxPopClose;
 if(c)c.onclick=kbxPopClose;
 /* leaving the Knowledge base takes the pop-up with it */
 if(window.MutationObserver){
  KBX_POPOB=new MutationObserver(function(){if(!document.body.classList.contains('tab-know'))kbxPopClose(true);});
  KBX_POPOB.observe(document.body,{attributes:true,attributeFilter:['class']});}
 atuResize(kbxPopPlace);}
function kbxPopClose(quiet){
 var d=document.getElementById('kbxpopw'); if(!d)return false;
 d.parentNode.removeChild(d);
 if(KBX_POPOB){KBX_POPOB.disconnect(); KBX_POPOB=null;}
 atuResizeOff(kbxPopPlace);
 var b=document.getElementById('kbxplay'); if(b&&quiet!==true)try{b.focus({preventScroll:true});}catch(e){b.focus();}
 return true;}

/* ---------- paint and wire ---------- */
function kbtHtml(){
 var f=!!kbxFilm();
 return '<div class="kbx'+(f?'':' nofilm')+'" id="kbx"><nav class="kbx-l" id="kbxl" aria-label="Knowledge base">'+kbxRail()+'</nav>'
  +'<section class="kbx-card" id="kbxc">'+kbxCentre()+'</section>'
  +'<aside class="kbx-pl2" id="kbxr" aria-label="Videos"'+(f?'':' hidden')+'>'+kbxRight()+'</aside></div>';}
/* a press: select it, open its family and fold the others, repaint the three
   parts. The rail is repainted in place so the fold animates from where it
   was and not from nothing. */
function kbxPick(c){
 if(c!=='cq'&&!kbxLaw(c))return false;
 KBX.sel=c;
 if(c!=='cq'){var e=kbxLaw(c); if(e.a!=='meta')KBX.open=e.a;}
 kbxPaint(); if(typeof fieldSayLeave==='function')fieldSayLeave(); return true;}
function kbxPaint(){
 var l=document.getElementById('kbxl'); if(!l){kbtPaintAll();return;}
 var was=l.scrollTop;
 /* only the selection and the open family change on a press: set them on the
    nodes that are there, so the unfurl and the fold run as transitions */
 l.querySelectorAll('[data-kbx]').forEach(function(x){
  var on=x.getAttribute('data-kbx')===KBX.sel; x.classList.toggle('on',on); x.setAttribute('aria-pressed',on?'true':'false');});
 l.querySelectorAll('.kbx-s').forEach(function(s){
  var on=s.getAttribute('data-kbxs')===KBX.open; s.classList.toggle('open',on);
  var h=s.querySelector('.kbx-sh'); h.setAttribute('aria-expanded',on?'true':'false');
  var a=s.getAttribute('data-kbxs'), n=kbxOf(a).length;
  h.setAttribute('data-tip',n+' laws. '+(on?'Press to fold them.':'Press to open them.'));});
 l.scrollTop=was; kbxFade();
 var c=document.getElementById('kbxc'); if(c){c.innerHTML=kbxCentre(); c.scrollTop=0;}
 if(typeof LAWS13!=='undefined')LAWS13.mount();
 var r=document.getElementById('kbxr'); if(r){r.innerHTML=kbxRight(); r.hidden=!kbxFilm(); document.getElementById('kbx').classList.toggle('nofilm',r.hidden);}
 var sel=l.querySelector('.kbx-r1.on,.kbx-f.on');
 /* bring the lit row into view once, and again when the unfurl has finished: while the
    section is still opening its rows have no height to scroll to */
 if(sel&&sel.scrollIntoView&&!sel.closest('.kbx-s:not(.open)')&&!(typeof LAWS13!=='undefined'&&LAWS13.moving()))[0,380].forEach(function(ms){setTimeout(function(){try{if(sel.isConnected&&sel.classList.contains('on'))sel.scrollIntoView({block:'nearest'});}catch(e){}},ms);});}
function kbtPaintAll(){
 var host=document.getElementById('knowbody'); if(!host)return;
 kbxPopClose(true);
 host.innerHTML=kbtHtml(); kbtWire(); kbxFade();
 if(typeof LAWS13!=='undefined')LAWS13.mount();}
/* the bigger rows never make the rail scroll: a family too long for them closes its rows up, down to the
   1440 height, and one still too long puts the rail back to the 1440 sizes. Only where --ks is over 1. */
function kbxFit(){
 var l=document.getElementById('kbxl'); if(!l||!l.clientHeight)return;
 l.classList.remove('tight');
 l.querySelectorAll('.kbx-s').forEach(function(s){s.style.removeProperty('--kbr');});
 var o=l.querySelector('.kbx-s.open');
 if(!o||!(parseFloat(getComputedStyle(l).getPropertyValue('--ks'))>1))return;
 var n=o.querySelectorAll('.kbx-r1').length;
 /* what the rail will hold once the fold has finished, so it can be read while it is still moving */
 var over=function(){var h=parseFloat(getComputedStyle(l).paddingBottom)||0;
  [].forEach.call(l.children,function(c){
   if(c.classList.contains('kbx-s')){h+=c.firstChild.offsetHeight+(c===o?c.querySelector('.kbx-sbi').scrollHeight:0); return;}
   var cs=getComputedStyle(c); h+=c.offsetHeight+(parseFloat(cs.marginTop)||0)+(parseFloat(cs.marginBottom)||0);});
  return h-l.clientHeight;};
 var v=over(); if(v<=0)return;
 var r=Math.floor(parseFloat(getComputedStyle(l).getPropertyValue('--kbr'))-v/n);
 if(r>=28){o.style.setProperty('--kbr',r+'px'); return;}
 l.classList.add('tight'); v=over();
 if(v>0)o.style.setProperty('--kbr',Math.max(24,Math.floor(28-v/n))+'px');}
/* the rail scrolls with no bar drawn. While there is more below the fold the foot fades
   out, the comp's way of saying so; at the foot, or when it all fits, the fade is gone. */
function kbxFade(){
 var l=document.getElementById('kbxl'); if(!l)return;
 kbxFit();
 var f=function(){var x=document.getElementById('kbxl'); if(x)x.classList.toggle('more',x.scrollHeight-x.clientHeight-x.scrollTop>2);};
 f(); [120,360,420].forEach(function(ms){setTimeout(f,ms);});
 if(!l.getAttribute('data-fade')){l.setAttribute('data-fade','1'); l.addEventListener('scroll',f); if(!window.KBX_FADEW){window.KBX_FADEW=1; atuResize(function(){kbxFit(); f();});}}}
function kbtWire(){
 var host=document.getElementById('kbx'); if(!host||host.getAttribute('data-wired'))return;
 host.setAttribute('data-wired','1');
 host.addEventListener('click',function(e){
  var t=e.target; if(!t||!t.closest)return;
  /* a press answers the question the tooltip was asking: it must not stay open over the card */
  if(typeof TIP!=='undefined'&&TIP.hide){TIP.hide(); requestAnimationFrame(function(){TIP.hide();});}
  var h=t.closest('.kbx-sh');
  if(h){var a=h.parentNode.getAttribute('data-kbxs'); KBX.open=(KBX.open===a)?null:a; kbxPaintOpen(); kbxFade(); return;}
  var nx=t.closest('[data-kbxnext]'); if(nx){kbxPick(nx.getAttribute('data-kbxnext')); return;}
  if(t.closest('#kbxplay')){kbxPopOpen(); return;}
  if(t.closest('[data-kbx13]')){LAWS13.toggle(); return;}
  if(t.closest('.kbx-13c')){LAWS13.again(); return;}
  var k=t.closest('[data-kbx]'); if(k)kbxPick(k.getAttribute('data-kbx'));});
 host.addEventListener('keydown',function(e){
  if(e.key==='Escape'){if(kbxPopClose())e.stopPropagation(); return;}
  if(e.key!=='Enter'&&e.key!==' ')return;
  var t=e.target&&e.target.closest?e.target.closest('.kbx-sh,[data-kbx],[data-kbxnext],#kbxplay,.kbx-x'):null;
  if(t){e.preventDefault(); t.click();}});}
/* a section's head pressed: only the folds change, the page stays */
function kbxPaintOpen(){
 var l=document.getElementById('kbxl'); if(!l)return;
 l.querySelectorAll('.kbx-s').forEach(function(s){
  var a=s.getAttribute('data-kbxs'), on=a===KBX.open, n=kbxOf(a).length;
  s.classList.toggle('open',on);
  var h=s.querySelector('.kbx-sh'); h.setAttribute('aria-expanded',on?'true':'false');
  h.setAttribute('data-tip',n+' laws. '+(on?'Press to fold them.':'Press to open them.'));});}
/* the top search box hands a word here: the first law whose name holds it
   is selected, and false says nothing matched so the page is left alone */
function kbxFind(q){
 q=String(q||'').trim().toLowerCase(); if(!q)return null;
 for(var i=0;i<HARM.length;i++)if(kbxName(HARM[i]).toLowerCase().indexOf(q)>=0)return HARM[i].c;
 return null;}

function kbtCss(){
 if(document.getElementById('kbx-css'))return;
 var st=document.createElement('style'); st.id='kbx-css';
 st.textContent=[
 /* the rail's rows at 1920, built 21 December: the comp is drawn on a 1440 page, so from 1800 wide the
    rail's row, disc, mark, head and chain are that page's sizes times --ks. The rail only. */
 '.kbx{--ks:1;--kbr:28px}',
 '@media (min-width:1800px){.kbx{--ks:1.25;--kbr:35px}}',
 '.kbx .kbx-l.tight{--ks:1;--kbr:28px}',
 /* the page: three columns on the approved frame, 24 to 324, 340 to 1100,
    1116 to 1416, all from y 120 to 884. The stage draws no card of its own
    here: the comp is white, the centre is the card. */
 '@media (min-width:901px){',
 'body.tab-know #stage{background:transparent;border:0;box-shadow:none;padding:0;overflow:visible}',
 'body.tab-know #know{padding:0;overflow:hidden}',
 'body.tab-know #knowbody{width:100%;height:100%}',
 '.kbx{position:relative;display:grid;grid-template-columns:var(--f-l) minmax(0,1fr) var(--f-r);gap:var(--f-g);width:100%;height:100%;color:#1B1714;font-weight:var(--w-text);font-feature-settings:"tnum";font-family:var(--sans,Onest,system-ui,sans-serif)}',
 '}',
 '@media (max-width:900px){.kbx{display:flex;flex-direction:column;gap:16px;color:#1B1714;font-weight:var(--w-text)}.kbx-card{min-height:320px}}',
 /* a row a finger presses is a finger tall, 25 December: they were 28 and 30 */
 '@media (max-width:900px){.kbx .kbx-r1,.kbx .kbx-sh{height:44px}}',
 '.kbx *{box-sizing:border-box}',
 '.kbx p,.kbx-cl,.kbx-vs,.kbx-tm div{font-weight:var(--w-text)}',
 '.kbx [role=button]{outline:none;cursor:pointer}',
 /* the rail */
 '.kbx-l{display:flex;flex-direction:column;min-height:0;overflow-y:auto;scrollbar-width:none;color:#1B1714;padding-bottom:12px}',
 '.kbx-l.more{-webkit-mask-image:linear-gradient(180deg,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(180deg,#000 calc(100% - 36px),transparent)}',
 '.kbx-l::-webkit-scrollbar{display:none;width:0;height:0}',
 '.kbx-lh{display:flex;align-items:center;height:calc(20px*var(--ks));flex:none}',
 '.kbx-lt{font-size:calc(11px*var(--ks));line-height:calc(14px*var(--ks));font-weight:600;letter-spacing:.04em;color:#6F675F}',
 '.kbx-hr{height:1px;background:rgba(27,23,20,.10);margin:8px 0;flex:none}',
 '.kbx-hr1{margin:8px 0 10px}',
 '.kbx-f{position:relative;height:calc(60px*var(--ks));flex:none;cursor:pointer;margin-bottom:6px;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:10px;',
 ' background:linear-gradient(180deg,#EEF1F2 0%,#EEF1F2 52%,#DDE6EA 100%);box-shadow:inset 0 0 0 1.5px #B0C8D6;color:#1B1714}',
 '.kbx-f:hover{box-shadow:inset 0 0 0 1.5px '+KBX_BLUE+'}',
 '.kbx-f.on{background:#1B1714;color:#FFFFFF;box-shadow:none}',
 '.kbx-eq{display:flex;align-items:center;gap:8px;font-size:calc(15px*var(--ks));line-height:calc(18px*var(--ks));font-weight:600}',
 '.kbx-fr{display:inline-flex;flex-direction:column;align-items:center;font-weight:500}',
 '.kbx-fr span:first-child{padding:0 2px 3px;border-bottom:1.5px solid currentColor}',
 '.kbx-fr span:last-child{padding-top:3px}',
 '.kbx-top{flex:none}',
 '.kbx-r1{display:flex;align-items:center;gap:calc(10px*var(--ks));height:var(--kbr);padding:0 8px 0 calc(6px*var(--ks));border-radius:8px;position:relative}',
 '.kbx-r1:hover .kbx-n{color:'+KBX_BLUE+'}',
 '.kbx-r1:focus-visible,.kbx-sh:focus-visible,.kbx-f:focus-visible{box-shadow:0 0 0 2px '+KBX_BLUE+'}',
 '.kbx-r1.on{background:#1B1714}.kbx-r1.on .kbx-n{color:#FFFFFF;font-weight:600}',
 '.kbx-d{width:calc(22px*var(--ks));height:calc(22px*var(--ks));flex:none;border-radius:50%;background:#FFFFFF;box-shadow:inset 0 0 0 1px rgba(27,23,20,.12);display:flex;align-items:center;justify-content:center;position:relative;z-index:1}',
 '.kbx-d svg{display:block;width:calc(16px*var(--ks));height:calc(16px*var(--ks))}',
 '.kbx-n{font-size:calc(13px*var(--ks));line-height:calc(18px*var(--ks));font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}',
 /* the sections share the column's free height, so a tall window spreads them
    instead of leaving a blank band under the last one (rule 287) */
 '.kbx-s{flex:none;margin-top:auto}',
 '.kbx-sh{display:flex;align-items:center;gap:calc(10px*var(--ks));height:calc(30px*var(--ks));padding:0 8px 0 calc(13px*var(--ks));border-radius:8px;font-size:calc(13px*var(--ks));line-height:calc(18px*var(--ks));font-weight:500}',
 '.kbx-sh b{width:calc(8px*var(--ks));height:calc(8px*var(--ks));border-radius:50%;flex:none}',
 '.kbx-sh span{flex:1}',
 '.kbx-cv{margin-left:auto;flex:none;fill:none;stroke:#8A827A;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform var(--m-open) var(--m-ease-open);-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 40px,#000 100%);mask-image:linear-gradient(180deg,transparent 0,#000 40px,#000 100%)}',
 '.kbx-sh:hover span{color:'+KBX_BLUE+'}',
 '.kbx-s.open .kbx-sh{font-weight:600}.kbx-s.open .kbx-cv{transform:rotate(90deg)}',
 '.kbx-sb{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--m-open) var(--m-ease-open)}',
 '.kbx-s.open .kbx-sb{grid-template-rows:1fr}',
 '.kbx-sbi{overflow:hidden;min-height:0}',
 '.kbx-g{display:grid;grid-template-columns:1fr;padding:4px 0 8px}',
 '.kbx-c2{position:relative;display:flex;flex-direction:column;min-width:0}',
 '.kbx-ch{position:absolute;left:calc(16.5px*var(--ks));top:calc(var(--kbr)/2);width:1px;background:rgba(27,23,20,.16)}',
 /* the centre card */
 '.kbx-card{position:relative;border-radius:20px;background:#FFFFFF;box-shadow:inset 0 0 0 1px #E1DDD8;overflow-y:auto;scrollbar-width:none;min-height:0;container-type:inline-size}',
 '.kbx-card::-webkit-scrollbar{display:none}',
 /* round 7: the page runs the card's width, not a 664 strip in it. The comp (kb6_law, kb6_formula) sets
    its column 48 in from each side of a 760 card, which is 664; the same 48 on each side of a 1100
    card is 1004. At 760 the sum is the comp's own number, so 1440 is where it was. Under 712 the
    gutter gives way to 24, the floor the page already had. The pages are in the flow now, so the
    card scrolls them and a narrow window cannot cut them off. */
 '.kbx-p{position:relative;padding:40px clamp(24px,calc((100% - 664px)/2),48px) 32px}',
 '.kbx-ey{display:flex;align-items:center;gap:8px;font-size:11px;line-height:14px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#6F675F}',
 '.kbx-ey b{width:8px;height:8px;border-radius:50%}',
 '.kbx-hd{display:flex;align-items:center;gap:16px;margin-top:18px}',
 '.kbx-ic{width:56px;height:56px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(27,23,20,.12);display:flex;align-items:center;justify-content:center;flex:none}',
 '.kbx-p h1{font-size:28px;line-height:34px;font-weight:600;margin:0;letter-spacing:-.01em}',
 '.kbx-ld{font-size:20px;line-height:30px;margin:24px 0 0;max-width:600px;text-wrap:pretty}',
 '.kbx-pr{margin-top:28px;padding-top:20px;border-top:1px solid rgba(27,23,20,.10);max-width:600px}',
 '.kbx-lb{font-size:11px;line-height:14px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#6F675F}',
 '.kbx-pr p{font-size:15px;line-height:22px;margin:8px 0 0}',
 '.kbx-card .kbx-ld,.kbx-card .kbx-pr{max-width:calc(600px*var(--tk,1))}',
 /* a wide card: the head runs across, the lead stands on the left and the opposite and the practice
    stand on the right, so the width is used and every line keeps a reading measure */
 '@container (min-width:900px){',
 ' .kbx-card .kbx-p{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);grid-template-rows:auto auto auto 1fr;column-gap:56px}',
 ' .kbx-card .kbx-ey,.kbx-card .kbx-hd{grid-column:1/-1}',
 ' .kbx-card .kbx-ld{grid-column:1;grid-row:3/span 2;max-width:none}',
 ' .kbx-card .kbx-pr{grid-column:2;max-width:none}',
 ' .kbx-card .kbx-hd+.kbx-ld+.kbx-pr{margin-top:24px}',
 '}',
 /* the thirteen Laws of Nature, drawn (ui/laws13.js): wide on a wide card, square on a phone */
 '.kbx-13{position:relative;flex:none;margin-top:22px;width:100%;aspect-ratio:16/9;max-height:min(400px,42vh);border-radius:16px;overflow:hidden;background:#0B0F12}',
 '.kbx-13c{display:block;width:100%;height:100%;cursor:pointer}',
 '.kbx-13b{position:absolute;right:10px;bottom:10px;width:36px;height:36px;border-radius:50%;border:0;padding:0;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.14);cursor:pointer}',
 '.kbx-13b[hidden]{display:none}',
 '.kbx-13b svg{width:18px;height:18px;fill:#FFFFFF}',
 '.kbx-13b .s,.kbx-13b.on .p{display:none}.kbx-13b.on .s{display:block}',
 '.kbx-13b:focus-visible{outline:2px solid #FFFFFF;outline-offset:2px}',
 '@media (max-width:900px){.kbx-13{aspect-ratio:1/1;max-width:480px;max-height:none}.kbx-13b{width:44px;height:44px}}',
 '@container (min-width:900px){.kbx-card .kbx-p.kbx-drawn{grid-template-rows:auto auto auto auto 1fr}.kbx-card .kbx-drawn .kbx-13{grid-column:1/-1;grid-row:3}.kbx-card .kbx-drawn .kbx-ld{grid-row:4/span 2}.kbx-card .kbx-drawn .kbx-pr{margin-top:24px}}',
 /* the formula's page, placed as the comp places it (card top is y 120) */
 '.kbx-fp{position:relative;padding:30px clamp(24px,calc((100% - 664px)/2),48px) 24px}',
 '.kbx-fp h1{font-size:28px;line-height:34px;font-weight:600;margin:0;letter-spacing:-.01em}',
 '.kbx-df{margin:12px 0 0;font-size:18px;line-height:28px;color:#57504A;max-width:700px}',
 '.kbx-df b{color:#1B1714;font-weight:600}',
 '.kbx-hero{position:relative;margin-top:14px;width:100%;aspect-ratio:664/124;border-radius:24px;background:#0E0D0A;overflow:hidden;box-shadow:0 18px 40px rgba(27,23,20,.18)}',
 '.kbx-hero svg{position:absolute;left:0;top:0;width:100%;height:100%}',
 '.kbx-tm{margin-top:26px;display:grid;grid-template-columns:repeat(3,1fr)}',
 '.kbx-tm>div{padding:0 22px;border-left:1px solid #E2DDD7}',
 '.kbx-tm>div:first-child{padding-left:0;border-left:none}',
 '.kbx-tm>div:last-child{padding-right:0}',
 '.kbx-nm{display:flex;align-items:center;gap:8px;font-size:13px;line-height:16px;font-weight:600;letter-spacing:.08em;color:#57504A}',
 '.kbx-tm .kbx-nm{font-weight:600}',
 '.kbx-nm b{display:block;width:8px;height:8px;border-radius:50%}',
 '.kbx-mx{margin-top:10px;font-family:FreeSerif,"Liberation Serif",Georgia,serif;font-size:22px;line-height:30px;color:#1B1714;white-space:nowrap}',
 '.kbx-mx em,.kbx-sub em{font-style:italic}',
 '.kbx-mx small{font-size:15px}',
 '.kbx-tm p{margin:8px 0 0;font-size:14px;line-height:21px;color:#1B1714}',
 '.kbx-sub{margin-top:12px;font-family:FreeSerif,"Liberation Serif",Georgia,serif;font-size:17px;line-height:22px;color:#57504A;white-space:nowrap}',
 '.kbx-cl{margin-top:20px;padding-top:14px;padding-right:max(0px,calc(100% - 700px));border-top:1px solid #E4DED6;font-size:15px;line-height:22px;color:#57504A}',
 '.kbx-cl b{color:#1B1714;font-weight:600}',
 /* type up 7 per cent at 1920 (--tk is 1 to 1440 and 1.07 from 1920): the centre's own sizes, each a size
    times --tk, the measures with them so a line holds the same count of letters. No zoom, no scale. */
 '.kbx-card .kbx-ey,.kbx-card .kbx-lb{font-size:calc(11px*var(--tk,1));line-height:calc(14px*var(--tk,1))}',
 '.kbx-card .kbx-p h1,.kbx-card .kbx-fp h1{font-size:calc(28px*var(--tk,1));line-height:calc(34px*var(--tk,1))}',
 '.kbx-card .kbx-ld{font-size:calc(20px*var(--tk,1));line-height:calc(30px*var(--tk,1))}',
 '.kbx-card .kbx-pr p{font-size:calc(15px*var(--tk,1));line-height:calc(22px*var(--tk,1))}',
 '.kbx-card .kbx-df{font-size:calc(18px*var(--tk,1));line-height:calc(28px*var(--tk,1));max-width:calc(700px*var(--tk,1))}',
 '.kbx-card .kbx-cl{font-size:calc(15px*var(--tk,1));line-height:calc(22px*var(--tk,1));padding-right:max(0px,calc(100% - 700px*var(--tk,1)))}',
 '.kbx-card .kbx-nm{font-size:calc(13px*var(--tk,1));line-height:calc(16px*var(--tk,1))}',
 '.kbx-card .kbx-mx{font-size:calc(22px*var(--tk,1));line-height:calc(30px*var(--tk,1))}',
 '.kbx-card .kbx-mx small{font-size:calc(15px*var(--tk,1))}',
 '.kbx-card .kbx-tm p{font-size:calc(14px*var(--tk,1));line-height:calc(21px*var(--tk,1))}',
 '.kbx-card .kbx-sub{font-size:calc(17px*var(--tk,1));line-height:calc(22px*var(--tk,1))}',
 /* the narrow page: one column in the card's own flow */
 '@media (max-width:900px){.kbx-p,.kbx-fp{padding-top:24px}}',
 /* A NARROW CARD STACKS THE THREE TERMS. Three columns stood side by side at every width, and on a
    390 phone the third, Resistance, ran to 566 and could not be read: the sums are nowrap, so the
    columns could not shrink to the card. The card's own width decides, not the window's. */
 '@container (max-width:640px){',
 ' .kbx-card .kbx-tm{grid-template-columns:minmax(0,1fr)}',
 ' .kbx-card .kbx-tm>div{padding:16px 0;border-left:none;border-top:1px solid #E2DDD7}',
 ' .kbx-card .kbx-tm>div:first-child{padding-top:0;border-top:none}',
 '}',
 /* no film, no plate: the reading takes its width. SeaQ keeps the card's top right corner and the
    page's own head stops short of it; Next stands in the flow at the foot, never over the words. */
 '.kbx-pl2[hidden]{display:none}',
 '@media (min-width:901px){.kbx.nofilm{grid-template-columns:var(--f-l) minmax(0,1fr)}}',
 '.kbx-card>.kbx-seaq{position:absolute;right:24px;top:24px;z-index:1}',
 '.kbx.nofilm .kbx-hd,.kbx.nofilm .kbx-fp h1{padding-right:48px}',
 '.kbx.nofilm .kbx-card{display:flex;flex-direction:column}',
 '.kbx.nofilm .kbx-card>.kbx-p,.kbx.nofilm .kbx-card>.kbx-fp{flex:none}',
 '.kbx-card>.kbx-nx{position:static;flex:none;align-self:flex-end;margin:auto 24px 24px}',
 /* the picture is drawn 664 by 124 on its own dark ground (half as tall since 25 December): on the wide
    card the ground runs across and the drawing keeps its height */
 '@container (min-width:900px){.kbx.nofilm .kbx-hero{aspect-ratio:auto;height:124px}.kbx-card>.kbx-nx{margin-right:48px}}',
 /* the closing line stops at its measure, so on the wide card Next stands beside it and the page still fits */
 '@container (min-width:1060px){.kbx-card>.kbx-fp+.kbx-nx{margin-top:-52px;position:relative}}',
 /* the right plate: the Insight plate, the Field's own values */
 '.kbx-pl2{position:relative;border-radius:20px;padding:20px;min-height:0;',
 ' background:linear-gradient(180deg,#EEF1F2 0%,#EEF1F2 52%,#DDE6EA 100%);box-shadow:inset 0 0 0 1.5px #B0C8D6}',
 '.kbx-vh{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}',
 '.kbx-vt{font-size:20px;line-height:26px;font-weight:500;color:#1B1714}',
 'body.tab-know .sum-hello.kbx-seaq{display:inline-flex;width:44px;min-width:44px;box-sizing:border-box;height:44px;min-height:44px;align-items:center;justify-content:center;padding:0;margin:-7px;border:7px solid transparent;background-clip:padding-box;border-radius:50%;background:#1B1714;color:#FFFFFF;cursor:pointer}',
 /* the disc is painted 30 across; the 7 px of clear border round it make the control 44, the tap floor, and the margin gives the room back */
 '.kbx-vc{display:block}',
 '.kbx-vtile{position:relative;width:260px;height:146px;border-radius:14px;background:#1B1714;overflow:hidden}',
 '.kbx-pl{position:absolute;left:50%;top:50%;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55);display:flex;align-items:center;justify-content:center}',
 '.kbx-vn{margin-top:12px;font-size:15px;line-height:20px;font-weight:600;color:#1B1714}',
 '.kbx-vs{font-size:13px;line-height:18px;color:#57504A}',
 '.kbx-vc:focus-visible,.kbx-nx:focus-visible,.kbx-x:focus-visible{outline:2px solid '+KBX_BLUE+';outline-offset:2px}',
 '.kbx-nx{position:absolute;right:20px;bottom:20px;box-sizing:border-box;max-width:calc(100% - 40px);min-height:48px;border-radius:24px;background:#1B1714;color:#FFFFFF;display:flex;align-items:center;gap:10px;padding:10px 22px;font-size:16px;line-height:20px;font-weight:500;white-space:normal;text-align:left}',
 '.kbx-nx span{flex:none;font-size:18px;line-height:20px;font-family:inherit;font-weight:500}',
 /* the pop-up, in the Release pop-up's design: the page dims, a plate rises over it */
 '.kbx-scrim{position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(27,23,20,.30);z-index:40}',
 '.kbx-pop,.kbx-pop *{box-sizing:border-box;font-family:var(--sans,Onest,system-ui,sans-serif)}',
 '.kbx-pop [role=button]{outline:none;cursor:pointer}',
 '.kbx-pop p{font-weight:var(--w-text)}',
 '.kbx-pop{position:fixed;left:316px;top:0;width:798px;height:100%;border-radius:20px;z-index:41;overflow:hidden;color:#1B1714;',
 ' background:linear-gradient(180deg,#EEF1F2 0%,#EEF1F2 52%,#DDE6EA 100%);box-shadow:inset 0 0 0 1.5px #B0C8D6,0 0 0 4px #EAF0F4,0 18px 48px rgba(27,23,20,.18)}',
 '.kbx-ptt{position:absolute;left:28px;top:33px;font-size:20px;line-height:26px;font-weight:500}',
 '.kbx-x{position:absolute;width:44px;height:44px;border-radius:999px;background:#FFFFFF;border:1px solid rgba(27,23,20,.10);display:flex;align-items:center;justify-content:center;color:#1B1714;right:24px;top:24px}',
 '.kbx-vd{position:absolute;left:28px;top:96px;width:742px;height:417px;border-radius:16px;background:#1B1714;overflow:hidden}',
 '.kbx-pp{position:absolute;left:28px;top:541px;width:742px;margin:0;font-size:17px;line-height:26px;color:#1B1714;text-wrap:pretty}',
 '@media (max-width:900px){.kbx-pop{overflow-y:auto}.kbx-ptt{right:80px}.kbx-vd{position:relative;display:block;left:0;top:0;width:calc(100% - 40px);height:auto;aspect-ratio:16/9;margin:96px 20px 0}.kbx-pp{position:static;width:auto;margin:20px}.kbx-pl2 .kbx-nx{position:static;width:max-content;margin:20px 0 0 auto}}'
 ].join('\n');
 document.head.appendChild(st);}
