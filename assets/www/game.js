let save=JSON.parse(localStorage.getItem('mld2')||localStorage.getItem('mld')||'null')||{};
save.fame=save.fame||0;save.gold=save.gold||0;save.pack=save.pack||0;save.best=save.best||{};save.qd=save.qd||{};save.st=Object.assign({kills:0,maxlv:0,bosses:0,maxtier:0,god:0},save.st||{});
if(!save.un)save.un=['goblin','skeleton'];
const MIG={thunderbird:'shaman',hydra:'dryad',dragon:'dragonkin'};save.un=save.un.map(i=>MIG[i]||i);for(const k in MIG)if(save.best[k]){save.best[MIG[k]]=Math.max(save.best[MIG[k]]||0,save.best[k]);delete save.best[k]}
const store=()=>localStorage.setItem('mld2',JSON.stringify(save));
let scene='menu',mode='realm',P,pb=[],eb=[],en=[],dr=[],pt=[],ft=[],fxr=[],T=0,spT=0,msg='',gain=0,shake=0,keys={},mouse={x:0,y:0,d:0},btns=[],ui=null,pan=null,sellMode=false,NP=[],stock=[],nexArm=0;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const tr=s=>P.eq[s]?P.eq[s].tier:0;
const mhp=()=>P.c.hp*(1+.07*(P.L-1))+P.b.h*6+tr('ring')*8, mmp=()=>100+4*(P.L-1), dmgP=()=>P.c.dmg*(1+.05*(P.L-1))*(1+.06*P.b.a)*(1+.14*(tr('weapon')-1)), defP=()=>P.b.d+P.L/5+tr('armor')*3, spdP=()=>70*P.c.spd*(1+.02*P.b.s), apP=()=>1+.12*(tr('ability')-1);
function start(c){P={c,x:0,y:0,L:1,xp:0,hp:1,mp:100,cd:0,k:0,boss:0,dash:0,hf:0,hit:0,pots:2,b:{a:0,d:0,s:0,h:0},inv:new Array(8+(save.pack?8:0)).fill(null),
 eq:{weapon:{slot:'weapon',tier:1,nm:c.wn},ability:{slot:'ability',tier:1,nm:'Novice '+c.ab.n},armor:{slot:'armor',tier:1},ring:{slot:'ring',tier:1}},ax:1,ay:0,mx:0,my:0,face:1,mv:0,shoot:0};P.hp=mhp();
 save.best[c.id]=Math.max(save.best[c.id]||0,1);enterNexus();scene='play'}
function clearAll(){pb=[];eb=[];en=[];dr=[];pt=[];ft=[];fxr=[];shake=0;ui=null;sellMode=false}
function enterNexus(){clearAll();useWorld(NX);mode='nexus';P.x=SX;P.y=SY;P.hp=mhp();P.mp=mmp();store();
 stock=[];for(let i=0;i<4;i++)stock.push({slot:SLOT[i],tier:2+(Math.random()*3|0)});
 NP=[{id:'npc_alch',n:'Alchemist',x:13*TS+8,y:18*TS+6,ui:'alch'},{id:'npc_smith',n:'Armorer',x:34*TS+8,y:18*TS+6,ui:'arm'},{id:'npc_pack',n:'Packmaster',x:13*TS+8,y:30*TS+6,ui:'pack'},{id:'npc_quest',n:'Quest Giver',x:34*TS+8,y:30*TS+6,ui:'quest'}]}
function enterRealm(){clearAll();useWorld(R);mode='realm';P.x=SX;P.y=SY;NP=[];note('Entered the Realm')}
function bul(L,x,y,a,v,d,o){L.push(Object.assign({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,d,life:(o.rg||300)/v,hit:[],a},o))}
function fire(){const s=P.c.sh,a=Math.atan2(P.ay,P.ax);for(let i=0;i<s.n;i++)bul(pb,P.x,P.y,a+(i-(s.n-1)/2)*s.sp,s.v,dmgP(),{rg:s.rg,col:s.col,sz:s.sz,pi:s.pi,fx:s.fx})}
function ring(r){fxr.push({x:P.x,y:P.y,r,l:.3})}
function ability(){if(mode=='nexus')return;const k=P.c.ab,m=k.mp;if(P.mp<m)return;P.mp-=m;const a=Math.atan2(P.ay,P.ax),D=dmgP()*apP();
 switch(k.k){case'dash':P.dash=.3;P.dx=P.ax;P.dy=P.ay;break;
 case'nova':for(let i=0;i<18;i++)bul(pb,P.x,P.y,i/18*6.283,220,D*1.6,{rg:140,col:P.c.sh.col,sz:3,pi:1});break;
 case'stomp':en.forEach(e=>{if(dist(e,P)<95){hurt(e,D*3);e.st=1.5}});ring(95);break;
 case'stun':en.forEach(e=>{if(dist(e,P)<180){hurt(e,D);e.st=e.boss?1:3}});ring(180);break;
 case'bolt':en.forEach(e=>{if(dist(e,P)<200)hurt(e,D*4)});ring(200);break;
 case'heal':P.hp=Math.min(mhp(),P.hp+70);break;
 case'tp':for(let d=140;d>0;d-=20)if(canMove(P.x+P.ax*d,P.y+P.ay*d,4)){P.x+=P.ax*d;P.y+=P.ay*d;break}break;
 case'breath':for(let i=0;i<10;i++)bul(pb,P.x,P.y,a+(i-4.5)*.1,260,D*1.5,{rg:130,col:'#fa3',sz:4,pi:1,fx:'burn'});break}}
