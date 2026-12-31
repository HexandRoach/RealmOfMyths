// legendgate.js: unlocking a hero now also needs a total amount of Legend earned over time (on top of the level 20 requirements and the Legend price).
(function(){
'use strict';
if(typeof save==='undefined'||typeof CL==='undefined'||typeof cardTap==='undefined'||typeof cards==='undefined')return;
const MUL=1.5,need=c=>c.cost>0?Math.round(c.cost*MUL/50)*50:0;
if(!save.lg||typeof save.lg.earned!=='number'){let e=save.fame||0;for(const c of CL)if(c.cost>0&&save.un.includes(c.id))e+=c.cost;save.lg={last:save.fame||0,earned:e}}
let saveT=0;
setInterval(()=>{const f=save.fame||0,L=save.lg;if(f>L.last){L.earned+=f-L.last;if(Date.now()-saveT>5000){saveT=Date.now();try{store()}catch(e){}}}L.last=f},250);
const ok=c=>save.lg.earned>=need(c);
const ct0=cardTap;cardTap=function(c){if(!save.un.includes(c.id)&&!ok(c)){MSG.s='Earn '+(need(c)-save.lg.earned)+' more Legend to unlock '+c.n;MSG.t=Date.now()+3500;return}return ct0(c)};
const MSG={s:'',t:0};
const m0=menu;menu=function(){m0();if(scene!=='menu'||(globalThis.MENUX&&MENUX.title))return;
 try{cards().forEach(k=>{const c=k.c;if(save.un.includes(c.id)||c.cost<=0||ok(c))return;
  ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#1a1422';ctx.fillRect(k.x+k.w-134,k.y+k.h-20,132,18);
  txt('Legend earned '+save.lg.earned+'/'+need(c),k.x+k.w-6,k.y+k.h-6,9,'#f66','right')});
  if(Date.now()<MSG.t){ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(0,0,0,.8)';ctx.fillRect(0,H-26,W,22);txt(MSG.s,W/2,H-11,11,'#fd3','center')}}catch(e){}};
globalThis.LEGENDGATE={need,ok,MUL};
})();
