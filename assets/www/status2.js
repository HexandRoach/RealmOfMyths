// status2.js (1.0.63): more buffs and debuffs, enemies that use them, and real support-class buffs (auras, party buffs, enemy debuffs).
(function(){'use strict';
if(typeof STATUS==='undefined'||!STATUS.DEF||!STATUS.add||typeof upd!=='function'||typeof hud!=='function'||typeof ability!=='function')return;
const DEF=STATUS.DEF;
const NEW={
 bless:{n:'Blessed',good:1,col:'#ffe08a',d:'+10% damage and +10% fire rate',m:{dmg:1.1,rate:1.1}},
 barrier:{n:'Barrier',good:1,col:'#b8d8ff',d:'40% less damage taken',m:{taken:.6}},
 vigil:{n:'Vigil',good:1,col:'#7fe8a0',d:'+4 HP per second',m:{}},
 quickcast:{n:'Quickcast',good:1,col:'#8ad0ff',d:'Abilities cost 30% less mana',m:{mcost:.7}},
 empower:{n:'Empowered',good:1,col:'#ff9a7a',d:'+25% ability power',m:{ap:1.25}},
 fleet:{n:'Fleet',good:1,col:'#a0ffe8',d:'+45% move speed',m:{spd:1.45}},
 stoneskin:{n:'Stoneskin',good:1,col:'#c8b090',d:'+6 defense',m:{}},
 bleed:{n:'Bleeding',good:0,col:'#e0304a',d:'Lose health over time',m:{}},
 expose:{n:'Exposed',good:0,col:'#ffb060',d:'35% more damage taken',m:{taken:1.35}},
 hexed:{n:'Hexed',good:0,col:'#a060d0',d:'-15% damage and -15% fire rate',m:{dmg:.85,rate:.85}},
 chill:{n:'Chilled',good:0,col:'#8fd8ff',d:'-20% move speed and -15% fire rate',m:{spd:.8,rate:.85}},
 silence:{n:'Silenced',good:0,col:'#9a9ab0',d:'You cannot use your ability',m:{}},
 blind:{n:'Blinded',good:0,col:'#505060',d:'Darkened sight and -20% damage',m:{dmg:.8}},
 sick:{n:'Sickened',good:0,col:'#a0c040',d:'You cannot drink potions',m:{}}};
const MODS={};for(const k in NEW){const o=NEW[k];DEF[k]={n:o.n,good:o.good,col:o.col,d:o.d};MODS[k]=o.m}
const ICON2={
 bless:['...aa...','..aaaa..','.aabbaa.','aaabbaaa','.aabbaa.','..aaaa..','...aa...','........'],
 barrier:['.aaaaaa.','a......a','a.aaaa.a','a.a..a.a','a.aaaa.a','a......a','.aaaaaa.','........'],
 vigil:['..aa.aa.','.aaaaaaa','.aaaaaaa','..aaaaa.','...aaa..','....a...','........','........'],
 quickcast:['.aaaaaa.','aabbbbaa','abwwwwba','abwbbbba','abwwwwba','aabbbbaa','.aaaaaa.','........'],
 empower:['...aa...','..aaaa..','.aaaaaa.','aaaaaaaa','..aaaa..','..aaaa..','..aaaa..','...aa...'],
 fleet:['a.......','aaa.....','.aaaa...','..aaaaa.','.aaaa...','aaa.....','a.......','........'],
 stoneskin:['.aaaaaa.','aabbbbaa','abaaaaba','abaaaaba','abaaaaba','aabbbbaa','.aaaaaa.','........'],
 bleed:['...a....','...a....','..aaa...','.aaaaa..','.aaaaa..','.aaaaa..','..aaa...','........'],
 expose:['aaaaaaaa','a......a','a.aaaa.a','a.a..a.a','a.aaaa.a','a......a','aaaaaaaa','........'],
 hexed:['a.aaaa.a','.aabbaa.','aabwwbaa','aabwwbaa','.aabbaa.','a.aaaa.a','..a..a..','........'],
 chill:['...aa...','.a.aa.a.','..aaaa..','aaaaaaaa','..aaaa..','.a.aa.a.','...aa...','........'],
 silence:['.aaaaaa.','aa....aa','a.a..a.a','a..aa..a','a..aa..a','a.a..a.a','aa....aa','.aaaaaa.'],
 blind:['........','.aaaaaa.','aabbbbaa','abwwwwba','aabbbbaa','.aaaaaa.','a......a','........'],
 sick:['.aaaaaa.','aaaaaaaa','aabaabaa','aaaaaaaa','a.aaaa.a','aaabbaaa','.aaaaaa.','........']};
const IC={},ic0=STATUS.iconCanvas;
function shadeHex(h,f){const n=parseInt(h.slice(1),16),m=v=>Math.round(v*f);return 'rgb('+m(n>>16)+','+m(n>>8&255)+','+m(n&255)+')'}
function icon(id){if(!ICON2[id])return ic0(id);if(IC[id])return IC[id];const c=document.createElement('canvas');c.width=c.height=8;const g=c.getContext('2d'),col=DEF[id].col,dk=shadeHex(col,.5);
 ICON2[id].forEach((row,y)=>{for(let x=0;x<8;x++){const ch=row[x];if(ch==='.')continue;g.fillStyle=ch==='a'?col:ch==='b'?dk:'#fff';g.fillRect(x,y,1,1)}});return IC[id]=c}
STATUS.iconCanvas=icon;
// stat modifiers of the new effects
const mul0=STATUS.mul;STATUS.mul=function(k){let m=mul0.apply(this,arguments);for(const e of STATUS.list){const f=MODS[e.id];if(f&&f[k])m*=f[k]}return m};
const plus0=STATUS.plus;STATUS.plus=function(k){let v=plus0.apply(this,arguments);if(k==='hpreg'&&STATUS.has('vigil'))v+=4;if(k==='def'&&STATUS.has('stoneskin'))v+=6;return v};
// enemies: more of them apply debuffs
const EN=STATUS.ENEMY;const addE=(id,...l)=>{EN[id]=(EN[id]||[]).concat(l)};
addE('frostwolf',['chill',4]);addE('yeti',['chill',4]);addE('frostwisp',['chill',3]);addE('draugr',['chill',3]);addE('spider',['bleed',4]);addE('bat',['bleed',3]);addE('scarab',['bleed',3]);addE('mirelurker',['bleed',4],['sick',4]);
addE('bogwitch',['sick',5],['hexed',5]);addE('wraith',['hexed',5]);addE('lich',['silence',3],['hexed',5]);addE('mummy',['sick',4]);addE('banditchief',['expose',4]);addE('orc',['expose',3]);addE('demon',['expose',4]);addE('cyclops',['blind',3]);addE('harpy',['blind',3]);addE('griffin',['blind',3]);addE('imp',['hexed',3]);
const BOSSX=['hexed','expose','chill','bleed','silence','blind','sick'];let bossCd=0;
const oh0=STATUS.onHit;STATUS.onHit=function(src,x){const r=oh0.apply(this,arguments);try{if(src&&src.boss&&typeof T!=='undefined'&&T>bossCd&&Math.random()<.3){bossCd=T+2.5;const id=BOSSX[Math.random()*BOSSX.length|0];if(STATUS.add(id,id==='silence'||id==='sick'?3:4))note(DEF[id].n+'!')}}catch(e){}return r};
// silence blocks abilities, sickness blocks health potions
const ab0=ability;ability=function(){if(P&&scene==='play'&&mode!=='nexus'&&STATUS.has('silence')){note('Silenced!');return}return ab0.apply(this,arguments)};
if(typeof usePot==='function'){const up0=usePot;usePot=function(){if(P&&STATUS.has('sick')){note('Too sick to drink!');return}return up0.apply(this,arguments)}}
// support classes
const SUP={
 dryad:{b:[['vigil',10],['bless',6]],a:[['vigil',4]],e:null,d:'Ability: Vigil and Blessed for you and your party. Aura: Vigil nearby.'},
 anubis:{b:[['barrier',4],['bless',6]],a:[['ward',4]],e:{cu:4},d:'Ability: Barrier and Blessed, and foes are cursed. Aura: Ward nearby.'},
 skald:{b:[['bless',10],['fleet',6]],a:[['bless',4]],e:null,d:'Ability: Blessed and Fleet for the party. Aura: Blessed nearby.'},
 golem:{b:[['stoneskin',10],['barrier',3]],a:[['stoneskin',4]],e:{sl:3},d:'Ability: Stoneskin and Barrier, and foes are slowed. Aura: Stoneskin nearby.'},
 medusa:{b:[['quickcast',8]],a:[['focus',4]],e:{cu:5,sl:3},d:'Ability: Quickcast, and foes are cursed and slowed. Aura: Focus nearby.'},
 caller:{b:[['empower',8],['quickcast',8]],a:[['quickcast',4]],e:{cu:5},d:'Ability: Empowered and Quickcast, and foes are cursed. Aura: Quickcast nearby.'},
 selkie:{b:[['vigil',8],['quickcast',8]],a:[['regen',4]],e:{sl:3},d:'Ability: Vigil and Quickcast, and foes are slowed. Aura: Regen nearby.'}};
function shareTo(id,dur){const ids=STATUS.allies();if(ids.length&&NET.ws&&NET.ws.readyState===1)NET.ws.send(JSON.stringify({t:'buff',to:ids,id,dur}))}
function slow(e,dur){if(e.dead)return;if(globalThis.RINGFX){if(e._spd0===undefined)e._spd0=e.spd;e._fr=Math.max(e._fr||0,dur);e.spd=e._spd0*(e.boss?.85:.6)}else{if(e._spd0===undefined)e._spd0=e.spd;e._fr=Math.max(e._fr||0,dur);e.spd=e._spd0*(e.boss?.85:.6)}}
const ab1=ability;
ability=function(){if(!P||mode==='nexus')return ab1.apply(this,arguments);const m0=P.mp,r=ab1.apply(this,arguments);
 try{const s=SUP[P.c.id];if(s&&P.mp<m0-.5){for(const [id,d] of s.b){STATUS.add(id,d);shareTo(id,d)}
  if(s.e)for(const e of en)if(!e.dead&&Math.hypot(e.x-P.x,e.y-P.y)<150){if(s.e.cu)e.cu=T+s.e.cu;if(s.e.sl)slow(e,s.e.sl)}}}catch(x){}return r};
let auraT=1;
const u0=upd;
upd=function(dt){u0.apply(this,arguments);if(!P||scene!=='play')return;
 if(STATUS.has('bleed'))P.hp=Math.max(1,P.hp-mhp()*.025*dt);
 if(!globalThis.RINGFX)for(const e of en)if(e._fr>0){e._fr-=dt;if(e._fr<=0&&e._spd0!==undefined)e.spd=e._spd0}
 const s=SUP[P.c.id];if(s&&mode!=='nexus'){auraT-=dt;if(auraT<=0){auraT=3;for(const [id,d] of s.a){STATUS.add(id,d);shareTo(id,d)}}}};
// HUD: draw the status bar for every effect (the old bar only knows the old icons)
const hd0=hud;
hud=function(){const L=STATUS.list,newOnes=L.filter(e=>ICON2[e.id]);for(const e of newOnes){const i=L.indexOf(e);if(i>=0)L.splice(i,1)}
 try{hd0.apply(this,arguments)}finally{for(const e of newOnes)L.push(e);L.sort((a,b)=>DEF[b.id].good-DEF[a.id].good)}
 if(!P||scene!=='play'||ui)return;
 if(newOnes.length){const mine=L.filter(e=>ICON2[e.id]),sz=22,x0=Math.round(W/2-mine.length*sz/2),y=H-82-(globalThis.HUDX?HUDX.lift():0)-24;ctx.save();ctx.imageSmoothingEnabled=false;
  mine.forEach((e,i)=>{const d=DEF[e.id],x=x0+i*sz,low=e.t<3.2;if(low&&Math.sin(performance.now()/75)<0)return;
   ctx.fillStyle='rgba(8,6,14,.82)';ctx.fillRect(x,y,20,20);ctx.strokeStyle=d.good?'#5fd06a':'#e0505a';ctx.strokeRect(x+.5,y+.5,19,19);ctx.drawImage(icon(e.id),x+2,y+1,16,16);
   const f=Math.max(0,Math.min(1,e.t/(e.dur||e.t||1)));ctx.fillStyle=d.col;ctx.fillRect(x+1,y+18,Math.round(18*f),1.5);txt(e.t>=10?Math.ceil(e.t)+'':e.t.toFixed(0),x+19,y+9,7,'#fff','right')});ctx.restore()}
 if(STATUS.has('blind')){const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.18,W/2,H/2,Math.max(W,H)*.6);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.82)');ctx.save();ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore()}};
globalThis.STATUS2={NEW,SUP,icon,MODS};
})();
