// bossart.js (1.0.83): new pixel art for the five Titans, the Cinder Regent, the Lampless Horror, the Master Gearwright and the three bosses of the new dungeons. Each one is painted once at load, shrunk to chunky pixels with a limited palette and a dark outline to match the game's sprites, and cached, then used in place of the old blocky sprites. If anything fails the old art is kept.
(function(){'use strict';
if(typeof spr!=='function'||typeof HEROW==='undefined')return;
const OL='#0a0810';
const mk=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.lineJoin='round';g.lineCap='round';fn(g,w,h);return c};
const rg=(g,x,y,r0,r1,a,b)=>{const q=g.createRadialGradient(x,y,r0,x,y,r1);q.addColorStop(0,a);q.addColorStop(1,b);return q};
const lg=(g,x0,y0,x1,y1,a,b)=>{const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q};
const blob=(g,cx,cy,rx,ry,c0,c1,ol)=>{g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,7);g.fillStyle=rg(g,cx-rx*.35,cy-ry*.4,Math.min(rx,ry)*.1,Math.max(rx,ry)*1.1,c0,c1);g.fill();g.lineWidth=2;g.strokeStyle=ol||OL;g.stroke()};
const poly=(g,p,c0,c1,ol,lw)=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of p){x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])}
 g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle=lg(g,x0,y0,x1,y1,c0,c1);g.fill();if(ol!==false){g.lineWidth=lw||2;g.strokeStyle=ol||OL;g.stroke()}};
const limb=(g,x1,y1,x2,y2,w,c0,c1)=>{g.lineCap='round';g.strokeStyle=OL;g.lineWidth=w+4;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle=c1;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
 const ox=-w*.18,oy=-w*.18;g.strokeStyle=c0;g.globalAlpha=.65;g.lineWidth=w*.42;g.beginPath();g.moveTo(x1+ox,y1+oy);g.lineTo(x2+ox,y2+oy);g.stroke();g.globalAlpha=1};
const curve=(g,pts,w0,w1,c0,c1)=>{const n=pts.length-1;for(let pass=0;pass<3;pass++){for(let i=0;i<n;i++){const steps=8;for(let s=0;s<steps;s++){let t=(i+s/steps)/n,t2=(i+(s+1)/steps)/n,a=pts[i],b=pts[i+1],x1=a[0]+(b[0]-a[0])*s/steps,y1=a[1]+(b[1]-a[1])*s/steps,x2=a[0]+(b[0]-a[0])*(s+1)/steps,y2=a[1]+(b[1]-a[1])*(s+1)/steps,w=w0+(w1-w0)*t;
 g.lineCap='round';if(pass==0){g.strokeStyle=OL;g.lineWidth=w+4}else if(pass==1){g.strokeStyle=c1;g.lineWidth=w}else{g.strokeStyle=c0;g.globalAlpha=.6;g.lineWidth=w*.4;x1-=w*.15;y1-=w*.15;x2-=w*.15;y2-=w*.15}
 g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.globalAlpha=1}}}};
