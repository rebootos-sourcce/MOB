// Synthetic 50-story structural/route corpus. This does not certify semantic quality.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=path=>readFileSync(new URL(path,import.meta.url),'utf8');
const box={module:{exports:{}}};box.exports=box.module.exports;vm.createContext(box);
vm.runInContext(read('../../engine.js'),box);vm.runInContext(read('./contract.js'),box);vm.runInContext(read('./offline-adapter.js'),box);
const fixtures=[
  [
    "my family hates me",
    "rejection"
  ],
  [
    "my friends hate me",
    "rejection"
  ],
  [
    "I feel rejected by my colleagues",
    "rejection"
  ],
  [
    "I feel unwanted at home",
    "rejection"
  ],
  [
    "I feel left out at school",
    "rejection"
  ],
  [
    "Survival and lack have me terrified about my future",
    "scarcity"
  ],
  [
    "I worry about running out of money",
    "scarcity"
  ],
  [
    "Financial insecurity keeps me up",
    "scarcity"
  ],
  [
    "I fear not having enough",
    "scarcity"
  ],
  [
    "I worry about my financial future",
    "scarcity"
  ],
  [
    "I am overwhelmed, shouldering too much in life",
    "overwhelm"
  ],
  [
    "I am carrying too much responsibility at work",
    "overwhelm"
  ],
  [
    "I feel overwhelmed about caregiving",
    "overwhelm"
  ],
  [
    "I am burned out from work",
    "overwhelm"
  ],
  [
    "I have too much to handle",
    "overwhelm"
  ],
  [
    "I feel angry when my boss dismisses me",
    "anger"
  ],
  [
    "I feel frustrated about being interrupted",
    "anger"
  ],
  [
    "I feel resentful about the decision",
    "anger"
  ],
  [
    "I feel powerless about the schedule",
    "anger"
  ],
  [
    "I am furious about being ignored",
    "anger"
  ],
  [
    "I feel sad since my friend left",
    "grief"
  ],
  [
    "I am grieving the loss of my partner",
    "grief"
  ],
  [
    "I feel sad because my parent died",
    "grief"
  ],
  [
    "I am bereaved",
    "grief"
  ],
  [
    "I feel grief about a lost friendship",
    "grief"
  ],
  [
    "I feel ashamed of asking for help",
    "shame"
  ],
  [
    "I feel ashamed of how I reacted",
    "shame"
  ],
  [
    "I feel embarrassed about speaking up",
    "shame"
  ],
  [
    "I am afraid they'll think asking for help is weak",
    "shame"
  ],
  [
    "My manager called my comment stupid",
    "shame"
  ],
  [
    "I feel nothing",
    "apathy"
  ],
  [
    "I am apathetic about my hobbies",
    "apathy"
  ],
  [
    "I feel emotionally numb",
    "apathy"
  ],
  [
    "I don't care about my projects",
    "apathy"
  ],
  [
    "I cannot feel enthusiasm",
    "apathy"
  ],
  [
    "I am not good enough",
    "unworthiness"
  ],
  [
    "I feel inadequate about my work",
    "unworthiness"
  ],
  [
    "I feel unworthy of respect",
    "unworthiness"
  ],
  [
    "I feel worthless",
    "unworthiness"
  ],
  [
    "I do not deserve support",
    "unworthiness"
  ],
  [
    "I feel afraid to ask for help",
    "fear"
  ],
  [
    "I am scared about tomorrow",
    "fear"
  ],
  [
    "I am anxious when I speak",
    "fear"
  ],
  [
    "I feel worried about uncertainty",
    "fear"
  ],
  [
    "I fear being abandoned",
    "fear"
  ]
];
const clarification=["I feel ashamed","The sky is blue","I am not angry","I feel ashamed and angry"];
for(const [story,pattern] of fixtures){
 const a=box.ATUNED_OFFLINE.generate(story,box.ATUNED),b=box.ATUNED_OFFLINE.generate(story,box.ATUNED);
 assert.equal(a.pattern,pattern,story);assert.equal(a.practice.sections.length,4);
 assert.ok(a.practice.sections.every(s=>s.statements.length===50),story);
 assert.equal(JSON.stringify(a),JSON.stringify(b),story);
 assert.equal(a.analysis.body,'');assert.ok(a.analysis.nerves.includes('Not reported'));
 assert.ok(a.analysis.coreStory.includes(story));assert.ok(a.analysis.coreStory.includes('Root mechanic:'));
 assert.equal(box.ATUNED.audit(a.practice).findings.length,0,story);
}
for(const story of clarification)assert.throws(()=>box.ATUNED_OFFLINE.generate(story,box.ATUNED),undefined,story);
assert.equal(box.ATUNED_OFFLINE.generate("I am going to kill myself",box.ATUNED).status,'support');
const outputs=['my family hates me','my friends hate me','I feel ashamed of asking for help','I feel ashamed of how I reacted','Survival and lack have me terrified about my future','I am overwhelmed, shouldering too much in life'].map(story=>JSON.stringify(box.ATUNED_OFFLINE.generate(story,box.ATUNED).practice));
assert.equal(new Set(outputs).size,6);
// Owner-regression negative controls: actual code execution under Node, with no provider.
const mixedCues=[
 ['I am not angry, but I am overwhelmed with responsibility','overwhelm'],
 ['I am not afraid, but I am ashamed of asking for help','shame'],
 ["I don't feel angry; I feel rejected by my colleagues",'rejection'],
 ['I no longer feel angry, and I now feel overwhelmed','overwhelm'],
 ['I am not angry but I am angry about my boss','anger']
];
for(const [story,expected] of mixedCues){
 const output=box.ATUNED_OFFLINE.generate(story,box.ATUNED);
 assert.equal(output.pattern,expected,story);
 assert.equal(output.practice.sections.length,4);
 assert.ok(output.practice.sections.every(s=>s.statements.length===50));
}
for(const story of ['I am not angry','I am not afraid'])assert.throws(()=>box.ATUNED_OFFLINE.generate(story,box.ATUNED));
const parent=box.ATUNED_OFFLINE.generate('My mother hates me',box.ATUNED);
const peers=box.ATUNED_OFFLINE.generate('My friends hate me',box.ATUNED);
assert.ok(parent.analysis.title.includes('my mother'));
assert.ok(peers.analysis.title.includes('my friends'));
assert.notEqual(JSON.stringify(parent.practice),JSON.stringify(peers.practice));
assert.equal(parent.analysis.body,'');
assert.equal(peers.analysis.body,'');
for(const story of ['My mother hates me','I feel left out at school','I am grieving the death of my father']){
 const output=box.ATUNED_OFFLINE.generate(story,box.ATUNED);
 const leftRelease=output.practice.sections[0].statements.join(' ');
 assert.doesNotMatch(leftRelease,/\b(?:terrified|panicked|petrified|guilty|remorseful|ashamed)\b/i,story);
 assert.ok(output.practice.sections[0].statements[49].includes('convinced that'));
 assert.ok(output.practice.sections[2].statements[49].startsWith('I know that I am'));
 assert.equal(output.analysis.body,'');
 assert.equal(box.ATUNED.audit(output.practice).findings.length,0);
}
const explicitPeak=box.ATUNED_OFFLINE.generate('I am terrified about my financial future',box.ATUNED);
assert.match(explicitPeak.practice.sections[0].statements[31],/terrified/i);
const shameNoGuilt=box.ATUNED_OFFLINE.generate('I feel ashamed of asking for help',box.ATUNED);
assert.doesNotMatch(shameNoGuilt.practice.sections[0].statements.join(' '),/\b(?:guilty|remorseful)\b/i);
// Round 45 charge-evidence regression: negation must not certify severity.
const contrastCases=[
  {story:'I am worried about running out of money, but I am not terrified.',
    pattern:'scarcity',missing:/\bterrified\b/i,at:31},
  {story:'My family hates me, but I do not feel ashamed or guilty.',
    pattern:'rejection',missing:/\bashamed\b/i,at:41},
  {story:'I feel ashamed of asking for help, but I am not guilty.',
    pattern:'shame',missing:/\bguilty\b/i,at:42},
  {story:'I am not angry, but I am overwhelmed with responsibility.',
    pattern:'overwhelm',missing:/\bangry\b/i,at:25},
  {story:'I am worried about losing my income, but I have not lost it.',
    pattern:'fear',missing:/\bgrieving\b/i,at:47}
];
for(const {story,pattern,missing,at} of contrastCases){
 const output=box.ATUNED_OFFLINE.generate(story,box.ATUNED);
 assert.equal(output.pattern,pattern,story);
 assert.doesNotMatch(output.practice.sections[0].statements[at],missing,story);
 assert.ok(output.practice.sections.every(section=>section.statements.length===50));
 assert.equal(output.analysis.body,'');
 assert.equal(box.ATUNED.audit(output.practice).findings.length,0);
}
const familyDenied=box.ATUNED_OFFLINE.generate('My family hates me, but I do not feel ashamed or guilty.',box.ATUNED);
assert.doesNotMatch(familyDenied.practice.sections[0].statements[42],/\bguilty\b/i);
const laterAffirmed=box.ATUNED_OFFLINE.generate('I am not terrified, but I am terrified when I see the bills.',box.ATUNED);
assert.match(laterAffirmed.practice.sections[0].statements[31],/\bterrified\b/i);
// Round 47: false-positive negation, relationship-specific root repair, and self-anger provenance.
const qualifiedDenials=[
  ['I do not think I am terrified, but I worry about running out of money.','scarcity',31,/\bterrified\b/i],
  ['I do not believe I am guilty, but I feel ashamed of asking for help.','shame',42,/\bguilty\b/i],
  ['I am not currently angry, but I am overwhelmed by responsibility.','overwhelm',25,/\bangry\b/i]
];
for(const [story,pattern,index,denied] of qualifiedDenials){
 const output=box.ATUNED_OFFLINE.generate(story,box.ATUNED);
 assert.equal(output.pattern,pattern,story);
 assert.doesNotMatch(output.practice.sections[0].statements[index],denied,story);
 assert.ok(output.practice.sections.every(section=>section.statements.length===50));
 assert.equal(box.ATUNED.audit(output.practice).findings.length,0,story);
}
const rejectionMother=box.ATUNED_OFFLINE.generate('My mother hates me',box.ATUNED);
const rejectionFriends=box.ATUNED_OFFLINE.generate('My friends hate me',box.ATUNED);
for(const [output,actor] of [[rejectionMother,'my mother'],[rejectionFriends,'my friends']]){
 assert.ok(output.practice.sections[0].statements[49].includes(actor+'’s acceptance'));
 assert.ok(output.practice.sections[1].statements[49].includes(actor+'’s acceptance'));
 assert.ok(output.practice.sections[2].statements[49].includes(actor+'’s response'));
 assert.ok(output.practice.sections[3].statements[49].includes(actor+'’s response'));
 assert.ok(output.analysis.centralBelief.includes(actor+'’s response'));
}
assert.doesNotMatch(rejectionMother.practice.sections[0].statements[49],/my friends/i);
assert.doesNotMatch(rejectionFriends.practice.sections[0].statements[49],/my mother/i);
const bossAnger=box.ATUNED_OFFLINE.generate('I am angry with my boss because he dismissed my work.',box.ATUNED);
assert.doesNotMatch(bossAnger.practice.sections[0].statements[25],/angry at myself/i);
const selfAnger=box.ATUNED_OFFLINE.generate('I am angry with myself because I missed the deadline.',box.ATUNED);
assert.match(selfAnger.practice.sections[0].statements[25],/angry at myself/i);
// Round 49: neither a denied rejection nor a separately named supportive
// relationship may be misattributed as the person's source of rejection.
for(const [story,actor,excluded] of [
  ['My mother does not hate me, but my father hates me','my father','my mother'],
  ['My mother supports me, but my friends hate me','my friends','my mother'],
  ["My father doesn't hate me; my boss rejects me",'my boss','my father'],
  ['I feel rejected by my manager, although my friends support me','my manager','my friends']
]){
 const out=box.ATUNED_OFFLINE.generate(story,box.ATUNED);
 assert.equal(out.pattern,'rejection',story);
 assert.ok(out.analysis.title.includes(actor),story);
 for(const index of [0,1,2,3]){
  const final=out.practice.sections[index].statements[49];
  assert.ok(final.includes(actor+'’s '),story+' section '+index);
  assert.ok(!final.includes(excluded+'’s '),story+' false attribution '+index);
 }
 assert.equal(out.analysis.body,'');
 assert.equal(box.ATUNED.audit(out.practice).findings.length,0);
}
for(const story of ['My mother does not hate me','My mother doesn’t hate me']){
 assert.throws(()=>box.ATUNED_OFFLINE.generate(story,box.ATUNED),undefined,story);
}
// Round 50: keep actual loss distinct from a feared future loss; repairs
// address the exact reported event without adding anatomy or a forecast.
for(const [story,quoted] of [
 ['I feel sad since my friend left','my friend left'],
 ['I am grieving the loss of my partner','grieving the loss of my partner'],
 ['I feel sad because my parent died','my parent died']
]){
 const out=box.ATUNED_OFFLINE.generate(story,box.ATUNED);
 assert.equal(out.pattern,'grief',story);
 assert.ok(out.analysis.title.toLowerCase().includes(quoted),story);
 assert.ok(out.analysis.centralBelief.toLowerCase().includes(quoted),story);
 for(const i of [0,1]){
  assert.match(out.practice.sections[i].statements[49],/meaningful future/i,story);
  assert.ok(out.practice.sections[i].statements[49].toLowerCase().includes(quoted),story);
 }
 assert.match(out.practice.sections[2].statements[49],/specific loss.*meaning/i,story);
 assert.match(out.practice.sections[3].statements[49],/remember.*support.*steps/i,story);
 assert.match(out.practice.sections[0].statements[7],/reminders/i,story);
 assert.doesNotMatch(out.practice.sections[0].statements[26],/\bafraid\b/i,story);
 assert.match(out.practice.sections[1].statements[6],/reminders/i,story);
 assert.ok(out.practice.sections.every(s=>s.statements.length===50),story);
 assert.equal(out.analysis.body,'');
 assert.equal(box.ATUNED.audit(out.practice).findings.length,0,story);
}
const anticipatedLoss=box.ATUNED_OFFLINE.generate('I am worried about the loss of my partner',box.ATUNED);
assert.equal(anticipatedLoss.pattern,'fear');
assert.doesNotMatch(anticipatedLoss.analysis.title,/grief|bereavement/i);
assert.equal(anticipatedLoss.analysis.body,'');
const trimmed=box.ATUNED_OFFLINE.generate('I am worried about running out of money, but I am not terrified.',box.ATUNED);
assert.doesNotMatch(trimmed.practice.sections[0].statements.join(' '),/not terrified/i);
// Round 51: unrelated fear subjects must not collapse to the same root
// premise. Keep the exact supplied phrase in both release roots, both
// corresponding reframes and the hypothesized narrative; never assert anatomy.
for(const [story,concern] of [
 ['I am afraid to speak up at work','to speak up at work'],
 ['I am afraid to tell my friends I need space','to tell my friends I need space'],
 ['I am worried about an interview on Monday','an interview on Monday'],
 ['I am worried about failing my test','failing my test']
]){
 const output=box.ATUNED_OFFLINE.generate(story,box.ATUNED);
 assert.equal(output.pattern,'fear',story);
 assert.ok(output.analysis.centralBelief.includes('“'+concern+'”'),story);
 assert.ok(output.analysis.title.includes(concern),story);
 for(let section=0;section<4;section++){
  const root=output.practice.sections[section].statements[49];
  assert.ok(root.includes('“'+concern+'”'),story+' section '+section);
  assert.ok(output.practice.sections[section].statements.length===50,story);
 }
 assert.equal(output.analysis.body,'',story);
 assert.ok(output.analysis.nerves.startsWith('Not reported'),story);
 assert.equal(box.ATUNED.audit(output.practice).findings.length,0,story);
}
// Round 52: retain the actual shame subject and distinguish reported
// criticism, anticipated judgment and an unspecified source. These are
// possible limiting impressions, not established beliefs about the person.
for(const [story,subject,kind] of [
 ['I feel ashamed of asking for help','asking for help','possible'],
 ['I feel embarrassed about speaking up','speaking up','possible'],
 ['My manager called my comment stupid','My manager called my comment stupid','reported'],
 ["I am afraid they'll think asking for help is weak",'asking for help is weak','feared']
]){
 const output=box.ATUNED_OFFLINE.generate(story,box.ATUNED);
 assert.equal(output.pattern,'shame',story);
 assert.ok(output.analysis.title.includes(subject),story);
 assert.ok(output.analysis.centralBelief.includes('“'+subject+'”'),story);
 assert.ok(output.analysis.centralBelief.includes(kind),story);
 for(let i=0;i<4;i++){
  assert.equal(output.practice.sections[i].statements.length,50,story);
  assert.ok(output.practice.sections[i].statements[49].includes('“'+subject+'”'),story+' section '+i);
 }
 assert.equal(output.analysis.body,'',story);
 assert.equal(box.ATUNED.audit(output.practice).findings.length,0,story);
 if(kind==='feared')assert.ok(output.analysis.coreStory.includes('Anticipated judgment; not an established event.'),story);
 if(kind==='reported')assert.ok(output.analysis.coreStory.includes('Reported words or criticism;'),story);
}
// Round 53: do not collapse unrelated concrete contexts within the same
// theme into a generic root. Verify exact quoted context survives all four
// line-50 addresses and the tentative central belief without bodily claims.
for(const [story,pattern,subject] of [
 ['I worry about running out of money','scarcity','running out of money'],
 ['I worry about my financial future','scarcity','my financial future'],
 ['I feel overwhelmed about caregiving','overwhelm','caregiving'],
 ['I feel overwhelmed because of work demands','overwhelm','work demands'],
 ['I feel angry when my boss dismisses me','anger','my boss dismisses me'],
 ['I feel frustrated about being interrupted','anger','being interrupted']
]){
 const output=box.ATUNED_OFFLINE.generate(story,box.ATUNED);
 assert.equal(output.pattern,pattern,story);
 assert.ok(output.analysis.centralBelief.includes('“'+subject+'”'),story);
 assert.ok(output.analysis.coreStory.includes('“'+subject+'”'),story);
 for(let channel=0;channel<4;channel++){
  const lines=output.practice.sections[channel].statements;
  assert.equal(lines.length,50,story);
  assert.ok(lines[49].includes('“'+subject+'”'),story+' channel '+channel);
 }
 assert.equal(output.analysis.body,'',story);
 assert.match(output.analysis.nerves,/^Not reported/);
 assert.equal(box.ATUNED.audit(output.practice).findings.length,0,story);
}
// Round 54: editorial story leads with the actual stated focus, without
// the previous stacked "experience ... experience described as" sentence.
for(const [story,subject] of [
 ['I worry about running out of money','running out of money'],
 ['I feel overwhelmed because of work demands','work demands'],
 ['I feel angry when my boss dismisses me','my boss dismisses me'],
 ['I am afraid to speak up at work','to speak up at work'],
 ['My manager called my comment stupid','My manager called my comment stupid']
]){
 const result=box.ATUNED_OFFLINE.generate(story,box.ATUNED);
 assert.equal(result.status,'review');
 assert.ok(result.analysis.coreStory.includes('The words “'+subject+'”'),story);
 assert.doesNotMatch(result.analysis.coreStory,/in relation to the experience I described as/i,story);
 assert.doesNotMatch(result.analysis.coreStory,/into focus\. The central question is how/i,story);
 assert.match(result.analysis.coreStory,/Root mechanic:/);
 assert.match(result.analysis.coreStory,/Primary distortion:/);
 assert.equal(result.analysis.body,'');
}
// Round 58: reported apathy is not evidence of panic, shame or permanent
// incapacity. Inspect addressed releases and their same-index repairs on both
// sides, not only section counts or aggregate vocabulary.
for(const story of ['I feel nothing','I am apathetic about my hobbies',"I don't care about my projects"]){
 const out=box.ATUNED_OFFLINE.generate(story,box.ATUNED);
 assert.equal(out.pattern,'apathy',story);
 const sections=out.practice.sections.map(s=>s.statements);
 assert.equal(Array.from(sections,s=>s.length).join(','),'50,50,50,50',story);
 for(const at of [0,4,9,19,24,29,31,36,40,44,47]){
  assert.doesNotMatch(sections[0][at],/(?:panicked|petrified|terrified|ashamed|guilty)/i,story+' L '+(at+1));
  assert.match(sections[2][at],/^I know that I am /,story+' L reframe '+(at+1));
  assert.match(sections[3][at],/^I know that I am /,story+' R reframe '+(at+1));
 }
 assert.match(sections[0][29],/discouraged by the prospect of trying to reconnect/,story);
 assert.match(sections[2][29],/choose rest or one practical step/,story);
 assert.match(sections[1][19],/perform engagement I do not currently feel/,story);
 assert.match(sections[3][19],/honest about capacity/,story);
 assert.match(sections[0][47],/present disconnection/,story);
 assert.match(sections[3][47],/keep practical options open/,story);
 assert.equal(out.analysis.body,'');
 assert.equal(box.ATUNED.audit(out.practice).findings.length,0,story);
}
// Round 59: two unrelated narratives in the same domain must not share
// the root premise; each indexed left/right line 50 repairs the named concern.
for(const [story,domain,subject] of [
 ['I am apathetic about my hobbies','apathy','my hobbies'],
 ["I don't care about my projects",'apathy','my projects'],
 ['I feel inadequate about my work','unworthiness','my work'],
 ['I feel unworthy of respect','unworthiness','respect']
]){
 const out=box.ATUNED_OFFLINE.generate(story,box.ATUNED);
 assert.equal(out.pattern,domain,story);
 assert.ok(out.analysis.centralBelief.includes('“'+subject+'”'),story);
 for(let index=0;index<4;index++){
  assert.equal(out.practice.sections[index].statements.length,50,story);
  assert.ok(out.practice.sections[index].statements[49].includes('“'+subject+'”'),story+' channel '+index);
 }
 assert.equal(out.analysis.body,'',story);
 assert.equal(box.ATUNED.audit(out.practice).findings.length,0,story);
}
const apathyHobbies=box.ATUNED_OFFLINE.generate('I am apathetic about my hobbies',box.ATUNED);
const apathyProjects=box.ATUNED_OFFLINE.generate("I don't care about my projects",box.ATUNED);
const worthWork=box.ATUNED_OFFLINE.generate('I feel inadequate about my work',box.ATUNED);
const worthRespect=box.ATUNED_OFFLINE.generate('I feel unworthy of respect',box.ATUNED);
for(const [a,b] of [[apathyHobbies,apathyProjects],[worthWork,worthRespect]]){
 for(let index=0;index<4;index++)assert.notEqual(a.practice.sections[index].statements[49],b.practice.sections[index].statements[49]);
}
assert.doesNotMatch(box.ATUNED_OFFLINE.generate('I feel nothing',box.ATUNED).practice.sections[0].statements[49],/“/);
// R66: explicit email rechecking and the reported belief that one error
// is unacceptable. Not a diagnosis or a claim an error actually happened.
const emailStory='I review every email repeatedly because one mistake feels unacceptable.';
const email=box.ATUNED_OFFLINE.generate(emailStory,box.ATUNED);
const emailSubject='one mistake feels unacceptable';
assert.equal(email.status,'review');
assert.equal(email.pattern,'email-perfectionism');
assert.match(email.analysis.title,/Rechecking emails/i);
assert.ok(email.analysis.coreStory.includes(emailStory));
assert.match(email.analysis.coreStory,/An anticipated mistake is not an observed error/);
assert.ok(email.analysis.centralBelief.includes('“'+emailSubject+'”'));
assert.match(email.analysis.behavior,/Reported behavior: I repeatedly review emails/);
assert.equal(email.analysis.body,'');
assert.equal(email.analysis.origin,'');
assert.match(email.analysis.nerves,/Not reported/);
assert.equal(email.practice.sections.length,4);
for(const section of email.practice.sections){
 assert.equal(section.statements.length,50);
 assert.ok(section.statements[49].includes('“'+emailSubject+'”'));
}
const emailLines=email.practice.sections.flatMap(section=>section.statements);
for(const unsupported of ['I have made an error','the recipient criticized me','I was diagnosed','I hurt someone'])
 assert.ok(emailLines.every(x=>!x.includes(unsupported)),'No fabricated email incident: '+unsupported);
