// mythdun.js: Pantheon Expansion. Four new late-game dungeons, one for each new hero pantheon, with their own monsters, bosses, boss drops and dungeon-only pet eggs.
(function(){
'use strict';
if(typeof DUN==='undefined'||typeof bs!=='function')return;
const ACC=['horns','crest','halo','crown','hood','flame','antlers'];
function accessorize(art,type){const a=art.map(r=>r.split(''));const set=(r,c,v)=>{if(a[r]&&a[r][c]==='.')a[r][c]=v};const M=a[0].length,mid=M>>1;
 if(type==='horns'){for(const r of[0,1]){set(r,2,'c');set(r,M-3,'c')}set(0,1,'c');set(0,M-2,'c')}
 else if(type==='crest'){for(const c of[mid-1,mid])set(0,c,'c');for(let c=mid-2;c<=mid+1;c++)set(1,c,'c')}
 else if(type==='halo'){for(let c=mid-3;c<=mid+2;c++)set(0,c,'y')}
 else if(type==='crown'){for(const c of[mid-3,mid-1,mid,mid+2])set(0,c,'y');for(let c=mid-3;c<=mid+2;c++)set(1,c,'y')}
 else if(type==='hood'){for(let c=mid-4;c<=mid+3;c++)set(0,c,'b');for(let c=mid-5;c<=mid+4;c++)set(1,c,'b')}
 else if(type==='flame'){for(const c of[mid-1,mid])set(0,c,'r');for(let c=mid-2;c<=mid+1;c++)set(1,c,'y')}
 else if(type==='antlers'){for(const c of[2,5,M-6,M-3])set(0,c,'c');for(const c of[3,4,M-5,M-4])set(1,c,'c')}
 return a.map(r=>r.join(''))}
const ALIAS={ashhound:'wolf',cinderbat:'bat',magmagolem:'golem',mirelurker:'crab',wisp:'ember',bogwitch:'imp'};
const MUL=[{hp:.9,dmg:1,xp:.95,lc:.8},{hp:1.2,dmg:1.1,xp:1.2,lc:1},{hp:1.7,dmg:1.25,xp:1.7,lc:1.4}];
// ---------- boss art (outlined, shaded, bigger)
const LN2=(g,x0,y0,x1,y1,c,t=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)R2(g,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),t,t,c)};
function finish(g,W,H){const im=g.getImageData(0,0,W,H),d=im.data,o=new Uint8ClampedArray(d);const al=(x,y)=>x<0||y<0||x>=W||y>=H?0:d[(y*W+x)*4+3];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(al(x,y)>40){if(!al(x-1,y-1)||!al(x,y-1)||!al(x-1,y)){o[i]=Math.min(255,d[i]+40);o[i+1]=Math.min(255,d[i+1]+40);o[i+2]=Math.min(255,d[i+2]+40)}else if(y>H*.55){const f=.82;o[i]=d[i]*f;o[i+1]=d[i+1]*f;o[i+2]=d[i+2]*f}}
  else if(al(x-1,y)>40||al(x+1,y)>40||al(x,y-1)>40||al(x,y+1)>40){o[i]=10;o[i+1]=6;o[i+2]=16;o[i+3]=255}}
 g.putImageData(new ImageData(o,W,H),0,0)}
