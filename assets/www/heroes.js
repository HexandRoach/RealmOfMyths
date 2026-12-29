// heroes.js v12: 18 distinct heroes (new silhouettes, cosmetics, palettes), 8 new classes with abilities, scrolling hero select
const HD={
nightblade:['....bbbb','...bbbbb','..bbbbbb','..bbbbaa','..bbaaaa','..bayaaa','..bbaaaa','...bbbbb','...bbbbb','....bbbb'],
helwitch:['.....bbb','...bbbbb','..bbaaaa','..baaaaa','..baayaa','..baaaaa','...aakak','...bbaaa','....bbbb','....bbbb'],
huntress:['........','....cccc','...ccccc','..cbbbbb','..caaaaa','..aaykaa','..aaaaaa','...aaaaa','...aaaak','....aaaa'],
shinobi:['....bbbb','...bbbbb','..bbbbbb','..bcccccc'.slice(0,8),'..baaaaa','..baawwa','..bbaaaa','...bbbbb','...bbbbb','....bbbb'],
ronin:['........','........','...bbbbb','..bbbbbb','..baaaaa','..aaykaa','..aaaaaa','...aabba','...aaaaa','....bbbb'],
skald:['........','....cccc','...ccccc','..cccccc','..caaaaa','..aaykaa','..aaaaaa','...aaaaa','...aaaaa','....aaaa'],
caller:['........','...bbbbb','..bbbbbb','..bbbbbb','..baaaaa','..bayyaa','..baaaaa','...bbaaa','...bbbbb','....bbbb'],
kensei:['........','........','....bbbb','...bbbbb','..baaaaa','..aaykaa','..aaaaaa','...aaaaa','...aaaaa','....aaaa']};
const HB={
nightblade:['.bbaaaaa','bbbabaaa','.bbaaabb','..bbbcbb','....aaa.','...bbbb.'],
helwitch:['.bbbaaaa','bbbbabaa','.bbbbbbb','..bbcbcb','.bbbbbbb','bbbbbbbb'],
huntress:['..bbbbbb','.abbbbbb','.abbbbab','..cccccc','....aaa.','...bbbb.'],
shinobi:['.aaaaaaa','aaabaaaa','.aaaaabb','..bbbbcc','...bbbb.','...bbbb.'],
ronin:['bbbbbbbb','bcbbbcbb','.bbbbbbb','..cccccc','.bbbbbbb','..bbbbbb'],
skald:['..ccbbbb','.abbbbbb','.abbbbbb','..cccccc','..bbbbbb','....aab.'],
caller:['..ccbbbb','.abcbcbc','.abbbbbb','..cbbbbc','..bbbbbb','...bbbb.'],
kensei:['.bbbbbbb','bbbbbbbb','bb.bbbbb','..cccccc','.cccccc.','.ccc.ccc']};
HD.shinobi[3]='..bccccc';
const NC={medusa:['#a98bd0','#4a2f7a','#3fe0b0'],dryad:['#d9c79a','#4a7a3a','#7acb5a'],banshee:['#cfe9ff','#6aa0e0','#ffffff'],
nightblade:['#3b3150','#1a1426','#b070ff'],helwitch:['#9aa88a','#1a2218','#6aff9a'],huntress:['#d9a066','#2f6a2a','#c0442a'],shinobi:['#2a2f48','#12141f','#d02828'],
ronin:['#c9a779','#3a3f55','#c04030'],skald:['#e8c898','#2a5a9a','#e8c040'],caller:['#c88a5a','#1a6a6a','#ff9a30'],kensei:['#e8c8a0','#e8e8f0','#3a3a50']};
for(const id in NC)COL[id]=NC[id];
for(const id in HD){HEAD[id]=HD[id];HD[id].forEach(r=>{if(r.length!=8)throw new Error('hd '+id+' '+r)});HB[id].forEach(r=>{if(r.length!=8)throw new Error('hb '+id+' '+r)});ART[id]=mir(HD[id].concat(HB[id]))}
Object.assign(HWT,{nightblade:'kris',helwitch:'skull',huntress:'huntbow',shinobi:'star',ronin:'katana',skald:'lute',caller:'rattle',kensei:'katana2'});
const MELEE=new Set(['sword','dagger','axe','fan','kris','katana','katana2']);
const wl0=wl;
wl=function(t,gc){const a=[],P1=(u,v,c)=>a.push([u,v,c]);
 switch(t){
 case'kris':P1(-1,0,'#6a4a2a');P1(0,0,'#6a4a2a');for(let v=-1;v<=1;v++)P1(1,v,'#caa040');[0,1,1,0,-1,-1].forEach((v,i)=>P1(i+2,v,'#6aff8a'));P1(8,-1,'#ffffff');return a;
 case'skull':for(let u=-2;u<=8;u++)P1(u,0,'#4a3a2a');for(let u=9;u<=11;u++)for(let v=-1;v<=1;v++)P1(u,v,'#e8e0cc');P1(10,0,'#111111');P1(10,-1,'#111111');P1(12,0,gc);P1(13,0,gc);P1(12,-1,gc);return a;
 case'huntbow':[[5,0],[5,1],[5,-1],[4,2],[4,-2],[3,3],[3,-3],[2,4],[2,-4],[1,5],[1,-5]].forEach(p=>P1(p[0],p[1],'#c08a4a'));for(let v=-4;v<=4;v++)P1(1,v,'#e8e8e8');for(let u=2;u<=8;u++)P1(u,0,'#c0a070');P1(9,0,'#ffffff');return a;
 case'star':P1(3,0,'#ffffff');[[2,0],[4,0],[3,-1],[3,1]].forEach(p=>P1(p[0],p[1],'#aab8c8'));P1(1,0,'#6a6a7a');return a;
 case'katana':case'katana2':{const hc=t=='katana'?'#2a2a3a':'#e8e8f0';for(let u=-1;u<=1;u++)P1(u,0,hc);for(let v=-1;v<=1;v++)P1(2,v,'#d8b040');for(let u=3;u<=10;u++)P1(u,0,'#e8f0f8');P1(11,-1,'#ffffff');P1(4,1,'#aab8c8');return a}
 case'lute':for(let u=2;u<=5;u++)for(let v=-2;v<=2;v++)if(Math.abs(v)+Math.abs(u-3.5)<3.2)P1(u,v,'#a0602c');P1(3,0,'#111111');P1(4,0,'#111111');for(let u=6;u<=11;u++)P1(u,0,'#7a4a22');P1(12,-1,'#5a3a18');P1(12,0,'#5a3a18');P1(4,-1,'#e8c040');return a;
 case'rattle':for(let u=-1;u<=7;u++)P1(u,0,'#7a5a2a');for(let u=8;u<=10;u++)for(let v=-1;v<=1;v++)P1(u,v,'#ff9a30');P1(9,0,'#ffe0a0');P1(11,0,gc);P1(11,-1,gc);P1(11,1,gc);P1(12,0,'#ffffff');return a}
 return wl0(t,gc)};
