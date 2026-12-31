// petsx.js: a roster of 24 pets where every pet is its own species with its own sprite and its own ability (no recolours). The old colour forms became their own species, and eight more were added.
(function(){
'use strict';
if(typeof PKD==='undefined'||typeof EXTRAS==='undefined')return;
const SP=[
 {id:'dusk',n:'Dusk Moth',role:'Veilweaver',d:'Halves damage for a while when you are hurt',c:'#7a5ab8',c2:'#ffe0ff'},
 {id:'wisp',n:'Cinder Wisp',role:'Arsonist',d:'Leaves burning flames behind it',c:'#ff9a4a',c2:'#ffe0b0'},
 {id:'fairy',n:'Aurora Fairy',role:'Warder',d:'Wraps you in a shield that absorbs damage',c:'#6affff',c2:'#e8ffff'},
 {id:'frost',n:'Frost Wolfling',role:'Freezer',d:'Howls to freeze nearby foes',c:'#8ad0ff',c2:'#e0f4ff'},
 {id:'venom',n:'Venom Cub',role:'Poisoner',d:'Spits poison that burns over time',c:'#7aff7a',c2:'#d8ffd8'},
 {id:'void',n:'Void Hound',role:'Gravedigger',d:'Pulls foes in with a rift and hurts them',c:'#4a2a6a',c2:'#c090ff'},
 {id:'jade',n:'Jade Jay',role:'Treasure Hunter',d:'Kills may drop an extra loot bag',c:'#4aff9a',c2:'#d0ffe8'},
 {id:'rose',n:'Rose Hummer',role:'Songbird',d:'Heals you a little for every kill',c:'#ff8ab8',c2:'#ffe0ee'},
 {id:'sun',n:'Sun Raven',role:'Stormcaller',d:'Calls down sun bolts on distant foes',c:'#2a2a3a',c2:'#ffd23a'},
 {id:'obsidian',n:'Obsidian Beetle',role:'Thornback',d:'Reflects damage onto attackers',c:'#3a3a5a',c2:'#c0c0e0'},
 {id:'ruby',n:'Ruby Scarab',role:'Nova',d:'Releases a ring of piercing shots',c:'#7a1a2a',c2:'#ff4a5a'},
 {id:'opal',n:'Opal Guardian',role:'Sentinel',d:'Blocks a hit every few seconds',c:'#e0e0ff',c2:'#c8b8ff'},
 {id:'owl',n:'Moon Owl',role:'Sage',d:'Restores your mana over time',c:'#9ab0ff',c2:'#eef2ff'},
 {id:'drake',n:'Ember Drakeling',role:'Breather',d:'Scorches foes close to it',c:'#ff7a3a',c2:'#ffd070'},
 {id:'fox',n:'Spirit Fox',role:'Siphoner',d:'Kills may restore your mana',c:'#ff9a4a',c2:'#fff0d8'},
 {id:'golem',n:'Pebble Golem',role:'Quaker',d:'Stomps the ground to stun foes',c:'#8a8a8a',c2:'#b6ff7a'},
 {id:'phoenix',n:'Phoenix Chick',role:'Rescuer',d:'Heals you when your health is low',c:'#ff6a30',c2:'#ffd23a'},
 {id:'bat',n:'Hex Bat',role:'Drainer',d:'Drains a foe and heals you',c:'#6a3a8a',c2:'#e060ff'},
 {id:'jelly',n:'Tide Jelly',role:'Slower',d:'Slows foes that drift near it',c:'#6ad0ff',c2:'#e8ffff'},
 {id:'imp',n:'Cinder Imp',role:'Scavenger',d:'Kills may drop potions',c:'#d84a2a',c2:'#ffb060'}];
const NEWID={};SP.forEach(s=>NEWID[s.id]=1);
const ALL=['lumen','fang','magpie','aegis'].concat(SP.map(s=>s.id)),ALLID={};ALL.forEach(i=>ALLID[i]=1);
function art(id,f,g,c,c2){const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)},M=(x,y,w,h,col)=>{R(x,y,w,h,col);R(14-x-w,y,w,h,col)};g.clearRect(0,0,14,14);const w2=f%2;
 if(id==='dusk'){const wu=[5,4,2,4][f];R(6,4,2,7,'#3a2a4a');R(6,3,2,2,'#3a2a4a');R(4,1,1,1,'#3a2a4a');R(9,1,1,1,'#3a2a4a');R(5,2,1,1,'#3a2a4a');R(8,2,1,1,'#3a2a4a');M(6-wu,3,wu,4,c);M(6-Math.max(1,wu-1),7,Math.max(1,wu-1),3,c);if(wu>=4){M(6-wu+1,4,1,1,c2);M(5,8,1,1,c2)}}
 else if(id==='wisp'){const wt=[0,1,2,3,3,4,4,4,3,3,2];for(let i=0;i<wt.length;i++){const y=2+i,sw=y<7?Math.round(Math.sin(f*1.57+y*.6)*1):0,hw=wt[i];R(7-hw+sw,y,Math.max(1,hw*2),1,c);if(i>=4)R(7-Math.max(1,hw-2)+sw,y,Math.max(1,(hw-2)*2),1,c2)}R(5,9,1,1,'#222');R(8,9,1,1,'#222');R(2+f*3%9,1+(f*2)%3,1,1,c2);R(11-(f*2)%5,3+f%2,1,1,c)}
 else if(id==='fairy'){const b=(f==1||f==3)?1:0;g.save();g.translate(0,b);const wy=[2,3,4,3][f];g.globalAlpha=.65;M(1,wy,4,4,c2);M(2,wy+4,3,2,c2);g.globalAlpha=1;R(5,1,5,2,c);R(6,3,3,3,'#ffe0d0');R(7,4,1,1,'#222');R(5,6,4,2,c2);R(4,8,6,2,c2);R(4,6,1,2,'#ffe0d0');R(9,6,1,2,'#ffe0d0');R(10,3,1,4,'#ffd23a');R(10,2,1,1,'#fff');R(6,10,1,2,'#ffe0d0');R(8,10,1,2,'#ffe0d0');g.restore()}
 else if(id==='frost'){R(3,1,2,3,c);R(9,1,2,3,c);R(3,1,1,1,c2);R(10,1,1,1,c2);R(3,3,8,4,c);R(5,6,4,3,c2);R(6,6,2,1,'#111');R(4,4,1,1,'#8ff0ff');R(9,4,1,1,'#8ff0ff');if(f>=2)R(6,8,2,1,'#c03030');R(3,9,8,4,c);R(6,9,2,3,c2);R(2,8,1,2,c2);R(11,8,1,2,c2);R(6,0,2,1,c2);R(3,13,2,1,c2);R(9,13,2,1,c2)}
 else if(id==='venom'){g.fillStyle=c;g.beginPath();g.arc(7,5,4,0,7);g.fill();g.beginPath();g.arc(3,2,1.7,0,7);g.fill();g.beginPath();g.arc(11,2,1.7,0,7);g.fill();R(5,6,4,3,c2);R(6,6,2,1,'#111');R(5,4,1,1,'#ffec3a');R(8,4,1,1,'#ffec3a');R(3,9,8,4,c);R(5,10,4,2,c2);R(4,10,1,1,c2);R(9,12,1,1,c2);R(7,8+f%4,1,1,'#b6ff3a');R(3,13,2,1,c);R(9,13,2,1,c)}
 else if(id==='void'){R(8,3,5,4,c);R(12,5,2,2,c);R(8,1,1,2,c);R(10,1,1,2,c);R(11,4,1,1,c2);R(3,5,6,5,c);R(0,5+w2,3,1,c);R(4,4,1,1,c2);R(6,4,1,1,c2);R(5,7,2,2,c2);if(f==1||f==3)R(5,7,2,2,'#fff');for(let i=0;i<10;i++){R(3+((i*5+f*3)%7),10+(i%3),1,1,i%2?c:c2)}}
 else if(id==='jade'){const wy=[6,5,7,6][f];R(0,7,3,1,c);R(0,8,3,1,c2);R(0,9,3,1,c);R(3,6,7,4,c);R(4,9,5,1,c2);R(9,4,3,3,c);R(9,2,1,2,c2);R(10,1,1,2,c2);R(12,5,2,1,'#222');R(11,5,1,1,'#fff');R(4,wy,4,3,c2);R(3,wy+1,2,1,c);R(6,10,1,2,'#333');R(8,10,1,2,'#333')}
 else if(id==='rose'){const fl=[2,0,3,1][f];g.fillStyle='rgba(255,255,255,.6)';g.fillRect(5,fl,2,5);g.fillRect(7,fl+1,1,4);R(6,6,3,3,c);R(4,8,3,2,c);R(2,10,2,2,c2);R(9,4,3,3,c);R(12,5,2,1,'#222');R(10,5,1,1,'#111');R(9,7,2,1,c2);R(7,8,2,1,c2)}
 else if(id==='sun'){const wy=[3,4,6,4][f];R(3,6,8,4,c);R(10,4,3,3,c);R(13,5,1,2,'#aaa');R(11,5,1,1,c2);R(3,wy,6,3,c);R(2,wy+2,1,1,c);R(0,8,3,2,c);R(6,10,1,2,'#aa8');R(8,10,1,2,'#aa8');g.strokeStyle=c2;g.lineWidth=1;g.beginPath();g.arc(11.5,4.5,3.2,0,7);g.stroke();R(11,0,1,1,c2);R(7,2,1,1,c2);R(13,1,1,1,c2)}
 else if(id==='obsidian'){const wd=[4,6,6,6,6,6,6,4],lf=w2;for(let i=0;i<8;i++)R(7-wd[i]/2,4+i,wd[i],1,c);R(7,5,1,6,'rgba(0,0,0,.5)');R(5,5,1,2,c2);R(9,8,1,2,c2);R(5,2,4,2,c);R(6,0,2,2,c2);R(5,0,1,1,c2);R(8,0,1,1,c2);for(let k=0;k<3;k++){const y=5+k*2+((k+lf)%2);R(2,y,2,1,c);R(10,5+k*2+((k+1+lf)%2),2,1,c)}}
 else if(id==='ruby'){const px=10+Math.round(Math.cos(f*1.57)*2),py=8+Math.round(Math.sin(f*1.57)*2);R(1,8,5,4,c);R(5,7,2,2,c);R(1,12,1,2,c);R(3,12+w2*0,1,2,c);R(5,12,1,2,c);R(6,9,3,1,c);g.fillStyle=c2;g.beginPath();g.arc(10,8,3.5,0,7);g.fill();R(px,py,1,1,'#fff');R(9,9,2,1,'#c03040');R(8,6,1,1,'#ffb0b8')}
 else if(id==='opal'){const rb=['#ff9ad8','#9affd8','#9ab8ff','#ffe89a'][f];R(5,1,4,4,c);R(5,3,4,1,'#222');R(6,3,1,1,rb);R(4,5,6,6,c);R(0,4,4,7,c2);R(1,6,2,3,rb);R(11,0,1,12,'#ccc');R(10,0,3,1,rb);R(5,11,2,3,c);R(8,11,2,3,c)}
 else if(id==='owl'){const wy=[6,5,6,7][f];R(3,4,8,8,c);R(4,3,6,1,c);M(3,2,1,2,c);R(5,8,4,4,c2);R(5,9,4,1,c);R(5,11,4,1,c);R(4,5,3,3,'#fff');R(7,5,3,3,'#fff');const pp=f==2?1:0;R(5+pp,6,1,1,'#111');R(8+pp,6,1,1,'#111');R(6,8,2,1,'#ffb030');M(1,wy,2,5,c);M(1,wy+4,1,1,c2);M(4,12,1,1,'#ffb030')}
 else if(id==='drake'){const tw=[0,1,0,-1][f],wy=[2,3,4,3][f];R(0,9+tw,3,2,c);R(1,8+tw,1,1,c2);R(3,7,7,4,c);R(4,10,6,1,c2);R(4,11,2,2,c);R(8,11,2,2,c);if(w2)R(4,13,2,1,c);else R(8,13,2,1,c);R(9,5,4,4,c);R(12,6,2,2,c);R(11,6,1,1,'#fff');R(12,7,1,1,'#111');R(9,3,1,2,c2);R(4,wy+2,4,1,c2);R(5,wy+3,3,2,c2);R(5,wy+1,2,1,c2);if(f==1||f==2)R(13,8,1,1,c2)}
 else if(id==='fox'){const sw=[0,1,0,-1][f];R(0,6+sw,3,4,c);R(0,6+sw,2,2,c2);R(1,3+sw,2,3,c);R(1,3+sw,2,1,c2);R(0,10-sw,3,3,c);R(0,12-sw,2,1,c2);R(3,7,7,4,c);R(4,10,5,1,c2);R(4,11,1,2,c);R(8,11,1,2,c);if(w2){R(5,12,1,1,c);R(9,12,1,1,c)}R(9,4,4,4,c);R(9,2,1,2,c);R(12,2,1,2,c);R(9,3,1,1,c2);R(12,3,1,1,c2);R(12,6,2,1,c2);R(13,6,1,1,'#111');R(11,5,1,1,'#111');R(10,7,2,1,c2);R(11,4,1,1,c2)}
 else if(id==='golem'){const ay=[0,1,0,-1][f];R(3,5,8,7,c);R(4,4,6,1,c);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(3,11,8,1);g.fillRect(10,5,1,6);R(5,6,1,2,c2);R(8,6,1,2,c2);R(6,9,1,2,c2);R(1,7+ay,2,4,c);R(11,7-ay,2,4,c);R(4,12,2,2,c);R(8,12,2,2,c);R(4,4,2,1,'#4a8a3a');R(2,5,2,2,c);R(10,5,2,2,c)}
 else if(id==='phoenix'){const fy=[0,1,0,-1][f];g.fillStyle=c;g.beginPath();g.arc(7,8,4.5,0,7);g.fill();g.fillStyle=c2;g.beginPath();g.arc(7,9.5,2.5,0,7);g.fill();R(6,3-fy+1,1,2,'#ffd23a');R(7,2-fy+1,1,3,c2);R(8,3+fy,1,2,'#ff8a2a');R(5,7,1,1,'#111');R(9,7,1,1,'#111');R(6,8,2,1,'#ffb030');M(1,8+w2,2,3,c);R(5,12,1,2,'#ffb030');R(8,12,1,2,'#ffb030')}
 else if(id==='bat'){const wy=[3,5,7,5][f];R(6,6,2,4,c);R(5,4,4,3,c);R(5,3,1,1,c);R(8,3,1,1,c);R(6,5,1,1,c2);R(8,5,1,1,c2);R(6,7,1,1,'#fff');R(8,7,1,1,'#fff');M(3,wy,3,2,c);M(1,wy+(f==2?-1:1),2,2,c);M(2,wy+2,3,1,c2)}
 else if(id==='jelly'){R(4,2,6,1,c);R(3,3,8,1,c);R(2,4,10,3,c);R(3,7,8,1,c);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(5,3,4,3);R(5,5,1,1,'#111');R(8,5,1,1,'#111');for(let i=0;i<4;i++){const x=3+i*3;for(let t=0;t<5;t++)R(x+Math.round(Math.sin(f*1.57+t*.8+i)*1),8+t,1,1,i%2?c:c2)}}
 else if(id==='imp'){R(5,7,4,4,c);R(4,3,6,4,c);M(3,1,1,2,c2);R(5,5,1,1,'#ffec3a');R(8,5,1,1,'#ffec3a');R(5,6,4,1,'#111');R(6,6,1,1,'#fff');R(8,6,1,1,'#fff');R(3,8,2,1,c);R(9,8,2,1,c);R(2,5+w2,2,2,c2);R(10,5+w2,2,2,c2);R(10,10,3,1,c);R(12,9-w2,1,1,c2);R(5,11,1,2,c);R(8,11,1,2,c);R(1,8,2,3,c2);R(1,7-(f==1?1:0),2,1,'#fff')}}
