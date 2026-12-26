/* ============================================================
   THE TALK LOG. 24 December, after the owner's live talk went badly and two
   reviews had to guess from a pasted transcript what CQ had heard and been
   sent. This keeps what really happened, in order, so nobody guesses again.

   WHAT IT HOLDS. Per talk, a list of plain events: what the hearing returned
   (every guess with its score, the browser's or ElevenLabs'), what became of
   the sentence and by which rule, what was sent to the model (his line and
   the NAMES of the notes that went with it, with the places, patterns and
   feelings in them), who answered (the model, or the app's own function by
   its name), why a reply was held, what was shown, what was spoken, and the
   turn's own timing stamps (srcTimingMark, ui/storyui.js).

   IT NEVER LEAVES THE DEVICE. The browser store and nowhere else: its own
   key, never the record, never the record's export, and no request is made
   here. The one way out is a file the person saves by pressing the button.
   tests/talklog.js watches the network and reads the export.

   OFF UNTIL ASKED FOR. TLOG.on is one yes, the switch in the Talk test sheet
   (ui/talktest.js), kept on this device. The switch is drawn only on the
   owner's route (planOwnerOn, the server's word), with ?talklog=1 on the
   address the way ?timing=1 draws the timing table, or while it is already on
   so that it can be turned off. The address draws the switch and does not press
   it, except in developer mode (?dev=1 on a file or localhost, DEV_SKIP,
   ui/login.js). Off, talkLog returns on its first line and nothing is read or
   written.

   IT CAN BREAK NOTHING. Every call site is one guarded line, and the whole of
   talkLog is inside a try, so a fault here costs a row and never a turn. The
   write waits until the page is idle for a moment, never inside a turn.
   ============================================================ */
var TLOG_KEY='source.talklog', TLOG_TALKS=3, TLOG_ROWS=700, TLOG_MAX=360000, TLOG_SAVE_MS=900;
var TLOG={on:null, cur:null, t0:0, tm:0, told:false};
function talkLogAsked(){try{return /(?:^|[?&])talklog=1(?:&|$)/.test(location.search||'');}catch(e){return false;}}
function talkLogDev(){return typeof DEV_SKIP!=='undefined'&&DEV_SKIP===true&&talkLogAsked();}
function talkLogOn(){
 if(TLOG.on===null){
  if(typeof STORE_BOUND==='undefined'||!STORE_BOUND)return false;
  var v=devGet('talklog'); TLOG.on=v===true||(v===null&&talkLogDev());}
 return TLOG.on;}
function talkLogMay(){return talkLogOn()||talkLogAsked()||(typeof planOwnerOn==='function'&&planOwnerOn()===true);}
function talkLogSet(on){
 var r=devSet('talklog',!!on); if(!r||!r.ok)return false;
 talkLogFlush(); TLOG.on=!!on; if(!on)TLOG.cur=null; return true;}

/* ---------- the store ---------- */
function tlogTalkOk(t){return !!t&&typeof t.id==='string'&&typeof t.at==='number'&&Array.isArray(t.rows)&&t.rows.every(function(r){return !!r&&typeof r.k==='string';});}
/* a talk goes when its profile does */
function tlogMine(t){return typeof PROFILES==='undefined'||!t.pid||PROFILES.some(function(p){return p.id===t.pid;})||!!(typeof CURP!=='undefined'&&CURP&&CURP.id===t.pid);}
function tlogRead(){
 try{var a=JSON.parse(localStorage.getItem(TLOG_KEY)||'[]'); return Array.isArray(a)?a.filter(tlogTalkOk):[];}catch(e){return [];}}
/* THE CAP. The last few talks, and one ceiling on the size of them together:
   the oldest talk goes first, and a single talk over it loses its oldest rows. */
function tlogCap(all){
 all=all.slice(-TLOG_TALKS);
 all.forEach(function(t){if(t.rows.length>TLOG_ROWS){t.rows.splice(0,t.rows.length-TLOG_ROWS); t.cut=1;}});
 var s=JSON.stringify(all);
 while(s.length>TLOG_MAX&&all.length){
  if(all.length>1)all.shift();
  else{var t=all[0]; if(t.rows.length<2)return []; t.rows.splice(0,Math.ceil(t.rows.length/8)); t.cut=1;}
  s=JSON.stringify(all);}
 return all;}
