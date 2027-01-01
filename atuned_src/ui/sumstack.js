/* ============================================================
   THE SUMMARY'S LEFT RAIL: THE PERSON'S WHOLE ROOT ENERGETICS, STACKED.

   His words, 27 November: the left rail is the root energetics "as bars
   stacked on top of each other", with the names printed (Virgo, Aries,
   Capricorn), "no hover needed", and none of the birth suggestion, What is
   running or the masks. The old rail drew the same facts as circles whose
   words were clipped off the screen and said only on hover, which is the
   defect he named, so a bar here prints the fact: a mark, the name of the
   fact, and the value, in that order.

   WHAT FILLS AND WHAT DOES NOT. Only the two archetypes carry a percent, the
   16 October ruling: an archetype's figure is how fully it is expressed
   (archExpr, engine/archexpr.js), the same figure the rail printed before. So
   they, and nothing else, draw a fill behind the bar. A sun sign or a gate has
   no percent anywhere in this product, and a fill drawn for one would be a
   measurement invented for the picture.

   NOTHING PRINTS OFF A DEFAULT. A value the record cannot settle is a dash
   with one line under it saying what is missing, in the words personas.js
   already uses for the same gaps (renderSpirit: noZone, noPlace, needsTime),
   so the two never name one gap two ways. A person with no birth at all gets
   the Born bar and nothing under it, because fourteen bars of dashes is a page
   of absence and the one line says what unlocks them.

   THE MEANING OF EVERY BAR is on hover, tap and focus (data-tip), from the
   same unpackOf calls renderSpirit makes, so a sign says the same thing here
   as on the Field. The visible text is the fact itself, never a caption about
   it. The "what is missing" line is an empty state and is marked as one
   (data-say="empty"), which the no caption rule of 27 November allows.

   READ ONLY. Painted from sumRender, off the reading the page holds, and
   written to #sumstackl only when the markup has changed, so a render that
   changes nothing leaves a tip that is open on a bar where it was.
   ============================================================ */
var SS_LAST='';
/* a bar. k is the fact, v its value (already markup), tip the meaning. A
   missing value passes miss, the one line saying what would settle it. A fill
   passes {c,v}: the colour and how far across, 0 to 100. ssBar makes the row
   and ssHtml draws it, so the index here and the page beside it
   (ui/sumpages.js) read the one list. */
function ssBar(k,mark,v,tip,miss,fill){return {k:k,mark:mark,v:v,tip:tip,miss:miss||'',fill:fill||null,pg:0};}
function ssHtml(o){
 var fill=o.fill;
 return '<li class="ss-bar'+(fill?' ss-fill':'')+(o.first?' ss-first':'')+'" tabindex="0" role="button" aria-pressed="false" data-pg="'+o.pg+'" data-tip-k="'+esc(o.k)+'" data-tip="'+esc(o.tip)+'"'
  +(fill?' style="--c:'+esc(fill.c)+';--v:'+(+fill.v).toFixed(1)+'"':'')+'>'
  +'<span class="ss-ic" aria-hidden="true">'+o.mark+'</span>'
  +'<span class="ss-k">'+esc(o.k)+'</span>'
  +'<span class="ss-v">'+o.v+'</span>'
  +(o.miss?'<span class="ss-miss" data-say="empty">'+esc(o.miss)+'</span>':'')+'</li>';}
function ssSvg(inner){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+inner+'</svg>';}
/* a sign's own character, forced to its text form with VS15 so a device does
   not paint it as a coloured emoji, the way reTile does (ui/personas.js) */
function ssSign(z){return '<span class="ss-g">'+esc(ZGLYPH[z]||'')+'\uFE0E</span>';}
var SS_DASH='–';
/* THE ROOTS A PERSON RUNS: the one the sun gives at birth, then every root the
   chosen domains sit under, then any the person added, each once. Read by the
   bar and by what Source AI says of the stack (ui/sumtalk.js), so the two
   cannot name different roots. sp may be null: then only the chosen ones. */
function ssRoots(sp){
 var roots=[]; function add(x){if(x&&roots.indexOf(x)<0)roots.push(x);}
 add(sp&&sp.root); Object.keys(rootsLit()).forEach(add); (S.roots||[]).forEach(add);
 return roots;}
