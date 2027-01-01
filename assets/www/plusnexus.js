// plusnexus.js (1.0.75): more to do in the Nexus. Needs the server update for the online parts.
// - Party Board (find a group), Mailbox (preset messages to other players), Herald (online leaderboard), Duel Arena (friendly duels, nobody loses anything).
// - Training Master with target dummies in the Training Grounds: shoot a dummy, it runs a 30 second damage test and shows your damage per second.
// Every part is isolated: if one fails the rest keep working.
(function(){'use strict';
if(typeof enterNexus!=='function'||typeof NP==='undefined'||typeof NXD==='undefined'||typeof NXL==='undefined'||typeof NX==='undefined'||typeof shopUI!=='function'||typeof panel!=='function'||typeof NET==='undefined')return;
const wx=t=>t*16+8;
const online=()=>NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const send=o=>{if(online())NET.ws.send(JSON.stringify(o))};
const myId=()=>{const m=NET.me;return m&&typeof m==='object'?m.id:m};
const clearObs=(tx,ty)=>{for(let dy=-2;dy<=1;dy++)for(let dx=-2;dx<=2;dx++){const x=tx+dx,y=ty+dy;if(x<0||y<0||x>=NX.GW||y>=NX.GW)continue;if(NX.obs)NX.obs[y*NX.GW+x]=0}};
const setBlk=(tx,ty,v)=>{for(let k=-1;k<=1;k++){const x=tx+k;if(x<0||ty<0||x>=NX.GW||ty>=NX.GW)continue;NX.blk[ty*NX.GW+x]=v}};
const NEW=[
 {id:'npc_board',n:'Party Board',tx:56,ty:17,ui:'lfg',art:'npc_bazaar',col:['#e8d8b8','#2a5a2a','#9aff9a'],st:['#2a6a3a',4],lt:'150,255,170'},
 {id:'npc_herald',n:'Herald',tx:40,ty:17,ui:'herald',art:'npc_treasury',col:['#e8c898','#6a1a6a','#ffd23a'],st:['#7a2a7a',6],lt:'230,170,255'},
 {id:'npc_mail',n:'Mailbox',tx:41,ty:61,ui:'mail',art:'npc_mirror',col:['#d8d0f0','#7a5a2a','#ffe08a'],st:['#8a6a2a',4],lt:'255,220,140'},
 {id:'npc_duel',n:'Duel Master',tx:73,ty:44,ui:'duel',art:'npc_treasury',col:['#e8c898','#8a1a1a','#ff9a6a'],st:['#8a2a2a',5],lt:'255,140,110'},
 {id:'npc_train',n:'Training Master',tx:73,ty:51,ui:'train',art:'npc_bazaar',col:['#e8c898','#5a3a1a','#ffcf5a'],st:['#6a4a1a',5],lt:'255,210,120'}];
let built=false;
function build(){if(built)return;built=true;for(const d of DUMMIES)clearObs(Math.round((d.x-8)/16),Math.round((d.y-8)/16));for(const v of NEW){try{if(ART[v.art]){ART[v.id]=ART[v.art];COL[v.id]=v.col}clearObs(v.tx,v.ty);setBlk(v.tx,v.ty,1);NXD.push({dc:'stall',x:wx(v.tx),y:wx(v.ty)+8,c:v.st[0],k:v.st[1]});NXL.push({x:wx(v.tx),y:wx(v.ty)-8,r:70,c:v.lt})}catch(e){}}}
const DUMMIES=[[79,42],[84,42],[79,54],[84,54]].map(p=>({x:wx(p[0]),y:wx(p[1]),f:0}));
const en0=enterNexus;
enterNexus=function(){en0.apply(this,arguments);try{build();for(const v of NEW)NP.push({id:v.id,n:v.n,x:v.tx*TS+8,y:v.ty*TS+6,ui:v.ui});
 if(online()){send({t:'mail',act:'list'});ENTRY=true;if(P&&P.c&&P.L>=5)send({t:'lb',act:'sub',h:P.c.id,L:P.L|0,k:P.k|0,b:P.boss|0})}}catch(e){try{globalThis.SAFE&&SAFE.rec('plusnexus enter',e)}catch(x){}}};
// ---------- network messages
let LFG=[],MAIL=[],LB=[],ENTRY=false,MSEL={to:null,p:0,tab:0},GSEL=0,mailMsg='',sock=null;
const D={on:false,opp:null,me:100,op:100,q:null,wait:'',msg:'',hit:0};
function attach(){const w=NET.ws;if(sock===w)return;sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  switch(m.t){
   case'lfgl':LFG=Array.isArray(m.l)?m.l:[];break;
   case'maill':MAIL=Array.isArray(m.l)?m.l:[];if(ENTRY){ENTRY=false;if(MAIL.length)note('You have '+MAIL.length+' message'+(MAIL.length>1?'s':'')+' at the Mailbox')}break;
   case'mailn':note('New mail! Visit the Mailbox');send({t:'mail',act:'list'});break;
   case'mailr':mailMsg=m.m||'';break;
   case'lbl':LB=Array.isArray(m.l)?m.l:[];break;
   case'duelq':D.q={from:m.from,n:String(m.n||'Someone').slice(0,16),at:Date.now()};note((D.q.n)+' challenges you to a duel!');break;
   case'duelw':D.wait='Waiting for '+String(m.n||'').slice(0,16)+'...';break;
   case'duels':D.on=true;D.opp=m.o;D.me=100;D.op=100;D.wait='';D.q=null;note('DUEL! First to drain the other\'s bar wins. Nobody loses anything.');break;
   case'dst':D.me=m.me;D.op=m.op;break;
   case'dend':{const won=D.on&&m.w&&m.w===myId();D.on=false;D.wait='';D.opp=null;note(m.m||(won?'You won the duel!':'The duel is over.'));break}}})}
