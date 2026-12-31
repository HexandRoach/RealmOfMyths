// Explicit portal interaction, pixel portal art, world chat and controller keyboard.
(function(){
'use strict';
const Q={open:false,controller:false,row:0,col:0,shift:false,ready:false,socket:null,log:[],bubbles:new Map(),cool:0,prev:[],repeat:0,dir:'',seen:new WeakSet()};
const grades=['Common','Uncommon','Rare','Epic','Mythic'],colors=['#ddd8cf','#73c777','#65afff','#bc80f3','#ffad50'];
const clean=s=>Array.from(String(s||'').replace(/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim()).slice(0,160).join('');
let gates=[],gateWorld=null,dirty=true,realmDrops=null,realmTime=0;
function fixedGates(){if(mode!=='nexus'&&mode!=='dungeon')return[];if(world!==gateWorld||dirty){gateWorld=world;dirty=false;gates=[];const seen=new Set();for(let i=0;i<bio.length;i++){if(bio[i]!==9||seen.has(i))continue;const todo=[i];seen.add(i);let x=0,y=0;for(let h=0;h<todo.length;h++){const j=todo[h],cx=j%GW,cy=(j/GW)|0;x+=cx*TS+8;y+=cy*TS+8;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy,k=ny*GW+nx;if(nx>=0&&nx<GW&&ny>=0&&k<bio.length&&bio[k]===9&&!seen.has(k)){seen.add(k);todo.push(k)}}}gates.push({x:x/todo.length,y:y/todo.length,gate:true})}}return gates}
function near(){if(!P||scene!=='play')return null;let found=null,best=34;for(const p of fixedGates().concat(dr.filter(d=>d.t==='dport'&&d.l>0))){const d=Math.hypot(p.x-P.x,p.y-P.y);if(d<best){let clear=true;const n=Math.max(1,Math.ceil(d/6));for(let i=1;i<=n;i++)if(!canMove(P.x+(p.x-P.x)*i/n,P.y+(p.y-P.y)*i/n,2)){clear=false;break}if(clear){best=d;found=p}}}return found}
function flush(){for(const k in keys)keys[k]=0;mouse.d=0;if(P){P.mx=P.my=P.shoot=0;P.dash=0}if(globalThis.MENUX){MENUX.GP.lx=MENUX.GP.ly=MENUX.GP.rx=MENUX.GP.ry=MENUX.GP.rt=MENUX.GP.rmag=0}}
function interact(){if(Q.open||ui||performance.now()<Q.cool)return false;const p=near();if(!p)return false;Q.cool=performance.now()+800;flush();
 if(p.gate){if(mode==='nexus')enterRealm();else exitDungeon()}
 else if(Number.isInteger(p.k)&&DUN[p.k]){PGR=Math.max(1,Math.min(5,p.g||1));enterDungeon(p.k)}else return false;
 return true}
for(const name of ['enterRealm','enterNexus','enterDungeon','exitDungeon']){
 const old=({enterRealm,enterNexus,enterDungeon,exitDungeon})[name];
 const wrapped=function(){if(name==='enterDungeon'&&mode==='realm'){realmDrops=dr.slice();realmTime=T}
  const value=old.apply(this,arguments);dirty=true;Q.cool=performance.now()+800;
  if(name==='exitDungeon'){if(mode==='realm'&&realmDrops){const elapsed=Math.max(0,T-realmTime);dr=realmDrops.filter(d=>{d.l-=elapsed;return d.l>0})}realmDrops=null}
  if(name==='enterNexus')realmDrops=null;return value};
 if(name==='enterRealm')enterRealm=wrapped;else if(name==='enterNexus')enterNexus=wrapped;else if(name==='enterDungeon')enterDungeon=wrapped;else exitDungeon=wrapped;
}
const oldDeath=bossDeath;bossDeath=function(){try{return oldDeath.apply(this,arguments)}finally{dirty=true}};
const art=new Map();
function portalArt(color,phase){const key=color+phase;if(art.has(key))return art.get(key);const c=document.createElement('canvas');c.width=36;c.height=42;const g=c.getContext('2d');
 const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 R(3,36,30,4,'#0c0914');R(5,35,26,2,'#64526d');
 for(let y=2;y<35;y++)for(let x=3;x<33;x++){const r=((x-18)/13)**2+((y-20)/17)**2;if(r<1.12&&r>.68)R(x,y,1,1,r>.95?'#16101f':((x+y)%7<2?'#766580':'#41354e'));
  else if(r<=.68){R(x,y,1,1,'#130d24');const n=(x*3+y*2+phase*5)%17;if(n<3||((x-18)**2+(y-20)**2+phase*9)%47<5)R(x,y,1,1,color)}}
 R(5,17,3,18,'#21192c');R(28,17,3,18,'#21192c');R(4,8,4,10,'#4c3b59');R(28,8,4,10,'#4c3b59');R(3,5,4,6,'#1c1425');R(29,5,4,6,'#1c1425');
 [[17,2],[5,18],[29,18],[10,7],[24,7]].forEach(([x,y])=>{R(x,y,2,3,color);R(x,y,1,1,'#fff0c8')});
 for(let i=0;i<4;i++){const x=3+(i*9+phase*3)%29,y=7+(i*13+phase*5)%27;R(x,y,1,2,color)}
 art.set(key,c);return c}
function paintPortal(p,color,label,sub){const phase=Math.floor(T*5)%4;ctx.drawImage(portalArt(color,phase),Math.round(p.x)-18,Math.round(p.y)-34);
 ctx.save();ctx.textAlign='center';ctx.font='bold 6px monospace';ctx.lineWidth=2;ctx.strokeStyle='#090610';ctx.fillStyle=color;
 ctx.strokeText(label,p.x,p.y-39);ctx.fillText(label,p.x,p.y-39);if(sub){ctx.strokeText(sub,p.x,p.y+12);ctx.fillText(sub,p.x,p.y+12)}ctx.restore()}
drawDPort=function(p){const grade=Math.max(1,Math.min(5,p.g||1));paintPortal(p,colors[grade-1],DUN[p.k]?DUN[p.k].n:'Dungeon','TIER '+grade+' '+grades[grade-1].toUpperCase())};
const drawW=drawWeapon;drawWeapon=function(){drawW();if(!P||scene!=='play')return;
 for(const p of fixedGates())if(Math.abs(p.x-P.x)<W/Z/2+40&&Math.abs(p.y-P.y)<H/Z/2+50)paintPortal(p,mode==='nexus'?'#ad8df4':'#75d9e8',mode==='nexus'?'MYTHLANDS':'RETURN PORTAL','INTERACT TO '+(mode==='nexus'?'ENTER':'LEAVE'));
 for(const [id,b] of Q.bubbles){const left=b.until-Date.now();if(left<=0){Q.bubbles.delete(id);continue}let p=null;
  if(id==='local'||(NET.me&&String(NET.me.id)===id))p=P;else p=NET.R[id];
  if(!p||Math.abs(p.x-P.x)>W/Z/2+60||Math.abs(p.y-P.y)>H/Z/2+50)continue;
  const words=b.text.split(' '),lines=[''];for(const word of words){let i=lines.length-1;if(lines[i].length+word.length>25&&lines[i]){if(lines.length===3){lines[2]=lines[2].slice(0,22)+'...';break}lines.push(word)}else lines[i]+=(lines[i]?' ':'')+word}
  ctx.save();ctx.globalAlpha=Math.min(1,left/700);ctx.font='7px monospace';ctx.textAlign='center';
  const width=Math.min(190,Math.max(...lines.map(s=>ctx.measureText(s).width))+10),height=lines.length*9+8,x=Math.round(p.x-width/2),y=Math.round(p.y-40-height);
  ctx.fillStyle='#efe8d5';ctx.fillRect(x,y,width,height);ctx.fillStyle='#18121f';ctx.fillRect(p.x-2,y+height,4,3);lines.forEach((s,i)=>ctx.fillText(s.slice(0,26),p.x,y+11+i*9));ctx.restore()
 }};
const oldHud=hud;hud=function(){oldHud();if(!P||scene!=='play'||ui)return;const p=near();if(!p)return;
 const pad=globalThis.INPM&&INPM.v==='pad',label=p.gate?(mode==='nexus'?'Enter Mythlands':'Leave dungeon'):'Enter '+(DUN[p.k]?DUN[p.k].n:'dungeon');
 const w=Math.min(W-20,Math.max(240,label.length*7+55)),x=(W-w)/2,y=H-98;button(x,y,w,26,(pad?'A':MENUX.PC?'E':'TAP')+'  '+label,interact,'#30243e')};
const oldShop=shopUI;shopUI=function(){if(ui==='worldchat')return;return oldShop.apply(this,arguments)};
const style=document.createElement('style');style.textContent=`#rom-chat[hidden],#rom-chat-dialog[hidden],#rom-chat-keys[hidden]{display:none!important}#rom-chat{position:fixed;left:8px;bottom:104px;width:min(360px,68vw);z-index:5;font:12px monospace;color:#eee;pointer-events:none;text-shadow:1px 1px #000}#rom-chat-log{max-height:52px;overflow:auto;background:#110d1b99;padding:3px 6px;border-radius:8px;margin-bottom:5px;width:fit-content;max-width:100%;font-size:11px;line-height:1.25;pointer-events:auto;overflow-wrap:anywhere;scrollbar-width:none}#rom-chat-log::-webkit-scrollbar{display:none}#rom-chat-log:empty{display:none}#rom-chat.open #rom-chat-log{max-height:96px}#rom-chat-log div{margin:2px 0}#rom-chat-toggle{pointer-events:auto;position:relative;width:44px;height:40px;padding:0;margin:0;background:#3a2a52;border:2px solid #b08ad8;border-radius:50% 50% 50% 10px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px #0008}#rom-chat-toggle svg{width:24px;height:24px}#rom-chat-badge{position:absolute;top:-6px;right:-6px;min-width:17px;height:17px;border-radius:9px;background:#e8453c;color:#fff;font:bold 10px/17px monospace;text-align:center;padding:0 3px;box-sizing:border-box}#rom-chat-badge[hidden]{display:none}#rom-chat-dialog{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(540px,94vw);max-height:90vh;overflow:auto;background:#16101ff5;border:2px solid #aa85d3;color:#eee;padding:10px;box-sizing:border-box;z-index:30;font:14px monospace}#rom-chat-input{box-sizing:border-box;width:100%;font:16px monospace;color:#fff;background:#090710;border:1px solid #9473b0;padding:9px}#rom-chat-keys{display:flex;flex-direction:column;gap:4px;margin-top:8px}#rom-chat-keys div{display:flex;gap:3px;justify-content:center}#rom-chat-dialog button{font:13px monospace;background:#382b46;border:1px solid #756084;color:#fff;padding:7px 2px;min-width:0;box-sizing:border-box;flex:1}#rom-chat-dialog button.selected{background:#74532b;outline:2px solid #ffdc72}#rom-chat-log,#rom-chat-toggle{transition:opacity 1.4s ease}#rom-chat.idle #rom-chat-log{opacity:0;pointer-events:none}#rom-chat.idle #rom-chat-toggle{opacity:.6}#rom-chat-help{font-size:11px;color:#c7bacf;margin:6px 0}`;document.head.appendChild(style);
const root=document.createElement('div');root.id='rom-chat';root.hidden=true;root.hidden=true;const log=document.createElement('div');log.id='rom-chat-log';root.appendChild(log);
const toggle=document.createElement('button');toggle.id='rom-chat-toggle';toggle.title='Chat (Enter)';toggle.setAttribute('aria-label','Open chat');toggle.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#ffe1a0" stroke="#fff" stroke-width="1"/><circle cx="8" cy="10.5" r="1.4" fill="#3a2a52"/><circle cx="12" cy="10.5" r="1.4" fill="#3a2a52"/><circle cx="16" cy="10.5" r="1.4" fill="#3a2a52"/></svg><span id="rom-chat-badge" hidden></span>';toggle.onclick=()=>Q.open?closeChat():openChat(false);root.appendChild(toggle);document.body.appendChild(root);
const dialog=document.createElement('div');dialog.id='rom-chat-dialog';dialog.hidden=true;dialog.setAttribute('role','dialog');dialog.setAttribute('aria-label','World chat');
const title=document.createElement('div');title.textContent='WORLD CHAT';dialog.appendChild(title);
const input=document.createElement('input');input.id='rom-chat-input';input.maxLength=160;input.autocomplete='off';input.setAttribute('aria-label','Chat message');dialog.appendChild(input);
const help=document.createElement('div');help.id='rom-chat-help';dialog.appendChild(help);
const keysBox=document.createElement('div');keysBox.id='rom-chat-keys';dialog.appendChild(keysBox);
document.body.appendChild(dialog);input.setAttribute('enterkeyhint','send');
const rows=['1234567890'.split(''),'qwertyuiop'.split(''),'asdfghjkl'.split(''),'zxcvbnm.,!?'.split(''),['SHIFT','SPACE','BACK','SEND','CLOSE']];let keyButtons=[];
function renderKeyboard(){keysBox.replaceChildren();keyButtons=[];rows.forEach((row,r)=>{const line=document.createElement('div');keyButtons[r]=[];row.forEach((key,c)=>{const button=document.createElement('button');button.textContent=key.length===1&&Q.shift?key.toUpperCase():key;button.className=r===Q.row&&c===Q.col?'selected':'';button.onclick=()=>{Q.row=r;Q.col=c;typeKey(key)};line.appendChild(button);keyButtons[r][c]=button});keysBox.appendChild(line)})}
function selectKey(){Q.col=Math.max(0,Math.min(rows[Q.row].length-1,Q.col));keyButtons.flat().forEach(b=>b.classList.remove('selected'));const b=keyButtons[Q.row]&&keyButtons[Q.row][Q.col];if(b)b.classList.add('selected')}
function typeKey(k){if(k==='CLOSE')return closeChat();if(k==='SEND')return sendChat();if(k==='SHIFT'){Q.shift=!Q.shift;renderKeyboard();return}if(k==='BACK')input.value=Array.from(input.value).slice(0,-1).join('');else input.value=Array.from(input.value+(k==='SPACE'?' ':Q.shift?k.toUpperCase():k)).slice(0,160).join('');selectKey()}
function statusText(){return NET.st==='on'?(Q.ready?'Online world chat':'Waiting for chat-capable server...'):'Offline: messages are visible only to you'}
function openChat(controller){wake();if(scene!=='play'||!P||(ui&&ui!=='worldchat'))return false;Q.open=true;Q.unread=0;root.classList.add('open');{const bd=document.getElementById('rom-chat-badge');if(bd)bd.hidden=true}Q.controller=controller;Q.row=Q.col=0;Q.shift=false;ui='worldchat';dialog.hidden=false;input.readOnly=controller;input.inputMode=controller?'none':'text';input.value='';input.placeholder=statusText();help.textContent=controller?'D-pad / stick: select | A: type | X: erase | Y: space | RB: send | B: cancel':statusText()+' | Enter: send | Esc: cancel';keysBox.hidden=!controller;renderKeyboard();flush();if(!controller)input.focus();return true}
function closeChat(){Q.open=false;root.classList.remove('open');wake();dialog.hidden=true;if(ui==='worldchat')ui=null;input.blur();Q.cool=performance.now()+300;flush()}
let idleTimer=0;
function wake(){if(!root)return;root.classList.remove('idle');clearTimeout(idleTimer);idleTimer=setTimeout(()=>{if(!Q.open)root.classList.add('idle')},((save.set&&save.set.chatfade!=null?save.set.chatfade:9)*1000)||2147000000)}
function line(text,system){const p=document.createElement('div');p.textContent=text;if(system)p.style.color='#f5cb77';log.appendChild(p);while(log.children.length>100)log.firstElementChild.remove();log.scrollTop=log.scrollHeight;if(!Q.open&&!system){Q.unread=(Q.unread||0)+1;const bd=document.getElementById('rom-chat-badge');if(bd){bd.textContent=Q.unread>9?'9+':String(Q.unread);bd.hidden=false}}Q.log.push(text);if(Q.log.length>100)Q.log.shift();wake()}
function receive(m){if(m.t==='socialReady'){Q.ready=m.v===1;return}if(m.t==='chaterror'){line(clean(m.text),true);return}
 if(m.t==='chat'){const text=clean(m.text),name=String(m.n||'Player').slice(0,24);if(!text||save.net.blocked.some(n=>n.toLowerCase()===name.toLowerCase()))return;line(name+': '+text,false);Q.bubbles.set(String(m.id),{text,until:Date.now()+6500});while(Q.bubbles.size>100)Q.bubbles.delete(Q.bubbles.keys().next().value)}
 if(m.t==='dungeon'){const grade=Math.max(1,Math.min(5,m.g|0));line('DUNGEON: '+clean(m.name)+' - Tier '+grade+' '+grades[grade-1]+' (opened by '+clean(m.n)+')',true)}}
function sendChat(){const text=clean(input.value);if(!text)return false;
 if(NET.st==='on'){if(!Q.ready){line('Chat requires the updated multiplayer server. Update/restart the server and reconnect.',true);return false}NET.ws.send(JSON.stringify({t:'chat',text}))}
 else{line((save.net.name||'You')+' [offline]: '+text,false);Q.bubbles.set('local',{text,until:Date.now()+6500})}closeChat();return true}
function realmAddress(){let h=0;for(let i=0;i<R.bio.length;i+=997)h=(h*31+R.bio[i])|0;return 'realm:'+(h>>>0).toString(36)+'.'+(globalThis.RINST||1)}
function announce(p,grade){NET.ws.send(JSON.stringify({t:'pos',a:realmAddress(),x:P.x,y:P.y,f:P.face<0?-1:1,h:P.c.id,L:P.L,hp:P.hp/mhp()}));NET.ws.send(JSON.stringify({t:'dungeon',k:p.k,g:grade}))}
function attach(){const w=NET.ws;if(Q.socket===w)return;Q.socket=w;Q.ready=false;Q.bubbles.clear();if(!w)return;
 const hello=()=>{if(w.readyState===1)w.send(JSON.stringify({t:'socialHello'}))};w.addEventListener('open',hello);
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;try{const m=JSON.parse(ev.data);if(m.t==='hi')hello();if(['socialReady','chaterror','chat','dungeon'].includes(m.t))receive(m)}catch(e){}});hello()}
function key(e,k){if(Q.open){e.stopImmediatePropagation();if(k==='Escape'){e.preventDefault();closeChat()}else if(k==='Enter'&&!e.isComposing){e.preventDefault();sendChat()}return true}
 if(scene==='play'&&!ui&&document.activeElement===document.body){if(k==='Enter'&&!e.repeat){e.preventDefault();e.stopImmediatePropagation();openChat(false);return true}if(k==='e'&&near()){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)interact();return true}}return false}