function tlogPut(all){
 all=tlogCap(all.filter(tlogMine));
 try{
  if(all.length)localStorage.setItem(TLOG_KEY,JSON.stringify(all)); else localStorage.removeItem(TLOG_KEY);
  return true;
 }catch(e){
  if(!TLOG.told){TLOG.told=true; status('The talk log could not be saved on this device.','fail');}
  return false;}}
/* read again at every write, so a second tab's talk is not written over */
function talkLogFlush(){
 clearTimeout(TLOG.tm); TLOG.tm=0; var c=TLOG.cur; if(!c||!c.rows.length)return;
 tlogPut(tlogRead().filter(function(t){return t.id!==c.id;}).concat([c]));}
function talkLogClear(){
 clearTimeout(TLOG.tm); TLOG.tm=0; TLOG.cur=null;
 try{localStorage.removeItem(TLOG_KEY); return localStorage.getItem(TLOG_KEY)===null;}catch(e){return false;}}
function talkLogForget(pid){
 if(TLOG.cur&&TLOG.cur.pid===pid)TLOG.cur=null;
 var a=tlogRead(); if(a.some(function(t){return t.pid===pid;}))tlogPut(a.filter(function(t){return t.pid!==pid;}));}
function talkLogLast(){
 talkLogFlush(); var pid=typeof CURP!=='undefined'&&CURP&&CURP.id, a=tlogRead().filter(function(t){return t.pid===pid;}); return a[a.length-1]||null;}

/* ---------- the recording ---------- */
function tlogS(v,n){v=String(v==null?'':v).replace(/\s+/g,' ').trim(); n=n||2000; return v.length>n?v.slice(0,n)+' (cut here)':v;}
function tlogTalk(){
 var pid=typeof CURP!=='undefined'&&CURP&&CURP.id||'', c=TLOG.cur;
 if(c&&c.pid===pid)return c;
 if(c)talkLogFlush();
 var now=Date.now(); TLOG.t0=performance.now();
 return TLOG.cur={id:now.toString(36)+Math.random().toString(36).slice(2,6), at:now, pid:pid,
  b:document.documentElement.getAttribute('data-build')||'', rows:[]};}
/* The app's own function that made a fixed line, read off the call itself, so
   a line added tomorrow names itself and no caller has to be told. */
var TLOG_SKIP=/^(?:tlog\w*|talkLog\w*|hubSay|stSrcSpeak|Error|Array|Object|Promise|new|async|get|set|fin|land|hold|go|say|finish)$/;
function tlogBy(){
 var s=String(new Error().stack||'').split('\n'), out='';
 s.some(function(l){var m=/^\s*at (?:async )?(?:[\w$]+\.)?([\w$]+) /.exec(l)||/^([\w$]+)@/.exec(l); if(!m||TLOG_SKIP.test(m[1])||Object.prototype.hasOwnProperty.call(TLOG_DO,m[1]))return false; out=m[1]; return true;});
 return out;}
/* and of a line on the thread, read off the row's key, because the thread is
   composed in one place (srcChatCur) out of many */
function tlogRowBy(row){
 var p=String(row&&row.key||'').split('|');
 if(p[0]==='place')return p.length>2?'srcPlaceTell':'srcPlaceAnswer';
 if(p[0]==='say')return p[1]==='dialogue'?'srcJournalFallback':'srcHeardLines';
 return {offer:'stPlaceTellNow',pluck:'story thread',took:'srcTookCur',doubt:'srcDoubtNow',hush:'srcDoubtNow',shift:'srcDoubtNow',open:'srcOpen',q:'srcQuestion',ask:'srcAskBuild',clar:'srcClarifyNow',reflect:'srcTurn',pass:'SRC_MOVEON',vent:'SRC_LISTENING'}[p[0]]||(p[0]==='act'?'SRC_ACT_SAY '+(p[1]||''):'srcChatCur');}
