/* WHICH PRACTICE AND WHICH RELEASE FIT THIS PERSON NOW, 1 January
   (atuned_src/engine/ritfit.js, ritFor in ui/ritual.js). Headless. Invented
   lines only. ritFor is read out of the renderer, so the rule tested is the
   rule shipped. */
const path=require('path'), fs=require('fs'); const E=require(path.resolve(__dirname,'..','engine.js'));
let P=0,F=0; const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};
const src=f=>fs.readFileSync(path.resolve(__dirname,'..','atuned_src',f),'utf8');
const TRACK=new Function(src('engine/data/practice.js').match(/var TRACK4BAND=\{[\s\S]*?\};/)[0]+'return TRACK4BAND;')();
const ritForSrc=src('ui/ritual.js').match(/\nfunction ritFor\(r\)\{[\s\S]*?all:fit\};\}/)[0];
const ritFor=(p,r)=>new Function('PRACTICE','TRACK4BAND','ritFitCall','CURP',ritForSrc+'return ritFor;')(E.PRACTICE,TRACK,E.ritFitCall,p)(r);

const entry=(t,rows,d)=>Object.assign({t:'2027-01-'+(d||'01')+'T10:00:00.000Z',text:t},rows?{heard:rows}:{});
const row=(feeling,habit)=>({feeling:feeling||'',habit:habit||'',seat:'',whose:'speaker',sure:true});
const person=(entries,avatar)=>{const p=E.blankProfile('Kit'); E.loadProfile(p);
 if(entries.length)p.story={entries:entries}; if(avatar)p.avatar=avatar; return p;};
const tag=(f)=>{const n=E.W.filter(x=>x.cf===f)[0]; return {pairs:[],tags:{[n.b]:{add:[f],off:[]}}};};
const call=p=>ritFor(p,E.compute());

/* a blank person, and a person with only a field, get what they got before */
const blank=call(person([]));
ok(blank.called.nm==='Box Breathing'&&blank.why===null,'a blank person gets today\'s answer, got '+blank.called.nm);
ok(call(person([entry('I read the cereal box.')])).called.nm==='Box Breathing','a story that says nothing changes nothing');
ok(E.relFit(person([]),3).nodes.map(n=>n.i).join()===E.relQueueOf(3).map(n=>n.i).join(),'and the release order is relQueueOf\'s');

/* twenty stories, what was heard handed in, each with the practices that suit it */
E.heardSwitch(true);
const S20=[
 ['The back door handle moved at two and I held my breath.','Fear','',['box','slow']],
 ['The scan results are in and my legs will not take me inside.','Fear','',['box','slow']],
 ['He took my parking space again and I gripped the wheel.','Anger','',['slow','resist','observer']],
 ['They charged me twice and told me to calm down.','Anger','',['slow','resist','observer']],
 ['I told them I got the promotion and I did not.','Shame','',['truth','heartpt','superego']],
 ['My card was declined with the line behind me.','Shame','',['truth','heartpt','superego']],
 ['The lunch box from the gym bag moved.','Disgust','',['resist','superego']],
 ['He licked the serving spoon and put it back.','Disgust','',['resist','superego']],
 ['The leash is still by the door.','Sad','',['heartpt']],
 ['My best friend moved away on Saturday.','Sad','',['heartpt']],
 ['Keep me or do not keep me, I will eat my sandwich.','Apathy','',['sysbreath','listen','escan']],
 ['Any colour will do for the wall.','Apathy','',['sysbreath','listen','escan']],
 ['My landlord was in my kitchen making eggs.','Surprise','',['listen','box','noting']],
 ['They got married on Tuesday and told me today.','Shock','',['box','slow']],
 ['The interview is on Friday and I keep rehearsing it.','Anticipation','',['noting','slow','box']],
 ['I told my sister she could host and then moved her furniture.','','Control Freak',['box','slow','noting']],
 ['I made five dishes when they asked for one.','','Hyper-Achiever',['box','sysbreath','slow']],
 ['I had both exits picked out before the menus came.','','Hyper-Vigilant',['box','slow']],
 ['The cake swirl leaned left so I did it again.','','Perfectionist',['resist','slow']],
 ['It only rains the day I wash the car.','','Victim',['heartpt','slow']]];
