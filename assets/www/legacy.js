// legacy.js v20: pets (Pet Yard), exaltations (Exalted Scribe), Hall of Valor + Legends ladder, Daily Board
save.pets=save.pets||{eggs:[],list:[],act:-1,nid:1};save.ex=save.ex||{};save.gh=save.gh||{lv:1,gf:0};save.legends=save.legends||[];save.dq=save.dq||{day:'',q:[],base:{},cl:[],bonus:0};
['dg3','petfed'].forEach(k=>{save.st[k]=save.st[k]||0});
const PR=[{n:'Common',c:'#cfcfcf',m:1,cap:10,hs:90,rush:30},{n:'Uncommon',c:'#6fd06f',m:1.3,cap:20,hs:180,rush:80},{n:'Rare',c:'#5aa8ff',m:1.7,cap:30,hs:360,rush:200},{n:'Legendary',c:'#ffa840',m:2.2,cap:40,hs:600,rush:500}];
const PKD=[{id:'lumen',n:'Lumen Sprite',role:'Healer',d:'Heals you over time',c:'#9affb0',c2:'#e8fff0'},{id:'fang',n:'Ember Fang',role:'Gunner',d:'Shoots nearby foes',c:'#ff8a4a',c2:'#ffd0a0'},{id:'magpie',n:'Hoard Magpie',role:'Gatherer',d:'Pulls in potions and orbs',c:'#8ab0ff',c2:'#e0ecff'},{id:'aegis',n:'Aegis Scarab',role:'Guardian',d:'Reduces damage you take',c:'#ffd23a',c2:'#fff4c0'}];
const pk=id=>PKD.find(q=>q.id==id),pw=p=>(1+.06*p.lv)*PR[p.r].m,pxNeed=p=>40+p.lv*30;
const PSP={};
PKD.forEach(k=>{PSP[k.id]=cv2(14,14,(g)=>{if(k.id=='lumen'){CI(g,7,7,4,k.c);CI(g,7,7,2,k.c2);R2(g,1,5,3,2,k.c2);R2(g,10,5,3,2,k.c2)}else if(k.id=='fang'){R2(g,2,6,9,5,k.c);R2(g,9,4,4,4,k.c);R2(g,12,5,1,1,'#fff');R2(g,3,10,2,3,k.c);R2(g,8,10,2,3,k.c);R2(g,0,5,3,2,k.c2)}else if(k.id=='magpie'){R2(g,3,5,8,6,k.c);R2(g,10,3,3,3,k.c);R2(g,13,4,1,1,'#ffd23a');R2(g,0,7,4,2,k.c2);R2(g,5,10,1,3,'#333');R2(g,8,10,1,3,'#333')}else{R2(g,3,4,8,7,k.c);R2(g,5,2,4,3,k.c2);R2(g,1,6,2,4,k.c2);R2(g,11,6,2,4,k.c2);R2(g,6,6,2,2,'#fff')}})});
function newPet(t,r){const p={id:save.pets.nid++,t,r,lv:1,xp:0};save.pets.list.push(p);return p}
function addEgg(r,why){if(save.pets.eggs.length>=12)return;save.pets.eggs.push({r,at:Date.now()+PR[r].hs*1000});note((why||'FOUND')+' '+PR[r].n.toUpperCase()+' PET EGG!');store()}
function eggRoll(w){let x=Math.random()*100,r=0;for(;r<3;r++){x-=w[r];if(x<0)break}return Math.min(3,r)}
function hatch(i,rush){const e=save.pets.eggs[i];if(!e)return;if(Date.now()<e.at){if(!rush||save.fame<PR[e.r].rush){note('Not ready'+(rush?' - need '+PR[e.r].rush+' Fame':''));return}save.fame-=PR[e.r].rush}
 const p=newPet(PKD[Math.random()*4|0].id,e.r);save.pets.eggs.splice(i,1);if(save.pets.act<0)save.pets.act=p.id;note('HATCHED: '+PR[p.r].n+' '+pk(p.t).n);store();return p}
