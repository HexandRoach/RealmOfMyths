// ai.js v8: RotMG-style zoning, aggro, packs, quest monsters, Champions (setpiece bosses), events, sealing + final castle
const ZT=[
[['slime',3],['crab',3],['scarab',2],['bat',1]],
[['wolf',3],['imp',2],['harpy',2],['bat',2],['slime',1],['spider',1]],
[['orc',2],['spider',3],['mummy',2],['wraith',1],['draugr',1],['harpy',2],['wolf',1]],
[['golem',2],['ember',3],['treant',1],['draugr',2],['griffin',1],['wraith',2],['orc',1]],
[['cyclops',2],['lich',1],['demon',2],['griffin',2],['golem',1],['wraith',1]]];
const SIGHT=[8,9,10,11,13],ZNAME=['Shoreline','Lowlands','Midlands','Highlands','Godlands'];
function z5(x,y){const b=bioAt(x,y);if(b<=2)return 0;const z=zoneAt(x,y);return z==0?1:z==1?2:z==2?3:4}
function pick(t){let s=0;t.forEach(q=>s+=q[1]);let r=Math.random()*s;for(const q of t){if((r-=q[1])<0)return q[0]}return t[0][0]}
let curAgg=0,PV={x:0,y:0},ppx=0,ppy=0;const STORE=[];
const QW=[
{lv:[1,6],b:{id:'scarab',n:'Sand Queen',hp:150,spd:46,dmg:10,xp:30,mvt:'wander',atk:'aim',t:0,r:9,k:1.7,lc:.3}},
{lv:[3,9],b:{id:'redcap',n:'Bandit Chief',hp:330,spd:44,dmg:13,xp:50,mvt:'keep',atk:'shoot3',t:1,r:9,k:1.5,lc:.3}},
{lv:[5,11],b:{id:'imp',n:'Cinder Mage',hp:440,spd:42,dmg:15,xp:60,mvt:'orbit',atk:'ring',t:1,r:9,k:1.7,lc:.3}},
{lv:[7,14],b:{id:'orc',n:'Dwarf King',hp:820,spd:38,dmg:18,xp:90,mvt:'keep',atk:'burst',t:2,r:10,k:1.8,lc:.35}},
{lv:[9,20],b:{id:'harpy',n:'Harpy Matron',hp:1300,spd:52,dmg:22,xp:130,mvt:'orbit',atk:'cross',t:2,r:10,k:2,fl:1,lc:.4}}];
const HERO=[
{lv:[8,20],z0:3,m:'draugr',nm:6,b:{id:'lich',n:'Lich of the Barrow',hp:1700,spd:36,dmg:24,xp:420,mvt:'orbit',atk:'ring2',k:2.4}},
{lv:[8,20],z0:2,m:'spider',nm:6,b:{id:'treant',n:'Ent Ancient',hp:2300,spd:0,dmg:22,xp:430,mvt:'still',atk:'spiral',k:2.8}},
{lv:[11,20],z0:3,m:'golem',nm:4,b:{id:'golem',n:'Stone Giant',hp:2700,spd:26,dmg:28,xp:520,mvt:'keep',atk:'big',k:2.8}},
{lv:[12,20],z0:3,m:'ember',nm:6,b:{id:'griffin',n:'Phoenix Lord',hp:2500,spd:48,dmg:26,xp:540,mvt:'orbit',atk:'burst',k:2.6,fl:1}},
{lv:[13,20],z0:3,m:'wraith',nm:5,b:{id:'wraith',n:'Ghost King',hp:2700,spd:38,dmg:26,xp:560,mvt:'orbit',atk:'ring',k:2.6,fl:1}},
{lv:[13,20],z0:3,m:'cyclops',nm:4,b:{id:'cyclops',n:'Cyclops God',hp:3300,spd:30,dmg:32,xp:620,mvt:'keep',atk:'big',k:2.8}},
{lv:[15,20],z0:4,m:'imp',nm:8,b:{id:'demon',n:'Red Demon',hp:4300,spd:40,dmg:34,xp:720,mvt:'chase',atk:'ring2',k:2.9}}];
const EVT=[Object.assign({ev:1,keep:1},BOSSES[0]),Object.assign({ev:1,keep:1},BOSSES[1]),
{ev:1,keep:1,id:'lich',n:'Skull Shrine',hp:5200,spd:0,dmg:28,xp:700,mvt:'still',atk:'summon',mn:'draugr',t:3,r:14,k:3.2,boss:1,lc:1},
{ev:1,keep:1,id:'warden',n:'Grand Sphinx',hp:5800,spd:24,dmg:32,xp:750,mvt:'chase',atk:'gapring',t:3,r:14,k:3,boss:1,lc:1},
{ev:1,keep:1,id:'golem',n:'Cube God',hp:5400,spd:42,dmg:30,xp:700,mvt:'orbit',atk:'cross',t:3,r:14,k:3,boss:1,lc:1}];
DUN.push({n:'Castle of the Unmade King',z:9,lay:'rooms',pool:['demon','lich','cyclops','golem'],f:['#3a2a4a','#352644','#40304f'],w:['#150f1c','#150f1c','#150f1c'],fx:'18,0,26',pc:'200,100,255',props:['p_pillar','p_urn','p_coffin'],pots:['a','d','x','w'],boss:{id:'lich',n:'The Unmade King',hp:12000,spd:26,dmg:36,xp:2000,mvt:'chase',atk:'gapring',fin:1,fin2:1,t:3,r:14,k:3.2,boss:1,dun:1,lc:1}});
const add0=add;
add=function(t,x,y){add0(t,x,y);const e=en[en.length-1];e.home={x,y};e.ag=curAgg?1:0;e.az=0;e.sight=((e.boss||e.hero)?14:(mode=='dungeon'?11:SIGHT[z5(x,y)]))*TS;e.lead=(e.t>=2||e.boss)?1:0;return e};
function wake(e){e.ag=1;e.az=0;const L=e.ldr||(e.hero?e:null);if(e.ldr&&!e.ldr.dead)e.ldr.ag=1;
 for(const o of en){if(o.dead||o.ag)continue;if((L&&o.ldr===L)||dist(o,e)<90)o.ag=1}}
