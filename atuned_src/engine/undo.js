
/* ============================================================
   UNDO. The largest gap in the product, named as such in the
   brief since the rebuild.

   Applying a story bakes charge into the nine axes. A release
   empties addresses and installs their opposites. A drag writes
   a value and saves it. None of it could be taken back, so the
   instrument asked a person to commit and then gave them no way
   to be wrong.

   snapshot() was not the answer. It records a derived READING,
   cq and dq and sq, which is what the record compares. You
   cannot restore a field from it because the inputs are gone.
   Undo has to capture the inputs: the nine charges, the nine
   installed opposites, the twenty one laws, the soul, and since
   25 September the releases each law has counted since it was
   answered, which is what a release lifts the laws by.

   UNLIMITED, on the owner's ruling. It was capped at twenty on
   a memory argument and the argument does not survive the
   arithmetic: one entry is nine charges, nine opposites, twenty
   one laws, their release counts and a short soul, which is
   about a kilobyte and a half written out. Ten thousand of them
   is about fifteen megabytes and nobody performs ten thousand
   irreversible acts in a session. A person who
   cannot get back to where they started has no undo, they have
   a grace period.
   ============================================================ */
const UNDO_MAX=0;                 /* 0 means no ceiling */
/* A HISTORY BELONGS TO THE RECORD IT WAS TAKEN FROM, AND ONLY THAT RECORD MAY
   TAKE IT BACK.

   One stack for the whole app was a field leak, and it is the second of this
   shape in the product. Reproduced in the full functional run: a story is
   committed with James loaded, which pushes his nine charges onto the stack,
   the commit handler then calls toYou() so the pointer moves to the person's
   own record, and the undo arrow restores James's field into S. S.who is 0 by
   then, and S.who===0 is the claim that S holds the person's own field, so
   settle() in ui/panels.js calls saveYou() and pSave() and writes it through.
   Measured at the release block of that same run, before the release had been
   touched: 53.0 of James's charge sitting in PEOPLE[0].c and in the person's
   own record, on a person who had entered nothing.

   ui/release.js already ruled how this crossing is answered: refuse it, do not
   repoint, because two attempts at repointing were each worse than the bug.
   So this does not repoint and undoApply still does not touch S.who. Switching
   record hides the arrows, because there is nothing to take back HERE, and
   switching back brings that record's history with it. That is why the stacks
   are keyed rather than cleared on a switch: clearing would spend a person's
   whole history on one glance at a worked example, and this module's own
   argument is that a person who cannot get back to where they started has a
   grace period and not an undo.

   Keyed by the record's id, not by S.who. S.who names a persona, and every one
   of the person's own records is S.who 0, so keying on it would leave two of
   their own profiles sharing one history and leaking into each other in exactly
   the same way. With no record bound at all, which is what a headless run has,
   there is one history under a key of its own. */
function undoRec(){ return (typeof CURP!=='undefined'&&CURP&&CURP.id)?CURP.id:'_'; }
var UNDO={};
function undoList(){ var k=undoRec(); return UNDO[k]||(UNDO[k]=[]); }
/* REDO. Undo without it is half a control.

   Taking a step back and then finding there is no way forward makes undo
   something a person is careful with rather than something they explore with,
   which is the opposite of what it is for. The redo stack takes whatever undo
   pops and holds it until the person either walks forward again or makes a
   new change, at which point the branch they walked away from is gone. That
   is the standard contract and it is the one people already have in their
   hands. */
var REDO={};
function redoList(){ var k=undoRec(); return REDO[k]||(REDO[k]=[]); }

/* the inputs, and nothing derived. everything else recomputes from these.
   THE RELEASE LIFT IS AN INPUT NOW. Since 25 September a release lifts the
   laws at its seat, and the count that does it lives on the record beside the
   answers (p.work, engine/compute.js LIFT_R). Undoing a release that restored
   the charge and left the count would leave CQ lifted by a release that, as far
   as the field is concerned, never ran. The history is keyed by the record, so
   the record's own work is the one taken and the one put back. */
