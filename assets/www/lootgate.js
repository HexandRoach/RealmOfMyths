// lootgate.js (1.0.70): Tier 8 and higher is much harder to find. Each high-tier item in a loot bag now has to pass a roll (Tier 8 about 1 in 4, Tier 9 about 1 in 6, up to about 1 in 25 for Tier 13); items that fail become Tier 7. Dungeon-boss high-tier drops are about 70% rarer.
(function(){'use strict';
if(typeof mkBag!=='function'||typeof decorate!=='function')return;
const KEEP={8:.25,9:.17,10:.12,11:.08,12:.055,13:.04};
const mk0=mkBag;mkBag=function(){const b=mk0.apply(this,arguments);
 try{if(b&&Array.isArray(b.items)){let ch=0;
  for(let i=0;i<b.items.length;i++){const it=b.items[i];if(!it||!(it.tier>=8)||it.uq||it.set||it.egg!==undefined||!it.slot)continue;
   const k=KEEP[Math.min(13,it.tier)]||.04;if(Math.random()<k)continue;
   const n={slot:it.slot,tier:7};try{decorate(n,it.hc||(P&&P.c&&P.c.id))}catch(e){continue}b.items[i]=n;ch=1}
  if(ch&&typeof bagCol==='function')b.col=bagCol(b.items)}}catch(e){}
 return b};
if(globalThis.T13&&Array.isArray(T13.DT)){for(const r of T13.DT)r.c=+(r.c*.3).toFixed(3)}
globalThis.LOOTGATE={KEEP};
})();
