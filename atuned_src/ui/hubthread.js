/* ============================================================
   THE THREAD SYMBOL, 25 December. The owner: "we need the same setup for
   things like threads ... if I press the threads button, threads should use
   deep CQ questions to surface threads ... maybe I can set up my threads, or
   maybe it will pull one of its threads, and then we can just talk from
   there." The press answered "Nothing is open right now." and stopped. It
   welcomes and asks now, offers what is open, and talks from there on the
   setup's own rails (ui/hubsetup.js): one question at a time, and nothing
   kept without a yes. "Where were we" said or typed is answered as it was.

   HIS WORD FOR A THREAD: a sentence that "can be interpreted in a few ways,
   and that's why it's a thread. It's worthy of being pulled on." So the
   follow up asks what they meant by their own words and never says what the
   words mean.

   WHAT CAN BE NOTICED is what engine/pluck.js holds: its lists of hard lines,
   of lines stepped past and of shrugs, and a feeling named. A shrug is read
   here with nobody else in the sentence, which the talk's own pluck asks for
   and this does not, because the person pressed to be asked. Words on no
   list are not noticed, and the ladder asks on without them.

   A STORED THREAD HAS NO WEIGHT, so the one offered is the newest. The line
   does not say it weighed the most, because nothing measured that.
   ============================================================ */
var HUB_TH_KEY='source.threadpress';
var HUB_TH_HELLO='This is where we find your story threads. A thread is something you say that\'s worth coming back to. Often it\'s tied to what holds you back from who you want to become. I\'ll ask one thing at a time, and nothing is kept unless you say yes. What\'s been on your mind this week?';
var HUB_TH_RUNG=['Take me to one time it happened. Where were you?','And what did you do?','What did you want to say?','What did you tell yourself after?',
 'What has that stopped you doing?','When\'s the first time you remember telling yourself that?','Say that line stopped tomorrow. What would you do first?'];
/* twenty deep questions, work and close people first, as the writer ordered */
var HUB_TH_DEEP=['Think of the last time someone checked your work. What did you do?','Who do you go quiet around?','What have you been putting off that you already know how to start?',
 'What\'s the conversation you keep rehearsing?','When did you last say yes and mean no?','What do you keep doing for someone that you wish they\'d notice?',
 'When did you last start to say something and stop?','What decision do you keep going round on?','When someone is kind to you, what do you do next?',
 'Whose voice do you hear when you get something wrong? What does it say?','What do you keep explaining away?','Picture yourself the way you want to be. What gets in the way first on a normal day?',
 'What did you once believe you\'d do, and stopped saying out loud?','Who have you not forgiven, and what do you still say to them in your head?','When did you last want something and keep it to yourself?',
 'What did you want to make or try, and put down?','When you get time that\'s just yours, what happens to it?','When did you last keep going when you were worn out? What made stopping hard?',
 'Growing up, what did you learn not to ask for at home?','When money comes up, what do you do first?'];