const COSF={
goblin:(d,px,sy)=>{const g='#6fbf3a';[[1,4],[0,3],[1,3],[0,2]].forEach(p=>sy(p[0],p[1],g));for(let x=2;x<=13;x++)px(x,3,'#c0392b');px(14,4,'#c0392b');px(15,5,'#c0392b')},
skeleton:(d,px,sy)=>{for(let x=4;x<=11;x++)px(x,10,'#c0392b');px(6,11,'#c0392b');px(6,12,'#c0392b');
 if(d=='side'){for(let y=7;y<=13;y++){px(3,y,'#6a4a2a');px(4,y,'#6a4a2a')}px(3,6,'#e0e0e0');px(4,6,'#e0e0e0')}else if(d=='down'){for(let y=6;y<=9;y++)px(13,y,'#6a4a2a');px(13,5,'#e0e0e0');px(14,5,'#e0e0e0')}else{for(let y=6;y<=13;y++){px(7,y,'#6a4a2a');px(8,y,'#6a4a2a')}px(7,5,'#e0e0e0');px(8,5,'#e0e0e0')}},
minotaur:(d,px,sy)=>{[[3,1],[2,0],[2,-1],[1,-2],[1,-3],[2,-4]].forEach(p=>sy(p[0],p[1],p[1]<-2?'#ffffff':'#e8dcb8'));px(7,8,'#ffd23a');px(8,8,'#ffd23a');[[0,10],[1,10],[0,11],[1,11]].forEach(p=>sy(p[0],p[1],'#6a6a78'))},
medusa:(d,px,sy)=>{const s='#3fe0b0';[[2,2],[1,1],[1,0],[0,-1],[1,-2],[4,1],[3,0],[3,-1],[4,-2],[3,-3],[6,0],[6,-1],[5,-2],[6,-3]].forEach(p=>sy(p[0],p[1],s));sy(1,-3,'#e04040');sy(3,-4,'#e04040')},
banshee:(d,px,sy)=>{for(let y=3;y<=13;y++)sy(1+(y%3==0?1:0),y,y%2?'#e8f4ff':'#bfe6ff');sy(2,14,'#e8f4ff');sy(1,15,'#bfe6ff')},
kitsune:(d,px,sy)=>{[[3,1],[4,1],[3,0],[4,0],[3,-1],[4,-1],[4,-2]].forEach(p=>sy(p[0],p[1],p[0]==4&&p[1]<=0?'#a8480e':'#f5892a'));
 const tail=(ox,oy,dx,dy,n)=>{for(let i=0;i<n;i++){const x=ox+dx*i,y=oy+dy*i+Math.round(Math.sin(i/n*3.14)*2);const c=i>=n-2?'#ffffff':'#f5892a';px(x,y,c);px(x,y+1,c);px(x,y+2,c)}};
 if(d=='side')tail(3,11,-1,.4,8);else if(d=='down')tail(14,11,1,.4,5);else tail(5,12,0,0,0)&&0,d=='up'&&[5,6,7,8,9,10].forEach(x=>{for(let y=9;y<=15;y++)px(x,y,y>=14?'#ffffff':'#f5892a')})},
anubis:(d,px,sy)=>{for(let y=-5;y<=1;y++){px(4,y,'#4a4a66');px(5,y,'#4a4a66');px(10,y,'#4a4a66');px(11,y,'#4a4a66')}px(4,-6,'#f2c230');px(11,-6,'#f2c230');for(let x=3;x<=12;x++){px(x,10,'#f2c230');if(x>3&&x<12)px(x,11,'#c09a20')}},
shaman:(d,px,sy)=>{const f=['#3a7bff','#f2f4ff','#ffd23a','#3a7bff','#f2f4ff'];for(let i=-4;i<=4;i++){const x=Math.round(7.5+i*1.5),h=5+(4-Math.abs(i));for(let y=0;y<h;y++)px(x,-y,f[Math.abs(i)%5])}[[0,10],[1,10],[2,10],[0,11],[1,11],[0,12]].forEach(p=>sy(p[0],p[1],'#8a7a66'))},
dryad:(d,px,sy)=>{[[4,1],[3,0],[3,-1],[2,-2],[1,-3],[3,-3],[2,-4]].forEach(p=>sy(p[0],p[1],'#7a5a30'));[[1,-4],[3,-4],[2,-5],[0,-3]].forEach(p=>sy(p[0],p[1],'#e87aa8'));for(let x=3;x<=7;x+=2)sy(x,2,'#7acb5a');[[1,11],[1,12],[0,13]].forEach(p=>sy(p[0],p[1],'#4a7a3a'))},
dragonkin:(d,px,sy)=>{[[3,1],[2,0],[2,-1],[1,-2]].forEach(p=>sy(p[0],p[1],'#e8b030'));
 if(d=='down'){for(let y=5;y<=9;y++){sy(0,y,'#7a1414');sy(1,y,y%2?'#d63030':'#7a1414')}}
 else if(d=='side'){for(let y=3;y<=9;y++)for(let x=2;x<=2+(9-y)/2;x++)px(x,y,'#7a1414');for(let x=0;x<=3;x++)px(x,14+(x>1?1:0),'#d63030')}
 else{for(let y=3;y<=11;y++)for(let x=-6;x<=1;x++)if(x>=-6+Math.abs(y-7))sy(x,y,(x+y)%3?'#7a1414':'#d63030')}},
nightblade:(d,px,sy)=>{px(7,-1,'#1a1426');px(8,-1,'#1a1426');px(7,-2,'#1a1426');if(d=='side'){for(let y=9;y<=15;y++)for(let x=2;x<=4;x++)px(x,y,'#1a1426')}else for(let y=10;y<=15;y++)sy(1,y,'#1a1426')},
helwitch:(d,px,sy)=>{[[3,0],[3,-1],[5,-1],[5,-2],[7,-2],[7,-3]].forEach(p=>{px(p[0],p[1],'#e8e0cc');px(15-p[0],p[1],'#e8e0cc')});px(7,13,'#e8e0cc');px(8,13,'#e8e0cc');px(7,14,'#111111')},
huntress:(d,px,sy)=>{for(let x=3;x<=12;x++)px(x,3,'#3a8a3a');const r='#c0442a';
 if(d=='side')for(let y=3;y<=10;y++){px(2-(y>7?1:0),y,r);px(1-(y>7?1:0),y+1,'#8a2a18')}else if(d=='down')for(let y=10;y<=15;y++){px(13,y,r);px(14,y,'#8a2a18')}else for(let y=9;y<=15;y++){px(7,y,r);px(8,y,'#8a2a18')}
 [[1,10],[2,10],[3,10],[1,11],[2,11]].forEach(p=>px(p[0],p[1],'#9a9aa8'))},
shinobi:(d,px,sy)=>{const r='#d02828';px(7,9,r);px(8,9,r);if(d=='side'){for(let i=0;i<7;i++){px(4-i,9+Math.round(Math.sin(T*8+i)*1.2),r);px(4-i,10+Math.round(Math.sin(T*8+i)*1.2),r)}}else{for(let y=10;y<=14;y++){px(6,y,r);px(9,y+1,r)}}},
ronin:(d,px,sy)=>{for(let y=-4;y<=2;y++){const hw=Math.round(2+(y+4)*2.3);for(let x=Math.round(7.5-hw);x<=Math.round(7.5+hw);x++)px(x,y,(x+y)%2?'#d8b878':'#a08040')}for(let y=3;y<=6;y++){px(3,y,'#c04030');px(12,y,'#c04030')}},
skald:(d,px,sy)=>{[[2,3],[1,2],[1,1],[1,0],[2,-1]].forEach(p=>sy(p[0],p[1],'#f2efe2'));const bw=[[5,10],[4,11],[4,11],[4,11],[5,10],[6,9]];bw.forEach((r,i)=>{for(let x=r[0];x<=r[1];x++)px(x,8+i,(x+i)%3?'#e8c860':'#c0a040')})},
caller:(d,px,sy)=>{const c=['#3fe0b0','#ff9a30','#f2f4ff','#3fe0b0'];for(let i=-3;i<=3;i++){const x=7+Math.round(i*1.8),h=4+(3-Math.abs(i));for(let y=0;y<h;y++)px(x,-y-1,c[Math.abs(i)%4])}[[-1,8],[16,9],[-2,12]].forEach(p=>{px(p[0],p[1],'#3fe0b0');px(p[0]+1,p[1],'#3fe0b0');px(p[0],p[1]+1,'#3fe0b0');px(p[0]+1,p[1]+1,'#ffffff')})},
kensei:(d,px,sy)=>{[[7,-1],[8,-1],[7,-2],[8,-2],[7,-3]].forEach(p=>px(p[0],p[1],'#2a2a3a'));for(let y=10;y<=13;y++)for(let x=-1;x<=1;x++)sy(x,y,y<12?'#e8e8f0':'#c0c0d0')}};
function cosm(id,d){const f=COSF[id];if(!f)return[];const o=[],px=(x,y,c)=>o.push([Math.round(x),Math.round(y),c]),sy=(x,y,c)=>{px(x,y,c);px(15-x,y,c)};f(d,px,sy);return o}
weaponPix=function(id,dir,atk){const t=HWT[id]||'sword',gc=CL.find(c=>c.id==id).sh.col,loc=wl(t,gc),melee=MELEE.has(t),th=atk&&melee?-.9:0,sh=atk&&!melee?-1:0,out=cosm(id,dir);
 for(const q of loc){let u=q[0]+sh,v=q[1];if(th){const cs=Math.cos(th),sn=Math.sin(th),nu=u*cs-v*sn,nv=u*sn+v*cs;u=Math.round(nu);v=Math.round(nv)}
  let x,y;if(dir=='side'){x=12+u;y=12+v}else if(dir=='down'){x=14+v;y=12-u}else{x=1+v;y=12-u}
  out.push([x,y,(atk&&q[2]==gc)?'#ffffff':q[2]])}
 return out};
