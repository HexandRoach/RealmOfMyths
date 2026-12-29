// skins.js v15.1: hero-specific skin bundles (3 per hero): new palettes, headgear, wings, capes, auras and sometimes a new weapon look
const PT={
crown:(d,px,sy,c)=>{for(let x=4;x<=11;x++)px(x,1,c);[4,6,9,11].forEach(x=>px(x,0,c));px(7,-1,c);px(8,-1,c);px(7,1,'#e03030');px(8,1,'#3070ff')},
icicles:(d,px,sy,c)=>{for(let x=4;x<=11;x++)px(x,1,c);[[4,0],[5,-1],[6,-2],[7,-3],[8,-3],[9,-2],[10,-1],[11,0]].forEach(p=>px(p[0],p[1],c))},
halo:(d,px,sy,c)=>{for(let x=6;x<=9;x++){px(x,-4,c);px(x,-1,c)}[[5,-3],[5,-2],[10,-3],[10,-2]].forEach(p=>px(p[0],p[1],c))},
horns:(d,px,sy,c)=>{[[3,1],[2,0],[2,-1],[1,-2],[1,-3],[2,-4]].forEach(p=>sy(p[0],p[1],c))},
wings:(d,px,sy,c,c2)=>{if(d=='up'){for(let y=3;y<=12;y++)for(let x=-6;x<=1;x++)if(x>=-6+Math.abs(y-7))sy(x,y,(x+y)%3?c:c2)}else if(d=='down'){for(let y=4;y<=10;y++){sy(0,y,c);sy(1,y,y%2?c2:c);if(y<9)sy(-1,y,c2)}for(let y=2;y<=4;y++)sy(-1-(y==2?1:0),y,c)}else{for(let y=2;y<=10;y++)for(let x=1;x<=1+(10-y)*.7;x++)px(x,y,(x+y)%3?c:c2)}},
cape:(d,px,sy,c,c2)=>{if(d=='up'){for(let y=10;y<=15;y++)for(let x=3;x<=12;x++)px(x,y,(x+y)%5?c:(c2||c))}else if(d=='side'){for(let y=9;y<=15;y++)for(let x=1;x<=4;x++)px(x,y,c)}else{for(let y=10;y<=15;y++){sy(1,y,c);sy(0,y,c2||c);if(y>12)sy(2,y,c)}}},
flames:(d,px,sy,c,c2)=>{[[5,1],[7,0],[9,0],[11,1]].forEach((p,i)=>{for(let h=0;h<3+i%2;h++)px(p[0],p[1]-1-h,h<2?c:c2)})},
helm:(d,px,sy,c,c2)=>{const w=[3,5,5,6,6];for(let y=0;y<5;y++)for(let x=8-w[y];x<8+w[y];x++)px(x,y,(x==7||x==8)&&y<4?c2:c);for(let x=2;x<=13;x++)px(x,4,c2)},
hood:(d,px,sy,c,c2)=>{const w=[3,5,5,6,6,6,6,6,6];for(let y=0;y<9;y++)for(let x=8-w[y];x<8+w[y];x++){if(y>=5&&x>=5&&x<=10&&d!='up')continue;if(d=='up'||y<5||x<5||x>10)px(x,y,y%4==0?c2:c)}},
eyepatch:(d,px,sy,c)=>{if(d!='down')return;px(10,5,c);px(11,5,c);px(10,4,c);px(11,6,c);for(let i=0;i<5;i++)px(9-i,3-(i>>1),c)},
mask:(d,px,sy,c,c2)=>{if(d=='up')return;const a=d=='down'?5:10,b=d=='down'?10:13;for(let y=6;y<=8;y++)for(let x=a;x<=b;x++)px(x,y,y==7?c2:c)},
skullmask:(d,px,sy,c)=>{if(d=='up')return;const a=d=='down'?5:10,b=d=='down'?10:13;for(let y=6;y<=9;y++)for(let x=a;x<=b;x++)px(x,y,(y==8&&x%2==0)?'#222222':c)},
bandana:(d,px,sy,c)=>{for(let x=2;x<=13;x++){px(x,2,c);px(x,3,c)}if(d=='side'){px(1,3,c);px(0,4,c);px(0,5,c);px(1,5,c)}else{px(14,3,c);px(15,4,c);px(15,5,c);px(14,5,c)}},
laurel:(d,px,sy,c)=>{for(let x=3;x<=12;x++)px(x,2+((x%2)?0:1),c)},
antlers:(d,px,sy,c)=>{[[4,1],[3,0],[3,-1],[2,-2],[1,-3],[3,-3],[2,-4],[1,-5],[3,-5]].forEach(p=>sy(p[0],p[1],c))},
leaves:(d,px,sy,c,c2)=>{[[-1,6],[0,12],[16,8],[15,13],[-2,10],[17,11],[1,3],[14,4]].forEach((p,i)=>{px(p[0],p[1],i%2?c:(c2||c));px(p[0]+1,p[1]+1,c)})},
shoulders:(d,px,sy,c)=>{[[1,10],[0,9],[1,9],[0,8],[2,10]].forEach(p=>sy(p[0],p[1],c))},
armor:(d,px,sy,c,c2)=>{const x0=d=='side'?5:4,x1=d=='side'?10:11;for(let y=10;y<=13;y++)for(let x=x0;x<=x1;x++)px(x,y,y==10?c2:((x==7||x==8)&&d!='up')?c2:c)},
scarf:(d,px,sy,c)=>{for(let x=4;x<=11;x++)px(x,10,c);px(6,11,c);px(6,12,c);px(7,13,c);if(d=='side')for(let i=0;i<6;i++)px(3-i,10+(i%2),c)},
aura:(d,px,sy,c)=>{[[-3,2],[18,4],[-2,12],[17,13],[-4,7],[19,9],[7,-6],[1,-4],[14,-3]].forEach(p=>{px(p[0],p[1],c);px(p[0]+1,p[1],c);px(p[0],p[1]+1,c)})},
runes:(d,px,sy,c)=>{if(d=='up')return;[[7,11],[8,11],[7,12],[8,13],[6,12],[9,12]].forEach(p=>px(p[0],p[1],c))},
tails:(d,px,sy,c,c2)=>{for(let i=0;i<5;i++)for(let h=0;h<7;h++){if(d=='side')px(3-h,11+(i-2)*1.5+Math.sin(h*.8+i)*1.2,h>4?c2:c);else px(7.5+(i-2)*(1+h*.55),9-h,h>4?c2:c)}},
kabuto:(d,px,sy,c,c2)=>{PT.helm(d,px,sy,c,c2);[[3,-1],[4,-2],[5,-3],[6,-3],[9,-3],[10,-3],[11,-2],[12,-1]].forEach(p=>px(p[0],p[1],c2))},
nemes:(d,px,sy,c,c2)=>{for(let y=0;y<=2;y++)for(let x=3;x<=12;x++)px(x,y,c);for(let y=3;y<=11;y++)[2,3,4].forEach(x=>{px(x,y,(y%2)?c:c2);px(15-x,y,(y%2)?c:c2)})},
tentacles:(d,px,sy,c)=>{for(let y=3;y<=13;y++){sy(1+Math.round(Math.sin(y*.9)*1.4),y,c);sy(2+Math.round(Math.sin(y*.9+1)*1.2),y+1,c)}},
cracks:(d,px,sy,c)=>{[[5,3],[6,4],[6,5],[7,6],[9,11],[10,12],[8,13],[7,14],[5,11]].forEach(p=>px(p[0],p[1],c))},
oni:(d,px,sy,c)=>{PT.horns(d,px,sy,c);if(d!='up'){px(4,7,c);px(5,8,c);px(11,7,c);px(10,8,c)}},
wingedhelm:(d,px,sy,c,c2)=>{PT.helm(d,px,sy,c,c);[[1,3],[0,2],[1,2],[0,1],[-1,0],[0,0]].forEach(p=>sy(p[0],p[1],c2))},
straw:(d,px,sy,c,c2)=>{for(let y=-4;y<=2;y++){const hw=Math.round(2+(y+4)*2.3);for(let x=Math.round(7.5-hw);x<=Math.round(7.5+hw);x++)px(x,y,(x+y)%2?c:(c2||c))}}};
const SKB={},SKP=[250,350,500];
const SKD={
goblin:[['Rat King',['#8fcf4a','#4a3a10','#d8a830'],[['crown','#ffd23a'],['cape','#8a1c1c','#5a1010']],'kris',0],['Brigand',['#5a9a3a','#2a4a1e','#6a4a2a'],[['hood','#3a5a2a','#2a3a1a'],['mask','#6a4a2a','#4a2a1a']],0,1],['Ember Imp',['#e0603a','#6a1a10','#ffb030'],[['horns','#ffe0a0'],['flames','#ff8a20','#ffd23a']],0,0]],
skeleton:[['Warden',['#c0c8d0','#5a6270','#d8b040'],[['helm','#8a94a4','#c0c8d0'],['shoulders','#8a94a4'],['cape','#3a2a4a']],0,0],['Revenant',['#bfe6ff','#4a7ab0','#ffffff'],[['icicles','#e8f8ff'],['aura','#bfe6ff']],0,0],['Corsair',['#e8e0cc','#6a1a1a','#d8a030'],[['bandana','#c02a2a'],['eyepatch','#111111'],['cape','#6a1a1a','#4a0a0a']],'sword',0]],
minotaur:[['Champion',['#c08a3a','#6a4a1a','#ffd23a'],[['armor','#d8b040','#8a6a20'],['horns','#ffffff'],['shoulders','#d8b040']],0,0],['Ashen',['#6a6a72','#2a2a30','#ff6a20'],[['horns','#3a3a40'],['flames','#ff6a20','#ffd23a'],['runes','#ff6a20']],0,0],['Cretan',['#f0ead8','#a89a80','#ffd23a'],[['laurel','#6aaa3a'],['horns','#ffd23a'],['shoulders','#d8d0b8']],0,0]],
medusa:[['Empress',['#8fcf9a','#2a5a3a','#ffd23a'],[['crown','#ffd23a'],['aura','#ffd23a']],0,0],['Siren',['#6ac0e0','#1a4a8a','#40ffe0'],[['tentacles','#2a8aaa'],['aura','#40ffe0']],0,1],['Statue',['#9a9aa4','#4a4a54','#6a6a76'],[['cracks','#2a2a30'],['shoulders','#6a6a76']],0,0]],
banshee:[['Winter',['#e8f4ff','#6a8ac8','#ffffff'],[['hood','#bfd8f8','#6a8ac8'],['icicles','#ffffff']],0,0],['Keening',['#f0c8d0','#8a1a2a','#ff6a7a'],[['wings','#8a1a2a','#c02a3a'],['runes','#ff6a7a']],0,0],['Moonlit',['#d8d8f8','#3a3a7a','#ffe890'],[['halo','#ffe890'],['aura','#ffe890'],['cape','#3a3a7a']],0,0]],
kitsune:[['Nine-Tail',['#ffb050','#a8480e','#ffffff'],[['tails','#ffb050','#ffffff'],['aura','#ffe0a0']],0,1],['Miko',['#fff0e8','#c02a2a','#ffffff'],[['halo','#ffd23a'],['scarf','#c02a2a'],['runes','#c02a2a']],0,0],['Nightfox',['#5a4a8a','#1a1430','#c070ff'],[['aura','#c070ff'],['scarf','#c070ff'],['runes','#c070ff']],0,0]],
anubis:[['Pharaoh',['#3a3a52','#14141e','#ffd23a'],[['nemes','#ffd23a','#2a5ab0'],['armor','#ffd23a','#8a6a20']],0,0],['Sandborn',['#c8a870','#6a4a22','#e8d8a8'],[['hood','#e8d8a8','#a88a58'],['scarf','#e8d8a8'],['shoulders','#a88a58']],0,0],['Judge',['#2a4a3a','#0a1a14','#6aff9a'],[['crown','#6aff9a'],['runes','#6aff9a'],['aura','#6aff9a'],['cape','#14241c']],0,0]],
shaman:[['Thunder',['#c98a5a','#2a3a6a','#7ac0ff'],[['wings','#7ac0ff','#2a3a6a'],['aura','#ffee66']],0,0],['Spirit',['#e8e0d0','#3a3a44','#9ad8ff'],[['skullmask','#f0ead8'],['antlers','#8a7a5a'],['runes','#9ad8ff']],0,0],['Stormcall',['#a8c8f8','#1a2a5a','#ffee44'],[['crown','#ffee44'],['aura','#ffee44']],0,0]],
dryad:[['Autumn',['#e8c88a','#8a4a1a','#ff8a2a'],[['leaves','#ff8a2a','#d83a1a'],['antlers','#8a4a1a']],0,0],['Blossom',['#ffe0e8','#8a4a6a','#ff8ab8'],[['laurel','#ff8ab8'],['halo','#ffb8d0'],['leaves','#ff8ab8']],0,0],['Elder Oak',['#8a6a4a','#3a2a1a','#5aa84a'],[['antlers','#5a3a1a'],['leaves','#5aa84a'],['cracks','#2a1a0a']],0,0]],
dragonkin:[['Wyrmlord',['#e8b030','#7a4a10','#ff4a2a'],[['wings','#ff4a2a','#7a1414'],['horns','#ffffff'],['flames','#ff8a20','#ffd23a']],0,0],['Icedrake',['#8ad0f0','#2a5a8a','#ffffff'],[['wings','#bfe6ff','#4a8ac8'],['icicles','#ffffff']],0,0],['Obsidian',['#3a3a48','#101018','#ff4a2a'],[['wings','#2a2a38','#ff4a2a'],['horns','#ff4a2a'],['runes','#ff4a2a']],0,0]],
nightblade:[['Crimson',['#6a1a2a','#2a0a12','#ff4a5a'],[['hood','#4a0f1c','#2a0a12'],['scarf','#ff4a5a']],0,0],['Lunar',['#aab8e8','#2a3060','#ffffff'],[['hood','#2a3060','#1a2048'],['mask','#e8e8ff','#aab8e8'],['aura','#ffffff']],0,0],['Reaper',['#2a1a3a','#0a0614','#b070ff'],[['skullmask','#e8e0cc'],['cape','#14081f','#0a0614'],['flames','#b070ff','#e0b0ff']],0,0]],
huntress:[['Selene',['#e8d8c0','#3a4a6a','#aab8ff'],[['laurel','#aab8ff'],['cape','#3a4a6a','#2a3a5a'],['aura','#aab8ff']],0,0],['Ranger',['#c8a070','#2a5a2a','#8aca4a'],[['hood','#2a5a2a','#1a3a1a'],['leaves','#8aca4a']],0,0],['Sunlance',['#d9a066','#8a5a1a','#ffd23a'],[['helm','#ffd23a','#c08a20'],['armor','#ffd23a','#8a5a1a'],['shoulders','#ffd23a']],0,0]],
ronin:[['Daimyo',['#d8b890','#8a1a1a','#ffd23a'],[['kabuto','#8a1a1a','#ffd23a'],['armor','#8a1a1a','#ffd23a'],['shoulders','#8a1a1a']],0,1],['Monk',['#c9a779','#6a6a72','#e8e0cc'],[['straw','#e8e0cc','#c8b898'],['scarf','#6a6a72']],0,1],['Ghost',['#a8d8f8','#2a4a7a','#e8ffff'],[['kabuto','#4a6aa8','#e8ffff'],['aura','#a8d8f8'],['runes','#e8ffff']],0,1]],
shinobi:[['Fang',['#1a1a28','#08080e','#ff2a2a'],[['aura','#ff2a2a'],['scarf','#ff2a2a']],0,0],['Oni',['#8a1a2a','#2a0a12','#ffd23a'],[['oni','#ffd23a'],['mask','#ffd23a','#c0392b']],0,0],['Frost',['#8ad0f0','#1a3a5a','#ffffff'],[['hood','#1a3a5a','#0a2040'],['icicles','#ffffff'],['scarf','#ffffff']],0,0]],
helwitch:[['Matriarch',['#e8e0cc','#3a3028','#ffd23a'],[['antlers','#e8e0cc'],['runes','#ffd23a']],0,0],['Wraith',['#a8d8f0','#1a3a5a','#e8ffff'],[['hood','#1a3a5a','#0a2040'],['icicles','#e8ffff'],['aura','#bfe6ff']],0,0],['Plague',['#8aa84a','#2a3a1a','#c8ff4a'],[['hood','#3a4a22','#1a2a10'],['aura','#c8ff4a'],['leaves','#c8ff4a']],0,0]],
skald:[['Jarl',['#e8d0b0','#3a5a8a','#bfe6ff'],[['helm','#8a9ab0','#bfe6ff'],['cape','#3a5a8a','#2a4a7a']],0,0],['Valkyrie',['#f0d8b8','#8a6a2a','#ffd23a'],[['wingedhelm','#ffd23a','#ffffff'],['armor','#ffd23a','#8a6a2a']],0,0],['Raven',['#c8b8a8','#1a1a28','#8a6aff'],[['hood','#1a1a28','#0a0a14'],['wings','#1a1a28','#4a3a6a'],['aura','#8a6aff']],0,0]],
kensei:[['Moonblade',['#e8e8f8','#6a6aa8','#ffe890'],[['halo','#ffe890'],['aura','#ffe890'],['cape','#6a6aa8']],0,0],['Sage',['#f0d8c0','#8a1a1a','#ffd23a'],[['bandana','#ffd23a'],['scarf','#8a1a1a'],['runes','#ffd23a']],0,0],['Stormmonk',['#d8e0f0','#2a3a6a','#7ac0ff'],[['hood','#2a3a6a','#1a2a4a'],['aura','#7ac0ff'],['runes','#7ac0ff']],0,0]],
caller:[['Jaguar',['#d8a050','#3a2a10','#ffd23a'],[['hood','#d8a050','#3a2a10'],['runes','#3a2a10']],0,0],['Dancer',['#d8f8f0','#2a6a6a','#7affea'],[['crown','#7affea'],['cape','#2a6a6a','#1a4a4a'],['aura','#7affea']],0,0],['Sunpriest',['#e8b060','#8a3a1a','#ffd23a'],[['halo','#ffd23a'],['armor','#ffd23a','#8a3a1a'],['aura','#ffd23a']],0,0]]};
for(const h in SKD)SKB[h]=SKD[h].map((s,i)=>({id:h+':'+i,n:s[0],p:s[1],x:s[2],w:s[3],nb:s[4],price:SKP[i],kind:'sk'+(i+1)}));
SKP.forEach((p,i)=>{PRICE['sk'+(i+1)]=p;save.cos.own['sk'+(i+1)]=save.cos.own['sk'+(i+1)]||{}});PRICE.skin=0;save.cos.own.skin['']=1;
let CURSK=null;
function skinSpec(id){const e=cosOf(id);return e.sk&&SKB[id]?SKB[id].find(s=>s.id==e.sk)||null:null}
function skinParts(sp,d){const o=[],px=(x,y,c)=>o.push([Math.round(x),Math.round(y),c]),sy=(x,y,c)=>{px(x,y,c);px(15-x,y,c)};sp.x.forEach(a=>{if(PT[a[0]])PT[a[0]](d,px,sy,a[1],a[2])});return o}
const S17=S;
S=function(id,fr,dir,atk){const sp=HEROW.has(id)?skinSpec(id):null;if(!sp)return S17(id,fr,dir,atk);const oc=COL[id],ow=HWT[id],ocs=COSF[id];COL[id]=sp.p;if(sp.w)HWT[id]=sp.w;if(sp.nb)COSF[id]=null;CURSK=sp;try{return S17(id,fr,dir,atk)}finally{COL[id]=oc;HWT[id]=ow;COSF[id]=ocs;CURSK=null}};
const wp17=weaponPix;
weaponPix=function(id,dir,atk){const r=wp17(id,dir,atk);return CURSK?skinParts(CURSK,dir).concat(r):r};
const of17=optsFor;
optsFor=function(t){if(t!=0)return of17(t);const h=MR.hid||P.c.id;return[{id:'',n:'Default',kind:'skin',sw:null}].concat((SKB[h]||[]).map(s=>({id:s.id,n:s.n,kind:s.kind,sw:s.p[2]})))};
for(const k in SP)delete SP[k];for(const k in FL)delete FL[k];
