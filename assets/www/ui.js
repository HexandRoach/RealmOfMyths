function draw(){btns.length=0;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#0b2a4a';ctx.fillRect(0,0,W,H);
 const sx=(Math.random()-.5)*shake*10,sy=(Math.random()-.5)*shake*10;
 ctx.setTransform(Z,0,0,Z,Math.round(W/2-P.x*Z+sx),Math.round(H/2-P.y*Z+sy));
 const x0=Math.max(0,Math.floor((P.x-W/Z/2)/TS)-1),x1=Math.min(GW-1,Math.ceil((P.x+W/Z/2)/TS)+1),y0=Math.max(0,Math.floor((P.y-H/Z/2)/TS)-1),y1=Math.min(GW-1,Math.ceil((P.y+H/Z/2)/TS)+1),list=[];
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++)drawTile(tx,ty,ty*GW+tx,list);
 dr.forEach(d=>{const b=Math.sin(T*6+d.x)>0?-1:0;if(d.t=='hp'){ctx.fillStyle='#000';ctx.fillRect(d.x-4,d.y-4,8,8);ctx.fillStyle='#f33';ctx.fillRect(d.x-3,d.y-3,6,6);ctx.fillStyle='#fff';ctx.fillRect(d.x-1,d.y-2,2,1)}
  else if(d.t=='dport'){drawDPort(d)}
  else{shadow(d.x,d.y,10);spr(d.t=='pot'?'bag_pink':'bag_'+d.col,d.x,d.y,1.2,0,b)}});
 en.forEach(e=>list.push(e));NP.forEach(n=>list.push(n));if(mode=='nexus')NXD.forEach(d=>list.push(d));list.push(P);list.sort((a,b)=>a.y-b.y);
 list.forEach(o=>{if(o.ob)spr(o.ob,o.x,o.y-3,o.ob=='fountain'?2:1);
  else if(o==P){if(scene=='dead')return;const bob=P.mv&&Math.sin(T*16)>0?-1:0;shadow(P.x,P.y+3,18);spr(P.c.id,P.x,P.y-2,1,P.face<0,bob,P.hf>0||P.dash>0)}
  else if(o.dc)drawDeco(o);
  else if(o.ui){const hy=o.hid?-22:-41;if(!o.hid){shadow(o.x,o.y+3,18);spr(o.id,o.x,o.y-2,1.15,0,Math.sin(T*3+o.x)>0?-1:0)}ctx.font='bold 7px monospace';ctx.textAlign='center';ctx.fillStyle='#000';ctx.fillText(o.n,o.x+.5,o.y+hy+.5);ctx.fillStyle='#fd3';ctx.fillText(o.n,o.x,o.y+hy);if(o.ui=='quest'&&QS.some(q=>save.st[q.s]>=q.g&&!save.qd[q.id])){ctx.font='bold 12px monospace';ctx.fillStyle='#ff0';ctx.fillText('!',o.x,o.y-50+Math.sin(T*5)*2)}}
  else{const e=o,bob=Math.sin(T*8+e.ph)>0?-1:0,w=18*e.k;shadow(e.x,e.y+3,w);spr(e.id,e.x,e.y-2,e.k,P.x<e.x,bob,e.hf>0||(e.st>0&&Math.sin(T*30)>0)||e.cs==1);
   if(e.cs==1){ctx.font='bold 10px monospace';ctx.textAlign='center';ctx.fillStyle='#f33';ctx.fillText('!',e.x,e.y-w/2-2)}
   const by=e.y+w/2+1;ctx.fillStyle='#000';ctx.fillRect(e.x-10,by-1,20,4);ctx.fillStyle='#400';ctx.fillRect(e.x-9,by,18,2);ctx.fillStyle='#3d3';ctx.fillRect(e.x-9,by,18*Math.max(0,e.hp/e.mx),2);
   if(e.boss){ctx.font='bold 8px monospace';ctx.textAlign='center';ctx.fillStyle='#fd3';ctx.fillText(e.n.toUpperCase(),e.x,e.y-w/2-3)}}});
 pb.forEach(b=>{ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a);ctx.fillStyle='#000';ctx.fillRect(-b.sz*1.8-1,-b.sz*.8-1,b.sz*3.6+2,b.sz*1.6+2);ctx.fillStyle=b.col;ctx.fillRect(-b.sz*1.8,-b.sz*.8,b.sz*3.6,b.sz*1.6);ctx.restore()});
 eb.forEach(b=>{ctx.save();ctx.translate(b.x,b.y);ctx.rotate(T*8);ctx.fillStyle='#000';ctx.fillRect(-b.sz-1,-b.sz-1,b.sz*2+2,b.sz*2+2);ctx.fillStyle=b.col;ctx.fillRect(-b.sz,-b.sz,b.sz*2,b.sz*2);ctx.fillStyle='#fff';ctx.fillRect(-1,-1,2,2);ctx.restore()});
 pt.forEach(p=>{ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,2,2)});
 fxr.forEach(f=>{ctx.strokeStyle='#fff';ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,7);ctx.stroke()});
 ctx.font='bold 8px monospace';ctx.textAlign='center';ft.forEach(f=>{ctx.fillStyle='#000';ctx.fillText(f.s,f.x+.5,f.y+.5);ctx.fillStyle=f.c;ctx.fillText(f.s,f.x,f.y)});
 if(mode=='nexus')nexusFx();ctx.setTransform(1,0,0,1,0,0);hud()}
