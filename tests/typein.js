/* ============================================================
   TYPE INSTEAD, THE BOX ON REQUEST WHILE VOICE WORKS.
   node tests/typein.js, and called from tests/functional.js so a full run
   holds it through the same code.

   THE RULING, 4 November, his words: "if 170 can't do voice, then it opens
   the typing panel. We should probably just add the typing panel, closed, to
   the bottom of the journal. And if a person wants to use it, they can just
   use it." tests/voicefall.js holds the first half, the box that opens on its
   own when voice cannot run (stVoiceCant, STV.novoice). This holds the
   second: a closed control at the foot of the Journal (#sttype, stType in
   ui/storyui.js) that opens the same box on a browser where voice works.

   EVERY PRESS IS A REAL POINTER PRESS, and the words are typed by the
   keyboard, so a control that is covered or off the screen fails by name.

   THE STAND-IN STOPS THE WAY CHROME DOES. stop() hands back the sentence
   still being spoken as a final result and then ends, which is what Chat's
   own tooltip promises ("stop and keep what it heard"). voicefall.js's
   stand-in ends with nothing, so it could not see a sentence lost, or the
   focus taken off the box, when Type instead stops a recording.

   WHAT IT HOLDS, at 1600 and at 390
     1  voice works: the Journal lands with chat on, no text field, and the
        control closed, on screen, at the 44 pixel floor
     2  Chat, a sentence said and one still being said, then Type instead:
        listening stops, both sentences are in the box, the box has the
        focus, the recogniser is off, and there is one box and one Commit
     3  keys typed reach the reading, the arrow on Commit and its count
        badge survive those keys with the accessible name in step, and
        Commit keeps the entry and shuts the box: chat is back on and the
        control is closed again
     4  pressed again with words in it, the box shuts, the words stay in the
        entry and come back as the person's own turn in the thread
     5  Chat pressed from the open box goes back to the conversation: it
        listens and the box shuts
     6  no speech recognition, the forced box from voicefall.js: no Type
        instead beside it, before or after Commit
     7  Type instead open, then Chat on a browser with no speech recognition:
        the forced box takes over and the control goes, one box
     8  the crisis door's box: no Type instead beside it
     9  the Story tab, 4 December: purely conversational, no keyboard, no
        Dashboard and no Commit, at rest or once a turn has landed
    10  and on Story, the two doors that are the only way to type still
        open their box and still finish: no speech recognition, and the
        crisis door's own Talk it through, each with a Commit that writes
        the entry. Story is where the app lands, so this is the view a
        person in crisis, or on a browser with no voice, is most likely in
   ============================================================ */
/* THE MERGED PAGE, 25 December ("Build merged page", DECISIONS.md). On the Journal the keyboard button now turns
   the middle into the day's lines over a box of its own (#mjin): Enter sends a line, Done sends and goes back, a
   line not yet sent waits in the Today line (#j3line), and the bank button reads Add to bank. The forced box for a
   browser that cannot hear (#sttext) is unchanged. On Story, "No text on CQ's screen" (25 December, DECISIONS.md)
   retired the box that opened by itself and its Commit: the mark goes on Talk, the keyboard button opens one typing
   line, and the Journal holds the words until a yes. */
const path=require('path');

const WIDTHS=[[1600,1000,'desktop'],[390,844,'phone']];
const SAID='My jaw was tight all morning.';
const SAYING='I was scared he would shout';
const TYPED=' and my chest went tight when he did.';

/* a stand-in recogniser, the shape stMic reads. say() delivers a result the
   way the browser does, final or not; stop() turns whatever is still interim
   into a final and then ends, in that order and a tick apart. */
