// titans.js v18: epic world bosses (Titans) - 5 titans, 3 phases each, arenas, telegraphed hazards, big rewards
const TT={t:180,cur:null},TZ=[];
const TD=[
{id:'ymir',n:'Ymir the Frostborn',hp:40000,dmg:34,z0:1,bio:[14],mn:['frostwolf','yeti'],c:'#bfe6ff'},
{id:'surtr',n:'Surtr, Flamebringer',hp:46000,dmg:36,z0:2,bio:[15],mn:['ashhound','magmagolem'],c:'#ff7a20'},
{id:'apophis',n:'Apophis, Devourer of Dawn',hp:44000,dmg:36,z0:1,bio:[16],mn:['mirelurker','bogwitch'],c:'#7aff9a'},
{id:'cronus',n:'Cronus, Lord of Hours',hp:52000,dmg:38,z0:3,bio:[],mn:['wraith','lich'],c:'#ffd23a'},
{id:'tiamat',n:'Tiamat, Mother of Chaos',hp:50000,dmg:38,z0:2,bio:[],mn:['harpy','demon'],c:'#c070ff'}];
bs(48,52,(g)=>{R2(g,12,16,24,26,'#cfe8ff');R2(g,4,14,10,12,'#a8d0f0');R2(g,34,14,10,12,'#a8d0f0');for(let i=0;i<5;i++)R2(g,4+i*9,6-(i%2)*4,4,10,'#e8f8ff');R2(g,14,6,20,12,'#dff0ff');R2(g,17,10,4,3,'#40a0ff');R2(g,27,10,4,3,'#40a0ff');for(let i=0;i<5;i++)R2(g,16+i*4,18,2,6+(i%2)*4,'#fff');R2(g,16,42,6,10,'#a8d0f0');R2(g,26,42,6,10,'#a8d0f0');R2(g,20,22,8,10,'#6a9ad8');CI(g,24,27,3,'#fff')},'ymir',['#cfe8ff','#6a9ad8']);
bs(48,52,(g)=>{R2(g,12,14,24,28,'#3a2a2a');R2(g,4,12,10,14,'#2a1c1c');R2(g,34,12,10,14,'#2a1c1c');R2(g,14,2,20,14,'#4a3434');for(let i=0;i<6;i++)R2(g,13+i*4,-2+(i%2)*2,3,8,'#ff7a20');R2(g,17,8,4,3,'#ffd23a');R2(g,27,8,4,3,'#ffd23a');for(let i=0;i<5;i++)R2(g,16+i*4,18+(i%2)*6,2,14,'#ff9a30');R2(g,44,2,4,40,'#ff7a20');R2(g,42,0,8,5,'#ffe060');R2(g,14,42,7,10,'#2a1c1c');R2(g,27,42,7,10,'#2a1c1c')},'surtr',['#3a2a2a','#ff7a20']);
bs(52,52,(g)=>{for(let t=0;t<90;t++){const a=t/90*9.5,r=3+t*.3,x=26+Math.cos(a)*r,y=30+Math.sin(a)*r*.7;CI(g,x,y,5-t*.025,t%8<4?'#2a6a3a':'#4aa85a')}CI(g,26,16,8,'#3a8a4a');R2(g,20,12,4,4,'#ffe060');R2(g,28,12,4,4,'#ffe060');R2(g,22,20,2,6,'#fff');R2(g,28,20,2,6,'#fff');R2(g,23,24,6,2,'#7aff9a');for(let i=0;i<4;i++)R2(g,6+i*12,40+(i%2)*4,6,3,'#7aff9a')},'apophis',['#3a8a4a','#7aff9a']);
bs(46,54,(g)=>{R2(g,12,2,22,16,'#3a3050');R2(g,16,6,14,8,'#14101e');R2(g,19,8,3,3,'#ffd23a');R2(g,26,8,3,3,'#ffd23a');for(let y=0;y<22;y++){const h=y<11?12-y*1.0:(y-10)*1.0+1;R2(g,Math.round(23-h),18+y,Math.round(h*2),1,y%4<2?'#d8a830':'#f0cc50')}R2(g,19,30,8,6,'#ffe890');R2(g,6,16,6,34,'#6a4a2a');R2(g,2,12,14,6,'#c8c8d4');R2(g,10,50,24,4,'#3a3050');R2(g,36,24,8,2,'#d8a830');R2(g,38,22,4,6,'#d8a830')},'cronus',['#3a3050','#ffd23a']);
bs(54,50,(g)=>{R2(g,14,24,26,22,'#4a2a6a');R2(g,8,30,10,16,'#3a1e56');R2(g,36,30,10,16,'#3a1e56');for(let i=0;i<5;i++){const x=4+i*10,h=8+Math.abs(i-2)*4;R2(g,x+2,20-h+8,4,h+6,'#6a3a9a');R2(g,x-1,14-h+8,10,8,['#c070ff','#ff6a6a','#6aaaff','#ffd23a','#6aff9a'][i]);R2(g,x+1,17-h+8,2,2,'#fff');R2(g,x+5,17-h+8,2,2,'#fff')}R2(g,18,34,18,3,'#c070ff');R2(g,16,46,8,4,'#3a1e56');R2(g,30,46,8,4,'#3a1e56')},'tiamat',['#4a2a6a','#c070ff']);
QS.push({id:'qtt1',t:'Slay a Titan',s:'ktitan',g:1,fame:300,gold:30},{id:'qtt3',t:'Slay 3 Titans',s:'ktitan',g:3,fame:900,gold:90});
save.st.ktitan=save.st.ktitan||0;
const every=(e,k,s)=>{if(T>=(e[k]||0)){e[k]=T+s;return true}return false};
function fan(e,a,n,sp,v,m,col){for(let i=0;i<n;i++)bul(eb,e.x,e.y,a+(i-(n-1)/2)*sp,v,m,{rg:420,col,sz:4})}
function ringB(e,n,v,m,col,off){for(let i=0;i<n;i++)bul(eb,e.x,e.y,i/n*6.2832+(off||0),v,m,{rg:420,col,sz:4})}
function dbul(x,y,a,v,m,col,go,hold,v2){bul(eb,x,y,a,v,m,{rg:v*go+20,col,sz:4});const b=eb[eb.length-1];b.life=go+hold+4;b.go=go;b.hold=hold;b.v2=v2;b.ts=0}
function tel(x,y,r,t,d,n,pool){TZ.push({k:'tel',x,y,r,t,t0:t,d,n:n||0,pool:pool||0})}
function wall(e,a,v,m,col,gw){const gap=(Math.random()*15|0)-7;for(let i=-9;i<=9;i++){if(Math.abs(i-gap)<=gw)continue;const o=i*13;bul(eb,e.x+Math.cos(a+1.5708)*o,e.y+Math.sin(a+1.5708)*o,a,v,m,{rg:460,col,sz:3})}}
function around(n,rr,fn){for(let i=0;i<n;i++)fn(P.x+(Math.random()*2-1)*rr,P.y+(Math.random()*2-1)*rr)}
const TP={
ymir(e,a,ph){const m=e.dmg;
 if(ph==1){if(every(e,'a',1.5))fan(e,a,9,.1,130,m,'#bfe6ff');if(every(e,'b',3.4))around(5,60,(x,y)=>tel(x,y,26,1.1,m*1.2,8))}
 else if(ph==2){if(every(e,'a',.12)){e.sa=(e.sa||0)+.21;for(let i=0;i<3;i++)bul(eb,e.x,e.y,e.sa+i*2.094,105,m,{rg:420,col:'#9ad0ff',sz:4})}if(every(e,'b',2.2))fan(e,a,7,.14,140,m,'#fff');if(every(e,'c',4))ringB(e,20,90,m,'#7ad0ff',T)}
 else{if(T>=(e.sz||0)){e.sz=T+14;TZ.push({k:'safe',x:e.cx,y:e.cy,r0:300,rmin:85,dur:12,t:12,d:m,r:300,tk:0})}if(every(e,'a',1.2))fan(e,a,11,.12,140,m,'#bfe6ff');if(every(e,'c',3)){for(let i=0;i<18;i++)dbul(e.x,e.y,i/18*6.2832,110,m,'#ffffff',.45,1.0,150)}if(every(e,'b',2.4))around(6,70,(x,y)=>tel(x,y,28,1.0,m*1.3,8))}},
surtr(e,a,ph){const m=e.dmg;
 if(ph==1){if(every(e,'a',1.3))around(3,70,(x,y)=>tel(x,y,34,1.2,m*1.3,8));if(every(e,'b',4.2))wall(e,a,90,m,'#ff8a3a',1)}
 else if(ph==2){if(every(e,'a',1.3))around(3,70,(x,y)=>tel(x,y,34,1.2,m*1.3,8,1));if(every(e,'c',4)){e.dr=-(e.dr||1)}if(every(e,'b',.08)){e.sa=(e.sa||0)+.13*(e.dr||1);for(let i=0;i<2;i++)bul(eb,e.x,e.y,e.sa+i*3.1416,120,m,{rg:420,col:'#ff9a30',sz:4})}if(every(e,'d',4.5))wall(e,a,90,m,'#ff8a3a',1)}
 else{if(every(e,'a',1.1))around(5,80,(x,y)=>tel(x,y,34,1.1,m*1.4,8,1));if(every(e,'c',4)){e.dr=-(e.dr||1)}if(every(e,'b',.08)){e.sa=(e.sa||0)+.12*(e.dr||1);for(let i=0;i<4;i++)bul(eb,e.x,e.y,e.sa+i*1.5708,120,m,{rg:420,col:'#ff9a30',sz:4})}if(every(e,'d',3))wall(e,a,100,m,'#ffb040',1)}},
apophis(e,a,ph){const m=e.dmg;
 if(ph==1){if(every(e,'a',1.2))fan(e,a,3,.12,120,m,'#7aff9a');if(every(e,'b',3))tel(P.x,P.y,36,.8,0,0,1)}
 else if(ph==2){if(every(e,'a',.1)){e.wh=(e.wh||0)+.1;for(let i=0;i<6;i++)bul(eb,e.x,e.y,e.wh+i*.09,100,m,{rg:420,col:'#4aa85a',sz:4})}if(every(e,'b',2.5))tel(P.x,P.y,36,.8,0,0,1);if(every(e,'c',1.6))fan(e,a,3,.14,125,m,'#7aff9a')}
 else{e.pull=1;if(every(e,'a',.9)){e.ro=(e.ro||0)+.2;ringB(e,14,85,m,'#7aff9a',e.ro)}if(every(e,'b',1.4))fan(e,a,3,.12,130,m,'#c8ff4a');if(every(e,'c',2.2))tel(P.x,P.y,36,.8,0,0,1)}},
cronus(e,a,ph){const m=e.dmg;
 if(ph==1){if(every(e,'a',2.2))for(let i=0;i<16;i++)dbul(e.x,e.y,i/16*6.2832,130,m,'#ffd23a',.5,.9,150);if(every(e,'b',2))fan(e,a,3,.16,140,m,'#fff')}
 else if(ph==2){if(every(e,'a',2.4))for(let i=0;i<20;i++)dbul(e.x,e.y,i/20*6.2832,130,m,'#ffd23a',.5,.9,150);if(every(e,'b',3.5))TZ.push({k:'slow',x:P.x,y:P.y,r:58,t:6});if(every(e,'c',1.8))fan(e,a,5,.14,140,m,'#fff')}
 else{if(every(e,'a',.25)){e.sa=(e.sa||0)+.35;for(let i=0;i<4;i++)dbul(e.x,e.y,e.sa+i*1.5708,120,m,'#ffe890',.35,.8,160)}if(every(e,'b',3))TZ.push({k:'slow',x:P.x,y:P.y,r:58,t:6});if(every(e,'c',4))ringB(e,22,90,m,'#ffd23a',T)}},
tiamat(e,a,ph){const m=e.dmg,hs=ph==1?[0,1]:ph==2?[0,1,2,3]:[0,1,2,3,4],h=hs[((T-(e.t0||0))/4.5|0)%hs.length],h2=ph==3?(h+2)%5:-1;
 for(const k of(h2>=0?[h,h2]:[h])){
  if(k==0&&every(e,'h0',.13))bul(eb,e.x,e.y,a+(Math.random()-.5)*.08,150,m,{rg:420,col:'#c070ff',sz:3});
  else if(k==1&&every(e,'h1',.1)){e.sa=(e.sa||0)+.2;for(let i=0;i<2;i++)bul(eb,e.x,e.y,e.sa+i*3.1416,115,m,{rg:420,col:'#6aaaff',sz:4})}
  else if(k==2&&every(e,'h2',2.2))wall(e,a,95,m,'#ffd23a',1);
  else if(k==3&&every(e,'h3',1.1))for(let i=-1;i<=1;i++)bul(eb,e.x,e.y,a+i*.5,70,m,{rg:420,col:'#ff6a6a',sz:5,hm:1});
  else if(k==4&&every(e,'h4',1.8)){ringB(e,18,100,m,'#6aff9a',T);around(3,70,(x,y)=>tel(x,y,28,1.0,m*1.2,6))}}}};
