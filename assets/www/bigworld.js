// bigworld.js v17: a 2560x2560 Mythlands (bigger than the 2048x2048 RotMG realm), generated in the background; new biomes, rivers, monsters, shrines, bandit camps, quests
const BG=2560,BW={ready:false,pct:0,run:false};
BC[14]=['#e8f0f8','#dfe9f4','#f2f6fb'];BC[15]=['#3a2a2a','#442e2e','#322424'];BC[16]=['#3a5a3a','#35553a','#40623f'];
const CAMPS=[];
function repinBig(){for(const n in BIGS){if(!SP[n]){SP[n]=BIGS[n];const f=document.createElement('canvas');f.width=BIGS[n].width;f.height=BIGS[n].height;const q=f.getContext('2d');q.drawImage(BIGS[n],0,0);q.globalCompositeOperation='source-atop';q.fillStyle='#fff';q.fillRect(0,0,f.width,f.height);FL[n]=f}}}
repinBig();
function mkSh(c,c2){return cv2(18,26,(g)=>{R2(g,4,22,10,4,'#6a6670');R2(g,6,6,6,17,'#8a8694');R2(g,6,6,2,17,'#a8a4b4');R2(g,10,6,2,17,'#6a6674');R2(g,5,4,8,3,'#a8a4b4');CI(g,9,13,3,c);CI(g,9,13,1.5,'#ffffff');R2(g,7,17,4,1,c2);R2(g,7,9,4,1,c2)})}
const NEWS={shrine_m:mkSh('#ff4a3a','#ff9a8a'),shrine_s:mkSh('#4aaaff','#9ad0ff'),shrine_v:mkSh('#4aff7a','#9affb0'),tent:cv2(32,22,(g)=>{for(let y=0;y<14;y++){const h=14-y;R2(g,16-h,y+2,h*2,1,(y%4)?'#c8503a':'#a83a2a')}R2(g,10,12,12,8,'#8a2a1e');R2(g,13,13,6,7,'#2a1410');R2(g,15,0,2,3,'#6a4a2a');R2(g,17,0,5,3,'#e8c040');R2(g,2,20,28,2,'#5a3a1a')})};
for(const n in NEWS){OBN[n]=OB.length;OB.push(n);SP[n]=NEWS[n];const f=document.createElement('canvas');f.width=NEWS[n].width;f.height=NEWS[n].height;const q=f.getContext('2d');q.drawImage(NEWS[n],0,0);q.globalCompositeOperation='source-atop';q.fillStyle='#fff';q.fillRect(0,0,f.width,f.height);FL[n]=f;PROPSET.add(n)}
BIGS.tent=NEWS.tent;OFS.tent=[8,-4];BSH.tent=16;OFS.shrine_m=OFS.shrine_s=OFS.shrine_v=[0,-6];BSH.shrine_m=BSH.shrine_s=BSH.shrine_v=9;
const ENX=[
{id:'frostwolf',n:'Frost Wolf',hp:150,spd:68,dmg:20,xp:42,mvt:'charge',atk:'none',t:2,r:7,lc:.1,k:1.1,pk:[2,4]},
{id:'yeti',n:'Yeti',hp:560,spd:36,dmg:26,xp:95,mvt:'keep',atk:'big',t:3,r:9,lc:.25,k:1.5,pk:[1,1]},
{id:'frostwisp',n:'Frost Wisp',hp:170,spd:52,dmg:18,xp:48,mvt:'orbit',atk:'ring',t:2,r:6,lc:.12,k:1,fl:1,pk:[1,2]},
{id:'ashhound',n:'Ash Hound',hp:210,spd:62,dmg:24,xp:58,mvt:'charge',atk:'none',t:3,r:7,lc:.14,k:1.1,pk:[2,3]},
{id:'magmagolem',n:'Magma Golem',hp:760,spd:24,dmg:32,xp:130,mvt:'keep',atk:'ring2',t:3,r:9,lc:.3,k:1.6,pk:[1,1]},
{id:'cinderbat',n:'Cinder Bat',hp:130,spd:84,dmg:20,xp:46,mvt:'orbit',atk:'aim',t:2,r:6,lc:.1,k:1,fl:1,pk:[2,4]},
{id:'bogwitch',n:'Bog Witch',hp:280,spd:36,dmg:22,xp:70,mvt:'keep',atk:'shoot3',t:2,r:7,lc:.16,k:1.2,pk:[1,2]},
{id:'mirelurker',n:'Mire Lurker',hp:340,spd:58,dmg:26,xp:66,mvt:'charge',atk:'none',t:2,r:8,lc:.14,k:1.2,pk:[1,2]},
{id:'wisp',n:'Marsh Wisp',hp:100,spd:62,dmg:18,xp:42,mvt:'orbit',atk:'spiral',t:2,r:6,lc:.1,k:1,fl:1,pk:[1,2]},
{id:'banditchief',n:'Bandit Chief',hp:1300,spd:46,dmg:30,xp:260,mvt:'keep',atk:'burst',t:3,r:10,lc:.9,k:1.5,pk:[1,1]}];
EN.push(...ENX);
bs(24,16,(g)=>{R2(g,4,5,14,7,'#dfe9f4');R2(g,16,2,7,6,'#dfe9f4');R2(g,21,3,3,3,'#9ac8ff');R2(g,22,4,1,1,'#ff4040');R2(g,5,11,3,5,'#c8d8ea');R2(g,13,11,3,5,'#c8d8ea');R2(g,1,4,5,2,'#dfe9f4');R2(g,17,0,2,3,'#dfe9f4');R2(g,20,0,2,3,'#dfe9f4')},'frostwolf',['#dfe9f4','#9ac8ff']);
bs(28,32,(g)=>{R2(g,6,8,16,18,'#eef4fb');R2(g,2,10,6,14,'#dfe9f4');R2(g,20,10,6,14,'#dfe9f4');R2(g,9,0,10,10,'#eef4fb');R2(g,11,3,6,5,'#6a9ad8');R2(g,12,4,1,2,'#fff');R2(g,15,4,1,2,'#fff');R2(g,12,7,4,1,'#2a2a3a');R2(g,7,26,5,6,'#c8d8ea');R2(g,16,26,5,6,'#c8d8ea');R2(g,4,22,4,4,'#eef4fb');R2(g,20,22,4,4,'#eef4fb')},'yeti',['#eef4fb','#6a9ad8']);
bs(14,16,(g)=>{CI(g,7,8,5,'#aee8ff');CI(g,7,8,3,'#ffffff');R2(g,6,0,2,4,'#7ad0ff');R2(g,0,7,4,2,'#7ad0ff');R2(g,10,7,4,2,'#7ad0ff');R2(g,6,12,2,4,'#7ad0ff')},'frostwisp',['#aee8ff','#ffffff']);
bs(24,16,(g)=>{R2(g,4,5,14,7,'#3a2a2a');R2(g,16,2,7,6,'#4a3434');R2(g,21,3,3,3,'#ff7a20');R2(g,22,4,1,1,'#ffe060');R2(g,5,11,3,5,'#2a1c1c');R2(g,13,11,3,5,'#2a1c1c');R2(g,1,4,5,2,'#3a2a2a');for(let i=0;i<5;i++)R2(g,6+i*2,6+(i%2),1,3,'#ff7a20')},'ashhound',['#3a2a2a','#ff7a20']);
bs(30,32,(g)=>{R2(g,6,6,18,20,'#4a3a3a');R2(g,2,8,6,16,'#3a2c2c');R2(g,22,8,6,16,'#3a2c2c');R2(g,9,0,12,9,'#5a4444');R2(g,11,3,3,2,'#ffb040');R2(g,16,3,3,2,'#ffb040');R2(g,8,12,2,12,'#ff7a20');R2(g,14,10,2,14,'#ff9a30');R2(g,19,12,2,10,'#ff7a20');R2(g,7,26,6,6,'#2a1c1c');R2(g,17,26,6,6,'#2a1c1c')},'magmagolem',['#4a3a3a','#ff7a20']);
bs(24,14,(g)=>{R2(g,9,4,6,7,'#3a2a2a');R2(g,10,1,4,4,'#4a3434');R2(g,11,2,1,1,'#ff7a20');R2(g,13,2,1,1,'#ff7a20');for(let i=0;i<8;i++){R2(g,8-i,3+(i>>1),1,5-(i>>2),i%2?'#6a3a2a':'#ff7a20');R2(g,15+i,3+(i>>1),1,5-(i>>2),i%2?'#6a3a2a':'#ff7a20')}},'cinderbat',['#3a2a2a','#ff7a20']);
bs(20,26,(g)=>{for(let y=0;y<4;y++)R2(g,6-y,2+y*0+0,8+y*2,1,'#2a3a2a');R2(g,4,4,12,2,'#2a3a2a');R2(g,8,0,4,4,'#2a3a2a');R2(g,6,6,8,6,'#7aa86a');R2(g,8,8,1,1,'#ffe060');R2(g,11,8,1,1,'#ffe060');for(let y=12;y<24;y++){const h=3+(y-12)*.35;R2(g,Math.round(10-h),y,Math.round(h*2),1,'#3a5a3a')}R2(g,15,8,2,16,'#6a4a2a');CI(g,16,6,2,'#7aff9a')},'bogwitch',['#3a5a3a','#7aff9a']);
bs(26,14,(g)=>{R2(g,4,4,16,7,'#4a5a2a');R2(g,18,3,7,6,'#5a6a32');R2(g,22,4,1,1,'#ffe060');R2(g,24,6,2,1,'#2a2a1a');R2(g,5,10,3,4,'#3a4a1e');R2(g,13,10,3,4,'#3a4a1e');for(let i=0;i<5;i++)R2(g,6+i*3,2,2,3,'#6a7a3a');R2(g,0,6,5,3,'#4a5a2a')},'mirelurker',['#4a5a2a','#ffe060']);
bs(14,18,(g)=>{for(let y=0;y<14;y++){const h=Math.max(0,5-Math.abs(y-8)*.7);R2(g,Math.round(7-h),y,Math.round(h*2),1,y<8?'#7affea':'#3ac0a0')}CI(g,7,9,3,'#e8fffa');R2(g,6,16,2,2,'#7affea')},'wisp',['#7affea','#e8fffa']);
bs(28,34,(g)=>{R2(g,8,12,12,16,'#7a3a2a');R2(g,4,14,6,12,'#5a2a1e');R2(g,18,14,6,12,'#5a2a1e');R2(g,10,2,8,9,'#d8a878');R2(g,8,0,12,4,'#2a1a14');R2(g,11,5,2,2,'#222');R2(g,15,5,2,2,'#222');R2(g,11,9,6,1,'#5a2a1e');R2(g,8,28,5,6,'#3a2418');R2(g,15,28,5,6,'#3a2418');R2(g,22,12,2,16,'#c8c8d4');R2(g,21,10,4,3,'#e8c040');R2(g,10,16,8,2,'#e8c040')},'banditchief',['#7a3a2a','#e8c040']);
const BMON={14:['frostwolf','frostwolf','yeti','frostwisp'],15:['ashhound','ashhound','magmagolem','cinderbat'],16:['bogwitch','mirelurker','wisp','mirelurker']};
for(let i=0;i<=16;i++)if(MCOL[i]===undefined)MCOL[i]='#555';MCOL[14]='#f0f6fc';MCOL[15]='#5a3a3a';MCOL[16]='#4a6a4a';
QS.push({id:'qfz',t:'Slay 25 frost beasts',s:'kfrost',g:25,fame:60,gold:6},{id:'qas',t:'Slay 25 ash creatures',s:'kash',g:25,fame:80,gold:8},{id:'qmr',t:'Slay 25 mire dwellers',s:'kmire',g:25,fame:70,gold:7},{id:'qcm',t:'Break 3 bandit camps',s:'kcamp',g:3,fame:120,gold:12},{id:'qsh',t:'Use 10 shrines',s:'kshr',g:10,fame:90,gold:9});
['kfrost','kash','kmire','kcamp','kshr'].forEach(k=>{save.st[k]=save.st[k]||0});
const KQ={frostwolf:'kfrost',yeti:'kfrost',frostwisp:'kfrost',ashhound:'kash',magmagolem:'kash',cinderbat:'kash',bogwitch:'kmire',mirelurker:'kmire',wisp:'kmire'};
const hu19=hurt;
hurt=function(e,d){const was=e.dead;hu19(e,d);if(!was&&e.dead){if(KQ[e.id])save.st[KQ[e.id]]++;if(e.id=='banditchief'){save.st.kcamp++;note('BANDIT CAMP BROKEN')}}};
const spw19=spawn;
spawn=function(){if(mode=='realm'&&Math.random()<.55){const a=Math.random()*6.283,r=200+Math.random()*100,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(x>20&&y>20&&x<WS-20&&y<WS-20){const L=BMON[bioAt(x,y)];if(L){const pid=L[Math.random()*L.length|0],t=EN.find(q=>q.id==pid),n=t.pk[0]+(Math.random()*(t.pk[1]-t.pk[0]+1)|0);for(let i=0;i<n;i++){const px=x+Math.random()*36-18,py=y+Math.random()*36-18;if(t.fl?!solid(px,py)||bioAt(px,py)<2:canMove(px,py,5))add(t,px,py)}return}}}spw19()};
function* genBig(g){const c=g/2,N=g*g,bio=new Uint8Array(N),obs=new Uint8Array(N),zone=new Uint8Array(N),blk=new Uint8Array(N);
 const mk=(S,sc,sd,ox,oy)=>({S,cn:Math.ceil(g/S)+2,sc,sd,ox,oy,a:null});const SN=mk(6,40,7,0,0),SM=mk(6,16,10,40,0),SR=mk(6,22,16,0,80),ST=mk(20,90,41,0,200),SW=mk(20,70,52,300,0),SV=mk(14,75,31,0,0);
 for(const s of [SN,SM,SR,ST,SW,SV]){s.a=new Float32Array(s.cn*s.cn);for(let iy=0;iy<s.cn;iy++){for(let ix=0;ix<s.cn;ix++)s.a[iy*s.cn+ix]=fbm(ix*s.S/s.sc+s.ox,iy*s.S/s.sc+s.oy,s.sd);if(iy%12==0){BW.pct=Math.round(iy/s.cn*8);yield}}}
 const smp=(s,x,y)=>{const fx=x/s.S,fy=y/s.S,ix=fx|0,iy=fy|0,tx=fx-ix,ty=fy-iy,i=iy*s.cn+ix,a=s.a;return a[i]*(1-tx)*(1-ty)+a[i+1]*tx*(1-ty)+a[i+s.cn]*(1-tx)*ty+a[i+s.cn+1]*tx*ty};
 for(let y=0;y<g;y++){for(let x=0;x<g;x++){const i=y*g+x,d=Math.hypot(x-c,y-c)/c,n=smp(SN,x,y),m=smp(SM,x,y),r=smp(SR,x,y),e=n*.5+(1-d)*.75,dw=d+(n-.5)*.12;
   let b=e<.3?0:e<.38?1:e<.45?2:dw<.17?6:(r>.64&&dw>.22)?5:m>.52?4:3;const z=(b==6||dw<.17)?3:dw<.4?2:dw<.65?1:0;
   if(b>=3&&b<=4&&dw>.27&&Math.abs(smp(SV,x,y)-.5)<.011)b=1;
   if((b==3||b==4)&&z>=1){const t=smp(ST,x,y),w=smp(SW,x,y);if(t<.4)b=14;else if(t>.57&&z>=2)b=15;else if(w>.6&&t>.42&&t<.58)b=16}
   bio[i]=b;zone[i]=z;const h=hash2(x,y,99);let o=0;
   if(b==4){if(h<.3)o=h<.12?2:1}else if(b==3){if(h<.05)o=h<.03?1:3}else if(b==6){if(h<.07)o=4}else if(b==2){if(h<.008)o=3}
   else if(b==14){if(h<.1)o=2;else if(h<.13)o=3;else if(h<.14)o=4}else if(b==15){if(h<.06)o=3;else if(h<.09)o=OBN.deadtree;else if(h<.11)o=4}else if(b==16){if(h<.04)o=OBN.mush;else if(h<.08)o=OBN.bush;else if(h<.11)o=OBN.deadtree}
   obs[i]=o;blk[i]=(b==0||b==5||(o&&!NOBLOCK.has(o)))?1:0}
  if(y%10==0){BW.pct=8+Math.round(y/g*40);yield}}
 const R0={SX:c*TS+8,SY:c*TS+8};for(let y=g-2;y>c;y--){const i=y*g+(c|0);if(bio[i]>=2&&bio[i]!=5&&bio[i]<14){R0.SX=c*TS+8;R0.SY=y*TS+8;break}}
 const sx=R0.SX/TS|0,sy=R0.SY/TS|0;for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const i=(sy+dy)*g+sx+dx;if(i>=0&&i<N){obs[i]=0;blk[i]=bio[i]==0||bio[i]==5?1:0}}
 const put=(i,id)=>{obs[i]=id;blk[i]=NOBLOCK.has(id)?0:1};
 for(let y=0;y<g;y++){for(let x=0;x<g;x++){const i=y*g+x;if(obs[i])continue;if(Math.abs(x-sx)<=5&&Math.abs(y-sy)<=5)continue;const bb=bio[i];if(bb<2||bb==5)continue;const h=hash2(x,y,321),z=zone[i];let id=0;
   if(bb==3){if(h<.03)id=OBN.bush;else if(h<.036&&z>=1)id=OBN.ruin;else if(h<.05&&z==2)id=OBN.deadtree;else if(h<.11)id=OBN.flowers}
   else if(bb==4){if(h<.03)id=OBN.mush;else if(h<.06)id=OBN.bush}else if(bb==2){if(h<.012)id=OBN.palm}else if(bb==6){if(h<.008)id=OBN.obelisk}
   else if(bb==14){if(h<.01)id=OBN.boulder}else if(bb==15){if(h<.012)id=OBN.boulder}
   if(id)put(i,id)}
  if(y%16==0){BW.pct=48+Math.round(y/g*12);yield}}
 for(let y=0;y<g;y++){for(let x=0;x<g;x++){const i=y*g+x;if(obs[i])continue;if(Math.abs(x-sx)<=5&&Math.abs(y-sy)<=5)continue;const bb=bio[i];if(bb<2||bb==5)continue;const h=hash2(x,y,777),z=zone[i];let id=0;
   if(bb==3){if(h<.004)id=OBN.stump;else if(h<.007)id=OBN.boulder;else if(h<.0085&&z>=1)id=OBN.tombstone;else if(h<.0095)id=OBN.signpost}
   else if(bb==4){if(h<.004)id=OBN.stump;else if(h<.006)id=OBN.campfire}else if(bb==2){if(h<.004)id=OBN.boulder}else if(bb==6){if(h<.006)id=OBN.statue;else if(h<.008)id=OBN.tomb2}
   if(id)put(i,id)}
  if(y%16==0){BW.pct=60+Math.round(y/g*12);yield}}
 const landOK=(x,y)=>x>3&&y>3&&x<g-4&&y<g-4&&(bio[y*g+x]==3||bio[y*g+x]==4||bio[y*g+x]==2),free=(x,y)=>x>1&&y>1&&x<g-2&&y<g-2&&!obs[y*g+x]&&(bio[y*g+x]==3||bio[y*g+x]==4||bio[y*g+x]==2),pp=(x,y,n)=>{if(free(x,y))put(y*g+x,OBN[n])};
 const AR=g*g/160000,PAT=new Uint8Array(N),VL=[],CP=[];
 for(let i=0,NS=Math.round(70*AR);i<NS;i++){const cx=20+(hash2(i,1,901)*(g-40)|0),cy=20+(hash2(i,2,901)*(g-40)|0);if(Math.hypot(cx-sx,cy-sy)<14||!free(cx,cy))continue;const t=hash2(i,3,901);
  if(t<.3){pp(cx,cy,'campfire');pp(cx-2,cy,'stump');pp(cx+2,cy+1,'stump');pp(cx,cy+2,'p_crate');pp(cx+3,cy-2,'signpost')}
  else if(t<.55){for(let j=0;j<7;j++)pp(cx-2+(j%3)*2,cy-2+((j/3)|0)*2,'tombstone');pp(cx+4,cy-3,'deadtree')}
  else if(t<.8){for(let j=0;j<8;j++){const a=j/8*6.283;pp(cx+Math.round(Math.cos(a)*3),cy+Math.round(Math.sin(a)*3),j%2?'boulder':'ruin')}pp(cx,cy,'chestp')}
  else{for(let j=0;j<6;j++){const a=j/6*6.283;pp(cx+Math.round(Math.cos(a)*2),cy+Math.round(Math.sin(a)*2),'statue')}pp(cx,cy,'campfire')}
  if(i%400==0){BW.pct=72+Math.round(i/NS*4);yield}}
 const clr=(cx,cy,r)=>{for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(x>0&&y>0&&x<g-1&&y<g-1){obs[y*g+x]=0;blk[y*g+x]=(bio[y*g+x]==0||bio[y*g+x]==5)?1:0}};
 const big=(id,tx,ty,fw)=>{for(let i=0;i<fw;i++){if(!landOK(tx+i,ty)||obs[ty*g+tx+i]&&(OB[obs[ty*g+tx+i]] in BIGS))return false}for(let i=0;i<fw;i++){obs[ty*g+tx+i]=0;blk[ty*g+tx+i]=1}obs[ty*g+tx]=OBN[id];return true};
 const NV=Math.min(160,Math.round(16*AR));
 for(let i=0;i<NV*8&&VL.length<NV;i++){const cx=24+(hash2(i,1,1301)*(g-48)|0),cy=24+(hash2(i,2,1301)*(g-48)|0);if(Math.hypot(cx-sx,cy-sy)<18||!landOK(cx,cy)||zone[cy*g+cx]>1)continue;if(VL.some(v=>Math.hypot(v[0]-cx,v[1]-cy)<40))continue;
  let okc=0;for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++)if(landOK(cx+dx,cy+dy))okc++;if(okc<70)continue;
  clr(cx,cy,6);VL.push([cx,cy]);const hs=[[-4,-2],[2,-3],[-4,3],[3,3],[0,-5]],n=3+(hash2(i,3,1301)*3|0);for(let j=0;j<n;j++)big('hut',cx+hs[j][0],cy+hs[j][1],2);
  big('well',cx,cy,1);if(landOK(cx+1,cy+1))put((cy+1)*g+cx+1,OBN.campfire);if(i%100==0)yield}
 BW.pct=78;yield;
 const pts=[[sx,sy]].concat(VL),used=new Set([0]),link=(a,b2)=>{const n=Math.max(2,Math.hypot(b2[0]-a[0],b2[1]-a[1])*1.2|0);for(let s=0;s<=n;s++){const t=s/n,wob=Math.sin(t*9+a[0])*1.6*Math.sin(t*3.14),x=Math.round(a[0]+(b2[0]-a[0])*t+wob),y=Math.round(a[1]+(b2[1]-a[1])*t+wob*.6);
   for(const d of[[0,0],[1,0],[0,1]]){const xx=x+d[0],yy=y+d[1];if(xx<1||yy<1||xx>=g-1||yy>=g-1)continue;const i=yy*g+xx;if((bio[i]==3||bio[i]==4||bio[i]==2)&&!(obs[i]&&(OB[obs[i]] in BIGS))&&!(blk[i]&&!obs[i])){PAT[i]=1;if(obs[i]&&OB[obs[i]]!='campfire'&&OB[obs[i]]!='well'){obs[i]=0;blk[i]=0}}}}};
 while(used.size<pts.length){let bd=1e9,bi=-1,bj=-1;used.forEach(i=>{for(let j=0;j<pts.length;j++)if(!used.has(j)){const d=Math.hypot(pts[i][0]-pts[j][0],pts[i][1]-pts[j][1]);if(d<bd){bd=d;bi=i;bj=j}}});if(bj<0)break;link(pts[bi],pts[bj]);used.add(bj);if(used.size%6==0)yield}
 BW.pct=84;yield;
 for(let i=0,NO=Math.round(120*AR);i<NO;i++){const cx=14+(hash2(i,1,1401)*(g-28)|0),cy=14+(hash2(i,2,1401)*(g-28)|0);if(bio[cy*g+cx]!=4||Math.hypot(cx-sx,cy-sy)<12)continue;const n=5+(hash2(i,3,1401)*5|0);for(let j=0;j<n;j++){const x=cx+Math.round((hash2(i,j,1402)-.5)*9),y=cy+Math.round((hash2(i,j,1403)-.5)*9),q=y*g+x;if(bio[q]==4&&!PAT[q]&&(!obs[q]||!(OB[obs[q]] in BIGS)))put(q,OBN.oak)}if(i%800==0)yield}
 for(let i=0,NT=Math.round(90*AR);i<NT;i++){const cx=14+(hash2(i,1,1501)*(g-28)|0),cy=14+(hash2(i,2,1501)*(g-28)|0);if(zone[cy*g+cx]<1||!landOK(cx,cy)||PAT[cy*g+cx]||Math.hypot(cx-sx,cy-sy)<20)continue;clr(cx,cy,3);if(big('tower',cx,cy,2)){[[-3,1],[3,1],[-2,3],[3,-2]].forEach((d,j)=>{const x=cx+d[0],y=cy+d[1];if(landOK(x,y))put(y*g+x,j%2?OBN.boulder:OBN.ruin)});if(landOK(cx+1,cy+3))put((cy+3)*g+cx+1,OBN.chestp)}if(i%800==0)yield}
 BW.pct=92;yield;
 const SHN=['shrine_m','shrine_s','shrine_v'];
 for(let i=0,NSH=Math.round(160*AR);i<NSH;i++){const cx=14+(hash2(i,1,1601)*(g-28)|0),cy=14+(hash2(i,2,1601)*(g-28)|0);if(!free(cx,cy)||PAT[cy*g+cx]||Math.hypot(cx-sx,cy-sy)<14)continue;put(cy*g+cx,OBN[SHN[hash2(i,3,1601)*3|0]]);if(i%1500==0)yield}
 for(let i=0,NC=Math.round(60*AR);i<NC;i++){const cx=30+(hash2(i,1,1701)*(g-60)|0),cy=30+(hash2(i,2,1701)*(g-60)|0);if(zone[cy*g+cx]<1||!landOK(cx,cy)||Math.hypot(cx-sx,cy-sy)<40||CP.some(p=>Math.hypot(p[0]-cx,p[1]-cy)<30))continue;
  clr(cx,cy,4);[[-3,-1],[2,-2],[0,2]].forEach(o=>big('tent',cx+o[0],cy+o[1],2));put(cy*g+cx,OBN.campfire);put((cy+1)*g+cx+2,OBN.p_crate);put((cy-1)*g+cx-1,OBN.chestp);CP.push([cx,cy]);if(i%500==0)yield}
 BW.pct=98;yield;
 return{g,bio,obs,zone,blk,SX:R0.SX,SY:R0.SY,PAT,VL,CP}}
