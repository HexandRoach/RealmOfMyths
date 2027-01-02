// dungeons2.js v27: nine brand-new dungeons, each with its own layout shape, environmental hazard and boss attack pattern
(function(){
const g0=56,HZ=[],TL=[];let LASTW=null,hzCd=0;
const rect=(B,x0,y0,x1,y1,v=7)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(x>0&&y>0&&x<g0-1&&y<g0-1)B[y*g0+x]=v};
const disc=(B,cx,cy,r,v=7)=>{for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(Math.hypot(x-cx,y-cy)<=r+.3&&x>0&&y>0&&x<g0-1&&y<g0-1)B[y*g0+x]=v};
const line=(B,x0,y0,x1,y1,wd=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y2(y1,y0)*i/n));rect(B,x-wd,y-wd,x+wd,y+wd)}};
function y2(a,b){return a-b}
const LAY={
spiral(g,B,w){B.fill(8);for(let k=0;k<4;k++){const lo=2+6*k,hi=53-6*k;rect(B,lo,lo,hi,lo+2);rect(B,hi-2,lo,hi,hi);rect(B,lo,hi-2,hi,hi);rect(B,lo,lo+6,lo+2,hi);rect(B,lo,lo+6,lo+8,lo+8)}rect(B,24,24,31,31);return{A:[3,3],bt:[28,28]}},
islands(g,B,w){B.fill(8);disc(B,28,28,6);const pts=[];for(let i=0;i<6;i++){const a=i/6*6.2832+1.5708;pts.push([Math.round(28+Math.cos(a)*19),Math.round(28+Math.sin(a)*19)])}pts.forEach((p,i)=>{disc(B,p[0],p[1],5);const q=pts[(i+1)%6];line(B,p[0],p[1],q[0],q[1],1);line(B,p[0],p[1],28,28,1)});return{A:pts[0],bt:[28,28]}},
pillars(g,B,w){B.fill(8);rect(B,3,3,52,52);const A=[5,50],bt=[48,6];for(let y=7;y<50;y+=6)for(let x=7;x<50;x+=6){if(Math.hypot(x-A[0],y-A[1])<8||Math.hypot(x-bt[0],y-bt[1])<9)continue;rect(B,x,y,x+1,y+1,8)}return{A,bt}},
hub(g,B,w){B.fill(8);const cx=28,cy=28;for(let y=0;y<g;y++)for(let x=0;x<g;x++){const r=Math.hypot(x-cx,y-cy);if(r>=17.5&&r<=20.5)B[y*g+x]=7}disc(B,cx,cy,6);const ch=[[28,9],[47,28],[28,47],[9,28]];ch.forEach(c=>disc(B,c[0],c[1],5));
 rect(B,27,14,29,22);rect(B,27,34,29,42);rect(B,14,27,22,29);rect(B,34,27,42,29);
 const gt=[[27,8],[28,8],[29,8]].map(p=>[p[0],cy-8+0*p[1]]);const gates=[];[[27,20],[28,20],[29,20]].forEach(p=>{});
 const G=[];for(let o=-1;o<=1;o++){G.push((cy-8)*g+cx+o);G.push((cy+8)*g+cx+o);G.push((cy+o)*g+cx-8);G.push((cy+o)*g+cx+8)}G.forEach(i=>B[i]=8);w.gates=G;w.minis=ch;
 return{A:[41,41],bt:[28,28]}},
serpent(g,B,w){B.fill(8);for(let k=0;k<7;k++){const y0=3+8*k;rect(B,3,y0,52,y0+2);if(k<6){if(k%2==0)rect(B,50,y0,52,y0+10);else rect(B,3,y0,5,y0+10)}}rect(B,44,49,52,54);return{A:[5,4],bt:[49,52]}},
arena(g,B,w){B.fill(8);disc(B,28,28,22);for(let i=0;i<6;i++){const a=i/6*6.2832;disc(B,Math.round(28+Math.cos(a)*12),Math.round(28+Math.sin(a)*12),2,8)}return{A:[28,48],bt:[28,24]}},
cross(g,B,w){B.fill(8);rect(B,3,24,52,31);rect(B,24,3,31,52);disc(B,28,28,7);disc(B,48,28,5);disc(B,6,28,4);const hz=[];for(let t=0;t<40&&hz.length<16;t++){const horiz=Math.random()<.5,x=horiz?8+Math.random()*40:25+Math.random()*5,y=horiz?25+Math.random()*5:8+Math.random()*40;if(Math.hypot(x-6,y-28)<9||Math.hypot(x-48,y-28)<9||Math.hypot(x-28,y-28)<8)continue;hz.push({x:x*16+8,y:y*16+8,r:20+Math.random()*10})}w.lava=hz;return{A:[5,28],bt:[49,28]}},
belts(g,B,w){B.fill(8);rect(B,3,8,52,47);const A=[5,28],bt=[50,28];for(let t=0;t<34;t++){const x=9+(Math.random()*40|0),y=10+(Math.random()*35|0);if(Math.hypot(x-A[0],y-A[1])<6||Math.hypot(x-bt[0],y-bt[1])<7)continue;rect(B,x,y,x+1,y+1,8)}w.belts=[];for(let j=0;j<8;j++)w.belts.push({x0:3*16,y0:(8+5*j)*16,x1:53*16,y1:(13+5*j)*16,dx:j%2?-1:1});return{A,bt}}};
const gd0=genDungeon;
genDungeon=function(D){const L=LAY[D.lay];if(!L)return gd0(D);const g=g0,w={};mkW(w,g);const B=w.bio,K=w.blk;const r=L(g,B,w);
 const A=r.A[1]*g+r.A[0];rect(B,r.A[0]-1,r.A[1]-1,r.A[0]+1,r.A[1]+1,7);if(D.lay=='hub'){B[A]=7}
 const bx=r.bt[0],by=r.bt[1];if(D.lay!='hub')disc(B,bx,by,4);else disc(B,bx,by,6);
 if(w.gates)w.gates.forEach(i=>B[i]=8);
 const dA=bfs(B,g,A).d;B[A]=9;let st=A;for(const e of DIRS){const j=A+e[1]*g+e[0];if(B[j]==7){st=j;break}}
 for(let i=0;i<g*g;i++)K[i]=B[i]==8?1:0;w.SX=(st%g)*TS+8;w.SY=(st/g|0)*TS+8;w.A=A;w.bt={x:bx,y:by};w.dA=dA;w.g=g;LASTW=w;return w};