function titanAdds(e,ph){const D=TD.find(q=>q.id==e.tid),mk=(id,n)=>{const t=EN.find(q=>q.id==id);if(t)for(let i=0;i<n;i++)add(t,e.x+Math.cos(i*1.7)*70,e.y+Math.sin(i*1.7)*70)};if(!D)return;if(ph==2){mk(D.mn[0],4);mk(D.mn[1],1)}else if(ph==3)mk(D.mn[1],3)}
function titanAI(e,d,a){const dt=Math.min(.05,T-(e.lt||T));e.lt=T;if(d>560)return;const f=e.hp/e.mx,ph=f>.66?1:f>.33?2:3;if(e.ph0===undefined){e.ph0=1;e.t0=T}
 if(ph>e.ph0){e.ph0=ph;e.inv=3;eb.length=0;TZ.length=0;shake=.9;e.pull=0;note(e.n.toUpperCase()+' - PHASE '+ph);fxr.push({x:e.x,y:e.y,r:60,l:.6});sfx('boss');titanAdds(e,ph);e.t0=T;for(const k of['a','b','c','d','sz'])e[k]=0}
 if(e.inv>0){e.inv-=dt;return}if(eb.length>1100)return;TP[e.tid](e,a,ph)}
const atk20=atkE;
atkE=function(e,d,a){if(e.tt){titanAI(e,d,a);return}atk20(e,d,a)};
const hu20=hurt;
hurt=function(e,d){if(e.tt&&e.inv>0)return;const was=e.dead;hu20(e,d);if(!was&&e.dead&&e.tt)titanLoot(e)};
function titanLoot(e){const ids=Object.keys(SETD),items=[];eb.length=0;TZ.length=0;
 const b1=mkBag(e.x-18,e.y+14,8,3),b2=mkBag(e.x+18,e.y+14,8,3);b1.col=b2.col='white';b1.l=b2.l=300;dr.push(b1,b2);
 if(Math.random()<.65){const p=mkSetPiece(ids[Math.random()*ids.length|0]);if(p)dr.push({x:e.x,y:e.y+22,t:'bag',items:[p],col:'white',l:300})}
 const np=Math.random()<.3?2:1;for(let i=0;i<np;i++){const s=pickStat(null);if(s)dr.push({x:e.x+i*12-6,y:e.y-12,t:'pot',s,l:300})}
 const dk=[];DUN.forEach((D,j)=>{if(D.z>=2&&D.z<9)dk.push(j)});dr.push({x:e.x,y:e.y-24,t:'dport',k:dk[Math.random()*dk.length|0],g:4+(Math.random()<.4?1:0),f:1,l:400});
 save.fame+=500;save.st.ktitan++;note('TITAN SLAIN: '+e.n+'  +500 FAME');sfx('rare');shake=1;burst(e.x,e.y,'#ffffff',60,180,3);TT.cur=null;TT.t=300+Math.random()*240}
