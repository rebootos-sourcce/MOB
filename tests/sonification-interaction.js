/* USA-01 isolated source interaction gate. Uses exact production functions
   with a controlled clock/audio sink, not browser or speaker acceptance.
   Run: node tests/sonification-interaction.js */
const fs=require('fs'),path=require('path');
const read=p=>fs.readFileSync(path.join(__dirname,'..','atuned_src','ui',p),'utf8');
function runSonificationInteraction(sound,map,wheel=read('ui.js')){
 function cut(s,a,b){var i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<=i)throw Error('missing source '+a);return s.slice(i,j);}
 const code=[
 'var REGISTER_LO=174,REGISTER_HI=1185;var CURP={ui:{}},RUN=null,COOLING=[],SFX_SESSION=true,SFX_DEAF=false,pressed=true,can=true,clock=10000,played=0,events=[];',
 'var Date={now:()=>clock};function sfxGestured(){return pressed;}function bedCan(){return can;}',
 cut(sound,'function sfxRoomHeld(){','/* WHETHER THE SWITCH'),
 cut(sound,'function sfxIsOn(){','/* the one writer'),
 cut(sound,'function sfxWhy(room){','/* ONE CONTEXT'),
 'var ATM_HOVER_EACH=1500;function atmPlay(k,o,soft){if(sfxWhy())return false;played++;events.push({k,o,soft});return k;}',
 cut(sound,'var SONIFY_HOVER_LAST=new Map();','/* One short presentation event'),
 'var BM={mode:"pattern"};function bmClose(){return true;}var wire=0;function sfx(){wire++;}function sonifyLink(){return {};}function sonifyPatternKey(){return "p";}function sonifyMode(){return "linear";}',
 'function sonifyRegister(t){return {key:t.kind+":"+t.id,hz:639};}function sonifyGroup(ids){return {key:"addresses:"+ids.join(","),members:ids.map(id=>({hz:639}))};}function sonifyNerve(){return {key:"nerve",hz:639};}',
 cut(map,'function bmSpark(i,cable){','var BM_SON_AT='),
 'return {why:sfxWhy,point:sonifyPoint,tap:bmSonTapAllowed,reading:bmSonReading,spark:bmSpark,events,counts:()=>({played,wire}),set:(p,v)=>{switch(p){case "mode":BM.mode=v;break;case "quiet":CURP.ui.quiet=v;break;case "on":SFX_SESSION=v;break;case "pressed":pressed=v;break;case "can":can=v;break;case "phase":RUN=v?{phase:v}:null;break;case "clock":clock=v;break;}}};'
 ].join('\n');
 const E=Function(code)();let checks=0;
 function eq(a,b,label){checks++;if(JSON.stringify(a)!==JSON.stringify(b))throw Error(label+': '+JSON.stringify(a)+' != '+JSON.stringify(b));}
 const r={key:'address:1',hz:396};
 for(const [p,v,w,reset] of [['on',false,'off',true],['quiet',true,'quiet',false],['phase','run','release',null],['pressed',false,'no press yet',true],['can',false,'no audio',true]]){
  E.set(p,v);eq(E.why(),w,p+' gate');eq(E.point(r),false,p+' point silent');E.set(p,reset);
 }
 eq(E.counts().played,0,'silent gates schedule no audio');
 eq(E.point(r),'hover','first allowed arrival');
 eq(E.events[0].o.registers,[396],'registered carrier');
 eq(E.point(r),false,'repeat suppressed');
 E.set('clock',11501);eq(E.point(r),'hover','arrival after dedupe');
 for(const x of [null,{key:'x',hz:null},{key:'x',hz:0},{key:'x',hz:1186},{key:'x',hz:173},{key:'x',members:[]},{key:'x',members:[{hz:396},null]},{key:'x',members:Array.from({length:9},(_,i)=>({hz:396+i}))}])eq(E.point(x),false,'unresolved or over-budget silent');
 eq(E.point({key:'g',members:[{hz:396},{hz:639},{hz:396}]}),'hover','group allowed');
 eq(E.events[2].o.registers,[396,639],'group deduped');
 const pk={place:{ids:[1]}};const cable={o:{},nids:[1],T:5};const seat={getAttribute:()=> 'heart'};
 /* CHANGED 22 December, owner ruling: the pain map is gone, so the Body has one mode. The second pass sets the old
    mode by hand and asks that it changes nothing, and the cable sounds both times. */
 eq(/BM\.mode/.test(map),false,'no Body mode left in the source');
 for(const mode of ['pattern','pain']){
  E.set('mode',mode);
  for(const pt of ['mouse','touch','pen',''])for(const trusted of [true,false])eq(E.tap({pointerType:pt,isTrusted:trusted}),trusted&&(pt==='touch'||pt==='pen'),'Body touch gate');
  eq(E.tap(null),false,'no event');
  eq(!!E.reading(pk,null),true,'Body point reads');
  eq(!!E.reading({},seat),true,'Body seat reads');
  eq(!!E.reading({nerve:{nm:'n'}},null),true,'Body nerve reads');
  /* CHANGED 2 January, owner: "I need a clean, elegant solution". The Body has no pattern hubs, so none takes precedence */
  E.spark(0,cable);
 }
 eq(E.counts().wire,2,'the cable sounds on both passes, there is no silent mode');
 // The production pointermove handlers may receive a held button even
 // without a corresponding pointerdown on their own surface (external drag).
 // Execute those exact handlers with controlled hit records and audio sinks.
 // The dial of points (ui/bodydial.js) is shut here, and shut it passes the pointer on.
 const runArrival=Function([
  "var performance={now:()=>10000},events=[],hit=null,wire=null,PAN=null,DRAG=null,S={},BM={mode:'pattern',drag:null,hoverFrom:'map'},BMG={places:[]},BM_SON_AT=null,BM_SON_WIRE=null,pr={classList:{remove(){}},style:{}},cv={style:{},addEventListener(k,f){this.move=f;}},sv={addEventListener(k,f){this.move=f;}};\nfunction bmDialMove(){return false;}function fieldFingers(){return 0;}function loc(e){return [e.clientX,e.clientY];}var at=loc;function hitTest(){return hit;}function wireOn(){return wire;}function wireTouch(w){if(w)events.push('wheel-wire');}function fieldSonHover(h){if(h)events.push('wheel-point');}function $(x){return pr;}function rlEcho(){}function describe(){return '';}function computeSeen(){}function probeAt(){}function bmPick(){return hit||{};}function bmMerMark(){return null;}function bmSonHover(pk,s){if(pk.place||pk.nerve||s)events.push('body-point');}function bmClose(){return true;}function sonifyPatternKey(o){return o.nm;}function bmSpark(){events.push('body-wire');}function bmTip(){}function bmPlaceTip(){return {};}function fmtPct(){return '';}function bmHubSay(){return '';}",
  cut(wheel,"cv.addEventListener('pointermove',function(e){","/* WHERE THE READOUT"),
  cut(map," sv.addEventListener('pointermove',function(e){"," sv.addEventListener('pointerleave'"),
  "return (surface,kind,pt,buttons,trusted,reset=true)=>{\n events=[];if(reset)BM_SON_WIRE=null;\n hit=kind==='point'?{k:'node',n:{i:1},place:{ids:[1]},v:'front'}:surface==='body'?{sab:{nm:'s',o:{nm:'s'},T:5},pi:0}:null;\n wire=kind==='wire'?{key:'w',ids:[1]}:null;BMG.places=hit&&hit.place?[hit.place]:[];\n const e={clientX:10,clientY:20,pointerType:pt,buttons,isTrusted:trusted,target:{closest(){return null;}}};\n (surface==='wheel'?cv:sv).move(e);return events.slice();\n};"
 ].join('\n'))();
 for(const surface of ['wheel','body'])for(const kind of ['point','wire'])
  for(const [pt,buttons,trusted] of [['mouse',0,true],['pen',0,true],['mouse',1,true],['pen',1,true],['touch',0,true],['mouse',0,false]]){
   const want=(pt==='mouse'||pt==='pen')&&!buttons&&trusted?[surface+'-'+kind]:[];
   eq(runArrival(surface,kind,pt,buttons,trusted),want,'arrival '+[surface,kind,pt,buttons,trusted].join('/'));
  }
 // A blocked arrival must not consume a subsequent eligible cable entry.
 for(const [pt,buttons,trusted] of [['mouse',1,true],['pen',1,true],['touch',0,true],['mouse',0,false]]){
  runArrival('body','wire',pt,buttons,trusted);
  eq(runArrival('body','wire','mouse',0,true,false),['body-wire'],'Body cable after blocked '+[pt,buttons,trusted].join('/'));
 }
 return {checks,failures:0};
}
if(require.main===module)console.log(JSON.stringify(runSonificationInteraction(read('sound.js'),read('map.js'))));
module.exports=runSonificationInteraction;
