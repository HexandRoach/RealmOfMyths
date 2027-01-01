// artfix.js (1.0.66): monsters with missing or broken art or colours (Frostwolf, Bog Witch, Frostwisp, Wisp, Cinderbat) no longer throw an error every frame. They borrow a similar creature's art in their own colours until proper art exists.
(function(){'use strict';
if(typeof S!=='function'||typeof spr!=='function'||typeof ART==='undefined'||typeof COL==='undefined')return;
const FB={frostwolf:['wolf','direwolf','dog','jackal','goblin'],bogwitch:['witch','hag','shaman','banshee','goblin'],wisp:['spirit','ghost','banshee','goblin'],frostwisp:['wisp','spirit','ghost','banshee','goblin'],cinderbat:['bat','imp','goblin'],yeti:['golem','minotaur','goblin'],draugr:['skeleton','goblin']};
const TINT={frostwolf:['#9fd8ff','#4f7fa8','#e4f6ff'],bogwitch:['#6a9a4a','#3a5a2a','#a8d088'],wisp:['#a8d8ff','#5a88c0','#ffffff'],frostwisp:['#bfe8ff','#5a90c0','#ffffff'],cinderbat:['#e8603a','#7a2a1a','#ffb070']};
const DEFC=['#aaaaaa','#555555','#dddddd'];
const okCol=c=>Array.isArray(c)&&c.length>=3&&c.slice(0,3).every(x=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x));
const okArt=a=>Array.isArray(a)&&a.length>0&&a.every(r=>typeof r==='string')&&a[0].length>0;
function pickArt(id){for(const k of FB[id]||['goblin'])if(okArt(ART[k]))return k;for(const k in ART)if(okArt(ART[k]))return k;return null}
const checked=new Set();
function repair(id){if(checked.has(id))return;checked.add(id);let sub=null;
 if(!okArt(ART[id])){sub=pickArt(id);if(sub)ART[id]=ART[sub]}
 if(!okCol(COL[id])){COL[id]=TINT[id]||(sub&&okCol(COL[sub])?COL[sub]:DEFC)}}
const S0=S;S=function(id){if(typeof id==='string')repair(id);return S0.apply(this,arguments)};
const sp0=spr;spr=function(id,x,y,k,flip,bob,flash,fr,dir,atk){
 if(flash&&typeof FL!=='undefined'&&typeof CL!=='undefined'&&!CL.some(c=>c.id===id)){const key=fr?id+'#'+fr:id;if(!FL[key])flash=0}
 return sp0.call(this,id,x,y,k,flip,bob,flash,fr,dir,atk)};
globalThis.ARTFIX={pickArt,repair};
})();
