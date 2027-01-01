// coopfix.js (1.0.51): the shared-monster handshake keeps retrying instead of giving up after 15 seconds, and tells the server which monster table this game version uses.
(function(){'use strict';
if(typeof COOP==='undefined'||typeof upd!=='function')return;
const C=COOP.C;let t0=0,lastKick=0,inRealm=false,sumSent=false;
function sum(){try{const s=JSON.stringify(EN.filter(e=>!e.boss&&!/^dm\d/.test(e.id)).map(e=>[e.id,e.hp,e.spd,e.dmg,e.xp,e.mvt,e.atk,e.t,e.r,e.pk]));let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return(h>>>0).toString(36)+s.length}catch(e){return''}}
const u0=upd;upd=function(dt){u0(dt);
 const now=performance.now();
 if(mode!=='realm'||!COOP.online()||!C.srv){inRealm=false;sumSent=false;return}
 if(!inRealm){inRealm=true;t0=now;lastKick=now;sumSent=false}
 if(!sumSent&&now-t0>1200&&NET.ws&&NET.ws.readyState===1){sumSent=true;const s=sum();if(s)NET.ws.send(JSON.stringify({t:'rsum',s}))}
 if(C.ready)return;
 const waited=now-t0;
 if(waited<90000){if(now-C.enterT>12000)C.enterT=now-6000;C.failed=false}
 if(now-lastKick>(waited<90000?5000:15000)&&waited>1500&&!C.uploading&&NET.ws){lastKick=now;
  try{NET.ws.dispatchEvent(new MessageEvent('message',{data:JSON.stringify({t:'rneed'})}))}catch(e){}}};
})();