function boss(w,h,fn,id,cols){bs(w+2,h+2,g=>{g.save();g.translate(1,1);fn(g);g.restore();finish(g,w+2,h+2)},id,cols)}
boss(56,64,g=>{ // Erlang Shen
 for(const c of[[10,59,9],[20,61,10],[30,60,10],[42,59,9],[28,57,8]])CI(g,c[0],c[1],c[2]/1.3,'#f4f8ff');
 R2(g,6,36,8,12,'#f4f8ff');R2(g,2,38,12,10,'#f4f8ff');R2(g,2,34,3,5,'#f4f8ff');R2(g,12,34,3,5,'#f4f8ff');R2(g,3,40,3,2,'#999');R2(g,9,36,2,2,'#111');R2(g,0,41,3,2,'#f4f8ff');
 R2(g,16,16,6,40,'#c83030');R2(g,34,16,6,40,'#c83030');
 R2(g,19,44,8,14,'#2a3a6a');R2(g,29,44,8,14,'#2a3a6a');R2(g,17,54,12,5,'#ffd23a');R2(g,27,54,12,5,'#ffd23a');
 R2(g,18,20,20,26,'#3a5a9a');for(let i=0;i<4;i++)R2(g,19,23+i*5,18,2,'#4a6aba');R2(g,25,24,6,8,'#ffd23a');R2(g,27,26,2,4,'#ff3030');R2(g,18,43,20,4,'#ffd23a');R2(g,24,43,8,6,'#c89a20');
 CI(g,15,22,7,'#ffd23a');CI(g,15,22,5,'#4a6aba');CI(g,41,22,7,'#ffd23a');CI(g,41,22,5,'#4a6aba');R2(g,8,26,5,16,'#3a5a9a');R2(g,43,26,5,16,'#3a5a9a');R2(g,7,40,7,5,'#e8c8a0');R2(g,42,40,7,5,'#e8c8a0');
 R2(g,20,6,16,14,'#e8c8a0');R2(g,22,4,12,3,'#111');R2(g,17,0,22,5,'#ffd23a');R2(g,12,1,6,3,'#ffd23a');R2(g,38,1,6,3,'#ffd23a');R2(g,10,4,4,3,'#ffee80');R2(g,42,4,4,3,'#ffee80');R2(g,26,-0,4,3,'#ff3030');
 R2(g,22,10,4,3,'#111');R2(g,30,10,4,3,'#111');R2(g,23,10,2,1,'#fff');R2(g,31,10,2,1,'#fff');R2(g,27,6,2,6,'#ff3030');R2(g,22,8,5,1,'#111');R2(g,29,8,5,1,'#111');R2(g,25,16,6,2,'#8a4a2a');
 R2(g,48,2,3,58,'#cfd2d8');R2(g,46,0,7,5,'#ffd23a');R2(g,44,8,3,3,'#ffd23a');R2(g,52,8,3,3,'#ffd23a');R2(g,49,5,1,6,'#ffd23a');R2(g,47,36,5,4,'#ffd23a');R2(g,48,40,3,8,'#c83030')},'erlang',['#ffd23a','#3a5a9a']);
boss(64,56,g=>{ // The Silk Mother
 for(let i=0;i<9;i++)LN2(g,32,28,2+i*7,0+((i%2)*3),'#d8d8e8',1);
 const legs=[[24,24,12,10,2,18],[22,28,8,22,1,34],[22,32,6,40,4,52],[24,35,14,48,10,55]];
 for(const l of legs)for(const s of[-1,1]){const X=v=>s<0?v:63-v;LN2(g,X(l[0]),l[1],X(l[2]),l[3],'#e8b830',2);LN2(g,X(l[2]),l[3],X(l[4]),l[5],'#b88a18',2);R2(g,X(l[2])-1,l[3]-1,3,3,'#fff0a0')}
 CI(g,32,36,14,'#1e3a24');CI(g,32,36,11,'#244a2c');for(let k=0;k<5;k++)for(let j=0;j<4;j++){const x=22+k*4+(j%2)*2,y=28+j*5;R2(g,x,y,3,3,(k+j)%2?'#e8b830':'#d83a2a')}R2(g,31,22,2,28,'#e8b830');
 CI(g,32,16,9,'#14281a');CI(g,32,16,7,'#1e3a24');for(const e of[[27,12],[37,12],[29,9],[35,9],[32,8],[26,16],[38,16]])R2(g,e[0],e[1],3,3,'#ff3030');R2(g,31,15,2,2,'#ff3030');
 R2(g,26,22,3,7,'#fff');R2(g,35,22,3,7,'#fff');R2(g,28,22,2,3,'#d83a2a');R2(g,34,22,2,3,'#d83a2a');
 R2(g,24,4,2,5,'#ffd23a');R2(g,30,1,4,5,'#ffd23a');R2(g,38,4,2,5,'#ffd23a');R2(g,25,8,14,2,'#ffd23a');
 R2(g,28,46,8,6,'#e8e8f0');R2(g,29,47,6,1,'#aaa')},'silk',['#e8b830','#1e3a24']);
