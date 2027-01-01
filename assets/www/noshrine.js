// noshrine.js (1.0.42): removes the buff shrines from the Mythlands map and swaps the shrine quest for a kill quest.
(function(){'use strict';
if(typeof fin!=='function'||typeof OB==='undefined')return;
const bad=new Set();OB.forEach((n,i)=>{if(n&&/^shrine/.test(n))bad.add(i)});
function scrub(obs,blk){if(!obs||!bad.size)return 0;let n=0;for(let i=0;i<obs.length;i++)if(bad.has(obs[i])){obs[i]=0;if(blk)blk[i]=0;n++}return n}
const f0=fin;fin=function(w){try{if(w)scrub(w.obs,w.blk)}catch(e){}return f0.apply(this,arguments)};
try{if(typeof BW!=='undefined'&&BW.ready&&typeof R!=='undefined')scrub(R.obs,R.blk)}catch(e){}
try{if(Array.isArray(QS)){const q=QS.find(x=>x&&x.id==='qsh');if(q){q.t='Slay 40 mire dwellers';q.s='kmire';q.g=40}}}catch(e){}
globalThis.NOSHRINE={scrub,bad};
})();
