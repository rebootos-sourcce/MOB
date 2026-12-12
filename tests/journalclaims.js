#!/usr/bin/env node
/* ============================================================
   JOURNAL CLAIMS AFTER COMPOSITION, R04 P1-11, Agent 3 (evidence and
   knowledge). srcJournalClaimsOf (engine/sourceai.js) is the Journal
   surface's own half of CQAI-006's pattern (srcClaimsOf, engine/
   srctalk2.js, PR #289): a composed line is checked against what
   actually grounds it, after it is composed, never before.

   THE GAP THIS PROBES FIRST, per the method every real round here uses:
   write the adversarial case before building the fix, and confirm it
   currently fabricates (or say plainly that it already refuses). Probed:
   srcModelTake (engine/srcmodel.js) only checks a model-composed line's
   shape, never whether it is about what the entry said. A line naming a
   feeling the entry never wrote passes it clean. That is still true after
   this file lands, by design (srcModelTake's job is shape, not grounding)
   and is exactly why srcJournalClaimsOf exists as a second, explicit step.

   No count is typed into this file. Read the count off the run.
   ============================================================ */
const assert=require('node:assert/strict');
const path=require('node:path');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
let n=0;
function ok(c,m){n++;if(!c)throw new Error('FAIL: '+m);console.log('  ok    '+m);}

/* 1. THE GAP, CONFIRMED BEFORE THE FIX. A model-composed line can name
   something the entry never said, and the existing shape check lets it
   through clean: nothing before this file could tell the difference. */
{
 const entry='I was late to the meeting again.';
 const fabricated='I can hear how devastated and betrayed you feel about this.';
 const shapeOk=E.srcModelTake(fabricated,false);
 ok(shapeOk===fabricated,'srcModelTake alone passes a fabricated line clean: the gap P1-11 names is real');
 const heard=E.srcHear(entry);
 const claims=E.srcJournalClaimsOf(fabricated,heard);
 ok(claims.length===1&&claims[0].text===fabricated,'one claim, text unchanged');
 ok(claims[0].evidenceIds.length===0,'nothing in the entry backs "devastated" or "betrayed": evidenceIds is empty, the honest refusal srcClaimsOf already uses for an ungrounded Insight segment');
}

/* 2. A LINE GROUNDED IN WHAT WAS ACTUALLY HEARD gets real evidenceIds,
   each one built from the entry's own quoted word and nothing else. */
{
 const heard=E.srcHear('I was furious at him. Still furious tonight.');
 const grounded='You said "furious" again tonight.';
 const claims=E.srcJournalClaimsOf(grounded,heard);
 ok(claims[0].evidenceIds.length===1,'the one word the line actually echoes is the one evidence id');
 ok(claims[0].evidenceIds[0].indexOf('furious')>=0,'the id carries the person\'s own exact word');
 ok(claims[0].evidenceIds[0].indexOf('entry:')===0,'the id is scoped to this entry, never a canon name');
}

/* 3. NEVER A CANON NAME. The function has no access to NODES, canon.js
   or trace.js: a line that happens to use a canon-sounding word with
   nothing behind it in the entry gets no evidence for it either. This is
   structural (no import exists to leak), checked here as behaviour. */
{
 const heard=E.srcHear('I was furious at him.');
 const canonWord='This sits at your Solar Plexus, the seat of Fear.';
 const claims=E.srcJournalClaimsOf(canonWord,heard);
 ok(claims[0].evidenceIds.length===0,'a canon-shaped sentence with nothing the person actually said behind it gets no evidence: Journal never cites canon (P1-12)');
}

/* 4. NOTHING HEARD YET. An opener or a social turn (hello, thanks) has
   no seats at all; the honest answer is empty, never invented support. */
{
 ok(E.srcJournalClaimsOf('Hello. How are you today?',E.srcHear('')).every(c=>c.evidenceIds.length===0),
  'a social turn with nothing heard cites nothing, same as an ungrounded Insight segment');
 ok(E.srcJournalClaimsOf('',null)[0].evidenceIds.length===0,'null heard, empty line: still the honest empty, never a thrown error');
}

/* 5. MULTIPLE SEATS, EACH WORD ITS OWN ID, NO DUPLICATES. */
{
 const heard=E.srcHear('My chest was tight and my jaw was tight too.');
 const claims=E.srcJournalClaimsOf('You said your chest and your jaw were both tight.',heard);
 ok(claims[0].evidenceIds.filter(x=>x.indexOf('tight')>=0).length>=1,'the shared word is cited');
 ok(new Set(claims[0].evidenceIds).size===claims[0].evidenceIds.length,'no id repeated');
}

/* 6. SAME SHAPE AS srcClaimsOf, so a caller can treat both surfaces the
   same way (P1-12: shared identity and intent handling, separate scope). */
{
 const a=E.srcJournalClaimsOf('x',E.srcHear(''))[0];
 ok(Object.prototype.hasOwnProperty.call(a,'text')&&Object.prototype.hasOwnProperty.call(a,'evidenceIds'),
  'same {text,evidenceIds} shape srcClaimsOf already returns');
}

console.log('\n===== JOURNALCLAIMS '+n+'/'+n+' passed =====');
