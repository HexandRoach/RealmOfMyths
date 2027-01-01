// bigfix.js (1.0.54): hand-drawn sprites (frost, ash and mire monsters, Bandit Chief, huts, shrines, towers) are restored on demand if the game's sprite cache was cleared, so they are never drawn as grey placeholders or fail the draw call.
(function(){'use strict';
if(typeof S!=='function'||typeof spr!=='function'||typeof SP==='undefined'||typeof FL==='undefined')return;
const src=id=>{try{if(typeof BIGS!=='undefined'&&BIGS[id])return BIGS[id]}catch(e){}try{if(typeof NEWS!=='undefined'&&NEWS[id])return NEWS[id]}catch(e){}return null};
function ensure(id){const b=src(id);if(!b||!b.width)return;if(!SP[id])SP[id]=b;
 if(!FL[id]&&SP[id]===b){const f=document.createElement('canvas');f.width=b.width;f.height=b.height;const q=f.getContext('2d');q.drawImage(b,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='#fff';q.fillRect(0,0,f.width,f.height);FL[id]=f}}
const S1=S;S=function(id,fr){if(!fr&&typeof id==='string')ensure(id);return S1.apply(this,arguments)};
const spr1=spr;spr=function(id,x,y,k,flip,bob,flash,fr){if(!fr&&typeof id==='string')ensure(id);return spr1.apply(this,arguments)};
if(typeof drawProp==='function'){const dp1=drawProp;drawProp=function(n){if(typeof n==='string')ensure(n);return dp1.apply(this,arguments)}}
globalThis.BIGFIX={ensure};
})();
