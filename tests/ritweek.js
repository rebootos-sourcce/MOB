/* ============================================================
   THE RITUAL PAGE AS A CENTRE AND A RAIL, GATED. node tests/ritweek.js

   The approved rebuild of 21 November (ui/ritweek.js says what it is and the
   words it answers). Every check opens with its rule, RW1 and on, and every
   expected value is worked out here from the seed and the tables, never by
   asking the page's own function for the answer it is checked on.

   ROUND 9, 19 December (ruling 278, ui/rit9.js): the page is the approved
   frame now, so RW2 to RW9 and RW13 to RW14 check the frame, and what they
   checked before (the four tiles, Called for under the week, dragging a card,
   Success over time and Kept by point in the rail) is checked gone in RW2.
   RW7, RW11, RW12 and RW15 hold what round 9 kept: the block pop-up, the
   record the rituals travel with, and the reframe, now a row.

   RW1 runs first and headless, off the source files, so a practice added to
   the library with no kind fails here before a browser is started.

   PROVEN AGAINST MUTANTS. RW_MUTANT=<name> breaks one thing in the page after
   it boots (MUTANTS below); the rule that guards it must fail. Run from the
   repo root, with NODE_PATH at playwright. SHOTS=<dir> also saves pictures.
   ============================================================ */
const path=require('path'), fs=require('fs'), vm=require('vm');
const ROOT=path.resolve(__dirname,'..');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||path.join(ROOT,'source.html'))+'?dev=1';
const MUT=process.env.RW_MUTANT||'', SHOTS=process.env.SHOTS||'';
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};

/* ---- RW1, headless: every practice has a kind, one of the four ---- */
{const c={console}; vm.createContext(c);
 vm.runInContext(fs.readFileSync(path.join(ROOT,'engine.js'),'utf8')+';this.__P=PRACTICE;',c);
 const src=fs.readFileSync(path.join(ROOT,'atuned_src/ui/ritweek.js'),'utf8');
 const m=src.match(/var RIT_KIND_OF=(\{[\s\S]*?\});/);
 ok(!!m,'RW1: RIT_KIND_OF is found in ui/ritweek.js');
 const K=m?vm.runInNewContext('('+m[1]+')'):{};
 if(MUT==='nokind')delete K.listen;
 const set=['aff','act','med','rel'];
 const bad=c.__P.filter(p=>set.indexOf(K[p.k])<0).map(p=>p.k);
 ok(c.__P.length>0&&bad.length===0,'RW1: every practice in the library has a kind from the four ('+c.__P.length+' read), none missing: '+bad.join(', '));
 const extra=Object.keys(K).filter(k=>!c.__P.some(p=>p.k===k));
 ok(extra.length===0,'RW1: the kind table names no practice the library lacks: '+extra.join(', '));}

/* ---- RW12, headless: the six reframes, one per behaviour the reader sees ---- */
{const c={console}; vm.createContext(c);
 vm.runInContext(fs.readFileSync(path.join(ROOT,'engine.js'),'utf8')+';this.__R=SRC_REFRAME;this.__B=SRC_BEHAVE_ORDER;this.__P=PRACTICE;',c);
 const R=Object.assign({},c.__R); if(MUT==='noreframe')delete R.delay;
 const lack=c.__B.filter(b=>!R[b]), extra=Object.keys(R).filter(b=>c.__B.indexOf(b)<0);
 ok(c.__B.length>0&&lack.length===0,'RW12: every behaviour the reader sees ('+c.__B.length+' read) has a reframe, none missing: '+lack.join(', '));
 ok(extra.length===0,'RW12: no reframe is for a behaviour the reader cannot see: '+extra.join(', '));
 const noPr=Object.keys(R).filter(b=>!c.__P.some(p=>p.k===R[b].pr));
 ok(noPr.length===0,'RW12: every reframe names a practice in the library: '+noPr.join(', '));
 const shape=Object.keys(R).filter(b=>!(typeof R[b].to==='string'&&R[b].to&&typeof R[b].line==='string'&&/^[A-Z].*\.$/.test(R[b].line)&&!/\u2014|\u2013/.test(R[b].to+R[b].line)));
 ok(shape.length===0,'RW12: every reframe has its name and its line, a sentence with no dash: '+shape.join(', '));}

const MUTANTS={
 /* the week coloured by seat again */
 seatcol:`ritKindCol=function(){return 'var(--accent)';};`,
 /* a day's blocks in the order they were read */
 noorder:`(function(){var f=ritWeekBlocks; ritWeekBlocks=function(a,d,st){return f(a,d,st).slice().reverse();};})();`,
 /* ROUND 9's mutants, 19 December, each run once against the rule that
    guards it before that rule was trusted. */
 /* the amber Affirmation back, the orange the ruling takes off the page */
 orange:`document.head.insertAdjacentHTML('beforeend','<style>:root,body.snow{--kd-aff:#D19255!important}</style>');`,
 /* the saboteur challenges back in place of the Compass's three */
 sabchal:`ritChallenge=function(st){return ritChallengeSab(st).map(function(c){return Object.assign({col:'#5EBBDB',law:c.nm},c);});};`,
 /* tiles of uneven width, the asymmetry ruled out on 14 and 16 November */
 uneven:`document.head.insertAdjacentHTML('beforeend','<style>.r9-tiles{grid-template-columns:1fr 2fr 1fr!important}</style>');`,
 /* Escape no longer closes the pop-up */
 noesc:`window.addEventListener('keydown',function(e){if(e.key==='Escape')e.stopImmediatePropagation();},true);`,
 /* the room drawn as one flat colour */
 flat:`EnvFX.draw=function(cv){var c=cv.getContext('2d'); c.fillStyle='#2B363B'; c.fillRect(0,0,cv.width,cv.height);};`,
 /* the Timer lost on the way into the pop-up */
 notimer:`ritRunActs=function(){return '';};`,
 /* the said rings lost on the way into the pop-up */
 nosaid:`ritPopTick=function(){return '';};`,
 /* the plans left on the device, the state before 21 November */
 noadopt:`ritAdopt=function(){return false;};`,
 /* RW15's three. The commit stops keeping behaviours; one mention is enough
    for a card, the threshold "found more than once" exists to stop; the
    row's face goes back to the practice's name. */
 nokeep:`srcBehaveKept=function(){return {};};`,
 once:`(function(){var f=srcBehaveSeen; srcBehaveSeen=function(e){var o=f(e); Object.keys(o).forEach(function(k){o[k]+=1;}); return o;};})();`,
 plainface:`(function(){var f=ritSuggest; ritSuggest=function(st){return f(st).map(function(x){return x.re?Object.assign({},x,{re:null}):x;});};})();`};