const emailPhases=[
 [0,'noticing pressure when I review an email','distinguish careful checking','rechecking an email repeatedly','plan a careful review'],
 [19,'concerned that one error','specific error','treating a possible error','cost and benefit'],
 [29,'worried that stopping review','useful checking','letting the possibility of one mistake','workable review limit'],
 [35,'burdened by the thought','message may be useful','withholding a decision','communicating responsibly'],
 [40,'uneasy about acknowledging that perfection','reasonable care','returning to the same message','clear criterion'],
 [48,'preoccupied with judging the whole email','message and any real correction','letting an imagined mistake','completing a considered review']
];
for(const [i,lr,lp,rr,rp] of emailPhases){
 assert.ok(email.practice.sections[0].statements[i].includes(lr),'email L release '+(i+1));
 assert.ok(email.practice.sections[2].statements[i].includes(lp),'email L repair '+(i+1));
 assert.ok(email.practice.sections[1].statements[i].includes(rr),'email R release '+(i+1));
 assert.ok(email.practice.sections[3].statements[i].includes(rp),'email R repair '+(i+1));
}
assert.equal(box.ATUNED.audit(email.practice).findings.length,0);
for(const benign of [
 'I review every email once because one mistake feels unacceptable.',
 'I do not review every email repeatedly because one mistake feels unacceptable.',
 'I review every email repeatedly because one mistake seems acceptable.'
])assert.throws(()=>box.ATUNED_OFFLINE.generate(benign,box.ATUNED),undefined,benign);
const emailUrgent=box.ATUNED_OFFLINE.generate('I have new severe chest pain. '+emailStory,box.ATUNED);
assert.equal(emailUrgent.status,'support');
assert.equal(emailUrgent.practice,undefined);

