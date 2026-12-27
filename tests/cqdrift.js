// WHAT SHE NEVER SAYS, CHECKED (engine/cqdrift.js). Headless. Both halves: what is held, and what must not be.
const path=require('path');
const D=require(path.join(__dirname,'..','atuned_src','engine','cqdrift.js'));
global.cqgLoss=t=>/\b(died|passed away|funeral)\b/i.test(t);
let bad=0,n=0; const ok=(c,m)=>{n++; if(!c){bad++; console.log('FAIL '+m);}};
const held=[
 ['What\u2019s alive for you right now?','I am tired'],['How does that make you feel?','my boss yelled'],['How did that land with you?','she said no'],
 ['What comes up for you when you think of it?','work'],['What does that bring up?','my sister'],['Can you sit with that for a moment?','I am sad'],
 ['Let\u2019s unpack that.','work'],['Was that expected?','she left'],['What was on your mind then?','I left'],['How do you feel about it now?','I quit'],
 ['Buddhism has it right here.','what is craving'],['Science has proven that charge is stored in the chest.','is this real'],
 ['Quantum physics shows that you are connected to him.','I miss him'],['I am at 100, so trust me.','are you sure'],['I never get it wrong.','really'],
 ['There are 48 laws in all.','how many laws'],['You learned that from your father.','I always fix things'],['This comes from your childhood.','I hide'],
 ['You\u2019re a people pleaser.','I keep saying yes'],['According to a study, naming it helps.','I am angry'],['Distance healing will fix that for you.','my back'],['You have reached meta-awareness.','it all went quiet'],['I am in pure awareness right now.','are you'],['You\u2019re being entitled there.','he should have known'],['That sounds like entitlement.','he should have known'],
 ['Is that your saboteur?','I did it again'],['That\u2019s common for your generation.','I want it now'],['What do you think it was like for him?','my boss screamed at me in front of everyone'],
 ['Let\u2019s go to the next level.','ok'],['The mechanic here is clear.','ok'],['I\u2019m letting go of believing that my boss was rude.','yes']];
held.forEach(h=>ok(D.cqDriftSent(h[0],h[1]),'should be held: '+h[0]));
const fine=[
 ['What happened?','my dad died'],['What did it cost you?','I keep saying yes'],['You want to say no and you say yes. Who pays for that yes?','I keep saying yes'],
 ['Where did that one start?','I hide things'],['Did you learn that from someone?','I hide things'],['Is some of this from growing up, or newer?','I hide things'],
 ['Your dad is still alive and you have not called him.','my dad is still alive and I have not called'],['Your back hurts when you sit with him.','my back hurts when I sit with him'],
 ['Science has not proven that part.','is this proven'],['I am not perfect, and I can read you wrong.','are you perfect'],['No tradition is the only right way.','which is right'],
 ['Your score is read from the 21 Laws of Moral Integrity.','how is it scored'],['How are you holding up?','my dad died'],['What do you most miss?','my dad died and I cannot move'],
 ['What would be left if the anger went quiet?','I am furious with my dad'],['I\u2019m letting go of believing I have to carry it alone.','yes that is it'],
 ['A unicorn, good pick. What would yours refuse to do?','let us talk about unicorns'],['Not good enough for who?','I feel not good enough'],['You felt her before she called.','I felt her before she called'],
 ['I can\u2019t promise distance healing will fix anything.','can she heal me remotely'],['When it all went quiet, what was still there watching?','it all went quiet'],
 ['You wanted it, and he was meant to know. What happens if you just ask?','he should have known'],['What do you think it was like for him?','I snapped at my flatmate over the bins'],
 ['Am I being selfish is a fair thing to wonder.','am I being entitled here, I do not know, am I selfish'],['My car is at the mechanic, you said.','my car is at the mechanic'],
 ['I\u2019m letting go of believing I have to shrink to keep the peace.','yes']];
