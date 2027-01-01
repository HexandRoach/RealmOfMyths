// hardmode.js (1.0.70): bosses and gods are harder. Every boss in offline play and in dungeons gets 70% more health and 25% more damage, and gods (Titan-class and mythic bosses) get a further 35% health. Realm bosses, champions, event bosses and Titans are made harder on the server.
(function(){'use strict';
if(typeof upd!=='function')return;
const HP=1.7,DMG=1.25,GOD=1.35;
const GODS=/zeus|odin|thor|loki|ra$|anubis|osiris|hades|poseidon|apollo|ares|athena|hera|freya|tyr|ymir|surtr|apophis|cronus|tiamat|titan|god|myth/i;
const isGod=e=>!!(e.god||e.myth||e.titan||GODS.test(String(e.id||'')+' '+String(e.n||e.name||'')));
const u0=upd;upd=function(dt){u0.apply(this,arguments);
 if(scene!=='play'||!Array.isArray(en))return;
 for(const e of en){if(!e||!e.boss||e._hard||e.net||e.dead)continue;e._hard=1;const f=HP*(isGod(e)?GOD:1);
  if(e.hp>0)e.hp*=f;if(e.mx>0)e.mx*=f;if(e.hpmax>0)e.hpmax*=f;if(e.dmg>0)e.dmg*=DMG}};
globalThis.HARDMODE={HP,DMG,GOD,isGod};
})();
