// Animated mythic backdrop for the title screen and hero select.
(function(){
'use strict';
let sc=null,sk='',stars=[],embers=[],shoot=null;
const rnd=(()=>{let s=12345;return()=>((s=(s*1664525+1013904223)>>>0)/4294967296)})();
function fbm(x,seed){let v=0,a=1,f=1;for(let i=0;i<4;i++){v+=a*Math.sin(x*f+seed*7.3+i*1.7);a*=.5;f*=2.1}return v/1.9}
function build(){const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#05031a');sky.addColorStop(.45,'#150c33');sky.addColorStop(.75,'#3a1a4c');sky.addColorStop(1,'#6a2a44');g.fillStyle=sky;g.fillRect(0,0,W,H);
 const mx=W*.82,my=H*.2,mr=Math.max(16,Math.min(W,H)*.07);
 let h=g.createRadialGradient(mx,my,mr*.8,mx,my,mr*5);h.addColorStop(0,'rgba(255,240,200,.35)');h.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=h;g.fillRect(mx-mr*5,my-mr*5,mr*10,mr*10);
 g.fillStyle='#f4ead0';g.beginPath();g.arc(mx,my,mr,0,7);g.fill();g.fillStyle='rgba(120,100,90,.35)';for(const[a,b,r]of[[-.3,-.2,.22],[.25,.1,.16],[-.1,.35,.12],[.35,-.35,.1]]){g.beginPath();g.arc(mx+a*mr,my+b*mr,r*mr,0,7);g.fill()}
 const layers=[[.62,'#2a1a48',.9,1],[.72,'#1c1236',1.3,2],[.82,'#10091f',1.7,3]];
 for(const[y0,col,amp,seed]of layers){g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=3){g.lineTo(x,H*y0-fbm(x/(W/6),seed)*H*.07*amp)}g.lineTo(W,H);g.fill()}
 const tx=W*.2,ty=H*.745,s=Math.max(.6,Math.min(W/600,H/300));g.fillStyle='#0c0718';
 g.beginPath();g.moveTo(tx-70*s,ty-34*s);g.lineTo(tx,ty-58*s);g.lineTo(tx+70*s,ty-34*s);g.closePath();g.fill();g.fillRect(tx-70*s,ty-34*s,140*s,6*s);
 for(let i=0;i<7;i++)g.fillRect(tx-62*s+i*20*s,ty-28*s,9*s,34*s);g.fillRect(tx-76*s,ty+6*s,152*s,8*s);g.fillRect(tx-82*s,ty+14*s,164*s,8*s);
 g.fillStyle='rgba(255,190,90,.55)';for(let i=0;i<6;i++)g.fillRect(tx-52*s+i*20*s,ty-6*s,2*s,12*s);
 g.fillStyle='#0c0718';const bx=W*.62;for(let i=0;i<4;i++){const hh=(14+rnd()*30)*s;g.fillRect(bx+i*26*s,H*.78-hh,8*s,hh+6*s)}
 g.beginPath();g.moveTo(W*.46,H*.8);g.lineTo(W*.46+6*s,H*.8-70*s);g.lineTo(W*.46+12*s,H*.8);g.fill();
 g.fillStyle='#07040f';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=4)g.lineTo(x,H*.93-fbm(x/(W/10),9)*H*.012);g.lineTo(W,H);g.fill();
 const v=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=v;g.fillRect(0,0,W,H);
 stars=[];for(let i=0;i<Math.min(160,W*H/2600|0);i++)stars.push([rnd()*W,rnd()*H*.62,.3+rnd()*1.4,rnd()*6.3,rnd()<.12?2:1]);
 embers=[];for(let i=0;i<34;i++)embers.push([rnd()*W,rnd()*H,8+rnd()*22,rnd()*6.3,.5+rnd()*1.2]);
 return c}
