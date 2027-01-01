// playercard.js (1.0.55): the player card (friend, trade, party, lock on, block) sits at the bottom right and stays open until you close it with X.
(function(){'use strict';
if(typeof hud!=='function'||typeof NET==='undefined'||!globalThis.PARTYUI||typeof PARTYUI.cardItems!=='function')return;
const STK={id:0};
const padMode=()=>!!(globalThis.MENUX&&MENUX.NAV&&MENUX.NAV.on);
const closeIt=()=>{STK.id=0;NET.menu=0};
function drawCard(r){const items=PARTYUI.cardItems(r).filter(it=>it[0]!=='CLOSE'),w=Math.min(W-16,200),rh=24,h=46+items.length*rh+6,x=W-w-8,y=Math.max(128,H-h-150);
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(10,8,18,.96)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#a6f';ctx.lineWidth=2;ctx.strokeRect(x+1,y+1,w-2,h-2);ctx.lineWidth=1;
 btns.push({x,y,w,h,fn:()=>{}});
 txt(String(r.n).slice(0,14),x+10,y+18,12,'#fff');txt((typeof CN==='function'?CN(r.h):r.h)+'  Lv '+r.L,x+10,y+33,9,'#ccc');
 button(x+w-30,y+4,24,18,'X',closeIt,'#6a2a3a');
 items.forEach((it,i)=>{const fn=it[1];button(x+8,y+40+i*rh,w-16,rh-4,it[0],()=>{fn()},it[2])});
 ctx.restore()}
const h0=hud;hud=function(){const n=NET;let saved=0,on=scene==='play'&&typeof P!=='undefined'&&P&&n.st==='on';
 if(on){if(n.menu&&n.R[n.menu])STK.id=n.menu;else if(padMode())STK.id=0;saved=n.menu;n.menu=0}
 try{h0.apply(this,arguments)}finally{if(on)n.menu=saved}
 if(!on)return;
 if(STK.id&&!n.R[STK.id]){STK.id=0;return}
 if(STK.id&&!n.reqs[0]&&ui!=='trade'&&ui!=='worldchat'){try{drawCard(n.R[STK.id])}catch(e){}}};
globalThis.PLAYERCARD={STK,close:closeIt};
})();
