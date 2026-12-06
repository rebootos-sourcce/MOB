
/* ============================================================
   THE SUMMARY PANEL. His own words, round after round, named by him
   as asked for "at least 10 times over the last month or two": select
   a parent and see everything under it, parent to the teacher, all
   the way down, with the impressions underneath and a release wired
   at every rung. Clarified 12 November: dark, slightly darker than
   the app's own panel gray, reading as an element of the design but
   its own unique display area, and it sits where Source AI gives its
   output.

   NOT A NEW WALK. leaves() (component.js:1178) already recurses any
   chain node's .parts all the way to raw addresses; release.js,
   analytics.js, map.js and imprints.js already trust it for exactly
   that. drills.js's "Made of" only ever showed the one rung directly
   below a selection (his own 4 November ruling, drills.js line 238).
   This panel is the first surface to print every rung of that same
   walk at once rather than one click at a time, built on the same
   trusted .parts recursion, not a second one.

   "TEACHER" HAS NO MATCH IN THE CHAIN. Checked before building this:
   engine/trace.js's real cascade is nerve -> address -> fetter ->
   saboteur -> complex -> hyper-complex -> super-complex, and stops
   there. "Teacher" (DESIGN-teachers.md) is a Compass construct, never
   wired to this cascade. This panel goes exactly as far as the real
   data goes: addresses. Connecting an actual teacher record onto the
   end of it is separate, unbuilt, cross-module work, named here so it
   is never silently assumed done by a panel that merely renders deep.

   SELECTION IS THE EXISTING ONE. "Select your parent" is S.pin, set by
   the same .stk-r[data-sk] press that already opens runDrill (ui.js,
   the stack/cascade rail). This panel does not invent a second way to
   pick a node; it answers the same pick a second way, alongside the
   one-rung drill, not instead of it. */
function smpKey(o){return o.kind+':'+o.nm;}
function smpFind(key){
 var rs=computeSeen(), found=null;
 ['sabs','cxs','hys','sups'].forEach(function(k){(rs[k]||[]).forEach(function(x){if(smpKey(x)===key)found=x;});});
 return found;}
function smpTreeRow(o,depth){
 if(!o)return '';
 if(!o.parts)return '<div class="smp-row smp-addr">'+addrRow(o)+smpAiBtn('addr|'+o.i,o.k)+'</div>';
 var kids=(o.parts||[]).map(function(x){return smpTreeRow(x,depth+1);}).join('');
 return '<div class="smp-row" style="--d:'+depth+'">'
  +'<button type="button" class="smp-rel" data-smprel="'+esc(smpKey(o))+'" title="Release everything under '+esc(o.nm)+'">'
  +crPat(o,'xs')+'<span class="smp-nm">'+esc(o.nm)+'</span></button>'+smpAiBtn(o.kind+'|'+o.nm,o.nm)+'</div>'
  +'<div class="smp-kids">'+kids+'</div>';}
/* SOURCE AI, ON ANY ROW OF THIS PANEL, round ana-treemap, on the go-ahead on
   file: a person can press anything in the panel and get Source AI active on
   it. The row's own press already does a job, it releases everything under
   that rung (smp-rel above, and addrRow's own drill on an address), so the
   reading is a second, separate press beside it rather than a change to what
   the first one does. It wears Source AI's one mark (srcMark's ring, ui/
   storyui.js) and its sentence on hover and tap, never the icon alone.

   THE READING PRINTS HERE, NOT IN THE RAIL. This panel lives on the Story
   tab, where the Insight rail is hidden by name (shell/head.html, body.tab-
   story .lsec[data-rail=right]), so a press that only set the rail's
   selection would have done nothing a person could see. It still sets it,
   insDoor then insTake, the same two steps rdShell takes, so the rail reads
   the same thing the moment the person goes to a tab that shows it. The
   words are insightRead's own first page, the composer the rail uses, in the
   rail's own paragraph markup (insParaHtml), so the two can never word one
   selection two ways. */
/* the reading belongs to the pick it was asked under: a new pin starts
   with nothing read, so a reading never sits over a tree it is not part of */
var SMP_AI=null, SMP_AI_PIN='', SMP_REG='';
function smpAiBtn(key,nm){
 var tip='Source AI reads '+nm+' here, from your words and your reading.';
 return '<button type="button" class="smp-ai'+(SMP_AI===key?' on':'')+'" data-smpai="'+esc(key)+'" aria-pressed="'+(SMP_AI===key)+'"'
  +' aria-label="'+esc('Source AI on '+nm)+'" data-tip-k="Source AI" data-tip="'+esc(tip)+'">'
  +'<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.4"/>'
  +'<circle cx="8" cy="8" r="2.2" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></button>';}
