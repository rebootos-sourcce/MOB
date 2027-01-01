/* ============================================================
   THE RELEASE'S STATEMENT LEDGER, 4 December. The engine half of the
   Release flagship (DECISIONS.md, "Release flagship: five linear nerve
   states, a spoken hit keeps its sentence in circulation, a first line is
   used once", 3 December, and the team plan's phase 2).

   WHAT WAS WRONG, read off the code and not off the handoff:

   1. NOTHING KNEW WHICH SENTENCE WAS SAID. A plan key is address, channel
      and line, and a block says that key's line and then pass after pass
      down the card from it (relPassAt in ui/release.js, line plus pass),
      so a dose of a hundred says fifty positions twice. Billing counts the
      head line (meter.unique), the body counts whole addresses and the
      lifetime totals count lines said. Three counts, none of them "this
      exact sentence at this position". meter.said is that fourth thing: a
      mask over the fifty positions of each address and channel, set when a
      position is said. Billing never reads it. The allowance is still
      meter.unique's length and nothing here can move it.

   2. HEAVY KEPT THE BLOCK, NOT THE SENTENCE. relHeavyKeys folds a mark at
      pass 4 and a mark at pass 7 into the one plan key they share, so two
      different sentences a person marked became one mark on the line the
      block opened with, whose words neither of them were. A mark is now a
      position key (meterPosKey) and carries the exact words it was marked
      on and the generator version that wrote them (heavyOf). A mark made
      before this landed has no words on the record and is never shown as
      if it did: meterHeavyText says so by name (legacy).

   3. HEAVY NEVER WENT AWAY. meterHeavyClear existed and nothing called it,
      because there was no ruling on how a mark is withdrawn. The plan's is
      built here: a mark comes off only when that same position was said to
      the end in a rerun and left unmarked, the history stays on heavyOf
      with an off stamp, and it comes back only as a new mark that names its
      evidence, never by being quietly re-added.

   4. ONE LINE WROTE THE WHOLE ADDRESS. relCoolDown hands each reached
      address to relWrite whole, so a stop after the first release line
      wrote the full release and the full reframe. relWritePart scales the
      two halves by the keys actually reached and leaves relWrite's body and
      signature exactly as they were, so a full run writes byte for byte
      what it always did. It is not wired into relCoolDown here: Quick
      Release rewrites that function's reach slicing (relSettlementSlice) in
      an open branch tonight, and the wiring lands on top of it.

   WIRED, 5 December. ui/release.js now calls all of it at relCoolDown: the
   said ledger and the exact marks (relHeavyMarks, relHeardPos), the scaled
   write (relShare into relWritePart), the rerun's withdrawal, and the
   session's outcome lines (relOutcome, engine/relhit.js). Where a paragraph
   above says a helper waits on Quick Release, that wait is over;
   tests/relwire.js holds the call sites in a browser.

   HOST FREE. No document, no store, no clock it was not handed except as
   the default. Every writer refuses by name and changes nothing, or changes
   the record whole, the way meterHeavy does.

   NO SCHEMA_V BUMP. Both meter fields are additive and are NOT in the
   blank: a record that never said a position or marked a line exactly
   carries neither and gains neither, so every such record reads back
   exactly as it went in. That is the journey's and the hit log's rule.
   ============================================================ */

/* the version of what relLine says. Bumped whenever the words a key and a
   position produce move, so a mark kept with its words can say which
   generator wrote them. Lives with the cards (engine/data/cards.js,
   C3_GEN_V); read here and never redefined. */
function relGenV(){return (typeof C3_GEN_V==='number')?C3_GEN_V:0;}

/* ---------------- the position ---------------- */
/* WHERE A PASS LANDS ON THE CARD. relPassAt in ui/release.js says line plus
   pass, and addrLine takes that index modulo the side, so pass 0 at line 49
   and pass 1 at line 0 are different sentences and pass 50 at line 0 is line
   0 again. This is that arithmetic, once, in the engine, so a mark and the
   ledger name the sentence that was actually heard. release.js keeps its own
   copy until its wiring moves onto this (plan R3.1), because Quick Release is
   rewriting relStepAt in an open branch and the two must not race. */
function relPos(line,pass){
 var n=((line|0)+(pass|0))%LINES_PER_CH;
 return n<0?n+LINES_PER_CH:n;}
