/* ============================================================
   THE PRACTITIONER AND THEIR PEOPLE, slice 2 of the wireframe approved on 25
   December: notes on a person (Only me, Shared), groups, a time set for
   several, a line to many, and the client's side of each.

   TWO KINDS, KEPT APART. A worked example is not a person: its notes, groups
   and times are kept on this device and nothing is sent. A live client's go
   to the server, and only where the server has the route: a 404 'no such
   route' or a 501 means the control is not drawn at all. A group or a time is
   one kind or the other, never both.

   Never a story. Nobody is ordered by coherence: every list here is in the
   order it was made or picked. The client's yes stays the gate.
   ============================================================ */
var PC={has:{groups:false,sessions:false,lines:false,notes:true}, groups:[], sessions:[], notes:{},
 tab:'me', text:'', del:false, form:{title:'',day:'',time:'19:00',step:''}, gname:'', busy:false};
var PC_GROUP=null;
var PC_ANS={'in':'In', not_today:'Not today', done:'Done'};
function pcOff(r){return !!r&&!r.ok&&(r.status===501||(r.status===404&&!!r.body&&r.body.error==='no such route'));}
function pcId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
/* this device's own: the worked examples' groups and times */
function pcStore(){var o=devGet('pracCircle'); o=(o&&typeof o==='object')?o:{};
 return {groups:Array.isArray(o.groups)?o.groups:[], sessions:Array.isArray(o.sessions)?o.sessions:[]};}
function pcKeep(o){var r=devSet('pracCircle',o);
 if(!r.ok)status('Not saved. This browser would not keep it.','fail'); return r.ok;}
function pcForget(){PC.has={groups:false,sessions:false,lines:false,notes:true}; PC.groups=[]; PC.sessions=[]; PC.notes={}; PC.text=''; PC_GROUP=null;}
/* what this server carries, asked once a read of the roster. release and
   time of day came with the same server, so either route says yes to both */
function pcRead(){
 return Promise.all([plCall('GET','/v1/prac/groups'),plCall('GET','/v1/prac/sessions')]).then(function(a){
  var g=a[0], s=a[1];
  PC.has.groups=!!(g.ok&&g.body&&Array.isArray(g.body.groups)); PC.groups=PC.has.groups?g.body.groups:[];
  PC.has.sessions=!!(s.ok&&s.body&&Array.isArray(s.body.sessions)); PC.sessions=PC.has.sessions?s.body.sessions:[];
  PC.has.lines=PC.has.groups||PC.has.sessions;
  if(!PC.has.notes){PC.has.notes=true; PC.notes={};}});}
function pcNewServer(){return PC.has.groups||PC.has.sessions;}

/* ---------------- who ---------------- */
function pcNm(id){return pracPerson(id).nm;}
function pcExId(name){var i=PEOPLE.findIndex(function(p){return p.nm===name;}); return i<0?null:'ex:'+i;}
function pcExKey(id){return 'ex:'+PEOPLE[+id.slice(3)].nm;}
function pcKind(ids){
 var ex=ids.filter(function(i){return i.indexOf('ex:')===0;}).length;
 return !ids.length?null:(ex===ids.length?'ex':(ex===0?'live':'mixed'));}
/* every group, the server's and this device's, in the order they were made */
function pcGroups(){
 return (PC.has.groups?PC.groups.map(function(g){
   return {id:g.id, name:g.name, live:true, ids:(g.grant_ids||[]).map(function(x){return 'g:'+x;})};}):[])
  .concat(pcStore().groups.map(function(g){
   return {id:g.id, name:g.name, live:false, ids:g.names.map(pcExId).filter(Boolean)};}));}
function pcGroup(id){return pcGroups().filter(function(g){return g.id===id;})[0]||null;}
function pcOpenGroup(id){
 var g=pcGroup(id); if(!g)return;
 pracDrillClear(); pracDeskReset(); PC_GROUP=id; PC.del=false; PC.gname=g.name;
 g.ids.forEach(function(x){PRAC_TICK[x]=true;});
 renderPrac();}
/* a save to the server or to this device, then the list read again */
function pcDone(btn,r,ok,after){
 plBusy(btn,false);
 if(pcOff(r)){status('That is not switched on on the server yet.','fail'); return pcRead().then(plRepaint);}
 if(!r.ok){status(plWhy(r),'fail'); return;}
 status(ok,'ok'); return after();}