function smpAiSel(key){
 var at=String(key||'').indexOf('|'); if(at<0)return null;
 var k=key.slice(0,at), v=key.slice(at+1);
 return k==='addr'?{kind:'addr',i:+v}:{kind:k,nm:v};}
/* ALL FIVE DEPTHS, ONE AT A TIME, 6 December. The owner's executive
   handshake R03 (A23): "Concise first insight; all five depths reachable; no
   fixed mechanic/inversion exclusion." Until today this printed the first
   three registers one under the other and filtered the mechanic and the
   inversion out by name, so the two pages that say what a pattern is built
   from and what sits on its other side could not be reached from the Story
   tab at all. It now prints one register, the first the reading leads with
   (the behaviour page under the safety check, insightRead's own order), and
   a row of the five register names, the rail's own words (INS_REG_NAME),
   that switches the one shown in place. Nothing is appended, so the panel is
   no longer than it was; the rail's lateral pager is not copied here,
   because this panel already pages its own tree and a second pager inside
   it would be one more moving part beside the release controls. A register
   the one door refuses (insParaOk) gets no button, here as everywhere. */
function smpSayHtml(){
 if(!SMP_AI||typeof insightRead!=='function')return '';
 var sel=smpAiSel(SMP_AI), r=computeSeen();
 var out=sel?insightRead(sel,r,(typeof insGraph==='function')?insGraph():null,(typeof insCtx==='function')?insCtx():{}):null;
 if(!out||!out.ok)return '';
 var pages=(typeof insPagesOf==='function'?insPagesOf(out):out.pages).filter(function(pg){return pg.paras[0]&&insParaOk(pg.paras[0]);});
 if(!pages.length)return '';
 var on=pages.filter(function(pg){return pg.reg===SMP_REG;})[0]||pages[0];
 var nm=function(pg){return INS_REG_NAME[INS_REG.indexOf(pg.reg)]||pg.reg;};
 return '<div class="smp-say" id="smpsay" aria-live="polite">'
  +'<div class="ins-mk">'+srcMark()+'<span>Source AI\'s reading of '+esc(out.id.title)+'</span></div>'
  +'<div class="smp-regs" role="tablist" aria-label="'+esc('Depth of the reading of '+out.id.title)+'">'
  +pages.map(function(pg){var sel2=pg===on;
   return '<button type="button" class="smp-rg'+(sel2?' on':'')+'" role="tab" aria-selected="'+sel2+'" tabindex="'+(sel2?'0':'-1')+'"'
    +' data-smpreg="'+esc(pg.reg)+'" data-tip-k="'+esc(nm(pg))+'" data-tip="'+esc(pg.tip||nm(pg))+'">'+esc(nm(pg))+'</button>';}).join('')
  +'</div><div role="tabpanel" aria-label="'+esc(nm(on))+'">'+insParaHtml(on.paras[0])+'</div></div>';}
/* IMPRESSIONS UNDERNEATH, filtered to this node's own addresses. Same
   data impRender already draws from (ST_PARSED.imprints), not a
   second imprint source. */
function smpImpressionsHtml(o){
 if(typeof ST_PARSED==='undefined'||!ST_PARSED||!ST_PARSED.imprints)return '<p class="smp-note">No impressions recorded here yet.</p>';
 var ids={}; leaves(o).forEach(function(n){ids[n.i]=1;});
 var rows=ST_PARSED.imprints.filter(function(im){return ids[im.i];});
 if(!rows.length)return '<p class="smp-note">No impressions recorded here yet.</p>';
 return '<div class="smp-imps">'+rows.map(function(im){
  return '<div class="smp-imp">'+esc(im.nm||im.b||'')+'</div>';}).join('')+'</div>';}
/* THE EMPTY STATE IS GONE, 13 November, reversing 12 November's own fix
   on his newest words: "the release should extend all the way down to
   the widgets. You have a panel in between that does nothing. Get rid
   of it." The 12 November box existed so the space never looked like
   nothing was built there; now that this panel sits beside the six
   widgets below it rather than alone, an empty box in between is the
   thing he is naming, not a hidden surface with no sign of itself. With
   nothing pinned this panel now prints nothing at all, and #strel's own
   flex:1 1 auto (shell/head.html) grows Release to fill the column, so
   Release reaches the widget row below rather than stopping 320 pixels
   short of it. summaryPanelEmptyHtml stays defined, in case a later
   round wants its own empty-state language back for a different reason;
   only this call site stopped reaching for it. */
