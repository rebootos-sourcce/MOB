/* ============================================================
   THE SUMMARY'S FOUR PAGES. The owner, 1 January: "the left-hand side needs
   to be broken down by like dividing lines, and each dividing is a group of
   like one page... That way we can get rid of the insight entirely on the
   right side. So the left side is like... the index of the pages."

   The index is sumStackRows (ui/sumstack.js). A press on a row opens its
   group's page in the middle, marks the row and scrolls to that item. Pages 1
   to 3 read the name and the birth and nothing else, so they move only when
   those do. Page 4 reads the field, so it moves with stories and releases.

   THE WORDS are the tables the product already has (SIGN_RUNS, CH_RUNS,
   CE_RUNS, LP_RUNS, HD_LINE_RUNS, NUM_CORE, UNPACK_ELEM, ARCH, DOMAINS, the
   root sentences and the name table), joined by the short lead of each item.
   Whose claim a page is gets said once, under its title.
   ============================================================ */
var SS_PG=0, SS_SEL='', SS_WHO=null;
var SM_TITLE={1:'Your name and your sky',2:'Your numbers',3:'Your human design',4:'You right now'};
var SM_CLAIM={1:'This is what astrology and the Chinese calendar claim. Nothing about you was measured to get it.',
 2:'This is what numerology claims. Nothing about you was measured to get it.',
 3:'This is what Human Design and the Gene Keys claim. Nothing about you was measured to get it.'};
var SM_MISSING='Your birth date, time and place put this page in.';
/* what the label itself means, from the table (gloss.js), on hover and tap */
var SM_WHAT={Sun:'sun sign',Moon:'moon sign',Rising:'rising sign',Year:'year animal','Life path':'life path',Master:'master number',
 Expression:'expression','Soul urge':'soul urge',Personality:'personality',Birthday:'birthday',Maturity:'maturity',
 Profile:'profile','Personality gate':'personality gate','Design gate':'design gate','Gene key':'gene key',
 Root:'root',Domain:'domain','First archetype':'archetype','Second archetype':'archetype'};
/* which of the two skies the person has open on the Field (RE_SEL,
   ui/personas.js). Never pressed, or neither, is both. */
function sumSkies(){
 var v=null; try{v=STORE.get('resel');}catch(e){}
 var w=typeof v==='string'&&v.indexOf('W')>=0, e=typeof v==='string'&&v.indexOf('E')>=0;
 return w===e?{W:1,E:1}:{W:w?1:0,E:e?1:0};}
/* the page to show: the one pressed, else the first once there is a birth to
   read, else the reading. Another person starts over. */
function sumPage(){
 var id=(CURP&&CURP.id)||'';
 if(SS_WHO!==id){SS_WHO=id; SS_PG=0; SS_SEL='';}
 return SS_PG||(sumBirth().sp?1:4);}
function smLow(t){return t.charAt(0).toLowerCase()+t.slice(1);}
function smDay(d){var x=new Date(d+'T12:00:00Z');
 return isNaN(x)?d:x.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});}
/* each names its own placement, so two in one element never print one sentence twice */
function smElem(at,el){var w=el&&UNPACK_ELEM[el.toLowerCase()];
 return w?' Your '+at+' is in '+unpackA(el)+' '+el.toLowerCase()+' sign: '+w+'.':'';}