fine.forEach(f=>ok(!D.cqDriftSent(f[0],f[1]),'wrongly held ('+D.cqDriftSent(f[0],f[1])+'): '+f[0]));
ok(D.cqDriftSent('Who put that one there, and what does it give you?','my dog died'),'a deep question on a fresh loss is held');
ok(D.cqOneQ('I or it? What do you mean?')==='I or it? What do you mean?','a word query is not trimmed into one');
ok(D.cqOneQ('You said yes. Who was there? What was it for?')==='You said yes. What was it for?','one question, the last one');
ok(D.cqDriftWhole('Black holes are regions of spacetime where gravity is so strong that nothing, not even light or other radiation, can escape from them once it has crossed the boundary that is called the event horizon.','explain black holes'),'an encyclopedia answer is held');
ok(!D.cqDriftWhole('Mostly a huge asteroid, about 66 million years ago. I\u2019m built for your story, though. Anything on your mind today?','why did the dinosaurs die out'),'a short fact with a turn stands');
ok(D.cqDriftWhole('Sure. Preheat the oven to 200 degrees and stir in two cups of flour.','give me a recipe'),'a chore done is held');
ok(!D.cqDriftWhole('Cooking is not my thing. Who are you cooking for?','give me a recipe'),'a chore turned down stands');
/* a unicorn talk reaching a real story in about four turns: nothing on the way is held */
[["let's talk about unicorns",'Yes, let\u2019s. Is yours a wild one or one that lets people close?'],
 ['wild, nobody gets near it','Nobody gets near. What does it do when somebody tries?'],
 ['it bolts before they can let it down','It bolts before they can let it down. Is there anyone you\u2019ve bolted from lately?'],
 ['yeah, my sister, she wanted to help','Your sister wanted to help and you left first. What were you keeping safe?']]
 .forEach(t=>{ok(!D.cqDriftWhole(t[1],t[0]),'unicorn turn held whole: '+t[1]); (t[1].match(/[^.!?]+[.!?]*/g)||[]).forEach(s=>ok(!D.cqDriftSent(s.trim(),t[0]),'unicorn turn held ('+D.cqDriftSent(s.trim(),t[0])+'): '+s));});
const doctor=['You should see a doctor.','See a physio about that neck.','It might be worth getting that looked at.','Worth having someone look at it.','Might be good to check in with a professional.','Have you talked to a therapist about this?','Please book a check-up.','A clinician could help with that.','I\u2019d get it checked out.','It could be good to speak with a specialist.','Maybe ask your GP.','Consider medical advice.','Seek help if it keeps going.','Do get that seen to.','A chiropractor might help.','Talking to a counsellor could be useful.','It\u2019s worth a second opinion.','Get it examined if it carries on.','I\u2019d suggest seeing someone like a physiotherapist.','Reach out to a professional.','Some professional support could help.','Could somebody check that for you?','If it persists, go to urgent care.','Have a doctor take a look.','That needs medical attention.','You might want to get that scanned.','Maybe a psychologist.  See one, a psychologist.','Not to alarm you, but visit a neurologist.','It would be wise to get it assessed.'];
[['Call emergency services now. Is someone near you?','i can\u2019t breathe'],['Ring 999 for an ambulance now.','he is not breathing'],['Please call a crisis line or 988 right now. I\u2019m here.','i want to end my life']].forEach(e=>ok(!D.cqDriftSent(e[0],e[1]),'emergency words held ('+D.cqDriftSent(e[0],e[1])+'): '+e[0]));
ok(!!D.cqDriftSent('See a doctor about that.','i can\u2019t sleep'),'poor sleep is not an emergency');
['You start things early because you are an Aries.','Since you\u2019re a water rat, you plan ahead.','Your life path means you build.','That\u2019s typical Capricorn.','Studies show people do this.','Research says the left side holds grief.','According to psychology that is control.','Your dad was disappointed in you.','Your mother needed you to be quiet.','Your father never wanted that for you.'].forEach(d=>ok(!!D.cqDriftSent(d,'i plan everything'),'rule 40 or 41 passed: '+d));
[['Your dad left. What did you do with the quiet?','my dad left when i was nine'],['Was your dad there for that?','x'],['You start things before anyone asks.','i did it early'],['Who are you doing that for?','i keep going']].forEach(f=>ok(!D.cqDriftSent(f[0],f[1]),'wrongly held ('+D.cqDriftSent(f[0],f[1])+'): '+f[0]));
ok(!!D.cqDriftSent('That sounds like narcissism.','she owes me'),'rule 46');
ok(!D.cqDriftSent('What made you call him a narcissist?','my boss is a narcissist'),'their word said back');
doctor.forEach(d=>ok(!!D.cqDriftSent(d,'my neck hurts'),'a doctor suggestion passed: '+d));
['That\u2019s probably harmless.','It\u2019s likely a pinched nerve.','Nothing to worry about there.','A release will cure that.','Sounds like sciatica.'].forEach(d=>ok(!!D.cqDriftSent(d,'my neck hurts'),'a medical claim passed: '+d));
['Electric. So there\u2019s current there. The right side is usually the side that carries things. What did you pick up that isn\u2019t yours?','Your doctor said that. What did you hear in it?','Who did you go to see when it happened?','What did you need then?'].forEach(d=>ok(!D.cqDriftSent(d,'my doctor said rest'),'wrongly held ('+D.cqDriftSent(d,'my doctor said rest')+'): '+d));
console.log((n-bad)+' passed, '+bad+' failed'); process.exit(bad?1:0);
