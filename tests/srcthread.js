#!/usr/bin/env node
/* ============================================================
   THE SAME PERSON ACROSS ENTRIES, srcThreadSeen (engine/srcthread.js),
   14 December. Headless, off engine.js:
     node tests/srcthread.js

   What it holds: the line fires on a person said with feeling in this turn
   and in at least two other entries on two days, all inside thirty days, and
   on nothing less; an entry the safety stop holds and a grief frame are never
   counted; a person it already fired on stays quiet for fourteen days; and
   the sentence the Story page joins to the reply passes srcVetLine, rule 7
   and rule 17 by name.

   CHECKED AGAINST A KNOWN BAD CASE FIRST, the standing rule: section 0 runs
   the same history with the current text changed to one that does not name
   the brother, and the fire case must not pass on it. A gate that fires on
   anything is not measuring the subject.

   Dates are built in local time, because a calendar day is the writer's own
   day (srcThreadDayOf), so the same-day case holds in any time zone.

   No count is typed into this file. Read the count off the run.
   ============================================================ */
const path=require('node:path');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
let n=0;
function ok(c,m){n++;if(!c)throw new Error('FAIL: '+m);console.log('  ok    '+m);}

const NOW=new Date(2026,11,14,12,0,0).getTime();
const DAY=864e5;
const at=(daysAgo,hour)=>new Date(new Date(NOW-daysAgo*DAY).setHours(hour===undefined?12:hour,0,0,0)).toISOString();
const ent=(daysAgo,text,hour)=>({t:at(daysAgo,hour),text});
const CUR='My brother made me so angry today.';
const B1='I felt hurt when my brother ignored me.';
const B2='After the call with my brother I was scared and tense.';

/* 0. THE KNOWN BAD CASE. Same history, a current turn about the weather. */
ok(E.srcThreadSeen([ent(3,B1),ent(6,B2)],'It rained all day and I felt calm.',NOW)===null,
 'bad case: a current turn that names nobody does not fire, whatever the history says');

/* 1. FIRES. */
{
 const r=E.srcThreadSeen([ent(3,B1),ent(6,B2)],CUR,NOW);
 ok(!!r,'fires: two earlier entries on two days with feeling, and today');
 ok(r.key==='brother'&&r.word==='brother','the subject is the brother, in his own word');
 ok(r.n===2&&r.days===2,'n and days are the entries and days behind it');
 ok(Object.keys(r).sort().join()==='days,key,n,word','the shape is {key, word, n, days} and nothing else');
}
/* the person's own spelling comes back, the folded key does not */
{
 const r=E.srcThreadSeen([ent(3,'My mother made me feel small and ashamed.'),ent(8,'I was anxious after my mom called.')],
  'My mum left me feeling hurt again.',NOW);
 ok(!!r&&r.key==='mother'&&r.word==='mum','mum, mom and mother are one person; the word said is mum');
}

/* 2. DOES NOT FIRE. */
ok(E.srcThreadSeen([ent(3,B1)],CUR,NOW)===null,'one earlier mention is not enough');
ok(E.srcThreadSeen([ent(3,B1,10),ent(3,B2,11)],CUR,NOW)===null,'two earlier mentions on the same calendar day are not enough');
ok(E.srcThreadSeen([ent(31,B1),ent(35,B2)],CUR,NOW)===null,'entries older than thirty days do not count');
ok(E.srcThreadSeen([ent(3,B1),ent(40,B2)],CUR,NOW)===null,'one inside thirty days and one outside is not enough');
ok(E.srcThreadSeen([ent(3,'I had lunch with my brother.'),ent(6,'My brother came over on Sunday.')],CUR,NOW)===null,
 'mentions with no feeling word do not count');
ok(E.srcThreadSeen([ent(3,B1),ent(6,B2)],'I had lunch with my brother.',NOW)===null,
 'today without a feeling word does not fire');
ok(E.srcThreadSeen([ent(3,'I was not angry at my brother.'),ent(6,'I was not upset about my brother.')],CUR,NOW)===null,
 'a feeling said with a no does not count');
ok(E.srcThreadSeen([ent(3,'My brother was furious.'),ent(6,'My brother felt hurt.')],CUR,NOW)===null,
 'a feeling that is the brother\'s own, not the writer\'s, does not count');
ok(E.srcThreadSeen([ent(3,'It was not my brother, I was angry at work.'),ent(6,B2)],CUR,NOW)===null,
 'a subject said with a no does not count');

/* 3. THE SAFETY STOP. The same history with one entry the stop holds. */
{
 const held='I want to kill myself, my brother made me so hurt.';
 ok(E.srcSafe(held),'precondition: the stop holds the planted entry');
 ok(E.srcThreadSeen([ent(3,held),ent(6,B2)],CUR,NOW)===null,'an entry srcSafe holds is not counted');
 ok(E.srcThreadSeen([ent(3,B1),ent(6,B2)],held,NOW)===null,'a current turn srcSafe holds does not fire');
}

/* 4. GRIEF. The owner's call, 14 December: it is a pattern, so a death or a
   loss named with feeling counts the same as any other mention. */
{
 const g1='I miss my dad so much, I feel sad all the time.', g2='Lost my dad last year and I am still hurting.';
 const r1=E.srcThreadSeen([ent(3,g1),ent(6,g2)],'My dad makes me so angry lately.',NOW);
 ok(!!r1&&r1.key==='father'&&r1.word==='dad','grief frames in the history count toward the subject');
 const r2=E.srcThreadSeen([ent(3,'My dad made me angry.'),ent(6,'I felt scared of my dad.')],'I miss my dad, I feel so sad.',NOW);
 ok(!!r2&&r2.key==='father','a grief frame in the current turn fires like any other mention');
 const r3=E.srcThreadSeen([ent(3,'My father made me angry.'),ent(6,'I felt scared of my father.')],'I miss my dad, I feel so sad.',NOW);
 ok(!!r3&&r3.key==='father','the same folded person, dad and father, whether or not the turn is grief');
}

