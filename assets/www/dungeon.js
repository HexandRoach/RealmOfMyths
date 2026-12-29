// dungeon.js v7: nine Descents, three layout styles, new boss patterns
EN.push(
{id:'mummy',n:'Linen Husk',hp:90,spd:42,dmg:15,xp:22,mvt:'chase',atk:'none',t:1,r:7,lc:.1,k:1,pk:[2,3]},
{id:'ember',n:'Cinder Wisp',hp:70,spd:48,dmg:14,xp:26,mvt:'orbit',atk:'aim',t:2,r:6,lc:.12,k:1,pk:[1,2]},
{id:'draugr',n:'Barrow Draugr',hp:260,spd:38,dmg:20,xp:55,mvt:'keep',atk:'shoot3',t:2,r:8,lc:.2,k:1.1,pk:[1,2]},
{id:'bat',n:'Cave Bat',hp:40,spd:75,dmg:9,xp:9,mvt:'charge',atk:'none',t:0,r:5,lc:.05,k:.9,pk:[2,4]});
const DUN=[
{n:'Redcap Warren',z:1,lay:'rooms',pool:['imp','wolf','harpy','bat','scarab'],f:['#4a5a2a','#44542a','#505f30'],w:['#2a3318','#2a3318','#2a3318'],fx:'8,16,4',pc:'140,255,90',props:['p_crate','p_bones','mush'],pots:['x','s'],boss:{id:'redcap',n:'Redcap Warlord',hp:2400,spd:34,dmg:22,xp:300,mvt:'chase',atk:'cross',t:2,r:12,k:2.3,boss:1,dun:1,lc:1}},
{n:'Duat Catacombs',z:1,lay:'rooms',pool:['mummy','spider','wraith','bat'],f:['#7a7058','#74694f','#80765f'],w:['#3a3326','#3a3326','#3a3326'],fx:'20,14,2',pc:'255,220,120',props:['p_coffin','p_urn','p_bones','p_pillar'],pots:['w','m'],boss:{id:'warden',n:'Tomb Warden',hp:3000,spd:30,dmg:26,xp:400,mvt:'chase',atk:'gapring',t:2,r:12,k:2.4,boss:1,dun:1,lc:1}},
{n:'Muspel Forge',z:2,lay:'rooms',pool:['ember','imp','demon','golem'],f:['#6a3a2a','#643426','#704030'],w:['#2e1a14','#2e1a14','#2e1a14'],fx:'30,6,0',pc:'255,110,40',props:['p_cauldron','p_pillar','p_crate'],pots:['a','d'],boss:{id:'jarl',n:'Ember Jarl',hp:4200,spd:34,dmg:30,xp:500,mvt:'chase',atk:'boss',t:3,r:12,k:2.5,boss:1,dun:1,lc:1}},
{n:'Drowned Atlantis',z:2,lay:'rooms',pool:['crab','wraith','harpy','cyclops'],f:['#2a5a6a','#265464','#2e6070'],w:['#12262e','#12262e','#12262e'],fx:'0,14,24',pc:'90,200,255',props:['p_coral','p_urn','p_pillar'],pots:['h','l'],boss:{id:'leviathan',n:'Abyss Leviathan',hp:5000,spd:28,dmg:30,xp:600,mvt:'chase',atk:'wave',t:3,r:13,k:2.7,boss:1,dun:1,lc:1}},
{n:'Yomi Hollow',z:2,lay:'maze',pool:['wraith','ember','draugr','imp'],f:['#2c2a44','#292740','#302e4a'],w:['#100e20','#100e20','#100e20'],fx:'8,0,20',pc:'170,120,255',props:['p_urn','p_bones','p_coffin'],pots:['x','w'],boss:{id:'oni',n:'Oni Warlord',hp:4600,spd:34,dmg:30,xp:550,mvt:'chase',atk:'summon',mn:'imp',t:3,r:12,k:2.5,boss:1,dun:1,lc:1}},
{n:'Tartarus Pits',z:3,lay:'cave',pool:['demon','cyclops','golem','lich'],f:['#5a2a2a','#542626','#602e2e'],w:['#240e0e','#240e0e','#240e0e'],fx:'26,0,6',pc:'255,70,70',props:['p_pillar','p_bones','p_cauldron'],pots:['a','x'],boss:{id:'hydra',n:'Lernaean Hydra',hp:6000,spd:26,dmg:34,xp:700,mvt:'chase',atk:'boss2',t:3,r:13,k:2.8,boss:1,dun:1,lc:1}},
{n:'Frostgrave',z:2,lay:'cave',pool:['draugr','wolf','golem','spider'],f:['#7a98b0','#7390a8','#82a0b8'],w:['#3a5068','#3a5068','#3a5068'],fx:'4,16,28',pc:'180,230,255',props:['p_icecryst','p_pillar','p_bones'],pots:['d','w'],boss:{id:'jotun',n:'Frost Jotun',hp:5200,spd:28,dmg:32,xp:650,mvt:'chase',atk:'wave',t:3,r:13,k:2.7,boss:1,dun:1,lc:1}},
{n:'Xibalba Depths',z:3,lay:'cave',pool:['bat','scarab','spider','lich'],f:['#3a5a3a','#365636','#3e603e'],w:['#13241a','#13241a','#13241a'],fx:'0,18,6',pc:'120,255,160',props:['p_urn','p_pillar','mush'],pots:['s','h'],boss:{id:'camazotz',n:'Camazotz',hp:5600,spd:36,dmg:30,xp:650,mvt:'chase',atk:'summon',mn:'bat',t:3,r:12,k:2.6,boss:1,dun:1,lc:1}},
{n:'Knossos Labyrinth',z:3,lay:'maze',pool:['golem','cyclops','wolf','harpy'],f:['#8a7a58','#847452','#90805e'],w:['#40382a','#40382a','#40382a'],fx:'22,14,0',pc:'255,200,90',props:['p_pillar','p_urn'],pots:['m','l'],boss:{id:'minoking',n:'Minotaur King',hp:6400,spd:32,dmg:36,xp:750,mvt:'chase',atk:'boss3',t:3,r:13,k:2.8,boss:1,dun:1,lc:1}}];
const DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
function bfs(B,g,s){const d=new Int16Array(g*g).fill(-1),q=[s];d[s]=0;for(let h=0;h<q.length;h++){const i=q[h],x=i%g,y=i/g|0;for(const e of DIRS){const nx=x+e[0],ny=y+e[1];if(nx<0||ny<0||nx>=g||ny>=g)continue;const j=ny*g+nx;if(d[j]<0&&B[j]==7){d[j]=d[i]+1;q.push(j)}}}return{d,q}}
function layRooms(g,B){const rnd=(a,b)=>a+(Math.random()*(b-a+1)|0);let rooms;
 do{rooms=[];B.fill(8);for(let n=0;n<90&&rooms.length<10;n++){const rw=rnd(6,12),rh=rnd(6,10),x=rnd(2,g-rw-3),y=rnd(2,g-rh-3);if(rooms.some(r=>x<r.x+r.w+2&&x+rw+2>r.x&&y<r.y+r.h+2&&y+rh+2>r.y))continue;rooms.push({x,y,w:rw,h:rh})}}while(rooms.length<5);
 const carve=(x,y)=>{if(x>0&&y>0&&x<g-1&&y<g-1)B[y*g+x]=7},cx=r=>r.x+(r.w>>1),cy=r=>r.y+(r.h>>1);
 rooms.forEach(r=>{for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)carve(x,y)});
 for(let i=1;i<rooms.length;i++){const a=rooms[i-1],b=rooms[i];let x=cx(a),y=cy(a);while(x!=cx(b)){carve(x,y);carve(x,y+1);x+=x<cx(b)?1:-1}while(y!=cy(b)){carve(x,y);carve(x+1,y);y+=y<cy(b)?1:-1}}}