// ---------- registry: every species is one form of its own
SP.forEach(s=>PKD.push(s));
const FORMS=EXTRAS.FORMS;FORMS.length=0;
const base4={lumen:['#9affb0','#e8fff0'],fang:['#ff8a4a','#ffd0a0'],magpie:['#8ab0ff','#e0ecff'],aegis:['#ffd23a','#fff4c0']};
for(const k of ['lumen','fang','magpie','aegis']){const d=PKD.find(q=>q.id==k);FORMS.push({id:k,base:k,n:d.n,c:base4[k][0],c2:base4[k][1],lv:0})}
SP.forEach(s=>FORMS.push({id:s.id,base:s.id,n:s.n,c:s.c,c2:s.c2,lv:0}));
const CTX={};
SP.forEach(s=>{const cv=document.createElement('canvas');cv.width=cv.height=14;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;CTX[s.id]=g;art(s.id,0,g,s.c,s.c2);cv.getContext=null;PSP[s.id]=cv});
// old colour forms become their own species
const MAP={dusk:'dusk',cinder:'wisp',aurora:'fairy',frost:'frost',venom:'venom',void:'void',jade:'jade',rose:'rose',sun:'sun',obsidian:'obsidian',ruby:'ruby',opal:'opal'};
(function migrate(){const d=EXTRAS.dex();for(const p of save.pets.list){if(p.form&&MAP[p.form]){p.t=MAP[p.form];p.form=p.t}else if(!ALLID[p.form])p.form=p.t}
 for(const k in MAP)if(d[k])d[MAP[k]]=1;store()})();
