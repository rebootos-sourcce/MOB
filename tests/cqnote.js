// THE PICTURE NOTE (engine/cqnote.js). Headless. An invented person.
const path=require('path'); const E=require(path.join(__dirname,'..','engine.js'));
let bad=0,n=0; const ok=(c,m)=>{n++; if(!c){bad++; console.log('FAIL '+m);}};
const got=E.cqNoteRead([{l:2,u:0,s:'open',p:'go quiet'},{l:1,u:0,s:'released',p:'my brother talks over me'},{l:9,u:0,s:'open',p:'x'},null]);
ok(got.length===2,'a broken piece is nothing: '+JSON.stringify(got));
ok(E.cqNoteText(got)==='2|0|open|go quiet; 1|0|released|my brother talks over me','the text the server reads');
ok(E.cqNoteThread(got,'I go quiet. My brother talks over me.').map(x=>x.p+x.l).join()==='go quiet2','a released piece is not handed to a thread');
ok(E.cqNoteThread([{l:4,u:0,s:'open',p:'stay small to stay safe'}],'i go quiet').length===0,'her own wording is never kept as theirs');
ok(E.cqNoteRead('nope').length===0,'no note, no pieces');
const h=E.cqTalkHint(['I owe nobody','she owes me, it is owed','owed, owed, and I am so angry']);
ok(/never name it/.test(h)&&/owed/.test(h),'the running word is heard: '+h);
ok(E.cqTalkHint(['ok'])==='','nothing to hear, nothing said');
console.log((n-bad)+' passed, '+bad+' failed'); process.exit(bad?1:0);