addEventListener('keyup',e=>{if(Q.open){for(const k in keys)keys[k]=0;e.stopImmediatePropagation()}},true);
function pad(p,now){const b=i=>!!(p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.5)),down=i=>b(i)&&!Q.prev[i];let used=false;
 if(scene==='play'&&ui==='inv'&&globalThis.PACKUI&&PACKUI.pad)PACKUI.pad(b,down);
 if(scene==='play'&&Q.open){used=true;if(down(1)||down(8))closeChat();else if(down(5))sendChat();else if(down(2))typeKey('BACK');else if(down(3))typeKey('SPACE');else if(down(4))typeKey('SHIFT');else if(down(0))typeKey(rows[Q.row][Q.col]);
  const ax=p.axes[0]||0,ay=p.axes[1]||0,d=b(12)?'u':b(13)?'d':b(14)?'l':b(15)?'r':Math.abs(ax)>.6||Math.abs(ay)>.6?(Math.abs(ax)>Math.abs(ay)?ax>0?'r':'l':ay>0?'d':'u'):'';
  if(d&&(d!==Q.dir||now>Q.repeat)){if(d==='u')Q.row=(Q.row+rows.length-1)%rows.length;if(d==='d')Q.row=(Q.row+1)%rows.length;if(d==='l')Q.col=(Q.col+rows[Q.row].length-1)%rows[Q.row].length;if(d==='r')Q.col=(Q.col+1)%rows[Q.row].length;selectKey();Q.repeat=now+(d!==Q.dir?300:110)}Q.dir=d;
 }else if(scene==='play'&&!ui){if(down(8)){openChat(true);used=true}else if(near()&&b(0)){if(down(0))interact();used=true}else if(now<Q.cool)used=true}
 Q.prev=p.buttons.map((_,i)=>b(i));return used}