// ---------- boss art
const gearL=(g,cx,cy,r,c)=>{CI(g,cx,cy,r,c);for(let i=0;i<8;i++){const a=i/8*6.28;R2(g,Math.round(cx+Math.cos(a)*(r+1)-1),Math.round(cy+Math.sin(a)*(r+1)-1),3,3,c)}CI(g,cx,cy,r*.4,'#1a1a22')};
bs(44,44,(g)=>{for(let t=0;t<80;t++){const a=t/80*9.4,r=3+t*.24;[0,3.1416].forEach(o=>CI(g,22+Math.cos(a+o)*r,22+Math.sin(a+o)*r*.9,3.2-t*.025,t%8<4?'#ffe27a':'#fff6c8'))}CI(g,22,22,6,'#ffffff');CI(g,22,22,3,'#ffb030');for(let i=0;i<12;i++)R2(g,Math.round(22+Math.cos(i/12*6.28)*19),Math.round(22+Math.sin(i/12*6.28)*19),2,2,'#ffe27a')},'helix',['#ffe27a','#ffffff']);
bs(52,38,(g)=>{CI(g,26,20,8,'#4a5a8a');R2(g,22,10,8,6,'#6a7aaa');R2(g,30,12,8,3,'#ffcf40');R2(g,31,11,2,2,'#111');for(let s=-1;s<=1;s+=2)for(let i=0;i<5;i++){const x=26+s*(8+i*3.6),y=14+i*2.5-(i>2?(i-2)*3:0);R2(g,Math.round(x)-2,Math.round(y),5,8-i,i%2?'#5a6a9a':'#7a8aba')}for(let i=0;i<5;i++)R2(g,6+i*9,30-(i%2)*4,2,6,'#ffee66');R2(g,22,28,3,8,'#ffcf40');R2(g,28,28,3,8,'#ffcf40')},'roc',['#4a5a8a','#ffee66']);
bs(42,46,(g)=>{R2(g,13,14,16,20,'#8a7a5a');R2(g,10,14,22,4,'#b8a070');R2(g,14,4,12,10,'#9a8a6a');R2(g,16,6,8,3,'#111');R2(g,19,0,2,6,'#c83030');R2(g,12,0,4,4,'#c83030');R2(g,25,0,4,4,'#c83030');R2(g,2,18,10,16,'#6a6a7a');R2(g,4,20,6,12,'#9a9aaa');R2(g,28,10,3,26,'#d8d8e8');R2(g,26,10,7,2,'#a08040');R2(g,13,32,6,12,'#6a5a3a');R2(g,23,32,6,12,'#6a5a3a')},'gladiator',['#8a7a5a','#c83030']);
bs(46,46,(g)=>{R2(g,17,12,12,24,'#3a2a5a');R2(g,19,6,8,8,'#d8c8f0');R2(g,21,8,2,2,'#111');R2(g,25,8,2,2,'#111');for(let i=0;i<4;i++){const a=i/4*6.28+.7,cx=23+Math.cos(a)*17,cy=23+Math.sin(a)*17;for(let t=0;t<12;t++){const b=t/12*6.28;R2(g,Math.round(cx+Math.cos(b)*5),Math.round(cy+Math.sin(b)*5),2,2,i%2?'#7affea':'#ffd23a')}}R2(g,19,26,8,3,'#ffd23a')},'archon',['#3a2a5a','#ffd23a']);
bs(56,40,(g)=>{for(let t=0;t<70;t++){const x=4+t*.7,y=20+Math.sin(t*.28)*10;CI(g,x,y,5-t*.03,t%6<3?'#3a8a2a':'#6a2a9a')}CI(g,50,16,7,'#4a9a3a');R2(g,52,12,5,3,'#ffe030');R2(g,47,21,2,6,'#fff');R2(g,52,21,2,6,'#fff');R2(g,53,13,2,2,'#111')},'wyrm',['#3a8a2a','#c8ff4a']);
bs(46,44,(g)=>{R2(g,10,12,26,22,'#8a2a2a');R2(g,6,10,34,6,'#b04040');R2(g,16,0,14,12,'#a03030');R2(g,18,4,10,3,'#ffd030');R2(g,12,0,4,8,'#e8e0cc');R2(g,30,0,4,8,'#e8e0cc');R2(g,2,16,8,14,'#6a1a1a');R2(g,36,16,8,14,'#6a1a1a');for(let i=0;i<6;i++)R2(g,6+i*6,34,3,8,'#4a4a52');R2(g,12,26,22,3,'#4a4a52')},'champ',['#8a2a2a','#ffd030']);
bs(46,48,(g)=>{R2(g,14,16,18,24,'#2a1a1a');for(let i=0;i<14;i++){const x=10+i*2.2,h=8+Math.abs(Math.sin(i*1.4))*10;R2(g,Math.round(x),Math.round(16-h*.6),3,Math.round(h),i%2?'#ff7a20':'#ffd23a')}R2(g,15,8,16,6,'#3a2a2a');for(let i=0;i<5;i++)R2(g,15+i*3,2+(i%2)*2,2,7,'#ffb030');R2(g,18,18,3,3,'#ffee80');R2(g,25,18,3,3,'#ffee80');R2(g,10,24,26,4,'#ff7a20');R2(g,12,40,8,8,'#4a2a1a');R2(g,26,40,8,8,'#4a2a1a')},'regent',['#ff7a20','#ffd23a']);
bs(48,44,(g)=>{CI(g,24,24,16,'#14101e');CI(g,24,24,12,'#1c1830');CI(g,24,24,7,'#e8e8ff');CI(g,24,24,4,'#111');for(let i=0;i<8;i++){const a=i/8*6.28;for(let t=0;t<6;t++)R2(g,Math.round(24+Math.cos(a)*(16+t*1.4)),Math.round(24+Math.sin(a)*(16+t*1.4)),2,2,'#2a2440')}R2(g,22,2,2,8,'#5a5a78');CI(g,23,2,3,'#ffee99')},'horror',['#2a2440','#e8e8ff']);
bs(52,48,(g)=>{R2(g,16,14,20,22,'#7a7a88');R2(g,14,12,24,4,'#9a9aa8');R2(g,20,2,12,12,'#6a6a78');R2(g,22,6,3,3,'#ff4030');R2(g,28,6,3,3,'#ff4030');gearL(g,8,18,6,'#b08a3a');gearL(g,44,18,6,'#b08a3a');gearL(g,26,32,8,'#8a6a2a');R2(g,0,18,8,3,'#6a6a78');R2(g,44,18,8,3,'#6a6a78');R2(g,18,38,6,10,'#5a5a68');R2(g,28,38,6,10,'#5a5a68')},'gearwright',['#b08a3a','#ff4030']);
// ---------- dungeon definitions
const NB=[
{n:'Spiral Sanctum',z:1,lay:'spiral',pool:['wisp','harpy','imp','bat'],f:['#8a7a4a','#847444','#907f50'],w:['#3a3018','#3a3018','#3a3018'],fx:'24,18,0',pc:'255,226,122',props:['p_pillar','p_urn'],pots:['x','w'],boss:{id:'helix',n:'Helix Seraph',hp:2600,spd:28,dmg:22,xp:320,mvt:'chase',atk:'helix',t:2,r:12,k:2.4,boss:1,dun:1,lc:1}},
{n:'Skybridge Archipelago',z:2,lay:'islands',pool:['harpy','griffin','wisp','bat'],f:['#5a7aa0','#547299','#6080a8'],w:['#141c2e','#141c2e','#141c2e'],fx:'6,10,30',pc:'255,238,102',props:['p_pillar','p_crate'],pots:['s','x'],boss:{id:'roc',n:'Storm Roc',hp:4400,spd:34,dmg:28,xp:560,mvt:'orbit',atk:'roc',t:3,r:13,k:2.6,boss:1,dun:1,lc:1}},
{n:'Colosseum of Echoes',z:2,lay:'pillars',pool:['orc','cyclops','golem','draugr'],f:['#9a8a68','#928262','#a09070'],w:['#3a3020','#3a3020','#3a3020'],fx:'20,10,6',pc:'200,60,60',props:['p_pillar','p_bones','p_crate'],pots:['a','d'],boss:{id:'gladiator',n:'Colossus Gladiator',hp:4800,spd:30,dmg:30,xp:600,mvt:'chase',atk:'charge',t:3,r:13,k:2.7,boss:1,dun:1,lc:1}},
{n:'Conclave of Gates',z:3,lay:'hub',pool:['wraith','lich','demon','wisp'],f:['#4a3a6a','#443464','#50406f'],w:['#14102a','#14102a','#14102a'],fx:'14,0,28',pc:'210,170,255',props:['p_urn','p_pillar'],pots:['w','m'],boss:{id:'archon',n:'Gate Archon',hp:7000,spd:26,dmg:32,xp:880,mvt:'keep',atk:'archon',t:3,r:13,k:2.6,boss:1,dun:1,lc:1}},
{n:'Wyrm\'s Run',z:2,lay:'serpent',pool:['spider','mirelurker','bogwitch','scarab'],f:['#3a5a3a','#365434','#406040'],w:['#102010','#102010','#102010'],fx:'4,18,2',pc:'160,255,80',props:['mush','p_bones'],pots:['h','l'],boss:{id:'wyrm',n:'Venom Wyrm',hp:4600,spd:44,dmg:28,xp:580,mvt:'chase',atk:'wyrm',t:3,r:12,k:2.6,boss:1,dun:1,lc:1}},
{n:'Pit of Trials',z:3,lay:'arena',pool:['orc','wolf','cyclops','demon','golem'],f:['#7a5a4a','#745244','#80604f'],w:['#2a1a14','#2a1a14','#2a1a14'],fx:'26,8,4',pc:'255,200,60',props:[],pots:['a','x'],boss:{id:'champ',n:'Pit Champion',hp:6400,spd:34,dmg:34,xp:800,mvt:'chase',atk:'champ',t:3,r:13,k:2.7,boss:1,dun:1,lc:1}},
{n:'Cinder Crossroads',z:3,lay:'cross',pool:['ember','ashhound','cinderbat','imp'],f:['#5a3a32','#54342c','#604038'],w:['#1e0e0a','#1e0e0a','#1e0e0a'],fx:'34,8,0',pc:'255,120,30',props:['p_cauldron','p_pillar'],pots:['a','h'],boss:{id:'regent',n:'Cinder Regent',hp:6800,spd:30,dmg:34,xp:860,mvt:'keep',atk:'regent',t:3,r:13,k:2.7,boss:1,dun:1,lc:1}},
{n:'The Blind Deep',z:2,lay:'cave',dark:1,pool:['wraith','bat','mirelurker','draugr'],f:['#1e2438','#1a2034','#222a40'],w:['#06080e','#06080e','#06080e'],fx:'0,0,6',pc:'150,150,255',props:['p_bones','p_coral'],pots:['w','l'],boss:{id:'horror',n:'Lampless Horror',hp:5200,spd:32,dmg:30,xp:640,mvt:'keep',atk:'horror',t:3,r:13,k:2.6,boss:1,dun:1,lc:1}},
{n:'Gearwright Gantry',z:3,lay:'belts',pool:['golem','magmagolem','cyclops','ember'],f:['#6a6258','#645c52','#70685e'],w:['#221e18','#221e18','#221e18'],fx:'22,16,4',pc:'255,180,70',props:['p_crate','p_cauldron'],pots:['d','x'],boss:{id:'gearwright',n:'Master Gearwright',hp:7400,spd:30,dmg:36,xp:920,mvt:'keep',atk:'gear',t:3,r:13,k:2.7,boss:1,dun:1,lc:1}}];
const SN={helix:['Seraph','Helix Vestments'],roc:['Stormfeather','Roc\'s Plumage'],gladiator:['Colossus','Gladiator\'s Plate'],archon:['Gatekeeper','Archon\'s Regalia'],wyrm:['Venomscale','Wyrm\'s Hide'],champ:['Champion','Pit Champion\'s Spoils'],regent:['Cinderking','Regent\'s Ember Crown'],horror:['Lampless','Shroud of the Blind Deep'],gearwright:['Clockwork','Gearwright\'s Rig']};
NB.forEach(D=>{DUN.push(D);const k=DUN.length-1,s=SN[D.boss.id];SETN[D.boss.id]=s;SETD[D.boss.id]={id:D.boss.id,k,sn:s[0],n:s[1],p:D.pots.slice(0,2),z:D.z>=3?3:D.z}});
// ---------- entering a dungeon
const ed50=enterDungeon;
enterDungeon=function(k){HZ.length=0;TL.length=0;LASTW=null;ed50(k);const D=DUN[k],w=LASTW;DG.hzs=0;if(!w)return;
 const pick=()=>{const id=D.pool[Math.random()*D.pool.length|0];return EN.find(e=>e.id==id)};
 if(D.lay=='hub'){DG.open=0;w.minis.forEach((c,i)=>{const t=pick(),m=Object.assign({},t,{hp:t.hp*12,n:['North','East','South','West'][i]+' Gatewarden',boss:0,mini:1,k:(t.k||1.6)*1.6,r:(t.r||6)*1.6,xp:t.xp*8,lc:1});add(m,c[0]*TS+8,c[1]*TS+8)});note('Slay the four Gatewardens')}
 if(D.lay=='arena'){const bi=en.findIndex(e=>e.boss&&e.dun);if(bi>=0)DG.pb=en.splice(bi,1)[0];en.length=0;DG.wave=0;DG.bossOut=0;note('Pit of Trials: survive 5 waves')}
 if(D.lay=='cross'&&w.lava)w.lava.forEach(l=>HZ.push({x:l.x,y:l.y,r:l.r,t:1e9,tele:0,dmg:14+D.z*6,col:'255,90,20'}));
 if(D.lay=='belts')DG.belts=w.belts};