// ---------- UI helpers
const tabBtn=(p,i,label,on,fn)=>button(p.x+12+i*92,p.y+34,88,20,label,fn,on?'#6a3aa0':'#3a2a52');
const needOnline=p=>{if(online())return false;txt('Connect with PLAY ONLINE to use this.',p.x+p.w/2,p.y+110,12,'#fc6','center');return true};
const hname=h=>typeof CN==='function'?CN(h):h;
let pollT=0;const poll=(o,every)=>{const n=Date.now();if(n-pollT>every){pollT=n;send(o)}};
// ---------- Party Board
const GOALS=['Titan hunt','Dungeon run','Realm champions','Just hanging out'];
function lfgUI(){const p=panel('PARTY BOARD');if(needOnline(p))return;poll({t:'lfg',act:'list'},5000);
 txt('Post what you are doing so others can invite you, or invite someone who posted.',p.x+12,p.y+46,9,'#cfe');
 GOALS.forEach((g,i)=>button(p.x+12+i*128,p.y+56,124,20,g,()=>{GSEL=i},GSEL===i?'#2a8a4a':'#3a2a52'));
 button(p.x+12,p.y+82,130,22,'POST MY GROUP',()=>{send({t:'lfg',act:'post',g:GSEL});note('Posted: '+GOALS[GSEL])},'#2a6a9a');button(p.x+150,p.y+82,110,22,'REMOVE MINE',()=>{send({t:'lfg',act:'del'})},'#6a2a3a');
 if(!LFG.length)txt('No groups posted right now.',p.x+14,p.y+130,10,'#99a');
 LFG.slice(0,8).forEach((q,i)=>{const y=p.y+112+i*24,me=q.i===myId();ctx.fillStyle='#1a1424';ctx.fillRect(p.x+10,y,p.w-20,22);ctx.strokeStyle='#443';ctx.strokeRect(p.x+10.5,y+.5,p.w-21,21);
  txt(String(q.n).slice(0,14),p.x+16,y+15,10,'#fff');txt(hname(q.h)+'  Lv '+q.L,p.x+130,y+15,9,'#cde');txt(GOALS[q.g]||'',p.x+270,y+15,9,'#9f9');txt(q.a+' min',p.x+p.w-130,y+15,8,'#889','right');
  if(!me)button(p.x+p.w-118,y+1,100,20,'INVITE',()=>{send({t:'req',k:'pi',to:q.i});note('Invite sent to '+q.n)},'#2a6a3a')})}
