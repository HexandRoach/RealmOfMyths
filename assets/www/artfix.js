// artfix.js (1.0.65): monsters that had no art (Frostwolf, Bog Witch) or a broken hit-flash frame (Wisp, Cinderbat) no longer throw an error every frame. They borrow a similar creature's art in their own colours until proper art exists.
(function(){'use strict';
if(typeof S!=='function'||typeof spr!=='function'||typeof ART==='undefined'||typeof COL==='undefined')return;
const FB={frostwolf:['wolf','direwolf','dog','jackal','goblin'],bogwitch:['witch','hag','shaman','banshee','goblin'],wisp:['spirit','ghost','banshee','goblin'],cinderbat:['bat','imp','goblin'],yeti:['golem','minotaur','goblin'],draugr:['skeleton','goblin']};
const TINT={frostwolf:['#9fd8ff','#4f7fa8','#e4f6ff'],bogwitch:['#6a9a4a','#3a5a2a','#a8d088'],wisp:['#a8d8ff','#5a88c0','#ffffff'],cinderbat:['#e8603a','#7a2a1a','#ffb070']};
function pickArt(id){for(const k of FB[id]||['goblin'])if(ART[k])return k;for(const k in ART)if(ART[k])return k;return null}
const S0=S;S=function(id){if(id!==undefined&&!ART[id]){const k=pickArt(id);if(k){ART[id]=ART[k];if(!COL[id])COL[id]=TINT[id]||COL[k]||['#aaaaaa','#555555','#dddddd']}}
 else if(id!==undefined&&!COL[id]){COL[id]=TINT[id]||['#aaaaaa','#555555','#dddddd']}
 return S0.apply(this,arguments)};
const sp0=spr;spr=function(id,x,y,k,flip,bob,flash,fr,dir,atk){
 if(flash&&typeof FL!=='undefined'&&typeof CL!=='undefined'&&!CL.some(c=>c.id===id)){const key=fr?id+'#'+fr:id;if(!FL[key])flash=0}
 return sp0.call(this,id,x,y,k,flip,bob,flash,fr,dir,atk)};
globalThis.ARTFIX={pickArt};
})();