function usePot(){if(P.pots>0&&P.hp<mhp()){P.pots--;P.hp=Math.min(mhp(),P.hp+100);ft.push({x:P.x,y:P.y-14,s:'+100',c:'#f66',l:.8})}}
function rollTier(base){const r=Math.random();return Math.max(1,Math.min(8,base+(r<.04?2:r<.2?1:r<.6?0:r<.88?-1:-2)))}
function bagCol(items){const m=Math.max(...items.map(i=>i.tier));return m>=8?'white':m>=6?'blue':m>=4?'purple':'brown'}
function mkBag(x,y,base,n){const items=[];for(let i=0;i<n;i++)items.push({slot:SLOT[Math.random()*4|0],tier:rollTier(base)});return{x,y,t:'bag',items,col:bagCol(items),l:60}}
function potion(x,y){return{x,y,t:'pot',s:'adsh'[Math.random()*4|0],l:90}}
function hurt(e,d){if(e.dead)return;e.hp-=d;e.hf=.08;if(d>=1)ft.push({x:e.x+Math.random()*8-4,y:e.y-e.r,s:Math.round(d),c:'#fff',l:.6});
 if(e.hp<=0){e.dead=1;P.k++;save.st.kills++;gainXp(e.xp);const g=Math.ceil(e.xp/4);save.gold+=g;ft.push({x:e.x,y:e.y-8,s:'+'+g+'g',c:'#fd3',l:.8});
  if(e.boss){P.boss++;save.st.bosses++;shake=.5}
  for(let i=0;i<10;i++)pt.push({x:e.x,y:e.y,vx:Math.random()*120-60,vy:Math.random()*120-60,l:.5,c:COL[e.id][i%2]});
  const base=e.t*2+1;
  if(e.boss){for(let i=0;i<3;i++)dr.push(mkBag(e.x+i*12-12,e.y+10,7,3));for(let i=0;i<4;i++)dr.push(potion(e.x+i*8-12,e.y-8))}
  else{if(Math.random()<e.lc)dr.push(mkBag(e.x,e.y,base,1+(Math.random()<.25)+(Math.random()<.1)));
   if(Math.random()<.04+.03*e.t)dr.push(potion(e.x+6,e.y));if(Math.random()<.1)dr.push({x:e.x-6,y:e.y,t:'hp',l:40})}}}
function gainXp(x){P.xp+=x;while(P.L<20&&P.xp>=P.L*40){P.xp-=P.L*40;P.L++;P.hp=mhp();save.best[P.c.id]=Math.max(save.best[P.c.id]||0,P.L);save.st.maxlv=Math.max(save.st.maxlv,P.L);note('LEVEL '+P.L+'!')}}
function note(s){msg=s;setTimeout(()=>{if(msg==s)msg=''},2200)}
function add(t,x,y){en.push(Object.assign({},t,{x,y,mx:t.hp,cd:Math.random()*2,st:0,bn:0,hf:0,ph:Math.random()*6}))}
function spawn(){const a=Math.random()*6.283,r=200+Math.random()*100,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;
 if(x<20||y<20||x>WS-20||y>WS-20)return;
 if(P.k>=(P.boss+1)*40&&!en.some(e=>e.boss)){for(let i=0;i<20;i++){const bx=P.x+Math.cos(i)*200,by=P.y+Math.sin(i)*200;if(canMove(bx,by,10)){const B=BOSSES[P.boss%2];add(B,bx,by);shake=.6;note('A '+B.n.toUpperCase()+' HAS APPEARED!');return}}return}
 const tt=zoneAt(x,y),o=EN.filter(e=>e.t<=tt&&e.t>=tt-1),t=o[Math.random()*o.length|0],n=t.pk[0]+(Math.random()*(t.pk[1]-t.pk[0]+1)|0);
 for(let i=0;i<n;i++){const px=x+Math.random()*36-18,py=y+Math.random()*36-18;if(t.fl?!solid(px,py)||bioAt(px,py)<2:canMove(px,py,5))add(t,px,py)}}
function die(){gain=Math.floor(P.L*4+P.k*.5+P.boss*25);save.fame+=gain;store();scene='dead'}
function hitP(d){const x=Math.max(d*.25,d-defP());P.hp-=x;P.hf=.1;ft.push({x:P.x,y:P.y-12,s:Math.round(x),c:'#f44',l:.7})}
function nearBag(){let b=null,bd=26;for(const d of dr)if(d.t=='bag'){const k=dist(d,P);if(k<bd){bd=k;b=d}}return b}
function takeItem(nb,i){const it=nb.items[i],f=P.inv.indexOf(null);
 if(f>=0){P.inv[f]=it;nb.items.splice(i,1)}else{const cur=P.eq[it.slot];P.eq[it.slot]=it;if(cur)nb.items[i]=cur;else nb.items.splice(i,1)}
 save.st.maxtier=Math.max(save.st.maxtier,it.tier);P.hp=Math.min(P.hp,mhp());note('Took '+itemName(it));
 if(!nb.items.length)dr.splice(dr.indexOf(nb),1);else nb.col=bagCol(nb.items)}
function invTap(i){const it=P.inv[i];if(!it)return;if(sellMode&&mode=='nexus'){save.gold+=it.tier*25;P.inv[i]=null;note('Sold for '+it.tier*25+'g');store();return}
 const cur=P.eq[it.slot];P.eq[it.slot]=it;P.inv[i]=cur||null;P.hp=Math.min(P.hp,mhp())}
