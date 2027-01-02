/* SEAQ THE COMPANION, the same for everyone, 2 January, the owner's word: one version and never two to keep
   track of. On when the server names the new talk (capabilities friendRevision), which is the one place it is
   turned off for everybody. ?friend=1 is a check's own way in on one device. Off, nothing here is sent. */
var SRC_FRIEND={url:false,down:false,lead:false,last:'',replies:0,offered:{}};
function friendLab(){
 if(!SRC_FRIEND.url){SRC_FRIEND.url=true;
  var m=/[?&]friend=([01])/.exec(typeof location!=='undefined'?String(location.search):'');
  if(m)devSet('seaqFriend',m[1]==='1'?'lab':'off');}
 return devGet('seaqFriend')==='lab';}
function friendOn(){var lab=friendLab(); return !!SRC_MODEL.friendReady||lab;}
/* she can be asked and the last call did not fail: then the talk is hers */
function friendLive(){return friendOn()&&!SRC_FRIEND.down&&SRC_MODEL.state==='ready'&&SRC_MODEL.v2ready&&srcModelConsentNow()==='yes'&&!stSafe();}
function friendNote(){return devGet('seaqNote')==='yes';}
/* the pages a person has opened, kept on this device so she can point at one they never have */
function friendSaw(k){if(!friendOn())return; var s=devGet('seaqSeen')||{}; if(!s[k]){s[k]=1; devSet('seaqSeen',s);}}
var FRIEND_PAGES=['iq','cv','emap','cone','jrny','rit','know'];
var FRIEND_WHAT={avatar:'their own figure that grows as they go',field:'a picture of where things sit for them',body:'where in the body things sit',compass:'the mood of each part of life'};
function friendUnseen(){var s=devGet('seaqSeen')||{};
 return TABDEF.filter(function(t){return FRIEND_PAGES.indexOf(t.id)>=0&&!s[t.k]&&t.k!==S.tab;}).map(function(t){return t.label||t.nm;}).filter(Boolean).slice(0,4);}
/* a quest named after a habit is said as the thing it is for */
function friendPlainTitle(t){
 var m=/^(?:Slay|Close) the (.+)$/.exec(String(t||'')); if(!m)return t;
 var h=SRC_PLAIN.habit[m[1].toLowerCase()]; return h?'a quest for when they '+h:'a quest about an old habit';}
/* THE FACTS, gathered here and shaped in engine/srcfriend.js. Nothing of a story's text goes: a story is its
   short name and its day. Nothing computed from a birth date goes. */
