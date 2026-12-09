(()=>{'use strict';
const scenes=[...document.querySelectorAll('.scene')], nav=[...document.querySelectorAll('.nav a')], reduce=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), smooth=v=>{v=clamp(v);let a=0,b=1;for(let n=0;n<15;n++){let u=(a+b)/2,x=3*(1-u)*(1-u)*u*.2+3*(1-u)*u*u*.2+u*u*u;if(x<v)a=u;else b=u;}let u=(a+b)/2;return 3*(1-u)*(1-u)*u*.8+3*(1-u)*u*u+u*u*u;}, ramp=(t,a,b)=>smooth((t-a)/(b-a)), mix=(a,b,u)=>a+(b-a)*u;
const clocks=scenes.map(()=>0), durations=scenes.map(s=>+s.dataset.duration);let active=0,paused=false,prev=performance.now(),raf=0;
const colors=['#ffefd2','#f7c790','#f2a078','#e67d6e','#c95350'];
const openD='M-5 -2 V-6 A5 5 0 0 1 5 -6 L8 -9', closedD='M-5 -2 V-6 A5 5 0 0 1 5 -6 V-2';
function marker(m,t,amount,stage=0,lock='keep',echo=true){
 amount=clamp(amount);m.style.opacity=amount.toFixed(3);m.dataset.state=String(stage);const core=m.querySelector('.core'), heat=m.querySelector('.heat'), ring=m.querySelector('.echo'), sh=m.querySelector('.shackle');
 let phase=((t%2.35)+2.35)%2.35/2.35;let r=core?+core.getAttribute('r'):10;
 if(core){core.style.fill=stage<0?'#7acfc1':colors[clamp(stage,0,4)];core.style.opacity=String(.7+.3*Math.sin(Math.PI*phase));}
 if(heat){heat.style.fill=stage<0?'#71cbbb':colors[clamp(stage,0,4)];heat.style.opacity=String(amount*(.07+Math.max(stage,0)*.05));}
 if(ring){ring.style.transform=`scale(${.65+phase*1.2})`;ring.style.opacity=echo?String((1-phase)*.88*amount):'0';ring.style.stroke=stage<0?'#6bbeb2':colors[clamp(stage,0,4)];}
 if(sh&&lock!=='keep')sh.setAttribute('d',lock==='open'?openD:closedD);
 if(m.querySelector('.jaw')){let gap=11-stage*2; m.querySelector('.jaw').setAttribute('d',`M-9 ${-gap} H9 M-9 ${gap} H9 M-4 ${-gap-4} L0 ${-gap} L4 ${-gap-4} M-4 ${gap+4} L0 ${gap} L4 ${gap+4}`);}
}
function fibre(svg,weight,opacity,color,pulse,t){let g=svg.querySelector('.fibres'), p=svg.querySelector('.travel');g.style.strokeWidth=String(weight);g.style.opacity=String(opacity);g.style.stroke=color;p.style.opacity=String(clamp(pulse));p.style.strokeDashoffset=String(-(t*.38%1));p.style.stroke=color;}
// Preserve every pixel of the approved character and keep all nerve graphics attached to it.
// These are area-preserving screen-space pose blocks, not a 3-D rig or anatomical validation.
function pose(s,i,t){let a=0, b=0, delay=0; const q=(x,y)=>ramp(t,x,y);
 if(i===0){a=-1.6*q(2.1,3.3)+.8*q(5.4,7.4);b=.7*q(2.8,4.1);}
 if(i===1){a=-.5-1.6*q(3,7)+.8*q(9,11);b=1.2*q(3.5,8);}
 if(i===2){let k=Math.min(2,Math.floor(t/4.25)), l=t-k*4.25;let x=ramp(l,.12,.85)*(1-.65*ramp(l,2.8,4.2));a=-k*.9-(1.3+k*.55)*x;b=k*.6+x*.8;}
 if(i===3){a=-3.4*q(0,10);b=2.2*q(1,10);}
 if(i===4){a=-2-2.5*q(1,12);b=2.8*q(1,12);}
 s.querySelectorAll('.figure-layer').forEach((el,j)=>{let aa=a,bb=b;if(i===5){let k=q(1,11);aa=(j===0?-4.5:1.8)*k;bb=(j===0?2.5:-1.0)*k;}el.style.transform=`rotate(${aa.toFixed(3)}deg) skewX(${bb.toFixed(3)}deg)`;el.dataset.poseAngle=aa.toFixed(3);});
}
const waveCache=new WeakMap();
function wave(svg,stage,t){const path=svg.querySelector('.fibres path');if(!waveCache.has(path)){let L=path.getTotalLength(),pts=[];for(let i=0;i<=48;i++){let f=i/48,z=path.getPointAtLength(f*L),z2=path.getPointAtLength(Math.min(L,f*L+.4)),z1=path.getPointAtLength(Math.max(0,f*L-.4));let dx=z2.x-z1.x,dy=z2.y-z1.y,d=Math.hypot(dx,dy)||1;pts.push([z.x,z.y,-dy/d,dx/d,f]);}waveCache.set(path,{pts,d:path.getAttribute('d')});}let {pts,d}=waveCache.get(path);let amp=stage<=0?0:Math.min(6,stage*1.4);let out=amp===0?d:pts.map(([x,y,nx,ny,f],j)=>{let off=amp*Math.sin(Math.PI*f)*Math.sin((f*(3+stage*.8)-t*.65)*Math.PI*2);return `${j?'L':'M'}${(x+nx*off).toFixed(2)} ${(y+ny*off).toFixed(2)}`}).join(' ');path.setAttribute('d',out);svg.querySelector('.travel').setAttribute('d',out);}
function render(i,t){const s=scenes[i];t=clamp(t,0,durations[i]);s.dataset.time=t.toFixed(3);pose(s,i,t); const nets=[...s.querySelectorAll('.network')];const marks=svg=>[...svg.querySelectorAll('.mark')];
 if(i===0){let v=ramp(t,.8,2), settle=ramp(t,6,8);fibre(nets[0],1.5+.6*v,.32+.4*v,'#f9e6ae',.7*v*(1-settle),t);marker(marks(nets[0])[0],t,v,0,'keep');}
 if(i===1){fibre(nets[0],2,.44+.25*ramp(t,1,9),'#fff0c1',.5*ramp(t,1,2),t);marks(nets[0]).forEach((m,j)=>{let a=.8+j*1.65,st=j%2===0?2:0;marker(m,t-a,ramp(t,a,a+.65),st,j%2===0?'closed':'open');});}
 if(i===2){let cyc=Math.min(2,Math.floor(t/4.25)), local=t-cyc*4.25;let v=ramp(local,.2,.9)*(1-.5*ramp(local,3,4));s.querySelectorAll('.context-beat').forEach((g,j)=>{g.style.opacity=j===cyc?String(.35+.65*v):'.22';});fibre(nets[0],1.8+cyc*.6,.45+.1*cyc,'#fbd0a0',ramp(local,.8,1.4)*(1-ramp(local,2.8,3.7)),t);marks(nets[0]).forEach((m,j)=>{let k=Math.floor(j/3);marker(m,t,ramp(t,k*4.25+1.4+(j%3)*.35,k*4.25+2+(j%3)*.35)*(k===cyc?1:.34),Math.min(3,k+1),'keep');});}
 if(i===3){let stage=Math.min(4,Math.floor(t/2));fibre(nets[0],1.8+stage*.7,.46+stage*.085,colors[stage],.45,t);marks(nets[0]).forEach((m,j)=>marker(m,t-j*.2,ramp(t,j*.55,j*.55+.7),stage,'keep'));s.dataset.severity=String(stage);}
 if(i===4){let stage=Math.min(4,Math.floor(t/2.4));fibre(nets[0],2+stage*.85,.4+stage*.13,colors[stage],.4,t);marks(nets[0]).forEach((m,j)=>{let a=j<7?j*1.1:3+(j-7)*1.1;marker(m,t-a,ramp(t,a,a+.8),stage,j<7&&(t>a+1)?'closed':'open');});s.dataset.locked=String(marks(nets[0]).slice(0,7).filter((m,j)=>t>j*1.1+1).length);}
 if(i===5){let step=Math.min(4,Math.floor(t/2.4));let down=[50,40,30,20,15][step],up=[50,60,70,80,85][step];s.dataset.down=String(down);s.dataset.up=String(up);nets.forEach((svg,j)=>{let left=j===0, stage=step===0?0:left?step:-1;let color=step===0?'#f9e6ae':left?colors[step]:'#80d1c7';fibre(svg,step===0?2:left?2+step*.8:Math.max(1.4,2.8-step*.35),step===0?.6:left?.48+step*.11:.66,color,.35,t*(left?1+step*.15:1));marks(svg).forEach((m,k)=>{let seat=k<7;let a=seat?1:0.35;let opacity=seat?.8:Math.min(1,.15+step*.22);marker(m,t+k*.14,step===0?(seat?.8:0):left?opacity:(seat?.85:Math.max(0,.7-step*.17)),stage,step===0?'open':step===4?(left?'closed':'open'):(k<=step?(left?'closed':'open'):(left?'open':'closed')));});});s.querySelectorAll('.uni-proxy').forEach((o,j)=>{let c=step===0?'#9abed0':j===0?colors[step]:'#76cbbd';o.style.background=`radial-gradient(circle at 35% 30%,white,${c} 55%,#6795ad 100%)`;o.style.boxShadow=`0 0 ${12+step*3}px ${c}`;o.style.transform=j===0?`translateX(${Math.sin(t*9)*step*.7}px)`:`scale(${1+Math.sin(t*1.5)*.025})`;});}
 if(i===0){wave(nets[0],.55*ramp(t,2,4),t);}
 if(i===2){let k=Math.min(2,Math.floor(t/4.25)),l=t-k*4.25;let onset=[1.15,.8,.38][k];let a=ramp(l,onset,onset+.45);marker(marks(nets[0])[1],t,Math.max(k*.27,a),k+1,'keep');wave(nets[0],1+k*.8,t);s.dataset.recurrence=String(k+1);s.dataset.anchor='solar';}
 if(i===3){let stage=Math.min(4,Math.floor(t/2));wave(nets[0],stage,t);marks(nets[0]).forEach(m=>{let sh=m.querySelector('.shackle');if(sh)sh.setAttribute('d',stage<2?openD:stage===2?'M-5 -2 V-6 A5 5 0 0 1 5 -6 L5 -4':closedD);});s.dataset.nerveState=stage<2?'open':stage===2?'impaired':'blocked';}
 if(i===4){let k=Math.min(2,Math.floor(t/4)),l=t-k*4;s.querySelectorAll('.context-beat').forEach((g,j)=>g.style.opacity=j===k?String(.5+.5*ramp(l,0,.55)):'.13');wave(nets[0],Math.min(4,Math.floor(t/2.4)),t);s.dataset.context=String(k);}
 if(i===5){let k=Math.min(4,Math.floor(t/2.4));wave(nets[0],k,t);wave(nets[1],Math.max(0,1-k*.3),t);}
}
// B11 review: one active scene, synchronized controls, static reduced-motion state.
function setActive(i){if(i===active)return;active=i;nav.forEach((a,j)=>{a.classList.toggle('active',j===i);if(j===i)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});clocks[i]=0;render(i,reduce.matches?durations[i]:0);}
function frame(now){let dt=Math.max(0,Math.min(.08,(now-prev)/1000));prev=now;if(!paused&&!reduce.matches&&!document.hidden&&clocks[active]<durations[active]){clocks[active]=Math.min(durations[active],clocks[active]+dt);render(active,clocks[active]);}raf=requestAnimationFrame(frame);}
scenes.forEach((s,i)=>render(i,reduce.matches?durations[i]:0));nav[0].classList.add('active');nav[0].setAttribute('aria-current','location');
// Evaluate every scene together: observer callbacks may contain only changed entries.
function chooseScene(){let center=window.innerHeight/2,best=-1,distance=Infinity;scenes.forEach((s,i)=>{let r=s.getBoundingClientRect();if(r.bottom<=0||r.top>=window.innerHeight)return;let d=Math.abs((r.top+r.bottom)/2-center);if(d<distance){best=i;distance=d;}});if(best>=0)setActive(best);}
let pending=false;function scheduleScene(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;chooseScene();});}
window.addEventListener('scroll',scheduleScene,{passive:true});window.addEventListener('resize',scheduleScene,{passive:true});scheduleScene();
const pause=document.querySelector('#pause'), replay=document.querySelector('#replay');
function setPaused(v){paused=Boolean(v);pause.textContent=paused?'Resume motion':'Pause motion';pause.setAttribute('aria-pressed',String(paused));prev=performance.now();}
pause.addEventListener('click',()=>setPaused(!paused));replay.addEventListener('click',()=>{if(reduce.matches)return;clocks[active]=0;render(active,0);prev=performance.now();});
function updatePreference(){pause.disabled=reduce.matches;replay.disabled=reduce.matches;scenes.forEach((s,i)=>render(i,reduce.matches?durations[i]:clocks[i]));prev=performance.now();}
reduce.addEventListener('change',updatePreference);updatePreference();document.addEventListener('visibilitychange',()=>{prev=performance.now();});
// Deterministic review API; no user data or network calls.
window.ATUNED_MOTION={seek(i,t){if(!Number.isInteger(i)||i<0||i>=scenes.length||!Number.isFinite(t))throw new RangeError('Invalid scene or time');clocks[i]=clamp(t,0,durations[i]);render(i,reduce.matches?durations[i]:clocks[i]);},pause(v=true){setPaused(v);},active:()=>active,clocks:()=>clocks.slice(),durations:durations.slice()};raf=requestAnimationFrame(frame);
})();
