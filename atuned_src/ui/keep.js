/* ============================================================
   THE ONLY COPY. Open item M9, WP2a-6.

   For a person who is not signed in, the browser's own storage is the only
   copy of their record. Safari clears a site's storage after about seven days
   of use without a visit, and any browser may clear it when the disk is full.
   A failed save was already reported (pPersist, SAVE_OK, statusSaved). A
   cleared store was not: the person opened the app on an empty instrument,
   with no word about why and no way back.

   Three things, and nothing in the engine changes for any of them.

   ASK THE BROWSER TO KEEP IT. After the person's first save of the session,
   and never at boot, navigator.storage.persist() is called once. It is called
   inside the save, which is inside the press that caused it, so a browser that
   wants a gesture has one. It is never waited on: the answer lands in KEEP in
   memory and only decides whether the line below is said.

   SAY WHERE THE RECORD LIVES, ONCE. When the browser says no, or has no way to
   be asked, and a story is saved, one line says the record is kept only in
   this browser and that the browser may clear it, with a control that saves it
   as a file. It is said once in this browser (the device setting keepSaid), at
   the save that raised the story count, and the account area carries the same
   sentence beside its import for as long as it is true. The file is pExport,
   the text the Copy button copies and the importer reads. There is no second
   serialiser. The control says it was sent only after the file was made.

   TELL A CLEARED STORE FROM A FIRST VISIT. A marker under KEEP_KEY says a
   record was saved here: the time of the last write and two counts, stories
   and records. Never a name, never a word of a story. It is rewritten on every
   successful write of the person's records, from the bound store's own set,
   so it always says what the disk last took. At boot, a marker over a store
   that holds no profile is a loss, and the boot says so, offers the import,
   and keeps the blank it opens on in memory so nothing is written over the
   marker until the person writes something. No marker behaves exactly as it
   did before: a first visit.

   WHAT THE MARKER CANNOT SEE, said rather than left to be found. It lives in
   the same storage as the record. A browser that clears the whole site, which
   is what Safari's seven day rule and a full disk do, takes the marker with
   it, and that visit is a first visit as far as anything here can tell. The
   marker catches the record going while the rest of the site's storage stays.
   The first two parts are the defence against the whole site going.

   All of it is for the person who is not signed in. A signed in person's
   server copy is Block 3.
   ============================================================ */
var KEEP_KEY=PKEY+'.saved';
/* armed once the boot has finished, so the boot's own blank write is never
   read as the person's save. persist is unknown, asking, yes, no or none. */
var KEEP={armed:false, asked:false, persist:'unknown', n:0, rose:false, lost:false, line:null};
/* the words, written once and used in every place they are shown */
var KEEP_SAY_SAVE='Your record is kept only in this browser, and the browser may clear it.';
var KEEP_SAY_LOST='This browser has cleared the copy of your record it was keeping. '
 +'A saved file puts it back.';
function keepSignedIn(){
 try{ return typeof authSession==='function'&&!!authSession(); }catch(e){ return false; }}
/* the person's own records only. A worked example is never in PROFILES. */
function keepStories(){
 var n=0;
 for(var i=0;i<PROFILES.length;i++){
  var s=PROFILES[i]&&PROFILES[i].story;
  n+=(s&&Array.isArray(s.entries))?s.entries.length:0;}
 return n;}
function keepMark(){
 try{ var o=JSON.parse(localStorage.getItem(KEEP_KEY)||'null');
  return (o&&typeof o==='object'&&typeof o.t==='number')?o:null; }catch(e){ return null; }}
function keepSaid(){ try{ return !!devGet('keepSaid'); }catch(e){ return false; }}

/* AT BOOT, a store that holds no profile with a marker over it. A store that
   could not be read, or that holds records this version refused, is not
   empty: the engine has its own words for both (storeUnread, storeRefused),
   and they are said by the boot step in ui/ui.js. */
