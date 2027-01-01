// padcursor.js (1.0.69): the right stick is a mouse cursor in menus, shops and the inventory. Move it with the right stick, press A to click. Hold R3 (press in the right stick) and move the stick up or down to scroll. The D-pad and left stick still move the selection box, and either one takes over from the cursor. In the game itself the right stick still aims and shoots.
(function(){'use strict';
if(typeof draw!=='function'||typeof btns==='undefined')return;
const S=()=>save.set||{};
const st={x:0,y:0,on:false,last:0,prev:[],t:0};
const N=()=>globalThis.MENUX&&MENUX.NAV;
const inMenus=()=>scene==='menu'||scene==='dead'||(scene==='play'&&!!ui&&ui!=='worldchat');
const padOf=()=>{const L=(navigator.getGamepads&&navigator.getGamepads())||[];for(const q of L)if(q&&q.connected)return q;return null};
function doTap(x,y){if(typeof tap==='function'){tap(x,y);return}for(let i=btns.length-1;i>=0;i--){const b=btns[i];if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){b.fn&&b.fn();return}}}
function scroll(dy,x,y){if(scene==='play'&&ui==='inv'&&globalThis.INVLAYOUT){INVLAYOUT.scrollBy(dy*.5);return}
 try{const u=S().ui||1;cv.dispatchEvent(new WheelEvent('wheel',{deltaY:dy,clientX:x*u,clientY:y*u,bubbles:true,cancelable:true}))}catch(e){}}
function start(){const n=N();if(n&&n.init&&n.fx){st.x=n.fx;st.y=n.fy}else{st.x=W/2;st.y=H/2}st.on=true}
function poll(now){requestAnimationFrame(poll);const dt=Math.min(.05,(now-(st.t||now))/1000);st.t=now;
 const p=padOf();if(!p||!S().pad||!inMenus()){st.on=false;st.prev=[];return}
 const b=i=>!!(p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.5)),dn=i=>b(i)&&!st.prev[i];
 const dz=Math.max(.15,(S().dz||20)/100),rx=p.axes[2]||0,ry=p.axes[3]||0,mag=Math.hypot(rx,ry);
 const navUse=b(12)||b(13)||b(14)||b(15)||Math.hypot(p.axes[0]||0,p.axes[1]||0)>.55;
 if(navUse){st.on=false}
 else if(mag>dz){
  if(b(11)){scroll(ry*dt*900,st.x,st.y)}
  else{if(!st.on)start();const k=(mag-dz)/(1-dz),sp=420*Math.pow(k,1.4);st.x=Math.max(0,Math.min(W-1,st.x+rx/mag*sp*dt));st.y=Math.max(0,Math.min(H-1,st.y+ry/mag*sp*dt))}
  if(st.on)st.last=now}
 if(st.on){if(now-st.last>6000&&false)st.on=false;
  if(typeof mouse!=='undefined'){mouse.x=st.x;mouse.y=st.y}
  const n=N();if(n){n.on=false;n.init=false}
  if(dn(0))doTap(st.x,st.y)}
 st.prev=p.buttons.map((_,i)=>b(i))}
requestAnimationFrame(poll);
const d0=draw;draw=function(){const r=d0.apply(this,arguments);
 if(st.on&&inMenus()){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.lineWidth=2;ctx.strokeStyle='#000';ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(st.x,st.y);ctx.lineTo(st.x,st.y+15);ctx.lineTo(st.x+4,st.y+11);ctx.lineTo(st.x+7,st.y+18);ctx.lineTo(st.x+10,st.y+16.5);ctx.lineTo(st.x+7,st.y+10);ctx.lineTo(st.x+12,st.y+10);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore()}
 return r};
globalThis.PADCURSOR={st,active:()=>st.on};
})();
