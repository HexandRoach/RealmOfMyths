// dungeons3.js (1.0.83): three new dungeons, each with its own theme, enemies, hazards and a boss with a new attack pattern: the Thorn Court (fae queen), the Obsidian Observatory (astral stargazer) and the Rakshasa Palace (ten-headed king). They join the normal dungeon portals and drop boss sets like the others.
(function(){'use strict';
if(typeof DUN==='undefined'||typeof atkE!=='function'||typeof upd!=='function'||typeof drawWeapon!=='function'||typeof bul!=='function'||typeof add!=='function'||typeof SETN==='undefined'||typeof SETD==='undefined'||typeof enterDungeon!=='function'||typeof exitDungeon!=='function')return;
if(DUN.some(d=>d.boss&&d.boss.id==='thornqueen'))return;
const ND=[
{n:'Thorn Court',z:2,lay:'maze',pool:['spider','bogwitch','wolf','harpy'],f:['#4a6a4a','#446444','#507050'],w:['#1c2a22','#1c2a22','#1c2a22'],fx:'20,4,22',pc:'255,140,200',props:['bush','flowers','mush','p_bones'],pots:['h','x'],boss:{id:'thornqueen',n:'Thorn Queen Mab',hp:5200,spd:30,dmg:30,xp:650,mvt:'keep',atk:'thorn',t:3,r:12,k:2.6,boss:1,dun:1,lc:1}},
{n:'Obsidian Observatory',z:3,lay:'pillars',pool:['lich','wraith','golem','wisp'],f:['#2a2f4a','#262b44','#2e3452'],w:['#0e1020','#0e1020','#0e1020'],fx:'8,6,30',pc:'160,190,255',props:['obelisk','p_pillar','p_urn'],pots:['w','m'],boss:{id:'stargazer',n:'Astral Stargazer',hp:6800,spd:26,dmg:34,xp:880,mvt:'keep',atk:'star',t:3,r:12,k:2.6,boss:1,dun:1,lc:1}},
{n:'Rakshasa Palace',z:3,lay:'rooms',pool:['demon','imp','cyclops','lich'],f:['#6a3a2a','#643426','#704030'],w:['#2a1014','#2a1014','#2a1014'],fx:'32,6,10',pc:'255,90,120',props:['p_pillar','p_cauldron','p_coffin','p_urn'],pots:['a','d'],boss:{id:'ravana',n:'Ravana, the Ten-Crowned',hp:7400,spd:32,dmg:36,xp:930,mvt:'chase',atk:'ten',t:3,r:13,k:2.7,boss:1,dun:1,lc:1}}];
const SN={thornqueen:['Thornbound','Thorn Queen\'s Regalia'],stargazer:['Astral','Stargazer\'s Vestments'],ravana:['Ten-Crowned','Rakshasa King\'s Regalia']};
ND.forEach(D=>{DUN.push(D);const k=DUN.length-1,s=SN[D.boss.id];SETN[D.boss.id]=s;SETD[D.boss.id]={id:D.boss.id,k,sn:s[0],n:s[1],p:D.pots.slice(0,2),z:D.z>=3?3:D.z}});
// ---------- hazards (own lists, so they work in every dungeon)
const HZ=[],TL=[];
const tele=(x,y,r,t,dmg,bm,col)=>{if(HZ.length<60)HZ.push({x,y,r,tele:t,t0:t,dmg,bm:bm||0,col:col||'255,110,180',pool:0})};
const ed=enterDungeon;enterDungeon=function(){HZ.length=0;TL.length=0;return ed.apply(this,arguments)};
const ex=exitDungeon;exitDungeon=function(){HZ.length=0;TL.length=0;return ex.apply(this,arguments)};
const up=upd;
upd=function(dt){up(dt);if(!P||scene!=='play'||mode!=='dungeon'||!(HZ.length||TL.length))return;
 for(let i=HZ.length-1;i>=0;i--){const h=HZ[i];
  if(h.tele>0){h.tele-=dt;if(h.tele<=0){if(h.bm){const b=h.bm;for(let j=0;j<b;j++)bul(eb,h.x,h.y,j/b*6.2832+Math.random(),88,h.dmg*.55,{rg:240,col:'rgb('+h.col+')',sz:3})}
    if(Math.hypot(P.x-h.x,P.y-h.y)<h.r&&!(P.dash>0))hitP(h.dmg);burst(h.x,h.y,'#ffb0d8',10,70,2);h.pool=1;h.t=h.pl||3.5;h.tk=0}}
  else{h.t-=dt;h.tk-=dt;if(h.tk<=0){h.tk=.5;if(Math.hypot(P.x-h.x,P.y-h.y)<h.r&&!(P.dash>0))hitP(h.dmg*.3)}if(h.t<=0)HZ.splice(i,1)}}
 for(let i=TL.length-1;i>=0;i--){const t=TL[i];t.t-=dt;if(t.t<=0){TL.splice(i,1);for(let k=0;k<3;k++)for(let j=-4;j<=4;j++)bul(eb,t.x,t.y,t.a+j*.045,170+k*28,t.d,{rg:420,col:'#fff0a0',sz:3})}}};
const dw=drawWeapon;
drawWeapon=function(){dw();if(mode!=='dungeon'||!P||scene!=='play'||!(HZ.length||TL.length))return;ctx.save();
 for(const h of HZ){if(Math.abs(h.x-P.x)>W/Z/2+40||Math.abs(h.y-P.y)>H/Z/2+40)continue;
  if(h.tele>0){const f=1-h.tele/h.t0;ctx.strokeStyle='rgba('+h.col+','+(.4+.5*f)+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(h.x,h.y,h.r,0,7);ctx.stroke();ctx.fillStyle='rgba('+h.col+','+(.08+.2*f)+')';ctx.beginPath();ctx.arc(h.x,h.y,h.r*(.3+.7*f),0,7);ctx.fill()}
  else{ctx.fillStyle='rgba('+h.col+','+(.22+.08*Math.sin(T*6+h.x))+')';ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.8,0,0,7);ctx.fill()}}
 for(const t of TL){ctx.globalAlpha=.25+.3*Math.sin(T*30);ctx.strokeStyle='#ffe060';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(t.x,t.y);ctx.lineTo(t.x+Math.cos(t.a)*300,t.y+Math.sin(t.a)*300);ctx.stroke()}
 ctx.restore()};
// ---------- boss attacks
const ak=atkE;
atkE=function(e,d,a){const K=e.atk;if(K!=='thorn'&&K!=='star'&&K!=='ten')return ak.apply(this,arguments);if(d>440||e.dead)return;
 const m=e.dmg,f=e.hp/e.mx,ph=f>.66?0:f>.33?1:2,sec=(key,s)=>{if(T<(e[key]||0))return false;e[key]=T+s*(ph==2?.78:1);return true},adds=(id,n)=>{const t=EN.find(q=>q.id==id);if(t&&en.length<60)for(let i=0;i<n;i++)add(t,e.x+i*16-8,e.y+18)};
 if(K=='thorn'){
  if(sec('n1',ph?1.3:1.8))for(let i=0,n=4+ph;i<n;i++)tele(P.x+(Math.random()-.5)*110,P.y+(Math.random()-.5)*110,26,.95,m*1.1,8,'255,110,180');
  if(sec('n2',2.4))for(let i=-3;i<=3;i++)bul(eb,e.x,e.y,a+i*.16,118,m,{rg:400,col:'#ff8ac0',sz:4});
  if(ph>=1&&sec('n3',4.2)){e.sp=(e.sp||0)+.4;for(let i=0;i<16;i++)bul(eb,e.x,e.y,e.sp+i/16*6.2832,90,m,{rg:400,col:'#ffc0dc',sz:3})}
  if(ph==2&&sec('n4',9))adds('spider',2);return}
 if(K=='star'){
  if(sec('n1',1.6))for(let i=0;i<5;i++)tele(P.x+(Math.random()-.5)*150,P.y+(Math.random()-.5)*150,24,.85,m*1.2,6,'255,220,120');
  if(sec('n2',.14)){e.as=(e.as||0)+.11;const arms=ph?7:5;for(let k=0;k<arms;k++)bul(eb,e.x,e.y,e.as+k/arms*6.2832,100,m,{rg:420,col:'#c8d2ff',sz:3})}
  if(sec('n3',6)){const g=Math.random()*6.2832;for(let i=0;i<24;i++){const an=i/24*6.2832;let skip=false;for(let q=0;q<3;q++)if(Math.abs(Math.atan2(Math.sin(an-g-q*2.0944),Math.cos(an-g-q*2.0944)))<.24)skip=true;if(!skip)bul(eb,e.x,e.y,an,105,m,{rg:420,col:'#ffd988',sz:4})}}
  if(ph==2&&sec('n4',3.2)){const an=Math.random()*6.2832,x=P.x+Math.cos(an)*100,y=P.y+Math.sin(an)*100;for(let i=-1;i<=1;i++)bul(eb,x,y,Math.atan2(P.y-y,P.x-x)+i*.12,130,m,{rg:300,col:'#9affea',sz:3})}return}
 if(K=='ten'){
  if(sec('n1',ph?.7:.95)){e.ro=(e.ro||0)+.17;for(let i=0;i<10;i++)bul(eb,e.x,e.y,e.ro+i*.6283,105,m,{rg:420,col:'#ff7a50',sz:4})}
  if(sec('n2',3.6)&&TL.length<3)TL.push({x:e.x,y:e.y,a:a,t:.9,d:m*1.1});
  if(ph>=1&&sec('n3',5.5)){e.rr=(e.rr||0)+.3;for(let i=0;i<20;i++)bul(eb,e.x,e.y,e.rr+i/20*6.2832,95,m,{rg:420,col:'#ffd23a',sz:3})}
  if(ph==2&&sec('n4',8))adds('imp',3);return}};
globalThis.DUNGEONS3={ids:ND.map(D=>D.boss.id),hz:HZ,tl:TL};
})();
