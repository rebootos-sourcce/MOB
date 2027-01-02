/* ============================================================
   THE DAILY, the Summary's first view, 2 January. The owner approved the
   design as it was shown to him: "All right. For the summary, let's go with
   this... it should just be one person. They shouldn't have their name.
   They're already logged in." So there is no name on it and no switch: six
   panels that turn over, and the date. The words come from engine/thedaily.js.

   NOTHING THAT WAS ON THIS PAGE IS GONE. The four pages (names, sky, numbers,
   design, today's reading) and the left rail that indexes them are the same
   two nodes, #sumbody and #sumstack, painted by the same sumRender. The one
   quiet button moves them into a square pop-up and closing it moves them
   back. Moved and not copied, so there is one of each id and every listener
   already written for them still finds them.
   ============================================================ */
var TDY={up:{}, who:'', last:'', day:0, home:null, back:null};
/* ---- the symbols. A sign is its own glyph, a number is the number, and each
   animal is one solid head with its features cut out of it in the card's own
   colour (.tcut a line, .tfill a shape). ---- */
const TDY_ART={
 Rat:'<circle cx="96" cy="52" r="34" fill="currentColor" stroke="none"/><circle cx="204" cy="52" r="34" fill="currentColor" stroke="none"/><path d="M150 184C122 166 90 132 96 88Q104 50 150 50T204 88C210 132 178 166 150 184Z" fill="currentColor" stroke="none"/><g class="tcut" stroke-width="9"><path d="M124 100h6M170 100h6M118 138l-34-8M118 152l-30 6M182 138l34-8M182 152l30 6M96 52h4M200 52h4"/></g><circle class="tfill" cx="150" cy="158" r="10" stroke="none"/>',
 Ox:'<path d="M92 66C52 70 34 44 40 16c12 22 32 30 62 30M208 66c40 4 58-22 52-50-12 22-32 30-62 30" fill="currentColor" stroke="none"/><path d="M96 46h108c10 30 2 62-14 82v28q-40 26-80 0v-28C94 108 86 76 96 46z" fill="currentColor" stroke="none"/><g class="tcut" stroke-width="9"><path d="M122 86h10M168 86h10M132 142v6M168 142v6"/></g>',
 Tiger:'<path d="M84 62C74 30 92 12 112 22L132 34Q150 30 168 34L188 22C208 12 226 30 216 62Q232 108 204 142Q180 172 150 174Q120 172 96 142Q68 108 84 62Z" fill="currentColor" stroke="none"/><g class="tcut" stroke-width="9"><path d="M150 46v26M130 48l6 20M170 48l-6 20M82 92l22 6M84 116h22M218 92l-22 6M216 116h-22M114 92q12-10 24 4M186 92q-12-10-24 4"/></g><path class="tfill" d="M136 122h28l-14 15z" stroke="none"/><path class="tcut" d="M150 137v9M150 146q-12 12-24 2M150 146q12 12 24 2" stroke-width="7"/>',
 Rabbit:'<path d="M134 96C104 72 92 12 114 6s38 44 34 86M166 96c30-24 42-84 20-90s-38 44-34 86" fill="currentColor" stroke="none"/><ellipse cx="150" cy="132" rx="62" ry="54" fill="currentColor" stroke="none"/><g class="tcut" stroke-width="9"><path d="M119 26l14 44M181 26l-14 44M122 118h8M170 118h8M150 148v10M150 158q-10 10-20 2M150 158q10 10 20 2"/></g><path class="tfill" d="M138 136h24l-12 13z" stroke="none"/>',
 Dragon:'<path d="M150 44L172 56L214 12L208 66L246 76L214 100L238 132L198 132Q192 182 150 184Q108 182 102 132L62 132L86 100L54 76L92 66L86 12L128 56Z" fill="currentColor" stroke="none"/><g class="tcut" stroke-width="9"><path d="M112 86l28 14M188 86l-28 14M130 152h8M162 152h8M120 170q30 12 60 0"/></g>',
 Snake:'<path d="M74 164H200c36 0 36-42 0-42H110c-36 0-36-44 0-44h60c22 0 30-10 30-28" fill="none" stroke="currentColor" stroke-width="30"/><ellipse cx="190" cy="44" rx="40" ry="26" fill="currentColor" stroke="none"/><path d="M228 46h18l10-10M246 46l10 10" stroke-width="7"/><circle class="tfill" cx="197" cy="38" r="7" stroke="none"/>',
 Horse:'<path d="M118 186L132 130L92 146Q62 150 62 122L118 50L122 6L150 36C204 40 238 100 238 186Z" fill="currentColor" stroke="none"/><g class="tcut" stroke-width="9"><path d="M170 58q34 30 40 82M150 66q26 24 32 60M124 78h8M82 120l6 5"/></g>',
 Goat:'<path d="M126 60C112 6 56 8 58 60c2 30 32 36 46 16M174 60c14-54 70-52 68 0-2 30-32 36-46 16" fill="none" stroke="currentColor" stroke-width="17"/><path d="M112 54h76l-12 90q-26 26-52 0z" fill="currentColor" stroke="none"/><path d="M114 96L66 112Q82 132 118 118M186 96l48 16q-16 20-52 6M136 158l14 30 14-30z" fill="currentColor" stroke="none"/><g class="tcut" stroke-width="9"><path d="M126 92h12M162 92h12M140 136l10 8 10-8"/></g>',
 Monkey:'<circle cx="82" cy="96" r="30" fill="currentColor" stroke="none"/><circle cx="218" cy="96" r="30" fill="currentColor" stroke="none"/><circle cx="150" cy="100" r="74" fill="currentColor" stroke="none"/><path class="tfill" d="M150 74C130 50 98 66 104 98c3 14 12 20 12 30 0 20 16 32 34 32s34-12 34-32c0-10 9-16 12-30 6-32-26-48-46-24z" stroke="none"/><g stroke-width="10"><path d="M128 96v6M172 96v6M128 132q22 18 44 0"/></g>',
 Rooster:'<circle cx="112" cy="46" r="20" fill="currentColor" stroke="none"/><circle cx="144" cy="30" r="24" fill="currentColor" stroke="none"/><circle cx="178" cy="44" r="20" fill="currentColor" stroke="none"/><path d="M92 96a58 58 0 01116 0c0 30-16 38-16 58l8 32H92l8-60q-8-12-8-30z" fill="currentColor" stroke="none"/><path d="M204 82l46 20-46 18zM196 128c24 12 22 46 2 46s-18-28-2-46z" fill="currentColor" stroke="none"/><g class="tcut" stroke-width="10"><path d="M164 86h8M190 106h14"/></g>',
 Dog:'<path d="M100 40C60 30 40 70 50 124c6 30 34 26 40 0M200 40c40-10 60 30 50 84-6 30-34 26-40 0" fill="currentColor" stroke="none"/><path d="M90 74q6-48 60-48t60 48v60q-6 48-60 50-54-2-60-50z" fill="currentColor" stroke="none"/><g class="tcut" stroke-width="9"><path d="M120 86h8M172 86h8M150 142v14M150 156q-14 12-28 0M150 156q14 12 28 0"/></g><ellipse class="tfill" cx="150" cy="130" rx="20" ry="13" stroke="none"/>',
 Pig:'<path d="M90 80L74 14l60 28M210 80l16-66-60 28" fill="currentColor" stroke="currentColor"/><ellipse cx="150" cy="108" rx="82" ry="74" fill="currentColor" stroke="none"/><g class="tcut" stroke-width="9"><path d="M108 82h8M184 82h8"/><ellipse cx="150" cy="128" rx="40" ry="28"/><path d="M136 122v12M164 122v12"/></g>'};
