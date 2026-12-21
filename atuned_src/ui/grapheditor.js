/* ============================================================
   THE GRAPH EDITOR, the developer screen. graph-no-editor on the board.

   The stored layer of the trace graph, p.trace, could only be changed by
   editing source. This lists the rules a stored edge can be written under,
   lists the edges the layer holds, and adds or removes one, every write
   through engine/traceedit.js, which checks it with trace.js's own rule
   table and the profile boundary's own validateTrace. Nothing here decides
   whether an edge is allowed. Not a graph tool and not a drawing: a list,
   a form and a remove button.

   DEVELOPER ONLY, by the door this product already has for that. DEV_SKIP
   (ui/login.js) is set by dev=1 on the address, and only on a file or on
   localhost: until 21 December the boot sheet's corner button set it too,
   on every origin, so a stranger on atuned.world could open this screen.
   It is the one developer flag the gates already reach the instrument
   through. The screen opens on dev=1&graph=1, or from the console with
   geOpen(), and never for anybody without the flag. No button for it is drawn on any surface, because every browser
   gate runs with dev=1 and a button would sit in every screenshot they take.

   A WRITE REPORTS WHETHER IT LANDED. The new layer goes on the record and
   the record is saved; a save that fails puts the old layer back and says
   so through statusSaved, the same words every other save uses. A refusal
   repeats the engine's reason, which names the rule that was missing.
   ============================================================ */
var GE={from:'goal', edge:'requires', to:'behavior', fid:'', tid:'', src:'proposed', css:false, view:null, serial:0};
function geSession(){return typeof authSession==='function'?authSession():null;}
function geProfile(){return typeof CURP!=='undefined'?CURP:null;}
function geSame(v){return !!v&&v.p===geProfile()&&v.auth===geSession()&&v.trace===(v.p&&v.p.trace);}
function geGuard(serial){
 if(!geOn()||!geIsOpen()){status('Open the developer graph editor before changing an edge.','fail');return false;}
 if(!geSame(GE.view)||(serial!=null&&GE.view.serial!==serial)){
  GE.fid=GE.tid='';geDraw();status('The record, session or graph changed. Review the current graph before editing.','fail');return false;
 }
 var p=geProfile();
 if(!p){status('No record is open, so nothing was saved.','fail');return false;}
 if(typeof PROFILES==='undefined'||PROFILES.indexOf(p)<0){status('This is a worked example, so nothing was saved.','fail');return false;}
 return true;
}
function geOn(){ return typeof DEV_SKIP!=='undefined'&&!!DEV_SKIP; }
function geIsOpen(){ var h=document.getElementById('graphed'); return !!h&&!h.hidden; }
function geCss(){
 if(GE.css)return; GE.css=true;
 var st=document.createElement('style'); st.id='ge-css';
 st.textContent=[
 '.ge{position:fixed;left:0;right:0;top:50%;transform:translateY(-50%);margin:0 auto;z-index:95;',
 ' width:min(760px,calc(100vw - 32px));max-height:min(86vh,820px);display:flex;flex-direction:column;',
 ' border-radius:var(--r);background:var(--panel);color:var(--ink);border:1px solid var(--edge-2);',
 ' box-shadow:0 16px 44px rgba(0,0,0,.4)}',
 '.ge[hidden]{display:none}',
 '.ge-h{display:flex;align-items:center;justify-content:space-between;padding:0 8px 0 16px;',
 ' border-bottom:1px solid var(--edge);font-size:14px;font-weight:600}',
 '.ge-b{flex:1 1 auto;overflow-y:auto;overscroll-behavior:contain;padding:16px;display:flex;flex-direction:column;gap:16px}',
 '.ge-f{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}',
 '.ge-f label{display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--dim)}',
 '.ge-f select,.ge-f input{min-height:var(--tap,44px);font-size:16px;padding:0 10px;border-radius:var(--r-s,8px);',
 ' border:1px solid var(--edge-2);background:transparent;color:var(--ink);min-width:0}',
 '.ge-f option{color:#111}',
 '.ge-go{display:flex;justify-content:flex-end}',
 '.ge-btn{min-height:var(--tap,44px);min-width:var(--tap,44px);padding:0 16px;border-radius:var(--r-s,8px);',
 ' border:1px solid var(--edge-2);background:transparent;color:var(--ink);font:inherit;cursor:pointer}',
 '.ge-k{font-size:12px;font-weight:600;color:var(--dim);margin:0}',
 '.ge-l{list-style:none;margin:0;padding:0}',
 '.ge-l li{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;padding:8px 0;',
 ' border-bottom:1px solid var(--edge);font-size:13px;line-height:1.45;color:var(--mid)}',
 '.ge-l li:last-child{border-bottom:0}',
 '.ge-l code{font-family:var(--num);font-size:12px;word-break:break-all}',
 '.ge-e{color:var(--dim);font-size:13px}',
 '.ge-r summary{cursor:pointer;padding:14px 0;line-height:16px;font-size:12px;font-weight:600;color:var(--dim)}',
 /* on a phone the column reads as a sentence: from, its id, the edge, to,
    its id, then the provenance */
 '@media (max-width:720px){.ge-f{grid-template-columns:minmax(0,1fr)}',
 ' .ge-f .ge-o1{order:1}.ge-f .ge-o2{order:2}.ge-f .ge-o3{order:3}.ge-f .ge-o4{order:4}.ge-f .ge-o5{order:5}.ge-f .ge-o6{order:6}}'].join('\n');
 document.head.appendChild(st);}
