// ringfx.js (1.0.60): eight new ring types with real effects and their own visuals (the old ring types stay as they were).
(function(){'use strict';
if(typeof STATUS==='undefined'||!STATUS.RING||typeof hurt!=='function'||typeof hitP!=='function'||typeof upd!=='function'||typeof drawWeapon!=='function'||typeof itemIcon!=='function')return;
const RING=STATUS.RING;
Object.assign(RING,{frost:['Frostbite','Shots chill enemies and slow them; stronger per tier'],thunder:['Thunder','Hits can call lightning onto a second enemy'],inferno:['Inferno','Burns every enemy close to you'],gale:['Gale','Chance to dodge a hit in a gust of wind'],aegis:['Aegis','A barrier blocks one hit, then recharges'],siphon:['Siphon','Kills restore mana'],vengeance:['Vengeance','Taking a hit unleashes a nova'],reaper:['Reaper','Extra damage to wounded enemies']});
const COL={frost:'#8fe8ff',thunder:'#fff27a',inferno:'#ff7a30',gale:'#c8f0e0',aegis:'#ffe08a',siphon:'#6a9aff',vengeance:'#ff4a6a',reaper:'#c8a0ff'};
const live=()=>P&&P.eq&&P.eq.ring&&COL[P.eq.ring.rt]&&scene==='play'&&mode!=='nexus';
const kind=()=>live()?P.eq.ring.rt:null,tier=()=>Math.max(1,Math.min(13,P.eq.ring.tier|0));
const S={aeg:0,ven:0,inf:0,guard:0,motes:[],bolts:[],marks:[],gust:0,pop:0};
const fx=(x,y,col,n,v,s)=>{try{burst(x,y,col,n,v,s)}catch(e){}};
function dmgFor(d){return d}
const h0=hurt;
hurt=function(e,d){const k=kind();if(!k||!e||e.dead||S.guard||d<2)return h0.apply(this,arguments);
 const t=tier();
 if(k==='reaper'&&e.mx&&e.hp<e.mx*.35){d*=1.1+.02*t;S.marks.push({x:e.x,y:e.y-6,t:.22})}
 const was=e.dead;h0.call(this,e,d);
 if(k==='frost'&&!e.dead&&Math.random()<.14+.02*t){if(e._spd0===undefined)e._spd0=e.spd;e._fr=1.2+.15*t;e.spd=e._spd0*(e.boss?.85:.55);fx(e.x,e.y,'#8fe8ff',6,50,2)}
 else if(k==='thunder'&&Math.random()<.08+.015*t){let o=null,bd=110;for(const q of en)if(q!==e&&!q.dead){const dd=Math.hypot(q.x-e.x,q.y-e.y);if(dd<bd){bd=dd;o=q}}
  if(o){S.guard=1;try{h0.call(this,o,d*(.6+.04*t))}finally{S.guard=0}S.bolts.push({a:{x:e.x,y:e.y},b:{x:o.x,y:o.y},t:.25});fx(o.x,o.y,'#fff27a',8,70,2)}}
 if(!was&&e.dead&&k==='siphon'){P.mp=Math.min(mmp(),P.mp+2+1.2*t);for(let i=0;i<3;i++)S.motes.push({x:e.x+(i-1)*4,y:e.y,t:0})}
};
const hp0=hitP;
hitP=function(d){const k=kind();if(!k)return hp0.apply(this,arguments);const t=tier();
 if(k==='gale'&&Math.random()<Math.min(.2,.03+.008*t)){try{HITSRC=null}catch(e){}S.gust=.5;ft.push({x:P.x,y:P.y-14,s:'DODGE',c:'#c8f0e0',l:.6});return}
 if(k==='aegis'&&S.aeg<=0){try{HITSRC=null}catch(e){}S.aeg=Math.max(8,26-1.2*t);S.pop=.4;fx(P.x,P.y,'#ffe08a',14,90,2);ft.push({x:P.x,y:P.y-14,s:'BLOCKED',c:'#ffe08a',l:.6});return}
 const r=hp0.apply(this,arguments);
 if(k==='vengeance'&&S.ven<=0){S.ven=4;const n=12;for(let i=0;i<n;i++)bul(pb,P.x,P.y,i/n*6.2832,200,dmgP()*(.7+.1*t),{rg:110,col:'#ff4a6a',sz:3,pi:1});fxr.push({x:P.x,y:P.y,r:50,l:.35});fx(P.x,P.y,'#ff4a6a',16,100,2)}
 return r};
const u0=upd;
upd=function(dt){u0.apply(this,arguments);if(!P||scene!=='play')return;
 S.aeg=Math.max(0,S.aeg-dt);S.ven=Math.max(0,S.ven-dt);S.gust=Math.max(0,S.gust-dt);S.pop=Math.max(0,S.pop-dt);
 for(const e of en)if(e._fr>0){e._fr-=dt;if(e._fr<=0){e.spd=e._spd0}}
 for(let i=S.bolts.length-1;i>=0;i--){S.bolts[i].t-=dt;if(S.bolts[i].t<=0)S.bolts.splice(i,1)}
 for(let i=S.marks.length-1;i>=0;i--){S.marks[i].t-=dt;if(S.marks[i].t<=0)S.marks.splice(i,1)}
 for(let i=S.motes.length-1;i>=0;i--){const m=S.motes[i];m.t+=dt*1.6;if(m.t>=1)S.motes.splice(i,1)}
 if(kind()==='inferno'){S.inf-=dt;const r=46+3*tier();if(S.inf<=0){S.inf=.5;S.guard=1;try{for(const e of en.slice())if(!e.dead&&Math.hypot(e.x-P.x,e.y-P.y)<=r+(e.r||5))h0.call(window,e,Math.max(1,dmgP()*(.05+.005*tier())))}finally{S.guard=0}}
  if(Math.random()<dt*14)fx(P.x+(Math.random()-.5)*r*1.6,P.y+(Math.random()-.5)*r*1.2,'#ff7a30',1,30,2)}};
const dw0=drawWeapon;
drawWeapon=function(){dw0.apply(this,arguments);if(!P||scene!=='play')return;const k=kind();
 ctx.save();
 for(const b of S.bolts){ctx.strokeStyle='#fff27a';ctx.lineWidth=2;ctx.globalAlpha=Math.min(1,b.t*5);ctx.beginPath();ctx.moveTo(b.a.x,b.a.y);for(let i=1;i<5;i++){const f=i/5;ctx.lineTo(b.a.x+(b.b.x-b.a.x)*f+(Math.random()-.5)*8,b.a.y+(b.b.y-b.a.y)*f+(Math.random()-.5)*8)}ctx.lineTo(b.b.x,b.b.y);ctx.stroke()}
 for(const m of S.marks){ctx.strokeStyle='#c8a0ff';ctx.lineWidth=1.5;ctx.globalAlpha=Math.min(1,m.t*5);ctx.beginPath();ctx.arc(m.x,m.y,7,-2.4,-.4);ctx.stroke();ctx.beginPath();ctx.moveTo(m.x-6,m.y-2);ctx.lineTo(m.x+6,m.y+4);ctx.stroke()}
 for(const m of S.motes){ctx.globalAlpha=1-m.t;ctx.fillStyle='#8fb0ff';const x=m.x+(P.x-m.x)*m.t,y=m.y+(P.y-m.y)*m.t-Math.sin(m.t*3.14)*8;ctx.fillRect(Math.round(x),Math.round(y),2,2)}
 for(const e of en)if(e._fr>0&&!e.dead&&Math.abs(e.x-P.x)<W/Z/2+20&&Math.abs(e.y-P.y)<H/Z/2+20){ctx.globalAlpha=.75;ctx.fillStyle='#bff0ff';const r=(e.r||6)+2;for(const a of[0,2.1,4.2]){const x=e.x+Math.cos(a+T)*r,y=e.y+Math.sin(a+T)*r;ctx.beginPath();ctx.moveTo(x,y-3);ctx.lineTo(x+2,y);ctx.lineTo(x,y+3);ctx.lineTo(x-2,y);ctx.closePath();ctx.fill()}}
 if(k==='inferno'){const r=46+3*tier();ctx.globalAlpha=.35+.15*Math.sin(T*9);ctx.strokeStyle='#ff7a30';ctx.lineWidth=1.5;ctx.setLineDash([4,3]);ctx.beginPath();ctx.arc(P.x,P.y,r,T,T+6.28);ctx.stroke();ctx.setLineDash([])}
 if(k==='aegis'){const on=S.aeg<=0;ctx.globalAlpha=on?.55+.2*Math.sin(T*6):.2;ctx.strokeStyle=on?'#ffe08a':'#6a6050';ctx.lineWidth=on?2:1;ctx.beginPath();ctx.arc(P.x,P.y-2,14,0,7);ctx.stroke();if(on){ctx.globalAlpha=.12;ctx.fillStyle='#ffe08a';ctx.fill()}}
 if(S.pop>0){ctx.globalAlpha=S.pop*2;ctx.strokeStyle='#ffe08a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y-2,14+(.4-S.pop)*40,0,7);ctx.stroke()}
 if(S.gust>0){ctx.globalAlpha=S.gust*2;ctx.strokeStyle='#c8f0e0';ctx.lineWidth=1.5;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(P.x,P.y-2,10+i*5,T*6+i*2,T*6+i*2+2.2);ctx.stroke()}}
 if(k==='siphon'){ctx.globalAlpha=.35;ctx.fillStyle='#6a9aff';for(let i=0;i<4;i++){const a=T*2+i*1.57;ctx.fillRect(Math.round(P.x+Math.cos(a)*11),Math.round(P.y-2+Math.sin(a)*11),2,2)}}
 if(k==='vengeance'&&S.ven<=0){ctx.globalAlpha=.5+.2*Math.sin(T*7);ctx.fillStyle='#ff4a6a';ctx.fillRect(Math.round(P.x)-1,Math.round(P.y)-22,2,3)}
 ctx.restore()};
// ring icons: the gem takes the ring's colour
const cache=new WeakMap(),i0=itemIcon;
itemIcon=function(it){const base=i0.apply(this,arguments);if(!it||it.slot!=='ring'||!COL[it.rt]||!base||typeof base.getContext!=='function')return base;
 let m=cache.get(base);if(!m){m={};cache.set(base,m)}if(m[it.rt])return m[it.rt];
 const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(base,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=.85;g.fillStyle=COL[it.rt];g.fillRect(4,0,8,5);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#fff';g.fillRect(7,2,1,1);return m[it.rt]=c};
globalThis.RINGFX={COL,S};
})();
