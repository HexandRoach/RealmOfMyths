// descents.js v16: portal grades, harder dungeon bosses with enrage, 8 new unique boss Descents, non-tradable boss set gear
const GR=[{n:'Common',c:'#e8e8e8',hp:1,dm:1,lt:0,ch:1},{n:'Uncommon',c:'#6fd06f',hp:1.3,dm:1.08,lt:0,ch:1.2},{n:'Rare',c:'#5aa8ff',hp:1.7,dm:1.16,lt:1,ch:1.4},{n:'Epic',c:'#b480ff',hp:2.2,dm:1.28,lt:1,ch:1.7},{n:'Mythic',c:'#ff9a40',hp:3,dm:1.4,lt:2,ch:2.1}];
const WZ=[[70,25,5,0,0],[45,35,15,5,0],[20,35,30,12,3],[8,22,35,25,10],[0,10,30,35,25]],ZMAX=[1,1,2,3,3],ZMIN=[1,1,1,2,2];
function pickGrade(z){const w=WZ[Math.max(0,Math.min(4,z))];let r=Math.random()*100;for(let i=0;i<5;i++){r-=w[i];if(r<0)return i+1}return 1}
const hu17=hurt;
hurt=function(e,d){const n=dr.length;hu17(e,d);for(let i=n;i<dr.length;i++){const q=dr[i];if(q.t=='dport'&&!q.g){const z=mode=='realm'?z5(q.x,q.y):2,ok=[];DUN.forEach((D,j)=>{if(D.z<=ZMAX[z]&&D.z>=ZMIN[z])ok.push(j)});if(ok.length)q.k=ok[Math.random()*ok.length|0];q.g=pickGrade(z)}}};
const dp17=drawDPort;
drawDPort=function(d){dp17(d);const g=GR[(d.g||1)-1];ctx.save();ctx.strokeStyle=g.c;ctx.lineWidth=1.5;ctx.globalAlpha=.6+.3*Math.sin(T*5);ctx.beginPath();ctx.arc(d.x,d.y,11+(d.g||1)*.6,0,7);ctx.stroke();ctx.restore();ctx.font='bold 6px monospace';ctx.textAlign='center';ctx.fillStyle=g.c;ctx.fillText('GRADE '+(d.g||1),d.x,d.y+19)};
let PGR=1;
const mb17=mkBag;
mkBag=function(x,y,base,n){return mb17(x,y,base+(mode=='dungeon'&&DG&&DG.g?GR[DG.g-1].lt:0),n)};
const BOSSX=[];
function bs(w,h,fn,id,cols){const c=cv2(w,h,fn),f=document.createElement('canvas');f.width=c.width;f.height=c.height;const q=f.getContext('2d');q.drawImage(c,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='#fff';q.fillRect(0,0,f.width,f.height);[id,id+'#1',id+'#2'].forEach(k=>{SP[k]=c;FL[k]=f});COL[id]=cols}
bs(32,36,(g)=>{for(let y=10;y<=34;y++){const h=3+(y-10)*.55;R2(g,Math.round(16-h),y,Math.round(h*2),1,(y%5)?'#4a2a7a':'#6a3a9a')}CI(g,16,8,5,'#d8c8f0');R2(g,13,7,2,2,'#7affea');R2(g,18,7,2,2,'#7affea');[[5,6],[27,6],[16,1]].forEach(a=>{CI(g,a[0],a[1],4,'#e8e0ff');CI(g,a[0]+1.5,a[1],3.2,'#4a2a7a')});R2(g,9,18,14,2,'#c9a0ff')},'hecate',['#6a3a9a','#c9a0ff']);
bs(40,34,(g)=>{R2(g,6,16,28,12,'#d8a830');R2(g,4,28,5,6,'#b88820');R2(g,14,28,5,6,'#b88820');R2(g,24,28,5,6,'#b88820');R2(g,31,28,5,6,'#b88820');R2(g,2,14,10,5,'#e8c850');R2(g,28,10,10,8,'#f0e0a0');for(let i=0;i<6;i++)R2(g,28+i,6+(i>>1),1,10,'#f0e0a0');CI(g,12,8,6,'#e0b890');R2(g,6,4,12,4,'#2a5ab0');R2(g,6,8,3,8,'#ffd23a');R2(g,15,8,3,8,'#ffd23a');R2(g,9,9,2,2,'#222');R2(g,14,9,2,2,'#222');R2(g,10,13,5,1,'#8a4a3a')},'sphinx',['#d8a830','#2a5ab0']);
bs(40,40,(g)=>{CI(g,20,14,13,'#2a6a8a');CI(g,20,12,11,'#3a8aaa');R2(g,12,12,5,5,'#ffe060');R2(g,23,12,5,5,'#ffe060');R2(g,14,13,2,3,'#111');R2(g,25,13,2,3,'#111');for(let i=0;i<6;i++){const bx=6+i*5.5;for(let y=24;y<=38;y++){const x=bx+Math.sin(y*.5+i)*3;R2(g,Math.round(x),y,4,1,i%2?'#2a6a8a':'#3a8aaa')}}},'kraken',['#2a6a8a','#7affea']);
bs(44,32,(g)=>{R2(g,8,10,28,14,'#6a6a78');R2(g,8,10,28,3,'#8a8a98');R2(g,32,4,10,12,'#6a6a78');R2(g,36,0,4,6,'#6a6a78');R2(g,36,12,8,6,'#4a4a58');R2(g,38,10,2,2,'#ff3030');for(let i=0;i<4;i++)R2(g,40+i,16,1,3,'#fff');[[10,24],[16,24],[26,24],[32,24]].forEach(a=>R2(g,a[0],a[1],4,8,'#5a5a68'));for(let i=0;i<7;i++)R2(g,2+i*2,6+Math.round(Math.sin(i)*2),3,3,'#7a7a88');R2(g,0,12,10,4,'#5a5a68')},'fenrir',['#6a6a78','#ff4040']);
bs(36,38,(g)=>{R2(g,6,10,24,16,'#6a4a2a');for(let i=0;i<10;i++)R2(g,4+i*3,4+Math.abs(i-5)*-.0,4,3,'#8a6a3a');for(let y=0;y<8;y++){const h=14-y*1.6;R2(g,Math.round(18-h),y+2,Math.round(h*2),1,y%2?'#7a5a2a':'#8a6a3a')}R2(g,14,16,8,10,'#3a2a1a');R2(g,16,18,4,4,'#ffd23a');R2(g,10,26,3,10,'#d8a830');R2(g,23,26,3,10,'#d8a830');R2(g,6,34,8,2,'#d8a830');R2(g,22,34,8,2,'#d8a830');for(let i=0;i<5;i++)R2(g,2+i*7,8,2,6,'#e8e0cc')},'yaga',['#6a4a2a','#7affa0']);
bs(44,36,(g)=>{CI(g,22,18,8,'#2a2a38');CI(g,22,8,6,'#3a3a4a');R2(g,19,6,2,2,'#ff3a3a');R2(g,24,6,2,2,'#ff3a3a');R2(g,21,17,3,5,'#ff3a3a');for(let i=0;i<4;i++){[-1,1].forEach(s=>{const y0=10+i*5;for(let t=0;t<=12;t++){const x=22+s*(8+t*1.4),y=y0+(t<6?-t*.8:(t-6)*1.4);R2(g,Math.round(x),Math.round(y),2,2,'#3a3a4a')}})}},'anansi',['#3a3a4a','#ff3a3a']);
bs(40,40,(g)=>{for(let t=0;t<60;t++){const a=t/60*9,r=4+t*.28,x=20+Math.cos(a)*r,y=20+Math.sin(a)*r*.8;CI(g,x,y,3.5-t*.02,t%6<3?'#2aa86a':'#7ae0a0')}CI(g,20,20,4,'#ffd23a');[[5,8],[8,4],[34,10],[32,32]].forEach(a=>{R2(g,a[0],a[1],6,2,'#ff4a4a');R2(g,a[0]+1,a[1]+2,5,2,'#ffd23a')});R2(g,32,30,5,4,'#2aa86a');R2(g,36,31,2,2,'#ffd23a')},'quetz',['#2aa86a','#ff4a4a']);
bs(36,44,(g)=>{R2(g,10,2,16,10,'#b87a3a');R2(g,12,6,4,2,'#ffe060');R2(g,20,6,4,2,'#ffe060');R2(g,4,12,28,16,'#c88a4a');R2(g,0,12,8,8,'#a86a2a');R2(g,28,12,8,8,'#a86a2a');R2(g,14,16,8,8,'#ff7a20');R2(g,16,18,4,4,'#ffe060');R2(g,8,28,8,14,'#a86a2a');R2(g,20,28,8,14,'#a86a2a');R2(g,6,40,12,4,'#8a5a1a');R2(g,18,40,12,4,'#8a5a1a');for(let i=0;i<4;i++)R2(g,6+i*7,12,3,1,'#e8a860')},'talos',['#c88a4a','#ff7a20']);
const NB=[
{n:'Hecate\'s Crossroads',z:2,lay:'maze',pool:['wraith','bat','imp','spider'],f:['#3a2a5a','#352650','#40305f'],w:['#150f26','#150f26','#150f26'],fx:'20,0,36',pc:'180,120,255',props:['p_urn','p_pillar','p_bones'],pots:['w','x'],boss:{id:'hecate',n:'Hecate, Triple Moon',hp:4800,spd:30,dmg:28,xp:600,mvt:'orbit',atk:'hecate',t:3,r:12,k:2.5,boss:1,dun:1,lc:1}},
{n:'Sphinx Sanctum',z:2,lay:'rooms',pool:['mummy','scarab','golem','cyclops'],f:['#8a7a48','#84743f','#908050'],w:['#40371a','#40371a','#40371a'],fx:'30,22,0',pc:'255,210,90',props:['p_pillar','p_urn','p_coffin'],pots:['w','d'],boss:{id:'sphinx',n:'The Riddling Sphinx',hp:5200,spd:28,dmg:30,xp:650,mvt:'keep',atk:'sphinx',t:3,r:13,k:2.4,boss:1,dun:1,lc:1}},
{n:'Kraken\'s Maw',z:3,lay:'cave',pool:['crab','wraith','harpy','demon'],f:['#1c4a5a','#194454','#20505f'],w:['#0a1e26','#0a1e26','#0a1e26'],fx:'0,10,24',pc:'60,200,220',props:['p_coral','p_urn','p_pillar'],pots:['h','l'],boss:{id:'kraken',n:'The Great Kraken',hp:7000,spd:0,dmg:32,xp:800,mvt:'still',atk:'kraken',t:3,r:15,k:2.6,boss:1,dun:1,lc:1}},
{n:'Fenrir\'s Den',z:3,lay:'cave',pool:['wolf','draugr','golem','spider'],f:['#5a6a7a','#556574','#607080'],w:['#262e38','#262e38','#262e38'],fx:'6,14,26',pc:'170,210,255',props:['p_icecryst','p_bones','p_pillar'],pots:['a','s'],boss:{id:'fenrir',n:'Fenrir, Chain-Breaker',hp:6500,spd:50,dmg:34,xp:780,mvt:'chase',atk:'fenrir',t:3,r:13,k:2.4,boss:1,dun:1,lc:1}},
{n:'Baba Yaga\'s Grove',z:2,lay:'maze',pool:['treant','spider','imp','bat'],f:['#3a5a2a','#365426','#3e602e'],w:['#1a2a12','#1a2a12','#1a2a12'],fx:'4,18,2',pc:'120,255,140',props:['mush','p_bones','p_urn'],pots:['x','h'],boss:{id:'yaga',n:'Baba Yaga\'s Hut',hp:5000,spd:22,dmg:28,xp:620,mvt:'wander',atk:'yaga',mn:'imp',t:3,r:14,k:2.5,boss:1,dun:1,lc:1}},
{n:'Anansi\'s Loom',z:3,lay:'rooms',pool:['spider','scarab','wraith','harpy'],f:['#4a4a5a','#454554','#505060'],w:['#1e1e28','#1e1e28','#1e1e28'],fx:'14,14,22',pc:'230,230,255',props:['p_bones','p_pillar','p_urn'],pots:['x','d'],boss:{id:'anansi',n:'Anansi, the Weaver',hp:6000,spd:32,dmg:32,xp:760,mvt:'keep',atk:'anansi',t:3,r:13,k:2.5,boss:1,dun:1,lc:1}},
{n:'Quetzal Spire',z:3,lay:'rooms',pool:['harpy','griffin','lich','demon'],f:['#3a6a4a','#366444','#3e7050'],w:['#12301e','#12301e','#12301e'],fx:'0,22,10',pc:'80,255,160',props:['p_pillar','mush','p_urn'],pots:['s','w'],boss:{id:'quetz',n:'Quetzalcoatl',hp:7200,spd:36,dmg:34,xp:850,mvt:'orbit',atk:'quetz',t:3,r:13,k:2.7,boss:1,dun:1,lc:1}},
{n:'Talos Foundry',z:3,lay:'maze',pool:['golem','ember','cyclops','demon'],f:['#7a5a3a','#725236','#80623e'],w:['#341f10','#341f10','#341f10'],fx:'34,12,0',pc:'255,140,50',props:['p_cauldron','p_pillar','p_crate'],pots:['a','h'],boss:{id:'talos',n:'Talos, Bronze Colossus',hp:8000,spd:30,dmg:36,xp:900,mvt:'chase',atk:'talos',t:3,r:14,k:2.8,boss:1,dun:1,lc:1}}];
DUN.splice(DUN.length-1,0,...NB);
const SETN={redcap:['Redcap','Redcap\'s Raiment'],warden:['Warden','Tomb Warden\'s Shroud'],jarl:['Jarl','Ember Jarl\'s Forgeplate'],leviathan:['Abyssal','Abyssal Regalia'],oni:['Oni','Oni\'s Fury'],hydra:['Hydra','Lernaean Scales'],jotun:['Jotun','Jotun\'s Rime'],camazotz:['Batlord','Batlord\'s Guise'],minoking:['Labyrinth','Labyrinth King\'s Garb'],hecate:['Hecate','Hecate\'s Trinity'],sphinx:['Sphinx','Riddlemaster\'s Gold'],kraken:['Kraken','Kraken\'s Deep'],fenrir:['Fenrir','Fenrir\'s Fang'],yaga:['Hag','Hag\'s Hearth'],anansi:['Weaver','Weaver\'s Web'],quetz:['Quetzal','Plumed Serpent'],talos:['Talos','Bronze Colossus'],lich:['Unmade','Unmade King\'s Ruin']};
const SETD={};DUN.forEach((D,k)=>{const b=D.boss.id,s=SETN[b]||[D.boss.n,D.boss.n+'\'s Set'],p=(D.pots&&D.pots.length>=2?D.pots:['a','d','x','w']).slice(0,2);SETD[b]={id:b,k,sn:s[0],n:s[1],p,z:D.z>=3?3:D.z}});
function setCounts(){const c={};if(!P)return c;for(const s of SLOT){const it=P.eq[s];if(it&&it.set)c[it.set]=(c[it.set]||0)+1}return c}
function setBon(id,n){const S=SETD[id],b={};if(!S)return b;const[p,q]=S.p;if(n>=2){b[p]=(b[p]||0)+3;b[q]=(b[q]||0)+3}if(n>=3){b[p]+=2;b[q]+=2;b.l=(b.l||0)+25}if(n>=4){b[p]+=3;b[q]+=3;b.l=(b.l||0)+25}return b}
function setDmg(){const c=setCounts();for(const k in c)if(c[k]>=4)return .1;return 0}
const bo17=bonusOf;
bonusOf=function(){const b=bo17(),c=setCounts();for(const id in c){const sb=setBon(id,c[id]);for(const k in sb)b[k]=(b[k]||0)+sb[k]}return b};
const fr17=fire;
fire=function(){const n=pb.length;fr17();const sd=setDmg();if(sd)for(let i=n;i<pb.length;i++)pb[i].d*=1+sd};
function mkSetPiece(bossId){const S=SETD[bossId];if(!S)return null;const g=(DG&&DG.g)||1,tier=Math.min(8,5+(S.z>=3?1:0)+(g>=3?1:0)+(g>=5?1:0)),it={slot:SLOT[Math.random()*4|0],tier};decorate(it,P.c.id);it.bon=rollBon(tier)||{[S.p[Math.random()*2|0]]:2+tier-4};if(Math.random()<.5){const k='adsxhwlm'[Math.random()*8|0];it.bon[k]=(it.bon[k]||0)+(k=='l'?6:k=='m'?5:1)}
 const NO={weapon:WN[it.wt]||'Blade',armor:AN[it.at]||'Plate',ability:BN[it.ak]||'Charm',ring:'Signet'}[it.slot];it.nm=S.sn+'\'s '+NO;it.set=bossId;it.sb=1;return it}
function dropSet(e){if(mode!='dungeon'||!e.dun||!e.boss)return;const g=(DG&&DG.g)||1;let n=0;if(Math.random()<.3+.08*(g-1))n=1;if(n&&g>=2&&Math.random()<.08*(g-1))n=2;if(!n)return;const items=[];for(let i=0;i<n;i++){const p=mkSetPiece(e.id);if(p)items.push(p)}
 if(items.length){dr.push({x:e.x+14,y:e.y+10,t:'bag',items,col:'white',l:120});note('A SET PIECE DROPPED!');sfx('rare')}}
const hu18=hurt;
hurt=function(e,d){const was=e.dead;hu18(e,d);if(!was&&e.dead)dropSet(e)};
const it17=invTap;
invTap=function(i){const it=P.inv[i];if(sellMode&&mode=='nexus'&&it&&it.sb){note('Soulbound: cannot be sold');return}it17(i)};
const bz17=bazaarUI;
bazaarUI=function(){BZS=BZS.filter(i=>!(P.inv[i]&&P.inv[i].sb));bz17()};
const cell18=cell;
cell=function(x,y,w,h,it,fn,lab){cell18(x,y,w,h,it,fn,lab);if(it&&it.set){ctx.strokeStyle='#ffd23a';ctx.setLineDash([3,2]);ctx.strokeRect(x+3,y+3,w-6,h-6);ctx.setLineDash([]);txt('SET',x+w-22,y+h-3,7,'#ffd23a')}};
const iu17=invUI;
invUI=function(){iu17();if(!pan||!SELI||!SELI.set)return;const S=SETD[SELI.set],c=setCounts()[SELI.set]||0,rx=pan.x+10+4*60+10;let y=pan.y+pan.h-62;
 txt(S.n+'  ('+c+'/4)  SOULBOUND',rx,y,9,'#ffd23a');const nm={a:'ATT',d:'DEF',s:'SPD',x:'DEX',h:'VIT',w:'WIS',l:'HP',m:'MP'};[2,3,4].forEach((n,i)=>{const b=setBon(S.id,n);txt(n+'pc: '+Object.keys(b).map(k=>'+'+b[k]+' '+nm[k]).join(' ')+(n==4?' +10% dmg':''),rx,y+11+i*10,8,c>=n?'#8f8':'#889')})};
const ed17=enterDungeon;
enterDungeon=function(k){const g=PGR||1;PGR=1;ed17(k);DG.g=g;const G=GR[g-1];for(const e of en){if(e.boss&&e.dun){e.hp=e.mx=Math.round(e.hp*1.25*G.hp);e.dmg=Math.round(e.dmg*1.15*G.dm)}else{e.hp=e.mx=Math.round(e.hp*(1+(G.hp-1)*.35));e.dmg=Math.round(e.dmg*(1+(G.dm-1)*.5));e.lc=Math.min(.9,(e.lc||0)*G.ch)}}if(g>1)note('GRADE '+g+' '+G.n.toUpperCase()+': '+DUN[k].n)};
const SLAMS=[];
function sp17(e,id,n){const t=EN.find(q=>q.id==id);if(t&&en.length<70)for(let i=0;i<n;i++)add(t,e.x+(Math.random()*30-15),e.y+(Math.random()*30-15))}
const atk17=atkE;
atkE=function(e,d,a){const pre=e.cd,v=120,m=e.dmg;if(e.dun&&e.boss&&d>420&&!/^(hecate|sphinx|kraken|fenrir|yaga|anansi|quetz|talos)$/.test(e.atk)){return atk17(e,d,a)}
 const K=e.atk;if(K!='hecate'&&K!='sphinx'&&K!='kraken'&&K!='fenrir'&&K!='yaga'&&K!='anansi'&&K!='quetz'&&K!='talos'){atk17(e,d,a);if(e.dun&&e.boss&&e.cd>(pre>0?pre:0)&&pre<=0)e.cd*=e.rg?.65:.85;return}
 if(d>420)return;const hp=e.hp/e.mx,rg=e.rg?1.35:1;
 if(K=='hecate'){if(e.cd>0)return;e.t3=(e.t3||0)+.1;for(let i=0;i<3;i++)bul(eb,e.x,e.y,e.t3*1.3+i*2.094,v,m,{rg:380,col:'#c9a0ff',sz:4});e.cd=.09/rg;e.n3=(e.n3||0)+1;if(e.n3%90==0)sp17(e,'wraith',2);if(hp<.6&&e.n3%28==0)for(let i=-2;i<=2;i++)bul(eb,e.x,e.y,a+i*.15,v*1.5,m*1.2,{rg:380,col:'#ff8aff',sz:4});return}
 if(K=='sphinx'){const ph=(T*rg)%7;if(ph<2.5){if(e.cd>0)return;bul(eb,e.x,e.y,a+(Math.random()-.5)*.1,v*1.4,m,{rg:380,col:'#ffd23a',sz:3});e.cd=.09}else if(ph>3.6){if(T<(e.nr||0))return;e.nr=T+1.7/rg;for(let i=0;i<28;i++){const an=i/28*6.2832;if(Math.abs(Math.atan2(Math.sin(an-a),Math.cos(an-a)))<.34)continue;bul(eb,e.x,e.y,an,v*.85,m,{rg:380,col:'#fd6',sz:4})}}return}
 if(K=='kraken'){if(T<(e.nr||0))return;e.nr=T+1.5/rg;const px=P.x+(P.mx||0)*30,py=P.y+(P.my||0)*30;SLAMS.push({x:px,y:py,t:.95,r:30,d:m*1.2});if((e.n3=(e.n3||0)+1)%4==0)for(let i=0;i<16;i++)bul(eb,e.x,e.y,i/16*6.2832+T,v*.55,m,{rg:380,col:'#6cf',sz:4});if(hp<.5&&e.n3%2==0)SLAMS.push({x:P.x+Math.random()*90-45,y:P.y+Math.random()*90-45,t:1.1,r:26,d:m});return}
 if(K=='fenrir'){const dt=Math.min(.05,T-(e.lt||T));e.lt=T;if(!e.fs){e.fs=1;e.ft=T+1.8}
  if(e.fs==1){if(e.cd<=0){for(let i=-1;i<=1;i++)bul(eb,e.x,e.y,a+i*.22,v*1.1,m,{rg:380,col:'#cfe',sz:3});e.cd=.8/rg}if(T>e.ft){e.fs=2;e.ft=T+.55;e.ca=a;e.hf=.5}}
  else if(e.fs==2){e.hf=.1;if(T>e.ft){e.fs=3;e.ft=T+.7}}
  else if(e.fs==3){const dx=Math.cos(e.ca)*300*dt,dy=Math.sin(e.ca)*300*dt;mv(e,dx,dy,8);if((e.tr=(e.tr||0)+dt)>.06){e.tr=0;bul(eb,e.x,e.y,e.ca+1.5708,v*.7,m*.8,{rg:200,col:'#9bd',sz:3});bul(eb,e.x,e.y,e.ca-1.5708,v*.7,m*.8,{rg:200,col:'#9bd',sz:3})}if(T>e.ft){e.fs=1;e.ft=T+2.4/rg;for(let i=0;i<18;i++)bul(eb,e.x,e.y,i/18*6.2832,v*.9,m,{rg:380,col:'#fff',sz:4})}}return}
 if(K=='yaga'){if(T<(e.nr||0))return;e.nr=T+1.0/rg;for(let i=-1;i<=1;i++)bul(eb,e.x,e.y,a+i*.5,70,m,{rg:420,col:'#7affa0',sz:5,hm:1});if((e.n3=(e.n3||0)+1)%6==0)sp17(e,'imp',2);if(hp<.5)for(let i=0;i<8;i++)bul(eb,e.x,e.y,i/8*6.2832+T,v*.8,m,{rg:380,col:'#ffd23a',sz:3});return}
 if(K=='anansi'){if(T<(e.nr||0))return;e.nr=T+2.1/rg;const gap=(Math.random()*13|0)-6;for(let i=-7;i<=7;i++){if(Math.abs(i-gap)<=1)continue;const off=i*13;bul(eb,e.x+Math.cos(a+1.5708)*off,e.y+Math.sin(a+1.5708)*off,a,72,m,{rg:420,col:'#e8e8ff',sz:3})}for(let i=-2;i<=2;i++)bul(eb,e.x,e.y,a+i*.18,v*1.4,m,{rg:380,col:'#f55',sz:3});return}
 if(K=='quetz'){if(e.cd>0)return;const sg=Math.sin(T*.5)>0?1:-1;e.t3=(e.t3||0)+.16*sg;for(let i=0;i<4;i++)bul(eb,e.x,e.y,e.t3+i*1.5708,v,m,{rg:380,col:i%2?'#2aa86a':'#ffd23a',sz:4});e.cd=.11/rg;if((e.n3=(e.n3||0)+1)%22==0)for(let i=-1;i<=1;i++)bul(eb,e.x,e.y,a+i*.12,v*1.8,m*1.2,{rg:380,col:'#f55',sz:4});return}
 if(K=='talos'){const ph=(T*rg)%6;if(ph<1.6){if(e.cd>0)return;e.t3=(e.t3||0)+.2;for(let i=0;i<8;i++)bul(eb,e.x,e.y,e.t3+i*.7854,v*1.1,m,{rg:380,col:'#ff7a20',sz:4});e.cd=.09}else if(ph>4.2){if(T<(e.nr||0))return;e.nr=T+1.2/rg;for(let i=0;i<26;i++)bul(eb,e.x,e.y,i/26*6.2832,v*.6,m,{rg:380,col:'#ffd23a',sz:5});for(let i=0;i<26;i++)bul(eb,e.x,e.y,i/26*6.2832+.12,v*.9,m,{rg:380,col:'#ffd23a',sz:3})}return}};
const up17=upd;
upd=function(dt){if(P&&scene=='play'){for(const d of dr)if(d.t=='dport'&&dist(d,P)<12){PGR=d.g||1;break}
  for(const e of en)if(e.dun&&e.boss&&!e.rg&&e.hp<e.mx*.45){e.rg=1;e.spd*=1.25;shake=.6;note(e.n.toUpperCase()+' ENRAGES!');fxr.push({x:e.x,y:e.y,r:40,l:.5});sfx('boss')}
  for(const b of eb)if(b.hm){const an=Math.atan2(P.y-b.y,P.x-b.x),cur=Math.atan2(b.vy,b.vx);let df=Math.atan2(Math.sin(an-cur),Math.cos(an-cur));df=Math.max(-1.6*dt,Math.min(1.6*dt,df));const sp=Math.hypot(b.vx,b.vy);b.vx=Math.cos(cur+df)*sp;b.vy=Math.sin(cur+df)*sp}
  for(let i=SLAMS.length-1;i>=0;i--){const s=SLAMS[i];s.t-=dt;if(s.t<=0){SLAMS.splice(i,1);if(mode=='dungeon'){if(P.dash<=0&&dist(s,P)<s.r)hitP(s.d);shake=Math.max(shake,.2);for(let j=0;j<12;j++)bul(eb,s.x,s.y,j/12*6.2832,70,s.d*.6,{rg:150,col:'#6cf',sz:3})}}}}
 up17(dt)};
const dw17=drawWeapon;
drawWeapon=function(){dw17();for(const s of SLAMS){const f=1-Math.max(0,s.t)/1;ctx.strokeStyle='rgba(255,60,60,'+(.4+.4*f)+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(s.x,s.y,s.r*(.3+.7*f),0,7);ctx.stroke();ctx.fillStyle='rgba(255,60,60,'+(.12*f)+')';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.fill();ctx.lineWidth=1}};
const hud17=hud;
hud=function(){hud17();if(mode=='dungeon'&&DG&&DG.g){const G=GR[DG.g-1];txt('GRADE '+DG.g+' '+G.n.toUpperCase(),W/2,H-110,10,G.c,'center')}};