function geOpt(list,cur){
 return list.map(function(v){return '<option value="'+esc(v)+'"'+(v===cur?' selected':'')+'>'+esc(v)+'</option>';}).join('');}
function geIds(id,type){
 var ids=(typeof traceEditIds==='function'&&typeof CURP!=='undefined')?traceEditIds(CURP,type):[];
 return '<datalist id="'+id+'">'+ids.slice(0,200).map(function(v){return '<option value="'+esc(v)+'"></option>';}).join('')+'</datalist>';}
function geDraw(){
 var h=document.getElementById('graphed'); if(!h)return;
 var p=geProfile(), types=traceEditTypes(), R=traceEditRules(), list=p?traceEditList(p):[];
 if(GE.view&&!geSame(GE.view))GE.fid=GE.tid='';
 var view=GE.view={p:p,auth:geSession(),trace:p&&p.trace,serial:++GE.serial};
 h.innerHTML='<div class="ge-h"><span>Graph editor</span>'
  +'<button type="button" class="msg-b" id="gex" aria-label="Close">'
  +'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" '
  +'stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button></div>'
  +'<div class="ge-b">'
  +'<p class="ge-k">Add an edge</p>'
  +'<div class="ge-f">'
  +'<label class="ge-o1">From<select id="gefrom">'+geOpt(types,GE.from)+'</select></label>'
  +'<label class="ge-o3">Edge<select id="geedge">'+geOpt(TRACE_EDGE_TYPES,GE.edge)+'</select></label>'
  +'<label class="ge-o4">To<select id="geto">'+geOpt(types,GE.to)+'</select></label>'
  +'<label class="ge-o2">From id<input id="gefid" list="gefids" autocomplete="off" value="'+esc(GE.fid)+'"></label>'
  +'<label class="ge-o6">Provenance<select id="gesrc">'+geOpt(TRACE_EDIT_SRC,GE.src)+'</select></label>'
  +'<label class="ge-o5">To id<input id="getid" list="getids" autocomplete="off" value="'+esc(GE.tid)+'"></label>'
  +geIds('gefids',GE.from)+geIds('getids',GE.to)
  +'</div>'
  +'<div class="ge-go"><button type="button" class="ge-btn" id="geadd">Add</button></div>'
  +'<p class="ge-k">Stored edges, '+list.length+'</p>'
  +(list.length?'<ul class="ge-l" id="gelist">'+list.map(function(e,i){
     return '<li data-geedge="'+i+'"><code>'+esc(e.from)+' '+esc(e.edge)+' '+esc(e.to)+', '+esc(e.src)+'</code>'
      +'<button type="button" class="ge-btn" data-germ="'+i+'">Remove</button></li>';}).join('')+'</ul>'
    :'<p class="ge-e" id="gelist">Nothing held.</p>')
  +'<details class="ge-r"><summary>Rules, '+R.rules.length+'</summary><ul class="ge-l" id="gerules">'
  +R.rules.map(function(r){return '<li title="'+esc(r.why)+'"><code>'+esc(r.from)+' '+esc(r.edge)+' '+esc(r.to)+'</code></li>';}).join('')
  +'</ul></details>'
  +'</div>';
 var $g=function(id){return document.getElementById(id);};
 $g('gex').onclick=geShut;
 ['gefrom','geedge','geto','gesrc'].forEach(function(id){
  $g(id).onchange=function(){if(!geSame(view)||GE.view!==view){GE.fid=GE.tid='';geDraw();return;}geRead(); if(id==='gefrom'||id==='geto')geDraw();};});
 $g('geadd').onclick=function(){if(!geGuard(view.serial))return;geRead();geAdd(view.serial);};
 [].forEach.call(h.querySelectorAll('[data-germ]'),function(b){
  b.onclick=function(){var e=list[+b.getAttribute('data-germ')]; if(e)geRemove(e,view.serial);};});}
