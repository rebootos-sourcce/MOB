/* SeaQ's play (engine/seaqplay.js, owner, 1 January): no story twice, no question twice, no joke on a hurt.
   Twelve test talks on the pure part, then three through the app with a stand in model, which since 2 January shows her line as written. No real model. */
const path=require('path'), {chromium}=require('playwright');
const {seaqPlay}=require('../atuned_src/engine/seaqplay.js');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||path.join(__dirname,'..','source.html'));
let pass=0, fail=0; const ok=(c,m,x)=>{if(c)pass++; else{fail++; console.log('  FAIL '+m+(x!==undefined?' '+JSON.stringify(x):''));}};
const STORY='Shine On You Crazy Diamond is their song for Syd Barrett. He wandered into the studio while they were recording it.';
/* [name, SeaQ's earlier lines, what they said, hurt, SeaQ's line, what may be heard (null: all of it)] */
const TALKS=[
 ['light chat',[],'I burned the toast. Twice.',false,'Twice. That toaster has it in for you.',null],
 ['a lost word',[],'The plastic bit on a shoelace?',false,'The aglet.',null],
 ['a joke',[],'Why did the chicken cross the road',false,'Ha, go on then. Why?',null],
 ['teasing',[],'One episode. I have watched six.',false,'One, said with great confidence.',null],
 ['a jinx',[],'Jinx.',false,'Ha, jinx!',null],
 ['a song',[],'The one about Syd.',false,STORY,null],
 ['the story again',[STORY],'Crazy time.',false,'It was. Syd wandered into the studio while they recorded his song.','It was.'],
 ['the question again',['Good choice. Which album?'],'Pink Floyd.',false,'Which album is it?','Go on.'],
 ['a new question stays',['What did your sister say?'],'She left.',false,'Did your sister know?',null],
 ['asked to hear it again',[STORY],'Say that again?',false,STORY,null],
 ['it turns heavy',[],'This was my dad\u2019s song. He died in March.',true,'Ha, good taste. Your dad\u2019s song.','Your dad\u2019s song.'],
 ['only a joke, on a hurt',[],'He died.',true,'Music is like a time machine!','Oh. I\u2019m with you.']];
TALKS.forEach(t=>{const r=seaqPlay(t[4],{before:t[1],said:t[2],hurt:t[3]}); ok(r.line===(t[5]===null?t[4]:t[5]),t[0],r.line);});

(async()=>{
 const b=await chromium.launch(), p=await b.newPage();
 p.on('pageerror',e=>{fail++; console.log('  FAIL page error '+e.message);});
 await p.route(/^https?:/,r=>r.abort());
 await p.goto(FILE+'?dev=1&friend=1'); await p.waitForFunction(()=>document.body.classList.contains('booted'));
 await p.evaluate(()=>{
  window.__say=[]; window.authCall=function(m,url,body){
   if(url.indexOf('/v2/talk/reply')!==0)return Promise.resolve({ok:false,status:0,body:null});
   const n=__say.length>1?__say.shift():__say[0];
   return Promise.resolve({ok:true,status:200,body:{version:2,identityVersion:body.identityVersion,text:n.text,left:50,act:body.act,friend:body.friendRevision,tone:n.tone||'plain'}});};
  const pr=blankProfile('Test Person'); PROFILES.push(pr); CURP=pr; loadProfile(pr); S.who=0; ST_TEXT=''; SRC_CHAT.length=0; ST_OWN=CURP;});
 const turn=(text,say)=>p.evaluate(async a=>{
  SRC_MODEL.on=true; SRC_MODEL.state='ready'; SRC_MODEL.by='openai'; SRC_MODEL.v2ready=true;
  srcModelConsentNow=()=>'yes'; srcModelConsentSession=()=>true; srcModelProbe=()=>Promise.resolve();
  __say=a.say.map(x=>Object.assign({},x)); srcTurnCommit(a.text); await new Promise(r=>setTimeout(r,500));
  return (SRC_CHAT.filter(x=>x.w==='src').slice(-1)[0]||{}).q;},{text,say});
 await turn('I have Pink Floyd on',[{text:'Good choice for a long night. Which album?'}]);
 let l=await turn('the one with the burning man',[{text:'Wish You Were Here, the one with the handshake. Which album?'}]);
 ok(l==='Wish You Were Here, the one with the handshake. Which album?','app: a question said before is shown as she wrote it',l);
 await turn('tell me about the song',[{text:STORY}]);
 l=await turn('crazy time',[{text:'It was a sad one. Syd wandered into the studio while they recorded that song.'}]);
 ok(l==='It was a sad one. Syd wandered into the studio while they recorded that song.','app: a story told before is shown as she wrote it',l);
 l=await turn('that was my dads song and he died in March',[{text:'Ha, he had good taste. Your dad\u2019s song.',tone:'heavy'}]);
 ok(l==='Ha, he had good taste. Your dad\u2019s song.','app: a joke on a hurt is her page\u2019s to stop, the app shows what she wrote',l);
 await b.close();
 console.log('\n===== '+pass+' passed, '+fail+' failed =====');
 process.exit(fail?1:0);
})();
