// rebal.js v12: RotMG-derived class stats, weapon types and ranges, 8 new classes, enemy shot range cap, stat readout
CL.push(
{id:'nightblade',n:'Nightblade',role:'Assassin',o:'Greek',cost:130,req:[['goblin',14]],hp:0,spd:1,dmg:0,rate:0,wn:'Nyx Kris',sh:{n:1,sp:0,v:240,rg:90,col:'#7aff7a',sz:3,fx:'burn'},ab:{n:'Venom Cloud',mp:40,k:'poison'}},
{id:'huntress',n:'Amazon',role:'Huntress',o:'Greek',cost:100,req:[['skeleton',12]],hp:0,spd:1,dmg:0,rate:0,wn:'Artemis Bow',sh:{n:1,sp:0,v:260,rg:113,col:'#e8c070',sz:3,pi:1},ab:{n:'Snare Trap',mp:30,k:'trap'}},
{id:'ronin',n:'Ronin',role:'Samurai',o:'Japanese',cost:160,req:[['minotaur',14]],hp:0,spd:1,dmg:0,rate:0,wn:'Wanderer Katana',sh:{n:1,sp:0,v:220,rg:76,col:'#ffffff',sz:4},ab:{n:'Bloodlust',mp:40,k:'rage'}},
{id:'shinobi',n:'Shinobi',role:'Ninja',o:'Japanese',cost:200,req:[['nightblade',12]],hp:0,spd:1,dmg:0,rate:0,wn:'Shadow Stars',sh:{n:1,sp:0,v:280,rg:100,col:'#c8d0e0',sz:3},ab:{n:'Shadow Rush',mp:35,k:'haste'}},
{id:'helwitch',n:'Hel Witch',role:'Necromancer',o:'Norse',cost:220,req:[['banshee',14]],hp:0,spd:1,dmg:0,rate:0,wn:'Skull Staff',sh:{n:1,sp:0,v:200,rg:134,col:'#6aff9a',sz:4},ab:{n:'Soul Drain',mp:35,k:'drain'}},
{id:'skald',n:'Skald',role:'Bard',o:'Norse',cost:240,req:[['medusa',15]],hp:0,spd:1,dmg:0,rate:0,wn:'Saga Lute',sh:{n:1,sp:0,v:230,rg:113,col:'#ffd06a',sz:3},ab:{n:'War Song',mp:45,k:'inspire'}},
{id:'kensei',n:'Kensei',role:'Kensei',o:'Japanese',cost:280,req:[['ronin',15]],hp:0,spd:1,dmg:0,rate:0,wn:'Sacred Blade',sh:{n:1,sp:0,v:220,rg:76,col:'#e0f0ff',sz:4},ab:{n:'Crescent Cleave',mp:40,k:'cleave'}},
{id:'caller',n:'Spirit Caller',role:'Summoner',o:'African',cost:320,req:[['shaman',16],['dryad',14]],hp:0,spd:1,dmg:0,rate:0,wn:'Ancestor Rattle',sh:{n:1,sp:0,v:200,rg:120,col:'#3fe0b0',sz:4},ab:{n:'Call Spirits',mp:60,k:'spirits'}});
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
dragonkin:{st:[770,252,50,40,50,50,75,50],w:'sword',o:{sz:6}},
nightblade:{st:[720,305,65,25,65,75,40,60],w:'kris'},
huntress:{st:[700,305,65,25,50,60,40,50],w:'bow'},
ronin:{st:[720,252,75,30,55,55,60,60],w:'katana'},
shinobi:{st:[720,252,70,25,60,70,60,70],w:'star'},
helwitch:{st:[670,385,75,25,50,60,40,75],w:'skull'},
skald:{st:[670,385,55,25,55,70,45,75],w:'lute'},
kensei:{st:[720,252,65,25,60,65,60,50],w:'katana',o:{wf:1.2}},
caller:{st:[670,385,60,25,60,75,40,75],w:'rattle'}};
const WPN={
dagger:{r:5.6,v:240,n:1,sp:0,sz:3,pi:0,wv:0,wf:1},
bow:{r:7.04,v:260,n:1,sp:0,sz:3,pi:1,wv:0,wf:1},
sword:{r:3.5,v:200,n:1,sp:0,sz:5,pi:0,wv:0,wf:1.3},
staff:{r:8.6,v:200,n:2,sp:.1,sz:3,pi:0,wv:45,wf:1},
orb:{r:8.55,v:210,n:1,sp:0,sz:4,pi:0,wv:0,wf:1},
wand:{r:9,v:230,n:1,sp:0,sz:3,pi:0,wv:0,wf:1},
kris:{r:5.6,v:240,n:1,sp:0,sz:3,pi:0,wv:0,wf:1},
katana:{r:4.745,v:220,n:1,sp:0,sz:4,pi:0,wv:0,wf:1.25},
star:{r:6.3,v:280,n:1,sp:0,sz:3,pi:0,wv:0,wf:.95},
skull:{r:8.4,v:200,n:1,sp:0,sz:4,pi:0,wv:0,wf:1.1},
lute:{r:7.04,v:230,n:1,sp:0,sz:3,pi:0,wv:0,wf:1},
rattle:{r:7.5,v:200,n:1,sp:0,sz:4,pi:0,wv:18,wf:1}};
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