function ssRootsShown(sp){
 return stackSet().dom?ssRoots(sp):[sp&&sp.root].concat(S.roots||[]).filter(function(x,i,a){return x&&a.indexOf(x)===i;});}
function ssPlain(a){return Array.prototype.slice.call(arguments).filter(Boolean).join(' ');}
function sumStackHtml(r){return sumStackRows(r).map(ssHtml).join('');}
/* THE INDEX, IN FOUR GROUPS, ONE GROUP ONE PAGE. The owner, 1 January: "the
   left-hand side needs to be broken down by like dividing lines, and each
   dividing is a group of like one page." 1 the name and the birth sky, 2 the
   numbers, 3 the design reading, 4 the person right now. */
function sumStackRows(r){
 var B=sumBirth(), p=B.p, sp=B.sp, N=B.N;
 var AX=(!r.unread&&typeof archExprAll==='function')?archExprAll():null;
 var rows=[], pg=1;
 function push(o){o.pg=pg; o.first=pg>1&&!rows.some(function(x){return x.pg===pg;}); rows.push(o);}
 var first=sumRealName().split(/\s+/)[0];
 push(ssBar('Name',ssSvg(SUM_IC.who),first?esc(first):SS_DASH,'Your name, and what each part of it means.',first?'':'your name is not in yet'));
 var numIc=function(k){return ssSvg(NUMFIELD_IC[k]||'');};
 var num=function(x){var v=N&&N[x[0]]; if(v===null||v===undefined)return;
  var o=ssBar(x[1],numIc(x[0]),esc(String(v)),unpackOf(x[1].toLowerCase())||x[1]+' '+v+'.');
  o.n=+(x[0]==='birthday'?N.birthdayReduced:v); push(o);};
 var NUMS=[['expression','Expression'],['soul','Soul urge'],['personality','Personality'],['birthday','Birthday'],['maturity','Maturity']];
 if(!sp){
  push(ssBar('Born',ssSvg(SYSGLYPH.born),SS_DASH,
   'Date, time and place of birth unlock the sun, moon, rising, the year animal, the life path and the gene key.',
   'needs a birth date, time and place'));
  pg=2;
  push(ssBar('Life path',numIc('lifePath')||ssSvg(NUMFIELD_IC.path),SS_DASH,unpackOf('life path'),'needs a birth date'));
  if(N)NUMS.forEach(num);
  pg=3;
  push(ssBar('Human design',ssSvg(DESIGNFIELD_IC.profile),SS_DASH,unpackOf('design')||'Human design reads the sky at your birth.','needs your birth details'));
  sumStackNow(r,sp,AX,push,function(){pg=4;});
  return rows;}
 /* the same three gaps renderSpirit names, in the same words. An untimed birth
    is refused for its day and not its offset, so needsTime is read first. */
 var noPlace='needs a birthplace the instrument can locate';
 var noZone=sp.needsTime?'needs a birth time'
  :!sp.needsZone?'the clocks changed at that hour'
  :sp.birth.z?'needs a time zone the instrument can read':'needs a birth time zone';
 /* BORN: the day, and under it the place. The tip carries the time and the
    zone, which is the line renderSpirit's Born tile gives. */
 var bornSay=[sp.birth.d,sp.birth.t].filter(Boolean).join(' ')+(sp.birth.p?', '+sp.birth.p:'')+(sp.birth.z?', '+sp.birth.z:'');
 push(ssBar('Born',ssSvg(SYSGLYPH.born),
  esc(sp.birth.d)+(sp.birth.p?'<span class="ss-x">'+esc(sp.birth.p)+'</span>':''),bornSay));
 /* SUN, MOON, RISING. A sign nobody read is a dash and the reason under it. */
 function sign(k,z,nm,why){
  return z?ssBar(k,ssSign(z),esc(z),ssPlain(unpackOf(nm),unpackOf(z,'sign')))
   :ssBar(k,ssSvg(SYSGLYPH.W),SS_DASH,'Not read. '+why.charAt(0).toUpperCase()+why.slice(1)+'.',why);}
 push(sign('Sun',sp.sun,'sun sign',noZone));
 push(sign('Moon',sp.moon,'moon sign',noZone));
 push(sign('Rising',sp.rising,'rising sign',sp.needsTime?'needs a birth time':sp.needsPlace?noPlace:noZone));
 /* YEAR: the element and the animal, one reading, wearing the element's mark */
 var cic=(typeof CELEM_IC!=='undefined'&&CELEM_IC[sp.celem])||SYSGLYPH.E;
 push(sp.chinese
  ?ssBar('Year',ssSvg(cic),esc(sp.celem+' '+sp.chinese),
    ssPlain(unpackOf('year animal'),unpackOf(sp.chinese,'animal'),unpackOf('year element'),unpackOf(sp.celem,'year')))
  :ssBar('Year',ssSvg(SYSGLYPH.E),SS_DASH,'Not read. Needs a birth time.','needs a birth time'));
 /* THE DAY THE YEAR TURNS: a person who chose only one of the two skies on
    the Field sees that one here (sumSkies) */
 var skies=sumSkies();
 if(!skies.W)rows=rows.filter(function(x){return ['Sun','Moon','Rising'].indexOf(x.k)<0;});
 if(!skies.E)rows=rows.filter(function(x){return x.k!=='Year';});
 /* THE NUMBERS. Life path and a master number come off the birth date alone;
    the other five need the full name. Without one they are a single bar, not
    five dashes in a column. */
 pg=2;
 var lp=ssBar('Life path',ssSvg(NUMFIELD_IC.path),esc(String(sp.lp)),
  ssPlain(unpackOf('life path'),unpackOf('path:'+sp.lp))||'Life path '+sp.lp+'.');
 lp.n=+sp.lp; push(lp);
 if(sp.master){var ms=ssBar('Master',ssSvg(NUMFIELD_IC.master),esc(String(sp.master)),
  unpackOf('master number')||'Master number '+sp.master+'.'); ms.n=+sp.master; push(ms);}
 if(N)NUMS.forEach(num);
 else push(ssBar('Name numbers',ssSvg(NUMFIELD_IC.expression),SS_DASH,
  'Expression, soul urge, personality, birthday and maturity are read off your full name.','needs your full name'));
 /* THE DESIGN READING: the profile, the two gates and the gene key */
 pg=3;
 var gnum=function(g){return g.gate+'.'+g.line;};
 function gate(k,ic,g,tipk){
  return g?ssBar(k,ssSvg(ic),esc('gate '+gnum(g)),ssPlain(unpackOf(tipk),unpackOf('gate'),unpackOf('line')))
   :ssBar(k,ssSvg(ic),SS_DASH,'Not read. '+noZone.charAt(0).toUpperCase()+noZone.slice(1)+'.',noZone);}
 push(sp.hd.profile
  ?ssBar('Profile',ssSvg(DESIGNFIELD_IC.profile),esc(sp.hd.profile),unpackOf('profile')||'Profile '+sp.hd.profile+'.')
  :ssBar('Profile',ssSvg(DESIGNFIELD_IC.profile),SS_DASH,'Not read. '+noZone.charAt(0).toUpperCase()+noZone.slice(1)+'.',noZone));
 push(gate('Personality gate',DESIGNFIELD_IC.personality,sp.hd.personality,'personality gate'));
 push(gate('Design gate',DESIGNFIELD_IC.design,sp.hd.design,'design gate'));
 push(sp.gk.gate!=null
  ?ssBar('Gene key',ssSvg(DESIGNFIELD_IC.genekey),esc(gnum(sp.gk)),ssPlain(unpackOf('gene key'),unpackOf('gate'),unpackOf('line')))
  :ssBar('Gene key',ssSvg(DESIGNFIELD_IC.genekey),SS_DASH,'Not read. '+noZone.charAt(0).toUpperCase()+noZone.slice(1)+'.',noZone));
 sumStackNow(r,sp,AX,push,function(){pg=4;});
 return rows;}
