// visuals.js v24: Reaper and Tidecaller get fully hand-drawn, one-of-a-kind sprites (no template heads, no orbs); souls live in a lantern, the tide lives at their feet
(function(){
const REV=['......bb','....bbbb','...bbbbb','..bbbbbb','.bbbbbbb','.bbbkraa','.bbbaaaa','.bbbaakb','..bbbaaa','...bbbbc'].concat(['bbbbbbcc','bbbbbbbc','abbbbbbb','.bbbcbbb','.bbbbbbb','bb.bb.b.']);
const SEL=['..c..ccc','..cc.ccc','..ccbbbb','.ccbbbbb','.cbbaaaa','ccbbykaa','.cbbaaaa','..bbabab','...bbaaa','....bbcc'].concat(['.ccbbbbb','ccbbcbcb','.bbcbcbc','..bcbcbc','..bbcbcb','.bcbbcbb']);
REV.concat(SEL).forEach(r=>{if(r.length!=8)throw new Error('row '+r)});
ART.revenant=mir(REV);HEAD.revenant=REV.slice(0,10);COL.revenant=['#d8d0c0','#1c1226','#b070ff'];
ART.selkie=mir(SEL);HEAD.selkie=SEL.slice(0,10);COL.selkie=['#8fd8e8','#14407a','#40e0c8'];
COSF.revenant=(d,px,sy)=>{const B='#d8d0c0',D='#1c1226',C='#b070ff',G='#8a8a98';
 if(d=='down'){[[1,9],[2,9],[3,9],[1,10],[3,10],[2,11]].forEach(p=>px(p[0],p[1],B));px(2,10,D);px(0,8,C);px(4,8,C);[[4,11],[5,12],[6,13],[7,14],[8,15]].forEach((p,i)=>px(p[0],p[1],i%2?G:'#5a5a68'));px(9,3,C);px(10,3,C)}
 else if(d=='side'){for(let y=8;y<=14;y++){px(2,y,D);px(3,y+(y>11?1:0),'#2a1a3a')}[[5,9],[5,10],[6,9]].forEach(p=>px(p[0],p[1],B));px(7,11,C)}
 else{for(let y=2;y<=11;y++)px(7,y,'#2a1a3a');px(8,2,'#2a1a3a');px(7,5,C);px(8,5,C);for(let y=10;y<=14;y++)px(4+(y%2),y,'#2a1a3a')}};
COSF.selkie=(d,px,sy)=>{const K='#2a9a6a',K2='#5ac88a',T='#40e0c8',W='#fff0e8';
 if(d=='down'){for(let y=10;y<=15;y++){px(1+(y%2),y,y%2?K:K2);px(0+((y+1)%2),y,K)}px(13,10,W);px(14,10,'#ffd8e8');px(13,9,'#fff');px(7,9,T);px(8,9,T)}
 else if(d=='side'){for(let y=2;y<=9;y++){px(2,y,T);px(3,y,y%2?T:'#2a9a8a');if(y<6)px(1,y+2,T)}for(let y=10;y<=15;y++)px(2+(y%2),y,y%2?K:K2);px(4,10,W)}
 else{for(let y=0;y<=9;y++){px(7,y,T);px(8,y,T)}px(6,3,T);px(9,3,T);px(6,6,T);px(9,6,T);for(let y=10;y<=15;y++){px(3+(y%2),y,K);px(12-(y%2),y,K2)}}};
const wl31=wl;
wl=function(t,gc){const a=[],P1=(u,v,c)=>a.push([u,v,c]);
 if(t=='scythe'){for(let u=-3;u<=9;u++)P1(u,0,u%4==0?'#7a6a58':'#4a3a2a');P1(3,0,'#d8d0c0');P1(6,0,'#d8d0c0');P1(8,1,'#7a1a8a');P1(8,2,'#7a1a8a');[[9,-1],[10,-2],[11,-3],[12,-3],[13,-2],[13,-1]].forEach(p=>P1(p[0],p[1],'#e8e8f4'));[[10,-1],[11,-2],[12,-2]].forEach(p=>P1(p[0],p[1],'#b8b8cc'));P1(13,-1,gc);P1(13,-2,gc);P1(12,-3,'#ffffff');return a}
 if(t=='trident'){for(let u=-2;u<=8;u++)P1(u,0,u%3==0?'#2a9a6a':'#7a5a3a');P1(8,0,gc);for(let v=-2;v<=2;v++)P1(9,v,'#d8e8f8');[[10,0],[11,0],[12,0],[10,-2],[11,-3],[10,2],[11,3]].forEach(p=>P1(p[0],p[1],'#eaf6ff'));P1(12,0,'#ffffff');P1(11,-3,gc);P1(11,3,gc);return a}
 return wl31(t,gc)};
// skins keep the unique silhouettes and swap the orb-like parts for real gear
const SKP2={revenant:[[['#e8e0cc','#1a1a22','#ff4040'],[['runes','#ff4040'],['flames','#ff4040','#ffa0a0']]],[['#dfe4f8','#2a3060','#aab8ff'],[['halo','#ffffff'],['runes','#aab8ff']]],[['#b8c890','#3a4a22','#c8ff4a'],[['leaves','#c8ff4a'],['runes','#c8ff4a']]]],
 selkie:[[['#7ac8e0','#0a2a5a','#40ffe0'],[['tentacles','#2a8aaa']]],[['#f0c8b8','#c04a6a','#ffd0a0'],[['laurel','#ff8a8a'],['scarf','#ff8a8a']]],[['#c8d8e8','#2a3a5a','#ffee66'],[['scarf','#7ac0ff'],['runes','#ffee66']]]]};
for(const h in SKP2)SKB[h].forEach((s,i)=>{delete s.ht;delete s.bt;s.p=SKP2[h][i][0];s.x=SKP2[h][i][1]});
for(const k in SP)if(k.startsWith('revenant')||k.startsWith('selkie'))delete SP[k];for(const k in FL)if(k.startsWith('revenant')||k.startsWith('selkie'))delete FL[k];
// souls live in a hip lantern + shoulder flames; tide lives in ripples at the feet
const dw31=drawWeapon;
drawWeapon=function(){const r=P&&P.c.id=='revenant',s=r?(P.souls||0):0;if(r)P.souls=0;try{dw31()}finally{if(r)P.souls=s}
 if(!P||!(mode=='realm'||mode=='dungeon'))return;
 if(r){const fx=P.face<0?1:-1,lx=P.x+fx*8,ly=P.y+3,f=s/10,sw=Math.sin(T*3)*1.2;ctx.save();
  ctx.fillStyle='#5a5a68';ctx.fillRect(lx,ly-5,1,3);ctx.fillStyle='#0a0610';ctx.fillRect(lx-3,ly-2,7,8);ctx.fillStyle='#2a2036';ctx.fillRect(lx-2,ly-1,5,6);
  if(s>0){const h=Math.max(1,Math.round(f*5));ctx.fillStyle='#b070ff';ctx.fillRect(lx-2,ly+5-h,5,h);ctx.fillStyle='#e8d0ff';ctx.fillRect(lx-1,ly+5-h,3,Math.max(1,h-2));ctx.globalAlpha=.12+.05*s;ctx.fillStyle='#b070ff';ctx.beginPath();ctx.arc(lx,ly+2,7+s,0,7);ctx.fill();ctx.globalAlpha=1}
  ctx.fillStyle='#d8d0c0';ctx.fillRect(lx-3,ly-2,7,1);ctx.fillRect(lx-3,ly+5,7,1);
  if(s>=3){for(let i=0;i<Math.min(4,s>>1);i++){const x=P.x+(i%2?5:-5)+sw*(i%2?1:-1),by=P.y-9,hh=3+((s+i)%3);ctx.fillStyle='#b070ff';ctx.fillRect(x,by-hh,2,hh);ctx.fillStyle='#e8d0ff';ctx.fillRect(x,by-hh,1,Math.max(1,hh-1))}}
  ctx.restore()}
 else if(P.c.id=='selkie'){const L=.5+.5*Math.sin(T*.7854),fl=L>.66;ctx.save();for(let k=0;k<2;k++){const ph=(T*.7+k*.5)%1,rx=6+L*8+ph*8,ry=rx*.38;ctx.globalAlpha=(1-ph)*(.25+.35*L);ctx.strokeStyle=fl?'#7affea':'#4ac8ff';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(P.x,P.y+7,rx,ry,0,0,7);ctx.stroke()}
  ctx.globalAlpha=.5;ctx.fillStyle=fl?'#9affee':'#2a7aff';const bx=Math.sin(T*3)*2;ctx.fillRect(P.x-9+bx,P.y+6-L*2,2,1);ctx.fillRect(P.x+7-bx,P.y+7-L*2,2,1);ctx.restore()}};
})();