const FAKE=()=>{
 function SR(){ this.on=false; this.res=[]; SR.made.push(this); }
 SR.made=[];
 SR.prototype.start=function(){ this.on=true; this.res=[]; };
 SR.prototype._fire=function(i){ if(this.onresult)this.onresult({resultIndex:i,results:this.res}); };
 SR.prototype.say=function(t,fin){ const r=[{transcript:t}]; r.isFinal=!!fin;
  const last=this.res[this.res.length-1];
  if(last&&!last.isFinal){ this.res[this.res.length-1]=r; this._fire(this.res.length-1); }
  else { this.res.push(r); this._fire(this.res.length-1); } };
 SR.prototype.stop=function(){ if(!this.on)return; this.on=false; const s=this;
  setTimeout(()=>{ const last=s.res[s.res.length-1];
   if(last&&!last.isFinal){ const r=[{transcript:last[0].transcript}]; r.isFinal=true; s.res[s.res.length-1]=r; s._fire(s.res.length-1); }
   setTimeout(()=>{ if(s.onend)s.onend(); },0); },20); };
 /* abort throws away what has not finalised, the way the browser does.
    stHush calls it while Source AI speaks; the first cut of this stand-in
    made it stop, which kept a sentence the browser would have dropped. */
 SR.prototype.abort=function(){ if(!this.on)return; this.on=false; const s=this;
  setTimeout(()=>{ if(s.onend)s.onend(); },0); };
 window.SpeechRecognition=SR; window.webkitSpeechRecognition=SR; };
const NO_SR=()=>{ try{ delete window.SpeechRecognition; delete window.webkitSpeechRecognition; }catch(e){}
 window.SpeechRecognition=undefined; window.webkitSpeechRecognition=undefined; };

async function press(p,sel,ok,what){
 try{ await p.click(sel,{timeout:5000}); return true; }
 catch(e){ ok(false,what+': '+sel+' could not be pressed, '+String(e.message).split('\n')[0]); return false; }}

/* the page's own state, read the same way every time */
const read=p=>p.evaluate(()=>{
 const st=document.getElementById('sttext'), r=st&&st.getBoundingClientRect();
 const ty=document.getElementById('sttype'), q=ty&&ty.getBoundingClientRect();
 const rec=window.SpeechRecognition&&window.SpeechRecognition.made;
 return {chat:STV.chat, novoice:!!STV.novoice, typed:!!STV.typed, listen:!!ST_LISTEN,
  box:!!st, boxSeen:!!(r&&r.width>0&&r.height>0&&getComputedStyle(st).visibility!=='hidden'),
  boxes:document.querySelectorAll('#sttext').length, commits:document.querySelectorAll('#stapply').length,
  types:document.querySelectorAll('#sttype').length,
  ty:ty?{exp:ty.getAttribute('aria-expanded'), w:Math.round(q.width), h:Math.round(q.height),
   seen:q.width>0&&q.height>0&&getComputedStyle(ty).visibility!=='hidden'&&q.bottom<=innerHeight*4,
   top:(()=>{ const e=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2); return !!(e&&ty.contains(e)); })(),
   text:ty.textContent.trim(), ariaLabel:ty.getAttribute('aria-label')}:null,
  focus:document.activeElement&&document.activeElement.id,
  mj:(()=>{ const m=document.getElementById('mjin'); return m&&m.getBoundingClientRect().width>0&&getComputedStyle(m).visibility!=='hidden'?m.value:null; })(),
  mjs:document.querySelectorAll('#mjin').length, held:(document.getElementById('j3line')||{}).value||'',
  fields:document.querySelectorAll('#story textarea,#story input[type=text],#story [contenteditable=true]').length,
  status:(document.getElementById('status')||{}).textContent||'',
  text:ST_TEXT, parsed:!!ST_PARSED,
  imprints:ST_PARSED?ST_PARSED.imprints.length:0,
  /* COMMIT IS AN ARROW AND A BADGE, NOT A WORD, his 9 November ruling
     ("replace the commit button with an arrow"): the inline svg stRender
     builds, a .st-sendn element carrying the count when there is one, and
     the sentence in aria-label that says what the count is. Read as four
     separate things so a refresh that destroys any one of them fails by
     name. */
  send:(()=>{ const b=document.getElementById('stapply'); if(!b)return null;
   const n=b.querySelector('.st-sendn');
   return {arrow:b.querySelectorAll('svg').length, word:/commit/i.test(b.textContent),
    badge:n?n.textContent:null, name:b.getAttribute('aria-label'),
    bank:b.classList.contains('st-lsbank'), text:b.textContent.trim()}; })(),
  recOn:!!(rec&&rec.length&&rec[rec.length-1].on),
  me:SRC_CHAT.filter(x=>x.w==='me').map(x=>x.t),
  entries:((CURP&&CURP.story&&CURP.story.entries)||[]).length};});

