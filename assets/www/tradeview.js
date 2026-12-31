// tradeview.js: shows the items both players offer in a trade, with icons and stats.
(function(){
'use strict';
let last=null;
const pan0=panel;panel=function(t){const r=pan0.apply(this,arguments);if(typeof t==='string'&&t.indexOf('TRADE')===0)last=r;return r};
function row(it,rx,ry,rw,bg,tail){if(!it)return;const col=(globalThis.TC&&TC[it.tier])||'#fff';
 ctx.fillStyle=bg;ctx.fillRect(rx,ry,rw,16);ctx.strokeStyle=col;ctx.lineWidth=1;ctx.strokeRect(rx+.5,ry+.5,rw-1,15);
 try{ctx.imageSmoothingEnabled=false;ctx.drawImage(itemIcon(it),rx+1,ry+1,14,14)}catch(e){}
 let st='';try{st=typeof itemStat==='function'?String(itemStat(it)):''}catch(e){}
 txt(itemName(it),rx+18,ry+7,7,col);if(st)txt(st,rx+18,ry+14,7,'#bbb');if(tail)txt(tail,rx+rw-5,ry+11,9,'#fc6','right')}
const hud0=hud;hud=function(){hud0.apply(this,arguments);
 if(ui!=='trade'||typeof NET==='undefined'||!NET.trade||!last||scene!=='play')return;
 try{const t=NET.trade,p=last,mid=p.x+p.w/2,x=p.x+12;ctx.save();ctx.setTransform(1,0,0,1,0,0);
  t.mine.forEach((o,i)=>row(o.it,x,p.y+48+i*18,mid-x-10,'#4a3a1a',t.lk||t.ph!=='edit'?'':'x'));
  t.theirs.forEach((it,i)=>row(it,mid+6,p.y+48+i*18,p.w/2-20,'#1c1628',''));
  ctx.restore()}catch(e){}};
})();
