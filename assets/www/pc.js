// pc.js v30 (menu.js hook in onKey; pause screen now drawn by menu.js) / v29: PC controls (mouse aim, right-click ability, rebindable keys, 1-8 slots, E to loot, X / right-click to DROP items), settings menu with pause, item tooltips, drop mode for touch
(function(){
const DEF={ability:' ',potion:'h',inv:'i',loot:'e',drop:'x',online:'o'},LBL={ability:'Ability',potion:'HP potion',inv:'Inventory',loot:'Loot bag',drop:'Drop item',online:'Online'};
save.set=Object.assign({vol:70,zoom:0,shake:1,cross:1,fps:0},save.set||{});save.set.keys=Object.assign({},DEF,save.set.keys||{});
const S=()=>save.set,K=()=>save.set.keys;
let REB=null,HOV=null,dropMode=false,fpsN=0,fpsT=0,fpsV=0;
const kn=e=>e.code=='Space'?' ':(e.key&&e.key.length==1?e.key.toLowerCase():e.key);
const kl=k=>k==' '?'SPACE':k.length==1?k.toUpperCase():k.toUpperCase();
const mouseIn=(x,y,w,h)=>mouse.x>=x&&mouse.x<=x+w&&mouse.y>=y&&mouse.y<=y+h;
// ---- volume
const tone0=tone;tone=function(f0,f1,d,ty,v){const q=S().vol/100;if(q<=0)return;tone0(f0,f1,d,ty,v*q)};
// ---- hover tracking for tooltips and drop
const cell0=cell;
cell=function(x,y,w,h,it,fn,lab){cell0(x,y,w,h,it,fn,lab);if(it&&mouseIn(x,y,w,h))HOV={it,x,y,w,h}};
// ---- dropping
function dropItem(it){
 const near=dr.find(d=>d.t=='bag'&&d.drp&&Math.hypot(d.x-P.x,d.y-(P.y+8))<14&&d.items.length<6);
 if(near){near.items.push(it);near.col=bagCol(near.items);near.l=120}else dr.push({x:P.x+Math.random()*8-4,y:P.y+8,t:'bag',items:[it],col:bagCol([it]),l:120,drp:1});
 note('Dropped '+itemName(it));sfx('pickup');store()}
function dropInv(i){const it=P.inv[i];if(!it)return false;P.inv[i]=null;dropItem(it);return true}
function dropEq(s){const it=P.eq[s];if(!it)return false;P.eq[s]=null;P.hp=Math.min(P.hp,mhp());dropItem(it);return true}
function dropHover(){if(!HOV)return false;let i=P.inv.indexOf(HOV.it);if(i>=0)return dropInv(i);const s=SLOT.find(s=>P.eq[s]===HOV.it);if(s)return dropEq(s);return false}
const it0=invTap;invTap=function(i){if(dropMode&&P.inv[i]){dropInv(i);return}it0(i)};
// ---- loot with E
function lootNearby(){const nb=nearBag();if(!nb)return;let n=0;while(nb.items.length&&P.inv.indexOf(null)>=0){takeItem(nb,0);n++}if(!n)note('Pack full')}
// ---- actions
function act(a){
 if(a=='ability'){if(mode!='nexus')ability()}
 else if(a=='potion')usePot();
 else if(a=='inv')ui=ui=='inv'?null:'inv';
 else if(a=='loot')lootNearby();
 else if(a=='drop'){if(!dropHover())note('Hover an item in your inventory, then press '+kl(K().drop))}
 else if(a=='online')ui=ui=='online'?null:'online'}
function onKey(e){if(typeof document!='undefined'&&document.getElementById&&document.getElementById('nq')===document.activeElement)return;const k=kn(e);
 if(globalThis.SOCIAL&&SOCIAL.key(e,k))return;
 if(globalThis.MENUX&&MENUX.key(e,k))return;
 if(REB){e.preventDefault&&e.preventDefault();e.stopImmediatePropagation&&e.stopImmediatePropagation();if(k!='Escape'&&!/^[wasd]$/.test(k)&&!/^Arrow/.test(k)){for(const a in K())if(K()[a]==k)K()[a]=K()[REB];K()[REB]=k;store()}REB=null;return}
 if(scene!='play')return;
 if(k==' '||k=='i'||k=='h')e.stopImmediatePropagation&&e.stopImmediatePropagation();
 if(/^Arrow(Up|Down|Left|Right)$/.test(k)){const m={ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'}[k];keys[m]=1;e.preventDefault&&e.preventDefault();return}
 if(k=='Escape'){if(ui==='settings'){ui=null}else if(ui||NET.menu||NET.trade){if(NET.menu)NET.menu=0;else if(ui)ui=null}else ui='settings';return}
 if(ui==='settings')return;
 if(/^[1-8]$/.test(k)&&!e.ctrlKey){const i=+k-1;if(P.inv[i])invTap(i);e.preventDefault&&e.preventDefault();return}
 if(k=='Tab'){e.preventDefault&&e.preventDefault();return}
 for(const a in K())if(K()[a]==k){if(k==' ')e.preventDefault&&e.preventDefault();act(a);return}}
function onKeyUp(e){const k=kn(e);if(/^Arrow(Up|Down|Left|Right)$/.test(k)){const m={ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'}[k];keys[m]=0}}
addEventListener('keydown',onKey,true);addEventListener('keyup',onKeyUp,true);
addEventListener('blur',()=>{for(const k in keys)keys[k]=0;mouse.d=0});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('mousedown',e=>{if(e.button!=2)return;e.stopImmediatePropagation();e.preventDefault();if(scene!='play')return;
 if(ui=='inv'&&HOV){dropHover();return}
 if(ui)return;const a=Math.atan2(e.clientY-H/2,e.clientX-W/2);P.ax=Math.cos(a);P.ay=Math.sin(a);act('ability')},true);
// the game's generic panel fallback would draw a Quest Board under our own panels
const sh70=shopUI;shopUI=function(){if(ui=='online'||ui=='trade'||ui=='settings')return;sh70()};
// ---- frame hooks
const up70=upd;
upd=function(dt){if(S().zoom)Z=S().zoom;if(ui==='settings'&&(!globalThis.NET||NET.st!='on')){return}
 if(!S().shake)shake=0;up70(dt)};
const dr70=draw;
draw=function(){if(S().zoom)Z=S().zoom;HOV=null;dr70();if(scene=='play'){drawExtras()}
 fpsN++;const n=performance.now();if(n-fpsT>500){fpsV=Math.round(fpsN*1000/(n-fpsT));fpsN=0;fpsT=n}};
function tip(){if(!HOV||REB)return;const it=HOV.it,L=[[itemName(it),TC[it.tier]||'#fff'],['Tier '+it.tier+' '+(it.slot||''),'#aaa']];
 if(it.bon&&typeof bonStr=='function')L.push([bonStr(it),'#6f6']);if(it.set)L.push(['Boss set gear (cannot be traded)','#c8f']);
 if(typeof canUse=='function'&&!canUse(it))L.push(['Your hero cannot use this','#f66']);
 if(ui=='inv'){L.push([dropMode?'Tap to drop':'Click: equip   '+kl(K().drop)+' / right-click: drop','#889']);if(mode=='nexus')L.push(['Sells for '+it.tier*25,'#fc6'])}
 const w=Math.max(...L.map(l=>l[0].length))*6+16,h=L.length*13+8;let x=mouse.x+14,y=mouse.y+10;if(x+w>W)x=mouse.x-w-8;if(y+h>H)y=H-h-4;
 ctx.fillStyle='rgba(8,6,14,.96)';ctx.fillRect(x,y,w,h);ctx.strokeStyle=TC[it.tier]||'#a6f';ctx.strokeRect(x,y,w,h);L.forEach((l,i)=>txt(l[0],x+8,y+14+i*13,10,l[1]))}
function drawExtras(){ctx.setTransform(1,0,0,1,0,0);if(cv.style)cv.style.cursor=S().cross&&ui!='settings'?'crosshair':'default';
 if(S().fps)txt(fpsV+' FPS',W-60,H-8,9,'#8f8');
 tip()}
// ---- settings menu + drop mode button
const hud70=hud;
hud=function(){hud70();if(!P||scene!='play')return;
 if(!ui)button(90,86,50,16,'MENU',()=>{ui='settings'},'#3a2a52');
 if(ui=='inv'){const w=Math.min(W-16,540),h=Math.min(H-16,340),x=(W-w)/2,y=(H-h)/2,rx=x+10+4*60+10,by=y+h-52;
  const sel=typeof SELI!='undefined'&&SELI&&(P.inv.includes(SELI)||SLOT.some(s=>P.eq[s]===SELI));
  ctx.globalAlpha=sel?1:.4;button(rx,by,132,22,'DROP SELECTED',()=>{if(!sel)return;let i=P.inv.indexOf(SELI);if(i>=0)dropInv(i);else{const s=SLOT.find(s=>P.eq[s]===SELI);if(s)dropEq(s)}SELI=null},'#6a2a2a');ctx.globalAlpha=1;
  button(rx+140,by,128,22,dropMode?'DROP MODE: ON':'DROP MODE',()=>{dropMode=!dropMode;if(dropMode)sellMode=false},dropMode?'#8a2a2a':'#3a2a52');
  if(dropMode)txt('Tap any pack item to drop it',rx,by-6,9,'#f88')}
 else dropMode=false;
 if(ui==='settings')settingsUI()};
function row(p,x,y,label,txtv,fn,w){txt(label,x,y+13,10,'#ccc');button(x+(w||120),y,92,18,txtv,fn,'#3a2a52')}
function settingsUI(){const p=panel('SETTINGS'),x=p.x+14,rx=p.x+p.w/2+8;let y=p.y+40;const s=S();
 txt(NET&&NET.st=='on'?'Online: the game keeps running while this menu is open':'Game paused',x,y-6,9,NET&&NET.st=='on'?'#fc6':'#8cf');y+=6;
 txt('DISPLAY & SOUND',x,y+8,10,'#fd3');y+=16;
 row(p,x,y,'Volume',s.vol+'%',()=>{s.vol=(s.vol+10)%110;store()});y+=24;
 row(p,x,y,'Zoom',s.zoom?s.zoom+'x':'Auto',()=>{s.zoom=s.zoom>=6?0:(s.zoom||Math.max(1,Math.round(Math.min(W,H)/190)))+1;store()});y+=24;
 row(p,x,y,'Fullscreen',document.fullscreenElement?'ON':'OFF',()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}});y+=24;
 row(p,x,y,'Screen shake',s.shake?'ON':'OFF',()=>{s.shake=s.shake?0:1;store()});y+=24;
 row(p,x,y,'Crosshair',s.cross?'ON':'OFF',()=>{s.cross=s.cross?0:1;store()});y+=24;
 row(p,x,y,'Show FPS',s.fps?'ON':'OFF',()=>{s.fps=s.fps?0:1;store()});
 let ky=p.y+40;txt('CONTROLS  (click a key, then press the new one)',rx,ky+8,10,'#fd3');ky+=16;
 for(const a of Object.keys(DEF)){txt(LBL[a],rx,ky+13,10,'#ccc');button(rx+92,ky,92,18,REB==a?'press a key...':kl(K()[a]),()=>{REB=REB==a?null:a},REB==a?'#7a4a1a':'#3a2a52');ky+=24}
 txt('Fixed: WASD / arrows move, mouse aims, left click shoots,',rx,ky+8,9,'#889');txt('right click = ability, 1-8 = use pack slot, Esc = this menu',rx,ky+20,9,'#889');
 const by=p.y+p.h-30;button(x,by,100,22,'RESUME',()=>{ui=null},'#2a6a3a');button(x+108,by,120,22,'RESET CONTROLS',()=>{save.set.keys=Object.assign({},DEF);REB=null;store()},'#6a4a1a');button(x+236,by,100,22,NET&&NET.st=='on'?'ONLINE (ON)':'ONLINE',()=>{ui='online'},'#2a4a7a')}
globalThis.PCX={onKey,onKeyUp,dropInv,dropEq,lootNearby,act,hov:()=>HOV,setHov:h=>{HOV=h},drop:dropHover};
})();