function spawnTitan(){const D=TD[Math.random()*TD.length|0];let pos=null;
 for(let t=0;t<900&&!pos;t++){const an=Math.random()*6.283,r=900+Math.random()*(t<500?900:2400),x=P.x+Math.cos(an)*r,y=P.y+Math.sin(an)*r;if(x<400||y<400||x>WS-400||y>WS-400)continue;const b=bioAt(x,y);if(!(b>=2&&b<=4||b>=14))continue;if(z5(x,y)<D.z0)continue;if(t<500&&D.bio.length&&!D.bio.includes(b))continue;pos={x,y}}
 if(!pos)return false;const tx=pos.x/TS|0,ty=pos.y/TS|0;for(let dy=-14;dy<=14;dy++)for(let dx=-14;dx<=14;dx++){if(dx*dx+dy*dy>200)continue;const i=(ty+dy)*GW+tx+dx;if(i<0||i>=GW*GW)continue;const b=bio[i];if(b>=2&&b!=5){obs[i]=0;blk[i]=0}}
 const def=Object.assign({id:D.id,tid:D.id,n:D.n,hp:D.hp,spd:0,dmg:D.dmg,xp:3000,mvt:'still',atk:'titan',t:3,r:18,k:2.3,boss:1,tt:1,keep:1,lc:0,lv:20},{});
 const L=add(def,pos.x,pos.y);en.pop();L.cx=pos.x;L.cy=pos.y;STORE.push(L);TT.cur=L;
 const dx=pos.x-P.x,dy=pos.y-P.y,dir=['EAST','SOUTH-EAST','SOUTH','SOUTH-WEST','WEST','NORTH-WEST','NORTH','NORTH-EAST'][((Math.atan2(dy,dx)/6.2832*8+8.5)|0)%8];note('A TITAN STIRS: '+D.n+' - '+dir);sfx('boss');return true}
