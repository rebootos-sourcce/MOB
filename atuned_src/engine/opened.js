/* ============================================================
   WHAT IS OPEN FOR THIS PERSON NOW, 25 December. The owner: "a secret panel
   to show up on the right-hand side that's been there all along, but becomes
   visible as new rituals, releases, or whatever become, or avatar options
   become available."

   One reader, and it decides nothing the engines behind it have not decided
   already. It asks each of them what is waiting, in one shape, newest first
   and three at the most. ui/revealcards.js draws the answer.

   IT STORES NOTHING. A card is read each time from what a save left behind:
   the quests, the receipts, the threads and the stories. So a card cannot
   stand for something a refused save lost, and one that was answered has
   gone from the read by itself. A no to a side quest is on the record, and a
   not now to a release rests its thread for seven days, the same rest CQ's
   own offer keeps (thrRest), so one thing is never asked in two places.

   TWO KINDS ARE NAMED AND EMPTY. The mock showed a ritual a release had
   opened and a seal to wear on the avatar. The engine has neither, and a card
   with a made up reason on it would be a claim about a person. Each has one
   function here that answers null until something real can fill it.

   Pure and host free; the caller passes the moment.
   ============================================================ */
var OPENED_MAX=3;
/* A RITUAL THAT RAN OUT ASKS ONCE, 26 December. The plus button put one on for
   a week, the builder for three, and then it simply stopped: the week drew
   empty and nothing offered to carry on. Asked only if it was done at least
   once, only for two weeks after its last day, and never while the same steps
   are running again. A no is a stop written on the plan, so it is final. */
function openedRitual(p,now){
 var plans=(p.practice&&p.practice.plans)||[], today=pracDay(now||Date.now());
 var key=function(s){return (s||[]).join('+');}, end=function(x){return pracDay(x.from)+x.days;};
 return plans.filter(function(x){
  if(!x||!(x.days>=7)||x.stop||today<end(x)||today>=end(x)+14)return false;
  var k=key(x.steps);
  if(plans.some(function(y){return y!==x&&key(y.steps)===k&&(y.days===0||pracDay(y.from)>pracDay(x.from)||(!y.stop&&today<end(y)));}))return false;
  if((x.ex||[]).some(function(d){return d>=today;}))return false;
  return (p.rituals||[]).some(function(r){var d=r&&pracDay(r.t);
   return !!r&&r.done!==false&&key(r.steps)===k&&d>=pracDay(x.from)&&d<end(x);});
 }).map(function(x){return {k:'ritual', id:'ritual:'+x.id, at:end(x)*DAY_MS, plan:x};});}
/* HOOK, EMPTY. Something to wear on the avatar. Needs a wearable on the record
   and the thing that earned it. Its card is {k:'avatar', id, at, item}. */
function openedAvatar(p,now){return null;}
function openedMs(t){var n=typeof t==='number'?t:Date.parse(t); return isFinite(n)?n:0;}
/* THE QUEST THAT IS WAITING, main or side. questNow is the quest page's own
   reader, so the card and that page hold one offer and an answer in either
   ends both. A side quest is their saboteur (engine/questpick.js). */
function openedSide(p,now){
 /* a red light's quest has no card: it is the light's, on SeaQ's circle */
 var due=questNow(p,now); if(!due||due.red)return null;
 var L=rcptOf(p.id,false).filter(function(r){return !r.halted;}), a=due.after;
 var rc=(a?L.filter(function(r){return r.id===a.id;})[0]:L[L.length-1])||null;
 return {k:'side', id:'side:'+due.def.id, at:openedMs(rc&&rc.t), def:due.def, after:a, rcpt:rc, pick:due.pick||null};}
/* A RELEASE OUT OF A THREAD THE PERSON AGREED TO KEEP. CQ asked about one
   phrase, they said yes (a:'pluck'), and the story it was told in was saved,
   which is the only thing that writes s. Left out: a loss, which is never
   offered cold; one they said not now to; a story already released; and a
   story whose own words name no pattern, because the pattern would then be
   the app's guess and not theirs. */