/* the position key for a plan key and a pass, or null for anything that is
   not a line key. Same grammar as a heavy key, so a position is a key every
   reader of meter.heavy already parses. */
function meterPosKey(key,pass){
 var m=HEAVY_KEY.exec(String(key||''));
 if(!m||+m[3]>=LINES_PER_CH)return null;
 return meterKey(+m[1],m[2],relPos(+m[3],pass));}

/* ---------------- what was said ---------------- */
/* AN ADDRESS AND A CHANNEL, the key of one fifty position mask. */
var SAID_CH=/^(\d+):([LR](?:limit|truth))$/;
/* fifty bits do not fit a 32 bit operator, and every bitwise operator in
   JavaScript truncates to 32, so the mask is held as a number under 2^50
   (exact, under 2^53) and walked with arithmetic, and stored as lower case
   hex so a person reading the record can see it is a mask and not a count. */
var SAID_TOP=Math.pow(2,LINES_PER_CH);
function saidNum(h){
 if(typeof h!=='string'||!/^[0-9a-f]{1,13}$/.test(h))return null;
 var v=parseInt(h,16); return (isFinite(v)&&v<SAID_TOP)?v:null;}
function saidBit(v,i){return Math.floor(v/Math.pow(2,i))%2===1;}
function saidOf(p){
 var s=p&&p.meter&&p.meter.said;
 return (s&&typeof s==='object'&&!Array.isArray(s))?s:null;}
/* was this position key said on this record */
function meterSaidHas(p,key){
 var m=HEAVY_KEY.exec(String(key||'')), s=saidOf(p);
 if(!m||!s||+m[3]>=LINES_PER_CH)return false;
 var v=saidNum(s[m[1]+':'+m[2]]);
 return v!==null&&saidBit(v,+m[3]);}
/* MARK POSITIONS SAID. Called at a block boundary and at the commit with
   the position keys that were heard to the end. Refuses by name anything
   that is not a position key. A position already said is not an error and
   is reported as already. Touches meter.said and nothing else, so it cannot
   cost anything: planAllowance reads unique and never this. */
function meterSaidMark(p,keys){
 var out={marked:[], already:[], refused:[]};
 if(!p||!p.meter){(keys||[]).forEach(function(k){out.refused.push({key:k, why:'has no record to be said on'});}); return out;}
 /* show only on a worked example, engine/showonly.js */
 if(showRefuse('release',p)){(keys||[]).forEach(function(k){out.refused.push({key:k, why:'is on a worked example'});}); return out;}
 var s=saidOf(p)||{}, touched=false;
 (keys||[]).forEach(function(k){
  var m=HEAVY_KEY.exec(String(k||''));
  if(typeof k!=='string'||!m||+m[3]>=LINES_PER_CH||!BY[+m[1]]){
   out.refused.push({key:k, why:'is not a position key, address:channel:position with the position under '+LINES_PER_CH}); return;}
  var ch=m[1]+':'+m[2], v=saidNum(s[ch])||0, i=+m[3];
  if(saidBit(v,i)){out.already.push(k); return;}
  s[ch]=(v+Math.pow(2,i)).toString(16); touched=true; out.marked.push(k);});
 if(touched)p.meter.said=s;
 return out;}
/* how many positions this record has said, over every address and channel */
function meterSaidCount(p){
 var s=saidOf(p), n=0; if(!s)return 0;
 Object.keys(s).forEach(function(ch){var v=saidNum(s[ch]);
  if(v!==null)for(var i=0;i<LINES_PER_CH;i++)if(saidBit(v,i))n++;});
 return n;}

/* ---------------- heavy, exactly ---------------- */
const HEAVY_PILES=['bank','shadow'];
/* the person's own word on a mark after the run, ordered heaviest first */
const HEAVY_DISP=['still','lighter','cleared'];
/* a mark's words are one card sentence; the longest the generator builds is
   well under this, and a record carrying more was not written by this file */
const HEAVY_X_MAX=400;
/* the history a position keeps of its earlier marks, oldest dropped first */
const HEAVY_HIST_MAX=16;
var HEAVY_EV=/^[a-z]+:[A-Za-z0-9_.:\-]{1,120}$/;
function heavyOfOf(p){
 var h=p&&p.meter&&p.meter.heavyOf;
 return (h&&typeof h==='object'&&!Array.isArray(h))?h:null;}
