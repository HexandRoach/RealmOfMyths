let save=JSON.parse(localStorage.getItem('mld2')||localStorage.getItem('mld')||'null')||{};
save.fame=save.fame||0;save.gold=save.gold||0;save.pack=save.pack||0;save.best=save.best||{};save.qd=save.qd||{};save.st=Object.assign({kills:0,maxlv:0,bosses:0,maxtier:0,god:0,dungeons:0,maxed:0,realms:0,stars:0},save.st||{});save.vault=save.vault||new Array(16).fill(null);save.bf=save.bf||{};save.deaths=save.deaths||0;
if(!save.un)save.un=['goblin','skeleton'];
const MIG={thunderbird:'shaman',hydra:'dryad',dragon:'dragonkin'};save.un=save.un.map(i=>MIG[i]||i);for(const k in MIG)if(save.best[k]){save.best[MIG[k]]=Math.max(save.best[MIG[k]]||0,save.best[k]);delete save.best[k]}
const store=()=>localStorage.setItem('mld2',JSON.stringify(save));
let scene='menu',mode='realm',P,pb=[],eb=[],en=[],dr=[],pt=[],ft=[],fxr=[],T=0,spT=0,msg='',gain=0,shake=0,keys={},mouse={x:0,y:0,d:0},btns=[],ui=null,pan=null,sellMode=false,NP=[],stock=[],nexArm=0;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const tr=s=>P.eq[s]?P.eq[s].tier:0;
const eff=(i,s)=>P.c.st[i]*(.35+.45*(P.L-1)/19+.2*Math.min(1,P.b[s]/10)), mhp=()=>(eff(0,'l')*.3+tr('ring')*8)*startAdj(0)+FXa('hp'), mmp=()=>(40+eff(1,'m')*.4)*startAdj(1), dmgP=()=>P.c.wd*(.5+eff(2,'a')/50)*(1+.14*(tr('weapon')-1))*FXm('dmg'), defP=()=>eff(3,'d')*.35+tr('armor')*3+FXa('def'), spdP=()=>(52+.62*eff(4,'s'))*FXm('spd'), rateP=()=>(1.5+6.5*eff(5,'x')/75)*P.c.wr*FXm('rate'), regenP=()=>.6+.05*eff(6,'h')+FXa('hpreg'), mregP=()=>(1.5+.12*eff(7,'w'))*FXm('mreg'), apP=()=>(1+.12*(tr('ability')-1))*FXm('ap');
QS.push({id:'d1',t:'Clear a dungeon',s:'dungeons',g:1,fame:40,gold:300},{id:'d5',t:'Clear 5 dungeons',s:'dungeons',g:5,fame:150,gold:1000},{id:'m1',t:'Max a stat',s:'maxed',g:1,fame:40,gold:300},{id:'m8',t:'Reach 8/8',s:'maxed',g:8,fame:300,gold:2000},{id:'rc',t:'Close a realm',s:'realms',g:1,fame:120,gold:800},{id:'st',t:'Earn a class star',s:'stars',g:1,fame:50,gold:300});
const RM={score:0,stage:0,need:1800};let DG={},RET={x:0,y:0},goDun=-1,FB=[],newStar=false;
const CAPS={goblin:{s:14,x:14,d:6},skeleton:{x:13,w:12,d:6},minotaur:{d:14,a:12,s:6,w:6},medusa:{w:14,m:14,d:6},banshee:{a:12,w:14,d:6},kitsune:{s:14,x:14,h:6},anubis:{d:12,w:12,a:12},shaman:{a:14,w:14,d:6},dryad:{w:14,h:12,a:6},dragonkin:{d:14,a:14,s:6,x:6}};
const cap=s=>10;
const STATS=[['a','Attack'],['d','Defense'],['s','Speed'],['h','Vitality'],['x','Dexterity'],['w','Wisdom'],['l','Life'],['m','Mana']];
const NAMES={a:'ATTACK',d:'DEFENSE',s:'SPEED',h:'VITALITY',x:'DEXTERITY',w:'WISDOM',l:'LIFE',m:'MANA'};
const maxed=s=>P.b[s]>=cap(s),count8=()=>STATS.filter(q=>maxed(q[0])).length;
function chkMax(){save.st.maxed=Math.max(save.st.maxed,count8())}
const STH=[20,100,250,500,1000],starsOf=id=>STH.filter(t=>(save.bf[id]||0)>=t).length,starStr=id=>'★'.repeat(starsOf(id))+'☆'.repeat(5-starsOf(id));
const EVB=[Object.assign({ev:1},BOSSES[0]),Object.assign({ev:1},BOSSES[1]),{ev:1,fin:1,id:'lich',n:'The Mad Lord',hp:9000,spd:26,dmg:34,xp:1200,mvt:'chase',atk:'boss3',t:3,r:14,k:3,boss:1,lc:1}];
function spawnEvent(){const B=EVB[RM.stage];for(let k=0;k<20;k++){const bx=P.x+Math.cos(k)*200,by=P.y+Math.sin(k)*200;if(canMove(bx,by,12)){add(B,bx,by);RM.stage++;shake=.6;note(B.n.toUpperCase()+' HAS AWAKENED!');return}}}
function bossDeath(e){if(mode=='realm'){if(e.ev)dr.push({x:e.x,y:e.y-16,t:'dport',k:Math.random()*4|0,l:150});if(e.fin){P.realms++;save.st.realms++;RM.score=0;RM.stage=0;note('REALM CLEARED!')}}
 else if(mode=='dungeon'&&e.dun){DG.d.pots.forEach((s,i)=>dr.push({x:e.x+i*10-5,y:e.y+14,t:'pot',s,l:120}));P.dun++;save.st.dungeons++;note('DUNGEON CLEARED!')}}