function openedWords(text){
 var out=[]; if(!String(text||'').trim()||srcSafe(text))return out;
 parseStory(text).imprints.forEach(function(im){
  var n=!im.inferred&&BY[im.node]; if(n&&n.cf&&out.indexOf(n.i)<0)out.push(n.i);});
 return out;}
function openedReleases(p,now){
 var es=(p.story&&p.story.entries)||[], rc=null, told={}, out=[];
 thrLive(p.id,now).forEach(function(r){
  if(r.a!=='pluck'||r.loss||!r.s||told[r.s]||thrResting(r,now))return;
  var e=es.filter(function(x){return x&&x.t===r.s;})[0]; if(!e)return;
  rc=rc||rcptOf(p.id,false); if(storyReleased(e,rc))return;
  var ids=openedWords(e.text); if(!ids.length)return;
  /* one story is one release, however many of its phrases were kept */
  told[r.s]=1;
  out.push({k:'release', id:'release:'+(r.id||r.p), at:openedMs(e.t), entry:e, ref:{id:r.id,p:r.p}, thread:r.p, ids:ids,
   /* a place is on the card only when the person said it or agreed to it */
   places:Object.keys(mirrorPlaces([e])).map(function(k){return K2BAND[k];})});});
 return out;}
/* TOMORROW REMEMBERS, 26 December. The card that quotes a story and offers
   "Release it" came only off a phrase kept by voice, so a typed story was
   never mentioned again and day two was empty. Now it is also their newest
   story from an earlier day, for two weeks (the team's pick). Never a loss, a
   safety line, or words that name no hard pattern, and only the newest: an
   older one is not dug up behind it. rested is {t, at}, their last Not now,
   which the host keeps, and it rests seven days */
function openedStory(p,now,rested){
 now=now||Date.now();
 if(!p||(typeof showOnly==='function'&&showOnly(p)))return null;
 var today=pracDay(now);
 var e=((p.story&&p.story.entries)||[]).filter(function(x){return x&&x.t&&pracDay(x.t)<today;})
  .sort(function(a,b){return openedMs(a.t)-openedMs(b.t);}).pop();
 if(!e||today-pracDay(e.t)>14||storyReleased(e,rcptOf(p.id,false)))return null;
 if(rested&&rested.t===e.t&&now-openedMs(rested.at)<7*DAY_MS)return null;
 var ids=openedWords(e.text); if(!ids.length||srcAngleLoss(e.text,parseStory(e.text).hits))return null;
 return {k:'release', id:'release:story:'+e.t, at:openedMs(e.t), entry:e, ref:null, thread:'', ids:ids,
  places:Object.keys(mirrorPlaces([e])).map(function(k){return K2BAND[k];})};}
/* THE READ. o.first is the first session's next step, handed in by the host
   that heard the save (ui/firstturn.js), as {at, ...}, or nothing. A reader
   that throws costs its own card and no other. */
function openedRead(p,now,o){
 o=o||{}; now=now||Date.now();
 if(!p||typeof p!=='object'||(typeof showOnly==='function'&&showOnly(p)))return {cards:[],more:0};
 var L=[], T=function(f){try{[].concat(f()||[]).forEach(function(c){if(c)L.push(c);});}catch(e){}};
 T(function(){return o.first?Object.assign({k:'first',id:'first',at:now},o.first):null;});
 /* the first session's own card is finished with before a main quest is put */
 T(function(){var c=openedSide(p,now); return c&&c.def.kind==='main'&&o.first?null:c;});
 T(function(){return openedReleases(p,now);});
 /* one story card: a kept phrase's own comes first */
 T(function(){return L.some(function(c){return c.k==='release';})?null:openedStory(p,now,o.rested);});
 T(function(){return openedRitual(p,now);});
 T(function(){return openedAvatar(p,now);});
 L=L.map(function(c,i){return {c:c,i:i};}).sort(function(a,b){return b.c.at-a.c.at||a.i-b.i;}).map(function(x){return x.c;});
 /* o.all: the page keeps the ones already on it, so it is given every one and
    holds to the same three itself */
 return {cards:o.all?L:L.slice(0,OPENED_MAX), more:Math.max(0,L.length-OPENED_MAX)};}
