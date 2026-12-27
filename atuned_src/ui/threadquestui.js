/* ============================================================
   THE CARD OF A QUEST MADE FROM THREADS, 27 December. The same card, rows,
   buttons and ticks as every quest (ui/questui.js): what differs is that each
   pattern to let go of stands beside what goes in its place. The facts are
   engine/threadquest.js's and nothing is counted here.
   ============================================================ */
var TQ_CSS=[
 /* the two columns need the whole row */
 /* rows a little tighter, evenly, so the title, the bar and every pattern
    stand on one computer screen */
 '.qst>.qst-c:has(.qtq){grid-column:1/-1;gap:12px;padding:20px 24px}',
 '.qst-c:has(.qtq) .qst-t{margin:0}',
 '.qst-c:has(.qtq) .qst-l>li{min-height:52px;padding:4px 0}',
 '.qst .qtq-bar{height:4px;border-radius:999px;background:var(--edge);overflow:hidden;flex:none}',
 '.qtq-bar>i{display:block;height:100%;border-radius:999px;background:#2FB584;transition:width .6s var(--ease,ease)}',
 'body.quiet .qtq-bar>i,body.rm .qtq-bar>i{transition:none}',
 '@media (prefers-reduced-motion:reduce){.qtq-bar>i{transition:none}}',
 '.qtq{list-style:none;margin:0;padding:0;container-type:inline-size}',
 '.qtq>li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:16px;align-items:center;min-height:52px;padding:4px 0;box-sizing:border-box;border-top:1px solid var(--edge);font-size:15px;line-height:22px;color:var(--ink)}',
 '.qtq>li:last-child{border-bottom:1px solid var(--edge)}',
 '.qtq>li.qtq-h{min-height:0;border-top:0;font-size:13px;line-height:20px;font-weight:500}',
 '.qtq-c{display:flex;align-items:center;gap:8px;min-width:0}',
 '.qtq-c>span:not([class]){flex:1 1 auto;min-width:0;overflow-wrap:anywhere}',
 '.qtq-c .qst-k{flex:none}',
 '.qtq-c .qst-k svg{width:24px;height:24px}',
 '.qtq-s{flex:none;width:8px;height:8px;border-radius:999px;border:1.5px dashed var(--accent)}',
 '.qtq-s:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
 '.qtq-gone>span:not([class]){text-decoration:line-through;text-decoration-thickness:1px}',
 '.qtq-w{flex:1 1 auto;min-width:0;min-height:44px;padding:0;border:0;background:none;color:var(--ink);font:400 15px/22px var(--sans,inherit);text-align:left;cursor:pointer;overflow-wrap:anywhere}',
 '.qtq-w:focus-visible,.qtq-in:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
 '.qtq-in{flex:1 1 auto;min-width:0;width:100%;height:44px;box-sizing:border-box;padding:0 12px;border:0;border-radius:var(--r);box-shadow:inset 0 0 0 1px var(--edge);background:none;color:var(--ink);font:400 16px/22px var(--sans,inherit)}',
 '@container (max-width:340px){.qtq>li:not(.qtq-h){grid-template-columns:minmax(0,1fr)}.qtq>li:not(.qtq-h)>.qtq-c+.qtq-c{padding-left:52px}}'
].join('\n');
function tqCss(){
 if(document.getElementById('qtq-css'))return;
 var s=document.createElement('style'); s.id='qtq-css'; s.textContent=TQ_CSS; document.head.appendChild(s);}
var TQ_SUGGEST='A line from the app for this pattern. Press the words to make them yours.';
function tqRound(act,run,arg,icon,label,tip){
 return '<button type="button" class="qst-k" data-qact="'+act+'" data-qrun="'+esc(run)+'" data-qarg="'+esc(String(arg))+'" aria-label="'+esc(label)+'"'+questTip(label.split('.')[0],tip)+'>'+icon+'</button>';}
function tqTick(run,id,done,say){
 return '<button type="button" class="qst-k" data-qact="did" data-qrun="'+esc(run)+'" data-qarg="'+esc(id)+'" aria-pressed="'+done+'" aria-label="'+esc((done?'Done. ':'Mark done. ')+say)+'"'
  +questTip(done?'Done':'Mark done',done?'This one is on your record.':'Press it when you have done it.')+'>'+ritTickHtml(done,'currentColor')+'</button>';}
function tqMarked(label){return '<span class="qst-k" role="img" aria-label="'+label+'">'+ritTickHtml(true,'currentColor')+'</span>';}
/* the act for the feeling a phrase carries, on hover and focus, never a line on the card */
function tqAct(phrase){
 var f=tqFeel(phrase), a=f?actOfChild(f):null; return a?' tabindex="0"'+questTip('Do this instead',a.t):'';}