function start(c){P={c,x:0,y:0,L:1,xp:0,hp:1,mp:100,cd:0,k:0,boss:0,dash:0,hf:0,hit:0,pots:2,b:{a:0,d:0,s:0,h:0,x:0,w:0,l:0,m:0},dun:0,realms:0,inv:new Array(8+(save.pack?8:0)).fill(null),
 eq:{weapon:{slot:'weapon',tier:1,nm:c.wn},ability:{slot:'ability',tier:1,nm:'Novice '+c.ab.n},armor:{slot:'armor',tier:1},ring:{slot:'ring',tier:1}},ax:1,ay:0,mx:0,my:0,face:1,mv:0,shoot:0};P.hp=mhp();P.mp=mmp();
 save.best[c.id]=Math.max(save.best[c.id]||0,1);enterNexus();scene='play'}
function clearAll(){pb=[];eb=[];en=[];dr=[];pt=[];ft=[];fxr=[];shake=0;ui=null;sellMode=false}
function enterNexus(){restoreBC();clearAll();useWorld(NX);mode='nexus';P.x=SX;P.y=SY;P.hp=mhp();P.mp=mmp();store();
 stock=[];for(let i=0;i<4;i++)stock.push({slot:SLOT[i],tier:2+(Math.random()*3|0)});
 NP=[{id:'npc_alch',n:'Alchemist',x:13*TS+8,y:18*TS+6,ui:'alch'},{id:'npc_smith',n:'Armorer',x:34*TS+8,y:18*TS+6,ui:'arm'},{id:'npc_pack',n:'Packmaster',x:13*TS+8,y:30*TS+6,ui:'pack'},{id:'npc_quest',n:'Quest Giver',x:34*TS+8,y:30*TS+6,ui:'quest'},{id:'bag_blue',n:'Vault',x:26*TS+8,y:34*TS+2,ui:'vault',hid:1}]}
