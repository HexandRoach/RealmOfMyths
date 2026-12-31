// world3.js v14: bigger Mythlands (560x560), rebuilt decor/villages/roads, road speed bonus, walls block shots (and sight), RotMG-style fog-of-war minimap + full map
const RG=560;
(function buildRealm(g){const c=g/2;mkW(R,g);const b0=R.bio,o0=R.obs,z0=R.zone,k=R.blk;
 for(let y=0;y<g;y++)for(let x=0;x<g;x++){const i=y*g+x,d=Math.hypot(x-c,y-c)/c,n=fbm(x/24,y/24,7),m=fbm(x/10+40,y/10,10),r=fbm(x/14,y/14+80,16),e=n*.5+(1-d)*.75,dw=d+(n-.5)*.12;
  const b=e<.3?0:e<.38?1:e<.45?2:dw<.17?6:(r>.64&&dw>.22)?5:m>.52?4:3;b0[i]=b;z0[i]=(b==6||dw<.17)?3:dw<.4?2:dw<.65?1:0;
  const h=hash2(x,y,99);let o=0;if(b==4&&h<.3)o=h<.12?2:1;else if(b==3&&h<.05)o=h<.03?1:3;else if(b==6&&h<.07)o=4;else if(b==2&&h<.008)o=3;o0[i]=o}
 R.SX=c*TS+8;R.SY=c*TS+8;for(let y=g-2;y>c;y--){const i=y*g+c;if(b0[i]>=2&&b0[i]!=5){R.SX=c*TS+8;R.SY=y*TS+8;break}}
 const sx=R.SX/TS|0,sy=R.SY/TS|0;for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const i=(sy+dy)*g+sx+dx;if(i>=0&&i<g*g)o0[i]=0}
 for(let i=0;i<g*g;i++)k[i]=(b0[i]==0||b0[i]==5||o0[i])?1:0;
 const put=(i,id)=>{o0[i]=id;if(!NOBLOCK.has(id))k[i]=1};
 for(let y=0;y<g;y++)for(let x=0;x<g;x++){const i=y*g+x;if(o0[i])continue;if(Math.abs(x-sx)<=5&&Math.abs(y-sy)<=5)continue;const h=hash2(x,y,321),bb=b0[i],z=z0[i];let id=0;
  if(bb==3){if(h<.03)id=OBN.bush;else if(h<.036&&z>=1)id=OBN.ruin;else if(h<.05&&z==2)id=OBN.deadtree;else if(h<.11)id=OBN.flowers}
  else if(bb==4){if(h<.03)id=OBN.mush;else if(h<.06)id=OBN.bush}else if(bb==2){if(h<.012)id=OBN.palm}else if(bb==6){if(h<.008)id=OBN.obelisk}
  if(id)put(i,id)}
 for(let y=0;y<g;y++)for(let x=0;x<g;x++){const i=y*g+x;if(o0[i])continue;if(Math.abs(x-sx)<=5&&Math.abs(y-sy)<=5)continue;const h=hash2(x,y,777),bb=b0[i],z=z0[i];let id=0;
  if(bb==3){if(h<.004)id=OBN.stump;else if(h<.007)id=OBN.boulder;else if(h<.0085&&z>=1)id=OBN.tombstone;else if(h<.0095)id=OBN.signpost}
  else if(bb==4){if(h<.004)id=OBN.stump;else if(h<.006)id=OBN.campfire}else if(bb==2){if(h<.004)id=OBN.boulder}else if(bb==6){if(h<.006)id=OBN.statue;else if(h<.008)id=OBN.tomb2}
  if(id)put(i,id)}
 const landOK=(x,y)=>x>3&&y>3&&x<g-4&&y<g-4&&(b0[y*g+x]==3||b0[y*g+x]==4||b0[y*g+x]==2),free=(x,y)=>x>1&&y>1&&x<g-2&&y<g-2&&!o0[y*g+x]&&(b0[y*g+x]==3||b0[y*g+x]==4||b0[y*g+x]==2),
  pp=(x,y,n)=>{if(free(x,y))put(y*g+x,OBN[n])};
 const NS=Math.round(70*g*g/160000);
 for(let i=0;i<NS;i++){const cx=20+(hash2(i,1,901)*(g-40)|0),cy=20+(hash2(i,2,901)*(g-40)|0);if(Math.hypot(cx-sx,cy-sy)<14||!free(cx,cy))continue;const t=hash2(i,3,901);
  if(t<.3){pp(cx,cy,'campfire');pp(cx-2,cy,'stump');pp(cx+2,cy+1,'stump');pp(cx,cy+2,'p_crate');pp(cx+3,cy-2,'signpost')}
  else if(t<.55){for(let j=0;j<7;j++)pp(cx-2+(j%3)*2,cy-2+((j/3)|0)*2,'tombstone');pp(cx+4,cy-3,'deadtree')}
  else if(t<.8){for(let j=0;j<8;j++){const a=j/8*6.283;pp(cx+Math.round(Math.cos(a)*3),cy+Math.round(Math.sin(a)*3),j%2?'boulder':'ruin')}pp(cx,cy,'chestp')}
  else{for(let j=0;j<6;j++){const a=j/6*6.283;pp(cx+Math.round(Math.cos(a)*2),cy+Math.round(Math.sin(a)*2),'statue')}pp(cx,cy,'campfire')}}
 PATH=new Uint8Array(g*g);VIL.length=0;
 const clr=(cx,cy,r)=>{for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(x>0&&y>0&&x<g-1&&y<g-1){o0[y*g+x]=0;k[y*g+x]=0}};
 const big=(id,tx,ty,fw)=>{for(let i=0;i<fw;i++){if(!landOK(tx+i,ty)||o0[ty*g+tx+i]&&(OB[o0[ty*g+tx+i]] in BIGS))return false}for(let i=0;i<fw;i++){o0[ty*g+tx+i]=0;k[ty*g+tx+i]=1}o0[ty*g+tx]=OBN[id];return true};
 const NV=Math.round(16*g*g/160000);
 for(let i=0;i<120&&VIL.length<NV;i++){const cx=24+(hash2(i,1,1301)*(g-48)|0),cy=24+(hash2(i,2,1301)*(g-48)|0);if(Math.hypot(cx-sx,cy-sy)<18||!landOK(cx,cy)||z0[cy*g+cx]>1)continue;if(VIL.some(v=>Math.hypot(v[0]-cx,v[1]-cy)<32))continue;
  let okc=0;for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++)if(landOK(cx+dx,cy+dy))okc++;if(okc<70)continue;
  clr(cx,cy,6);VIL.push([cx,cy]);const hs=[[-4,-2],[2,-3],[-4,3],[3,3],[0,-5]],n=3+(hash2(i,3,1301)*3|0);for(let j=0;j<n;j++)big('hut',cx+hs[j][0],cy+hs[j][1],2);
  big('well',cx,cy,1);if(landOK(cx+1,cy+1))put((cy+1)*g+cx+1,OBN.campfire)}
 const pts=[[sx,sy]].concat(VIL);
 const link=(a,b2)=>{const n=Math.max(2,Math.hypot(b2[0]-a[0],b2[1]-a[1])*1.2|0);for(let s=0;s<=n;s++){const t=s/n,wob=Math.sin(t*9+a[0])*1.6*Math.sin(t*3.14);const x=Math.round(a[0]+(b2[0]-a[0])*t+wob),y=Math.round(a[1]+(b2[1]-a[1])*t+wob*.6);
   for(const d of[[0,0],[1,0],[0,1]]){const xx=x+d[0],yy=y+d[1];if(xx<1||yy<1||xx>=g-1||yy>=g-1)continue;const i=yy*g+xx;if((b0[i]==3||b0[i]==4||b0[i]==2)&&!(o0[i]&&(OB[o0[i]] in BIGS))&&!(k[i]&&!o0[i])){PATH[i]=1;if(o0[i]&&OB[o0[i]]!='campfire'&&OB[o0[i]]!='well'){o0[i]=0;k[i]=0}}}}};
 const used=new Set([0]);while(used.size<pts.length){let bd=1e9,bi=-1,bj=-1;used.forEach(i=>{for(let j=0;j<pts.length;j++)if(!used.has(j)){const d=Math.hypot(pts[i][0]-pts[j][0],pts[i][1]-pts[j][1]);if(d<bd){bd=d;bi=i;bj=j}}});if(bj<0)break;link(pts[bi],pts[bj]);used.add(bj)}
 const NO=Math.round(60*g*g/160000);
 for(let i=0;i<NO*2;i++){const cx=14+(hash2(i,1,1401)*(g-28)|0),cy=14+(hash2(i,2,1401)*(g-28)|0);if(b0[cy*g+cx]!=4||Math.hypot(cx-sx,cy-sy)<12)continue;const n=5+(hash2(i,3,1401)*5|0);for(let j=0;j<n;j++){const x=cx+Math.round((hash2(i,j,1402)-.5)*9),y=cy+Math.round((hash2(i,j,1403)-.5)*9),q=y*g+x;if(b0[q]==4&&!PATH[q]&&(!o0[q]||!(OB[o0[q]] in BIGS))){put(q,OBN.oak)}}}
 const NT=Math.round(30*g*g/160000);
 for(let i=0;i<NT*3;i++){const cx=14+(hash2(i,1,1501)*(g-28)|0),cy=14+(hash2(i,2,1501)*(g-28)|0);if(z0[cy*g+cx]<1||!landOK(cx,cy)||PATH[cy*g+cx]||Math.hypot(cx-sx,cy-sy)<20)continue;clr(cx,cy,3);if(big('tower',cx,cy,2)){[[-3,1],[3,1],[-2,3],[3,-2]].forEach((d,j)=>{const x=cx+d[0],y=cy+d[1];if(landOK(x,y))put(y*g+x,j%2?OBN.boulder:OBN.ruin)});if(landOK(cx+1,cy+3))put((cy+3)*g+cx+1,OBN.chestp)}}
 useWorld(R)})(RG);
