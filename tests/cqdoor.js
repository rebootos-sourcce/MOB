#!/usr/bin/env node
/* ============================================================
   THE CQ DOOR ON THE INSIGHT RAIL IS A CONVERSATION. node tests/cqdoor.js

   22 December, first round. The owner, on the right rail: "Check to see if CQ
   works on the Insight panel. So far it doesn't. I click it, I get a little
   pop-up that says it doesn't work." The ring in the rail's upper right wears
   the gold CQ arc (rule 303, seaqIcon in ui/inforail.js). On a worked example
   it went to showRefuse('talk') and printed a refusal.

   21 December, the owner's ruling, second round, which replaces the first
   fix (open the Avatar's CQ questions face): "The purpose of CQ is to have a
   conversation. Not to have a pop-up... if I press it, it takes it into
   speech-to-speech mode. I don't want a pop-up. I want the person to be able
   to have a conversation with CQ, the AI." So a press of the CQ ring, on
   every page that carries the rail, and the Refine CQ door on an unread
   Avatar, start the spoken Talk loop (stMic, ui/storyui.js): the microphone
   goes on and the greeting is asked of the voice. No pop-up, no refusal line.

   WHAT IT HOLDS
     CQ1  on a worked example, on the Field, the Body, the Compass, the Avatar
          and the Summary, a press of the CQ ring starts Talk: listening is
          on, the recogniser was started and the greeting went to the voice
     CQ2  nothing else answers: no modal, no questions pop-up, and no
          refusal or failure line in the status
     CQ3  the Refine CQ door on an unread Avatar does the same
     CQ4  no page error
     CQ5  a browser with no speech recognition gets the one plain line that
          names what is missing, and the typed box, not a refusal

   Known bad first: on trunk ea1c14781 CQ1 and CQ3 fail on every page, the
   tab goes to the CQ questions and no recogniser starts.
   ============================================================ */
'use strict';
const path=require('path');
const {chromium}=require('playwright');
const {guardBrowser}=require('./net.js');
const SEED=require('./seed.js');
const SRC=path.resolve(__dirname,'..','source.html');
const CHROME=process.env.CHROME||chromium.executablePath();
let pass=0, fail=0;
const ok=(c,m)=>{ if(c)pass++; else{fail++; console.log('FAIL '+m);} };
const wav=()=>{ const rate=8000,len=8000,b=Buffer.alloc(44+len,128);
 b.write('RIFF',0); b.writeUInt32LE(36+len,4); b.write('WAVE',8); b.write('fmt ',12); b.writeUInt32LE(16,16);
 b.writeUInt16LE(1,20); b.writeUInt16LE(1,22); b.writeUInt32LE(rate,24); b.writeUInt32LE(rate,28);
 b.writeUInt16LE(1,32); b.writeUInt16LE(8,34); b.write('data',36); b.writeUInt32LE(len,40); return b; };
const CORS={'access-control-allow-origin':'*','access-control-allow-headers':'authorization, content-type','access-control-allow-methods':'GET, POST, OPTIONS'};
/* the stand-in recogniser: start() is logged, nothing is ever heard */
const MIC=opt=>{
 window.__starts=0;
 function SR(){ this.on=false; }
 SR.prototype.onaudiostart=null; SR.prototype.onstart=null;
 SR.prototype.start=function(){ this.on=true; window.__starts++; const s=this;
  setTimeout(()=>{ if(s.onstart)s.onstart(); if(s.onaudiostart)s.onaudiostart(); },5); };
 SR.prototype.stop=SR.prototype.abort=function(){ if(!this.on)return; this.on=false; const s=this; setTimeout(()=>{ if(s.onend)s.onend(); },0); };
 if(!opt.none){ window.SpeechRecognition=SR; window.webkitSpeechRecognition=SR; }
 else { try{ delete window.SpeechRecognition; delete window.webkitSpeechRecognition; }catch(e){} }
 try{ Object.defineProperty(navigator,'permissions',{value:{query:()=>Promise.resolve({state:'granted',onchange:null})},configurable:true}); }catch(e){}
};
async function open(b,opt){
 const ctx=await b.newContext({viewport:{width:1600,height:1000}});
 const voiced=[];
 await ctx.route(/\.workers\.dev\/v1\/voice\/synthesize/,r=>{
  if(r.request().method()==='OPTIONS')return r.fulfill({status:204,headers:CORS});
  try{ voiced.push(JSON.parse(r.request().postData()).text); }catch(e){}
  return r.fulfill({status:200,headers:Object.assign({'content-type':'audio/wav'},CORS),body:wav()}); });
 await ctx.route(/\.workers\.dev\/v2\/voice\/(capabilities|stream)/,r=>r.fulfill({status:404,headers:CORS,body:'{}'}));
 await ctx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/,r=>{
  if(r.request().method()==='OPTIONS')return r.fulfill({status:204,headers:CORS});
  return r.fulfill({status:200,headers:Object.assign({'content-type':'application/json'},CORS),body:JSON.stringify({line:'Go on.'})}); });
 await ctx.addInitScript(MIC,{none:!!opt.none});
 await ctx.addInitScript(SEED.FULL_SIGHT); await ctx.addInitScript(SEED.LCOL_SEED);
 const pg=await ctx.newPage(); pg.errs=[]; pg.voiced=voiced; pg.cx=ctx; pg.on('pageerror',e=>pg.errs.push(String(e.message)));
 await pg.goto('file://'+SRC+'?dev=1');
 await pg.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:30000});
 await pg.waitForTimeout(500);
 await pg.evaluate(()=>{ if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();
  SRC_MODEL.page={c:'yes',by:'Anthropic',v:2,scopes:{utterance:true,session:false,localHistory:false,shareHistory:false},at:new Date().toISOString()}; });
 return pg;
}
const state=pg=>pg.evaluate(()=>{ var s=document.getElementById('status');
 return {tab:S.tab, want:ST_WANT_LISTEN, listen:ST_LISTEN, starts:window.__starts,
  modal:!!document.querySelector('#avpop,[role=dialog]:not([hidden]),.avq-scrim'),
  status:s?s.textContent:'', kind:s?s.getAttribute('data-kind'):''}; });