function heavyNow(now){
 return (typeof now==='string'&&!isNaN(Date.parse(now)))?now:new Date().toISOString();}
/* MARK SENTENCES HEAVY, EXACTLY. marks is [{key, x, sid, pile}] where key is
   a position key (meterPosKey), x the words that were on the screen and in
   the voice at that position, sid the release session, pile bank or shadow.
   The key goes into meter.heavy through meterHeavy, the one writer of that
   list, so the rerun reads it as it always has; the words and where they
   came from go into heavyOf beside it. Two passes at two positions are two
   marks. A position marked again is already, and its first words stand,
   because that is when it landed. A position whose earlier mark was
   withdrawn is marked again as a new mark, citing this run as its evidence,
   and the earlier one moves into its history. */
function meterHeavyMark(p,marks,now){
 var out={marked:[], already:[], refused:[]};
 var m=(p&&p.meter)||null;
 if(m&&showRefuse('release',p)){(marks||[]).forEach(function(x){out.refused.push({key:x&&x.key, why:'is on a worked example'});}); return out;}
 var t=heavyNow(now), H=heavyOfOf(p)||{}, touched=false;
 (marks||[]).forEach(function(x){
  var k=x&&x.key;
  if(!m){out.refused.push({key:k, why:'has no record to be marked on'}); return;}
  if(!x||typeof x.x!=='string'||!x.x.trim()||x.x.length>HEAVY_X_MAX){
   out.refused.push({key:k, why:'an exact mark carries the words it was marked on'}); return;}
  if(x.pile!=null&&HEAVY_PILES.indexOf(x.pile)<0){out.refused.push({key:k, why:'pile is not bank or shadow'}); return;}
  if(x.sid!=null&&(typeof x.sid!=='string'||!RH_SID.test(x.sid))){out.refused.push({key:k, why:'sid is not a release session id'}); return;}
  var r=meterHeavy(p,[k]);
  if(r.refused.length){out.refused.push(r.refused[0]); return;}
  var was=H[k], fresh={t:t, sid:x.sid||null, g:relGenV(), pile:x.pile||null, x:x.x};
  if(r.already.length&&was&&!was.off){out.already.push(k); return;}
  if(was&&was.off){
   fresh.ev='run:'+(x.sid||t);
   fresh.prev=heavyHist(was);}
  H[k]=fresh; touched=true; out.marked.push(k);});
 if(touched)m.heavyOf=H;
 return out;}
function heavyHist(was){
 var h=(Array.isArray(was.prev)?was.prev:[]).concat([{t:was.t, sid:was.sid, g:was.g, pile:was.pile, x:was.x, off:was.off||null}]);
 while(h.length>HEAVY_HIST_MAX)h.shift();
 return h;}
/* WHAT A HEAVY MARK SAYS, for a screen. A mark made before the words were
   kept is legacy: exact is false and x is null, so no surface can print the
   words a later generator puts at that key as if they were the ones marked. */
function meterHeavyText(p,k){
 var held=(p&&p.meter&&Array.isArray(p.meter.heavy))?p.meter.heavy:[];
 var e=(heavyOfOf(p)||{})[k];
 var active=held.indexOf(k)>=0;
 if(!active&&!e)return null;
 if(!e)return {key:k, active:true, exact:false, legacy:true, x:null, g:null, pile:null, disp:null};
 return {key:k, active:active&&!e.off, exact:typeof e.x==='string', legacy:typeof e.x!=='string',
  x:typeof e.x==='string'?e.x:null, g:e.g==null?null:e.g, pile:e.pile||null, disp:e.disp||null,
  off:e.off||null, sid:e.sid||null};}
/* THE ORDER A SCREEN LISTS THEM IN, derived and never stored: still heavy,
   then lighter, then the rest in the stored order (meterHeavySort). There is
   no priority field because a stored priority and the dispositions it was
   read from would be two answers to one question. */
function meterHeavyOrder(p){
 var held=(p&&p.meter&&Array.isArray(p.meter.heavy))?p.meter.heavy:[];
 var H=heavyOfOf(p)||{}, rank={still:0, lighter:1};
 return held.map(function(k,i){var d=H[k]&&H[k].disp; return {k:k, r:(d in rank)?rank[d]:2, i:i};})
  .sort(function(a,b){return a.r-b.r||a.i-b.i;}).map(function(x){return x.k;});}
