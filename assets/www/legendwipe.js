// legendwipe.js: one-time reset of every player's Legend. Heroes, outfits (skins, pets cosmetics), gold and gear are kept.
(function(){
'use strict';
if(typeof save==='undefined')return;
if(save.lwipe)return;
save.fame=0;save.lg={last:0,earned:0};save.lwipe=1;
try{store()}catch(e){}
})();