function summaryPanelEmptyHtml(){
 return '<div class="smp smp-empty" id="smppanel" aria-label="Summary, nothing selected">'
  +'<p class="smp-note smp-emptynote">Pick a complex or saboteur on the left to see everything under it, down to its addresses, with a release ready at every rung.</p>'
  +'</div>';}
function summaryPanelHtml(){
 if(!S.pin)return '';
 var o=S.pin, ids=leaves(o).map(function(n){return n.i;});
 if(SMP_AI_PIN!==smpKey(o)){SMP_AI=null; SMP_AI_PIN=smpKey(o);}
 return '<div class="smp" id="smppanel" aria-label="Summary, '+esc(o.nm)+'">'
  +'<div class="smp-hd">'+crPat(o,'sm')+'<span class="smp-hdname">'+esc(o.nm)+'</span>'
  +'<button type="button" class="btn pri smp-relall" id="smprelall">Release all '+ids.length+'</button></div>'
  +'<div class="smp-tree">'+smpSayHtml()+smpTreeRow(o,0)+'</div>'
  +'<div class="smp-imphd">Impressions</div>'
  +smpImpressionsHtml(o)
  +'</div>';}
/* the depth row: a press, or the arrow keys on a focused name, shows that
   register in place. It changes no selection, no page of the rail, no mark
   and no sound: it only redraws this one paragraph. */
function smpRegWire(h){
 var say=h.querySelector('#smpsay'); if(!say)return;
 var go=function(reg,focus){
  SMP_REG=reg;
  var was=h.querySelector('#smpsay'); if(!was)return;
  was.insertAdjacentHTML('afterend',smpSayHtml()); was.remove(); smpRegWire(h);
  if(focus){var b=h.querySelector('#smpsay .smp-rg.on'); if(b)b.focus();}};
 var btns=[].slice.call(say.querySelectorAll('[data-smpreg]'));
 btns.forEach(function(b,i){
  b.onclick=function(e){if(e)e.stopPropagation(); go(b.getAttribute('data-smpreg'),false);};
  b.onkeydown=function(e){
   var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(!d)return;
   e.preventDefault(); var t=btns[(i+d+btns.length)%btns.length]; go(t.getAttribute('data-smpreg'),true);};});}
function summaryPanelWire(h){
 smpRegWire(h);
 /* AN OVERSHOT PATTERN IS NEVER RELEASED, 18 November. ui/release.js says it in
    its own words: the pattern is the installed opposite driven past where it
    helps, and a release does not work on it. These two doors queued its
    addresses all the same, which spent the person's release lines on places
    holding nothing (12 of a hundred gift lines on three empty addresses,
    measured on Sofia's Manipulator). They refuse it by name, the same refusal
    the Insight rail makes (insWhySay), so no door to a run is more generous than
    another. */
 var refuse=function(o){
  if(!o||!o.over)return false;
  if(typeof status==='function'&&typeof insWhySay==='function')status(insWhySay('over'),'warn');
  return true;};
 var all=h.querySelector('#smprelall');
 if(all)all.onclick=function(){
  if(!S.pin||typeof relPick!=='function'||refuse(S.pin))return;
  relPick(leaves(S.pin).map(function(n){return n.i;}));};
 /* a second press on the same mark puts the reading down again */
 h.querySelectorAll('[data-smpai]').forEach(function(b){b.onclick=function(e){
  if(e)e.stopPropagation();
  var key=b.getAttribute('data-smpai'), sel=smpAiSel(key);
  SMP_AI=(SMP_AI===key)?null:key; SMP_REG='';
  if(SMP_AI&&sel&&typeof insDoor==='function'){insDoor(sel.kind,sel.nm,sel.i); if(typeof insTake==='function')insTake();}
  var tree=h.querySelector('.smp-tree'), was=h.querySelector('#smpsay');
  if(was)was.remove();
  if(tree&&SMP_AI){tree.insertAdjacentHTML('afterbegin',smpSayHtml()); smpRegWire(h); tree.scrollTop=0;}
  h.querySelectorAll('[data-smpai]').forEach(function(x){var on=x.getAttribute('data-smpai')===SMP_AI;
   x.classList.toggle('on',on); x.setAttribute('aria-pressed',String(on));});
  if(typeof insRefresh==='function')insRefresh();};});
 h.querySelectorAll('[data-smprel]').forEach(function(b){b.onclick=function(){
  var found=smpFind(b.getAttribute('data-smprel'));
  if(found&&refuse(found))return;
  if(found&&typeof relPick==='function')relPick(leaves(found).map(function(n){return n.i;}));};});}
