/* ============================================================
   THE RELEASE RECEIPT AND THE TIMELINE'S WEEKLY VALUE. 4 December, the
   Capture module (Story, Journal, Imprints, Releases, Timeline), built from
   the Dashboard Creative TDD handoff of 3 December. Two records the handoff
   needs before any weekly screen or reflection can be honest, and neither
   existed:

   A RECEIPT, one per release that landed. The handoff's contract: "Unique
   idempotency key ... repeated requests, reloads, simultaneous tabs and
   replays must not double-charge quota, duplicate Vault entries or double-
   apply CQ changes." Until this a finished release left its trace only as
   side effects spread over the record (meter.unique, the firsts, a history
   row, the field), so nothing could say "this run happened once, at this
   moment, and moved CQ from here to here", and a later reader counting
   releases had to re-derive them from those side effects.

   WHY THE RECEIPTS ARE NOT ON THE RECORD. pPersist writes the whole profile
   list over one key. Since 4 December it folds another tab's meter into the
   one it writes (meterMerge, TWO TABS, ONE METER, engine/schema.js), so the
   spend survives a second tab; the rest of the record, the field and the
   history rows, is still the last writer's. A receipt written into that list
   would be only as safe as the field. So the ledger is its own key in the
   same bound store, the way the device setting is (DEVKEY), and every write
   reads it fresh off the store, adds one row and reads it back: any tab
   appends to what is there instead of replacing it, and nothing written over
   the profile key, by any tab or any version, can take a receipt with it.

   NOT meter.qr.runs. Quick Release keeps its own receipts inside the meter
   (qrSettle), capped at QR_RUNS_MAX, holding the line keys a run opened, so a
   retried run is never spent twice. That is the spend's ledger, and it
   stays the one qrSettle reads. This one is the history's: every release from
   every door, the ordinary walker, a rerun and Quick Release alike, never
   dropped for age, with the before and after a weekly reading needs.

   A RECEIPT CARRIES NO WORDS. The handoff: "Logs must exclude raw stories,
   voice and private content." It names the run's id, the profile's id, the
   moment, the addresses by number, the counts, CQ and DQ before and after,
   and the journal entry it was planned off by that entry's timestamp only.

   THE TIMELINE'S VALUE, one per address, once a week. The handoff: "Store one
   logical weekly checkpoint with deterministic period/timezone, idempotent
   capture and explicit missing weeks; no fabricated backfill." So the record
   carries timeline, a list of week rows. Every save that lands writes the
   current week's row from the field as it stands; a week that has closed is
   never written again, and a week nothing was saved in has no row and is
   listed as missing, never filled from its neighbours. Nothing before the
   first row exists, so nothing before it is drawn.

   THE NAME IS TIMELINE, the team's pick of 4 December, open to his
   correction: the handoff called the weekly history Vault, and Vault already
   means "what you have released" on the shipped Story page (stVaultRows,
   ui/storyui.js). One word per concept, so the new thing took the new word.

   HOST FREE. The moment and the clock offset are parameters a host may pass,
   and default to the Date the language itself carries, never a browser API.
   ============================================================ */

var RCPT_KEY=PKEY+'.receipts', RCPT_V=1;
var RCPT_ID=/^release_[A-Za-z0-9_-]{4,80}$/;
var TL_WEEK=/^(\d{4})-W(\d{2})$/;
var TL_KEYS=['w','t','tz','m','cq','dq','a'];

function capIso(s){return typeof s==='string'&&!isNaN(Date.parse(s));}
function capInt(v,lo,hi){return typeof v==='number'&&isFinite(v)&&Math.floor(v)===v&&v>=lo&&v<=hi;}

/* ---------- THE WEEK ----------
   An ISO 8601 week, Monday first, read in the person's own clock at the
   moment of the save. The offset is getTimezoneOffset's sign, minutes to add
   to local time to reach UTC, so Auckland in summer is -780. Kept on the row,
   so the week a row was written in is read back the same way after a move
   across a timezone, which is the "deterministic period/timezone" the handoff
   asks for. Week 1 holds the year's first Thursday. */
function tlOffset(t){
 var d=new Date(capIso(t)?t:Date.now()), o=d.getTimezoneOffset();
 return capInt(o,-840,840)?o:0;}
/* the local Monday at 00:00, as a UTC millisecond count in local wall time */
function tlMondayOf(t,off){
 var d=new Date(Date.parse(t)-off*60000);
 var day=d.getUTCDay()||7;
 return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())-(day-1)*DAY_MS;}
function tlKeyAt(monday){
 var th=new Date(monday+3*DAY_MS), y=th.getUTCFullYear();
 var n=1+Math.floor((th.getTime()-Date.UTC(y,0,1))/(7*DAY_MS));
 return y+'-W'+(n<10?'0':'')+n;}
