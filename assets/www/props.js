// props.js v11: props grounded in the map (contact shadows, ground patches, light), breakables, chests, campfires, signs, settlements, wall-mounted dungeon props
const PROPSET=new Set(OB.filter(n=>n&&n!='fountain'));
const sprB=spr,BRK={p_crate:30,p_urn:25,tomb2:50,p_coffin:45};
function ground(id,x,by,h,b){const sh=(w,hh,a)=>{ctx.fillStyle='rgba(10,12,6,'+a+')';ctx.beginPath();ctx.ellipse(x,by-1,w,hh,0,0,7);ctx.fill()},tuft=(n,c1,c2)=>{for(let i=0;i<n;i++){ctx.fillStyle=i&1?c1:c2;ctx.fillRect(x-9+((h*97+i*7.3)%18|0),by-2+((h*53+i*5.1)%3|0),1,2)}};
 switch(id){
 case'tree':case'pine':sh(11,4,.32);ctx.fillStyle='rgba(30,20,10,.5)';ctx.fillRect(x-7,by-2,3,2);ctx.fillRect(x+5,by-2,3,2);tuft(5,'#3a7a2c','#5aa844');break;
 case'bush':case'flowers':case'mush':sh(7,2.5,.25);tuft(4,'#3a7a2c','#5aa844');break;
 case'stump':sh(6,2.5,.3);ctx.fillStyle='rgba(60,40,20,.35)';ctx.fillRect(x-6,by-2,12,2);break;
 case'rock':case'boulder':case'crystal':sh(8,3,.35);ctx.fillStyle='#77737f';ctx.fillRect(x-9+(h*13|0),by-1,2,1);ctx.fillRect(x+6-(h*5|0),by,2,1);break;
 case'campfire':ctx.fillStyle='rgba(15,8,4,.55)';ctx.beginPath();ctx.ellipse(x,by-1,9,4,0,0,7);ctx.fill();
  ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(x,by-4,2,x,by-4,46),a=.17+.06*Math.sin(T*9+x);g.addColorStop(0,'rgba(255,150,50,'+a+')');g.addColorStop(1,'rgba(255,100,20,0)');ctx.fillStyle=g;ctx.fillRect(x-46,by-50,92,92);ctx.restore();break;
 case'torchst':ctx.save();ctx.globalCompositeOperation='lighter';const g2=ctx.createRadialGradient(x,by-8,2,x,by-8,40),a2=.15+.05*Math.sin(T*11+x);g2.addColorStop(0,'rgba(255,170,60,'+a2+')');g2.addColorStop(1,'rgba(255,120,30,0)');ctx.fillStyle=g2;ctx.fillRect(x-40,by-48,80,80);ctx.restore();sh(5,2,.3);break;
 case'tombstone':case'tomb2':case'statue':case'ruin':case'obelisk':sh(9,3,.35);ctx.fillStyle='rgba(60,40,25,.35)';ctx.fillRect(x-8,by-2,16,2);ctx.fillStyle='#3a7a2c';ctx.fillRect(x-8+(h*10|0),by-3,2,2);break;
 case'palm':sh(10,3,.28);ctx.fillStyle='rgba(228,212,154,.4)';ctx.beginPath();ctx.ellipse(x,by-1,12,4,0,0,7);ctx.fill();break;
 case'deadtree':sh(9,3,.3);ctx.fillStyle='rgba(30,20,12,.45)';ctx.fillRect(x-7,by-2,14,2);break;
 default:sh(8,3,.35)}}
function drawProp(id,x,y,k,flip,bob,flash){const c=S(id),h=hash2(x|0,y|0,5),hh=c.height*k,by=y+hh/2,tx=x/TS|0,ty=y/TS|0;
 ground(id,x,by,h,bio[Math.min(GW-1,Math.max(0,ty))*GW+Math.min(GW-1,Math.max(0,tx))]);
 let al=1;if(hh>18&&P&&Math.abs(P.x-x)<c.width*k*.5+4&&P.y<y+2&&P.y>y-hh*.6)al=.5;
 ctx.globalAlpha=al;sprB(id,x,y,k,flip,bob,flash);ctx.globalAlpha=1}
