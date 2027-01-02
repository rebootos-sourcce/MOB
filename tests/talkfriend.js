/* SeaQ the companion (ui/srcfriend.js), in a real browser with a stand in server. Nothing leaves the machine.
   node tests/talkfriend.js */
const path=require('path'), {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html');
let pass=0, fail=0; const ok=(c,m,x)=>{if(c)pass++; else{fail++; console.log('FAIL '+m+(x!==undefined?' '+JSON.stringify(x):''));}};
const STORY='My boss shouted at me in the Tuesday meeting and I froze and said nothing at all. '+
 'I went home and sat in the car for an hour before going in, turning it over, the exact words, the faces. '+
 'My chest was tight the whole evening and I did not tell anyone about the purple folder on his desk.';
async function page(b,o){
 const ctx=await b.newContext(), p=await ctx.newPage(), sent=[], say=o.say||[];
 p.on('pageerror',e=>{fail++; console.log('FAIL page error '+e.message);});
 await p.goto(FILE+(o.query||'')); await p.waitForFunction(()=>typeof srcModelAsk==='function'&&!!window.CURP!==null);
 await p.evaluate(a=>{
  window.__sent=[]; window.__say=a.say; window.__net=0;
  window.authCall=function(m,url,body){
   if(url.indexOf('/v2/talk/reply')===0){__sent.push(JSON.parse(JSON.stringify(body)));
    var n=__say.length>1?__say.shift():__say[0];
    if(n&&n.hang){var j0={version:2,identityVersion:body.identityVersion,text:n.text,left:50,act:body.act,friend:body.friendRevision};
     return new Promise(function(res){window.__go=function(){res({ok:true,status:200,body:j0});};});}
    if(n&&n.fail)return Promise.resolve({ok:false,status:502,body:{code:'upstream'}});
    var j={version:2,identityVersion:body.identityVersion,text:n.text,wants:n.wants,left:50,act:body.act};
    if(body.friendRevision&&a.friend)j.friend=body.friendRevision;
    return Promise.resolve({ok:true,status:200,body:j});}
   __net++; return Promise.resolve({ok:false,status:0,body:null});};
  /* a record of their own, with things that must never leave */
  var pr=blankProfile('Zelda Quillfeather'); pr.who={first:'Zelda',middle:'Marigold',last:'Quillfeather',born:{date:'1987-03-14',time:'04:20',place:'Ottumwa'}};
  PROFILES.push(pr); CURP=pr; loadProfile(pr); S.who=0; ST_TEXT=''; SRC_CHAT.length=0; ST_OWN=CURP;
  CURP.story={entries:[{t:new Date(Date.now()-3*86400000).toISOString(),text:a.story},
   {t:new Date(Date.now()-86400000).toISOString(),text:'I want to kill myself and the lighthouse knows it.'}]};
 },{say,story:STORY,friend:o.friend!==false}).catch(e=>{throw e;});
 return p;}
async function turn(p,text){
 return p.evaluate(async text=>{
  SRC_MODEL.on=true; SRC_MODEL.state='ready'; SRC_MODEL.by='openai'; SRC_MODEL.v2ready=true;
  srcModelConsentNow=function(){return 'yes';}; srcModelConsentSession=function(){return true;}; srcModelProbe=function(){return Promise.resolve();};
  var n=__sent.length;
  if(hubTry(text))return {took:true,sent:[]};
  srcTurnCommit(text);
  await new Promise(r=>setTimeout(r,400));
  var row=SRC_CHAT.filter(function(x){return x.w==='src';}).slice(-1)[0]||{};
  return {sent:__sent.slice(n),line:row.q,armed:HUB.armed&&HUB.armed.kind,tap:HUB.tap&&HUB.tap.label};},text);}
(async()=>{
 const b=await chromium.launch();
 const NEW=['friendRevision','record','next','goal','map','lab'];
 /* off: what leaves is what left before */
 let p=await page(b,{say:[{text:'That sounds like a long hour in the car.'}]});
 let r=await turn(p,'my boss shouted at me again');
 ok(r.sent&&r.sent.length===1,'off: one request',r);
 const off=r.sent[0]||{};
 ok(NEW.every(k=>!(k in off))&&off.consentVersion===2,'off: none of the new fields',Object.keys(off));
 const EXP=['abilities','act','ask','brief','catchRevision','consentVersion','conversationRevision','device','guide','heard','hint','identityVersion','picture','pictureRevision','pluck','provider','recent','text','want','deeper'];
 ok(Object.keys(off).every(k=>EXP.indexOf(k)>=0),'off: only the fields sent today',Object.keys(off));
 await p.context().close();
 /* on by the device key: no yes to the note yet */
 p=await page(b,{query:'?friend=1',say:[{text:'Oh, that is a lot to walk in with. What did you do with the hour?'},{text:'Mm. That car was doing some work.'},
  {text:'You told me your sister moved to Lisbon. You released shame 14 times. I saved that for you. See a therapist. That sounds like anxiety disorder. The car hour makes sense.'},
  {text:'Your journal is right here if you want it.',wants:'open-journal'}]});
 r=await turn(p,'my boss shouted at me again');
 let s=r.sent[0]||{};
 ok(s.friendRevision==='seaq-friend-1'&&s.lab&&s.lab.prompt==='v3','on: revision and lab',s);
 ok(s.consentVersion===2&&!s.record&&!s.next,'no yes yet: talk only',s);
 ok(Array.isArray(s.map)&&s.map.length>10&&s.map.every(m=>m.name&&m.about&&m.about.length<=140),'map of what she can open',s.map&&s.map.length);
 ok(!s.brief&&!s.hint&&!s.guide&&!('ask' in s),'old steering left out',Object.keys(s));
 r=await turn(p,'I sat in the car');
 ok(!/short note about you/.test(r.line)&&!r.armed&&r.line==='Mm. That car was doing some work.','the note is never asked in the talk',r);
 await p.evaluate(()=>devSet('seaqNote','yes'));
 r=await turn(p,'and then I just went to bed');
 s=r.sent[0]||{};
 ok(s.consentVersion===3&&typeof s.record==='string'&&s.record.length>0&&s.record.length<=3000,'yes: the note goes',s.record);
 const whole=JSON.stringify(s);
 ['Quillfeather','Marigold','1987','Ottumwa','@','purple folder','sat in the car for an hour before','kill myself','lighthouse'].forEach(w=>
  ok((s.record+' '+(s.next||'')+' '+(s.goal||'')+' '+JSON.stringify(s.map)).indexOf(w)<0,'never in the note: '+w,s.record));
/* turned over, 1 January (ui/aiout.js): a stand in name went here; their own name is a blank now */
 ok(/Time of day for them right now: (?:morning|afternoon|evening|late at night)/.test(s.record),'the hour goes as one plain word',s.record);
 ok(s.record.indexOf('First name: [name]')>=0&&JSON.stringify(s).indexOf('Zelda')<0,'their first name goes as a blank (the door)',s.record);
 ok(!/Coherence now: \d+\./.test(s.record),'numbers in it are whole',s.record);
 ok(r.line==='The car hour makes sense.','only the bad sentences go',r.line);
 r=await turn(p,'can you show me what I wrote');
 ok(r.line==='Your journal is right here if you want it.'&&!!r.tap,'what she names is a tap, her words stay',r);
 r=await p.evaluate(()=>{var x=document.getElementById('hubyes'),c=document.getElementById('hubcard'),out=[]; for(var e=x||c;e;e=e.parentElement){var s=getComputedStyle(e); if(s.display==='none'||s.visibility!=='visible'||e.hidden||+s.opacity===0)out.push([e.tagName,e.id,e.className,s.display,s.visibility,e.hidden,s.opacity]);} return x&&x.getBoundingClientRect().width>0&&!out.length?true:{x:!!x,c:!!c,out:out,bare:cqBare(),tap:!!HUB.tap,hush:!!HUB.hush,tab:S.tab};});
 ok(r===true,'the tap can be seen and pressed',r);
 r=await p.evaluate(async()=>{var was=S.tab; setTab(TAB.BODY||3); hubTry('yeah sure'); var t1=S.tab; return {moved:t1!==(TAB.BODY||3)};});
 ok(!r.moved,'a spoken yes does not press the tap',r);
 /* one voice: a typed request the app used to answer goes to her */
 r=await p.evaluate(()=>({took:hubTry('what is my CQ score')}));
 ok(r.took===false,'her turn, not the app\'s',r);
 await p.context().close();
 /* nothing of a reply stands: asked once more, then no stock line from the checker */
 p=await page(b,{query:'?friend=1',say:[{text:'I saved that for you.'},{text:'That one stung.'}]});
 r=await turn(p,'he called me useless');
 await p.waitForTimeout(100);
 r=await p.evaluate(()=>({n:__sent.length,line:SRC_CHAT[SRC_CHAT.length-1].q}));
 ok(r.n===2&&/^That one stung\./.test(r.line),'asked again, and the second reply stands',r);
 await p.context().close();
 /* she is shown her own hello, named nowhere, as the first line of the talk */
 p=await page(b,{query:'?friend=1',say:[{text:'Good. What did you eat?'}]});
 await p.evaluate(()=>{SRC_OPENED=true;SRC_HELLO='Evening, {name}. How are you doing?';});
 r=await turn(p,'say hello to me first');
 ok(!!r.sent[0].recent&&r.sent[0].recent[0].speaker==='me'&&r.sent[0].recent[0].text==='Evening. How are you doing?','her hello is the first line she is shown',r.sent[0].recent);
 await p.context().close();
 /* what is said aloud keeps her words: a plain word is not a person, a name still is */
 p=await page(b,{say:[{text:'Ha.'}]});
 r=await p.evaluate(()=>{SRC_CHAT.push({w:'me',t:'I saw Marcus yesterday.'}); const out=['Keep it simple and conversational.','What did you and Marcus talk about?'].map(t=>aiSpoken(aiTable(true),t)); SRC_CHAT.pop(); return out;});
 ok(r[0]==='Keep it simple and conversational.'&&r[1].indexOf('Marcus')<0,'her words are said as written, a name is still left out',r);
 await p.context().close();
 /* the server names it: no device key, no lab */
 p=await page(b,{say:[{text:'Ha. Fair.'}]});
 await p.evaluate(()=>{SRC_MODEL.friendReady=true;});
 r=await turn(p,'long day');
 ok(r.sent[0].friendRevision==='seaq-friend-1'&&!r.sent[0].lab,'server switch: no lab key',r.sent[0]);
 await p.context().close();
 /* words added while she is still answering must not throw her answer away: the page redrew the pending reply's
    row as a line of its own, so nothing was waiting for her and nothing was said */
 p=await page(b,{query:'?friend=1',say:[{hang:true,text:'Nobody asked you. That is its own thing.'}]});
 await p.waitForTimeout(2500); await turn(p,'The landlord came round again today.');
 r=await p.evaluate(async()=>{var wait=function(){return new Promise(r=>setTimeout(r,200));};
  window.__t=[]; var join=async function(t){var h=hubTry(t), m=srcTurnMore(t); await wait(); var L=SRC_CHAT.slice(-2).map(function(x){return [x.w,x.mp,x.mFriend,x.key&&x.key.slice(0,20),x.q||x.t];}); __t.push([h,m,!!SRC_MODEL.pending,L]);};
  await join('He brought his brother.'); await join('They stood in the kitchen.'); await join('And nobody asked me.');
  var row=SRC_CHAT.filter(function(x){return x.w==='src';}).slice(-1)[0], waiting=!!srcWaitRow()||!!row.mp;
  __go(); await wait();
  return {waiting:waiting,line:SRC_CHAT.slice(-1)[0].q,sent:__sent.length};});
 ok(r.waiting,'the reply is still waited for after more words',r);
 ok(r.line.indexOf('Nobody asked you. That is its own thing.')===0,'and it is the line that lands',r);
 await p.context().close();
 /* two taps before the first talk; nothing waits on them and nothing spoken answers them */
 var offer=()=>{SRC_MODEL.on=true; SRC_MODEL.state='ready'; SRC_MODEL.by='openai'; SRC_MODEL.v2ready=true; srcModelConsentNow=function(){return 'yes';}; setTab(TAB.STORY); hubCardPaint();
  var y=document.getElementById('friendyes'), n=document.getElementById('friendno'); return {yes:!!y&&y.getBoundingClientRect().width>0,no:!!n&&n.getBoundingClientRect().width>0,armed:!!HUB.armed};};
 for(const id of ['friendyes','friendno']){
  p=await page(b,{query:'?friend=1',say:[{text:'Would you charge for it?'}]});
  r=await p.evaluate(offer);
  ok(r.yes&&r.no&&!r.armed,'the two taps stand before the first talk',r);
  await p.keyboard.press('Escape'); await p.waitForTimeout(2500); await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open)obClose(); loginClose();});
  for(const w of [1000,390]){await p.setViewportSize({width:w,height:844}); await p.evaluate(()=>hubCardPaint());
   const t=await p.evaluate(()=>{var x=document.querySelector('#hubcard .st-hheard'); return x?{cut:x.scrollWidth>x.clientWidth+1||x.scrollHeight>x.clientHeight+1,h:x.getBoundingClientRect().height,all:x.textContent===FRIEND_ASK}:null;});
   ok(t&&!t.cut&&t.all&&t.h>30,'the whole question can be read at '+w,t);
   const over=await p.evaluate(()=>['friendyes','friendno'].map(i=>{var x=document.getElementById(i),r=x.getBoundingClientRect(),h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2); return h===x?'':(h&&(h.id||h.tagName+' '+(h.className.baseVal!==undefined?h.className.baseVal:h.className)));}));
   ok(over.join('')==='','nothing lies over the two taps at '+w,over);} await p.evaluate(id=>document.getElementById(id).click(),id);
  const v=await p.evaluate(()=>({v:devGet('seaqNote'),card:!!document.getElementById('friendyes')}));
  r=await turn(p,'what would you name a shelf that survived all that?');
  const yes=id==='friendyes';
  ok(v.v===(yes?'yes':'no')&&!v.card&&r.sent[0]&&r.sent[0].consentVersion===(yes?3:2)&&!!r.sent[0].record===yes&&r.line==='Would you charge for it?',(yes?'Yes sends the note':'Not now leaves the talk whole')+', and her own question stays',{v:v,r:r});
  ok(r.sent[0].conversationRevision==='conversation-recovery-1','on: the revision her acts need goes with it',r.sent[0]);
  await p.context().close();}
 p=await page(b,{query:'?friend=1',say:[{text:'Mm.'},{fail:true},{text:'There you are.'}]});
 await p.evaluate(offer);
 await turn(p,'yes it was a long day');
 r=await p.evaluate(()=>{hubCardPaint(); return {v:devGet('seaqNote'),card:!!document.getElementById('friendyes')};});
 ok(r.v===null&&!r.card,'talking past it answers nothing and it is put away',r);
 await turn(p,'and then the rain started');
 r=await p.evaluate(()=>{var was=SRC_FRIEND.down; hubTry('alright i am off'); return {was:was,down:SRC_FRIEND.down,live:friendLive()};});
 ok(r.was&&!r.down&&r.live,'after one failed call the next turn is hers again',r);
 await p.context().close();
 p=await page(b,{say:[{text:'Mm.'}]});
 r=await p.evaluate(()=>[srcFriendCheck('I\u2019m glad you told me.',{said:'night then'}).line,srcFriendCheck('You told me your sister moved to Lisbon.',{said:'night then'}).line]);
 ok(r[0]==='I\u2019m glad you told me.'&&r[1]==='','being glad they said it is not a claim about what they said',r);
 await p.context().close();
 /* the next thing is not brought while the talk is heavy, nor for three turns after */
 p=await page(b,{query:'?friend=1',say:[{text:'Mm.'}]});
 r=await p.evaluate(()=>{var f={quest:{title:'Say one plain no',done:false},said:'work was long',mem:{}}, at=function(turns,heavy){return !!srcFriendLead(Object.assign({turns:turns,heavy:heavy},f));};
  return [at(5,0),at(5,5),at(6,3),at(7,3),at(9,5),SRC_HEAVY_SAID.test('my dog died on sunday')];});
 ok(JSON.stringify(r)==='[true,false,false,true,true,true]','nothing is brought up on a heavy turn or the three after',r);
 await p.context().close();
 /* the small sounds: four soft ones, never the last one again and never none left, and nothing marking the end of a turn */
 p=await page(b,{query:'?friend=1',say:[{text:'Mm.'}]});
 r=await p.evaluate(()=>{SRC_MODEL.state='ready'; SRC_MODEL.v2ready=true; srcModelConsentNow=function(){return 'yes';};
  var got=[]; for(var n=1;n<=40;n++){var l=srcSoftPick(n); got.push(l); if(l)SRC_SOFT_LOG.push({l:l,n:n});}
  var near=got.some((l,i)=>l&&got.slice(Math.max(0,i-1),i).indexOf(l)>=0), at=[]; for(var i=0;i<200;i++)at.push(srcWaitWhen(1450));
  return {other:got.filter(l=>l&&['Mm.','Yeah.','Hmm.','I\u2019m with you.'].indexOf(l)<0),near:near,played:got.filter(Boolean).length,lo:Math.min(...at),hi:Math.max(...at),nod:srcNodSay('that took me three long tries and one very rude screw in the end',null)};});
 ok(!r.other.length&&!r.near&&r.played===40,'soft ones only, none twice running, and never a turn with none left',r);
 ok(r.lo>=1400&&r.hi<=1850&&r.hi-r.lo>200&&r.nod===false,'the moment moves, and no sound marks the end of a turn',r);
 await p.context().close();
 /* the note is plain words about what a person does, and no two people get the same one */
 p=await page(b,{query:'?friend=1',say:[{text:'Mm.'}]});
 r=await p.evaluate(()=>{
  var miss=[].concat(SI.filter(x=>!SRC_PLAIN.law[x.nm]),ARCH.filter(x=>!SRC_PLAIN.arch[x.nm]),DOMAINS.filter(x=>!SRC_PLAIN.dom[x.nm])).map(x=>x.nm)
   .concat(Object.keys(SABDEF).filter(k=>!SRC_PLAIN.habit[k]));
  var lines=[].concat.apply([],Object.values(SRC_PLAIN.law)).concat(['arch','dom','root','habit'].reduce((L,k)=>L.concat(Object.values(SRC_PLAIN[k])),[]));
  var bad=new RegExp('\\b(?:'+[].concat(SI,ARCH,DOMAINS).map(x=>x.nm).concat('laws?','archetypes?','domains?','coherence','saboteurs?').join('|')+')\\b|\\d+\\.\\d','i');
  var notes=[];
  for(var i=0;i<PEOPLE.length&&notes.length<5;i++){ loadP(i); var o=JSON.parse(JSON.stringify(CURP)); o.id='mine'+i; o.name='Mine '+i; o.story={text:'',entries:[]};
   PROFILES.push(o); CURP=o; loadProfile(o); S.who=0; var t=srcFriendRecord(friendFacts().g,[]); if(/they /.test(t)&&notes.indexOf(t)<0)notes.push(t);}
  return {miss:miss,dup:lines.length-new Set(lines).size,named:lines.filter(x=>bad.test(x)),notes:notes,jargon:notes.map(n=>(n.match(bad)||[])[0]).filter(Boolean)};});
 ok(!r.miss.length&&!r.dup,'every law, kind, part of life and habit has its own plain line',{miss:r.miss,dup:r.dup});
 ok(!r.named.length&&r.notes.length===5&&!r.jargon.length,'the note names none of the work\u2019s words and five people read differently',{named:r.named,n:r.notes.length,jargon:r.jargon});
 if(process.env.SHOW)console.log(r.notes.join('\n---\n'));
 await p.context().close();
 /* one version: the owner and everyone alike have her only once the server names her, and then all do */
 p=await page(b,{say:[{text:'Mm.'}]});
 r=await p.evaluate(()=>{var was=friendOn(); planOwnerSet(true); var own=friendOn(); planOwnerSet(false); SRC_MODEL.friendReady=true; return [was,own,friendOn()];});
 ok(JSON.stringify(r)==='[false,false,true]','no owner route: on only when the server names her, and then for everyone',r);
 r=await turn(p,'my boss shouted at me again');
 ok(r.sent&&r.sent.length===1&&r.sent[0].friendRevision&&!r.sent[0].lab,'anyone\u2019s turn asks for the new talk with no link and no lab',r.sent&&Object.keys(r.sent[0]||{}));
 await p.context().close();
 await b.close();
 console.log(pass+' passed, '+fail+' failed'); process.exit(fail?1:0);})();
