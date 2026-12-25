/* ============================================================
   THE LEFT MENU, GATED. The Field's readings rail as the owner ruled it.
   node tests/railmenu.js, and called from tests/functional.js so a full run
   holds it through the same code.

   His words, in the order they landed (TASKS.md):
     OT  "coherence just changes CQ, decoherence changes to DQ ... Vitality to
         me is energy. Energy is yellow. Awareness is Indigo will is blue ...
         benign malignant, I want a halo and a pitchfork."
     OV  "we're just going to use CQ and DQ."
     OX  "let the boundary be the oscillation range."
     PC  "don't use a symbols by themselves they look really bad"
     PO  every label, symbol and term shows its plain meaning where it stands.
     30 October, r1 "the level" from mockups/dual-readings, picked for the
         left-hand side: "Yeah, those are the menus I like. For the left-hand
         side." It replaced round RB's bar, every row one 44px fill with the
         words inside it, which the review graded C+ because "the rail draws
         a lean and an amount with the same shape, so the eye cannot tell
         which way from how much without reading the words."

   NAMED CHANGE, 30 October. RM1 to RM4 and RM12 held round RB's drawing and
   are rewritten to hold r1's: what each family checks is said below, and
   RB's CQ and DQ on one bar became CQ against its own shadow, with DQ an
   amount, because DQ is not 100 less CQ (engine/compute.js) and a line at 50
   between them drew a figure the engine does not compute.

   Each rule below is one check family, named so a failure says which ruling
   it broke:
     RM1  two families, one grammar: every row one line of words over one
          track, one left edge, one width, stacked, pairs first; the pairs'
          and the amounts' line and track the same height, Flow's track the
          only taller one; a head for each family; nothing else in the block
     RM2  coherence is CQ against its own shadow, lawSQ, in the accent and the
          root red, both halves doors to CQ's reading, one figure over the
          centre; DQ is an amount, its own door, in the root red
     RM3  the swing: a faint mark wanders on the Field's clock inside the band
          the reading wanders in, the solid mark holds the figure, and under
          Quiet nothing wanders
     RM4  a pair's mark stands at the right pole's share from the left end,
          its fill grows from the centre line toward the lean, and its figure
          is the leaning side's share
     RM5  benign carries the halo and malignant the pitchfork
     RM6  vitality is yellow, awareness indigo and will blue
     RM7  no symbol stands alone: every mark sits beside its word
     RM8  every word carries its plain meaning, the table's own sentence
     RM9  every door is a button a keyboard reaches in reading order, with a
          name a screen reader says, and Enter opens the reading
     RM10 every door is at least 44 by 44
     RM11 on a phone the menu fits: no sideways scroll, a 16 pixel gutter
     RM12 an unread field prints no figure, lays no colour and swings nothing
     RM13 Flow is seven cells root to crown, each filled to its seat's pass,
          and it is blocked only at a seat flSeats calls held

   Checked against known bad cases first, as the repository asks: a block
   with a mark standing alone and a word with no carrier is put on the page
   and RM7 and RM8 must call both bare before they are trusted on anything
   real. And on 30 October this file was run against the build from before
   r1 first, where it read 56 passed and 24 failed, in RM1, RM2, RM3, RM4 and
   RM8, and the RM13 step threw (that build has no rbSeatHeld) and was
   counted under RM1; then on r1, where it read 134 passed, 0 failed.
   ============================================================ */