var HUB_TH_OWN=/\b(?:set (?:one|my own|it) up|set up (?:a|my|my own) threads?|make my own thread)\b/;
var HUB_TH_DUNNO=/^(?:i (?:don't|do not) know|not sure|i'm not sure|i am not sure|no idea|nothing|nothing really|dunno|i don't remember)$/;

/* presses so far on this profile, in this browser and never the record */
function hubThrTurnNo(){
 try{var o=JSON.parse(STORE.get(HUB_TH_KEY)||'{}'); if(!o||typeof o!=='object')o={};
  var n=+o[CURP.id]||0; o[CURP.id]=n+1; STORE.set(HUB_TH_KEY,JSON.stringify(o)); return n;}catch(e){return 0;}}
/* what may be offered: newest first, never a loss brought up first, never one resting */
function hubThrRows(){
 var now=Date.now(), rows=thrLive(CURP.id,now), lost=rows.filter(function(r){return r.loss;}).map(function(r){return r.p.toLowerCase();});
 return rows.filter(function(r){return !r.loss&&!thrResting(r,now)&&lost.indexOf(r.p.toLowerCase())<0;});}
function hubThrAsk(x,line){return hubSetAsk(Object.assign({},x,{k:'thread'}),line);}
function hubThrPress(){
 if(showOnly())return hubExample();
 var rows=hubThrRows(), n=hubThrTurnNo();
 if(rows.length){var line='Last time you were on "'+rows[0].p+'". '+(rows.length>1?'Start there, or another one?':'Start there?');
  hubThrAbout(rows[0],line); return hubThrAsk({step:'pick',row:rows[0]},line);}
 return hubThrAsk({step:'open',deep:n},n?'Nothing\'s waiting. '+HUB_TH_DEEP[(n-1)%HUB_TH_DEEP.length]:HUB_TH_HELLO);}
/* THEIR WORDS WORTH PULLING ON, word for word, or nothing */
function hubThrQuote(v){
 var pk=pluckFind(v,{}); if(pk)return pk.quote;
 var low=pluckLow(v), h=pluckHits(low,PLUCK_HARD,'hard').concat(pluckHits(low,PLUCK_PAST,'past'),pluckHits(low,PLUCK_SHRUG,'shrug'))[0];
 return h?String(v).slice(h.at,h.end):'';}
/* a phrase fit to keep: names out, the ledger's own length and digit rules */
function hubThrPhrase(v){
 var p=srcModelStrip(String(v),srcModelWho(CURP,authSession())).text;
 return p.indexOf('[')>=0?'':thrClean(p);}
function hubThrKeep(p,x,line){
 return hubSetArm({k:'thread',step:'keep',text:p,x:x},line,p,true);}
/* the next rung they have not answered, or the question of keeping it */
function hubThrNext(x){
 var said=x.said||[], rung=x.rung||0, last=said[said.length-1]||'';
 if(!x.asked&&said.length&&(rung>=4||(said.length>=3&&last.split(/\s+/).length<5))){
  var p=hubThrPhrase(x.quote||said[0]);
  if(p&&!said.some(function(q){return cqcHurts(q)||cqgSore(q);}))sfx('thread');
  if(p)return hubThrKeep(p,Object.assign({},x,{asked:true}),'You said "'+p+'". Do you want me to keep that as a thread?');}
 if(rung===2&&/\bi wanted to say\b/i.test(said.join(' ')))rung++;
 if(rung===3&&/\bi told myself\b/i.test(said.join(' ')))rung++;
 if(rung>=HUB_TH_RUNG.length)return 'We\'ve come a fair way. We can leave it there.';
 return hubThrAsk(Object.assign({},x,{step:'talk',rung:rung+1}),HUB_TH_RUNG[rung]);}
/* ---------------- said or typed, 31 December ----------------
   "Where were we" answered "We were on the parents thing. Start there whenever you like." That reads a label
   back and asks nothing. It is answered now with the day, their own words and one question, and the answer is
   waited for the way a press waits for it. The words are a piece they told (row.pc), else the entry the
   thread was told in. A label is said only when nothing of theirs is here.

   WHAT GOES OUT. A line she says is laid into the next request to the model (hubTalked, ui/hub.js). An
   earlier day's words do not go that way today, so a line that quotes them is sent as its label (HUB.wire,
   read by hubNote). It is spoken in full. */
var HUB_THR_SINCE='What\'s happened with it since?';
/* the row or the line SeaQ has just named, so "what parents thing?" can be answered from it */
function hubThrAbout(row,line){HUB.about={pid:CURP.id,row:row,line:line,after:SRC_CHAT[SRC_CHAT.length-1]||null,at:Date.now()};}
/* still the last thing she said: nothing of the talk and nothing of the hub's since */
function hubThrFresh(){
 var a=HUB.about; if(!a||!CURP||a.pid!==CURP.id||Date.now()-a.at>HUB_SET_MS||a.after!==(SRC_CHAT[SRC_CHAT.length-1]||null))return null;
 var last=HUB.log.filter(function(x){return x.pid===CURP.id;}).slice(-1)[0];
 return last&&last.line===a.line?a:null;}
/* is the talk under way, so that a bare "hello?" is a call into silence and not a greeting */
function hubThrUnder(){
 return !!CURP&&!SRC_MODEL.pending&&(SRC_CHAT.some(function(r){return r.w==='me';})||HUB.log.some(function(x){return x.pid===CURP.id;}));}
function hubThrNamed(name,rows){
 var stem=function(s){return hubWords(s).map(function(w){return w.replace(/s$/,'');});}, want=stem(name);
 return rows.filter(function(r){var h=stem(r.p); return want.some(function(w){return h.indexOf(w)>=0;});})[0]||null;}
function hubThrRx(s){
 var w=hubWords(s).map(function(x){return x.replace(/s$/,'').replace(/[^a-z0-9]/g,'');}).filter(Boolean);
 return w.length?new RegExp('\\b(?:'+w.join('|')+')s?\\b','i'):null;}
/* what they told, as "you said ..." with its day, every way it could be put, best first */
function hubThrTold(row){
 var out=[], add=function(t,words){
  var day=hubThreadDay(t), lead=function(s){return day?day+' '+s:s.charAt(0).toUpperCase()+s.slice(1);};
  words=String(words).replace(/\s+/g,' ').replace(/^[\s"\u201c\u201d]+|[\s.!?,;:"\u201c\u201d]+$/g,'');
  if(!words||srcSafe(words))return;
  var n=words.split(' ').length, sj=cqSubject(words);
  if(n>=3&&n<=24)out.push(lead('you said "'+words+'".'));
  if(sj&&/^(?:you|your \w+) \S+/i.test(sj.c))out.push(lead('you told me '+sj.c.charAt(0).toLowerCase()+sj.c.slice(1)+'.'));};
 (row.pc||[]).filter(function(x){return x.l<THR_LEVELS&&x.s!=='released';}).sort(function(a,b){return b.t-a.t||b.i-a.i;}).forEach(function(x){add(x.t,x.p);});
 var all=srcHistoryEntries(), rx=hubThrRx(row.p);
 var e=all.filter(function(x){return x&&row.s&&x.t===row.s;})[0]||(rx&&all.filter(function(x){return x&&rx.test(lucStory(x.text||''));}).slice(-1)[0]);
 if(e&&e.text&&!srcSafe(e.text)){
  var parts=lucSentences(lucStory(e.text)).filter(function(s){return s.trim();});
  var named=rx?parts.filter(function(s){return rx.test(s);}):[];
  named.concat(parts.filter(function(s){return named.indexOf(s)<0&&cqSubject(s);})).forEach(function(s){add(e.t,s);});}
 return out;}
/* the first line the check passes, or ''. Read as 'reading', as "Yesterday you told me" is (hubAskThread):
   read as talk, a quote of an earlier day is a claim nothing in this talk supports, and was said as "Okay." */
function hubThrVet(lines){return lines.filter(function(l){return srcLineOk(l,{kind:'reading'});})[0]||'';}
function hubThrKey(r){return r.id||r.p.toLowerCase();}
function hubThrRowLine(row){
 var label='Last time you were on "'+row.p+'". '+HUB_THR_SINCE;
 var line=hubThrVet(hubThrTold(row).map(function(s){return s+' '+HUB_THR_SINCE;}));
 if(line)HUB.wire={line:line,wire:label};
 line=line||label;
 hubThrAbout(row,line);
 (HUB.pulled[CURP.id]=HUB.pulled[CURP.id]||{})[hubThrKey(row)]=1;
 return hubThrAsk({step:'talk',asked:true,since:true,row:row,quote:row.p},line);}
/* an entry to go back to when no thread is left: never one a loss is in, and never one belonging to a thread
   that is a loss, resting, dropped, closed or already asked about here */
function hubThrEntry(about){
 var open=hubThrRows().filter(function(r){return about||!(HUB.pulled[CURP.id]||{})[hubThrKey(r)];});
 var shut=thrRows(CURP.id).filter(function(r){return !open.some(function(o){return o.p===r.p;});});
 var line=hubAskThread(about,function(e){
  var text=lucStory(e.text);
  return shut.some(function(r){var rx=hubThrRx(r.p); return (r.s&&r.s===e.t)||(!about&&rx&&rx.test(text));})
   ||(!about&&!!srcAngleLoss(text,parseStory(text).hits));});
 if(line===HUB_THREAD_NONE)return '';
 HUB.wire={line:line,wire:'I asked about something you told me before. Want to go there?'};
 HUB_THREAD.wait.off=true;
 hubThrAbout({p:'',s:'',words:line},line);
 return line;}
/* THE PICKUP. o is {row} for one the caller chose, {name} for one they named, {lead} when they asked her to
   lead, {hello} for a call into silence. '' leaves the words to the talk. */
function hubThrPickup(o){
 o=o||{};
 /* a name the model guessed at is answered and arms nothing: nobody asked, so no question of ours waits */
 if(o.guess){var set=HUB.set, said=hubThrPickup({}); HUB.set=set; return said;}
 if(showOnly())return hubExample();
 var say=function(line){return {say:line,kind:'reading'};};
 var about=hubThrFresh();
 /* the question alone when it is about a thread already named; a deep question is said whole, or "what did you do?" is about nothing */
 if(o.hello&&about){var q=about.row?(about.line.match(/[^.?!"]+\?/g)||[]).pop():about.line.replace(/^I'm here\. /,''); if(q){var again='I\'m here. '+q.trim(); hubThrAbout(about.row,again); hubSetAsk(HUB.was||{k:'thread',step:'talk',asked:true},again); return say(again);}}
 if(o.row)return say(hubThrRowLine(o.row));
 if(o.name){
  /* they named it, so a resting one or a loss is theirs to raise */
  var hit=hubThrNamed(o.name,thrLive(CURP.id,Date.now()));
  if(hit)return say(hubThrRowLine(hit));
  var rx=hubThrRx(o.name), found=rx?hubThrEntry(rx):'';
  if(found)return say(found);
  if(!/^(?:story|last time)$/.test(o.name))return '';}
 /* what the talk is on this minute comes before anything from another day. No question of ours is armed for
    it: the talk is already waiting, and an armed one took their next turn off it (tests/hubloop.js) */
 var held=SRC_THR.held||(SRC_THR.wait||[]).slice(-1)[0];
 if(!o.lead&&held&&held.pid===CURP.id){
  var pc=(held.item.pc||[]).slice(-1)[0], on=pc&&hubThrVet(['We were just on "'+held.item.p+'". You said "'+pc.p+'". What happened next?']);
  on=on||'We were just on "'+held.item.p+'". What happened next?';
  hubThrAbout(held.item,on); HUB.about.live=true; return say(on);}
 var rows=hubThrRows().filter(function(r){return !o.lead||!(HUB.pulled[CURP.id]||{})[hubThrKey(r)];});
 if(rows.length)return say(hubThrRowLine(rows[0]));
 /* a ledger that cannot be read is not an empty one */
 if(thrReadAll().bad)return say(thrWhere(CURP.id,Date.now()).line);
 var old=hubThrEntry(null);
 if(old)return say(old);
 var deep=HUB_TH_DEEP[HUB.deepAt++%HUB_TH_DEEP.length];
 hubThrAbout(null,deep);
 return say(hubThrAsk({step:'open',deep:HUB.deepAt},deep));}
/* "what parents thing?", "what do you mean": from the same stored thread, then one question. '' is not that */
function hubThrExplain(v){
 var m=hubThreadMeant(v); if(!m)return '';
 var a=hubThrFresh(), row=a&&a.row;
 if(m.name){var hit=(row&&hubThrNamed(m.name,[row]))||hubThrNamed(m.name,thrLive(CURP.id,Date.now())); if(!hit)return ''; row=hit;}
 if(!row)return '';
 var line, wire='';
 if(row.words){line='I mean this. '+row.words; wire='I asked about something you told me before. Want to go there?';}
 else{
  var q='What part of it is on your mind?';
  line=hubThrVet(hubThrTold(row).map(function(s){return 'I mean this. '+s+' '+q;}));
  if(line)wire='I meant "'+row.p+'". '+q;
  line=line||'I only saved the name, "'+row.p+'". What happened the last time it came up?';}
 if(wire)HUB.wire={line:line,wire:wire};
 hubThrAbout(row,line);
 if(row.words||(a&&a.live))return line;
 return hubThrAsk({step:'talk',asked:true,since:true,row:row,quote:row.p},line);}
/* one answer. '' is not an answer, and goes on to the talk */
function hubThrHear(v,t,x){
 var stop=HUBS_STOP.test(t)&&!HUB_TH_DUNNO.test(t), row=x.row;
 /* a hard thing just named gets no question */
 if(PLUCK_HEAVY.test(pluckLow(v)))return 'I heard that. Take your time.';
 /* their answer to "Does it belong with". A yes or a no is kept; anything else
    leaves it a guess and is heard as the next thing they said */
 if(x.step==='link'){
  if(thrAnswer(t)){
   var said=srcThrTold(thrLinkAnswer(CURP.id,x.link,t,Date.now(),true,srcThrOff()));
   if(!said.ok)return 'That didn\'t save.';
   return hubThrAsk(Object.assign({},x,{step:'stay',link:null}),(said.link==='yes'?'Okay. Those two go together.':'Okay. They stay apart.')+' Stay on it, or leave it there?');}
  x=Object.assign({},x,{step:'stay',link:null});}
 if(HUB_TH_OWN.test(t))return hubThrAsk({step:'own'},'Sure. In a few words, what do you want to keep coming back to?');
 if(x.step==='pick'||x.step==='which'){
  if(thrAnswer(t)==='drop')return thrDrop(CURP.id,row,Date.now(),true).ok?'Dropped. I won\'t bring it up unless you do.':'That didn\'t save.';
  if(stop||thrAnswer(t)==='no'){
   if(!thrRest(CURP.id,row,Date.now(),true).ok)return 'That didn\'t save.';
   return hubThrAsk({step:'open'},'Okay. I\'ll leave that one for a week. What would you like to talk about?');}
  if(/^(?:(?:it's|it is) )?(?:sorted|fixed|done|sorted now)$/.test(t))return thrClose(CURP.id,row,Date.now(),true).ok?hubThrAsk({step:'open',asked:true},'Good. What changed?'):'That didn\'t save.';
  if(/\bsomething (?:new|else)\b/.test(t))return hubThrAsk({step:'open'},'Go ahead. What\'s on your mind?');
  var rows=hubThrRows().filter(function(r){return r.p!==row.p;});
  if(x.step==='which'){
   var w=hubWords(v), hit=rows.filter(function(r){var h=hubWords(r.p); return w.some(function(a){return h.indexOf(a)>=0;});})[0];
   if(hit){row=hit; t='yes';}}
  else if(/\b(?:another|other|different)\b/.test(t)){
   if(!rows.length)return hubThrAsk({step:'open'},'Go ahead. What\'s on your mind?');
   return hubThrAsk({step:'which',row:row},'I also have '+rows.slice(0,2).map(function(r){return '"'+r.p+'"';}).join(' and ')+'. Which one, or something new?');}
  if(HUB_YES.test(t)){
   thrAccept(CURP.id,row,Date.now(),true,srcThrOff());
   return hubThrAsk({step:'talk',asked:true,quote:row.p},'What\'s happened with it since?');}
  x={k:'thread',step:'open'};}
 if(x.step==='own'){
  if(stop)return HUB_SET_LATER;
  var own=hubThrPhrase(v);
  if(!own)return hubThrAsk(x,'Say it in a few words, with no numbers.');
  return hubThrKeep(own,{k:'thread'},'I\'ll keep it as "'+own+'". Yes?');}
 if(x.step==='stay'){
  if(stop||/\b(?:leave|stop)\b/.test(t))return 'Okay. We can leave it there.';
  if(/\bstay\b|\bkeep going\b|\bgo on\b/.test(t)||HUB_YES.test(t))return hubThrNext(Object.assign({},x,{asked:true}));}
 if(x.since&&thrAnswer(t)==='drop')return thrDrop(CURP.id,row,Date.now(),true).ok?'Dropped. I won\'t bring it up unless you do.':'That didn\'t save.';
 if(x.since&&thrAnswer(t)==='no')return 'Okay. We can leave it there.';
 if(stop)return HUB_SET_LATER;
 /* a short answer or "I don't know": one scene, then leave it */
 if(HUB_TH_DUNNO.test(t)){
  if(x.scene)return 'That\'s okay. We can leave it there.';
  return hubThrAsk(Object.assign({},x,{scene:true}),x.step==='open'?'That\'s fine. Think of the last time your mood turned. What happened just before?':'Tell me about the last time.');}
 var next=Object.assign({},x,{step:'talk',said:(x.said||[]).concat(String(v).trim())}), q=hubThrQuote(v);
 if(q&&!x.meant){next.meant=true; next.quote=q; return hubThrAsk(next,'You said "'+q+'". What did you mean by that?');}
 return hubThrNext(next);}
/* the yes, and only here is anything written, by the talk's own path: srcPluckKeep holds the row and
   srcThrKeep writes it (ui/storyui.js), so a thread kept from the symbol is the row a thread kept in talk
   is. This yes is about one phrase, so only its row is written; anything else waiting stays waiting. */
function hubThrRun(a){
 var said=((a.x&&a.x.said)||[]).join('\n')||a.text, want=a.text.toLowerCase();
 srcPluckKeep(a.text,null,'past');
 var id=SRC_THR.pin&&SRC_THR.pin.id, mine=[], rest=[];
 (SRC_THR.wait||[]).forEach(function(h){(h.pid===CURP.id&&h.item.id===id?mine:rest).push(h);});
 /* the loss may only be in what they said here, which is no part of the talk on screen */
 mine.forEach(function(h){try{h.item.loss=h.item.loss||!!srcAngleLoss(said,parseStory(said).hits);}catch(e){}});
 srcThrKeep(mine,''); SRC_THR.wait=rest;
 if(!thrLive(CURP.id,Date.now()).some(function(r){return r.p.toLowerCase()===want;}))return 'That didn\'t save. We can still talk about it now.';
 HUB.did=true;
 /* WHAT IT IS CONNECTED TO, 27 December: one guess, about the thread just kept,
    asked here because they are already looking at their threads. It is the
    day's one offer, and only their yes joins the two (thrLinkAnswer). */
 var now=Date.now(), L=thrDaySpent(CURP.id,now,srcThrOff())?null:thrLinkSuggest(CURP.id,now).filter(function(l){return l.a.id===id||l.b.id===id;})[0];
 if(L&&srcThrTold(thrOffered(CURP.id,now,true,srcThrOff())).ok)
  return hubThrAsk(Object.assign({},a.x,{step:'link',link:L}),'Kept. Does it belong with "'+(L.a.id===id?L.b.p:L.a.p)+'"?');
 return hubThrAsk(Object.assign({},a.x,{step:'stay'}),'Kept. We can stay on it or leave it there. Which would you like?');}
function hubThrNo(a){
 return hubThrAsk(Object.assign({},a.x,{step:'open',asked:true}),'Okay. It\'s not kept. Where do you want to go?');}