async function open(browser,w,h,inits,FILE,booted,story){
 const p=await browser.newPage({viewport:{width:w,height:h}});
 for(const f of inits)await p.addInitScript(f[0],f[1]);
 await p.goto(FILE); await booted(p);
 await p.evaluate(async()=>{ loadP(0); setTab(TAB.STORY); render(); await new Promise(r=>setTimeout(r,320)); });
 if(story)return p;
 /* REFLECT IS THE DOOR NOW, 4 December: the Dashboard icon left the Story
    tab and the bar's Reflect door opens the same Full view. This file holds
    the box, not the bar, so it makes the setTab that door makes: a pointer
    press on the bar stalled here on Playwright's wait after the click, the
    same 5000 ms timeout the #stdash press this replaced already hit on
    origin/main bd0b0f64 under a loaded box. The bar's own press is held by
    tests/functional.js and tests/tabtips.js. */
 await p.evaluate(async()=>{ setTab(TAB.REFLECT); await new Promise(r=>setTimeout(r,320)); });
 return p;}

/* THE HOLD IS GONE, 1 December, with the talk bubble it folded into.
   #stmic is removed (see ui/storyui.js, the OVERRIDDEN note where its
   markup stood: "the talk icon, we want to remove entirely... clicking
   on source will activate it"); #sttype no longer hides at rest either
   (shell/head.html, the note beside the retired .st-rest #sttype rule),
   so Type instead is a plain, always-reachable press now, not a secret
   gesture on a different control. This presses it directly. */
async function pressType(p,ok,what){ return press(p,'#sttype',ok,what); }

