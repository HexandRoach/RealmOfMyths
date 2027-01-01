// monsmooth.js (1.0.49): server monsters are drawn a little in the past and interpolated between the 10 per second server updates.
(function(){'use strict';
if(typeof NET==='undefined'||typeof upd!=='function')return;
let sock=null;const BUF=new Map(),DELAY=150;
function attach(){const w=NET.ws;if(sock===w)return;sock=w;BUF.clear();if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t!=='rs'||!Array.isArray(m.e))return;const now=performance.now();
  for(const q of m.e){let b=BUF.get(q[0]);if(!b){b=[];BUF.set(q[0],b)}const l=b[b.length-1];if(l&&Math.hypot(q[2]-l.x,q[3]-l.y)>160)b.length=0;b.push({t:now,x:q[2],y:q[3]});if(b.length>8)b.shift()}})}
function pose(s,rt){let i=0;while(i<s.length&&s[i].t<=rt)i++;
 if(i===0)return{x:s[0].x,y:s[0].y};
 if(i===s.length){const a=s[s.length-2]||s[s.length-1],c=s[s.length-1],d=(c.t-a.t)||100,ex=Math.min(120,rt-c.t);return{x:c.x+(c.x-a.x)/d*ex,y:c.y+(c.y-a.y)/d*ex}}
 const a=s[i-1],c=s[i],f=(rt-a.t)/((c.t-a.t)||1);return{x:a.x+(c.x-a.x)*f,y:a.y+(c.y-a.y)*f}}
const u0=upd;upd=function(dt){u0(dt);if(NET.ws!==sock)attach();if(!BUF.size)return;const rt=performance.now()-DELAY,live=new Set();
 for(const e of en){if(!e.net)continue;live.add(e.net);const b=BUF.get(e.net);if(!b||!b.length)continue;const q=pose(b,rt);e.x=q.x;e.y=q.y}
 if(BUF.size>live.size+40)for(const k of BUF.keys())if(!live.has(k))BUF.delete(k)};
globalThis.MONSMOOTH={pose};
})();
