// art2.js: extra sprites for v7 (bosses, enemies, world objects, dungeon props)
function addHead(id,head,body,col){HEAD[id]=head;BODYOF[id]=body;ART[id]=mir(head.concat(BODY[body]));COL[id]=col}
function addFull(id,rows,col){ART[id]=mir(rows);COL[id]=col}
addHead('redcap',['......cc','.....ccc','....cccc','...ccccc','..bbbbbb','a.aaaaaa','aaaaykaa','.aaaaaaa','..aawwab','...aaaak'],'tunic',['#7ab04a','#3a5a22','#d02828']);
addHead('warden',['....cccc','...cccyc','..aaaaaa','..abbbab','..aabkka','..abbbab','..aaaaaa','...abbba','...aaaaa','....bbbb'],'robe',['#d8c89a','#8a7a5a','#e8c040']);
addHead('jarl',['..c.c.c.','.cccccc.','.cccccc.','..aaaaaa','..akaaka','..aaaaaa','..aaaaaa','...abbba','...abbba','....bbbb'],'brute',['#ff8a2a','#8a2a10','#ffe040']);
addHead('oni',['ww.....w','.wwaaaaa','..aaaaaa','..aahaaa','..aaykaa','..aaaaaa','..awaaaw','...aaaaa','...awawa','....bbbb'],'brute',['#d83a3a','#7a1a1a','#f2efe2']);
addHead('jotun',['..cccccc','..caaaaa','..aaaaaa','..aahaaa','..aakkaa','..aaaaaa','..cccccc','...cccca','...ccccc','....cccc'],'armor',['#bfe0ff','#5a88b8','#e8f4ff']);
addHead('minoking',['w..yyyy.','ww.yyyyy','.wwaaaaa','..aahaaa','..aaykaa','..aaaaaa','...aaakk','...aaaaa','...abbba','....bbbb'],'brute',['#a0602c','#55301a','#f2c230']);
addHead('mummy',['....cccc','...caaaa','..caaaaa','..abbbab','..aabkka','..abbbab','..aaaaaa','...abbba','...aaaaa','....bbbb'],'robe',['#e0d4b0','#9a8a60','#c8b88a']);
addHead('ember',['..c..c..','..cccc..','.cccccc.','.caaaacc','.caykaac','.caaaaac','..caaac.','...cac..','....c...','........'],'robe',['#ff7a2a','#c03a10','#ffe070']);
addHead('draugr',['...cccc.','..cccccc','..cbbbbb','..baaaaa','..baakka','..baaaaa','...aaaaa','...bbaab','...bbbbb','....bbbb'],'armor',['#7a9a9a','#3a5058','#9aa5b5']);
addFull('hydra',['.aa..aa.','akaa.aka','aaaa.aaa','.ba..ab.','.ba..ab.','..baabaa','..bbaaaa','.bbaaaah','bbaaaaah','bbaaahaa','bbaaaaaa','.bbaaaaa','..bbbbba','..cbbbbb','.cc.bbbb','cc....bb'],['#3aa05a','#1a5a30','#e8d040']);
addFull('leviathan',['....cc..','...cccc.','..bccaaa','..baaaaa','.baahaaa','.baakkaa','.baaaaaa','.bawaaaw','..baaaaa','..bbaaaa','...bbbaa','...bbbbb','....bbbb','.....bbb','......bb','........'],['#2a8ad0','#124a80','#9be0ff']);
const BATROWS=['b.......','bb...a..','bbb.aaaa','bbbaaaaa','bbbaakka','.bbaaaaa','..baaaww','...baaaa','....aaab','....abab','.....b.b','........'];
addFull('bat',BATROWS,['#5a3a6a','#2a1a3a','#e03a5a']);
addFull('camazotz',BATROWS,['#3a2a4a','#150d22','#ff3a3a']);
const OBN={};
['bush','palm','ruin','obelisk','mush','flowers','deadtree','p_pillar','p_urn','p_bones','p_crate','p_coffin','p_cauldron','p_icecryst','p_coral'].forEach(n=>{OBN[n]=OB.length;OB.push(n)});
const NOBLOCK=new Set([OBN.bush,OBN.mush,OBN.flowers]);
addFull('bush',['........','....aaaa','..aaahaa','.aaahaaa','aaaaaaab','aaaaabbb','.bbbbbbb'],['#4aa03a','#2a6a2a','#fff']);
addFull('flowers',['........','.....r..','..y.rrr.','.yyy.r.w','..y..c.w','.aaaaaac'],['#4aa03a','#2a6a2a','#e8c040']);
addFull('mush',['........','....aaaa','..aaawaa','.aaaaaaa','.bbbbbbb','....cccc','....cccc','...ccccc'],['#d03a3a','#802020','#e8e0d0']);
addFull('palm',['aa.....a','.aaa.aaa','..aaaaaa','...aaaaa','.aaaaayy','aa..aaaa','....aaac','.....acc','.....ccc','.....ccc','.....ccc','....cccc','....cbcc','...cbbbc'],['#4aa03a','#256a2a','#9a7a3a']);
addFull('ruin',['....aaaa','...aaaah','...abaaa','...aaaaa','..bbaaaa','..aaaaah','..baaaaa','..aabaaa','.aaaaaaa','.bbbbbbb','bbbbbbbb'],['#a8a2b0','#6a6472','#c0baca']);
addFull('obelisk',['.......a','.......a','......aa','......aa','.....aha','.....aaa','.....aaa','....aaaa','....ahaa','....aaaa','...abaaa','...bbbbb','..bbbbbb','..bbbbbb','.bbbbbbb','bbbbbbbb'],['#9a70e0','#3a2a5a','#e0c8ff']);
addFull('deadtree',['..c...c.','..cc.cc.','...ccc..','.c.ccc.c','.cc.cc.c','..cccc..','....cc..','....cc..','...cccc.','..cc.ccc'],['#6a5a4a','#3a2e22','#8a7a66']);
addFull('p_pillar',['.aaaaaaa','.abbbbbb','..aaaaab','..aahaab','..aaaaab','..aahaab','..aaaaab','..aahaab','..aaaaab','.abbbbbb','aaaaaaaa'],['#b8aa94','#7a6e5c','#d4c8b2']);
addFull('p_urn',['....aaaa','...abbbb','....aaab','...aaaaa','..aahaaa','..aaaaaa','..aaaaaa','...aaaab','....bbbb'],['#a8683a','#5a2e14','#d89858']);
addFull('p_bones',['........','..a...a.','.aaa.aaa','aabaaaba','.aaaaaaa','..bbbbbb'],['#e8e0cc','#8a8470','#fff']);
addFull('p_crate',['aaaaaaaa','abbbbbbb','abaaaaaa','abaaaaaa','abaaaaaa','abbbbbbb','aaaaaaaa'],['#9a6a32','#5a3a18','#c08a4a']);
addFull('p_coffin',['..aaaaaa','.abbbbbb','.abaaaaa','.abaccaa','.abaaaaa','.abaaaaa','.abbbbbb','..aaaaaa'],['#7a5a3a','#3a2a18','#c8a040']);
addFull('p_cauldron',['.aaaaaaa','abbbbbbb','abcccccc','abbbbbbb','.abbbbbb','..aaaaaa','..r.y.r.','...ryry.'],['#4a4a52','#22222a','#4ac03a']);
addFull('p_icecryst',['.......a','......aa','.....aha','....aaaa','...ahaaa','..aaaaab','..aaaabb','.aaabbbb','.bbbbbbb'],['#9fd8ff','#4a88c0','#e8f8ff']);
addFull('p_coral',['..a.....','.aa..a..','.aaa.aa.','..aa.aaa','..aaaaaa','...aaaab','...bbbbb'],['#e86a8a','#8a2a4a','#ffb0c0']);
