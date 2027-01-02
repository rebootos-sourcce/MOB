const {chromium}=require('playwright');const path=require('path'),fs=require('fs'),http=require('http');
/* ============================================================
   THE AVATAR PAGE, BECOMING AND RELEASING, 1 January 2027.

     press    every control in the left menu and on the figure is pressed, and
              the list, the center and Insight are each asked if they changed
     never    the three layers stay pressable under every tile
     tags     one tag has two ends; added and taken off; an example keeps nothing
     three    Warrior, Creator, Leader: kit lines off and back, own lines kept
     keep     what a person writes is there after a reload and after an export
              and an import, and a record somebody edited badly is refused
     insight  an example shows its own written line; a real record shows its own
              words and number and nothing anybody made up; an empty one says so
     layers   RULE 9. The auric field on and off changes no pixel of the figure,
              the points, the vital energy or the white page, and does change the
              ground. Each other layer the same, for what stands in front of it
     words    nothing the product doesn't say
     phone    390 wide, one scroll, nothing cut, every press 44 high

   Run from the repo root:
     NODE_PATH=/opt/node-tools/node_modules node tests/avbecoming.js
   ============================================================ */
let P=0,F=0;const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};
/* over localhost, as tests/avkeep.js is: a page opened off disk loses its own sounds on a reload */
const html=fs.readFileSync(path.resolve(process.env.ATUNED_FILE||'source.html')), srv=http.createServer((q,s)=>{const y=q.url.split('?')[0]==='/source.html';s.writeHead(y?200:204,{'content-type':'text/html; charset=utf-8'});s.end(y?html:'');});
let FILE='';const wait=t=>new Promise(r=>setTimeout(r,t));
(async()=>{
await new Promise(r=>srv.listen(0,'127.0.0.1',r));FILE='http://localhost:'+srv.address().port+'/source.html?dev=1';
const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath(),args:['--renderer-process-limit=1']});
require('./net.js').guardBrowser(b);
const errs=[];
const open=async(w,h,ctx)=>{const c=ctx||await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'});
 if(!ctx)await c.addInitScript(require('./seed.js').FULL_SIGHT);
 const p=await c.newPage();p.setDefaultTimeout(180000);p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
 await p.goto(FILE,{waitUntil:'load'});await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:120000});
 await p.evaluate(()=>{
  /* the three columns as they stand: the list's markup, the center's own pixels, Insight's words and ground */
  window.xsee=()=>{const c=document.querySelector('#avsf'),l=document.querySelector('.avf-lnk'),i=document.getElementById('insight'),r=document.getElementById('avrail');let h=0;
   if(c&&c.width){const o=document.createElement('canvas');o.width=220;o.height=188;const g=o.getContext('2d');g.drawImage(c,0,0,220,188);const d=g.getImageData(0,0,220,188).data;for(let k=0;k<d.length;k++)h=(h*31+d[k])|0;}
   return {list:r?r.innerHTML:'',mid:h+(l?l.innerHTML:''),ins:(i?i.innerText:'')+getComputedStyle(document.getElementById('rpanel')).backgroundColor};};
  /* Insight's words against the ground really behind them, through every box up to the page, and whether its one press is on the page */
  window.xread=()=>{const n=c=>{const m=c.match(/[\d.]+/g).map(Number);return [m[0],m[1],m[2],m[3]===undefined?1:m[3]];},L=c=>{const v=c.slice(0,3).map(x=>(x/=255)<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4));return .2126*v[0]+.7152*v[1]+.0722*v[2];};let low=99,at='';
   document.querySelectorAll('#rpanel .lsec-hd span,#insight .avi-nm,#insight .avi-ns b,#insight .avi-ns span,#insight .avi-word,#insight .avi-num,#insight .avi-far,#insight .avi-pull p,#insight .avi-ln b,#insight h2,#insight .avi-q,#insight .avi-go span,#insight .avi-bt').forEach(e=>{if(!e.getClientRects().length)return;let g=[255,255,255],s=[];for(let p=e;p;p=p.parentElement){const c=n(getComputedStyle(p).backgroundColor);if(c[3]){s.push(c);if(c[3]===1)break;}}s.reverse().forEach(c=>{g=g.map((x,i)=>x*(1-c[3])+c[i]*c[3]);});
    const a=L(n(getComputedStyle(e).color)),b=L(g),k=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(k<low){low=k;at=e.className+' '+e.textContent.slice(0,20);}});
   const b=document.querySelector('.avi-bt'),p=document.getElementById('rpanel').getBoundingClientRect(),z=b&&b.getBoundingClientRect(),o=[...document.querySelectorAll('#rpanel .lsec-bd>*')].filter(e=>e.getClientRects().length&&e.getBoundingClientRect().height>4).map(e=>e.id);
   return {low:+low.toFixed(2),at,btn:!b||(z.bottom<=p.bottom+.5&&z.top>=p.top),has:!!b,only:o.join()};};
  window.xq=s=>document.querySelector(s);
  window.xwho=n=>{loadP(n==='You'?0:PEOPLE.findIndex(x=>x.nm===n));setTab(TAB.INTAKE);render();renderAvatar();};
  window.xhit=s=>{const e=typeof s==='string'?xq(s):s;if(!e)return false;e.click();return true;};});
 return p;};
const go=async(p,n)=>{await p.evaluate(n=>{xwho(n);xhit('[data-avtile=avatar]');xhit('[data-ava=whole]');},n);await wait(700);};
/* press one thing and say which of the three columns moved */
const press=async(p,s)=>{const a=await p.evaluate(()=>xsee());const hit=await p.evaluate(s=>xhit(s),s);await wait(160);const z=await p.evaluate(()=>xsee());
 return {hit,list:a.list!==z.list,mid:a.mid!==z.mid,ins:a.ins!==z.ins};};
const all3=(r,m)=>ok(r.hit&&r.list&&r.mid&&r.ins,m+': the list, the center and Insight all turn, '+JSON.stringify(r));

const p=await open(1920,1080);
console.log('=== press ===');
await go(p,'Marcus');
all3(await press(p,'[data-avway=rel]'),'Releasing');
/* CHANGED 2 January 2027 (his words: that whole left menu looks like nothing else in the rest of the site): the two sides no
   longer paint a ground each. The nav's pill says which is lit */
const half=()=>({n:document.querySelectorAll('.avr-half[aria-pressed=true]').length,lit:[...document.querySelectorAll('.avr-half')].map(x=>[x.getAttribute('aria-pressed'),getComputedStyle(x).backgroundColor])});
const one=await p.evaluate(half);
all3(await press(p,'[data-avway=be]'),'Becoming');
const day=await p.evaluate(half);
const pill=x=>x.lit.every(h=>h[1]===(h[0]==='true'?'rgb(126, 184, 212)':'rgba(0, 0, 0, 0)'));
ok(one.n===1&&day.n===1&&pill(one)&&pill(day)&&one.lit[0][0]!==day.lit[0][0],'one of the two is always lit, in the nav\u2019s own pill, '+JSON.stringify([one,day]));
const again=await press(p,'[data-avway=be]');ok(!again.mid&&!again.ins,'the lit one pressed again stays lit');
for(const side of ['be','rel']){
 await p.evaluate(s=>{xhit('[data-avway='+s+']');xhit('[data-ava=whole]');},side);await wait(160);
 for(const k of ['Crown','3rd Eye','Throat','Heart','Solar','Sacral','Root'])all3(await press(p,'[data-avrow="'+k+'"]'),side+' '+k);
 for(const k of ['Warrior','Creator','Leader']){await p.evaluate(()=>xhit('[data-ava=whole]'));await wait(160);all3(await press(p,'[data-avsubav='+k+']'),side+' '+k);}
 all3(await press(p,'[data-ava=whole]'),side+' All points');}
await p.evaluate(()=>xhit('[data-avway=be]'));
for(const k of ['6','3','0'])all3(await press(p,'.avf-pt:nth-of-type('+(7-k)+')'),'the figure\u2019s own point '+k);
for(const t of ['purpose','quest','questions']){
 await p.evaluate(()=>{xhit('[data-avtile=avatar]');xhit('[data-avrow=Root]');});await wait(160);
 all3(await press(p,'[data-avtile='+t+']'),'the '+t+' tile, from a picked point');
 for(const l of ['torus','aura','kund']){const o=await press(p,'[data-avlay='+l+']'),z=await press(p,'[data-avlay='+l+']');ok(o.hit&&o.mid&&o.list&&z.mid,t+': the '+l+' layer is there and changes the center, '+JSON.stringify(o));}
 /* CHANGED 2 January 2027: the layers stand in the tiles' own strip, and the strip ends over what the tile holds */
 const d=await p.evaluate(()=>{const r=x=>xq(x).getBoundingClientRect(),s=r('.avr-strip'),c=r('.avr-card'),L=[...document.querySelectorAll('[data-avlay]')].map(x=>x.getBoundingClientRect());return s.bottom<=c.top&&L.length===3&&L.every(q=>q.height>=44&&q.bottom<=s.bottom+.5);});
 ok(d,t+': the three layers stand in the strip, 44 high, over what the tile holds');}
