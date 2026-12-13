'use strict';
/* Browser acceptance and synthetic fixtures use this exact measurement.
   The optional environment is only supplied by the synthetic fixture. */
function pulseProbe(env){
 const w=env||{BM,REDUCED,requestAnimationFrame:f=>window.requestAnimationFrame(f),performance};
 return new Promise(res=>{const s=w.BM.sabs.find(x=>x.pulses.length);if(!s||w.REDUCED)return res(null);
  const u=s.pulses[0],t0=w.BM.t,w0=w.performance.now(),speed=0.07+0.15*Math.sqrt(s.T/10);
  let q=u.q,t=t0,err=0,travel=0,n=0,bad=0,turns=0,dir=s.dir;
  const delta=(a,b)=>((a-b+1.5)%1)-0.5;
  (function f(){const dt=w.BM.t-t;
   if(dt>0){const expected=speed*s.dir*dt;
    if(s.dir!==dir)turns++;
    if(dt>0.050001||(s.dir!==1&&s.dir!==-1)||!Number.isFinite(u.q))bad++;
    err+=Math.abs(delta(u.q,q)-expected);travel+=Math.abs(expected);
    q=u.q;t=w.BM.t;dir=s.dir;n++;}
   if(w.BM.t-t0<0.4&&w.performance.now()-w0<9000)return w.requestAnimationFrame(f);
   res({dt:w.BM.t-t0,n,bad,turns,relativeError:travel>0?err/travel:null});})();});
}
function pulsePass(p){return !!(p&&p.dt>=0.4&&p.n>=8&&p.bad===0&&p.relativeError!==null&&Number.isFinite(p.relativeError)&&p.relativeError<0.08);}
module.exports={pulseProbe,pulsePass};
