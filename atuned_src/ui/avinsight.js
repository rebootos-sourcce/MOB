/* ============================================================
   THE AVATAR'S INSIGHT, 1 January 2027. His words on the six pages it replaces:
   "the information on the right-hand panel still seems nonsensical" and "we
   don't do third tier nonsensical text. Please get rid of it and clean it all
   up." So it is four things: what is picked with its real number, one line, the
   person's own words, and one thing to press. docs/avatar_2027/AVATAR.html.

   WHOSE WORDS. The line is one somebody wrote for a worked example (AV_SAY,
   engine/data/avsay.js) or the day's reading written from the person's own
   record (mirrorDayLine, ui/mirrorday.js). Where there is neither, nothing takes
   its place: the page shows the number, the last thing they wrote that sits at
   that point, and the press that works. Nothing here is made up for anybody.

   It is the Field's Insight column and wears nothing of its own (2 January
   2027). A turn from Becoming to Releasing changes what it says.
   ============================================================ */
var AVI={k:'', own:{}};
/* what is picked: one of the three, a tile, a point, or the whole of them */
function avInsKey(st){var m=avmMode(); return m!=='avatar'?m:AV.subav||(AV.whole||!st.seat?'whole':st.seat);}
/* THE SLOT. One line for a point and a side, from whoever has written one: {h, q, d, a, go}. Null is the usual answer on a
   real record. The daily reading fills it for Whole today, and can fill any point and side by answering here. */
function avInsSay(st,key,up){
 var z=up?'be':'rel';
 if(avOwn())return typeof mirrorDayLine==='function'?mirrorDayLine(st.r,key,z):null;
 var s=(AV_SAY[PEOPLE[S.who]&&PEOPLE[S.who].nm]||{})[key];
 return s?(avmMode()==='avatar'?s[z]:s):null;}
/* THE LAST THING THEY WROTE THAT SITS AT THIS POINT, or at any point where b is null (Whole), in their own letters, or ''. Newest entry first. Words that were said
   no to, about somebody else, or only guessed at are left out, and so is any entry the safety check holds (insOwnLine). On the
   Releasing side a line that names another feeling than the button's is left out too: one panel names one feeling. */
function avInsWords(b,up,f){
 var P=CURP, L=(P&&P.story&&Array.isArray(P.story.entries))?P.story.entries:[], k=P.id+'|'+L.length+'|'+((L[L.length-1]||{}).t||'')+'|'+b+'|'+up+'|'+(f||'');
 if(AVI.own[k]!==undefined)return AVI.own[k];
 var out='';
 for(var i=L.length-1;i>=0&&!out;i--){
  var e=L[i], t=e&&e.text; if(typeof t!=='string'||!t||srcSafe(t))continue;
  try{var M=marksOf(t,storyPlace(parseStory(t,e.verdicts),e.placed)); M.forEach(function(x){
   if(!out&&(!b||x.bn===b)&&!!x.coh===up&&!x.neg&&!x.other&&!x.question&&!x.guess){
    var q=insOwnLine(t,x.s,x.e);
    if(q&&(up||!M.some(function(y){var n=y.fet||y.charge; return n&&insNoun(n)!==insNoun(f||'')&&q.indexOf(t.slice(y.s,y.e))>=0;})))out=q;}});}catch(x){}}
 AVI.own={}; AVI.own[k]=out; return out;}
/* the line they wrote for this point on their avatar: who they become there, or what they let go of */
function avInsPair(b,up){
 var L=((CURP.avatar&&CURP.avatar.pairs)||[]).filter(function(p){return avatarValid(p)&&p.seat===b;}), p=L[L.length-1];
 var t=p?String(up?p.be:p.notbe).trim():''; return t&&!srcSafe(t)?t:'';}
