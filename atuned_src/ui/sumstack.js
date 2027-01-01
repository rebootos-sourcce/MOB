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
   passes {c,v}: the colour and how far across, 0 to 100. */
function ssBar(k,mark,v,tip,miss,fill){
 return '<li class="ss-bar'+(fill?' ss-fill':'')+'" tabindex="0" role="button" aria-pressed="false" data-tip-k="'+esc(k)+'" data-tip="'+esc(tip)+'"'
  +(fill?' style="--c:'+esc(fill.c)+';--v:'+(+fill.v).toFixed(1)+'"':'')+'>'
  +'<span class="ss-ic" aria-hidden="true">'+mark+'</span>'
  +'<span class="ss-k">'+esc(k)+'</span>'
  +'<span class="ss-v">'+v+'</span>'
  +(miss?'<span class="ss-miss" data-say="empty">'+esc(miss)+'</span>':'')+'</li>';}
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
function ssPlain(a){return Array.prototype.slice.call(arguments).filter(Boolean).join(' ');}
function sumStackHtml(r){
 var p=PEOPLE[S.who]||PEOPLE[0], sp=spiritual(p.nm)||spiritualOf(bornAsBirth(CURP));
 /* no birth: the Born bar, and what unlocks the rest */
 if(!sp)return ssBar('Born',ssSvg(SYSGLYPH.born),SS_DASH,
  'Date, time and place of birth unlock the sun, moon, rising, the year animal, the life path and the gene key.',
  'needs a birth date, time and place');
 /* the name's numbers only off a name that is somebody's, for the reason
    spNumRows gives: a blank profile's roster name is the word You */
 var N=numFullName(CURP)?numerologyOf(p.nm,CURP):null;
 var AX=(!r.unread&&typeof archExprAll==='function')?archExprAll():null;
 /* the same three gaps renderSpirit names, in the same words. An untimed birth
    is refused for its day and not its offset, so needsTime is read first. */
 var noPlace='needs a birthplace the instrument can locate';
 var noZone=sp.needsTime?'needs a birth time'
  :!sp.needsZone?'the clocks changed at that hour'
  :sp.birth.z?'needs a time zone the instrument can read':'needs a birth time zone';
 var rows=[];
 /* BORN: the day, and under it the place. The tip carries the time and the
    zone, which is the line renderSpirit's Born tile gives. */
 var bornSay=[sp.birth.d,sp.birth.t].filter(Boolean).join(' ')+(sp.birth.p?', '+sp.birth.p:'')+(sp.birth.z?', '+sp.birth.z:'');
 rows.push(ssBar('Born',ssSvg(SYSGLYPH.born),
  esc(sp.birth.d)+(sp.birth.p?'<span class="ss-x">'+esc(sp.birth.p)+'</span>':''),bornSay));
 /* SUN, MOON, RISING. A sign nobody read is a dash and the reason under it. */
 function sign(k,z,nm,why){
  return z?ssBar(k,ssSign(z),esc(z),ssPlain(unpackOf(nm),unpackOf(z,'sign')))
   :ssBar(k,ssSvg(SYSGLYPH.W),SS_DASH,'Not read. '+why.charAt(0).toUpperCase()+why.slice(1)+'.',why);}
 rows.push(sign('Sun',sp.sun,'sun sign',noZone));
 rows.push(sign('Moon',sp.moon,'moon sign',noZone));
 rows.push(sign('Rising',sp.rising,'rising sign',sp.needsTime?'needs a birth time':sp.needsPlace?noPlace:noZone));
 /* YEAR: the element and the animal, one reading, wearing the element's mark */
 var cic=(typeof CELEM_IC!=='undefined'&&CELEM_IC[sp.celem])||SYSGLYPH.E;
 rows.push(sp.chinese
  ?ssBar('Year',ssSvg(cic),esc(sp.celem+' '+sp.chinese),
    ssPlain(unpackOf('year animal'),unpackOf(sp.chinese,'animal'),unpackOf('year element'),unpackOf(sp.celem,'year')))
  :ssBar('Year',ssSvg(SYSGLYPH.E),SS_DASH,'Not read. Needs a birth time.','needs a birth time'));
 /* THE NUMBERS. Life path and a master number come off the birth date alone;
    the other five need the full name. Without one they are a single bar, not
    five dashes in a column. */
 rows.push(ssBar('Life path',ssSvg(NUMFIELD_IC.path),esc(String(sp.lp)),
  ssPlain(unpackOf('life path'),unpackOf('path:'+sp.lp))||'Life path '+sp.lp+'.'));
 if(sp.master)rows.push(ssBar('Master',ssSvg(NUMFIELD_IC.master),esc(String(sp.master)),
  unpackOf('master number')||'Master number '+sp.master+'.'));
 if(N){
  [['expression','Expression'],['soul','Soul urge'],['personality','Personality'],['birthday','Birthday'],['maturity','Maturity']]
   .forEach(function(x){var v=N[x[0]]; if(v===null||v===undefined)return;
    rows.push(ssBar(x[1],ssSvg(NUMFIELD_IC[x[0]]||''),esc(String(v)),unpackOf(x[1].toLowerCase())||x[1]+' '+v+'.'));});
 }else rows.push(ssBar('Name numbers',ssSvg(NUMFIELD_IC.expression),SS_DASH,
  'Expression, soul urge, personality, birthday and maturity are read off your full name.','needs your full name'));
 /* THE DESIGN READING: the profile, the two gates and the gene key */
 var gnum=function(g){return g.gate+'.'+g.line;};
 function gate(k,ic,g,tipk){
  return g?ssBar(k,ssSvg(ic),esc('gate '+gnum(g)),ssPlain(unpackOf(tipk),unpackOf('gate'),unpackOf('line')))
   :ssBar(k,ssSvg(ic),SS_DASH,'Not read. '+noZone.charAt(0).toUpperCase()+noZone.slice(1)+'.',noZone);}
 rows.push(sp.hd.profile
  ?ssBar('Profile',ssSvg(DESIGNFIELD_IC.profile),esc(sp.hd.profile),unpackOf('profile')||'Profile '+sp.hd.profile+'.')
  :ssBar('Profile',ssSvg(DESIGNFIELD_IC.profile),SS_DASH,'Not read. '+noZone.charAt(0).toUpperCase()+noZone.slice(1)+'.',noZone));
 rows.push(gate('Personality gate',DESIGNFIELD_IC.personality,sp.hd.personality,'personality gate'));
 rows.push(gate('Design gate',DESIGNFIELD_IC.design,sp.hd.design,'design gate'));
 rows.push(sp.gk.gate!=null
  ?ssBar('Gene key',ssSvg(DESIGNFIELD_IC.genekey),esc(gnum(sp.gk)),ssPlain(unpackOf('gene key'),unpackOf('gate'),unpackOf('line')))
  :ssBar('Gene key',ssSvg(DESIGNFIELD_IC.genekey),SS_DASH,'Not read. '+noZone.charAt(0).toUpperCase()+noZone.slice(1)+'.',noZone));
 /* ROOT: the one the sun gives at birth, then every root the chosen domains
    sit under, then any the person added, each once */
 var roots=stackSet().dom?ssRoots(sp):[sp.root].concat(S.roots||[]).filter(function(x,i,a){return x&&a.indexOf(x)===i;});
 rows.push(roots.length
  ?ssBar('Root',ssSvg(glyphPath(ROOTGLYPH[roots[0]])),esc(roots.join(', ')),
    roots.map(function(x){return unpackOf(x.toLowerCase());}).filter(Boolean).join(' ')||roots.join(', ')+'.')
  :ssBar('Root',ssSvg(glyphPath(ROOTGLYPH.Architect)),SS_DASH,'The root is the part of the blueprint your sun element and your domains sit under.','not chosen'));
 /* DOMAIN */
 /* the blank's own domain and archetypes are not chosen ones (stackSet) */
 var set=stackSet();
 var doms=set.dom?(S.doms||[]).filter(function(i){return DOMAINS[i];}):[];
 rows.push(doms.length
  ?ssBar('Domain',ssSvg(glyphPath(DOMAINS[doms[0]].ic)),esc(doms.map(function(i){return DOMAINS[i].nm;}).join(', ')),
    doms.map(function(i){return DOMAINS[i].nm+'. '+DOMAINS[i].d;}).join(' '))
  :ssBar('Domain',ssSvg(glyphPath(DOMAINS[0].ic)),SS_DASH,unpackOf('domain')||'A domain is a named part of your blueprint.','not chosen'));
 /* THE TWO ARCHETYPES, the only bars that fill. The figure is how fully each
    is expressed and the colour is its seat's. */
 [['First archetype',0],['Second archetype',1]].forEach(function(x){
  var i=set.arc?archMine()[x[1]]:undefined, A=ARCH[i];
  if(!A){rows.push(ssBar(x[0],ssSvg(glyphPath(ARCH[0].ic)),SS_DASH,unpackOf('archetype')||'An archetype is a kind of character.',archSelfOn()?'no single one':'not chosen')); return;}
  var ax=AX&&AX[i]!=null?AX[i]:null, f=ax!=null?fmtPct('archetype',ax):'';
  var shown=f&&f!==PCT_DASH?f:'';
  rows.push(ssBar(x[0],ssSvg(glyphPath(A.ic)),esc(A.nm)+(shown?'<i class="ss-f">'+esc(shown)+'</i>':''),
   A.nm+'. '+A.d+(shown?' Expressed '+shown+'.':''),'',
   ax!=null&&shown?{c:seatCol(A.b),v:ax*100}:null));});
 return rows.join('');}
