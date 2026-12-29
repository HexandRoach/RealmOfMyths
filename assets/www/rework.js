// rework.js v23: Reaper (soul combo, soul orbs, execute, boomerang soul storm, soul mend) and Tidecaller (tide cycle, brine trail, whirlpool, tsunami)
(function(){
const RV=CL.find(c=>c.id=='revenant'),SK=CL.find(c=>c.id=='selkie');
RV.ab={n:'Soul Storm',mp:50,k:'harvest'};RV.wn='Harvest Scythe';SK.ab={n:'Maelstrom',mp:45,k:'tide'};SK.wn='Brinewrack Trident';
const SW=[],TRL=[],WH=[];let lastTr={x:0,y:0},sm=0,mendCd=0,tideT=0;
const tideL=()=>.5+.5*Math.sin(T*.7854);
const isR=()=>P&&P.c.id=='revenant',isS=()=>P&&P.c.id=='selkie';
// ---- weapons
const fr30=fire;
fire=function(){const id=P.c.id;if(id!='revenant'&&id!='selkie')return fr30();const n=pb.length;fr30();const m=pb.splice(n);if(!m.length)return;const d=m[0].d,a=Math.atan2(P.ay,P.ax);
 if(id=='revenant'){const dd=d*(1+.04*(P.souls||0));P.cmb=((P.cmb||0)+1)%3;
  if(P.cmb==0){for(let i=0;i<12;i++)bul(pb,P.x,P.y,i/12*6.283+T,230,dd*.8,{rg:46,col:'#b070ff',sz:5,pi:1,ex:1});P.reap=.25;shake=Math.max(shake,.08)}
  else{const dir=P.cmb==1?1:-1;for(let i=0;i<5;i++)bul(pb,P.x,P.y,a+dir*(-.5+i*.25),210,dd*.62,{rg:48,col:'#b070ff',sz:5,pi:1,ex:1})}}
 else{const L=tideL();
  if(L>.66){for(let i=-1;i<=1;i++)bul(pb,P.x,P.y,a+i*.2,260,d*.72,{rg:5.4*16*1.3,col:'#7affea',sz:4,pi:1})}
  else if(L<.34)bul(pb,P.x,P.y,a,200,d*1.5,{rg:5.4*16*.9,col:'#2a7aff',sz:6,pi:1,pl:1});
  else for(let i=-1;i<=1;i+=2)bul(pb,P.x,P.y,a+i*.07,240,d*.92,{rg:5.4*16,col:'#4ac8ff',sz:4,pi:1})}};
// ---- abilities
NEWAB.harvest=function(){const s=P.souls||0,n=6+s*2,D=dmgP()*apP()*(1+s*.08);P.souls=0;for(let i=0;i<n;i++){bul(pb,P.x,P.y,i/n*6.283,200,D,{rg:90,col:'#b070ff',sz:5,pi:1,ex:1});const b=pb[pb.length-1];b.bm=1;b.half=b.life;b.life*=2.1;b.ag=0}
 const h=Math.min(70,s*7);P.hp=Math.min(mhp(),P.hp+h);if(h)ft.push({x:P.x,y:P.y-14,s:'+'+h,c:'#c8a0ff',l:.8});fxr.push({x:P.x,y:P.y,r:90,l:.5});burst(P.x,P.y,'#b070ff',24+s*3,110,2)};
NEWAB.tide=function(){const a=Math.atan2(P.ay,P.ax),D=dmgP()*apP();
 if(tideL()>.66){for(let i=-4;i<=4;i++)bul(pb,P.x,P.y,a+i*.09,210,D*1.5,{rg:220,col:'#7affea',sz:5,pi:1});fxr.push({x:P.x,y:P.y,r:60,l:.4});burst(P.x,P.y,'#7affea',22,120,2);note('TSUNAMI!')}
 else{WH.push({x:P.x+Math.cos(a)*100,y:P.y+Math.sin(a)*100,t:4.5,tk:0,D});burst(P.x+Math.cos(a)*100,P.y+Math.sin(a)*100,'#4ac8ff',18,80,2)}};
// ---- souls from kills
const hu30=hurt;
hurt=function(e,d){const was=e.dead;hu30(e,d);if(!was&&e.dead&&isR()&&(mode=='realm'||mode=='dungeon')){const g=e.boss?5:1;P.souls=Math.min(10,(P.souls||0)+g);SW.push({x:e.x,y:e.y,t:.6})}};
// ---- per-frame logic
const up30=upd;
upd=function(dt){if(P&&scene=='play'&&(mode=='realm'||mode=='dungeon')){
  for(const e of en){e._ox=e.x;e._oy=e.y}
  if(isR()){if(P.reap>0)P.reap-=dt;mendCd-=dt;if(P.hp<mhp()*.2&&(P.souls||0)>=4&&mendCd<=0){P.souls-=4;P.hp=Math.min(mhp(),P.hp+mhp()*.25);mendCd=20;note('SOULS MEND YOU');burst(P.x,P.y,'#c8a0ff',20,90,2)}
   for(const b of pb)if(b.ex)for(const e of en)if(!e.dead&&!e.boss&&e.hp<e.mx*.2&&Math.hypot(e.x-b.x,e.y-b.y)<(e.r||6)+6)hurt(e,e.hp+1)}
  for(let i=SW.length-1;i>=0;i--){const s=SW[i];s.t-=dt;if(s.t<=0)SW.splice(i,1)}
  if(isS()){const L=tideL();
   if(Math.hypot(P.x-lastTr.x,P.y-lastTr.y)>9){lastTr={x:P.x,y:P.y};TRL.push({x:P.x,y:P.y+5,t:3});if(TRL.length>30)TRL.shift()}
   if(L>.66){let mx=(keys.d?1:0)-(keys.a?1:0)+P.mx,my=(keys.s?1:0)-(keys.w?1:0)+P.my;const l=Math.hypot(mx,my);if(l>.1){if(l>1){mx/=l;my/=l}mv(P,mx*spdP()*.14*dt,my*spdP()*.14*dt,4)}}
   for(const b of pb)if(b.pl)for(const e of en)if(!e.dead&&!(b.pd&&b.pd.includes(e))&&Math.hypot(e.x-b.x,e.y-b.y)<(e.r||6)+8){(b.pd=b.pd||[]).push(e);if(!e.boss){const q=Math.hypot(P.x-e.x,P.y-e.y)||1;mv(e,(P.x-e.x)/q*26,(P.y-e.y)/q*26,e.r||5)}e.sl=1.2}
   for(const t of TRL){t.t-=dt;if(Math.hypot(P.x-t.x,P.y-t.y)<14&&P.hp<mhp())P.hp=Math.min(mhp(),P.hp+mhp()*.012*dt);for(const e of en)if(!e.dead&&Math.hypot(e.x-t.x,e.y-t.y)<14)e.sl=.4}
   for(let i=TRL.length-1;i>=0;i--)if(TRL[i].t<=0)TRL.splice(i,1)}
  for(let i=WH.length-1;i>=0;i--){const w=WH[i];w.t-=dt;w.tk-=dt;for(const e of en){if(e.dead)continue;const dx=w.x-e.x,dy=w.y-e.y,q=Math.hypot(dx,dy);if(q<64){e.sl=.3;if(!e.boss&&q>4)mv(e,dx/q*70*dt,dy/q*70*dt,e.r||5)}}
   if(w.tk<=0){w.tk=.4;for(const e of en)if(!e.dead&&Math.hypot(e.x-w.x,e.y-w.y)<64)hurt(e,w.D*.35)}if(w.t<=0)WH.splice(i,1)}}
 up30(dt);
 if(P&&scene=='play')for(const e of en)if(e.sl>0){e.sl-=dt;if(e._ox!==undefined){e.x=e._ox+(e.x-e._ox)*.5;e.y=e._oy+(e.y-e._oy)*.5}}};
// ---- visuals
const dw30=drawWeapon;
drawWeapon=function(){dw30();if(!P||!(mode=='realm'||mode=='dungeon'))return;ctx.save();
 for(const t of TRL){const al=Math.min(.5,t.t/3*.5);ctx.globalAlpha=al;ctx.fillStyle='#4ac8ff';ctx.beginPath();ctx.ellipse(t.x,t.y,7,3,0,0,7);ctx.fill();ctx.fillStyle='#bff';ctx.globalAlpha=al*.6;ctx.fillRect(t.x-2,t.y-1,3,1)}
 for(const w of WH){const f=Math.min(1,w.t),r=64;ctx.globalAlpha=.5*f;ctx.strokeStyle='#7affea';ctx.lineWidth=1.5;for(let k=0;k<3;k++){ctx.beginPath();for(let a=0;a<5.5;a+=.25){const rr=r*(.15+.85*a/5.5)*(1-k*.18),g=a*1.6+T*(5+k)+k*2.1;const x=w.x+Math.cos(g)*rr,y=w.y+Math.sin(g)*rr*.6;if(a==0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke()}ctx.fillStyle='rgba(40,120,255,.18)';ctx.beginPath();ctx.ellipse(w.x,w.y,r,r*.6,0,0,7);ctx.fill()}
 if(isR()){const s=P.souls||0;for(let i=0;i<s;i++){const a=T*2.2+i/Math.max(1,s)*6.283,x=P.x+Math.cos(a)*15,y=P.y-4+Math.sin(a)*8;ctx.globalAlpha=.9;ctx.fillStyle='#0a0610';ctx.fillRect(x-2,y-2,5,5);ctx.fillStyle='#c8a0ff';ctx.fillRect(x-1,y-1,3,3);ctx.fillStyle='#fff';ctx.fillRect(x,y-1,1,1)}
  if(P.reap>0){ctx.globalAlpha=P.reap*3;ctx.strokeStyle='#b070ff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(P.x,P.y,46*(1-P.reap*2),0,7);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke()}}
 for(const s of SW){const q=1-s.t/.6,x=s.x+(P.x-s.x)*q,y=s.y+(P.y-s.y)*q-Math.sin(q*3.14)*10;ctx.globalAlpha=1-q*.4;ctx.fillStyle='#c8a0ff';ctx.fillRect(x-1,y-1,3,3)}
 ctx.restore()};
const hud30=hud;
hud=function(){hud30();if(!P||!(mode=='realm'||mode=='dungeon'))return;
 if(isR()){txt('SOULS '+(P.souls||0)+'/10  (+'+(4*(P.souls||0))+'% dmg)  swing '+(((P.cmb||0)+1)%3==0?'REAP!':((P.cmb||0)+1)%3+'/3'),8,H-24-(actPet()?0:0),9,'#c8a0ff')}
 else if(isS()){const L=tideL(),fl=L>.66,eb=L<.34;ctx.fillStyle='#000';ctx.fillRect(7,H-34,82,10);ctx.fillStyle='#10305a';ctx.fillRect(8,H-33,80,8);ctx.fillStyle=fl?'#7affea':eb?'#2a5aff':'#4ac8ff';ctx.fillRect(8,H-33,80*L,8);txt((fl?'FLOOD: waves + speed':eb?'EBB: heavy pulling spear':'TIDE RISING/FALLING'),8,H-38,9,fl?'#7affea':'#8cf')}};
})();
