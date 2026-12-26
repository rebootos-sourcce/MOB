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
/* HOOK, EMPTY. The ritual a finished release or a told story opens. Needs a
   matcher from a receipt's places to one ritual in the library. Its card is
   {k:'ritual', id, at, ritual, why:receipt}. */
function openedRitual(p,now){return null;}
/* HOOK, EMPTY. Something to wear on the avatar. Needs a wearable on the record
   and the thing that earned it. Its card is {k:'avatar', id, at, item}. */
function openedAvatar(p,now){return null;}
function openedMs(t){var n=typeof t==='number'?t:Date.parse(t); return isFinite(n)?n:0;}
/* THE QUEST THAT IS WAITING, main or side. questNow is the quest page's own
   reader, so the card and that page hold one offer and an answer in either
   ends both. A side quest is their saboteur (engine/questpick.js). */
function openedSide(p,now){
 var due=questNow(p,now); if(!due)return null;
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
var SECRET_KINDS=['main','side','gold'], SECRET_MAX=60;
function secretList(p){return p&&Array.isArray(p.secrets)?p.secrets:[];}
function secretRow(p,id){return secretList(p).filter(function(r){return r.id===id;})[0]||null;}
/* shown, and not answered since. An answered one that comes back, a quest
   rested seven days, is a new telling and takes a new row. */
function secretSeen(p,id){var r=secretRow(p,id); return !!r&&!r.a;}
function secretShow(p,row,now){
 if(secretSeen(p,row.id))return false;
 var x={id:String(row.id).slice(0,80), k:row.k, t:new Date(now||Date.now()).toISOString(),
  n:String(row.n||'').slice(0,120), l:String(row.l||'').slice(0,240)};
 p.secrets=secretList(p).filter(function(r){return r.id!==x.id;}).concat([x]).slice(-SECRET_MAX);
 return true;}
function secretAnswer(p,id,now){
 var r=secretRow(p,id); if(!r||r.a)return false;
 r.a=new Date(now||Date.now()).toISOString(); return true;}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{
 SECRET_MAX:SECRET_MAX, secretList:secretList, secretSeen:secretSeen, secretShow:secretShow, secretAnswer:secretAnswer,
 OPENED_MAX:OPENED_MAX, openedRead:openedRead, openedSide:openedSide, openedReleases:openedReleases, openedWords:openedWords,
 openedRitual:openedRitual, openedAvatar:openedAvatar});
