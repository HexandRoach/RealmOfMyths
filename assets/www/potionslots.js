// potionslots.js (1.0.71): Health and Spirit potions share one system. Spirit potions are counted in one place (saved with your hero, up to 8), so the inventory tray, the right-side buttons and the G key always agree. Potions can be dropped on the ground for a teammate to pick up (shared online). The Alchemist sells Spirit potions.
(function(){'use strict';
if(typeof start!=='function'||typeof upd!=='function'||typeof drawWeapon!=='function'||typeof shopUI!=='function')return;
const MAXP=8,PD=[];let seq=0,sock=null;
const online=()=>typeof NET!=='undefined'&&NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const send=o=>{if(online())NET.ws.send(JSON.stringify(o))};
const mpn=()=>(P&&P.b&&P.b.q)|0,setMp=v=>{P.b.q=Math.max(0,Math.min(MAXP,v|0))};
const NAMEOF={hp:'Health',mp:'Spirit'},COLOF={hp:['#e83a3a','#ff9a9a'],mp:['#3a7aff','#9ac8ff']};
const newId=()=>(typeof NET!=='undefined'&&NET.me?NET.me.id:0)+'-p'+(++seq)+'-'+(Date.now()%1e6);
function bridge(){if(!P||!P.b)return;const d=Object.getOwnPropertyDescriptor(P,'mpots');if(d&&d.get)return;
 const old=d&&'value' in d?(d.value|0):0;if(old>0)P.b.q=Math.min(MAXP,(P.b.q|0)+old);
 try{Object.defineProperty(P,'mpots',{get(){return P.b.q|0},set(v){P.b.q=Math.max(0,Math.min(MAXP,v|0))},configurable:true,enumerable:false})}catch(e){}}
function useMana(){if(!P||scene!=='play')return;if(globalThis.STATUS&&STATUS.has&&STATUS.has('sick')){note('Too sick to drink!');return}if(mpn()<=0){note('No Spirit Potions');return}if(P.mp>=mmp()-1){note('Spirit is full');return}
 setMp(mpn()-1);const v=Math.max(60,Math.round(mmp()*.5));P.mp=Math.min(mmp(),P.mp+v);ft.push({x:P.x,y:P.y-14,s:'+'+v+' SP',c:'#6af',l:.9});try{burst(P.x,P.y,'#6aa8ff',10,60,2)}catch(e){}}
function usePotion(k){if(k==='hp')usePot();else useMana()}
function dropPotion(k){if(!P||scene!=='play')return;const have=k==='hp'?P.pots:mpn();if(have<=0){note('No '+NAMEOF[k]+' Potions to drop');return}
 if(k==='hp')P.pots--;else setMp(have-1);
 const d={id:newId(),k,x:P.x+(Math.random()*10-5),y:P.y+10,l:120,own:1,t0:T};PD.push(d);send({t:'pd',id:d.id,k,x:Math.round(d.x),y:Math.round(d.y)});
 note('Dropped a '+NAMEOF[k]+' Potion'+(online()?' for your team':''));try{sfx('pickup')}catch(e){}}
function attach(){if(typeof NET==='undefined')return;const w=NET.ws;if(sock===w)return;sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t==='pd'&&scene==='play'){if(PD.length<60&&typeof m.id==='string'&&(m.k==='hp'||m.k==='mp')&&!PD.some(d=>d.id===m.id)){const r=NET.R&&NET.R[m.from];PD.push({id:m.id,k:m.k,x:+m.x||0,y:+m.y||0,l:120,rem:1,t0:T,from:r&&r.n?String(r.n).slice(0,12):''})}}
  else if(m.t==='pt'){const i=PD.findIndex(d=>d.id===m.id);if(i>=0)PD.splice(i,1)}})}
const st0=start;start=function(c){const r=st0.apply(this,arguments);PD.length=0;if(P&&P.b){if(P.b.q===undefined)P.b.q=2;bridge()}return r};
const ca0=typeof clearAll==='function'?clearAll:null;if(ca0)clearAll=function(){PD.length=0;return ca0.apply(this,arguments)};
const u0=upd;
upd=function(dt){u0.apply(this,arguments);if(!P||scene!=='play')return;bridge();attach();
 for(let i=PD.length-1;i>=0;i--){const d=PD[i];d.l-=dt;if(d.l<=0){PD.splice(i,1);continue}
  if(Math.hypot(d.x-P.x,d.y-P.y)<14&&!(d.own&&T<d.t0+4)){const have=d.k==='hp'?P.pots:mpn();
   if(have<MAXP){if(d.k==='hp')P.pots++;else setMp(have+1);note('+1 '+NAMEOF[d.k]+' Potion'+(d.from?' from '+d.from:''));if(d.id)send({t:'pt',id:d.id});PD.splice(i,1)}
   else if(!(d.warn>T)){d.warn=T+3;note(NAMEOF[d.k]+' Potion slots are full')}}}};
function flask(g,x,y,k,bob){x=Math.round(x);y=Math.round(y+bob);const c=COLOF[k];g.fillStyle='#000';g.fillRect(x-4,y-7,8,12);g.fillStyle='#cfd8e8';g.fillRect(x-1,y-7,2,2);g.fillStyle=c[0];g.fillRect(x-3,y-3,6,7);g.fillStyle=c[1];g.fillRect(x-2,y-2,2,2);g.fillStyle='#ffffff';g.fillRect(x-2,y-1,1,1)}
const dw0=drawWeapon;
drawWeapon=function(){dw0.apply(this,arguments);if(!PD.length||!P||scene!=='play')return;ctx.save();ctx.imageSmoothingEnabled=false;
 for(const d of PD){if(Math.abs(d.x-P.x)>W/Z/2+20||Math.abs(d.y-P.y)>H/Z/2+20)continue;const bob=Math.sin(T*5+d.x)*1.5;
  if(d.l<6&&Math.sin(T*16)>0)continue;
  ctx.globalAlpha=.3+.15*Math.sin(T*6);ctx.fillStyle=COLOF[d.k][0];ctx.beginPath();ctx.arc(d.x,d.y-2,9,0,7);ctx.fill();ctx.globalAlpha=1;
  flask(ctx,d.x,d.y,d.k,bob);
  if(d.from){ctx.font='bold 6px monospace';ctx.textAlign='center';ctx.fillStyle='#000';ctx.fillText(d.from,d.x+.5,d.y-14.5);ctx.fillStyle='#6f6';ctx.fillText(d.from,d.x,d.y-15)}}
 ctx.restore()};
// alchemist sells Spirit potions
const sh0=shopUI;
shopUI=function(){const r=sh0.apply(this,arguments);if(ui==='alch'&&typeof row==='function'&&pan){const n=mpn();row(pan,3.8,'Spirit Potion  (carry '+n+'/'+MAXP+')','30g',()=>{if(save.gold>=30&&mpn()<MAXP){save.gold-=30;setMp(mpn()+1);note('Bought a Spirit Potion')}},save.gold>=30&&n<MAXP)}return r};
globalThis.POTSLOTS={PD,useMana,dropPotion,usePotion,mpn,setMp,MAXP};
})();