function unequip(s){const f=P.inv.indexOf(null);if(f>=0&&P.eq[s]){P.inv[f]=P.eq[s];P.eq[s]=null;P.hp=Math.min(P.hp,mhp())}}
function moveE(e,dt,d,a){let ma=null,s=e.spd*(!e.fl&&bioAt(e.x,e.y)==1?.6:1);
 switch(e.mvt){
 case'chase':if(d>14)ma=a+(e.id=='scarab'?Math.sin(T*5+e.ph)*.6:0);break;
 case'wander':e.wt=(e.wt||0)-dt;if(e.wt<=0){e.wa=Math.random()*6.28;e.wt=1+Math.random()*2}ma=(d<120&&d>14)?a:e.wa;s*=.7;break;
 case'keep':if(d>230)ma=a;else if(d<130)ma=a+3.1416;break;
 case'orbit':ma=d>150?a:d<90?a+3.1416:a+(e.ph>3?-1.5:1.5);break;
 case'charge':e.ct=(e.ct===undefined?Math.random()*2:e.ct)-dt;e.cs=e.cs||0;
  if(e.cs==0){if(d>40)ma=a,s*=.35;if(e.ct<=0&&d<250){e.cs=1;e.ct=.45;e.ca=a}}
  else if(e.cs==1){if(e.ct<=0){e.cs=2;e.ct=.5}}
  else{ma=e.ca;s*=4.5;if(e.ct<=0){e.cs=0;e.ct=1.4}}break}
 if(ma!==null&&s>0){const dx=Math.cos(ma)*s*dt,dy=Math.sin(ma)*s*dt;if(e.fl){e.x+=dx;e.y+=dy}else mv(e,dx,dy,5)}}
function atkE(e,d,a){const v=120,m=e.dmg;if(e.atk=='none'||d>300)return;
 if(e.atk=='spiral'){if(e.cd<=0){e.sa=(e.sa||0)+.55;bul(eb,e.x,e.y,e.sa,v,m,{rg:260,col:'#8f8',sz:3});bul(eb,e.x,e.y,e.sa+3.14,v,m,{rg:260,col:'#8f8',sz:3});e.cd=.13}return}
 if(e.cd>0)return;
 switch(e.atk){
 case'aim':bul(eb,e.x,e.y,a,v,m,{rg:300,col:'#f55',sz:3});e.cd=1.4;break;
 case'shoot3':for(let i=-1;i<2;i++)bul(eb,e.x,e.y,a+i*.25,v,m,{rg:300,col:'#fa5',sz:3});e.cd=1.8;break;
 case'burst':for(let i=-2;i<3;i++)bul(eb,e.x,e.y,a+i*.16,v*1.2,m,{rg:300,col:'#ff8',sz:3});e.cd=2;break;
 case'big':bul(eb,e.x,e.y,a,80,m*1.4,{rg:300,col:'#fb6',sz:6});bul(eb,e.x,e.y,a+.4,100,m,{rg:300,col:'#fa5',sz:3});bul(eb,e.x,e.y,a-.4,100,m,{rg:300,col:'#fa5',sz:3});e.cd=2.2;break;
 case'ring':for(let i=0;i<10;i++)bul(eb,e.x,e.y,i*.628+T,v*.8,m,{rg:300,col:'#8cf',sz:3});e.cd=2.2;break;
 case'ring2':for(let i=0;i<14;i++)bul(eb,e.x,e.y,i*.449,v,m,{rg:300,col:'#f33',sz:3});bul(eb,e.x,e.y,a,v*1.4,m*1.3,{rg:300,col:'#ff0',sz:4});e.cd=1.6;break;
 case'boss':for(let i=0;i<24;i++)bul(eb,e.x,e.y,i*.2618+T*.5,v,m,{rg:350,col:'#fc3',sz:4});for(let i=-2;i<3;i++)bul(eb,e.x,e.y,a+i*.15,v*1.5,m,{rg:350,col:'#f55',sz:3});e.cd=1.2;break;
 case'boss2':for(let i=0;i<4;i++)bul(eb,e.x,e.y,e.sa=(e.sa||0)+.3+i*1.57,v,m,{rg:350,col:'#8f8',sz:4});e.cd=.18;e.sp2=(e.sp2||0)-.18;if(e.sp2<=-6){e.sp2=0;for(let i=0;i<3;i++)add(EN.find(q=>q.id=='spider'),e.x+i*10-10,e.y+14)}break}}
