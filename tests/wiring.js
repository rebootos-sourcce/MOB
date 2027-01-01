#!/usr/bin/env node
/* ============================================================
   THE WIRING WALK. Every place, feeling, law, saboteur, mask, archetype and
   domain is followed from end to end, one at a time.

     in        putting it in changes what comes out
     page      it is drawn or listed on its page (places on Body, the rest
               on Analytics, once it is the person's own)
     opens     pressing it opens its own reading
     trace     the trace graph links it
     release   a release lowers it and puts its opposite in
     sentence  an everyday sentence reaches it

   A dash is a column that does not apply: nobody releases a law or writes a
   sentence that picks a domain. What is broken and known is held by name in
   HELD below. A new break fails, and so does a held one that now works, so
   the list cannot go stale.

        NODE_PATH=/opt/node22/lib/node_modules node tests/wiring.js
        WIRING_OUT=file.md   also writes the table

   Run from the repo root after both builds.
   ============================================================ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT } = require('./seed.js');
const ENGINE = path.resolve(process.env.ENGINE || 'engine.js');
const APP = path.resolve(process.env.ATUNED_FILE || 'source.html');
const COLS = ['in', 'page', 'opens', 'trace', 'release', 'sentence'];

/* ---------------- what is broken and known ---------------- */
const LAWS_ALL = '*';
const HELD = {
  /* the graph has no kind of node for a law */
  'law trace': LAWS_ALL,
  /* round NE: the Professional mask is hidden and never calculated */
  'mask in': ['Professional'], 'mask page': ['Professional'], 'mask opens': ['Professional'],
  'mask trace': ['Professional'], 'mask release': ['Professional'], 'mask sentence': ['Professional'],
  /* no mask is worn over the Heart or the Crown, so the climb stops at the
     mask for the four archetypes seated there */
  'archetype trace': ['Sage', 'Caregiver', 'Lover', 'Innocent'],
  /* eight domains have no archetype in the ARCHDOM table, and three more have
     only one of those four */
  'domain trace': ['Knowledge', 'Justice', 'Duty', 'Fate', 'Descent', 'Death', 'Connection',
    'Restoration', 'Provision', 'Trickster', 'Guardian'],
};

/* ---------------- the field each item is put in with ----------------
   Runs in node against engine.js and, as text, in the page, so both halves
   put a thing in the same way. */
const PUT = `
function wkFeel(s){s=s==='sadness'?'sad':s==='anxiety'?'anticipation':s;
 return CHILD.filter(function(c){return c.nm.toLowerCase()===s;})[0].nm;}
function wkClear(){loadProfile(blankProfile('walk'));}
/* a saboteur is its own recipe, its own places where it has them, and on a
   person where those alone are not enough, the domain that makes them land */
function wkSab(nm){
 var row=SAB33_BY[KB_KEY(nm)], lib=SAB_LIB_BY[KB_KEY(nm)];
 var tries=[[function(x){return (x[1]+x[2])/2;},!!lib],[function(x){return x[2];},!!lib],
  [function(x){return x[2]+0.4;},false]];
 for(var t=0;t<tries.length;t++){
  wkClear();
  row[1].forEach(function(x){S.charge[wkFeel(x[0])]=tries[t][0](x);});
  if(tries[t][1])lib.nids.forEach(function(i){S.addr[i]=10;});
  var r=compute(); if(r.sabs.some(function(s){return s.nm===nm;}))return r;}
 return null;}
function wkHeavy(){CHILD.forEach(function(c){S.charge[c.nm]=8;});}
/* the quiz's own answer for an archetype, which compute() reads */
function wkArch(i){
 var vals=ARCH.map(function(a,j){return j===i?10:0;});
 S.archSelf={rec:S.rec,vals:vals,order:S.arcs.slice(),no:false};}
/* the twenty one laws answered: an unanswered record reads as unread */
function wkLaws(v){SINAMES.forEach(function(l){S.law[l]=v;LAW_UNSET[l]=false;});}
function wkDom(i){S.dom=i;S.doms=[i];buildSoul();}
`;