let BWG=null;
function pump(){const t0=performance.now();try{while(performance.now()-t0<9){const r=BWG.next();if(r.done){fin(r.value);return}}}catch(e){BW.err=String(e&&e.stack||e);console.log(BW.err);return}setTimeout(pump,0)}
function fin(w){R.GW=w.g;R.bio=w.bio;R.obs=w.obs;R.zone=w.zone;R.blk=w.blk;R.SX=w.SX;R.SY=w.SY;PATH=w.PAT;VIL.length=0;w.VL.forEach(v=>VIL.push(v));CAMPS.length=0;w.CP.forEach(p=>CAMPS.push({x:p[0]*TS+8,y:p[1]*TS+8,done:0}));R.mm=null;BW.ready=true;BW.pct=100}
function startBig(){if(BW.run)return;BW.run=true;BWG=genBig(BG);setTimeout(pump,50)}
genHeroes=function(){const picks=HERO.slice().sort(()=>Math.random()-.5);while(picks.length<12)picks.push(HERO[Math.random()*HERO.length|0]);const used=[];RM.hn=0;RM.hd=0;
 picks.forEach(H=>{for(let t=0;t<6000;t++){const tx=20+(Math.random()*(GW-40)|0),ty=20+(Math.random()*(GW-40)|0),x=tx*TS+8,y=ty*TS+8,b=bio[ty*GW+tx];
  if(b<3||b==5)continue;if(z5(x,y)<H.z0)continue;if(Math.hypot(x-R.SX,y-R.SY)<1400)continue;if(used.some(u=>Math.hypot(u.x-x,u.y-y)<900))continue;
  for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const i=(ty+dy)*GW+tx+dx;if(bio[i]>=2&&bio[i]!=5){obs[i]=0;blk[i]=0}}
  used.push({x,y});spawnHero(H,x,y);RM.hn++;return}})};
