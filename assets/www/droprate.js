// droprate.js: fewer loot bags from monsters and bosses.
(function(){
'use strict';
const KEEP=.55,KEEP_BOSS=.67;
const mk0=mkBag;mkBag=function(x,y,base,n){const b=mk0.apply(this,arguments),boss=(n===3&&base===7);if(Math.random()>(boss?KEEP_BOSS:KEEP))b.l=0;return b};
globalThis.DROPRATE={KEEP,KEEP_BOSS};
})();
