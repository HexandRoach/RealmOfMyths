// rotmg.js (1.0.49): every hero's ability reworked on the Realm of the Mad God class model, with clear ranges and areas. Weapon ranges follow RotMG weapon types.
(function(){'use strict';
if(typeof NEWAB==='undefined'||typeof CL==='undefined'||typeof upd!=='function')return;
const TL=16,A=()=>Math.atan2(P.ay,P.ax),DM=()=>dmgP()*apP();
const toward=r=>{const a=A();return{x:P.x+Math.cos(a)*r,y:P.y+Math.sin(a)*r,a}};
const within=(x,y,r,f)=>{for(const e of en.slice())if(!e.dead&&Math.hypot(e.x-x,e.y-y)<=r+(e.r||5))f(e)};
const ring=(x,y,r,col)=>{fxr.push({x,y,r,l:.4});burst(x,y,col,18,90,2)};
const stunE=(e,t)=>{if(e.boss){if(!(e._sb>T)){e.st=Math.max(e.st||0,Math.min(.4,t));e._sb=T+2}}else e.st=Math.max(e.st||0,t)};
const heal=f=>{const h=Math.round(mhp()*f);P.hp=Math.min(mhp(),P.hp+h);ft.push({x:P.x,y:P.y-14,s:'+'+h,c:'#7f7',l:.8})};
const cost=()=>Math.round(P.c.ab.mp*(1-.025*P.b.w)),refund=()=>{P.mp=Math.min(mmp(),P.mp+cost())};
function reach(r){const a=A();let d=0;for(let s=6;s<=r;s+=6){if(!canMove(P.x+Math.cos(a)*s,P.y+Math.sin(a)*s,3))break;d=s}return{x:P.x+Math.cos(a)*d,y:P.y+Math.sin(a)*d,d,a}}
const AI={
 goblin:{n:'Cloak of Shadows',mp:55,k:'cloak',rng:0,rad:0,d:'5s speedy, enemies hit you 60% less'},
 skeleton:{n:'Quiver Shot',mp:45,k:'quiver',rng:8,rad:0,d:'one big piercing arrow'},
 minotaur:{n:'Helm of Bloodlust',mp:50,k:'bloodlust',rng:0,rad:0,d:'5s berserk and speedy'},
 medusa:{n:'Orb of Stasis',mp:50,k:'stasis',rng:8,rad:3,d:'freezes enemies, curse +25% dmg'},
 banshee:{n:'Spell Bomb',mp:60,k:'spellbomb',rng:8,rad:6,d:'lands, then bursts into 20 shots'},
 kitsune:{n:'Prism',mp:45,k:'prism',rng:7,rad:5,d:'teleport; decoy stuns foes you leave'},
 anubis:{n:'Seal of Blessing',mp:50,k:'seal',rng:0,rad:0,d:'heal 18% and damaging 6s'},
 shaman:{n:'Scepter',mp:55,k:'scepter',rng:9,rad:5,d:'chain lightning, 4 targets'},
 dryad:{n:'Tome of Healing',mp:45,k:'tome',rng:0,rad:6,d:'heal 30% of max life'},
 dragonkin:{n:'Shield',mp:40,k:'shield',rng:0,rad:3,d:'armored 5s, stuns nearby foes'},
 nightblade:{n:'Poison',mp:45,k:'venom',rng:8,rad:3,d:'thrown poison cloud, damage over time'},
 huntress:{n:'Trap',mp:35,k:'trap2',rng:5,rad:4.7,d:'arms, then explodes and stuns'},
 ronin:{n:'Wakizashi',mp:40,k:'wakizashi',rng:4.5,rad:1.5,d:'slashing dash, brief guard'},
 shinobi:{n:'Ninja Star',mp:40,k:'ninja',rng:6,rad:0,d:'5 piercing stars, 4s speedy berserk'},
 helwitch:{n:'Skull',mp:40,k:'skull2',rng:0,rad:6,d:'drains 5 foes, heals you'},
 skald:{n:'Lute',mp:45,k:'lute',rng:0,rad:0,d:'7s inspired: +25% range, faster fire'}};
const INFO={golem:{rng:0,rad:4.4},phoenix:{rng:7.5,rad:0},harpy:{rng:0,rad:6.9},caller:{rng:8.8,rad:0},kensei:{rng:4.5,rad:0},wukong:{rng:8.8,rad:3.3},anansi:{rng:5,rad:3.9},tezcat:{rng:0,rad:9.4},naga:{rng:0,rad:2.1},revenant:{rng:0,rad:0},selkie:{rng:6.3,rad:4}};
for(const id in AI){const c=CL.find(q=>q.id===id);if(c){const a=AI[id];c.ab={n:a.n,mp:a.mp,k:a.k}}}
// weapon ranges by RotMG weapon type: staves 8.55, katana 4.745 and piercing
{const set=(id,f)=>{const c=CL.find(q=>q.id===id);if(c)f(c)};
 set('banshee',c=>{c.sh.rg=8.55*TL});set('helwitch',c=>{c.sh.rg=8.55*TL});
 for(const id of['shinobi','ronin','kensei'])set(id,c=>{c.sh.pi=1;if(id==='shinobi')c.sh.rg=4.745*TL;if(globalThis.BAL&&BAL.tgt&&c.st&&c.wr){const rate=(1.5+6.5*c.st[5]/75)*c.wr;c.wd=Math.max(1,Math.round(BAL.tgt(c)/(rate*(.5+c.st[2]/50)*1.98*c.sh.n)));c.dmg=c.wd}})}
const BOLTS=[],TR2=[];
NEWAB.cloak=function(){P.cloak=5;P.sp2=5;ring(P.x,P.y,24,'#7a7aa0')};
NEWAB.quiver=function(){const a=A();bul(pb,P.x,P.y,a,320,DM()*5,{rg:8*TL,col:'#ffffff',sz:6,pi:1});ring(P.x,P.y,16,'#ffffff')};
NEWAB.bloodlust=function(){P.bz=5;P.sp2=5;ring(P.x,P.y,30,'#ff5a3a')};
NEWAB.stasis=function(){const t=toward(8*TL);within(t.x,t.y,3*TL,e=>{if(!e.boss)stunE(e,3.5);e.cu=T+5});ring(t.x,t.y,3*TL,'#c8a0ff')};
NEWAB.spellbomb=function(){const t=toward(8*TL);for(let i=0;i<20;i++)bul(pb,t.x,t.y,i/20*6.2832,190,DM()*1.7,{rg:6*TL,col:'#b8a0ff',sz:4,pi:1});ring(t.x,t.y,40,'#b8a0ff')};
NEWAB.prism=function(){const x0=P.x,y0=P.y,d=reach(7*TL);within(x0,y0,5*TL,e=>stunE(e,1.2));ring(x0,y0,5*TL,'#ffd06a');P.x=d.x;P.y=d.y;ring(P.x,P.y,22,'#ffd06a')};
NEWAB.seal=function(){heal(.18);P.rg=6;ring(P.x,P.y,30,'#ffe080')};
NEWAB.scepter=function(){const a=A(),R=9*TL,J=5*TL,D=DM()*3;let best=null,bs=1e9;
 for(const e of en){if(e.dead)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d>R)continue;let da=Math.abs(Math.atan2(dy,dx)-a);da=Math.min(da,6.2832-da);if(da>.6)continue;const s=d+da*80;if(s<bs){bs=s;best=e}}
 if(!best){refund();note('No target in range');return}
 const hit=new Set(),pts=[{x:P.x,y:P.y}];let cur=best,dmg=D;
 for(let i=0;i<4&&cur;i++){hit.add(cur);pts.push({x:cur.x,y:cur.y});hurt(cur,dmg);dmg*=.85;let nx=null,nd=J;for(const e of en)if(!e.dead&&!hit.has(e)){const d=Math.hypot(e.x-cur.x,e.y-cur.y);if(d<nd){nd=d;nx=e}}cur=nx}
 BOLTS.push({p:pts,t:.3});burst(best.x,best.y,'#ffe870',14,90,2)};
NEWAB.tome=function(){heal(.3);ring(P.x,P.y,6*TL,'#7fffa0')};
NEWAB.shield=function(){P.arm=5;within(P.x,P.y,3*TL,e=>stunE(e,1));ring(P.x,P.y,3*TL,'#d8b040')};
NEWAB.venom=function(){const t=toward(8*TL);within(t.x,t.y,3*TL,e=>{hurt(e,DM()*.6);e.bn=5;e.bd=dmgP()*.45});ring(t.x,t.y,3*TL,'#6aff8a')};
NEWAB.trap2=function(){const t=toward(5*TL);TR2.push({x:t.x,y:t.y,t:.7,D:DM()*2.2})};
NEWAB.wakizashi=function(){const x0=P.x,y0=P.y,d=reach(4.5*TL),seen=new Set(),n=Math.max(1,Math.ceil(d.d/8));
 for(let i=1;i<=n;i++){const x=x0+(d.x-x0)*i/n,y=y0+(d.y-y0)*i/n;within(x,y,1.5*TL,e=>{if(!seen.has(e)){seen.add(e);hurt(e,DM()*2.5)}})}
 P.x=d.x;P.y=d.y;P.ward=Math.max(P.ward||0,.5);burst(x0,y0,'#e8f0f8',14,90,2);ring(P.x,P.y,20,'#e8f0f8')};
NEWAB.ninja=function(){const a=A();for(let i=-2;i<=2;i++)bul(pb,P.x,P.y,a+i*.16,300,DM()*1.3,{rg:6*TL,col:'#c8d0e0',sz:4,pi:1});P.sp2=4;P.bz=4;ring(P.x,P.y,20,'#c8d0e0')};
NEWAB.skull2=function(){const t=en.filter(e=>!e.dead&&Math.hypot(e.x-P.x,e.y-P.y)<=6*TL+(e.r||5)).sort((a,b)=>dist(a,P)-dist(b,P)).slice(0,5);
 if(!t.length){refund();note('No target in range');return}
 let tot=0;for(const e of t){const d=DM()*1.4;hurt(e,d);tot+=d;fxr.push({x:e.x,y:e.y,r:8,l:.2});BOLTS.push({p:[{x:e.x,y:e.y},{x:P.x,y:P.y}],t:.25,c:'#6aff9a'})}
 const h=Math.min(90,Math.round(tot*.3));P.hp=Math.min(mhp(),P.hp+h);if(h)ft.push({x:P.x,y:P.y-14,s:'+'+h,c:'#7f7',l:.8});burst(P.x,P.y,'#6aff9a',14,70,2)};
NEWAB.lute=function(){P.insp=7;P.mp=Math.min(mmp(),P.mp+mmp()*.1);ring(P.x,P.y,30,'#ffd06a')};
const h0=hurt;hurt=function(e,d){if(e&&e.cu>T)d*=1.25;return h0(e,d)};
const hp0=hitP;hitP=function(d){if(P){if(P.cloak>0)d*=.4;if(P.arm>0)d*=.5}return hp0(d)};
const fr0=fire;fire=function(){const n=pb.length;fr0();if(P.insp>0)for(let i=n;i<pb.length;i++)pb[i].life*=1.25};
const u0=upd;upd=function(dt){
 if(P&&scene==='play'){
  for(const k of['cloak','arm','insp','sp2','bz'])if(P[k]>0)P[k]-=dt;
  if(P.sp2>0){let mx=(keys.d?1:0)-(keys.a?1:0)+P.mx,my=(keys.s?1:0)-(keys.w?1:0)+P.my;const l=Math.hypot(mx,my);if(l>.1){if(l>1){mx/=l;my/=l}mv(P,mx*spdP()*.5*dt,my*spdP()*.5*dt,4)}}
  if(P.bz>0)P.cd-=dt*.5;if(P.insp>0)P.cd-=dt*.25;
  for(let i=TR2.length-1;i>=0;i--){const t=TR2[i];t.t-=dt;if(t.t<=0){TR2.splice(i,1);within(t.x,t.y,4.7*TL,e=>{hurt(e,t.D);if(!e.boss)e.st=Math.max(e.st||0,2.2);e.sl=Math.max(e.sl||0,2.5)});ring(t.x,t.y,4.7*TL,'#e8c070')}}
  for(let i=BOLTS.length-1;i>=0;i--){BOLTS[i].t-=dt;if(BOLTS[i].t<=0)BOLTS.splice(i,1)}}
 u0(dt)};
const dw0=drawWeapon;drawWeapon=function(){dw0();if(!P||scene!=='play')return;ctx.save();
 for(const t of TR2){ctx.strokeStyle='rgba(232,192,112,'+(.5+.4*Math.sin(T*20))+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(t.x,t.y,8+(.7-t.t)*10,0,7);ctx.stroke()}
 for(const b of BOLTS){ctx.strokeStyle=b.c||'#ffe870';ctx.lineWidth=2;ctx.globalAlpha=Math.min(1,b.t*4);ctx.beginPath();b.p.forEach((q,i)=>{const j=i?(Math.random()-.5)*6:0;ctx[i?'lineTo':'moveTo'](q.x+j,q.y+j)});ctx.stroke()}
 ctx.globalAlpha=.5;ctx.lineWidth=1.5;
 if(P.cloak>0){ctx.setLineDash([3,3]);ctx.strokeStyle='#9a9ac0';ctx.beginPath();ctx.arc(P.x,P.y-2,13,0,7);ctx.stroke();ctx.setLineDash([])}
 if(P.arm>0){ctx.strokeStyle='#d8b040';ctx.beginPath();ctx.arc(P.x,P.y-2,15,0,7);ctx.stroke()}
 if(P.insp>0){ctx.strokeStyle='#ffd06a';ctx.beginPath();ctx.arc(P.x,P.y-2,17+Math.sin(T*8),0,7);ctx.stroke()}
 ctx.restore()};
const inv0=invUI;invUI=function(){inv0();if(!pan||!P)return;const a=AI[P.c.id]||null,i=INFO[P.c.id]||null,ab=P.c.ab,x=pan.x+10+4*68+10,y=pan.y+254;
 txt('Ability: '+ab.n+'   '+cost()+' MP',x,y,9,'#8af');
 const r=a?a.rng:i?i.rng:null,q=a?a.rad:i?i.rad:null;
 if(r!==null)txt((r?'Range '+r+' tiles   ':'Self   ')+(q?'Area '+q+' tiles':''),x,y+12,9,'#8af');
 if(a)txt(a.d,x,y+24,8,'#9ab')};
globalThis.ROTMG={AI,INFO};
})();
