// weaponfx.js (1.0.61): weapon attack effects (muzzle flash, projectile look, impact), armor hit effects and ability-item flourishes. The look follows your gear: weapon type, traits, uniques and tier.
(function(){'use strict';
if(typeof fire!=='function'||typeof hurt!=='function'||typeof hitP!=='function'||typeof drawWeapon!=='function'||typeof upd!=='function')return;
const EL={flame:['#ff7a30','#ffd23a'],frost:['#8fe8ff','#ffffff'],storm:['#fff27a','#8ef'],void:['#b050ff','#3a1a5a'],holy:['#ffe08a','#ffffff'],nature:['#6fe07a','#c8ff9a'],blood:['#ff4a6a','#7a1020'],arcane:['#7ab8ff','#d8e8ff']};
const TCOL=['#39f0ff','#ff5ad8','#7dff6a','#ff4040','#ffe98a'];
const SHAPE={dagger:'streak',kris:'wave',bow:'arrow',huntbow:'arrow',sword:'slash',axe:'spin_axe',katana:'slash_thin',katana2:'slash_thin',star:'spin_star',lute:'note',skull:'skull',staff:'orb',orb:'orb_big',wand:'spark',fan:'wind',rattle:'feather',jingu:'ring',webcast:'thread',macuahuitl:'spin_axe',cobra:'wave'};
const UQ={'Mjolnir Shard':['spin_axe','storm'],"Zeus's Bolt":['bolt','storm'],'Phoenix Talon':['orb','flame'],'Gungnir Echo':['arrow','holy'],'Bow of Artemis':['arrow','arcane'],'Excalibur Fragment':['slash','holy'],'Heart of the Sun':['orb_big','flame'],'Hydra Fang':['streak','nature'],"Medusa's Gaze":['skull','nature'],'Hoarfrost Edge':['slash','frost'],'Skofnung':['slash','void'],'Cerberus Maw':['orb','flame'],'Kusanagi Echo':['slash_thin','storm'],'Cloud-Splitter':['wind','arcane'],'Anansi Last Thread':['thread','void'],'Vasuki Fang':['wave','nature']};
function wstyle(){const w=P.eq.weapon;let shape=SHAPE[w&&w.wt]||'orb',el=null;
 if(w&&w.uq&&UQ[w.nm]){shape=UQ[w.nm][0];el=UQ[w.nm][1]}
 else if(w&&w.tr){if(w.tr.ember||w.tr.blast)el='flame';else if(w.tr.storm)el='storm';else if(w.tr.stun)el='holy';else if(w.tr.pierce)el='arcane'}
 const t=w?Math.max(1,w.tier|0):1;let c0=el?EL[el][0]:null,c1=el?EL[el][1]:'#ffffff';if(t>=9){c0=TCOL[Math.min(13,t)-9];c1='#ffffff'}
 return{shape,el,c0,c1,t}}
const BL=[],FL=[],IM=[],AH=[],AF=[];
let impCd=0;
const colOf=(b,st)=>st.c0||b.col||'#ffffff';
function ghost(g,b,st,n,dt,sz){const c=colOf(b,st);for(let k=1;k<=n;k++){g.globalAlpha=.5/k;g.fillStyle=c;g.fillRect(Math.round(b.x-b.vx*dt*k)-sz/2,Math.round(b.y-b.vy*dt*k)-sz/2,sz,sz)}g.globalAlpha=1}
function spark(g,x,y,c,s){g.fillStyle=c;g.fillRect(Math.round(x)-s,Math.round(y),s*2+1,1);g.fillRect(Math.round(x),Math.round(y)-s,1,s*2+1)}
const PR={
 slash:(g,b,age,st,a)=>{const c=colOf(b,st);g.lineCap='round';g.strokeStyle=c;g.lineWidth=2.6;g.beginPath();g.arc(b.x-Math.cos(a)*3,b.y-Math.sin(a)*3,7,a-1.0,a+1.0);g.stroke();g.strokeStyle=st.c1;g.lineWidth=1;g.beginPath();g.arc(b.x-Math.cos(a)*3,b.y-Math.sin(a)*3,6,a-.8,a+.8);g.stroke();g.lineCap='butt'},
 slash_thin:(g,b,age,st,a)=>{const c=colOf(b,st);g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.moveTo(b.x-Math.cos(a)*14,b.y-Math.sin(a)*14);g.lineTo(b.x,b.y);g.stroke();g.strokeStyle=st.c1;g.lineWidth=1;g.beginPath();g.moveTo(b.x-Math.cos(a)*9,b.y-Math.sin(a)*9);g.lineTo(b.x,b.y);g.stroke()},
 streak:(g,b,age,st,a)=>{const c=colOf(b,st);g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.moveTo(b.x-Math.cos(a)*9,b.y-Math.sin(a)*9);g.lineTo(b.x,b.y);g.stroke();g.fillStyle=st.c1;g.fillRect(Math.round(b.x)-1,Math.round(b.y)-1,2,2)},
 wave:(g,b,age,st,a)=>{const c=colOf(b,st);g.strokeStyle=c;g.lineWidth=2;g.beginPath();for(let i=0;i<=8;i++){const d=i*2,w=Math.sin(age*18-i*.9)*3;g.lineTo(b.x-Math.cos(a)*d-Math.sin(a)*w,b.y-Math.sin(a)*d+Math.cos(a)*w)}g.stroke()},
 arrow:(g,b,age,st,a)=>{const c=colOf(b,st),ca=Math.cos(a),sa=Math.sin(a);g.strokeStyle=c;g.lineWidth=1.5;g.beginPath();g.moveTo(b.x-ca*10,b.y-sa*10);g.lineTo(b.x+ca*3,b.y+sa*3);g.stroke();g.fillStyle=st.c1;g.beginPath();g.moveTo(b.x+ca*6,b.y+sa*6);g.lineTo(b.x+ca*1-sa*2.5,b.y+sa*1+ca*2.5);g.lineTo(b.x+ca*1+sa*2.5,b.y+sa*1-ca*2.5);g.closePath();g.fill();g.strokeStyle=c;g.beginPath();g.moveTo(b.x-ca*10,b.y-sa*10);g.lineTo(b.x-ca*12-sa*2,b.y-sa*12+ca*2);g.moveTo(b.x-ca*10,b.y-sa*10);g.lineTo(b.x-ca*12+sa*2,b.y-sa*12-ca*2);g.stroke()},
 spin_axe:(g,b,age,st,a)=>{const r=age*16,c=colOf(b,st);g.save();g.translate(b.x,b.y);g.rotate(r);g.fillStyle=c;g.beginPath();g.moveTo(0,-5);g.lineTo(4,-1);g.lineTo(1,0);g.lineTo(1,5);g.lineTo(-1,5);g.lineTo(-1,0);g.lineTo(-4,-1);g.closePath();g.fill();g.fillStyle=st.c1;g.fillRect(-1,-4,2,2);g.restore()},
 spin_star:(g,b,age,st,a)=>{const r=age*22,c=colOf(b,st);g.save();g.translate(b.x,b.y);g.rotate(r);g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const rr=i%2?1.8:5,an=i*.785;g.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}g.closePath();g.fill();g.fillStyle=st.c1;g.fillRect(-1,-1,2,2);g.restore()},
 orb:(g,b,age,st,a)=>{const c=colOf(b,st);g.globalAlpha=.35;g.fillStyle=c;g.beginPath();g.arc(b.x,b.y,6,0,7);g.fill();g.globalAlpha=1;g.fillStyle=c;g.beginPath();g.arc(b.x,b.y,3.2,0,7);g.fill();g.fillStyle=st.c1;g.fillRect(Math.round(b.x)-1,Math.round(b.y)-1,2,2);ghost(g,b,st,4,.02,3)},
 orb_big:(g,b,age,st,a)=>{const c=colOf(b,st);g.globalAlpha=.28;g.fillStyle=c;g.beginPath();g.arc(b.x,b.y,9,0,7);g.fill();g.globalAlpha=.5;g.beginPath();g.arc(b.x,b.y,6,0,7);g.fill();g.globalAlpha=1;g.fillStyle=c;g.beginPath();g.arc(b.x,b.y,4,0,7);g.fill();g.fillStyle=st.c1;g.beginPath();g.arc(b.x-1,b.y-1,1.6,0,7);g.fill();ghost(g,b,st,5,.02,4)},
 spark:(g,b,age,st,a)=>{const c=colOf(b,st);spark(g,b.x,b.y,c,4);spark(g,b.x,b.y,st.c1,2);for(let i=0;i<3;i++){g.globalAlpha=.6-i*.18;spark(g,b.x-b.vx*.02*(i+1)+Math.sin(age*30+i)*2,b.y-b.vy*.02*(i+1)+Math.cos(age*30+i)*2,c,1)}g.globalAlpha=1},
 note:(g,b,age,st,a)=>{const c=colOf(b,st),y=b.y+Math.sin(age*14)*2;g.fillStyle=c;g.beginPath();g.ellipse(b.x,y,3,2.2,-.4,0,7);g.fill();g.fillRect(Math.round(b.x)+2,Math.round(y)-7,1,7);g.fillRect(Math.round(b.x)+2,Math.round(y)-7,3,1);g.globalAlpha=.4;g.strokeStyle=c;g.beginPath();g.arc(b.x,b.y,7+Math.sin(age*10)*2,a-.7,a+.7);g.stroke();g.globalAlpha=1},
 skull:(g,b,age,st,a)=>{const c=colOf(b,st);g.globalAlpha=.4;g.fillStyle=c;g.beginPath();g.arc(b.x,b.y,6,0,7);g.fill();g.globalAlpha=1;g.fillStyle='#e8f0e0';g.beginPath();g.arc(b.x,b.y-1,3.4,0,7);g.fill();g.fillRect(Math.round(b.x)-2,Math.round(b.y)+1,4,2);g.fillStyle='#15101c';g.fillRect(Math.round(b.x)-2,Math.round(b.y)-2,1,2);g.fillRect(Math.round(b.x)+1,Math.round(b.y)-2,1,2);ghost(g,b,st,4,.025,3)},
 wind:(g,b,age,st,a)=>{const c=colOf(b,st);g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.arc(b.x-Math.cos(a)*3,b.y-Math.sin(a)*3,6,a-1.2,a+1.2);g.stroke();g.lineWidth=1;g.globalAlpha=.6;g.beginPath();g.arc(b.x-Math.cos(a)*7,b.y-Math.sin(a)*7,5,a-1,a+1);g.stroke();g.globalAlpha=1;g.strokeStyle=st.c1;g.beginPath();g.moveTo(b.x-Math.cos(a)*12,b.y-Math.sin(a)*12);g.lineTo(b.x-Math.cos(a)*6,b.y-Math.sin(a)*6);g.stroke()},
 feather:(g,b,age,st,a)=>{const c=colOf(b,st);g.save();g.translate(b.x,b.y);g.rotate(a+Math.sin(age*12)*.4);g.fillStyle=c;g.beginPath();g.ellipse(0,0,5,1.8,0,0,7);g.fill();g.strokeStyle=st.c1;g.lineWidth=1;g.beginPath();g.moveTo(-5,0);g.lineTo(5,0);g.stroke();g.restore();ghost(g,b,st,3,.02,2)},
 ring:(g,b,age,st,a)=>{const c=colOf(b,st);g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.ellipse(b.x,b.y,3.5,6,a,0,7);g.stroke();g.strokeStyle=st.c1;g.lineWidth=1;g.beginPath();g.ellipse(b.x,b.y,2,4.5,a,0,7);g.stroke();ghost(g,b,st,3,.02,3)},
 thread:(g,b,age,st,a)=>{const c=colOf(b,st);g.strokeStyle=c;g.lineWidth=1;g.beginPath();g.moveTo(b.x,b.y);for(let i=1;i<=6;i++){const d=i*3,w=Math.sin(age*9+i)*1.5;g.lineTo(b.x-Math.cos(a)*d-Math.sin(a)*w,b.y-Math.sin(a)*d+Math.cos(a)*w)}g.stroke();g.fillStyle=st.c1;g.fillRect(Math.round(b.x)-1,Math.round(b.y)-1,3,3)},
 bolt:(g,b,age,st,a)=>{const c=colOf(b,st);g.strokeStyle=c;g.lineWidth=2.2;g.beginPath();g.moveTo(b.x,b.y);for(let i=1;i<=5;i++){const d=i*3,w=(i%2?1:-1)*3;g.lineTo(b.x-Math.cos(a)*d-Math.sin(a)*w,b.y-Math.sin(a)*d+Math.cos(a)*w)}g.stroke();g.strokeStyle=st.c1;g.lineWidth=1;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x-Math.cos(a)*8,b.y-Math.sin(a)*8);g.stroke()}};