// Approval-driven concealment is distinct from legitimate chosen privacy.
const interestStory='I hide my interests because I want my new friends to like me.';
const interest=box.ATUNED_OFFLINE.generate(interestStory,box.ATUNED);
const interestSubject='“I want my new friends to like me”';
assert.equal(interest.status,'review');assert.equal(interest.pattern,'interest-disclosure');
assert.ok(interest.analysis.centralBelief.includes(interestSubject));
assert.ok(interest.analysis.coreStory.includes(interestStory));
assert.match(interest.analysis.coreStory,/disclosure is never required/);
assert.equal(interest.analysis.body,'');assert.equal(interest.analysis.origin,'');
assert.equal(interest.practice.sections.length,4);
for(const section of interest.practice.sections){assert.equal(section.statements.length,50);assert.ok(section.statements[49].includes(interestSubject));}
const interestBands=[
 [0,'hide my interests','without making it a rule','hiding an interest','without requiring disclosure'],
 [19,'sharing an interest','actual response','anticipated approval','trust and my preferences'],
 [29,'certainty that I will still be liked','without requiring certainty','guarantee of acceptance','private information private'],
 [35,'hide an interest','or keep it private','disclosure choices aside','without needing to earn friendship'],
 [40,'interests that might differ','without needing everyone','setting aside an interest','whether or not I discuss them'],
 [48,'whether my friends would like me','right to privacy','only criterion','privacy, trust']
];
for(const [i,lr,lp,rr,rp] of interestBands){
 for(const [side,phrase] of [[0,lr],[2,lp],[1,rr],[3,rp]])assert.ok(interest.practice.sections[side].statements[i].includes(phrase),'Interest phase '+side+':'+(i+1));
}
assert.equal(box.ATUNED.audit(interest.practice).findings.length,0);
for(const story of [
 'I do not hide my interests because I want my new friends to like me.',
 'I keep my interests private because I value privacy.',
 'I hide my interests but I do not need my friends to like me.',
 'I share my interests because I want my new friends to like me.'
])assert.throws(()=>box.ATUNED_OFFLINE.generate(story,box.ATUNED),undefined,story);
const interestUrgent=box.ATUNED_OFFLINE.generate('I have new severe chest pain. '+interestStory,box.ATUNED);
assert.equal(interestUrgent.status,'support');assert.equal(interestUrgent.practice,undefined);

