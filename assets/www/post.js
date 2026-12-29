// post.js v7: display-name rebrand layer + ambience hooks (loads after ui.js)
function wr(w){return new RegExp('(^|[^A-Za-z])'+w+'(?![A-Za-z])','g')}
const BRD=[[/REALM OF MYTHS/g,'@@T@@'],[/THE REALM/g,'THE MYTHLANDS'],[/REALM CLEARED!/g,'OMEN FULFILLED!'],[/REALM ([0-9]+)%/g,'OMEN $1%'],[/Realms closed/g,'Omens fulfilled'],[/Close a realm/g,'Fulfill an Omen'],[/Reach 8\/8/g,'Reach full Mastery (8/8)'],
[/Entered the Realm/g,'Entered the Mythlands'],[/Realm/g,'Mythlands'],[/NEXUS/g,'PANTHEON'],[/Nexus/g,'Pantheon'],
[/Dungeons cleared/g,'Descents conquered'],[/Clear a dungeon/g,'Conquer a Descent'],[/Clear 5 dungeons/g,'Conquer 5 Descents'],[/DUNGEON CLEARED!/g,'DESCENT CONQUERED!'],
[/Fame/g,'Legend'],[/fame/g,'legend'],[new RegExp('([0-9])f(?![A-Za-z])','g'),'$1L'],
[/ALCHEMIST/g,'NECTAR BREWER'],[/Alchemist/g,'Nectar Brewer'],[/ARMORER/g,'FORGEMASTER'],[/Armorer/g,'Forgemaster'],[/PACKMASTER/g,'SATCHELWRIGHT'],[/Packmaster/g,'Satchelwright'],[/QUEST BOARD/g,'ORACLE'],[/Quest Giver/g,'Oracle'],[/VAULT/g,'RELIQUARY'],[/Vault/g,'Reliquary'],
[/Elixir of/g,'Ambrosia of'],[/HP Potions/g,'Nectar'],[/HP Potion/g,'Nectar'],[/HP x([0-9])/g,'NCT x$1'],[/Backpack/g,'Satchel'],
[/Godlands/g,'Olympus Verge'],[/The Mad Lord/g,'The Unmade King'],[/THE MAD LORD/g,'THE UNMADE KING'],[/NEW STAR!/g,'NEW STAR IN YOUR CONSTELLATION!']];
[['ATTACK','MIGHT'],['DEFENSE','WARD'],['SPEED','SWIFTNESS'],['VITALITY','VIGOR'],['DEXTERITY','FINESSE'],['WISDOM','INSIGHT'],['LIFE','HEART'],['MANA','SPIRIT'],
 ['Attack','Might'],['Defense','Ward'],['Speed','Swiftness'],['Vitality','Vigor'],['Dexterity','Finesse'],['Wisdom','Insight'],['Life','Heart'],['Mana','Spirit'],
 ['ATT','MIT'],['DEF','WRD'],['SPD','SWF'],['SPE','SWF'],['VIT','VIG'],['DEX','FIN'],['WIS','INS'],['LIF','HRT'],['MAN','SPR']].forEach(p=>BRD.push([wr(p[0]),'$1'+p[1]]));
const BM=new Map();
function B(s){if(typeof s!='string')s=String(s);if(!/[A-Za-z]/.test(s))return s;let r=BM.get(s);if(r!==undefined)return r;r=s;for(const q of BRD)r=r.replace(q[0],q[1]);r=r.replace(/@@T@@/g,'REALM OF MYTHS');if(BM.size>800)BM.clear();BM.set(s,r);return r}
(function(){const ft=ctx.fillText.bind(ctx);ctx.fillText=function(s,x,y,m){return ft(B(s),x,y)}})();
const hud0=hud;
hud=function(){if(mode=='dungeon')dunFx();else if(mode=='realm')realmFx();hud0()};