function tlWeekOf(t,off){return tlKeyAt(tlMondayOf(t,off));}

/* ---------- THE WEEKLY ROW ----------
   a is the held weight of every one of the 108 somatic addresses that holds
   anything, keyed by the address's own number and stored as tenths of the 0
   to 10 scale, so 42 is 4.2. An address missing from a is at zero, which is
   a value and not an absence. The four field anchors are left out because
   they are derived from the seat means of the 108 (compute.js) and storing
   them would store a second copy of numbers already on the row. cq and dq
   are the two quotients compute() gave at the same moment, rounded the way a
   history row rounds them, and m says which arithmetic wrote them. */
function tlRowNow(t,off){
 var r=compute(), a={};
 W.forEach(function(n){var v=Math.round((n.sq||0)*10); if(v>0)a[n.i]=Math.min(100,v);});
 return {w:tlWeekOf(t,off), t:t, tz:off, m:CQ_MODEL,
  cq:Math.round(r.CQ*10)/10, dq:Math.round(r.DQ*100)/100, a:a};}
function tlSame(x,y){
 return !!x&&!!y&&x.w===y.w&&x.tz===y.tz&&x.m===y.m&&x.cq===y.cq&&x.dq===y.dq
  &&JSON.stringify(x.a)===JSON.stringify(y.a);}

/* WRITE THIS WEEK'S ROW. Called inside the save, before the store write, so
   the row and the state it describes land in the one write or neither does
   (pSave and pSaveSnap take it back on a refusal, the way pSnap takes its
   history row back). Answers what it did:
     {w, wrote:true}            a new week, or this week's values moved
     {w, same:true}             this week's row already says exactly this
     {w, refused:'closed'}      the clock reads a week before the last row's,
                                and a closed week is never rewritten
     null                       no record, or a worked example (show only)
   The row is replaced whole, never written into, so a shallow copy of the
   list is a complete copy of it. */
function tlCapture(p,now,off){
 if(!p||typeof p!=='object')return null;
 if(typeof showOnly==='function'&&showOnly(p))return null;
 var t=capIso(now)?now:new Date().toISOString();
 var o=capInt(off,-840,840)?off:tlOffset(t);
 var row=tlRowNow(t,o);
 if(!Array.isArray(p.timeline))p.timeline=[];
 var L=p.timeline, last=L[L.length-1];
 if(last&&last.w===row.w){
  if(tlSame(last,row))return {w:row.w, same:true};
  L[L.length-1]=row; return {w:row.w, wrote:true};}
 /* ISO keys sort as strings, year first and the week zero padded */
 if(last&&last.w>row.w)return {w:row.w, refused:'closed'};
 L.push(row); return {w:row.w, wrote:true};}

/* THE BOUNDARY for the list, in validateProfile's errs so one bad row refuses
   the record and pImport stays atomic. A key the row does not name is
   refused by name, the SG-09 rule, and so is a week out of order or twice. */
function tlValidate(errs,v,path){
 var out=[];
 if(!Array.isArray(v)){errs.push(path+' is not a list');return out;}
 var prev='';
 v.forEach(function(r,i){
  var at=path+'['+i+']';
  if(!r||typeof r!=='object'||Array.isArray(r)){errs.push(at+' is not a week');return;}
  var bad=Object.keys(r).filter(function(k){return TL_KEYS.indexOf(k)<0;});
  if(bad.length){errs.push(at+' may not carry '+bad.join(', '));return;}
  var m=TL_WEEK.exec(r.w);
  if(!m||+m[2]<1||+m[2]>53){errs.push(at+'.w is not a week like 2026-W49');return;}
  if(r.w<=prev){errs.push(at+'.w '+r.w+' is not after '+prev);return;}
  if(!capIso(r.t)){errs.push(at+'.t is not a date');return;}
  if(!capInt(r.tz,-840,840)){errs.push(at+'.tz is not a clock offset in minutes');return;}
  if(!capInt(r.m,0,CQ_MODEL)){errs.push(at+'.m is not 0 to '+CQ_MODEL);return;}
  if(typeof r.cq!=='number'||!isFinite(r.cq)||r.cq<0||r.cq>100){errs.push(at+'.cq is not 0 to 100');return;}
  if(typeof r.dq!=='number'||!isFinite(r.dq)||r.dq<0||r.dq>100){errs.push(at+'.dq is not 0 to 100');return;}
  if(!r.a||typeof r.a!=='object'||Array.isArray(r.a)){errs.push(at+'.a is not a set of addresses');return;}
  var a={}, ok=true;
  Object.keys(r.a).forEach(function(k){
   if(!ok)return;
   if(!BY[+k]||String(+k)!==k){errs.push(at+'.a may not carry '+k);ok=false;return;}
   if(!capInt(r.a[k],1,100)){errs.push(at+'.a.'+k+' is not 1 to 100');ok=false;return;}
   a[k]=r.a[k];});
  if(!ok)return;
  prev=r.w;
  out.push({w:r.w, t:r.t, tz:r.tz, m:r.m, cq:r.cq, dq:r.dq, a:a});});
 return out;}

