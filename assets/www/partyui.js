// partyui.js: party frames (other members only, bigger, with buffs), centered invites and controller access to the player menu.
(function(){
'use strict';
const send=o=>{const n=globalThis.NET;if(n&&n.ws&&n.ws.readyState===1)n.ws.send(JSON.stringify(o))};
const SN=()=>save.net,lc=s=>String(s).toLowerCase();
const isFr=n=>SN().friends.some(f=>lc(f)===lc(n)),isBl=n=>SN().blocked.some(f=>lc(f)===lc(n));
const REQ={fr:['FRIEND REQUEST','wants to be your friend'],pi:['PARTY INVITE','invites you to a party'],tr:['TRADE REQUEST','wants to trade with you']};
const U={sel:0,prev:[],rep:0,padOn:0};
const padOn=()=>!!(globalThis.MENUX&&MENUX.GP&&MENUX.GP.pad&&save.set&&save.set.pad);
const heroName=r=>typeof CN==='function'?CN(r.h):r.h;
function answer(ok){const rq=NET.reqs[0];if(!rq)return;send({t:'ans',k:rq.k,to:rq.from.id,ok:ok?1:0});NET.reqs.shift()}
function nearestPlayer(max){let best=null,bd=max||150;for(const k in NET.R){const r=NET.R[k],d=Math.hypot(r.x-P.x,r.y-P.y);if(d<bd){bd=d;best=r}}return best}
function cardItems(r){const n=NET,f=isFr(r.n),inP=n.party&&n.party.members.some(m=>m.id==r.id),lead=n.party&&n.me&&n.party.leader==n.me.id,b=isBl(r.n),lk=n.lock==r.id,close=()=>{n.menu=0};
 return[
  [f?'FRIEND - REMOVE':'ADD FRIEND',()=>{if(f){SN().friends=SN().friends.filter(q=>lc(q)!=lc(r.n));store()}else{send({t:'req',k:'fr',to:r.id});note('Friend request sent')}close()},f?'#4a3a52':'#2a4a7a'],
  ['TRADE',()=>{send({t:'req',k:'tr',to:r.id});note('Trade request sent');close()},'#6a4a1a'],
  [inP?(lead?'KICK FROM PARTY':'IN YOUR PARTY'):'PARTY UP',()=>{if(inP){if(lead)send({t:'pk',to:r.id})}else{send({t:'req',k:'pi',to:r.id});note('Party invite sent')}close()},inP?'#4a3a52':'#2a6a3a'],
  [lk?'UNLOCK':'LOCK ON',()=>{n.lock=lk?0:r.id;close()},lk?'#6a2a3a':'#3a2a52'],
  [b?'UNBLOCK':'BLOCK',()=>{if(b){SN().blocked=SN().blocked.filter(q=>lc(q)!=lc(r.n));send({t:'blk',n:r.n,on:0})}else{SN().blocked.push(r.n);send({t:'blk',n:r.n,on:1});delete n.R[r.id];if(n.lock==r.id)n.lock=0}store();close()},'#6a2a3a'],
  ['CLOSE',close,'#2a2438']]}
function frames(){const n=NET;if(n.st!=='on'||!n.party||!n.me||ui==='trade')return;
 const mem=n.party.members.filter(m=>m.id!==n.me.id);if(!mem.length)return;
 const w=Math.min(158,W-20),x=10;let y=156;const full=(H-y-10)/mem.length>=58;
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;
 for(const m of mem){const r=n.R[m.id],hp=r?Math.max(0,Math.min(1,+r.hp||0)):0,lead=n.party.leader===m.id,st=full&&r&&Array.isArray(r.st)&&globalThis.STATUS?r.st.filter(s=>STATUS.DEF[s[0]]).slice(0,8):[];
  const h=36+(st.length?17:0);
  ctx.fillStyle='rgba(10,8,18,.85)';ctx.fillRect(x,y,w,h);ctx.strokeStyle=lead?'#fd3':'#3f7a3f';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,w-1,h-1);
  txt((lead?'* ':'')+m.n,x+5,y+12,10,r?'#cfc':'#888');if(r)txt('Lv '+r.L,x+w-5,y+12,9,'#bbb','right');
  ctx.fillStyle='#000';ctx.fillRect(x+4,y+17,w-8,15);ctx.fillStyle=hp>.5?'#35c635':hp>.25?'#d8c030':'#e03030';ctx.fillRect(x+5,y+18,Math.round((w-10)*hp),13);
  txt(r?Math.round(hp*100)+'%':'away',x+w/2,y+29,10,'#fff','center');
  let sx=x+4;for(const s of st){const d=STATUS.DEF[s[0]],ic=STATUS.iconCanvas&&STATUS.iconCanvas(s[0]);ctx.fillStyle='rgba(0,0,0,.8)';ctx.fillRect(sx,y+35,16,16);ctx.strokeStyle=d.good?'#5fd06a':'#e0505a';ctx.strokeRect(sx+.5,y+35.5,15,15);
   if(ic)ctx.drawImage(ic,sx+2,y+36,12,12);else txt(d.n[0],sx+8,y+47,9,d.col,'center');
   ctx.fillStyle=d.col;ctx.fillRect(sx+1,y+49,Math.max(0,Math.min(14,Math.round(14*(+s[1]||0)/12))),1.5);sx+=18}
  y+=h+4}
 ctx.restore()}
function invite(){const n=NET,rq=n.reqs[0];if(!rq||ui==='trade')return;const t=REQ[rq.k]||['REQUEST','has a request'],pad=padOn();
 const w=Math.min(W-20,320),h=126,x=Math.round((W-w)/2),y=Math.round((H-h)/2);
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(0,0,W,H);btns.push({x:0,y:0,w:W,h:H,fn:()=>{}});
 ctx.fillStyle='rgba(14,10,24,.98)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#fd3';ctx.lineWidth=2;ctx.strokeRect(x+1,y+1,w-2,h-2);ctx.lineWidth=1;btns.push({x,y,w,h,fn:()=>{}});
 txt(t[0],x+w/2,y+22,14,'#fd3','center');txt(rq.from.n,x+w/2,y+44,13,'#fff','center');txt(t[1],x+w/2,y+60,10,'#ccc','center');
 txt(Math.max(0,25-Math.floor((Date.now()-rq.t)/1000))+'s',x+w/2,y+74,9,'#999','center');
 const bw=(w-40)/2;button(x+14,y+h-40,bw,28,pad?'A  ACCEPT':'ACCEPT',()=>answer(1),'#2a6a3a');button(x+26+bw,y+h-40,bw,28,pad?'B  DECLINE':'DECLINE',()=>answer(0),'#6a2a3a');
 ctx.restore()}
function card(){const n=NET;if(!n.menu||!n.R[n.menu]||n.reqs[0])return;const r=n.R[n.menu],items=cardItems(r);if(U.sel>=items.length)U.sel=0;
 const w=Math.min(W-20,240),rh=26,h=48+items.length*rh+8,x=Math.round((W-w)/2),y=Math.round((H-h)/2),pad=padOn();
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(10,8,18,.97)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#a6f';ctx.lineWidth=2;ctx.strokeRect(x+1,y+1,w-2,h-2);ctx.lineWidth=1;btns.push({x,y,w,h,fn:()=>{}});
 txt(r.n,x+w/2,y+19,13,isFr(r.n)?'#fd3':'#fff','center');txt(heroName(r)+'  Lv '+r.L,x+w/2,y+34,9,'#ccc','center');
 items.forEach((it,i)=>{const by=y+44+i*rh;button(x+10,by,w-20,22,it[0],it[1],it[2]);if(pad&&U.padOn&&i===U.sel){ctx.strokeStyle='#ff4';ctx.lineWidth=2;ctx.strokeRect(x+8,by-2,w-16,26);ctx.lineWidth=1}});
 if(pad)txt('D-pad: choose   A: select   B: close',x+w/2,y+h-6,8,'#889','center');
 ctx.restore()}
function hint(){if(!padOn()||NET.st!=='on'||NET.menu||NET.reqs[0]||ui)return;const r=nearestPlayer();if(!r)return;
 const sx=W/2+(r.x-P.x)*Z,sy=H/2+(r.y-P.y)*Z;if(sx<20||sx>W-20||sy<30||sy>H-10)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);txt('LB  PLAYER MENU',sx,sy-34*Z/2-6,8,'#fd3','center');ctx.restore()}
