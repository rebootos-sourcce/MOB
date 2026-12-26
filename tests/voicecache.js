#!/usr/bin/env node
/* SAVED VOICE CLIPS ARE KEYED BY THE STYLE THEY WERE SPOKEN IN. 22 December,
   the server's conversational voice changed from quick and run together to
   slow and breathing (Reboot-OS #164). A clip recorded in the old style sits
   in the person's browser under its key and plays for ever, because a cached
   clip is never asked of the server again, so the new voice would never be
   heard on the nods and fixed lines they already had. The fix is a new key
   prefix: the old entries are simply never looked up. This holds that the
   prefixes moved past what shipped with the old style and that nothing reads
   the old ones back.   node tests/voicecache.js */
const fs=require('fs'),path=require('path');
const src=f=>fs.readFileSync(path.join(__dirname,'..','atuned_src','ui',f),'utf8');
const nod=src('srcnod.js'), fix=src('storyui.js');
let bad=0,n=0;const ok=(c,m)=>{n++;console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++;};
const key=(s,name)=>(s.match(new RegExp('var '+name+"='([^']+)'"))||[])[1];
const nk=key(nod,'SRC_NOD_KEY'), fk=key(fix,'SRC_VOICE_FIX_KEY');
ok(nk&&nk!=='source.ack2.'&&nk!=='source.ack1.','nod clip key is past the old style: '+nk);
ok(fk&&fk!=='source.fixv1.','fixed line key is past the old style: '+fk);
ok(!/getItem\(\s*'source\.(ack1|ack2)\./.test(nod),'nothing reads an old nod key back');
ok(!/getItem\(\s*'source\.fixv1\.(?!index')/.test(fix),'nothing plays an old fixed line back (only its index is read, to sweep it)');
ok(/removeItem\('source\.ack2\.'\+v\)/.test(nod),'the stale nod clips are swept');
ok(/removeItem\('source\.fixv1\./.test(fix),'the stale fixed lines are swept');
console.log((n-bad)+' passed, '+bad+' failed');process.exit(bad?1:0);
