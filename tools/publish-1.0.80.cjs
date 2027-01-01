const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker){let t=read(f);if(t===null){log('MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='nexus4.js'></script>","<script src='nexus4.js'></script><script src='nexus5.js'></script>",'register the Nexus graphics polish',"src='nexus5.js'");
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.80"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.80]')}}}
fs.writeFileSync('CHANGELOG_1.0.80.md',"# Game 1.0.80\n\n- Fixed: the Hall of Legends name floated over the Hall Warden's stall and its own stall on Monument Hill was empty. Both vendors now stand at their own stalls.\n- Nexus graphics: worn and mossy cobbles, gold inlay spokes on the avenues, soft shadows along the walls, sparkling gold rings, a deeper rippling fountain with sparkles and mist, a rune circle and light beam at the portal, and petals drifting over the gardens.\n");
log('OK CHANGELOG_1.0.80.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