const shade=(c,f)=>{let h=c.replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16),m=v=>Math.max(0,Math.min(255,Math.round(v*f)));return 'rgb('+m(n>>16)+','+m(n>>8&255)+','+m(n&255)+')'};
const hpColor=v=>{const S=[[0,[224,36,36]],[.2,[234,58,34]],[.4,[240,138,30]],[.62,[230,207,44]],[.85,[86,207,62]],[1,[52,214,90]]];v=Math.max(0,Math.min(1,v));for(let i=1;i<S.length;i++)if(v<=S[i][0]){const a=S[i-1],b=S[i],t=(v-a[0])/(b[0]-a[0]||1),m=j=>Math.round(a[1][j]+(b[1][j]-a[1][j])*t);return '#'+[m(0),m(1),m(2)].map(n=>n.toString(16).padStart(2,'0')).join('')}return '#34d65a'};
const BARG=new Map();
const barPath=(x,y,w,h,c)=>{ctx.beginPath();ctx.moveTo(x+c,y);ctx.lineTo(x+w-c,y);ctx.lineTo(x+w,y+c);ctx.lineTo(x+w,y+h-c);ctx.lineTo(x+w-c,y+h);ctx.lineTo(x+c,y+h);ctx.lineTo(x,y+h-c);ctx.lineTo(x,y+c);ctx.closePath()};
const barIcon=(kind,x,y)=>{const R=(a,b,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x+a,y+b,w,h)};
 if(kind==='hp'){R(0,1,2,2,'#ffd6d6');R(3,1,2,2,'#ffd6d6');R(0,2,5,2,'#fff');R(1,4,3,1,'#fff');R(2,5,1,1,'#fff')}
 else{R(2,0,1,1,'#d8f0ff');R(1,1,3,1,'#fff');R(0,2,5,2,'#fff');R(1,4,3,1,'#cfeaff')}};