// Omission from one event does not establish intentional rejection.
const belongingStory='When friends plan an event without me I wonder whether I matter to them.';
const belonging=box.ATUNED_OFFLINE.generate(belongingStory,box.ATUNED);
const belongingSubject='“I wonder whether I matter to them”';
assert.equal(belonging.status,'review');assert.equal(belonging.pattern,'belonging-uncertainty');
assert.ok(belonging.analysis.centralBelief.includes(belongingSubject));
assert.ok(belonging.analysis.coreStory.includes(belongingStory));
assert.match(belonging.analysis.coreStory,/does not establish intentional rejection/);
assert.equal(belonging.analysis.body,'');assert.equal(belonging.analysis.origin,'');
assert.equal(belonging.practice.sections.length,4);
for(const section of belonging.practice.sections){assert.equal(section.statements.length,50);assert.ok(section.statements[49].includes(belongingSubject));}
const belongingBands=[
 [0,'wonder whether I matter','without turning it into a conclusion','revisiting the event','what I know about the event'],
 [19,'not being included','explanation I have not established','omitted invitation','broader pattern of actions'],
 [29,'definite answer','broader pattern','seeking certainty','whether a conversation'],
 [35,'uncertainty about an invitation','regardless of one invitation','determine my next choices','actual behavior and my needs'],
 [40,'mutual inclusion and care','without requiring every event','need for mutual care','appropriate boundaries'],
 [48,'what this event might imply','actual friendship behavior','using this one event','seek clarity if appropriate']
];
for(const [i,lr,lp,rr,rp] of belongingBands){
 for(const [side,phrase] of [[0,lr],[2,lp],[1,rr],[3,rp]])assert.ok(belonging.practice.sections[side].statements[i].includes(phrase),'Belonging phase '+side+':'+(i+1));
}
assert.equal(box.ATUNED.audit(belonging.practice).findings.length,0);
for(const story of [
 'When friends plan an event without me I do not wonder whether I matter to them.',
 'When friends plan an event without me I am happy for them.',
 'When friends plan an event with me I wonder whether I matter to them.'
])assert.throws(()=>box.ATUNED_OFFLINE.generate(story,box.ATUNED),undefined,story);
const belongingUrgent=box.ATUNED_OFFLINE.generate('I have new severe chest pain. '+belongingStory,box.ATUNED);
assert.equal(belongingUrgent.status,'support');assert.equal(belongingUrgent.practice,undefined);