function feedPet(p,it){if(!p||!it||it.sb)return false;const xp=it.tier*it.tier*6+(it.bon?Object.keys(it.bon).length*10:0);if(p.lv>=PR[p.r].cap){note('Pet is at max level');return false}p.xp+=xp;save.st.petfed++;while(p.lv<PR[p.r].cap&&p.xp>=pxNeed(p)){p.xp-=pxNeed(p);p.lv++;note(pk(p.t).n+' reached Lv'+p.lv)}if(p.lv>=PR[p.r].cap)p.xp=0;store();return true}
function fusePet(p){if(!p||p.lv<PR[p.r].cap||p.r>=3)return false;const o=save.pets.list.find(q=>q!==p&&q.t==p.t&&q.r==p.r&&q.lv>=PR[q.r].cap);if(!o){note('Need a second maxed '+PR[p.r].n+' '+pk(p.t).n);return false}
 save.pets.list=save.pets.list.filter(q=>q!==p&&q!==o);const n=newPet(p.t,p.r+1);if(save.pets.act==p.id||save.pets.act==o.id)save.pets.act=n.id;note('FUSED: '+PR[n.r].n+' '+pk(n.t).n);store();return true}
const actPet=()=>save.pets.list.find(q=>q.id==save.pets.act);
// exaltation
const XN={a:'ATT',d:'DEF',s:'SPD',x:'DEX',h:'VIT',w:'WIS',l:'HP',m:'MP'},XB={a:2,d:2,s:2,x:2,h:2,w:2,l:10,m:8};
const exOf=id=>save.ex[id]||(save.ex[id]={});
function exalt(pool,forced){if(!P||P.L<20&&!forced)return;const ex=exOf(P.c.id),open='adsxhwlm'.split('').filter(k=>(ex[k]||0)<5);if(!open.length)return;const pp=(pool||[]).filter(k=>open.includes(k)),k=pp.length&&Math.random()<.8?pp[Math.random()*pp.length|0]:open[Math.random()*open.length|0];ex[k]=(ex[k]||0)+1;note('EXALTED: '+XN[k]+' '+ex[k]+'/5 ('+P.c.n+')');sfx('rare');store()}
const GHB=[null,null,{a:1,d:1},{s:2,x:2},{h:3,w:3},{l:20,m:10,a:5}],GHC=[0,0,300,1500,4000,9000];
const bo21=bonusOf;
bonusOf=function(){const b=bo21(),ex=save.ex[P.c.id]||{};for(const k in ex)b[k]=(b[k]||0)+ex[k]*XB[k];for(let l=2;l<=save.gh.lv;l++){const g=GHB[l];for(const k in g)b[k]=(b[k]||0)+g[k]}return b};
// daily board
const DQT=[{k:'kills',t:'Slay %n monsters',n:[60,100,160],f:70},{k:'bosses',t:'Defeat %n dungeon bosses',n:[1,2,3],f:120},{k:'dg3',t:'Beat a grade 3+ dungeon boss',n:[1,1,2],f:200,egg:1},{k:'kshr',t:'Use %n shrines',n:[2,3,5],f:90},{k:'kcamp',t:'Break %n bandit camp(s)',n:[1,1,2],f:150,egg:1},{k:'ktitan',t:'Slay a Titan',n:[1,1,1],f:400,egg:2},{k:'kfrost',t:'Slay %n frost beasts',n:[12,18,25],f:90},{k:'kash',t:'Slay %n ash creatures',n:[12,18,25],f:100},{k:'kmire',t:'Slay %n mire dwellers',n:[12,18,25],f:95}];
function dayKey(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function dayRoll(){const k=dayKey(),dq=save.dq;if(dq.day==k)return;let s=0;for(const c of k)s=(s*31+c.charCodeAt(0))>>>0;const rnd=()=>(s=(s*1664525+1013904223)>>>0)/4294967296,pool=DQT.slice(),q=[];for(let i=0;i<3;i++){const t=pool.splice(rnd()*pool.length|0,1)[0],n=t.n[Math.min(2,i+(rnd()<.4?1:0))];q.push({k:t.k,t:t.t.replace('%n',n),n,f:Math.round(t.f*(1+n/t.n[0]*.1)),egg:t.egg||0})}
 dq.day=k;dq.q=q;dq.base={};q.forEach(x=>{dq.base[x.k]=save.st[x.k]||0});dq.cl=[false,false,false];dq.bonus=0;store()}
const dqProg=x=>Math.min(x.n,(save.st[x.k]||0)-(save.dq.base[x.k]||0));
function dqClaim(i){const q=save.dq.q[i];if(!q||save.dq.cl[i]||dqProg(q)<q.n)return;save.dq.cl[i]=true;save.fame+=q.f;if(q.egg)addEgg(q.egg==2?eggRoll([0,30,55,15]):eggRoll([40,45,13,2]),'REWARD:');if(save.dq.cl.every(Boolean)&&!save.dq.bonus){save.dq.bonus=1;addEgg(eggRoll([10,45,35,10]),'DAILY BONUS:')}note('Claimed +'+q.f+' Fame');store()}
// hooks
const hu21=hurt;
hurt=function(e,d){const was=e.dead;hu21(e,d);if(was||!e.dead||e.hero&&0)return;
 save.gh.gf+=e.tt?400:(e.boss?25:1);
 if(e.tt){addEgg(eggRoll([0,25,55,20]),'TITAN DROP:');exalt(null,true)}
 else if(mode=='dungeon'&&e.dun&&e.boss){const g=(DG&&DG.g)||1;if(g>=3)save.st.dg3++;if(Math.random()<.14+.04*g)addEgg(eggRoll([30,45,20,5]),'BOSS DROP:');if(Math.random()<Math.min(.95,.5+.1*g))exalt((DG.d&&DG.d.pots)||null)}
 else if(mode=='realm'){const z=z5(e.x,e.y);if(Math.random()<.0012*(1+z*.6)*(e.boss?6:1))addEgg(eggRoll(z>=3?[45,38,15,2]:[70,25,5,0]),'FOUND')}};
const die21=die;
die=function(){try{if(P&&!P.lgr){P.lgr=1;const sc=Math.floor(P.L*4+P.k*.5+P.boss*25);save.legends.push({n:P.c.n,L:P.L,k:P.k,b:P.boss,s:sc,ex:Object.values(save.ex[P.c.id]||{}).reduce((a,c)=>a+c,0)});save.legends.sort((a,c)=>c.s-a.s);save.legends.length=Math.min(10,save.legends.length);store()}}catch(e){}die21()};
const hp21=hitP;
hitP=function(d){const a=actPet();hp21(a&&a.t=='aegis'?d*(1-Math.min(.4,.05*pw(a))):d)};
const PS={x:0,y:0,t1:0,t2:0,t3:0,on:0};
const up21=upd;
upd=function(dt){if(P&&scene=='play'&&(mode=='realm'||mode=='dungeon')){const a=actPet();if(!a)PS.on=0;else{if(!PS.on){PS.x=P.x;PS.y=P.y;PS.on=1}const tx=P.x-18,ty=P.y+10,k=Math.min(1,dt*5);PS.x+=(tx-PS.x)*k;PS.y+=(ty-PS.y)*k;const w=pw(a);
  if(a.t=='lumen'){PS.t1-=dt;if(PS.t1<=0){PS.t1=Math.max(3.5,7-.08*a.lv);if(P.hp<mhp()){const h=Math.max(1,Math.round(mhp()*.04*w));P.hp=Math.min(mhp(),P.hp+h);ft.push({x:P.x,y:P.y-14,s:'+'+h,c:'#6f6',l:.7})}}}
  else if(a.t=='fang'){PS.t2-=dt;if(PS.t2<=0){let b=null,bd=190;for(const e of en){const q=Math.hypot(e.x-PS.x,e.y-PS.y);if(q<bd&&!e.dead){bd=q;b=e}}if(b){PS.t2=.6;bul(pb,PS.x,PS.y,Math.atan2(b.y-PS.y,b.x-PS.x),220,Math.round(10*w+a.lv),{rg:200,col:'#ffb060',sz:3,pet:1})}else PS.t2=.2}}
  else if(a.t=='magpie'){const R=60+a.lv*2.5;for(const d of dr)if((d.t=='hp'||d.t=='pot'||d.t=='mp')&&Math.hypot(d.x-P.x,d.y-P.y)<R){const q=Math.hypot(P.x-d.x,P.y-d.y)||1,s=110*dt;d.x+=(P.x-d.x)/q*s;d.y+=(P.y-d.y)/q*s}}}}
 up21(dt)};
const dw21=drawWeapon;
drawWeapon=function(){dw21();const a=actPet();if(a&&PS.on&&(mode=='realm'||mode=='dungeon')){const c=PSP[a.t],y=PS.y+Math.sin(T*5)*1.5;ctx.save();ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(PS.x,PS.y+7,5,2,0,0,7);ctx.fill();ctx.drawImage(c,PS.x-c.width/2,y-c.height/2);ctx.fillStyle=PR[a.r].c;ctx.fillRect(PS.x-1,y-c.height/2-3,2,2);ctx.restore()}};
// UI
const PU={tab:0,sel:-1,feed:0,page:0},HU={tab:0},XU={h:null};
function petUI(){const p=panel('PET YARD');['PETS','EGGS'].forEach((t,i)=>button(p.x+10+i*70,p.y+28,66,20,t,()=>{PU.tab=i;PU.feed=0},PU.tab==i?'#6a3aa0':'#3a2a52'));
 if(PU.tab==1){txt('Eggs hatch over time. Rush a hatch with Fame.',p.x+12,p.y+66,9,'#ccc');save.pets.eggs.forEach((e,i)=>{const y=p.y+74+i*24,ready=Date.now()>=e.at,left=Math.max(0,Math.ceil((e.at-Date.now())/1000));ctx.fillStyle='#1c1628';ctx.fillRect(p.x+10,y,p.w-20,22);ctx.strokeStyle=PR[e.r].c;ctx.strokeRect(p.x+10,y,p.w-20,22);txt(PR[e.r].n+' egg',p.x+16,y+15,10,PR[e.r].c);txt(ready?'READY':Math.floor(left/60)+':'+String(left%60).padStart(2,'0'),p.x+130,y+15,10,ready?'#8f8':'#ccc');
   button(p.x+p.w-196,y+1,92,20,ready?'HATCH':'RUSH '+PR[e.r].rush,()=>{hatch(i,!ready)},ready?'#2a6a3a':save.fame>=PR[e.r].rush?'#2a4a7a':'#3a2a52');button(p.x+p.w-100,y+1,84,20,'HATCH ALL',()=>{for(let j=save.pets.eggs.length-1;j>=0;j--)if(Date.now()>=save.pets.eggs[j].at)hatch(j)},'#3a2a52')});if(!save.pets.eggs.length)txt('No eggs. Eggs drop from monsters, dungeon bosses and Titans.',p.x+12,p.y+90,10,'#889');return}
 const L=save.pets.list,pg=PU.page,vis=L.slice(pg*7,pg*7+7);txt('PETS ('+L.length+')',p.x+12,p.y+66,9,'#8cf');
 vis.forEach((q,i)=>{const y=p.y+72+i*34,sel=PU.sel==q.id,d=pk(q.t);ctx.fillStyle=sel?'#3a2a62':'#1c1628';ctx.fillRect(p.x+10,y,200,32);ctx.strokeStyle=save.pets.act==q.id?'#8f8':PR[q.r].c;ctx.strokeRect(p.x+10,y,200,32);ctx.drawImage(PSP[q.t],p.x+14,y+9,14,14);txt(d.n,p.x+34,y+13,9,PR[q.r].c);txt(PR[q.r].n+' Lv'+q.lv+'/'+PR[q.r].cap+(save.pets.act==q.id?'  ACTIVE':''),p.x+34,y+26,8,'#aaa');btn(p.x+10,y,200,32,()=>{PU.sel=q.id;PU.feed=0})});
 button(p.x+10,p.y+p.h-30,60,20,'<',()=>{PU.page=Math.max(0,pg-1)},'#3a2a52');button(p.x+74,p.y+p.h-30,60,20,'>',()=>{if((pg+1)*7<L.length)PU.page=pg+1},'#3a2a52');
 const s=L.find(q=>q.id==PU.sel);if(!s){txt('Select a pet. Feed it gear to level it up.',p.x+226,p.y+80,10,'#889');return}
 const d=pk(s.t),rx=p.x+226;ctx.drawImage(PSP[s.t],rx,p.y+60,42,42);txt(d.n,rx+50,p.y+72,12,PR[s.r].c);txt(PR[s.r].n+' '+d.role+'  Lv'+s.lv+'/'+PR[s.r].cap,rx+50,p.y+88,9,'#ccc');txt(d.d,rx+50,p.y+101,8,'#889');
 const eff=s.t=='lumen'?'Heals '+Math.round(4*pw(s))+'% HP / '+Math.max(3.5,7-.08*s.lv).toFixed(1)+'s':s.t=='fang'?'Shot damage '+Math.round(10*pw(s)+s.lv):s.t=='magpie'?'Pickup range '+Math.round(60+s.lv*2.5):'Damage taken -'+Math.round(Math.min(40,5*pw(s)))+'%';txt(eff,rx,p.y+118,9,'#8f8');
 const mx=s.lv>=PR[s.r].cap;ctx.fillStyle='#000';ctx.fillRect(rx,p.y+124,160,6);ctx.fillStyle='#6af';ctx.fillRect(rx,p.y+124,mx?160:160*s.xp/pxNeed(s),6);
 const act=save.pets.act==s.id;button(rx,p.y+136,96,22,act?'DISMISS':'SET ACTIVE',()=>{save.pets.act=act?-1:s.id;PS.on=0;store()},act?'#6a2a3a':'#2a6a3a');button(rx+100,p.y+136,70,22,'FEED',()=>{PU.feed=!PU.feed},PU.feed?'#6a3aa0':'#2a4a7a');
 button(rx+174,p.y+136,70,22,'FUSE',()=>{fusePet(s)},mx&&s.r<3?'#a06a2a':'#3a2a52');button(rx+248,p.y+136,50,22,'FREE',()=>{const v=(s.r+1)*10*s.lv;save.pets.list=save.pets.list.filter(q=>q!==s);if(save.pets.act==s.id)save.pets.act=-1;PU.sel=-1;save.fame+=v;note('Released for '+v+' Fame');store()},'#4a2a3a');
 if(PU.feed){txt('Tap a gear piece in your pack to feed it',rx,p.y+172,9,'#fc6');P.inv.forEach((it,i)=>{const x=rx+(i%8)*36,y=p.y+178+((i/8)|0)*36;cell(x,y,34,34,it,()=>{if(it&&feedPet(s,it))P.inv[i]=null})})}}
function exUI(){const p=panel('EXALTED SCRIBE'),un=CL.filter(c=>save.un.includes(c.id));if(!XU.h||!un.some(c=>c.id==XU.h))XU.h=P.c.id;const hi=un.findIndex(c=>c.id==XU.h),hid=XU.h,ex=exOf(hid);
 ctx.imageSmoothingEnabled=false;spr(hid,p.x+66,p.y+100,4,0,Math.sin(Date.now()/300)>0?-1:0);button(p.x+10,p.y+150,34,20,'<',()=>{XU.h=un[(hi+un.length-1)%un.length].id},'#3a2a52');button(p.x+88,p.y+150,34,20,'>',()=>{XU.h=un[(hi+1)%un.length].id},'#3a2a52');txt(CN(hid),p.x+66,p.y+182,10,'#fff','center');
 txt('Beat dungeon bosses (and Titans) on a level 20 hero to earn permanent exaltations.',p.x+140,p.y+46,9,'#ccc');txt('Each stat can be exalted 5 times and keeps its bonus after death.',p.x+140,p.y+58,9,'#889');
 'adsxhwlm'.split('').forEach((k,i)=>{const y=p.y+76+i*24,n=ex[k]||0;txt(XN[k],p.x+140,y+12,10,'#fd3');for(let j=0;j<5;j++){ctx.fillStyle=j<n?'#ffd23a':'#2a2238';ctx.fillRect(p.x+190+j*22,y,18,16);ctx.strokeStyle='#665';ctx.strokeRect(p.x+190+j*22,y,18,16)}txt(n?'+'+(n*XB[k])+' '+XN[k]:'',p.x+312,y+12,10,'#8f8')});
 const tot=Object.values(ex).reduce((a,c)=>a+c,0);txt('Total exaltations: '+tot+' / 40',p.x+140,p.y+p.h-12,10,'#fc6')}
function hallUI(){const p=panel('HALL OF VALOR');['VALOR','LEGENDS'].forEach((t,i)=>button(p.x+10+i*80,p.y+28,76,20,t,()=>{HU.tab=i},HU.tab==i?'#6a3aa0':'#3a2a52'));
 if(HU.tab==0){const g=save.gh,nx=GHC[g.lv+1];txt('Hall level '+g.lv+' / 5    Valor: '+g.gf,p.x+14,p.y+70,12,'#fd3');txt('Valor grows with every kill (bosses and Titans give much more). Spend it to upgrade the hall for permanent hero bonuses.',p.x+14,p.y+86,8,'#889');
  const nm={a:'ATT',d:'DEF',s:'SPD',x:'DEX',h:'VIT',w:'WIS',l:'HP',m:'MP'};for(let l=2;l<=5;l++){const y=p.y+100+(l-2)*34,own=g.lv>=l;ctx.fillStyle=own?'#1c3a28':'#1c1628';ctx.fillRect(p.x+14,y,p.w-28,30);ctx.strokeStyle=own?'#8f8':'#443';ctx.strokeRect(p.x+14,y,p.w-28,30);txt('Level '+l+(own?'  UNLOCKED':'  cost '+GHC[l]),p.x+22,y+13,10,own?'#8f8':'#fff');txt(Object.keys(GHB[l]).map(k=>'+'+GHB[l][k]+' '+nm[k]).join('  '),p.x+22,y+25,9,'#ccc')}
  button(p.x+14,p.y+p.h-34,200,24,nx?'UPGRADE ('+nx+' Valor)':'HALL MAXED',()=>{if(nx&&g.gf>=nx){g.gf-=nx;g.lv++;note('Hall of Valor level '+g.lv);store()}else note('Not enough Valor')},nx&&g.gf>=nx?'#2a6a3a':'#3a2a52')}
 else{txt('HALL OF LEGENDS - your best fallen heroes',p.x+14,p.y+70,11,'#fd3');save.legends.forEach((l,i)=>{const y=p.y+82+i*24;ctx.fillStyle='#1c1628';ctx.fillRect(p.x+14,y,p.w-28,22);ctx.strokeStyle='#443';ctx.strokeRect(p.x+14,y,p.w-28,22);txt('#'+(i+1)+' '+l.n+' Lv'+l.L,p.x+20,y+15,10,'#fff');txt(l.k+' kills, '+l.b+' bosses'+(l.ex?', '+l.ex+' exalts':''),p.x+190,y+15,9,'#aaa');txt(l.s+' pts',p.x+p.w-22,y+15,10,'#fc6','right')});if(!save.legends.length)txt('No fallen heroes yet. Everyone dies eventually.',p.x+14,p.y+96,10,'#889')}}
function dailyUI(){dayRoll();const p=panel('DAILY BOARD');txt('Three new tasks every day. Finish all three for a bonus pet egg.',p.x+14,p.y+46,10,'#ccc');
 save.dq.q.forEach((q,i)=>{const y=p.y+60+i*60,pr=dqProg(q),done=pr>=q.n,cl=save.dq.cl[i];ctx.fillStyle=cl?'#1c3a28':'#1c1628';ctx.fillRect(p.x+14,y,p.w-28,52);ctx.strokeStyle=cl?'#8f8':done?'#fd3':'#443';ctx.strokeRect(p.x+14,y,p.w-28,52);txt(q.t,p.x+22,y+16,11,'#fff');txt('Reward: '+q.f+' Fame'+(q.egg?' + pet egg':''),p.x+22,y+32,9,'#fc6');ctx.fillStyle='#000';ctx.fillRect(p.x+22,y+38,200,8);ctx.fillStyle=done?'#6f6':'#6af';ctx.fillRect(p.x+22,y+38,200*pr/q.n,8);txt(pr+'/'+q.n,p.x+230,y+46,9,'#ccc');
  button(p.x+p.w-110,y+14,88,24,cl?'CLAIMED':done?'CLAIM':'...',()=>dqClaim(i),done&&!cl?'#2a6a3a':'#3a2a52')});
 txt(save.dq.bonus?'Daily bonus claimed':'All three claimed: bonus pet egg',p.x+14,p.y+p.h-10,9,save.dq.bonus?'#8f8':'#889')}
const sh21=shopUI;
shopUI=function(){if(ui=='pets')return petUI();if(ui=='exalt')return exUI();if(ui=='hall')return hallUI();if(ui=='daily')return dailyUI();sh21()};
const mk16=(h,b,c)=>mir(h.concat(['.bbaaaaa','bbbabaaa','.bbaaabb','..bbbcbb','..bbbbbb','.bbbbbbb']));
ART.npc_pets=mir(['....cccc','...ccccc','..cccccc','..bbaaaa','..baaaaa','..bayaaa','..bbaaaa','...bbbbb','...bbbbb','....bbbb','.bbaaaaa','bbbabaaa','.bbaaabb','..bbbcbb','..bbbbbb','.bbbbbbb']);COL.npc_pets=['#e8c898','#2a7a4a','#9affb0'];
ART.npc_exalt=mir(['....bbbb','...bbbbb','..bbbbbb','..bbbbaa','..bbaaaa','..bayaaa','..bbaaaa','...bbbbb','...bbbbb','....bbbb','.bbaaaaa','bbbabaaa','.bbaaabb','..bbbcbb','..bbbbbb','.bbbbbbb']);COL.npc_exalt=['#e8d8b8','#8a6a1a','#ffd23a'];
ART.npc_hall=mir(['........','...bbbbb','..bbbbbb','..bcccbb','..baaaaa','..aaykaa','..aaaaaa','...aaaaa','...aaaaa','....aaaa','..ccbbbb','.abbbbbb','.abbbbab','..cccccc','..bbbbbb','..bbbbbb']);COL.npc_hall=['#d8b898','#6a2a2a','#e8e0cc'];
ART.npc_daily=mir(['....bbbb','...bbbbb','..bbbbbb','..bbbbaa','..bbaaaa','..bayaaa','..bbaaaa','...bbbbb','...bbbbb','....bbbb','..ccbbbb','.abbbbbb','.abbbbab','..cccccc','..bbbbbb','..bbbbbb']);COL.npc_daily=['#e8c898','#2a5a8a','#6ac8ff'];
(function(){const wx=t=>t*16+8,K=NX.blk;[[14,24,'#2a8a5a',6,'pets'],[33,24,'#8a6a1a',5,'exalt'],[18,37,'#8a3a3a',4,'hall'],[31,37,'#2a5a8a',5,'daily']].forEach(s=>{for(let k=-1;k<=1;k++)K[s[1]*NX.GW+s[0]+k]=1;NXD.push({dc:'stall',x:wx(s[0]),y:wx(s[1])+8,c:s[2],k:s[3]});NXL.push({x:wx(s[0]),y:wx(s[1])-8,r:60,c:'255,220,140'})})})();
const nx21=enterNexus;
enterNexus=function(){nx21();dayRoll();NP.push({id:'npc_pets',n:'Pet Keeper',x:14*TS+8,y:24*TS+6,ui:'pets'},{id:'npc_exalt',n:'Exalted Scribe',x:33*TS+8,y:24*TS+6,ui:'exalt'},{id:'npc_hall',n:'Hall Warden',x:18*TS+8,y:37*TS+6,ui:'hall'},{id:'npc_daily',n:'Board Keeper',x:31*TS+8,y:37*TS+6,ui:'daily'})};
const hud21=hud;
hud=function(){hud21();if(P&&(mode=='realm'||mode=='dungeon')){const a=actPet();if(a)txt(pk(a.t).n+' Lv'+a.lv,W-8,H-8,8,PR[a.r].c,'right')}};