/* every press the menu draws, in every state, moves something */
let n=0;const dead=[];
for(const who of ['Marcus','You'])for(const st of ['[data-avtile=avatar]','[data-avway=rel]','[data-avsubav=Leader]','[data-avrow=Heart]','[data-avtile=purpose]','[data-avtile=quest]','[data-avtile=questions]']){
 const at=async()=>{await p.evaluate(([w,s])=>{if(S.who!==(w==='You'?0:PEOPLE.findIndex(x=>x.nm===w)))xwho(w);if(AV.face==='iq')xhit('[data-avtile=avatar]');xhit('[data-avtile=avatar]');xhit('[data-ava=whole]')||xhit('[data-avtile=avatar]');xhit('[data-avway=be]');xhit(s);},[who,st]);await wait(60);};
 await at();
 const acts=await p.evaluate(()=>[...document.querySelectorAll('#avrail [data-ava]')].map(x=>x.dataset.ava));
 for(const a of acts){await at();const lit=await p.evaluate(a=>{const e=[...document.querySelectorAll('#avrail [data-ava]')].find(x=>x.dataset.ava===a);return e?e.getAttribute('aria-pressed')==='true'||e.getAttribute('aria-expanded')==='true':null;},a);if(lit===null)continue;
  const A=await p.evaluate(()=>xsee());await p.evaluate(a=>[...document.querySelectorAll('#avrail [data-ava]')].find(x=>x.dataset.ava===a).click(),a);await wait(40);const B=await p.evaluate(()=>xsee());n++;
  if(!lit&&A.list===B.list&&A.mid===B.mid&&A.ins===B.ins)dead.push(who+' '+st+' '+a);}}
ok(n>150&&!dead.length,n+' presses, and every one that was not already lit moved the page, dead: '+dead.slice(0,8).join(' ; '));

console.log('=== tags ===');
await go(p,'Ana');
const T=await p.evaluate(async()=>{const t=()=>[...document.querySelectorAll('.avr-tg')].map(x=>x.innerText.trim()),w=()=>new Promise(r=>setTimeout(r,60)),o={was:JSON.stringify((CURP.avatar||{}).tags||{})};
 xhit('[data-avway=be]');xhit('[data-avrow=Crown]');await w();o.start=t();xhit('.avr-ad');await w();const f=xq('.avr-in');o.focus=document.activeElement===f;f.value='cal';f.dispatchEvent(new Event('input',{bubbles:true}));o.list=[...document.querySelectorAll('.avr-pick button')].map(x=>x.innerText.trim());
 xhit('.avr-pick button');await w();o.on=t();xhit('[data-avway=rel]');await w();o.other=t();xhit('.avr-tg .avr-x');await w();o.off=t();xhit('[data-avway=be]');await w();o.offBe=t();o.now=JSON.stringify((CURP.avatar||{}).tags||{});return o;});
ok(T.focus&&T.list.length>=1&&T.list.every(x=>/cal/i.test(x)),'Add opens a box with the keyboard in it, and typing narrows the words, '+JSON.stringify(T.list));
ok(T.on.includes('Calm')&&!T.start.includes('Calm'),'Calm is put on at the crown, '+JSON.stringify(T.on));
ok(T.other.includes('Anger')&&!T.other.includes('Calm'),'its other end is Anger on the Releasing side, '+JSON.stringify(T.other));
ok(!T.off.includes('Anger')&&!T.offBe.includes('Calm'),'taken off one end, it is off both, '+JSON.stringify([T.off,T.offBe]));
ok(T.was===T.now,'an example\u2019s record is not touched');

console.log('=== insight, an example ===');
for(const [w,k,s,re,bt] of [['Marcus','Crown','be',/Five days out of six/,'Mark it done'],['Marcus','Crown','rel',/They go quiet/,'Release the anger'],['Ana','Solar','be',/ten minutes in the park/,'Mark it done'],['Gordon','Crown','rel',/The room went quiet/,'Start the release']]){
 await go(p,w);const o=await p.evaluate(([k,s])=>{xhit('[data-avway='+s+']');xhit('[data-avrow="'+k+'"]');const r=computeSeen().seats[BANDS.indexOf(k)];return {h:(xq('.avi h2')||{}).textContent||'',b:(xq('.avi-bt')||{}).textContent||'',n:(xq('.avi-num')||{}).textContent||'',real:s==='rel'?'':String(Math.round(r.ig*100+1e-9)),f:(xq('[data-avlink=feeling] b')||{}).textContent||''};},[k,s]);
 ok(re.test(o.h)&&o.b===bt&&o.n===o.real&&(s==='be')===!o.f,w+' '+k+' '+s+': its line, its press, the engine\u2019s number on Becoming and the chain on Releasing, '+JSON.stringify(o));}
const R=await p.evaluate(()=>{xhit('[data-avrow=Root]');const b=xq('.avi-bt');if(!b)return {};b.click();const i=(RUN.plan||RUN.ids||[]),o={open:RUN.open,at:JSON.stringify(RUN.plan||[]).slice(0,80),seat:BY[parseInt((RUN.plan||[])[0],10)]};o.seat=o.seat&&o.seat.b;relClose&&relClose();return o;});
ok(R.open&&R.seat==='Root','the release opens at the picked point, '+JSON.stringify(R));
/* the press says a feeling and opens on that feeling, for every example, at every point and the three */
const Nm=[];for(const w of ['Marcus','Ana','Gordon','Tomas']){await go(p,w);Nm.push(...await p.evaluate(w=>{const out=[];xhit('[data-avway=rel]');for(const s of ['[data-ava=whole]',...BANDS.map(b=>'[data-avrow="'+b+'"]'),...['Warrior','Creator','Leader'].map(k=>'[data-avsubav='+k+']')]){xhit('[data-ava=whole]');xhit(s);const b=xq('.avi-bt');if(!b)continue;const n=BY[+b.dataset.avin],m=/^Release the (.+)$/.exec(b.textContent);out.push([w,s,b.textContent,n&&n.cf,!!n&&n.sq>0&&(!m||insNoun(n.cf)===m[1]||m[1]==='grief'&&n.cf==='Sad')]);}return out;},w));}
ok(Nm.length>30&&Nm.every(x=>x[4]),'a release button opens on the feeling it names, '+JSON.stringify(Nm.filter(x=>!x[4])));
await go(p,'Marcus');
const M=await p.evaluate(()=>{xhit('[data-avway=be]');xhit('[data-avrow=Crown]');const e=()=>(CURP.practice&&CURP.practice.evidence||[]).length,a=e();xhit('.avi-bt');const t=xq('.avi-bt').textContent;return {t,same:a===e()};});
ok(M.t==='Done'&&M.same,'Mark it done on an example turns on the screen and writes nothing, '+JSON.stringify(M));

console.log('=== a real record ===');
await go(p,'You');
const E=await p.evaluate(()=>{const t=xq('#insight').innerText;xhit('[data-avrow=Heart]');const u=xq('#insight').innerText;xhit('[data-avway=rel]');const v=xq('#insight').innerText;xhit('[data-avway=be]');return [t,u,v,[...document.querySelectorAll('[data-avrow]')].map(x=>x.innerText).join(' ')];});
ok(E.slice(0,3).every(t=>/Not read yet\./.test(t))&&E.every(t=>!/\d/.test(t)),'an empty record says it is not read yet, and shows no number, in Insight or on a row, '+JSON.stringify(E));
const QA=await p.evaluate(()=>{xhit('[data-avtile=quest]');const a=!!xq('[data-qask=start]');xhit('[data-qask=start]');const z=/1 of 12/.test(xq('#qstrail').textContent);xhit('[data-qask=stop]');xhit('[data-avtile=avatar]');return [a,z];});
ok(QA[0]&&QA[1],'Answer twelve questions is on the Quest tile of a record without them, and starts, '+JSON.stringify(QA));
const made=await p.evaluate(()=>{const pr=blankProfile('Real person'),at=new Date(Date.now()-864e5).toISOString(),k={L:0,A:0,E:0};
 pr.intake.reads=QZ_ITEMS.map(it=>({item:it.id,ver:qzVer(it),lens:qzLens(it.kind,k[it.kind]++,1),round:1,v:4,at,via:'tap',sup:false}));pr.intake.rounds=[at,null,null];
 CHILD.forEach(c=>{pr.axes[c.nm]={held:c.nm==='Anger'?8:c.nm==='Fear'?7:2,opp:0};});
 pr.story.entries=[{t:at,text:'I was angry with my brother and my chest went tight.'}];
 const ok=pImport(JSON.stringify(pr));setTab(TAB.INTAKE);render();renderAvatar();return {ok:!!ok,err:IMPORT_ERR,own:avOwn(),un:computeSeen().unread};});
ok(made.ok&&made.own&&!made.un,'a real record is open, '+JSON.stringify(made));
await wait(500);
const G=await p.evaluate(()=>{const o={};xhit('[data-avway=rel]');xhit('[data-avrow=Heart]');o.h=(xq('.avi h2')||{}).textContent||'';o.q=(xq('.avi-q')||{}).textContent||'';o.b=(xq('.avi-bt')||{}).textContent||'';xhit('[data-avrow=Crown]');o.h2=(xq('.avi h2')||{}).textContent||'';xhit('[data-avway=be]');o.h3=(xq('.avi h2')||{}).textContent||'';o.b3=(xq('.avi-bt')||{}).textContent||'';o.d3=(xq('.avi-go>span')||{}).textContent||'';o.ask=AV_ASK.Crown.ask[1];return o;});
/* CHANGED 2 January 2027 (his words: the insight needs to be more meaningful): where nobody wrote a line, the stage's own line
   stands (engine/data/avstages.js), and nothing else is said about them */