for(const k in SP)delete SP[k];for(const k in FL)delete FL[k];
const AL=[],TRAPS=[];
const NEWAB={
poison(){en.forEach(e=>{if(dist(e,P)<120&&!e.dead){e.bn=5;e.bd=dmgP()*.45}});fxr.push({x:P.x,y:P.y,r:120,l:.4});burst(P.x,P.y,'#6aff8a',20,90,2)},
drain(){const t=en.filter(e=>!e.dead&&dist(e,P)<150).sort((a,b)=>dist(a,P)-dist(b,P)).slice(0,5);let tot=0;t.forEach(e=>{const d=dmgP()*apP()*1.4;hurt(e,d);tot+=d;fxr.push({x:e.x,y:e.y,r:8,l:.2})});P.hp=Math.min(mhp(),P.hp+Math.min(45,tot*.25));burst(P.x,P.y,'#6aff9a',14,70,2)},
trap(){const a=Math.atan2(P.ay,P.ax);TRAPS.push({x:P.x+Math.cos(a)*80,y:P.y+Math.sin(a)*80,t:.7})},
haste(){P.hs=4;fxr.push({x:P.x,y:P.y,r:30,l:.3})},
rage(){P.rg=6;fxr.push({x:P.x,y:P.y,r:30,l:.3});burst(P.x,P.y,'#ff4040',16,80,2)},
inspire(){P.hp=Math.min(mhp(),P.hp+45);P.mp=Math.min(mmp(),P.mp+25);P.rg=5;fxr.push({x:P.x,y:P.y,r:60,l:.4});burst(P.x,P.y,'#ffd06a',20,80,2)},
spirits(){AL.length=0;for(let i=0;i<3;i++)AL.push({a:i*2.094,t:9,cd:0})},
cleave(){const a=Math.atan2(P.ay,P.ax),D=dmgP()*apP()*1.6;for(let i=-4;i<=4;i++)bul(pb,P.x,P.y,a+i*.17,260,D,{rg:70,col:'#ffffff',sz:4,pi:1})}};
const ab9=ability;
ability=function(){const k=P.c.ab.k;if(!NEWAB[k])return ab9();if(mode=='nexus')return;const m=Math.round(P.c.ab.mp*(1-.025*P.b.w));if(P.mp<m)return;P.mp-=m;NEWAB[k]();sfx('abil')};
const fire9=fire;
fire=function(){const n=pb.length;fire9();if(P.rg>0)for(let i=n;i<pb.length;i++)pb[i].d*=1.5};
const up9=upd;
upd=function(dt){if(P&&scene=='play'){if(P.rg>0)P.rg-=dt;if(P.hs>0){P.hs-=dt;P.cd-=dt*.8;let mx=(keys.d?1:0)-(keys.a?1:0)+P.mx,my=(keys.s?1:0)-(keys.w?1:0)+P.my;const l=Math.hypot(mx,my);if(l>.1){if(l>1){mx/=l;my/=l}mv(P,mx*spdP()*.7*dt,my*spdP()*.7*dt,4)}}
  for(let i=AL.length-1;i>=0;i--){const s=AL[i];s.t-=dt;s.a+=2*dt;s.cd-=dt;if(s.t<=0){AL.splice(i,1);continue}
   if(s.cd<=0){const sx=P.x+Math.cos(s.a)*24,sy=P.y+Math.sin(s.a)*24;let b=null,bd=140;for(const e of en)if(!e.dead){const d=Math.hypot(e.x-sx,e.y-sy);if(d<bd){bd=d;b=e}}if(b){bul(pb,sx,sy,Math.atan2(b.y-sy,b.x-sx),210,dmgP()*.7,{rg:140,col:'#3fe0b0',sz:3});s.cd=.45}}}
  for(let i=TRAPS.length-1;i>=0;i--){const t=TRAPS[i];t.t-=dt;if(t.t<=0){TRAPS.splice(i,1);en.forEach(e=>{if(!e.dead&&dist(e,t)<75){hurt(e,dmgP()*apP()*2);e.st=2.2}});fxr.push({x:t.x,y:t.y,r:75,l:.4});burst(t.x,t.y,'#e8c070',18,90,2)}}}
 up9(dt)};