const TDY_TINT=['#FFD23F','#8FD0F5','#DDE3EA','#FF8A5C','#B9E28C','#111111'];
function tdySym(c){
 var svg=function(box,body){return '<svg class="tdy-art" viewBox="'+box+'" aria-hidden="true">'+body+'</svg>';};
 var txt=function(t,size,y){return '<text x="150" y="'+y+'" font-size="'+size+'" text-anchor="middle">'+t+'</text>';};
 if(c.need)return svg('40 0 220 190','<path d="M150 50v90M105 95h90" stroke-width="16"/>');
 if(c.k==='animal')return svg(/Ox|Dragon|Goat|Rooster/.test(c.sym)?'26 0 248 190':'40 0 220 190',TDY_ART[c.sym]);
 if(c.k==='path')return svg('40 0 220 190',txt(c.sym,c.sym.length>1?170:205,c.sym.length>1?156:168));
 return svg('40 0 220 190',txt(ZGLYPH[c.sym]+'\uFE0E',175,138));}
/* one panel: a front that is a button and a back that is a button. A panel
   with nothing to read has no back, and its press goes to where the missing
   thing is typed. */
function tdyCard(c,i,all,up){
 var head='<span class="tdy-h">'+c.label+'</span><span class="tdy-w">'+c.what+'</span>';
 var front;
 if(c.need)front=head+tdySym(c)+'<span class="tdy-n tdy-add">Add your '+c.need+'</span>';
 else if(c.k==='all')front=head+'<span class="tdy-mini" style="--tint:'+TDY_TINT[5]+'">'+all.slice(0,5).filter(function(x){return !x.need;}).map(tdySym).join('')+'</span>'
  +'<span class="tdy-n">'+esc(c.name)+'</span>';
 else front=head+tdySym(c)+'<span class="tdy-n">'+esc(c.name)+'</span><span class="tdy-l">'+esc(c.front)+'</span>';
 var open=!c.need&&!!up;
 return '<div class="tdy-c'+(open?' on':'')+'" data-k="'+c.k+'" style="--tint:'+TDY_TINT[i]+';--on:'+(c.k==='all'?'#fff':'#111')+';--i:'+i+'"><div class="tdy-i">'
  +'<button type="button" class="tdy-f"'+(c.need?' data-need="'+esc(c.need)+'"':' aria-expanded="'+open+'"')+(open?' inert':'')+'>'+front+'</button>'
  +(c.need?'':'<button type="button" class="tdy-k"'+(open?'':' inert')+'>'
   +'<span class="tdy-h">'+c.label+(c.k==='all'?'':': '+esc(c.name))+'</span>'
   +'<span class="tdy-s"><span class="tdy-e">In your life</span><span class="tdy-t" data-say="reading">'+esc(c.life)+'</span></span>'
   +'<span class="tdy-s"><span class="tdy-e">Try this today</span><span class="tdy-t">'+esc(c.today)+'</span></span></button>')
  +'</div></div>';}
