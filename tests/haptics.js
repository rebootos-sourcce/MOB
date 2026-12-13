/* ============================================================
   HAPTICS. The body half of the same mark, held where a person feels it.

   ui/sound.js says: navigator.vibrate exists on Android Chrome and not on
   iOS Safari, and a desktop browser carries the method with no motor behind
   it, so it is offered only where the pointer is a finger (buzzCan), it fires
   at the same instant and for the same length as the mark it doubles, and
   only with the person's vibration switch on (CURP.ui.buzz). Two callers:
   sfx(), the fittings, each row of SFX carrying its own pattern, and
   relMark() in ui/release.js, the release's turn, cross, close and halt.
   Nothing held any of it before this file: the KPI board's art row read
   "no gate in tests/ references vibrate", 3 December.

   WHAT IT HOLDS, in a real Chromium, a phone (390, touch, coarse pointer)
   and a desktop (1600, mouse):
     the phone can buzz and the desktop cannot, read off buzzCan itself
     with the switch on, every SFX row that names a pattern vibrates exactly
     that pattern when it sounds, read off the table at run time
     relMark's four marks vibrate their own four patterns
     with the switch off, nothing vibrates, from either caller
     on the desktop, nothing vibrates, switch on or off

   CHECKED AGAINST KNOWN BAD CASES FIRST. The recorder is a stand-in for
   navigator.vibrate installed before the page's own script, and it is shown
   to record a direct call before anything is read through it. Run against a
   build whose buzzCan ignores the pointer (ATUNED_FILE=mutant.html) the
   desktop checks fail, and against one whose sfx ignores the switch the
   switch-off checks fail; see the commit.

   Run from the repo root:
     NODE_PATH=$(npm root -g) node tests/haptics.js
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const J=JSON.stringify;

/* a motor that writes down what it was asked to do, before the page runs */
const RECORDER=()=>{
 window.__vib=[];
 Object.defineProperty(Navigator.prototype,'vibrate',{configurable:true,writable:true,
  value:function(p){ window.__vib.push(JSON.stringify(p)); return true; }});};

/* every fitting with a pattern, sounded once each with its gaps cleared, and
   what the motor was asked for after each */
const FITTINGS=on=>{
 CURP.ui=CURP.ui||{}; CURP.ui.sfxoff=false; CURP.ui.quiet=false; CURP.ui.buzz=on;
 var out=[];
 SFX.filter(function(x){return x.buzz;}).forEach(function(x){
  SFX_LAST={}; SFX_RECENT=[]; window.__vib=[];
  /* an earned row turns into the mark when a mark is new; take the marks
     first so each row sounds as itself */
  try{ if(typeof sfxMarksTake==='function')sfxMarksTake(); }catch(e){}
  var r=sfx(x.k);
  out.push({k:x.k, want:JSON.stringify(x.buzz), played:r, got:window.__vib.slice()});});
 return out;};
const MARKS=on=>{
 CURP.ui=CURP.ui||{}; CURP.ui.buzz=on; CURP.ui.tone=false;
 var out={};
 ['turn','cross','close','halt'].forEach(function(k){ window.__vib=[]; relMark(k,1,true); out[k]=window.__vib.slice(); });
 return out;};

(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath(),
 args:['--autoplay-policy=no-user-gesture-required']});
require('./net.js').guardBrowser(b);
for(const [w,h,phone] of [[390,844,true],[1600,1000,false]]){
 const at=phone?'phone 390: ':'desktop 1600: ';
 const c=await b.newContext({viewport:{width:w,height:h},isMobile:phone,hasTouch:phone});
 const p=await c.newPage();
 await p.addInitScript(RECORDER);
 const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto(FILE);
 await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:20000}).catch(()=>{});
 await p.evaluate(()=>{ try{ if(typeof OB!=='undefined'&&OB.open)obClose(); }catch(e){} loadP(0); setTab(TAB.FIELD); render(); });
 /* a real press, so the page's own gesture listener has heard one */
 if(phone)await p.touchscreen.tap(w/2,h/2); else await p.mouse.click(w/2,h/2);
 await p.waitForTimeout(300);

 /* ---- the recorder, before it is trusted ---- */
 const rec=await p.evaluate(()=>{ window.__vib=[]; navigator.vibrate([7,7]); var r=window.__vib.slice(); window.__vib=[]; return r; });
 ok(J(rec)===J(['[7,7]']),at+'the recorder records a direct call before anything is read through it, '+J(rec));

 const can=await p.evaluate(()=>({can:buzzCan(), coarse:matchMedia('(pointer:coarse)').matches}));
 ok(can.can===phone&&can.coarse===phone,at+(phone?'a finger can buzz':'a mouse cannot buzz')+', read off buzzCan, '+J(can));

 const fOn=await p.evaluate(FITTINGS,true);
 const fOff=await p.evaluate(FITTINGS,false);
 const mOn=await p.evaluate(MARKS,true);
 const mOff=await p.evaluate(MARKS,false);
 const PAT={turn:'[12]',cross:'[30,60,30]',close:'[90]',halt:'[20,40,20]'};
 ok(fOn.length>=5,at+'the table names patterns for the fittings, saw '+fOn.length);
 if(phone){
  ok(fOn.every(x=>x.played),at+'every fitting with a pattern sounded, '+J(fOn.filter(x=>!x.played).map(x=>x.k)));
  fOn.forEach(x=>ok(J(x.got)===J([x.want]),at+'switch on: the '+x.k+' fitting vibrates its own pattern '+x.want+', got '+J(x.got)));
  Object.keys(PAT).forEach(k=>ok(J(mOn[k])===J([PAT[k]]),at+'switch on: the release\'s '+k+' mark vibrates '+PAT[k]+', got '+J(mOn[k])));
 }else{
  ok(fOn.every(x=>x.got.length===0),at+'switch on: no fitting vibrates on a desktop, '+J(fOn.filter(x=>x.got.length).map(x=>x.k)));
  ok(Object.keys(PAT).every(k=>mOn[k].length===0),at+'switch on: no release mark vibrates on a desktop, '+J(mOn));
 }
 ok(fOff.every(x=>x.got.length===0),at+'switch off: no fitting vibrates, '+J(fOff.filter(x=>x.got.length).map(x=>x.k)));
 ok(Object.keys(PAT).every(k=>mOff[k].length===0),at+'switch off: no release mark vibrates, '+J(mOff));
 ok(errs.length===0,at+'no page errors, '+errs.slice(0,3).join(' | '));
 await c.close();}
await b.close();
console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
process.exit(FAIL?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