function upd(dt){T+=dt;shake=Math.max(0,shake-dt);if(P.hf>0)P.hf-=dt;
 let mx=(keys.d?1:0)-(keys.a?1:0)+P.mx,my=(keys.s?1:0)-(keys.w?1:0)+P.my;const ml=Math.hypot(mx,my);if(ml>1){mx/=ml;my/=ml}
 P.mv=ml>.1;if(Math.abs(mx)>.2)P.face=mx<0?-1:1;
 let sp=spdP()*(bioAt(P.x,P.y)==1?.6:1);if(P.dash>0){P.dash-=dt;sp*=3.5;mx=P.dx;my=P.dy}
 mv(P,mx*sp*dt,my*sp*dt,4);
 if(mouse.d){const a=Math.atan2(mouse.y-H/2,mouse.x-W/2);P.ax=Math.cos(a);P.ay=Math.sin(a);P.shoot=1}
 if(P.shoot&&Math.abs(P.ax)>.1)P.face=P.ax<0?-1:1;
 P.mp=Math.min(mmp(),P.mp+7*dt);P.hp=Math.min(mhp(),P.hp+(1+P.b.h*.1)*dt);
 if(mode=='nexus'){P.hp=mhp();if(bioAt(P.x,P.y)==9)enterRealm();pt=pt.filter(p=>p.l>0);return}
 if(bioAt(P.x,P.y)==6)save.st.god=1;
 P.cd-=dt;if(P.shoot&&P.cd<=0){fire();P.cd=1/P.c.rate}
 spT-=dt;if(spT<=0&&en.length<70){spawn();spT=.5}
 pb.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;
  for(const e of en){if(e.dead||b.hit.includes(e)||Math.hypot(e.x-b.x,e.y-b.y)>e.r+b.sz)continue;
   b.hit.push(e);hurt(e,b.d);
   if(b.fx=='stun')e.st=.8;if(b.fx=='burn'){e.bn=3;e.bd=b.d/4}
   if(b.fx=='splash')en.forEach(o=>{if(o!=e&&dist(o,e)<45)hurt(o,b.d*.5)});
   if(b.fx=='chain'){const o=en.filter(o=>!o.dead&&o!=e&&dist(o,e)<100).sort((p,q)=>dist(p,e)-dist(q,e))[0];if(o){hurt(o,b.d*.6);fxr.push({x:o.x,y:o.y,r:8,l:.15})}}
   if(!b.pi){b.life=0;break}}});
 en.forEach(e=>{if(e.hf>0)e.hf-=dt;if(e.bn>0){e.bn-=dt;hurt(e,e.bd*dt)}if(e.st>0){e.st-=dt;return}
  const d=dist(e,P),a=Math.atan2(P.y-e.y,P.x-e.x);moveE(e,dt,d,a);
  if(e.atk=='none'&&d<e.r+7&&P.dash<=0&&e.cs!=1){P.hit-=dt;if(P.hit<=0){hitP(e.dmg);P.hit=.5}}
  e.cd-=dt;atkE(e,d,a)});
 eb.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(P.dash<=0&&Math.hypot(P.x-b.x,P.y-b.y)<b.sz+5){hitP(b.d);b.life=0}});
 dr=dr.filter(d=>{d.l-=dt;if(d.l<=0)return false;
  if(d.t!='bag'&&dist(d,P)<14){if(d.t=='hp'){if(P.pots<6)P.pots++;else P.hp=Math.min(mhp(),P.hp+50)}else if(P.b[d.s]<10){P.b[d.s]++;note('+1 '+{a:'ATTACK',d:'DEFENSE',s:'SPEED',h:'VITALITY'}[d.s])}return false}return true});
 pt.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt});pt=pt.filter(p=>p.l>0);
 ft.forEach(f=>{f.y-=18*dt;f.l-=dt});ft=ft.filter(f=>f.l>0);
 pb=pb.filter(b=>b.life>0);eb=eb.filter(b=>b.life>0);en=en.filter(e=>!e.dead&&dist(e,P)<700);fxr.forEach(f=>f.l-=dt);fxr=fxr.filter(f=>f.l>0);
 if(P.hp<=0)die()}