function sumStackPaint(r){
 var h=document.getElementById('sumstackl'); if(!h)return;
 var html=r?sumStackHtml(r):'';
 if(!(html===SS_LAST&&h.innerHTML)){SS_LAST=html; h.innerHTML=html;}
 var fig=[];
 [].forEach.call(h.querySelectorAll('.ss-bar'),function(row){var k=row.getAttribute('data-tip-k');
  fig.push({k:'v:'+k,el:row.querySelector('.ss-f')},{k:'w:'+k,el:row.classList.contains('ss-fill')?row:null,p:'--v'});});
 figMove('stack',fig);
 ssMark();}
/* leaving the Summary empties the bars, as it empties the page: a hidden
   surface never sits in the document asserting a stale reading */
function sumStackClear(){
 var h=document.getElementById('sumstackl'); if(h)h.innerHTML='';
 SS_LAST='';}

/* ============================================================
   A PRESSED BAR IS READ IN THE INSIGHT PANEL. The owner, 1 January: "I'm
   clicking on the left-hand panel, and nothing's happening, and my right-hand
   column is doing nothing." A bar only ever had a hover. A press picks it and
   the panel says what it is, what it means for this person and whose claim
   that is, in the words the app already holds (gloss.js, the bar's own tip).
   The panel is not blank on arrival: it opens on the sun sign, or the first
   bar where there is none. An archetype or a domain has a reading of its own,
   so it is opened there. Anything else picked on the page is read as before.
   ============================================================ */
