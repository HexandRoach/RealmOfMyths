// sets.js (1.0.60): dungeon sets. Every dungeon has a four-piece set of soulbound Tier 10 gear that only its boss drops.
(function(){'use strict';
if(typeof DUN==='undefined'||typeof decorate!=='function'||typeof bossDeath!=='function'||typeof hurt!=='function'||typeof hitP!=='function'||typeof ability!=='function')return;
const ELS=['flame','frost','storm','void','holy','nature','blood','arcane'],ELN={flame:'Ember',frost:'Rime',storm:'Tempest',void:'Umbral',holy:'Radiant',nature:'Verdant',blood:'Crimson',arcane:'Arcane'};
const RT={flame:'inferno',frost:'frost',storm:'thunder',void:'reaper',holy:'aegis',nature:'siphon',blood:'vengeance',arcane:'gale'};
const BON=['+8% damage','12% less damage taken','Your ability releases a nova of the set element'];
const idx=id=>+String(id).slice(1),elOf=id=>ELS[idx(id)%8];
function shortOf(id){const d=DUN[idx(id)];const n=d&&d.n?String(d.n):'Lost';return n.replace(/^(The|A)\s+/i,'').split(' ').slice(0,2).join(' ')}
const nameOf=id=>shortOf(id)+' '+ELN[elOf(id)]+' Regalia';
function worn(){const c={};if(P&&P.eq)for(const s of SLOT){const it=P.eq[s];if(it&&it.set)c[it.set]=(c[it.set]||0)+1}let best=null,n=0;for(const k in c)if(c[k]>n){n=c[k];best=k}return{id:best,n}}
function piece(id,slot){const it={slot,tier:10,set:id,ub:1};if(slot==='ring')it.rt=RT[elOf(id)];decorate(it,P.c.id);it.set=id;it.ub=1;
 const sn=shortOf(id),noun=slot==='weapon'?(typeof WN!=='undefined'&&WN[it.wt]||'Weapon'):slot==='armor'?(typeof AN!=='undefined'&&AN[it.at]||'Armor'):slot==='ability'?(typeof BN!=='undefined'&&BN[it.ak]||'Relic'):'Ring';
 it.nm=sn+' '+noun;it.fam=null;return it}
function dropPiece(x,y,id){const slot=SLOT[Math.random()*4|0],it=piece(id,slot);dr.push({x,y,t:'bag',items:[it],col:'white',l:200});note('SET PIECE: '+it.nm);return it}
const bd0=bossDeath;
bossDeath=function(e){const r=bd0.apply(this,arguments);
 try{if(P&&mode==='dungeon'&&e&&e.dun&&typeof DG!=='undefined'&&DG&&DG.d){const k=DUN.indexOf(DG.d);if(k>=0&&Math.random()<.18)dropPiece(e.x-10,e.y+12,'S'+k)}}catch(x){}return r};
const h0=hurt;hurt=function(e,d){if(P&&scene==='play'&&d>=1&&worn().n>=2)d*=1.08;return h0.call(this,e,d)};
const hp0=hitP;hitP=function(d){if(P&&scene==='play'&&worn().n>=3)d*=.88;return hp0.call(this,d)};
const ab0=ability;
ability=function(){if(!P||mode==='nexus')return ab0.apply(this,arguments);const m0=P.mp,r=ab0.apply(this,arguments);
 try{const w=worn();if(w.n>=4&&P.mp<m0-.5)nova(w.id)}catch(e){}return r};
function nova(id){const el=elOf(id),R=110,D=dmgP()*apP()*2.5;let tot=0;
 for(const e of en.slice()){if(e.dead||Math.hypot(e.x-P.x,e.y-P.y)>R+(e.r||5))continue;hurt(e,D);tot++;
  if(el==='flame'){e.bn=4;e.bd=dmgP()*.3}else if(el==='frost'||el==='nature'){if(!e.boss)e.st=Math.max(e.st||0,1.6)}else if(el==='void'){e.cu=T+5}}
 if(el==='holy')P.hp=Math.min(mhp(),P.hp+mhp()*.1);else if(el==='nature')P.hp=Math.min(mhp(),P.hp+mhp()*.06);else if(el==='blood')P.hp=Math.min(mhp(),P.hp+Math.min(mhp()*.15,D*tot*.1));else if(el==='arcane')P.mp=Math.min(mmp(),P.mp+mmp()*.2);
 if(globalThis.ABFX){const c=ABFX.EL[el];ABFX.FXL.push({k:'dflt',st:{el,c0:c[0],c1:c[1],t:10,big:1.3},x:P.x,y:P.y,a:0,x2:P.x,y2:P.y,r:R,t:0,dur:.75})}else fxr.push({x:P.x,y:P.y,r:R,l:.4})}
if(globalThis.LOOT&&typeof LOOT.lines==='function'){const l0=LOOT.lines;LOOT.lines=function(it){const o=l0.apply(this,arguments)||[];
 if(it&&it.set){const w=worn(),n=w.id===it.set?w.n:0;o.push(['SET: '+nameOf(it.set)+' ('+n+'/4 worn)','#ffd27f']);BON.forEach((b,i)=>o.push([(i+2)+' pieces: '+b,n>=i+2?'#8f8':'#889']))}return o}}
globalThis.SETS2={elOf,nameOf,worn,piece,dropPiece,ELS};
})();