function draw(){btns.length=0;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#0b2a4a';ctx.fillRect(0,0,W,H);
 const sx=(Math.random()-.5)*shake*10,sy=(Math.random()-.5)*shake*10;
 ctx.setTransform(Z,0,0,Z,Math.round(W/2-P.x*Z+sx),Math.round(H/2-P.y*Z+sy));
 const x0=Math.max(0,Math.floor((P.x-W/Z/2)/TS)-1),x1=Math.min(GW-1,Math.ceil((P.x+W/Z/2)/TS)+1),y0=Math.max(0,Math.floor((P.y-H/Z/2)/TS)-1),y1=Math.min(GW-1,Math.ceil((P.y+H/Z/2)/TS)+1),list=[];
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++)drawTile(tx,ty,ty*GW+tx,list);
 dr.forEach(d=>{const b=Math.sin(T*6+d.x)>0?-1:0;if(d.t=='hp'){ctx.fillStyle='#000';ctx.fillRect(d.x-4,d.y-4,8,8);ctx.fillStyle='#f33';ctx.fillRect(d.x-3,d.y-3,6,6);ctx.fillStyle='#fff';ctx.fillRect(d.x-1,d.y-2,2,1)}
  else{shadow(d.x,d.y,10);spr(d.t=='pot'?'bag_pink':'bag_'+d.col,d.x,d.y,1.2,0,b)}});
 en.forEach(e=>list.push(e));NP.forEach(n=>list.push(n));if(mode=='nexus')NXD.forEach(d=>list.push(d));list.push(P);list.sort((a,b)=>a.y-b.y);
 list.forEach(o=>{if(o.ob)spr(o.ob,o.x,o.y-3,o.ob=='fountain'?2:1);
  else if(o==P){const bob=P.mv&&Math.sin(T*16)>0?-1:0;shadow(P.x,P.y+3,18);spr(P.c.id,P.x,P.y-2,1,P.face<0,bob,P.hf>0||P.dash>0)}
  else if(o.dc)drawDeco(o);
  else if(o.ui){shadow(o.x,o.y+3,18);spr(o.id,o.x,o.y-2,1.15,0,Math.sin(T*3+o.x)>0?-1:0);ctx.font='bold 7px monospace';ctx.textAlign='center';ctx.fillStyle='#000';ctx.fillText(o.n,o.x+.5,o.y-40.5);ctx.fillStyle='#fd3';ctx.fillText(o.n,o.x,o.y-41);if(o.ui=='quest'&&QS.some(q=>save.st[q.s]>=q.g&&!save.qd[q.id])){ctx.font='bold 12px monospace';ctx.fillStyle='#ff0';ctx.fillText('!',o.x,o.y-50+Math.sin(T*5)*2)}}
  else{const e=o,bob=Math.sin(T*8+e.ph)>0?-1:0,w=18*e.k;shadow(e.x,e.y+3,w);spr(e.id,e.x,e.y-2,e.k,P.x<e.x,bob,e.hf>0||(e.st>0&&Math.sin(T*30)>0)||e.cs==1);
   if(e.cs==1){ctx.font='bold 10px monospace';ctx.textAlign='center';ctx.fillStyle='#f33';ctx.fillText('!',e.x,e.y-w/2-2)}
   const by=e.y+w/2+1;ctx.fillStyle='#000';ctx.fillRect(e.x-10,by-1,20,4);ctx.fillStyle='#400';ctx.fillRect(e.x-9,by,18,2);ctx.fillStyle='#3d3';ctx.fillRect(e.x-9,by,18*Math.max(0,e.hp/e.mx),2);
   if(e.boss){ctx.font='bold 8px monospace';ctx.textAlign='center';ctx.fillStyle='#fd3';ctx.fillText(e.n.toUpperCase(),e.x,e.y-w/2-3)}}});
 pb.forEach(b=>{ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a);ctx.fillStyle='#000';ctx.fillRect(-b.sz*1.8-1,-b.sz*.8-1,b.sz*3.6+2,b.sz*1.6+2);ctx.fillStyle=b.col;ctx.fillRect(-b.sz*1.8,-b.sz*.8,b.sz*3.6,b.sz*1.6);ctx.restore()});
 eb.forEach(b=>{ctx.save();ctx.translate(b.x,b.y);ctx.rotate(T*8);ctx.fillStyle='#000';ctx.fillRect(-b.sz-1,-b.sz-1,b.sz*2+2,b.sz*2+2);ctx.fillStyle=b.col;ctx.fillRect(-b.sz,-b.sz,b.sz*2,b.sz*2);ctx.fillStyle='#fff';ctx.fillRect(-1,-1,2,2);ctx.restore()});
 pt.forEach(p=>{ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,2,2)});
 fxr.forEach(f=>{ctx.strokeStyle='#fff';ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,7);ctx.stroke()});
 ctx.font='bold 8px monospace';ctx.textAlign='center';ft.forEach(f=>{ctx.fillStyle='#000';ctx.fillText(f.s,f.x+.5,f.y+.5);ctx.fillStyle=f.c;ctx.fillText(f.s,f.x,f.y)});
 if(mode=='nexus')nexusFx();ctx.setTransform(1,0,0,1,0,0);hud()}