function idle(e,dt){if(e.mvt=='still'||!e.spd)return;e.it=(e.it||0)-dt;const L=e.ldr&&!e.ldr.dead?e.ldr:null,hx=L?L.x:e.home.x,hy=L?L.y:e.home.y;
 if(e.it<=0){e.it=1.5+Math.random()*2;const r=(L?3.5:3)*TS*Math.random(),an=Math.random()*6.283;e.iw={x:hx+Math.cos(an)*r,y:hy+Math.sin(an)*r}}
 const dx=(e.iw?e.iw.x:hx)-e.x,dy=(e.iw?e.iw.y:hy)-e.y,l=Math.hypot(dx,dy);if(l<3)return;const s=e.spd*.35*dt,sx=dx/l*s,sy=dy/l*s;if(e.fl){e.x+=sx;e.y+=sy}else mv(e,sx,sy,5)}
const mv1=moveE;
moveE=function(e,dt,d,a){if(!e.ag){if(d<e.sight)wake(e);else{idle(e,dt);return}}
 else if(d>e.sight*1.9){e.az=(e.az||0)+dt;if(e.az>3){e.ag=0;e.az=0;idle(e,dt);return}}else e.az=0;
 mv1(e,dt,d,a)};
const atk1=atkE;
atkE=function(e,d,a){if(!e.ag)return;
 if(e.fin2)e.atk=e.hp<e.mx*.5?'boss3':e.hp<e.mx*.8?'cross':'gapring';
 if(e.lead&&d>24){const t=Math.min(.7,d/130);a=Math.atan2(P.y+PV.y*t-e.y,P.x+PV.x*t-e.x)}
 curAgg=1;atk1(e,d,a);curAgg=0};