/* done today, on the record (embodyDid, engine/ladder.js) */
function avInsDid(b){
 var a=embodyAddr(b), d=new Date().toDateString();
 return ((CURP.practice&&CURP.practice.evidence)||[]).some(function(e){return e&&e.metric===EMB_METRIC&&e.pattern_id==='addr:'+a&&new Date(e.timestamp).toDateString()===d;});}
/* the heaviest address at a point, or anywhere, holding the feeling if one is named */
function avInsHeavy(b,f){
 var top=null; W.forEach(function(n){if(n.cf&&n.sq>0&&(!b||n.b===b)&&(!f||n.cf===f)&&(!top||n.sq>top.sq))top=n;}); return top;}
/* THE FEELING A WRITTEN PRESS NAMES, with the heaviest address holding it there, or null. Grief is Sad by its other name */
function avInsNamed(s,at){
 var c=CHILD.filter(function(c){return s.a==='Release the '+(s.a==='Release the grief'&&c.nm==='Sad'?'grief':insNoun(c.nm));})[0], n=c?avInsHeavy(at,c.nm):null;
 return n?{f:c.nm,n:n,w:s.a.slice(12)}:null;}
/* ONE PANEL NAMES ONE FEELING, 1 January 2027, design's rule: what the top shows is what the button releases, and where the
   button names none the top shows none. Every reader of it comes here (the top, the button, the arcs on the figure) */
function avInsOne(st,key,at,s){
 if(s.h||s.a)return s.a?avInsNamed(s,at):null;
 var f=at?avmFeel(at,st.r):avInsFeel(st.r), n=f?avInsHeavy(at,f):null; return n?{f:f,n:n,w:insNoun(f)}:null;}
function avInsFigure(st){
 var key=avInsKey(st), at=AV_OF[key]?key:null; if(!at||avmUp()||st.r.unread)return null;
 var o=avInsOne(st,key,at,avInsSay(st,key,false)||{}); return o&&o.f===avmFeel(at,st.r)?{f:o.f,w:avInsCap(o.w)}:null;}
function avInsCap(w){return w.charAt(0).toUpperCase()+w.slice(1);}
/* across all seven, the feeling that most points hold the most of */
function avInsFeel(r){
 var w={}, top=null; BANDS.forEach(function(b){var f=avmFeel(b,r); if(f)w[f]=(w[f]||0)+1;});
 Object.keys(w).forEach(function(f){if(top===null||w[f]>w[top])top=f;}); return top;}
function avInsTerm(){
 var s=avmPur().sides||{}, has=function(k){return (s[k]||[]).map(function(x){return String(x||'').trim();}).filter(Boolean)[0]||'';};
 return (AV.open&&AV.open.b&&has(AV.open.b))||AVP_ORDER.map(has).filter(Boolean)[0]||'';}
function avInsSub(k){return AVM_SUBS.filter(function(s){return s.k===k;})[0]||null;}

/* NO CARD ON ITS OWN, 1 January 2027, design's second check: where nobody wrote a line, the place is filled with what the app
   already holds for it. A point asks its own question, one of the three shows its goal, a quest shows itself and Refine CQ
   the point that stands lowest. Where there is nothing to show the card stays alone */
function avInsFill(o,st,s,up,own){
 if(o.h||o.d)return;
 if(o.at&&o.sub){if(up){o.h=avmGoal(o.sub.k); if(o.h)o.go=own?{k:'did',n:o.at,t:'Mark it done',did:avInsDid(o.at)}:{k:'try',t:'Mark it done',did:!!avmTry().did[o.key]};}}
 else if(o.at){if(up){o.h=AV_ASK[o.at].ask[1]; o.go={k:'ask',n:o.at,t:'Answer it'};}}
 else if(o.key==='quest'){
  var q=avInsQuest(own); if(q){o.h=q.h; o.d=q.d; o.go=q.did?{k:'qdid',t:'Mark it done',did:q.done}:own?{k:'qtake',t:'Take the quest'}:{k:'try',t:'Take the quest',did:!!avmTry().did[o.key]};}}
 else if(o.key==='refine'){
  /* the row says Lowest, so two points that share the lowest number name neither */
  var ig=function(b){return st.r.seats[BANDS.indexOf(b)].ig;}, L=BANDS.slice().sort(function(a,b){return ig(a)-ig(b);});
  if(avmPct(ig(L[0]))!==avmPct(ig(L[1])))o.low=L[0];}}
