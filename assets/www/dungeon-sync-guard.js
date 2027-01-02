// Must load last: gates later gameplay wrappers as well as the inner updater.
(function(){'use strict';
const D=()=>globalThis.DSHARE&&DSHARE.D;
const isHost=()=>{const d=D();return !!(d&&d.on&&d.ready&&typeof NET!=='undefined'&&NET.me&&d.host===NET.me.id)};
const blocked=()=>{const d=D();return !!(d&&d.on&&!isHost())};
const fullEntry=enterDungeon;DSHARE.localEnter=function(k){DSHARE.D.local=1;try{return fullEntry(k)}finally{DSHARE.D.local=0}};
const u=upd;upd=function(dt){if(globalThis.DSHARE&&DSHARE.prepareFrame&&!DSHARE.prepareFrame(0))return;return u.apply(this,arguments)};
const a=atkE;atkE=function(){if(blocked())return;return a.apply(this,arguments)};
const m=moveE;moveE=function(){if(blocked())return;return m.apply(this,arguments)};
const b=bul;bul=function(L){if(L===eb&&blocked())return;return b.apply(this,arguments)};
const add0=add;add=function(){const d=D();if(blocked()&&d.phase!=='loading')return;return add0.apply(this,arguments)};
const h=hitP;hitP=function(){const d=D();if(d&&d.on&&(!d.ready||d.phase!=='active'&&!isHost()))return;return h.apply(this,arguments)};
})();

