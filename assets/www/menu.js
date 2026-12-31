// menu.js v30: title menu, pause menu, options (UI size, zoom, controller), keyboard + mouse navigation (PC), gamepad support, phone layout fixes, loot tier caps, calm terrain
(function(){
const S=()=>save.set;
save.set=Object.assign({ui:1,pad:1,dz:20,calm:1,mwheel:1},save.set||{});
const PC=!(('ontouchstart' in window||navigator.maxTouchPoints>0)&&matchMedia('(pointer:coarse)').matches);
const NOOP=()=>{};
let TITLE=true;
const MN={open:null,page:'pause',cap:null,conf:null};
const NAV={on:false,fx:0,fy:0};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// ---------- UI scale + zoom
const UIOPT=[.8,1,1.25,1.5,1.75,2];
const uiOK=u=>innerHeight/u>=250&&innerWidth/u>=480;
const autoZ=()=>Math.max(1,Math.round(Math.min(innerWidth,innerHeight)/230/(S().ui||1)));
function rs2(){const u=S().ui||1;W=cv.width=Math.max(300,Math.floor(innerWidth/u));H=cv.height=Math.max(200,Math.floor(innerHeight/u));cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';ctx.imageSmoothingEnabled=false;Z=S().zoom||autoZ()}
addEventListener('resize',rs2);
if(typeof MouseEvent!='undefined')for(const P_ of [MouseEvent.prototype].concat(typeof Touch!='undefined'?[Touch.prototype]:[]))for(const k of['clientX','clientY']){const d=Object.getOwnPropertyDescriptor(P_,k);if(d&&d.get)Object.defineProperty(P_,k,{configurable:true,enumerable:true,get(){const v=d.get.call(this);return this.target===cv?v/(S().ui||1):v}})}
if(!uiOK(S().ui))S().ui=1;
rs2();
function setUI(v){const o=S().ui||1;S().ui=v;if(S().zoom)S().zoom=clamp(Math.round(S().zoom*o/v),1,8);rs2();store()}
function setZoom(z){z=clamp(z,1,8);S().zoom=z;Z=z;store()}
const zoomBy=d=>setZoom((S().zoom||Z)+d);
cv.addEventListener('wheel',e=>{if(!PC||scene!='play'||ui||!S().mwheel)return;e.preventDefault();zoomBy(e.deltaY<0?1:-1)},{passive:false});
function toggleFS(){try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}}
// ---------- calm terrain (no waving foam, grass or shore shimmer)
let CALM=0;const sin0=Math.sin;Math.sin=function(v){return CALM?0:sin0(v)};
const dt0=drawTile;drawTile=function(){CALM=S().calm?1:0;try{return dt0.apply(this,arguments)}finally{CALM=0}};
// ---------- loot tier caps
const CAPR=[2,3,5,6,8],CAPD={1:4,2:6,3:8,9:8};
function tierCap(x,y){if(mode=='dungeon'){const z=(DG&&DG.d&&DG.d.z)||1;let c=CAPD[z]||8;if(DG&&DG.g>=3)c=Math.min(8,c+1);return c}if(mode=='realm')return CAPR[z5(x,y)]||8;return 8}
const mk0=mkBag;mkBag=function(x,y,base,n){const b=mk0(x,y,base,n),c=tierCap(x,y);let cut=0;for(const it of b.items)if(it.tier>c){it.tier=c;cut=1;if(it.bon&&typeof rollBon=='function')it.bon=rollBon(it.tier)||undefined}if(cut)b.col=bagCol(b.items);return b};
// ---------- text helpers, phone layout fixes
let HUDPH=0,FIT=null,PSH=0;
const meas=(s,sz)=>{ctx.font='bold '+sz+'px monospace';return ctx.measureText(s).width};
const ell=(s,av,sz)=>{if(meas(s,sz)<=av)return s;while(s.length>1&&meas(s+'..',sz)>av)s=s.slice(0,-1);return s+'..'};
const txt0=txt;
txt=function(s,x,y,sz,col,al){s=String(s);const t=ctx.getTransform();
 if(t.a===1&&t.d===1&&t.b===0&&t.c===0&&t.e===0&&t.f===0){
  if(HUDPH){if(PSH&&x===10&&y>=116&&!/^Kills /.test(s))y+=PSH;
   if(/^(ATT|DEF|SPD|VIT|DEX|WIS|LIF|MAN) \d/.test(s)&&(y===90||y===103))y+=12;
   else if(/^Kills /.test(s)&&y===116)y=128;
   else if(/\(banked at death\)$/.test(s)&&y===72)y=89;
   else if(/ tiles$/.test(s)&&y<150&&x>W-210)y=156;
   else if(s==='PARTY'&&x===10&&y===116){PSH=40;y+=PSH}}
  if(FIT){const k=FIT.find(c=>x>=c.x-1&&x<=c.x+c.w+1&&y>c.y&&y<=c.y+c.h+2);
   if(k){const h=k.c,lock=!save.un.includes(h.id);if(lock&&(s===h.wn||s===h.ab.n))return;
    const right=al==='right',av=right?x-(k.x+6):k.x+k.w-4-x;
    if(lock&&!right&&/ Lv\d/.test(s)){const L=[''];for(const p of s.split(', ')){const c=L[L.length-1],q=c?c+', '+p:p;if(!c||meas(q,sz)<=av)L[L.length-1]=q;else L.push(p)}L.slice(0,2).forEach((l,i)=>txt0(ell(l,av,sz),x,y+i*11,sz,col,al));return}
    let w=meas(s,sz);if(w>av&&av>20){const z2=Math.max(7,Math.floor(sz*av/w));if(z2<sz){sz=z2;w=meas(s,sz)}if(w>av)s=ell(s,av,sz)}}}
  else{const w=meas(s,sz);
   if(al==='center'){if(x-w/2<2)x=2+w/2;else if(x+w/2>W-2)x=W-2-w/2}
   else if(al==='right'){if(x-w<2&&x>2)x=2+w}
   else if(x+w>W-2&&x>2)x=Math.max(2,W-2-w)}}
 txt0(s,x,y,sz,col,al)};
const fr0=ctx.fillRect;ctx.fillRect=function(x,y,w,h){if(HUDPH&&PSH&&(x===86||x===87)&&h<=6&&w<=40)y+=PSH;return fr0.call(this,x,y,w,h)};
const btn1=button;button=function(x,y,w,h,label,fn,col,tc){if(HUDPH&&y===86&&(/^ONLINE/.test(label)||label==='MENU'))y=134;return btn1(x,y,w,h,label,fn,col,tc)};
// ---------- generic widgets
function blocker(x,y,w,h){btns.push({x,y,w,h,fn:NOOP})}
function mpanel(title,w0,h0){const w=Math.min(W-12,w0),h=Math.min(H-12,h0),x=Math.round((W-w)/2),y=Math.round((H-h)/2);
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(0,0,0,.62)';ctx.fillRect(0,0,W,H);blocker(0,0,W,H);
 ctx.fillStyle='rgba(14,10,24,.97)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#a6f';ctx.strokeRect(x+.5,y+.5,w-1,h-1);blocker(x,y,w,h);
 txt(title,x+w/2,y+22,16,'#fd3','center');return{x,y,w,h}}
function orow(x,y,w,label,val,dec,inc,onval){txt(label,x,y+13,11,'#ddd');const bx=x+w-150;button(bx,y,26,18,'<',dec,'#3a2a52');txt(val,bx+75,y+13,11,'#fff','center');if(onval)btn(bx+28,y,94,18,onval);button(bx+124,y,26,18,'>',inc,'#3a2a52')}
const onoff=v=>v?'ON':'OFF';
// ---------- pages
const PL={ability:'Ability',potion:'HP potion',inv:'Inventory',loot:'Loot bag',drop:'Drop item',online:'Online'};
const kl=k=>k==' '?'SPACE':String(k).toUpperCase();
function back(){if(MN.conf){MN.conf=null;return}
 if(scene==='menu'){MN.open=null;return}
 if(MN.page!=='pause')MN.page='pause'}
function pausePage(){const items=[['RESUME',()=>{ui=null},'#2a6a3a'],['OPTIONS',()=>{MN.page='opts'}],[PC?'KEYBOARD & MOUSE':'TOUCH CONTROLS',()=>{MN.page='keys'}],['CONTROLLER',()=>{MN.page='pad'}],['HOW TO PLAY',()=>{MN.page='help'}],['ONLINE',()=>{ui='online'}]];
 if(mode!=='nexus')items.push(['RETURN TO NEXUS',()=>{MN.conf={t:'Return to the Nexus?',s:'You keep your gear. The realm stays as it is.',y:()=>{ui=null;enterNexus()}}},'#2a2a5a']);
 if(globalThis.LEAVE)for(const q of LEAVE.items(MN))items.push(q);items.push(['RETIRE HERO',()=>{MN.conf={t:'Retire this hero?',s:'Your items are lost and your fame is banked, like dying.',y:()=>{ui=null;if(mode==='nexus')die();else P.hp=0}}},'#6a2a2a']);
 const two=H<420,bw=two?170:220,bh=26,gap=6,rows=two?Math.ceil(items.length/2):items.length;
 const p=mpanel('PAUSED',two?bw*2+40:bw+60,rows*(bh+gap)+78);
 txt(NET&&NET.st==='on'?'Online: the game keeps running':'Game paused',p.x+p.w/2,p.y+38,10,NET&&NET.st==='on'?'#fc6':'#8cf','center');
 items.forEach((q,i)=>{const c=two?i%2:0,r=two?(i/2|0):i,x=p.x+(two?20+c*(bw+0):(p.w-bw)/2)+(two?0:0),y=p.y+50+r*(bh+gap);button(two?p.x+20+c*(bw+0):x,y,bw-(two?4:0),bh,q[0],q[1],q[2]||'#3a2a52')})}
function optsPage(){const U=UIOPT.filter(uiOK),ui_=S().ui||1,ci=Math.max(0,U.indexOf(ui_));
 const R=[['UI size',Math.round(ui_*100)+'%',()=>setUI(U[Math.max(0,ci-1)]),()=>setUI(U[Math.min(U.length-1,ci+1)])],
 ['Zoom',S().zoom?S().zoom+'x':'Auto '+autoZ()+'x',()=>zoomBy(-1),()=>zoomBy(1),()=>{S().zoom=0;rs2();store()}],
 ['Volume',S().vol+'%',()=>{S().vol=clamp(S().vol-10,0,100);store()},()=>{S().vol=clamp(S().vol+10,0,100);store()}],
 ['Screen shake',onoff(S().shake),()=>{S().shake=S().shake?0:1;store()},()=>{S().shake=S().shake?0:1;store()}],
 ['Calm terrain',onoff(S().calm),()=>{S().calm=S().calm?0:1;store()},()=>{S().calm=S().calm?0:1;store()}],
 ['Show FPS',onoff(S().fps),()=>{S().fps=S().fps?0:1;store()},()=>{S().fps=S().fps?0:1;store()}],
 ['Controller',onoff(S().pad),()=>{S().pad=S().pad?0:1;store()},()=>{S().pad=S().pad?0:1;store()}],
 ['Stick deadzone',S().dz+'%',()=>{S().dz=clamp(S().dz-5,5,45);store()},()=>{S().dz=clamp(S().dz+5,5,45);store()}]];
 if(PC){R.splice(3,0,['Mouse-wheel zoom',onoff(S().mwheel),()=>{S().mwheel=S().mwheel?0:1;store()},()=>{S().mwheel=S().mwheel?0:1;store()}],['Crosshair',onoff(S().cross),()=>{S().cross=S().cross?0:1;store()},()=>{S().cross=S().cross?0:1;store()}]);R.push(['Fullscreen',onoff(!!document.fullscreenElement),toggleFS,toggleFS])}
 if(globalThis.OPTX)OPTX.rows(R);
 const cols=(H<430||W>=760)?2:1,per=Math.ceil(R.length/cols),rh=R.length>14?22:24,pw=cols==2?Math.min(W-12,660):380,ph=Math.min(H-12,per*rh+96);
 const p=mpanel('OPTIONS',pw,ph),cw=(p.w-24)/cols;
 R.forEach((r,i)=>{const c=(i/per)|0,j=i%per;orow(p.x+12+c*cw+(c?8:0),p.y+40+j*rh,cw-(c?8:0)-(cols==2?8:0),r[0],r[1],r[2],r[3],r[4])});
 button(p.x+12,p.y+p.h-32,90,22,'BACK',()=>back(),'#3a2a52');
 txt('Zoom value = tap to reset to Auto',p.x+p.w-12,p.y+p.h-16,9,'#889','right')}
function keysPage(){const p=mpanel(PC?'KEYBOARD & MOUSE':'TOUCH CONTROLS',PC?460:420,PC?330:250);let y=p.y+40;
 if(PC){txt('Click a key, then press the new one.',p.x+14,y,10,'#fd3');y+=8;
  for(const a of Object.keys(PL)){txt(PL[a],p.x+16,y+22,11,'#ddd');button(p.x+150,y+8,110,18,MN.cap===a?'press a key...':kl(S().keys[a]),()=>{MN.cap=MN.cap===a?null:a},MN.cap===a?'#7a4a1a':'#3a2a52');y+=24}
  const L=['WASD / arrows move  -  mouse aims, left click shoots','Right click = ability  -  1-8 use pack slot  -  Esc pause','Mouse wheel or - / = zooms  -  Enter and arrows work in menus'];
  L.forEach((l,i)=>txt(l,p.x+14,p.y+p.h-70+i*12,9,'#889'));
  button(p.x+p.w-136,p.y+50,120,22,'RESET KEYS',()=>{S().keys=Object.assign({},{ability:' ',potion:'h',inv:'i',loot:'e',drop:'x',online:'o'});store()},'#6a4a1a')}
 else{['Left half: drag to move','Right half: drag to aim and shoot','Round button: use your ability','HP circle: drink a potion','BAG button: open your pack','Pause: tap MENU at the top left'].forEach((l,i)=>txt(l,p.x+16,y+14+i*18,11,'#ddd'))}
 button(p.x+12,p.y+p.h-32,90,22,'BACK',()=>back(),'#3a2a52')}
function padPage(){const p=mpanel('CONTROLLER',440,300);const on=GP.pad;
 txt(on?'Connected: '+String(on.id).slice(0,40):'No controller found. Press any button on it.',p.x+14,p.y+40,10,on?'#8f8':'#fc6');
 const L=['Left stick: move','Right stick: aim and shoot (RT also shoots)','A: interact / ability   LT: ability   X: HP potion','Y: inventory       RB: loot nearby bag','D-pad up / down: zoom   Back: chat','Start: pause menu','In menus: D-pad / stick moves, A selects, B goes back'];
 L.forEach((l,i)=>txt(l,p.x+16,p.y+66+i*18,11,'#ddd'));
 orow(p.x+16,p.y+p.h-62,p.w-32,'Controller',onoff(S().pad),()=>{S().pad=S().pad?0:1;store()},()=>{S().pad=S().pad?0:1;store()});
 button(p.x+12,p.y+p.h-32,90,22,'BACK',()=>back(),'#3a2a52')}
function helpPage(){const p=mpanel('HOW TO PLAY',480,300);
 ['Pick a hero, enter the Nexus, then interact with the glowing portal.','Fight monsters, pick up loot bags, and grow stronger.','Higher tier gear only drops in tougher zones and dungeons.','Heroes cover each other: bring friends online.','If you die, your gear is lost but your fame is banked.','Fame unlocks new heroes. Gold buys potions and gear.','Press MENU / Esc / Start any time to pause.'].forEach((l,i)=>txt(l,p.x+16,p.y+44+i*20,11,'#ddd'));
 button(p.x+12,p.y+p.h-32,90,22,'BACK',()=>back(),'#3a2a52')}
function confPage(){const c=MN.conf,p=mpanel(c.t,360,150);txt(c.s,p.x+p.w/2,p.y+60,10,'#ccc','center');
 button(p.x+30,p.y+p.h-46,120,28,'YES',()=>{const f=c.y;MN.conf=null;f()},'#6a2a2a');button(p.x+p.w-150,p.y+p.h-46,120,28,'NO',()=>{MN.conf=null},'#3a2a52')}
function pages(){if(MN.conf)return confPage();({pause:pausePage,opts:optsPage,keys:keysPage,pad:padPage,help:helpPage})[MN.page]();}
// ---------- title screen + hero select extras
function titleUI(){ctx.setTransform(1,0,0,1,0,0);const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b0818');g.addColorStop(1,'#2a1740');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 const t=Date.now()/1000;for(let i=0;i<70;i++){const x=(i*137.5)%W,y=(i*71.3)%(H*.75),a=.35+.35*sin0(t*1.5+i);ctx.fillStyle='rgba(255,240,200,'+a.toFixed(2)+')';ctx.fillRect(x|0,y|0,i%5?1:2,i%5?1:2)}
 const ts=clamp(Math.floor(W/17),22,46),ty=Math.max(40,Math.round(H*.2));
 txt('REALM OF MYTHS',W/2,ty,ts,'#fd3','center');txt('Fame, myths and a world that fights back',W/2,ty+18,11,'#cbf','center');
 const items=[['PLAY OFFLINE',()=>{TITLE=false;MN.open=null;NAV.on=false},'#2a6a3a'],['PLAY ONLINE',()=>{TITLE=false;MN.open=null;NAV.on=false;if(globalThis.ONLINE)ONLINE.want()},'#2a4a8a'],['OPTIONS',()=>{MN.open='t';MN.page='opts';MN.from='title'}],[PC?'KEYBOARD & MOUSE':'TOUCH CONTROLS',()=>{MN.open='t';MN.page='keys';MN.from='title'}],['CONTROLLER',()=>{MN.open='t';MN.page='pad';MN.from='title'}],['HOW TO PLAY',()=>{MN.open='t';MN.page='help';MN.from='title'}]];
 if(PC)items.push(['FULLSCREEN',toggleFS]);if(globalThis.LEAVE){if(LEAVE.canQuit())items.push(['QUIT GAME',LEAVE.quit,'#6a2a2a']);if(LEAVE.has())items.unshift(['CONTINUE RUN',LEAVE.resume,'#2a6a3a'])}
 const bw=Math.min(220,W-40),bh=Math.min(30,Math.floor((H-ty-60)/Math.ceil(items.length/(H<360?2:1))-6)),two=H<360;
 const x0=two?W/2-bw-4:(W-bw)/2,y0=ty+34;
 items.forEach((q,i)=>{const c=two?i%2:0,r=two?(i/2|0):i;button(x0+c*(bw+8),y0+r*(bh+6),bw,bh,q[0],q[1],q[2]||'#3a2a52')});
 if(H>=330){const un=CL.filter(c=>save.un.includes(c.id)).slice(0,8);un.forEach((c,i)=>{try{spr(c.id,W/2+(i-(un.length-1)/2)*44,H-26,3,0,sin0(t*2+i)>0?-1:0)}catch(e){}})}
 txt('Fame '+save.fame+'   Gold '+save.gold,W-10,H-8,10,'#887','right');txt('v30',10,H-8,10,'#665')}
function heroExtras(){ctx.setTransform(1,0,0,1,0,0);button(8,8,88,22,'MAIN MENU',()=>{TITLE=true;MN.open=null},'#3a2a52');button(W-96,8,88,22,'OPTIONS',()=>{MN.open='t';MN.page='opts';MN.from='hero'},'#3a2a52')}
const menu0=menu;menu=function(){
 if(TITLE){btns.length=0;titleUI()}else{FIT=cards();try{menu0()}finally{FIT=null}heroExtras()}
 if(MN.open)pages();
 drawFocus()};
// ---------- pause overlay in play
const hud0=hud;hud=function(){const st=ui==='settings'&&scene==='play';if(st)ui=null;HUDPH=1;PSH=0;try{hud0()}finally{HUDPH=0;PSH=0}
 if(st){ui='settings';if(!MN.act){MN.act=1;MN.page='pause';MN.conf=null}pages()}else MN.act=0};
const dr0=draw;draw=function(){dr0();drawFocus()};
// ---------- focus navigation
const navBtns=()=>{let s=0;btns.forEach((b,i)=>{if(b.fn===NOOP&&b.w*b.h>=W*H*.9)s=i});return btns.slice(s).filter(b=>b.fn!==NOOP&&b.w>=8&&b.h>=8&&b.w*b.h<W*H*.3&&b.x<W&&b.y<H&&b.x+b.w>0&&b.y+b.h>0)};
const ctr=b=>[b.x+b.w/2,b.y+b.h/2];
function curBtn(L){let best=null,bd=1e9;for(const b of L){const[cx,cy]=ctr(b);let d=Math.hypot(cx-NAV.fx,cy-NAV.fy);if(NAV.fx>=b.x&&NAV.fx<=b.x+b.w&&NAV.fy>=b.y&&NAV.fy<=b.y+b.h)d-=1e4;if(d<bd){bd=d;best=b}}return best}
function navMove(dx,dy){const L=navBtns();if(!L.length)return;let cur=NAV.init?curBtn(L):null;
 if(!cur){const srt=L.slice().sort((a,b)=>a.y-b.y||a.x-b.x),pref=(scene==='menu'&&!TITLE&&!MN.open&&srt.find(b=>b.w>90&&b.h>60))||srt[0];cur=pref;NAV.init=1;const[cx,cy]=ctr(cur);NAV.fx=cx;NAV.fy=cy;return}
 const[cx,cy]=ctr(cur);let best=null,bs=1e9;
 for(const b of L){if(b===cur)continue;const[bx,by]=ctr(b),vx=bx-cx,vy=by-cy,al=vx*dx+vy*dy,pe=Math.abs(vx*dy-vy*dx);if(al<=2)continue;const s=al+pe*2.2;if(s<bs){bs=s;best=b}}
 if(best){let[bx,by]=ctr(best);if(scene==='menu'&&!TITLE&&!MN.open){const d=best.y<64?best.y-64:best.y+best.h>H?best.y+best.h-H+8:0;if(d){const y0=cards()[0].y;cv.dispatchEvent(new WheelEvent('wheel',{deltaY:d}));by+=cards()[0].y-y0}}NAV.fx=bx;NAV.fy=by}}
function navActivate(){const L=navBtns();if(!L.length)return;if(!NAV.init){navMove(0,0);return}const b=curBtn(L);if(b)b.fn()}
let NKEY='';
function drawFocus(){const L=navBtns();const kk=scene+TITLE+MN.open+MN.page+!!MN.conf+ui;if(kk!==NKEY){NKEY=kk;NAV.init=false;if(NAV.on)navMove(0,0)}ctx.setTransform(1,0,0,1,0,0);
 if(NAV.on&&NAV.init){const b=curBtn(L);if(b){ctx.strokeStyle='#ff4';ctx.lineWidth=2;const o=sin0(Date.now()/150)*1.5;ctx.strokeRect(b.x-2-o,b.y-2-o,b.w+4+2*o,b.h+4+2*o);ctx.lineWidth=1}}
 else if(PC&&(scene==='menu'||ui||scene==='dead')){let h=null;for(let i=L.length-1;i>=0;i--){const b=L[i];if(mouse.x>=b.x&&mouse.x<=b.x+b.w&&mouse.y>=b.y&&mouse.y<=b.y+b.h){h=b;break}}
  if(h){ctx.strokeStyle='rgba(255,255,255,.7)';ctx.strokeRect(h.x+.5,h.y+.5,h.w-1,h.h-1)}cv.style.cursor=h?'pointer':'default'}}
cv.addEventListener('mousemove',()=>{NAV.on=false},true);cv.addEventListener('touchstart',()=>{NAV.on=false},{capture:true,passive:true});
// ---------- keyboard hook (called from pc.js onKey)
function key(e,k){const pd=()=>{e.preventDefault&&e.preventDefault()};
 if(MN.cap){pd();const a=MN.cap;MN.cap=null;if(k!=='Escape'&&k!=='Enter'&&!/^[wasd]$/.test(k)&&!/^Arrow/.test(k)&&k!=='-'&&k!=='='&&k.length>0){const K=S().keys;for(const q in K)if(K[q]===k)K[q]=K[a];K[a]=k;store()}return true}
 const inMenu=scene==='menu',dead=scene==='dead',paused=scene==='play'&&ui==='settings',uiOpen=scene==='play'&&ui&&ui!=='settings';
 if(dead){if(k==='Enter'||k===' '||k==='Escape'){pd();scene='menu';return true}return false}
 if(k==='Escape'){if(inMenu){pd();if(MN.open||MN.conf){back();return true}if(!TITLE){TITLE=true;return true}return false}
  if(paused&&(MN.page!=='pause'||MN.conf)){pd();back();return true}return false}
 if(inMenu||paused||uiOpen){const D={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};if(!uiOpen)Object.assign(D,{w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]});
  if(D[k]){pd();NAV.on=true;navMove(D[k][0],D[k][1]);return true}
  if(k==='Enter'||(k===' '&&!uiOpen)){pd();NAV.on=true;navActivate();return true}}
 if(scene==='play'&&!ui&&PC){if(k==='-'||k==='_'){zoomBy(-1);return true}if(k==='='||k==='+'){zoomBy(1);return true}if(k==='f'&&!Object.values(S().keys).includes('f')){toggleFS();return true}}
 return false}
// ---------- gamepad
const GP={pad:null,lx:0,ly:0,rx:0,ry:0,rmag:0,rt:0,prev:[],t:0,hold:0};
const dzf=(v,d)=>{const a=Math.abs(v);return a<d?0:Math.sign(v)*(a-d)/(1-d)};
function padTick(now){requestAnimationFrame(padTick);
 const L=(navigator.getGamepads&&navigator.getGamepads())||[];let p=null;for(const q of L)if(q&&q.connected){p=q;break}GP.pad=p;
 if(!p||!S().pad){GP.lx=GP.ly=GP.rx=GP.ry=GP.rmag=GP.rt=0;return}
 if(globalThis.SOCIAL&&SOCIAL.pad(p,now)){GP.lx=GP.ly=GP.rx=GP.ry=GP.rmag=GP.rt=0;for(let i=0;i<p.buttons.length;i++)GP.prev[i]=!!p.buttons[i].pressed;return}
 const b=i=>!!(p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.5)),dn=i=>b(i)&&!GP.prev[i],D=S().dz/100;
 GP.lx=dzf(p.axes[0]||0,D);GP.ly=dzf(p.axes[1]||0,D);GP.rx=dzf(p.axes[2]||0,D);GP.ry=dzf(p.axes[3]||0,D);GP.rmag=Math.hypot(GP.rx,GP.ry);GP.rt=b(7)?1:0;
 const any=[...p.buttons].some(x=>x.pressed)||Math.hypot(GP.lx,GP.ly)>.3;
 const inMenu=scene==='menu',dead=scene==='dead',paused=scene==='play'&&ui==='settings',uiOpen=scene==='play'&&ui&&ui!=='settings';
 if(dead){if(dn(0)||dn(9))scene='menu'}
 else if(inMenu||paused||uiOpen){
  if(any)NAV.on=true;
  const st=Math.hypot(GP.lx,GP.ly)>.55?(Math.abs(GP.lx)>Math.abs(GP.ly)?[Math.sign(GP.lx),0]:[0,Math.sign(GP.ly)]):null;
  let mv=null;if(dn(12))mv=[0,-1];else if(dn(13))mv=[0,1];else if(dn(14))mv=[-1,0];else if(dn(15))mv=[1,0];
  else if(st){if(!GP.hold||now-GP.t>(GP.hold>1?120:320)){mv=st;GP.hold++;GP.t=now}}else GP.hold=0;
  if(mv)navMove(mv[0],mv[1]);
  if(dn(0))navActivate();
  if(dn(1)){if(inMenu){if(MN.open||MN.conf)back();else if(!TITLE)TITLE=true}else if(paused&&(MN.page!=='pause'||MN.conf))back();else ui=null}
  if(dn(9)&&paused&&!MN.conf&&MN.page==='pause')ui=null}
 else if(scene==='play'){
  if(dn(9))ui='settings';
  if(dn(3))ui='inv';
  if(dn(2))usePot();
  if(dn(0)||dn(6)){if(GP.rmag>.25){P.ax=GP.rx/GP.rmag;P.ay=GP.ry/GP.rmag}PCX.act('ability')}
  if(dn(5))PCX.lootNearby();
  if(dn(12))zoomBy(1);if(dn(13))zoomBy(-1);
  if(dn(8))PCX.act('online')}
 for(let i=0;i<p.buttons.length;i++)GP.prev[i]=b(i)}
requestAnimationFrame(padTick);
const up0=upd;upd=function(dt){if(GP.pad&&S().pad&&scene==='play'&&!ui&&P){P.mx+=GP.lx;P.my+=GP.ly;if(GP.rmag>.25){P.ax=GP.rx/GP.rmag;P.ay=GP.ry/GP.rmag;P.shoot=1}else if(GP.rt)P.shoot=1}up0(dt)};
addEventListener('gamepadconnected',e=>{try{if(scene==='play')note('Controller connected')}catch(x){}});
globalThis.MENUX={key,zoomBy,setUI,rs2,GP,MN,NAV,PC,tierCap,get title(){return TITLE},set title(v){TITLE=v},navMove,navActivate,navBtns};
})();
