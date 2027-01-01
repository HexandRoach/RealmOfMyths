// syncfix.js (1.0.75): no local monsters while you are online, done quietly. In a shared realm only the monsters the server sends are shown, so every player sees the same ones. Monsters made only on your own game are swept out before the next frame is drawn (nothing is ever drawn and then vanishes), with no message to the player. Local monsters come back in offline mode. Changes in 1.0.75: the sweep no longer blocks monsters from being added (that caused an error in the monster spawner and froze the game for a moment); it also clears the local Titan and local champions that the older code made, so the Titan beacon only points to real server Titans. Titans from the server now always have their own picture. Nothing here shows an error or alert; details are kept in SYNCFIX.log for developers.
(function(){'use strict';
if(typeof NET==='undefined'||typeof upd!=='function'||typeof EN==='undefined'||!Array.isArray(EN)||!globalThis.COOP)return;
const wantOnline=()=>NET.st==='on'||NET.st==='connecting';
const online=()=>NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const seen=new Set(),stubs=[],log=[];let sock=null;
const note1=s=>{if(log.length<60)log.push(s)};
const blocking=()=>scene==='play'&&mode==='realm'&&wantOnline();
const okEnt=e=>!e||e.net||e.dead||e.pet||e.ally;
function titanDefs(){try{if(!globalThis.CHAMPDEF||typeof TD==='undefined'||!Array.isArray(TD))return;
 TD.forEach((D,i)=>{const k='T:'+i,c=CHAMPDEF[k];if(!c||!(typeof ART!=='undefined'&&ART[c.id])){CHAMPDEF[k]={id:D.id,n:D.n,hp:D.hp,dmg:D.dmg,spd:0,xp:3000,mvt:'still',atk:'none',t:3,r:18,k:2.3,boss:1,lc:0,lv:20,pk:[1,1]};note1('titan picture: '+k+' '+D.id)}})}catch(e){}}
function attach(){const w=NET.ws;if(sock===w)return;sock=w;if(!w)return;titanDefs();
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t!=='rready'||!Array.isArray(m.ids))return;titanDefs();
  for(const id of m.ids){if(typeof id!=='string'||/^[HTE]:/.test(id))continue;
   if(!EN.some(e=>e.id===id)){const d={id,hp:80,spd:0,dmg:8,xp:4,mvt:'still',atk:'none',t:1,r:6,pk:0,stub:1};EN.push(d);stubs.push(d);note1('stand-in definition: '+id)}}})}
function clearLocalOnly(){try{if(typeof STORE!=='undefined'&&Array.isArray(STORE)&&STORE.length)STORE.length=0}catch(e){}
 try{if(typeof TT!=='undefined'&&TT&&(!TT.cur||!TT.cur.net)){TT.cur=null;if(!(TT.t>60))TT.t=120}}catch(e){}}
const u0=upd;upd=function(dt){u0.apply(this,arguments);attach();
 if(!online()&&stubs.length){for(const d of stubs){const i=EN.indexOf(d);if(i>=0)EN.splice(i,1)}stubs.length=0}
 if(blocking()&&Array.isArray(en)){let n=0;for(const e of en)if(!okEnt(e)){n++;if(!seen.has('L:'+e.id)){seen.add('L:'+e.id);note1('swept local monster: '+e.id)}}
  if(n){en=en.filter(okEnt)}clearLocalOnly()}};
globalThis.SYNCFIX={stubs,seen,log};
})();