const er19=enterRealm;
enterRealm=function(){if(!BW.ready){note('The Mythlands are still being charted... '+BW.pct+'%');if(mode=='nexus')P.y+=30;return}er19()};
const dt19=drawTile;
const texN={};
function texNew(b,v){const k=b*4+v;if(texN[k])return texN[k];const c=document.createElement('canvas');c.width=c.height=TS;const q=c.getContext('2d');q.fillStyle=BC[b][v%3];q.fillRect(0,0,TS,TS);
 for(let i=0;i<22;i++){const x=hash2(i,k,5)*TS|0,y=hash2(i,k,6)*TS|0;q.fillStyle=b==14?(i%3?'#d0deee':'#ffffff'):b==15?(i%3?'#2a1c1c':'#5a3a30'):(i%3?'#2e4a2e':'#4a7048');q.fillRect(x,y,i%4==0?2:1,1)}
 if(b==15)for(let i=0;i<3;i++){q.fillStyle='#7a2a1a';const x=hash2(i,k,7)*12|0,y=hash2(i,k,8)*12|0;q.fillRect(x,y,3,1);q.fillRect(x+1,y+1,1,2)}
 if(b==16)for(let i=0;i<2;i++){q.fillStyle='#2a4a5a';q.fillRect(hash2(i,k,9)*10|0,hash2(i,k,10)*12|0,5,2)}
 return texN[k]=c}