/* ---------------- the engine half ---------------- */
const ctx = { console }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(ENGINE, 'utf8'), ctx);
vm.runInContext(PUT, ctx);
const engine = vm.runInContext(`(function(){
 var ROWS=[];
 var som=NODES.filter(function(n){return n.i<=108;});

 /* EVERY EVERYDAY SAYING, written out as a sentence a person would type */
 var say=function(s){return s.replace(/[\\^$~]/g,'').split(' ').map(function(w){
   if(w==='..')return '';
   if(/\\?$/.test(w))w=w.slice(0,-1);
   w=w.split('|')[0].replace(/^=/,'');
   return w==='I'?'I':w==='ME'?'me':w==='MY'?'my':w==='THEY'?'he':w==='HIM'?'him':w==='HIS'?'his':w==='NO'?'not':w;
  }).filter(Boolean).join(' ')+'.';};
 var sentences=[];
 EVERY.forEach(function(row){(row[3]||[]).forEach(function(s){sentences.push(say(s));});});
 CHILD.forEach(function(c){sentences.push('I feel '+c.nm.toLowerCase()+'.');});
 var lands={}, feels={};
 wkClear();
 /* the plain "I feel" lines first, so a feeling is tried with its own name */
 sentences=sentences.slice(-CHILD.length).concat(sentences.slice(0,-CHILD.length));
 sentences.forEach(function(t){
  var p=parseStory(t);
  (p.imprints||[]).concat(p.put||[]).forEach(function(im){
   if(im.node!=null){(lands[im.node]=lands[im.node]||[]).push(t);}
   /* only a feeling the words named moves the charge, not one guessed from a place */
   if(im.fetter&&(!im.inferred||im.felt)&&!im.weep){(feels[im.fetter]=feels[im.fetter]||[]).push(t);}});});
 /* stories written until the charge is where wanted */
 var write=function(pr,t){applyStory(t);applyStoryAddr(t);};
 /* the strongest sayings for a feeling first */
 Object.keys(feels).forEach(function(f){
  feels[f]=feels[f].map(function(t){wkClear(); write(null,t); return [t,S.charge[f]||0];})
   .sort(function(a,b){return b[1]-a[1];}).slice(0,8).map(function(x){return x[0];});});

 var graph=function(setup){
  var pr=blankProfile('walk'); pr.id='walk';
  loadProfile(pr); setup(); var r=compute(); r.rec='walk';
  var g=traceFromRecord(pr,[],r), linked={};
  g.edges.forEach(function(e){linked[e.from]=1;linked[e.to]=1;});
  return {g:g,has:function(k){return !!linked[k]&&g.nodes.some(function(n){return traceKey(n.type,n.id)===k;});}};};
 var reads=function(sel,nm,r){
  var o=insightRead(sel,r,{});
  var t=o&&o.id&&o.id.title;
  return !!(o&&o.pages&&o.pages.length&&t&&(t===nm||t===illPlain(nm)||String(t).toLowerCase().indexOf(String(nm).toLowerCase())>=0));};
 /* a release of these places: held goes down, the opposite goes in */
 var release=function(ids,weight){
  var q=ids.map(function(i){return BY[i];}).filter(function(n){return n&&n.cf;});
  if(!q.length)return false;
  compute();
  var was=weight(), rep0=q.map(function(n){return S.replace[n.cf]||0;}), w0=q.map(function(n){return n.sq*10;});
  q.forEach(function(n,k){relWrite(q,n,w0[k]);});
  compute();
  return weight()<was&&q.every(function(n,k){return S.replace[n.cf]>rep0[k];});};
 var row=function(kind,nm,cells,field,extra){ROWS.push(Object.assign({kind:kind,nm:nm,cells:cells,field:field},extra||{}));};

 /* a heavy field under each domain, so that what the graph can link for
    somebody is linked here: a mask is reached through a super complex */
 var climbs=DOMAINS.map(function(d,k){return graph(function(){wkHeavy(); wkDom(k);});});
 var pg={has:function(k){return climbs.some(function(g){return g.has(k);});}};
 var arches=ARCH.map(function(a,j){var out=[]; DOMAINS.forEach(function(d,k){
  if(k%4===0)out.push(graph(function(){wkHeavy(); wkDom(k); wkArch(j);}));}); return out;});
 var above=function(j,key){return arches[j].some(function(g){return g.has(key);});};
 som.forEach(function(n){
  wkClear(); var a=compute(); S.addr[n.i]=10; var r=compute();
  var c={}; c['in']=r.loaded.some(function(x){return x.i===n.i;})&&r.DQ>a.DQ;
  c.opens=reads({kind:'addr',i:n.i},n.k,r);
  c.trace=pg.has('pattern:'+n.i);
  wkClear(); S.charge[n.cf]=6; S.addr[n.i]=6; c.release=release([n.i],function(){return BY[n.i].sq;});
  c.sentence=!!lands[n.i];
  row('place',n.k,c,null,{i:n.i});});

 CHILD.forEach(function(ch){
  var ids=som.filter(function(n){return n.cf===ch.nm;}).map(function(n){return n.i;});
  wkClear(); var a=compute(); S.charge[ch.nm]=9; var r=compute();
  var c={}; c['in']=r.DQ>a.DQ&&r.loaded.length>0;
  c.opens=reads({kind:'fet',nm:ch.nm},ch.nm,r);
  c.trace=pg.has('pattern:fetter:'+ch.nm);
  var top=r.loaded.slice(0,3).map(function(n){return n.i;});
  c.release=release(top,function(){return W.reduce(function(s,n){return s+(n.cf===ch.nm?n.sq:0);},0);});
  wkClear(); (feels[ch.nm]||[]).slice(0,3).forEach(function(t){write(null,t);});
  c.sentence=(S.charge[ch.nm]||0)>0;
  row('feeling',ch.nm,c,{charge:ch.nm});});

 SINAMES.forEach(function(l){
  wkClear(); wkLaws(5); var a=compute(); S.law[l]=10; var r=compute();
  var c={}; c['in']=r.CQ>a.CQ;
  wkHeavy(); c.opens=reads({kind:'law',nm:l},l,compute());
  var lg=graph(function(){wkLaws(5); wkHeavy();});
  c.trace=lg.g.nodes.some(function(n){return n.type==='law'&&n.id===l;});
  row('law',l,c,{law:l});});

 SAB33.forEach(function(s){
  var nm=s[0], r=wkSab(nm), c={};
  c['in']=!!r&&r.DQ>0;
  c.opens=!!r&&reads({kind:'sab',nm:nm},nm,r);
  c.trace=!!r&&graph(function(){wkSab(nm);}).has('saboteur:'+nm);
  if(r){wkSab(nm); var one=compute().sabs.filter(function(x){return x.nm===nm;})[0];
   var ids=one.parts.map(function(n){return n.i;});
   c.release=release(ids,function(){return ids.reduce(function(a,i){return a+(BY[i].sq||0);},0);});}
  else c.release=false;
  /* the sentences for its own feelings, and for its own places, until it runs */
  var lib=SAB_LIB_BY[KB_KEY(nm)], mine=[];
  if(lib)lib.nids.forEach(function(i){if(lands[i])mine.push(lands[i][0]);});
  var heard=false;
  for(var dom=-1;dom<DOMAINS.length&&!heard;dom++){
   wkClear(); if(dom>=0)wkDom(dom);
   for(var round=0;round<14&&!heard;round++){
    s[1].forEach(function(x){var f=wkFeel(x[0]), list=feels[f]||[];
     if(list.length&&S.charge[f]<(x[1]+x[2])/2)write(null,list[round%list.length]);});
    mine.forEach(function(t){if(round<3)write(null,t);});
    heard=compute().sabs.some(function(y){return y.nm===nm;});}}
  c.sentence=heard;
  row('saboteur',nm,c,{sab:nm});});

 MASKS.forEach(function(m){
  var ids=som.filter(function(n){return m.b.indexOf(n.b)>=0;}).sort(function(a,b){return b.susc-a.susc;}).slice(0,6).map(function(n){return n.i;});
  var w=function(){var x=compute().maskRing.filter(function(y){return y.nm===m.nm;})[0]; return x?x.w:0;};
  var put=function(){ids.forEach(function(i){S.addr[i]=10;});};
  wkClear(); var a=w(); put(); var r=compute(); var c={};
  c['in']=w()>a;
  c.opens=r.maskRing.some(function(x){return x.nm===m.nm;})&&reads({kind:'mask',nm:m.nm},m.nm,r);
  c.trace=pg.has('mask:'+m.nm);
  c.release=w()>0&&release(ids.slice(0,3),w);
  wkClear(); ids.forEach(function(i){if(lands[i])write(null,lands[i][0]);});
  var said=W.some(function(n){return m.b.indexOf(n.b)>=0&&lands[n.i];});
  c.sentence=said&&w()>0;
  row('mask',m.nm,c,{mask:ids});});

 ARCH.forEach(function(a,i){
  wkClear(); wkArch(i); var r=compute(); var c={};
  c['in']=r.pi===i;
  wkHeavy(); c.opens=reads({kind:'arch',nm:a.nm},a.nm,compute());
  /* the climb reaches it from a mask worn over its point */
  c.trace=above(i,'archetype:'+a.nm);
  row('archetype',a.nm,c,{arch:i});});

 DOMAINS.forEach(function(d,i){
  wkClear(); CHILD.forEach(function(x){S.charge[x.nm]=5;}); var before=NODES.map(function(n){return Math.round((n.sq||0)*100);}).join();
  wkClear(); CHILD.forEach(function(x){S.charge[x.nm]=5;}); wkDom((i+1)%DOMAINS.length); compute(); var other=NODES.map(function(n){return Math.round(n.sq*100);}).join();
  wkClear(); CHILD.forEach(function(x){S.charge[x.nm]=5;}); wkDom(i); var r=compute(); var mine=NODES.map(function(n){return Math.round(n.sq*100);}).join();
  var c={}; c['in']=mine!==other||mine!==before;
  c.opens=reads({kind:'dom',nm:d.nm},d.nm,r);
  c.trace=ARCH.some(function(a,j){var x=archDomainOf(a.nm); if(!x||x.nm!==d.nm)return false;
   return above(j,'domain:'+d.nm);});
  row('domain',d.nm,c,{dom:i});});
 return ROWS;})()`, ctx);