/* the main quest as its own card has it (questCardHTML, ui/questui.js): on, or offered. Anything else answers null */
function avInsQuest(own){
 var x=own?questCardRun('main'):null, last=function(L){return L[L.length-1];};
 if(x){
  if(x.s.status!=='active')return null;
  var t=questRead(CURP,x.r), p=last(t.practices.filter(function(y){return y.k!=='release';})); return p?{h:t.title,d:p.say,did:true,done:!!p.done}:null;}
 if(own&&!/data-qact="take"/.test(questCardHTML('main')))return null;
 var L=questList('main'), due=own&&questWaiting(), d=due&&due.def.kind==='main'?due.def:L[QST.sel]||L[0]; if(!d)return null;
 var v=d.levels.filter(function(y){return y.n===QST.lv[d.id];})[0]||d.levels[0]; return {h:d.title,d:last(v.practices).say};}

/* WHAT PULLS ON IT, and the chain as it moves: the heaviest feeling really held there, the named saboteur whose parts hold
   that address, and the complex that saboteur is part of. Only links the record has; an inferred or overshot pattern is not
   named */
function avInsLinks(r,n){
 var o={f:n.cf, sab:null, cx:null};
 o.sab=r.sabs.filter(function(s){return !s.unnamed&&!s.over&&leaves(s).indexOf(n)>=0;})[0]||null;
 if(o.sab)o.cx=r.cxs.filter(function(c){return c.parts.some(function(p){return p.nm===o.sab.nm;});})[0]||null;
 return o;}
/* the furthest along and where it slows, by the number a person would be shown; a tie names nobody */
function avInsEnds(r){
 var v=BANDS.map(function(b,k){return {b:b, n:+avmPct(r.seats[k].ig)};}).sort(function(a,b){return a.n-b.n;});
 return {low:v[0].n<v[1].n?v[0].b:null, top:v[6].n>v[5].n?v[6].b:null};}

