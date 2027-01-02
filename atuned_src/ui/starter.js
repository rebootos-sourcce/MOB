/* ============================================================
   THE STARTER DAYS CARD, at the head of the Ritual page's left column (engine/starter.js has the rule). Nothing
   starts by itself: Start puts today's ritual on the list, and the person marks it done there as any other.
   SeaQ opens the page when asked for it, which is the way in from Story.
   ============================================================ */
function starterRunning(k,today){
 return ritPlans().some(function(p){return ritActive(p,today)&&ritCovers(p,today)&&ritKey(p.steps)===k;});}
function starterKept(k,today){
 return ritPlans().some(function(p){return ritActive(p,today)&&!p.days&&ritKey(p.steps)===k;});}
function starterHtml(){
 if(!ritOwn())return '';
 var today=ritToday0(); if(!starterShows(CURP,today))return '';
 var r=starterRead(CURP,today), n=STARTER_KEYS.length;
 var dots=STARTER_KEYS.map(function(k){return '<i'+(r.done.indexOf(k)>=0?' class="on"':'')+'></i>';}).join('');
 var h='<section class="sd" aria-label="Five starter days"><div class="sd-top"><span class="sd-eye">Starter days</span>'
  +'<span class="sd-dots" role="img" aria-label="'+r.done.length+' of '+n+' done">'+dots+'</span></div>';
 if(r.finished)h+='<h3 class="sd-nm">Keep the ones that worked</h3>'+STARTER_KEYS.map(function(k){
   var nm=ritPr(k).nm, kept=starterKept(k,today);
   return '<div class="sd-row"><span>'+esc(nm)+'</span>'+(kept?'<span class="sd-kept">Kept</span>'
    :'<button type="button" class="btn" data-sdkeep="'+k+'" aria-label="Keep '+esc(nm)+' every day">Keep</button>')+'</div>';}).join('');
 else if(r.wait)h+='<h3 class="sd-nm">Day '+r.day+' of '+n+' is tomorrow</h3><p class="sd-p">'+esc(ritPr(r.k).nm)+'</p>';
 else{var q=ritPr(r.k);
  h+='<h3 class="sd-nm">Day '+r.day+' of '+n+': '+esc(q.nm)+'</h3><p class="sd-p">'+q.min+' min. '+esc(q.d)+'</p>'
   +(starterRunning(r.k,today)?'<p class="sd-p sd-on">On today\u2019s list</p>'
    :'<button type="button" class="btn pri" data-sdgo="'+r.k+'" aria-label="Start day '+r.day+', '+esc(q.nm)+', '+q.min+' minutes">Start</button>');}
 return h+'</section>';}
function starterStart(k,days){
 var q=ritPr(k); if(!q)return false;
 return ritStartPlan({steps:[k], track:q.track, days:days},days?q.nm+' is on today\u2019s list.':q.nm+' is kept, every day.');}
function starterPaint(left){
 if(!left)return;
 var h=starterHtml(); if(!h)return;
 starterCss();
 left.insertAdjacentHTML('afterbegin',h);
 var box=left.querySelector('.sd');
 /* the column's own press handler (rit9Click) is not for these */
 box.onclick=function(e){
  e.stopPropagation();
  var b=e.target.closest&&e.target.closest('button'); if(!b)return;
  if(b.getAttribute('data-sdgo'))starterStart(b.getAttribute('data-sdgo'),1);
  else if(b.getAttribute('data-sdkeep'))starterStart(b.getAttribute('data-sdkeep'),0);};}
function starterOpen(){
 if(typeof setTab==='function')setTab(TAB.RITUAL);
 if(!ritOwn())return ritWhose()+' is a worked example. Switch to your own profile for the starter days.';
 var today=ritToday0(), r=starterRead(CURP,today);
 if(r.finished)return 'Your five starter days are done. Keep the ones that worked.';
 if(r.wait)return 'Day '+r.day+', '+ritPr(r.k).nm+', is for tomorrow.';
 return 'Day '+r.day+' is '+ritPr(r.k).nm+', '+ritPr(r.k).min+' minutes. Press Start when you want it.';}
cqPlug({id:'starter',read:{starter:starterOpen},asks:[
 {name:'starter',kind:'read',words:[/\b(starter (ritual|day)s?|five day (start|ritual)s?)\b/]}]});
function starterCss(){
 if(document.getElementById('sd-css'))return;
 var st=document.createElement('style'); st.id='sd-css';
 st.textContent=[
  /* THE CARD'S TOP CORNERS WERE CUT AWAY. The column's host keeps the panel's rounded corners and its
     overflow clips, though the panel itself is clear on this page, so a bordered card flush at its top lost both
     arcs. The one pixel starts it level with the centre card */
  'body.tab-ritual #lpanel{border-radius:0}',
  '.sd{flex:0 0 auto;display:flex;flex-direction:column;gap:8px;margin:1px 0 16px;padding:16px;border:1px solid var(--edge);border-radius:12px}',
  '.sd-top,.sd-row{display:flex;align-items:center;justify-content:space-between;gap:8px}',
  '.sd-eye{font-size:11px;font-weight:600;color:var(--dim)}',
  '.sd-dots{display:flex;gap:6px}',
  '.sd-dots i{width:8px;height:8px;border-radius:50%;border:1.5px solid var(--accent);box-sizing:border-box}',
  '.sd-dots i.on{background:var(--accent)}',
  '.sd-nm{margin:0;font-size:16px;font-weight:600;color:var(--ink)}',
  '.sd-p{margin:0;font-size:14px;line-height:20px;color:var(--mid)}',
  '.sd .btn{min-height:44px}',
  '.sd-row{min-height:44px;font-size:14px;color:var(--ink)}',
  '.sd-kept{font-size:13px;color:var(--mid)}'].join('');
 document.head.appendChild(st);}
