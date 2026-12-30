// Realm-style loot: projectile-modifying weapon traits, named unique items and extra drops.
(function(){
'use strict';
const TRAITS={
 shots:{n:'Multishot',d:e=>'+'+e+' projectile'+(e>1?'s':'')+', less damage each'},
 pierce:{n:'Piercing',d:()=>'Shots pass through enemies'},
 long:{n:'Far-reaching',d:()=>'+30% shot range'},
 quick:{n:'Swift-bolt',d:()=>'+20% shot speed'},
 ember:{n:'Burning',d:()=>'Shots ignite enemies'},
 storm:{n:'Storm',d:()=>'Shots chain to nearby enemies'},
 blast:{n:'Exploding',d:()=>'Shots splash nearby enemies'},
 stun:{n:'Stunning',d:()=>'Shots briefly stun enemies'}};
const PRE={ember:'Burning',storm:'Storm',blast:'Exploding',stun:'Stunning',pierce:'Piercing',long:'Far-reaching',quick:'Swift-bolt'};
const SHOTN=['','Twin','Triple','Volley'];
const UNIQ=[
 {slot:'weapon',nm:'Hydra Fang',tier:7,tr:{shots:3,long:1}},
 {slot:'weapon',nm:'Mjolnir Shard',tier:7,tr:{storm:1,pierce:1}},
 {slot:'weapon',nm:'Phoenix Talon',tier:7,tr:{ember:1,blast:1,shots:1}},
 {slot:'weapon',nm:"Medusa's Gaze",tier:7,tr:{stun:1,pierce:1,shots:1}},
 {slot:'weapon',nm:'Gungnir Echo',tier:8,tr:{pierce:1,long:1,quick:1}},
 {slot:'weapon',nm:"Cerberus Maw",tier:8,tr:{shots:2,ember:1,quick:1}},
 {slot:'armor',nm:'Aegis of the Titan',tier:8,perk:'ward'},
 {slot:'armor',nm:'Thornmail of Yggdrasil',tier:7,perk:'thorns'},
 {slot:'ability',nm:'Codex of Echoes',tier:7,perk:'lasting'},
 {slot:'ability',nm:"Muse's Lyre",tier:7,perk:'cheap'},
 {slot:'ring',nm:'Ring of the Eight Winds',tier:8,rt:'haste'},
 {slot:'ring',nm:"Midas' Signet",tier:8,rt:'fortune'}];

const NOUN={dagger:['Stiletto','Cleaver','Throwing Knives','Poniard','Twin Daggers'],kris:['Wavy Kris','Kukri','Fan Kris','Assassin Kris','Triple Kris'],
 bow:['Shortbow','Crossbow','Scatterbow','Recurve','Volley Bow'],huntbow:['Hunter Bow','Ballista','Splitbow','Warbow','Quickbow'],
 sword:['Rapier','Claymore','Fan Blade','Falchion','Twinblade'],axe:['Hatchet','Great Axe','Cleaving Axe','Reaver Axe','Double Axe'],
 katana:['Wakizashi','Odachi','Fan Katana','Nodachi','Twin Katana'],katana2:['Quick Tachi','Great Tachi','Wide Tachi','Long Tachi','Dual Tachi'],
 star:['Shuriken','Great Star','Star Burst','Piercing Star','Star Volley'],lute:['Lyre','Bass Lute','Harp Fan','Siren Lute','Chord Lute'],
 skull:['Bone Wand','Great Skull','Skull Burst','Reaper Skull','Skull Chorus'],staff:['Short Staff','Great Staff','Fan Staff','Longstaff','Twin Staff'],
 orb:['Quick Orb','Great Orb','Orb Burst','Seer Orb','Orb Chorus'],wand:['Rapid Wand','Great Wand','Spray Wand','Piercing Wand','Twin Wand'],
 fan:['Quick Fan','Great Fan','Wide Fan','Long Fan','Twin Fan'],rattle:['Quick Rattle','Great Rattle','Spray Rattle','Long Rattle','Chorus Rattle']};
const FAMK=['rapid','heavy','scatter','sniper','barrage'];
const WFAM={rapid:{rate:1.45,dmg:.72,v:1.1,rg:.9,d:'Fires fast, weaker shots'},heavy:{rate:.62,dmg:1.75,v:.85,sz:2,d:'Slow, hard-hitting shots'},
 scatter:{rate:.85,dmg:.38,n:3,sp:.24,rg:.6,d:'Short-range spread of 4 shots'},sniper:{rate:.7,dmg:1.3,rg:1.7,v:1.35,pi:1,d:'Long-range piercing shots'},
 barrage:{rate:.8,dmg:.5,n:2,sp:.12,d:'Fires 3-shot volleys'}};
const ANOUN={leather:['Jerkin','Brigandine','Hide Coat','Shadowhide'],heavy:['Scalemail','Fortress Plate','Hauberk','Runeplate'],robe:['Vestments','Warrobe','Mantle','Raiment']};
const AFAM={agile:{spd:1.07,def:-1.5,d:'+7% move speed, -1.5 defense'},bulwark:{def:3,spd:.95,d:'+3 defense, -5% move speed'},vital:{hp:25,mreg:1.08,d:'+25 max HP, +8% mana regen'},arcane:{mreg:1.25,d:'+25% mana regen'}};
const AFK=['agile','bulwark','vital','arcane'];
const BNOUN={cloak:['Shroud','Veil','Mantle'],quiver:['Bandolier','Arrow Case','Hunter Pouch'],shield:['Buckler','Tower Shield','Aegis Plate'],spell:['Grimoire','Spellscroll','Rune Book'],tome:['Codex','Almanac','Psalter'],totem:['Idol','Fetish','War Drum']};
const BFAM={potent:{ap:1.18,d:'+18% ability power'},frugal:{mcost:.8,d:'-20% ability mana cost'},lingering:{dur:1.4,d:'+40% buff duration'}};
const BFK=['potent','frugal','lingering'];
function swapNoun(it,from,to){if(!to)return;const nm=it.nm||'';it.nm=from&&nm.includes(from)?nm.replace(from,to):nm+' '+to}
function famRoll(it){if(it.fam!==undefined||it.egg!==undefined)return;it.fam=null;
 if(it.slot==='weapon'&&it.wt&&NOUN[it.wt]&&Math.random()<.6){const i=Math.random()*5|0;it.fam=FAMK[i];swapNoun(it,typeof WN!=='undefined'?WN[it.wt]:'',NOUN[it.wt][i])}
 else if(it.slot==='armor'&&it.at&&ANOUN[it.at]&&Math.random()<.5){const i=Math.random()*4|0;it.fam=AFK[i];swapNoun(it,typeof AN!=='undefined'?AN[it.at]:'',ANOUN[it.at][i])}
 else if(it.slot==='ability'&&it.ak&&BNOUN[it.ak]&&Math.random()<.5){const i=Math.random()*3|0;it.fam=BFK[i];swapNoun(it,typeof BN!=='undefined'?BN[it.ak]:'',BNOUN[it.ak][i])}}
function famOf(slot){const it=P&&P.eq&&P.eq[slot];if(!it||!it.fam)return null;return (slot==='weapon'?WFAM:slot==='armor'?AFAM:slot==='ability'?BFAM:{})[it.fam]||null}
function mulk(k){let m=1;const w=famOf('weapon'),a=famOf('armor'),b=famOf('ability');
 if(k==='rate'&&w&&w.rate)m*=w.rate;if(a&&a[k]&&(k==='spd'||k==='mreg'))m*=a[k];if(b&&b[k]&&(k==='mcost'||k==='ap'||k==='dur'))m*=b[k];return m}
function plusk(k){const a=famOf('armor');return a&&(k==='def'||k==='hp')&&a[k]?a[k]:0}
function roll(it){if(it.slot!=='weapon'||it.tr!==undefined)return;it.tr=null;const t=it.tier;if(t<2||Math.random()>Math.min(.7,.12+.1*(t-2)))return;
 const pool=['pierce','long','quick','ember','storm','blast','stun'];if(t>=3)pool.push('shots','shots','shots');
 const n=t>=6&&Math.random()<.4?2:1,tr={};
 for(let i=0;i<n;i++){const k=pool[Math.random()*pool.length|0];if(tr[k])continue;tr[k]=k==='shots'?(t>=7?3:t>=5?2:1):1}
 it.tr=tr;const ks=Object.keys(tr),lead=ks.includes('shots')?SHOTN[tr.shots]:PRE[ks[0]];it.nm=(lead?lead+' ':'')+(it.nm||'Blade')}
const dec0=decorate;decorate=function(it,cid){const r=dec0.apply(this,arguments);if(it.slot!=='ring')famRoll(it);if(it.slot==='weapon')roll(it);return r};
function lines(it){const o=[];if(!it)return o;if(it.uq)o.push(['UNIQUE ITEM','#ffe680']);
 if(it.fam){const f=(it.slot==='weapon'?WFAM:it.slot==='armor'?AFAM:BFAM)[it.fam];if(f)o.push(['Style: '+f.d,'#ffd27f'])}
 if(it.tr)for(const k in it.tr){const t=TRAITS[k];if(t)o.push([t.n+': '+t.d(it.tr[k]),'#9fe0ff'])}return o}
// ---------- firing
const fire0=fire;fire=function(){const w=P&&P.eq&&P.eq.weapon;if(!w||!P.c||!P.c.sh||(!w.tr&&!w.fam))return fire0.apply(this,arguments);
 const tr=w.tr||{},F=(w.fam&&WFAM[w.fam])||{},s=P.c.sh,extra=(tr.shots||0)+(F.n||0),mod=Object.assign({},s,{n:s.n+extra,sp:s.sp||(extra?(F.sp||.16):0)});
 if(F.sp&&extra&&(s.sp||0)<F.sp)mod.sp=F.sp;else if(extra&&mod.sp<.1)mod.sp=.12;
 if(tr.pierce||F.pi)mod.pi=1;mod.rg=s.rg*(tr.long?1.3:1)*(F.rg||1);mod.v=s.v*(tr.quick?1.2:1)*(F.v||1);if(F.sz)mod.sz=(s.sz||3)+F.sz;
 if(!s.fx){if(tr.ember)mod.fx='burn';else if(tr.storm)mod.fx='chain';else if(tr.blast)mod.fx='splash';else if(tr.stun)mod.fx='stun'}
 const st=globalThis.STATUS&&STATUS.state,tshots=(tr.shots||0);if(st)st.tmpDmg=(F.dmg||1)*(1/(1+.55*tshots))*(tr.pierce?.92:1)*((tr.storm||tr.blast)?.9:1);
 P.c.sh=mod;try{return fire0.apply(this,arguments)}finally{P.c.sh=s;if(st)st.tmpDmg=1}};
// ---------- drops
function uniqueFor(){const u=UNIQ[Math.random()*UNIQ.length|0],it={slot:u.slot,tier:u.tier,uq:1};decorate(it,P.c.id);
 it.nm=u.nm;it.fam=null;if(u.tr)it.tr=Object.assign({},u.tr);if(u.perk)it.perk=u.perk;if(u.rt)it.rt=u.rt;if(it.slot!=='ring'&&!u.perk)it.perk=null;it.bon=it.bon||{};
 const ks='adsxhwlm'.split('');for(let i=0;i<2;i++){const k=ks.splice(Math.random()*ks.length|0,1)[0];it.bon[k]=(it.bon[k]||0)+(k==='l'?30:k==='m'?20:4+(i?0:1))}return it}
const hurt0=hurt;hurt=function(e,d){const was=e&&e.dead;hurt0.apply(this,arguments);
 if(!P||scene!=='play'||mode==='nexus'||!e||was||!e.dead)return;
 if(e.boss&&Math.random()<.10){dr.push({x:e.x+14,y:e.y,t:'bag',items:[uniqueFor()],col:'white',l:150});note('A unique item dropped!')}
 else if(!e.boss&&Math.random()<.055){const b=mode==='realm'&&typeof ZC!=='undefined'?Math.max(1,Math.round(ZC[z5(e.x,e.y)])):3;dr.push(mkBag(e.x+(Math.random()*8-4),e.y+4,b,1+(Math.random()<.3)))}};
globalThis.LOOT={TRAITS,UNIQ,WFAM,AFAM,BFAM,NOUN,lines,uniqueFor,roll,famRoll,mulk,plusk};
})();
