// Tuning: slower XP gain (adjustable in options).
(function(){
'use strict';
const CH=[1,.75,.5,.35];
const mul=()=>{const v=save.set.xpm;return v===undefined?.5:v};
const g0=gainXp;gainXp=function(x){return g0.call(this,x*mul())};
const r0=globalThis.OPTX&&OPTX.rows;
if(r0)OPTX.rows=function(R){r0.apply(this,arguments);const s=save.set;const i=()=>Math.max(0,CH.indexOf(mul()));
 R.push(['XP gain',Math.round(mul()*100)+'%',()=>{s.xpm=CH[(i()+CH.length-1)%CH.length];store()},()=>{s.xpm=CH[(i()+1)%CH.length];store()}])};
globalThis.TUNE={mul};
})();
