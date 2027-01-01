// gearplus.js (1.0.51): more gear variants and named unique items, using the existing loot rules.
(function(){'use strict';
if(!globalThis.LOOT||typeof decorate!=='function')return;
const L=LOOT;
const WNEW={keen:{rate:1.15,dmg:1.1,rg:1.15,d:'Slightly faster, harder and longer-reaching shots'},
 brutal:{rate:.5,dmg:2.3,v:.8,sz:3,d:'Very slow, devastating shots'},
 twinfang:{rate:.95,dmg:.6,n:1,sp:.1,d:'Fires 2 shots at once, each weaker'},
 windrunner:{rate:1.3,dmg:.8,v:1.4,rg:1.25,d:'Fast, far-flying light shots'},
 ironbreaker:{rate:.75,dmg:1.35,pi:1,d:'Heavy shots that pass through every enemy in line'}};
const ANEW={stalwart:{def:2,hp:15,d:'+2 defense and +15 max HP'},
 swiftweave:{spd:1.1,mreg:1.1,d:'+10% move speed and +10% mana regen'},
 featherlight:{spd:1.12,def:-2,hp:10,d:'+12% move speed, +10 max HP, -2 defense'},
 warded:{def:1.5,mreg:1.15,d:'+1.5 defense and +15% mana regen'},
 titanic:{hp:40,def:1,spd:.93,d:'+40 max HP, +1 defense, -7% move speed'}};
const BNEW={surge:{ap:1.3,mcost:1.25,d:'+30% ability power, but costs 25% more mana'},
 efficient:{mcost:.65,ap:.95,d:'Costs 35% less mana, -5% power'},
 enduring:{dur:1.7,d:'+70% buff duration'},
 balanced:{ap:1.1,mcost:.9,dur:1.15,d:'Small boosts to power, cost and duration'}};
Object.assign(L.WFAM,WNEW);Object.assign(L.AFAM,ANEW);Object.assign(L.BFAM,BNEW);
const PRE={weapon:{keen:'Keen',brutal:'Brutal',twinfang:'Twin-fang',windrunner:'Windrunner',ironbreaker:'Ironbreaker'},
 armor:{stalwart:'Stalwart',swiftweave:'Swiftweave',featherlight:'Featherlight',warded:'Warded',titanic:'Titanic'},
 ability:{surge:'Surging',efficient:'Efficient',enduring:'Enduring',balanced:'Balanced'}};
const NEWK={weapon:Object.keys(WNEW),armor:Object.keys(ANEW),ability:Object.keys(BNEW)};
const dec0=decorate;decorate=function(it,cid){const r=dec0.apply(this,arguments);
 if(it&&NEWK[it.slot]&&!it.uq&&it.tier>=2&&it.fam===null&&it.vr===undefined){it.vr=1;
  if(Math.random()<.4){const ks=NEWK[it.slot],k=ks[Math.random()*ks.length|0];it.fam=k;it.nm=PRE[it.slot][k]+' '+(it.nm||'')}}
 return r};
L.UNIQ.push(
 {slot:'weapon',nm:'Skofnung',tier:7,tr:{ember:1,quick:1}},{slot:'weapon',nm:'Excalibur Fragment',tier:8,tr:{pierce:1,long:1,blast:1}},
 {slot:'weapon',nm:"Zeus's Bolt",tier:8,tr:{storm:1,quick:1,shots:1}},{slot:'weapon',nm:'Kusanagi Echo',tier:7,tr:{pierce:1,storm:1}},
 {slot:'weapon',nm:'Bow of Artemis',tier:7,tr:{long:1,quick:1,shots:2}},{slot:'weapon',nm:'Hoarfrost Edge',tier:7,tr:{stun:1,long:1}},
 {slot:'armor',nm:'Fenrir Hide',tier:7,perk:'swiftstep'},{slot:'armor',nm:'Scales of Jormungandr',tier:8,perk:'resolute'},{slot:'armor',nm:'Achilles Guard',tier:8,perk:'vital'},
 {slot:'ability',nm:'Tome of Thoth',tier:8,perk:'cheap'},{slot:'ability',nm:'Loom of Fate',tier:7,perk:'gift'},{slot:'ability',nm:'Horn of Heimdall',tier:8,perk:'lasting'},
 {slot:'ring',nm:'Ring of Ra',tier:8,rt:'fury'},{slot:'ring',nm:"Hermes' Band",tier:8,rt:'swift'},{slot:'ring',nm:'Ring of Asclepius',tier:8,rt:'mender'},{slot:'ring',nm:"Odin's Eye",tier:8,rt:'leech'});
})();