function keepLost(){
 try{
  if(PROFILES.length||keepSignedIn())return false;
  if(typeof storeUnread==='function'&&storeUnread())return false;
  if(typeof storeRefused==='function'&&storeRefused().length)return false;
  return !!keepMark();
 }catch(e){ return false; }}
/* pNew without its write. The blank is a record, so a save onto it lands and
   says so, and it reaches the disk with the person's first write and not
   before: until then the empty store and the marker are the evidence. */
function keepBlank(name){
 var p=blankProfile(name); PROFILES.push(p); CURP=p; KEEP.lost=true; return p;}
/* A first visit, written only once the copy has been looked at and only onto a store that holds no
   record: a start must never write a blank over one (copyEmpty below). */
function keepFirst(name){
 var p=blankProfile(name); PROFILES.push(p); CURP=p;
 copyThen(function(){
  var t=STORE.get(PKEY);
  if(PROFILES.indexOf(p)<0||(t!==null&&t!=='[]'))return;
  /* still the boot's write and not the person's, even when the copy answers after keepBoot */
  var armed=KEEP.armed; KEEP.armed=false;
  pPersist(); profMark(p); KEEP.armed=armed; });
 return p;}

/* AFTER EVERY WRITE THAT LANDED. Called from the bound store's set in
   ui/ui.js once localStorage.setItem has returned for the record key, so a
   write that threw never gets here. It must never throw back into pPersist:
   a throw there would turn a save that landed into one reported as failed. */
function keepWrote(){
 try{
  if(!KEEP.armed||keepSignedIn())return;
  var n=keepStories();
  try{
   if(PROFILES.length)localStorage.setItem(KEEP_KEY,JSON.stringify({t:Date.now(), n:n, p:PROFILES.length}));
   else localStorage.removeItem(KEEP_KEY);
  }catch(e){}
  if(n>KEEP.n)KEEP.rose=true;
  KEEP.n=n;
  if(!KEEP.asked){ KEEP.asked=true; keepAsk(); }
  keepCheck();
 }catch(e){}}
/* once a session, never waited on. A browser with no persist is 'none'; a
   refusal, a rejection and a throw are all 'no', and none of them is an
   error the person needs to hear about. */
function keepAsk(){
 if(KEEP.persist==='yes')return;
 var sm=null; try{ sm=navigator.storage; }catch(e){}
 if(!sm||typeof sm.persist!=='function'){ KEEP.persist='none'; return; }
 KEEP.persist='asking';
 try{
  sm.persist().then(function(y){ KEEP.persist=y?'yes':'no'; keepCheck(); },
   function(){ KEEP.persist='no'; keepCheck(); });
 }catch(e){ KEEP.persist='no'; }}
/* the record is at risk and the person has written something that matters */
function keepAtRisk(){
 return (KEEP.persist==='no'||KEEP.persist==='none')&&KEEP.n>=1&&!keepSignedIn();}
/* the once line, at the save that raised the story count */
function keepCheck(){
 if(KEEP.line||keepSaid()||!keepAtRisk())return;
 var due=false; try{ due=!!devGet('keepDue'); }catch(e){}
 if(!KEEP.rose&&!due)return;
 /* NOT ON SeaQ'S PAGE, and not counted as said there. It is owed, kept past a
    reload, and said on the first other page (keepPlace). Account says it for
    somebody who never leaves SeaQ (keepNoteHtml) */
 if(keepOnSeaq()){ if(!due)try{ devSet('keepDue',1); }catch(e){} return; }
 try{ devSet('keepSaid',Date.now()); }catch(e){}
 keepShow('save');}
/* SeaQ's page holds nothing but the circle, the secret panels and the buttons,
   the owner's word, and this line stood under its top bar. The Journal is the
   same tab in Full and is not that page (sxStory, ui/secret.js) */
function keepOnSeaq(){return typeof S!=='undefined'&&typeof sxStory==='function'&&sxStory();}
/* asked by every render: a line that is up stays off SeaQ's page, and one that
   is owed is raised on the page just opened */
