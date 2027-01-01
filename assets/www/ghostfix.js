// ghostfix.js (1.0.71): if a shared-realm monster shoots at you but this game is not showing it, a faint shadow appears where the shots came from for a moment, so no attacker is ever completely invisible. Quiet: no message, no error.
(function(){'use strict';
if(typeof NET==='undefined'||typeof upd!=='function'||typeof drawWeapon!=='function'||typeof en==='undefined')return;
const M=[];let sock=null,count=0;
function attach(){const w=NET.ws;if(sock===w)return;sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w||mode!=='realm')return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t!=='rb'||!Array.isArray(m.b))return;
  for(const q of m.b){const x=q[0],y=q[1];if(typeof x!=='number'||typeof y!=='number')continue;
   if(en.some(e=>e&&!e.dead&&Math.hypot(e.x-x,e.y-y)<56))continue;
   if(M.some(k=>Math.hypot(k.x-x,k.y-y)<40))continue;
   if(M.length<12){M.push({x,y,t:1.4});count++}}})}
const u0=upd;upd=function(dt){u0.apply(this,arguments);attach();for(let i=M.length-1;i>=0;i--){M[i].t-=dt;if(M[i].t<=0)M.splice(i,1)}};
const dw0=drawWeapon;drawWeapon=function(){dw0.apply(this,arguments);if(!M.length||scene!=='play')return;
 ctx.save();for(const k of M){const a=Math.min(1,k.t);ctx.globalAlpha=.35*a;ctx.fillStyle='#1a1026';ctx.beginPath();ctx.ellipse(k.x,k.y-4,7,9,0,0,7);ctx.fill();ctx.globalAlpha=.5*a;ctx.fillStyle='#ff4a4a';ctx.fillRect(Math.round(k.x-3),Math.round(k.y-8),2,2);ctx.fillRect(Math.round(k.x+1),Math.round(k.y-8),2,2)}ctx.restore()};
globalThis.GHOSTFIX={M,get count(){return count}};
})();