drawTile=function(tx,ty,i,list){const b=bio[i];if(world===R&&b>=14){const x=tx*TS,y=ty*TS;ctx.drawImage(texNew(b,(hash2(tx,ty,1)*4)|0),x,y);
  const nb=[tx>0?bio[i-1]:b,tx<GW-1?bio[i+1]:b,ty>0?bio[i-GW]:b,ty<GW-1?bio[i+GW]:b];for(let s=0;s<4;s++){const n=nb[s];if(n!=b&&n>=2&&n<=6)ctx.drawImage(edgeTex(n,s),x,y)}
  if(b==14&&Math.sin(T*3+tx*2.1+ty*1.7)>.94){ctx.fillStyle='#fff';ctx.fillRect(x+(tx*5%12)+2,y+(ty*7%12)+2,2,2)}
  if(b==15&&Math.sin(T*5+tx*3.3+ty*2.7)>.95){ctx.fillStyle='#ff9a30';ctx.fillRect(x+(tx*5%12)+2,y+(ty*7%12)+2,2,2)}
  if(b==16&&Math.sin(T*2+tx*1.3+ty*2.1)>.96){ctx.fillStyle='rgba(180,255,200,.5)';ctx.fillRect(x+(tx*3%12)+2,y+(ty*7%12)+2,3,1)}
  if(obs[i])list.push({ob:OB[obs[i]],x:x+8,y:y+10});return}
 dt19(tx,ty,i,list);if(world===R&&b>=2&&b<=6&&!PATH[i]){const x=tx*TS,y=ty*TS,nb=[tx>0?bio[i-1]:b,tx<GW-1?bio[i+1]:b,ty>0?bio[i-GW]:b,ty<GW-1?bio[i+GW]:b];for(let s=0;s<4;s++)if(nb[s]>=14)ctx.drawImage(edgeTex(nb[s],s),x,y)}};