genHeroes=function(){const picks=HERO.slice().sort(()=>Math.random()-.5);picks.push(HERO[Math.random()*HERO.length|0]);const used=[];RM.hn=0;RM.hd=0;
 picks.forEach(H=>{for(let t=0;t<4000;t++){const tx=20+(Math.random()*(GW-40)|0),ty=20+(Math.random()*(GW-40)|0),x=tx*TS+8,y=ty*TS+8,b=bio[ty*GW+tx];
  if(b<3||b==5)continue;if(z5(x,y)<H.z0)continue;if(Math.hypot(x-R.SX,y-R.SY)<900)continue;if(used.some(u=>Math.hypot(u.x-x,u.y-y)<520))continue;
  for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const i=(ty+dy)*GW+tx+dx;if(bio[i]>=2&&bio[i]!=5){obs[i]=0;blk[i]=0}}
  used.push({x,y});spawnHero(H,x,y);RM.hn++;return}})};
const SHOTSOLID=new Set(['hut','tower']);
function wallAt(x,y){const tx=x/TS|0,ty=y/TS|0;if(x<0||y<0||tx>=GW||ty>=GW)return true;const i=ty*GW+tx,b=bio[i];if(b==8||b==5)return true;const o=obs[i];if(o)return SHOTSOLID.has(OB[o]);return !!blk[i]&&b!=0&&b!=11}
function los(a,b){const dx=b.x-a.x,dy=b.y-a.y,n=Math.min(60,Math.ceil(Math.hypot(dx,dy)/6));for(let i=1;i<n;i++)if(wallAt(a.x+dx*i/n,a.y+dy*i/n))return false;return true}
const atk13=atkE;
atkE=function(e,d,a){if(e.atk!='none'&&(e.cd<=0||e.atk=='spiral')&&!los(e,P))return;atk13(e,d,a)};
const MCOL=['#173a74','#2f72b8','#d8c78a','#4f9a3a','#2f6f35','#6b6670','#5a3a82','#8b7f70','#2a2530','#a66cff','#a99d8c','#2a6ab8','#5a3a22','#b4a891'];
function mmFor(w){if(w.mm&&w.mm.gw==w.GW)return w.mm;const g=w.GW,cs=g>300?4:g>150?2:1,n=Math.ceil(g/cs),c=document.createElement('canvas');c.width=c.height=n;const q=c.getContext('2d'),isR=(w===R);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const tx=Math.min(g-1,x*cs+(cs>>1)),ty=Math.min(g-1,y*cs+(cs>>1)),i=ty*g+tx;q.fillStyle=isR&&PATH[i]?'#a88a58':MCOL[w.bio[i]]||'#555';q.fillRect(x,y,1,1)}
 if(isR)VIL.forEach(v=>{q.fillStyle='#ffd23a';q.fillRect((v[0]/cs)|0,(v[1]/cs)|0,2,2)});
 const f=document.createElement('canvas');f.width=f.height=n;const fq=f.getContext('2d');fq.fillStyle='#05040a';fq.fillRect(0,0,n,n);
 return w.mm={gw:g,cs,n,c,f,fq}}
