// terrain.js: v7 world art (textured tiles, shorelines, ambience, new world objects)
function trng(s){return function(){s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const TEXA={};
function mkTex(b,v){const B=BC[b],k=b*4+v,ent=TEXA[k];if(ent&&ent.p===B[0])return ent.c;
 const c=document.createElement('canvas');c.width=c.height=TS;const g=c.getContext('2d'),r=trng(b*977+v*131+B[0].charCodeAt(2)*7);
 const P=(x,y,col,w,h)=>{g.fillStyle=col;g.fillRect(x,y,w||1,h||1)},D=(n,cs)=>{for(let i=0;i<n;i++)P(r()*TS|0,r()*TS|0,cs[r()*cs.length|0])};
 const T3=(x1,y1,x2,y2,x3,y3,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.lineTo(x3,y3);g.fill()};
 g.fillStyle=B[v%3];g.fillRect(0,0,TS,TS);
 if(b==0){D(14,['#14336a','#1c4688','#112c5a']);for(let i=0;i<3;i++)P(r()*10|0,r()*14|0,'#2a5aa0',4,1)}
 else if(b==1){D(10,['#3a82cc','#2a66aa','#4a92d8']);for(let i=0;i<2;i++)P(r()*10|0,r()*14|0,'#7cc0f0',3,1);D(3,['#d8c78a'])}
 else if(b==2){D(18,['#c8b87a','#e4d49a','#bba96c']);for(let i=0;i<2;i++){const x=r()*10|0,y=r()*12|0;P(x,y,'#e8dca8',4,1);P(x+1,y+1,'#b4a266',3,1)}if(v==3){P(5,9,'#f2e8e0',2,1);P(5,10,'#d8b0a8',2,1)}}
 else if(b==3){D(16,['#5aa844','#46903a','#62b04c']);for(let i=0;i<3;i++){const x=r()*13|0,y=r()*11|0;P(x,y+2,'#3a7a2c');P(x+1,y+1,'#3a7a2c');P(x+2,y+2,'#3a7a2c');P(x+1,y+2,'#3a7a2c')}
  if(v==1){const x=3+r()*9|0,y=3+r()*9|0;P(x,y,['#fff','#fd4','#f6a','#9cf'][r()*4|0],2,2);P(x,y,'#fa0')}}
 else if(b==4){D(16,['#2f7a3a','#245a2a','#38863f']);D(5,['#5a4a2a','#6a5632']);for(let i=0;i<2;i++){const x=r()*12|0,y=r()*12|0;P(x,y,'#1c4a22',3,2)}
  if(v==2){const x=3+r()*8|0,y=3+r()*8|0;P(x,y,'#d33',3,2);P(x+1,y+2,'#eee',1,2)}}
 else if(b==5){D(20,['#5a5662','#6b6670','#4f4a56']);const pk=2+(v%3)*2;T3(1,15,8,pk,15,15,'#77727f');T3(8,pk,2,14,8,14,'#9893a3');T3(8,pk,8,14,14,14,'#5a5662');
  if(v!=2){T3(8,pk,5,pk+4,8,pk+3,'#f2f4ff');T3(8,pk,11,pk+4,8,pk+3,'#d8dcee')}P(4,12,'#44404c',2,1);P(10,11,'#44404c',2,1)}
 else if(b==6){D(14,['#6a3a9a','#4a2a72','#7a4ab0']);if(v<2){let x=r()*16|0;for(let y=0;y<16;y++){P(x,y,'#b080ff');if(r()<.4)P(x+1,y,'rgba(176,128,255,.5)');x+=(r()*3|0)-1;x=Math.max(0,Math.min(14,x))}}D(2,['#e8d0ff'])}
 else if(b==7){for(let row=0;row<2;row++){const y0=row*8,off=(row+v)%2?4:0;for(let k=-1;k<2;k++){const bx=off+k*8,sh=r(),x0=Math.max(0,bx);P(x0,y0,'rgba('+(sh>.5?'255,255,255':'0,0,0')+','+(.04+sh*.07)+')',Math.min(8,TS-x0),7)}
   P(0,y0+7,'rgba(0,0,0,.28)',TS,1);for(let k=0;k<3;k++)P((off+k*8)%TS,y0,'rgba(0,0,0,.25)',1,7)}if(v==3){P(4,3,'rgba(0,0,0,.3)');P(5,4,'rgba(0,0,0,.3)');P(6,4,'rgba(0,0,0,.3)')}}
 else if(b==8){for(let row=0;row<2;row++){const y0=row*8,off=(row+v)%2?4:0;for(let k=-1;k<2;k++){const bx=off+k*8,sh=r(),x0=Math.max(0,bx);P(x0,y0,'rgba('+(sh>.5?'255,255,255':'0,0,0')+','+(.03+sh*.08)+')',Math.min(8,TS-x0),7)}
   P(0,y0+7,'rgba(0,0,0,.4)',TS,1);for(let k=0;k<3;k++)P((off+k*8)%TS,y0,'rgba(0,0,0,.35)',1,7)}}
 TEXA[k]={p:B[0],c};return c}
const dtOld=drawTile;
drawTile=function(tx,ty,i,list){const b=bio[i];
 if(b>8||(b==8&&world===NX))return dtOld(tx,ty,i,list);
 const x=tx*TS,y=ty*TS,h=hash2(tx,ty,1),v=(h*4)|0;
 ctx.drawImage(mkTex(b,v),x,y);
 const Lb=tx>0?bio[i-1]:b,Rb=tx<GW-1?bio[i+1]:b,Ub=ty>0?bio[i-GW]:b,Db=ty<GW-1?bio[i+GW]:b;
 if(b<2){const s=Math.sin(T*2.2+tx*.9+ty*1.3);if(s>.55){ctx.fillStyle='rgba(255,255,255,'+(b?.18:.1)+')';ctx.fillRect(x+3+((tx*7+ty*3)%6),y+4+((tx+ty*5)%8),5,1)}
  const fa=.35+.25*Math.sin(T*3+tx+ty);ctx.fillStyle='rgba(255,255,255,'+fa+')';
  if(Lb>=2)ctx.fillRect(x,y,2,TS);if(Rb>=2)ctx.fillRect(x+TS-2,y,2,TS);if(Ub>=2)ctx.fillRect(x,y,TS,2);if(Db>=2)ctx.fillRect(x,y+TS-2,TS,2)}
 else if(b==2){const w=[[Lb,0,0,3,TS],[Rb,TS-3,0,3,TS],[Ub,0,0,TS,3],[Db,0,TS-3,TS,3]];
  w.forEach(q=>{if(q[0]<2){ctx.fillStyle='rgba(70,100,130,.3)';ctx.fillRect(q[1],q[2],q[3],q[4]);ctx.fillStyle='rgba(255,255,255,.55)';if(q[3]==3){ctx.fillRect(q[1]?TS-1:0,0,1,TS)}else ctx.fillRect(0,q[2]?TS-1:0,TS,1)}})}
 if(b>=2&&b<=4){[[Lb,0,0,3,TS],[Rb,TS-3,0,3,TS],[Ub,0,0,TS,3],[Db,0,TS-3,TS,3]].forEach(q=>{if(q[0]!=b&&q[0]>=2&&q[0]<=6){ctx.globalAlpha=.4;ctx.fillStyle=BC[q[0]][0];ctx.fillRect(q[1],q[2],q[3],q[4]);ctx.globalAlpha=1}})}
 if(b==6){if(Math.sin(T*3+tx*2.1+ty*1.7)>.93){ctx.fillStyle='#e8d0ff';ctx.fillRect(x+(tx*5%12)+2,y+(ty*7%12)+2,2,2)}
  ctx.fillStyle='rgba(176,128,255,.35)';if(Lb!=6)ctx.fillRect(x,y,1,TS);if(Rb!=6)ctx.fillRect(x+TS-1,y,1,TS);if(Ub!=6)ctx.fillRect(x,y,TS,1);if(Db!=6)ctx.fillRect(x,y+TS-1,TS,1)}
 if(world===R){const z=zone[i];if(b>=2&&b<=4){ctx.fillStyle=z==1?'rgba(110,100,30,.07)':z==2?'rgba(90,40,20,.12)':'rgba(70,30,110,.15)';ctx.fillRect(x,y,TS,TS)}
  const pn=vn(tx/6,ty/6,3);if(pn>.62){ctx.fillStyle='rgba(255,255,200,.05)';ctx.fillRect(x,y,TS,TS)}else if(pn<.36){ctx.fillStyle='rgba(0,0,0,.06)';ctx.fillRect(x,y,TS,TS)}
  if(vn((tx+T*.7)/9,(ty+T*.3)/9,50)>.64){ctx.fillStyle='rgba(0,0,30,.1)';ctx.fillRect(x,y,TS,TS)}}
 if(b==7){if(Ub==8){ctx.fillStyle='rgba(0,0,0,.34)';ctx.fillRect(x,y,TS,3);ctx.fillStyle='rgba(0,0,0,.16)';ctx.fillRect(x,y+3,TS,3)}
  if(Lb==8){ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(x,y,2,TS)}if(Rb==8){ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(x+TS-2,y,2,TS)}}
 if(b==8){if(Ub!=8){ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(x,y,TS,2)}if(Db!=8){ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(x,y+TS-2,TS,2)}
  if(Db==7&&hash2(tx,ty,9)<.08){const f=Math.sin(T*11+tx)>0?1:0;ctx.fillStyle='#000';ctx.fillRect(x+6,y+4,4,8);ctx.fillStyle='#6a4a2a';ctx.fillRect(x+7,y+6,2,6);ctx.fillStyle='#f60';ctx.fillRect(x+6,y+1-f,4,5);ctx.fillStyle='#fc3';ctx.fillRect(x+7,y+2,2,3);list.push({dc:'glow',x:x+8,y:y+TS+6})}}
 if(obs[i])list.push({ob:OB[obs[i]],x:x+8,y:y+10})};
const dd1=drawDeco;
drawDeco=function(o){if(o.dc!='glow')return dd1(o);ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,170,60,.09)';ctx.beginPath();ctx.arc(o.x,o.y,26,0,7);ctx.fill();ctx.fillStyle='rgba(255,170,60,.08)';ctx.beginPath();ctx.arc(o.x,o.y,15,0,7);ctx.fill();ctx.restore()};
(function placeDecor(){const g=400,o=R.obs,b=R.bio,k=R.blk,sx=R.SX/TS|0,sy=R.SY/TS|0;
 for(let y=0;y<g;y++)for(let x=0;x<g;x++){const i=y*g+x;if(o[i])continue;if(Math.abs(x-sx)<=5&&Math.abs(y-sy)<=5)continue;const h=hash2(x,y,321),bb=b[i],z=R.zone[i];let id=0;
  if(bb==3){if(h<.03)id=OBN.bush;else if(h<.036&&z>=1)id=OBN.ruin;else if(h<.05&&z==2)id=OBN.deadtree;else if(h<.11)id=OBN.flowers}
  else if(bb==4){if(h<.03)id=OBN.mush;else if(h<.06)id=OBN.bush}
  else if(bb==2){if(h<.012)id=OBN.palm}
  else if(bb==6){if(h<.008)id=OBN.obelisk}
  if(id){o[i]=id;if(!NOBLOCK.has(id))k[i]=1}}})();