function undoState(){
 var c={},o={},l={};
 CHARGES.forEach(function(k){c[k]=S.charge[k];o[k]=S.replace[k]||0;});
 SINAMES.forEach(function(k){l[k]=S.law[k];});
 var wk=(typeof CURP!=='undefined'&&CURP&&CURP.work)?JSON.parse(JSON.stringify(CURP.work)):null;
 /* the stated type rides with the axes it wrote, so undoing a seed puts back
    the empty field and takes the type off with it, and the card under the
    select never claims a seed the axes no longer hold. P0-5. */
 var sd=(typeof CURP!=='undefined'&&CURP)?(CURP.seed?JSON.parse(JSON.stringify(CURP.seed)):null):undefined;
 /* AND THE NAMED ADDRESS LAYER IS AN INPUT TOO. Since 26 October a story
    that names a body place adds weight at that address (S.addr, read by
    compute beside the axis charge). This entry took the nine axes and not
    the layer, so taking back a story put the axes back and left the words'
    addresses carrying: measured on a blank profile, DQ 0 before the commit,
    3.98 after, 0.204 after the undo, and 0.204 still after a reload because
    the settle saves it to the record. Copied, because the layer is written
    in place and a shared object would move with it. */
 /* AND THE RELEASE'S CREDIT IS AN INPUT, 4 December. A release writes the
    record's meter (the lines it opened in meter.unique, the dated firsts,
    relLines and truthLines) and then one history row in pSaveSnap, all after
    the undoPush in ui/release.js. This entry took the work and neither of
    those, so an undone release put the field and CQ back and left the lines
    counted, the firsts dated and the row in the history: measured headless,
    meter.unique ["1:limit","1:truth"] and one history row before the undo
    and exactly the same after it, while engine/avatar.js already told a
    person that undo restores meter.unique. The meter is copied deep because
    meterRun writes into it in place. The history is copied shallow, because a
    row is pushed whole and never written into afterwards, and copying the
    array rather than its length is what lets redo put the row back. */
 var mt=(typeof CURP!=='undefined'&&CURP)?(CURP.meter?JSON.parse(JSON.stringify(CURP.meter)):null):undefined;
 var hs=(typeof CURP!=='undefined'&&CURP&&Array.isArray(CURP.history))?CURP.history.slice():undefined;
 /* AND WHICH RELEASE RECEIPTS WERE LIVE, 4 December (engine/capture.js).
    The receipt ledger is its own key in the store, so the meter and the
    history above coming back would have left an undone release's receipt on
    the Timeline as a release that happened. The entry carries the ids that
    were live when it was taken, and undoApply marks every later one undone,
    and clears the mark on these, so redo brings the receipt back with the
    meter. Ids only: a receipt is marked, never copied or deleted. */
 var rc=(typeof CURP!=='undefined'&&CURP&&CURP.id&&typeof rcptLive==='function')?rcptLive(CURP.id):undefined;
 /* AND WHERE THE RELEASE HIT LOG STOOD, 4 December, the Release flagship
    (R3.4). Undo after a release put the field back and left the session on
    the log, so its confirmed hits still counted for a release that, as far
    as the field is concerned, never ran. The log is append only and is not
    restored: its length is noted here, and undoPop marks every session
    executed after it void (relHitVoid, engine/relhit.js), which redo
    reverses. A number and not a copy, because the log only ever grows. The
    meter, by contrast, IS restored, by the lines just above, since 4a784cab the
    same morning; the hit log is the one release record that is kept and
    marked rather than rolled back, because it is the person's own verdicts. */
 var rh=(typeof CURP!=='undefined'&&CURP&&CURP.relhit&&Array.isArray(CURP.relhit.log))?CURP.relhit.log.length:0;
 return {charge:c, replace:o, law:l, work:wk, seed:sd, meter:mt, history:hs, rcpt:rc, rh:rh,
  addr:Object.assign({},S.addr||{}),
  doms:S.doms.slice(), arcs:S.arcs.slice(), roots:S.roots.slice(),
  dom:S.dom, a1:S.a1, a2:S.a2};}

/* call BEFORE the mutation, with what the person is about to do, in their
   words, because an undo control that says "undo" and nothing else makes a
   person guess what they are about to get back. */
function undoPush(label){
 var U=undoList();
 U.push({s:undoState(), nm:label||'the last change', t:new Date().toISOString()});
 if(UNDO_MAX>0){while(U.length>UNDO_MAX)U.shift();}
 /* a new change abandons the branch that was walked away from */
 REDO[undoRec()]=[];
 return U.length;}

/* the depth of THIS record's history, which is how many steps back a person
   can actually take from where they are standing. The arrows read it and hide
   themselves on zero, so a control never offers a step it would refuse. */
