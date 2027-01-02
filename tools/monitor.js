/* ============================================================
   THE RENDER MONITOR.

   Asked for by the owner after the centre column read as broken twice and
   both investigations started from a screenshot and a guess. It walks every
   surface of a built file, at both widths, on a blank profile and on a loaded
   one, and writes one stamped block to MONITOR.log. The log is the record: it
   carries the commit, the file's md5 and every surface's size, so "it broke
   again" can be answered by diffing two runs instead of by reasoning.

   It exits non zero when a surface is empty, so BUILD.sh can refuse a build
   that does not render.

   TWO LESSONS ARE BUILT INTO THE CHECK ITSELF, both learned the hard way in
   this project:

   1. innerText DOES NOT SEE SVG. The Body page is one SVG and reports zero
      characters of text while rendering forty seven elements perfectly. A
      check that used innerText alone called it broken, which was the probe
      lying and not the product failing. So a surface passes on markup size,
      and text is recorded beside it rather than deciding anything.

   2. A CSS ANIMATION RUNS WITHOUT SCRIPTS. The boot sheet fades on a keyframe
      with a forwards fill, so a scriptless environment uncovers a complete
      looking shell with nothing in it, which is exactly what a preview pane
      showed the owner. The monitor therefore asserts the noscript notice
      exists, because that is the only thing standing between that state and
      another mayday.
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path'), fs=require('fs'), cp=require('child_process');

const FILE=path.resolve(process.argv[2]||'source.html');
/* ?dev=1, appended at each call site below rather than folded into FILE
   itself: FILE is also read as a plain path (fs.readFileSync et al) and a
   query string on it would not resolve as one. */
const FILE_URL='file://'+FILE+'?dev=1';
const LOG=path.resolve(__dirname,'..','MONITOR.log');
const sh=c=>{try{return cp.execSync(c,{encoding:'utf8'}).trim();}catch(e){return '?';}};

/* EVERY SURFACE, READ OUT OF TABDEF AT RUN TIME. This was a hand written list
   of nine pairs and the product grew past it: Ritual took integer 10 and the
   watch never looked at it, which is the third time a count typed into a gate
   has gone stale because the thing it counts moved. Settings is appended by
   hand because it is deliberately not in TABDEF, having no door in the bar. */
const TABS_JS=`(function(){var a=TABDEF.map(function(t){return [t.nm.toLowerCase(),t.k,t.id];});
 Object.keys(TABEXTRA).forEach(function(k){var t=TABEXTRA[k];
  a.push([t.nm.toLowerCase(),t.k,t.id]);});
 return a;})()`;
const WIDTHS=[[1600,1000,'desktop'],[390,844,'phone']];
/* a surface is empty below this much markup. Chosen against a measured
   floor: the thinnest healthy surface in the build is the compass at about
   1,900 characters, and a host that failed to render sits under 200. */
const FLOOR=400;
/* AND A CANVAS IS COUNTED IN LIT SAMPLES, NOT CHARACTERS, so it needs its own
   floor. Measured on this build: the Field on a blank profile lights 254 of
   the sampled pixels and on a loaded one 1,038, while a canvas that never
   drew lights none at all. Sixty is well clear of both the blank reading and
   of zero, which is the distinction this watch exists to make. */
const FLOOR_CANVAS=60;