function tlogAlts(r){
 var g=[]; for(var k=0;k<(r.length||1);k++)if(r[k])g.push([tlogS(r[k].transcript),typeof r[k].confidence==='number'?Math.round(r[k].confidence*100)/100:null]);
 return g;}
/* the finals in a recogniser's event that were not taken already */
function tlogHeard(e,all){
 var out=[]; for(var i=Math.max(0,e.resultIndex||0);e.results&&i<e.results.length;i++){var r=e.results[i]; if(r&&(all||(r.isFinal&&!ST_REC_DONE[i])))out.push(tlogAlts(r));} return out;}
function tlogNotes(b){
 var tk=SRC_MODEL.ticket||{}, brief=b.brief&&tk.brief, ps=brief&&brief.parts||[];
 /* an older server is sent the notes without the guesses (ticket.briefText) */
 if(ps.length&&b.brief!==brief.text)ps=ps.filter(function(x){return x.g!=='guess';});
 return ps.map(function(x){
  var show=['feel','heard','rel','last','week','topic','mask'].indexOf(x.k)>=0&&Array.isArray(x.w)?x.w.slice(0,8).map(function(w){return tlogS(w,60);}):[];
  return {n:x.k,g:x.g==='guess'?1:0,w:show};});}
function tlogLastOf(k){var r=TLOG.cur.rows; for(var i=r.length-1;i>=0;i--)if(r[i].k===k)return r[i]; return null;}
var TLOG_DO={
 heard:function(d,add){tlogHeard(d.e).forEach(function(g){add({k:'heard',src:typeof earsShim==='function'&&ST_REC instanceof earsShim?'ElevenLabs':'browser',g:g});});},
 /* what arrived while SeaQ was speaking: ST_OVER still holds it, or it is gone */
 hush:function(d,add){
  var g=tlogHeard(d.e,true); if(!g.length)return; var v=g.map(function(x){return x[0]?x[0][0]:'';}).join(' ');
  if(ST_OVER.held||(ST_HUSH_KEPT&&!SRC_VOICE.tail)){var l=tlogLastOf('held'); if(l&&l===TLOG.cur.rows[TLOG.cur.rows.length-1])l.v=v; else add({k:'held',v:v});}
  else add({k:'gone',v:v,by:srcEcho(v,SRC_VOICE.said,overMine())?'srcEcho':'ST_HUSH'});},
 ears:function(d,add){add({k:'ears',v:tlogS(d.text),c:typeof d.conf==='number'?Math.round(d.conf*100)/100:null,used:d.used?1:0,why:d.why||''});},
 early:function(d,add){add({k:'early',v:tlogS(d.v)});},
 gone:function(d,add){
  var v=tlogS(d.v); if(!v)return;
  /* two doors ask the same question of one sentence (ui/ears.js, srcMicDoor) */
  var l=TLOG.cur.rows[TLOG.cur.rows.length-1]; if(l&&l.k==='gone'&&l.v===v)return;
  add({k:'gone',v:v,by:d.by});},
 filed:function(d,add){
  if(!TLOG.cur.rows.some(function(r){return r.k==='p';})&&d.row&&d.row.a>0)add({k:'before',v:tlogS(ST_TEXT.slice(0,d.row.a),600)});
  if(!d.typed&&typeof ST_EARS!=='undefined'){var e=tlogLastOf('ears'), p=tlogLastOf('p');
   if(!e||(p&&TLOG.cur.rows.indexOf(e)<TLOG.cur.rows.indexOf(p)))add({k:'ears',v:'',c:null,used:0,why:!ST_EARS.cap?'off':Date.now()<ST_EARS.until?'resting':'not used'});}
  add({k:'p',how:d.typed?'typed':'filed',v:tlogS(d.v)});},
 joined:function(d,add){add({k:'joined',v:tlogS(d.v),all:tlogS(d.all)});},
 fixed:function(d,add){add({k:'fixed',v:tlogS(d.from),all:tlogS(d.all)});},
 mis:function(d,add){add({k:'mis',v:tlogS(d.v)});},
 took:function(d,add){
  var l=tlogLastOf('p'); if(l&&l.how==='request'&&l.v===tlogS(d.v)&&TLOG.cur.rows.slice(-3).indexOf(l)>=0)return;
  add({k:'p',how:'request',v:tlogS(d.v)});},
 /* the body as it leaves (ui/auth.js), never the device code in it */
 sent:function(d,add){
  var b=d.b, tk=SRC_MODEL.ticket; if(!tk||tk.sent!==b.text)return;
  var here=TLOG.cur.rows.map(function(r){return r.k==='p'||r.k==='cq'||r.k==='joined'||r.k==='fixed'?' '+(r.all||r.v)+' '+(r.raw||''):'';}).join('\n');
  var rec=(b.recent||[]).map(function(x){return {me:x.speaker==='me'?1:0,v:tlogS(x.text,300)};});
  add({k:'sent',v:tlogS(b.text),act:b.act||b.kind||'',hint:tlogS(b.hint,160),pluck:tlogS(b.pluck,60),noask:b.ask===false?1:0,deep:b.deeper?1:0,
   alt:b.heard?tlogS(b.heard.alt,300)||'unsure':'',n:rec.length,old:rec.filter(function(x){return here.indexOf(x.v)<0;}),notes:tlogNotes(b)});},
 drop:function(d,add){add({k:'drop',v:tlogS(d.r&&d.r.ok?d.r.line:'')});},
 reply:function(d,add){
  var r=d.r, q=tlogS(d.row.q), o={k:'cq',v:q,path:'model',by:'',raw:'',why:''};
  if(!r.ok){o.path='app'; o.by=tlogRowBy(d.row); o.why='no reply came: '+(r.code||r.reason||'failed')+(r.status?' '+r.status:'');}
  else if(d.want){o.path='app'; o.by='hubWant'; o.why='the model named something SeaQ can do: '+tlogS(r.wants,60); o.raw=tlogS(r.line);}
  else if(!d.line){o.path='app'; o.by=tlogRowBy(d.row); o.why='srcModelTake: the reply had the wrong shape'; o.raw=tlogS(r.line);}
  else{
   if(tlogS(r.line)!==q)o.raw=tlogS(r.line);
   if(d.row.q!==d.kept){
    o.path='stand-in'; o.by='srcFriendNeutral';
    if(!d.kept)o.why='every sentence was cut (srcFriendCut, srcGuessCut)';
    else o.why=d.held||'the safety line was up';}
   else if(d.kept===SRC_NOT_DONE){o.path='stand-in'; o.by='SRC_NOT_DONE'; o.why='srcDoneClaim: it said a job was done and none was saved';}
   else if(o.raw)o.why='part of the reply was cut (srcStockCut, srcFriendCut, srcGuessCut)';}
  if(d.cuts&&d.cuts.length)o.cuts=d.cuts.map(function(c){return [tlogS(c.s,300),tlogS(c.why,300)];});
  add(o);},
 /* a line of the app's own on the thread. why is the route's reason word */
 line:function(d,add){add({k:'cq',v:tlogS(d.row.q),path:'app',by:tlogRowBy(d.row),why:d.why?'not sent to the model: '+d.why:''});},
 hub:function(d,add){
  if(d.ask)TLOG_DO.took({v:d.ask},add);
  add({k:'cq',v:tlogS(d.line),path:'app',by:tlogBy()||'hubSay',why:''});},
 nod:function(d,add){add({k:'cq',v:tlogS(d.v),path:'app',by:'srcNodSay',why:'',nod:1,sp:'played'});},
 /* a line on its way to the voice. One already on the thread is that row */
 speak:function(d,add){
  var v=tlogS(d.text), l=tlogLastOf('cq'); if(l&&!l.sp&&!l.nod&&(l.v===v||d.o.peerTicket)){if(l.v!==v)l.said=v; return;}
  var by=d.o.force||(typeof stSafe==='function'&&stSafe())?'the safety line':d.o.welcome?'srcWelcomeLine':tlogBy()||'stSrcSpeak';
  add({k:'cq',v:v,path:'app',by:by,why:''});},
 spoken:function(d){
  var v=tlogS(d.text), r=TLOG.cur.rows, i;
  for(i=r.length-1;i>=0;i--)if(r[i].k==='cq'&&!r[i].sp&&!r[i].nod&&(r[i].said||r[i].v)===v){r[i].sp=d.played?(d.why==='played'?'played':d.why==='cut'?'cut':'played, '+d.why):'not: '+d.why; return;}},
 cut:function(d,add){add({k:'cut'});},
 time:function(d){var p=tlogLastOf('p'); if(p&&!p.tm&&p.how!=='request'){p.tm=tlogTime(d.s); p.wait=talkTimingWait({t:talktStamps(d.s),x:talktExtra(d.s)});}}};
