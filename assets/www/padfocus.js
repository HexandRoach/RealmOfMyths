// padfocus.js (1.0.67): when you open a shop, a person's window or the inventory with a controller, the selection cursor jumps straight into the box (first option) and stays there until you back out with B.
(function(){'use strict';
if(!globalThis.MENUX||!MENUX.NAV||typeof MENUX.navBtns!=='function'||typeof draw!=='function')return;
const N=MENUX.NAV;let last=null,pend=0;
const usingPad=()=>!!(globalThis.INPUTMODE&&INPUTMODE.M&&INPUTMODE.M.v==='pad')||!!N.on;
function target(){const L=MENUX.navBtns();if(!L.length)return null;const p=(typeof pan!=='undefined'&&pan&&pan.w)?pan:null;
 let c=L.filter(b=>{const cx=b.x+b.w/2,cy=b.y+b.h/2;return !p||(cx>=p.x&&cx<=p.x+p.w&&cy>=p.y+34&&cy<=p.y+p.h)});
 if(!c.length)c=L;c=c.slice().sort((a,b)=>Math.round(a.y/6)-Math.round(b.y/6)||a.x-b.x);return c[0]}
const d0=draw;draw=function(){const r=d0.apply(this,arguments);
 const cur=(scene==='play'&&ui&&ui!=='settings'&&ui!=='worldchat')?ui:null;
 if(cur!==last){last=cur;pend=cur&&usingPad()?8:0}
 if(pend>0&&cur){pend--;const b=target();if(b){N.on=true;N.init=true;N.fx=b.x+b.w/2;N.fy=b.y+b.h/2;if(pend<7)pend=0}}
 return r};
globalThis.PADFOCUS={target};
})();