const bar=(x,y,w,h,v,c,t)=>{v=Math.max(0,Math.min(1,v||0));const key=x+','+y,now=performance.now();let s=BARG.get(key);if(!s){s={g:v,t:now};BARG.set(key,s)}
 const dt=Math.min(.1,(now-s.t)/1000);s.t=now;s.g=v>=s.g?v:Math.max(v,s.g-dt*.32);
 const thin=h<10,hp=c==='#e33',mp=c==='#38f';if(hp)c=hpColor(v);const fw=Math.round((w-2)*v),gw=Math.round((w-2)*s.g),low=hp&&v<.3&&v>0,pulse=.5+.5*Math.sin(now/170);
 ctx.save();
 if(low){ctx.shadowColor='rgba(255,40,40,'+(.35+.4*pulse)+')';ctx.shadowBlur=8}
 if(!low&&!thin&&fw>0){ctx.shadowColor=shade(c,1).replace('rgb(','rgba(').replace(')',',.5)');ctx.shadowBlur=7}
 barPath(x-2,y-2,w+4,h+4,thin?1:2);ctx.fillStyle='#05030a';ctx.fill();ctx.shadowBlur=0;ctx.shadowColor='transparent';
 const fg=ctx.createLinearGradient(0,y-2,0,y+h+2);fg.addColorStop(0,'#8a77a8');fg.addColorStop(.5,'#4b3d63');fg.addColorStop(1,'#241c33');barPath(x-1,y-1,w+2,h+2,thin?1:2);ctx.fillStyle=fg;ctx.fill();
 const bg=ctx.createLinearGradient(0,y,0,y+h);bg.addColorStop(0,'#05030a');bg.addColorStop(1,'#171123');ctx.fillStyle=bg;ctx.fillRect(x+1,y+1,w-2,h-2);
 ctx.save();ctx.beginPath();ctx.rect(x+1,y+1,w-2,h-2);ctx.clip();
 if(gw>fw){ctx.fillStyle='rgba(255,236,210,.85)';ctx.fillRect(x+1+fw,y+1,gw-fw,h-2)}
 if(fw>0){const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,shade(c,1.5));g.addColorStop(.45,shade(c,1.05));g.addColorStop(1,shade(c,.5));ctx.fillStyle=g;ctx.fillRect(x+1,y+1,fw,h-2);
  ctx.fillStyle='rgba(255,255,255,.28)';ctx.fillRect(x+1,y+1,fw,Math.max(1,Math.floor((h-2)/3)));ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(x+1,y+h-3,fw,2);
  if(!thin){const sh=((now/1400)%1)*(w+40)-20;ctx.save();ctx.beginPath();ctx.rect(x+1,y+1,fw,h-2);ctx.clip();ctx.fillStyle='rgba(255,255,255,'+(mp?.2:.12)+')';ctx.beginPath();ctx.moveTo(x+sh,y+h);ctx.lineTo(x+sh+8,y);ctx.lineTo(x+sh+14,y);ctx.lineTo(x+sh+6,y+h);ctx.closePath();ctx.fill();ctx.restore()}
  ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(x+fw,y+1,1,h-2);if(!thin){ctx.fillStyle='rgba(255,255,255,.14)';ctx.fillRect(x+1,y+Math.floor(h/2),fw,1)}}
 if(!thin){ctx.fillStyle='rgba(5,3,10,.45)';for(let k=1;k<4;k++)ctx.fillRect(x+Math.round(w*k/4),y+1,1,h-2)}
 ctx.restore();
 if(h>=11&&(hp||mp))barIcon(hp?'hp':'mp',x+5,y+Math.floor((h-6)/2));
 ctx.restore();
 if(t)txt(t,x+w/2+(h>=11&&(hp||mp)?5:0),y+h-2,Math.max(9,h-3),'#fff','center')};
