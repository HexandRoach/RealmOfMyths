// newheroes.js v21: 5 new heroes (Stonewarden, Pyromancer, Windcaller, Reaper, Tidecaller), new weapon types, class DPS rebalance, gear tier curve
(function(){
WPN.hammer={r:3.1,v:190,n:1,sp:0,sz:6,pi:0,wv:0,wf:1.1};
WPN.pyre={r:6.8,v:210,n:3,sp:.17,sz:4,pi:0,wv:0,wf:.8};
WPN.chakram={r:7.2,v:250,n:1,sp:0,sz:4,pi:1,wv:0,wf:1};
WPN.scythe={r:2.9,v:210,n:3,sp:.5,sz:5,pi:1,wv:0,wf:1.2};
WPN.trident={r:5.4,v:240,n:1,sp:0,sz:4,pi:1,wv:0,wf:1};
Object.assign(WN,{hammer:'Warhammer',pyre:'Pyre Staff',chakram:'Chakram',scythe:'Scythe',trident:'Trident'});
['hammer','scythe','trident','chakram'].forEach(t=>MELEE.add(t));
const wl22=wl;
wl=function(t,gc){const a=[],P1=(u,v,c)=>a.push([u,v,c]);
 switch(t){
 case'hammer':for(let u=-2;u<=7;u++)P1(u,0,'#6a4a2a');for(let u=8;u<=11;u++)for(let v=-2;v<=2;v++)P1(u,v,(u+v)%2?'#9a9aa4':'#7a7a86');P1(11,-2,gc);P1(11,2,gc);return a;
 case'pyre':for(let u=-1;u<=6;u++)P1(u,0,'#5a3a2a');P1(7,-1,'#a8300e');P1(7,1,'#a8300e');for(let u=7;u<=9;u++)for(let v=-1;v<=1;v++)P1(u,v,u==8&&v==0?'#ffe080':gc);P1(10,0,'#ffd23a');return a;
 case'chakram':[[3,-3],[4,-3],[5,-2],[6,-1],[6,0],[6,1],[5,2],[4,3],[3,3],[2,2],[1,1],[1,0],[1,-1],[2,-2]].forEach(p=>P1(p[0],p[1],'#d8d8e8'));P1(1,0,gc);P1(6,0,gc);return a;
 case'scythe':for(let u=-3;u<=8;u++)P1(u,0,'#4a3a2a');[[8,-1],[9,-2],[10,-2],[11,-1],[12,0],[12,1],[10,-1],[9,-1]].forEach(p=>P1(p[0],p[1],(p[0]+p[1])%2?'#e8e8f4':'#b8b8cc'));P1(12,1,gc);return a;
 case'trident':for(let u=-2;u<=8;u++)P1(u,0,'#7a5a3a');for(let v=-2;v<=2;v++)P1(9,v,'#d8e8f8');P1(10,-2,'#ffffff');P1(10,0,'#ffffff');P1(10,2,'#ffffff');P1(11,0,gc);return a}
 return wl22(t,gc)};
const NH=[
{id:'golem',n:'Stonewarden',role:'Warden',o:'Dwarven',cost:360,req:[['minotaur',18],['dragonkin',12]],wn:'Oathbreaker Maul',col:'#d8a030',fx:'splash',ab:{n:'Bulwark',mp:45,k:'ward'},st:[800,252,60,45,45,45,70,50],w:'hammer',hd:'helm',bd:'plate',pal:['#9a9aa4','#4a4a54','#d8a030'],arm:'heavy',abf:'shield'},
{id:'phoenix',n:'Pyromancer',role:'Pyromancer',o:'Phoenix-kin',cost:380,req:[['banshee',18],['dragonkin',10]],wn:'Cinder Pyre',col:'#ff7a20',fx:'burn',ab:{n:'Rebirth',mp:70,k:'rebirth'},st:[660,400,75,25,55,65,40,70],w:'pyre',hd:'wild',bd:'robe',pal:['#ffcf8a','#a8300e','#ff6a20'],arm:'robe',abf:'tome'},
{id:'harpy',n:'Windcaller',role:'Skirmisher',o:'Sky-folk',cost:340,req:[['kitsune',16],['huntress',12]],wn:'Gale Chakram',col:'#7affea',ab:{n:'Gale',mp:35,k:'gale'},st:[680,300,65,25,75,70,40,60],w:'chakram',hd:'wild',bd:'leather',pal:['#d8b090','#2a6a8a','#7affea'],arm:'leather',abf:'cloak'},
{id:'revenant',n:'Reaper',role:'Reaper',o:'Underworld',cost:400,req:[['helwitch',16],['ronin',14]],wn:'Harvest Scythe',col:'#b070ff',ab:{n:'Harvest',mp:50,k:'harvest'},st:[750,300,75,30,55,55,60,60],w:'scythe',hd:'skull',bd:'ragged',pal:['#cfd8e0','#2a1a3a','#b070ff'],arm:'robe',abf:'totem'},
{id:'selkie',n:'Tidecaller',role:'Tidecaller',o:'Celtic',cost:330,req:[['medusa',16],['dryad',12]],wn:'Brinewrack Trident',col:'#4ac8ff',ab:{n:'Riptide',mp:45,k:'tide'},st:[690,380,60,25,60,65,45,75],w:'trident',hd:'ghost',bd:'robe',pal:['#9ad8e8','#1a4a7a','#7affd0'],arm:'robe',abf:'spell'}];
const PTf=(n,c,c2)=>(d,px,sy)=>PT[n](d,px,sy,c,c2);
const EX={golem:(d,px,sy)=>{PT.shoulders(d,px,sy,'#d8a030');PT.cracks(d,px,sy,'#ffd070')},phoenix:(d,px,sy)=>{PT.flames(d,px,sy,'#ff8a20','#ffd23a');PT.wings(d,px,sy,'#ff6a20','#ffd23a')},harpy:(d,px,sy)=>{PT.wings(d,px,sy,'#2a6a8a','#7affea')},revenant:(d,px,sy)=>{PT.cape(d,px,sy,'#2a1a3a','#14081f');PT.aura(d,px,sy,'#b070ff')},selkie:(d,px,sy)=>{PT.scarf(d,px,sy,'#7affd0');PT.aura(d,px,sy,'#4ac8ff')}};
NH.forEach(h=>{const r={st:h.st,w:h.w,wn:h.wn},w=WPN[h.w],c={id:h.id,n:h.n,role:h.role,o:h.o,cost:h.cost,req:h.req,hp:0,spd:1,dmg:0,rate:0,wn:h.wn,sh:{n:1,sp:0,v:200,rg:100,col:h.col,sz:3},ab:h.ab};if(h.fx)c.sh.fx=h.fx;
 const m1=(.5+.35*r.st[2]/50)*(1.5+6.5*.35*r.st[5]/75);c.st=r.st;c.wt=r.w;c.wd=Math.round(90*w.wf/(m1*w.n));c.wr=1;c.rate=1.5+6.5*.35*r.st[5]/75;c.sh=Object.assign({},c.sh,{n:w.n,sp:w.sp,v:w.v,rg:w.r*16,sz:w.sz,pi:w.pi,wv:w.wv});c.hp=Math.round(r.st[0]*.3*.8);c.dmg=c.wd;c.spd=1;CL.push(c);
 HEROW.add(h.id);HWT[h.id]=h.w;ARM[h.id]=h.arm;ABF[h.id]=h.abf;COL[h.id]=h.pal;HEAD[h.id]=SHT[h.hd];ART[h.id]=mir(SHT[h.hd].concat(SBT[h.bd]));COSF[h.id]=EX[h.id]});
NEWAB.ward=function(){P.ward=4;fxr.push({x:P.x,y:P.y,r:70,l:.4});burst(P.x,P.y,'#d8a030',18,90,2);en.forEach(e=>{if(!e.dead&&dist(e,P)<70){const a=Math.atan2(e.y-P.y,e.x-P.x);mv(e,Math.cos(a)*28,Math.sin(a)*28,e.r||5);if(!e.boss)e.st=Math.max(e.st||0,.8)}})};
NEWAB.rebirth=function(){P.hp=Math.min(mhp(),P.hp+mhp()*.35);fxr.push({x:P.x,y:P.y,r:110,l:.5});burst(P.x,P.y,'#ff8a30',26,110,3);for(let i=0;i<16;i++)bul(pb,P.x,P.y,i/16*6.283,230,dmgP()*apP()*1.2,{rg:120,col:'#ff7a20',sz:4,pi:1,fx:'burn'})};
NEWAB.gale=function(){P.hs=3;fxr.push({x:P.x,y:P.y,r:100,l:.4});burst(P.x,P.y,'#7affea',20,100,2);en.forEach(e=>{if(!e.dead&&dist(e,P)<110){const a=Math.atan2(e.y-P.y,e.x-P.x);mv(e,Math.cos(a)*48,Math.sin(a)*48,e.r||5);hurt(e,dmgP()*apP()*.8)}})};
NEWAB.harvest=function(){const D=dmgP()*apP();let h=0;fxr.push({x:P.x,y:P.y,r:130,l:.4});burst(P.x,P.y,'#b070ff',22,100,2);en.forEach(e=>{if(e.dead||dist(e,P)>130)return;if(!e.boss&&e.hp<e.mx*.3){h+=8;hurt(e,e.hp+1)}else hurt(e,D*1.3)});P.hp=Math.min(mhp(),P.hp+Math.min(60,h))};
NEWAB.tide=function(){const a=Math.atan2(P.ay,P.ax),D=dmgP()*apP()*1.1;for(let i=-3;i<=3;i++)bul(pb,P.x,P.y,a+i*.07,240,D,{rg:190,col:'#4ac8ff',sz:4,pi:1,fx:'stun'});fxr.push({x:P.x,y:P.y,r:40,l:.3})};
const hw22=hitP;hitP=function(d){hw22(P&&P.ward>0?d*.3:d)};
// class DPS rebalance: target damage per second by weapon range, scaled by role
const RM={Priest:.9,Bard:.9,Warden:.9,Summoner:.96,Necromancer:.96,Mystic:.97,Tidecaller:.96};
globalThis.BAL={tgt:c=>{const rt=c.sh.rg/16,b=rt<=3.5?860:rt<=5.5?810:rt<=7.5?760:710;return b*(RM[c.role]||1)*(c.sh.pi?.96:1)},dps:c=>{const rate=(1.5+6.5*c.st[5]/75)*c.wr;return rate*c.wd*(.5+c.st[2]/50)*1.98*c.sh.n}};
CL.forEach(c=>{const rate=(1.5+6.5*c.st[5]/75)*c.wr;c.wd=Math.max(1,Math.round(BAL.tgt(c)/(rate*(.5+c.st[2]/50)*1.98*c.sh.n)));c.dmg=c.wd});
// gear: weapon tier curve with diminishing returns (T8 stays ~2.0x), early tiers matter more
const WM=t=>t<1?.86:1+Math.pow((t-1)/7,.85);
const fr22=fire;fire=function(){const n=pb.length,t=tr('weapon');fr22();const k=WM(t)/(1+.14*(t-1));if(Math.abs(k-1)>.001)for(let i=n;i<pb.length;i++)pb[i].d*=k;if(P.c.id=='harpy')for(let i=n;i<pb.length;i++){pb[i].bm=1;pb[i].half=pb[i].life;pb[i].life*=2.1;pb[i].ag=0}};
const up22=upd;upd=function(dt){if(P&&scene=='play'){if(P.ward>0)P.ward-=dt;for(const b of pb)if(b.bm&&!b.rv){b.ag+=dt;if(b.ag>=b.half){b.vx=-b.vx;b.vy=-b.vy;b.rv=1;b.hit=[]}}}up22(dt)};
const dw22=drawWeapon;drawWeapon=function(){dw22();if(P&&P.ward>0&&(mode=='realm'||mode=='dungeon')){ctx.save();ctx.strokeStyle='rgba(216,160,48,'+(.4+.3*Math.sin(T*10))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y-2,16,0,7);ctx.stroke();ctx.restore()}};
})();
