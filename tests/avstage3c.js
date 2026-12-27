/* AVATAR STAGE 3c, IN A REAL BROWSER. 5 December.

   1. A challenge done moves the Whole, and each level is one CQ point, through
      the real tile on the Flow tab.
   2. Imprints reads by the avatar first once the story is told (AVF-20), and
      by weight exactly when the avatar says nothing.
   3. The monthly look offers Complete, and a complete avatar never comes due
      (AVF-22).

   THE DEFECT. AVF-02(d), reproduced at Stage 1 on 4 December by a probe that
   pressed a challenge's done tick: the day went to the browser key only, and
   the Whole, which reads the record, did not move. The same probe's control,
   a ritual done entry on the same record, moved it by one. This gate presses
   the same tick and reads the record, the Whole and CQ before and after.

   Checked against the known bad case first: on the build from before this
   change the first block fails (the day is not on the record and wholeDays
   does not move), and on this build it passes.

   Run: node tests/avstage3c.js [path to source.html] */
const path=require('path');
const {chromium}=require('playwright');
const FILE=path.resolve(process.argv[2]||'source.html');
const SEED=require('./seed.js').FULL_SIGHT;
let P=0,F=0;
const ok=(c,m)=>{if(c){P++;console.log('  ok    '+m);}else{F++;console.log('  FAIL  '+m);}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 const c=await b.newContext({viewport:{width:1600,height:1000}});
 const p=await c.newPage();
 const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.addInitScript(SEED);
 await p.goto('file://'+FILE+'?dev=1');
 try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
 await p.waitForTimeout(1500);
 /* the person's own record with a reading, so the Flow tab names challenges.
    A worked example refuses every write by name, which is right and is not
    what this gate measures. */
 const own=await p.evaluate(()=>{
  loadP(0); CURP.rituals=[]; CURP.history=[]; CURP.practice.sched=[]; delete CURP.practice.chal;
  try{STORE.set('atuned-ritual-more','{}');}catch(e){}
  ['I am terrified of being abandoned and I panic and cannot breathe. My chest is tight.',
   'I feel worthless and ashamed, I am never enough, I am a failure.',
   'I go quiet and pull away from my partner when I feel rejected.'].forEach(t=>{ST_TEXT=t; ST_PARSED=parseStory(t); stCommit();});
  SINAMES.forEach(l=>{S.law[l]=6;CURP.laws[l]=6;});
  pSave(); return {inP:PROFILES.indexOf(CURP)>=0&&ritOwn()};});
 ok(own.inP,'a record of the person\'s own is current');
 const read=()=>p.evaluate(()=>({days:wholeDays(CURP).length, whole:avatarBecoming(CURP).pct,
  cq:cqSum(), chal:JSON.stringify((CURP.practice&&CURP.practice.chal)||null),
  stat:(document.getElementById('status')||{}).textContent||''}));
 await p.evaluate(()=>{RIT.sel={}; RIT.order=[]; RIT.add=false; RIT.edit=null; setTab(TAB.RITUAL); ritRender();});
 await p.waitForTimeout(1500);
 /* ROUND 9, 19 December (ui/rit9.js): the challenge tiles are the Compass's
    three, a press on a tile opens it in the right rail, and Kept today there
    is the done press, through the same writer (ritChalMark). The level track
    is three levels of 21 days, ruling 248, and its full segments are the
    levels kept. */
 const tick0=await p.$('#rit .r9-tile[data-act="r9-pick"]');
 ok(!!tick0,'a challenge tile is on the Flow tab, and it opens the challenge');
 if(!tick0){console.log(JSON.stringify(errs));await b.close();console.log('\n===== '+P+' passed, '+F+' failed =====');process.exit(1);}
 const id=(await tick0.getAttribute('data-id')).slice(2);
 /* LEVEL ONE IS NOT ONE DAY SINCE 6 DECEMBER (ca-01): it is the first row of
    the level table, CHAL_RULES. So the challenge is put one done day short of
    it, on earlier days, read off the table and never typed, and the one press
    below is the day that crosses it. */
 await p.evaluate(id=>{const d=pracDay(Date.now()), n=CHAL_RULES[CHAL_RULE][0]-1;
  CURP.practice.chal=[{id:'ch:'+id, did:Array.from({length:n},(_,i)=>d-n+i)}]; pSave(); ritRender();},id);
 await p.waitForTimeout(800);
 const press=async()=>{await p.click('#rit .r9-tile[data-id="c:'+id+'"]'); await p.waitForTimeout(300);
  const k=await p.$('#flowside .r9-kept'); await k.scrollIntoViewIfNeeded(); await k.click(); await p.waitForTimeout(800);};
 /* THE SITE AUDIT, 19 December: these tiles are Compass stations, and a day
    on one is marked only once it is open and taken on, the Compass card's
    own rule, read from the one engine refusal (chalMarkRefusal). This record
    stands under the station's coherence, so the press is refused by name;
    then the high mark is put at its coherence and the press is refused as
    not taken on; then the row's + takes it on and puts it on the week. */
 const shut=await read();
 /* CHANGED 25 December: a shut station's Kept today cannot be pressed, and one not taken on offers that in its place
    (rit9RightHtml, ui/rit9.js), so the page is held to that and the refusal is asked of the writer itself */
 const pick=async()=>{await p.click('#rit .r9-tile[data-id="c:'+id+'"]'); await p.waitForTimeout(300);
  return p.evaluate(()=>{const e=document.querySelector('#flowside .r9-kept'); return e&&{t:e.textContent.trim(),off:e.disabled};});};
 const write=()=>p.evaluate(id=>ritChalMark(id),id);
 const k0=await pick(); ok(k0&&k0.off&&k0.t==='Kept today','a shut station offers no press: '+JSON.stringify(k0));
 await write();
 const s0=await read();
 ok(s0.chal===shut.chal&&/Opens at coherence \d+, so no day was marked/.test(s0.stat),'a shut station takes no day, and says the coherence it opens at: '+s0.stat);
 await p.evaluate(id=>{CURP.achieve=CURP.achieve||achBlank(); CURP.achieve.hi=compassUnlockOf(id.slice(3)); pSave(); ritRender();},id);
 await p.waitForTimeout(500);
 const k1=await pick(); ok(k1&&!k1.off&&k1.t==='Take it on','open and not taken on, it offers to be: '+JSON.stringify(k1));
 await write();
 const s1=await read();
 ok(s1.chal===shut.chal&&/Not taken on, so no day was marked/.test(s1.stat),'open and not taken on, it takes no day either: '+s1.stat);
 await p.click('.r9-pl[data-act="r9-chal"][data-id="c:'+id+'"]'); await p.waitForTimeout(800);
 const en=await p.evaluate(id=>{const e=(CURP.achieve.enrol||[]).find(x=>x.id==='ch:'+id); return {st:e?e.st:null, sched:!!ritSchedOf('ch:'+id)};},id);
 ok(en.st==='on'&&en.sched,'the row\'s + took it on and put it on the week: '+JSON.stringify(en));
 const before=await read();
 await press();
 const after=await read();
 ok(after.chal!=='null'&&after.chal.indexOf('ch:'+id)>=0,'the press put the day on the record, under ch:'+id+': '+after.chal);
 ok(after.days===before.days+1,'wholeDays moved by one, '+before.days+' to '+after.days+' (the defect read no move)');
 ok(after.whole!==null&&(before.whole===null||after.whole>before.whole),'the Whole moved, '+before.whole+' to '+after.whole);
 /* 25 December, DECISIONS.md "Five levels": "The score does not move." A level is 13, 25, 38, 50 or 63 kept days
    (CHAL_RULES) and the points are still three, at 21, 42 and 63 (CHAL_PAY) */
 ok(Math.abs(after.cq-before.cq)<1e-9,'level one alone moves no CQ, '+before.cq.toFixed(4)+' to '+after.cq.toFixed(4));
 const track=id=>p.evaluate(id=>{const t=document.querySelector('#rit .r9-tile[data-id="c:'+id+'"]'); const L=t&&t.querySelector('.r9-trk');
  return L?{label:L.getAttribute('aria-label'), on:L.querySelectorAll('.r9-full').length, tip:!!L.getAttribute('data-tip')}:null;},id);
 const lv=await track(id);
 ok(lv&&/^1 of 5 levels kept/.test(lv.label)&&lv.on===1,'the tile wears level one of five: '+JSON.stringify(lv));
 ok(lv&&lv.tip,'and the track carries its meaning on hover and tap');
 ok(/Level 1 of 5\./.test(after.stat)&&!/Coherence up/.test(after.stat),'the status line names the level, and no point where none was paid: '+after.stat);
 /* the same press again today takes it off, and the level and point with it */
 await press();
 const back=await read();
 ok(back.days===before.days&&Math.abs(back.cq-before.cq)<1e-9,'pressed again it comes off: days '+back.days+', CQ '+back.cq.toFixed(4));
 /* AND THE RING STAYS CLOSED (ca-11): the level's receipt was written by the
    save that crossed it, so the day taken back took the point and not the
    level. The live level here is 0, so a track reading only the days draws none. */
 const lv2=(await track(id))||{};
 ok(lv2.on===1,'the level the press closed stays closed after the day is taken back: '+lv2.on);
 /* THE POINT IS NAMED ONLY WHEN THE FIGURE MOVED (the site audit). The
    coherence read is held still, the case of laws already at ten or a level
    a replaced rule paid, and the same crossing names its level and no point */
 await p.evaluate(()=>{window.__cqNow=achCqNow; achCqNow=()=>50;});
 await press();
 const still=await read();
 ok(/Level 1 of 5\./.test(still.stat)&&!/Coherence up/.test(still.stat),'a level climbed with no move in CQ names no point: '+still.stat);
 await press();
 await p.evaluate(()=>{achCqNow=window.__cqNow;});
 /* THE POINT, where it is paid now: one kept day short of CHAL_PAY's first, then the press, then the day taken back */
 const held=await p.evaluate(id=>{const r=CURP.practice.chal.find(x=>x.id==='ch:'+id), was=r?r.did.slice():[];
  const d=pracDay(Date.now()), n=CHAL_PAY[0]-1; CURP.practice.chal=CURP.practice.chal.filter(x=>x.id!=='ch:'+id);
  CURP.practice.chal.push({id:'ch:'+id, did:Array.from({length:n},(_,i)=>d-n+i)}); pSave(); ritRender(); return was;},id);
 await p.waitForTimeout(800);
 const p0=await read(); await press(); const p1=await read();
 ok(Math.abs(p1.cq-p0.cq-1)<1e-6,'the first paid day is one CQ point, '+p0.cq.toFixed(4)+' to '+p1.cq.toFixed(4));
 await press(); const p2=await read();
 ok(Math.abs(p2.cq-p0.cq)<1e-9,'and taken back it takes the point, '+p2.cq.toFixed(4));
 await p.evaluate(([id,was])=>{const r=CURP.practice.chal.find(x=>x.id==='ch:'+id); if(r)r.did=was; pSave(); ritRender();},[id,held]);
 /* a worked example: refused by name, nothing written */
 const ex=await p.evaluate(()=>{const e=PROFILES.length; const was=CURP;
  const r=(typeof ritChalMark==='function')?(()=>{const sw=S.who; S.who=1; const x=ritChalMark('cf:Fear'); S.who=sw; return x;})():null;
  return {r:r, chal:JSON.stringify((was.practice&&was.practice.chal)||null)};});
 ok(ex.r===false,'a record that is not the person\'s own is refused');
 /* a challenge done before this build, on the device, moves across once */
 const mv=await p.evaluate(()=>{
  const all=JSON.parse(STORE.get('atuned-ritual-more')||'{}'), d=pracDay(Date.now());
  all[CURP.id]=all[CURP.id]||{save:[],gone:[],said:[],did:[]}; all[CURP.id].did.push([d-1,'cf:Fear'],[d,'iq:3']);
  STORE.set('atuned-ritual-more',JSON.stringify(all));
  const m=ritMore();
  const dev=JSON.parse(STORE.get('atuned-ritual-more'))[CURP.id].did;
  return {rec:JSON.stringify(CURP.practice.chal||null), dev:JSON.stringify(dev), seen:m.did.some(x=>x[1]==='cf:Fear'&&x[0]===d-1)};});
 ok(/cf:Fear/.test(mv.rec)&&mv.seen,'a device day moved onto the record and is still read: '+mv.rec);
 ok(!/cf:Fear/.test(mv.dev)&&/iq:3/.test(mv.dev),'it left the device, and the week\'s law mark stayed there: '+mv.dev);
 /* A PAST CHALLENGE (the site audit): a row that is not a Compass station
    still counts into CQ, so it is drawn in the Challenges section with its
    days and a Stop, and Stop takes it and its days off the record */
 await p.evaluate(()=>{const d=pracDay(Date.now()), r=CURP.practice.chal.find(x=>x.id==='ch:cf:Fear');
  const n=CHAL_PAY[0]; r.did=Array.from({length:n},(_,i)=>d-n+i); pSave(); ritRender();});
 const pastN=await p.evaluate(()=>CHAL_PAY[0]);
 await p.waitForTimeout(600);
 const past=await p.evaluate(()=>{const b=document.querySelector('[data-act="r9-stop"][data-id="ch:cf:Fear"]'), row=b&&b.closest('.r9-row');
  return row?{txt:row.textContent, cls:row.className}:null;});
 ok(past&&/Past challenge/.test(past.txt)&&new RegExp(pastN+' days').test(past.txt)&&/Stop/.test(past.txt)&&past.cls==='r9-row','the old challenge is a Past challenge row, with its days and Stop, in the rows\' own look: '+JSON.stringify(past));
 const cqPast=await p.evaluate(()=>cqSum());
 await p.click('[data-act="r9-stop"][data-id="ch:cf:Fear"]'); await p.waitForTimeout(800);
 const stopped=await p.evaluate(()=>({rec:JSON.stringify(CURP.practice.chal||null), cq:cqSum(), row:!!document.querySelector('[data-act="r9-stop"]'),
  stat:(document.getElementById('status')||{}).textContent||''}));
 ok(!/cf:Fear/.test(stopped.rec)&&!stopped.row&&/Stopped\./.test(stopped.stat),'Stop took it and its days off the record and the row went: '+stopped.stat);
 ok(stopped.cq<cqPast,'and its coherence went with it, '+cqPast.toFixed(3)+' to '+stopped.cq.toFixed(3));
 /* 2. IMPRINTS, THE AVATAR SORT */
 const im=await p.evaluate(()=>{
  const text='I am terrified of being abandoned and I panic. I feel worthless and ashamed. My chest is tight and I go quiet.';
  ST_TEXT=text; ST_PARSED=parseStory(text); STV.typed=false;
  CURP.avatar=CURP.avatar||avatarBlank(); CURP.avatar.pairs=[]; CURP.avatar.tags={}; CURP.avatar.shedName=''; CURP.avatar.shedDescription='';
  const order=()=>stLaneModel().lanes.filter(l=>l.active).map(l=>l.key);
  /* no avatar marks: the sort is Weight, exactly */
  STV.sort=(ST_LISTEN||STV.typed)?'heard':(stAvatarPulls()?'avatar':'weight');
  const s0=STV.sort, w=order();
  /* tag the fetter of the LIGHTEST active lane at its own seat */
  const lanes=stLaneModel().lanes.filter(l=>l.active&&l.imps.length);
  const light=lanes[lanes.length-1], f=light.imps[0].fetter;
  let writes=0; const si=Storage.prototype.setItem; Storage.prototype.setItem=function(){writes++;return si.apply(this,arguments);};
  CURP.avatar.tags[light.key]={add:[f],off:[]};
  STV.sort=(ST_LISTEN||STV.typed)?'heard':(stAvatarPulls()?'avatar':'weight');
  const s1=STV.sort, a=order();
  Storage.prototype.setItem=si;
  CURP.avatar.tags={};
  return {s0,s1,w,a,light:light.key,f,writes,n:lanes.length};});
 ok(im.s0==='weight','with nothing on the avatar Imprints reads by Weight, as it did: '+im.s0);
 ok(im.n>=2,'the story fills at least two lanes: '+im.n);
 ok(im.s1==='avatar'&&im.a[0]===im.light,'with '+im.f+' tagged at '+im.light+', that lane goes first: '+im.a.join(' > ')+' (weight read '+im.w.join(' > ')+')');
 ok(JSON.stringify(im.a.filter(k=>k!==im.light))===JSON.stringify(im.w.filter(k=>k!==im.light)),'and every other lane keeps its weight order');
 ok(im.writes===0,'reading the sort wrote nothing to the browser store: '+im.writes);
 /* 3. THE MONTHLY LOOK, COMPLETE */
 const rv=await p.evaluate(async()=>{
  const av=CURP.avatar; av.built=true; av.status='active'; av.at=new Date(Date.now()-31*864e5).toISOString(); av.reviewedAt=null; pSave();
  setTab(TAB.INTAKE); renderAvatar(); await new Promise(r=>setTimeout(r,400));
  /* CHANGED 21 December (the rail is the tiles, Whole and the seven rows only, e66d882f3): the
     page no longer draws the who-the-avatar-is header (avIdHTML), so the review
     row is set into the page's host and bound by the page's own avBind, and the
     press is its own handler's. The row itself is still avIdHTML's. */
  const host=document.getElementById('avbody'), box=document.createElement('div'); box.id='avidtest'; box.innerHTML=avIdHTML(); host.appendChild(box);
  avBind(host,avState());
  const b=box.querySelector('[data-avrev="done"]'); const had=!!b&&!!box.querySelector('[data-avrev="same"]');
  if(b)b.click(); await new Promise(r=>setTimeout(r,400));
  box.remove(); const box2=document.createElement('div'); box2.innerHTML=avIdHTML(); host.appendChild(box2);
  return {had, status:CURP.avatar.status, due:avatarDue(CURP.avatar), again:!!box2.querySelector('[data-avrev="again"]'),
   say:(document.getElementById('status')||{}).textContent||''};});
 ok(rv.had,'a due look offers Complete beside Still true and I changed it');
 ok(rv.status==='archived'&&!rv.due,'Complete is saved and the look is no longer due: '+rv.status);
 ok(rv.again,'and the header offers Start again: '+rv.say);
 ok(!errs.length,'no page errors: '+JSON.stringify(errs.slice(0,3)));
 await b.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);})();
