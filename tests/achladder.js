#!/usr/bin/env node
/* THE COUNT LADDERS OF HIS POINTS AND ACHIEVEMENTS TDD, section 10, 25 December.
   node tests/achladder.js
   Rituals 1, 5, 10, 25, 50, 100. Journal days 1, 10, 30, 50, 100. Days
   practised 3, 7, 14, 30, 60, 90. Each rung: not one short, earned on the
   number, dated where the record can say, written once, and on the page's read. */
'use strict';
const path=require('path');
const E=require(path.resolve(process.env.ATUNED_ENGINE||path.join(__dirname,'..','engine.js')));
let n=0, f=0; const ok=(c,m)=>{n++; if(!c)f++; console.log((c?'  ok    ':'  FAIL  ')+m);};
const now=new Date(2026,11,25,12).getTime(), DAY=86400000, iso=t=>new Date(t).toISOString();
const mem={}; E.bindStore(k=>mem[k]===undefined?null:mem[k],(k,v)=>{mem[k]=String(v);},k=>{delete mem[k];});
const has=(p,k)=>E.ladderRead(p,now).earned.some(m=>m.k===k);
const rit=(count,sameDay)=>{const p=E.blankProfile('L'); p.rituals=[]; for(let i=count-1;i>=0;i--)p.rituals.push({id:'r'+i,done:true,t:iso(now-(sameDay?0:i*DAY)),steps:[],min:0}); return p;};
const told=count=>{const p=E.blankProfile('L'); p.story=p.story||{entries:[]}; p.story.entries=[]; for(let i=0;i<count;i++)p.story.entries.push({t:iso(now-i*DAY),text:'x'}); return p;};
const LADDERS=[
 ['rituals done',[['first',1],['rit5',5],['rit10',10],['rit25',25],['rit50',50],['rit100',100]],c=>rit(c,true)],
 ['journal days',[['told',1],['kept',10],['told30',30],['told50',50],['told100',100]],told],
 ['days practised',[['days3',3],['week',7],['days14',14],['month',30],['days60',60],['season',90]],c=>rit(c,false)]];
for(const [nm,rungs,make] of LADDERS){
 console.log('\n=== '+nm+' ===');
 for(const [k,at] of rungs){
  ok(!has(make(at-1),k)&&has(make(at),k),k+': not at '+(at-1)+', earned at '+at);}}
console.log('\n=== the record and the page ===');
const added=['rit5','rit10','rit25','rit50','rit100','told30','told50','told100','days3','days14','days60'];
const p=rit(100,false); p.story=told(100).story;
const s=E.achSettle(p,now), r=E.achApply(p,s);
ok(r.ok,'the receipts pass the boundary '+(r.errs||''));
p.achieve=r.achieve;
const got=k=>p.achieve.marks.filter(x=>x.k==='mark:'+k);
ok(added.every(k=>got(k).length===1),'all eleven are written once');
ok(E.achSettle(p,now).marks.every(x=>!/^mark:/.test(x.k)),'and not written again');
ok(got('days3')[0]&&got('days3')[0].at===null&&got('rit100')[0]&&got('rit100')[0].at===iso(now),'a rung crossed today is dated today, an older one carries no invented day');
const rows=E.achievementsRead(p,{now:now});
ok(added.every(k=>rows.some(t=>t.id==='mark:'+k&&t.state==='earned')),'all eleven are on the page as earned');
p.rituals=[]; p.story.entries=[];
ok(added.every(k=>has(p,k)),'and stay earned when the entries go');
ok(E.validateProfile(JSON.parse(JSON.stringify(p))).ok,'the record crosses the boundary');
console.log('\n'+(n-f)+' passed, '+f+' failed'); process.exit(f?1:0);