/* PAGE 4, the one that moves: today's reading, then what the person is running */
function sumStackNow(r,sp,AX,push,four){
 four();
 var f=formulaRead(r), through=f&&f.ready?Math.round(f.expressed):null;
 push(ssBar('Today',ssSvg(SUM_IC.run),through!==null?through+'% through':r.unread?SS_DASH:'reading',
  'Your reading as it stands today. It moves as you tell stories and release them.',r.unread?'nothing read yet':''));
 /* ROOT: the one the sun gives at birth, then every root the chosen domains
    sit under, then any the person added, each once */
 var roots=ssRootsShown(sp);
 push(roots.length
  ?ssBar('Root',ssSvg(glyphPath(ROOTGLYPH[roots[0]])),esc(roots.join(', ')),
    roots.map(function(x){return unpackOf(x.toLowerCase());}).filter(Boolean).join(' ')||roots.join(', ')+'.')
  :ssBar('Root',ssSvg(glyphPath(ROOTGLYPH.Architect)),SS_DASH,'The root is the part of the blueprint your sun element and your domains sit under.','not chosen'));
 /* DOMAIN */
 /* the blank's own domain and archetypes are not chosen ones (stackSet) */
 var set=stackSet();
 var doms=set.dom?(S.doms||[]).filter(function(i){return DOMAINS[i];}):[];
 push(doms.length
  ?ssBar('Domain',ssSvg(glyphPath(DOMAINS[doms[0]].ic)),esc(doms.map(function(i){return DOMAINS[i].nm;}).join(', ')),
    doms.map(function(i){return DOMAINS[i].nm+'. '+DOMAINS[i].d;}).join(' '))
  :ssBar('Domain',ssSvg(glyphPath(DOMAINS[0].ic)),SS_DASH,unpackOf('domain')||'A domain is a named part of your blueprint.','not chosen'));
 /* THE TWO ARCHETYPES, the only bars that fill. The figure is how fully each
    is expressed and the colour is its seat's. */
 [['First archetype',0],['Second archetype',1]].forEach(function(x){
  var i=set.arc?archMine()[x[1]]:undefined, A=ARCH[i];
  if(!A){push(ssBar(x[0],ssSvg(glyphPath(ARCH[0].ic)),SS_DASH,unpackOf('archetype')||'An archetype is a kind of character.',archSelfOn()?'no single one':'not chosen')); return;}
  var ax=AX&&AX[i]!=null?AX[i]:null, f=ax!=null?fmtPct('archetype',ax):'';
  var shown=f&&f!==PCT_DASH?f:'';
  push(ssBar(x[0],ssSvg(glyphPath(A.ic)),esc(A.nm)+(shown?'<i class="ss-f">'+esc(shown)+'</i>':''),
   A.nm+'. '+A.d+(shown?' Expressed '+shown+'.':''),'',
   ax!=null&&shown?{c:seatCol(A.b),v:ax*100}:null));});}
