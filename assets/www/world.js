
const cv=document.getElementById('c'),ctx=cv.getContext('2d');let W,H,Z=2;
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight;Z=Math.max(1,Math.round(Math.min(W,H)/190));ctx.imageSmoothingEnabled=false}addEventListener('resize',rs);rs();
const TS=16;let GW,WS,bio,obs,zone,blk,SX,SY,world;
function hash2(x,y,s){let h=(Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,1442695041))|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295}
function vn(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),a=hash2(xi,yi,s),b=hash2(xi+1,yi,s),c=hash2(xi,yi+1,s),d=hash2(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function fbm(x,y,s){return vn(x,y,s)*.55+vn(x*2,y*2,s+1)*.3+vn(x*4,y*4,s+2)*.15}
const R={},NX={};
function mkW(w,g){w.GW=g;w.bio=new Uint8Array(g*g);w.obs=new Uint8Array(g*g);w.zone=new Uint8Array(g*g);w.blk=new Uint8Array(g*g)}
function useWorld(w){world=w;GW=w.GW;WS=GW*TS;bio=w.bio;obs=w.obs;zone=w.zone;blk=w.blk;SX=w.SX;SY=w.SY}
(function genRealm(){const g=400,c=g/2;mkW(R,g);const b0=R.bio,o0=R.obs,z0=R.zone;
 for(let y=0;y<g;y++)for(let x=0;x<g;x++){const i=y*g+x,d=Math.hypot(x-c,y-c)/c,n=fbm(x/24,y/24,7),m=fbm(x/10+40,y/10,10),r=fbm(x/14,y/14+80,16),e=n*.5+(1-d)*.75,dw=d+(n-.5)*.12;
 const b=e<.3?0:e<.38?1:e<.45?2:dw<.17?6:(r>.64&&dw>.22)?5:m>.52?4:3;
 b0[i]=b;z0[i]=(b==6||dw<.17)?3:dw<.4?2:dw<.65?1:0;
 const h=hash2(x,y,99);let o=0;
 if(b==4&&h<.3)o=h<.12?2:1;else if(b==3&&h<.05)o=h<.03?1:3;else if(b==6&&h<.07)o=4;else if(b==2&&h<.008)o=3;
 o0[i]=o}
 R.SX=c*TS+8;R.SY=c*TS+8;for(let y=g-2;y>c;y--){const i=y*g+c;if(b0[i]>=2&&b0[i]!=5){R.SX=c*TS+8;R.SY=y*TS+8;break}}
 const sx=R.SX/TS|0,sy=R.SY/TS|0;for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const i=(sy+dy)*g+sx+dx;if(i>=0&&i<g*g)o0[i]=0}
 for(let i=0;i<g*g;i++)R.blk[i]=(b0[i]==0||b0[i]==5||o0[i])?1:0})();
