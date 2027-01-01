// camps.js (1.0.56): in shared realms the server springs the bandit camp ambushes, so every player sees the same monsters.
(function(){'use strict';
if(typeof COOP==='undefined'||typeof upd!=='function'||typeof CAMPS==='undefined')return;
const C=COOP.C,active=()=>COOP.online()&&C.srv;let sent=0,inR=false,t0=0;
const u0=upd;upd=function(dt){const sh=mode==='realm'&&active();
 for(const cp of CAMPS){if(sh){if(!cp.done){cp.done=1;cp.sh=1}}else if(cp.sh){cp.done=0;cp.sh=0}}
 u0(dt);
 if(sh&&NET.ws&&NET.ws.readyState===1&&CAMPS.length&&typeof R!=='undefined'&&R.SX!==undefined){const n=performance.now();if(!inR){inR=true;t0=n;sent=0}
  const due=[2500,6500,14500,31000];if(sent<due.length&&n-t0>due[sent]){sent++;NET.ws.send(JSON.stringify({t:'rpos',sx:Math.round(R.SX),sy:Math.round(R.SY),cp:CAMPS.map(c=>[Math.round(c.x),Math.round(c.y)])}))}}
 else inR=false};
})();