boss(56,64,g=>{ // Mictlantecuhtli
 for(let k=0;k<9;k++){const a=-2.5+k*.31,x=28+Math.cos(a)*18,y=14+Math.sin(a)*13;LN2(g,28,12,Math.round(x),Math.round(y),['#2fd8b0','#d83a2a','#ffd23a'][k%3],3)}
 R2(g,18,18,20,16,'#e8e0cc');R2(g,20,22,6,6,'#111');R2(g,30,22,6,6,'#111');R2(g,21,23,3,3,'#3fe0b0');R2(g,31,23,3,3,'#3fe0b0');R2(g,26,28,4,3,'#111');for(let k=0;k<6;k++)R2(g,20+k*3,31,2,5,'#fff');R2(g,19,34,18,2,'#bbb');R2(g,16,10,24,5,'#3a3a58');R2(g,20,6,16,5,'#d83a2a');
 R2(g,24,36,8,22,'#3a3a58');for(let k=0;k<6;k++){R2(g,17,38+k*3,22,2,'#e8e0cc');R2(g,15+(k%2),40+k*3,2,1,'#e8e0cc')}R2(g,27,38,2,20,'#c8c0aa');R2(g,26,42,4,5,'#3fe0b0');R2(g,27,43,2,3,'#fff');
 for(let k=0;k<8;k++)CI(g,18+k*3,37+Math.sin(k)*1.5,1.6,'#2fd8b0');
 R2(g,8,38,8,3,'#e8e0cc');R2(g,40,38,8,3,'#e8e0cc');R2(g,6,38,3,20,'#5a3a1a');R2(g,2,34,11,8,'#111118');for(let k=0;k<4;k++)R2(g,3+k*3,32,2,4,'#3a3a58');R2(g,47,38,3,24,'#5a3a1a');R2(g,44,34,9,8,'#111118');
 R2(g,18,56,8,8,'#e8e0cc');R2(g,30,56,8,8,'#e8e0cc');R2(g,18,48,20,6,'#d83a2a');for(let k=0;k<5;k++)R2(g,19+k*4,52,2,4,'#111118')},'mictlan',['#3a3a58','#3fe0b0']);
boss(72,60,g=>{ // Vasuki
 for(let t=0;t<90;t++){const x=2+t*.55,y=46+Math.sin(t*.28)*8,r=6.5-t*.03;CI(g,x,y,r,t%7<3?'#c8369a':'#7a1a66');if(t%7==0)R2(g,Math.round(x)-1,Math.round(y)-Math.round(r),2,2,'#ffe27a')}
 CI(g,46,34,10,'#c8369a');CI(g,46,40,8,'#a02a82');
 CI(g,46,22,18,'#7a1a66');CI(g,46,22,15,'#c8369a');CI(g,46,22,11,'#e060b8');for(let k=0;k<8;k++){const a=k/8*6.28;R2(g,Math.round(46+Math.cos(a)*16),Math.round(22+Math.sin(a)*14),2,2,'#ffe27a')}
 for(const s of[-1,1]){CI(g,46+s*22,16,7,'#a02a82');CI(g,46+s*22,16,5,'#c8369a');R2(g,46+s*22-2,13,2,2,'#ffe030');R2(g,46+s*22+1,13,2,2,'#ffe030');R2(g,46+s*22-1,20,2,3,'#fff');CI(g,46+s*10,6,5,'#a02a82');R2(g,46+s*10-2,4,2,2,'#ffe030');R2(g,46+s*10+1,4,2,2,'#ffe030')}
 R2(g,38,16,6,5,'#ffe030');R2(g,48,16,6,5,'#ffe030');R2(g,40,17,2,3,'#111');R2(g,50,17,2,3,'#111');R2(g,43,26,2,9,'#fff');R2(g,47,26,2,9,'#fff');R2(g,45,34,2,5,'#d83a2a');
 R2(g,42,6,10,4,'#ffe27a');R2(g,44,2,6,6,'#6aff9a');R2(g,45,0,4,3,'#c8ffe0');for(const x of[38,54])R2(g,x,8,3,3,'#ffe27a')},'vasuki',['#c8369a','#ffe27a']);