function txt(s,x,y,sz,col,al){ctx.font='bold '+sz+'px monospace';ctx.textAlign=al||'left';ctx.fillStyle='#000';ctx.fillText(s,x+1,y+1);ctx.fillStyle=col||'#fff';ctx.fillText(s,x,y)}
function btn(x,y,w,h,fn){btns.push({x,y,w,h,fn})}
function button(x,y,w,h,label,fn,col,tc){ctx.fillStyle=col||'#3a2a52';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#a6f';ctx.strokeRect(x,y,w,h);txt(label,x+w/2,y+h/2+4,Math.min(11,h-6),tc||'#fff','center');btn(x,y,w,h,fn)}
function panel(title){const w=Math.min(W-16,540),h=Math.min(H-16,340),x=(W-w)/2,y=(H-h)/2;ctx.fillStyle='rgba(10,8,18,.95)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#a6f';ctx.strokeRect(x,y,w,h);txt(title,x+10,y+20,14,'#fd3');txt('Gold '+save.gold+'   Fame '+save.fame,x+w-40,y+20,11,'#fc6','right');button(x+w-32,y+4,26,20,'X',()=>{ui=null},'#6a2a3a');pan={x,y,w,h};return pan}
function cell(x,y,w,h,it,fn,lab){ctx.fillStyle='#1c1628';ctx.fillRect(x,y,w,h);ctx.strokeStyle=it?TC[it.tier]:'#443';ctx.strokeRect(x,y,w,h);
 if(it){txt('T'+it.tier+' '+SL[SLOT.indexOf(it.slot)],x+3,y+11,9,TC[it.tier]);txt(itemName(it).slice(0,11),x+3,y+23,8,'#fff');txt(itemStat(it),x+3,y+34,8,'#9f9')}else if(lab)txt(lab,x+w/2,y+h/2+3,10,'#556','center');btn(x,y,w,h,fn)}
function row(p,i,l,r,fn,ok){const y=p.y+34+i*28;ctx.fillStyle=ok?'#2a2040':'#1a1424';ctx.fillRect(p.x+8,y,p.w-16,24);ctx.strokeStyle=ok?'#a6f':'#443';ctx.strokeRect(p.x+8,y,p.w-16,24);txt(l,p.x+14,y+16,11,ok?'#fff':'#889');txt(r,p.x+p.w-14,y+16,11,ok?'#fd3':'#778','right');btn(p.x+8,y,p.w-16,24,fn)}
function invUI(){const p=panel('INVENTORY'),cw=64,ch=40;SLOT.forEach((s,i)=>cell(p.x+10+i*(cw+4),p.y+32,cw,ch,P.eq[s],()=>unequip(s),SL[i]));
 P.inv.forEach((it,i)=>cell(p.x+10+(i%4)*(cw+4),p.y+32+ch+12+(i/4|0)*(ch+4),cw,ch,it,()=>invTap(i)));
 const rx=p.x+10+4*(cw+4)+10;txt(P.c.n+' Lv'+P.L+'  '+count8()+'/8',rx,p.y+46,12);
 STATS.forEach((q,i)=>txt(q[1].slice(0,3).toUpperCase()+' '+P.b[q[0]]+'/'+cap(q[0]),rx+(i%2)*84,p.y+62+(i>>1)*12,10,maxed(q[0])?'#fd3':'#ddd'));
 txt('DMG x'+(dmgP()/P.c.dmg).toFixed(2)+'  DEF '+defP().toFixed(1),rx,p.y+118,10,'#ddd');txt('HP '+Math.round(mhp())+'  MP '+mmp(),rx,p.y+130,10,'#ddd');txt('HP Potions '+P.pots+'/6',rx,p.y+142,10,'#f88');txt(save.pack?'Backpack: yes':'Backpack: none',rx,p.y+154,10,'#8cf');
 if(mode=='nexus')button(rx,p.y+164,120,22,sellMode?'SELL MODE: ON':'SELL MODE',()=>{sellMode=!sellMode},sellMode?'#7a2a2a':'#3a2a52');txt('Tap item = equip'+(mode=='nexus'?' / sell':''),rx,p.y+200,9,'#889')}
let qpage=0;
function statLine(a,x,y){a.forEach((k,i)=>txt({a:'ATT',d:'DEF',s:'SPD',h:'VIT',x:'DEX',w:'WIS',l:'LIF',m:'MAN'}[k]+' '+P.b[k],x+i*52,y,10,maxed(k)?'#fd3':'#ddd'))}
function nexusBtn(y){button(W-94,y,84,18,'NEXUS',()=>{if(T<nexArm){enterNexus()}else{nexArm=T+2.5;note('Tap NEXUS again to leave')}},'#2a2a5a')}
function realmBar(){const w=Math.min(160,W/3),x=W/2-w/2,y=6;ctx.fillStyle='#000';ctx.fillRect(x-2,y-2,w+4,12);ctx.fillStyle='#222';ctx.fillRect(x,y,w,8);ctx.fillStyle='#c33';ctx.fillRect(x,y,w*Math.min(1,RM.score/RM.need),8);ctx.fillStyle='#fff';for(let i=1;i<3;i++)ctx.fillRect(x+w*i/3-1,y,2,8);txt('REALM '+Math.min(100,Math.floor(RM.score/RM.need*100))+'%',W/2,y+7.5,8,'#fff','center')}
function shopUI(){const p=panel(ui=='alch'?'ALCHEMIST':ui=='arm'?'ARMORER':ui=='pack'?'PACKMASTER':ui=='vault'?'VAULT':'QUEST BOARD');
 if(ui=='alch'){row(p,0,'HP Potion  (carry '+P.pots+'/6)','30g',()=>{if(save.gold>=30&&P.pots<6){save.gold-=30;P.pots++}},save.gold>=30&&P.pots<6);
  STATS.forEach((q,i)=>{const k=q[0],c=(k=='l'||k=='m')?100+40*P.b[k]:150+50*P.b[k],ok=save.gold>=c&&P.b[k]<cap(k);row(p,i+1,'Elixir of '+q[1]+'  ('+P.b[k]+'/'+cap(k)+')',c+'g',()=>{if(ok){save.gold-=c;P.b[k]++;P.hp=Math.min(P.hp,mhp());chkMax()}},ok)})}
 else if(ui=='arm'){stock.forEach((it,i)=>{const c=it.tier*70;row(p,i,'T'+it.tier+' '+itemName(it)+'  '+itemStat(it),c+'g',()=>{const f=P.inv.indexOf(null);if(save.gold>=c&&f>=0&&!it.sold){save.gold-=c;P.inv[f]=it;it.sold=1;save.st.maxtier=Math.max(save.st.maxtier,it.tier)}},save.gold>=c&&!it.sold&&P.inv.includes(null))});txt('Armorer stock changes each visit to the Nexus.',p.x+14,p.y+p.h-14,10,'#889')}
 else if(ui=='pack')row(p,0,save.pack?'Backpack (owned: +8 slots)':'Buy Backpack (+8 inventory slots)',save.pack?'OWNED':'400g',()=>{if(!save.pack&&save.gold>=400){save.gold-=400;save.pack=1;P.inv.push(...new Array(8).fill(null))}},!save.pack&&save.gold>=400);
 else if(ui=='vault'){const cw=56,ch=40,ox=p.x+10,oy=p.y+44;txt('VAULT (safe after death)',ox,p.y+38,10,'#fc6');txt('INVENTORY',ox+4*(cw+4)+24,p.y+38,10,'#8cf');
  save.vault.forEach((it,i)=>cell(ox+(i%4)*(cw+4),oy+(i/4|0)*(ch+4),cw,ch,it,()=>{if(!it)return;const f=P.inv.indexOf(null);if(f>=0){P.inv[f]=it;save.vault[i]=null}}));
  P.inv.forEach((it,i)=>cell(ox+4*(cw+4)+24+(i%4)*(cw+4),oy+(i/4|0)*(ch+4),cw,ch,it,()=>{if(!it)return;const f=save.vault.indexOf(null);if(f>=0){save.vault[f]=it;P.inv[i]=null}}))}
 else{const per=8,pages=Math.ceil(QS.length/per);qpage=Math.min(qpage,pages-1);QS.slice(qpage*per,qpage*per+per).forEach((q,i)=>{const v=Math.min(q.g,save.st[q.s]),done=v>=q.g,cd=save.qd[q.id];row(p,i,q.t+'  ('+v+'/'+q.g+')',cd?'CLAIMED':done?'CLAIM +'+q.fame+'f +'+q.gold+'g':'+'+q.fame+'f +'+q.gold+'g',()=>{if(done&&!cd){save.qd[q.id]=1;save.fame+=q.fame;save.gold+=q.gold;store()}},done&&!cd)});
  button(p.x+10,p.y+p.h-30,70,22,'< PREV',()=>{qpage=(qpage+pages-1)%pages});button(p.x+p.w-80,p.y+p.h-30,70,22,'NEXT >',()=>{qpage=(qpage+1)%pages});txt('Page '+(qpage+1)+'/'+pages,p.x+p.w/2,p.y+p.h-14,10,'#889','center')}
 store()}
function mini(){const s=84,x0=W-s-10,y0=34,k=s/WS;ctx.fillStyle='#000';ctx.fillRect(x0-2,y0-2,s+4,s+4);ctx.drawImage(mmc,x0,y0,s,s);
 en.forEach(e=>{ctx.fillStyle=e.boss?'#ff0':'#f33';const z=e.boss?4:2;ctx.fillRect(x0+e.x*k-z/2,y0+e.y*k-z/2,z,z)});
 ctx.fillStyle='#fff';ctx.fillRect(x0+P.x*k-2,y0+P.y*k-2,4,4);ctx.strokeStyle='#000';ctx.strokeRect(x0+P.x*k-2,y0+P.y*k-2,4,4)}
function arrow(){const b=en.find(e=>e.boss);if(!b)return;const dx=b.x-P.x,dy=b.y-P.y;if(Math.abs(dx)*Z<W/2-30&&Math.abs(dy)*Z<H/2-30)return;
 const a=Math.atan2(dy,dx),c=Math.cos(a),s=Math.sin(a),t=Math.min((W/2-30)/Math.max(.01,Math.abs(c)),(H/2-40)/Math.max(.01,Math.abs(s))),x=W/2+c*t,y=H/2+s*t;
 ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='#000';ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-8,-10);ctx.lineTo(-8,10);ctx.fill();ctx.fillStyle='#fd3';ctx.beginPath();ctx.moveTo(11,0);ctx.lineTo(-5,-7);ctx.lineTo(-5,7);ctx.fill();ctx.restore();
 txt(b.n.toUpperCase()+' '+Math.round(Math.hypot(dx,dy)/16)+' tiles',x,y+(y<H/2?24:-14),11,'#fd3','center')}
