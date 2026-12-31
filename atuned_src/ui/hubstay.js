/* ============================================================
   THE SETUP KEEPS ITS PLACE, 31 December. The owner tried the avatar setup by
   voice and called it "really bad, very stiff, very boring". Read back, it was
   losing its place: "Yeah, dude" was not a yes, one missed answer dropped the
   setup, and the open talk then answered without knowing one had been open.

   So while a setup waits, every turn is read here first and the app answers
   it. The setups are the avatar, the quick release, threads and the ritual.
   It is left only by a no, a stop, a clear new request or a safety line, and
   the safety line is not read here at all. Nothing is sent anywhere new: the
   turns this answers no longer go to the talk.

   engine/hubsetup.js says what kind of turn it is. Nothing here saves or
   starts anything: a yes is handed on to the yes that was already there.
   ============================================================ */
var HUB_STAY_ARMED={five:1,set:1,count:1,qr:1,audio:1,grip:1,gripq:1,relwhat:1};
/* what is waiting, or null */
function hubSetOpen(armed){
 if(!CURP)return null;
 var a=armed&&armed.pid===CURP.id?armed:null, now=Date.now();
 if(a){
  if(!HUB_STAY_ARMED[a.kind])return null;
  /* a release on its ready screen starts on a yes, so it keeps its ninety seconds */
  if(a.kind==='qr'||a.kind==='audio'||a.kind==='grip'){if(!hubStaged(a))return null;}
  else if(now-a.at>HUB_SET_MS)return null;
  else if(a.kind==='five'&&(a.btn==='audio'||!hubStaged(a)&&hubBusy()))return null;
  return {x:a,armed:true};}
 var q=HUB.set;
 return !armed&&q&&q.pid===CURP.id&&now-q.at<=HUB_SET_MS?{x:q,armed:false}:null;}
function hubSetWhichOne(x){
 if(x.kind==='five')return x.btn==='release'?'rel':x.btn;
 return x.kind==='count'||x.kind==='relwhat'||x.kind==='qr'||x.kind==='audio'||x.kind==='grip'||x.kind==='gripq'?'rel':x.k==='point'||x.k==='rstart'?'avatar':x.k;}