function friendFacts(){
 var o={g:[],quest:null,secret:false,thread:null,ritual:'',goal:''}, r=null;
 if(!CURP||stSafe()||showOnly())return o;
 var T=function(f){try{f();}catch(e){}}, now=Date.now(), add=function(k,v){if(v&&v.length!==0)o.g.push([k,v]);};
 T(function(){r=compute();});
 var P=picOwn(srcPastEntries().concat(!ST_OWN||ST_OWN===CURP?[{text:ST_TEXT,placed:stPlacedNow(),verdicts:SRC_VERDICTS}]:[]));
 T(function(){add('First name',cqCallName());});
 /* the hour where they are, as one plain word, so a question can fit it */
 T(function(){var h=cqHelloPart(new Date().getHours()); add('Time of day for them right now',h==='late'?'late at night':h);});
 var P2=SRC_PLAIN, own1=function(t,k){return Object.prototype.hasOwnProperty.call(t,k)?t[k]:'';};
 var does=function(k,v){if(v.length)o.g.push([k,'they '+v.join('; they ')]);};
 var ranked=[], low=[], habits=[];
 T(function(){ranked=SINAMES.filter(lawIn).sort(function(a,b){return lawNow(b)-lawNow(a);});});
 T(function(){var x=cqCard('record').read.laws().facts; low=(x&&x.lowest)||[];});
 T(function(){var ss=stackSet(), good=[];
  ranked.slice(0,2).forEach(function(n){if(low.indexOf(n)<0&&lawNow(n)>lawNow(ranked[ranked.length-1])&&own1(P2.law,n))good.push(P2.law[n][0]);});
  var root=(S.roots||[]).filter(function(x){return own1(P2.root,x);})[0]; if(root)good.push(P2.root[root]);
  var a=ss.arc&&ARCH[archMine()[0]]; if(a&&own1(P2.arch,a.nm))good.push(P2.arch[a.nm]);
  does('What they are good at',good);
  var d=ss.dom&&DOMAINS[(S.doms||[])[0]]; if(d&&own1(P2.dom,d.nm))add('What they care about most',P2.dom[d.nm]);});
 T(function(){does('What is hard for them',low.map(function(n){return own1(P2.law,n)&&P2.law[n][1];}).filter(Boolean));});
 T(function(){var es=(CURP.story&&CURP.story.entries)||[];
  var L=(r&&!r.unread&&r.sabs||[]).slice().sort(function(a,b){return (b.w||0)-(a.w||0);}).map(function(x){return x.nm;});
  if(!L.length&&es.length)L=sniffStory(es[es.length-1].text).saboteurs.filter(function(x){return x.confidence>=0.5;}).map(function(x){return x.name;});
  L.forEach(function(n){var h=own1(P2.habit,String(KB_KEY(n)).toLowerCase())||own1(P2.habit,String(n).toLowerCase().replace(/^the /,'')); if(h&&habits.indexOf(h)<0)habits.push(h);});
  does('Maybe, ask and never say as fact',habits.slice(0,2));});
 T(function(){if(r&&!r.unread)add('Feelings that weigh on them',hubHeavy().facts.feelings.filter(P.feel).slice(0,3));});
 T(function(){var seen={}; add('Body',W.filter(function(n){return n.sq>0&&P.place(B2K[n.b]);}).sort(function(a,b){return b.sq-a.sq;})
   .map(function(n){return (typeof AV_THE==='object'&&AV_THE[n.b])||'';}).filter(function(x){return x&&!seen[x]&&(seen[x]=1);}).slice(0,2));});
 T(function(){var L=hubThrRows().filter(function(x){return !srcSafe(x.p);}).slice(0,5); if(!L.length)return;
  add('In the middle of, things they left open',L.map(function(x){return x.p;}));
  L.forEach(function(x){var t=typeof x.t==='number'?x.t:Date.parse(x.t||''), d=t?Math.floor((now-t)/86400000):0;
   if(!o.thread||d>o.thread.days)o.thread={name:x.p,days:d};});});
 T(function(){add('Kept stories',((CURP.story&&CURP.story.entries)||[]).slice().reverse().map(function(e){
   var nm=e&&e.text&&storyThing(e.text); return nm?nm+' ('+hubWhen(e.t,now)+')':'';}).filter(Boolean).slice(0,3));});
 T(function(){var today=pracDay(now), due=ritPlans().filter(function(p){return ritCovers(p,today);}); if(!due.length)return;
  var s=due[0].steps&&due[0].steps[0], k=s&&typeof s==='object'?s.k:s, p=PRACTICE.filter(function(x){return x.k===k;})[0];
  var e=ritEntryFor(due[0],today), done=!!(e&&ritIsDone(e.x));
  if(p){add('Ritual today',p.nm+(done?', done':', not done yet')); if(!done)o.ritual=p.nm;}});
 T(function(){['main','side'].forEach(function(kind){var q=questToday(CURP,{kind:kind}); if(!q||!q.title)return;
   add('Quest',friendPlainTitle(q.title)+', day '+q.n+' of '+q.m+(q.today?', today done':', today open'));
   if(!o.quest)o.quest={title:friendPlainTitle(q.title),done:!!q.today};});});
 T(function(){var x=cqCard('receipts').read.releases().facts; if(x)add('Last release',[x.when.replace(/^on /,'')].concat(x.names.slice(0,3)).join(', '));});
 T(function(){var e=(CURP.story&&CURP.story.entries)||[], l=e[e.length-1]; if(l)add('Last entry written',hubWhen(l.t,now));});
 T(function(){add('Never opened',friendUnseen().map(function(n){var w=FRIEND_WHAT[String(n).toLowerCase()]; return w?'the '+n+' page ('+w+')':'the '+n+' page';}));});
 T(function(){o.secret=secretList(CURP).some(function(x){return !x.a;});});
 T(function(){var pr=((CURP.avatar&&CURP.avatar.pairs)||[]).filter(function(x){return x&&typeof x.be==='string'&&x.be.trim();})[0];
  if(pr&&!srcSafe(pr.be))o.goal=pr.be.trim().slice(0,SRC_FRIEND_MAX.goal);});
 return o;}