function pcGroupSave(btn,g,name,ids){
 name=String(name||'').trim().slice(0,60);
 if(!name){status('Give the group a name.','fail'); return;}
 var kind=g?(g.live?'live':'ex'):pcKind(ids);
 if(g&&ids&&ids.length&&pcKind(ids)!==kind){status('A group holds real clients or worked examples, not both.','fail'); return;}
 if(kind==='ex'){
  var o=pcStore(), x=g?o.groups.filter(function(q){return q.id===g.id;})[0]:null;
  if(!x){x={id:'lg_'+pcId(), names:[]}; o.groups.push(x);}
  x.name=name; if(ids)x.names=ids.map(function(i){return PEOPLE[+i.slice(3)].nm;});
  if(pcKeep(o)){status('Saved on this device. These are worked examples.','ok'); pcOpenGroup(x.id);}
  return;}
 var body={name:name}; if(ids)body.grant_ids=ids.map(function(i){return i.slice(2);});
 plBusy(btn,true);
 plCall(g?'PUT':'POST','/v1/prac/groups'+(g?'/'+encodeURIComponent(g.id):''),body).then(function(r){
  return pcDone(btn,r,'Saved.',function(){return pcRead().then(function(){pcOpenGroup(r.body.group.id);});});});}
function pcGroupDelete(btn,g){
 var gone=function(){PC_GROUP=null; PRAC_TICK={}; renderPrac();};
 if(!g.live){var o=pcStore(); o.groups=o.groups.filter(function(q){return q.id!==g.id;}); if(pcKeep(o)){status('Group deleted.','ok'); gone();} return;}
 plBusy(btn,true);
 plCall('DELETE','/v1/prac/groups/'+encodeURIComponent(g.id)).then(function(r){
  return pcDone(btn,r,'Group deleted.',function(){return pcRead().then(gone);});});}

/* ---------------- times ---------------- */
/* every written date and time on the page and on the client's side, in the
   device's own language, order and clock: short weekday, short month, the
   year only when it is not this one. A day key is read at noon */
function pracDate(t,time){
 var d=(typeof t==='string'&&t.length===10)?new Date(t+'T12:00'):new Date(t);
 if(isNaN(d))return '';
 var o={weekday:'short',month:'short',day:'numeric'};
 if(d.getFullYear()!==new Date().getFullYear())o.year='numeric';
 if(time){o.hour='numeric'; o.minute='2-digit';}
 return d.toLocaleString(undefined,o);}
function pcPracticeName(ritual){return ritual&&ritual.steps?(ritName(ritual.steps)||ritual.steps.join(', ')):'';}
/* what is coming for these people: not cancelled, not more than a day gone */
function pcSessionsFor(ids){
 var live=PC.has.sessions?PC.sessions.map(function(s){
   return {id:s.id, live:true, title:s.title, at:s.at, ritual:s.ritual, cancelled:!!s.cancelled_at,
    who:(s.invitees||[]).map(function(v){return {id:'g:'+v.grant_id, nm:plNameOf({id:v.grant_id,key:v.key}), answer:v.answer};})};}):[];
 var ex=pcStore().sessions.map(function(s){
   return {id:s.id, live:false, title:s.title, at:s.at, ritual:s.ritual, cancelled:!!s.cancelled,
    who:s.names.map(function(n){return {id:pcExId(n), nm:n, answer:null};})};});
 var from=Date.now()-86400000;
 return live.concat(ex).filter(function(s){
   return !s.cancelled&&Date.parse(s.at)>from&&s.who.some(function(w){return ids.indexOf(w.id)>=0;});})
  .sort(function(a,b){return Date.parse(a.at)-Date.parse(b.at);});}