function mmFor(w){if(w.mm&&w.mm.gw==w.GW)return w.mm;const g=w.GW,cs=g>300?4:g>150?2:1,n=Math.ceil(g/cs),c=document.createElement('canvas');c.width=c.height=n;const q=c.getContext('2d'),im=q.createImageData(n,n),isR=(w===R),P2=isR?PATH:null;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const tx=Math.min(g-1,x*cs+(cs>>1)),ty=Math.min(g-1,y*cs+(cs>>1)),i=ty*g+tx,col=isR&&P2[i]?'#a88a58':MCOL[w.bio[i]]||'#555',v=parseInt(col.slice(1),16),o=(y*n+x)*4;im.data[o]=v>>16;im.data[o+1]=v>>8&255;im.data[o+2]=v&255;im.data[o+3]=255}
 q.putImageData(im,0,0);if(isR){VIL.forEach(v=>{q.fillStyle='#ffd23a';q.fillRect((v[0]/cs)|0,(v[1]/cs)|0,2,2)});CAMPS.forEach(p=>{q.fillStyle='#e04030';q.fillRect((p.x/TS/cs)|0,(p.y/TS/cs)|0,2,2)})}
 const f=document.createElement('canvas');f.width=f.height=n;const fq=f.getContext('2d');fq.fillStyle='#05040a';fq.fillRect(0,0,n,n);return w.mm={gw:g,cs,n,c,f,fq}}