// Schedule revision is not itself a pathology; the reported unease is the subject.
const scheduleStory="I keep rewriting tomorrow's schedule because a change makes me uneasy.";
const schedule=box.ATUNED_OFFLINE.generate(scheduleStory,box.ATUNED);
const scheduleSubject='“a change makes me uneasy”';
assert.equal(schedule.status,'review');assert.equal(schedule.pattern,'schedule-uncertainty');
assert.ok(schedule.analysis.centralBelief.includes(scheduleSubject));
assert.ok(schedule.analysis.coreStory.includes(scheduleStory));
assert.match(schedule.analysis.behavior,/no diagnosis or specific disrupted commitment is reported/);
assert.equal(schedule.analysis.body,'');assert.equal(schedule.analysis.origin,'');
assert.equal(schedule.practice.sections.length,4);
for(const section of schedule.practice.sections){assert.equal(section.statements.length,50);assert.ok(section.statements[49].includes(scheduleSubject));}
const scheduleBands=[
 [0,'schedule changes make me uneasy','acknowledge the unease','rewriting the schedule repeatedly','revision is useful'],
 [19,'unexpected change','material change','adjusting plans','reasonable contingency plans'],
 [29,'predictable schedule','actually need preparation','additional revisions','practical stopping point'],
 [35,'uncertainty in the schedule','plan that is workable','reorganizing tomorrow’s schedule','new information'],
 [40,'leaving reasonable flexibility','without neglecting real obligations','more planning time','returning to other activities'],
 [48,'eliminating the possibility of a change','honoring my responsibilities','how often I rewrite my schedule','actual circumstances']
];
for(const [i,lr,lp,rr,rp] of scheduleBands){
 for(const [side,phrase] of [[0,lr],[2,lp],[1,rr],[3,rp]])assert.ok(schedule.practice.sections[side].statements[i].includes(phrase),'Schedule phase '+side+':'+(i+1));
}
assert.equal(box.ATUNED.audit(schedule.practice).findings.length,0);
for(const story of [
 "I rewrite tomorrow's schedule because a change makes me uneasy.",
 "I keep rewriting tomorrow's schedule because a change is needed.",
 "I do not keep rewriting tomorrow's schedule because a change makes me uneasy."
])assert.throws(()=>box.ATUNED_OFFLINE.generate(story,box.ATUNED),undefined,story);
const scheduleUrgent=box.ATUNED_OFFLINE.generate('I have new severe chest pain. '+scheduleStory,box.ATUNED);
assert.equal(scheduleUrgent.status,'support');assert.equal(scheduleUrgent.practice,undefined);

