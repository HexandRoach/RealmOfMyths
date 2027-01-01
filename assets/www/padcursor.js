// padcursor.js (1.0.74): the right stick is a mouse cursor in menus, shops, the inventory and the Nexus shops. It looks the same as the mouse cursor (the game's crosshair, or an arrow if you turned the crosshair off). Move it with the right stick, press A to click. Hold R3 (press in the right stick) and move the stick up or down to scroll. The D-pad and left stick still move the selection box, and either one takes over from the cursor. In the game itself the right stick aims and shoots, and while you play with a controller a small aiming crosshair follows where you are aiming.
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
 if(st.on){
  if(typeof mouse!=='undefined'){mouse.x=st.x;mouse.y=st.y}
  const n=N();if(n){n.on=false;n.init=false}
  if(dn(0))doTap(st.x,st.y)}
 st.prev=p.buttons.map((_,i)=>b(i))}
requestAnimationFrame(poll);
function crosshair(x,y,big){const a=big?13:10;ctx.lineCap='butt';for(let pass=0;pass<2;pass++){ctx.strokeStyle=pass?'#fff':'#000';ctx.lineWidth=pass?1.6:3.6;ctx.beginPath();ctx.moveTo(x-a,y);ctx.lineTo(x+a,y);ctx.moveTo(x,y-a);ctx.lineTo(x,y+a);ctx.stroke()}}
function arrow(x,y){ctx.lineWidth=2;ctx.strokeStyle='#000';ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+15);ctx.lineTo(x+4,y+11);ctx.lineTo(x+7,y+18);ctx.lineTo(x+10,y+16.5);ctx.lineTo(x+7,y+10);ctx.lineTo(x+12,y+10);ctx.closePath();ctx.stroke();ctx.fill()}
const padActive=()=>{const p=padOf();return !!(p&&S().pad&&(!globalThis.INPM||INPM.v==='pad'))};
const d0=draw;draw=function(){const r=d0.apply(this,arguments);
 try{
  if(st.on&&inMenus()){ctx.save();ctx.setTransform(1,0,0,1,0,0);if(S().cross!==0&&S().cross!==false)crosshair(st.x,st.y,true);else arrow(st.x,st.y);ctx.restore();try{if(cv.style)cv.style.cursor='none'}catch(e){}}
  else if(scene==='play'&&!ui&&mode!=='nexus'&&P&&padActive()&&S().cross!==0&&S().cross!==false&&(Math.abs(P.ax||0)+Math.abs(P.ay||0))>.01){
   const d=60*(typeof Z==='number'?Z:1);ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=.85;crosshair(Math.round(W/2+(P.ax||0)*d),Math.round(H/2+(P.ay||0)*d),false);ctx.restore()}
 }catch(e){}
 return r};
globalThis.PADCURSOR={st,active:()=>st.on};
})();