const joy={m:null,a:null},AB=()=>({x:W-60,y:H-60,r:38});
function hud(){bar(10,10,W/3,14,P.hp/mhp(),'#e33',Math.ceil(P.hp)+'/'+Math.ceil(mhp()));bar(10,32,W/3,12,P.mp/mmp(),'#38f',Math.floor(P.mp)+'/'+Math.round(mmp()));bar(10,52,W/3,8,P.xp/(P.L*40),'#fd3');
 txt(P.c.n+' Lv'+P.L+'  '+count8()+'/8',10,76,12);statLine(['a','d','s','x'],10,90);statLine(['h','w','l','m'],10,103);txt('Kills '+P.k+'   Gold '+save.gold,10,116,10,'#fd3');
 const bi=bioAt(P.x,P.y),zn=mode=='nexus'?'NEXUS':mode=='dungeon'?DG.d.n:bi==6?'Godlands':bi==4?'Forest':bi==5?'Mountains':bi<2?'Shallows':zoneAt(P.x,P.y)==0?'Beach':zoneAt(P.x,P.y)==1?'Plains':'Highlands';
 txt(zn,W-10,24,13,'#fff','right');
 if(mode=='realm'){mini();arrow();realmBar();nexusBtn(globalThis.HUDX?HUDX.nexusY(124):124)}else if(mode=='dungeon'){arrow();nexusBtn(34)}
 if(msg)txt(msg,W/2,96,18,'#fd3','center');
 globalThis.HUDX&&HUDX.begin();for(let i=0;i<4;i++){const x=W/2-66+i*34,y=H-40,it=P.eq[SLOT[i]];ctx.fillStyle='#000';ctx.fillRect(x-1,y-1,32,32);ctx.fillStyle='#2a2438';ctx.fillRect(x,y,30,30);
  if(globalThis.PACKUI)PACKUI.hotbarSlot(it,x,y,SLOT[i]);else{txt(SL[i],x+3,y+11,9,'#778');if(it){ctx.fillStyle=TC[it.tier];ctx.fillRect(x+7,y+8,16,14);ctx.strokeStyle='#000';ctx.strokeRect(x+7,y+8,16,14);txt('T'+it.tier,x+15,y+28,9,TC[it.tier],'center')}}btn(x,y,30,30,()=>{ui=ui=='inv'?null:'inv'})}
 globalThis.HUDX&&HUDX.end();
 if(globalThis.TOUCHUI?TOUCHUI():true)button(W-150,H-50,44,32,'BAG',()=>{ui=ui=='inv'?null:'inv'},'#3a2a52');
 if(globalThis.TOUCHUI?TOUCHUI():true){ctx.beginPath();ctx.arc(W-60,H-125,22,0,7);ctx.fillStyle='rgba(200,40,40,.6)';ctx.fill();txt('HP x'+P.pots,W-60,H-121,10,'#fff','center');btn(W-82,H-147,44,44,usePot)}
 const nb=nearBag();if(nb&&!ui)nb.items.forEach((it,i)=>{const bw=100,b={x:W/2-nb.items.length*bw/2+i*bw+2,y:H-96-(globalThis.HUDX?HUDX.lift():0),w:bw-4,h:42},cur=P.eq[it.slot],better=!cur||it.tier>cur.tier;ctx.fillStyle='rgba(0,0,0,.8)';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.strokeStyle=TC[it.tier];ctx.lineWidth=2;ctx.strokeRect(b.x,b.y,b.w,b.h);ctx.lineWidth=1;
  txt('T'+it.tier+' '+it.slot.toUpperCase(),b.x+4,b.y+12,10,TC[it.tier]);txt(itemName(it),b.x+4,b.y+25,9,'#fff');txt(itemStat(it),b.x+4,b.y+37,9,better?'#8f8':'#f88');btn(b.x,b.y,b.w,b.h,()=>takeItem(nb,i))});
 if(mode=='nexus'&&!ui){const n=NP.find(q=>dist(q,P)<36);if(n)button(W/2-70,H-96-(globalThis.HUDX?HUDX.lift():0),140,34,'TALK: '+n.n,()=>{ui=n.ui},'#5a3a82');else txt('Stand at the glowing portal and interact to enter the Realm',W/2,H-60-(globalThis.HUDX?HUDX.lift():0),11,'#cbf','center')}
 if(ui=='inv')invUI();else if(ui)shopUI();else pan=null;
 const a=AB();if(globalThis.TOUCHUI?TOUCHUI():true){ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,7);ctx.fillStyle=P.mp>=P.c.ab.mp?'rgba(80,120,255,.6)':'rgba(80,80,80,.5)';ctx.fill();txt(P.c.ab.n,a.x,a.y+4,10,'#fff','center')}
 for(const j of[joy.m,joy.a])if(j){ctx.strokeStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.arc(j.ox,j.oy,40,0,7);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.arc(j.ox+j.dx*40,j.oy+j.dy*40,16,0,7);ctx.fill()}}
