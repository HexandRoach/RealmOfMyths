// spirit.js (1.0.67): Mana is now called Spirit (MP is SP) everywhere text is drawn or shown as a message.
(function(){'use strict';
if(typeof txt!=='function')return;
const map=s=>String(s).replace(/\bMANA\b/g,'SPIRIT').replace(/\bMana\b/g,'Spirit').replace(/\bmana\b/g,'spirit').replace(/\bMP\b/g,'SP');
const t0=txt;txt=function(s,x,y,sz,col,al){if(typeof s==='string'||typeof s==='number')s=map(s);return t0.call(this,s,x,y,sz,col,al)};
if(typeof note==='function'){const n0=note;note=function(s){if(typeof s==='string')s=map(s);return n0.apply(this,[s].concat([].slice.call(arguments,1)))}}
globalThis.SPIRIT={map};
})();