const bar=(x,y,w,h,v,c,t)=>{ctx.fillStyle='#000';ctx.fillRect(x-2,y-2,w+4,h+4);ctx.fillStyle='#333';ctx.fillRect(x,y,w,h);ctx.fillStyle=c;ctx.fillRect(x,y,w*Math.max(0,Math.min(1,v)),h);if(t)txt(t,x+w/2,y+h-2,Math.max(9,h-1),'#fff','center')};
function txt(s,x,y,sz,col,al){ctx.font='bold '+sz+'px monospace';ctx.textAlign=al||'left';ctx.fillStyle='#000';ctx.fillText(s,x+1,y+1);ctx.fillStyle=col||'#fff';ctx.fillText(s,x,y)}
function btn(x,y,w,h,fn){btns.push({x,y,w,h,fn})}
function button(x,y,w,h,label,fn,col,tc){ctx.fillStyle=col||'#3a2a52';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#a6f';ctx.strokeRect(x,y,w,h);txt(label,x+w/2,y+h/2+4,Math.min(11,h-6),tc||'#fff','center');btn(x,y,w,h,fn)}
function panel(title){const w=Math.min(W-16,540),h=Math.min(H-16,340),x=(W-w)/2,y=(H-h)/2;ctx.fillStyle='rgba(10,8,18,.95)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#a6f';ctx.strokeRect(x,y,w,h);txt(title,x+10,y+20,14,'#fd3');txt('Gold '+save.gold+'   Fame '+save.fame,x+w-40,y+20,11,'#fc6','right');button(x+w-32,y+4,26,20,'X',()=>{ui=null},'#6a2a3a');pan={x,y,w,h};return pan}
function cell(x,y,w,h,it,fn,lab){ctx.fillStyle='#1c1628';ctx.fillRect(x,y,w,h);ctx.strokeStyle=it?TC[it.tier]:'#443';ctx.strokeRect(x,y,w,h);
 if(it){txt('T'+it.tier+' '+SL[SLOT.indexOf(it.slot)],x+3,y+11,9,TC[it.tier]);txt(itemName(it).slice(0,11),x+3,y+23,8,'#fff');txt(itemStat(it),x+3,y+34,8,'#9f9')}else if(lab)txt(lab,x+w/2,y+h/2+3,10,'#556','center');btn(x,y,w,h,fn)}
function row(p,i,l,r,fn,ok){const y=p.y+34+i*28;ctx.fillStyle=ok?'#2a2040':'#1a1424';ctx.fillRect(p.x+8,y,p.w-16,24);ctx.strokeStyle=ok?'#a6f':'#443';ctx.strokeRect(p.x+8,y,p.w-16,24);txt(l,p.x+14,y+16,11,ok?'#fff':'#889');txt(r,p.x+p.w-14,y+16,11,ok?'#fd3':'#778','right');btn(p.x+8,y,p.w-16,24,fn)}
function invUI(){const p=panel('INVENTORY'),cw=64,ch=40;SLOT.forEach((s,i)=>cell(p.x+10+i*(cw+4),p.y+32,cw,ch,P.eq[s],()=>unequip(s),SL[i]));
 P.inv.forEach((it,i)=>cell(p.x+10+(i%4)*(cw+4),p.y+32+ch+12+(i/4|0)*(ch+4),cw,ch,it,()=>invTap(i)));
 const rx=p.x+10+4*(cw+4)+10;txt(P.c.n+' Lv'+P.L,rx,p.y+46,12);txt('DMG x'+(dmgP()/P.c.dmg).toFixed(2),rx,p.y+62,10,'#ddd');txt('DEF '+defP().toFixed(1)+'  HP '+Math.round(mhp()),rx,p.y+75,10,'#ddd');txt('HP Potions '+P.pots+'/6',rx,p.y+88,10,'#f88');txt(save.pack?'Backpack: yes':'Backpack: none',rx,p.y+101,10,'#8cf');
 if(mode=='nexus')button(rx,p.y+112,120,24,sellMode?'SELL MODE: ON':'SELL MODE',()=>{sellMode=!sellMode},sellMode?'#7a2a2a':'#3a2a52');txt('Tap item = equip'+(mode=='nexus'?' / sell':''),rx,p.y+150,9,'#889')}
function shopUI(){const p=panel(ui=='alch'?'ALCHEMIST':ui=='arm'?'ARMORER':ui=='pack'?'PACKMASTER':'QUEST BOARD');
 if(ui=='alch'){row(p,0,'HP Potion  (carry '+P.pots+'/6)','30g',()=>{if(save.gold>=30&&P.pots<6){save.gold-=30;P.pots++}},save.gold>=30&&P.pots<6);
  [['a','Attack'],['d','Defense'],['s','Speed'],['h','Vitality']].forEach((q,i)=>{const c=150+50*P.b[q[0]];row(p,i+1,'Elixir of '+q[1]+'  (+'+P.b[q[0]]+'/10)',c+'g',()=>{if(save.gold>=c&&P.b[q[0]]<10){save.gold-=c;P.b[q[0]]++;P.hp=Math.min(P.hp,mhp())}},save.gold>=c&&P.b[q[0]]<10)})}
 else if(ui=='arm'){stock.forEach((it,i)=>{const c=it.tier*70;row(p,i,'T'+it.tier+' '+itemName(it)+'  '+itemStat(it),c+'g',()=>{const f=P.inv.indexOf(null);if(save.gold>=c&&f>=0&&!it.sold){save.gold-=c;P.inv[f]=it;it.sold=1;save.st.maxtier=Math.max(save.st.maxtier,it.tier)}},save.gold>=c&&!it.sold&&P.inv.includes(null))});txt('Armorer stock changes each visit to the Nexus.',p.x+14,p.y+p.h-14,10,'#889')}
 else if(ui=='pack')row(p,0,save.pack?'Backpack (owned: +8 slots)':'Buy Backpack (+8 inventory slots)',save.pack?'OWNED':'400g',()=>{if(!save.pack&&save.gold>=400){save.gold-=400;save.pack=1;P.inv.push(...new Array(8).fill(null))}},!save.pack&&save.gold>=400);
 else QS.forEach((q,i)=>{const v=Math.min(q.g,save.st[q.s]),done=v>=q.g,cd=save.qd[q.id];row(p,i,q.t+'  ('+v+'/'+q.g+')',cd?'CLAIMED':done?'CLAIM +'+q.fame+'f +'+q.gold+'g':'+'+q.fame+'f +'+q.gold+'g',()=>{if(done&&!cd){save.qd[q.id]=1;save.fame+=q.fame;save.gold+=q.gold;store()}},done&&!cd)});
 store()}
function mini(){const s=84,x0=W-s-10,y0=34,k=s/WS;ctx.fillStyle='#000';ctx.fillRect(x0-2,y0-2,s+4,s+4);ctx.drawImage(mmc,x0,y0,s,s);
 en.forEach(e=>{ctx.fillStyle=e.boss?'#ff0':'#f33';const z=e.boss?4:2;ctx.fillRect(x0+e.x*k-z/2,y0+e.y*k-z/2,z,z)});
 ctx.fillStyle='#fff';ctx.fillRect(x0+P.x*k-2,y0+P.y*k-2,4,4);ctx.strokeStyle='#000';ctx.strokeRect(x0+P.x*k-2,y0+P.y*k-2,4,4)}
function arrow(){const b=en.find(e=>e.boss);if(!b)return;const dx=b.x-P.x,dy=b.y-P.y;if(Math.abs(dx)*Z<W/2-30&&Math.abs(dy)*Z<H/2-30)return;
 const a=Math.atan2(dy,dx),c=Math.cos(a),s=Math.sin(a),t=Math.min((W/2-30)/Math.max(.01,Math.abs(c)),(H/2-40)/Math.max(.01,Math.abs(s))),x=W/2+c*t,y=H/2+s*t;
 ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='#000';ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-8,-10);ctx.lineTo(-8,10);ctx.fill();ctx.fillStyle='#fd3';ctx.beginPath();ctx.moveTo(11,0);ctx.lineTo(-5,-7);ctx.lineTo(-5,7);ctx.fill();ctx.restore();
 txt(b.n.toUpperCase()+' '+Math.round(Math.hypot(dx,dy)/16)+' tiles',x,y+(y<H/2?24:-14),11,'#fd3','center')}