const got={};
S20.forEach(([t,f,h,want])=>{const c=call(person([entry(t,[row(f,h)])])); got[c.called.k]=1;
 ok(want.indexOf(c.called.k)>=0,(f||h)+': '+c.called.nm+' for "'+t+'"');
 const say=E.ritWhySay(c.why); ok(/^Your newest story .+\.$/.test(say),'and says why: '+say);});
ok(Object.keys(got).length>=6,'a spread of practices, got '+Object.keys(got).join());

/* three avatars, one story: both the ritual and the release move */
const T3='The move, the row with my brother and the empty room.';
const three=[entry(T3,[row('Fear'),row('Anger'),row('Sad')])];
const held=p=>{['Fear','Anger','Sad','Disgust'].forEach(f=>{E.W.filter(n=>n.cf===f).slice(0,1).forEach(n=>{E.S.addr[n.i]=6;});});return p;};
const runs=['Fear','Anger','Sad'].map(f=>{const p=held(person(three,tag(f))), c=call(p), r=E.relFit(p,3);
 ok(c.why.avatar&&c.why.feeling===f,f+' on the avatar: the ritual follows it, got '+c.why.feeling+' '+c.called.nm);
 ok(r.door==='pattern'&&r.nodes[0].cf===f,f+' on the avatar: the release starts there, got '+r.door+' '+(r.nodes[0]&&r.nodes[0].cf));
 return [c.called.k,r.nodes[0].i];});
ok(new Set(runs.map(x=>x[0])).size===3&&new Set(runs.map(x=>x[1])).size===3,'three rituals and three releases: '+JSON.stringify(runs));
const both=E.ritSignal(person(three,tag('Sad'))).f, heardOnly=E.ritSignal(person(three)).f, avOnly=E.ritSignal(person([],tag('Sad'))).f;
ok(both.Sad>2*heardOnly.Sad&&both.Sad>2*avOnly.Sad,'heard and on the avatar counts clearly more than either');

/* unrelated to the avatar still counts */
const a0=call(person([],tag('Sad'))).called.k, a1=call(person([entry('They charged me twice.',[row('Anger')])],tag('Sad'))).called.k;
ok(a0==='heartpt'&&a1==='slow','an unrelated story still changes the ritual: '+a0+' then '+a1);

/* newest counts more, said more than guessed */
const two=call(person([entry('a',[row('Anger')],'01'),entry('b',[row('Sad')],'02')]));
ok(two.why.feeling==='Sad','the newest story counts more, got '+two.why.feeling);
const guess=call(person([entry('a',[row('Sad')],'01'),entry('b',[Object.assign(row('Anger'),{sure:false})],'02')]));
ok(guess.why.feeling==='Sad','a feeling said counts more than one guessed, got '+guess.why.feeling);

/* a heavy person is never handed a hard practice */
S20.forEach(([t,f,h])=>{const p=person([entry(t,[row(f,h)])],tag('Sad')), c=ritFor(p,Object.assign(E.compute(),{DQ:80}));
 ok(c.called.tier===1,'heavy: '+c.called.nm+' is tier '+c.called.tier);});
E.heardSwitch(false);

/* with the switch off the word rules still drive it, and a place counts */
const plain=call(person([entry('I am so angry at him I could scream.')]));
ok(plain.why&&plain.why.feeling==='Anger','without the hearing the words still count: '+plain.called.nm);
const jaw=call(person([entry('He talked over me and my jaw was locked shut.')]));
ok(jaw.why!==null,'a named place is read: '+jaw.called.nm+' '+E.ritWhySay(jaw.why));
const grip=E.relFit(person([entry('I am addicted to sugar.')]),3);
ok(grip.door==='grip'&&grip.thing==='sugar','words naming an addiction fit the grip release, got '+grip.door);

/* reads only, and the same record gives the same answer */
const ex=person([entry('I am furious about the fence.')],tag('Anger')); held(ex); E.compute();
const was=JSON.stringify([ex,E.S.addr,E.S.charge]);
const x=[call(ex).called.k,E.relFit(ex,3).nodes.map(n=>n.i)], y=[call(ex).called.k,E.relFit(ex,3).nodes.map(n=>n.i)];
ok(JSON.stringify(x)===JSON.stringify(y),'same record, same answer');
ok(JSON.stringify([ex,E.S.addr,E.S.charge])===was,'a record it reads, a worked example too, is not written to');
console.log('===== '+P+' passed, '+F+' failed =====');process.exit(F?1:0);
