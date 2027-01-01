// ghostfix.js (1.0.70): if a shared-realm monster shoots at you but this game is not showing it (an invisible enemy), a red "?" marker shows where the shots came from for a moment and the spot is written to the ERROR LOG as a SYNC line.
(function(){'use strict';
if(typeof NET==='undefined'||typeof upd!=='function'||typeof drawWeapon!=='function'||typeof en==='undefined')return;
const M=[],seen=new Set();let sock=null,reports=0;
const report=s=>{if(reports++>6)return;setTimeout(()=>{throw new Error(s)},0)};
function attach(){const w=NET.ws;if(sock===w)return;sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w||mode!=='realm')return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t!=='rb'||!Array.isArray(m.b))return;
  for(const q of m.b){const x=q[0],y=q[1];if(typeof x!=='number'||typeof y!=='number')continue;
   if(en.some(e=>e&&!e.dead&&Math.hypot(e.x-x,e.y-y)<56))continue;
   if(M.some(k=>Math.hypot(k.x-x,k.y-y)<40))continue;
   if(M.length<12)M.push({x,y,t:1.6});
   const key=Math.round(x/200)+','+Math.round(y/200);if(!seen.has(key)){seen.add(key);report('SYNC: shots from a monster this game is not showing near '+Math.round(x/16)+','+Math.round(y/16))}}})}
const u0=upd;upd=function(dt){u0.apply(this,arguments);attach();for(let i=M.length-1;i>=0;i--){M[i].t-=dt;if(M[i].t<=0)M.splice(i,1)}};
const dw0=drawWeapon;drawWeapon=function(){dw0.apply(this,arguments);if(!M.length||scene!=='play')return;
 ctx.save();for(const k of M){const a=Math.min(1,k.t),b=Math.sin(T*8)*1.5;ctx.globalAlpha=.55*a;ctx.fillStyle='#ff4a4a';ctx.beginPath();ctx.arc(k.x,k.y-6+b,8,0,7);ctx.fill();ctx.globalAlpha=a;ctx.font='bold 10px monospace';ctx.textAlign='center';ctx.fillStyle='#000';ctx.fillText('?',k.x+.5,k.y-2.5+b);ctx.fillStyle='#fff';ctx.fillText('?',k.x,k.y-3+b)}ctx.restore()};
globalThis.GHOSTFIX={M};
})();
