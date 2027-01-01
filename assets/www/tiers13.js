// tiers13.js (1.0.59): tiers 9 to 13, soulbound T12/T13, the Legend "Well Equipped" bonus, and high-tier drops from dungeon bosses and Titans.
(function(){'use strict';
if(typeof decorate!=='function'||typeof itemIcon!=='function'||typeof TC==='undefined'||typeof NM==='undefined'||typeof SLOT==='undefined')return;
const NAMES=['Astral','Eclipse','Primordial','Ascendant','Apotheosis'],COL=['#39f0ff','#ff5ad8','#7dff6a','#ff4040','#ffe98a'],PCT=[.5,1,1.5,2.5,4],RINGN=['Astral Band','Eclipse Band','Primordial Band','Ascendant Band','Ring of Apotheosis'];
const WPN=['Astral Edge','Eclipse Edge','Primordial Edge','Ascendant Edge','Apotheosis Edge'];
for(let i=0;i<5;i++){TC[9+i]=COL[i];NM.weapon[8+i]=WPN[i];NM.ability[8+i]=NAMES[i]+' Relic';NM.armor[8+i]=NAMES[i]+' Armor';NM.ring[8+i]=RINGN[i]}
const pct=t=>t>=9?PCT[Math.min(13,t)-9]:0;
function legendPct(){let s=0;if(typeof P!=='undefined'&&P&&P.eq)for(const k of SLOT){const it=P.eq[k];if(it&&it.tier>=9)s+=pct(it.tier)}return s}
function count13(){let n=0;if(typeof P!=='undefined'&&P&&P.eq)for(const k of SLOT){const it=P.eq[k];if(it&&it.tier>=13)n++}return n}
// names and soulbound flag
const dec0=decorate;
decorate=function(it,cid){const r=dec0.apply(this,arguments);
 if(it&&it.tier>=9){const i=Math.min(13,it.tier)-9;
  if(!it.uq&&it.nm){const pre=it.slot==='weapon'&&typeof WP!=='undefined'?WP[7]:it.slot==='armor'&&typeof AP!=='undefined'?AP[7]:it.slot==='ability'&&typeof BP!=='undefined'?BP[7]:null;if(pre&&it.nm.includes(pre))it.nm=it.nm.replace(pre,NAMES[i])}
  if(it.tier>=12)it.ub=1}
 return r};
// icons: a glowing outline and sparkles, more of them with every tier
const cache=new WeakMap();
function glow(base,t){const i=t-9,col=COL[i],c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
 const s=document.createElement('canvas');s.width=s.height=16;const sg=s.getContext('2d');sg.imageSmoothingEnabled=false;sg.drawImage(base,0,0);sg.globalCompositeOperation='source-in';sg.fillStyle=col;sg.fillRect(0,0,16,16);
 const dirs=t>=11?[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]:[[1,0],[-1,0],[0,1],[0,-1]];for(const d of dirs)g.drawImage(s,d[0],d[1]);
 g.drawImage(base,0,0);const sp=[[1,1],[14,2],[13,14],[2,13],[8,0]];g.fillStyle='#fff';for(let n=0;n<t-8&&n<5;n++)g.fillRect(sp[n][0],sp[n][1],1,1);
 if(t>=13){g.strokeStyle=col;g.globalAlpha=.7;g.lineWidth=1;g.beginPath();g.arc(8,8,7.5,0,7);g.stroke();g.globalAlpha=1}
 return c}
const i0=itemIcon;
itemIcon=function(it){const base=i0.apply(this,arguments);if(!it||!(it.tier>=9)||!base||typeof base.getContext!=='function')return base;
 const t=Math.min(13,it.tier);let m=cache.get(base);if(!m){m={};cache.set(base,m)}return m[t]||(m[t]=glow(base,t))};
// drops: dungeon bosses by dungeon grade (1-5), Titans always drop one
const DT=[{c:.3,t:[[9,70],[10,30]]},{c:.4,t:[[9,45],[10,40],[11,15]]},{c:.5,t:[[10,35],[11,50],[12,15]]},{c:.6,t:[[11,57],[12,41],[13,2]]},{c:.7,t:[[11,35],[12,60],[13,5]]}];
const TT=[[10,32],[11,42],[12,23],[13,3]];
function pick(tab){let r=Math.random()*tab.reduce((a,q)=>a+q[1],0);for(const q of tab){if((r-=q[1])<0)return q[0]}return tab[0][0]}
function dropAt(x,y,tier){const it={slot:SLOT[Math.random()*4|0],tier};decorate(it,Math.random()<.82?P.c.id:CL[Math.random()*CL.length|0].id);
 dr.push({x,y,t:'bag',items:[it],col:typeof bagCol==='function'?bagCol([it]):'white',l:180});note('A Tier '+tier+' item dropped!');return it}
if(typeof bossDeath==='function'){const bd0=bossDeath;bossDeath=function(e){const r=bd0.apply(this,arguments);
 try{if(P&&mode==='dungeon'&&e&&e.dun){const g=Math.max(1,Math.min(5,(typeof PGR==='number'?PGR:1)|0)),row=DT[g-1];if(Math.random()<row.c)dropAt(e.x,e.y+12,pick(row.t))}}catch(x){}return r}}
try{if(typeof titanLoot==='function'){const tl0=titanLoot;titanLoot=function(e){const r=tl0.apply(this,arguments);try{if(P&&e&&Math.random()<.4)dropAt(e.x,e.y+12,pick(TT))}catch(x){}return r}}}catch(x){}
// tooltip lines
if(globalThis.LOOT&&typeof LOOT.lines==='function'){const l0=LOOT.lines;LOOT.lines=function(it){const o=l0.apply(this,arguments)||[];
 if(it&&it.tier>=9)o.push(['Legend bonus: +'+pct(it.tier)+'% fame at death'+(it.tier>=13?' (+100 flat)':''),'#ffd27f']);
 if(it&&(it.ub||it.set))o.push(['SOULBOUND - cannot be traded','#ff8a8a']);return o}}
if(typeof QS!=='undefined')QS.push({id:'t13',t:'Find a Tier 13 item',s:'maxtier',g:13,fame:400,gold:3000});
globalThis.T13={pct,legendPct,count13,NAMES,COL,DT,TT,pick,dropAt};
})();
