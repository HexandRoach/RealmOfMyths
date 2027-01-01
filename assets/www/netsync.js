// netsync.js (1.0.47): remote players are drawn about 110 ms in the past and interpolated between server snapshots, and a dying player tells the server right away.
(function(){'use strict';
if(typeof NET==='undefined'||typeof upd!=='function')return;
let sock=null;const BUF={},DELAY=110;
function attach(){const w=NET.ws;if(sock===w)return;sock=w;for(const k in BUF)delete BUF[k];if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t!=='ps'||!Array.isArray(m.l))return;const now=performance.now();
  for(const p of m.l){let b=BUF[p.i];if(!b)b=BUF[p.i]={s:[]};const last=b.s[b.s.length-1];
   if(last&&Math.hypot(p.x-last.x,p.y-last.y)>120)b.s.length=0;
   b.s.push({t:now,x:p.x,y:p.y});if(b.s.length>12)b.s.shift()}})}
function pose(s,rt){let i=0;while(i<s.length&&s[i].t<=rt)i++;
 if(i===0)return{x:s[0].x,y:s[0].y,vx:0,vy:0};
 if(i===s.length){const a=s[s.length-2]||s[s.length-1],c=s[s.length-1],d=(c.t-a.t)||50;let vx=(c.x-a.x)/d*1000,vy=(c.y-a.y)/d*1000;const sp=Math.hypot(vx,vy);if(sp>260){vx*=260/sp;vy*=260/sp}
  const ex=Math.min(150,rt-c.t)/1000;return{x:c.x+vx*ex,y:c.y+vy*ex,vx,vy}}
 const a=s[i-1],c=s[i],d=(c.t-a.t)||1,f=(rt-a.t)/d;return{x:a.x+(c.x-a.x)*f,y:a.y+(c.y-a.y)*f,vx:(c.x-a.x)/d*1000,vy:(c.y-a.y)/d*1000}}
const u0=upd;upd=function(dt){u0(dt);if(!NET.R)return;if(NET.ws!==sock)attach();const rt=performance.now()-DELAY;
 for(const k in NET.R){const r=NET.R[k],b=BUF[k];if(!b||!b.s.length)continue;const q=pose(b.s,rt);r.x=q.x;r.y=q.y;const sp=Math.hypot(q.vx,q.vy);r.tx=q.x+(sp>25?q.vx*.06:0);r.ty=q.y+(sp>25?q.vy*.06:0)}
 for(const k in BUF)if(!NET.R[k])delete BUF[k]};
if(typeof die==='function'){const d0=die;die=function(){try{if(NET.st==='on'&&NET.ws&&NET.ws.readyState===1)NET.ws.send(JSON.stringify({t:'gone'}))}catch(e){}return d0.apply(this,arguments)}}
globalThis.NETSYNC={pose};
})();