/* TAKE A MARK OFF, WITH THE REASON KEPT. The one route by which meter.heavy
   ever shrinks. off is {t, sid, why}. A legacy mark, which had no entry,
   gets one at withdrawal, so its history survives as well. */
function heavyOff(p,k,sid,why,t){
 var H=heavyOfOf(p)||{}, e=H[k]||{t:null, sid:null, g:null, pile:null, x:null};
 meterHeavyClear(p,[k]);
 e.off={t:t, sid:sid||null, why:why}; delete e.disp;
 H[k]=e; p.meter.heavyOf=H;}
/* THE RERUN WITHDRAWS WHAT IT SAID TO THE END AND LEFT UNMARKED. done is the
   position keys a rerun said to the end; marked is the keys marked in it.
   A heavy key in done and not in marked comes off. A heavy key the rerun
   only reached part of is not in done and keeps its mark, which is the
   difference between "said it and it did not land" and "stopped before it".
   Nothing here prices anything: meter.heavy is still the set the free rerun
   reads, and unique is untouched. */
function meterHeavyWithdraw(p,done,marked,sid,now){
 var out={withdrawn:[], kept:[]};
 var m=(p&&p.meter)||null; if(!m||showRefuse('release',p))return out;
 var held=Array.isArray(m.heavy)?m.heavy.slice():[], mk={}, t=heavyNow(now);
 (marked||[]).forEach(function(k){mk[k]=1;});
 (done||[]).forEach(function(k){
  if(held.indexOf(k)<0||out.withdrawn.indexOf(k)>=0)return;
  if(mk[k]){out.kept.push(k); return;}
  heavyOff(p,k,sid,'said to the end in a rerun and left unmarked',t);
  out.withdrawn.push(k);});
 return out;}
/* THE PERSON'S OWN WORD ON A MARK, after the run: still heavy, lighter, or
   cleared. Cleared is the person saying it is done and is a withdrawal with
   that as its reason; the other two stay heavy and only change the order. */
function meterHeavyDisp(p,k,disp,now){
 var m=(p&&p.meter)||null;
 if(!m)return {ok:false, why:'no record'};
 if(HEAVY_DISP.indexOf(disp)<0)return {ok:false, why:'a disposition is still, lighter or cleared, not '+JSON.stringify(disp)};
 if(!Array.isArray(m.heavy)||m.heavy.indexOf(k)<0)return {ok:false, why:String(k).slice(0,40)+' is not marked heavy'};
 if(showRefuse('release',p))return {ok:false, why:'a worked example is shown, never changed'};
 var t=heavyNow(now);
 if(disp==='cleared'){heavyOff(p,k,null,'the person said it cleared',t); return {ok:true, withdrawn:true};}
 var H=heavyOfOf(p)||{}, e=H[k]||{t:null, sid:null, g:null, pile:null, x:null};
 e.disp=disp; e.dt=t; H[k]=e; m.heavyOf=H;
 return {ok:true};}
/* A WITHDRAWN MARK COMES BACK ONLY ON EVIDENCE. ev names it, kind:id, such
   as story:<t> for a later story that landed at the address, or run:<sid>.
   Time alone brings nothing back. Refused by name when there is no
   evidence, when the position was never withdrawn, or when it is heavy now. */
function meterHeavyBack(p,k,ev,now){
 var m=(p&&p.meter)||null, H=heavyOfOf(p), e=H&&H[k];
 if(!m)return {ok:false, why:'no record'};
 if(typeof ev!=='string'||!HEAVY_EV.test(ev))return {ok:false, why:'a mark comes back only with the evidence that brought it, kind:id'};
 if(!e||!e.off)return {ok:false, why:String(k).slice(0,40)+' was never withdrawn'};
 if(showRefuse('release',p))return {ok:false, why:'a worked example is shown, never changed'};
 var r=meterHeavy(p,[k]);
 if(r.refused.length)return {ok:false, why:r.refused[0].why};
 H[k]={t:heavyNow(now), sid:null, g:e.g==null?null:e.g, pile:e.pile||null, x:e.x==null?null:e.x, ev:ev, prev:heavyHist(e)};
 return {ok:true};}

