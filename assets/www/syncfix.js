// syncfix.js (1.0.67): helps shared-realm monsters match between players. A monster the server sends that this game has no definition for is no longer skipped (it gets a simple stand-in so everyone sees it), and problems are written to the ERROR LOG so they can be tracked down.
(function(){'use strict';
if(typeof NET==='undefined'||typeof upd!=='function'||typeof EN==='undefined'||!Array.isArray(EN)||!globalThis.COOP)return;
const online=()=>NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const seen=new Set(),stubs=[];let sock=null,localT=0,reports=0;
const report=s=>{if(reports++>8)return;setTimeout(()=>{throw new Error(s)},0)};
function attach(){const w=NET.ws;if(sock===w)return;sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t!=='rready'||!Array.isArray(m.ids))return;
  for(const id of m.ids){if(typeof id!=='string')continue;
   if(/^[HTE]:/.test(id)){if(!(globalThis.CHAMPDEF&&CHAMPDEF[id])&&!seen.has(id)){seen.add(id);report('SYNC: champion definition missing on this client: '+id)}continue}
   if(!EN.some(e=>e.id===id)){const d={id,hp:80,spd:0,dmg:8,xp:4,mvt:'still',atk:'none',t:1,r:6,pk:0,stub:1};EN.push(d);stubs.push(d);if(!seen.has(id)){seen.add(id);report('SYNC: monster definition missing on this client (stand-in used): '+id)}}}})}
const u0=upd;upd=function(dt){u0.apply(this,arguments);attach();
 if(!online()&&stubs.length){for(const d of stubs){const i=EN.indexOf(d);if(i>=0)EN.splice(i,1)}stubs.length=0}
 if(COOP.C.ready&&mode==='realm'&&performance.now()-localT>3000){localT=performance.now();
  for(const e of en){if(!e||e.net||e.dead||e.pet||e.ally)continue;const k='L:'+e.id;if(!seen.has(k)){seen.add(k);report('SYNC: monster only on this client in a shared realm: '+e.id+(e.boss?' (boss)':''))}}}};
globalThis.SYNCFIX={stubs,seen};
})();