let SHT19=0;const SHB={shrine_m:['MIGHT','dm'],shrine_s:['SWIFTNESS','sp'],shrine_v:['VIGOR','vg']};
const fr19=fire;
fire=function(){const n=pb.length;fr19();if(P.sh_dm>0)for(let i=n;i<pb.length;i++)pb[i].d*=1.25};
const up19=upd;
upd=function(dt){if(P&&scene=='play'&&mode=='realm'){
  for(const k of['sh_dm','sh_sp','sh_vg'])if(P[k]>0)P[k]-=dt;if(P.sh_vg>0)P.hp=Math.min(mhp(),P.hp+mhp()*.025*dt);
  if(P.sh_sp>0){let mx=(keys.d?1:0)-(keys.a?1:0)+P.mx,my=(keys.s?1:0)-(keys.w?1:0)+P.my;const l=Math.hypot(mx,my);if(l>.1){if(l>1){mx/=l;my/=l}const e=spdP()*.22*dt;mv(P,mx*e,my*e,4)}}
  if((SHT19-=dt)<=0){SHT19=.3;const tx0=P.x/TS|0,ty0=P.y/TS|0;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const tx=tx0+dx,ty=ty0+dy;if(tx<0||ty<0||tx>=GW||ty>=GW)continue;const i=ty*GW+tx,o=obs[i];if(!o)continue;const s=SHB[OB[o]];if(!s)continue;if(Math.hypot(tx*TS+8-P.x,ty*TS+8-P.y)>28)continue;
    obs[i]=0;blk[i]=0;const k='sh_'+s[1];P[k]=90;if(s[1]=='vg')P.hp=Math.min(mhp(),P.hp+40);save.st.kshr++;note('SHRINE OF '+s[0]+'! 90 seconds');sfx('rare');burst(tx*TS+8,ty*TS+8,'#ffffff',18,90,2)}}
  for(const cp of CAMPS){if(cp.done)continue;if(Math.abs(cp.x-P.x)<420&&Math.abs(cp.y-P.y)<420&&Math.hypot(cp.x-P.x,cp.y-P.y)<420){cp.done=1;const o=EN.find(q=>q.id=='orc'),ch=EN.find(q=>q.id=='banditchief');for(let i=0;i<6;i++)add(o,cp.x+Math.cos(i)*34,cp.y+Math.sin(i)*34);add(ch,cp.x,cp.y+8);note('BANDITS AMBUSH!')}}}
 up19(dt)};
const hud19=hud;
hud=function(){hud19();if(!BW.ready){txt('Charting the Mythlands... '+BW.pct+'%',8,H-8,9,'#a6f')}
 if(P&&mode=='realm'){let y=H-24;[['sh_dm','MIGHT','#ff8a7a'],['sh_sp','SWIFT','#9ad0ff'],['sh_vg','VIGOR','#9affb0']].forEach(a=>{if(P[a[0]]>0){txt(a[1]+' '+Math.ceil(P[a[0]])+'s',8,y,9,a[2]);y-=11}})}};
const menu19=menu;
menu=function(){menu19();if(!BW.ready){ctx.setTransform(1,0,0,1,0,0);txt('Charting the Mythlands... '+BW.pct+'%',8,H-8,10,'#a6f')}};
startBig();