function reveal(x,y,rt){const m=mmFor(world);m.fq.globalCompositeOperation='destination-out';m.fq.fillStyle='#000';m.fq.beginPath();m.fq.arc(x/TS/m.cs,y/TS/m.cs,rt/m.cs,0,7);m.fq.fill();m.fq.globalCompositeOperation='source-over'}
let BIGMAP=false,rvT=0,rdT=0;
mini=function(){const s=84,x0=W-s-10,y0=mode=='dungeon'?58:34,m=mmFor(world),wn=Math.max(10,Math.min(m.n,Math.round((mode=='realm'?64:m.n)/(globalThis.MMZ||1)))),px=P.x/TS/m.cs,py=P.y/TS/m.cs,sx=Math.max(0,Math.min(m.n-wn,px-wn/2)),sy=Math.max(0,Math.min(m.n-wn,py-wn/2)),k=s/wn;
 ctx.fillStyle='#000';ctx.fillRect(x0-2,y0-2,s+4,s+4);ctx.imageSmoothingEnabled=false;ctx.drawImage(m.c,sx,sy,wn,wn,x0,y0,s,s);ctx.drawImage(m.f,sx,sy,wn,wn,x0,y0,s,s);
 const q=P.qt;if(q&&!q.dead){const qx=x0+(q.x/TS/m.cs-sx)*k,qy=y0+(q.y/TS/m.cs-sy)*k;if(qx>x0&&qx<x0+s&&qy>y0&&qy<y0+s){ctx.fillStyle='#f22';ctx.fillRect(qx-3,qy-3,6,6);ctx.strokeStyle='#fff';ctx.strokeRect(qx-3,qy-3,6,6)}}
 for(const d of dr)if(d.t=='dport'){const qx=x0+(d.x/TS/m.cs-sx)*k,qy=y0+(d.y/TS/m.cs-sy)*k;if(qx>x0&&qx<x0+s&&qy>y0&&qy<y0+s){ctx.fillStyle='#b6f';ctx.fillRect(qx-2,qy-2,4,4)}}
 ctx.fillStyle='#fff';ctx.fillRect(x0+(px-sx)*k-2,y0+(py-sy)*k-2,4,4);ctx.strokeStyle='#000';ctx.strokeRect(x0+(px-sx)*k-2,y0+(py-sy)*k-2,4,4);ctx.strokeStyle='#a6f';ctx.strokeRect(x0-1,y0-1,s+2,s+2);
 txt('MAP',x0+s/2,y0+s+10,8,'#a6f','center');btn(x0,y0,s,s,()=>{BIGMAP=true})};