function layCave(g,B){for(;;){let m=new Uint8Array(g*g);for(let y=0;y<g;y++)for(let x=0;x<g;x++)m[y*g+x]=(x<2||y<2||x>g-3||y>g-3)?1:(Math.random()<.46?1:0);
 for(let it=0;it<5;it++){const n=new Uint8Array(g*g);for(let y=1;y<g-1;y++)for(let x=1;x<g-1;x++){let c=0;for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++)c+=m[(y+dy)*g+x+dx];n[y*g+x]=c>=5?1:0}m=n}
 for(let i=0;i<g*g;i++)B[i]=m[i]?8:7;let best=null;const seen=new Uint8Array(g*g);
 for(let i=0;i<g*g;i++){if(B[i]!=7||seen[i])continue;const r=bfs(B,g,i);r.q.forEach(j=>seen[j]=1);if(!best||r.q.length>best.length)best=r.q}
 if(best&&best.length>450){B.fill(8);best.forEach(j=>B[j]=7);return}}}
function layMaze(g,B){B.fill(8);const n=13,vis=new Uint8Array(n*n),st=[0];vis[0]=1;const cell=(cx,cy)=>{for(let y=0;y<3;y++)for(let x=0;x<3;x++)B[(2+cy*4+y)*g+2+cx*4+x]=7},pass=(a,b)=>{const ax=a%n,ay=a/n|0,bx=b%n,by=b/n|0;for(let k=0;k<3;k++){if(ax!=bx)B[(2+ay*4+k)*g+2+Math.min(ax,bx)*4+3]=7;else B[(2+Math.min(ay,by)*4+3)*g+2+ax*4+k]=7}};
 for(let i=0;i<n*n;i++)cell(i%n,i/n|0);
 while(st.length){const c=st[st.length-1],cx=c%n,cy=c/n|0,nb=DIRS.map(e=>[cx+e[0],cy+e[1]]).filter(p=>p[0]>=0&&p[1]>=0&&p[0]<n&&p[1]<n&&!vis[p[1]*n+p[0]]);if(!nb.length){st.pop();continue}const p=nb[Math.random()*nb.length|0],j=p[1]*n+p[0];vis[j]=1;pass(c,j);st.push(j)}
 for(let i=0;i<n*n;i++)if(!vis[i])return;
 // add loops by opening a few extra passages
 for(let k=0;k<14;k++){const a=Math.random()*n*n|0,e=DIRS[Math.random()*4|0],ax=a%n,ay=a/n|0,bx=ax+e[0],by=ay+e[1];if(bx>=0&&by>=0&&bx<n&&by<n)pass(a,by*n+bx)}}