/* ---------- THE RECEIPT LEDGER ---------- */
function rcptRead(){
 var txt;
 try{ txt=STORE.get(RCPT_KEY); }catch(e){ return {ok:false, why:'it could not be read'}; }
 if(txt===null||txt===undefined)return {ok:true, rows:[]};
 var o;
 try{ o=JSON.parse(txt); }catch(e){ return {ok:false, why:'it does not parse'}; }
 if(!o||typeof o!=='object'||!Array.isArray(o.rows)||o.v!==RCPT_V)
  return {ok:false, why:'it is not a receipt ledger this version reads'};
 return {ok:true, rows:o.rows};}

/* why a receipt cannot be kept, or null when it can */
/* where a release came from: the ordinary walker, a rerun of ground already
   open, or Quick Release (qrSettleRun, ui/quickrelease.js). Recorded, never
   weighed: the same release has the same effect whichever door it came in. */
var RCPT_ORIGINS=['release','rerun','quick'];
var RCPT_KEYS=['id','pid','t','origin','addr','lines','said','put','fresh','halted',
 'cq0','cq1','dq0','dq1','entry','undone'];
function rcptWhy(r){
 if(!r||typeof r!=='object'||Array.isArray(r))return 'is not a receipt';
 /* a key it does not name is refused by name, and that is what holds "a
    receipt carries no words": a caller cannot add the story to one */
 var extra=Object.keys(r).filter(function(k){return RCPT_KEYS.indexOf(k)<0;});
 if(extra.length)return 'may not carry '+extra.join(', ');
 if(typeof r.id!=='string'||!RCPT_ID.test(r.id))return 'has no run id';
 if(typeof r.pid!=='string'||!r.pid)return 'names no profile';
 if(!capIso(r.t))return 'has no date';
 if(RCPT_ORIGINS.indexOf(r.origin)<0)return 'has an origin that is not '+RCPT_ORIGINS.join(', ');
 if(!Array.isArray(r.addr)||!r.addr.length||!r.addr.every(function(i){return !!BY[i];}))
  return 'names an address that does not exist';
 var bad=['lines','said','put','fresh'].filter(function(k){return !capInt(r[k],0,1e7);});
 if(bad.length)return 'has a count that is not a whole number: '+bad.join(', ');
 if(typeof r.halted!=='boolean')return 'does not say whether it was stopped';
 var nums=['cq0','cq1','dq0','dq1'].filter(function(k){
  return r[k]!==null&&!(typeof r[k]==='number'&&isFinite(r[k]));});
 if(nums.length)return 'has a quotient that is not a number: '+nums.join(', ');
 if(r.entry!==null&&!capIso(r.entry))return 'names a journal entry that is not a date';
 if(r.undone!==undefined&&!capIso(r.undone))return 'has an undo mark that is not a date';
 return null;}

/* THE ONE WRITER. Answers {ok, dup, row} or {ok:false, err}. The id is the
   run's own (relRunId, ui/release.js), so the same run handed in twice, from
   a second call or a second tab that read it off the store, writes nothing
   the second time and says dup. A ledger that cannot be read is never
   written over: it may be the only copy of every receipt this browser holds,
   the rule pPersist keeps for an unreadable profile store. Not on a worked
   example, engine/showonly.js. */
function rcptWrite(p,r){
 if(!STORE_BOUND)return {ok:false, err:'NoStore'};
 if(!p||typeof showOnly==='function'&&showOnly(p))return {ok:false, err:'example'};
 var why=rcptWhy(r); if(why)return {ok:false, err:'the receipt '+why};
 if(r.pid!==p.id)return {ok:false, err:'the receipt names another profile'};
 var L=rcptRead(); if(!L.ok)return {ok:false, err:'UnreadableLedger'};
 for(var i=0;i<L.rows.length;i++)if(L.rows[i]&&L.rows[i].id===r.id)return {ok:true, dup:true, row:L.rows[i]};
 var row={}; Object.keys(r).forEach(function(k){row[k]=Array.isArray(r[k])?r[k].slice():r[k];});
 var rows=L.rows.concat([row]), txt=JSON.stringify({v:RCPT_V, rows:rows});
 try{
  STORE.set(RCPT_KEY,txt);
  if(STORE.get(RCPT_KEY)!==txt)return {ok:false, err:'NotKept'};
 }catch(e){ return {ok:false, err:(e&&e.name)||'error'}; }
 return {ok:true, dup:false, row:row};}

