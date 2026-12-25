/* THE FORMULA'S THREE PARTS, ONE FRONT DOOR. 25 December, FORMULA-PLAN.
   node tests/formula.js, from the repo root, after BUILD-engine.sh. Headless.

   The score stays the 21 laws. formulaRead says why it is not 100, as three
   shares that add to 100: getting through (EX), held in the body (CQ less EX)
   and not built yet (100 less CQ). Before this, the only surface that printed
   Expression was one line after a release, and a person with every law at 10
   and a heavy body was told almost nothing is held.

   AND TWO THINGS THAT ARE NOT ONE. Rituals kept against rituals said is kept
   word. Intention is who the person says they want to become (his ruling,
   25 December), and it is null when nothing was said, never 0. */
const E=require(require('path').resolve(process.env.ENGINE||'engine.js'));
const {S,CHARGES,SINAMES,compute,buildSoul,blankProfile,loadProfile}=E;
let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c){P++}else{F++;console.log('  FAIL  '+m)}};
const formulaRead=E.formulaRead;
if(typeof formulaRead!=='function'){console.log('  FAIL  the engine does not export formulaRead');process.exit(1);}

let REC=null;
const load=p=>{REC=p;loadProfile(p);};
/* a field set outright: charge and opposite per axis, a value per law, every
   law answered. The same seated person every quoted figure is read from, one
   domain and two archetypes. */
function field(held,opp,law){
 S.doms=[0];S.arcs=[0,1];S.roots=[];buildSoul();
 CHARGES.forEach(c=>{S.charge[c]=typeof held==='function'?held(c):held;S.replace[c]=typeof opp==='function'?opp(c):opp;});
 /* on the record too: a law is answered when the record says so, and a field
    with no record of it reads as a stranger once nothing is held */
 SINAMES.forEach(l=>{S.law[l]=typeof law==='function'?law(l):law;E.LAW_UNSET[l]=false;
  if(REC)REC.laws[l]=S.law[l];});
 Object.keys(E.VERPMIX).forEach(k=>E.VERPMIX[k]=0);
 Object.keys(E.LEANMIX).forEach(k=>E.LEANMIX[k]=0);}
const parts=['expressed','held','notBuilt'];
const figs=['score'].concat(parts);
const day=(n,now)=>new Date(now-n*86400000).toISOString();
/* rituals said and kept, inside the seven days intentionRead reads */
const week=(name,said,did,now)=>{const p=blankProfile(name);
 for(let d=1;d<=said;d++)p.rituals.push({t:day(d,now),min:5,steps:['a'],done:d<=did});
 return p;};

g('the three parts add to 100, and a release never moves them the wrong way');
{
 let x=12345; const rnd=()=>{x=(x*1103515245+12345)%2147483648; return x/2147483648;};
 load(blankProfile('random fields'));
 const N=10000; let off=0, neg=0, down=0, up=0, rose=0, worst=0;
 for(let t=0;t<N;t++){
  field(()=>rnd()*10,()=>rnd()*6,()=>Math.round(rnd()*10));
  REC.work={};
  const a=formulaRead(compute());
  const sum=a.expressed+a.held+a.notBuilt;
  worst=Math.max(worst,Math.abs(sum-100)); if(Math.abs(sum-100)>1e-9)off++;
  if(parts.some(k=>a[k]<0))neg++;
  /* the release a person presses: the queue, the write at each address, and
     the lift at its seat, the same three calls engine/exdepth.js replays */
  const q=E.relQueueOf(8), w0=q.map(n=>n.sq*10);
  q.forEach((n,i)=>E.relWrite(q,n,w0[i]));
  E.releaseWork(REC,q.map(n=>n.i+':Llimit:0'));
  const b=formulaRead(compute());
  if(b.expressed<a.expressed-1e-9)down++; else if(b.expressed>a.expressed+1e-9)rose++;
  if(b.held>a.held+1e-9)up++;}
 ok(off===0,'expressed, held and notBuilt add to 100 on every field, worst off by '+worst);
 ok(neg===0,'and no part is below 0, '+neg+' fields');
 ok(rose>0,'the sweep sees releases move expression, '+rose+' rises');
 ok(down===0,'a release never lowers what gets through, '+down+' falls');
 ok(up===0,'and never raises what is held, '+up+' rises');
}

g('a stranger is unread, not a person at zero');
{
 load(blankProfile('nothing'));
 const a=formulaRead(compute());
 ok(a.ready===false,'a blank profile is not ready');
 const set=figs.concat(['kept','reach','law','place','cause','becoming']).filter(k=>a[k]!==null);
 ok(!set.length,'and every figure, law, place, cause and becoming is null, not 0: '+JSON.stringify(set));
}

