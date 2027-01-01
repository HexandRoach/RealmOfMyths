// presence.js (1.0.77): lets the desktop app show "Playing Realm of Myths" and how long you have been playing on your Discord profile. It only does anything inside the desktop app, and only if Discord is open on the same computer. It shares nothing about your hero. You can switch it off in the desktop menu: Game > Show what I am playing on Discord.
(function(){'use strict';
const DISCORD_APP_ID='1588673696183226612';
if(!window.DESKTOP||typeof DESKTOP.presence!=='function')return;
function tick(){try{DESKTOP.presence({d:'',s:'',id:DISCORD_APP_ID,img:''})}catch(e){}}
setTimeout(tick,1500);setInterval(tick,30000);
addEventListener('beforeunload',()=>{try{DESKTOP.presence(null)}catch(e){}});
})();
