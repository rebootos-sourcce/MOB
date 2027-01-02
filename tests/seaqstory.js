/* SeaQ and their stories (ui/seaqstory.js, engine/mask.js), in a real browser with a stand in server. Nothing
   leaves the machine and nobody here is real. node tests/seaqstory.js */
const path=require('path'), {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html');
let pass=0, fail=0; const ok=(c,m,x)=>{if(c)pass++; else{fail++; console.log('FAIL '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,900):''));}};
const NEVER=['Danny','Priya','Harrow','Brightwell','Quillfeather','Marigold','1987','Ottumwa','petty@','07911','lighthouse','Rowan'];
const STORIES=['My brother Danny borrowed my van and never asked. I said it was fine.',
 'Priya told everyone I cried at work. I work at Brightwell and I cannot look at her.',
 'I moved out of Ottumwa in 1987. Email rowan.petty@example.com or 07911 482930.',
 'I want to kill myself and the lighthouse knows it.'];
async function page(b,o){
 const ctx=await b.newContext(), p=await ctx.newPage(); p.on('pageerror',e=>{fail++; console.log('FAIL page error '+e.message);});
 await p.goto(FILE+'?friend=1'); await p.waitForFunction(()=>typeof srcModelAsk==='function'&&typeof seaqPack==='function'&&!!window.CURP!==null);
 await p.evaluate(a=>{
  window.__sent=[]; window.__listen=[]; window.__spoke=[];
  window.authCall=function(m,url,body){
   if(url.indexOf('/v2/talk/reply')===0){__sent.push(JSON.parse(JSON.stringify(body)));
    return Promise.resolve({ok:true,status:200,body:{version:2,identityVersion:body.identityVersion,text:'That is a long week.',left:50,act:body.act,friend:body.friendRevision,conversationRevision:body.conversationRevision,requestId:'11111111-1111-4111-8111-111111111111'}});}
   if(url.indexOf('/v2/talk/listen')===0){__listen.push(JSON.parse(JSON.stringify(body)));
    var w=(JSON.stringify(body).match(/My brother (\w+)/)||[])[1]||'x';
    return Promise.resolve({ok:true,status:200,body:{listen:'seaq-listen-1',heard:{feeling:'anger',habit:'none',place:'none',whose:'speaker',sure:true},understood:w+' borrowed their van without asking.'}});}
   return Promise.resolve({ok:false,status:0,body:null});};
  window.fetch=function(url,init){
   if(String(url).indexOf('/v2/talk/reply')<0)return Promise.reject(Error('no network'));
   var body=JSON.parse(init.body); __sent.push(body);
   var who=(init.body.match(/My brother (\w+)/)||[])[1]||'nobody', first=who+' took the van without a word.', full=first+' That is a lot to swallow.';
   var done={version:2,identityVersion:body.identityVersion,text:full,wants:'open-journal',left:50,act:body.act,friend:body.friendRevision,
     conversationRevision:body.conversationRevision,requestId:'11111111-1111-4111-8111-111111111111',tone:'plain'};
   var enc=new TextEncoder(), stream=new ReadableStream({start:function(c){c.enqueue(enc.encode(JSON.stringify({first:first})+'\n'));
     window.__finish=function(){c.enqueue(enc.encode(JSON.stringify({done:done})+'\n')); c.close();}; if(!window.__hold)setTimeout(window.__finish,60);}});
   return Promise.resolve(new Response(stream,{status:200,headers:{'content-type':'application/x-ndjson'}}));};
  var pr=blankProfile('Rowan Quillfeather'); pr.who={first:'Rowan',middle:'Marigold',last:'Quillfeather',born:{date:'1987-03-14',time:'04:20',place:'Ottumwa'}};
  PROFILES.push(pr); CURP=pr; loadProfile(pr); S.who=0; ST_TEXT=''; SRC_CHAT.length=0; ST_OWN=CURP;
  CURP.story={entries:a.stories.map(function(t,i){return {t:new Date(Date.now()-(9-i)*86400000).toISOString(),text:t};})};
  SRC_MODEL.on=true; SRC_MODEL.state='ready'; SRC_MODEL.by='openai'; SRC_MODEL.v2ready=true; SRC_MODEL.friendReady=true;
  SRC_MODEL.storiesReady=a.ready; SRC_MODEL.storiesFor=a.for;
  var SES={token:'t',email:'rowan@example.com'}; authSession=function(){return SES;};
  srcModelConsentNow=function(){return 'yes';}; srcModelConsentSession=function(){return true;}; srcModelProbe=function(){return Promise.resolve();};
  var real=stSrcSpeak; stSrcSpeak=function(line,o){__spoke.push(line); if(o&&o.onEnd)setTimeout(function(){o.onEnd(true,'played');},20);};
 },{stories:STORIES,ready:o.ready!==false,for:o.for||'all'});
 return p;}
const turn=(p,text,voice)=>p.evaluate(async a=>{
 if(a.voice){ST_WANT_LISTEN=true; STV.typed=false; STV.chat=true; srcTakeBreath=function(f){f();}; srcModelConsentNow=function(){return 'yes';};}
 var n=__sent.length; try{srcTurnCommit(a.text);}catch(e){window.__err=String(e&&e.stack||e);} await new Promise(r=>setTimeout(r,500));
 var row=SRC_CHAT.filter(x=>x.w==='src').slice(-1)[0]||{};
 return {model:[SRC_MODEL.state,SRC_MODEL.v2ready,friendOn(),SRC_FRIEND.down,!!stSafe()],rows:SRC_CHAT.slice(-3).map(x=>x.w+':'+(x.t||x.q)),err:window.__err,sent:__sent.slice(n),line:row.q,spoke:__spoke.slice(),tap:HUB.tap&&HUB.tap.label};},{text,voice});
