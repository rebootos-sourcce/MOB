/* ============================================================
   THE PRACTITIONER PAGE, GATED. node tests/practitioner.js

   REBUILT, round [Phase 1], his ruling (CLAUDE.md quotes it verbatim):
   "Bring back the left rail, and move the clients there. The right rail is
   our system information window. In the centre, the person's body map."
   The three column layout this replaces (PR1 to PR4, round PT) fails every
   assertion below, which is checked once as the known bad case: a gate
   that cannot fail is not a gate, the rule tests/boot.js and tests/daily.js
   both already carry.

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
 ok(JSON.stringify(m.headings)==='["Clients","Examples"]',
  w+': the rail reads exactly Clients and Examples, no "Your" and no "Worked", got '+JSON.stringify(m.headings));
 ok(m.signin,w+': signed out, the Clients heading offers Sign in rather than an Invite button');
 ok(m.sightN===0,w+': the real client list is empty, got '+m.sightN);
 ok(m.offAgain,w+': off from the same menu shuts the door and leaves the page');
 if(pg!==p)await pg.close();}

/* the switch, as a device setting, the way a person actually reaches this
   page: turn it on, then press into the section the bar now shows */
await p.evaluate(()=>{pracSwitch(true); setTab(TAB.PRACTITIONER);});
await p.waitForTimeout(150);

console.log('=== the left rail lists real example people, by a real place word or a dash ===');
const rows=await p.evaluate(()=>[].map.call(document.querySelectorAll('#prlist .pr-client[data-pri]'),
 b=>({i:+b.getAttribute('data-pri'),t:b.textContent,
  val:((b.querySelector('.pr-cst')||{}).textContent||'').trim()})));
ok(rows.length>=10,'at least ten example people listed, got '+rows.length);
ok(rows.every(r=>!/not built yet/i.test(r.t)),'no row reads "not built yet"');
ok(rows.some(r=>/Wren/.test(r.t)),'Wren is in the list');
/* THE ONE VALUE IS A PLACE WORD, OR A DASH, NEVER A TIER OR A SCORE. "Get
   rid of the reading where it says severe," his words, named by the
   general case: no tier word, no percent, no fraction prints on this row
   any more, only OB_PLACES's own seven words. */
const PLACE_WORDS=['Pelvis','Belly','Stomach','Chest','Throat','Forehead','Head'];
ok(rows.every(r=>!/%|\b\d+(\.\d+)?\/\d+\b/.test(r.val)),'no row prints a percent or a score, '+JSON.stringify(rows.filter(r=>/%|\/\d/.test(r.val)).map(r=>r.val)));
ok(rows.every(r=>!/severe|moderate|mild|mastery|embodied|oscillating|contracted/i.test(r.val)),
 'no row prints a tier word, '+JSON.stringify(rows.filter(r=>/severe|moderate|mild|mastery|embodied|oscillating|contracted/i.test(r.val)).map(r=>r.val)));
ok(rows.every(r=>r.val==='–'||PLACE_WORDS.indexOf(r.val)>=0),
 'every row value is a real OB_PLACES word or a dash, got '+JSON.stringify(rows.filter(r=>r.val!=='–'&&PLACE_WORDS.indexOf(r.val)<0).map(r=>r.val)));

console.log('\n=== opening a client fills the centre: a name and a real, computed body figure ===');
const wrenIdx=await p.evaluate(()=>PEOPLE.findIndex(x=>x.nm==='Wren'));
ok(wrenIdx>=0,'Wren exists in PEOPLE');
await p.evaluate(i=>document.querySelector('#prlist [data-pri="'+i+'"]').click(),wrenIdx);
await p.waitForTimeout(150);
const detail=await p.evaluate(()=>{
 const h2=(document.querySelector('#prac .pr-centre h2')||{}),
  cv=document.querySelector('#prac canvas[data-prcv]'),
  ov=document.querySelector('#prac svg.pr-fig-ov');
 return {h2:h2.textContent||'', tip:h2.getAttribute('data-tip')||'',
  cv:!!cv, cvW:cv?cv.width:0, cvH:cv?cv.height:0,
  rings:ov?ov.querySelectorAll('.pr-fig-hit').length:0,
  acgf:!!document.querySelector('#prac .ac-gf'), aclead:!!document.querySelector('#prac .ac-lead'),
  /* loaded carries k and b, never i (pracRead, ui/practitioner.js): the
     index is looked up the same way pracAddrIdx already does it */
  top:pracAddrIdx(pracRead(PEOPLE[PRAC_SEL]).loaded[0])};});
ok(detail.h2.indexOf('Wren')>=0,'the centre is headed Wren, got "'+detail.h2+'"');
/* ROLE AND AGE MOVED TO A HOVER, round [Phase 1]: the symbol-first rule.
   The old visible sentence, "Example person, not a client...", is gone
   from the printed page and reachable on the name itself instead. */
