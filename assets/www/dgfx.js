// dgfx.js v9: themed dungeon floors/walls, ambient particles, prop lighting
const TH=['warren','duat','forge','atlantis','yomi','tartarus','frost','xibalba','knossos','castle'];
const AMBC={warren:{c:'200,255,120',dx:.2,dy:-.1,fl:1},duat:{c:'255,225,150',dx:.3,dy:.05},forge:{c:'255,140,50',dx:.1,dy:-.8},atlantis:{c:'150,220,255',dx:0,dy:-.5,bub:1},yomi:{c:'190,150,255',dx:.1,dy:-.15,fl:1},tartarus:{c:'255,80,60',dx:.1,dy:-.6},frost:{c:'255,255,255',dx:-.25,dy:.5},xibalba:{c:'130,255,170',dx:.05,dy:-.2,fl:1},knossos:{c:'255,230,170',dx:.15,dy:.03},castle:{c:'210,120,255',dx:0,dy:-.4}};
const BANC={warren:'#7a3a2a',duat:'#c8a040',forge:'#a03018',atlantis:'#2a7a9a',yomi:'#6a3a9a',tartarus:'#8a1a1a',frost:'#7aa8d0',xibalba:'#2a7a4a',knossos:'#a04a2a',castle:'#5a2a7a'};
const AMB=[];let ambK=-1;
function ambInit(){AMB.length=0;for(let i=0;i<46;i++)AMB.push({x:Math.random()*W,y:Math.random()*H,v:Math.random(),p:Math.random()*6})}
function ambDraw(){const th=TH[DG.k],c=AMBC[th];if(!c)return;if(ambK!==DG)ambK=DG,ambInit();
 const g=ctx.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.min(W,H)*.5);g.addColorStop(0,'rgba('+c.c+',.10)');g.addColorStop(1,'rgba('+c.c+',0)');ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over';
 for(const p of AMB){p.x+=c.dx*(1+p.v)+(c.fl?Math.sin(T*1.5+p.p)*.4:0);p.y+=c.dy*(1+p.v)+(c.fl?Math.cos(T*1.2+p.p)*.3:0);if(p.x<-4)p.x=W+4;if(p.x>W+4)p.x=-4;if(p.y<-4)p.y=H+4;if(p.y>H+4)p.y=-4;
  const a=(.35+.35*Math.sin(T*2+p.p))*(c.fl?1:.8);ctx.fillStyle='rgba('+c.c+','+a+')';if(c.bub){ctx.strokeStyle='rgba('+c.c+','+a+')';ctx.beginPath();ctx.arc(p.x,p.y,1.5+p.v*2.5,0,7);ctx.stroke()}else ctx.fillRect(p.x,p.y,1+p.v*2|0,1+p.v*2|0)}
 ctx.restore()}