/* A FILE'S RECEIPTS, PUT ON THE LEDGER FOR THE RECORD THEY CAME WITH. 25
   December. They live beside the record (WHY, above), so a record saved to a
   file and loaded back had its stories and not one release: a story already
   released was offered for release again, and a day kept by a release read as
   away. pid is the record's id here, which is a fresh one for a second copy.
   Every row through rcptWhy, all or nothing, and one already held for that
   record is not written twice. Answers was, the ledger's text before, so
   pImport can put it back if the record itself then fails to save. */
function rcptCheck(rows,pid){
 if(!Array.isArray(rows))return ['receipts is not a list'];
 var errs=[]; rows.forEach(function(r,i){var w=rcptWhy(r)||(r.pid!==pid?'names another profile':null); if(w)errs.push('receipts['+i+'] '+w);});
 return errs.slice(0,5);}
function rcptTake(rows,pid){
 if(!STORE_BOUND)return {ok:false, err:'NoStore'};
 var L=rcptRead(), was; if(!L.ok)return {ok:false, err:'UnreadableLedger'};
 var add=[], has={}; L.rows.forEach(function(r){if(r&&r.pid===pid)has[r.id]=1;});
 rows.forEach(function(r){if(has[r.id])return; has[r.id]=1; add.push(Object.assign({},r,{pid:pid, addr:r.addr.slice()}));});
 if(!add.length)return {ok:true, put:0};
 var txt=JSON.stringify({v:RCPT_V, rows:L.rows.concat(add)});
 try{
  was=STORE.get(RCPT_KEY); STORE.set(RCPT_KEY,txt);
  if(STORE.get(RCPT_KEY)!==txt)return {ok:false, err:'NotKept'};
 }catch(e){ return {ok:false, err:(e&&e.name)||'error'}; }
 return {ok:true, put:add.length, was:was===undefined||was===null?JSON.stringify({v:RCPT_V, rows:[]}):was};}

/* a profile's receipts, oldest first. Undone receipts only when asked. */
function rcptOf(pid,withUndone){
 var L=rcptRead(); if(!L.ok)return [];
 return L.rows.filter(function(r){return r&&r.pid===pid&&(withUndone||!r.undone);});}
/* A DELETED PROFILE TAKES ITS RECEIPTS WITH IT. Records off a device mean a
   controller exists, and deletion obligations attach (CLAUDE.md); a person
   who deletes a profile is not leaving its release history behind under
   another key. Answers how many went. */
function rcptForget(pid){
 if(!STORE_BOUND||!pid)return {ok:false, err:'NoStore'};
 var L=rcptRead(); if(!L.ok)return {ok:false, err:'UnreadableLedger'};
 var rows=L.rows.filter(function(r){return !r||r.pid!==pid;});
 var gone=L.rows.length-rows.length; if(!gone)return {ok:true, gone:0};
 var txt=JSON.stringify({v:RCPT_V, rows:rows});
 try{
  STORE.set(RCPT_KEY,txt);
  if(STORE.get(RCPT_KEY)!==txt)return {ok:false, err:'NotKept'};
 }catch(e){ return {ok:false, err:(e&&e.name)||'error'}; }
 return {ok:true, gone:gone};}

/* ---------- WHAT THE TIMELINE READS ----------
   Every week from the first row to the week now, newest last, each with its
   row or missing:true, and the receipts that landed in it. A receipt belongs
   to the week its moment falls in on that week's own clock, or on the clock
   now for a week with no row. No screen reads this yet: it is what the
   Timeline screen (cap-timeline-screen) is to be built on. */
function tlWeeks(p,now,off){
 if(!p||!Array.isArray(p.timeline)||!p.timeline.length)return [];
 var t=capIso(now)?now:new Date().toISOString();
 var o=capInt(off,-840,840)?off:tlOffset(t);
 var by={}; p.timeline.forEach(function(r){by[r.w]=r;});
 var first=p.timeline[0], from=tlMondayOf(first.t,first.tz), to=tlMondayOf(t,o);
 var rc=rcptOf(p.id,false), out=[];
 for(var m=from;m<=to;m+=7*DAY_MS){
  var w=tlKeyAt(m), row=by[w]||null, z=row?row.tz:o;
  out.push({w:w, row:row, missing:!row,
   rel:rc.filter(function(r){return tlWeekOf(r.t,z)===w;})});}
 return out;}

if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{RCPT_KEY:RCPT_KEY, tlOffset:tlOffset, tlWeekOf:tlWeekOf,
  tlCapture:tlCapture, tlValidate:tlValidate, tlWeeks:tlWeeks,
  rcptRead:rcptRead, rcptWhy:rcptWhy, rcptWrite:rcptWrite, rcptOf:rcptOf, rcptForget:rcptForget, rcptCheck:rcptCheck, rcptTake:rcptTake});}
