const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker){let t=read(f);if(t===null){log('MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='heroes4.js'></script>","<script src='heroes4.js'></script><script src='bossart.js'></script><script src='dungeons3.js'></script><script src='padqol.js'></script>",'register boss art, new dungeons and controller helpers',"src='padqol.js'");
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.83"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.83]')}}}
fs.writeFileSync('CHANGELOG_1.0.83.md',"# Game 1.0.83\n\n- New pixel art for the five Titans and for the Cinder Regent, Lampless Horror and Master Gearwright.\n- Three new dungeons with new bosses: the Thorn Court, the Obsidian Observatory and the Rakshasa Palace. Their boss sets drop like the others.\n- Controller: vibration on hits, abilities, boss phases and low health; gentle aim assist; abilities aim at the nearest enemy when the right stick is idle. All have on/off rows in Options.\n- Performance: effects quality now drops automatically if the frame rate stays low (switch it off under Options).\n");
log('OK CHANGELOG_1.0.83.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
