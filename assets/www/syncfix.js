// syncfix.js (1.0.71): no local monsters while you are online, done quietly. In a shared realm only the monsters the server sends are shown, so every player sees the same ones. Monsters made only on your own game are stopped when the game tries to create them (and swept out before the next frame is drawn if one slips through), with no message to the player. Local monsters come back in offline mode. A monster the server sends that this game has no definition for gets a simple stand-in. Nothing here shows an error or alert; details are kept in SYNCFIX.log for developers.
(function(){'use strict';
if(typeof NET==='undefined'||typeof upd!=='function'||typeof EN==='undefined'||!Array.isArray(EN)||!globalThis.COOP)return;
const wantOnline=()=>NET.st==='on'||NET.st==='connecting';
const online=()=>NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const seen=new Set(),stubs=[],log=[];let sock=null;
const note1=s=>{if(log.length<60)log.push(s)};
const blocking=()=>scene==='play'&&mode==='realm'&&wantOnline();
const okEnt=e=>!e||e.net||e.dead||e.pet||e.ally;
function hook(){if(!Array.isArray(en)||en.__sf)return;
 try{Object.defineProperty(en,'__sf',{value:1});
  for(const name of['push','unshift']){const f=en[name];en[name]=function(){if(!blocking())return f.apply(this,arguments);const keep=[];for(const e of arguments){if(okEnt(e))keep.push(e);else if(e&&!seen.has('L:'+e.id)){seen.add('L:'+e.id);note1('blocked local monster: '+e.id)}}return keep.length?f.apply(this,keep):this.length}}}catch(e){}}
function attach(){const w=NET.ws;if(sock===w)return;sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t!=='rready'||!Array.isArray(m.ids))return;
  for(const id of m.ids){if(typeof id!=='string'||/^[HTE]:/.test(id))continue;
   if(!EN.some(e=>e.id===id)){const d={id,hp:80,spd:0,dmg:8,xp:4,mvt:'still',atk:'none',t:1,r:6,pk:0,stub:1};EN.push(d);stubs.push(d);note1('stand-in definition: '+id)}}})}
const u0=upd;upd=function(dt){hook();u0.apply(this,arguments);hook();attach();
 if(!online()&&stubs.length){for(const d of stubs){const i=EN.indexOf(d);if(i>=0)EN.splice(i,1)}stubs.length=0}
 if(blocking()&&Array.isArray(en)){let n=0;for(const e of en)if(!okEnt(e)){n++;if(!seen.has('L:'+e.id)){seen.add('L:'+e.id);note1('swept local monster: '+e.id)}}
  if(n)en=en.filter(okEnt)}};
globalThis.SYNCFIX={stubs,seen,log};
})();
