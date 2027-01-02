const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker){let t=read(f);if(t===null){log('MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='heroes3.js'></script>","<script src='heroes3.js'></script><script src='heroes4.js'></script>",'register unique skins and gear',"src='heroes4.js'");
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.82"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.82]')}}}
fs.writeFileSync('CHANGELOG_1.0.82.md',"# Game 1.0.82\n\n- Fifteen unique skins for the five newest heroes. Every skin has its own head, body and effects, not a recolour.\n- New gear for the Shaolin Monk, Shieldmaiden, Akuma, Djinn and Centaur: their own armor and ability-item types with new names and icons at every tier.\n- Fifteen legendary items (a weapon, armor and ability item per hero) that bosses can drop for the matching hero, each with its own power.\n");
log('OK CHANGELOG_1.0.82.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
