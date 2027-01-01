// slots.js (1.0.52): three persistent character slots. Your hero is saved automatically, survives updates and restarts, and comes back online if you were online.
(function(){'use strict';
if(typeof start!=='function'||typeof menu!=='function'||typeof hud!=='function'||typeof die!=='function'||typeof cardTap!=='function'||typeof save==='undefined')return;
const NOOP=()=>{};
save.slots=Array.isArray(save.slots)?save.slots.slice(0,3):[];while(save.slots.length<3)save.slots.push(null);
const SL={open:false,pending:null,pendingOnline:false,next:null,restoring:false,online:false,arm:-1,armT:0,boot:null,cd:0,cdAt:0,auto:0};
const online=()=>typeof NET!=='undefined'&&(NET.st==='on'||NET.st==='connecting');
const hero=id=>CL.find(c=>c.id===id)||null;
const freeSlot=()=>save.slots.findIndex(x=>!x);
function snap(){if(!P||!P.c||!(P.hp>0)||!(P.slot>=0))return null;
 return{hero:P.c.id,L:P.L,xp:P.xp,k:P.k,boss:P.boss,pots:P.pots,b:Object.assign({},P.b),dun:P.dun,realms:P.realms,inv:P.inv.slice(),eq:Object.assign({},P.eq),at:Date.now(),online:online()}}
function saveNow(){const s=snap();if(!s)return;save.slots[P.slot]=s;save.lastSlot=P.slot;save.lastOnline=s.online;try{store()}catch(e){}}
function apply(s){const inv=(s.inv||[]).slice(0,P.inv.length);while(inv.length<P.inv.length)inv.push(null);
 Object.assign(P,{L:s.L||1,xp:s.xp||0,k:s.k||0,boss:s.boss||0,pots:s.pots||0,b:Object.assign(P.b,s.b||{}),dun:s.dun||0,realms:s.realms||0,inv,eq:Object.assign(P.eq,s.eq||{})});
 try{applyBonus()}catch(e){}P.hp=mhp();P.mp=mmp()}
function importRun(){const r=save.run;if(!r||!r.hero)return;let cur=(P&&P.slot>=0&&save.slots[P.slot]&&save.slots[P.slot].hero===r.hero)?P.slot:-1;
 if(cur<0){const same=save.slots.map((s,j)=>s&&s.hero===r.hero?j:-1).filter(j=>j>=0);
  if(same.some(j=>(save.slots[j].k||0)>=(r.k||0)&&(save.slots[j].L||0)>=(r.L||0))){delete save.run;try{store()}catch(e){}return}
  cur=same.length?same[0]:freeSlot()}
 if(cur>=0){save.slots[cur]=Object.assign({},r,{online:online()||!!(save.slots[cur]&&save.slots[cur].online)});save.lastSlot=cur}
 delete save.run;try{store()}catch(e){}}
importRun();
const st0=start;start=function(c){const prev=(scene==='play'&&P&&P.c&&P.slot>=0&&save.slots[P.slot])?{id:P.c.id,slot:P.slot,s:save.slots[P.slot]}:null;const r=st0.apply(this,arguments);let i=SL.next,reuse=null;SL.next=null;if(i===null||i===undefined){if(prev&&prev.id===c.id){i=prev.slot;reuse=prev.s}else i=freeSlot()}
 P.slot=i>=0?i:-1;if(reuse){apply(reuse)}else if(i>=0&&!SL.restoring)saveNow();return r};
const ct0=cardTap;cardTap=function(c){if(!save.un.includes(c.id))return ct0.apply(this,arguments);
 if(SL.pending!==null){SL.next=SL.pending;SL.pending=null;if(SL.pendingOnline&&globalThis.ONLINE)ONLINE.want();SL.pendingOnline=false;return ct0.apply(this,arguments)}
 const i=freeSlot();if(i<0){note('All 3 character slots are full. Open CHARACTERS to play one or delete one.');SL.open=true;SL.online=online()||!!save.lastOnline;return}
 SL.next=i;return ct0.apply(this,arguments)};
function playSlot(i){const s=save.slots[i];if(!s)return;const c=hero(s.hero);if(!c||!save.un.includes(c.id)){note('That hero cannot be loaded');return}
 if(scene==='play'&&P&&P.slot>=0&&P.slot!==i)saveNow();
 SL.open=false;SL.cd=0;if(globalThis.MENUX)MENUX.title=false;
 if(SL.online&&!online()&&globalThis.ONLINE)ONLINE.want();
 if(!SL.online&&online()&&globalThis.NETX){try{NETX.disconnect()}catch(e){}}
 SL.next=i;SL.restoring=true;try{start(c);apply(s)}finally{SL.restoring=false}
 P.slot=i;saveNow();note(c.n+' Lv'+P.L+' loaded')}
function newHero(i){SL.pending=i;SL.pendingOnline=SL.online;SL.open=false;SL.cd=0;
 if(scene==='play'&&P){saveNow();try{if(globalThis.NETX&&NET.st!=='off')NETX.disconnect()}catch(e){}ui=null;if(typeof clearAll==='function')clearAll();scene='menu'}
 if(globalThis.MENUX)MENUX.title=false;note('Pick a hero for slot '+(i+1))}
function del(i){const now=performance.now();if(SL.arm===i&&now<SL.armT){save.slots[i]=null;SL.arm=-1;try{store()}catch(e){}}else{SL.arm=i;SL.armT=now+3000}SL.cd=0}
const ago=t=>{const m=Math.max(0,Math.round((Date.now()-(t||Date.now()))/60000));return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'};
function modal(){ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(0,0,0,.68)';ctx.fillRect(0,0,W,H);btns.push({x:0,y:0,w:W,h:H,fn:NOOP});
 const w=Math.min(W-12,540),h=Math.min(H-12,300),x=Math.round((W-w)/2),y=Math.round((H-h)/2);
 ctx.fillStyle='rgba(14,10,24,.98)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#a6f';ctx.strokeRect(x+.5,y+.5,w-1,h-1);btns.push({x,y,w,h,fn:NOOP});
 txt('YOUR CHARACTERS',x+w/2,y+22,16,'#fd3','center');button(x+w-30,y+4,26,20,'X',()=>{SL.open=false;SL.cd=0},'#6a2a3a');
 const rh=Math.max(48,Math.min(70,Math.floor((h-92)/3)));
 for(let i=0;i<3;i++){const ry=y+34+i*(rh+4),s=save.slots[i],c=s&&hero(s.hero),cur=scene==='play'&&P&&P.slot===i;
  ctx.fillStyle=cur?'#1f2a3a':'#221a30';ctx.fillRect(x+8,ry,w-16,rh);ctx.strokeStyle=cur?'#5ac':'#554';ctx.strokeRect(x+8.5,ry+.5,w-17,rh-1);
  txt('SLOT '+(i+1),x+14,ry+12,9,'#889');
  if(s&&c){try{spr(c.id,x+40,ry+rh/2+10,rh>=60?2.2:1.7,0,0)}catch(e){}
   txt(c.n+'  '+c.role,x+70,ry+rh/2-6,12,'#fff');txt('Lv '+s.L+'   '+(s.k||0)+' kills   '+(s.online?'online':'offline'),x+70,ry+rh/2+8,10,'#cde');txt('Saved '+ago(s.at),x+70,ry+rh/2+21,9,'#889');
   if(cur)txt('PLAYING NOW',x+w-20,ry+rh/2+4,11,'#7dd','right');
   else{button(x+w-160,ry+rh/2-12,76,24,'PLAY',()=>playSlot(i),'#2a6a3a');button(x+w-80,ry+rh/2-12,66,24,SL.arm===i&&performance.now()<SL.armT?'SURE?':'DELETE',()=>del(i),SL.arm===i&&performance.now()<SL.armT?'#a03030':'#6a2a3a')}}
  else{txt('Empty slot',x+70,ry+rh/2+4,12,'#99a');button(x+w-160,ry+rh/2-12,146,24,'NEW HERO',()=>newHero(i),'#2a4a8a')}}
 const by=y+h-30;button(x+10,by,170,22,'MODE: '+(SL.online?'ONLINE':'OFFLINE'),()=>{SL.online=!SL.online;SL.cd=0},SL.online?'#2a4a8a':'#3a2a52');
 if(SL.cd>0){const left=Math.max(0,Math.ceil(6-(performance.now()-SL.cdAt)/1000));txt('Resuming in '+left+'s',x+190,by+15,11,'#fc6');button(x+w-100,by,90,22,'CANCEL',()=>{SL.cd=0},'#6a2a3a')}
 else txt('Characters save automatically.',x+190,by+15,9,'#889')}
function tickBoot(){if(SL.cd>0&&SL.open&&performance.now()-SL.cdAt>=6000){SL.cd=0;const i=save.lastSlot;if(save.slots[i])playSlot(i)}}
function dedupe(){const seen=new Map();save.slots.forEach((s,j)=>{if(!s)return;const k=JSON.stringify([s.hero,s.L,s.xp,s.k,s.boss,s.pots,s.b,s.inv,s.eq]);if(seen.has(k)){save.slots[j]=null;if(save.lastSlot===j)save.lastSlot=seen.get(k)}else seen.set(k,j)});try{store()}catch(e){}}
function bootCheck(){if(SL.boot!==null)return;SL.boot=true;dedupe();SL.online=!!save.lastOnline;const i=save.lastSlot;
 if(i>=0&&save.slots[i]&&hero(save.slots[i].hero)&&save.un.includes(save.slots[i].hero)){SL.open=true;SL.cd=1;SL.cdAt=performance.now();SL.online=!!save.slots[i].online||!!save.lastOnline}}
const m0=menu;menu=function(){m0.apply(this,arguments);importRun();bootCheck();tickBoot();
 if(!(globalThis.MENUX&&MENUX.title)&&!SL.open){ctx.setTransform(1,0,0,1,0,0);button(102,8,112,22,'CHARACTERS',()=>{SL.open=true;SL.online=!!save.lastOnline},'#3a2a52')}
 if(SL.open)modal()};
const h0=hud;hud=function(){h0.apply(this,arguments);if(scene!=='play'||!P)return;
 if(mode==='nexus'&&!ui&&!SL.open)button(W-104,34,94,18,'CHARACTERS',()=>{SL.open=true;SL.online=online()},'#3a2a52');
 if(SL.open&&mode==='nexus')modal()};
const u0=upd;upd=function(dt){u0(dt);if(scene==='play'&&P&&P.slot>=0){const n=performance.now();if(n-SL.auto>5000){SL.auto=n;saveNow()}}};
const d0=die;die=function(){const s=P&&P.slot;d0();if(s>=0){save.slots[s]=null;if(save.lastSlot===s)save.lastSlot=-1;try{store()}catch(e){}}};
addEventListener('pagehide',saveNow);addEventListener('beforeunload',saveNow);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow()});
if(globalThis.LEAVE){LEAVE.has=()=>save.slots.some(Boolean);LEAVE.resume=()=>{SL.open=true;SL.online=!!save.lastOnline;SL.cd=0;return true}}
globalThis.SLOTS={SL,playSlot,saveNow,snap};
})();
