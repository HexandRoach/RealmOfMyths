// presence.js (1.0.76): tells the desktop app what you are playing so it can show it on your Discord profile (your hero, its level, and where you are). It only does anything inside the desktop app, and only if Discord is open on the same computer. You can switch it off in the desktop menu: Game > Show what I am playing on Discord. Nothing is shown while you are in the launcher.
(function(){'use strict';
const DISCORD_APP_ID='',DISCORD_IMAGE='logo';
if(!window.DESKTOP||typeof DESKTOP.presence!=='function')return;
let last='';
function hero(){try{return typeof CN==='function'?String(CN(P.c.id)):String(P.c.id)}catch(e){return 'Hero'}}
function build(){
 if(typeof scene==='undefined'||scene!=='play'||typeof P==='undefined'||!P||!P.c)return{d:'In the menus',s:'Realm of Myths'};
 const online=typeof NET!=='undefined'&&NET.st==='on';
 const where=mode==='nexus'?'Resting in the Nexus':mode==='dungeon'?'Exploring a dungeon':'Fighting in the realm';
 return{d:hero()+' - Level '+(P.L|0),s:where+(online?' (online)':'')};
}
function tick(){try{const o=build();o.id=DISCORD_APP_ID;o.img=DISCORD_IMAGE;const k=JSON.stringify(o);if(k!==last){last=k;DESKTOP.presence(o)}}catch(e){}}
setInterval(tick,4000);setTimeout(tick,1500);
addEventListener('beforeunload',()=>{try{DESKTOP.presence(null)}catch(e){}});
})();
