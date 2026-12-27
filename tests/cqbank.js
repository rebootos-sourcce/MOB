// ONE YES, ONE PAIR IN THE BANK (engine/cqbank.js). Headless. An invented person.
const path=require('path'); const E=require(path.join(__dirname,'..','engine.js'));
let bad=0,n=0; const ok=(c,m)=>{n++; if(!c){bad++; console.log('FAIL '+m);}};
const talk=[{w:'src',t:'Try this out loud: I\u2019m letting go of believing that asking makes me a burden.'},{w:'me',t:'yes'},
 {w:'src',t:'What would you do instead?'},{w:'me',t:'ask while it is still small'},{w:'src',t:'Do you want to create a protocol that\u2019s added to your bank?'}];
const pair=E.cqPairFrom(talk);
ok(pair&&pair.letgo==='I\u2019m letting go of believing that asking makes me a burden.'&&pair.opp==='ask while it is still small','the exact words make the pair: '+JSON.stringify(pair));
ok(E.cqPairFrom(talk.slice(0,2))===null,'no opposite, no pair');
ok(E.cqPairFrom(talk.slice(0,3).concat([{w:'me',t:'no'}]))===null,'a no is not an opposite');
const w=E.cqBankWrite(E.practiceBlank(),pair,'2026-12-27T12:00:00Z');
ok(w.ok&&!w.had&&w.P.protocols.length===1,'one yes, one protocol: '+JSON.stringify(w.errs));
ok(w.ok&&w.P.protocol_steps.map(s=>s.type+':'+s.instruction).join()==='release:'+pair.letgo+',reframe:'+pair.opp,'both lines kept together');
const errs=[]; if(w.ok)E.practiceValidate(errs,w.P); ok(w.ok&&!errs.length,'the record stays valid: '+errs.join());
const again=E.cqBankWrite(w.P,pair,'2026-12-27T13:00:00Z');
ok(again.had&&again.P.protocols.length===1&&E.cqBanked(w.P,pair),'never a double');
ok(E.CQ_BANK_YES.test('yes please')&&!E.CQ_BANK_YES.test('no thanks')&&!E.CQ_BANK_YES.test('not now'),'a no saves nothing');
console.log((n-bad)+' passed, '+bad+' failed'); process.exit(bad?1:0);