function drawBG(title){const k=W+'x'+H;if(sk!==k){sk=k;sc=build()}
 const anim=save.set.menuanim!==0,t=Date.now()/1000;ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(sc,0,0);
 if(!anim)return;
 for(const s of stars){const a=.35+.45*Math.sin(t*s[2]+s[3]);ctx.fillStyle='rgba(255,246,220,'+a.toFixed(2)+')';ctx.fillRect(s[0]|0,s[1]|0,s[4],s[4])}
 if(!shoot&&Math.random()<.004)shoot={x:Math.random()*W*.7,y:Math.random()*H*.25,l:0};
 if(shoot){shoot.l+=.016;const p=shoot.l/.8;if(p>=1)shoot=null;else{const x=shoot.x+p*W*.3,y=shoot.y+p*H*.18;const g=ctx.createLinearGradient(x,y,x-60,y-36);g.addColorStop(0,'rgba(255,255,255,'+(1-p).toFixed(2)+')');g.addColorStop(1,'rgba(255,255,255,0)');ctx.strokeStyle=g;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-60,y-36);ctx.stroke()}}
 for(let i=0;i<3;i++){const y0=H*(.16+i*.05);ctx.fillStyle='rgba('+(i?'90,255,200':'160,110,255')+',.05)';for(let x=0;x<W;x+=6){const y=y0+Math.sin(x/W*5+t*.35+i)*H*.035;ctx.fillRect(x,y,6,H*.07+Math.sin(x/70+t*.6+i*2)*8)}}
 for(let i=0;i<2;i++){const y=H*(.7+i*.1),o=((t*(8+i*5)+i*300)%(W+400))-200;const g=ctx.createLinearGradient(0,y-18,0,y+18);g.addColorStop(0,'rgba(180,150,220,0)');g.addColorStop(.5,'rgba(180,150,220,.1)');g.addColorStop(1,'rgba(180,150,220,0)');ctx.fillStyle=g;ctx.fillRect(0,y-18,W,36);ctx.fillStyle='rgba(200,170,240,.05)';ctx.fillRect(o,y-10,260,20)}
 for(const e of embers){const y=((e[1]-t*e[2])%H+H)%H,x=e[0]+Math.sin(t*e[4]+e[3])*10;ctx.fillStyle='rgba(255,'+(150+(e[3]*20|0)%90)+',90,'+(.25+.35*Math.sin(t*2+e[3])).toFixed(2)+')';ctx.fillRect(x|0,y|0,2,2)}
 if(title){const ty=Math.max(40,Math.round(H*.2)),r=Math.min(W*.35,200),g=ctx.createRadialGradient(W/2,ty,4,W/2,ty,r);g.addColorStop(0,'rgba(255,210,90,'+(.2+.05*Math.sin(t*1.7)).toFixed(2)+')');g.addColorStop(1,'rgba(255,210,90,0)');ctx.fillStyle=g;ctx.fillRect(W/2-r,ty-r,r*2,r*2)}}
function wrap(name,title){const f0=globalThis[name];if(typeof f0!=='function')return;
 globalThis[name]=function(){const own=Object.prototype.hasOwnProperty.call(ctx,'fillRect'),orig=ctx.fillRect;let armed=true;
  ctx.fillRect=function(x,y,w,h){if(x===0&&y===0){if(armed&&w>=W&&h>=H){armed=false;ctx.save();try{drawBG(title())}finally{ctx.restore()}return}
    if(!armed&&w>=W&&h===58){const g=ctx.createLinearGradient(0,0,0,58);g.addColorStop(0,'rgba(10,6,22,.96)');g.addColorStop(1,'rgba(10,6,22,.86)');ctx.save();ctx.fillStyle=g;orig.call(ctx,0,0,w,h);ctx.fillStyle='rgba(255,210,90,.25)';orig.call(ctx,0,57,w,1);ctx.restore();return}}
   return orig.apply(this,arguments)};
  try{return f0.apply(this,arguments)}finally{if(own)ctx.fillRect=orig;else delete ctx.fillRect}}}
wrap('menu',()=>typeof TITLE!=='undefined'&&TITLE);
})();