/* ---------------- what it says ---------------- */
function avInsRead(st){
 var r=st.r, key=avInsKey(st), up=avmUp(), av=avmMode()==='avatar', own=avOwn(), sub=av&&avInsSub(key), at=AV_OF[key]?key:sub?avArchByName(sub.a).b:null, rel=av&&!up;
 var o={key:key, sub:sub, at:at, rel:rel, ab:at&&!sub?AV_OF[at].about.charAt(0).toUpperCase()+AV_OF[at].about.slice(1):'', low:null, nm:sub?sub.k:at?AV_OF[at].nm:{whole:'Whole',purpose:'Boundary',quest:'Quest',refine:'Refine CQ'}[key], num:[], h:'', q:'', d:'', go:null};
 if(r.unread){o.h='Not read yet.'; o.go={k:'cq',t:'Refine CQ'}; return o;}
 var k=at&&!sub?BANDS.indexOf(at):-1, s=avInsSay(st,key,up)||{}, f=rel&&!sub?avInsOne(st,key,at,s):null, pct=avmPct;
 /* a point, or the whole of them: a stage and no percent (2 January 2027) */
 var pt=av&&!sub&&(!!AV_OF[key]||key==='whole');
 if(pt)o.ab='';
 if(!sub&&!pt&&key!=='purpose'&&key!=='quest'){
  o.num.push(k>=0&&rel?[pct(r.seats[k].weight),'Charge']:[k>=0?pct(r.seats[k].ig):String(Math.round(+r.CQ||0)),'Coherence']);
  if(f)o.num.push([avmFeelIc(f.f,30,2),avInsCap(f.w)]);
  else if(key==='whole'&&up&&st.overall!==null)o.num.push([fmtPct('whole',st.overall*100),'Becoming']);}
 o.h=s.h||''; o.q=s.q||''; o.d=s.d||''; o.ai=!!s.ai;
 /* a written press that names a feeling opens on that feeling, and says so only where it is really held */
 var hit=f||(rel&&sub?avInsNamed(s,at):null), heavy=hit?hit.n:rel?avInsHeavy(at):null;
 if(rel&&sub&&hit)o.num.push([avmFeelIc(hit.f,30,2),avInsCap(hit.w)]);
 if(rel)o.go=heavy?{k:'rel',n:heavy.i,t:s.a?(/^Release the /.test(s.a)&&!hit?'Start the release':s.a):hit?'Release the '+hit.w:'Start the release'}:null;
 else if(!own)o.go=o.d?{k:'try',t:s.a||'Mark it done',did:!!avmTry().did[key]}:null;
 else if(key==='refine')o.go=rqMode()?null:{k:'talk',t:'Start the questions'};
 else if(s.go)o.go={k:'day',n:s.go,t:s.a};
 else if(at){
  if(!sub)o.d=avInsPair(at,true);
  if(o.d)o.go={k:'did',n:at,t:'Mark it done',did:avInsDid(at)};}
 avInsFill(o,st,s,up,own);
 if(pt){
  if(up){o.stg=avStageOf(st,key);
   /* a written line or the day's line wins; otherwise the stage's own. A point's question goes with its answer button */
   if(!s.h){if(o.go&&o.go.k==='ask')o.d=o.h; o.h=o.stg.line;}
   var pf=at?avmFeel(at,r):avInsFeel(r), pn=pf?avInsHeavy(at,pf):null, L=pn?avInsLinks(r,pn):null;
   if(L&&L.sab)o.pull=avInsCap(insNoun(pf))+', and it feeds '+L.sab.nm+'.';
   if(key==='whole'){var E=avInsEnds(r);
    o.far=(E.top?AV_OF[E.top].nm+' is furthest along.':'')+(E.top&&E.low?' ':'')+(E.low?AV_OF[E.low].nm+' is where it slows down.':'');
    /* the day's line keeps its own one thing to do (tools/cqday.js): it belongs to the line */
    if(E.low&&!(o.go&&o.go.k==='day')){o.go={k:'low',n:E.low,t:'Open '+AV_OF[E.low].nm}; o.d='';}}}
  else{if(heavy){o.chain=avInsLinks(r,heavy); if(hit&&hit.n===heavy)o.chain.w=hit.w;} if(!o.h)o.h=avStageOf(st,key).line;}}
 /* their own term, from the side that is open on the left, where nobody wrote a line about it */
 if(key==='purpose'&&!o.h){var term=avInsTerm();
  if(term)o.q='\u201c'+term+'\u201d';
  if(!own&&term)o.go={k:'try',t:'I kept it',did:!!avmTry().did[key]};
  else if(own&&!term)o.go={k:'side',t:'Add a boundary'};}
 if(!o.q&&at&&!sub){var w=avInsWords(at,up,f&&f.f)||(rel&&own?avInsPair(at,false):''); if(w)o.q='\u201c'+w+'\u201d';}
 /* Whole quotes them too, where no line stands: a person who has told their story is shown it was heard */
 else if(!o.q&&!(pt?s.h:o.h)&&own&&key==='whole'){var said=avInsWords(null,up,f&&f.f); if(said)o.q='\u201c'+said+'\u201d';}
 return o;}
function avInsArt(o,st){
 var k=BANDS.indexOf(o.at);
 if(o.sub)return avmIc(o.sub.ic,avmInk(o.at));
 if(k>=0)return avmPt(o.at);
 return avmIc({purpose:AVM_IC.purpose,quest:AVM_IC.quest,refine:AVM_IC.questions}[o.key]||AVM_IC.man);}