// muzzle flash and impact by shape family
function flash(st){const a=Math.atan2(P.ay,P.ax);if(FL.length<8)FL.push({x:P.x+Math.cos(a)*9,y:P.y-2+Math.sin(a)*9,a,t:.14,st})}
const FAM={slash:'cut',slash_thin:'cut',streak:'cut',wave:'cut',arrow:'pierce',spin_axe:'chunk',spin_star:'chunk',orb:'magic',orb_big:'magic',spark:'magic',note:'magic',skull:'magic',wind:'magic',feather:'magic',ring:'magic',thread:'magic',bolt:'magic'};
function impact(e,st){if(IM.length<16)IM.push({x:e.x,y:e.y-2,t:.26,st,a:Math.random()*6.28})}
const f0=fire;
fire=function(){const n=pb.length,r=f0.apply(this,arguments);
 try{if(P&&P.eq&&P.eq.weapon&&pb.length>n){const st=wstyle();let c=0;for(let i=n;i<pb.length;i++){const b=pb[i];b.wf=st.shape;b.ws=st;b.wt0=T;c++}flash(st)}}catch(e){}return r};
const h0=hurt;
hurt=function(e,d){const was=e&&e.dead,r=h0.apply(this,arguments);
 try{if(P&&scene==='play'&&e&&d>=2&&T>impCd&&P.shoot!==undefined&&P.eq&&P.eq.weapon){impCd=T+.05;impact(e,wstyle())}}catch(x){}return r};
