// world2.js v13: landmark props (huts, oaks, towers, wells), villages, dirt roads, soft biome edges, day/night, fireflies
function cv2(w,h,fn){const c=document.createElement('canvas');c.width=w+2;c.height=h+2;const g=c.getContext('2d');g.translate(1,1);fn(g,w,h);
 const o=document.createElement('canvas');o.width=c.width;o.height=c.height;const q=o.getContext('2d');
 [[-1,0],[1,0],[0,-1],[0,1]].forEach(d=>q.drawImage(c,d[0],d[1]));q.globalCompositeOperation='source-in';q.fillStyle='#14100c';q.fillRect(0,0,o.width,o.height);q.globalCompositeOperation='source-over';q.drawImage(c,0,0);return o}
const R2=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},CI=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const BIGS={
hut:cv2(32,26,(g)=>{for(let r=0;r<12;r++){const hw=Math.min(16,4+r*1.5);for(let x=Math.round(16-hw);x<Math.round(16+hw);x++)R2(g,x,r,1,1,(x+r)%3==0?'#a8761f':x<14?'#d6a64a':'#c8963a')}R2(g,0,11,32,1,'#8a5a14');
 R2(g,22,0,4,7,'#8a8694');R2(g,22,0,4,1,'#b0acba');R2(g,4,12,24,11,'#d2b27a');for(let x=4;x<28;x+=4)R2(g,x,12,1,11,'#b8955a');R2(g,4,21,24,2,'#8a8a92');R2(g,4,12,24,1,'#a88a56');
 R2(g,13,15,6,8,'#5a3a1a');R2(g,14,16,4,7,'#6e4a26');R2(g,17,19,1,1,'#e8c040');R2(g,6,15,5,5,'#5a3a1a');R2(g,7,16,3,3,'#8fd0ff');R2(g,8,16,1,3,'#5a3a1a');R2(g,21,15,5,5,'#5a3a1a');R2(g,22,16,3,3,'#8fd0ff');R2(g,23,16,1,3,'#5a3a1a')}),
oak:cv2(34,36,(g)=>{R2(g,14,22,6,13,'#6a4a2a');R2(g,14,22,2,13,'#7e5a34');R2(g,18,22,2,13,'#4a3018');R2(g,12,33,10,2,'#4a3018');
 [[17,12,11],[9,17,8],[25,17,8],[17,20,9]].forEach(a=>CI(g,a[0],a[1],a[2],'#24602c'));[[17,11,10],[9,16,7],[25,16,7],[17,18,8]].forEach(a=>CI(g,a[0],a[1],a[2],'#2f7a3a'));
 [[14,8,6],[7,14,4],[22,13,5],[14,16,4]].forEach(a=>CI(g,a[0],a[1],a[2],'#4aa04a'));[[12,6,2],[6,12,2],[20,10,2],[13,15,2]].forEach(a=>CI(g,a[0],a[1],a[2],'#7acb5a'))}),
tower:cv2(24,36,(g)=>{R2(g,3,10,18,25,'#8a8694');R2(g,3,10,4,25,'#a29eae');R2(g,17,10,4,25,'#6a6674');for(let y=12;y<35;y+=4){R2(g,3,y,18,1,'#6a6674');for(let x=3+((y/4|0)%2)*3;x<21;x+=6)R2(g,x,y,1,4,'#6a6674')}
 [[3,6],[8,3],[13,7],[18,5]].forEach(a=>{R2(g,a[0],a[1],5,10-a[1]+4,'#8a8694');R2(g,a[0],a[1],5,1,'#b0acba')});R2(g,9,16,6,9,'#1c1824');R2(g,10,14,4,2,'#1c1824');R2(g,8,29,8,6,'#1c1824');R2(g,9,28,6,1,'#1c1824');
 [[4,22],[16,27],[6,32],[18,14]].forEach(a=>R2(g,a[0],a[1],3,2,'#4a8a3a'));R2(g,1,33,4,2,'#6a6674');R2(g,19,34,4,1,'#6a6674')}),
well:cv2(18,20,(g)=>{R2(g,2,2,2,10,'#6a4a2a');R2(g,14,2,2,10,'#6a4a2a');R2(g,1,0,16,3,'#b5832b');R2(g,1,0,16,1,'#d6a64a');g.fillStyle='#8a8694';g.beginPath();g.ellipse(9,15,8,4,0,0,7);g.fill();g.fillStyle='#1c4a8a';g.beginPath();g.ellipse(9,14,6,2.5,0,0,7);g.fill();R2(g,3,13,12,4,'#8a8694');R2(g,3,13,12,1,'#b0acba');R2(g,5,14,8,2,'#1c4a8a');R2(g,8,3,1,8,'#c8b080')})};
const OFS={hut:[8,-5],oak:[0,-10],tower:[8,-9],well:[0,-1]},BSH={hut:18,oak:12,tower:14,well:9};
for(const n in BIGS){OBN[n]=OB.length;OB.push(n);SP[n]=BIGS[n];const f=document.createElement('canvas');f.width=BIGS[n].width;f.height=BIGS[n].height;const q=f.getContext('2d');q.drawImage(BIGS[n],0,0);q.globalCompositeOperation='source-atop';q.fillStyle='#fff';q.fillRect(0,0,f.width,f.height);FL[n]=f;PROPSET.add(n)}
const spr13=spr;
spr=function(id,x,y,k,flip,bob,flash,fr,dir,atk){const o=OFS[id];if(o){x+=o[0];y+=o[1]}return spr13(id,x,y,k,flip,bob,flash,fr,dir,atk)};
const gr13=ground;
ground=function(id,x,by,h,b){if(BSH[id]){const w=BSH[id];ctx.fillStyle='rgba(10,12,6,.33)';ctx.beginPath();ctx.ellipse(x,by-1,w,w*.3,0,0,7);ctx.fill();if(id=='oak'){ctx.fillStyle='#3a7a2c';for(let i=0;i<5;i++)ctx.fillRect(x-12+((h*97+i*7.3)%24|0),by-2,1,2)}return}gr13(id,x,by,h,b)};
const PATH=new Uint8Array(160000),VIL=[];
(function build(){const g=400,o=R.obs,k=R.blk,b=R.bio,sx=R.SX/TS|0,sy=R.SY/TS|0,landOK=(x,y)=>x>3&&y>3&&x<g-4&&y<g-4&&(b[y*g+x]==3||b[y*g+x]==4||b[y*g+x]==2);
 const clr=(cx,cy,r)=>{for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(x>0&&y>0&&x<g-1&&y<g-1){o[y*g+x]=0;k[y*g+x]=0}};
 const big=(id,tx,ty,fw)=>{for(let i=0;i<fw;i++){if(!landOK(tx+i,ty)||o[ty*g+tx+i]&&OB[o[ty*g+tx+i]] in BIGS)return false}for(let i=0;i<fw;i++){o[ty*g+tx+i]=0;k[ty*g+tx+i]=1}o[ty*g+tx]=OBN[id];return true};
 for(let i=0;i<40&&VIL.length<16;i++){const cx=24+(hash2(i,1,1301)*352|0),cy=24+(hash2(i,2,1301)*352|0);if(Math.hypot(cx-sx,cy-sy)<18||!landOK(cx,cy)||R.zone[cy*g+cx]>1)continue;if(VIL.some(v=>Math.hypot(v[0]-cx,v[1]-cy)<30))continue;
  let okc=0;for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++)if(landOK(cx+dx,cy+dy))okc++;if(okc<70)continue;
  clr(cx,cy,6);VIL.push([cx,cy]);const hs=[[-4,-2],[2,-3],[-4,3],[3,3],[0,-5]],n=3+(hash2(i,3,1301)*3|0);for(let j=0;j<n;j++)big('hut',cx+hs[j][0],cy+hs[j][1],2);
  big('well',cx,cy,1);if(landOK(cx+1,cy+1)){o[(cy+1)*g+cx+1]=OBN.campfire;k[(cy+1)*g+cx+1]=1}}
 const pts=[[sx,sy]].concat(VIL),done=[0];const link=(a,b2)=>{const n=Math.max(2,Math.hypot(b2[0]-a[0],b2[1]-a[1])*1.2|0);let ox=0;for(let s=0;s<=n;s++){const t=s/n,wob=Math.sin(t*9+a[0])*1.6*Math.sin(t*3.14);let x=Math.round(a[0]+(b2[0]-a[0])*t+wob),y=Math.round(a[1]+(b2[1]-a[1])*t+wob*.6);
   for(const d of[[0,0],[1,0],[0,1]]){const xx=x+d[0],yy=y+d[1];if(xx<1||yy<1||xx>=g-1||yy>=g-1)continue;const i=yy*g+xx;if((b[i]==3||b[i]==4||b[i]==2)&&!(o[i]&&OB[o[i]] in BIGS)&&!(k[i]&&!o[i])){PATH[i]=1;if(o[i]&&OB[o[i]]!='campfire'&&OB[o[i]]!='well'){o[i]=0;k[i]=0}}}}};
 const used=new Set([0]);while(used.size<pts.length){let bd=1e9,bi=-1,bj=-1;used.forEach(i=>{for(let j=0;j<pts.length;j++)if(!used.has(j)){const d=Math.hypot(pts[i][0]-pts[j][0],pts[i][1]-pts[j][1]);if(d<bd){bd=d;bi=i;bj=j}}});if(bj<0)break;link(pts[bi],pts[bj]);used.add(bj)}
 for(let i=0;i<60;i++){const cx=14+(hash2(i,1,1401)*372|0),cy=14+(hash2(i,2,1401)*372|0);if(b[cy*g+cx]!=4||Math.hypot(cx-sx,cy-sy)<12)continue;const n=5+(hash2(i,3,1401)*5|0);for(let j=0;j<n;j++){const x=cx+Math.round((hash2(i,j,1402)-.5)*9),y=cy+Math.round((hash2(i,j,1403)-.5)*9);if(b[y*g+x]==4&&!PATH[y*g+x]&&!o[y*g+x]||(b[y*g+x]==4&&OB[o[y*g+x]]&&!(OB[o[y*g+x]] in BIGS)&&!PATH[y*g+x])){o[y*g+x]=OBN.oak;k[y*g+x]=1}}}
 for(let i=0;i<30;i++){const cx=14+(hash2(i,1,1501)*372|0),cy=14+(hash2(i,2,1501)*372|0);if(R.zone[cy*g+cx]<1||!landOK(cx,cy)||PATH[cy*g+cx]||Math.hypot(cx-sx,cy-sy)<20)continue;clr(cx,cy,3);if(big('tower',cx,cy,2)){[[-3,1],[3,1],[-2,3],[3,-2]].forEach((d,j)=>{const x=cx+d[0],y=cy+d[1];if(landOK(x,y)){o[y*g+x]=j%2?OBN.boulder:OBN.ruin;k[y*g+x]=1}});if(landOK(cx+1,cy+3)){o[(cy+3)*g+cx+1]=OBN.chestp;k[(cy+3)*g+cx+1]=1}}}})();
