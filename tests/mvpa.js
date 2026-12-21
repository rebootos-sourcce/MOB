/* QUIZ V3 SLICE 0c, THE OWNER'S ROUTE, 21 December. atuned.html#mvpa opens full
   access for the owner and for nobody else. Who the owner is the server's word
   alone: GET /v1/me carries owner:true for an account in OWNER_ACCOUNT_IDS and
   no such field for anyone else. This gate runs the real authMvpaTake and
   authMvpaGo cut out of ui/auth.js against the real engine, with a fake
   address and a fake /v1/me body. No network, no account, no secret.
   Run after ./atuned_src/BUILD-engine.sh. Checked against a known bad case:
   with authMvpaGo granting on the hash alone, the stranger checks fail. */
const E=require(require('path').resolve(process.env.ENGINE||'engine.js'));
const fs=require('fs'),vm=require('vm'),path=require('path');
let P=0,F=0;
const ok=(c,m)=>{if(c){P++;}else{F++;console.log('  FAIL  '+m);}};
const src=fs.readFileSync(path.resolve(__dirname,'../atuned_src/ui/auth.js'),'utf8');
const a=src.indexOf('var AUTH_MVPA=false;'), b=src.indexOf('AUTH_MVPA=authMvpaTake();');
ok(a>0&&b>a,'the route is in ui/auth.js');
const slice=src.slice(a,b);
function page(hash){
 const loc={hash:hash,pathname:'/atuned.html',search:''}; let renders=0;
 const ctx={location:loc,history:{state:null,replaceState:(s,t,u)=>{loc.hash='';}},
  planOwnerSet:E.planOwnerSet,planOwnerOn:E.planOwnerOn,render:()=>{renders++;}};
 vm.createContext(ctx); vm.runInContext(slice,ctx);
 return {ctx,loc,renders:()=>renders,take:()=>ctx.authMvpaTake(),go:body=>ctx.authMvpaGo(body)};}
const blank=E.blankProfile('owner-check');
const seesAll=()=>E.planSight(blank.plan).all===true;
const seesNone=()=>E.planSight(blank.plan).all===false;
ok(seesNone()&&!E.planOwnerOn(),'a free record starts with locked sight and no owner access');

/* a stranger who opens the hash */
{ const p=page('#mvpa'); const t=p.take(); ok(t===true&&p.loc.hash==='','the hash is taken off the address when read');
  p.ctx.AUTH_MVPA=t; p.go({account:{id:'x'},billing:null});
  ok(!E.planOwnerOn()&&seesNone(),'a stranger signed in on #mvpa gets nothing: the server sent no owner field');
  ok(p.renders()===0,'and nothing is redrawn, so nothing says the route exists'); }
/* a forged answer, every shape that is not the boolean true */
for(const v of ['true',1,'yes',{},[true],false,null,0]){
 const p=page('#mvpa'); p.ctx.AUTH_MVPA=p.take(); p.go({owner:v});
 ok(!E.planOwnerOn()&&seesNone(),'an owner field of '+JSON.stringify(v)+' grants nothing'); }
/* the hash alone grants nothing, and a missing body grants nothing */
{ const p=page('#mvpa'); p.ctx.AUTH_MVPA=p.take(); p.go(null); p.go(undefined);
  ok(!E.planOwnerOn(),'no answer at all grants nothing'); }
/* the owner with no hash does not open it by being the owner */
{ const p=page(''); p.ctx.AUTH_MVPA=p.take(); ok(p.ctx.AUTH_MVPA===false,'no hash, no route'); p.go({owner:true});
  ok(!E.planOwnerOn()&&seesNone(),'the server saying owner is not enough without the route'); }
/* the owner on the route */
{ const p=page('#mvpa'); p.ctx.AUTH_MVPA=p.take(); p.go({owner:true});
  ok(E.planOwnerOn()&&seesAll(),'the owner on #mvpa sees every layer on a free record');
  ok(E.planSight(blank.plan).tier==='free'&&E.planOf(blank.plan).k==='free','and the plan is still free: no money, no tier moves');
  ok(p.renders()===1,'and the page redraws once');
  p.go({owner:true}); ok(p.renders()===1&&E.planOwnerOn(),'a second owner answer changes nothing and redraws nothing');
  p.go({account:{id:'x'}}); ok(!E.planOwnerOn()&&seesNone(),'a later answer that is not the owner takes it back');
  ok(p.renders()===2,'and redraws so the locks come back'); }
/* page memory only: not on the record, not in the export */
{ E.planOwnerSet(true); const exp=JSON.stringify(E.saveProfile?E.saveProfile(blank):blank);
  ok(!/owner/i.test(exp.replace(/owner-check/g,'')),'the record and its export carry nothing about owner access');
  E.planOwnerSet('true'); ok(!E.planOwnerOn(),'planOwnerSet takes only the boolean true');
  E.planOwnerSet(false); }
/* the real forgetting: sign out ends it */
{ const ctx={planOwnerSet:E.planOwnerSet,authKeep:()=>true}; vm.createContext(ctx);
  const i=src.indexOf('function authForget(){'), j=src.indexOf('var FUNNEL_S=null');
  vm.runInContext(src.slice(i,j).replace(/\/\*[\s\S]*?\*\//,''),ctx);
  E.planOwnerSet(true); ctx.authForget(); ok(!E.planOwnerOn(),'signing out ends owner access'); }
console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
