/* SEAQ THE COMPANION, behind one switch that is off. On when the server names the new talk (capabilities
   friendRevision), or on this device after ?friend=1 (?friend=0 turns it off). Off, nothing here is sent. */
var SRC_FRIEND={url:false,down:false,lead:false,last:'',replies:0};
function friendLab(){
 if(!SRC_FRIEND.url){SRC_FRIEND.url=true;
  var m=/[?&]friend=([01])/.exec(typeof location!=='undefined'?String(location.search):'');
  if(m)devSet('seaqFriend',m[1]==='1'?'lab':'off');}
 return devGet('seaqFriend')==='lab';}
function friendOn(){return !!SRC_MODEL.friendReady||friendLab();}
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
 if(turns<=1){SRC_FRIEND.lead=false; SRC_FRIEND.replies=0; SRC_FRIEND.asked=false;}
 var lead=srcFriendLead({turns:turns,used:SRC_FRIEND.lead,said:said,hurt:cqcHurts(said),now:Date.now(),tz:new Date().getTimezoneOffset()*60000,
  mem:devGet('seaqLead')||{},quest:o.quest,secret:o.secret,thread:o.thread,ritual:o.ritual,hour:new Date().getHours(),unseen:friendUnseen()[0]});
 if(lead&&!srcSafe(lead.line)&&strip(lead.line)===lead.line){
  F.next=lead.line; SRC_FRIEND.lead=true; SRC_FRIEND.last=lead.id;
  var m=devGet('seaqLead')||{}; (m.said=m.said||{})[lead.id]=lead.day; devSet('seaqLead',m);}
 return F;}
/* a no straight after she was handed it rests that thing for a week */
function friendHeard(said){
 var id=SRC_FRIEND.last; SRC_FRIEND.last=''; HUB.tap=null;
 if(id&&/^\s*(?:no|nope|nah|not (?:now|today|really)|leave it|later|drop it)\b/i.test(said)){
  var m=devGet('seaqLead')||{}; (m.rest=m.rest||{})[id]=Date.now()+SRC_LEAD_REST; devSet('seaqLead',m);}}
/* WHEN SHE IS ANSWERING, THE APP TAKES ONLY THESE: a yes or a no to a question that is waiting, and stop or
   pause for sound that is playing. Everything else is hers. True means the app may read the turn. */
function friendAppTurn(v){
 if(HUB.story||HUB.set)return true;
 var armed=HUB.armed;
 if(armed&&hubStaged(armed)){var a=hubIntent(v,{staged:true,counting:armed.kind==='count',deleting:armed.kind==='del'});
  if(a&&/^(?:confirm|decline|unclear|count)$/.test(a.intent))return true;}
 if(/^\W*(?:stop|pause|hush|shush|quiet|enough|carry on|keep going|resume|next|back|close)(?:\s+(?:it|that|this|please|now))*\W*$/i.test(v)&&
    (hubRunning()||(typeof medHears==='function'&&medHears())||ritsayHears()))return true;
 return false;}
/* a plain yes or no to the note, and nothing else: 'confirm', 'decline' or '' */
function friendNoteSaid(v){
 var t=String(v||'').toLowerCase().replace(/[\u2018\u2019']/g,'').replace(/[^a-z]+/g,' ').trim();
 if(/^(?:no|nope|nah|not now|please dont|please do not|id rather not)(?: (?:no|thanks|thank you|not now|please dont|please do not))*$/.test(t))return 'decline';
 if(/^(?:yes|yeah|yep|yup|sure|ok|okay|go ahead|please do|you can|you may|of course|thats fine|thats ok|thats okay|that is fine|that is ok|that is okay)(?: (?:yes|sure|please|of course|go ahead|you can|you may|do|thats|that is|its|it is|fine|ok|okay|good|alright|all right|with me|by me))*$/.test(t))return 'confirm';
 return '';}
/* THE RECORD NOTE IS ASKED ONCE, under one of her replies that asked nothing, and by the third in any case */
var FRIEND_ASK='Can I see a short note about you each time, so I know you? It goes to OpenAI with what you say. It never holds a full story.';
function friendAsk(row){
 SRC_FRIEND.replies++;
 if(devGet('seaqNote')!==null||SRC_FRIEND.asked||HUB.armed||!CURP||showOnly())return;
 var q=/\?\s*$/.test(row.q);
 if(q&&SRC_FRIEND.replies<3)return;
 var line=q?srcSents(row.q).filter(function(x){return !/\?\s*$/.test(x);}).join(' '):row.q;
 row.q=row.mq=(line?line+' ':'')+FRIEND_ASK;
 SRC_FRIEND.asked=true;
 HUB.armed={at:Date.now(),kind:'friendok',pid:CURP.id,heard:'A short note about you'};}
/* WHAT SHE NAMED, AS A TAP. It never runs by itself and a spoken yes does not press it */
function friendTap(name,sent){
 if(typeof name!=='string'||!sent||sent.indexOf(name)<0)return;
 var w=hubNets().filter(function(x){return x.name===name;})[0]; if(!w)return;
 var label=String(w.offer||'').replace(/^Want (?:to |an? |the )?/,'').replace(/\?$/,'')||name.replace(/-/g,' ');
 HUB.tap={at:Date.now(),kind:'ask',pid:CURP.id,net:w,ids:hubJustNamed(srcLatestUserTurn()),label:label.charAt(0).toUpperCase()+label.slice(1),heard:label};}
/* HER REPLY LANDS. True when this was one of hers and has been dealt with */
function friendLand(ticket,row,r){
 if(!ticket.friend)return false;
 var ok=r.ok&&r.raw&&r.raw.friend===SRC_FRIEND_REV;
 if(r.ok&&!ok)return false;        /* an older answer: read the old way */
 if(!r.ok){if(r.code!=='cancelled')SRC_FRIEND.down=true; return false;}
 SRC_FRIEND.down=false;
 var line=srcModelTake(r.line,true);
 var seen=SRC_CHAT.filter(function(x){return x.w==='me';}).map(function(x){return x.t;}).join('\n');
 var c=srcFriendCheck(line,{said:seen+'\n'+ticket.sent,record:[ticket.friend.record,ticket.friend.next,ticket.friend.goal].join('\n'),done:ticket.did});
 if(!c.line){
  /* nothing of it may stand: she is asked once more, and after that the app's late line speaks */
  if(!ticket.again&&ticket.resend){ticket.again=true; row.mp=true; ticket.resend(); return true;}
  SRC_FRIEND.down=true; srcModelReason('safety_hold');
  r.ok=false; r.code='upstream'; return false;}
 row.tq=row.q; row.q=row.mq=c.line; row.mg=ticket.generation; row.mv2=true; row.mCtx={kind:'seaq'}; row.seaq=1;
 srcModelReason('accepted');
 if(typeof talkLog==='function')talkLog('reply',{r:r,row:row,line:line,kept:c.line,cuts:c.cuts});
 friendTap(r.wants,ticket.abilities);
 friendAsk(row);
 return true;}