/* ---------------- the secret panels ----------------
   What the Story page's two hidden panels (ui/secret.js) have shown this
   person. A panel opens by itself once, and nothing remembered that across a
   reload, so the record does: p.secrets, one small row each, t when it was
   first drawn and a when it was answered. A record from before this has no
   list, which is a person who has been shown nothing. The host saves. */
var SECRET_KINDS=['main','side','gold','ach'], SECRET_MAX=200;
function secretList(p){return p&&Array.isArray(p.secrets)?p.secrets:[];}
function secretRow(p,id){return secretList(p).filter(function(r){return r.id===id;})[0]||null;}
/* shown, and not answered since. An answered one that comes back, a quest
   rested seven days, is a new telling and takes a new row. */
function secretSeen(p,id){var r=secretRow(p,id); return !!r&&!r.a;}
function secretShow(p,row,now){
 if(secretSeen(p,row.id))return false;
 var x={id:String(row.id).slice(0,80), k:row.k, t:new Date(now||Date.now()).toISOString(),
  n:String(row.n||'').slice(0,120), l:String(row.l||'').slice(0,240)};
 /* one they asked to see is not the day's one */
 if(row.asked)x.asked=true;
 p.secrets=secretList(p).filter(function(r){return r.id!==x.id;}).concat([x]).slice(-SECRET_MAX);
 return true;}
/* NOT NOW ON THE MAIN QUEST RESTS IT A WEEK, and it is not a no. It was only
   a panel closing, so the main quest stayed first in line for ever and "Slay
   the Negotiator", the first thing he pictured here, was never offered. The
   day it was rested is kept on its own row, made if the ask was only spoken. */
function questRest(p,row,now){
 var t=new Date(now||Date.now()).toISOString();
 if(!secretRow(p,row.id))secretShow(p,row,now);
 var r=secretRow(p,row.id); if(!r)return false; r.w=t; return true;}
function questRested(p,id,now){
 var r=secretRow(p,'q:'+id); return !!r&&!!r.w&&(now||Date.now())-openedMs(r.w)<7*DAY_MS;}
function secretAnswer(p,id,now){
 var r=secretRow(p,id); if(!r||r.a)return false;
 r.a=new Date(now||Date.now()).toISOString(); return true;}
/* ---------------- the gold one: something true about them ----------------
   Three sources, and each is read off the record and never guessed.

   sab    a saboteur the record says is integrated (whole:sab, dated:
          found, released, lighter and no longer formed) and the reading
          still does not form it
   words  a story of theirs that a finished release worked, where the record
          moved lighter or they said it moved, and nothing says otherwise. A
          loss is never one.

   A badge won is not one of these: it has a panel of its own (ui/unlock.js).

   Each is told once, one a day at the most, nothing on a first visit, and
   nothing older than two weeks, which is history and not news. */
var GOLD_DAYS=14, GOLD_MOVED=['feel_different','see_differently','something_moved'];
function goldSentence(text){var t=String(text||'').replace(/\s+/g,' ').trim(); return (t.match(/^.*?[.!?](?= |$)/)||[t])[0].slice(0,160);}
/* one gold row made from the record as it stands, or null when what it was
   about is gone. The words are read off the story, never copied. */