const joy={m:null,a:null},AB=()=>({x:W-60,y:H-60,r:38});
function hud(){bar(10,10,W/3,14,P.hp/mhp(),'#e33',Math.ceil(P.hp)+'/'+Math.ceil(mhp()));bar(10,32,W/3,12,P.mp/mmp(),'#38f',Math.floor(P.mp)+'/'+mmp());bar(10,52,W/3,8,P.xp/(P.L*40),'#fd3');
 txt(P.c.n+' Lv'+P.L,10,76,12);txt('ATT '+P.b.a+'  DEF '+P.b.d+'  SPD '+P.b.s+'  VIT '+P.b.h,10,90,10,'#ddd');txt('Kills '+P.k+'   Gold '+save.gold,10,103,10,'#fd3');
 const bi=bioAt(P.x,P.y),zn=mode=='nexus'?'NEXUS':bi==6?'Godlands':bi==4?'Forest':bi==5?'Mountains':bi<2?'Shallows':zoneAt(P.x,P.y)==0?'Beach':zoneAt(P.x,P.y)==1?'Plains':'Highlands';
 txt(zn,W-10,24,13,'#fff','right');
 if(mode=='realm'){mini();arrow();button(W-94,124,84,18,'NEXUS',()=>{if(T<nexArm){enterNexus()}else{nexArm=T+2.5;note('Tap NEXUS again to leave')}},'#2a2a5a')}
 if(msg)txt(msg,W/2,70,18,'#fd3','center');
 for(let i=0;i<4;i++){const x=W/2-66+i*34,y=H-40,it=P.eq[SLOT[i]];ctx.fillStyle='#000';ctx.fillRect(x-1,y-1,32,32);ctx.fillStyle='#2a2438';ctx.fillRect(x,y,30,30);
  txt(SL[i],x+3,y+11,9,'#778');if(it){ctx.fillStyle=TC[it.tier];ctx.fillRect(x+7,y+8,16,14);ctx.strokeStyle='#000';ctx.strokeRect(x+7,y+8,16,14);txt('T'+it.tier,x+15,y+28,9,TC[it.tier],'center')}btn(x,y,30,30,()=>{ui=ui=='inv'?null:'inv'})}
 button(W-150,H-50,44,32,'BAG',()=>{ui=ui=='inv'?null:'inv'},'#3a2a52');
 ctx.beginPath();ctx.arc(W-60,H-125,22,0,7);ctx.fillStyle='rgba(200,40,40,.6)';ctx.fill();txt('HP x'+P.pots,W-60,H-121,10,'#fff','center');btn(W-82,H-147,44,44,usePot);
 const nb=nearBag();if(nb&&!ui)nb.items.forEach((it,i)=>{const bw=100,b={x:W/2-nb.items.length*bw/2+i*bw+2,y:H-96,w:bw-4,h:42},cur=P.eq[it.slot],better=!cur||it.tier>cur.tier;ctx.fillStyle='rgba(0,0,0,.8)';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.strokeStyle=TC[it.tier];ctx.lineWidth=2;ctx.strokeRect(b.x,b.y,b.w,b.h);ctx.lineWidth=1;
  txt('T'+it.tier+' '+it.slot.toUpperCase(),b.x+4,b.y+12,10,TC[it.tier]);txt(itemName(it),b.x+4,b.y+25,9,'#fff');txt(itemStat(it),b.x+4,b.y+37,9,better?'#8f8':'#f88');btn(b.x,b.y,b.w,b.h,()=>takeItem(nb,i))});
 if(mode=='nexus'&&!ui){const n=NP.find(q=>dist(q,P)<36);if(n)button(W/2-70,H-96,140,34,'TALK: '+n.n,()=>{ui=n.ui},'#5a3a82');else txt('Walk into the glowing portal to enter the Realm',W/2,H-60,11,'#cbf','center')}
 if(ui=='inv')invUI();else if(ui)shopUI();else pan=null;
 const a=AB();ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,7);ctx.fillStyle=P.mp>=P.c.ab.mp?'rgba(80,120,255,.6)':'rgba(80,80,80,.5)';ctx.fill();txt(P.c.ab.n,a.x,a.y+4,10,'#fff','center');
 for(const j of[joy.m,joy.a])if(j){ctx.strokeStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.arc(j.ox,j.oy,40,0,7);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.arc(j.ox+j.dx*40,j.oy+j.dy*40,16,0,7);ctx.fill()}}
