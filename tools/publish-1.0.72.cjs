const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker,soft){let t=read(f);if(t===null){log((soft?'WARN ':'')+'MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((soft?'WARN skipped: ':'')+(n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='ghostfix.js'></script>","<script src='ghostfix.js'></script><script src='refresh.js'></script>",'register the refresh warning script',"src='refresh.js'");
edit('server/server.js',"const blocked=(a,b)=>a.blk.has(b.name.toLowerCase())||b.blk.has(a.name.toLowerCase());","const blocked=(a,b)=>a.blk.has(b.name.toLowerCase())||b.blk.has(a.name.toLowerCase());\ntry{require('./refresh.js')(()=>C)}catch(e){console.log('refresh scheduler not started:',e.message)}",'start the scheduled refresh on the server',"require('./refresh.js')");
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.72"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.72]')}}}
fs.writeFileSync('CHANGELOG_1.0.72.md',"# Game 1.0.72\n\n- Scheduled server refresh with warnings. The server refreshes at 12:00 AM and 6:00 PM US Eastern. Players online are warned 15, 10 and 5 minutes before (a message and a countdown banner that asks them to return to the Nexus and save). At refresh time every player still online has their hero saved automatically and is taken back to the character select screen, where they can pick their hero and rejoin a minute later. Players who join during the countdown are warned straight away. Offline play is not affected. (Needs the server update.)\n");
log('OK CHANGELOG_1.0.72.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