// ---------- Mailbox
const PRESET=['Want to party up?','Thanks for the help!','Meet me at the Nexus.','Good game!','Trade later?','Need help with a Titan.','Check the Party Board!','Happy hunting!'];
function people(){const s=new Set();try{for(const k in NET.R){const r=NET.R[k];if(r&&r.n)s.add(String(r.n))}}catch(e){}
 try{const fr=save.friends||save.fr||(save.net&&save.net.friends);if(Array.isArray(fr))for(const f of fr){const n=typeof f==='string'?f:f&&f.n;if(n)s.add(String(n))}else if(fr&&typeof fr==='object')for(const k in fr)s.add(String(k))}catch(e){}
 return[...s].slice(0,12)}
function mailUI(){const p=panel('MAILBOX');if(needOnline(p))return;poll({t:'mail',act:'list'},8000);
 tabBtn(p,0,'INBOX ('+MAIL.length+')',MSEL.tab===0,()=>{MSEL.tab=0;mailMsg=''});tabBtn(p,1,'SEND',MSEL.tab===1,()=>{MSEL.tab=1;mailMsg=''});
 if(MSEL.tab===0){if(!MAIL.length)txt('Your mailbox is empty.',p.x+14,p.y+90,10,'#99a');
  MAIL.slice(0,8).forEach((q,i)=>{const y=p.y+64+i*24;ctx.fillStyle='#1a1424';ctx.fillRect(p.x+10,y,p.w-20,22);ctx.strokeStyle='#443';ctx.strokeRect(p.x+10.5,y+.5,p.w-21,21);txt(String(q.f).slice(0,14),p.x+16,y+15,10,'#ffd27a');txt(String(q.b).slice(0,40),p.x+130,y+15,10,'#fff');txt(q.a<1?'new':q.a+' h ago',p.x+p.w-16,y+15,8,'#889','right')});
  if(MAIL.length)button(p.x+12,p.y+p.h-34,110,22,'CLEAR ALL',()=>{send({t:'mail',act:'clear'})},'#6a2a3a')}
 else{const ppl=people();txt('To:',p.x+14,p.y+76,10,'#8cf');
  if(!ppl.length)txt('Nobody to send to yet. Players who are online or on your friends list appear here.',p.x+40,p.y+76,9,'#99a');
  ppl.forEach((n,i)=>button(p.x+40+(i%4)*118,p.y+62+((i/4)|0)*22,112,20,n.slice(0,14),()=>{MSEL.to=n},MSEL.to===n?'#2a8a4a':'#3a2a52'));
  txt('Message:',p.x+14,p.y+142,10,'#8cf');PRESET.forEach((s,i)=>button(p.x+14+(i%2)*258,p.y+150+((i/2)|0)*24,252,22,s,()=>{MSEL.p=i},MSEL.p===i?'#2a8a4a':'#3a2a52'));
  button(p.x+12,p.y+p.h-34,120,24,'SEND'+(MSEL.to?' to '+MSEL.to.slice(0,8):''),()=>{if(!MSEL.to){note('Pick who to send to');return}send({t:'mail',act:'send',to:MSEL.to,p:MSEL.p});mailMsg='Sending...'},MSEL.to?'#2a6a9a':'#3a2a52');
  if(mailMsg)txt(mailMsg,p.x+150,p.y+p.h-18,10,'#fc6')}}
// ---------- Herald (leaderboard)
function heraldUI(){const p=panel('HERALD - TOP HEROES');if(needOnline(p))return;poll({t:'lb',act:'get'},10000);
 txt('The ten best heroes on this server. Scores come from players\' own games.',p.x+12,p.y+46,9,'#cfe');
 if(!LB.length)txt('No scores yet.',p.x+14,p.y+80,10,'#99a');
 LB.slice(0,10).forEach((q,i)=>{const y=p.y+58+i*24;ctx.fillStyle=i<3?'#2a2040':'#1a1424';ctx.fillRect(p.x+10,y,p.w-20,22);ctx.strokeStyle=i<3?'#a6f':'#443';ctx.strokeRect(p.x+10.5,y+.5,p.w-21,21);
  txt((i+1)+'.',p.x+16,y+15,10,i<3?'#fd3':'#aab');txt(String(q.n).slice(0,14),p.x+40,y+15,10,'#fff');txt(hname(q.h),p.x+170,y+15,10,'#cde');txt('Lv '+q.L,p.x+300,y+15,10,'#cde');txt(q.k+' kills',p.x+360,y+15,10,'#cde');txt(q.b+' bosses',p.x+p.w-16,y+15,9,'#8cf','right')})}