g('the seated person, and the two ends');
{
 load(blankProfile('seated'));
 const at=(c,l)=>{field(c,0,l);return formulaRead(compute());};
 const one=v=>v.toFixed(1);
 const m=at(5,5);
 ok(m.ready===true,'answered and carrying is ready');
 ok(one(m.expressed)==='47.6'&&one(m.held)==='2.4'&&one(m.notBuilt)==='50.0'&&one(m.score)==='50.0',
  'laws 5 charge 5 reads 47.6, 2.4, 50.0, got '+[m.expressed,m.held,m.notBuilt].map(one).join(', '));
 ok(m.cause==='laws','the larger part off 100 is the laws, got '+m.cause);
 const h=at(10,10);
 ok(one(h.expressed)==='79.4'&&one(h.held)==='20.6'&&one(h.notBuilt)==='0.0',
  'laws 10 charge 10 reads 79.4, 20.6, 0, got '+[h.expressed,h.held,h.notBuilt].map(one).join(', '));
 ok(h.cause==='held','and there the larger part is what the body holds, got '+h.cause);
 const c=at(0,10);
 ok(one(c.expressed)==='100.0'&&one(c.held)==='0.0'&&one(c.notBuilt)==='0.0',
  'every law at 10 and no charge is 100, 0, 0, got '+JSON.stringify(parts.map(k=>c[k])));
 ok(c.cause==='laws','a tie reads as the laws, got '+c.cause);
 ok(c.place===null,'nothing carried has no place');
}

g('the lowest law and the heaviest place, as the engine names them');
{
 load(blankProfile('named'));
 field(5,0,l=>l===SINAMES[3]?2:8);
 const r=compute(), a=formulaRead(r);
 ok(a.law&&a.law.nm===SINAMES[3]&&Math.abs(a.law.gap-(10-E.lawNow(SINAMES[3])))<1e-12,
  'the lowest answered law and its distance from 10, got '+JSON.stringify(a.law));
 const top=r.heaviest, pl=a.place||{};
 ok(!!top&&pl.i===top.i&&pl.k===top.k&&pl.n===top.n&&pl.b===top.b&&pl.sq===top.sq
  &&Object.keys(pl).join()==='i,k,n,b,sq','the heaviest address, passed through, got '+JSON.stringify(a.place));
}

g('kept word: rituals said and kept');
{
 const now=Date.now();
 load(blankProfile('never said')); field(8,0,6);
 const n=formulaRead(compute(now),now);
 ok(n.kept===null&&n.reach===null,'nothing said reads null and never 0, got '+JSON.stringify([n.kept,n.reach]));
 load(week('said, not done',3,0,now)); field(8,0,6);
 const b=formulaRead(compute(now),now);
 ok(JSON.stringify(b.kept)==='{"said":3,"did":0}','said 3, did 0, got '+JSON.stringify(b.kept));
 ok(typeof b.reach==='number'&&b.reach>0&&b.reach<=b.held+1e-9,
  'reach is what all of them kept would give back, inside held, got '+b.reach+' of '+b.held);
 load(week('said and did',3,3,now)); field(8,0,6);
 const k=formulaRead(compute(now),now);
 ok(Math.abs(k.reach)<1e-9,'all kept leaves nothing to reach, got '+k.reach);
 ok(Math.abs((b.expressed+b.reach)-k.expressed)<1e-9,'and reach is exactly the difference keeping them makes');
}

g('intention: who the person says they want to become, and nothing else');
{
 const now=Date.now();
 const p=week('kept every ritual, said no becoming',3,3,now); load(p); field(5,0,5);
 ok(formulaRead(compute(now),now).becoming===null,'rituals kept is not an intention: nothing said reads null');
 p.avatar.name='  The calm one ';
 ok(formulaRead(compute(now),now).becoming==='The calm one','a name kept on the avatar is the statement');
 p.avatar.description='Someone who says it and does it';
 ok(formulaRead(compute(now),now).becoming==='Someone who says it and does it','and the sentence comes before the name, as the avatar page prints it');
 const with_=compute(now); p.avatar.name=''; p.avatar.description='   ';
 ok(formulaRead(compute(now),now).becoming===null,'blank words are nothing said');
 ok(['CQ','EX','PULL'].every(k=>Object.is(with_[k],compute(now)[k])),'and a statement moves no number');
}

g('the moment is handed in, and reading changes nothing');
{
 const now=Date.now();
 const p=week('two readings',4,2,now); load(p); field(7,1,6);
 const a=formulaRead(compute(now),now), b=formulaRead(compute(now),now);
 ok(JSON.stringify(a)===JSON.stringify(b),'the same moment twice gives the same reading');
 ok(JSON.stringify(formulaRead(null,now))===JSON.stringify(a),'and with no reading handed in it takes its own at that moment');
 const late=compute(now+30*86400000);
 ok(late.said===0&&compute(now).said===4,'compute reads the week ending at the moment it is given, got '+late.said);
 ok(E.exCeiling(now+30*86400000)<E.exCeiling(now),'and so does exCeiling');
 const r=compute(now);
 ok(r.INTENT===0.5&&r.said===4&&r.did===2,'compute returns INTENT, said and did, got '+JSON.stringify([r.INTENT,r.said,r.did]));
 const s0=JSON.stringify(S), p0=JSON.stringify(p);
 formulaRead(r,now);
 ok(JSON.stringify(S)===s0&&JSON.stringify(p)===p0,'formulaRead leaves the field and the profile as they were');
 load(blankProfile('no rituals')); field(7,1,6);
 const x=compute(), y=compute(Date.now());
 ok(['CQ','EX','PULL','INTENT'].every(k=>Object.is(x[k],y[k])),
  'with no rituals, compute() and compute(Date.now()) agree to the bit');
}

console.log('\n'+P+' passed, '+F+' failed');
process.exit(F?1:0);