const ex50=exitDungeon;exitDungeon=function(){HZ.length=0;TL.length=0;ex50()};
// ---------- per-frame mechanics
const up50=upd;
upd=function(dt){up50(dt);if(!P||scene!='play'||mode!='dungeon'||!DG||!DG.d)return;const D=DG.d;hzCd-=dt;
 let hit=false;for(let i=HZ.length-1;i>=0;i--){const h=HZ[i];if(h.tele>0){h.tele-=dt;if(h.tele<=0&&h.bm){for(let j=0;j<h.bm;j++)bul(eb,h.x,h.y,j/h.bm*6.2832,95,h.dmg,{rg:260,col:'#ff8a30',sz:4})}}else{h.t-=dt;if(Math.hypot(P.x-h.x,P.y-h.y)<h.r)hit=true}if(h.t<=0)HZ.splice(i,1)}
 if(hit&&hzCd<=0){hitP(HZ.find(h=>h.tele<=0&&Math.hypot(P.x-h.x,P.y-h.y)<h.r).dmg);hzCd=.5}
 for(let i=TL.length-1;i>=0;i--){TL[i].t-=dt;if(TL[i].t<=0)TL.splice(i,1)}
 if(D.lay=='belts'&&DG.belts)for(const b of DG.belts)if(P.x>b.x0&&P.x<b.x1&&P.y>b.y0&&P.y<b.y1)mv(P,b.dx*62*dt,0,4);
 if(D.lay=='hub'&&!DG.open&&!en.some(e=>e.mini&&!e.dead)){DG.open=1;const w=LASTW;(w&&w.gates||[]).forEach(i=>{bio[i]=7;blk[i]=0});note('THE GATES OPEN');shake=.6}
 if(D.lay=='arena'&&DG.pb&&!DG.bossOut&&!en.some(e=>!e.dead&&!e.boss)){if(DG.wave<5){DG.wave++;const n=[0,6,9,12,16,20][DG.wave];note('WAVE '+DG.wave+' / 5');for(let i=0;i<n;i++){const pid=D.pool[Math.random()*D.pool.length|0],t=EN.find(e=>e.id==pid),a=Math.random()*6.2832,x=28*TS+8+Math.cos(a)*18*TS,y=28*TS+8+Math.sin(a)*18*TS;if(canMove(x,y,5))add(t,x,y)}}else{DG.bossOut=1;en.push(DG.pb);note('THE PIT CHAMPION ENTERS')}}
 for(const e of en){if(e.dead||!e.dash)continue;if(T<e.dash){mv(e,Math.cos(e.cda)*290*dt,Math.sin(e.cda)*290*dt,e.r||10)}else{e.dash=0;const m=e.dmg;for(let i=0;i<20;i++)bul(eb,e.x,e.y,i/20*6.2832,105,m,{rg:300,col:'#ffcf60',sz:4});shake=.4}}};