/* ---------------- the boundary ---------------- */
/* EVERY FIELD A BUILD OF THIS PRODUCT HAS WRITTEN ON THE METER. Anything
   else is refused by name (meterFieldsWhy, called by validateProfile), the
   rule the axes, the laws, the work and the gates already keep (systems
   audit SG-09, 24 October): the meter read only the fields it named and
   dropped the rest with ok true, so a field added later was lost on its
   first import with nothing said. qr is Quick Release's receipts, read by
   its own boundary (qrMeterCheck, engine/schema.js), named here since it
   landed on main the same night. One is named and not read:
     patterns  written for one day, 18 September (5c7ac5e6), and renamed to
               lines the same day (2c47dc42). A record saved that day still
               carries it. Dropped on purpose, said here, never refused,
               because refusing it would refuse that whole record at boot. */
var METER_FIELDS=['lines','unique','firsts','first','last','giftAt','relLines','truthLines',
 'heavy','said','heavyOf','qr'];
var METER_RETIRED=['patterns'];
function meterFieldsWhy(o){
 if(!o||typeof o!=='object'||Array.isArray(o))return [];
 return Object.keys(o).filter(function(k){
  return METER_FIELDS.indexOf(k)<0&&METER_RETIRED.indexOf(k)<0;})
  .map(function(k){return 'meter may not carry '+String(k).slice(0,40);});}
function heavyEntryWhy(e,path,errs,legacyOk){
 if(!e||typeof e!=='object'||Array.isArray(e)){errs.push(path+' is not an object'); return null;}
 var n=errs.length;
 vKeys(errs,path,e,['t','sid','g','pile','x','off','disp','dt','ev','prev']);
 var dt=function(f,v,nul){if(v===null&&nul)return; if(typeof v!=='string'||isNaN(Date.parse(v)))errs.push(path+'.'+f+' is not a date');};
 dt('t',e.t,legacyOk);
 if(e.sid!==null&&e.sid!==undefined&&(typeof e.sid!=='string'||!RH_SID.test(e.sid)))errs.push(path+'.sid is not a release session id');
 if(e.g!==null&&e.g!==undefined&&!(Number.isSafeInteger(e.g)&&e.g>=0))errs.push(path+'.g is not a generator version');
 if(e.pile!==null&&e.pile!==undefined&&HEAVY_PILES.indexOf(e.pile)<0)errs.push(path+'.pile is not bank or shadow');
 if(e.x!==null&&e.x!==undefined&&(typeof e.x!=='string'||!e.x.trim()||e.x.length>HEAVY_X_MAX))errs.push(path+'.x is not the words of one line');
 if(e.disp!==undefined&&HEAVY_DISP.indexOf(e.disp)<0)errs.push(path+'.disp is not still, lighter or cleared');
 if(e.dt!==undefined)dt('dt',e.dt,false);
 if(e.ev!==undefined&&(typeof e.ev!=='string'||!HEAVY_EV.test(e.ev)))errs.push(path+'.ev is not an evidence reference');
 if(e.off!==undefined&&e.off!==null){
  if(typeof e.off!=='object'||Array.isArray(e.off))errs.push(path+'.off is not an object');
  else{vKeys(errs,path+'.off',e.off,['t','sid','why']);
   dt('off.t',e.off.t,false);
   if(e.off.sid!==null&&e.off.sid!==undefined&&(typeof e.off.sid!=='string'||!RH_SID.test(e.off.sid)))errs.push(path+'.off.sid is not a release session id');
   if(typeof e.off.why!=='string'||!e.off.why||e.off.why.length>120)errs.push(path+'.off.why is not a reason');}}
 if(e.prev!==undefined){
  if(!Array.isArray(e.prev)||e.prev.length>HEAVY_HIST_MAX)errs.push(path+'.prev is not a history of at most '+HEAVY_HIST_MAX);
  else e.prev.forEach(function(q,i){
   if(q&&typeof q==='object'&&!Array.isArray(q)&&q.prev!==undefined)errs.push(path+'.prev['+i+'] nests a history');
   else heavyEntryWhy(q,path+'.prev['+i+']',errs,true);});}
 if(errs.length>n)return null;
 return JSON.parse(JSON.stringify(e));}
/* THE TWO NEW FIELDS, refused by name and never filtered, each read once
   what bounds it is on p: a position in said must
   be a real address and channel, a heavyOf key must be one this record has
   opened or said, an entry for a key not heavy now must say when it came
   off (an orphan is a file edited by hand), and an entry for a key that is
   heavy now must not. Missing is an older record and keeps nothing. */