const NXD=[],NXL=[];
(function genNexus(){const g=48;mkW(NX,g);const B=NX.bio,K=NX.blk,O=NX.obs,wx=t=>t*16+8;
 const inC=(x,y)=>x>=8&&x<=39&&y>=6&&y<=41;
 for(let y=0;y<g;y++)for(let x=0;x<g;x++){const i=y*g+x;let b=3;if(inC(x,y))b=7;else if(x>=6&&x<=41&&y>=4&&y<=43)b=8;B[i]=b;K[i]=b==8?1:0;if(b==3&&hash2(x,y,5)<.2)O[i]=hash2(x,y,6)<.5?1:2}
 for(let y=6;y<=41;y++){B[y*g+23]=13;B[y*g+24]=13}for(let x=8;x<=39;x++){B[23*g+x]=13;B[24*g+x]=13}
 for(let y=0;y<g;y++)for(let x=0;x<g;x++){const i=y*g+x,d=Math.hypot(x-23.5,y-23.5),d2=Math.hypot(x-23.5,y-9.5);if(!inC(x,y))continue;if(d<=3.2){B[i]=11;K[i]=1}else if(d<=4.6)B[i]=10;if(d2<=4.6)B[i]=10}
 for(let y=8;y<=9;y++)for(let x=22;x<=25;x++)B[y*g+x]=9;
 for(let x=22;x<=25;x++){B[43*g+x]=12;B[42*g+x]=12;K[43*g+x]=1;K[42*g+x]=1}
 const bl=(x,y)=>{K[y*g+x]=1};
 [[20,10],[27,10]].forEach(p=>{bl(p[0],p[1]);NXD.push({dc:'pillar',x:wx(p[0]),y:wx(p[1])+4})});
 [[12,12],[35,12],[12,35],[35,35],[19,19],[28,19],[19,28],[28,28],[20,13],[27,13],[21,39],[26,39]].forEach(p=>{bl(p[0],p[1]);NXD.push({dc:'brazier',x:wx(p[0]),y:wx(p[1])+4});NXL.push({x:wx(p[0]),y:wx(p[1])-4,r:70,c:'255,150,60'})});
 [[13,18,'#b03a3a',0],[34,18,'#3a6ab0',1],[13,30,'#3aa05a',2],[34,30,'#a0803a',3]].forEach(s=>{for(let k=-1;k<=1;k++)bl(s[0]+k,s[1]);NXD.push({dc:'stall',x:wx(s[0]),y:wx(s[1])+8,c:s[2],k:s[3]})});
 [[10,8],[13,8],[16,8],[31,8],[34,8],[37,8],[11,39],[15,39],[32,39],[36,39]].forEach((p,i)=>{bl(p[0],p[1]);NXD.push({dc:'statue',x:wx(p[0]),y:wx(p[1])+4,ci:i})});
 NXD.push({dc:'fountain',x:24*16,y:24*16+6},{dc:'portal',x:24*16,y:9*16+6});
 NXL.push({x:24*16,y:24*16,r:90,c:'90,190,255'},{x:24*16,y:9*16,r:110,c:'170,100,255'});
 NX.SX=24*16;NX.SY=37*16})();
