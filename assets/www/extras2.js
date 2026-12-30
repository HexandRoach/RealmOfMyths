// extras2.js v35: controller shop navigation, performance guard
(function(){
// controller / keyboard focus stays inside the open shop or inventory panel
const hd2=hud;hud=function(){hd2();if(scene==='play'&&ui&&ui!=='settings'&&pan&&typeof MENUX!=='undefined'&&MENUX.NAV&&MENUX.NAV.on){const k=btns.filter(b=>{const cx=b.x+b.w/2,cy=b.y+b.h/2;return b.w*b.h>=W*H*.3||(cx>=pan.x&&cx<=pan.x+pan.w&&cy>=pan.y&&cy<=pan.y+pan.h)});btns.length=0;for(const b of k)btns.push(b)}};
// cached text measurement (the text helper measures every string it draws)
const mt0=CanvasRenderingContext2D.prototype.measureText,MC=new Map();
CanvasRenderingContext2D.prototype.measureText=function(s){const k=this.font+'|'+s;let r=MC.get(k);if(r)return r;r=mt0.call(this,s);if(MC.size>4000)MC.clear();MC.set(k,r);return r};
// effect budget: hard cap on particles and floating text, and a lighter mode if the frame time stays high
let avg=16.7,last=performance.now(),low=false,hold=0;
const up2=upd;upd=function(dt){const n=performance.now();const d=n-last;last=n;if(d<250)avg=avg*.95+d*.05;
 if(!low&&avg>30){hold+=d;if(hold>2500){low=true;hold=0;try{note('Performance mode on')}catch(e){}}}else if(!low)hold=0;
 else if(low&&avg<19){hold+=d;if(hold>8000){low=false;hold=0}}else hold=0;
 up2(dt);const cap=low?50:140;if(typeof pt!=='undefined'&&pt.length>cap)pt.splice(0,pt.length-cap);if(typeof ft!=='undefined'&&ft.length>(low?12:30))ft.splice(0,ft.length-(low?12:30));
 if(low&&typeof shake!=='undefined'&&shake>.25)shake=.25};
globalThis.PERF={get avg(){return avg},get low(){return low}};
})();