function goldOf(p,id){
 var i=String(id).indexOf(':'), k=id.slice(0,i), key=id.slice(i+1);
 var marks=(p.achieve&&p.achieve.marks)||[];
 if(k==='words'){
  var e=((p.story&&p.story.entries)||[]).filter(function(x){return x&&String(x.t)===key;})[0];
  return e?{id:id, sub:'words', t:e.t, quote:goldSentence(storyOpen(e.text)), line:'This is lighter now.'}:null;}
 var m=marks.filter(function(x){return x.k===key;})[0]; if(!m||!m.at)return null;
 if(k==='sab'){
  var nm=(m.ev.filter(function(s){return s.indexOf('nm:')===0;})[0]||'').slice(3);
  return nm?{id:id, sub:'sab', at:openedMs(m.at), nm:nm, line:'The '+nm+' has gone quiet.'}:null;}
 var part=m.k.split(':'), name='';
 if(part[0]==='mark')name=(MARKS.filter(function(x){return x.k===part[1];})[0]||{}).nm||'';
 else{var row=xwRows().filter(function(x){return x.id===part.slice(2).join(':');})[0];
  if(row)name=(row.kind==='saboteur'?'The '+row.nm:row.nm)+', level '+part[1];}
 return name?{id:id, sub:'badge', at:openedMs(m.at), nm:name, key:m.k, line:'You earned '+name+'.'}:null;}
function goldFound(p,now,seen){
 var out=[], least=now-GOLD_DAYS*DAY_MS, marks=(p.achieve&&p.achieve.marks)||[];
 var push=function(id){var x=goldOf(p,id); if(x)out.push(x);};
 marks.forEach(function(m){
  var at=openedMs(m.at); if(at<least)return;
  if(/^whole:sab:/.test(m.k))push('sab:'+m.k);});
 var said={};
 ((p.practice&&p.practice.evidence)||[]).forEach(function(v){if(v&&v.metric===RV_METRIC&&v.session_id)said[v.session_id]=v.value;});
 rcptOf(p.id,false).forEach(function(r){
  if(r.halted||!r.entry||openedMs(r.t)<least)return;
  var e=((p.story&&p.story.entries)||[]).filter(function(x){return x&&x.t===r.entry;})[0]; if(!e)return;
  var move=relFeltMove(r.dq0,r.dq1), a=said[r.id], moved=GOLD_MOVED.indexOf(a)>=0;
  if(move>0||(a&&!moved)||!(moved||move<0))return;
  var t=storyOpen(e.text); if(srcAngleLoss(t,parseStory(t).hits))return;
  var x=goldOf(p,'words:'+e.t); if(x){x.at=openedMs(r.t); out.push(x);}});
 var rank={sab:0, words:1, badge:2};
 return out.sort(function(a,b){return rank[a.sub]-rank[b.sub]||b.at-a.at;});}
function goldDue(p,now,o){
 o=o||{}; now=now||Date.now();
 if(!p||(typeof showOnly==='function'&&showOnly(p)))return null;
 var today=pracDay(now), before=function(t){return pracDay(t)<today;};
 var been=rcptOf(p.id,false).some(function(r){return before(r.t);})
  ||((p.story&&p.story.entries)||[]).some(function(e){return e&&before(e.t);});
 if(!been||secretList(p).some(function(r){return r.k==='gold'&&pracDay(r.t)===today&&!r.asked;}))return null;
 var L=goldFound(p,now,o.seen).filter(function(x){return !secretRow(p,x.id);});
 for(var i=0;i<L.length;i++){
  /* the reading is of the open record only */
  if(L[i].sub==='sab'&&typeof CURP!=='undefined'&&p===CURP&&questPickSab(compute(),L[i].nm))continue;
  return L[i];}
 return null;}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{
 goldDue:goldDue, goldOf:goldOf, questRest:questRest, questRested:questRested,
 SECRET_MAX:SECRET_MAX, secretList:secretList, secretSeen:secretSeen, secretShow:secretShow, secretAnswer:secretAnswer,
 OPENED_MAX:OPENED_MAX, openedRead:openedRead, openedSide:openedSide, openedReleases:openedReleases, openedWords:openedWords,
 openedStory:openedStory, openedRitual:openedRitual, openedAvatar:openedAvatar});