function undoDepth(){return undoList().length;}
function undoPeek(){var U=undoList();return U.length?U[U.length-1].nm:null;}
function redoDepth(){return redoList().length;}
function redoPeek(){var R=redoList();return R.length?R[R.length-1].nm:null;}
/* every record's history, because this is the reset and not a switch */
function undoClear(){UNDO={};REDO={};}
/* the two ends share one restore, because a state is a state whichever
   direction it was reached from, and two copies of this would drift. */
function undoApply(s){
 CHARGES.forEach(function(k){
  S.charge[k]=(s.charge[k]!==undefined)?s.charge[k]:0;
  S.replace[k]=(s.replace[k]!==undefined)?s.replace[k]:0;});
 SINAMES.forEach(function(k){if(s.law[k]!==undefined)S.law[k]=s.law[k];});
 /* an entry taken before the lift existed carries no work and leaves it alone */
 if(s.work!=null&&typeof CURP!=='undefined'&&CURP)CURP.work=JSON.parse(JSON.stringify(s.work));
 /* and an entry taken before the seed rode with it leaves the seed alone */
 if(s.seed!==undefined&&typeof CURP!=='undefined'&&CURP)CURP.seed=s.seed?JSON.parse(JSON.stringify(s.seed)):null;
 /* the meter and the history the same way: an entry taken before they rode
    with it leaves them alone. A null meter is restored as null only if the
    record had none, which schema.js fills on the next load. */
 if(s.meter!==undefined&&typeof CURP!=='undefined'&&CURP)CURP.meter=s.meter?JSON.parse(JSON.stringify(s.meter)):s.meter;
 if(Array.isArray(s.history)&&typeof CURP!=='undefined'&&CURP)CURP.history=s.history.slice();
 /* the receipts the same way: an entry taken before they rode with it leaves
    the ledger alone */
 if(Array.isArray(s.rcpt)&&typeof CURP!=='undefined'&&CURP&&typeof rcptRestore==='function')rcptRestore(CURP.id,s.rcpt);
 /* and an entry taken before the address layer rode with it leaves the layer
    alone, which is what undo did for every entry until this */
 if(s.addr&&typeof s.addr==='object')S.addr=Object.assign({},s.addr);
 S.doms=s.doms.slice(); S.arcs=s.arcs.slice(); S.roots=s.roots.slice();
 S.dom=s.dom; S.a1=s.a1; S.a2=s.a2;
 buildSoul();
 /* susceptibility is a function of the soul and is written by a pass, not by
    compute, so restoring the soul without rerunning it leaves the field
    attributing stories against the wrong profile. */
 suscAll();}
/* walk forward again. Symmetrical with undoPop: it captures where it is
   standing before it moves, so undo can bring it back. */
function redoPop(){
 var R=redoList(); if(!R.length)return null;
 var e=R.pop();
 undoList().push({s:undoState(), nm:e.nm, t:e.t, voided:e.voided||[]});
 undoApply(e.s);
 return {nm:e.nm, t:e.t, unvoided:undoVoid(e.voided,false)};}
/* the sessions undo took back, and redo puts back. Each goes through the hit
   log's own writer, so a session already where it is going writes nothing,
   and a write the log refuses (it is full) is reported, never hidden. */
function undoVoid(sids,v){
 var done=[];
 if(typeof CURP==='undefined'||!CURP||typeof relHitVoid!=='function')return done;
 (sids||[]).forEach(function(sid){
  var r=relHitVoid(CURP,sid,v);
  if(r&&r.ok&&!r.noop)done.push(sid);});
 return done;}

/* restore, and return what was undone so the host can say so. A failed undo
   returns null rather than half applying: the state is replaced wholesale or
   not at all. */
function undoPop(){
 var U=undoList(); if(!U.length)return null;
 var e=U.pop();
 /* the sessions this step takes back: every one executed since the entry
    was pushed, and any a redo of this same step put back */
 var sids=[];
 if(typeof CURP!=='undefined'&&CURP&&typeof relHitSince==='function'&&e.s&&typeof e.s.rh==='number')
  sids=relHitSince(CURP,e.s.rh);
 (e.voided||[]).forEach(function(sid){if(sids.indexOf(sid)<0)sids.push(sid);});
 /* where it is standing goes onto the forward stack before it moves, under
    the name of the change being taken back, so the forward control can say
    what it will put back. */
 redoList().push({s:undoState(), nm:e.nm, t:e.t, voided:sids});
 undoApply(e.s);
 return {nm:e.nm, t:e.t, voided:undoVoid(sids,true)};}
