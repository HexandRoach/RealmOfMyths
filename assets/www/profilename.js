// profilename.js (1.0.52): the player's profile name is asked on the character screen and remembered; the Nexus ONLINE button only shows while online.
(function(){'use strict';
if(typeof menu!=='function'||typeof button!=='function'||typeof hud!=='function'||typeof save==='undefined')return;
const SN=()=>{save.net=save.net||{};return save.net};
const clean=s=>String(s||'').replace(/[^A-Za-z0-9 _\-]/g,'').trim().slice(0,16);
if(!save.profileName&&SN().name){const c=clean(String(SN().name).split('#')[0]);if(c)save.profileName=c}
function setName(v){v=clean(v);if(!v)return false;save.profileName=v;SN().name=v;store();return true}
function askName(){if(document.getElementById('pn'))return;const i=document.createElement('input');i.id='pn';i.value=save.profileName||'';i.placeholder='Choose your player name';i.maxLength=16;
 i.style.cssText='position:fixed;left:50%;top:18%;transform:translateX(-50%);width:70%;max-width:420px;font:16px monospace;padding:8px;z-index:9;background:#120d18;color:#fd3;border:2px solid #a6f';
 const done=ok=>{if(!i.parentNode)return;const v=i.value;i.remove();if(ok)setName(v)};
 i.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')done(true);if(e.key==='Escape')done(false)});i.addEventListener('keyup',e=>e.stopPropagation());
 i.addEventListener('blur',()=>setTimeout(()=>done(true),150));document.body.appendChild(i);i.focus()}
let asked=false;
const m0=menu;menu=function(){m0.apply(this,arguments);if(globalThis.MENUX&&MENUX.title)return;ctx.setTransform(1,0,0,1,0,0);
 const nm=save.profileName;button(8,34,Math.min(170,Math.floor(W/3)),18,('NAME: '+(nm||'tap to set')).slice(0,24),askName,'#2a4a7a');
 if(!nm&&!asked){asked=true;setTimeout(askName,300)}};
const u0=upd;upd=function(dt){u0(dt);if(save.profileName&&typeof NET!=='undefined'&&NET.st!=='on'&&NET.st!=='connecting'&&SN().name!==save.profileName)SN().name=save.profileName};
const h0=hud;hud=function(){const on=typeof NET!=='undefined'&&(NET.st==='on'||NET.st==='connecting'||ui==='online');
 if(on)return h0.apply(this,arguments);
 const b0=button;button=function(x,y,w,h,label){if(x===10&&y===86&&w===76&&h===16&&typeof label==='string'&&label.indexOf('ONLINE')===0)return;return b0.apply(this,arguments)};
 try{return h0.apply(this,arguments)}finally{button=b0}};
})();