function smLine(l){return HD_LINE_RUNS[l]?' Line '+l+' '+HD_LINE_RUNS[l]+'.':'';}
/* ONE ITEM'S PARAGRAPH: how it runs through this person */
function sumSay(o,sp,N){
 if(o.miss)return 'Not read yet. This one '+(/^needs/.test(o.miss)?o.miss:'is '+o.miss)+'.';
 var k=o.k, n=o.n, c=NUM_CORE[n]||{};
 var a=c.ex?unpackA(n).replace(/^a/,'A')+' '+n:'';
 if(k==='Born'){var b=sp.birth;
  return 'You were born on '+smDay(b.d)+(b.t?' at '+b.t:'')+(b.p?' in '+b.p:'')+'. The signs and numbers on these pages start from that moment.'
   +(b.t?'':' No birth time is in, so anything that needs the hour is left out.');}
 if(k==='Sun')return 'Your sun sign is the middle of you. A '+sp.sun+' sun '+SIGN_RUNS[sp.sun]+'.'+smElem('sun',sp.sunEl);
 if(k==='Moon')return 'Your moon sign is how you feel things inside. A '+sp.moon+' moon '+SIGN_RUNS[sp.moon]+'.'+smElem('moon',sp.moonEl);
 if(k==='Rising')return 'Your rising sign is what people meet first. '+unpackA(sp.rising).replace(/^a/,'A')+' '+sp.rising+' rising '+SIGN_RUNS[sp.rising]+'.'+smElem('rising',sp.risingEl);
 if(k==='Year')return 'You were born in the year of the '+sp.chinese+'. '+unpackA(sp.chinese).replace(/^a/,'A')+' '+sp.chinese+' '+CH_RUNS[sp.chinese]+'.'
   +(CE_RUNS[sp.celem]?' '+sp.celem+' is its element, and '+smLow(sp.celem)+' '+CE_RUNS[sp.celem]+'.':'');
 if(k==='Life path')return 'This is the long road you are on. You are the one who '+(LP_RUNS[n]||'')+'.';
 if(k==='Master')return '11, 22 and 33 are kept whole and not added down. '+a+' '+c.ex+'.';
 if(k==='Expression')return 'This is how you do things out in the world. '+a+' here '+c.ex+'.';
 if(k==='Soul urge')return 'This is what you want underneath. '+a+' here '+c.so+'.';
 if(k==='Personality')return 'This is what people see before they know you. '+a+' here '+c.pe+'.';
 if(k==='Birthday')return 'This is the knack the day gave you. Day '+N.birthday+' comes to '+n+', and '+smLow(a)+' '+c.ex+'.';
 if(k==='Maturity')return 'This is what grows stronger later in life. '+(N.expression===n?a+' again, so the way you do things only gets stronger.':a+' here '+c.ex+'.');
 if(k==='Profile'){var l=sp.hd.profile.split('/');
  return 'Your profile is two lines, '+l[0]+' and '+l[1]+'.'+smLine(l[0])+smLine(l[1]);}
 if(k==='Personality gate')return 'The sun stood in gate '+sp.hd.personality.gate+' as you were born. This is the side of you that you can see. It is line '+sp.hd.personality.line+', the first number of your profile.';
 if(k==='Design gate')return 'The sun stood in gate '+sp.hd.design.gate+' about three months before you were born. This side shows in your body before you think. It is line '+sp.hd.design.line+', the second number of your profile.';
 if(k==='Gene key')return 'Gate '+sp.gk.gate+' read as a gene key has a stuck side, a gift and a best form. It is '+(sp.gk.gate===sp.hd.personality.gate?'the same gate as your personality side.':'line '+sp.gk.line+'.');
 if(k==='Root')return ssRootsShown(sp).map(function(x){return unpackOf(x.toLowerCase());}).filter(Boolean).join(' ');
 if(k==='Domain')return (S.doms||[]).filter(function(i){return DOMAINS[i];}).map(function(i){return DOMAINS[i].nm+' is '+DOMAINS[i].d.replace(/\. ([a-z])/g,function(a,c){return '. '+c.toUpperCase();})+'.';}).join(' ');
 if(/archetype$/.test(k)){var A=ARCH[archMine()[k==='First archetype'?0:1]];
  return A?'The '+A.nm+' '+A.v+'. '+A.d:'';}
 return '';}
function smButton(what){
 return '<div class="s-do"><button type="button" class="btn pri" data-sumgo="who">'+(what==='name'?'Add your name':'Add your birth details')+'</button></div>';}
function smItem(o,sp,N){
 var v=o.miss?'Not read yet':o.k==='Born'?esc(smDay(sp.birth.d))+(sp.birth.p?'<span class="ss-x">'+esc(sp.birth.p)+'</span>':''):o.v;
 var say=SM_WHAT[o.k]?unpackOf(SM_WHAT[o.k]):'';
 return '<article class="sm-it'+(o.k===SS_SEL?' on':'')+'" data-ss="'+esc(o.k)+'">'
  +'<h3><span class="sm-ic" aria-hidden="true">'+o.mark+'</span><span'+(say?' class="tipu" tabindex="0" data-tip-k="'+esc(o.k)+'" data-tip="'+esc(say)+'"':'')+'>'+esc(o.k)+'</span></h3>'
  +'<div class="sm-v">'+v+'</div><p class="sm-p" data-say="'+(o.miss?'empty':'reading')+'">'+esc(sumSay(o,sp,N))+'</p></article>';}