/* the stages talktiming.js already names, off the same sample */
function tlogTime(s){
 var o=[], r={t:talktStamps(s),x:talktExtra(s)};
 talkTimingStages(r).forEach(function(x){if(x[1]!==null)o.push([x[0],x[1]]);});
 return o;}
function talkLog(kind,d){
 if(!talkLogOn())return;
 try{
  if(kind==='fresh'){if(TLOG.cur){talkLogFlush(); TLOG.cur=null;} return;}
  var c=tlogTalk(), f=TLOG_DO[kind]; if(!f)return;
  f(d||{},function(r){r.m=Math.round(performance.now()-TLOG.t0); c.rows.push(r); if(c.rows.length>TLOG_ROWS+50){c.rows.splice(0,50); c.cut=1;}});
  if(!TLOG.tm)TLOG.tm=setTimeout(talkLogFlush,TLOG_SAVE_MS);
 }catch(e){}}
if(typeof addEventListener==='function')addEventListener('pagehide',function(){if(TLOG.tm)talkLogFlush();});

/* ---------- the talk as text ---------- */
var TLOG_GONE={srcNoise:'the word check (srcNoise): it was a noise and not words',
 srcEcho:'the echo guard (srcEcho): it matched what SeaQ was saying',
 srcNodHeard:'the echo guard (srcNodHeard): it matched SeaQ\'s own short sound',
 ST_HUSH:'the microphone was closed while SeaQ spoke (ST_HUSH)',
 stHush:'SeaQ started to speak over it (stHush)',
 stOverLift:'it was heard under SeaQ\'s line with no voice behind it (stOverLift)',
 lucDoubt:'the word check (lucDoubt): two close guesses, so SeaQ asked which',
 srcTurnTail:'one or two words left over after SeaQ had answered (srcTurnTail)'};