function enterRealm(){clearAll();useWorld(R);mode='realm';P.x=SX;P.y=SY;NP=[];RM.score=0;RM.stage=0;note('Entered the Realm')}
function bul(L,x,y,a,v,d,o){L.push(Object.assign({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,d,life:(o.rg||300)/v,hit:[],a},o))}
function fire(){const s=P.c.sh,a=Math.atan2(P.ay,P.ax);for(let i=0;i<s.n;i++)bul(pb,P.x,P.y,a+(i-(s.n-1)/2)*s.sp,s.v,dmgP(),{rg:s.rg,col:s.col,sz:s.sz,pi:s.pi,fx:s.fx,wv:s.wv,wp:i*3.14})}
function ring(r){fxr.push({x:P.x,y:P.y,r,l:.3})}
function ability(){if(mode=='nexus')return;const k=P.c.ab,m=Math.round(k.mp*(1-.025*P.b.w)*FXm('mcost'));if(P.mp<m)return;P.mp-=m;const a=Math.atan2(P.ay,P.ax),D=dmgP()*apP();
 switch(k.k){case'dash':P.dash=.3;P.dx=P.ax;P.dy=P.ay;break;
 case'nova':for(let i=0;i<18;i++)bul(pb,P.x,P.y,i/18*6.283,220,D*1.6,{rg:140,col:P.c.sh.col,sz:3,pi:1});break;
 case'stomp':en.forEach(e=>{if(dist(e,P)<95){hurt(e,D*3);e.st=1.5}});ring(95);break;
 case'stun':en.forEach(e=>{if(dist(e,P)<180){hurt(e,D);e.st=e.boss?1:3}});ring(180);break;
 case'bolt':en.forEach(e=>{if(dist(e,P)<200)hurt(e,D*4)});ring(200);break;
 case'heal':P.hp=Math.min(mhp(),P.hp+70);break;
 case'tp':for(let d=140;d>0;d-=20)if(canMove(P.x+P.ax*d,P.y+P.ay*d,4)){P.x+=P.ax*d;P.y+=P.ay*d;break}break;
 case'breath':for(let i=0;i<10;i++)bul(pb,P.x,P.y,a+(i-4.5)*.1,260,D*1.5,{rg:130,col:'#fa3',sz:4,pi:1,fx:'burn'});break}}
function usePot(){if(P.pots>0&&P.hp<mhp()){P.pots--;P.hp=Math.min(mhp(),P.hp+100);ft.push({x:P.x,y:P.y-14,s:'+100',c:'#f66',l:.8})}}
function rollTier(base){const r=Math.random();
 if(base<=6){const u=Math.random();if(u<.32)return 1;if(u<.64)return 2;return Math.max(3,Math.min(8,base+(r<.04?2:r<.2?1:r<.6?0:r<.88?-1:-2)))}
 return Math.max(1,Math.min(8,base+(r<.04?2:r<.2?1:r<.6?0:r<.88?-1:-2)))}
