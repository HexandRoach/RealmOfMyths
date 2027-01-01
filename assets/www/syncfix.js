// syncfix.js (1.0.68): no local monsters while you are online. In a shared realm only the monsters the server sends are shown (every player sees the same ones); monsters made only on your own game are removed the moment they appear. Local monsters come back in offline mode. A monster the server sends that this game has no definition for gets a simple stand-in, and problems are written to the ERROR LOG as SYNC lines.
(function(){'use strict';
if(typeof NET==='undefined'||typeof upd!=='function'||typeof EN==='undefined'||!Array.isArray(EN)||!globalThis.COOP)return;
const wantOnline=()=>NET.st==='on'||NET.st==='connecting';
const online=()=>NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const seen=new Set(),stubs=[];let sock=null,reports=0,notedWait=0;
const report=s=>{if(reports++>8)return;setTimeout(()=>{throw new Error(s)},0)};
function attach(){const w=NET.ws;if(sock===w)return;sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t!=='rready'||!Array.isArray(m.ids))return;
  for(const id of m.ids){if(typeof id!=='string')continue;
   if(/^[HTE]:/.test(id)){if(!(globalThis.CHAMPDEF&&CHAMPDEF[id])&&!seen.has(id)){seen.add(id);report('SYNC: champion definition missing on this client: '+id)}continue}
   if(!EN.some(e=>e.id===id)){const d={id,hp:80,spd:0,dmg:8,xp:4,mvt:'still',atk:'none',t:1,r:6,pk:0,stub:1};EN.push(d);stubs.push(d);if(!seen.has(id)){seen.add(id);report('SYNC: monster definition missing on this client (stand-in used): '+id)}}}})}
const u0=upd;upd=function(dt){u0.apply(this,arguments);attach();
 if(!online()&&stubs.length){for(const d of stubs){const i=EN.indexOf(d);if(i>=0)EN.splice(i,1)}stubs.length=0}
 if(scene==='play'&&mode==='realm'&&wantOnline()&&Array.isArray(en)){
  let n=0;for(const e of en)if(e&&!e.net&&!e.dead&&!e.pet&&!e.ally){n++;const k='L:'+e.id;if(!seen.has(k)){seen.add(k);report('SYNC: removed a local-only monster while online: '+e.id+(e.boss?' (boss)':''))}}
  if(n)en=en.filter(e=>!e||e.net||e.dead||e.pet||e.ally);
  if(!COOP.C.ready&&online()&&!notedWait&&performance.now()-COOP.C.enterT>2500){notedWait=1;try{note('Waiting for the shared monsters...')}catch(e){}}
  if(COOP.C.ready)notedWait=0}};
globalThis.SYNCFIX={stubs,seen};
})();