const dw9=drawWeapon;
drawWeapon=function(){dw9();for(const s of AL){const sx=P.x+Math.cos(s.a)*24,sy=P.y+Math.sin(s.a)*24;ctx.fillStyle='#000';ctx.beginPath();ctx.arc(sx,sy,4,0,7);ctx.fill();ctx.fillStyle='#3fe0b0';ctx.beginPath();ctx.arc(sx,sy,3,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(sx-1,sy-1,1,1)}
 for(const t of TRAPS){ctx.strokeStyle='rgba(232,192,112,'+(.5+.4*Math.sin(T*20))+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(t.x,t.y,10+(.7-t.t)*8,0,7);ctx.stroke();ctx.lineWidth=1}
 if(P.hs>0||P.rg>0){ctx.save();ctx.globalAlpha=.35;ctx.strokeStyle=P.rg>0?'#ff5050':'#a0b0ff';ctx.beginPath();ctx.arc(P.x,P.y-2,12+Math.sin(T*10)*1.5,0,7);ctx.stroke();ctx.restore()}};
let MS=0;const MN={sx:0,sy:0,ms:0,pend:null,moved:0,go:0};
const hcols=()=>Math.max(1,Math.min(5,Math.floor((W-10)/150)));
const maxScroll=()=>Math.max(0,64+Math.ceil(CL.length/hcols())*118-H+8);
cards=function(){const cols=hcols(),cw=(W-16)/cols-6,ch=112;return CL.map((c,i)=>({c,x:8+(i%cols)*(cw+6),y:64+(i/cols|0)*(ch+6)-MS,w:cw,h:ch}))};
const tap9=tap;
tap=function(x,y){if(scene=='menu'&&!MN.go){MN.pend={x,y};MN.sx=x;MN.sy=y;MN.moved=0;MN.ms=MS;return true}return tap9(x,y)};
function mdrag(x,y){if(scene!='menu'||!MN.pend)return;MN.moved=Math.max(MN.moved,Math.abs(y-MN.sy)+Math.abs(x-MN.sx));MS=Math.max(0,Math.min(maxScroll(),MN.ms-(y-MN.sy)))}
function mend(){if(scene=='menu'&&MN.pend){const p=MN.pend;MN.pend=null;if(MN.moved<10){MN.go=1;tap9(p.x,p.y);MN.go=0}}}
cv.addEventListener('touchmove',e=>{const t=e.touches[0];if(t)mdrag(t.clientX,t.clientY)},{passive:true});
cv.addEventListener('touchend',mend);cv.addEventListener('mousemove',e=>{if(e.buttons)mdrag(e.clientX,e.clientY)});cv.addEventListener('mouseup',mend);
cv.addEventListener('wheel',e=>{if(scene=='menu')MS=Math.max(0,Math.min(maxScroll(),MS+e.deltaY))},{passive:true});
const menu9=menu;
menu=function(){if(MS>maxScroll())MS=maxScroll();menu9();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#120d18';ctx.fillRect(0,0,W,58);txt('REALM OF MYTHS',W/2,28,22,'#fd3','center');txt('Fame '+save.fame+'   Gold '+save.gold+(maxScroll()>0?'     drag to scroll':'     tap a hero'),W/2,48,11,'#ccc','center')};
