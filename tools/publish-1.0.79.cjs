const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker){let t=read(f);if(t===null){log('MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='nexus3.js'></script>","<script src='nexus4.js'></script>",'swap the courtyard patch for the full Nexus rebuild',"src='nexus4.js'");
if(fs.existsSync('assets/www/nexus3.js')){fs.unlinkSync('assets/www/nexus3.js');log('OK removed assets/www/nexus3.js [old courtyard patch]')}
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.79"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.79]')}}}
fs.writeFileSync('CHANGELOG_1.0.79.md',"# Game 1.0.79\n\n- The whole Nexus plaza is rebuilt from scratch: a grand 46 by 46 courtyard with a fountain rosette, a paved portal approach with the hero statues lining the north, four wide gates, lantern-lit avenues and four gardens.\n- Every vendor has its own space in a market layout: adventure prep and supplies on the west, style and collection on the east, and banking by the south gate.\n- The Duel Master and Training Master move into the Training Grounds, clear of the plaza wall.\n");
log('OK CHANGELOG_1.0.79.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
