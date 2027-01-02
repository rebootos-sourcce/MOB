/* SEAQ'S WORDS ARE SHOWN AND SAID AS WRITTEN, 2 January. Every line she wrote in the recorded real talks
   (tests/seaqwords.json, an invented person) goes through the app with a stand in server, and through the door to the
   voice. Only a name or a place the person gave may be left out of the voice, and never as "someone".
   node tests/seaqwords.js */
const path=require('path'), {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||path.join(__dirname,'..','source.html'));
const LINES=require('./seaqwords.json');
let pass=0, fail=0; const ok=(c,m,x)=>{if(c)pass++; else{fail++; console.log('  FAIL '+m+(x!==undefined?' '+JSON.stringify(x):''));}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()}), p=await b.newPage();
 p.on('pageerror',e=>{fail++; console.log('  FAIL page error '+e.message);});
 await p.route(/^https?:/,r=>r.abort());
 await p.goto(FILE+'?friend=1'); await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:90000});
 await p.evaluate(()=>{
  window.__say={text:''}; window.authCall=function(m,url,body){
   if(url.indexOf('/v2/talk/reply')!==0)return Promise.resolve({ok:false,status:0,body:null});
   const j={version:2,identityVersion:body.identityVersion,text:__say.text,left:50,act:body.act,friend:body.friendRevision};
   if(__say.hang)return new Promise(res=>{window.__go=()=>res({ok:true,status:200,body:j});});
   return Promise.resolve({ok:true,status:200,body:j});};
  const pr=blankProfile('Sam'); pr.who={first:'Sam'}; PROFILES.push(pr); CURP=pr; loadProfile(pr); S.who=0; ST_TEXT=''; SRC_CHAT.length=0; ST_OWN=CURP;
  CURP.story={entries:[{t:new Date().toISOString(),text:'I had coffee with Marcus. My dog Pepper sat under the table in Leeds.'}]};
  SRC_MODEL.on=true; SRC_MODEL.state='ready'; SRC_MODEL.by='openai'; SRC_MODEL.v2ready=true;
  srcModelConsentNow=()=>'yes'; srcModelConsentSession=()=>true; srcModelProbe=()=>Promise.resolve();});
 const turn=(line,said,wait)=>p.evaluate(async a=>{
  SRC_CHAT.length=0; ST_TEXT=''; __say={text:a.line}; srcTurnCommit(a.said); await new Promise(r=>setTimeout(r,a.wait));
  const row=SRC_CHAT.filter(x=>x.w==='src').slice(-1)[0]||{};
  const v=row.q?aiOut('/v1/voice/synthesize',{text:authVoiceText(row.q)}):null;
  return {shown:row.q||'',said:v?v.body.text:''};},{line,said,wait});
 let shownOff=0, saidOff=0;
 for(let i=0;i<LINES.length;i++){
  const want=LINES[i].replace(/\[name\]/g,'Sam'), r=await turn(LINES[i],'and then number '+i+' happened',120);
  if(r.shown!==want){shownOff++; console.log('  shown differs: '+JSON.stringify([want,r.shown]));}
  const voice=want.replace(/, Sam(?=[,.!?])/g,'').replace(/ Sam(?=[.!?,])/g,'');
  if(r.said!==voice&&!/\b(?:Pepper|Marcus|Leeds)\b/.test(want)){saidOff++; console.log('  said differs: '+JSON.stringify([voice,r.said]));}
  if(/\b(?:Pepper|Marcus|Leeds)\b|someone is|for someone/i.test(r.said)&&!/someone/i.test(want)){saidOff++; console.log('  a name or "someone" was said: '+JSON.stringify([want,r.said]));}}
 ok(!shownOff,'all '+LINES.length+' recorded lines are shown word for word',shownOff);
 ok(!saidOff,'all '+LINES.length+' are said word for word, names they gave apart',saidOff);
 const say=t=>p.evaluate(t=>aiOut('/v1/voice/synthesize',{text:t}).body.text,t);
 for(const [line,want] of [
  ['Having to make that call for Pepper is so much to bear.','Having to make that call is so much to bear.'],
  ['Her bed is still there, and Pepper isn\u2019t. I\u2019m so sorry.','Her bed is still there. I\u2019m so sorry.'],
  ['What did you and Marcus talk about?','What did you talk about?'],
  ['Pepper. Fourteen years old. I\u2019m so sorry you lost her.','Fourteen years old. I\u2019m so sorry you lost her.'],
  ['Is Marcus still around?','Mm.'],
  ['Keep it simple and conversational.','Keep it simple and conversational.'],
  ['Who do you know who can leave a job at good enough?','Who do you know who can leave a job at good enough?'],
  ['Mail it to sam@example.com or ring 07700 900123.','Mail it to an email address or ring a number.']]){
  const got=await say(line); ok(got===want,'said: '+line,got);}
 /* the name said on its own, as it was in the talk */
 const own=await p.evaluate(()=>{SRC_CHAT.length=0; CURP.story={entries:[]}; AI.mask=null; SRC_CHAT.push({w:'me',t:'Biscuit. She was fourteen.'},{w:'me',t:'Yes. Okay.'});
  const a=aiOut('/v1/voice/synthesize',{text:'Having to make that call for Biscuit is so much to bear. Yes, okay.'}).body.text; SRC_CHAT.length=0; return a;});
 ok(own==='Having to make that call is so much to bear. Yes, okay.','a name given as a whole sentence is kept from the voice',own);
 /* a slow reply is waited for, never written over by a line of the app's */
 const slow=await p.evaluate(async()=>{
  SRC_CHAT.length=0; ST_TEXT=''; ST_WANT_LISTEN=true; STV.typed=false; STV.chat=true;
  __say={text:'Pepper. Fourteen years old. I\u2019m so sorry you lost her.',hang:true}; srcTurnCommit('Pepper. She was fourteen.');
  await new Promise(r=>setTimeout(r,7000));
  const before=(SRC_CHAT.filter(x=>x.w==='src').slice(-1)[0]||{}).q; __go(); await new Promise(r=>setTimeout(r,500));
  return {before,after:(SRC_CHAT.filter(x=>x.w==='src').slice(-1)[0]||{}).q};});
 ok(!/listening|Take your time|did not come through/.test(slow.before||'')&&slow.after==='Pepper. Fourteen years old. I\u2019m so sorry you lost her.','seven seconds late, it is still her line that stands',slow);
 await b.close();
 console.log('\n===== '+pass+' passed, '+fail+' failed =====');
 process.exit(fail?1:0);
})();