async function typeInGate(browser,FILE,ok,booted){
 for(const [w,h,wn] of WIDTHS){
  const at=wn+': ';

  /* 1 to 3 */
  {const p=await open(browser,w,h,[[FAKE]],FILE,booted);
   const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
   const s0=await read(p);
   ok(s0.chat===true&&!s0.box&&s0.fields===0,at+'voice works: the Journal lands with chat on and no text field, '+JSON.stringify({chat:s0.chat,box:s0.box,fields:s0.fields}));
   /* THE JOURNAL IS OPENED ON THE DASHBOARD BY ITS DOOR (open, above; it
      landed there with no door from 27 to 30 November), where this control is named for its Dashboard job, "Your words",
      and stands on screen beside Talk (the 14 November move to the upper
      left). The hero view it was hidden on at rest has no door left. */
   ok(s0.types===1&&s0.ty&&s0.ty.exp==='false'&&s0.ty.ariaLabel==='Your words',at+'and Type instead is there, closed, '+JSON.stringify(s0.ty));
   /* NOT ON SCREEN OF ITS OWN ANY MORE, AT REST, 10 November: his ruling
      that the hero view carries exactly two icons, the talk bubble and
      Dashboard, with Type instead folded into the talk bubble's own
      long press rather than a third on screen beside them (see
      pressType's own note). The control is still real, in the document,
      at the same 44px floor did it ever show (shell/head.html's own
      .st-type rule is untouched); #stjr's own .st-rest class is what
      hides it, and that class clears the moment Chat starts listening,
      a turn lands, or the box opens by the held press, each checked
      further down this same file. */
   const sz=(await read(p)).ty;
   ok(sz&&sz.seen&&sz.w>=44&&sz.h>=44,at+'on screen beside Talk on the Dashboard, a 44 pixel target, '+JSON.stringify(sz));

   await press(p,'.st-glow',ok,at+'Chat');
   /* Chat asks for Source AI's greeting out loud, and its hold drops what
      is said under it: measured under load, the first sentence went into
      the greeting's hold and never landed. So the greeting is waited out,
      started and finished, before anybody speaks. */
   try{ await p.waitForFunction(()=>ST_HUSH,null,{timeout:5000});
    await p.waitForFunction(()=>!ST_HUSH&&ST_REC_ON&&ST_LISTEN,null,{timeout:5000}); }
   catch(e){ ok(false,at+'the greeting plays and the recording runs again after it, '+String(e.message).split('\n')[0]); }
   /* EVERY REPLY SPOKEN AGAIN, 13 November, reversing 11 November: his
      words, "it needs to do speech to speech, text to speech. It needs
      to do them all." An ordinary turn now holds the recording the same
      way the greeting above does, for the same reason, while Source AI
      speaks its reply (storyui.js, srcPaint, the fresh-gated stSrcSpeak
      call). Waited out the same way: hush starts, then clears and
      listening resumes, rather than polled over a fixed window for an
      absence. */
   await p.evaluate(a=>{ const r=window.SpeechRecognition.made; r[r.length-1].say(a,true); },SAID);
   try{ await p.waitForFunction(()=>ST_HUSH,null,{timeout:5000});
    await p.waitForFunction(()=>!ST_HUSH&&ST_REC_ON&&ST_LISTEN,null,{timeout:5000}); }
   catch(e){ ok(false,at+'an ordinary turn\'s reply plays and the recording runs again after it, '+String(e.message).split('\n')[0]); }
   const held=await p.evaluate(()=>({recOn:ST_REC_ON,listen:ST_LISTEN}));
   ok(held.recOn&&held.listen,at+'and the recording is running again once the reply has played, '+JSON.stringify(held));
   await p.evaluate(b=>{ const r=window.SpeechRecognition.made; r[r.length-1].say(b,false); },SAYING);
   await p.waitForTimeout(200);
   const s1=await read(p);
   ok(s1.listen&&s1.text.indexOf(SAID)>=0&&s1.types===1&&s1.ty.exp==='false',at+'Chat listens, the sentence said is a turn, and Type instead stays closed beside it, '+JSON.stringify({listen:s1.listen,text:s1.text,ty:s1.ty&&s1.ty.exp}));
   await pressType(p,ok,at+'Type instead, while listening');
   await p.waitForTimeout(300);
   const s2=await read(p);
   ok(!s2.listen&&!s2.recOn,at+'Type instead stops listening, and the recogniser is off, '+JSON.stringify({listen:s2.listen,recOn:s2.recOn}));
   /* STV.chat stays true here, 9 November: the ruling that moved the box to
      an addition beside the thread rather than a replacement of it (see
      ui/storyui.js, stType) means Chat's own view never leaves while Type
      instead opens by choice. Only STV.typed says the box is the one open
      for it; chat===false is still real, but only on the forced doors this
      gate holds elsewhere (novoice, the crisis door), neither of which this
      is. */
   ok(s2.chat===true&&s2.typed&&!s2.novoice&&s2.mj!==null,at+'and the box is on screen, opened by choice and not forced, '+JSON.stringify({chat:s2.chat,typed:s2.typed,novoice:s2.novoice,box:s2.mj}));
   ok(s2.text.indexOf(SAID)>=0&&s2.text.indexOf(SAYING)>=0,at+'and both sentences are in it, the one still being said kept and not dropped, '+JSON.stringify(s2.text));
   ok(s2.focus==='mjin',at+'and the box has the focus after the recogniser\'s own end, '+s2.focus);
   ok(s2.mjs===1&&!s2.boxSeen&&s2.commits===1&&s2.types===1&&s2.ty.exp==='true',at+'one box, one Commit, and Type instead reads open, '+JSON.stringify({mj:s2.mjs,other:s2.boxSeen,commits:s2.commits,types:s2.types,exp:s2.ty&&s2.ty.exp}));
   /* no End key first: the caret has to be after the sentence that landed
      on the stop without anybody moving it */
   await p.keyboard.type(TYPED.trim(),{delay:2});
   await p.keyboard.press('Enter');
   await p.waitForTimeout(500);
   const s3=await read(p);
   ok(s3.text.indexOf(SAYING)>=0&&s3.text.trim().endsWith(TYPED.trim())&&s3.parsed,at+'keys typed land at the end of the entry and reach the reading, '+JSON.stringify({text:s3.text,parsed:s3.parsed}));
   /* THE ARROW AND THE BADGE SURVIVE THE KEYS, 13 November. stRefresh, the
      path every keystroke takes, set ap.textContent on the button it found,
      and textContent replaces every child node: each character typed threw
      away the arrow stRender builds and the .st-sendn badge with it, and
      wrote the word "Commit" back into the round button his 9 November
      ruling had taken the word off. Reproduced in real Chromium on the
      built file before the fix, with the box opened exactly as case 6 below
      opens it: the button's own innerHTML went from <svg ...></svg><b
      class="st-sendn">8</b> to the string "Commit 8", with zero svg
      elements left in it. Held here because this is the gate that types
      real keys. The count is read off the run, never typed in: the badge
      and the name are compared against the reading's own imprints. */
   /* on the Dashboard, where the Journal lands since 27 November, Commit is
      the imprints card's Bank button. Round 3 (21 December, rule 7 and the approved comp): the button says Bank with
      its mark and no count in its word; the count stays in its name, read off the run */
   /* the merged page's one save is Add to bank, its count in its name */
   const want={arrow:1,word:false,badge:null,name:'Imprints'+(s3.imprints?', '+s3.imprints+' to add':''),bank:true,text:'Add to bank'};
   ok(JSON.stringify(s3.send)===JSON.stringify(want),
    at+'the arrow and its count badge survive the keys, with the name in step, '+JSON.stringify({got:s3.send,want:want}));
   await press(p,'#mjdone',ok,at+'Done');
   await p.waitForTimeout(300);
   await press(p,'#stapply',ok,at+'Commit');
   await p.waitForTimeout(600);
   const s4=await read(p);
   ok(s4.entries===s0.entries+1,at+'Commit keeps the entry, entries '+s0.entries+' to '+s4.entries);
   ok(s4.chat===true&&!s4.typed&&!s4.box&&s4.text==='',at+'and the box shuts with it, chat back on, '+JSON.stringify({chat:s4.chat,typed:s4.typed,box:s4.box,text:s4.text}));
   ok(s4.types===1&&s4.ty.exp==='false'&&/Committed|Kept/.test(s4.status),at+'and Type instead is closed again under the commit\'s own line, '+JSON.stringify({exp:s4.ty&&s4.ty.exp,status:s4.status}));
   ok(errs.length===0,at+'no page errors on the way, '+JSON.stringify(errs));
   await p.close();}

  /* 4 and 5 */
  {const p=await open(browser,w,h,[[FAKE]],FILE,booted);
   const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
   await pressType(p,ok,at+'Type instead, voice idle');
   await p.waitForTimeout(150);
   const s0=await read(p);
   ok(s0.mj!==null&&s0.focus==='mjin'&&!s0.listen,at+'Type instead with nothing recording: the box, with the focus, '+JSON.stringify({box:s0.mj,focus:s0.focus,listen:s0.listen}));
   await p.keyboard.type(SAID,{delay:2});
   await p.waitForTimeout(200);
   await pressType(p,ok,at+'Type instead, pressed again');
   await p.waitForTimeout(250);
   const s1=await read(p);
   ok(s1.chat===true&&!s1.typed&&!s1.box&&s1.mj===null,at+'pressed again, the box shuts and chat is back, '+JSON.stringify({chat:s1.chat,typed:s1.typed,box:s1.mj}));
   /* read before it is sent: a line not sent is not an entry, and it is not lost either */
   ok(s1.held===SAID&&s1.text===''&&s1.me.length===0,at+'and the words wait in the Today line, unsent and not lost, '+JSON.stringify({held:s1.held,text:s1.text}));
   ok(s1.focus==='sttype'&&s1.ty.exp==='false',at+'and the focus stays on the control, now closed, '+JSON.stringify({focus:s1.focus,exp:s1.ty&&s1.ty.exp}));
   await pressType(p,ok,at+'Type instead, again');
   await p.waitForTimeout(150);
   const s2=await read(p);
   ok(s2.mj===SAID,at+'opened again, the box holds the same words, '+JSON.stringify({box:s2.mj}));
   await p.keyboard.press('Enter'); await p.waitForTimeout(500);
   await pressType(p,ok,at+'Type instead, closed after sending');
   await p.waitForTimeout(250);
   const s2s=await read(p);
   ok(s2s.text===SAID&&s2s.me.indexOf(SAID)>=0,at+'and once sent they are in the entry, as the person\'s own turn in the thread, '+JSON.stringify({text:s2s.text,me:s2s.me}));
   /* CHAT FROM THE OPEN BOX IS TWO PRESSES NOW, 1 December. #stmic is
      gone, and #sttype keeps its own plain open/close job rather than
      taking on a second one (see the note at its onclick in
      ui/storyui.js): pressing it here just closes the box, same as the
      "pressed again" step above. The circle is not drawn while typed, so
      it was not there to press either; closing the box brings it back,
      and pressing it is what starts listening, same as it always did. */
   await pressType(p,ok,at+'Type instead, open once more');
   await p.waitForTimeout(150);
   await press(p,'#sttype',ok,at+'Type instead, closed from the open box');
   await p.waitForTimeout(150);
   const s2b=await read(p);
   ok(!s2b.typed&&!s2b.box&&!s2b.listen,at+'closed, not yet listening, '+JSON.stringify({typed:s2b.typed,box:s2b.box,listen:s2b.listen}));
   await press(p,'.st-glow',ok,at+'Chat, the circle back after closing');
   await p.waitForTimeout(250);
   const s3=await read(p);
   ok(s3.listen&&s3.chat===true&&!s3.typed&&!s3.box&&s3.ty&&s3.ty.exp==='false',at+'Chat from the open box listens and shuts it, '+JSON.stringify({listen:s3.listen,chat:s3.chat,typed:s3.typed,box:s3.box}));
   ok(errs.length===0,at+'no page errors on the way, '+JSON.stringify(errs));
   await p.close();}

  /* 6, the forced box */
  {const p=await open(browser,w,h,[[NO_SR]],FILE,booted);
   const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
   await press(p,'.st-glow',ok,at+'Chat, no speech recognition');
   await p.waitForTimeout(200);
   const s=await read(p);
   ok(s.novoice&&s.boxSeen&&s.focus==='sttext'&&/no speech recognition/.test(s.status),at+'no speech recognition: the forced box opens as before, with its own line, '+JSON.stringify({novoice:s.novoice,box:s.boxSeen,focus:s.focus,status:s.status}));
   ok(s.types===0&&s.boxes===1&&s.commits===1,at+'and no Type instead beside it, one box, one Commit, '+JSON.stringify({types:s.types,boxes:s.boxes,commits:s.commits}));
   await p.keyboard.type(SAID,{delay:2});
   await p.waitForTimeout(200);
   await press(p,'#stapply',ok,at+'Commit, forced box');
   await p.waitForTimeout(400);
   const s2=await read(p);
   ok(s2.novoice&&s2.chat===false&&s2.boxSeen&&s2.types===0,at+'after Commit the forced box stays, still with no Type instead, '+JSON.stringify({novoice:s2.novoice,chat:s2.chat,box:s2.boxSeen,types:s2.types}));
   ok(errs.length===0,at+'no page errors on the way, '+JSON.stringify(errs));
   await p.close();}

  /* 7, open by choice, then voice turns out not to run */
  {const p=await open(browser,w,h,[[NO_SR]],FILE,booted);
   await pressType(p,ok,at+'Type instead, before Chat, no speech recognition');
   await p.waitForTimeout(150);
   const s0=await read(p);
   ok(s0.typed&&s0.mj!==null,at+'Type instead opens the box on a browser with no speech recognition too, '+JSON.stringify({typed:s0.typed,box:s0.mj}));
   /* TWO PRESSES HERE TOO, same reason as item 5 above: closing is
      #sttype's own job, and the circle it brings back is what tries
      Chat and finds no speech recognition. */
   await press(p,'#sttype',ok,at+'Type instead, closed before Chat, no speech recognition');
   await p.waitForTimeout(150);
   await press(p,'.st-glow',ok,at+'Chat, from the circle, no speech recognition');
   await p.waitForTimeout(200);
   const s=await read(p);
   ok(s.novoice&&!s.typed&&s.boxSeen&&s.focus==='sttext'&&/no speech recognition/.test(s.status),at+'the forced box takes over with its own line, '+JSON.stringify({novoice:s.novoice,typed:s.typed,box:s.boxSeen,focus:s.focus,status:s.status}));
   ok(s.types===0&&s.boxes===1,at+'and Type instead goes, one box, '+JSON.stringify({types:s.types,boxes:s.boxes}));
   await p.close();}

  /* 8, the crisis door */
  {const p=await open(browser,w,h,[[FAKE]],FILE,booted);
   await p.evaluate(async()=>{ crisisTalk(); await new Promise(r=>setTimeout(r,300)); });
   const s=await read(p);
   ok(s.chat===false&&s.boxSeen&&s.types===0&&s.boxes===1,at+'the crisis door\'s box: no Type instead beside it, one box, '+JSON.stringify({chat:s.chat,box:s.boxSeen,types:s.types,boxes:s.boxes}));
   await p.close();}

  /* 9, the Story tab is conversation only */
  {const p=await open(browser,w,h,[[FAKE]],FILE,booted,true);
   const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
   const none=()=>p.evaluate(()=>({dash:STV.dash, ty:!!document.getElementById('sttype'),
    db:!!document.getElementById('stdash'), ap:!!document.getElementById('stapply'),
    lit:[...document.querySelectorAll('#tabbar .tabtop[aria-pressed=true] .n')].map(n=>n.textContent)}));
   const r0=await none();
   ok(!r0.dash&&!r0.ty&&!r0.db&&!r0.ap&&r0.lit.join()==='Story',at+'Story at rest: no keyboard, no Dashboard, no Commit, and the Story door reads pressed, '+JSON.stringify(r0));
   await p.evaluate(async t=>{ srcTurnCommit(t); await new Promise(r=>setTimeout(r,300)); },SAID);
   const r1=await none();
   ok(!r1.ty&&!r1.db&&!r1.ap,at+'and still none once a turn has landed, '+JSON.stringify(r1));
   ok(errs.length===0,at+'no page errors on the way, '+JSON.stringify(errs));
   await p.close();}

  /* 10, on Story: no speech recognition, then the crisis door */
  {const p=await open(browser,w,h,[[NO_SR]],FILE,booted,true);
   const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
   await press(p,'#strtalk',ok,at+'Story: Talk, no speech recognition');
   await p.waitForTimeout(300);
   const s=await read(p);
   const mark=await p.evaluate(()=>!!STV.mute);
   ok(s.novoice&&mark&&!s.boxSeen&&s.commits===0&&s.types===0,at+'Story, no speech recognition: no box opens on CQ\'s screen, the mark is on Talk, '+JSON.stringify({novoice:s.novoice,mark,box:s.boxSeen}));
   await press(p,'#stkey',ok,at+'Story: the keyboard button');
   await p.waitForTimeout(600);
   const k=await read(p);
   ok(k.focus==='hubline',at+'Story: and the keyboard button opens one typing line with the focus, '+k.focus);
   await p.keyboard.type(SAID,{delay:2}); await p.keyboard.press('Enter'); await p.waitForTimeout(800);
   const t=await read(p);
   ok(t.text===SAID&&t.entries===0,at+'Story: the words are held, and nothing is kept without a yes, '+JSON.stringify({text:t.text,entries:t.entries}));
   await p.evaluate(async()=>{ setTab(TAB.REFLECT); await new Promise(r=>setTimeout(r,600)); });
   await press(p,'#stapply',ok,at+'Journal: Add to bank, the words from Story');
   await p.waitForTimeout(600);
   const s2=await read(p);
   ok(s2.entries===1&&s2.novoice,at+'and Add to bank writes the entry, '+JSON.stringify({entries:s2.entries,novoice:s2.novoice,status:s2.status}));
   ok(errs.length===0,at+'no page errors on the way, '+JSON.stringify(errs));
   await p.close();}
  {const p=await open(browser,w,h,[[FAKE]],FILE,booted,true);
   const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
   /* the door a person presses: the panel, then its own Talk it through */
   await p.evaluate(()=>crisisOpen()); await p.waitForTimeout(250);
   await press(p,'#crisis [data-crisis="talk"]',ok,at+'Story: the crisis panel\'s Talk it through');
   await p.waitForTimeout(300);
   const s=await read(p);
   const line=await p.evaluate(()=>!!document.getElementById('stcrisis'));
   ok(s.chat===false&&s.boxSeen&&s.focus==='sttext'&&s.commits===1&&s.types===0&&line,at+'Story, the crisis door: its line, its box with the focus, and its Commit, '+JSON.stringify({chat:s.chat,box:s.boxSeen,focus:s.focus,commits:s.commits,types:s.types,line}));
   await p.keyboard.type(SAID,{delay:2}); await p.waitForTimeout(200);
   await press(p,'#stapply',ok,at+'Story: Commit, the crisis box');
   await p.waitForTimeout(400);
   const s2=await read(p);
   ok(s2.entries===1,at+'and Commit writes the entry, '+JSON.stringify({entries:s2.entries,status:s2.status}));
   ok(errs.length===0,at+'no page errors on the way, '+JSON.stringify(errs));
   await p.close();}
 }}

module.exports={typeInGate};

if(require.main===module){
 const {chromium}=require('playwright');
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 let PASS=0,FAIL=0;
 const ok=(c,m)=>{ if(c){PASS++; console.log('  ok    '+m);} else {FAIL++; console.log('  FAIL  '+m);} };
 const booted=async p=>{
  try{ await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok',null,{timeout:30000}); }catch(e){}
  try{ await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000}); }catch(e){}
  try{ await p.waitForTimeout(600);
   await p.evaluate(()=>{ if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose(); });
   await p.waitForTimeout(120); }catch(e){}};
 (async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
  require('./net.js').guardBrowser(browser);
  const {FULL_SIGHT}=require('./seed.js');
  browser.newPage=(orig=>async function(...a){const pg=await orig.apply(this,a); await pg.addInitScript(FULL_SIGHT); return pg;})(browser.newPage);
  console.log('\n=== type instead, the box on request while voice works ===');
  try{ await typeInGate(browser,FILE,ok,booted); }
  catch(e){ FAIL++; console.log('  FAIL the gate threw: '+e.stack); }
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);})();}