/* what never leaves: their last and middle name, their email, their birth date and place */
function friendNever(){
 var w=(CURP&&CURP.who)||{}, b=w.born||{}, s=authSession(), nm=String((CURP&&CURP.name)||'').trim().split(/\s+/).slice(1);
 return [w.last,w.middle,b.date,b.place,s&&s.email,CURP&&CURP.id].concat(nm);}
function friendMap(){
 return hubNets().slice(0,SRC_FRIEND_MAX.map).map(function(x){
  return {name:x.name, about:String(x.offer||x.name.replace(/[.-]/g,' ')).slice(0,SRC_FRIEND_MAX.about)};});}
/* the fields for this turn (authTalk2, ui/auth.js) */
function friendFields(said,who){
 var F={lab:!SRC_MODEL.friendReady, note:friendNote(), map:friendMap(), record:'', next:'', goal:''};
 if(!F.note)return F;
 var o=friendFacts(), never=friendNever(), strip=function(t){return srcModelStrip(t,{names:never.filter(Boolean),emails:[],ids:[]}).text;};
 F.record=srcFriendRecord(o.g,never);
 if(F.record.indexOf('[')>=0)F.record=F.record.split('\n').filter(function(l){return l.indexOf('[')<0;}).join('\n');
 if(o.goal&&strip(o.goal)===o.goal)F.goal=o.goal;
 var turns=SRC_CHAT.filter(function(r){return r.w==='me';}).length;
 if(turns<=1){SRC_FRIEND.lead=false; SRC_FRIEND.heavy=0; SRC_FRIEND.light=false; SRC_FRIEND.offered={};}
 if(cqcHurts(said)||SRC_HEAVY_SAID.test(said))SRC_FRIEND.heavy=turns;
 var lead=srcFriendLead({turns:turns,used:SRC_FRIEND.lead,said:said,hurt:cqcHurts(said),light:SRC_FRIEND.light,heavy:SRC_FRIEND.heavy,now:Date.now(),tz:new Date().getTimezoneOffset()*60000,
  mem:devGet('seaqLead')||{},quest:o.quest,secret:o.secret,thread:o.thread,ritual:o.ritual,hour:new Date().getHours(),unseen:friendUnseen()[0]});
 if(lead&&!srcSafe(lead.line)&&strip(lead.line)===lead.line){
  F.next=lead.line; SRC_FRIEND.lead=true; SRC_FRIEND.last=lead.id;
  var m=devGet('seaqLead')||{}; (m.said=m.said||{})[lead.id]=lead.day; devSet('seaqLead',m);}
 return F;}