const hud0=hud;hud=function(){hud0.apply(this,arguments);if(!P||scene!=='play'||typeof NET==='undefined')return;try{frames();hint();card();invite()}catch(e){}};
function pad(p,now){const Q=globalThis.SOCIAL&&SOCIAL.state;if(!P||scene!=='play'||typeof NET==='undefined'||NET.st!=='on'||(Q&&Q.open)||ui==='worldchat')return false;
 const b=i=>!!(p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.5)),dn=i=>b(i)&&!U.prev[i];let used=false;
 try{const n=NET;
  if(n.reqs[0]&&ui!=='trade'){used=true;U.padOn=1;if(dn(0))answer(1);else if(dn(1))answer(0)}
  else if(n.menu&&n.R[n.menu]){used=true;U.padOn=1;const items=cardItems(n.R[n.menu]),L=items.length,ay=p.axes[1]||0;
   if(dn(12))U.sel=(U.sel+L-1)%L;else if(dn(13))U.sel=(U.sel+1)%L;else if(Math.abs(ay)>.6&&now>U.rep){U.sel=(U.sel+(ay>0?1:L-1))%L;U.rep=now+240}
   if(dn(0)){const it=items[Math.min(U.sel,L-1)];if(it)it[1]()}else if(dn(1))n.menu=0}
  else if(!ui&&dn(4)){const r=nearestPlayer();if(r){n.menu=r.id;U.sel=0;U.padOn=1;used=true}else note('No player nearby')}
 }catch(e){}
 U.prev=p.buttons.map((_,i)=>b(i));if(used&&Q)Q.prev=U.prev.slice();return used}
function wrapPad(){if(!globalThis.SOCIAL||SOCIAL.__pp)return;const p0=SOCIAL.pad;SOCIAL.__pp=1;SOCIAL.pad=function(p,now){if(pad(p,now))return true;return p0.call(this,p,now)}}
wrapPad();
addEventListener('keydown',e=>{if(typeof NET==='undefined'||scene!=='play'||!NET.reqs||!NET.reqs[0]||document.activeElement!==document.body)return;const k=e.key.toLowerCase();if(k==='y'){e.preventDefault();answer(1)}else if(k==='n'){e.preventDefault();answer(0)}},true);
addEventListener('mousemove',()=>{U.padOn=0},true);
globalThis.PARTYUI={pad,answer,nearestPlayer,cardItems};
})();