// ---------- boss attacks
const ak50=atkE;
atkE=function(e,d,a){const K=e.atk;if(!/^(helix|roc|charge|archon|wyrm|champ|regent|horror|gear)$/.test(K))return ak50(e,d,a);if(d>440||e.dead)return;const m=e.dmg,en2=e.hp<e.mx*.4,rf=en2?.7:1,rate=(s)=>{if(T<(e.nr||0))return false;e.nr=T+s*rf;return true},sec=(key,s)=>{if(T<(e[key]||0))return false;e[key]=T+s*rf;return true};
 if(K=='helix'){if(sec('n1',.09)){e.hx=(e.hx||0)+(e.hp<e.mx*.5?.3:.23);for(let i=0;i<2;i++)bul(eb,e.x,e.y,e.hx+i*3.1416,95,m,{rg:400,col:'#ffe27a',sz:4})}
  if(sec('n2',2.2))for(let i=-1;i<=1;i++)bul(eb,e.x,e.y,a+i*.16,130,m*1.2,{rg:380,col:'#fff',sz:4});return}
 if(K=='roc'){if(e.vol>0&&T>=e.vt){for(let i=-3;i<=3;i++)bul(eb,e.x,e.y,a+i*.17,150,m,{rg:380,col:'#ffee66',sz:4});e.vol--;e.vt=T+.45}
  if(sec('n1',4.6)){for(let t=0;t<14;t++){const an=Math.random()*6.2832,di=70+Math.random()*60,x=P.x+Math.cos(an)*di,y=P.y+Math.sin(an)*di;if(canMove(x,y,10)){e.x=x;e.y=y;break}}for(let i=0;i<14;i++)bul(eb,e.x,e.y,i/14*6.2832,100,m,{rg:300,col:'#9ad0ff',sz:4});e.vol=3;e.vt=T+.55;burst(e.x,e.y,'#ffee66',16,100,2)}return}
 if(K=='charge'){if(!e.dash&&sec('n1',1.2))for(let i=-2;i<=2;i++)bul(eb,e.x,e.y,a+i*.2,120,m,{rg:360,col:'#e8c070',sz:4});
  if(!e.dash&&!e.tl&&sec('n2',4.2)){e.tl=T+.9;e.cda=a;TL.push({x:e.x,y:e.y,a:a,t:.9})}
  if(e.tl&&T>=e.tl){e.tl=0;e.dash=T+.6}return}
 if(K=='archon'){if(sec('n1',.13)){e.as=e.as||1;if(Math.floor(T/6)%2)e.as=-1;else e.as=1;e.ar=(e.ar||0)+.1*e.as;for(let k=0;k<4;k++)bul(eb,e.x,e.y,e.ar+k*1.5708,110,m,{rg:420,col:k%2?'#7affea':'#ffd23a',sz:4})}
  if(sec('n2',3.8))for(let i=0;i<16;i++)bul(eb,e.x,e.y,a+(i-7.5)*.2,95,m*1.1,{rg:380,col:'#d8c8f0',sz:3});return}
 if(K=='wyrm'){if(sec('n1',.9))for(let i=-1;i<=1;i++)bul(eb,e.x,e.y,a+i*.25,135,m,{rg:360,col:'#c8ff4a',sz:4});
  if(sec('n2',.55)){const nz=DG&&DG.d?DG.d.z:2;if(HZ.length>70)HZ.splice(HZ.findIndex(h=>h.t<1e8),1);HZ.push({x:e.x,y:e.y,r:15,t:5,tele:0,dmg:12+nz*5,col:'120,255,60'})}return}
 if(K=='champ'){const ph=e.hp>e.mx*.66?0:e.hp>e.mx*.33?1:2;
  if(sec('n1',1.5)){e.rs=(e.rs||0)+.17;for(let i=0;i<18;i++)bul(eb,e.x,e.y,e.rs+i/18*6.2832,100,m,{rg:380,col:'#ffb030',sz:4})}
  if(ph>=1&&sec('n2',.8))for(let i=-2;i<=2;i++)bul(eb,e.x,e.y,a+i*.14,150,m*1.1,{rg:380,col:'#ff5a3a',sz:4});
  if(ph>=2&&sec('n3',.1)){e.sp=(e.sp||0)+.35;bul(eb,e.x,e.y,e.sp,90,m,{rg:400,col:'#fff',sz:3})}return}
 if(K=='regent'){if(sec('n1',1.3)){const lx=P.x+(Math.random()-.5)*20,ly=P.y+(Math.random()-.5)*20;HZ.push({x:lx,y:ly,r:34,t:5,tele:.9,dmg:16+DG.d.z*5,col:'255,100,20',bm:12})}
  if(sec('n2',2.4))for(let i=-2;i<=2;i++)bul(eb,e.x,e.y,a+i*.2,125,m,{rg:380,col:'#ffb030',sz:4});return}
 if(K=='horror'){if(sec('n1',.55)){const an=Math.random()*6.2832,x=P.x+Math.cos(an)*105,y=P.y+Math.sin(an)*105;bul(eb,x,y,Math.atan2(P.y-y,P.x-x),105,m,{rg:260,col:'#a0a0ff',sz:3})}
  if(sec('n2',3.2))for(let i=-2;i<=2;i++)bul(eb,e.x,e.y,a+i*.22,85,m*1.2,{rg:400,col:'#e8e8ff',sz:5});return}
 if(K=='gear'){if(sec('n1',2.9)){const dir=Math.random()<.5?1:-1,gap=Math.random()*6|0;for(let i=0;i<7;i++){if(i==gap)continue;const y=P.y+(i-3)*30;bul(eb,P.x-dir*260,y,dir>0?0:3.1416,92,m,{rg:640,col:'#cfd2d8',sz:6})}}
  if(sec('n2',1.5))for(let i=-1;i<=1;i++)bul(eb,e.x,e.y,a+i*.2,130,m,{rg:380,col:'#ffb030',sz:4});return}};
