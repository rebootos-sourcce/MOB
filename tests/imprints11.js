#!/usr/bin/env node
/* ============================================================
   THE IMPRINTS PAGE, round 11, held one for one with its approved comp
   (skin/imprints11, owner rule 197, locked). 21 December.

   env NODE_PATH=$(npm root -g) node tests/imprints11.js
   ATUNED_FILE=file   runs against another build, for checking the checker

   WHAT IT HOLDS, from the comp and rules 163, 164, 170, 173, 176, 179, 182,
   188, 189, 193, 194 and 195:

     the frame: left rail, the bank in its dark room, the Release plate, the
     two rails the same width and the Field's own track (--f-l), 16 between;
     View by (never Group by), nine rows in the comp's order, each an icon
     AND its name, each with a count that is the engine's own (Story the
     committed entries, Hub the hubs that hold an imprint, Fetter the
     fetters the held addresses carry, Saboteur to Supercomplex the running
     chain, Mask the masks carrying charge, Expression the readings), none
     typed; the Hubs grid with a count on every hub and All the whole bank;
     Bank and Vault with an icon and a name, Vault the patterns run;
     Story, Hub, Mask and Expression in the Field's coloured tonal brush
     glyphs; the chain Fetter to Supercomplex in white pinstripe discs, one
     line joining them, in one blue getting deeper at each step;
     the centre: seat headings with their icon, the pills flat in the seat's
     bright colour at 36 high, white text on Root (#C83A37) and Crown
     (#8456C8) and dark ink on the rest, a ring meter in each, a pick white;
     the Release plate: Schedule ritual box on top and rolled up until it is
     pressed, a hairline, Release with the pattern count as a mark and a
     number, one card per pick with its share of the count and a red-edged
     circle to take it out, the settings in their own box, Release now;
     the Speed slider with six hash marks and no numbers under them that
     snaps (0.78 is 0.75); Patterns a slider over the release sizes, 20 to 100, whose total the
     run divides across the picks (relDoseFor); both columns' edges equal.
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const booted=async p=>{try{await p.waitForFunction(
  ()=>document.body.classList.contains('booted'),null,{timeout:12000});}catch(e){}};

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 const errs=[];
 for(const [W0,H0] of [[1920,1080],[1440,900]]){
  const pg=await browser.newPage({viewport:{width:W0,height:H0}});
  pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg);
  await pg.evaluate(()=>{if(typeof obClose==='function')obClose();
   const i=PEOPLE.findIndex(p=>/sofia/i.test(p.nm)); const s=document.getElementById('psel');
   if(s&&i>=0){s.value=String(i); s.dispatchEvent(new Event('change',{bubbles:true}));}});
  await pg.waitForTimeout(1200);
  await pg.evaluate(()=>{setTab(TAB.IMPRINTS);}); await pg.waitForTimeout(1500);
  const T=W0+': ';
  try{
  /* ---- round 11c, rule 323: Story is the page's first View by, and it reads by the sentence ---- */
  const sv=await pg.evaluate(()=>{
   const want=[]; ((CURP.story&&CURP.story.entries)||[]).forEach(e=>{
    const ps=storyPlace(parseStory(e.text,e.verdicts),e.placed), rows=ps?(storySay(e.text,ps)||[]):[];
    rows.forEach(r=>{const hubs={}; r.marks.forEach(m=>{if(m.band)hubs[m.band]=1;});
     const ids=[]; (ps.imprints||[]).forEach(im=>{if(hubs[im.band]&&BY[im.node]&&ids.indexOf(im.node)<0)ids.push(im.node);});
     if(ids.length)want.push({text:r.text,ids});});});
   const heads=[...document.querySelectorAll('#imp .ip-sh')], clouds=[...document.querySelectorAll('#imp .ip-sh + .ip-cloud')];
   const on=document.querySelector('#imprail .ir-views .ir-row.on .ir-nm');
   const full=((CURP.story&&CURP.story.entries)||[]).map(e=>e.text).join(' ');
   return {want:want.map(w=>w.ids.length), wantN:want.length, headN:heads.length, cloudN:clouds.length, on:on&&on.textContent, group:IMP_GROUP,
    heads:heads.map(h=>h.textContent), wtext:want.map(w=>w.text),
    lines:clouds.map(c=>[...c.querySelectorAll('.ip-ql')].map(b=>{const n=BY[+b.dataset.imp]; return {ok:!!n&&b.textContent.trim()==='I\u2019m releasing '+impPlain(n.k).toLowerCase()+' around this.'};})),
    real:heads.map(h=>full.indexOf(h.textContent.trim())>=0), conn:getComputedStyle(document.body).outlineStyle};});
  ok(sv.group==='story'&&sv.on==='Story',T+'the page opens on Story in View by: '+sv.group+' '+sv.on);
  ok(sv.wantN>0&&sv.headN===sv.wantN&&sv.cloudN===sv.wantN,T+'Story shows one group per sentence of hers that reached a pattern ('+sv.wantN+'): '+sv.headN+' headings, '+sv.cloudN+' line sets');
  ok(sv.real.length>0&&sv.real.every(Boolean),T+'every heading is a sentence she wrote: '+JSON.stringify(sv.heads));
  /* ROUND 11c: each sentence shows only its own patterns (at most 3, chosen from what the engine landed at its hub),
     in his natural wording, this and that alternating, and no two sentences carry the same set. The 11b check here
     held four lines a sentence, the whole hub's landing, which repeated the same four under every sentence. */
  const sv2=await pg.evaluate(()=>{
   const groups=[...document.querySelectorAll('#imp .ip-sh + .ip-cloud')].map(c=>[...c.querySelectorAll('.ip-ql')].map(b=>({i:+b.dataset.imp,t:b.textContent.trim()})));
   const flat=[].concat(...groups);
   const land={}; ((CURP.story&&CURP.story.entries)||[]).forEach(e=>{const ps=storyPlace(parseStory(e.text,e.verdicts),e.placed); (ps.imprints||[]).forEach(im=>{land[im.node]=1;});});
   const form=(n,w)=>'Release '+impPlain(n.k).toLowerCase().replace(/\bgod\b/g,'God')+' around '+w+'.';
   return {groups:groups.map(g=>g.length), sets:groups.map(g=>g.map(x=>x.i).sort().join(',')), landed:flat.every(x=>land[x.i]),
    tails:flat.map(x=>/ (this|that)\.$/.test(x.t)?RegExp.$1:''), words:flat.every(x=>{const n=BY[x.i]; return !!n&&(x.t===form(n,'this')||x.t===form(n,'that'));}),
    adj:flat.map(x=>x.t), hasTable:typeof RELEASE_SAY==='object'&&RELEASE_SAY.Envy==='I\u2019m envious around {t}.'&&RELEASE_SAY.Addiction==='I\u2019m addicted to {t}.'&&RELEASE_SAY.Jealousy==='I have jealousy around {t}.'&&RELEASE_SAY.Shame==='I\u2019m ashamed around {t}.'&&RELEASE_SAY['Resentment (Solar)']==='I\u2019m resentful about {t}.'&&RELEASE_SAY.Control==='I\u2019m controlling around {t}.'&&RELEASE_SAY['Doubt Of God']==='I doubt God around {t}.',
    god:(()=>{const n=BY[88]; return impSayLine(n,'this');})(), plain:impSayLine(BY[18],'that')};});
  ok(sv2.groups.every(n=>n>=1&&n<=3)&&sv2.landed,T+'each sentence shows 1 to 3 patterns, every one the engine landed from that entry: '+JSON.stringify(sv2.groups));
  ok(new Set(sv2.sets).size===sv2.sets.length,T+'no two sentences carry the same set of patterns: '+JSON.stringify(sv2.sets));
  ok(sv2.tails.length>1&&sv2.tails.every((t,i)=>t===(i%2?'that':'this')),T+'"this" and "that" alternate down the list: '+sv2.tails);
  ok(sv2.words&&!sv2.adj.some(x=>/\bI\b|I\u2019m/.test(x)),T+'every line offers its pattern to release and says nothing about the person: '+JSON.stringify(sv2.adj));
  ok(sv2.god==='Release on my own around this.'&&sv2.plain==='Release lust around that.',T+'address 88 reads its new name: '+sv2.god+' | '+sv2.plain);
  const pn=await pg.evaluate(()=>({cards:document.querySelectorAll('#strel .st-rq').length,picked:Object.keys(IMP_PICK).filter(k=>IMP_PICK[k]).length,go:(()=>{const g=document.getElementById('strun')||document.getElementById('strshow'); return !!g&&!g.disabled;})(),cnt:document.querySelector('.r11-cnt').textContent.trim(),rings:!!document.querySelector('#strel .r11-rings')}));
  ok(pn.cards===3&&pn.picked===3&&pn.go===true&&pn.cnt==='100',T+'the Release panel is filled in Story view with the engine\'s own three picks and Release now stands in its place (a worked example shows it, the real run is held by tests/releasechain.js 9b): '+JSON.stringify(pn));
  await pg.evaluate(()=>{for(const k in IMP_PICK)IMP_PICK[k]=false; impRender(); stRelPanel();});
  await pg.evaluate(()=>{document.querySelector('#imprail [data-ig="band"]').click();}); await pg.waitForTimeout(500);

  /* ---- the frame ---- */
  const fr=await pg.evaluate(()=>{
   const r=s=>{const e=document.querySelector(s); if(!e)return null; const b=e.getBoundingClientRect(); return {l:b.left,r:b.right,t:b.top,b:b.bottom,w:b.width,h:b.height};};
   const pr=document.createElement('div'); pr.style.cssText='position:absolute;visibility:hidden;width:var(--f-l)'; document.body.appendChild(pr);
   const prr=document.createElement('div'); prr.style.cssText='position:absolute;visibility:hidden;width:var(--f-g)'; document.body.appendChild(prr);
   const track=pr.getBoundingClientRect().width, gap=prr.getBoundingClientRect().width; pr.remove(); prr.remove();
   return {L:r('#imprl'),C:r('#impsl'),R:r('#impsr'),track,gap,
    cbg:getComputedStyle(document.getElementById('impsl')).backgroundImage+getComputedStyle(document.getElementById('impsl')).backgroundColor,
    sw:document.documentElement.scrollWidth<=innerWidth};});
  ok(fr.L&&fr.C&&fr.R,T+'the three columns exist: '+JSON.stringify(fr));
  /* 26 December: "the left and right panels make %15 wider on both sides", 323 to 371 (DECISIONS.md) */
  ok(fr.L&&Math.abs(fr.L.w-371)<=1&&Math.abs(fr.R.w-371)<=1,T+'both rails are 371: '+fr.L.w+' and '+fr.R.w);
  ok(fr.L&&Math.abs(fr.C.l-fr.L.r-fr.gap)<=1&&Math.abs(fr.R.l-fr.C.r-fr.gap)<=1,T+'16 between the three: '+(fr.C.l-fr.L.r)+' and '+(fr.R.l-fr.C.r));
  ok(fr.L&&fr.C.w>fr.L.w&&Math.abs(fr.L.t-fr.C.t)<=10,T+'the bank is the wide centre');
  ok(/rgb\((3\d|2\d|1\d), ?(3\d|2\d|1\d), ?(4\d|3\d|2\d)\)|gradient|url\("data:image\/png/.test(fr.cbg),T+'the bank stands in the Field\'s dark room: '+fr.cbg);
  ok(fr.sw,T+'nothing scrolls sideways');

  }catch(e){FAIL++;console.log('  FAIL '+T+'a check threw (the page is not round 11): '+String(e.message).split('\n')[0]);}
  try{
  /* ---- the rail ---- */
  const rl=await pg.evaluate(()=>{
   const rows=[...document.querySelectorAll('#imprail .ir-views .ir-row')].map(e=>({
    nm:e.querySelector('.ir-nm').textContent, n:e.querySelector('.ir-n').textContent, svg:!!e.querySelector('svg'),
    dk:!!e.querySelector('.ir-dk'),
    fills:[...e.querySelectorAll('svg path')].map(p=>(p.getAttribute('fill')||'').toLowerCase().replace(/^var\([^,]+,(.+)\)$/,'$1')).filter(f=>f&&f!=='none'),
    h:e.getBoundingClientRect().height}));
   const hubs=[...document.querySelectorAll('#imprail .ir-hub')].map(e=>({nm:e.querySelector('.ir-nm').textContent,n:e.querySelector('.ir-n').textContent,svg:!!e.querySelector('svg')}));
   const lbls=[...document.querySelectorAll('#imprail .ir-lbl')].map(e=>e.textContent);
   const r=computeSeen(), live=W.filter(n=>n.sq>=4||n.pole>=4), hub={}, fet={};
   /* CHANGED 25 December: a told story with nothing held at 4 shows the eight heaviest it put down (impLive, f5bdd39a0) */
   if(!live.some(n=>n.sq>=4)&&((CURP&&CURP.story&&CURP.story.entries)||[]).length)relQueueOf(8).forEach(n=>{if(live.indexOf(n)<0)live.push(n);});
   live.forEach(n=>{hub[n.b]=(hub[n.b]||0)+1; if(n.cf)fet[n.cf]=1;});
   const ents=((CURP&&CURP.story&&CURP.story.entries)||[]).length;
   const want={Story:ents,Hub:Object.keys(hub).length,Fetter:Object.keys(fet).length,Saboteur:r.sabs.length,Complex:r.cxs.length,
    Hypercomplex:r.hys.length,Supercomplex:r.sups.length,Mask:r.maskRing.filter(m=>m.w>0).length,Expression:exprRead().length};
   const sw=[...document.querySelectorAll('#impsw .imps-swb')].map(b=>({t:b.textContent,svg:!!b.querySelector('svg')}));
   const vrows=(typeof stVaultRows==='function')?stVaultRows().reduce((a,v)=>a+v.lines,0):-1;
   const chainLine=getComputedStyle(document.querySelector('#imprail .ir-chain'),'::before');
   const discs=[...document.querySelectorAll('#imprail .ir-chain .ir-dk')].map(d=>({bg:getComputedStyle(d).backgroundColor,bd:parseFloat(getComputedStyle(d).borderTopWidth),
     r:getComputedStyle(d).borderTopLeftRadius,w:d.getBoundingClientRect().width}));
   return {rows,hubs,lbls,want,hub,live:live.length,sw,vrows,chain:{w:chainLine.width,bg:chainLine.backgroundColor,n:document.querySelectorAll('#imprail .ir-chain .ir-row').length},discs,
    groupBy:/Group by/.test(document.getElementById('imps').innerText)};});
  const names=rl.rows.map(r=>r.nm).join(',');
  /* 25 December, the merged page: Complex to Supercomplex are hidden, under Saboteur (DECISIONS.md) */
  ok(names==='Story,Hub,Fetter,Saboteur,Mask,Expression',T+'View by in the comp\'s order: '+names);
  ok(rl.lbls[0]==='View by'&&rl.lbls[1]==='Hubs'&&!rl.groupBy,T+'it reads View by and Hubs, never Group by: '+rl.lbls.join('|'));
  ok(rl.rows.every(r=>r.svg&&r.nm.length>2&&r.h>=34),T+'every View by row shows its icon AND its name');
  ok(rl.rows.every(r=>/^(\d+|\u2013)$/.test(r.n)),T+'every View by row carries a count or the dash: '+rl.rows.map(r=>r.n).join(','));
  ok(rl.rows.every(r=>(+r.n||0)===rl.want[r.nm]),T+'each count is the engine\'s own: '+JSON.stringify(rl.rows.map(r=>r.nm+r.n))+' against '+JSON.stringify(rl.want));
  ok(rl.hubs.length===8&&rl.hubs.every(h=>h.svg&&/^(\d+|\u2013)$/.test(h.n)),T+'eight hub rows, each with icon, name and count');
  ok(rl.hubs.slice(0,7).every(h=>{const b=h.nm==='Third Eye'?'3rd Eye':h.nm; return (+h.n||0)===(rl.hub[b]||0);})&&(+rl.hubs[7].n||0)===rl.live&&rl.hubs[7].nm==='All',
   T+'each hub count and All are the bank\'s own: '+JSON.stringify(rl.hubs.map(h=>h.nm+h.n))+' live '+rl.live);
  ok(rl.sw.length===2&&rl.sw.every(b=>b.svg)&&/Bank/.test(rl.sw[0].t)&&/Vault/.test(rl.sw[1].t),T+'Bank and Vault each an icon and a name: '+JSON.stringify(rl.sw));
  ok(rl.vrows<0||new RegExp('Vault\\s*'+(rl.vrows||'\u2013')+'$').test(rl.sw[1].t.replace(/\s+/g,' ').trim()),T+'Vault shows the patterns run ('+rl.vrows+'): '+rl.sw[1].t);
  const brush=n=>{const r=rl.rows.find(x=>x.nm===n); return r&&!r.dk&&new Set(r.fills).size>=2;};
  const mk=rl.rows.find(x=>x.nm==='Mask'); ok(brush('Story')&&brush('Hub')&&brush('Expression')&&mk&&!mk.dk&&mk.fills.length>=1&&/^#[0-9a-f]{6}$/.test(mk.fills[0])&&mk.fills[0]!=='#1b1714',T+'Story, Hub and Expression wear coloured tonal brush glyphs (two or more tones) and Mask its brush mark in colour: '+JSON.stringify(['Story','Hub','Mask','Expression'].map(n=>[n,(rl.rows.find(x=>x.nm===n)||{}).fills])));
  const chain=rl.rows.filter(r=>r.dk);
  ok(chain.map(r=>r.nm).join()==='Fetter,Saboteur'&&rl.chain.n===2,T+'the chain is Fetter and Saboteur, two rows in one group');
  ok(rl.discs.length===2&&rl.discs.every(d=>d.bg==='rgb(255, 255, 255)'&&d.bd>=1&&Math.abs(d.w-30)<=1&&parseFloat(d.r)>=14),T+'each chain mark sits in a white pinstripe disc: '+JSON.stringify(rl.discs[0]));
  ok(parseFloat(rl.chain.w)===1&&rl.chain.bg!=='rgba(0, 0, 0, 0)',T+'one line joins the discs: '+JSON.stringify(rl.chain));
  const hx=h=>{h=h.replace('#',''); const n=parseInt(h,16),r=(n>>16)/255,g=((n>>8)&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b);
   let hue=0; if(mx!==mn){const d=mx-mn; hue=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4; hue*=60; if(hue<0)hue+=360;} return {h:hue,l:(mx+mn)/2};};
  const cf=chain.map(r=>hx(r.fills[0]||'#000000'));
  ok(cf.length===2&&cf.every(c=>Math.abs(c.h-cf[0].h)<=10&&c.h>170&&c.h<225)&&cf.every((c,i)=>!i||c.l<cf[i-1].l-0.02),T+'the chain is one blue, light to deep: '+JSON.stringify(chain.map(r=>r.fills[0])));

  }catch(e){FAIL++;console.log('  FAIL '+T+'a check threw (the page is not round 11): '+String(e.message).split('\n')[0]);}
  try{
  /* ---- the bank ---- */
  const bk=await pg.evaluate(()=>{
   const pill=(b)=>{const e=[...document.querySelectorAll('#imp .ip')].find(x=>BY[+x.dataset.imp]&&BY[+x.dataset.imp].b===b); if(!e)return null; const c=getComputedStyle(e);
    return {bg:c.backgroundColor,fg:c.color,h:e.clientHeight,ring:!!e.querySelector('svg.mt')};};
   const hd=[...document.querySelectorAll('#imp .ip-bh')].map(e=>({t:e.firstElementChild?e.textContent.trim():'',svg:!!e.querySelector('svg'),
    jc:getComputedStyle(e).justifyContent}));
   return {Root:pill('Root'),Sacral:pill('Sacral'),Solar:pill('Solar'),Heart:pill('Heart'),Throat:pill('Throat'),Crown:pill('Crown'),hd};});
  ok(bk.Root&&bk.Root.bg==='rgb(200, 58, 55)'&&bk.Root.fg==='rgb(255, 255, 255)',T+'Root pills are #C83A37 with white text: '+JSON.stringify(bk.Root));
  ok(bk.Crown&&bk.Crown.bg==='rgb(132, 86, 200)'&&bk.Crown.fg==='rgb(255, 255, 255)',T+'Crown pills are #8456C8 with white text: '+JSON.stringify(bk.Crown));
  ok(bk.Solar&&bk.Solar.bg==='rgb(222, 190, 89)'&&bk.Solar.fg==='rgb(27, 23, 20)'&&bk.Heart.bg==='rgb(82, 215, 164)'&&bk.Sacral.bg==='rgb(220, 144, 68)'&&bk.Throat.bg==='rgb(73, 189, 226)'&&bk.Heart.fg==='rgb(27, 23, 20)',T+'the other seats are flat bright with dark ink');
  /* 22 December: the painted pill is 36 (clientHeight, the padding box); the box is 44 with a 4px transparent border each side
     so the tap floor holds (e016558ed, design.js section 8). The comp's 36 is unchanged, the test measures paint, not the hit box. */
  ok(['Root','Sacral','Solar','Heart','Throat','Crown'].every(k=>bk[k]&&Math.round(bk[k].h)===36&&bk[k].ring),T+'every pill is 36 high with its ring meter');
  ok(bk.hd.length>=6&&bk.hd.every(h=>h.svg&&/start/.test(h.jc)),T+'every seat heading carries its icon, left aligned: '+JSON.stringify(bk.hd.slice(0,2)));

  }catch(e){FAIL++;console.log('  FAIL '+T+'a check threw (the page is not round 11): '+String(e.message).split('\n')[0]);}
  try{
  /* ---- the Release plate ---- */
  const idle=await pg.evaluate(()=>{
   const r=s=>{const e=document.querySelector(s); if(!e)return null; const b=e.getBoundingClientRect(); return {l:b.left,r:b.right,t:b.top,b:b.bottom,w:b.width,h:b.height};};
   return {sch:r('#strsch'),open:document.getElementById('strsch').dataset.open,panel:!!document.querySelector('.r11-schp'),hd:r('.r11-hd'),
    set:r('.r11-set'),go:r('#strun')||r('#strshow'),plate:r('#strel'),hr:r('.r11-hr')};});
  /* the merged page opens with the schedule unrolled (mjMerge, ui/discovermerge.js) */
  ok(idle.open==='1'&&idle.panel,T+'Schedule ritual is open on the merged page');
  await pg.click('#strschb'); await pg.waitForTimeout(250);
  /* 27 December: on the merged page the schedule is a card of its own under Release (mjSchedPlace, ui/discovermerge.js) */
  ok(idle.sch&&idle.plate&&idle.sch.t>=idle.plate.b-1&&!idle.hr&&idle.hd&&idle.set&&idle.set.t>idle.hd.b&&idle.go.t>=idle.set.b-1,T+'Release, its settings box and its button, then Schedule in a card under them: '+JSON.stringify([idle.hd&&idle.hd.t,idle.set&&idle.set.t,idle.go&&idle.go.t,idle.plate&&idle.plate.b,idle.sch&&idle.sch.t]));
  await pg.click('#strschb'); await pg.waitForTimeout(250);
  const op=await pg.evaluate(()=>({open:document.getElementById('strsch').dataset.open,days:document.querySelectorAll('.r11-day').length,time:!!document.getElementById('strstime')}));
  ok(op.open==='1'&&op.days===7&&op.time,T+'pressing it unrolls a day and a time: '+JSON.stringify(op));
  const se=await pg.evaluate(()=>{const b=s=>[...document.querySelectorAll(s)].map(e=>e.getBoundingClientRect()), d=b('#mjsched .r11-day'), t=b('#strstime')[0], g=b('#strun, #strshow')[0];
   return {l:[d[0].left,t.left,g.left].map(Math.round),r:[d[d.length-1].right,t.right,g.right].map(Math.round)};});
  ok([se.l,se.r].every(a=>Math.max(...a)-Math.min(...a)<=1),T+'its days and time share both edges with Release now: '+se.l+' | '+se.r);
  await pg.click('#strschb'); await pg.waitForTimeout(250);
  ok(await pg.evaluate(()=>document.getElementById('strsch').dataset.open==='0'&&!document.querySelector('.r11-schp')),T+'and a second press rolls it up again');

  await pg.evaluate(()=>{const heart=W.filter(n=>n.b==='Heart'&&(n.sq>=4||n.pole>=4)).slice(0,3); heart.forEach(n=>{IMP_PICK[n.i]=true;}); impRender(); stRelPanel();});
  await pg.waitForTimeout(500);
  const cards=await pg.evaluate(()=>{
   const plate=document.getElementById('strel').getBoundingClientRect();
   const cs=[...document.querySelectorAll('#strel .st-rq')].map(e=>{const b=e.getBoundingClientRect(), x=e.querySelector('.r11-x'), pt=e.querySelector('.r11-pt'), sd=e.querySelector('.r11-sd');
    return {l:b.left,r:b.right,h:b.height,bg:getComputedStyle(e).backgroundColor,pt:pt&&pt.textContent,x:x&&getComputedStyle(x).borderTopColor,xw:x&&getComputedStyle(x).borderTopLeftRadius,sd:sd&&getComputedStyle(sd).backgroundColor,nm:e.querySelector('.st-rq-lb').textContent};});
   const set=document.querySelector('.r11-set').getBoundingClientRect(), card=document.getElementById('mjsched').getBoundingClientRect(), go=(document.getElementById('strun')||document.getElementById('strshow')).getBoundingClientRect();
   const cnt=document.querySelector('.r11-cnt'), n=cs.length;
   return {cs,edges:[set.left,go.left,...cs.map(c=>c.l)].map(Math.round),redges:[set.right,go.right,...cs.map(c=>c.r)].map(Math.round),
    cnt:cnt&&cnt.textContent.trim(),arcs:cnt?cnt.querySelectorAll('svg circle').length:0,want:relDoseFor?Math.round(100/Math.max(1,n)):0,plate:[plate.left,plate.right],card:[card.left,card.right]};});
  ok(cards.cs.length===3&&cards.cs.every(c=>c.bg==='rgb(255, 255, 255)'&&Math.round(c.h)===52),T+'each pick is a white card 52 high: '+JSON.stringify(cards.cs.map(c=>[c.nm,c.bg,c.h])));
  ok(cards.cs.every(c=>/^\d+$/.test(c.pt)&&+c.pt===cards.want),T+'each card carries its share of the count ('+cards.want+'): '+cards.cs.map(c=>c.pt));
  ok(cards.cs.every(c=>c.x==='rgb(209, 71, 67)'&&parseFloat(c.xw)>=12),T+'each card has the red-edged circle to take it out');
  ok(cards.cs.every(c=>c.sd&&c.sd!=='rgba(0, 0, 0, 0)'),T+'each card has its seat tile');
  ok(new Set(cards.edges).size===1&&new Set(cards.redges).size===1,T+'the cards, the settings and Release now share both edges: '+cards.edges+' | '+cards.redges);
  ok(cards.card.every((x,i)=>Math.abs(x-cards.plate[i])<=1),T+'and the Schedule card is as wide as the Release panel above it: '+cards.card+' | '+cards.plate);
  ok(cards.cnt==='100'&&cards.arcs===4,T+'the pattern count is a mark (one arc a pick) and the number: '+cards.cnt+' '+cards.arcs);

  /* remove one with its circle: it leaves the release and stays in the bank */
  await pg.click('#strel .r11-x'); await pg.waitForTimeout(400);
  const rm=await pg.evaluate(()=>({cards:document.querySelectorAll('#strel .st-rq').length,picked:Object.keys(IMP_PICK).filter(k=>IMP_PICK[k]).length,on:document.querySelectorAll('#imp .ip.on').length}));
  ok(rm.cards===2&&rm.picked===2&&rm.on===2,T+'taking a card out leaves two in the release and its pill back in the bank: '+JSON.stringify(rm));

  }catch(e){FAIL++;console.log('  FAIL '+T+'a check threw (the page is not round 11): '+String(e.message).split('\n')[0]);}
  try{
  /* ---- the settings ---- */
  const st=await pg.evaluate(()=>{
   const ticks=[...document.querySelectorAll('#strpacew .r11-tk')], w=document.getElementById('strpacew').getBoundingClientRect();
   const pc=document.getElementById('strpace'), dc=document.getElementById('strdose');
   const pos=ticks.map(t=>(t.getBoundingClientRect().left+1-w.left)/w.width);
   const txt=document.getElementById('strpacew').innerText.trim();
   return {n:ticks.length,pos,txt,pmin:pc.min,pmax:pc.max,dmin:dc.min,dmax:dc.max,dstep:dc.step,dtype:dc.type,ptype:pc.type,
    tg:[...document.querySelectorAll('.r11-tg')].map(b=>({t:b.textContent.trim(),svg:!!b.querySelector('svg')}))};});
  const want=[0.5,0.75,1,1.25,1.5,2].map(v=>(v-0.5)/1.5);
  ok(st.n===6&&st.pos.every((p,i)=>Math.abs(p-want[i])<=0.01),T+'Speed has six hash marks at 0.5, 0.75, 1, 1.25, 1.5 and 2: '+st.pos.map(p=>p.toFixed(2)));
  ok(st.txt==='',T+'and no numbers under them: "'+st.txt+'"');
  ok(st.ptype==='range'&&st.pmin==='0.5'&&st.pmax==='2'&&st.dtype==='range'&&st.dmin==='20'&&st.dmax==='100'&&st.dstep==='20',T+'Speed runs 0.5 to 2 and Patterns 20 to 100 by the release sizes, as sliders');
  ok(st.tg.length===2&&st.tg.every(b=>b.svg)&&/Audio/.test(st.tg[0].t)&&/Voice/.test(st.tg[1].t),T+'Audio and Voice are icon and name buttons: '+JSON.stringify(st.tg));
  await pg.evaluate(()=>{const f=document.getElementById('strpace'); f.value='0.78'; f.dispatchEvent(new Event('input',{bubbles:true})); f.dispatchEvent(new Event('change',{bubbles:true}));});
  const sn=await pg.evaluate(()=>({p:RUN.pace,v:document.getElementById('strpace').value,t:document.getElementById('strpacev').textContent}));
  ok(sn.p===0.75&&+sn.v===0.75,T+'Speed snaps 0.78 to 0.75: '+JSON.stringify(sn));
  await pg.evaluate(()=>{const f=document.getElementById('strdose'); f.value='60'; f.dispatchEvent(new Event('input',{bubbles:true})); f.dispatchEvent(new Event('change',{bubbles:true}));});
  await pg.waitForTimeout(300);
  const dv=await pg.evaluate(()=>({tot:STV.relTotal,shares:[...document.querySelectorAll('#strel .r11-pt')].map(e=>+e.textContent),cnt:document.querySelector('.r11-cnt').textContent.trim(),want:relDoseFor(2,60)}));
  ok(dv.tot===60&&dv.cnt==='60'&&dv.shares.length===2&&dv.shares.every(s=>s===dv.want),T+'Patterns 60 over two picks says '+dv.want+' each, the run\'s own division: '+JSON.stringify(dv));
  await pg.evaluate(()=>{STV.relTotal=100; for(const k in IMP_PICK)IMP_PICK[k]=false; impRender(); stRelPanel(); RUN.pace=1;});
  }catch(e){FAIL++;console.log('  FAIL '+T+'the page is not the round 11 page, a check threw: '+String(e.message).split('\n')[0]);}
  try{
  /* ---- round 11b: the gaps to the comp, measured from imprints11.html opened at 1920 ---- */
  await pg.evaluate(()=>{for(const k in IMP_PICK)IMP_PICK[k]=false; impRender(); stRelPanel();
   const heart=[...document.querySelectorAll('#imp .ip')].filter(e=>/^(Hatred|Resentment \(Heart\)|Rejection)/.test(e.textContent.trim()));
   heart.forEach(e=>e.click());}); await pg.waitForTimeout(500);
  const g=await pg.evaluate(()=>{
   const L=document.getElementById('impsl'), lb=L.getBoundingClientRect(), cs=getComputedStyle(L);
   const hs=[...document.querySelectorAll('#imp .ip-bh')], cl=[...document.querySelectorAll('#imp .ip-cloud')];
   const hb=hs.map(e=>e.getBoundingClientRect()), cb=cl.map(e=>e.getBoundingClientRect());
   const rows=[...cl[0].querySelectorAll('.ip')].map(e=>Math.round(e.getBoundingClientRect().top)), tops=[...new Set(rows)];
   const ip=cl[0].querySelector('.ip'), ics=getComputedStyle(ip);
   const rg=[...document.querySelectorAll('#strel .r11-rings circle')];
   const sv=document.querySelector('#strel .r11-rings'), li=document.querySelector('#strel .st-rq-wrap'); li.classList.add('st-rq-av');
   const dash=getComputedStyle(li.querySelector('.r11-sd'),'::after').content;
   const tg=document.getElementById('strtone'), bg=getComputedStyle(tg).backgroundColor;
   return {padL:cl[0].getBoundingClientRect().left-lb.left, today:document.querySelector('#j3host .j3-hd span').getBoundingClientRect().left-lb.left, padT:hb[0].top-document.getElementById('imp').getBoundingClientRect().top, h:ip.clientHeight+'px', fs:ics.fontSize, fw:ics.fontWeight,
    pitch:tops.length>1?tops[1]-tops[0]:0, hc:cb[0].top-(hb[0].top+hb[0].height), gap:hb[1].top-cb[0].bottom, rowGap:ics.gap,
    env:cs.getPropertyValue('--impenv').trim().slice(0,22), bgi:cs.backgroundImage.slice(0,20),
    rings:rg.length, rr:rg.map(c=>+c.getAttribute('r')), ro:rg.map(c=>+(+c.getAttribute('stroke-opacity')).toFixed(3)),
    rcol:rg[0]&&getComputedStyle(rg[0]).stroke, rz:sv&&getComputedStyle(sv).zIndex,
    dash, tone:CURP.ui.tone, tgOn:tg.getAttribute('aria-checked'), bg};});
  /* 27 December: the merged page puts Today and the bank in one room, 24 in for both, the first heading 20 under the bank's top */
  ok(Math.abs(g.padL-24)<=1&&Math.abs(g.today-g.padL)<=1&&Math.abs(g.padT-20)<=1,T+'the bank holds its pills 24 in from the side, level with Today, and its first heading 20 down: '+g.padL+', '+g.today+' and '+g.padT);
  ok(g.h==='36px'&&g.fs==='15px'&&g.fw==='600'&&g.rowGap==='8px',T+'pills are 36 high, 15 at 600, 8 apart: '+[g.h,g.fs,g.fw,g.rowGap]);
  ok(g.pitch===44&&g.hc===10&&g.gap===22,T+'rows sit on a 44 pitch, 10 under a heading and 22 above the next, as the comp does: '+[g.pitch,g.hc,g.gap]);
  ok(/^url\("?data:image\/png/.test(g.env)&&/url/.test(g.bgi),T+'the room behind the bank is the Field\'s renderer drawn at the bank\'s size: '+g.env);
  ok(g.rings===6&&g.rr.join()==='34,62,96,136,182,234'&&g.ro.join()==='0.15,0.128,0.106,0.084,0.062,0.04',T+'six rings behind the Release plate at the comp\'s radii and opacities: '+g.rr+' | '+g.ro);
  ok(g.rcol==='rgb(0, 136, 92)'&&g.rz==='-1',T+'in the lead pick\'s deep hub colour and under the content: '+g.rcol+' '+g.rz);
  ok(g.dash==='none',T+'a picked card\'s seat tile has no dashed ring: '+g.dash);
  ok(g.tone===true&&g.tgOn==='true'&&g.bg==='rgb(27, 23, 20)',T+'Audio is on by default, in black, through the tone preference: '+[g.tone,g.tgOn,g.bg]);
  const cn=await pg.evaluate(()=>{const b=document.createElement('button'); b.className='ip conn'; document.querySelector('#imp .ip-cloud').appendChild(b);
   const c=getComputedStyle(b), o={out:c.outlineStyle,sh:c.boxShadow}; b.remove(); return o;});
  ok(cn.out==='none'&&!/255, 255, 255, 0\.55/.test(cn.sh),T+'a connected pill wears no outline or light, as the comp has none: '+JSON.stringify(cn));
  }catch(e){FAIL++;console.log('  FAIL '+T+'a round 11b check threw: '+String(e.message).split('\n')[0]);}
  /* ---- 25 December: a room already drawn is kept, not drawn again on every return ---- */
  try{
  const k=await pg.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)), v=(id,n)=>document.getElementById(id).style.getPropertyValue(n);
   let draws=0; const d0=EnvFX.draw; EnvFX.draw=function(){draws++; return d0.apply(this,arguments);};
   const trip=async()=>{setTab(TAB.FIELD); await w(700); const f=v('stage','--envimg'); setTab(TAB.KNOW) /* CHANGED 25 December, owner ruling: the Compass has a room now */; await w(300); const off=v('stage','--envimg')+v('impsl','--impenv');
    setTab(TAB.IMPRINTS); await w(700); return {f,off,b:v('impsl','--impenv')};};
   await trip(); draws=0; const two=await trip(), again=draws;
   ENVSTILL.length=0; draws=0; const three=await trip(); EnvFX.draw=d0;
   return {again,fresh:draws,off:two.off.length,same:two.f===three.f&&two.b===three.b,len:[two.f.length,two.b.length],kept:ENVSTILL.length};});
  ok(k.again===0&&k.fresh>=2,T+'a second trip to the Field and the bank draws no room again: '+k.again+', and '+k.fresh+' when nothing is kept');
  ok(k.same&&k.len.every(n=>n>1000),T+'and the kept rooms are the ones a fresh drawing makes: '+k.len);
  ok(k.off===0&&k.kept<=8,T+'a page with no room carries none, and at most eight are kept: '+k.off+' and '+k.kept);
  }catch(e){FAIL++;console.log('  FAIL '+T+'a kept room check threw: '+String(e.message).split('\n')[0]);}
 await pg.close();
 }
 ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
 /* ---- QA-3: at a phone the page is one column, nothing runs off the right, Release now is reachable ---- */
 {
  const ph=await browser.newPage({viewport:{width:390,height:844}});
  await ph.goto(FILE,{waitUntil:'load'}); await booted(ph);
  await ph.evaluate(()=>{if(typeof obClose==='function')obClose();
   const i=PEOPLE.findIndex(p=>/sofia/i.test(p.nm)); const s=document.getElementById('psel');
   if(s&&i>=0){s.value=String(i); s.dispatchEvent(new Event('change',{bubbles:true}));}});
  await ph.waitForTimeout(1000); await ph.evaluate(()=>{setTab(TAB.IMPRINTS);}); await ph.waitForTimeout(1500);
  const q=await ph.evaluate(()=>{const r=s=>{const e=document.querySelector(s),b=e.getBoundingClientRect();return {l:b.left,r:b.right,t:b.top,w:b.width};};
   const go=document.getElementById('strun')||document.getElementById('strshow'); go.scrollIntoView(); const g=go.getBoundingClientRect();
   return {L:r('#j3host'),C:r('#strel'),R:r('#imp'),sw:document.documentElement.scrollWidth,iw:innerWidth,go:{l:g.left,r:g.right,h:g.height}};});
  ok([q.L,q.C,q.R].every(x=>x.w>200&&x.w<=q.iw&&x.l<=40&&x.r<=q.iw),'390: today, release and the bank stack in one column inside the screen: '+JSON.stringify([q.L,q.C,q.R]));
  /* the merged page's phone order, ui/discovermerge.js: SeaQ, today, release, then the filters and the bank */
  ok(q.L.t<q.C.t&&q.C.t<q.R.t&&q.sw<=q.iw,'390: today, then Release, then the bank, with no sideways scroll: '+[q.L.t,q.C.t,q.R.t]+', '+q.sw+' of '+q.iw);
  ok(q.go.l>=0&&q.go.r<=q.iw&&q.go.h>=40,'390: Release now is on the screen and a full touch size: '+JSON.stringify(q.go));
  await ph.close();
 }
 await browser.close();
 console.log('\n'+PASS+' passed, '+FAIL+' failed');
 process.exit(FAIL?1:0);
})();