spr=function(id,x,y,k,flip,bob,flash,fr,dir,atk){if(PROPSET.has(id)&&!HEROW.has(id))return drawProp(id,x,y,k,flip,bob,flash);return sprB(id,x,y,k,flip,bob,flash,fr,dir,atk)};
drawWeapon=function(){if(P.shoot&&P.cd>.7/rateP()){const a=Math.atan2(P.ay,P.ax),gc=P.c.sh.col;ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=gc;ctx.beginPath();ctx.arc(P.x+Math.cos(a)*16,P.y-4+Math.sin(a)*16,3.5,0,7);ctx.fill();ctx.restore()}};
(function settlements(){const g=400,o=R.obs,k=R.blk,b=R.bio,sx=R.SX/TS|0,sy=R.SY/TS|0;
 const free=(x,y)=>x>1&&y>1&&x<g-2&&y<g-2&&!o[y*g+x]&&(b[y*g+x]==3||b[y*g+x]==4||b[y*g+x]==2),
 put=(x,y,n)=>{if(!free(x,y))return;o[y*g+x]=OBN[n];if(!NOBLOCK.has(OBN[n]))k[y*g+x]=1};
 for(let i=0;i<70;i++){const cx=20+(hash2(i,1,901)*360|0),cy=20+(hash2(i,2,901)*360|0);if(Math.hypot(cx-sx,cy-sy)<14||!free(cx,cy))continue;const t=hash2(i,3,901);
  if(t<.3){put(cx,cy,'campfire');put(cx-2,cy,'stump');put(cx+2,cy+1,'stump');put(cx,cy+2,'p_crate');put(cx+3,cy-2,'signpost')}
  else if(t<.55){for(let j=0;j<7;j++)put(cx-2+(j%3)*2,cy-2+((j/3)|0)*2,'tombstone');put(cx+4,cy-3,'deadtree')}
  else if(t<.8){for(let j=0;j<8;j++){const a=j/8*6.283;put(cx+Math.round(Math.cos(a)*3),cy+Math.round(Math.sin(a)*3),j%2?'boulder':'ruin')}put(cx,cy,'chestp')}
  else{for(let j=0;j<6;j++){const a=j/6*6.283;put(cx+Math.round(Math.cos(a)*2),cy+Math.round(Math.sin(a)*2),'statue')}put(cx,cy,'campfire')}}})();
const enD6=enterDungeon;
enterDungeon=function(kk){enD6(kk);if(mode!='dungeon')return;const g=world.g||GW,dA=world.dA;
 for(let ty=2;ty<g-2;ty++)for(let tx=2;tx<g-2;tx++){const i=ty*g+tx;if(bio[i]!=7||obs[i]||bio[i-g]!=8||bio[i-1]!=7||bio[i+1]!=7||bio[i+g]!=7||(dA&&dA[i]<9))continue;const h=hash2(tx,ty,444);
  if(h<.05){obs[i]=OBN.torchst;blk[i]=1}else if(h<.075)obs[i]=OBN.banner;else if(h<.1&&hash2(tx,ty,445)<.7){obs[i]=OBN.p_crate;blk[i]=1}}};
const TIPS=['Weak creatures wash ashore here.','Packs of beasts roam the lowlands.','The midlands grow dangerous.','Champions guard the highlands.','Only gods dwell in the godlands.'];
let pT=0;const SEEN=new Set();
function bdrop(cx,cy,nm){world.php&&delete world.php[(cy/TS|0)*GW+(cx/TS|0)];const g=3+(Math.random()*10|0);save.gold+=g;ft.push({x:cx,y:cy-6,s:'+'+g+'g',c:'#fd3',l:.8});if(Math.random()<.25)dr.push({x:cx-4,y:cy,t:'hp',l:40});if(Math.random()<.06)dr.push(mkBag(cx,cy,mode=='dungeon'?5:2,1));burst(cx,cy,(COL[nm]||['#aaa'])[0],10,70,2);sfx('hit')}
const up6=upd;
upd=function(dt){up6(dt);if(!P||scene!='play'||mode=='nexus')return;
 for(const b of pb){const tx=b.x/TS|0,ty=b.y/TS|0;if(tx<0||ty<0||tx>=GW||ty>=GW)continue;const i=ty*GW+tx,o=obs[i];if(!o)continue;const nm=OB[o];if(BRK[nm]&&!(b.pr&&b.pr[i])){(b.pr=b.pr||{})[i]=1;world.php=world.php||{};world.php[i]=(world.php[i]===undefined?BRK[nm]:world.php[i])-b.d;burst(b.x,b.y,'#fff',2,50,1.5);if(world.php[i]<=0){obs[i]=0;blk[i]=0;bdrop(tx*TS+8,ty*TS+8,nm)}}}
 pT-=dt;if(pT>0)return;pT=.2;
 const tx0=P.x/TS|0,ty0=P.y/TS|0;
 for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const tx=tx0+dx,ty=ty0+dy;if(tx<0||ty<0||tx>=GW||ty>=GW)continue;const i=ty*GW+tx,o=obs[i];if(!o)continue;const nm=OB[o],cx=tx*TS+8,cy=ty*TS+8,d=Math.hypot(cx-P.x,cy-P.y);
  if(nm=='chestp'&&d<19){obs[i]=0;blk[i]=0;dr.push(mkBag(cx,cy+6,mode=='dungeon'?6:3,2));note('CHEST OPENED!');sfx('rare');burst(cx,cy,'#ffd23a',16,90,2)}
  else if(nm=='campfire'&&d<34){P.hp=Math.min(mhp(),P.hp+.7);P.mp=Math.min(mmp(),P.mp+.5)}
  else if(nm=='signpost'&&d<24&&!SEEN.has(i)){SEEN.add(i);note(ZNAME[z5(cx,cy)]+': '+TIPS[z5(cx,cy)])}}};
