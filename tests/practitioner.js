/* ============================================================
   THE PRACTITIONER PAGE, GATED. node tests/practitioner.js

   REBUILT, round [Phase 1], his ruling (CLAUDE.md quotes it verbatim):
   "Bring back the left rail, and move the clients there. The right rail is
   our system information window. In the centre, the person's body map."
   The three column layout this replaces (PR1 to PR4, round PT) fails every
   assertion below, which is checked once as the known bad case: a gate
   that cannot fail is not a gate, the rule tests/boot.js and tests/daily.js
   both already carry.

   CHANGED 25 December, the owner approved a new practitioner wireframe: the
   centre is the body alone, the rail is Summary with Edit rituals, a wheel,
   accountability, tick boxes and a many person view. Checks that contradict
   it are rewritten in place with a note; new ones are at the foot.

   Run from the repo root: NODE_PATH=<playwright install> node tests/practitioner.js
   ATUNED_FILE overrides the build under test, the same convention every
   other browser gate here uses (tests/collide.js, tests/design.js).
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
const CHROME=process.env.CHROME||require('playwright').chromium.executablePath();

const booted=async p=>{try{await p.waitForFunction(
 ()=>document.body.classList.contains('booted'),null,{timeout:12000});}
catch(e){/* reduced motion clears it synchronously; a miss is not a failure */}};

let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};