/* a no straight after she was handed it rests that thing for a week */
function friendHeard(said){
 /* their switch for the stories, in their own words */
 if(/\b(?:stop|don'?t|do not|no more)\b[^.!?]{0,30}\b(?:send(?:ing)?|shar(?:e|ing))\b[^.!?]{0,20}\bstor(?:y|ies)\b/i.test(said)&&devGet('seaqStories')==='yes'){devSet('seaqStories','no'); SEAQ.understood=''; status('Your stories are no longer sent.');}
 var id=SRC_FRIEND.last; SRC_FRIEND.last=''; HUB.tap=null;
 if(id&&/^\s*(?:no|nope|nah|not (?:now|today|really)|leave it|later|drop it)\b/i.test(said)){
  var m=devGet('seaqLead')||{}; (m.rest=m.rest||{})[id]=Date.now()+SRC_LEAD_REST; devSet('seaqLead',m);}}
/* WHEN SHE IS ANSWERING, THE APP TAKES ONLY THESE: a yes or a no to a question that is waiting, and stop or
   pause for sound that is playing. Everything else is hers. True means the app may read the turn. */
function friendAppTurn(v){
 if(HUB.story||HUB.set)return true;
 var armed=HUB.armed;
 /* an avatar question with a yes on it: every answer is the app's, none goes to the talk */
 if(armed&&armed.k==='av7'&&armed.kind==='set')return true;
 /* "you're close": a yes or a no is the app's, anything else is the talk's */
 if(armed&&armed.k==='close'&&armed.kind==='set')return HUB_YES.test(hubNorm(v))||HUB_NO.test(hubNorm(v));
 /* the answer to the first arrival's one question is the app's, which leads them on from it (ui/cqname.js) */
 if(armed&&armed.kind==='welcome'&&hubStaged(armed)){var wm=cqWelcomeMeans(v); if(wm==='answer'){cqRestStart(v); HUB.armed=null; return false;} return !!wm;}
 if(!armed&&!HUB.set&&HUB.first&&cqRestTake(v)){hubCardPaint(); return false;}
 if(armed&&hubStaged(armed)){var a=hubIntent(v,{staged:true,counting:armed.kind==='count',deleting:armed.kind==='del'});
  if(a&&/^(?:confirm|decline|unclear|count)$/.test(a.intent))return true;}
 if(/^\W*(?:stop|pause|hush|shush|quiet|enough|carry on|keep going|resume|next|back|close)(?:\s+(?:it|that|this|please|now))*\W*$/i.test(v)&&
    (hubRunning()||(typeof medHears==='function'&&medHears())||ritsayHears()))return true;
 return false;}
/* heavy in their own words, where the hurt read is silent: a death, a grief, a break */
var SRC_HEAVY_SAID=/\b(?:died|dying|dead|death|funeral|passed away|lost (?:my|him|her|them|our)|miss(?:ing)? (?:him|her|them)|broke up|divorce|diagnos\w+|can'?t stop crying|cried|crying|scared|terrified)\b/i;
/* THE RECORD NOTE IS ASKED ONCE, BEFORE THE FIRST TALK, as two taps under the talk. It is not a turn: nothing
   waits on it, nothing spoken answers it, and once they have started to talk it is put away. No yes, no note. */
var FRIEND_ASK='Can I see a short note about you each time, so I know you? It goes to OpenAI with what you say. It never holds a full story.';
function friendAskShows(){
 var unasked=seaqMay()&&seaqMaskOk()?devGet('seaqStories')===null:devGet('seaqNote')===null&&!devGet('seaqAsked');
 return friendLive()&&!!CURP&&!showOnly()&&unasked&&!SRC_CHAT.some(function(r){return r.w==='me';});}
function friendAnswer(yes){
 if(seaqMay()&&seaqMaskOk())devSet('seaqStories',yes?'yes':'no');
 devSet('seaqNote',yes?'yes':'no'); devSet('seaqAsked','1'); if(yes)seaqBefore(); hubCardPaint();}
/* WHAT SHE NAMED, AS A TAP. It never runs by itself and a spoken yes does not press it */
function friendTap(name,sent){
 if(typeof name!=='string'||!sent||sent.indexOf(name)<0)return;
 /* never pushed twice: a step already held out in this talk is not held out again */
 if(SRC_FRIEND.offered[name])return;
 var w=hubNets().filter(function(x){return x.name===name;})[0]; if(!w)return;
 var label=String(w.offer||'').replace(/^Want (?:to |an? |the )?/,'').replace(/\?$/,'')||name.replace(/-/g,' ');
 SRC_FRIEND.offered[name]=1;
 HUB.tap={at:Date.now(),kind:'ask',pid:CURP.id,net:w,ids:hubJustNamed(srcLatestUserTurn()),label:label.charAt(0).toUpperCase()+label.slice(1),heard:label};}
/* HER REPLY LANDS. True when this was one of hers and has been dealt with */
function friendLand(ticket,row,r){
 if(!ticket.friend)return false;
 var ok=r.ok&&r.raw&&r.raw.friend===SRC_FRIEND_REV;
 if(r.ok&&!ok)return false;        /* an older answer: read the old way */
 /* her first sentence was already said: whatever failed after it, that sentence stands */
 if(!r.ok&&ticket.early&&r.code!=='cancelled'){SRC_FRIEND.down=false; srcModelReason('accepted'); return true;}
 if(!r.ok){if(r.code!=='cancelled')SRC_FRIEND.down=true; return false;}
 SRC_FRIEND.down=false;
 SRC_FRIEND.light=r.raw.tone==='light'||r.raw.tone==='laugh';
 /* she heard it as heavy: nothing of the app's own is brought up for three turns */
 if(r.raw.tone==='heavy')SRC_FRIEND.heavy=SRC_CHAT.filter(function(x){return x.w==='me';}).length;
 var line=srcModelTake(r.line,true);
 var c=srcFriendCheck(line,friendSeen(ticket));
 if(ticket.early){
  var said=ticket.early.line, all=c.line&&c.line.indexOf(said)===0?c.line:c.line&&c.line.indexOf(said)<0?said+' '+c.line:said;
  ticket.early.rest=all.slice(said.length).trim(); ticket.early.peer&&(ticket.early.peer.q=all); c={line:all,cuts:c.cuts,noted:c.noted};}
 /* a stub left by the cutting, "No, Priya.", is no reply: she is asked once more */
 if(c.line&&c.cuts&&c.cuts.length&&c.line.split(/\s+/).length<4&&!ticket.again&&!ticket.early&&ticket.resend){ticket.again=true; row.mp=true; ticket.resend(); return true;}
 if(!c.line){
  /* nothing of it may stand: she is asked once more, and after that the app's late line speaks */
  if(!ticket.again&&ticket.resend){ticket.again=true; row.mp=true; ticket.resend(); return true;}
  SRC_FRIEND.down=true; srcModelReason('safety_hold');
  r.ok=false; r.code='upstream'; return false;}
 row.tq=row.q; row.q=row.mq=c.line; row.mg=ticket.generation; row.mv2=true; row.mCtx={kind:'seaq'}; row.seaq=1;
 srcModelReason('accepted');
 if(typeof talkLog==='function')talkLog('reply',{r:r,row:row,line:line,kept:c.line,cuts:c.cuts,noted:c.noted});
 friendTap(r.wants,ticket.abilities);
 seaqListen(ticket.sent);
 return true;}
/* what her line is checked against: what they said, what she was told, and their stories */
function friendSeen(ticket){
 var said=SRC_CHAT.filter(function(x){return x.w==='me';}).map(function(x){return x.t;}).join('\n');
 var now=SRC_CHAT.length, mine=SRC_CHAT.filter(function(x){return x.w==='me';}).length;
 while(now&&SRC_CHAT[now-1].w!=='me')now--;
 var last=now?String(SRC_CHAT[now-1].t||''):'';
 return {before:SRC_CHAT.slice(0,now).filter(function(x){return x.w==='src'&&x.seaq;}).map(function(x){return x.q;}), last:last,
  hurt:!!SRC_FRIEND.heavy&&mine-SRC_FRIEND.heavy<=2, said:said+'\n'+ticket.sent+(ticket.storyText?'\n'+ticket.storyText:''),record:[ticket.friend.record,ticket.friend.next,ticket.friend.goal,ticket.storyText||''].join('\n'),done:ticket.did};}
