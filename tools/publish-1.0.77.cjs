const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
{const f='assets/www/presence.js',t=read(f);if(t===null)log('MISSING FILE '+f);else if(!t.includes("DISCORD_APP_ID='1588673696183226612'"))log('NOT FOUND Discord Application ID in '+f);else log('OK '+f+' [Discord Application ID is set]')}
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.77"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.77]')}}}
fs.writeFileSync('CHANGELOG_1.0.77.md',"# Game 1.0.77\n\n- Discord status: while Discord is open, the desktop app shows \"Playing Realm of Myths\" on your profile with how long you have been playing. It shares nothing about your hero. Turn it off any time in the desktop menu: Game > Show what I am playing on Discord.\n");
log('OK CHANGELOG_1.0.77.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