const reqOk=c=>c.req.every(r=>(save.best[r[0]]||0)>=r[1]);
function cards(){const cols=Math.max(1,Math.min(5,Math.floor((W-10)/150))),cw=(W-16)/cols-6,ch=Math.min(116,(H-84)/Math.ceil(CL.length/cols)-6);return CL.map((c,i)=>({c,x:8+(i%cols)*(cw+6),y:64+(i/cols|0)*(ch+6),w:cw,h:ch}))}
function cardTap(c){if(save.un.includes(c.id)){start(c);return}if(reqOk(c)&&save.fame>=c.cost){save.fame-=c.cost;save.un.push(c.id);store()}}
function menu(){btns.length=0;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#120d18';ctx.fillRect(0,0,W,H);txt('REALM OF MYTHS',W/2,28,22,'#fd3','center');txt('Fame '+save.fame+'   Gold '+save.gold+'     tap a hero to enter the Nexus',W/2,48,11,'#ccc','center');
 cards().forEach(k=>{const c=k.c,u=save.un.includes(c.id),ok=reqOk(c),can=ok&&save.fame>=c.cost;ctx.fillStyle=u?'#2a1d3a':'#1a1422';ctx.fillRect(k.x,k.y,k.w,k.h);ctx.strokeStyle=u?'#a6f':can?'#fd3':'#444';ctx.strokeRect(k.x,k.y,k.w,k.h);
  ctx.fillStyle='#0c0814';ctx.fillRect(k.x+5,k.y+5,58,58);ctx.strokeStyle=u?'#a6f':'#333';ctx.strokeRect(k.x+5,k.y+5,58,58);
  ctx.globalAlpha=u?1:.3;spr(c.id,k.x+34,k.y+36,3,0,u&&Math.sin(Date.now()/250)>0?-1:0);ctx.globalAlpha=1;
  txt(c.n,k.x+68,k.y+18,12);txt(c.role,k.x+68,k.y+30,10,'#fc6');if(u)txt('Best Lv '+(save.best[c.id]||0),k.x+68,k.y+43,10,'#8f8');txt('HP'+c.hp+' DMG'+c.dmg,k.x+68,k.y+55,9,'#9d9');
  txt(c.wn,k.x+6,k.y+k.h-30,9,'#fc6');txt(c.ab.n,k.x+6,k.y+k.h-19,9,'#8af');
  if(u){txt('PLAY',k.x+k.w-6,k.y+k.h-6,12,'#8f8','right');txt(starStr(c.id),k.x+k.w-6,k.y+k.h-30,10,'#fd3','right')}
  else{ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(k.x+1,k.y+66,k.w-2,k.h-67);txt(c.req.map(r=>CN(r[0])+' Lv'+r[1]+' ('+(save.best[r[0]]||0)+')').join(', '),k.x+6,k.y+k.h-30,9,ok?'#8f8':'#f88');txt(can?'UNLOCK '+c.cost+'f':c.cost+' fame',k.x+k.w-6,k.y+k.h-6,12,can?'#fd3':'#f66','right')}
  btn(k.x,k.y,k.w,k.h,()=>cardTap(c))})}