function keepPlace(){
 if(!KEEP.line)return keepCheck();
 var el=document.getElementById('keepline'); if(el)el.hidden=keepOnSeaq();}

/* THE LAST STEP OF THE BOOT, in ui/ui.js. From here on a write is the
   person's. What the browser already grants is read, never asked: persisted()
   shows no prompt. */
function keepBoot(){
 KEEP.n=keepStories(); KEEP.armed=true;
 try{
  var sm=navigator.storage;
  if(!sm||typeof sm.persist!=='function')KEEP.persist='none';
  else if(typeof sm.persisted==='function')
   sm.persisted().then(function(y){ if(KEEP.persist==='unknown')KEEP.persist=y?'yes':'no'; },function(){});
 }catch(e){ KEEP.persist='none'; }
 if(!KEEP.lost)return;
 /* SAID WHERE IT CAN BE SEEN, the way recordLinkSay says a linked record:
    after the boot sheet lifts, and on the door's own message line while the
    door stands, because the door covers everything behind it. The line with
    the import holds behind the door until the person comes through. */
 afterBoot(function(){
  keepShow('lost');
  if(typeof LOGIN!=='undefined'&&LOGIN.open&&typeof loginSay==='function')loginSay(KEEP_SAY_LOST,'',true);});}

/* A RESTORE LANDED, from any host of the import (recordImportWire). The loss
   is answered, so its line goes and the account area stops saying it. */
function keepLanded(){
 if(!KEEP.lost)return;
 KEEP.lost=false;
 if(KEEP.line==='lost')keepHide();}

/* THE FILE. pExport is the record as the importer reads it. A worked example
   is not the person's to save, and the refusal is the house's own line for
   that crossing. Sent is said only after the file exists and the browser has
   been handed it; anything that throws on the way says it was not made. */
function keepDay(){
 var d=new Date(), p=function(x){ return (x<10?'0':'')+x; };
 return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());}
function keepFile(){
 if(!CURP||PROFILES.indexOf(CURP)<0){ status('Nothing saved on a worked example.','fail'); return false; }
 var nm='atuned-record-'+keepDay()+'.json', url=null;
 try{
  var txt=pExport();
  if(!txt||txt==='null')throw new Error('empty');
  var blob=new Blob([txt],{type:'application/json'});
  if(!blob.size)throw new Error('empty');
  url=URL.createObjectURL(blob);
  var a=document.createElement('a');
  a.href=url; a.download=nm; a.style.display='none';
  document.body.appendChild(a); a.click(); a.remove();
 }catch(e){
  if(url){ try{ URL.revokeObjectURL(url); }catch(e2){} }
  status('Could not make the file. Nothing was saved.','fail');
  return false; }
 /* the address has to outlive the start of the download */
 setTimeout(function(){ try{ URL.revokeObjectURL(url); }catch(e){} },60000);
 status('Sent to your downloads as '+nm+'.','ok');
 if(KEEP.line==='save')keepHide();
 return true;}

/* THE LINE. One at a time, under the top bar and in the page's own flow since
   22 December (the owner: nothing pops up at the bottom). It covers nothing
   because it floats over nothing. It holds until it is dismissed or answered.
   The words are a polite live region. A rule below keeps it out of the way of
   #srcsafe. */
function keepCss(){
 if(document.getElementById('keep-css'))return;
 var st=document.createElement('style'); st.id='keep-css';
 st.textContent=[
  '.keepline{flex:0 0 auto;align-self:center;box-sizing:border-box;max-width:min(620px,100%);',
  ' display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:8px 4px 4px 16px;',
  ' border-radius:var(--r);background:var(--panel);color:var(--ink);border:1px solid var(--edge-2)}',
  '.keepline[hidden]{display:none}',
  '.keep-t{flex:1 1 280px;min-width:0;margin:0;padding:4px 0;font-family:var(--sans);font-size:16px;',
  ' line-height:1.45;color:var(--ink)}',
  '.keep-a{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-left:auto}',
  '.keepline .sh-impmsg{flex:1 1 100%;margin:0 12px 6px 0}',
  '.sh-imp .keep-n{margin:0 0 10px;color:var(--ink)}',
  '.sh-imp .keep-n+.sh-act{margin:0 0 14px}',
  'html:has(#srcsafe) #keepline{display:none}'].join('\n');
 document.head.appendChild(st);}