const EDG={};
function edgeTex(nb,side){const key=nb*4+side;if(EDG[key])return EDG[key];const c=document.createElement('canvas');c.width=c.height=TS;const q=c.getContext('2d');q.fillStyle=BC[nb][0];
 for(let a=0;a<TS;a++)for(let d=0;d<4;d++){const lim=d==0?1:d==1?.66:d==2?.4:.18;if(hash2(a*7+nb,d*13+side,77)<lim&&((a+d)&1)==0){const px=side==0?d:side==1?TS-1-d:a,py=side==2?d:side==3?TS-1-d:a;q.fillRect(px,py,1,1)}}return EDG[key]=c}
const dt13=drawTile;
drawTile=function(tx,ty,i,list){dt13(tx,ty,i,list);if(world!==R)return;const b=bio[i],x=tx*TS,y=ty*TS;
 if(b>=2&&b<=6&&!PATH[i]){const nb=[tx>0?bio[i-1]:b,tx<GW-1?bio[i+1]:b,ty>0?bio[i-GW]:b,ty<GW-1?bio[i+GW]:b];for(let s=0;s<4;s++){const n=nb[s];if(n!=b&&n>=2&&n<=6&&(n<b||(n==b+0)))ctx.drawImage(edgeTex(n,s),x,y)}}
 if(PATH[i]){const h=hash2(tx,ty,55);ctx.fillStyle='#9a7a48';ctx.fillRect(x,y,TS,TS);ctx.fillStyle='#b08c58';for(let q=0;q<7;q++)ctx.fillRect(x+((h*131+q*37)%15|0),y+((h*71+q*53)%15|0),2,1);ctx.fillStyle='#7a5c34';for(let q=0;q<5;q++)ctx.fillRect(x+((h*91+q*29)%15|0),y+((h*53+q*41)%15|0),1,1);
  const E=[[tx>0&&!PATH[i-1],x,y,1,TS],[tx<GW-1&&!PATH[i+1],x+TS-1,y,1,TS],[ty>0&&!PATH[i-GW],x,y,TS,1],[ty<GW-1&&!PATH[i+GW],x,y+TS-1,TS,1]];ctx.fillStyle='rgba(60,90,30,.55)';E.forEach(e=>{if(e[0])ctx.fillRect(e[1],e[2],e[3],e[4])});
  ctx.fillStyle='#5aa844';E.forEach((e,s)=>{if(e[0]&&hash2(tx,ty,s+9)<.6){const px=s==0?x:s==1?x+TS-2:x+((h*17)%12|0),py=s==2?y:s==3?y+TS-2:y+((h*13)%12|0);ctx.fillRect(px,py,2,2)}});
  if(obs[i])list.push({ob:OB[obs[i]],x:x+8,y:y+10})}};