(async()=>{
const b=await chromium.launch({executablePath:CHROME});
require('./net.js').guardBrowser(b);
const p=await b.newPage({viewport:{width:1600,height:1000}});
await p.goto(FILE,{waitUntil:'load'}); await booted(p); await p.waitForTimeout(600);

/* ROUND RB: THE SWITCH IS IN THE MENU THE PROFILE BUTTON OPENS. His words:
   "the practitioner page is not present and nor is the practitioner toggle
   present under the user profile." Walked by pressing, never by calling
   pracSwitch. Known bad: the build before round RB fails the first check. */
console.log('=== the profile menu carries the practitioner switch and leads to the page ===');
const menuWalk=async pg=>pg.evaluate(async()=>{
 const wait=()=>new Promise(r=>setTimeout(r,200)), o={};
 const q=s=>document.querySelector(s);
 const doorShown=()=>{const e=q('#secbar .secb[data-sec="practitioner"]'); return !!e&&e.style.display!=='none';};
 q('#profbtn').click(); await wait();
 let sw=q('#profmenu [data-pmprac]');
 o.sw=!!sw; if(!sw)return o;
 const r=sw.getBoundingClientRect();
 o.inView=r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth; o.h=Math.round(r.height);
 o.off=sw.getAttribute('aria-checked')==='false'&&!q('#profmenu [data-pmclients]')&&!doorShown();
 sw.click(); await wait();
 sw=q('#profmenu [data-pmprac]');
 o.on=!!sw&&sw.getAttribute('aria-checked')==='true'&&pracOn()===true&&doorShown();
 o.menuOpen=!q('#profmenu').hidden;
 o.focus=document.activeElement===sw;
 o.status=(q('#status')||{}).textContent||'';
 o.device=devGet('practitioner')===true&&!(CURP.ui&&CURP.ui.practitioner);
 const cl=q('#profmenu [data-pmclients]'); o.clients=!!cl; if(!cl)return o;
 cl.click(); await wait();
 o.page=S.tab===TAB.PRACTITIONER&&q('#profmenu').hidden;
 /* THE INTRO PARAGRAPH IS GONE, round [Phase 1]: "For a coach or therapist
    who works with other people..." lived as visible prose over the list
    and this page's own column is the left rail now, with nothing printed
    above it that duplicates what the rail's own rows already say. */
 const lhost=q('#prlist');
 o.noIntro=!/coach or therapist/.test(document.body.textContent);
 /* THE CLIENTS HEADING AND ITS BUTTON, signed out, reads Sign in rather
    than Invite: Account, where the switch itself also lives, is one tap
    away through it. */
 o.headings=[].map.call(lhost.querySelectorAll('.pr-rail-h span:first-child'),x=>x.textContent);
 const signin=lhost.querySelector('[data-pr="signin"]');
 o.signin=!!signin&&/Sign in/.test(signin.textContent);
 o.sightN=pracSightList().length;
 /* and off again from the same menu: the door shuts and the person is
    taken off the page whose door just went */
 q('#profbtn').click(); await wait();
 q('#profmenu [data-pmprac]').click(); await wait();
 o.offAgain=pracOn()===false&&!doorShown()&&!q('#profmenu [data-pmclients]')&&S.tab!==TAB.PRACTITIONER;
 q('#profbtn').click(); await wait();
 return o;});
for(const [w,h] of [[1600,1000],[390,844]]){
 const pg=w===1600?p:await b.newPage({viewport:{width:w,height:h}});
 if(pg!==p){await pg.goto(FILE,{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(600);}
 const m=await menuWalk(pg);
 ok(m.sw,w+': the profile menu carries a Practitioner mode switch');
 ok(m.inView&&m.h>=44,w+': the switch is on screen when the menu opens and 44 tall, '+m.h+'px, in view '+m.inView);
 ok(m.off,w+': it starts off, with no Clients row and no door');
 ok(m.on&&m.menuOpen&&m.focus,w+': one press turns it on, opens the door, keeps the menu open and the focus on the switch');
 ok(/Practitioner mode is on/.test(m.status),w+': the status line says it landed, got "'+m.status+'"');
 ok(m.device,w+': written to this device, never to the profile');
 ok(m.clients&&m.page,w+': a Clients row appears under it and opens the practitioner page');
 ok(m.noIntro,w+': the old intro paragraph is gone from the page');
 /* CHANGED 25 December: the wireframe heads the list People, under the rail
    section already named Clients */
 ok(JSON.stringify(m.headings)==='["People","Examples"]',
  w+': the rail reads exactly People and Examples, no "Your" and no "Worked", got '+JSON.stringify(m.headings));
 ok(m.signin,w+': signed out, the Clients heading offers Sign in rather than an Invite button');
 ok(m.sightN===0,w+': the real client list is empty, got '+m.sightN);
 ok(m.offAgain,w+': off from the same menu shuts the door and leaves the page');
 if(pg!==p)await pg.close();}

/* the switch, as a device setting, the way a person actually reaches this
   page: turn it on, then press into the section the bar now shows */
await p.evaluate(()=>{pracSwitch(true); setTab(TAB.PRACTITIONER);});
await p.waitForTimeout(150);

/* CHANGED 25 December: the approved wireframe puts the coherence number in a
   circle on each row, with when a day was last kept under the name. It was a
   place word. */
console.log('=== the left rail lists real example people, by number and last practice ===');
const rows=await p.evaluate(()=>[].map.call(document.querySelectorAll('#prlist .pr-client[data-pri]'),
 b=>({i:+b.getAttribute('data-pri'),t:b.textContent,
  num:((b.querySelector('.pr-num')||{}).textContent||'').trim(),
  val:((b.querySelector('.pr-cst')||{}).textContent||'').trim()})));
ok(rows.length>=10,'at least ten example people listed, got '+rows.length);
ok(rows.every(r=>!/not built yet/i.test(r.t)),'no row reads "not built yet"');
ok(rows.some(r=>/Wren/.test(r.t)),'Wren is in the list');
ok(rows.every(r=>/^\d{1,3}$/.test(r.num)),'every row carries a coherence number, no percent sign, '+JSON.stringify(rows.map(r=>r.num)));
ok(rows.every(r=>/^(practiced (today|yesterday|\d+ days ago)|no practice in three weeks)$/.test(r.val)),
 'every row says when a day was last kept, off the record, '+JSON.stringify(rows.map(r=>r.val)));
ok(rows.every(r=>!/severe|moderate|mild|mastery|embodied|oscillating|contracted/i.test(r.val)),'no row prints a tier word');

console.log('\n=== opening a client fills the centre: a name and a real, computed body figure ===');
const wrenIdx=await p.evaluate(()=>PEOPLE.findIndex(x=>x.nm==='Wren'));
ok(wrenIdx>=0,'Wren exists in PEOPLE');
await p.evaluate(i=>document.querySelector('#prlist [data-pri="'+i+'"]').click(),wrenIdx);
await p.waitForTimeout(150);
const detail=await p.evaluate(()=>{
 /* CHANGED 25 December: nothing but the body sits in the centre, so the name
    and its hover are read off the head of the right rail */
 const h2=(document.querySelector('#prrail .pr-head .ins-nm')||document.createElement('i')),
  /* CHANGED 25 December: the figure is the Body page's own renderer in #prbody,
     not a drawing this page made */
  cv=document.querySelector('#prbody canvas#bmcv');
 return {h2:h2.textContent||'', tip:h2.getAttribute('data-tip')||'', /* the names and loads on the seven pills are the drawing's own */
  words:(function(){var c=document.getElementById('prac').cloneNode(true); c.querySelectorAll('#prbody,.pr-face').forEach(function(e){e.remove();});
   return c.textContent.trim();})(),
  cv:!!cv, cvW:cv?cv.width:0, cvH:cv?cv.height:0,
  pills:document.querySelectorAll('#prbody [data-bmseatp]').length,
  acgf:!!document.querySelector('#prac .ac-gf'), aclead:!!document.querySelector('#prac .ac-lead'),
  /* loaded carries k and b, never i (pracRead, ui/practitioner.js): the
     index is looked up the same way pracAddrIdx already does it */
  top:pracAddrIdx(pracRead(PEOPLE[PRAC_SEL]).loaded[0])};});
ok(detail.h2.indexOf('Wren')>=0,'the rail is headed Wren, got "'+detail.h2+'"');
ok(detail.words==='','nothing but the body sits in the centre, got "'+detail.words+'"');
/* ROLE AND AGE MOVED TO A HOVER, round [Phase 1]: the symbol-first rule.
   The old visible sentence, "Example person, not a client...", is gone
   from the printed page and reachable on the name itself instead. */
ok(/Example person, not a client/.test(detail.tip),'the old description sentence is still reachable, on a hover, got "'+detail.tip+'"');
ok(detail.cv&&detail.cvW>50&&detail.cvH>20,'a real canvas is drawn for the figure, '+detail.cvW+'x'+detail.cvH);
ok(detail.pills===7,'the figure carries the seven chakra pills, got '+detail.pills);
ok(!detail.acgf&&!detail.aclead,'no .ac-gf or .ac-lead remains on this page: the ring card and its prose are gone');

console.log('\n=== pressing the figure\'s heaviest place opens it, named, in Selection ===');
/* THE SAME CORRECTNESS BUG A DESIGN REVIEW ONCE CAUGHT, held as a gate: the
   row that opens must be the same address pracRead itself calls heaviest,
   never a different reading of the same figure. */
/* CHANGED 25 December: the points are painted on the renderer's canvas, so the
   press lands on the point's own place on the screen. Where two sit on one
   spot the heaviest of them answers */
const spot=async a=>p.evaluate(a=>{
 if(typeof BMG==='undefined'||!document.querySelector('#prbody canvas'))return null;
 const pl=(BMG.byId[a]||[])[0]; if(!pl)return null;
 const v=(pl.view==='back')?1:0, at=bmAt(pl,v), s=bmW2S(at[0]+bmVX(v),at[1]), r=BM.sv.getBoundingClientRect();
 return {x:r.left+s[0],y:r.top+s[1]};},a);
await p.waitForTimeout(600);
const where=await spot(detail.top);
if(where)await p.mouse.click(where.x,where.y);
/* CHANGED 25 December: a press on a part fans its points out on the dial, and
   the point is pressed there */
await p.waitForTimeout(1200);
const fanned=await p.evaluate(a=>{const D=typeof BodyDial!=='undefined'&&BodyDial.open&&BodyDial.live[BodyDial.open]; if(!D)return null;
 const i=D.items.filter(x=>x.id===a)[0], r=BM.sv.getBoundingClientRect(); return i?{x:r.left+i.x,y:r.top+i.y}:null;},detail.top);
if(fanned)await p.mouse.click(fanned.x,fanned.y);
ok(!!where,'the heaviest address has a point on the figure to press');
await p.waitForTimeout(150);
const drill=await p.evaluate(()=>{
 const b=document.getElementById('rdrill'), inner=b&&b.querySelector('[data-prdrill]');
 return {shown:b&&b.style.display==='block', named:inner?inner.getAttribute('data-prdrill'):null,
  nm:(b&&b.querySelector('.ad-nm')||{}).textContent||'', marked:!!document.querySelector('#prrail .pr-row.pr-sel')};});
const wantK=await p.evaluate(a=>BY[a].k,detail.top);
ok(drill.shown&&drill.named==='Wren',"the drill opens in Selection, named for Wren, got "+JSON.stringify(drill));
ok(drill.nm===wantK,'it names the same heaviest address pracRead reads, "'+drill.nm+'" vs "'+wantK+'"');
ok(drill.marked,'the pressed place is marked selected in the rail');

console.log('\n=== round QB: the client\'s analytics, now in What is running, every press answered in Selection ===');
/* the rail reads What is running, Selection and Notes, in that order, and
   the left rail carries Clients. THE LEFT COLUMN STARTS SHUT ON HIS OWN
   RULING (GO, ui/ui.js colFold: "the left starts shut"), the same default
   every other tab already keeps, so this page opens it with its own fold
   control first rather than assuming it arrives open. */
const rail=await p.evaluate(()=>{
 if(document.body.classList.contains('lshut'))document.getElementById('lopen').click(); /* CHANGED 22 December, owner ruling */
 const lc=document.getElementById('lcol'), rc=document.getElementById('rcol');
 var shown=[].filter.call(document.querySelectorAll('#rpanel>.lsec'),e=>getComputedStyle(e).display!=='none')
  .map(e=>e.getAttribute('data-sec'));
 var lshown=[].filter.call(document.querySelectorAll('#lpanel>.lsec'),e=>getComputedStyle(e).display!=='none')
  .map(e=>e.getAttribute('data-sec'));
 return {rails:[lc,rc].filter(c=>c&&c.offsetParent).map(c=>c.id).join(','), left:lshown.join(','), right:shown.join(',')};});
ok(rail.rails==='lcol,rcol','both rails stand at 1600, got '+rail.rails);
ok(rail.left==='prlist','the left rail, opened, shows only Clients, got '+rail.left);
/* and the client's own section above them, 29 November, the information rail:
   "the right practitioner rail will give information on that particular user" */
ok(rail.right==='client,prrun,sel,prnotes','the right rail shows the Client, What is running, Selection, Notes, got '+rail.right);
const dIdx=await p.evaluate(()=>PEOPLE.findIndex(x=>x.nm==='Diane'));
await p.evaluate(i=>document.querySelector('#prlist [data-pri="'+i+'"]').click(),dIdx);
await p.waitForTimeout(150);
/* THE CLIENT RAIL, 29 November (pracRail, ui/practitioner.js). It reads the
   summary the page reads and nothing wider: the 26 November ruling
   (DECISIONS.md) that a practitioner sees patterns and figures and never a
   story. Every story line on the client's record and on the practitioner's
   own is looked for in it, and none may be there. */
const cr=await p.evaluate(async()=>{var h=document.getElementById('prrail'), t=h?h.innerText:'', pp=PEOPLE[PRAC_SEL], R=pracEx(pp), snap=pracRead(pp);
 var lines=function(rec){return ((rec&&rec.story&&rec.story.entries)||[]).map(function(e){return String(e.text||'');}).filter(function(x){return x.length>12;});};
 /* an example's own words are its says line, the worked example's story; a
    record's are its story entries. Both are looked for. */
 var st=lines(PROF_BY[pp.nm]).concat(pp.says?[String(pp.says)]:[]), mine=lines(typeof CURP!=='undefined'?CURP:null);
 var leak=st.concat(mine).filter(function(x){return t.indexOf(x.slice(0,40))>=0;});
 var pats=R.loop.patterns.slice(0,LOOP_SHOW).map(function(x){return x.name;});
 var tips=[].every.call(h.querySelectorAll('.ich-k'),function(k){return !!k.getAttribute('data-tip');});
 var pr=h.querySelector('[data-prd^="pat:"]'); if(pr)pr.click();
 await new Promise(function(z){setTimeout(z,80);});
 var opened=!!document.querySelector('#rdrill [data-prdrill="Diane"]');
 pracDrillClear(); pracMark();
 return {name:/^Diane/.test(t.trim()), tier:t.indexOf(pracCap(pracTierWord(snap)))>=0, pats:pats.every(function(n){return t.indexOf(n)>=0;}),
  edit:h.querySelectorAll('[data-predit]').length, npats:pats.length, leak:leak.length, lines:st.length+mine.length, opened:opened, tips:tips,
  ins:getComputedStyle(document.querySelector('#rpanel .lsec[data-sec="you"]')).display};});
ok(cr.edit===1,'CLIENT RAIL: one Edit rituals button, got '+cr.edit);
ok(cr.name&&cr.tier&&cr.pats&&cr.npats>0,'CLIENT RAIL: it names the client, their tier and their patterns, read off the same summary the page reads, '+JSON.stringify(cr));
ok(cr.leak===0&&cr.lines>0,'CLIENT RAIL: no story line reaches it, the client\'s or the practitioner\'s own, '+cr.leak+' of '+cr.lines+' found');
ok(cr.ins==='none','CLIENT RAIL: the practitioner\'s own Insight and Chain stay off this page, got '+cr.ins);
ok(cr.opened,'CLIENT RAIL: a pattern pressed on it opens in Selection, named for the client');
ok(cr.tips,'CLIENT RAIL: every state word on it carries its meaning on hover and tap');
/* CHANGED 25 December: the What is running cards (four figures, plain words
   with unanswered and declined counts) are replaced by the wireframe's
   streak, kept, missed and three weeks of days. Unanswered and declined are
   on its Never list. */
const figs=await p.evaluate(()=>{var R=pracEx(PEOPLE[PRAC_SEL]);
 var st=R.days.map(d=>d.status), kept=st.filter(x=>x==='completed'||x==='partial').length,
  miss=st.filter(x=>x==='missed').length, run=0, due=st.filter(x=>x!=='none'&&x!=='scheduled');
 for(var i=due.length-1;i>=0&&(due[i]==='completed'||due[i]==='partial');i--)run++;
 var v=[].map.call(document.querySelectorAll('#prrun .pr-acct b'),b=>b.textContent);
 return {v:v, want:[String(run),String(kept),String(miss)], days:R.days.length,
  cells:document.querySelectorAll('#prrun .pr-day').length,
  say:(document.querySelector('#prrail .pr-say')||{}).textContent||''};});
ok(JSON.stringify(figs.v)===JSON.stringify(figs.want),'streak, kept and missed are counted off the record\'s own days, '+JSON.stringify(figs));
ok(figs.cells===figs.days&&figs.days===21,'one cell a day for the window, got '+figs.cells);
ok(/Diane has said yes to/.test(figs.say)&&/Practiced on \d+ days? in the last three weeks/.test(figs.say),'the plain words name what was said yes to and the days kept, got "'+figs.say+'"');
ok(!/%|\b\d+ ?\/ ?\d+\b|\bscore\b|waiting for an answer|turned down/i.test(figs.say),'the plain words print no percent, no score, nothing unanswered or declined');
/* every kind of press this page still exposes opens its own drill in
   Selection, named for the client. "seat:" has no element on the page any
   more since the ring card was deleted; its drill function stays reachable
   through pracOpen for a future caller and is not tested by a click here. */
const kinds=await p.evaluate(async()=>{
 var out={}, sel=[];
 ['day:','pat:','addr:'].forEach(k=>{var e=document.querySelector('[data-prd^="'+k+'"]'); if(e)sel.push(e.getAttribute('data-prd'));});
 for(const k of sel){
  var e=document.querySelector('[data-prd="'+k+'"]');
  if(!e){out[k]='MISSING'; continue;}
  e.dispatchEvent(new MouseEvent('click',{bubbles:true}));
  await new Promise(r=>setTimeout(r,40));
  var b=document.getElementById('rdrill');
  out[k]=(b.style.display==='block'&&!!b.querySelector('[data-prdrill="Diane"]')&&/^Diane, /.test((b.querySelector('.pm-eye')||{}).textContent||'')
   &&e.classList.contains('pr-sel'))?'ok':('BAD '+(b.textContent||'').slice(0,80));}
 return out;});
const kbad=Object.keys(kinds).filter(k=>kinds[k]!=='ok');
ok(Object.keys(kinds).length>=3&&kbad.length===0,'every remaining kind of press answers in Selection, named for the client and marked on the page, '+JSON.stringify(kbad.map(k=>k+' '+kinds[k])));
/* a press inside a drill opens the next drill: a day leads to its pattern */
const chain=await p.evaluate(async()=>{
 const d=document.querySelector('[data-prd^="day:"].st-completed'); if(!d)return 'no completed day on the record';
 d.click();
 await new Promise(r=>setTimeout(r,40));
 var inner=document.querySelector('#rdrill [data-prd^="pat:"]'); if(!inner)return 'no pattern row in the day drill';
 inner.click(); await new Promise(r=>setTimeout(r,40));
 return (document.querySelector('#rdrill .pm-eye')||{}).textContent||'';});
ok(/one pattern/.test(chain),'a day\'s drill leads to the pattern its practice aims at, got "'+chain+'"');
/* silent on an unread field: forced on a cached read, the centre says so
   and draws no figure or pressable rings */
const silent=await p.evaluate(()=>{var nm=PEOPLE[PRAC_SEL].nm, keep=PRAC_RCACHE[nm].unread;
 PRAC_RCACHE[nm].unread=true; renderPrac();
 var n=document.querySelectorAll('#prac [data-prd],#prrun [data-prd]').length;
 var said=/Nothing read yet/.test(document.getElementById('prac').textContent);
 PRAC_RCACHE[nm].unread=keep; renderPrac(); return {n:n, said:said};});
ok(silent.n===0&&silent.said,'an unread field draws no figure, day or pattern and says so');
/* leaving the page empties every host this page owns */
const left=await p.evaluate(()=>{var d=document.querySelector('#prrun [data-prd^="day:"]'); if(d)d.click();
 setTab(TAB.FIELD);
 var r={drill:document.getElementById('rdrill').innerHTML.length, prac:document.getElementById('prac').innerHTML.length,
  prlist:document.getElementById('prlist').innerHTML.length, prrun:document.getElementById('prrun').innerHTML.length,
  prnotes:document.getElementById('prnotes').innerHTML.length};
 setTab(TAB.PRACTITIONER); return r;});
ok(left.drill===0&&left.prac===0&&left.prlist===0&&left.prrun===0&&left.prnotes===0,
 'leaving the page empties every host it owns, got '+JSON.stringify(left));
/* OFFTAB, 29 November: the Clients section of the left rail is this page's
   own, and off it the empty header stood in the rail of every tab with no
   rule of its own for the left column (Field, Avatar, Summary, Intake). The
   rail is opened for the measurement, since a shut rail hides it anyway. */
const offTab=await p.evaluate(()=>{var shut=document.body.classList.contains('lshut'), seen=[];
 TABDEF.forEach(function(t){if(t.k===TAB.PRACTITIONER)return; setTab(t.k); document.body.classList.remove('lshut');
  var s=document.querySelector('[data-sec="prlist"]');
  if(s&&s.getBoundingClientRect().height>0&&getComputedStyle(s).display!=='none')seen.push(t.nm);});
 setTab(TAB.PRACTITIONER); if(shut)document.body.classList.add('lshut'); return seen;});
ok(offTab.length===0,'the Clients rail section shows on no other tab, seen on '+JSON.stringify(offTab));
await p.evaluate(i=>document.querySelector('#prlist [data-pri="'+i+'"]').click(),wrenIdx);
await p.waitForTimeout(150);

console.log('\n=== opening a client never repoints the rest of the app ===');
const youAfter=await p.evaluate(()=>({who:S.who,rec:S.rec,psel:document.getElementById('psel').value}));
ok(youAfter.who===0,'S.who is still 0, the practitioner\'s own field, got '+youAfter.who);
ok(youAfter.psel==='0','the header\'s own profile picker still reads the practitioner\'s own entry');

console.log('\n=== a real client: the picture fills the centre, and nothing but the picture sits in it (owner, 25 December) ===');
/* a signed in practitioner coming back, the Invite sheet never opened. The
   server is stood in for here; tests/praclive.js walks the real one. */
const back=await p.evaluate(async()=>{
 var keepSel=PRAC_SEL, keepS=window.authSession, keepC=window.authCall, now=Date.now(), css=document.getElementById('pl-css'); if(css)css.remove();
 var r=compute(), full=pracShareBuild(r,{body:true},null,[],[]), bare={sum:full.sum};
 var a={v:PRACSHARE_V,addrs:W.slice(0,8).map(function(n){return {k:n.k,b:n.b,sq:9};})};
 var s1={sum:JSON.parse(JSON.stringify(full.sum)),body:a}; s1.sum.unread=false; s1.sum.loaded=a.addrs;
 var s2={sum:JSON.parse(JSON.stringify(s1.sum))};
 var g=function(id,body){return {id:id,key:id.toUpperCase(),side:'prac',status:'active',sight:{summary:true,body:body,field:false},scope_v:1,created_at:now,accepted_at:now};};
 window.authSession=function(){return {token:'x'};};
 window.authCall=function(m,u){var b={}; if(/roster/.test(u))b={grants:[g('g1',true),g('g2',false)],invites:[]};
  else if(/g1.snapshot/.test(u))b={snapshot:s1,grant:g('g1',true)}; else if(/g2.snapshot/.test(u))b={snapshot:s2,grant:g('g2',false)};
  else if(/proposals/.test(u))b={proposals:[]}; return Promise.resolve({ok:true,status:200,body:b});};
 var w=function(ms){return new Promise(function(f){setTimeout(f,ms);});};
 await pracLiveRead(); renderPrac(); await w(200);
 var svg=document.querySelector('#prlist .pl-tg svg'), out={mark:svg?svg.getBoundingClientRect().width:-1};
 document.querySelector('[data-plo="g1"]').click(); await w(300);
 var c=document.getElementById('prac'), f=(c.querySelector('#prbody')||document.createElement('i')).getBoundingClientRect(), cr=c.getBoundingClientRect();
 out.tags=c.querySelectorAll('.pl-tg,.pr-conn').length; out.w=f.width; out.h=f.height; out.cw=cr.width; out.vh=innerHeight;
 out.rail=!!document.querySelector('#prrail [data-plconn]');
 document.querySelector('#prrail [data-plconn]').click(); await w(100);
 out.sheet=/What they share/.test(document.getElementById('sheet-card').innerText); sheetShut();
 document.querySelector('[data-plo="g2"]').click(); await w(300);
 out.seven=c.querySelectorAll('.pr-seven circle').length;
 out.named=a.addrs.filter(function(x){return document.querySelector('#right,#prrun')&&(document.getElementById('prrun').innerText+document.getElementById('prrail').innerText).indexOf(x.k)>=0;}).length;
 authForget(); out.left=document.querySelectorAll('[data-plo]').length; out.mem=PL.roster===null&&!Object.keys(PL.snap).length;
 window.authSession=keepS; window.authCall=keepC; PRAC_SEL=keepSel; PL.sel=null; renderPrac(); return out;});
ok(back.mark>0&&back.mark<=24,'the share marks on a client\'s row are small with Invite never opened, got '+back.mark);
ok(back.tags===0,'no share mark and no button in the centre, got '+back.tags);
ok(back.rail&&back.sheet,'the connection opens from the head of the right rail');
ok(back.w>=back.cw*.9||back.h>=(back.vh-210)*.97,'the body fills the centre, by width or by height: '+JSON.stringify([back.w,back.h,back.cw,back.vh]));
ok(back.seven===7,'Body off: the figure carries the seven points, got '+back.seven);
ok(back.named===0,'Body off: no place on the body is named, got '+back.named);
ok(back.left===0&&back.mem,'signing out takes the client list with it, got '+JSON.stringify([back.left,back.mem]));

console.log('\n=== a private note saves to this device and survives a reload ===');
/* Notes is a folded section by default, the right rail's last (shell/body.
   html), so its own header opens it before the form inside is reachable */
await p.evaluate(()=>{const s=document.querySelector('[data-sec="prnotes"]'); if(s&&!s.classList.contains('open'))s.querySelector('.lsec-hd').click();});
await p.waitForTimeout(150);
const noteText='gate note '+Date.now();
await p.fill('#prnotetxt',noteText);
await p.click('#prnotes #prnoteform button[type="submit"]');
await p.waitForTimeout(120);
let onPage=await p.evaluate(t=>!!document.querySelector('#prnotes .pr-note-item')&&
 document.querySelector('#prnotes').textContent.indexOf(t)>=0,noteText);
ok(onPage,'the note appears in Notes after saving');
const stored=await p.evaluate(()=>{
 try{var o=JSON.parse(localStorage.getItem('source.profiles.device')||'{}');
  return JSON.stringify((o.pracNotes&&o.pracNotes['ex:Wren'])||[]);}catch(e){return 'ERR';}});
ok(stored.indexOf(noteText)>=0,'the note is in this device\'s own store (localStorage), keyed by example, not the profile');
await p.reload({waitUntil:'load'}); await booted(p); await p.waitForTimeout(600);
await p.evaluate(()=>{pracSwitch(true); setTab(TAB.PRACTITIONER);});
await p.waitForTimeout(150);
await p.evaluate(i=>document.querySelector('#prlist [data-pri="'+i+'"]').click(),wrenIdx);
await p.waitForTimeout(150);
const afterReload=await p.evaluate(()=>document.getElementById('prnotes').textContent);
ok(afterReload.indexOf(noteText)>=0,'the note is still there after a reload');

console.log('\n=== "who has sight of me" on the person\'s own privacy page is honest and empty ===');
const priv=await p.evaluate(()=>{
 ACC_OPEN='privacy'; setTab(TAB.SETTINGS);
 var row=[].find.call(document.querySelectorAll('#settings .ac-row'),
  r=>/people who can see this record/i.test(r.textContent));
 return row?row.textContent:'ROW NOT FOUND';});
ok(/nobody/i.test(priv),'the sight row reads nobody by default, got "'+priv+'"');
ok(!/Wren|Derek|Sofia|Marcus|James|Angela/.test(priv),'no example name is fabricated into the sight row');

/* ---------- 25 December, the approved wireframe, slice 1 ---------- */
console.log('\n=== the wheel: Edit rituals, cards, press and drag, days, time, order, send ===');
await p.setViewportSize({width:1920,height:1080});
await p.evaluate(()=>{ACC_OPEN=null; setTab(TAB.PRACTITIONER);}); await p.waitForTimeout(300);
const run=async(name,fn)=>{try{await fn();}catch(e){ok(false,name+' did not run: '+String(e.message).split('\n')[0]);}};
const press=async sel=>{await p.click(sel,{timeout:2500}); await p.waitForTimeout(120);};
const openPerson=async nm=>{const i=await p.evaluate(n=>PEOPLE.findIndex(x=>x.nm===n),nm);
 await press('#prlist [data-pri="'+i+'"]');};
await run('wheel',async()=>{
 await openPerson('Ana');
 await press('[data-predit]');
 const w=await p.evaluate(()=>{const c=document.getElementById('prac');return {
  body:!!c.querySelector('#prbody'), wheel:!!c.querySelector('.pr-wheel'),
  hub:(c.querySelector('.pr-hub')||{}).innerText||'', empty:c.querySelectorAll('.pr-empt').length,
  secs:[...document.querySelectorAll('#rpanel>.lsec')].filter(e=>getComputedStyle(e).display!=='none').map(e=>e.getAttribute('data-sec')).join(),
  back:!!document.querySelector('[data-prback]'), rail:document.getElementById('prrail').innerText};});
 ok(!w.body&&w.wheel&&w.empty===8,'Edit rituals swaps the body for a wheel of eight empty places, '+JSON.stringify([w.body,w.wheel,w.empty]));
 ok(/^Ana\s+\d{1,3}$/.test(w.hub.trim()),'the middle carries the name and the number, got "'+w.hub+'"');
 ok(w.secs==='client'&&w.back&&/For Ana/.test(w.rail)&&/Nothing changes until Ana says yes\./.test(w.rail),'the rail is the editor alone, got '+w.secs);
 await press('[data-prkind="rit"]');
 const k=await p.evaluate(()=>[...document.querySelectorAll('[data-prcard]')].map(e=>e.getAttribute('data-prcard')));
 ok(k.length===5,'five cards then Show all, got '+k.length);
 await press('[data-prcard="'+k[0]+'"]');
 /* drag a second one onto the foot of the wheel */
 const from=await p.locator('[data-prcard="'+k[1]+'"]').boundingBox(), to=await p.locator('.pr-wheel').boundingBox();
 await p.mouse.move(from.x+40,from.y+20); await p.mouse.down();
 await p.mouse.move(to.x+to.width*0.7,to.y+to.height*0.8,{steps:12}); await p.mouse.up(); await p.waitForTimeout(150);
 const two=await p.evaluate(()=>({n:document.querySelectorAll('#prac button.pr-slot.pr-rit').length,
  off:document.querySelectorAll('[data-prcard][aria-disabled="true"]').length}));
 ok(two.n===2&&two.off===2,'a press and a drag each put one on the wheel and grey its card, '+JSON.stringify(two));
 /* keyboard adds, and four is the ceiling */
 await p.focus('[data-prcard="'+k[2]+'"]'); await p.keyboard.press('Enter'); await p.waitForTimeout(100);
 await press('[data-prcard="'+k[3]+'"]'); await press('[data-prcard="'+k[4]+'"]');
 ok(await p.evaluate(()=>document.querySelectorAll('#prac button.pr-slot.pr-rit').length)===4,'up to four rituals, a fifth is refused');
 await press('[data-prkind="rel"]');
 await p.evaluate(()=>document.querySelector('[data-prcard]:not([aria-disabled])').click());
 ok(await p.evaluate(()=>document.querySelectorAll('#prac button.pr-slot.pr-rel').length)===1,'releases go on the left');
 /* keyboard opens a thing on the wheel; days, time, order, Remove, Done */
 await p.focus('[data-prslot="rit,0"]'); await p.keyboard.press('Enter'); await p.waitForTimeout(120);
 const ed=await p.evaluate(()=>({t:document.getElementById('prrail').innerText,
  days:document.querySelectorAll('[data-priday]').length, times:document.querySelectorAll('[data-pritime]').length,
  mv:document.querySelectorAll('[data-prmv]').length, foc:document.activeElement.getAttribute('data-prslot')}));
 ok(ed.days===7&&ed.times===3&&ed.mv===2&&/Remove/.test(ed.t)&&/Done/.test(ed.t),'a pressed thing opens days, time, order, Remove and Done, '+JSON.stringify(ed));
 ok(ed.foc==='rit,0','the keyboard stays on the thing it pressed');
 const first=await p.evaluate(()=>document.querySelector('[data-prslot="rit,0"]').innerText);
 await press('[data-prmv="1"]');
 ok(await p.evaluate(()=>document.querySelector('[data-prslot="rit,1"]').innerText.slice(2))===first.slice(2),'Later moves it down the order');
 await press('[data-prrm]');
 ok(await p.evaluate(()=>document.querySelectorAll('#prac button.pr-slot.pr-rit').length)===3,'Remove takes it off');
 const foot=await p.evaluate(()=>({d:document.querySelectorAll('[data-prday]').length, t:!!document.querySelector('[data-prtime]'),
  m:!!document.getElementById('prmsg'), s:(document.querySelector('[data-prsend]')||{}).textContent}));
 ok(foot.d===7&&foot.t&&foot.m&&foot.s==='Send to Ana','days for all, time, a line and Send, '+JSON.stringify(foot));
 await press('[data-prsend]');
 ok(/Ana is a worked example, so nothing was sent/.test(await p.evaluate(()=>(document.getElementById('status')||{}).textContent||'')),
  'sending for an example says nothing was sent');
 /* Send was just pressed: its press motion (ui/pressfeel.js) draws it a hair small while it runs, so the
    measure waits for it to land */
 await p.waitForTimeout(700);
 const small=await p.evaluate(()=>{const bad=[];
  document.querySelectorAll('#prac button,#prrail button,#prrail select,#prrail textarea,#prlist button,#prlist .pr-tick:has(input),#prlist .pr-all').forEach(e=>{
   if(!e.offsetParent||e.closest('.pr-sort,.pl-tags,[inert]'))return; const r=e.getBoundingClientRect(); if(r.width<43.5||r.height<43.5)bad.push((e.className||e.tagName)+' '+Math.round(r.width)+'x'+Math.round(r.height));});
  const tiny=[]; document.querySelectorAll('#prac *,#prrail .pr-edit *').forEach(e=>{
   if(e.offsetParent&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&parseFloat(getComputedStyle(e).fontSize)<13)tiny.push(e.className||e.tagName);});
  return {bad:bad.slice(0,6),tiny:tiny.slice(0,6)};});
 ok(!small.bad.length,'every new control is 44 or more, '+JSON.stringify(small.bad));
 ok(!small.tiny.length,'no word on the wheel or in the editor is under 13px, '+JSON.stringify(small.tiny));
 const still=await p.evaluate(()=>{const e=document.querySelector('.pr-swap'), a=getComputedStyle(e);
  const was=a.animationName, fn=a.animationTimingFunction; document.body.classList.add('quiet');
  const q=getComputedStyle(e).animationName; document.body.classList.remove('quiet'); return {was,fn,q};});
 ok(still.was==='pr-in'&&/cubic-bezier\(0\.4, 0, 0\.2, 1\)/.test(still.fn)&&still.q==='none','the swap eases in and out, and is still under quiet, '+JSON.stringify(still));
 await press('[data-prback]');
 ok(await p.evaluate(()=>!!document.querySelector('#prbody canvas')&&!document.querySelector('.pr-wheel')),'Back to body returns to the body');
 await press('[data-predit]'); await openPerson('Derek');
 ok(await p.evaluate(()=>!!document.querySelector('#prbody canvas')&&!document.querySelector('.pr-wheel')),'landing on another client shows their body');});

console.log('\n=== many people: tick boxes, Select all, a row each ===');
await run('many',async()=>{
 const tick=async nm=>{const i=await p.evaluate(n=>PEOPLE.findIndex(x=>x.nm===n),nm); await press('#prlist [data-prtick="ex:'+i+'"]');};
 await tick('Diane');
 ok(await p.evaluate(()=>!document.querySelector('.pr-many')),'one tick keeps the one person view');
 await tick('James');
 const m=await p.evaluate(()=>({rows:[...document.querySelectorAll('.pr-many tbody tr')].map(r=>r.querySelector('th').firstChild.textContent),
  cells:document.querySelector('.pr-many tbody tr').querySelectorAll('td .pr-cell').length,
  cols:document.querySelectorAll('[data-prcol]').length, rail:document.getElementById('prrail').innerText,
  line:!!document.getElementById('prline'),
  fit:document.querySelector('.pr-trk').scrollWidth<=document.querySelector('.pr-trk').clientWidth+1}));
 ok(m.rows.length===2&&m.cols===21&&m.cells===21,'two ticked: a row each, three weeks, '+JSON.stringify([m.rows,m.cols,m.cells]));
 ok(m.fit,'the three weeks fit the centre at 1920');
 ok(/Could use a word/.test(m.rail)&&/missed the last two/.test(m.rail)&&/nothing taken on yet/.test(m.rail),'Could use a word names why');
 ok(/\d of 2/.test(m.rail)&&m.line,'the rail counts who practised this week, and examples carry the line to many');
 const col=await p.evaluate(()=>document.querySelectorAll('[data-prcol]')[3].getAttribute('data-prcol'));
 await press('[data-prcol="'+col+'"]');
 const d=await p.evaluate(k=>({pressed:document.querySelector('[data-prcol="'+k+'"]').getAttribute('aria-pressed'),
  head:document.getElementById('prrail').innerText.indexOf(pracDate(k))>=0}),col);
 ok(d.pressed==='true'&&d.head,'a pressed day names who did what that day, '+JSON.stringify(d));
 await press('#prlist [data-prall]');
 ok(await p.evaluate(()=>document.querySelectorAll('.pr-many tbody tr').length===pracRoster().length),'Select all ticks everyone');
 await press('#prrail [data-propen]');
 ok(await p.evaluate(()=>!document.querySelector('.pr-many')&&!!document.querySelector('#prbody canvas')&&!document.querySelector('[data-prtick]:checked')),
  'Open goes to that person\'s body');});

console.log('\n=== the rules: no percent, no Severe, nothing unanswered, never ordered by coherence ===');
await run('rules',async()=>{
 const r=await p.evaluate(async()=>{const bad={pct:[],severe:[],unans:[],tier:0};
  for(const i of pracRoster()){PRAC_SEL=i; renderPrac();
   /* CHANGED 25 December: the seven pills' loads are the Body drawing's own,
      as the approved wireframe shows them; coherence itself never takes one */
   const t=['prlist','prrail','prrun','prac'].map(id=>{const c=document.getElementById(id); 
    return c.querySelector('#prbody')?'':c.innerText;}).join('\n');
   if(/%/.test(t))bad.pct.push(PEOPLE[i].nm);
   if(/severe/i.test(t))bad.severe.push(PEOPLE[i].nm);
   if(pracRead(PEOPLE[i]).tier==='Severe')bad.tier++;
   const snap=pracRead(PEOPLE[i]), rec=pracexRead(PEOPLE[i],snap.top,new Date().toISOString());
   if(rec&&rec.loop.patterns.filter(x=>x.state!=='confirmed').some(x=>!rec.loop.patterns.some(y=>y.state==='confirmed'&&y.name===x.name)
     &&document.getElementById('prrail').innerText.indexOf('\n'+x.name+'\n')>=0))bad.unans.push(PEOPLE[i].nm);}
  PRAC_SORT='attn'; renderPrac();
  const order=pracSorted(), cq=order.map(i=>pracRead(PEOPLE[i]).cq);
  bad.byCq=cq.every((v,k)=>!k||v>=cq[k-1]);
  bad.first=order.slice(0,2).map(i=>PEOPLE[i].nm);
  return bad;});
 ok(!r.pct.length,'no percent sign anywhere on the page, '+JSON.stringify(r.pct));
 ok(!r.severe.length&&r.tier>0,'the word Severe prints nowhere, with '+r.tier+' people in that band, '+JSON.stringify(r.severe));
 ok(!r.unans.length,'no unanswered or declined pattern is shown, '+JSON.stringify(r.unans));
 ok(!r.byCq,'Attention does not order people by coherence, first '+JSON.stringify(r.first));});

/* ---------- 25 December, the hero and today ---------- */
console.log('\n=== the centre is the Body page\'s own drawing, for that client ===');
await p.setViewportSize({width:1920,height:1080});
await p.evaluate(()=>{ACC_OPEN=null; setTab(TAB.PRACTITIONER); renderPrac();}); await p.waitForTimeout(500);
await run('hero',async()=>{
 const own=await p.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Sofia')); compute();
  return {who:S.who, sq:JSON.stringify(W.concat(FIELD).map(n=>[n.sq,n.jq,n.pole,n.open,n.held,n.rep])),
   st:JSON.stringify([S.dom,S.a1,S.a2,S.doms,S.arcs,S.roots,S.charge,S.replace,S.law,S.addr,S.rec]), rec:JSON.stringify(CURP), cq:compute().CQ};});
 await p.evaluate(()=>{setTab(TAB.PRACTITIONER);}); await p.waitForTimeout(400);
 await openPerson('Ana'); await p.waitForTimeout(900);
 const h=await p.evaluate(()=>{const host=document.getElementById('prbody'), cv=host&&host.querySelector('canvas#bmcv');
  const vis=sel=>[...document.querySelectorAll(sel)].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden').length;
  let lit=0; if(cv){const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;
   for(let i=0;i<d.length;i+=4*97)if(d[i+3]>200&&Math.max(d[i],d[i+1],d[i+2])>150)lit++;}
  const c=document.getElementById('prac').getBoundingClientRect(), r=host?host.getBoundingClientRect():{width:0,height:0};
  return {own:!!host&&typeof BM!=='undefined'&&BM.host===host&&!!BM.raf, lit, fill:[r.width/c.width, r.height/c.height],
   pills:vis('#prbody [data-bmseatp]'), chrome:vis('#prbody .bm-fit,#prbody .bm-top,#prac [data-bmov],#prac [data-bmpart],#lpanel [data-bmov]'),
   heart:(document.querySelector('#prbody [data-bmseatp="heart"] .bm-spv')||{}).textContent||'',
   twin:typeof BM!=='undefined'&&!BM.one};});
 ok(h.own&&h.lit>40,'the Body page\'s renderer draws into the centre and its loop runs, '+JSON.stringify([h.own,h.lit]));
 ok(h.fill[0]>.98&&h.fill[1]>.97,'it fills the whole centre column, '+JSON.stringify(h.fill));
 ok(h.twin&&h.pills===7&&!h.chrome,'front and back with the seven pills, and no overlay rail, part buttons or zoom, '+JSON.stringify([h.twin,h.pills,h.chrome]));
 const want=await p.evaluate(()=>{var v; if(typeof pracWith!=='function')return 'no reader'; pracWith(PEOPLE.find(x=>x.nm==='Ana'),function(r){v=pct('weight',r.seats.find(s=>s.seat==='Heart').weight*10);}); return v+'%';});
 ok(h.heart===want,'the Heart pill carries Ana\'s own load, '+h.heart+' against '+want);
 const at=await p.evaluate(()=>{if(typeof PB==='undefined'||!PB)return null; const i=pracRead(PEOPLE[PRAC_SEL]).top[0], pl=BMG.byId[i][0], v=pl.view==='back'?1:0, a=bmAt(pl,v), s=bmW2S(a[0]+bmVX(v),a[1]),
   r=BM.sv.getBoundingClientRect(); return {x:r.left+s[0],y:r.top+s[1],ids:pl.ids.map(k=>BY[k].n||BY[k].k)};});
 if(at){await p.mouse.move(at.x,at.y); await p.waitForTimeout(350);}
 const tip=await p.evaluate(()=>{const t=document.querySelector('#tip,.tip,[role=tooltip]'); return t&&t.getClientRects().length?t.innerText:'';});
 ok(!!at&&at.ids.some(n=>tip.indexOf(n)>=0),'pointing at a point names it, got "'+tip.replace(/\n/g,' ')+'"');
 const after=await p.evaluate(()=>({who:S.who, sq:JSON.stringify(W.concat(FIELD).map(n=>[n.sq,n.jq,n.pole,n.open,n.held,n.rep])),
   st:JSON.stringify([S.dom,S.a1,S.a2,S.doms,S.arcs,S.roots,S.charge,S.replace,S.law,S.addr,S.rec]), rec:JSON.stringify(CURP)}));
 ok(!!at&&after.who===own.who&&after.sq===own.sq&&after.st===own.st&&after.rec===own.rec,
  'reading and drawing a client leaves the signed in person\'s own record and numbers untouched, '+JSON.stringify([after.sq===own.sq,after.st===own.st,after.rec===own.rec]));
 /* round trip: the Body page after it, and back */
 await p.evaluate(()=>{setTab(TAB.ENERGY);}); await p.waitForTimeout(1200);
 const body=await p.evaluate(()=>({host:BM.host&&BM.host.id, raf:!!BM.raf, cv:!!document.querySelector('#emap canvas#bmcv'),
   one:document.querySelectorAll('#bmcv').length, left:document.querySelectorAll('#prbody canvas').length, cq:BM.r&&BM.r.CQ,
   on:!!BM.ov.on.addr, inert:!!(BM.well&&BM.well.hasAttribute('inert'))}));
 ok(body.host==='emap'&&body.raf&&body.cv&&body.one===1&&!body.left&&!body.inert,'the Body page takes its renderer back whole, '+JSON.stringify(body));
 ok(body.cq===own.cq&&at,'and draws the signed in person, not the client, '+body.cq+' against '+own.cq);
 await p.evaluate(()=>{setTab(TAB.PRACTITIONER);}); await p.waitForTimeout(800);
 ok(await p.evaluate(()=>!!document.querySelector('#prbody canvas')&&BM.host.id==='prbody'&&!!BM.raf),'and the client\'s body is drawn again on the way back');});

console.log('\n=== on the page\'s white, the same renderer, and the press dial ===');
await run('paper',async()=>{
 await p.evaluate(()=>{ACC_OPEN=null; setTab(TAB.PRACTITIONER); renderPrac();}); await openPerson('Ana'); await p.waitForTimeout(1200);
 const k=await p.evaluate(()=>{const h=document.getElementById('prbody'), cv=h.querySelector('canvas#bmcv');
  const lum=c=>{const m=String(c).match(/[\d.]+/g).slice(0,3).map(Number).map(v=>{v/=255; return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);}); return .2126*m[0]+.7152*m[1]+.0722*m[2];};
  const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data; let black=0, ink=0;
  for(let i=0;i<d.length;i+=4){if(d[i+3]>200){ink++; if(Math.max(d[i],d[i+1],d[i+2])<40)black++;}}
  return {ground:lum(getComputedStyle(h).backgroundColor), words:[...h.querySelectorAll('.bm-spn,.bm-spv')].map(e=>1.05/(lum(getComputedStyle(e).color)+.05)),
   seats:typeof pbSeats==='function'?pbSeats().map(x=>1.05/(lum('rgb('+x.c.join(',')+')')+.05)):[], black:black/(ink||1),
   line:getComputedStyle(h.querySelector('.pm-vec path')).stroke};});
 ok(k.ground>.85&&k.words.length>=7&&Math.min(...k.words)>=4.5,'a white ground, and the seven pills\' words read in ink, '+JSON.stringify([+k.ground.toFixed(2),+Math.min(...k.words).toFixed(1)]));
 ok(k.seats.length===7&&Math.min(...k.seats)>=3&&k.black<.01,'every seat tone reads at 3 to 1 or better and no dark pit is painted, '+JSON.stringify([k.seats.map(x=>+x.toFixed(1)),+k.black.toFixed(4)]));
 const at=await p.evaluate(()=>{const g=BMG.reg.filter(r=>r.v===0&&/Chest/.test(r.nm))[0], s=bmW2S((g.box[0]+g.box[2])/2-3,(g.box[1]+g.box[3])/2,0), r=BM.sv.getBoundingClientRect(); return {x:r.left+s[0],y:r.top+s[1]};});
 await p.mouse.click(at.x,at.y); await p.waitForTimeout(1200);
 const d=await p.evaluate(()=>{const D=typeof BodyDial!=='undefined'&&BodyDial.open&&BodyDial.live[BodyDial.open]; if(!D||BM.host.id!=='prbody')return null;
  const i=D.items.filter(x=>x.kind==='dot')[0], r=BM.sv.getBoundingClientRect(); return {x:r.left+i.x,y:r.top+i.y,n:D.items.length,id:i.id,name:i.name,
   shown:!!BodyDial.cv&&BodyDial.cv.isConnected&&!!BodyDial.cv.getContext('2d').pbPaper};});
 ok(!!d&&d.n>3&&d.shown,'pressing a part of a client\'s body fans its points out, on paper, '+JSON.stringify(d&&[d.n,d.shown]));
 if(d){await p.mouse.move(d.x,d.y); await p.waitForTimeout(500);}
 const hub=await p.evaluate(()=>typeof BodyDial!=='undefined'&&BodyDial.pill&&BodyDial.pill.text);
 ok(!!d&&hub===d.name,'pointing at a fanned point names it, '+hub);
 if(d){await p.mouse.click(d.x,d.y); await p.waitForTimeout(500);}
 const dr=await p.evaluate(()=>{const b=document.querySelector('#rdrill [data-prdrill]'); return b?b.parentNode.innerText:'';});
 ok(!!d&&dr.indexOf(d.name)>=0,'pressing it opens the practitioner\'s own drill for that address');
 await p.keyboard.press('Escape'); await p.waitForTimeout(900);
 ok(await p.evaluate(()=>typeof BodyDial!=='undefined'&&!BodyDial.open),'Escape puts the dial away');});

await run('same Body',async()=>{
 const ctx=await b.newContext({viewport:{width:1600,height:1000}, reducedMotion:'reduce'}), q=await ctx.newPage();
 await q.clock.setFixedTime(new Date('2026-03-10T12:00:00Z'));
 await q.goto(FILE,{waitUntil:'load'}); await q.waitForTimeout(3500);
 await q.evaluate(()=>{try{loginClose(); loginEnter();}catch(e){} pracSwitch(true); document.body.classList.add('quiet');});
 const shot=async()=>{await q.evaluate(()=>setTab(TAB.ENERGY)); await q.waitForTimeout(3000); await q.mouse.move(2,998);
  return q.evaluate(()=>({cv:BM.cv.toDataURL(), own:['fillStyle','strokeStyle','createRadialGradient'].filter(k=>BM.ctx.hasOwnProperty(k)).length, host:BM.host.id}));};
 const one=await shot();
 await q.evaluate(()=>setTab(TAB.PRACTITIONER)); await q.waitForTimeout(500);
 await q.evaluate(()=>{PRAC_SEL=PEOPLE.findIndex(x=>x.nm==='Ana'); renderPrac();}); await q.waitForTimeout(1500);
 const went=await q.evaluate(()=>!!document.querySelector('#prbody.pr-paper canvas'));
 const two=await shot(); await ctx.close();
 ok(went&&two.host==='emap'&&two.own===0&&one.cv===two.cv,'the Body page is pixel for pixel what it was before a client\'s body was drawn, '+JSON.stringify([went,two.own,one.cv===two.cv,one.cv.length]));});

console.log('\n=== the tiles stand apart and stay inside the panel ===');
await run('tiles',async()=>{
 const measure=(sel,ref)=>p.evaluate(([sel,ref])=>{const all=[...document.querySelectorAll(sel)]; if(all.length<7)return null;
  const box=e=>{const r=e.getBoundingClientRect(), i=parseFloat(getComputedStyle(e,'::before').left)||0; return {l:r.left+i,r:r.right-i,w:r.width,h:r.height};};
  const a=all.slice(0,7).map(box), words=document.querySelector(ref).getBoundingClientRect();
  return {gap:Math.min(...a.slice(1).map((x,k)=>x.l-a[k].r)), over:Math.max(words.left-a[0].l, a[6].r-words.right), tap:Math.min(...a.map(x=>Math.min(x.w,x.h)))};},[sel,ref]);
 await openPerson('Ana');
 const d=await measure('#prrun .pr-day','#prrail .pr-head');
 ok(d&&d.gap>=4&&d.over<=1&&d.tap>=43.5,'the three weeks: a gap between tiles, none past the words\' edge, 44 targets, '+JSON.stringify(d));
 await press('[data-predit]');
 const w=await measure('[data-prday]','#prrail .pr-h');
 ok(w&&w.gap>=4&&w.over<=1&&w.tap>=43.5,'the seven day buttons likewise, '+JSON.stringify(w));
 await press('[data-prback]');});

console.log('\n=== the three weeks end today, where the local date and UTC\'s differ too ===');
for(const z of [['Pacific/Auckland','2026-03-10T20:00:00Z','2026-03-11'],['Pacific/Honolulu','2026-03-10T05:00:00Z','2026-03-09'],['UTC','2026-03-10T00:30:00Z','2026-03-10']]){
 await run('today '+z[0],async()=>{
  const ctx=await b.newContext({timezoneId:z[0], viewport:{width:1600,height:1000}}), q=await ctx.newPage();
  await q.clock.setFixedTime(new Date(z[1]));
  await q.goto(FILE,{waitUntil:'load'}); await q.waitForTimeout(3500);
  const t=await q.evaluate(()=>{try{loginClose(); loginEnter();}catch(e){} pracSwitch(true); setTab(TAB.PRACTITIONER);
   PRAC_SEL=PEOPLE.findIndex(x=>x.nm==='Ana'); renderPrac();
   const R=pracEx(PEOPLE[PRAC_SEL]), ana=R.days[R.days.length-1];
   PRAC_SEL=PEOPLE.findIndex(x=>x.nm==='Diane'); renderPrac();
   const cells=[...document.querySelectorAll('#prrun .pr-day')], last=cells[cells.length-1];
   const D=pracEx(PEOPLE[PRAC_SEL]);
   /* the client's own side, what a live connection publishes */
   const mine=plDaysFor(CURP);
   return {ex:ana.day, n:R.days.length, st:D.days[D.days.length-1].status, num:last.textContent, cls:last.className,
    live:mine[mine.length-1].day, since:pracSinceWord(pracPerson('ex:'+PEOPLE.findIndex(x=>x.nm==='Ana')))};});
  await ctx.close();
  ok(t.ex===z[2]&&t.n===21&&t.num===String(+z[2].slice(8)),z[0]+': the last of 21 days is today, '+JSON.stringify(t));
  ok(t.live===z[2],z[0]+': a real client\'s published days end today too, got '+t.live);
  ok(t.st==='scheduled'&&/st-scheduled/.test(t.cls)&&t.since==='practiced today',z[0]+': today shows its own mark, not marked yet where there is none, '+JSON.stringify([t.st,t.since]));});}

console.log('\n=== slice 2: notes, groups, a set time and drafts, on worked examples, on this device ===');
await run('slice 2 examples',async()=>{
 const ctx=await b.newContext({viewport:{width:1600,height:1000}}), q=await ctx.newPage(); const errs=[]; q.on('pageerror',e=>errs.push(String(e)));
 const boot=async()=>{await q.waitForTimeout(3500); await q.evaluate(()=>{try{loginClose(); loginEnter();}catch(e){} pracSwitch(true); setTab(TAB.PRACTITIONER);
  if(document.body.classList.contains('lshut'))document.getElementById('lopen').click();});
  await q.waitForTimeout(500);};
 await q.goto(FILE,{waitUntil:'load'}); await boot();
 const hit=async sel=>{await q.click(sel,{timeout:3000}); await q.waitForTimeout(200);};
 const ix=n=>q.evaluate(n=>PEOPLE.findIndex(x=>x.nm===n),n);
 const ana=await ix('Ana'), derek=await ix('Derek'), sofia=await ix('Sofia');
 await hit('[data-pri="'+ana+'"]');
 await q.evaluate(()=>{const s=document.querySelector('[data-sec="prnotes"]'); if(s&&!s.classList.contains('open'))s.querySelector('.lsec-hd').click();});
 await q.fill('#prnotetxt','Mine only.'); await hit('#prnoteform button[type=submit]');
 await hit('[data-pcnv="shared"]'); await q.fill('#prnotetxt','For Ana.'); await hit('#prnoteform button[type=submit]');
 const list=()=>q.evaluate(()=>[...document.querySelectorAll('#prnotes .pr-note-item')].map(e=>e.innerText.replace(/\s+/g,' ')).join('|'));
 const sh=await list(); await hit('[data-pcnv="me"]'); const me=await list();
 ok(/For Ana/.test(sh)&&!/Mine only/.test(sh)&&/Mine only/.test(me)&&!/For Ana/.test(me),'an example keeps Only me and Shared apart: '+me+' / '+sh);
 await hit('[data-pcndel]');
 ok(await list()==='','and a note can be deleted');
 /* a group and a time */
 await hit('[data-prtick="ex:'+ana+'"]'); await hit('[data-prtick="ex:'+derek+'"]');
 await q.fill('#pcgname','Thursday circle'); await hit('#pcgform button');
 await hit('[data-pri="'+sofia+'"]'); await hit('[data-pcg]');
 const g=await q.evaluate(()=>({row:document.querySelector('[data-pcg]').innerText.replace(/\s+/g,' '), rows:[...document.querySelectorAll('.pr-many tbody th')].map(e=>e.firstChild.textContent).join()}));
 const look=()=>q.evaluate(()=>{const s=document.querySelector('.stage')||document.getElementById('prac').parentElement, c=getComputedStyle(s);
  return {bg:getComputedStyle(document.getElementById('prac')).backgroundColor, frame:c.borderTopWidth+' '+c.borderTopColor,
   rows:[...document.querySelectorAll('.pr-trk tbody tr')].map(tr=>new Set([...tr.querySelectorAll('.pr-cell')].map(e=>Math.round(e.getBoundingClientRect().top))).size),
   key:new Set([...document.querySelectorAll('.pr-key>span')].map(e=>Math.round(e.querySelector('i').getBoundingClientRect().top-e.getBoundingClientRect().top))).size,
   none:document.querySelectorAll('.pr-trk .st-none').length, other:document.querySelectorAll('.pr-trk .pr-cell:not(.st-none)').length};});
 const white=await look();
 await q.evaluate(()=>{PRAC_TICK={}; const k=PC_GROUP; PC_GROUP=null; PRAC_SEL=PEOPLE.findIndex(x=>x.nm==='Ana'); renderPrac(); window.__g=k;});
 await q.waitForTimeout(600);
 const one=await q.evaluate(()=>({bg:getComputedStyle(document.getElementById('prbody')).backgroundColor, frame:(c=>c.borderTopWidth+' '+c.borderTopColor)(getComputedStyle(document.querySelector('.stage')||document.getElementById('prac').parentElement))}));
 await hit('[data-pcg]');
 ok(white.bg==='rgb(255, 255, 255)'&&white.bg===one.bg&&white.frame===one.frame&&white.frame.indexOf('1px')===0,'the group centre is the same white and hairline as the person\'s page: '+JSON.stringify([white.bg,white.frame,one]));
 ok(white.none>0&&white.other>0&&white.rows.every(n=>n===1)&&white.key===1,'nothing planned sits level with every other day, and in the legend: '+JSON.stringify(white));
 ok(/Thursday circle/.test(g.row)&&/example/.test(g.row)&&g.rows.split(',').sort().join()==='Ana,Derek','a group of examples is kept under People and opens the many view for its people: '+JSON.stringify(g));
 await hit('[data-prtick="ex:'+sofia+'"]'); await hit('[data-pcgkeep]');
 ok(await q.evaluate(()=>/3/.test(document.querySelector('[data-pcg] .pr-num').textContent)),'it can be changed to the three now ticked');
 await q.fill('#pctitle','Evening breath'); await q.selectOption('#pcstep','box'); await hit('#pctform button[type=submit]');
 const card=await q.evaluate(()=>(document.querySelector('#prrail .pc-card')||{}).innerText||'');
 const said=await q.evaluate(()=>{const s=pcStore().sessions[0]; return {want:new Date(s.at).toLocaleString(undefined,Object.assign({weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'},
  /* pracDate adds the year to a day in another year, so this failed on the
     last days of December */
  new Date(s.at).getFullYear()!==new Date().getFullYear()?{year:'numeric'}:{})),
  de:(()=>{const a=Date.prototype.toLocaleString; Date.prototype.toLocaleString=function(l,o){return a.call(this,l||'de-DE',o);}; const t=pracDate(s.at,true); Date.prototype.toLocaleString=a; return t;})()};});
 ok(card.indexOf(said.want)>=0&&/19:00/.test(said.de)&&!/PM/.test(said.de),'the time is written the device\'s own way, its order and clock: '+JSON.stringify(said));
 ok(/Evening breath/.test(card)&&/Box Breathing/i.test(card)&&/example/.test(card)&&(card.match(/No answer yet/g)||[]).length===3,'a time set on this device, marked as an example, with no invented answer: '+card.replace(/\s+/g,' '));
 await q.reload({waitUntil:'load'}); await boot(); await hit('[data-pcg]');
 ok(await q.evaluate(()=>!!document.querySelector('#prrail .pc-card')),'the group and the time are still there after a reload');
 await q.setViewportSize({width:390,height:844}); await q.waitForTimeout(800);
 const phone=await q.evaluate(()=>{const all=[...document.querySelectorAll('#prrail input,#prrail select,#prrail button,#prrail textarea,[data-pcg]')].filter(e=>e.getClientRects().length).map(e=>e.getBoundingClientRect());
  return {n:all.length, small:all.filter(r=>r.height<43.5||r.width<43.5).length, out:all.filter(r=>r.right>390.5||r.left<0).length};});
 ok(phone.n>6&&!phone.small&&!phone.out,'at 390 every press is 44 px and on the screen: '+JSON.stringify(phone));
 const pw=await look();
 ok(pw.bg==='rgb(255, 255, 255)'&&pw.frame.indexOf('1px')===0&&pw.rows.every(n=>n===1)&&pw.key===1,'white, framed and level at 390 too: '+JSON.stringify(pw));
 await q.setViewportSize({width:1600,height:1000}); await q.waitForTimeout(800);
 await hit('[data-pccancel]');
 ok(await q.evaluate(()=>!document.querySelector('[data-pccancel]')),'a time can be cancelled');
 await hit('[data-pcgdel]'); await hit('[data-pcgdel]');
 ok(await q.evaluate(()=>!document.querySelector('[data-pcg]')),'and the group deleted, on the second press');
 /* drafts */
 await hit('[data-pri="'+ana+'"]'); await hit('[data-predit]'); await hit('[data-prkind="rel"]'); await hit('[data-prmore]'); await hit('[data-prcard="Heart"]'); await hit('[data-prkind="rit"]'); await hit('[data-prcard]:not([aria-disabled])');
 await q.fill('#prmsg','Hand on the chest.'); await q.waitForTimeout(200);
 const before=await q.evaluate(()=>[...document.querySelectorAll('#prac button.pr-slot')].map(e=>e.getAttribute('aria-label')).join());
 await q.reload({waitUntil:'load'}); await boot(); await hit('[data-pri="'+ana+'"]'); await hit('[data-predit]');
 const after=await q.evaluate(()=>({w:[...document.querySelectorAll('#prac button.pr-slot')].map(e=>e.getAttribute('aria-label')).join(), m:(document.getElementById('prmsg')||{}).value}));
 ok(before.split(',').length===2&&after.w===before&&after.m==='Hand on the chest.','what is on the wheel survives a reload: '+JSON.stringify(after));
 ok(!errs.length,'no page errors '+errs.join(' ').slice(0,200));
 /* the server without a route: signed in, one real client, each answer in turn */
 for(const [name,answer] of [['404',{ok:false,status:404,body:{error:'no such route'}}],['501',{ok:false,status:501,body:{error:'not built'}}],['there',null]]){
  const r=await q.evaluate(async answer=>{
   const sight={summary:true,body:false,field:false};
   const grant=n=>({id:'grt_'+n,key:n.toUpperCase(),status:'active',side:'prac',sight,scope_v:1,accepted_at:Date.now(),created_at:Date.now(),summary:null});
   authSession=()=>({token:'t'});
   authCall=async(m,p)=>{
    if(p==='/v1/prac/roster')return {ok:true,status:200,body:{grants:[grant('aaa111'),grant('bbb222')],invites:[]}};
    if(/snapshot$/.test(p))return {ok:true,status:200,body:{grant:grant('aaa111'),snapshot:null}};
    if(/proposals$/.test(p))return {ok:true,status:200,body:{proposals:[]}};
    if(answer)return answer;
    if(/groups$/.test(p))return {ok:true,status:200,body:{groups:[]}};
    if(/sessions$/.test(p))return {ok:true,status:200,body:{sessions:[]}};
    if(/notes$/.test(p))return {ok:true,status:200,body:{notes:[]}};
    return {ok:false,status:404,body:{error:'no such route'}};};
   pracDeskReset(); PRAC_SEL=null; PL.sel=null; PC.has.notes=true; PC.notes={}; await pracLiveRead(); await plOpen('grt_aaa111');
   await new Promise(r=>setTimeout(r,400));
   const notes=document.querySelectorAll('[data-pcnv]').length;
   PRAC_EDIT=true; PRAC_KIND='rit'; renderPrac();
   const wheel={rel:document.querySelectorAll('[data-prkind]').length, time:!!document.querySelector('[data-prtime]')};
   pracDeskReset(); PRAC_TICK={'g:grt_aaa111':true,'g:grt_bbb222':true}; renderPrac();
   const many={line:!!document.getElementById('prline'), time:!!document.getElementById('pctform'), group:!!document.getElementById('pcgform')};
   PRAC_TICK={}; renderPrac();
   return {notes,wheel,many,err:/no such route|not built|switched on/i.test(document.getElementById('prrail').innerText)};},answer);
  const on=!answer;
  ok((r.notes===2)===on&&(r.wheel.rel===2)===on&&r.wheel.time===on&&r.many.line===on&&r.many.time===on&&r.many.group===on&&!r.err,
   on?'where the server answers, the controls are offered: '+JSON.stringify(r):name+': no Shared, no release order, time, line or group, and no error: '+JSON.stringify(r));}
 await ctx.close();});

console.log('\n=== '+PASS+' passed, '+FAIL+' failed ===');
await b.close();
process.exit(FAIL?1:0);
})();