/* WHAT THE TALK FILLED, 25 December. The owner on the setup: "that's going to then populate the avatar page." Their own
   words, read only, on Whole: who they want to become on the Becoming side, what is holding them back on the Releasing
   side, a list split where the talk joined it (hubSetAll, ui/hubsetup.js). Nothing at all until one of the two is kept */
function avInsKept(up){
 var av=(CURP&&CURP.avatar)||{}, t=function(v){return String(v||'').trim();};
 var be=t(av.description)||t(av.name), shed=t(av.shedDescription)||t(av.shedName);
 if(!be&&!shed)return '';
 var rows=up?(be?[be]:[]):shed?shed.split(/;\s+/):[];
 return '<section class="avi-kept" data-avw="'+(up?'be':'shed')+'"><h3 class="pm-eye">'+(up?'Who you want to become':'What is holding you back')+'</h3>'
  +(rows.length?'<ul class="avi-c">'+rows.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>':'<p class="avi-c">Tell SeaQ, and it shows here.</p>')+'</section>';}
/* the chain in the app's own marks, each with its name */
function avInsChain(c){
 var one=function(k,mark,nm){return '<span class="avi-ln" data-avlink="'+k+'">'+mark+'<b>'+esc(nm)+'</b></span>';};
 var pm=function(d){return '<svg class="avr-ln" viewBox="0 0 24 24" width="20" height="20" stroke-width="1.6" aria-hidden="true"><path d="'+d+'"/></svg>';};
 var h=[one('feeling',avmFeelIc(c.f,20,1.6),avInsCap(c.w||insNoun(c.f)))];
 if(c.sab)h.push(one('saboteur',pm(sabSign(c.sab.nm)||CHAINGLYPH.sab),c.sab.nm));
 if(c.cx)h.push(one('complex',pm(CHAINGLYPH.cx),c.cx.nm));
 return '<div class="avi-chain">'+h.join('<span class="avi-to" aria-hidden="true">\u203a</span>')+'</div>';}
function avInsStage(o){
 var s=o.stg; return '<div class="avi-stg" data-avstage="'+s.i+'">'+avSteps(s.i,o.at?avmInk(o.at):'')+'<div class="avi-sw"><b class="avi-word">'+s.word+'</b><span class="avi-num" aria-label="Coherence '+avmPct(s.v)+'">'+avmPct(s.v)+'</span></div></div>';}
function avInsHTML(st){
 var o=avInsRead(st), g=o.go, big=function(x){return x[0].charAt(0)==='<'?'<b class="avi-f">'+x[0]+'</b>':'<b>'+esc(x[0])+'</b>';};
 return '<div class="avi" id="insrd" data-avikey="'+esc(o.key)+'"><div class="avi-hero avi-c"><div class="avi-hd">'+avInsArt(o,st)+'<div class="avi-nm">'+esc(o.nm)+'</div></div><div>'+(o.ab?'<p class="avi-ab">'+esc(o.ab)+'</p>':'')
  +(o.stg?avInsStage(o):'')+(o.chain?avInsChain(o.chain):'')
  +(o.num.length?'<div class="avi-ns">'+o.num.map(function(x){return '<div>'+big(x)+'<span>'+esc(x[1])+'</span></div>';}).join('')+'</div>':'')+'</div></div>'
  /* the day's line is SeaQ's writing and is marked so: its own colour, what that means on hover, tap and focus. No icon (rule 322) */
  +(o.h?o.ai?'<h2 data-day="line"><span class="src-ai" tabindex="0" data-tip-k="SeaQ" data-tip="SeaQ wrote this from your record." style="color:color-mix(in srgb,var(--accent) 58%,var(--am,var(--ink)))">'+esc(o.h)+'</span></h2>':'<h2>'+esc(o.h)+'</h2>':'')
  +(o.far?'<p class="avi-far">'+esc(o.far)+'</p>':'')
  +(o.pull?'<div class="avi-pull"><span>What pulls on it</span><p>'+esc(o.pull)+'</p></div>':'')+(o.key==='whole'?avInsKept(avmUp()):'')+(o.q?'<div class="avi-q avi-c">'+esc(o.q)+'</div>':'')
  +(o.low?'<button type="button" class="avi-low avi-c" data-avlow="'+esc(o.low)+'">'+avmPt(o.low)+'<span><i>Lowest</i>'+esc(AV_OF[o.low].nm)+'</span><b>'+avmPct(st.r.seats[BANDS.indexOf(o.low)].ig)+'</b></button>':'')
  +(g?'<div class="avi-go avi-b">'+(o.d?'<span>'+esc(o.d)+'</span>':'')
   +'<button type="button" class="avi-bt'+(g.did?' avi-did':'')+'" data-avi="'+g.k+'"'+(g.n!==undefined?' data-avin="'+esc(String(g.n))+'"':'')+(g.k==='did'||g.k==='try'||g.k==='qdid'?' aria-pressed="'+!!g.did+'"':'')+'>'+(g.did?avmSv(AVM_IC.tick,18,2.6)+'Done':esc(g.t))+'</button></div>':'')+'</div>';}

/* ---------------- the press ---------------- */
var AVI_DO={
 rel:function(n){relOpen([+n]);},
 /* Whole's button: the lowest point, as its own row opens it */
 low:function(b){AVM_DO.pt(AV_OF[b].k);},
 cq:function(){cqTalkPress();},
 talk:function(){AVM_DO.talk(); renderAvatar();},
 day:function(n){mirrorDayGo(n);},
 /* the point's own row opens on Add, where an answer is kept */
 ask:function(b){AV.add=b; AV.addQ=''; AV.addNew=true; renderAvatar();},
 /* the quest card's own two presses, on the left */
 qtake:function(){avInsPress('take');},
 qdid:function(){avInsPress('did');},
 /* the left opens on a side with its line to type in */
 side:function(){var k=(AV.open&&AV.open.b)||AVP_ORDER[0]; AV.open.b=k; AV.add=k; AV.addNew=true; renderAvatar();},
 /* once a day is enough, and a day already marked is left as it is */
 did:function(b){if(!avInsDid(b))avDid(b);},
 try:function(){var T=avmTry(), k=avInsKey(avState()); T.did[k]=!T.did[k]; status('A worked example. Nothing here is saved.'); avsPanePaint();}};
function avInsPress(act){
 var q='#avrail [data-qcard=main] [data-qact='+act+']', f=function(){var L=document.querySelectorAll(q); return L[L.length-1];};
 if(!f()){AV.open.q='main'; renderAvatar();}
 if(f())f().click();}
/* #insight is this page's while the Avatar is up (ui/insightui.js hands it over) */
function avsPanePaint(){
 if(typeof S==='undefined'||S.tab!==TAB.INTAKE)return false;
 var host=document.getElementById('insight'), pan=document.getElementById('rpanel'); if(!host||!pan)return false;
 var st=avState(), h=avInsHTML(st), k=avInsKey(st)+'|'+avmUp()+'|'+S.who, a=document.activeElement, in_=a&&host.contains(a)&&a.classList.contains('avi-bt');
 pan.setAttribute('data-avtone',avmTone());
 if(!host.querySelector('.avi')||host._avi!==h){
  host._avi=h; host.innerHTML=h;
  if(AVI.k&&AVI.k!==k)host.firstChild.classList.add('avi-in');
  var b=host.querySelector('.avi-bt');
  var low=host.querySelector('.avi-low'); if(low)low.onclick=function(){AVM_DO.law(low.dataset.avlow); AV.open.r=low.dataset.avlow; renderAvatar();};
  if(b){b.onclick=function(){AVI_DO[b.dataset.avi](b.dataset.avin);}; if(in_)b.focus({preventScroll:true});}}
 AVI.k=k; avqRing(st);
 return true;}