function dead(){ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(0,0,0,.85)';ctx.fillRect(0,0,W,H);const x=W/2,y0=Math.max(20,H/2-130);txt('YOU DIED',x,y0,28,'#f44','center');txt(P.c.n+' Lv'+P.L,x,y0+22,13,'#fff','center');
 FB.forEach((b,i)=>{txt(b[0],x-130,y0+46+i*14,10,'#ddd');txt('+'+b[1],x+130,y0+46+i*14,10,'#fd3','right')});
 const yy=y0+52+FB.length*14;txt('TOTAL +'+gain+' fame  (bank '+save.fame+')',x,yy+6,15,'#fd3','center');txt(starStr(P.c.id)+(newStar?'   NEW STAR!':''),x,yy+26,13,'#fd3','center');txt('Your items are lost. Tap to continue',x,yy+46,11,'#aaa','center')}
function tap(x,y){if(scene=='dead'){scene='menu';return true}
 for(let i=btns.length-1;i>=0;i--){const b=btns[i];if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){b.fn();return true}}
 if(scene=='menu')return true;
 if(ui&&pan&&x>=pan.x&&x<=pan.x+pan.w&&y>=pan.y&&y<=pan.y+pan.h)return true;
 return false}
function jset(j,t){let dx=t.clientX-j.ox,dy=t.clientY-j.oy;const l=Math.hypot(dx,dy);if(l>40){dx=dx/l*40;dy=dy/l*40}j.dx=dx/40;j.dy=dy/40}
cv.addEventListener('touchstart',e=>{e.preventDefault();for(const t of e.changedTouches){if(tap(t.clientX,t.clientY))continue;
 const a=AB();if(Math.hypot(t.clientX-a.x,t.clientY-a.y)<a.r){ability();continue}
 const j={id:t.identifier,ox:t.clientX,oy:t.clientY,dx:0,dy:0};if(t.clientX<W/2)joy.m=j;else joy.a=j}},{passive:false});
