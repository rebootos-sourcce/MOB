/* ============================================================
   THE CARDS THAT OPEN, 25 December. The owner: "I kind of want like a secret
   panel to show up on the right-hand side that's been there all along, but
   becomes visible as new rituals, releases, or whatever become, or avatar
   options become available", "what is this about? And what does this connect
   to?" and "can these be cards instead of taking up this entire whole right
   panel? That way, the functionality remains consistent between some of our
   other areas."

   WHAT IT IS. Up to three cards at the foot of the right panel, under Insight
   and inside its frame, newest first, one open at a time. openedRead
   (engine/opened.js) says what is open. This file draws that, and a press
   here is a press of the thing's own door: the quest page's Yes and No, Quick
   Release, the first session's step. Nothing starts and nothing is kept until
   the person presses.

   IT IS NOT A POP-UP, and that is a ruling of 22 December: "I don't want any
   pop ups there." It takes room in the panel and pushes nothing off the page.
   On a phone it is a block in the page and scrolls with it. It never takes the
   focus. A new card waits while CQ is talking, a release is running or the
   person is typing.

   THE CARD IS THE IMPRINTS CARD. "Schedule ritual" (impSchedHtml,
   ui/storyui.js) is the one card already in the right panel that opens and
   folds, and these wear its classes. Its rules are scoped to that page in
   head.html, so they are read off the sheet at run time (rvSkin) and never
   typed a second time: change that card and these change with it. Only what
   the design adds is written here.

   ITS OWN CONTAINER BESIDE #rpanel, because the rail's renderer writes
   #insight whole and would delete a child of it on the way past.
   ============================================================ */
var RV={el:null, sel:null, up:{}, pid:null, key:'', cards:[], q:false, t:0, fresh:null, whole:false, run:null, runId:null, tab:null, unhold:null, foc:false, shut:null, n:0, html:''};
var RV_IC={
 ritual:'M12 5a7 7 0 100 14 7 7 0 000-14 M12 9.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5',
 release:'M7 18a5 5 0 0110 0 M9 13V8 M12 12V5 M15 13V8',
 side:'M7 21V4 M7 4h10l-2.5 3.5L17 11H7',
 avatar:'M12 3.5a3 3 0 100 6 3 3 0 000-6 M5.5 20a6.5 6.5 0 0113 0',
 story:'M4 5h16v11H9l-5 4z', thread:'M3 12c3-6 6-6 9 0s6 6 9 0',
 place:'M12 20.5c4-4.6 6-7.7 6-10.5a6 6 0 10-12 0c0 2.8 2 5.9 6 10.5z M12 8a2 2 0 100 4 2 2 0 000-4',
 sab:'M9 7a5 5 0 100 10A5 5 0 009 7z M15 7a5 5 0 100 10 5 5 0 000-10z',
 points:'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z',
 chev:'M6 9.5l6 5.5 6-5.5'};
