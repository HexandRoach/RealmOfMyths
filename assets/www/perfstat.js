// perfstat.js (1.0.73): performance readout for testing. Press F3 on a keyboard, or hold Select/View and press the right stick (R3) on a controller, to show or hide it. Shows frames per second, how long an average and a slow frame take, how long update and draw take, and how many monsters and effects there are. Press F4 to see a 10-second summary at the bottom. Off by default.
(function(){'use strict';
if(typeof upd!=='function'||typeof draw!=='function')return;
const N=300,fts=new Float32Array(N);let fi=0,fn=0,last=0,ut=0,dtm=0,uA=0,dA=0,frames=0,fpsT=0,fps=0,on=false,sum='';
const S={fps:0,avg:0,p99:0,upd:0,draw:0,en:0,fx:0,samples:[]};
function pct(){const a=Array.from(fts.subarray(0,Math.min(fn,N))).sort((x,y)=>x-y);return a.length?a[Math.min(a.length-1,Math.floor(a.length*.99))]:0}
const u0=upd;upd=function(dt){const t=performance.now();const r=u0.apply(this,arguments);ut=performance.now()-t;uA+=(ut-uA)*.1;return r};
const d0=draw;draw=function(){const t=performance.now();if(last){const d=t-last;fts[fi]=d;fi=(fi+1)%N;fn++}last=t;const r=d0.apply(this,arguments);dtm=performance.now()-t;dA+=(dtm-dA)*.1;frames++;
 const n=performance.now();if(n-fpsT>500){fps=Math.round(frames*1000/(n-fpsT));frames=0;fpsT=n;
  const c=Math.min(fn,N);let s=0;for(let i=0;i<c;i++)s+=fts[i];S.fps=fps;S.avg=c?s/c:0;S.p99=pct();S.upd=uA;S.draw=dA;S.en=typeof en!=='undefined'&&en?en.length:0;S.fx=(typeof pt!=='undefined'&&pt?pt.length:0)+(typeof ft!=='undefined'&&ft?ft.length:0);
  if(S.samples.length>=20)S.samples.shift();S.samples.push([S.fps,S.avg,S.p99])}
 if(on){try{overlay()}catch(e){}}return r};
function overlay(){const x=8,y=170,lines=['FPS '+S.fps+'   frame '+S.avg.toFixed(1)+' ms   slow '+S.p99.toFixed(1)+' ms','update '+S.upd.toFixed(1)+' ms   draw '+S.draw.toFixed(1)+' ms','monsters '+S.en+'   effects '+S.fx+(globalThis.PERF&&PERF.low?'   PERFORMANCE MODE':'')];
 if(sum)lines.push(sum);ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.fillStyle='rgba(0,0,0,.72)';ctx.fillRect(x-4,y-11,Math.max(...lines.map(l=>l.length))*6+12,lines.length*12+6);
 lines.forEach((l,i)=>txt(l,x,y+i*12,10,i===0?'#8f8':'#ddd'));ctx.restore()}
function summary(){const s=S.samples;if(!s.length){sum='no samples yet';return}let f=0,a=0,p=0;for(const q of s){f+=q[0];a+=q[1];p+=q[2]}sum='last 10 s: avg '+Math.round(f/s.length)+' FPS, frame '+(a/s.length).toFixed(1)+' ms, slow '+(p/s.length).toFixed(1)+' ms'}
addEventListener('keydown',e=>{if(e.key==='F3'){on=!on;e.preventDefault()}else if(e.key==='F4'&&on){summary();e.preventDefault()}});
let held=false;(function pad(){requestAnimationFrame(pad);const L=(navigator.getGamepads&&navigator.getGamepads())||[];let p=null;for(const q of L)if(q&&q.connected){p=q;break}if(!p){held=false;return}
 const d=!!(p.buttons[8]&&p.buttons[8].pressed&&p.buttons[11]&&p.buttons[11].pressed);if(d&&!held){on=!on;if(on)summary()}held=d})();
globalThis.PERFSTAT={S,toggle:()=>{on=!on},report:()=>{summary();return sum}};
})();
