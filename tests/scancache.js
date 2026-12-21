/* ============================================================
   THE STORY SCAN CACHE, HEADLESS. engine/sniff.js, 20 December.

   Typing into the journal scanned the same entry several times per keystroke
   (srcPaint reaches parseStory through evLedger, srcHear and srcLedgerNow).
   scanStory now keeps its last answer. Three things must hold for that to be
   safe, and each is a check below:

     identical   on a corpus, the memoised scan equals the uncached scan
                 (scanStoryRaw), hit for hit and field for field, on the first
                 call and on the repeat
     private     a caller that writes on the hits it was handed changes
                 nothing the next caller sees
     invalidates a different text reads fresh, and so does a lexicon that
                 grew between two scans of the same text

   It also asserts the repeat is cheaper than a fresh scan, which is the whole
   reason the cache exists. Node only, against engine.js. It fails on the
   build before the cache because scanStoryRaw does not exist there.
   ============================================================ */
const path=require('path');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
let pass=0, fail=0;
const ok=(c,m)=>{if(c){pass++;}else{fail++;console.log('  FAIL '+m);}};
const j=v=>JSON.stringify(v);

ok(typeof E.scanStoryRaw==='function','the uncached scan is exported, so the cache can be held against it');
if(typeof E.scanStoryRaw!=='function'){console.log('\nscancache: '+pass+' passed, '+(fail)+' failed');process.exit(1);}

const base="My boss shouted at me in the meeting and my chest went tight, I felt my throat close and I wanted to run but I stayed and said nothing, and afterwards my stomach was in knots for hours. ";
const corpus=[
 '', ' ', 'hello', 'I felt calm', 'I was not calm at all', "I couldn't sleep again",
 'my jaw was so tight', 'chest tightness, foot pain, lower back tension',
 'my mother was always angry and I was afraid of her', 'I am not sad but I was sad once',
 base, base.repeat(4), base.repeat(20),
 'i feel a little sad and somewhat angry and very tired and fairly ashamed',
 'upper belly knot, shoulders tight, my father taught me to hide it',
];
E.SCAN_MEMO_RESET();
corpus.forEach(t=>{
 const fresh=E.scanStoryRaw(t);
 E.SCAN_MEMO_RESET();
 const first=E.scanStory(t), again=E.scanStory(t);
 ok(j(first)===j(fresh),'first scan equals the uncached scan: '+j(t.slice(0,40)));
 ok(j(again)===j(fresh),'repeat scan equals the uncached scan: '+j(t.slice(0,40)));
});
/* parseStory is what the product reads, so hold it too */
corpus.forEach(t=>{
 E.SCAN_MEMO_RESET();
 const a=j(E.parseStory(t)), b=j(E.parseStory(t));
 ok(a===b,'parseStory is the same on a repeat: '+j(t.slice(0,40)));
});

/* private: writing on a returned hit must not reach the next caller */
E.SCAN_MEMO_RESET();
const one=E.scanStory(base), snap=j(one);
ok(one.length>0,'the probe text reads something');
one.forEach(h=>{h.amt=-999;h.t='mutated';h.neg=true;});
one.length=0;
ok(j(E.scanStory(base))===snap,'a caller that edits its hits does not change the next answer');
ok(E.scanStory(base)!==E.scanStory(base),'each call hands back its own list');

/* invalidates on a different text */
E.SCAN_MEMO_RESET();
const A=j(E.scanStory('I felt calm')), B=j(E.scanStory('I felt furious'));
ok(A!==B,'a different text reads fresh');
ok(j(E.scanStory('I felt calm'))===A,'and coming back to the first text gives the first answer');

/* invalidates on a lexicon that grew */
const probe='I felt zzqxword today';
E.SCAN_MEMO_RESET();
const before=E.scanStory(probe);
ok(!before.some(h=>h.t==='zzqxword'),'the invented word reads nothing at first');
E.LEX.zzqxword=['root',10];
try{
 const after=E.scanStory(probe);
 ok(after.some(h=>h.t==='zzqxword'),'a row added to LEX between two scans of the same text is read');
}finally{delete E.LEX.zzqxword;}
ok(!E.scanStory(probe).some(h=>h.t==='zzqxword'),'and removing it is read too');

/* the point of it: a repeat costs far less than a scan */
const big=base.repeat(20);
const time=(f,n)=>{const t=process.hrtime.bigint();for(let i=0;i<n;i++)f();return Number(process.hrtime.bigint()-t)/1e6/n;};
E.SCAN_MEMO_RESET();E.scanStory(big);
const cached=time(()=>E.scanStory(big),20), raw=time(()=>E.scanStoryRaw(big),20);
ok(cached*3<raw,'a repeat scan of 3,700 characters costs under a third of a fresh one ('+cached.toFixed(2)+' ms against '+raw.toFixed(2)+' ms)');

/* and it survives the short scans a keystroke interleaves (the question being
   checked, a line of the thread): one remembered answer was evicted by each */
E.SCAN_MEMO_RESET();
const shorts=['I felt calm','hello there','my chest is tight now','what do you mean'];
const mixed=()=>{E.scanStory(big);shorts.forEach(t=>E.scanStory(t));};
mixed();
const mixedMs=time(mixed,20), rawMixed=time(()=>{E.scanStoryRaw(big);shorts.forEach(t=>E.scanStoryRaw(t));},20);
ok(mixedMs*3<rawMixed,'a long entry interleaved with short scans stays cached ('+mixedMs.toFixed(2)+' ms against '+rawMixed.toFixed(2)+' ms)');
E.SCAN_MEMO_RESET();
for(let i=0;i<20;i++)E.scanStory('entry number '+i+' I felt calm');
ok(j(E.scanStory('entry number 19 I felt calm'))===j(E.scanStoryRaw('entry number 19 I felt calm')),'the cache is bounded and still right after more texts than it holds');

console.log('\nscancache: '+pass+' passed, '+fail+' failed');
process.exit(fail?1:0);
