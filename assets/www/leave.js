// leave.js: save and exit to the menu, continue a saved run, and quit the game without losing the hero.
(function(){
'use strict';
const ELECTRON=/Electron/i.test((navigator&&navigator.userAgent)||'');
const capApp=()=>window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;
const canQuit=()=>ELECTRON||!!(navigator.app&&navigator.app.exitApp)||!!(capApp()&&capApp().exitApp);
function saveRun(){if(scene!=='play'||!P||!P.c||!(P.hp>0))return false;
 save.run={hero:P.c.id,L:P.L,xp:P.xp,k:P.k,boss:P.boss,pots:P.pots,b:P.b,dun:P.dun,realms:P.realms,inv:P.inv,eq:P.eq,at:Date.now()};store();return true}
function toMenu(){try{if(globalThis.NETX&&globalThis.NET&&NET.st!=='off')NETX.disconnect()}catch(e){}
 ui=null;if(typeof clearAll==='function')clearAll();scene='menu';if(globalThis.MENUX)MENUX.title=true}
function exit(){saveRun();toMenu()}
function quit(){saveRun();try{if(!ELECTRON&&navigator.app&&navigator.app.exitApp){navigator.app.exitApp();return}if(!ELECTRON&&capApp()&&capApp().exitApp){capApp().exitApp();return}}catch(e){}window.close()}
function resume(){const r=save.run;if(!r)return false;const c=CL.find(x=>x.id===r.hero);delete save.run;
 if(!c||!save.un.includes(c.id)){store();note('Saved run could not be loaded');return false}
 if(globalThis.MENUX)MENUX.title=false;start(c);
 const inv=(r.inv||[]).slice(0,P.inv.length);while(inv.length<P.inv.length)inv.push(null);
 Object.assign(P,{L:r.L||1,xp:r.xp||0,k:r.k||0,boss:r.boss||0,pots:r.pots||0,b:Object.assign(P.b,r.b||{}),dun:r.dun||0,realms:r.realms||0,inv,eq:Object.assign(P.eq,r.eq||{})});
 P.hp=mhp();P.mp=mmp();store();note('Run resumed in the Nexus');return true}
function items(MN){const warn=save.run?' Replaces your old save.':'';
 const out=[['SAVE & EXIT TO MENU',()=>{MN.conf={t:'Save and exit to menu?',s:'Your hero is kept for next time.'+warn,y:()=>{ui=null;exit()}}},'#2a2a5a']];
 if(canQuit())out.push(['SAVE & QUIT GAME',()=>{MN.conf={t:'Save and quit the game?',s:'Your hero is kept for next time.'+warn,y:()=>{ui=null;quit()}}},'#5a2a2a']);
 return out}
function quitPlain(){window.close();try{if(navigator.app&&navigator.app.exitApp)navigator.app.exitApp()}catch(e){}}
globalThis.LEAVE={items,has:()=>!!(save.run&&save.run.hero),resume,quit:quitPlain,canQuit,saveRun,exit};
})();
