/* ============================================================
   THE ACT FOR A PATTERN. One door onto engine/data/acts.js, so every surface
   asks the same question the same way. Each answer is {t, src}: the act and
   the table path it was read from, or null where nothing is named. A pattern
   the engine composes (a pair of saboteurs, two hyper complexes) has no row of
   its own and takes its heaviest part's; one driven past where it helps takes
   its overshoot family's. No browser.
   ============================================================ */
function actRow(t,src){return t?{t:t,src:src}:null;}
function actOfAddr(n){var r=n&&ACT_ADDR[n.i]; return r?actRow(r.act,'ACT_ADDR.'+n.i+'.act'):null;}
function actOfChild(nm){return actRow(ACT_CHILD[nm],'ACT_CHILD.'+nm);}
function actOfMask(nm){return actRow(ACT_MASK[nm],'ACT_MASK.'+nm);}
/* a named step on the way down already carries his way back, a plain act */
function actBack(nm,kind){
 var d=DESCENT.filter(function(x){return x.nm===nm&&x.kind===kind;})[0];
 return d&&d.say?actRow(d.say.back,'DESCENT.'+nm+'.say.back'):null;}
function actOfSab(nm){
 var k=KB_KEY(nm);
 if(ACT_KEPT.indexOf(k)>=0&&SABDEF[k])return actRow(SABDEF[k].i,'SABDEF.'+k+'.i');
 return actRow(ACT_SAB[k],'ACT_SAB.'+k);}
function actOfHyper(nm){return actBack(nm,'hyper complex')||actRow(ACT_HYPER[nm],'ACT_HYPER.'+nm);}
/* o is a pattern off compute(), or {kind, nm} from a list */
function actOfPattern(o){
 if(!o||!o.nm)return null;
 var nm=String(o.nm).replace(/ overshot$/,'');
 if(o.kind==='sup'&&o.named)return actBack(o.named,'super complex');
 if(o.over&&o.hcx&&ACT_HYPER[o.hcx])return actOfHyper(o.hcx);
 var own=o.kind==='sab'?actOfSab(nm)
  :o.kind==='cx'?actRow(ACT_CX[KB_KEY(nm)],'ACT_CX.'+KB_KEY(nm))||actBack(nm,'complex')
  :o.kind==='hy'?actOfHyper(nm)
  :actBack(nm,'super complex');
 if(own)return own;
 var top=(o.parts||[]).slice().sort(function(a,b){return (b.w||0)-(a.w||0);})[0];
 return top?actOfPattern(top):null;}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{ACT_ADDR:ACT_ADDR, ACT_CHILD:ACT_CHILD, ACT_SAB:ACT_SAB, ACT_CX:ACT_CX,
 ACT_HYPER:ACT_HYPER, ACT_MASK:ACT_MASK, ACT_KEPT:ACT_KEPT, actOfAddr:actOfAddr, actOfChild:actOfChild,
 actOfMask:actOfMask, actOfSab:actOfSab, actOfHyper:actOfHyper, actOfPattern:actOfPattern});