(async()=>{
 const md5=sh('md5sum '+FILE).slice(0,8);
 const commit=sh('git -C '+path.dirname(FILE)+' rev-parse --short HEAD');
 const subject=sh('git -C '+path.dirname(FILE)+' log -1 --pretty=%s');
 const dirty=sh('git -C '+path.dirname(FILE)+' status --porcelain')?'DIRTY':'clean';
 const rows=[], fails=[];
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});

 /* the noscript guard, checked first because it is the cheapest and it is the
    one that prevents the failure mode that has already cost a mayday. */
 {const c=await b.newContext({viewport:{width:1200,height:800},javaScriptEnabled:false});
  const p=await c.newPage(); await p.goto('file://'+FILE); await p.waitForTimeout(6200);
  const seen=await p.$eval('body',e=>e.innerText).catch(()=>'');
  const ok=/needs javascript/i.test(seen);
  rows.push(['noscript','-','notice',ok?'ok':'MISSING',0,0]);
  if(!ok)fails.push('no noscript notice: a scriptless viewer sees an empty shell');
  await c.close();}

 for(const [w,h,wn] of WIDTHS){
  const c=await b.newContext({viewport:{width:w,height:h},
    deviceScaleFactor:wn==='phone'?2:1, isMobile:wn==='phone', hasTouch:wn==='phone'});
  const p=await c.newPage();
  /* every surface is walked at full sight, tests/seed.js: a Character page
     that is the lock's own panel would pass on markup size and measure
     nothing of the page the watch exists to watch */
  await p.addInitScript(require('../tests/seed.js').FULL_SIGHT);
  const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,140)));
  await p.goto(FILE_URL); await p.waitForTimeout(7000);
  /* by name, and loud when the name is gone: round QD cut the Lance this
     read, and findIndex handed back -1 to loadP without a word */
  const L=await p.evaluate(()=>PEOPLE.findIndex(x=>x.nm==='Lance 85'));
  if(L<0)throw new Error('monitor: Lance 85 is not in the roster, name the loaded profile again');
  const TABS=await p.evaluate(TABS_JS);
  for(const who of ['blank','loaded']){
   if(who==='loaded')await p.evaluate(i=>loadP(i),L);
   for(const [nm,t,hid] of TABS){
    /* STORY AND REFLECT ARE ONE HOST, 4 December (TAB.REFLECT, engine/core.js):
       Reflect sets STV.dash and only the Story door's own press clears it, so
       the walk presses Story the way the bar does, or the loaded pass measured
       Reflect's Full view twice under two names */
    /* A HELD PAGE IS OPENED BY ITS OWN DOOR. Energetics is hidden, 21 December
       ("Let's hide the energetics tab for now"), so setTab sends a request for
       it to the Avatar and this walk measured a host nobody had opened, empty
       four times over. The page is kept, so it is still walked, through
       setTabHeld, which is the door its own code and every other gate uses. */
    await p.evaluate(k=>{ if(k===TAB.STORY&&typeof STV!=='undefined')STV.dash=false;
     (k===TAB.ENERGETICS&&typeof setTabHeld==='function'?setTabHeld:setTab)(k); },t); await p.waitForTimeout(420);
    /* THE HOST IS LOOKED UP BY ITS ID, never by its position in the stage.
       This read the first visible child of .stage, and the Field's two key
       strips are visible children of .stage on every tab, so from the moment
       they landed the watch measured the same strip nine times and reported
       nine identical numbers under the heading "all surfaces render". A watch
       that cannot see a surface is worse than no watch, and the rule the
       project already carries is that anything needing a tab's entry looks it
       up by identity rather than by where it happens to sit. */
    const r=await p.evaluate(id=>{
     const host=document.getElementById(id); if(!host)return null;
     const s=getComputedStyle(host), b=host.getBoundingClientRect();
     const shown=(s.display!=='none'&&b.width>0&&b.height>0);
     if(!shown)return {host:id+' HIDDEN',markup:0,text:0,visible:0};
     /* A CANVAS HAS NO MARKUP AND NEVER WILL. The Field is a canvas, so
        counting its innerHTML reported zero for a surface that was drawing
        correctly, which is the same class of mistake as reading innerText on
        the Body's SVG. The honest reader for a canvas is its pixels: sample
        the drawn bitmap and count how many are not the page ground. The count
        stands in for markup in the log so one column still means one thing,
        "how much of this surface is actually there". */
     if(host.tagName==='CANVAS'){
      var w=host.width,h=host.height;
      if(!w||!h)return {host:id+' canvas 0x0',markup:0,text:0,visible:1};
      var cx=host.getContext('2d'), d=null;
      try{ d=cx.getImageData(0,0,w,h).data; }catch(e){ d=null; }
      if(!d)return {host:id+' canvas unreadable',markup:0,text:0,visible:1};
      var lit=0;
      for(var i=3;i<d.length;i+=4*97)if(d[i]>8)lit++;
      return {host:id+' '+w+'x'+h,markup:lit,text:0,visible:1};}
     return {host:id,
      markup:host.innerHTML.length,
      text:host.innerText.trim().length,
      visible:1};},hid);
    const bad=!r||r.markup<(/ \d+x\d+$/.test(r.host)?FLOOR_CANVAS:FLOOR);
    rows.push([wn,who,nm,bad?'EMPTY':'ok',r?r.markup:0,r?r.text:0,r?r.host:'-']);
    if(bad)fails.push(wn+'/'+who+'/'+nm+' rendered '+(r?r.markup:0)+' characters');
    /* THE PRACTITIONER'S OWN CANVAS, THE SAME GAP THIS FILE ALREADY NAMES FOR
       THE FIELD, round [Phase 1]. #prac is a div now, name and body figure,
       and a div's markup stays well clear of FLOOR whether or not the canvas
       inside it ever drew anything: the outline svg's path string and the
       overlay rings are non-trivial text regardless. So a dead bmPracHeat
       would pass the generic check above while drawing nothing, exactly the
       silent failure the canvas lesson at the top of this file is about. */
    if(hid==='prac'){
     const cv=await p.evaluate(()=>{
      var c=document.querySelector('#prac canvas#bmcv'); if(!c)return null;  /* the figure is the Body page's own canvas now */
      var w=c.width,h=c.height; if(!w||!h)return {w:0,h:0,lit:0};
      var cx=c.getContext('2d'), d=null;
      try{ d=cx.getImageData(0,0,w,h).data; }catch(e){ d=null; }
      if(!d)return {w:w,h:h,lit:-1};
      var lit=0; for(var i=3;i<d.length;i+=4*29)if(d[i]>8)lit++;
      return {w:w,h:h,lit:lit};});
     const cvBad=!cv||cv.lit<FLOOR_CANVAS;
     rows.push([wn,who,'practitioner figure',cvBad?'EMPTY':'ok',cv?cv.lit:0,0,cv?cv.w+'x'+cv.h:'no canvas']);
     if(cvBad)fails.push(wn+'/'+who+'/practitioner figure canvas lit '+(cv?cv.lit:0)+' sampled pixels, floor '+FLOOR_CANVAS);}
    /* THE AVATAR'S LENS AND ITS MASK HERO, AVF-S3a, 11 December, the same gap
       again. #iq is a div and passes on markup however the figure inside it
       drew, and the lens has already failed silently once: a profile loaded
       off the tab left it a 300 by 150 bitmap lighting nothing (avFigWake,
       ui/avatarui.js says how). So its canvas is counted in lit samples
       against FLOOR_CANVAS, the stride the practitioner's uses. Measured on
       this build: 168 at 1600 blank and loaded, 109 at 390. The hero beside
       it is SVG, so its places are counted instead: avmkGeo lays 166, and an
       empty hero draws none, so the floor is half of that. */
    if(hid==='iq'){
     const av=await p.evaluate(()=>{
      /* CHANGED 1 January 2027: the figure is two canvases in #avfig (ui/avcenter.js), the field under the points. Each is
         counted, a black pixel never as lit since the field's canvas holds no transparency, and the thinner one answers to
         the floor, so neither can go missing behind the other. */
      var cs=['avsf','avspine'].map(function(id){return document.querySelector('#avfig canvas#'+id);});
      var o={w:0,h:0,lit:0,px:document.querySelectorAll('#avbody .avmk-hsvg .avmk-px').length};
      if(!cs[0]||!cs[1])return o; o.w=cs[0].width; o.h=cs[0].height;
      var n=cs.map(function(c){ if(!c.width||!c.height)return 0;
       var d=null; try{ d=c.getContext('2d').getImageData(0,0,c.width,c.height).data; }catch(e){ return -1; }
       var lit=0; for(var i=0;i<d.length;i+=4*29)if(d[i+3]>8&&d[i]+d[i+1]+d[i+2]>0)lit++; return lit;});
      o.lit=Math.min(n[0],n[1]);
      return o;});
     /* 20 December: the mask hero is not on the Avatar page since S1 to S4 (the figure stands
        alone, ruling 40), so its place count has nothing to count and its floor of 83 is
        gone with it; the lens canvas floor stays. */
     const lb=av.lit<FLOOR_CANVAS;
     rows.push([wn,who,'avatar lens',lb?'EMPTY':'ok',av.lit,0,av.w+'x'+av.h]);
     if(lb)fails.push(wn+'/'+who+'/avatar lens canvas lit '+av.lit+' sampled pixels, floor '+FLOOR_CANVAS);}
    /* AND THE RAILS, WHICH NOTHING WAS WATCHING. The centre column is one
       host per surface and this walked it from the first day. The rails are
       not: they hold many hosts, they are shared across surfaces, and each
       one is written by a different renderer. A rail host that renders
       nothing looks exactly like a rail host that is meant to be empty, so
       the failure has no signature at all from outside.

       A host that is hidden is not a failure: the shelf is display none off
       the Energy tab and that is the design. A host that is on the screen,
       has been given room, and has nothing in it, is. That is the whole
       rule, and it is why this measures only what is visible. */
    const rl=await p.evaluate(()=>[].map.call(
      document.querySelectorAll('[data-rail] [id]'),
      function(e){
       var b=e.getBoundingClientRect(), st=getComputedStyle(e);
       var shown=(st.display!=='none'&&st.visibility!=='hidden'
                  &&b.width>0&&b.height>0&&e.offsetParent!==null);
       return {id:e.id, shown:shown, n:(e.innerHTML||'').length};})
     .filter(function(x){return x.shown;}));
    const hollow=rl.filter(x=>x.n===0);
    rows.push([wn,who,nm+' rails',hollow.length?'EMPTY':'ok',
      rl.length,hollow.length,
      hollow.length?hollow.map(x=>'#'+x.id).join(' '):rl.length+' hosts, none hollow']);
    if(hollow.length)fails.push(wn+'/'+who+'/'+nm+' rail host '
      +hollow.map(x=>'#'+x.id).join(' ')+' is on the screen with nothing in it');}
   /* THE JOURNAL HAS TWO VIEWS AND THIS WALKED ONE. Simple is what setTab
      lands on, so the walk above only ever saw the Journal in Simple. Full
      (ruled 2 November, "use a left menu and the right menu") brings back the
      left column with #stleft in it, and #stleft is deliberately not a
      section, so the rail watch above, which reads [data-rail] hosts, would
      never see it either. So the Journal is walked three ways by name: Simple,
      where the rail must be hidden and empty; Full with no story, where
      Energy must still draw all seven pills, unlit, never a sentence (13
      November: "I just want to see the icons and the panels unlit", reversing
      this comment's own older "must say nothing is read and draw no ring");
      and Full with a story, where it must draw all seven seats and clear the
      floor. The story is put into the working text and painted directly,
      never committed or drafted, and the view is put back to Simple after. */
   const jr=await p.evaluate(async()=>{
    const out=[], wait=()=>new Promise(r=>setTimeout(r,320));
    /* SCOPED TO ENERGY ITSELF, 8 November. This file's own comment above
       already named the intent, "Energy must say nothing is read and draw
       no ring", but the count it read, sl.querySelectorAll('.cr'), was
       every ring anywhere in #stleft, which coincidentally equalled
       Energy's own count only because Energy was the rail's only section.
       Assemblage Point, Chakra Health and the rest (ui/stdash.js) now
       share the rail, and Chakra Health, Boundary and Channel read the
       record rather than this draft, so they can carry real rings with
       the draft empty, which is correct and is not what this check is
       for. Scoped to #st-energy-ls so it means what its own comment says
       again. Energy also moved from a ring list to a colour pill row
       (stPillRow, "I only want the color... a pill, almost like a
       light"), so the count is .st-pl, not .cr. */
    const m=(nm)=>{const st=document.getElementById('story'), sl=document.getElementById('stleft');
     const el=document.getElementById('st-energy-ls');
     const sb=st.getBoundingClientRect(), lb=sl.getBoundingClientRect(), ls=getComputedStyle(sl);
     out.push({nm, story:(sb.width>0&&sb.height>0)?st.innerHTML.length:0,
      shown:ls.display!=='none'&&lb.width>0&&lb.height>0&&sl.offsetParent!==null,
      left:sl.innerHTML.length, text:(sl.innerText||'').trim().length,
      pills:el?el.querySelectorAll('.st-pl').length:0,
      none:!!sl.querySelector('#st-energy-none')});};
    const t0=ST_TEXT, p0=ST_PARSED;
    /* SIMPLE AND FULL WERE ONE VIEW FROM 27 TO 30 November, when the Journal
       always landed in what Full was. 30 November, his words: "After the
       intro animation, it should land on the mini dashboard... bring that
       mini dashboard button back." The Journal now lands on Simple (STV.dash
       starts false) and #stdash opens Full; stDashLeft itself stays silent
       on Simple (storyui.js, STV.dash is its own guard), so #stleft would
       read empty forever without opening Full first. On the loaded
       persona, which loadP marks as a worked example, #stdash is not drawn
       at all (showOnly(), storyui.js: no control on an example toggles
       anything), so there is no button to press; STV.dash is set directly
       instead, the same way this walk already sets ST_TEXT and ST_PARSED
       below rather than typing through the chat. The global left rail's own
       fold (#lfold/lshut, a shell fixture, separate from STV.dash) still
       needs its own check after that, exactly as before. Both are put back
       on the way out so the walk leaves the page as it found it. The
       Imprints page is its own TABDEF entry and the walk above sees it. */
    /* and Story is pressed as the bar presses it, then Reflect opens Full,
       4 December: the Dashboard icon is not on Story any more */
    STV.dash=false; setTab(TAB.STORY); ST_TEXT=''; ST_PARSED=null; stRender(); await wait(); m('journal');
    const dashWasOff=!STV.dash;
    if(dashWasOff)setTab(TAB.REFLECT);
    await wait();
    const fold=document.getElementById('lopen'), wasShut=document.body.classList.contains('lshut');
    if(wasShut&&fold)fold.click(); await wait(); m('full');
    ST_TEXT='My chest was tight and I felt scared when he shouted at me.'; ST_PARSED=parseStory(ST_TEXT);
    stDashLeft(); m('full story');
    ST_TEXT=t0; ST_PARSED=p0; if(wasShut)colFoldPaint(true);
    /* back to Story the way its door leaves Reflect, 4 December: #stdash
       is gone from both views */
    if(dashWasOff){STV.dash=false; stRender();}
    stRender();
    return out;});
   jr.forEach(r=>{
    const bad=r.story<FLOOR
     ||(r.nm==='journal'&&r.shown)
     /* "Build merged page", 25 December: the Journal's left rail of counts is hidden, not removed.
        So it is still built, with its seven pills, and it is not on the screen */
     ||(r.nm==='full'&&(r.shown||r.none||r.pills!==7))
     ||(r.nm==='full story'&&(r.shown||r.pills!==7||r.left<FLOOR));
    rows.push([wn,who,{journal:'jnl',full:'jnl rail','full story':'jnl story'}[r.nm],bad?'EMPTY':'ok',r.story,r.text,
     'Journal '+r.nm+': #story, #stleft '+(r.shown?'shown':'hidden')+' '+r.left+' markup, '+r.pills+' seats'+(r.none?', nothing read yet':'')]);
    if(bad)fails.push(wn+'/'+who+'/journal '+r.nm+' did not render as it should: '+JSON.stringify(r));});
   /* THE RELEASE IS NOT IN TABDEF, so this watch never saw it, and it is the
      one surface built to be heard (DESIGN-release.md section 7: "The release
      surfaces are not in TABDEF, so the watch does not see them"). Its three
      renders before anything is committed are opened on the loaded profile's
      heaviest three: the setup, the opening and the run. The walker is stopped
      after each press and the voice is held off for the visit and put back, so
      the watch neither speaks nor spends. The host is #rel, by its id.

      The loaded profile may carry little or nothing (Lance 85 holds one
      address over the line), so a release may have nothing to open on him. The watch opens it on whichever
      profile carries most, read at run time rather than named here, and puts
      Lance back after. A worked example is fine: nothing is committed. */
   if(who==='loaded'){
    const rel=await p.evaluate(L=>{
     var out=[], best=-1, most=0;
     PEOPLE.forEach(function(x,i){loadP(i); var c=compute().carrying.length; if(c>most){most=c;best=i;}});
     if(best>=0)loadP(best);
     /* AND IT OPENS ON THE PERSON'S OWN PROFILE, CARRYING THAT CHARGE. A
        worked example is show only from 16 October (engine/showonly.js): its
        card is drawn and Begin is not, so on the example this watch would
        measure the setup and skip the opening and the run without a word.
        The charge goes into the working state and nowhere else: nothing here
        calls saveYou, so the mirror loadP(0) reads back is untouched and the
        own profile is blank again when the watch moves on. */
     if(best>=0){var bc=Object.assign({},S.charge), br=Object.assign({},S.replace);
      loadP(0); CHARGES.forEach(function(k){S.charge[k]=bc[k]; S.replace[k]=br[k];}); compute();}
     var ids=compute().carrying.slice(0,3).map(function(n){return n.i;});
     if(!ids.length||typeof relPick!=='function'){loadP(L);return out;}
     var had=CURP&&CURP.ui?CURP.ui.voice:undefined;
     if(CURP&&CURP.ui)CURP.ui.voice=false;
     function m(nm){var h=document.getElementById('rel'), b=h.getBoundingClientRect(), s=getComputedStyle(h);
      out.push({nm:nm, markup:(s.display!=='none'&&b.width>0)?h.innerHTML.length:0,
       text:(h.innerText||'').trim().length});}
     relPick(ids); m('rel setup');
     var g=document.getElementById('relgo');
     if(g){ g.click(); clearTimeout(RUN.timer); m('rel open');
      RUN.phase='run'; RUN.idx=0; RUN.pass=0; relRender(); m('rel run'); }
     /* a Begin that is not there is a surface this watch did not see, and it
        says so as an empty row rather than printing two rows fewer */
     else out.push({nm:'rel open', markup:0, text:0});
     relClose();
     if(CURP&&CURP.ui)CURP.ui.voice=had;
     loadP(L);
     return out;},L);
    if(!rel.length){rows.push([wn,who,'release','EMPTY',0,0,'#rel, nothing to pick']);
     fails.push(wn+'/'+who+'/release had nothing carrying to open');}
    rel.forEach(r=>{const bad=r.markup<FLOOR;
     rows.push([wn,who,r.nm,bad?'EMPTY':'ok',r.markup,r.text,'#rel']);
     if(bad)fails.push(wn+'/'+who+'/'+r.nm+' rendered '+r.markup+' characters');});}}
  errs.forEach(e=>{rows.push([wn,'-','pageerror','ERROR',0,0,e]); fails.push(wn+' threw: '+e);});
  await c.close();}
 await b.close();

 const when=new Date().toISOString().replace('T',' ').slice(0,19);
 let out='\n'+'='.repeat(74)+'\n'
  +when+'  commit '+commit+' ('+dirty+')  md5 '+md5+'\n'
  +'  '+subject+'\n'+'-'.repeat(74)+'\n';
 rows.forEach(r=>{out+='  '+String(r[0]).padEnd(8)+String(r[1]).padEnd(7)
  +String(r[2]).padEnd(11)+String(r[3]).padEnd(7)
  +String(r[4]).padStart(7)+' markup '+String(r[5]).padStart(6)+' text  '
  +(r[6]||'')+'\n';});
 out+='-'.repeat(74)+'\n  '+(fails.length?fails.length+' FAILING: '+fails.join(' | '):'all surfaces render')+'\n';
 fs.appendFileSync(LOG,out);
 console.log(out.trim());
 process.exit(fails.length?1:0);
})();
