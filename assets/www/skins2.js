// skins2.js v16: redrawn skins - each skin now has its own head and body shape (hood, helm, horns, crown, hat, mask, skull...) plus gear
const SHT={
bare:['........','....bbbb','...bbbbb','..bbbaaa','..baaaaa','..aaykaa','..aaaaaa','...aaaaa','...aaaak','....aaaa'],
hood:['....bbbb','...bbbbb','..bbbbbb','..bbbbbb','..bbaaaa','..bbykaa','..bbaaaa','...bbaaa','...bbbbb','....bbbb'],
helm:['....cccc','...cbbbb','..bbbbbb','..bbbbbb','..bbaaaa','..baykaa','..bbaaaa','...bbaaa','...bbbbb','....bbbb'],
horned:['c.......','cc..bbbb','.ccbbbbb','..cbaaaa','..baaaaa','..aaykaa','..aaaaaa','...aaaaa','...aaaak','....aaaa'],
crown:['...c.c.c','...ccccc','..bbbbbb','..bbaaaa','..baaaaa','..aaykaa','..aaaaaa','...aaaaa','...aaaak','....aaaa'],
mask:['....bbbb','...bbbbb','..bbbbbb','..bbbbbb','..bcykcc','..bbbbbb','...bbbbb','...bbbbb','....bbbb','....bbbb'],
hat:['..cccccc','.ccccccc','cccccccc','..baaaaa','..baaaaa','..aaykaa','..aaaaaa','...aaaaa','...aaaak','....aaaa'],
skull:['....aaaa','...aaaaa','..aaaaaa','..aakkaa','..aakkaa','..aaaaaa','...aakak','...aaaaa','....akak','....bbbb'],
wild:['b..b.b.b','bb.bbbbb','.bbbbbbb','..baaaaa','..baaaaa','..aaykaa','..aaaaaa','...aaaaa','...aaaak','....aaaa'],
ghost:['....bbbb','...bbbbb','..bbbbbb','..bbaaaa','..bbaaaa','..bbykaa','..bbaaaa','..bbbaaa','..bbbbaa','..bbbbbb']};
const SBT={
plate:['bbbbbbbb','bcbbbbbb','.bbbcbbb','..cccccc','..bbbbbb','..bbbbbb'],
robe:['.bbbbbbb','bbbbbbbb','bbbbcbbb','.bbbcccc','.bbbbbbb','bbbbbbbb'],
cloak:['bbbbaaaa','bbbaabaa','bbbaabaa','bb.bbbcc','.b..bbbb','.b..bbb.'],
tunic:['..bbbbbb','.abbbbbb','.abbbbab','..cccccc','....aaa.','...bbbb.'],
leather:['.aaaaaaa','aaabaaaa','.aaaaabb','..bbbbcc','...bbbb.','...bbbb.'],
ragged:['.bbaaaaa','bbbabaaa','.bbaaabb','..bbbcbb','.bb.b.bb','b..b..b.'],
ghost:['..bcaaaa','.bbbbbbb','.bbbbbbb','.bbbbbbb','bbbbbbbb','b.bb.bb.']};
for(const k in SHT){if(SHT[k].length!=10)throw new Error('ht '+k);SHT[k].forEach(r=>{if(r.length!=8)throw new Error('ht row '+k+r)})}
for(const k in SBT){if(SBT[k].length!=6)throw new Error('bt '+k);SBT[k].forEach(r=>{if(r.length!=8)throw new Error('bt row '+k+r)})}
const SKT={goblin:[['crown','tunic'],['hood','leather'],['horned','ragged']],skeleton:[['helm','plate'],['skull','ghost'],['bare','cloak']],minotaur:[['horned','plate'],['horned','ragged'],['crown','tunic']],medusa:[['crown','robe'],['ghost','ghost'],['bare','plate']],banshee:[['hood','ghost'],['ghost','robe'],['ghost','cloak']],kitsune:[['wild','robe'],['bare','robe'],['hood','leather']],anubis:[['helm','plate'],['hood','robe'],['mask','cloak']],shaman:[['wild','cloak'],['skull','ragged'],['crown','robe']],dryad:[['ghost','robe'],['bare','tunic'],['wild','ragged']],dragonkin:[['horned','plate'],['helm','cloak'],['mask','plate']],nightblade:[['hood','cloak'],['mask','leather'],['skull','ragged']],huntress:[['bare','cloak'],['hood','tunic'],['helm','plate']],ronin:[['helm','plate'],['hat','robe'],['helm','ghost']],shinobi:[['mask','leather'],['horned','cloak'],['hood','leather']],helwitch:[['skull','robe'],['hood','ghost'],['hat','ragged']],skald:[['helm','cloak'],['helm','plate'],['hood','ragged']],kensei:[['bare','robe'],['wild','robe'],['hood','cloak']],caller:[['wild','leather'],['crown','cloak'],['bare','plate']]};
const SKA={'nightblade:0':'#d9a888','nightblade:1':'#cfd8f0','shinobi:0':'#c8a888','shinobi:1':'#d8a080','shinobi:2':'#c8b8a0','nightblade:2':'#e8e0cc','medusa:2':'#9a9aa4','banshee:1':'#f0c8d0','ronin:0':'#d8b890','caller:0':'#c88a50'};
for(const h in SKT)SKB[h].forEach((s,i)=>{s.ht=SKT[h][i][0];s.bt=SKT[h][i][1];if(SKA[s.id])s.p=[SKA[s.id],s.p[1],s.p[2]]});
const SKIP={hood:['hood'],helm:['helm'],crown:['crown'],horned:['horns'],mask:['mask','skullmask'],skull:['skullmask']};
const sp18=skinParts;
skinParts=function(sp,d){if(!sp.ht||!SKIP[sp.ht])return sp18(sp,d);const sk=SKIP[sp.ht];return sp18(Object.assign({},sp,{x:sp.x.filter(a=>!sk.includes(a[0]))}),d)};
const S18=S;
S=function(id,fr,dir,atk){const sp=HEROW.has(id)?skinSpec(id):null;if(!sp||!sp.ht)return S18(id,fr,dir,atk);const oa=ART[id];ART[id]=mir(SHT[sp.ht].concat(SBT[sp.bt]));try{return S18(id,fr,dir,atk)}finally{ART[id]=oa}};
for(const k in SP)delete SP[k];for(const k in FL)delete FL[k];