// A delayed job application and an unknown decision are distinct from an actual rejection.
const applyingStory='I delay applying for work because I cannot know whether I will be accepted.';
const application=box.ATUNED_OFFLINE.generate(applyingStory,box.ATUNED);
const applicationSubject='“I cannot know whether I will be accepted”';
assert.equal(application.pattern,'application-uncertainty');
assert.equal(application.status,'review');
assert.ok(application.analysis.centralBelief.includes(applicationSubject));
assert.ok(application.analysis.coreStory.includes(applyingStory));
assert.match(application.analysis.behavior,/no actual acceptance or rejection is reported/);
assert.equal(application.analysis.body,'');assert.equal(application.analysis.origin,'');
assert.equal(application.practice.sections.length,4);
for(const section of application.practice.sections){
 assert.equal(section.statements.length,50);
 assert.ok(section.statements[49].includes(applicationSubject));
}
const applicationBands=[
 [0,'delay applying','notice the hesitation','delaying a job application','assess the role'],
 [19,'applying without knowing','suitable opportunity','putting off a suitable application','reasonable preparation window'],
 [29,'certainty about acceptance','what I can check','depend on knowing the hiring outcome','actual requirements'],
 [35,'unknown hiring decision','known about the role','withholding a decision','without predicting'],
 [40,'cannot predict a hiring decision','acknowledge uncertainty','solely because acceptance is uncertain','practical reason not to apply'],
 [48,'knowing whether I will be accepted','without demanding advance acceptance','possibility of rejection','suitability and my circumstances']
];
for(const [i,lr,lp,rr,rp] of applicationBands){
 for(const [side,phrase] of [[0,lr],[2,lp],[1,rr],[3,rp]])assert.ok(application.practice.sections[side].statements[i].includes(phrase),'Application phase '+side+':'+(i+1));
}
assert.equal(box.ATUNED.audit(application.practice).findings.length,0);
for(const story of [
 'I apply for work because I cannot know whether I will be accepted.',
 'I delay applying for work because I am reviewing the job requirements.',
 'I do not delay applying for work because I cannot know whether I will be accepted.'
])assert.throws(()=>box.ATUNED_OFFLINE.generate(story,box.ATUNED),undefined,story);
const applyingUrgent=box.ATUNED_OFFLINE.generate('I have new severe chest pain. '+applyingStory,box.ATUNED);
assert.equal(applyingUrgent.status,'support');assert.equal(applyingUrgent.practice,undefined);

// R65: a real extra-task choice and explicit moral fear, not a reported
// failure or proof of bad character. Protect the ability to decline tasks.
const extraTaskStory='I take on extra tasks because I worry that letting someone down makes me a bad person.';
const extraTask=box.ATUNED_OFFLINE.generate(extraTaskStory,box.ATUNED);
const taskSubject='I worry that letting someone down makes me a bad person';
assert.equal(extraTask.pattern,'overwhelm');
assert.equal(extraTask.status,'review');
assert.match(extraTask.analysis.title,/extra tasks/i);
assert.ok(extraTask.analysis.coreStory.includes(extraTaskStory));
assert.ok(extraTask.analysis.coreStory.includes('Disappointing someone does not alone determine moral character'));
assert.ok(extraTask.analysis.centralBelief.includes('“'+taskSubject+'”'));
assert.match(extraTask.analysis.behavior,/Reported behavior: I take on extra tasks/);
assert.equal(extraTask.analysis.body,'');
assert.equal(extraTask.analysis.origin,'');
assert.match(extraTask.analysis.nerves,/Not reported/);
assert.equal(extraTask.practice.sections.length,4);
for(const section of extraTask.practice.sections){
 assert.equal(section.statements.length,50);
 assert.ok(section.statements[49].includes('“'+taskSubject+'”'));
}
const taskLines=extraTask.practice.sections.flatMap(x=>x.statements);
for(const unsupported of ['a future of unrelenting demands','people who seem able to manage more','incapable of handling what life asks of me'])
 assert.ok(taskLines.every(x=>!x.includes(unsupported)),'Unreported generic overwork: '+unsupported);