function keepEl(){
 var el=document.getElementById('keepline'); if(el)return el;
 if(!document.body)return null;
 keepCss();
 el=document.createElement('div'); el.id='keepline'; el.className='keepline'; el.hidden=true;
 el.innerHTML='<p class="keep-t" id="keeplinet" role="status" aria-live="polite"></p>'
  +'<div class="keep-a" id="keeplinea"></div>';
 var top=document.querySelector('.app>.top');
 if(top)top.parentNode.insertBefore(el,top.nextSibling); else document.body.appendChild(el);
 return el;}
function keepShow(kind){
 var el=keepEl(); if(!el)return;
 var lost=(kind==='lost'), t=$('keeplinet'), a=$('keeplinea');
 KEEP.line=kind;
 /* the import's message slot rides under the words, so a refused file says
    why in the place the person just pressed */
 var old=$('kpimpmsg'); if(old)old.remove();
 a.innerHTML=(lost
   ?'<button type="button" class="btn" id="kpimpf">Choose a file</button>'
    +'<input type="file" id="kpimpfile" accept="application/json,.json" hidden>'
   :'<button type="button" class="btn" id="keepsave">Save as a file</button>')
  +'<button type="button" class="msg-b" id="keepx">Dismiss</button>';
 if(lost){ var m=document.createElement('p'); m.id='kpimpmsg'; m.className='sh-p sh-impmsg'; el.appendChild(m); }
 el.hidden=keepOnSeaq();
 t.textContent=lost?KEEP_SAY_LOST:KEEP_SAY_SAVE;
 /* the one importer, under this line's own ids, so a restore here is the
    same boundary and the same failure words as the account area's */
 if(lost)recordImportWire('kp');
 else { var b=$('keepsave'); if(b)b.onclick=keepFile; }
 var x=$('keepx'); if(x)x.onclick=keepHide;}
function keepHide(){
 var el=document.getElementById('keepline'); if(!el)return;
 var had=el.contains(document.activeElement);
 el.hidden=true; KEEP.line=null;
 var t=$('keeplinet'), a=$('keeplinea'), m=$('kpimpmsg');
 if(t)t.textContent=''; if(a)a.innerHTML=''; if(m)m.remove();
 if(had&&document.body)document.body.focus();}

/* THE ACCOUNT AREA'S HALF, drawn inside recordImportHtml so it sits beside
   the import and just above Export and delete. p is the host's id prefix. */
function keepNoteHtml(p){
 if(KEEP.lost){ keepCss(); return '<p class="sh-p keep-n" id="'+p+'keeplost">'+esc(KEEP_SAY_LOST)+'</p>'; }
 if(!keepAtRisk())return '';
 keepCss();
 return '<p class="sh-p keep-n" id="'+p+'keepnote">'+esc(KEEP_SAY_SAVE)+'</p>'
  +'<div class="sh-act"><button class="btn" type="button" id="'+p+'keepsave">Save as a file</button></div>';}