// ---------- creating pets
const np1=newPet;newPet=function(t,r){if(NEWID[t]){const p={id:save.pets.nid++,t,r,lv:1,xp:0,form:t};save.pets.list.push(p);EXTRAS.dex()[t]=1;return p}return np1(t,r)};
const h1=hatch;hatch=function(i,rush){const snap=Object.assign({},EXTRAS.dex()),p=h1(i,rush);if(!p)return p;
 const id=ALL[Math.random()*ALL.length|0],dd=EXTRAS.dex();for(const k in dd)if(!snap[k])delete dd[k];p.t=id;p.form=id;dd[id]=1;note('HATCHED: '+PR[p.r].n+' '+pk(id).n);store();return p};
// ---------- animation of the active pet
let ak='';
function animNew(){const a=(scene=='play'&&ui!=='pets'&&ui!=='pindex')?actPet():null;if(!a||!NEWID[a.t])return;const f=Math.floor(T*7)%4,key=f+':'+a.t;if(key===ak)return;ak=key;const s=SP.find(q=>q.id==a.t);art(a.t,f,CTX[a.t],s.c,s.c2)}
const dr1=draw;draw=function(){animNew();dr1()};
// ---------- abilities
const S={owl:0,drake:0,bat:0,jelly:0,phoenix:0,wisp:0,frost:0,venom:0,void:0,sun:0,ruby:0,golem:0,block:0,veil:0,vcd:0,sh:0,shq:0},FZ=[],POI=[];
const live=()=>P&&scene=='play'&&(mode=='realm'||mode=='dungeon');
const near=(x,y,r)=>{let b=null,bd=r;for(const e of en){if(e.dead)continue;const q=Math.hypot(e.x-x,e.y-y);if(q<bd){bd=q;b=e}}return b};
const up1=upd;upd=function(dt){up1(dt);if(!live()){FZ.length=0;POI.length=0;return}
 for(let i=FZ.length-1;i>=0;i--){const z=FZ[i];z.t-=dt;z.k-=dt;if(z.t<=0){FZ.splice(i,1);continue}if(z.k<=0){z.k=.5;for(const e of en)if(!e.dead&&Math.hypot(e.x-z.x,e.y-z.y)<22)hurt(e,z.D)}}
 for(let i=POI.length-1;i>=0;i--){const q=POI[i];q.t-=dt;q.k-=dt;if(q.e.dead||q.t<=0){POI.splice(i,1);continue}if(q.k<=0){q.k=.5;hurt(q.e,q.D)}}
 const a=actPet();if(S.vcd>0)S.vcd-=dt;if(S.veil>0)S.veil-=dt;if(S.block>0)S.block-=dt;if(S.shq>0)S.shq-=dt;
 if(!a||!PS.on||!NEWID[a.t]){S.sh=0;return}const w=pw(a),t=a.t;
 if(t==='owl'){S.owl-=dt;if(S.owl<=0){S.owl=Math.max(4,8-.1*a.lv);if(P.mp<mmp()){const m=Math.max(2,Math.round(mmp()*.05*w));P.mp=Math.min(mmp(),P.mp+m);ft.push({x:P.x,y:P.y-14,s:'+'+m+' MP',c:'#6af',l:.7})}}}
 else if(t==='drake'){S.drake-=dt;if(S.drake<=0){let n=0;for(const e of en){if(!e.dead&&Math.hypot(e.x-PS.x,e.y-PS.y)<64){hurt(e,Math.round(7*w+a.lv));n++}}if(n){S.drake=2.2;burst(PS.x,PS.y,'#ff8a2a',10,70,2)}else S.drake=.5}}
 else if(t==='bat'){S.bat-=dt;if(S.bat<=0){const b=near(PS.x,PS.y,130);if(b){const d=Math.round(8*w+a.lv);S.bat=3;hurt(b,d);P.hp=Math.min(mhp(),P.hp+Math.max(1,Math.round(d*.35)));burst(b.x,b.y,'#e060ff',8,60,2);ft.push({x:P.x,y:P.y-14,s:'DRAIN',c:'#e060ff',l:.6})}else S.bat=.4}}
 else if(t==='jelly'){S.jelly-=dt;if(S.jelly<=0){S.jelly=.5;for(const e of en){if(e.dead||Math.hypot(e.x-PS.x,e.y-PS.y)>(48+a.lv*.6))continue;if(e.boss){if(!(e._jt>T)){e.st=Math.max(e.st||0,.2);e._jt=T+1.8}}else e.st=Math.max(e.st||0,.3)}}}
 else if(t==='phoenix'){S.phoenix-=dt;if(S.phoenix<=0&&P.hp<mhp()*.3){S.phoenix=Math.max(25,60-a.lv*.8);const h=Math.round(mhp()*Math.min(.35,.14+.02*w));P.hp=Math.min(mhp(),P.hp+h);ft.push({x:P.x,y:P.y-14,s:'+'+h+' REBIRTH',c:'#ffd23a',l:.9});burst(P.x,P.y,'#ff8a2a',16,80,2)}}
 else if(t==='wisp'){S.wisp-=dt;if(S.wisp<=0){S.wisp=.9;if(FZ.length<14)FZ.push({x:PS.x,y:PS.y+4,t:3.5,k:.2,D:Math.max(1,Math.round(4*w+a.lv*.3))})}}
 else if(t==='frost'){S.frost-=dt;if(S.frost<=0){let n=0;for(const e of en){if(e.dead||Math.hypot(e.x-PS.x,e.y-PS.y)>90)continue;n++;if(e.boss)e.st=Math.max(e.st||0,.3);else e.st=Math.max(e.st||0,1)}if(n){S.frost=Math.max(5,9-.08*a.lv);burst(PS.x,PS.y,'#8ad0ff',14,80,2);ft.push({x:PS.x,y:PS.y-12,s:'FROST HOWL',c:'#8ad0ff',l:.7})}else S.frost=.6}}
 else if(t==='venom'){S.venom-=dt;if(S.venom<=0){const b=near(PS.x,PS.y,170);if(b){S.venom=1.3;POI.push({e:b,t:4,k:.3,D:Math.max(1,Math.round(3*w+a.lv*.2))});burst(b.x,b.y,'#7aff7a',6,50,2)}else S.venom=.4}}
 else if(t==='void'){S.void-=dt;if(S.void<=0){let n=0;for(const e of en){if(e.dead)continue;const dx=PS.x-e.x,dy=PS.y-e.y,q=Math.hypot(dx,dy);if(q>130)continue;n++;hurt(e,Math.round(6*w+a.lv*.5));if(!e.boss&&q>14){const m=Math.min(q-10,55),nx=e.x+dx/q*m,ny=e.y+dy/q*m;if(typeof canMove!=='function'||canMove(nx,ny,e.r||5)){e.x=nx;e.y=ny}}}if(n){S.void=Math.max(6,10-.1*a.lv);burst(PS.x,PS.y,'#c090ff',16,80,2)}else S.void=.6}}
 else if(t==='sun'){S.sun-=dt;if(S.sun<=0){const c=en.filter(e=>!e.dead&&Math.hypot(e.x-P.x,e.y-P.y)<220);if(c.length){const e=c[Math.random()*c.length|0];S.sun=Math.max(3,6-.05*a.lv);hurt(e,Math.round(22*w+2*a.lv));burst(e.x,e.y,'#ffd23a',14,90,2);ft.push({x:e.x,y:e.y-12,s:'SUN BOLT',c:'#ffd23a',l:.6})}else S.sun=.5}}
 else if(t==='ruby'){S.ruby-=dt;if(S.ruby<=0&&near(P.x,P.y,200)){S.ruby=Math.max(7,12-.1*a.lv);for(let i=0;i<12;i++)bul(pb,P.x,P.y,i/12*6.283,200,Math.round(9*w+a.lv),{rg:140,col:'#ff4a5a',sz:3,pi:1,pet:1});burst(P.x,P.y,'#ff4a5a',12,70,2)}}
 else if(t==='golem'){S.golem-=dt;if(S.golem<=0){let n=0;for(const e of en){if(e.dead||Math.hypot(e.x-PS.x,e.y-PS.y)>62)continue;n++;hurt(e,Math.round(9*w+a.lv));if(e.boss)e.st=Math.max(e.st||0,.25);else e.st=Math.max(e.st||0,.9)}if(n){S.golem=7;burst(PS.x,PS.y,'#b0b0b0',14,70,2);ft.push({x:PS.x,y:PS.y-12,s:'QUAKE',c:'#b6ff7a',l:.6})}else S.golem=.6}}
 else if(t==='fairy'){const mx=Math.round(mhp()*(.1+.002*a.lv)*w);if(S.shq<=0&&S.sh<mx)S.sh=Math.min(mx,S.sh+mx*.12*dt);S.max=mx}};
