// Online protocol check: if the server speaks a different protocol, tell the player to update instead of failing strangely.
(function(){
'use strict';
const PROTO=1,VERSION='1.0.13';
let sock=null,sent=false;
const online=()=>typeof NET!=='undefined'&&NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
function attach(){const w=NET.ws;if(sock===w)return;sock=w;sent=false;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t==='ver'&&m.ok===false){note('This server needs a different game version. Please update the game.');setTimeout(()=>{if(globalThis.ONLINE)ONLINE.stop();else if(globalThis.NETX)NETX.disconnect()},1500)}})}
const u0=upd;upd=function(dt){u0(dt);if(typeof NET==='undefined')return;if(NET.ws!==sock)attach();
 if(!sent&&online()){sent=true;NET.ws.send(JSON.stringify({t:'ver',v:VERSION,p:PROTO}))}};
globalThis.NETVER={PROTO,VERSION};
})();
