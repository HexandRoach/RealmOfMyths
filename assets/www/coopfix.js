// coopfix.js (1.0.50): the shared-monster handshake keeps retrying instead of giving up after 15 seconds and falling back to solo monsters.
(function(){'use strict';
if(typeof COOP==='undefined'||typeof upd!=='function')return;
const C=COOP.C;let t0=0,lastKick=0,inRealm=false;
const u0=upd;upd=function(dt){u0(dt);
 const now=performance.now();
 if(mode!=='realm'||!COOP.online()||!C.srv){inRealm=false;return}
 if(!inRealm){inRealm=true;t0=now;lastKick=now}
 if(C.ready)return;
 const waited=now-t0;
 if(waited<90000){if(now-C.enterT>12000)C.enterT=now-6000;C.failed=false}
 if(now-lastKick>(waited<90000?5000:15000)&&waited>1500&&!C.uploading&&NET.ws){lastKick=now;
  try{NET.ws.dispatchEvent(new MessageEvent('message',{data:JSON.stringify({t:'rneed'})}))}catch(e){}}};
})();