if(require.main===module)(async()=>{
 const {chromium}=require('playwright');
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(browser);
 const {FULL_SIGHT}=require('./seed.js');
 /* Monday 23 February 2026 at local noon, the fixed day flowtools.js runs
    on, so the week is Sunday 22 to Saturday 28 */
 const AT=new Date(2026,1,23,12);
 const booted=async p=>{try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});}catch(e){}
  try{await p.waitForTimeout(600); await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});
   await p.waitForTimeout(120);}catch(e){}};
 const open=async(W,H)=>{
  const phone=W<600, pg=await browser.newPage({viewport:{width:W,height:H},hasTouch:phone,isMobile:phone});
  await pg.addInitScript(FULL_SIGHT); await pg.clock.install({time:AT});
  const err=[]; pg.on('pageerror',e=>err.push(e.message));
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(400);
  if(MUT&&MUTANTS[MUT])await pg.evaluate(MUTANTS[MUT]);
  return {pg,err};};
 /* ONE SEED through the product's own writers where one exists. Four plans:
    two meditations (box, noting), one action (onerule), and one release
    schedule tied to a place held at four or more. Stored weekdays are Monday
    0, the store's own numbering. */
 const SEED=()=>{
  loadP(0); CURP.rituals=[]; CURP.history=[]; ritPlanPut([]); CURP.practice.sched=[];
  try{STORE.set('atuned-ritual-sched','{}'); STORE.set('atuned-ritual-more','{}');}catch(e){}
  const DAY=86400000, off=new Date().getTimezoneOffset()*60000;
  const today=Math.floor((Date.now()-off)/DAY);
  const iso=d=>new Date(d*DAY+off+12*3600000).toISOString();
  ['I am terrified of being abandoned and I panic and cannot breathe. My chest is tight.',
   'I feel worthless and ashamed, I am never enough, I am a failure.',
   'I go quiet and pull away from my partner when I feel rejected.'].forEach(t=>{ST_TEXT=t; ST_PARSED=parseStory(t); stCommit();});
  CURP.avatar=avatarBlank(); CURP.avatar.built=true; CURP.avatar.at=iso(today-30);
  CURP.avatar.pairs=[{be:'Someone who speaks up calmly in the room',notbe:'I feel worthless and ashamed, I am never enough'}];
  const held=W.filter(n=>n.cf&&n.sq>=4)[0];
  const P=(id,k,band,on,rel)=>({id,steps:[k],when:'',where:'',days:0,from:iso(today-7),stop:null,band,track:'',
   rel:rel==null?null:rel,tc:null,tags:[band],on,tm:null});
  const plans=[P('wa','box','Heart',null),P('wb','onerule','Throat',null),P('wc','noting','Crown',null),
   P('wd','slow','Root',null,held?held.i:null)];
  const wrote=ritPlanPut(plans)&&pSave();
  RIT.sel={}; RIT.order=[]; RIT.add=false; RIT.edit=null; RIT.span=null; setTab(TAB.RITUAL); ritRender();
  return {wrote, today, held:held?held.i:null};};
 const KIND={box:'med', onerule:'act', noting:'med', slow:'med'};

 for(const [W,H] of [[1600,1000],[390,844]]){
  const tag='@'+W+' ';
  const {pg,err}=await open(W,H);
  try{
  const seed=await pg.evaluate(SEED);
  await pg.waitForTimeout(600);
  ok(seed.wrote,'RW0: '+tag+'the seed was written');

  /* ---- RW2, ROUND 9 (ruling 278, 19 December): the page is the approved
     frame. The left rail reads CQ, New ritual, then Rituals, Challenges,
     Releases and Library in that order; the centre is the challenges strip
     over the week, on the room; the right rail is one card, Accountability,
     with the SeaQ control in its title row. What it replaced (the top row of
     four tiles, Called for under the week, Success over time in the rail) is
     checked gone, so a half reverted page cannot pass on the parts that
     happen to remain. ---- */
  const lay=await pg.evaluate(()=>{const cc=document.querySelector('#rit .r9-in');
   const kids=cc?[...cc.children].map(e=>e.className):[];
   const secs=[...document.querySelectorAll('#flowleft .r9-sec>.r9-leg')].map(e=>e.textContent);
   const rt=document.querySelector('#flowside .r9-right>.r9-rt');
   return {kids, secs, cq:!!document.querySelector('#flowleft .r9-left>.r9-cq:first-child'),
    nu:!!document.querySelector('#flowleft #ritnew'), room:!!document.querySelector('#rit .r9-cc>canvas.r9-room'),
    title:rt&&rt.querySelector('.r9-rtt').textContent, seaq:!!(rt&&rt.querySelector('.sum-hello.r9-seaq')),
    seaqName:rt&&(rt.querySelector('.r9-seaq')||{getAttribute:()=>''}).getAttribute('aria-label'), seaqIcon:!!(rt&&rt.querySelector('.r9-seaq svg.cqi')),
    old:document.querySelectorAll('#rit .rv-six,#rit .rv-ttl,#rit .rv-sug,#flowside .rv-c-ana,#flowside .rv-c-av,#flowleft .rv-build').length,
    hz:/741|hz/i.test(document.getElementById('flowside').innerText)};});
  ok(lay.kids[0]==='r9-leg r9-legd'&&lay.kids[1]==='r9-tiles'&&lay.kids[2]==='r9-wh'&&lay.kids[3]==='r9-grid',
   'RW2: '+tag+'the centre is Challenges, the three tiles, the week head, then the week: '+lay.kids.join(' | '));
  ok(lay.room,'RW2: '+tag+'the centre stands on a canvas, the room');
  ok(lay.cq&&lay.nu,'RW2: '+tag+'the left rail opens on CQ and carries New ritual');
  ok(lay.secs.join()==='Rituals,Challenges,Releases,Library','RW2: '+tag+'the left rail\'s sections run Rituals, Challenges, Releases, Library: '+lay.secs.join());
  ok(lay.title==='Accountability'&&lay.seaq&&lay.seaqName==='SeaQ'&&lay.seaqIcon,'RW2: '+tag+'the right rail is Accountability with SeaQ in its title row, the talk control by its class');
  ok(lay.old===0,'RW2: '+tag+'nothing of the page round 9 replaced is drawn: '+lay.old);
  /* a name on the week breaks between words, never inside one: every word of
     every practice, measured in the block's own type against its own width */
  if(W<700){const wide=await pg.evaluate(()=>{const k=document.querySelector('#rit .r9-bk'), cs=getComputedStyle(k);
     const room=k.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight), c=document.createElement('canvas').getContext('2d');
     c.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;
     return {room,over:[].concat(...PRACTICE.map(p=>p.nm.split(/[\s-]+/))).filter(x=>c.measureText(x).width>room)};});
   ok(wide.over.length===0,'RW2: '+tag+'no practice word is wider than a day on the week, room '+wide.room+': '+wide.over.join(', '));}
  ok(!lay.hz,'RW2: '+tag+'no 741 Hz control in the right rail');

  /* ---- RW3: the three challenges are the Compass's, in his three flat
     colours, even, each with a level track of three ---- */
  const top=await pg.evaluate(()=>{const t=[...document.querySelectorAll('#rit .r9-tile')];
   const r=t.map(e=>e.getBoundingClientRect());
   return {n:t.length, nm:t.map(e=>e.querySelector('.r9-tnm').textContent), law:t.map(e=>e.querySelector('.r9-tsub').textContent.split(' \u00b7 ')[0]),
    bg:t.map(e=>getComputedStyle(e).backgroundColor), w:r.map(x=>Math.round(x.width)),
    gaps:r.slice(1).map((x,i)=>Math.abs(x.top-r[i].top)<2?Math.round(x.left-r[i].right):null).filter(g=>g!==null),
    seg:t.map(e=>[...e.querySelectorAll('.r9-seg>span')].map(s=>s.textContent).join('|')),
    tips:t.every(e=>{const k=e.querySelector('.r9-trk'); return k&&k.getAttribute('data-tip');}),
    ids:ritChallenge(ritRead()).map(c=>c.id), sab:document.querySelectorAll('#rit .r9-tile[data-id^="c:sab"],#rit .r9-tile[data-id^="c:cf"]').length};});
  ok(top.n===3,'RW3: '+tag+'exactly three challenge tiles: '+top.n);
  ok(top.nm.join()==='Expert communication,Self-love,Compassion of others','RW3: '+tag+'his three names, in his order: '+top.nm.join());
  ok(top.law.join()==='Truth,Forgiveness,Compassion'&&top.ids.join()==='st:TU,st:IL,st:TR'&&!top.sab,
   'RW3: '+tag+'each is a Compass station by its law, never a saboteur: '+top.law.join()+' '+top.ids.join());
  ok(top.bg.join()==='rgb(94, 187, 219),rgb(82, 215, 164),rgb(61, 187, 140)','RW3: '+tag+'the three flat colours #5EBBDB, #52D7A4, #3DBB8C: '+top.bg.join(' '));
  ok(Math.max(...top.w)-Math.min(...top.w)<=1,'RW3: '+tag+'every tile one width: '+top.w.join(','));
  ok(top.gaps.length===0||top.gaps.every(g=>g>=8&&Math.abs(g-top.gaps[0])<=1),'RW3: '+tag+'one even gap: '+top.gaps.join(','));
  ok(top.seg.every(s=>s==='Level 1|Level 2|Level 3|Level 4|Level 5'),'RW3: '+tag+'every track is five levels, 25 December: '+top.seg.join(' / '));
  ok(top.tips,'RW3: '+tag+'every level track carries its meaning on hover and tap');

  /* ---- RW4: the week is Sunday to Saturday, today lit, every block in its
     kind's colour, ordered by kind; the key names the four and Challenge ---- */
  const blk=await pg.evaluate((KIND)=>{
   const st=ritRead(), sun=st.today-ritWc(st.today), heads=[...document.querySelectorAll('#rit .r9-dh')];
   const bs=[...document.querySelectorAll('#rit .r9-bk')].map(b=>({nm:b.getAttribute('data-tip-t'), id:b.getAttribute('data-id'), c:b.style.getPropertyValue('--c').trim()}));
   const nk={}; PRACTICE.forEach(p=>{nk[p.nm]=p.k;});
   const cells=[...document.querySelectorAll('#rit .r9-cell')].map(c=>[...c.querySelectorAll('.r9-bk')].map(b=>b.style.getPropertyValue('--c').trim()));
   return {dn:heads.map(h=>h.querySelector('.r9-dn').textContent), dd:heads.map(h=>+h.querySelector('.r9-dd').textContent),
    want:[0,1,2,3,4,5,6].map(i=>ritDateOf(sun+i).getDate()), now:heads.findIndex(h=>h.classList.contains('r9-now')), nowAt:ritWc(st.today),
    pill:(()=>{const h=heads.find(x=>x.classList.contains('r9-now')); if(!h)return ''; const d=getComputedStyle(h.querySelector('.r9-dd')); return d.backgroundColor;})(),
    bs, nk, cells};},KIND);
  ok(blk.dn.join()==='Sun,Mon,Tue,Wed,Thu,Fri,Sat','RW4: '+tag+'the week runs Sunday to Saturday: '+blk.dn.join());
  ok(blk.dd.join()===blk.want.join(),'RW4: '+tag+'and its dates are this week\'s, worked out here: '+blk.dd.join()+' against '+blk.want.join());
  ok(blk.now===blk.nowAt&&blk.pill==='rgb(255, 255, 255)','RW4: '+tag+'today is the lit column, its date in the pill: '+blk.now+' '+blk.pill);
  ok(blk.bs.length>0,'RW4: '+tag+'the week has blocks');
  ok(blk.bs.filter(b=>blk.nk[b.nm]&&KIND[blk.nk[b.nm]]).every(b=>{const k=blk.nk[b.nm];
   return b.c==='var(--kd-'+(k==='slow'?'rel':KIND[k])+')';}),'RW4: '+tag+'each block wears its practice\'s kind, and a release schedule is Release');
  const ord={'var(--kd-aff)':0,'var(--kd-act)':1,'var(--kd-med)':2,'var(--kd-rel)':3};
  ok(blk.cells.every(c=>c.every((x,i)=>!i||ord[x]==null||ord[c[i-1]]==null||ord[c[i-1]]<=ord[x])),'RW4: '+tag+'inside every slot the blocks run Affirmation, Action, Meditation, Release');
  const key=await pg.evaluate(()=>[...document.querySelectorAll('#rit .r9-key .r9-k')].map(e=>e.getAttribute('data-tip-t')+'|'+!!e.getAttribute('data-tip')));
  ok(key.join()==='Affirmation|true,Action|true,Meditation|true,Release|true,Challenge|true','RW4: '+tag+'the key names the four kinds and Challenge, each with its meaning: '+key.join());

  /* ---- RW5: Rituals is what runs, then what is called for ---- */
  const lr=await pg.evaluate(()=>{const st=ritRead();
   const rows=[...document.querySelectorAll('#flowleft .r9-sec')].find(s=>s.querySelector('.r9-leg').textContent==='Rituals');
   const all=rows?[...rows.querySelectorAll('.r9-row')]:[];
   return {run:all.filter(r=>r.querySelector('.r9-plx')).map(r=>r.querySelector('.r9-rnm').textContent),
    want:st.act.map(p=>ritName(p.steps)), sug:all.filter(r=>r.classList.contains('r9-sug')).length, sugWant:(RIT.sug||[]).length,
    tips:all.every(r=>r.querySelector('.r9-rowb').getAttribute('data-tip')),
    sw:all.filter(r=>r.querySelector('.r9-sw')).every(r=>/^var\(--kd-(aff|act|med|rel)\)$/.test(r.querySelector('.r9-sw').style.getPropertyValue('--c').trim())),
    big:[...document.querySelectorAll('#flowleft button')].filter(b=>{const q=b.getBoundingClientRect(); return q.width&&(q.width<44||q.height<44)&&!b.closest('.r9-new');}).length};});
  ok(lr.run.join()===lr.want.join(),'RW5: '+tag+'every running ritual is a lit row: '+lr.run.join());
  ok(lr.sug>0&&lr.sug===lr.sugWant,'RW5: '+tag+'then every practice called for, as a row with a +: '+lr.sug+' of '+lr.sugWant);
  ok(lr.tips,'RW5: '+tag+'every row\'s name carries its meaning');
  ok(lr.sw,'RW5: '+tag+'every row\'s swatch is its kind\'s colour, the week\'s');
  ok(lr.big===0,'RW5: '+tag+'every control in the rail is 44 by 44 or more: '+lr.big);

  /* ---- RW6: the right rail: streak and missed, thirty boxes in rows of
     ten, today last and ringed, and the missed count is the boxes' own ---- */
  const rail=await pg.evaluate(()=>{const s=document.querySelector('#flowside .r9-right'), st=ritRead();
   const bx=[...s.querySelectorAll('.r9-bx')], g=s.querySelector('.r9-bxs');
   const acs=[...s.querySelectorAll('.r9-ac')].map(a=>a.querySelector('.r9-acl').textContent+'|'+a.querySelector('b').textContent);
   const tops=[...new Set(bx.map(b=>Math.round(b.getBoundingClientRect().top)))];
   return {n:bx.length, rows:tops.length, cols:getComputedStyle(g).gridTemplateColumns.split(' ').length, last:bx[bx.length-1]&&bx[bx.length-1].classList.contains('r9-bxnow'),
    nowN:s.querySelectorAll('.r9-bxnow').length, miss:s.querySelectorAll('.r9-bx-miss').length, acs, run:(st.L.streak&&st.L.streak.run)||0,
    tips:bx.every(b=>b.getAttribute('data-tip'))};});
  ok(rail.n===30&&rail.cols===10&&rail.rows===3,'RW6: '+tag+'thirty boxes, ten to a row: '+rail.n+' in '+rail.rows+' rows of '+rail.cols);
  ok(rail.last&&rail.nowN===1,'RW6: '+tag+'today is the last box, and the only ringed one');
  /* a zero is the house dash, COPY.md Value, as the strip it replaced drew it */
  ok(rail.acs[0]==='Streak|'+(rail.run||'\u2013'),'RW6: '+tag+'Streak is the ladder\'s own run, a zero the dash: '+rail.acs[0]+' against '+rail.run);
  ok(rail.acs[1]==='Missed|'+(rail.miss||'\u2013'),'RW6: '+tag+'Missed counts the missed boxes, one read: '+rail.acs[1]+' against '+rail.miss);
  ok(rail.tips,'RW6: '+tag+'every box says its day on hover and tap');

  /* ---- RW6b: Kept today writes through the writer, and takes off again ---- */
  const kt=await pg.evaluate(()=>{RIT9.pick='k:box'; ritRender();
   const b=()=>document.querySelector('#flowside .r9-kept'), done=()=>{const p=ritPlans().find(x=>x.id==='wa'); const e=ritEntryFor(p,ritToday0()); return !!(e&&ritIsDone(e.x));};
   const out={nm:(document.querySelector('#flowside .r9-snm')||{}).textContent, before:done(), pressed0:b().getAttribute('aria-pressed')};
   b().click(); out.on=done(); out.pressed1=b().getAttribute('aria-pressed');
   b().click(); out.off=done(); RIT9.pick=null; ritRender(); return out;});
  ok(kt.nm==='Box Breathing'&&!kt.before&&kt.pressed0==='false','RW6b: '+tag+'the picked ritual is summarised, not yet kept: '+JSON.stringify(kt));
  ok(kt.on&&kt.pressed1==='true','RW6b: '+tag+'Kept today marks it done today through ritLog, and says so');
  ok(!kt.off,'RW6b: '+tag+'pressed again, it is taken off');

  /* ---- RW7: the Today controls are in the pop-up ---- */
  const pop=await pg.evaluate((held)=>{
   const st=ritRead(), out={};
   const find=nm=>{const d=st.today, segs=ritWeekDay(d,st); return segs.findIndex(s=>s.nm===nm);};
   let i=find('Box Breathing'); ritSashOpen(st.today,i);
   const c=document.getElementById('sheet-card');
   out.timer=!!c.querySelector('[data-sh="ptimer"]'); out.stop=!!c.querySelector('[data-sh="pstop"]');
   out.done=!!c.querySelector('[data-sh="log"]'); out.pop=RIT.pop&&RIT.pop.t;
   c.querySelector('[data-sh="ptimer"]').click();
   out.running=!!(RIT.run&&RIT.run.id==='wa'); out.counting=!!c.querySelector('[data-tmr="wa"]')&&/\d:\d\d/.test(c.querySelector('[data-tmr="wa"]').textContent);
   c.querySelector('[data-sh="ptimer"]').click(); out.stopped=!RIT.run;
   sheetShut(); RIT.pop=null;
   i=find(ritName(['slow'])); ritSashOpen(st.today,i);
   out.rel=held!=null?!!document.querySelector('#sheet-card [data-sh="prel"]'):true;
   sheetShut(); RIT.pop=null;
   ritBankOpen({t:'aff'});
   const ticks=[...document.querySelectorAll('#sheet-card [data-sh="said"]')];
   out.said=ticks.length; out.lines=ritAffirm(st).length;
   if(ticks[0]){ticks[0].click();}
   const M=ritMore(); out.saidWrote=M.said.some(x=>x[0]===st.today);
   out.saidOn=!!document.querySelector('#sheet-card [data-sh="said"][aria-pressed="true"]');
   sheetShut(); RIT.pop=null;
   const C=ritChallenge(st);
   if(C[0]){ritBankOpen({t:'chal', id:'ch:'+C[0].id});
    out.did=!!document.querySelector('#sheet-card [data-sh="did"]');
    out.miss=(document.querySelector('#sheet-card [data-sh="pmk"][aria-checked="true"]')||{}).textContent;
    out.missOwn=!!document.querySelector('#sheet-card [data-sh="pmk"][data-d="own"]');
    sheetShut(); RIT.pop=null;}
   ritBankOpen({t:'goal'}); out.goal=!!document.querySelector('#sheet-card .rv-c-goal')&&!!document.querySelector('#sheet-card .rv-chain');
   out.goalActs=[...document.querySelectorAll('#sheet-card [data-act]')].length;
   sheetShut(); RIT.pop=null;
   return out;},seed.held);
  ok(pop.pop==='blk'&&pop.done,'RW7: '+tag+'a block opens the one pop-up, with Done');
  ok(pop.timer&&pop.stop,'RW7: '+tag+'a running block\'s pop-up carries Timer and Stop');
  ok(pop.running&&pop.counting&&pop.stopped,'RW7: '+tag+'the Timer starts, counts in the pop-up and stops');
  ok(pop.rel,'RW7: '+tag+'a release schedule at a place held at four or more carries Release now');
  ok(pop.said>0&&pop.said===pop.lines,'RW7: '+tag+'the affirmations\' pop-up has a said ring per line: '+pop.said+' of '+pop.lines);
  ok(pop.saidWrote&&pop.saidOn,'RW7: '+tag+'a said ring writes today through the writer and shows it');
  ok(pop.did,'RW7: '+tag+'a challenge\'s pop-up carries its did ring');
  ok(pop.miss==='Answer why'&&pop.missOwn,'RW7: '+tag+'If I miss defaults to Answer why, with In my words beside it: '+pop.miss);
  ok(pop.goal&&pop.goalActs===0,'RW7: '+tag+'the Goal tile\'s pop-up is the goal and the chain, every press rewired to the sheet');

  /* ---- RW7b: the ring beside the summary's name opens that same pop-up,
     so the Timer, Stop and the rest are one press from the page ---- */
  const op=await pg.evaluate(()=>{RIT9.pick='k:box'; ritRender();
   const b=document.querySelector('#flowside .r9-open'); if(b)b.click();
   const out={pop:RIT.pop&&RIT.pop.t, stop:!!document.querySelector('#sheet-card [data-sh="pstop"]'), tip:!!(b&&b.getAttribute('data-tip'))};
   sheetShut(); RIT.pop=null; RIT9.pick=null; ritRender(); return out;});
  ok(op.pop==='blk'&&op.stop&&op.tip,'RW7b: '+tag+'the summary\'s ring opens the block\'s pop-up, Stop included: '+JSON.stringify(op));

  /* ---- RW8: New ritual. The pop-up opens on its press, closes four ways
     (Escape, the scrim, Cancel, the cross) with focus back on New ritual,
     refuses before writing, and writes the days, time, length and place it
     was given. Desktop only, the handshake's own scope. ---- */
  if(W>=600){
   const shut=async how=>{await pg.click('#ritnew'); await pg.waitForTimeout(80);
    const open=await pg.evaluate(()=>!!document.querySelector('#rit9pop [role="dialog"]')&&document.activeElement&&document.activeElement.id==='ritname');
    if(how==='esc')await pg.keyboard.press('Escape');
    else if(how==='scrim')await pg.mouse.click(8,Math.round(H/2));
    else await pg.click(how==='cancel'?'#rit9pop .r9-ghost':'#rit9pop .r9-x');
    await pg.waitForTimeout(80);
    return {open, gone:await pg.evaluate(()=>!document.getElementById('rit9pop')&&!RIT9.pop), focus:await pg.evaluate(()=>document.activeElement&&document.activeElement.id)};};
   for(const how of ['esc','scrim','cancel','x']){const s=await shut(how);
    ok(s.open&&s.gone&&s.focus==='ritnew','RW8: '+tag+'New ritual opens with the name focused, and '+how+' closes it with focus back: '+JSON.stringify(s));}
   const inside=await pg.evaluate(()=>{document.getElementById('ritnew').click(); document.querySelector('#rit9pop .r9-pop h3').click();
    const still=!!RIT9.pop; rit9PopShut(); return still;});
   ok(inside,'RW8: '+tag+'a press inside the card does not close it');
   const P0=await pg.evaluate(()=>JSON.stringify(ritPlans()));
   await pg.click('#ritnew'); await pg.fill('#ritname','Box Breathing');
   await pg.click('#rit9pop [data-act="r9-pk"][data-id="med"]');
   await pg.click('#rit9pop .r9-add');
   const r1=await pg.evaluate(()=>({p:JSON.stringify(ritPlans()), open:!!RIT9.pop, st:(document.getElementById('status')||{}).textContent||''}));
   ok(r1.p===P0&&r1.open,'RW8: '+tag+'with no day picked nothing is written and the pop-up stays: '+r1.st);
   ok(await pg.evaluate(()=>document.getElementById('ritname').value)==='Box Breathing','RW8: '+tag+'a chip press keeps what was typed');
   await pg.click('#rit9pop [data-act="r9-pd"][data-id="0"]'); await pg.click('#rit9pop [data-act="r9-pd"][data-id="2"]');
   await pg.fill('#ritname','Something nobody wrote');
   await pg.click('#rit9pop .r9-add');
   const r2=await pg.evaluate(()=>({p:JSON.stringify(ritPlans()), open:!!RIT9.pop}));
   ok(r2.p===P0&&r2.open,'RW8: '+tag+'a name that is not in the library is refused before anything is written');
   const lim=await pg.evaluate(()=>({n:document.getElementById('ritname').maxLength, w:document.getElementById('ritwhere').maxLength, cap:RIT_PLAN_MAX,
    lib:[...document.querySelectorAll('#ritlib option')].map(o=>o.value), want:PRACTICE.filter(p=>p.tier<=ritRead().c.tier&&(RIT_KIND_OF[p.k]||'med')==='med').map(p=>p.nm)}));
   ok(lim.n===lim.cap&&lim.w===lim.cap,'RW8: '+tag+'the name and where inputs carry the boundary\'s cap: '+lim.n+', '+lim.w+' against '+lim.cap);
   ok(lim.lib.join()===lim.want.join()&&lim.lib.length>0,'RW8: '+tag+'the name offers the library for the picked kind at the tier ritFor allows: '+lim.lib.length);
   await pg.fill('#ritname','Box Breathing'); await pg.fill('#ritat','07:15'); await pg.fill('#rittm','9'); await pg.fill('#ritwhere','The studio');
   /* box is already running as wa, so the add joins that plan: its days
      widen to the two picked, the time and length land on it */
   await pg.click('#rit9pop .r9-add'); await pg.waitForTimeout(100);
   const r3=await pg.evaluate(()=>{const p=ritPlans().filter(x=>x.steps.join()==='box'&&ritActive(x,ritToday0()));
    return {n:p.length, at:p[0]&&p[0].at, tm:p[0]&&p[0].tm, where:p[0]&&p[0].where, open:!!RIT9.pop};});
   ok(r3.n===1&&r3.at==='07:15'&&r3.tm===9&&r3.where==='The studio'&&!r3.open,
    'RW8: '+tag+'Add to my week writes the time, the length and the place through ritStartPlan, and closes: '+JSON.stringify(r3));
   await pg.click('#ritnew'); await pg.click('#rit9pop [data-act="r9-pk"][data-id="rel"]');
   await pg.fill('#ritname',await pg.evaluate(()=>PRACTICE.filter(p=>RIT_KIND_OF[p.k]==='rel'&&p.tier<=ritRead().c.tier)[0].nm));
   await pg.click('#rit9pop [data-act="r9-pd"][data-id="4"]'); await pg.click('#rit9pop .r9-add'); await pg.waitForTimeout(100);
   const r4=await pg.evaluate(()=>{const k=PRACTICE.filter(p=>RIT_KIND_OF[p.k]==='rel'&&p.tier<=ritRead().c.tier)[0].k;
    const p=ritPlans().filter(x=>x.steps.join()===k&&ritActive(x,ritToday0()))[0]; return p&&{on:p.on, days:p.days, rep:RIT9_REP};});
   ok(r4&&JSON.stringify(r4.on)==='[4]'&&r4.days===21&&r4.rep===21,'RW8: '+tag+'a new ritual is set on exactly the days picked, for the three weeks: '+JSON.stringify(r4));}

  /* ---- RW9: nothing overlaps, nothing scrolls sideways, the week's seven
     columns are one width ---- */
  const geo=await pg.evaluate(()=>{const host=document.getElementById('rit');
   const parts=[...document.querySelectorAll('#rit .r9-tile,#rit .r9-bk,#flowleft .r9-row,#flowside .r9-ac,#flowside .r9-bx')];
   /* WHAT A PERSON CAN SEE, rule 281: the rail's three lists scroll in their
      own box under Library, so a row scrolled out of that box is clipped and
      overlaps nothing on the screen. Each part is measured where its nearest
      scrolling ancestor lets it show, and a part with nothing showing is not
      counted. A part on screen is held exactly as before. */
   const vis=e=>{let r=e.getBoundingClientRect(), L=r.left, T=r.top, R=r.right, B=r.bottom;
    for(let a=e.parentElement;a&&a!==document.body;a=a.parentElement){const o=getComputedStyle(a).overflowY;
     if(o==='auto'||o==='scroll'){const q=a.getBoundingClientRect(); L=Math.max(L,q.left); T=Math.max(T,q.top); R=Math.min(R,q.right); B=Math.min(B,q.bottom); break;}}
    return {left:L, top:T, right:R, bottom:B, width:Math.max(0,R-L)*(B>T?1:0)};};
   let hit=0; for(let i=0;i<parts.length;i++)for(let j=i+1;j<parts.length;j++){const a=vis(parts[i]), b=vis(parts[j]);
    if(parts[i].contains(parts[j])||parts[j].contains(parts[i]))continue;
    if(a.width&&b.width&&a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1)hit++;}
   return {hit, side:document.documentElement.scrollWidth>window.innerWidth+1,
    cols:[...host.querySelectorAll('.r9-dh')].map(e=>Math.round(e.getBoundingClientRect().width))};});
  ok(geo.hit===0,'RW9: '+tag+'no tile, block, row or box overlaps another: '+geo.hit);
  ok(!geo.side,'RW9: '+tag+'nothing scrolls sideways');
  ok(geo.cols.length===7&&Math.max(...geo.cols)-Math.min(...geo.cols)<=1,'RW9: '+tag+'every day is one width: '+geo.cols.join(','));

  /* ---- RW9b: no yellow and no orange anywhere on the page, the pop-up
     included, read off every element's computed colours ---- */
  const warm=await pg.evaluate(()=>{
   if(document.getElementById('ritnew'))document.getElementById('ritnew').click();
   const hsl=s=>{const m=String(s).match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/); if(!m)return null;
    if(m[4]!=null&&+m[4]<.2)return null;
    const r=m[1]/255,g=m[2]/255,b=m[3]/255, mx=Math.max(r,g,b), mn=Math.min(r,g,b), l=(mx+mn)/2, d=mx-mn;
    if(!d)return {h:0,s:0,l}; const s2=d/(1-Math.abs(2*l-1));
    let h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4; h*=60; if(h<0)h+=360; return {h,s:s2,l};};
   const bad=[];
   document.querySelectorAll('#rit *,#flowleft *,#flowside *,#rit9pop *').forEach(e=>{const c=getComputedStyle(e);
    [c.color,c.backgroundColor,c.borderTopColor,c.fill,c.stroke].forEach(v=>{const x=hsl(v);
     if(x&&x.h>=22&&x.h<=65&&x.s>=.35&&x.l>=.2&&x.l<=.85)bad.push((e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className)+' '+v);});});
   if(RIT9.pop)rit9PopShut();
   return [...new Set(bad)].slice(0,8);});
  ok(warm.length===0,'RW9b: '+tag+'no yellow or orange on the page or in the pop-up: '+warm.join(' | '));

  /* ---- RW9c: the room is drawn, and drawn by the CQ: two readings far
     apart draw two different rooms, so it is neither a picture nor flat ---- */
  if(W>=600){
   const room=await pg.evaluate(()=>{const was=compute;
    const at=cq=>{compute=function(){var r=was.apply(this,arguments); return Object.assign({},r,{CQ:cq,unread:false});}; ritRender();
     const cv=document.querySelector('#rit .r9-room'); if(!cv||!cv.width)return null;
     const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data; let n=0,sr=0,sb=0; const v=new Set();
     for(let i=0;i<d.length;i+=4*97){if(d[i+3]>8){n++; sr+=d[i]; sb+=d[i+2];} v.add(d[i]>>3<<10|d[i+1]>>3<<5|d[i+2]>>3);}
     return {n, rb:n?(sr-sb)/n:0, v:v.size};};
    const a=at(95), b=at(15); compute=was; ritRender(); return {a,b};});
   ok(room&&room.a&&room.a.n>0&&room.a.v>8,'RW9c: '+tag+'the room canvas is drawn, with more than a handful of colours: '+JSON.stringify(room&&room.a));
   ok(room&&room.a&&room.b&&room.b.rb>room.a.rb+4,'RW9c: '+tag+'and a CQ of 15 draws a redder room than a CQ of 95: '+JSON.stringify(room));}

  if(SHOTS){fs.mkdirSync(SHOTS,{recursive:true});
   await pg.evaluate(()=>{ritRender();}); await pg.waitForTimeout(300);
   await pg.screenshot({path:path.join(SHOTS,'rw-'+W+'.png')});
   if(W>=600){await pg.click('#ritnew'); await pg.waitForTimeout(200); await pg.screenshot({path:path.join(SHOTS,'rw-'+W+'-pop.png')});
    await pg.keyboard.press('Escape');}}

  ok(err.length===0,'RW10: '+tag+'no page error: '+err.join(' | '));
  }catch(e){ok(false,'RW: '+tag+'threw: '+e.message);}
  await pg.close();}

 /* ---- RW13: a genuinely blank profile. The three challenges still stand,
    each Not started; the week says what puts something on it; the rail
    names New ritual instead of a summary of nothing, and draws no Kept
    today with nothing to keep ---- */
 {const {pg,err}=await open(1600,1000), tag='blank ';
  try{
  const b=await pg.evaluate(()=>{loadP(0); CURP.rituals=[]; ritPlanPut([]); CURP.practice.sched=[]; CURP.practice.chal=[];
   try{STORE.set('atuned-ritual-more','{}');}catch(e){}
   setTab(TAB.RITUAL); ritRender();
   return {n:document.querySelectorAll('#rit .r9-tile').length, cqn:achCqNow()||0,
    at:[...document.querySelectorAll('#rit .r9-tile')].map(e=>compassUnlockOf(e.dataset.id.slice(5))),
    sub:[...document.querySelectorAll('#rit .r9-tsub')].map(e=>e.textContent.split(' \u00b7 ')[1]),
    on:document.querySelectorAll('#rit .r9-seg.r9-on').length, wide:[...document.querySelectorAll('#rit .r9-seg.r9-on')].map(e=>e.style.getPropertyValue('--w')),
    week:(document.querySelector('#rit .r9-empty')||{}).textContent||'', bk:document.querySelectorAll('#rit .r9-bk').length,
    sum:(document.querySelector('#flowside .r9-sume')||{}).textContent||'', kept:!!document.querySelector('#flowside .r9-kept'),
    cq:(document.querySelector('#flowleft .r9-cqv')||{}).textContent, unread:compute().unread};});
  /* CHANGED 25 December: a station his coherence has not opened said Not started, the words of one he could start, so
     it now names the coherence it opens at (rit9ChalSay, ui/rit9.js), checked here against the station's own number */
  ok(b.n===3&&b.sub.every((x,i)=>b.at[i]>b.cqn&&x==='Opens at coherence '+b.at[i]),'RW13: '+tag+'the three challenges stand on a blank profile, each naming the coherence it opens at: '+JSON.stringify([b.sub,b.at,b.cqn]));
  ok(b.on===3&&b.wide.every(w=>w==='0%'),'RW13: '+tag+'each track sits on level 1 with nothing filled: '+b.wide.join());
  ok(b.bk===0&&/New ritual/.test(b.week),'RW13: '+tag+'the empty week names what puts something on it: '+b.week);
  ok(/New ritual/.test(b.sum)&&!b.kept,'RW13: '+tag+'the rail names New ritual and draws no Kept today: '+b.sum);
  ok(!b.unread||b.cq==='\u2013','RW13: '+tag+'CQ with no reading is a dash, never a number nobody read: '+b.cq);
  ok(err.length===0,'RW13: '+tag+'no page error: '+err.join(' | '));
  }catch(e){ok(false,'RW13: '+tag+'threw: '+e.message);}
  await pg.close();}

 /* ---- RW14: the level track is the engine's, five levels since 25 December.
    Nineteen kept days on Truth is level 2 begun, six of its twelve kept, sixty three is
    complete, and an older record pinned to the five level rule reads through
    its days the same way. Expected values are worked out here from 13, 25,
    38, 50 and 63, never asked of chalStep. ---- */
 {const {pg,err}=await open(1600,1000), tag='levels ';
  try{
  const k=await pg.evaluate(()=>{loadP(0); CURP.rituals=[]; ritPlanPut([]); CURP.practice.sched=[];
   const today=ritToday0(), days=n=>Array.from({length:n},(_,i)=>today-n+1+i);
   const read=id=>{const t=document.querySelector('#rit .r9-tile[data-id="c:'+id+'"]'); const segs=[...t.querySelectorAll('.r9-seg')];
    return {on:segs.findIndex(s=>s.classList.contains('r9-on')), full:segs.filter(s=>s.classList.contains('r9-full')).length,
     w:(t.querySelector('.r9-seg.r9-on')||{style:{getPropertyValue:()=>''}}).style.getPropertyValue('--w'), sub:t.querySelector('.r9-tsub').textContent};};
   CURP.practice.chal=[{id:'ch:st:TU', did:days(19)},{id:'ch:st:IL', did:days(63)}]; pSave(); setTab(TAB.RITUAL); ritRender();
   const a={tu:read('st:TU'), il:read('st:IL')};
   CURP.achieve=CURP.achieve||achBlank(); CURP.achieve.enrol=CURP.achieve.enrol||[];
   CURP.achieve.enrol=CURP.achieve.enrol.filter(e=>e.id!=='ch:st:TR').concat([{id:'ch:st:TR', st:'on', r:1, at:new Date().toISOString(), t:new Date().toISOString()}]);
   CURP.practice.chal.push({id:'ch:st:TR', did:days(42)}); ritRender();
   a.tr=read('st:TR'); return a;});
  ok(k.tu.on===1&&k.tu.full===1&&k.tu.w===Math.round(100*6/12)+'%','RW14: '+tag+'19 kept days is level 2 begun, level 1 full, 6 of 12 filled: '+JSON.stringify(k.tu));
  ok(k.il.on===-1&&k.il.full===5&&/Complete/.test(k.il.sub),'RW14: '+tag+'63 kept days is complete, every level full: '+JSON.stringify(k.il));
  ok(k.tr.on===3&&k.tr.full===3&&k.tr.w===Math.round(100*4/12)+'%','RW14: '+tag+'an older record pinned to rule 1 with 42 days reads level 4 begun, through its days: '+JSON.stringify(k.tr));
  ok(err.length===0,'RW14: '+tag+'no page error: '+err.join(' | '));
  }catch(e){ok(false,'RW14: '+tag+'threw: '+e.message);}
  await pg.close();}
 /* ---- RW15: THE REFRAME CARD, ritual-reframes-review, 5 December. The
    commit keeps which behaviours an entry said (srcBehaveKept), the record
    keeps them through a reload, a behaviour found once calls for nothing,
    found twice across two entries it calls for its reframe, and the card
    wears the reframe as its face with the line on the name's hover and in
    the pop-up. It shipped OFF until 6 December and ships ON since his
    "Stand it up" (engine/sourceai.js), so the first check holds it on as
    shipped, and the off checks now switch it off inside this page only and
    put back what shipped.
    Expected names and lines are read off SRC_REFRAME, the table, never off
    the card under test. ---- */
 for(const [W,H] of [[1600,1000],[390,844]]){
  const {pg,err}=await open(W,H), tag='reframe @'+W+' ';
  try{
  const RESET=()=>{loadP(0); CURP.rituals=[]; CURP.history=[]; ritPlanPut([]); CURP.practice.sched=[];
   try{STORE.set('atuned-ritual-more','{}');}catch(e){}
   CURP.story=CURP.story||{}; CURP.story.entries=[]; RIT.sel={}; RIT.order=[]; RIT.add=false; RIT.edit=null;};
  const a=await pg.evaluate((RESET)=>{eval('('+RESET+')')(); const shipped=SRC_REFRAME_LIVE;
   ST_TEXT='I kept putting it off again, the whole week.'; ST_PARSED=parseStory(ST_TEXT); stCommit();
   const one=JSON.parse(JSON.stringify(CURP.story.entries));
   setTab(TAB.RITUAL); SRC_REFRAME_LIVE=false; ritRender();
   const offOne=(RIT.sug||[]).some(x=>x.re);
   SRC_REFRAME_LIVE=true; ritRender();
   const onOne=(RIT.sug||[]).some(x=>x.re);
   SRC_REFRAME_LIVE=shipped;
   ST_TEXT='I put it off until Friday and then I put it off again.'; ST_PARSED=parseStory(ST_TEXT); stCommit();
   const saved=pSave();
   return {live:shipped, one, offOne, onOne, saved, ents:CURP.story.entries.map(e=>e.behave||null)};},RESET.toString());
  ok(a.live===true,'RW15: '+tag+'the build ships with SRC_REFRAME_LIVE on, his 6 December "Stand it up"');
  ok(a.one.length===1&&JSON.stringify(a.one[0].behave)==='{"delay":1}'&&!/putting/.test(JSON.stringify(a.one[0].behave)),
   'RW15: '+tag+'the commit keeps the behaviour by kind and count, never the words: '+JSON.stringify(a.one.map(e=>e.behave)));
  ok(!a.offOne&&!a.onOne,'RW15: '+tag+'a behaviour found once calls for nothing, switched on or off');
  ok(a.saved&&a.ents.length===2&&JSON.stringify(a.ents[1])==='{"delay":2}','RW15: '+tag+'the second entry keeps its own count: '+JSON.stringify(a.ents));
  await pg.reload({waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(300);
  /* a reload drops what open() injected, so a mutant goes in again */
  if(MUT&&MUTANTS[MUT])await pg.evaluate(MUTANTS[MUT]);
  const b=await pg.evaluate(()=>{loadP(0); const shipped=SRC_REFRAME_LIVE;
   const ents=(CURP.story.entries||[]).map(e=>e.behave||null);
   RIT.sel={}; RIT.order=[]; RIT.add=false; RIT.edit=null; setTab(TAB.RITUAL); SRC_REFRAME_LIVE=false; ritRender();
   const off={re:(RIT.sug||[]).some(x=>x.re), face:[...document.querySelectorAll('#flowleft .r9-sug .r9-rnm')].map(e=>e.textContent)};
   SRC_REFRAME_LIVE=true; ritRender();
   const R=SRC_REFRAME.delay, P=PRACTICE.filter(p=>p.k===R.pr)[0];
   const i=(RIT.sug||[]).findIndex(x=>x.re&&x.re.behave==='delay');
   /* ROUND 9: the card is a row in the left rail's Rituals, its name the
      press that opens the same pop-up, its + the old green; the red, the
      Dismiss, is in that pop-up, where it always also was */
   const nm=document.querySelector('#flowleft .r9-sug .r9-rowb[data-id="'+i+'"]'), li=nm&&nm.closest('.r9-row');
   const card={i, n:i>=0?RIT.sug[i].re.n:null, k:i>=0?RIT.sug[i].k:null, face:nm&&nm.querySelector('.r9-rnm').textContent, tipT:nm&&nm.getAttribute('data-tip-t'),
    tip:nm&&nm.getAttribute('data-tip'), aria:nm&&nm.getAttribute('aria-label'), yes:!!(li&&li.querySelector('.r9-pl[data-act="r9-sugadd"]')),
    h:li?Math.round(li.getBoundingClientRect().height):0,
    side:document.documentElement.scrollWidth>window.innerWidth+1};
   if(nm)nm.click();
   const sh=document.getElementById('sheet-card');
   const pop={head:sh&&(sh.querySelector('.sh-h')||{}).textContent, sub:sh&&(sh.querySelector('.rv-shs')||{}).textContent,
    why:sh?[...sh.querySelectorAll('li.src-ai')].map(e=>e.textContent):[], no:!!(sh&&sh.querySelector('[data-sh="bdrop"]'))};
   card.no=pop.no;
   sheetShut(); RIT.pop=null; ritRender();
   const j=(RIT.sug||[]).findIndex(x=>x.re&&x.re.behave==='delay');
   const yes=document.querySelector('#flowleft .r9-sug .r9-pl[data-id="'+j+'"]'); if(yes)yes.click();
   const added=ritPlans().some(p=>p.steps[0]===R.pr&&ritActive(p,ritToday0()));
   SRC_REFRAME_LIVE=shipped;
   return {ents, off, card, pop, added, R, P:P&&{nm:P.nm,min:P.min}};});
  ok(JSON.stringify(b.ents)==='[{"delay":1},{"delay":2}]','RW15: '+tag+'after a reload the record still carries both counts, so the boundary took them: '+JSON.stringify(b.ents));
  ok(!b.off.re&&b.off.face.indexOf(b.R.to)<0,'RW15: '+tag+'found three times but switched off, no reframe card is drawn: '+JSON.stringify(b.off.face));
  ok(b.card.i>=0&&b.card.n===3&&b.card.k===b.R.pr,'RW15: '+tag+'switched on, the journal calls for the delay reframe, counted across both entries: '+JSON.stringify(b.card));
  ok(b.card.face===b.R.to&&b.card.tipT===b.R.to&&b.card.tip===b.R.line,'RW15: '+tag+'the card\'s face is the reframe\'s name and its line is the name\'s meaning on hover and tap: '+JSON.stringify(b.card));
  ok(b.P&&b.card.aria.indexOf(b.P.nm)>=0&&b.card.yes&&b.card.no,'RW15: '+tag+'the accessible name still says the practice the + puts on the week, the + is on the row and Dismiss is in its pop-up: '+b.card.aria);
  ok(b.card.h>0&&b.card.h<=130&&!b.card.side,'RW15: '+tag+'the row is as short as the others and nothing scrolls sideways: '+b.card.h);
  ok(b.pop.head===b.R.to&&b.P&&b.pop.sub.indexOf(b.P.nm)===0,'RW15: '+tag+'the pop-up is headed by the reframe and names the practice under it: '+JSON.stringify(b.pop));
  ok(b.pop.why.some(w=>w.indexOf('Putting a thing off is in your journal 3 times.')>=0)&&b.pop.why.some(w=>w.indexOf(b.R.line)>=0),
   'RW15: '+tag+'the reasons say the count and the reframe line, both drawn through Source AI\'s mark: '+JSON.stringify(b.pop.why));
  ok(b.added,'RW15: '+tag+'its + puts the practice on the week');
  ok(err.length===0,'RW15: '+tag+'no page error: '+err.join(' | '));
  }catch(e){ok(false,'RW15: '+tag+'threw: '+e.message);}
  await pg.close();}

 /* ---- RW11: RITUALS TRAVEL WITH THE RECORD, 21 November, his words:
    "rituals travel with the record, they don't stay on the device." A
    browser holding plans and rows under the two old keys moves them onto the
    record the first time the page reads them, empties the old keys for that
    profile only, leaves a plan the boundary would refuse behind, and the
    export and a reload both carry what moved. ---- */
 {const {pg,err}=await open(1600,1000), tag='move ';
  try{
  const a=await pg.evaluate(()=>{
   loadP(0); CURP.practice.plans=[]; CURP.practice.sched=[]; pSave();
   const iso=new Date(Date.now()-3*86400000).toISOString(), me=CURP.id;
   const plan={id:'old1',steps:['box'],when:'',where:'',days:0,from:iso,stop:null,band:'Heart',track:'',rel:null,tc:null,tags:['Heart'],on:null,tm:null};
   const bad=Object.assign({},plan,{id:'old2',steps:['levitation']});
   const row={id:'aff',kind:'aff',on:[0,1,2,3,4],at:'',from:iso,days:0,ex:null,miss:null,ack:null,ans:[]};
   const other={['someone-else']:[Object.assign({},plan,{id:'theirs'})]};
   STORE.set('atuned-ritual-active',JSON.stringify(Object.assign({[me]:[plan,bad]},other)));
   STORE.set('atuned-ritual-sched',JSON.stringify({[me]:[row]}));
   const drawn=ritPlans().map(p=>p.id), rows=ritSched().map(r=>r.id);
   const side=JSON.parse(STORE.get('atuned-ritual-active')||'{}'), sideS=JSON.parse(STORE.get('atuned-ritual-sched')||'{}');
   const ex=JSON.parse(pExport()||'null');
   return {drawn, rows, recP:CURP.practice.plans.map(p=>p.id), recS:CURP.practice.sched.map(r=>r.id),
    sideMine:Object.prototype.hasOwnProperty.call(side,me), sideOther:!!side['someone-else'], sideS:Object.prototype.hasOwnProperty.call(sideS,me),
    exP:ex&&ex.practice&&ex.practice.plans.map(p=>p.id), exS:ex&&ex.practice&&ex.practice.sched.map(r=>r.id),
    exV:ex&&ex.practice&&ex.practice.v, V:PRACTICE_SCHEMA_V, me};});
  ok(a.recP.join()==='old1'&&a.drawn.join()==='old1','RW11: '+tag+'a plan held under the old key is on the record after the first read, and the one the boundary would refuse is left behind: '+JSON.stringify(a.recP));
  ok(a.recS.join()==='aff'&&a.rows.join()==='aff','RW11: '+tag+'the affirmation row held under the old key is on the record: '+JSON.stringify(a.recS));
  ok(!a.sideMine&&!a.sideS,'RW11: '+tag+'the old keys no longer hold this profile once the record has saved');
  ok(a.sideOther,'RW11: '+tag+'another profile\'s plans under the old key are not touched');
  ok(a.exP&&a.exP.join()==='old1'&&a.exS&&a.exS.join()==='aff'&&a.exV===a.V&&a.V>=2,'RW11: '+tag+'the export carries the plan and the row, at practice schema '+a.exV);
  await pg.reload({waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(300);
  const b=await pg.evaluate(()=>{loadP(0); const st=ritRead();
   return {plans:ritPlans().map(p=>p.id), side:STORE.get('atuned-ritual-active'),
    week:[0,1,2,3,4,5,6].some(i=>ritWeekDay(st.today+i,st).some(s=>s.nm==='Box Breathing'))};});
  ok(b.plans.join()==='old1'&&b.week,'RW11: '+tag+'after a reload the plan is read off the record and drawn on the week: '+JSON.stringify(b.plans));
  ok(err.length===0,'RW11: '+tag+'no page error: '+err.join(' | '));
  }catch(e){ok(false,'RW11: '+tag+'threw: '+e.message);}
  await pg.close();}
 await browser.close();
 console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
 process.exit(FAIL?1:0);})();
else module.exports={};