const er20=enterRealm;
enterRealm=function(){er20();if(mode=='realm'){TT.cur=null;TT.t=150+Math.random()*100;TZ.length=0}};
const up20=upd;
upd=function(dt){if(P&&scene=='play'&&mode=='realm'){
  if(TT.cur&&TT.cur.dead)TT.cur=null;
  if(!TT.cur&&BW.ready){TT.t-=dt;if(TT.t<=0){if(!spawnTitan())TT.t=30}}
  for(const e of STORE)if(e.tt&&e.hp<e.mx&&!e.dead){e.hp=Math.min(e.mx,e.hp+e.mx*.004*dt);const f=e.hp/e.mx;e.ph0=f>.66?1:f>.33?2:3}
  for(const b of eb)if(b.go!==undefined){b.ts+=dt;if(b.ts>=b.go&&!b.s1){b.s1=1;b.vx=b.vy=0}if(b.ts>=b.go+b.hold&&!b.s2){b.s2=1;const an=Math.atan2(P.y-b.y,P.x-b.x);b.vx=Math.cos(an)*b.v2;b.vy=Math.sin(an)*b.v2;b.a=an}}
  P.slowT=Math.max(0,(P.slowT||0)-dt);
  for(let i=TZ.length-1;i>=0;i--){const z=TZ[i];z.t-=dt;const dd=Math.hypot(P.x-z.x,P.y-z.y);
   if(z.k=='tel'){if(z.t<=0){TZ.splice(i,1);if(z.d>0&&dd<z.r&&P.dash<=0)hitP(z.d);shake=Math.max(shake,.15);for(let j=0;j<z.n;j++)bul(eb,z.x,z.y,j/z.n*6.2832,80,z.d*.5,{rg:150,col:'#ffb060',sz:3});burst(z.x,z.y,'#ffa040',10,70,2);if(z.pool)TZ.push({k:'pool',x:z.x,y:z.y,r:z.r*.9,t:z.n?7:8,d:(TD.find(q=>q.id==(TT.cur&&TT.cur.tid))||{dmg:30}).dmg*.5,tk:0})}}
   else if(z.k=='pool'){z.tk-=dt;if(z.tk<=0){z.tk=.5;if(dd<z.r)hitP(z.d*.5)}if(z.t<=0)TZ.splice(i,1)}
   else if(z.k=='slow'){if(dd<z.r)P.slowT=.2;if(z.t<=0)TZ.splice(i,1)}
   else if(z.k=='safe'){z.r=z.r0-(z.r0-z.rmin)*(1-Math.max(0,z.t)/z.dur);z.tk-=dt;if(z.tk<=0){z.tk=.4;if(dd>z.r)hitP(z.d*.55)}if(z.t<=0)TZ.splice(i,1)}}
  if(P.slowT>0){let mx=(keys.d?1:0)-(keys.a?1:0)+P.mx,my=(keys.s?1:0)-(keys.w?1:0)+P.my;const l=Math.hypot(mx,my);if(l>.1){if(l>1){mx/=l;my/=l}const s=spdP()*.5*dt;mv(P,-mx*s,-my*s,4)}}
  const t=TT.cur;if(t&&t.pull&&!t.dead&&Math.hypot(t.x-P.x,t.y-P.y)<440){const d=Math.hypot(t.x-P.x,t.y-P.y)||1;mv(P,(t.x-P.x)/d*48*dt,(t.y-P.y)/d*48*dt,4)}}
 up20(dt)};