/* said is read inside the meter block, straight after unique and before
   heavy, because a heavy key is checked against what was opened or said and
   said has to be on p by then; heavyOf after heavy, below. */
function meterSaidCheck(errs,p,o){
 if(!o||typeof o!=='object'||Array.isArray(o))return;
 if(o.said!==undefined&&o.said!==null){
  if(typeof o.said!=='object'||Array.isArray(o.said))errs.push('meter.said is not an object');
  else{var s={}, n0=errs.length;
   Object.keys(o.said).forEach(function(ch){
    var m=SAID_CH.exec(ch);
    if(!m||!BY[+m[1]]){errs.push('meter.said may not carry '+String(ch).slice(0,40)); return;}
    var v=saidNum(o.said[ch]);
    if(v===null||v===0){errs.push('meter.said.'+ch+' is not a mask of '+LINES_PER_CH+' positions'); return;}
    s[ch]=v.toString(16);});
   if(errs.length===n0&&Object.keys(s).length)p.meter.said=s;}}}
function meterLedgerCheck(errs,p,o){
 if(!o||typeof o!=='object'||Array.isArray(o))return;
 if(o.heavyOf!==undefined&&o.heavyOf!==null){
  if(typeof o.heavyOf!=='object'||Array.isArray(o.heavyOf)){errs.push('meter.heavyOf is not an object'); return;}
  var H={}, n1=errs.length, held=Array.isArray(p.meter.heavy)?p.meter.heavy:[];
  Object.keys(o.heavyOf).forEach(function(k){
   var path='meter.heavyOf['+String(k).slice(0,40)+']';
   var why=meterHeavyWhy(p,k);
   if(why){errs.push(path+' '+why); return;}
   var e=heavyEntryWhy(o.heavyOf[k],path,errs,true);
   if(!e)return;
   var active=held.indexOf(k)>=0;
   if(active&&e.off){errs.push(path+' is heavy and also stamped off'); return;}
   if(!active&&!e.off){errs.push(path+' is not heavy and says nothing about coming off'); return;}
   H[k]=e;});
  if(errs.length===n1&&Object.keys(H).length)p.meter.heavyOf=H;}}

/* ---------------- a write by what was reached ---------------- */
/* ONE ADDRESS'S WRITE, SCALED BY THE KEYS REACHED. lim and tru are
   {r, of}: limit keys reached and planned at this address, and truth keys
   reached and planned. The charge half is scaled by limit keys, the install
   half (S.replace) by truth keys, so a stop before the reframe installs
   nothing, a stop at nought writes nothing, and a full run is relWrite
   exactly: at a factor of one the value relWrite wrote is left as it wrote
   it, never recomputed, so not even the last bit of a float moves. Spoken
   passes are never the unit, the plan's keys are. The remainder stays in
   S.charge and comes back through meterNext, which opens the next unreached
   line, with no second charge, because the meter only ever holds what was
   reached. relWrite is called unchanged and undone where it overshot. */
function relFrac(x){
 var r=x&&+x.r, of=x&&+x.of;
 if(!(of>0)||!(r>0))return 0;
 return Math.min(1,r/of);}
function relWritePart(q,n,w0,lim,tru){
 var fc=relFrac(lim), fr=relFrac(tru);
 var c0=S.charge[n.cf]||0, r0=S.replace[n.cf]||0, a0=S.addr[n.i]||0;
 var w=relWrite(q,n,w0);
 if(w.refused)return {d:w.d, w1:w.w1, fc:0, fr:0, refused:w.refused};
 var c1=S.charge[n.cf], r1=S.replace[n.cf];
 if(fc!==1)S.charge[n.cf]=clamp(c0+(c1-c0)*fc,0,10);
 if(fc!==1&&a0){var a1=clamp(a0+((S.addr[n.i]||0)-a0)*fc,0,10); if(a1)S.addr[n.i]=a1; else delete S.addr[n.i];}
 if(fr!==1)S.replace[n.cf]=clamp(r0+(r1-r0)*fr,0,10);
 if(fc===1)return {d:w.d, w1:w.w1, fc:fc, fr:fr};
 var d=w.d*fc;
 return {d:d, w1:Math.max(0,w0+d), fc:fc, fr:fr};}