function pcTomorrow(){var d=new Date(Date.now()+86400000);
 return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function pcSetTime(btn,ids){
 var f=PC.form, title=f.title.trim().slice(0,80), at=new Date((f.day||pcTomorrow())+'T'+(f.time||''));
 if(!title){status('Give it a title.','fail'); return;}
 if(isNaN(at)||at.getTime()<=Date.now()){status('Pick a day and a time that are still ahead.','fail'); return;}
 if(at.getTime()>Date.now()+365*86400000){status('Pick a day within a year.','fail'); return;}
 var ritual=f.step?{steps:[f.step]}:null, clear=function(){PC.form={title:'',day:'',time:f.time,step:''};};
 if(pcKind(ids)==='ex'){
  var o=pcStore();
  o.sessions.push({id:'ls_'+pcId(), title:title, at:at.toISOString(), ritual:ritual, names:ids.map(function(i){return PEOPLE[+i.slice(3)].nm;})});
  if(pcKeep(o)){clear(); status('Set on this device. These are worked examples, so nothing was sent.','ok'); renderPrac();}
  return;}
 var body={title:title, at:at.toISOString()}, g=PC_GROUP&&pcGroup(PC_GROUP);
 if(g&&g.live&&pcSame(g.ids,ids))body.group_id=g.id; else body.grant_ids=ids.map(function(i){return i.slice(2);});
 if(ritual)body.ritual=ritual;
 plBusy(btn,true);
 plCall('POST','/v1/prac/sessions',body).then(function(r){
  return pcDone(btn,r,'Set. Each person sees it in their own time.',function(){clear(); return pcRead().then(renderPrac);});});}
function pcCancel(btn,id){
 if(id.indexOf('ls_')===0){var o=pcStore(); o.sessions.forEach(function(s){if(s.id===id)s.cancelled=true;});
  if(pcKeep(o)){status('Cancelled.','ok'); renderPrac();} return;}
 plBusy(btn,true);
 plCall('POST','/v1/prac/sessions/'+encodeURIComponent(id)+'/cancel').then(function(r){
  return pcDone(btn,r,'Cancelled.',function(){return pcRead().then(renderPrac);});});}
function pcSame(a,b){return a.length===b.length&&a.every(function(x){return b.indexOf(x)>=0;});}

/* ---------------- a line to many ---------------- */
function pcLineSend(btn,ids){
 var text=PRAC_LINE.trim();
 var live=ids.filter(function(i){return i.indexOf('g:')===0;});
 if(!live.length){status('These are worked examples, so nothing was sent.','fail'); return;}
 if(!text){status('Write the line first.','fail'); return;}
 var g=PC_GROUP&&pcGroup(PC_GROUP), body={text:text};
 if(g&&g.live&&pcSame(g.ids,ids))body.group_id=g.id; else body.grant_ids=live.map(function(i){return i.slice(2);});
 plBusy(btn,true);
 plCall('POST','/v1/prac/lines',body).then(function(r){
  if(pcOff(r)){PC.has.lines=false; status('That is not switched on on the server yet.','fail'); renderPrac(); return;}
  return pcDone(btn,r,'Sent to '+((r.body&&r.body.sent)||0)+', each alone.'+(live.length<ids.length?' Nothing was sent for the examples.':''),
   function(){PRAC_LINE=''; PC.notes={}; renderPrac();});});}

/* ---------------- the left rail ---------------- */
function pcGroupsHtml(){
 var L=pcGroups(); if(!L.length)return '';
 return '<div class="pr-rail-h"><span>Groups</span></div><div class="pr-list-col">'+L.map(function(g){
   var next=g.ids.length?pcSessionsFor(g.ids).filter(function(s){return Date.parse(s.at)>Date.now();})[0]:null;
   return '<div class="pr-who"><span class="pr-tick"></span><button type="button" class="pr-client'+(PC_GROUP===g.id?' on':'')+'" data-pcg="'+esc(g.id)+'" data-foc="group:'+esc(g.id)+'" aria-pressed="'+(PC_GROUP===g.id)+'">'
    +'<span class="pr-num on">'+g.ids.length+'</span><span class="pr-cinfo"><span class="pr-cnm">'+esc(g.name)+(g.live?'':' <em>example</em>')+'</span>'
    +(next?'<span class="pr-cst">next '+esc(pracDate(next.at,true))+'</span>':'')+'</span></button></div>';}).join('')+'</div>';}

/* ---------------- the many view's rail ---------------- */
function pcLineHtml(list){
 var n=list.length, live=list.filter(function(P){return P.live;}).length;
 if(live&&!PC.has.lines)return '';
 return '<label class="pr-h" for="prline">To these '+n+'</label><textarea class="pr-note-ta" id="prline" data-foc="line" maxlength="600" rows="2" placeholder="One line to everyone selected">'+esc(PRAC_LINE)+'</textarea>'
  +'<button type="button" class="btn pri pr-wide" data-prlinesend="1" data-foc="linesend">Send</button>'
  +'<p class="pr-side">Each person gets it alone. Nobody sees who else was picked.</p>';}
function pcGroupHtml(ids){
 var g=PC_GROUP&&pcGroup(PC_GROUP), kind=pcKind(ids);
 var field=function(label){return '<form class="pc-form" id="pcgform"><input type="text" class="pr-sel-in" id="pcgname" data-foc="gname" maxlength="60" aria-label="Name of the group" placeholder="Name of the group" value="'+esc(PC.gname)+'">'
   +'<button type="submit" class="btn" data-foc="gsave">'+label+'</button></form>';};
 if(!g){
  if(kind==='mixed'||(kind==='live'&&!PC.has.groups))return '';
  return '<h3 class="pr-h">Keep these together</h3>'+field('Make a group');}
 var moved=ids.length&&!pcSame(g.ids,ids);
 return '<h3 class="pr-h">Group</h3>'+field('Rename')
  +(moved?'<button type="button" class="btn pr-wide" data-pcgkeep="1" data-foc="gkeep">Keep these '+ids.length+' in the group</button>':'')
  +'<button type="button" class="btn dgr pr-wide" data-pcgdel="1" data-foc="gdel">'+(PC.del?'Press again to delete':'Delete group')+'</button>';}
function pcTimeHtml(ids){
 var kind=pcKind(ids);
 if(kind==='mixed')return '<p class="pr-side">For a group or a set time, pick real clients or worked examples, not both.</p>';
 var h='';
 if(kind==='ex'||(kind==='live'&&PC.has.sessions)){
  var f=PC.form;
  h+='<h3 class="pr-h">Set a time</h3><form class="pc-col" id="pctform">'
   +'<input type="text" class="pr-sel-in" id="pctitle" data-foc="ttitle" maxlength="80" aria-label="Title" placeholder="Title" value="'+esc(f.title)+'">'
   +'<div class="pr-two"><input type="date" class="pr-sel-in" id="pcday" data-foc="tday" aria-label="Day" min="'+pcTomorrow().slice(0,4)+'-01-01" value="'+esc(f.day||pcTomorrow())+'">'
   +'<input type="time" class="pr-sel-in" id="pctime" data-foc="ttime" aria-label="Time" value="'+esc(f.time)+'"></div>'
   +'<select class="pr-sel-in" id="pcstep" data-foc="tstep" aria-label="Ritual, if you want one"><option value="">No ritual</option>'
   +PRACTICE.filter(function(p){return !p.tc;}).map(function(p){return '<option value="'+esc(p.k)+'"'+(f.step===p.k?' selected':'')+'>'+esc(p.nm)+'</option>';}).join('')+'</select>'
   +'<button type="submit" class="btn pri pr-wide" data-foc="tset">Set the time</button></form>'
   +(kind==='ex'?'<p class="pr-side">Kept on this device. These are worked examples.</p>':'<p class="pr-side">Each person sees it in their own time.</p>');}
 var S2=pcSessionsFor(ids);
 if(S2.length)h+='<h3 class="pr-h">Coming up</h3>'+S2.map(function(s){
   return '<div class="pc-card"><b>'+esc(s.title)+'</b><span class="pr-side">'+esc(pracDate(s.at,true)+(s.ritual?', '+pcPracticeName(s.ritual):''))+(s.live?'':', example')+'</span>'
    +s.who.map(function(w){return '<div class="pr-row"><span class="pr-pl">'+esc(w.nm)+'</span><span class="pr-side">'+esc(PC_ANS[w.answer]||'No answer yet')+'</span></div>';}).join('')
    +'<button type="button" class="btn pr-wide" data-pccancel="'+esc(s.id)+'" data-foc="cancel:'+esc(s.id)+'" aria-label="Cancel '+esc(s.title)+'">Cancel</button></div>';}).join('');
 return h;}
function pcWireMany(){
 var r=$('prrail'), ids=pracTicked();
 var list=$('prlist');
 if(list)pracEach(list,'[data-pcg]',function(b){b.onclick=function(){pcOpenGroup(b.getAttribute('data-pcg'));};});
 if(!r||pracMode()!=='many')return;
 var g=PC_GROUP&&pcGroup(PC_GROUP);
 var name=r.querySelector('#pcgname');
 if(name)name.oninput=function(){PC.gname=name.value;};
 var gf=r.querySelector('#pcgform');
 if(gf)gf.onsubmit=function(e){e.preventDefault(); pcGroupSave(gf.querySelector('button'),g,name.value,g?null:ids);};
 pracEach(r,'[data-pcgkeep]',function(b){b.onclick=function(){pcGroupSave(b,g,PC.gname||g.name,ids);};});
 pracEach(r,'[data-pcgdel]',function(b){b.onclick=function(){if(!PC.del){PC.del=true; renderPrac(); return;} PC.del=false; pcGroupDelete(b,g);};});
 var tf=r.querySelector('#pctform');
 if(tf){
  var keep=function(){PC.form={title:$('pctitle').value, day:$('pcday').value, time:$('pctime').value, step:$('pcstep').value};};
  tf.oninput=keep; tf.onchange=keep;
  tf.onsubmit=function(e){e.preventDefault(); keep(); pcSetTime(tf.querySelector('button[type=submit]'),ids);};}
 pracEach(r,'[data-pccancel]',function(b){b.onclick=function(){pcCancel(b,b.getAttribute('data-pccancel'));};});}

/* ============================================================
   NOTES ON A PERSON. Keyed 'ex:'+name or 'g:'+grant id. Only me and Shared.
   A live client's are the server's where it has the route; an older note
   kept on this device stays in Only me and says where it is.
   ============================================================ */
function pcNotesRead(gid){
 if(PC.notes[gid])return;
 PC.notes[gid]={wait:true};
 plCall('GET','/v1/prac/grants/'+encodeURIComponent(gid)+'/notes').then(function(r){
  if(pcOff(r)){PC.has.notes=false; delete PC.notes[gid];}
  else PC.notes[gid]=(r.ok&&r.body&&Array.isArray(r.body.notes))?{list:r.body.notes}:{list:[], err:plWhy(r)};
  if(PC.has.notes||pcOff(r))plRepaint();});}
/* what one person's tab holds, newest first */
function pcNoteList(key,tab){
 var live=key.indexOf('g:')===0;
 var dev=pracNotesFor(key).filter(function(n){return (n.v||'me')===tab;}).map(function(n){return {t:n.t, text:n.text, dev:true};});
 var S2=live&&PC.has.notes&&PC.notes[key.slice(2)];
 var srv=(S2&&S2.list||[]).filter(function(n){return n.visibility===tab;}).map(function(n){return {id:n.id, t:n.created_at, text:n.text};});
 return srv.concat(dev).sort(function(a,b){return new Date(b.t)-new Date(a.t);});}
function pracNotesHtml(key,nm){
 if(!key)return '<p class="pr-empty">Open a client to write a note.</p>';
 var live=key.indexOf('g:')===0;
 if(live&&PC.has.notes)pcNotesRead(key.slice(2));
 var st=live&&PC.notes[key.slice(2)];
 /* Shared is offered where it can be true: an example, or a server that has notes */
 var shared=!live||!!(PC.has.notes&&st&&st.list&&!st.err);
 var tab=shared?PC.tab:'me', server=live&&shared;
 var h=shared?'<div class="pr-seg pc-tabs">'+[['me','Only me'],['shared','Shared']].map(function(t){
   return '<button type="button" data-pcnv="'+t[0]+'" data-foc="nv:'+t[0]+'" aria-pressed="'+(tab===t[0])+'">'+t[1]+'</button>';}).join('')+'</div>':'';
 h+='<form class="pr-note-form" id="prnoteform"><textarea class="pr-note-ta" id="prnotetxt" data-foc="notetxt" maxlength="600" '
  +'placeholder="'+(tab==='shared'?'Write to '+esc(nm||''):'Write a note')+'" aria-label="Write a note on '+esc(nm||'')+'">'+esc(PC.text)+'</textarea>'
  +'<div style="margin-top:8px"><button class="btn pri" type="submit" data-foc="notesave">Save note</button></div></form>';
 h+=pcNoteList(key,tab).map(function(n){
   var when=pracDate(n.t)||String(n.t);
   return '<div class="pr-note-item pc-note"><span><span class="pr-note-date">'+esc(when)+(server&&n.dev?', on this device':'')+'</span>'+esc(n.text)+'</span>'
    +'<button type="button" class="btn" data-pcndel="'+esc(n.id||n.t)+'" data-foc="ndel:'+esc(n.id||n.t)+'" aria-label="Delete this note">Delete</button></div>';}).join('')
  ||'<p class="pr-empty">No notes yet.</p>';
 h+='<p class="ac-gf">'+(!live?'Saved to this device only. '+esc(nm||'They')+' is an example, so nothing is sent.'
   :tab==='shared'?esc(nm||'They')+' can read these.'
   :server?'Only you can read these.':'Saved to this device only, never to '+esc(nm||'the record')+'’s own record and never sent anywhere.')+'</p>';
 return h;}
function pcNoteSave(btn,key,text){
 text=String(text||'').trim().slice(0,600); if(!text)return;
 var live=key.indexOf('g:')===0, gid=key.slice(2), st=live&&PC.notes[gid];
 if(live&&PC.has.notes&&st&&st.list&&!st.err){
  plBusy(btn,true);
  plCall('POST','/v1/prac/grants/'+encodeURIComponent(gid)+'/notes',{text:text, visibility:PC.tab}).then(function(r){
   return pcDone(btn,r,PC.tab==='shared'?'Shared.':'Note saved.',function(){PC.text=''; st.list.unshift(r.body.note); renderPrac();});});
  return;}
 var o=pracNotesAll(), list=pracNotesFor(key).slice();
 var rec={t:new Date().toISOString(), text:text}; if(!live&&PC.tab==='shared')rec.v='shared';
 list.push(rec); o[key]=list;
 if(!devSet('pracNotes',o).ok){status('The note was not saved. This browser would not keep it.','fail'); return;}
 PC.text=''; status('Note saved.','ok'); renderPrac();}
function pcNoteDelete(btn,key,id){
 var live=key.indexOf('g:')===0, st=live&&PC.notes[key.slice(2)];
 if(st&&st.list&&st.list.some(function(n){return n.id===id;})){
  plBusy(btn,true);
  plCall('DELETE','/v1/prac/notes/'+encodeURIComponent(id)).then(function(r){
   return pcDone(btn,r,'Deleted.',function(){st.list=st.list.filter(function(n){return n.id!==id;}); renderPrac();});});
  return;}
 var o=pracNotesAll(); o[key]=pracNotesFor(key).filter(function(n){return n.t!==id;});
 if(devSet('pracNotes',o).ok){status('Deleted.','ok'); renderPrac();}}
function pcWireNotes(){
 var h=$('prnotes'); if(!h)return;
 var key=pracNoteKey(), f=h.querySelector('#prnoteform'), t=h.querySelector('#prnotetxt');
 if(t)t.oninput=function(){PC.text=t.value;};
 if(f)f.onsubmit=function(e){e.preventDefault(); if(key&&t)pcNoteSave(f.querySelector('button'),key,t.value);};
 pracEach(h,'[data-pcnv]',function(b){b.onclick=function(){PC.tab=b.getAttribute('data-pcnv'); renderPrac();};});
 pracEach(h,'[data-pcndel]',function(b){b.onclick=function(){pcNoteDelete(b,key,b.getAttribute('data-pcndel'));};});}

/* ============================================================
   DRAFTS ON THE WHEEL, kept on this device so a reload does not lose them
   ============================================================ */
var PC_DRAFTS_READ=false;
function pcDraftsRead(){
 if(PC_DRAFTS_READ)return; PC_DRAFTS_READ=true;
 var o=devGet('pracDrafts'); if(!o||typeof o!=='object')return;
 Object.keys(o).forEach(function(k){var d=o[k];
  if(d&&Array.isArray(d.rit)&&Array.isArray(d.rel)&&Array.isArray(d.on))
   PRAC_DRAFT[k]={rit:d.rit.filter(function(x){return x&&ritPr(x.k);}).slice(0,4),
    rel:d.rel.filter(function(b){return BANDS.indexOf(b)>=0;}).slice(0,4), on:d.on, time:d.time||'Morning', msg:String(d.msg||'')};});}
/* an example is kept under its name, so a new build's list cannot move a
   draft onto somebody else */
function pcDraftKey(id){return id.indexOf('ex:')===0?pcExKey(id):id;}
function pcDraftsKeep(){
 if(!PC_DRAFTS_READ)return;
 var o={};
 Object.keys(PRAC_DRAFT).forEach(function(k){var d=PRAC_DRAFT[k];
  if(d.rit.length||d.rel.length||d.msg)o[k]=d;});
 var s=JSON.stringify(o); if(s===PC.drafts)return; PC.drafts=s; devSet('pracDrafts',o);}

/* ============================================================
   THE CLIENT'S SIDE: a time with one tap, the notes shared with them, and a
   release order. Title, time, who asks and how many; never another's name.
   ============================================================ */
function pcClientSessions(gid){
 /* each row says which of the person's own connections it came through */
 var S2=(PL.mine&&PL.mine.sessions)||[];
 return gid?S2.filter(function(s){return s.grant_id===gid;}):S2;}
function pcClientHtml(gid){
 var h='';
 pcClientSessions(gid).forEach(function(s){
  var due=Date.parse(s.at)<=Date.now(), who=s.prac_label||'Your practitioner';
  var btn=function(a){return '<button type="button" class="btn'+(s.answer===a?' pri':'')+'" data-pcans="'+esc(s.id)+':'+a+'" aria-pressed="'+(s.answer===a)+'">'+PC_ANS[a]+'</button>';};
  h+='<div class="pc-card pc-client" data-pcs="'+esc(s.id)+'"><b>'+esc(s.title)+'</b><span class="pr-side">'+esc(pracDate(s.at,true)+'. From '+who+'. '+(s.invited===1?'Just you.':s.invited+' invited.'))+'</span>'
   +(s.answer==='done'?'<span class="pr-side">You marked it done.</span>':'<div class="pr-two">'+btn('in')+btn('not_today')+(due?btn('done'):'')+'</div>')+'</div>';});
 var gs=plMineGrants().filter(function(g){return g.status==='active'&&(!gid||g.id===gid);});
 gs.forEach(function(g){
  var list=(PL.notesIn&&PL.notesIn[g.id])||[]; if(!list.length)return;
  h+='<div class="pc-card pc-client"><b>Notes from '+esc(g.prac_label||'your practitioner')+'</b>'+list.map(function(n){
    return '<p class="pc-line"><span class="pr-note-date">'+esc(pracDate(n.created_at))+'</span>'+esc(n.text)+'</p>';}).join('')+'</div>';});
 return h;}
/* the order in the person's own record, said back to them with the way out */
function pcOrderHtml(){
 var o=(CURP&&CURP.ui&&CURP.ui.relSeats)||[]; if(!o.length)return '';
 return '<div class="pc-card pc-client"><b>Your release order</b><span class="pr-side">'+esc(o.join(', '))+' go first when you release.</span>'
  +'<button type="button" class="btn" data-pcorderoff="1">Clear the order</button></div>';}
function pcReleaseCard(p,who){
 var x=p.payload||{}, e=pracReleaseCheck(x);
 if(e.length)return '<li class="ac-grp"><div class="ac-row"><span class="ac-rl">A release order from '+esc(who)+' could not be read here: '+esc(e.join('; '))+'.</span></div></li>';
 return '<li class="rv-sg1" style="--c:'+seatCol(x.order[0])+'"><div class="rv-sgh"><span class="rv-sgt0"><span class="rv-sgn">Release order</span><span class="rv-sgm">From '+esc(who)+'</span></span></div>'
  +(x.why?'<p class="rv-sgd" style="color:var(--mid)">“'+esc(x.why)+'”</p>':'')
  +'<ol class="pc-order">'+x.order.map(function(b,i){return '<li><i style="--c:'+seatCol(b)+'">'+(i+1)+'</i>'+esc(b)+'</li>';}).join('')+'</ol>'
  +'<p class="rv-sgd" style="color:var(--mid)">If you say yes, these go first when you release. You can clear it any time.</p>'
  +'<div class="rv-sga"><button type="button" class="btn pri" data-plrel="'+esc(p.id)+'">Yes, use this order</button>'
  +'<button type="button" class="btn rv-sgq" data-plrd="'+esc(p.id)+'">No</button></div></li>';}
function pcClientWire(host){
 if(!host)return;
 host.querySelectorAll('[data-pcans]').forEach(function(b){b.onclick=function(){
  var v=b.getAttribute('data-pcans').split(':'); plBusy(b,true);
  plCall('POST','/v1/prac/sessions/'+encodeURIComponent(v[0])+'/answer',{answer:v[1]}).then(function(r){
   plBusy(b,false);
   status(r.ok?'Told them: '+PC_ANS[v[1]]+'.':plWhy(r),r.ok?'ok':'fail');
   return pracMineRead().then(plRepaint);});};});
 host.querySelectorAll('[data-pcorderoff]').forEach(function(b){b.onclick=function(){
  if(uiSet('relSeats',[])){status('Cleared. Your release runs in its own order again.','ok'); plRepaint();}};});
 host.querySelectorAll('[data-plrel]').forEach(function(b){b.onclick=function(){
  var p=((PL.mine&&PL.mine.proposals)||[]).filter(function(q){return q.id===b.getAttribute('data-plrel');})[0];
  if(!p||pracReleaseCheck(p.payload).length)return;
  /* the record first, because it is theirs */
  if(!uiSet('relSeats',p.payload.order.slice()))return;
  plBusy(b,true);
  plCall('POST','/v1/prac/proposals/'+encodeURIComponent(p.id)+'/answer',{accept:true}).then(function(r){
   plBusy(b,false);
   status(r.ok?'Your release order is set.':'Set here. Your practitioner was not told yet: '+plWhy(r),r.ok?'ok':'fail');
   return pracMineRead().then(plRepaint);});};});}
/* the shared notes of each live connection, read with the client's own list */
function pcNotesIn(){
 PL.notesIn=PL.notesIn||{};
 return Promise.all(plMineGrants().filter(function(g){return g.status==='active';}).map(function(g){
  return plCall('GET','/v1/prac/grants/'+encodeURIComponent(g.id)+'/notes').then(function(r){
   PL.notesIn[g.id]=(r.ok&&r.body&&Array.isArray(r.body.notes))?r.body.notes.filter(function(n){return n.visibility==='shared';}):[];});}));}
/* practised in the last seven days, yes or no, sent with the Summary so the
   week reads right with Field off */
function pcActive7(){
 return plDaysFor(CURP).slice(-7).some(function(d){return d.status==='completed'||d.status==='partial';});}

function pcCss(){
 if(document.getElementById('pc-css'))return;
 var st=document.createElement('style'); st.id='pc-css';
 st.textContent=[
  '.pc-form{display:flex;gap:8px;align-items:flex-end}.pc-form .pr-sel-in{flex:1 1 auto;min-width:0}.pc-form .btn{flex:0 0 auto}',
  '.pc-col{display:flex;flex-direction:column}.pc-col .pr-two .pr-sel-in,.pc-col input.pr-sel-in{box-sizing:border-box;min-width:0}',
  '.pc-tabs{margin-bottom:10px}',
  '.pc-note{display:flex;gap:10px;align-items:flex-start;justify-content:space-between}.pc-note>span{min-width:0;overflow-wrap:anywhere}',
  '.pc-card{display:flex;flex-direction:column;gap:8px;border:1px solid var(--edge);border-radius:var(--r-s);padding:12px 14px;margin-bottom:10px;'
   +'font-family:var(--sans);font-size:14px;color:var(--ink)}',
  '.pc-card .pr-side{margin:0}.pc-card .btn,.pc-note .btn{min-height:44px}.pc-line{margin:0;line-height:1.45;overflow-wrap:anywhere}',
  /* a proposal's card: the title, then its length beside it, and air above the presses */
  '.pl-sug .rv-sgh{display:flex;align-items:center;gap:8px}.pl-sug .rv-sgs{display:inline-flex;flex:0 0 auto}',
  '.pl-sug .rv-sgs svg{width:16px;height:16px}',
  '.pl-sug .rv-sgt0{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:10px;row-gap:2px;min-width:0}',
  '.pl-sug .rv-sga{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0}',
  '.pc-client{background:var(--bg)}.pc-client .pr-two{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px}.pc-client .pr-side{color:var(--mid);font-size:13px}',
  '.pc-order{list-style:none;margin:8px 0;padding:0}.pc-order li{display:flex;gap:10px;align-items:center;padding:6px 0;font-size:14px}',
  '.pc-order i{display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:var(--c);color:var(--bg);font-style:normal;font-size:13px;font-weight:600}'
 ].join('\n');
 document.head.appendChild(st);}