useWorld(R);
const solid=(x,y)=>{const tx=x/TS|0,ty=y/TS|0;if(x<0||y<0||tx>=GW||ty>=GW)return true;return blk[ty*GW+tx]};
const canMove=(x,y,r)=>!solid(x-r,y-r)&&!solid(x+r,y-r)&&!solid(x-r,y+r)&&!solid(x+r,y+r);
function mv(o,dx,dy,r){if(canMove(o.x+dx,o.y,r))o.x+=dx;if(canMove(o.x,o.y+dy,r))o.y+=dy}
const cl=(v)=>Math.max(0,Math.min(GW-1,v));
const bioAt=(x,y)=>bio[cl(y/TS|0)*GW+cl(x/TS|0)];
const zoneAt=(x,y)=>zone[cl(y/TS|0)*GW+cl(x/TS|0)];
const MC=['#173a74','#2f72b8','#d8c78a','#4f9a3a','#2f6f35','#6b6670','#5a3a82'];
const mmc=document.createElement('canvas');mmc.width=mmc.height=100;(function(){const x=mmc.getContext('2d');for(let py=0;py<100;py++)for(let px=0;px<100;px++){x.fillStyle=MC[R.bio[py*4*400+px*4]];x.fillRect(px,py,1,1)}})();
const BC=[['#173a74','#18407e','#153570'],['#2f72b8','#3478c0','#2a6aae'],['#d8c78a','#d2c082','#ded092'],['#4f9a3a','#549f3e','#4a9236'],['#2f6f35','#2b6a31','#33753a'],['#6b6670','#625d68','#716c78'],['#5a3a82','#603e8a','#54367a'],['#8b7f70','#837868','#92867a'],['#4a4250','#4a4250','#4a4250'],['#8b7f70','#8b7f70','#8b7f70'],['#a99d8c','#a39786','#afa392'],['#2a6ab8','#2e70c0','#2662b0'],['#5a3a22','#5e3e26','#563620'],['#b4a891','#aea28b','#baae97']];
const OB=['','tree','pine','rock','crystal','fountain'];
const BAN=['#a33','#33a','#a83'];
function drawTile(tx,ty,i,list){const b=bio[i],x=tx*TS,y=ty*TS,h=hash2(tx,ty,1),h2=hash2(tx,ty,2);ctx.fillStyle=BC[b][(h*3)|0];ctx.fillRect(x,y,TS,TS);
 if(b<2){if(((tx*3+ty+(T*1.6|0))%6)==0){ctx.fillStyle='rgba(255,255,255,.14)';ctx.fillRect(x+3,y+7,9,1)}}
 else if(b==2){if(h>.8){ctx.fillStyle='rgba(120,100,50,.35)';ctx.fillRect(x+4,y+10,1,1);ctx.fillRect(x+11,y+5,1,1)}
  const w=(j)=>bio[j]<2;ctx.fillStyle='rgba(255,255,255,.4)';if(w(i-1))ctx.fillRect(x,y,2,TS);if(w(i+1))ctx.fillRect(x+TS-2,y,2,TS);if(w(i-GW))ctx.fillRect(x,y,TS,2);if(w(i+GW))ctx.fillRect(x,y+TS-2,TS,2)}
 else if(b==3||b==4){if(h>.6){ctx.fillStyle=b==3?'#3a7a2c':'#245a2a';ctx.fillRect(x+4,y+9,1,3);ctx.fillRect(x+10,y+4,1,3)}if(h2>.96){ctx.fillStyle=['#fff','#fd4','#f6a'][(h*30|0)%3];ctx.fillRect(x+7,y+7,2,2)}}
 else if(b==5){ctx.fillStyle='#8a8590';ctx.beginPath();ctx.moveTo(x+1,y+15);ctx.lineTo(x+8,y+2);ctx.lineTo(x+15,y+15);ctx.fill();ctx.fillStyle='#a6a1ae';ctx.beginPath();ctx.moveTo(x+8,y+2);ctx.lineTo(x+3,y+14);ctx.lineTo(x+8,y+14);ctx.fill()}
 else if(b==6){if(h>.7){ctx.fillStyle='#b080ff';ctx.fillRect(x+6,y+6,2,2);ctx.fillStyle='rgba(176,128,255,.25)';ctx.fillRect(x+4,y+4,6,6)}}
 else if(b==7){ctx.fillStyle='rgba(0,0,0,.2)';ctx.fillRect(x,y+7,TS,1);ctx.fillRect(x,y+15,TS,1);ctx.fillRect(x+(ty%2?4:11),y,1,7);ctx.fillRect(x+(ty%2?11:4),y+8,1,7);if(h>.85){ctx.fillStyle='rgba(255,255,255,.1)';ctx.fillRect(x+2,y+2,5,4)}}
 else if(b==8){ctx.fillStyle='#2e2833';ctx.fillRect(x,y+7,TS,1);ctx.fillRect(x,y+15,TS,1);ctx.fillRect(x+(ty%2?4:10),y,1,7);ctx.fillRect(x+(ty%2?10:4),y+8,1,7);
  if(bio[i-GW]!=8){ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(x,y,TS,2)}
  if(ty==5&&tx%5==0&&tx>8&&tx<39){ctx.fillStyle='#000';ctx.fillRect(x+3,y+1,10,15);ctx.fillStyle=BAN[(tx/5|0)%3];ctx.fillRect(x+4,y+1,8,13);ctx.fillStyle='#e8c040';ctx.fillRect(x+4,y+1,8,1);ctx.fillRect(x+7,y+5,2,4)}}
 else if(b==9){ctx.fillStyle='rgba(120,60,255,.35)';ctx.fillRect(x,y,TS,TS)}
 else if(b==10){ctx.fillStyle='rgba(0,0,0,.1)';ctx.fillRect(x+7,y+7,2,2);ctx.fillStyle='#d8b040';if(bio[i-1]!=10)ctx.fillRect(x,y,1,TS);if(bio[i+1]!=10)ctx.fillRect(x+TS-1,y,1,TS);if(bio[i-GW]!=10)ctx.fillRect(x,y,TS,1);if(bio[i+GW]!=10)ctx.fillRect(x,y+TS-1,TS,1)}
 else if(b==11){ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(x+2,y+((T*6+tx*3+ty*5)%14|0),12,1);ctx.fillStyle='rgba(0,40,90,.25)';ctx.fillRect(x,y+((T*4+tx*2)%16|0),TS,2)}
 else if(b==12){ctx.fillStyle='#3a2410';for(let k=0;k<4;k++)ctx.fillRect(x+k*4,y,1,TS);ctx.fillStyle='#777';ctx.fillRect(x,y+3,TS,2);ctx.fillRect(x,y+11,TS,2)}
 else if(b==13){ctx.fillStyle='rgba(255,255,255,.1)';ctx.fillRect(x+1,y+1,14,14);ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(x,y+15,TS,1);ctx.fillRect(x+15,y,1,TS)}
 if(obs[i])list.push({ob:OB[obs[i]],x:x+8,y:y+10})}
