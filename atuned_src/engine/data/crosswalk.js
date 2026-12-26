/* ============================================================
   THE CROSSWALK, Compass and Achievements, Phase 0 (board task ca-00),
   6 December.

   WHY THIS EXISTS. Three tables each name a thing a person can work toward,
   and until tonight nothing said which of them was the same thing under two
   names. The Compass climb draws stations off POLE_UNLOCK and LAW_TEACHER
   (engine/data/compass.js) and keeps a three part seal per teacher. The
   Ritual page offers challenges off SABDEF (engine/data/kb.js) and CHALLENGE
   (engine/data/affirm.js) and marks their days on the record through
   ritChalMark. The marks ladder awards MARKS (engine/ladder.js). The V3
   handoff counted these from its own documents and its numbers were not the
   code's: it knew three mark families where MARKS carries four. So every
   row here is read off the live table at call time and nothing is typed.
   A count anybody wants is the length of what xwRows returns, on the build
   in hand.

   ONE LABEL PER ROW, and the label is the whole decision:
     challenge      an earnable target with five levels of done days, one id
                    on the record (ch:<src>:<key>, the row ritChalMark writes)
     legacy mark    a mark that keeps its old rule, never a challenge: every
                    MARKS row, and each turn's seal on the climb, which closes
                    when every teacher on that turn is sealed
     alias          another name for a challenge that is already a row here,
                    with of naming it. AW and BO are the perception and light
                    axes read a second time (BECOMING_SAME), and a law is
                    affirmed at its teacher's station (LAW_TEACHER), so it is
                    part of that challenge and never a second one
     research only  material that may be read and is never earned. The
                    handoff's registry records (Inferno, shadow, teacher
                    opposite) sat on two branches of this repository that
                    were never merged, each marked not runtime and
                    unapproved, and this label had no row. The owner
                    approved them as canon on 11 December, on the shadow
                    figure question. They are on main now under
                    docs/data/compass/ (the shadow figure registry, the
                    teacher opposites registry, the Inferno wiring overlay
                    and the realm-to-law file), each with its approval
                    and every marker it flipped recorded at its top, and
                    XW_CANON (engine/data/xwcanon.js, written by
                    tools/shadow-canon.js) carries them as rows here. They
                    are still never targets: approval made them canon, not
                    challenges, and achievementsRead reads only challenge
                    and legacy mark rows. Read the record counts off those
                    files or off xwRows, not off this comment.

   The ids are identity, like TAB integers: a challenge's id is the key its
   done days sit under on the record, so a renamed teacher keeps its id and
   a reordered table moves nothing.

   Data, and pure. Every function reads its tables when called, never at
   load, because MARKS is defined by engine/ladder.js, which loads after the
   data. Host free like everything under engine/.
   ============================================================ */
var XW_LABELS=['challenge','legacy mark','alias','research only'];
/* append only. The approved registries, with the fields every research only
   row shares filled here once rather than written 300 times into the data
   file: no seat, no recipe, no gate a person can pass, and src as the path
   of the file the row came from. */
var XW_RESEARCH=(typeof XW_CANON!=='undefined'?XW_CANON:[]).map(function(r){
 return Object.assign({seat:null, recipe:null, gate:{kind:'none'}, status:'approved'}, r,
  {src:(typeof XW_CANON_SRC!=='undefined'&&XW_CANON_SRC[r.src])||r.src});});
/* the challenge id a source key takes on the record. One spelling, used by
   the Ritual page's tiles (ritChallenge, ui/ritcal.js) and by this table, so
   a saboteur's key with a space in it is the same id on both. */
function xwSabId(key){return 'ch:sab:'+String(key).replace(/\s+/g,'_');}
function xwFetterId(f){return 'ch:cf:'+f;}
function xwStationId(k){return 'ch:st:'+k;}
/* the climb's stations are every key POLE_UNLOCK opens, less the two that
   are an axis read twice. BECOMING_SAME names those two, so the climb and
   the recipes agree on which they are. */
