/* Standalone source-level gate. Run: node tests/sonification-contract.js
   Uses actual canonical declarations and release resolver, not a fixture. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const read=p=>fs.readFileSync(path.join(__dirname,'..','atuned_src',p),'utf8');
const nodes=read('engine/data/nodes.js'), figure=read('engine/data/figure.js'), practice=read('engine/data/practice.js');
const start=nodes.indexOf('const NODES=');
const end=nodes.indexOf('];',start)+2;
const insight=read('engine/insight.js'), leafAt=insight.indexOf('function leaves(o)'), leafEnd=insight.indexOf('/* THE SEAT',leafAt);
if(leafAt<0||leafEnd<0)throw Error('canonical leaves declaration not found');
const code='const PAL={};\n'+nodes.slice(start,end)+'\n'+figure.slice(figure.indexOf('var ANATHEAD='))+'\n'+practice.slice(practice.indexOf('var PMBANDS='))+'\n'+insight.slice(leafAt,leafEnd)+'\n'+read('engine/sonification.js')+'\n({NODES,FLOWSEAT,releaseRegister,sonifyRegister,sonifyGroup,sonifyLink,sonifyPatternIds,sonifyPatternKey,sonifyThread,sonifyEnvelope,sonifyAddressKey,sonifyNerve,sonifyBand});';
const E=vm.runInNewContext(code);
function runSonificationContract(E){
 var checks=0,eq=function(a,b,m){checks++;if(JSON.stringify(a)!==JSON.stringify(b))throw Error(m+': '+JSON.stringify(a)+' != '+JSON.stringify(b));};
 var yes=function(a,m){checks++;if(!a)throw Error(m);};
 var counts={linear:{assigned:0,unassigned:0},harmonic:{assigned:0,unassigned:0}}, modes=['linear','harmonic'];
 var snapshot=JSON.stringify([E.NODES,E.FLOWSEAT]);
 modes.forEach(function(mode){
  E.NODES.forEach(function(n){
   var r=E.sonifyRegister({kind:'address',id:n.i},mode), legacy=E.releaseRegister(n,mode);
   eq([r.hz,r.source],[legacy.hz,legacy.source],'release parity '+n.i+' '+mode);
   eq(r.key,'address:'+n.i,'stable address key');
   eq(r,E.sonifyRegister({kind:'address',id:n.i,x:123,y:456,charge:10,surface:'body'},mode),'presentation-independent result');
   if(r.hz===null){counts[mode].unassigned++;eq(r.source,'field-unassigned','unassigned provenance');}
   else {counts[mode].assigned++;yes(Number.isFinite(r.hz)&&r.hz>=174&&r.hz<=1185,'bounded carrier');
    /* the seven seats keep 396 to 963; only the four field anchors sit past them */
    yes(/^Field/.test(n.b)?r.source==='field-anchor':r.hz>=396&&r.hz<=963,'somatic carriers stay inside the seats');}
  });
  E.FLOWSEAT.forEach(function(s){
   var r=E.sonifyRegister({kind:'chakra',id:s.k},mode);
   eq([r.hz,r.key,r.source],[s.hz,'chakra:'+s.k,'seat-anchor'],'chakra anchor');
  });
  /* ONE TONE PER ADDRESS, ruled by the owner, 4 December. This held 108
     assigned and 4 unassigned, and 60 distinct carriers among the 108. */
  eq(counts[mode],{assigned:112,unassigned:0},'coverage');
  eq(new Set(E.NODES.map(function(n){return E.sonifyRegister({kind:'address',id:n.i},mode).hz;})).size,112,'one distinct tone per address');
  var group=E.sonifyGroup([112,1,2,1],mode);
  eq(group,E.sonifyGroup([2,1,112],mode),'group order and dedupe');
  eq(group.members.map(function(r){return r.id;}),[1,2,112],'retain every member');
  eq([group.members[2].hz,group.members[2].source],[174,'field-anchor'],'a field anchor carries its own tone');
  eq(E.sonifyLink('sab:example',[2,1],mode),E.sonifyLink('sab:example',[1,2],mode),'semantic link stable');
  yes(E.sonifyLink('sab:example',[1],mode).key!==E.sonifyLink('sab:other',[1],mode).key,'relationship identity separate');
  eq(E.sonifyLink('',[1],mode),null,'invalid relationship');
  eq(E.sonifyLink('sab:example',[113],mode),null,'invalid endpoint');
  var a=E.NODES[0],b=E.NODES[1],c=E.NODES[2],p={kind:'sab',nm:'same',parts:[a,b]},q={kind:'sab',nm:'same',parts:[a,c]},parent={kind:'cx',nm:'compound',parts:[p,q]};
  yes(E.sonifyPatternKey(p)!==E.sonifyPatternKey(q),'same-name patterns with different leaves do not alias');
  eq(E.sonifyPatternIds(parent),[1,2,3],'canonical leaves deduped');
  eq(E.sonifyThread(p,parent,.2).ids,[1,2],'compound outer leaves');
  eq(E.sonifyThread(a,p,0).key,E.sonifyThread(a,p,1).key,'tension does not change semantic identity');
  eq(E.sonifyLink('wire',[1],mode,0).members,E.sonifyLink('wire',[1],mode,1).members,'tension does not change register');
  eq(E.sonifyLink('wire',[1],mode,4).tension,1,'tension clamps high');
  eq(E.sonifyLink('wire',[1],mode,-3).tension,0,'tension clamps low');
  [null,{},[],{kind:'address',id:0},{kind:'address',id:113},{kind:'address',id:'1'},{kind:'address',id:1.5},{kind:'chakra',id:'Brow'},{kind:'nerve',id:1}].forEach(function(t){eq(E.sonifyRegister(t,mode),null,'invalid target');});
  [null,[],[1,113],[1,'2']].forEach(function(ids){eq(E.sonifyGroup(ids,mode),null,'invalid group');});
 });
 [null,'unknown','HARMONIC'].forEach(function(mode){eq(E.sonifyRegister({kind:'address',id:1},mode),null,'invalid mode');eq(E.sonifyGroup([1],mode),null,'invalid group mode');});
 var ev={key:'address:1',start:100,duration:80};
 eq(E.sonifyEnvelope(ev,'address:1',99),0,'before onset');
 eq(E.sonifyEnvelope(ev,'address:1',100),0,'onset');
 eq(E.sonifyEnvelope(ev,'address:1',140),1,'midpoint');
 eq(E.sonifyEnvelope(ev,'address:1',180),0,'expiration');
 eq(E.sonifyEnvelope(ev,'address:2',140),0,'other target');
 eq(E.sonifyEnvelope({key:'address:1',start:100,duration:0},'address:1',100),0,'invalid duration');
 eq(E.sonifyAddressKey([1]),'address:1','single address parity');
 eq(E.sonifyAddressKey([3,1,3]),'addresses:1,3','group canonical key');
 var nerveCases=[
 ['Optic nerves and chiasm',[76,79]],['Cardiac plexus, at the tracheal bifurcation, T4 to T5',[49,55,62]],
 ['Celiac plexus and ganglia, T12 to L1',[33,36]],['Lumbar plexus, L1 to L4, inside psoas',[1]],
 ['Cauda equina, the L2 to S5 roots below the cord',[8]],['Phrenic nerve, C3 to C5, to the diaphragm',[57]],
 ['Inferior mesenteric plexus, L3',[44]]];
 modes.forEach(function(mode){
  nerveCases.forEach(function(c){var r=E.sonifyNerve(c[0],mode);
   eq(r.members,E.sonifyGroup(c[1],mode).members,'explicit nerve register parity');
   eq(r.source,'anatomical-row','nerve mapping provenance');});
  ['Brain','Spinal nerves, 31 pairs, one at every level','toString',''].forEach(function(n){eq(E.sonifyNerve(n,mode),null,'unmapped nerve stays silent');});
  E.FLOWSEAT.forEach(function(x){var b=x.k==='eye'?'3rd Eye':x.n;eq(E.sonifyBand(b,mode),E.sonifyRegister({kind:'chakra',id:x.k},mode),'seat band parity');});
  eq(E.sonifyBand('unassigned',mode),null,'unassigned seat stays silent');
 });
 var different=E.NODES.filter(function(n){return E.sonifyRegister({kind:'address',id:n.i},'linear').hz!==E.sonifyRegister({kind:'address',id:n.i},'harmonic').hz;}).length;
 yes(different>0,'retain distinct models');eq(JSON.stringify([E.NODES,E.FLOWSEAT]),snapshot,'no canonical mutation');
 return {checks:checks,counts:counts,different:different};
}
if(require.main===module)console.log(JSON.stringify(runSonificationContract(E)));
module.exports=runSonificationContract;