// ---------- dungeons
const PD=[
{n:'Heavenly Court',z:3,lay:'islands',mobs:[['Celestial Guard','orc'],['Cloud Hound','wolf'],['Thunder Imp','imp']],col:['#ffd23a','#7a1010','#ffffff'],st:[['weak',4]],f:['#c8d8f0','#c0d0e8','#d0e0f8'],w:['#3a4a7a','#3a4a7a','#3a4a7a'],fx:'30,18,0',pc:'255,226,122',props:['p_pillar','p_urn'],pots:['a','s'],boss:{id:'erlang',n:'Erlang Shen',hp:7800,spd:32,dmg:34,xp:950,mvt:'keep',atk:'erlang',t:3,r:13,k:2.7,boss:1,dun:1,lc:1},set:['Jade Court','Erlang\'s War Regalia'],eggs:[10,40,35,15],uq:['Cloud-Splitter',null]},
{n:'Anansi\'s Web',z:3,lay:'spiral',mobs:[['Silk Weaver','spider'],['Kente Scarab','scarab'],['Tale Thief','imp']],col:['#e8b830','#1e3a24','#d83a2a'],st:[['poison',4]],f:['#4a3a22','#443420','#50402a'],w:['#14281a','#14281a','#14281a'],fx:'18,14,0',pc:'232,184,48',props:['mush','p_bones','p_urn'],pots:['x','w'],boss:{id:'silk',n:'The Silk Mother',hp:7400,spd:36,dmg:33,xp:920,mvt:'chase',atk:'silk',t:3,r:13,k:2.7,boss:1,dun:1,lc:1},set:['Silkweave','The Silk Mother\'s Shawl'],eggs:[10,40,35,15],uq:['Anansi Last Thread','Kente of the Ninth Thread']},
{n:'Mictlan Temple',z:3,lay:'pillars',mobs:[['Skull Acolyte','lich'],['Jaguar Shade','wolf'],['Obsidian Guard','golem']],col:['#3a3a58','#111118','#3fe0b0'],st:[['curse',4]],f:['#3a3a48','#34343e','#40404e'],w:['#0e0e18','#0e0e18','#0e0e18'],fx:'0,16,12',pc:'63,224,176',props:['p_pillar','p_bones','p_coffin'],pots:['d','h'],boss:{id:'mictlan',n:'Mictlantecuhtli',hp:8200,spd:30,dmg:36,xp:1000,mvt:'keep',atk:'mictlan',t:3,r:13,k:2.8,boss:1,dun:1,lc:1},set:['Mictlan','Lord of the Dead\'s Regalia'],eggs:[10,40,35,15],uq:['Heart of the Sun','Jaguar Pelt of Xibalba']},
{n:'Patala Palace',z:3,lay:'serpent',mobs:[['Patala Warden','demon'],['Coil Dancer','harpy'],['Ember Naga','mirelurker']],col:['#c8369a','#3e0e3a','#ffe27a'],st:[['burn',4]],f:['#4a2a50','#442648','#503058'],w:['#1a0a24','#1a0a24','#1a0a24'],fx:'20,0,20',pc:'200,54,154',props:['p_coral','p_urn','p_pillar'],pots:['w','m'],boss:{id:'vasuki',n:'Vasuki, Serpent King',hp:7900,spd:34,dmg:35,xp:980,mvt:'orbit',atk:'vasuki',t:3,r:13,k:2.7,boss:1,dun:1,lc:1},set:['Naga Crown','Vasuki\'s Jeweled Hood'],eggs:[10,40,35,15],uq:['Vasuki Fang',null]}];
const IDX=[];
function buildMobs(D,k){const ids=[];D.mobs.forEach((m,mi)=>{const id='pm'+k+'_'+mi;if(!EN.some(e=>e.id===id)){const base=EN.find(e=>e.id===m[1])||EN.find(e=>e.id==='wraith'),bid=ALIAS[base.id]&&!ART[base.id]?ALIAS[base.id]:base.id,mu=MUL[mi];
  ART[id]=accessorize(ART[bid]||ART.wraith,ACC[(k*2+mi*3)%ACC.length]);COL[id]=D.col.slice();
  EN.push(Object.assign({},base,{id,n:m[0],hp:Math.round(base.hp*mu.hp*1.3),dmg:Math.max(4,Math.round(base.dmg*mu.dmg*1.15)),xp:Math.round(base.xp*mu.xp*1.3),lc:(base.lc||.1)*mu.lc,k:(base.k||1)*(mi===2?1.15:1)}));
  if(globalThis.STATUS&&STATUS.ENEMY)STATUS.ENEMY[id]=D.st}ids.push(id)});return ids}