var HUB_STAY_ON={avatar:'We\u2019re on your avatar.',rel:'We\u2019re lining up your release.',thread:'We\u2019re on your thread.',ritual:'We\u2019re building your ritual.'};
/* their own few words, said back. Spoken only: on the way into the talk they are swapped for their short name (hubHush) */
function hubSetQt(text,label){
 var w=String(text==null?'':text).replace(/["\u201c\u201d]/g,'').replace(/\s+/g,' ').trim().replace(/[.,;:!?]+$/,'').split(' ');
 if(!w[0])return '';
 var s=w.slice(0,8).join(' ').replace(/[.,;:]+$/,'')+(w.length>8?'\u2026':'');
 HUB_SAID[s]=label||'your words';
 return '\u201c'+s+'\u201d';}
/* the first of these the line check passes, so a held quote never turns the whole answer into "Okay." */
function hubSetFit(list){
 for(var i=0;i<list.length;i++)if(list[i]&&(typeof srcLineOk!=='function'||srcLineOk(list[i],{kind:'reading'})))return list[i];
 return list[list.length-1]||'';}
/* the question the setup is on, short */
function hubSetQ(x){
 if(x.kind==='five')return x.line;
 if(x.kind==='count')return hubHowLong();
 if(x.kind==='qr'||x.kind==='audio'||x.kind==='grip')return 'Start?';
 if(x.k==='avatar'){
  if(x.kind==='set')return HUB_SET_K[x.step];
  if(x.step==='ready')return 'Ready?';
  return x.more?HUB_AV_MORE:HUB_SET_Q[x.step];}
 if(x.k==='rel')return HUB_REL_ASK;
 if(x.k==='ritual'&&x.step==='hello')return HUB_RIT_ASK;
 return x.line;}
/* what is saved or picked so far */
function hubSetSoFar(x){
 var k=hubSetWhichOne(x);
 if(k==='avatar'){
  var a=(CURP&&CURP.avatar)||{}, be=String(a.description||'').trim(), no=String(a.shedDescription||'').trim(), out=[];
  if(x.kind==='set'&&x.k==='avatar'&&x.text)return 'You said '+hubSetQt(x.text,'your answer')+'. It is not saved yet.';
  if(be)out.push('You want to become '+hubSetQt(be,'who you want to become')+'.');
  if(no)out.push('Holding you back: '+hubSetQt(no.split('; ')[0],'what holds you back')+'.');
  return out.join(' ')||'Nothing is saved yet.';}
 if(k==='rel'){
  if((x.kind==='count'||x.kind==='relwhat'||x.kind==='qr'||x.kind==='audio')&&x.nm)return 'We have '+x.nm+'. Nothing has started.';
  return 'Nothing is picked yet.';}
 if(k==='thread'){
  if(x.kind==='set')return 'You said '+hubSetQt(x.text,'your words')+'. It is not kept yet.';
  var L=x.said||[];
  return L.length?'You said '+hubSetQt(L[L.length-1],'your words')+'. Nothing is kept yet.':x.row?'Last time: '+hubSetQt(x.row.p,'your thread')+'.':'Nothing is kept yet.';}
 var D=hubSetNow(), got=[];
 if(D.steps)got.push(hubSetNames(D.steps)); else if(D.k&&ritPr(D.k))got.push(ritPr(D.k).nm);
 if(D.on!==undefined)got.push(hubSetSayDays(D.on));
 if(D.at)got.push(hubSetSayAt(D.at));
 return got.length?'So far: '+got.join(', ')+'.':'Nothing is picked yet.';}
/* what a question means, in one line */
function hubSetMeans(x){
 var k=hubSetWhichOne(x);
 if(x.kind==='five')return FV_SAY[x.btn][0];
 if(k==='avatar')return x.kind==='set'?'Keep means I save it to your avatar.':x.step==='be'?'I mean the kind of person you want to be. One word works.'
  :'I mean the habit or fear that gets in your way.';
 if(k==='rel')return x.kind==='count'?'I mean how many minutes you want to spend on it.':x.kind==='qr'||x.kind==='audio'||x.kind==='grip'?'Start begins the lines. Say not now to leave it.':'I mean the thing that is stuck. Something that happened is enough.';
 if(k==='thread')return x.kind==='set'?'Keeping it means we can come back to it.':'Any moment from your own day will do.';
 return 'I need a practice, the days and a time.';}
/* THE ANSWER TO A TURN THAT WAS NOT ONE: said, and the setup stands where it was. The first time it says where
   they are; after that the question alone, so no line is heard twice running */
function hubSetOff(x,armed,kind){
 x.at=Date.now();
 if(armed)HUB.armed=x; else HUB.set=x;
 var q=hubSetQ(x), n=x.off||0, on=HUB_STAY_ON[hubSetWhichOne(x)]||'', line;
 if(kind==='status')line=hubSetFit([(/setting|building/.test(HUB.ask.toLowerCase())?'Yes. ':'')+hubSetSoFar(x)+' '+q,on+' '+q]);
 else if(kind==='mean')line=hubSetFit([hubSetMeans(x)+' '+q,q]);
 else if(kind==='repeat')line=n%2?'Once more. '+q:q;
 else if(kind==='hear')line='I hear you. '+on+' '+q;
 else if(kind==='pause'){line=n%2?'No rush. I\u2019m here.':'Take your time.';}
 else if(kind==='cross')line=hubSetFit([['My mistake. ','That one\u2019s on me. ','Sorry. '][n%3]+on+' '+q,on+' '+q,q]);
 else if(kind==='dunno')line=(n%2?'No rush. A rough answer is fine. ':'That\u2019s fine. Say it rough. ')+q;
 else if(kind==='who')line=hubSetFit(['I\u2019m SeaQ. I ask, you answer, and nothing is kept without your yes. '+q,'I\u2019m SeaQ. '+q,q]);
 else if(kind==='ask')line=hubSetFit([(n%2?'I can\u2019t answer that yet. ':'I can\u2019t answer that one here. ')+on+' '+q,q]);
 else if(kind==='go')line=(n%2?'Go ahead. ':'Good. Go ahead. ')+q;
 else line=hubSetFit([[on+' '+q,'Or not now, if you like. '+q,'Still here. '+q][n%3],q]);
 x.off=n+1;
 hubSay(line);
 return true;}
/* this turn against the setup that waits. Null: not this file's, hand it on as it is. {done}: answered here.
   {v, armed}: hand on these words in their place */
function hubStay(v,armed){
 if(HUB.pressing||HUB.story||typeof srcSafe!=='function'||srcSafe(v)||(typeof stSafe==='function'&&stSafe()))return null;
 var w=hubSetOpen(armed), done={done:true};
 /* an offer to set one up, asked in the talk: a loose yes or no answers it, and anything else is talk */
 if(!w&&armed&&armed.kind==='ask'&&hubStaged(armed)&&/^(?:avset|ritset|qr|audio)$/.test(armed.net.intent)){
  var ay=hubSetYes(v); return ay&&!ay.rest?{v:'yes',armed:armed}:hubSetNope(v)?{v:'no',armed:armed}:null;}
 if(!w)return null;
 var x=w.x, arm=w.armed, kind=x.kind, k=hubSetWhichOne(x), to=function(word){return {v:word,armed:armed};};
 /* a day told while something else was asked still goes on the story, as it did before this file */
 var off=function(kd){if(kd==='other')hubSetKeepSaid({k:k},v); hubSetOff(x,arm,kd); return done;};
 var t=hubNorm(v), five=kind==='five';
 if((five||x.fb)&&FV_WHAT.test(t))return null;
 var choice=five||kind==='set'||kind==='qr'||kind==='audio'||kind==='grip'||kind==='gripq'||kind==='relwhat'||x.more||/^(?:ready|hello|pick|stay|link)$/.test(x.step||'');
 /* a question they are answering in their own words */
 var free=!arm&&(x.k==='avatar'&&(x.step==='be'||x.step==='shed')||x.k==='rel'||x.k==='thread'&&(x.step==='talk'||x.step==='open'||x.step==='own'||x.step==='which'));
 var Y=hubSetYes(v);
 if(Y&&!Y.rest){
  if(choice||x.k==='ritual'&&x.step==='k'||x.k==='rel'&&!arm)return to('yes');
  if(kind==='count')return off('go');
  return off('go');}
 if(Y){
  var sub=hubSetKind(Y.rest)||(Y.q?'ask':'');
  /* a yes that starts or picks up: take it, answer the rest, ask the first question */
  if(five){
   HUB.armed=null; var first=fvYes(x), now=HUB.set;
   if(Y.q&&now){now.off=1; hubSay(hubSetFit([(sub==='status'||/first thing|did i|have i/.test(hubSetLow(Y.rest))?hubSetSoFar(now):'We can get to that after this.')+' '+hubSetQ(now),first])); return done;}
   if(sub||!now||hubIntent(Y.rest,{})){if(first)hubSay(first); return done;}
   return {v:Y.rest,armed:null};}
  if(Y.q)return off(sub);
  if(choice&&(x.step==='ready'||x.step==='hello'))return null;
  if(choice&&sub)return off(sub);}
 var N=hubSetNope(v);
 if(N==='talk'){HUB.armed=null; hubSetHold(x); HUB.set=null; hubSay('Okay. We\u2019ll leave that for now. Go ahead.'); return done;}
 if(N==='no')return to('no');
 if(N==='stop')return HUBS_STOP.test(t)||HUB_NO.test(t)?null:to('not now');
 var kd=hubSetKind(v);
 /* a thread takes its own "I don't know", and a question a person puts to themselves is their answer */
 if(k==='thread'&&free&&(kd==='dunno'||kd==='ask'&&/\b(?:i|my|me)\b/i.test(v)&&!/\b(?:you|we)\b/i.test(v)))kd='';
 if(kd==='status'||kd==='mean'||kd==='repeat'||kd==='pause'||kd==='hear'||kd==='cross')return off(kd);
 var it=hubIntent(v,{running:hubRunning(),counting:kind==='count'||kind==='relwhat',staged:arm&&kind!=='count'&&hubStaged(x)});
 /* a question about SeaQ or about the thing being set up is not a new request: said briefly, and the setup stands */
 if(it&&(it.intent==='self'||it.intent==='tour'))return off(it.who||it.arg==='main'?'who':'mean');
 /* a length, said to "is that what we're releasing?", takes it and sizes it. Start is still asked */
 if(kind==='relwhat'&&it&&it.intent==='count')return {v:v,armed:Object.assign({},x,{kind:'count'})};
 /* the rest of the list is a clear new request, and it is that request */
 if(it)return null;
 if(kd)return off(kd);
 var words=String(v).trim().split(/\s+/).length;
 if(kind==='count')return x.telling&&words>=4?null:off('other');
 if(kind==='relwhat'){HUB.armed=null; hrAsk({audio:x.audio}); return {v:v,armed:null};}
 /* what stands to be kept may be said again another way, and nothing else replaces it */
 /* "yeah but wait" is neither a yes nor another answer */
 if(kind==='set')return x.k==='avatar'&&!/^(?:yes|yeah|yep|yup|sure|ok|okay|wait|hold on|but)\b/i.test(String(v).trim())?null:off('other');
 if(arm||five)return off('other');
 /* "yeah, someone calm": the yes is not part of their answer */
 if(free){var bare=String(v).replace(/^(?:(?:yes|yeah|yep|yup|okay|ok|sure|so|um|uh|well)\b[,.!]+\s*)+/i,''); if(bare&&bare!==v)return {v:bare,armed:armed};}
 return null;}
