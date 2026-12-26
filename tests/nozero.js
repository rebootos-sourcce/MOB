/* Awareness and Vitality never reach zero from charge. Headless.
   RULED 22 December 2026, his words: "I don't think awareness should ever
   reach zero. I don't think any of us should reach zero. That means you're
   dead." This changes his 17 December ruling, where Awareness narrowed by a
   straight cut 1 - DQ/14 and read 0 for every person at DQ 14 or more (8 of
   the 16 example people). The cut is now 1/(1 + DQ/14); Vitality takes the
   same curve on its charge term (the team's pick, flagged), Will and
   Radiance keep their formulas.
   Reads PEOPLE at run time and counts nothing by hand. */
const E=require(require('path').resolve(process.env.ENGINE||'engine.js'));
const {S,CHARGES,SINAMES,PEOPLE,LAWSET,compute,buildSoul}=E;
let P=0,F=0;const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};
const lawsIn=()=>SINAMES.forEach(l=>{E.LAW_UNSET[l]=false;});
function load(p,scale){
 S.doms=[p.dom];S.arcs=[p.a1,p.a2];S.roots=[];buildSoul();
 CHARGES.forEach(c=>{S.charge[c]=Math.min(10,(p.c[c]||0)*(scale===undefined?1:scale));S.replace[c]=(p.rep&&p.rep[c])||0;});
 const LS=LAWSET[p.nm]||{_:E.LAW_DEFAULT};
 SINAMES.forEach(l=>S.law[l]=LS[l]!==undefined?LS[l]:LS._);lawsIn();
 return compute();}
const maxP={nm:'max',dom:0,a1:0,a2:1,c:{},rep:{}};CHARGES.forEach(c=>maxP.c[c]=10);
const crowd=PEOPLE.filter(p=>!p.you).concat([maxP]);
crowd.forEach(p=>{const x=load(p);
 ok(x.Y>0,p.nm+': Awareness above 0, read '+x.Y);
 ok(x.X>0,p.nm+': Vitality above 0, read '+x.X);});
/* MONOTONE IN CHARGE. The curve is what this ruling changes, so the claim is
   about the curve: while the laws term and the pattern count (It, dist) are
   the same two reads, more charge never raises Awareness or Vitality. The
   pattern count is NOT held monotone by this change and is left as it was:
   Ana at x2 charge reads dist 9.77 where x1 reads 10, because a pattern
   reclassifies past saturation, and that alone lifts Awareness 0.0464 to
   0.0471 while DQ sits still. Those steps are counted and printed, not
   hidden. */
let skipped=0,held=0;
const same=(a,b)=>a.It===b.It&&a.dist===b.dist;
crowd.forEach(p=>{let prev=null;[0,.25,.5,.75,1,1.5,2,4].forEach(k=>{const x=load(p,k);
 if(prev&&same(prev,x)){held++;
  ok(x.Y<=prev.Y+1e-12,p.nm+': Awareness does not rise as charge grows, x'+k);
  ok(x.X<=prev.X+1e-12,p.nm+': Vitality does not rise as charge grows, x'+k);}
 else if(prev)skipped++;
 prev={Y:x.Y,X:x.X,It:x.It,dist:x.dist};});});
/* a single release never lowers Awareness: take one charge down a point, same
   condition on It and dist */
let rel=0,relSkip=0;
crowd.forEach(p=>CHARGES.forEach(c=>{const a=load(p);const y0=a.Y,x0=a.X,i0=a.It,d0=a.dist;
 S.charge[c]=Math.max(0,S.charge[c]-1);const b=compute();
 if(b.It===i0&&b.dist===d0){rel++;
  ok(b.Y>=y0-1e-12,p.nm+'/'+c+': releasing one point does not lower Awareness');
  ok(b.X>=x0-1e-12,p.nm+'/'+c+': releasing one point does not lower Vitality');}
 else relSkip++;}));
ok(held>0&&rel>0,'the monotone checks ran');
console.log('  charge steps checked '+held+', skipped for a moved pattern count '+skipped+'; releases checked '+rel+', skipped '+relSkip);
console.log('nozero: '+crowd.length+' people');
console.log(P+' passed, '+F+' failed');
process.exit(F?1:0);