/* A STORY SAID TO BE KEPT, AND A BROWSER THAT DIES A SECOND LATER, 26 December.
   localStorage.setItem returns before the disk has anything: Chromium holds the
   write for a few seconds. A reload, a closed tab and a crashed tab all kept
   it, 50 tries each. The whole browser killed within a second of "kept" (the
   app crashing, the phone ending it, the power going) lost it 8 times in 8.

   So each write of the record also goes to IndexedDB with a forced write to
   disk, which the same kill did not lose, under a stamp that is kept beside the
   record. At boot the copy is used in one case only: the store still has its
   stamp and the copy is newer, which is a store that lost writes. A store that
   was cleared has no stamp, so nothing a person cleared ever comes back. A
   delete is a write like any other, so the copy holds the deletion too.

   The one case it does not cover: the first few seconds of a browser's very
   first visit, before the stamp itself has reached the disk. A crash there
   looks exactly like a first visit, and it is treated as one.

   AND A START THAT SEES NOTHING IS NOT ALWAYS A CLEARED STORE, 27 December. A
   page opened from a file can start with the whole store reading empty while the
   record is still there, or with the record gone from the store and still in the
   copy (measured on a bare page, reload and new tab alike, never over http). The
   boot read that as a first visit, deleted the copy and wrote a blank profile
   over the record. So an empty start now writes nothing until the copy has been
   read. A copy with a record is put back and the page started
   again; if that start is not given the store either, the record is put into
   the page as it stands. A store a person cleared under an open page is marked as that page
   leaves, and its copy goes as before; clearing site data takes the copy too.

   AND THE LISTS BESIDE THE RECORD, the same day. The record came back and its
   release receipts did not, and worse, a finished run's journal could be left
   behind by the same lost write and be settled a second time. So the copy is
   one snapshot of everything here that a person owns, taken in one read and put
   back all together or not at all. It holds only what the store holds at that
   moment, so a deleted profile leaves nothing in it.

   NOT IN IT, each on purpose: drafts not yet sent (nothing said they were
   kept), where a person was looking, flags that only stop a thing being said
   twice, the daily reading (asked for again), voice clips and the talk log
   (made again, or a debugging aid), the old keys already moved onto the record,
   and sign in (the server holds that).

   The copy is a second chance and never the save: every failure here is let
   pass, because the save it shadows has already been judged by pPersist. */
var COPY_STAMP=PKEY+'.stamp', COPY={was:0, mine:[], held:true, next:false, db:null, after:[], had:false};
var COPY_GONE=PKEY+'.cleared', COPY_TRY='source.copy.tried';
var COPY_KEYS=[PKEY, PKEY+'.receipts', PKEY+'.threads', PKEY+'.firsttests', PKEY+'.device', 'source.outbox',
 'atuned-ritual-active', 'atuned-ritual-more', 'atuned-ritual-sched', 'atuned-affirm-kept', 'atuned-avatar-side'];
/* one key to a profile: the picks waiting for a release, and the run in progress */
var COPY_PRE=['source.picks.', 'source.relrun.'];
function copyHas(k){return COPY_KEYS.indexOf(k)>=0||COPY_PRE.some(function(p){return k.indexOf(p)===0;});}
function copyAll(){
 var o={};
 for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i); if(copyHas(k))o[k]=localStorage.getItem(k);}
 return o;}
function copyNow(){ try{ return +localStorage.getItem(COPY_STAMP)||0; }catch(e){ return 0; }}
function copyOpen(){
 if(!COPY.db)COPY.db=new Promise(function(res,rej){
  var o=indexedDB.open('source.copy',1);
  o.onupgradeneeded=function(){o.result.createObjectStore('r');};
  o.onsuccess=function(){res(o.result);}; o.onerror=function(){rej(o.error);}; });
 return COPY.db;}
/* one forced write for each turn that saved. It never waits for the one before it: a page that
   reloads while that one is still going to disk would take the newer snapshot with it */
function copySend(){
 if(COPY.held||!COPY.next)return;
 COPY.next=false;
 try{ copyOpen().then(function(db){
   var x={t:copyNow(), kv:copyAll()};
   var t=db.transaction('r','readwrite',{durability:'strict'});
   t.objectStore('r').put(x,'rec');
   /* asked now: left to commit itself, it waits on this page to hear the put landed, and a reload
      comes first */
   if(t.commit)t.commit(); }).catch(function(){}); }
 catch(e){}}