PD.forEach(D=>{const o=Object.assign({},D);delete o.mobs;delete o.col;delete o.st;delete o.set;delete o.eggs;delete o.uq;DUN.push(o);const k=DUN.length-1;o.pool=buildMobs(D,k);IDX.push(k);D.k=k;
 SETN[o.boss.id]=D.set;SETD[o.boss.id]={id:o.boss.id,k,sn:D.set[0],n:D.set[1],p:o.pots.slice(0,2),z:3}});
// ---------- boss attacks (bullets and summons; shared dungeons show them to everyone)
const ak0=atkE,CL={erlang:'#9ad0ff',silk:'#e8b830',mictlan:'#3fe0b0',vasuki:'#6aff9a'},PH={erlang:['','THE HOUNDS ARE LOOSED','HEAVENLY JUDGEMENT'],silk:['','THE BROOD AWAKENS','THE FRENZY'],mictlan:['','THE DEAD RISE','THE HEART BURNS'],vasuki:['','THE COILS TIGHTEN','THE VENOM FALLS']};
function spawn(e,idx,n){const t=EN.find(q=>q.id==='pm'+DG.k+'_'+idx);if(!t||en.length>55||typeof add!=='function')return;for(let i=0;i<n;i++){const a=Math.random()*6.2832,x=e.x+Math.cos(a)*34,y=e.y+Math.sin(a)*34;if(canMove(x,y,5))add(t,x,y)}}
function blink(e,col){for(let t=0;t<14;t++){const an=Math.random()*6.2832,x=P.x+Math.cos(an)*64,y=P.y+Math.sin(an)*64;if(canMove(x,y,10)){burst(e.x,e.y,col,14,90,2);e.x=x;e.y=y;burst(x,y,col,14,90,2);return true}}return false}
atkE=function(e,d,a){const K=e.atk;if(!/^(erlang|silk|mictlan|vasuki)$/.test(K))return ak0(e,d,a);if(d>440||e.dead)return;
 const m=e.dmg,ph=e.hp>e.mx*.66?0:e.hp>e.mx*.33?1:2,rf=[1,.88,.74][ph],sec=(key,s)=>{if(T<(e[key]||0))return false;e[key]=T+s*rf;return true},ring=(n,v,col,off,sz)=>{for(let i=0;i<n;i++)bul(eb,e.x,e.y,(off||0)+i/n*6.2832,v,m,{rg:400,col,sz:sz||4})};
 if(e.pc!==ph){if(ph>0&&e.pc!==undefined){note(PH[K][ph]);shake=.5;ring(24,120,CL[K],0,5)}e.pc=ph}
 if(K==='erlang'){if(sec('n1',ph==2?.12:.18)){bul(eb,e.x,e.y,a,175,m,{rg:430,col:'#ff3030',sz:3});if(ph==2)bul(eb,e.x,e.y,a+.09,175,m,{rg:430,col:'#ff3030',sz:3})}
  if(sec('n2',2.6)){e.rg=(e.rg||0)+.2;for(let i=0;i<16;i++){if(i%4==0)continue;bul(eb,e.x,e.y,e.rg+i/16*6.2832,105,m,{rg:400,col:'#ffd23a',sz:4})}}
  if(ph>=1&&sec('n3',9))spawn(e,1,2);
  if(ph>=1&&sec('n4',3.4))for(let i=-3;i<=3;i++)bul(eb,e.x,e.y,a+i*.045,195,m*1.1,{rg:440,col:'#cfd2d8',sz:3});
  if(ph==2&&sec('n5',6)&&blink(e,'#9ad0ff'))ring(20,115,'#9ad0ff',a,4);return}
 if(K==='silk'){if(sec('n1',.65)){e.sd=Math.floor(T/5)%2?-1:1;e.sa=(e.sa||0)+.11*e.sd;for(let i=0;i<8;i++)bul(eb,e.x,e.y,e.sa+i*.7854,92,m,{rg:420,col:'#e8e8f0',sz:3})}
  if(sec('n2',3.2)){ring(14,80,'#e8b830',0,4);ring(14,112,'#e8b830',.22,4)}
  if(ph>=1&&sec('n3',8))spawn(e,0,3);
  if(ph>=1&&sec('n4',2.2))for(let i=-1;i<=1;i++)bul(eb,e.x,e.y,a+i*.22,85,m,{rg:380,col:'#e8e8f0',sz:5});
  if(ph==2&&sec('n5',.17)){e.sp=(e.sp||0)+.5;bul(eb,e.x,e.y,e.sp,100,m,{rg:400,col:'#d83a2a',sz:3})}return}
 if(K==='mictlan'){if(sec('n1',.85)){e.ms=(e.ms||0)+.26;ring(12,85,'#e8e0cc',e.ms,4)}
  if(sec('n2',1.6))for(let i=-3;i<=3;i++)bul(eb,e.x,e.y,a+i*.15,140,m*1.1,{rg:380,col:'#3fe0b0',sz:4});
  if(ph>=1&&sec('n3',9))spawn(e,0,2);
  if(ph>=1&&sec('n4',5)){ring(18,70,'#ff4a5a',0,5);ring(18,100,'#ff4a5a',.17,5);ring(18,130,'#ff4a5a',.35,5)}
  if(ph==2&&sec('n5',2.2)){e.cx=(e.cx||0)+.3;for(let k=0;k<4;k++)for(let j=0;j<3;j++)bul(eb,e.x,e.y,e.cx+k*1.5708,90+j*25,m,{rg:420,col:'#3fe0b0',sz:4})}return}
 if(K==='vasuki'){if(sec('n1',.5))bul(eb,e.x,e.y,a+Math.sin(T*3)*.5,125,m,{rg:400,col:'#6aff9a',sz:4});
  if(sec('n2',2.1))for(let i=-3;i<=3;i++)bul(eb,e.x,e.y,a+i*.22,130,m,{rg:380,col:'#c8369a',sz:4});
  if(ph>=1&&sec('n3',3.4)){e.vs=(e.vs||0)+.3;for(let i=0;i<20;i++)bul(eb,e.x,e.y,e.vs+i*.314,95,m,{rg:420,col:'#ffe27a',sz:3})}
  if(ph>=1&&sec('n4',9))spawn(e,0,2);
  if(ph==2&&sec('n5',.3))bul(eb,P.x+(Math.random()-.5)*170,P.y-170,1.5708,120,m,{rg:380,col:'#6aff9a',sz:4});
  if(ph==2&&sec('n6',7))blink(e,'#c8369a');return}};