spawn=function(){if(RM.sealed)return;const a=Math.random()*6.283,r=200+Math.random()*100,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(x<20||y<20||x>WS-20||y>WS-20)return;
 const id=pick(ZT[z5(x,y)]),t=EN.find(e=>e.id==id),n=t.pk[0]+(Math.random()*(t.pk[1]-t.pk[0]+1)|0);
 for(let i=0;i<n;i++){const px=x+Math.random()*36-18,py=y+Math.random()*36-18;if(t.fl?!solid(px,py)||bioAt(px,py)<2:canMove(px,py,5))add(t,px,py)}};
function spawnHero(H,x,y){const L=add(Object.assign({hero:1,keep:1,boss:1,lc:1,t:3,r:12,lv:H.lv},H.b),x,y);en.pop();STORE.push(L);
 const mt=EN.find(q=>q.id==H.m);for(let i=0;i<H.nm;i++){const an=i/H.nm*6.283,m=add(Object.assign({},mt),x+Math.cos(an)*44,y+Math.sin(an)*44);en.pop();m.ldr=L;m.keep=1;STORE.push(m)}}
function genHeroes(){const picks=HERO.slice().sort(()=>Math.random()-.5).slice(0,6),used=[];RM.hn=0;RM.hd=0;
 if(!picks.some(h=>h.b.id=='demon'))picks[5]=HERO[6];
 picks.forEach(H=>{for(let t=0;t<3000;t++){const tx=20+(Math.random()*360|0),ty=20+(Math.random()*360|0),x=tx*TS+8,y=ty*TS+8,b=bio[ty*GW+tx];
  if(b<3||b==5)continue;if(z5(x,y)<H.z0)continue;if(Math.hypot(x-R.SX,y-R.SY)<900)continue;if(used.some(u=>Math.hypot(u.x-x,u.y-y)<450))continue;
  for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const i=(ty+dy)*GW+tx+dx;if(bio[i]>=2&&bio[i]!=5){obs[i]=0;blk[i]=0}}
  used.push({x,y});spawnHero(H,x,y);RM.hn++;return}})}
const enR0=enterRealm;
enterRealm=function(){enR0();STORE.length=0;RM.sealed=0;RM.ct=0;P.qt=null;genHeroes()};
const enD0=enterDungeon;
enterDungeon=function(k){for(const e of en)if(e.keep&&!e.dead)STORE.push(e);enD0(k)};
function enterCastle(){enterDungeon(DUN.length-1);DG.castle=1;note('THE UNMADE KING AWAITS')}
const exD0=exitDungeon;
exitDungeon=function(){const c=DG&&DG.castle;exD0();if(c)enterNexus()};
function spawnEv(){const B=EVT[Math.random()*EVT.length|0];for(let k=0;k<30;k++){const an=Math.random()*6.283,r=170+Math.random()*90,x=P.x+Math.cos(an)*r,y=P.y+Math.sin(an)*r;if(canMove(x,y,14)){add(Object.assign({},B),x,y);shake=.6;note(B.n.toUpperCase()+' HAS AWAKENED!');return}}}
const bd2=bossDeath;
bossDeath=function(e){bd2(e);
 if(e.hero&&mode=='realm'){dr.push({x:e.x,y:e.y-16,t:'dport',k:0,l:150});RM.hd=RM.hn-en.concat(STORE).filter(q=>q.hero&&!q.dead).length;note('CHAMPION SLAIN: '+e.n);if(Math.random()<.25)spawnEv()}
 if(e.fin&&DG&&DG.castle&&mode=='dungeon'){P.realms++;save.st.realms++;note('OMEN FULFILLED!')}};
const hurt2=hurt;
hurt=function(e,d){const was=e.dead;if(!was&&!e.ag)wake(e);hurt2(e,d);if(!was&&e.dead&&e.qe){gainXp(Math.round(P.L*10));note('QUEST COMPLETE')}};
function spawnQuest(){const o=QW.filter(w=>P.L>=w.lv[0]&&P.L<=w.lv[1]),w=o.length?o[Math.random()*o.length|0]:QW[QW.length-1];
 for(let k=0;k<30;k++){const an=Math.random()*6.283,r=170+Math.random()*100,x=P.x+Math.cos(an)*r,y=P.y+Math.sin(an)*r;if(x>40&&y>40&&x<WS-40&&y<WS-40&&(w.b.fl||canMove(x,y,w.b.r))){const e=add(Object.assign({qe:1,keep:1,boss:0},w.b),x,y);e.sight=11*TS;return e}}return null}