var SS_SEL='';
var SS_CLAIM={Sun:'astrology',Moon:'astrology',Rising:'astrology',Year:'the Chinese calendar',
 'Life path':'numerology',Master:'numerology',Expression:'numerology','Soul urge':'numerology',Personality:'numerology',
 Birthday:'numerology',Maturity:'numerology','Name numbers':'numerology',Profile:'Human Design',
 'Personality gate':'Human Design','Design gate':'Human Design','Gene key':'the Gene Keys'};
var SS_WHAT={Sun:'sun sign',Moon:'moon sign',Rising:'rising sign',Year:'year animal','Life path':'life path',Master:'master number',
 Expression:'expression','Soul urge':'soul urge',Personality:'personality number',Birthday:'birthday',Maturity:'maturity',
 Profile:'profile','Personality gate':'personality gate','Design gate':'design gate','Gene key':'gene key',
 Root:'root','First archetype':'archetype','Second archetype':'archetype',Domain:'domain'};
function ssBars(){return [].slice.call(document.querySelectorAll('#sumstackl .ss-bar'));}
function ssNow(){
 var all=ssBars(), by=function(k){return all.filter(function(b){return b.getAttribute('data-tip-k')===k;})[0];};
 return (SS_SEL&&by(SS_SEL))||(by('Sun')&&!by('Sun').querySelector('.ss-miss')?by('Sun'):all[0])||null;}