const oldUpdate=upd;upd=function(dt){attach();if(Q.open){if(scene!=='play')closeChat();else{ui='worldchat';flush()}}oldUpdate(dt);
 root.hidden=scene!=='play';if(Q.open&&ui!=='worldchat')closeChat();if(mode==='realm')for(const p of dr)if(p.t==='dport'&&!Q.seen.has(p)){Q.seen.add(p);const grade=Math.max(1,Math.min(5,p.g||1));if(NET.st==='on'&&Q.ready)announce(p,grade);else line('DUNGEON: '+(DUN[p.k]?DUN[p.k].n:'Dungeon')+' - Tier '+grade+' '+grades[grade-1]+(NET.st==='on'?' [server chat unavailable]':' [offline]'),true)}};
for(const name of ['useMana','usePot','ability']){const old=({useMana,usePot,ability})[name],f=function(){if(!Q.open)return old.apply(this,arguments)};if(name==='useMana')useMana=f;else if(name==='usePot')usePot=f;else ability=f}
const oldMenu=menu;menu=function(){root.hidden=true;if(Q.open)closeChat();return oldMenu.apply(this,arguments)};
const oldDraw=draw;draw=function(){if(scene!=='play'&&Q.open)closeChat();root.hidden=scene!=='play';return oldDraw.apply(this,arguments)};
const oldDeco=drawDeco;drawDeco=function(o){if(o&&o.dc==='portal')return;return oldDeco.apply(this,arguments)};
const oldNote=note;note=function(){wake();return oldNote.apply(this,arguments)};
const oldTile=drawTile;drawTile=function(tx,ty,i,list){if(bio[i]===9){bio[i]=7;try{return oldTile.call(this,tx,ty,i,list)}finally{bio[i]=9}}return oldTile.call(this,tx,ty,i,list)};
wake();
globalThis.SOCIAL={near,interact,open:openChat,close:closeChat,send:sendChat,key,pad,receive,state:Q,get chatOpen(){return Q.open}};
})();
