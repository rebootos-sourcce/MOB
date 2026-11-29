/* USA-01 isolated source interaction gate. Uses exact production functions
   with a controlled clock/audio sink, not browser or speaker acceptance.
   Run: node tests/sonification-interaction.js */
const fs=require('fs'),path=require('path');
const read=p=>fs.readFileSync(path.join(__dirname,'..','atuned_src','ui',p),'utf8');
function runSonificationInteraction(sound,map){
 function cut(s,a,b){var i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<=i)throw Error('missing source '+a);return s.slice(i,j);}
 const code=[
 'var CURP={ui:{}},RUN=null,COOLING=[],SFX_SESSION=true,SFX_DEAF=false,pressed=true,can=true,clock=10000,played=0,events=[];',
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
 for(const x of [null,{key:'x',hz:null},{key:'x',hz:0},{key:'x',hz:964},{key:'x',members:[]},{key:'x',members:[{hz:396},null]},{key:'x',members:Array.from({length:9},(_,i)=>({hz:396+i}))}])eq(E.point(x),false,'unresolved or over-budget silent');
 eq(E.point({key:'g',members:[{hz:396},{hz:639},{hz:396}]}),'hover','group allowed');
 eq(E.events[2].o.registers,[396,639],'group deduped');
 const pk={place:{ids:[1]}};const cable={o:{},nids:[1],T:5};const seat={getAttribute:()=> 'heart'};
 for(const mode of ['pattern','pain']){
  E.set('mode',mode);
  for(const pt of ['mouse','touch','pen',''])for(const trusted of [true,false])eq(E.tap({pointerType:pt,isTrusted:trusted}),mode==='pattern'&&trusted&&(pt==='touch'||pt==='pen'),'Body touch gate');
  eq(E.tap(null),false,'no event');
  eq(!!E.reading(pk,null),mode==='pattern','Body point mode');
  eq(!!E.reading({},seat),mode==='pattern','Body seat mode');
  eq(!!E.reading({nerve:{nm:'n'}},null),mode==='pattern','Body nerve mode');
  eq(E.reading({hub:{},place:{ids:[1]}},null),null,'hub precedence');
  E.spark(0,cable);
 }
 eq(E.counts().wire,1,'pain cable silent');
 return {checks,failures:0};
}
if(require.main===module)console.log(JSON.stringify(runSonificationInteraction(read('sound.js'),read('map.js'))));
module.exports=runSonificationInteraction;
