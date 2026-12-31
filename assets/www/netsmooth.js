// netsmooth.js: smoother remote player movement (20 updates a second, plus prediction between updates).
(function(){
'use strict';
let sock=null;
function attach(){const w=NET.ws;if(sock===w)return;sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t!=='ps'||!Array.isArray(m.l))return;const now=performance.now();
  for(const p of m.l){const r=NET.R[p.i];if(!r)continue;
   if(r.lt!==undefined){const dt=(now-r.lt)/1000,dx=p.x-r.sx,dy=p.y-r.sy;
    if(dt>.012&&dt<.6){if(Math.hypot(dx,dy)>70){r.vx=r.vy=0;r.x=p.x;r.y=p.y}
     else{const k=.5;let vx=(r.vx||0)*(1-k)+dx/dt*k,vy=(r.vy||0)*(1-k)+dy/dt*k;const s=Math.hypot(vx,vy);if(s>260){vx*=260/s;vy*=260/s}r.vx=vx;r.vy=vy}}}
   r.sx=p.x;r.sy=p.y;r.lt=now}})}
const u0=upd;
upd=function(dt){
 if(typeof NET!=='undefined'&&NET.R){if(NET.ws!==sock)attach();const now=performance.now();
  for(const k in NET.R){const r=NET.R[k];if(r.lt===undefined)continue;const age=(now-r.lt)/1000;
   if(age>.3){r.vx=0;r.vy=0}const a=Math.min(.12,age);r.tx=r.sx+(r.vx||0)*a;r.ty=r.sy+(r.vy||0)*a}}
 u0(dt)};
})();