const hu1=hurt;hurt=function(e,d){const was=e.dead;hu1(e,d);if(was||!e.dead||!live())return;const a=actPet();if(!a||!PS.on)return;const w=pw(a),t=a.t;
 if(t==='jade'&&Math.random()<.008*w){dr.push(mkBag(e.x+4,e.y+4,mode=='dungeon'?5:2,1));ft.push({x:e.x,y:e.y-10,s:'LUCKY',c:'#ffd23a',l:.7})}
 else if(t==='rose'){P.hp=Math.min(mhp(),P.hp+Math.max(1,Math.min(Math.round(mhp()*.03),Math.round(mhp()*.006*w))))}
 else if(t==='fox'&&Math.random()<.25){P.mp=Math.min(mmp(),P.mp+Math.max(1,Math.round(mmp()*.04*w)))}
 else if(t==='imp'&&Math.random()<Math.min(.35,.06*w)&&globalThis.PD){PD.push({x:e.x,y:e.y,k:Math.random()<.55?'h':'m',l:35,b:Math.random()*6})}};
const hp1=hitP;hitP=function(d){if(live()){const a=actPet();if(a&&PS.on&&NEWID[a.t]){const w=pw(a),t=a.t;
  if(t==='opal'&&S.block<=0){S.block=Math.max(6,14-.15*a.lv);ft.push({x:P.x,y:P.y-14,s:'BLOCKED',c:'#c8b8ff',l:.7});burst(P.x,P.y,'#c8b8ff',8,60,2);return}
  if(t==='dusk'){if(S.veil<=0&&S.vcd<=0&&P.hp<mhp()*.5){S.veil=3+.03*a.lv;S.vcd=35;ft.push({x:P.x,y:P.y-14,s:'VEIL',c:'#ffe0ff',l:.7})}if(S.veil>0)d*=.4}
  if(t==='fairy'&&S.sh>0){const ab=Math.min(S.sh,d);S.sh-=ab;d-=ab;S.shq=4;if(ab>0)ft.push({x:P.x,y:P.y-14,s:'-'+Math.round(ab)+' ABSORB',c:'#6affff',l:.5});if(d<=0)return}
  if(t==='obsidian'){const b=near(P.x,P.y,70);if(b)hurt(b,Math.round(d*Math.min(1.5,.3*w)))}}}
 return hp1(d)};