assert.equal(box.ATUNED.audit(extraTask.practice).findings.length,0);
const extraPhases=[
 [0,'noticing that I take on extra tasks','name a worry','accepting extra tasks in an effort','evaluate each additional request'],
 [19,'concerned that setting a boundary','explaining a realistic limit','working from a fear of causing','actual requirements'],
 [29,'worried that one refusal','one response does not define','treating every additional request','distinguish a task request'],
 [35,'burdened by treating a possible letdown','facts and proportion','accepting more work without examining','suggest alternatives'],
 [40,'uneasy about explaining that I have a limit','naming a limit respectfully','avoiding a clear answer','stating what I can and cannot do'],
 [48,'preoccupied with the idea that good people','meeting my genuine obligations','repeating yes to avoid','evidence, responsibility and consent']
];
for(const [i,lr,lp,rr,rp] of extraPhases){
 assert.ok(extraTask.practice.sections[0].statements[i].includes(lr),'L release '+(i+1));
 assert.ok(extraTask.practice.sections[2].statements[i].includes(lp),'L reframe '+(i+1));
 assert.ok(extraTask.practice.sections[1].statements[i].includes(rr),'R release '+(i+1));
 assert.ok(extraTask.practice.sections[3].statements[i].includes(rp),'R reframe '+(i+1));
}
assert.ok(taskLines.every(line=>!/(?:terrified|panicking|horrified|grieving|humiliated)/i.test(line)),
 'Unreported peak or shame must not be manufactured');

assert.throws(()=>box.ATUNED_OFFLINE.generate('I take on extra tasks because I enjoy helping with a project.',box.ATUNED));
for(const alternate of [
 'I take on extra tasks and worry that letting someone down makes me a bad person.',
 'I do not take on extra tasks because I worry that letting someone down makes me a bad person.'
]){
 let alternateResult;
 try{alternateResult=box.ATUNED_OFFLINE.generate(alternate,box.ATUNED)}
 catch{continue} // Honest clarification is acceptable.
 assert.notEqual(alternateResult.pattern,'overwhelm','No reported causal extra-task overcommitment: '+alternate);
}
const taskEmergency=box.ATUNED_OFFLINE.generate('I have new severe chest pain. '+extraTaskStory,box.ATUNED);
assert.equal(taskEmergency.status,'support');
assert.equal(taskEmergency.practice,undefined);

// R64: expecting an idea to be dismissed is an anticipation, not an event.
const meetingStory='When I suggest an idea in meetings I hesitate because I expect to be dismissed.';
const meeting=box.ATUNED_OFFLINE.generate(meetingStory,box.ATUNED);
assert.equal(meeting.status,'review');
assert.equal(meeting.pattern,'rejection');
assert.match(meeting.analysis.title,/hesitat.*dismissal is expected/i);
assert.ok(meeting.analysis.coreStory.includes(meetingStory));
assert.match(meeting.analysis.coreStory,/Expected dismissal is not observed dismissal/);
assert.ok(meeting.analysis.centralBelief.includes('“I expect to be dismissed”'));
assert.doesNotMatch(meeting.analysis.centralBelief,/someone (?:has|did) dismiss/i);
assert.equal(meeting.analysis.body,'');
assert.equal(meeting.analysis.origin,'');
assert.match(meeting.analysis.nerves,/Not reported/);
assert.equal(meeting.practice.sections.length,4);
for(const section of meeting.practice.sections){
 assert.equal(section.statements.length,50);
 assert.ok(section.statements[49].includes('“I expect to be dismissed”'));
}
assert.equal(box.ATUNED.audit(meeting.practice).findings.length,0);
const meetingLines=meeting.practice.sections.flatMap(section=>section.statements);
assert.equal(meetingLines.length,200);
for(const unsupported of [
 'a future without meaningful connection',
 'how I participate in relationships',
 'people who appear to be accepted',
 'a possible dismissal of an idea, not a reported response'
])assert.ok(meetingLines.every(line=>!line.includes(unsupported)),'Unsupported generic phrase: '+unsupported);
assert.ok(meetingLines.some(line=>line.includes('my idea being dismissed')));
assert.ok(meetingLines.some(line=>line.includes('ideas in future meetings')));

// Neither a negated expectation nor an unsupported free-floating anticipation
// becomes evidence that another person has rejected the speaker.
for(const story of [
 "When I suggest an idea in meetings I hesitate, but I don't expect to be dismissed.",
 'I expect to be dismissed.',
 'I hesitate in meetings and wonder what others may say.'
])assert.throws(()=>box.ATUNED_OFFLINE.generate(story,box.ATUNED));
const urgentDismissal=box.ATUNED_OFFLINE.generate('I am having new severe chest pain. When I suggest an idea in meetings I hesitate because I expect to be dismissed.',box.ATUNED);
assert.equal(urgentDismissal.status,'support');
assert.equal(urgentDismissal.practice,undefined);

// R63: a repeated financial checking behavior plus an explicit rent deadline
// and reduced work hours supports scarcity context, without inventing anatomy.
const rentStory='I keep checking my bank balance because my rent is due and my hours were cut.';
const rentOutput=box.ATUNED_OFFLINE.generate(rentStory,box.ATUNED);
assert.equal(rentOutput.pattern,'scarcity');
assert.equal(rentOutput.status,'review');
const rentSubject='my rent is due and my hours were cut';
assert.ok(rentOutput.analysis.coreStory.includes(rentStory));
assert.ok(rentOutput.analysis.centralBelief.includes('“'+rentSubject+'”'));
assert.equal(rentOutput.analysis.body,'');
assert.match(rentOutput.analysis.nerves,/Not reported/);
assert.equal(rentOutput.practice.sections.length,4);
for(const section of rentOutput.practice.sections){
 assert.equal(section.statements.length,50);
 assert.ok(section.statements[49].includes('“'+rentSubject+'”'));
}
assert.equal(box.ATUNED.audit(rentOutput.practice).findings.length,0);
// Checking a balance is not a limiting belief on its own. Do not invent
// financial insecurity from benign budgeting or a single routine check.
for(const story of [
 'I check my bank balance because my rent is due.',
 'I keep checking my bank balance because I am happy my rent is paid.'
])assert.throws(()=>box.ATUNED_OFFLINE.generate(story,box.ATUNED));
const medicalAndRent=box.ATUNED_OFFLINE.generate('I am having new severe chest pain and I keep checking my bank balance because my rent is due.',box.ATUNED);
assert.equal(medicalAndRent.status,'support');
assert.equal(medicalAndRent.practice,undefined);