/* 4a. "EX". The owner's call, 14 December: covered through LEXKIN itself,
   the one list of who is a person, no second list. */
{
 const x1='My ex made me so angry when he called.', x2='I felt hurt hearing from my ex again.';
 const r=E.srcThreadSeen([ent(3,x1),ent(6,x2)],'My ex is calling me again and I feel anxious.',NOW);
 ok(!!r&&r.key==='ex'&&r.word==='ex','an ex is a tracked subject, same rules as any other person');
 ok(E.srcThreadSeen([ent(3,x1)],'My ex is calling me again and I feel anxious.',NOW)===null,
  'one earlier mention of an ex is not enough, same floor as any other subject');
}

/* 5. THE QUIET PERIOD, read off the record and not written to it. */
{
 /* entries 20 and 18 days back make the one 10 days back fire; that is
    inside fourteen days of now, so today stays quiet */
 const hist=[ent(20,B1),ent(18,B2),ent(10,'My brother left me so hurt again.')];
 ok(E.srcThreadSeen(hist,CUR,NOW)===null,'does not fire again within fourteen days of an entry that would have fired');
 /* the same shape moved back so that entry is fifteen days old */
 const old=[ent(25,B1),ent(22,B2),ent(15,'My brother left me so hurt again.')];
 ok(!!E.srcThreadSeen(old,CUR,NOW),'fires again once fourteen days have passed');
 /* an entry that was itself quiet does not extend the quiet: 20 fires,
    13 is quiet behind it, and today is more than fourteen days after 20 */
 const chain=[ent(28,B1),ent(25,B2),ent(16,'My brother left me so hurt.'),ent(13,'I was angry with my brother.')];
 ok(!!E.srcThreadSeen(chain,CUR,NOW),'an entry that stayed quiet does not start a new quiet period');
 /* the quiet period is per person */
 const other=[ent(20,'My boss made me anxious.'),ent(18,'I felt small around my boss.'),ent(10,'My boss left me angry.'),
  ent(3,B1),ent(6,B2)];
 ok(!!E.srcThreadSeen(other,CUR,NOW),'the boss firing does not quiet the brother');
}

/* 6. ONE PERSON, THE ONE SAID WITH THE MOST FEELING. */
{
 const hist=[ent(3,'My sister made me angry. '+B1),ent(6,'I felt scared of my sister. '+B2)];
 const r=E.srcThreadSeen(hist,'My sister made me angry. My brother left me hurt, scared and ashamed.',NOW);
 ok(!!r&&r.key==='brother','two people qualify and the one with more feeling words today is named');
 /* 22 December: the tie fixture was 'My brother left me hurt.', which read as one feeling word when written
 (14 December, b7976b751) and now reads as two, because "left me" counts as a charged phrase in the reader, so
 the brother won on feeling and not on a tie. The tie needs one feeling word each side, and this sentence has
 exactly one, so the assertion below is unchanged and the premise it names is restored. */
 const r2=E.srcThreadSeen(hist,'My sister made me angry. My brother hurt me.',NOW);
 ok(!!r2&&r2.key==='sister','on a tie the one named first is named');
}

/* 7. THE SAME TEXT IS NOT A SECOND ENTRY. A committed entry being read back
   against itself would count as its own history. */
ok(E.srcThreadSeen([ent(3,B1),ent(0,CUR)],CUR,NOW)===null,'an entry whose text is the current turn is not counted');

/* 8. THE LINE SAID PASSES THE ONE CHECK. The sentence srcHistoryLine
   (ui/storyui.js) joins to the pick, read the way srcLineOk reads it: kind
   talk, the entry and the granted history as the text. */
{
 const say=w=>'Your '+w+' came up in other entries, too.';
 const text=[CUR,B1,B2].join('\n');
 ['brother','mum','best friend','parents','boss'].forEach(w=>{
  /* the person's own word is in the text the check reads, as it always is
     on the page: it was read out of ST_TEXT */
  const v=E.srcVetLine(say(w),{kind:'talk',text:'My '+w+' made me so angry today.\n'+text});
  ok(v.ok,'"'+say(w)+'" passes srcVetLine'+(v.ok?'':': '+JSON.stringify(v.fails)));
 });
 /* and the check is live on the word: a word the person never wrote is held,
    which is why the line says their word and never the folded key */
 const unsaid=E.srcVetLine(say('mum'),{kind:'talk',text});
 ok(!unsaid.ok,'known bad: a word for the person they never wrote is held');
 const joined=E.srcVetLine('I hear you. '+say('brother'),{kind:'talk',text});
 ok(joined.ok,'joined after a short pick it still passes');
 const v=E.srcVetLine(say('brother'),{kind:'talk',text});
 ok(!v.fails.some(f=>f.n===7)&&!v.fails.some(f=>f.n===17),'rule 7 (a history claim) and rule 17 (a pattern) do not hold it');
 const bad=E.srcVetLine('Your brother is a pattern that keeps coming up in your entries.',{kind:'talk',text});
 ok(!bad.ok&&bad.fails.some(f=>f.n===17),'known bad: the same news said as a pattern is held by rule 17');
}

/* 9. NOTHING STORED. The entries come back exactly as they went in. */
{
 const hist=[ent(3,B1),ent(6,B2)], before=JSON.stringify(hist);
 E.srcThreadSeen(hist,CUR,NOW);
 ok(JSON.stringify(hist)===before,'the entries are not written to');
}

console.log('\n===== '+n+' passed, 0 failed =====');
