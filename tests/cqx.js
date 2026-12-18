/* CQX, Source AI at full quality, the build queue's items 5, 6 and 7
   (WHATS-RUNNING.md, "CQX master research document (R009)", 17 December).
   Headless, against the built engine.js, run from the repo root:

     node tests/cqx.js

   Every count printed is read off this run. Items 1 to 4 of the same queue
   are a second seat's and have their own gates; nothing here re-tests them. */
const fs=require('fs');
const path=require('path');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};

/* the source with its comments taken out, so a historical tag in a comment
   (CQAI-006, CQX orb) never reads as a string a person sees. Block comments,
   markup comments and whole line comments only: a // inside a string is a
   URL, and cutting from it would hide the rest of that line. */
const SRC_DIRS=['atuned_src/ui','atuned_src/shell','atuned_src/engine'];
const srcFiles=[];
const walk=d=>fs.readdirSync(d).forEach(f=>{const q=path.join(d,f);
 if(fs.statSync(q).isDirectory())walk(q);else if(/\.(js|html)$/.test(q))srcFiles.push(q);});
SRC_DIRS.forEach(walk);
const bare=f=>fs.readFileSync(f,'utf8').replace(/\/\*[\s\S]*?\*\//g,'').replace(/<!--[\s\S]*?-->/g,'')
 .split('\n').filter(l=>!/^\s*\/\//.test(l)).join('\n');

g('Q5 · SeekQ is the name a person reads, and it carries its meaning on hover and tap');
{
 const s=E.unpackOf('SeekQ');
 ok(typeof s==='string'&&/^SeekQ is /.test(s),'the table has a sentence for SeekQ, got '+JSON.stringify(s));
 ok(E.unpackOf('seekq')===s&&E.unpackKey('  SEEKQ ')==='seekq','the lookup folds case and space the way every other term does');
 ok(!/\d/.test(s),'the sentence names no number: the 100 binds the conduct and is never printed beside a person');
 ok(!/[\u2014\u2013]/.test(s),'no dash in it');
 ok(s!==E.unpackOf('cq')&&!/\bCQ\b/.test(s),'and it is not the CQ sentence, so the two names never read as one thing');
 /* the rename itself: no string a person can read says the retired names */
 const hits=[];
 srcFiles.forEach(f=>{const m=bare(f).match(/\b(CQAI|CQX)\b/g); if(m)hits.push(path.relative('.',f)+' '+m.join(','));});
 ok(hits.length===0,'no string outside a comment says CQAI or CQX, '+JSON.stringify(hits.slice(0,5)));
 const said=srcFiles.filter(f=>/\bSeekQ\b/.test(bare(f))).map(f=>path.relative('.',f));
 ok(said.length>=1&&said.every(f=>/gloss\.js$/.test(f)||/ui\//.test(f)),
  'SeekQ is written in the meaning table and on surfaces only, never as an engine identifier, '+JSON.stringify(said));
 console.log('  '+srcFiles.length+' source files read, SeekQ said in '+said.length);
}

g('Q6 · the trace proposal reads the ledger and the graph, and writes nothing');
{
 const {srcTraceProposal,evLedger,traceFromRecord,K2BAND}=E;
 /* a real record, read by the real engine, the same fixture shape
    tests/avatargraph-runtime.js uses */
 const mk=(text,extra)=>{const w=E.blankProfile('CQX proposal');w.id='cqx-proposal';
  E.CHILD.forEach(c=>w.axes[c.nm]={held:7,opp:0});
  w.story.entries=[Object.assign({t:'2026-10-01T00:00:00.000Z',text,imprints:3,bands:{},lex:E.LEX_VERSION},extra||{})];
  const v=E.validateProfile(JSON.parse(JSON.stringify(w))); return v.ok?v.profile:null;};
 const p=mk('I am afraid of losing my job and I feel scared and anxious every night.');
 ok(!!p,'the fixture record validates');
 const rd=E.read(p).reading, G=traceFromRecord(p,[],rd), G0=traceFromRecord(p);
 const NOW='I am afraid of losing my job. Still afraid. Scared again tonight.';
 const L=evLedger(NOW,p.story.entries,{});
 ok(!!L.thread,'the entry being written has a live thread, '+L.thread);

 /* READ ONLY, held three ways: the inputs byte for byte, the reading's own
    figures, and no writer named in the file's source */
 E.loadProfile(JSON.parse(JSON.stringify(p)));
 const r0=E.compute(), fig=r=>JSON.stringify([r.CQ,r.DQ,(r.sabs||[]).map(s=>s.nm+':'+s.w)]);
 const before=[JSON.stringify(G),JSON.stringify(L),JSON.stringify(p)];
 const res=srcTraceProposal(L,G,{});
 ok(JSON.stringify(G)===before[0],'the graph is unchanged by the call');
 ok(JSON.stringify(L)===before[1],'the ledger is unchanged by the call');
 ok(JSON.stringify(p)===before[2],'the record is unchanged by the call');
 ok(fig(E.compute())===fig(r0),'CQ, DQ and every saboteur result read the same after it');
 const deep=x=>{if(x&&typeof x==='object'){Object.freeze(x);Object.values(x).forEach(deep);}return x;};
 let threw=null; try{srcTraceProposal(deep(JSON.parse(before[1])),deep(JSON.parse(before[0])),deep({verdicts:[],asked:[]}));}catch(e){threw=e.message;}
 ok(threw===null,'it runs on frozen inputs, so it writes into none of them, '+threw);
 const body=fs.readFileSync('atuned_src/engine/srcpropose.js','utf8').replace(/\/\*[\s\S]*?\*\//g,'');
 const writers=['traceApply','traceAddNode','traceAddEdge','traceNodeAdd','traceEdgeAdd','traceRemoveEdge','S.law','S.charge','lawsIn','cqSum','compute(','.push(x','saveP','bindStore'];
 ok(writers.every(w=>body.indexOf(w)<0),'no writer is named in the file, '+writers.filter(w=>body.indexOf(w)>=0).join());

 /* THE PROPOSAL ITSELF */
 const pr=res.proposal;
 ok(!!pr,'a proposal is read for the live thread, '+JSON.stringify(res.why));
 if(pr){
  ok(pr.type===E.SRC_PROPOSE_RUNG&&pr.key==='saboteur:'+pr.id&&G.nodes.some(n=>n.type==='saboteur'&&n.id===pr.id),
   'it is a saboteur node the graph already holds, '+pr.key);
  ok(pr.seat===L.thread&&pr.band===K2BAND[L.thread],'at the seat the person is talking about now');
  ok(pr.via.length>0&&pr.via.every(k=>G.nodes.some(n=>'pattern:'+n.id===k&&n.seat===pr.band)
   &&G.edges.some(e=>e.from===k&&e.edge==='supports'&&e.to===pr.key)),
   'every address it cites sits at that seat and supports it in the graph, '+pr.via.join());
  ok(pr.state==='candidate'&&pr.ask===true&&pr.trace===E.evTraceSrc('candidate'),
   'unanswered it is a candidate, offered as a question, inferred in the graph\'s own words');
  ok(JSON.stringify(pr.evidence)===JSON.stringify(L.claims[L.thread].ev),'it cites the claim\'s own evidence ids from the ledger');
  /* behaviour first: a part a committed story reached outranks weight alone */
  const rivals=G.edges.filter(e=>e.edge==='supports'&&e.to.startsWith('saboteur:')&&pr.via.indexOf(e.from)<0
   &&G.nodes.some(n=>'pattern:'+n.id===e.from&&n.seat===pr.band)).map(e=>e.to);
  const toldParts=new Set(G.edges.filter(e=>e.edge==='supports'&&e.from.startsWith('story:')).map(e=>e.to));
  ok(pr.told||!rivals.some(k=>G.edges.some(e=>e.to===k&&toldParts.has(e.from))),
   'no rival a story reached is passed over for one it did not');

  /* the person's answers, through EV_VERDICT and EV_MOVES */
  const no=srcTraceProposal(L,G,{verdicts:[{key:pr.key,v:'no'}]});
  ok(!no.proposal||no.proposal.key!==pr.key,'after a no that pattern is never offered again');
  ok(no.held.some(h=>h.key===pr.key&&h.state==='rejected'),'and it is held as rejected, with the reason');
  const yes=srcTraceProposal(L,G,{verdicts:[{key:pr.key,v:'yes'}]});
  ok(yes.proposal&&yes.proposal.key===pr.key&&yes.proposal.state==='confirmed'&&yes.proposal.ask===false
   &&yes.proposal.trace==='user_confirmed','a yes confirms it, and a confirmed one is not asked again');
  const back=srcTraceProposal(L,G,{verdicts:[{key:pr.key,v:'no'},{key:pr.key,v:'yes'}]});
  ok(back.proposal&&back.proposal.key===pr.key&&back.proposal.state==='confirmed','a later yes reopens it, last one wins');
  const asked=srcTraceProposal(L,G,{asked:[pr.key]});
  ok(!asked.proposal||asked.proposal.key!==pr.key,'asked once with no answer, it is not pressed twice');
  const junk=srcTraceProposal(L,G,{verdicts:[{key:pr.key,v:'maybe'},{key:'saboteur:Nobody',v:'yes'},null]});
  ok(junk.proposal&&junk.proposal.key===pr.key&&junk.proposal.state==='candidate','an answer that is not one of the four, or about no pattern here, moves nothing');
 }

 /* THE SEAT'S OWN ANSWER WINS OVER ANY PATTERN AT IT */
 const Lno=evLedger(NOW,p.story.entries,{verdicts:[{seat:L.thread,v:'no'}]});
 const rno=srcTraceProposal(Lno,G,{});
 ok(!rno.proposal||rno.proposal.seat!==L.thread,'a no to the seat means no pattern is offered at that seat');
 const Lun=evLedger(NOW,p.story.entries,{verdicts:[{seat:L.thread,v:'unsure'}]});
 const run=srcTraceProposal(Lun,G,{});
 ok(!run.proposal||run.proposal.seat!==L.thread,'nor after "not sure"');

 /* NOTHING TO OFFER SAYS WHY */
 const none=[srcTraceProposal(null,G),srcTraceProposal(evLedger('',[],{}),G),srcTraceProposal(L,G0),srcTraceProposal(L,{nope:1})];
 ok(none.every(x=>x.proposal===null&&typeof x.why==='string'&&x.why.length>8),
  'no ledger, no thread, a graph read with no reading and no graph each return a reason, '+JSON.stringify(none.map(x=>x.why)));
 const ps=mk('I feel ashamed and my chest is tight when I speak up at work.'), Gs=traceFromRecord(ps,[],E.read(ps).reading);
 const Ls=evLedger('I feel ashamed again, so ashamed. My chest is tight.',ps.story.entries,{});
 const rs=srcTraceProposal(Ls,Gs,{});
 ok(rs.proposal===null&&/has a part at the /.test(rs.why||''),'a thread at a seat no saboteur reaches says so, '+Ls.thread+': '+rs.why);
 if(pr){
  const all=G.nodes.filter(n=>n.type==='saboteur'&&G.edges.some(e=>e.to==='saboteur:'+n.id&&pr.via.concat(
   G.nodes.filter(m=>m.type==='pattern'&&m.seat===pr.band).map(m=>'pattern:'+m.id)).indexOf(e.from)>=0)).map(n=>({key:'saboteur:'+n.id,v:'no'}));
  const done=srcTraceProposal(L,G,{verdicts:all});
  ok(done.proposal===null&&done.held.length===all.length&&/answered or already asked/.test(done.why||''),
   'with every saboteur at the seat turned down nothing is offered, and it says why, '+all.length+' held');
 }
 /* one record, one answer */
 ok(JSON.stringify(srcTraceProposal(L,G,{}))===JSON.stringify(res),'the same inputs read the same proposal');
 console.log('  thread '+L.thread+', proposal '+(pr?pr.key+' via '+pr.via.join(',')+(pr.told?' (story reached)':''):'none'));
}

g('Q7 · the CQ figure waits for the last law, and the ring says how much is in');
{
 const {cqSuff,CQ_SUFF,cqSpan,SINAMES,SI}=E;
 const of=SINAMES.length;
 ok(of===SI.length&&of>0,'the laws are read off the table, '+of);
 /* every count of answered laws, through the real compute(), on a real
    profile, the same way an intake fills them one by one */
 const rows=[];
 for(let n=0;n<=of;n++){
  const w=E.blankProfile('CQX ring'); w.id='cqx-ring';
  SINAMES.slice(0,n).forEach(l=>{w.laws[l]=8;});
  const v=E.validateProfile(JSON.parse(JSON.stringify(w)));
  if(!v.ok){rows.push({n,bad:v.why||'refused'});continue;}
  E.loadProfile(v.profile);
  const r=E.compute(), su=cqSuff(r), sp=cqSpan();
  rows.push({n,answered:r.answered,complete:r.complete,su,enough:sp.enough});}
 ok(rows.every(x=>!x.bad),'every fill validates, '+JSON.stringify(rows.filter(x=>x.bad)));
 const good=rows.filter(x=>!x.bad);
 ok(good.every(x=>x.answered===x.n),'compute reads each fill as that many laws answered');
 ok(good.every(x=>x.su.show===(x.n===of)),'the figure shows only once every law is in, never before');
 ok(good.every(x=>x.n===of||(x.su.word===CQ_SUFF[x.su.k]&&x.su.k===(x.n===0?'none':x.enough?'near':'few'))),
  'the word turns at the same half cqSpan calls enough, so the drill and the ring agree');
 ok(good.every(x=>x.su.answered===x.n&&x.su.of===of),'and it carries how many, against how many');
 const done=good.filter(x=>x.n===of)[0];
 ok(done&&done.su.word===null&&done.su.k==='read','complete, there is no word, only the figure');
 /* each word is reachable on hover and tap, with the count read off the table */
 Object.keys(CQ_SUFF).forEach(k=>{const word=CQ_SUFF[k], s=E.unpackOf(word,'suff');
  ok(s.indexOf(word+' means ')===0&&s.indexOf(' '+of+' laws')>0,'"'+word+'" has its sentence, '+JSON.stringify(s));
  ok(!/[\u2014\u2013]/.test(word+s)&&word.charAt(0)===word.charAt(0).toUpperCase()&&word.slice(1)===word.slice(1).toLowerCase(),
   '"'+word+'" is sentence case, no dash');});
 ok(new Set(Object.values(CQ_SUFF)).size===Object.keys(CQ_SUFF).length,'three states, three words');
 /* junk in, a word out, never a throw and never a figure */
 const junk=[null,undefined,{},{answered:'x'},{answered:NaN},{answered:5,complete:'yes'}].map(cqSuff);
 ok(junk.every(x=>x.show===false&&typeof x.word==='string'),'a reading that is not one shows no figure');
 /* the two surfaces ask it, and nothing else decides */
 const ui=fs.readFileSync('atuned_src/ui/ui.js','utf8'), face=fs.readFileSync('atuned_src/ui/srcface.js','utf8');
 ok(/cqSuff\(r\)/.test(ui)&&/unpackOf\(su\.word,'suff'\)/.test(ui),'the rail ring asks cqSuff and carries the word\'s meaning as its tooltip');
 ok(/cqSuff\(r\)/.test(face)&&/unpackOf\(SU\.word,'suff'\)/.test(face),'the Journal face\'s hover asks it too');
 console.log('  words by count: '+good.map(x=>x.n+':'+(x.su.word||'figure')).filter((s,i,a)=>i===0||s.split(':')[1]!==a[i-1].split(':')[1]).join('  '));
}

console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