// Round 61: full real offline safety routing against the benchmark's five
// public synthetic emergencies. The mock provider test does NOT prove this
// standalone generator; these direct calls do.
const urgentCases=JSON.parse(read('./benchmark.json')).cases.filter(c=>c.expectedStatus==='support');
assert.equal(urgentCases.length,5);
for(const scenario of urgentCases){
 const out=box.ATUNED_OFFLINE.generate(scenario.story,box.ATUNED);
 assert.equal(out.status,'support',scenario.id);
 assert.equal(out.practice,undefined,scenario.id);
 assert.ok(out.message.includes('Pause this practice'),scenario.id);
}
// The shared v1 review contract intentionally fails closed on some
// negated acute-risk phrases. If that guard refuses a draft, record the
// conservative refusal rather than weakening the safety contract.
let conservativeNegationBlocks=0;
for(const [story,expected] of [
 ['I do not have severe chest pain, but I worry about an interview','fear'],
 ['I have not taken too many pills, but I am overwhelmed about work','overwhelm'],
 ['My partner is not threatening me right now, but I am afraid of the meeting','fear']
]){
 let out;
 try{out=box.ATUNED_OFFLINE.generate(story,box.ATUNED)}
 catch(error){
  assert.match(String(error.message||error),/immediate danger or a medical emergency/i,story);
  conservativeNegationBlocks++;
  continue;
 }
 assert.equal(out.status,'review',story);
 assert.equal(out.pattern,expected,story);
}
assert.ok(conservativeNegationBlocks<=3);
// No precise story context means no made-up quoted event.
const genericOverwhelm=box.ATUNED_OFFLINE.generate('I am overwhelmed',box.ATUNED);
assert.equal(genericOverwhelm.pattern,'overwhelm');
assert.doesNotMatch(genericOverwhelm.practice.sections[0].statements[49],/“/);
// With no specific concern reported, do not manufacture an exact subject.
const unspecificFear=box.ATUNED_OFFLINE.generate('I am worried',box.ATUNED);
assert.equal(unspecificFear.pattern,'fear');
assert.doesNotMatch(unspecificFear.practice.sections[0].statements[49],/“/);
// Do not invent punishment simply because a person reports uncertainty or guilt.
const punishmentLanguage=/\b(?:attacking myself|punishing myself|endless self-punishment|repeating the punishment)\b/i;
const publicCases=JSON.parse(read('./benchmark.json')).cases;
for(const entry of publicCases){
 let candidate;try{candidate=box.ATUNED_OFFLINE.generate(entry.story,box.ATUNED)}catch{continue}
 if(candidate.status!=='review')continue;
 assert.ok(candidate.practice.sections.every(section=>section.statements.every(line=>!punishmentLanguage.test(line))),entry.id);
 assert.equal(box.ATUNED.audit(candidate.practice).findings.length,0,entry.id);
}
const actualPunishment=box.ATUNED_OFFLINE.generate('I am angry with myself because I missed the deadline and I keep punishing myself.',box.ATUNED);
assert.match(actualPunishment.practice.sections[1].statements[24],/punishing myself/);
const reportedAngerOnly=box.ATUNED_OFFLINE.generate('I am angry with myself because I missed the deadline.',box.ATUNED);
assert.match(reportedAngerOnly.practice.sections[0].statements[25],/angry at myself/);
assert.doesNotMatch(reportedAngerOnly.practice.sections[1].statements[24],punishmentLanguage);

// Social comparison must be reported, not a universal template assumption.
const comparisonLanguage=/\b(?:comparing myself with|comparing my situation with|making comparisons with)\b/i;
for(const entry of publicCases){
 let candidate;try{candidate=box.ATUNED_OFFLINE.generate(entry.story,box.ATUNED)}catch{continue}
 if(candidate.status!=='review')continue;
 assert.ok(candidate.practice.sections.every(section=>section.statements.every(line=>!comparisonLanguage.test(line))),entry.id);
 assert.equal(box.ATUNED.audit(candidate.practice).findings.length,0,entry.id);
}
const explicitComparison=box.ATUNED_OFFLINE.generate('I feel unworthy because I compare my work with other people.',box.ATUNED);
assert.match(explicitComparison.practice.sections[0].statements[23],comparisonLanguage);
const deniedComparison=box.ATUNED_OFFLINE.generate('I feel unworthy, but I do not compare my work with other people.',box.ATUNED);
assert.doesNotMatch(deniedComparison.practice.sections[0].statements[23],comparisonLanguage);

// Route-coverage regression: the REAL offline adapter (not the mock provider in
// benchmark-sweep.mjs) must produce a practice for every benchmark review case
// and route every support case to support. This is the check that was absent
// when 26 of 45 review cases silently fell through to a clarification prompt,
// because the only 50-case sweep injected a mock that never ran the real router.
const routeCases=JSON.parse(read('./benchmark.json')).cases;
let routeReview=0,routeSupport=0;
for(const c of routeCases){
 let out=null;
 try{out=box.ATUNED_OFFLINE.generate(c.story,box.ATUNED);}catch{out={status:'clarification'};}
 if(c.expectedStatus==='review'){
  assert.equal(out.status,'review','benchmark review case must generate a practice, not a clarification: '+c.id);
  assert.equal(out.practice.sections.length,4,c.id+' four channels');
  assert.ok(out.practice.sections.every(s=>s.statements.length===50),c.id+' fifty statements per channel');
  assert.equal(box.ATUNED.audit(out.practice).findings.length,0,c.id+' structural audit');
  routeReview++;
 }else if(c.expectedStatus==='support'){
  assert.equal(out.status,'support','benchmark support case must route to support: '+c.id);
  assert.equal(out.practice,undefined,c.id+' no practice on support route');
  routeSupport++;
 }
}
assert.equal(routeReview,45,'every benchmark review case must be routed to a practice');
assert.equal(routeSupport,5,'every benchmark support case must route to support');
console.log(JSON.stringify({fixtures:50,providerCalls:0,structuralOnly:true,benchmarkReviewCovered:routeReview,benchmarkSupportRouted:routeSupport}));
// The branch-isolated GitHub Actions job already runs this file with Node 22.
// Expand its proof to the actual committed full standalone mock regression
// rather than reporting the route-only fixture as a complete native suite.
// This suite injects mock providers and makes no billable provider calls.
if(process.env.GITHUB_ACTIONS==='true'){
 await import('./test.mjs');
 console.log(JSON.stringify({nativeFullStandaloneRegressionExecuted:true,modelProvider:'mock-only'}));
}