// ---------- visuals
const dw50=drawWeapon;
drawWeapon=function(){dw50();if(!P||mode!='dungeon'||!DG||!DG.d)return;ctx.save();
 for(const h of HZ){if(Math.abs(h.x-P.x)>W/Z/2+40||Math.abs(h.y-P.y)>H/Z/2+40)continue;if(h.tele>0){ctx.globalAlpha=.35+.25*Math.sin(T*20);ctx.strokeStyle='rgb('+h.col+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(h.x,h.y,h.r,0,7);ctx.stroke()}else{ctx.globalAlpha=.4+.12*Math.sin(T*5+h.x);ctx.fillStyle='rgb('+h.col+')';ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.8,0,0,7);ctx.fill();ctx.globalAlpha=.55;ctx.fillStyle='#fff';ctx.fillRect(h.x-2+Math.sin(T*3+h.y)*h.r*.4,h.y-1,2,1)}}
 for(const t of TL){ctx.globalAlpha=.25+.3*Math.sin(T*30);ctx.strokeStyle='#ff3030';ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(t.x,t.y);ctx.lineTo(t.x+Math.cos(t.a)*260,t.y+Math.sin(t.a)*260);ctx.stroke()}
 if(DG.d.lay=='belts'&&DG.belts)for(const b of DG.belts){const y0=Math.max(b.y0,P.y-H/Z/2-8),y1=Math.min(b.y1,P.y+H/Z/2+8);if(y1<=y0)continue;ctx.globalAlpha=.1;ctx.fillStyle=b.dx>0?'#ffcf60':'#60cfff';ctx.fillRect(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0);ctx.globalAlpha=.4;ctx.fillStyle='#ffffff';const off=((T*40*b.dx)%24+24)%24;for(let x=b.x0+off;x<b.x1;x+=24){if(Math.abs(x-P.x)>W/Z/2+20)continue;ctx.fillRect(x,b.y0+(b.y1-b.y0)/2-3,b.dx>0?3:-3,1);ctx.fillRect(x+(b.dx>0?-1:1),b.y0+(b.y1-b.y0)/2-4,1,3);ctx.fillRect(x+(b.dx>0?-1:1),b.y0+(b.y1-b.y0)/2,1,3)}}
 ctx.restore()};
const df50=dunFx;
dunFx=function(){df50();if(DG&&DG.d&&DG.d.dark){ctx.save();ctx.setTransform(1,0,0,1,0,0);const r=Math.min(W,H)*.26,g=ctx.createRadialGradient(W/2,H/2,r*.5,W/2,H/2,r*1.4);g.addColorStop(0,'rgba(0,0,6,0)');g.addColorStop(1,'rgba(0,0,6,.97)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore()}};
globalThis.DUNGEONS2_SYNC={hz:HZ,tl:TL};
})();