function tdyHost(){
 var h=document.getElementById('tdy'); if(h)return h;
 var sum=document.getElementById('sum'); if(!sum)return null;
 tdyCss();
 h=document.createElement('div'); h.id='tdy';
 h.innerHTML='<header class="tdy-top"><h1>The Daily</h1>'
  +'<button type="button" class="tdy-more-b" id="tdymore-b" aria-haspopup="dialog" data-tip="Your names, birth chart, numbers and reading.">Full reading</button>'
  +'<span class="tdy-sq"></span><time></time></header>'
  +'<div class="tdy-gift"></div>'
  +'<div class="tdy-talk"><section id="sumtalk" class="sum-talkp" aria-live="polite"></section></div>'
  +'<div class="tdy-row"></div>';
 sum.insertBefore(h,sum.firstChild);
 h.addEventListener('click',tdyClick);
 h.addEventListener('keydown',function(e){
  if(e.key!=='Escape')return;
  var c=e.target.closest&&e.target.closest('.tdy-c.on'); if(c){e.stopPropagation(); tdyTurn(c,false);}});
 return h;}
/* called by sumRender on every repaint. The panels are rewritten only when
   what they say has changed, so a turned card stays turned and the keyboard
   keeps its place. */
function tdyPaint(r,B){
 var h=tdyHost(); if(!h)return;
 var now=new Date(), day=tdyDay(now), who=((CURP&&CURP.id)||'')+'|'+S.who+'|'+day;
 if(who!==TDY.who){TDY.who=who; TDY.up={}; TDY.last='';}
 var cards=tdyRead(CURP,B.sp,day);
 var html=cards.map(function(c,i){return tdyCard(c,i,cards,TDY.up[c.k]);}).join('');
 var row=h.querySelector('.tdy-row');
 /* the compare leaves the turned state out, which the press set on the node */
 var key=JSON.stringify(cards);
 if(key!==TDY.last||!row.firstChild){
  row.classList.toggle('in',!row.firstChild&&!rbStill()); TDY.last=key; row.innerHTML=html;}
 h.classList.toggle('still',rbStill());
 h.querySelector('time').textContent=now.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
 var sq=h.querySelector('.tdy-sq'), had=document.activeElement&&document.activeElement.id==='sumtalkb';
 sq.innerHTML=typeof sumTalkBtn==='function'?sumTalkBtn(r):'';
 if(had){var b=document.getElementById('sumtalkb'); if(b)b.focus();}
 var pn=document.getElementById('sumtalk'); if(pn)pn.innerHTML=sumTalkPanel();
 /* the gift line stays on a new person's first screen (DECISIONS.md, the gift,
    kept at round PK), so it stands here and not behind the button */
 h.querySelector('.tdy-gift').innerHTML=typeof sumGift==='function'?sumGift():'';}