function startAdj(k){const t=globalThis.BAL&&P&&P.c&&BAL[P.c.id];if(!t)return 1;const fade=Math.max(0,1-(P.L-1)/14);return 1-(1-t[k])*fade}
function bagCol(items){const m=Math.max(...items.map(i=>i.tier));return m>=8?'white':m>=6?'blue':m>=4?'purple':'brown'}
function mkBag(x,y,base,n){const items=[];for(let i=0;i<n;i++)items.push({slot:SLOT[Math.random()*4|0],tier:rollTier(base)});return{x,y,t:'bag',items,col:bagCol(items),l:60}}
function potion(x,y){return{x,y,t:'pot',s:'adshxwlm'[Math.random()*8|0],l:90}}
function hurt(e,d){if(e.dead)return;e.hp-=d;e.hf=.08;if(d>=1)ft.push({x:e.x+Math.random()*8-4,y:e.y-e.r,s:Math.round(d),c:'#fff',l:.6});
 if(e.hp<=0){e.dead=1;P.k++;save.st.kills++;gainXp(e.xp);if(mode=='realm'){RM.score+=e.xp;if(!e.boss&&Math.random()<.003*(e.t+1))dr.push({x:e.x,y:e.y,t:'dport',k:Math.random()*4|0,l:120})}const g=Math.ceil(e.xp/4);save.gold+=g;ft.push({x:e.x,y:e.y-8,s:'+'+g+'g',c:'#fd3',l:.8});
  if(e.boss){P.boss++;save.st.bosses++;shake=.5;bossDeath(e)}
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
 if(RM.stage<3&&RM.score>=RM.need*(RM.stage+1)/3&&!en.some(e=>e.boss)){spawnEvent();return}
 const tt=zoneAt(x,y),o=EN.filter(e=>e.t<=tt&&e.t>=tt-1),t=o[Math.random()*o.length|0],n=t.pk[0]+(Math.random()*(t.pk[1]-t.pk[0]+1)|0);
 for(let i=0;i<n;i++){const px=x+Math.random()*36-18,py=y+Math.random()*36-18;if(t.fl?!solid(px,py)||bioAt(px,py)<2:canMove(px,py,5))add(t,px,py)}}
function die(){FB=[];FB.push(['Level '+P.L+' / '+P.k+' kills / '+P.boss+' bosses',Math.floor(P.L*4+P.k*.5+P.boss*25)]);
 const mx=count8();if(mx)FB.push(['Maxed stats x'+mx,mx*40]);if(mx==8)FB.push(['8/8 Master',200]);
 if(P.dun)FB.push(['Dungeons cleared x'+P.dun,P.dun*30]);if(P.realms)FB.push(['Realms closed x'+P.realms,P.realms*100]);
 const t8=SLOT.filter(s=>tr(s)>=8).length;if(t8)FB.push(['Tier 8 gear x'+t8,t8*25]);
 if(!save.deaths)FB.push(['Ancestor (first death)',20]);
 gain=FB.reduce((a,b)=>a+b[1],0);save.fame+=gain;save.deaths++;
 const old=starsOf(P.c.id);save.bf[P.c.id]=Math.max(save.bf[P.c.id]||0,gain);newStar=starsOf(P.c.id)>old;save.st.stars=Math.max(save.st.stars,CL.reduce((a,c)=>a+starsOf(c.id),0));store();scene='dead'}
function hitP(d){const src=HITSRC;HITSRC=null;const x=Math.max(d*.25,d-defP())*FXm('taken');P.hp-=x;if(src&&globalThis.STATUS)STATUS.onHit(src,x);P.hf=.1;ft.push({x:P.x,y:P.y-12,s:Math.round(x),c:'#f44',l:.7})}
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
 case'boss3':for(let i=0;i<6;i++)bul(eb,e.x,e.y,e.sa=(e.sa||0)+.22+i*1.0472,v,m,{rg:380,col:'#f5f',sz:4});e.cd=.2;e.sp3=(e.sp3||0)+.2;if(e.sp3>=3){e.sp3=0;for(let i=0;i<20;i++)bul(eb,e.x,e.y,i*.314,v*1.1,m,{rg:380,col:'#ff3',sz:4})}break;
 case'boss2':for(let i=0;i<4;i++)bul(eb,e.x,e.y,e.sa=(e.sa||0)+.3+i*1.57,v,m,{rg:350,col:'#8f8',sz:4});e.cd=.18;e.sp2=(e.sp2||0)-.18;if(e.sp2<=-6){e.sp2=0;for(let i=0;i<3;i++)add(EN.find(q=>q.id=='spider'),e.x+i*10-10,e.y+14)}break}}
