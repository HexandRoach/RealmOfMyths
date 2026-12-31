// safe.js: crash guard and error log. A script error in one feature no longer stops the game loop, and the last errors are kept so they can be reported (press F9, or tap the red ERR tag, to see them).
(function(){
'use strict';
const KEY='rom_errlog';let log=[];try{log=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){}
let last='',fresh=0,open=false;
function rec(src,e){const m=(e&&e.stack?String(e.stack).split('\n').slice(0,3).join(' | '):String(e&&e.message||e)).slice(0,260);if(m===last)return;last=m;fresh++;log.push({t:new Date().toTimeString().slice(0,8),s:src,m});while(log.length>8)log.shift();try{localStorage.setItem(KEY,JSON.stringify(log))}catch(x){}}
addEventListener('error',ev=>rec('error',ev.error||ev.message));
addEventListener('unhandledrejection',ev=>rec('promise',ev.reason));
const u0=upd;upd=function(){try{return u0.apply(this,arguments)}catch(e){rec('update',e)}};
const d0=draw;draw=function(){try{return d0.apply(this,arguments)}catch(e){rec('draw',e);try{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}catch(x){}}};
const h0=hud;hud=function(){try{h0.apply(this,arguments)}catch(e){rec('hud',e);try{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1}catch(x){}}
 try{if(typeof scene==='undefined'||scene!=='play')return;
  if(fresh&&!open){ctx.setTransform(1,0,0,1,0,0);txt('ERR '+log.length,8,H-8,9,'#f66');btn(0,H-22,52,22,()=>{open=true})}
  if(open){ctx.setTransform(1,0,0,1,0,0);const w=Math.min(W-16,520),h=Math.min(H-16,230),x=(W-w)/2,y=(H-h)/2;ctx.fillStyle='rgba(10,8,18,.96)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#f66';ctx.strokeRect(x,y,w,h);txt('ERROR LOG (send this to the developer)',x+10,y+18,11,'#f88');
   log.slice(-5).forEach((l,i)=>{txt(l.t+' '+l.s,x+10,y+36+i*30,8,'#fc6');txt(l.m.slice(0,100),x+10,y+46+i*30,7,'#ccc');if(l.m.length>100)txt(l.m.slice(100,200),x+10,y+54+i*30,7,'#ccc')});
   button(x+10,y+h-28,70,20,'CLEAR',()=>{log.length=0;fresh=0;last='';try{localStorage.removeItem(KEY)}catch(e){}},'#4a2a3a');button(x+90,y+h-28,70,20,'CLOSE',()=>{open=false},'#3a2a52')}}catch(e){}};
addEventListener('keydown',ev=>{if(ev.key==='F9'){open=!open;ev.preventDefault()}});
globalThis.SAFE={log,rec};
})();