function bigMap(){const m=mmFor(world),sz=Math.min(W,H)-40,x=(W-sz)/2,y=(H-sz)/2,k=sz/m.n;ctx.fillStyle='rgba(0,0,0,.82)';ctx.fillRect(0,0,W,H);ctx.imageSmoothingEnabled=false;ctx.fillStyle='#000';ctx.fillRect(x-3,y-3,sz+6,sz+6);ctx.drawImage(m.c,x,y,sz,sz);ctx.drawImage(m.f,x,y,sz,sz);ctx.strokeStyle='#a6f';ctx.strokeRect(x-2,y-2,sz+4,sz+4);
 for(const d of dr)if(d.t=='dport'){ctx.fillStyle='#b6f';ctx.fillRect(x+d.x/TS/m.cs*k-3,y+d.y/TS/m.cs*k-3,6,6)}
 const q=P.qt;if(q&&!q.dead){ctx.fillStyle='#f22';ctx.fillRect(x+q.x/TS/m.cs*k-4,y+q.y/TS/m.cs*k-4,8,8);ctx.strokeStyle='#fff';ctx.strokeRect(x+q.x/TS/m.cs*k-4,y+q.y/TS/m.cs*k-4,8,8)}
 const bl=Math.sin(T*8)>0;ctx.fillStyle=bl?'#fff':'#ff0';ctx.fillRect(x+P.x/TS/m.cs*k-3,y+P.y/TS/m.cs*k-3,6,6);ctx.strokeStyle='#000';ctx.strokeRect(x+P.x/TS/m.cs*k-3,y+P.y/TS/m.cs*k-3,6,6);
 txt(mode=='realm'?'MYTHLANDS MAP':mode=='dungeon'?DG.d.n.toUpperCase():'MAP',W/2,y-8,12,'#fd3','center');txt('white = you   red = quest   purple = portal   gold = village   tan = road   tap to close',W/2,y+sz+14,9,'#ccc','center');btn(0,0,W,H,()=>{BIGMAP=false})}