var TLOG_EARS={slow:'it was too slow',failed:'it failed',off:'it was off',resting:'it was resting after two slow answers',safe:'a safety sentence is not held for it',door:'the browser\'s words were not kept',
 hub:'the words were a request or an answer',cut:'the clip had lost its start',"long":'the clip was too long',more:'he was still talking'};
function tlogQ(s){return '\u201c'+s+'\u201d';}
function tlogScore(c){return c===null||c===undefined?'no score':'score '+c;}
/* a code name that carries the old word is a story thread to a reader, the
   owner's ruling of 25 December */
function tlogName(s){return String(s).replace(/\b\w*pluck\w*\b/gi,'story thread');}
function tlogSay(r){r={path:r.path,by:tlogName(r.by)}; return r.path==='model'?'the model':r.path==='stand-in'?'stand-in line: '+r.by:'fixed app line: '+r.by;}
/* LAST WORD TO FIRST SOUND, one line at the top of the file, so one export off a
   phone answers how fast a reply is: the wait the timing panel reads (talkTimingWait),
   kept with the turn, and a turn nobody heard an answer to says so. A typed
   turn has no last word and is left out. */
function tlogWaits(t){
 var ms=t.rows.filter(function(r){return r.k==='p'&&r.how!=='typed'&&r.tm;}).map(function(r){return r.wait>=0?r.wait:null;});
 var got=ms.filter(function(x){return x!==null;}).sort(function(a,b){return a-b;}), h=got.length>>1, mid=got.length%2?got[h]:(got[h-1]+got[h])/2;
 var s=function(x){return x===null?'not heard':(x/1000).toFixed(1)+' s';};
 return {ms:ms,n:got.length,median:got.length?mid:null,
  line:'Last word to first sound: '+(got.length?'median '+s(mid)+' over '+got.length+(got.length===1?' turn':' turns')+'. Each turn: '+ms.map(s).join(', ')+'.':'no turn was timed.')};}
