// newver.js (1.0.48): the desktop launcher tells the game when a newer version is available; show a small banner.
(function(){'use strict';
if(!globalThis.DESKTOP||typeof DESKTOP.onNewVersion!=='function'||typeof hud!=='function')return;
let info=null,hide=false;
DESKTOP.onNewVersion(v=>{info=v||{label:'?'};try{note('New version '+info.label+' available. Close the game and open the launcher to update.')}catch(e){}});
const h0=hud;hud=function(){h0.apply(this,arguments);if(!info||hide||scene!=='play')return;
 ctx.save();ctx.setTransform(1,0,0,1,0,0);const w=Math.min(260,W-20),x=10,y=124;ctx.fillStyle='rgba(10,8,18,.92)';ctx.fillRect(x,y,w,30);ctx.strokeStyle='#fd3';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,w-1,29);
 txt('NEW VERSION '+info.label+' AVAILABLE',x+6,y+12,10,'#fd3');txt('Close the game and open the launcher',x+6,y+24,9,'#ccc');btn(x,y,w,30,()=>{hide=true});ctx.restore()};
})();