function genDungeon(D){const g=56,w={};mkW(w,g);const B=w.bio,K=w.blk,O=w.obs;
 (D.lay=='cave'?layCave:D.lay=='maze'?layMaze:layRooms)(g,B);
 let s0=B.indexOf(7);const A=bfs(B,g,s0).q.pop();const r1=bfs(B,g,A),Bt=r1.q[r1.q.length-1],bx=Bt%g,by=Bt/g|0;
 for(let y=by-4;y<=by+4;y++)for(let x=bx-4;x<=bx+4;x++)if(x>0&&y>0&&x<g-1&&y<g-1)B[y*g+x]=7;
 const dA=bfs(B,g,A).d;B[A]=9;let st=A;for(const e of DIRS){const j=A+e[1]*g+e[0];if(B[j]==7){st=j;break}}
 for(let i=0;i<g*g;i++)K[i]=B[i]==8?1:0;
 w.SX=(st%g)*TS+8;w.SY=(st/g|0)*TS+8;w.A=A;w.bt={x:bx,y:by};w.dA=dA;w.g=g;return w}
function enterDungeon(k){RET={x:P.x,y:P.y};const D=DUN[k];clearAll();const w=genDungeon(D),g=w.g;DG={d:D,k,sv:[BC[7],BC[8]]};BC[7]=D.f;BC[8]=D.w;useWorld(w);mode='dungeon';P.x=SX;P.y=SY;
 const fl=[];for(let i=0;i<g*g;i++)if(w.bio[i]==7&&w.dA[i]>=9&&Math.hypot(i%g-w.bt.x,(i/g|0)-w.bt.y)>=7)fl.push(i);
 const packs=Math.min(15,fl.length/14|0);
 for(let p=0;p<packs;p++){const c=fl[Math.random()*fl.length|0],pid=D.pool[Math.random()*D.pool.length|0],t=EN.find(e=>e.id==pid),n=2+(Math.random()*3|0);
  for(let j=0;j<n;j++){const px=(c%g+(Math.random()*3-1|0))*TS+8,py=((c/g|0)+(Math.random()*3-1|0))*TS+8;if(canMove(px,py,5))add(t,px,py)}}
 for(let t=0;t<90&&D.props.length;t++){const i=fl[Math.random()*fl.length|0];if(!i||w.obs[i])continue;const x=i%g,y=i/g|0;let ok=Math.hypot(x-w.bt.x,y-w.bt.y)>6&&w.dA[i]>6;
  for(let dy=-1;dy<2&&ok;dy++)for(let dx=-1;dx<2;dx++)if(w.bio[(y+dy)*g+x+dx]!=7){ok=false;break}
  if(ok){const id=OBN[D.props[Math.random()*D.props.length|0]];w.obs[i]=id;if(!NOBLOCK.has(id))w.blk[i]=1}}
 add(Object.assign({},D.boss),w.bt.x*TS+8,w.bt.y*TS+8);
 note(D.n)}
