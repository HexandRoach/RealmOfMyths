// rebal.js v10: RotMG-derived class stats, weapon types and ranges, enemy shot range cap, stat readout
const HRS={
goblin:{st:[720,252,55,25,65,75,40,50],w:'dagger'},
skeleton:{st:[700,252,75,25,55,50,40,50],w:'bow'},
minotaur:{st:[770,252,75,25,50,50,75,50],w:'sword',o:{n:3,sp:.34,r:3.2,sz:4,wf:1.0}},
medusa:{st:[670,385,65,25,60,65,40,75],w:'orb'},
banshee:{st:[670,385,75,25,50,75,40,60],w:'staff'},
kitsune:{st:[720,252,65,25,75,75,40,60],w:'dagger'},
anubis:{st:[770,252,55,30,55,55,60,75],w:'sword',wn:'Khopesh'},
shaman:{st:[670,385,70,25,60,60,75,60],w:'wand'},
dryad:{st:[670,385,55,25,55,60,40,75],w:'wand'},
dragonkin:{st:[770,252,50,40,50,50,75,50],w:'sword',o:{sz:6}}};
const WPN={
dagger:{r:5.6,v:240,n:1,sp:0,sz:3,pi:0,wv:0,wf:1},
bow:{r:7.04,v:260,n:1,sp:0,sz:3,pi:1,wv:0,wf:1},
sword:{r:3.5,v:200,n:1,sp:0,sz:5,pi:0,wv:0,wf:1.3},
staff:{r:8.6,v:200,n:2,sp:.1,sz:3,pi:0,wv:45,wf:1},
orb:{r:8.55,v:210,n:1,sp:0,sz:4,pi:0,wv:0,wf:1},
wand:{r:9,v:230,n:1,sp:0,sz:3,pi:0,wv:0,wf:1}};
CL.forEach(c=>{const r=HRS[c.id],w=Object.assign({},WPN[r.w],r.o||{});c.st=r.st;c.wt=r.w;
 const m1=(.5+.35*r.st[2]/50)*(1.5+6.5*.35*r.st[5]/75);
 c.wd=Math.round(90*w.wf/(m1*w.n));c.wr=1;c.rate=1.5+6.5*.35*r.st[5]/75;
 c.sh=Object.assign({},c.sh,{n:w.n,sp:w.sp,v:w.v,rg:w.r*16,sz:w.sz,pi:w.pi,wv:w.wv});
 if(r.wn)c.wn=r.wn;c.hp=Math.round(r.st[0]*.3*.8);c.dmg=c.wd;c.spd=1});
const bul5=bul;
bul=function(L,x,y,a,v,d,o){if(L===eb)o.rg=Math.min(o.rg||300,175);bul5(L,x,y,a,v,d,o)};
const atk5=atkE;
atkE=function(e,d,a){if(d>190)return;atk5(e,d,a)};
const up5=upd;
upd=function(dt){for(const b of pb)if(b.wv){b.age=(b.age||0)+dt;const dv=Math.cos(b.age*13+(b.wp||0))*b.wv;b.x-=Math.sin(b.a)*dv*dt;b.y+=Math.cos(b.a)*dv*dt}up5(dt)};
const inv5=invUI;
invUI=function(){inv5();if(!pan)return;const rx=pan.x+10+4*68+10,y=pan.y+216,r=v=>Math.round(v);
 txt('HP '+r(mhp())+'  MP '+r(mmp())+'  ATT '+r(eff(2,'a'))+'  DEF '+r(eff(3,'d')),rx,y,9,'#cde');
 txt('SPD '+r(eff(4,'s'))+'  DEX '+r(eff(5,'x'))+'  VIT '+r(eff(6,'h'))+'  WIS '+r(eff(7,'w')),rx,y+12,9,'#cde');
 txt('Range '+(P.c.sh.rg/16).toFixed(1)+' tiles   '+rateP().toFixed(1)+' shots/s',rx,y+24,9,'#fc6')};