// armor hit effects
const hp0=hitP;
hitP=function(d){const a0=P?P.hp:0,r=hp0.apply(this,arguments);
 try{if(P&&P.hp<a0-.5&&P.eq&&P.eq.armor&&AH.length<6){const ar=P.eq.armor,t=Math.max(1,ar.tier|0);AH.push({x:P.x,y:P.y-2,t:.38,at:ar.at||'leather',c:t>=9?TCOL[Math.min(13,t)-9]:null})}}catch(e){}return r};
// ability item flourish
const ab0=ability;
ability=function(){if(!P||mode==='nexus')return ab0.apply(this,arguments);const m0=P.mp,r=ab0.apply(this,arguments);
 try{if(P.mp<m0-.5&&P.eq&&P.eq.ability&&AF.length<6){const it=P.eq.ability,t=Math.max(1,it.tier|0);AF.push({x:P.x,y:P.y-2,t:.7,ak:it.ak||'cloak',c:t>=9?TCOL[Math.min(13,t)-9]:null})}}catch(e){}return r};
const u0=upd;
upd=function(dt){u0.apply(this,arguments);for(const L of[FL,IM,AH,AF])for(let i=L.length-1;i>=0;i--){L[i].t-=dt;if(L[i].t<=0)L.splice(i,1)}};
const dw0=drawWeapon;
drawWeapon=function(){dw0.apply(this,arguments);if(!P||scene!=='play')return;
 ctx.save();ctx.imageSmoothingEnabled=false;const hw=W/Z/2+24,hh=H/Z/2+24;let drawn=0;
 for(const b of pb){if(!b.wf||drawn>140)continue;if(Math.abs(b.x-P.x)>hw||Math.abs(b.y-P.y)>hh)continue;drawn++;const a=b.a!==undefined?b.a:Math.atan2(b.vy,b.vx),fn=PR[b.wf];if(fn){try{fn(ctx,b,T-(b.wt0||T),b.ws,a)}catch(e){}}}
 for(const f of FL){const p=1-f.t/.14,c=f.st.c0||'#ffffff';ctx.globalAlpha=1-p;ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(f.x,f.y,3+p*7,f.a-.9,f.a+.9);ctx.stroke();ctx.fillStyle='#fff';ctx.fillRect(Math.round(f.x+Math.cos(f.a)*p*8),Math.round(f.y+Math.sin(f.a)*p*8),2,2)}
 for(const m of IM){const p=1-m.t/.26,fam=FAM[m.st.shape]||'magic',c=m.st.c0||'#ffffff';ctx.globalAlpha=1-p;ctx.strokeStyle=c;ctx.lineWidth=1.5;
  if(fam==='cut'){for(const o of[-.6,.6]){ctx.beginPath();ctx.moveTo(m.x-Math.cos(m.a+o)*(3+p*3),m.y-Math.sin(m.a+o)*(3+p*3));ctx.lineTo(m.x+Math.cos(m.a+o)*(6+p*6),m.y+Math.sin(m.a+o)*(6+p*6));ctx.stroke()}}
  else if(fam==='pierce'){for(let i=0;i<6;i++){const an=i*1.047+m.a;ctx.beginPath();ctx.moveTo(m.x+Math.cos(an)*2,m.y+Math.sin(an)*2);ctx.lineTo(m.x+Math.cos(an)*(3+p*9),m.y+Math.sin(an)*(3+p*9));ctx.stroke()}}
  else if(fam==='chunk'){ctx.fillStyle=c;for(let i=0;i<5;i++){const an=i*1.257+m.a,d=2+p*10;ctx.fillRect(Math.round(m.x+Math.cos(an)*d),Math.round(m.y+Math.sin(an)*d),2,2)}ctx.beginPath();ctx.arc(m.x,m.y,3+p*7,0,7);ctx.stroke()}
  else{ctx.beginPath();ctx.arc(m.x,m.y,2+p*9,0,7);ctx.stroke();ctx.fillStyle=m.st.c1;for(let i=0;i<4;i++){const an=i*1.57+m.a;ctx.fillRect(Math.round(m.x+Math.cos(an)*(2+p*8)),Math.round(m.y+Math.sin(an)*(2+p*8)),2,2)}}}
 for(const h of AH){const p=1-h.t/.38;ctx.globalAlpha=1-p;
  if(h.at==='heavy'){ctx.strokeStyle=h.c||'#dfe8f4';ctx.lineWidth=1.5;for(let i=0;i<7;i++){const an=i*.9;ctx.beginPath();ctx.moveTo(h.x+Math.cos(an)*4,h.y+Math.sin(an)*4);ctx.lineTo(h.x+Math.cos(an)*(6+p*10),h.y+Math.sin(an)*(6+p*10));ctx.stroke()}}
  else if(h.at==='robe'){ctx.strokeStyle=h.c||'#8fb0ff';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(h.x,h.y,6+p*10,0,7);ctx.stroke();ctx.fillStyle=h.c||'#cfe0ff';for(let i=0;i<5;i++){const an=i*1.257+p*3;ctx.fillRect(Math.round(h.x+Math.cos(an)*(8+p*6)),Math.round(h.y+Math.sin(an)*(8+p*6)),2,2)}}
  else{ctx.fillStyle=h.c||'#a88a60';for(let i=0;i<6;i++){const an=i*1.047;ctx.beginPath();ctx.arc(h.x+Math.cos(an)*(4+p*9),h.y+Math.sin(an)*(3+p*6)+2,2.2-p*1.5,0,7);ctx.fill()}}}
 for(const f of AF){const p=1-f.t/.7,c=f.c||'#ffe9a8';ctx.globalAlpha=1-p;ctx.strokeStyle=c;ctx.fillStyle=c;ctx.lineWidth=1.5;
  if(f.ak==='cloak'){ctx.setLineDash([3,3]);ctx.beginPath();ctx.arc(f.x,f.y,8+p*16,0,7);ctx.stroke();ctx.setLineDash([])}
  else if(f.ak==='quiver'){for(let i=-2;i<=2;i++){const an=-1.57+i*.35;ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*6,f.y+Math.sin(an)*6);ctx.lineTo(f.x+Math.cos(an)*(8+p*18),f.y+Math.sin(an)*(8+p*18));ctx.stroke()}}
  else if(f.ak==='shield'){ctx.beginPath();for(let i=0;i<6;i++){const an=i*1.047,r=10+p*10;i?ctx.lineTo(f.x+Math.cos(an)*r,f.y+Math.sin(an)*r):ctx.moveTo(f.x+Math.cos(an)*r,f.y+Math.sin(an)*r)}ctx.closePath();ctx.stroke()}
  else if(f.ak==='spell'){ctx.beginPath();ctx.arc(f.x,f.y,10+p*8,p*6,p*6+5);ctx.stroke();for(let i=0;i<4;i++){const an=i*1.57+p*4;ctx.fillRect(Math.round(f.x+Math.cos(an)*(10+p*8)),Math.round(f.y+Math.sin(an)*(10+p*8)),2,2)}}
  else if(f.ak==='tome'){for(let i=0;i<5;i++){const an=i*1.257+p*5,r=6+p*16;ctx.fillRect(Math.round(f.x+Math.cos(an)*r),Math.round(f.y-p*10+Math.sin(an)*r*.5),3,4)}}
  else{for(let i=0;i<6;i++){const an=i*1.047,r=6+p*14;ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*r,f.y+Math.sin(an)*r);ctx.lineTo(f.x+Math.cos(an)*(r+4),f.y+Math.sin(an)*(r+4)-3);ctx.stroke()}}}
 ctx.restore()};
globalThis.WEAPONFX={PR,SHAPE,UQ,wstyle,EL};
})();