function talkLogText(t){
 if(!t)return '';
 var L=[], open=[], P=null, C=null, sec=function(ms){return (Math.round(ms/100)/10)+' s';};
 var line=function(who,r,tag){var x={who:who,v:r.v,tag:tag,m:r.m,s:open}; open=[]; L.push(x); return x;};
 t.rows.forEach(function(r){
  if(r.k==='before')L.push({who:'',v:'Already in the story before this talk: '+tlogQ(r.v),s:[]});
  else if(r.k==='heard')open.push('Heard by '+(r.src==='browser'?'the browser':r.src)+': '+r.g.map(function(g,i){return (i?'or ':'')+tlogQ(g[0])+' ('+tlogScore(g[1])+')';}).join(', '));
  else if(r.k==='held')open.push('Heard while SeaQ was speaking, and held: '+tlogQ(r.v));
  else if(r.k==='early')open.push('Taken by the end-of-speech timer before the browser had finished: '+tlogQ(r.v));
  else if(r.k==='ears')open.push(r.v?'Heard by ElevenLabs: '+tlogQ(r.v)+' ('+tlogScore(r.c)+'), '+(r.used?'and used':'and not used'):'ElevenLabs gave no words: '+(TLOG_EARS[r.why]||r.why||'not used'));
  else if(r.k==='gone'){var g=line('P',r,'lost'); g.s.push('Thrown away: '+(TLOG_GONE[r.by]||r.by)); if(r.by==='lucDoubt')P=g;}
  else if(r.k==='p'){P=line('P',r,r.how==='typed'?'typed':''); P.tm=r.tm; P.s.push(r.how==='request'?'Kept as a request to the app, not as part of the story':'Kept: '+tlogQ(r.v));}
  else if((r.k==='joined'||r.k==='fixed')&&P){P.s=P.s.concat(open,[r.k==='joined'?'Joined on: '+tlogQ(r.v):'Changed when the browser settled: '+tlogQ(r.v)+' became '+tlogQ(r.all)]); open=[]; P.v=r.all;}
  else if(r.k==='mis'&&P)P.s.push('Marked as misheard, so the model is not shown it: '+tlogQ(r.v));
  else if(r.k==='sent'&&P){
   P.s.push('Sent to the model: '+tlogQ(r.v)+(r.act?' (as '+r.act+')':''));
   if(r.hint)P.s.push('Hint sent: '+r.hint); if(r.pluck)P.s.push('Story thread sent: '+tlogQ(r.pluck));
   if(r.noask)P.s.push('Told not to ask a question'); if(r.deep)P.s.push('Told to go deeper'); if(r.alt)P.s.push('Told the hearing was unsure: '+(r.alt==='unsure'?'yes':'or '+tlogQ(r.alt)));
   P.s.push('Earlier lines sent: '+r.n+(r.old.length?', and these are not from this talk: '+r.old.map(function(x){return (x.me?'SeaQ ':'P ')+tlogQ(x.v);}).join(', '):''));
   P.s.push('Notes sent: '+(r.notes.length?r.notes.map(function(n){return n.n+(n.g?' (a guess)':'')+(n.w.length?' = '+n.w.join(', '):'');}).join('; '):'none'));}
  else if(r.k==='drop'&&P)P.s.push('A reply was dropped because the talk had moved on'+(r.v?': '+tlogQ(r.v):''));
  else if(r.k==='cut'&&C)C.s.push('P spoke over it');
  else if(r.k==='cq'){
   C={who:'SeaQ',v:r.v,tag:tlogSay(r),m:r.m,s:[]}; L.push(C);
   if(r.raw)C.s.push('The model wrote: '+tlogQ(r.raw));
   (r.cuts||[]).forEach(function(c){C.s.push('Cut: '+tlogQ(c[0])+', by '+tlogName(c[1]));});
   if(r.why)C.s.push((r.path==='stand-in'?'The reply was held: ':'Why: ')+tlogName(r.why));
   if(r.said)C.s.push('Spoken as: '+tlogQ(r.said));
   C.s.push((r.nod?'Not shown':'Shown')+'. Spoken: '+(!r.sp?'no':r.sp==='played'?'yes, all of it':r.sp==='cut'?'yes, but cut off':r.sp.replace(/^not: /,'no, ')));}});
 if(open.length)L.push({who:'P',v:'(nothing kept)',tag:'lost',s:open});
 var d=new Date(t.at), n=0, out=['SeaQ talk, '+d.toLocaleString('en-GB',{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'}),
  'Build '+(t.b||'unknown')+'. P is the person, SeaQ is the app. Kept on this device only.',tlogWaits(t).line];
 if(t.cut)out.push('The start of this talk is gone: it went past the size the log keeps.');
 L.forEach(function(x){
  out.push('');
  out.push(x.who?(++n)+'. '+x.who+(x.tag?' ['+x.tag+']':'')+(x.m===undefined?'':' at '+sec(x.m))+': '+x.v:x.v);
  x.s.forEach(function(s){out.push('   - '+s);});
  if(x.tm&&x.tm.length)out.push('   - Time in ms: '+x.tm.map(function(s){return s[0]+' '+s[1];}).join(', '));});
 return out.join('\n')+'\n';}

/* ---------- the controls, in the Talk test sheet ---------- */
var TLOG_BTN=[
 {k:'keep', nm:'Keep talks', ic:'<circle cx="12" cy="12" r="7.5"/>'},
 {k:'save', nm:'Save last talk', ic:'<path d="M12 4.5v10M8 10.8l4 4 4-4M5 19h14"/>'},
 {k:'clear',nm:'Clear talks', ic:'<path d="M7.5 7.5l9 9M16.5 7.5l-9 9"/>'}];
function talkLogHtml(){
 if(!talkLogMay())return '';
 var on=talkLogOn();
 return '<div class="sh-sec" id="tlog"><div class="pm-eye">'+unp('talk log','Talk log')+'</div><div class="tt-row">'+TLOG_BTN.map(function(b){
  var sw=b.k==='keep', nm=sw?(on?'Keeping':'Not keeping'):b.nm;
  return '<button type="button" class="btn" data-tlog="'+b.k+'"'+(sw?' aria-pressed="'+on+'"':'')+unpAttr(b.nm.toLowerCase(),null,nm)+'>'
   +'<svg viewBox="0 0 24 24" aria-hidden="true">'+b.ic+(sw&&on?'<path d="M8.6 12.2l2.4 2.4 4.4-4.8"/>':'')+'</svg><span>'+esc(nm)+'</span></button>';}).join('')+'</div></div>';}
function talkLogWire(c){
 c.querySelectorAll('[data-tlog]').forEach(function(b){
  b.onclick=function(){
   var k=b.getAttribute('data-tlog');
   if(k==='save'){talkLogSave(); return;}
   if(k==='clear'){if(talkLogClear())status('Talks cleared from this device.','ok'); else status('The talks could not be cleared from this device.','fail'); return;}
   if(!talkLogSet(!talkLogOn())){status('That could not be saved on this device.','fail'); return;}
   ttDraw(); var x=document.querySelector('[data-tlog="keep"]'); if(x)x.focus();};});}
function talkLogSave(){
 var t=talkLogLast(), url=null; if(!t){status('No talk is kept yet.','fail'); return false;}
 var nm='atuned-talk-'+keepDay()+'.txt';
 try{
  url=URL.createObjectURL(new Blob([talkLogText(t)],{type:'text/plain;charset=utf-8'}));
  var a=document.createElement('a'); a.href=url; a.download=nm; a.style.display='none';
  document.body.appendChild(a); a.click(); a.remove();
 }catch(e){
  if(url)try{URL.revokeObjectURL(url);}catch(e2){}
  status('Could not make the file. Nothing was saved.','fail'); return false;}
 setTimeout(function(){try{URL.revokeObjectURL(url);}catch(e){}},60000);
 status('Sent to your downloads as '+nm+'.','ok'); return true;}