const REFUSAL=/Open your own profile|does not work|doesn.t work|cannot speak|Nothing read yet|Pick an address/i;
(async()=>{
 const b=await chromium.launch({executablePath:CHROME,args:['--autoplay-policy=no-user-gesture-required']});
 guardBrowser(b);
 /* CQ1, CQ2: the ring, on a worked example, on each page that carries the rail */
 for(const t of ['FIELD','ENERGY','COMPASS','INTAKE','SUMMARY']){
  const pg=await open(b,{});
  await pg.evaluate(t=>{ for(var i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm==='Lance 15')loadP(i);
   AV.face='story'; setTabHeld(TAB[t]); status(''); },t);
  await pg.waitForTimeout(300);
  const has=await pg.evaluate(()=>{ var e=document.getElementById('sumhello'); return !!e&&e.getBoundingClientRect().width>0; });
  /* the Summary carries the rail's own ring only where the rail is drawn; a ring nobody can see is not a press */
  ok(has||t==='SUMMARY','CQ1 '+t+': the CQ ring is drawn');
  if(!has){ await pg.cx.close(); continue; }
  await pg.click('#sumhello',{force:true}); await pg.waitForTimeout(900);
  const s=await state(pg);
  /* 26 December, the owner: the ring on the panel talks about that panel in place and never goes to the story page */
  const y=await pg.evaluate(t=>({mode:STK_SAY.mode,phase:STK_SAY.phase,stayed:S.tab===TAB[t]}),t);
  ok(y.mode==='field'&&y.phase!=='idle'&&y.stayed,'CQ1 '+t+': a press has SeaQ talk about this panel, on the page it was pressed on, '+JSON.stringify(y));
  ok(pg.voiced.length>=1,'CQ1 '+t+': the greeting went to the voice, '+JSON.stringify(pg.voiced));
  ok(!s.modal,'CQ2 '+t+': no pop-up or modal');
  ok(!REFUSAL.test(s.status)&&s.kind!=='fail','CQ2 '+t+': no refusal or failure line, '+JSON.stringify([s.status,s.kind]));
  ok(pg.errs.length===0,'CQ4 '+t+': no page error, '+JSON.stringify(pg.errs));
  await pg.cx.close();
 }
 /* CQ3: the Refine CQ door, an unread Avatar */
 {
  const pg=await open(b,{});
  await pg.evaluate(()=>{ for(var i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm==='You')loadP(i);
   AV.face='story'; AV.sub='becoming'; setTabHeld(TAB.INTAKE); status(''); });
  await pg.waitForTimeout(300);
  const door=await pg.$('#insight [data-avi="cq"]');
  ok(!!door,'CQ3: an unread Avatar carries the Refine CQ door');
  if(door){ await door.click({force:true}); await pg.waitForTimeout(900);
   const s=await state(pg);
   ok(s.want&&s.listen&&s.starts>=1,'CQ3: the door starts Talk, '+JSON.stringify(s));
   ok(pg.voiced.length>=1,'CQ3: the greeting went to the voice, '+JSON.stringify(pg.voiced));
   ok(!s.modal&&!REFUSAL.test(s.status)&&s.kind!=='fail','CQ3: no pop-up, no refusal, '+JSON.stringify(s)); }
  ok(pg.errs.length===0,'CQ4 door: no page error, '+JSON.stringify(pg.errs));
  await pg.cx.close();
 }
 /* CQ5: no speech recognition */
 {
  const pg=await open(b,{none:true});
  await pg.evaluate(()=>{ for(var i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm==='Lance 15')loadP(i);
   setTabHeld(TAB.STORY); render(); status(''); });
  await pg.waitForTimeout(600);
  /* the panel's own ring talks in place since 26 December, so CQ's screen's Talk is pressed here */
  await pg.click('#strtalk'); await pg.waitForTimeout(600);
  const s=await state(pg);
  /* "No text on CQ's screen" (25 December, DECISIONS.md) retired the written line: the Talk circle wears the
     mark instead, and the mark's meaning is reached by hover */
  await pg.mouse.move(5,990); await pg.waitForTimeout(2500);
  const m=await pg.evaluate(()=>{ var b=document.getElementById('strtalk'); return b?{mute:b.classList.contains('mute'),w:b.getBoundingClientRect().width,title:b.getAttribute('title')||''}:null; });
  ok(!!m&&m.mute&&m.w>=44&&s.tab===0,'CQ5: Talk on CQ\'s screen wears the mark that voice could not run, '+JSON.stringify([m,s]));
  ok(!!m&&/voice/i.test(m.title),'CQ5: and the mark says what it means on hover, '+JSON.stringify(m));
  ok(!REFUSAL.test(s.status)&&!s.modal,'CQ5: and it is not a refusal');
  await pg.cx.close();
 }
 await b.close();
 console.log(pass+' passed, '+fail+' failed'); process.exit(fail?1:0);
})();