cv.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches){if(joy.m&&joy.m.id==t.identifier)jset(joy.m,t);if(joy.a&&joy.a.id==t.identifier)jset(joy.a,t)}},{passive:false});
function tend(e){for(const t of e.changedTouches){if(joy.m&&joy.m.id==t.identifier)joy.m=null;if(joy.a&&joy.a.id==t.identifier)joy.a=null}}
cv.addEventListener('touchend',tend);cv.addEventListener('touchcancel',tend);
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=1;if(scene!='play')return;if(e.code=='Space')ability();if(e.key=='i')ui=ui=='inv'?null:'inv';if(e.key=='h')usePot()});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
cv.addEventListener('mousedown',e=>{if(!tap(e.clientX,e.clientY)){mouse.d=1;mouse.x=e.clientX;mouse.y=e.clientY}});addEventListener('mouseup',()=>{mouse.d=0;if(P)P.shoot=0});
cv.addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY});
let last=performance.now();
function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;
 if(scene=='menu')menu();else{if(scene=='play'){
  P.mx=joy.m?joy.m.dx:0;P.my=joy.m?joy.m.dy:0;
  if(joy.a&&Math.hypot(joy.a.dx,joy.a.dy)>.2){P.ax=joy.a.dx;P.ay=joy.a.dy;P.shoot=1}else if(!mouse.d)P.shoot=0;
  upd(dt)}draw();if(scene=='dead')dead()}
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
