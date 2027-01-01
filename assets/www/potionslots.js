// potionslots.js (1.0.62): potion slots for Health and Mana potions in the inventory and on the screen. Potions can be dropped for a teammate to pick up (shared online). Mana potions are new.
(function(){'use strict';
if(typeof start!=='function'||typeof upd!=='function'||typeof hud!=='function'||typeof invUI!=='function'||typeof hurt!=='function'||typeof drawWeapon!=='function'||typeof shopUI!=='function')return;
const MAXP=6,PD=[];let seq=0,sock=null;
const online=()=>typeof NET!=='undefined'&&NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const send=o=>{if(online())NET.ws.send(JSON.stringify(o))};
const mpn=()=>(P&&P.b&&P.b.q)|0,setMp=v=>{P.b.q=Math.max(0,Math.min(MAXP,v|0))};
const NAMEOF={hp:'Health',mp:'Mana'},COLOF={hp:['#e83a3a','#ff9a9a'],mp:['#3a7aff','#9ac8ff']};
const newId=()=>(typeof NET!=='undefined'&&NET.me?NET.me.id:0)+'-p'+(++seq)+'-'+(Date.now()%1e6);
function useMana(){if(!P||scene!=='play')return;if(globalThis.STATUS&&STATUS.has&&STATUS.has('sick')){note('Too sick to drink!');return}if(mpn()<=0){note('No Mana Potions');return}if(P.mp>=mmp()-1){note('Mana is full');return}
 setMp(mpn()-1);const v=Math.max(50,Math.round(mmp()*.6));P.mp=Math.min(mmp(),P.mp+v);ft.push({x:P.x,y:P.y-14,s:'+'+v+' MP',c:'#6af',l:.9});try{burst(P.x,P.y,'#6aa8ff',10,60,2)}catch(e){}}
function usePotion(k){if(k==='hp')usePot();else useMana()}
function dropPotion(k){if(!P||scene!=='play')return;const have=k==='hp'?P.pots:mpn();if(have<=0){note('No '+NAMEOF[k]+' Potions to drop');return}
 if(k==='hp')P.pots--;else setMp(have-1);
 const d={id:newId(),k,x:P.x+(Math.random()*10-5),y:P.y+10,l:120,own:1,t0:T};PD.push(d);send({t:'pd',id:d.id,k,x:Math.round(d.x),y:Math.round(d.y)});
 note('Dropped a '+NAMEOF[k]+' Potion'+(online()?' for your team':''));try{sfx('pickup')}catch(e){}}
function attach(){if(typeof NET==='undefined')return;const w=NET.ws;if(sock===w)return;sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t==='pd'&&scene==='play'){if(PD.length<60&&typeof m.id==='string'&&(m.k==='hp'||m.k==='mp')&&!PD.some(d=>d.id===m.id)){const r=NET.R&&NET.R[m.from];PD.push({id:m.id,k:m.k,x:+m.x||0,y:+m.y||0,l:120,rem:1,t0:T,from:r&&r.n?String(r.n).slice(0,12):''})}}
  else if(m.t==='pt'){const i=PD.findIndex(d=>d.id===m.id);if(i>=0)PD.splice(i,1)}})}
const st0=start;start=function(c){const r=st0.apply(this,arguments);PD.length=0;if(P&&P.b&&P.b.q===undefined)P.b.q=2;return r};
const ca0=typeof clearAll==='function'?clearAll:null;if(ca0)clearAll=function(){PD.length=0;return ca0.apply(this,arguments)};
const h0=hurt;hurt=function(e,d){const was=e&&e.dead,r=h0.apply(this,arguments);
 try{if(P&&e&&!was&&e.dead&&scene==='play'&&mode!=='nexus'){if(e.boss){PD.push({id:null,k:'mp',x:e.x-6,y:e.y+8,l:60,t0:T});if(Math.random()<.5)PD.push({id:null,k:'mp',x:e.x+6,y:e.y+10,l:60,t0:T})}else if(Math.random()<.06)PD.push({id:null,k:'mp',x:e.x,y:e.y+4,l:45,t0:T})}}catch(x){}return r};
const u0=upd;
upd=function(dt){u0.apply(this,arguments);if(!P||scene!=='play')return;attach();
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
// HUD: a mana potion button next to the health potion button
const hd0=hud;
hud=function(){hd0.apply(this,arguments);if(!P||scene!=='play')return;
 if(globalThis.TOUCHUI&&!TOUCHUI())return;const n=mpn();ctx.save();ctx.beginPath();ctx.arc(W-112,H-125,22,0,7);ctx.fillStyle=n>0?'rgba(50,110,220,.65)':'rgba(60,60,80,.55)';ctx.fill();ctx.restore();
 txt('MP x'+n,W-112,H-121,10,'#fff','center');txt('H',W-60,H-100,8,'#fcc','center');txt('J',W-112,H-100,8,'#cdf','center');btn(W-134,H-147,44,44,useMana)};
// inventory: a potion tray with USE and DROP
const iv0=invUI;
invUI=function(){const r=iv0.apply(this,arguments);if(!pan||!P)return r;
 const x0=pan.x+10+4*60+10,w=Math.min(pan.x+pan.w-10-x0,270),y0=pan.y+pan.h-66;if(w<150)return r;
 ctx.save();ctx.fillStyle='rgba(10,8,18,.96)';ctx.fillRect(x0-4,y0-14,w+8,64);ctx.strokeStyle='#554';ctx.strokeRect(x0-3.5,y0-13.5,w+7,63);ctx.restore();
 txt('POTIONS   (DROP one for a teammate)',x0,y0-3,8,'#fc6');
 for(let i=0;i<2;i++){const k=i?'mp':'hp',n=k==='hp'?P.pots:mpn(),y=y0+2+i*24;
  ctx.save();ctx.fillStyle='#1c1628';ctx.fillRect(x0,y,w,21);ctx.strokeStyle=COLOF[k][0];ctx.strokeRect(x0+.5,y+.5,w-1,20);ctx.imageSmoothingEnabled=false;flask(ctx,x0+11,y+13,k,0);ctx.restore();
  txt(NAMEOF[k]+'  '+n+'/'+MAXP,x0+24,y+14,10,n>0?'#fff':'#889');
  button(x0+w-80,y+2,36,17,'USE',()=>usePotion(k),n>0?'#2a6a3a':'#2a2438');
  button(x0+w-40,y+2,38,17,'DROP',()=>dropPotion(k),n>0?'#6a4a1a':'#2a2438')}
 return r};
// alchemist sells mana potions
const sh0=shopUI;
shopUI=function(){const r=sh0.apply(this,arguments);if(ui==='alch'&&typeof row==='function'&&pan){const n=mpn();row(pan,3.8,'Mana Potion  (carry '+n+'/'+MAXP+')','30g',()=>{if(save.gold>=30&&mpn()<MAXP){save.gold-=30;setMp(mpn()+1);note('Bought a Mana Potion')}},save.gold>=30&&n<MAXP)}return r};
addEventListener('keydown',e=>{if(scene!=='play'||!P||ui==='settings')return;const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName))return;if(e.key==='j'||e.key==='J'){if(e.repeat)return;useMana()}},true);
globalThis.POTSLOTS={PD,useMana,dropPotion,usePotion,mpn,setMp};
})();