const glow=(g,x,y,r,c,a)=>{g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a==null?.6:a;g.fillStyle=rg(g,x,y,0,r,c,'rgba(0,0,0,0)');g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()};
const eye=(g,x,y,r,c)=>{glow(g,x,y,r*3.2,c,.55);g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,r*.75,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x-r*.2,y-r*.15,r*.4,0,7);g.fill()};
const spike=(g,x,y,a,len,w,c0,c1)=>{const ca=Math.cos(a),sa=Math.sin(a);poly(g,[[x-sa*w,y+ca*w],[x+ca*len,y+sa*len],[x+sa*w,y-ca*w]],c0,c1)};
const shade=(g,cx,cy,rx)=>{g.save();g.globalAlpha=.38;g.fillStyle='#000';g.beginPath();g.ellipse(cx,cy,rx,rx*.16,0,0,7);g.fill();g.restore()};
let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const crack=(g,x,y,len,ang,c)=>{g.save();g.strokeStyle=c;g.lineWidth=1.6;g.shadowColor=c;g.shadowBlur=6;g.beginPath();g.moveTo(x,y);for(let i=0;i<len;i+=4){ang+=(rnd()-.5)*1.2;x+=Math.cos(ang)*4;y+=Math.sin(ang)*4;g.lineTo(x,y)}g.stroke();g.restore()};
const gear=(g,cx,cy,r,c0,c1,n)=>{const p=[];for(let i=0;i<n*2;i++){const a=i/(n*2)*6.2832,rr=i%2?r*.82:r*1.08;p.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr])}poly(g,p,c0,c1);blob(g,cx,cy,r*.42,r*.42,'#3a3a44','#14141a')};
const PAINT={
// ---------- Titans (176 x 176)
ymir:g=>{seed=11;shade(g,88,168,62);
 limb(g,70,118,66,156,24,'#e8f6ff','#7fa8d8');limb(g,106,118,110,156,24,'#e8f6ff','#7fa8d8');blob(g,64,162,17,8,'#cfe8ff','#5f88b8');blob(g,112,162,17,8,'#cfe8ff','#5f88b8');
 poly(g,[[46,64],[130,64],[120,128],[56,128]],'#e6f4ff','#6f9ad0');poly(g,[[64,76],[112,76],[106,114],[70,114]],'#b8daf8','#4f7fb8');for(let i=0;i<4;i++){g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.4;g.beginPath();g.moveTo(68+i*12,78);g.lineTo(72+i*9,112);g.stroke()}
 glow(g,88,94,22,'#40a0ff',.7);blob(g,88,94,8,8,'#ffffff','#3090f0');
 limb(g,46,78,34,120,19,'#eef8ff','#86aedc');blob(g,33,128,14,13,'#f0faff','#7aa4d4');
 limb(g,132,78,144,118,19,'#eef8ff','#86aedc');blob(g,145,124,14,13,'#f0faff','#7aa4d4');
 limb(g,145,122,152,64,6,'#b08a5a','#6a4a2a');poly(g,[[140,58],[168,50],[172,84],[148,80]],'#f0fbff','#5f8fc8');poly(g,[[150,62],[164,58],[166,74]],'#ffffff','#a8d0f0',false);
 blob(g,44,70,19,15,'#f2fbff','#7aa4d8');blob(g,132,70,19,15,'#f2fbff','#7aa4d8');
 for(const s of[[36,58,-2.3,26],[44,54,-1.8,30],[128,54,-1.3,30],[136,58,-.85,26]])spike(g,s[0],s[1],s[2],s[3],7,'#ffffff','#8ab8e8');
 blob(g,88,44,24,22,'#f0f8ff','#92b8e0');
 for(let i=-3;i<=3;i++)spike(g,88+i*9,30,-1.5708+i*.2,18+(3-Math.abs(i))*4,5,'#ffffff','#7fb0e8');
 for(let i=-5;i<=5;i++){const h=16+Math.abs(5-Math.abs(i))*2.5;poly(g,[[88+i*4.4-2.4,56],[88+i*4.4+2.4,56],[88+i*4.4,56+h]],'#ffffff','#9cc8ee')}
 g.strokeStyle='#1a2a44';g.lineWidth=3;g.beginPath();g.moveTo(72,37);g.lineTo(84,41);g.moveTo(104,37);g.lineTo(92,41);g.stroke();eye(g,80,44,3.4,'#60c8ff');eye(g,96,44,3.4,'#60c8ff');
 glow(g,88,158,64,'#a8d8ff',.22)},
surtr:g=>{seed=23;shade(g,88,168,62);
 limb(g,70,118,66,156,26,'#4a3030','#1a1010');limb(g,106,118,110,156,26,'#4a3030','#1a1010');blob(g,64,162,18,8,'#3a2626','#120a0a');blob(g,112,162,18,8,'#3a2626','#120a0a');
 poly(g,[[44,62],[132,62],[122,128],[54,128]],'#4a3434','#140c0c');
 for(let i=0;i<9;i++)crack(g,50+rnd()*76,70+rnd()*52,22+rnd()*20,rnd()*6.28,'#ff8a20');
 glow(g,88,96,28,'#ff6a10',.75);blob(g,88,96,10,10,'#fff0a0','#ff6a10');
 limb(g,44,76,30,120,21,'#4a3434','#160e0e');blob(g,29,128,15,14,'#3a2a2a','#120a0a');crack(g,26,120,14,1.2,'#ff8a20');
 limb(g,132,76,144,116,21,'#4a3434','#160e0e');blob(g,145,122,15,14,'#3a2a2a','#120a0a');
 limb(g,145,120,150,118,9,'#7a5a3a','#3a2a1a');poly(g,[[141,126],[150,22],[162,126]],'#fff2a0','#ff5a10');poly(g,[[146,110],[150,40],[156,110]],'#ffffff','#ffd060',false);
 for(let i=0;i<7;i++){const y=112-i*14;glow(g,150+Math.sin(i*1.7)*5,y,13,'#ff7a20',.55);poly(g,[[144,y+4],[150+Math.sin(i)*6,y-16],[156,y+4]],'#ffe070','#ff5a10',false)}
 poly(g,[[134,124],[166,124],[166,130],[134,130]],'#c8982a','#6a4a10');
 blob(g,42,66,20,16,'#4a3434','#140c0c');blob(g,134,66,20,16,'#4a3434','#140c0c');for(const s of[[34,54,-2.3,24],[44,50,-1.7,28],[132,50,-1.4,28],[142,54,-.8,24]])spike(g,s[0],s[1],s[2],s[3],7,'#6a4a44','#1a1010');
 blob(g,88,44,23,21,'#4a3434','#150d0d');
 for(let i=-5;i<=5;i++){const h=18+Math.abs(5-Math.abs(i))*5+rnd()*8;glow(g,88+i*7,30,14,'#ff7a20',.5);poly(g,[[88+i*7-5,34],[88+i*7+rnd()*6-3,34-h],[88+i*7+5,34]],'#ffe070','#ff4a10',false)}
 spike(g,70,28,-2.6,26,6,'#d8c8b0','#4a3a2a');spike(g,106,28,-.55,26,6,'#d8c8b0','#4a3a2a');
 eye(g,80,42,3.8,'#ffe040');eye(g,96,42,3.8,'#ffe040');g.strokeStyle='#ff8a20';g.lineWidth=2.4;g.shadowColor='#ff8a20';g.shadowBlur=8;g.beginPath();g.moveTo(78,54);g.quadraticCurveTo(88,60,98,54);g.stroke();g.shadowBlur=0;
 glow(g,88,160,60,'#ff6a10',.22)},
apophis:g=>{seed=37;shade(g,88,168,66);
 for(let i=0;i<4;i++){const y=154-i*14,rx=66-i*7;blob(g,88,y,rx,17,i%2?'#5ac06a':'#3e9a4e',i%2?'#1e5a30':'#1a4a28');
  for(let k=-5;k<=5;k++){g.strokeStyle='rgba(255,240,170,.5)';g.lineWidth=1.4;g.beginPath();g.moveTo(88+k*rx/5.6,y+4);g.lineTo(88+k*rx/5.4,y+13);g.stroke()}}
 curve(g,[[88,118],[116,104],[60,88],[104,66],[88,48]],30,18,'#7ad88a','#2a7a3e');
 for(let i=0;i<14;i++){const t=i/14,x=88+Math.sin(t*9)*22,y=118-t*66;g.fillStyle='rgba(20,60,30,.35)';g.beginPath();g.arc(x+4,y,3,0,7);g.fill()}
 g.beginPath();g.ellipse(88,40,38,30,0,0,7);g.fillStyle=rg(g,80,28,4,44,'#6acb7a','#1a5a2e');g.fill();g.lineWidth=2;g.strokeStyle=OL;g.stroke();
 for(const s of[-1,1]){poly(g,[[88+s*14,22],[88+s*30,40],[88+s*24,60],[88+s*8,52]],'#c8f060','#3a8a30',false);eye(g,88+s*34,40,0,'#000')}
 g.fillStyle='#ffe060';for(const s of[-1,1]){g.beginPath();g.ellipse(88+s*22,42,9,7,0,0,7);g.fill()}
 blob(g,88,48,17,15,'#86e096','#2a7a3e');
 eye(g,80,44,4,'#ffe040');eye(g,96,44,4,'#ffe040');g.fillStyle='#0a1a0a';g.fillRect(79,42,2,5);g.fillRect(95,42,2,5);
 poly(g,[[78,58],[80,72],[83,58]],'#ffffff','#d8d8c0');poly(g,[[93,58],[96,72],[98,58]],'#ffffff','#d8d8c0');
 g.strokeStyle='#ff3a50';g.lineWidth=2;g.beginPath();g.moveTo(88,60);g.lineTo(88,72);g.lineTo(82,78);g.moveTo(88,72);g.lineTo(94,78);g.stroke();
 g.fillStyle='#8aff6a';for(const p of[[79,76],[97,76],[80,90]]){g.beginPath();g.ellipse(p[0],p[1],2,3.4,0,0,7);g.fill()}
 glow(g,88,150,70,'#5aff8a',.16)},
cronus:g=>{seed=41;shade(g,88,168,60);
 glow(g,88,58,56,'#ffd23a',.35);g.strokeStyle='#ffd23a';g.lineWidth=5;g.beginPath();g.arc(88,58,44,0,7);g.stroke();g.strokeStyle='#8a6a10';g.lineWidth=1.5;g.beginPath();g.arc(88,58,49,0,7);g.stroke();g.beginPath();g.arc(88,58,39,0,7);g.stroke();
 for(let i=0;i<12;i++){const a=i/12*6.2832;g.strokeStyle='#fff0a0';g.lineWidth=i%3?1.6:3;g.beginPath();g.moveTo(88+Math.cos(a)*36,58+Math.sin(a)*36);g.lineTo(88+Math.cos(a)*43,58+Math.sin(a)*43);g.stroke()}
 g.strokeStyle='#fff0a0';g.lineWidth=2.4;g.beginPath();g.moveTo(88,58);g.lineTo(88+Math.cos(-1.2)*30,58+Math.sin(-1.2)*30);g.moveTo(88,58);g.lineTo(88+Math.cos(.7)*22,58+Math.sin(.7)*22);g.stroke();
 poly(g,[[62,70],[114,70],[142,162],[34,162]],'#5a4a78','#14101e');
 poly(g,[[76,70],[100,70],[110,162],[66,162]],'#3a2e54','#0e0a18',false);
 for(const y of[104,124,146]){const w=(y-70)*.5+22;poly(g,[[88-w,y],[88+w,y],[88+w+3,y+7],[88-w-3,y+7]],'#f0cc50','#8a6a10')}
 poly(g,[[78,84],[98,84],[88,96]],'#ffe890','#a8801a');poly(g,[[88,96],[78,108],[98,108]],'#ffe890','#a8801a');g.fillStyle='#fff8d0';g.fillRect(86,98,4,8);
 blob(g,88,54,23,26,'#4a3e68','#120e1c');blob(g,88,58,15,17,'#0c0814','#06040a');eye(g,81,56,3,'#ffd23a');eye(g,95,56,3,'#ffd23a');
 blob(g,54,108,9,9,'#d8c8e8','#7a6a98');blob(g,124,100,9,9,'#d8c8e8','#7a6a98');
 limb(g,124,104,142,40,5,'#b08a5a','#5a3a1a');g.beginPath();g.moveTo(142,40);g.quadraticCurveTo(170,24,138,18);g.quadraticCurveTo(156,30,138,42);g.closePath();g.fillStyle=lg(g,120,18,170,44,'#f4f4ff','#8a8aa8');g.fill();g.lineWidth=2;g.strokeStyle=OL;g.stroke();
 g.fillStyle='#ffd23a';for(let i=0;i<10;i++){g.globalAlpha=1-i/11;g.fillRect(52+Math.sin(i)*3,116+i*5,2,2)}g.globalAlpha=1},
tiamat:g=>{seed=53;shade(g,88,168,64);
 poly(g,[[56,124],[4,66],[22,96],[18,74],[36,106],[40,88],[60,112]],'#6a3a9a','#2a1240');poly(g,[[120,124],[172,66],[154,96],[158,74],[140,106],[136,88],[116,112]],'#6a3a9a','#2a1240');
 for(const s of[-1,1]){g.strokeStyle='#b890e8';g.lineWidth=2;g.beginPath();g.moveTo(88+s*30,118);g.lineTo(88+s*78,70);g.moveTo(88+s*30,118);g.lineTo(88+s*70,92);g.stroke()}
 curve(g,[[122,146],[150,150],[160,138],[156,122]],12,5,'#9a5ad0','#4a2a6a');spike(g,156,122,-1.6,14,5,'#ffd23a','#a07a10');
 blob(g,66,156,15,9,'#7a4aa8','#2a1640');blob(g,110,156,15,9,'#7a4aa8','#2a1640');
 blob(g,88,130,48,32,'#a868e0','#3a1e56');for(let i=0;i<5;i++){g.strokeStyle='rgba(255,220,255,.35)';g.lineWidth=2;g.beginPath();g.arc(88,138,14+i*7,.2,2.9);g.stroke()}
 const H=[[28,58,'#ff6a6a'],[56,34,'#6aaaff'],[88,22,'#ffd23a'],[120,34,'#6aff9a'],[148,58,'#c070ff']];
 H.forEach((h,i)=>{const mx=(88+h[0])/2+(i-2)*-6,my=(108+h[1])/2+14;curve(g,[[88+(i-2)*8,112],[mx,my],[h[0],h[1]+8]],17,13,'#b070e8','#4a2a70')});
 H.forEach((h,i)=>{const x=h[0],y=h[1],d=(i-2)*.22;blob(g,x,y,14,11,'#c890f0','#4a2a70');poly(g,[[x-10+d*20,y+2],[x+10+d*20,y+2],[x+8+d*20,y+14],[x-8+d*20,y+14]],'#b070e8','#3a2058');
  spike(g,x-8,y-8,-2.2,14,3.4,'#f2e8c8','#6a5a3a');spike(g,x+8,y-8,-.95,14,3.4,'#f2e8c8','#6a5a3a');eye(g,x-5,y-1,2.6,h[2]);eye(g,x+5,y-1,2.6,h[2]);
  g.fillStyle='#fff';g.fillRect(x-5,y+12,2,4);g.fillRect(x+3,y+12,2,4);glow(g,x,y+14,18,h[2],.35)});
 glow(g,88,140,50,'#c070ff',.2)},
// ---------- dungeon bosses (136 x 136)
regent:g=>{seed=61;shade(g,68,130,48);
 poly(g,[[34,58],[102,58],[118,128],[18,128]],'#8a1a14','#2a0606');poly(g,[[44,58],[92,58],[98,128],[38,128]],'#c8301e','#3a0808',false);for(let i=0;i<8;i++)crack(g,24+rnd()*88,80+rnd()*44,14+rnd()*10,1.5+rnd()*.8,'#ffb040');
 limb(g,54,96,52,124,16,'#3a2424','#120808');limb(g,82,96,84,124,16,'#3a2424','#120808');
 poly(g,[[46,52],[90,52],[84,100],[52,100]],'#4a3030','#120808');glow(g,68,76,18,'#ff7a20',.8);blob(g,68,76,7,7,'#fff0a0','#ff6a10');
 limb(g,48,58,30,92,14,'#4a3030','#160c0c');limb(g,88,58,108,88,14,'#4a3030','#160c0c');blob(g,29,96,9,9,'#4a3030','#120808');blob(g,109,92,9,9,'#4a3030','#120808');
 limb(g,109,92,114,28,4,'#ffd23a','#8a6a10');glow(g,114,24,18,'#ff7a20',.7);blob(g,114,24,8,8,'#fff0a0','#ff5a10');
 blob(g,68,38,18,17,'#4a3030','#140a0a');
 for(let i=0;i<5;i++){const a=-1.57+(i-2)*.42;poly(g,[[68+Math.cos(a)*10-4,30],[68+Math.cos(a)*22,18-Math.abs(i-2)*-3-8+Math.abs(i-2)*4],[68+Math.cos(a)*10+4,30]],'#ffe070','#c8982a')}
 g.fillStyle='#ffd23a';g.fillRect(50,28,36,5);for(const x of[54,68,82]){g.fillStyle='#ff4a20';g.beginPath();g.arc(x,30,2.2,0,7);g.fill()}
 for(let i=0;i<5;i++){const x=54+i*7;glow(g,x,24,9,'#ff7a20',.6);poly(g,[[x-3,24],[x+rnd()*4-2,8-rnd()*8],[x+3,24]],'#ffe070','#ff4a10',false)}
 eye(g,61,42,3,'#ffe040');eye(g,75,42,3,'#ffe040')},
horror:g=>{seed=71;shade(g,68,130,44);
 for(let i=0;i<7;i++){const a=.35+i*.4,x0=68+Math.cos(a)*30,sx=68+Math.cos(a)*56,sy=112+Math.sin(a)*14;curve(g,[[x0,100],[68+Math.cos(a)*46,118],[sx,Math.min(128,sy+10)]],13,5,'#3a3058','#120e22');g.fillStyle='#8a80c0';for(let k=0;k<3;k++){g.beginPath();g.arc(68+Math.cos(a)*(38+k*7),110+k*6,1.4,0,7);g.fill()}}
 blob(g,68,64,44,42,'#3a3058','#0a0814');
 for(let i=0;i<10;i++){g.strokeStyle='rgba(120,100,200,.35)';g.lineWidth=1.5;g.beginPath();const a=i/10*6.28;g.moveTo(68+Math.cos(a)*40,64+Math.sin(a)*38);g.lineTo(68+Math.cos(a+.4)*22,64+Math.sin(a+.4)*20);g.stroke()}
 glow(g,68,64,40,'#8a80ff',.25);blob(g,68,64,26,24,'#ffffff','#b8b0d8');g.strokeStyle='#e06a6a';g.lineWidth=1.2;for(let i=0;i<9;i++){const a=i/9*6.28;g.beginPath();g.moveTo(68+Math.cos(a)*25,64+Math.sin(a)*23);g.lineTo(68+Math.cos(a)*14,64+Math.sin(a)*13);g.stroke()}
 blob(g,68,64,13,12,'#6a8aff','#1a2a8a');blob(g,68,64,6,9,'#05030a','#000');g.fillStyle='#fff';g.beginPath();g.arc(64,59,2.4,0,7);g.fill();
 g.strokeStyle='#4a4468';g.lineWidth=2;g.beginPath();g.moveTo(68,22);g.lineTo(68,8);g.stroke();glow(g,68,8,16,'#ffee99',.8);blob(g,68,8,4,4,'#ffffff','#ffd23a')},
gearwright:g=>{seed=83;shade(g,68,130,50);
 limb(g,50,96,46,126,14,'#8a8a96','#3a3a44');limb(g,86,96,90,126,14,'#8a8a96','#3a3a44');blob(g,44,128,12,6,'#6a6a76','#22222a');blob(g,92,128,12,6,'#6a6a76','#22222a');
 poly(g,[[32,48],[104,48],[98,100],[38,100]],'#b08a3a','#3a2a0a');poly(g,[[42,56],[94,56],[90,94],[46,94]],'#7a7a88','#22222a');
 for(const p of[[46,60],[90,60],[46,90],[90,90]]){g.fillStyle='#d8d8e0';g.beginPath();g.arc(p[0],p[1],2.2,0,7);g.fill()}
 glow(g,68,76,22,'#ff7a20',.8);g.beginPath();g.arc(68,76,12,0,7);g.fillStyle='#1a0a06';g.fill();g.lineWidth=2;g.strokeStyle='#5a5a66';g.stroke();blob(g,68,76,8,8,'#fff0a0','#ff5a10');
 gear(g,26,50,15,'#d8b060','#7a5a1a',9);gear(g,110,50,15,'#d8b060','#7a5a1a',9);gear(g,68,106,10,'#b89040','#5a4010',8);
 limb(g,26,60,14,96,11,'#9a9aa6','#3a3a44');limb(g,110,60,122,96,11,'#9a9aa6','#3a3a44');
 for(const s of[[14,98,-1],[122,98,1]]){poly(g,[[s[0],s[1]],[s[0]+s[2]*8,s[1]+14],[s[0]+s[2]*2,s[1]+10],[s[0]-s[2]*6,s[1]+14]],'#c8c8d4','#3a3a44')}
 poly(g,[[46,32],[90,32],[94,50],[42,50]],'#9a9aa8','#2a2a32');g.fillStyle='#0a0a10';g.fillRect(50,38,36,7);eye(g,58,41.5,3,'#ff4030');eye(g,78,41.5,3,'#ff4030');
 poly(g,[[56,12],[62,12],[62,32],[56,32]],'#6a6a76','#22222a');g.fillStyle='rgba(200,200,210,.4)';for(let i=0;i<4;i++){g.beginPath();g.arc(59+i*2,8-i*5,4+i,0,7);g.fill()}},
// ---------- bosses of the new dungeons
thornqueen:g=>{seed=91;shade(g,68,130,46);
 poly(g,[[52,62],[84,62],[120,130],[16,130]],'#2a5a34','#0a2412');for(let i=0;i<9;i++){const x=24+i*11;curve(g,[[x,128],[x+(i%2?4:-4),100],[54+i*3,68]],5,2,'#4a9a54','#1e5a2a')}
 for(let i=0;i<10;i++){const x=20+rnd()*96,y=84+rnd()*44;spike(g,x,y,-1.57+(rnd()-.5)*1.2,8+rnd()*6,2.4,'#c8b898','#4a3a22')}
 for(const p of[[44,112],[92,108],[68,120],[30,122],[106,124],[58,96]]){g.fillStyle='#ff6aa8';g.beginPath();g.arc(p[0],p[1],5,0,7);g.fill();g.fillStyle='#ffc0dc';g.beginPath();g.arc(p[0]-1,p[1]-1,2.4,0,7);g.fill()}
 limb(g,56,66,34,96,9,'#b8e0b0','#5a9a6a');limb(g,80,66,104,92,9,'#b8e0b0','#5a9a6a');curve(g,[[34,96],[20,110],[26,124]],5,2,'#4a9a54','#1e5a2a');curve(g,[[104,92],[122,104],[116,124]],5,2,'#4a9a54','#1e5a2a');
 poly(g,[[56,56],[80,56],[78,70],[58,70]],'#3a8a48','#0a2412');blob(g,68,44,13,14,'#dff4d8','#86b48a');
 g.fillStyle='#7a3a5a';g.beginPath();g.ellipse(68,30,15,9,0,Math.PI,0);g.fill();
 for(const s of[-1,1]){curve(g,[[68+s*8,28],[68+s*20,14],[68+s*28,4]],4,2,'#8a6a4a','#3a2a18');curve(g,[[68+s*18,16],[68+s*30,18],[68+s*36,10]],3,1.4,'#8a6a4a','#3a2a18');curve(g,[[68+s*24,10],[68+s*20,2],[68+s*26,-2]],2.4,1.2,'#8a6a4a','#3a2a18');
  for(const p of[[68+s*28,4],[68+s*36,10],[68+s*26,0]]){g.fillStyle='#ff8ac0';g.beginPath();g.arc(p[0],Math.max(5,p[1]+3),4,0,7);g.fill()}}
 eye(g,62,45,2.6,'#ff4aa0');eye(g,74,45,2.6,'#ff4aa0');g.strokeStyle='#a03a6a';g.lineWidth=1.8;g.beginPath();g.moveTo(63,53);g.quadraticCurveTo(68,56,73,53);g.stroke();
 glow(g,68,124,56,'#ff8ac0',.16)},
stargazer:g=>{seed=97;shade(g,68,130,44);
 glow(g,68,58,56,'#7a8aff',.28);g.lineWidth=2;for(let k=0;k<3;k++){g.strokeStyle=['#c8d2ff','#ffd988','#9affea'][k];g.beginPath();g.ellipse(68,58,50-k*6,14+k*14,k*.9,0,7);g.stroke()}
 g.fillStyle='#fff';for(let i=0;i<10;i++){const a=i/10*6.28+.3;g.beginPath();g.arc(68+Math.cos(a)*50,58+Math.sin(a)*50*.9,2,0,7);g.fill()}
 poly(g,[[46,54],[90,54],[112,130],[24,130]],'#242a6a','#0a0c2a');poly(g,[[56,54],[80,54],[88,130],[48,130]],'#181c4a','#06081c',false);
 g.fillStyle='#fff6c8';for(let i=0;i<22;i++){const x=30+rnd()*76,y=64+rnd()*62;g.globalAlpha=.4+rnd()*.6;g.fillRect(Math.round(x),Math.round(y),rnd()<.3?2:1,rnd()<.3?2:1)}g.globalAlpha=1;
 g.strokeStyle='rgba(200,220,255,.55)';g.lineWidth=1;g.beginPath();g.moveTo(44,80);g.lineTo(62,96);g.lineTo(74,84);g.lineTo(92,104);g.lineTo(84,122);g.stroke();
 poly(g,[[46,56],[90,56],[82,68],[54,68]],'#ffd988','#8a6a1a');
 blob(g,68,42,17,19,'#2a3080','#0a0c2a');blob(g,68,46,11,12,'#05061a','#010108');eye(g,62,45,3.2,'#ffffff');eye(g,74,45,3.2,'#ffffff');
 blob(g,42,92,8,8,'#d8d2f0','#7a76a8');blob(g,96,84,8,8,'#d8d2f0','#7a76a8');
 limb(g,98,86,108,24,4,'#c8a868','#5a4018');g.beginPath();g.arc(108,18,12,.9,5.4);g.lineWidth=5;g.strokeStyle=OL;g.stroke();g.lineWidth=3;g.strokeStyle='#ffe8a0';g.stroke();glow(g,108,18,16,'#ffe8a0',.6)},
ravana:g=>{seed=101;shade(g,68,130,50);
 limb(g,52,98,48,126,16,'#3a4a9a','#14183a');limb(g,84,98,88,126,16,'#3a4a9a','#14183a');blob(g,46,128,13,6,'#28307a','#0c1030');blob(g,90,128,13,6,'#28307a','#0c1030');
 poly(g,[[36,60],[100,60],[94,106],[42,106]],'#4a5ac0','#141a44');poly(g,[[44,66],[92,66],[88,100],[48,100]],'#ffd23a','#8a6a10',false);for(let i=0;i<5;i++){g.strokeStyle='#8a6a10';g.lineWidth=1.4;g.beginPath();g.moveTo(52+i*8,68);g.lineTo(52+i*8,98);g.stroke()}
 const A=[[34,64,8,88,-1],[34,78,14,108,-1],[102,64,128,88,1],[102,78,122,108,1],[38,90,30,112,-1],[98,90,106,112,1]];
 A.forEach((a,i)=>{limb(g,a[0],a[1],a[2],a[3],9,'#7a8ae0','#2a3480')});
 poly(g,[[6,84],[12,34],[16,84]],'#f0f4ff','#7a82a8');poly(g,[[124,84],[130,40],[136,84]],'#f0f4ff','#7a82a8');g.lineWidth=2.4;g.strokeStyle='#ffd23a';g.beginPath();g.moveTo(10,102);g.lineTo(18,102);g.moveTo(118,104);g.lineTo(126,104);g.stroke();
 blob(g,26,112,7,9,'#7a8ae0','#2a3480');limb(g,112,108,112,128,5,'#8a6a3a','#3a2a18');blob(g,112,132,9,7,'#ffd23a','#8a6a10');
 g.lineWidth=3;g.strokeStyle='#c8982a';g.beginPath();g.arc(124,112,10,-1,2.2);g.stroke();
 const hd=[[68,26,10],[48,34,8],[88,34,8],[32,48,7],[104,48,7],[56,14,7],[80,14,7],[40,24,6],[96,24,6]];
 hd.forEach((h,i)=>{if(i)blob(g,h[0],h[1],h[2],h[2]*1.1,'#7a8ae0','#2a3480')});
 poly(g,[[26,48],[110,48],[100,62],[36,62]],'#3a4aa0','#141a44',false);
 blob(g,68,40,17,18,'#8a9af0','#2e3a90');
 hd.forEach((h,i)=>{const s=i?h[2]/10:1.4;eye(g,h[0]-3*s,h[1],1.8*s,'#ff5a3a');eye(g,h[0]+3*s,h[1],1.8*s,'#ff5a3a');if(i){g.fillStyle='#ffd23a';g.fillRect(h[0]-h[2]*.7,h[1]-h[2]*1.1,h[2]*1.4,2)}});
 for(let i=-3;i<=3;i++)poly(g,[[68+i*5-3,22],[68+i*5,8-(3-Math.abs(i))*-3-8+Math.abs(i)*2],[68+i*5+3,22]],'#ffe070','#a8801a');g.fillStyle='#ff4a30';g.beginPath();g.arc(68,22,3,0,7);g.fill();
 g.fillStyle='#fff';g.fillRect(62,50,2,5);g.fillRect(72,50,2,5);glow(g,68,90,40,'#ffd23a',.12)}
};
const pix=(a,f)=>{const w=Math.floor(a.width/f),h=Math.floor(a.height/f),s=document.createElement('canvas');s.width=w;s.height=h;const g=s.getContext('2d');g.imageSmoothingEnabled=true;g.drawImage(a,0,0,w,h);
 const d=g.getImageData(0,0,w,h).data,ow=w+2,oh=h+2,o=document.createElement('canvas');o.width=ow;o.height=oh;const og=o.getContext('2d'),od=og.createImageData(ow,oh),E=new Uint8Array(ow*oh);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3]<120)continue;const j=((y+1)*ow+x+1)*4;for(let k=0;k<3;k++)od.data[j+k]=Math.min(255,Math.round(d[i+k]/51)*51);od.data[j+3]=255;E[(y+1)*ow+x+1]=1}
 for(let y=0;y<oh;y++)for(let x=0;x<ow;x++){if(E[y*ow+x])continue;let n=0;for(let dy=-1;dy<=1&&!n;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<ow&&Y<oh&&E[Y*ow+X]){n=1;break}}if(n){const j=(y*ow+x)*4;od.data[j]=10;od.data[j+1]=8;od.data[j+2]=16;od.data[j+3]=255}}
 og.putImageData(od,0,0);o.f=f;return o};