async function railMenuGate(browser,FILE,ok,booted){
 const SWEEP=async pg=>pg.waitForTimeout(await pg.evaluate(()=>
  (typeof ENTER_SPAN==='number'?ENTER_SPAN:600)+9*(typeof ENTER_STAGGER==='number'?ENTER_STAGGER:62)+400));
 /* CHANGED 25 December: the dials were drawn at 1600 until the approved Field of 19 December
    (d5d8e0049) put its rows there, held by tests/fieldnight.js and tests/navpour.js. The dials are
    drawn at 900 and under, so that is where they are measured. */
 for(const [w,h] of [[900,1000],[390,844]]){
  const tag=w+': ', phone=w<600;
  const ctx=await browser.newContext({viewport:{width:w,height:h},isMobile:phone,hasTouch:phone});
  const pg=await ctx.newPage();
  const err=[]; pg.on('pageerror',e=>err.push(e.message));
  /* the column is opened the way a person who opened it once finds it, by the
     seed in tests/seed.js and not by a setItem at document start: a store
     touched that early can be one the browser never connected (17 October).
     One document on a fresh context, so the seed's "only when lcol is unset"
     is the unconditional write this was. */
  try{ const {FULL_SIGHT,LCOL_SEED}=require('./seed.js'); await pg.addInitScript(LCOL_SEED); await pg.addInitScript(FULL_SIGHT); }catch(e){}
  await pg.goto(FILE); await booted(pg);
  try{
  const load=async nm=>{await pg.evaluate(nm=>{var i=PEOPLE.findIndex(x=>x.nm===nm); if(i<0)i=0;
    loadP(i); setTab(TAB.FIELD);
    if(document.body.classList.contains('lshut')){var f=document.getElementById('lopen');/* CHANGED 22 December, owner ruling */ if(f)f.click();}
    render();},nm); await SWEEP(pg);};

  /* ---- the scans, and the known bad case they must call bare first ---- */
  const scans=`
   window.__rmVis=function(e){var s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden')return false;
    var r=e.getBoundingClientRect();return r.width>0&&r.height>0;};
   /* RM7: a mark is bare unless the row, the pole of a pair, or the family
      head it is drawn in carries a word. Outside those its own parent has to
      carry one. Figures, dashes and the pair's chevrons beside its figure
      are not words, and a chevron is not a mark that needs one: it points at
      the lit pole's word on the same line. A family head's icon is the same
      case as a pair pole's icon (.rb2-f): its word moved into data-tip-k and
      the spoken name on 30 October, his words, "get rid of the text that
      says where you lean and how much", so the mark itself carries no word
      any more and is excluded the same way a pair pole already was. */
   window.__rmBareMarks=function(root){var bad=[];
    root.querySelectorAll('svg').forEach(function(s){if(!__rmVis(s))return;
     if(s.closest('.rb2-f,.rb-cells,.rb-fam'))return;
     /* a ring button (rbOrb, 1 December) carries its word under the ring */
     var unit=s.closest('.rbar,.rb-orb,.rb2-p,.rb-fam')||s.parentElement;
     var words=((unit&&unit.innerText)||'').replace(/[\\s\\u2013\\d.%+-]+/g,'');
     if(!words)bad.push((s.outerHTML||'').slice(0,60));});
    return bad;};
   /* RM8: a word is bare when no carrier at its own end of the row, or above
      it, says the table's sentence for it */
   window.__rmBareWords=function(root,ctx){var out=[];
    root.querySelectorAll('.rb-n,.rb2-n,.rb-fam,.rb-orb .fb-nm').forEach(function(n){if(!__rmVis(n))return;
     var word=(n.textContent||'').replace(/\\s+/g,' ').trim(); if(!word)return;
     /* #ACTBAR READS 'gate', EVERY OTHER CARRIER READS ITS OWN CTX, 2 December:
        the six action tiles carry the sentence written for them under
        'gate:' (gloss.js, 10 November), not 'rail:' like the rest of this
        dock -- checking them against the passed ctx would pass or fail by
        accident off an unrelated entry sharing the same bare word
        (rail:awareness is the XYZ axis, plain 'intention' a GLOSS term). */
     var wctx=(n.closest('#actbar'))?'gate':ctx;
     var say=(typeof unpackOf==='function')?unpackOf(word,wctx):'';
     var tips=[], up=n.closest('[data-tip]'); if(up)tips.push(up.getAttribute('data-tip'));
     var pair=n.closest('.rb2'), side=n.closest('.rb2-p');
     if(pair&&side){var k=pair.querySelector('.rb2-k.'+(side.classList.contains('l')?'l':'r')); if(k)tips.push(k.getAttribute('data-tip')||'');
      var host=pair.parentElement&&pair.parentElement.closest('[data-tip]'); if(host)tips.push(host.getAttribute('data-tip')||'');}
     out.push({word:word,entry:!!say,glossed:!!say&&tips.join(' | ').indexOf(say)>=0});});
    return out;};
   /* where a percent transform puts a layer, as a share of its own width */
   window.__rmX=function(e){if(!e)return null;var t=e.style.transform||'';
    var m=/translateX\\((-?[\\d.]+)%\\)/.exec(t); if(m)return +m[1];
    m=/scaleX\\((-?[\\d.]+)\\)/.exec(t); return m?+m[1]:null;};`;
  await pg.addScriptTag({content:scans});
  const bad=await pg.evaluate(()=>{
   const d=document.createElement('div'); d.id='rm-bad'; d.style.cssText='position:fixed;left:0;top:0;z-index:99999;background:#fff;color:#000;width:300px';
   d.innerHTML='<span class="x"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg></span>'
    +'<div class="rbar"><span class="rb-row"><span class="rb-n">Vitality</span><span class="rb-v">0.42</span></span></div>';
   document.body.appendChild(d);
   const r={marks:__rmBareMarks(d).length, words:__rmBareWords(d,'rail')}; d.remove(); return r;});
  ok(bad.marks===1,'RM7: '+tag+'the scan calls a mark standing alone bare before it is trusted, found '+bad.marks);
  ok(bad.words.length===1&&!bad.words[0].glossed,'RM8: '+tag+'the scan calls a word with no carrier bare before it is trusted, '+JSON.stringify(bad.words));

  /* ---- a loaded field, Tomas, who carries the widest coherence band ---- */
  await load('Tomas');
  /* RM6 NEEDS REAL EVIDENCE, 2 December: verpShare() is null, and every
     gate tile dim, until a story matches one of VERPCUE's phrases
     (engine/verp.js), and Tomas's own seed story (engine/data/people.js)
     carries none. This pokes VERPMIX, the engine's own accumulator,
     directly, the same way RM3 above pokes S.t rather than re-deriving the
     clock, so the colour-by-side check below has something real to read. */
  await pg.evaluate(()=>{
   if(typeof VERPMIX==='object'){VERPMIX.aware=3;VERPMIX.detach=2;VERPMIX.intent=1;
    VERPMIX.ignore=1;VERPMIX.attach=2;VERPMIX.averse=3;}
   if(typeof render==='function')render();});
  await SWEEP(pg);
  const st=await pg.evaluate(()=>{
   const d=document.getElementById('fdock'); if(!d)return {missing:true};
   const rows=[...d.querySelectorAll('.rbar,.rb2')].filter(__rmVis), rr=rows.map(e=>e.getBoundingClientRect());
   const kids=[...d.querySelectorAll('*')].filter(e=>__rmVis(e)&&!e.closest('.rbar,.rb2,.rb-orb,#bal,#polbar,.rb-fam')&&e.children.length===0&&(e.textContent||'').trim());
   const singles=[...d.querySelectorAll('.rbar')].filter(__rmVis);
   const pairs=[...d.querySelectorAll('.rb2')].filter(__rmVis);
   const R=compute();
   const hOf=s=>[...new Set(rows.map(e=>{const x=e.querySelector(s);return x?Math.round(x.getBoundingClientRect().height):null;}).filter(v=>v!==null))];
   return {missing:false,
    order:rows.map(e=>e.classList.contains('rb2')?'pair:'+e.getAttribute('data-pair'):'bar:'+((e.querySelector('.rb-n')||{}).textContent||'').trim()),
    heights:rr.map(r=>Math.round(r.height)), lefts:[...new Set(rr.map(r=>Math.round(r.left)))], widths:[...new Set(rr.map(r=>Math.round(r.width)))],
    lines:[...new Set(hOf('.rb-row').concat(hOf('.rb2-ln')))],
    tracks:[...new Set(rows.filter(e=>!e.classList.contains('rb-flow')).map(e=>Math.round((e.querySelector('.rb-t,.rb2-t')||{getBoundingClientRect:()=>({height:0})}).getBoundingClientRect().height)))],
    flowTrack:Math.round((d.querySelector('.rbar.rb-flow .rb-t')||{getBoundingClientRect:()=>({height:0})}).getBoundingClientRect().height),
    stacked:rr.every((r,i)=>i===0||r.top>=rr[i-1].bottom-0.5),
    heads:[...d.querySelectorAll('.rb-fam')].filter(__rmVis).map(e=>e.getAttribute('data-tip-k')||''),
    /* read here and not in the runner: the node side has no document, which
       is how the first cut of this check threw the whole group on 1 December */
    famGone:!document.getElementById('rbgha')&&!document.getElementById('rbghb'),
    headAbove:(()=>{const a=document.getElementById('rbgha'),b=document.getElementById('rbghb');if(!a||!b)return false;
     const ar=a.getBoundingClientRect(),br=b.getBoundingClientRect(),firstPair=pairs[0],firstBar=singles[0];
     return ar.bottom<=firstPair.getBoundingClientRect().top+0.5&&br.top>=pairs[pairs.length-1].getBoundingClientRect().bottom-0.5&&br.bottom<=firstBar.getBoundingClientRect().top+0.5;})(),
    loose:kids.map(e=>e.textContent.trim().slice(0,30)),
    others:['.rw-rad','.rw-bus','.rb-hash','.ax','.fdl','#axpick','[data-axd]','.rb-waverow','.rb-wave','.rb-over','.rb2-now'].filter(s=>{const e=d.querySelector(s)||document.querySelector(s);return e&&__rmVis(e);}),
    pairNames:pairs.map(p=>[...p.querySelectorAll('.rb2-n')].map(n=>n.textContent.trim())),
    pairFigs:pairs.map(p=>[...p.querySelectorAll('.rb2-v')].map(n=>n.textContent.trim())),
    halves:pairs.map(p=>[...p.querySelectorAll('.rb2-k')].map(k=>k.getAttribute('data-q')).join()),
    cohIn:!!document.querySelector('#key .rb2[data-pair=coh]'),
    dqRow:(()=>{const e=d.querySelector('#keylo .rbar[data-q=dq]');return e?{nm:(e.querySelector('.rb-n')||{}).textContent.trim(),c:(e.style.getPropertyValue('--c')||'').trim().toLowerCase(),
     fill:parseFloat((e.querySelector('.rb-f')||{style:{}}).style.width),v:(e.querySelector('.rb-v')||{}).textContent.trim()}:null;})(),
    dqOnPair:pairs.some(p=>/\bShadow\b/.test(p.textContent)),
    lc:pairs.map(p=>getComputedStyle(p).getPropertyValue('--lc').trim().toLowerCase()),
    rc:pairs.map(p=>getComputedStyle(p).getPropertyValue('--rc').trim().toLowerCase()),
    singleCol:singles.map(e=>[((e.querySelector('.rb-n')||{}).textContent||'').trim(),(e.style.getPropertyValue('--c')||'').trim().toLowerCase()]),
    /* the four as ring buttons since 1 December (rbOrb), moved from #keylo
       to #keytop on 2 December so Flow could keep #keylo to itself */
    orbs:[...d.querySelectorAll('#keytop .rb-orb')].filter(__rmVis).map(e=>{const r=e.getBoundingClientRect();
     return {nm:e.querySelector('.fb-nm').textContent.trim(),c:(e.style.getPropertyValue('--c')||'').trim().toLowerCase(),
      dash:parseFloat(e.querySelector('.fb-arc .val').getAttribute('stroke-dasharray')),w:+e.getAttribute('data-w'),
      v:e.querySelector('.fb-v').textContent.trim(),top:Math.round(r.top),h:r.height,wd:r.width};}),
    /* THE SIX, AS RING BUTTONS TOO, 2 December: #actbar's own replacement
       for the action pair bar, same rbOrb shape and the same measurements
       as the four above, read apart from them because Awareness is a name
       both this group and the XYZ group above carry (VERP's own gate and
       the core axis are two real, separately named things in the engine
       that happen to share one English word; open to his correction, not
       solved here by inventing a new name for either). */
    actOrbs:[...d.querySelectorAll('#actbar .rb-orb')].filter(__rmVis).map(e=>{const r=e.getBoundingClientRect();
     return {nm:e.querySelector('.fb-nm').textContent.trim(),c:(e.style.getPropertyValue('--c')||'').trim().toLowerCase(),
      dash:parseFloat(e.querySelector('.fb-arc .val').getAttribute('stroke-dasharray')),w:+e.getAttribute('data-w'),
      v:e.querySelector('.fb-v').textContent.trim(),nm2:e.getAttribute('aria-label')||'',
      top:Math.round(r.top),h:r.height,wd:r.width};}),
    want:{Vitality:seatCol('Solar').toLowerCase(),Awareness:seatCol('3rd Eye').toLowerCase(),Will:seatCol('Throat').toLowerCase()},
    accent:getComputedStyle(document.body).getPropertyValue('--accent').trim().toLowerCase(),
    root:seatCol('Root').toLowerCase(), heart:seatCol('Heart').toLowerCase(),
    cq:R.CQ, dq:R.DQ, lawSQ:R.lawSQ,
    leanIc:(document.querySelector('#polbar .rb2-p.l svg path')||{getAttribute:()=>''}).getAttribute('d'),
    malIc:(document.querySelector('#polbar .rb2-p.r svg path')||{getAttribute:()=>''}).getAttribute('d'),
    /* the rail's own drawn set, by name (RB_IC), since the glyphs were redrawn from the approved art */
    haloIs:!!document.querySelector('#polbar .rb2-p.l svg path')&&RB_IC.halo.indexOf(document.querySelector('#polbar .rb2-p.l svg path').getAttribute('d'))>=0,
    forkIs:!!document.querySelector('#polbar .rb2-p.r svg path')&&RB_IC.negative.indexOf(document.querySelector('#polbar .rb2-p.r svg path').getAttribute('d'))>=0,
    marks:__rmBareMarks(d), words:__rmBareWords(d,'rail'),
    dockR:d.getBoundingClientRect().right, panelR:document.getElementById('lpanel').getBoundingClientRect().right,
    panelScroll:document.getElementById('lpanel').scrollWidth-document.getElementById('lpanel').clientWidth,
    /* THE COLOUR AS DRAWN, 6 December. Every check above reads the inline
       --c on the button, which was right for five days while .fb-orb's own
       --c:var(--accent) painted all ten tiles the accent: the owner saw it on
       the fourth ask, no gate did. So each tile's button --c is resolved by
       a probe that inherits it, and the mark and the ring must draw that.
       Run against the build from before the fix first: it failed all ten. */
    drawn:[...d.querySelectorAll('#keytop .rb-orb,#actbar .rb-orb')].filter(__rmVis).map(e=>{
     const pr=document.createElement('i'); pr.style.color='var(--c)'; e.appendChild(pr);
     const want=getComputedStyle(pr).color; pr.remove();
     return {nm:e.querySelector('.fb-nm').textContent.trim(),want,
      mark:getComputedStyle(e.querySelector('.fb-gl')).color,ring:getComputedStyle(e.querySelector('.fb-arc .val')).stroke};})};});
  ok(!st.missing,'RM1: '+tag+'the readings block is on the page');
  if(!st.missing){
   /* NAMED CHANGE, 1 December, screenshot 117: the DQ row is gone and
      Vitality, Awareness, Will and Radiance are the Body page's ring
      buttons, in one row between the pairs and Flow (ui/ui.js) */
   /* NAMED CHANGE, OVERRIDDEN 2 December: round PO's "Action joins the
      pairs as a fourth" is undone by his own next round, "instead of it
      being a bar, it should be 3 icons on top, 3 icons on bottom." Action
      is six rbOrb tiles now (#actbar), the same shape as Vitality's own
      four and not a .rb2 pair, so it never enters this order list; what
      follows is the three real pairs left (coherence, orientation,
      balance) and then Flow. */
   ok(JSON.stringify(st.order)===JSON.stringify(['pair:coh','pair:lean','pair:bal','bar:Flow']),
    'RM1: '+tag+'four rows, the three pairs first and then Flow, '+JSON.stringify(st.order));
   /* NAMED CHANGE, 1 December, his words: "Vitality, awareness, will, and
      radiance. Do those 2 by 2." Two rows of two now, not one row of four;
      each pair in the row shares a top, the two rows do not. */
   ok(JSON.stringify(st.orbs.map(o=>o.nm))==='["Vitality","Awareness","Will","Radiance"]'
     &&new Set(st.orbs.map(o=>o.top)).size===2&&st.orbs[0].top===st.orbs[1].top&&st.orbs[2].top===st.orbs[3].top&&st.orbs[0].top<st.orbs[2].top
     &&st.orbs.every(o=>o.h>=44&&o.wd>=44&&Math.abs(o.dash-o.w)<0.1),
    'RM1: '+tag+'the four are ring buttons two by two, each at the 44px floor, each ring filled to its own figure, '+JSON.stringify(st.orbs));
   /* THE SIX, THREE ON TOP AND THREE UNDER, 2 December, his words: "3 icons
      on top, 3 icons on bottom." Awareness, Detachment and Intention are
      VERP's higher side; Ignorance, Attachment and Aversion its lower,
      the same split frGates (ui/fieldbar.js) and the wheel's own fan
      (verpArrows, ui/wheel.js) already use. */
   ok(JSON.stringify(st.actOrbs.map(o=>o.nm))==='["Awareness","Detachment","Intention","Ignorance","Attachment","Aversion"]'
     &&new Set(st.actOrbs.slice(0,3).map(o=>o.top)).size===1&&new Set(st.actOrbs.slice(3).map(o=>o.top)).size===1
     &&st.actOrbs[0].top<st.actOrbs[3].top
     &&st.actOrbs.every(o=>o.h>=44&&o.wd>=44&&Math.abs(o.dash-o.w)<0.1),
    'RM1: '+tag+'the six Laws of Action gates are ring buttons, three over three, each at the 44px floor, each ring filled to its own figure, '+JSON.stringify(st.actOrbs));
   ok(st.heights.every(x=>x>=44)&&st.lefts.length===1&&st.widths.length===1&&st.stacked,
    'RM1: '+tag+'every row at the 44px floor, one left edge, one width, stacked, '+JSON.stringify({h:st.heights,l:st.lefts,w:st.widths,stacked:st.stacked}));
   ok(st.lines.length===1&&st.tracks.length===1&&st.tracks[0]===16&&st.flowTrack===24,
    'RM1: '+tag+'one grammar: every line of words one height, every track 16px but Flow\'s 24, '+JSON.stringify({lines:st.lines,tracks:st.tracks,flow:st.flowTrack}));
   /* NAMED CHANGE, 1 December: "remove the small X icons", which were these */
   ok(JSON.stringify(st.heads)==='[]'&&st.famGone,
    'RM1: '+tag+'the two family heads are gone, '+JSON.stringify(st.heads));
   ok(st.loose.length===0,'RM1: '+tag+'no words stand in the block outside a row or a head, '+JSON.stringify(st.loose));
   ok(st.others.length===0,'RM1: '+tag+'no wire, no dial, no style switch, no text row, no hash column, no wave and no words drawn inside a fill, '+JSON.stringify(st.others));
   /* NAMED CHANGE, 1 December: the other end reads DQ, a word and not a
      figure (ui/ui.js says why the end is still drawn to lawSQ) */
   ok(st.cohIn&&JSON.stringify(st.pairNames[0])==='["CQ","Shadow"]'&&st.halves[0]==='cq,cq'&&st.dqOnPair,
    'RM2: '+tag+'coherence reads CQ at one end and Shadow at the other (20 December: it said DQ while drawing 100 less CQ), both halves doors to CQ\'s reading, '+JSON.stringify({names:st.pairNames[0],halves:st.halves[0],dqOnPair:st.dqOnPair}));
   ok(st.lc[0]&&st.rc[0]&&st.lc[0]!==st.rc[0]&&st.lc[0]===st.accent&&st.rc[0]===st.root,
    'RM2: '+tag+'in two opposing colours, CQ the accent blue and its shadow the root red, '+JSON.stringify({l:st.lc[0],r:st.rc[0],accent:st.accent,root:st.root}));
   const pc=v=>Math.round(v)>0?Math.round(v)+'%':'–';
   const lean=Math.round(st.cq)>50?pc(st.cq):Math.round(st.cq)<50?pc(st.lawSQ):'50%';
   ok(st.lawSQ!==null&&Math.abs(st.lawSQ-(100-st.cq))<1e-6&&JSON.stringify(st.pairFigs[0])===JSON.stringify([lean]),
    'RM2: '+tag+'the pair prints one figure, the leaning side\'s share, '+JSON.stringify(st.pairFigs[0])+' for CQ '+st.cq.toFixed(1)+' and shadow '+(st.lawSQ===null?'null':st.lawSQ.toFixed(1)));
   ok(!st.dqRow,'RM2: '+tag+'DQ is no row of its own any more, 1 December, '+JSON.stringify(st.dqRow));
   /* ACTION LEFT THE PAIR SHAPE, 2 December, so only orientation and
      balance remain here; see RM4's own action check further down for
      what replaced it. */
   ok(JSON.stringify(st.pairNames.slice(1))==='[["Positive","Negative"],["Masculine","Feminine"]]',
    'RM4: '+tag+'orientation and balance are the same pair, '+JSON.stringify(st.pairNames.slice(1)));
   ok(st.haloIs&&st.forkIs&&st.leanIc!==st.malIc,'RM5: '+tag+'positive carries the halo and negative the pitchfork, '+JSON.stringify([st.haloIs,st.forkIs]));
   const col={}; st.orbs.forEach(x=>col[x.nm]=x.c);
   ok(['Vitality','Awareness','Will'].every(k=>col[k]===st.want[k]),'RM6: '+tag+'vitality yellow, awareness indigo, will blue, '+JSON.stringify({got:col,want:st.want}));
   /* THE SIX GATES' OWN COLOUR, 2 December: the wheel's own fan colours its
      higher arc in Heart and its lower in Root (verpArrows, ui/wheel.js);
      #actbar's tiles read the same two, not one colour per gate, because
      the wheel never gave any one gate a colour of its own either. */
   const actCol={}; st.actOrbs.forEach(x=>actCol[x.nm]=x.c);
   ok(['Awareness','Detachment','Intention'].every(k=>actCol[k]===st.heart)
     &&['Ignorance','Attachment','Aversion'].every(k=>actCol[k]===st.root),
    'RM6: '+tag+'the three higher gates in Heart\'s colour and the three lower in Root\'s, '+JSON.stringify({got:actCol,heart:st.heart,root:st.root}));
   const off=st.drawn.filter(x=>x.mark!==x.want||x.ring!==x.want);
   ok(st.drawn.length===10&&off.length===0,
    'RM6: '+tag+'all ten tiles draw their own colour in the mark and the ring, not the accent, '+JSON.stringify(off.length?off:st.drawn.length));
   ok(st.marks.length===0,'RM7: '+tag+'no mark stands alone in the block, '+JSON.stringify(st.marks));
   const words=st.words.map(x=>x.word);
   ok(['CQ','Shadow','Vitality','Awareness','Will','Radiance','Flow','Positive','Negative','Masculine','Feminine',
     'Detachment','Intention','Ignorance','Attachment','Aversion'].every(x=>words.indexOf(x)>=0),
    'RM8: '+tag+'every word the menu prints is found by the scan, '+JSON.stringify(words));
   st.words.forEach(x=>ok(x.entry&&x.glossed,'RM8: '+tag+'"'+x.word+'" carries its plain meaning'+(x.entry?'':' and the table has no sentence for it')));
   ok(st.dockR<=st.panelR+0.5&&st.panelScroll<=1,'RM11: '+tag+'the block stays inside its column and the column does not scroll sideways, '+JSON.stringify({dock:st.dockR,panel:st.panelR,scroll:st.panelScroll}));
  }

  /* ---- RM3: the swing, driven on the Field's own clock ---- */
  const osc=await pg.evaluate(()=>{
   const el=document.querySelector('#fdock .rb2[data-pair=coh]');
   if(!el||typeof rbPairTick!=='function')return {missing:true};
   const R=compute(), rg=cqRange(R.CQ), band=el.querySelector('.rb2-band');
   const gx=()=>__rmX(el.querySelector('.rb2-gh')), nx=()=>__rmX(el.querySelector('.rb2-nd'));
   const gs=[], ns=[], t0=S.t;
   for(let i=0;i<48;i++){S.t=t0+i*0.5; rbPairTick(performance.now()); gs.push(gx()); ns.push(nx());}
   document.body.classList.add('quiet'); rbPairTick(performance.now()); const q1=[gx(),nx()];
   S.t=t0+7.3; rbPairTick(performance.now()); const q2=[gx(),nx()];
   document.body.classList.remove('quiet');
   return {missing:false,cq:R.CQ,lo:100-rg.hi,hi:100-rg.lo,
    bandL:band?parseFloat(band.style.left):null, bandW:band?parseFloat(band.style.width):null,
    gmin:Math.min(...gs),gmax:Math.max(...gs),nmin:Math.min(...ns),nmax:Math.max(...ns),q1,q2};});
  ok(!osc.missing,'RM3: '+tag+'the coherence pair runs on the Field\'s clock');
  if(!osc.missing){
   ok(osc.bandL!==null&&Math.abs(osc.bandL-osc.lo)<0.05&&Math.abs(osc.bandW-(osc.hi-osc.lo))<0.05,
    'RM3: '+tag+'the pale band is the range coherence wanders in, as the mark is placed, '+JSON.stringify({left:osc.bandL,width:osc.bandW,lo:osc.lo,hi:osc.hi}));
   ok(osc.gmax-osc.gmin>1&&osc.gmin>=osc.lo-0.6&&osc.gmax<=osc.hi+0.6,
    'RM3: '+tag+'the faint mark wanders, '+osc.gmin.toFixed(1)+' to '+osc.gmax.toFixed(1)+', inside that band, '+osc.lo.toFixed(1)+' to '+osc.hi.toFixed(1));
   ok(osc.nmax-osc.nmin<0.01&&Math.abs(osc.nmin-(100-osc.cq))<0.05,
    'RM3: '+tag+'and the solid mark holds the figure, at '+osc.nmin.toFixed(2)+' for a shadow of '+(100-osc.cq).toFixed(2));
   ok(Math.abs(osc.q1[0]-osc.q2[0])<0.01&&Math.abs(osc.q1[0]-osc.q1[1])<0.05,
    'RM3: '+tag+'under Quiet nothing wanders and the faint mark rests on the solid one, '+JSON.stringify({q1:osc.q1,q2:osc.q2}));
  }

  /* ---- RM4: a pair's mark, fill and figure ---- */
  const whole=await pg.evaluate(()=>{
   const R=compute(), L=leanRead(R), b=R.balance, bt=b.outMean+b.inMean;
   const at=k=>{const el=document.querySelector('#fdock .rb2[data-pair='+k+']'); if(!el)return null;
    return {x:__rmX(el.querySelector('.rb2-nd')), fl:__rmX(el.querySelector('.rb2-fl.l')), fr:__rmX(el.querySelector('.rb2-fl.r')),
     fig:(el.querySelector('.rb2-v')||{}).textContent, lit:[...el.querySelectorAll('.rb2-p.lit .rb2-n')].map(n=>n.textContent)};};
   /* VERPREAD'S OWN SIX, 2 December, read straight off the engine rather
      than re-derived, so this checks the tile against the same number
      frGates and the wheel's own fan already trust. */
   const V=verpRead(), evid=V.some(v=>v.pct>0);
   return {ben:L.ben, mal:L.mal, masc:bt?b.outMean/bt*100:50, lean:at('lean'), bal:at('bal'),
    verp:V.map(v=>({k:v.k,nm:v.nm,pct:evid?v.pct:0,fig:evid?fmtPct('gate',v.pct):'–'}))};});
  const pairOk=(p,left,lw,rw)=>{if(!p)return false; const x=100-left, lr=Math.round(left), fig=lr>50?lr+'%':lr<50?(100-lr)+'%':'50%';
   return Math.abs(p.x-x)<0.05&&Math.abs(p.fl-Math.max(0,50-x)/50)<0.001&&Math.abs(p.fr-Math.max(0,x-50)/50)<0.001
    &&p.fig===fig&&JSON.stringify(p.lit)===JSON.stringify(lr>50?[lw]:lr<50?[rw]:[]);};
  ok(pairOk(whole.lean,whole.ben,'Positive','Negative'),'RM4: '+tag+'orientation: mark at the negative share, fill from the centre toward the lean, the leaning figure, the leaning pole lit, '+JSON.stringify({got:whole.lean,ben:whole.ben}));
  ok(pairOk(whole.bal,whole.masc,'Masculine','Feminine'),'RM4: '+tag+'balance, the same, '+JSON.stringify({got:whole.bal,masc:whole.masc}));
  /* NAMED CHANGE, OVERRIDDEN 2 December: action left the pair shape for six
     ring tiles (see the order and actOrbs checks above for why); each
     tile's own figure and fill are checked here against verpRead() itself
     rather than against the pair arithmetic the old shape needed, since a
     ring tile has no two-ended fill to place. */
  whole.verp.forEach(v=>{
   const got=st.actOrbs.find(o=>o.nm===v.nm);
   ok(!!got&&got.v===v.fig&&Math.abs(got.w-v.pct)<0.05,
    'RM4: '+tag+v.nm+': the tile reads verpRead\'s own figure, '+JSON.stringify({got:got,want:v}));});

  /* ---- RM13: flow ---- */
  const fl=await pg.evaluate(()=>{
   const e=document.querySelector('#fdock .rbar[data-q=flow]'); if(!e)return null;
   /* rbSeatPass/rbSeatHeld take r.seats now, 15 November (compute.js's
      seatRows, not a second copy of flSeats' own arithmetic): read the
      same object the render just used. */
   const rseats=compute().seats, pass=rbSeatPass(rseats), seats=flSeats(), held=rbSeatHeld(rseats);
   const cells=[...e.querySelectorAll('.rb-cell')];
   const bk=cells.findIndex(c=>c.classList.contains('bk'));
   let want=-1; pass.forEach((v,j)=>{if(held[j]&&(want<0||v<pass[want]))want=j;});
   return {n:cells.length, fills:cells.map((c,i)=>Math.abs(__rmX2(c)-pass[i])<0.001),
    cols:cells.map((c,i)=>c.style.getPropertyValue('--sc').trim().toLowerCase()===seatCol(BANDS[i]).toLowerCase()),
    bk, want, heldN:held.filter(Boolean).length, sub:(e.querySelector('.rb-sub')||{}).textContent||'',
    seatsN:seats.length, step:!!e.querySelector('.rb-step path')};
   function __rmX2(c){const b=c.querySelector('b');const m=/scaleY\(([\d.]+)\)/.exec(b.style.transform||'');return m?+m[1]:-1;}});
  ok(!!fl&&fl.n===7&&fl.fills.every(Boolean)&&fl.cols.every(Boolean)&&fl.step,'RM13: '+tag+'Flow is seven cells, root to crown, each in its seat\'s colour filled to what it passes, with the step line, '+JSON.stringify(fl));
  ok(!!fl&&fl.bk===fl.want&&(fl.want<0?/no point blocked/.test(fl.sub):/^blocked at /.test(fl.sub)),
   'RM13: '+tag+'it is ringed and said blocked only at the held seat passing the least, '+JSON.stringify(fl&&{bk:fl.bk,want:fl.want,held:fl.heldN,sub:fl.sub}));

  /* ---- RM9 and RM10: doors, names, keyboard ---- */
  const doors=await pg.evaluate(()=>{
   const d=document.getElementById('fdock');
   const all=[...d.querySelectorAll('button,[tabindex="0"]')].filter(__rmVis);
   const named=all.map(e=>{const nm=(e.getAttribute('aria-label')||e.textContent||'').replace(/\s+/g,' ').trim();
    const r=e.getBoundingClientRect(); return {tag:e.tagName, q:e.getAttribute('data-q')||e.id||'', nm, w:r.width, h:r.height};});
   return {named, n:all.length};});
  /* RECOUNTED, 2 December: 4 keytop orbs + 2 cq/dq halves + polbar + bal +
     6 actbar orbs + Flow = 15 doors, not 9. */
  ok(doors.n===15,'RM9: '+tag+'every reading and both heads are a door or a carrier a keyboard reaches, '+doors.n);
  const small=doors.named.filter(x=>x.w<44||x.h<44);
  ok(small.length===0,'RM10: '+tag+'every door is at least 44 by 44, '+JSON.stringify(small));
  const mean=await pg.evaluate(()=>{
   const d=document.getElementById('fdock');
   const half=s=>d.querySelector('.rb2[data-pair=coh] .rb2-k.'+s);
   const row=word=>[...d.querySelectorAll('.rbar,.rb-orb')].find(e=>((e.querySelector('.rb-n,.fb-nm')||{}).textContent||'').trim()===word);
   /* SCOPED TO #actbar, 2 December, not the generic row() above: Awareness
      is the name of both one of #keytop's four and one of #actbar's six,
      and row() would always find #keytop's first in document order. */
   const actRow=word=>[...d.querySelectorAll('#actbar .rb-orb')].find(e=>((e.querySelector('.fb-nm')||{}).textContent||'').trim()===word);
   /* EACH GROUP READS ITS OWN REAL CONTEXT, 2 December: the six action
      tiles carry the sentence written for them under 'gate:' (gloss.js,
      10 November, for the Journal's own action bars), read through
      unpackOf(v.nm,'gate') in ui.js, not 'rail:' like everything else on
      this dock. Checking them against 'rail' would pass or fail by
      accident: 'rail:awareness' is a real but different entry (the XYZ
      axis) and plain 'intention' is a real but different GLOSS term, so
      either can look glossed while saying the wrong thing. */
   const need=[[half('l'),'CQ','rail'],[half('r'),'Shadow','rail'],[row('Vitality'),'Vitality','rail'],[row('Awareness'),'Awareness','rail'],[row('Will'),'Will','rail'],
    [row('Radiance'),'Radiance','rail'],[row('Flow'),'Flow','rail'],[document.getElementById('polbar'),'Positive','rail'],[document.getElementById('polbar'),'Negative','rail'],
    [document.getElementById('bal'),'Masculine','rail'],[document.getElementById('bal'),'Feminine','rail'],
    [actRow('Awareness'),'Awareness','gate'],[actRow('Detachment'),'Detachment','gate'],[actRow('Intention'),'Intention','gate'],
    [actRow('Ignorance'),'Ignorance','gate'],[actRow('Attachment'),'Attachment','gate'],[actRow('Aversion'),'Aversion','gate']];
   return need.map(([el,word,ctx])=>{
    const nm=el?(el.getAttribute('aria-label')||''):'';
    const say=typeof unpackOf==='function'?unpackOf(word,ctx):'';
    return {word, door:!!el&&(el.tagName==='BUTTON'||el.getAttribute('tabindex')==='0'), named:!!say&&nm.indexOf(word)>=0&&nm.indexOf(say)>=0, nm:nm.slice(0,90)};});});
  mean.forEach(m=>ok(m.door&&m.named,'RM9: '+tag+m.word+' has a door whose spoken name carries the word and its meaning, '+JSON.stringify(m)));
  if(!phone){
   /* the real Tab key, from the first door in the block */
   const first=await pg.evaluate(()=>{const d=document.getElementById('fdock'), f=[...d.querySelectorAll('button,[tabindex="0"]')].find(__rmVis); /* the first one drawn: the wide window's rows sit ahead of the dials and are hidden here */
    if(!f)return false; f.focus(); return document.activeElement===f;});
   const order=[];
   if(first)for(let i=0;i<16;i++){
    const a=await pg.evaluate(()=>{const a=document.activeElement, d=document.getElementById('fdock');
     if(!a||!d.contains(a))return null;
     return a.getAttribute('data-q')?a.getAttribute('data-q')+':'+((a.querySelector&&a.querySelector('.rb-n,.fb-nm'))?a.querySelector('.rb-n,.fb-nm').textContent.trim():''):a.id;});
    if(a===null)break; order.push(a); await pg.keyboard.press('Tab');}
   /* ORDER REDERIVED, 2 December: #keytop is now the first child of #fdock
      (body.html), ahead of the CQ pair, so Vitality/Awareness/Will/Radiance
      lead the Tab walk now, not trail it; #actbar's six verp gates sit
      between Balance and Flow, each named 'verp:<k>:<word>' from its own
      data-q and .fb-nm text. */
   ok(JSON.stringify(order)===JSON.stringify(['xyz:Vitality','xyz:Awareness','xyz:Will','xyz:Radiance','cq:','cq:','polbar','bal',
     'verp:aware:Awareness','verp:detach:Detachment','verp:intent:Intention','verp:ignore:Ignorance','verp:attach:Attachment','verp:averse:Aversion','flow:Flow']),
    'RM9: '+tag+'the Tab key walks the doors in reading order, '+JSON.stringify(order));
   await pg.evaluate(()=>{if(typeof rdClose==='function')rdClose(); if(typeof TIP!=='undefined')TIP.hide();});
   const has=await pg.evaluate(()=>{const k=document.querySelector('#fdock .rb2-k[data-q=cq]');
    if(!k)return false; k.focus(); return document.activeElement===k;});
   let enter={missing:!has,open:false};
   if(has){await pg.keyboard.press('Enter'); await pg.waitForTimeout(300);
    enter.open=await pg.evaluate(()=>{const dr=document.getElementById('rdrill');
     return !!dr&&dr.style.display!=='none'&&(dr.textContent||'').trim().length>0;});}
   ok(!enter.missing&&enter.open,'RM9: '+tag+'Enter on the CQ door opens its reading, '+JSON.stringify(enter));
  }

  /* ---- RM11: the phone ---- */
  if(phone){
   const fit=await pg.evaluate(()=>{
    const d=document.getElementById('fdock'); d.scrollIntoView({block:'start'});
    /* the four ring buttons (1 December) hold the same gutter as the rows */
    const rows=[...d.querySelectorAll('.rbar,.rb2,.rb-orb')].filter(__rmVis).map(e=>e.getBoundingClientRect());
    const doc=document.scrollingElement||document.documentElement;
    const apart=p=>{const l=p.querySelector('.rb2-p.l').getBoundingClientRect(), f=p.querySelector('.rb2-f').getBoundingClientRect(), r=p.querySelector('.rb2-p.r').getBoundingClientRect();
     return l.right<=f.left-2&&f.right<=r.left-2;};
    return {side:doc.scrollWidth-innerWidth, left:Math.min(...rows.map(r=>r.left)), right:innerWidth-Math.max(...rows.map(r=>r.right)), n:rows.length,
     clipped:[...d.querySelectorAll('.rb2')].filter(__rmVis).filter(p=>!apart(p)).length,
     cut:[...d.querySelectorAll('.rb2-n,.rb-n,.rb-seats span,.rb-orb .fb-nm')].filter(__rmVis).filter(n=>n.scrollWidth>n.clientWidth+0.5).map(n=>n.textContent)};});
   ok(fit.side<=0,'RM11: '+tag+'no sideways scroll, '+fit.side+'px over');
   /* RECOUNTED, 2 December: #keytop's 4 and #actbar's 6 orb tiles replaced
      the single action .rb2 pair, so the rail now carries 1 .rbar (Flow),
      3 .rb2 (coh, lean, bal) and 10 .rb-orb, 14 rows, not 9. */
   ok(fit.n===14&&fit.left>=16&&fit.right>=16,'RM11: '+tag+'every row inside a 16 pixel gutter each side, '+JSON.stringify(fit));
   ok(fit.clipped===0&&fit.cut.length===0,'RM11: '+tag+'the two poles and the figure of every pair stay apart and no word is cut, '+JSON.stringify({clipped:fit.clipped,cut:fit.cut}));
  }
  else{
   const cut=await pg.evaluate(()=>[...document.querySelectorAll('#fdock .rb2-n,#fdock .rb-n,#fdock .rb-seats span')].filter(__rmVis)
    .filter(n=>n.scrollWidth>n.clientWidth+0.5).map(n=>n.textContent));
   ok(cut.length===0,'RM11: '+tag+'no word on the rail is cut short, the seats under Flow included, '+JSON.stringify(cut));
  }

  /* ---- RM12: an unread field ---- */
  /* THE POKE UNDOES ITSELF, 2 December: loadP (ui/personas.js) switches
     S, the charges and the laws for the next demo persona but never
     touches VERPMIX, which is the real profile's own accumulator and has
     no reason to reset on a demo preview -- confirmed by reading loadP
     itself, not assumed. Left alone, 'You' would open still carrying the
     evidence poked in above for RM6, so this zeroes it back out the same
     way RM3 above undoes its own 'quiet' class poke. */
  /* ---- RMP: the shadow's pull on the coherence line, 6 December ----
     rbPullSeg (ui/component.js). The stripe starts at the solid mark and is
     CQ times PULL long on the track's own scale, the hollow mark stands at
     EX and only from three points, and the DQ end's tooltip says the same two
     figures the track draws. Three people, because the two thresholds are the
     thing to hold: Tomas loses 2.5 points (stripe, no ring), Gordon 9.8
     (both), and Rosa nothing at all (neither, and no sentence). */
  for(const nm of ['Tomas','Gordon','Rosa']){
   await load(nm);
   const pl=await pg.evaluate(()=>{
    const el=document.querySelector('#fdock .rb2[data-pair=coh]'); if(!el)return {missing:true};
    const R=compute(), s=el.querySelector('.rb2-pl'), ex=el.querySelector('.rb2-ex'), k=el.querySelector('.rb2-k.r');
    return {missing:false,cq:R.CQ,lost:R.CQ*R.PULL,ex:R.EX,
     left:s?parseFloat(s.style.left):null,width:s?parseFloat(s.style.width):null,
     ring:ex?__rmX(ex):null,tip:k?k.getAttribute('data-tip'):'',
     say:fmtPct('cq',R.CQ)+' down to '+fmtPct('expression',R.EX)};});
   ok(!pl.missing,'RMP: '+tag+nm+': the coherence pair is on the rail');
   if(pl.missing)continue;
   if(pl.lost<0.5){
    ok(pl.width===null&&pl.ring===null&&pl.tip.indexOf('pull')<0,'RMP: '+tag+nm+': a pull under half a point draws nothing and says nothing, '+JSON.stringify(pl));
    continue;}
   ok(pl.width!==null&&Math.abs(pl.left-(100-pl.cq))<0.05&&Math.abs(pl.width-pl.lost)<0.05,
    'RMP: '+tag+nm+': the stripe runs from the solid mark, CQ times PULL long, '+JSON.stringify({left:pl.left,width:pl.width,cq:pl.cq,lost:pl.lost}));
   ok(pl.lost>=3?(pl.ring!==null&&Math.abs(pl.ring-(100-pl.ex))<0.05):pl.ring===null,
    'RMP: '+tag+nm+': the hollow mark stands at expression, and only from three points, '+JSON.stringify({ring:pl.ring,ex:pl.ex,lost:pl.lost}));
   ok(pl.tip.indexOf(pl.say)>=0&&(pl.lost>=3)===(pl.tip.indexOf('hollow mark')>=0),
    'RMP: '+tag+nm+': the DQ end says the two figures the track draws, '+JSON.stringify({tip:pl.tip,say:pl.say}));
  }

  await pg.evaluate(()=>{if(typeof VERPMIX==='object')Object.keys(VERPMIX).forEach(function(k){VERPMIX[k]=0;});});
  await load('You');
  const un=await pg.evaluate(()=>{
   const d=document.getElementById('fdock'), R=compute();
   const pairs=[...d.querySelectorAll('.rb2')];
   const figs=[...d.querySelectorAll('.rb2-v,.rb-v,.rb-orb .fb-v')].map(v=>v.textContent.trim());
   let swing=0; const el=d.querySelector('.rb2[data-pair=coh]');
   if(el&&typeof rbPairTick==='function'){const a=el.innerHTML; S.t+=3.1; rbPairTick(performance.now()); swing=a===el.innerHTML?0:1;}
   return {unread:!!R.unread, n:pairs.length, off:pairs.filter(p=>p.classList.contains('off')).length,
    marks:d.querySelectorAll('.rb2-nd,.rb2-gh,.rb2-band').length,
    laid:pairs.filter(p=>[...p.querySelectorAll('.rb2-fl')].some(f=>(__rmX(f)||0)>0)).length,
    fills:[...d.querySelectorAll('.rbar .rb-f')].filter(__rmVis).length
     +[...d.querySelectorAll('.rb-orb .fb-arc .val')].filter(c=>parseFloat(c.getAttribute('stroke-dasharray'))>0).length,
    cells:[...d.querySelectorAll('.rb-cell b')].filter(b=>!/scaleY\(0(\.0+)?\)/.test(b.style.transform||'')).length,
    figs, digits:figs.filter(f=>/\d/.test(f)), swing, sub:!!d.querySelector('.rb-sub')};});
  ok(un.unread,'RM12: '+tag+'the blank profile reads as unread');
  /* RECOUNTED, 2 December: 3 .rb2 pairs now (coh, lean, bal), not 4; action
     is 6 .rb-orb tiles and no longer a pair, which also moved 4 figures
     (rb2-v) out of this count and into the fb-v count below. */
  ok(un.n===3&&un.off===3&&un.laid===0&&un.marks===0,'RM12: '+tag+'every pair lays no colour and stands no mark, '+JSON.stringify({n:un.n,off:un.off,laid:un.laid,marks:un.marks}));
  ok(un.fills===0&&un.cells===0&&!un.sub,'RM12: '+tag+'no amount is filled, no Flow cell risen, and nothing is called blocked, '+JSON.stringify({fills:un.fills,cells:un.cells,sub:un.sub}));
  ok(un.figs.length===14&&un.digits.length===0,'RM12: '+tag+'and no figure is printed, only dashes, '+JSON.stringify(un.figs));
  ok(un.swing===0,'RM12: '+tag+'and nothing swings, '+un.swing);
  }catch(e){ok(false,'RM1: '+tag+'the menu group threw, '+String(e.message).split('\n')[0]);}
  ok(err.length===0,'RM1: '+tag+'no page errors on the menu, '+err.join(' | '));
  await ctx.close();}}
module.exports={railMenuGate};

if(require.main===module){
 const {chromium}=require('playwright');
 const path=require('path');
 (async()=>{
  const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
  const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
require('./net.js').guardBrowser(browser);
  let PASS=0,FAIL=0;
  const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
  const booted=async p=>{try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});}catch(e){}
   try{await p.waitForTimeout(600); await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});
    await p.waitForTimeout(120);}catch(e){}};
  await railMenuGate(browser,FILE,ok,booted);
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);
 })();
}