function sumStackPaint(r){
 var h=document.getElementById('sumstackl'); if(!h)return;
 var html=r?sumStackHtml(r):'';
 if(!(html===SS_LAST&&h.innerHTML)){SS_LAST=html; h.innerHTML=html;}
 var fig=[];
 [].forEach.call(h.querySelectorAll('.ss-bar'),function(row){var k=row.getAttribute('data-tip-k');
  fig.push({k:'v:'+k,el:row.querySelector('.ss-f')},{k:'w:'+k,el:row.classList.contains('ss-fill')?row:null,p:'--v'});});
 figMove('stack',fig);
 ssMark();}
function ssMark(){
 var all=[].slice.call(document.querySelectorAll('#sumstackl .ss-bar'));
 var on=all.filter(function(b){return b.getAttribute('data-tip-k')===SS_SEL;})[0]
  ||all.filter(function(b){return +b.getAttribute('data-pg')===sumPage();})[0];
 all.forEach(function(b){var y=b===on; b.classList.toggle('on',y); b.setAttribute('aria-pressed',String(y));});}
/* leaving the Summary empties the bars, as it empties the page: a hidden
   surface never sits in the document asserting a stale reading */
function sumStackClear(){
 var h=document.getElementById('sumstackl'); if(h)h.innerHTML='';
 SS_LAST='';}