const SL=await p.evaluate(()=>[avStageOf(avState(),'Heart').line,avStageOf(avState(),'Crown').line]);
ok(G.h===SL[0]&&/my chest went tight/.test(G.q)&&/^Release /.test(G.b),'their own sentence at the heart and a release, and no line but the stage\u2019s own, '+JSON.stringify(G));
/* CHANGED 1 January 2027, design's second check: Becoming asks the point's own question there, and still says nothing about them */
ok(G.h2===SL[1]&&G.h3===SL[1]&&G.d3===G.ask&&G.b3==='Answer it','nothing written at the crown: the stage\u2019s line stands, and Becoming asks the point\u2019s question over Answer it, '+JSON.stringify(G));
const say=async(sel,v)=>{await p.evaluate(s=>xhit(s),sel);await p.keyboard.type(v);await p.keyboard.press('Enter');await wait(80);};
await p.evaluate(()=>{xhit('[data-avrow=Crown]');xhit('.avr-ad');});await p.evaluate(()=>xhit('.avr-pick button'));
await p.evaluate(()=>xhit('[data-avsubav=Leader]'));
await say('[data-ava="add|be"]','I ask before I fix');await say('[data-ava="add|goals"]','Let one draft stand');
await p.evaluate(()=>{xhit('[data-ava^="kit|Leader|gift"]');xhit('[data-avway=rel]');});await say('[data-ava="add|sets"]','A late reply');
await p.evaluate(()=>xhit('[data-avtile=purpose]'));await say('[data-ava="add|soul"]','honesty');
await p.evaluate(()=>{AV.open.b='family';renderAvatar();});await say('[data-ava="add|family"]','No calls at dinner');
const K=await p.evaluate(()=>{const g=()=>JSON.stringify([CURP.avatar.subs,CURP.avatar.tags,CURP.purpose.soul,CURP.purpose.sides.family]),a=g(),x=pExport(),t=typeof x==='string'?x:JSON.stringify(saveProfile(CURP)),v=validateProfile(JSON.parse(t)),bad=JSON.parse(t);bad.avatar.subs.Boss={};const w=JSON.parse(t);w.avatar.subs.Leader.goals=[7];
 return {a,imp:v.ok&&JSON.stringify([v.profile.avatar.subs,v.profile.avatar.tags,v.profile.purpose.soul,v.profile.purpose.sides.family]),errs:v.errs,no:[validateProfile(bad).ok,validateProfile(w).ok],id:CURP.id};});
ok(/I ask before I fix/.test(K.a)&&/Let one draft stand/.test(K.a)&&/A late reply/.test(K.a)&&/"off":\["gift"\]/.test(K.a)&&/honesty/.test(K.a)&&/No calls at dinner/.test(K.a),'what was typed is on the record, '+K.a.slice(0,260));
const flat=x=>JSON.stringify(x,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.keys(v).sort().reduce((o,n)=>(o[n]=v[n],o),{}):v);
ok(K.imp&&flat(JSON.parse(K.imp))===flat(JSON.parse(K.a)),'an export read back in has all of it, '+JSON.stringify(K.errs||''));
ok(K.no[0]===false&&K.no[1]===false,'a part that isn\u2019t one of the three, and a goal that isn\u2019t words, are refused');
const did=await p.evaluate(()=>{const e=()=>(CURP.practice.evidence||[]).length;xhit('[data-avtile=avatar]');xhit('[data-avway=be]');xhit('[data-ava=whole]');xhit('[data-avsubav=Leader]');const a=e(),d=xq('#insrd').innerText;xhit('.avi-bt');const b=e();xhit('.avi-bt');return {d,a,b,c:e(),t:xq('.avi-bt').textContent};});
ok(/Let one draft stand/.test(did.d)&&did.b===did.a+1&&did.c===did.b&&did.t==='Done','Mark it done writes one row, once a day, for the goal they wrote, '+JSON.stringify(did));
const rm=await p.evaluate(()=>{xhit('[data-ava^="own|goals|0"]');const a=CURP.avatar.subs.Leader.goals.length;xhit('[data-ava="kit|Leader|gift"]');return [a,CURP.avatar.subs.Leader.off.length];});
ok(rm[0]===0&&rm[1]===0,'a goal comes off and a kit line comes back, '+JSON.stringify(rm));
await p.evaluate(()=>{xhit('[data-avtile=questions]');});
const tests=await p.evaluate(()=>{const o={t:[...document.querySelectorAll('#avrail [data-avtest]')].map(x=>x.getAttribute('data-avtest')),h:[...document.querySelectorAll('#avrail [data-avtest]')].map(x=>x.getBoundingClientRect().height)};xhit('[data-avtest=signal]');o.open=!!xq('#ft');if(typeof ftClose==='function')ftClose();xhit('[data-avtile=quest]');o.arch=[...document.querySelectorAll('[data-qarch]')].length;
 o.full=[...document.querySelectorAll('[data-qarch]')].map(x=>x.dataset.qarch).every(n=>{xhit('[data-qarch="'+n+'"]');return /Purpose/.test((xq('.qst-ab')||{}).textContent||'')&&/Challenge/.test(xq('.qst-ab').textContent);});return o;});
ok(tests.t.join()==='signal,observer'&&tests.h.every(h=>h>=44)&&tests.open,'the Signal and Observer tests are under Refine CQ and open, '+JSON.stringify(tests));
ok(tests.arch===12&&tests.full,'twelve archetypes each open their page, '+JSON.stringify(tests));
await p.reload();await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:120000});
const back=await p.evaluate(id=>{const q=PROFILES.find(x=>x.id===id);return q?JSON.stringify([q.avatar.subs,q.purpose.soul]):'gone';},K.id);
ok(/I ask before I fix/.test(back)&&/honesty/.test(back),'it is there after a reload, '+back.slice(0,160));
const pc=p.context();await p.close();await pc.close();

console.log('=== layers, rule 9 ===');
const q=await open(1920,1080);
for(const who of ['Ana','Gordon','Marcus'])for(const side of ['be','rel']){
 await go(q,who);
 const o=await q.evaluate(async side=>{
  const c=xq('#avsf'),g=c.getContext('2d',{willReadFrequently:true}),w=c.width,h=c.height,sc=w/c.clientWidth,A=AVC.where(0),cz=A.cz*sc,ox=A.ox*sc,oy=A.oy*sc,nap=()=>new Promise(r=>setTimeout(r,140));
  xhit('[data-avway='+side+']');xhit('[data-ava=whole]');await nap();
  const set=async L=>{for(const k of ['torus','aura','kund'])if((xq('[data-avlay='+k+']').getAttribute('aria-pressed')==='true')!==!!L[k])xhit('[data-avlay='+k+']');await nap();const u=document.createElement('canvas');u.width=w;u.height=h;const d=u.getContext('2d');d.fillStyle='#223';d.fillRect(0,0,w,h);document.querySelectorAll('#avfig canvas').forEach(x=>{const r=x.getBoundingClientRect(),z=xq('#avfig').getBoundingClientRect();d.globalCompositeOperation=getComputedStyle(x).mixBlendMode==='screen'?'screen':'source-over';d.drawImage(x,(r.left-z.left)*sc,(r.top-z.top)*sc,r.width*sc,r.height*sc);});return d.getImageData(0,0,w,h).data;};
  const mask=f=>{const u=document.createElement('canvas');u.width=w;u.height=h;const d=u.getContext('2d');d.setTransform(cz,0,0,cz,ox,oy);f(d);const m=d.getImageData(0,0,w,h).data,z=new Uint8Array(w*h);for(let i=0;i<z.length;i++)z[i]=m[i*4+3]===255&&1;return z;};
  const S0=8.097988,body=mask(d=>{const P2=new Path2D();P2.addPath(new Path2D(bmOutline1()),new DOMMatrix([S0,0,0,S0,AVC.CX-50.05*S0,59.05]));d.fill(P2);d.globalCompositeOperation='destination-out';d.lineWidth=5;d.stroke(P2);}),disc=mask(d=>{AVC.SY.forEach(y=>{d.beginPath();d.arc(AVC.CX,y,12,0,7);d.fill();});});
  const bare=await set({}),vit=await set({kund:1}),aur=await set({kund:1,aura:1}),tor=await set({kund:1,torus:1}),all=await set({kund:1,aura:1,torus:1});
  const n=(a,b,t)=>{let k=0,m=0;for(let i=0;i<w*h;i++){const d=Math.max(Math.abs(a[i*4]-b[i*4]),Math.abs(a[i*4+1]-b[i*4+1]),Math.abs(a[i*4+2]-b[i*4+2]));if(t(i)&&d){k++;if(d>m)m=d;}}return [k,m];};
  const flow=new Uint8Array(w*h);for(let i=0;i<w*h;i++)flow[i]=body[i]&&(bare[i*4]!==vit[i*4]||bare[i*4+2]!==vit[i*4+2])?1:0;
  return {aBody:n(vit,aur,i=>body[i]),aDisc:n(vit,aur,i=>disc[i]),aFlow:n(vit,aur,i=>flow[i]),aOut:n(vit,aur,i=>!body[i]),tDisc:n(vit,tor,i=>disc[i]),tOut:n(vit,tor,i=>1),vIn:n(bare,vit,i=>body[i]),flow:flow.reduce((a,b)=>a+b,0),
   over:n(tor,all,i=>body[i])};},side);
 ok(o.aBody[0]===0&&o.aDisc[0]===0&&o.aFlow[0]===0&&o.over[0]===0,who+' '+side+': the auric field changes no pixel of the figure, the points or the vital energy, '+JSON.stringify(o));
 ok(o.aOut[0]>20000,who+' '+side+': and it does change the ground behind them, '+o.aOut[0]);
 ok(o.tDisc[0]===0&&o.tOut[0]>20000,who+' '+side+': the torus leaves the points as they were and is there, '+JSON.stringify([o.tDisc,o.tOut]));
 ok(o.vIn[0]>1000,who+' '+side+': the vital energy is there, '+o.vIn[0]);}