function drawDeco(o){const x=o.x,y=o.y;switch(o.dc){
 case'stall':ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(x-17,y+2,34,4);ctx.fillStyle='#000';ctx.fillRect(x-16,y-9,32,12);ctx.fillStyle='#6a4426';ctx.fillRect(x-15,y-8,30,10);ctx.fillStyle='#8a6038';ctx.fillRect(x-15,y-8,30,2);
  ctx.fillStyle='#4a2c14';ctx.fillRect(x-16,y-32,2,26);ctx.fillRect(x+14,y-32,2,26);
  for(let i=0;i<7;i++){ctx.fillStyle=i%2?o.c:'#f2ead6';ctx.fillRect(x-16+i*4.6,y-33,4.7,8);ctx.beginPath();ctx.arc(x-13.7+i*4.6,y-25,2.4,0,3.1416);ctx.fill()}
  for(let i=0;i<4;i++){ctx.fillStyle=['#e44','#6cf','#4d6','#fd4'][(o.k+i)%4];ctx.fillRect(x-10+i*6,y-12,4,4)}break;
 case'statue':{const c=CL[o.ci],un=save.un.includes(c.id);ctx.fillStyle='#000';ctx.fillRect(x-8,y-1,16,8);ctx.fillStyle='#8a8a94';ctx.fillRect(x-7,y,14,6);ctx.fillStyle='#aaaab4';ctx.fillRect(x-7,y,14,1);
  ctx.save();ctx.filter=un?'grayscale(1) brightness(1.15)':'grayscale(1) brightness(.3)';spr(c.id,x,y-11,1);ctx.restore();
  ctx.font='bold 6px monospace';ctx.textAlign='center';ctx.fillStyle=un?'#fd3':'#778';ctx.fillText(un?c.n:'???',x,y+13);break}
 case'fountain':ctx.fillStyle='#000';ctx.fillRect(x-7,y-14,14,18);ctx.fillStyle='#9a9aa6';ctx.fillRect(x-6,y-12,12,14);ctx.fillStyle='#c8c8d4';ctx.fillRect(x-6,y-12,12,2);
  for(let i=0;i<8;i++){const a=i/8*6.283;for(let k=1;k<=5;k++){const t=k/5;ctx.fillStyle='rgba(180,230,255,'+(1-t*.6)+')';ctx.fillRect(x+Math.cos(a)*t*18-1,y-14-Math.sin(t*3.14)*14*(.8+.2*Math.sin(T*6+i))+Math.sin(a)*t*6,2,2)}}break;
 case'portal':ctx.fillStyle='#000';ctx.fillRect(x-32,y-30,8,48);ctx.fillRect(x+24,y-30,8,48);ctx.fillRect(x-32,y-34,64,8);ctx.fillStyle='#b8aa94';ctx.fillRect(x-31,y-29,6,46);ctx.fillRect(x+25,y-29,6,46);ctx.fillRect(x-31,y-33,62,6);ctx.fillStyle='#e8c040';ctx.fillRect(x-31,y-33,62,1);
  ctx.save();ctx.translate(x,y-8);ctx.fillStyle='rgba(120,60,255,.4)';ctx.beginPath();ctx.arc(0,0,22,0,7);ctx.fill();
  for(let k=0;k<4;k++){ctx.strokeStyle='rgba(210,170,255,'+(.9-k*.2)+')';ctx.lineWidth=2;ctx.beginPath();for(let a=0;a<6.3;a+=.25){const r=(22-k*4)*(.5+.5*a/6.3),g=a*1.5+T*(2+k*.5)+k;if(a==0)ctx.moveTo(Math.cos(g)*r,Math.sin(g)*r);else ctx.lineTo(Math.cos(g)*r,Math.sin(g)*r)}ctx.stroke()}
  ctx.lineWidth=1;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,3+Math.sin(T*6),0,7);ctx.fill();ctx.restore();
  ctx.font='bold 7px monospace';ctx.textAlign='center';ctx.fillStyle='#000';ctx.fillText('THE REALM',x+.5,y-37.5);ctx.fillStyle='#e8c8ff';ctx.fillText('THE REALM',x,y-38);break;
 case'pillar':ctx.fillStyle='#000';ctx.fillRect(x-5,y-22,10,26);ctx.fillStyle='#b8aa94';ctx.fillRect(x-4,y-21,8,24);ctx.fillStyle='#d4c8b2';ctx.fillRect(x-4,y-21,2,24);ctx.fillStyle='#8a7c68';ctx.fillRect(x-6,y-24,12,4);ctx.fillRect(x-6,y+1,12,3);break;
 case'brazier':{const f=Math.sin(T*12+x);ctx.fillStyle='#000';ctx.fillRect(x-5,y-8,10,11);ctx.fillStyle='#555';ctx.fillRect(x-4,y-7,8,3);ctx.fillRect(x-2,y-4,4,6);ctx.fillRect(x-4,y+1,8,2);
  ctx.fillStyle='#f60';ctx.fillRect(x-3,y-14-f,6,7+f);ctx.fillStyle='#fc3';ctx.fillRect(x-2,y-12-f,4,5);ctx.fillStyle='#fff6a0';ctx.fillRect(x-1,y-10,2,3);break}}}
function nexusFx(){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(18,10,48,.3)';ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
 NXL.forEach(l=>{const sx=W/2+(l.x-P.x)*Z,sy=H/2+(l.y-P.y)*Z,r=l.r*Z*(.92+.08*Math.sin(T*9+l.x));if(sx<-r||sx>W+r||sy<-r||sy>H+r)return;const g=ctx.createRadialGradient(sx,sy,0,sx,sy,r);g.addColorStop(0,'rgba('+l.c+',.5)');g.addColorStop(1,'rgba('+l.c+',0)');ctx.fillStyle=g;ctx.fillRect(sx-r,sy-r,r*2,r*2)});
 for(let i=0;i<40;i++){const px=W/2+Math.sin(i*7.3+T*.3+i*i)*W*.45,py=H/2+Math.cos(i*4.1+T*.22+i)*H*.45;ctx.fillStyle='rgba(255,240,120,'+(.35+.35*Math.sin(T*3+i))+')';ctx.fillRect(px,py,2,2)}
 ctx.restore()}