const er13=enterRealm;enterRealm=function(){er13();R.mm=null;BIGMAP=false};
const ed13=enterDungeon;enterDungeon=function(kk){ed13(kk);if(world)world.mm=null;BIGMAP=false};
const up13=upd;
upd=function(dt){up13(dt);if(!P||scene!='play')return;
 rvT-=dt;if(rvT<=0){rvT=.25;reveal(P.x,P.y,(mode=='dungeon'?9:19)*TS)}
 for(const b of pb)if(wallAt(b.x,b.y)||wallAt(b.x-b.vx*dt*.5,b.y-b.vy*dt*.5))b.life=0;
 for(const b of eb)if(wallAt(b.x,b.y)||wallAt(b.x-b.vx*dt*.5,b.y-b.vy*dt*.5))b.life=0;
 if(mode=='realm'&&PATH[(P.y/TS|0)*GW+(P.x/TS|0)]){let mx=(keys.d?1:0)-(keys.a?1:0)+P.mx,my=(keys.s?1:0)-(keys.w?1:0)+P.my;const l=Math.hypot(mx,my);if(l>.1){if(l>1){mx/=l;my/=l}const e=spdP()*.18*dt;mv(P,mx*e,my*e,4);P.onRoad=1;if(Math.random()<.2)pt.push({x:P.x+Math.random()*6-3,y:P.y+4,vx:Math.random()*10-5,vy:-6-Math.random()*6,l:.3,c:'#b08c58'});return}}
 P.onRoad=0};
const hud14=hud;
hud=function(){hud14();if(mode=='dungeon'&&!ui)mini();if(P.onRoad&&mode=='realm')txt('ROAD  +18% SPEED',W-10,(globalThis.HUDX?HUDX.nexusY(124)+30:38),9,'#e8c070','right');if(BIGMAP)bigMap()};