function restoreBC(){if(DG&&DG.sv){BC[7]=DG.sv[0];BC[8]=DG.sv[1];DG.sv=null}}
function exitDungeon(){restoreBC();clearAll();useWorld(R);mode='realm';P.x=RET.x;P.y=RET.y;NP=[];note('Back in the Realm')}
function drawDPort(d){const k=DUN[d.k],c=k.pc;ctx.save();ctx.translate(d.x,d.y);ctx.fillStyle='rgba('+c+',.3)';ctx.beginPath();ctx.arc(0,0,9,0,7);ctx.fill();
 for(let j=0;j<3;j++){ctx.strokeStyle='rgba('+c+','+(.95-j*.25)+')';ctx.lineWidth=1.5;ctx.beginPath();for(let a=0;a<6.3;a+=.3){const r=(9-j*2.5)*(.4+.6*a/6.3),g=a*1.4+T*(3+j)+j;if(a==0)ctx.moveTo(Math.cos(g)*r,Math.sin(g)*r);else ctx.lineTo(Math.cos(g)*r,Math.sin(g)*r)}ctx.stroke()}
 ctx.restore();ctx.font='bold 6px monospace';ctx.textAlign='center';ctx.fillStyle='rgb('+c+')';ctx.fillText(k.n,d.x,d.y-13)}
function dunFx(){const D=DG.d;ctx.save();ctx.setTransform(1,0,0,1,0,0);const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.2,W/2,H/2,Math.max(W,H)*.66);g.addColorStop(0,'rgba('+D.fx+',0)');g.addColorStop(1,'rgba('+D.fx+',.8)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore()}
function realmFx(){ctx.save();ctx.setTransform(1,0,0,1,0,0);const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.7);g.addColorStop(0,'rgba(0,10,30,0)');g.addColorStop(1,'rgba(0,10,30,.38)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore()}
const hurt0=hurt;
hurt=function(e,d){const n=dr.length;hurt0(e,d);for(let i=n;i<dr.length;i++){const q=dr[i];if(q.t=='dport'&&!q.f){q.f=1;const z=zoneAt(q.x,q.y),ok=[];DUN.forEach((D,j)=>{if(D.z<=z+1)ok.push(j)});q.k=ok[Math.random()*ok.length|0]}}};
const bd0=bossDeath;
bossDeath=function(e){bd0(e);if(mode=='dungeon'&&e.dun){const i=(e.y/TS|0)*GW+(e.x/TS|0);bio[i]=9;blk[i]=0}};
const atk0=atkE;
atkE=function(e,d,a){const v=120,m=e.dmg;
 if(e.atk=='cross'){if(d>360||e.cd>0)return;e.sa=(e.sa||0)+.19;for(let i=0;i<4;i++)bul(eb,e.x,e.y,e.sa+i*1.5708,v,m,{rg:380,col:'#fa4',sz:4});if(((e.n3=(e.n3||0)+1)%10)==0)for(let i=-1;i<2;i++)bul(eb,e.x,e.y,a+i*.18,v*1.4,m*1.2,{rg:380,col:'#f55',sz:4});e.cd=.22;return}
 if(e.atk=='gapring'){if(d>360||e.cd>0)return;for(let i=0;i<30;i++){const an=i/30*6.2832;if(Math.abs(Math.atan2(Math.sin(an-a),Math.cos(an-a)))<.3)continue;bul(eb,e.x,e.y,an,v*.9,m,{rg:380,col:'#fd6',sz:4})}bul(eb,e.x,e.y,a,v*1.5,m*1.3,{rg:380,col:'#f33',sz:4});e.cd=1.8;return}
 if(e.atk=='wave'){if(d>360||e.cd>0)return;for(let i=-3;i<4;i++)bul(eb,e.x,e.y,a+i*.14+Math.sin(T*3)*.25,v+Math.abs(i)*8,m,{rg:380,col:'#6cf',sz:4});e.cd=.6;return}
 if(e.atk=='summon'){if(d>360||e.cd>0)return;for(let i=-2;i<3;i++)bul(eb,e.x,e.y,a+i*.2,v*1.2,m,{rg:380,col:'#c6f',sz:4});if(((e.sm=(e.sm||0)+1)%6)==0&&en.length<60){const t=EN.find(q=>q.id==e.mn);if(t)for(let i=0;i<2;i++)add(t,e.x+i*14-7,e.y+16)}e.cd=1.1;return}
 return atk0(e,d,a)};
(function(){NXD.push({dc:'chest',x:26*16+8,y:33*16+8});NX.blk[33*48+26]=1;const dd=drawDeco;drawDeco=function(o){if(o.dc!='chest')return dd(o);const x=o.x,y=o.y;ctx.fillStyle='#000';ctx.fillRect(x-10,y-10,20,16);ctx.fillStyle='#7a4a22';ctx.fillRect(x-9,y-9,18,14);ctx.fillStyle='#9a6a32';ctx.fillRect(x-9,y-9,18,5);ctx.fillStyle='#e8c040';ctx.fillRect(x-9,y-5,18,1);ctx.fillRect(x-2,y-6,4,5);ctx.fillStyle='#000';ctx.fillRect(x-1,y-4,2,2)}})();