// ---------- visuals for flames and shield
const dw1=drawWeapon;drawWeapon=function(){dw1();if(!live())return;ctx.save();for(const z of FZ){ctx.globalAlpha=.35+.25*Math.sin(T*10+z.x);ctx.fillStyle='#ff8a2a';ctx.beginPath();ctx.arc(z.x,z.y,8,0,7);ctx.fill();ctx.fillStyle='#ffd070';ctx.beginPath();ctx.arc(z.x,z.y-1,4,0,7);ctx.fill()}
 const a=actPet();if(a&&a.t==='fairy'&&S.sh>0&&S.max){ctx.globalAlpha=.15+.3*Math.min(1,S.sh/S.max);ctx.strokeStyle='#6affff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y,13,0,7);ctx.stroke()}ctx.restore()};
// ---------- the pet panel shows the right ability text
const AT={dusk:(s,w)=>'Hit below 50% HP: -60% damage for '+(3+.03*s.lv).toFixed(1)+'s (35s)',wisp:(s,w)=>'Flame trail '+Math.max(1,Math.round(4*w+s.lv*.3))+' damage / 0.5s',fairy:(s,w)=>'Shield '+Math.round(100*(.1+.002*s.lv)*w)+'% of max HP',frost:(s,w)=>'Freezes foes within 90 every '+Math.max(5,9-.08*s.lv).toFixed(1)+'s',venom:(s,w)=>'Poison '+Math.max(1,Math.round(3*w+s.lv*.2))+' per 0.5s for 4s',void:(s,w)=>'Rift pulls and deals '+Math.round(6*w+s.lv*.5)+' every '+Math.max(6,10-.1*s.lv).toFixed(1)+'s',jade:(s,w)=>'Extra loot bag chance '+(Math.round(.8*w*10)/10)+'%',rose:(s,w)=>'Heals '+Math.min(3,Math.round(.6*w*10)/10)+'% max HP per kill (max 3%)',sun:(s,w)=>'Sun bolt '+Math.round(22*w+2*s.lv)+' damage / '+Math.max(3,6-.05*s.lv).toFixed(1)+'s',obsidian:(s,w)=>'Reflects '+Math.round(Math.min(150,30*w))+'% of damage taken',ruby:(s,w)=>'12 piercing shots of '+Math.round(9*w+s.lv)+' / '+Math.max(7,12-.1*s.lv).toFixed(1)+'s',opal:(s,w)=>'Blocks a hit every '+Math.max(6,14-.15*s.lv).toFixed(1)+'s',
 owl:(s,w)=>'Restores '+Math.round(5*w)+'% MP / '+Math.max(4,8-.1*s.lv).toFixed(1)+'s',drake:(s,w)=>'Burn pulse '+Math.round(7*w+s.lv)+' damage / 2.2s',fox:(s,w)=>'Kills restore '+Math.round(4*w)+'% MP (25% chance)',golem:(s,w)=>'Quake '+Math.round(9*w+s.lv)+' damage and stun / 7s',phoenix:(s,w)=>'Below 30% HP: heal '+Math.round(Math.min(35,14+2*w))+'%',bat:(s,w)=>'Drains '+Math.round(8*w+s.lv)+' HP / 3s',jelly:(s,w)=>'Slows foes within '+Math.round(48+s.lv*.6)+' range',imp:(s,w)=>'Potion drop chance '+Math.round(Math.min(35,6*w))+'%'};
// ---------- pet index: every species, in pages
const IC={};const IP={page:0};
const hd1=hud;hud=function(){const idx=ui==='pindex';if(idx)ui='pindex_x';try{hd1()}finally{if(idx)ui='pindex'}
 if(!P||scene!=='play')return;
 if(ui==='pets'&&pan&&typeof PU!=='undefined'){const s=save.pets.list.find(q=>q.id==PU.sel);if(s&&NEWID[s.t]){ctx.fillStyle='#0a0812';ctx.fillRect(pan.x+226,pan.y+108,pan.w-232,14);txt(AT[s.t](s,pw(s)),pan.x+226,pan.y+118,9,'#8f8')}}
 if(idx){const p=panel('PET INDEX'),dx=EXTRAS.dex(),all=FORMS,per=12,pages=Math.ceil(all.length/per),got=all.filter(f=>dx[f.id]).length,own={};save.pets.list.forEach(q=>{own[q.t]=(own[q.t]||0)+1});
  IP.page=Math.max(0,Math.min(pages-1,IP.page));txt('Discovered '+got+' / '+all.length+' species    Page '+(IP.page+1)+'/'+pages,p.x+14,p.y+42,10,'#ccc');
  const cols=3,cw=(p.w-24)/cols,ch=Math.min(58,(p.h-110)/4),f7=Math.floor(T*7)%4;
  all.slice(IP.page*per,IP.page*per+per).forEach((f,i)=>{const x=p.x+12+(i%cols)*cw,y=p.y+54+((i/cols)|0)*(ch+4),has=dx[f.id];let c=IC[f.id];if(!c){c=IC[f.id]=document.createElement('canvas');c.width=c.height=14}
   ctx.fillStyle=has?'#1c1628':'#100c18';ctx.fillRect(x,y,cw-4,ch);ctx.strokeStyle=has?'#a6f':'#2a2236';ctx.strokeRect(x+.5,y+.5,cw-5,ch-1);
   const g=c.getContext('2d');if(NEWID[f.base])art(f.base,f7,g,has?f.c:'#000',has?f.c2:'#000');else EXTRAS.petFrame(f.base,f7,g,has?f.c:'#000',has?f.c2:'#000');
   ctx.imageSmoothingEnabled=false;ctx.drawImage(c,x+4,y+(ch-42)/2,42,42);txt(has?f.n:'???',x+50,y+16,9,has?'#fff':'#665');txt(has?(pk(f.base)||{}).role||'':'Not discovered',x+50,y+28,8,has?'#fc6':'#554');if(has)txt(own[f.id]?'Owned x'+own[f.id]:'Seen',x+50,y+40,8,own[f.id]?'#8f8':'#889')});
  button(p.x+12,p.y+p.h-30,80,20,'BACK',()=>{ui='pets'},'#3a2a52');button(p.x+100,p.y+p.h-30,40,20,'<',()=>{IP.page=Math.max(0,IP.page-1)},'#3a2a52');button(p.x+144,p.y+p.h-30,40,20,'>',()=>{IP.page=Math.min(pages-1,IP.page+1)},'#3a2a52')}};
globalThis.PETSX={SP,ALL,art,AT,MAP};
})();