/* the white page round the stage, and the two columns */
const shot=async()=>(await q.screenshot({clip:{x:0,y:0,width:1920,height:118}})).toString('base64').length+'|'+(await q.screenshot({clip:{x:396,y:118,width:12,height:960}})).toString('base64')+(await q.screenshot({clip:{x:1512,y:118,width:12,height:960}})).toString('base64');
await q.evaluate(()=>{['torus','aura','kund'].forEach(k=>{if(xq('[data-avlay='+k+']').getAttribute('aria-pressed')!=='true')xhit('[data-avlay='+k+']');});document.activeElement.blur();});await wait(300);const on=await shot();
await q.evaluate(()=>{['torus','aura','kund'].forEach(k=>xhit('[data-avlay='+k+']'));document.activeElement.blur();});await wait(300);ok(on===await shot(),'the white page is the same with every layer on and every layer off');
await q.evaluate(()=>['torus','aura','kund'].forEach(k=>xhit('[data-avlay='+k+']')));

{const Z=[];for(const w of ['Marcus','Ana','Gordon','Tomas','You']){await go(q,w);for(const s of ['be','rel']){await q.evaluate(s=>xhit('[data-avway='+s+']'),s);await wait(450);Z.push([w,s,await q.evaluate(()=>xread())]);}}
ok(Z.every(z=>z[2].low>=4.5&&z[2].btn&&z[2].has&&z[2].only==='insharm,sumhello,insdisp'),'1920: Insight reads on its own ground, its press is on the page and nothing else stands in the column, '+JSON.stringify(Z.filter(z=>!(z[2].low>=4.5&&z[2].btn&&z[2].has&&z[2].only==='insharm,sumhello,insdisp'))));}
console.log('=== plans, storage and stillness ===');
/* from tests/avatarwhole.js, which read them off the old rail: what a plan opens, and what a browser that won't save says */
{const c=await b.newContext({viewport:{width:1600,height:1000},reducedMotion:'reduce'}),t=await open(1600,1000,c);await go(t,'Marcus');
 const o=await t.evaluate(async()=>{const nap=ms=>new Promise(r=>setTimeout(r,ms)),all=()=>['torus','aura','kund'].map(k=>{const e=xq('[data-avlay='+k+']');return [k,e.getAttribute('aria-disabled')==='true',e.getBoundingClientRect().height>=44,e.getAttribute('aria-pressed')==='true'];});
  const at=async n=>{CURP.plan={tier:n,status:'active'};render();renderAvatar();await nap(80);return all();};
  /* one paid plan since 29 December: Tier 0 opens none of the three, Tier 1 every one */
  const z={free:await at('free'),one:await at('one')};await at('free');const a=xsee().mid;xhit('[data-avlay=torus]');await nap(80);z.dead=a===xsee().mid;
  await at('one');['torus','aura','kund'].forEach(k=>{if(xq('[data-avlay='+k+']').getAttribute('aria-pressed')!=='true')xhit('[data-avlay='+k+']');});await nap(200);const on=xsee().mid;z.lapsed=await at('free');await nap(200);z.gone=on!==xsee().mid;
  await at('one');const was=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new Error('full');};status('');try{xhit('[data-avlay=aura]');}finally{Storage.prototype.setItem=was;}z.said=document.getElementById('status').textContent;
  const h=xsee().mid;await nap(900);z.still=h===xsee().mid;return z;});
 const lk=(x,k)=>x.find(y=>y[0]===k)[1];
 ok(['torus','aura','kund'].every(k=>lk(o.free,k)&&!lk(o.one,k)),'Tier 0 opens none of the three layers and Tier 1 opens every one, '+JSON.stringify(o));
 ok([o.free,o.one].every(x=>x.every(y=>y[2]))&&o.dead,'a locked one keeps its 44 and its press does nothing');
 ok(o.lapsed.every(x=>!x[3])&&o.gone,'a plan that lapses takes them off the figure, '+JSON.stringify(o.lapsed));
 ok(/did not save which layers/.test(o.said),'a layer choice the browser will not keep is said, '+o.said);
 ok(o.still,'under reduced motion the figure stands still');await c.close();}
console.log('=== seven rows on a screen 800 high ===');
/* a person at 1280 by 800 had Sacral and Root under the screen's foot (2 January 2027): Whole and all seven, eight rows, stand in sight */
{const c=await b.newContext({viewport:{width:1280,height:800}}),t=await open(1280,800,c),bad=[];
 for(const n of ['Marcus','Ana','Gordon','Tomas']){await go(t,n);
  const r=await t.evaluate(async()=>{const nap=()=>new Promise(r=>setTimeout(r,60)),out=[];xhit('[data-avtile=avatar]');for(const s of ['be','rel']){xhit('[data-avway='+s+']');await nap();const R=xq('.avr-rows').getBoundingClientRect(),foot=Math.min(R.bottom,innerHeight),seen=[...document.querySelectorAll('#avrail [data-avrow]')].filter(x=>{const q=x.getBoundingClientRect();return q.height>=44&&q.top>=R.top-1&&q.bottom<=foot+1;}).length,small=[...document.querySelectorAll('#avrail button')].filter(x=>{const q=x.getBoundingClientRect();return q.width&&q.height<43.5;}).length;out.push([s,seen,small]);}xhit('[data-avway=be]');return out;});
  for(const x of r)if(x[1]!==10||x[2])bad.push([n,...x]);}
 ok(!bad.length,'Whole, the seven, and the rows above the crown and below the root stand in sight at 1280 by 800, and no press is under 44, '+JSON.stringify(bad.slice(0,4)));
 await c.close();}
console.log('=== the field leans ===');
/* 2 January 2027, his words: a little more collapsed or more expressed on one side, and maybe show their masculine and
   feminine percent. The share is balance()'s two means over their sum; masculine is the screen's left, as the Body page
   draws it. The layer is behind him (rule 9): the figure, the points and the vital energy are the same pixels with the
   lean on and off, and the field is not */
{for(const [w,h] of [[1920,1080],[390,844]]){const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'});await c.addInitScript(require('./seed.js').FULL_SIGHT);const t=await open(w,h,c);
 for(const who of ['Marcus','Abraham','Derek','Lance 50','Rosa','You']){await go(t,who);
  const o=await t.evaluate(()=>{
   const B=balance(),sum=B.outMean+B.inMean,m=B.read&&sum?Math.round(B.outMean/sum*100):null,F=document.getElementById('avfig').getBoundingClientRect();
   const txt=[...document.querySelectorAll('.avf-bal [data-avbal]')].map(x=>{const q=x.getBoundingClientRect();return {k:x.dataset.avbal,t:x.innerText,x:q.left,in:q.left>=F.left&&q.right<=F.right&&q.bottom<=F.bottom&&x.scrollWidth<=x.clientWidth+1};});
   if(typeof AVC.sides!=='function')return {m,txt,missing:true};
   const cv=xq('#avsf'),sp=xq('#avspine'),W=cv.width,H=cv.height,sc=W/cv.clientWidth,A=AVC.where(0),cz=A.cz*sc,ox=A.ox*sc,oy=A.oy*sc,mid=ox+AVC.CX*cz,S0=8.097988;
   const mask=f=>{const u=document.createElement('canvas');u.width=W;u.height=H;const d=u.getContext('2d');d.setTransform(cz,0,0,cz,ox,oy);f(d);const a=d.getImageData(0,0,W,H).data,z=new Uint8Array(W*H);for(let i=0;i<z.length;i++)z[i]=a[i*4+3]?1:0;return z;};
   const body=mask(d=>{const P=new Path2D();P.addPath(new Path2D(bmOutline1()),new DOMMatrix([S0,0,0,S0,AVC.CX-50.05*S0,59.05]));d.fill(P);}),disc=mask(d=>AVC.SY.forEach(y=>{d.beginPath();d.arc(AVC.CX,y,12,0,7);d.fill();}));
   const shot=v=>{AVC.sides(v);AVC.still();return {f:cv.getContext('2d').getImageData(0,0,W,H).data,s:sp.getContext('2d').getImageData(0,0,sp.width,sp.height).data};};
   const diff=(a,b,i)=>Math.max(Math.abs(a[i*4]-b[i*4]),Math.abs(a[i*4+1]-b[i*4+1]),Math.abs(a[i*4+2]-b[i*4+2]),Math.abs(a[i*4+3]-b[i*4+3]));
   const look=avLook();AVC.look(Object.assign({},look,{lay:[0,0,1]}));const bare=shot(null);AVC.look(look);
   const even=shot(null),half=shot(50),on=shot(m);
   /* how far out the field reaches on each side of him */
   const reach=f=>{let l=0,r=0;for(let i=0;i<W*H;i++)if(diff(f.f,bare.f,i)>8){const x=i%W-mid;if(-x>l)l=-x;if(x>r)r=x;}return [l/cz,r/cz];};
   let fig=0,pts=0,out=0,vit=0,h50=0;for(let i=0;i<W*H;i++){if(diff(even.f,on.f,i)){if(body[i])fig++;else out++;if(disc[i])pts++;}if(diff(even.f,half.f,i))h50++;}
   for(let i=0;i<even.s.length;i++)if(even.s[i]!==on.s[i])vit++;
   return {m,txt,bal:AVC.bal,fig,pts,vit,out,h50,was:reach(even).map(Math.round),now:reach(on).map(Math.round)};});
  const tag=w+' '+who+' ('+o.m+'): ',say=JSON.stringify(Object.assign({},o,{txt:o.txt.map(x=>x.t.replace(/\s+/g,' '))}));
  if(o.m===null){ok(!o.missing&&!o.txt.length&&o.bal===null&&!o.out&&!o.fig,tag+'nobody has read them, so the field is even and no percent shows, '+say);continue;}
  const a=o.txt[0],z=o.txt[1],n=x=>x?+((x.t.match(/(\d+)%/)||[])[1]):NaN;
  ok(o.txt.length===2&&a.k==='m'&&z.k==='f'&&/Masculine/.test(a.t)&&/Feminine/.test(z.t)&&n(a)===o.m&&n(a)+n(z)===100&&a.x<z.x&&a.in&&z.in,tag+'Masculine at the left foot and Feminine at the right, the real shares, adding to 100, '+say);
  ok(!o.missing&&!o.fig&&!o.pts&&!o.vit,tag+'the figure, the points and the vital energy are the same pixels with the lean on and off, '+say);
  if(o.missing){ok(false,tag+'the field leans');continue;}
  if(o.m===50){ok(!o.out&&!o.h50,tag+'and at 50 and 50 the field is even, '+say);continue;}
  const s=o.m>50?0:1,k=1-s;
  ok(!o.h50&&o.out>500&&o.now[s]>=o.was[s]-1&&o.now[k]<o.was[k]-2,tag+'the field is fuller on the side they lean to and drawn in on the other, '+say);}
 await c.close();}}