var RV_COL={ritual:'#9AA3F2', release:'#49BDE2', side:'#4FD1A0', story:'#DEBE59', avatar:'#49BDE2'};
/* a press on a card is not the first tap on the Story page (ui/storyui.js) */
if(typeof SRC_TAP_SKIP==='string')SRC_TAP_SKIP+=',.rvp';
function rvIc(d,s){return '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+esc(d)+'"/></svg>';}
var RV_RANK={first:0, release:1, ritual:2, side:3, avatar:4};
function rvPhone(){return matchMedia('(max-width:900px)').matches;}
function rvDay(t,m){return new Date(t).toLocaleDateString(undefined,{day:'numeric',month:m||'long'});}
function rvToday(t){return new Date(t).toDateString()===new Date().toDateString();}
function rvCap(s){s=String(s||''); return s.charAt(0).toUpperCase()+s.slice(1);}
/* CQ asks this before it brings a ritual up by name, so one thing is not
   offered in two places (ui/storyui.js) */
function rvCarries(k){return RV.cards.some(function(c){return c.k===k||(c.k==='first'&&c.step==='do'&&k==='ritual');});}

/* ---------------- what each card says ----------------
   nm the name, kind and v the second line, about what it is, why the fact
   about them that opened it, to the things it connects to. A connection the
   record does not hold is left out and never guessed. */
function rvStoryMark(e){return {ic:RV_IC.story, nm:rvDay(e.t,'short'), t:'Story', tip:unpackOf('story'), go:'story', a:e.t};}
function rvOf(c){
 if(c.k==='first')return c;
 if(c.k==='side'&&c.pick)return {nm:c.def.title, kind:'Side quest', term:'side quest', ic:RV_IC.side, c:RV_COL.side,
  about:questSabLine(c.pick), to:[], ask:'Do you want to run a side quest?', no:'Not now',
  go:c.pick.bite?'Release it now':'', mid:'Add to my ritual'};
 if(c.k==='side'){
  var d=c.def, r=c.rcpt, e=r&&r.entry&&((CURP.story&&CURP.story.entries)||[]).filter(function(x){return x&&x.t===r.entry;})[0], nm=r&&hubRcptNm(r), to=[];
  if(e)to.push(rvStoryMark(e));
  var main=d.kind==='main';
  d.arch.slice(0,1).forEach(function(a){var n=questArchNm(a), A=avArchByName(n);
   to.push({ic:A?A.ic:RV_IC.avatar, nm:n, t:'Archetype', tip:unpackOf(n,'archetype'), go:'arch', a:n});});
  d.pats.map(questPat).filter(function(x){return x&&x.kind==='saboteur';}).slice(0,1).forEach(function(x){
   to.push({ic:RV_IC.sab, nm:x.nm, t:'Saboteur', tip:unpackOf('saboteur'), go:'sab', a:x.nm});});
  return {nm:d.title, kind:main?'Main quest':'Side quest', term:main?'quest':'side quest', v:d.days+(d.days===1?' day':' days'), ic:RV_IC.side, c:RV_COL.side, about:d.intention,
   why:c.after.on==='release'?'You finished releasing '+(nm||'something')+'.':'You finished a '+c.after.on+'.', to:to, ask:'Do you wish to take it?', no:'No', go:'Yes'};}
 if(c.k==='ritual')return {nm:'Carry on?', kind:'Ritual', term:'ritual', ic:RV_IC.ritual, c:RV_COL.ritual,
  about:ritName(c.plan.steps)+(c.plan.days===7?', for another week.':', for another '+c.plan.days+' days.'), to:[], no:'No', go:'Yes'};
 if(c.k==='release'){
  var mine=lucStory(c.entry.text); if(!mine)return null;
  var said=storyOpen(mine), t=[rvStoryMark(c.entry)];
  if(c.ref)t.push({ic:RV_IC.thread, nm:c.thread, t:'Story thread', tip:unpackOf('story thread'), go:'thread', a:c.ref.id||''});
  c.places.slice(0,1).forEach(function(b){t.push({ic:RV_IC.place, nm:(PMBANDS.filter(function(x){return x.b===b;})[0]||{nm:b}).nm, t:'Place', tip:'You named this place in the story, or said yes to it.', go:'place', a:b});});
  return {nm:c.ref?rvCap(c.thread):'Let some of it go?', kind:'Release', term:'release', v:qpgMin(CQ_SIZES[0])+' min', ic:RV_IC.release, c:RV_COL.release,
   about:'Let go of what you said, one line at a time.', why:rvToday(c.entry.t)?'You told this story today.':'You told this story on '+rvDay(c.entry.t)+'.',
   quote:said, to:t, no:'Not now', go:'Release it'};}
 return null;}

/* ---------------- drawing ---------------- */
function rvHtml(c){
 var o=c.card, on=RV.sel===c.id, f=c.k==='first', id='rvc-'+c.id.replace(/[^\w-]/g,'_');
 return '<section class="r11-sch rvc-card'+(f?' fst':'')+'"'+(f?' id="fst"':'')+' data-rv="'+esc(c.id)+'" data-open="'+(on?1:0)+'" style="--c:'+o.c+'">'
  +'<button type="button" class="r11-schb" data-rvact="fold" aria-expanded="'+on+'" aria-controls="'+id+'" data-tip-t="'+esc(o.kind)+'" data-tip="'+esc(unpackOf(o.term))+'">'
  +'<span class="rvc-ti">'+rvIc(o.ic,17)+'</span><span class="rvc-nm"><span class="rvc-h'+(f?' fst-h':'')+'">'+esc(o.nm)+'</span><small>'+esc(o.kind)+(o.v?' \u00b7 '+esc(o.v):'')+'</small></span>'
  +'<span class="r11-chev">'+rvIc(RV_IC.chev,18)+'</span></button>'
  +(on?'<div class="r11-schp" id="'+id+'"><p class="rvc-l" data-say="reading">'+esc(o.about)+'</p>'+(o.why?'<p class="rvc-l rvc-why" data-say="reading">'+esc(o.why)+'</p>':'')
   +(o.quote?'<blockquote class="rvc-q">'+esc(o.quote)+'</blockquote>':'')
   +(o.to.length?'<div class="rvc-to" style="--n:'+o.to.length+'">'+o.to.map(function(m,i){
     return '<button type="button" class="'+(f&&m.go==='ach'?'fst-sym':'')+'" data-rvact="to" data-i="'+i+'" aria-label="'+esc(m.t+', '+m.nm)+'" data-tip-t="'+esc(m.t)+'" data-tip="'+esc(m.tip)+'">'+rvIc(m.ic,18)+'<span'+(m.go==='points'?' data-say="value"':'')+'>'+esc(m.nm)+'</span></button>';}).join('')+'</div>':'')
   +(o.ask?'<p class="rvc-l" data-say="question">'+esc(o.ask)+'</p>':'')
   +'<div class="rvc-b"><button type="button" class="rvc-no'+(f?' fst-x':'')+'"'+(f?' id="fstx"':'')+' data-rvact="no">'+esc(o.no)+'</button>'
   +(o.mid?'<button type="button" class="rvc-mid" data-rvact="mid">'+esc(o.mid)+'</button>':'')
   +(o.go?'<button type="button" class="rvc-go'+(f?' fst-go':'')+'"'+(f?' id="fstgo"':'')+' data-rvact="go">'+esc(o.go)+'</button>':'')+'</div></div>':'')+'</section>';}
/* where the cards go on the page on show: the foot of the right panel; on the
   Story page, which has none, the space right of the circle; on a phone, the
   page itself. Nowhere, on a page with no room made for them, and then they
   wait for the next one. */
function rvPlace(){
 var ph=rvPhone(), stage=document.querySelector('.mid>.stage'), rc=document.getElementById('rcol'), rp=document.getElementById('rpanel');
 var story=S.tab===TABREAL(TAB.STORY)&&!(typeof STV!=='undefined'&&STV&&STV.dash);
 if(story){
  var d=tutBlocks().disc, s=stage&&stage.getBoundingClientRect(), qr=document.querySelector('#story .st-qrl');
  if(!d||!s)return null;
  if(!ph&&s.right-d.x-d.r>=RV_SOLO+32)return {k:'solo', el:stage};
  return qr&&qr.offsetWidth?{k:'under', el:qr, stage:stage}:null;}
 /* under 1180 the page is one column and the right panel goes below or away
    (head.html), so there the cards stand under the figure as on a phone */
 if(!matchMedia('(max-width:1180px)').matches)return rc&&rp&&rc.offsetWidth&&rp.offsetWidth?{k:'rail', el:rc}:null;
 return stage&&stage.offsetWidth?{k:'page', el:stage}:null;}
var RV_SOLO=323;
/* the rail's plate is left exactly as it is. The first build moved its border
   to the column so the two could share one frame, which made Insight two pixels
   narrower and rewrapped every line in it as the card arrived. So the cards
   stand on a plate of the panel's own surface over its foot, and Insight is
   given that much more to scroll, so its last line can still be read. */
var RV_ROOM=['padding-bottom','scroll-padding-bottom','height','min-height','overflow-y','box-sizing'];
function rvFrame(on){
 document.body.classList.toggle('rvc-on',on);
 var rp=document.getElementById('rpanel'), rc=document.getElementById('rcol'), w=document.querySelector('.rvw');
 if(!rp||!rc)return null;
 if(!on){if(w)w.remove(); RV_ROOM.forEach(function(k){rp.style.removeProperty(k);}); return null;}
 if(!w){w=document.createElement('div'); w.className='rvw'; w.innerHTML='<div class="rvf"><div class="rvc-veil"><i></i></div><div class="rvc-div"></div></div>';}
 if(w.parentNode!==rc)rc.appendChild(w);
 /* a panel is as tall as what is in it, so Ritual's ran off the foot of the
    window with the card at the end of it, and Insight's grew by the room it was
    given to scroll. While a card is up it ends with the page beside it. */
 var up=rp.scrollTop; RV_ROOM.forEach(function(k){rp.style.removeProperty(k);});
 var st=document.querySelector('.mid>.stage').getBoundingClientRect(), t=rp.getBoundingClientRect().top, h=Math.round(Math.min(rp.offsetHeight,st.bottom-t));
 [['box-sizing','border-box'],['height',h+'px'],['min-height','0'],['overflow-y','auto']].forEach(function(x){rp.style.setProperty(x[0],x[1],'important');});
 rp.scrollTop=up;
 var s=getComputedStyle(rp); w.querySelector('i').style.cssText='height:'+rp.clientHeight+'px;background:'+s.background;
 w.style.top=(rp.offsetTop+rp.clientTop)+'px'; w.style.height=rp.clientHeight+'px'; w.style.borderRadius=s.borderRadius;
 w.style.setProperty('--rvh',Math.round(rp.clientHeight*.66)+'px');
 return w.firstChild;}
function rvMount(P){
 var el=RV.el, st=document.querySelector('.mid>.stage'), f=rvFrame(P.k==='rail'), rp=document.getElementById('rpanel');
 el.className='rvp rvc-'+P.k+(f?'':' framed')+(el.classList.contains('rvc-hold')?' rvc-hold':''); el.style.cssText='';
 document.body.classList.toggle('rvc-under',P.k==='under');
 if(f){if(el.parentNode!==f)f.appendChild(el);
  ['padding-bottom','scroll-padding-bottom'].forEach(function(k){rp.style.setProperty(k,el.offsetHeight+'px','important');});}
 else if(P.k==='solo'){if(el.parentNode!==P.el)P.el.appendChild(el);}
 else{if(P.el.nextElementSibling!==el)P.el.after(el); if(P.k==='page')el.style.order=getComputedStyle(P.el).order;}
 if(P.k==='solo'){
  var r=st.getBoundingClientRect(), d=tutBlocks().disc, h=el.offsetHeight, room=st.clientHeight-32, qr=document.querySelector('#story .st-qrl');
  /* taller than the page beside the circle: they go under it, as on a phone */
  if(h>room&&qr&&qr.offsetWidth)return rvMount({k:'under', el:qr});
  el.style.left=Math.round((d.x+d.r+r.right)/2-r.left-st.clientLeft-RV_SOLO/2)+'px';
  /* and below the talk button, which a tall card ran under on a short window */
  var x=(d.x+d.r+r.right)/2-RV_SOLO/2, k=document.getElementById('strtalk'), b=k&&k.getBoundingClientRect(),
   least=b&&b.width&&b.left<x+RV_SOLO+8&&b.right>x-8?Math.round(b.bottom-r.top-st.clientTop+12):16;
  el.style.top=Math.max(least,Math.round(d.y-r.top-st.clientTop-h/2))+'px';}
}
/* NOTHING NEW IS NOTHING AT ALL, his correction the same day: "I mean like
   fucking invisible", "I didn't even know there was text there". So there is
   no element, no frame and no hint until something opens, and then the card
   comes out of the surface it stands on.

   How it arrives is ui/revealmotion.js. This hands it one card at a time, and
   holds every repaint until the card is drawn, because a rewrite would cut to
   the finished one. On a phone the place can be off the screen, so it waits to
   be seen: a reveal nobody saw is a card that was always there. */
function rvReveal(n,whole){
 /* an award is heard once: as the ink lands on the card that names it, and
    not over its empty outline, unless the press that earned it already
    sounded it (sfxCard) */
 var heard=function(){if(n.id!=='fst'||!FS.owed)return; var k=FS.owed; FS.owed=null; setTimeout(function(){sfxCard(k);},rbStill()?0:RVM_T.text[0]);};
 var P=RV.el.classList, seen=function(held){
  heard();
  RV.run='in'; RV.runId=n.dataset.rv; RV.tab=S.tab;
  revealMaterialise(n,{ground:whole, room:!P.contains('rvc-solo')&&!held}).then(function(){RV.run=null; rvSoon();});};
 if(rbStill()){heard(); rvSoon(); return;}
 if(P.contains('rvc-rail')||P.contains('rvc-solo')||typeof IntersectionObserver!=='function'){seen(); return;}
 var b=n.getBoundingClientRect(); if(b.top<innerHeight-b.height*.35&&b.bottom>b.height*.35){seen(); return;}
 /* a first session's ending is brought into sight, as it was before it was a
    card here: they have just finished, and what comes next is the only thing
    left to read. Nothing else ever scrolls the page for a person. */
 if(n.id==='fst'&&!FS.hello){n.scrollIntoView({block:'nearest', behavior:'instant'}); seen(true); return;}
 var pan=RV.el; P.add('rvc-hold'); RV.run='wait'; RV.runId=n.dataset.rv; RV.tab=S.tab;
 var io=new IntersectionObserver(function(L){if(L.some(function(x){return x.isIntersecting;}))go();},{threshold:.35});
 /* a Tab into it is as good as seeing it */
 function off(){io.disconnect(); pan.removeEventListener('focusin',go); pan.classList.remove('rvc-hold'); RV.unhold=null;}
 function go(){off(); if(RV.run!=='wait')return; if(n.isConnected&&!n.contains(document.activeElement))seen(true); else{RV.run=null; rvSoon();}}
 RV.unhold=function(){off(); RV.run=null;}; pan.addEventListener('focusin',go); io.observe(n);}
/* what is still being drawn when the page, the person or the card itself has
   changed is finished at once */
function rvStop(){if(RV.unhold)RV.unhold(); if(RVM_FIN)RVM_FIN(); RV.run=null;}
/* A NEW CARD WAITS. The first session's own card has done its waiting already
   (fsTick) and a card on the page is left where it is. */
function rvBusy(){
 var a=document.activeElement;
 if(a&&(/^(?:TEXTAREA|SELECT)$/.test(a.tagName)||a.isContentEditable||(a.tagName==='INPUT'&&!/^(?:checkbox|radio|button|range)$/.test(a.type))))return true;
 return !!(ST_LISTEN||ST_WANT_LISTEN)||fsBusy();}
/* asked by every paint and every landed save, and run once for all of them
   before the browser draws, so a card never flashes on the page being left */
function rvSoon(){
 if(RV.q)return; RV.q=true;
 Promise.resolve().then(function(){RV.q=false; rvPaint();});}
/* their last Not now to a typed story, kept by this browser */
function rvRested(){var r=devGet('storyrest'); return r&&CURP&&r.p===CURP.id?r:null;}
function rvPaint(){
 /* the secret panel looks after this has decided what else is up (ui/secret.js) */
 sxSoon();
 if(typeof isBooted!=='function'||!isBooted()){clearTimeout(RV.t); RV.t=setTimeout(rvSoon,300); return;}
 var own=avOwn()&&questCalm(), now=Date.now(), pid=CURP&&CURP.id, hold=false, news=null, more=false;
 if(RV.run&&(RV.tab!==S.tab||RV.pid!==pid||!RV.el||!RV.el.isConnected))rvStop();
 if(RV.pid!==pid){RV.pid=pid; RV.up={}; RV.sel=null;}
 var L=own?openedRead(CURP,now,{first:fsCard(), all:true, rested:rvRested()}).cards:[];
 /* BESIDE SeaQ THERE IS ONE CARD AT A TIME, 26 December, by rank and not by
    age: the first session's, then what they told before today, then a ritual
    run out, then a quest. Every other page keeps the stack in its panel. */
 /* AND A QUEST IS NOT A CARD HERE, 26 December: it is the secret panel's
    (ui/secret.js), and drawn in both it was said twice. Nothing stands beside
    that panel either while it is open. */
 if(S.tab===TABREAL(TAB.STORY))L=sxUp()?[]:L.filter(function(c){return c.k!=='side'&&c.k!=='ritual';}).sort(function(a,b){return RV_RANK[a.k]-RV_RANK[b.k];}).slice(0,1);
 /* and the ring is asked again, because the first card closing frees a quest */
 if(typeof questRingPaint==='function')questRingPaint();
 /* the ones on the page keep their place and a new one goes under them, so
    nothing moves under a person's eyes. The rest are offered newest first. */
 L=L.map(function(c,i){return {c:c, o:RV.up[c.id]||1e9+i};}).sort(function(a,b){return a.o-b.o;}).map(function(x){return x.c;}).slice(0,OPENED_MAX);
 L=L.filter(function(c){
  if(RV.up[c.id])return true;
  if(c.k!=='first'&&rvBusy()){hold=true; return false;}
  /* one at a time: each is drawn, and the next comes when it is done */
  if(news||RV.run){more=true; return false;}
  c.card=rvOf(c); if(!c.card)return false;
  news=c.id; return true;});
 if(RV.run){if(RV.run==='out'||L.some(function(c){return c.id===RV.runId;}))return; rvStop();}
 L.forEach(function(c){c.card=c.card||rvOf(c); RV.up[c.id]=RV.up[c.id]||++RV.n;});
 Object.keys(RV.up).forEach(function(k){if(!L.some(function(c){return c.id===k;}))delete RV.up[k];});
 /* one that opened where there is no room for it arrives on the page that has some */
 if(news)RV.fresh=news;
 clearTimeout(RV.t); if(hold)RV.t=setTimeout(rvSoon,500);
 RV.cards=L;
 var inside=!!(RV.foc||(RV.el&&RV.el.contains(document.activeElement))), 
  /* on a phone's Story page a card arrives folded, so it fits under the circle.
     A first session's ending is the step they are on, and it comes open. */
  fold=rvPhone()&&S.tab===TABREAL(TAB.STORY)&&(FS.hello||!L.some(function(c){return c.k==='first';}));
 RV.foc=false;
 /* a new one opens itself only where none is open. One that opened over a card
    being read would take the words, and the press, from under them. */
 if(news&&!RV.sel&&!inside&&RV.shut!==S.tab)RV.sel=fold?'':news;
 if(RV.sel&&!L.some(function(c){return c.id===RV.sel;}))RV.sel=null;
 if(RV.sel===null)RV.sel=L.length&&!fold&&RV.shut!==S.tab?L[0].id:'';
 var html=L.map(rvHtml).join(''), key=[html,innerWidth,innerHeight,document.body.className.replace(/ ?rvc-(?:on|under)/g,'')].join('|');
 if(key===RV.key&&(!L.length||(RV.el&&RV.el.isConnected)))return;
 rvCss();
 /* the panel is measured as the page draws it and not as the cards left it */
 var P=L.length?rvPlace():null; RV.key=key;
 if(!L.length||!P){if(RV.el)RV.el.remove(); rvFrame(false); if(more)rvSoon(); document.body.classList.remove('rvc-under'); if(!L.length&&RV.el){RV.el=null; RV.html='';} return;}
 if(!RV.el){RV.whole=true; RV.el=document.createElement('section'); RV.el.setAttribute('role','region'); RV.el.setAttribute('aria-label','New'); RV.el.addEventListener('click',rvClick); RV.html='';}
 /* heard when a card arrives and not each time one is folded */
 RV.el.setAttribute('aria-live',news?'polite':'off');
 rvMount(P);
 if(RV.html!==html){
  var a=inside&&document.activeElement, was=a&&a.closest('[data-rv]'), wk=was&&was.dataset.rv, act=a&&a.dataset.rvact, i=a&&a.dataset.i;
  RV.el.innerHTML='<div class="rvc-frame"></div>'+html; RV.html=html;
  if(inside){var s=RV.el.querySelector('[data-rv="'+CSS.escape(wk||'')+'"]')||RV.el.querySelector('[data-rv]'), b=s&&((act&&s.querySelector('[data-rvact="'+act+'"]'+(i?'[data-i="'+i+'"]':'')))||s.querySelector('button')); if(b)b.focus({preventScroll:true});}
  rvMount(P);}
 /* the first one brings the ground it stands on with it, a later one only itself */
 if(RV.fresh){var n=RV.el.querySelector('[data-rv="'+CSS.escape(RV.fresh)+'"]'), w=RV.whole; RV.fresh=null; RV.whole=false; if(n)rvReveal(n,w);}}

/* ---------------- the presses ---------------- */
function rvClick(e){
 var b=e.target.closest&&e.target.closest('[data-rvact]'), s=b&&b.closest('[data-rv]'), c=s&&RV.cards.filter(function(x){return x.id===s.dataset.rv;})[0];
 if(!c)return;
 var k=b.dataset.rvact; rvStop();
 if(k==='fold')RV.sel=RV.sel===c.id?'':c.id;
 else if(k==='to')rvTo(c.card.to[+b.dataset.i]);
 else{
  var had=s.contains(document.activeElement); rvAnswer(c,k==='go',k);
  /* put away, and only once the answer has saved. The ones still waiting stay
     folded: they have just said not now. */
  if(k==='no'&&s.isConnected&&!openedRead(CURP,Date.now(),{first:fsCard(), all:true, rested:rvRested()}).cards.some(function(x){return x.id===c.id;})){
   RV.shut=S.tab; RV.foc=had; RV.run='out'; RV.runId=c.id; RV.tab=S.tab;
   revealDematerialise(s).then(function(){if(RV.runId===c.id)RV.run=null; rvSoon();}); return;}}
 rvSoon();}
/* each answer is the thing's own, so it is the same answer wherever it is given */
function rvAnswer(c,yes,act){
 RV.sel=null; if(yes)RV.shut=null;
 if(c.k==='first'){if(yes)fsPress(); else{FS.hello=false; fsClose(); fhDrop();} return;}
 if(c.k==='side'&&c.pick){
  /* the card's "Add to my ritual" writes the ritual, as the panel's does */
  if(act==='mid'){var put=questRight({def:c.def, pick:c.pick},'ritual'); status(put.said,put.ok?undefined:'fail'); return;}
  var said=questSabAnswer({def:c.def, pick:c.pick},yes?'now':'no');
  /* a release opens over the page and says itself */
  if(!yes&&said!=='Okay.')status(said,/didn.t save/.test(said)?'fail':undefined);
  return;}
 if(c.k==='side'){QST_DO[yes?'take':'turn']('',c.def.id); questPaint(); return;}
 if(c.k==='ritual'){
  var was=c.plan;
  /* the same again is a new run of the same plan, and a no stops the old one */
  if(yes)ritStartPlan({steps:was.steps.slice(), when:was.when, where:was.where, days:was.days, band:was.band, track:was.track, rel:was.rel, tc:was.tc, tags:was.tags, on:was.on, tm:was.tm, at:was.at});
  else ritWrite(function(plans){plans.forEach(function(x){if(x.id===was.id)x.stop=new Date().toISOString();}); return plans;},'Okay.');
  return;}
 if(c.k==='release'){
  if(!yes){
   if(!c.ref)devSet('storyrest',{p:CURP.id, t:c.entry.t, at:new Date().toISOString()});
   else if(!thrRest(CURP.id,c.ref,Date.now(),avOwn()).ok)status('That did not save. Nothing changed.','fail');
   return;}
  qpgRun(c.entry.text,null,null,CQ_SIZES[0],c.ids);
  /* the receipt names the story, which is what takes this card away once it is released */
  if(RUN.open)RUN.storyT=c.entry.t;}}
/* through to the thing itself, not to the page it lives on */
function rvTo(m){
 if(m.go==='ach'||m.go==='points'){setTab(TAB.ACHIEVE); render(); return;}
 if(m.go==='story'){
  setTab(TAB.REFLECT); render();
  var es=((CURP.story&&CURP.story.entries)||[]), at=es.map(function(e){return e&&e.t;}).indexOf(m.a), row=document.querySelector('[data-j3del="'+at+'"]');
  /* the saved stories are shut until asked, so the one asked for opens its list */
  row=row&&row.closest('.j3-old'); if(row){JR3.svOpen=true; var sv=row.closest('details'); if(sv)sv.open=true; row.setAttribute('tabindex','-1'); row.scrollIntoView({block:'center'}); row.focus({preventScroll:true});}
  return;}
 if(m.go==='arch'){QST.open=m.a; setTab(TAB.INTAKE); if(AV.sub!=='quest')avSub('quest'); render(); questRail(); return;}
 if(m.go==='sab'){
  /* the reading's own row when it is running, and its entry in Wisdom school when it is not */
  setTab(TAB.INTAKE); render(); if(insExplore({kind:'sab',nm:m.a}))return;
  setTab(TAB.KNOW); render(); kbOpen({k:'sab',o:ALL_SAB.filter(function(s){return s.nm===m.a;})[0]||{nm:m.a}}); return;}
 if(m.go==='place'){
  var b=PMBANDS.filter(function(x){return x.b===m.a;})[0]; setTab(TAB.ENERGY); if(b){PMPICK=b.k; pmAnswer(PMPICK); BM.dirty=true;} render(); return;}
 if(m.go==='thread'){
  /* the talk is on this thread now, so what they say next joins it and is not a second one */
  var r=thrLive(CURP.id,Date.now()).filter(function(x){return m.a?x.id===m.a:x.p===m.nm;})[0];
  if(r){SRC_THR.active=r.p; SRC_THR.pin={id:r.id||thrId(Date.now()),p:r.p,t:Date.now()}; SRC_THR.first=null;}
  fsGo('story'); render();}}
/* Escape folds the card the keyboard is in. The first session's card closes on
   it from anywhere, which it has always done. */
if(typeof addEventListener==='function'){
 addEventListener('keydown',function(e){
  if(e.key!=='Escape'||e.defaultPrevented||!RV.el||!RV.el.isConnected)return;
  var a=document.activeElement, s=a&&a.closest&&a.closest('.rvp [data-rv]');
  if(s&&s.dataset.rv!=='first'){if(RV.sel===s.dataset.rv){e.preventDefault(); RV.sel=''; rvSoon();} return;}
  if(FS.up&&(s||!a||a===document.body)){e.preventDefault(); FS.hello=false; fsClose();}});
 addEventListener('load',function(){setTimeout(rvSoon,0);});}
if(typeof atuResize==='function')atuResize(function(){RV.key=''; rvSoon();});

/* ---------------- the look ----------------
   The reused card's own rules, taken off the sheet with this column's scope in
   place of the page's. */
function rvSkin(){
 var out=[];
 [].forEach.call(document.styleSheets,function(sh){
  var L; try{L=sh.cssRules;}catch(e){return;}
  [].forEach.call(L||[],function(r){if(/^#strel \.r11-(?:sch|schb|schp|chev)\b/.test(r.selectorText||''))out.push(r.cssText.replace(/#strel /g,'.rvp '));});});
 return out.join('\n');}
function rvCss(){
 if(document.getElementById('rvc-css'))return;
 var st=document.createElement('style'); st.id='rvc-css';
 st.textContent=rvSkin()+'\n'+[
  '.rvp{display:flex;flex-direction:column;gap:8px;box-sizing:border-box;flex:0 0 auto;color:#1B1714}',
  '.rvp .r11-schb{height:auto;min-height:60px;padding:8px 12px;line-height:20px;box-sizing:border-box}',
  '.rvp .r11-schp{gap:12px}.rvp .r11-chev{color:#57504A}.rvp .r11-sch{flex:none}',
  '.rvc-ti{flex:none;width:30px;height:30px;border-radius:9px;display:flex;align-items:center;justify-content:center;background:var(--c);color:#1B1714}',
  '.rvc-nm{min-width:0}.rvc-h{display:block;overflow-wrap:anywhere}.rvc-nm small{display:block;font-size:13px;line-height:17px;font-weight:450;color:#57504A}',
  '.rvc-l,.rvc-q{margin:0;font-size:15px;line-height:21px;color:#1B1714;text-wrap:pretty}.rvc-q{padding-left:12px;border-left:2px solid var(--c);color:#57504A}',
  '.rvc-to{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:8px}',
  '.rvc-to button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-width:0;min-height:60px;padding:6px 4px;border:1px solid rgba(27,23,20,.1);border-radius:8px;background:#fff;color:#1B1714;font:inherit;font-size:13px;line-height:16px;font-weight:500;cursor:pointer}',
  '.rvc-to button{text-align:center}.rvc-to button span{max-width:100%;overflow-wrap:break-word}.rvc-to svg{color:#2F6E92;flex:none}',
  '.rvc-b{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
  /* three answers: the two that do something, then not now, small, under them */
  '.rvc-b:has(.rvc-mid) .rvc-go{order:1}.rvc-b:has(.rvc-mid) .rvc-mid{order:2;background:#fff;color:#1B1714}.rvc-b:has(.rvc-mid) .rvc-no{order:3;grid-column:1/-1;border:0;background:none;font-size:13px}',
  '.rvc-b button{min-height:44px;padding:0 8px;border-radius:10px;border:1px solid #1B1714;background:#1B1714;color:#fff;font:inherit;font-size:15px;font-weight:500;cursor:pointer}',
  '.rvc-b .rvc-no{background:#fff;color:#1B1714;border-color:rgba(27,23,20,.1)}',
  '.rvp button:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}',
  '#rcol{position:relative}.rvw{position:absolute;left:1px;right:1px;z-index:4;overflow:hidden;pointer-events:none}.rvf{position:absolute;left:0;right:0;bottom:0}',
  '.rvc-veil{position:absolute;left:0;right:0;top:-72px;bottom:0;overflow:hidden;-webkit-mask-image:linear-gradient(transparent,#000 44px);mask-image:linear-gradient(transparent,#000 44px)}.rvc-veil>i{position:absolute;left:0;right:0;bottom:0}',
  '.rvc-div{position:absolute;left:20px;right:20px;top:0;height:1px;background:rgba(20,23,28,.11);transform-origin:0 50%}',
  '.rvp{position:relative}.rvp>.r11-sch{position:relative;z-index:1}.rvc-hold{opacity:0}.rvc-rail>.rvc-frame{display:none}',
  '.rvp.rvc-rail{padding:18px 20px 20px;max-height:var(--rvh);overflow-y:auto;scrollbar-width:none;pointer-events:auto}',
  '.rvc-frame{position:absolute;inset:0;border-radius:16px;border:1px solid rgb(176,200,214);background:linear-gradient(180deg,#EEF1F2,#E3EAEE);transform-origin:50% 0}.rvc-solo>.rvc-frame{border-radius:20px}',
  '.rvp.rvc-solo{position:absolute;z-index:6;width:'+RV_SOLO+'px;padding:20px}.rvp.rvc-page,.rvp.rvc-under{padding:16px}',
  /* or the browser holds its place by the page below and the card opens out of sight */
  'body:has(.rvp.framed .rvm),body:has(.rvc-hold){overflow-anchor:none}',
  /* only while it draws: the real boxes are bare and the drawing behind them carries the paint */
  '.rvm{position:absolute;inset:0;pointer-events:none;z-index:0}.rvm svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none;stroke:var(--rvm-line,#2F6E92);stroke-width:1}.rvm b{position:absolute;box-sizing:border-box;overflow:hidden}.rvm b>i{position:absolute;inset:-1px}',
  '.rvm-on,.rvm-on .rvc-ti,.rvm-on .rvc-to button,.rvm-on .rvc-b button{background:none!important;border-color:transparent!important;box-shadow:none!important;transition:none!important}',
  '.rvp.rvc-under{margin:24px auto 15px;width:calc(100% - 30px);max-width:420px}',
  'body.rvc-under .mid>.stage{height:auto!important}',
  '@media(prefers-reduced-motion:reduce){.rvp .r11-chev{transition:none}}',
  'body.quiet .rvp .r11-chev,body.rm .rvp .r11-chev{transition:none}'
 ].join('\n');
 document.head.appendChild(st);}