if(typeof die==='function'){const d0=die;die=function(){try{if(online()&&P&&P.c&&P.L)send({t:'lb',act:'sub',h:P.c.id,L:P.L|0,k:P.k|0,b:P.boss|0})}catch(e){}return d0.apply(this,arguments)}}
// ---------- Duel Arena
function others(){const a=[];try{for(const k in NET.R){const r=NET.R[k];if(r&&r.n)a.push({id:+k,n:String(r.n)})}}catch(e){}return a.slice(0,10)}
function duelUI(){const p=panel('DUEL ARENA');if(needOnline(p))return;
 txt('Friendly duels in the Nexus. Your shots drain the other player\'s duel bar. Nobody loses health, items or Fame.',p.x+12,p.y+46,9,'#cfe');
 if(D.on){txt('DUEL vs '+String(D.opp&&D.opp.n||'').slice(0,14),p.x+p.w/2,p.y+110,14,'#ff9a6a','center');button(p.x+p.w/2-60,p.y+150,120,26,'QUIT DUEL',()=>{send({t:'duel',act:'quit'})},'#8a2a2a');return}
 if(D.wait)txt(D.wait,p.x+14,p.y+72,10,'#fc6');
 const o=others();if(!o.length)txt('No other players are nearby right now.',p.x+14,p.y+100,10,'#99a');
 o.forEach((q,i)=>{const y=p.y+84+i*26;ctx.fillStyle='#1a1424';ctx.fillRect(p.x+10,y,p.w-20,24);ctx.strokeStyle='#443';ctx.strokeRect(p.x+10.5,y+.5,p.w-21,23);txt(q.n.slice(0,16),p.x+16,y+16,11,'#fff');button(p.x+p.w-130,y+2,112,20,'CHALLENGE',()=>{send({t:'duel',act:'ch',to:q.id})},'#8a2a2a')})}
// duel logic each frame
function duelTick(){if(D.q&&Date.now()-D.q.at>20000)D.q=null;
 if(D.on){if(mode!=='nexus'||!online()){if(online())send({t:'duel',act:'quit'});D.on=false;D.opp=null;return}
  const r=D.opp&&NET.R&&NET.R[D.opp.id];if(r&&typeof pb!=='undefined'&&Array.isArray(pb)){const n=Date.now();
   for(let i=pb.length-1;i>=0;i--){const b=pb[i];if(Math.hypot(b.x-r.x,b.y-r.y)<13){pb.splice(i,1);if(n-D.hit>110){D.hit=n;send({t:'dh'})}}}}}}
function duelHud(){if(D.q){const w=Math.min(W-16,360),x=Math.round((W-w)/2),y=110;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(60,14,14,.93)';ctx.fillRect(x,y,w,48);ctx.strokeStyle='#ff9a6a';ctx.strokeRect(x+.5,y+.5,w-1,47);
  txt(D.q.n+' challenges you to a duel!',x+w/2,y+16,11,'#ffd0b0','center');button(x+10,y+22,w/2-16,22,'ACCEPT (Y)',()=>{send({t:'duel',act:'ok'});D.q=null},'#2a8a4a');button(x+w/2+6,y+22,w/2-16,22,'DECLINE (N)',()=>{send({t:'duel',act:'no'});D.q=null},'#8a2a2a')}
 if(D.on){const w=Math.min(W-16,360),x=Math.round((W-w)/2),y=86;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(x,y,w,30);
  const bar=(bx,v,col)=>{ctx.fillStyle='#301';ctx.fillRect(bx,y+16,w/2-14,8);ctx.fillStyle=col;ctx.fillRect(bx,y+16,(w/2-14)*Math.max(0,v)/100,8)};bar(x+8,D.me,'#5d5');bar(x+w/2+6,D.op,'#e55');txt('YOU',x+8,y+12,9,'#9f9');txt(String(D.opp&&D.opp.n||'').slice(0,12).toUpperCase(),x+w-8,y+12,9,'#f99','right')}}