/* THE WHOLE MIDDLE: the nameplate with SeaQ, the talk under it, the page */
function sumPageHtml(r,rows){
 var pg=sumPage(), B=sumBirth(), sp=B.sp, N=B.N;
 var mine=rows.filter(function(x){return x.pg===pg;});
 var items=mine.filter(function(x){return x.k!=='Name'&&x.k!=='Today';});
 var body='', claim=SM_CLAIM[pg];
 if(pg===1){
  var names=sumNames(), name=sumRealName();
  body=names?'<div data-ss="Name">'+names+'</div>'
   :'<div class="sm-empty" data-ss="Name"><p data-say="empty">'+(name?'There is no meaning on file for '+esc(name)+'.':'Your name goes at the top of this page.')+'</p>'+(name?'':smButton('name'))+'</div>';}
 /* no birth: one plain line and the one button, and whatever the name alone
    can still read */
 if(pg<4&&!sp){
  var read=items.filter(function(x){return !x.miss;});
  if(!read.length)claim='';
  body+=(read.length?'<div class="sm-grid">'+read.map(function(o){return smItem(o,sp,N);}).join('')+'</div>':'')
   +'<div class="sm-empty"><p data-say="empty">'+SM_MISSING+'</p>'+smButton('birth')+'</div>';
 }else if(pg<4){
  var cards=items.map(function(o){return smItem(o,sp,N);}).join('');
  if(pg===1)cards+=sumPlate(B);
  var miss=items.filter(function(x){return x.miss;});
  body+='<div class="sm-grid" data-n="'+items.length+'">'+cards+'</div>'
   +(miss.length?smButton(miss.length===1&&miss[0].k==='Name numbers'?'name':'birth'):'');
 }else{
  items=items.filter(function(x){return !x.miss;});
  body='<div data-ss="Today">'+(r.unread?sumUnread(r):formulaBarHtml(formulaRead(r)))+'</div>'
   +(items.length?'<div class="sm-grid sm-four">'+items.map(function(o){return smItem(o,sp,N);}).join('')+'</div>':'')
   +(r.unread?'':'<section class="sg-card sg-story" data-grp="story"><div class="s-readbox sg-flat">'+sumStory(r)+'</div></section>');}
 return sumWho(r,B,!r.unread)
  +'<section id="sumtalk" class="sum-talkp" aria-live="polite">'+(typeof sumTalkPanel==='function'?sumTalkPanel():'')+'</section>'
  +'<div class="sm-page" data-pg="'+pg+'"><h2 class="sm-title">'+SM_TITLE[pg]+'</h2>'
  +(claim&&(pg<4)?'<p class="sm-claim" data-say="disclosure">'+claim+'</p>':'')+body+'</div>';}
/* A PRESS ON A ROW OPENS ITS PAGE, marks it and brings it into view */
function ssPress(b){
 SS_PG=+b.getAttribute('data-pg'); SS_SEL=b.getAttribute('data-tip-k');
 var k=SS_SEL;
 sumTalkStop(); sumRender();
 var h=document.getElementById('sumbody');
 var at=[].filter.call(h.querySelectorAll('[data-ss]'),function(x){return x.getAttribute('data-ss')===k;})[0];
 var top=h.querySelector('.sm-title'), first=b.classList.contains('ss-first')||k==='Name';
 var go=first||!at?top:at;
 if(go){var q=go.getBoundingClientRect();
  if(q.top<60||q.bottom>innerHeight-20)go.scrollIntoView({block:'start'});}}
document.addEventListener('click',function(e){
 var t=e.target&&e.target.closest?e.target:null; if(!t)return;
 var b=t.closest('#sumstackl .ss-bar'); if(b){ssPress(b); return;}
 /* the one button an empty page has: the form that takes the name and birth */
 if(t.closest('#sumbody [data-sumgo]')){IQ_WHO=true; setTab(TAB.QUESTIONS); render();}});
document.addEventListener('keydown',function(e){
 if((e.key!=='Enter'&&e.key!==' ')||!e.target||!e.target.matches||!e.target.matches('#sumstackl .ss-bar'))return;
 e.preventDefault(); ssPress(e.target);});
