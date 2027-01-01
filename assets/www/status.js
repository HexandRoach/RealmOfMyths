// Status effects, class buffs, enemy debuffs, gear perks, ring types, elixirs and the level-up aura.
(function(){
'use strict';
const DEF={
 haste:{n:'Haste',good:1,col:'#6ff0ff',d:'+30% move speed'},
 might:{n:'Might',good:1,col:'#ff9a5a',d:'+25% damage'},
 ward:{n:'Ward',good:1,col:'#7ab8ff',d:'25% less damage taken'},
 regen:{n:'Regen',good:1,col:'#6fe07a',d:'Heals over time'},
 focus:{n:'Focus',good:1,col:'#b79bff',d:'Double mana regen'},
 swift:{n:'Swiftshot',good:1,col:'#ffe066',d:'+25% fire rate'},
 slow:{n:'Slowed',good:0,col:'#9ad0ff',d:'-35% move speed'},
 weak:{n:'Weakened',good:0,col:'#d8a8a8',d:'-25% damage'},
 poison:{n:'Poisoned',good:0,col:'#8fd04a',d:'Lose health over time'},
 burn:{n:'Burning',good:0,col:'#ff7a30',d:'Burning damage over time'},
 curse:{n:'Cursed',good:0,col:'#c47aff',d:'25% more damage taken'},
 daze:{n:'Dazed',good:0,col:'#e8d868',d:'-30% fire rate'},
 drain:{n:'Mana Drain',good:0,col:'#5a8ae8',d:'Mana drains away'}
};
const GOOD=Object.keys(DEF).filter(k=>DEF[k].good),EFF={
 haste:{spd:1.3},slow:{spd:.65},might:{dmg:1.25},weak:{dmg:.75},ward:{taken:.75},curse:{taken:1.25},focus:{mreg:2},swift:{rate:1.25},daze:{rate:.7}};
const ICON={
 haste:['a...a...','.a...a..','..a...a.','...a...a','..a...a.','.a...a..','a...a...','........'],
 might:['......ww','.....wwa','....wwa.','...wwa..','b.wwa...','.bba....','..bb....','.b..b...'],
 ward:['.aaaaaa.','aabwwbaa','abbwwbba','abbwwbba','abbwwbba','.abbbba.','..abba..','...aa...'],
 regen:['.aa..aa.','aaaaaaaa','awaaaaaa','aaaaaaaa','.aaaaaa.','..aaaa..','...aa...','........'],
 focus:['...aa...','...aa...','..aaaa..','.aawaaa.','.aawaaa.','.aaaaaa.','..aaaa..','........'],
 swift:['....aaa.','...aaa..','..aaa...','.aaaaaa.','...aaa..','..aa....','.aa.....','a.......'],
 slow:['...aa...','.a.aa.a.','..aaaa..','aaaaaaaa','..aaaa..','.a.aa.a.','...aa...','........'],
 weak:['...aa...','...aa...','...aa...','.aaaaaa.','..aaaa..','...aa...','........','aaaaaaaa'],
 poison:['.aaaaaa.','aaaaaaaa','aabaabaa','aabaabaa','aaaaaaaa','.aabbaa.','.a.aa.a.','........'],
 burn:['....a...','...aa...','..aaa.a.','.aaaaaa.','.aabbaa.','.abbwba.','..abba..','........'],
 curse:['..aaaa..','.a....a.','a..bb..a','a.bwwb.a','a..bb..a','.a....a.','..aaaa..','........'],
 daze:['a..a..a.','.a.a.a..','..aaa...','aaa.aaa.','..aaa...','.a.a.a..','a..a..a.','........'],
 drain:['...aa...','...aa...','..aaaa..','.aabbaa.','.aabbaa.','.aaaaaa.','..aaaa..','...bb...']
};
const RING={
 vigor:['Vigor','+10 max HP per tier'],focus:['Focus','+6% mana regen per tier'],haste:['Haste','+2.5% move speed per tier'],
 fury:['Fury','+3% damage per tier'],ward:['Warding','-2.5% damage taken per tier'],leech:['Leeching','Heal 1% of damage dealt per tier'],
 swift:['Swiftshot','+3% fire rate per tier'],mender:['Mending','+0.4 HP/s per tier'],fortune:['Fortune','+4% loot chance per tier'],
 clarity:['Clarity','-6% debuff time per tier'],purity:['Purity','-10% poison/burn time per tier, immune at tier 6'],bulwark:['Bulwark','+1.5 defense per tier']};
const RCOL={vigor:'#e84a4a',focus:'#6a8aff',haste:'#6ff0ff',fury:'#ff9a3a',ward:'#7ab8ff',leech:'#c02a6a',swift:'#ffe066',mender:'#6fe07a',fortune:'#f4d03a',clarity:'#ffffff',purity:'#8fd04a',bulwark:'#9aa5b5'};
const RP=['Tin','Bronze','Silver','Jade','Sapphire','Ruby','Void','Radiant'];
const PERKS={
 weapon:{leech:['Leeching','Heal 1.5% of damage dealt per tier'],crit:['Precision','8% crit chance (+1%/tier) for 1.8x damage'],cinder:['Cinders','15% chance to ignite enemies'],sunder:['Sundering','+4% damage to bosses per tier']},
 armor:{thorns:['Thorns','Reflect 12% of damage taken per tier (max 45%)'],ward:['Warding','-3% damage taken per tier'],swiftstep:['Swiftness','+3% move speed per tier'],vital:['Vitality','+6 max HP per tier'],resolute:['Resolve','-8% debuff time per tier']},
 ability:{cheap:['Frugality','-5% ability mana cost per tier'],lasting:['Longevity','+6% buff duration per tier'],gift:['Gifts','Abilities also heal a little']}};
const ENEMY={spider:[['poison',4],['slow',3]],scarab:[['poison',3]],wraith:[['weak',5],['drain',4]],lich:[['curse',5]],demon:[['burn',4]],imp:[['burn',3]],ember:[['burn',3]],ashhound:[['burn',3]],magmagolem:[['burn',4]],cinderbat:[['burn',3]],
 frostwolf:[['slow',4]],yeti:[['slow',4]],frostwisp:[['slow',3],['daze',2]],draugr:[['slow',3]],bogwitch:[['curse',5]],mirelurker:[['poison',4]],wisp:[['daze',3]],banditchief:[['weak',5]],mummy:[['curse',4]],
 bat:[['poison',3]],harpy:[['daze',2.5]],orc:[['weak',4]],treant:[['slow',3]],golem:[['daze',2]],cyclops:[['daze',2.5]],slime:[['slow',2]],griffin:[['daze',2.5]]};
const CLASSBUFF={
 goblin:[['haste',3]],kitsune:[['haste',3]],ninja:0,shinobi:[['haste',5]],harpy:[['haste',5]],minotaur:[['ward',6]],medusa:[['focus',10]],anubis:[['ward',8],['regen',6]],shaman:[['might',6]],dryad:[['regen',10]],
 dragonkin:[['might',6]],huntress:[['swift',6]],ronin:[['might',8]],helwitch:[['regen',5]],skald:[['might',10],['haste',10]],kensei:[['swift',6]],caller:[['ward',8]],golem:[['ward',10]],phoenix:[['regen',8],['might',5]],revenant:[['might',6]],selkie:[['regen',8],['focus',8]]};
const ALLY={dryad:1,anubis:1,skald:1,golem:1,medusa:1,caller:1,selkie:1};
const S={list:[],elx:[],lvl:null,cd:{},sock:null,sent:0,flash:0};
const gearT=(slot,key)=>{const it=P&&P.eq&&P.eq[slot];return it&&it[key]?it.tier:0};
const ringT=t=>{const it=P&&P.eq&&P.eq.ring;return it&&it.rt===t?it.tier:0};
const perkT=(slot,t)=>{const it=P&&P.eq&&P.eq[slot];return it&&it.perk===t?it.tier:0};
function durMul(id){if(DEF[id].good)return 1;let m=1-.06*ringT('clarity')-.08*perkT('armor','resolute');if(id==='poison'||id==='burn')m-=.10*ringT('purity');return Math.max(.3,m)}
function has(id){return S.list.find(e=>e.id===id)}
function add(id,dur,src){if(!DEF[id]||!P||scene!=='play'||mode==='nexus')return false;
 if(!DEF[id].good&&(id==='poison'||id==='burn')&&ringT('purity')>=6)return false;
 if(DEF[id].good){dur*=1+.06*perkT('ability','lasting');if(globalThis.LOOT)dur*=LOOT.mulk('dur')}dur*=durMul(id);
 let e=has(id);if(e){e.t=Math.max(e.t,dur);e.dur=Math.max(e.dur,dur);e.fresh=1}else{S.list.push({id,t:dur,dur,fresh:1});S.list.sort((a,b)=>DEF[b.id].good-DEF[a.id].good)}
 return true}
function clear(){S.list.length=0;S.elx.length=0;S.lvl=null}
function mul(k){let m=1;for(const e of S.list){const f=EFF[e.id];if(f&&f[k])m*=f[k]}
 if(!P||!P.eq)return m;
 if(k==='spd')m*=1+.025*ringT('haste')+.03*perkT('armor','swiftstep');
 if(k==='dmg')m*=(1+.03*ringT('fury'))*(S.tmpDmg||1);
 if(k==='taken')m*=Math.max(.35,1-.025*ringT('ward')-.03*perkT('armor','ward'));
 if(k==='rate')m*=1+.03*ringT('swift');
 if(k==='mreg')m*=1+.06*ringT('focus');
 if(k==='mcost')m*=Math.max(.4,1-.05*perkT('ability','cheap'));
 if(globalThis.LOOT)m*=LOOT.mulk(k);
 return m}
function plus(k){if(!P||!P.eq)return 0;let v=0;
 if(k==='hp')v=10*ringT('vigor')+6*perkT('armor','vital');
 if(k==='def')v=1.5*ringT('bulwark');
 if(k==='hpreg'){v=.4*ringT('mender');if(has('regen'))v+=2.5+mhp()*.03}
 if(globalThis.LOOT)v+=LOOT.plusk(k);
 return v}
function onHit(src,x){if(!src||!P||P.dash>0)return;const id=src.id||src.src,tab=ENEMY[id]||(src.boss?[['curse',5],['weak',5],['burn',4]]:null);if(!tab)return;
 const key=id||'x',now=T;if(S.cd[key]>now)return;if(Math.random()>(src.boss?.6:.38))return;S.cd[key]=now+1.2;const pick=tab[Math.random()*tab.length|0];if(add(pick[0],pick[1])){note(DEF[pick[0]].n+'!');}
 const th=perkT('armor','thorns');if(th){const t=Math.min(.45,.12*th);let b=null,bd=48;for(const e of en)if(!e.dead){const d=Math.hypot(e.x-P.x,e.y-P.y);if(d<bd){bd=d;b=e}}if(b)hurt(b,Math.max(1,x*t))}}
function allies(){const out=[];if(typeof NET==='undefined'||NET.st!=='on'||!NET.party||!NET.me)return out;const ids=new Set(NET.party.members.map(m=>m.id));
 for(const id in NET.R){const r=NET.R[id];if(ids.has(r.id)&&Math.hypot(r.x-P.x,r.y-P.y)<260)out.push(r.id)}return out}
function classBuff(){const id=P.c.id,list=CLASSBUFF[id];if(!list)return;const lab=[];
 for(const [b,d] of list){add(b,d);lab.push(DEF[b].n)}
 if(ALLY[id]){const ids=allies();if(ids.length&&NET.ws&&NET.ws.readyState===1&&performance.now()>S.sent){S.sent=performance.now()+600;for(const [b,d] of list)NET.ws.send(JSON.stringify({t:'buff',to:ids,id:b,dur:d*(1+.06*perkT('ability','lasting'))}));note(lab.join(' + ')+' shared with party')}else note(lab.join(' + '))}
 else note(lab.join(' + '));
 const gift=perkT('ability','gift');if(gift)P.hp=Math.min(mhp(),P.hp+6+gift*2)}
function receive(m){if(!DEF[m.id]||!DEF[m.id].good||!P||scene!=='play')return;const d=Math.max(3,Math.min(20,+m.dur||8));add(m.id,d);note(DEF[m.id].n+' from '+String(m.from||'ally').slice(0,16))}
// ---------- gear
const dec0=decorate;decorate=function(it,cid){const r=dec0.apply(this,arguments);
 if(it.slot==='ring'){if(!it.rt){const ks=Object.keys(RING);it.rt=ks[Math.random()*ks.length|0];it.nm=RP[Math.max(0,Math.min(7,it.tier-1))]+' Ring of '+RING[it.rt][0]}}
 else if(it.perk===undefined){it.perk=null;if(it.tier>=3&&Math.random()<Math.min(.6,.2+.06*(it.tier-3))){const tab=PERKS[it.slot];if(tab){const ks=Object.keys(tab);it.perk=ks[Math.random()*ks.length|0];it.nm=(it.nm||'')+' of '+tab[it.perk][0]}}}
 return r};
const icon0=itemIcon,RC={};itemIcon=function(it){if(it&&it.slot==='ring'&&it.rt){const k=it.rt+it.tier;if(RC[k])return RC[k];const col=RCOL[it.rt]||'#fff',band=['#8a6a40','#a8a8b0','#c0c0c8','#d8b040','#e0c050','#e8d060','#c8a8f0','#fff4c0'][Math.max(0,Math.min(7,it.tier-1))];
  return RC[k]=cv2(16,16,g=>{const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};g.strokeStyle=band;g.lineWidth=2;g.beginPath();g.arc(8,9.5,4.5,0,7);g.stroke();R(6,2,4,4,col);R(7,3,2,2,'#fff');R(5,3,1,2,col);R(10,3,1,2,col);g.lineWidth=1})}
 return icon0.apply(this,arguments)};
// ---------- damage dealt hooks and elixirs
const hurt0=hurt;hurt=function(e,d){if(!P||scene!=='play'||!e||e.dead||mode==='nexus')return hurt0.apply(this,arguments);
 const wt=P.eq.weapon&&P.eq.weapon.perk?P.eq.weapon.tier:0,wp=wt?P.eq.weapon.perk:'';
 if(d>=2){if(wp==='crit'&&Math.random()<.08+.01*wt){d*=1.8;ft.push({x:e.x,y:e.y-e.r-8,s:'CRIT',c:'#ffe066',l:.6})}
  if(wp==='sunder'&&e.boss)d*=1+.04*wt;
  if(wp==='cinder'&&Math.random()<.15){e.bn=3;e.bd=Math.max(1,d/4)}}
 const was=e.dead;hurt0.call(this,e,d);
 if(d>=2){const lp=.015*(wp==='leech'?wt:0)+.01*ringT('leech');if(lp>0)P.hp=Math.min(mhp(),P.hp+d*lp)}
 if(!was&&e.dead&&mode!=='nexus'){const ch=(e.boss?1:.045)*(1+.04*ringT('fortune'));if(Math.random()<ch){const n=e.boss?2:1;for(let i=0;i<n;i++)S.elx.push({x:e.x+(i?10:0),y:e.y,id:GOOD[Math.random()*GOOD.length|0],l:45})}}};
const ca0=clearAll;clearAll=function(){S.elx.length=0;return ca0.apply(this,arguments)};
const st0=start;start=function(c){clear();S.cd={};return st0.apply(this,arguments)};
const nx0=enterNexus;enterNexus=function(){S.list.length=0;return nx0.apply(this,arguments)};
let CURE=null;const atk0=atkE;atkE=function(e){CURE=e;try{return atk0.apply(this,arguments)}finally{CURE=null}};
const bul0=bul;bul=function(L,x,y,a,v,d,o){if(L===eb&&CURE){o=Object.assign({},o,{src:CURE.id,boss:CURE.boss})}return bul0.call(this,L,x,y,a,v,d,o)};
const ab0=ability;ability=function(){const m0=P?P.mp:0,r=ab0.apply(this,arguments);if(P&&mode!=='nexus'&&P.mp<m0-.5)classBuff();return r};
const gx0=gainXp;gainXp=function(x){const L=P.L,r=gx0.apply(this,arguments);if(P.L>L){S.lvl={t:0,n:P.L};if(typeof sfx==='function')try{sfx('level')}catch(e){}}return r};
// ---------- update
const up0=upd;upd=function(dt){up0(dt);if(!P||scene!=='play')return;
 if(NET&&NET.ws&&NET.ws!==S.sock){const w=NET.ws;S.sock=w;w.addEventListener('message',ev=>{try{const m=JSON.parse(ev.data);if(m.t==='buff')receive(m)}catch(e){}})}
 if(S.lvl){S.lvl.t+=dt;if(S.lvl.t>3.4)S.lvl=null}
 for(let i=S.list.length-1;i>=0;i--){const e=S.list[i];e.t-=dt;if(e.fresh>0)e.fresh-=dt;if(e.t<=0){S.list.splice(i,1);continue}
  if(e.id==='regen')P.hp=Math.min(mhp(),P.hp+(2+mhp()*.03)*dt);
  else if(e.id==='poison')P.hp=Math.max(1,P.hp-mhp()*.03*dt);
  else if(e.id==='burn')P.hp=Math.max(1,P.hp-mhp()*.045*dt);
  else if(e.id==='drain')P.mp=Math.max(0,P.mp-7*dt)}
 for(let i=S.elx.length-1;i>=0;i--){const q=S.elx[i];q.l-=dt;if(q.l<=0){S.elx.splice(i,1);continue}if(Math.hypot(q.x-P.x,q.y-P.y)<14){add(q.id,30);note('Elixir of '+DEF[q.id].n+'!');S.elx.splice(i,1)}}};
// ---------- drawing (world space)
const dw0=drawWeapon;drawWeapon=function(){dw0.apply(this,arguments);if(!P||scene!=='play')return;
 const now=performance.now()/1000;
 for(const q of S.elx){if(Math.abs(q.x-P.x)>W/Z/2+20||Math.abs(q.y-P.y)>H/Z/2+20)continue;const col=DEF[q.id].col,bob=Math.sin(now*3+q.x)*1.5;
  if(q.l<6&&Math.sin(now*14)>0)continue;ctx.save();ctx.globalAlpha=.35+.15*Math.sin(now*5);ctx.fillStyle=col;ctx.beginPath();ctx.arc(q.x,q.y-4+bob,8,0,7);ctx.fill();ctx.globalAlpha=1;
  const x=Math.round(q.x),y=Math.round(q.y-8+bob);ctx.fillStyle='#e8e0f0';ctx.fillRect(x-1,y-3,2,2);ctx.fillStyle='#4a4058';ctx.fillRect(x-2,y-1,4,1);ctx.fillStyle=col;ctx.fillRect(x-3,y,6,5);ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(x-2,y+1,1,2);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(x-3,y+4,6,1);ctx.restore()}
 const L=S.lvl;if(L&&L.t<2.4){ctx.save();const t=L.t,px=P.x,py=P.y;ctx.globalAlpha=Math.min(1,(2.4-t)/.8);ctx.font='bold 9px monospace';ctx.textAlign='center';ctx.lineWidth=2;ctx.strokeStyle='#3a2200';ctx.fillStyle='#ffe680';const ty=py-44-t*7;ctx.strokeText('LEVEL '+L.n+'!',px,ty);ctx.fillText('LEVEL '+L.n+'!',px,ty);ctx.restore()}};
// the aura is drawn from the player's shadow call so the hero sprite is always drawn on top of it
function levelBack(){const L=S.lvl;if(!L||!P)return;const t=L.t,k=Math.max(0,1-t/3.4),px=P.x,py=P.y;ctx.save();
 const g=ctx.createRadialGradient(px,py+2,4,px,py+2,30);g.addColorStop(0,'rgba(255,236,140,'+(.32*k)+')');g.addColorStop(.7,'rgba(255,200,60,'+(.14*k)+')');g.addColorStop(1,'rgba(255,200,60,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(px,py+2,30,0,7);ctx.fill();
 for(let i=0;i<3;i++){const tt=t-i*.45;if(tt<0||tt>1.6)continue;const r=14+tt*28,a=Math.max(0,1-tt/1.6);ctx.strokeStyle='rgba(255,230,110,'+a+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(px,py+7,r,r*.42,0,0,7);ctx.stroke()}
 for(let i=0;i<14;i++){const a=i*2.399+t*1.1,rise=((t*24+i*9)%44),r=15+(i%4)*4+Math.sin(t*3+i)*2,sx=px+Math.cos(a)*r,sy=py+10-rise;const al=Math.max(0,k*(1-rise/44));ctx.fillStyle=(i%3?'rgba(255,225,100,':'rgba(255,255,255,')+al+')';ctx.fillRect(Math.round(sx),Math.round(sy),i%4?1:2,i%4?1:2)}
 ctx.restore()}
const shadow0=shadow;shadow=function(x,y,w){if(P&&scene==='play'&&x===P.x&&y===P.y+3&&w===18)levelBack();return shadow0.apply(this,arguments)};
// ---------- HUD (screen space)
const IC={};function iconCanvas(id){if(IC[id])return IC[id];const c=document.createElement('canvas');c.width=c.height=8;const g=c.getContext('2d'),col=DEF[id].col,dk=(h=>{const n=parseInt(h.slice(1),16);const m=v=>Math.round(v*.5);return 'rgb('+m(n>>16)+','+m(n>>8&255)+','+m(n&255)+')'})(col);
 ICON[id].forEach((row,y)=>{for(let x=0;x<8;x++){const ch=row[x];if(ch==='.')continue;g.fillStyle=ch==='a'?col:ch==='b'?dk:'#fff';g.fillRect(x,y,1,1)}});return IC[id]=c}
function drawStatusBar(){if(!S.list.length)return;const now=performance.now(),n=S.list.length,cell=22,total=n*cell,x0=Math.round(W/2-total/2),y=H-82-(globalThis.HUDX?HUDX.lift():0);ctx.save();ctx.imageSmoothingEnabled=false;
 S.list.forEach((e,i)=>{const d=DEF[e.id],x=x0+i*cell,low=e.t<3.2,blink=low&&Math.sin(now/75)<0;if(blink)return;
  ctx.fillStyle='rgba(8,6,14,.82)';ctx.fillRect(x,y,20,20);ctx.strokeStyle=d.good?'#5fd06a':'#e0505a';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,19,19);
  if(e.fresh>0){ctx.strokeStyle='rgba(255,255,255,'+Math.min(1,e.fresh*2)+')';ctx.strokeRect(x-1.5,y-1.5,23,23)}
  ctx.drawImage(iconCanvas(e.id),x+2,y+1,16,16);const frac=Math.max(0,Math.min(1,e.t/e.dur));ctx.fillStyle=d.col;ctx.fillRect(x+1,y+18,Math.round(18*frac),1.5);
  txt(e.t>=10?Math.ceil(e.t)+'':e.t.toFixed(0),x+19,y+9,7,'#fff','right')});ctx.restore()}
const hud0=hud;hud=function(){hud0.apply(this,arguments);if(!P||scene!=='play'||ui)return;drawStatusBar()};
// ---------- inventory
const inv0=invUI;invUI=function(){inv0.apply(this,arguments);const p=pan;if(!p)return;const rx=p.x+10+4*60+10,lim=p.y+p.h-18;
 const it=SELI;let y=it?p.y+232:p.y+190;
 if(it&&globalThis.LOOT){for(const l of LOOT.lines(it)){if(y+10<lim){txt(l[0],rx,y,8,l[1]);y+=11}}}
 if(it&&(it.rt||it.perk)){const info=it.rt?RING[it.rt]:(PERKS[it.slot]&&PERKS[it.slot][it.perk]);if(info&&y+22<lim){txt((it.rt?'Ring: ':'Perk: ')+info[0],rx,y,10,'#fc6');txt(info[1],rx,y+11,8,'#cba');y+=25}}
 if(y+16>lim)return;txt('STATUS',rx,y+4,10,'#fd3');y+=16;
 if(!S.list.length){txt('No buffs or debuffs',rx,y,8,'#889');return}
 const room=Math.max(0,Math.floor((lim-y)/11)),show=S.list.length>room?Math.max(0,room-1):S.list.length;
 for(let i=0;i<show;i++){const e=S.list[i],d=DEF[e.id];ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(iconCanvas(e.id),rx,y-9,10,10);ctx.restore();txt(d.n+' '+e.t.toFixed(1)+'s',rx+14,y,8,d.good?'#8f8':'#f88');txt(d.d,rx+112,y,8,'#bbb');y+=11}
 if(show<S.list.length&&room>0)txt('+'+(S.list.length-show)+' more',rx+14,y,8,'#889')};
globalThis.STATUS={add,has,mul,plus,list:S.list,state:S,receive,DEF,RING,PERKS,ENEMY,clear,classBuff,onHit,allies,iconCanvas};
})();