function questTick(){const all=en.concat(STORE).filter(e=>!e.dead);let q=all.find(e=>e.ev);
 if(!q){const hs=all.filter(e=>e.hero&&P.L>=e.lv[0]);hs.sort((a,b)=>b.lv[0]-a.lv[0]||dist(a,P)-dist(b,P));q=hs[0]}
 if(!q){q=all.find(e=>e.qe);if(!q&&!RM.sealed)q=spawnQuest()}P.qt=q||null}
let qT=0;
const upd3=upd;
upd=function(dt){if(dt>0){PV.x=(P.x-ppx)/dt*.5+PV.x*.5;PV.y=(P.y-ppy)/dt*.5+PV.y*.5}
 if(mode=='realm'){for(let i=STORE.length-1;i>=0;i--){const e=STORE[i];if(e.dead){STORE.splice(i,1);continue}if(dist(e,P)<560){STORE.splice(i,1);en.push(e)}}
  for(let i=en.length-1;i>=0;i--){const e=en[i];if(e.keep&&!e.dead&&dist(e,P)>640){en.splice(i,1);STORE.push(e)}}
  qT-=dt;if(qT<=0){qT=.5;questTick();
   if(!RM.sealed&&RM.hn&&RM.hd>=RM.hn&&!en.concat(STORE).some(e=>e.ev&&!e.dead)){RM.sealed=1;RM.ct=T+4;note('THE REALM IS SEALED!')}}
  if(RM.sealed&&RM.ct&&T>RM.ct){RM.ct=0;enterCastle();ppx=P.x;ppy=P.y;return}}
 upd3(dt);ppx=P.x;ppy=P.y};
const rb0=realmBar;
realmBar=function(){const w=Math.min(160,W/3),x=W/2-w/2,y=22,f=RM.hn?RM.hd/RM.hn:0;ctx.fillStyle='#000';ctx.fillRect(x-2,y-2,w+4,12);ctx.fillStyle='#222';ctx.fillRect(x,y,w,8);ctx.fillStyle='#c33';ctx.fillRect(x,y,w*f,8);txt('CHAMPIONS '+RM.hd+'/'+RM.hn,W/2,y+7.5,8,'#fff','center');
 if(RM.sealed)txt('REALM SEALED',W/2,y+24,10,'#fd3','center');else if(P.qt&&!P.qt.dead)txt('Quest: '+P.qt.n,W/2,y+22,9,'#f88','center')};
const mini0=mini;
mini=function(){mini0();const q=P.qt;if(q&&!q.dead){const s=84,x0=W-s-10,y0=34,k=s/WS;ctx.fillStyle='#f22';ctx.fillRect(x0+q.x*k-3,y0+q.y*k-3,6,6);ctx.strokeStyle='#fff';ctx.strokeRect(x0+q.x*k-3,y0+q.y*k-3,6,6)}};
const ar0=arrow;
arrow=function(){const b=mode=='realm'?P.qt:en.find(e=>e.boss);if(!b||b.dead)return;const dx=b.x-P.x,dy=b.y-P.y;if(Math.abs(dx)*Z<W/2-30&&Math.abs(dy)*Z<H/2-30)return;
 const a=Math.atan2(dy,dx),c=Math.cos(a),s=Math.sin(a),t=Math.min((W/2-30)/Math.max(.01,Math.abs(c)),(H/2-40)/Math.max(.01,Math.abs(s))),x=W/2+c*t,y=H/2+s*t;
 ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='#000';ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-8,-10);ctx.lineTo(-8,10);ctx.fill();ctx.fillStyle=b.ev?'#fd3':'#f33';ctx.beginPath();ctx.moveTo(11,0);ctx.lineTo(-5,-7);ctx.lineTo(-5,7);ctx.fill();ctx.restore();
 txt(b.n.toUpperCase()+' '+Math.round(Math.hypot(dx,dy)/16)+' tiles',x,y+(y<H/2?24:-14),11,b.ev?'#fd3':'#f88','center')};
