/* EVERY PATTERN HAS AN ACT. The owner, 27 December: every fetter, saboteur,
   complex, hyper complex, super complex and mask shows the opposite behavior,
   something a person can do. This fails on any item with no act, on an act that
   is a feeling word and not a doing, and on words the voice rules refuse.
     ./atuned_src/BUILD-engine.sh && node tests/acts.js */
const E=require(process.env.ATUNED_ENGINE||require('path').join(__dirname,'..','engine.js'));
let ok=0, bad=0;
function t(name,cond,why){ if(cond){ok++;} else {bad++; console.log('  FAIL '+name+(why?': '+why:''));} }

/* an act opens on a verb. A new verb is added here on purpose, by name. */
const VERBS=('Add Answer Ask Breathe Check Cheer Count Cry Do Drink Eat Enjoy Feel Find Finish Fix Follow Forgive Get Give Go Hand Help '+
 'Invite Join Keep Lend Let Look Make Move Name Offer Open Pick Press Pull Put Rest Say Send Set Show Sit Spend Stand Start Stay Step Stop '+
 'Take Teach Tell Touch Trust Try Wait Walk Write Begin').split(' ');
const REFUSED=/\u2014|\u2013|\b(embrace|journey|healing|heal|gentle|gently|nurture|honor|authentic|cultivate|mindful|wellness|hold space|lean in|allow yourself|you are wrong|you're wrong|your fault|stop being|you always|you never|should)\b/i;
const BRITISH=/\b(colour|behaviour|practise|realise|organise|favour|honour|neighbour|centre|recognise|apologise|metre|towards)\b/i;

const rows=[];
const add=(fam,nm,a)=>rows.push([fam,nm,a]);
E.NODES.forEach(n=>add('address',n.k,E.actOfAddr(n)));
E.CHILD.forEach(c=>add('child fetter',c.nm,E.actOfChild(c.nm)));
const sabs=E.ALL_SAB.map(s=>s.nm);
Object.keys(E.SABDEF).forEach(k=>{if(!sabs.some(n=>E.KB_KEY(n)===k))sabs.push(k);});
sabs.forEach(n=>add('saboteur',n,E.actOfSab(n)));
E.CXROSTER.forEach(c=>add('complex',c.nm,E.actOfPattern({kind:'cx',nm:c.nm})));
E.HCX_LIB.forEach(h=>add('hyper complex',h.nm,E.actOfHyper(h.nm)));
E.DESCENT.filter(d=>d.kind==='complex').forEach(d=>add('complex',d.nm,E.actOfPattern({kind:'cx',nm:d.nm})));
E.DESCENT.filter(d=>d.kind==='hyper complex'&&!E.HCX_LIB.some(h=>h.nm===d.nm)).forEach(d=>add('hyper complex',d.nm,E.actOfHyper(d.nm)));
E.DESCENT.filter(d=>d.kind==='super complex').forEach(d=>add('super complex',d.nm,E.actOfPattern({kind:'sup',nm:'x',named:d.nm})));
['Numbness','Mania','Indiscriminate','Enabling','Self-erasure','Enmeshment'].forEach(n=>add('hyper complex overshot',n,E.actOfHyper(n)));
E.MASKS.forEach(m=>add('mask',m.nm,E.actOfMask(m.nm)));

const count={};
rows.forEach(([fam,nm,a])=>{
 const id=fam+' '+nm; count[fam]=(count[fam]||0)+1;
 t(id+' has an act',!!(a&&a.t&&a.src));
 if(!a||!a.t)return;
 const s=a.t;
 t(id+' opens on a doing',VERBS.indexOf(s.split(/[^A-Za-z]/)[0])>=0,s);
 t(id+' is short',s.length<=130&&s.split(/\s+/).length<=26,s.length+' '+s);
 t(id+' ends as a sentence',/[.?!"]$/.test(s),s);
 t(id+' keeps the voice',!REFUSED.test(s)&&!BRITISH.test(s),s);});
t('every address has its own row, named as the table names it',E.NODES.every(n=>E.ACT_ADDR[n.i]&&E.ACT_ADDR[n.i].k===n.k));
t('no row is left over for a name that is gone',
 Object.keys(E.ACT_CHILD).every(k=>E.CHILD.some(c=>c.nm===k))
 &&Object.keys(E.ACT_CX).every(k=>E.CXROSTER.some(c=>E.KB_KEY(c.nm)===k))
 &&Object.keys(E.ACT_SAB).every(k=>sabs.some(n=>E.KB_KEY(n)===k))
 &&Object.keys(E.ACT_MASK).every(k=>E.MASKS.some(m=>m.nm===k)));
/* a pattern driven past where it helps takes its overshoot family's act */
t('an overshot one takes the overshoot act',E.actOfPattern({kind:'cx',nm:'A + B',hcx:'Mania',over:true,parts:[]}).t===E.ACT_HYPER.Mania
 &&E.actOfPattern({kind:'sab',nm:'Judge overshot',hcx:'Enabling',over:true}).t===E.ACT_HYPER.Enabling);
/* a pattern the engine composes takes its heaviest part's act */
t('a composed pair takes its heaviest saboteur',
 E.actOfPattern({kind:'cx',nm:'Victim + Judge',parts:[{kind:'sab',nm:'Victim',w:4},{kind:'sab',nm:'Judge',w:8}]}).t===E.actOfSab('Judge').t);
console.log(JSON.stringify(count));
console.log('\n'+ok+' passed, '+bad+' failed');
process.exit(bad?1:0);