const hud13=hud;
hud=function(){if(mode=='realm'){const ph=(T/240)%1;let a=0,col='8,16,70';if(ph>.5&&ph<=.6){a=(ph-.5)*10*.3;col='70,30,60'}else if(ph>.6&&ph<=.9)a=.3;else if(ph>.9){a=(1-ph)*10*.3;col='70,30,60'}
  if(a>0){ctx.fillStyle='rgba('+col+','+a.toFixed(3)+')';ctx.fillRect(0,0,W,H)}
  if(ph>.58&&ph<.92){const fa=Math.min(1,(ph-.58)*30,(.92-ph)*30);for(let i=0;i<30;i++){const bx=(i*173)%512,by=(i*91)%384;let wx=P.x+(((bx-P.x)%512+768)%512-256)+Math.sin(T*.8+i)*10,wy=P.y+(((by-P.y)%384+576)%384-192)+Math.cos(T*.7+i*1.7)*8;const bb=bioAt(wx,wy);if(bb!=3&&bb!=4)continue;const sx=W/2+(wx-P.x)*Z,sy=H/2+(wy-P.y)*Z;if(sx<0||sy<0||sx>W||sy>H)continue;const tw=.4+.6*Math.abs(Math.sin(T*2+i*3));
   ctx.fillStyle='rgba(220,255,120,'+(.16*tw*fa)+')';ctx.beginPath();ctx.arc(sx,sy,6,0,7);ctx.fill();ctx.fillStyle='rgba(240,255,170,'+(tw*fa)+')';ctx.fillRect(sx-1,sy-1,2,2)}}}
 hud13()};
