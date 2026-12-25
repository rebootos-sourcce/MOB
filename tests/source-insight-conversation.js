#!/usr/bin/env node
/* Real shared-rail route, native voice player and fake browser recognizer.
   All network blocked except a local, silent synthesis response. Synthetic
   own record only. No provider cost, audio-quality or live deployment claim. */
'use strict';
const path=require('path'),{pathToFileURL}=require('url'),{chromium}=require('playwright');
const {FULL_SIGHT}=require('./seed.js'),{WAV}=require('./net.js');
const STORIES=[
 'I am afraid I will be left. When she goes quiet I panic and try to control everything, and my chest goes tight.',
 'I was furious and ashamed when he laughed at me. I wanted to disappear. My jaw clenched and I felt sick and worthless.',
 'I am terrified of failing, so I push harder and never rest. I feel guilty when I stop and I hate myself for being weak.',
 'I felt abandoned and jealous and I lashed out. Then I felt numb and empty and alone, and my stomach knotted.'
];
const RECOGNIZER=()=>{
 window.SRC_VOICE_STANDIN=true;
 window.__insRecs=[];
 function SR(){this.on=false;window.__insRecs.push(this);}
 SR.prototype.start=function(){if(this.on)throw Error('double start');this.on=true;};
 SR.prototype.stop=function(){this.on=false;};
 SR.prototype.abort=SR.prototype.stop;
 window.SpeechRecognition=window.webkitSpeechRecognition=SR;
 window.__insSay=function(text){
  const r=window.__insRecs.filter(x=>x.on).pop();
  if(!r||!r.onresult)return false;
  r.onresult({resultIndex:0,results:[{0:{transcript:text},isFinal:true,length:1}]});return true;
 };
};
const CORS={'access-control-allow-origin':'*','access-control-allow-headers':'authorization, content-type','access-control-allow-methods':'POST, OPTIONS'};
let P=0,F=0;
function ok(c,m){if(c){P++;console.log('  ok   '+m);}else{F++;console.log('  FAIL '+m);}}
async function main(){
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath(),args:['--autoplay-policy=no-user-gesture-required']});
 try{
  const ctx=await browser.newContext({viewport:{width:1600,height:1000},serviceWorkers:'block'});
  const sent=[],errors=[];
  await ctx.route(/^https?:\/\//,async route=>{
   const req=route.request();
   if(!/\.workers\.dev\/v1\/voice\/synthesize/.test(req.url()))return route.abort();
   if(req.method()==='OPTIONS')return route.fulfill({status:204,headers:CORS});
   try{sent.push(JSON.parse(req.postData()).text);}catch(e){sent.push(null);}
   return route.fulfill({status:200,headers:Object.assign({'content-type':'audio/wav'},CORS),body:WAV});
  });
  await ctx.addInitScript(FULL_SIGHT);await ctx.addInitScript(RECOGNIZER);
  await ctx.exposeFunction('__keptSay',t=>{sent.push(t);});
  const pg=await ctx.newPage();pg.on('pageerror',e=>errors.push(String(e.message||e)));
  const url=pathToFileURL(path.resolve(process.env.ATUNED_FILE||'source.html'));url.searchParams.set('dev','1');
  await pg.goto(url.href,{waitUntil:'load'});
  await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});
  /* 19 December: a line already heard this visit plays from the kept audio
     (srcVoiceKeepGet, ui/storyui.js, 293d2eb95) and sends no request, so
     Compass, asked what Body was asked, read as having said nothing. A kept
     line taken is put in sent beside the requests, so "sent a line" and "no
     figures or raw journal text" read both. srcconvo, srcchat, cohortlive
     and talksilence carry the same recorder. */
  await pg.evaluate(()=>{if(typeof srcVoiceKeepGet!=='function'||srcVoiceKeepGet.__said)return;const get=srcVoiceKeepGet;
   window.srcVoiceKeepGet=function(t,st){const b=get(t,st);if(b)window.__keptSay(t);return b;};window.srcVoiceKeepGet.__said=true;});
  await pg.waitForTimeout(600);
  const seed=await pg.evaluate(stories=>{
   if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();
   loadP(0);setTab(TAB.STORY);
   stories.forEach(x=>{ST_TEXT=x;ST_PARSED=parseStory(x);stCommit();});
   srcVoiceCut();setTab(TAB.FIELD);render();
   const r=readSeenOf(CURP);
   window.__insSnapshot=()=>JSON.stringify({story:CURP.story,axes:CURP.axes,addr:CURP.addr,laws:CURP.laws,history:CURP.history,meter:CURP.meter,entry:ST_TEXT,chat:SRC_CHAT});
   return {own:!showOnly()&&S.rec===CURP.id,read:!!r&&!r.unread,cx:r&&r.cxs.length,sab:r&&r.sabs.length};
  },STORIES);
  ok(seed.own&&seed.read&&seed.cx>0&&seed.sab>0,'Synthetic own record has a loaded visible chain');
  if(!seed.own||!seed.read||!seed.cx)throw Error('Fixture did not make a complex');
  const listen=()=>pg.waitForFunction(()=>STK_SAY.phase==='listen'&&window.__insRecs.some(r=>r.on),null,{timeout:20000});
  const idle=()=>pg.waitForFunction(()=>STK_SAY.phase==='idle'&&!window.__insRecs.some(r=>r.on),null,{timeout:10000});
  for(const [name,tab,ask] of [['Field','FIELD','What is it built from?'],['Body','ENERGY','What are the parents?'],['Compass','COMPASS','What are the parents?']]){
   const selection=await pg.evaluate(tab=>{
    setTab(TAB[tab]);const r=readSeenOf(CURP);
    if(tab==='FIELD'){S.pin=r.cxs[0];runDrill(S.pin);}
    else{S.pin=null;runNodeDrill(leaves(r.cxs[0])[0]);}
    render();const sel=insSelNow();
    return {tab:S.tab,key:insSelKey(sel),before:window.__insSnapshot()};
   },tab);
   const start=sent.length;
   await pg.locator('#sumhello').click();await listen();
   const bound=await pg.evaluate(()=>({tab:S.tab,key:STK_SAY.fscope&&STK_SAY.fscope.key,own:STK_SAY.fscope&&STK_SAY.fscope.profile===CURP,phase:STK_SAY.phase}));
   ok(bound.tab===selection.tab&&bound.key===selection.key&&bound.own&&bound.phase==='listen',name+': actual button stays on the selected rail');
   ok(sent.length>start,name+': actual synthesis path sent a line');
   const beforeAsk=sent.length;
   ok(await pg.evaluate(q=>window.__insSay(q),ask),name+': recognizer delivers a question');
   await listen();
   const answer=sent.slice(beforeAsk).join(' ');
   ok(/The reading links it (upward|downward) to /.test(answer)&&/links in the reading, not causes/.test(answer),name+': registered relationship answer, not generic Journal');
   ok(answer&&!/%/.test(answer)&&!answer.includes(STORIES[0]),name+': voice does not send figures or raw journal text');
   ok(await pg.evaluate(before=>window.__insSnapshot()===before&&!RUN.open,selection.before),name+': no conversation record or Release mutation');
   if(tab==='FIELD'){
    const at=sent.length;
    await pg.evaluate(()=>{
     const rec=window.__insRecs.filter(r=>r.on).pop();window.__insLate=rec&&rec.onresult;
     const n=leaves(readSeenOf(CURP).cxs[0])[0];S.pin=null;runNodeDrill(n);render();
     if(window.__insLate)window.__insLate({resultIndex:0,results:[{0:{transcript:'What are the parents?'},isFinal:true}]});
    });
    await idle();await pg.waitForTimeout(200);
    ok(sent.length===at,'Selection change revokes old microphone and late callback');
   }else if(tab==='ENERGY'){
    const at=sent.length;
    await pg.evaluate(()=>{CURP.updated='2001-01-01T00:00:00.000Z';render();});
    await idle();await pg.waitForTimeout(200);
    ok(sent.length===at,'Same-profile record revision revokes session');
   }else{
    await pg.evaluate(()=>setTab(TAB.FIELD));await idle();
    ok(await pg.evaluate(()=>S.tab===TAB.FIELD),'Navigation revokes Compass session');
   }
  }
  /* RITUAL AND ENERGETICS, NOTHING PICKED, 5 December. Neither page has a
     surface that picks a pattern (a tap on the Energetics figure opens a
     Compass pole's drill, and Ritual's presses run rituals), so the ring's
     own fallback, the pattern the Chain starts from, is the only way the
     press can talk there. It was the Field's alone, and on these two pages
     the press refused with "Pick an address or a pattern first." over a
     Chain it could have read. The press selects that pattern first, so the
     panel shows the reading it is saying, the way it already did on the
     Field. */
  for(const [name,tab] of [['Ritual','RITUAL'],['Energetics','ENERGETICS']]){
   /* 19 December: the new Ritual page draws no Talk ring (docs/design/
      BUILD_STATUS.md, design question 4), so this gate follows the page:
      there is no ring to press there, and nothing is said. It used to wait
      for the ring and stop the whole gate, Energetics included. */
   if(tab==='RITUAL'){
    const ring=await pg.evaluate(()=>{setTab(TAB.RITUAL);S.pin=null;insClear();render();const b=document.querySelector('#sumhello');return !!(b&&b.offsetParent);});
    ok(!ring,'Ritual: the new Ritual page draws no Talk ring, so there is nothing to press and nothing is said');
    await pg.evaluate(()=>{setTab(TAB.FIELD);render();});await idle();
    continue;}
   const want=await pg.evaluate(tab=>{/* CHANGED 21 December, owner ruling: Energetics tab hidden, tools moving to Avatar */ setTabHeld(TAB[tab]);S.pin=null;insClear();render();
    const r=readSeenOf(CURP), h=insByW(r.sabs||[])[0];
    return {key:h?'sab:'+h.nm:'',before:insSelNow()===null&&!document.querySelector('#insight .ins-id')};},tab);
   const start=sent.length;
   await pg.locator('#sumhello').click();
   let heard=true; try{await listen();}catch(e){heard=false;}
   const got=await pg.evaluate(()=>({tab:S.tab,key:STK_SAY.fscope&&STK_SAY.fscope.key,phase:STK_SAY.phase,
    sel:insSelKey(insSelNow()),read:!!document.querySelector('#insight .ins-id')}));
   ok(want.before&&want.key&&heard&&got.key===want.key&&got.sel===want.key&&got.read&&sent.length>start,
    name+': with nothing picked the ring talks about the pattern the Chain starts from, and the panel reads it, '+JSON.stringify({want,got,heard}));
   await pg.evaluate(()=>{stkSayIdle();setTab(TAB.FIELD);render();});await idle();
  }
  const beforeExample=sent.length;
  const pat=await pg.evaluate(()=>{loadP(PEOPLE.findIndex(p=>!p.you));setTab(TAB.FIELD);const r=computeSeen();S.pin=r.sabs[0]||null;if(S.pin)runDrill(S.pin);render();return r.sabs[0]&&r.sabs[0].nm||'';});
  await pg.locator('#sumhello').click();await pg.waitForTimeout(500);
  /* 21 December, owner ruling (tests/cqdoor.js): on a worked example the ring starts Talk. What is refused is the
     example's own reading: nothing about a pattern of theirs is said. */
  const ex=await pg.evaluate(()=>({show:showOnly(),phase:STK_SAY.phase}));
  ok(ex.show&&ex.phase==='idle'&&!!pat&&sent.slice(beforeExample).every(x=>JSON.stringify(x).toLowerCase().indexOf(pat.toLowerCase())<0),'Worked example: no reading of the example is spoken, '+JSON.stringify([ex,pat,sent.slice(beforeExample)]).slice(0,300));
  ok(errors.length===0,'No browser page errors: '+JSON.stringify(errors.slice(0,3)));
  await ctx.close();
 }finally{await browser.close();}
 console.log('===== '+P+' passed, '+F+' failed =====');if(F)process.exitCode=1;
}
main().catch(e=>{console.error(e.stack||e);process.exitCode=1;});
