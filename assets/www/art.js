// ---- sprites (left half, mirrored) ----
const BODY={
tunic:['..bccccc','.abccchc','.abccccc','..bbbbbb','....bbb.','...bbbb.'],
robe:['..bccccc','.abccchc','.abccccc','..cccccc','.bcccccc','bc.cb.cb'],
brute:['aaabbbbb','aaabcccc','aaabcchc','.aabbbbb','...bbbb.','..bbbbb.'],
armor:['ccbbbbbb','cchccccc','cbhccccc','..bbbbbb','...ccc..','...bbcc.'],
demon:['bbabbbbb','bbbabccc','bbbabcch','.bbabbbb','...bbbb.','..bbbbb.']};
const BODYOF={goblin:'tunic',skeleton:'tunic',minotaur:'brute',medusa:'robe',banshee:'robe',kitsune:'tunic',anubis:'tunic',imp:'tunic',orc:'brute',golem:'brute',wraith:'robe',cyclops:'brute',lich:'robe',demon:'demon',titan:'armor',shaman:'tunic',dryad:'robe',dragonkin:'armor',npc_alch:'robe',npc_smith:'brute',npc_quest:'robe',npc_pack:'tunic'};
const HEAD={
goblin:['........','........','....aaaa','...ahhaa','..aaaaaa','a.aaaaaa','aaaaykaa','.aaaaaaa','..aaaaab','...aaaak'],
skeleton:['........','....aaaa','...aaaah','...aaaaa','..aaaaaa','..aakkak','..aaaaaa','...aaaaa','....akak','....bbbb'],
minotaur:['c.......','cc..aaaa','.ccaaaaa','..caahaa','..aaaaaa','..aaykaa','..aaaaaa','...aaaaa','..aaaaab','...aabcc'],
medusa:['b..b.b.b','bb.bbbbb','.bbbaaaa','..baahaa','..baaaaa','..aaykaa','..aaaaaa','...aaaaa','...aaaak','....aaab'],
banshee:['....bbbb','...bbbbb','..bbaaaa','..baaaaa','..baakka','..baaaaa','..baaakk','...baakk','...baaak','....baaa'],
kitsune:['a.......','aa...aaa','aaaaaaaa','aaahaaaa','.aaaaaaa','.aaykaww','..aaawww','..aawwwk','...aaaww','....aaaw'],
anubis:['..a.....','..aa..aa','..aaaaaa','..aahaaa','..aaaaaa','..aaykaa','...aaaaa','...aaakk','...aaaab','..cccccc'],
imp:['........','a.......','aa...aaa','.aaaaaaa','.aaahaaa','.aaykaaa','..aaaaaa','...aaaaa','...aaaak','....bbbb'],
orc:['........','....cccc','...ccccc','..caaaaa','..aaykaa','..aaaaaa','..awaaaa','..aaaaab','...aaaak','....bbbb'],
golem:['........','........','...bbbbb','..baaaah','..bayyaa','..baaaaa','..bbbbbb','aaabbbbb','aaabaaaa','aaabaahb'],
wraith:['....bbbb','...bbbbb','..bbbbbb','..bbbbbb','..bbrrbb','..bbbbbb','..bbbbbb','...bbbbb','...bbbba','..bbbaaa'],
cyclops:['........','....aaaa','...aaaaa','..aaaaaa','..aaawww','..aaawkk','..aaaaaa','...aaaab','...aaabb','...bbbbb'],
lich:['...y.y.y','...yyyyy','..aaaaaa','..aaaaaa','..aakkak','..aaaaaa','...aaaak','....akak','....bbbb','...bbbbb'],
demon:['w.......','ww..aaaa','.waaaaaa','..aahaaa','..aaykaa','..aaaaaa','...aaaaa','...aaakk','....awaw','....bbbb'],
titan:['..y.y.yy','..yyyyyy','..aaaaaa','..aaaaaa','..akkkkk','..aaaaaa','..aaaaab','...aaabb','..ccaaaa','cccbbbbb']};
HEAD.npc_alch=HEAD.goblin;HEAD.npc_smith=HEAD.orc;HEAD.npc_quest=HEAD.skeleton;HEAD.npc_pack=HEAD.kitsune;
HEAD.shaman=['c..c.c.c','cc.ccccc','.bbbbbbb','..baaaaa','..baaaaa','..aaykaa','..aarraa','...aaaaa','...aaaab','....bbbb'];
HEAD.dryad=['b..b..by','bbbbbbbb','.bbaaaaa','..baahaa','..baaaaa','..aaykaa','..aaaaaa','...aaaaa','...aaaak','....aaab'];
HEAD.dragonkin=['w..w....','ww.waaaa','.wwaaaaa','..aahaaa','..aaykaa','..aaaaaa','...aakaa','...aaaaa','...awaaw','..ccbbbb'];
const E8='........';
const FULL={
slime:[E8,E8,E8,E8,'....aaaa','..aaaaaa','.aaahhaa','.aaahaaa','aaaaaaaa','aaakwaaa','aaaaaaaa','aaaaabbb','abaaaaaa','bbbbbbbb','.bbbbbbb',E8],
scarab:[E8,E8,'......cc','....aaaa','...aaaaa','..bbbbbb','.abhaaak','cabaaaak','ca.baaak','.abhaaak','cabaaaak','c.bbaaak','..bbbbbb','...bbbbb',E8,E8],
harpy:['....bbbb','...bbbbb','...baaaa','...bayka','....aaaa','cc..baaa','cccbaaaa','ccccaaah','bcccbaaa','.bccbaaa','..bc.baa','...b..aa','......aa','......ba','....c..c',E8],
crab:[E8,E8,E8,E8,E8,'cc......','ccc..aaa','.cc.aaaa','..baaaaa','.baaykaa','bbaaaaaa','bbaahaaa','b.bbbbbb','..b.b.b.',E8,E8],
wolf:['.a......','.aa..aaa','.aaaaaaa','..aahaaa','..aaaaaa','..aaykaa','...aaaaa','...aawwk','....aaww','..aaaaaa','.aaaaaaa','.aabaaaa','.aabaaah','.aab.bba','.ab..ab.','.bb..bb.'],
spider:[E8,E8,'b.......','bb..aaaa','.bbaaaaa','..baarra','bbbaaaaa','.bbbaaha','b.bbaaaa','b..bacca','...baccc','...bbacc','....bbaa','.....bbb',E8,E8],
treant:['..aaaaaa','.aaaaaaa','aaaahaaa','aaaaaaaa','..aaccyc','..acckkc','cc.cccbc','c..cccbc','...ccbcc','...cbccc','...cbccc','..ccbccc','..cbbccc','.ccbb.cc','cc.bb..c','c.......'],
griffin:['......aa','.....aaa','....aayk','....aacc','bb..aaaa','bbb.aaaa','bbbbaaha','bbbbaaaa','bbb.cccc','bb..cccc','b...cccc','....cccc','....cc.c','....cc.c','...ccc.c','...bb..b'],
tree:[E8,'....aaaa','..aaaaaa','.aaahhaa','.aahaaaa','aaaaaaaa','aaaaaaab','.aaaaabb','..aabbbb','......cc','......cc','......cc','......cc','....cccc',E8,E8],
pine:['......aa','......aa','.....aaa','....aaaa','...aahaa','..aaaaaa','...aaaaa','..aaaaaa','.aaaaaaa','aaaaaaab','......cc','......cc','......cc',E8,E8,E8],
rock:[E8,E8,E8,E8,E8,E8,'......aa','....aaaa','..aahhaa','.aaahaaa','aaaaaaab','aaaaabbb','aabbbbbb','bbbbbbbb',E8,E8],
crystal:[E8,'......aa','......aa','.....aaa','..a..aha','..aa.aaa','..aaaaaa','.aaaahaa','.aaahaaa','.baaaaaa','..bbbbbb',E8,E8,E8,E8,E8],
bag:['...c','..aa','.aaa','aabb','aabb','aaaa','.aaa','..aa']};
const ART={};const mir=r=>r.map(s=>s+s.split('').reverse().join(''));
for(const k in HEAD)ART[k]=mir(HEAD[k].concat(BODY[BODYOF[k]]));
for(const k in FULL)if(k!='bag')ART[k]=mir(FULL[k]);
ART.fountain=ART.rock;
['brown','pink','purple','blue','white'].forEach(c=>ART['bag_'+c]=mir(FULL.bag));
const COL={shaman:['#c98a5a','#5a2a18','#3a7bff'],dryad:['#9ad67a','#2e6a2a','#5aa84a'],dragonkin:['#d63030','#7a1414','#e8b030'],goblin:['#5fb33a','#2c6b22','#8a5a2b'],skeleton:['#f2efe2','#9a9a8c','#6b6b60'],minotaur:['#a0602c','#55301a','#e8dcb8'],medusa:['#4fc77a','#23724a','#f2c230'],
banshee:['#bfe6ff','#5d95d6','#e8f4ff'],kitsune:['#f5892a','#a8480e','#ffffff'],anubis:['#4a4a66','#22222e','#f2c230'],thunderbird:['#ffd633','#3a7bff','#ff9020'],
hydra:['#2f9ad6','#14507a','#9be0ff'],dragon:['#d63030','#7a1414','#ff9a2a'],slime:['#5fdc5f','#2f8a2f','#ffffff'],scarab:['#2fae9a','#16665a','#e8c24a'],
harpy:['#d8a878','#6a3a2a','#8a6ad6'],imp:['#ff6a3a','#9a2a10','#8a2a10'],orc:['#6aa84f','#3a6a2a','#9aa5b5'],golem:['#9a9aa8','#55556a','#6a6a80'],
wraith:['#7fdcff','#2f6a9a','#3f86b8'],cyclops:['#d09a6a','#7a4a2a','#8a5a3a'],lich:['#e0e0d0','#403060','#6a3ab0'],demon:['#d82828','#5a0f0f','#9a1a1a'],
titan:['#ffd23a','#a02020','#b0b8c8'],crab:['#e0603a','#8a2a18','#ff9a6a'],wolf:['#8a8a96','#4a4a58','#6a6a78'],spider:['#4a3a5a','#24182e','#c03060'],
treant:['#3a8a3a','#1d5a28','#7a4a22'],griffin:['#f0e8d8','#8a5a2a','#d8a848'],
npc_alch:['#9a7ad6','#4a2a7a','#7a4ab0'],npc_smith:['#d08a5a','#7a3a1a','#b04a2a'],npc_quest:['#f2efe2','#8a7a2a','#e0b030'],npc_pack:['#e8c880','#7a5a2a','#3a8ad6'],
tree:['#3aa04a','#1d5f28','#7a4a22'],pine:['#2a7f46','#17502e','#6a4222'],rock:['#8e8a96','#5a5662','#444444'],crystal:['#b070ff','#5a2a8a','#e0c0ff'],fountain:['#7fc8ff','#3a78c0','#bfe6ff'],
bag_brown:['#a0702a','#6a4818','#ddccaa'],bag_pink:['#ff7ad6','#b0348a','#ffd0f0'],bag_purple:['#a050ff','#5a22a8','#e0c8ff'],bag_blue:['#3ad0ff','#1a6a9a','#cff'],bag_white:['#ffffff','#aaaabb','#ffff99']};
for(const k in BODYOF)if(!ART[k]){ART[k]=mir(HEAD[k].concat(BODY[BODYOF[k]]))}
const PAL={w:'#fff',k:'#111',y:'#ffe033',r:'#f33'};
function lit(h){const n=parseInt(h.slice(1),16),f=v=>Math.min(255,v+70);return'rgb('+f(n>>16)+','+f(n>>8&255)+','+f(n&255)+')'}
const SP={},FL={};
function S(id){if(SP[id])return SP[id];const art=ART[id],cols=COL[id],N=art.length,M=art[0].length,c=document.createElement('canvas');c.width=M+2;c.height=N+2;const x=c.getContext('2d');
 const col=ch=>PAL[ch]||(ch=='a'?cols[0]:ch=='b'?cols[1]:ch=='c'?cols[2]:lit(cols[0]));
 for(let y=0;y<N;y++)for(let i=0;i<M;i++)if(art[y][i]!='.'){x.fillStyle='#000';x.fillRect(i,y,3,3)}
 for(let y=0;y<N;y++)for(let i=0;i<M;i++)if(art[y][i]!='.'){x.fillStyle=col(art[y][i]);x.fillRect(i+1,y+1,1,1)}
 const f=document.createElement('canvas');f.width=c.width;f.height=c.height;const fx=f.getContext('2d');fx.drawImage(c,0,0);fx.globalCompositeOperation='source-atop';fx.fillStyle='#fff';fx.fillRect(0,0,c.width,c.height);
 FL[id]=f;return SP[id]=c}
function spr(id,x,y,k,flip,bob,flash){const c=S(id),w=c.width*k,h=c.height*k;ctx.save();ctx.translate(Math.round(x),Math.round(y+(bob||0)));if(flip)ctx.scale(-1,1);ctx.drawImage(flash?FL[id]:c,-w/2,-h/2,w,h);ctx.restore()}
function shadow(x,y,w){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+w*.4,w*.4,w*.15,0,0,7);ctx.fill()}
