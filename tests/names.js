/* THE APPROVED NAMES, 1 January 2027. The owner: "those are better titles. I can go with that." Sixteen clusters each
   have their own opposite, not the feeling's, and four body places are read by a new name. Headless. */
const fs=require('fs'),path=require('path'),SRC=path.join(__dirname,'..','atuned_src');
const E=require('../engine.js');
let pass=0,fail=0;const ok=(c,m,x)=>{if(c)pass++;else{fail++;console.log('  FAIL  '+m+(x===undefined?'':'  '+JSON.stringify(x)));}};
const PAIRS={'Entitled':'Grateful','Never Enough':'Enough','Rescuer':'Ally','Hijacked':'At the Wheel','Fixated':'Flexible',
 'Raw Nerve':'Steady','One-Upper':'Team Player','Rival':'Fan','Seducer':'True Partner','Heartbroken':'Open-Hearted',
 'Indispensable':'Loved Anyway','Spin Doctor':'Straight Shooter','God Wrestler':'Peacemaker','Lost Soul':'Found',
 'Untethered':'Connected','Uprooted':'Rooted'};
const NAMES=[[71,'Stage Performing','Always On'],[81,'Overanalysis','Stuck In My Head'],[88,'Doubt Of God','On My Own'],[93,'False Humility','Fishing For Praise']];

/* the sixteen */
ok(Object.keys(E.SAB_OPP).length===16,'sixteen opposites and no more',Object.keys(E.SAB_OPP).length);
Object.keys(PAIRS).forEach(k=>ok(E.sabOpp(k)===PAIRS[k]&&E.sabOpp(k+' overshot')===PAIRS[k],k+' answers '+PAIRS[k],E.sabOpp(k)));
ok(Object.keys(E.INFER_NM).every(r=>E.sabOpp(E.INFER_NM[r])),'every cluster name has one');
ok(E.sabOpp('Judge')===''&&E.sabOpp('toString')==='','a saboteur with no row answers nothing');
const feel=E.CHILD.map(c=>c.opp);
ok(!Object.values(E.SAB_OPP).some(v=>feel.includes(v)),'none is the opposite of a feeling');

/* the four names: shown, numbered as before, and the old one still found */
NAMES.forEach(([i,was,now])=>{const n=E.NODES.find(x=>x.i===i);
 ok(n.k===now&&n.was===was,'address '+i+' reads '+now,n.k);
 ok(E.addrNow(was)===now&&E.addrNow(now)===now,'a saved '+was+' reads as '+now);
 ok(E.codeOf(was).code===String(i)&&E.codeOf(now).code===String(i),'both names find '+i,E.codeOf(was));
 ok(E.NODES.filter(x=>x.k===now).length===1,now+' is one place');
 ok(!E.SAB33.some(r=>r[0]===now)&&!Object.values(E.SAB_OPP).includes(now),now+' is no other thing');});
/* a record saved before the change */
const old=E.blankProfile('Old'); old.avatar.tags.Crown={add:['Doubt Of God','On My Own','mine'],off:['False Humility']};
const v=E.validateProfile(JSON.parse(JSON.stringify(old)));
ok(v.ok&&JSON.stringify(v.profile.avatar.tags.Crown)===JSON.stringify({add:['On My Own','mine'],off:['Fishing For Praise']}),'an old tag loads under the new name',v.ok?v.profile.avatar.tags.Crown:v.errs);

/* no old name in a string a screen reads. Comments are dropped, and the files that hold records and not screen text
   are named with the reason. nodes.js keeps the row's own name, which ADDR_NM turns over before anything reads it */
const RECORDS={'engine/data/nodes.js':'the rows and ADDR_NM itself','engine/data/canonrec.js':'canon.json word for word',
 'engine/data/codes.js':'old names kept so old records resolve','engine/data/recdepth.js':'research record, not drawn',
 'engine/data/recdepth_scoped.js':'research record, not drawn'};
const OLD=new RegExp('\\b(?:'+NAMES.map(x=>x[1]).join('|')+')\\b','i');
const strings=t=>{const out=[];const re=/\/\*[\s\S]*?\*\/|(^|[^\\:'"])\/\/[^\n]*|'((?:\\.|[^'\\\n])*)'|"((?:\\.|[^"\\\n])*)"|`((?:\\.|[^`\\])*)`/g;let m;
 while((m=re.exec(t))){const s=m[2]??m[3]??m[4];if(s!==undefined)out.push(s);}return out;};
ok(strings("/* Overanalysis */ var a='ok', b=\"False Humility\";").filter(s=>OLD.test(s)).length===1,'the reader sees a string and not a comment');
const files=fs.readFileSync(path.join(SRC,'MANIFEST'),'utf8').split('\n').map(l=>l.split('#')[0].trim()).filter(l=>/\.(js|html)$/.test(l));
ok(files.length>100,'the whole app was read',files.length);
const bad=[];files.filter(f=>!RECORDS[f]).forEach(f=>{const t=fs.readFileSync(path.join(SRC,f),'utf8');
 (f.endsWith('.js')?strings(t):[t.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g,'')]).forEach(s=>{const h=OLD.exec(s);if(h)bad.push(f+': '+h[0]);});});
ok(!bad.length,'no old name reaches a screen string',bad.slice(0,8));
const uni=fs.readFileSync(path.join(SRC,'ui/uni.js'),'utf8'), know=fs.readFileSync(path.join(SRC,'ui/knowledge.js'),'utf8');
ok(!/label:'Collapsed'/.test(uni)&&/label:'Contracted'/.test(uni),'the floor band reads Contracted');
ok(know.includes("esc(kbPsyNow(ref.name))")&&!know.includes("esc(ref.name)"),'the Knowledge page prints Micromanager, not Controller');
console.log(pass+' passed, '+fail+' failed');process.exit(fail?1:0);