function tqRow(c,r,live,open){
 var left=r.released?tqMarked('Released')
  :live?tqRound('tqgo',c.run,r.phrase,avSvg(QST_IC.release),'Release. '+tqCap(r.phrase),'Opens Quick release with these words. Nothing starts until you press Go.')
  :'<span class="qst-k">'+avSvg(QST_IC.release)+'</span>';
 /* every phrase starts the same way on the card; what is run and matched is
    their words as said */
 var right='', at=r.at, edit=open&&QST.edit&&QST.edit.run===c.run&&QST.edit.at===at;
 if(edit)right='<input class="qtq-in" id="qtq-in" maxlength="48" aria-label="In its place of '+esc(tqCap(r.phrase))+'" value="'+esc(r.own?r.reframe:'')+'" placeholder="'+esc(r.reframe)+'">'
  +tqRound('tqsave',c.run,at,ritTickHtml(true,'currentColor'),'Keep these words.','Puts your words in this place.');
 else if(r.reframe){
  /* the app's suggestion carries its own mark until the words are theirs */
  var mine=r.own;
  right=(mine?'':'<span class="qtq-s" role="img" tabindex="0" aria-label="Suggested"'+questTip('Suggested',TQ_SUGGEST)+'></span>')
   +(open&&at>=0?'<button type="button" class="qtq-w" data-qact="tqedit" data-qrun="'+esc(c.run)+'" data-qarg="'+at+'">'+esc(r.reframe)+'</button>':'<span>'+esc(r.reframe)+'</span>')
   +(open&&r.stepId?tqTick(c.run,r.stepId,r.refDone,r.reframe):'');}
 if(!right)right=r.released?'<span data-say="empty">\u2013</span>':'<span data-say="empty">Not read yet</span>';
 return '<li><div class="qtq-c'+(r.released?' qtq-gone':'')+'">'+left+'<span'+tqAct(r.phrase)+'>'+esc(tqCap(r.phrase))+'</span></div><div class="qtq-c">'+right+'</div></li>';}
/* one card, whatever state the run is in; saved is the one opened in the list,
   'win' the one a new quest's window shows, read only (ui/questmoment.js) */
function threadQuestHTML(x,kind,saved){
 tqCss(); questCss();
 var c=threadQuestCard(CURP,x.r); if(!c)return '';
 var win=saved==='win'; if(win)saved=false;
 var st=c.status, live=!win&&st==='active', done=st==='completed', open=!win&&(st==='active'||st==='paused');
 var h=saved?'':questHead(kind,done?'Finished':st==='paused'?'Paused':c.pct+'%');
 if(!saved)h+='<h3 class="qst-t">'+esc(c.title)+'</h3>';
 if(c.name!==c.title)h+='<p class="qst-p" data-say="name">'+esc(c.name)+'</p>';
 h+='<div class="qtq-bar" role="img" tabindex="0" aria-label="'+c.done+' of '+c.total+' done"'+questTip('Done',c.done+' of '+c.total+'. Patterns released, new words and rituals done.')+'><i style="width:'+c.pct+'%"></i></div>';
 h+='<ul class="qtq"><li class="qtq-h"><div data-say="label">Let go of</div><div data-say="label">In its place</div></li>'+c.rows.map(function(r){return tqRow(c,r,live,open);}).join('')+'</ul>';
 if(c.left)h+='<p class="qst-p" data-say="value">'+c.left+' more not in this quest</p>';
 h+='<ul class="qst-l">'+c.rituals.map(function(y){
  var nm=y.k==='challenge'?'In real life':'Ritual';
  return '<li>'+avSvg(QST_IC[y.k]||QST_IC.practice)+'<span tabindex="0"'+questTip(nm,y.k==='challenge'?'One thing to do out in your day.':'A practice from your library.')+'>'+esc(y.say)+'</span>'
   +(open?tqTick(c.run,y.id,y.done,y.say):y.done?tqMarked('Done'):'<span></span>')+'</li>';}).join('')+'</ul>';
 if(!saved&&!win)h+='<div class="qst-b qst-f">'+(done?''
  :(live&&c.done===c.total?questBtn('finish','Finish',c.run,true):'')+(live?questBtn('pause','Pause',c.run):questBtn('resume','Resume',c.run,true))+questBtn('stop','Stop',c.run))+'</div>';
 return h;}
/* SEE IT, from the panel and from SeaQ: the quest page with this one in front */
function threadQuestShow(id){
 var run=questRun(CURP,id); if(!run)return;
 if(typeof pagePopQuiet==='function')pagePopQuiet();
 questMine(); QST.saved=questState(run).status==='accepted'?id:QST.saved;
 setTab(TAB.INTAKE); if(AV.sub!=='quest')avSub('quest'); render();
 var c=document.querySelector('[data-qcard="'+(questState(run).status==='accepted'?'saved':questRunDef(run).kind)+'"]');
 if(c){c.scrollIntoView({block:'nearest'}); var f=c.querySelector('button'); if(f)f.focus({preventScroll:true});}}
/* ---------------- what SeaQ calls ----------------
   group is thrGroup's answer. The offer's words are SeaQ's to say; these two
   are the check and the yes. */
function threadQuestAsk(group,name,title){
 return threadQuestMay(avOwn()?CURP:null,threadQuestInput(name,title,group));}
/* saved first; the visual event only after the write landed */
function threadQuestSaid(group,name,title){
 var r=threadQuestYes(avOwn()?CURP:null,threadQuestInput(name,title,group));
 if(!r.ok){status('That did not save. Nothing changed.','fail'); return r;}
 if(r.saved){questPaint(); questMoment(r.run);}
 return r;}