console.log('=== the three are tiles, and six fit in one row ===');
/* 2 January 2027, later the same day: the buttons just need to be consistent with the rest of the site. Warrior, Creator and
   Leader are the Field's tile, a white mark on the Compass's deep seat colors, no word under it, the name on the heading, the
   hover tip and for a screen reader. The product has three, so the gate gives itself six */
{for(const [w,h] of [[1920,1080],[1440,900],[1280,800],[390,844]]){const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'});await c.addInitScript(require('./seed.js').FULL_SIGHT);const t=await open(w,h,c);
 const look=()=>t.evaluate(()=>{const g=xq('.avr-three'),T=[...g.querySelectorAll('.avr-sub')],r=x=>x.getBoundingClientRect(),P=r(xq('#avrail'));
  return {n:T.length,rows:new Set(T.map(x=>Math.round(r(x).top))).size,cut:T.filter(x=>r(x).right>P.right+4.5||r(x).left<P.left-4.5).length,
   words:T.filter(x=>x.innerText.trim()).length,named:T.every(x=>x.getAttribute('aria-label')&&x.getAttribute('data-tip')),
   small:Math.round(Math.min(...T.map(x=>r(x).height))),
   tile:T.map(x=>getComputedStyle(x,'::before').backgroundColor),mark:[...new Set(T.map(x=>getComputedStyle(x).color))]};});
 await go(t,'Marcus');const three=await look();
 await t.evaluate(()=>{[['Healer','Warrior'],['Lover','Creator'],['Sage','Ruler']].forEach(([k,a],i)=>AVM_SUBS.push({k,a,g:AVM_SUBS[i].g,ic:AVM_SUBS[i].ic}));});
 await go(t,'Marcus');const six=await look();
 ok(three.n===3&&three.rows===1&&!three.cut&&!three.words&&three.named&&three.small>=44&&three.tile.join('|')==='rgb(200, 54, 47)|rgb(180, 88, 12)|rgb(133, 101, 0)'&&three.mark.join()==='rgb(255, 255, 255)',w+'x'+h+': three tiles in one row, deep red, orange and yellow, a white mark, no word under it, named, 44 high, '+JSON.stringify(three));
 ok(six.n===6&&six.rows===1&&!six.cut&&!six.words&&six.small>=44,w+'x'+h+': six fit in one row, '+JSON.stringify(six));
 const o=await t.evaluate(async()=>{xhit('[data-avsubav=Sage]');await new Promise(r=>setTimeout(r,120));return !!xq('.avr-sheet')&&xq('.avr-kinds .avr-lit').textContent==='Sage';});
 ok(o,w+'x'+h+': a tile opens the same way, and its name stands on the heading');
 await c.close();}}