// ---------- boss rewards: dungeon-only pet egg, a unique, and a better chance to meet these portals
function uniq(name){const u=globalThis.LOOT&&LOOT.UNIQ.find(q=>q.nm===name);if(!u)return null;const it={slot:u.slot,tier:u.tier,uq:1};decorate(it,P.c.id);it.nm=u.nm;it.fam=null;if(u.tr)it.tr=Object.assign({},u.tr);if(u.perk)it.perk=u.perk;if(u.rt)it.rt=u.rt;if(it.slot!=='ring'&&!u.perk)it.perk=null;it.bon=it.bon||{};const ks='adsxhwlm'.split('');for(let i=0;i<2;i++){const q=ks.splice(Math.random()*ks.length|0,1)[0];it.bon[q]=(it.bon[q]||0)+(q==='l'?30:q==='m'?20:4+(i?0:1))}return it}
const hu1=hurt;hurt=function(e,d){const n=dr.length,was=e.dead;hu1(e,d);
 for(let i=n;i<dr.length;i++){const q=dr[i];if(q.t=='dport'&&!q.pf){q.pf=1;if(typeof zoneAt==='function'&&zoneAt(q.x,q.y)>=2&&Math.random()<.3)q.k=IDX[Math.random()*IDX.length|0]}}
 if(was||!e.dead||!e.boss||!e.dun||typeof DG==='undefined'||!DG||!DG.d)return;const pd=PD.find(p=>p.k===DG.k);if(!pd)return;
 if(Math.random()<.4&&typeof addEgg==='function'&&typeof eggRoll==='function')addEgg(eggRoll(pd.eggs),'PANTHEON DROP:');
 const items=[];if(pd.uq[0]&&Math.random()<.22){const it=uniq(pd.uq[0]);if(it)items.push(it)}if(pd.uq[1]&&Math.random()<.15){const it=uniq(pd.uq[1]);if(it)items.push(it)}
 if(items.length){dr.push({x:e.x+14,y:e.y,t:'bag',items,col:'white',l:150});note('A PANTHEON TREASURE DROPPED!');if(typeof sfx==='function')sfx('rare')}};
globalThis.MYTHDUN={PD,IDX};
})();
