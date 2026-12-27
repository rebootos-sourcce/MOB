/* ============================================================
   THE PAIN MAP ON THE BODY. A marker at each spot a person told SeaQ about
   (CURP.painmap, ui/painui.js), on the front or the back and on their own
   left or right. The heat map under it is unchanged.

   THE LOOK IS THE COMPRESSED CENTRE'S (bmDrawWell, ui/bodyseats.js), a little
   smaller: the same rings falling to a point, and nothing new drawn. A spot
   told more often draws tighter and faster. Still, the rings hold.

   Over each one stands a 44px button: its words on hover, tap and focus, and
   a press opens what is kept about that spot in the answer panel. Nothing
   speaks or opens by itself.
   ============================================================ */
function painSpots(vs){
 var out=[]; if(!BM.bar||!BMG||!painList().length)return out;
 painPlaces(painList()).forEach(function(p){painRegs(p).forEach(function(r){
  if(vs.indexOf(r.v)<0)return;
  out.push({p:p,v:r.v,x:r.cx+bmVX(r.v),y:r.cy});});});
 return out;}
/* the seat band the spot stands beside, for the ring's colour */
function painBand(y){
 return Object.keys(PMYP).reduce(function(a,k){return Math.abs(PMYP[k]-y)<Math.abs(PMYP[a]-y)?k:a;});}
function painPass(n){return clamp(.56-.08*n,.2,.48);}
function bmDrawPain(g,vs){
 painSpots(vs).forEach(function(s){
  bmTf(g); bmDrawWell(g,s.x,{y:s.y,pass:painPass(s.p.rows.length),b:painBand(s.y)},BMPX*(BM.phone?1:.85));});
 bmTf(g);}
function painDay(t){
 try{return new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'long'});}catch(e){return '';}}
function painTitle(p){var s=p.nm.replace(/^(?:your|the) /,''); return s.charAt(0).toUpperCase()+s.slice(1);}
function painTip(p){
 var n=p.rows.length, f=p.last.feel;
 return (f?f.charAt(0).toUpperCase()+f.slice(1)+'. ':'')+'Told '+(n===1?'once, ':n+' times, last ')+painDay(p.last.t)+'.';}
function bmPainKeys(){
 var well=BM.well; if(!well||!BM.bar)return;
 var k=well.querySelector('#bmpain');
 var list=[]; for(var i=0,n=bmPanN();i<n;i++)painSpots(bmPanViews(i)).forEach(function(s){
  var at=bmW2S(s.x,s.y,i), P=BM.pan[i];
  if(at[0]>=P.x0&&at[0]<=P.x0+P.w&&at[1]>=0&&at[1]<=BM.H)list.push({s:s,at:at});});
 if(!k){ if(!list.length)return; k=document.createElement('div'); k.id='bmpain'; k.className='bm-hubp'; well.appendChild(k);}
 var key=list.map(function(q){return q.s.p.key+'@'+q.s.v+'*'+q.s.p.rows.length;}).join('|');
 if(key!==k.getAttribute('data-for')){k.setAttribute('data-for',key); k.textContent='';
  list.forEach(function(q){var p=q.s.p, b=document.createElement('button'); b.type='button'; b.className='bm-pn';
   b.setAttribute('data-pain',p.key);
   b.setAttribute('aria-label',painTitle(p)+', on your pain map. '+painTip(p));
   b.setAttribute('data-tip-t',painTitle(p)); b.setAttribute('data-tip',painTip(p));
   b.addEventListener('click',function(){painOpen(p.key);});
   k.appendChild(b);});}
 list.forEach(function(q,i){var b=k.children[i]; b.style.left=(q.at[0]-22).toFixed(1)+'px'; b.style.top=(q.at[1]-22).toFixed(1)+'px';});}
function painPlace(key){return painPlaces(painList()).filter(function(p){return p.key===key;})[0]||null;}
/* what SeaQ says when asked to talk a spot through. The question goes last,
   off the part's own reading; a sharp or new one gets no reading */
function painTalk(p){
 var head='You told me about '+p.nm+' on '+painDay(p.last.t)+'.';
 if(p.quiet)return head+' Has someone looked at it yet?';
 var L=partCheck(p.reg,p.side==='l'||p.side==='r'?p.side:'');
 var q=L.length?L[0].text.slice(0,L[0].text.indexOf('?')+1):'';
 var line=q?head+' Here is something to check. '+q:'';
 /* a reading's question the line check holds is left in the panel, unsaid */
 return line&&srcVetLine(line,{kind:'reading'}).ok?line:head+' What was going on around that time?';}
function painOpen(key){
 var p=painPlace(key); if(!p)return;
 var eye=function(t){return '<div class="pm-eye" style="margin-top:14px">'+t+'</div>';};
 var ids=p.quiet?[]:painHeld(p), say=painTalk(p), mark=typeof srcLineOk!=='function'||srcLineOk(say,{kind:'reading'});
 var h='<div class="pm-eye">'+(p.face==='back'?'Back':'Front')+'</div><div class="pm-dn">'+esc(painTitle(p))+'</div>'
  +'<div class="pm-dm">'+esc(painTip(p))+(p.rows.length>1?' First '+esc(painDay(p.rows[p.rows.length-1].t))+'.':'')+'</div>'
  +eye('What you said')
  +p.rows.slice(0,3).map(function(r){return '<div class="pm-dm" style="margin-top:6px"><b>'+esc(painDay(r.t))+'.</b> '+esc(r.said)+'</div>';}).join('')
  +(p.quiet?'':bmCheckHtml(p.reg,p.side==='l'||p.side==='r'?p.side:''))
  +(ids.length?eye('Linked patterns')+'<div class="pm-dm">'+esc(bmAnd(ids.map(function(i){return BY[i].k;})))+'</div>':'')
  +'<div class="bm-pn-acts">'
  +(mark?'<button type="button" class="btn" id="bmpntalk">'+srcMark()+' Talk it through</button>':'')
  +(ids.length?'<button type="button" class="btn pri" id="bmpnrel">Let this go</button>':'')
  +'<button type="button" class="btn" id="bmpnrit">Set up a ritual</button>'
  +'<button type="button" class="btn" id="bmpnoff">Take off the map</button></div>';
 rdShell(h);
 var el=function(id){return document.getElementById(id);};
 /* on a phone the answer panel stands under the figure, so it is brought up */
 if(BM.phone&&el('rdrill'))el('rdrill').scrollIntoView({block:'start'});
 var t=el('bmpntalk'); if(t)t.onclick=function(){hubSay(say,'reading');};
 var r=el('bmpnrel'); if(r)r.onclick=function(){rdClose(); relOpen(ids);};
 var u=el('bmpnrit'); if(u)u.onclick=function(){rdClose(); setTab(TAB.RITUAL); rit9PopOpen();};
 var o=el('bmpnoff'); if(o)o.onclick=function(){
  if(!o.getAttribute('data-sure')){o.setAttribute('data-sure','1'); o.textContent='Take it off for good?'; return;}
  if(painDrop(p.rows.map(function(x){return x.id;}))){rdClose(); status('Taken off your pain map.');}
  else status('That didn\'t save. Nothing changed.','fail');};}