console.log('=== the stages, the path and the tiles ===');
/* 2 January 2027, his words: "show our stages to be coming as opposed to saying like 46%", "the insight, needs to be more
   meaningful", "the buttons just need to be consistent with the rest of the site". The cutoffs and the five words are written
   out here again on purpose, so a change to the data file cannot move them unseen */
{const CUT=[0,.2,.4,.6,.8],WORD=['Stirring','Opening','Steadying','Flowing','Embodied'],WHO=['Marcus','Ana','Gordon','Tomas','Derek','Abraham','Rosa','Lance 50'];
 const c=await b.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});await c.addInitScript(require('./seed.js').FULL_SIGHT);const t=await open(1920,1080,c),S=[],L=[],P=[],W=[];let links={feeling:0,saboteur:0,complex:0},rows=0;
 for(const n of WHO){await go(t,n);
  const r=await t.evaluate(async([CUT,WORD])=>{const nap=()=>new Promise(r=>setTimeout(r,60)),o={s:[],l:[],p:[],w:[],links:{feeling:0,saboteur:0,complex:0},rows:0},R=computeSeen();
   const stage=v=>CUT.filter(c=>v+1e-9>=c).length-1,pct=v=>String(Math.round(v*100+1e-9)),leaf=x=>x.parts?[].concat(...x.parts.map(leaf)):[x];
   xhit('[data-avway=be]');xhit('[data-ava=whole]');await nap();
   for(const k of ['whole',...BANDS]){if(k!=='whole'){xhit('[data-avrow="'+k+'"]');await nap();}
    const row=xq('[data-avrow="'+k+'"]'),tail=row.querySelector('.fr-v').textContent,st=row.querySelector('[data-avstage]'),word=(xq('.avi-word')||{}).textContent,h=(xq('.avi h2')||{}).textContent||'';
    if(R.unread){if(st||xq('.avi-stg')||/\d/.test(tail))o.s.push([k,'unread',tail]);continue;}
    const v=k==='whole'?R.CQ/100:R.seats[BANDS.indexOf(k)].ig,i=stage(v);o.rows++;
    const say=PEOPLE[S.who]&&(AV_SAY[PEOPLE[S.who].nm]||{})[k],want=say&&say.be&&say.be.h||(typeof AV_STAGES!=='undefined'?AV_STAGES.lines[k][i]:'NO STAGES');
    if(/[\d%]/.test(tail)||!st||+st.dataset.avstage!==i||tail!==WORD[i]||st.querySelectorAll('i').length!==5||st.querySelectorAll('i.on').length!==i+1||word!==WORD[i]||(xq('.avi-num')||{}).textContent!==(k==='whole'?String(Math.round(R.CQ+1e-9)):pct(v))||h!==want||/\d%/.test(xq('#insrd').innerText))o.s.push([k,tail,word,i,h.slice(0,30)]);
    const pl=xq('.avi-pull p');if(pl){const m=/^(.+), and it feeds (.+)\.$/.exec(pl.textContent),sab=m&&R.sabs.filter(x=>x.nm===m[2]&&!x.unnamed)[0];
     if(!sab||!leaf(sab).some(x=>(k==='whole'||x.b===k)&&x.held>0&&x.cf&&insNoun(x.cf)===m[1].toLowerCase()))o.p.push([k,pl.textContent]);}
    if(k==='whole'){const v7=BANDS.map((b,j)=>+pct(R.seats[j].ig)),hi=Math.max(...v7),lo=Math.min(...v7),one=x=>v7.filter(y=>y===x).length===1,top=one(hi)?AV_OF[BANDS[v7.indexOf(hi)]].nm:'',low=one(lo)?BANDS[v7.indexOf(lo)]:'';
     const want=[top&&top+' is furthest along.',low&&AV_OF[low].nm+' is where it slows down.'].filter(Boolean).join(' '),got=(xq('.avi-far')||{}).textContent||'';if(got!==want)o.w.push([got,want]);
     const bt=xq('.avi-bt[data-avi=low]');if(low){if(!bt||bt.textContent!=='Open '+AV_OF[low].nm)o.w.push(['button',bt&&bt.textContent]);else{bt.click();await nap();if((xq('[data-avrow="'+low+'"]')||{}).getAttribute('aria-expanded')!=='true')o.w.push(['did not open',low]);xhit('[data-ava=whole]');await nap();}}}
    else{xhit('[data-ava=whole]');await nap();}}
   xhit('[data-avway=rel]');await nap();
   for(const k of ['whole',...BANDS]){xhit('[data-ava=whole]');if(k!=='whole')xhit('[data-avrow="'+k+'"]');await nap();
    const e=[...document.querySelectorAll('.avi-chain [data-avlink]')],bt=xq('.avi-bt[data-avin]');if(R.unread||!bt){if(e.length&&R.unread)o.l.push([k,'unread']);continue;}
    const nd=BY[+bt.dataset.avin],nm=e.map(x=>x.querySelector('b').textContent),kinds=e.map(x=>x.dataset.avlink).join();e.forEach(x=>{o.links[x.dataset.avlink]++;if(!x.querySelector('svg path'))o.l.push([k,'no mark',x.textContent]);});
    const named=R.sabs.filter(x=>!x.unnamed&&!x.over&&leaf(x).indexOf(nd)>=0),sab=named.filter(x=>x.nm===nm[1])[0],cx=sab?R.cxs.filter(x=>x.parts.some(p=>p.nm===sab.nm)):[];
    const good=nm.length&&(nm[0].toLowerCase()===insNoun(nd.cf)||nd.cf==='Sad'&&nm[0]==='Grief')&&nd.held>0&&(named.length?!!sab&&kinds===(cx.length?'feeling,saboteur,complex':'feeling,saboteur')&&(!cx.length||cx.some(x=>x.nm===nm[2])):kinds==='feeling');
    if(!good)o.l.push([k,nd.k,kinds,nm,named.map(x=>x.nm)]);}
   return o;},[CUT,WORD]);
  r.s.forEach(x=>S.push([n,...x]));r.l.forEach(x=>L.push([n,...x]));r.p.forEach(x=>P.push([n,...x]));r.w.forEach(x=>W.push([n,...x]));rows+=r.rows;for(const k in links)links[k]+=r.links[k];}
 ok(!S.length&&rows>=48,'no percent on any row, each stage is its cutoff, five steps filled to it, the number small and the line in Insight, '+rows+' rows, '+JSON.stringify(S.slice(0,4)));
 ok(!W.length,'Whole says who is furthest along and where it slows, and its button opens that point, '+JSON.stringify(W.slice(0,4)));
 ok(!L.length&&links.feeling>20&&links.saboteur>0&&links.complex>0,'every link of the path is on the record and none is left out, '+JSON.stringify([links,L.slice(0,4)]));
 ok(!P.length,'what pulls on a point is a feeling held there and a named saboteur it feeds, '+JSON.stringify(P.slice(0,4)));
 await go(t,'You');const u=await t.evaluate(()=>({st:document.querySelectorAll('[data-avstage],.avi-stg,.avi-chain,.avi-pull').length,t:xq('#insrd').innerText}));
 ok(u.st===0&&/Not read yet/.test(u.t),'nothing unread shows a stage, '+JSON.stringify(u));await c.close();}
{for(const [w,h] of [[1920,1080],[1280,800],[390,844]]){const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'});await c.addInitScript(require('./seed.js').FULL_SIGHT);const t=await open(w,h,c);
 const o=await t.evaluate(async()=>{const nap=()=>new Promise(r=>setTimeout(r,500)),m=L=>{if(L.length<2)return 'MISSING';const a=L[0].getBoundingClientRect(),z=L[1].getBoundingClientRect(),c=getComputedStyle(L[0],'::before');return [Math.round(a.width*2)/2,a.height,Math.round((z.left-a.left)*2)/2,c.left,c.top,c.right,c.bottom,c.borderRadius].join(' ');};
  xwho('Derek');setTab(TAB.FIELD);render();await nap();const F=m([...document.querySelectorAll('#lbrow .lb')]);xwho('Derek');xhit('[data-avtile=avatar]');await nap();
  const A=['.avr-tiles','.avr-lays','.avr-three'].map(s=>m([...document.querySelectorAll('#avrail '+s+' .lb')]));
  return {F,A,words:[...document.querySelectorAll('#avrail .avr-strip .lb,#avrail .avr-three .lb')].filter(x=>x.innerText.trim()||!x.getAttribute('aria-label')||!x.getAttribute('data-tip')).length,head:[...document.querySelectorAll('#avrail .avr-strip .fr-h,#avrail .avr-kinds .fr-h')].map(x=>x.textContent)};});
 ok(o.A.every(a=>a===o.F),w+': width, height, gap and radius of all three rows are the Field\u2019s tile\u2019s, '+JSON.stringify(o));
 ok(!o.words&&o.head[0]==='Avatar'&&/^Energetics/.test(o.head[1])&&o.head[2]==='Archetypes',w+': no word under a tile, each named, under the Field\u2019s small headings, '+JSON.stringify(o.head));await c.close();}}
console.log('=== the left menu and Insight wear the Field\u2019s own parts ===');
/* 2 January 2027, his words: "that whole left menu, it looks like nothing else in the rest of the site" and "The insight panel
   looks nothing like the rest of the site either". The Field is the measure: the same computed style, read off both pages */
for(const [w,h,dark] of [[1920,1080,false],[1920,1080,true]]){const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'});await c.addInitScript(require('./seed.js').FULL_SIGHT);const t=await open(w,h,c);
 const read=(tab,who)=>t.evaluate(async([tab,who])=>{xwho(who);if(tab==='field')setTab(TAB.FIELD);else{setTab(TAB.INTAKE);}render();if(tab!=='field'){renderAvatar();xhit('[data-avtile=avatar]');xhit('[data-ava=whole]');}await new Promise(r=>setTimeout(r,500));
  const av=tab!=='field',g=(s,ps,pseudo)=>{const e=document.querySelector(s);if(!e)return 'MISSING '+s;const c=getComputedStyle(e,pseudo);return ps.split(' ').map(k=>k+':'+c.getPropertyValue(k)).join(';');};
  const tile=av?'.avr-strip .avr-lay[aria-pressed=true]':'#lbrow .lb[aria-pressed="true"]',row=av?'.avr-seats [data-avrow=Crown]':'#frows .fr-s:nth-child(2) .fr-r',sec=av?'.avr-rows.fr-s':'#frows .fr-s:nth-child(2)';
  return {ground:g('#lpanel','background-color background-image')+(av?[...document.querySelectorAll('#avrail,#avrail .avr-low,#avrail .avr-card,#avrail .avr-rows,#avrail .avr-g')].filter(e=>!/rgba\(0, 0, 0, 0\)/.test(getComputedStyle(e).backgroundColor)).map(e=>' painted .'+e.className).join(''):''),
   tile:g(tile,'height border-top-left-radius background-color left right','::before'),
   row:g(row,'height'),type:g(row+' .fr-n','font-size font-weight font-family color'),number:g(av?row+' .stw-w':'#frows .stw-w','font-size font-weight font-family'),
   icon:g(row+' .fr-i svg','width height stroke-width'),hair:g(sec,'border-top-width border-top-style border-top-color'),
   fill:g('#rpanel','background-color background-image'),edge:g('#rpanel','border-top-width border-top-style border-top-color border-top-left-radius box-shadow'),pad:g('#rpanel','padding-left padding-right padding-top'),
   title:g('#rpanel .lsec[data-sec=you]>.lsec-hd>span','font-size font-weight color'),buttons:g('#rpanel #insharm','height border-top-left-radius background-color color')+g('#rpanel #sumhello','height width background-color border-top-left-radius'),
   card:g(av?'#insight .avi-hero':'#start .stbtn','background-color border-top-width border-top-color border-top-left-radius padding-top padding-left')};},[tab,who]);
 if(dark)await t.evaluate(()=>document.getElementById('moonbtn').click());
 const F=await read('field','Derek'),E=await read('field','You'),A=await read('avatar','Derek');F.card=E.card;
 /* CHANGED 2 January 2027: the row's stage word is set as the Field's "moderately impaired" is */
 const off=Object.keys(A).filter(k=>A[k]!==F[k]||/MISSING/.test(A[k]));
 ok(!off.length,(dark?'dark':'light')+': ground, tile, row height, type, the stage word, icon, hairline, Insight fill, edge, padding, title, buttons and card are the Field\u2019s, '+JSON.stringify(off.map(k=>[k,A[k],F[k]])));
 await c.close();}
{const c=await b.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});await c.addInitScript(require('./seed.js').FULL_SIGHT);const t=await open(1920,1080,c);await go(t,'Marcus');
 const r=await t.evaluate(async()=>{const nap=()=>new Promise(r=>setTimeout(r,150)),o={},row=k=>xq('[data-avrow='+k+']'),order=[...document.querySelectorAll('#avrail [data-avrow]')].map(x=>x.dataset.avrow);
  o.order=order.join();o.seven=[...document.querySelectorAll('#avrail [data-avtile],#avrail [data-avlay]')].length;o.one=['[data-avtile]','[data-avlay]'].map(q=>new Set([...document.querySelectorAll('#avrail '+q)].map(x=>Math.round(x.getBoundingClientRect().top))).size).join();
  const fig=[...document.querySelectorAll('#avfig [data-avfld]')].map(x=>x.getBoundingClientRect()),seat=b=>xq('#avfig [data-avseat="'+b+'"]').getBoundingClientRect(),mid=q=>q.top+q.height/2,F=xq('#avfig').getBoundingClientRect();
  o.where=fig.length===4&&fig.slice(0,2).every(q=>mid(q)<mid(seat('Crown'))&&q.top>=F.top-.5)&&fig.slice(2).every(q=>mid(q)>mid(seat('Root'))&&q.bottom<=F.bottom+.5);
  o.cards=[];for(const [k,names] of [['above',['Sol Star','Stellar Gateway']],['below',['Earth Star','Gaia Gateway']]]){xhit(row(k));await nap();const card=()=>{const e=xq('#rdrill .rd-card .ad-nm');return e&&e.offsetHeight>0?e.textContent:'';};o.cards.push(card()===names[0]);
   for(const n of names){xhit('#avfig [data-avfld="'+n+'"]');await nap();o.cards.push(card()===n&&AV.fld===n);}
   o.cards.push(!/\d/.test(row(k).closest('.avr-g').innerText));xhit(row(k));await nap();o.cards.push(!card()&&AV.fld===null);}
  xhit(row('above'));await nap();xhit('#rdx');await nap();o.shut=AV.fld===null&&row('above').getAttribute('aria-expanded')==='false'&&!!xq('#insight .avi-hero')&&xq('#insight').offsetHeight>0;
  xhit(row('above'));await nap();xhit(row('Heart'));await nap();o.other=AV.fld===null&&!xq('#rdrill .rd-card')&&xq('.avi-nm').textContent==='Heart';return o;});
 ok(r.order==='whole,above,Crown,3rd Eye,Throat,Heart,Solar,Sacral,Root,below','one row above the crown and one below the root, '+r.order);
 ok(r.seven===7&&r.one==='1,1','four tiles in their row and three in theirs, '+JSON.stringify([r.seven,r.one]));
 ok(r.where,'the figure holds two points above the crown and two below the root, inside the picture');
 ok(r.cards.every(x=>x),'a row or a point opens the app\u2019s own card for it, and their rows show no number, '+JSON.stringify(r.cards));
 ok(r.shut&&r.other,'Close and any other press put it down and Insight comes back, '+JSON.stringify([r.shut,r.other]));
 /* 2 January 2027: a person never reads the team's own words. Every address card, the four field points among them, and every page */
 const w=await t.evaluate(async()=>{const nap=()=>new Promise(r=>setTimeout(r,120)),bad=[],said=()=>/open ruling/i.test(document.body.innerText),anchors=[];
  for(const n of NODES){runNodeDrill(n);const e=xq('#rdrill .rd-card')||document.body,s=e.textContent;if(/open ruling/i.test(s))bad.push(n.k);
   if(/^Field/.test(n.b))anchors.push([n.k,!!e.querySelector('.ad-nm'),/\d+%/.test(s),/The opposite|nothing compounds|Nothing you have written|Nothing is held here/.test(s)]);rdClose();}
  await nap();for(const k of Object.keys(TAB)){setTab(TAB[k]);render();await nap();if(said())bad.push('page '+k);}return {bad,anchors,pages:Object.keys(TAB).length,n:NODES.length};});
 ok(!w.bad.length&&w.pages>3&&w.n===112,'no card and no page says "open ruling", '+JSON.stringify([w.bad,w.pages,w.n]));
 ok(w.anchors.length===4&&w.anchors.every(a=>a[1]&&a[2]&&!a[3]),'a field point\u2019s card shows its name and its number and no line about what it does not hold, '+JSON.stringify(w.anchors));await c.close();}