/* ---------------- the page half ---------------- */
(async () => {
  const browser = await chromium.launch();
  guardBrowser(browser);
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(FULL_SIGHT);
  await page.goto('file://' + APP + '?dev=1');
  await page.waitForFunction(() => typeof setTab === 'function' && typeof PUT === 'undefined' && document.getElementById('rdrill'));
  await page.addScriptTag({ content: PUT });

  /* Body: each place is drawn front or back, its dot can be pressed, and the
     list that opens carries a row that opens the place itself */
  await page.evaluate(() => { wkClear(); setTab(TAB.ENERGY); render(); });
  await page.waitForFunction(() => typeof BMG !== 'undefined' && BMG && BMG.places.length && BM.pan && BM.pan.length);
  await page.waitForTimeout(1500);
  const places = await page.evaluate(() => {
    const out = {};
    const regs = BMG.reg.map(r => ({ key: r.key, v: r.v, ids: bmRegIds([r]) }));
    for (let i = 1; i <= 108; i++) {
      const drawn = BMG.places.some(p => p.ids.indexOf(i) >= 0 && (bmSolidOn(p, 0) || bmSolidOn(p, 1)));
      const reg = regs.filter(r => r.ids.indexOf(i) >= 0)[0];
      let opens = false;
      if (reg) {
        rdClose(); bmOpenKey(reg.key, false);
        const row = document.querySelector('#rdrill .ad-r[data-addr="' + i + '"]');
        if (row) { row.click();
          const t = (document.getElementById('rdrill').innerText || '').toLowerCase();
          opens = t.indexOf(String(BY[i].k).toLowerCase()) >= 0; }
      }
      out[i] = { page: drawn && !!reg, opens: opens };
    }
    return out;
  });

  /* Analytics: each is put in the way the engine half puts it in, found on
     the page, pressed, and the card has to be its own */
  const rest = [];
  for (const row of engine.filter(r => r.kind !== 'place')) {
    rest.push(await page.evaluate(([kind, nm, f]) => {
      wkClear();
      let key = null;
      if (kind === 'feeling') { S.charge[nm] = 9; key = 'axis|' + nm; }
      if (kind === 'law') { wkLaws(5); S.law[nm] = 10; key = 'law|' + nm; }
      if (kind === 'saboteur') { if (!wkSab(nm)) return { page: false, opens: false }; key = 'chain|' + nm; }
      if (kind === 'mask') { f.mask.forEach(i => { S.addr[i] = 10; }); key = 'mask|' + nm; }
      if (kind === 'archetype') { wkArch(f.arch); key = 'arch|' + nm; }
      if (kind === 'domain') { wkDom(f.dom); key = 'dom|' + nm; }
      ANA_PICK = null; ANA_TRAIL = []; rdClose(); setTab(TAB.ANALYTICS); render();
      const el = [].slice.call(document.querySelectorAll('[data-ana]')).filter(x => x.getAttribute('data-ana') === key)[0];
      if (!el) return { page: false, opens: false };
      el.click();
      const t = (document.getElementById('rdrill').innerText || '').toLowerCase();
      /* a mask can carry a display name, MASK_SAY */
      const names = [nm, illPlain(nm), kind === 'mask' && typeof MASK_SAY !== 'undefined' && MASK_SAY[nm]].filter(Boolean);
      return { page: true, opens: names.some(n => t.indexOf(n.toLowerCase()) >= 0) };
    }, [row.kind, row.nm, row.field]));
  }
  await browser.close();

  let r = 0;
  engine.forEach(row => {
    const got = row.kind === 'place' ? places[row.i] : rest[r++];
    row.cells.page = got.page;
    /* pressing has to work in both halves */
    row.cells.opens = !!row.cells.opens && got.opens;
  });

  /* ---------------- the ledger ---------------- */
  const KINDS = ['place', 'feeling', 'law', 'saboteur', 'mask', 'archetype', 'domain'];
  let passed = 0, failed = 0, red = 0;
  const table = [], lines = [];
  for (const kind of KINDS) {
    const rows = engine.filter(x => x.kind === kind);
    const cells = [];
    for (const col of COLS) {
      if (!rows.some(x => col in x.cells)) { cells.push('-'); continue; }
      const bad = rows.filter(x => !x.cells[col]).map(x => x.nm);
      cells.push((rows.length - bad.length) + '/' + rows.length);
      const held = HELD[kind + ' ' + col], want = held === LAWS_ALL ? rows.map(x => x.nm) : (held || []);
      const fresh = bad.filter(n => want.indexOf(n) < 0), mended = want.filter(n => bad.indexOf(n) < 0);
      if (bad.length) lines.push(kind + ', ' + col + ', ' + bad.length + ' of ' + rows.length + ': ' + bad.join(', '));
      if (fresh.length) { failed++; console.log('  FAIL  ' + kind + ' ' + col + ', broken wire: ' + fresh.join(', ')); }
      else if (mended.length) { failed++; console.log('  FAIL  ' + kind + ' ' + col + ', works now, take it off HELD: ' + mended.join(', ')); }
      else if (bad.length) { red++; console.log('  held  ' + kind + ' ' + col + ', ' + bad.length + ' of ' + rows.length); }
      else { passed++; console.log('  ok    ' + kind + ' ' + col + ', ' + rows.length + ' of ' + rows.length); }
    }
    table.push('| ' + kind + ' | ' + rows.length + ' | ' + cells.join(' | ') + ' |');
  }
  if (errors.length) { failed++; console.log('  FAIL  the page threw: ' + errors.slice(0, 3).join(' / ')); }
  else passed++;
  const md = ['| kind | total | ' + COLS.join(' | ') + ' |', '|---|---|' + COLS.map(() => '---').join('|') + '|']
    .concat(table).join('\n');
  console.log('\n' + md + '\n');
  lines.forEach(l => console.log(l));
  if (process.env.WIRING_OUT) fs.writeFileSync(process.env.WIRING_OUT,
    '# The wiring walk\n\nWorks out of total. A dash does not apply.\n\n' + md + '\n\n## What fails, by name\n\n'
    + lines.map(l => '- ' + l).join('\n') + '\n');
  console.log('\n===== ' + passed + ' passed, ' + failed + ' failed, ' + red + ' expected red =====');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.log(e.stack); process.exit(1); });