/* a key was written or removed. The snapshot is taken after the press that wrote it has finished,
   so the record and the receipt written together land in the copy together. */
function copyPut(k){
 if(!copyHas(k))return;
 /* a start that saw nothing does not stamp until the copy has been read */
 if(COPY.held&&!COPY.was)return;
 try{ var t=Math.max(Date.now(),copyNow()+1); localStorage.setItem(COPY_STAMP,String(t));
  COPY.mine.push(t); if(COPY.mine.length>50)COPY.mine.shift();
  COPY.next=true; Promise.resolve().then(copySend); }catch(e){}}
/* work that waits for the copy to have been looked at */
function copyThen(fn){ if(COPY.held)COPY.after.push(fn); else fn(); }
function copyGo(){
 COPY.held=false; COPY.had=true;
 COPY.after.splice(0).forEach(function(fn){ try{ fn(); }catch(e){} });
 copySend();}
/* writes the copy over the store; false when it did not all go in */
function copyPour(x){
 var k;
 try{
  for(k in copyAll())if(!(k in x.kv))localStorage.removeItem(k);
  for(k in x.kv)localStorage.setItem(k,x.kv[k]);
  localStorage.setItem(COPY_STAMP,String(x.t)); }
 /* half put back is left held: the whole copy stays on the disk for the next start */
 catch(e){ return false; }
 return true; }
function copyRestore(x){
 if(!copyPour(x))return;
 /* nothing this page still holds in memory may be written over what was just put back */
 STORE.set=STORE.remove=function(){}; location.reload(); }
/* the store reads empty: a first visit, a cleared store, or a page that was not given it */
function copyEmpty(){
 var tried=window.name===COPY_TRY;
 var gone=!!localStorage.getItem(COPY_GONE);
 var fresh=function(db){
  window.name='';
  localStorage.removeItem(COPY_GONE); localStorage.setItem(COPY_STAMP,String(Date.now()));
  /* the old copy goes, so nothing cleared stays on the disk */
  if(db)db.transaction('r','readwrite').objectStore('r').delete('rec');
  copyGo(); };
 copyOpen().then(function(db){
  var q=db.transaction('r').objectStore('r').get('rec');
  q.onerror=function(){fresh(null);};
  q.onsuccess=function(){
   var x=q.result;
   if(gone||!x||!x.kv||!x.kv[PKEY])return fresh(db);
   if(!tried){ window.name=COPY_TRY; return copyRestore(x); }
   /* put back once and still not given it: no more starts. The record goes into this page, and
      each save from here reaches the copy */
   window.name='';
   if(!copyPour(x))return;
   storedRecord(); render(); copyGo(); };
 }).catch(function(){fresh(null);}); }
/* runs before the boot reads or writes anything. Writes wait until the copy has been looked at, so a
   boot write over a store that lost something cannot replace the copy that still has it. */
function copyBoot(){
 try{
  COPY.was=copyNow();
  if(typeof addEventListener==='function')addEventListener('pagehide',function(){
   try{ if((COPY.was||COPY.had)&&!localStorage.getItem(COPY_STAMP))localStorage.setItem(COPY_GONE,'1'); }catch(e){} });
  if(!COPY.was)return copyEmpty();
  if(window.name===COPY_TRY)window.name='';
  copyOpen().then(function(db){
   var q=db.transaction('r').objectStore('r').get('rec');
   q.onerror=copyGo;
   q.onsuccess=function(){
    var x=q.result, now=copyNow();
    /* a stamp this page did not write is another tab, alive and saving: leave it alone */
    if(!x||!x.kv||!(x.t>COPY.was)||(now!==COPY.was&&COPY.mine.indexOf(now)<0))return copyGo();
    copyRestore(x); };
  }).catch(copyGo);
 }catch(e){ copyGo(); }}