const SIZE={ymir:[176,176],surtr:[176,176],apophis:[176,176],cronus:[176,176],tiamat:[176,176],regent:[136,136],horror:[136,136],gearwright:[136,136],thornqueen:[136,136],stargazer:[136,136],ravana:[136,136]};
const cache=Object.create(null),failed=[];
for(const id in PAINT){try{const s=SIZE[id],big=mk(s[0],s[1],PAINT[id]),a=pix(big,3),h=mk(a.width,a.height,(g)=>{g.drawImage(a,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='#fff';g.fillRect(0,0,a.width,a.height)});h.f=3;cache[id]=[a,h]}catch(e){failed.push(id+':'+e.message)}}
const prev=spr;
spr=function(id,x,y,k,flip,bob,flash,fr,dir,atk){const pair=cache[id];if(!pair||k<2||HEROW.has(id))return prev.apply(this,arguments);
 const im=pair[flash?1:0],ph=T*2.0+x*.013+y*.007,br=Math.sin(ph),sz=Math.max(.7,Math.min(1.3,k/2.6))*(im.width>55?1.06:1),size=sz*(im.f||1);
 ctx.save();ctx.translate(Math.round(x),Math.round(y+(bob||0)+12*sz));ctx.scale((flip?-1:1)*size*(1-.016*br),size*(1+.022*br));ctx.imageSmoothingEnabled=false;ctx.drawImage(im,-Math.round(im.width/2),-im.height);ctx.restore()};
try{for(const id of['thornqueen','stargazer','ravana'])if(typeof addFull==='function'&&ART[id]===undefined)addFull(id,['..aaaa..','.aaaaaa.','aaaaaaaa','aaabbaaa','.aaaaaa.','..bbbb..'],['#8a8aaa','#3a3a5a','#ffd23a'])}catch(e){}
globalThis.BOSSART={ids:Object.keys(cache),failed,cache};
})();