const reqOk=c=>c.req.every(r=>(save.best[r[0]]||0)>=r[1]);
function cards(){const cols=Math.max(1,Math.min(5,Math.floor((W-10)/150))),cw=(W-16)/cols-6,ch=Math.min(116,(H-84)/Math.ceil(CL.length/cols)-6);return CL.map((c,i)=>({c,x:8+(i%cols)*(cw+6),y:64+(i/cols|0)*(ch+6),w:cw,h:ch}))}
function cardTap(c){if(save.un.includes(c.id)){start(c);return}if(reqOk(c)&&save.fame>=c.cost){save.fame-=c.cost;save.un.push(c.id);store()}}
function menu(){btns.length=0;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#120d18';ctx.fillRect(0,0,W,H);txt('REALM OF MYTHS',W/2,28,22,'#fd3','center');txt('Fame '+save.fame+'   Gold '+save.gold+'     tap a hero to enter the Nexus',W/2,48,11,'#ccc','center');
 cards().forEach(k=>{const c=k.c,u=save.un.includes(c.id),ok=reqOk(c),can=ok&&save.fame>=c.cost;ctx.fillStyle=u?'#2a1d3a':'#1a1422';ctx.fillRect(k.x,k.y,k.w,k.h);ctx.strokeStyle=u?'#a6f':can?'#fd3':'#444';ctx.strokeRect(k.x,k.y,k.w,k.h);
  ctx.fillStyle='#0c0814';ctx.fillRect(k.x+5,k.y+5,58,58);ctx.strokeStyle=u?'#a6f':'#333';ctx.strokeRect(k.x+5,k.y+5,58,58);
  ctx.globalAlpha=u?1:.3;spr(c.id,k.x+34,k.y+36,3,0,u&&Math.sin(Date.now()/250)>0?-1:0);ctx.globalAlpha=1;
  txt(c.n,k.x+68,k.y+18,12);txt(c.role,k.x+68,k.y+30,10,'#fc6');if(u)txt('Best Lv '+(save.best[c.id]||0),k.x+68,k.y+43,10,'#8f8');txt('HP'+c.hp+' DMG'+c.dmg,k.x+68,k.y+55,9,'#9d9');
  txt(c.wn,k.x+6,k.y+k.h-30,9,'#fc6');txt(c.ab.n,k.x+6,k.y+k.h-19,9,'#8af');
  if(u)txt('PLAY',k.x+k.w-6,k.y+k.h-6,12,'#8f8','right');
  else{ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(k.x+1,k.y+66,k.w-2,k.h-67);txt(c.req.map(r=>CN(r[0])+' Lv'+r[1]+' ('+(save.best[r[0]]||0)+')').join(', '),k.x+6,k.y+k.h-30,9,ok?'#8f8':'#f88');txt(can?'UNLOCK '+c.cost+'f':c.cost+' fame',k.x+k.w-6,k.y+k.h-6,12,can?'#fd3':'#f66','right')}
  btn(k.x,k.y,k.w,k.h,()=>cardTap(c))})}
function dead(){ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(0,0,0,.8)';ctx.fillRect(0,0,W,H);txt('YOU DIED',W/2,H/2-50,30,'#f44','center');txt(P.c.n+' Lv'+P.L+'  Kills '+P.k+'  Bosses '+P.boss,W/2,H/2-15,14,'#fff','center');txt('+'+gain+' fame  (total '+save.fame+')',W/2,H/2+15,16,'#fd3','center');txt('Your items are lost. Tap to continue',W/2,H/2+50,13,'#aaa','center')}
function tap(x,y){if(scene=='dead'){scene='menu';return true}
 for(let i=btns.length-1;i>=0;i--){const b=btns[i];if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){b.fn();return true}}
 if(scene=='menu')return true;
 if(ui&&pan&&x>=pan.x&&x<=pan.x+pan.w&&y>=pan.y&&y<=pan.y+pan.h)return true;
 return false}
function jset(j,t){let dx=t.clientX-j.ox,dy=t.clientY-j.oy;const l=Math.hypot(dx,dy);if(l>40){dx=dx/l*40;dy=dy/l*40}j.dx=dx/40;j.dy=dy/40}
cv.addEventListener('touchstart',e=>{e.preventDefault();for(const t of e.changedTouches){if(tap(t.clientX,t.clientY))continue;
 const a=AB();if(Math.hypot(t.clientX-a.x,t.clientY-a.y)<a.r){ability();continue}
 const j={id:t.identifier,ox:t.clientX,oy:t.clientY,dx:0,dy:0};if(t.clientX<W/2)joy.m=j;else joy.a=j}},{passive:false});
cv.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches){if(joy.m&&joy.m.id==t.identifier)jset(joy.m,t);if(joy.a&&joy.a.id==t.identifier)jset(joy.a,t)}},{passive:false});
function tend(e){for(const t of e.changedTouches){if(joy.m&&joy.m.id==t.identifier)joy.m=null;if(joy.a&&joy.a.id==t.identifier)joy.a=null}}
cv.addEventListener('touchend',tend);cv.addEventListener('touchcancel',tend);
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=1;if(scene!='play')return;if(e.code=='Space')ability();if(e.key=='i')ui=ui=='inv'?null:'inv';if(e.key=='h')usePot()});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
cv.addEventListener('mousedown',e=>{if(!tap(e.clientX,e.clientY)){mouse.d=1;mouse.x=e.clientX;mouse.y=e.clientY}});addEventListener('mouseup',()=>{mouse.d=0;if(P)P.shoot=0});
cv.addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY});
let last=performance.now();
function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;
 if(scene=='menu')menu();else{if(scene=='play'){
  P.mx=joy.m?joy.m.dx:0;P.my=joy.m?joy.m.dy:0;
  if(joy.a&&Math.hypot(joy.a.dx,joy.a.dy)>.2){P.ax=joy.a.dx;P.ay=joy.a.dy;P.shoot=1}else if(!mouse.d)P.shoot=0;
  upd(dt)}draw();if(scene=='dead')dead()}
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