let HITSRC=null;
function FXm(k){return globalThis.STATUS?STATUS.mul(k):1}
function FXa(k){return globalThis.STATUS?STATUS.plus(k):0}
function upd(dt){T+=dt;shake=Math.max(0,shake-dt);if(P.hf>0)P.hf-=dt;
 let mx=(keys.d?1:0)-(keys.a?1:0)+P.mx,my=(keys.s?1:0)-(keys.w?1:0)+P.my;const ml=Math.hypot(mx,my);if(ml>1){mx/=ml;my/=ml}
 P.mv=ml>.1;if(Math.abs(mx)>.2)P.face=mx<0?-1:1;
 let sp=spdP()*(bioAt(P.x,P.y)==1?.6:1);if(P.dash>0){P.dash-=dt;sp*=3.5;mx=P.dx;my=P.dy;P.sx=mx;P.sy=my}else{if(P.sx===undefined)P.sx=P.sy=0;const k=1-Math.exp(-dt*(ml>.1?15:22));P.sx+=(mx-P.sx)*k;P.sy+=(my-P.sy)*k;if(ml<=.1&&Math.hypot(P.sx,P.sy)<.03)P.sx=P.sy=0;mx=P.sx;my=P.sy}
 mv(P,mx*sp*dt,my*sp*dt,4);
 if(mouse.d){const a=Math.atan2(mouse.y-H/2,mouse.x-W/2);P.ax=Math.cos(a);P.ay=Math.sin(a);P.shoot=1}
 if(P.shoot&&Math.abs(P.ax)>.1)P.face=P.ax<0?-1:1;
 P.mp=Math.min(mmp(),P.mp+mregP()*dt);P.hp=Math.min(mhp(),P.hp+regenP()*dt);
 if(mode=='nexus'){P.hp=mhp();if(bioAt(P.x,P.y)==9&&!globalThis.SOCIAL)enterRealm();pt=pt.filter(p=>p.l>0);return}
 if(mode=='dungeon'&&bioAt(P.x,P.y)==9&&!globalThis.SOCIAL){exitDungeon();return}
 if(bioAt(P.x,P.y)==6)save.st.god=1;
 P.cd-=dt;if(P.shoot&&P.cd<=0){fire();P.cd=1/rateP()}
 spT-=dt;if(mode=='realm'&&spT<=0&&en.length<70){spawn();spT=.5}
 pb.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;
  for(const e of en){if(e.dead||b.hit.includes(e)||Math.hypot(e.x-b.x,e.y-b.y)>e.r+b.sz)continue;
   b.hit.push(e);hurt(e,b.d);
   if(b.fx=='stun')e.st=.8;if(b.fx=='burn'){e.bn=3;e.bd=b.d/4}
   if(b.fx=='splash')en.forEach(o=>{if(o!=e&&dist(o,e)<45)hurt(o,b.d*.5)});
   if(b.fx=='chain'){const o=en.filter(o=>!o.dead&&o!=e&&dist(o,e)<100).sort((p,q)=>dist(p,e)-dist(q,e))[0];if(o){hurt(o,b.d*.6);fxr.push({x:o.x,y:o.y,r:8,l:.15})}}
   if(!b.pi){b.life=0;break}}});
 en.forEach(e=>{if(e.hf>0)e.hf-=dt;if(e.bn>0){e.bn-=dt;hurt(e,e.bd*dt)}if(e.st>0){e.st-=dt;return}
  const d=dist(e,P),a=Math.atan2(P.y-e.y,P.x-e.x);moveE(e,dt,d,a);
  if(e.atk=='none'&&d<e.r+7&&P.dash<=0&&e.cs!=1){P.hit-=dt;if(P.hit<=0){HITSRC=e;hitP(e.dmg);P.hit=.5}}
  e.cd-=dt;atkE(e,d,a)});
 eb.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(P.dash<=0&&Math.hypot(P.x-b.x,P.y-b.y)<b.sz+5){HITSRC=b;hitP(b.d);b.life=0}});
 dr=dr.filter(d=>{d.l-=dt;if(d.l<=0)return false;
  if(d.t=='dport'){if(!globalThis.SOCIAL&&dist(d,P)<12){goDun=d.k;return false}return true}
  if(d.t!='bag'&&dist(d,P)<14){if(d.t=='hp'){if(P.pots<6)P.pots++;else P.hp=Math.min(mhp(),P.hp+50)}else if(P.b[d.s]<cap(d.s)){P.b[d.s]++;note('+1 '+NAMES[d.s]);chkMax()}return false}return true});
 if(goDun>=0){const k=goDun;goDun=-1;enterDungeon(k);return}
 pt.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt});pt=pt.filter(p=>p.l>0);
 ft.forEach(f=>{f.y-=18*dt;f.l-=dt});ft=ft.filter(f=>f.l>0);
 pb=pb.filter(b=>b.life>0);eb=eb.filter(b=>b.life>0);en=en.filter(e=>!e.dead&&(mode=='dungeon'||dist(e,P)<700));fxr.forEach(f=>f.l-=dt);fxr=fxr.filter(f=>f.l>0);
 if(P.hp<=0)die()}

