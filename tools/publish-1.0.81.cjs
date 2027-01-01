const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker){let t=read(f);if(t===null){log('MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='nexus5.js'></script>","<script src='nexus5.js'></script><script src='nexus6.js'></script>",'register the Nexus seasons',"src='nexus6.js'");
edit('assets/www/index.html',"<script src='tiers13.js'></script>","<script src='tiers13.js'></script><script src='heroes3.js'></script>",'register the five new heroes',"src='heroes3.js'");
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.81"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.81]')}}}
fs.writeFileSync('CHANGELOG_1.0.81.md',"# Game 1.0.81\n\n- Five new heroes to unlock: the Shaolin Monk (a fist fighter), the Shieldmaiden, the Akuma, the Djinn and the Centaur. Each has its own weapon, ability, look, three skins and class gear sigil.\n- The Nexus now follows the real-world seasons: winter snow and a frozen fountain, spring blossoms and showers, summer sun and butterflies, autumn leaves and pumpkins. Seasons change on the equinox and solstice dates.\n");
log('OK CHANGELOG_1.0.81.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