function ssMark(){
 var on=S.tab===TAB.SUMMARY&&!insSelNow()?ssNow():null;
 ssBars().forEach(function(b){var y=b===on; b.classList.toggle('on',y); b.setAttribute('aria-pressed',String(y));});}
/* the value as the bar prints it, its place and its figure apart */
function ssVal(b){
 var v=b.querySelector('.ss-v').cloneNode(true);
 [].forEach.call(v.querySelectorAll('.ss-x,.ss-f'),function(x){x.parentNode.removeChild(x);});
 return v.textContent.trim();}
function ssRead(b){
 var k=b.getAttribute('data-tip-k'), v=ssVal(b), tip=b.getAttribute('data-tip')||'';
 var miss=b.querySelector('.ss-miss'), what=SS_WHAT[k]?unpackOf(SS_WHAT[k]):'', claim=SS_CLAIM[k], means='';
 var f=b.querySelector('.ss-f');
 if(miss){means='Not read yet. This one '+(/^needs/.test(miss.textContent)?miss.textContent:'is '+miss.textContent)+'.';}
 else if(k==='Sun'||k==='Moon'||k==='Rising')means=unpackOf(v,'sign');
 else if(k==='Year'){var w=v.split(' '); means=[unpackOf(w[1],'animal'),unpackOf(w[0],'year')].filter(Boolean).join(' ');}
 else if(claim==='numerology')means=unpackOf('path:'+v);
 else if(!claim)means=k==='Born'?'The day and place the signs and numbers here are worked out from.':tip;
 var out=[];
 if(what)out.push(['What it is',what]);
 out.push([miss?'Yours':'Yours: '+v+(f?' '+f.textContent:''),means]);
 if(claim)out.push(['Who says so','This is what '+claim+' says. Nothing about you was measured to get it.']);
 return {k:k,v:miss?'':v,paras:out.filter(function(x){return x[1]||!miss;})};}
/* true when the panel is this one's to paint */
function sumInsight(host){
 if(S.tab!==TAB.SUMMARY||insSelNow())return false;
 var b=ssNow(); if(!b)return false;
 var x=ssRead(b);
 host.innerHTML='<div class="ss-rd" data-ss="'+esc(x.k)+'"><div class="ss-rdk">'+esc(x.k)+'</div>'
  +'<h3 class="ss-rdv">'+esc(x.v||'Not read yet')+'</h3>'
  +x.paras.map(function(p){return '<p class="ins-p"><b>'+esc(p[0])+'</b>'+(p[1]?'<br>'+esc(p[1]):'')+'</p>';}).join('')+'</div>';
 ssMark(); return true;}
function ssPress(b){
 var k=b.getAttribute('data-tip-k');
 rdClose(); insClear(); S.pin=null; SS_SEL=k;
 var A=/archetype$/.test(k)?ARCH[archMine()[k==='First archetype'?0:1]]:null;
 var D=k==='Domain'?DOMAINS[(S.doms||[])[0]]:null;
 if((A||D)&&!b.querySelector('.ss-miss')){insDoor(A?'arch':'dom',(A||D).nm); insTake();}
 insRefresh(); ssMark();
 var h=document.getElementById('insight'), r=h&&h.getBoundingClientRect();
 if(h&&r.height&&(r.top<0||r.top>innerHeight-80))h.scrollIntoView({block:'start'});}
document.addEventListener('click',function(e){
 var b=e.target&&e.target.closest&&e.target.closest('#sumstackl .ss-bar'); if(b)ssPress(b);});
document.addEventListener('keydown',function(e){
 if((e.key!=='Enter'&&e.key!==' ')||!e.target||!e.target.matches||!e.target.matches('#sumstackl .ss-bar'))return;
 e.preventDefault(); ssPress(e.target);});