function xwStationKeys(){
 var same=(typeof BECOMING_SAME==='object'&&BECOMING_SAME)||{};
 return Object.keys(POLE_UNLOCK).filter(function(k){return !same[k];});}
function xwRecipeIds(k){
 var R=(typeof recipeOf==='function')?recipeOf(k):null;
 return R?R.rituals.map(function(x){return x.id;}):null;}
function xwRows(){
 var out=[], same=(typeof BECOMING_SAME==='object'&&BECOMING_SAME)||{};
 xwStationKeys().forEach(function(k){
  out.push({id:xwStationId(k), label:'challenge', kind:'station', nm:climbNameOf(k),
   seat:compassClimbSeat(k), recipe:xwRecipeIds(k), gate:{kind:'cq', at:POLE_UNLOCK[k]},
   src:'POLE_UNLOCK.'+k});});
 Object.keys(same).forEach(function(k){
  if(!Object.prototype.hasOwnProperty.call(POLE_UNLOCK,k))return;
  out.push({id:'st:'+k, label:'alias', kind:'station', of:xwStationId(same[k]), nm:climbNameOf(k),
   seat:compassClimbSeat(k), recipe:xwRecipeIds(k), gate:{kind:'cq', at:POLE_UNLOCK[k]},
   src:'BECOMING_SAME.'+k});});
 SI.forEach(function(s){
  var t=LAW_TEACHER[s.nm]; if(!t)return;
  var bd=compassBandOf(s.b);
  out.push({id:'law:'+s.nm, label:'alias', kind:'law', of:xwStationId(t), nm:s.nm, seat:s.b,
   recipe:xwRecipeIds(t), gate:{kind:'cq', at:bd?bd.lo:null}, src:'LAW_TEACHER.'+s.nm});});
 BANDS.forEach(function(b){
  var bd=compassBandOf(b), last=BANDS.indexOf(b)===BANDS.length-1;
  var of=xwStationKeys().filter(function(k){var q=POLE_UNLOCK[k]; return q>=bd.lo&&(q<bd.hi||last);})
   .map(xwStationId);
  out.push({id:'seal:'+b, label:'legacy mark', kind:'seal', nm:b+' seal', seat:b, recipe:null,
   gate:{kind:'seal', of:of}, src:'clSvg band seal'});});
 /* the seven together, a team pick on 26 December: read off the seven seals
    above and stored nowhere, since a seal part is never taken back */
 out.push({id:'seal:all', label:'legacy mark', kind:'seal', nm:'Seven seals', seat:null, recipe:null,
  gate:{kind:'seals', of:BANDS.map(function(b){return 'seal:'+b;})}, src:'the seven band seals'});
 if(typeof SABDEF!=='undefined')Object.keys(SABDEF).forEach(function(k){
  out.push({id:xwSabId(k), label:'challenge', kind:'saboteur', nm:k, seat:null, recipe:null,
   gate:{kind:'days'}, src:'SABDEF.'+k, code:SABDEF[k].c});});
 if(typeof CHALLENGE!=='undefined')Object.keys(CHALLENGE).forEach(function(f){
  out.push({id:xwFetterId(f), label:'challenge', kind:'fetter', nm:f, seat:null, recipe:null,
   gate:{kind:'days'}, src:'CHALLENGE.'+f});});
 if(typeof MARKS!=='undefined')MARKS.forEach(function(m){
  out.push({id:'mark:'+m.k, label:'legacy mark', kind:'mark', nm:m.nm, seat:m.b, recipe:null,
   gate:{kind:'test'}, src:'MARKS.'+m.k, fam:m.fam});});
 XW_RESEARCH.forEach(function(r){out.push(Object.assign({}, r, {label:'research only'}));});
 return out;}
/* one row by id, or null */
function xwOf(id){
 if(typeof id!=='string')return null;
 var rows=xwRows();
 for(var i=0;i<rows.length;i++)if(rows[i].id===id)return rows[i];
 return null;}
/* a challenge id the XW table knows, and only a challenge */
function xwIsChallenge(id){var r=xwOf(id); return !!(r&&r.label==='challenge');}