function tdyTurn(c,up){
 var f=c.querySelector('.tdy-f'), k=c.querySelector('.tdy-k'); if(!k)return;
 TDY.up[c.getAttribute('data-k')]=up; c.classList.toggle('on',up);
 f.setAttribute('aria-expanded',String(up)); f.inert=up; k.inert=!up;
 (up?k:f).focus({preventScroll:true});}
function tdyClick(e){
 var t=e.target.closest?e.target:null; if(!t)return;
 if(t.closest('#tdymore-b')){tdyMoreOpen(); return;}
 var f=t.closest('.tdy-f'), k=t.closest('.tdy-k');
 if(f&&f.hasAttribute('data-need')){IQ_WHO=true; setTab(TAB.QUESTIONS); render(); return;}
 if(f||k)tdyTurn(t.closest('.tdy-c'),!!f);}
/* ---- the square pop-up, the Store's own shape (ui/store.js) ---- */
function tdyMoreOpen(){
 if(document.getElementById('tdymore'))return;
 /* the whole rail and not the stack alone: its rows are dressed by rules
    written against #lpanel #sumstack (shell/head.html), and a stack lifted out
    of it loses the lines between its groups */
 var body=document.getElementById('sumbody'), rail=document.getElementById('lpanel'); if(!body)return;
 ppCss(); tdyCss();
 TDY.home=[body,body.parentNode,body.nextSibling]; TDY.rail=rail?[rail,rail.parentNode,rail.nextSibling]:null;
 TDY.back=document.getElementById('tdymore-b');
 var h=document.createElement('div'); h.id='tdymore'; h.className='pp';
 h.setAttribute('role','dialog'); h.setAttribute('aria-modal','true'); h.setAttribute('aria-label','Full reading');
 h.innerHTML='<div class="pp-card tdy-card" tabindex="-1">'
  +'<button type="button" class="pp-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>'
  +'<div class="tdy-cols"></div></div>';
 var cols=h.querySelector('.tdy-cols');
 if(rail)cols.appendChild(rail);
 cols.appendChild(body);
 var sum=document.getElementById('sum');
 /* inside #sum and not on the body: every rule that dresses the old page is
    written against #sum (shell/head.html) */
 sum.appendChild(h); sum.classList.add('tdy-open');
 /* and the shell's fixed layer over the top bar for as long as it is open:
    it is its own stacking level, so the sheet inside it cannot climb out */
 TDY.lift=sum.parentNode;
 while(TDY.lift&&TDY.lift!==document.body&&getComputedStyle(TDY.lift).position!=='fixed')TDY.lift=TDY.lift.parentNode;
 if(TDY.lift&&TDY.lift!==document.body)TDY.lift.style.zIndex='90'; else TDY.lift=null;
 h.addEventListener('click',function(e){
  if(e.target===h||e.target.closest('.pp-x'))tdyShut();
  /* a way in on an unread page opens its own surface, which the pop-up would
     stand over */
  else if(e.target.closest('.sum-start button'))setTimeout(tdyShut,0);});
 void h.offsetWidth; h.classList.add('in');
 h.querySelector('.pp-card').focus({preventScroll:true});}
function tdyShut(){
 var h=document.getElementById('tdymore'); if(!h)return;
 [TDY.rail,TDY.home].forEach(function(x){if(x)x[1].insertBefore(x[0],x[2]&&x[2].parentNode===x[1]?x[2]:null);});
 h.remove();
 var sum=document.getElementById('sum'); if(sum)sum.classList.remove('tdy-open');
 if(TDY.lift)TDY.lift.style.zIndex='';
 var b=TDY.back; if(b&&b.isConnected&&b.getClientRects().length)b.focus();}