addEventListener('keydown',e=>{if(!D.q)return;if(e.key==='y'||e.key==='Y'){send({t:'duel',act:'ok'});D.q=null}else if(e.key==='n'||e.key==='N'){send({t:'duel',act:'no'});D.q=null}});
// ---------- Training dummies
save.train=save.train&&typeof save.train==='object'?save.train:{best:0,last:0};
const TR={on:false,t0:0,dmg:0};
function dummyTick(){if(mode!=='nexus'||!P||typeof pb==='undefined'||!Array.isArray(pb))return;const n=Date.now();
 if(TR.on&&n-TR.t0>30000){const dps=Math.round(TR.dmg/30);TR.on=false;save.train.last=dps;if(dps>save.train.best){save.train.best=dps;note('NEW BEST: '+dps+' damage per second!')}else note('Training over: '+TR.dmg+' damage, '+dps+' per second (best '+save.train.best+')');try{store()}catch(e){}}
 for(const d of DUMMIES)for(let i=pb.length-1;i>=0;i--){const b=pb[i];if(Math.hypot(b.x-d.x,b.y-(d.y-8))<12){pb.splice(i,1);const dmg=Math.max(1,Math.round(typeof dmgP==='function'?dmgP():10));if(!TR.on){TR.on=true;TR.t0=n;TR.dmg=0;note('Training started! 30 seconds, keep hitting the dummies.')}TR.dmg+=dmg;d.f=.15;if(typeof ft!=='undefined')ft.push({x:d.x+(Math.random()*10-5),y:d.y-22,s:String(dmg),c:'#ffd23a',l:.6})}}}
function trainUI(){const p=panel('TRAINING MASTER');txt('Four target dummies stand in the Training Grounds, to the east of the Nexus.',p.x+12,p.y+50,10,'#cfe');
 txt('Shoot one and a 30 second test starts. Hit as many times as you can:',p.x+12,p.y+68,10,'#cfe');txt('the game adds up the damage of your hits and tells you your damage per second.',p.x+12,p.y+82,10,'#cfe');
 txt('Best: '+save.train.best+' per second        Last: '+save.train.last+' per second',p.x+12,p.y+120,12,'#ffd27a');
 txt('Damage is an estimate from your current weapon and gear, so use it to compare builds.',p.x+12,p.y+p.h-14,9,'#889')}
function drawDummies(){if(mode!=='nexus'||scene!=='play')return;ctx.save();for(const d of DUMMIES){const f=d.f>0?d.f/.15:0;
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(d.x,d.y+1,8,3,0,0,7);ctx.fill();ctx.fillStyle='#5a3a1a';ctx.fillRect(d.x-1.5,d.y-10,3,11);ctx.fillStyle='#7a5a2a';ctx.fillRect(d.x-6,d.y-9,12,2);
  ctx.fillStyle=f>0?'#fff':'#c8a860';ctx.fillRect(d.x-4,d.y-20,8,12);ctx.fillStyle='#f0e0b0';ctx.fillRect(d.x-3,d.y-26,6,6);
  ctx.strokeStyle='#c22';ctx.lineWidth=1;ctx.beginPath();ctx.arc(d.x,d.y-14,3.2,0,7);ctx.stroke();ctx.fillStyle='#c22';ctx.fillRect(d.x-1,d.y-15,2,2)}ctx.restore()}
// ---------- dispatch and frame hooks
const sh0=shopUI;
shopUI=function(){try{if(ui==='lfg')return lfgUI();if(ui==='herald')return heraldUI();if(ui==='mail')return mailUI();if(ui==='duel')return duelUI();if(ui==='train')return trainUI()}catch(e){try{globalThis.SAFE&&SAFE.rec('plusnexus ui',e)}catch(x){}ui=null;return}return sh0.apply(this,arguments)};
const u0=upd;upd=function(dt){u0.apply(this,arguments);try{attach();for(const d of DUMMIES)if(d.f>0)d.f-=dt;duelTick();dummyTick()}catch(e){}};
if(typeof drawWeapon==='function'){const dw0=drawWeapon;drawWeapon=function(){dw0.apply(this,arguments);try{drawDummies()}catch(e){}}}
if(typeof hud==='function'){const h0=hud;hud=function(){h0.apply(this,arguments);try{if(scene==='play'){duelHud();if(TR.on&&mode==='nexus'){ctx.setTransform(1,0,0,1,0,0);const s=Math.max(0,30-(Date.now()-TR.t0)/1000);txt('TRAINING  '+s.toFixed(0)+'s   damage '+TR.dmg+'   '+Math.round(TR.dmg/Math.max(1,30-s))+' per second',W/2,78,11,'#ffd27a','center')}}}catch(e){}}}
globalThis.PLUSNEXUS={D,TR,NEW,DUMMIES};
})();
