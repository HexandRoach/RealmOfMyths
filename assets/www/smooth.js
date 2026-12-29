// smooth.js v19: sub-pixel smooth sprite/camera movement and smoothed frame time (fixes visible stuttering); gentler background world generation during play
(function(){
const mr=Math.round,st0=ctx.setTransform;let fine=false;
Math.round=function(v){return fine&&(v>80||v<-80)?mr(v*Z)/Z:mr(v)};
ctx.setTransform=function(a,b,c,d,e,f){if(arguments.length<6)return st0.apply(ctx,arguments);fine=(Z>1&&a===Z&&d===Z);return st0.call(ctx,a,b,c,d,mr(e),mr(f))};
const d0=draw;draw=function(){fine=false;try{d0()}finally{fine=false}};
let sm=1/60;const u0=upd;upd=function(dt){sm+=(Math.min(dt,.05)-sm)*.2;u0(Math.abs(dt-sm)<.02?sm:dt)};
if(typeof pump==='function')pump=function(){const t0=performance.now(),bud=scene=='play'?3:18;try{while(performance.now()-t0<bud){const r=BWG.next();if(r.done){fin(r.value);return}}}catch(e){BW.err=String(e&&e.stack||e);console.log(BW.err);return}setTimeout(pump,scene=='play'?8:0)};
})();