if(typeof document!=='undefined')document.addEventListener('keydown',function(e){
 var h=document.getElementById('tdymore'); if(!h)return;
 if(e.key==='Escape'){e.preventDefault(); e.stopPropagation(); tdyShut(); return;}
 if(e.key!=='Tab')return;
 var all=Array.prototype.filter.call(h.querySelectorAll('button,input,[tabindex="0"]'),function(x){return x.getClientRects().length;});
 var i=all.indexOf(document.activeElement), n=all.length;
 e.preventDefault(); all[i<0?0:(i+(e.shiftKey?n-1:1))%n].focus();},true);
function tdyCss(){
 if(document.getElementById('tdy-css'))return;
 var s=document.createElement('style'); s.id='tdy-css';
 s.textContent=[
  /* the page takes the whole width: the left rail is the index of the four
     pages and goes where they went */
  'body.tab-summary #lcol{display:none!important}',
  'html body.tab-summary #stage{grid-column:1/-1}',
  '#sum>#sumbody{display:none}',
  /* #sum carries a transform, which would hold a fixed sheet inside its own box */
  'html body.tab-summary #sum.tdy-open{z-index:90;overflow:visible;transform:none!important;animation:none!important}',
  '#tdy{position:relative;display:grid;grid-template-rows:auto auto auto 1fr;width:100%;min-height:100%;height:100%;box-sizing:border-box;padding:0 16px;color:var(--ink);font-family:var(--sans)}',
  '.tdy-top{display:flex;align-items:center;flex-wrap:wrap;gap:8px 24px;padding:0 0 12px}',
  '#tdy h1{margin:0;font-size:clamp(46px,min(5.2vw,9vh),84px);font-weight:700;letter-spacing:-.05em;line-height:1;color:var(--ink);text-transform:none}',
  '.tdy-more-b{min-height:44px;padding:0 16px;border:1px solid var(--edge-2);border-radius:22px;background:none;color:var(--ink);font:500 14px/1 var(--sans);cursor:pointer}',
  '.tdy-more-b:hover{border-color:var(--ink)}',
  '.tdy-more-b:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
  '.tdy-sq{margin-left:auto}',
  '.tdy-top time{font-size:17px;font-weight:600}',
  /* what SeaQ and the person say floats over the panels, so they hold still */
  '.tdy-talk{position:relative;z-index:6;height:0}',
  '.tdy-talk:has(#sumtalk:empty):not(:has(#sumtype)){display:none}',
  '.tdy-talk>*{position:relative;margin-left:auto!important;width:min(420px,100%);box-sizing:border-box;background:var(--bg)}',
  '.tdy-talk .sum-talkp{margin-bottom:8px}',
  '.tdy-gift>*{margin:0 0 8px;font-size:15px;color:var(--ink)}',
  '.tdy-row{grid-row:4;overflow:clip;overflow-clip-margin:14px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:12px;min-height:0;perspective:2200px}',
  '.tdy-row.in .tdy-c{animation:tdyIn .45s cubic-bezier(.2,1.2,.4,1) backwards;animation-delay:calc(var(--i)*60ms)}',
  '@keyframes tdyIn{from{opacity:0;transform:translateY(40px)}}',
  '.tdy-c{min-width:0;min-height:0;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr)}',
  '.tdy-i{display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);min-height:0;transform-style:preserve-3d;transition:transform .65s cubic-bezier(.3,1.25,.45,1)}',
  '.tdy-c.on .tdy-i{transform:rotateY(180deg)}',
  '#tdy .tdy-f,#tdy .tdy-k{grid-area:1/1;position:relative;display:flex;flex-direction:column;align-items:stretch;min-width:0;min-height:0;box-sizing:border-box;margin:0;padding:clamp(14px,2.2vh,22px) 22px;border:0;border-radius:16px;background:var(--tint);color:var(--on);font-family:var(--sans);text-align:left;text-transform:none;letter-spacing:0;cursor:pointer;backface-visibility:hidden;-webkit-backface-visibility:hidden}',
  '#tdy .tdy-k{transform:rotateY(180deg);justify-content:space-between;gap:8px}',
  /* the black panel keeps an edge on the dark ground */
  '#tdy .tdy-c[data-k=all] .tdy-f,#tdy .tdy-c[data-k=all] .tdy-k{box-shadow:inset 0 0 0 1px rgba(255,255,255,.28)}',
  '#tdy .tdy-f:focus-visible,#tdy .tdy-k:focus-visible{outline:4px solid #1473E6;outline-offset:-6px}',
  '.tdy-h{display:block;font-size:clamp(21px,min(1.8vw,3.4vh),32px);font-weight:700;letter-spacing:-.03em;line-height:1.05}',
  '.tdy-w{display:block;font-size:16px;font-weight:600;margin-top:4px}',
  '.tdy-f>.tdy-art{position:absolute;right:18px;top:16px;width:40%;height:50%;transition:transform .3s cubic-bezier(.2,1.5,.4,1)}',
  '.tdy-f:hover>.tdy-art{transform:scale(1.06) rotate(-2deg)}',
  '.tdy-art{fill:none;stroke:currentColor;stroke-width:11;stroke-linecap:round;stroke-linejoin:round}',
  '.tdy-art text{fill:currentColor;stroke:none;font-weight:700;font-family:var(--sans)}',
  '.tdy-art .tcut{stroke:var(--tint)}.tdy-art .tfill{fill:var(--tint)}',
  '.tdy-n{display:block;margin-top:auto;font-size:clamp(34px,min(3.9vw,7.4vh),72px);font-weight:700;letter-spacing:-.045em;line-height:1;text-wrap:balance}',
  '.tdy-c[data-k=all] .tdy-n{font-size:clamp(26px,min(2.7vw,5vh),50px);letter-spacing:-.03em;line-height:1.05}',
  '.tdy-add,.tdy-c[data-k=all] .tdy-add{font-size:clamp(28px,min(2.6vw,5vh),46px)}',
  '.tdy-l{display:block;margin-top:6px;font-size:clamp(17px,min(1.4vw,2.6vh),24px);font-weight:600;line-height:1.2}',
  '.tdy-mini{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:12px}',
  '.tdy-mini svg{width:100%;height:clamp(36px,7vh,64px)}',
  '.tdy-s{display:block;border-top:3px solid currentColor;padding-top:clamp(6px,1.2vh,12px)}',
  '.tdy-e{display:block;font-size:14px;font-weight:600;margin-bottom:3px}',
  '.tdy-t{display:block;font-size:clamp(17px,min(1.5vw,2.8vh),28px);font-weight:700;letter-spacing:-.02em;line-height:1.15;text-wrap:balance;overflow-wrap:anywhere}',
  '#tdy.still .tdy-i,#tdy.still .tdy-art{transition:none}',
  '@media (prefers-reduced-motion:reduce){#tdy *{animation:none!important;transition:none!important}}',
  '@media (max-width:900px){#tdy{height:auto;padding:0}.tdy-row{grid-template-columns:minmax(0,1fr);grid-template-rows:none;grid-auto-rows:auto}.tdy-c{min-height:290px}.tdy-sq{margin-left:0}.tdy-top time{margin-left:auto}}',
  /* ---- the pop-up. One column of the old page beside its index, each
     scrolling by itself; on a phone the sheet scrolls as one */
  '.pp .tdy-card{width:min(860px,calc(100vw - 24px),calc(100vh - 24px));height:min(860px,calc(100vw - 24px),calc(100vh - 24px));max-height:none;overflow:hidden;padding:56px 16px 16px;align-items:stretch}',
  '.tdy-card .pp-x{position:absolute;top:8px;right:8px}',
  '.pp-card>.tdy-cols{flex:1 1 0;min-height:0;display:grid;grid-template-columns:270px minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:24px;text-align:left}',
  '.tdy-cols>*{min-width:0;overflow:auto}',
  '.tdy-cols>#lpanel{display:block!important;position:static;width:auto;height:auto;max-height:none;margin:0;padding:0;border:0;background:none;box-shadow:none;transform:none}',
  '.tdy-cols>#lpanel>*{display:none!important}.tdy-cols>#lpanel>#sumstack{display:block!important}',
  '.tdy-cols>#sumbody{display:block;padding:0 8px 0 0}',
  '.tdy-cols .sm-grid,.tdy-cols .sg-names{grid-template-columns:minmax(0,1fr)!important}',
  '.tdy-cols .np-body{columns:1!important}',
  '@media (max-width:760px){.pp .tdy-card{width:100%;height:100%;overflow:auto;padding:56px 12px 16px}.pp-card>.tdy-cols{display:flex;flex-direction:column;flex:0 0 auto}.tdy-cols>*{overflow:visible}.tdy-cols>#lpanel{order:2}}'
 ].join('\n');
 document.head.appendChild(s);}
