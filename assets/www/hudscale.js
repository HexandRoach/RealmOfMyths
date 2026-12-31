// hudscale.js: bigger item bar and map (sized to the screen, adjustable in Options), minimap zoom, and a zoomable full map you can drag.
(function(){
'use strict';
const S=()=>save.set,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const NAMES=['Auto','Normal','Large','Huge'],VALS=[0,1,1.5,2];
if(S().hud===undefined)S().hud=0;if(S().mmz===undefined)S().mmz=1;
const U=()=>{const v=VALS[S().hud|0];return v||clamp(Math.min(W/800,H/450),1,2)};
const MY=()=>mode=='dungeon'?58:34;
let on=0,n0=0,u0=1,ax=0;
globalThis.HUDX={U,lift:()=>(U()-1)*57,nexusY:y=>{const u=U();return u>1.001?Math.max(y,MY()+100*u):y},
 begin(){const u=U();if(u<=1.001){on=0;return}on=1;u0=u;ax=W/2+39;n0=btns.length;ctx.save();ctx.translate(ax,H);ctx.scale(u,u);ctx.translate(-ax,-H)},
 end(){if(!on)return;on=0;ctx.restore();for(let i=n0;i<btns.length;i++){const b=btns[i];b.x=ax+(b.x-ax)*u0;b.y=H-(H-b.y)*u0;b.w*=u0;b.h*=u0}}};
Object.defineProperty(globalThis,'MMZ',{get:()=>S().mmz||1,configurable:true});
const zoomMini=f=>{S().mmz=clamp((S().mmz||1)*f,.5,4);store()};
let MR=null;
const mini1=mini;
mini=function(){const u=U(),y0=MY(),n=btns.length;
 ctx.save();ctx.translate(W,y0);ctx.scale(u,u);ctx.translate(-W,-y0);
 try{mini1();button(W-112,y0,16,16,'+',()=>zoomMini(1.3),'#3a2a52');button(W-112,y0+19,16,16,'-',()=>zoomMini(1/1.3),'#3a2a52')}finally{ctx.restore()}
 for(let i=n;i<btns.length;i++){const b=btns[i];b.x=W+(b.x-W)*u;b.y=y0+(b.y-y0)*u;b.w*=u;b.h*=u}
 MR={x:W-94*u,y:y0,w:84*u,h:84*u,t:performance.now()}};
let BZ=1,bcx=.5,bcy=.5;HUDX.big=()=>({z:BZ,x:bcx,y:bcy});
const bigR=()=>{const sz=Math.min(W,H)-40;return{x:(W-sz)/2,y:(H-sz)/2,sz}};
const toMe=()=>{const m=mmFor(world);bcx=P.x/TS/m.cs/m.n;bcy=P.y/TS/m.cs/m.n};
function zoomBig(f){const old=BZ;BZ=clamp(BZ*f,1,8);if(old===1&&BZ>1)toMe();if(BZ===1){bcx=bcy=.5}}
bigMap=function(){
 const m=mmFor(world),r=bigR(),x=r.x,y=r.y,sz=r.sz,vw=m.n/BZ;
 let sx=clamp(bcx*m.n-vw/2,0,m.n-vw),sy=clamp(bcy*m.n-vw/2,0,m.n-vw);bcx=(sx+vw/2)/m.n;bcy=(sy+vw/2)/m.n;
 const k=sz/vw,X=v=>x+(v/TS/m.cs-sx)*k,Y=v=>y+(v/TS/m.cs-sy)*k;
 ctx.fillStyle='rgba(0,0,0,.82)';ctx.fillRect(0,0,W,H);ctx.imageSmoothingEnabled=false;ctx.fillStyle='#000';ctx.fillRect(x-3,y-3,sz+6,sz+6);
 ctx.save();ctx.beginPath();ctx.rect(x,y,sz,sz);ctx.clip();
 ctx.drawImage(m.c,sx,sy,vw,vw,x,y,sz,sz);ctx.drawImage(m.f,sx,sy,vw,vw,x,y,sz,sz);
 for(const d of dr)if(d.t=='dport'){ctx.fillStyle='#b6f';ctx.fillRect(X(d.x)-3,Y(d.y)-3,6,6)}
 const q=P.qt;if(q&&!q.dead){ctx.fillStyle='#f22';ctx.fillRect(X(q.x)-4,Y(q.y)-4,8,8);ctx.strokeStyle='#fff';ctx.strokeRect(X(q.x)-4,Y(q.y)-4,8,8)}
 ctx.fillStyle=Math.sin(T*8)>0?'#fff':'#ff0';ctx.fillRect(X(P.x)-3,Y(P.y)-3,6,6);ctx.strokeStyle='#000';ctx.strokeRect(X(P.x)-3,Y(P.y)-3,6,6);
 ctx.restore();ctx.strokeStyle='#a6f';ctx.strokeRect(x-2,y-2,sz+4,sz+4);
 txt(mode=='realm'?'MYTHLANDS MAP':mode=='dungeon'?DG.d.n.toUpperCase():'MAP',W/2,y-8,12,'#fd3','center');
 txt('white = you   red = quest   purple = portal   gold = village   tan = road',W/2,y+sz+14,9,'#ccc','center');
 txt('Zoom '+BZ.toFixed(1)+'x  -  mouse wheel, + / - keys, pinch or the buttons; drag to move',W/2,y+sz+27,9,'#9ab','center');
 btn(0,0,W,H,()=>{BIGMAP=false});btn(x,y,sz,sz,()=>{});
 const bx=x+sz-34;button(bx,y+6,28,22,'X',()=>{BIGMAP=false},'#6a2a3a');button(bx,y+34,28,22,'+',()=>zoomBig(1.5),'#3a2a52');button(bx,y+62,28,22,'-',()=>zoomBig(1/1.5),'#3a2a52');button(bx,y+90,28,22,'ME',()=>{toMe();if(BZ===1)BZ=2},'#2a4a7a')};
const er=enterRealm;enterRealm=function(){BZ=1;bcx=bcy=.5;return er.apply(this,arguments)};
let drag=null,pin=null;
const inBig=(px,py)=>{const r=bigR();return px>=r.x&&px<=r.x+r.sz&&py>=r.y&&py<=r.y+r.sz};
addEventListener('pointerdown',e=>{if(!BIGMAP||BZ<=1||pin||!inBig(e.clientX,e.clientY))return;drag={x:e.clientX,y:e.clientY,cx:bcx,cy:bcy,id:e.pointerId}},true);
addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const r=bigR();bcx=drag.cx-(e.clientX-drag.x)/(r.sz*BZ);bcy=drag.cy-(e.clientY-drag.y)/(r.sz*BZ)},true);
const endDrag=e=>{if(drag&&drag.id===e.pointerId)drag=null};addEventListener('pointerup',endDrag,true);addEventListener('pointercancel',endDrag,true);
const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
cv.addEventListener('touchstart',e=>{if(BIGMAP&&e.touches.length===2){pin={d:dist(e.touches)||1,z:BZ};drag=null}},{passive:true});
cv.addEventListener('touchmove',e=>{if(BIGMAP&&pin&&e.touches.length===2){const old=BZ;BZ=clamp(pin.z*dist(e.touches)/pin.d,1,8);if(old===1&&BZ>1)toMe();if(BZ===1){bcx=bcy=.5}}},{passive:true});
const pend=e=>{if(e.touches.length<2)pin=null};cv.addEventListener('touchend',pend,{passive:true});cv.addEventListener('touchcancel',pend,{passive:true});
addEventListener('wheel',e=>{if(scene!=='play'||ui)return;
 if(BIGMAP){zoomBig(e.deltaY<0?1.25:.8);e.preventDefault()}
 else if(MR&&performance.now()-MR.t<300&&e.clientX>=MR.x&&e.clientX<=MR.x+MR.w&&e.clientY>=MR.y&&e.clientY<=MR.y+MR.h){zoomMini(e.deltaY<0?1.2:1/1.2);e.preventDefault()}},{passive:false});
addEventListener('keydown',e=>{if(scene!=='play'||ui||document.activeElement!==document.body)return;
 if(e.key==='+'||e.key==='='){BIGMAP?zoomBig(1.5):zoomMini(1.3)}else if(e.key==='-'||e.key==='_'){BIGMAP?zoomBig(1/1.5):zoomMini(1/1.3)}});
const r0=globalThis.OPTX&&OPTX.rows;
if(r0)OPTX.rows=function(R){r0.apply(this,arguments);const s=S(),set=v=>{s.hud=(v+4)%4;store()};R.push(['HUD size',NAMES[s.hud|0],()=>set((s.hud|0)-1),()=>set((s.hud|0)+1)])};
})();