const dw20=drawWeapon;
drawWeapon=function(){dw20();const t=TT.cur;if(t&&!t.dead&&mode=='realm'){ctx.save();ctx.setLineDash([8,6]);ctx.strokeStyle='rgba(255,90,90,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(t.cx,t.cy,430,0,7);ctx.stroke();ctx.setLineDash([]);if(t.inv>0){ctx.strokeStyle='rgba(180,220,255,'+(.5+.4*Math.sin(T*14))+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(t.x,t.y,40,0,7);ctx.stroke()}ctx.restore()}
 for(const z of TZ){ctx.save();if(z.k=='tel'){const f=1-Math.max(0,z.t)/z.t0;ctx.strokeStyle='rgba(255,70,40,'+(.4+.5*f)+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,7);ctx.stroke();ctx.fillStyle='rgba(255,70,40,'+(.08+.2*f)+')';ctx.beginPath();ctx.arc(z.x,z.y,z.r*(.3+.7*f),0,7);ctx.fill()}
  else if(z.k=='pool'){ctx.fillStyle='rgba('+(z.n?'255,110,30':'110,230,90')+','+(.22+.08*Math.sin(T*6))+')';ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,7);ctx.fill()}
  else if(z.k=='slow'){ctx.fillStyle='rgba(120,160,255,.22)';ctx.strokeStyle='rgba(180,210,255,.7)';ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,7);ctx.fill();ctx.stroke()}
  else if(z.k=='safe'){ctx.fillStyle='rgba(120,200,255,.2)';ctx.beginPath();ctx.rect(z.x-700,z.y-700,1400,1400);ctx.arc(z.x,z.y,z.r,0,7,true);ctx.fill('evenodd');ctx.strokeStyle='rgba(220,245,255,.9)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,7);ctx.stroke()}
  ctx.restore()}};