console.log('=== one feeling a panel, seven rows, no stripes ===');
/* design's check 1, 1 January 2027: what the top names is what the button releases, and where the button names none the top names none */
{const c=await b.newContext({viewport:{width:1440,height:900}}),t=await open(1440,900,c),bad=[],got={},three=[];
 for(const n of ['Marcus','Ana','Gordon','Tomas']){await go(t,n);
  const r=await t.evaluate(async()=>{const nap=()=>new Promise(r=>setTimeout(r,60)),out=[];xhit('[data-avtile=avatar]');for(const s of ['be','rel']){xhit('[data-avway='+s+']');await nap();const R=xq('.avr-rows').getBoundingClientRect(),seen=[...document.querySelectorAll('#avrail [data-avrow]')].filter(x=>{const q=x.getBoundingClientRect();return q.height>=44&&q.top>=R.top-1&&q.bottom<=R.bottom+1;}).length;out.push(['rows',s,seen]);out.push(['three',s,new Set([...document.querySelectorAll('#avrail .avr-sub')].map(x=>Math.round(x.getBoundingClientRect().top))).size,document.querySelectorAll('#avrail .avr-sub').length]);}
   for(const k of [null].concat(BANDS)){if(k){xhit('[data-avrow="'+k+'"]');await nap();}const fl=(xq('[data-avlink=feeling] b')||{}).textContent||'',at=xq('.avi-bt[data-avin]'),cf=at?BY[+at.dataset.avin].cf:'',bt=(xq('.avi-bt')||{}).textContent||'',arc=(xq('.avf-lnk span')||{}).textContent||'';out.push([k||'Whole',fl,bt,arc,cf?insNoun(cf):'']);if(k){xhit('[data-avrow="'+k+'"]');await nap();}}return out;});
  for(const x of r){if(x[0]==='three'){if(x[2]!==1||x[3]!==3)three.push([n,...x]);continue;}if(x[0]==='rows'){if(x[2]!==10)bad.push([n,...x]);continue;}const w=(x[2].match(/^Release the (\w+)$/)||[])[1]||'';/* CHANGED 2 January 2027: Releasing shows the chain from the address the button opens, so where the button names no feeling the
   chain names that address's own */
   if(x[1].toLowerCase()!==(w||x[4])||x[3]&&x[3].toLowerCase()!==w)bad.push([n,...x]);if(x[0]==='Whole')got[n]=x[1]+'/'+x[2];}}
 ok(!three.length,'Warrior, Creator and Leader stand in one row, '+JSON.stringify(three.slice(0,3)));
 ok(!bad.length&&got.Ana==='Fear/Release the fear'&&got.Tomas==='Shame/Release the shame'&&/\/Start the release$/.test(got.Gordon),'the top, the button and the arcs name one feeling, and all seven rows stand in sight at 1440 by 900, '+JSON.stringify(got)+' '+JSON.stringify(bad));
 /* while the color turns, two rows of the ground may not disagree: the biggest step between a row and the next, down its left edge */
 const step=await t.evaluate(async()=>{xhit('[data-avway=rel]');await new Promise(r=>setTimeout(r,2500));xhit('[data-avway=be]');let top=0;const cv=xq('#avsf'),g=cv.getContext('2d');for(let i=0;i<14;i++){await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const H=cv.height,d=g.getImageData(4,0,16,H).data,m=[];for(let y=0;y<H;y++){let s=0;for(let x=0;x<16;x++)s+=d[(y*16+x)*4+2];m.push(s/16);}for(let y=1;y<H;y++)top=Math.max(top,Math.abs(m[y]-m[y-1]));}return top;});
 ok(step<3,'no stripe crosses the center while the side turns, the biggest step between two rows is '+step.toFixed(2));await c.close();}
console.log('=== a stage on every row, and no card on its own ===');
/* design's check 2. The owner, 31 December: "I see the cute little designs, but I don't know what my progress is or what these say" */
{const c=await b.newContext({viewport:{width:1440,height:900}}),t=await open(1440,900,c);await go(t,'Ana');
 const r=await t.evaluate(async()=>{const nap=()=>new Promise(r=>setTimeout(r,80)),o={rows:[],bare:[]},read=()=>({n:(xq('.avi-num')||{}).textContent,w:(xq('.avi-word')||{}).textContent||'',more:!!xq('#insrd>h2,#insrd>.avi-q,#insrd>.avi-low,#insrd>.avi-go')});
  xhit('[data-avtile=avatar]');xhit('[data-ava=whole]');xhit('[data-avway=be]');await nap();o.art=document.querySelectorAll('#avrail .avr-seats canvas').length;
  for(const k of BANDS){const w=(xq('[data-avrow="'+k+'"] .avr-e')||{}).textContent||'';xhit('[data-avrow="'+k+'"]');await nap();const q=read();o.rows.push([k,w,q.n,q.w]);if(!q.more)o.bare.push(k);xhit('[data-avrow="'+k+'"]');}
  for(const k of ['Warrior','Creator','Leader']){xhit('[data-avsubav='+k+']');await nap();if(!read().more)o.bare.push(k);xhit('[data-avsubav='+k+']');}
  for(const k of ['purpose','quest','questions']){xhit('[data-avtile='+k+']');await nap();if(!read().more)o.bare.push(k);}
  const low=xq('.avi-low');o.low=!!low&&low.getBoundingClientRect().height>=44;o.word=!!low&&/^Lowest/.test(low.innerText);o.true=!!low&&o.rows.every(x=>x[0]===low.dataset.avlow||+x[2]>+low.querySelector('b').textContent);
  const tie={key:'refine',h:'',d:'',low:null};avInsFill(tie,{r:{seats:BANDS.map((b,i)=>({ig:i<2?.2:.5}))}},null,true,false);o.tie=tie.low;if(low){const nm=low.dataset.avlow;low.click();await nap();o.opened=AV.open.r===nm&&!!xq('#avrail .avr-open .avr-law');}
  xhit('[data-avtile=avatar]');xhit('[data-avrow=Crown]');await nap();const bt=xq('.avi-bt');o.ask=bt&&bt.textContent;if(bt)bt.click();await nap();o.add=AV.add==='Crown'&&!!xq('#avrail .avr-open .avr-in');return o;});
 /* CHANGED 2 January 2027 (his words: show our stages to be coming as opposed to saying like 46%) */
 ok(!r.art&&r.rows.every(x=>x[1]&&x[1]===x[3]&&/^\d+$/.test(x[2])),'every Becoming row shows the stage its press shows, no number and no drawing, the number small in Insight, '+JSON.stringify(r.rows));
 ok(!r.bare.length,'no press in Becoming, Boundary, Quest or Refine CQ leaves a card on its own, '+r.bare.join(', '));
 ok(r.low&&r.opened,'Refine CQ shows the point that stands lowest and a press opens it, '+JSON.stringify([r.low,r.opened]));
 ok(r.word&&r.true&&r.tie===null,'that point is called Lowest, it is lower than the other six, and a shared lowest number names nobody, '+JSON.stringify([r.word,r.true,r.tie]));
 ok(r.ask==='Answer it'&&r.add,'Answer it opens Add on the point\u2019s row, '+JSON.stringify([r.ask,r.add]));
 const w=await t.evaluate(async()=>{const nap=()=>new Promise(r=>setTimeout(r,80)),bad=[];for(const n of ['Marcus','Ana','Gordon','Tomas']){loadP(PEOPLE.findIndex(x=>x.nm===n));setTab(TAB.INTAKE);renderAvatar();AV_SAY[n]={};xhit('[data-avway=rel]');for(const k of BANDS){xhit('[data-avrow="'+k+'"]');await nap();const q=(xq('.avi-q')||{}).textContent||'',f=(xq('[data-avlink=feeling] b')||{}).textContent||'';for(const c of CHILD){const s=insNoun(c.nm);if(s!==f.toLowerCase()&&new RegExp('\\b'+s+'\\b','i').test(q))bad.push([n,k,f,q]);}xhit('[data-avrow="'+k+'"]');}}return bad;});
 ok(!w.length,'a person\u2019s own words over a release never name another feeling, '+JSON.stringify(w));await c.close();}