function floorDeco(th,x,y,tx,ty,h,h2){
 switch(th){
 case'warren':if(h<.08){ctx.fillStyle='rgba(200,170,80,.5)';ctx.fillRect(x+3,y+5,5,1);ctx.fillRect(x+6,y+8,4,1)}break;
 case'duat':if(h<.05){ctx.fillStyle='rgba(255,210,90,.38)';ctx.fillRect(x+4,y+4,7,1);ctx.fillRect(x+7,y+4,1,6);ctx.fillRect(x+4,y+10,3,1)}break;
 case'forge':if(h<.14){const a=.35+.3*Math.sin(T*3+tx);ctx.fillStyle='rgba(255,110,30,'+a+')';ctx.fillRect(x+2,y+7,10,1);ctx.fillRect(x+9,y+7,1,5);ctx.fillStyle='rgba(255,220,120,'+a*.6+')';ctx.fillRect(x+3,y+7,5,1)}break;
 case'atlantis':ctx.fillStyle='rgba(140,230,255,'+(.07+.06*Math.sin(T*2+tx*1.3+ty))+')';ctx.fillRect(x+((tx*3+(T|0))%8),y+4,7,1);ctx.fillRect(x+((ty*5+(T*1.3|0))%8),y+10,6,1);break;
 case'yomi':if(h<.05){ctx.fillStyle='rgba(180,140,255,'+(.3+.3*Math.sin(T*2+h*50))+')';ctx.fillRect(x+6,y+6,2,2)}break;
 case'tartarus':if(h<.12){ctx.fillStyle='rgba(200,30,30,.5)';ctx.fillRect(x+2,y+6,9,1);ctx.fillRect(x+6,y+6,1,5);ctx.fillStyle='rgba(255,90,40,.25)';ctx.fillRect(x+3,y+7,6,1)}break;
 case'frost':if(h<.12){ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(x+3,y+4,8,1);ctx.fillRect(x+7,y+4,1,7)}if(Math.sin(T*4+tx*3+ty*5)>.975){ctx.fillStyle='#fff';ctx.fillRect(x+5+(tx%6),y+5+(ty%6),2,2)}break;
 case'xibalba':if(h<.16){ctx.fillStyle='rgba(100,255,140,'+(.12+.08*Math.sin(T*2+tx))+')';ctx.fillRect(x+3,y+4,5,3);ctx.fillRect(x+7,y+8,4,2)}break;
 case'knossos':if((tx+ty)%2==0){ctx.fillStyle='rgba(0,0,0,.07)';ctx.fillRect(x,y,TS,TS)}ctx.fillStyle='rgba(255,220,140,.1)';ctx.fillRect(x,y,TS,1);ctx.fillRect(x,y,1,TS);break;
 case'castle':if(tx%6==3&&ty%6==3){ctx.strokeStyle='rgba(200,100,255,'+(.3+.2*Math.sin(T*2))+')';ctx.strokeRect(x+3.5,y+3.5,9,9);ctx.fillStyle='rgba(220,140,255,.35)';ctx.fillRect(x+7,y+7,2,2)}break}}
function wallDeco(th,x,y,h){if(h>=.07)return;const b=BANC[th];
 if(th=='frost'){ctx.fillStyle='#d8f0ff';for(let i=0;i<3;i++){ctx.fillRect(x+3+i*4,y+TS-6,2,3);ctx.fillRect(x+3+i*4,y+TS-3,1,2)}}
 else if(th=='xibalba'){ctx.fillStyle='#2a8a4a';ctx.fillRect(x+4,y,1,10);ctx.fillRect(x+10,y,1,7);ctx.fillRect(x+3,y+9,3,1);ctx.fillStyle='#4aca7a';ctx.fillRect(x+10,y+6,2,2)}
 else if(th=='atlantis'){ctx.fillStyle='rgba(230,90,130,.8)';ctx.fillRect(x+5,y+5,2,6);ctx.fillRect(x+9,y+3,2,8);ctx.fillRect(x+4,y+8,6,1)}
 else{ctx.fillStyle='#000';ctx.fillRect(x+4,y+1,8,12);ctx.fillStyle=b;ctx.fillRect(x+5,y+2,6,10);ctx.fillRect(x+5,y+12,2,2);ctx.fillRect(x+9,y+12,2,2);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x+5,y+2,6,1);ctx.fillStyle='#e8c040';ctx.fillRect(x+7,y+5,2,3)}}
const dt3=drawTile;
drawTile=function(tx,ty,i,list){dt3(tx,ty,i,list);
 const o=obs[i];if(o&&(o==OBN.campfire||o==OBN.torchst))list.push({dc:'glow',x:tx*TS+8,y:ty*TS+6});
 if(mode!='dungeon'||!DG.d)return;
 const b=bio[i],x=tx*TS,y=ty*TS,th=TH[DG.k],h=hash2(tx,ty,31),h2=hash2(tx,ty,32);
 if(b==7){floorDeco(th,x,y,tx,ty,h,h2);const Ub=ty>0?bio[i-GW]:7;if(Ub==8){ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(x,y,TS,2)}}
 else if(b==8){const Db=ty<GW-1?bio[i+GW]:8,Ub=ty>0?bio[i-GW]:8;
  if(Db==7){const g=ctx.createLinearGradient(0,y,0,y+TS);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.34)');ctx.fillStyle=g;ctx.fillRect(x,y,TS,TS);wallDeco(th,x,y,h)}
  else if(Ub==8&&Db==8){ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(x,y,TS,TS)}}};
const hud4=hud;
hud=function(){if(mode=='dungeon'&&DG.d)ambDraw();hud4()};