const hud20=hud;
hud=function(){hud20();const t=TT.cur;if(!t||t.dead||mode!='realm')return;const dx=t.x-P.x,dy=t.y-P.y,d=Math.hypot(dx,dy);
 if(d>480){const ar=['\u2192','\u2198','\u2193','\u2199','\u2190','\u2196','\u2191','\u2197'][((Math.atan2(dy,dx)/6.2832*8+8.5)|0)%8];txt('TITAN '+ar+' '+Math.round(d/TS)+' tiles - '+t.n,W/2,40,10,'#ff7a6a','center')}
 else{const w=Math.min(W*.6,360),x=W/2-w/2,y=34,f=Math.max(0,t.hp/t.mx);ctx.fillStyle='#000';ctx.fillRect(x-2,y-2,w+4,12);ctx.fillStyle='#401';ctx.fillRect(x,y,w,8);ctx.fillStyle=t.inv>0?'#8899aa':'#e03a4a';ctx.fillRect(x,y,w*f,8);ctx.fillStyle='#000';ctx.fillRect(x+w*.33-1,y,2,8);ctx.fillRect(x+w*.66-1,y,2,8);txt(t.n.toUpperCase()+(t.inv>0?'  [SHIELDED]':''),W/2,y-5,10,'#ffd23a','center')}};
