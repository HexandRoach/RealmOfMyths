const fs=require('fs');
const realm=fs.readFileSync('server/realm.js','utf8');
const embed="const REALM=(function(){const module={exports:null};\n"+realm+"\nreturn module.exports})()(()=>C);\n";
const edits=[["server/server.js", "const srv=http.createServer(", "@@REALM@@const srv=http.createServer("], ["server/server.js", " if(socialMsg(c,m))return;", " if(REALM.msg(c,m))return;\n if(socialMsg(c,m))return;"], ["server/server.js", "c.send({t:'hi',id:c.id,name:c.name});", "c.send({t:'hi',id:c.id,name:c.name});c.send({t:'rsrv',v:1});"], ["assets/www/index.html", "<script src='tune.js'></script>", "<script src='tune.js'></script><script src='coop.js'></script>"], ["desktop/package.json", "\"version\": \"1.0.10\"", "\"version\": \"1.0.11\""]];
const cache={};
for(const [f,a,b] of edits){const t=cache[f]!==undefined?cache[f]:fs.readFileSync(f,'utf8');if(t.split(a).length!==2)throw Error('Expected text not found exactly once in '+f+': '+a.slice(0,50));cache[f]=t.replace(a,()=>b.replace('@@REALM@@',()=>embed))}
for(const f of Object.keys(cache))fs.writeFileSync(f,cache[f]);
fs.unlinkSync('server/realm.js');
fs.writeFileSync('CHANGELOG_1.0.11.md','# Desktop 1.0.11\n\n- Shared realm: when you are connected to a server, the server runs the realm monsters, so everyone in the same realm sees and fights the same ones.\n- The player who damages a monster gets its XP and loot.\n- The first player in a realm uploads the map once; after that the server runs the monsters. Old servers and offline play still use local monsters.\n- Not shared yet: realm boss events, titans, dungeons.\n');
console.log('Applied '+(Object.keys(cache).length+1)+' files for desktop 1.0.11');