ok(/Example person, not a client/.test(detail.tip),'the old description sentence is still reachable, on a hover, got "'+detail.tip+'"');
ok(detail.cv&&detail.cvW>50&&detail.cvH>20,'a real canvas is drawn for the figure, '+detail.cvW+'x'+detail.cvH);
ok(detail.rings>0,'the figure draws at least one pressable place ring, got '+detail.rings);
ok(!detail.acgf&&!detail.aclead,'no .ac-gf or .ac-lead remains on this page: the ring card and its prose are gone');

console.log('\n=== pressing the figure\'s heaviest place opens it, named, in Selection ===');
/* THE SAME CORRECTNESS BUG A DESIGN REVIEW ONCE CAUGHT, held as a gate: the
   row that opens must be the same address pracRead itself calls heaviest,
   never a different reading of the same figure. */
const heavyPress=await p.evaluate(a=>{
 const r=document.querySelector('#prac [data-prd="addr:'+a+'"]');
 if(!r)return {found:false};
 r.dispatchEvent(new MouseEvent('click',{bubbles:true}));
 return {found:true};},detail.top);
ok(heavyPress.found,'the heaviest address has a pressable ring on the figure');
await p.waitForTimeout(150);
const drill=await p.evaluate(()=>{
 const b=document.getElementById('rdrill'), inner=b&&b.querySelector('[data-prdrill]');
 return {shown:b&&b.style.display==='block', named:inner?inner.getAttribute('data-prdrill'):null,
  nm:(b&&b.querySelector('.ad-nm')||{}).textContent||'', marked:!!document.querySelector('#prac .pr-fig-hit.pr-sel')};});
const wantK=await p.evaluate(a=>BY[a].k,detail.top);
ok(drill.shown&&drill.named==='Wren',"the drill opens in Selection, named for Wren, got "+JSON.stringify(drill));
ok(drill.nm===wantK,'it names the same heaviest address pracRead reads, "'+drill.nm+'" vs "'+wantK+'"');
ok(drill.marked,'the pressed ring is marked selected on the figure');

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
  npats:pats.length, leak:leak.length, lines:st.length+mine.length, opened:opened, tips:tips,
  ins:getComputedStyle(document.querySelector('#rpanel .lsec[data-sec="you"]')).display};});
ok(cr.name&&cr.tier&&cr.pats&&cr.npats>0,'CLIENT RAIL: it names the client, their tier and their patterns, read off the same summary the page reads, '+JSON.stringify(cr));
ok(cr.leak===0&&cr.lines>0,'CLIENT RAIL: no story line reaches it, the client\'s or the practitioner\'s own, '+cr.leak+' of '+cr.lines+' found');
ok(cr.ins==='none','CLIENT RAIL: the practitioner\'s own Insight and Chain stay off this page, got '+cr.ins);
ok(cr.opened,'CLIENT RAIL: a pattern pressed on it opens in Selection, named for the client');
ok(cr.tips,'CLIENT RAIL: every state word on it carries its meaning on hover and tap');
/* the four figures are loopRead's own answer for the same record, now in #prrun */
const figs=await p.evaluate(()=>{var R=pracEx(PEOPLE[PRAC_SEL]), L=R.loop;
 var v=k=>((document.querySelector('#prrun [data-prd="fig:'+k+'"] .lp-fv')||{}).textContent||'');
 var n=x=>x?String(x):'–';
 return {ok:v('confirmed')===n(L.confirmed)&&v('unanswered')===n(L.unanswered)&&v('declined')===n(L.declined.length)
  &&v('practised')===n(L.practice.events), conf:L.confirmed, ev:L.practice.events, days:R.days.length,
  cells:document.querySelectorAll('#prrun .pr-day').length,
  say:(document.querySelector('#prrun .pr-say')||{}).textContent||''};});
ok(figs.ok,'the four figures print loopRead\'s own counts, in the rail');
ok(figs.conf>0&&figs.ev>0,'Diane\'s example has confirmed patterns and practice to show');
ok(figs.cells===figs.days&&figs.days===21,'one cell a day for the window, got '+figs.cells);
ok(/Diane has said yes to/.test(figs.say)&&/not marked done/.test(figs.say),'the plain words name what moved and the miss run, got "'+figs.say+'"');
ok(!/%|\b\d+ ?\/ ?\d+\b|\bof \d+\b|\bscore\b/i.test(figs.say),'the plain words print no percent, no score and no count against a total');
/* every kind of press this page still exposes opens its own drill in
   Selection, named for the client. "seat:" has no element on the page any
   more since the ring card was deleted; its drill function stays reachable
   through pracOpen for a future caller and is not tested by a click here. */
const kinds=await p.evaluate(async()=>{
 var out={}, sel=[];
 ['day:','pat:','dec:','fig:'].forEach(k=>{var e=document.querySelector('[data-prd^="'+k+'"]'); if(e)sel.push(e.getAttribute('data-prd'));});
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
const left=await p.evaluate(()=>{document.querySelector('#prrun [data-prd="fig:practised"]').click();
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
 var c=document.getElementById('prac'), f=c.querySelector('.pr-fig-wrap').getBoundingClientRect(), cr=c.getBoundingClientRect();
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

console.log('\n=== '+PASS+' passed, '+FAIL+' failed ===');
await b.close();
process.exit(FAIL?1:0);
})();