console.log('=== Boundary and the phone header ===');
{const c=await b.newContext({viewport:{width:390,height:844}}),t=await open(390,844,c);await go(t,'Ana');
 const r=await t.evaluate(async()=>{const nap=()=>new Promise(r=>setTimeout(r,150)),vis=q=>{const e=xq(q);return !!e&&getComputedStyle(e).display!=='none';},o={};o.head=vis('#insharm>.ihz-g')&&vis('#sumhello>.cqi')&&!vis('#insharm>svg:not(.ihz-g)')&&!vis('#sumhello>svg:not(.cqi)');xhit('[data-avtile=purpose]');await nap();o.term=(xq('.avi-q')||{}).textContent||'';o.bt=(xq('.avi-bt')||{}).textContent||'';return o;});
 const g=await t.evaluate(async()=>{const nap=()=>new Promise(r=>setTimeout(r,200)),o=[];xhit('[data-avtile=avatar]');for(const s of ['be','rel']){xhit('[data-avway='+s+']');for(const k of BANDS){if(xq('[data-avrow="'+k+'"]').getAttribute('aria-expanded')!=='true')xhit('#avfig [data-avseat="'+k+'"]');await nap();const e=xq('.avf-nm'),R=xq('#avfig').getBoundingClientRect(),q=e&&e.getBoundingClientRect(),E=computeSeen().seats[BANDS.indexOf(k)],z=xq('.avf-lnk span:not(.avf-nm)'),y=z&&z.getBoundingClientRect();o.push([s,k,!!q&&q.left>=R.left&&q.right<R.left+R.width/2&&(!y||q.right<y.left),e&&e.textContent,AV_OF[k].nm+avmPct(s==='be'?E.ig:E.weight)]);}}return o;});
 ok(g.every(x=>x[2]&&x[3]===x[4]),'a point pressed on the phone says its name and its number beside it, '+JSON.stringify(g.filter(x=>!x[2]||x[3]!==x[4])));
 ok(r.head,'the phone Insight wears the desktop drawings');ok(r.term.length>6&&r.bt==='I kept it','Boundary shows their own term and one press, '+JSON.stringify(r));
 await go(t,'You');const z=await t.evaluate(async()=>{const nap=()=>new Promise(r=>setTimeout(r,150));xhit('[data-avtile=purpose]');await nap();const u=(xq('.avi-bt')||{}).textContent;return u;});ok(!!z,'an empty record has one press on Boundary, '+z);await c.close();}
console.log('=== every question, under Refine CQ ===');
{const c=await b.newContext({viewport:{width:1600,height:1000}}),t=await open(1600,1000,c);await go(t,'You');
 const r=await t.evaluate(async()=>{const nap=()=>new Promise(r=>setTimeout(r,250)),up=()=>document.body.classList.contains('av-qall')&&document.getElementById('iqbody').offsetHeight>0&&!!xq('#avrail [data-avtile=questions][aria-pressed=true]'),o={};
  setTab(TAB.QUESTIONS);render();await nap();o.door=up();xhit('#avrail [data-avtile=questions]');await nap();o.talk=!up()&&avMode()==='iq'&&!!xq('#avcq');
  setTab(TAB.QUESTIONS);render();await nap();xhit('#avrail [data-avtile=avatar]');await nap();o.home=!document.body.classList.contains('av-qall')&&avMode()==='avatar'&&!!xq('#avfig');return o;});
 ok(r.door&&r.talk&&r.home,'every question opens with Refine CQ lit, the same tile goes back to the talk and Avatar goes home, '+JSON.stringify(r));await c.close();}
console.log('=== words ===');
const W0=[];for(const w of ['Marcus','Ana','Gordon','You']){await go(q,w);W0.push(await q.evaluate(()=>{let t='';const add=()=>{t+=' '+['#avrail','#insight','#avfig'].map(s=>xq(s).innerText+' '+[...xq(s).querySelectorAll('[data-tip],[aria-label]')].map(x=>(x.dataset.tip||'')+' '+(x.getAttribute('aria-label')||'')).join(' ')).join(' ');};
 for(const s of ['be','rel'])for(const r of ['[data-ava=whole]','[data-avrow=Crown]','[data-avrow=Root]','[data-avsubav=Warrior]','[data-avsubav=Creator]','[data-avsubav=Leader]']){xhit('[data-avtile=avatar]');xhit('[data-avway='+s+']');xhit(r);add();}for(const k of ['purpose','quest','questions']){xhit('[data-avtile='+k+']');add();}return t;}));}
const bad=W0.join(' ').match(/kundalini|clinic\w*|medical\w*|diagnos\w*|symptom\w*|disorder|therap\w*|third tier|still holding|undefined|NaN|\[object/gi);
ok(!bad,'no word the product does not say, '+JSON.stringify(bad));
await q.context().close();

console.log('=== phone ===');
const m=await open(390,844);
{const Z=[];for(const w of ['Marcus','Ana','Gordon','Tomas','You']){await go(m,w);for(const s of ['be','rel']){await m.evaluate(s=>xhit('[data-avway='+s+']'),s);await wait(450);Z.push([w,s,await m.evaluate(()=>xread())]);}}
ok(Z.every(z=>z[2].low>=4.5&&z[2].btn&&z[2].has&&z[2].only==='insharm,sumhello,insdisp'),'390: Insight reads on its own ground, its press is on the page and nothing else stands in the column, '+JSON.stringify(Z.filter(z=>!(z[2].low>=4.5&&z[2].btn&&z[2].has&&z[2].only==='insharm,sumhello,insdisp'))));}
for(const w of ['Marcus','You']){await go(m,w);
 const o=await m.evaluate(async()=>{const r=s=>xq(s).getBoundingClientRect(),out={order:[r('#stage').top,r('#avrail').top,r('#insight').top],h:r('#stage').height,w:document.documentElement.scrollWidth,sw:!!xq('#avpn'),small:[],wide:[]};
  const look=()=>{document.querySelectorAll('#avrail button,#insight button').forEach(b=>{const z=b.getBoundingClientRect();if(!z.width)return;if(z.height<43.5)out.small.push((b.dataset.ava||b.className)+' '+Math.round(z.height));if(z.left<0||z.right>390.5)out.wide.push(b.dataset.ava||b.className);});};
  for(const s of ['[data-avtile=avatar]','[data-avway=rel]','[data-avrow=Root]','[data-avsubav=Creator]','[data-avtile=purpose]','[data-avtile=quest]','[data-avtile=questions]']){xhit(s);look();}
  out.w2=document.documentElement.scrollWidth;xhit('[data-avtile=avatar]');return out;});
 ok(o.order[0]<o.order[1]&&o.order[1]<o.order[2]&&!o.sw&&o.h>300,w+': the figure, the menu and Insight in one scroll, '+JSON.stringify(o.order.concat(o.h)));
 ok(o.w<=390&&o.w2<=390&&!o.wide.length,w+': nothing wider than the screen, '+JSON.stringify([o.w,o.w2,o.wide]));
 ok(!o.small.length,w+': every press is 44 high, '+JSON.stringify(o.small.slice(0,6)));}
ok(!errs.length,'no error on the way, '+errs.slice(0,3).join(' | '));
console.log('\n  '+P+' passed, '+F+' failed');await b.close();process.exit(F?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