function geRead(){
 var v=function(id){var x=document.getElementById(id); return x?x.value:'';};
 GE.from=v('gefrom')||GE.from; GE.edge=v('geedge')||GE.edge; GE.to=v('geto')||GE.to;
 GE.src=v('gesrc')||GE.src; GE.fid=v('gefid').trim(); GE.tid=v('getid').trim();}
/* the one writer. The old layer comes back when the save does not land. */
function geCommit(next,said,serial){
 if(!geGuard(serial))return false;
 var p=geProfile();
 var keep=p.trace; p.trace=next;
 if(!pSave()){ p.trace=keep; statusSaved(); geDraw(); return false; }
 if(typeof CHV!=='undefined'&&CHV)CHV.tg=null;
 status(said); geDraw(); return true;}
function geAdd(serial){
 if(!geGuard(serial))return false;
 var p=geProfile();
 var r=traceEditAdd(p,{type:GE.from,id:GE.fid},GE.edge,{type:GE.to,id:GE.tid},GE.src);
 if(!r.ok){status('Edge refused: '+r.why+'.','fail'); return false;}
 var ok=geCommit(r.trace,r.promoted?'Edge confirmed.':'Edge added.',serial);
 if(ok){GE.fid=''; GE.tid=''; geDraw();}
 return ok;}
function geRemove(e,serial){
 if(!geGuard(serial))return false;
 var p=geProfile();
 var r=traceEditRemove(p,e.from,e.edge,e.to);
 if(!r.ok){status('Edge not removed: '+r.why+'.','fail'); return false;}
 return geCommit(r.trace,'Edge removed.',serial);}
function geOpen(){
 if(!geOn()){status('The graph editor opens only with dev=1 on the address.','fail'); return false;}
 geCss();
 var h=document.getElementById('graphed');
 if(!h){h=document.createElement('div'); h.id='graphed'; h.className='ge';
  h.setAttribute('role','dialog'); h.setAttribute('aria-label','Graph editor'); document.body.appendChild(h);}
 geDraw(); h.hidden=false;
 var f=document.getElementById('gefrom'); if(f)f.focus();
 return true;}
function geShut(){ var h=document.getElementById('graphed'); if(h)h.hidden=true; GE.view=null;GE.fid=GE.tid=''; }
(function(){
 if(typeof document==='undefined')return;
 document.addEventListener('keydown',function(ev){
  if(ev.key==='Escape'&&geIsOpen()){ geShut(); ev.stopPropagation(); }},true);
 var want=false;
 try{ want=/(?:^|[?&])graph=1(?:&|$)/.test(location.search||''); }catch(e){}
 if(!want)return;
 var tries=0, wait=function(){
  if(document.body&&document.body.classList.contains('booted')){ if(geOn())geOpen(); return; }
  if(++tries<300)setTimeout(wait,100);};
 setTimeout(wait,0);})();