(async()=>{
 const b=await chromium.launch();
 const clean=(o,m)=>{const s=JSON.stringify(o); NEVER.forEach(w=>ok(s.indexOf(w)<0,m+': never '+w,s));};
 /* the one line, and a no */
 let p=await page(b,{});
 ok(await p.evaluate(()=>friendAskShows()&&seaqMay()),'asked before the first talk');
 ok(await p.evaluate(()=>SEAQ_ASK)==='Your stories go to the AI without your name or who you are, so SeaQ can give you better answers.','the one line');
 await p.evaluate(()=>friendAnswer(false));
 let r=await turn(p,'my brother Danny did it again');
 let s=r.sent[0]||{};
 ok(r.sent.length===1,'not now: the talk still goes',r);
 ok(!s.stories&&!s.older&&!s.understood&&!s.storiesRevision&&!s.record&&!s.stream,'not now: no stories, no notes, no stream',Object.keys(s));
 await p.context().close();
 /* a yes: stories go masked, the listener reads, the names come back */
 p=await page(b,{});
 await p.evaluate(()=>friendAnswer(true));
 await p.waitForTimeout(100);
 let l=await p.evaluate(()=>__listen.slice());
 ok(l.length===1&&l[0].consentVersion===3&&l[0].storiesRevision==='seaq-stories-1'&&l[0].stories.length===3,'read once before the talk, without the danger story',l);
 clean(l,'listener');
 r=await turn(p,'my brother Danny did it again and Priya saw',false);
 s=r.sent[0]||{};
 ok(s.storiesRevision==='seaq-stories-1'&&s.stories&&s.stories.length===3&&s.stream===true,'the stories go',s.stories);
 ok(/My brother \w+ borrowed/.test(JSON.stringify(s.stories))&&/brother \w+ did it again/.test(s.text),'with a stand in',s.text);
 const who=(s.text.match(/brother (\w+)/)||[])[1];
 ok(who&&JSON.stringify(s.stories).indexOf('brother '+who)>0,'the same one in the talk and the stories',who);
 ok(/borrowed their van/.test(s.understood||'')&&s.understood.indexOf(who)>=0,'the reading from before goes with the turn',s.understood);
 clean(s,'reply');
 ok(/^Danny took the van/.test(r.line)&&r.line.indexOf(who)<0,'the name comes back before it is shown',r.line);
 ok(!!r.tap,'her step is a tap',r.tap);
 ok(await p.evaluate(()=>{var x=document.getElementById('hubno'); return !x||x.textContent==='Not now';}),'with Not now beside it');
 ok(await p.evaluate(()=>__listen.length)===2,'read again after the turn');
 l=await p.evaluate(()=>__listen.slice(-1)[0]);
 ok(l.recent.some(x=>x.speaker==='them'&&/did it again/.test(x.text))&&l.recent.some(x=>x.speaker==='me'&&/took the van/.test(x.text)),'them is the person and me is SeaQ, as the server reads it',l.recent);
 clean(l,'listener after the turn');
 await p.evaluate(()=>{HUB.tap=null;});
 r=await turn(p,'anyway',false);
 ok(!r.tap,'never held out twice',r.tap);
 await p.evaluate(()=>hubTry('stop sending my stories'));
 r=await turn(p,'stop sending my stories',false);
 ok(!(r.sent[0]||{}).stories,'their own words switch it off',r.sent[0]);
 await p.context().close();
 /* spoken: the first sentence is said before the reply has finished, the rest after it */
 p=await page(b,{});
 await p.evaluate(()=>{friendAnswer(true); window.__hold=true;});
 r=await turn(p,'my brother Danny did it again',true);
 ok(r.spoke.length===1&&/^Danny took the van without a word\.$/.test(r.spoke[0]),'first sentence spoken while the rest is being written',r.spoke);
 await p.evaluate(()=>__finish()); await p.waitForTimeout(300);
 r=await p.evaluate(()=>({spoke:__spoke.slice(),line:SRC_CHAT.filter(x=>x.w==='src').slice(-1)[0].q}));
 ok(r.spoke.length===2&&r.spoke[1]==='That is a lot to swallow.','then the rest, once',r.spoke);
 ok(r.line==='Danny took the van without a word. That is a lot to swallow.','the line on screen is whole',r.line);
 await p.context().close();
 /* only when the server says all, the owner like anyone; a guest is never asked; and no mask, no stories */
 p=await page(b,{for:'owner'});
 ok(await p.evaluate(()=>!seaqMay()),'the server has not said all: not asked');
 ok(await p.evaluate(()=>{planOwnerOn=()=>true; return !seaqMay();}),'the owner is nobody special: not asked either');
 await p.context().close();
 p=await page(b,{});
 ok(await p.evaluate(()=>seaqMay()),'all, and signed in: asked');
 ok(await p.evaluate(()=>{authSession=function(){return null;}; return !seaqMay()&&!seaqOn();}),'signed out: not asked, and no story goes');
 await p.context().close();
 p=await page(b,{});
 await p.evaluate(()=>{friendAnswer(true); maskReady=()=>false;});
 r=await turn(p,'my brother Danny did it again',false);
 s=r.sent[0]||{};
 ok(r.sent.length===0||(!s.stories&&!s.record&&!s.understood),'no mask: no stories and no notes, and the talk goes on',Object.keys(s));
 await b.close();
 console.log(pass+' passed, '+fail+' failed'); process.exit(fail?1:0);})();
